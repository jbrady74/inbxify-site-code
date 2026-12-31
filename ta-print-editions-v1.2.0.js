/* ta-print-editions-v1.2.0.js
   v1.2.0 (31 Dec 2026, Allocator Check Ads S1; ruled by Jeff, 31 Dec: "just a different tab that talks", "maybe you call it print
     management") PRINT EDITIONS, A TAB OF ITS OWN (Jeff picked the name). Everything about the print edition readers open, off The Allocator's rows:
     · The two switches: print editions on this title's site; links on ads, for all of the publisher's titles.
     · One list of every issue with a print edition, newest first, no year tabs; any heading sorts it. On a row: the issue date, Show to
       readers with what is happening now, ads linked, and one button: Make pages, Find ads, Check ads (until a person has looked at
       every page) or See ads. The ads screen is ix-edition-ads; it opens in place of the list.
     · Changed switches, dates and ticks wait for the gold save rail, and are never redrawn under the cursor.
     · A past issue moved in from Quill can be deleted (ix-content v1.7.17).
     It talks to The Allocator: an issue that finishes its Intake Review appears here by itself, with its pages made.
     The rail row is ta-chrome v1.0.18's; it says 'ta:print-view' { on } and this file shows its list in the PrintIssue pane, over
     whatever The Allocator has open there, which is left as it was.
   v1.1.x (30 Dec 2026) the same, on The Allocator's own rows. Jeff: too much room on the page meant for allocating.
   v1.0.0 (29 Dec 2026, Past Flipbooks S1) A NEW PRINT IMPORT JOINS THE TITLE'S PRINT EDITIONS BY ITSELF.
     · The issue date typed in "Read the PDF" is kept with ix-content as soon as reading starts.
     · When an Intake Review finishes (IxRefresh "print-review:finished"), the issue and its stored PDF join the list, and
       this browser makes its page pictures while Jeff works on. If the page is closed first, the row says Make pages.
     A failure here never stops the import; it says so in one line.
   NEEDS ix-content v1.7.16 (v1.7.17 to delete), ix-edition-maker v1.0.1, ix-ad-finder v1.0.2, ix-edition-ads v1.1.0, ix-save-rail,
     ix-refresh-helper, ix-header, ta-chrome v1.0.18, ta-print-editions css v1.2.0. TA_CONFIG.contentUrl, taItemId. HARDCODING: HC-P-PF1-14 the words. */
(function () {
  'use strict';
  if (window.TaPrintEditions) return;
  var VERSION = '1.2.0', NAME = 'Print Editions', TAG = '[ta-print-editions]';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var B = null;                                                                     // { pane, el, root, host }: the pane, our own box in it, the list, the ads screen
  var S = { ta: '', list: null, err: '', stale: '', loading: false, edits: {}, busy: '', say: {}, ask: '', thumbs: {}, ads: false, on: false, sort: ['date', -1] };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function api() { return String((window.TA_CONFIG || {}).contentUrl || '').replace(/\/+$/, ''); }
  function token() { var m = window.$memberstackDom; return m && typeof m.getMemberCookie === 'function' ? Promise.resolve(m.getMemberCookie()) : Promise.resolve(null); }
  function toast(t, kind) { if (window.IxToast && window.IxToast.show) window.IxToast.show(t, kind || 'ok'); }
  function why(e) { return (e && e.message) || String(e); }
  function key(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function nn(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function day(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? MON[+p[1] - 1].slice(0, 3) + ' ' + (+p[2]) + ', ' + p[0] : ''; }
  function redraw() { if (B) draw(); }
  function call(path, body, label) {
    if (!api()) return Promise.reject(new Error('TA_CONFIG.contentUrl is not set on this page.'));
    return token().then(function (t) {
      if (!t) throw new Error('You are not signed in. Sign in and try again.');
      var o = { method: body ? 'POST' : 'GET', credentials: 'omit', cache: 'no-store', headers: { Authorization: 'Bearer ' + t } };
      if (body) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); o.ixLabel = label; } else o.ixQuiet = true;
      return fetch(api() + path, o);
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.ok === false) throw new Error((j && j.error) || 'ix-content answered HTTP ' + r.status + '.'); return j; }); });
  }

  // ── the list ─────────────────────────────────────────────
  function load(ta) {
    if (ta) S.ta = ta; var mine = S.ta; if (!/^[0-9a-f]{24}$/.test(mine)) return Promise.resolve();
    S.loading = true;
    return call('/editions?taId=' + mine).then(function (j) { if (S.ta !== mine) return; S.list = j; S.stale = ''; }, function (e) { S.stale = 'The print editions could not be read: ' + why(e); console.warn(TAG, S.stale); })
      .then(function () { S.loading = false; redraw(); });
  }
  function all() { return (S.list && S.list.editions) || []; }
  function byId(id) { return all().filter(function (e) { return e.id === id; })[0]; }
  function usable(e) { return !!(e && (e.hasPdf || e.rev)); }                                 // a row can hold only a date: nothing to show yet
  // ── what is waiting to be saved ──────────────────────────
  function val(e, k) { var d = S.edits[e.id]; return d && k in d ? d[k] : e[k]; }
  function chg(e, k) { var d = S.edits[e.id]; return !!(d && k in d); }
  function set(e, k, v) { var d = S.edits[e.id] = S.edits[e.id] || {}; if (v === e[k]) delete d[k]; else d[k] = v; if (!Object.keys(d).length) delete S.edits[e.id]; }
  function topv(k) { return k in S.edits ? S.edits[k] : !!(S.list && S.list[k]); }
  function setTop(k, v) { if (v === !!S.list[k]) delete S.edits[k]; else S.edits[k] = v; }
  function dirty() { return Object.keys(S.edits).reduce(function (n, k) { return n + (k === 'onSite' || k === 'adLinks' ? 1 : Object.keys(S.edits[k]).length); }, 0); }

  // ── drawing ──────────────────────────────────────────────
  function sw(k, label) { return '<label class="tpe-ck tpe-sw-l' + (k in S.edits ? ' is-chg' : '') + '" data-tpe-top="' + k + '"><input type="checkbox"' + (topv(k) ? ' checked' : '') + (S.busy ? ' disabled' : '') + '><span>' + label + '</span></label>'; }
  function top() {
    var bad = function (t, act, w) { return t ? '<div class="tpe-bad" role="alert"><span>' + esc(t) + '</span><button type="button" class="tpe-a" data-tpe="' + act + '">' + w + '</button></div>' : ''; };
    var h = bad(S.err, 'close', 'Close') + bad(S.stale, 'again', 'Try again');
    if (!S.list) return h + (S.stale ? '' : '<div class="tpe-sw"><span class="tpe-m">Reading the print editions\u2026</span></div>');
    var pub = (S.list.title && S.list.title.publisher) || '';
    return h + '<div class="tpe-sw">' + sw('onSite', 'Show print editions on this title\u2019s site') + sw('adLinks', 'Links on ads, for all of ' + (pub ? esc(pub) + '\u2019s' : 'this publisher\u2019s') + ' titles') + '</div>';
  }
  // one list, sorted by any heading
  var COLS = [['name', 'Issue'], ['date', 'Issue date'], ['show', 'Show to readers'], ['ads', 'Ads linked']];
  function sortBy(e, k) { return k === 'show' ? readers(e) : k === 'ads' ? (e.ads + (e.found || 0) ? 1 + e.linked : 0) : k === 'name' ? key(e.name) : e.date || '9999'; }
  function sorted() {
    var s = S.sort; return all().filter(usable).sort(function (x, y) { var a = sortBy(x, s[0]), b = sortBy(y, s[0]); return (a < b ? -1 : a > b ? 1 : 0) * s[1] || (x.date < y.date ? 1 : -1); });
  }
  function head() {
    return '<div class="tpe-hd"><span></span>' + COLS.map(function (c) { var on = S.sort[0] === c[0]; return '<button type="button" class="tpe-so" data-tpe="sort" data-k="' + c[0] + '" aria-label="Sort by ' + c[1] + (on ? (S.sort[1] > 0 ? ', ascending' : ', descending') : '') + '">' + c[1] + (on ? '<i>' + (S.sort[1] > 0 ? '\u25B2' : '\u25BC') + '</i>' : '') + '</button>'; }).join('') + '<span></span><span></span></div>';
  }
  function info() {
    return window.IxInfo && window.IxInfo.badge ? window.IxInfo.badge({ file: 'ta-print-editions-v' + VERSION + '.js', version: VERSION, title: NAME,
      blurb: 'The print editions readers can open on this title\u2019s site: each issue\u2019s date, whether readers can open it, and its ads. Find ads reads every page with AI; Check ads opens them for a person to check, and a checked ad opens its advertiser\u2019s website. A new issue appears here when its Intake Review is finished.',
      scenarios: [{ name: 'ix-content \u00b7 /editions', note: 'the print editions, their dates, page pictures, ads and switches' }, { name: 'inbxify-anthropic-proxy', note: 'the AI that finds the ads' }],
      companions: 'ta-print-editions-v1.2.0.css \u00b7 ix-edition-ads v1.1.0 \u00b7 ix-ad-finder v1.0.2 \u00b7 ix-edition-maker v1.0.1 \u00b7 ta-chrome v1.0.18' }) : '';
  }
  function draw() {
    var l = sorted(), H = window.IxHeader;
    B.root.innerHTML = (H && H.render ? H.render({ icon: '\uD83D\uDCD6', title: NAME, actions: [H.refreshBtn({ attr: 'data-tpe-refresh' }), info()] }) : '<h2>' + NAME + '</h2>') + top() +
      (S.list ? (l.length ? head() + '<div class="tpe-list">' + l.map(row).join('') + '</div>' : '<p class="tpe-m">No print editions yet. An issue appears here when its Intake Review is finished in The Allocator.</p>') : '') + '<div data-tpe-rail></div>';
    var r = B.root.querySelector('[data-tpe-refresh]'); if (r) { if (window.IxRefresh && window.IxRefresh.wire) window.IxRefresh.wire(r, function () { return load(); }); else r.addEventListener('click', function () { load(); }); }
    rail(); covers();
  }
  function readers(e) {
    var d = val(e, 'date'); if (!e.rev) return 'Pages not made'; if (!d && !/20\d\d/.test(e.name)) return 'Needs its date';
    if (val(e, 'hidden')) return 'Hidden'; if (!topv('onSite')) return 'Hidden, site is off'; return d > (S.list.today || '') ? 'Opens ' + day(d).split(',')[0] : 'Showing now';   // the year is in the date beside it
  }
  function button(e) {
    var dis = S.busy ? ' disabled' : '', b = function (act, cls, t) { return '<button type="button" class="' + cls + ' tpe-b" data-tpe="' + act + '" data-id="' + e.id + '"' + dis + '>' + t + '</button>'; };
    if (!e.rev) return b('make', 'tpe-ink', 'Make pages');
    if (!window.IxEditionAds || !window.IxAdFinder) return '';
    if (e.found || (e.ads && e.checked === false)) return b('ads', 'tpe-ink', 'Check ads');
    return e.ads ? b('ads', 'tpe-line', 'See ads') : b('find', 'ix-ai-btn', 'Find ads');
  }
  function cellsOf(e) {
    if (S.say[e.id]) return '<span class="tpe-run tpe-cell"><i class="tpe-bar"></i><span data-tpe-say="' + e.id + '">' + esc(S.say[e.id]) + '</span></span>';
    var n = e.ads + (e.found || 0), dis = S.busy ? ' disabled' : '';
    return '<span class="tpe-cell tpe-c1"><input type="date" data-tpe-date="' + e.id + '" value="' + esc(val(e, 'date')) + '" class="' + (chg(e, 'date') ? 'is-chg' : '') + '" aria-label="Issue date of ' + esc(e.name) + '"' + dis + '></span>' +
      '<label class="tpe-cell tpe-c2 tpe-ck' + (chg(e, 'hidden') ? ' is-chg' : '') + '" data-tpe-show="' + e.id + '"><input type="checkbox" aria-label="Show ' + esc(e.name) + ' to readers"' + (val(e, 'hidden') ? '' : ' checked') + dis + '><span>' + esc(readers(e)) + '</span></label>' +
      '<span class="tpe-cell tpe-c3' + (n ? '' : ' tpe-m') + '">' + (n ? e.linked + ' of ' + n : 'No ads yet') + '</span><span class="tpe-cell tpe-c4">' + button(e) + '</span>';
  }
  function row(e) {
    return '<div class="tpe-row" data-tpe-past="' + e.id + '"><span class="tpe-cv">' + (S.thumbs[e.id] ? '<img src="' + S.thumbs[e.id] + '" alt="">' : '') + '</span>' +
      '<span class="tpe-is"><b>' + esc(e.name) + '</b><span class="tpe-m">' + (e.pages ? nn(e.pages, 'page', 'pages') : '') + '</span></span>' +
      (S.ask === e.id ? '<span class="tpe-ask"><span>Delete ' + esc(e.name) + ', with its ad checks? Quill keeps its PDF.</span><button type="button" class="tpe-ink tpe-b" data-tpe="del-yes" data-id="' + e.id + '">Delete</button><button type="button" class="tpe-a" data-tpe="del-no">Keep</button></span>'
        : cellsOf(e) + '<span class="tpe-c5">' + (e.canDelete && !S.busy ? '<button type="button" class="tpe-a" data-tpe="del" data-id="' + e.id + '" aria-label="Delete ' + esc(e.name) + '">Delete</button>' : '') + '</span>') + '</div>';
  }
  function covers() {   // each issue's first page, once
    B.root.querySelectorAll('[data-tpe-past]').forEach(function (r) {
      var id = r.getAttribute('data-tpe-past'), e = byId(id); if (!e || !e.rev || S.thumbs[id] != null) return; S.thumbs[id] = '';
      token().then(function (t) { return fetch(api() + '/editions/' + id + '/' + e.rev + '/t/1', { ixQuiet: true, credentials: 'omit', headers: { Authorization: 'Bearer ' + t } }); }).then(function (x) { if (!x.ok) throw new Error('HTTP ' + x.status); return x.blob(); })
        .then(function (b) { S.thumbs[id] = URL.createObjectURL(b); var c = B.root.querySelector('[data-tpe-past="' + id + '"] .tpe-cv'); if (c) c.innerHTML = '<img src="' + S.thumbs[id] + '" alt="">'; }).catch(function (x) { console.warn(TAG, 'cover of ' + e.name + ': ' + why(x)); });
    });
  }
  function rail() {
    var r = B && B.root.querySelector('[data-tpe-rail]'), n = dirty(); if (!r) return;
    r.innerHTML = n && window.IxSaveRail ? window.IxSaveRail.html({ key: 'tpe', attr: 'data-tpe', note: '<b>' + nn(n, 'change', 'changes') + ' not saved</b>', cancel: { label: 'Cancel', act: 'cancel', disabled: S.busy === 'save' }, save: { label: S.busy === 'save' ? 'Saving\u2026' : 'Save', act: 'save', disabled: !!S.busy } }) : '';
  }
  function sync() {   // after a change: the marks and the words, never the boxes themselves
    B.root.querySelectorAll('[data-tpe-top]').forEach(function (l) { l.classList.toggle('is-chg', l.getAttribute('data-tpe-top') in S.edits); });
    B.root.querySelectorAll('[data-tpe-date]').forEach(function (i) { var e = byId(i.getAttribute('data-tpe-date')); if (e) i.classList.toggle('is-chg', chg(e, 'date')); });
    B.root.querySelectorAll('[data-tpe-show]').forEach(function (l) { var e = byId(l.getAttribute('data-tpe-show')); if (e) { l.classList.toggle('is-chg', chg(e, 'hidden')); l.querySelector('span').textContent = readers(e); } });
    rail();
  }

  // ── what the controls do ─────────────────────────────────
  function change(t) {
    if (!S.list || S.busy) return; var l = t.closest('[data-tpe-top]'), s = t.closest('[data-tpe-show]'), e;
    if (l) setTop(l.getAttribute('data-tpe-top'), t.checked);
    else if (s && (e = byId(s.getAttribute('data-tpe-show')))) set(e, 'hidden', !t.checked);
    else if (t.hasAttribute('data-tpe-date') && (e = byId(t.getAttribute('data-tpe-date')))) set(e, 'date', t.value);
    else return; sync();
  }
  function click(ev) {
    var b = ev.target.closest('[data-tpe]'); if (!b || b.disabled) return; var k = b.getAttribute('data-tpe'), e = byId(b.getAttribute('data-id'));
    if (k === 'sort') { var c = b.getAttribute('data-k'); S.sort = [c, S.sort[0] === c ? -S.sort[1] : c === 'name' ? 1 : -1]; redraw(); var again = B.root.querySelector('[data-k="' + c + '"]'); if (again) again.focus(); return; }
    if (k === 'again') { S.stale = ''; redraw(); load(); } else if (k === 'close') { S.err = ''; redraw(); }
    else if (k === 'cancel') { if (S.busy !== 'save') { S.edits = {}; redraw(); } }
    else if (S.busy) return;
    else if (k === 'save') save();
    else if (k === 'del') { S.ask = e.id; redraw(); } else if (k === 'del-no') { S.ask = ''; redraw(); }
    else if (k === 'del-yes') del(e); else if (k === 'make') make(e); else if (k === 'find') findAds(e); else if (k === 'ads') showAds(e);
  }
  function visible() { return !!B && S.on && B.root.offsetParent !== null; }
  function run(e, words) { S.busy = 'run'; S.err = ''; S.ask = ''; S.say[e.id] = words; redraw(); }
  function tell(id, words) { S.say[id] = words; var s = B && B.root.querySelector('[data-tpe-say="' + id + '"]'); if (s) s.textContent = words; else redraw(); }
  function done(e) { delete S.say[e.id]; S.busy = ''; }
  function save() {
    var rows = [], b = { taId: S.ta };
    Object.keys(S.edits).forEach(function (k) { if (k === 'onSite' || k === 'adLinks') b[k] = S.edits[k]; else rows.push(Object.assign({ id: k }, S.edits[k])); });
    if (rows.length) b.rows = rows; S.busy = 'save'; S.err = ''; redraw();
    call('/editions/save', b, 'Save print editions').then(function () { S.edits = {}; S.busy = ''; return load(); }).then(function () { if (!S.stale) toast('Saved.'); }, function (x) { S.busy = ''; S.err = 'Not saved: ' + why(x); redraw(); });
  }
  function del(e) {
    run(e, 'Deleting\u2026');
    call('/editions/' + e.id + '/delete', { taId: S.ta }, 'Delete past issue').then(function () { delete S.edits[e.id]; done(e); return load(); }).then(function () { toast(e.name + ' is out of the archive. It can be moved in again from Quill.'); }, function (x) { done(e); S.err = why(x); redraw(); });
  }
  function maker() { if (!window.IxEditionMaker) throw new Error('ix-edition-maker is not on this page.'); return window.IxEditionMaker; }
  function pages(e) { return Promise.resolve().then(function () { return maker().make({ id: e.id, api: api(), token: token, say: function (w, d, n) { tell(e.id, w + (n ? ': ' + d + ' of ' + n : '\u2026')); } }); }); }
  function make(e) {
    run(e, 'Reading the PDF\u2026');
    pages(e).then(function () { done(e); return load(); }).then(function () { toast(e.name + ': its pages are ready. Next: Find ads.'); }, function (x) { done(e); S.err = e.name + ': ' + why(x); redraw(); });
  }
  function ed(e) { return { id: e.id, rev: e.rev, pages: e.pages, name: e.name }; }
  function findAds(e) {
    run(e, 'Reading page 1 of ' + e.pages);
    window.IxEditionAds.find({ edition: ed(e), api: api(), token: token, say: function (d, n) { tell(e.id, d < n ? 'Reading page ' + (d + 1) + ' of ' + n : 'Keeping what was found'); } }).then(function (f) { return load().then(function () { return f; }); }).then(function (f) {
      done(e); var bad = f.failed.length ? 'Page' + (f.failed.length > 1 ? 's ' : ' ') + f.failed.join(', ') + ' of ' + e.name + ' could not be read.' : '';
      if (visible() && byId(e.id)) { showAds(byId(e.id), bad, f.failed); return; }                 // else he is on something else: leave him there
      S.err = bad; redraw(); toast(f.found ? nn(f.found, 'ad', 'ads') + ' found in ' + e.name + '. Press Check ads on its row in Print Editions.' : 'No ads were found in ' + e.name + '.');
    }, function (x) { done(e); S.err = 'Find ads stopped: ' + why(x); redraw(); });
  }
  function showAds(e, bad, failed) {
    var y = window.scrollY; S.ads = true; S.ask = ''; S.err = ''; B.root.hidden = true;
    window.IxEditionAds.open(B.host, { edition: ed(e), api: api(), token: token, back: NAME, err: bad || '', failed: failed || [], close: function (t) { S.ads = false; B.root.hidden = false; redraw(); window.scrollTo(0, y); if (t) toast(t); load(); } });
  }

  // ── a new print import ───────────────────────────────────
  function join(o) { return Promise.resolve().then(function () { return maker().post(api(), token, '/editions/join', o); }); }
  function date(o) {   // { taId, name, date }
    if (!o || !o.date) return Promise.resolve(null);
    return join({ taId: o.taId, name: String(o.name || '').trim(), date: o.date }).catch(function (e) { console.warn(TAG, 'date not kept: ' + why(e)); toast('The issue date was not kept: ' + why(e) + ' Set it in Print Editions.', 'error'); });
  }
  function finished(d) {
    if (!d || !d.taId || !d.issueName || !d.pdfUrl) return; var e = null; S.ta = S.ta || d.taId;
    join({ taId: d.taId, name: d.issueName, url: d.pdfUrl }).then(function (j) {
      e = j.edition; if (e.rev) return load(); S.say[e.id] = 'Making the pages\u2026';
      return load().then(function () { return pages(e); }).then(function () { delete S.say[e.id]; return load(); }).then(function () { toast(d.issueName + ' is in Print Editions. Find its ads there when you are ready.'); });
    }).catch(function (x) { if (e) delete S.say[e.id]; console.warn(TAG, why(x)); redraw(); toast(d.issueName + ' has no print edition yet: ' + why(x) + ' In Print Editions, press Make pages on its row.', 'error'); });
  }
  window.addEventListener('beforeunload', function (e) { if (S.busy || dirty() || Object.keys(S.say).length || (window.IxEditionAds && window.IxEditionAds.busy())) { e.preventDefault(); e.returnValue = ''; } });

  // ── the tab ──────────────────────────────────────────────
  function taId() { var c = window.TA_CONFIG || {}, el = document.querySelector('.ta-item'); return String(c.taItemId || (el && (el.getAttribute('data-title-id') || el.getAttribute('title-admin-id') || el.getAttribute('data-title-admin-id'))) || '').trim(); }
  function mount() {
    if (B) return true; var p = document.querySelector('.w-tab-pane[data-w-tab="PrintIssue"]') || document.querySelector('div.tab-pane-printissue'); if (!p) return false;
    var el = document.createElement('div'); el.className = 'tpe ix-own'; el.innerHTML = '<div class="tpe-root"></div><div class="tpe-ads" hidden></div>'; p.appendChild(el);
    B = { pane: p, el: el, root: el.firstChild, host: el.lastChild };
    B.root.addEventListener('click', click); B.root.addEventListener('change', function (e) { change(e.target); }); B.root.addEventListener('input', function (e) { if (e.target.type === 'date') change(e.target); });
    return true;
  }
  function view(on) {   // The Allocator's own things in the pane are hidden by the pane's class, never touched
    if (!mount()) return; var was = S.on; S.on = !!on; B.pane.classList.toggle('tpe-on', S.on); if (!S.on || was) return;
    if (!S.ads) { S.ask = ''; draw(); if (!S.busy) load(taId()); }
  }
  document.addEventListener('ta:print-view', function (e) { view(e.detail && e.detail.on); });
  window.TaPrintEditions = { version: VERSION, date: date, finished: finished, view: view };
  if (window.IxRefresh && window.IxRefresh.on) window.IxRefresh.on('print-review:finished', finished);
  else console.warn(TAG + ' ix-refresh-helper is not on this page before this file.');
})();
