// ix-model700-v1.0.3.js
// ============================================================
// INBXIFY ix series · MODEL 700, the publisher-facing figures
// v1.0.3 (24 Dec 2026, 🪶 QUILL - Proposal Deck S1). First version on a page. Jeff, 24 Dec (voice): every number on every deck
//   comes from Model 700, and each prospect has its own Model 700, starting from the standard one.
//     IxModel700.STANDARD             the standard numbers (Model 700 v0.32)
//     IxModel700.standard(saved)      the saved 'pricing' setting in that shape; a set saved before v0.32 is brought up to it
//     IxModel700.merge(std, own)      one prospect's numbers: the standard, with own = { 'ramp1.send': 250, … } on top
//     IxModel700.tags(P, T, Z)        code -> what the slide says. T newsletters, Z inboxes a send. Without them, the codes that
//                                     need them are left out, so a deck never shows a made-up figure.
//     IxModel700.checks(P)            the sentences on the How Pricing Works deck these numbers would make untrue
//   MY COSTS ARE NOT AN INPUT and never appear here.
//   HARDCODING (provisional): HC-P-QPD1-1 STANDARD (moved here from quill-templates); HC-P-QPD1-17 CODES, the three-letter
//   codes; HC-P-QPD1-18 the two numbers standard() brings up to v0.32; HC-P-QPD1-19 the sentences in checks().
// ============================================================
(function (root) {
  'use strict';
  var STEP = 'Ramp';                            // the name of the three early stages, in the merge tags

  // The codes on the slides: three characters, so a printed template looks like the finished deck. [group, long name, code, meaning]
  var CODES = [['Sends', 'Newsletters', 'NLS', 'Number of newsletters'], ['Sends', 'Average send', 'AVG', 'Average inboxes per send'], ['Sends', 'Sends a month', 'SPM', 'Sends a month, one newsletter'], ['Sends', 'All sends a month', 'TSM', 'Sends a month, all newsletters'], ['Sends', 'Issues a year', 'IPY', 'Issues a year, one newsletter'],
    ['Ad prices and sales', 'Banner price', 'BAN', 'Banner price'], ['Ad prices and sales', 'Splash price', 'SPL', 'Splash price'], ['Ad prices and sales', 'Splash times', 'SPX', 'Splash price, times a banner'], ['Ad prices and sales', 'Ads an issue holds', 'ADM', 'Ads one issue can hold'], ['Ad prices and sales', 'Target ads', 'ADT', 'Target ads an issue'], ['Ad prices and sales', 'Middle ads', 'ADH', 'Ads on the middle bar'], ['Ad prices and sales', 'Price per thousand', 'CPM', 'Ad price per thousand inboxes'], ['Ad prices and sales', 'Ads an issue', 'ADS', 'Ads an issue at steady state'], ['Ad prices and sales', 'Banners an issue', 'BPI', 'Banners in that issue'], ['Ad prices and sales', 'Issue sales', 'ISS', 'Ad sales, one issue'], ['Ad prices and sales', 'One month sales', 'NMS', 'Ad sales, one newsletter, one month'], ['Ad prices and sales', 'One month sales, rounded', 'NMR', 'The same, rounded down'], ['Ad prices and sales', 'All month sales', 'AMS', 'Ad sales, all newsletters, one month'],
    ['Fees', 'Management fee', 'MGF', 'Management fee, a month: platform plus every newsletter'], ['Fees', 'Platform fee', 'PLT', 'Platform fee, a month'], ['Fees', 'Newsletter fee', 'NLF', 'Newsletter fee, a month each'], ['Fees', 'Ad fee', 'ADF', 'Fee per ad'], ['Fees', 'Ads included', 'ADI', 'Ads included before the ad fee'], ['Fees', 'Ad fee from', 'ADB', 'First ad that carries the ad fee, as a number'], ['Fees', 'Ad fee to', 'ADE', 'Last ad that carries the ad fee, as a number'], ['Fees', 'First paid ad', 'AD1', 'First ad that carries the ad fee'], ['Fees', 'Last paid ad', 'AD2', 'Last ad that carries the ad fee'],
    ['Onboarding', 'Onboarding fee', 'ONB', 'Onboarding fee, each newsletter'], ['Onboarding', 'Onboarding total', 'ONT', 'Onboarding fee, all newsletters'], ['Onboarding', 'Onboarding days', 'OND', 'Length of onboarding, in days'], ['Onboarding', 'Go live day', 'GLD', 'Day the first issue goes out'], ['Onboarding', 'Seeding size', 'SED', 'Inboxes in a seeding email']];
  [1, 2, 3].forEach(function (n) { [['start', 'A', 'first month'], ['end', 'Z', 'last month'], ['ads', 'N', 'ads an issue'], ['send fee', 'S', 'send fee'], ['per newsletter', 'P', 'monthly cost, each newsletter'], ['a month', 'M', 'monthly cost, all newsletters']].forEach(function (x) { CODES.push([STEP + ' ' + n, STEP + ' ' + n + ' ' + x[0], 'R' + n + x[1], STEP + ' ' + n + ', ' + x[2]]); }); });
  [['Steady month', 'SSA', 'first month'], ['Steady send fee', 'SSS', 'send fee'], ['Steady per newsletter', 'SSP', 'monthly cost, each newsletter'], ['Steady a month', 'SSM', 'monthly cost, all newsletters']].forEach(function (x) { CODES.push(['Steady state', x[0], x[1], 'Steady state, ' + x[2]]); });
  CODES.push(['What they keep', 'Break even ads', 'BEA', 'Ads an issue to break even']);
  [['Low', 'LO', 'Break-even column'], ['Mid', 'MD', 'Middle column'], ['High', 'HI', 'High column']].forEach(function (x) { [['ads', 'A', 'ads sold'], ['sales', 'S', 'ad sales'], ['fee', 'F', 'inbxify fee'], ['keeps', 'K', 'what they keep']].forEach(function (y) { CODES.push(['What they keep', x[0] + ' ' + y[0], x[1] + y[1], x[2] + ', ' + y[2]]); }); });
  CODES.push(['What they keep', 'Year one', 'YR1', 'Year one, what they keep'], ['What they keep', 'Mid year', 'MDY', 'Full year, middle, what they keep'], ['What they keep', 'Mid year sales', 'MDT', 'Full year, middle, ad sales'], ['What they keep', 'High year', 'HIY', 'Full year, high, what they keep'], ['What they keep', 'High year sales', 'HIT', 'Full year, high, ad sales']);
  function money(n) { var neg = n < 0; n = Math.abs(n); return (neg ? '-$' : '$') + Math.round(n).toLocaleString('en-US'); }
  function rate(n) { return n === Math.round(n) ? money(n) : '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }   // a price he typed keeps its cents
  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function calc(P, T, Z) {
    var A = P.adPrices, st = P.steady, iss = T * A.sends, banner = Math.floor(A.cpm * Z / 1000 / A.roundTo) * A.roundTo, splash = banner * A.splashMult;
    function sales(a) { return Math.min(a, A.splashes) * splash + Math.max(0, a - A.splashes) * banner; }
    function perAds(a) { return st.perAd * Math.max(0, Math.min(a, st.maxAds) - st.included); }
    function month(p, a, on) { return P1(p) + p.title * T + (p.send + (on ? perAds(a) : 0)) * iss; } function P1(p) { return p.platform; }
    function phase(p) { return { fee: month(p, p.ads, p === st || p.perAdOn), keep: sales(p.ads) * iss - month(p, p.ads, p === st || p.perAdOn), n: p.months || 0 }; }
    function issue(a) { return month(st, a, true) / iss; }
    var ph = [phase(P.ramp1), phase(P.ramp2), phase(P.ramp3)], S = phase(st), left = 12 - P.onboarding.months, y1 = -P.onboarding.feePerTitle * T;
    ph.concat([{ keep: S.keep, n: 99 }]).forEach(function (x) { var m = Math.min(left, x.n); y1 += m * x.keep; left -= m; });
    var be = 0; for (var a = 1; a <= A.capacity && !be; a++) if (sales(a) >= issue(a)) be = a;
    function full(a) { return { sales: 12 * iss * sales(a), keep: 12 * (sales(a) * iss - month(st, a, true)) }; }
    return { banner: banner, splash: splash, sales: sales, issue: issue, iss: iss, ph: ph, S: S, yearOne: y1, even: be, full: full, onboarding: P.onboarding.feePerTitle * T };
  }
  function tags(P, T, Z) {                       // code -> what the slide says
    T = T || NaN; Z = Z || NaN;                  // not known yet: every figure that needs it comes out NaN and is left out below
    var c = calc(P, T, Z), A = P.adPrices, st = P.steady, o = {}, m = 1, M = c.sales(st.ads), hi = st.targetAds, lo = c.even || NaN;
    function n(x) { return x.toLocaleString('en-US'); }
    o['[Newsletters]'] = n(T); o['[Average send]'] = n(Z); o['[Sends a month]'] = n(A.sends); o['[All sends a month]'] = n(c.iss); o['[Issues a year]'] = n(A.sends * 12);
    o['[Banner price]'] = rate(c.banner); o['[Splash price]'] = rate(c.splash); o['[Price per thousand]'] = rate(A.cpm);
    o['[Splash times]'] = n(A.splashMult); o['[Ads an issue holds]'] = n(A.capacity); o['[Target ads]'] = n(st.targetAds); o['[Middle ads]'] = n(Math.round((st.ads + st.targetAds) / 2));
    o['[Ads included]'] = n(st.included); o['[Ad fee from]'] = n(st.included + 1); o['[Ad fee to]'] = n(st.maxAds);
    o['[Ads an issue]'] = n(st.ads); o['[Banners an issue]'] = n(st.ads - A.splashes);
    o['[Issue sales]'] = money(M); o['[One month sales]'] = money(M * A.sends); o['[One month sales, rounded]'] = money(Math.floor(M * A.sends / 1000) * 1000); o['[All month sales]'] = money(M * c.iss);
    o['[Management fee]'] = money(st.platform + st.title * T); o['[Platform fee]'] = rate(st.platform); o['[Newsletter fee]'] = rate(st.title); o['[Ad fee]'] = rate(st.perAd); o['[First paid ad]'] = ord(st.included + 1); o['[Last paid ad]'] = ord(st.maxAds);
    o['[Onboarding fee]'] = rate(P.onboarding.feePerTitle); o['[Onboarding total]'] = money(c.onboarding); o['[Onboarding days]'] = n(P.onboarding.months * 30); o['[Go live day]'] = n(P.onboarding.months * 30 + 1); o['[Seeding size]'] = n(P.onboarding.seedSize);
    ['ramp1', 'ramp2', 'ramp3'].forEach(function (k, i) { var p = P[k], x = c.ph[i], N = STEP + ' ' + (i + 1); o['[' + N + ' start]'] = n(m); o['[' + N + ' end]'] = n(m + p.months - 1); m += p.months; o['[' + N + ' ads]'] = n(p.ads); o['[' + N + ' send fee]'] = rate(p.send); o['[' + N + ' per newsletter]'] = money(x.fee / T); o['[' + N + ' a month]'] = money(x.fee); });
    o['[Steady month]'] = n(m); o['[Steady send fee]'] = rate(st.send); o['[Steady per newsletter]'] = money(c.S.fee / T); o['[Steady a month]'] = money(c.S.fee);
    [['Low', lo], ['Mid', st.ads], ['High', hi]].forEach(function (x) { var s = c.sales(x[1]), f = Math.floor(c.issue(x[1])); o['[' + x[0] + ' ads]'] = n(x[1]); o['[' + x[0] + ' sales]'] = money(s); o['[' + x[0] + ' fee]'] = money(f); o['[' + x[0] + ' keeps]'] = money(s - f); });
    o['[Break even ads]'] = n(lo); o['[Year one]'] = money(c.yearOne);
    o['[Mid year]'] = money(c.full(st.ads).keep); o['[Mid year sales]'] = money(c.full(st.ads).sales); o['[High year]'] = money(c.full(hi).keep); o['[High year sales]'] = money(c.full(hi).sales);
    var r = {}; CODES.forEach(function (c) { var v = o['[' + c[1] + ']']; if (v !== undefined && !/NaN|∞/.test(v)) r['[' + c[2] + ']'] = v; }); return r;
  }

  // ── the numbers themselves ───────────────────────────────
  var STANDARD = {                                                                                              // HC-P-QPD1-1
    onboarding: { months: 3, feePerTitle: 1000, payMonths: 1, seedSize: 10000, seedSends: [0, 1, 2] },
    ramp1:  { months: 4, ads: 3, send: 215, platform: 1500, title: 500, perAdOn: false },
    ramp2:  { months: 5, ads: 4, send: 315, platform: 1500, title: 500, perAdOn: false },
    ramp3:  { months: 6, ads: 5, send: 415, platform: 1500, title: 500, perAdOn: false },
    steady: { ads: 6, send: 415, platform: 1500, title: 500, perAd: 40, included: 3, maxAds: 10, targetAds: 12, climbMonths: 12 },
    adPrices: { cpm: 25, roundTo: 10, splashMult: 1.5, splashes: 1, sends: 4, capacity: 15 }
  };
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function fit(def, v) {                         // the saved value in STANDARD's shape; a number added later starts at its standard
    if (Array.isArray(def)) return copy(Array.isArray(v) ? v : def);
    if (def && typeof def === 'object') { var o = {}; Object.keys(def).forEach(function (k) { o[k] = fit(def[k], v && typeof v === 'object' ? v[k] : undefined); }); return o; }
    return v === undefined || v === null ? def : v;
  }
  function standard(saved) {
    var P = fit(STANDARD, saved);                // saved before v0.32 and still on the old number: take Jeff's 24 Dec one
    if (saved && saved.steady && saved.steady.targetAds === undefined) { if (P.ramp3.ads === 6) P.ramp3.ads = 5; if (P.steady.maxAds === 12) P.steady.maxAds = 10; }   // HC-P-QPD1-18
    return P;
  }
  function merge(std, own) {
    var P = copy(std); Object.keys(own || {}).forEach(function (k) { var p = k.split('.'); if (p.length === 2 && P[p[0]] && P[p[0]][p[1]] !== undefined) P[p[0]][p[1]] = own[k]; }); return P;
  }
  function checks(P) {                                                                                          // HC-P-QPD1-19
    var r = [P.ramp1, P.ramp2, P.ramp3], s = P.steady, o = [];
    if (!(r[0].send < r[1].send && r[1].send < r[2].send)) o.push('“The send fee starts low and steps up”: it does not rise at each ramp.');
    if (r[2].send !== s.send) o.push('The Ramp 3 send fee is shown as the one that lasts, but steady state has another.');
    if (r.some(function (x) { return x.perAdOn; })) o.push('“The ad fee starts only after the ramp”: it is on in a ramp.');
    if (r.some(function (x) { return x.platform !== s.platform || x.title !== s.title; })) o.push('One management fee is shown, but it changes between stages.');
    if (r.some(function (x) { return x.months < 1; })) o.push('Three ramps are shown, but one has no months.');
    if (!(s.included >= 1 && s.included < s.maxAds && s.maxAds < P.adPrices.capacity)) o.push('“Included, then the ad fee, then 100% yours”: one of the three has no ads in it.');
    if (!(s.ads < s.targetAds)) o.push('“The more you sell, the more you keep”: the target is not above the ads at the start of steady state.');
    if (P.onboarding.payMonths > 1) o.push('The onboarding fee is shown as paid once, but it is spread over ' + P.onboarding.payMonths + ' months.');
    return o;
  }
  root.IxModel700 = { STANDARD: STANDARD, standard: standard, merge: merge, checks: checks, calc: calc, tags: tags, CODES: CODES, VERSION: '1.0.3' };
})(typeof window === 'undefined' ? globalThis : window);
