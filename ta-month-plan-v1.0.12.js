/* ta-month-plan-v1.0.12.js
   ════════════════════════════════════════════════════════════════
   INBXIFY · TA Studio · the Month Plan: proof that every obligation of the month is met

   v1.0.12 (11 Dec 2026, Month Plan S3, Jeff's rulings after Test 1):
     · THE EMAIL ASSEMBLER (ruling 3: "the same email assembler that the Distribution email to Stirista uses"). The Share
       band's "Email to send" puts together everything the publisher has not been told yet: a new version (its link), and
       Jeff's replies to their notes in note order ("Note 2 · Senior Care Authority" · what they wrote · the reply). To,
       Subject and Message each have a Copy button, as on the IPP's Distribution step; "Mark as sent" records it (ix-sales
       v1.3.57 POST /month-plan/emailed) so the same thing is never assembled twice. It shows whenever something is untold,
       not only right after Share. inbxify emails the publisher nothing itself.
     · THE RIGHT COLUMN (ruling 2): Proposed and Waiting move out of the top of the page into the right-hand column, above
       the Notes pad, stacked. The column stays in view while the page scrolls (unless it is taller than the window), so a
       Waiting chip can be dragged to a slot anywhere in the month. A month with nothing proposed, waiting or to mark, and
       not shared, has no right column.
     · No note count on Quill (ruling 4).
     Needs ix-sales v1.3.57 and schema v1.14.1. Companion: ta-month-plan-v1.0.12.css. Everything else is v1.0.11.

   v1.0.11 (11 Dec 2026, Month Plan S3, Jeff on Test 1, voice):
     · EVERYTHING ABOUT SHARING IS INSIDE THE SHARE BAND. The "shared" or "not shared" message now shows in the band, not
       under the Proposed and Waiting boxes.
     · NO EMAIL CLIENT. Opening the computer's email app opened the wrong account. After Share, the band shows the email
       to send: To, Subject and the message, each with a Copy button, for Jeff to paste into his own email (as the IPP's
       copy-and-paste texts). It stays in the band until the page is left.
     · PROPOSED AND WAITING SHOW ONLY WHEN THEY HOLD SOMETHING: a proposal to accept, a send waiting for a slot, or a
       running send to mark. A month with nothing to act on no longer shows the two empty boxes.
     Companion: ta-month-plan-v1.0.11.css. Everything else is v1.0.10.

   v1.0.10 (11 Dec 2026, Month Plan S3 · Share with Publishers; rulings in claude/Month-Plan-S3-Share-Scoping-v0_2.md,
   mockup claude/Month-Plan-S3-Share-mockup-v0_3.html):
     · SHARE BAND under the month row. It says which version the publisher has, who opened it and when, and whether they
       agreed. It lists what has changed since that version (worked out live: IxMonthShare.diff). "Share version n" sends
       a frozen picture of the month to ix-sales (POST /month-plan/share). Proposals that are not accepted are never in
       it, and a line says how many are left out. When the version reads back, Jeff's own email opens to the publisher's
       contact with the Portal link (ruled R5: inbxify itself emails no one).
     · NOTES, Google-style, as on the Portal: numbered red circles on the items and the note pad on the right (the same
       ix-month-share module). Jeff replies, marks a note Done or opens it again, and can start a note too. A publisher's
       note emails Jeff (ix-sales v1.3.56). The pad shows only once the month has been shared.
     · The picture holds: each edition (code, dates, banners in slot order with their customer, picture and Paid, Comp or
       House mark; open slots; the splash; sponsors; Events, Real Estate and The Find counts), the articles per issue,
       and every send due in the month grouped by customer and shape (placed in which editions, how many not placed).
     NEEDS: ix-sales v1.3.56 (schema v1.14.0), ix-month-share-v1.0.0.js and .css before this file.
     HARDCODING: HC-P-MP3-4 the words; HC-P-MP3-11 the email's subject and text. Companion: ta-month-plan-v1.0.10.css.

   v1.0.9 (11 Dec 2026, Month Plan S2; Jeff's rulings of 11 Dec, claude/Month-Plan-S2-Clone-Scoping-v0_2.md):
     · WHICH EDITIONS AN ISSUE HAS comes from the title's new TITLES-ADMIN field Editions per Issue (ix-issue-data
       v1.0.243 /plans title.editionsPerIssue), not from the letters the title's past plans used (retires HC-P-MP1-12).
       A missing edition shows as "Not made yet". When the field is empty, no missing edition is shown and a line at
       the top says why. An edition beyond the count that exists anyway still shows.
     · MAKE 128B (ruling 5): a "Not made yet" column has a date (suggested a week after the edition before) and a
       Make button. It makes an empty plan from the Default Layout through ix-content POST /nl-blocks/hydrate, the
       route Pub Plans' + Add PubPlan uses, then reads the month again. It only makes the shell; banners are then
       placed here as in any edition.
     · SHELLS: an edition that is a shell (/plans shell) says "Shell" where its status shows, and its foot says
       "fill from 127A on Pub Plans". Fill lives only on Pub Plans (ruling 6); this page has no Fill button.
     HARDCODING: HC-P-MP2-1 and HC-P-MP2-2 as Print Issues (letters A, B, C… up to the count; next date a week later);
     HC-P-MP2-7 the words. Companion: ta-month-plan-v1.0.9.css.

   v1.0.8 (11 Dec 2026, Month Plan S1i; Jeff, voice: the Month Plan's rows should match the IPP's layout elements):
     · OTHER CONTENT ORDER: Events first (every edition has them), then Real Estate, then The Find.
     · ROW NAMES FROM THE TITLE: each row takes the name the title's SECTIONS give that asset type on /plan-board
       (Wyckoff: "On the Market" for Real Estate), the same name the IPP shows. The built-in names are only the fallback
       when the board carries no section for it. Still counts only (Jeff: no need to list the items).
     HARDCODING: HC-P-MP1-21 updated (order Events, Real Estate, The Find; names are fallbacks only).
     Companion: ta-month-plan-v1.0.8.css.
   v1.0.7 (11 Dec 2026, Month Plan S1h; Jeff, voice, on v1.0.6: "Lists" lumps three things together and is not his
   word; treat each as important content, the way banners are):
     · "Lists" is gone. In its place OTHER CONTENT, a section with three labelled rows in every edition, the same rows in
       every column so they line up like the banner rows: Real Estate, Events, The Find. Each row is a box the size of a
       banner: the number of items planned in that block (green), "In the plan · nothing in it yet" (amber) when the
       block is on the PubPlan but empty, or a dashed "Not in this edition" when the PubPlan has no such block. The
       caption names the block. The box is where the real listings will show once the board carries them.
     · "Sales this month" is renamed "Obligations this month" (what it always was: every sale's send due in the month,
       whenever it was sold). "Print this month" is unchanged.
     HARDCODING: HC-P-MP1-21 the three rows and their order (Real Estate, Events, The Find) and their asset types
     ('re', 'event', 'text-ad'). Companion: ta-month-plan-v1.0.7.css.
   v1.0.6 (11 Dec 2026, Month Plan S1g; Jeff, voice, on v1.0.5's sponsor rows: a sponsor varies per edition, so a row per
   franchise that sits empty in most editions "is stupid"; sponsors are their own thing, and the splash is different again):
     · THREE SECTIONS UNDER THE BANNERS, each its own heading and its own grid with the same edition columns (so an
       edition stays in the same column down the page, but a long section never pushes another out of line):
       1 SPLASH — each edition's splash: a phone-shaped picture (the paid splash on its NEWSLETTER, else the title's house
         splash), the name, and its mark: the sale's Paid/Comp mark with Accepted or Sent when a splash send is placed
         in that edition, H for the house splash, ! for a paid splash with no sale on record.
       2 SPONSORS — only the sponsors an edition has, each its banner at banner size with mark, customer · franchise and
         Accepted or Sent; an edition with none says "No sponsors in this edition".
       3 LISTS — Real Estate, Events, The Find per edition (moved out of the banner columns).
     · The v1.0.5 franchise rows are gone. Nothing else changed. HARDCODING: HC-P-MP1-19 the shape label 'splash';
       HC-P-MP1-20 the phone-shaped splash frame (9:16). Companion: ta-month-plan-v1.0.6.css.
   v1.0.5 (11 Dec 2026, Month Plan S1f; Jeff on v1.0.4's Sponsors row: "Unacceptable UX"): the v1.0.4 row was loose text
     lines, one per sponsor, so an edition with two sponsors pushed its Lists down out of line with the other editions,
     the franchise name was cut off ("Pet Sp…"), and "No sponsor in this edition" repeated in every other column.
     Now sponsors follow the banner rule: ONE ROW PER FRANCHISE sponsored anywhere in the month, the same rows in every
     edition so every column lines up. The row is labelled with the franchise ("Sponsor · Pet Spotlight"); each edition
     shows the sponsor's banner picture at the banner size with the caption (mark, customer, Accepted or Sent), or an
     empty dashed box where that franchise has no sponsor send in the edition. A month with no sponsor sends shows no
     sponsor rows at all. HARDCODING unchanged. Companion: ta-month-plan-v1.0.6.css.
   v1.0.4 (11 Dec 2026, Month Plan S1e; Jeff will enter sales after the fact, some starting in November):
     1 · EARLIER MONTHS. A ‹ button before the month row moves the twelve months back one month at a time (and › forward
         again, never past this month as the first). The month row still starts at this month when the page opens.
     2 · MARK ON A SENT EDITION RECORDS IT SENT. Mark (and Mark all) on an edition whose date is today or earlier sends
         sent: true, and ix-sales v1.3.55 records the send Fulfilled at that edition's date instead of Assigned. The
         banner then reads Sent. Editions still to come are marked Assigned, as before.
     3 · A SPONSORS ROW in each edition, under the banners: every sponsor-band send placed in that edition (customer and
         franchise, Accepted or Sent). Open sponsor sends stay in "Sales this month" (placed on the IPP Sponsors pill).
     HARDCODING: HC-P-MP1-16 "sent" means the edition's date is on or before today; HC-P-MP1-17 the shape label
     'sponsor band'. Needs ix-sales v1.3.55 for item 2 (older versions ignore sent and leave the send Assigned).
     Companion: ta-month-plan-v1.0.4.css.
   v1.0.3 (11 Dec 2026, Month Plan S1d; Jeff on v1.0.2 live: Senior Care Authority and other sold banners showed "!",
   no sale on record):
     1 · THE RIGHT MONTH'S SALES. ix-sales /revenue answers the month of the edition it is given, and v1.0.2 gave it the
         first edition read. December's first edition, 125A, is dated Nov 29, so it got November's sales and no December
         sale matched. Now /revenue (and /obligations for the Paid/Comp type) is asked once for each month the month's
         editions fall in, each with an edition of that month, and the answers are joined. "Sales this month" lists the
         sends due in the month; the marks on banners use every send read, so 125A's November sends mark it too.
     2 · A SENT BANNER KEEPS ITS SALE. A Fulfilled send now marks its banner (it showed "!" once the issue went out).
     3 · RUNNING BUT NOT MARKED. A send still Open whose customer's banner is already in an edition of the month (placed
         in the IPP before sales were tracked, or saved without its sale) is no longer proposed again. Its banner shows
         "Not marked" and a Mark button; Mark records the send against that edition and that banner (ix-sales
         /obligations/place only; the PubPlan is not touched). "Sales this month" says "Open · running in 125B, not
         marked". "Mark all" sits beside Accept all.
     4 · NEVER OUT OF DATE (Jeff: he does not like a view that could be behind). Every month click now reads everything
         fresh, as Refresh does: the plan list, the print items, each edition straight from Webflow and the sales. No
         month is kept in memory and nothing comes from the Data Worker's 10-minute cache. The speed kept from v1.0.2:
         the editions are read side by side, and each month's sales start as soon as that month's first edition answers.
     HARDCODING: HC-P-MP1-15 a running banner claims the customer's oldest open send of the month first. Companion:
     ta-month-plan-v1.0.3.css.
   v1.0.2 (11 Dec 2026, Month Plan S1c; Jeff, voice, on v1.0.1 live):
     1 · NEVER THE WRONG MONTH. Clicking JAN '27 showed "January 2027" over December's editions while January was being
         read. Now a month click clears the page at once: until that month's own answers are in, the page shows only
         the title row, the month row and the loader, never another month's editions, sales or print items.
     2 · A LOADER YOU CAN SEE. "Reading…" in the title row was too small to notice. While a month is read, a large
         spinning ring sits in the middle of the page with the step underneath ("Reading 126A · 3 of 4 editions").
     3 · FASTER. The title's plan list and print items are read once and kept until Refresh or Accept; a month already
         read in this visit opens at once from memory (Refresh reads it again). The editions are read from the Data
         Worker's cache (10 minutes) when you switch months, and fresh on Refresh and after Accept. Sales are asked
         for as soon as the first edition answers, and the sale types (Paid, Comp) beside them when the page names
         TA_CONFIG.publisherId, instead of one after the other.
     HARDCODING: HC-P-MP1-14 the loader's words. Nothing else changed. Companion: ta-month-plan-v1.0.4.css.
   v1.0.1 (11 Dec 2026, Month Plan S1b; Jeff on the first live look, voice):
     1 · AN ISSUE STAYS WHOLE. December showed only 125B and 126A: v1.0.0 put each PubPlan in the month of its own
         masthead date, so an issue whose A and B fall in two months was split, and a plan with no date was dropped.
         Now an issue (the number in the plan name, e.g. WLN-125B → 125) belongs to one month (rule 5) and all its
         editions show there, A then B. A plan with no date joins its issue; one whose issue has
         no date at all is named in a line at the top, not dropped silently.
     2 · THE ARTICLES ARE BACK. A band above the banners, one cell per issue spanning its editions: each article slot of
         the issue in order (its block type, then the article's name, or "Empty article slot"). An article that is in
         only some of the issue's editions says which. Read-only: articles are placed on the Allocator and the Picker.
     3 · A ROLLING 12 MONTHS. The month row was every month the title ever had, and ran off the page (January 2027 could
         not be reached). It is now this month and the next eleven, short labels (DEC ’26), always one row. A month
         with no PubPlans is shown lighter and still opens, saying so.
     4 · NOTHING MISSING. An edition the title's pattern has but the issue does not have yet (126B before it is cloned)
         shows as a "Not made yet" column. Each edition also shows its lists: Real Estate, Events and The Find, planned
         with their count or not.
     5 · THE MONTH OF AN ISSUE is the print issue that feeds it (from its print items); without print items, the month
         most of its editions fall in, the later month on a tie.
     HARDCODING: HC-P-MP1-13 that month rule; HC-P-MP1-12 the edition pattern is the letters the title's plans use; HC-P-MP1-10 the issue number is the digits before the edition letter at the end of the plan name;
     HC-P-MP1-11 the window of 12 months from this month. Nothing else changed. Companion: ta-month-plan-v1.0.2.css.
   v1.0.0 (11 Dec 2026, Month Plan S1). Scoping: Month-Plan-Scoping-v0_2.md, mockup month-plan-mockup-v0_2.html, and
   Jeff's rulings of 11 Dec (voice):
     · The Month Plan is an ACCOUNTABILITY VIEW, not another way to build a newsletter. It shows two checklists for the
       month: print → newsletter (every print item has been decided) and sales → newsletter (every sold send sits in an
       edition). Slot order and every other change stay in the IPP.
     · inbxify PROPOSES where each open banner send goes (spread across the month's editions by what the sale says).
       A proposal lives only on this page until it is accepted; the PubPlans and the IPP never show a guess.
     · ACCEPT writes it: the banner goes into the edition's PubPlan slot (ix-content /nl-blocks/batch, as the Revenue
       Picker writes it) and the send goes Assigned to that edition (ix-sales /obligations/place). The page then reads
       everything again and shows what landed (TOAST-TRUTH). Every send shows back whether it is Accepted or still Open.
     · The only moving done here is a proposal from one edition or slot to another, before it is accepted. Proposals
       are dragged; the drag scrolls the page when the pointer nears the top or bottom edge, so an open slot that is off
       screen can be reached (Jeff, 11 Dec), and the mouse wheel keeps working during a drag.
     · Every banner of every edition is shown, one size for all (the Lead and Splash get no bigger treatment).
     · Comp or Paid is never ticked here: the mark comes from the sale (ix-sales type).
   Taking an accepted send out again is done in the IPP, which asks first (ipp-revenue v1.10.7) and puts it back to
   Open, so it shows as Waiting here.

   WHERE IT DRAWS: the Webflow tab pane named MonthPlan (data-w-tab, case and spaces ignored), into a mount it adds
   (#ta-mp-mount). The tab and its pane are added in the Designer on the TITLES-ADMIN Template.
   READS (every one fresh on load and on Refresh):
     · ix-issue-data GET {TA_CONFIG.planList}?titleAdminId=     the title's plans (date, status, open)
     · ix-issue-data GET /plan-board?planId=&fresh=1            per plan of the month: slots (assetType "ad" = banner
       slots, with version and asset), adFields.ad, customers[].current.banner, adPool (house ads), publish.newsletters
       (the edition's NEWSLETTER id and send time), allocations (print items in the plan, with placement), plan.locked
     · ix-sales   GET {TA_CONFIG.salesUrl}/revenue?title=&edition=   every send of the title due that month (signed)
     · ix-content GET {TA_CONFIG.contentUrl}/allocations?taId=        the title's print items (signed)
   WRITES (Accept only, signed with the Memberstack login):
     · ix-content POST /nl-blocks/batch { taId, ops:[{ op:'update', id, version, fields:{ <adFields.ad>: adId } }] }
     · ix-sales   POST /obligations/place { edition, title, assign:[{ id, ad }] }
   NEEDS: TA_CONFIG.taItemId, planList, salesUrl, contentUrl; ix-header v1.1.0 (title row, Refresh); ix-info v1.0.2;
   ix-issue-data v1.0.242, ix-sales v1.3.15+, ix-content v1.2.1+. Companion: ta-month-plan-v1.0.1.css.
   HARDCODING (provisional, for the doc-maintenance chat):
     HC-P-MP1-1 the tab name 'MonthPlan'.
     HC-P-MP1-2 the proposal rule: weekly-type sales first (most sends), a customer at most once per edition, sends
                spread evenly over the month's editions, a sale's "Week n" puts it in the month's nth edition, the
                lowest open banner slot of the edition below the Lead (the Lead only when nothing else is open);
                locked plans are never proposed into.
     HC-P-MP1-3 the shape label 'banner' (ix-sales slot-shape label, as ipp-revenue HC-P-RV110-2).
     HC-P-MP1-4 the hidden print dispositions 'held' and 'not-for-newsletter' (as ix-issue-data hiddenDispositions);
                the print item types 'print-ad' and 'house-ad' are left to the Allocator's ad table.
     HC-P-MP1-5 the ALLOCATIONS type field slug, TA_CONFIG.allocTypeField or 'type'.
     HC-P-MP1-6 the edge zone for drag scrolling (90px) and its top speed (22px a frame).
     HC-P-MP1-7 the words (W).
     HC-P-MP1-8 a proposal moved by hand is remembered in this browser only (localStorage, per title and month).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.TaMonthPlan) return;
  var VERSION = '1.0.12', FILE = 'ta-month-plan-v' + VERSION + '.js';
  var TAB = 'monthplan';                                                     // HC-P-MP1-1
  var MOUNT_ID = 'ta-mp-mount';
  var BANNER = 'banner';                                                     // HC-P-MP1-3
  var HIDDEN = ['held', 'not-for-newsletter'];                               // HC-P-MP1-4
  var AD_TYPES = ['print-ad', 'house-ad'];
  var EDGE = 90, SPEED = 22;                                                 // HC-P-MP1-6
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var W = {                                                                  // HC-P-MP1-7
    title: 'Month Plan',
    proposed: 'Proposed', waiting: 'Waiting', accepted: 'Accepted', sent: 'Sent', missed: 'Missed',
    acceptAll: function (n) { return 'Accept all ' + n; },
    noneProposed: 'Nothing to accept',
    propLine: function (n) { return n ? n + ' placed by inbxify from the sales. None is in a PubPlan until accepted.' : 'Every banner send of the month is accepted or waiting.'; },
    waitLine: function (n) { return n ? 'drag into an open slot' : 'Nothing waiting'; },
    noCreative: 'No current banner. Make one current in Ad Maker before it can be accepted.',
    locked: 'Locked',
    open: 'Open slot',
    salesHead: 'Obligations this month', printHead: 'Print this month',
    noPlans: 'This title has no PubPlans in this month yet. Add them on Pub Plans, then come back.',
    readList: 'Reading this title\u2019s PubPlans',                                  // HC-P-MP1-14
    readEd: function (p, n, of) { return 'Reading ' + codeOf(p) + ' \u00b7 ' + (n + 1) + ' of ' + of + ' editions'; },
    readSales: 'Reading what was sold',
    notSet: function (k) { return 'TA_CONFIG.' + k + ' is not set on this page, so the Month Plan cannot read it.'; },
    noEPI: 'Editions per Issue is not set for this title (TITLES-ADMIN collection), so editions not made yet are not shown.',   // v1.0.9
    make: function (c) { return 'Make ' + c; }, makeLine: 'An empty plan from the Default Layout. Its banners can then be placed here.',   // v1.0.9
    shell: 'Shell', fillFrom: function (c) { return 'fill from ' + c + ' on Pub Plans'; },   // v1.0.9
    // v1.0.10 · share (HC-P-MP3-4, HC-P-MP3-11)
    shK: 'Shared', sinceK: function (n) { return 'Since version ' + n; },
    notShared: 'Not shared with the publisher yet. Nothing of this month shows on their Portal.',
    shV: function (n, d, who) { return 'Version ' + n + ', ' + d + (who ? ' by ' + who : ''); },
    opened: function (name, n, d) { return name + ' opened version ' + n + ' ' + d; }, notOpened: 'not opened yet',
    agreed: function (name, n) { return name + ' agreed to version ' + n; }, notAgreed: 'not agreed yet',
    shareB: function (n, k) { return 'Share version ' + n + (k ? ' \u00b7 ' + k + (k === 1 ? ' change' : ' changes') : ''); },
    sameAs: function (n) { return 'Nothing has changed since version ' + n + '.'; },
    leftOut: function (k) { return k + ' proposed banner' + (k === 1 ? ' is' : 's are') + ' not accepted, so ' + (k === 1 ? 'it is' : 'they are') + ' left out of what the publisher sees.'; },
    shareErr: function (e) { return 'What the publisher has could not be read: ' + e + '. Share is off until it can be.'; },
    shared: function (n, who) { return 'Version ' + n + ' shared with ' + who + '.'; },
    mailK: 'Email to send', mailTo: 'To', mailSubK: 'Subject', mailBodyK: 'Message', copy: 'Copy', copied: 'Copied',     // v1.0.11
    mailHint: 'Everything the publisher has not been told yet. Copy it into your own email, send it, then press Mark as sent.', noMail: 'The PUBLISHERS record has no Business Email. Add it there.',
    mailSent: 'Mark as sent', mailMarking: 'Recording\u2026', mailDone: 'Recorded as sent.',
    repSub: function (m, t) { return 'Replies to your notes \u00b7 ' + m + ' plan for ' + t; },
    repHead: 'Answers to your notes:', repYou: 'You wrote: ', repMe: 'My reply: ', seeAt: function (url) { return 'The plan is here:\n' + url; },
    mailSub: function (m, t, n) { return m + ' plan for ' + t + ' \u00b7 version ' + n; },
    mailBody: function (first, m, t, n, url, me) { return 'Hi ' + (first || 'there') + ',\n\nThe ' + m + ' plan for ' + t + ' is ready for you (version ' + n + '). You can see it, agree to it, or leave a note on anything, here:\n' + url + '\n\n' + (me || ''); }
  };

  // ── state ──────────────────────────────────────────────────
  var S = {
    month: '', months: [], plans: [], boards: {}, obligations: [], allocs: [], printIssues: [],
    errors: [], loading: false, saving: false, moves: {}, seq: 0, message: null, list: null, cache: {}, step: '', allObs: [], shift: 0,
    share: null, shareErr: '', me: ''                                          // v1.0.10
  };
  function CFG() { return window.TA_CONFIG || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function url(k) { return String(CFG()[k] || '').replace(/\/+$/, ''); }
  function taId() { return String(CFG().taItemId || '').trim(); }
  function ym(d) { var m = /^(\d{4})-(\d{2})/.exec(String(d || '')); return m ? m[1] + '-' + m[2] : ''; }
  function monthName(k) { var m = /^(\d{4})-(\d{2})$/.exec(k); return m ? MON[+m[2] - 1] + ' ' + m[1] : k; }
  function dayLine(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d || '')); if (!m) return '';
    var dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return DAY[dt.getUTCDay()] + ' ' + MON[+m[2] - 1].slice(0, 3) + ' ' + (+m[3]);
  }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, '-'); }

  // ── signed calls ───────────────────────────────────────────
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the request cannot be signed'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) { if (!t) throw new Error('you are not signed in. Sign in and try again'); return t; });
  }
  function readJson(r) {
    return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} if (!j || typeof j !== 'object') j = { ok: false, error: 'HTTP ' + r.status }; j._status = r.status; return j; });
  }
  function getPlain(u, label) { return fetch(u, { cache: 'no-store', credentials: 'omit', ixQuiet: true, ixLabel: label }).then(readJson); }
  function getSigned(u, label) {
    return memberToken().then(function (t) { return fetch(u, { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store', credentials: 'omit', ixQuiet: true, ixLabel: label }); }).then(readJson);
  }
  function postSigned(u, body, label) {
    return memberToken().then(function (t) {
      return fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body), credentials: 'omit', ixLabel: label });
    }).then(readJson);
  }
  function boardUrl(planId, fresh) { return url('planList').split('?')[0].replace(/\/plans$/, '/plan-board') + '?planId=' + encodeURIComponent(planId) + (fresh ? '&fresh=1' : ''); }

  // ── load ───────────────────────────────────────────────────
  // v1.0.2 — two reads. The title's list (plans and print items) once per visit; each month's editions and sales on
  // their own, kept per month in S.cache. loadAll(keepMonth, fresh): fresh re-reads everything (first open, Refresh,
  // after Accept); a month click without fresh reads only what is not kept.
  function loadAll(keepMonth, fresh) {
    var ta = taId(), seq = ++S.seq;
    S.errors = [];
    var miss = ['taItemId', 'planList', 'salesUrl', 'contentUrl'].filter(function (k) { return !String(CFG()[k] || '').trim(); });
    if (miss.length) { S.loading = false; S.errors = miss.map(W.notSet); draw(); return Promise.resolve(); }
    if (fresh || !S.list) { S.cache = {}; S.list = null; }
    showLoading(W.readList);
    var listP = S.list ? Promise.resolve(S.list) : Promise.all([
      getPlain(url('planList').split('?')[0] + '?titleAdminId=' + encodeURIComponent(ta) + '&fresh=1', 'Reading plans'),
      getSigned(url('contentUrl') + '/allocations?taId=' + encodeURIComponent(ta), 'Reading print items')
    ]).then(function (two) {
      var j = two[0], al = two[1];
      if (j.ok !== true) throw new Error('The plan list could not be read: ' + (j.error || 'no answer'));
      return { plans: j.plans || [], ePI: j.title && Number.isInteger(Number(j.title.editionsPerIssue)) && j.title.editionsPerIssue ? Number(j.title.editionsPerIssue) : null, allocs: al.ok === true ? (al.rows || []).filter(function (x) { return !x.removed; }) : [],
               allocErr: al.ok === true ? '' : 'The print items could not be read: ' + (al.error || 'no answer') + '.' };
    });
    return listP.then(function (L) {
      if (seq !== S.seq) return;
      S.list = L; S.allocs = L.allocs; if (L.allocErr) S.errors.push(L.allocErr);
      S.ePI = L.ePI; if (!S.ePI) S.errors.push(W.noEPI);   // v1.0.9
      var plans = L.plans;
      var issueMonth = issueMonths(plans);                                  // v1.0.1 the whole issue in one month
      plans.forEach(function (p) { var n = issueNo(p); p._month = (n && issueMonth[n]) || ym(p.date); });
      var undated = plans.filter(function (p) { return !p._month; });
      if (undated.length) S.errors.push('These PubPlans have no date and no dated edition of their issue, so no month shows them: ' + undated.map(function (p) { return p.name; }).join(', ') + '.');
      S.months = rolling12();
      if (!keepMonth || !S.month) S.month = pickMonth(plans.filter(function (p) { return p._month; }));
      S.plans = plans.filter(function (p) { return p._month === S.month; }).sort(function (a, b) {
        return (Number(issueNo(a)) || 0) - (Number(issueNo(b)) || 0) || String(a.name).localeCompare(String(b.name)); });
      addPlaceholders(plans);
      var kept = S.cache[S.month];
      if (kept) { S.boards = kept.boards; S.obligations = kept.obligations; S.allObs = kept.allObs || kept.obligations; S.errors = S.errors.concat(kept.errors); S.moves = readMoves();
        return readShare(ta, S.month).then(function (sh) { if (seq !== S.seq) return; S.share = sh.ok ? sh.data : null; S.shareErr = sh.ok ? '' : sh.error; S.loading = false; draw(); }); }
      return loadMonth(seq, ta, !!fresh);
    }).catch(function (e) {
      if (seq !== S.seq) return;
      S.errors.push((e && e.message) || String(e)); S.loading = false; draw();
    });
  }
  function loadMonth(seq, ta, fresh) {
    var rp = realPlans(), boards = {}, errs = [], done = 0, month = S.month;
    var asked = {}, pub = String(CFG().publisherId || '').trim(), hasPub = /^[0-9a-f]{24}$/.test(pub);
    showLoading(rp.length ? W.readEd(rp[0], 0, rp.length) : W.readSales);
    // v1.0.3 — /revenue answers the month of the edition it is given, so each month the editions fall in is asked
    // with an edition of that month (125A Nov 29 → November; 125B Dec 6 → December)
    function askMonth(k, nl) {
      if (!k || asked[k]) return;
      asked[k] = {
        sales: getSigned(url('salesUrl') + '/revenue?title=' + encodeURIComponent(ta) + '&edition=' + encodeURIComponent(nl), 'Reading sales · ' + monthName(k)),
        types: hasPub ? getSigned(url('salesUrl') + '/obligations?publisher=' + encodeURIComponent(pub) + '&month=' + encodeURIComponent(k), 'Reading sale types') : null
      };
    }
    var shP = readShare(ta, month);                                          // v1.0.10 what the publisher has
    var edP = Promise.all(rp.map(function (p) {
      return getPlain(boardUrl(p.id, fresh), 'Reading ' + p.name).then(function (b) {
        if (seq !== S.seq) return;
        if (b.ok === false) throw new Error(p.name + ': ' + (b.error || 'no answer'));
        boards[p.id] = b; done++;
        var nl = b.publish && Array.isArray(b.publish.newsletters) && b.publish.newsletters[0] ? b.publish.newsletters[0].id : '';
        if (nl) askMonth(ym(p.date), nl);                                    // sales start as each month's first edition answers
        var next = rp.filter(function (x) { return !boards[x.id]; })[0];
        showLoading(next ? W.readEd(next, done, rp.length) : W.readSales);
      });
    }));
    return edP.then(function () {
      if (seq !== S.seq) return;
      var keys = Object.keys(asked);
      if (!keys.length) return [];
      return Promise.all(keys.map(function (k) {
        return asked[k].sales.then(function (sales) {
          if (sales.ok !== true) { errs.push('What was sold in ' + monthName(k) + ' could not be read: ' + (sales.error || 'no answer') + '.'); return []; }
          var obs = sales.obligations || [];
          var tp = asked[k].types || (sales.publisher ? getSigned(url('salesUrl') + '/obligations?publisher=' + encodeURIComponent(sales.publisher) + '&month=' + encodeURIComponent(k), 'Reading sale types') : null);
          return (tp || Promise.resolve(null)).then(function (t) {
            if (t && t.ok !== true) errs.push('The sale types for ' + monthName(k) + ' could not be read, so Paid and Comp marks may be missing: ' + (t.error || 'no answer') + '.');
            var ty = {}; ((t && t.obligations) || []).forEach(function (x) { ty[x.id] = x.type || ''; });
            obs.forEach(function (o) { o.type = ty[o.id] || ''; });
            return obs;
          });
        });
      }));
    }).then(function (lists) {
      if (seq !== S.seq || !lists) return;
      var all = [], seen = {};
      lists.forEach(function (l) { (l || []).forEach(function (o) { if (!seen[o.id]) { seen[o.id] = 1; all.push(o); } }); });
      var obs = all.filter(function (o) { return (o.dueBy ? String(o.dueBy).slice(0, 7) : String(o.dueMonth || '')) === month; });
      S.cache[month] = { boards: boards, obligations: obs, allObs: all, errors: errs };
      S.boards = boards; S.obligations = obs; S.allObs = all; S.errors = S.errors.concat(errs); S.moves = readMoves();
      return shP.then(function (sh) {                                        // v1.0.10
        if (seq !== S.seq) return;
        S.share = sh.ok ? sh.data : null; S.shareErr = sh.ok ? '' : sh.error;
        S.loading = false; draw();
      });
    }).catch(function (e) {
      if (seq !== S.seq) return;
      S.errors.push((e && e.message) || String(e)); S.loading = false; draw();
    });
  }
  // v1.0.2 — a month being read shows nothing of any other month: the editions, sales and print items are cleared first
  function showLoading(step) {
    S.loading = true; S.step = step || ''; S.boards = {}; S.obligations = []; S.allObs = []; S.share = null; S.shareErr = '';   // v1.0.10
    draw();
  }
  function pickMonth(plans) {
    var today = new Date().toISOString().slice(0, 10);
    var next = plans.filter(function (p) { return String(p.date || '').slice(0, 10) >= today; }).sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); })[0];
    return next ? next._month : rolling12()[0];
  }
  // v1.0.1 — which month an issue belongs to (HC-P-MP1-13). First, the print issue that feeds it: the print issue named
  // most often by the print items allocated to any of its editions ("December 2026"). Else the month most of its dated
  // editions fall in; a tie goes to the later month (125A Nov 29 and 125B Dec 6 is December's).
  function issueMonths(plans) {
    var byId = {}, out = {}, MONS = MON.map(function (m) { return m.toLowerCase(); });
    plans.forEach(function (p) { byId[p.id] = issueNo(p); });
    var votes = {};
    S.allocs.forEach(function (r) {
      var m = /^\s*([A-Za-z]+)\s+(\d{4})/.exec(String(r.printIssue || '')); if (!m) return;
      var mi = MONS.indexOf(m[1].toLowerCase()); if (mi < 0) return;
      var k = m[2] + '-' + (mi < 9 ? '0' : '') + (mi + 1);
      (r.plans || []).forEach(function (pid) { var n = byId[pid]; if (!n) return; votes[n] = votes[n] || {}; votes[n][k] = (votes[n][k] || 0) + 1; });
    });
    var dates = {};
    plans.forEach(function (p) { var n = issueNo(p), k = ym(p.date); if (!n || !k) return; dates[n] = dates[n] || {}; dates[n][k] = (dates[n][k] || 0) + 1; });
    Object.keys(dates).concat(Object.keys(votes)).forEach(function (n) {
      var v = votes[n] || dates[n] || {};
      out[n] = Object.keys(v).sort(function (a, b) { return v[b] - v[a] || b.localeCompare(a); })[0];
    });
    return out;
  }
  function issueNo(p) { var m = /(\d+)\s*[A-Za-z]?\s*$/.exec(String((p && p.name) || '')); return m ? m[1] : ''; }   // HC-P-MP1-10
  function rolling12() {                                                     // HC-P-MP1-11 this month and the next eleven
    var d = new Date(), y = d.getFullYear(), m = d.getMonth() + (S.shift || 0), out = [];   // v1.0.4 shifted back by ‹
    while (m < 0) { m += 12; y--; }
    for (var i = 0; i < 12; i++) { var mm = (m + i) % 12, yy = y + Math.floor((m + i) / 12); out.push(yy + '-' + (mm < 9 ? '0' : '') + (mm + 1)); }
    return out;
  }
  function shortMonth(k) { var m = /^(\d{4})-(\d{2})$/.exec(k); return m ? MON[+m[2] - 1].slice(0, 3) + ' \u2019' + m[1].slice(2) : k; }
  function dueThisMonth(o) { return (o.dueBy ? String(o.dueBy).slice(0, 7) : String(o.dueMonth || '')) === S.month; }

  // ── the editions ───────────────────────────────────────────
  function boardOf(p) { return S.boards[p.id] || null; }
  function nlOf(p) { var b = boardOf(p), l = b && b.publish && Array.isArray(b.publish.newsletters) ? b.publish.newsletters : []; return l.length ? l[0].id : ''; }
  function sendOf(p) { var b = boardOf(p), l = b && b.publish && Array.isArray(b.publish.newsletters) ? b.publish.newsletters : []; var v = l.length && l[0].values; return v ? (v.sendAt || '') : ''; }
  function codeOf(p) { var b = boardOf(p), n = String((b && b.plan && b.plan.name) || p.name || ''); var m = /(\d+[A-Z]?)\s*$/.exec(n); return m ? m[1] : n; }
  function issueOf(p) { var n = issueNo(p); if (n) return n; var b = boardOf(p); return b && b.plan && b.plan.issueNumber ? String(b.plan.issueNumber) : ''; }   // one rule for grouping and months
  function realPlans() { return S.plans.filter(function (p) { return !p.placeholder; }); }
  // v1.0.1 — an edition the title has but this issue does not yet (e.g. 126B) shows as a placeholder column.
  // v1.0.9 — how many editions an issue has comes from Editions per Issue (S.ePI), letters A, B, C… (HC-P-MP2-1);
  // an edition that exists beyond the count still shows. No count: nothing is added (nothing is guessed).
  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function addPlaceholders(all) {
    if (!S.ePI) return;
    var out = [], issues = [];
    S.plans.forEach(function (p) { var n = issueNo(p); if (issues.indexOf(n) < 0) issues.push(n); });
    issues.forEach(function (n) {
      var mine = S.plans.filter(function (p) { return issueNo(p) === n; });
      var base = String(mine[0].name || '').replace(/\s*[A-Za-z]\s*$/, '');
      var letters = LETTERS.slice(0, S.ePI).split('');
      mine.forEach(function (p) { var m = /([A-Za-z])\s*$/.exec(String(p.name)); var L = m ? m[1].toUpperCase() : 'A'; if (letters.indexOf(L) < 0) letters.push(L); });
      letters.sort();
      letters.forEach(function (L) {
        var hit = mine.filter(function (p) { var m = /([A-Za-z])\s*$/.exec(String(p.name)); return (m ? m[1].toUpperCase() : 'A') === L; })[0];
        out.push(hit || { id: 'ph-' + n + L, name: base + L, letter: L, placeholder: true, date: '' });
      });
    });
    S.plans = out;
  }
  // v1.0.9 — the date suggested for a missing edition: a week after the edition before it (HC-P-MP2-2).
  function phDate(p) {
    var i = S.plans.indexOf(p), prev = null;
    for (var k = i - 1; k >= 0; k--) if (issueNo(S.plans[k]) === issueNo(p) && S.plans[k].date) { prev = S.plans[k]; break; }
    var m = prev && /^(\d{4})-(\d{2})-(\d{2})/.exec(String(prev.date));
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + 7 * (i - S.plans.indexOf(prev)))).toISOString().slice(0, 10) : '';
  }
  // v1.0.9 — Make: an empty plan from the Default Layout (ix-content /nl-blocks/hydrate), then the month read again.
  function makeEdition(phId) {
    if (S.saving) return;
    var p = S.plans.filter(function (x) { return x.id === phId; })[0]; if (!p) return;
    var inp = document.querySelector('[data-mp-mkdate="' + phId + '"]'), date = inp ? inp.value : '';
    var code = codeOf(p), L = p.letter || (/([A-Za-z])\s*$/.exec(code) || [0, 'A'])[1].toUpperCase();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { S.message = { kind: 'err', text: 'Give ' + code + ' its publication date first.' }; draw(); return; }
    S.saving = true; S.message = null; draw();
    var work = postSigned(url('contentUrl') + '/nl-blocks/hydrate', { taId: taId(), issueName: p.name, issueNumber: Number(issueNo(p)), issueLabel: code, edition: '', publicationDate: date, editionLetter: L }, 'Make ' + code)
      .then(function (j) {
        var fd = j.fieldData || {};
        if (j.ok === false || !fd.name) throw new Error(String(j.error || 'ix-content made nothing').replace(/\.+\s*$/, ''));
        if (String(fd.name).trim() !== p.name || String(fd['issue-number-display'] || '').trim() !== code) throw new Error('ix-content stored "' + fd.name + '" (' + fd['issue-number-display'] + '), not ' + p.name + '. Check it on Pub Plans');
        return loadAll(true, true).then(function () { S.message = { kind: 'ok', text: p.name + ' made from the Default Layout. Its banners can be placed now.' }; });
      })
      .catch(function (e) { S.message = { kind: 'err', text: p.name + ' was not made: ' + ((e && e.message) || e) + '.' }; });
    var blur = window.IxSave && typeof IxSave.blur === 'function' ? function (w) { return IxSave.blur(function () { return w; }); } : function (w) { return w; };
    return blur(work).then(function () { S.saving = false; draw(); });
  }
  function lockedOf(p) { if (p.placeholder) return true; var b = boardOf(p); return !!(b && b.plan && b.plan.locked); }
  function bannerSlots(p) {
    var b = boardOf(p); if (!b || !Array.isArray(b.slots)) return [];
    return b.slots.filter(function (s) { return s.assetType === 'ad'; }).sort(function (a, c) { return (Number(a.position) || 0) - (Number(c.position) || 0); });
  }
  function adField(p) { var b = boardOf(p); return (b && b.adFields && b.adFields.ad) || ''; }
  function poolAd(p, id) { var b = boardOf(p); return ((b && b.adPool) || []).filter(function (a) { return a.id === id; })[0] || null; }
  function customerOf(cid) {
    for (var i = 0; i < S.plans.length; i++) {
      var b = boardOf(S.plans[i]); var c = ((b && b.customers) || []).filter(function (x) { return x.id === cid; })[0];
      if (c) return c;
    }
    return null;
  }
  function currentBanner(cid) { var c = customerOf(cid); return c && c.current && c.current.banner ? c.current.banner : null; }

  // ── the sends ──────────────────────────────────────────────
  function banners() { return S.obligations.filter(function (o) { return key(o.shape) === BANNER; }); }
  function planOfEdition(nlId) { return S.plans.filter(function (p) { return nlOf(p) === nlId; })[0] || null; }
  function stateOf(o) {
    if (o.status === 'Fulfilled') return 'sent';
    if (o.status === 'Missed') return 'missed';
    if (o.status === 'Assigned' && planOfEdition(o.editionId || (o.edition && o.edition.id) || '')) return 'accepted';
    if (o.status === 'Assigned') return 'elsewhere';
    return 'open';
  }

  // v1.0.3 — sends still Open whose customer's banner already runs in an edition of the month, matched to that banner
  // (HC-P-MP1-15: the customer's oldest open send claims the first such banner; one send per banner). { obId: {plan, slot} }
  function running() {
    var claimed = {}, out = {};
    (S.allObs || []).forEach(function (o) {
      var st = stateOf(o); if (st !== 'accepted' && st !== 'sent') return;
      var p = planOfEdition(o.editionId || ''); if (!p) return;
      var s = bannerSlots(p).filter(function (x) { return x.asset && !claimed[x.id] && (x.asset.id === o.adId || (poolAd(p, x.asset.id) || {}).customerId === o.customerId); })[0];
      if (s) claimed[s.id] = o.id;
    });
    banners().filter(function (o) { return stateOf(o) === 'open'; })
      .sort(function (a, b) { return String(a.dueBy || a.dueMonth || '').localeCompare(String(b.dueBy || b.dueMonth || '')) || String(a.name).localeCompare(String(b.name)); })
      .forEach(function (o) {
        for (var i = 0; i < S.plans.length; i++) {
          var p = S.plans[i]; if (p.placeholder || Object.keys(out).some(function (k) { return out[k].plan === p && S.obligations.filter(function (x) { return x.id === k; })[0].customerId === o.customerId; })) continue;
          var s = bannerSlots(p).filter(function (x) { return x.asset && x.asset.id && !claimed[x.id] && (poolAd(p, x.asset.id) || {}).customerId === o.customerId; })[0];
          if (s) { claimed[s.id] = o.id; out[o.id] = { plan: p, slot: s }; return; }
        }
      });
    return out;
  }
  // The proposal (HC-P-MP1-2). Worked out fresh from what is saved; a hand move (S.moves) wins when its slot is still open.
  function proposals() {
    var taken = {}, perEd = {}, out = {};
    S.plans.forEach(function (p) {
      perEd[p.id] = {};
      bannerSlots(p).forEach(function (s) { if (s.asset && s.asset.id) { taken[s.id] = 1; var a = poolAd(p, s.asset.id); if (a && a.customerId) perEd[p.id][a.customerId] = 1; } });
    });
    S.obligations.forEach(function (o) { if (stateOf(o) === 'accepted') { var p = planOfEdition(o.editionId || ''); if (p) perEd[p.id][o.customerId] = 1; } });
    var RUN = running();
    var open = banners().filter(function (o) { return stateOf(o) === 'open' && !RUN[o.id]; });   // v1.0.3 a running send is not proposed again
    function place(o, p, slotId) { out[o.id] = { planId: p.id, slotId: slotId }; taken[slotId] = 1; perEd[p.id][o.customerId] = 1; }
    // hand moves first
    open.forEach(function (o) {
      var mv = S.moves[o.id]; if (!mv) return;
      if (mv.wait) { out[o.id] = { wait: true }; return; }
      var p = S.plans.filter(function (x) { return x.id === mv.planId; })[0];
      if (!p || lockedOf(p) || taken[mv.slotId]) return;
      if (!bannerSlots(p).some(function (s) { return s.id === mv.slotId && !(s.asset && s.asset.id); })) return;
      place(o, p, mv.slotId);
    });
    var free = realPlans().filter(function (p) { return !lockedOf(p); });
    var byCust = {};
    open.forEach(function (o) { if (out[o.id]) return; (byCust[o.customerId] = byCust[o.customerId] || []).push(o); });
    Object.keys(byCust).sort(function (a, b) { return byCust[b].length - byCust[a].length || String(byCust[a][0].customer).localeCompare(String(byCust[b][0].customer)); })
      .forEach(function (cid) {
        var list = byCust[cid], n = free.length;
        list.forEach(function (o, i) {
          var want = -1, wk = /(\d)/.exec(String(o.week || ''));
          if (wk && +wk[1] >= 1 && +wk[1] <= S.plans.length) want = free.indexOf(S.plans[+wk[1] - 1]);
          var order = [];
          if (want >= 0) order.push(want);
          var start = n ? Math.min(n - 1, Math.floor((i + 0.5) * n / list.length)) : 0;
          for (var k = 0; k < n; k++) order.push((start + k) % n);
          for (var j = 0; j < order.length; j++) {
            var p = free[order[j]]; if (!p || perEd[p.id][cid]) continue;
            var all = bannerSlots(p), empty = all.filter(function (x) { return !(x.asset && x.asset.id) && !taken[x.id]; });
            var s = empty.filter(function (x) { return x !== all[0]; })[0] || empty[0];     // the Lead last: who leads is Layout's call
            if (s) { place(o, p, s.id); return; }
          }
        });
      });
    return out;
  }

  // ── remembered hand moves (HC-P-MP1-8) ─────────────────────
  function movesKey() { return 'ta-mp:' + taId() + ':' + S.month; }
  function readMoves() { try { return JSON.parse(localStorage.getItem(movesKey()) || '{}') || {}; } catch (e) { return {}; } }
  function writeMoves() { try { localStorage.setItem(movesKey(), JSON.stringify(S.moves)); } catch (e) {} }


  // ══ v1.0.10 · SHARE WITH THE PUBLISHER ══════════════════════
  // what the publisher has for this month (ix-sales /month-plan): never throws, answers { ok, data | error }
  function readShare(ta, month) {
    return getSigned(url('salesUrl') + '/month-plan?title=' + encodeURIComponent(ta) + '&month=' + encodeURIComponent(month), 'Reading what the publisher has')
      .then(function (j) { return j.ok === true ? { ok: true, data: j } : { ok: false, error: String(j.error || 'no answer').replace(/\.+\s*$/, '') }; })
      .catch(function (e) { return { ok: false, error: (e && e.message) || String(e) }; });
  }
  function shapeKey(o) { return String(o.shape || '').toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 30) || 'send'; }
  function typeMark(o) { return key(o && o.type) === 'comp' ? 'comp' : 'paid'; }
  // the articles of each issue, in the same order the band draws them (the note keys depend on it)
  function issueGroups() {
    var groups = [];
    S.plans.forEach(function (p) { var n = issueOf(p), g = groups[groups.length - 1]; if (g && g.n === n) g.plans.push(p); else groups.push({ n: n, plans: [p] }); });
    groups.forEach(function (g) {
      var real = g.plans.filter(function (p) { return !p.placeholder; }), first = real[0] || g.plans[0], rows = [], seen = {};
      articleSlots(first).forEach(function (s) { rows.push(s); if (s.asset && s.asset.id) seen[s.asset.id] = 1; });
      real.slice(1).forEach(function (p) { articleSlots(p).forEach(function (s) { if (s.asset && s.asset.id && !seen[s.asset.id]) { seen[s.asset.id] = 1; rows.push(s); } }); });
      g.real = real; g.rows = rows;
    });
    return groups;
  }
  function artTarget(n, s, k) { return 'a:' + n + ':' + (s.asset && s.asset.id ? s.asset.id : 'e' + (k + 1)); }
  function bannerMark(p, s) {
    var a = poolAd(p, s.asset.id) || {};
    if (a.house) return 'house';
    var ob = (S.allObs || []).filter(function (o) { var st = stateOf(o); return (st === 'accepted' || st === 'sent') && planOfEdition(o.editionId || '') === p && (o.adId === s.asset.id || o.customerId === a.customerId); })[0];
    if (ob) return typeMark(ob);
    var R = running(), runId = Object.keys(R).filter(function (k) { return R[k].slot.id === s.id; })[0];
    var ro = runId ? S.obligations.filter(function (o) { return o.id === runId; })[0] : null;
    return ro ? typeMark(ro) : '';
  }
  // the frozen picture of the month: only what is saved and accepted, never a proposal
  function snapshot() {
    var R = running();
    var eds = S.plans.map(function (p) {
      var code = codeOf(p);
      if (p.placeholder) return { key: p.id, code: code, issue: issueNo(p), placeholder: true, banners: [], sponsors: [], other: [] };
      var b = boardOf(p), sl = (b && b.slots) || [];
      var banners = bannerSlots(p).map(function (s, i) {
        if (!(s.asset && s.asset.id)) return { pos: i + 1, open: true };
        var a = poolAd(p, s.asset.id) || {};
        return { pos: i + 1, customerId: a.customerId || s.asset.customerId || '', customer: a.customer || s.asset.customer || s.asset.name || '', picture: s.asset.thumb || '', mark: bannerMark(p, s) };
      });
      var sp = b && b.splash, nl = sp && (sp.newsletters || [])[0], cur = nl && nl.current, house = sp && sp.house, ob = sendsIn(p, 'splash')[0];
      var img = cur && cur.image ? cur.image : (house && house.image) || '', paid = !!(cur && cur.image);
      var splashName = paid ? (cur.name || (ob && ob.customer) || 'Paid splash') : house ? (house.name || 'House splash') : '';
      var splash = img || splashName ? { customerId: ob ? ob.customerId : (cur && cur.customerId) || '', name: splashName, picture: img, mark: ob ? typeMark(ob) : paid ? '' : 'house' } : null;
      var sponsors = sendsIn(p, 'sponsor-band').map(function (o) { var c = currentBanner(o.customerId); return { customerId: o.customerId, customer: o.customer || '', franchise: o.franchise || '', picture: (c && c.picture) || '', mark: typeMark(o) }; });
      var other = OTHER.map(function (x) {
        var rows = sl.filter(function (s) { return s.assetType === x[0]; }), n = rows.reduce(function (t, s) { return t + (Number(s.listCount) || 0); }, 0);
        return { label: otherLabel(b, x), count: n, inPlan: rows.length > 0 };
      });
      return { key: p.id, code: code, issue: issueOf(p), date: String(p.date || '').slice(0, 10), send: String(sendOf(p) || '').slice(0, 10), banners: banners, splash: splash, sponsors: sponsors, other: other };
    });
    var issues = issueGroups().map(function (g) {
      return { n: g.n, codes: g.plans.map(codeOf), articles: g.rows.map(function (s) {
        var a = s.asset, inEds = a && a.id ? g.real.filter(function (p) { return articleSlots(p).some(function (x) { return x.asset && x.asset.id === a.id; }); }) : [];
        return { id: a && a.id ? a.id : '', blockType: s.blockType || 'Article', name: a && a.id ? (a.name || '') : '', only: a && a.id && inEds.length < g.real.length ? inEds.map(codeOf) : [] };
      }) };
    });
    var groups = {};
    S.obligations.forEach(function (o) {
      var st = stateOf(o), k = (o.customerId || o.customer) + '|' + shapeKey(o) + (shapeKey(o) === 'sponsor band' ? '|' + (o.franchiseId || '') : '');
      var g = groups[k] = groups[k] || { key: k, customerId: o.customerId || '', customer: o.customer || '', shape: shapeKey(o), franchise: o.franchise || '', mark: typeMark(o), count: 0, placedIn: [] };
      g.count++;
      var pl = (st === 'accepted' || st === 'sent') ? planOfEdition(o.editionId || '') : R[o.id] ? R[o.id].plan : null;
      if (pl) g.placedIn.push(codeOf(pl));
    });
    var commitments = Object.keys(groups).map(function (k) { var g = groups[k]; g.placedIn.sort(); g.notPlaced = Math.max(0, g.count - g.placedIn.length); return g; })
      .sort(function (a, b) { return a.customer.localeCompare(b.customer) || a.shape.localeCompare(b.shape); });
    return { v: 1, month: S.month, editions: eds, issues: issues, commitments: commitments };
  }
  function shareInfo() {
    if (!S.share || !window.IxMonthShare) return null;
    var v = S.share.version, d = v ? IxMonthShare.diff(v.snapshot, snapshot()) : null;
    return { v: v, d: d, next: v ? v.n + 1 : 1 };
  }
  function shareBand(P) {
    if (S.loading || !S.plans.length) return '';
    if (!window.IxMonthShare) return '<div class="ta-mp-err">ix-month-share is not on this page, so the month cannot be shared.</div>';
    if (S.shareErr) return '<div class="ta-mp-share"><div class="r1"><span class="k">' + esc(W.shK) + '</span><span class="v is-err">' + esc(W.shareErr(S.shareErr)) + '</span></div></div>';
    var I = shareInfo(); if (!I) return '';
    var left = Object.keys(P).filter(function (id) { return !P[id].wait; }).length;
    var line, list = '';
    if (!I.v) line = esc(W.notShared);
    else {
      var vw = (S.share.views || [])[0], ag = (S.share.agreed || []).filter(function (a) { return a.n === I.v.n; })[0];
      line = '<b>' + esc(W.shV(I.v.n, IxMonthShare.when(I.v.sharedAt), I.v.sharedBy)) + '</b> · ' + esc(vw ? W.opened(vw.name, vw.n, IxMonthShare.when(vw.openedAt)) : W.notOpened) +
        ' · ' + (ag ? '<b class="ok">' + esc(W.agreed(ag.name, ag.n)) + '</b>' : esc(W.notAgreed));
      list = '<div class="r2"><span class="k">' + esc(W.sinceK(I.v.n)) + '</span><div class="ls">' + (I.d.lines.length ? I.d.lines.map(function (l) {
        var c = l.kind === 'Taken out' ? 'is-out' : l.kind === 'Moved' ? 'is-mv' : 'is-new';
        return '<div class="li"><span class="ms-tag ' + c + '">' + esc(l.kind) + '</span><span>' + esc(l.text) + '</span></div>'; }).join('') : '<div class="li">' + esc(W.sameAs(I.v.n)) + '</div>') + '</div></div>';
    }
    var k = I.v ? I.d.lines.length : 0, can = !S.saving && (!I.v || k > 0);
    return '<div class="ta-mp-share"><div class="r1"><span class="k">' + esc(W.shK) + '</span><span class="v">' + line + '</span>' +
      '<button type="button" class="ix-btn ix-btn--primary ta-mp-shareb" data-mp-share' + (can ? '' : ' disabled') + '>' + esc(W.shareB(I.next, I.v ? k : 0)) + '</button></div>' +
      (S.shareMsg && S.shareMsg.key === taId() + '|' + S.month ? '<div class="r0 is-' + esc(S.shareMsg.kind) + '" role="status">' + esc(S.shareMsg.text) + '</div>' : '') +   // v1.0.11
      list + (left ? '<div class="r3">' + esc(W.leftOut(left)) + '</div>' : '') + mailHtml() + '</div>';
  }
  function share() {
    if (S.saving || !S.share) return;
    var I = shareInfo(); if (!I || (I.v && !I.d.lines.length)) return;
    var snap = snapshot(), ta = taId(), month = S.month;
    S.saving = true; S.message = null; S.shareMsg = null; draw();
    var work = postSigned(url('salesUrl') + '/month-plan/share', { title: ta, month: month, snapshot: snap, taPath: location.pathname + location.search, name: S.me }, 'Sharing ' + monthName(month))
      .then(function (j) {
        if (j.ok !== true || !j.version) throw new Error(String(j.error || 'no answer').replace(/\.+\s*$/, ''));
        return readShare(ta, month).then(function (sh) {
          if (sh.ok) { S.share = sh.data; S.shareErr = ''; }
          var back = sh.ok && sh.data.version && sh.data.version.n === j.version.n;        // TOAST-TRUTH
          if (!back) throw new Error('version ' + j.version.n + ' did not read back');
          var c = j.contact || {}, who = c.company || 'the publisher', first = String(c.person || '').split(/\s+/)[0];
          var tName = (j.title && j.title.name) || '', mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email || '');
          S.shareMsg = { key: ta + '|' + month, kind: 'ok', text: W.shared(j.version.n, who) + (mail ? '' : ' ' + W.noMail) };      // v1.0.11 in the band

        });
      })
      .catch(function (e) { S.shareMsg = { key: ta + '|' + month, kind: 'err', text: monthName(month) + ' was not shared: ' + ((e && e.message) || e) + '.' }; });
    var blur = window.IxSave && typeof IxSave.blur === 'function' ? function (w) { return IxSave.blur(function () { return w; }); } : function (w) { return w; };
    return blur(work).then(function () { S.saving = false; draw(); });
  }
  // v1.0.12 · THE EMAIL ASSEMBLER: everything the publisher has not been told yet, in one email to copy (as the IPP's
  // Distribution email). A version not yet emailed, then Jeff's replies not yet emailed, in note order.
  function pendingMail() {
    var sh = S.share; if (!sh || !sh.version) return null;
    var v = sh.version.emailedAt ? null : sh.version, notes = (sh.notes || []).slice().sort(function (a, b) { return a.num - b.num; });
    var reps = [];
    notes.forEach(function (n) {
      var ms = n.msgs || [], mine = ms.filter(function (m) { return m.kind === 'staff' && !m.emailedAt; });
      if (!mine.length) return;
      var lastSent = -1; ms.forEach(function (m, i) { if (m.kind === 'staff' && m.emailedAt) lastSent = i; });
      var firstNew = ms.indexOf(mine[0]);
      var theirs = ms.filter(function (m, i) { return m.kind !== 'staff' && i > lastSent && i < firstNew; });
      reps.push({ n: n, theirs: theirs, mine: mine });
    });
    if (!v && !reps.length) return null;
    var c = sh.contact || {}, tName = (sh.title && sh.title.name) || '', m = monthName(S.month), url = sh.portalUrl || '';
    var first = String(c.person || '').split(/\s+/)[0] || 'there', me = String(S.me || '').split(/\s+/)[0];
    var parts = ['Hi ' + first + ','];
    if (v) parts.push('The ' + m + ' plan for ' + tName + ' is ready for you (version ' + v.n + '). You can see it, agree to it, or leave a note on anything, here:\n' + url);
    if (reps.length) {
      parts.push(W.repHead);
      reps.forEach(function (r) {
        parts.push('Note ' + r.n.num + ' · ' + r.n.label + '\n' +
          r.theirs.map(function (x) { return W.repYou + x.body; }).join('\n') + (r.theirs.length ? '\n' : '') +
          r.mine.map(function (x) { return W.repMe + x.body; }).join('\n'));
      });
      if (!v && url) parts.push(W.seeAt(url));
    }
    if (me) parts.push(me);
    return { to: c.email || '', subject: v ? W.mailSub(m, tName, v.n) : W.repSub(m, tName), body: parts.join('\n\n'),
             n: v ? v.n : 0, msgIds: reps.reduce(function (a, r) { return a.concat(r.mine.map(function (x) { return x.id; })); }, []) };
  }
  function mailHtml() {
    var M = pendingMail(); if (!M) return '';
    function row(k, label, val, pre) {
      return '<div class="ta-mp-mrow"><span class="mk">' + esc(label) + '</span><span class="mv' + (pre ? ' is-pre' : '') + '">' + esc(val || W.noMail) + '</span>' +
        (val ? '<button type="button" class="ix-btn ix-btn--secondary ta-mp-copy" data-mp-copy="' + k + '">' + esc(W.copy) + '</button>' : '<span class="ta-mp-copy"></span>') + '</div>';
    }
    return '<div class="r4"><span class="k">' + esc(W.mailK) + '</span><div class="mail"><div class="hint">' + esc(W.mailHint) + '</div>' +
      row('to', W.mailTo, M.to) + row('subject', W.mailSubK, M.subject) + row('body', W.mailBodyK, M.body, true) +
      '<div class="ta-mp-mfoot"><button type="button" class="ix-btn ix-btn--primary ta-mp-msent" data-mp-mailsent' + (S.mailing ? ' disabled' : '') + '>' + esc(S.mailing ? W.mailMarking : W.mailSent) + '</button>' +
      (S.mailErr ? '<span class="err">' + esc(S.mailErr) + '</span>' : '') + '</div></div></div>';
  }
  function copyMail(k, btn) {
    var M = pendingMail(), v = M && M[k]; if (!v) return;
    var done = function () { btn.textContent = W.copied; btn.classList.add('is-done'); setTimeout(function () { btn.textContent = W.copy; btn.classList.remove('is-done'); }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { fallbackCopy(v); done(); });
    else { fallbackCopy(v); done(); }
  }
  function markMailed() {
    var M = pendingMail(); if (!M || S.mailing) return;
    var ta = taId(), month = S.month;
    S.mailing = true; S.mailErr = ''; refreshBand();
    postSigned(url('salesUrl') + '/month-plan/emailed', { title: ta, month: month, n: M.n || undefined, msgIds: M.msgIds }, 'Recording the email')
      .then(function (j) {
        if (j.ok !== true) throw new Error(String(j.error || 'no answer').replace(/\.+\s*$/, ''));
        return readShare(ta, month).then(function (sh) {
          if (ta + '|' + month !== taId() + '|' + S.month) return;
          if (sh.ok) { S.share = sh.data; if (PAD) { PAD.notesSig = JSON.stringify(S.share.notes || []); PAD.set(S.share.notes || []); } }
          S.shareMsg = { key: ta + '|' + month, kind: 'ok', text: W.mailDone };
        });
      })
      .catch(function (e) { S.mailErr = (e && e.message) || String(e); })
      .then(function () { S.mailing = false; refreshBand(); });
  }
  function refreshBand() {                                                   // the band alone, so the pad and the page keep their state
    var b = document.querySelector('#' + MOUNT_ID + ' .ta-mp-share'); if (!b) return;
    var d = document.createElement('div'); d.innerHTML = shareBand(proposals()); if (d.firstChild) b.parentNode.replaceChild(d.firstChild, b);
  }
  function fallbackCopy(v) { var t = document.createElement('textarea'); t.value = v; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); }
  // the note pad (one per page; it keeps its own element across redraws)
  var PAD = null, PAD_EL = null;
  function padApi() {
    function post(path, b, label) { b.name = S.me; return postSigned(url('salesUrl') + path, b, label).then(function (j) { if (j.ok !== true || !j.note) throw new Error(String(j.error || 'no answer').replace(/\.+\s*$/, '')); return j.note; }); }
    return {
      add: function (target, label, body) { return post('/month-plan/notes', { title: taId(), month: S.month, target: target, label: label, body: body }, 'Saving the note'); },
      reply: function (id, body) { return post('/month-plan/notes/' + id + '/reply', { body: body }, 'Saving the reply'); },
      done: function (id, done) { return post('/month-plan/notes/' + id + '/done', { done: done }, done ? 'Closing the note' : 'Opening the note again'); }
    };
  }
  function placePad(m) {
    if (!window.__taMpRailWired) { window.__taMpRailWired = true; window.addEventListener('resize', railSticky); }
    var slot = m.querySelector('#ta-mp-padslot'), host = m.querySelector('#ta-mp-main');
    if (!slot || !window.IxMonthShare || !S.share || !S.share.version) { if (PAD) { PAD.destroy(); PAD = null; } return; }
    if (!PAD_EL) { PAD_EL = document.createElement('aside'); PAD_EL.className = 'ms-pad ta-mp-pad'; }
    slot.appendChild(PAD_EL);
    var monthKey = taId() + '|' + S.month;
    if (!PAD || PAD.monthKey !== monthKey) {
      if (PAD) PAD.destroy();
      PAD = IxMonthShare.Pad({ el: PAD_EL, host: host, monthLabel: monthName(S.month), staff: true, canAdd: true, api: padApi(),
        onChange: function (st) { if (S.share && PAD && PAD.monthKey === monthKey) { var sig = JSON.stringify(st.notes); if (sig !== PAD.notesSig) { S.share.notes = st.notes.slice(); PAD.notesSig = sig; S.shareMsg = null; refreshBand(); } } railSticky(); } });
      PAD.monthKey = monthKey; PAD.notesSig = '';
    } else PAD.setHost(host);
    var sig = JSON.stringify(S.share.notes || []);
    if (sig !== PAD.notesSig) { PAD.notesSig = sig; PAD.set(S.share.notes || []); } else PAD.repaint();
  }
  // v1.0.12 · the right column stays in view while scrolling, unless it is taller than the window (then it scrolls with the page)
  function railSticky() {
    var r = document.getElementById('ta-mp-rail'); if (!r) return;
    r.classList.toggle('is-sticky', r.offsetHeight + 32 < window.innerHeight);
  }
  function msAttr(t, label) { return ' data-ms-target="' + esc(t) + '" data-ms-label="' + esc(label) + '"'; }
  function myName() {
    var ms = window.$memberstackDom; if (!ms || typeof ms.getCurrentMember !== 'function') return;
    Promise.resolve(ms.getCurrentMember()).then(function (r) {
      var cf = (r && r.data && r.data.customFields) || {}; S.me = ((cf['first-name'] || '') + ' ' + (cf['last-name'] || '')).trim() || (r && r.data && r.data.auth && r.data.auth.email) || '';
    }).catch(function () {});
  }

  // ── draw ───────────────────────────────────────────────────
  function paneEl() {
    var ps = document.querySelectorAll('.w-tab-pane[data-w-tab]');
    for (var i = 0; i < ps.length; i++) if (key(ps[i].getAttribute('data-w-tab')).replace(/-/g, '') === TAB) return ps[i];
    return null;
  }
  function mount() {
    var p = paneEl(); if (!p) return null;
    var m = document.getElementById(MOUNT_ID);
    if (!m) { m = document.createElement('div'); m.id = MOUNT_ID; m.className = 'ix-own ta-mp'; p.appendChild(m); wire(m); }
    return m;
  }
  function info() {
    return { file: FILE, version: VERSION, title: W.title,
      blurb: 'Proof that every obligation of the month is met. Sales: inbxify proposes an edition for each open banner send; Accept writes it into that PubPlan and marks the send Assigned. Print: every print item of the month shows whether it is placed, hidden or not decided. Everything else is done in the IPP.',
      scenarios: [], companions: 'ta-month-plan-v1.0.12.css · ix-month-share v1.0.0 · ix-sales v1.3.56 /month-plan · ix-header v1.1.0 · pathways: ix-issue-data /plans and /plan-board (TA_CONFIG.planList), ix-sales /revenue and /obligations/place (TA_CONFIG.salesUrl), ix-content /allocations and /nl-blocks/batch (TA_CONFIG.contentUrl) · ipp-revenue v1.10.7 asks before an accepted send is removed · ix-sales v1.3.55 records Mark on a sent edition as Fulfilled' };
  }
  function draw() {
    var m = mount(); if (!m) return;
    var y = window.scrollY;
    var P = proposals(), propIds = Object.keys(P).filter(function (id) { return !P[id].wait; });
    var acceptable = propIds.filter(function (id) { return canAccept(id, P[id]); });
    var nRun = S.loading ? 0 : Object.keys(running()).length;                // v1.0.3
    var waiting = banners().filter(function (o) { return stateOf(o) === 'open' && (!P[o.id] || P[o.id].wait); });
    var status = S.loading ? '' : (S.plans.length ? countLine() : monthName(S.month));
    var head = window.IxHeader && typeof IxHeader.titleRow === 'function'
      ? IxHeader.titleRow({ title: W.title, info: info(), status: status, actions: [], refresh: 'month-plan' })
      : '<div class="ta-mp-head"><h2>' + esc(W.title) + '</h2><span>' + esc(status) + '</span><button type="button" class="ix-btn ix-btn--secondary" data-mp-refresh>Refresh</button></div>';
    var tabs = '<div class="ta-mp-tabs"><button type="button" class="ta-mp-tab ta-mp-step" data-mp-shift="-1" title="Earlier months"' + (S.loading ? ' disabled' : '') + '>\u2039</button>' +
      (S.shift ? '<button type="button" class="ta-mp-tab ta-mp-step" data-mp-shift="1" title="Later months"' + (S.loading ? ' disabled' : '') + '>\u203a</button>' : '') + S.months.map(function (k) {
      return '<button type="button" class="ta-mp-tab' + (k === S.month ? ' is-on' : '') + '" data-mp-month="' + esc(k) + '" title="' + esc(monthName(k)) + '">' + esc(shortMonth(k)) + '</button>';
    }).join('') + '</div>';
    var errs = S.loading ? '' : S.errors.map(function (e) { return '<div class="ta-mp-err">' + esc(e) + '</div>'; }).join('');
    var msg = S.message ? '<div class="ta-mp-msg is-' + esc(S.message.kind) + '">' + esc(S.message.text) + '</div>' : '';
    var body = '', asks = '';
    if (S.loading) body = '<div class="ta-mp-loading" role="status" aria-live="polite"><div class="ta-mp-ring" aria-hidden="true"></div>' +
      '<div class="ta-mp-lt">' + esc(monthName(S.month) || W.title) + '</div><div class="ta-mp-ls">' + esc(S.step || '') + '</div></div>';
    else if (!S.plans.length && !S.errors.length) body = '<div class="ta-mp-empty">' + esc(W.noPlans) + '</div>';
    else if (S.plans.length) {
      asks = !(propIds.length || waiting.length || nRun) ? '' : '<div class="ta-mp-asks is-rail">' +   // v1.0.12 in the right column, only when there is something to act on
          '<div class="ta-mp-ask is-prop"><span class="k">' + W.proposed + '</span><span class="v">' + esc(W.propLine(propIds.length)) + '</span>' +
            '<button type="button" class="ix-btn ta-mp-ai" data-mp-accept-all' + (acceptable.length && !S.saving ? '' : ' disabled') + '>' + esc(acceptable.length ? W.acceptAll(acceptable.length) : W.noneProposed) + '</button>' +
            (nRun ? '<button type="button" class="ix-btn ix-btn--secondary ta-mp-markall" data-mp-mark-all' + (S.saving ? ' disabled' : '') + '>Mark all ' + nRun + '</button>' : '') + '</div>' +
          '<div class="ta-mp-ask is-wait' + (waiting.length ? ' has' : '') + '" data-mp-drop="wait"><span class="k">' + W.waiting + ' · ' + waiting.length + '</span>' +
            '<span class="ta-mp-chips">' + waiting.map(chipHtml).join('') + '</span><span class="v">' + esc(W.waitLine(waiting.length)) + '</span></div>' +
        '</div>';
      body = msg +
        '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(monthName(S.month)) + '</h2><span class="n">every article and banner of every edition</span></div>' +
        bannerGrid(P) +
        sectionGrid('Splash', 'each edition\u2019s splash', splashCell) +                  // v1.0.6
        sectionGrid('Sponsors', 'only the sponsors each edition carries', sponsorCell) +
        sectionGrid('Other content', 'the list blocks of each edition', otherCell) +   // v1.0.7
        '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(W.salesHead) + '</h2><span class="n">' + S.obligations.length + ' sends due in ' + esc(monthName(S.month)) + '</span></div>' +
        salesTable(P) +
        '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(W.printHead) + '</h2><span class="n">' + esc(printLine()) + '</span></div>' +
        printTable();
    }
    var band = shareBand(P);                                                   // v1.0.10
    var padOn = !!(body && S.share && S.share.version && window.IxMonthShare);
    if (body && (asks || padOn)) body = '<div class="ta-mp-wrap"><div class="ta-mp-main" id="ta-mp-main">' + body + '</div><div class="ta-mp-rail" id="ta-mp-rail">' + asks +
      (padOn ? '<div class="ta-mp-padslot" id="ta-mp-padslot"></div>' : '') + '</div></div>';   // v1.0.12 one right column: to do, then notes
    if (PAD_EL && PAD_EL.parentNode) PAD_EL.parentNode.removeChild(PAD_EL);   // keep the pad (and any half-written note) across the redraw
    m.innerHTML = head + tabs + errs + band + body;
    placePad(m); railSticky();
    if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);            // never jump to the top
  }
  function countLine() {
    var b = banners(), acc = b.filter(function (o) { var s = stateOf(o); return s === 'accepted' || s === 'sent'; }).length;
    return S.plans.length + (S.plans.length === 1 ? ' edition · ' : ' editions · ') + acc + ' of ' + b.length + ' banner sends accepted';
  }
  function chipHtml(o) {
    var cur = currentBanner(o.customerId);
    return '<span class="ta-mp-chip" data-mp-drag="' + esc(o.id) + '" title="' + esc(o.customer + ' · ' + (o.sales || o.name || '')) + '">' + markHtml(o) + esc(o.customer || 'Customer') +
      (cur ? '' : '<i class="ta-mp-nc" title="' + esc(W.noCreative) + '">!</i>') + '</span>';
  }
  function markHtml(o) {
    var t = key(o.type || '');
    if (t === 'comp') return '<span class="ta-mp-m is-comp" title="Complimentary">C</span>';
    return '<span class="ta-mp-m is-paid" title="Paid sale">$</span>';
  }
  function canAccept(id, pr) {
    var o = S.obligations.filter(function (x) { return x.id === id; })[0];
    return !!(o && pr && !pr.wait && currentBanner(o.customerId));
  }
  // v1.0.1 — the articles: one cell per issue, spanning its editions (read-only)
  function articleSlots(p) {
    var b = boardOf(p); if (!b || !Array.isArray(b.slots)) return [];
    return b.slots.filter(function (s) { return s.assetType === 'article'; }).sort(function (a, c) { return (Number(a.position) || 0) - (Number(c.position) || 0); });
  }
  function articleBand() {
    var groups = [];
    S.plans.forEach(function (p) { var n = issueOf(p), g = groups[groups.length - 1]; if (g && g.n === n) g.plans.push(p); else groups.push({ n: n, plans: [p] }); });
    var cells = groups.map(function (g) {
      var real = g.plans.filter(function (p) { return !p.placeholder; }), first = real[0] || g.plans[0], rows = [], seen = {};
      articleSlots(first).forEach(function (s) { rows.push({ s: s }); if (s.asset && s.asset.id) seen[s.asset.id] = 1; });
      real.slice(1).forEach(function (p) { articleSlots(p).forEach(function (s) { if (s.asset && s.asset.id && !seen[s.asset.id]) { seen[s.asset.id] = 1; rows.push({ s: s }); } }); });
      var lines = rows.map(function (r, k) {
        var s = r.s, a = s.asset, inEds = a && a.id ? real.filter(function (p) { return articleSlots(p).some(function (x) { return x.asset && x.asset.id === a.id; }); }) : [];
        var only = a && a.id && inEds.length < real.length ? '<span class="only">only ' + esc(inEds.map(codeOf).join(', ')) + '</span>' : '';
        return '<div class="ta-mp-art"' + msAttr(artTarget(g.n, s, k), 'Issue ' + g.n + ' \u00b7 ' + (a && a.id ? (a.name || '') : 'Empty article slot')) + '><span class="bt">' + esc(s.blockType || 'Article') + '</span>' +
          (a && a.id ? '<span class="t">' + esc(a.name || '') + '</span>' + only : '<span class="t is-empty">Empty article slot</span>') + '<span class="pins" data-ms-slot></span></div>';
      }).join('') || '<div class="ta-mp-art"><span class="t is-empty">No article slots in this issue</span></div>';
      return '<div class="ta-mp-issue" style="grid-column:span ' + g.plans.length + '"><div class="ta-mp-ih">Issue ' + esc(g.n) + '<span>' + esc(g.plans.map(codeOf).join(' · ')) + '</span></div>' + lines + '</div>';
    }).join('');
    return cells;
  }
  // v1.0.4 — sponsor-band sends placed in this edition (HC-P-MP1-17)
  // v1.0.6 — a section of its own: a heading, then one cell per edition in the same columns as the banners
  function sectionGrid(title, note, cellFn) {
    var cells = S.plans.map(function (p) {
      return '<div class="ta-mp-scell' + (p.placeholder ? ' is-ph' : '') + '"><div class="ta-mp-scode">' + esc(codeOf(p)) + '</div>' +
        (p.placeholder ? '<div class="ta-mp-snone">Not made yet</div>' : cellFn(p)) + '</div>';
    }).join('');
    return '<div class="ta-mp-sec"><h2 class="ix-sec-h">' + esc(title) + '</h2><span class="n">' + esc(note) + '</span></div>' +
      '<div class="ta-mp-scroll"><div class="ta-mp-grid ta-mp-sgrid" style="grid-template-columns:repeat(' + Math.max(1, S.plans.length) + ',var(--ta-mp-col))">' + cells + '</div></div>';
  }
  function sendsIn(p, shapeKey) {
    return (S.allObs || []).filter(function (o) { var st = stateOf(o); return key(o.shape) === shapeKey && (st === 'accepted' || st === 'sent') && planOfEdition(o.editionId || '') === p; });
  }
  function stateTag(o) { return '<span class="tag is-acc">' + (stateOf(o) === 'sent' ? W.sent : W.accepted) + '</span>'; }
  // the splash (HC-P-MP1-19, HC-P-MP1-20)
  function splashCell(p) {
    var b = boardOf(p), sp = b && b.splash, nl = sp && (sp.newsletters || [])[0], cur = nl && nl.current, house = sp && sp.house;
    var ob = sendsIn(p, 'splash')[0];
    var img = cur && cur.image ? cur.image : (house && house.image) || '', paid = !!(cur && cur.image);
    var name = paid ? (cur.name || (ob && ob.customer) || 'Paid splash') : house ? (house.name || 'House splash') : '';
    if (!img && !name) return '<div class="ta-mp-snone">No splash set</div>';
    var mark = ob ? markHtml(ob) : paid ? '<span class="ta-mp-m is-none" title="No sale on record for this edition">!</span>' : '<span class="ta-mp-m is-house" title="House ad">H</span>';
    return '<div class="ta-mp-splash"' + msAttr('s:' + p.id, codeOf(p) + ' \u00b7 Splash \u00b7 ' + name) + '><div class="ph">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(name) + '" loading="lazy">' : '') + '</div>' +
      '<div class="tx"><div class="cap">' + mark + '<span class="who">' + esc(name) + '</span></div>' +
      '<div class="sub">' + (ob ? stateTag(ob) : paid ? '<span class="tag is-wt">No sale on record</span>' : '<span class="tag">House splash</span>') + '</div></div></div>';
  }
  // the sponsors an edition carries, nothing else
  function sponsorCell(p) {
    var l = sendsIn(p, 'sponsor-band');
    if (!l.length) return '<div class="ta-mp-snone">No sponsors in this edition</div>';
    return l.map(function (o) {
      var cur = currentBanner(o.customerId);
      return '<div class="ta-mp-slot is-full"' + msAttr('sp:' + p.id + ':' + o.customerId, codeOf(p) + ' \u00b7 Sponsor \u00b7 ' + (o.customer || '')) + '>' + pic(cur && cur.picture, o.customer) +
        '<div class="cap">' + markHtml(o) + '<span class="who">' + esc(o.customer || '') + (o.franchise ? ' \u00b7 ' + esc(o.franchise) : '') + '</span>' + stateTag(o) + '</div></div>';
    }).join('');
  }
  // v1.0.7 — Real Estate, Events, The Find: a row each, a banner-sized box per edition (HC-P-MP1-21)
  var OTHER = [['event', 'Events', 'event', 'events'], ['re', 'Real Estate', 'listing', 'listings'], ['text-ad', 'The Find', 'entry', 'entries']];   // v1.0.8 order
  function otherLabel(b, x) {                                                  // v1.0.8 — the title's own section name
    var sec = ((b && b.sections) || []).filter(function (z) { return z && z.assetType === x[0] && z.label; })[0];
    return sec ? sec.label : x[1];
  }
  function otherCell(p) {
    var b = boardOf(p), sl = (b && b.slots) || [];
    return OTHER.map(function (x) {
      var rows = sl.filter(function (s) { return s.assetType === x[0]; }), n = rows.reduce(function (t, s) { return t + (Number(s.listCount) || 0); }, 0);
      var lab = otherLabel(b, x), bt = rows.map(function (s) { return s.blockType || ''; }).filter(Boolean)[0] || lab;
      var box = !rows.length ? '<div class="ta-mp-ocbox is-no">Not in this edition</div>'
        : n ? '<div class="ta-mp-ocbox is-y"><b>' + n + '</b><span>' + (n === 1 ? x[2] : x[3]) + '</span></div>'
        : '<div class="ta-mp-ocbox is-empty">In the plan \u00b7 nothing in it yet</div>';
      var tag = !rows.length ? '' : n ? '<span class="tag is-acc">Planned</span>' : '<span class="tag is-wt">Empty</span>';
      return '<div class="ta-mp-oc"><div class="ta-mp-pos">' + esc(lab) + '</div>' + box +
        '<div class="cap"><span class="who">' + (rows.length ? esc(bt) : '') + '</span>' + tag + '</div></div>';
    }).join('');
  }
  function bannerGrid(P) {
    var bySlot = {}; Object.keys(P).forEach(function (id) { if (!P[id].wait) bySlot[P[id].slotId] = id; });
    var rows = 0; S.plans.forEach(function (p) { rows = Math.max(rows, bannerSlots(p).length); });
    var cols = S.plans.map(function (p) {
      if (p.placeholder) return '<div class="ta-mp-col is-ph"><div class="ta-mp-ed"><div class="r1"><span class="code">' + esc(codeOf(p)) + '</span><span class="lk is-ph">Not made yet</span></div>' +
        '<div class="dt">No PubPlan yet</div><div class="fill"><i></i></div><div class="ft">Make it below</div></div>' +
        '<div class="ta-mp-cells"><div class="ta-mp-phbody ta-mp-make">' +                                       // v1.0.9 Make
          '<label class="ta-mp-mk-l" for="mk-' + esc(p.id) + '">Date</label>' +
          '<input type="date" id="mk-' + esc(p.id) + '" class="ta-mp-mk-d" data-mp-mkdate="' + esc(p.id) + '" value="' + esc(phDate(p)) + '">' +
          '<button type="button" class="ix-btn ix-btn--primary ta-mp-mk-b" data-mp-make="' + esc(p.id) + '"' + (S.saving ? ' disabled' : '') + '>' + esc(W.make(codeOf(p))) + '</button>' +
          '<p class="ta-mp-mk-p">' + esc(W.makeLine) + '</p></div></div></div>';
      var slots = bannerSlots(p), locked = lockedOf(p);
      var filled = slots.filter(function (s) { return s.asset && s.asset.id; }).length;
      var prop = slots.filter(function (s) { return bySlot[s.id]; }).length;
      var head = '<div class="ta-mp-ed"' + msAttr('e:' + p.id, codeOf(p)) + '>' +
        '<div class="r1"><span class="code">' + esc(codeOf(p)) + '</span>' + (locked ? '<span class="lk">' + W.locked + '</span>' : p.shell ? '<span class="st is-sh">' + W.shell + '</span>' : '<span class="st">' + esc(p.planningStatus || '') + '</span>') + '</div>' +   // v1.0.9 shell
        '<div class="dt">' + esc(dayLine(p.date)) + (sendOf(p) ? ' · sends ' + esc(dayLine(sendOf(p))) : '') + '</div>' +
        '<div class="fill">' + slots.map(function (s) { return '<i class="' + (s.asset && s.asset.id ? 'f' : bySlot[s.id] ? 'p' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="ft">' + filled + ' of ' + slots.length + ' filled' + (prop ? ' · ' + prop + ' proposed' : '') +
          (p.shell && p.fill && p.fill.from ? ' · ' + esc(W.fillFrom(String(p.fill.from).replace(/^.*?(\d+[A-Z]?)$/, '$1'))) : '') + '</div></div>';   // v1.0.9
      var cells = '';
      for (var i = 0; i < rows; i++) {
        var s = slots[i];
        cells += '<div class="ta-mp-pos">' + (i === 0 ? 'Lead banner' : 'Banner ' + (i + 1)) + '</div>' + (s ? slotHtml(p, s, bySlot[s.id], locked) : '<div class="ta-mp-none"></div>');
      }

      return '<div class="ta-mp-col">' + head + '<div class="ta-mp-cells">' + cells + '</div></div>';
    }).join('');
    return '<div class="ta-mp-scroll"><div class="ta-mp-grid" style="grid-template-columns:repeat(' + Math.max(1, S.plans.length) + ',var(--ta-mp-col))">' + articleBand() + cols + '</div></div>';
  }
  function slotHtml(p, s, propId, locked) {
    var ix = bannerSlots(p).indexOf(s) + 1, posW = ix === 1 ? 'Lead' : 'Banner ' + ix;   // v1.0.10 the note key of this slot
    var tg = function (who) { return msAttr('b:' + p.id + ':' + ix, codeOf(p) + ' \u00b7 ' + posW + (who ? ' \u00b7 ' + who : '')); };
    if (s.asset && s.asset.id) {
      var a = poolAd(p, s.asset.id) || {};
      var ob = (S.allObs || []).filter(function (o) { var st = stateOf(o); return (st === 'accepted' || st === 'sent') && planOfEdition(o.editionId || '') === p && (o.adId === s.asset.id || o.customerId === a.customerId); })[0];
      var R = running(), runId = Object.keys(R).filter(function (k) { return R[k].slot.id === s.id; })[0];
      var ro = runId ? S.obligations.filter(function (o) { return o.id === runId; })[0] : null;
      var mark = a.house ? '<span class="ta-mp-m is-house" title="House ad">H</span>' : ob ? markHtml(ob) : ro ? markHtml(ro) : '<span class="ta-mp-m is-none" title="No sale on record for this edition">!</span>';
      var tag = ob ? '<span class="tag is-acc">' + (stateOf(ob) === 'sent' ? W.sent : W.accepted) + '</span>'
        : ro ? '<span class="tag is-wt">Not marked</span><button type="button" class="ta-mp-acc" data-mp-mark="' + esc(runId) + '"' + (S.saving ? ' disabled' : '') + '>Mark</button>'
        : a.house ? '<span class="tag">house</span>' : '';
      return '<div class="ta-mp-slot is-full"' + tg(a.customer || s.asset.customer || s.asset.name || '') + '>' + pic(s.asset.thumb, s.asset.name) +
        '<div class="cap">' + mark + '<span class="who">' + esc(a.customer || s.asset.customer || s.asset.name || '') + '</span>' + tag + '</div></div>';
    }
    if (propId) {
      var o = S.obligations.filter(function (x) { return x.id === propId; })[0] || {}, cur = currentBanner(o.customerId);
      return '<div class="ta-mp-slot is-prop" data-mp-drop="' + esc(p.id + '|' + s.id) + '"' + tg('open') + '>' +
        '<div class="ta-mp-dragbox" data-mp-drag="' + esc(propId) + '">' + (cur ? pic(cur.picture, cur.name) : '<div class="ta-mp-pic is-nc">' + esc(o.customer || '') + '<small>' + esc(W.noCreative) + '</small></div>') + '</div>' +
        '<div class="cap">' + markHtml(o) + '<span class="who">' + esc(o.customer || '') + '</span><span class="tag is-prop">' + W.proposed + '</span>' +
        (cur ? '<button type="button" class="ta-mp-acc" data-mp-accept="' + esc(propId) + '"' + (S.saving ? ' disabled' : '') + '>Accept</button>' : '') + '</div></div>';
    }
    return '<div class="ta-mp-slot is-open"' + tg('open') + (locked ? '' : ' data-mp-drop="' + esc(p.id + '|' + s.id) + '"') + '><div class="ta-mp-pic is-open">' + esc(locked ? W.locked : W.open) + '</div><div class="cap"></div></div>';
  }
  function pic(src, alt) {
    return '<div class="ta-mp-pic">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" draggable="false">' : '<span>' + esc(alt || '') + '</span>') + '</div>';
  }
  function salesTable(P) {
    if (!S.obligations.length) return '<div class="ta-mp-empty">No sends are due this month.</div>';
    var firstOf = {};                                                          // v1.0.10 one note target per customer and shape
    var rows = S.obligations.slice().sort(function (a, b) { return String(a.customer).localeCompare(String(b.customer)) || String(a.shape).localeCompare(String(b.shape)); }).map(function (o) {
      var ck = 'c:' + (o.customerId || '') + ':' + shapeKey(o), tgt = /^c:[0-9a-f]{24}:/.test(ck) && !firstOf[ck] ? (firstOf[ck] = 1, msAttr(ck, (o.customer || '') + ' \u00b7 ' + (o.shape || ''))) : '';
      var st = stateOf(o), where = '', word = '';
      if (st === 'accepted') { var p = planOfEdition(o.editionId || ''); where = p ? codeOf(p) : ''; word = '<span class="ok">' + W.accepted + '</span>'; }
      else if (st === 'sent') { var ps = planOfEdition(o.editionId || ''); where = ps ? codeOf(ps) : ''; word = '<span class="ok">' + W.sent + '</span>'; }
      else if (st === 'missed') word = '<span class="bad">' + W.missed + '</span>';
      else if (st === 'elsewhere') word = '<span class="ok">' + W.accepted + '</span>', where = 'another title';
      else if (running()[o.id]) { where = codeOf(running()[o.id].plan); word = '<span class="wt">Open · running, not marked</span>'; }
      else if (key(o.shape) !== BANNER) word = '<span class="wt">Open · place it in the IPP</span>';
      else if (P[o.id] && !P[o.id].wait) { var pp = S.plans.filter(function (x) { return x.id === P[o.id].planId; })[0]; where = pp ? codeOf(pp) : ''; word = '<span class="pr">Open · ' + W.proposed.toLowerCase() + '</span>'; }
      else word = '<span class="wt">Open · ' + W.waiting.toLowerCase() + '</span>';
      return '<tr><td' + tgt + '><span class="who">' + markHtml(o) + esc(o.customer || '') + '</span>' + (tgt ? '<span class="pins" data-ms-slot></span>' : '') + '</td><td>' + esc(o.shape || '') + '</td><td>' + esc(o.sales || o.name || '') + '</td><td>' + esc(where) + '</td><td>' + word + '</td></tr>';
    }).join('');
    return '<div class="ta-mp-tbl"><table><colgroup><col style="width:26%"><col style="width:14%"><col style="width:28%"><col style="width:12%"><col></colgroup>' +
      '<thead><tr><th>Customer</th><th>Shape</th><th>Sale</th><th>Edition</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  // ── print → newsletter ─────────────────────────────────────
  function planIds() { return S.plans.map(function (p) { return p.id; }); }
  function typeOf(r) { var f = String(CFG().allocTypeField || 'type'); return key((r.labels || {})[f] || ''); }   // HC-P-MP1-5
  function dispOf(r) {
    var slug = ''; for (var i = 0; i < S.plans.length; i++) { var b = boardOf(S.plans[i]); if (b && b.allocFields && b.allocFields.disposition) { slug = b.allocFields.disposition; break; } }
    return key(slug ? (r.labels || {})[slug] : '');
  }
  function printRows() {
    var ids = planIds(), issues = {};
    S.allocs.forEach(function (r) { if ((r.plans || []).some(function (pid) { return ids.indexOf(pid) >= 0; }) && r.printIssue) issues[r.printIssue] = 1; });
    if (!Object.keys(issues).length) issues[monthName(S.month)] = 1;
    S.printIssues = Object.keys(issues);
    return S.allocs.filter(function (r) { return issues[r.printIssue] && AD_TYPES.indexOf(typeOf(r)) < 0; })
      .sort(function (a, b) { return (Number(a.page) || 0) - (Number(b.page) || 0); });
  }
  function placementOf(r) {
    for (var i = 0; i < S.plans.length; i++) {
      var b = boardOf(S.plans[i]); var a = ((b && b.allocations) || []).filter(function (x) { return x.id === r.id; })[0];
      if (a) return { plan: S.plans[i], placed: !!a.placement };
    }
    return null;
  }
  function printState(r) {
    if (HIDDEN.indexOf(dispOf(r)) >= 0) return { k: 'hid', w: 'Hidden' };
    var pl = placementOf(r);
    if (pl && pl.placed) return { k: 'ok', w: 'In ' + codeOf(pl.plan) };
    if (pl) return { k: 'wt', w: 'Allocated to ' + codeOf(pl.plan) + ', not in a tile yet' };
    if ((r.plans || []).length) return { k: 'ok', w: 'Allocated outside this month' };
    return { k: 'bad', w: 'Not decided · on the Allocator' };
  }
  function printLine() {
    var rows = printRows(), open = rows.filter(function (r) { return printState(r).k === 'bad'; }).length;
    return (S.printIssues.join(', ') || 'No print issue') + ' · ' + rows.length + ' items · ' + (open ? open + ' not decided' : 'all decided');
  }
  function printTable() {
    var rows = printRows();
    if (!rows.length) return '<div class="ta-mp-empty">No print items feed this month yet. They appear once the print issue is through Intake Review.</div>';
    return '<div class="ta-mp-tbl"><table><colgroup><col style="width:8%"><col style="width:52%"><col style="width:14%"><col></colgroup>' +
      '<thead><tr><th>Page</th><th>Print item</th><th>Type</th><th>Status</th></tr></thead><tbody>' +
      rows.map(function (r) { var st = printState(r); var f = r.fields || {};
        return '<tr><td>p' + esc(r.page == null ? '' : r.page) + '</td><td>' + esc(f.name || f['print-title'] || r.id) + '</td><td>' + esc(typeOf(r).replace(/-/g, ' ')) + '</td><td><span class="' + st.k + '">' + esc(st.w) + '</span></td></tr>'; }).join('') +
      '</tbody></table></div>';
  }

  // ── accept ─────────────────────────────────────────────────
  function accept(ids) {
    if (S.saving) return;
    var P = proposals(), ta = taId();
    var go = ids.filter(function (id) { return canAccept(id, P[id]); });
    if (!go.length) return;
    var byPlan = {};
    go.forEach(function (id) { (byPlan[P[id].planId] = byPlan[P[id].planId] || []).push(id); });
    S.saving = true; S.message = null; draw();
    var problems = [], plans = Object.keys(byPlan);
    var work = plans.reduce(function (chain, pid) {
      return chain.then(function () {
        var p = S.plans.filter(function (x) { return x.id === pid; })[0], af = adField(p), nl = nlOf(p);
        if (!af || !nl) { problems.push(codeOf(p) + ': the plan data does not name the ad field or the edition, so nothing was written there.'); return; }
        var items = byPlan[pid].map(function (id) {
          var o = S.obligations.filter(function (x) { return x.id === id; })[0], s = bannerSlots(p).filter(function (x) { return x.id === P[id].slotId; })[0];
          return { o: o, s: s, ad: currentBanner(o.customerId).id };
        }).filter(function (it) { return it.s; });
        var ops = items.map(function (it) { var f = {}; f[af] = it.ad; return { op: 'update', id: it.s.id, version: it.s.version, fields: f }; });
        return postSigned(url('contentUrl') + '/nl-blocks/batch', { taId: ta, ops: ops }, 'Month Plan · ' + codeOf(p)).then(function (r) {
          var res = Array.isArray(r.results) ? r.results : [];
          var landed = items.filter(function (it, i) { return r._status === 200 || (res[i] && (res[i].ok || res[i].sent) && !res[i].error); });
          if (r._status !== 200 && r._status !== 207) problems.push(codeOf(p) + ': ' + (r.error || 'the PubPlan refused the write') + '.');
          items.forEach(function (it, i) { if (landed.indexOf(it) < 0 && res[i] && res[i].error) problems.push(codeOf(p) + ' · ' + it.o.customer + ': ' + res[i].error); });
          if (!landed.length) return;
          return postSigned(url('salesUrl') + '/obligations/place', { edition: nl, title: ta, assign: landed.map(function (it) { return { id: it.o.id, ad: it.ad }; }) }, 'Marking sends').then(function (q) {
            (q.results || []).forEach(function (x) { if (!x.ok) problems.push('The sale for ' + (landed.filter(function (it) { return it.o.id === x.id; })[0] || { o: {} }).o.customer + ' was not marked Assigned: ' + (x.error || 'no answer') + '. The banner is in ' + codeOf(p) + '; Save on its Revenue tab marks it.'); });
            if (q.ok !== true && !(q.results || []).length) problems.push('The sales for ' + codeOf(p) + ' were not marked Assigned: ' + (q.error || 'no answer') + '.');
          });
        });
      });
    }, Promise.resolve());
    var blur = window.IxSave && typeof IxSave.blur === 'function' ? function (w) { return IxSave.blur(function () { return w; }); } : function (w) { return w; };
    return blur(work.catch(function (e) { problems.push((e && e.message) || String(e)); }).then(function () {
      go.forEach(function (id) { delete S.moves[id]; }); writeMoves();
      return loadAll(true, true);
    })).then(function () {
      S.saving = false;
      var now = banners(), done = go.filter(function (id) { var o = now.filter(function (x) { return x.id === id; })[0]; return o && stateOf(o) === 'accepted'; }).length;   // TOAST-TRUTH: what reads back
      S.message = problems.length || done < go.length
        ? { kind: 'err', text: done + ' of ' + go.length + ' accepted. ' + problems.join(' ') }
        : { kind: 'ok', text: done + ' send' + (done === 1 ? '' : 's') + ' accepted and written into the PubPlans.' };
      draw();
    });
  }

  // v1.0.4 — an edition has gone out when its date is today or earlier (HC-P-MP1-16)
  function isSent(p) { var d = String((p && p.date) || '').slice(0, 10); return !!d && d <= new Date().toISOString().slice(0, 10); }
  // v1.0.3 — Mark: a send already running in an edition is recorded against that edition and banner (ix-sales only)
  function mark(ids) {
    if (S.saving) return;
    var R = running(), ta = taId(), go = ids.filter(function (id) { return R[id]; });
    if (!go.length) return;
    var byPlan = {}; go.forEach(function (id) { var p = R[id].plan; (byPlan[p.id] = byPlan[p.id] || { p: p, list: [] }).list.push(id); });
    S.saving = true; S.message = null; draw();
    var problems = [];
    var work = Object.keys(byPlan).reduce(function (chain, pid) {
      return chain.then(function () {
        var g = byPlan[pid], nl = nlOf(g.p);
        if (!nl) { problems.push(codeOf(g.p) + ': the plan data does not name its edition, so nothing was marked there.'); return; }
        return postSigned(url('salesUrl') + '/obligations/place', { edition: nl, title: ta, assign: g.list.map(function (id) { var it = { id: id, ad: R[id].slot.asset.id }; if (isSent(g.p)) it.sent = true; return it; }) }, 'Marking sends').then(function (q) {
          (q.results || []).forEach(function (x) { if (!x.ok) problems.push((S.obligations.filter(function (o) { return o.id === x.id; })[0] || {}).customer + ' in ' + codeOf(g.p) + ': ' + (x.error || 'no answer') + '.'); });
          if (q.ok !== true && !(q.results || []).length) problems.push(codeOf(g.p) + ': ' + (q.error || 'no answer') + '.');
        });
      });
    }, Promise.resolve());
    var blur = window.IxSave && typeof IxSave.blur === 'function' ? function (w) { return IxSave.blur(function () { return w; }); } : function (w) { return w; };
    return blur(work.catch(function (e) { problems.push((e && e.message) || String(e)); }).then(function () { return loadAll(true, true); })).then(function () {
      S.saving = false;
      var done = go.filter(function (id) { var o = S.obligations.filter(function (x) { return x.id === id; })[0], st = o && stateOf(o); return st === 'accepted' || st === 'sent'; }).length;   // TOAST-TRUTH
      S.message = problems.length || done < go.length
        ? { kind: 'err', text: done + ' of ' + go.length + ' marked. ' + problems.join(' ') }
        : { kind: 'ok', text: done + ' running send' + (done === 1 ? '' : 's') + ' marked against ' + (done === 1 ? 'its' : 'their') + ' edition.' };
      draw();
    });
  }

  // ── drag, with page scrolling at the edges ─────────────────
  var D = null;
  function dragStart(e, el) {
    if (S.saving || e.button !== 0) return;
    var id = el.getAttribute('data-mp-drag'), r = el.getBoundingClientRect();
    var ghost = el.cloneNode(true); ghost.className += ' ta-mp-ghost';
    ghost.style.width = r.width + 'px'; ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
    document.body.appendChild(ghost);
    D = { id: id, ghost: ghost, dx: e.clientX - r.left, dy: e.clientY - r.top, x: e.clientX, y: e.clientY, over: null, raf: 0, moved: false, sx: e.clientX, sy: e.clientY };
    document.body.classList.add('ta-mp-dragging');
    e.preventDefault();
    D.raf = requestAnimationFrame(tick);
  }
  function dragMove(e) {
    if (!D) return;
    D.x = e.clientX; D.y = e.clientY;
    if (Math.abs(D.x - D.sx) + Math.abs(D.y - D.sy) > 4) D.moved = true;
    D.ghost.style.left = (D.x - D.dx) + 'px'; D.ghost.style.top = (D.y - D.dy) + 'px';
    hover();
  }
  function hover() {
    var t = document.elementFromPoint(D.x, D.y), d = t && t.closest ? t.closest('[data-mp-drop]') : null;
    if (d !== D.over) { if (D.over) D.over.classList.remove('is-over'); D.over = d; if (d) d.classList.add('is-over'); }
  }
  function tick() {                                                           // the page scrolls while the pointer sits near an edge
    if (!D) return;
    var h = window.innerHeight, v = 0;
    if (D.y < EDGE) v = -SPEED * (1 - D.y / EDGE);
    else if (D.y > h - EDGE) v = SPEED * (1 - (h - D.y) / EDGE);
    if (v) { window.scrollBy(0, Math.round(v)); hover(); }
    D.raf = requestAnimationFrame(tick);
  }
  function dragEnd(cancel) {
    if (!D) return;
    cancelAnimationFrame(D.raf);
    var d = D.over, id = D.id, moved = D.moved;
    if (d) d.classList.remove('is-over');
    if (D.ghost.parentNode) D.ghost.parentNode.removeChild(D.ghost);
    document.body.classList.remove('ta-mp-dragging');
    D = null;
    if (cancel || !d || !moved) return;
    var t = d.getAttribute('data-mp-drop');
    if (t === 'wait') S.moves[id] = { wait: true };
    else {
      var pr = t.split('|'), P = proposals(), other = Object.keys(P).filter(function (k) { return P[k].slotId === pr[1] && k !== id; })[0];
      var from = P[id];
      S.moves[id] = { planId: pr[0], slotId: pr[1] };
      if (other) S.moves[other] = from && !from.wait ? { planId: from.planId, slotId: from.slotId } : { wait: true };   // a swap between proposals
    }
    writeMoves(); S.message = null; draw();
  }

  // ── wiring ─────────────────────────────────────────────────
  function wire(m) {
    m.addEventListener('pointerdown', function (e) { var el = e.target.closest && e.target.closest('[data-mp-drag]'); if (el && !(e.target.closest('button'))) dragStart(e, el); });
    m.addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('[data-mp-month]'))) { var k = el.getAttribute('data-mp-month'); if (k !== S.month && !S.saving) { S.month = k; S.message = null; loadAll(true, true); } return; }   // v1.0.3 always fresh
      if ((el = e.target.closest('[data-mp-accept]'))) { accept([el.getAttribute('data-mp-accept')]); return; }
      if (e.target.closest('[data-mp-accept-all]')) { var P = proposals(); accept(Object.keys(P)); return; }
      if ((el = e.target.closest('[data-mp-shift]'))) { if (!S.loading && !S.saving) { S.shift = Math.min(0, (S.shift || 0) + Number(el.getAttribute('data-mp-shift'))); S.months = rolling12(); draw(); } return; }
      if ((el = e.target.closest('[data-mp-mark]'))) { mark([el.getAttribute('data-mp-mark')]); return; }
      if (e.target.closest('[data-mp-mark-all]')) { mark(Object.keys(running())); return; }
      if (e.target.closest('[data-mp-refresh]')) { loadAll(true, true); return; }
      if ((el = e.target.closest('[data-mp-make]'))) { makeEdition(el.getAttribute('data-mp-make')); return; }   // v1.0.9
      if (e.target.closest('[data-mp-share]')) { share(); return; }                                                  // v1.0.10
      if ((el = e.target.closest('[data-mp-copy]'))) { copyMail(el.getAttribute('data-mp-copy'), el); return; }   // v1.0.11
      if (e.target.closest('[data-mp-mailsent]')) { markMailed(); return; }                                         // v1.0.12
    });
    document.addEventListener('pointermove', dragMove);
    document.addEventListener('pointerup', function () { dragEnd(false); });
    document.addEventListener('pointercancel', function () { dragEnd(true); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dragEnd(true); });
    if (window.IxHeader && typeof IxHeader.onRefresh === 'function') IxHeader.onRefresh('month-plan', function () { S.message = null; return loadAll(true, true); });
  }
  function start() {
    if (!paneEl()) return;
    mount(); myName(); loadAll(false, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.TaMonthPlan = { version: VERSION, reload: function () { return loadAll(true, true); }, proposals: proposals, state: function () { return S; } };
})();
