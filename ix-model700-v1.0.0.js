// ix-model700-v1.0.0.js : Model 700, the publisher-facing figures. Input: the saved 'pricing' setting, newsletters, average send.
// My costs are not an input and never appear here.
(function (root) {
  'use strict';
  var STEP = 'Step';                            // the name of the three early stages, in the merge tags
  function money(n) { var neg = n < 0; n = Math.abs(n); return (neg ? '-$' : '$') + Math.round(n).toLocaleString('en-US'); }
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
    var be = 0; for (var a = 1; a <= 15 && !be; a++) if (sales(a) >= issue(a)) be = a;
    function full(a) { return { sales: 12 * iss * sales(a), keep: 12 * (sales(a) * iss - month(st, a, true)) }; }
    return { banner: banner, splash: splash, sales: sales, issue: issue, iss: iss, ph: ph, S: S, yearOne: y1, even: be, full: full, onboarding: P.onboarding.feePerTitle * T };
  }
  function tags(P, T, Z) {                       // merge tag -> what the slide says
    var c = calc(P, T, Z), A = P.adPrices, st = P.steady, o = {}, m = 1, M = c.sales(st.ads), hi = 10, lo = c.even || 0;
    function n(x) { return x.toLocaleString('en-US'); }
    o['[Newsletters]'] = n(T); o['[Average send]'] = n(Z); o['[Sends a month]'] = n(A.sends); o['[All sends a month]'] = n(c.iss); o['[Issues a year]'] = n(A.sends * 12);
    o['[Banner price]'] = money(c.banner); o['[Splash price]'] = money(c.splash); o['[Price per thousand]'] = money(A.cpm);
    o['[Ads an issue]'] = n(st.ads); o['[Banners an issue]'] = n(st.ads - A.splashes);
    o['[Issue sales]'] = money(M); o['[One month sales]'] = money(M * A.sends); o['[One month sales, rounded]'] = money(Math.floor(M * A.sends / 1000) * 1000); o['[All month sales]'] = money(M * c.iss);
    o['[Platform fee]'] = money(st.platform); o['[Newsletter fee]'] = money(st.title); o['[Ad fee]'] = money(st.perAd); o['[First paid ad]'] = ord(st.included + 1); o['[Last paid ad]'] = ord(st.maxAds);
    o['[Onboarding fee]'] = money(P.onboarding.feePerTitle); o['[Onboarding total]'] = money(c.onboarding); o['[Onboarding days]'] = n(P.onboarding.months * 30); o['[Go live day]'] = n(P.onboarding.months * 30 + 1); o['[Seeding size]'] = n(P.onboarding.seedSize);
    ['ramp1', 'ramp2', 'ramp3'].forEach(function (k, i) { var p = P[k], x = c.ph[i], N = STEP + ' ' + (i + 1); o['[' + N + ' start]'] = n(m); o['[' + N + ' end]'] = n(m + p.months - 1); m += p.months; o['[' + N + ' ads]'] = n(p.ads); o['[' + N + ' send fee]'] = money(p.send); o['[' + N + ' per newsletter]'] = money(x.fee / T); o['[' + N + ' a month]'] = money(x.fee); });
    o['[Steady month]'] = n(m); o['[Steady send fee]'] = money(st.send); o['[Steady per newsletter]'] = money(c.S.fee / T); o['[Steady a month]'] = money(c.S.fee);
    [['Low', lo], ['Mid', st.ads], ['High', hi]].forEach(function (x) { var s = c.sales(x[1]), f = Math.floor(c.issue(x[1])); o['[' + x[0] + ' ads]'] = n(x[1]); o['[' + x[0] + ' sales]'] = money(s); o['[' + x[0] + ' fee]'] = money(f); o['[' + x[0] + ' keeps]'] = money(s - f); });
    o['[Break even ads]'] = n(lo); o['[Year one]'] = money(c.yearOne);
    o['[Mid year]'] = money(c.full(st.ads).keep); o['[Mid year sales]'] = money(c.full(st.ads).sales); o['[High year]'] = money(c.full(hi).keep); o['[High year sales]'] = money(c.full(hi).sales);
    return o;
  }
  root.IxModel700 = { calc: calc, tags: tags, VERSION: '1.0.0' };
})(typeof window === 'undefined' ? globalThis : window);
