/* ta-print-editions-v1.1.1.js
   v1.1.1 (30 Dec 2026, Jeff: "it's not intuitive") THE READERS COLUMN SAYS WHAT IS HAPPENING. The heading is "Show to readers", so the tick
     explains itself. Beside it: Showing now, Opens Jan 1, Hidden, or Hidden, site is off. Ads linked says No ads yet. Words only.
   v1.1.0 (30 Dec 2026, Allocator Check Ads S1; row approved by Jeff, 30 Dec) THE PRINT EDITION ON EACH ISSUE'S ROW IN THE ALLOCATOR.
     Moved here from Quill's Past issues tab, because each new issue needs it every month:
     · The two switches above the list: print editions on this title's site; links on ads, for all of the publisher's titles.
     · On the row: the issue date, whether readers can open it, ads linked, and one button: Make pages, Find ads, Check ads (until a
       person has looked at every page) or See ads. The ads screen is ix-edition-ads; it opens in place of the list.
     · Changed switches, dates and ticks wait for the gold save rail, and are never redrawn under the cursor.
     · A past issue moved in from Quill has no items to allocate; it gets its own row, and can be deleted (ix-content v1.7.17).
     ta-print-issues v3.14.0 draws the rows and calls: bind, load, years, past, top, head, cells, pastRow, rail, handle.
     An issue and its print edition are two records; they are matched by the issue's name, as ix-content does.
   v1.0.0 (29 Dec 2026, Past Flipbooks S1) A NEW PRINT IMPORT JOINS THE TITLE'S PRINT EDITIONS BY ITSELF.
     · The issue date typed in "Read the PDF" is kept with ix-content as soon as reading starts.
     · When an Intake Review finishes (IxRefresh "print-review:finished"), the issue and its stored PDF join the list, and
       this browser makes its page pictures while Jeff works on. If the page is closed first, the row says Make pages.
     A failure here never stops the import; it says so in one line.
   NEEDS ix-content v1.7.16 (v1.7.17 to delete), ix-edition-maker v1.0.1, ix-ad-finder v1.0.2, ix-edition-ads v1.1.0, ix-save-rail,
     ix-refresh-helper, ta-print-issues css v3.3.0. TA_CONFIG.contentUrl. HARDCODING: HC-P-PF1-14 the words. */
(function () {
  'use strict';
  if (window.TaPrintEditions) return;
  var VERSION = '1.1.1', TAG = '[ta-print-editions]';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var B = null;                                                                     // { root, host, visible(), redraw() } from ta-print-issues
  var S = { ta: '', list: null, err: '', stale: '', loading: false, edits: {}, busy: '', on: '', say: {}, ask: '', thumbs: {}, ads: false };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function api() { return String((window.TA_CONFIG || {}).contentUrl || '').replace(/\/+$/, ''); }
  function token() { var m = window.$memberstackDom; return m && typeof m.getMemberCookie === 'function' ? Promise.resolve(m.getMemberCookie()) : Promise.resolve(null); }
  function toast(t, kind) { if (window.IxToast && window.IxToast.show) window.IxToast.show(t, kind || 'ok'); }
  function why(e) { return (e && e.message) || String(e); }
  function key(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function nn(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function day(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? MON[+p[1] - 1].slice(0, 3) + ' ' + (+p[2]) + ', ' + p[0] : ''; }
  function redraw() { if (B) B.redraw(); }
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
  function find(name) { var k = key(name); return k ? all().filter(function (e) { return key(e.name) === k; })[0] : null; }
  function usable(e) { return !!(e && (e.hasPdf || e.rev)); }                                 // a row can hold only a date: nothing to show yet
  function year(e) { var m = /\b(20\d\d)\b/.exec(e.name); return m ? +m[1] : e.date ? +e.date.slice(0, 4) : 0; }
  function month(e) { var t = key(e.name), at = 999, k = -1; MON.forEach(function (n, i) { var p = t.search(new RegExp('\\b' + n.slice(0, 3).toLowerCase())); if (p > -1 && p < at) { at = p; k = i; } }); return k > -1 ? k : e.date ? +e.date.slice(5, 7) - 1 : -1; }
  // the issues with a print edition and no row of their own; names = every issue the page already lists, whatever its year
  function past(names, yr) {
    var have = {}; names.forEach(function (n) { have[key(n)] = 1; });
    return all().filter(function (e) { return usable(e) && !have[key(e.name)] && (yr == null || year(e) === yr); }).map(function (e) { return { e: e, y: year(e), m: month(e) }; }).sort(function (a, b) { return b.y - a.y || b.m - a.m; });
  }
  function years(names) { var o = []; past(names).forEach(function (x) { if (x.y && o.indexOf(x.y) < 0) o.push(x.y); }); return o; }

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
  function head() { return '<div class="tpe-hd"><span></span><span>Issue</span><span class="tpe-h2">Newsletters</span><span></span>' + (S.list ? '<span>Issue date</span><span>Show to readers</span><span>Ads linked</span>' : '<span></span><span></span><span></span>') + '<span></span><span></span></div>'; }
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
  function cells(names) {   // the right half of an issue's row
    var e = null; names.forEach(function (n) { if (!e) e = find(n); }); return usable(e) ? '<span class="tpe-rule"></span>' + cellsOf(e) : '';
  }
  function has(name) { return usable(find(name)); }
  function pastRow(e) {
    var ask = S.ask === e.id;
    return '<div class="tpi-sl tpi-sl--past" data-tpe-past="' + e.id + '"><span class="tpi-cv">' + (S.thumbs[e.id] ? '<img src="' + S.thumbs[e.id] + '" alt="">' : 'PRINT') + '</span>' +
      '<span class="tpi-mid"><span class="tpi-mn">' + esc(e.name) + '</span><span class="tpi-meta">' + (e.source === 'Quill' ? 'Past issue' : 'Print issue') + (e.pages ? ' \u00b7 ' + e.pages + 'pp' : '') + '</span></span>' +
      (ask ? '<span class="tpe-ask tpe-cell"><span>Delete ' + esc(e.name) + ' from the archive, with its ad checks? Quill keeps its PDF.</span><button type="button" class="tpe-ink tpe-b" data-tpe="del-yes" data-id="' + e.id + '">Delete</button><button type="button" class="tpe-a" data-tpe="del-no">Keep</button></span>'
        : '<span class="tpe-del tpe-cell">' + (e.canDelete && !S.busy ? '<button type="button" class="tpe-a" data-tpe="del" data-id="' + e.id + '" aria-label="Delete ' + esc(e.name) + ' from the archive">Delete</button>' : '') + '</span><span class="tpe-rule"></span>' + cellsOf(e)) + '</div>';
  }
  function covers() {   // a past issue's first page, once
    if (!B) return; B.root.querySelectorAll('[data-tpe-past]').forEach(function (r) {
      var id = r.getAttribute('data-tpe-past'), e = byId(id); if (!e || !e.rev || S.thumbs[id] != null) return; S.thumbs[id] = '';
      token().then(function (t) { return fetch(api() + '/editions/' + id + '/' + e.rev + '/t/1', { ixQuiet: true, credentials: 'omit', headers: { Authorization: 'Bearer ' + t } }); }).then(function (x) { if (!x.ok) throw new Error('HTTP ' + x.status); return x.blob(); })
        .then(function (b) { S.thumbs[id] = URL.createObjectURL(b); var c = B.root.querySelector('[data-tpe-past="' + id + '"] .tpi-cv'); if (c) c.innerHTML = '<img src="' + S.thumbs[id] + '" alt="">'; }).catch(function (x) { console.warn(TAG, 'cover of ' + e.name + ': ' + why(x)); });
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
  function drawn() { rail(); covers(); }

  // ── what the controls do ─────────────────────────────────
  function change(t) {
    if (!S.list || S.busy) return; var l = t.closest('[data-tpe-top]'), s = t.closest('[data-tpe-show]'), e;
    if (l) setTop(l.getAttribute('data-tpe-top'), t.checked);
    else if (s && (e = byId(s.getAttribute('data-tpe-show')))) set(e, 'hidden', !t.checked);
    else if (t.hasAttribute('data-tpe-date') && (e = byId(t.getAttribute('data-tpe-date')))) set(e, 'date', t.value);
    else return; sync();
  }
  function click(ev) {   // true = it was ours
    var b = ev.target.closest('[data-tpe]'); if (!b) return !!ev.target.closest('.tpe-cell,.tpe-sw,.ix-save-rail');
    if (b.disabled) return true; ev.preventDefault(); var k = b.getAttribute('data-tpe'), e = byId(b.getAttribute('data-id'));
    if (k === 'again') { S.stale = ''; redraw(); load(); } else if (k === 'close') { S.err = ''; redraw(); }
    else if (k === 'cancel') { if (S.busy !== 'save') { S.edits = {}; redraw(); } }
    else if (S.busy) return true;
    else if (k === 'save') save();
    else if (k === 'del') { S.ask = e.id; redraw(); } else if (k === 'del-no') { S.ask = ''; redraw(); }
    else if (k === 'del-yes') del(e); else if (k === 'make') make(e); else if (k === 'find') findAds(e); else if (k === 'ads') showAds(e);
    return true;
  }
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
      if (B && B.visible() && byId(e.id)) { showAds(byId(e.id), bad, f.failed); return; }                 // else he is on something else: leave him there
      S.err = bad; redraw(); toast(f.found ? nn(f.found, 'ad', 'ads') + ' found in ' + e.name + '. Press Check ads on its row.' : 'No ads were found in ' + e.name + '.');
    }, function (x) { done(e); S.err = 'Find ads stopped: ' + why(x); redraw(); });
  }
  function showAds(e, bad, failed) {
    var y = window.scrollY; S.ads = true; S.ask = ''; S.err = ''; B.root.hidden = true;
    window.IxEditionAds.open(B.host, { edition: ed(e), api: api(), token: token, back: B.name, err: bad || '', failed: failed || [], close: function (t) { S.ads = false; B.root.hidden = false; redraw(); window.scrollTo(0, y); if (t) toast(t); load(); } });
  }

  // ── a new print import ───────────────────────────────────
  function join(o) { return Promise.resolve().then(function () { return maker().post(api(), token, '/editions/join', o); }); }
  function date(o) {   // { taId, name, date }
    if (!o || !o.date) return Promise.resolve(null);
    return join({ taId: o.taId, name: String(o.name || '').trim(), date: o.date }).catch(function (e) { console.warn(TAG, 'date not kept: ' + why(e)); toast('The issue date was not kept: ' + why(e) + ' Set it on the issue\u2019s row.', 'error'); });
  }
  function finished(d) {
    if (!d || !d.taId || !d.issueName || !d.pdfUrl) return; var e = null;
    join({ taId: d.taId, name: d.issueName, url: d.pdfUrl }).then(function (j) {
      e = j.edition; if (e.rev) return load(); S.say[e.id] = 'Making the pages\u2026';
      return load().then(function () { return pages(e); }).then(function () { delete S.say[e.id]; return load(); }).then(function () { toast(d.issueName + ' has its print edition. Find its ads when you are ready.'); });
    }).catch(function (x) { if (e) delete S.say[e.id]; console.warn(TAG, why(x)); redraw(); toast(d.issueName + ' has no print edition yet: ' + why(x) + ' Press Make pages on its row.', 'error'); });
  }
  window.addEventListener('beforeunload', function (e) { if (S.busy || dirty() || Object.keys(S.say).length || (window.IxEditionAds && window.IxEditionAds.busy())) { e.preventDefault(); e.returnValue = ''; } });
  window.TaPrintEditions = { version: VERSION, date: date, finished: finished, bind: function (o) { B = o; }, load: load, ready: function () { return !!S.list; }, showing: function () { return S.ads; }, years: years, past: past, has: has, top: top, head: head, cells: cells, pastRow: pastRow, drawn: drawn, change: change, click: click };
  if (window.IxRefresh && window.IxRefresh.on) window.IxRefresh.on('print-review:finished', finished);
  else console.warn(TAG + ' ix-refresh-helper is not on this page before this file.');
})();
