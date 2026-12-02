/* ix-print-ads-v1.0.16.js
   v1.0.16 (2 Dec 2026, Ad Maker Build S7 · Step 3): THE PRINT ADS TABLE GETS A DONE COLUMN. JS + CSS v1.0.9.
     · table(rows, { done }) — the board (ta-cadence-board v0.7.46) passes done(row) → the Done cell (its own tick,
       staged and saved by the board like Hide). The column sits before the chevron. A click on that cell does not
       open the row. A saved Done print ad leaves this table for the board's Done band.
   ════════════════════════════════════════════════════════════════
   INBXIFY ix series — PRINT ADS INVENTORY (shared)
   v1.0.15 (2 Dec 2026, Ad Maker Build S7 · Step 1, Jeff: "build" on the canvas "Ad Maker S7 · Text ads from print"):
     TWO THINGS FOR AD MAKER, NOTHING ON THE ALLOCATOR CHANGES.
     · IxPrintAds.checks(taId?) answers every saved Allocator row of the title (ix-content GET /print-ads/checks), each
       with its box, pdfUrl, page and task (the request ids its Make a task made). Ad Maker finds the row behind a
       Text ad request with it. taId defaults to TA_CONFIG.taItemId.
     · IxPrintAds.cut(run, w) cuts the boxed ad from a page drawn READ_PAGE_W wide (the Allocator draws 900, too
       small for a text ad's fine print), at most w wide. run = { pdfUrl, pdfPage, page, box }. Answers a JPEG data URL.
     HARDCODING: HC-P-AMS7-1 READ_PAGE_W 2000 (the page width a print ad is read at).
   v1.0.14 (1 Dec 2026, Jeff ruled C): NO HEADSHOTS CUT FROM PRINT. Print headshots are small, often circles, and carry
     backgrounds; a real one from the customer is better (asked for through the publisher: Ask-the-Publisher-Scoping
     v0.1). The Headshot line, Adjust and the faces in the AI answer are gone from the Allocator, and so is the summary
     line. v1.0.13's headshot code is left switched off (HEADSHOTS = false) rather than torn out, so the page is unchanged
     if the ruling changes. ix-content v1.5.1's /customers/headshot routes stay; a headshot the publisher sends can use them.
   v1.0.13 (1 Dec 2026, Jeff approved the headshot mockup: "build"; "why not also 'both'?"): A HEADSHOT FROM THE AD.
     · The box-finding AI call also answers faces: each person's photo inside the ad. When there is one, a Headshot line
       sits under Make a task: the cut picture, "Save as the customer's headshot" (ticked when the customer has none),
       or "Replace the headshot on file" beside the one on file (unticked). Two or more people: Person 1, Person 2 …
       and Both (All for three or more), one picture holding them all; Both is picked first.
     · Adjust: draw a box round the face on the page instead (a green box; the ad's box is left alone).
     · The cut is square, with room round the face, from the page drawn 3200 px wide (HS_PAGE_W, HC-P-AMS6-25).
     · On Submit, after the row is saved: the picture goes to Uploadcare, then ix-content v1.5.1 writes it to
       CUSTOMERS · headshot and reads it back. A failed headshot leaves the row saved and says so.
     · The saved summary has a Headshot line: the one on file, or "None on the customer" with Add a headshot, which
       opens the form ready to draw the box.
     Needs ix-content v1.5.1 (GET/POST /customers/headshot) and TA_CONFIG.uploadcarePublicKey.
   v1.0.12 (1 Dec 2026, Jeff: "I don't like how it first displays ... Banner and Sidebar already gold, then after a few
     seconds ... Text Ad. I'd rather it just be nothing gold to start"): a row that has not been saved opens with no chip
     picked and "Reading the ad to guess the shapes…". The guess is put in once, when the AI answers (or from the name if
     the AI cannot answer or the page cannot be read). A chip picked while it reads is kept; the guess does not replace it.
   v1.0.11 (1 Dec 2026, seen in Chrome on WLN p.7, an "Ask an Expert!" column): the name-only guess called it a display ad.
     The box-finding AI call now also answers kind: "display" or "text" (mostly words: expert columns, listings, business
     cards). Until you touch a chip, its answer sets the guess: text → Text ad; display → Banner and Sidebar. The name
     check (TEXT_HINT) stays as the first guess while the AI reads.
   v1.0.10 (1 Dec 2026, Jeff approved the task-ticks mockup: "build"): MAKE A TASK PICKS ITS SHAPES.
     · Under "Make a task" sit three chips, Banner · Sidebar · Text ad; any mix. A picked chip has the gold "will save"
       border. My guess is picked in advance with a one-line reason: a display ad gets Banner and Sidebar; a block that
       is mostly words (Expert Contributors and the like, TEXT_HINT, HC-P-AMS6-23) gets Text ad. Picking a chip ticks
       Make a task; Submit needs at least one chip when it is ticked.
     · The saved summary's "Make a task" opens the same chips with "Make N jobs" and cancel, and makes only those jobs.
     · The summary and the row say which shapes the task made.

   v1.0.7 (30 Nov 2026) — CREATE MAKES A USABLE CUSTOMER. Jeff: does Create mine a website and make a real record?
     It sent only the name. Now Create (1) reads the boxed ad, cut from the page at print sharpness, for the business
     name, website, phone, email, address and city/state/zip (one call to the page's Anthropic proxy, claude-sonnet-5-5),
     then (2) runs the Clients tab's own Add client path without its form (client-manager v1.4.17, CmQuickCreate): the
     website read, the logo and brand colours, Scenario 111, Scenario 114. The row then says what was filled and what
     did not happen. Without client-manager v1.4.17 it falls back to the name-only create. HC-P-AMS6-22 the read prompt.

   v1.0.6 (30 Nov 2026) — seen in Chrome: a Submitted row whose tile had since been removed from the customer's tab
     tried to save onto that removed tile ("That tile is no longer on the customer's Print ads tab"). It now starts
     as A new ad. The button says "Submit" (it no longer opens the next row).

   v1.0.5 (30 Nov 2026) — Jeff, Test 20 on Wyckoff:
     · Submit no longer opens the next row ("I had to go back. That's not a good look"). The row stays open, says
       "\u2713 Saved" with the time, and its Checked cell shows the tick.
     · A Submitted row opened again no longer offers its own tile as "Same ad: add <this issue>". Its tile is shown as
       "This ad, on file" and picked; Keep says it is already on that tile.

   v1.0.4 (30 Nov 2026) — Jeff on the Allocator rows, and a retired model:
     · Print ads have a table of their own (alloc.table, drawn by ta-cadence-board v0.7.44 under the main table):
       Pg · Customer · tag · Checked · chevron. The whole row opens it. The customer shows once (the name intake read
       when it is New); what intake read is inside the opened row. No "Open" / "To check" words: an empty Checked cell,
       then the same green check as the Asset exists column once Submitted.
     · Every print ad starts with a box: the AI's, else one sized from the ad's size (full, half, third, quarter,
       eighth) in the middle of the page, to drag into place. HC-P-AMS6-21 those sizes.
     · The box finder's model: claude-sonnet-4-5 was retired on 30 Nov 2026 (every call answered 404); now
       claude-sonnet-5-5, which found the Got Rubbish quarter-page ad on the test title exactly (HC-P-AMS6-19).

   v1.0.3 (30 Nov 2026) — seen in Chrome: Ad Maker v4.12.45 stopped with "IxPrintAds.thumb is not a function" when it
   listed the customer's print ads; thumb (a picture of a tile's boxed ad) and label (the issues it ran in) are now exposed.

   v1.0.2 (30 Nov 2026) — seen in Chrome: a Submitted row's label said "Matched" even when you had picked the customer;
   it now says "Saved". Sizes read "full page", "quarter page" (intake writes "full", "quarter") on the tiles and in the task note.

   v1.0.1 (30 Nov 2026) — seen in Chrome on the test title: the page's hidden customer list held one row with no id, so
   the Customer list offered only "Not a customer". The customers now come from ix-sales GET /customers?publisher=
   (the publisher's customers, the list the Ads board uses), joined with any on the page. The publisher is read as Ad
   Maker reads it: TA_CONFIG.publisherId, else #title-admin-id[data-pub], else the customer list. CSS v1.0.1.

   v1.0.0 (30 Nov 2026, Ad Maker Build S6) — rulings (Jeff, 30 Nov, mockup "Print ads into inventory" v0.1):
     · ALLOCATOR. Each print ad row (type print-ad) opens underneath: the page with a suggested box round the ad (drag
       or redraw it), the customer (best guess from the name intake read, or New with "Create"), "Same ad as one already
       on file?" (that customer's tiles, with the match picked when the picture is plainly the same), Keep on the
       customer's Print ads tab, Make a task (banner, then sidebar). Submit saves that row only and opens the next one.
     · CLIENT PAGE. A Print ads tab: one tile per ad, newest first, each naming every issue it ran in. Tick and Remove
       takes tiles off the customer only (the checks stay). "Make an ad from this" opens Ad Maker for the customer.
     · Stored in ix-content (D1), never Webflow: GET /print-ads/checks, GET /print-ads, POST /print-ads/submit,
       POST /print-ads/remove (ix-content v1.5.0, schema v1.6.0).
     · "Same ad" compares pictures, never names across customers: the customer is settled first, then the boxed ad's
       fingerprint (64-bit dHash) is compared with that customer's tiles only. Close = picked for you; nearly = you are
       asked; far = A new ad.
     · The suggested box: a full-page ad starts as the whole page; any ad is then located by one call to the page's
       Anthropic proxy (TA_CONFIG.anthropicProxy) with the page picture, the name intake read and the size. Nothing is
       saved until you Submit, and Keep needs a box.
     · A task is two ad requests through ix-sales POST /ads/request (banner and sidebar), which land in 01 Not started
       on the Task list and close when Ad Maker saves the job.
     · A new customer is made through the page's create path (TA_CONFIG.clientManagerWebhook, Scenario 111), name only.
   NEEDS: ix-pdf-pager v1.1.0 (page pictures), TA_CONFIG.contentUrl (ix-content v1.5.0), TA_CONFIG.salesUrl (tasks),
   TA_CONFIG.anthropicProxy (suggested box; optional), TA_CONFIG.clientManagerWebhook + titleSlug (Create; optional),
   the page's .customers-wrapper list (customers, with data-id, data-name, data-publisher-id). CSS ix-print-ads-v1.0.0.css.
   HARDCODING (provisional): HC-P-AMS6-17 the fingerprint thresholds (≤10 bits the same ad, ≤20 ask, above that a new
   ad); HC-P-AMS6-18 the task's shapes (banner, then sidebar) and its note; HC-P-AMS6-19 the AI model and prompt for the
   suggested box; HC-P-AMS6-20 the words on both surfaces.
   ════════════════════════════════════════════════════════════════ */
/* v1.0.9 (1 Dec 2026, seen in Chrome): Edit this row on a saved row said "Already on its tile" twice (the same-ad line and
   the Keep tick). The same-ad line is left out when the row is already on its own tile; nothing else changed.
   v1.0.8 (30 Nov 2026, Jeff on NJ Antiques p.20: "it still makes it look like you should submit again ... I don't really
   know what these two different pictures are"): A SAVED ROW SHOWS WHAT WAS SAVED, NOT THE FORM.
   · After Submit, and whenever a saved row is opened, the panel is a summary: the page with the saved box (no handles),
     then Customer, Ad (which tile, and how many issues it has run in) and Task, each with its own link. No Submit, no
     tick boxes. "Edit this row" opens the form with the saved answers and a cancel that goes back to the summary.
   · Same ad is decided quietly (Jeff: "match it automatically and only ask when I'm unsure"): close to a tile on file
     (FP_SAME) adds the issue to it; far from all (over FP_ASK) starts a new tile; in between the form asks, with
     Compare, a full-screen viewer of this ad beside the tile on file, and Same ad / A new ad.
   · "Make a task" in the summary makes the banner and sidebar jobs on its own, without sending the row again.
   The two pictures in v1.0.7 were the same-ad choice: the row's own tile and "A new ad". They are gone. */
(function () {
  'use strict';
  if (window.IxPrintAds) return;
  var VERSION = '1.0.16', TAG = '[ix-print-ads v' + VERSION + ']';
  var FP_SAME = 10, FP_ASK = 20;                                         // HC-P-AMS6-17
  var TASK_SHAPES = ['banner', 'sidebar'];                               // HC-P-AMS6-18: the guess for a display ad
  var SHAPES = [['banner', 'Banner'], ['sidebar', 'Sidebar'], ['text', 'Text ad']];   // v1.0.10: the chips (ix-sales /ads/request shapes)
  var TEXT_HINT = /expert|contributor|directory|listing|classified|text\b|business card|professional/i;   // v1.0.10 · HC-P-AMS6-23
  var BOX_MODEL = 'claude-sonnet-5-5';   // v1.0.4: claude-sonnet-4-5 retired 30 Nov 2026                                   // HC-P-AMS6-19
  var PAGE_W = 900, READ_PAGE_W = 2000, TILE_W = 420, HS_PAGE_W = 3200, HS_MAX = 1200;   // v1.0.13 · HC-P-AMS6-25
  var HEADSHOTS = false;   // v1.0.14: Jeff ruled C, 1 Dec 2026 (no headshots cut from print)
  var W = {                                                              // HC-P-AMS6-20
    toCheck: 'To check', open: 'Open', checked: '\u2713 Submitted', kept: 'kept', taskMade: 'task made', notCust: 'Not a customer',
    matched: 'Matched', saved: 'Saved', guess: 'Best guess', isNew: 'New', created: 'New \u00b7 created', picked: 'You picked',
    custLabel: 'Customer', newCust: 'New customer\u2026', create: 'Create \u201c{n}\u201d', creating: 'Creating {n}\u2026',
    sameQ: 'Same ad as one already on file?', sameSure: 'Looks the same as the tile picked below. Pick another if not.',
    sameAsk: 'Not sure: it looks close to a tile below, but not the same. Pick one, or A new ad.',
    sameNone: 'Does not look like any ad on file. Pick a tile if it is one.', sameWait: 'Comparing with the ads on file\u2026',
    savedNow: '\u2713 Saved at {t}. It stays here; open another row when you are ready.', ownTile: 'This ad, on file', ownSub: 'Saved from this row', keepOwn: 'Already on its tile ({t})',
    newAd: 'A new ad', newAdSub: 'Starts a new tile', sameSub: 'Same ad: add {i}',
    keep: 'Keep on the customer\u2019s Print ads tab', keepAdd: 'Adds {i} to the {t} tile', keepNew: 'A new tile: {i}, page {p}',
    keepNoCust: 'No customer picked', keepCreate: 'Create the customer first', keepNoBox: 'Draw the box round the ad first',
    task: 'Make a task', taskSub: 'Jobs in 01 Not started, with this page as the source',
    guessDisplay: 'My guess: a display ad, so a banner and a sidebar. Change the chips if not.',
    guessText: 'My guess: mostly words, so a text ad for The Find. Change the chips if not.', guessWait: 'Reading the ad to guess the shapes\u2026',
    pickShape: 'Pick at least one shape for the task, or untick Make a task.', makeN: 'Make {n} job{s}',
    hsSave: 'Save as the customer\u2019s headshot', hsReplace: 'Replace the headshot on file', hsSub: 'Found in the ad \u00b7 cut at full size, {w} \u00d7 {h}',
    hsReplaceSub: 'Left as it is unless you tick this', hsAdjust: 'Adjust', hsDrawing: 'Draw a box round the face on the page.', hsCutting: 'Cutting the headshot\u2026',
    hsOnFile: 'On file', hsThis: 'This ad', hsPerson: 'Person {n}', hsBoth: 'Both', hsAll: 'All', hsYours: 'Your box',
    sumHs: 'Headshot', sumHsOn: 'On the customer', sumHsNone: 'None on the customer', sumHsAdd: 'Add a headshot', sumHsWait: 'Reading\u2026',
    hsSaved: 'Headshot saved to the customer.', hsFail: 'The row is saved, but the headshot was not: {m}', hsSaving: 'Saving the headshot\u2026',
    taskDone: 'Task already made ({d})', submit: 'Submit', submitting: 'Saving\u2026', cancel: 'cancel',
    submitNote: 'Submit saves this row only.', pageWait: 'Opening the page\u2026', boxAi: 'Finding the ad on the page\u2026',
    boxHint: 'Drag the box or its corners to fit the ad, or draw a new one.', boxNone: 'Draw a box round the ad.',
    boxBy: { ai: 'Suggested box', size: 'Suggested box', guess: 'Move me onto the ad', you: 'Your box', saved: 'Saved box' },
    readAt: 'Read at intake:', colPg: 'Pg', colCust: 'Customer', colChk: 'Checked', colDone: 'Done', title: 'Print ads', titleSub: 'in page order \u00b7 open one to box it and settle the customer',
    progress: '{d} of {n} print ads checked', noNext: 'All print ads on this issue are checked.',
    tabTitle: 'Print ads', tabSub: 'one tile per ad, newest first \u00b7 when the same ad runs again, its issue is added to the tile',
    tabNone: 'No print ads kept for this customer yet. They are kept from the Allocator on the Print Issues tab.',
    ranIn: 'Ran in: {i}', remove: 'Remove {n} from the inventory', removeOff: 'Remove selected', removeAsk: 'Remove {n}? It stays in the print issue.',
    yes: 'Remove', makeAd: 'Make an ad from this', select: 'Select', loading: 'Reading the print ads\u2026',
    noStore: 'TA_CONFIG.contentUrl is not on this page, so the print ads inventory cannot be read.',
    // v1.0.8 · the saved summary and the quiet same-ad decision
    sumSavedNow: '\u2713 Saved at {t}', sumSaved: '\u2713 Saved {d}', sumCust: 'Customer', sumAd: 'Ad', sumTask: 'Task',
    sumNotCust: 'Not a customer', sumNotKept: 'Not kept on a Print ads tab', sumNewTile: 'A new tile on the Print ads tab',
    sumSameTile: 'Same ad as one on file: added to its tile', sumRan: 'Ran in {n}: {i}', sumNoTask: 'None made',
    sumTaskMade: 'Made {d}: {s}', sumEdit: 'Edit this row', sumEditNote: 'Nothing else to do on this row.', change: 'Change',
    viewPage: 'See the page larger', makeTask: 'Make a task', makingTask: 'Making the task\u2026',
    autoSame: 'Same ad as the {t} tile: {i} is added to it.', autoNew: 'A new ad: it starts a new tile.',
    autoNone: 'The first print ad kept for this customer: it starts their first tile.',
    askQ: 'Is this the same ad as one on file?', askSub: 'It looks close to the {t} tile, but not the same.',
    compare: 'Compare', sameBtn: 'Same ad', newBtn: 'A new ad', askNeed: 'Compare first, then pick Same ad or A new ad.',
    cmpTitle: 'Same ad?', cmpThis: 'This ad: {i}, page {p}', cmpFile: 'On file: {t}', cmpWait: 'Cutting the ad at full size\u2026',
    pickedSay: { same: 'You said: same ad as the {t} tile.', 'new': 'You said: a new ad.' }, editCancel: 'cancel'
  };

  // ── small helpers ─────────────────────────────────────────────
  function cfg() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function norm(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(llc|inc|co|the|corp|ltd|pc|pllc)\b/g, ' ').replace(/[^a-z0-9]+/g, ''); }
  function words(s) { return String(s || '').toLowerCase().replace(/&/g, ' ').split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2 && !/^(llc|inc|the|and|corp|ltd|pllc)$/.test(w); }); }
  function token() {
    return new Promise(function (res) {
      var n = 0;
      (function wait() {
        var ms = window.$memberstackDom;
        if (ms && ms.getMemberCookie) { Promise.resolve(ms.getMemberCookie()).then(function (t) { res(t || ''); }, function () { res(''); }); return; }
        if (++n > 40) { res(''); return; }
        setTimeout(wait, 150);
      })();
    });
  }
  function base() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function api(path, body) {
    var u = base(); if (!u) return Promise.reject(new Error(W.noStore));
    return token().then(function (t) {
      return fetch(u + path, { method: body ? 'POST' : 'GET', headers: Object.assign({ Authorization: 'Bearer ' + t }, body ? { 'Content-Type': 'application/json' } : {}),
        body: body ? JSON.stringify(body) : undefined, credentials: 'omit', ixQuiet: !body });
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status));
        return j;
      });
    });
  }
  function salesApi(path, body) {
    var u = String(cfg().salesUrl || '').replace(/\/+$/, '');
    if (!u) return Promise.reject(new Error('TA_CONFIG.salesUrl (ix-sales) is not on this page, so the task cannot be made.'));
    return token().then(function (t) {
      return fetch(u + path, { method: 'POST', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'omit' });
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || j.ok === false) throw new Error((j && j.error) || ('ix-sales answered HTTP ' + r.status));
        return j;
      });
    });
  }

  // ── customers (ix-sales' list for the publisher, the page's list, and any made here) ───────────
  var MADE = [], SALES_CUST = null, SALES_CUST_ERR = '';
  function loadSalesCustomers() {
    if (SALES_CUST || SALES_CUST === 'wait') return;
    var u = String(cfg().salesUrl || '').replace(/\/+$/, ''), pub = publisherId();
    if (!u || !pub) { SALES_CUST = []; return; }
    SALES_CUST = 'wait';
    token().then(function (t) { return fetch(u + '/customers?publisher=' + encodeURIComponent(pub), { headers: { Authorization: 'Bearer ' + t }, credentials: 'omit', ixQuiet: true }); })
      .then(function (r) { return r.json(); })
      .then(function (j) { SALES_CUST = (j && j.customers) || []; if (!j || j.ok === false) SALES_CUST_ERR = (j && j.error) || 'ix-sales did not list the customers.'; Object.keys(A.E).forEach(function (k) { var e = A.E[k]; if (e && !Object.keys(e.changed || {}).length && !e.made && !e.saving) delete A.E[k]; }); if (A.rerender) A.rerender(); })
      .catch(function (e) { SALES_CUST = []; SALES_CUST_ERR = (e && e.message) || String(e); });
  }
  function customers() {
    var out = [], seen = {};
    loadSalesCustomers();
    if (Array.isArray(SALES_CUST)) SALES_CUST.forEach(function (c) { if (/^[0-9a-f]{24}$/.test(c.id || '') && !seen[c.id]) { seen[c.id] = 1; out.push({ id: c.id, name: String(c.name || '').trim() }); } });
    Array.prototype.forEach.call(document.querySelectorAll('.customers-wrapper'), function (el) {
      var id = el.getAttribute('data-id') || '', name = el.getAttribute('data-name') || '';
      if (!/^[0-9a-f]{24}$/.test(id) || seen[id]) return; seen[id] = 1;
      out.push({ id: id, name: name.trim() });
    });
    MADE.forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; out.push(c); } });
    return out.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }
  function publisherId() {
    if (cfg().publisherId) return String(cfg().publisherId);
    var tae = document.querySelector('#title-admin-id[data-pub]'), tp = tae ? String(tae.getAttribute('data-pub') || '').trim() : '';
    if (/^[0-9a-f]{24}$/.test(tp)) return tp;
    var el = document.querySelector('.customers-wrapper[data-publisher-id]'), p = el ? String(el.getAttribute('data-publisher-id') || '').trim() : '';
    return /^[0-9a-f]{24}$/.test(p) ? p : '';
  }
  function custName(id) { var c = customers().filter(function (x) { return x.id === id; })[0]; return c ? c.name : ''; }
  // Matched: the same name once folded. Best guess: one name starts the other, or most of the words agree. Else New.
  function guessCustomer(read) {
    var k = norm(read); if (!k) return { id: '', how: 'none' };
    var cs = customers(), best = null, bestScore = 0;
    for (var i = 0; i < cs.length; i++) {
      var ck = norm(cs[i].name); if (!ck) continue;
      if (ck === k) return { id: cs[i].id, how: 'matched' };
      var s = 0;
      if (Math.min(ck.length, k.length) >= 6 && (ck.indexOf(k) === 0 || k.indexOf(ck) === 0)) s = 0.9;
      else {
        var a = words(read), b = words(cs[i].name), hit = 0;
        a.forEach(function (w) { if (b.indexOf(w) > -1) hit++; });
        if (a.length && b.length) s = hit / Math.max(a.length, b.length);
      }
      if (s > bestScore) { bestScore = s; best = cs[i]; }
    }
    if (best && bestScore >= 0.6) return { id: best.id, how: 'guess' };
    return { id: '', how: 'new' };
  }

  // ── pictures: page, crop, fingerprint ─────────────────────────
  var PAGES = {};   // url|page|w → Promise<data URL>
  function pageImg(url, page, w) {
    var k = url + '|' + page + '|' + w;
    if (!PAGES[k]) {
      if (!window.IxPdfPager || !IxPdfPager.render) return Promise.reject(new Error('ix-pdf-pager v1.1.0 is not on this page, so the print page cannot be shown.'));
      PAGES[k] = IxPdfPager.render(url, page, w).catch(function (e) { delete PAGES[k]; throw e; });
    }
    return PAGES[k];
  }
  function loadImg(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('The page picture did not load.')); }; i.src = src; }); }
  function cropCanvas(img, box, maxW) {
    var sx = box.x * img.naturalWidth, sy = box.y * img.naturalHeight, sw = box.w * img.naturalWidth, sh = box.h * img.naturalHeight;
    var k = Math.min(1, (maxW || sw) / sw), cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(sw * k)); cv.height = Math.max(1, Math.round(sh * k));
    cv.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    return cv;
  }
  function crop(url, page, box, w) {
    return pageImg(url, page, PAGE_W).then(loadImg).then(function (img) { return cropCanvas(img, box, w || TILE_W).toDataURL('image/jpeg', 0.85); });
  }
  // 64-bit difference hash of the boxed ad, 16 hex digits.
  function fingerprint(img, box) {
    var c = cropCanvas(img, box), s = document.createElement('canvas'); s.width = 9; s.height = 8;
    var x = s.getContext('2d'); x.drawImage(c, 0, 0, 9, 8);
    var d = x.getImageData(0, 0, 9, 8).data, g = [], bits = '';
    for (var i = 0; i < 72; i++) g.push(d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114);
    for (var r = 0; r < 8; r++) for (var col = 0; col < 8; col++) bits += g[r * 9 + col] > g[r * 9 + col + 1] ? '1' : '0';
    var hex = ''; for (var b = 0; b < 64; b += 4) hex += parseInt(bits.substr(b, 4), 2).toString(16);
    return hex;
  }
  function fpDist(a, b) {
    if (!a || !b || a.length !== 16 || b.length !== 16) return 99;
    var n = 0; for (var i = 0; i < 16; i++) { var v = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (v) { n += v & 1; v >>= 1; } }
    return n;
  }

  // ── the suggested box ─────────────────────────────────────────
  var SIZE_BOX = { full: { x: 0.02, y: 0.02, w: 0.96, h: 0.96 } };
  var SIZE_WH = { half: [0.94, 0.47], third: [0.62, 0.47], quarter: [0.47, 0.47], eighth: [0.47, 0.24], sixth: [0.31, 0.47] };   // HC-P-AMS6-21
  function sizeGuess(sz) { var wh = SIZE_WH[sz] || [0.5, 0.5]; return { x: (1 - wh[0]) / 2, y: (1 - wh[1]) / 2, w: wh[0], h: wh[1] }; }
  function aiBox(dataUrl, read, size) {
    var proxy = cfg().anthropicProxy; if (!proxy) return Promise.resolve(null);
    var b64 = String(dataUrl).split(',')[1] || '';
    var ask = 'This is one page of a printed local magazine. Find the advertisement for "' + read + '"' + (size ? ' (a ' + size + ' ad)' : '') +
      '. Answer ONLY with JSON ' + (HEADSHOTS ? '{"x":0.0,"y":0.0,"w":0.0,"h":0.0,"found":true,"kind":"display","faces":[{"x":0.0,"y":0.0,"w":0.0,"h":0.0}]}' : '{"x":0.0,"y":0.0,"w":0.0,"h":0.0,"found":true,"kind":"display"}') + ': the ad\u2019s outer edge as fractions of the page width and height, ' +
      'x and y from the top left. ' + (HEADSHOTS ? 'faces lists each person\u2019s photo (head and shoulders) inside that ad only, as fractions of the page; [] when there is no person. ' : '') +
      'x and y from the top left. kind is "text" when the ad is mostly words (an expert column, an advice piece, a listing or business-card block), ' +
      'else "display" (pictures, logo, an offer). If no such ad is on the page, answer {"found":false}.';
    return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: BOX_MODEL, max_tokens: 400,
      system: 'You locate advertisements on magazine pages. You answer ONLY with JSON, no prose, no code fences.',
      messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }, { type: 'text', text: ask }] }] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var t = j && j.content && j.content[0] && j.content[0].text || '';
        var m = t.match(/\{[\s\S]*\}/); if (!m) return null;
        var o = JSON.parse(m[0]); if (!o || o.found === false) return null;
        var bx = clampBox(o); if (bx && (o.kind === 'text' || o.kind === 'display')) bx.kind = o.kind;   // v1.0.11
        if (bx) bx.faces = (Array.isArray(o.faces) ? o.faces : []).map(function (q) { return clampFace(q); }).filter(Boolean).slice(0, 6);   // v1.0.13
        return bx;
      }).catch(function (e) { console.warn(TAG, 'suggested box:', e && e.message); return null; });
  }
  function clampFace(q) {   // v1.0.13: a face may be small
    var x = +(q && q.x), y = +(q && q.y), w = +(q && q.w), h = +(q && q.h);
    if (![x, y, w, h].every(isFinite) || w < 0.01 || h < 0.01) return null;
    x = Math.max(0, Math.min(0.99, x)); y = Math.max(0, Math.min(0.99, y));
    return { x: x, y: y, w: Math.min(w, 1 - x), h: Math.min(h, 1 - y) };
  }
  function clampBox(o) {
    var x = +o.x, y = +o.y, w = +o.w, h = +o.h;
    if (![x, y, w, h].every(isFinite) || w < 0.03 || h < 0.03) return null;
    x = Math.max(0, Math.min(0.97, x)); y = Math.max(0, Math.min(0.97, y));
    w = Math.min(w, 1 - x); h = Math.min(h, 1 - y);
    return { x: x, y: y, w: w, h: h };
  }

  // ════════════════════════════════════════════════════════════
  //  ALLOCATOR
  // ════════════════════════════════════════════════════════════
  var A = { checks: {}, tiles: [], loaded: false, loading: false, err: '', open: null, E: {}, rows: [], rerender: null, root: null };
  function loadAlloc() {
    if (A.loaded || A.loading) return;
    var ta = cfg().taItemId, pub = publisherId();
    if (!base() || !ta) { A.err = W.noStore; return; }
    A.loading = true;
    Promise.all([api('/print-ads/checks?taId=' + encodeURIComponent(ta)), pub ? api('/print-ads?publisherId=' + encodeURIComponent(pub)) : Promise.resolve({ tiles: [] })])
      .then(function (r) {
        A.checks = {}; (r[0].rows || []).forEach(function (c) { A.checks[c.allocId] = c; });
        A.tiles = r[1].tiles || []; A.loaded = true; A.loading = false; A.err = '';
        if (A.rerender) A.rerender();
      })
      .catch(function (e) { A.loading = false; A.err = (e && e.message) || String(e); if (A.rerender) A.rerender(); });
  }
  function rowOf(id) { return A.rows.filter(function (r) { return r.id === id; })[0] || null; }
  function tilesOf(custId) { return A.tiles.filter(function (t) { return t.customerId === custId; }); }
  function tileLabel(t) {
    var seen = {}, names = [];
    (t.runs || []).slice().reverse().forEach(function (r) { var n = r.issueName || r.issueKey || ''; if (n && !seen[n]) { seen[n] = 1; names.push(n); } });
    return names.join(' \u00b7 ') || 'On file';
  }
  var SIZE_W = { full: 'full page', half: 'half page', third: 'third page', quarter: 'quarter page', eighth: 'eighth page' };
  function sizeWord(s) { s = String(s || '').toLowerCase(); return SIZE_W[s] || s; }
  function issueOf(r) { return r.issueName || r.source || 'this issue'; }
  function isTextAd(r) { return TEXT_HINT.test([r.customer, r.name, r.adSize, r.kind, r.type].join(' ')); }   // v1.0.10
  function guessShapes(r) { return isTextAd(r) ? ['text'] : TASK_SHAPES.slice(); }
  function shapeWords(list) { return (list || []).map(function (k) { var x = SHAPES.filter(function (p) { return p[0] === k; })[0]; return x ? x[1].toLowerCase() : k; }).join(', '); }
  function chipsHtml(r, e, dis) {   // v1.0.10: Banner · Sidebar · Text ad
    return '<div class="ixpa-chips">' + SHAPES.map(function (p) {
      var on = e.shapes.indexOf(p[0]) > -1;
      return '<button type="button" class="ixpa-chipx' + (on ? ' on' : '') + '" data-ixpa="shape" data-v="' + p[0] + '" data-id="' + esc(r.id) + '" aria-pressed="' + on + '"' + (dis ? ' disabled' : '') + '>' + (on ? '\u2713 ' : '') + esc(p[1]) + '</button>';
    }).join('') + '</div>';
  }
  function taskNote(r, shapes) { return 'From the print ad: ' + issueOf(r) + ', page ' + (r.page || '') + (r.adSize ? ' (' + sizeWord(r.adSize) + ')' : '') + '. Made on the Allocator.' + (shapes.indexOf('text') > -1 ? ' Text ad: its words are on that page.' : ''); }
  function editOf(r) {
    var e = A.E[r.id]; if (e) return e;
    var c = A.checks[r.id];
    if (c) e = { cust: c.customerId || '', how: c.customerId ? 'saved' : 'none', keep: !!c.keep, task: !!(c.task && c.task.requestIds && c.task.requestIds.length),
      taskDone: !!(c.task && c.task.requestIds && c.task.requestIds.length), same: c.keep && c.adId && A.tiles.some(function (t) { return t.id === c.adId; }) ? c.adId : (c.keep ? '' : null), box: c.box || null, boxBy: c.box ? 'saved' : '', fromCheck: true };
    else {
      var g = guessCustomer(r.customer || r.name);
      e = { cust: g.id, how: g.how, keep: false, task: false, same: null, box: null, boxBy: '' };
      e.keep = !!g.id;
    }
    e.shapes = c && c.task && c.task.shapes && c.task.shapes.length ? c.task.shapes.slice() : (c ? guessShapes(r) : []); e.shapesGuess = !(c && c.task && c.task.shapes);   // v1.0.10
    e.shapesWait = !c;   // v1.0.12: a new row waits for the AI's guess before any chip is picked
    e.orig = JSON.stringify({ cust: e.cust, keep: e.keep, task: e.task, same: e.same, box: e.box });
    e.changed = {};
    A.E[r.id] = e; return e;
  }
  function chipOf(e) {
    if (e.made) return ['ok', W.created];
    if (e.changed.cust) return e.cust ? ['ok', W.picked] : ['plain', W.notCust];
    if (e.how === 'saved') return e.cust ? ['ok', W.saved] : ['plain', W.notCust];
    if (e.how === 'matched') return e.cust ? ['ok', W.matched] : ['plain', W.notCust];
    if (e.how === 'guess') return ['gold', W.guess];
    if (e.how === 'new') return e.cust ? ['ok', W.picked] : ['new', W.isNew];
    return ['plain', W.notCust];
  }
  // The row's right-hand cell: customer, chip, status, and the button that opens it.
  function cell(r) {
    if (!A.loaded) loadAlloc();
    var e = editOf(r), ch = chipOf(e), c = A.checks[r.id], open = A.open === r.id;
    var name = e.cust ? custName(e.cust) || (c && c.customerName) || '' : (e.how === 'new' && !e.made ? (r.customer || r.name) : '');
    var st = c ? W.checked + (c.keep ? ' \u00b7 ' + W.kept : '') + (c.task && c.task.requestIds && c.task.requestIds.length ? ' \u00b7 ' + W.taskMade : '') : (open ? W.open : W.toCheck);
    return '<button type="button" class="ixpa-cell ix-own' + (open ? ' on' : '') + '" data-ixpa="toggle" data-id="' + esc(r.id) + '" aria-expanded="' + open + '">' +
      '<span class="ixpa-cn">' + esc(name || '\u2014') + '</span><span class="ixpa-chip ixpa-chip--' + ch[0] + '">' + esc(ch[1]) + '</span>' +
      '<span class="ixpa-st' + (c ? ' ixpa-st--done' : open ? ' ixpa-st--open' : '') + '">' + esc(st) + '</span>' +
      '<span class="ixpa-chev">' + (open ? '\u25B4' : '\u25BE') + '</span></button>';
  }
  // v1.0.4 · the print ads' own table (the board puts it under its main table)
  function table(rows, o) {   // v1.0.16: o.done(row) → the board's Done cell
    if (!A.loaded) loadAlloc();
    A.rows = rows || A.rows; var dn = o && typeof o.done === 'function' ? o.done : null, cols = dn ? 6 : 5;
    var h = '<div class="ixpa-tw ix-own"><div class="ixpa-twh"><b>' + esc(W.title) + '</b><span class="ixpa-note">' + esc(W.titleSub) + '</span><span class="ixpa-sp"></span>' + progressHtml() + '</div>';
    if (A.err) h += '<div class="ixpa-err" style="padding:8px 14px">' + esc(A.err) + '</div>';
    h += '<table class="ixpa-t"><colgroup><col class="ixpa-c-pg"><col class="ixpa-c-cu"><col class="ixpa-c-tg"><col class="ixpa-c-ck">' + (dn ? '<col class="ixpa-c-dn">' : '') + '<col class="ixpa-c-cv"></colgroup>' +
      '<thead><tr><th>' + esc(W.colPg) + '</th><th>' + esc(W.colCust) + '</th><th></th><th class="ixpa-ckh">' + esc(W.colChk) + '</th>' + (dn ? '<th class="ixpa-dnh">' + esc(W.colDone) + '</th>' : '') + '<th></th></tr></thead><tbody>';
    A.rows.forEach(function (r) {
      var e = editOf(r), ch = chipOf(e), c = A.checks[r.id], open = A.open === r.id;
      var name = e.cust ? (custName(e.cust) || (c && c.customerName) || '') : (r.customer || r.name || '');
      h += '<tr class="ixpa-row' + (open ? ' on' : '') + '" data-ixpa="toggle" data-id="' + esc(r.id) + '" tabindex="0" aria-expanded="' + open + '">' +
        '<td class="ixpa-pgc">' + esc(r.page == null ? '' : r.page) + '</td>' +
        '<td class="ixpa-cuc"><span class="ixpa-cn">' + esc(name || '\u2014') + '</span></td>' +
        '<td><span class="ixpa-chip ixpa-chip--' + ch[0] + '">' + esc(ch[1]) + '</span></td>' +
        '<td class="ixpa-ckc">' + (c ? '<span class="ixcb-ax-dot ixpa-dot" role="img" aria-label="Checked" title="Checked' + (c.keep ? ', kept on the customer' : '') + '">\u2713</span>' : '') + '</td>' +
        (dn ? '<td class="ixpa-dnc ixpa-dn">' + dn(r) + '</td>' : '') +
        '<td class="ixpa-cvc">' + (open ? '\u25B4' : '\u25BE') + '</td></tr>';
      if (open) h += '<tr class="ixpa-tr"><td colspan="' + cols + '"><div class="ixpa-panel ix-own" data-ixpa-panel="' + esc(r.id) + '"></div></td></tr>';
    });
    return h + '</tbody></table></div>';
  }
  function isOpen(id) { return A.open === id; }
  function panelRow(r, span) {
    return '<tr class="ixpa-tr"><td colspan="' + span + '"><div class="ixpa-panel ix-own" data-ixpa-panel="' + esc(r.id) + '"></div></td></tr>';
  }
  // Called by the board after every redraw, with its print-ad rows in page order.
  function after(root, rows, rerender) {
    A.root = root; A.rerender = rerender; A.rows = rows || A.rows;
    var head = root && root.querySelector('[data-ixpa-progress]');
    if (head) head.textContent = progressText();
    if (!A.open) return;
    var el = root && root.querySelector('[data-ixpa-panel="' + cssEsc(A.open) + '"]');
    if (el) paintPanel(el, rowOf(A.open));
  }
  function progressText() { var n = A.rows.length, d = A.rows.filter(function (r) { return A.checks[r.id]; }).length; return fill(W.progress, { d: d, n: n }); }
  function progressHtml() { return A.rows.length ? '<span class="ixpa-prog" data-ixpa-progress>' + esc(progressText()) + '</span>' : ''; }
  function cssEsc(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  function paintPanel(el, r) {
    if (!el || !r) return;
    var e = editOf(r), pdf = r.pdfUrl, pg = r.pdfPage || r.page || 1;
    if (!e.pageState) {
      e.pageState = 'wait';
      pageImg(pdf, pg, PAGE_W).then(function (src) {
        e.pageSrc = src; e.pageState = 'ok';
        return loadImg(src).then(function (img) { e.img = img; if (!e.box) suggest(r, e); else afterBox(r, e); });
      }).catch(function (err) { e.pageState = 'err'; e.pageErr = (err && err.message) || String(err); guessDone(r, e); }).then(function () { repaint(r.id); });
    }
    if (A.checks[r.id] && !e.editing) { el.innerHTML = summaryHtml(r, e); return; }   // v1.0.8
    el.innerHTML = panelHtml(r, e);
    wireBox(el, r, e);
  }
  function repaint(id) {
    if (A.open !== id || !A.root) return;
    var el = A.root.querySelector('[data-ixpa-panel="' + cssEsc(id) + '"]');
    if (el) paintPanel(el, rowOf(id));
  }
  function guessDone(r, e) {   // v1.0.12: the guess goes in once
    if (!e.shapesWait) return; e.shapesWait = false;
    if (e.shapesGuess) e.shapes = e.kindAi ? (e.kindAi === 'text' ? ['text'] : TASK_SHAPES.slice()) : guessShapes(r);
  }
  function suggest(r, e) {
    var sz = String(r.adSize || '').toLowerCase();
    if (SIZE_BOX[sz]) { e.box = Object.assign({}, SIZE_BOX[sz]); e.boxBy = 'size'; }
    e.aiBusy = true; repaint(r.id);
    aiBox(e.pageSrc, r.customer || r.name, sz).then(function (b) {
      e.aiBusy = false;
      if (b && b.kind) { var kd = b.kind; delete b.kind; e.kindAi = kd; }   // v1.0.11
      if (b && b.faces && HEADSHOTS) { var fs = b.faces; delete b.faces; if (fs.length && !e.hsBox) { e.faces = fs; hsPick(r, e, fs.length > 1 ? 'all' : 0); } }   // v1.0.13
      guessDone(r, e);   // v1.0.12
      if (b && e.boxBy !== 'you') { e.box = b; e.boxBy = 'ai'; }
      else if (!e.box) { e.box = sizeGuess(sz); e.boxBy = 'guess'; }   // v1.0.4: every ad starts with a box
      afterBox(r, e); repaint(r.id);
    });
  }
  // Once there is a box: its fingerprint, and the same-ad answer for the chosen customer.
  function afterBox(r, e) {
    if (!e.img || !e.box) return;
    try { e.fp = fingerprint(e.img, e.box); } catch (x) { e.fp = null; }
    if (e.changed.same || e.fromCheck) return;
    e.sameNear = null;   // v1.0.8: a moved box asks afresh
    var ts = e.cust ? tilesOf(e.cust) : [];
    var best = null, bd = 99;
    ts.forEach(function (t) { var d = fpDist(e.fp, t.fp); if (d < bd) { bd = d; best = t; } });
    e.sameDist = bd;
    e.same = best && bd <= FP_SAME ? best.id : (ts.length ? '' : null);
    e.sameNote = !ts.length ? '' : bd <= FP_SAME ? W.sameSure : bd <= FP_ASK ? W.sameAsk : W.sameNone;
    if (best && bd > FP_SAME && bd <= FP_ASK) e.sameNear = best.id;
  }
  function tileHas(t, allocId) { return (t.runs || []).some(function (x) { return x.allocId === allocId; }); }
  function tileThumb(t, cb) {
    var r = t.runs && t.runs[0]; if (!r || !r.pdfUrl || !r.box) return;
    if (t._thumb) return;
    t._thumb = 'wait';
    crop(r.pdfUrl, r.pdfPage || r.page || 1, r.box, 120).then(function (src) { t._thumb = src; cb(); }).catch(function () { t._thumb = 'err'; });
  }

  function panelHtml(r, e) {
    var cs = customers(), c = A.checks[r.id], h = '';
    // left: the page and the box
    h += '<div class="ixpa-l">';
    if (e.pageState === 'ok') {
      h += '<div class="ixpa-pg' + (e.hsDraw ? ' ixpa-pg--hs' : '') + '" data-ixpa-pg><img src="' + e.pageSrc + '" alt="Page ' + esc(r.page || '') + '" draggable="false">';
      if (e.hsBox && !e.hsDraw) h += '<div class="ixpa-hsb" style="left:' + (e.hsBox.x * 100) + '%;top:' + (e.hsBox.y * 100) + '%;width:' + (e.hsBox.w * 100) + '%;height:' + (e.hsBox.h * 100) + '%"></div>';   // v1.0.13
      if (e.box) h += '<div class="ixpa-bx' + (e.boxBy === 'you' ? ' you' : '') + '" style="left:' + (e.box.x * 100) + '%;top:' + (e.box.y * 100) + '%;width:' + (e.box.w * 100) + '%;height:' + (e.box.h * 100) + '%">' +
        '<i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i><span>' + esc(W.boxBy[e.boxBy] || W.boxBy.ai) + '</span></div>';
      h += '</div><div class="ixpa-note">' + esc(e.aiBusy ? W.boxAi : e.box ? W.boxHint : W.boxNone) + ' <button type="button" class="ixpa-lk" data-ixpa="open-page" data-id="' + esc(r.id) + '">See the page larger</button></div>';
    } else if (e.pageState === 'err') h += '<div class="ixpa-err">' + esc(e.pageErr) + '</div>';
    else h += '<div class="ixpa-pg ixpa-pg--wait">' + esc(W.pageWait) + '</div>';
    h += '</div>';

    // right: customer, same ad, keep, task, submit
    var ch = chipOf(e), newName = r.customer || r.name;
    h += '<div class="ixpa-r">' + (e.savedAt ? '<div class="ixpa-ok">' + esc(fill(W.savedNow, { t: e.savedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) })) + '</div>' : '') + '<div class="ixpa-note">' + esc(W.readAt) + ' <b>' + esc(r.customer || r.name || '') + '</b>' + (r.adSize ? ' \u00b7 ' + esc(sizeWord(r.adSize)) : '') + ' \u00b7 page ' + esc(r.page == null ? '' : r.page) + '</div>';
    h += '<div class="ixpa-f"><span class="ixpa-lbl">' + esc(W.custLabel) + '</span><div class="ixpa-row">';
    h += '<select class="ixpa-sel' + (e.changed.cust ? ' ixpa-dirty' : '') + '" data-ixpa-in="cust" data-id="' + esc(r.id) + '" aria-label="Customer for page ' + esc(r.page || '') + '">';
    h += '<option value="">' + esc(W.notCust) + '</option>';
    cs.forEach(function (x) { h += '<option value="' + esc(x.id) + '"' + (x.id === e.cust ? ' selected' : '') + '>' + esc(x.name) + '</option>'; });
    h += '<option value="__new"' + (!e.cust && e.how === 'new' ? ' selected' : '') + '>' + esc(W.newCust) + '</option></select>';
    h += '<span class="ixpa-chip ixpa-chip--' + ch[0] + '">' + esc(ch[1]) + '</span>';
    if (!e.cust && e.how === 'new') {
      h += e.creating ? ''
        : '<button type="button" class="ixpa-btn2" data-ixpa="create" data-id="' + esc(r.id) + '">' + esc(fill(W.create, { n: newName })) + '</button>';
    }
    h += '</div>' + (e.createNote ? '<div class="ixpa-note">' + esc(e.createNote) + '</div>' : '') + (e.custErr ? '<div class="ixpa-err">' + esc(e.custErr) + '</div>' : '') + '</div>';

    var ts = e.cust ? tilesOf(e.cust) : [];
    if (e.cust && e.keep) h += sameHtml(r, e, ts);   // v1.0.8: decided quietly; asks only when unsure
    var canKeep = !!e.cust, keepWhy = !e.cust ? (e.how === 'new' ? W.keepCreate : W.keepNoCust) : !e.box ? W.keepNoBox : '';
    var sameT = e.same ? ts.filter(function (t) { return t.id === e.same; })[0] : null;
    var keepSub = keepWhy || (sameT && tileHas(sameT, r.id) ? fill(W.keepOwn, { t: tileLabel(sameT) }) : sameT ? fill(W.keepAdd, { i: issueOf(r), t: tileLabel(sameT) }) : fill(W.keepNew, { i: issueOf(r), p: r.page || '' }));
    h += '<label class="ixpa-tick' + (e.changed.keep ? ' ixpa-dirty' : '') + (canKeep ? '' : ' off') + '"><input type="checkbox" data-ixpa-in="keep" data-id="' + esc(r.id) + '"' +
      (e.keep && canKeep ? ' checked' : '') + (canKeep ? '' : ' disabled') + '><span><b>' + esc(W.keep) + '</b><small>' + esc(keepSub) + '</small></span></label>';
    var taskDone = c && c.task && c.task.requestIds && c.task.requestIds.length;
    h += '<label class="ixpa-tick' + (e.changed.task ? ' ixpa-dirty' : '') + (canKeep && !taskDone ? '' : ' off') + '"><input type="checkbox" data-ixpa-in="task" data-id="' + esc(r.id) + '"' +
      ((e.task || taskDone) && canKeep ? ' checked' : '') + (canKeep && !taskDone ? '' : ' disabled') + '><span><b>' + esc(W.task) + '</b><small>' +
      esc(taskDone ? fill(W.taskDone, { d: String(c.task.at || c.checkedAt || '').slice(0, 10) }) + ': ' + shapeWords(c.task.shapes || TASK_SHAPES) : W.taskSub) + '</small></span></label>';
    if (HEADSHOTS) h += hsHtml(r, e);   // v1.0.13; off in v1.0.14
    if (canKeep && !taskDone) h += '<div class="ixpa-tasks">' + chipsHtml(r, e, false) + (e.shapesGuess ? '<div class="ixpa-note">' + esc(e.shapesWait ? W.guessWait : (e.kindAi ? e.kindAi === 'text' : isTextAd(r)) ? W.guessText : W.guessDisplay) + '</div>' : '') + '</div>';   // v1.0.10

    h += '<div class="ixpa-act"><button type="button" class="ixpa-btn" data-ixpa="submit" data-id="' + esc(r.id) + '"' + (e.saving ? ' disabled' : '') + '>' +
      esc(e.saving ? W.submitting : W.submit) + '</button><button type="button" class="ixpa-lk" data-ixpa="cancel" data-id="' + esc(r.id) + '">' + esc(W.cancel) + '</button>' +
      '<span class="ixpa-note">' + esc(W.submitNote) + '</span></div>';
    if (e.err) h += '<div class="ixpa-err">' + esc(e.err) + '</div>';
    h += '</div>';
    return h;
  }

  // the box: drag inside to move, a corner to resize, anywhere else on the page to draw a new one
  function wireBox(el, r, e) {
    var pg = el.querySelector('[data-ixpa-pg]'); if (!pg) return;
    pg.addEventListener('mousedown', function (ev) {
      if (ev.button !== 0) return; ev.preventDefault();
      var R = pg.getBoundingClientRect(), fx = function (x) { return Math.max(0, Math.min(1, (x - R.left) / R.width)); }, fy = function (y) { return Math.max(0, Math.min(1, (y - R.top) / R.height)); };
      var hnd = ev.target.getAttribute && ev.target.getAttribute('data-h'), inBox = ev.target.closest && ev.target.closest('.ixpa-bx');
      var hsMode = !!e.hsDraw;   // v1.0.13: drawing the headshot box leaves the ad's box alone
      var x0 = fx(ev.clientX), y0 = fy(ev.clientY), b0 = e.box && !hsMode ? Object.assign({}, e.box) : null, mode = hsMode ? 'd' : hnd ? 'h' : inBox && b0 ? 'm' : 'd';
      var bx = hsMode ? null : pg.querySelector('.ixpa-bx');
      if (mode === 'd') { if (bx) bx.remove(); bx = document.createElement('div'); bx.className = hsMode ? 'ixpa-hsb' : 'ixpa-bx you'; pg.appendChild(bx); }
      function draw(b) { bx.style.left = b.x * 100 + '%'; bx.style.top = b.y * 100 + '%'; bx.style.width = b.w * 100 + '%'; bx.style.height = b.h * 100 + '%'; }
      var cur = b0;
      function mv(m) {
        var x = fx(m.clientX), y = fy(m.clientY);
        if (mode === 'd') cur = { x: Math.min(x0, x), y: Math.min(y0, y), w: Math.abs(x - x0), h: Math.abs(y - y0) };
        else if (mode === 'm') cur = { x: Math.max(0, Math.min(1 - b0.w, b0.x + x - x0)), y: Math.max(0, Math.min(1 - b0.h, b0.y + y - y0)), w: b0.w, h: b0.h };
        else {
          var L = b0.x, T = b0.y, Rr = b0.x + b0.w, B = b0.y + b0.h;
          if (hnd.indexOf('w') > -1) L = Math.min(x, Rr - 0.02); if (hnd.indexOf('e') > -1) Rr = Math.max(x, L + 0.02);
          if (hnd.indexOf('n') > -1) T = Math.min(y, B - 0.02); if (hnd.indexOf('s') > -1) B = Math.max(y, T + 0.02);
          cur = { x: L, y: T, w: Rr - L, h: B - T };
        }
        draw(cur);
      }
      function up() {
        document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
        if (hsMode) { if (cur && cur.w >= 0.01 && cur.h >= 0.01) { e.hsDraw = false; e.hsBox = cur; e.hsWhich = 'you'; e.hsSave = null; hsCut(r, e); } else repaint(r.id); return; }   // v1.0.13
        if (!cur || cur.w < 0.02 || cur.h < 0.02) { repaint(r.id); return; }
        e.box = cur; e.boxBy = 'you'; e.changed.box = true; afterBox(r, e); repaint(r.id);
      }
      document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
    });
  }

  function nextOpen(id) {
    var i = A.rows.map(function (r) { return r.id; }).indexOf(id);
    for (var k = i + 1; k < A.rows.length; k++) if (!A.checks[A.rows[k].id]) return A.rows[k].id;
    for (var j = 0; j < i; j++) if (!A.checks[A.rows[j].id]) return A.rows[j].id;
    return null;
  }
  // ── v1.0.13 · the headshot ────────────────────────────────────
  var HS = {};   // customer id → '<url>' | '' | 'wait' | 'err'
  function hsOf(cust, cb) {
    if (!cust) return '';
    if (HS[cust] == null) { HS[cust] = 'wait'; api('/customers/headshot?id=' + encodeURIComponent(cust)).then(function (j) { HS[cust] = j.headshot || ''; if (cb) cb(); }).catch(function () { HS[cust] = 'err'; if (cb) cb(); }); }
    return HS[cust];
  }
  function unionBox(list) {
    var L = 1, T = 1, R = 0, B = 0; list.forEach(function (q) { L = Math.min(L, q.x); T = Math.min(T, q.y); R = Math.max(R, q.x + q.w); B = Math.max(B, q.y + q.h); });
    return { x: L, y: T, w: R - L, h: B - T };
  }
  function squareOf(b, img) {   // square, with room round the face (30%), kept on the page
    var W0 = img.naturalWidth, H0 = img.naturalHeight, cx = (b.x + b.w / 2) * W0, cy = (b.y + b.h / 2) * H0;
    var side = Math.min(Math.max(b.w * W0, b.h * H0) * 1.3, W0, H0), x = Math.max(0, Math.min(W0 - side, cx - side / 2)), y = Math.max(0, Math.min(H0 - side, cy - side / 2));
    return { x: x / W0, y: y / H0, w: side / W0, h: side / H0 };
  }
  function hsPick(r, e, which) {
    e.hsWhich = which;
    e.hsBox = which === 'all' ? unionBox(e.faces || []) : which === 'you' ? e.hsBox : (e.faces || [])[which] || null;
    hsCut(r, e);
  }
  function hsCut(r, e) {
    if (!e.hsBox) return;
    var seq = (e.hsSeq || 0) + 1; e.hsSeq = seq; e.hsSrc = ''; e.hsCutting = true; repaint(r.id);
    pageImg(r.pdfUrl, r.pdfPage || r.page || 1, HS_PAGE_W).then(loadImg).then(function (img) {
      if (e.hsSeq !== seq) return;
      var cv = cropCanvas(img, squareOf(e.hsBox, img), HS_MAX);
      e.hsSrc = cv.toDataURL('image/jpeg', 0.92); e.hsSize = cv.width + ' \u00d7 ' + cv.height; e.hsCutting = false;
      if (e.hsSave == null) { var on = hsOf(e.cust, function () { if (e.hsSave == null) { e.hsSave = !HS[e.cust]; } repaint(r.id); }); if (on !== 'wait') e.hsSave = !on; }
      repaint(r.id);
    }).catch(function (x) { if (e.hsSeq !== seq) return; e.hsCutting = false; e.hsErr = (x && x.message) || String(x); repaint(r.id); });
  }
  function hsHtml(r, e) {
    if (!e.cust || !(e.hsBox || e.hsDraw)) return '';
    var on = hsOf(e.cust, function () { repaint(r.id); }), has = on && on !== 'wait' && on !== 'err';
    var h = '<div class="ixpa-hs' + (e.hsSave ? ' ixpa-dirty' : '') + '">';
    if (e.hsDraw) return h + '<span class="ixpa-note">' + esc(W.hsDrawing) + '</span> <button type="button" class="ixpa-lk" data-ixpa="hs-cancel" data-id="' + esc(r.id) + '">' + esc(W.cancel) + '</button></div>';
    if (has) h += '<span class="ixpa-hsp"><img src="' + esc(on) + '-/scale_crop/112x112/" alt=""><small>' + esc(W.hsOnFile) + '</small></span><span class="ixpa-hsar">\u2192</span>';
    h += '<span class="ixpa-hsp">' + (e.hsSrc ? '<img src="' + e.hsSrc + '" alt="">' : '<i></i>') + (has ? '<small>' + esc(W.hsThis) + '</small>' : '') + '</span>';
    h += '<label class="ixpa-hst"><input type="checkbox" data-ixpa-in="hs" data-id="' + esc(r.id) + '"' + (e.hsSave ? ' checked' : '') + (e.hsSrc ? '' : ' disabled') + '><span><b>' + esc(has ? W.hsReplace : W.hsSave) + '</b><small>' +
      esc(e.hsCutting ? W.hsCutting : e.hsErr ? e.hsErr : has ? W.hsReplaceSub : fill(W.hsSub, { w: (e.hsSize || '').split(' ')[0], h: (e.hsSize || '').split(' ').pop() })) + '</small></span></label>';
    h += '<button type="button" class="ixpa-lk" data-ixpa="hs-adjust" data-id="' + esc(r.id) + '">' + esc(W.hsAdjust) + '</button>';
    var fs = e.faces || [];
    if (fs.length > 1 || e.hsWhich === 'you') {
      h += '<div class="ixpa-chips ixpa-hsc">';
      fs.forEach(function (q, i) { h += '<button type="button" class="ixpa-chipx' + (e.hsWhich === i ? ' on' : '') + '" data-ixpa="hs-pick" data-v="' + i + '" data-id="' + esc(r.id) + '">' + esc(fill(W.hsPerson, { n: i + 1 })) + '</button>'; });
      if (fs.length > 1) h += '<button type="button" class="ixpa-chipx' + (e.hsWhich === 'all' ? ' on' : '') + '" data-ixpa="hs-pick" data-v="all" data-id="' + esc(r.id) + '">' + esc(fs.length > 2 ? W.hsAll : W.hsBoth) + '</button>';
      if (e.hsWhich === 'you') h += '<button type="button" class="ixpa-chipx on" disabled>' + esc(W.hsYours) + '</button>';
      h += '</div>';
    }
    return h + '</div>';
  }
  function hsUpload(dataUrl, name) {
    var key = cfg().uploadcarePublicKey || cfg().uploadcareKey; if (!key) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing.'));
    return fetch(dataUrl).then(function (x) { return x.blob(); }).then(function (blob) {
      var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', key); fd.append('UPLOADCARE_STORE', '1'); fd.append('file', blob, name);
      return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd });
    }).then(function (x) { if (!x.ok) throw new Error('Uploadcare answered ' + x.status + '.'); return x.json(); })
      .then(function (d) { if (!d || !d.file) throw new Error('Uploadcare returned no file.'); return (cfg().uploadcareBase || 'https://ucarecdn.com').replace(/\/$/, '') + '/' + d.file + '/'; });
  }
  function hsSaveNow(r, e, cust) {   // after the row is saved
    if (!e.hsSave || !e.hsSrc || !cust) return Promise.resolve(null);
    var name = ((custName(cust) || 'customer') + ' headshot.jpg').replace(/[^A-Za-z0-9._ -]+/g, '-');
    return hsUpload(e.hsSrc, name).then(function (u) { return api('/customers/headshot', { customerId: cust, url: u }); })
      .then(function (j) { HS[cust] = j.headshot; return { ok: true }; })
      .catch(function (x) { return { ok: false, msg: (x && x.message) || String(x) }; });
  }
  // ── v1.0.8 · the same-ad line in the form ─────────────────────
  function sameHtml(r, e, ts) {
    var h = '<div class="ixpa-f">';
    if (!e.box) return h + '<span class="ixpa-note">' + esc(W.keepNoBox) + '</span></div>';
    if (e.img && e.fp == null && ts.length) return h + '<span class="ixpa-note">' + esc(W.sameWait) + '</span></div>';
    var byId = function (id) { return ts.filter(function (t) { return t.id === id; })[0] || null; };
    if (e.changed.same) {
      var pt = e.same ? byId(e.same) : null;
      h += '<span class="ixpa-note">' + esc(pt ? fill(W.pickedSay.same, { t: tileLabel(pt) }) : W.pickedSay['new']) + '</span>';
      if (ts.length) h += ' <button type="button" class="ixpa-lk" data-ixpa="compare" data-id="' + esc(r.id) + '">' + esc(W.compare) + '</button>';
      return h + '</div>';
    }
    if (e.sameNear) {
      var nt = byId(e.sameNear); if (nt) tileThumb(nt, function () { repaint(r.id); });
      return h + '<div class="ixpa-ask"><span class="ixpa-th">' + (nt && nt._thumb && nt._thumb.indexOf('data:') === 0 ? '<img src="' + nt._thumb + '" alt="">' : '') + '</span>' +
        '<span class="ixpa-tt"><b>' + esc(W.askQ) + '</b><small>' + esc(fill(W.askSub, { t: nt ? tileLabel(nt) : '' })) + '</small></span>' +
        '<button type="button" class="ixpa-btn2" data-ixpa="compare" data-id="' + esc(r.id) + '">' + esc(W.compare) + '</button></div></div>';
    }
    var st = e.same ? byId(e.same) : null;
    if (st && tileHas(st, r.id)) return '';   // v1.0.9: the Keep tick already says it
    h += '<span class="ixpa-note">' + esc(st ? (tileHas(st, r.id) ? fill(W.keepOwn, { t: tileLabel(st) }) : fill(W.autoSame, { t: tileLabel(st), i: issueOf(r) })) : ts.length ? W.autoNew : W.autoNone) + '</span>';
    if (ts.length) h += ' <button type="button" class="ixpa-lk" data-ixpa="compare" data-id="' + esc(r.id) + '">' + esc(W.compare) + '</button>';
    return h + '</div>';
  }
  // ── v1.0.8 · the full-screen Compare viewer ───────────────────
  var CMP = null;
  function closeCompare() { if (CMP && CMP.el) CMP.el.remove(); CMP = null; document.removeEventListener('keydown', cmpKey); }
  function cmpKey(ev) { if (ev.key === 'Escape') closeCompare(); }
  function openCompare(r, e) {
    if (!e.box) return;
    var ts = tilesOf(e.cust); if (!ts.length) return;
    var pick = e.sameNear || e.same || ts[0].id;
    closeCompare();
    var el = document.createElement('div'); el.className = 'ix-overlay ixpa-cmpo';
    CMP = { el: el, r: r, e: e, tile: pick };
    document.body.appendChild(el); document.addEventListener('keydown', cmpKey);
    el.addEventListener('click', function (ev) { if (ev.target === el) closeCompare(); });
    var mine = '', theirs = {};
    function draw() {
      if (!CMP || CMP.el !== el) return;
      var t = ts.filter(function (x) { return x.id === CMP.tile; })[0] || ts[0], tr = t.runs && t.runs[0];
      var h = '<div class="ix-modal ixpa-cmp" role="dialog" aria-modal="true" aria-label="' + esc(W.cmpTitle) + '"><div class="ix-modal-head"><div class="ix-modal-title-block"><div class="ix-modal-title">' + esc(W.cmpTitle) + '</div>' +
        '<div class="ix-modal-sub">' + esc(custName(e.cust)) + '</div></div><button type="button" class="ix-btn ix-btn--ghost ix-btn--icon ixpa-cmpx" aria-label="Close">\u00d7</button></div>' +
        '<div class="ix-modal-body"><div class="ixpa-cmpg"><figure><figcaption>' + esc(fill(W.cmpThis, { i: issueOf(r), p: r.page || '' })) + '</figcaption>' +
        (mine ? '<img src="' + mine + '" alt="This ad">' : '<div class="ixpa-note">' + esc(W.cmpWait) + '</div>') + '</figure>' +
        '<figure><figcaption>' + esc(fill(W.cmpFile, { t: tileLabel(t) })) + '</figcaption>' +
        (theirs[t.id] ? '<img src="' + theirs[t.id] + '" alt="The ad on file">' : '<div class="ixpa-note">' + esc(tr && tr.box ? W.cmpWait : 'This tile has no saved picture.') + '</div>') + '</figure></div>';
      if (ts.length > 1) {
        h += '<div class="ixpa-cmpts">';
        ts.forEach(function (x) { h += '<button type="button" class="ixpa-tile' + (x.id === t.id ? ' on' : '') + '" data-cmp-tile="' + esc(x.id) + '"><span class="ixpa-th">' + (x._thumb && x._thumb.indexOf('data:') === 0 ? '<img src="' + x._thumb + '" alt="">' : '') + '</span><span class="ixpa-tt"><b>' + esc(tileLabel(x)) + '</b></span></button>'; });
        h += '</div>';
      }
      h += '</div><div class="ix-modal-footer"><button type="button" class="ix-btn ix-btn--ghost ixpa-cmpx">' + esc(W.cancel) + '</button><div class="ix-modal-footer-right">' +
        '<button type="button" class="ix-btn ix-btn--secondary" data-ixpa="same" data-id="' + esc(r.id) + '" data-v="">' + esc(W.newBtn) + '</button>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-ixpa="same" data-id="' + esc(r.id) + '" data-v="' + esc(t.id) + '">' + esc(W.sameBtn) + '</button></div></div></div>';
      el.innerHTML = h;
      Array.prototype.forEach.call(el.querySelectorAll('.ixpa-cmpx'), function (b) { b.addEventListener('click', closeCompare); });
      Array.prototype.forEach.call(el.querySelectorAll('[data-cmp-tile]'), function (b) { b.addEventListener('click', function () { CMP.tile = b.getAttribute('data-cmp-tile'); load(); draw(); }); });
    }
    function load() {
      var t = ts.filter(function (x) { return x.id === CMP.tile; })[0], tr = t && t.runs && t.runs[0];
      if (t && tr && tr.pdfUrl && tr.box && !theirs[t.id]) crop(tr.pdfUrl, tr.pdfPage || tr.page || 1, tr.box, 1400).then(function (src) { theirs[t.id] = src; draw(); }).catch(function () {});
    }
    draw(); load();
    pageImg(r.pdfUrl, r.pdfPage || r.page || 1, 2000).then(loadImg).then(function (img) { mine = cropCanvas(img, e.box, 1400).toDataURL('image/jpeg', 0.9); draw(); }).catch(function () {});
  }
  // ── v1.0.8 · the saved summary ────────────────────────────────
  function summaryHtml(r, e) {
    var c = A.checks[r.id], h = '<div class="ixpa-l">';
    if (e.pageState === 'ok') {
      h += '<div class="ixpa-pg ixpa-pg--ro"><img src="' + e.pageSrc + '" alt="Page ' + esc(r.page || '') + '" draggable="false">';
      if (c.box) h += '<div class="ixpa-bx ixpa-bx--ro" style="left:' + (c.box.x * 100) + '%;top:' + (c.box.y * 100) + '%;width:' + (c.box.w * 100) + '%;height:' + (c.box.h * 100) + '%"></div>';
      h += '</div><div class="ixpa-note"><button type="button" class="ixpa-lk" data-ixpa="open-page" data-id="' + esc(r.id) + '">' + esc(W.viewPage) + '</button></div>';
    } else if (e.pageState === 'err') h += '<div class="ixpa-err">' + esc(e.pageErr) + '</div>';
    else h += '<div class="ixpa-pg ixpa-pg--wait">' + esc(W.pageWait) + '</div>';
    h += '</div><div class="ixpa-r">';
    h += '<div class="ixpa-ok">' + esc(e.savedAt ? fill(W.sumSavedNow, { t: e.savedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) })
      : fill(W.sumSaved, { d: String(c.checkedAt || '').slice(0, 10) })) + '</div>';
    var name = c.customerId ? (custName(c.customerId) || c.customerName || '') : '';
    var t = c.adId ? A.tiles.filter(function (x) { return x.id === c.adId; })[0] : null;
    var issues = t ? tileLabel(t) : '', n = t ? (function () { var seen = {}, k = 0; (t.runs || []).forEach(function (x) { var q = x.issueName || x.issueKey || x.allocId; if (!seen[q]) { seen[q] = 1; k++; } }); return k; })() : 0;
    var adLine = !c.keep || !c.customerId ? W.sumNotKept : (t && (t.runs || []).length > 1 ? W.sumSameTile : W.sumNewTile);
    var tk = c.task && c.task.requestIds && c.task.requestIds.length ? c.task : null;
    h += '<dl class="ixpa-sum">';
    h += '<dt>' + esc(W.sumCust) + '</dt><dd>' + esc(name || W.sumNotCust) + '</dd><dd class="ixpa-sa"><button type="button" class="ixpa-lk" data-ixpa="edit" data-id="' + esc(r.id) + '">' + esc(W.change) + '</button></dd>';
    h += '<dt>' + esc(W.sumAd) + '</dt><dd>' + esc(adLine) + (t ? '<small>' + esc(fill(W.sumRan, { n: n + (n === 1 ? ' issue' : ' issues'), i: issues })) + '</small>' : '') + '</dd>' +
      '<dd class="ixpa-sa"><button type="button" class="ixpa-lk" data-ixpa="edit" data-id="' + esc(r.id) + '">' + esc(W.change) + '</button></dd>';
    if (!tk && e.taskOpen && c.customerId) {   // v1.0.10: the chips, then Make N jobs
      var nn = e.shapes.length;
      h += '<dt>' + esc(W.sumTask) + '</dt><dd>' + chipsHtml(r, e, !!e.tasking) + '</dd><dd class="ixpa-sa">' + (e.tasking ? '<span class="ixpa-note">' + esc(W.makingTask) + '</span>' :
        '<button type="button" class="ixpa-btn2" data-ixpa="task-now" data-id="' + esc(r.id) + '"' + (nn ? '' : ' disabled') + '>' + esc(fill(W.makeN, { n: nn, s: nn === 1 ? '' : 's' })) + '</button> <button type="button" class="ixpa-lk" data-ixpa="task-cancel" data-id="' + esc(r.id) + '">' + esc(W.cancel) + '</button>') + '</dd>';
    } else
    h += '<dt>' + esc(W.sumTask) + '</dt><dd>' + esc(tk ? fill(W.sumTaskMade, { d: String(tk.at || '').slice(0, 10), s: shapeWords(tk.shapes) }) : W.sumNoTask) + '</dd><dd class="ixpa-sa">' +
      (tk || !c.customerId ? '' : '<button type="button" class="ixpa-lk" data-ixpa="task-open" data-id="' + esc(r.id) + '">' + esc(W.makeTask) + '</button>') + '</dd>';
    if (HEADSHOTS && c.customerId) {   // v1.0.13: the headshot on the customer (off in v1.0.14)
      var hon = hsOf(c.customerId, function () { repaint(r.id); }), hhas = hon && hon !== 'wait' && hon !== 'err';
      h += '<dt>' + esc(W.sumHs) + '</dt><dd>' + (hhas ? '<span class="ixpa-hsp ixpa-hsp--s"><img src="' + esc(hon) + '-/scale_crop/80x80/" alt=""></span> ' + esc(W.sumHsOn) : esc(hon === 'wait' ? W.sumHsWait : W.sumHsNone)) + '</dd><dd class="ixpa-sa">' +
        (hon === 'wait' ? '' : '<button type="button" class="ixpa-lk" data-ixpa="hs-add" data-id="' + esc(r.id) + '">' + esc(hhas ? W.change : W.sumHsAdd) + '</button>') + '</dd>';
    }
    h += '</dl>';
    if (e.err) h += '<div class="ixpa-err">' + esc(e.err) + '</div>';
    h += '<div class="ixpa-note ixpa-sumf">' + esc(W.sumEditNote) + ' <button type="button" class="ixpa-lk" data-ixpa="edit" data-id="' + esc(r.id) + '">' + esc(W.sumEdit) + '</button></div>';
    return h + '</div>';
  }
  // ── v1.0.8 · Make a task from the summary, without sending the row's answers again ──
  function makeTask(r, e) {
    var c = A.checks[r.id], pub = publisherId();
    if (!c || !c.customerId || e.tasking) return;
    if (!e.shapes.length) { e.err = W.pickShape; repaint(r.id); return; }   // v1.0.10
    var shapes = e.shapes.slice();
    if (!pub) { e.err = 'This page has no publisher id on its customer list, so the task cannot be made.'; repaint(r.id); return; }
    e.tasking = true; e.err = ''; repaint(r.id);
    salesApi('/ads/request', { publisher: pub, customer: c.customerId, shapes: shapes, note: taskNote(r, shapes) })
      .then(function (j) {
        var task = { shapes: shapes, requestIds: (j.requests || []).map(function (x) { return x.id; }), at: new Date().toISOString() };
        return api('/print-ads/submit', { taId: cfg().taItemId, publisherId: pub, allocId: r.id, issue: { key: c.issueKey || r.source || '', name: c.issueName || r.issueName || '', pdfUrl: c.pdfUrl || r.pdfUrl || '' },
          pdfPage: c.pdfPage || r.pdfPage || r.page || null, page: c.page == null ? (r.page == null ? null : r.page) : c.page, size: c.size || r.adSize || '', readName: c.readName || r.customer || r.name || '',
          box: c.box, customerId: c.customerId, customerName: c.customerName || custName(c.customerId), keep: !!c.keep, sameAs: c.keep && c.adId ? c.adId : '', fp: '', task: task });
      }).then(function (j) {
        A.checks[r.id] = j.check; e.tasking = false; e.taskOpen = false;
        toast('Task made: banner, then sidebar, in 01 Not started.', 'ok'); repaint(r.id); if (A.rerender) A.rerender();
      }).catch(function (x) { e.tasking = false; e.err = 'The task was not made: ' + ((x && x.message) || x); repaint(r.id); });
  }
  function toast(msg, kind) { if (window.IxToast && IxToast.show) IxToast.show(msg, kind); else console.log(TAG, msg); }

  // v1.0.7 · the business details printed in the boxed ad (HC-P-AMS6-22)
  function readAdDetails(r, e) {
    var proxy = cfg().anthropicProxy; if (!proxy || !e.box) return Promise.resolve({});
    return pageImg(r.pdfUrl, r.pdfPage || r.page || 1, 2000).then(loadImg).then(function (img) {
      var b64 = cropCanvas(img, e.box, 1600).toDataURL('image/jpeg', 0.9).split(',')[1];
      var ask = 'This is one print advertisement, cut from a local magazine. Read what it prints about the business and answer ONLY with JSON: ' +
        '{"name":"","website":"","phone":"","email":"","address":"","cityStZip":""}. name = the business name as printed (no "LLC" unless it is part of the brand). ' +
        'website = the domain or URL printed in the ad (no invented ones). address = street line only; cityStZip like "Wyckoff, NJ 07481". Empty string for anything not printed.';
      return fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: BOX_MODEL, max_tokens: 400,
        system: 'You read business details off print advertisements. You answer ONLY with JSON, no prose, no code fences. You never invent details that are not printed.',
        messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }, { type: 'text', text: ask }] }] }) });
    }).then(function (res) { return res.json(); }).then(function (j) {
      var t = j && j.content && j.content[0] && j.content[0].text || '', m = t.match(/\{[\s\S]*\}/);
      return m ? JSON.parse(m[0]) : {};
    }).catch(function (x) { console.warn(TAG, 'ad read:', x && x.message); return {}; });
  }
  function createCustomer(r, e) {
    var name = String(r.customer || r.name || '').trim();
    if (window.CmQuickCreate) {
      e.creating = true; e.custErr = ''; e.createNote = 'Reading the ad\u2026'; repaint(r.id);
      readAdDetails(r, e).then(function (d) {
        e.createNote = d.website ? 'Reading ' + d.website + ' for the logo, colours and details\u2026' : 'Creating the customer\u2026'; repaint(r.id);
        return window.CmQuickCreate({ name: d.name || name, website: d.website, phone: d.phone, email: d.email, address: d.address, cityStZip: d.cityStZip });
      }).then(function (c) {
        MADE.push({ id: c.id, name: c.name || name });
        e.creating = false; e.cust = c.id; e.made = true; e.keep = true; e.changed.cust = true; e.same = null;
        e.createNote = 'Created ' + (c.name || name) + '. Filled: ' + (c.filled.length ? c.filled.join(', ') : 'the name only') + '.' + (c.notes.length ? ' ' + c.notes.join(' ') : '');
        toast('Customer created: ' + (c.name || name) + '.', 'ok'); repaint(r.id); if (A.rerender) A.rerender();
      }).catch(function (x) { e.creating = false; e.createNote = ''; e.custErr = 'The customer was not created: ' + ((x && x.message) || x); repaint(r.id); });
      return;
    }
    var url = cfg().clientManagerWebhook;
    if (!url) { e.custErr = 'TA_CONFIG.clientManagerWebhook is not on this page, so a customer cannot be created here. Create it on the Clients tab, then pick it.'; repaint(r.id); return; }
    e.creating = true; e.custErr = ''; repaint(r.id);
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titleSlug: cfg().titleSlug || '', publish: false, name: name }) })
      .then(function (res) { return res.json().catch(function () { throw new Error('Scenario 111 did not answer with JSON.'); }); })
      .then(function (j) {
        if (!j || !j.ok || !j.customer || !/^[0-9a-f]{24}$/.test(j.customer.id || '')) throw new Error((j && j.error) || 'Scenario 111 did not return the new customer\u2019s id.');
        MADE.push({ id: j.customer.id, name: j.customer.name || name });
        e.creating = false; e.cust = j.customer.id; e.made = true; e.keep = true; e.changed.cust = true; e.same = null;
        toast('Customer created: ' + (j.customer.name || name) + '.', 'ok'); repaint(r.id); if (A.rerender) A.rerender();
      })
      .catch(function (x) { e.creating = false; e.custErr = 'The customer was not created: ' + ((x && x.message) || x); repaint(r.id); });
  }

  function submit(r, e) {
    if (e.saving) return;
    var c = A.checks[r.id], taskDone = c && c.task && c.task.requestIds && c.task.requestIds.length;
    if (!e.cust && e.how === 'new' && (e.keep || e.task)) { e.err = 'Create the customer first, or pick Not a customer.'; repaint(r.id); return; }
    if (e.keep && !e.box) { e.err = W.keepNoBox + '.'; repaint(r.id); return; }
    if (e.task && !taskDone && !e.shapes.length) { e.err = W.pickShape; repaint(r.id); return; }   // v1.0.10
    if (e.keep && e.sameNear && !e.changed.same) { e.err = W.askNeed; repaint(r.id); return; }   // v1.0.8
    var pub = publisherId(); if (e.keep && !pub) { e.err = 'This page has no publisher id on its customer list, so the ad cannot be kept.'; repaint(r.id); return; }
    e.saving = true; e.err = ''; repaint(r.id);
    var cname = custName(e.cust) || (c && c.customerName) || '';
    var taskP = e.task && e.cust && !taskDone
      ? salesApi('/ads/request', { publisher: pub, customer: e.cust, shapes: e.shapes.slice(), note: taskNote(r, e.shapes) })
          .then(function (j) { return { shapes: e.shapes.slice(), requestIds: (j.requests || []).map(function (x) { return x.id; }), at: new Date().toISOString() }; })
      : Promise.resolve(taskDone ? c.task : null);
    taskP.then(function (task) {
      return api('/print-ads/submit', { taId: cfg().taItemId, publisherId: pub, allocId: r.id, issue: { key: r.source || '', name: r.issueName || '', pdfUrl: r.pdfUrl || '' },
        pdfPage: r.pdfPage || r.page || null, page: r.page == null ? null : r.page, size: r.adSize || '', readName: r.customer || r.name || '', box: e.box,
        customerId: e.cust || '', customerName: cname, keep: !!(e.keep && e.cust), sameAs: e.keep && e.same ? e.same : '', fp: e.fp || '', task: task });
    }).then(function (j) {
      A.checks[r.id] = j.check;
      return pub ? api('/print-ads?publisherId=' + encodeURIComponent(pub)).then(function (t) { A.tiles = t.tiles || []; }) : null;
    }).then(function () {
      if (e.hsSave && e.hsSrc && e.cust) { e.saveNote = W.hsSaving; repaint(r.id); }
      return hsSaveNow(r, e, e.cust);   // v1.0.13
    }).then(function (hs) {
      delete A.E[r.id];
      var ne = editOf(r); ne.savedAt = new Date();   // v1.0.5: stay on this row and say it saved
      if (hs && !hs.ok) ne.err = fill(W.hsFail, { m: hs.msg }); else if (hs) toast(W.hsSaved, 'ok');
      toast('Saved: ' + (cname || r.customer || r.name || 'print ad') + ', page ' + (r.page || '') + '.', 'ok');
      if (A.rerender) A.rerender();
    }).catch(function (x) { e.saving = false; e.err = 'Not saved: ' + ((x && x.message) || x); repaint(r.id); });
  }
  function scrollToOpen() {
    if (!A.open || !A.root) return;
    setTimeout(function () { var el = A.root.querySelector('[data-ixpa="toggle"][data-id="' + cssEsc(A.open) + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
  }

  document.addEventListener('click', function (ev) {
    if (ev.target.closest && ev.target.closest('.ixpa-dn')) return;   // v1.0.16: the Done cell is the board's
    var t = ev.target.closest && ev.target.closest('[data-ixpa]'); if (!t) return;
    var act = t.getAttribute('data-ixpa'), id = t.getAttribute('data-id');
    if (act.indexOf('tab-') === 0) return;   // the client page's tab handles its own
    var r = rowOf(id); if (!r && act !== 'toggle') return;
    ev.preventDefault();
    if (act === 'toggle') { A.open = A.open === id ? null : id; if (A.rerender) A.rerender(); return; }
    var e = editOf(r);
    if (act === 'cancel') { var back = A.checks[r.id] && e.editing; delete A.E[r.id]; if (!back) A.open = null; if (A.rerender) A.rerender(); return; }   // v1.0.8: editing a saved row goes back to its summary
    if (act === 'edit') { e.editing = true; e.savedAt = null; repaint(r.id); return; }
    if (act === 'compare') { openCompare(r, e); return; }
    if (act === 'task-now') { makeTask(r, e); return; }
    if (act === 'hs-adjust') { e.hsDraw = true; repaint(r.id); return; }   // v1.0.13
    if (act === 'hs-cancel') { e.hsDraw = false; repaint(r.id); return; }
    if (act === 'hs-pick') { var hv = t.getAttribute('data-v'); hsPick(r, e, hv === 'all' ? 'all' : +hv); e.hsSave = null; return; }
    if (act === 'hs-add') { e.editing = true; e.savedAt = null; e.hsDraw = true; repaint(r.id); return; }
    if (act === 'task-open') { e.taskOpen = true; e.err = ''; repaint(r.id); return; }   // v1.0.10
    if (act === 'task-cancel') { e.taskOpen = false; e.shapes = e.kindAi ? (e.kindAi === 'text' ? ['text'] : TASK_SHAPES.slice()) : guessShapes(r); e.err = ''; repaint(r.id); return; }
    if (act === 'shape') { var sv = t.getAttribute('data-v'), at = e.shapes.indexOf(sv); if (at > -1) e.shapes.splice(at, 1); else e.shapes.push(sv);
      e.shapes.sort(function (a, b) { return SHAPES.map(function (p) { return p[0]; }).indexOf(a) - SHAPES.map(function (p) { return p[0]; }).indexOf(b); });
      e.shapesGuess = false; e.err = ''; if (!e.taskOpen && e.shapes.length) { e.task = true; e.changed.task = true; } repaint(r.id); return; }
    if (act === 'create') { createCustomer(r, e); return; }
    if (act === 'same') { e.same = t.getAttribute('data-v') || ''; e.changed.same = true; e.err = ''; closeCompare(); repaint(r.id); return; }
    if (act === 'submit') { submit(r, e); return; }
    if (act === 'open-page' && window.IxPdfPager) { IxPdfPager.open({ url: r.pdfUrl, page: r.pdfPage || r.page || 1, title: issueOf(r) }); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var t = ev.target; if (!t || !t.classList || !t.classList.contains('ixpa-row')) return;
    ev.preventDefault(); t.click();
  });
  document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.getAttribute) return;
    var k = t.getAttribute('data-ixpa-in'); if (!k) return;
    var r = rowOf(t.getAttribute('data-id')); if (!r) return;
    var e = editOf(r); e.savedAt = null;
    if (k === 'cust') {
      var v = t.value;
      if (v === '__new') { e.cust = ''; e.how = 'new'; } else { e.cust = v; if (!v) e.how = 'none'; }
      e.changed.cust = true; e.same = null; e.sameNote = ''; e.sameNear = null; e.keep = !!e.cust; e.fromCheck = false; afterBox(r, e);
    }
    if (k === 'keep') { e.keep = !!t.checked; e.changed.keep = true; }
    if (k === 'task') { e.task = !!t.checked; e.changed.task = true; }
    if (k === 'hs') { e.hsSave = !!t.checked; }   // v1.0.13
    repaint(r.id);
    if (A.rerender && k === 'cust') A.rerender();
  });

  // ════════════════════════════════════════════════════════════
  //  CLIENT PAGE · PRINT ADS TAB
  // ════════════════════════════════════════════════════════════
  var T = { el: null, cust: '', tiles: null, err: '', pick: {}, asking: false, busy: false, opts: null };
  function mountTab(el, opts) {
    if (!el) return;
    var cust = opts && opts.customerId || '';
    if (T.cust !== cust) { T.cust = cust; T.tiles = null; T.err = ''; T.pick = {}; T.asking = false; }
    T.el = el; T.opts = opts || {};
    paintTab();
    if (T.tiles == null && !T.loading) loadTab();
  }
  function loadTab() {
    if (!T.cust) return;
    T.loading = true;
    api('/print-ads?customerId=' + encodeURIComponent(T.cust)).then(function (j) { T.tiles = j.tiles || []; T.loading = false; T.err = ''; paintTab(); if (T.opts.onCount) T.opts.onCount(T.tiles.length); })
      .catch(function (x) { T.loading = false; T.tiles = []; T.err = (x && x.message) || String(x); paintTab(); });
  }
  function tabCount(cb) { if (T.tiles) cb(T.tiles.length); }
  function paintTab() {
    if (!T.el || !document.body.contains(T.el)) return;
    var n = Object.keys(T.pick).filter(function (k) { return T.pick[k]; }).length, h = '';
    h += '<div class="ixpa-tab ix-own"><div class="ixpa-tabh"><h3>' + esc(W.tabTitle) + '</h3><span class="ixpa-note">' + esc(W.tabSub) + '</span><span class="ixpa-sp"></span>';
    if (n) h += '<button type="button" class="ixpa-lk" data-ixpa="tab-clear">' + esc(W.cancel) + '</button>';
    if (T.asking && n) h += '<span class="ixpa-note">' + esc(fill(W.removeAsk, { n: n })) + '</span><button type="button" class="ixpa-btn ixpa-btn--danger" data-ixpa="tab-remove"' + (T.busy ? ' disabled' : '') + '>' + esc(W.yes) + '</button>';
    else h += '<button type="button" class="ixpa-btn2' + (n ? ' ixpa-btn2--danger' : '') + '" data-ixpa="tab-ask"' + (n ? '' : ' disabled') + '>' + esc(n ? fill(W.remove, { n: n }) : W.removeOff) + '</button>';
    h += '</div>';
    if (T.err) h += '<div class="ixpa-err">' + esc(T.err) + '</div>';
    if (T.tiles == null) h += '<div class="ixpa-note">' + esc(W.loading) + '</div>';
    else if (!T.tiles.length) h += '<div class="ixpa-empty">' + esc(W.tabNone) + '</div>';
    else {
      h += '<div class="ixpa-grid">';
      T.tiles.forEach(function (t) {
        var run = t.runs && t.runs[0], on = !!T.pick[t.id];
        if (run && run.pdfUrl && run.box && !t._big) { t._big = 'wait'; crop(run.pdfUrl, run.pdfPage || run.page || 1, run.box, TILE_W).then(function (s) { t._big = s; paintTab(); }).catch(function () { t._big = 'err'; }); }
        h += '<div class="ixpa-card' + (on ? ' on' : '') + '"><label class="ixpa-sel-row"><input type="checkbox" data-ixpa-tab="pick" data-v="' + esc(t.id) + '"' + (on ? ' checked' : '') + '> ' + esc(W.select) + '</label>' +
          '<div class="ixpa-pic">' + (t._big && t._big.indexOf('data:') === 0 ? '<img src="' + t._big + '" alt="">' : '') + '</div>' +
          '<b>' + esc(fill(W.ranIn, { i: tileLabel(t) })) + '</b>' +
          '<span class="ixpa-note">' + esc(run ? (sizeWord(run.size) + (run.page ? ' \u00b7 first seen p. ' + (t.runs[t.runs.length - 1].page || run.page) : '')) : '') + '</span>' +
          '<button type="button" class="ixpa-btn2" data-ixpa="tab-make" data-v="' + esc(t.id) + '">' + esc(W.makeAd) + '</button></div>';
      });
      h += '</div>';
    }
    h += '</div>';
    T.el.innerHTML = h;
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('[data-ixpa^="tab-"]'); if (!t || !T.el || !T.el.contains(t)) return;
    var act = t.getAttribute('data-ixpa'); ev.preventDefault();
    if (act === 'tab-clear') { T.pick = {}; T.asking = false; paintTab(); return; }
    if (act === 'tab-ask') { T.asking = true; paintTab(); return; }
    if (act === 'tab-remove') {
      var ids = Object.keys(T.pick).filter(function (k) { return T.pick[k]; }); if (!ids.length) return;
      T.busy = true; paintTab();
      api('/print-ads/remove', { ids: ids }).then(function () {
        T.tiles = (T.tiles || []).filter(function (x) { return ids.indexOf(x.id) < 0; }); T.pick = {}; T.asking = false; T.busy = false;
        toast(ids.length + ' print ad' + (ids.length === 1 ? '' : 's') + ' removed from the inventory.', 'ok'); paintTab(); if (T.opts.onCount) T.opts.onCount(T.tiles.length);
      }).catch(function (x) { T.busy = false; T.err = 'Not removed: ' + ((x && x.message) || x); paintTab(); });
      return;
    }
    if (act === 'tab-make' && T.opts.onMake) T.opts.onMake(T.cust, t.getAttribute('data-v'));
  });
  document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !t.getAttribute || t.getAttribute('data-ixpa-tab') !== 'pick') return;
    T.pick[t.getAttribute('data-v')] = !!t.checked; T.asking = false; paintTab();
  });

  window.IxPrintAds = {
    VERSION: VERSION,
    alloc: { table: table, cell: cell, isOpen: isOpen, panelRow: panelRow, after: after, progressHtml: progressHtml, reload: function () { A.loaded = false; loadAlloc(); } },
    tab: { mount: mountTab, count: tabCount },
    thumb: function (t, w) { var r = t && t.runs && t.runs[0]; if (!r || !r.pdfUrl || !r.box) return Promise.reject(new Error('This tile has no boxed page.')); return crop(r.pdfUrl, r.pdfPage || r.page || 1, r.box, w || 224); },
    label: tileLabel,
    checks: function (taId) { var ta = taId || cfg().taItemId; if (!ta) return Promise.reject(new Error('TA_CONFIG.taItemId is missing, so the print ads cannot be read.')); return api('/print-ads/checks?taId=' + encodeURIComponent(ta)).then(function (j) { return j.rows || []; }); },   // v1.0.15
    cut: function (run, w) { if (!run || !run.pdfUrl || !run.box) return Promise.reject(new Error('This print ad has no boxed page.')); return pageImg(run.pdfUrl, run.pdfPage || run.page || 1, READ_PAGE_W).then(loadImg).then(function (img) { return cropCanvas(img, run.box, w || 1400).toDataURL('image/jpeg', 0.9); }); },   // v1.0.15
    tilesFor: function (customerId) { return api('/print-ads?customerId=' + encodeURIComponent(customerId)).then(function (j) { return j.tiles || []; }); },
    _t: { guessCustomer: guessCustomer, fpDist: fpDist, clampBox: clampBox }
  };
  console.log(TAG, 'ready');
})();
