/* ta-create-listings-v1.0.13.js
   ============================================================
   ta-create-listings-v1.0.13.js
   INBXIFY TA Studio — CREATE LISTINGS FROM PRINT (RE build step C)

   v1.0.13 (3 Dec 2026, ASF Rethink C2 · Drafts tab) — A DRAFT OPENS HERE.
     Ruled (Jeff, 3 Dec): Finish on a listing draft (the Drafts tab, ix-drafts v1.0.0) opens this panel, filled in
     from the draft, not the listing form.
       · openDraft({ draft, onFinished }): opens the panel on the draft's print page (data.pdfUrl, data.pdfPage) with
         one card made from the draft's parse (data.x) exactly as a read would make it. The address match runs as
         usual. After Create, the fresh read decides (TOAST-TRUTH): a card confirmed in Webflow calls
         onFinished({ draftId, itemId }), and the caller deletes the draft. A card that is not confirmed leaves it.
     Nothing else changes. HARDCODING: none new.

   v1.0.12 (3 Dec 2026, ASF Rethink C1b · The drafting job) — THE MATCH CAN RUN WITHOUT THE PANEL.
     The drafting job (ix-draft-job v1.1.0) handles the listings Intake Review found, after Finish, with this
     file's own rules (the street address match, this title's listing first; R3 never blanks a field). Two
     functions are now public; the panel does not change:
       · plan({ items, issueName, existing }): items are the parse Worker's listings (each with pdfPage), existing
         is the asset list's answer (/list?type=realestate). Returns one verdict per item: act (upd: this title
         already has the address; new; skip for a second copy), the problems the panel would show, the match,
         the Scenario 104 fields a new listing would get (create), and for an update the Scenario G body (null
         when it is already up to date). L is lent and put back at once.
       · send(body): posts a body plan() made to Scenario G (TA_CONFIG.makeStudio).
     createOne and updateOne now build their payloads through newFields / updBody, unchanged in content.
     The town lookup (/geocode) is not run by plan(): a listing printed with no town goes to Jeff. HARDCODING: none new.

   v1.0.11 (23 Nov 2026, Image Links S3) — A LISTING'S PHOTO IS img-main.
     REAL ESTATE has one picture field, img-main (raw Uploadcare link),
     backfilled 23 Nov. The match card's old photo and the after-save
     photo check read img-main; property-image-link is no longer read.
     The photo sent to Make was already clean (host + file id). Make 104
     and G write img-main. Nothing else changed.

   v1.0.10 (1 Nov 2026, Allocator RE Events · 7) — MAKE'S ANSWERS IN
     PLAIN WORDS. Before, a title with no Data Store 83122 row got "did
     not confirm (Accepted)" on every card, and a busy scenario looked
     the same.
       · "Accepted" from Make: the card says Make queued the request
         instead of running it (busy or switched off), and the run stops.
         Nothing is resent: Make still runs the queued copy later.
       · A refusal from Scenario 104 v3.5 or G v9.6 ({ ok: false, error })
         shows the scenario's own sentence ("This title is not registered
         in Data Store 83122 …"), and the run stops.
       · Items not sent after a stop say so on their cards.
       · Errors name the scenario (104 or G), never a bare "HTTP 400".

   v1.0.9 (1 Nov 2026) — EVERY BOX SHOWS THE RESULT. Jeff's ruling: a
     card must not show some fields filled and others blank depending on
     what print happened to say. Every box now shows the value that field
     will have after Save (same rule as ta-create-events v1.0.9):
       · New home: what print gave; an empty box is truly empty.
       · Home already in Webflow: price, phase and phase note show print's
         value where print gives one, otherwise Webflow's. Beds, baths,
         sq ft and MLS show Webflow's value, or print's where Webflow has
         none (the update only fills empty ones).
       · A box print will change shows the new value with "was …" under
         it. The "Now in Webflow: …" line is gone; the boxes say it.
       · Typing in a box is an edit (gold, with cancel) as before.

   v1.0.8 (1 Nov 2026, Allocator RE Events · 6) — A HOME WITH NO TOWN
     FINDS ITS TOWN. Jeff's ruling, replacing spec R2 ("a listing with no
     city or state always goes to Jeff"): it resolves itself.
       · A card whose address has no town (nothing after the street) asks
         ix-asset-list v1.1.0 /geocode, which tries the street in each of
         the title's send ZIP codes through the US Census address lookup.
       · Exactly one match: the town and state are added to the address
         ("28 Schmidt Circle, Watchung, NJ") and the card says "Town
         found by address lookup". No question.
       · Several matches: the card shows one button per town; one click
         fills it in (gold, with cancel). No match, or the lookup failed:
         the card says so and asks for the town typed into Address.
       · Until its town is known, a card cannot be created; the button
         counts it as needing a fix. Typing a town into Address clears it.
       · MLS matching stays deferred (Jeff, 1 Nov).

   v1.0.7 (1 Nov 2026, Test 4) — HOMES IN ADS. A READ ALWAYS ANSWERS.
     Test 4: reading page 16, a Compass agent ad with three homes, came
     back with nothing and said nothing. v1.0.6 read the whole page with
     kind "re", which takes only an editorial listing and skips every ad
     by design. Two fixes:
       · Reads use kind "re-page" (ix-print-parse v1.2.2): every home
         with a street address anywhere on the page, editorial or ad,
         with the ad's agent and brokerage.
       · Every read answers in the card list: "Claude found no homes
         with a street address on page 16." A message only the console
         could see is not an answer.

   v1.0.6 (1 Nov 2026, Allocator RE Events · 6) — SAME AS CREATE EVENTS
     v1.0.4 (one rule, Jeff's option A).
       · No source dropdown. The page arrows choose the page; the button
         reads "Read page 5". The whole page shown is read for homes
         (kind re), whatever is printed on it.
       · Opens on the RE page when the issue has one typed, or on the
         row the Allocator link was clicked from; otherwise page 1.
       · While reading: the page and the cards blur under a spinner,
         "Claude is reading page 5…", with a running seconds count; the
         arrows and buttons are greyed out.
       · Reading a page again replaces that page's unfinished cards.

   v1.0.5 (1 Nov 2026, Allocator RE Events · 6) — ANY PAGE, ONE RULE
     WITH CREATE EVENTS. Jeff's ruling (option A): the Allocator's
     "Create listings" and "Create events" show side by side on any
     issue with a stored PDF and work the same way.
       · Read listings reads the page shown on the left, not the row's
         stored page. A card records the page it was read from.
       · New source "Any page · reads the page shown" (from
         ta-cadence-board v0.7.34), read as a whole RE page. Choosing it
         keeps the page that is shown. With no row chosen the window
         opens on the first RE page, else on Any page at page 1.
       · A row placed only by its printed page (no stored PDF page)
         says so above the page, as Create events does.
       · Sources grouped: RE pages, Ads, Any page.

   v1.0.4 (1 Nov 2026, Allocator RE Events · 6) — PRINT ISSUE SOURCE, ⓘ.
     Spec v1.14 Section 9a item 1: write print-issue-source on RE in the
     same bump as Create events.
       · A new listing is created with this print issue as its
         print-issue-source (Scenario 104 v3.4 maps it).
       · An update adds this print issue as the FIRST line of
         print-issue-source when it is not already listed (Scenario G
         v9.5 maps it). The card's Update line says "print issue".
         The asset list cuts plain text at 400 characters; a cut value
         is left alone and never written back.
       · The check after the writes now confirms the print issue too.
       · The ⓘ badge in the head (system-wide standard), same treatment
         as every other surface.
     FOUND while building: Scenario G v9.4's RE route did NOT write
     listing-phase or hide-price (both left on "Empty" in module 401),
     so a phase change from this module, or from the ASF, never landed
     and the check reported "does not show the phase". G v9.5 maps both
     and keeps the stored value when a save does not send one.
     Needs Scenario 104 v3.4 and Scenario G v9.5.

   v1.0.3 (26 Oct 2026, November Build) — SHARPER PHOTOS, PHASE TAG TICK.
     Jeff ruled (26 Oct): On the Market cards carry a phase tag on the
     photo's corner (option A). The crop is the operator's to make; a
     print banner may stay in it, and then the tag is switched off.
       · "Show phase tag" tick under each card's photo. On for a new
         listing; for an existing one it shows what the record holds.
         Untick when the crop keeps the print's SOLD / UNDER CONTRACT
         banner, so the phase is not shown twice. Stored in Webflow as
         the Switch `hide-phase-tag` (inverted, so every listing made
         before the field existed shows the tag with no backfill).
         Gold border when changed; the card's cancel restores it.
       · Photos are cut from a 3600 px render (was 2400), which reaches
         the detail the PDF's own photo holds.
       · A light unsharp mask is applied in the browser before upload,
         so the stored file itself is sharper. Not an Uploadcare URL
         transform: the asset form strips transforms from listing photos.
     Needs Scenario 104 v3.1 and Scenario G v9.2 (they write the field).
     HARDCODING (provisional)
       HC-P-CL1-1  crop render width 2400 → 3600 px.
       HC-P-CL1-5  unsharp mask: 3×3 [1 2 1] blur, amount 0.5,
                   threshold 3 (levels); JPEG quality 0.92.

   v1.0.2 (26 Oct 2026, November Build) — GUIDED PHOTO PASS.
     Jeff, first real run: nothing showed which card a box would fill,
     and drawing one photo after another needed better guidance.
       · "Draw photos · N left" in the page bar (top, always in view)
         starts a pass through every ticked card with no photo, in order.
         After each box the next card is chosen by itself.
       · The card being filled turns salmon with a "Drawing this photo"
         tag and scrolls into view; the bar above the page says
         "Photo 2 of 6 · drag a box around <address>", with Skip this
         one and Stop.
       · A card's own Draw its photo / Draw again does just that card.
       · Escape stops the pass.
     HARDCODING (provisional)
       HC-P-CL1-4  salmon #FDE3DA fill, #E07A5F border for the active card.

   v1.0.1 (25 Oct 2026, November Build) — READS SCENARIO G v9's ANSWER.
     · An update now reports Webflow refusing to publish, from G v9's
       published / publishError (G v8 never published RE edits at all).
     · An empty phase note is never sent: Make drops empty values, so it
       could not clear the old note and the check then failed. A phase
       change keeps the old note; edit it on the card if it is stale.

   v1.0.0 (25 Oct 2026, November Build)
     WHY. Intake Review lets the operator tick the homes it finds, but
     nothing ever turned a tick into an RE record: step C was never
     built, and the ticks lived only in the review draft, which is
     deleted when the items go to the Allocator. November's six listings
     were lost that way. Jeff ruled (25 Oct): build it now; each
     listing's photo comes from a box drawn on the print page; a listing
     whose address already exists UPDATES that record.

     WHAT IT DOES
       · Opened from the Allocator: "Create listings" in the board head
         (every RE page and print ad of the issue as a source), or the
         "Listings" link on an RE page row (that row preselected).
       · Read listings: the source page is rendered and sent to the
         ix-print-parse Worker /extract — kind "re" for an RE page,
         "re-in-block" for one named ad — exactly as Intake Review reads
         them. Listing Phase words come from the asset list Worker.
       · Each home is a card: tick, address, price, phase, phase note,
         beds, baths, sq ft, MLS. Anything edited gets the gold border
         and the card's cancel link puts it back.
       · Duplicate check: every address is matched against this title's
         RE records (street part, case, punctuation and suffixes
         normalised: Avenue = Ave). A match UPDATES that record: price,
         phase, phase note and hide-price when they differ, beds / baths
         / sq ft / MLS / brokerage only where the record has none, and
         the photo when one is drawn. A second copy of the same address
         in this batch is unticked.
       · Photo: "Draw its photo" puts the page in select mode; drag a box
         around the home. The crop is cut from a 2400 px render, uploaded
         to Uploadcare, and becomes property-image-link.
       · Create: one listing at a time. New → Scenario 104 createAsset
         (realestate), whose v3 reply says if Webflow refused to publish.
         Existing → Scenario G updateAsset (realestate). Then the asset
         list is read again (fresh) and every listing is checked against
         what Webflow holds. Green only from that read (TOAST-TRUTH).

     NOT DONE (stated, not hidden)
       · No MEDIA row is made for the crop; the listing holds the photo
         by URL (property-image-link), which is what the newsletter
         renders. hero-image-media-item stays empty.
       · The agent (listing-agent-customer) is not set: the print names
         an agent, but matching names to CUSTOMERS is not built.
       · A listing found under ANOTHER title of the publisher is created
         new for this title, with a note; cross-title merging waits for
         the publisher-wide RE ruling.

     NEEDS on the page: TA_CONFIG.printParseWorker, assetListUrl,
     makeCreateAssets (Scenario 104 v3), makeStudio (Scenario G),
     uploadcarePublicKey, taItemId, titleSlug; window.IxPdfPager.

     HARDCODING (provisional)
       HC-P-CL1-1  render widths: 1100 display, 1400 read (matches the
                   parser), 2400 photo crop; minimum box 40 px.
       HC-P-CL1-2  hide price when the phase is "Sold" (copy of
                   ta-print-review HIDE_PRICE_PHASES).
       HC-P-CL1-3  street-suffix table for the address match.
   ============================================================ */
(function () {
  'use strict';
  var VERSION = '1.0.13';
  var FILE = 'ta-create-listings-v' + VERSION + '.js';
  var CUT_AT = 400;   // v1.0.4 — the asset list cuts plain text at 400 characters
  var TAG = '[ta-create-listings v' + VERSION + ']';
  var SHOW_W = 1100, READ_W = 1400, CROP_W = 3600, MIN_BOX = 40;   // HC-P-CL1-1
  var HIDE_PRICE = ['sold'];                                         // HC-P-CL1-2
  var SUFFIX = { avenue: 'ave', av: 'ave', street: 'st', road: 'rd', drive: 'dr', lane: 'ln', court: 'ct',
    place: 'pl', terrace: 'ter', boulevard: 'blvd', circle: 'cir', parkway: 'pkwy', highway: 'hwy',
    trail: 'trl', way: 'way', north: 'n', south: 's', east: 'e', west: 'w' };        // HC-P-CL1-3
  var EXTRACT_TIMEOUT_MS = 4 * 60 * 1000;
  var SHARP_AMT = 0.5, SHARP_TH = 3;                                 // HC-P-CL1-5

  var L = null;   // state while open

  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(msg, kind) {
    if (window.InbxASF && window.InbxASF._internal && typeof window.InbxASF._internal.toast === 'function') {
      try { window.InbxASF._internal.toast(msg, kind === 'err' ? 'error' : kind || 'info'); return; } catch (e) {}
    }
    console[kind === 'err' ? 'warn' : 'log'](TAG, msg);
  }
  function cleanPrice(v) { var s = String(v == null ? '' : v).replace(/[^0-9.]/g, ''); return s; }
  function money(v) { var n = Number(cleanPrice(v)); return !cleanPrice(v) || isNaN(n) ? '' : '$' + n.toLocaleString('en-US'); }
  function normAddr(a) {
    var street = String(a || '').split(',')[0].toLowerCase().replace(/[.#']/g, '').replace(/[^a-z0-9 ]/g, ' ');
    return street.split(/\s+/).filter(Boolean).map(function (w) { return SUFFIX[w] || w; }).join(' ');
  }
  function issueYear(name) { var m = String(name || '').match(/(19|20)\d\d/); return m ? m[0] : String(new Date().getFullYear()); }
  // v1.0.4 — this print issue on the first line of print-issue-source,
  // only when not already listed; a value the asset list cut is left alone.
  function issueLine(issue, ps) {
    issue = String(issue || '').trim(); ps = String(ps || '');
    if (!issue) return { f: null };
    if (ps.split(/\r?\n/).map(function (x) { return x.trim(); }).indexOf(issue) !== -1) return { f: null };
    if (ps.length >= CUT_AT && ps.slice(-1) === '\u2026') return { f: null, cut: true };
    return { f: issue + (ps.trim() ? '\n' + ps : '') };
  }

  /* ── existing RE records and phase words ──────────────────── */
  function loadExisting(fresh) {
    var base = String(cfg().assetListUrl || '').replace(/\/+$/, '');
    if (!base) return Promise.reject(new Error('TA_CONFIG.assetListUrl is not set'));
    return fetch(base + '/list?type=realestate&title=' + encodeURIComponent(cfg().taItemId || '') + (fresh ? '&fresh=1' : ''))
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {}
        if (!r.ok || !j || j.error) throw new Error((j && j.error) || ('the asset list answered HTTP ' + r.status));
        return j; }); });
  }
  function phaseMap() { return (L.ex.options && L.ex.options['listing-phase']) || {}; }
  function phaseIdFor(label) {
    var m = phaseMap(), want = String(label || '').trim().toLowerCase();
    for (var k in m) if (String(m[k]).trim().toLowerCase() === want) return k;
    return '';
  }
  function phaseLabel(id) { return phaseMap()[id] || ''; }
  function hides(id) { return HIDE_PRICE.indexOf(String(phaseLabel(id)).trim().toLowerCase()) !== -1; }

  function matchFor(addr) {
    var key = normAddr(addr); if (!key) return null;
    var ta = cfg().taItemId, items = L.ex.items || [], other = null;
    for (var i = 0; i < items.length; i++) {
      var fd = items[i].fieldData || {};
      if (normAddr(fd.name) !== key) continue;
      var titles = [].concat(fd.titles || []);
      if (titles.indexOf(ta) !== -1) return { id: items[i].id, fd: fd, mine: true };
      other = other || { id: items[i].id, fd: fd, mine: false, titles: titles };
    }
    return other;
  }
  function titleName(id) {
    var t = (L.ex.titles || []).filter(function (x) { return x.id === id; })[0];
    return t ? t.name : 'another title';
  }

  /* ── open / close ────────────────────────────────────────── */
  function open(opts) {
    if (L) close(true);
    opts = opts || {};
    var rows = (opts.rows || []).filter(function (r) { return r && r.pdfUrl && r.pdfPage; });
    if (!rows.length) { toast('This issue has no stored PDF to read.', 'err'); return false; }
    if (!window.IxPdfPager || typeof window.IxPdfPager.render !== 'function') { toast('The PDF viewer (ix-pdf-pager) is not loaded on this page.', 'err'); return false; }
    var rank = function (r) { return r.type === 're-page' ? 0 : r.type === 'page' ? 2 : 1; };   // v1.0.5
    rows.sort(function (a, b) { return rank(a) - rank(b) || (a.pdfPage || 0) - (b.pdfPage || 0); });
    var start = -1;
    rows.forEach(function (r, i) { if (opts.startId && r.id === opts.startId) start = i; });
    if (start < 0) rows.forEach(function (r, i) { if (start < 0 && r.type === 're-page') start = i; });
    if (start < 0) rows.forEach(function (r, i) { if (start < 0 && r.type === 'page') start = i; });
    if (start < 0) start = 0;
    L = { rows: rows, src: start, page: rows[start].type === 'page' ? 1 : (rows[start].pdfPage || 1), img: {}, hi: {}, cards: [], seq: 0,
          ex: { loading: true, items: [], options: {}, titles: [], err: '' },
          reading: false, readErr: '', select: null, write: null, onDone: opts.onDone || null, onDraft: opts.onFinished || null };   // v1.0.13
    var o = document.createElement('div'); o.className = 'ixcl'; document.body.appendChild(o); L.root = o;
    css();
    o.addEventListener('click', onClick);
    o.addEventListener('input', onInput);
    o.addEventListener('change', onInput);
    o.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    loadExisting(false).then(function (j) { if (!L) return; L.ex = { loading: false, items: j.items || [], options: j.options || {}, titles: j.titles || [], err: j.truncated ? 'the RE list came back incomplete, so some duplicates may be missed' : '' }; rematch(); draw(); },
                             function (e) { if (!L) return; L.ex = { loading: false, items: [], options: {}, titles: [], err: String(e.message || e) }; draw(); });
    showPage(L.page);
    draw();
    return true;
  }
  function pending() { return L && L.cards.some(function (c) { return c.on && !c.done; }); }
  function close(force) {
    if (!L) return;
    if (!force && L.write && !L.write.done) { toast('Wait for the listings to finish.', 'info'); return; }
    if (!force && !L.write && pending() && !window.confirm((L.cards.some(function (c) { return c.draftId; }) ? 'Close without creating? The draft stays in the Drafts tab.' : 'Close without creating the ticked listings? What was read is not kept.'))) return;
    document.removeEventListener('keydown', onKey, true);
    if (L.tick) clearInterval(L.tick);
    if (L.root && L.root.parentNode) L.root.parentNode.removeChild(L.root);
    var done = L.onDone, made = L.cards.filter(function (c) { return c.done && c.done.ok; }).length;
    L = null;
    if (done && made) { try { done({ made: made }); } catch (e) {} }
  }
  function onKey(e) {
    if (!L || e.key !== 'Escape') return;
    e.stopPropagation();
    if (L.select) { stopSelect(); return; }
    close(false);
  }

  /* ── pages ───────────────────────────────────────────────── */
  function src() { return L.rows[L.src]; }
  function showPage(n) {
    var r = src(); L.page = n;
    if (L.img[n]) { draw(); return; }
    window.IxPdfPager.render(r.pdfUrl, n, SHOW_W).then(function (u) { if (!L) return; L.img[n] = u; draw(); },
      function (e) { if (!L) return; L.pageErr = 'Could not draw page ' + n + ': ' + ((e && e.message) || e); draw(); });
  }

  /* ── reading ─────────────────────────────────────────────── */
  function read() {
    var r = src(), base = String(cfg().printParseWorker || '').replace(/\/+$/, '');
    if (!base) { L.readErr = 'TA_CONFIG.printParseWorker is not set on this page.'; draw(); return; }
    var pg = L.page;   // the page shown on the left
    var job = { kind: 're-page' };   // v1.0.7 — every home on the page, editorial and ads
    L.reading = { page: pg, t0: Date.now() }; L.readErr = ''; L.lastRead = null; draw();
    L.tick = setInterval(function () {
      var el = L && L.root.querySelector('[data-cl-secs]');
      if (el && L.reading) el.textContent = Math.round((Date.now() - L.reading.t0) / 1000) + 's';
    }, 1000);
    window.IxPdfPager.render(r.pdfUrl, pg, READ_W).then(function (dataUrl) {
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, EXTRACT_TIMEOUT_MS);
      var body = { kind: job.kind, pdfPage: pg, mediaType: 'image/jpeg', image: dataUrl.split(',')[1],
                   titleName: cfg().titleName || '', issueName: r.issueName || '', issueYear: issueYear(r.issueName),
                   phases: Object.keys(phaseMap()).map(function (k) { return String(phaseMap()[k]); }) };
      if (job.blockName) body.blockName = job.blockName;
      return fetch(base + '/extract', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
        .then(function (res) { clearTimeout(timer); return res.json().catch(function () { throw new Error('/extract returned HTTP ' + res.status + ' with no JSON'); }); },
              function (e) { clearTimeout(timer); throw (e && e.name === 'AbortError') ? new Error('no answer after 4 minutes') : e; });
    }).then(function (j) {
      if (!L) return;
      if (!j || j.ok !== true) throw new Error((j && j.reason) || '/extract failed');
      var items = j.items || [], added = 0;
      L.cards = L.cards.filter(function (c) { return c.srcId !== 'p' + pg || c.done; });   // re-read replaces this page
      items.forEach(function (x) { var nc = card(x, r, pg); L.cards.push(nc); added++; if (!hasTown(nc.cur.address)) lookupTown(nc); });   // v1.0.8
      stopReading();
      L.lastRead = { page: pg, n: added };   // v1.0.7 — shown in the list
      rematch(); draw();
      toast(added ? added + ' listing' + (added === 1 ? '' : 's') + ' read from page ' + pg : 'No homes with a street address on page ' + pg + '.', added ? 'success' : 'info');
    }).catch(function (e) { if (!L) return; stopReading(); L.readErr = 'Could not read page ' + pg + ': ' + ((e && e.message) || e); draw(); });
  }
  function stopReading() { if (L.tick) clearInterval(L.tick); L.tick = null; L.reading = false; }   // v1.0.6
  function card(x, r, pg) {
    var addr = String(x.address || '').trim(); if (x.city) addr += ', ' + String(x.city).trim();
    var base = { address: addr, price: cleanPrice(x.price), phaseId: phaseIdFor(x.phase), phaseNote: String(x.phaseNote || (x.phase ? '' : x.statusPrinted || '')).trim(),
                 bedrooms: String(x.bedrooms || ''), bathrooms: String(x.bathrooms || ''), sqFt: String(x.sqFt || '').replace(/[^0-9.]/g, ''),
                 mls: String(x.mlsNumber || ''), brokerage: String(x.brokerage || ''), description: String(x.description || ''), link: String(x.link || ''), showTag: null };   // v1.0.3 — null = default
    return { key: 'c' + (++L.seq), srcId: 'p' + pg, srcName: '', pdfPage: pg || r.pdfPage, printed: x.statusPrinted || '', agent: x.agentName || '',
             base: base, cur: JSON.parse(JSON.stringify(base)), on: true, crop: null, match: null, dupOf: null, done: null };
  }
  function rematch() {
    var seen = {};
    L.cards.forEach(function (c) {
      c.match = L.ex.loading ? null : matchFor(c.cur.address);
      var k = normAddr(c.cur.address);
      if (k && seen[k] && seen[k] !== c.key) { if (!c.dupOf && !c.done) c.on = false; c.dupOf = seen[k]; }
      else { c.dupOf = null; if (k) seen[k] = c.key; }
    });
  }

  /* ── v1.0.3 — phase tag ─────────────────────────────────── */
  function isTrue(v) { return v === true || v === 'true'; }
  function tagDefault(c) { var fd = c.match && c.match.mine ? c.match.fd : null; return fd ? !isTrue(fd['hide-phase-tag']) : true; }
  function showTag(c) { return c.cur.showTag == null ? tagDefault(c) : c.cur.showTag; }

  /* ── what a card will do ─────────────────────────────────── */
  function updateFields(c) {
    var fd = c.match.fd || {}, f = {}, cur = c.cur;
    var price = cleanPrice(cur.price), had = fd['property-price'] == null ? '' : String(fd['property-price']);
    if (price && Number(price) !== Number(had || NaN)) f.propertyPrice = price;
    var phaseChanged = cur.phaseId && cur.phaseId !== (fd['listing-phase'] || '');
    if (phaseChanged) f.listingPhase = cur.phaseId;
    if (cur.phaseNote && cur.phaseNote !== (fd['phase-note'] || '')) f.propertyStatus = cur.phaseNote;   // v1.0.1 — never empty
    var hp = hides(cur.phaseId || fd['listing-phase']), hadHp = fd['hide-price'] === true || fd['hide-price'] === 'true';
    if (hp !== hadHp && (phaseChanged || hp)) f.hidePrice = hp;
    [['bedrooms', 'bedrooms'], ['bathrooms', 'bathrooms'], ['sqFt', 'sq-ft'], ['mls', 'mls-number'], ['brokerage', 'brokerage']].forEach(function (p) {
      var v = String(cur[p[0]] || '').trim(), old = fd[p[1]];
      if (v && (old == null || String(old).trim() === '')) f[p[0] === 'mls' ? 'propertyMls' : p[0]] = v;
    });
    if (c.cur.showTag != null && (!c.cur.showTag) !== isTrue(fd['hide-phase-tag'])) f.hidePhaseTag = !c.cur.showTag;   // v1.0.3
    var il = issueLine(src().issueName, fd['print-issue-source']); if (il.f) f.printIssueSource = il.f;   // v1.0.4
    if (c.crop) f.mainImageSrc = '(photo)';
    return f;
  }
  var F_WORDS = { propertyPrice: 'price', listingPhase: 'phase', propertyStatus: 'phase note', hidePrice: 'hide price', bedrooms: 'beds',
                  bathrooms: 'baths', sqFt: 'sq ft', propertyMls: 'MLS', brokerage: 'brokerage', mainImageSrc: 'photo', hidePhaseTag: 'phase tag',
                  printIssueSource: 'print issue' };   // v1.0.4
  function will(c) {
    if (c.done) return c.done.ok ? { cls: 'ok', t: c.done.msg } : { cls: 'err', t: c.done.msg };
    if (!c.on) return { cls: 'off', t: c.dupOf ? 'Skip \u00b7 same address as another card' : 'Skip' };
    if (c.match && c.match.mine) {
      var f = Object.keys(updateFields(c));
      return f.length ? { cls: 'upd', t: 'Update \u00b7 ' + f.map(function (k) { return F_WORDS[k]; }).join(', ') } : { cls: 'off', t: 'Already up to date' };
    }
    var t = 'New listing';
    if (c.match && !c.match.mine) t += ' \u00b7 also under ' + titleName((c.match.titles || [])[0]);
    return { cls: 'new', t: t };
  }
  // v1.0.8 — a town is whatever follows the street
  function hasTown(a) { var parts = String(a || '').split(','); return parts.length > 1 && !!parts.slice(1).join('').trim(); }
  function streetOf(a) { return String(a || '').split(',')[0].trim(); }
  function lookupTown(c) {
    var base = String(cfg().assetListUrl || '').replace(/\/+$/, '');
    if (!base || !streetOf(c.cur.address)) { c.town = { state: 'done', matches: [], note: 'the address lookup is not set up on this page' }; return; }
    c.town = { state: 'looking' };
    fetch(base + '/geocode?title=' + encodeURIComponent(cfg().taItemId || '') + '&street=' + encodeURIComponent(streetOf(c.cur.address)))
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ('HTTP ' + r.status)); return j; }); })
      .then(function (j) {
        if (!L) return;
        var m = j.matches || [];
        c.town = { state: 'done', matches: m, note: j.note || (m.length ? '' : (j.failed && j.failed.length ? 'the address lookup did not answer' : 'no match in this title\u2019s ZIP codes')) };
        if (m.length === 1 && !hasTown(c.cur.address)) {   // one match: fill it in, no question
          var full = streetOf(c.cur.address) + ', ' + m[0].city + ', ' + m[0].state;
          if (c.base.address === c.cur.address) c.base.address = full;
          c.cur.address = full; c.town.auto = m[0];
        }
        rematch(); draw();
      }, function (e) { if (!L) return; c.town = { state: 'done', matches: [], note: 'the address lookup failed (' + ((e && e.message) || e) + ')' }; draw(); });
  }
  function problems(c) {
    var p = [];
    if (!String(c.cur.address).trim()) p.push('needs an address');
    else if (!hasTown(c.cur.address) && !(c.match && c.match.mine)) p.push(c.town && c.town.state === 'looking' ? 'is looking up its town' : 'needs its town');   // v1.0.8
    if (!(c.match && c.match.mine) && !c.cur.phaseId && !String(c.cur.phaseNote).trim()) p.push('needs a phase or a phase note');
    return p;
  }
  function toDo() { return L.cards.filter(function (c) { if (!c.on || c.done) return false; var w = will(c); return w.cls === 'new' || w.cls === 'upd'; }); }

  /* ── drawing ─────────────────────────────────────────────── */
  function draw() {
    if (!L) return;
    var r = src(), scroll = (L.root.querySelector('.ixcl-list') || {}).scrollTop || 0;
    var max = Number(r.issuePages) || 0, n = L.page;
    var img = L.img[n];
    var sel = L.select ? L.cards.filter(function (c) { return c.key === L.select; })[0] : null;
    var left =
      '<div class="ixcl-bar">' +
        '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-cl-pg="-1"' + (n <= 1 || L.reading || L.write ? ' disabled' : '') + ' aria-label="Previous page">\u2039</button>' +
        '<span class="ixcl-pnum">Page ' + n + (max ? ' of ' + max : '') + '</span>' +
        '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon" data-cl-pg="1"' + ((max && n >= max) || L.reading || L.write ? ' disabled' : '') + ' aria-label="Next page">\u203a</button>' +
        '<span class="ixcl-sp"></span>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-cl-read' + (L.reading || L.write || L.ex.loading ? ' disabled' : '') + '>' +
          (L.reading ? 'Reading page ' + L.reading.page + '\u2026' : 'Read page ' + n + (L.cards.some(function (c) { return c.srcId === 'p' + n; }) ? ' again' : '')) + '</button>' +   /* v1.0.6 */
        (function () {   /* v1.0.2 */
          var left = walkList().length;
          if (!left || L.select || L.write || L.reading) return '';
          return '<button type="button" class="ix-btn ix-btn--primary ixcl-walkbtn" data-cl-walk>Draw photos \u00b7 ' + left + ' left</button>';
        })() +
      '</div>' +
      (sel ? (function () {   /* v1.0.2 */
          var all = L.cards.filter(function (c) { return c.on && !c.done; }), pos = 0;
          all.forEach(function (c, i) { if (c.key === sel.key) pos = i + 1; });
          return '<div class="ixcl-selhint">' +
            (L.walk ? '<span class="ixcl-step">Photo ' + pos + ' of ' + all.length + '</span>' : '') +
            '<b>Drag a box around ' + esc(sel.cur.address || 'this home') + '.</b>' +
            '<span class="ixcl-sp"></span>' +
            (L.walk ? '<button type="button" class="ix-revert" data-cl-skip>Skip this one</button>' : '') +
            '<button type="button" class="ix-revert" data-cl-selx>' + (L.walk ? 'Stop' : 'Cancel') + '</button></div>';
        })() : '') +
      (L.readErr ? '<div class="ixcl-err">' + esc(L.readErr) + '</div>' : '') +
      '<div class="ixcl-page' + (sel ? ' is-select' : '') + (L.reading ? ' is-busy' : '') + '">' +
        (L.pageErr ? '<div class="ixcl-err">' + esc(L.pageErr) + '</div>'
         : img ? '<img src="' + img + '" alt="Print page ' + n + '" draggable="false"' + (sel ? ' data-cl-pageimg' : '') + '>'
         : '<div class="ixcl-wait">Drawing page ' + n + '\u2026</div>') +
      '</div>';

    var head = '';
    if (L.ex.loading) head = '<div class="ixcl-note">Loading this title\u2019s RE listings for the duplicate check\u2026</div>';
    else if (L.ex.err) head = '<div class="ixcl-err">Duplicate check: ' + esc(L.ex.err) + '.</div>';
    var cards = L.cards.length ? L.cards.map(cardHtml).join('')
      : '<div class="ixcl-empty">' + (L.reading ? '' : L.lastRead && !L.lastRead.n ? '<b>Claude found no homes with a street address on page ' + L.lastRead.page + '.</b><br>' : '') + (L.reading ? '' :
          'Use the arrows to show the page with the homes, then click <b>Read page ' + n + '</b>.') + '</div>';

    var foot = footHtml();
    L.root.innerHTML =
      '<div class="ixcl-box" role="dialog" aria-modal="true" aria-label="Create listings from print">' +
        '<div class="ixcl-head"><div><div class="ixcl-eb">Create listings from print</div>' +
          '<div class="ixcl-title">' + esc(r.issueName || 'This issue') + '</div></div>' +
          '<div class="ixcl-hr">' + badge() + '<button type="button" class="ix-revert" data-cl-close>Close</button></div></div>' +   /* v1.0.4 */
        '<div class="ixcl-body"><section class="ixcl-left">' + left + '</section>' +
          '<section class="ixcl-right' + (L.reading ? ' is-busy' : '') + '">' + head + '<div class="ixcl-list">' + cards + '</div>' +
          (L.reading ? '<div class="ixcl-busy" role="status"><div class="ixcl-spin"></div><div><b>Claude is reading page ' + L.reading.page +
            '\u2026</b><br>Usually about a minute \u00b7 <span data-cl-secs>' + Math.round((Date.now() - L.reading.t0) / 1000) + 's</span></div></div>' : '') +   /* v1.0.6 */
          '</section></div>' +
        '<div class="ixcl-foot">' + foot + '</div>' +
      '</div>';
    var li = L.root.querySelector('.ixcl-list'); if (li) li.scrollTop = scroll;
  }
  /* v1.0.4 — the ⓘ badge (system-wide standard). */
  function badge() {
    if (!window.IxInfo || typeof window.IxInfo.badge !== 'function') return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Create listings from print',
      blurb: 'Reads the homes on an RE page or in an agent\u2019s ad and turns each into an RE listing. A home whose street address this ' +
             'title already holds is updated; any other is created. Each photo is cut from a box you draw on the page. The print issue is ' +
             'added to the listing\u2019s print source. Nothing is green until a fresh read of the RE list shows it.',
      scenarios: [ { name: '104 \u00b7 Create an Asset v3.4', note: 'creates a new listing (assetType realestate)' },
                   { name: 'G \u00b7 Studio Read-Write v9.5', note: 'updates an existing listing (updateAsset, realestate)' } ],
      companions: 'Workers: ix-print-parse /extract (re-page) \u00b7 ix-asset-list /list?type=realestate and /geocode \u00b7 Uploadcare upload \u00b7 ix-pdf-pager \u00b7 opened from ta-cadence-board'
    });
  }
  function footHtml() {
    var todo = toDo(), nNew = todo.filter(function (c) { return will(c).cls === 'new'; }).length, nUpd = todo.length - nNew;
    var noPic = todo.filter(function (c) { return will(c).cls === 'new' && !c.crop; }).length;
    var bad = todo.filter(function (c) { return problems(c).length; }).length;
    var foot;
    if (L.write) {
      foot = '<span class="ixcl-ft">' + esc(L.write.line) + '</span><span class="ixcl-sp"></span>' +
        (L.write.done ? '<button type="button" class="ix-btn ix-btn--primary" data-cl-close>Done</button>' : '');
    } else {
      var parts = [];
      if (nNew) parts.push(nNew + ' new'); if (nUpd) parts.push(nUpd + ' update' + (nUpd === 1 ? '' : 's'));
      foot = '<span class="ixcl-ft">' + (parts.length ? parts.join(' \u00b7 ') : 'Nothing ticked to create or update') +
          (noPic ? ' \u00b7 <span class="ixcl-warn">' + noPic + ' new without a photo</span>' : '') +
          (bad ? ' \u00b7 <span class="ixcl-bad">' + bad + ' need' + (bad === 1 ? 's' : '') + ' a fix</span>' : '') + '</span>' +
        '<span class="ixcl-sp"></span>' +
        '<button type="button" class="ix-revert" data-cl-close>Cancel</button>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-cl-go' + (!todo.length || bad ? ' disabled' : '') + '>' +
          (todo.length ? (nNew ? 'Create ' + nNew : '') + (nNew && nUpd ? ' \u00b7 ' : '') + (nUpd ? 'Update ' + nUpd : '') : 'Create listings') + '</button>';
    }
    return foot;
  }
  /* v1.0.9 — the value each box will have after Save */
  var STORED = { price: 'property-price', phaseId: 'listing-phase', phaseNote: 'phase-note', bedrooms: 'bedrooms',
                 bathrooms: 'bathrooms', sqFt: 'sq-ft', mls: 'mls-number' };
  function storedVal(c, k) {
    var fd = c.match && c.match.mine ? c.match.fd : null; if (!fd || !STORED[k]) return '';
    var v = fd[STORED[k]]; return v == null ? '' : String(v).trim();
  }
  function shown(c, k) {
    var mine = String(c.cur[k] == null ? '' : c.cur[k]).trim(), old = storedVal(c, k);
    if (!c.match || !c.match.mine) return mine;
    if (k === 'price' || k === 'phaseId' || k === 'phaseNote') return mine || old;   // print wins where it speaks
    return old || mine;                                                                // beds/baths/sq ft/MLS: fill empty only
  }
  function wasLine(c, k) {
    var old = storedVal(c, k), now = shown(c, k);
    if (!old || !now || old === now) return '';
    if (k === 'price' && Number(cleanPrice(now)) === Number(old)) return '';
    var o = k === 'price' ? (money(old) || old) : k === 'phaseId' ? (phaseLabel(old) || old) : old;
    return '<span class="ixcl-wasv">was ' + esc(o) + '</span>';
  }
  function fieldHtml(c, k, label, wide, type) {
    var v = shown(c, k), chg = String(c.cur[k] == null ? '' : c.cur[k]) !== String(c.base[k] == null ? '' : c.base[k]);
    return '<label class="ixcl-f' + (wide ? ' ixcl-f--wide' : '') + '"><span>' + label + '</span>' +
      '<input type="' + (type || 'text') + '" class="' + (chg ? 'is-chg' : '') + '" data-cl-f="' + c.key + ':' + k + '" value="' + esc(v) + '"' + (c.done || L.write ? ' disabled' : '') + '>' +
      wasLine(c, k) + '</label>';
  }
  /* v1.0.8 — the town found, or the choices */
  function townHtml(c) {
    var t = c.town; if (!t || c.done) return '';
    if (t.auto && hasTown(c.cur.address)) return '<div class="ixcl-was">Town found by address lookup: ' + esc(t.auto.city + ', ' + t.auto.state + ' ' + t.auto.zip) + '</div>';
    if (hasTown(c.cur.address)) return '';
    if (t.state === 'looking') return '<div class="ixcl-was">Looking up this home\u2019s town\u2026</div>';
    if (t.matches.length > 1) return '<div class="ixcl-town"><span>The street is in more than one of this title\u2019s ZIP codes. Which town?</span>' +
      t.matches.map(function (m, i) { return '<button type="button" class="ix-btn ix-btn--ghost" data-cl-town="' + c.key + '|' + i + '">' + esc(m.city + ', ' + m.state + ' ' + m.zip) + '</button>'; }).join('') + '</div>';
    return '<div class="ixcl-town"><span>No town found: ' + esc(t.note || 'no match') + '. Type the town into Address, after a comma (street, town, state).</span></div>';
  }
  function cardHtml(c) {
    var w = will(c), pm = phaseMap(), chgPh = c.cur.phaseId !== c.base.phaseId;
    var phOpts = '<option value="">\u2014 no phase \u2014</option>' + Object.keys(pm).map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === shown(c, 'phaseId') ? ' selected' : '') + '>' + esc(pm[k]) + '</option>'; }).join('');   // v1.0.9
    var edited = JSON.stringify(c.cur) !== JSON.stringify(c.base) || c.crop;
    var lock = !!(c.done || L.write);
    var prob = problems(c);
    var m = c.match && c.match.mine ? c.match.fd : null;
    return '<div class="ixcl-card' + (c.on ? '' : ' is-off') + (L.select === c.key ? ' is-sel' : '') + '" data-cl-card="' + c.key + '">' +
      '<div class="ixcl-ch">' +
        '<input type="checkbox" data-cl-on="' + c.key + '"' + (c.on ? ' checked' : '') + (lock ? ' disabled' : '') + ' aria-label="Include this listing">' +
        '<span class="ixcl-from">Page ' + esc(c.pdfPage) + (c.printed ? ' \u00b7 printed \u201c' + esc(c.printed) + '\u201d' : '') + '</span>' +
        '<span class="ixcl-sp"></span>' +
        (edited && !lock ? '<button type="button" class="ix-revert" data-cl-undo="' + c.key + '">cancel</button>' : '') +
        (L.select === c.key ? '<span class="ixcl-now">Drawing this photo</span>' : '') +   /* v1.0.2 */
        '<span class="ixcl-will ixcl-will--' + w.cls + '">' + esc(w.t) + '</span>' +
      '</div>' +
      '<div class="ixcl-cb">' +
        '<div class="ixcl-photo">' +
          (c.crop ? '<img src="' + c.crop.show + '" alt="">' : m && m['img-main'] ? '<img class="is-old" src="' + esc(m['img-main']) + '" alt="" title="The photo this listing has now">' : '<span class="ixcl-nopic">No photo</span>') +
          (lock ? '' : '<button type="button" class="ix-btn ' + (c.crop ? 'ix-btn--ghost' : 'ix-btn--primary') + ' ixcl-drawbtn" data-cl-draw="' + c.key + '">' + (c.crop ? 'Draw again' : 'Draw its photo') + '</button>') +
          (c.crop && !lock ? '<button type="button" class="ix-revert" data-cl-nocrop="' + c.key + '">cancel photo</button>' : '') +
          '<label class="ixcl-tag' + (c.cur.showTag != null ? ' is-chg' : '') + '" title="Untick when the photo already shows the print\u2019s phase banner">' +   /* v1.0.3 */
            '<input type="checkbox" data-cl-tag="' + c.key + '"' + (showTag(c) ? ' checked' : '') + (lock ? ' disabled' : '') + '> Show phase tag</label>' +
        '</div>' +
        '<div class="ixcl-fields">' +
          fieldHtml(c, 'address', 'Address', true) +
          fieldHtml(c, 'price', 'Price') +
          '<label class="ixcl-f"><span>Phase</span><select class="' + (chgPh ? 'is-chg' : '') + '" data-cl-f="' + c.key + ':phaseId"' + (lock ? ' disabled' : '') + '>' + phOpts + '</select>' + wasLine(c, 'phaseId') + '</label>' +
          fieldHtml(c, 'phaseNote', 'Phase note', true) +
          fieldHtml(c, 'bedrooms', 'Beds') + fieldHtml(c, 'bathrooms', 'Baths') + fieldHtml(c, 'sqFt', 'Sq ft') + fieldHtml(c, 'mls', 'MLS') +
          /* v1.0.9 — 'Now in Webflow' removed: every box shows the result */
          (prob.length && c.on && !c.done ? '<div class="ixcl-bad">This listing ' + esc(prob.join(' and ')) + '.</div>' : '') +
          townHtml(c) +   /* v1.0.8 */
          (c.agent ? '<div class="ixcl-was">Agent in print: ' + esc(c.agent) + ' (not linked)</div>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ── events ──────────────────────────────────────────────── */
  function cardBy(k) { return L.cards.filter(function (c) { return c.key === k; })[0]; }
  function onClick(e) {
    var tb = e.target.closest && e.target.closest('[data-cl-town]');   // v1.0.8 — pick a town
    if (L && tb) {
      var tp = tb.getAttribute('data-cl-town').split('|'), tc = cardBy(tp[0]), tm = tc && tc.town && tc.town.matches[Number(tp[1])];
      if (tm) { tc.cur.address = streetOf(tc.cur.address) + ', ' + tm.city + ', ' + tm.state; rematch(); draw(); }
      return;
    }
    if (!L) return;
    var t = e.target, a;
    if (t.closest('[data-cl-close]')) { close(!!(L.write && L.write.done)); return; }
    if (t.closest('[data-cl-read]')) { if (!L.reading && !L.write) read(); return; }
    if ((a = t.closest('[data-cl-pg]'))) { if (L.reading || L.write) return; showPage(Math.max(1, L.page + Number(a.getAttribute('data-cl-pg')))); return; }
    if ((a = t.closest('[data-cl-draw]'))) {
      startSelect(cardBy(a.getAttribute('data-cl-draw')), false);   // v1.0.2 — just this card
      return;
    }
    if (t.closest('[data-cl-selx]')) { stopSelect(); return; }
    if (t.closest('[data-cl-walk]')) { L.skipped = {}; var w0 = walkList()[0]; if (w0) startSelect(w0, true); return; }   // v1.0.2
    if (t.closest('[data-cl-skip]')) { advance(L.select, true); return; }
    if ((a = t.closest('[data-cl-nocrop]'))) { cardBy(a.getAttribute('data-cl-nocrop')).crop = null; draw(); return; }
    if ((a = t.closest('[data-cl-undo]'))) {
      var u = cardBy(a.getAttribute('data-cl-undo')); u.cur = JSON.parse(JSON.stringify(u.base)); u.crop = null; rematch(); draw(); return;
    }
    if (t.closest('[data-cl-go]')) { go(); return; }
  }
  function onInput(e) {
    if (!L) return;
    var t = e.target;
    if (t.hasAttribute('data-cl-tag')) {   // v1.0.3
      var tc = cardBy(t.getAttribute('data-cl-tag'));
      tc.cur.showTag = t.checked === tagDefault(tc) ? null : t.checked; draw(); return;
    }
    if (t.hasAttribute('data-cl-on')) { var c = cardBy(t.getAttribute('data-cl-on')); c.on = t.checked; draw(); return; }
    if (t.hasAttribute('data-cl-f')) {
      var p = t.getAttribute('data-cl-f').split(':'), cc = cardBy(p[0]);
      cc.cur[p[1]] = t.value;
      var chg = String(t.value) !== String(cc.base[p[1]] == null ? '' : cc.base[p[1]]);
      t.classList.toggle('is-chg', chg);
      if (p[1] === 'address') rematch();
      if (p[1] === 'address' && e.type === 'change' && t.value.trim() && !hasTown(t.value) && !(cc.match && cc.match.mine)) { lookupTown(cc); draw(); return; }   // v1.0.8 — a street typed without a town is looked up too
      if (t.tagName === 'SELECT') { if (e.type === 'change') draw(); } else drawLight();
    }
  }
  // While typing: refresh only the card's status and the footer, keep focus.
  function drawLight() {
    L.cards.forEach(function (c) {
      var el = L.root.querySelector('[data-cl-card="' + c.key + '"] .ixcl-will');
      if (el) { var w = will(c); el.className = 'ixcl-will ixcl-will--' + w.cls; el.textContent = w.t; }
    });
    var f = L.root.querySelector('.ixcl-foot'); if (f) f.innerHTML = footHtml();
  }

  /* ── v1.0.2 — the guided photo pass ─────────────────────── */
  function needsPhoto(c) { return c.on && !c.done && !c.crop; }
  function walkList() { return L.cards.filter(needsPhoto); }
  function startSelect(c, walk) {
    L.select = c.key; L.walk = !!walk;
    if (L.page !== c.pdfPage) showPage(c.pdfPage); else draw();
    setTimeout(function () {
      var el = L && L.root.querySelector('[data-cl-card="' + c.key + '"]');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 30);
  }
  function stopSelect() { L.select = null; L.walk = false; draw(); }
  function advance(fromKey, skipped) {
    if (!L.walk) { stopSelect(); return; }
    L.skipped = L.skipped || {};
    if (skipped) L.skipped[fromKey] = 1;
    // next card after this one (wrapping) that needs a photo and was not skipped
    var i = -1, n = null, len = L.cards.length;
    for (var k = 0; k < len; k++) if (L.cards[k].key === fromKey) i = k;
    for (var step = 1; step <= len && !n; step++) {
      var c = L.cards[(i + step + len) % len];
      if (c.key !== fromKey && needsPhoto(c) && !L.skipped[c.key]) n = c;
    }
    if (n) startSelect(n, true);
    else { stopSelect(); toast(walkList().length ? 'Photo pass finished \u2014 the skipped ones still need a photo.' : 'Every ticked listing has a photo.', 'success'); }
  }

  /* ── photo box ───────────────────────────────────────────── */
  function onDown(e) {
    var img = e.target.closest && e.target.closest('[data-cl-pageimg]');
    if (!img || !L.select) return;
    e.preventDefault();
    var host = img.parentNode, hr = host.getBoundingClientRect();
    var box = document.createElement('div'); box.className = 'ixcl-box-sel'; host.appendChild(box);
    var x0 = e.clientX, y0 = e.clientY;
    function place(x1, y1) {
      var ir = img.getBoundingClientRect();
      var l = Math.max(ir.left, Math.min(x0, x1)), t = Math.max(ir.top, Math.min(y0, y1));
      var r = Math.min(ir.right, Math.max(x0, x1)), b = Math.min(ir.bottom, Math.max(y0, y1));
      box.style.left = (l - hr.left) + 'px'; box.style.top = (t - hr.top) + 'px';
      box.style.width = Math.max(0, r - l) + 'px'; box.style.height = Math.max(0, b - t) + 'px';
      return { fx: (l - ir.left) / ir.width, fy: (t - ir.top) / ir.height, fw: (r - l) / ir.width, fh: (b - t) / ir.height, w: r - l, h: b - t };
    }
    var last = place(x0, y0);
    function mv(ev) { last = place(ev.clientX, ev.clientY); }
    function up() {
      document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
      if (last.w < MIN_BOX || last.h < MIN_BOX) { if (box.parentNode) box.parentNode.removeChild(box); return; }
      cropHi(L.select, L.page, last);
    }
    document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
  }
  function cropHi(key, n, f) {
    var c = cardBy(key), r = src();
    var hi = L.hi[n] || (L.hi[n] = window.IxPdfPager.render(r.pdfUrl, n, CROP_W));
    hi.then(function (u) {
      return new Promise(function (res, rej) {
        var im = new Image();
        im.onload = function () {
          var sx = Math.round(f.fx * im.naturalWidth), sy = Math.round(f.fy * im.naturalHeight);
          var w = Math.round(f.fw * im.naturalWidth), h = Math.round(f.fh * im.naturalHeight);
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(im, sx, sy, w, h, 0, 0, w, h);
          try { sharpen(cv); } catch (e) { console.warn(TAG, 'sharpen skipped:', e); }   // v1.0.3
          res({ data: cv.toDataURL('image/jpeg', 0.92), w: w, h: h });
        };
        im.onerror = function () { rej(new Error('the page image could not be read')); };
        im.src = u;
      });
    }).then(function (cr) {
      if (!L || !c) return;
      c.crop = { data: cr.data, show: cr.data, w: cr.w, h: cr.h, url: '' };
      advance(c.key, false);   // v1.0.2
    }).catch(function (e) { if (!L) return; delete L.hi[n]; stopSelect(); toast('Could not cut the photo: ' + ((e && e.message) || e), 'err'); });
  }
  // v1.0.3 — light unsharp mask (HC-P-CL1-5). Blur = separable [1 2 1]/4;
  // out = in + amount × (in − blur) where the difference passes the
  // threshold, so flat areas and print grain are left alone.
  function sharpen(cv) {
    var w = cv.width, h = cv.height; if (w < 3 || h < 3) return;
    var ctx = cv.getContext('2d'), img = ctx.getImageData(0, 0, w, h), d = img.data;
    var n = w * h, tmp = new Float32Array(n), blur = new Float32Array(n), ch, x, y, i;
    for (ch = 0; ch < 3; ch++) {
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x; var l = x ? i - 1 : i, r = x < w - 1 ? i + 1 : i;
        tmp[i] = (d[l * 4 + ch] + 2 * d[i * 4 + ch] + d[r * 4 + ch]) / 4;
      }
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        i = y * w + x; var u = y ? i - w : i, dn = y < h - 1 ? i + w : i;
        blur[i] = (tmp[u] + 2 * tmp[i] + tmp[dn]) / 4;
      }
      for (i = 0; i < n; i++) {
        var v = d[i * 4 + ch], diff = v - blur[i];
        if (diff > SHARP_TH || diff < -SHARP_TH) d[i * 4 + ch] = v + SHARP_AMT * diff;   // Uint8Clamped rounds and clamps
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  function upload(c) {
    if (!c.crop) return Promise.resolve('');
    if (c.crop.url) return Promise.resolve(c.crop.url);
    var k = cfg().uploadcarePublicKey || cfg().uploadcareKey;
    if (!k) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing'));
    return fetch(c.crop.data).then(function (r) { return r.blob(); }).then(function (blob) {
      var fd = new FormData();
      fd.append('UPLOADCARE_PUB_KEY', k); fd.append('UPLOADCARE_STORE', '1');
      fd.append('file', blob, 'listing-' + normAddr(c.cur.address).replace(/ /g, '-').slice(0, 60) + '.jpg');
      return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd });
    }).then(function (r) { if (!r.ok) throw new Error('Uploadcare HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        if (!d || !d.file) throw new Error('Uploadcare returned no file');
        var base = (cfg().uploadcareBase || 'https://ucarecdn.com').replace(/\/$/, '');
        return (c.crop.url = base + '/' + d.file + '/');
      });
  }

  /* ── create / update ─────────────────────────────────────── */
  /* v1.0.10 - every answer from Make is read in plain words.
       · The bare word "Accepted" means Make queued the request instead
         of running it (the scenario is busy or switched off). Make will
         still run the queued copy later, so nothing is resent and the
         run stops: sending the rest would only queue more.
       · A refusal carries the scenario's own sentence ({ ok: false,
         error }), whatever its HTTP status, e.g. Scenario 104 v3.5 /
         G v9.6 when the title has no Data Store 83122 row. That stops
         the run too, since every later item would get the same answer.
       · A write is never called done here; the fresh read in verify()
         decides green (TOAST-TRUTH). */
  function scenName(url) {
    return url === cfg().makeCreateAssets ? 'Scenario 104' : (url === cfg().makeStudio ? 'Scenario G' : 'The Make scenario');
  }
  function stopErr(msg) { var e = new Error(msg); e.stop = true; return e; }
  function postJson(url, body) {
    var who = scenName(url);
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.text().then(function (t) {
        if (/^\s*accepted\s*$/i.test(t)) throw stopErr('Make queued this instead of running it: ' + who + ' is busy or switched off. Make may still run it later, so check the Asset Library before you save again.');
        var j = null; try { j = JSON.parse(t); } catch (e) {}
        if (j && j.ok === false && typeof j.error === 'string' && j.error.trim()) throw stopErr(j.error.trim());
        if (!r.ok) throw new Error(who + ' answered HTTP ' + r.status + (t ? ': ' + String(t).slice(0, 80) : ''));
        if (!j || j.ok !== true) throw new Error(who + ' did not confirm the write (' + String(t).slice(0, 60) + ')');
        return j; }); }, function () { throw new Error(who + ' could not be reached. Check the connection and try again.'); });
  }
  function createOne(c, photo) {
    var url = cfg().makeCreateAssets; if (!url) return Promise.reject(new Error('TA_CONFIG.makeCreateAssets is not set'));
    return postJson(url, { action: 'createAsset', assetType: 'realestate', titleSlug: cfg().titleSlug || '', taItemId: cfg().taItemId || '',
      source: 'ta-create-listings-v' + VERSION + ' ' + (src().issueName || '') + ' p.' + c.pdfPage,
      fields: newFields(c, photo) })
      .then(function (j) {
        var id = j.itemId || j.reItemId || '';
        if (!id) throw new Error('Scenario 104 returned no item id');
        c.newId = id;
        if (j.published === false) return { ok: false, id: id, msg: 'Created as a draft, but Webflow refused to publish it' + (j.publishError ? ' (' + j.publishError + ')' : '') };
        return { ok: true, id: id, msg: 'Created' };
      });
  }
  /* v1.0.12 — what Scenario 104 gets for a new listing (createOne's payload, unchanged). */
  function newFields(c, photo) {
    var cur = c.cur;
    return { propertyAddress: cur.address.trim(), propertyMls: cur.mls, listingPhase: cur.phaseId, propertyStatus: cur.phaseNote,
        propertyPrice: cleanPrice(cur.price), hidePrice: hides(cur.phaseId), hidePhaseTag: !showTag(c), bedrooms: cur.bedrooms, bathrooms: cur.bathrooms, sqFt: cur.sqFt,
        brokerage: cur.brokerage, propertyFeatures: cur.description, propertyLink: cur.link, listingStatus: '',
        listingImageMediaId: '', listingImageSrc: photo, listingImageAlt: '',
        customerId: '', customerName: '', newsletterId: '', newsletterName: '', newsletterDate: '', revenueType: '',
        printIssueSource: String(src().issueName || '').trim() };   // v1.0.4
  }
  /* v1.0.12 — what Scenario G gets for an update (updateOne's payload, unchanged). */
  function updBody(c, photo) {
    var f = updateFields(c);
    if (photo) f.mainImageSrc = photo; else delete f.mainImageSrc;
    if ('hidePrice' in f) f.hidePrice = !!f.hidePrice;
    if ('hidePhaseTag' in f) f.hidePhaseTag = !!f.hidePhaseTag;   // v1.0.3
    return { action: 'updateAsset', assetType: 'realestate', itemId: c.match.id, articleId: c.match.id,
      titleSlug: cfg().titleSlug || '', op: 'save-draft', version: 'ta-create-listings-' + VERSION, fields: f, timestamp: new Date().toISOString() };
  }
  function updateOne(c, photo) {
    var url = cfg().makeStudio; if (!url) return Promise.reject(new Error('TA_CONFIG.makeStudio (Scenario G) is not set'));
    var body = updBody(c, photo), f = body.fields;
    return postJson(url, body)
      .then(function (j) {
        c.sent = f;
        if (j.published === false) return { ok: false, id: c.match.id, msg: 'Updated, but Webflow refused to publish it' + (j.publishError ? ' (' + j.publishError + ')' : '') };
        if (j.published !== true) console.warn(TAG, 'Scenario G gave no publish result (needs G v9); the update may not be live');
        return { ok: true, id: c.match.id, msg: 'Updated' };
      });
  }
  function go() {
    var list = toDo(); if (!list.length) return;
    L.write = { i: 0, n: list.length, line: 'Starting\u2026', done: false };
    draw();
    var chain = Promise.resolve(), halt = false;   // v1.0.10
    list.forEach(function (c, i) {
      chain = chain.then(function () {
        if (!L) return;
        var upd = c.match && c.match.mine;
        L.write.line = (upd ? 'Updating ' : 'Creating ') + (i + 1) + ' of ' + list.length + ': ' + c.cur.address; draw();
        if (halt) { c.done = { ok: false, msg: 'Not sent: Make refused an earlier item (its card says why).' }; draw(); return; }   // v1.0.10
        return upload(c).then(function (photo) { return upd ? updateOne(c, photo) : createOne(c, photo); })
          .then(function (res) { c.done = res; }, function (e) { if (e && e.stop) halt = true; c.done = { ok: false, msg: (upd ? 'Not updated: ' : 'Not created: ') + ((e && e.message) || e) }; })
          .then(draw);
      });
    });
    chain.then(function () { if (!L) return; L.write.line = 'Checking what Webflow holds\u2026'; draw(); return verify(list); })
      .then(function () {
        if (!L) return;
        var ok = list.filter(function (c) { return c.done && c.done.ok; }).length;
        L.write.line = ok + ' of ' + list.length + ' confirmed in Webflow' + (ok < list.length ? ' \u2014 the others say why on their cards' : '');
        L.write.done = true; draw();
        /* v1.0.13 — a draft's card, confirmed by the fresh read: the caller deletes the draft. */
        if (typeof L.onDraft === 'function') list.forEach(function (c) {
          if (c.draftId && c.done && c.done.ok) { try { L.onDraft({ draftId: c.draftId, itemId: c.done.id }); } catch (e) { console.warn(TAG, 'onFinished threw', e); } }
        });
      });
  }
  // Green only from a fresh read of the RE list.
  function verify(list) {
    return loadExisting(true).then(function (j) {
      if (!L) return;
      L.ex.items = j.items || [];
      var by = {}; (j.items || []).forEach(function (x) { by[x.id] = x; });
      list.forEach(function (c) {
        if (!c.done || !c.done.ok) return;
        var it = by[c.done.id], fd = it && it.fieldData;
        if (!fd) { c.done = { ok: false, msg: 'Sent, but the RE list does not show it yet. Reload the Asset Library to check.' }; return; }
        var miss = [];
        if (c.match && c.match.mine) {
          var s = c.sent || {};
          if ('propertyPrice' in s && Number(fd['property-price']) !== Number(s.propertyPrice)) miss.push('price');
          if ('listingPhase' in s && fd['listing-phase'] !== s.listingPhase) miss.push('phase');
          if ('propertyStatus' in s && String(fd['phase-note'] || '') !== String(s.propertyStatus)) miss.push('phase note');
          if (c.crop && c.crop.url && String(fd['img-main'] || '').indexOf(c.crop.url.replace(/\/$/, '')) !== 0) miss.push('photo');
          if ('hidePhaseTag' in s && isTrue(fd['hide-phase-tag']) !== s.hidePhaseTag) miss.push('phase tag');   // v1.0.3
          if ('hidePrice' in s && isTrue(fd['hide-price']) !== !!s.hidePrice) miss.push('hide price');   // v1.0.4
          if ('printIssueSource' in s && String(fd['print-issue-source'] || '').split(/\r?\n/)[0].trim() !== String(src().issueName || '').trim()) miss.push('print issue');   // v1.0.4
        } else {
          if (normAddr(fd.name) !== normAddr(c.cur.address)) miss.push('address');
          if (c.cur.phaseId && fd['listing-phase'] !== c.cur.phaseId) miss.push('phase');
          if (c.crop && !fd['img-main']) miss.push('photo');   // v1.0.11 img-main
          if (!showTag(c) && !isTrue(fd['hide-phase-tag'])) miss.push('phase tag');   // v1.0.3
          if (String(src().issueName || '').trim() && String(fd['print-issue-source'] || '').split(/\r?\n/)[0].trim() !== String(src().issueName || '').trim()) miss.push('print issue');   // v1.0.4
        }
        if (miss.length) c.done = { ok: false, msg: 'Sent, but Webflow does not show the ' + miss.join(', ') };
        else c.done.msg = c.done.msg + (it.isDraft ? ' \u00b7 draft in Webflow' : ' \u00b7 checked \u2713');
        if (it.isDraft) c.done.ok = false;
      });
    }, function (e) {
      if (!L) return;
      list.forEach(function (c) { if (c.done && c.done.ok) c.done = { ok: false, msg: c.done.msg + ', but could not be checked (' + ((e && e.message) || e) + ')' }; });
    });
  }

  /* ── styles ──────────────────────────────────────────────── */
  function css() {
    if (document.getElementById('ixcl-css')) return;
    var st = document.createElement('style'); st.id = 'ixcl-css';
    st.textContent =
      '.ixcl{position:fixed;inset:0;z-index:99990;background:rgba(26,58,58,.55);display:flex;align-items:center;justify-content:center;padding:2vh 2vw;}' +
      '.ixcl-box{background:#fff;border-radius:12px;width:96vw;max-width:1700px;height:94vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:var(--ix-font-body,inherit);color:var(--ix-text-dark,#1A3A3A);}' +
      '.ixcl-head{display:flex;align-items:flex-start;justify-content:space-between;padding:16px 24px;border-bottom:1px solid var(--ix-border-soft,#E8E4DA);}' +
      '.ixcl-hr{display:flex;align-items:center;gap:14px;}' +   /* v1.0.4 */
      '.ixcl-note.ixcl-guess{flex:0 0 auto;padding:6px 10px;margin-bottom:8px;border:1px solid #E8C98A;border-radius:6px;background:#FDF3E1;}' +   /* v1.0.5 */
      '.ixcl-eb{font:600 11px/1 var(--ix-font-mono,ui-monospace,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--ix-text-light,#7A8A8A);}' +
      '.ixcl-title{font-size:22px;font-weight:700;margin-top:6px;}' +
      '.ixcl-body{flex:1;min-height:0;display:grid;grid-template-columns:44% 56%;}' +
      '.ixcl-left{min-height:0;display:flex;flex-direction:column;padding:14px 20px;background:var(--ix-cream,#FAF9F5);border-right:1px solid var(--ix-border-soft,#E8E4DA);overflow:hidden;}' +
      '.ixcl-right{min-height:0;display:flex;flex-direction:column;padding:14px 20px;position:relative;}' +
      '.ixcl-right.is-busy .ixcl-list,.ixcl-page.is-busy img{filter:blur(3px);opacity:.45;pointer-events:none;transition:filter .2s,opacity .2s;}' +
      '.ixcl-busy{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:16px;font-size:16px;line-height:1.5;color:var(--ix-text-dark,#1A3A3A);}' +
      '.ixcl-spin{width:44px;height:44px;border-radius:50%;border:4px solid #EFEBE1;border-top-color:#C4A35A;animation:ixclSpin .9s linear infinite;flex:0 0 auto;}' +
      '@keyframes ixclSpin{to{transform:rotate(360deg)}}' +
      '.ixcl-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:0 0 auto;margin-bottom:10px;}' +
      '.ixcl-src{max-width:100%;flex:1 1 220px;min-width:0;font:inherit;font-size:14px;padding:7px 8px;border:1px solid var(--ix-border,#DDD8CC);border-radius:6px;background:#fff;}' +
      '.ixcl-sp{flex:1 1 auto;}' +
      '.ixcl-pnum{font-size:13px;color:var(--ix-text-mid,#4A5A5A);white-space:nowrap;}' +
      '.ixcl-page{flex:1 1 0;min-height:0;display:flex;align-items:flex-start;justify-content:center;position:relative;}' +
      '.ixcl-page img{max-width:100%;max-height:100%;width:auto;height:auto;display:block;box-shadow:0 4px 14px rgba(0,0,0,.12);background:#fff;user-select:none;-webkit-user-drag:none;}' +
      '.ixcl-page.is-select img{cursor:crosshair;outline:2px dashed #c9a227;}' +
      '.ixcl-box-sel{position:absolute;border:2px solid #c9a227;background:rgba(201,162,39,.15);pointer-events:none;}' +
      '.ixcl-selhint{flex:0 0 auto;margin-bottom:8px;padding:8px 12px;border:1px solid #e5dcc3;border-radius:8px;background:#fffdf6;font-size:14px;}' +
      '.ixcl-list{flex:1;min-height:0;overflow:auto;padding-right:4px;}' +
      '.ixcl-card{border:2px solid var(--ix-border,#DDD8CC);border-radius:8px;margin-bottom:12px;background:#fff;}' +
      '.ixcl-card.is-off{opacity:.55;}' +
      '.ixcl-card.is-sel{border-color:#E07A5F;background:#FDE3DA;box-shadow:0 0 0 4px rgba(224,122,95,.25);}' +   /* HC-P-CL1-4 */
      '.ixcl-card.is-sel .ixcl-ch{border-bottom-color:#f3c4b5;}' +
      '.ixcl-now{padding:2px 10px;border-radius:999px;background:#E07A5F;color:#fff;font-weight:700;font-size:12px;white-space:nowrap;}' +
      '.ixcl-selhint{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-color:#E07A5F !important;background:#FDE3DA !important;}' +
      '.ixcl-step{padding:2px 10px;border-radius:999px;background:#E07A5F;color:#fff;font-weight:700;font-size:13px;white-space:nowrap;}' +
      '.ixcl-page.is-select img{outline:3px dashed #E07A5F !important;}' +
      '.ixcl-ch{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--ix-border-soft,#E8E4DA);font-size:13px;}' +
      '.ixcl-ch input[type=checkbox]{width:18px;height:18px;}' +
      '.ixcl-from{color:var(--ix-text-mid,#4A5A5A);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}' +
      '.ixcl-will{padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap;}' +
      '.ixcl-will--new{background:#e3eefc;color:#1d4f91;}.ixcl-will--upd{background:#fbf1d9;color:#6F5722;}' +
      '.ixcl-will--off{background:#eee;color:#666;}.ixcl-will--ok{background:#dff3ea;color:#1F7A5C;}.ixcl-will--err{background:#fbe3de;color:#A5361F;white-space:normal;}' +
      '.ixcl-cb{display:grid;grid-template-columns:180px 1fr;gap:14px;padding:12px;}' +
      '.ixcl-photo{display:flex;flex-direction:column;gap:6px;align-items:stretch;}' +
      '.ixcl-photo img{width:180px;height:135px;object-fit:cover;border-radius:4px;border:1px solid #ddd;}' +
      '.ixcl-photo img.is-old{opacity:.6;}' +
      '.ixcl-tag{display:flex;align-items:center;gap:6px;font-size:13px;padding:4px 6px;border:1px solid transparent;border-radius:6px;cursor:pointer;}' +
      '.ixcl-tag input{width:16px;height:16px;margin:0;}' +
      '.ixcl-tag.is-chg{border:2px solid var(--ix-changed-border,#C4A35A);box-shadow:0 0 0 3px var(--ix-changed-shadow,rgba(196,163,90,.25));}' +
      '.ixcl-nopic{width:180px;height:135px;display:flex;align-items:center;justify-content:center;background:var(--ix-cream,#FAF9F5);border:1px dashed #ccc;border-radius:4px;color:#888;font-size:13px;}' +
      '.ixcl-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 10px;align-content:start;}' +
      '.ixcl-f{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--ix-text-mid,#4A5A5A);min-width:0;}' +
      '.ixcl-f--wide{grid-column:span 2;}' +
      '.ixcl-f input,.ixcl-f select{font:inherit;font-size:14px;color:var(--ix-text-dark,#1A3A3A);padding:6px 8px;border:1px solid var(--ix-border,#DDD8CC);border-radius:6px;min-width:0;background:#fff;}' +
      '.ixcl-f .is-chg{border:2px solid var(--ix-changed-border,#C4A35A);box-shadow:0 0 0 3px var(--ix-changed-shadow,rgba(196,163,90,.25));}' +
      '.ixcl-wasv{font-size:11px;color:var(--ix-text-light,#7A8A8A);}' +   /* v1.0.9 */
      '.ixcl-was{grid-column:1/-1;font-size:12px;color:var(--ix-text-mid,#4A5A5A);}' +
      '.ixcl-town{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 10px;border-radius:6px;background:#FDF3E1;border:1px solid #E8C98A;font-size:13px;}' +   /* v1.0.8 */
      '.ixcl-bad{grid-column:1/-1;font-size:13px;color:var(--ix-danger,#A5361F);}' +
      '.ixcl-warn{color:#8a6a12;}' +
      '.ixcl-note,.ixcl-empty,.ixcl-wait{font-size:14px;color:var(--ix-text-mid,#4A5A5A);padding:10px 0;}' +
      '.ixcl-err{font-size:14px;color:var(--ix-danger,#A5361F);padding:6px 0;}' +
      '.ixcl-foot{display:flex;align-items:center;gap:14px;padding:14px 24px;border-top:1px solid var(--ix-border-soft,#E8E4DA);}' +
      '.ixcl-ft{font-size:15px;}';
    document.head.appendChild(st);
  }

  /* v1.0.12 — the drafting job's entry: the panel's own verdicts, with no panel. */
  function plan(o) {
    o = o || {};
    var keep = L, out = [];
    try {
      var j = o.existing || {};
      L = { rows: [{ issueName: o.issueName || '' }], src: 0, cards: [], seq: 0,
            ex: { loading: false, items: j.items || [], options: j.options || {}, titles: j.titles || [], err: '' } };
      (o.items || []).forEach(function (x) { L.cards.push(card(x, { issueName: o.issueName || '', pdfPage: x.pdfPage }, x.pdfPage)); });
      rematch();
      var idx = {}; L.cards.forEach(function (c, i) { idx[c.key] = i; });
      L.cards.forEach(function (c, i) {
        var mine = !!(c.match && c.match.mine), w = will(c), upd = mine ? updBody(c, '') : null;
        out.push({ i: i, name: String(c.cur.address || '').trim(), act: !c.on ? 'skip' : mine ? 'upd' : 'new', dupOf: c.dupOf ? idx[c.dupOf] : null,
                   problems: problems(c), will: w.t,
                   match: c.match ? { id: c.match.id, name: String((c.match.fd || {}).name || ''), mine: mine, titles: c.match.titles || [] } : null,
                   card: JSON.parse(JSON.stringify(c.cur)), printed: c.printed, agent: c.agent, pdfPage: c.pdfPage,
                   create: newFields(c, ''), update: upd && Object.keys(upd.fields).length ? upd : null, upToDate: !!(upd && !Object.keys(upd.fields).length) });
      });
    } finally { L = keep; }
    return out;
  }
  function send(body) {
    var url = cfg().makeStudio; if (!url) return Promise.reject(new Error('TA_CONFIG.makeStudio (Scenario G) is not set'));
    return postJson(url, body);
  }

  /* v1.0.13 — Finish on a draft: the panel on its print page, with its one card. */
  function openDraft(o) {
    o = o || {};
    var d = o.draft || {}, data = d.data || {};
    if (!data.x || !data.pdfUrl || !data.pdfPage) { toast('This draft has no print page to open, so it cannot open here.', 'err'); return false; }
    var row = { id: d.allocId || 'draft', type: 're-page', pdfUrl: data.pdfUrl, pdfPage: data.pdfPage,
                issueName: data.issueName || d.printIssue || '', name: data.rowName || '' };
    if (!open({ rows: [row], startId: row.id, onFinished: o.onFinished })) return false;
    /* The card reads the Listing Phase options (phaseIdFor), so it is made once the RE list has answered. */
    var mine = L, tries = 0;
    (function add() {
      if (L !== mine) return;
      if (L.ex.loading && tries++ < 300) { setTimeout(add, 100); return; }
      var c = card(data.x, row, data.pdfPage);
      c.draftId = d.id;
      L.cards.push(c);
      rematch(); draw();
    })();
    return true;
  }

  window.InbxCreateListings = { open: open, openDraft: openDraft, close: function () { close(true); }, version: VERSION, plan: plan, send: send, loadExisting: loadExisting };
  console.log(TAG, 'ready');
})();
