// ix-edition-ads-v1.1.0.js
// ============================================================
// INBXIFY — The Allocator · Check ads: the ads of one print issue (was quill-edition-ads, in Quill's Onboarding)
//
// v1.1.0 (30 Dec 2026, Allocator Check Ads S1; Jeff: it happens every month) MOVED TO TA STUDIO. The same two steps. New: the words of the way
//   back come from the page (back), the screen has its own buttons and messages (.qea-*), so it needs none of Quill's styles.
//   NEEDS ix-ad-finder v1.0.2, ix-print-blocks v1.0.0, ix-edition-maker v1.0.1. The history below keeps the old name.
// v1.0.5 (30 Dec 2026, Jeff: the check must be mandatory and "in the user's face") TWO STEPS.
//   1 Check the pages: the whole issue as thumbnails, every found ad outlined. A click opens that page full screen, to add an ad, or to
//     click a green one and draw it again or take it out. "Every ad is boxed" ends the step.
//   2 Check the links: the cards. Closed until step 1 is done, and so is Save. The Worker refuses a save without it too.
//   Asked once per issue; after that the pages still come first, with both steps open. NEEDS ix-content v1.7.16.
//   HARDCODING (provisional): HC-P-PF1-21 the two thumbnail sizes, and 430 px wide thumbnail pictures.
// v1.0.4 (30 Dec 2026, Jeff) Add this ad keeps the pages open: the ad turns green and the next one can be drawn. Close when done.
// v1.0.3 (30 Dec 2026, Jeff: "almost obnoxious") the outline is neon, glows, and carries the business name.
// v1.0.2 (30 Dec 2026, Jeff) Add an ad we missed outlines in green every ad that has a card, so a miss shows at a glance, and opens
//   again on the page it was left on.
// v1.0.1 (30 Dec 2026, Jeff) — IT REMEMBERS. What was settled for an advertiser in another issue (customer, website, linked or not) is
//   used here, and the card says which issue. NEEDS ix-content v1.7.15; without it every issue starts fresh, as before.
//   HARDCODING (provisional): HC-P-PF1-20 how alike two names must be (0.75 of their words; 0.5 when both point to the same customer).
// v1.0.0 (30 Dec 2026, Past Flipbooks S1; mockup approved by Jeff, 30 Dec) — CHECK THE ADS, THEN THEY LINK.
//   Every ad is a card: its picture, the business, the customer, the website it opens, and Link this ad.
//     Check these    a best guess at the customer. Not ticked.
//     Ready to link  matched by name, or not a customer with a website printed on the ad (Jeff, 30 Dec: link those too).
//     No website     nothing to open. Pick a customer or type a website and it moves to Ready.
//     Not ads        taken out by hand. They stay here, so a second search does not bring them back.
//   The picture opens the page with the ad's box; drag to draw it again. "Add an ad we missed" does the same on any page.
//   Nothing is live until Save. A search that was not saved is kept, and the issue then says "Check ads".
//   NEEDS ix-content v1.7.14, ix-ad-finder v1.0.0, ix-edition-maker v1.0.0 (post), ix-save-rail.
//     IxEditionAds.find({ edition, api, token, say }) -> { found, failed }     the search, from the list
//     IxEditionAds.open(host, { edition, api, token, close(savedText) })       the screen
//   HARDCODING (provisional): HC-P-PF1-19 the words here.

(function () {
  'use strict';
  var VERSION = '1.1.0', A = null;
  var TABS = [['check', 'Check these'], ['ready', 'Ready to link'], ['none', 'No website'], ['off', 'Not ads']];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nn(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function bare(u) { return String(u || '').replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, ''); }
  function webOk(u) { return !u || /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#]\S*)?$/i.test(u); }

  // ── the pages of the issue, read once each ───────────────
  function pager(o) {
    var got = {}, urls = [];
    return { page: function (n) {
      if (!got[n]) got[n] = Promise.resolve(o.token()).then(function (t) { if (!t) throw new Error('You are not signed in. Sign in and try again.'); return fetch(o.api + '/editions/' + o.edition.id + '/' + o.edition.rev + '/p/' + n, { ixQuiet: true, credentials: 'omit', headers: { Authorization: 'Bearer ' + t } }); })
        .then(function (r) { if (!r.ok) throw new Error('page ' + n + ' did not load (HTTP ' + r.status + ')'); return r.blob(); })
        .then(function (b) { return new Promise(function (ok, no) { var i = new Image(), u = URL.createObjectURL(b); urls.push(u); i.onload = function () { ok(i); }; i.onerror = function () { no(new Error('page ' + n + ' could not be opened')); }; i.src = u; }); })
        .catch(function (e) { delete got[n]; throw e; });
      return got[n];
    }, end: function () { urls.forEach(URL.revokeObjectURL); got = {}; } };
  }
  function search(o, P) { return window.IxAdFinder.find({ pages: o.edition.pages, page: P.page, say: o.say }); }
  function keep(o, ads) { return window.IxEditionMaker.post(o.api, o.token, '/editions/' + o.edition.id + '/ads/found', { ads: ads }); }
  function find(o) {
    var P = pager(o);
    return search(o, P).then(function (f) { return keep(o, f.ads).then(function () { P.end(); return { found: f.ads.length, failed: f.failed }; }); }, function (e) { P.end(); throw e; });
  }

  // ── one ad as the screen holds it ────────────────────────
  function cust(id) { return A.customers.filter(function (c) { return c.id === id; })[0]; }
  function opens(a) { return a.web || (cust(a.cust) || {}).website || ''; }
  function wordsOf(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(function (w, i, l) { return w.length > 1 && !/^(and|the|llc|inc|of|for|co|corp)$/.test(w) && l.indexOf(w) === i; }); }
  function alike(p, q) { var a = wordsOf(p), b = wordsOf(q), hit = a.filter(function (w) { return b.indexOf(w) > -1; }).length; return a.length && b.length ? hit / Math.max(a.length, b.length) : 0; }
  function recall(name, guess) {   // the newest settled answer whose name is close enough; the closest name wins
    var best = null, top = 0; A.known.forEach(function (k) { if (k.customerId && !cust(k.customerId)) return; var s = alike(name, k.name); if (s >= (guess && k.customerId === guess ? 0.5 : 0.75) && s > top) { top = s; best = k; } }); return best;
  }
  function apply(a, k) { a.cust = k.customerId; a.web = k.website || ((cust(k.customerId) || {}).website ? '' : a.read); a.tab = opens(a) ? 'ready' : 'none'; a.link = !!(k.link && opens(a)); a.why = 'As you set it in ' + k.issue; a.kept = true; }
  function card(x) {
    var a = { page: x.page, box: x.box, name: x.name || '', cust: cust(x.customerId) ? x.customerId : '', web: x.website || '', read: x.website || '', link: x.link, saved: x.saved, why: '' };
    if (x.saved) { a.tab = x.off ? 'off' : x.todo ? 'check' : opens(a) ? 'ready' : 'none'; a.link = !!(a.tab !== 'off' && x.link && opens(a)); if (x.todo) a.why = 'Best guess at the customer. Is it right?'; var r = x.todo && recall(a.name, a.cust); if (r) { a.was = JSON.stringify(state(a)); apply(a, r); return a; } }
    else {
      var m = window.IxAdFinder.match(a.name, A.customers, a.web), c = cust(m.id); a.cust = m.id;
      if (m.how === 'guess') { a.tab = 'check'; a.link = false; a.why = 'Best guess at the customer. Is it right?'; }
      if (c && c.website) a.web = '';
      if (m.how !== 'guess') { a.tab = opens(a) ? 'ready' : 'none'; a.link = !!opens(a); a.why = m.how === 'matched' ? 'Matched by name' : ''; }
      var k = recall(a.name, m.id); if (k && !(m.how === 'matched' && k.customerId !== m.id)) apply(a, k);          // a customer of that very name comes first
    }
    a.was = JSON.stringify(state(a)); return a;
  }
  function state(a) { return [a.page, a.box, a.name, a.cust, a.web, !!a.link, a.tab]; }
  function changed(a) { return a.added || a.was !== JSON.stringify(state(a)); }
  function why(a) {
    if (a.tab === 'off') return 'Left out. It never links';
    if (a.tab === 'check' || a.kept) return a.why; if (!opens(a)) return a.cust ? 'No website on file' : 'No website on the ad';
    return a.why && a.cust ? a.why : a.cust ? (a.web ? 'Your website for this ad' : 'The customer’s website') : a.typed ? 'Your website for this ad' : 'Not a customer. Website printed on the ad';
  }
  function settle(a) { if (a.tab !== 'off') a.tab = opens(a) ? 'ready' : 'none'; a.link = a.tab === 'ready'; a.why = ''; a.kept = false; }
  function inTab(k) { return A.ads.filter(function (a) { return a.tab === k; }); }
  function dirty() { return A.ads.filter(changed).length; }
  function waiting() { return A.ads.some(function (a) { return !a.saved; }); }

  // ── the screen ───────────────────────────────────────────
  function open(host, o) {
    if (A && A.P) A.P.end();
    A = { host: host, o: o, P: pager(o), ads: [], customers: [], known: [], tab: '', err: o.err || '', busy: 'load', cuts: {}, note: '', step: 'pages', checked: false, done: false, fit: true, thumbs: {}, failed: o.failed || [] };
    if (!host.dataset.qea) { host.dataset.qea = '1'; host.classList.add('qea', 'ix-own'); host.addEventListener('click', onClick); host.addEventListener('change', onChange); }
    host.hidden = false; paint(); window.scrollTo(0, 0); return load();
  }
  function load() {
    var me = A; A.busy = 'load'; paint();
    return Promise.resolve(A.o.token()).then(function (t) { return fetch(A.o.api + '/editions/' + A.o.edition.id + '/ads', { ixQuiet: true, credentials: 'omit', cache: 'no-store', headers: { Authorization: 'Bearer ' + t } }); })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || 'ix-content answered HTTP ' + r.status + '.'); return j; }); })
      .then(function (j) { if (A !== me) return; A.customers = j.customers; A.known = j.known || []; A.checked = A.done = !!j.checked; A.cuts = {}; A.ads = j.ads.map(card); order(); first(); }, function (e) { if (A === me) A.err = e.message; })
      .then(function () { if (A === me) { A.busy = ''; paint(); if (!A.err && A.step === 'pages') face(); } });
  }
  function face() { var w = A.host.querySelector('.qea-ask'); if (w) window.scrollTo(0, window.scrollY + w.getBoundingClientRect().top - 4); }   // the whole issue in view
  function order() { A.ads.sort(function (a, b) { return a.page - b.page || a.box.y - b.box.y || a.box.x - b.box.x; }); A.ads.forEach(function (a, i) { a.i = i; }); A.cuts = {}; }
  function first() { A.tab = (TABS.filter(function (t) { return inTab(t[0]).length; })[0] || TABS[0])[0]; }
  function paint() {
    var y = window.scrollY, h = '<button type="button" class="qea-back" data-a="back">\u2039 ' + esc(A.o.back || 'Back') + '</button><div class="qea-hd"><h2>Ads in ' + esc(A.o.edition.name) + '</h2>' +
      (A.busy === 'load' ? '' : '<button type="button" class="ix-ai-btn ix-ai-btn--quiet" data-a="more"' + (A.busy ? ' disabled' : '') + '>' + esc(A.note || (A.ads.length ? 'Look for more ads' : 'Find ads')) + '</button>') + '</div>';
    if (A.err) h += '<div class="qea-bad" role="alert">' + esc(A.err) + '</div>'; if (A.ok) h += '<div class="qea-ok" role="status">' + esc(A.ok) + '</div>';
    if (A.busy === 'load') h += '<div class="qea-wait"><span class="qea-bar"></span>Reading the ads of ' + esc(A.o.edition.name) + '…</div>';
    else h += steps() + (A.step === 'pages' ? wall() : '');
    if (A.busy !== 'load' && A.step === 'links') {
      h += '<div class="qea-tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (A.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + ' (' + inTab(t[0]).length + ')</button>'; }).join('') + '</div>';
      var l = inTab(A.tab); h += l.length ? '<div class="qea-g">' + l.map(html).join('') + '</div>' : '<p class="qea-none">' + (A.ads.length ? 'Nothing here.' : 'No ads yet.') + '</p>';
    }
    A.host.innerHTML = h + '<div class="qea-rail"></div>'; rail(); if (A.busy !== 'load') { if (A.step === 'pages') thumbs(); else pictures(); } if (window.scrollY !== y) window.scrollTo(0, y);
  }
  // ── step 1: the whole issue ─────────────────────────────
  function steps() {
    var p = A.done, m = inTab('check').length;
    return '<div class="qea-steps"><button type="button" data-a="step-pages" class="' + (p ? 'ok' : '') + '" aria-current="' + (A.step === 'pages') + '"><i>' + (p ? '\u2713' : '1') + '</i>Check the pages</button><button type="button" data-a="step-links" aria-current="' + (A.step === 'links') + '"' + (p ? '' : ' disabled') + '><i>2</i>Check the links' + (m ? ' (' + m + ' to check)' : '') + '</button></div>';
  }
  function onPage(n) { return A.ads.filter(function (a) { return a.page === n && a.tab !== 'off'; }); }
  function wall() {
    var h = '<div class="qea-ask"><p>Step 1 of 2. <b>Is there an ad with no green box?</b> Click that page to add it.</p><button type="button" class="qea-btn qea-q" data-a="size">' + (A.fit ? 'Larger pages' : 'Whole issue on one screen') + '</button></div><div class="qea-wall' + (A.fit ? ' fit' : '') + '">';
    for (var n = 1; n <= A.o.edition.pages; n++) { var l = onPage(n), bad = A.failed.indexOf(n) > -1;
      h += '<button type="button" class="qea-tp' + (bad ? ' bad' : '') + '" data-a="page" data-n="' + n + '" aria-label="Open page ' + n + '"><span class="qea-tw"><img alt="">' + l.map(function (a) { return '<s style="left:' + a.box.x * 100 + '%;top:' + a.box.y * 100 + '%;width:' + a.box.w * 100 + '%;height:' + a.box.h * 100 + '%"></s>'; }).join('') + '</span><span class="qea-tl"><b>' + n + '</b>' + (bad ? 'Not read' : l.length ? nn(l.length, 'ad', 'ads') : 'No ads') + '</span></button>'; }
    return h + '</div>';
  }
  function thumbs() {
    var me = A, W = A.host.querySelector('.qea-wall'), els = [].slice.call(W.querySelectorAll('.qea-tp')), next = 0;
    if (A.fit) fit(W, els.length);
    var set = function (el, u) { var i = el.querySelector('img'); i.src = u.src; el.querySelector('.qea-tw').style.aspectRatio = u.r; };
    els.forEach(function (el) { var u = A.thumbs[el.dataset.n]; if (u) set(el, u); });
    var lane = function () {
      if (A !== me || !W.isConnected || next >= els.length) return; var el = els[next++], n = +el.dataset.n; if (me.thumbs[n]) return lane();
      return me.P.page(n).then(function (p) { var r = p.naturalWidth / p.naturalHeight; me.thumbs[n] = { src: window.IxAdFinder.cut(p, { x: 0, y: 0, w: 1, h: 1 }, r < 1 ? 430 / r : 430), r: r }; if (el.isConnected) set(el, me.thumbs[n]); }, function () { el.querySelector('img').alt = 'Did not load'; }).then(lane);
    };
    for (var i = 0; i < 4; i++) lane();
  }
  function fit(W, n) {   // as many columns as it takes for every page to be in view at once
    var w = W.clientWidth, h = window.innerHeight - 70 - 44, gap = 8, best = 1; for (var c = 1; c <= n; c++) { best = c; var t = (w - gap * (c - 1)) / c; if (Math.ceil(n / c) * (t * 1.3 + 20 + gap) <= h) break; } W.style.gridTemplateColumns = 'repeat(' + best + ',minmax(0,1fr))';
  }
  function html(a) {
    var c = changed(a), dis = A.busy ? ' disabled' : '';
    return '<article class="qea-c' + (c ? ' chg' : '') + '" data-i="' + a.i + '"><button type="button" class="qea-st" data-a="view" aria-label="See ' + esc(a.name || 'this ad') + ' on its page"><img alt=""></button><div class="qea-b">' +
      '<div class="qea-t"><b title="' + esc(a.name) + '">' + esc(a.name || 'No name read') + '</b><span>Page ' + a.page + '</span></div>' +
      '<label>Customer <select data-f="cust"' + dis + '><option value="">None</option>' + A.customers.map(function (x) { return '<option value="' + x.id + '"' + (x.id === a.cust ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></label>' +
      '<label>Opens <input type="text" maxlength="300" data-f="web" value="' + esc(bare(opens(a))) + '" placeholder="Type a website"' + (a.bad ? ' class="bad"' : '') + dis + '></label>' +
      '<div class="qea-w"><span' + (a.bad || a.tab === 'check' ? ' class="no"' : '') + '>' + esc(a.bad ? 'That is not a website' : why(a)) + '</span>' + (changed(a) ? '<button type="button" data-a="undo">Cancel</button>' : '') + '</div>' +
      '<div class="qea-f"><label><input type="checkbox" data-f="link"' + (a.link ? ' checked' : '') + (opens(a) && a.tab !== 'off' && !A.busy ? '' : ' disabled') + '> Link this ad</label><button type="button" data-a="off"' + dis + '>' + (a.tab === 'off' ? 'It is an ad' : 'Not an ad') + '</button></div></div></article>';
  }
  function pictures() {   // each card's own ad, cut from its page
    var me = A; A.host.querySelectorAll('.qea-c').forEach(function (el) {
      var a = A.ads[+el.dataset.i], im = el.querySelector('img'), k = a.page + JSON.stringify(a.box); if (A.cuts[k]) { im.src = A.cuts[k]; return; }
      A.P.page(a.page).then(function (p) { if (A !== me) return; im.src = A.cuts[k] = window.IxAdFinder.cut(p, a.box, 560); }, function (e) { im.alt = (e && e.message) || 'The page did not load'; });
    });
  }
  function rail() {
    var r = A.host.querySelector('.qea-rail'), n = dirty(), w = waiting() || (A.done && !A.checked); if (A.busy === 'load' || A.busy === 'find' || !window.IxSaveRail || (A.done && !(n || w))) { r.innerHTML = ''; return; }
    if (!A.done) { r.innerHTML = window.IxSaveRail.html({ key: 'qea', attr: 'data-a', note: '<b>Look at all ' + A.o.edition.pages + ' pages. Nothing links until you do.</b>', cancel: { label: n ? 'Cancel changes' : 'Not now', act: 'cancel' }, save: { label: 'Every ad is boxed', act: 'done' } }); return; }
    var L = A.ads.filter(function (a) { return a.link; }).length, m = inTab('check').length;
    r.innerHTML = window.IxSaveRail.html({ key: 'qea', attr: 'data-a', note: '<b>' + nn(L, 'ad links', 'ads link') + ' when you save.' + (m ? ' ' + m + ' still to check.' : '') + '</b>', cancel: { label: n ? 'Cancel changes' : 'Cancel', act: 'cancel' }, save: { label: A.busy === 'save' ? 'Saving…' : 'Save', act: 'save', disabled: !!A.busy } });
  }

  // ── what the buttons do ──────────────────────────────────
  function at(el) { var c = el.closest('.qea-c'); return c && A.ads[+c.dataset.i]; }
  function leave(t) { var o = A.o; A.P.end(); A.host.innerHTML = ''; A.host.hidden = true; A = null; o.close(t || ''); }
  function onClick(ev) {
    var t = ev.target.closest('[data-tab]'); if (t) { A.tab = t.dataset.tab; paint(); return; }
    var b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; var k = b.dataset.a, a = at(b);
    if (k === 'back') { if (A.busy === 'save' || A.busy === 'find') return; if (dirty()) { A.err = 'Save or cancel your changes first.'; paint(); window.scrollTo(0, 0); return; } leave(); }
    else if (k === 'view') box(a); else if (A.busy) return;
    else if (k === 'undo') { if (a.added) A.ads.splice(a.i, 1); else { var s = JSON.parse(a.was); a.page = s[0]; a.box = s[1]; a.name = s[2]; a.cust = s[3]; a.web = s[4]; a.link = s[5]; a.tab = s[6]; a.bad = a.typed = a.kept = false; if (a.tab === 'check') a.why = 'Best guess at the customer. Is it right?'; } order(); paint(); }
    else if (k === 'off') { if (a.tab === 'off') { a.tab = ''; settle(a); } else { a.tab = 'off'; a.link = false; } paint(); }
    else if (k === 'step-pages' || k === 'step-links') { A.step = k.slice(5); paint(); }
    else if (k === 'done') { A.done = true; A.step = 'links'; A.failed = []; A.err = A.ok = ''; first(); paint(); window.scrollTo(0, 0); }
    else if (k === 'size') { A.fit = !A.fit; paint(); if (A.fit) face(); }
    else if (k === 'page') box(null, +b.dataset.n); else if (k === 'more') more(); else if (k === 'save') save();
    else if (k === 'cancel') { if (dirty()) { A.err = ''; load(); } else leave(); }
  }
  function onChange(ev) {
    var t = ev.target, a = at(t), f = t.dataset.f; if (!a || !f) return; A.err = A.ok = '';
    if (f === 'cust') { a.cust = t.value; a.bad = a.typed = false; a.web = (cust(a.cust) || {}).website ? '' : a.read; settle(a); }   // no customer: back to the website printed on the ad
    else if (f === 'web') { var v = t.value.trim(), c = cust(a.cust); a.bad = !webOk(v); if (!a.bad) { a.typed = true; a.web = c && bare(c.website) === bare(v) ? '' : v; settle(a); } }
    else if (f === 'link') { a.link = t.checked; if (a.link && a.tab === 'check') { a.tab = 'ready'; a.why = ''; } }
    paint();
  }
  function more() {   // on the screen: only what is not here yet is added
    var me = A; A.busy = 'find'; A.err = A.ok = ''; A.note = 'Reading page 1 of ' + A.o.edition.pages; paint();
    search({ edition: A.o.edition, say: function (d, n) { if (A !== me) return; A.note = d < n ? 'Reading page ' + (d + 1) + ' of ' + n : 'Matching the ads'; var b = A.host.querySelector('[data-a="more"]'); if (b) b.textContent = A.note; } }, A.P).then(function (f) {
      if (A !== me) return; var fresh = f.ads.filter(function (x) { return !A.ads.some(function (a) { return a.page === x.page && window.IxAdFinder.over(a.box, x.box) > 0.3; }); });
      fresh.forEach(function (x) { A.ads.push(card({ page: x.page, box: x.box, name: x.name, website: x.website, saved: false })); }); order(); if (fresh.length) first();
      A.ok = fresh.length ? nn(fresh.length, 'more ad', 'more ads') + ' found.' : 'No more ads found.'; A.failed = f.failed; if (f.failed.length) A.err = 'Page' + (f.failed.length > 1 ? 's ' : ' ') + f.failed.join(', ') + ' could not be read. Look for more ads tries again.';
      if (fresh.length) return keep(A.o, A.ads.filter(function (a) { return !a.saved && !a.added; }).map(function (a) { return { page: a.page, box: a.box, name: a.name, website: a.read }; })).catch(function () {});
    }).catch(function (e) { if (A === me) A.err = e.message; }).then(function () { if (A === me) { A.busy = ''; A.note = ''; paint(); } });
  }
  function save() {
    var me = A, bad = A.ads.filter(function (a) { return a.bad; })[0]; if (bad) { A.tab = bad.tab; A.err = 'One website is not right. Nothing was saved.'; paint(); return; }
    A.busy = 'save'; A.err = A.ok = ''; paint();
    window.IxEditionMaker.post(A.o.api, A.o.token, '/editions/' + A.o.edition.id + '/ads/save', { ads: A.ads.map(function (a) { return { page: a.page, box: a.box, name: a.name, customerId: a.cust, website: a.web, link: a.link, off: a.tab === 'off', todo: a.tab === 'check' }; }), checked: A.done })
      .then(function (j) { if (A !== me) return; var n = j.linked, t = A.o.edition.name; try { if (window.IxCelebrate) window.IxCelebrate.play({ title: nn(n, 'ad links', 'ads link'), sub: t + ', saved' }); } catch (e) {} leave(t + ': ' + nn(n, 'ad opens its website.', 'ads open their websites.')); }, function (e) { if (A === me) { A.busy = ''; A.err = e.message; paint(); window.scrollTo(0, 0); } });
  }

  // ── the page with the ad's box ───────────────────────────
  function box(a, at0) {
    var me = A, sel = null, n = a ? a.page : at0 || 1, b = a ? Object.assign({}, a.box) : null, from = null, back = document.activeElement, d = document.createElement('div'); d.className = 'qea-ov ix-own';
    d.innerHTML = '<div class="qea-box" role="dialog" aria-modal="true" aria-labelledby="qea-ot"><header><b id="qea-ot">' + esc(a ? (a.name || 'This ad') + ', page ' + n : A.o.edition.name) + '</b>' +
      (a ? '' : '<button type="button" class="qea-btn qea-q" data-s="-1">Previous</button><span class="qea-pn"></span><button type="button" class="qea-btn qea-q" data-s="1">Next</button>') + '<button type="button" class="qea-btn qea-q" data-s="x">' + (a ? 'Close' : 'All pages') + '</button></header>' +
      '<div class="qea-pw"><div class="qea-pg"><img alt="The page" draggable="false"><i hidden></i></div></div><footer>' + (a ? '<span>Drag on the page to draw the box again.</span>' : '<label>Business <input type="text" maxlength="120" id="qea-nm"></label><span id="qea-say" role="status"></span><button type="button" class="qea-btn qea-q" data-s="off" hidden>Not an ad</button>') + '<button type="button" class="qea-btn" data-s="use">' + (a ? 'Use this box' : 'Add this ad') + '</button></footer></div>';
    document.body.append(d); var pg = d.querySelector('.qea-pg'), im = pg.querySelector('img'), mk = pg.querySelector('i'), use = d.querySelector('[data-s="use"]');
    var show = function () { mk.hidden = !b; if (b) { mk.style.left = b.x * 100 + '%'; mk.style.top = b.y * 100 + '%'; mk.style.width = b.w * 100 + '%'; mk.style.height = b.h * 100 + '%'; } use.disabled = !b || b.w < 0.03 || b.h < 0.02; };
    var had = function () { pg.querySelectorAll('.qea-had').forEach(function (x) { x.remove(); }); if (a) return;
      me.ads.filter(function (q) { return q.page === n && q.tab !== 'off' && q !== sel; }).forEach(function (q) { var e = document.createElement('s'); e.className = 'qea-had'; e.innerHTML = '<b>\u2713 ' + esc(q.name || 'Found') + '</b>'; e.style.cssText = 'left:' + q.box.x * 100 + '%;top:' + q.box.y * 100 + '%;width:' + q.box.w * 100 + '%;height:' + q.box.h * 100 + '%'; pg.insertBefore(e, mk); }); };
    var tell = function (t) { var s = d.querySelector('#qea-say'); if (s) s.textContent = t; };
    var SAY = 'Missed one? Drag round it. Wrong box? Click it.', pick = function (q) {   // a click on a green ad: change it or take it out
      sel = q || null; b = q ? Object.assign({}, q.box) : null; d.querySelector('#qea-nm').value = q ? q.name : ''; d.querySelector('[data-s="off"]').hidden = !q; use.textContent = q ? 'Change this ad' : 'Add this ad'; had(); show(); tell(q ? 'Drag to draw it again.' : SAY); };
    var turn = function () { if (a) had(); else pick(null); var pn = d.querySelector('.qea-pn'), k = n; if (pn) pn.textContent = 'Page ' + n + ' of ' + me.o.edition.pages; im.removeAttribute('src'); me.P.page(n).then(function (p) { if (k === n) im.src = p.src; }, function (e) { im.alt = e.message; }); show(); };
    var pt = function (e) { var r = pg.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
    var shut = function () { document.removeEventListener('keydown', keys); d.remove(); if (back && back.focus) back.focus({ preventScroll: true }); };
    var keys = function (e) { if (e.key === 'Escape') shut(); else if (e.key === 'Enter' && e.target.id === 'qea-nm') { e.preventDefault(); use.click(); } else if (e.key === 'Tab') { var f = [].slice.call(d.querySelectorAll('button:not(:disabled),input')), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
    pg.addEventListener('pointerdown', function (e) { e.preventDefault(); from = pt(e); if (!sel && !a) b = null; pg.setPointerCapture(e.pointerId); });
    pg.addEventListener('pointermove', function (e) { if (!from) return; var p = pt(e); b = { x: Math.min(from[0], p[0]), y: Math.min(from[1], p[1]), w: Math.abs(p[0] - from[0]), h: Math.abs(p[1] - from[1]) }; show(); });
    pg.addEventListener('pointerup', function () { var f0 = from; from = null; if (!f0) return; if (!b || b.w < 0.03 || b.h < 0.02) { if (a) { b = Object.assign({}, a.box); show(); return; }
      pick(me.ads.filter(function (q) { return q.page === n && q.tab !== 'off' && f0[0] >= q.box.x && f0[0] <= q.box.x + q.box.w && f0[1] >= q.box.y && f0[1] <= q.box.y + q.box.h; }).sort(function (p, q) { return p.box.w * p.box.h - q.box.w * q.box.h; })[0]); } else if (b && !a) d.querySelector('#qea-nm').focus({ preventScroll: true }); });
    d.addEventListener('click', function (e) {
      if (e.target === d) { shut(); return; } var s = e.target.closest('[data-s]'); if (!s || s.disabled) return; s = s.dataset.s;
      if (s === 'x') shut(); else if (s === 'off') { if (sel && !me.busy) { if (sel.added) me.ads.splice(me.ads.indexOf(sel), 1); else { sel.tab = 'off'; sel.link = false; } order(); paint(); pick(null); tell('Taken out.'); } } else if (s === 'use') { if (A !== me || A.busy) { shut(); return; }
        if (a) a.box = b; else { var nm = d.querySelector('#qea-nm').value.trim(); if (!nm) { tell('Type the business name first.'); d.querySelector('#qea-nm').focus(); return; } if (sel) { sel.box = b; sel.name = nm; order(); paint(); pick(null); tell('Changed.'); return; }
          var c = card({ page: n, box: b, name: nm, saved: false }); c.added = true; A.ads.push(c); A.tab = c.tab;
          order(); paint(); pick(null); tell('Added. Draw the next, or go to All pages.'); return; }   // v1.0.4: stays open
        order(); paint(); shut(); }
      else { n = Math.min(me.o.edition.pages, Math.max(1, n + Number(s))); turn(); }
    });
    document.addEventListener('keydown', keys); turn(); d.querySelector('button').focus();
  }
  window.IxEditionAds = { version: VERSION, file: 'ix-edition-ads-v1.1.0.js', find: find, open: open, busy: function () { return !!A && (A.busy === 'find' || A.busy === 'save' || dirty() > 0); } };
})();
