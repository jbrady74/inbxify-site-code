// quill-decks-v1.0.0.js
// ============================================================
// INBXIFY — Quill · THE DECKS TAB ON A PROSPECT, and the deck files both tabs share
//
// v1.0.0 (23 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 23 Dec (voice), on the approved picture:
//   · Every prospect has a place for each deck, there or not: Introduction, Follow-up, Proposal, Onboarding, and more he adds.
//   · Decks are filled in ahead, about 99% ready. Two answers wait for a meeting: who he is presenting to, and the date.
//   · Big flags: NO DECK YET, NOT READY (with what is missing), READY, PRESENTED (locked).
//   · A deck wears the pill of the template version it was made from. A new template version never changes it.
//   · Open it in PowerPoint, edit, and save it back here: same deck, same template version, next copy.
//   HOW IT WORKS
//   · Make deck: takes the template stored in Quill, fills [Publisher name], puts the red NOT READY box on the cover.
//   · Finish deck: writes "Prepared for <person> · <date>" on the cover, takes the red box off, saves and downloads it.
//     The answers can change later: Finish again rewrites that line. The person and date alone save on the gold rail.
//   · Save back reads the file: a red box or an unfilled [tag] still in it means NOT READY, and the row says which.
//   · Presented locks the deck. Make a new copy starts the next one; the presented file stays in the list.
//   STORAGE (ix-prospect v1.0.26). Files: prospect files, kind=deck (private R2, staff login). The list: settings key
//     decks-<prospect id>. Templates: files of '@templates' and settings key decks (quill-templates writes those).
//   USED BY quill-prospecting (the tab) and quill-templates (QuillDecks.put / get / down).
//   Companions: quill-decks-v1.0.0.css, ix-pptx-v1.0.0.js, ix-save-rail, ix-info.
//   HARDCODING (provisional): HC-P-QPD1-14 the four standard decks and their lines (ROWS); HC-P-QPD1-15 the cover line
//   "Prepared for … · …"; HC-P-QPD1-16 the words (W).
// ============================================================
(function () {
  'use strict';
  var QC = window.QUILL_CONFIG || {}, URL0 = String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '');   // HC-P-QPD1-2
  var ROWS = [{ k: 'introduction', name: 'Introduction to inbxify', sub: 'A new line of business' }, { k: 'followup', name: 'Follow-up', sub: 'How it would work for you' },   // HC-P-QPD1-14
    { k: 'proposal', name: 'Proposal', sub: 'Newsletter line of business' }, { k: 'onboarding', name: 'Onboarding', sub: 'After they sign' }];
  var PRE = 'Prepared for ';                                                                                    // HC-P-QPD1-15
  var W = { none: 'NO DECK YET', no: 'NOT READY', yes: 'READY', shown: 'PRESENTED', flag: ['NOT READY TO PRESENT', '1. Who are you presenting to?', '2. What is the presentation date?', 'Finish it in Quill, or delete this box.'] };
  var S = {};   // prospect id -> { P, base, work, at, tpl, busy, msg, err, add, sure }

  // ── the Worker ───────────────────────────────────────────
  function token() { var t = window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null; return Promise.resolve(t).catch(function () { return null; }).then(function (x) { if (!x) throw new Error('Not logged in: sign in to Quill again.'); return x; }); }
  function send(path, opt, raw) {
    return token().then(function (tok) { opt = opt || {}; opt.headers = Object.assign({ Authorization: 'Bearer ' + tok }, opt.headers || {}); opt.cache = 'no-store'; return fetch(URL0 + path, opt); })
      .then(function (r) { if (raw && r.ok) return r.arrayBuffer(); return r.json().catch(function () { return null; }).then(function (j) { if (!j || !r.ok || j.ok === false) throw new Error((j && j.error) || ('ix-prospect answered HTTP ' + r.status)); return j; }); })
      .catch(function (e) { if (e && e.name === 'TypeError') throw new Error('ix-prospect could not be reached.'); throw e; });
  }
  function setting(k, v) { return send('/vl/settings/' + k, v === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value: v }) }); }
  function put(owner, name, blob) {              // a .pptx into Quill's private store -> { id, name, … }
    return blob.arrayBuffer().then(function (b) { return window.IxPptx.open(b); }).then(function (d) {
      return send('/vl/prospects/publishers/' + owner + '/files?kind=deck&name=' + encodeURIComponent(name), { method: 'POST', headers: { 'Content-Type': window.IxPptx.MIME }, body: blob }).then(function (j) {
        if (!j.file || j.file.kind !== 'deck') throw new Error('ix-prospect needs v1.0.26 before decks can be stored.');
        return { file: j.file, deck: d }; });
    });
  }
  function get(fid) { return send('/vl/files/' + fid + '/raw', {}, true); }
  function give(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function down(fid, name) { return get(fid).then(function (b) { give(new Blob([b], { type: window.IxPptx.MIME }), name); }); }
  function fileName(s) { return String(s).replace(/[^\w .()-]+/g, ' ').replace(/\s+/g, ' ').trim() + '.pptx'; }
  function pill(v) { v = Number(v); return v >= 1 ? '<span class="qdk-v qdk-v' + ((v - 1) % 6 + 1) + '" title="Made from template version ' + v + '">V' + v + '</span>' : ''; }

  // ── state ────────────────────────────────────────────────
  // an item: { k, name, sub, own, v, who, date, open: ['[tag]', …] left in the file, done, shown, files: [{ fid, name, at, what, shown }] }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function norm(v) {
    var have = {}, items = ((v && v.items) || []); items.forEach(function (i) { have[i.k] = i; });
    return { items: ROWS.map(function (r) { return Object.assign({ k: r.k, name: r.name, sub: r.sub, own: false, v: 0, who: '', date: '', open: [], done: false, shown: false, files: [] }, have[r.k] || {}); }).concat(items.filter(function (i) { return i.own; })) };
  }
  function load(P) {
    var s = S[P.id] = { P: P, base: null, work: null, at: '', tpl: {}, busy: '', msg: '', err: '', add: null, sure: '' };
    Promise.all([setting('decks-' + P.id), setting('decks')]).then(function (a) { take(s, a[0]); s.tpl = a[1].value || {}; paint(s); }, function (e) { s.err = msg(e); paint(s); });
    return s;
  }
  function take(s, j) { s.at = j.updatedAt || ''; s.base = norm(j.value); s.work = copy(s.base); }
  function item(s, k, set) { return s[set || 'work'].items.filter(function (i) { return i.k === k; })[0]; }
  function diff(s, k, f) { return item(s, k)[f] !== item(s, k, 'base')[f]; }
  function dirtyKeys(s) { var o = []; if (s.base) s.work.items.forEach(function (i) { ['who', 'date'].forEach(function (f) { if (diff(s, i.k, f)) o.push(i.k + '.' + f); }); }); return o; }
  function dirty(pid) { return !!(S[pid] && dirtyKeys(S[pid]).length); }
  function day(iso, long) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''), M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; return m ? (long ? M[m[2] - 1] : M[m[2] - 1].slice(0, 3)) + ' ' + Number(m[3]) + ', ' + m[1] : ''; }
  function msg(e) { return (e && e.message) || String(e); }
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // write one deck's changes onto the newest saved list, then read back. Other rows' unsaved answers stay on screen.
  function store(s, change) {
    var key = 'decks-' + s.P.id;
    return setting(key).then(function (now) {
      if ((now.updatedAt || '') !== s.at) throw new Error('Another window saved this prospect’s decks after this page was read. Reload the page to see them.');
      var v = norm(now.value); change(v); return setting(key, v).then(function () { return setting(key); }).then(function (back) {
        if (JSON.stringify(back.value) !== JSON.stringify(v)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.');
        var keep = s.work; take(s, back);
        keep.items.forEach(function (i) { var w = item(s, i.k); if (w && s.keep !== i.k) { w.who = i.who; w.date = i.date; } }); s.keep = '';
      });
    });
  }
  function run(s, words, fn) {
    if (s.busy) return; s.busy = words; s.msg = ''; s.bad = false; s.sure = ''; paint(s);
    fn().then(function (m) { s.msg = m || ''; }, function (e) { s.bad = true; s.msg = msg(e); s.keep = ''; }).then(function () { s.busy = ''; paint(s); });
  }

  // ── what the buttons do ──────────────────────────────────
  function make(s, k) {
    var t = s.tpl[k], i = item(s, k);
    run(s, 'Making the ' + i.name + ' deck…', function () {
      return get(t.fid).then(window.IxPptx.open).then(function (d) { d.fill({ '[Publisher name]': s.P.name }); d.flag(W.flag); return d.save(); }).then(function (b) {
        var n = fileName(s.P.name + ' ' + i.name);
        return put(s.P.id, n, b).then(function (r) { return store(s, function (v) { row(v, k, r, 'Made from template version ' + t.version, { v: Number(t.version) }); }); });
      }).then(function () { return i.name + ' is made. It needs who and when.'; });
    });
  }
  function row(v, k, r, what, more) {            // put a stored file on its row and read what is still open in it
    var i = v.items.filter(function (x) { return x.k === k; })[0], c = r.deck.check();
    i.files.unshift({ fid: r.file.id, name: r.file.name, at: r.file.at, what: what, shown: false }); i.shown = false;
    i.open = c.tags.slice(0, 6); i.done = !c.flag && !c.tags.length && !!c.line(PRE); i.cover = c.line(PRE).slice(0, 160);
    Object.assign(i, more || {}); return i;
  }
  function finish(s, k) {
    var i = copy(item(s, k)), text = PRE + i.who.trim() + ' · ' + day(i.date, true);
    run(s, 'Finishing the ' + i.name + ' deck…', function () {
      var noLine = false;
      return get(i.files[0].fid).then(window.IxPptx.open).then(function (d) { d.unflag(); noLine = !d.line(PRE, text); return d.save(); }).then(function (b) {
        var n = fileName(s.P.name + ' ' + i.name + ' ' + day(i.date).replace(',', ''));
        return put(s.P.id, n, b).then(function (r) {
          s.keep = k;
          return store(s, function (v) { var x = row(v, k, r, 'Finished', { who: i.who.trim(), date: i.date }); if (noLine && !x.open.length) x.done = true; }).then(function () { give(b, n); });
        });
      }).then(function () { var x = item(s, k, 'base'); return i.name + ' is saved and downloaded.' + (noLine ? ' Its cover has no “Prepared for” line, so the person and date are not on it.' : '') + (x.open.length ? ' It still holds ' + x.open.join(', ') + '.' : ''); });
    });
  }
  function back(s, k, f) {
    var i = item(s, k), first = !i.files.length, t = s.tpl[k];
    if (f.size > 25 * 1024 * 1024) { s.bad = true; s.msg = 'Decks can be up to 25 MB.'; paint(s); return; }
    run(s, 'Saving ' + f.name + '…', function () {
      return put(s.P.id, f.name, f).then(function (r) { return store(s, function (v) { row(v, k, r, first ? 'Added' : 'Saved back', first && t && t.version ? { v: Number(t.version) } : {}); }); })
        .then(function () { return f.name + (first ? ' is on this prospect.' : ' is saved. It is now the current ' + i.name + ' deck.'); });
    });
  }
  function addOwn(s, f) {
    var name = s.add.trim(), k = 'x' + Date.now().toString(36);
    run(s, 'Saving ' + f.name + '…', function () {
      return put(s.P.id, f.name, f).then(function (r) { return store(s, function (v) { v.items.push({ k: k, name: name, sub: 'Added by hand', own: true, v: 0, who: '', date: '', open: [], done: false, shown: false, files: [] }); row(v, k, r, 'Added'); }); })
        .then(function () { s.add = null; return name + ' is on this prospect.'; });
    });
  }
  function change(s, k, words, fn, said) { run(s, words, function () { return store(s, function (v) { fn(v, v.items.filter(function (x) { return x.k === k; })[0]); }).then(function () { return said; }); }); }
  function saveAnswers(s) {
    var w = copy(s.work); run(s, 'Saving…', function () { return store(s, function (v) { v.items.forEach(function (i) { var x = w.items.filter(function (y) { return y.k === i.k; })[0]; if (x) { i.who = x.who.trim(); i.date = x.date; } }); w.items.forEach(function (x) { x.who = x.who.trim(); }); s.work = w; }).then(function () { return 'Saved. Finish deck puts them on the cover.'; }); });
  }

  // ── painting ─────────────────────────────────────────────
  function html(P) { var s = S[P.id] || load(P); s.P = P; return '<div id="qdk" class="qdk" data-qdk-p="' + esc(P.id) + '">' + inner(s) + '</div>'; }
  function paint(s) { var e = document.getElementById('qdk'); if (e && e.getAttribute('data-qdk-p') === s.P.id) e.innerHTML = inner(s); }
  function inner(s) {
    if (s.err) return '<div class="ps-unbuilt"><p><b>The decks could not be read.</b> ' + esc(s.err) + '</p><p class="qdk-again"><button type="button" class="qpf-btn" data-qdk="reload">Read again</button></p></div>';
    if (!s.base) return '<div class="qdk-load"><span class="qdk-spin"></span>Reading the decks…</div>';
    var badge = window.IxInfo && window.IxInfo.badge ? window.IxInfo.badge({ file: 'quill-decks-v1.0.0.js', version: '1.0.0', title: 'Quill · Prospect decks', blurb: 'Every deck for this prospect: made from the templates in Quill, finished with who and when, saved back after editing in PowerPoint.',
      scenarios: [{ name: 'ix-prospect /vl/settings/decks-…', note: 'the list' }, { name: 'ix-prospect /vl/prospects/publishers/…/files?kind=deck', note: 'the files' }], heading: 'Pathways', companions: 'quill-decks-v1.0.0.css · ix-pptx-v1.0.0 · ix-prospect v1.0.26 · no Make scenario' }) : '';
    var h = '<div class="qdk-say' + (s.bad ? ' bad' : '') + '" role="status">' + (s.busy ? '<span class="qdk-spin sm"></span>' + esc(s.busy) : esc(s.msg)) + '<span class="sp"></span>' + badge + '</div>';
    h += '<datalist id="qdk-people">' + people(s.P).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>';
    h += s.work.items.map(function (i, n) { return line(s, i, n + 1); }).join('');
    h += '<div class="qdk-add">' + (s.add === null ? '<button type="button" data-qdk="add">+ Add another deck</button>'
      : '<input id="qdk-newname" maxlength="60" placeholder="Name of the deck" aria-label="Name of the new deck" value="' + esc(s.add) + '"><label class="qdk-file' + (s.add.trim() ? '' : ' off') + '">Choose the PowerPoint<input type="file" accept=".pptx" data-qdk-file="+"' + (s.add.trim() ? '' : ' disabled') + '></label><button type="button" class="qdk-l" data-qdk="add-no">Cancel</button>') + '</div>';
    return h + rail(s);
  }
  function people(P) { var p = P.profile || {}, o = []; [p.contactName].concat((p.contacts || []).map(function (c) { return c && c.name; })).forEach(function (n) { n = String(n || '').trim(); if (n && o.indexOf(n) < 0) o.push(n); }); return o; }
  function state(s, i) {                         // -> [class, word, why]
    var t = s.tpl[i.k];
    if (!i.files.length) return ['none', W.none, t && t.fid ? (t.state === 'approved' ? 'The template is ready to use' : 'Its template is still a draft') : i.k === 'onboarding' ? 'No template yet' : 'Its template is not in Quill yet'];
    if (i.shown) return ['shown', W.shown, 'Locked · ' + day(i.date || i.files[0].at)];
    var need = (i.who.trim() ? 0 : 1) + (i.date ? 0 : 1);
    if (need) return ['bad', W.no, need === 2 ? '2 answers needed' : i.date ? 'Who are you presenting to?' : 'Presentation date needed'];
    if (diff(s, i.k, 'who') || diff(s, i.k, 'date')) return ['bad', W.no, 'Finish deck to use these answers'];
    if (i.open.length) return ['bad', W.no, 'Still to fill in: ' + i.open[0] + (i.open.length > 1 ? ' and ' + (i.open.length - 1) + ' more' : '')];
    if (!i.done || (i.cover && i.cover !== PRE + i.who + ' · ' + day(i.date, true))) return ['bad', W.no, 'Finish deck to put them on the cover'];
    return ['ok', W.yes, i.k === 'proposal' ? 'Check the prices first' : 'For ' + i.who];
  }
  function line(s, i, n) {
    var st = state(s, i), t = s.tpl[i.k], has = i.files.length, k = esc(i.k), off = s.busy ? ' disabled' : '';
    var file = function (l, cls) { return '<label class="' + cls + (s.busy ? ' off' : '') + '">' + l + '<input type="file" accept=".pptx" data-qdk-file="' + k + '" aria-label="' + esc(l + ': ' + i.name) + '"' + off + '></label>'; };
    var act;
    if (!has) act = '<button type="button" class="qdk-b out" data-qdk="make" data-k="' + k + '"' + (t && t.fid ? off : ' disabled') + '>Make deck</button><div class="qdk-ls">' + file('Add a file I have', 'qdk-l') + '</div>';
    else if (i.shown) act = '<button type="button" class="qdk-b out" data-qdk="again" data-k="' + k + '"' + off + '>Make a new copy</button><div class="qdk-ls"><button type="button" class="qdk-l" data-qdk="open" data-f="0" data-k="' + k + '"' + off + '>Open PowerPoint</button></div>';
    else act = (st[0] === 'ok' ? '<button type="button" class="qdk-b" data-qdk="shown" data-k="' + k + '"' + off + '>Mark as presented</button>'
      : '<button type="button" class="qdk-b" data-qdk="finish" data-k="' + k + '"' + (i.who.trim() && i.date ? off : ' disabled') + '>Finish deck</button>') +
      '<div class="qdk-ls"><button type="button" class="qdk-l" data-qdk="open" data-f="0" data-k="' + k + '"' + off + '>Open PowerPoint</button>' + file('Save back', 'qdk-l') + '</div>';
    if (s.sure === i.k) act = '<div class="qdk-sure">' + (i.shown ? '' : 'Lock it as presented?') + '<button type="button" class="qdk-b" data-qdk="shown-yes" data-k="' + k + '">Yes, lock it</button><button type="button" class="qdk-l" data-qdk="shown-no">Cancel</button></div>';
    var q = function (l, f, inp) { return has ? '<div class="qdk-q"><span>' + l + '</span><div class="qdk-bx' + (diff(s, i.k, f) ? ' set' : !i[f] ? ' need' : '') + '">' + inp + '</div>' + (diff(s, i.k, f) ? '<button type="button" class="qdk-x" data-qdk="undo" data-k="' + k + '" data-w="' + f + '">Cancel</button>' : '') + '</div>' : '<div></div>'; };
    var lock = i.shown || s.busy ? ' disabled' : '';
    var old = i.files.length > 1 ? '<details class="qdk-old"><summary>Earlier copies (' + (i.files.length - 1) + ')</summary>' + i.files.slice(1).map(function (f, x) { return '<div><button type="button" class="qdk-l" data-qdk="open" data-f="' + (x + 1) + '" data-k="' + k + '">' + esc(f.name) + '</button> ' + esc(f.what + ' · ' + day(f.at) + (f.shown ? ' · Presented' : '')) + '</div>'; }).join('') + '</details>' : '';
    return '<div class="qdk-r" data-row="' + k + '"><div class="qdk-g"><div class="qdk-no">' + n + '</div><div class="qdk-nm"><b>' + esc(i.name) + '</b>' + pill(i.v) + '<i>' + esc(has ? i.files[0].what + ' · ' + day(i.files[0].at) : i.sub) + '</i></div>' +
      '<div class="qdk-fl ' + st[0] + '"><b>' + st[1] + '</b><i title="' + esc(st[2]) + '">' + esc(st[2]) + '</i></div>' +
      q('Presenting to', 'who', '<input list="qdk-people" maxlength="60" data-qdk-in="who" data-k="' + k + '" placeholder="Choose or type" aria-label="Presenting to, ' + esc(i.name) + '" value="' + esc(i.who) + '"' + lock + '>') +
      q('Presentation date', 'date', '<input type="date" data-qdk-in="date" data-k="' + k + '" aria-label="Presentation date, ' + esc(i.name) + '" value="' + esc(i.date) + '"' + lock + '>') +
      '<div class="qdk-ac">' + act + '</div></div>' + old + '</div>';
  }
  function rail(s) {
    var n = dirtyKeys(s).length; if (!n || s.busy || !window.IxSaveRail) return '';
    return window.IxSaveRail.html({ key: 'qdk', attr: 'data-qdk', note: '<b>' + n + (n === 1 ? ' answer' : ' answers') + ' not saved.</b> Finish deck saves its own; Save keeps them for later.', cancel: { label: 'Cancel changes', act: 'cancel' }, save: { label: 'Save answers', act: 'save' } });
  }

  // ── events ───────────────────────────────────────────────
  function here(t) { var e = t.closest && t.closest('#qdk'); return e ? S[e.getAttribute('data-qdk-p')] : null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qdk]'), s = b && here(b); if (!s || b.disabled) return;
    var a = b.getAttribute('data-qdk'), k = b.getAttribute('data-k'), i = k && s.work ? item(s, k) : null; e.stopPropagation();
    if (a === 'reload') { load(s.P); paint(S[s.P.id]); return; }
    if (s.busy) return;
    if (a === 'make') make(s, k);
    else if (a === 'finish') finish(s, k);
    else if (a === 'open') run(s, 'Opening…', function () { var f = i.files[Number(b.getAttribute('data-f'))]; return down(f.fid, f.name).then(function () { return f.name + ' is in your downloads. Edit it, then Save back here.'; }); });
    else if (a === 'save') saveAnswers(s);
    else {
      if (a === 'cancel') { s.work = copy(s.base); s.msg = ''; }
      else if (a === 'undo') i[b.getAttribute('data-w')] = item(s, k, 'base')[b.getAttribute('data-w')];
      else if (a === 'add') { s.add = ''; paint(s); document.getElementById('qdk-newname').focus(); return; }
      else if (a === 'add-no') s.add = null;
      else if (a === 'shown') s.sure = k;
      else if (a === 'shown-no') s.sure = '';
      else if (a === 'shown-yes') return change(s, k, 'Locking…', function (v, x) { x.shown = true; x.files[0].shown = true; }, i.name + ' is locked as presented.');
      else if (a === 'again') { s.keep = k; return change(s, k, 'Making a new copy…', function (v, x) { x.files.unshift({ fid: x.files[0].fid, name: x.files[0].name, at: new Date().toISOString(), what: 'New copy', shown: false }); x.shown = false; x.done = false; x.date = ''; }, 'A new copy of ' + i.name + ' is ready to edit. The presented one is kept.'); }
      paint(s);
    }
  }, true);
  document.addEventListener('input', function (e) {
    var t = e.target, s = here(t); if (!s) return;
    if (t.id === 'qdk-newname') { var was = !!s.add.trim(); s.add = t.value; if (was !== !!s.add.trim()) { paint(s); var n = document.getElementById('qdk-newname'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); } return; }
    var f = t.getAttribute('data-qdk-in'); if (!f) return;
    var k = t.getAttribute('data-k'), at = f === 'who' ? t.selectionStart : null; item(s, k)[f] = t.value; s.msg = ''; paint(s);
    var x = document.querySelector('#qdk [data-qdk-in="' + f + '"][data-k="' + k + '"]'); if (x) { x.focus(); if (at !== null) x.setSelectionRange(at, at); }
  }, true);
  document.addEventListener('change', function (e) {
    var t = e.target, k = t.getAttribute && t.getAttribute('data-qdk-file'), s = k && here(t); if (!s || !t.files.length) return;
    var f = t.files[0]; t.value = ''; if (k === '+') addOwn(s, f); else back(s, k, f);
  }, true);
  window.addEventListener('beforeunload', function (e) { if (Object.keys(S).some(function (p) { return dirty(p) || S[p].busy; })) { e.preventDefault(); e.returnValue = ''; } });

  window.QuillDecks = { html: html, dirty: dirty, put: put, get: get, down: down, fileName: fileName, forget: function () { S = {}; }, VERSION: '1.0.0' };
})();
