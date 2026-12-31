// quill-past-issues-v1.1.1.js
// ============================================================
// INBXIFY — Quill · Onboarding · Past issues
//
// v1.1.1 (31 Dec 2026, Jeff) the print edition has its own tab on TA Studio, Print Management; the button goes there. Words and address only.
// v1.1.0 (30 Dec 2026, Allocator Check Ads S1; Jeff: checking ads happens every month, so it is not onboarding) — ONLY THE MOVE STAYS HERE.
//   The archive list, issue dates, show/hide, the two switches and the ads are on TA Studio, The Allocator (ta-print-editions v1.1.0).
//   This tab links the print title, moves its issues, and has a button to that title's Allocator (needs ix-content v1.7.17 for its
//   address). HARDCODING: HC-P-ACA-3 the way there, /title-admin/{slug}#PrintIssue (QUILL_CONFIG.titleRoute overrides).
// v1.0.5 (30 Dec 2026, Quill Reorganization S1) On a publisher's page the title list holds only that publisher's titles: only(ids).
// v1.0.4 (30 Dec 2026, Jeff) An issue says Check ads until a person has looked at every page of it (ix-content v1.7.16).
// v1.0.3 (30 Dec 2026, Jeff) — FIND THE ADS. An issue with its pages made has Find ads; the search reads every page, then opens the
//   cards to check (quill-edition-ads v1.0.0). A search not saved yet says Check ads; a checked issue says See ads.
// v1.0.2 (30 Dec 2026, Jeff) — "None found" under Ads linked now says "Not checked yet": the issue has ads, nobody has boxed them.
// v1.0.1 (30 Dec 2026, Jeff) — NO DATE TYPED MEANS THE 1ST OF THE MONTH. Issues still in Quill open with the 1st of their
//   month filled in; type another day when there is one. The archive does the same (ix-content v1.7.13). The Issue column
//   sorts by month and year, not by letter. Ticks and labels sit on their row's centre line (css v1.0.1).
// v1.0.0 (29 Dec 2026, Past Flipbooks S1; ruled by Jeff 29 Dec) — MOVE A SIGNED TITLE'S PRINT ISSUES INTO ITS ARCHIVE.
//   One title at a time (quill-onboarding v1.0.2 opens this as its Past issues sub-tab):
//   1 · THE LINK. The print title in Prospecting that this live title was. Quill offers the one with the same name; you
//       confirm it. From then on its issues, their PDFs, the title and the prospect cannot be deleted (ix-prospect v1.0.30).
//   2 · STILL IN QUILL. Its saved issues, each with a tick, a name and a date you type. An issue with no PDF is named and
//       cannot be ticked. "Move" copies each PDF to the archive, then this browser makes the page pictures. An issue
//       already in the archive is not offered again, so moving twice adds nothing twice.
//   3 · IN THE ARCHIVE. Every print edition of the title, new print imports included: name, date, whether its pages are
//       ready, how many ads are linked, and whether readers can see it. Nothing shows to readers until "Show print
//       editions on this title's site" is on. "Links on ads" is one switch for all of the publisher's titles.
//       Changed cells wait for the save rail.
//   HARDCODING (provisional): HC-P-PF1-12 the words here; HC-P-PF1-13 the two Worker addresses (QUILL_CONFIG overrides).

(function () {
  'use strict';
  var FILE = 'quill-past-issues-v1.1.1.js', VERSION = '1.1.1';
  var QC = window.QUILL_CONFIG || {};
  var CONTENT = String(QC.contentUrl || 'https://ix-content.jeff-2cd.workers.dev').replace(/\/+$/, '');        // HC-P-PF1-13
  var PROSPECT = String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var host = null, token = null, S = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(q) { return host.querySelector(q); }
  function fold(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(now|magazine|the)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function when(s) { var t = key(s), y = /\b20\d\d\b/.exec(t), at = 99, m = 0; MON.forEach(function (n, i) { var p = t.search(new RegExp('\\b' + n.slice(0, 3).toLowerCase())); if (p > -1 && p < at) { at = p; m = i + 1; } });   // v1.0.1
    return (y ? y[0] : '0000') + (m < 10 ? '0' : '') + m + t; }
  function day(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? MON[+p[1] - 1].slice(0, 3) + ' ' + (+p[2]) + ', ' + p[0] : ''; }
  function nn(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function get(base, path) { return api(base, path); }
  function api(base, path, body) {
    return Promise.resolve(token()).then(function (tok) {
      if (!tok) throw new Error('Not logged in: sign in to Quill again.');
      var h = { Authorization: 'Bearer ' + tok }; if (body) h['Content-Type'] = 'application/json';
      return fetch(base + path, { method: body ? 'POST' : 'GET', headers: h, cache: 'no-store', body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
      if (!r.ok || !j || j.ok === false) throw new Error((j && j.error) || (base === CONTENT ? 'ix-content' : 'ix-prospect') + ' answered HTTP ' + r.status + '.');
      return j;
    }); });
  }

  // ── open the tab ─────────────────────────────────────────
  function mount(el, tokenFn) {
    host = el; token = tokenFn; S = { titles: [], ta: '', list: null, pubs: null, reads: null, link: null, pick: {}, form: {}, busy: '', say: {}, err: '', ok: '', sort: { q: ['date', -1] } };
    host.classList.add('qpi');
    host.innerHTML = '<div class="qpi-pick"><label for="qpi-sel">Title</label> <select id="qpi-sel"><option value="">Reading titles…</option></select> <span id="qpi-sum"></span></div><div id="qpi-body"></div>';
    host.addEventListener('click', onClick); host.addEventListener('change', onChange); host.addEventListener('input', onInput);
    window.addEventListener('beforeunload', function (e) { if (S.busy) { e.preventDefault(); e.returnValue = ''; } });
    Promise.all([get(CONTENT, '/editions/titles'), get(PROSPECT, '/vl/prospects').catch(function (e) { S.pubErr = e.message; return { publishers: [] }; })]).then(function (x) {
      S.titles = x[0].titles || []; S.pubs = x[1].publishers || [];
      fillTitles();
      if (x[0].files === false) { S.err = 'ix-content has no FILES storage bound, so nothing can be moved yet.'; paint(); }
    }).catch(function (e) { $('#qpi-sel').innerHTML = '<option value="">' + esc(e.message) + '</option>'; });
  }
  var onlyIds = null;                                                     // v1.0.5: null = every title
  function only(ids) { var k = JSON.stringify(ids || null); if (k === JSON.stringify(onlyIds)) return; onlyIds = ids || null; if (host && S && S.titles.length) fillTitles(); }
  function fillTitles() {
      var by = {}; S.titles.filter(function (t) { return !onlyIds || onlyIds.indexOf(t.taId) >= 0 || (t.taId === S.ta && S.busy); }).forEach(function (t) { (by[t.publisher || 'No publisher'] = by[t.publisher || 'No publisher'] || []).push(t); });
      $('#qpi-sel').innerHTML = '<option value="">Pick a title</option>' + Object.keys(by).sort().map(function (p) {
        return '<optgroup label="' + esc(p) + '">' + by[p].map(function (t) { return '<option value="' + esc(t.taId) + '">' + esc(t.name) + (t.issues ? ' · ' + t.issues : '') + '</option>'; }).join('') + '</optgroup>'; }).join('');
      if (S.ta && onlyIds && onlyIds.indexOf(S.ta) < 0 && !S.busy) open('');
      $('#qpi-sel').value = S.ta || '';
  }

  function open(ta) {
    S.ta = ta; S.list = null; S.reads = null; S.link = null; S.pick = {}; S.form = {}; S.say = {}; S.err = ''; S.ok = ''; S.unlink = false; S.choose = '';
    $('#qpi-sum').textContent = ''; paint(); if (!ta) return Promise.resolve();
    S.link = findLink(ta);
    return Promise.all([loadList(ta), S.link ? loadReads(ta) : null]).catch(function (e) { if (S.ta === ta) { S.err = e.message; } }).then(function () { if (S.ta === ta) paint(); });
  }
  function loadList(ta) { return get(CONTENT, '/editions?taId=' + ta).then(function (j) { if (S.ta === ta) S.list = j; }); }
  function loadReads(ta) { var L = S.link; return get(PROSPECT, '/vl/prospects/publishers/' + L.P.id + '/reads').then(function (j) {
    if (S.ta !== ta) return; S.reads = (j.reads || []).filter(function (r) { return r.titleId === L.T.id; }); }); }
  function findLink(ta) { var hit = null; (S.pubs || []).forEach(function (P) { (P.titles || []).forEach(function (T) { if (T.liveTaId === ta) hit = { P: P, T: T }; }); }); return hit; }
  function suggested(ta) { var t = S.titles.filter(function (x) { return x.taId === ta; })[0], n = fold(t && t.name), hits = [];
    (S.pubs || []).forEach(function (P) { (P.titles || []).forEach(function (T) { if (!T.liveTaId && n && fold(T.name) === n) hits.push(T.id); }); }); return hits.length === 1 ? hits[0] : ''; }

  // ── painting ─────────────────────────────────────────────
  function paint() {
    var b = $('#qpi-body'), y = window.scrollY; if (!S.ta && !S.err) { b.innerHTML = ''; return; }
    var h = S.err ? '<div class="qpi-bad" role="alert">' + esc(S.err) + '</div>' : '';
    h += S.ok ? '<div class="qpi-ok" role="status">' + esc(S.ok) + '</div>' : '';
    if (S.ta && !S.list && !S.err) h += '<div class="qpi-wait"><span class="qpf-bar"></span>Reading this title’s print issues…</div>';
    if (S.list) { h += archive() + quill(); }
    b.innerHTML = h; if (window.scrollY !== y) window.scrollTo(0, y);
  }
  function th(tbl, k, label, cls) { var s = S.sort[tbl], on = s[0] === k; return '<th' + (cls ? ' class="' + cls + '"' : '') + ' aria-sort="' + (on ? (s[1] > 0 ? 'ascending' : 'descending') : 'none') + '"><button type="button" data-sort="' + tbl + ':' + k + '">' + label + (on ? '<i>' + (s[1] > 0 ? '▲' : '▼') + '</i>' : '') + '</button></th>'; }
  function sorted(tbl, rows, f) { var s = S.sort[tbl]; return rows.slice().sort(function (x, y) { var a = f(x, s[0]), b = f(y, s[0]); return (a < b ? -1 : a > b ? 1 : 0) * s[1]; }); }
  function archive() {   // v1.1.0: how many are there, and the way to them
    var n = S.list.editions.length, t = S.titles.filter(function (x) { return x.taId === S.ta; })[0] || {}, make = S.list.editions.filter(function (e) { return e.hasPdf && !e.rev; }).length;
    var url = t.slug ? String(QC.titleRoute || '/title-admin/{slug}').replace('{slug}', encodeURIComponent(t.slug)) + '#PrintManagement' : '';                 // HC-P-ACA-3
    return '<div class="qpi-h"><h2>In the archive</h2><span>' + (n ? nn(n, 'issue', 'issues') + (make ? ', ' + make + ' with pages still to make' : '') : 'No issues yet') + '</span>' +
      (n && url ? '<a class="qpf-btn qpi-to" href="' + esc(url) + '">Open Print Management</a>' : '') + '</div>' +
      (n ? '<p class="qpi-p">Print Management is where you check an issue\u2019s ads, set its date and show it to readers.</p>' : '');
  }
  function nameOf(r) { return /\d{4}/.test(r.label || '') ? r.label : MON[+r.month.slice(5) - 1] + ' ' + r.month.slice(0, 4); }
  function left() { var have = {}; S.list.editions.forEach(function (e) { if (e.hasPdf) have[key(e.name)] = 1; if (e.from) have[e.from] = 1; });
    return (S.reads || []).filter(function (r) { return !have[key(nameOf(r))] && !have['prospects/' + S.link.P.id + '/issues/' + S.link.T.id + '/' + r.month + '.pdf']; }); }
  function f(r, k) { var x = S.form[r.id] || {}; return k in x ? x[k] : k === 'name' ? nameOf(r) : r.month + '-01'; }   // v1.0.1
  function quill() {
    var h = '<div class="qpi-h"><h2>Still in Quill</h2>';
    if (S.pubErr) return h + '</div><p class="qpi-bad">' + esc(S.pubErr) + '</p>';
    if (!S.link) {
      var sg = S.choose || suggested(S.ta);
      return h + '</div><p class="qpi-p">Which print title in Prospecting is this? Once linked, its issues and their PDFs cannot be deleted.</p><div class="qpi-link"><select id="qpi-pt" aria-label="Print title in Prospecting"><option value="">Pick the print title</option>' +
        S.pubs.map(function (P) { var ts = (P.titles || []).filter(function (T) { return !T.liveTaId; }); return ts.length ? '<optgroup label="' + esc(P.name) + '">' + ts.map(function (T) { return '<option value="' + esc(T.id) + '"' + (T.id === sg ? ' selected' : '') + '>' + esc(T.name) + '</option>'; }).join('') + '</optgroup>' : ''; }).join('') +
        '</select> <button type="button" class="qpf-btn" data-act="link"' + (sg && !S.busy ? '' : ' disabled') + '>Link</button>' + (sg && !S.choose ? ' <span class="m">Same name as this title. Check it, then press Link.</span>' : '') + '</div>';
    }
    h += '<span class="m">Linked to ' + esc(S.link.T.name) + ', ' + esc(S.link.P.name) + '</span>' + (S.unlink
      ? '<span class="qpi-q">Take the link off? Its issues could then be deleted in Prospecting. <a data-act="unlink-go">Take it off</a> · <a data-act="unlink-no">Cancel</a></span>'
      : '<a data-act="unlink">Change</a>') + '</div>';
    if (!S.reads) return h + '<p class="qpi-none">Reading its issues…</p>';
    var rows = left(), can = rows.filter(function (r) { return r.pdf; }), n = can.filter(function (r) { return S.pick[r.id]; }).length;
    if (!rows.length) return h + '<p class="qpi-none">' + (S.reads.length ? 'Nothing left to move. All ' + S.reads.length + ' saved issues are in the archive.' : 'No saved issues for this print title.') + '</p>';
    h += '<div class="qpf-tbl"><table class="qpf-t"><colgroup><col style="width:6%"><col style="width:28%"><col style="width:20%"><col style="width:10%"><col style="width:36%"></colgroup><thead><tr class="qpf-h"><th><input type="checkbox" data-all' + (can.length && n === can.length ? ' checked' : '') + (can.length && !S.busy ? '' : ' disabled') + ' aria-label="Tick every issue that has its PDF"></th>' +
      th('q', 'name', 'Issue') + th('q', 'date', 'Issue date') + th('q', 'pages', 'Pages', 'n') + th('q', 'pdf', 'PDF') + '</tr></thead><tbody>';
    sorted('q', rows, function (r, k) { return k === 'date' ? r.month : k === 'name' ? when(f(r, 'name')) : k === 'pdf' ? (r.pdf ? 1 : 0) : r[k] || 0; }).forEach(function (r) {
      var need = S.tried && S.pick[r.id] && !f(r, 'date');
      h += '<tr' + (r.pdf ? '' : ' class="off"') + '><td><input type="checkbox" data-pick="' + r.id + '"' + (S.pick[r.id] ? ' checked' : '') + (r.pdf && !S.busy ? '' : ' disabled') + ' aria-label="Move ' + esc(f(r, 'name')) + '"></td>' +
        '<td><input type="text" maxlength="60" data-f="' + r.id + ':name" value="' + esc(f(r, 'name')) + '" aria-label="Issue name"' + (r.pdf && !S.busy ? '' : ' disabled') + '></td>' +
        '<td><input type="date" data-f="' + r.id + ':date" value="' + esc(f(r, 'date')) + '" aria-label="Issue date of ' + esc(f(r, 'name')) + '"' + (need ? ' class="need"' : '') + (r.pdf && !S.busy ? '' : ' disabled') + '></td>' +
        '<td class="n">' + (r.pages || '') + '</td><td>' + (S.say[r.id] ? '<span class="qpi-run">' + esc(S.say[r.id]) + '</span>' : r.pdf ? 'Kept' : '<span class="no">Missing. Add it in Prospecting, on this issue</span>') + '</td></tr>';
    });
    return h + '</tbody></table></div><div class="qpi-go"><button type="button" class="qpf-btn" data-act="move"' + (n && !S.busy ? '' : ' disabled') + '>Move ' + nn(n, 'issue', 'issues') + ' to the archive</button>' +
      (S.busy === 'move' ? '<span class="qpi-run">Keep this page open until it finishes.</span>' : '') + '</div>';
  }
  function fail(e) { S.err = (e && e.message) || String(e); }
  function onClick(ev) {
    if (!ev.target.isConnected) return;
    var so = ev.target.closest('[data-sort]');
    if (so) { var p = so.getAttribute('data-sort').split(':'), s = S.sort[p[0]]; S.sort[p[0]] = [p[1], s[0] === p[1] ? -s[1] : 1]; paint(); return; }
    var a = ev.target.closest('[data-act]'); if (!a || a.disabled) return; var act = a.getAttribute('data-act');
    if (S.busy) return;
    else if (act === 'link') { var pt = $('#qpi-pt').value; if (pt) link(pt, S.ta); }
    else if (act === 'unlink') { S.unlink = true; paint(); }
    else if (act === 'unlink-no') { S.unlink = false; paint(); }
    else if (act === 'unlink-go') link(S.link.T.id, '');
    else if (act === 'move') move();
  }
  function onChange(ev) {
    if (!ev.target.isConnected) return;
    var t = ev.target, g = function (k) { return t.getAttribute(k); };
    if (t.id === 'qpi-sel') {
      if (S.busy) { t.value = S.ta; S.err = 'Wait until this finishes, then pick another title.'; paint(); return; }
      open(t.value); return;
    }
    if (t.id === 'qpi-pt') { S.choose = t.value; paint(); return; }
    if (t.hasAttribute('data-pick')) { if (t.checked) S.pick[g('data-pick')] = 1; else delete S.pick[g('data-pick')]; paint(); return; }
    if (t.hasAttribute('data-all')) { S.pick = {}; if (t.checked) left().forEach(function (r) { if (r.pdf) S.pick[r.id] = 1; }); paint(); }
  }
  function onInput(ev) {   // typed: nothing is redrawn under the cursor
    var t = ev.target, a = t.getAttribute('data-f'); if (!a) return; var p = a.split(':');
    (S.form[p[0]] = S.form[p[0]] || {})[p[1]] = t.value; if (t.value) t.classList.remove('need');
  }
  function link(tid, ta) {
    var t = S.titles.filter(function (x) { return x.taId === S.ta; })[0]; S.busy = 'link'; S.err = ''; S.ok = ''; paint();
    api(PROSPECT, '/vl/prospects/titles/' + tid + '/live', { taId: ta, taName: ta ? t.name : '' }).then(function (j) {
      S.pubs.forEach(function (P) { (P.titles || []).forEach(function (T) { if (T.id === tid) { T.liveTaId = j.title.liveTaId; T.liveName = j.title.liveName; } }); });
      S.unlink = false; S.choose = ''; S.reads = null; S.pick = {}; S.link = findLink(S.ta); paint(); if (S.link) return loadReads(S.ta);
    }).catch(fail).then(function () { S.busy = ''; paint(); });
  }
  function pages(id, sayId) {
    return window.IxEditionMaker.make({ id: id, api: CONTENT, token: token, say: function (w, d, n) { S.say[sayId] = w + (n ? ': ' + d + ' of ' + n : '…'); live(sayId); } });
  }
  function live(id) {   // the row's own words, without redrawing the table on every page
    var c = host.querySelector('[data-pick="' + id + '"]'), tr = c && c.closest('tr'), sp = tr && tr.querySelector('.qpi-run');
    if (sp) sp.textContent = S.say[id]; else paint();
  }
  function move() {
    var todo = left().filter(function (r) { return r.pdf && S.pick[r.id]; }).sort(function (a, b) { return a.month < b.month ? 1 : -1; });
    S.tried = true; S.err = ''; S.ok = '';
    var bad = todo.filter(function (r) { return !f(r, 'date') || !f(r, 'name').trim(); });
    if (bad.length) { S.err = 'Give ' + bad.map(function (r) { return f(r, 'name') || r.month; }).join(', ') + ' an issue date and a name first. Nothing was moved.'; paint(); return; }
    var names = todo.map(function (r) { return key(f(r, 'name')); }), twice = names.filter(function (n, i) { return names.indexOf(n) !== i; });
    if (twice.length) { S.err = 'Two ticked issues have the same name (' + twice[0] + '). Nothing was moved.'; paint(); return; }
    S.busy = 'move'; todo.forEach(function (r) { S.say[r.id] = 'Waiting'; }); paint();
    var ok = 0, errs = [], seq = Promise.resolve();
    todo.forEach(function (r) { seq = seq.then(function () {
      S.say[r.id] = 'Copying the PDF…'; live(r.id);
      return api(CONTENT, '/editions/move', { taId: S.ta, name: f(r, 'name').trim(), date: f(r, 'date'), from: { publisherId: S.link.P.id, titleId: S.link.T.id, month: r.month } })
        .then(function (j) { return j.edition.rev ? j : pages(j.edition.id, r.id); })
        .then(function () { ok++; delete S.pick[r.id]; S.say[r.id] = 'Moved'; live(r.id); }, function (e) { errs.push(f(r, 'name') + ': ' + e.message); S.say[r.id] = 'Stopped'; live(r.id); });
    }); });
    seq.then(function () { return loadList(S.ta).catch(fail); }).then(function () {
      S.busy = ''; S.say = {}; S.tried = false;
      if (errs.length) S.err = errs.join(' · ');
      if (ok) { S.ok = nn(ok, 'issue is', 'issues are') + ' in the archive.' + (S.list && S.list.onSite ? '' : ' Readers see nothing until you switch print editions on in Print Management.');
        try { if (!errs.length && window.IxCelebrate) window.IxCelebrate.play({ title: nn(ok, 'issue', 'issues') + ' moved', sub: 'Next: check their ads in Print Management' }); } catch (e) {} }
      paint();
    });
  }
  window.QuillPastIssues = { version: VERSION, file: FILE, mount: mount, only: only };
})();
