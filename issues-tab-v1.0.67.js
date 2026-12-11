// issues-tab-v1.0.67.js
// v1.0.67 (11 Dec 2026, Month Plan S2; Jeff ruled option 1, T-A day to day): SEND AREA. A "Send area" button beside
//   + Add PubPlan opens the Send area form (ix-send-audience v1.0.0, ix-content v1.7.6): the title's zips and zip+carrier
//   routes, one list for every edition and a list per edition letter. Nothing else changes. CSS stays v1.0.30; the form
//   brings its own (ix-send-audience-v1.0.0.css).
// v1.0.66 (11 Dec 2026, Month Plan S2 follow-up, from Jeff's Test 4 on Test Living Now):
//   1 · FRESH PLANS. The tiles were built only from the Webflow-rendered plan list, which lags a new plan by about two
//       minutes, so a new edition (TAW-101B) did not show after Refresh. Now, when the Data Worker's /plans answers
//       (ix-issue-data v1.0.247: slug, newsletterId, newsletterSlug), a plan it knows and the page does not is drawn
//       from it, the page's plans take its name, date and Planning Status, and a plan it no longer has is dropped.
//       Without v1.0.247 nothing changes. + Edition counts the letters from the same list.
//   2 · DELETE PLAN on On Deck rows too (same rules as In Planning: not released, not set to go live).
//   3 · THE ADD PUBPLAN LINE no longer says every issue starts as edition A: "Type the issue number. Add a letter for
//       a later edition (128B); it starts as a shell you fill from A here."
//   4 · OPEN ↗ stays at the right of an On Deck row when the row has a ⋯ menu (CSS v1.0.30).
//   5 · FILL WINDOW: "slot order" (no longer cut off); the splash is listed when it is copied; the zip box is gone:
//       the zips are the title's (TITLES-ADMIN send-zip-codes, shown on Send Setup), set once, not per edition.
//   6 · FILL REPORT: dark, not red, when the fill worked and only leaves items to keep or delete (red stays for a
//       failure); counts every copied item the IPP rail counts (blocks plus the newsletter's, splash and sponsors
//       included); "1 slot", not "1 slots".
//   HARDCODING: HC-P-IT66-1 the Add PubPlan line; HC-P-IT66-2 the words "splash" and "section sponsor" in the report.
// v1.0.65 (11 Dec 2026, Month Plan S2): EDITION SHELLS AND FILL FROM A. Jeff's rulings of 11 Dec
//   (claude/Month-Plan-S2-Clone-Scoping-v0_2.md, mockup canvas "Month Plan S2 · B shells and Fill from A"):
//   1 · A SHELL TAG. An edition after the first that holds only what Fill keeps (banners, articles, sponsors, a splash)
//       and has not been filled shows a small blue tag on its top edge: "Shell · 3 banners placed" (ix-issue-data
//       v1.0.243 /plans shell, shellBanners). It sits where the clone tag sits; a plan never shows both.
//   2 · FILL FROM A, in the shell's ⋯ menu: "Fill from WLN-127A…". When the first edition is not compiled and
//       current, the item is grey with the reason under it (/plans fill.why). Fill lives only on Pub Plans (ruling 6).
//   3 · THE FILL WINDOW. ix-content POST /nl-blocks/fill with dryRun first, then three equal cards: Stays (the banners,
//       articles, sponsors and splash already in the edition, and its newsletter), Copied (keep or delete each, pink in
//       the IPP), Left empty (A's other paid banners, not copied: ruling 1). Then the zip codes, filled in from A, with
//       the same same-day check as Add edition. Fill writes it and opens the clone report, which says "filled".
//   4 · On Deck rows get the same ⋯ menu when they are shells (a B of the Next issue), holding Fill from A only.
//   + Edition on the first edition is unchanged: it makes a new edition (C, D…) with the next free letter.
//   Needs ix-issue-data v1.0.243 and ix-content v1.7.5. CSS: issues-tab-v1.0.29.css.
//   HARDCODING (provisional): HC-P-MP2-7 the words of the Shell tag, the menu item and the Fill window.
// issues-tab-v1.0.64.js
// v1.0.64 (25 Nov 2026, TA Reskin S2): PUB PLANS IN THE PORTAL LOOK. Built to the canvas "One look", page S2 Pub Plans,
//   boards "Pub Plans as ruled 25 Nov" at 1440 and 1280. Jeff's rulings of 25 Nov: On Deck keeps its deep teal; the Next
//   card keeps its two colours; salmon on Pub Plans becomes the Portal red; In Planning tiles are white; the Future plans
//   tile goes and every In Planning plan shows; the Archive becomes an ix-table.
//   1 · THE SHARED TITLE ROW (ix-header v1.1.0): "Pub Plans", the \u24D8, "+ Add PubPlan" in ink, then Refresh last. The old
//       icon header and its blue outlined pill are gone. Refresh reads the Data Worker's /plans again (fresh) and redraws
//       the tiles in place: steps, Publishing status, send times, the clone tags. No page reload. A new plan made
//       elsewhere still needs a page reload; Add, Clone, Add edition and Delete reload on their own as before.
//       Without IxHeader.titleRow on the page, the old header is drawn (as v1.0.63).
//   2 · THE SAVE BLUR (IxSave.blur, ix-header v1.1.0): Set as Next, Set to go live, the automatic Next from On Deck, Add,
//       Clone, Add edition and Delete plan blur the page until the write is done. Kept sharp: the tile, Next card or On
//       Deck row being changed (drawn with ix-save-sharp while busy, so a redraw keeps it), the window an Add, Clone,
//       Add edition or Delete runs from, the ix-progress cards and the result banner. Without IxSave, nothing blurs.
//   3 · NO FUTURE PLANS TILE. Every In Planning plan shows, soonest first (Jeff, 25 Nov). FUTURE_DAYS, the fold and its
//       toggle are gone (retires HC-P-RT-2).
//   4 · THE ARCHIVE IS AN ix-table (ix-table v1.1.0), zebra rows (a read-only list), 8 rows a page, newest first. Columns
//       that earn their place: Plan, Publication date (both filter: the plan by name, the date by month), Newsletter
//       (Open \u2197, a new tab), and "+ Edition" on the one row that may take an edition (the first edition of its issue,
//       compiled and unchanged: the same test as before). A click anywhere else on a row opens the plan, view-only in the
//       IPP. The table keeps its filters and page across redraws (it is drawn once, in its own root, and given new rows).
//       It passes minWidth 960: at 1280 the content area is 1024 wide, under ix-table's 1080 default. Without IxTable
//       on the page, the archive tiles are drawn, all of them.
//   5 · THE NEXT CARD shows its send time under the date ("Sends Sun, Nov 29, 6:00 AM"), as On Deck and the tiles do.
//   6 · NO INJECTED STYLES. #it-ps-styles, #it-od-styles and #it-ed-styles move into issues-tab-v1.0.27.css, tokens only.
//       The ⓘ text says red, not salmon, and no longer mentions Future plans.
//   Needs ix-tokens-portal-look v1.0.2 (--ix-ondeck, --ix-ok-deep), ix-header v1.1.0, ix-table v1.1.0. CSS: issues-tab-v1.0.27.css.
//   Nothing else changes: Set as Next and Set to go live (Scenario 107 v7), the go-live gate on release, the clone tag,
//   Delete plan's dry run, the ix-content calls and TOAST-TRUTH are as v1.0.63.
//   HARDCODING (provisional): HC-P-RS2-1 the archive table's columns, page size 8 and minWidth 960.
// v1.0.63 (23 Nov 2026, Content Home S16): PLANS ARE MADE AND DELETED THROUGH ix-content, NOT SCENARIO 126.
// v1.0.63 (23 Nov 2026, Content Home S16): PLANS ARE MADE AND DELETED THROUGH ix-content, NOT SCENARIO 126.
//   Content Home S4 ruled (9 Nov) that ix-content's /nl-blocks/hydrate and /nl-blocks/clone take over the whole of
//   Scenario 126; this page never moved, so 126 was still writing NL-BLOCKS outside ix-content (found S16). Now:
//   1 · "+ Add PubPlan" posts to ix-content POST /nl-blocks/hydrate; "Clone" and "Add edition (clone)" / "+ Edition" post
//       to POST /nl-blocks/clone. Same body names as 126 had, JSON, signed with the Memberstack login (staff only).
//       TA_CONFIG.contentUrl (the ix-content address the Allocator already uses) replaces TA_CONFIG.makeAddIssue and
//       makeCloneIssue, which are no longer read. TOAST-TRUTH is unchanged: the echoed name, issue-number and
//       issue-number-display are checked field by field. The clone report reads ix-content's rows list.
//   2 · NEW "Delete plan" in the ⋯ menu of an In Planning or Future tile (Jeff, 23 Nov), when the plan is not
//       released and not set to go live. It opens a window that first asks ix-content what would go (dry run): the
//       PUBLICATION PLAN, its NEWSLETTER, its blocks, and the print items that list it. Delete there calls
//       POST /nl-blocks/delete-plan (ix-content v1.3.1). A refusal (released, sent or held) is shown in the window and
//       stays until closed. The ⓘ badge names ix-content instead of 126.
//   No other behaviour changes. CSS stays issues-tab-v1.0.26.css; the Delete button is ix-buttons' ix-btn--danger.
// v1.0.62 (15 Nov 2026, Legacy Sunset S2): NO MORE OLD-STYLE PLANS. Jeff ruled (15 Nov) that no old-style (picker) plan can be
//   made or edited, so the picker collections can be deleted. The header has one button, "+ Add PubPlan", which runs
//   Scenario 126 (TA_CONFIG.makeAddIssue), as "+ Add PubPlan \u00b7 New" did. "+ Add PubPlan \u00b7 Legacy" (Scenario 103,
//   TA_CONFIG.makeAddPubplan) is gone. The clone form no longer offers "Legacy pickers" (Scenario 103-CLONE,
//   TA_CONFIG.makeClonePubplan, already deleted in Make) and runs Scenario 126 only; the legacy-only check that a clone
//   made new banner picker records is gone with it. TA_CONFIG.makeAddPubplan, makeClonePubplan and cloneDefault are no
//   longer read. The \u24D8 badge no longer lists Scenario 103. Nothing else changes. CSS stays issues-tab-v1.0.26.css.
// v1.0.61 (7 Nov 2026, Jeff): ADD EDITION ON A SENT FIRST EDITION. The 31 Oct ruling is "compiled and
//   current, not necessarily released", so a first edition that has gone out (WLN-123A, now in Archive)
//   still qualifies, but the \u22EF menu was only drawn on In Planning tiles. An Archive tile now carries
//   the same \u22EF menu ("Add edition (clone)") under the same test as everywhere else: the first edition
//   of its issue, and the Data Worker's /plans cloneFrom.ok (compiled, nothing changed since). The form
//   copies from that A, offers the next free letter (WLN-123C when B exists) and starts its date a week
//   after the latest edition of the issue, as v1.0.54. Clicking the menu never opens the tile (buttons are
//   excluded from the whole-tile click). Nothing else changes. CSS stays issues-tab-v1.0.26.css.
// v1.0.60 (2 Nov 2026, Jeff, Publishing Status S2): SET AS NEXT AND SET TO GO LIVE ARE TWO ACTIONS.
//   Rulings (2 Nov): the PubPlan side and the newsletter side are separate. Set as Next moves a plan into
//   Next; Set to go live sets its newsletter to Publish Next as Current, which is what Scenario 108 acts on.
//   1. A THIN SALMON BANNER, not clickable, across the top of Pub Plans: "There is no current issue set to
//      go live." It shows whenever none of this title's newsletters is at Publish Next as Current (the same
//      test as v1.0.56's flag). The small flag beside "Next Newsletter" is gone: one place for one fact.
//   2. SET TO GO LIVE on the Next card (the button was "Set Publish Next as Current"). It is enabled only
//      when the issue is released (Data Worker /plans publish.released, ix-issue-data v1.0.138). Before
//      that it shows greyed out with "Release the issue first." under it. The Next card no longer carries
//      the salmon "Not set to go live" panel (the banner says it). A Next card that is set to go live but
//      no longer released (unlocked after it was set) shows a salmon "Set to go live, but not released"
//      line: Scenario 108 v1.3.2 skips it until it is released again.
//   3. Scenario 107 is called with mode=next (Set as Next on a tile, and the automatic Next from On Deck)
//      or mode=live (Set to go live). mode=next writes the plan's planning-status only; mode=live writes the
//      newsletter's Publishing Status only (107 v7). The success check follows the mode: next needs
//      planning-status, pubplanId and titleNextIds back; live needs nlStatus and newsletterId back.
//   4. THE STEP BAR SAYS RELEASE, not Confirm ("Release: waiting for you"), the Compile page's word.
//   Needs: ix-issue-data v1.0.138 and Scenario 107 v7, deployed together with this file.
//   Styles are injected (#it-ps-styles); CSS stays issues-tab-v1.0.26.css. HARDCODING: HC-P-IT60-1 the
//   banner, Set to go live and release words above; the banner uses the rail salmon (#C0432B, HC-P-IT56-2).
// issues-tab-v1.0.59.js
// v1.0.59 (1 Nov 2026, Jeff, Publishing Status S1): IN PLANNING TILES GET A CONTRASTING FILL.
//   Before, an In Planning tile was white (--ix-surface) on the white page, so nothing set it apart.
//   Every .it-tile--active tile (In Planning, Future plans included) is now filled with
//   --ix-cream-deep (#F1EDE2). Archive tiles keep --ix-cream-warm; the Next card and On Deck do not change.
//   On that fill the four light inks drop just under 4.5:1 (text-light and gold-ink 4.13, salmon-ink
//   4.40, ok 4.49), so inside the tile each is darkened by mixing 15% of --ix-text-dark into it
//   (gold 4.86, salmon 5.26, ok 5.24), and text-light reads as --ix-text-mid (5.09). The empty step-bar
//   segments and the footer rule used --ix-border / --ix-border-soft, which vanish on the fill; they
//   take --ix-teal at 16% over the fill. No new colour values: everything is mixed from ix tokens.
//   Styles are injected (#it-ps-styles); CSS stays issues-tab-v1.0.26.css. HARDCODING: HC-P-IT59-1
//   the fill token choice and the mix amounts (15% ink darkening, 16% teal line).
// v1.0.58 (1 Nov 2026, Jeff): AN ARCHIVED PLAN OPENS VIEW-ONLY IN THE IPP.
//   Before, an Archive tile opened only the sent newsletter, so a sent plan could not be looked at.
//   Now the tile and its title open the PubPlan in this tab (ipp-shell v1.39 opens a Locked plan
//   view-only: every view readable, nothing changeable). The open icon at the top right still
//   opens the newsletter in a new tab (tooltip "Open the newsletter"). Without a PubPlan link the
//   tile falls back to the newsletter, as before. Nothing else changes. CSS stays issues-tab-v1.0.26.css.
// v1.0.57 (1 Nov 2026, Jeff on the live v1.0.56): TWO FIXES.
//   1. THE NEXT CARD WENT BLANK WHEN SET. A Next card at Publish Next as Current takes the deep green
//      (.it-next--set, background var(--it-ok-deep)), but CSS v1.0.26 defines --it-ok-deep only on
//      .it-next-stack. Since v1.0.55 the Next card sits in .it-next-row (beside On Deck), so the
//      colour was empty and the card showed white text on the white page. The variable is now also
//      set on .it-next-row (same #0F4A37, HC-P-S7-15).
//   2. THE CLONE TAG IS SMALL AND ADDS NO HEIGHT. v1.0.56's full-width salmon strip pushed the tile
//      down. It is now a small soft-salmon tag ("Clone not finished") that sits on the tile's top
//      edge, positioned over the border, so the tile keeps its height and every title stays on the
//      same line as its neighbours. The sentence is in the tag's tooltip.
//   Nothing else changes. CSS stays issues-tab-v1.0.26.css.
// v1.0.56 (1 Nov 2026, Publishing Status): EVERY TILE SHOWS THE NEWSLETTER'S PUBLISHING STATUS.
//   Jeff (1 Nov, after Scenario 108 did not promote WLN-123A because its newsletter was never at
//   Publish Next as Current): Set as Next sets Publish Next as Current (Scenario 107 v6), and the
//   tiles give early warning.
//   1. A "Publishing status: <value>" line on the Next card, each On Deck edition and each In
//      Planning tile, the value exactly as the NEWSLETTER item holds it (Data Worker /plans
//      statusLabel, ix-issue-data v1.0.136; the page's newsletter list when the Worker has none).
//   2. The Next card: at Publish Next as Current it reads "Set to go live" (the day before its issue
//      date, Scenario 108 makes it the current issue). At anything else it reads "Not set to go
//      live", the status line turns salmon, and a "Set Publish Next as Current" button runs Set as
//      Next again for that plan. The old Released / Vendor fully set up readings are gone: release
//      and the vendor ticks no longer change the status (ipp-publish v2.70).
//   3. A small salmon flag beside "Next Newsletter" when none of this title's newsletters is at
//      Publish Next as Current.
//   4. A salmon "Clone not finished" strip on the Next card, an On Deck edition or an In Planning
//      tile while its clone has copied items still to keep or delete (/plans cloneOpen,
//      ix-issue-data v1.0.136), matching the IPP rail.
//   6. /plans is read fresh (fresh=1), so a status written by 107 or 108 shows on the next load.
//   5. Set as Next now also requires the echo to show the newsletter at Publish Next as Current
//      (107 v6 nlStatus) when TA_CONFIG.optionIds.nlPublishingStatus.publishNextAsCurrent is set.
//   Styles are injected (#it-ps-styles); CSS stays issues-tab-v1.0.26.css. HARDCODING: HC-P-IT56-1
//   the words above; HC-P-IT56-2 the salmon ink (#C0432B, the rail's) and the light salmon on dark
//   (#FFC2B3).
// v1.0.55 (31 Oct 2026, Clone Fix S2, On Deck): THE NEXT ISSUE'S OTHER EDITIONS SIT BESIDE NEXT.
//   Built to the accepted On Deck mockup (A, deep teal).
//   1. The Next Newsletter band is now a row: the Next card and an On Deck panel side by side, the
//      same size. On Deck lists every other edition of the Next issue (same issue number, e.g.
//      WLN-123B beside WLN-123A), in date order, each with its date, send time, step bar and an Open
//      link. Those editions leave In Planning. Other issues (WLN-124A) stay in In Planning. With no
//      other editions the panel stays and says "No other editions of WLN-123 yet. Add one with
//      + Edition on the Next card."
//   2. When Next has gone out (no plan is Next, and the most recent plan in Archive has editions still
//      In Planning), the first of those editions becomes Next by itself, once per page load, through
//      the same Scenario 107 write and IxToast check as Set as Next (ruled yes by Jeff). It never
//      runs while any plan is Next, and only for an edition dated today or later.
//   3. The ⓘ panel no longer says the ⋯ menu adds an edition to the latest edition (v1.0.54 moved it
//      to the first edition).
//   Styles for the row and the panel are injected by this file (#it-od-styles), so the T-A head does
//   not change; CSS stays issues-tab-v1.0.26.css. HARDCODING: HC-P-IT55-1 the On Deck words; HC-P-IT55-2
//   the deep teal (#173B3A) and the auto-Next rule (once per load, edition dated today or later).
// v1.0.54 (31 Oct 2026, Clone Fix S2, Jeff after Test 9): EDITIONS ARE ADDED FROM THE FIRST EDITION, ONCE IT IS COMPILED AND CURRENT.
//   Jeff: requiring B compiled before C, and C before D, is too restrictive; every edition is copied
//   from A, and A must be compiled with nothing changed since (ruled "compiled and current").
//   1. "Add edition (clone)" (the \u22EF menu on an In Planning tile) and "+ Edition" (the Next card)
//      now sit only on the first edition of an issue, and only when the Data Worker's /plans says it
//      may be cloned (cloneFrom.ok, ix-issue-data v1.0.135). Other editions show no \u22EF menu at
//      all; a first edition not yet compiled, or changed since, shows none either.
//   2. The Add edition form copies from that first edition; its note names it. The next free
//      letter is offered as before, and the date starts a week after the latest edition of the issue.
//   The Worker refuses the same cases, so the rule holds even without this page. CSS unchanged
//   (issues-tab-v1.0.26.css). Needs ix-issue-data v1.0.135; with an older Worker, cloneFrom is
//   missing and no edition can be added from this page.
// v1.0.53 (31 Oct 2026, Clone Fix S1, Jeff): THE CLONE REPORT OPENS THE NEW PLAN.
//   The report's "Got it" button is now "Open <plan name>" (for example "Open WLN-123B") and
//   opens that plan's PubPlanner in this tab, the way a tile click does (v1.0.32). The address
//   is PUBPLAN_PATH_PREFIX plus pubplanSlug from Scenario 126 v2.14; without it (126 v2.13 or
//   older) the slug 126 asks Webflow for, the plan name in lower case. CSS unchanged
//   (issues-tab-v1.0.26.css).
// v1.0.52 (31 Oct 2026, Clone Fix S1): the version badge reads 1.0.52. v1.0.51 shipped with the
//   badge still saying 1.0.50. Nothing else changes. CSS unchanged (issues-tab-v1.0.26.css).
// v1.0.51 (31 Oct 2026, Clone Fix S1, Jeff): AN EDITION COPIES EVERYTHING.
//   Ruled 30 Oct, reversing 10 Oct: a clone, edition or not, copies the
//   whole newsletter (articles, ads, sponsors, events, listings, the words,
//   the send setup), and every copied item waits for Keep or Delete.
//   1. The Add edition form no longer says ads, sponsors, events, listings
//      and the greeting start empty. It says everything is copied and each
//      item waits for Keep or Delete.
//   2. The clone report counts the copied items waiting to be confirmed
//      (pendingCount from Scenario 126 v2.13), and names the Words and Send
//      Setup fields copied onto the newsletter (nlCarried). Without those
//      keys (126 v2.12 or older) it reports ads to approve, as before.
//   Needs ix-issue-data v1.0.132 and Scenario 126 v2.13. CSS unchanged
//   (issues-tab-v1.0.26.css).
// v1.0.50 (Reserved Tiles Build S4 · 23 Oct 2026, Jeff): REFRESH SLOTS IS RETIRED.
//   Ruled 23 Oct: the Default Layout only shapes the next plan added. A plan that already exists
//   keeps its slots; when the Default Layout changes, Jeff edits that plan by hand on the IPP.
//   The S3 closure's "Default layout changed" button is dropped too (no button, no compare).
//   1. "Refresh slots\u2026" is gone from the \u22EF menu. The menu now holds only "Add edition
//      (clone)", on the latest edition of its issue, as in v1.0.49. A tile with no edition to add
//      shows no \u22EF at all.
//   2. All Refresh code is out of the page: the plan check (HC-P-RT-3), the confirm box, the
//      request to Scenario 126 op=refresh, the read-back, and the /plan-board address swap
//      (HC-P-IT44-2). This page no longer calls /plan-board. TA_CONFIG.planBoard is no longer
//      read; leaving it in the head does no harm.
//   3. The \u24D8 badge text no longer mentions Refresh slots.
//   Scenario 126 keeps its op=refresh route; nothing calls it. CSS unchanged: issues-tab-v1.0.26.css
//   (.it-note--bad and .it-note--ok stay; they are small and harmless unused).
//   HARDCODING: retires HC-P-RT-3 (page side) and HC-P-IT44-2. HC-P-IT44-1 now covers only the
//   Future plans words. HC-P-RT-2 (FUTURE_DAYS 21) unchanged.
//
// v1.0.49 (Reserved Tiles Build S3 · 23 Oct 2026, Jeff after the test run): + EDITION MOVES INTO THE MENU.
//   1. The "+ Edition" link is off the In Planning and Future tile face. The \u22EF menu now carries
//      "Add edition (clone)" above "Refresh slots\u2026", and only on the latest edition of its issue
//      (the same test the link used). The tile foot is the status line and Set as Next. The Next band
//      keeps its own + Edition button (it has no menu). The menu shows when either item applies.
//   2. Each Scenario 126 call names its progress card (ix-progress v1.0.3, fetch option ixLabel):
//      "Refresh slots", "Add edition", "Clone", "Add PubPlan". Before, every 126 call was titled
//      "Add PubPlan" because makeAddIssue and makeCloneIssue share one webhook. Older ix-progress
//      ignores the option and names the card as before.
//   CSS unchanged: issues-tab-v1.0.26.css.
//
// v1.0.48 (Reserved Tiles Build S3 · 23 Oct 2026): "Send time not set" (Jeff, 23 Oct). When a plan's
//   newsletter has no send time, the tile shows that line in gold where "Sends …" would be, instead of
//   leaving the line out, so every In Planning tile has the same lines in the same places.
//   Pairs issues-tab-v1.0.26.css.
//
// v1.0.47 (Reserved Tiles Build S3 · 23 Oct 2026): THE STEP PILL BECOMES A STEP BAR (Jeff, 23 Oct).
//   Five equal segments on one line, left to right: Setup · Compile · Confirm · Vendor · Ready, each
//   with a small label above its bar. Green = step done; gold = the step the plan is on; salmon = the
//   step it is on has a problem (Compile with things to fix); pale grey = not reached. Under the bar one
//   small grey line about the current step only ("Compile: 11 to fix", "Setup: 0 of 5 filled").
//   Ready is green when the vendor is fully set up. A locked plan shows all five green and "Sent".
//   No newsletter linked: all grey, "No newsletter linked". Same Worker answer as v1.0.41 (plans[].publish
//   .steps); fixed height, so tiles do not jump when the Worker answers. Same bar on the Next band, in
//   white. Date lines unchanged (ruled 23 Oct: keep both). Pairs issues-tab-v1.0.25.css.
//
// v1.0.46 (Reserved Tiles Build S3 · 23 Oct 2026): TILE LAYOUT IN A FIXED ORDER (Jeff, 23 Oct).
//   An In Planning tile now reads top to bottom: name, date lines, step pill, notes, then the foot:
//   status line, "+ Edition" as one quiet link flush left, and Set as Next as a full-width button at
//   the bottom, the same place on every tile (it used to share one line with two links and overflowed).
//   Refresh slots is off the tile face: a small "\u22EF" menu sits beside the open icon at the top
//   right; it opens a one-item menu "Refresh slots\u2026". Click outside or Escape closes it.
//   Future plans is no longer a full-width bar under the grid: it is a tile of the same size, cream,
//   sitting last in the In Planning row, showing the count and "more than 21 days out"; clicking it
//   shows the future plans as a second row of ordinary tiles under a small "Future plans" label, and the
//   card then reads "Hide". Behaviour of Refresh, Set as Next and + Edition is unchanged.
//   Pairs issues-tab-v1.0.24.css.
//
// v1.0.45 (Reserved Tiles Build S3 · 23 Oct 2026): REFRESH SENDS ITS OWN ROW LIST. Scenario 126 v2.11 no
// v1.0.45 (Reserved Tiles Build S3 · 23 Oct 2026): REFRESH SENDS ITS OWN ROW LIST. Scenario 126 v2.11 no
//   longer reads the plan from the Data Worker (Make would not accept that module, so 126 could not be
//   switched on). The page already reads the plan and checks it before asking (HC-P-RT-3); it now sends
//   what it read: rowIds (the ids of the blocks it saw, comma separated) and planName (for the new blocks'
//   names). 126 deletes exactly those rows, refuses when the list does not match expectRows, and lays the
//   Default Layout down. The eligibility check therefore runs here only, a moment before the request
//   (ruling asked in S3). The read-back after the refresh (TOAST-TRUTH) is unchanged. Also: a note's
//   Close link sits on its own line, flush with the note's text (it was indented a few pixels).
//   Pairs issues-tab-v1.0.23.css. Needs Scenario 126 v2.11.
//
// ============================================================
// v1.0.44 — FUTURE PLANS FOLD, AND REFRESH SLOTS (Reserved Tiles Build S3 · 22 Oct 2026)
//
//   RT-10. In Planning keeps its soonest-first order, but only plans that
//   send (or, with no send time, publish) within the next 21 days show
//   open. The rest sit under a "Future plans · N" fold, closed when the
//   tab opens; one click opens it, one closes it (HC-P-RT-2, FUTURE_DAYS).
//   A plan with no date at all stays open, so it is never hidden.
//
//   RT-12. Every In Planning and Future plan tile has a small "Refresh
//   slots" link (only when TA_CONFIG.makeAddIssue, the 126 webhook, and
//   TA_CONFIG.planList are set). The link checks first, then asks:
//     1. The page reads that plan through the Data Worker's /plan-board
//        (fresh). A plan qualifies only when no block holds an article,
//        an ad, a reserved print item (allocation), a list or a note,
//        and the plan is not locked (HC-P-RT-3). A plan that does not
//        qualify says why on the tile, in a note with Close; nothing is
//        sent.
//     2. A plan that qualifies opens the tile's confirm box: "Refresh
//        slots from the Default Layout? The N empty blocks on WLN-988A
//        are deleted and the title's Default Layout is laid down again.
//        Nothing is lost: none of them holds anything." Refresh slots /
//        Cancel. Cancel puts the tile back exactly as it was.
//     3. Refresh sends 126 op=refresh with the plan id, the title id and
//        the row count the page saw (expectRows). 126 checks again,
//        deletes the rows, lays the Default Layout down, and answers
//        { ok, deleted, created }; a refusal answers { ok:false, error }.
//     4. TOAST-TRUTH: the page reads the plan again (fresh) and says done
//        only when none of the old rows remain and the new row count is
//        what 126 says it created. Green toast fades; any failure stays
//        on the tile in a red note with Close.
//   The /plan-board address is TA_CONFIG.planBoard when set, else
//   TA_CONFIG.planList with /plans swapped for /plan-board
//   (HC-P-IT44-2, the reverse of HC-P-PK50-1).
//   NEW KEY (optional)  TA_CONFIG.planBoard.
//   Pairs issues-tab-v1.0.22.css (.it-future fold, .it-rf link and
//   notes). Needs Scenario 126 with the op=refresh route (contract in
//   the S3 closure) and ix-issue-data v1.0.75.
//   HARDCODING: HC-P-RT-2 FUTURE_DAYS 21; HC-P-RT-3 the eligibility rule
//   (page and 126 both apply it, by design); HC-P-IT44-1 the English words
//   of the fold and the Refresh flow; HC-P-IT44-2 the address swap.
// ──────────────────────────────────────────────────────────
//
// v1.0.43 — TWO DATES ON A TILE (106 Gap Interview S3 · 19 Oct 2026)
//
//   Ruled by Jeff: the publication date on the plan is the masthead date
//   and does not change; the send time lives on the edition's newsletter
//   and can. Both are shown. WLN-901A read "Sunday, October 18 · Date has
//   passed" after Send Setup moved the send to Oct 21.
//   - The Worker's /plans (ix-issue-data v1.0.65) answers sendAt per
//     plan; S.send keeps it by plan id.
//   - An In Planning tile shows, under the publication date, a line
//     "Sends Wed, Oct 21, 9:45 PM" when the time is known. The relative
//     line ("in 2 days", "Date has passed") follows the send time when
//     there is one and the publication date otherwise, and reads "Send
//     time has passed" in the first case.
//   - Nothing else changed. Archive tiles are as before.
//   Pairs with issues-tab-v1.0.20.css (.it-send).
//
// ---- v1.0.42 header follows ----
// issues-tab-v1.0.42.js
// ============================================================
// v1.0.42 — COMPILE SAYS HOW MUCH IS LEFT TO FIX (IPP Build S20 · step 2)
//
//   Ruled 16 Oct (Jeff): the pill read "Compile" while the Publish page
//   showed 13 red tiles. Now the Worker (ix-issue-data v1.0.60) answers
//   the page's last pre-check count as the compile step's n (of null),
//   recorded by ipp-publish v2.18 each time it checks.
//   1 · A step with n and no of prints the bare number: "COMPILE 13".
//       Zero prints "COMPILE 0". No count (never opened on Publish)
//       prints "COMPILE", as before.
//   2 · Compile with a count above zero is salmon, not gold (CSS
//       v1.0.19, .it-step--bad): things are waiting on you. Hover says
//       when it was last checked.
//   3 · The Worker now lets the newsletter's Publishing Status outrank
//       the tick fields, so a legacy plan in Next reads Ready, as its
//       band does. Nothing changes in this file for that.
//   Pairs with issues-tab-v1.0.19.css. Needs ix-issue-data v1.0.60; on
//   v1.0.59 the count is absent and the pill reads as v1.0.41 did.
// ============================================================
//
// ============================================================
// issues-tab-v1.0.41.js
// ============================================================
// v1.0.41 — THE PUBLISH STEP ON EVERY TILE (IPP Build S20, 16 Oct)
//
//   Ruled 15 Oct (Jeff): each PubPlan tile shows where the plan is on
//   the way out — Setup · Compile · Confirm · Vendor · Sent — with the
//   number that matters inside that step.
//
//   1 · One pill per In Planning tile and per Next band, under the
//       date: the current step's name, and its number when the step
//       has one (Setup 3/5 fields filled; Vendor 2/5 ticks). Compile
//       and Confirm carry no number. "Ready" means the vendor has it
//       fully set up and it goes on the send date; "Sent" is a locked
//       plan. Archive tiles already say Sent and get no pill.
//   2 · The answer comes from the Data Worker: GET TA_CONFIG.planList
//       ?titleAdminId=TA_CONFIG.taItemId (ix-issue-data v1.0.59, the
//       route the Allocator already reads) answers plans[].publish,
//       read from the same NEWSLETTER fields the IPP Publish tab reads.
//       This file holds no step rules: the pill prints what the Worker
//       answers (step, label, n, of). Hover lists every step.
//   3 · The pill is a fixed box (CSS v1.0.18): 112 × 22, never sized to
//       its text, so tiles line up. It is drawn from first paint:
//       dashed "Checking" until the Worker answers, then the step; grey
//       "No email" for a plan with no newsletter; grey "Unknown" with
//       the reason on hover when the Worker cannot be read. No
//       TA_CONFIG.planList: no pill row at all, one console warning.
//   4 · The pill reads the Worker once per page load. A Set as Next
//       redraws the tiles from the same answer (the step does not move
//       with Next). + Edition reloads the page, as before.
//   HARDCODING: HC-P-S20-3 the pill's own words ("Checking", "No email",
//       "Unknown"), en-US page copy, same class as HC-013. The step
//       names are the Worker's (HC-P-S20-1 there).
//   Pairs with issues-tab-v1.0.18.css. Needs ix-issue-data v1.0.59;
//   an older Worker answers no publish, so every pill says "No email".
// ============================================================
//
// ============================================================
// issues-tab-v1.0.40.js
// ============================================================
// v1.0.40 — A DEMOTED PLAN'S NEWSLETTER GOES BACK TO DRAFT (S8, 11 Oct)
//
//   Ruled 11 Oct (Jeff, option A): when Set as Next moves another
//   plan out of Next, that plan's newsletter goes back to Draft, so
//   Scenario 108 can never send an issue that was moved aside.
//   Scenario 107 v5 does the reset and answers resetNlIds.
//
//   1 · The confirm is a salmon warning when another plan leaves
//       Next: a bold line naming it ("WLN-998B leaves Next"), what
//       happens to it and its newsletter, then the question. The
//       tile border turns salmon while it is open. (Jeff: "has to be
//       more prominent".) With nothing else in Next it is the plain
//       confirm, as before.
//   2 · resetNlIds (107 v5) lists the newsletters it set to Draft,
//       24-character ids run together. A moved tile's newsletter is
//       shown as Draft only when its id is in that list.
//   3 · Backstop: an In Planning tile whose newsletter is Ready to
//       Publish or Publish Next as Current shows a salmon note. That
//       state should not exist under one-Next; if it does, 108 would
//       send it on its date.
//   Requires 107 v5 for 2. Pairs with issues-tab-v1.0.17.css.
// ============================================================
//
// ============================================================
// issues-tab-v1.0.39.js
// ============================================================
// v1.0.39 — ONE NEXT PER TITLE (IPP Build S8, 11 Oct)
//
//   Ruled 11 Oct (Jeff): only one plan is in Next at a time, editions
//   included. Setting a plan to Next moves any other Next plan of the
//   title back to In Planning. Scenario 107 v4 does the move.
//
//   1 · The Set as Next confirm names the planned action. When
//       another plan is Next it says which one moves back, e.g.
//       "WLN-998B is Next now and moves back to In Planning."
//   2 · 107 v4 answers titleNextIds: the ids of every plan of this
//       title that is Next after the run, read back from Webflow.
//       The page sends titleNextIds = this plan's id in `sent`, so
//       IxToast goes green only when this plan is the title's one
//       and only Next.
//   3 · On a verified answer, any other tile in Next moves back to
//       In Planning in place (no reload). The move is proven by
//       titleNextIds, not assumed.
//   Requires Scenario 107 v4. With 107 v3 the echo has no
//   titleNextIds, so the toast is amber (unverified) and nothing
//   moves. Ship both together.
//   No CSS change. Pairs with issues-tab-v1.0.16.css.
// ============================================================
//
// ============================================================
// issues-tab-v1.0.38.js
// ============================================================
// v1.0.38 — + EDITION FIXES FROM THE 998C TEST (11 Oct)
//
//   1 · Date was blank. The page's data-publication-date is not an
//       ISO date on the live site, and + Edition only read ISO. It
//       now uses the same date the board sorts by (issueDate), so the
//       default is the source's date + 7 days.
//   2 · Same-day zip check compared that same unreadable date, so it
//       could never refuse. Fixed the same way.
//   3 · Zip hint now says which case it is: the page carries no zips
//       at all (Designer binding missing) vs this edition has none
//       saved.
//   4 · A refusal now shows the Worker's own reason when 126 passes
//       it on (workerError), and the message no longer doubles
//       "Nothing was created" or ends in "..".
//   5 · A changed field keeps its gold border while the cursor is in
//       it; the blue focus ring no longer sits on top of the gold.
//
// v1.0.37 — NEXT COLOURS, SOONEST FIRST, + EDITION ON LIVE PLANS ONLY
//
//   Ruled 10 Oct (Jeff):
//   1 · Next Newsletter tiles take their colour from the linked
//       newsletter's Publishing Status (read from the newsletter list on
//       the page, data-nl-status):
//         gold         anything else (Draft): still being built
//         green        Ready to Publish: released, waiting on the vendor
//         deeper green Publish Next as Current: vendor fully set up
//       A Next plan with a Draft newsletter is normal now, so the old
//       red "newsletter did not change" state and its Retry are gone.
//   2 · Set as Next (Scenario 107) writes only the PubPlan's Next. The
//       tab no longer asks 107 to echo a newsletter status; it checks
//       planning-status and the PubPlan id only.
//   3 · In Planning sorts soonest send date first, like Next.
//       Archive stays most recent first.
//   4 · + Edition shows only on In Planning and Next tiles, never on
//       Archive (and still only on the latest edition of its issue).
//
//   TA_CONFIG needs one new label (listed in the missing-config notice
//   until it is there):
//     optionLabels.nlPublishingStatus.readyToPublish = 'Ready to Publish'
//   optionIds.nlPublishingStatus.publishNextAsCurrent is no longer read.
//   Pairs with issues-tab-v1.0.15.css.
// ============================================================
//
// v1.0.36 — EDITION LETTERS ALWAYS; + EDITION ON THE LATEST ONLY
//
//   Ruled 10 Oct (Jeff):
//   1 · + Edition shows only on the latest edition of each issue (the
//       highest letter; a plan with no letter counts as A). With WLN-998,
//       998B and 998C on the page, only 998C carries it.
//   2 · + Add PubPlan · New always names edition A: typing 122 makes
//       WLN-122A (issue-number-display 122A, edition-letter A). The
//       preview shows the A. Typing a letter yourself still works.
//       + Add PubPlan · Legacy is unchanged.
//   Plans made before this (e.g. WLN-998) keep their name; rename them
//   in Webflow if wanted (name, issue-number-display, edition-letter).
//   Pairs with issues-tab-v1.0.14.css (Set as Next sits at the right).
//   Nothing else changed from v1.0.35.
// ============================================================
//
// v1.0.35 — CLONE OFF THE TILES
//
//   Ruled 10 Oct (Jeff): a new issue starts from + Add PubPlan · New, and
//   a same-issue send is + Edition. Ads run seven days and do not carry
//   over, so copying a whole issue forward has no remaining use. The
//   Clone button is gone from every tile; + Edition is the only one.
//   The clone modal and its submit code stay in this file, unused, and
//   126 / the Worker keep the clone path, which + Edition runs on.
//   Legacy 103-CLONE (TA_CONFIG.makeClonePubplan) is no longer reachable
//   from this page.
//   Nothing else changed from v1.0.34.
// ============================================================
//
// v1.0.34 — + EDITION ON EVERY TILE
//
//   Ruled 10 Oct (Jeff): editions are added one at a time. Each one is
//   the same issue again, a week after the source or to other towns.
//   It shares the source's articles and layout; its ads, sponsors,
//   events, listings and greeting start empty (they are its own).
//
//   A "+ Edition" button sits beside Clone. It opens one small form:
//     Edition    the stem is locked (WLN-122); the letter is the next
//                one not used by any plan of that issue on this page.
//     Date       the source's date + 7 days.
//     Zip codes  the source edition's zips, from the newsletter list's
//                data-nl-zips attribute (bind it to NEWSLETTER
//                send-zip-codes). Blank when the attribute is missing.
//   Each field gets the gold dirty border once changed from what it
//   opened with; Cancel closes without writing anything.
//   Refused before anything is sent:
//     - the letter is already a plan of this issue;
//     - a zip that another edition of this issue sends on the same day
//       (a zip may repeat on different days, never twice on one day).
//   It fires Scenario 126 v2.5 (TA_CONFIG.makeCloneIssue) with the clone
//   fields plus edition=1, editionLetter and sendZipCodes. 126 writes
//   PUBLICATION PLAN edition-letter and NEWSLETTER send-zip-codes; the
//   Worker (ix-issue-data v1.0.31, /clone-rows&edition=1) empties the
//   per-edition fields. Same TOAST-TRUTH check as Clone.
//
//   + Add PubPlan · New now also sends editionLetter: the label's letter,
//   or A when the label has none (122 is edition A).
//
//   HC-P-S7-14  the +7 day default. Ruled by Jeff; a title setting later.
// ============================================================
//
// v1.0.33 — "ACTIVE" IS NOW "IN PLANNING"
//
//   Ruled 10 Oct (Jeff): the middle zone is titled "In Planning". Its
//   plans are In Progress and still being built; "Active" read as if
//   they were live. The empty Next zone's hint now says "Pick a PubPlan
//   that is In Planning and choose Set as Next." The zone itself is
//   unchanged: Planning Status In Progress (or missing). HC-013 copy.
//   Nothing else changed.
//
//
// ──────────────────────────────────────────────────────────
// v1.0.32 — THE PLAN OPENS IN THIS TAB
//
//   Ruled 9 Oct: the IPP is a sheet you open and close, not another
//   browser tab. Active and Next tiles now open the PubPlan page in the
//   same tab (they opened a new one since v1.0.18). Close plan on the
//   IPP (ipp-shell v1.12) brings you back here, to the Pub Plans tab.
//   Cmd/Ctrl-click still opens a new tab, as any link does.
//   The published NEWSLETTER on Archive tiles still opens in a new tab:
//   it is a different site, not a surface of this one.
//   Nothing else changed from v1.0.31.
// ──────────────────────────────────────────────────────────
////
//
// ──────────────────────────────────────────────────────────
// v1.0.31 — ADD · NEW: ONLY THE FIELDS 126 USES
//
//   The Add modal's Edition ("e.g. Holiday") and Name boxes are
//   Scenario 103 fields. 126 never reads them, so on the New path they
//   were blanks that did nothing and confused what to type. Add · New
//   now shows only Issue Number and Publication Date. The plan name is
//   built from them and shown in the preview ("Plan name: WLN-122A"),
//   never typed. The help line says what a letter means: a second
//   edition of the same issue.
//   Add · Legacy gets the same: Scenario 103's blueprint (read 9 Oct)
//   never reads edition or name either, so both boxes are gone from
//   both modals. The form still sends them (empty) so nothing that
//   listens breaks.
// ──────────────────────────────────────────────────────────
////
//
// ──────────────────────────────────────────────────────────
// v1.0.29 — ADD A PUBPLAN: NEW BESIDE LEGACY
//
//   + Add a PubPlan still fires Scenario 103 (TA_CONFIG.makeAddPubplan).
//   A second button fires Scenario 126 v2.3, which builds the issue's
//   NL-BLOCKS slots from the title's Default Layout, each born with its
//   design. Both coexist until the new path is trusted.
//
//   NEW KEY  TA_CONFIG.makeAddIssue   the 126 webhook (same URL as
//            makeCloneIssue).
//
//   makeAddIssue set   → header shows "+ Add PubPlan · New" and
//                        "+ Add PubPlan · Legacy".
//   makeAddIssue unset → one button, "+ Add a PubPlan", exactly as before.
//   Same modal, same fields, same TOAST-TRUTH check for both. The modal
//   title says which one is running. A refusal from 126 (name taken,
//   Webflow refused) is shown in the modal, not as a green check.
//
//   Nothing else changed from v1.0.28.
// ──────────────────────────────────────────────────────────
////
//
// ──────────────────────────────────────────────────────────
// v1.0.28 — CLONE INTO SLOTS (new model) BESIDE LEGACY CLONE
//
//   Legacy Clone (Scenario 103-CLONE, TA_CONFIG.makeClonePubplan)
//   copies the seven old picker records and writes no NL-BLOCKS, so
//   the clone opens with an empty IPP Picker. Scenario 126 v2.3 now
//   clones the new way: every slot of the source issue, contents and
//   all, into the new issue's NL-BLOCKS rows. Ended events are left
//   behind; ads come over flagged for acknowledgement.
//
//   NEW KEY  TA_CONFIG.makeCloneIssue   the 126 webhook (same URL as
//            makeAddPubplan once Add runs through 126).
//   NEW KEY  TA_CONFIG.cloneDefault     'slots' or 'legacy'. Unset =
//            'legacy', so nothing changes until it is set.
//
//   Both URLs set → the Clone modal shows a choice, "Slots" or
//   "Legacy pickers", preset from cloneDefault. One URL set → that
//   one is used, no choice shown. When legacy retires, remove
//   makeClonePubplan and the choice disappears.
//
//   A slots clone answers with what it left behind and what needs an
//   OK. The banner says so and waits for a click before refreshing,
//   so a dropped event is never reported only in passing:
//     "WLN-999 created · 2 ads to approve · 1 past event not carried
//      over: Old fair (ended 2026-10-03)"
//   Banner colour: green when there is nothing to act on, salmon when
//   there is. Verification (TOAST-TRUTH) is unchanged: the echoed
//   name, issue-number and issue-number-display must match.
//
//   Nothing else changed from v1.0.27.
// ──────────────────────────────────────────────────────────
////
// ──────────────────────────────────────────────────────────
// v1.0.27 — NEXT TILE CAN OPEN THE IPP ON A CHOSEN VIEW
//
//   v1.0.26 assumed the PubPlan page had a Webflow "Promote" tab and
//   linked with #ix-tabs=<name> (key TA_CONFIG.ippPromoteTab). It has
//   no such tab: the IPP embed switches its own views (Picker, Layout,
//   Publish), and Promote is a step inside Publish. That code is
//   REMOVED; ippPromoteTab is no longer read.
//
//   Now: set TA_CONFIG.ippNextView to 'publish' (or 'layout') and the
//   Next band's gold button links to the PubPlan page with
//   #ipp-view=<view>, which ipp-shell v1.4 opens on load. The button
//   reads "Open Publish" / "Open Layout". Unset (the default), the
//   button stays "Open PubPlan" and the page opens on Picker.
//
//   Nothing else changed from v1.0.26.
// ──────────────────────────────────────────────────────────
////
// ──────────────────────────────────────────────────────────
// v1.0.26 — THE WHOLE TILE OPENS AGAIN; PROMOTE TAB LINK
//
//   WHOLE-TILE CLICK RESTORED. Before v1.0.23 the entire card was a
//   link. v1.0.23 made only the issue code and the small icon open
//   it. Now a click anywhere on a tile or Next band opens it again,
//   except on its buttons, links and the confirm box. Destinations
//   are unchanged (v1.0.18):
//     Active / Next → PubPlan page, new tab.
//     Archive       → published newsletter, new tab; falls back to
//                     the PubPlan page, same tab.
//   A click that ends a text selection does not navigate, so the
//   code and dates can still be copied. Cmd/Ctrl-click also opens a
//   new tab. The code stays a real link for keyboard users.
//
//   PROMOTE TAB. The Next band's gold button opens the PubPlan page
//   straight on its Promote tab when TA_CONFIG.ippPromoteTab holds
//   that tab's Webflow tab name. The link carries
//   #ix-tabs=<name>, which ix-return (v1.0.1) on the PubPlan page
//   reads on load to click the tab. Button reads "Open Promote tab".
//   Without the key, the button stays "Open PubPlan", unchanged.
//
//   Needs issues-tab-v1.0.11.css (pointer cursor, hover lift).
// ──────────────────────────────────────────────────────────
////
// ──────────────────────────────────────────────────────────
// v1.0.25 — A RETRY CLEARS ITS OWN OLD MESSAGE
//
//   Set as Next now passes a per-PubPlan key to IxToast:
//     key: 'issues-tab:set-next:' + pubplanId
//   With ix-success-toast v1.0.1, a new attempt on an issue closes
//   that issue's earlier failure or "not confirmed" message before
//   it starts. Messages about other issues stay.
//
//   Harmless against ix-success-toast v1.0.0 (it ignores the key).
//   Nothing else changed from v1.0.24.
// ──────────────────────────────────────────────────────────
////
// ──────────────────────────────────────────────────────────
// v1.0.24 — OUT OF THE PUBLISHER-WRAPPER WILDCARD FOR GOOD
//
//   v1.0.23 shipped with invisible buttons: the confirm "Set as
//   Next" rendered white text on a white button, and every tile
//   background (notes, dots, the Next band) came out white.
//
//   Cause: title-admin-page-design carries
//     section.publisher-wrapper * { background-color: white !important }
//   which repaints every element inside the T-A card. v1.0.23 did
//   not follow the ix-tokens neutraliser rule, so it lost.
//
//   Fix, in title-admin-page-design-v1.4.41: the wildcard now skips
//   anything inside an element with class `ix-own`. This file puts
//   `ix-own` on its root (.it-overview). Component CSS then applies
//   normally, with no !important and no specificity games.
//
//   Also:
//     · Confirm question is a <div>, not a <p>. Webflow's site-wide
//       paragraph style (large serif) was overriding it.
//     · The confirm button is no longer auto-focused. The focus
//       ring was the blue border on the empty-looking button.
//     · The "already says Publish Next as Current" note reworded so
//       it says what is out of step and what the button does.
//
//   REQUIRES title-admin-page-design-v1.4.41.css and
//   issues-tab-v1.0.10.css. Ship all three together.
// ──────────────────────────────────────────────────────────
////
// ──────────────────────────────────────────────────────────
// v1.0.23 — THREE ZONES: NEXT NEWSLETTER · ACTIVE · ARCHIVE
//
//   Redesigned tiles, from Pub Plans tile review v0.1 (accepted
//   2026-09-25). Paired with issues-tab-v1.0.9.css and Scenario
//   107 blueprint v2. Ship all three together.
//
//   ZONES, top to bottom:
//     Next Newsletter  Planning Status = Next. Teal band per issue.
//                      More than one is allowed (segmented sends).
//                      Soonest first. Empty state when none.
//     Active           Planning Status = In Progress, or blank, or
//                      anything unrecognised. Latest first.
//     Archive          Planning Status = Locked. Latest 8, then a
//                      "Show all" link. Hidden when empty.
//
//   "PROMOTE TO NEXT" IS NOW "SET AS NEXT". The IPP Promote tab
//   keeps the word Promote for the full hand-off (Mailchimp,
//   Nexstar order, HTML attachment).
//
//   SET AS NEXT, step by step:
//     1. Click opens a question inside the tile, gold border,
//        with a Cancel link that puts the tile back. Escape also
//        cancels. The browser confirm() box is gone.
//     2. Confirm fires Scenario 107 with the PubPlan ID added to
//        the payload. The tile shows "Setting…" until 107 answers.
//     3. 107 v2 writes NEWSLETTERS.publishing-status = Publish
//        Next as Current AND PUBLICATION PLAN.planning-status =
//        Next, then echoes both plus the PubPlan ID.
//     4. IxToast checks all three. Green: the tile moves to Next
//        in place, no reload. Amber: the tile stays in Active and
//        says "not confirmed". Red: the tile goes back to ready.
//     No other Next issue is touched. Several can be Next at once.
//
//   THE CHECK MARK ON EVERY PAGE LOAD. A Next tile reads its
//   newsletter's own status from the hidden newsletter-source list
//   (.newsletter-source [data-nl-id] → data-nl-status), joined on
//   the PubPlan's data-newsletter-id. No new Designer binding.
//     ✓ green  data-nl-status equals the configured label
//     ✗ red    it holds anything else, or no newsletter is linked.
//              Retry fires 107 again.
//     ? grey   the newsletter is not in this page's list, or the
//              label is not configured. We do not claim either way.
//
//   NO LITERALS. Every option label and ID comes from TA_CONFIG:
//     optionIds.planningStatus.next          (sent-vs-echo check)
//     optionIds.nlPublishingStatus.publishNextAsCurrent
//     optionLabels.planningStatus.{inProgress,next,locked}
//     optionLabels.nlPublishingStatus.publishNextAsCurrent
//   The v1.0.20 key optionIds.publishStatus.publishNextAsCurrent is
//   no longer read. publishStatus holds the ARTICLES field (Draft /
//   Live); the NEWSLETTERS option now has its own group. A missing
//   key shows a visible notice at the top of the tab and the action
//   that needs it refuses. It never falls back to a guess.
//
//   HC-014 RETIRED. Zone sorting no longer compares hardcoded
//   labels. It reads TA_CONFIG.optionLabels.planningStatus and also
//   accepts the option IDs, case-insensitive.
//
//   HC-017 CORRECTED. The old entry said the Scenario 107 URL was
//   a PLACEHOLDER bare constant in this file. Stale since v1.0.22:
//   the URL lives in TA_CONFIG.makePromoteNext. Exposure of the
//   URL's CDN history is tracked as HC-049, not here.
//
//   STALE COMMENT REMOVED. The promote section said 107 answers
//   with a 302 redirect. It answers with a JSON echo (v1.0.19 on).
//
//   TILE MARKUP. Cards are no longer one big <a> wrapping buttons.
//   Each tile is an <article>; the issue code is the link (and the
//   small open icon). Destinations are unchanged from v1.0.18:
//     Active / Next → PubPlan page, new tab.
//     Archive       → published newsletter, new tab; falls back to
//                     the PubPlan page, same tab.
//
//   SCROLL. Every re-render restores the window position. Clicking
//   a control never jumps the view.
//
//   Add a PubPlan and Clone are unchanged from v1.0.22 byte for
//   byte, apart from Clone's button copy ("Clone", no arrow) and
//   its new visual class. Its data attributes and handler are the
//   same.
// ──────────────────────────────────────────────────────────
//
// ──────────────────────────────────────────────────────────
// v1.0.22 — THREE WEBHOOK URLS MOVED OUT OF THIS FILE
//
//   This file is served from a PUBLIC GitHub repo via jsDelivr.
//   jsDelivr only serves public repos, so anything hardcoded here
//   is world-readable. Three Make webhook URLs were sitting in it
//   as bare constants:
//
//     MAKE_ADD_PUBPLAN_URL      Scenario 103   (creates PubPlans)
//     MAKE_CLONE_PUBPLAN_URL    Scenario 103-CLONE
//     MAKE_PROMOTE_NEXT_URL     Scenario 107
//
//   The T-A head config block carries the comment "Config: never
//   put this in GitHub" above the webhook list. These three were
//   the exception, and the exception was a mistake I introduced
//   at v1.0.5 and repeated at v1.0.8 and v1.0.11 rather than one
//   Jeff asked for.
//
//   All three now read from TA_CONFIG, matching the ~25 webhooks
//   already there. No literal remains. If a key is missing the
//   action refuses and names the key — no fallback, because a
//   fallback would put the URL back in this file.
//
//   REQUIRES HEAD EDIT — add to TA_CONFIG (see the reply that
//   shipped this version for the exact block).
//
//   ROTATE AFTER DEPLOYING. Moving the URLs does not un-publish
//   them; they have been on the CDN since v1.0.5 (add), v1.0.11
//   (clone) and v1.0.8 (promote). Regenerate all three hooks in
//   Make and put the NEW urls in TA_CONFIG. Until rotation, the
//   old URLs stay callable by anyone.
//
//   NOT FIXED HERE — six other CDN-served files carry one
//   hardcoded webhook each: ta-performance, ta-intake-manager,
//   ta-components-tab, ta-bundles, pubplan-sequencer,
//   pubplan-overview. Same exposure, same fix, separate bumps.
//
//   Nothing else differs from v1.0.21.
// ──────────────────────────────────────────────────────────
//
// ──────────────────────────────────────────────────────────
// v1.0.21 — CLONE: GUARD THE SOURCE PUBPLAN ID
//
//   handleCloneSubmit validated the edition label, the numeric
//   stem and the publication date, but never checked that
//   sourceId was non-empty. An unbound data-clone-pubplan-id
//   went straight onto the query string, and Scenario 103-CLONE
//   died at module 2 with:
//
//     BundleValidationError — Missing value of required
//     parameter 'item_id'
//
//   Two guards added, cheapest first:
//     · openCloneModal refuses to open at all without an id and
//       says why. The operator never reaches a form that cannot
//       succeed.
//     · handleCloneSubmit re-checks before building params, in
//       case the id is lost between open and submit.
//
//   HONEST SCOPE NOTE — this did NOT cause the empty webhook
//   hits seen on 2026-09-05 (8:42:57, 8:52:46, 8:59:17). Module
//   1's output bundle on those runs was EMPTY: no taId, no
//   issueName, no publicationDate, nothing. This client always
//   sends those four alongside sourcePubplanId, so a clone
//   submitted with only a missing id would still have arrived
//   with the rest. Something other than this button is hitting
//   that webhook bare. Guard added because it is correct, not
//   because it explains those runs.
//
//   Nothing else differs from v1.0.20.
// ──────────────────────────────────────────────────────────
//
// ──────────────────────────────────────────────────────────
// v1.0.20 — HC-039 RETIRED BEFORE IT WAS EVER FILED
//
//   v1.0.19 hardcoded the "Publish Next as Current" option ID in
//   this file and proposed a Hardcoding Tracker row for it. Jeff
//   pushed back: why track it instead of fixing it. Correct.
//   TA_CONFIG.optionIds already exists, already holds the whole
//   publishStatus set, already lives in page head rather than
//   GitHub. The ID belonged there from the start.
//
//   REQUIRES A HEAD EDIT — add to TA_CONFIG.optionIds.publishStatus:
//
//       publishNextAsCurrent: '9e7e2a932044010bc7c50840a54c45ba',
//
//   No literal remains in this file. If that key is missing the
//   promote button refuses to fire and says why. Deliberate: a
//   fallback literal here would quietly recreate the hardcoding
//   this version removes, and the operator would never know which
//   value was actually being compared.
//
//   Net effect: one fewer Tracker row, one more config key, and
//   the option ID now sits beside the fifty others it belongs with.
// ──────────────────────────────────────────────────────────
//
// ──────────────────────────────────────────────────────────
// v1.0.19 — PROMOTE-TO-NEXT NOW TELLS THE TRUTH
//
//   The only change in this version. Everything else is v1.0.18
//   byte for byte.
//
//   WHAT WAS WRONG
//     promoteToNext() toasted "promoted to Next-to-Go" on res.ok.
//     Make returns HTTP 200 the instant it RECEIVES a payload —
//     when the scenario is off, when the run is merely queued, and
//     when the run dies partway. The response body was never read.
//     The toast could not tell the truth even in principle.
//
//   WHAT CHANGED
//     The hand-rolled promoteToast() is gone. Promote now goes
//     through IxToast.submit() from ix-success-toast-v1.0.0.js,
//     which reads the response, finds the echoed publishing-status,
//     and compares it to PROMOTE_NEXT_STATUS_ID before it will
//     paint green. Three outcomes now exist where there were two:
//
//       green  echo came back holding "Publish Next as Current"
//       amber  accepted, but the response proved nothing
//       red    HTTP error, or the echo held a different status
//
//     Amber is the new one and it is the whole point. Anything the
//     old code would have called success but could not prove now
//     lands amber.
//
//   REQUIRES ONE MAKE-SIDE EDIT — WITHOUT IT THIS STAYS AMBER
//     Scenario 107's Webhook Response body must echo the UPDATE
//     module's actual output, not a pre-write read and not a hand
//     typed literal. Target shape:
//
//       {"ok":true,
//        "newsletterId":"{{N.id}}",
//        "publishing-status":"{{N.fieldData.`publishing-status`}}",
//        "lastUpdated":"{{N.lastUpdated}}"}
//
//     where N is the Webflow Update Item module. Backticks around
//     the hyphenated slug are required. Until that lands, every
//     promote will toast amber — correctly, because nothing is
//     being proved. No rebuild of 107 is needed for this.
//
//   (The HC-039 proposal in this block was superseded by v1.0.20 —
//    the ID moved into TA_CONFIG instead of being tracked.)
//
//   The it-promote-toast rules in issues-tab-v1.0.8.css are now
//   unused. Harmless; delete them on the next CSS bump rather
//   than cutting a version just for dead rules.
// ──────────────────────────────────────────────────────────
//
// ──────────────────────────────────────────────────────────
// v1.0.18 — Active cards open the PubPlan in a new tab
//
//   Clicking an In Progress card used to navigate the current tab
//   away from Title-Admin. The operator lost the T-A tab state and
//   had to come back and re-find the Pub Plans tab every time.
//
//   Root of the old behaviour: one flag, isExternal, was doing two
//   unrelated jobs — "this link leaves the platform" AND "open this
//   in a new tab". Only Archive cards pointing at a published
//   newsletter ever set it, so Active cards could never get a new
//   tab without also being mislabelled as off-platform.
//
//   v1.0.18 splits them:
//
//     isExternal — Archive card pointing at the published
//                  NEWSLETTER. Unchanged, still Archive-only.
//     newTab     — open in a new tab. True for isExternal AND for
//                  every Active card.
//
//   Destinations are unchanged and stay distinct:
//     Active  → PUBPLAN editing page,        new tab.
//     Archive → published NEWSLETTER,        new tab.
//     Archive with no newsletter URL → PubPlan, same tab (fallback
//                  is untouched; it is not a new-tab case).
//
//   The ↗ glyph now rides newTab, so it appears on Active cards
//   too. Its hover brighten was scoped to .it-card--archive:hover
//   in the CSS — that rule is rescoped to .it-card:hover in the
//   paired issues-tab-v1.0.8.css. Ship both or Active glyphs stay
//   dim on hover.
//
//   Promote to Next and Clone are unaffected. Both delegated
//   handlers already call preventDefault() and stopPropagation(),
//   so neither button can trigger the card's new tab.
//
//   Active cards with no pubplanUrl still render the disabled
//   data-no-detail state. No URL, no target.
//
// ──────────────────────────────────────────────────────────
// v1.0.17 — Clone modal: EDITION nomenclature + stem locked
//
//   The modal header already says "Clone WLN-118". The only thing
//   the operator is actually choosing is the EDITION SUFFIX — the
//   stem is fixed by whatever they cloned from. Asking for the whole
//   issue number invited them to retype (or mistype) 118.
//
//   Changes, copy + affordance only. No behavioural change to the
//   payload: issueNumber is still the stem, issueLabel still the
//   full label, and both are still derived the same way.
//
//     · Label:  "New Issue Number"  →  "New Edition"
//     · The stem is now a LOCKED segment shown alongside the prefix
//       (WLN-118), so the input holds only the suffix ("B").
//     · Preview unchanged in shape: "Preview: WLN-118B".
//     · Shared/copied explainer reworded — all seven pickers are
//       cloned now (Workstream: all-clone), so the old "FA/TS/TXA/
//       RE/EV stay shared" note was actively WRONG after
//       103-CLONE v2.x. It said editing an article would change both
//       editions. It no longer does.
//
//   NOMENCLATURE NOTE (carry into MNA):
//     Today "issue" and "edition" are used interchangeably across
//     the platform and they are not the same thing:
//       ISSUE   = the numbered publication cycle (118)
//       EDITION = one render/send of that issue (118, 118A, 118B)
//     PUBLICATION PLAN.Issue Number holds the ISSUE (118).
//     PUBLICATION PLAN.Issue Number Display holds the EDITION label.
//     NEWSLETTER.Issue No. displays the ISSUE (118) publicly.
//     NEWSLETTER.Recorded NL Name holds the EDITION (WLN-118B),
//       internal only.
//     TD candidate: rename the CMS fields + UI copy to say EDITION
//     where they mean edition. Deferred — MNA's edition model
//     (edition-label / edition-order on NEWSLETTER) supersedes this
//     whole vocabulary, so do it there rather than twice.
//
// ──────────────────────────────────────────────────────────
// v1.0.16 — UNIVERSAL RETURN RULE applied to every reload
//
//   Every post-write reload on this surface dumped the operator on
//   the T-A page's FIRST tab, because window.location.reload()
//   re-runs Webflow's tab widget and it always resets. Clone from
//   the Issues tab, land on the Studio default. Every time.
//
//   THE RULE, from here on: a write that forces a reload must return
//   the operator to the surface they fired it from. Never the page
//   default.
//
//   Implemented in ix-return-v1.0.0.js (shared, so the rule has one
//   implementation rather than one per surface). It stashes the
//   active tab(s) in the URL hash pre-reload and replays them after,
//   then strips the hash.
//
//   Modals are deliberately NOT reopened. The submit succeeded; the
//   modal has nothing left to say and reopening it reads as a
//   failure. Restore the tab underneath, not the overlay.
//
//   All three reload paths converted: clone success, add success,
//   and the unverified-write fallback.
//
//   FALLBACK: if ix-return isn't loaded yet, ixReload() degrades to
//   plain window.location.reload() — same behavior as v1.0.15, no
//   throw. Add the script tag and the rule switches on.
//
// ──────────────────────────────────────────────────────────
// v1.0.15 — Clone button on Locked (Archive) cards too
//
//   Was Active-zone only. Cloning a Locked issue is the common case:
//   last week's edition is finished and locked, and this week's is
//   built from it. Gating it to Active meant the operator had to
//   clone only from an in-progress issue, which is backwards.
//
//   The clone itself is unaffected — Scenario 103-CLONE forces the
//   new PubPlan's planning-status to In Progress regardless of the
//   source's, so a Locked source yields an editable clone.
//
//   Promote to Next stays Active-only. That one flips a live
//   publishing field on an in-flight edition; re-promoting an
//   archived issue is not a thing.
//
// ──────────────────────────────────────────────────────────
// v1.0.14 — Live 103-CLONE webhook URL
//
//   One line: MAKE_CLONE_PUBPLAN_URL placeholder replaced with the
//   real hook. No other change from v1.0.13.
//
// ──────────────────────────────────────────────────────────
// v1.0.13 — Clone scenario renamed 104 → 103-CLONE
//
//   Naming only, no behavioral change. The clone belongs to the
//   103 family (103 creates PubPlans; 103-CLONE duplicates one).
//   104 is createAsset and was never free.
//
//   Touches: the MAKE_CLONE_PUBPLAN_URL placeholder string, the
//   header comments, and the failure-toast text an operator sees
//   when verification fails ("Check Scenario 103-CLONE mappings").
//
// ──────────────────────────────────────────────────────────
// v1.0.12 — Clone scenario renumbered 105 → 104
//
//   Naming only. No behavioral change from v1.0.11. Bumped rather
//   than edited in place because v1.0.11 was shipped to Jeff and
//   the versioning rule treats any version he holds as deployed.
//   Discard v1.0.11; it was never correct about the scenario number.
//
// ──────────────────────────────────────────────────────────
// v1.0.11 — CLONE A PUBPLAN (legacy path)
//
//   New "Clone →" button on Active-zone cards, beside Promote to
//   Next. Duplicates an edition so the operator can swap banner
//   ads and re-render, without rebuilding the issue by hand.
//
//   SHARED vs CLONED (Jeff, 2026-08-11):
//     SHARED  — FA / TS / TXA / RE / EV picker records. The clone
//               points at the SAME 🅿️ records as the source. Same
//               editorial content, zero duplication. Editing one
//               changes both — that is the intent.
//     CLONED  — BA and BA+ picker records. Real duplicates,
//               pre-populated with the source's banner contents,
//               so the operator only touches the slots that
//               actually change between editions.
//
//   Fires Scenario 103-CLONE (Clone PUBPLAN). Payload mirrors the Add
//   flow's dual-write contract: issueNumber = numeric stem,
//   issueLabel = full alphanumeric label.
//
//   Suffix auto-advance: WLN-118A → suggests 118B, 118B → 118C.
//   A bare 118 suggests 118A. Operator can override.
//
//   LEGACY-ONLY. Superseded by the Cloner Workstream (Generator
//   tab) once MNA-B lands; retired with the picker model in
//   Workstream J.
//
//   Toast-truth applies — Scenario 103-CLONE's Respond echoes the
//   written fieldData and we diff it before claiming success.
//
//   NOT AUTOMATED: Scenario 106 module 2's issue-no filter still
//   needs a hand edit before "run the HTML" (HC-017 unchanged).
//
// ──────────────────────────────────────────────────────────
//
// Issues tab on the T-A page — REPLACES pubplan-overview-v1.0.12.js
// as part of MNA Workstream A-4.
//
// ──────────────────────────────────────────────────────────
// v1.0.10 — Alphanumeric issue labels ("WLN-118B") · DUAL-WRITE
//
//   ROOT CAUSE of the "118B" rejection (finally pinned): the issue
//   field was still <input type="number">. A number input does not
//   reject the keystroke — it silently blanks its OWN .value the
//   instant the string stops being a valid number. So typing "118B"
//   left value === "" and the preview fell to "—". The submit path
//   in v1.0.7+ already passed the raw string through untouched;
//   the input element was the whole blocker.
//
//   THE REAL CONSTRAINT (why v1.0.6's free-text flip got reverted):
//   Webflow PUBLICATION PLAN `issue-number` is a **Number** field.
//   Free text alone pushes "118B" at a Number field and the write
//   fails or coerces. Retyping the field to Plain text would mean
//   delete + recreate in Designer, breaking every Make mapping that
//   points at it and killing numeric sort platform-wide.
//
//   RESOLUTION — DUAL-WRITE (approved 2026-08-11):
//     · issueLabel  = the full operator string  ("118B")
//                     → PUBLICATION PLAN `issue-number-display`
//                       (Plain text · already exists · was unused)
//     · issueNumber = the leading numeric stem  ("118")
//                     → PUBLICATION PLAN `issue-number` (Number)
//                       Numeric sort survives everywhere.
//     · issueName   = abbreviation + "-" + issueLabel  ("WLN-118B")
//                     → TITLE-WEEK (Plain text · Name field)
//   Requires Scenario 103 blueprint v1.1 (module 2 remap + module 44
//   issue-no resourced + module 32 echo). Client is backward-safe:
//   against the OLD blueprint it degrades to an unverified toast
//   rather than a false success.
//
//   CHANGES:
//     1. Both issue inputs → type="text" + inputmode="text".
//        min/step dropped (meaningless on text). CSS unchanged —
//        the spinner-suppression rules become inert no-ops.
//     2. Alpha suffix force-uppercased as typed (caret preserved),
//        matching the abbreviation field's existing behavior.
//     3. New `issueLabel` param on the webhook GET. `issueNumber`
//        now carries the stem only. Both sent every time.
//     4. Format guard (NOT a required-field guard — v1.0.7's
//        no-required-fields decision stands): a NON-BLANK issue
//        value must begin with a digit, so the numeric stem is
//        always derivable for the Number field. Blank still
//        submits, unchanged.
//     5. parseNextIssueNumber() FIXED — it read `.pubplan-id`,
//        which was RETIRED in v1.0.4 and is no longer bound in
//        Designer. It has therefore returned null on every render
//        since v1.0.4, silently killing the next-number suggestion.
//        Now reads `.pubplan-name` (TITLE-WEEK) and its regex
//        tolerates a suffix, so "WLN-118B" still yields 119.
//     6. TOAST-TRUTH compliance. Was: any 2xx → green "created".
//        Now: parse the JSON echo, diff the written fieldData
//        field-by-field against what was sent. Match → green.
//        Mismatch → red, no reload, values shown. No echo present
//        (old blueprint still imported) → amber "unverified".
//
//   KNOWN DOWNSTREAM (flagged, NOT fixed here — separate files):
//     · newsletters-tab-v1.0.3.js:138 sorts on parseInt(issueNo),
//       so 118 and 118B tie at 118.
//     · ta-performance-v0.6.9.js:157 parseInt's the issue for
//       bucketing — 118 and 118B can collapse into one bucket.
//     Both need a stem-then-suffix comparator. Separate bumps.
//
// ──────────────────────────────────────────────────────────
// v1.0.8 — "Promote to Next" button on In Progress (Active) cards
//
//   New feature. Fires Scenario 107 (Change Publishing Status: NL
//   Next-To-Go), which flips the linked NEWSLETTER record's
//   publishing-status to "Publish Next as Current" and republishes
//   it. This does NOT touch Planning Status / does NOT create a
//   NEWSLETTER record — it assumes one already exists and is linked
//   via the PubPlan's NEWSLETTER Item ID field.
//
//   - Button renders ONLY on Active-zone (In Progress) cards, and
//     ONLY when data-newsletter-id is present + non-empty on that
//     card's .pubplan-slot-wrapper. Missing binding = no button,
//     one console.warn for the whole render pass (not per-card —
//     avoids log spam on titles where the binding isn't live yet).
//   - Click is intercepted with preventDefault + stopPropagation
//     so it doesn't trigger the wrapping <a> card's navigation.
//   - Native confirm() gate before firing — this flips a live
//     publishing field with no undo affordance in this UI.
//   - Standing async-feedback contract: button disables + relabels
//     "Promoting…" during the fetch; success → green toast +
//     button relabels "Promoted ✓" (stays disabled, prevents
//     double-fire); failure → red toast + button re-enables so the
//     publisher can retry.
//   - Uses the same bare-constant-URL pattern already established
//     in this file for MAKE_ADD_PUBPLAN_URL (not TA_CONFIG — see
//     HC-017 below).
//
//   NEW DOM CONTRACT: [data-newsletter-id] on .pubplan-slot-wrapper
//   — REQUIRES a Designer binding (NEWSLETTER Item ID field on
//   PUBLICATION PLAN). Not present before v1.0.8; must be added in
//   Webflow Designer before this button will appear anywhere.
//
// ──────────────────────────────────────────────────────────
// v1.0.7 — Modal form: Issue Number reverted to number;
//          Edition + Name fields added; no required fields
//
//   - Issue Number is type="number" again (v1.0.6 free-text reverted).
//   - New Edition field (text, data-pp-add-edition).
//   - New Name field (text, data-pp-add-name).
//   - All required-field validation removed — modal submits
//     whatever is entered, blank or filled.
//   - Webhook now also sends: edition, name. issueNumber sent
//     as the numeric string. issueName = ABBR-number when an
//     abbreviation is present, else the bare number.
//   NOTE: edition + name are NOT yet bound in Make scenario 103
//   (Create PUBPLAN module maps only name/title-admin/issue-number/
//   planning-status/publication-date/t-a-3digit). They arrive as
//   bundle items but are ignored until mapped.
//
// ──────────────────────────────────────────────────────────
// v1.0.6 — Issue field is FREE TEXT (fixes "114B" rejection)
//
//   v1.0.5 as deployed still had <input type="number"> on the
//   issue field, so the browser rejected non-numeric input like
//   "114B" or "Holiday". v1.0.6 ships the intended change:
//     - both issue inputs are type="text"
//     - submit takes the raw trimmed value (no parseInt / isNaN)
//     - issueName = abbreviation + '-' + rawValue
//     - webhook issueNumber param carries the raw string
//   New filename per no-reuse rule (do NOT re-push v1.0.5).
//
// ──────────────────────────────────────────────────────────
// v1.0.5 — Add a PubPlan REINSTATED
//
//   v1.0.2 removed the Add-a-PubPlan modal + button. Jeff wants
//   it back. This restores, verbatim from pubplan-overview-v1.0.12:
//     - MAKE_ADD_PUBPLAN_URL constant
//     - + Add a PubPlan button in the header (data-pp-add-btn)
//     - full modal: readTaContext, parseNextIssueNumber,
//       renderModalHtml, openAddPubplanModal, closeAddPubplanModal,
//       handleAddPubplanSubmit, showSuccessAndReload
//     - delegated click handler on [data-pp-add-btn]
//   GET/URLSearchParams submit + data-ta-short auto-fill unchanged.
//   HC-012 (modal English copy) UN-RETIRED.
//   HC-011 stays retired (no issue-ID regex for abbreviation).
//
// ──────────────────────────────────────────────────────────
// v1.0.4 — DOM contract realignment to platform convention
//
//   Designer cleanup completed (Phases 1–3):
//     · pubplan-item stripped clean — no custom attributes
//     · pubplan-slot-wrapper now holds ALL data-* attributes
//       (data-item-id, data-pubplan-url, data-planning-status,
//       data-newsletter-url)
//     · pubplan-name rebound to TITLE-WEEK (yields "WLN-111")
//     · pubplan-date rebound to PUBLICATION DATE (formatted)
//     · pubplan-id retired (still in DOM, no longer read)
//
//   JS changes:
//     · gatherIssues reads data-* from .pubplan-slot-wrapper
//       (was .pubplan-item) — matches the convention used by
//       other hidden CMS collections on the platform.
//     · Card title sourced from .pubplan-name (TITLE-WEEK).
//       .pubplan-id no longer read — the hex Item ID lives on
//       data-item-id for any future tool that needs it.
//     · renderCard drops the small-mono .it-card-id eyebrow line
//       since we only have one identifier per issue; TITLE-WEEK
//       renders prominently in the .it-card-name slot instead.
//     · data-newsletter-url now bound to NEWSLETTER Link (full
//       URL), not a slug — resolveUrl pass-through handles it
//       unchanged. NEWSLETTER_PATH_PREFIX retained as fallback
//       safety only.
//
// ──────────────────────────────────────────────────────────
// v1.0.3 — Path prefixes corrected to live values
//
//   v1.0.2 shipped with placeholder prefixes /pubplan/ and
//   /newsletter/. v1.0.3 sets them to the actual Webflow template
//   paths:
//     PUBPLAN_PATH_PREFIX    = '/publication-plan/'
//     NEWSLETTER_PATH_PREFIX = '/nl/'
//
//   No other changes.
//
// ──────────────────────────────────────────────────────────
// v1.0.2 — Modal removed + URL-from-slug construction
//
//   Two changes from v1.0.1 (pre-deploy ship):
//
//   (1) Add PubPlan modal removed entirely. The modal flow is
//       no longer used. Stripped: renderModalHtml, openAddPubplanModal,
//       closeAddPubplanModal, handleAddPubplanSubmit, showSuccessAndReload,
//       readTaContext, parseNextIssueNumber, wireAddButton,
//       MAKE_ADD_PUBPLAN_URL constant, and the +Add a PubPlan button
//       in the header. HC-012 (modal English copy) RETIRED.
//
//   (2) URL construction from slug. data-pubplan-url and
//       data-newsletter-url are now bound to Webflow Slug fields,
//       not full URLs. resolveUrl() helper prepends a configurable
//       path prefix unless the value is already absolute or
//       path-rooted (starts with "/" or "http"). New constants
//       PUBPLAN_PATH_PREFIX and NEWSLETTER_PATH_PREFIX hold the
//       template paths — tracked as HC-015 and HC-016.
//
// ──────────────────────────────────────────────────────────
// PHILOSOPHY (A-4):
//
//   The vestigial "Publication Planning" tab is replaced by a
//   read-only Issues tab — a card list of every PubPlan owned
//   by this T-A, partitioned by Planning Status:
//
//     ACTIVE zone   — Planning Status = "In Progress" (or missing)
//                     · cards open PubPlan editing page in NEW tab
//                       (v1.0.18 — was same tab; T-A tab state is
//                       preserved behind it)
//     ARCHIVE zone  — Planning Status = "Locked"
//                     · cards open published Newsletter page in NEW tab
//                       (or fall back to PubPlan same-tab if no
//                       newsletter URL bound)
//
//   Card click navigates. No edit affordances anywhere on the
//   tab itself — editability lives inside the PubPlan template
//   page, controlled by the same Planning Status field per the
//   A-5 Δ-5 cascade decision (see MNA WM v1.2 §07).
//
// ──────────────────────────────────────────────────────────
// MULTI-TENANT:
//   All identifiers carry through Webflow CMS bindings on the
//   Collection Item wrapper. No publisher names baked in JS.
//
// ──────────────────────────────────────────────────────────
// ──────────────────────────────────────────────────────────
// DOM CONTRACT (v1.0.23):
//
//   .pubplan-item                                — Collection Item wrapper · CLASS only
//     .pubplan-slot-wrapper                      — issue-level data home (per platform convention)
//       [data-item-id]                           — (Self) This PUBPLAN ID hex · REQUIRED for Set as Next
//       [data-pubplan-url]                       — PubPlan template SLUG
//       [data-planning-status]                   — Planning Status label ("In Progress" | "Next" | "Locked")
//       [data-publication-date]                  — ISO date · OPTIONAL · sort + weekday
//       [data-newsletter-url]                    — NEWSLETTER Link (full URL)  · OPTIONAL · Archive nav
//       [data-newsletter-id]                     — NEWSLETTER Item ID (hex)    · OPTIONAL
//                                                   Set as Next needs it; the Next check joins on it.
//     .pubplan-name    (text)                    — TITLE-WEEK · tile title (e.g. "WLN-111")
//     .pubplan-date    (text)                    — PUBLICATION DATE · formatted text
//
//   .newsletter-source [data-nl-id]              — NEW READ v1.0.23 (binding already live)
//       [data-nl-id]                             — (Self) NEWSLETTER Item ID
//       [data-nl-status]                         — NEWSLETTERS Publishing Status label
//
//   .pub-plan-scroll-area | .pub-plan-zone       — mount anchors (hidden)
//
// ──────────────────────────────────────────────────────────
// HARDCODED DECISIONS:
//   - HC-011 RETIRED in v1.0.12 (issue-ID regex parse, replaced by data-ta-short)
//   - HC-012 RETIRED in v1.0.2  (modal English copy — modal removed)
//   - HC-013: English UI copy — zone names ("Next Newsletter",
//     "Active", "Archive"), status words, button labels, check
//     sentences, and dates formatted with the en-US locale.
//     i18n out of scope for current platform.
//   - HC-014 RETIRED in v1.0.23. Planning Status labels and IDs
//     come from TA_CONFIG.optionLabels / optionIds.
//   - HC-015 (v1.0.2): PUBPLAN_PATH_PREFIX = "/publication-plan/".
//     Webflow PubPlan template page path. Platform-level, one value
//     for every tenant.
//   - HC-016 (v1.0.2): NEWSLETTER_PATH_PREFIX = "/nl/".
//     Live Webflow Newsletter page path. Fallback only: the bound
//     NEWSLETTER Link is a full URL and passes through unchanged.
//   - HC-017 CORRECTED in v1.0.23. Was: "MAKE_PROMOTE_NEXT_URL
//     hardcoded as a bare constant, PLACEHOLDER value". Since
//     v1.0.22 no webhook URL is in this file. Scenario 107 is read
//     from TA_CONFIG.makePromoteNext. The URL's history on the CDN
//     is HC-049 (rotate in Make to close it).
//   - ARCHIVE_INITIAL = 8. How many Archive tiles show before
//     "Show all". Presentation only, same for every tenant.
//
// COMPANION CSS:  issues-tab-v1.0.11.css
// REQUIRES:       title-admin-page-design-v1.4.41.css (ix-own wildcard exemption)
//                 ix-success-toast-v1.0.1.js (IxToast; v1.0.0 works without the auto-clear)
//                 Scenario 107 blueprint v2 (echoes planning-status + pubplanId)
// COMPANION DOC:  MNA Workstream Master v1.2 §03 A-4 + §07 Δ-7
//
// ============================================================

(function () {
  'use strict';

  // ═══════════════════════════════════════════════════════════════
  // CONFIG (TA_CONFIG, page head — never GitHub)
  // ═══════════════════════════════════════════════════════════════
  //
  // Read at call time, not load time, so a config edit takes effect
  // on the next click or render without a hard reload.

  function cfg() { return window.TA_CONFIG || {}; }

  // ── Make webhooks (v1.0.22) ──
  // No literals and no fallbacks: a fallback would put the URL back
  // into this public file.
  function makeUrl(key) {
    return String(cfg()[key] || '').trim();
  }

  // v1.0.63 — ix-content (TA_CONFIG.contentUrl), signed with the Memberstack login.
  // v1.0.67 — Send area: the title's zips, in the shared form
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-it-audience]')) return;
    e.preventDefault();
    var ta = String(cfg().taItemId || '').trim();
    if (!window.IxSendAudience || !/^[0-9a-f]{24}$/.test(ta)) { window.alert('The Send area cannot open: ' + (!window.IxSendAudience ? 'ix-send-audience is not loaded on this page.' : 'TA_CONFIG.taItemId is not a TITLES-ADMIN id.')); return; }
    if (!requireContent('open the Send area')) return;
    IxSendAudience.open({ taId: ta, contentUrl: contentUrl(), token: memberToken });
  });
  function contentUrl() { return String(cfg().contentUrl || '').replace(/\/+$/, ''); }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the request cannot be signed'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('you are not signed in to Memberstack. Sign in and try again');
      return t;
    });
  }
  // POST JSON to ix-content. Resolves with the parsed reply (its HTTP status in _status); rejects only when there is no
  // JSON answer at all. quiet: no ix-progress card (a read).
  function contentPost(path, body, label, quiet) {
    var u = contentUrl();
    if (!u) return Promise.reject(new Error('TA_CONFIG.contentUrl (ix-content) is not set on this page'));
    return memberToken().then(function (t) {
      var init = { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body), credentials: 'omit' };
      if (quiet) init.ixQuiet = true; else init.ixLabel = label;
      return fetch(u + path, init);
    }).then(function (res) {
      return res.text().then(function (t) {
        var p = null; try { p = JSON.parse(t); } catch (e) {}
        if (!p || typeof p !== 'object') throw new Error('ix-content answered HTTP ' + res.status);
        p._status = res.status;
        return p;
      });
    });
  }
  function requireContent(actionLabel) {
    if (contentUrl()) return true;
    console.error('[Issues] TA_CONFIG.contentUrl is missing. Add it to the T-A page head config.');
    window.alert('Cannot ' + actionLabel + ': the ix-content address is not configured. Tell Jeff TA_CONFIG.contentUrl is missing.');
    return false;
  }
  // The refusal sentence from an ix-content reply (and the Worker's detail, when it gave one).
  function contentWhy(p, fallback) {
    var why = String((p && p.error) || fallback || 'ix-content refused').replace(/\.+\s*$/, '');
    var we = String((p && (p.workerError || (p.detail && p.detail.workerError))) || '').trim();
    if (we) why += '. Worker said: ' + we.replace(/\.+\s*$/, '');
    return why + '.';
  }

  // Returns '' when absent. Every call site checks and refuses.
  function requireMakeUrl(key, actionLabel) {
    var u = makeUrl(key);
    if (!u) {
      console.error('[Issues] TA_CONFIG.' + key + ' is missing. Add it to the T-A page head config.');
      window.alert('Cannot ' + actionLabel + ': the webhook URL is not configured. ' +
                   'Tell Jeff TA_CONFIG.' + key + ' is missing.');
      return '';
    }
    return u;
  }

  // ── Option IDs and labels (v1.0.23) ──
  // IDs are what Make writes and echoes. Labels are what a Webflow
  // Option binding prints into a data attribute. Both are needed:
  // the echo check compares IDs, the page read compares labels.
  function optId(group, key) {
    var g = (cfg().optionIds || {})[group] || {};
    return String(g[key] || '').trim();
  }
  function optLabel(group, key) {
    var g = (cfg().optionLabels || {})[group] || {};
    return String(g[key] || '').trim();
  }

  // Keys the tab needs to show the truth. Missing ones are listed
  // in a visible notice rather than silently guessed.
  var REQUIRED_CONFIG = [
    ['optionLabels', 'planningStatus',     'next'],
    ['optionLabels', 'planningStatus',     'locked'],
    ['optionLabels', 'nlPublishingStatus', 'publishNextAsCurrent'],
    ['optionLabels', 'nlPublishingStatus', 'readyToPublish'],          // v1.0.37
    ['optionIds',    'planningStatus',     'next']
  ];
  function missingConfig() {
    var out = [];
    REQUIRED_CONFIG.forEach(function (k) {
      var v = k[0] === 'optionIds' ? optId(k[1], k[2]) : optLabel(k[1], k[2]);
      if (!v) out.push('TA_CONFIG.' + k.join('.'));
    });
    return out;
  }

  function low(s) { return String(s == null ? '' : s).trim().toLowerCase(); }

  // True when a raw attribute value names the given option, by label
  // or by ID. An unconfigured side never matches (empty never equals
  // a non-empty raw value).
  function isOption(raw, group, key) {
    var v = low(raw);
    if (!v) return false;
    var lab = low(optLabel(group, key));
    var id  = low(optId(group, key));
    return (!!lab && v === lab) || (!!id && v === id);
  }

  // ── Path constants (HC-015 / HC-016) ──
  var PUBPLAN_PATH_PREFIX    = '/publication-plan/';
  var NEWSLETTER_PATH_PREFIX = '/nl/';

  // ── Presentation ──
  var ARCHIVE_PAGE = 8;           // v1.0.64, HC-P-RS2-1: the Archive table's rows per page
  var ARCHIVE_MIN_WIDTH = 960;    // v1.0.64, HC-P-RS2-1: fits the 1024px content area at 1280

  // ── IPP views (ipp-shell VIEWS) ──
  // Must match ipp-shell's own list. Platform-level, one value for
  // every tenant. Used only to validate TA_CONFIG.ippNextView.
  var IPP_VIEW_NAMES = ['picker', 'layout', 'publish'];

  // ═══════════════════════════════════════════════════════════════
  // URL RESOLUTION
  // ═══════════════════════════════════════════════════════════════

  // Resolve a Webflow CMS field value to a navigable URL.
  //   - Empty → ''
  //   - Absolute (http/https) or path-rooted (/) → as-is
  //   - Otherwise → a slug; prefix is prepended
  function resolveUrl(value, prefix) {
    if (!value) return '';
    var v = String(value).trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    if (v.charAt(0) === '/') return v;
    var sep = (prefix.slice(-1) === '/') ? '' : '/';
    return prefix + sep + v;
  }

  // ═══════════════════════════════════════════════════════════════
  // STATE
  // ═══════════════════════════════════════════════════════════════
  //
  // Rendering is state-driven. Every action changes S, then calls
  // renderZones(). Nothing edits tile DOM in place, so a re-render
  // can never strand a half-updated tile.

  var S = {
    issues: [],        // gathered once, then mutated by verified writes
    nl: {},            // newsletter id → data-nl-status label
    ui: {},            // tile key → 'confirm' | 'busy' | 'unverified'
    arrive: '',        // key of a tile that just moved into Next
    pub: {},           // v1.0.41: plan id → Worker's publish answer
    send: {},          // v1.0.43: plan id → the newsletter's send time (ISO) or null
    pubState: 'loading', // 'loading' | 'ok' | 'err' | 'off'
    pubWhy: '',        // reason when pubState is 'err'
    menu: '',          // v1.0.46: key of the tile whose \u22EF menu is open
    arT: null          // v1.0.64: the Archive's ix-table
  };

  function keyOf(iss) { return iss.itemId || iss.title; }
  function findByKey(k) {
    for (var i = 0; i < S.issues.length; i++) {
      if (keyOf(S.issues[i]) === k) return S.issues[i];
    }
    return null;
  }

  // ═══════════════════════════════════════════════════════════════
  // GATHERING
  // ═══════════════════════════════════════════════════════════════

  function gatherIssues() {
    var items = document.querySelectorAll('.pubplan-item');
    var issues = [];
    var seen = {};

    items.forEach(function (item) {
      var slot = item.querySelector('.pubplan-slot-wrapper');
      if (!slot) return;

      var nameEl = item.querySelector('.pubplan-name');
      var dateEl = item.querySelector('.pubplan-date');

      var title = nameEl ? nameEl.textContent.trim() : '';
      if (!title || seen[title]) return;
      seen[title] = true;

      var iso = (slot.getAttribute('data-publication-date') || '').trim();

      issues.push({
        title:         title,
        dateText:      dateEl ? dateEl.textContent.trim() : '',
        isoDate:       iso,
        pubplanUrl:    resolveUrl(slot.getAttribute('data-pubplan-url')    || '', PUBPLAN_PATH_PREFIX),
        newsletterUrl: resolveUrl(slot.getAttribute('data-newsletter-url') || '', NEWSLETTER_PATH_PREFIX),
        status:        (slot.getAttribute('data-planning-status') || '').trim(),
        itemId:        (slot.getAttribute('data-item-id') || '').trim(),
        newsletterId:  (slot.getAttribute('data-newsletter-id') || '').trim(),
        echoNext:      false   // set true only by a verified 107 echo
      });
    });

    return issues;
  }

  // Newsletter id → Publishing Status label, from the hidden
  // newsletter-source list already on the T-A page. When the same
  // newsletter renders twice, the first copy with a status wins.
  function gatherNewsletterStatuses() {
    var map = {};
    var els = document.querySelectorAll('.newsletter-source [data-nl-id]');
    Array.prototype.forEach.call(els, function (el) {
      var id = (el.getAttribute('data-nl-id') || '').trim();
      if (!id) return;
      var st = (el.getAttribute('data-nl-status') || '').trim();
      if (!(id in map) || (!map[id] && st)) map[id] = st;
    });
    return map;
  }

  // ═══════════════════════════════════════════════════════════════
  // CLASSIFYING
  // ═══════════════════════════════════════════════════════════════

  // 'next' | 'archive' | 'active'. Anything unrecognised stays
  // Active: the conservative place, where it can still be acted on.
  function zoneOf(iss) {
    if (isOption(iss.status, 'planningStatus', 'next'))   return 'next';
    if (isOption(iss.status, 'planningStatus', 'locked')) return 'archive';
    return 'active';
  }

  // The newsletter's own view of itself.
  //   ok       status is Publish Next as Current
  //   bad      status is something else
  //   nolink   the PubPlan has no newsletter linked
  //   unknown  not in this page's list, or label not configured
  // v1.0.37 — where a Next plan's newsletter stands, from its
  // Publishing Status label on the page.
  //   set       Publish Next as Current (vendor fully set up)
  //   released  Ready to Publish
  //   building  anything else (Draft)
  // v1.0.56 — the newsletter's Publishing Status, exactly as the CMS names it. The Data Worker's
  // /plans answer first (statusLabel, v1.0.136); the page's newsletter list when it has none.
  function pubStatusOf(iss) {
    var p = (S.pubState === 'ok' && iss.itemId) ? S.pub[iss.itemId] : null;
    if (p && 'statusLabel' in p) return { known: true, label: p.statusLabel || '', pnac: p.status === 'publishNextAsCurrent' };
    if (iss.newsletterId && S.nl && (iss.newsletterId in S.nl)) {
      var g = S.nl[iss.newsletterId] || '';
      return { known: true, label: /^[0-9a-f]{32}$/i.test(g) ? '' : g, pnac: isOption(g, 'nlPublishingStatus', 'publishNextAsCurrent') };
    }
    return { known: false, label: '', pnac: false };
  }
  var PS_W = { line: 'Publishing status', none: 'Not set', set: 'Set to go live',                    // HC-P-IT56-1
               setSub: 'The day before its issue date, Scenario 108 makes it the current issue and locks the plan.',
               notSet: 'Not set to go live', notSetSub: 'Scenario 108 skips it until its status is Publish Next as Current.',
               fix: 'Set to go live', flag: 'No issue is at Publish Next as Current',                    // v1.0.60: fix renamed
               banner: 'There is no current issue set to go live.',                                      // v1.0.60, HC-P-IT60-1
               needRelease: 'Release the issue first.', releaseUnknown: 'Release not known yet. Reload the tab.',
               setNoRel: 'Set to go live, but not released', setNoRelSub: 'Scenario 108 skips it until it is released again.',
               clone: 'Clone not finished', cloneSub: 'Open the plan to keep or delete what was copied.' };
  function pubStatusLine(iss, warnIfNot) {
    if (!iss.newsletterId) return '';
    var ps = pubStatusOf(iss); if (!ps.known) return '';
    var warn = warnIfNot && !ps.pnac;
    return '<div class="it-ps' + (warn ? ' it-ps--warn' : '') + '">' + PS_W.line + ': <b>' + esc(ps.label || PS_W.none) + '</b></div>';
  }
  function cloneStrip(iss) {
    if (iss.itemId && S.cl && S.cl[iss.itemId]) return '<span class="it-cltag" title="' + esc(PS_W.cloneSub) + '">' + PS_W.clone + '</span>';   // v1.0.57
    var sh = iss.itemId && S.sh ? S.sh[iss.itemId] : null;                                                                                       // v1.0.65
    if (sh) return '<span class="it-shtag" title="Banners placed by the Month Plan stay. Fill it from the first edition in the \u22EF menu.">Shell \u00B7 ' +
      (sh.banners ? sh.banners + ' banner' + (sh.banners === 1 ? '' : 's') + ' placed' : 'nothing placed yet') + '</span>';
    return '';
  }
  function anyPnac() {
    var known = false, hit = false;
    (S.issues || []).forEach(function (i) { var ps = pubStatusOf(i); if (ps.known) { known = true; if (ps.pnac) hit = true; } });
    return known ? hit : null;   // null: nothing known yet, no flag
  }
  // v1.0.64: the styles psStyles() injected live in issues-tab-v1.0.27.css (tokens only).
  function nlStage(iss) {
    if (!iss.newsletterId) return { state: 'nolink', got: '' };
    var ps = pubStatusOf(iss);
    if (!ps.known) return { state: 'unknown', got: '', why: 'missing' };
    return { state: ps.pnac ? 'set' : 'notset', got: ps.label };   // v1.0.56: release and the vendor ticks no longer move the status
  }
  // v1.0.60 — is the plan's issue released? true / false, or null when the Data Worker has not said.
  function releasedOf(iss) {
    var p = (S.pubState === 'ok' && iss.itemId) ? S.pub[iss.itemId] : null;
    return (p && typeof p.released === 'boolean') ? p.released : null;
  }

  // ═══════════════════════════════════════════════════════════════
  // DATES
  // ═══════════════════════════════════════════════════════════════

  // Local midnight. Date-only ISO strings are built from their parts
  // so a UTC parse can never shift the day.
  function issueDate(iss) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iss.isoDate || '');
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    var t = Date.parse(iss.dateText || '');
    if (isNaN(t)) return null;
    var d = new Date(t);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function sortValue(iss) {
    var d = issueDate(iss);
    return d ? d.getTime() : 0;
  }

  function todayMidnight() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function formatWhen(iss) {
    var d = issueDate(iss);
    if (!d) return iss.dateText || '';
    var opts = { weekday: 'long', month: 'long', day: 'numeric' };
    if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
    try { return d.toLocaleDateString('en-US', opts); } catch (e) { return iss.dateText || ''; }
  }

  // v1.0.43 — the edition's send time as a local Date, or null
  function sendDate(iss) {
    var v = iss.itemId ? S.send[iss.itemId] : null; if (!v) return null;
    var d = new Date(v); return isNaN(d) ? null : d;
  }
  function formatSend(iss) {
    var d = sendDate(iss); if (!d) return '';
    var opts = { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
    try { return d.toLocaleString('en-US', opts); } catch (e) { return ''; }
  }

  // { text, past }  v1.0.43: the send time when known, else the publication date
  function relative(iss) {
    var sd = sendDate(iss);
    if (sd) {
      var h = (sd.getTime() - Date.now()) / 36e5;
      if (h < 0) return { text: 'Send time has passed', past: true, send: true };
      if (h < 1) return { text: 'Sends within the hour', past: false, send: true };
      if (h < 24) return { text: 'Sends in ' + Math.round(h) + ' hours', past: false, send: true };
      var dd = Math.round((new Date(sd.getFullYear(), sd.getMonth(), sd.getDate()).getTime() - todayMidnight().getTime()) / 86400000);
      return { text: dd === 1 ? 'Sends tomorrow' : 'Sends in ' + dd + ' days', past: false, send: true };
    }
    var d = issueDate(iss);
    if (!d) return { text: '', past: false };
    var days = Math.round((d.getTime() - todayMidnight().getTime()) / 86400000);
    if (days === 0)  return { text: 'Today', past: false };
    if (days === 1)  return { text: 'Tomorrow', past: false };
    if (days > 1)    return { text: 'in ' + days + ' days', past: false };
    if (days === -1) return { text: 'Yesterday', past: true };
    return { text: (-days) + ' days ago', past: true };
  }

  // ═══════════════════════════════════════════════════════════════
  // RENDER HELPERS
  // ═══════════════════════════════════════════════════════════════

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }

  var ICON_OPEN =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M6 3H3.5A.5.5 0 0 0 3 3.5v9a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V10M9 3h4v4M13 3 7.5 8.5" ' +
    'stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_CHECK =
    '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">' +
    '<path d="M4 9.5 7.5 13 14 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_DOT =                                               // v1.0.37
    '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="4" fill="currentColor"/></svg>';
  var ICON_X =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var ICON_Q =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M6 6a2 2 0 1 1 2.8 1.8c-.5.2-.8.7-.8 1.2V10M8 12.5v.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  // Where a tile's code links, and how. Unchanged from v1.0.18:
  //   Active / Next → PubPlan page, same tab (v1.0.32).
  //   Archive       → newsletter, new tab; else PubPlan, same tab.
  function linkFor(iss, zone) {
    if (zone === 'archive' && !iss.pubplanUrl && iss.newsletterUrl) return { url: iss.newsletterUrl, newTab: true };   // v1.0.58: the plan first
    if (iss.pubplanUrl) return { url: iss.pubplanUrl, newTab: false };   // v1.0.32: same tab
    return { url: '', newTab: false };
  }

  function linkAttrs(l) {
    return ' href="' + esc(l.url) + '"' +
      (l.newTab ? ' target="_blank" rel="noopener noreferrer"' : '');
  }

  // Code + open icon. The icon repeats the link for the mouse; it is
  // skipped by keyboard and screen readers so there is one stop.
  function codeRow(iss, zone, codeClass, extra) {
    var l = linkFor(iss, zone);
    extra = extra || '';   // v1.0.46: the \u22EF menu on In Planning tiles
    if (!l.url) {
      return '<div class="it-tile-top"><span class="' + codeClass + '">' + esc(iss.title) + '</span>' +
             (extra ? '<span class="it-top-r">' + extra + '</span>' : '') + '</div>';
    }
    var label = l.newTab ? ' aria-label="' + esc(iss.title) + ', opens in a new tab"' : '';
    // v1.0.58: on an Archive tile the icon opens the newsletter (new tab); the title and tile open the plan, view-only
    var nlIcon = zone === 'archive' && iss.pubplanUrl && iss.newsletterUrl;
    var il = nlIcon ? { url: iss.newsletterUrl, newTab: true } : l;
    return '<div class="it-tile-top">' +
      '<a class="' + codeClass + '"' + linkAttrs(l) + label + '>' + esc(iss.title) + '</a>' +
      '<span class="it-top-r">' + extra +
      '<a class="it-open"' + linkAttrs(il) + (nlIcon ? ' aria-label="Open the newsletter of ' + esc(iss.title) + ' in a new tab"' : ' tabindex="-1" aria-hidden="true"') + ' title="' +
        (nlIcon ? 'Open the newsletter' : l.newTab ? 'Open in a new tab' : 'Open') + '">' + ICON_OPEN + '</a></span>' +
    '</div>';
  }

  function cloneBtn(iss, extraClass) {
    if (!iss.itemId) return '';
    return '<button type="button" class="it-clone-btn' + (extraClass ? ' ' + extraClass : '') + '"' +
      ' data-clone-pubplan-id="' + esc(iss.itemId) + '" data-clone-issue-name="' + esc(iss.title) + '">' +
      'Clone</button>';
  }

  // v1.0.34 — + Edition beside Clone. Only when 126 is wired.
  // v1.0.49 — the test alone, for the \u22EF menu
  function editionOk(iss) { return !!editionBtn(iss); }
  function editionBtn(iss, extraClass) {
    if (!iss.itemId || !contentUrl()) return '';                       // v1.0.63: ix-content, not 126
    // v1.0.54 — only the first edition of its issue, and only when the Worker says it may be cloned
    // (compiled, nothing changed since: ix-issue-data v1.0.135 cloneFrom).
    var me = parseIssueTitle(iss.title);
    if (!me) return '';
    var earlier = (S.issues || []).some(function (o) {
      var q = parseIssueTitle(o.title);
      return q && q.stem === me.stem && (q.letter.length < me.letter.length ||
        (q.letter.length === me.letter.length && q.letter < me.letter));
    });
    if (earlier) return '';
    var cf = (S.cf || {})[iss.itemId];
    if (!cf || cf.ok !== true) return '';
    return '<button type="button" class="it-clone-btn it-edition-btn' + (extraClass ? ' ' + extraClass : '') + '"' +
      ' data-ed-key="' + esc(keyOf(iss)) + '">+ Edition</button>';
  }

  // ═══════════════════════════════════════════════════════════════
  // TILES
  // ═══════════════════════════════════════════════════════════════

  // v1.0.39 — the other plans of this title that are Next now.
  // 107 v4 moves each of them back to In Planning.
  function otherNext(iss) {
    var k = keyOf(iss);
    return (S.issues || []).filter(function (o) {
      return keyOf(o) !== k && zoneOf(o) === 'next';
    });
  }

  function joinTitles(list) {
    var t = list.map(function (o) { return o.title; });
    if (t.length < 2) return t.join('');
    return t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1];
  }

  // The confirm names the planned action (ruled 11 Oct). v1.0.40:
  // when another plan leaves Next it is a salmon warning, and the
  // demoted plan's newsletter goes back to Draft (ruling A).
  function confirmHtml(iss) {
    var others = otherNext(iss);
    var q = 'Set ' + iss.title + ' as the next newsletter?';
    if (!others.length) {
      return '<div class="it-confirm-q">' + esc(q + ' It moves to Next Newsletter.') + '</div>';   // v1.0.60: Set to go live is its own step
    }
    var many = others.length > 1;
    return '<div class="it-confirm-alert" role="alert">' +
             '<div class="it-confirm-alert-h">' + esc(joinTitles(others) + (many ? ' leave' : ' leaves') + ' Next') + '</div>' +
             '<div class="it-confirm-alert-b">' + esc(
               (many ? 'They move' : 'It moves') + ' back to In Planning, and ' +
               (many ? 'their newsletters go' : 'its newsletter goes') + ' back to Draft.') + '</div>' +   // v1.0.56: the release stamp is not touched
           '</div>' +
           '<div class="it-confirm-q">' + esc(q) + '</div>';   // v1.0.60
  }

  // v1.0.40 — backstop. A plan outside Next whose newsletter is
  // released or set up with the vendor would still be sent by 108.
  function strayNote(iss) {
    var st = nlStage(iss).state;
    if (st !== 'set') return '';                                            // v1.0.56: only Publish Next as Current moves 108
    return '<div class="it-note it-note--alert">' +
             '<strong>Newsletter is at Publish Next as Current.</strong> ' +
             'Scenario 108 will make it the current issue the day before its issue date. Set this plan as Next, or set its newsletter back to Draft.' +
           '</div>';
  }

  // ── v1.0.41: the publish-step pill ──────────────────────────
  // Prints what the Worker answered. No step rules live here.
  // v1.0.47: the publish step as a five-segment bar (replaces the v1.0.41 pill)
  var BAR_STEPS = [['setup', 'Setup'], ['compile', 'Compile'], ['confirm', 'Release'], ['vendor', 'Vendor'], ['ready', 'Ready']];   // v1.0.60: Release
  function stepPill(iss) {
    if (S.pubState === 'off') return '';
    var seg = {}, cap = '', bad = false, cur = '';
    var p = (S.pubState === 'ok' && iss.itemId) ? S.pub[iss.itemId] : null;
    if (S.pubState === 'loading') cap = 'Checking\u2026';
    else if (S.pubState === 'err') cap = 'Step unknown: ' + (S.pubWhy || 'no answer');
    else if (!p || !p.step) cap = iss.itemId ? 'No newsletter linked' : 'No PubPlan ID bound';
    else {
      var byKey = {};
      (p.steps || []).forEach(function (st) { byKey[st.key] = st; });
      var allDone = p.step === 'ready' || p.step === 'sent';
      BAR_STEPS.forEach(function (b) {
        var st = byKey[b[0]];
        seg[b[0]] = b[0] === 'ready' ? (allDone ? 'done' : '') : (st && st.done ? 'done' : '');
      });
      cur = p.step === 'sent' ? '' : p.step;
      var c = byKey[cur] || {};
      if (cur === 'setup') cap = 'Setup: ' + (c.n != null ? c.n : 0) + ' of ' + (c.of != null ? c.of : 5) + ' filled';
      else if (cur === 'compile') {
        if (c.n == null) cap = 'Compile: not checked yet';
        else if (c.n > 0) { cap = 'Compile: ' + c.n + ' to fix'; bad = true; }
        else cap = 'Compile: nothing to fix, not compiled yet';
      }
      else if (cur === 'confirm') cap = 'Release: waiting for you';   // v1.0.60
      else if (cur === 'vendor') cap = 'Vendor: ' + (c.n != null ? c.n : 0) + ' of ' + (c.of != null ? c.of : 5) + ' ticks';
      else if (cur === 'ready') cap = 'Ready: goes out on the send date';
      else cap = 'Sent';
      if (cur && cur !== 'ready') seg[cur] = bad ? 'bad' : 'cur';
    }
    var aria = cap + '. ' + BAR_STEPS.map(function (b) {
      var v = seg[b[0]]; return b[1] + (v === 'done' ? ' done' : v === 'cur' ? ' current' : v === 'bad' ? ' has a problem' : ' not reached');
    }).join(', ');
    return '<div class="it-bar" role="img" aria-label="' + esc(aria) + '">' +
      '<div class="it-bar-row">' + BAR_STEPS.map(function (b) {
        var v = seg[b[0]] || 'todo';
        return '<span class="it-bar-seg it-bar-seg--' + v + '"><span class="it-bar-l">' + b[1] + '</span><span class="it-bar-b"></span></span>';
      }).join('') + '</div>' +
      '<div class="it-bar-cap' + (bad ? ' it-bar-cap--bad' : '') + '">' + esc(cap) + '</div>' +
    '</div>';
  }

  function fmtWhen(iso) {   // v1.0.42
    var d = new Date(iso); if (isNaN(d)) return '';
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  // v1.0.66 — the Data Worker's plans are fresher than the page's list: add what the page lacks, refresh what it has,
  // drop what the Worker no longer has. Only when the answer carries slugs (ix-issue-data v1.0.247).
  function mergePlans(plans) {
    if (!Array.isArray(plans) || !plans.length || !plans.some(function (p) { return p && 'slug' in p; })) return;
    var byId = {}; plans.forEach(function (p) { if (p && p.id) byId[p.id] = p; });
    var have = {};
    S.issues = (S.issues || []).filter(function (i) { return !i.itemId || byId[i.itemId]; });
    S.issues.forEach(function (i) {
      var p = byId[i.itemId]; if (!p) return; have[i.itemId] = 1;
      if (p.name) i.title = p.name;
      if (p.date) i.isoDate = String(p.date).slice(0, 10);
      if (p.planningStatus) i.status = p.planningStatus;
      if (!i.newsletterId && p.newsletterId) i.newsletterId = p.newsletterId;
    });
    plans.forEach(function (p) {
      if (!p || !p.id || have[p.id] || !p.name) return;
      S.issues.push({ title: p.name, dateText: '', isoDate: String(p.date || '').slice(0, 10),
        pubplanUrl: resolveUrl(p.slug || '', PUBPLAN_PATH_PREFIX), newsletterUrl: resolveUrl(p.newsletterSlug || '', NEWSLETTER_PATH_PREFIX),
        status: p.planningStatus || '', itemId: p.id, newsletterId: p.newsletterId || '', echoNext: false });
    });
  }
  function loadPublishSteps() {
    var base = String(cfg().planList || '').trim();
    var ta = String(cfg().taItemId || '').trim();
    if (!base) {
      S.pubState = 'off';
      console.warn('[Issues] TA_CONFIG.planList is not set, so tiles show no publish step.');
      return Promise.resolve();
    }
    if (!/^[0-9a-f]{24}$/.test(ta)) {
      S.pubState = 'err'; S.pubWhy = 'TA_CONFIG.taItemId is not a TITLES-ADMIN id';
      renderZones();
      return Promise.resolve();
    }
    var url = base + (base.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta) + '&fresh=1';   // v1.0.56: the status must be today's, not ten minutes old
    return fetch(url, { method: 'GET' })                                   // v1.0.64: returned, for Refresh
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); })
      .then(function (res) {
        var b = res.body || {};
        if (!b.ok || !Array.isArray(b.plans)) throw new Error(b.error || ('HTTP ' + res.status));
        var map = {}, send = {}, cf = {}, cl = {}, sh = {}, fl = {};
        b.plans.forEach(function (p) { if (p && p.id) { map[p.id] = p.publish || null; send[p.id] = p.sendAt || null; cf[p.id] = p.cloneFrom || null; cl[p.id] = !!p.cloneOpen;
          if (p.shell) sh[p.id] = { banners: Number(p.shellBanners) || 0 }; fl[p.id] = p.fill || null; } });   // v1.0.43: sendAt; v1.0.54 cloneFrom; v1.0.56 cloneOpen; v1.0.65 shell, fill
        S.pub = map; S.send = send; S.cf = cf; S.cl = cl; S.sh = sh; S.fill = fl; S.pubState = 'ok'; S.pubWhy = '';
        mergePlans(b.plans);   // v1.0.66
        var v = b.meta && b.meta.version;
        if (v && !b.plans.some(function (p) { return 'publish' in p; })) {
          console.warn('[Issues] Data Worker ' + v + ' answers no publish step (needs v1.0.59 or later).');
        }
        renderZones();
      })
      .catch(function (e) {
        S.pubState = 'err'; S.pubWhy = (e && e.message) || String(e);
        console.warn('[Issues] publish step not read: ' + S.pubWhy);
        renderZones();
      });
  }

  // v1.0.46: a small \u22EF menu at the top right. v1.0.50: it holds only Add edition (clone).
  // v1.0.63: and Delete plan, on In Planning and Future tiles (zone 'active') that are not released and not set to go live.
  function deleteOk(iss) {
    if (!iss || !iss.itemId || !contentUrl()) return false;
    if (releasedOf(iss) === true) return false;
    var p = S.pub && S.pub[iss.itemId];
    if (p && p.status === 'publishNextAsCurrent') return false;
    return true;
  }
  function tileMenu(iss, zone) {
    var k = keyOf(iss), ui = S.ui[k] || '';
    if (!iss.itemId || ui === 'busy' || ui === 'confirm') return '';
    var items = [];
    if (editionOk(iss)) items.push('<button type="button" role="menuitem" class="it-menu-item" data-it-edition="1" data-ed-key="' + esc(k) + '">Add edition (clone)</button>');   // v1.0.50
    var fl = S.sh && S.sh[iss.itemId] && S.fill ? S.fill[iss.itemId] : null;                                     // v1.0.65
    if (fl && fl.from) items.push(fl.ok
      ? '<button type="button" role="menuitem" class="it-menu-item" data-it-fill="' + esc(k) + '">Fill from ' + esc(fl.from) + '\u2026</button>'
      : '<button type="button" role="menuitem" class="it-menu-item" disabled aria-disabled="true">Fill from ' + esc(fl.from) + '\u2026</button>' +
        '<span class="it-menu-why">' + esc(fl.why || 'Not ready') + '</span>');
    if ((zone === 'active' || zone === 'ondeck') && deleteOk(iss)) items.push('<button type="button" role="menuitem" class="it-menu-item" data-it-delplan="' + esc(k) + '">Delete plan\u2026</button>');   // v1.0.63
    if (!items.length) return '';
    var open = S.menu === k;
    return '<span class="it-menu">' +
      '<button type="button" class="it-menu-btn" data-it-menu="' + esc(k) + '" aria-haspopup="true" aria-expanded="' + (open ? 'true' : 'false') +
        '" aria-label="More actions for ' + esc(iss.title) + '" title="More actions">\u22EF</button>' +
      (open ? '<span class="it-menu-pop" role="menu">' + items.join('') + '</span>' : '') +
    '</span>';
  }

  // v1.0.64 — a tile whose write is running stays sharp over the save blur, through any redraw
  function sharp(k) { return S.ui[k] === 'busy' && window.IxSave && IxSave.active && IxSave.active() ? ' ix-save-sharp' : ''; }

  function activeTile(iss) {
    var k = keyOf(iss);
    var ui = S.ui[k] || '';
    var rel = relative(iss);
    var canSet = !!iss.newsletterId && !!iss.itemId;

    var warn = ui === 'confirm' && otherNext(iss).length > 0;
    var h = '<article class="it-tile it-tile--active' + (ui === 'confirm' ? ' it-tile--confirm' : '') +
            (warn ? ' it-tile--confirm-warn' : '') + sharp(k) +
            '" data-it-key="' + esc(k) + '">';
    h += cloneStrip(iss);                                    // v1.0.56
    h += codeRow(iss, 'active', 'it-code', tileMenu(iss, 'active'));   // v1.0.46; zone v1.0.63
    h += '<div class="it-when">' + esc(formatWhen(iss) || 'No publication date') + '</div>';
    var sendTxt = formatSend(iss);                                                   // v1.0.43
    h += sendTxt ? '<div class="it-send">Sends ' + esc(sendTxt) + '</div>'
                 : '<div class="it-send it-send--none">Send time not set</div>';   // v1.0.48
    if (rel.text) {
      h += '<div class="it-rel' + (rel.past ? ' it-rel--warn' : '') + '">' +
           esc(rel.past && !rel.send ? 'Date has passed' : rel.text) + '</div>';
    }
    h += stepPill(iss);   // v1.0.41
    h += pubStatusLine(iss, false);   // v1.0.56

    if (!iss.newsletterId) {
      h += '<div class="it-note it-note--warn">No newsletter is linked to this PubPlan, so it cannot be set as next. ' +
           'Link one in the PUBLICATION PLAN item.</div>';
    } else if (!iss.itemId) {
      h += '<div class="it-note it-note--warn">This tile has no PubPlan ID bound, so Set as Next cannot confirm its write.</div>';
    } else if (ui === 'unverified') {
      h += '<div class="it-note it-note--warn">Sent to Make, but the reply did not confirm the change. ' +
           'Reload the tab to see the real status.</div>';
    }
    h += strayNote(iss);

    if (ui === 'confirm') {
      h += '<div class="it-confirm' + (warn ? ' it-confirm--warn' : '') + '" role="group" aria-label="Confirm Set as Next">' +
             confirmHtml(iss) +
             '<div class="it-confirm-row">' +
               '<button type="button" class="it-btn it-btn--teal" data-it-confirm="' + esc(k) + '">Set as Next</button>' +
               '<button type="button" class="it-cancel" data-it-cancel="' + esc(k) + '">Cancel</button>' +
             '</div>' +
           '</div>';
    }

    // v1.0.46: fixed order: status, + Edition (quiet link, flush left), Set as Next full width at the bottom
    h += '<div class="it-foot it-foot--stack">' +
           '<span class="it-status"><span class="it-dot it-dot--progress"></span>In progress</span>' +
           '<span class="it-acts it-acts--stack">';   // v1.0.49: + Edition lives in the \u22EF menu
    if (ui === 'busy') {
      h += '<button type="button" class="it-btn it-btn--busy" disabled data-it-busy="' + esc(k) + '">Setting…</button>';
    } else if (ui !== 'confirm') {
      h += '<button type="button" class="it-btn it-btn--sec" data-it-set="' + esc(k) + '"' +
           (canSet ? '' : ' disabled title="' + (iss.newsletterId ? 'No PubPlan ID bound' : 'No newsletter linked') + '"') +
           '>Set as Next</button>';
    }
    h += '</span></div></article>';
    return h;
  }

  function nextTile(iss) {
    var k = keyOf(iss);
    var ui = S.ui[k] || '';
    var rel = relative(iss);
    var st = nlStage(iss);
    var l = linkFor(iss, 'next');

    var icon, line, sub, cls, band = '';
    var relSt = releasedOf(iss);                                            // v1.0.60
    if (st.state === 'set' && relSt === false) {
      cls = 'warn'; icon = ICON_X; band = 'set';
      line = PS_W.setNoRel; sub = PS_W.setNoRelSub;                         // v1.0.60
    } else if (st.state === 'set') {
      cls = 'ok'; icon = ICON_CHECK; band = 'set';
      line = PS_W.set; sub = PS_W.setSub;                                   // v1.0.56
    } else if (st.state === 'notset') {
      cls = ''; band = 'building';                                          // v1.0.60: the banner says it; the card offers the step
    } else if (st.state === 'nolink') {
      cls = 'bad'; icon = ICON_X;
      line = 'No newsletter is linked to this PubPlan';
      sub = 'Link one in the PUBLICATION PLAN item.';
    } else {
      cls = 'unknown'; icon = ICON_Q;
      line = 'Can\u2019t read the newsletter\u2019s status here';
      sub = 'Its NEWSLETTERS item is not in this page\u2019s newsletter list.';
    }

    var h = '<article class="it-next' + (band ? ' it-next--' + band : '') + (S.arrive === k ? ' it-next--arrive' : '') + sharp(k) + '" data-it-key="' + esc(k) + '">';
    h += '<div class="it-next-id">';
    h += cloneStrip(iss);   // v1.0.56
    h += l.url
      ? '<a class="it-next-code"' + linkAttrs(l) + (l.newTab ? ' aria-label="' + esc(iss.title) + ', opens in a new tab"' : '') + '>' + esc(iss.title) + '</a>'
      : '<span class="it-next-code">' + esc(iss.title) + '</span>';
    h += '<div class="it-next-when">' + esc(formatWhen(iss) || 'No publication date') + '</div>';
    var nSend = formatSend(iss);                                            // v1.0.64: the send time, as On Deck and the tiles
    if (nSend) h += '<div class="it-next-send">Sends ' + esc(nSend) + '</div>';
    if (rel.text) h += '<div class="it-next-rel">' + esc(rel.text) + '</div>';
    h += stepPill(iss);   // v1.0.41
    h += pubStatusLine(iss, true);   // v1.0.56
    h += '</div>';

    h += '<div class="it-next-side">';
    if (cls) h += '<div class="it-check it-check--' + cls + '">' +
           '<span class="it-check-icon" role="img" aria-label="' +
             (cls === 'warn' ? 'Needs you' : band === 'building' ? 'In progress' : cls === 'ok' ? 'Done' : cls === 'bad' ? 'Problem' : 'Unknown') + '">' + icon + '</span>' +
           '<div><div class="it-check-line">' + esc(line) + '</div>' +
           '<div class="it-check-sub">' + esc(sub) + '</div></div>' +
         '</div>';
    if (ui === 'unverified') {
      h += '<div class="it-next-note">Retry was sent, but the reply did not confirm it. Reload the tab to see the real status.</div>';
    }
    h += '<div class="it-next-acts">';
    if (l.url) {
      // v1.0.27 — optional IPP view. Only the three IPP view names
      // are accepted; anything else falls back to the plain link.
      var nv = String(cfg().ippNextView || '').trim().toLowerCase();
      if (IPP_VIEW_NAMES.indexOf(nv) < 0) nv = '';
      var pl = nv ? { url: l.url + '#ipp-view=' + nv, newTab: l.newTab } : l;
      h += '<a class="it-btn it-btn--ongold"' + linkAttrs(pl) + '>' +
           (nv ? 'Open ' + nv.charAt(0).toUpperCase() + nv.slice(1) : 'Open PubPlan') + '</a>';
    }
    var why = '';                                                           // v1.0.60: Set to go live, once released
    if (st.state === 'notset' && iss.itemId && ui === 'busy') {
      h += '<button type="button" class="it-btn it-btn--ongold" disabled data-it-busy="' + esc(k) + '">Setting\u2026</button>';
    } else if (st.state === 'notset' && iss.itemId) {
      var can = relSt === true;
      why = can ? '' : (relSt === false ? PS_W.needRelease : PS_W.releaseUnknown);
      h += '<button type="button" class="it-btn it-btn--ongold" data-it-golive="' + esc(k) + '"' +
           (can ? '' : ' disabled aria-describedby="it-why-' + esc(k) + '"') + '>' + PS_W.fix + '</button>';
    }
    h += editionBtn(iss, 'it-clone-btn--ondark');
    if (why) h += '<div class="it-golive-why" id="it-why-' + esc(k) + '">' + esc(why) + '</div>';   // v1.0.60
    h += '</div></div></article>';
    return h;
  }

  function archiveTile(iss) {
    return '<article class="it-tile it-tile--archive" data-it-key="' + esc(keyOf(iss)) + '">' +
      codeRow(iss, 'archive', 'it-code it-code--sm', tileMenu(iss, 'archive')) +   // v1.0.61: Add edition on a sent first edition
      '<div class="it-when it-when--sm">' + esc(formatWhen(iss) || 'No publication date') + '</div>' +
      '<div class="it-foot it-foot--sm">' +
        '<span class="it-status"><span class="it-dot it-dot--sent"></span>Sent</span>' +
      '</div>' +
    '</article>';
  }

  function zoneHead(label, count, flag) {
    return '<div class="it-zone-hdr"><h3 class="it-zone-label">' + esc(label) + '</h3>' +
           '<span class="it-zone-count">' + count + '</span>' +
           (flag ? '<span class="it-zone-flag" role="status">' + esc(flag) + '</span>' : '') + '</div>';   // v1.0.56
  }

  // ═══════════════════════════════════════════════════════════════
  // HEADER
  // ═══════════════════════════════════════════════════════════════

  function renderHeader() {
    var nameEl = document.querySelector('.pubplan-slot-wrapper[data-titleadmin-name]');
    var titleName = nameEl ? nameEl.dataset.titleadminName || '' : '';
    var info = {                                                                 // the ⓘ (standing rule)
      file: 'issues-tab-v1.0.67.js', version: '1.0.67', title: 'Pub Plans',
      blurb: 'Every PubPlan for this title. Next Newsletter on top, with On Deck beside it: the Next issue’s other editions. Then In Planning, every plan not yet Next, soonest first. Then the Archive: sent plans, newest first; a row opens its plan, view-only.\n\n' +
             'Editions are added from the first edition of an issue (+ Edition, or the ⋯ menu), once it is compiled and unchanged since. When Next goes out, the first On Deck edition becomes Next. ' +
             'A new plan takes the title’s Default Layout when it is made; plans that already exist keep their slots.\n\n' +
             'A Shell is an edition made at print import (or by Make on the Month Plan) that holds only what the Month Plan placed. Fill it once from its first edition in its ⋯ menu: its banners, articles, sponsors and splash stay; the rest of the first edition is copied to keep or delete; the first edition’s other paid banners are left out.\n\n' +
             'Each tile shows its newsletter’s Publishing status. Set as Next moves a plan into Next. Set to go live, on the Next card once the issue is released, sets its newsletter to Publish Next as Current; the day before the issue date, Scenario 108 makes that issue the title’s current issue and locks its plan, if it is still released. A red banner shows when no issue is set to go live, and a red tag marks a plan whose clone is not finished.\n\n' +
             'Refresh reads every plan’s step and status again. The page blurs while a write runs.',
      scenarios: [{ name: 'ix-content · POST /nl-blocks/hydrate', note: 'Add: the plan, its NEWSLETTER and the Default Layout blocks' },
                  { name: 'ix-content · POST /nl-blocks/clone', note: 'Clone, Add edition' },
                  { name: 'ix-content · POST /nl-blocks/fill', note: 'Fill from A on a Shell (a dry run first, then the fill)' },
                  { name: 'ix-content · POST /nl-blocks/delete-plan', note: 'Delete plan in the ⋯ menu: the plan, its NEWSLETTER and its blocks, after a window that names them' },
                  { name: '107 · Promote Next', note: 'Set as Next, Set to go live' },
                  { name: 'ix-issue-data · GET /plans', note: 'Steps, Publishing status, send times, clone tags; Refresh reads it again' }],
      companions: 'issues-tab-v1.0.30.css · ix-header v1.1.0 (title row, Refresh, save blur) · ix-table v1.1.0 (Archive) · ix-buttons (ix-btn--danger) · pathways: ix-issue-data /plans (TA_CONFIG.planList), ix-content (TA_CONFIG.contentUrl), Scenario 107 webhook (TA_CONFIG.makePromoteNext)'
    };
    if (window.IxHeader && typeof IxHeader.titleRow === 'function') {          // v1.0.64: the shared title row
      wireRefresh();
      return IxHeader.titleRow({
        title: 'Pub Plans',
        info: info,
        actions: [(window.IxSendAudience ? '<button type="button" class="ix-btn ix-btn--secondary" data-it-audience>Send area</button>' : '') +   // v1.0.67
                  '<button type="button" class="ix-btn ix-btn--primary" data-pp-add-btn data-pp-add-mode="slots">+ Add PubPlan</button>'],
        refresh: 'pub-plans'
      });
    }
    // Fallback: the header of v1.0.63
    var _ppAdd = '<button type="button" class="pp-add-btn" data-pp-add-btn data-pp-add-mode="slots">+ Add PubPlan</button>';
    var _info = (window.IxInfo && typeof IxInfo.badge === 'function') ? IxInfo.badge(info) : '';
    return (window.IxHeader && IxHeader.render)
      ? IxHeader.render({ icon: '📋', title: 'Pub Plans', actions: [_info, _ppAdd].filter(Boolean) })
      : '<div class="ix-hdr"><div class="ix-hdr-left">' +
        '<div class="ix-hdr-icon">📋</div>' +
        '<div><h3>Pub Plans</h3><div class="ix-hdr-sub">' + esc(titleName) + '</div></div>' +
        '</div><div class="ix-hdr-right">' + _ppAdd + '</div></div>';
  }

  // v1.0.64 — Refresh: read /plans again (fresh) and redraw in place
  var refreshWired = false;
  function wireRefresh() {
    if (refreshWired || !(window.IxHeader && typeof IxHeader.onRefresh === 'function')) return;
    refreshWired = true;
    IxHeader.onRefresh('pub-plans', function () { return loadPublishSteps(); });
  }

  // v1.0.64 — every write runs inside the save blur when ix-header v1.1.0 is on the page
  function blurWhile(work, keep) {
    if (window.IxSave && typeof IxSave.blur === 'function') return IxSave.blur(work, keep ? { keep: keep } : {});
    return Promise.resolve(typeof work === 'function' ? work() : work);
  }

  // ═══════════════════════════════════════════════════════════════
  // ZONES
  // ═══════════════════════════════════════════════════════════════

  // ── v1.0.55 · On Deck ──────────────────────────────────────
  var OD_W = { title: 'On Deck', sub: function (stem) { return 'Other editions of ' + stem; },                      // HC-P-IT55-1
               none: function (stem) { return 'No other editions of ' + stem + ' yet. Add one with + Edition on the Next card.'; },
               open: 'Open' };
  // v1.0.64: the styles odStyles() injected live in issues-tab-v1.0.27.css (tokens only).
  var OD_RECENT_DAYS = 14;                                                  // HC-P-IT55-2: auto-Next only when the last issue went out within two weeks
  function stemOf(iss) { var p = parseIssueTitle(iss && iss.title); return p ? p.stem : ''; }
  function odRow(iss) {
    var k = keyOf(iss), l = linkFor(iss, 'active'), send = formatSend(iss);
    var code = l.url ? '<a class="it-od-code"' + linkAttrs(l) + '>' + esc(iss.title) + '</a>' : '<span class="it-od-code">' + esc(iss.title) + '</span>';
    return '<div class="it-od-row' + sharp(k) + '" data-it-key="' + esc(k) + '">' +
      cloneStrip(iss) +                                                     // v1.0.56
      '<div class="it-od-top">' + code + (l.url ? '<a class="it-od-open"' + linkAttrs(l) + '>' + OD_W.open + ' \u2197</a>' : '') + tileMenu(iss, 'ondeck') + '</div>' +   // v1.0.65: Fill from A on a shell
      '<div class="it-od-when">' + esc(formatWhen(iss) || 'No publication date') + '</div>' +
      (send ? '<div class="it-od-send">Sends ' + esc(send) + '</div>' : '<div class="it-od-send it-od-send--none">Send time not set</div>') +
      stepPill(iss) +
      pubStatusLine(iss, false) +                                           // v1.0.56
      (S.ui[k] === 'busy' ? '<div class="it-od-busy" data-it-busy="' + esc(k) + '">Becoming Next\u2026</div>' : '') +
    '</div>';
  }
  function ondeckHtml(stem, list) {
    return '<section class="it-ondeck" aria-label="' + OD_W.title + '">' +
      '<div class="it-od-head"><span class="it-od-title">' + OD_W.title + '</span><span class="it-od-count">' + list.length + '</span></div>' +
      '<div class="it-od-sub">' + esc(OD_W.sub(stem)) + '</div>' +
      (list.length ? list.map(odRow).join('') : '<div class="it-od-empty">' + esc(OD_W.none(stem)) + '</div>') +
    '</section>';
  }
  // When Next has gone out: the first unsent edition of the issue just sent becomes Next, once per load.
  function maybeAutoNext(next, active, archive) {
    if (S.autoNextDone || next.length || !archive.length || S.pubState !== 'ok') return;
    var last = archive.slice().sort(function (a, b) { return sortValue(b) - sortValue(a); })[0], stem = stemOf(last);
    if (!stem) return;
    var today = todayMidnight().getTime();
    if (sortValue(last) < today - OD_RECENT_DAYS * 86400000) { S.autoNextDone = true; return; }   // only an issue that just went out
    var cand = active.filter(function (i) { return stemOf(i) === stem && i.newsletterId && i.itemId && sortValue(i) >= today; })
                     .sort(function (a, b) { return sortValue(a) - sortValue(b); })[0];
    S.autoNextDone = true;
    if (!cand) return;
    console.info('[Issues] ' + last.title + ' has gone out; ' + cand.title + ' becomes Next (On Deck, v1.0.55).');
    setAsNext(cand, 'next');   // v1.0.60
  }
  // v1.0.64 — the Archive as an ix-table (HC-P-RS2-1). Rows open their plan, view-only; Open ↗ the newsletter.
  function monthOf(iss) {
    var d = issueDate(iss); if (!d) return 'No date';
    try { return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); } catch (e) { return 'No date'; }
  }
  function archiveRows(archive) {
    return archive.map(function (iss) { return { id: keyOf(iss), title: iss.title, iss: iss }; });
  }
  function drawArchive(archive) {
    var host = document.getElementById('it-archive-root');
    if (!host) return;
    if (!archive.length || !window.IxTable || typeof IxTable.create !== 'function') { host.innerHTML = ''; S.arT = null; return; }
    var rows = archiveRows(archive);
    var mount = host.querySelector('[data-it-archive-table]');
    if (S.arT && mount && host.contains(mount) && mount.childNodes.length) {
      S.arT.setRows(rows);
      return;
    }
    host.innerHTML = '<section class="it-zone it-zone--archive">' +
      '<div class="it-zone-hdr"><h3 class="it-zone-label">Archive</h3></div>' +   // the count is on the table's own line, once
      '<div data-it-archive-table></div></section>';
    S.arT = IxTable.create(host.querySelector('[data-it-archive-table]'), {
      id: 'pub-plans-archive',
      columns: [
        { key: 'title', label: 'Plan', w: 34, type: 'strong', filter: true, allLabel: 'All plans' },
        { key: 'when', label: 'Publication date', w: 38, type: 'date', filter: true, allLabel: 'All months',
          text: function (r) { return formatWhen(r.iss) || 'No publication date'; },
          values: function (r) { return [monthOf(r.iss)]; },
          sortValue: function (r) { return sortValue(r.iss); } },
        { key: 'nl', label: 'Newsletter', w: 16, type: 'action',
          html: function (r) {
            return r.iss.newsletterUrl ? '<a class="ix-table-btn" href="' + esc(r.iss.newsletterUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="Open the newsletter of ' + esc(r.iss.title) + ' in a new tab">Open ↗</a>' : '';
          } },
        { key: 'ed', label: '', w: 12, type: 'action',
          html: function (r) {
            return editionOk(r.iss) ? '<button type="button" class="ix-table-btn it-edition-btn" data-ed-key="' + esc(keyOf(r.iss)) + '">+ Edition</button>' : '';
          } }
      ],
      rows: rows,
      rowId: function (r) { return r.id; },
      zebra: true,
      pageSize: ARCHIVE_PAGE,
      minWidth: ARCHIVE_MIN_WIDTH,
      noun: ['plan', 'plans'],
      sort: { key: 'when', dir: 'desc' },
      words: { empty: 'No sent plans yet.', noMatch: 'No sent plans match these filters.' }
    });
  }

  function renderZones() {
    var root = document.getElementById('it-overview-root');
    if (!root) return;
    var y = window.scrollY;

    var next = [], active = [], archive = [];
    S.issues.forEach(function (iss) {
      var z = zoneOf(iss);
      if (z === 'next') next.push(iss);
      else if (z === 'archive') archive.push(iss);
      else active.push(iss);
    });
    next.sort(function (a, b) { return sortValue(a) - sortValue(b); });     // soonest first
    active.sort(function (a, b) { return sortValue(a) - sortValue(b); });   // soonest first (v1.0.37)
    archive.sort(function (a, b) { return sortValue(b) - sortValue(a); });

    // v1.0.55 — the Next issue's other editions leave In Planning for On Deck
    var odStem = next.length === 1 ? stemOf(next[0]) : '', od = [];
    if (odStem) {
      od = active.filter(function (i) { return stemOf(i) === odStem; });
      active = active.filter(function (i) { return stemOf(i) !== odStem; });
    }
    var html = '';

    var missing = missingConfig();
    if (missing.length) {
      html += '<div class="it-config-warn" role="alert"><strong>Pub Plans is missing config.</strong> ' +
              'Add these to the T-A page head: ' + esc(missing.join(', ')) + '.</div>';
    }

    if (anyPnac() === false) {                                               // v1.0.60: the banner replaces the zone flag
      html += '<div class="it-golive-banner" role="status">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                  '<path d="M12 3 2 20h20L12 3z"></path><path d="M12 10v4"></path><path d="M12 17.5v.01"></path></svg>' +
                '<span>' + esc(PS_W.banner) + '</span></div>';
    }
    html += '<section class="it-zone it-zone--next">' + zoneHead('Next Newsletter', next.length, '');
    html += next.length
      ? (odStem ? '<div class="it-next-row">' + nextTile(next[0]) + ondeckHtml(odStem, od) + '</div>'   // v1.0.55
                : '<div class="it-next-stack">' + next.map(nextTile).join('') + '</div>')
      : '<div class="it-next-empty"><strong>No newsletter is set as next</strong>' +
        'Pick a PubPlan that is In Planning and choose Set as Next.</div>';
    html += '</section>';

    // v1.0.64 — every In Planning plan shows, soonest first (the Future plans tile is gone, Jeff 25 Nov)
    html += '<section class="it-zone it-zone--active">' + zoneHead('In Planning', active.length);
    html += active.length
      ? '<div class="it-zone-grid it-zone-grid--active">' + active.map(activeTile).join('') + '</div>'
      : '<div class="it-zone-empty">No issues in progress.</div>';
    html += '</section>';

    // v1.0.64 — the Archive is an ix-table in its own root (#it-archive-root), drawn once and given new rows;
    // without IxTable on the page, the archive tiles, all of them
    if (archive.length && !window.IxTable) {
      html += '<section class="it-zone it-zone--archive">' + zoneHead('Archive', archive.length) +
              '<div class="it-zone-grid it-zone-grid--archive">' + archive.map(archiveTile).join('') + '</div></section>';
    }

    root.innerHTML = html;
    S.arrive = '';
    drawArchive(archive);                                                     // v1.0.64
    window.scrollTo(window.scrollX, y);   // never jump the view
    var nx = next, ac = active.concat(od), ar = archive;                      // v1.0.55
    setTimeout(function () { maybeAutoNext(nx, ac, ar); }, 0);
  }

  // ═══════════════════════════════════════════════════════════════
  // MAIN
  // ═══════════════════════════════════════════════════════════════

  function render() {
    S.issues = gatherIssues();
    S.nl = gatherNewsletterStatuses();

    var scrollArea = document.querySelector('.pub-plan-scroll-area');
    var planZone   = document.querySelector('.pub-plan-zone');

    // Hide legacy DOM regions.
    var oldWrapper = scrollArea ? scrollArea.querySelector('.pubplan-collection-wrapper') : null;
    if (oldWrapper) oldWrapper.style.display = 'none';
    var firstCol = document.querySelector('.pub-plan-first-column');
    if (firstCol) firstCol.style.display = 'none';
    var legacyModal = document.getElementById('pubplan-modal');
    if (legacyModal) legacyModal.style.display = 'none';
    if (planZone) planZone.style.display = 'none';

    var mountSibling = planZone || scrollArea;
    if (!mountSibling) {
      console.warn('[Issues] no mount point found (.pub-plan-zone or .pub-plan-scroll-area).');
      return;
    }

    if (!S.issues.length) {
      var pubplanItemPresent = !!document.querySelector('.pubplan-item');
      var slotWrapperPresent = !!document.querySelector('.pubplan-item .pubplan-slot-wrapper');
      var nameBindingPresent = !!document.querySelector('.pubplan-item .pubplan-name');
      if (!pubplanItemPresent) {
        console.warn('[Issues] gatherIssues returned 0 issues — no .pubplan-item elements found. Designer class binding likely missing.');
      } else if (!slotWrapperPresent) {
        console.warn('[Issues] gatherIssues returned 0 issues — .pubplan-item present but no .pubplan-slot-wrapper inside.');
      } else if (!nameBindingPresent) {
        console.warn('[Issues] gatherIssues returned 0 issues — .pubplan-name element missing.');
      } else {
        console.warn('[Issues] gatherIssues returned 0 issues — .pubplan-name text is empty on every row. Check the TITLE-WEEK binding.');
      }
      mountSibling.insertAdjacentHTML('beforebegin',
        renderHeader() +
        '<div class="it-overview it-overview-empty ix-own">' +
          '<div class="it-empty-state">No PubPlans yet.</div>' +
        '</div>'
      );
      return;
    }

    if (S.issues.every(function (i) { return !i.newsletterId; })) {
      console.warn('[Issues] No PubPlan has data-newsletter-id bound — Set as Next and the Next check cannot work. ' +
                   'Designer binding (.pubplan-slot-wrapper → NEWSLETTER Item ID) likely missing.');
    }
    if (!document.querySelector('.newsletter-source [data-nl-id]')) {
      console.warn('[Issues] No .newsletter-source [data-nl-id] on this page — Next tiles will show "can\u2019t check".');
    }
    var missing = missingConfig();
    if (missing.length) console.error('[Issues] Missing TA_CONFIG keys: ' + missing.join(', '));

    mountSibling.insertAdjacentHTML('beforebegin',
      renderHeader() + '<div class="it-overview ix-own" id="it-overview-root"></div>' +
      '<div class="it-overview it-archive ix-own" id="it-archive-root"></div>');   // v1.0.64: the Archive table's own root
    renderZones();
    loadPublishSteps();   // v1.0.41

    var counts = { next: 0, active: 0, archive: 0 };
    S.issues.forEach(function (i) { counts[zoneOf(i)]++; });
    console.log('[Issues] Rendered — Next: ' + counts.next + ', In Planning: ' + counts.active + ', Archive: ' + counts.archive);
  }


  // ════════════════════════════════════════════════════════════
  // ADD PUBPLAN MODAL (restored v1.0.5, from pubplan-overview-v1.0.12)
  // ════════════════════════════════════════════════════════════

  function readTaContext() {
    var item = document.querySelector('.ta-item')
            || document.querySelector('[data-ta]');
    if (!item) {
      console.error('[PubPlan Add] ta-item wrapper not found');
      return null;
    }
    var taId        = item.getAttribute('data-ta')       || '';
    var publisherId = item.getAttribute('data-pub')      || '';
    var titleSlug   = item.getAttribute('data-ta-slug')  || '';
    var taShort     = (item.getAttribute('data-ta-short') || '').trim().toUpperCase();

    if (!taId || !publisherId) {
      console.error('[PubPlan Add] missing required IDs', {
        taId: taId, publisherId: publisherId
      });
      return null;
    }
    return {
      taId: taId,
      publisherId: publisherId,
      titleSlug: titleSlug,
      taShort: taShort
    };
  }

  // Parse the suggested next issue number from existing issue names.
  // Returns the next number (max + 1) when at least one issue parses,
  // or null if there are no existing issues (brand-new T-A).
  //
  // v1.0.10 — TWO FIXES:
  //   (a) SOURCE. Read `.pubplan-name` (TITLE-WEEK, e.g. "WLN-118B"),
  //       not `.pubplan-id`. `.pubplan-id` was retired in the v1.0.4
  //       Designer cleanup — the element may still be in the DOM but
  //       nothing is bound to it, so this function has silently
  //       returned null on every render since. The modal has been
  //       falling back to "1" (or blank) the whole time.
  //   (b) SUFFIX TOLERANCE. Old pattern /^([A-Za-z0-9]+)-(\d+)$/
  //       anchors digits to end-of-string, so "WLN-118B" never
  //       matched. A title whose newest issue carried a suffix lost
  //       its suggestion entirely. New pattern captures the stem and
  //       ignores whatever trails it.
  //
  //   Abbreviation is still NOT parsed here — it comes from
  //   data-ta-short on the ta-item wrapper (HC-011 stays retired).
  function parseNextIssueNumber() {
    var nameEls = document.querySelectorAll('.pubplan-name');
    if (!nameEls.length) return null;

    // ABBR "-" <digits> <optional suffix>
    //   WLN-118    → stem 118
    //   WLN-118B   → stem 118
    //   WLN-118-B2 → stem 118
    var pattern = /^(.+)-(\d+)([A-Za-z0-9-]*)$/;
    var maxNum = 0;
    var anyMatched = false;

    Array.prototype.forEach.call(nameEls, function (el) {
      var raw = (el.textContent || '').trim();
      var m = raw.match(pattern);
      if (!m) return;
      anyMatched = true;
      var num = parseInt(m[2], 10);
      if (num > maxNum) maxNum = num;
    });

    if (!anyMatched) {
      console.warn('[PubPlan Add] no .pubplan-name matched ABBR-NNN[suffix] — next-number suggestion unavailable.');
    }
    return anyMatched ? (maxNum + 1) : null;
  }

  // Build modal HTML. Three layouts based on context:
  //   1. Auto-fill (taShort present + existing issues): prefix shown,
  //      number pre-filled to max+1.
  //   2. Auto-fill, fresh T-A (taShort present, zero issues): prefix
  //      shown, number defaults to 1.
  //   3. Manual abbreviation (no taShort, edge case): editable
  //      abbreviation field — only happens if Designer binding is
  //      missing. Logged to console as a deployment warning.
  function renderModalHtml(context, nextNumber) {
    var todayIso = (function () {
      var d = new Date();
      var m = String(d.getMonth() + 1).padStart(2, '0');
      var day = String(d.getDate()).padStart(2, '0');
      return d.getFullYear() + '-' + m + '-' + day;
    })();

    var hasShort = !!context.taShort;
    var defaultNumber = nextNumber || 1;

    var issueRow;
    if (hasShort) {
      // Auto-fill mode (covers both existing-issues and fresh-T-A)
      issueRow =
        '<div class="ppm-field">' +
          '<label class="ppm-label" for="ppm-number">Issue Number</label>' +
          '<div class="ppm-issue-row">' +
            '<span class="ppm-prefix" data-pp-add-prefix>' + esc(context.taShort) + '-</span>' +
            // v1.0.10: type="text". A number input blanks its own value
            // on "118B" — that was the whole alphanumeric blocker.
            '<input type="text" id="ppm-number" class="ppm-input ppm-number-input" ' +
              'data-pp-add-number value="' + esc(String(defaultNumber)) + '" ' +
              'inputmode="text" autocomplete="off" spellcheck="false">' +
          '</div>' +
          '<div class="ppm-help">' + (_addMode === 'slots'
            ? 'Type the issue number. Add a letter for a later edition (128B); it starts as a shell you fill from A here.'   // HC-P-IT66-1
            : 'Add a letter only for a second edition of the same issue — e.g. 118B.') + '</div>' +
          '<div class="ppm-preview" data-pp-add-preview>Plan name: ' +
            esc(context.taShort) + '-' + defaultNumber + (_addMode === 'slots' ? 'A' : '') +
          '</div>' +
        '</div>';
    } else {
      // Manual abbreviation mode (deployment fallback — data-ta-short
      // not bound in Designer). Logs a warning to surface the missing
      // CMS binding to the developer.
      console.warn('[PubPlan Add] data-ta-short missing on ta-item — Designer binding required for auto-fill.');
      issueRow =
        '<div class="ppm-field">' +
          '<label class="ppm-label" for="ppm-abbr">Abbreviation</label>' +
          '<input type="text" id="ppm-abbr" class="ppm-input" data-pp-add-abbr ' +
            'placeholder="e.g. WLN" maxlength="8" autocomplete="off">' +
          '<div class="ppm-help">3–4 letter prefix used for issue IDs</div>' +
        '</div>' +
        '<div class="ppm-field">' +
          '<label class="ppm-label" for="ppm-number">Issue Number</label>' +
          '<input type="text" id="ppm-number" class="ppm-input" ' +
            'data-pp-add-number value="' + esc(String(defaultNumber)) + '" ' +
            'inputmode="text" autocomplete="off" spellcheck="false">' +
          '<div class="ppm-help">Add a letter only for a second edition of the same issue — e.g. 118B.</div>' +
          '<div class="ppm-preview" data-pp-add-preview>Preview: —</div>' +
        '</div>';
    }

    return '' +
      '<div class="ppm-backdrop" data-pp-add-backdrop>' +
        '<div class="ppm-modal" role="dialog" aria-modal="true" aria-labelledby="ppm-title">' +
          '<div class="ppm-hdr">' +
            '<h3 id="ppm-title">' + 'Add a PubPlan' + '</h3>' +
            '<button type="button" class="ppm-close" data-pp-add-cancel aria-label="Close">×</button>' +
          '</div>' +
          '<div class="ppm-body">' +
            '<div class="ppm-error" data-pp-add-error hidden></div>' +
            issueRow +
            (true ? '' :    // v1.0.31 — no scenario reads these (103 and 126 checked)
            '<div class="ppm-field">' +
              '<label class="ppm-label" for="ppm-edition">Edition</label>' +
              '<input type="text" id="ppm-edition" class="ppm-input" ' +
                'data-pp-add-edition placeholder="e.g. Holiday, Spring" autocomplete="off">' +
            '</div>' +
            '<div class="ppm-field">' +
              '<label class="ppm-label" for="ppm-name">Name</label>' +
              '<input type="text" id="ppm-name" class="ppm-input" ' +
                'data-pp-add-name autocomplete="off">' +
            '</div>') +
            '<div class="ppm-field">' +
              '<label class="ppm-label" for="ppm-date">Publication Date</label>' +
              '<input type="date" id="ppm-date" class="ppm-input" ' +
                'data-pp-add-date value="' + todayIso + '" autocomplete="off">' +
            '</div>' +
          '</div>' +
          '<div class="ppm-actions">' +
            '<a href="javascript:void(0)" class="ppm-cancel-link" data-pp-add-cancel>Cancel</a>' +
            '<button type="button" class="ppm-create-btn" data-pp-add-submit>Create →</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // Single open instance at a time. Tracks ESC handler ref for clean teardown.
  var _modalEscHandler = null;

  // v1.0.29 — which Add the open modal runs. v1.0.62: always 'slots' (126); the legacy 103 Add is gone.
  var _addMode = 'slots';

  function openAddPubplanModal() {
    var context = readTaContext();
    if (!context) {
      window.alert('Cannot add a PubPlan: missing T-A context. Please reload the page.');
      return;
    }

    // Avoid duplicate modals
    var existing = document.querySelector('[data-pp-add-backdrop]');
    if (existing) return;

    var nextNumber = parseNextIssueNumber();
    var html = renderModalHtml(context, nextNumber);
    document.body.insertAdjacentHTML('beforeend', html);

    var backdrop = document.querySelector('[data-pp-add-backdrop]');
    if (!backdrop) return;

    // ESC to close
    _modalEscHandler = function (e) {
      if (e.key === 'Escape') closeAddPubplanModal();
    };
    document.addEventListener('keydown', _modalEscHandler);

    // Click backdrop (but not modal body) to close
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeAddPubplanModal();
    });

    // Cancel buttons (× and text link)
    Array.prototype.forEach.call(
      backdrop.querySelectorAll('[data-pp-add-cancel]'),
      function (el) {
        el.addEventListener('click', function (e) {
          e.preventDefault();
          closeAddPubplanModal();
        });
      }
    );

    // Live preview update on number/abbr change
    var numberInput = backdrop.querySelector('[data-pp-add-number]');
    var abbrInput   = backdrop.querySelector('[data-pp-add-abbr]');
    var previewEl   = backdrop.querySelector('[data-pp-add-preview]');

    function updatePreview() {
      var abbr = '';
      if (context.taShort) {
        abbr = context.taShort;
      } else if (abbrInput) {
        abbr = (abbrInput.value || '').trim().toUpperCase();
      }
      var num = numberInput ? (numberInput.value || '').trim() : '';
      if (previewEl) {
        var lead = 'Plan name: ';   // v1.0.31
        var shown = num.toUpperCase();
        if (_addMode === 'slots' && /^\d+$/.test(shown)) shown += 'A';   // v1.0.36
        previewEl.textContent = (abbr && num) ? (lead + abbr + '-' + shown) : lead + '—';
      }
    }
    if (numberInput) {
      // v1.0.10: force-uppercase the alpha suffix as the operator types,
      // preserving caret position — same treatment the abbreviation
      // field has always had. Safe because the value is digit-led.
      numberInput.addEventListener('input', function () {
        var pos = numberInput.selectionStart;
        var up  = numberInput.value.toUpperCase();
        if (up !== numberInput.value) {
          numberInput.value = up;
          try { numberInput.setSelectionRange(pos, pos); } catch (e) {}
        }
        updatePreview();
      });
    }
    if (abbrInput) {
      abbrInput.addEventListener('input', function () {
        // Force uppercase as user types
        var pos = abbrInput.selectionStart;
        abbrInput.value = abbrInput.value.toUpperCase();
        try { abbrInput.setSelectionRange(pos, pos); } catch (e) {}
        updatePreview();
      });
    }

    // Submit button
    var submitBtn = backdrop.querySelector('[data-pp-add-submit]');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        handleAddPubplanSubmit(context, backdrop);
      });
    }

    // Focus the most relevant input
    setTimeout(function () {
      var firstInput = abbrInput || numberInput;
      if (firstInput) {
        firstInput.focus();
        if (firstInput === numberInput) firstInput.select();
      }
    }, 50);
  }

  function closeAddPubplanModal() {
    var backdrop = document.querySelector('[data-pp-add-backdrop]');
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    if (_modalEscHandler) {
      document.removeEventListener('keydown', _modalEscHandler);
      _modalEscHandler = null;
    }
  }

  // Validate inputs, fire the webhook, handle success/failure.
  //
  // v1.0.12: switched from POST + JSON body to GET + URLSearchParams.
  // Make's Custom Webhook parses query params automatically into
  // separate bundle items, eliminating the need to manually define
  // the data structure or deal with JSON pass-through quirks.
  function handleAddPubplanSubmit(context, backdrop) {
    var errEl     = backdrop.querySelector('[data-pp-add-error]');
    var submitBtn = backdrop.querySelector('[data-pp-add-submit]');
    var cancelLnk = backdrop.querySelector('.ppm-cancel-link');
    var numberInput  = backdrop.querySelector('[data-pp-add-number]');
    var abbrInput    = backdrop.querySelector('[data-pp-add-abbr]');
    var editionInput = backdrop.querySelector('[data-pp-add-edition]');
    var nameInput    = backdrop.querySelector('[data-pp-add-name]');
    var dateInput    = backdrop.querySelector('[data-pp-add-date]');

    function showError(msg) {
      if (!errEl) return;
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    function clearError() {
      if (!errEl) return;
      errEl.hidden = true;
      errEl.textContent = '';
    }
    clearError();

    // Abbreviation: prefer CMS-bound taShort, else manual entry.
    var abbreviation = context.taShort
      || ((abbrInput && abbrInput.value) || '').trim().toUpperCase();

    // v1.0.10 DUAL-WRITE SPLIT.
    //   issueLabel  — the full operator string, "118B". Text-safe.
    //   issueNumber — the leading numeric stem, "118". Number-field-safe.
    // Nothing is required (v1.0.7 decision stands) — blank submits.
    var issueLabel      = numberInput  ? (numberInput.value  || '').trim().toUpperCase() : '';
    var edition         = editionInput ? (editionInput.value || '').trim() : '';
    var name            = nameInput    ? (nameInput.value    || '').trim() : '';
    var publicationDate = dateInput    ? (dateInput.value    || '').trim() : '';

    if (_addMode === 'slots' && /^\d+$/.test(issueLabel)) issueLabel += 'A';   // v1.0.36
    var stemMatch   = issueLabel.match(/^(\d+)/);
    var issueNumber = stemMatch ? stemMatch[1] : '';

    // FORMAT guard, not a required-field guard. A blank issue value is
    // still allowed through. But a NON-BLANK value that doesn't lead
    // with a digit yields no stem, which would push an empty string at
    // Webflow's Number field and blow up the create. Catch it here with
    // a readable message instead of a 400 from Make.
    if (issueLabel && !stemMatch) {
      showError('Issue must start with a number (e.g. 118 or 118B). "' + issueLabel + '" has no numeric part.');
      if (numberInput) { numberInput.focus(); numberInput.select(); }
      return;
    }

    var issueName = abbreviation ? (abbreviation + '-' + issueLabel) : issueLabel;

    var addScen  = 'ix-content';                                         // v1.0.63: was Scenario 126
    if (!requireContent('create a PubPlan')) return;
    var body = {                                                          // v1.0.63: 126's names, as JSON
      taId:            context.taId,
      issueName:       issueName,
      issueNumber:     issueNumber === '' ? null : Number(issueNumber),
      issueLabel:      issueLabel,
      edition:         edition,
      publicationDate: publicationDate,
      editionLetter:   (issueLabel.match(/[A-Z]+$/) || ['A'])[0]
    };

    // Lock UI during the request
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating…';
    }
    if (cancelLnk) cancelLnk.style.pointerEvents = 'none';
    function unlock() {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Create →'; }
      if (cancelLnk) cancelLnk.style.pointerEvents = '';
    }

    // v1.0.10 TOAST-TRUTH. A 2xx is necessary but not sufficient —
    // we diff the echoed fieldData against what we sent, field by
    // field, before we are allowed to say "created".
    var expected = {
      'name':                 issueName,
      'issue-number':         issueNumber,
      'issue-number-display': issueLabel
    };

    blurWhile(contentPost('/nl-blocks/hydrate', body, 'Add PubPlan')            // v1.0.64: the save blur, the window kept sharp
      .then(function (payload) {
        var echoed = payload && payload.fieldData;

        // ix-content says no in its body (name taken, no Default Layout, Webflow refused). Nothing is kept.
        if (payload.ok === false) {
          showError('Nothing was created: ' + contentWhy(payload, 'ix-content refused'));
          unlock();
          return;
        }

        if (!echoed) {
          console.warn('[PubPlan Add] no fieldData echo in the ix-content reply — cannot verify the write.', payload);
          showUnverifiedAndReload(issueName);
          return;
        }

        var mismatches = [];
        Object.keys(expected).forEach(function (k) {
          var want = String(expected[k] == null ? '' : expected[k]).trim();
          var got  = String(echoed[k]  == null ? '' : echoed[k]).trim();
          // issue-number comes back from a Webflow Number field, so it
          // may arrive as 118 rather than "118" — String() both sides.
          if (want !== got) mismatches.push(k + ': sent "' + want + '", stored "' + got + '"');
        });

        if (mismatches.length) {
          console.error('[PubPlan Add] write verification FAILED', mismatches);
          showError('PubPlan was created but stored the wrong values — ' +
                    mismatches.join(' · ') + '. Check ' + addScen + ' before retrying.');
          unlock();
          return;
        }
        if (payload.fieldsSkipped && payload.fieldsSkipped.length) console.warn('[PubPlan Add] ix-content skipped fields the collections no longer have:', payload.fieldsSkipped);

        showSuccessAndReload(echoed.name || issueName);
      })
      .catch(function (err) {
        console.error('[PubPlan Add] ix-content failed:', err);
        showError('Failed to create PubPlan: ' + (err.message || 'unknown error') + '. Please try again.');
        unlock();
      }), backdrop);
  }

  // Universal return rule (v1.0.16). Delegates to ix-return when it's
  // present; falls back to a plain reload when it isn't, so this file
  // never hard-depends on the script tag being added first.
  function ixReload(delayMs) {
    if (window.IxReturn && typeof window.IxReturn.reload === 'function') {
      window.IxReturn.reload({ delay: delayMs || 0 });
      return;
    }
    console.warn('[Issues tab] ix-return-v1.0.0.js not loaded — reloading without tab return.');
    setTimeout(function () { window.location.reload(); }, delayMs || 0);
  }

  // Persistent toast → 1s delay → reload. Mirrors the Studio
  // studioReloadAfterCMSWrite pattern (TD-134 candidate for
  // shared-helper extraction).
  function showSuccessAndReload(issueName) {
    closeAddPubplanModal();
    var toast = document.createElement('div');
    toast.className = 'ppm-success-banner';
    toast.innerHTML = '<span class="ppm-success-icon">✓</span> ' +
      esc(issueName) + ' created — refreshing…';
    document.body.appendChild(toast);
    ixReload(1000);
  }

  // v1.0.10: the request succeeded but the response carried no
  // fieldData echo, so we cannot confirm WHAT was written. Say that
  // plainly rather than showing a green check we haven't earned.
  // Expected only until Scenario 103 blueprint v1.1 is imported.
  function showUnverifiedAndReload(issueName) {
    closeAddPubplanModal();
    var toast = document.createElement('div');
    toast.className = 'ppm-success-banner ppm-success-banner--unverified';
    toast.innerHTML = '<span class="ppm-success-icon">?</span> ' +
      esc(issueName) + ' submitted — could not verify the write. Refreshing…';
    document.body.appendChild(toast);
    ixReload(1400);
  }

  // v1.0.28 — a slots clone reports what it left behind and what needs
  // an OK. Green when nothing to act on (auto refresh); salmon when
  // something is, and then it waits for "Got it".
  function showCloneReport(issueName, p) {
    var acks    = Number(p && p.ackCount) || 0;
    var pend    = Number(p && p.pendingCount) || 0;                          // v1.0.51
    var carried = (p && Array.isArray(p.nlCarried)) ? p.nlCarried : [];       // v1.0.51
    var dropped = (p && Array.isArray(p.dropped)) ? p.dropped : [];
    var rowList = (p && Array.isArray(p.rows)) ? p.rows : (p && p.rows && Array.isArray(p.rows.results)) ? p.rows.results : [];   // v1.0.63: ix-content's rows
    var bad     = rowList.filter(function (r) { return !r || r.ok !== true; }).length;
    var made    = Number(p && p.blockCount) || 0;
    var filled = !!(p && p.fillFrom), fillErr = filled && p.error ? String(p.error) : '';                              // v1.0.65
    if (!acks && !pend && !carried.length && !dropped.length && !bad && !fillErr) { showSuccessAndReload(issueName); return; }
    var parts = [];
    parts.push(filled ? esc(issueName) + ' filled from ' + esc(p.fillFrom) + ' · ' + made + ' slot' + (made === 1 ? '' : 's')
                      : esc(issueName) + ' created · ' + (made - bad) + ' of ' + made + ' slots copied');
    if (bad) parts.push('<strong>' + bad + ' slot' + (bad === 1 ? '' : 's') + ' failed to copy</strong>');
    var NLNAMES = { subject: 'subject', preview: 'preview', closing: 'closing note', volume: 'send volume',
                    sectors: 'sectors', sendAt: 'send time', splash: 'splash' };          // v1.0.51
    var nlPend  = (p && Array.isArray(p.nlPending)) ? p.nlPending : null;    // v1.0.66: what the newsletter still asks, as the IPP rail counts it
    var nlCount = nlPend ? nlPend.length : carried.length;
    if (pend || nlCount) parts.push((pend + nlCount) + ' copied item' + ((pend + nlCount) === 1 ? '' : 's') + ' to keep or delete');
    else if (acks) parts.push(acks + ' ad' + (acks === 1 ? '' : 's') + ' to approve');
    var lines = dropped.map(function (d) {
      return esc(d.name || d.eventId) + (d.lastDate ? ' (ended ' + esc(d.lastDate) + ')' : '');
    });
    var toast = document.createElement('div');
    var calm = !bad && !fillErr && !dropped.length;   // v1.0.66: it worked; what is left is yours to confirm
    var nlShow = nlPend || carried, nlSeen = {};
    var nlWords = nlShow.map(function (k) { var w = /^spon:/.test(k) ? 'section sponsor' : (NLNAMES[k] || k); if (nlSeen[w]) return ''; nlSeen[w] = 1; return esc(w); }).filter(Boolean);   // HC-P-IT66-2
    toast.className = 'ppm-success-banner ' + (calm ? 'ppm-success-banner--todo' : 'ppm-success-banner--attn');
    toast.innerHTML = '<span class="ppm-success-icon">' + (calm ? '\u2713' : '!') + '</span>' +
      '<span class="ppm-report"><span>' + parts.join(' · ') + '</span>' +
      (nlWords.length ? '<span class="ppm-report-sub">Newsletter fields copied: ' + nlWords.join(', ') + '</span>' : '') +
      (lines.length ? '<span class="ppm-report-sub">' + lines.length + ' past event' +
        (lines.length === 1 ? '' : 's') + ' not carried over: ' + lines.join(', ') + '</span>' : '') +
      (fillErr ? '<span class="ppm-report-sub"><strong>' + esc(fillErr) + '</strong></span>' : '') +   // v1.0.65
      '</span><button type="button" class="ppm-report-ok">Open ' + esc(issueName) + '</button>';   // v1.0.53
    document.body.appendChild(toast);
    var slug = String((p && p.pubplanSlug) || '').trim() || String(issueName || '').trim().toLowerCase();   // v1.0.53
    toast.querySelector('.ppm-report-ok').addEventListener('click', function () {
      if (slug) window.location.href = resolveUrl(slug, PUBPLAN_PATH_PREFIX);
      else ixReload(0);
    });
  }

  // ── Click delegation for the +Add a PubPlan button ──
  // Delegated because renderHeader() rebuilds the button on every
  // render(), so a direct binding would go stale.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-pp-add-btn]');
    if (!btn) return;
    e.preventDefault();
    if (document.querySelector('[data-pp-add-backdrop]')) return;
    _addMode = 'slots';   // v1.0.62: Scenario 126 only
    openAddPubplanModal();
  });

  // ════════════════════════════════════════════════════════════
  // CLONE A PUBPLAN (NEW v1.0.11) — legacy path
  // ════════════════════════════════════════════════════════════

  // Suggest the next edition suffix from a source title.
  //   WLN-118A → 118B      (advance the letter)
  //   WLN-118  → 118A      (first sibling edition)
  //   WLN-118Z → 118AA     (rare, but don't produce garbage)
  // Returns the LABEL only (no abbreviation prefix).
  function suggestCloneLabel(sourceTitle) {
    var m = String(sourceTitle || '').match(/^(?:.+-)?(\d+)([A-Za-z]*)$/);
    if (!m) return '';
    var stem   = m[1];
    var suffix = (m[2] || '').toUpperCase();
    if (!suffix) return stem + 'A';
    if (suffix.slice(-1) === 'Z') return stem + suffix + 'A';
    var last = suffix.slice(-1);
    return stem + suffix.slice(0, -1) + String.fromCharCode(last.charCodeAt(0) + 1);
  }

  // Split a source title into its fixed stem and the suffix the
  // operator is actually choosing.
  //   "WLN-118"  -> { stem: "WLN-118", suffix: "A" }   (first sibling)
  //   "WLN-118A" -> { stem: "WLN-118", suffix: "B" }   (next letter)
  // Falls back to a free-text whole-label field if the title does not
  // parse, so an odd legacy name can still be cloned.
  function splitCloneTarget(sourceTitle) {
    var m = String(sourceTitle || '').match(/^(.*?)(\d+)([A-Za-z]*)$/);
    if (!m) return null;
    var stem = m[1] + m[2];                 // "WLN-118"
    var suffix = (m[3] || '').toUpperCase();
    var next;
    if (!suffix) {
      next = 'A';
    } else if (suffix.slice(-1) === 'Z') {
      next = suffix + 'A';
    } else {
      next = suffix.slice(0, -1) +
             String.fromCharCode(suffix.charCodeAt(suffix.length - 1) + 1);
    }
    return { stem: stem, suffix: next };
  }

  function renderCloneModalHtml(context, sourceName, suggested, todayIso) {
    var split = splitCloneTarget(sourceName);
    // Locked segment: everything the operator cannot change. Reuses
    // .ppm-prefix so it reads as one continuous identifier.
    var prefixRow = split
      ? '<span class="ppm-prefix">' + esc(split.stem) + '</span>'
      : (context.taShort
          ? '<span class="ppm-prefix">' + esc(context.taShort) + '-</span>'
          : '');
    var fieldValue = split ? split.suffix : suggested;
    var previewNow = split ? (split.stem + split.suffix)
                           : (context.taShort ? context.taShort + '-' + suggested : suggested);
    return '' +
      '<div class="ppm-backdrop" data-pp-clone-backdrop>' +
        '<div class="ppm-modal" role="dialog" aria-modal="true" aria-labelledby="ppc-title">' +
          '<div class="ppm-hdr">' +
            '<h3 id="ppc-title">Clone ' + esc(sourceName) + '</h3>' +
            '<button type="button" class="ppm-close" data-pp-clone-cancel aria-label="Close">&times;</button>' +
          '</div>' +
          '<div class="ppm-body">' +
            '<div class="ppm-error" data-pp-clone-error hidden></div>' +
            '<div class="ppm-clone-note">' +
              'Every section is <strong>copied</strong> from ' + esc(sourceName) + ' &mdash; ' +
              'articles, ads, real estate and events. Edit this edition freely; ' +
              esc(sourceName) + ' is not affected.' +
            '</div>' +
            '<div class="ppm-field">' +
              '<label class="ppm-label" for="ppc-number">New Edition</label>' +
              '<div class="ppm-issue-row">' + prefixRow +
                '<input type="text" id="ppc-number" class="ppm-input ppm-number-input" ' +
                  'data-pp-clone-number value="' + esc(fieldValue) + '" ' +
                  'inputmode="text" autocomplete="off" spellcheck="false" ' +
                  'maxlength="4" style="max-width:80px;">' +
              '</div>' +
              '<div class="ppm-preview" data-pp-clone-preview>Preview: ' +
                esc(previewNow) +
              '</div>' +
            '</div>' +
            '<div class="ppm-field">' +
              '<label class="ppm-label" for="ppc-date">Publication Date</label>' +
              '<input type="date" id="ppc-date" class="ppm-input" ' +
                'data-pp-clone-date value="' + todayIso + '" autocomplete="off">' +
            '</div>' +
          '</div>' +
          cloneModeRow() +
          '<div class="ppm-actions">' +
            '<a href="javascript:void(0)" class="ppm-cancel-link" data-pp-clone-cancel>Cancel</a>' +
            '<button type="button" class="ppm-create-btn" data-pp-clone-submit>Clone &rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  var _cloneEscHandler = null;

  function closeCloneModal() {
    _cloneSplit = null;
    var b = document.querySelector('[data-pp-clone-backdrop]');
    if (b && b.parentNode) b.parentNode.removeChild(b);
    if (_cloneEscHandler) {
      document.removeEventListener('keydown', _cloneEscHandler);
      _cloneEscHandler = null;
    }
  }

  // Split for the currently-open clone modal. Held at module scope so
  // the preview + submit handlers can recombine stem + suffix without
  // re-parsing the source title on every keystroke.
  var _cloneSplit = null;

  // v1.0.28 — which clone runs. v1.0.62: only 'slots' = Scenario 126
  // (NL-BLOCKS); the legacy 103-CLONE choice is gone, so no choice shows.
  function cloneDefaultMode() { return 'slots'; }
  function cloneModeRow() { return ''; }

  function openCloneModal(sourceId, sourceName) {
    // v1.0.21 — no source, no clone. Without this the modal opens,
    // the operator fills it in, and 103-CLONE dies at module 2 on a
    // missing item_id. Fail before the form, not after the submit.
    if (!sourceId) {
      console.error('[PubPlan Clone] card has no data-clone-pubplan-id — cannot clone.', sourceName);
      window.alert('Cannot clone ' + (sourceName || 'this issue') +
                   ': its PubPlan ID is not bound on the card. Reload the page; if it persists, the Designer binding for data-clone-pubplan-id is missing.');
      return;
    }

    var context = readTaContext();
    if (!context) {
      window.alert('Cannot clone: missing T-A context. Please reload the page.');
      return;
    }
    if (document.querySelector('[data-pp-clone-backdrop]')) return;

    var todayIso = (function () {
      var d = new Date();
      return d.getFullYear() + '-' +
             String(d.getMonth() + 1).padStart(2, '0') + '-' +
             String(d.getDate()).padStart(2, '0');
    })();

    _cloneSplit = splitCloneTarget(sourceName);
    document.body.insertAdjacentHTML('beforeend',
      renderCloneModalHtml(context, sourceName, suggestCloneLabel(sourceName), todayIso));

    var backdrop = document.querySelector('[data-pp-clone-backdrop]');
    if (!backdrop) return;

    _cloneEscHandler = function (e) { if (e.key === 'Escape') closeCloneModal(); };
    document.addEventListener('keydown', _cloneEscHandler);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeCloneModal();
    });
    Array.prototype.forEach.call(
      backdrop.querySelectorAll('[data-pp-clone-cancel]'),
      function (el) {
        el.addEventListener('click', function (e) { e.preventDefault(); closeCloneModal(); });
      }
    );

    var numberInput = backdrop.querySelector('[data-pp-clone-number]');
    var previewEl   = backdrop.querySelector('[data-pp-clone-preview]');
    if (numberInput) {
      numberInput.addEventListener('input', function () {
        var pos = numberInput.selectionStart;
        var up  = numberInput.value.toUpperCase();
        if (up !== numberInput.value) {
          numberInput.value = up;
          try { numberInput.setSelectionRange(pos, pos); } catch (e) {}
        }
        var v = numberInput.value.trim();
        if (previewEl) {
          // v1.0.17: the input holds only the suffix; the stem is the
          // locked segment to its left. Recombine for the preview so
          // what's shown matches what will actually be written.
          var full = _cloneSplit ? (_cloneSplit.stem + v)
                   : (context.taShort ? context.taShort + '-' + v : v);
          previewEl.textContent = v ? ('Preview: ' + full) : 'Preview: —';
        }
      });
    }

    var submitBtn = backdrop.querySelector('[data-pp-clone-submit]');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        handleCloneSubmit(context, backdrop, sourceId);
      });
    }

    setTimeout(function () {
      if (numberInput) { numberInput.focus(); numberInput.select(); }
    }, 50);
  }

  function handleCloneSubmit(context, backdrop, sourceId) {
    var errEl       = backdrop.querySelector('[data-pp-clone-error]');
    var submitBtn   = backdrop.querySelector('[data-pp-clone-submit]');
    var cancelLnk   = backdrop.querySelector('.ppm-cancel-link');
    var numberInput = backdrop.querySelector('[data-pp-clone-number]');
    var dateInput   = backdrop.querySelector('[data-pp-clone-date]');

    function showError(msg) {
      if (!errEl) return;
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }

    // v1.0.17: numberInput holds ONLY the edition suffix when the
    // source title parsed (the stem is locked beside it). Rebuild the
    // full label before anything downstream sees it — the webhook
    // contract is unchanged.
    var typed           = numberInput ? (numberInput.value || '').trim().toUpperCase() : '';
    var issueLabel      = _cloneSplit
                            ? (_cloneSplit.stem + typed).replace(/^.*?-/, '')
                            : typed;
    var publicationDate = dateInput   ? (dateInput.value   || '').trim() : '';
    var stemMatch       = issueLabel.match(/^(\d+)/);
    var issueNumber     = stemMatch ? stemMatch[1] : '';

    // Same dual-write format guard as the Add flow — the stem has to
    // exist because issue-number is a Webflow Number field. Unlike
    // Add, a clone MUST have a label: an unnamed clone is useless.
    if (!issueLabel) {
      showError('Give the new edition a letter (e.g. B).');
      if (numberInput) numberInput.focus();
      return;
    }
    if (!stemMatch) {
      showError('Edition must resolve to a number-led label (e.g. 118B). Got "' + issueLabel + '".');
      if (numberInput) { numberInput.focus(); numberInput.select(); }
      return;
    }
    if (!publicationDate) {
      showError('Publication date is required.');
      if (dateInput) dateInput.focus();
      return;
    }

    // v1.0.21 — belt and braces. openCloneModal already refuses to
    // open without an id; this catches the case where it is lost
    // between open and submit.
    if (!sourceId) {
      showError('Lost the source PubPlan ID. Close this and reload the page.');
      return;
    }

    // v1.0.63 — ix-content /nl-blocks/clone (was Scenario 126).
    if (!requireContent('clone')) return;
    var scenario = 'ix-content';

    var abbreviation = context.taShort || '';
    var issueName    = abbreviation ? (abbreviation + '-' + issueLabel) : issueLabel;

    var body = {
      sourcePubplanId: sourceId,
      taId:            context.taId,
      issueName:       issueName,
      issueNumber:     Number(issueNumber),   // stem → issue-number (Number)
      issueLabel:      issueLabel,            // full → issue-number-display (Text)
      publicationDate: publicationDate,
      editionLetter:   (issueLabel.match(/[A-Z]+$/) || ['A'])[0]
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Cloning…';
    }
    if (cancelLnk) cancelLnk.style.pointerEvents = 'none';
    function unlock() {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Clone →'; }
      if (cancelLnk) cancelLnk.style.pointerEvents = '';
    }

    // Toast-truth: 2xx is not enough. Diff the echo.
    var expected = {
      'name':                 issueName,
      'issue-number':         issueNumber,
      'issue-number-display': issueLabel
    };

    blurWhile(contentPost('/nl-blocks/clone', body, 'Clone')                    // v1.0.64: the save blur, the window kept sharp
      .then(function (payload) {
        var echoed = payload && payload.fieldData;

        if (payload.ok === false) {
          showError('Nothing was cloned: ' + contentWhy(payload, 'ix-content refused'));
          unlock();
          return;
        }
        if (!echoed) {
          console.warn('[PubPlan Clone] no fieldData echo — cannot verify the write.', payload);
          showUnverifiedAndReload(issueName);
          return;
        }

        var mismatches = [];
        Object.keys(expected).forEach(function (k) {
          var want = String(expected[k] == null ? '' : expected[k]).trim();
          var got  = String(echoed[k]  == null ? '' : echoed[k]).trim();
          if (want !== got) mismatches.push(k + ': sent "' + want + '", stored "' + got + '"');
        });

        if (mismatches.length) {
          console.error('[PubPlan Clone] write verification FAILED', mismatches);
          showError('Clone was created but stored the wrong values — ' +
                    mismatches.join(' · ') + '. Check ' + scenario + '.');
          unlock();
          return;
        }

        closeCloneModal();
        showCloneReport(echoed.name || issueName, payload);
      })
      .catch(function (err) {
        console.error('[PubPlan Clone] ix-content failed:', err);
        showError('Failed to clone: ' + (err.message || 'unknown error') + '. Please try again.');
        unlock();
      }), backdrop);
  }

  // ════════════════════════════════════════════════════════════
  // + EDITION (v1.0.34)
  // ════════════════════════════════════════════════════════════

  var ED_DAYS = 7;   // HC-P-S7-14

  function parseIssueTitle(t) {
    var m = String(t || '').match(/^(.*?)(\d+)([A-Za-z]*)$/);
    return m ? { stem: m[1] + m[2], letter: (m[3] || '').toUpperCase() || 'A' } : null;
  }
  function nextLetter(used) {
    for (var c = 65; c <= 90; c++) {
      var L = String.fromCharCode(c);
      if (used.indexOf(L) === -1) return L;
    }
    return '';
  }
  function isoOfIssue(iss) {   // v1.0.38
    if (!iss) return '';
    var raw = String(iss.isoDate || '').trim(), d = null;
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
    if (m) d = new Date(+m[1], +m[2] - 1, +m[3]);
    else if (raw && !isNaN(Date.parse(raw))) d = new Date(Date.parse(raw));
    else d = issueDate(iss);
    if (!d || d.getFullYear() < 2020) return '';
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  }
  function addDaysIso(iso, n) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return '';
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n)).toISOString().slice(0, 10);
  }
  function normZips(v) {
    var seen = {}, out = [];
    String(v || '').split(/[\s;,]+/).forEach(function (z) {
      z = z.trim();
      if (z && !seen[z]) { seen[z] = 1; out.push(z); }
    });
    return out;
  }
  function gatherNewsletterZips() {
    var map = {};
    Array.prototype.forEach.call(document.querySelectorAll('.newsletter-source [data-nl-id]'), function (el) {
      var id = (el.getAttribute('data-nl-id') || '').trim();
      if (!id || map[id]) return;
      var z = el.getAttribute('data-nl-zips');
      if (z != null && z.trim()) map[id] = z.trim();
    });
    return map;
  }
  // v1.0.64: the styles edStyles() injected live in issues-tab-v1.0.27.css (tokens only).

  var _edEsc = null;
  function closeEditionModal() {
    var b = document.querySelector('[data-ed-backdrop]');
    if (b && b.parentNode) b.parentNode.removeChild(b);
    if (_edEsc) { document.removeEventListener('keydown', _edEsc); _edEsc = null; }
  }

  function openEditionModal(src) {
    var context = readTaContext();
    if (!context) { window.alert('Cannot add an edition: missing T-A context. Please reload the page.'); return; }
    if (!src || !src.itemId) { window.alert('Cannot add an edition: this tile has no PubPlan ID.'); return; }
    var p = parseIssueTitle(src.title);
    if (!p) { window.alert('Cannot add an edition: "' + src.title + '" does not end in an issue number.'); return; }
    if (document.querySelector('[data-ed-backdrop]')) return;

    var all = (S.issues && S.issues.length) ? S.issues : gatherIssues();   // v1.0.66: the merged list
    var zipsByNl = gatherNewsletterZips();
    var used = all.map(function (i) { var q = parseIssueTitle(i.title); return q && q.stem === p.stem ? q.letter : null; })
                  .filter(Boolean);
    var lastIso = isoOfIssue(src);                                           // v1.0.54: a week after the latest edition
    all.forEach(function (i) { var q = parseIssueTitle(i.title); var d = q && q.stem === p.stem ? isoOfIssue(i) : ''; if (d && d > lastIso) lastIso = d; });
    var start = {
      letter: nextLetter(used),
      date: addDaysIso(lastIso, ED_DAYS),
      zips: normZips(zipsByNl[src.newsletterId] || '').join('; ')
    };
    var zipsBound = !!document.querySelector('.newsletter-source [data-nl-zips]');   // v1.0.38
    var zipNote = zipsByNl[src.newsletterId] ? '' :
      '<div class="ppm-hint">' + (zipsBound
        ? esc(src.title) + ' has no zip codes saved; type them in.'
        : 'Zip codes are not on this page (the newsletter list has no zip binding); type them in.') + '</div>';

    document.body.insertAdjacentHTML('beforeend',
      '<div class="ppm-backdrop" data-ed-backdrop>' +
        '<div class="ppm-modal" role="dialog" aria-modal="true" aria-labelledby="ped-title">' +
          '<div class="ppm-hdr"><h3 id="ped-title">Add an edition of ' + esc(p.stem) + '</h3>' +
            '<button type="button" class="ppm-close" data-ed-cancel aria-label="Close">&times;</button></div>' +
          '<div class="ppm-body">' +
            '<div class="ppm-error" data-ed-error hidden></div>' +
            '<div class="ppm-clone-note">Everything in ' + esc(src.title) + ' is copied: articles, ads, sponsors, ' +
              'events, listings, the words and the send setup. Each copied item waits for you to keep or delete it. ' +
              'Events that will have ended are left out.</div>' +
            '<div class="ppm-field"><label class="ppm-label" for="ped-letter">Edition</label>' +
              '<div class="ppm-issue-row"><span class="ppm-prefix">' + esc(p.stem) + '</span>' +
              '<input type="text" id="ped-letter" class="ppm-input" data-ed-letter maxlength="2" style="max-width:64px;" ' +
                'autocomplete="off" spellcheck="false" value="' + esc(start.letter) + '"></div></div>' +
            '<div class="ppm-field"><label class="ppm-label" for="ped-date">Publication Date</label>' +
              '<input type="date" id="ped-date" class="ppm-input" data-ed-date value="' + esc(start.date) + '"></div>' +
            '<div class="ppm-field"><label class="ppm-label" for="ped-zips">Zip codes</label>' +
              '<input type="text" id="ped-zips" class="ppm-input" data-ed-zips autocomplete="off" spellcheck="false" ' +
                'placeholder="07481; 07417" value="' + esc(start.zips) + '">' + zipNote + '</div>' +
          '</div>' +
          '<div class="ppm-actions">' +
            '<a href="javascript:void(0)" class="ppm-cancel-link" data-ed-cancel>Cancel</a>' +
            '<button type="button" class="ppm-create-btn" data-ed-submit>Add edition &rarr;</button>' +
          '</div>' +
        '</div>' +
      '</div>');

    var bd = document.querySelector('[data-ed-backdrop]');
    var f = { letter: bd.querySelector('[data-ed-letter]'), date: bd.querySelector('[data-ed-date]'),
              zips: bd.querySelector('[data-ed-zips]') };
    function mark() {
      f.letter.value = f.letter.value.toUpperCase();
      f.letter.classList.toggle('ix-dirty', f.letter.value.trim() !== start.letter);
      f.date.classList.toggle('ix-dirty', f.date.value !== start.date);
      f.zips.classList.toggle('ix-dirty', normZips(f.zips.value).join('; ') !== start.zips);
    }
    ['input', 'change'].forEach(function (ev) {
      Object.keys(f).forEach(function (k) { f[k].addEventListener(ev, mark); });
    });
    _edEsc = function (e) { if (e.key === 'Escape') closeEditionModal(); };
    document.addEventListener('keydown', _edEsc);
    bd.addEventListener('click', function (e) { if (e.target === bd) closeEditionModal(); });
    Array.prototype.forEach.call(bd.querySelectorAll('[data-ed-cancel]'), function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); closeEditionModal(); });
    });
    bd.querySelector('[data-ed-submit]').addEventListener('click', function () {
      submitEdition(context, bd, src, p, all, zipsByNl, f);
    });
    setTimeout(function () { f.date.focus(); }, 50);
  }

  function submitEdition(context, bd, src, p, all, zipsByNl, f) {
    var errEl = bd.querySelector('[data-ed-error]');
    var btn = bd.querySelector('[data-ed-submit]');
    var cancel = bd.querySelector('.ppm-cancel-link');
    function err(msg, el) { errEl.textContent = msg; errEl.hidden = false; if (el) el.focus(); }
    errEl.hidden = true;

    var letter = f.letter.value.trim().toUpperCase();
    var date = f.date.value;
    var zips = normZips(f.zips.value);
    if (!/^[A-Z]{1,2}$/.test(letter)) return err('Give the edition a letter (e.g. B).', f.letter);
    if (!date) return err('Publication date is required.', f.date);

    var siblings = all.filter(function (i) { var q = parseIssueTitle(i.title); return q && q.stem === p.stem; });
    var taken = siblings.filter(function (i) { return parseIssueTitle(i.title).letter === letter; })[0];
    if (taken) return err(taken.title + ' already exists. Pick another letter.', f.letter);

    var clash = [];
    siblings.forEach(function (i) {
      if (isoOfIssue(i) !== date) return;
      var theirs = normZips(zipsByNl[i.newsletterId] || '');
      zips.forEach(function (z) { if (theirs.indexOf(z) !== -1) clash.push(z + ' (' + i.title + ')'); });
    });
    if (clash.length) return err('Already sent on ' + date + ': ' + clash.join(', ') +
      '. A zip can repeat on another day, never twice on the same day.', f.zips);

    if (!requireContent('add an edition')) return;                     // v1.0.63: ix-content, not 126
    var stemNum = p.stem.match(/(\d+)$/)[1];
    var issueLabel = stemNum + letter;
    var issueName = p.stem + letter;
    var body = {
      sourcePubplanId: src.itemId,
      taId:            context.taId,
      issueName:       issueName,
      issueNumber:     Number(stemNum),
      issueLabel:      issueLabel,
      publicationDate: date,
      edition:         '1',
      editionLetter:   letter,
      sendZipCodes:    zips.join(';')
    };
    var expected = { 'name': issueName, 'issue-number': stemNum, 'issue-number-display': issueLabel };

    btn.disabled = true; btn.textContent = 'Adding…';
    if (cancel) cancel.style.pointerEvents = 'none';
    function reset() { btn.disabled = false; btn.textContent = 'Add edition →'; if (cancel) cancel.style.pointerEvents = ''; }

    blurWhile(contentPost('/nl-blocks/clone', body, 'Add edition')              // v1.0.64: the save blur, the window kept sharp
      .then(function (payload) {
        if (payload.ok === false) {   // v1.0.38
          var why = contentWhy(payload, 'Nothing was created: ix-content refused.');
          if (!/^nothing was/i.test(why)) why = 'Nothing was created: ' + why;
          err(why); reset(); return;
        }
        var echoed = payload && payload.fieldData;
        if (!echoed) { closeEditionModal(); showUnverifiedAndReload(issueName); return; }
        var bad = [];
        Object.keys(expected).forEach(function (k) {
          var want = String(expected[k]).trim(), got = String(echoed[k] == null ? '' : echoed[k]).trim();
          if (want !== got) bad.push(k + ': sent "' + want + '", stored "' + got + '"');
        });
        if (bad.length) { err('Created but stored the wrong values — ' + bad.join(' · ') + '. Check ix-content.'); reset(); return; }
        closeEditionModal();
        showCloneReport(echoed.name || issueName, payload);
      })
      .catch(function (e) { err('Failed to add the edition: ' + (e.message || 'unknown error') + '. Please try again.'); reset(); }), bd);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.it-edition-btn,[data-it-edition]');   // v1.0.49: the menu item too
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();   // the tile opens the plan; this button must not
    if (S.menu) { S.menu = ''; renderZones(); }                         // v1.0.49
    openEditionModal(findByKey(btn.getAttribute('data-ed-key') || ''));
  }, true);

  // Delegated — cards are rebuilt on every render().
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.it-clone-btn');
    if (!btn || btn.classList.contains('it-edition-btn')) return;
    e.preventDefault();
    e.stopPropagation();   // card is an <a>; don't navigate
    openCloneModal(
      btn.getAttribute('data-clone-pubplan-id') || '',
      btn.getAttribute('data-clone-issue-name') || 'this issue'
    );
  });


  // ═══════════════════════════════════════════════════════════════
  // v1.0.65 — FILL FROM A (Month Plan S2, ruled 11 Dec). A shell edition (made at print import, or by Make on the Month
  // Plan) is filled once from its first edition. The window first asks ix-content for a dry run, then shows what stays,
  // what is copied and what is left empty, with the zip codes. Fill writes it (POST /nl-blocks/fill).
  // ═══════════════════════════════════════════════════════════════
  var _fillEsc = null;
  function closeFillModal() {
    var b = document.querySelector('[data-fill-backdrop]');
    if (b && b.parentNode) b.parentNode.removeChild(b);
    if (_fillEsc) { document.removeEventListener('keydown', _fillEsc); _fillEsc = null; }
  }
  function fillRows(list) {
    return list.map(function (r) {
      return '<div class="it-fill-row"><span class="it-fill-k">' + esc(r[0]) + '</span>' + (r[1] ? '<span class="it-fill-v">' + esc(r[1]) + '</span>' : '') + '</div>';
    }).join('');
  }
  function fillCards(p, src, dst) {
    var rep = p.report || {}, kept = rep.kept || {}, cop = rep.copied || {}, emp = rep.emptied || [];
    var keep = [];
    (kept.banners || []).forEach(function (b) { keep.push(['Banner · ' + (b.name || 'an ad'), b.extra ? 'added after the last slot' : 'kept in place']); });
    (kept.articles || []).forEach(function (a) { keep.push(['Article · ' + (a.name || 'an article'), a.extra ? 'added after the last slot' : 'kept in place']); });
    (kept.sponsors || []).forEach(function (s) { keep.push(['Sponsor · ' + (s.sponsor || 'a sponsor'), s.section || '']); });
    if (kept.splash) keep.push(['Splash · ' + kept.splash, 'not asked again']);
    keep.push(['Its newsletter', 'same item']);
    var copy = [[src + '’s layout', 'slot order']];   // v1.0.66: was cut off
    var nlp = Array.isArray(p.nlPending) ? p.nlPending : [];   // v1.0.66
    if (cop.articles) copy.push([cop.articles + ' article' + (cop.articles === 1 ? '' : 's'), '']);
    if (cop.houseAds) copy.push([cop.houseAds + ' house ad' + (cop.houseAds === 1 ? '' : 's'), '']);
    if (cop.events || rep.droppedEvents) copy.push(['Events ' + (cop.events || 0), rep.droppedEvents ? rep.droppedEvents + ' ended, left out' : '']);
    if (cop.listings) copy.push(['Listings ' + cop.listings, '']);
    if (cop.find) copy.push(['The Find ' + cop.find, '']);
    if (cop.greeting) copy.push(['Greeting', '']);
    if ((cop.words || []).length) copy.push(['Words: ' + cop.words.join(', '), '']);
    if (cop.splash || nlp.indexOf('splash') !== -1) copy.push(['Splash', 'confirm, always']);
    if (cop.sendAt) copy.push(['Send time', 'same time of day']);
    if (cop.sectionsToConfirm) copy.push([cop.sectionsToConfirm + ' section sponsor' + (cop.sectionsToConfirm === 1 ? '' : 's') + ' to confirm', '']);
    var empty = emp.map(function (e) { return ['Slot ' + e.position + (e.had ? ' · ' + e.had : ''), 'not copied']; });
    return '<div class="it-fill-cards">' +
      '<div class="it-fill-card it-fill-card--keep"><div class="it-fill-h">Stays, untouched</div>' +
        '<div class="it-fill-sub">Already in ' + esc(dst) + '. Not pink, not asked again.</div>' + fillRows(keep) + '</div>' +
      '<div class="it-fill-card it-fill-card--copy"><div class="it-fill-h">Copied · keep or delete each</div>' +
        '<div class="it-fill-sub">From ' + esc(src) + '. Pink in the IPP, with Keep all.</div>' + fillRows(copy) + '</div>' +
      '<div class="it-fill-card it-fill-card--empty"><div class="it-fill-h">Left empty for you</div>' +
        '<div class="it-fill-sub">' + esc(src) + '’s other paid banners. Ads here come from the Month Plan.</div>' +
        (empty.length ? fillRows(empty) : '<div class="it-fill-none">No banner slot is left empty.</div>') +
        (empty.length ? '<div class="it-fill-foot">Fill these on the IPP Revenue tab. Compile will not pass while a slot is empty.</div>' : '') + '</div>' +
    '</div>';
  }
  function openFillModal(iss) {
    var context = readTaContext();
    if (!context) { window.alert('Cannot fill: missing T-A context. Please reload the page.'); return; }
    var fl = iss && iss.itemId && S.fill ? S.fill[iss.itemId] : null;
    if (!fl || !fl.ok || !fl.fromId) { window.alert('This edition cannot be filled now' + (fl && fl.why ? ': ' + fl.why : '') + '.'); return; }
    if (!requireContent('fill an edition')) return;
    if (document.querySelector('[data-fill-backdrop]')) return;
    var src = (S.issues || []).filter(function (o) { return o.itemId === fl.fromId; })[0] || null;
    var srcName = fl.from || (src && src.title) || 'the first edition';
    document.body.insertAdjacentHTML('beforeend',
      '<div class="ppm-backdrop" data-fill-backdrop>' +
        '<div class="ppm-modal it-fill-modal" role="dialog" aria-modal="true" aria-labelledby="pfill-title">' +
          '<div class="ppm-hdr"><h3 id="pfill-title">Fill ' + esc(iss.title) + ' from ' + esc(srcName) + '</h3>' +
            '<button type="button" class="ppm-close" data-fill-cancel aria-label="Close">&times;</button></div>' +
          '<div class="ppm-body">' +
            '<div class="ppm-error" data-fill-error hidden></div>' +
            '<div data-fill-cards><div class="it-fill-wait"><span class="it-fill-spin" aria-hidden="true"></span>Working out what the fill does…</div></div>' +
            '<div class="ppm-hint it-fill-zipnote">The zips are the title\u2019s, set once (TITLES-ADMIN send-zip-codes, shown on Send Setup).</div>' +   // v1.0.66: no zip box
          '</div>' +
          '<div class="ppm-actions">' +
            '<a href="javascript:void(0)" class="ppm-cancel-link" data-fill-cancel>Cancel</a>' +
            '<button type="button" class="ppm-create-btn" data-fill-submit disabled>Fill ' + esc(iss.title) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>');
    var bd = document.querySelector('[data-fill-backdrop]');
    var errEl = bd.querySelector('[data-fill-error]'), btn = bd.querySelector('[data-fill-submit]');
    function err(msg) { errEl.textContent = msg; errEl.hidden = false; }
    _fillEsc = function (e) { if (e.key === 'Escape') closeFillModal(); };
    document.addEventListener('keydown', _fillEsc);
    bd.addEventListener('click', function (e) { if (e.target === bd) closeFillModal(); });
    Array.prototype.forEach.call(bd.querySelectorAll('[data-fill-cancel]'), function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); closeFillModal(); });
    });
    var base = { taId: context.taId, sourcePubplanId: fl.fromId, targetPubplanId: iss.itemId };
    contentPost('/nl-blocks/fill', Object.assign({ dryRun: true }, base), 'Fill · check', true).then(function (p) {
      if (!document.body.contains(bd)) return;
      if (p.ok !== true) { bd.querySelector('[data-fill-cards]').innerHTML = ''; err(contentWhy(p, 'ix-content could not work out the fill.')); return; }
      bd.querySelector('[data-fill-cards]').innerHTML = fillCards(p, srcName, iss.title);
      btn.disabled = false;
    }).catch(function (e) { bd.querySelector('[data-fill-cards]').innerHTML = ''; err('The fill could not be worked out: ' + ((e && e.message) || e) + '. Nothing was changed.'); });

    btn.addEventListener('click', function () {
      errEl.hidden = true;
      var cancel = bd.querySelector('.ppm-cancel-link');
      btn.disabled = true; btn.textContent = 'Filling…';
      if (cancel) cancel.style.pointerEvents = 'none';
      blurWhile(contentPost('/nl-blocks/fill', base, 'Fill ' + iss.title)
        .then(function (r) {
          if (r.ok !== true && r._status !== 207) {
            err(contentWhy(r, 'Nothing was filled.'));
            btn.disabled = false; btn.textContent = 'Fill ' + iss.title; if (cancel) cancel.style.pointerEvents = '';
            return;
          }
          closeFillModal();
          showCloneReport(r.name || iss.title, Object.assign({ fillFrom: srcName }, r));
        })
        .catch(function (e) {
          err('The fill did not answer: ' + ((e && e.message) || e) + '. Reload Pub Plans to see what ' + iss.title + ' holds before trying again.');
          btn.disabled = false; btn.textContent = 'Fill ' + iss.title; if (cancel) cancel.style.pointerEvents = '';
        }), bd);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-it-fill]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.disabled) return;
    if (S.menu) { S.menu = ''; renderZones(); }
    openFillModal(findByKey(b.getAttribute('data-it-fill') || ''));
  }, true);

  // ════════════════════════════════════════════════════════════
  // SET AS NEXT (v1.0.23 — replaces Promote to Next)
  // ════════════════════════════════════════════════════════════
  //
  // Fires Scenario 107 v2. Payload: title-admin-id, title,
  // newsletter (NEWSLETTER item ID), pubplan (PUBLICATION PLAN item
  // ID). 107 checks that the newsletter's own publication-plan link
  // equals `pubplan` before writing anything, then writes:
  //   NEWSLETTERS.publishing-status        → Publish Next as Current
  //   PUBLICATION PLAN.planning-status     → Next
  // and answers with a JSON echo of both, plus the PubPlan ID.
  //
  // IxToast goes green only when all three come back matching.
  // v1.0.39: 107 v4 also moves every other Next plan of this title
  // back to In Progress, and answers titleNextIds, which must equal
  // this plan's id alone. One Next per title (ruled 11 Oct).

  function setAsNext(iss, mode) {
    mode = mode === 'live' ? 'live' : 'next';   // v1.0.60: 107 v7 does one or the other
    var live = mode === 'live';
    var k = keyOf(iss);

    if (!iss.newsletterId || !iss.itemId) {
      console.error('[Set as Next] tile is missing newsletterId or itemId — should not be reachable.', iss.title);
      return;
    }

    var context = readTaContext();
    if (!context) {
      window.alert('Cannot set as next: missing T-A context. Please reload the page.');
      return;
    }

    // Hard dependency: without IxToast there is no honest result.
    if (!window.IxToast || typeof window.IxToast.submit !== 'function') {
      console.error('[Set as Next] ix-success-toast-v1.0.0.js is not loaded. Add it to the T-A page body, above issues-tab.');
      window.alert('Cannot set as next: a required script is missing. Please reload; if it persists, tell Jeff ix-success-toast is not loading.');
      return;
    }

    var url = requireMakeUrl('makePromoteNext', live ? 'set to go live' : 'set as next');
    if (!url) return;
    var pnId = optId('nlPublishingStatus', 'publishNextAsCurrent');           // v1.0.60
    if (live && !pnId) {
      console.error('[Set to go live] TA_CONFIG is missing optionIds.nlPublishingStatus.publishNextAsCurrent');
      window.alert('Cannot set to go live: TA_CONFIG is missing optionIds.nlPublishingStatus.publishNextAsCurrent. Tell Jeff.');
      return;
    }
    if (live && releasedOf(iss) !== true) {                                   // v1.0.60: the button is disabled; never reachable
      console.error('[Set to go live] ' + iss.title + ' is not released.');
      return;
    }

    // No ID to compare, no honest toast. Refuse; never guess.
    var ppNextId = optId('planningStatus', 'next');
    if (!ppNextId) {
      console.error('[Set as Next] TA_CONFIG is missing optionIds.planningStatus.next');
      window.alert('Cannot set as next: TA_CONFIG is missing optionIds.planningStatus.next. Tell Jeff.');
      return;
    }

    // Captured before the call: the tiles 107 is about to move back.
    var others = live ? [] : otherNext(iss);                                  // v1.0.60: live moves no plan
    var movedNote = others.length
      ? ' ' + joinTitles(others) + ' moved' + ' back to In Planning.'
      : '';

    S.ui[k] = 'busy';
    renderZones();
    var btn = document.querySelector('[data-it-busy="' + cssEsc(k) + '"]');
    var card = document.querySelector('#it-overview-root [data-it-key="' + cssEsc(k) + '"]');   // v1.0.64: kept sharp

    blurWhile(IxToast.submit({
      url:    url,
      method: 'GET',
      button: btn,
      busyLabel: 'Setting…',
      key:       'issues-tab:' + (live ? 'go-live:' : 'set-next:') + iss.itemId,

      body: {
        'title-admin-id': context.taId,
        'title':          context.taShort || context.titleSlug || '',
        'newsletter':     iss.newsletterId,
        'pubplan':        iss.itemId,
        'mode':           mode                                                    // v1.0.60: 107 v7
      },

      // The contract (v1.0.37). 107 writes only the PubPlan's Next;
      // we require it back, plus the PubPlan it actually wrote to.
      // v1.0.39: titleNextIds proves this plan is the title's only Next.
      sent: live ? { 'nlStatus': pnId, 'newsletterId': iss.newsletterId } : (function () {   // v1.0.60
        var c = {
          'planning-status':   ppNextId,
          'pubplanId':         iss.itemId,
          'titleNextIds':      iss.itemId
        };
        return c;                                                               // v1.0.60: next mode leaves the newsletter alone
      })(),

      success:    live ? iss.title + ' is set to go live.' : iss.title + ' is the next newsletter.' + movedNote,
      failure:    (live ? 'Set to go live' : 'Set as Next') + ' failed for ' + iss.title + '.',
      unverified: 'Sent, but ' + iss.title + ' is not confirmed as ' + (live ? 'set to go live.' : 'next.'),

      onVerified: function (r) {
        // Proven by the echo. Move the tile in place: no reload,
        // no lost scroll, no lost tab.
        var resetIds = {};                                                      // v1.0.60: newsletters 107 set back to Draft
        String((r && r.echo && r.echo.resetNlIds) || '').replace(/[0-9a-f]{24}/g, function (id) { resetIds[id] = true; return id; });
        if (live) {
          var pnL = optLabel('nlPublishingStatus', 'publishNextAsCurrent');
          S.nl[iss.newsletterId] = pnL || pnId;
          if (S.pub && S.pub[iss.itemId]) { S.pub[iss.itemId].status = 'publishNextAsCurrent'; if (pnL) S.pub[iss.itemId].statusLabel = pnL; }
          (S.issues || []).forEach(function (o) {
            if (o === iss || !o.newsletterId || !resetIds[o.newsletterId]) return;
            S.nl[o.newsletterId] = '';
            if (o.itemId && S.pub && S.pub[o.itemId]) { S.pub[o.itemId].status = 'draft'; S.pub[o.itemId].statusLabel = 'Draft'; }   // HC-P-IT56-1
          });
          delete S.ui[k];
          renderZones();
          return;
        }
        var lab = optLabel('planningStatus', 'next');
        iss.status = lab || ppNextId;
        iss.echoNext = true;
        // v1.0.60: next mode leaves this plan's newsletter as it is
        // v1.0.39 — titleNextIds named only this plan, so every
        // other Next tile is proven back in In Progress.
        var back = optLabel('planningStatus', 'inProgress') || optId('planningStatus', 'inProgress');
        // v1.0.40 — newsletters 107 v5 proved it set to Draft.
        var reset = {};
        String((r && r.echo && r.echo.resetNlIds) || '').replace(/[0-9a-f]{24}/g, function (id) { reset[id] = true; return id; });
        others.forEach(function (o) {
          o.status = back;
          o.echoNext = false;
          delete S.ui[keyOf(o)];
          if (o.newsletterId && reset[o.newsletterId]) {
            S.nl[o.newsletterId] = '';
            if (o.itemId && S.pub && S.pub[o.itemId]) { S.pub[o.itemId].status = 'draft'; S.pub[o.itemId].statusLabel = 'Draft'; }   // v1.0.56: 107 set it to Draft (HC-P-IT56-1)
          }
        });
        delete S.ui[k];
        S.arrive = k;
        renderZones();
      },
      onFailed: function (r) {
        // Amber keeps a note on the tile; red just returns it to
        // ready. The tile is never repainted as Next on either.
        if (r && r.status === 'unverified') S.ui[k] = 'unverified';
        else delete S.ui[k];
        renderZones();
      }
    }), card);                                                                  // v1.0.64: the save blur
    if (card) card.classList.add('ix-save-sharp');
  }

  // Attribute-selector-safe key (keys are hex IDs or TITLE-WEEK).
  function cssEsc(s) {
    return (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&');
  }

  function closeAllConfirms() {
    Object.keys(S.ui).forEach(function (k) { if (S.ui[k] === 'confirm') delete S.ui[k]; });   // v1.0.50: refresh states gone
  }

  // Delegated — tiles are rebuilt on every renderZones().
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-it-set],[data-it-confirm],[data-it-cancel],[data-it-golive],[data-it-menu]');   // v1.0.60 golive; v1.0.46 menu; v1.0.64 archive and future toggles gone
    if (!t) {
      if (S.menu && !e.target.closest('.it-menu')) { S.menu = ''; renderZones(); }   // v1.0.46: click outside closes the menu
      return;
    }
    if (t.hasAttribute('data-it-menu')) {                              // v1.0.46
      e.preventDefault(); e.stopPropagation();
      var mk = t.getAttribute('data-it-menu');
      S.menu = S.menu === mk ? '' : mk;
      renderZones();
      return;
    }
    if (S.menu) S.menu = '';                                           // v1.0.46: any other action closes it
    e.preventDefault();
    e.stopPropagation();

    var k = t.getAttribute('data-it-set') || t.getAttribute('data-it-confirm') ||
            t.getAttribute('data-it-cancel') || t.getAttribute('data-it-golive') || '';
    var iss = findByKey(k);
    if (!iss) return;

    if (t.hasAttribute('data-it-set')) {
      closeAllConfirms();          // one open question at a time
      S.ui[k] = 'confirm';
      renderZones();
    } else if (t.hasAttribute('data-it-cancel')) {
      delete S.ui[k];                      // back exactly as it was
      renderZones();
    } else if (t.hasAttribute('data-it-confirm')) {
      setAsNext(iss, 'next');
    } else if (t.hasAttribute('data-it-golive')) {
      if (t.disabled) return;
      setAsNext(iss, 'live');                                            // v1.0.60
    }
  });

  // Escape cancels an open question.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (document.querySelector('[data-pp-add-backdrop],[data-pp-clone-backdrop],[data-dp-backdrop],[data-ed-backdrop]')) return; // modals own Escape (v1.0.63: delete, edition)
    if (S.menu) { S.menu = ''; renderZones(); return; }                 // v1.0.46
    var had = Object.keys(S.ui).some(function (k) { return S.ui[k] === 'confirm'; });   // v1.0.50
    if (!had) return;
    closeAllConfirms();
    renderZones();
  });

  // ════════════════════════════════════════════════════════════
  // DELETE PLAN (v1.0.63) — ix-content POST /nl-blocks/delete-plan. The window first asks what would go (dry run).
  // ════════════════════════════════════════════════════════════
  var _dpEsc = null;
  function closeDeleteModal() {
    var b = document.querySelector('[data-dp-backdrop]');
    if (b && b.parentNode) b.parentNode.removeChild(b);
    if (_dpEsc) { document.removeEventListener('keydown', _dpEsc); _dpEsc = null; }
  }
  function openDeleteModal(iss) {
    var context = readTaContext();
    if (!context) { window.alert('Cannot delete: missing T-A context. Please reload the page.'); return; }
    if (!iss || !iss.itemId) { window.alert('Cannot delete: this tile has no PubPlan ID.'); return; }
    if (!requireContent('delete a plan')) return;
    if (document.querySelector('[data-dp-backdrop]')) return;
    document.body.insertAdjacentHTML('beforeend',
      '<div class="ppm-backdrop" data-dp-backdrop>' +
        '<div class="ppm-modal" role="dialog" aria-modal="true" aria-labelledby="pdp-title">' +
          '<div class="ppm-hdr"><h3 id="pdp-title">Delete ' + esc(iss.title) + '</h3>' +
            '<button type="button" class="ppm-close" data-dp-cancel aria-label="Close">&times;</button></div>' +
          '<div class="ppm-body">' +
            '<div class="ppm-error" data-dp-error hidden></div>' +
            '<div class="ppm-clone-note" data-dp-what>Checking what this would delete…</div>' +
          '</div>' +
          '<div class="ppm-actions">' +
            '<a href="javascript:void(0)" class="ppm-cancel-link" data-dp-cancel>Cancel</a>' +
            '<button type="button" class="ix-btn ix-btn--danger" data-dp-go disabled>Delete plan</button>' +
          '</div>' +
        '</div>' +
      '</div>');
    var bd = document.querySelector('[data-dp-backdrop]');
    var errEl = bd.querySelector('[data-dp-error]'), whatEl = bd.querySelector('[data-dp-what]'), go = bd.querySelector('[data-dp-go]');
    var busy = false;
    function err(msg) { errEl.textContent = msg; errEl.hidden = false; }
    function close() { if (!busy) closeDeleteModal(); }
    _dpEsc = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', _dpEsc);
    bd.addEventListener('click', function (e) { if (e.target === bd) close(); });
    Array.prototype.forEach.call(bd.querySelectorAll('[data-dp-cancel]'), function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); close(); });
    });
    var ask = { taId: context.taId, pubplanId: iss.itemId };
    contentPost('/nl-blocks/delete-plan', { taId: ask.taId, pubplanId: ask.pubplanId, dryRun: true }, '', true)
      .then(function (p) {
        if (p.ok === false) { whatEl.hidden = true; err('This plan cannot be deleted: ' + contentWhy(p)); return; }
        var nls = (p.newsletters || []).map(function (n) { return '<strong>' + esc(n.name || n.id) + '</strong>'; });
        var n = Number(p.blocks) || 0, pi = Number(p.printItems) || 0;
        whatEl.innerHTML = 'This deletes:' +
          '<ul style="margin:6px 0 8px 18px;padding:0;">' +
            '<li>the PUBLICATION PLAN <strong>' + esc((p.plan && p.plan.name) || iss.title) + '</strong></li>' +
            '<li>' + (nls.length ? 'its NEWSLETTER ' + nls.join(', ') : 'no NEWSLETTER (none is linked to this plan)') + '</li>' +
            '<li>its ' + n + ' block' + (n === 1 ? '' : 's') + '</li>' +
            (pi ? '<li>and takes the plan off ' + pi + ' print item' + (pi === 1 ? '' : 's') + ' in the Allocator (the print items stay)</li>' : '') +
          '</ul>' +
          'It cannot be undone here. The change log keeps every block as it was.';
        if (p.refused) { err('This plan cannot be deleted: ' + String(p.refused)); return; }
        go.disabled = false;
        go.focus();
      })
      .catch(function (e) { whatEl.hidden = true; err('Could not check this plan: ' + (e.message || 'unknown error') + '.'); });
    go.addEventListener('click', function () {
      if (go.disabled) return;
      busy = true; go.disabled = true; go.textContent = 'Deleting…';
      errEl.hidden = true;
      blurWhile(contentPost('/nl-blocks/delete-plan', ask, 'Delete plan')       // v1.0.64: the save blur, the window kept sharp
        .then(function (p) {
          if (p.ok === false) {
            busy = false; go.textContent = 'Delete plan'; go.disabled = false;
            err((p._status === 207 ? '' : 'Nothing more was deleted: ') + contentWhy(p));
            return;
          }
          closeDeleteModal();
          var notes = (p.done && p.done.notes) || [];
          var name = (p.plan && p.plan.name) || iss.title;
          var toast = document.createElement('div');
          if (!notes.length) {
            toast.className = 'ppm-success-banner';
            toast.innerHTML = '<span class="ppm-success-icon">✓</span> ' + esc(name) + ' deleted — refreshing…';
            document.body.appendChild(toast);
            ixReload(1000);
            return;
          }
          toast.className = 'ppm-success-banner ppm-success-banner--attn';
          toast.innerHTML = '<span class="ppm-success-icon">!</span><span class="ppm-report"><span>' + esc(name) + ' deleted.</span>' +
            notes.map(function (t) { return '<span class="ppm-report-sub">' + esc(t) + '</span>'; }).join('') +
            '</span><button type="button" class="ppm-report-ok">Got it</button>';
          document.body.appendChild(toast);
          toast.querySelector('.ppm-report-ok').addEventListener('click', function () { ixReload(0); });
        })
        .catch(function (e) {
          busy = false; go.textContent = 'Delete plan'; go.disabled = false;
          err('Delete plan failed: ' + (e.message || 'unknown error') + '. Reload the page to see what is left, then try again.');
        }), bd);
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-it-delplan]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();   // the tile opens the plan; this item must not
    if (S.menu) { S.menu = ''; renderZones(); }
    openDeleteModal(findByKey(btn.getAttribute('data-it-delplan') || ''));
  }, true);

  // ── Whole-tile click (v1.0.26) ──
  // Anywhere on a tile or Next band opens it, except its own
  // controls. Delegated, because tiles are rebuilt on every render.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0) return;
    var tile = e.target.closest('#it-overview-root .it-tile, #it-overview-root .it-next, #it-archive-root tr[data-ixtb-row]');   // v1.0.64: an Archive row
    if (!tile) return;
    if (e.target.closest('a, button, input, textarea, select, label, .it-confirm, .it-next-acts')) return;   // v1.0.60: a disabled button never opens the plan
    var sel = window.getSelection && window.getSelection();
    if (sel && String(sel).length) return;          // finishing a text selection

    var iss = findByKey(tile.getAttribute('data-it-key') || tile.getAttribute('data-ixtb-row') || '');
    if (!iss) return;
    var zone = tile.classList.contains('it-next') ? 'next'
             : (tile.classList.contains('it-tile--archive') || tile.hasAttribute('data-ixtb-row')) ? 'archive' : 'active';
    var l = linkFor(iss, zone);
    if (!l.url) return;

    if (l.newTab || e.metaKey || e.ctrlKey) {
      window.open(l.url, '_blank', 'noopener');
    } else {
      window.location.href = l.url;
    }
  });

  // ── Init ──
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }

})();
