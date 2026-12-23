// quill-templates-v1.0.1.js
// ============================================================
// INBXIFY — Quill · Templates tab (Assumptions; Decks not built yet)
//
// v1.0.1 (23 Dec 2026): pairs quill-templates-v1.0.1.css (darker small words); nothing else changes. v1.0.0 was never merged.
// v1.0.0 (23 Dec 2026, 🪶 QUILL - Proposal Deck S1, step 1) — THE PRICING ASSUMPTIONS (Model 700 moves into Quill).
//   Jeff, 23 Dec: Model 700 is the one source of truth for publisher pricing and the Excel workbook is retired. One set
//   applies to every client; per-deal overrides come later. A light page with large type, big boxes and big numbers.
//   Registers into quill-home as the Templates tab (window.QuillShell / window.QUILL_TABS).
//   · SUB-TABS. Decks (grey: not built yet) and Assumptions (opens first).
//   · ASSUMPTIONS. Five equal cards in launch order: Onboarding, Ramp 1, Ramp 2, Ramp 3, Steady state. The same setting
//     sits on the same line in every card. The newsletter months in each card's head are worked out from the lengths.
//     Under them: Ad prices and sends, then My costs (internal only).
//   · EDITING. Every box is live. A changed box wears the gold border and its own small Cancel. The gold rail shows only
//     while there is something to save. A blank or impossible number turns red and holds Save.
//   · STORAGE. ix-prospect GET / POST /vl/settings/<key> (v1.0.18+, table prospect_settings; no Worker change):
//       pricing         everything a client deck may read
//       pricing-costs   My costs. ITS OWN KEY ON PURPOSE: a deck reads 'pricing' and never asks for this one.
//     Until a key is first saved, the page shows DEFAULTS (Model 700 v0.16) and the rail offers to save them.
//     Save reads the key first (another window may have saved since), writes, then reads back and compares.
//   · THE MONEY RULES the figures follow (checked against Model 700 v0.16, 23 Dec):
//       banner = CPM x send size / 1000, rounded down to roundTo; splash = banner x splashMult
//       a phase's month = platform + title x titles + send x issues, plus the per-ad fee where it is on:
//         perAd x (the smaller of ads and maxAds, less included) x issues; issues = titles x sends
//       onboarding = feePerTitle x titles, once; no platform, title or send fee until Ramp 1
//   Companion CSS: quill-templates-v1.0.1.css. Uses quill-performance's .qpf title row and sub-tabs, ix-save-rail, ix-info.
//   HARDCODING (provisional): HC-P-QPD1-1 DEFAULTS; HC-P-QPD1-2 the ix-prospect address default (QUILL_CONFIG.prospectUrl
//   overrides); HC-P-QPD1-3 the words (W and the field labels); HC-P-QPD1-4 the limits on each box; HC-P-QPD1-5 the two
//   setting names; HC-P-QPD1-6 three ramps, by name.

(function () {
  'use strict';
  var FILE = 'quill-templates-v1.0.1.js', VERSION = '1.0.1';
  var QC = window.QUILL_CONFIG || {};
  var CFG = { url: String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '') };   // HC-P-QPD1-2
  var KEYS = { pricing: 'pricing', costs: 'pricing-costs' };                                                    // HC-P-QPD1-5

  // ── Model 700 v0.16, the starting values (HC-P-QPD1-1) ───
  var DEFAULTS = {
    pricing: {
      onboarding: { months: 3, feePerTitle: 1000, seedSize: 10000, seedSends: [0, 1, 2] },
      ramp1:  { months: 4, ads: 3, send: 215, platform: 1500, title: 500, perAdOn: false },
      ramp2:  { months: 5, ads: 4, send: 315, platform: 1500, title: 500, perAdOn: false },
      ramp3:  { months: 6, ads: 6, send: 415, platform: 1500, title: 500, perAdOn: false },
      steady: { ads: 6, send: 415, platform: 1500, title: 500, perAd: 40, included: 3, maxAds: 12 },
      adPrices: { cpm: 25, roundTo: 10, splashMult: 1.5, splashes: 1, sends: 4 }
    },
    costs: { emailCpm: 20, laborRate: 40, burdenPct: 30, hours: 2, socialCpm: 12.5, socialMin: 50, other: 0 }
  };

  // ── words (HC-P-QPD1-3) ──────────────────────────────────
  var W = {
    title: 'Templates', notBuilt: 'Not built yet.',
    decks: 'The publisher presentations, in order: 1 Introduction to inbxify, 2 Second-level discussions, 3 Proposal, 4 Onboarding.',
    reading: 'Reading the pricing assumptions…',
    noLogin: 'Not logged in: sign in to Quill again.',
    costs: 'My costs', costsTag: 'Internal only. Never on a client deck.',
    prices: 'Ad prices and sends'
  };

  // one box: k path, l label, u what the number is per, t money | num | int | pct, min, max (HC-P-QPD1-4)
  function M(k, l, u) { return { k: k, l: l, u: u, t: 'money', min: 0, max: 1000000 }; }
  function I(k, l, u, min, max) { return { k: k, l: l, u: u, t: 'int', min: min, max: max }; }
  function N(k, l, u, min, max) { return { k: k, l: l, u: u, t: 'num', min: min, max: max }; }
  function ramp(p) {
    return [I(p + '.months', 'Length', 'months', 0, 36), N(p + '.ads', 'Ads', 'an issue', 0, 15), M(p + '.send', 'Send fee', 'an issue'),
      M(p + '.platform', 'Platform fee', 'a month'), M(p + '.title', 'Title fee', 'a month each'), { k: p + '.perAdOn', l: 'Per-ad fee', u: '', t: 'sw' }];
  }
  var PHASES = [                                                                                               // HC-P-QPD1-6
    { key: 'onboarding', name: 'Onboarding', f: [I('onboarding.months', 'Length', 'months', 1, 6), M('onboarding.feePerTitle', 'Onboarding fee', 'a title, once'),
      I('onboarding.seedSize', 'Seeding size', 'emails a send', 0, 1000000), { k: 'onboarding.seedSends', l: 'Seeding sends', u: 'a title', t: 'seed', min: 0, max: 31 }] },
    { key: 'ramp1', name: 'Ramp 1', f: ramp('ramp1') },
    { key: 'ramp2', name: 'Ramp 2', f: ramp('ramp2') },
    { key: 'ramp3', name: 'Ramp 3', f: ramp('ramp3') },
    { key: 'steady', name: 'Steady state', f: [{ t: 'text', l: 'Length', u: '', v: 'Ongoing' }, N('steady.ads', 'Ads', 'an issue', 0, 15), M('steady.send', 'Send fee', 'an issue'),
      M('steady.platform', 'Platform fee', 'a month'), M('steady.title', 'Title fee', 'a month each'), M('steady.perAd', 'Per-ad fee', 'an ad'),
      { t: 'pair', f: [I('steady.included', 'Included', '', 0, 15), I('steady.maxAds', 'Max charged', '', 0, 15)] }] }
  ];
  var PRICES = [M('adPrices.cpm', 'Banner price', 'per 1,000 sent'), { k: 'adPrices.roundTo', l: 'Round banner down', u: 'to the nearest', t: 'money', min: 0.01, max: 1000 },
    { k: 'adPrices.splashMult', l: 'Splash price', u: 'times the banner', t: 'mult', min: 0, max: 20 }, I('adPrices.splashes', 'Splashes', 'an issue', 0, 5), I('adPrices.sends', 'Sends', 'a title, a month', 1, 31)];
  var COSTS = [M('emailCpm', 'Email', 'per 1,000'), M('laborRate', 'Labor', 'an hour'), { k: 'burdenPct', l: 'Burden', u: 'on labor', t: 'pct', min: 0, max: 200 },
    N('hours', 'Hours', 'a newsletter', 0, 100), M('socialCpm', 'Social', 'per 1,000'), M('socialMin', 'Social minimum', 'a send'), M('other', 'Other', 'an issue')];

  var FIELDS = {};   // 'pricing|ramp1.send' -> field
  function index(set, list) { list.forEach(function (f) { if (f.t === 'pair') index(set, f.f); else if (f.k) { f.set = set; f.id = set + '|' + f.k; FIELDS[f.id] = f; } }); }
  PHASES.forEach(function (p) { index('pricing', p.f); }); index('pricing', PRICES); index('costs', COSTS);

  // base = what is saved (or DEFAULTS where nothing is saved yet); work = what is on screen; raw = text that is not a number yet
  var S = { el: null, base: null, work: null, at: {}, never: {}, raw: {}, saving: false, msg: '', done: false, error: '' };

  var reg = { key: 'templates', draw: draw };
  if (window.QuillShell && window.QuillShell.register) window.QuillShell.register(reg.key, reg.draw);
  else (window.QUILL_TABS = window.QUILL_TABS || []).push(reg);

  function draw(panel, api) {
    S.api = api; S.el = panel;
    panel.classList.add('qpf', 'qtp');
    panel.innerHTML =
      '<div class="ps-titlerow"><h1>' + esc(W.title) + '</h1>' + infoBadge() + '<span class="sp"></span></div>' +
      '<div class="qpf-tabs" role="tablist">' +
        '<button type="button" class="qpf-tab unb" data-sub="decks" title="' + esc(W.notBuilt) + '">Decks</button>' +
        '<button type="button" class="qpf-tab" data-sub="assumptions">Assumptions</button>' +
      '</div>' +
      '<section data-view="decks" hidden><div class="ps-unbuilt"><p>' + esc(W.decks) + '</p><p class="qpf-nb">' + esc(W.notBuilt) + '</p></div></section>' +
      '<section data-view="assumptions" hidden><div id="qtp-body"></div><div id="qtp-rail"></div></section>';
    panel.addEventListener('click', onClick);
    panel.addEventListener('input', onInput);
    panel.addEventListener('focusin', function (e) { if (e.target.matches('[data-in]')) e.target.select(); });
    panel.addEventListener('focusout', function (e) { if (e.target.matches('[data-in]')) tidy(e.target); });
    window.addEventListener('beforeunload', function (e) { if (S.base && changed().length) { e.preventDefault(); e.returnValue = ''; } });
    showSub('assumptions');
    load();
  }

  function showSub(k) {
    S.el.querySelectorAll('[data-sub]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-sub') === k); });
    S.el.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== k; });
  }

  function infoBadge() {
    if (!window.IxInfo || !window.IxInfo.badge) return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Quill · Templates',
      blurb: 'Assumptions: the one set of pricing settings for every publisher (Model 700). Onboarding, the three ramps, steady state, ' +
        'ad prices and my costs. My costs are kept apart from the rest, so a client deck cannot read them. Decks is not built yet.',
      scenarios: [
        { name: 'ix-prospect GET /vl/settings/pricing', note: 'the settings a deck may read (staff login)' },
        { name: 'ix-prospect GET /vl/settings/pricing-costs', note: 'my costs, internal only (staff login)' },
        { name: 'ix-prospect POST /vl/settings/…', note: 'Save, one call for each of the two that changed' } ],
      heading: 'Pathways',
      companions: 'quill-templates-v1.0.1.css · quill-home v2.0.5 · quill-performance v1.2.8 CSS (title row, sub-tabs) · ix-save-rail v1.0.3 · ix-info v1.0.2 · no Make scenario'
    });
  }

  // ── reads and writes ─────────────────────────────────────
  function token() {
    var t = S.api && S.api.token ? S.api.token() : (window.QuillShell && window.QuillShell.token ? window.QuillShell.token() : null);
    return Promise.resolve(t).catch(function () { return null; });
  }
  function call(key, value) {
    return token().then(function (tok) {
      if (!tok) throw new Error(W.noLogin);
      return fetch(CFG.url + '/vl/settings/' + key, value !== undefined
        ? { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ value: value }) }
        : { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' })
        .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
          if (!j) throw new Error('ix-prospect answered HTTP ' + r.status + ', not JSON.');
          if (!r.ok || j.ok === false) throw new Error(j.error || ('ix-prospect HTTP ' + r.status));
          return j;
        }); });
    }).catch(function (e) {
      if (e && e.name === 'TypeError') throw new Error('ix-prospect could not be reached (' + CFG.url + ').');
      throw e;
    });
  }

  function take(set, j) {                       // a reply becomes the saved state of that set
    S.never[set] = !j.value; S.at[set] = j.updatedAt || '';
    S.base[set] = fillIn(DEFAULTS[set], j.value || {});
  }
  function load() {
    S.error = ''; S.base = null;
    $('qtp-body').innerHTML = '<div class="qtp-load"><span class="qtp-spin"></span>' + esc(W.reading) + '</div>'; $('qtp-rail').innerHTML = '';
    return Promise.all([call(KEYS.pricing), call(KEYS.costs)]).then(function (a) {
      S.base = {}; take('pricing', a[0]); take('costs', a[1]);
      S.work = copy(S.base); S.raw = {}; paint();
    }).catch(function (e) {
      S.base = null; S.error = msgOf(e);
      $('qtp-body').innerHTML = '<div class="ps-unbuilt"><p><b>The pricing assumptions could not be read.</b> ' + esc(S.error) + '</p><p class="qtp-again"><button type="button" class="qpf-btn" data-go="reload">Read again</button></p></div>';
    });
  }

  function save() {
    if (S.saving || problems().length) return;
    var sets = ['pricing', 'costs'].filter(setDirty); if (!sets.length) return;
    S.saving = true; S.msg = ''; S.done = false; rail(); lock(true);
    sets.reduce(function (p, set) { return p.then(function () { return saveSet(set); }); }, Promise.resolve())
      .then(function () { S.done = true; setTimeout(function () { S.done = false; rail(); }, 4000); })
      .catch(function (e) { S.msg = msgOf(e); })
      .then(function () { S.saving = false; lock(false); marks(); rail(); });
  }
  function saveSet(set) {
    var out = clean(set), name = set === 'costs' ? 'My costs' : 'Pricing';
    return call(KEYS[set]).then(function (now) {
      if ((now.updatedAt || '') !== S.at[set]) throw new Error('Another window saved it after this page was read. Reload the page to see those numbers.');
      return call(KEYS[set], out);
    }).then(function () { return call(KEYS[set]); }).then(function (back) {
      if (JSON.stringify(back.value) !== JSON.stringify(out)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.');
      take(set, back); S.work[set] = copy(S.base[set]);
    }).catch(function (e) { throw new Error(name + ' not saved. ' + msgOf(e)); });
  }
  function clean(set) {                         // what is stored: seeding sends only for the months onboarding runs
    var o = copy(S.work[set]);
    if (set === 'pricing') { var a = []; for (var i = 0; i < o.onboarding.months; i++) a.push(o.onboarding.seedSends[i] || 0); o.onboarding.seedSends = a; }
    return o;
  }

  // ── state ────────────────────────────────────────────────
  function val(src, f) { return f.k.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, src[f.set]); }
  function put(src, f, v) { var p = f.k.split('.'), last = p.pop(); p.reduce(function (o, k) { return o[k]; }, src[f.set])[last] = v; }
  function seedCount() { return S.work.pricing.onboarding.months; }
  function rawOf(f) { return Object.keys(S.raw).some(function (id) { return id === f.id || id.indexOf(f.id + '#') === 0; }); }
  function isChanged(f) {
    if (rawOf(f)) return true;
    if (f.t === 'seed') { for (var i = 0; i < seedCount(); i++) if (seedChanged(f, i)) return true; return false; }
    return val(S.work, f) !== val(S.base, f);
  }
  function seedChanged(f, i) { return S.raw[f.id + '#' + i] !== undefined || (val(S.work, f)[i] || 0) !== (val(S.base, f)[i] || 0); }
  function changed() { return Object.keys(FIELDS).filter(function (id) { return isChanged(FIELDS[id]); }); }
  function setDirty(set) { return S.never[set] || changed().some(function (id) { return FIELDS[id].set === set; }); }
  function problems() {
    var ids = Object.keys(S.raw);
    if (!ids.length && S.work.pricing.steady.maxAds < S.work.pricing.steady.included) ids.push('pricing|steady.maxAds');
    return ids;
  }
  function parse(f, text) {                     // a number inside the box's limits, or null
    var t = String(text).replace(/[$,%×\s]/g, ''); if (!/^\d*\.?\d+$|^\d+\.$/.test(t)) return null;
    var n = Number(t); if (!isFinite(n) || n < f.min || n > f.max) return null;
    if ((f.t === 'int' || f.t === 'seed') && n !== Math.floor(n)) return null;
    return Math.round(n * 100) / 100;
  }
  function show(f, n) {
    var cents = f.t === 'money' && n !== Math.floor(n);
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 });
  }

  // ── painting ─────────────────────────────────────────────
  function paint() {
    $('qtp-body').innerHTML =
      '<div class="qtp-row qtp-five">' + PHASES.map(function (p) {
        return '<div class="qtp-card"><div class="qtp-head"><h2>' + esc(p.name) + '</h2><span data-when="' + p.key + '"></span></div>' + p.f.map(box).join('') + '</div>';
      }).join('') + '</div>' +
      '<div class="qtp-card qtp-wide"><div class="qtp-head"><h2>' + esc(W.prices) + '</h2></div><div class="qtp-row qtp-five">' + PRICES.map(box).join('') + '</div></div>' +
      '<div class="qtp-card qtp-wide qtp-costs"><div class="qtp-head"><h2>' + esc(W.costs) + '</h2><span>' + esc(W.costsTag) + '</span></div><div class="qtp-row qtp-seven">' + COSTS.map(box).join('') + '</div></div>';
    marks(); rail();
  }

  function box(f) {
    if (f.t === 'pair') return '<div class="qtp-pair">' + f.f.map(box).join('') + '</div>';
    var lab = '<span class="qtp-l"><b>' + esc(f.l) + '</b>' + (f.u ? ' ' + esc(f.u) : '') + '</span>';
    if (f.t === 'text') return '<div class="qtp-f">' + lab + '<div class="qtp-text">' + esc(f.v) + '</div></div>';
    var x = '<button type="button" class="qtp-x" data-undo="' + f.id + '" hidden>Cancel</button>';
    if (f.t === 'seed') {
      var n = seedCount(), h = '';
      for (var i = 0; i < n; i++) h += '<label class="qtp-box qtp-seed" data-box="' + f.id + '#' + i + '"><input data-in="' + f.id + '#' + i + '" inputmode="numeric" autocomplete="off" aria-label="Seeding sends a title, month ' + (i + 1) + '" value="' + show(f, val(S.work, f)[i] || 0) + '"><i>Month ' + (i + 1) + '</i></label>';
      return '<div class="qtp-f" data-seedfield>' + lab + '<div class="qtp-seeds">' + h + '</div>' + x + '</div>';
    }
    if (f.t === 'sw') {
      return '<div class="qtp-f">' + lab + '<div class="qtp-box qtp-sw" data-box="' + f.id + '" role="group" aria-label="Per-ad fee">' +
        '<button type="button" data-sw="' + f.id + '" data-v="0">Off</button><button type="button" data-sw="' + f.id + '" data-v="1">On</button></div>' + x + '</div>';
    }
    var pre = f.t === 'money' ? '$' : f.t === 'mult' ? '×' : '', suf = f.t === 'pct' ? '%' : '';
    return '<div class="qtp-f">' + lab + '<label class="qtp-box" data-box="' + f.id + '">' + (pre ? '<span class="qtp-p">' + pre + '</span>' : '') +
      '<input data-in="' + f.id + '" inputmode="decimal" autocomplete="off" aria-label="' + esc(f.l + ' ' + f.u) + '" value="' + show(f, val(S.work, f)) + '">' + (suf ? '<span class="qtp-p">' + suf + '</span>' : '') + '</label>' + x + '</div>';
  }

  function marks() {                            // borders, Cancels, switches and the worked-out months; never redraws a box
    var bad = problems();
    S.el.querySelectorAll('[data-box]').forEach(function (b) {
      var id = b.getAttribute('data-box'), i = id.indexOf('#'), f = FIELDS[i < 0 ? id : id.slice(0, i)];
      b.classList.toggle('set', i < 0 ? isChanged(f) : seedChanged(f, Number(id.slice(i + 1))));
      b.classList.toggle('bad', bad.indexOf(id) >= 0);
    });
    S.el.querySelectorAll('[data-undo]').forEach(function (x) { x.hidden = !isChanged(FIELDS[x.getAttribute('data-undo')]); });
    S.el.querySelectorAll('[data-sw]').forEach(function (b) {
      var on = !!val(S.work, FIELDS[b.getAttribute('data-sw')]) === (b.getAttribute('data-v') === '1');
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    var m = 1, P = S.work.pricing;
    PHASES.forEach(function (p) {
      var t, n = P[p.key].months;
      if (p.key === 'onboarding') t = 'Pre-launch';
      else if (p.key === 'steady') t = 'Month ' + m + ' on';
      else { t = n < 1 ? 'Skipped' : n === 1 ? 'Month ' + m : 'Months ' + m + ' to ' + (m + n - 1); m += n; }
      S.el.querySelector('[data-when="' + p.key + '"]').textContent = t;
    });
  }

  function rail() {
    var slot = $('qtp-rail'); if (!slot) return;
    if (!S.base || !window.IxSaveRail) { slot.innerHTML = S.base && setDirty('pricing') ? '<div class="qtp-norail">The save bar (ix-save-rail) is not loaded on this page.</div>' : ''; return; }
    var ch = changed(), bad = problems(), never = S.never.pricing || S.never.costs, note, o = { key: 'qtp', attr: 'data-go' };
    if (S.done) { slot.innerHTML = window.IxSaveRail.html({ key: 'qtp', attr: 'data-go', note: '<b class="qtp-done">✓ Assumptions saved.</b>' }); return; }
    if (!ch.length && !never && !S.msg) { slot.innerHTML = ''; return; }
    if (S.saving) note = '<b>Saving…</b><span class="qtp-bar"></span>';
    else if (S.msg) note = '<b>' + esc(S.msg) + '</b>';
    else if (bad.length) note = '<b>' + (S.raw[bad[0]] === undefined ? 'Max charged cannot be lower than Included.' : bad.length === 1 ? '1 box outlined in red needs a number that fits.' : bad.length + ' boxes outlined in red need a number that fits.') + '</b>';
    else if (ch.length) note = '<b>' + ch.length + (ch.length === 1 ? ' change' : ' changes') + '</b> to the assumptions for every client.';
    else note = 'Nothing is saved yet. These are the Model 700 v0.16 numbers.';
    o.note = note;
    if (ch.length) o.cancel = { label: 'Cancel changes', act: 'cancel', disabled: S.saving };
    o.save = { label: ch.length || !never ? 'Save assumptions' : 'Save these numbers', act: 'save', disabled: S.saving || !!bad.length };
    slot.innerHTML = window.IxSaveRail.html(o);
  }
  function lock(on) { S.el.querySelectorAll('#qtp-body input, #qtp-body button').forEach(function (b) { b.disabled = on; }); }

  // ── events ───────────────────────────────────────────────
  function onInput(e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-in'); if (!id || S.saving) return;
    var i = id.indexOf('#'), f = FIELDS[i < 0 ? id : id.slice(0, i)], n = parse(f, e.target.value);
    S.msg = ''; S.done = false;
    if (n === null) S.raw[id] = e.target.value;
    else {
      delete S.raw[id];
      if (i >= 0) val(S.work, f)[Number(id.slice(i + 1))] = n; else put(S.work, f, n);
      if (f.k === 'onboarding.months') seeds();
    }
    marks(); rail();
  }
  function tidy(el) {                           // on leaving a box: 1500 reads 1,500
    var id = el.getAttribute('data-in'); if (S.raw[id] !== undefined || !S.work) return;
    var i = id.indexOf('#'), f = FIELDS[i < 0 ? id : id.slice(0, i)];
    el.value = show(f, i < 0 ? val(S.work, f) : val(S.work, f)[Number(id.slice(i + 1))] || 0);
  }
  function seeds() {                            // one seeding box for each onboarding month
    var f = FIELDS['pricing|onboarding.seedSends'];
    Object.keys(S.raw).forEach(function (id) { if (id.indexOf(f.id + '#') === 0) delete S.raw[id]; });
    S.el.querySelector('[data-seedfield]').outerHTML = box(f);
  }
  function undo(f) {
    Object.keys(S.raw).forEach(function (id) { if (id === f.id || id.indexOf(f.id + '#') === 0) delete S.raw[id]; });
    put(S.work, f, copy(val(S.base, f)));
    if (f.t === 'seed') seeds();
    else { var el = S.el.querySelector('[data-in="' + f.id + '"]'); if (el) el.value = show(f, val(S.work, f)); if (f.k === 'onboarding.months') seeds(); }
  }
  function onClick(e) {
    var t = e.target, b;
    if ((b = t.closest('[data-sub]'))) { showSub(b.getAttribute('data-sub')); return; }
    if ((b = t.closest('[data-go]'))) {
      var go = b.getAttribute('data-go');
      if (go === 'reload') load();
      else if (go === 'save') save();
      else if (go === 'cancel' && !S.saving) { S.work = copy(S.base); S.raw = {}; S.msg = ''; paint(); }
      return;
    }
    if (S.saving || !S.base) return;
    if ((b = t.closest('[data-undo]'))) { e.preventDefault(); S.msg = ''; undo(FIELDS[b.getAttribute('data-undo')]); marks(); rail(); return; }
    if ((b = t.closest('[data-sw]'))) { S.msg = ''; S.done = false; put(S.work, FIELDS[b.getAttribute('data-sw')], b.getAttribute('data-v') === '1'); marks(); rail(); }
  }

  // ── helpers ──────────────────────────────────────────────
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function fillIn(def, v) {                     // the saved value in DEFAULTS' shape; a setting added later starts at its default
    if (Array.isArray(def)) return copy(Array.isArray(v) ? v : def);
    if (def && typeof def === 'object') { var o = {}; Object.keys(def).forEach(function (k) { o[k] = fillIn(def[k], v && typeof v === 'object' ? v[k] : undefined); }); return o; }
    return v === undefined || v === null ? def : v;
  }
  function msgOf(e) { return (e && e.message) || String(e); }
  function $(id) { return S.el ? S.el.querySelector('#' + id) : null; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
})();
