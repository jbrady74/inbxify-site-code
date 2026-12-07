// ix-pictures-page-v1.0.1.js
// ============================================================
// INBXIFY · "Send us your pictures" · the page a publisher's customer opens (www.inbxify.com/pictures?p=<token>)
//
// v1.0.1 (6 Dec 2026, Ad Maker Build S11d) — ITS OWN PAGE. Ruled (Jeff, 5 Dec): the page lives at /pictures (Webflow static page
//   "pictures", loader list manifests/pictures.json, root <div id="ix-pictures" data-sales-url=…> in its body code). It still
//   takes the /review page's root when that address carries ?p=, so a link sent before the move keeps working. CSS v1.0.1
//   unchanged in content (renamed with the JS). Nothing else changed.
// v1.0.0 (5 Dec 2026, Ad Maker Build S11d). Mockup "S11c step 3 · Send us your pictures" (customer page desktop and phone,
//   thank-you), ruled by Jeff on 5 Dec:
//   · No login: the token in the link is the key; one link per customer, no end date; staff can turn it off.
//   · Words speak of the publisher (person and company), never inbxify. One path, top to bottom:
//     1 Add your files (drop or choose; on a phone "Choose photos or files") · 2 What each one is · 3 A note for <first name>
//     (optional) · 4 Your name, then Cancel and Send to <first name>.
//   · The page guesses first: each file is added at once (ix-sales POST /pictures/<token>/file, the original to Uploadcare)
//     with a small copy for the guess (extract-client /sent-pictures): its card arrives with Our logo, A person or A picture
//     already picked (a dashed edge: our guess) and a suggested description; a name and job title only when the file shows
//     them. The customer confirms (clicks the pick, or another) or changes it. Send stays dimmed until every card has been
//     looked at ("1 file still needs a choice", red open circle) and the name is in.
//   · Send (POST /pictures/<token>/send) plays the finish moment, then a short centred thank-you; the same link can be used
//     again ("Send more"). A file that did not arrive stays on the page with the reason; the others are not sent twice.
//   · Pictures always shown whole, never cropped.
//   THE PAGE: the Webflow static page /review (its loader list, manifests/review.json, carries this file before ps-review).
//   When the address has ?p=, this file takes the page's root (<div id="ps-review" data-sales-url=…>) before ps-review starts,
//   so ps-review finds nothing to draw. Without ?p= it does nothing.
//   Built on the shared parts (ix-adform v1.0.0): header, title, instructions box, sections, status line, end card, finish.
// HARDCODING (provisional): HC-P-AMS11D-5 W (every word on the page); HC-P-AMS11D-6 PREVIEW_SIDE 1024 px, PREVIEW_Q 0.82
//   (the small copy for the guess), ACCEPT (the file types offered), UPLOADS 3 at a time.
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.1', FILE = 'ix-pictures-page-v' + VERSION + '.js';
  var PREVIEW_SIDE = 1024, PREVIEW_Q = 0.82, UPLOADS = 3;                                                     // HC-P-AMS11D-6
  var ACCEPT = 'image/*,.heic,.heif,.pdf,.ai,.eps,.svg';                                                      // HC-P-AMS11D-6
  var LIM = { name: 80, job: 80, label: 120, note: 4000, who: 120 };
  var W = {                                                                                                    // HC-P-AMS11D-5
    loading: 'Opening the page…',
    h1: 'Send us your pictures', sub: '{customer} · {first} at {company} will use these to make your ads.',
    helpK: 'What helps most', help: 'Your logo, photos of the people customers will meet, and pictures of your work or your place. Send the original files, not screenshots.',
    s1: 'Add your files', drop: 'Drop files here, or', choose: 'Choose files', choosePhone: 'Choose photos or files',
    s1sub: 'Photos and logo files. Add as many as you like.', s1subPhone: 'From your photos, camera or files. Add as many as you like.', dropHere: 'Drop them here',
    s2: 'What each one is', none: 'Your files show here once you add them.', count: '{n} file', counts: '{n} files',
    logo: 'Our logo', person: 'A person', picture: 'A picture',
    adding: 'Adding…', notIn: 'Did not arrive: {msg}', looking: 'Adding, and looking at it…', failed: 'Did not upload: {msg}',
    guessed: 'Our guess. Click it if it’s right, or choose another.', chooseOne: 'Choose one', needName: 'Add their name', marked: 'Marked',
    pname: 'Their name', pjob: 'Their job title', label: 'What it shows', logoNote: 'Nothing more needed.',
    remove: 'Remove {name}',
    s3: 'A note for {first}', s3note: 'if you want to add one',
    s4: 'Your name', whoPh: 'So {first} knows who sent these',
    st: { empty: 'Add your files first', busy: 'Wait for your files to finish adding', bad1: '1 file did not upload: remove it, or add it again', bad: '{n} files did not upload: remove them, or add them again',
      need1: '1 file still needs a choice', need: '{n} files still need a choice', who: 'Add your name, then send', ready: 'Ready to send {n}' },
    cancel: 'Cancel', cancelAsk: 'Clear your files and start again?', send: 'Send to {first}', sending: 'Sending…',
    part: '{ok} reached {first}. {bad} did not: try Send again.', sendFail: 'Your files did not send: {msg}',
    thanks: 'Thank you{name}.', thanksLine: '{first} at {company} has your {files} and will be in touch.', again: 'You can use the same link again to send more.',
    more: 'Send more', cheer: 'Sent to {first}',
    offH: 'This link is turned off', off: '{person} at {company} turned this link off. Ask {first} for a new one.', offMail: 'Email {first}',
    offSubj: 'A new link to send our pictures', offBody: 'Hi {first},\n\nThe link to send our pictures is turned off. Could you send me a new one?\n\nThanks',
    badH: 'This link is not one we made', bad: 'Check the link in your email and try again, or ask the publisher who sent it for a new one.',
    failH: 'Something went wrong', fail: 'The page could not open: {msg}', big: 'That file is too big ({mb} MB at most).'
  };
  var A = null;    // IxAdForm
  var root, cfg, token, D = null, page = 'loading', files = [], note = '', who = '', sending = false, sendErr = '', doneN = 0, seq = 0, queue = [], active = 0, dragOn = false;
  function esc(s) { return A.esc(s); }
  function fill(t, o) { return A.fill(t, o); }
  function first() { var p = (D && D.publisher) || {}; return (p.person || '').split(' ')[0] || p.company || 'the publisher'; }
  function plural(n) { return fill(n === 1 ? W.count : W.counts, { n: n }); }

  // ── calls ──
  function api(path, o) {
    o = o || {};
    var init = { method: o.method || 'GET', headers: {}, credentials: 'omit', cache: 'no-store' };
    if (o.json !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(o.json); } else if (o.body !== undefined) init.body = o.body;
    return fetch(cfg.salesUrl + path, init).then(function (r) {
      return r.json().catch(function () { return { error: 'The server sent an answer that could not be read (HTTP ' + r.status + ').' }; })
        .then(function (j) { return { status: r.status, ok: r.ok && !!(j && j.ok), json: j || {} }; });
    }, function () { return { status: 0, ok: false, json: { error: 'No answer from the server. Check your connection and try again.' } }; });
  }

  // ── a file's card ──
  function showable(f) { return /^image\/(jpeg|png|webp|gif|svg\+xml|avif)$/.test(f.mime) || /\.(jpe?g|png|webp|gif|svg)$/i.test(f.name); }
  function done(f) { return f.state === 'ready' && f.kind && f.ok && (f.kind !== 'person' || !!f.pname.trim()); }
  function cardState(f) {
    if (f.state === 'adding') return A.state('quiet', f.preview ? W.looking : W.adding);
    if (f.state === 'error') return A.state('need', fill(W.failed, { msg: f.err }));
    if (f.sendErr) return A.state('need', fill(W.notIn, { msg: f.sendErr }));
    if (!f.kind) return A.state('need', W.chooseOne);
    if (!f.ok) return A.state('need', W.guessed);
    if (f.kind === 'person' && !f.pname.trim()) return A.state('need', W.needName);
    return A.state('ok', W.marked);
  }
  function choice(f, k) {
    var on = f.kind === k, cls = on ? (f.ok ? ' is-on' : ' is-guess') : '';
    return '<button type="button" class="ixpp-pick' + cls + '" data-pick="' + esc(f.key) + '|' + k + '" aria-pressed="' + (on && f.ok ? 'true' : 'false') + '"' + (f.state !== 'ready' ? ' disabled' : '') + '>' + esc(W[k]) + '</button>';
  }
  function fields(f) {
    var k = esc(f.key);
    if (f.state !== 'ready' || !f.kind) return '';
    if (f.kind === 'person') return '<label class="ixaf-lab">' + esc(W.pname) + '<input class="ixaf-in' + (f.typed && f.typed.pname ? ' chg' : '') + '" data-f="pname" data-k="' + k + '" maxlength="' + LIM.name + '" value="' + esc(f.pname) + '" autocomplete="off"></label>' +
      '<label class="ixaf-lab">' + esc(W.pjob) + '<input class="ixaf-in' + (f.typed && f.typed.pjob ? ' chg' : '') + '" data-f="pjob" data-k="' + k + '" maxlength="' + LIM.job + '" value="' + esc(f.pjob) + '" autocomplete="off"></label>';
    if (f.kind === 'picture') return '<label class="ixaf-lab">' + esc(W.label) + '<input class="ixaf-in' + (f.typed && f.typed.label ? ' chg' : '') + '" data-f="label" data-k="' + k + '" maxlength="' + LIM.label + '" value="' + esc(f.label) + '" autocomplete="off"></label>';
    return '<p class="ixpp-nothing">' + esc(W.logoNote) + '</p>';
  }
  function card(f) {
    var k = esc(f.key), ext = (String(f.name).match(/\.([a-z0-9]{2,5})$/i) || [, 'file'])[1].toUpperCase();
    var pic = f.url && showable(f) ? '<img src="' + esc(f.url) + '" alt="' + esc(f.name) + '" data-imgk="' + k + '">' : '<span class="ixpp-ext">' + esc(ext) + '</span>';
    return '<div class="ixpp-card' + (done(f) ? '' : ' is-open') + (f.state === 'error' ? ' is-bad' : '') + '" data-card="' + k + '">' +
      '<div class="ixpp-stage">' + pic + '<button type="button" class="ixpp-x" data-rm="' + k + '" aria-label="' + esc(fill(W.remove, { name: f.name })) + '">×</button></div>' +
      '<div class="ixpp-body"><div class="ixpp-fname" title="' + esc(f.name) + '">' + esc(f.name) + '</div><div class="ixpp-st">' + cardState(f) + '</div>' +
      '<div class="ixpp-picks">' + choice(f, 'logo') + choice(f, 'person') + choice(f, 'picture') + '</div><div class="ixpp-fields">' + fields(f) + '</div></div></div>';
  }

  // ── the page ──
  function status() {
    var n = files.length, busy = files.filter(function (f) { return f.state === 'adding'; }).length, bad = files.filter(function (f) { return f.state === 'error'; }).length;
    var need = files.filter(function (f) { return f.state === 'ready' && !done(f); }).length;
    if (!n) return { can: false, html: A.state('quiet', W.st.empty) };
    if (busy) return { can: false, html: A.state('quiet', W.st.busy) };
    if (bad) return { can: false, html: A.state('need', bad === 1 ? W.st.bad1 : fill(W.st.bad, { n: bad })) };
    if (need) return { can: false, html: A.state('need', need === 1 ? W.st.need1 : fill(W.st.need, { n: need })) };
    if (!who.trim()) return { can: false, html: A.state('need', W.st.who) };
    return { can: !sending, html: A.state('ok', fill(W.st.ready, { n: plural(n) })) };
  }
  function sendRow() {
    var s = status(), f = first();
    return '<div class="ixpp-send" id="ixpp-send"><div class="ixpp-what">' + s.html + (sendErr ? '<p class="ixaf-err">' + esc(sendErr) + '</p>' : '') + '</div>' +
      '<div class="ixpp-acts"><button type="button" class="ixaf-btn ghost" id="ixpp-cancel"' + (sending ? ' disabled' : '') + '>' + esc(W.cancel) + '</button>' +
      '<button type="button" class="ixaf-btn" id="ixpp-go"' + (s.can ? '' : ' disabled') + '>' + esc(sending ? W.sending : fill(W.send, { first: f })) + '</button></div></div>';
  }
  function render() {
    var p = (D && D.publisher) || {}, f = first(), h = '<div class="ixaf-wrap">' + A.header(p, { powered: false });
    if (page === 'loading') h += '<p class="ixaf-loading">' + esc(W.loading) + '</p>';
    else if (page === 'bad') h += A.end({ h: W.badH, lines: [W.bad] });
    else if (page === 'fail') h += A.end({ h: W.failH, lines: [fill(W.fail, { msg: sendErr })] });
    else if (page === 'off') {
      var mail = p.email ? '<a class="ixaf-btn" href="mailto:' + encodeURIComponent(p.email) + '?subject=' + encodeURIComponent(W.offSubj) + '&body=' + encodeURIComponent(fill(W.offBody, { first: f })) + '">' + esc(fill(W.offMail, { first: f })) + '</a>' : '';
      h += A.end({ h: W.offH, lines: [fill(W.off, { person: p.person || p.company, company: p.company, first: f })], action: mail });
    } else if (page === 'done') {
      h += A.end({ icon: 'check', h: fill(W.thanks, { name: who.trim() ? ', ' + who.trim().split(' ')[0] : '' }), lines: [fill(W.thanksLine, { first: f, company: p.company || '', files: plural(doneN) })],
        small: W.again, action: '<button type="button" class="ixaf-btn ghost" id="ixpp-more">' + esc(W.more) + '</button>' });
    } else {
      var n = files.length;
      h += A.title(W.h1, fill(W.sub, { customer: D.customer || '', first: f, company: p.company || '' })) + A.help(W.helpK, W.help, p.instructions || '');
      h += A.section({ n: 1, title: W.s1, body: '<div class="ixpp-drop' + (dragOn ? ' is-on' : '') + '" id="ixpp-drop">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>' +
        '<span class="ixpp-wide ixpp-lead">' + esc(dragOn ? W.dropHere : W.drop) + '</span><button type="button" class="ixaf-btn" id="ixpp-choose"><span class="ixpp-wide">' + esc(W.choose) + '</span><span class="ixpp-narrow">' + esc(W.choosePhone) + '</span></button>' +
        '<span class="ixpp-hint"><span class="ixpp-wide">' + esc(W.s1sub) + '</span><span class="ixpp-narrow">' + esc(W.s1subPhone) + '</span></span></div>' });
      h += A.section({ n: 2, title: W.s2, aside: n ? plural(n) : '', body: n ? '<div class="ixpp-grid">' + files.map(card).join('') + '</div>' : '<p class="ixpp-none">' + esc(W.none) + '</p>' });
      h += A.section({ n: 3, title: fill(W.s3, { first: f }), note: W.s3note, labelFor: 'ixpp-note', body: '<textarea id="ixpp-note" class="ixaf-in' + (note ? ' chg' : '') + '" rows="3" maxlength="' + LIM.note + '">' + esc(note) + '</textarea>' });
      h += A.section({ n: 4, title: W.s4, labelFor: 'ixpp-who', body: '<div class="ixpp-last"><input id="ixpp-who" class="ixaf-in ixpp-who' + (who ? ' chg' : '') + '" maxlength="' + LIM.who + '" autocomplete="name" value="' + esc(who) + '" placeholder="' + esc(fill(W.whoPh, { first: f })) + '">' + sendRow() + '</div>' });
    }
    h += '</div>';
    var y = window.scrollY, act = document.activeElement, aid = act && (act.id || (act.dataset && act.dataset.f ? act.dataset.f + '|' + act.dataset.k : '')), pos = act && act.selectionStart;
    root.innerHTML = h; window.scrollTo(0, y);
    if (aid) { var el = act.id ? root.querySelector('#' + act.id) : root.querySelector('[data-f="' + act.dataset.f + '"][data-k="' + CSS.escape(act.dataset.k) + '"]'); if (el) { el.focus(); try { if (pos != null) el.setSelectionRange(pos, pos); } catch (e) {} } }
  }
  function repaintSend() { var b = root.querySelector('#ixpp-send'); if (b) b.outerHTML = sendRow(); }
  function repaintCard(f) { var c = root.querySelector('[data-card="' + CSS.escape(f.key) + '"]'); if (!c) { render(); return; } c.querySelector('.ixpp-st').innerHTML = cardState(f); c.classList.toggle('is-open', !done(f)); repaintSend(); }

  // ── adding files ──
  function small(file) {   // a small JPEG for the guess; null when the browser cannot draw the file (PDF, AI, HEIC on most browsers)
    return new Promise(function (res) {
      if (!showable({ mime: file.type || '', name: file.name || '' })) { res(null); return; }
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        try { var w = img.naturalWidth || 800, h = img.naturalHeight || 800, s = Math.min(1, PREVIEW_SIDE / Math.max(w, h)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s)); var g = c.getContext('2d'); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) { URL.revokeObjectURL(url); res(b); }, 'image/jpeg', PREVIEW_Q); } catch (e) { URL.revokeObjectURL(url); res(null); } };
      img.onerror = function () { URL.revokeObjectURL(url); res(null); };
      img.src = url;
    });
  }
  function add(list) {
    var max = (D.limits && D.limits.bytes) || 20 * 1024 * 1024;
    Array.prototype.forEach.call(list || [], function (file) {
      var f = { key: 'f' + (++seq), file: file, name: file.name || 'file', mime: file.type || '', size: file.size, url: '', state: 'adding', id: '', kind: '', ok: false, label: '', pname: '', pjob: '', err: '', preview: showable({ mime: file.type || '', name: file.name || '' }) };
      try { f.url = URL.createObjectURL(file); } catch (e) {}
      if (file.size > max) { f.state = 'error'; f.err = fill(W.big, { mb: Math.round(max / 1048576) }); }
      files.push(f); if (f.state === 'adding') queue.push(f);
    });
    sendErr = ''; render(); pump();
  }
  function pump() { while (active < UPLOADS && queue.length) { var f = queue.shift(); active++; upload(f).then(function () { active--; pump(); }); } }
  function upload(f) {
    return small(f.file).then(function (prev) {
      if (files.indexOf(f) < 0) return;
      var fd = new FormData(); fd.append('file', f.file, f.name); if (prev) fd.append('preview', prev, 'preview.jpg');
      return api('/pictures/' + token + '/file', { method: 'POST', body: fd }).then(function (r) {
        if (files.indexOf(f) < 0) return;
        if (!r.ok) { f.state = 'error'; f.err = (r.json && r.json.error) || ('HTTP ' + r.status); if (r.status === 410) { page = 'off'; render(); return; } render(); return; }
        var g = r.json.guess; f.id = r.json.file.id; f.state = 'ready';
        if (g && g.kind) { f.kind = g.kind; f.label = g.kind === 'picture' ? (g.label || '') : ''; if (g.person) { f.pname = g.person.name || ''; f.pjob = g.person.job || ''; } }
        render();
      });
    });
  }
  function pickFiles() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.accept = ACCEPT; inp.style.display = 'none';
    inp.addEventListener('change', function () { var l = inp.files; inp.remove(); if (l && l.length) add(l); });
    document.body.appendChild(inp); inp.click();
  }
  function reset() { files.forEach(function (f) { if (f.url) try { URL.revokeObjectURL(f.url); } catch (e) {} }); files = []; queue = []; note = ''; who = who; sendErr = ''; }

  // ── sending ──
  function send() {
    if (!status().can) return;
    sending = true; sendErr = ''; files.forEach(function (f) { f.sendErr = ''; }); repaintSend();
    var list = files.filter(done), body = { name: who.trim(), note: note.trim(), files: list.map(function (f) { return { id: f.id, kind: f.kind, label: f.kind === 'picture' ? f.label.trim() : '', person: f.kind === 'person' ? { name: f.pname.trim(), job: f.pjob.trim() } : null }; }) };
    api('/pictures/' + token + '/send', { method: 'POST', json: body }).then(function (r) {
      sending = false;
      if (r.status === 410) { page = 'off'; render(); return; }
      if (!r.ok) { sendErr = fill(W.sendFail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); repaintSend(); return; }
      var bad = (r.json.failed || []).map(function (x) { return x.id; }), sent = list.filter(function (f) { return bad.indexOf(f.id) < 0; });
      if (bad.length) {   // keep only what did not arrive; never send the rest twice
        files = files.filter(function (f) { return bad.indexOf(f.id) > -1; });
        files.forEach(function (f) { var e = (r.json.failed || []).filter(function (x) { return x.id === f.id; })[0]; f.ok = true; f.sendErr = e ? e.error : ''; });
        sendErr = fill(W.part, { ok: plural(sent.length), bad: plural(bad.length), first: first() }); doneN += sent.length; render(); return;
      }
      doneN += sent.length; var all = doneN; reset(); doneN = all; page = 'done'; render(); window.scrollTo(0, 0);
      A.finish(fill(W.cheer, { first: first() }), plural(all));
    });
  }

  // ── wiring ──
  function find(key) { return files.filter(function (f) { return f.key === key; })[0]; }
  function wire() {
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || !root.contains(t) || t.disabled) return; var d = t.dataset;
      if (t.id === 'ixpp-choose') { pickFiles(); return; }
      if (d.pick) { var p = d.pick.split('|'), f = find(p[0]); if (!f) return; if (f.kind !== p[1]) { f.kind = p[1]; if (p[1] === 'picture' && !f.label) f.label = ''; } f.ok = true; render(); return; }
      if (d.rm) { var r = find(d.rm); if (r) { if (r.url) try { URL.revokeObjectURL(r.url); } catch (x) {} files.splice(files.indexOf(r), 1); queue = queue.filter(function (q) { return q !== r; }); } render(); return; }
      if (t.id === 'ixpp-cancel') { if ((files.length || note.trim()) && !window.confirm(W.cancelAsk)) return; reset(); render(); return; }
      if (t.id === 'ixpp-go') { send(); return; }
      if (t.id === 'ixpp-more') { page = 'open'; doneN = 0; render(); window.scrollTo(0, 0); return; }
    });
    root.addEventListener('input', function (e) {
      var t = e.target, d = t.dataset || {};
      if (t.id === 'ixpp-who') { who = t.value; t.classList.toggle('chg', !!who); repaintSend(); return; }
      if (t.id === 'ixpp-note') { note = t.value; t.classList.toggle('chg', !!note); return; }
      if (d.f && d.k) { var f = find(d.k); if (!f) return; f[d.f] = t.value; f.ok = true; (f.typed = f.typed || {})[d.f] = true; t.classList.add('chg'); repaintCard(f); }
    });
    root.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.dataset.imgk) { var f = find(t.dataset.imgk); if (f) { f.url = ''; var ext = (String(f.name).match(/\.([a-z0-9]{2,5})$/i) || [, 'file'])[1].toUpperCase(); var s = document.createElement('span'); s.className = 'ixpp-ext'; s.textContent = ext; t.replaceWith(s); } } }, true);
    var over = function (e) { if (page !== 'open' || !e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') < 0) return; e.preventDefault(); if (!dragOn) { dragOn = true; var z = root.querySelector('#ixpp-drop'); if (z) z.classList.add('is-on'); } };
    root.addEventListener('dragover', over); root.addEventListener('dragenter', over);
    root.addEventListener('dragleave', function (e) { if (e.target === root || !root.contains(e.relatedTarget)) { dragOn = false; var z = root.querySelector('#ixpp-drop'); if (z) z.classList.remove('is-on'); } });
    root.addEventListener('drop', function (e) { if (page !== 'open' || !e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return; e.preventDefault(); dragOn = false; add(e.dataTransfer.files); });
  }

  // ── boot: take the review page's root when the address carries ?p= ──
  function claim() {
    var p = new URLSearchParams(location.search).get('p');
    var own = document.getElementById('ix-pictures');                         // v1.0.1: the /pictures page
    if (own) return { el: own, token: String(p || '').trim() };
    if (p == null) return null;
    var el = document.getElementById('ps-review'); if (!el) return null;      // a link sent before the move: /review?p=
    el.id = 'ix-pictures'; el.classList.remove('ps-rv'); return { el: el, token: String(p).trim() };
  }
  function boot(c) {
    A = window.IxAdForm; root = c.el; token = c.token;
    if (!A) { root.textContent = 'This page is missing a part it needs (ix-adform).'; return; }
    A.root(root); cfg = { salesUrl: String(root.dataset.salesUrl || '').replace(/\/+$/, '') };
    wire();
    if (!cfg.salesUrl) { page = 'fail'; sendErr = 'data-sales-url is missing on the page.'; D = { publisher: {} }; render(); return; }
    if (!/^[0-9a-f]{32}$/.test(token)) { page = 'bad'; D = { publisher: {} }; render(); return; }
    D = { publisher: {} }; page = 'loading'; render();
    api('/pictures/' + token).then(function (r) {
      if (r.status === 404) { page = 'bad'; render(); return; }
      if (!r.ok) { page = 'fail'; sendErr = (r.json && r.json.error) || ('HTTP ' + r.status); render(); return; }
      D = r.json; page = D.on ? 'open' : 'off'; document.title = D.on ? W.h1 + ' · ' + ((D.publisher && D.publisher.company) || '') : W.offH; render();
    });
  }
  var mine = null;
  function start() { if (mine) return; mine = claim(); if (mine) boot(mine); }
  window.IxPicturesPage = { version: VERSION, file: FILE };
  if (document.getElementById('ps-review') || document.getElementById('ix-pictures')) start(); else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
