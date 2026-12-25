// quill-templates-v1.0.9.js
// ============================================================
// INBXIFY — Quill · Templates tab (Decks and Assumptions)
//
// v1.0.9 (25 Dec 2026): THE DEMO CARD under the decks (quill-demos v1.0.0). Only the hook. Same CSS (v1.0.8).
// v1.0.8 (24 Dec 2026): THE ASSUMPTIONS ARE NOW THE STANDARD MODEL 700 v0.32. Jeff, 24 Dec: ad fee stops at the 10th ad, Ramp 3
//   is 5 ads, steady state climbs from 6 ads to a target of 12, and each prospect has its own Model 700 (quill-model).
//   · The numbers and their starting values live in ix-model700 v1.0.3 (STANDARD), shared with the decks. A set saved here before
//     this version is brought up to the two new numbers (Ramp 3 ads, Max charged) when it is read.
//   · New boxes: Paid over, Target ads, Climb months, Room for. "Title fee" is "Newsletter fee", as on the decks.
// v1.0.7 (24 Dec 2026): THE SALES STEPS SUB-TAB. Only the hook; the list and its editor are quill-sales v1.0.0.
// v1.0.6 (24 Dec 2026): DRAFTS, RELEASE, AND NEW TEMPLATES. Jeff, 24 Dec (voice), his use cases: create a template he can keep
//   working on, "not yet proliferated until I say I'm ready"; edit one into a new version and send it to the prospects he picks.
//   · Every card has two parts at the same height: what is RELEASED (prospects' decks are made from it) and the DRAFT.
//   · Every file saved is a draft. Save it again as often as he likes: the earlier drafts stay, numbered. Nothing reaches a prospect.
//   · RELEASE makes the draft the next version (V1.0, V2.0) and opens the list of prospects, all ticked. It needs [Publisher name].
//   · DISCARD drops a draft; on an added template that was never released, the card goes too.
//   · ADD TEMPLATE: a name and a PowerPoint. Its card follows the four; once released it is a row on every prospect.
//   · The Approved / Draft switch is gone: released or not is the state. In Quill the number is counted, so Edit asks for a link
//     and a number only while a deck is still in Drive.
//   · Storage: same key, decks. A deck gains draft { fid, file, date, ok, n, past }; an added one has a key x… and a name.
// v1.0.5 (24 Dec 2026): ASK ABOUT THE PROSPECTS. Jeff, 24 Dec (voice): saving a new version asks whether every prospect gets a copy,
//   with yes as the default. After a save the list of prospects opens under the cards, all ticked (QuillDecks.offer, quill-decks
//   v1.1.0). "Add to prospects" on a card opens it again. Pills read V1.0, V2.0; a prospect's edits count up from there.
// v1.0.4 (23 Dec 2026): SAVE A TEMPLATE INTO QUILL. Jeff, 23 Dec: edit in PowerPoint, then save it back as the next version.
//   · Save new version on each card takes a .pptx, stores it in Quill's private store (ix-prospect v1.0.26, '@templates')
//     and moves the card to the next number. The first file stored keeps the number the card has (it is the same deck).
//   · Earlier versions stay, as pills under the buttons; a click downloads one. A prospect's decks are made from the stored
//     file (quill-decks), so a template that is only a Drive link cannot be used there yet.
// v1.0.3 (23 Dec 2026): pairs quill-templates-v1.0.7.css (a darker closed sub-tab). v1.0.2 was never merged.
// v1.0.2 (23 Dec 2026, 🪶 QUILL - Proposal Deck S1): THE DECKS SUB-TAB. Jeff, 23 Dec: a place in Quill for the current,
//   official templates, each a PowerPoint to download or a link to where it is stored. Opens first.
//   · Four equal cards in cadence order. Each: name, state (Approved, Draft, No deck yet), version, date, a note, Download, Open.
//   · THE FILES LIVE IN GOOGLE DRIVE, in Jeff's private folder, never in this repo (it is public). Quill keeps the link only,
//     so a download needs a Google login that can open the file.
//   · VERSIONS are whole numbers: V1, V2, V3. Each number has its own pill colour (CSS .qtp-v1 to .qtp-v6, then round
//     again), so a client's deck can later wear the colour of the template version it was made from (Jeff, 23 Dec).
//   · EDIT opens every field on all four cards at once: link, version, note, state. Gold border and Cancel on a changed
//     field; the gold rail saves. A changed link or version stamps today's date.
//   · STORAGE. ix-prospect /vl/settings/decks (no Worker change). Until first saved, DEFAULTS.decks shows.
//   HARDCODING (provisional): HC-P-QPD1-9 DEFAULTS.decks, the starting links and versions; HC-P-QPD1-10 the Drive folder
//   address; HC-P-QPD1-11 four decks, by name (DECKS); HC-P-QPD1-12 the shape of Google's download address.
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
//   Companion CSS: quill-templates-v1.0.8.css. Uses quill-performance's .qpf title row and sub-tabs, ix-save-rail, ix-info.
//   HARDCODING (provisional): HC-P-QPD1-1 DEFAULTS; HC-P-QPD1-2 the ix-prospect address default (QUILL_CONFIG.prospectUrl
//   overrides); HC-P-QPD1-3 the words (W and the field labels); HC-P-QPD1-4 the limits on each box; HC-P-QPD1-5 the
//   setting names; HC-P-QPD1-6 three ramps, by name.

(function () {
  'use strict';
  var FILE = 'quill-templates-v1.0.9.js', VERSION = '1.0.9';
  var QC = window.QUILL_CONFIG || {};
  var CFG = { url: String(QC.prospectUrl || 'https://ix-prospect.jeff-2cd.workers.dev').replace(/\/+$/, '') };   // HC-P-QPD1-2
  var KEYS = { pricing: 'pricing', costs: 'pricing-costs', decks: 'decks' };                                                    // HC-P-QPD1-5

  // ── the starting values. Pricing is in ix-model700 (HC-P-QPD1-1) ───
  var DEFAULTS = {
    pricing: window.IxModel700 ? window.IxModel700.STANDARD : {},
    costs: { emailCpm: 20, laborRate: 40, burdenPct: 30, hours: 2, socialCpm: 12.5, socialMin: 50, other: 0 },
    decks: {                                                                                                   // HC-P-QPD1-9
      introduction: { url: 'https://drive.google.com/file/d/12c8htL2T_lr5VzAWvpY7yblq8PJaOBuM/view', version: '1', date: '2026-12-23', state: 'approved', note: 'Type over the names in [brackets] on the cover.' },
      followup:     { url: 'https://drive.google.com/file/d/1i5TptMLxsYNummcybKfumkJW8oHjnTH3/view', version: '1', date: '2026-12-23', state: 'draft', note: 'A starter. Its slides are still to be written.' },
      proposal:     { url: 'https://drive.google.com/file/d/1SGo4e0c3Wq9poeQksgw6-b44qgk04W1x/view', version: '1', date: '2026-12-23', state: 'draft', note: 'A filled-in client deck for now. Tagged template to come.' },
      onboarding:   { url: '', version: '', date: '', state: 'draft', note: '' }
    }
  };
  Object.keys(DEFAULTS.decks).forEach(function (k) { DEFAULTS.decks[k].fid = ''; DEFAULTS.decks[k].file = ''; DEFAULTS.decks[k].past = []; DEFAULTS.decks[k].draft = null; });   // v1.0.4
  var DECKS = [{ k: 'introduction', n: 1, name: 'Introduction to inbxify' }, { k: 'followup', n: 2, name: 'Follow-up' },   // HC-P-QPD1-11
    { k: 'proposal', n: 3, name: 'Proposal' }, { k: 'onboarding', n: 4, name: 'Onboarding' }];
  function decks() { return DECKS.concat(Object.keys(D.base || {}).filter(function (k) { return D.base[k].name; }).map(function (k, i) { return { k: k, n: DECKS.length + i + 1, name: D.base[k].name, own: true }; })); }
  function deck(k) { return decks().filter(function (d) { return d.k === k; })[0]; }
  function dFields(d) { return [{ k: 'note', l: 'Note', max: 60 }].concat(d.own ? [{ k: 'name', l: 'Name', max: 28 }] : [], D.base[d.k].fid || d.own ? [] : [{ k: 'url', l: 'Google Drive link', max: 300 }, { k: 'version', l: 'Version number', max: 2 }]); }
  var FOLDER = 'https://drive.google.com/drive/folders/14D99_yELq6r3A_YHM60Ps4puo8jSIte3';                      // HC-P-QPD1-10

  // ── words (HC-P-QPD1-3) ──────────────────────────────────
  var W = {
    title: 'Templates',
    readingDecks: 'Reading the decks…', states: { released: 'Released', drive: 'In Drive only', none: 'Not released' },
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
      M(p + '.platform', 'Platform fee', 'a month'), M(p + '.title', 'Newsletter fee', 'a month'), { k: p + '.perAdOn', l: 'Per-ad fee', u: '', t: 'sw' }];
  }
  var PHASES = [                                                                                               // HC-P-QPD1-6
    { key: 'onboarding', name: 'Onboarding', f: [I('onboarding.months', 'Length', 'months', 1, 6), M('onboarding.feePerTitle', 'Onboarding fee', 'a newsletter'), I('onboarding.payMonths', 'Paid over', 'months', 1, 36),
      I('onboarding.seedSize', 'Seeding size', 'emails a send', 0, 1000000), { k: 'onboarding.seedSends', l: 'Seeding sends', u: 'a title', t: 'seed', min: 0, max: 31 }] },
    { key: 'ramp1', name: 'Ramp 1', f: ramp('ramp1') },
    { key: 'ramp2', name: 'Ramp 2', f: ramp('ramp2') },
    { key: 'ramp3', name: 'Ramp 3', f: ramp('ramp3') },
    { key: 'steady', name: 'Steady state', f: [{ t: 'text', l: 'Length', u: '', v: 'Ongoing' }, N('steady.ads', 'Ads', 'an issue', 0, 15), M('steady.send', 'Send fee', 'an issue'),
      M('steady.platform', 'Platform fee', 'a month'), M('steady.title', 'Newsletter fee', 'a month'), M('steady.perAd', 'Per-ad fee', 'an ad'),
      { t: 'pair', f: [I('steady.included', 'Included', '', 0, 15), I('steady.maxAds', 'Max charged', '', 0, 15)] }, { t: 'pair', f: [I('steady.targetAds', 'Target ads', '', 1, 15), I('steady.climbMonths', 'Climb months', '', 0, 36)] }] }
  ];
  var PRICES = [M('adPrices.cpm', 'Banner price', 'per 1,000 sent'), { k: 'adPrices.roundTo', l: 'Round down', u: 'to the nearest', t: 'money', min: 0.01, max: 1000 },
    { k: 'adPrices.splashMult', l: 'Splash price', u: 'times the banner', t: 'mult', min: 0, max: 20 }, I('adPrices.splashes', 'Splashes', 'an issue', 0, 5), I('adPrices.sends', 'Sends', 'a month, each', 1, 31), I('adPrices.capacity', 'Room for', 'ads an issue', 1, 40)];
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
        '<button type="button" class="qpf-tab" data-sub="decks">Decks</button>' +
        '<button type="button" class="qpf-tab" data-sub="assumptions">Assumptions</button>' +
        '<button type="button" class="qpf-tab" data-sub="steps">Sales steps</button>' +
      '</div>' +
      '<section data-view="decks" hidden><div id="qtp-decks"></div><div id="qtp-offer"></div><div id="qtp-drail"></div></section>' +
      '<section data-view="assumptions" hidden><div id="qtp-body"></div><div id="qtp-rail"></div></section>' +
      '<section data-view="steps" hidden><div id="qtp-steps"></div></section>';
    panel.addEventListener('click', onClick);
    panel.addEventListener('input', onInput);
    panel.addEventListener('change', function (e) { var k = e.target.getAttribute('data-dfile'); if (k && e.target.files.length) { var f = e.target.files[0]; e.target.value = ''; if (k === '+') dUpload('x' + Date.now().toString(36), f, D.add.trim()); else dUpload(k, f); } });
    panel.addEventListener('focusin', function (e) { if (e.target.matches('[data-in]')) e.target.select(); });
    panel.addEventListener('focusout', function (e) { if (e.target.matches('[data-in]')) tidy(e.target); });
    window.addEventListener('beforeunload', function (e) { if ((S.base && changed().length) || (D.base && dChanged().length)) { e.preventDefault(); e.returnValue = ''; } });
    showSub('decks');
    dLoad(); load();
  }

  function showSub(k) {
    S.el.querySelectorAll('[data-sub]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-sub') === k); });
    S.el.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== k; });
    if (k === 'steps') { if (window.QuillSales) window.QuillSales.editor($('qtp-steps')); else $('qtp-steps').textContent = 'The Sales steps file (quill-sales) is not loaded on this page.'; }
  }

  function infoBadge() {
    if (!window.IxInfo || !window.IxInfo.badge) return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Quill · Templates',
      blurb: 'Assumptions: the standard Model 700, where every prospect starts. A prospect’s own numbers are on its Decks tab. Onboarding, the three ramps, steady state, ' +
        'ad prices and my costs. My costs are kept apart from the rest, so a client deck cannot read them. Decks: the current PowerPoint ' +
        'templates. The files are kept in Quill (until first stored, in Google Drive), with their version and note. A draft reaches no prospect until you release it.',
      scenarios: [
        { name: 'ix-prospect GET /vl/settings/pricing', note: 'the settings a deck may read (staff login)' },
        { name: 'ix-prospect GET /vl/settings/pricing-costs', note: 'my costs, internal only (staff login)' },
        { name: 'ix-prospect GET /vl/settings/decks', note: 'the deck links and versions (staff login)' },
        { name: 'ix-prospect POST /vl/settings/…', note: 'Save, one call for each set that changed' } ],
      heading: 'Pathways',
      companions: 'quill-templates-v1.0.8.css · quill-demos v1.0.0 · ix-model700 v1.0.3 · quill-home v2.0.6 · quill-performance v1.2.8 CSS (title row, sub-tabs) · ix-save-rail v1.0.3 · ix-info v1.0.2 · no Make scenario'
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
    S.base[set] = set === 'pricing' ? window.IxModel700.standard(j.value) : fillIn(DEFAULTS[set], j.value || {});
  }
  function load() {
    S.error = ''; S.base = null;
    if (!window.IxModel700) { $('qtp-body').innerHTML = '<div class="ps-unbuilt"><p>The Model 700 file (ix-model700) is not loaded on this page.</p></div>'; return; }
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
      '<div class="qtp-card qtp-wide"><div class="qtp-head"><h2>' + esc(W.prices) + '</h2></div><div class="qtp-row qtp-six">' + PRICES.map(box).join('') + '</div></div>' +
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
    S.el.querySelectorAll('#qtp-body [data-sw]').forEach(function (b) {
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
    else if (ch.length) note = '<b>' + ch.length + (ch.length === 1 ? ' change' : ' changes') + '</b> to the standard numbers. A prospect keeps any number of its own.';
    else note = 'Nothing is saved yet. These are the Model 700 v0.32 numbers.';
    o.note = note;
    if (ch.length) o.cancel = { label: 'Cancel changes', act: 'cancel', disabled: S.saving };
    o.save = { label: ch.length || !never ? 'Save assumptions' : 'Save these numbers', act: 'save', disabled: S.saving || !!bad.length };
    slot.innerHTML = window.IxSaveRail.html(o);
  }
  function lock(on) { S.el.querySelectorAll('#qtp-body input, #qtp-body button').forEach(function (b) { b.disabled = on; }); }

  // ── the decks ────────────────────────────────────────────
  // base = saved (or DEFAULTS), work = on screen, edit = the fields are open
  var D = { base: null, work: null, at: '', add: null, sure: '', edit: false, saving: false, msg: '', done: false };

  function dTake(j) {
    var v = window.QuillDecks ? window.QuillDecks.tpls(j.value) : (j.value || {}); D.at = j.updatedAt || ''; D.base = fillIn(DEFAULTS.decks, v);
    Object.keys(v).forEach(function (k) { if (!DEFAULTS.decks[k] && v[k] && v[k].name) D.base[k] = v[k]; }); D.work = copy(D.base);
  }
  function dLoad() {
    D.base = null; $('qtp-drail').innerHTML = '';
    $('qtp-decks').innerHTML = '<div class="qtp-load"><span class="qtp-spin"></span>' + esc(W.readingDecks) + '</div>';
    return call(KEYS.decks).then(function (j) { dTake(j); dPaint(); }).catch(function (e) {
      $('qtp-decks').innerHTML = '<div class="ps-unbuilt"><p><b>The decks could not be read.</b> ' + esc(msgOf(e)) + '</p><p class="qtp-again"><button type="button" class="qpf-btn" data-deck="reload">Read again</button> <a class="qtp-a" href="' + FOLDER + '" target="_blank" rel="noopener">Open the Drive folder ↗</a></p></div>';
    });
  }
  function drive(url) {                         // a Google Drive or Slides file link -> its open and PowerPoint addresses (HC-P-QPD1-12)
    var m = /^https:\/\/(drive|docs)\.google\.com\/(file|presentation)\/d\/([\w-]{20,})/.exec(String(url || '').trim()); if (!m) return null;
    return m[2] === 'file' ? { open: 'https://drive.google.com/file/d/' + m[3] + '/view', get: 'https://drive.google.com/uc?export=download&id=' + m[3] }
      : { open: 'https://docs.google.com/presentation/d/' + m[3] + '/edit', get: 'https://docs.google.com/presentation/d/' + m[3] + '/export/pptx' };
  }
  function day(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); return m ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m[2] - 1] + ' ' + Number(m[3]) + ', ' + m[1] : ''; }
  function today() { var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function dDiff(id) { var a = id.split('.'); return String(D.work[a[0]][a[1]]).trim() !== D.base[a[0]][a[1]]; }
  function dChanged() { var o = []; decks().forEach(function (d) { dFields(d).forEach(function (f) { if (dDiff(d.k + '.' + f.k)) o.push(d.k + '.' + f.k); }); }); return o; }
  function nameBad(n, k) { n = String(n).trim().toLowerCase(); return !n || decks().some(function (d) { return d.k !== k && d.name.toLowerCase() === n; }); }
  function dBad() {                             // a link that is not Drive's; a file with no whole version number from 1 to 99
    var o = []; decks().forEach(function (d) {
      var w = D.work[d.k]; if (d.own && nameBad(w.name, d.k)) o.push(d.k + '.name'); if (w.fid || d.own) return; var u = String(w.url).trim(), v = String(w.version).trim();
      if (u && !drive(u)) o.push(d.k + '.url'); if ((u || v) && !/^[1-9]\d?$/.test(v)) o.push(d.k + '.version');
    }); return o;
  }

  function dPaint() {
    $('qtp-decks').innerHTML =
      '<div class="qtp-dbar"><a class="qtp-a" href="' + FOLDER + '" target="_blank" rel="noopener">All template files in Google Drive ↗</a><span class="sp"></span>' +
        '<button type="button" class="qpf-btn ghost" data-deck="add"' + (D.edit || D.up || D.add !== null ? ' disabled' : '') + '>Add template</button>' +
        '<button type="button" class="qpf-btn ghost" data-deck="edit"' + (D.up || D.add !== null ? ' disabled' : '') + '>' + (D.edit ? 'Stop editing' : 'Edit') + '</button></div>' + dAdd() +
      '<div class="qtp-row qtp-four">' + decks().map(function (d) { return '<div class="qtp-card qtp-deck" data-card="' + esc(d.k) + '">' + dHead(d) + (D.edit ? dForm(d) : dRead(d) + dDraft(d)) + '</div>'; }).join('') + '</div>' + (window.QuillDemos ? window.QuillDemos.html('card') : '');
    dMarks(); dRail();
  }
  function dAdd() {
    if (D.add === null) return '';
    if (D.up) return '<div class="qtp-card qtp-new"><div class="qtp-upm"><span class="qtp-bar"></span>Saving into Quill…</div></div>';
    return '<div class="qtp-card qtp-new"><b>New template</b><label class="qtp-box qtp-line' + (D.add ? ' set' : '') + '"><input id="qtp-newname" maxlength="28" autocomplete="off" placeholder="Name of the template" aria-label="Name of the new template" value="' + esc(D.add) + '"></label>' +
      '<label class="qtp-pick' + (nameBad(D.add) ? ' off' : '') + '">Choose the PowerPoint<input type="file" accept=".pptx" data-dfile="+"' + (nameBad(D.add) ? ' disabled' : '') + '></label><button type="button" class="qtp-ab" data-deck="add-no">Cancel</button><span>It is saved as a draft. No prospect gets it until you release it.</span></div>';
  }
  function dOffer(k, saved) { if (window.QuillDecks && window.QuillDecks.offer) window.QuillDecks.offer($('qtp-offer'), k, deck(k).name, D.base[k], saved); }
  function dHead(d) { return '<div class="qtp-dtop"><span class="qtp-dno">' + d.n + '</span>' + pill(D.base[d.k]) + '</div><h2>' + esc(d.name) + '</h2>'; }
  function pill(v) { var n = Number(v.version); return (v.fid || drive(v.url)) && n >= 1 ? '<span class="qtp-v qtp-v' + ((n - 1) % 6 + 1) + '" title="Template version ' + n + '">V' + n + '.0</span>' : ''; }
  function next(v) { return v.fid ? Number(v.version) + 1 : Number(v.version) || 1; }                          // the number the draft gets when released
  function dRead(d) {                           // the released part
    var v = D.base[d.k], f = drive(v.url), st = v.fid ? 'released' : f ? 'drive' : 'none';
    return '<div class="qtp-st ' + st + '">' + esc(W.states[st]) + '</div><div class="qtp-dv">' + esc((v.fid || f) && v.date ? 'Updated ' + day(v.date) : '') + '</div><div class="qtp-dn">' + esc(v.note) + '</div>' +
      '<div class="qtp-dgo">' +
        (v.fid ? '<button type="button" class="qtp-get" data-dget="' + d.k + '" aria-label="Download ' + esc(d.name) + ' as PowerPoint">Download PowerPoint</button>'
          : f ? '<a class="qtp-get" href="' + esc(f.get) + '" target="_blank" rel="noopener" aria-label="Download ' + esc(d.name) + ' as PowerPoint">Download PowerPoint</a>' : '<div class="qtp-nofile">Nothing released yet</div>') +
        '<div class="qtp-dls">' + (v.fid ? '<button type="button" class="qtp-a qtp-ab" data-doffer="' + d.k + '">Add to prospects</button>' : f ? '<a class="qtp-a" href="' + esc(f.open) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(d.name) + ' in Google Drive">Open in Drive ↗</a>' : '') + '</div></div>' +
      '<div class="qtp-past">' + (v.past.length ? 'Earlier ' + v.past.map(function (p, i) { return '<button type="button" data-dpast="' + d.k + '" data-i="' + i + '" class="qtp-v qtp-v' + ((Number(p.version) - 1) % 6 + 1) + '" title="Download version ' + esc(p.version) + ', saved ' + esc(day(p.date)) + '">V' + esc(p.version) + '.0</button>'; }).join('') : '') + '</div>';
  }
  function dDraft(d) {                          // the part he works on; nothing here reaches a prospect
    var v = D.base[d.k], w = v.draft, k = d.k, off = D.up ? ' disabled' : '';
    var file = function (l, cls) { return '<label class="' + cls + (D.up ? ' off' : '') + '">' + l + '<input type="file" accept=".pptx" data-dfile="' + k + '" aria-label="' + esc(l + ': ' + d.name) + '"' + off + '></label>'; };
    if (D.up === k) return '<div class="qtp-draft"><div class="qtp-upm"><span class="qtp-bar"></span>' + esc(D.upSay) + '</div></div>';
    if (!w) return '<div class="qtp-draft"><div class="qtp-dt"><b>No draft</b></div><div class="qtp-ds">' + (v.fid ? 'Download it, edit it, save it here.' : 'Save a PowerPoint here to start.') + '</div>' + file('Save a draft', 'qtp-pick') + '<div class="qtp-dls"></div><div class="qtp-past"></div></div>';
    var n = next(v);
    if (D.sure === k) return '<div class="qtp-draft"><div class="qtp-dt"><b>Discard this draft?</b></div><div class="qtp-ds">' + (d.own && !v.fid ? 'The card goes too.' : v.fid ? 'V' + v.version + '.0 stays as it is.' : 'The card stays, empty.') + '</div><button type="button" class="qtp-pick" data-dact="drop-yes" data-k="' + k + '">Yes, discard it</button><div class="qtp-dls"><button type="button" class="qtp-ab" data-dact="drop-no" data-k="' + k + '">Cancel</button></div><div class="qtp-past"></div></div>';
    return '<div class="qtp-draft on"><div class="qtp-dt"><b>Draft of</b><span class="qtp-v qtp-vd">V' + n + '.0</span></div>' +
      '<div class="qtp-ds' + (w.ok ? '' : ' bad') + '">' + (w.ok ? 'Saved ' + esc(day(w.date)) + '. No prospect has it.' : 'Needs [Publisher name] on it first.') + '</div>' +
      '<button type="button" class="qtp-get" data-dact="release" data-k="' + k + '"' + (w.ok ? off : ' disabled') + '>Release V' + n + '.0</button>' +
      '<div class="qtp-dls"><button type="button" class="qtp-ab" data-dact="get" data-k="' + k + '"' + off + '>Download</button>' + file('Save again', 'qtp-a') + '<button type="button" class="qtp-ab" data-dact="drop" data-k="' + k + '"' + off + '>Discard</button></div>' +
      '<div class="qtp-past">' + (w.past.length ? 'Earlier drafts ' + w.past.slice(0, 5).map(function (p, i) { return '<button type="button" class="qtp-ab" data-dact="get" data-k="' + k + '" data-i="' + i + '" title="Download draft ' + p.n + ', saved ' + esc(day(p.date)) + '">' + p.n + '</button>'; }).join('') : '') + '</div></div>';
  }
  function dForm(d) {
    var v = D.work[d.k];
    return dFields(d).map(function (f) {
      var id = d.k + '.' + f.k;
      return '<div class="qtp-f"><span class="qtp-l"><b>' + esc(f.l) + '</b></span><label class="qtp-box qtp-line" data-dbox="' + id + '"><input data-din="' + id + '" maxlength="' + f.max + '" autocomplete="off" aria-label="' + esc(d.name + ' ' + f.l) + '" value="' + esc(v[f.k]) + '"></label>' + dUndoBtn(id) + '</div>';
    }).join('');
  }
  function dUndoBtn(id) { return '<button type="button" class="qtp-x" data-dundo="' + id + '" hidden>Cancel</button>'; }
  function dMarks() {
    if (!D.edit) return; var bad = dBad();
    S.el.querySelectorAll('[data-dbox]').forEach(function (b) { var id = b.getAttribute('data-dbox'); b.classList.toggle('set', dDiff(id)); b.classList.toggle('bad', bad.indexOf(id) >= 0); });
    S.el.querySelectorAll('[data-dundo]').forEach(function (b) { b.hidden = !dDiff(b.getAttribute('data-dundo')); });
  }
  function dRail() {
    var slot = $('qtp-drail'), n = D.base ? dChanged().length : 0, bad = D.base ? dBad() : []; if (!slot || !window.IxSaveRail) return;
    if (D.done) { slot.innerHTML = window.IxSaveRail.html({ key: 'qtpd', attr: 'data-deck', note: '<b class="qtp-done">✓ Decks saved.</b>' }); return; }
    if (!n && !D.msg) { slot.innerHTML = ''; return; }
    slot.innerHTML = window.IxSaveRail.html({ key: 'qtpd', attr: 'data-deck',
      note: D.saving ? '<b>Saving…</b><span class="qtp-bar"></span>' : D.msg ? '<b>' + esc(D.msg) + '</b>' : bad.length ? '<b>' + (/name$/.test(bad[0]) ? 'The name outlined in red is empty or already used.' : /url$/.test(bad[0]) ? 'The link outlined in red is not a Google Drive file link.' : 'The version outlined in red needs a whole number, such as 2.') + '</b>' : '<b>' + n + (n === 1 ? ' change' : ' changes') + '</b> to the decks.',
      cancel: { label: 'Cancel changes', act: 'cancel', disabled: D.saving }, save: { label: 'Save decks', act: 'save', disabled: D.saving || !!bad.length || !n } });
  }
  function dSave() {
    if (D.saving || dBad().length || !dChanged().length) return;
    var out = copy(D.work);
    decks().forEach(function (d) {
      var v = out[d.k]; dFields(d).forEach(function (f) { v[f.k] = String(v[f.k]).trim(); });
      if (v.fid || d.own) return; if (!v.url) v.date = ''; else if (dDiff(d.k + '.url') || dDiff(d.k + '.version')) v.date = today();
    });
    D.saving = true; D.msg = ''; dRail(); dLock(true);
    call(KEYS.decks).then(function (now) {
      if ((now.updatedAt || '') !== D.at) throw new Error('Another window saved the decks after this page was read. Reload the page to see them.');
      return call(KEYS.decks, out);
    }).then(function () { return call(KEYS.decks); }).then(function (back) {
      if (JSON.stringify(back.value) !== JSON.stringify(out)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.');
      dTake(back); D.saving = false; D.edit = false; D.done = true; dPaint(); setTimeout(function () { D.done = false; dRail(); }, 4000);
    }).catch(function (e) { D.saving = false; D.msg = 'Decks not saved. ' + msgOf(e); dLock(false); dRail(); });
  }
  function dWrite(change) {                     // one change to the saved decks, onto the newest copy, read back
    return call(KEYS.decks).then(function (now) {
      if ((now.updatedAt || '') !== D.at) throw new Error('Another window saved the decks after this page was read. Reload the page to see them.');
      var out = copy(D.base); change(out);
      return call(KEYS.decks, out).then(function () { return call(KEYS.decks); }).then(function (back) {
        if (JSON.stringify(back.value) !== JSON.stringify(out)) throw new Error('It did not read back the same as it was sent. Reload the page and check it.');
        dTake(back); if (window.QuillDecks.forget) window.QuillDecks.forget();
      });
    });
  }
  function dBusy(k, say, fn, failed) {
    if (D.up || D.saving) return;
    if (!window.QuillDecks) { D.msg = 'The Decks file (quill-decks) is not loaded on this page.'; dRail(); return; }
    D.up = k; D.upSay = say; D.msg = ''; D.done = false; D.sure = ''; dPaint();
    fn(window.QuillDecks).then(function (then) { D.up = ''; dPaint(); if (then) then(); }, function (e) { D.up = ''; D.msg = failed + ' ' + msgOf(e); dPaint(); });
  }
  function dUpload(k, file, name) {             // a PowerPoint from his computer becomes the draft; name: a new template
    if (file.size > 25 * 1024 * 1024) { D.msg = 'Decks can be up to 25 MB.'; dRail(); return; }
    dBusy(k, 'Saving into Quill…', function (QD) {
      return QD.put('@templates', file.name, file).then(function (r) {
        var ok = r.deck.check().tags.indexOf('[Publisher name]') >= 0;
        return dWrite(function (out) {
          if (name) out[k] = { name: name, url: '', version: '', date: '', state: 'approved', note: '', fid: '', file: '', past: [], draft: null };
          var v = out[k], w = v.draft; v.draft = { fid: r.file.id, file: r.file.name, date: today(), ok: ok, n: w ? w.n + 1 : 1, past: w ? [{ fid: w.fid, date: w.date, n: w.n }].concat(w.past) : [] };
        });
      }).then(function () { D.add = null; if (name) return function () { var c = S.el.querySelector('[data-card="' + k + '"]'); if (c) c.scrollIntoView({ block: 'nearest' }); }; });
    }, 'Not saved.');
  }
  function dRelease(k) {                        // the draft becomes the version prospects' decks are made from
    var w = D.base[k].draft;
    dBusy(k, 'Releasing…', function (QD) {
      return QD.get(w.fid).then(QD.look).then(function (ok) {
        if (!ok) throw new Error(QD.NOTAG);
        return dWrite(function (out) {
          var v = out[k], n = next(v); if (v.fid) v.past.unshift({ version: v.version, fid: v.fid, file: v.file, date: v.date });
          v.version = String(n); v.fid = w.fid; v.file = w.file; v.url = ''; v.date = today(); v.state = 'approved'; v.draft = null;
        });
      }).then(function () { return function () { dOffer(k, true); }; });
    }, 'Not released.');
  }
  function dDrop(k) { dBusy(k, 'Discarding…', function () { return dWrite(function (out) { if (deck(k).own && !out[k].fid) delete out[k]; else out[k].draft = null; }).then(function () {}); }, 'Not discarded.'); }
  function dDown(fid, name, version) { window.QuillDecks.down(fid, window.QuillDecks.fileName(name + ' V' + version + '.0')).catch(function (e) { D.msg = 'Could not download it. ' + msgOf(e); dRail(); }); }
  function dLock(on) { S.el.querySelectorAll('#qtp-decks input, #qtp-decks button').forEach(function (b) { b.disabled = on; }); }
  function dClick(t) {                          // true when the click was for the decks
    var b;
    if ((b = t.closest('[data-deck]'))) {
      var a = b.getAttribute('data-deck');
      if (a === 'add-no') { D.add = null; D.msg = ''; dPaint(); return true; }
      if (a === 'reload') dLoad();
      else if (a === 'save') dSave();
      else if (D.saving || !D.base) return true;
      else if (a === 'cancel') { D.work = copy(D.base); D.msg = ''; dPaint(); }
      else if (a === 'add') { D.add = ''; D.done = false; dPaint(); $('qtp-newname').focus(); }
      else if (a === 'edit') {
        if (D.edit && dChanged().length) { D.msg = 'Save or cancel the changes first.'; dRail(); return true; }
        D.edit = !D.edit; D.done = false; D.msg = ''; dPaint();
      }
      return true;
    }
    if ((b = t.closest('[data-dact]'))) {
      var act = b.getAttribute('data-dact'), dk = b.getAttribute('data-k'), dw = D.base[dk].draft, di = b.getAttribute('data-i'), src0 = di === null ? dw : dw.past[Number(di)];
      if (act === 'get') window.QuillDecks.down(src0.fid, window.QuillDecks.fileName('inbxify ' + deck(dk).name + ' V' + next(D.base[dk]) + '.0 draft ' + src0.n)).catch(function (e) { D.msg = 'Could not download it. ' + msgOf(e); dRail(); });
      else if (act === 'release') dRelease(dk);
      else if (act === 'drop-yes') dDrop(dk);
      else { D.sure = act === 'drop' ? dk : ''; dPaint(); }
      return true;
    }
    if ((b = t.closest('[data-doffer]'))) { dOffer(b.getAttribute('data-doffer')); return true; }
    if ((b = t.closest('[data-dget],[data-dpast]'))) {
      var gk = b.getAttribute('data-dget') || b.getAttribute('data-dpast'), src = b.hasAttribute('data-dpast') ? D.base[gk].past[Number(b.getAttribute('data-i'))] : D.base[gk];
      dDown(src.fid, 'inbxify ' + deck(gk).name, src.version); return true;
    }
    if ((b = t.closest('[data-dundo]'))) {
      var id = b.getAttribute('data-dundo'), p = id.split('.'), el = S.el.querySelector('[data-din="' + id + '"]');
      D.work[p[0]][p[1]] = D.base[p[0]][p[1]]; if (el) el.value = D.base[p[0]][p[1]]; D.msg = ''; dMarks(); dRail(); return true;
    }
    return false;
  }

  // ── events ───────────────────────────────────────────────
  function onInput(e) {
    if (e.target.id === 'qtp-newname') {
      D.add = e.target.value; var bad0 = nameBad(D.add), pk = S.el.querySelector('.qtp-new .qtp-pick'); e.target.parentNode.classList.toggle('set', !!D.add); pk.classList.toggle('off', bad0); pk.querySelector('input').disabled = bad0; return;
    }
    var did = e.target.getAttribute && e.target.getAttribute('data-din');
    if (did) { var dp = did.split('.'); D.work[dp[0]][dp[1]] = e.target.value; D.msg = ''; dMarks(); dRail(); return; }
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
    if (dClick(t)) return;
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
