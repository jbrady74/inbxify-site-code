// quill-model-v1.0.1.js
// ============================================================
// INBXIFY — Quill · MODEL 700 ON A PROSPECT
//
// v1.0.1 (24 Dec 2026): THE OPEN PANEL WAS DRAWN AS AN OVAL. The Webflow site has its own class "open" (a centred row, corners 50%),
//   as it has "red". Every state here now has this file's own prefix: qmd-open, qmd-own, qmd-set, qmd-bad.
// v1.0.0 (24 Dec 2026, 🪶 QUILL - Proposal Deck S1). Jeff, 24 Dec (voice): "I need Model 700 in each of the prospects' records
//   because Model 700 will have different values" for Renna, Connections and Vicinity.
//   · One closed line at the top of a prospect's Decks tab; it says how many numbers are this prospect's own. Open shows all.
//   · EVERY PROSPECT STARTS ON THE STANDARD NUMBERS (Templates › Assumptions). Only the numbers changed here are kept, so a
//     change to the standard reaches every prospect, except where a number is the prospect's own.
//   · A number of its own has a blue border and shows the standard under it, with "Use it" to go back. An unsaved change has
//     the gold border and its own Cancel. The gold rail saves (drawn by quill-decks, with the deck answers).
//   · NEWSLETTERS AND INBOXES have no standard: blank until known. Codes that need them stay unfilled, and the deck says so.
//   · Sentences on the pricing deck that these numbers would make untrue are listed on the panel (IxModel700.checks).
//   · My costs are never read here.
//   STORAGE: ix-prospect /vl/settings/model-<prospect id> = { own: { 'ramp1.send': 250, … } }; the standard is key 'pricing'.
//   USED BY quill-decks v1.2.0. Companions: quill-model-v1.0.1.css, ix-model700-v1.0.3.js.
//   HARDCODING (provisional): HC-P-QPD1-20 the rows, words and limits (ROWS).
// ============================================================
(function () {
  'use strict';
  function f(k, l, t, min, max) { return { k: k, l: l, t: t, min: min, max: max }; }
  function money(k, l) { return f(k, l, 'money', 0, 1000000); }
  function stage(p, n, last) { return { n: n, p: p, f: [last ? { l: 'Length', text: 'Ongoing' } : f(p + '.months', 'Months', 'int', 0, 36), f(p + '.ads', 'Ads an issue', 'num', 0, 15), money(p + '.send', 'Send fee, an issue'), money(p + '.platform', 'Management, company'), money(p + '.title', 'Plus each newsletter')] }; }
  var ROWS = [                                                                                                  // HC-P-QPD1-20
    { n: 'This publisher', f: [f('newsletters', 'Newsletters', 'int', 1, 200), f('inboxes', 'Inboxes a send', 'int', 100, 1000000), f('adPrices.sends', 'Sends a month, each', 'int', 1, 31)] },
    { n: 'Onboarding', f: [f('onboarding.months', 'Months', 'int', 1, 6), money('onboarding.feePerTitle', 'Fee, each newsletter'), f('onboarding.payMonths', 'Months to pay it', 'int', 1, 36)] },
    stage('ramp1', 'Ramp 1'), stage('ramp2', 'Ramp 2'), stage('ramp3', 'Ramp 3'), stage('steady', 'Steady state', true),
    { n: 'Ad fee', f: [money('steady.perAd', 'Fee, an ad'), f('steady.included', 'Ads included', 'int', 0, 15), f('steady.maxAds', 'Last ad charged', 'int', 0, 15), f('steady.targetAds', 'Target ads', 'int', 1, 15), f('steady.climbMonths', 'Months to target', 'int', 0, 36)] },
    { n: 'Ad prices', f: [money('adPrices.cpm', 'Banner, per 1,000'), f('adPrices.roundTo', 'Round down to', 'money', 0.01, 1000), f('adPrices.splashMult', 'Splash, times banner', 'mult', 0, 20), f('adPrices.splashes', 'Splashes an issue', 'int', 0, 5), f('adPrices.capacity', 'Ads an issue holds', 'int', 1, 40)] }
  ];
  var F = {}; ROWS.forEach(function (r) { r.f.forEach(function (x) { if (x.k) F[x.k] = x; }); });
  var M = {}, setting = null;                    // prospect id -> { std, at, base, work, txt, bad, open }

  function X() { return window.IxModel700; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function stdOf(m, k) { var p = k.split('.'); return p.length === 2 ? m.std[p[0]][p[1]] : undefined; }        // undefined: it has no standard
  function own(m, k, set) { return m[set || 'work'][k]; }
  function val(m, k) { var v = own(m, k); return v === undefined ? stdOf(m, k) : v; }
  function show(x, v) { return v === undefined ? '' : Number(v).toLocaleString('en-US', { minimumFractionDigits: x.t === 'money' && v !== Math.floor(v) ? 2 : 0, maximumFractionDigits: 2 }); }
  function parse(x, t) { t = String(t).replace(/[$,×\s]/g, ''); if (!/^\d*\.?\d+$|^\d+\.$/.test(t)) return null; var n = Number(t); return n < x.min || n > x.max || (x.t === 'int' && n !== Math.floor(n)) ? null : Math.round(n * 100) / 100; }
  function good(v) { var o = {}; Object.keys((v && v.own) || {}).sort().forEach(function (k) { if (F[k] && typeof v.own[k] === 'number') o[k] = v.own[k]; }); return o; }

  function read(pid) {                           // the standard and this prospect's own numbers, straight from the store
    if (!X()) return Promise.reject(new Error('The Model 700 file (ix-model700) is not loaded on this page.'));
    return Promise.all([setting('pricing'), setting('model-' + pid)]).then(function (a) { return { std: X().standard(a[0].value), at: a[1].updatedAt || '', own: good(a[1].value) }; });
  }
  function codes(r) { return X().tags(X().merge(r.std, r.own), r.own.newsletters, r.own.inboxes); }
  function fetchCodes(pid) { return read(pid).then(codes); }
  function load(pid) { return read(pid).then(function (r) { M[pid] = { std: r.std, at: r.at, base: r.own, work: copy(r.own), txt: {}, bad: {}, open: !!(M[pid] && M[pid].open) }; }); }
  function saved(pid) { var m = M[pid]; return m ? codes({ std: m.std, own: m.base }) : {}; }                   // the codes as saved, not as typed
  function changed(m) { return Object.keys(F).filter(function (k) { return m.bad[k] || own(m, k) !== own(m, k, 'base'); }); }
  function count(pid) { return M[pid] ? changed(M[pid]).length : 0; }
  function wrong(pid) { return M[pid] ? Object.keys(M[pid].bad).length : 0; }
  function cancel(pid) { var m = M[pid]; if (m) { m.work = copy(m.base); m.txt = {}; m.bad = {}; } }
  function save(pid) {
    var m = M[pid], out = { own: good({ own: m.work }) }, key = 'model-' + pid;
    return setting(key).then(function (now) {
      if ((now.updatedAt || '') !== m.at) throw new Error('Another window saved this prospect’s Model 700 after this page was read. Reload the page to see it.');
      return setting(key, out); }).then(function () { return setting(key); }).then(function (back) {
      if (JSON.stringify(back.value) !== JSON.stringify(out)) throw new Error('Model 700 did not read back the same as it was sent. Reload the page and check it.');
      m.at = back.updatedAt || ''; m.base = copy(out.own); m.work = copy(out.own); m.txt = {}; m.bad = {}; });
  }

  // ── painting ─────────────────────────────────────────────
  function html(pid, name, busy) {
    var m = M[pid]; if (!m) return '';
    var n = Object.keys(m.base).filter(function (k) { return stdOf(m, k) !== undefined; }).length, need = ['newsletters', 'inboxes'].filter(function (k) { return m.base[k] === undefined; });
    var say = n ? n + (n === 1 ? ' number' : ' numbers') + ' of its own. The rest are standard.' : 'All standard numbers.';
    if (need.length) say += ' ' + (need.length === 2 ? 'Newsletters and inboxes are' : need[0] === 'inboxes' ? 'Inboxes a send is' : 'Newsletters is') + ' still blank.';
    var h = '<section class="qmd' + (m.open ? ' qmd-open' : '') + '"><div class="qmd-top"><h3>Model 700</h3><span>' + esc(say) + '</span><button type="button" data-qmd="open" aria-expanded="' + m.open + '">' + (m.open ? 'Close' : 'Open') + '<i aria-hidden="true"></i></button></div>';
    if (!m.open) return h + '</section>';
    var w = X().checks(X().merge(m.std, m.work));
    h += '<p>Every deck for ' + esc(name) + ' takes its numbers from here.</p>' + ROWS.map(function (r) { return '<div class="qmd-r"><b>' + esc(r.n) + (r.p ? '<i>' + when(m, r.p) + '</i>' : '') + '</b>' + r.f.map(function (x) { return box(m, x, busy); }).join('') + '</div>'; }).join('');
    if (w.length) h += '<div class="qmd-w"><b>How inbxify Pricing Works would no longer be true for these numbers:</b>' + w.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('') + '</div>';
    return h + '</section>';
  }
  function when(m, p) { var at = 1, o = ''; ['ramp1', 'ramp2', 'ramp3'].forEach(function (k) { var n = val(m, k + '.months'); if (k === p) o = n < 1 ? 'Skipped' : n === 1 ? 'Month ' + at : 'Months ' + at + ' to ' + (at + n - 1); at += n; }); return o || 'Month ' + at + ' on'; }
  function box(m, x, busy) {
    if (!x.k) return '<div class="qmd-f"><span>' + esc(x.l) + '</span><div class="qmd-t">' + esc(x.text) + '</div></div>';
    var std = stdOf(m, x.k), set = m.bad[x.k] || own(m, x.k) !== own(m, x.k, 'base'), mine = std !== undefined && own(m, x.k) !== undefined, pre = x.t === 'money' ? '$' : x.t === 'mult' ? '×' : '';
    var under = set ? '<button type="button" data-qmd="undo" data-k="' + x.k + '">Cancel</button>' : mine ? 'Standard ' + pre + show(x, std) + ' <button type="button" data-qmd="std" data-k="' + x.k + '">Use it</button>' : std === undefined && val(m, x.k) === undefined ? 'Not known yet' : '';
    return '<div class="qmd-f"><span>' + esc(x.l) + '</span><label class="qmd-b' + (m.bad[x.k] ? ' qmd-bad' : set ? ' qmd-set' : mine ? ' qmd-own' : '') + '">' + (pre ? '<em>' + pre + '</em>' : '') + '<input data-qmd-in="' + x.k + '" inputmode="decimal" autocomplete="off" aria-label="' + esc(x.l) + '" value="' + esc(m.txt[x.k] !== undefined ? m.txt[x.k] : show(x, val(m, x.k))) + '"' + (busy ? ' disabled' : '') + '></label><small>' + under + '</small></div>';
  }

  // ── events: each answers true when the panel must be drawn again ─────
  function click(pid, a, k) {
    var m = M[pid]; if (!m) return false;
    if (a === 'open') m.open = !m.open;
    else { delete m.txt[k]; delete m.bad[k]; if (a === 'undo' && m.base[k] !== undefined) m.work[k] = m.base[k]; else delete m.work[k]; }
    return true;
  }
  function input(pid, k, t) {
    var m = M[pid], x = F[k], std = stdOf(m, k), n = parse(x, t); m.txt[k] = t; delete m.bad[k];
    if (std === undefined && !t.trim()) delete m.work[k];                          // newsletters and inboxes may be blank
    else if (n === null) m.bad[k] = true;
    else if (n === std) delete m.work[k];                                          // the standard number is not a number of its own
    else m.work[k] = n;
  }
  function tidy(pid, k, el) { var m = M[pid]; if (!m || m.bad[k]) return; delete m.txt[k]; el.value = show(F[k], val(m, k)); }

  window.QuillModel = { use: function (fn) { setting = fn; }, load: load, fetchCodes: fetchCodes, saved: saved, count: count, wrong: wrong, cancel: cancel, save: save, html: html, click: click, input: input, tidy: tidy, VERSION: '1.0.1' };
})();
