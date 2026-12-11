/* ipp-revenue-v1.10.8.js */
/* v1.10.8 (11 Dec 2026, Ad Maker Build S14b; Jeff, WLN-126B: Keep all 17 then Save showed "Save stopped: Cannot set
   properties of undefined (setting 'saved')"): A SPLASH ANSWER THE READ-BACK ALREADY SHOWS IS COUNTED, NOT A CRASH. The save
   reads the plan back before it finishes; once that read shows the splash Keep landed, the tidy-up after a load drops the
   unsaved splash change (it is no longer a change), and the last step then tried to mark it saved. Now a splash or sponsor
   answer that is gone by then counts as saved. The writes were never affected; only the closing step. Nothing else changes.
   CSS v1.6.9 unchanged. */
/* v1.10.7 (11 Dec 2026, Month Plan S1; Jeff, 11 Dec: an obligation placed from the Month Plan must be hard to take out by
   accident): REMOVING A BANNER THAT FULFILS A SALE ASKS FIRST. Remove on a banner slot whose ad carries a send Assigned to
   this issue (GET /revenue: here, status Assigned, shape banner, the same ad, else the same customer) opens a window that
   names the customer and the sale, and says the send goes back to Open (Waiting on the Month Plan) when you Save. Cancel
   leaves the slot as it was; "Remove anyway" stages the Remove exactly as before. A banner with no such send, a new pick
   not yet saved, and house ads are removed at once, as before. Save still marks the send Open again (POST
   /obligations/place unassign, unchanged). HARDCODING: HC-P-RV1107-1 the window's words. CSS v1.6.9 unchanged. */
/* v1.10.6 (10 Dec 2026, Jeff: "photos are not showing up on the revenue picker"): A PICTURE THAT FAILS TO LOAD IS TRIED AGAIN.
   On WLN-126A about 40 of the shelf's and slots' ad pictures came up broken. Every one of them loaded when asked for one at
   a time a few minutes later; Uploadcare reported no incident. The Revenue tab asks for dozens of sized pictures at once,
   and a picture Uploadcare has not sized before can fail on that first ask. Now any ad picture on the tab that fails is
   asked for again by itself, up to 3 times (after 2, 5 and 10 seconds); one that still fails shows "Picture did not load".
   HARDCODING: HC-P-RV1106-1 the retry waits (2, 5, 10 s) and the words. Nothing else changed; CSS v1.6.9 unchanged. */
/* v1.10.5 (1 Dec 2026, Make Credits · Worker Moves S2; Jeff ruled Path A): THE NEWSLETTER WRITES GO THROUGH ix-content, NOT
   SCENARIO 124. After the NL-BLOCKS batch, the Splash (op splash) and the clone answers and Done ticks (op nlmeta) go to
   ix-content POST /newsletter/write (v1.6.0), signed with the staff login, whenever the page names ix-content
   (PP_WEBHOOKS.content, already set for the batch). Compile's Mark done goes the same way. Make 124 is used only on a page
   that does not name ix-content. The console says which ("[ipp-revenue] NEWSLETTER splash → ix-content /newsletter/write"
   or "→ Scenario 124"). The reply keeps 124's shape (results[].i from 1, ok, id, fieldData.asset for the splash
   picture); a refusal shows ix-content's sentence, which is the Data Worker's. The fresh reads still judge every answer and
   tick, as before. At most 20 ops a call (ix-content NL_WRITE_MAX, HC-P-MC2-3). Nothing else changed. */
/* v1.10.4 (24 Nov 2026, Publisher Portal S14): THE DONE TICKS. Rulings of 24 Nov (S13 ruling 6) and the S13 fault list.
   1 · DONE TICKED IN THE SAME SAVE AS A CHANGE IS NO LONGER LOST (S13 fault 1, a TOAST-TRUTH break). Done is judged against the
       pill's waiting changes; during the Save those changes land and leave the waiting list, so the Done write was worked out
       without the pill, the field lost it, and Save said "Saved". Now Save records every pill's Done answer the moment it
       starts (doneAt) and writes from that record. A pill whose own changes fail is still written not done (as v1.10.0).
   2 · A PILL WITH NO SLOTS NEEDS NO TICK (ruling 6). A pill whose count reads 0/0 in this issue (for example Text ads with no
       Find, or Splash with no splash) is done by itself: gate().pills marks it empty and done, its foot bar says there is
       nothing to tick, and it is not written to revenue-done.
   3 · COMPILE CAN MARK A PILL DONE (ruling 6). gate().pills gains summary (one plain line about the pill) and canMark (the pill
       is sound: ready, nothing unsaved, not done yet). NEW IPPRevenue.markDone(key) writes that one tick on top of the saved
       ticks, through the same Scenario 124 nlmeta write and the same fresh read-back as Save; nothing else on the tab is
       written, and waiting changes on other pills stay waiting. It answers a Promise of { ok, error }.
   4 · FOUND WHILE BUILDING: The Find's "Done picking" box always read unticked. v1.10.0 added the pill doneNow(k) under the same
       name as The Find's doneNow(s) in the same scope, so the second replaced the first. The Find's is now fDoneNow(s).
   Needs ix-sales v1.3.15 or later and ix-issue-data v1.0.210 (unchanged). CSS v1.6.9 unchanged. Goes with ipp-publish v2.85.
   HARDCODING: HC-P-RV1104-1 the summary words (Kitchen Wise, paid · House splash · Theme: … · N of M sold: …). */
/* v1.10.3 (24 Nov 2026, Publisher Portal S12 · Build 2): v1.10.2 with the Workers named right again. Main took ix-sales v1.3.14
   (Ad Maker S3) and ix-issue-data v1.0.208 (Content Home S16) for other changes, so this set ships ix-sales v1.3.15 and
   ix-issue-data v1.0.210. Only the version names change (the header, the ⓘ and the "cannot save the Done ticks" sentence).
   v1.10.2 was never live. Everything below is v1.10.2 as written, with those names. */
/* v1.10.2 (23 Nov 2026, Publisher Portal S12 · Build 2): v1.10.0 with the Data Worker named right. (The name v1.10.1 went to the
   branch once holding v1.10.0 unchanged, by a slip in the commit; it is retired, never live.) While this set was built, main's
   ix-issue-data v1.0.207 became the Image Links S3 cut, so the Done ticks and each section's franchise ship in ix-issue-data
   v1.0.209. Only the version names in the words change (the header, the ⓘ and the "cannot save the Done ticks" sentence).
   v1.10.0 was never live. Everything below is v1.10.0 as written. */
/* v1.10.0 (23 Nov 2026, Publisher Portal S12 · Build 2): OBLIGATIONS DRIVE THE REVENUE TAB. Rulings of 23 Nov (S11) and the
   accepted canvas "Obligations in the Revenue tab · Build 2 mockup v0.1". Built in today's IPP look (ruling 1).
   ONE ENGINE FOR EVERY SALE (ruling 2): a sale is a number of sends; each issue that carries the customer uses one send owed
   that month; once the month's sends are used, a further run is an extra and counts nothing. A franchise sponsor counts the same.
   1 · WHAT WAS SOLD. The tab reads ix-sales GET /revenue?title=&edition= (the month, the month's later issues, the sends owed,
       the live sponsor sales) and GET /franchises?publisher= (every franchise of the title), with the page's staff login, as
       client-manager does. Read when the plan is first read, each time Revenue opens, and after each Save. The address is
       PP_WEBHOOKS.sales; without it the tab says so and works as v1.9.0 did.
   2 · SPONSORS PILL REBUILT (rulings 4 and 9). One row per franchise the title sells: franchises in this issue first (issue order),
       then "Not in this issue · information only". A franchise is matched to the issue through each section's franchise
       (ix-issue-data v1.0.210 slots[].section.franchiseId). A sponsor with a send still owed this month comes ticked "Run this
       issue" (a waiting change Save writes, gold); untick to skip. A sponsor whose month's send is used comes unticked; tick to
       run as an extra. A franchise with no sale is free choice ("Pick a sponsor", then a customer on the shelf), as is a section
       with no franchise. A sale's end month is red when its remaining sends are at or under ix-sales renewSends (endsSoon).
       A skip is kept on the NEWSLETTER (skip:<franchise id> in revenue-done) so an unticked owed sponsor stays unticked.
       The sponsor is still written on each block of the franchise's sections (adFields.sponsor), through the same batch.
   3 · THE SHELF SAYS WHAT IS OWED (rulings 7 and 8). Banners: a "Banner sends owed in <month>" box (Owed / Placed / Not placed,
       and how many issues the month has left), then "Owed this month" (one card per send: its sale and its state), then "Other
       customers". Splash and Text ads list their owed customers first the same way. Nothing is pre-placed. A placed ad's tile
       says "Counts toward SR-xxxx · Nov" or "Runs as an extra (no sale)".
   4 · ONE DONE TICK PER PILL (ruling 5): "Done with <pill>" in the foot bar, always shown. Any change on a pill clears that
       pill's tick (a saved tick, or one ticked before the change). On Sponsors, Done accepts the ticked rows. Written to the
       NEWSLETTER field revenue-done (publish.fields.revenueDone, ix-issue-data v1.0.210) through Scenario 124 nlmeta after the
       rest of the Save lands, and judged by the fresh read. A pill whose changes failed is written not done. The pill shows a
       green tick when done; the head says "N pills not done".
   5 · SAVE COUNTS THE SENDS (ruling 11). After the Save and the fresh read, the tab works out which send each placement uses
       (the one already assigned here, else the customer's oldest open send of the shape, scoping §7) and calls ix-sales
       POST /obligations/place: placed content's sends go Assigned to this issue, content taken out goes back to Open. Only
       content the fresh read shows is counted. One send per customer per shape per issue; a banner also carries the customer's
       sidebar send. The answer is shown per send (TOAST-TRUTH).
   6 · gate() gains pills [{key,label,done,state}], notDone [labels], doneField, and owed { state, month, monthWord, lastInMonth,
       later, items[{customer,what,why,sales,pool}], stop } for Compile (ipp-publish v2.84, rulings 6 and 10). readiness() gains
       done {pill: bool}. Done changes count as unsaved changes. IPPRevenue gains loadSales and owed.
   Needs ix-sales v1.3.15 (/revenue, /obligations/place), ix-issue-data v1.0.210, the NEWSLETTERS field revenue-done, PP_WEBHOOKS.sales
   on the PUBLICATION PLAN Template head, ipp-revenue-v1.6.9.css, ipp-publish v2.84.
   HARDCODING (provisional): HC-P-RV110-1 the PP_WEBHOOKS key 'sales'; HC-P-RV110-2 the ix-sales slot-shape labels (banner, sidebar,
   splash, sponsor band, list block); HC-P-RV110-3 the words (Done with <pill>, Run this issue, Counts toward, Runs as an extra,
   the row notes); HC-P-RV110-4 the revenue-done form (pill keys and skip:<franchise id>, comma list); HC-P-RV110-5 the pill keys
   banners, splash, text, sponsors, house; HC-P-RV110-6 a banner placement carries the customer's sidebar send; a pool send is
   listed at Compile but never stops it (another title may carry it). */
/* v1.9.0 (13 Nov 2026, Content Home S8, Jeff): THE REVENUE PICKER SAVES THROUGH ix-content, AS IT BEHAVES TODAY. Jeff ruled the port
   as-is (S8 question 1: yes); the House Ads Picker and the Revenue Done ticks are deferred together. Scenario 127 is no longer called
   from here, and Scenario 124 only writes the NEWSLETTER. Needs ix-issue-data v1.0.180 (row versions, blockFields, adFields),
   ix-content v1.2.1 (unchanged), PP_WEBHOOKS.content on the PUBLICATION PLAN Template head (there since S6), and a Memberstack staff
   login on the page. CSS stays ipp-revenue-v1.6.8.css. Every pill, tile, shelf and arming behaviour is unchanged.
   1 · ONE SAVE, ONE NL-BLOCKS BATCH (the Layout and Editorial Picker pattern). POST /nl-blocks/batch, signed with the staff login:
       the creates (a new banner slot, a house Add back, Add The Find, a slot Move to… makes on another plan), then ONE update per
       row holding every field that row changes (the ad, the sponsor, the note, the clone answer, and on The Find its list and theme
       in design-json, its design for the count, Done picking and its print item), then the deletes (Delete slot, removing The Find).
       Rows on other plans that take a moved note go first; the slot a move empties goes last, so a refused write stops before the
       note is lost. What 124 did in stages (ad, then note clear, then the copy mark) now lands with its row or not at all. Two
       clone answers on one row (a sponsor answer and The Find's) are joined into one value. Every update and delete carries the
       version /plan-board read; every slug comes from /plan-board. More than 50 ops go in batches of 50, in order.
   2 · THEN SCENARIO 124, NEWSLETTER ONLY: splash for the Splash pill, and nlmeta (clone-pending) for answers whose rows landed. The
       fresh read after Save (three tries, v1.8.3) decides those answers. If the NL-BLOCKS batch is refused, nothing is sent.
   3 · STALE: a row changed since this page read it refuses the whole save; nothing is sent. The page re-reads, keeps every change,
       marks the row with "Changed elsewhere. Look it over, then Save again.", and the toast reads "Someone else changed this plan /
       We added their change and kept yours. Look over the block with the gold ring, then Save again." (S6 ruling 3 words). A waiting
       Find list keeps only YOUR picks: on any re-read, the fresh list plus what you added, minus what you took out.
   4 · LOCKS: a sent, released or held issue gets ix-content's sentence in a toast that stays; edits stay; save-bar Cancel reverts.
   5 · TOAST-TRUTH: every value, The Find's list and theme included, is judged by the row ix-content echoes; the separate read-back
       for The Find is gone. The fresh read after Save then redraws.
   6 · TAKE THE PRINT ITEM OUT on The Find clears the tile's print-item field only, as the Editorial Picker does; the print item stays
       on this plan and goes back to its waiting list.
   Also: the FILE constant named v1.8.1 since v1.8.2; it now names this file. The (i) heading reads "Writes through".
   HARDCODING: HC-P-RV90-1 the 50-op batch (ix-content BATCH_MAX, HC-P-CH3-2); HC-P-RV90-2 the check words ("did not store the
   ad", ...); HC-P-RV90-3 the op order (creates; updates: other plans, this plan, the slot a moved note leaves; deletes) and one
   update per row. Shares HC-P-L62-1 (PP_WEBHOOKS key 'content') and HC-P-L62-5 (stale words) with Layout and the Editorial Picker. */
/* v1.8.3 (7 Nov 2026, Jeff on WLN-123C): THE CHECK AFTER A SAVE TRIES AGAIN. Keep on six sponsor sections saved, but the toast said all six were not saved ("could not read the newsletter back"): the one fresh plan read after the write failed, and a reload showed the answers had landed. The read-back now tries up to three times, 3 s apart, each within the 25 s limit, and only then marks the answers not saved, naming the real reason ("could not read the plan back: <reason>") and logging it to the console. The read before a save is unchanged. Nothing else changes. CSS stays ipp-revenue-v1.6.8.css. HARDCODING: HC-P-RV83-1 three tries, 3 s apart. */
/* v1.8.2 (7 Nov 2026, Jeff on WLN-123C): A SAVE CAN NEVER LEAVE THE TAB STUCK. Revenue sat at "Saving 0 changes…" with Save greyed out, so every tile hid its links (Keep, Delete, Remove hide while a save runs) and Sponsors showed pink sections with nothing to click. A save's steps run as one promise chain with no final catch, so an error thrown in a step (or a plan read that never answers) left R.saving on for good. Now: (1) the chain ends in a catch that turns saving off, shows "Save stopped: <reason>. Reload to see what was written." and logs the error to the console; (2) the fresh read before a save, and the read-back after it, give up after 25 s ("the plan read did not answer in 25 s"); (3) a save that has run for 120 s is released the same way. Nothing a save wrote is lost: every answer still counts only when a fresh read shows it. Nothing else changes. CSS stays ipp-revenue-v1.6.8.css. HARDCODING: HC-P-RV82-1 the 25 s read limit and the 120 s save limit, and the words above. */
/* v1.8.1 (6 Nov 2026, SS-Fork A · Mechanics S3): A FIND TILE WHOSE TEXT AD IS NOT CURRENT KEEPS ITS WORDS. A business tile took its
   headline and copy only from the customer's current text ad, so an older row in The Find showed just its ADS row name. It now
   falls back to the block's own item words (ix-issue-data v1.0.160 slots[].items title, text, business). Nothing else changes.
   CSS stays ipp-revenue-v1.6.8.css. */
/* v1.8.0 (6 Nov 2026, SS-Fork A · Mechanics S3): THE FIND MOVES TO REVENUE, AS THE TEXT ADS PILL. Jeff's rulings of 5 and 6 Nov
   (Mechanics S2, rulings 4 and 5) and the accepted canvas frames "Text ads pill · The Find on Revenue" and "Text ads · a faded
   customer clicked". Pill order: Banners, Splash, Text ads, Sponsors, House ads. The pill shows when the plan has a Find block,
   or the block catalog has a Find entry; its count is businesses over The Find's limit.
   1 · THE FIND PANEL replaces the slot grid on this pill. Head: the block's name ("The Find") and "Text ads in this issue", with
       "N businesses · up to M" on the right. The theme box on top ("This issue's theme", 80 characters, pending at once with its
       own Cancel). Business tiles two across: Business N, the headline and copy of the text ad, the customer, Remove. A new pick is
       gold ("goes in on Save", Cancel this); a removed one stays, struck, with Keep it; a reordered one says "moves on Save". Drag
       a tile to reorder (the column scrolls while you drag). "+ Add business" carries the Chosen ring and focuses the search.
       Done picking at the foot, unticked by any list change. Full at the limit: the add tile goes and the shelf greys out.
   2 · THE SHELF lists one card per customer of the title by their current text ad (customers[].current.text: headline and copy,
       ix-issue-data v1.0.159), customers with none faded after them. One click puts the current text ad in The Find. A customer
       already in The Find with an older text ad has it swapped for the current one. A faded customer opens the same window as
       Splash ("<Customer> has no current text ad"), then their client page on the Creative tab in a new tab.
   3 · EVERYTHING THE PICKER DID: the list in design-json txaAds and the theme in txaKicker through Scenario 127; the limit from
       the counts on The Find's designs, else IX_CONFIG.findMax, else 6; the design set from the count on Save when designs carry
       counts; Done picking (124 flag on blockFields.listDone); clone tokens txa:<id> with Keep and Delete (pink), answered with one
       124 write of the approval field after the list lands; adding The Find when the plan has none (124 create from the catalog
       entry; its businesses are picked after Save); removing an empty Find (124 delete); a print item holding the block shown, with
       Take the print item out (124 clear on blockFields.allocation). The fresh read after Save decides every list and theme.
   4 · Readiness gains text: salmon when The Find is empty, not marked done, over its limit, without a theme, holds a print item or
       a copied item; gold while changes wait. gate().unsaved counts Find changes, so Compile and the rail wait for them. Keep all
       and the pill's clone ring count copied Find items. IPPRevenue.goTo(slotId) opens the Text ads pill for a Find block.
   5 · A current row outside adPool now keeps its link (customers[].current.<shape>.link, v1.0.159).
   Needs ix-issue-data v1.0.159, ipp-revenue-v1.6.8.css, ipp-picker v1.71 (The Find off the Editorial Picker), ipp-shell v1.43,
   ipp-layout v1.0.59, ipp-publish v2.71.
   HARDCODING: HC-P-RV80-1 the asset type The Find holds ('text-ad', the Worker's LIST_KEYS); HC-P-RV80-2 the panel words
   ("This issue's theme", its placeholder, "Text ads in this issue", "Businesses run in this order. Drag a tile to reorder.",
   "Done picking", "Add business", "This issue has no Find.", "Add The Find", "No current text ad"). Moved here from ipp-picker
   with The Find, unchanged: HC-P-PK57-2 (80-character theme), HC-P-PK58-1 (limit 6 when IX_CONFIG.findMax is unset and no Find
   design carries a count), HC-P-PK69-1 (the txa token prefix). HC-P-RV74-1 gains text: the Text ads shelf reads current.text. */
/* v1.7.8 (6 Nov 2026, SS-Fork A · Mechanics S2): A WINDOW BEFORE THE CLIENT PAGE OPENS. Jeff's ruling: clicking a faded
   customer on Splash no longer opens a tab straight away. A small window (ix-modals) says
   "<Customer> has no current splash" and "A splash version has to be made current on their client page before you can
   pick it here. It opens in a new tab; this plan stays open." with Cancel and [Open client page]. Open client page opens
   the client page on its Creative tab in a new tab, as v1.7.5 did; coming back reads the plan again (v1.7.7). Cancel,
   Esc or a click outside the window closes it and nothing happens. The "Opening <Customer> in a new tab." toast is gone:
   the window has said it. The window's words name the shape of the pill (splash now; text ad when The Find moves here).
   Nothing else changes. CSS stays ipp-revenue-v1.6.7.css (the window uses ix-modals and ix-buttons; its width and
   paragraph are set inline). HARDCODING: the window's words join HC-P-RV74-2. */
/* v1.7.7 (6 Nov 2026, SS-Fork A · Mechanics S2): COMING BACK FROM A CLIENT PAGE READS THE PLAN AGAIN. Test 3: the
   "Opening <Customer> in a new tab." toast fires on the planner, but the browser moves you to the new tab at once, so it
   is never seen. And once a version is made current there, the planner still shows the old shelf. Now, when the planner
   tab is shown again after a client page was opened from it, a toast says "Back from <Customer>. Reading current ads
   again." and the plan is read fresh (/plan-board fresh=1), so a splash made current there appears on the shelf. Edits
   waiting for Save are kept, as on any reload. The opening toast stays for the case where the tab opens behind.
   Nothing else changes. CSS stays ipp-revenue-v1.6.7.css. HARDCODING: the sentence joins HC-P-RV74-2. */
/* v1.7.6 (6 Nov 2026, SS-Fork A · Mechanics S2): A TOAST WHEN A CLIENT PAGE OPENS. Jeff, Test 2: clicking a faded customer
   on Splash opened the client page in a new tab with no word on the planner. Now a toast says "Opening <Customer> in a new
   tab." as the tab opens. Also fixed: v1.7.5 opened the tab with the 'noopener' feature, for which browsers return no window,
   so the planner also showed "The browser blocked the new tab" every time. The tab now opens plainly and is cut from this
   page afterwards (opener cleared), so a real block is the only time that message shows. Nothing else changes. CSS stays ipp-revenue-v1.6.7.css.
   HARDCODING: the sentence joins HC-P-RV74-2. */
/* v1.7.5 (5 Nov 2026, SS-Fork A · Mechanics S2): THE SHELF SWITCH, FADED CUSTOMERS OPEN THEIR CLIENT PAGE,
   A FRESH READ ON OPEN. Jeff's rulings on the canvas "Revenue Ad shelf · House ads options" (option C) and on
   faded customers (option C).
   1 · CUSTOMERS / HOUSE ADS SWITCH. On Banners and Splash the shelf has a two-part switch under the search:
       "Customers N" and "House ads N", fixed equal halves. The list shows one side at a time; House ads are
       one card each, one click to place (no drill-down, no "All customers" link). The search works on the
       side showing. The switch shows only when the title has house ads of the shape; Sponsors has none.
       The side chosen stays through picks and resets to Customers when another pill opens.
   2 · A FADED CUSTOMER ON SPLASH OPENS THEIR CLIENT PAGE. Clicking a customer with no current splash opens
       their client page on the Creative tab in a new browser tab (/title-admin/<titleSlug>#client=<id>&tab=
       creative; client-manager v1.4.4 reads the tab). Nothing is written in the plan. Banners keep the Held
       for note (5 Nov ruling 8). Text ads will use the same rule when The Find moves here.
   3 · A FRESH READ THE FIRST TIME REVENUE OPENS. The Worker may answer a first reader from a copy kept while
       it rebuilds (HC-P-CB-28, up to 7 days); a Revenue Picker opened on such a copy showed no current ads.
       The first time this view opens on a page, it asks /plan-board again with fresh=1 (one read), then draws
       from that. Pending edits are kept as on any reload.
   4 · STYLES MOVE TO THE CSS. The clone ring (v1.7.3), the faded card (v1.7.4) and the switch now live in
       ipp-revenue-v1.6.7.css; nothing is injected any more.
   Needs ipp-revenue-v1.6.7.css, ix-issue-data v1.0.151+ (customers[].current, plan.titleSlug), client-manager
   v1.4.4 for the Creative tab (older versions open the client on Overview).
   HARDCODING: HC-P-RV75-1 the client page address '/title-admin/<titleSlug>#client=<id>&tab=creative' (the
   same T-A path as ipp-shell's Close, HC-P-IPP2-7); HC-P-RV75-2 the switch words "Customers", "House ads".
   HC-P-RV74-2 gains nothing: the refusal on Splash is gone. */
/* v1.7.4 (5 Nov 2026, SS-Fork A · Mechanics S2): THE SHELF LISTS CUSTOMERS BY THEIR CURRENT AD.
   The 5 Nov rulings (Mechanics S1): ADS is the library of versions; each CUSTOMERS item holds its current
   ad per shape (current-banner-ad, current-sidebar-ad, current-splash-ad, current-text-ad), and only an
   Approved version can be made current (the client page, client-manager v1.4.3). /plan-board customers[]
   carries current { banner, sidebar, splash, text }, each { id, name, picture } or null, and noSidebar
   (ix-issue-data v1.0.151+).
   1 · ONE CARD PER CUSTOMER, BY THE PILL'S SHAPE. With a banner slot chosen the shelf lists the title's
       customers, each as one card with its current banner; with the Splash card chosen, each with its
       current splash. One click places it: there is no list of versions to drill into. Customers with a
       current ad of the shape come first; those without are listed after them, greyed ("No current
       banner" / "No current splash"). House ads stay first, as their own group (unchanged). Ads with no
       customer and ads that are not a customer's current version are no longer offered.
   2 · A PICK WRITES THE CURRENT ROW. A banner pick fills asset-ad with the customer's current banner row,
       a splash pick writes that row's splash picture, link and customer name (the existing splash write).
       The site follows the row's customer; the email keeps the row as picked.
   3 · HELD FOR. Picking a greyed customer on Banners writes a note on the chosen slot through the existing
       note card: "Held for <Customer> · no banner yet". The note holds Compile as every note does, and
       Fill this slot places the banner once one is current. The slot must be empty and saved: a slot
       holding an ad, or a new slot not yet saved, refuses with a red message and nothing changes.
       On Splash a greyed customer refuses with a red message (the splash has no slot to hold).
   4 · NO SIDEBAR YET. A banner whose customer has no current sidebar says so in a quiet grey line on the
       tile at rest and on the shelf card. It never turns the Banners dot salmon and never blocks.
   5 · CLONE KEEP TAKES THE CURRENT BANNER. Keep (or Keep all) on a copied banner swaps the slot to the
       customer's current banner when that differs from the copied row; the tile says "Keeps on Save as
       the current banner" and Save fills asset-ad with it before the copy mark is answered. A customer
       with no current banner keeps the copied row as before.
   6 · SPONSORS read the same list: every customer of the title, pictured by their current banner.
   7 · FILE now names this file (v1.7.3 still said v1.7.1).
   The page also knows a current row that is not in adPool (an ADS row whose TITLES-ADMIN field does not
   name the title): adById() falls back to customers[].current, so such a pick still shows its picture.
   Styles for the greyed card and the quiet line are injected with the clone-ring styles
   (#ipp-rv-v174-css); CSS stays ipp-revenue-v1.6.6.css. Needs ix-issue-data v1.0.151+.
   HARDCODING: HC-P-RV74-1 (provisional) which current-ad shape each surface reads: Banners and Sponsors
   the banner, Splash the splash (platform rule from the 5 Nov ruling; the Worker names every field).
   HC-P-RV74-2 the new words ("Held for <Customer> · no banner yet", "No current banner", "No current
   splash", "No sidebar yet", "Keeps on Save as the current banner"); same class as HC-P-RV1-3. */
/* v1.7.3 (1 Nov 2026, Publishing Status S1, Jeff: "YES"): EACH PILL SHOWS THE CLONE RING. The rail rings Revenue Picker while
   anything a clone copied is still to keep or delete, but inside Revenue the Banners, Splash and Sponsors pills did not say which
   of them holds those items. Now a pill with copied items still unanswered shows the rail's mark: a salmon ring outside a
   full-size dot (ipp-shell v1.41's rule, one mark, one meaning). The dot keeps its own meaning: salmon when the pill needs
   attention, grey otherwise. The ring clears as each item is answered (Keep, Delete, or a new pick), and the pill never changes
   size (the ring is an outline). House ads never ring here: a copied house ad is answered on Layout. A locked plan shows no ring.
   Styles injected (#ipp-rv-ring-css); CSS stays ipp-revenue-v1.6.6.css. HARDCODING: none new (salmon is --ix-salmon). */
/* v1.7.2 (31 Oct 2026, Clone Fix S2): EVERY SECTION'S SPONSOR IS CONFIRMED AFTER A CLONE, "NO SPONSOR" TOO. Jeff's ruling: everything a clone carries must be acknowledged, and a sponsor needs a full confirmation that there isn't one as well as that there is. ix-issue-data v1.0.134 now writes the NEWSLETTER clone-pending key "sponsors" on every clone (and "splash" always, house or paid). While the plan's newsletter holds "sponsors", every section on the Sponsors tab is pink; once some are answered and saved, the key becomes one "spon:<section id>" per section still to answer, so a part-answered tab picks up where it left off. A section with a sponsor shows Keep and Delete as before; a section with no sponsor shows Keep only (it confirms "no sponsor"), and picking a sponsor answers it too. Around Town sections are pink as well, with Keep. Keep all covers them. On Save the plan is read fresh first; the splash answer and the sponsor answers for the same newsletter go in one nlmeta write of the remaining keys, and count only when a fresh read no longer shows the answered keys. A clone made before v1.0.134 has no such key and behaves as v1.7.1. Nothing else changes. CSS stays ipp-revenue-v1.6.6.css. HARDCODING: HC-P-RV72-1 the NEWSLETTER keys "sponsors" and "spon:<section id>". */
/* v1.7.1 (31 Oct 2026, Clone Fix S2): NO WORDS ON A PINK TILE. Jeff: "Copied by Clone. Keep or delete." is not needed on every tile; the pink and the Keep and Delete links say it. A pink banner, sponsor or splash now shows only the two links. The gold states keep their words ("Keeps on Save", "Deletes on Save"); a copied house ad keeps its grey "Copied by Clone. Confirm on Layout." because it has no links here. Nothing else changes. CSS stays ipp-revenue-v1.6.6.css. */
/* v1.7.0 (31 Oct 2026, Clone Fix S2, Build 2 step 1): KEEP OR DELETE WHAT A CLONE COPIED.
   The accepted clone-confirm mockup (v0.2), Revenue Picker view. A clone now copies the whole
   newsletter and marks every copied item (ix-issue-data v1.0.132: slots[].pending tokens; each
   NEWSLETTER's values.clonePending keys). Revenue answers three of them:
     · a paid ad in a banner slot (token ad),
     · a section sponsor (token sponsor, on the section's story rows),
     · a paid splash (NEWSLETTER key splash).
   WHAT YOU SEE. A copied item not yet answered is pink (ix-confirm, ix-form-controls v1.2.0:
   the old .is-ack look, now platform-wide) and says "Copied by Clone. Keep or delete." with two
   links, Keep and Delete. Approve is gone. After a choice the tile is gold, says "Keeps on Save"
   or "Deletes on Save", and shows the opposite choice beside the tile's Cancel (Cancel puts it
   back to pink). Picking another ad or sponsor from the shelf also answers it.
   Delete on a banner empties the slot (it then needs an ad or Delete slot, as any empty slot).
   Delete on a sponsor takes the sponsor off the section. Delete on the splash puts the issue
   back on the house splash.
   House ads are answered on Layout (mockup ruling); a copied house ad shows a grey "Copied by
   Clone. Confirm on Layout." and stays normal here.
   THE HEADER. While anything on Revenue is pink, the tab header reads "N to confirm" (red) with
   a Keep all N link beside it (ipp-shell v1.31, IPP.head action). Keep all stages Keep on every
   pink item on this tab; Save is still needed. Cancel all in the save bar puts them back.
   WHAT SAVE WRITES. Each row's remaining tokens, not an empty field: the approval field
   (adFields.approval, Plain text) gets the tokens other tabs still owe, through Scenario 124
   fill (the same text fill notes use), or a clear when none remain. This fixes the S1 gap where
   approving a sponsor also wiped the article's token. The plan is read fresh just before the
   tokens are worked out, so an answer saved on another tab a moment ago is not overwritten.
   The splash answer writes the NEWSLETTER's remaining clone-pending keys through 124 op nlmeta
   (slug from the board: publish.fields.clonePending, ix-issue-data v1.0.133); Delete also runs
   the existing splash write (house splash). Success only when a fresh read shows the key gone.
   Order on Save: moves, create, fill (ads, notes), clear (ads, notes), token fills, token
   clears, splash, newsletter keys, delete.
   Needs ix-issue-data v1.0.133, ipp-shell v1.31, ix-form-controls v1.2.0. CSS stays
   ipp-revenue-v1.6.6.css (.is-ack padding is reused).
   HARDCODING: HC-P-RV70-1 (provisional) which tokens Revenue answers (ad, sponsor; house goes
   to Layout) and which a banner change answers (ad and house: whatever ad was there). Platform
   rule from the mockup, not tenant data. HC-P-RV70-2 the new words (same class as HC-P-RV1-3).
   No field slug, token list or option id is typed here beyond the token names the Worker
   defines (HC-P-CF1-2). */
/* v1.6.11 (26 Oct 2026, House Ads S1): THE HOUSE ADS PILL. Mockup v0.3, Board 2.
   · A fourth pill, House ads, after Sponsors. One full-width row per house
     kind the title has (the Worker's /plan-board house.kinds, ix-issue-data
     v1.0.84+): the kind, a word preview of the version running, where it
     sits (Banner N and its design), and its actions. A house slot is a
     banner slot holding an ADS record with a House Kind (D146), so every
     change rides the same pending, gold, Cancel and Save path as a banner.
   · VERSIONS. When a kind has two or more live records, the row shows each
     as a chip; the one running is outlined, a new pick is gold until Save
     (a 124 fill of asset-ad, as any banner pick). One version: no chips.
   · REMOVE FROM THIS ISSUE deletes the slot on Save (the existing delete).
     Taking one out is a normal choice: never red, never a Compile job.
   · ADD BACK creates the slot on Save with the Default Layout's design for
     that kind and the kind's newest version, at the Default Layout's
     position, or the first free position after it (the row says which).
     A kind the Default Layout does not carry says to place it from the
     Banners shelf instead.
   · COUNTS. The House ads pill reads kinds in this issue / kinds the title
     has, and is never red. The Banners pill and the Publish gate no longer
     count a slot holding a house ad: banners are paid spots (ruled 26 Oct).
     The Banners tab still shows every slot and its shelf keeps the House
     ads group for placing one by hand.
   HARDCODING: HC-P-RV611-1 the row words (UI copy, same class as HC-P-RV1-3).
   No kind, design or title is named in code.
   Needs ix-issue-data v1.0.84+ (house on /plan-board) and ipp-revenue-v1.6.6.css. */
/* v1.6.10 (26 Oct 2026, November Build): HOUSE ADS NEED NO BANNER PICTURE. Jeff, placing house ads: the Banners shelf listed only ads with a Banner Ad Link (v1.6.2), house ads included, yet a house ad is drawn by its own templates (web-ha-*, email-ba-house-*) from the title's pictures and colours, so most house-ad records have no banner picture and never appeared. Now a house ad (an ADS item with a House Kind other than Splash) is always on the Banners shelf; a paid ad still needs its banner picture. House splash stays on the Splash tile only. Nothing else changes. CSS stays ipp-revenue-v1.6.5.css. */
/* v1.6.9 (26 Oct 2026, November Build): A STORY IN AROUND TOWN IS NOT A FAULT. Jeff: a section whose story sits in Around Town is fine as it is; it only matters if he wants to sponsor that section. The row's note is now plain grey, "In Around Town, so no sponsor this issue", not a red warning. Clicking the row still says why it cannot take a sponsor (the red toast, at the moment of acting). Nothing else changes. CSS stays ipp-revenue-v1.6.5.css. */
/* v1.6.8 (26 Oct 2026, November Build): SPONSORS AS ROWS. Jeff: the section sponsor cards should be vertical, full width and shorter, with clear section names. The Sponsors band now draws one full-width row per section (the grid is one column); the row's look is in ipp-revenue-v1.6.5.css. Banners and Splash are unchanged. Needs ipp-revenue-v1.6.5.css. */
/* v1.6.7 (23 Oct 2026): THE TAB HEADER. Jeff's ruling: every tab opens with one header (ipp-shell v1.28 draws it: title, badge, one line, status). Revenue's own head (the "Ads for this issue" kicker, the "Revenue" title and the badge) is no longer drawn; Revenue hands the header its badge and its status: "N banner spots unsold" in red, "N unsaved changes" in red while edits wait, or "Every banner spot is filled" in green. The Banners, Splash and Sponsors pills stay, under the header. FILE now names this file (v1.6.6 still said v1.6.5). Nothing else changes. Needs ipp-shell v1.28. CSS stays ipp-revenue-v1.6.2.css. */
/* v1.6.6 (23 Oct 2026, Reserved Tiles Build S3, Jeff after test 3): THE LEAD
   BANNER RUNS ACROSS. The Lead tile was 534 x 430, so every banner below it
   started almost half a screen down. It is now as wide as the whole banner
   row (every column that fits beside the shelf) and as tall as a banner
   tile (236), with the picture on the left and the customer, ad name, word
   line and links on the right. fit() sets the width (--rv-lead-w on the
   hero row); under 534 it falls back to a plain 260 x 236 tile. Markup and
   behaviour unchanged. Needs ipp-revenue-v1.6.2.css.
   HARDCODING: HC-P-RV1-6 (hero sizes) changes value: Lead height 236, width
   the banner row; 534 stays as the narrow threshold. */
/* v1.6.5 (22 Oct 2026, Reserved Tiles Build S3): NOTES ON EMPTY AD SLOTS
   (RT-7, RT-7a, RT-8), the same card and the same pending rules as the
   Picker's note card (ipp-picker v1.50 to v1.55).
     · ADD NOTE on any empty banner slot (the Lead included). The note card
       is the tile itself: a text box, a word line, and the links Fill this
       slot, Move to…, Delete, Cancel. Typing is pending at once (gold,
       .is-pending, so ipp-shell counts it); nothing is written until the
       one Save. A saved note sits in a dashed gold card. A note holds its
       slot: the next-empty rule skips it, and the Banners count reads it
       as unfilled, so Compile stays off (the Worker's board.holds names
       it with tab 'revenue'; ipp-publish v2.54 links back here).
     · FILL THIS SLOT chooses the noted slot (blue ring); the next ad
       picked lands in it and the note clears in the same Save, with no
       question (RT-7a). To keep the note, Add a banner and fill that one.
     · MOVE TO… (saved notes only, RT-8): a small panel over the tile
       lists this title's other unlocked plans dated today or later
       (Data Worker /plans, HC-P-PK50-1 address rule), several can be
       ticked; Save copies the note into each plan's lowest open banner
       slot (an ad slot with no ad, no note, not being deleted), or adds a
       banner slot there from that plan's addTypes.ad, then takes the note
       off this plan (S2 ruling 11).
     · DELETE strikes the note through; it clears on Save; Cancel keeps it.
     · WRITES: Scenario 124 fill / clear of blockFields.note (the board
       names the field; nothing is typed here). Read-back reads the fixed
       key fieldData.asset (124 v2.26 echoes every written field there).
       Move to… reads each target plan through /plan-board?planId=&fresh=1
       and writes one batch per plan (the Worker's /release-check reads one
       plan per batch). Order on Save: moves (create, fill on the other
       plans) → create → fill (ads and notes) → clear (ads, approvals,
       notes, the note under a new ad, the moved note) → splash → delete.
     · NEW IPPRevenue.goTo(slotId): opens Banners with that slot chosen
       and scrolled into view (ipp-publish v2.54's hold links).
     · .ipp-auto: this view seeds nothing on its own, so no edit here
       carries it; every gold tile is the user's.
     · Hardcoding: the note text rules before 124 are the Picker's
       (HC-P-PK50-3: whitespace folded, straight double quotes to curly);
       the /plans address rule is HC-P-PK50-1; HC-P-RV65-1 the English
       note words (same class as HC-P-RV1-3).
   Pairs ipp-revenue-v1.6.1.css (note card, Move to… panel). Needs
   ix-issue-data v1.0.75 (slot.note, blockFields.note, /plans). */
/* v1.6.4 (21 Oct 2026, 106 Gap Interview S10): SHORTER NEXT WORDS. The
   v1.6.3 lines were too long for a tile and got cut off (Jeff, on Banner
   13: "Next: pick an ad from the shelf on the r…"). The armed tile now
   reads "Next: pick an ad" (banner, splash) and "Next: pick a sponsor"
   (section); the shelf is on the same screen, so the words do not say
   where (HC-P-RV63-2 reworded). FILE constant corrected (v1.6.3 still
   said v1.6.2). CSS v1.6.0 unchanged. */
/* v1.6.3 (21 Oct 2026, 106 Gap Interview S9 · S5 rulings 7 and 8).
   7 · THE REVENUE SIDE REFUSES BEFORE THE FACT. A section may not be
       given a sponsor while one of its stories sits inside an Around
       Town group (S3 ruling 13; Layout and the Worker already refuse the
       other direction). inAroundTown() walks the saved slots by position:
       an opener kind (board.catalog opener: true, the same test as
       ipp-layout isOpener) opens a group that runs to the block whose
       endGroup is set. A section with a story inside one is drawn with a
       red note ("Story in Around Town: move it to its own tile on
       Layout"), cannot be armed, and placeSponsor() refuses it with the
       same sentence (HC-P-RV63-1). A section that already carries a
       sponsor keeps its Remove sponsor control so the way out stays open.
   8 · ARMED CARDS SAY WHAT COMES NEXT. The chosen tile's note reads
       "Next: pick an ad from the shelf on the right" (banner, splash) and
       "Next: pick a sponsor from the shelf on the right" (section), on
       every placement (HC-P-RV63-2, HX words).
   Everything else is v1.6.2. CSS v1.6.0 unchanged. */
/* ============================================================
   ipp-revenue-v1.3.js — Revenue view for the IPP · REVENUE LIGHT
   Companion stylesheet: ipp-revenue-v1.3.css
   Needs on the page: ipp-shell v1.11+ (IPP.board, the Revenue view),
   ix-tokens, ix-buttons, ix-form-controls (ix-revert), ix-info,
   ix-success-toast, ix-progress.
   Needs the Data Worker ix-issue-data v1.0.27+ (/plan-board answers
   adPool, adFields and splash) and Scenario 124 v2.18+ (op splash).

   v1.1 (IPP Build S7, 9 Oct 2026) — THE SPLASH TILE
     Finishes the 7 Oct ruling: Revenue picks the Splash ad as well as
     every banner.
       · The first tile is Splash, the same fixed size as a banner tile.
         Its picture is the portrait splash shape, shown whole.
       · Choose it (blue ring) and the shelf shows only ads that have a
         splash picture: the title's house splash, then customers.
       · Pick a customer's ad: it waits in gold like a banner pick.
         "Use house splash" puts this issue back on the title's house
         splash. Cancel reverts either one.
       · Where it is written: the three NEWSLETTER fields the splash page
         reads today (D228's interim bridge, HC-084): the ad's splash
         picture, its redirect link, and its customer's name (the ad's
         own name when it has no customer). House splash clears all
         three. Field names come from the board (splash.fields).
       · Saved through Scenario 124 op splash: { id: NEWSLETTER id,
         body, fImage }. The write is staged; the NEWSLETTER is not
         published here (206 publishes it on Compile, and the Data
         Worker reads staged). Green only when the picture read back
         matches. Then the page asks the Worker's /splash with fresh=1,
         so the splash page shows the change at once.
       · No NEWSLETTER for the plan, or the splash data missing: the
         tile says so and cannot be chosen. More than one NEWSLETTER:
         one Splash tile each, named with the issue.
       · Clone does not copy the splash (it is on the NEWSLETTER, not a
         slot), so a cloned issue starts on the house splash.

   v1.6.2 (106 Gap Interview S2, 18 Oct 2026) — THE SHELF SHOWS ONLY ADS
   OF THE SHAPE BEING PLACED (ruled by Jeff 18 Oct)
     · With a banner slot chosen, the shelf lists only ads that have a
       banner picture (banner-ad-link), and a customer appears only if
       at least one of their ads does. Splash already worked this way
       (v1.1: a splash picture). The ad counts next to each customer
       count the ads of that shape. "No banner picture" cards are gone
       because such ads are no longer listed.
     · New empty line when nothing on the shelf has a banner picture.
   Companion stylesheet ipp-revenue-v1.6.0.css unchanged.

   v1.6.1 (106 Gap Interview S2, 17 Oct 2026) — THE SHELF COMES BACK
   AFTER A PICK, AND THE NEXT SLOT SHOWS ITSELF (ruled by Jeff on
   WLN-901A while placing 122B's eight banners)
     · After an ad is picked for a banner, the Splash or a sponsor, the
       shelf returns to the customer list by itself ("← All customers"
       no longer needed between picks; the link stays for a drill-down
       the user leaves without picking).
     · The next empty slot was already chosen after a banner pick
       (v1.0 rule); it is now scrolled into view in the slots column so
       the blue ring is seen, not just set. No other change.
   Companion stylesheet ipp-revenue-v1.6.0.css unchanged.

   v1.6.0 (IPP Build S7, 10 Oct 2026) — N OF N: EVERY BANNER SLOT FILLED BEFORE PUBLISH
     Ruled 10 Oct (Jeff): "I always have to have n over n filled in order
     to move on to publish." Order of work is Picker → Revenue → Layout →
     Publish. On Revenue you fill every banner slot or delete the ones you
     won't use: default 12 means 12/12; add two and it is 14/14 or delete
     them. Filled means NOT EMPTY: a paid ad or a house ad both count.
     This REVERSES the v1.3.1 "an empty slot is not a problem" ruling.
     - bannersState(): any empty slot (not marked for delete) is 'needs',
       so the Banners tab shows the salmon dot until it reads N/N.
     - An empty tile's note reads "Fill or delete before Publish" (salmon)
       unless it is the chosen tile ("Pick an ad on the shelf").
     - NEW IPPRevenue.gate(): { loaded, total, filled, empty:[names],
       unsaved } over SAVED-and-pending state. Publish (v1.6) blocks
       Compile until loaded, empty is [] and unsaved is 0.
     - Fires ipp:revenue-gate whenever gate() changes, so Publish can
       redraw if it is on screen.
     Splash and Sponsors are NOT part of the gate (not ruled).
     Unapproved Clone ads still warn, not block (9 Oct ruling stands).

   v1.5.5 (IPP Build S7, 10 Oct 2026) — SHELF HEAD LIKE ALLOCATIONS, REAL SEARCH BOX
     Ruled 10 Oct:
     - The shelf head takes the Picker's "Allocations from Print" head:
       Fraunces 600 22px, one line, ellipsis. Classes ipp-rv-shelf-head /
       ipp-rv-shelf-title, styled to match ipp-al-head / ipp-al-title.
     - "Placing into <slot>" is gone. The chosen tile already says CHOSEN
       with a blue edge, so the line repeated it (and it was what showed
       "Recipe Corner" on Banners before the v1.5.4 fix). A line under the
       head appears only when it tells you something: "Locked: nothing can
       be placed." on a locked plan, or "Click a banner slot, then an ad."
       (Splash/Sponsors wording) when nothing is chosen.
     - The search box is the platform's ix-search (ix-form-controls
       v1.1.0): magnifier glyph, 36px, 1.5px border, 8px radius, the same
       control as the T-A header search. Built here with the same markup
       IxHeader.searchBox() writes; the input keeps .ipp-rv-search so the
       filter wiring is unchanged.

   v1.5.4 (IPP Build S7, 10 Oct 2026) — FILLED / SLOTS COUNT ON EACH TAB
     Ruled 10 Oct: each tab shows filled over total, e.g. BANNERS 4/12,
     SPLASH 0/1, SPONSORS 2/5. Counts follow what Save will produce, so
     adding a slot makes 4/12 read 4/13 straight away, and a slot marked
     for delete drops out of both numbers.
       Banners  — slots holding an ad (house ads count) / slots.
       Splash   — newsletters with a paid splash / newsletters. The house
                  splash is the fallback, so it does not count as filled.
       Sponsors — sections with a sponsor / sections.
     The salmon dot (v1.5.3) still sits after the count when a tab needs
     you. Counts use DM Mono, tabular figures, so the tab never resizes.
     FIX: switching to Banners from Sponsors left the shelf saying
     "Placing into <section name>" (the armed sponsor section carried
     over). openTab('banners') now re-arms on a slot whenever the armed
     key is a splash newsletter OR a sponsor section.
     CSS: .ipp-rv-count in ipp-revenue-v1.5.4.css.

   v1.5.3 (IPP Build S7, 10 Oct 2026) — A SALMON DOT WHEN A TAB NEEDS YOU
     Ruled 10 Oct: no green, no Ready. A tab shows a small salmon dot only
     when something on it needs attention: an ad copied by Clone waiting
     for approval, a failed save, a section whose blocks disagree on the
     sponsor, or Splash failing to load. Nothing shows in the normal case.
     Unsaved edits get no dot; the save bar already lists them across all
     three tabs. The dot carries a title ("Needs attention") for hover and
     screen readers. CSS: one rule, .ipp-rv-dot, in ipp-revenue-v1.5.3.css.

   v1.5.2 (IPP Build S7, 10 Oct 2026) — THE READY MARKS ARE GONE
     Ruled 10 Oct: with an empty slot a resting state (house ad), a
     "Revenue ready" that is green on an all-empty issue says nothing.
     Removed: the "Revenue ready / not ready" pill by the title, and the
     Ready / Unsaved / Not ready mark on each tab. The tabs read Banners ·
     Splash · Sponsors with nothing after them. readiness() and the
     ipp:revenue-ready event stay (they cost nothing and a later Publish
     interlock may want them), but nothing in this view paints from them.
     Pairs ipp-revenue-v1.5.1.css unchanged (the .ipp-rv-ready / .ipp-rv-mark
     rules are simply unused now). Nothing else changed.

   v1.5.1 (IPP Build S7, 10 Oct 2026) — THE SHELF IS PINNED RIGHT, FULL HEIGHT
     Standing rule (Jeff): the shelf is always pinned to the right edge
     and runs the full height of the working area. v1.0–v1.5 sat it
     beside the last tile column, so a gap opened on its right (the
     empty right rail copied from Layout) and it stopped short of the
     bottom.
     · The Revenue canvas no longer scrolls as a whole. Head and tabs
       stay put; below them the slots scroll on their own and the shelf
       stands at the right edge, top to bottom, its list scrolling inside.
     · The empty right rail is hidden on the Revenue view.
     · The tiles stay fixed size and fill from the left; the column count
       is whatever fits beside the shelf.
     · The shelf stays pinned down to one tile column beside it (it used
       to drop under the tiles below about 1400 px wide, which on a
       laptop meant always). Only narrower than one column does it go
       under.
     · Slot scroll position is kept across redraws, as the shelf's was.
     Pairs ipp-revenue-v1.5.1.css. Nothing else changed.

   v1.5 (IPP Build S7, 9 Oct 2026) — SECTION SPONSORS, THIS ISSUE ONLY
     Jeff, 9 Oct: every PubPlan assignment is for that issue. A sponsor
     set here is fixed for this issue; the franchise's standing sponsor
     is a different product, set elsewhere.
     · What it writes: asset-ad-sponsor (a CUSTOMERS reference, named by
       the plan data as adFields.sponsor) on every block of the section
       in this issue. That is the field 206 v1.44 already renders:
       sponsor name, and the sponsor's active banner (Data Worker
       v1.0.28 now looks sponsors up too), else the customer's default
       paid ad. So a sponsor is a customer, not an ad.
     · Which sections: the ones this issue's blocks sit in, as /plan-board
       answers slot.section (the article's section, else the design-json
       cascade, same as 206). One card per section, in issue order,
       fixed 260 x 300.
     · States: no sponsor is a resting state, not a fault. Not ready:
       a cloned sponsor waiting for approval, blocks of one section that
       disagree on their sponsor, a failed save.
     · Cap: IX_CONFIG.sponsorsMax via the plan data (HC-P-RV1-10). No
       cap when it is not set. No number is typed here.
     · Save writes each block through Scenario 124's fill/clear routes
       and reads each back (TOAST-TRUTH). No Make change.

   v1.4 (IPP Build S7, 9 Oct 2026) — ADD AND DELETE BANNER SLOTS
     Jeff, 9 Oct: banner count is variable (8 one week, 14 the next);
     the default layout seeds the usual set and the way you clear a slot
     is to delete it. The Lead is first; the rest are an unordered set
     with no hand-managed positions.
     · "+ Add a banner" tile at the end of the grid. It makes a gold New
       slot, chosen, so the next ad picked lands in it. Cancel drops it.
       What it makes comes from IX_CONFIG.addTypes.ad (HC-P-RV1-8): no
       block type, design or option id is typed here. Without that key
       there is no Add tile and the Banners band says so.
     · "Delete slot" on every saved slot. Gold, "Will be deleted on
       Save", Cancel puts it back. Deleting a cloned slot answers its
       approval. Deleting the Lead makes the next banner the Lead.
     · Save runs create → fill → clear → splash → delete through
       Scenario 124's existing routes, each read back (TOAST-TRUTH).
       A new slot's position is one past the last ad (HC-P-RV1-9),
       named and keyed like the Picker's (HC-P-IPP3-6).

   v1.3.1 (IPP Build S7, 9 Oct 2026) — EMPTY IS NOT A PROBLEM
     Jeff, 9 Oct: banner count is variable; an empty slot is a resting
     state, not a fault, and a slot is cleared by deleting it (as in the
     Picker). So an empty banner slot no longer makes Banners Not ready.
     Only a clone ad awaiting approval or a failed save does. The Lead is
     still first; the rest are an unordered set. (Adding and deleting
     banner slots from Revenue is a separate, agreed next step.)

   v1.3 (IPP Build S7, 9 Oct 2026) — TABS, AND THE TAB SAYS WHAT NEEDS YOU
     Jeff, 9 Oct: the banners are the work (12 to 14 an issue); Splash
     and sponsors are close to once-and-done, and will be filled for him
     once the applications feed them. So they must not sit above the
     banners and make him scroll. This replaces v1.2's one-scroll page.
       · Three tabs: Banners (opens first), Splash, Sponsors. The Lead
         banner stays inside Banners as the large card from v1.2.
       · Each tab carries its own state, so the header shows where the
         work is without opening anything:
             salmon  Not ready   something needs you: an empty banner
                                 slot, an ad copied by Clone and not yet
                                 approved, a save that failed, or no
                                 splash data for the issue
             gold    Unsaved     changes are waiting for Save
             green   Ready       nothing to do
         The tab says only that; the detail is on the tiles inside.
         Splash on the title's house splash is Ready.
       · Removed: the line under the title, the counts row, and the
         salmon "came over from the issue this one was cloned from" bar.
         The Banners tab's Not ready replaces all three.
       · Saving stays independent: Save sends whatever is waiting, on any
         tab, whether or not another tab still needs you.
       · Revenue as a whole is ready only when Banners and Splash are both
         Ready. The title row shows it, and the page tells others:
         IPPRevenue.readiness() answers { ready, banners, splash,
         sponsors }, and the event ipp:revenue-ready fires whenever that
         changes. Publish will read it later to decide whether its button
         is live (Jeff: the interlocks go in at the end, on Publish).
         Nothing here blocks anything yet.
       · Sponsors: the tab is in place and says it is not built. It does
         not count toward ready. Its build waits on two answers (this
         issue only, or the section's standing sponsor; and what a
         sponsor shows).

   v1.2 (IPP Build S7, 9 Oct 2026) — THE HERO ROW
     Jeff, 9 Oct: Splash gets ceremony; Lead gets ceremony too, a notch
     less; banners 2..N stay as they are. One scroll, no tabs.
       · A hero row sits above the banner grid: the Splash card (or one
         per NEWSLETTER) on the left, then the Lead banner card. Both are
         fixed size and taller than a banner tile: Splash 260 x 430 with
         a large portrait picture, Lead 534 x 430 with a wide banner
         picture (two banner columns plus the gap, so it lines up with
         the grid below).
       · Ceremony is in the card's header band, not its border, so the
         border colours keep meaning what they meant (blue chosen, gold
         waiting for Save, salmon needs approval, green saved, red
         failed). Splash: deep teal band. Lead: soft teal band.
       · Below the hero row, a "Banners" label, then Banner 2..N in the
         same fixed 260 x 236 tiles as before.
       · Too narrow for Splash and Lead side by side (under 808 px for
         one Splash): both stack at 534 wide, Splash on a wide dark bed,
         so no hole opens beside the Splash card. Under 534 px: Splash
         260 x 430, Lead 260 x 300.
       · Nothing about picking, the shelf, saving, Cancel or the save bar
         changes. Rotation (several ads per banner slot) and section
         sponsors are separate, later work.

   v1.0 (IPP Build S7, 9 Oct 2026) — FIRST BUILD, "REVENUE LIGHT"
     Ruled 9 Oct: the light version first, with no OBLIGATIONS. Ruled
     7 Oct: Revenue is the picker for every banner ad including the Lead
     Banner; see every Customer, click one, see their ads, pick, it
     slots in; order is set on Layout, not here; House ads are always
     available.

     WHAT IT SHOWS
       · Every banner slot of this plan (a slot whose asset type is
         "ad"), in position order. The first is the Lead banner, the
         rest Banner 2, Banner 3 … Each is one fixed-size tile.
       · The ad shelf: House ads first, then every customer with an ad
         for this title, then ads with no customer. Click a customer to
         see their ads. A search box finds a customer or an ad by name.
       · A salmon tile is an ad that came over on a clone and is waiting
         for you (needs-approval = yes). It says so and offers Approve.

     HOW PICKING WORKS
       · One slot is "chosen" at a time (blue ring). On open, the first
         empty slot is chosen. Click any tile to choose it instead.
       · Click an ad on the shelf: it goes into the chosen slot as a
         pending change (gold border), and the next empty slot is
         chosen, so a run of empty slots fills in a row.
       · Remove empties a slot. Approve keeps a cloned ad.
       · Every pending tile has its own small Cancel link. The save bar
         names every waiting change and has Cancel all and Save.
       · Pending picks survive moving around the tab, searching, and a
         board reload. They are dropped only by Cancel, a successful
         save, or the slot leaving the plan.
       · An ad with no banner picture shows, but cannot be placed.
       · An ad already in another slot says where. Placing it twice is
         allowed; the tile notes it.
       · A locked plan shows everything and changes nothing.

     HOW IT SAVES (Scenario 124, no Make change)
       fill   { id, assetField: adFields.ad, assetId }   new ad
       clear  { id, assetField: adFields.ad }            Remove
       clear  { id, assetField: adFields.approval }      Approve, and
              any new pick or Remove on a slot waiting for approval
       Field names come from the board (adFields), never typed here.
       A slot counts as saved only when every write for it read back
       what was sent (TOAST-TRUTH). Failed slots keep their pending
       change and say why. Then the board is read again, fresh.

     NOT IN THIS VERSION
       · OBLIGATIONS (what was sold). Comes after the light version.
       · Banner rotation (Jeff, 9 Oct: next build after the hero row;
         email takes the frozen first pick, the web spins on every
         refresh, no repeats within a slot).
       · Section sponsors (up to four). Needs a scoping note first.

   HARDCODED (provisional ids; the doc chat allocates)
     HC-P-RV1-1  Slot names "Lead banner" / "Banner N": the lead is the
                 lowest-position ad slot. Platform rule from the 7 Oct
                 ruling, not tenant data.
     HC-P-RV1-2  BATCH_URL_CEILING 1800 and BATCH_CHUNK 15, the same
                 values as the Picker (HC-P-IPP3-5).
     HC-P-RV1-3  English copy. Same class as HC-P-PROG-2. (v1.2 adds
                 the hero descriptions and the "Banners" label.)
     HC-P-RV1-5  (v1.1) What a paid splash writes: picture = the ad's
                 splash link, go = its redirect, name = its customer
                 (else the ad name). Closes with D228 / HC-084, when a
                 paid splash becomes an OBLIGATION.
     HC-P-RV1-6  (v1.2) Hero card sizes: Splash 260 x 430 (534 x 430
                 when stacked), Lead 534 x 430 (260 x 300 when narrow). Layout constants in this
                 file and the CSS, not tenant data. (v1.3: Splash
                 has its own tab, so the stacked case no longer occurs.)
     HC-P-RV1-7  (v1.3) What "ready" means: Banners ready = no ad
                 waiting for Clone approval, no failed
                 save, nothing unsaved. Splash ready = splash data read
                 and nothing unsaved or failed; house splash and
                 masthead-only both count. Sponsors do not count until
                 they are built. Platform rule, not tenant data; Publish
                 will gate on it.
   ============================================================ */
(function () {
  'use strict';

  var VERSION = '1.10.8';
  var FILE = 'ipp-revenue-v1.10.7.js';
  var BATCH_URL_CEILING = 1800, BATCH_CHUNK = 15;   // HC-P-RV1-2
  var HOUSE = '__house', NONE = '__none';

  var R = {
    pending: {},      // slotId -> { kind:'pick', adId } | { kind:'remove' } | { kind:'delete' } | v1.7.0 { kind:'keep' } | { kind:'cdel' } (clone Delete: empties the slot)
    sp: {},           // v1.1 NEWSLETTER id -> { kind:'pick', adId } | { kind:'house' } | v1.7.0 { kind:'keep' } | { kind:'house', clone:true }
    spFails: {},      // v1.1 NEWSLETTER id -> why
    fails: {},        // slotId -> why
    armed: null,      // slotId
    customer: null,   // shelf group key
    query: '',
    saving: false,
    armedOnce: false,
    tab: 'banners',   // v1.3 banners | splash | sponsors | house (v1.6.11)
    lastReady: null,  // v1.3 last readiness sent
    adds: [],         // v1.4 [{ key, position, saved }] new banner slots; v1.6.11 Add back adds house, designId, blockTypeHash, assetTypeHash
    seq: 0,           // v1.4
    spon: {},         // v1.5 sectionId -> { kind:'set', custId } | { kind:'clear' } | v1.7.0 { kind:'keep' } | { kind:'clear', clone:true }
    sponFails: {},    // v1.5 sectionId -> why
    notes: {},        // v1.6.5 slotId -> { text, saved }   a note typed, waiting (124 fill of blockFields.note)
    noteDels: {},     // v1.6.5 slotId -> { saved }         a saved note deleted on Save (124 clear)
    moves: {},        // v1.6.5 slotId -> { planIds, names, saved }  a saved note copied to those plans and taken off here
    root: null,
    side: 'cust',     // v1.7.5 the shelf switch: 'cust' | 'house'
    freshDone: false, // v1.7.5 the one fresh read when Revenue first opens
    done: {},         // v1.10.0 pill -> { on, sig } a Done tick changed, waiting
    skip: {},         // v1.10.0 franchise id -> true (skip an owed sponsor) | false (run it again), waiting
    doneFail: ''      // v1.10.0 why the Done ticks did not save
  };
  var MV = { key: '', sel: {}, plans: null, loading: false, error: '' };   // v1.6.5 the Move to… panel

  // ── board access ─────────────────────────────────────────────
  function board() { return (window.IPP && IPP.board && IPP.board.data()) || null; }
  function locked() { var b = board(); return !!(b && b.plan && b.plan.locked); }
  function fields() { var b = board(); return (b && b.adFields) || null; }
  function pool() { var b = board(); return (b && Array.isArray(b.adPool)) ? b.adPool : []; }
  function poolAd(id) { var p = pool(); for (var i = 0; i < p.length; i++) if (p[i].id === id) return p[i]; return null; }
  // v1.7.4 — an ADS row the page knows: the pool first, else a customer's current row (customers[].current)
  function adById(id) {
    if (!id) return null;
    var a = poolAd(id); if (a) return a;
    var x = cix().byAd[id]; if (!x) return null;
    return { id: id, name: x.row.name || '', customerId: x.cust.id, customer: x.cust.name || 'Customer', house: false,
             banner: x.shape === 'banner' ? (x.row.picture || null) : null, splash: x.shape === 'splash' ? (x.row.picture || null) : null,
             redirect: x.row.link || null, current: x.shape };   // v1.8.0: link from customers[].current (v1.0.159)
  }
  // ── v1.7.4 the title's customers and their current ads (ix-issue-data v1.0.151 customers[].current) ──
  var CUR_SHAPES = ['banner', 'sidebar', 'splash', 'text'];
  function custList() { var b = board(); return (b && Array.isArray(b.customers)) ? b.customers : null; }
  var CIX = { b: null, byAd: {}, byId: {}, byName: {} };
  function cix() {
    var b = board(); if (CIX.b === b && b) return CIX;
    CIX = { b: b, byAd: {}, byId: {}, byName: {} };
    (custList() || []).forEach(function (c) {
      CIX.byId[c.id] = c; CIX.byName[String(c.name || '').trim().toLowerCase()] = c;
      CUR_SHAPES.forEach(function (sh) { var r = c.current && c.current[sh]; if (r && r.id) CIX.byAd[r.id] = { cust: c, shape: sh, row: r }; });
    });
    return CIX;
  }
  function custById(id) { return id ? (cix().byId[id] || null) : null; }
  function curOf(c, shape) { var r = c && c.current && c.current[shape]; return (r && r.id) ? r : null; }   // HC-P-RV74-1
  // The customer behind an ADS row: the pool's customer, else the customer whose current row it is,
  // else (an old slot) the customer whose name the slot's asset carries.
  function custOfAd(id, nameHint) {
    if (!id) return null;
    var a = poolAd(id); if (a && a.customerId && custById(a.customerId)) return custById(a.customerId);
    var x = cix().byAd[id]; if (x) return x.cust;
    return nameHint ? (cix().byName[String(nameHint).trim().toLowerCase()] || null) : null;
  }
  var HELD_W = function (n) { return 'Held for ' + n + ' \u00b7 no banner yet'; };     // HC-P-RV74-2
  var NOSIDE_W = 'No sidebar yet', KEEPCUR_W = 'Keeps on Save as the current banner';
  // ── v1.7.0 what a clone copied (ix-issue-data v1.0.132 tokens) ──
  function toks(s) { return (s && Array.isArray(s.pending)) ? s.pending : []; }
  function hasTok(s, t) { return toks(s).indexOf(t) >= 0; }
  function waitsAd(s) { return !!s && !s.isNew && hasTok(s, 'ad') && !!(s.asset && s.asset.id); }              // HC-P-RV70-1
  function waitsHouse(s) { return !!s && !s.isNew && hasTok(s, 'house'); }
  function waitsSponsor(s) { return hasTok(s, 'sponsor') && !!(s.sponsor && s.sponsor.id); }
  function pubNl(id) { var p = (board() || {}).publish, l = p && Array.isArray(p.newsletters) ? p.newsletters : []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function nlPending(id) { var n = pubNl(id); return n && n.values && Array.isArray(n.values.clonePending) ? n.values.clonePending : []; }
  function spWaits(n) { return !!n && nlPending(n.id).indexOf('splash') >= 0; }
  // v1.7.2 — the sponsor confirmation on the plan's newsletter (ix-issue-data v1.0.134, HC-P-RV72-1)
  function planNlId() { var p = (board() || {}).publish, l = p && Array.isArray(p.newsletters) ? p.newsletters : []; return l.length ? l[0].id : ''; }
  function secKeyWaits(id) { var cp = nlPending(planNlId()); return cp.indexOf('sponsors') >= 0 || cp.indexOf('spon:' + id) >= 0; }
  function cpField() { var p = (board() || {}).publish; return (p && p.fields && p.fields.clonePending) || ''; }
  var KEEP_W = 'Keeps on Save', DEL_W = 'Deletes on Save', ACK_W = 'Copied by Clone. Keep or delete.', LAYOUT_W = 'Copied by Clone. Confirm on Layout.';   // HC-P-RV70-2
  function keepBtn(attr, id) { return '<button type="button" class="ix-revert ix-confirm-keep" ' + attr + '="' + esc(id) + '">Keep</button>'; }
  function delBtn(attr, id) { return '<button type="button" class="ix-revert ix-confirm-del" ' + attr + '="' + esc(id) + '">Delete</button>'; }
  function ackNote() { return ''; }                                     // v1.7.1: the pink and the links say it
  // Pink items still unanswered on this tab, and Keep all.
  function pinkItems() {
    var out = { banners: [], sections: [], splash: [] };
    adSlots().forEach(function (s) { if (!s.isNew && !isDel(s.id) && !R.pending[s.id] && after(s).ack) out.banners.push(s.id); });
    sections().forEach(function (x) { if (!R.spon[x.id] && sponAfter(x).ack) out.sections.push(x.id); });
    spList().forEach(function (n) { if (!R.sp[n.id] && spWaits(n)) out.splash.push(n.id); });
    return out;
  }
  // v1.7.4 — Keep on a copied banner: the customer's current banner when it differs from the copied row.
  function keepOf(s) {
    var id = s && s.asset && s.asset.id, cur = id ? curOf(custOfAd(id, s.asset.customer), 'banner') : null;
    return (cur && cur.id !== id) ? { kind: 'keep', adId: cur.id } : { kind: 'keep' };
  }
  function pinkCount() { var p = pinkItems(); return p.banners.length + p.sections.length + p.splash.length + fPinkList().length; }   // v1.8.0 Find items
  function keepAll() {
    if (locked() || R.saving) return;
    var p = pinkItems();
    p.banners.forEach(function (id) { R.pending[id] = keepOf(slotById(id)); delete R.fails[id]; });   // v1.7.4
    p.sections.forEach(function (id) { R.spon[id] = { kind: 'keep' }; delete R.sponFails[id]; });
    p.splash.forEach(function (id) { R.sp[id] = { kind: 'keep' }; delete R.spFails[id]; });
    fKeepAll();                                                    // v1.8.0
    render();
  }
  function adSlots() {
    var b = board(); if (!b || !Array.isArray(b.slots)) return [];
    return b.slots.filter(function (s) { return s.assetType === 'ad'; })
      .sort(function (a, c) { return (Number(a.position) || 0) - (Number(c.position) || 0); })
      .concat(R.adds.map(newSlot));                       // v1.4 new slots last
  }
  // ── v1.4 add and delete ──────────────────────────────────────
  var NEWK = 'new-';
  function isNew(k) { return typeof k === 'string' && k.indexOf(NEWK) === 0; }
  var NEWS = {};
  function newSlot(a) {
    var o = NEWS[a.key] || (NEWS[a.key] = { id: a.key, assetType: 'ad', isNew: true, asset: null, needsAck: false });
    o.position = a.position; return o;
  }
  function addOf(k) { for (var i = 0; i < R.adds.length; i++) if (R.adds[i].key === k) return R.adds[i]; return null; }
  function addType() { var b = board(); return (b && b.addTypes && b.addTypes.ad) || null; }   // HC-P-RV1-8
  function isDel(k) { var p = R.pending[k]; return !!(p && p.kind === 'delete'); }
  function newPosition() {                                   // HC-P-RV1-9
    var b = board(), used = {}, last = 0, maxAll = 0;
    ((b && b.slots) || []).forEach(function (s) {
      var n = Number(s.position) || 0; used[n] = 1; if (n > maxAll) maxAll = n;
      if (s.assetType === 'ad' && n > last) last = n; });
    ((b && b.loose) || []).forEach(function (l) { used[Number(l.position) || 0] = 1; });
    R.adds.forEach(function (a) { used[a.position] = 1; if (a.position > last) last = a.position; });
    var p = Math.floor(last || maxAll) + 1;
    while (used[p]) p++;
    return p;
  }
  function addBanner() {
    if (locked() || R.saving || !addType()) return;
    R.seq++;
    var k = NEWK + Date.now().toString(36) + '-' + R.seq;
    R.adds.push({ key: k, position: newPosition() });
    R.armed = k;
    render();
  }
  // ── v1.6.11 house ads ────────────────────────────────────────
  function houseData() { var b = board(); return (b && b.house && typeof b.house === 'object') ? b.house : null; }
  function houseKinds() { var h = houseData(); return h && Array.isArray(h.kinds) ? h.kinds : []; }
  function kindKey(k) { return String(k || '').trim().toLowerCase(); }
  function adKind(id) { var a = id ? adById(id) : null; return isHouseBanner(a) ? kindKey(a.houseKind) : ''; }
  function isHouseSlot(s) { return !!adKind(after(s).adId); }
  function houseSlotsOf(kind) { var k = kindKey(kind); return adSlots().filter(function (s) { return adKind(after(s).adId) === k; }); }
  function houseIn(kind) { return houseSlotsOf(kind).some(function (s) { return !isDel(s.id); }); }
  function houseLayoutRow(kind) {
    var h = houseData(), l = (h && Array.isArray(h.layout)) ? h.layout : [];
    for (var i = 0; i < l.length; i++) if (kindKey(l[i].kind) === kindKey(kind)) return l[i];
    return null;
  }
  function designName(id) {
    if (!id) return '';
    var dc = (board() || {}).designChoices || {}, out = '';
    Object.keys(dc).forEach(function (l) { (dc[l] || []).forEach(function (d) { if (d.id === id) out = d.name || ''; }); });
    return out;
  }
  function usedPositions() {
    var b = board(), used = {};
    ((b && b.slots) || []).forEach(function (s) { used[Number(s.position) || 0] = 1; });
    ((b && b.loose) || []).forEach(function (l) { used[Number(l.position) || 0] = 1; });
    R.adds.forEach(function (a) { used[a.position] = 1; });
    return used;
  }
  function freeFrom(p) { if (!p) return newPosition(); var used = usedPositions(); while (used[p]) p++; return p; }
  function addBack(kind) {
    if (locked() || R.saving) return;
    var k = houseKinds().filter(function (x) { return kindKey(x.kind) === kindKey(kind); })[0], row = houseLayoutRow(kind);
    if (!k || !row) return;
    R.seq++;
    var key = NEWK + Date.now().toString(36) + '-' + R.seq;
    R.adds.push({ key: key, position: freeFrom(Number(row.position) || 0), house: k.kind, designId: row.designId || '',
                  blockTypeHash: row.blockTypeHash || '', assetTypeHash: row.assetTypeHash || '' });
    R.pending[key] = { kind: 'pick', adId: k.defaultId };
    render();
  }
  function houseState() {
    var bad = false, wait = false;
    houseKinds().forEach(function (k) { houseSlotsOf(k.kind).forEach(function (s) {
      if (R.fails[s.id]) bad = true;
      var p = R.pending[s.id]; if ((p && !p.saved) || (s.isNew && !(addOf(s.id) || {}).saved)) wait = true; }); });
    return bad ? 'needs' : wait ? 'unsaved' : 'ready';
  }
  function houseRow(k) {
    var lk = locked(), slots = houseSlotsOf(k.kind), s = slots[0] || null;
    var p = s ? R.pending[s.id] : null, a = s ? after(s) : null, isN = !!(s && s.isNew), addRec = isN ? (addOf(s.id) || {}) : null;
    var adNow = a && a.adId ? adById(a.adId) : null;
    var ver = null; (k.versions || []).forEach(function (v) { if (a && v.id === a.adId) ver = v; });
    var words = (adNow && adNow.houseWords) || (ver && ver.words) || ((k.versions || [])[0] || {}).words || {};
    var del = !!(s && isDel(s.id)), row = houseLayoutRow(k.kind);
    var pend = !!((p && !p.saved) || (isN && !addRec.saved));
    var cls = ['ipp-rv-tile', 'is-house'];
    if (!s) cls.push('is-out', 'is-empty');
    if (pend) cls.push('is-pending');
    if ((p && p.saved) || (isN && addRec.saved)) cls.push('is-saved');
    if (s && R.fails[s.id]) cls.push('is-fail');
    if (del) cls.push('is-deleting');
    var where = '', note = '';
    if (s) where = (isN ? 'Position ' + s.position : slotName(s)) + ' \u00b7 ' + (designName(isN ? addRec.designId : s.design) || 'no design');
    if (s && R.fails[s.id]) note = '<span class="bad">Not saved: ' + esc(R.fails[s.id]) + '</span>';
    else if ((p && p.saved) || (isN && addRec.saved)) note = '<span class="ok">Saved</span>';
    else if (del) note = '<span class="gold">Comes out of this issue on Save</span>';
    else if (isN) note = '<span class="gold">Goes in at position ' + esc(s.position) + ' on Save</span>';
    else if (p && p.kind === 'pick') note = '<span class="gold">Version changes on Save</span>';
    else if (s && waitsHouse(s) && !p) note = '<span class="dim">' + LAYOUT_W + '</span>';   // v1.7.0 answered on Layout
    else if (slots.length > 1) note = '<span class="dim">Also in ' + esc(slots.slice(1).map(slotName).join(', ')) + '</span>';
    else if (!s) note = row ? '<span class="dim">Add back puts it at position ' + esc(freeFrom(Number(row.position) || 0)) + '</span>'
                           : '<span class="dim">Not in the Default Layout. Place it from the Banners shelf.</span>';
    var vers = '';
    if (s && !del && (k.versions || []).length > 1) {
      var savedId = s.asset && s.asset.id ? s.asset.id : null;
      vers = '<div class="ipp-rv-vers"><span class="ipp-rv-vers-lbl">Version</span>' + k.versions.map(function (v) {
        var on = a.adId === v.id, changed = on && v.id !== savedId && !isN;
        return '<button type="button" class="ix-chip ipp-rv-ver' + (changed ? ' ix-chip--changed' : (on ? ' is-on' : '')) + '"' +
          (lk || R.saving ? ' disabled' : '') + ' data-rv-hver="' + esc(s.id) + '" data-rv-hverad="' + esc(v.id) + '" title="' + esc(v.name) + '">' +
          esc(v.name) + '</button>';
      }).join('') + '</div>';
    }
    var acts = '';
    if (!lk && !R.saving) {
      if (!s) { if (row) acts += '<button type="button" class="ix-revert" data-rv-hadd="' + esc(k.kind) + '">Add back</button>'; }
      else if (isN) { if (!addRec.saved) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-cancel="' + esc(s.id) + '">Cancel</button>'; }
      else {
        if (!del) acts += '<button type="button" class="ix-revert ipp-rv-del" data-rv-del="' + esc(s.id) + '">Remove from this issue</button>';
        if (p && !p.saved) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-cancel="' + esc(s.id) + '">Cancel</button>';
      }
    }
    var prev = '<div class="ipp-rv-thumb ipp-rv-hprev">' + (words.headline
      ? '<b class="ipp-rv-hw-head">' + esc(words.headline) + '</b><span class="ipp-rv-hw-copy">' + esc(words.copy || '') + '</span>'
      : '<span>No words on this ad</span>') + '</div>';
    return '<div class="' + cls.join(' ') + '" data-rv-house="' + esc(k.kind) + '">' +
      tileHead(k.kind, 'House ad', false) + prev +
      '<div class="ipp-rv-who">' + esc(!s ? 'Not in this issue' : isN ? 'Added back' : del ? 'In this issue until Save' : 'In this issue') + '</div>' +
      '<div class="ipp-rv-what">' + (vers || esc(s ? where + (ver ? ' \u00b7 ' + ver.name : '') : '\u00a0')) + '</div>' +
      '<div class="ipp-rv-note">' + (vers && s ? '<span class="dim">' + esc(where) + (note ? ' \u00b7 ' : '') + '</span>' : '') + note + '</div>' +
      '<div class="ipp-rv-acts">' + acts + '</div></div>';
  }
  function houseBody() {
    if (!houseData()) return '<div class="ipp-rv-msg is-err">The plan data has no house ads section (house). The Data Worker must be v1.0.84 or later.</div>';
    var ks = houseKinds();
    if (!ks.length) return '<div class="ipp-rv-soon"><p class="ipp-rv-soon-title">This title has no house ads yet.</p>' +
      '<p>A house ad is an ADS record with a House Kind and this title in its TITLES-ADMIN field.</p></div>';
    var n = ks.filter(function (k) { return houseIn(k.kind); }).length;
    return '<div class="ipp-rv-body"><section class="ipp-rv-slots is-wide"><div class="ipp-rv-band"><span>House ads</span><b>' + n + ' of ' + ks.length + '</b>' +
      '<span class="ipp-rv-band-note">Taking one out is a normal choice.</span></div>' +
      '<div class="ipp-rv-grid is-house">' + ks.map(houseRow).join('') + '</div></section></div>';
  }

  // ── v1.5 section sponsors ────────────────────────────────────
  var SEC = 'sec:';
  function isSec(k) { return typeof k === 'string' && k.indexOf(SEC) === 0; }
  var NEXT = { ad: 'Next: pick an ad', sponsor: 'Next: pick a sponsor' };   // v1.6.3, HC-P-RV63-2; shorter v1.6.4
  var AT_WHY = 'Story in Around Town: move it to its own tile on Layout';   // v1.6.3, HC-P-RV63-1
  // v1.6.3 — the ids of the slots that sit inside an open group as the plan is saved (ruling 7)
  function catEntry(s) { var cat = (board() && board().catalog) || [], l = String((s && (s.blockType || s.blockLabel)) || ''); for (var i = 0; i < cat.length; i++) if ((cat[i].labels || []).indexOf(l) >= 0) return cat[i]; return null; }
  function isOpener(s) { var e = catEntry(s); return !!(e && e.opener === true); }
  function inGroupIds() {
    var b = board(), out = {}, open = false;
    ((b && b.slots) || []).slice().sort(function (x, y) { return (Number(x.position) || 0) - (Number(y.position) || 0); }).forEach(function (s) {
      if (isOpener(s)) { open = s.endGroup !== true; return; }
      if (!open) return;
      out[s.id] = true;
      if (s.endGroup === true) open = false;
    });
    return out;
  }
  function inAroundTown(x) { var g = inGroupIds(); return x.slots.some(function (s) { return s.assetType === 'article' && g[s.id]; }); }
  function sponField() { var F = fields(); return (F && F.sponsor) || null; }
  function sponsorsMax() { var b = board(); return (b && Number(b.sponsorsMax) > 0) ? Number(b.sponsorsMax) : null; }
  function sections() {
    var b = board(), by = {}, order = [];
    ((b && b.slots) || []).slice().sort(function (x, y) { return (Number(x.position) || 0) - (Number(y.position) || 0); })
      .forEach(function (s) {
        if (s.assetType === 'ad' || !s.section || !s.section.id) return;
        var id = s.section.id;
        if (!by[id]) { by[id] = { id: id, name: s.section.name || 'Section', slots: [], frId: s.section.franchiseId || null }; order.push(id); }   // v1.10.0 frId
        by[id].slots.push(s);
      });
    return order.map(function (id) {
      var x = by[id], cur = {}, names = {};
      x.slots.forEach(function (s) { var k = s.sponsor && s.sponsor.id ? s.sponsor.id : ''; cur[k] = (cur[k] || 0) + 1; if (k) names[k] = s.sponsor.name || 'a customer'; });
      var ks = Object.keys(cur);
      x.mixed = ks.length > 1;
      x.current = ks.length === 1 && ks[0] ? ks[0] : null;
      x.counts = cur; x.names = names;
      x.ack = x.slots.some(waitsSponsor) || secKeyWaits(id);      // v1.7.0 the sponsor token; v1.7.2 the newsletter's sponsor key
      return x;
    });
  }
  function secById(id) { var l = sections(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function sponAfter(x) {
    var p = R.spon[x.id];
    if (p && p.kind === 'set') return { cust: p.custId, ack: false, mixed: false };
    if (p && p.kind === 'clear') return { cust: null, ack: false, mixed: false };
    return { cust: x.current, ack: x.ack && !(p && p.kind === 'keep'), mixed: x.mixed };
  }
  function custName(id) {
    var cc = custById(id); if (cc && cc.name) return cc.name;                 // v1.7.4
    var p = pool(); for (var i = 0; i < p.length; i++) if (p[i].customerId === id) return p[i].customer || 'Customer';
    var l = sections(); for (var j = 0; j < l.length; j++) if (l[j].names[id]) return l[j].names[id];
    return 'Customer';
  }
  function custPic(id) {                                                      // v1.7.4: the customer's current banner
    var cur = curOf(custById(id), 'banner');
    return cur && cur.picture ? cur.picture : '';
  }
  function sponCustomers() {                                                 // v1.7.4: the title's customers (customers[])
    var l = custList();
    if (!l) {                                                                // older Worker: the v1.7.3 rule
      var seen = {}, out = [];
      pool().forEach(function (a) { if (!a.house && a.customerId && !seen[a.customerId]) { seen[a.customerId] = 1; out.push({ id: a.customerId, name: a.customer || 'Customer' }); } });
      return out.sort(function (x, y) { return x.name.localeCompare(y.name); });
    }
    return l.map(function (c) { return { id: c.id, name: c.name || 'Customer' }; }).sort(function (x, y) { return x.name.localeCompare(y.name); });
  }
  function sponsoredCount(exceptId) {
    return sections().filter(function (x) { return x.id !== exceptId && sponAfter(x).cust; }).length;
  }
  function sponWhere(custId, exceptId) {
    return sections().filter(function (x) { return x.id !== exceptId && sponAfter(x).cust === custId; }).map(function (x) { return x.name; });
  }
  function sponWaiting() { return Object.keys(R.spon).filter(function (k) { return !R.spon[k].saved; }); }
  function sponsorsState() {
    var l = sections();
    var needs = l.some(function (x) { var a = sponAfter(x); return a.ack || a.mixed || R.sponFails[x.id]; });
    if (needs) return 'needs';
    return (sponWaiting().length || skipChanges().length) ? 'unsaved' : 'ready';   // v1.10.0 skips
  }
  function placeSponsor(custId) {
    if (locked() || R.saving) return;
    if (isFr(R.armed)) {                                                      // v1.10.0 a franchise row with no sale, or a plain section
      var fr = frRow(R.armed.slice(FR.length)); if (!fr || fr.sale || !fr.secs.length) return;
      if (fr.inAt) { toast(AT_WHY + '.', 'err'); return; }
      var cap0 = sponsorsMax();
      if (cap0 && !fr.cust && sponsoredCount(null) + fr.secs.length > cap0) { toast('This issue takes at most ' + cap0 + ' section sponsor' + (cap0 === 1 ? '' : 's') + '. Remove one first.', 'err'); return; }
      fr.secs.forEach(function (x) { delete R.sponFails[x.id]; if (x.current === custId && !x.mixed && !x.ack) delete R.spon[x.id]; else R.spon[x.id] = { kind: 'set', custId: custId }; });
      R.customer = null; render(); return;
    }
    if (!isSec(R.armed)) return;
    var x = secById(R.armed.slice(SEC.length)); if (!x) return;
    if (inAroundTown(x)) { toast(AT_WHY + '.', 'err'); return; }          // v1.6.3: refused at the action (ruling 7)
    var cap = sponsorsMax();
    if (cap && !sponAfter(x).cust && sponsoredCount(x.id) >= cap) { toast('This issue takes at most ' + cap + ' section sponsor' + (cap === 1 ? '' : 's') + '. Remove one first.', 'err'); return; }
    delete R.sponFails[x.id];
    if (x.current === custId && !x.mixed && !x.ack) delete R.spon[x.id];
    else R.spon[x.id] = { kind: 'set', custId: custId };
    R.customer = null;                          // v1.6.1
    render();
  }
  function sponTile(x) {
    var p = R.spon[x.id], a = sponAfter(x), lk = locked(), key = SEC + x.id;
    var cls = ['ipp-rv-tile', 'is-sponsor'];
    if (R.armed === key) cls.push('is-armed');
    if (p && !p.saved) cls.push('is-pending');
    if (p && p.saved) cls.push('is-saved');
    if (a.ack || a.mixed) cls.push('is-ack');
    if (a.ack) cls.push('ix-confirm');                                   // v1.7.0
    if (!a.cust) cls.push('is-empty');
    if (R.sponFails[x.id]) cls.push('is-fail');
    var inAt = inAroundTown(x); if (inAt) cls.push('is-at');               // v1.6.3
    var pic = a.cust ? custPic(a.cust) : '';
    var n = x.slots.length;
    var note;
    if (R.sponFails[x.id]) note = '<span class="bad">Not saved: ' + esc(R.sponFails[x.id]) + '</span>';
    else if (inAt && !(p && p.kind === 'clear')) note = '<span class="dim">In Around Town, so no sponsor this issue</span>';   // v1.6.9: information, not a fault (HC-P-RV69-1)
    else if (p && p.saved) note = '<span class="ok">Saved</span>';
    else if (p && p.kind === 'set') {
      var dup = sponWhere(p.custId, x.id);
      note = '<span class="gold">' + (dup.length ? 'New sponsor, also on ' + esc(dup.join(', ')) : 'New sponsor, waiting for Save') + '</span>';
    }
    else if (p && p.kind === 'clear') note = '<span class="gold">' + (p.clone ? DEL_W : 'Sponsor removed on Save') + '</span>';
    else if (p && p.kind === 'keep') note = '<span class="gold">' + KEEP_W + '</span>';   // v1.7.0
    else if (a.mixed) note = '<span class="ack">Blocks disagree: ' + esc(Object.keys(x.counts).map(function (k) {
        return (k ? x.names[k] : 'none') + ' on ' + x.counts[k]; }).join(', ')) + '. Pick one to set them all.</span>';
    else if (a.ack) note = ackNote();                                     // v1.7.0
    else if (a.cust) note = '<span class="dim">Sponsors this section in this issue</span>';
    else note = R.armed === key && !lk ? '<span class="dim">' + NEXT.sponsor + '</span>' : '<span class="dim">No sponsor</span>';
    var acts = '';
    if (!lk && !R.saving) {
      var pp = p && p.saved ? null : p;
      if (a.ack && !pp) acts += keepBtn('data-rv-sponkeep', x.id) + (a.cust || a.mixed ? delBtn('data-rv-spondel', x.id) : '');   // v1.7.0; v1.7.2 no Delete when there is no sponsor
      else if (pp && pp.kind === 'keep') acts += delBtn('data-rv-spondel', x.id);
      else if (pp && pp.kind === 'clear' && pp.clone) acts += keepBtn('data-rv-sponkeep', x.id);
      else if ((a.cust || a.mixed) && !(pp && pp.kind === 'clear')) acts += '<button type="button" class="ix-revert" data-rv-sponclear="' + esc(x.id) + '">Remove sponsor</button>';
      if (pp) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-sponcancel="' + esc(x.id) + '">Cancel</button>';
    }
    return '<div class="' + cls.join(' ') + '" data-rv-sec="' + esc(x.id) + '"' + (inAt ? ' data-rv-noarm="1"' : '') + (lk || inAt ? '' : ' tabindex="0" role="button"') + ' title="' + esc(x.name) + '">' +
      tileHead(x.name, n + ' block' + (n === 1 ? '' : 's') + ' in this issue', R.armed === key) +
      '<div class="ipp-rv-thumb">' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy">'
        : '<span>' + (a.cust ? 'No current banner' : 'No sponsor') + '</span>') + '</div>' +
      '<div class="ipp-rv-who">' + esc(a.cust ? custName(a.cust) : '\u00a0') + '</div>' +
      '<div class="ipp-rv-what">' + esc(a.cust ? 'Section sponsor' : '\u00a0') + '</div>' +
      '<div class="ipp-rv-note">' + note + '</div>' +
      '<div class="ipp-rv-acts">' + acts + '</div></div>';
  }
  function sponShelfList() {
    var cs = sponCustomers();
    if (!cs.length) return '<div class="ipp-rv-empty">No customer is tied to this title yet, so there is no one to offer as a sponsor.</div>';
    var q = R.query.trim().toLowerCase();
    if (q) cs = cs.filter(function (c) { return c.name.toLowerCase().indexOf(q) >= 0; });
    if (!cs.length) return '<div class="ipp-rv-empty">Nothing matches \u201c' + esc(R.query) + '\u201d.</div>';
    var ar = isFr(R.armed) ? frRow(R.armed.slice(FR.length)) : null, can = !!(ar && !ar.sale && ar.secs.length) && !locked() && !R.saving;   // v1.10.0
    return cs.map(function (c) {
      var pic = custPic(c.id), w = frRows().filter(function (r) { return (!ar || r.key !== ar.key) && r.secs.length && r.cust === c.id; }).map(function (r) { return r.name; });
      return '<button type="button" class="ipp-rv-ad ipp-rv-spcust" data-rv-spon="' + esc(c.id) + '"' + (can ? '' : ' disabled') + '>' +
        '<span class="ipp-rv-ad-pic">' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy">' : '<span>No current banner</span>') + '</span>' +
        '<span class="ipp-rv-ad-text"><span class="n">' + esc(c.name) + '</span><span class="m">Customer</span>' +
        (w.length ? '<em>Sponsoring ' + esc(w.join(', ')) + '</em>' : '') + '</span></button>';
    }).join('');
  }
  // v1.10.0 — one row per franchise the title sells (rulings 4 and 9); the old section tiles (sponTile) are no longer drawn
  function sponBody() {
    if (!sponField()) return '<div class="ipp-rv-msg is-err">The plan data does not name the sponsor field (adFields.sponsor). The Data Worker must be v1.0.28 or later.</div>';
    var rows = frRows(), inI = rows.filter(function (r) { return r.secs.length; }), out = rows.filter(function (r) { return !r.secs.length; });
    var cap = sponsorsMax(), live = inI.filter(function (r) { return r.cust; }).length;
    var none = inI.length ? '' : '<div class="ipp-rv-obnote">No block in this issue has a section yet, so no sponsor runs in it. A block\u2019s section comes from its article, or from the title\u2019s design settings.</div>';
    return '<div class="ipp-rv-body"><section class="ipp-rv-slots"><div class="ipp-rv-band"><span>Sponsors</span><b>' + live + (cap ? ' of ' + cap : '') + '</b>' +
      '<span class="ipp-rv-band-note">Every franchise the title sells. A sponsor with a send still owed this month comes ticked. Untick to skip this issue.</span></div>' +
      obNote() + none + '<div class="ipp-rv-grid is-sponsors">' + inI.map(frTile).join('') +
      (out.length ? '<div class="ipp-rv-frdiv">Not in this issue \u00b7 information only</div>' + out.map(frTile).join('') : '') + '</div></section>' + shelf() + '</div>';
  }
  function obNote() {
    if (OB.state === 'idle' || OB.state === 'loading') return '<div class="ipp-rv-obnote">Reading what was sold\u2026</div>';
    if (OB.state === 'off' || OB.state === 'err') return '<div class="ipp-rv-obnote is-bad">' + esc(OB.error) + '</div>';
    return OB.frsErr ? '<div class="ipp-rv-obnote is-bad">' + esc(OB.frsErr) + '</div>' : '';
  }

  function dropAdd(k) {
    R.adds = R.adds.filter(function (a) { return a.key !== k; });
    delete NEWS[k]; delete R.pending[k]; delete R.fails[k];
    if (R.armed === k) R.armed = nextEmpty(null);
  }
  function slotById(id) { var l = adSlots(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function slotName(s) {                                   // HC-P-RV1-1
    var l = adSlots(), i = l.indexOf(s);
    return i === 0 ? 'Lead banner' : 'Banner ' + (i + 1);
  }
  // ── v1.6.5 notes on empty ad slots ────────────────────────────────
  function noteField() { var b = board(); return (b && b.blockFields && b.blockFields.note) || ''; }
  function savedNote(s) { return (s && s.note) ? String(s.note) : ''; }
  function noteNow(id) { var s = slotById(id); if (R.notes[id]) return R.notes[id].text; return R.noteDels[id] ? '' : savedNote(s); }
  function noteSnip(t) { t = String(t || '').trim(); return t.length > 40 ? t.slice(0, 38) + '\u2026' : t; }
  // HC-P-PK50-3: what 124 is sent. One line, single spaces, curly double quotes.
  function noteWire(t) { return String(t || '').replace(/\s+/g, ' ').trim().replace(/"([^"]*)"/g, '\u201c$1\u201d').replace(/"/g, '\u201d'); }
  function noteDirty(id) { var s = slotById(id); return !!R.notes[id] && !R.notes[id].saved && noteWire(R.notes[id].text) !== noteWire(savedNote(s)); }
  // A slot is noted when it will be empty after Save, is not leaving, and a note sits on it (saved or typed).
  function isNoted(s) { return !!s && !s.isNew && !isDel(s.id) && !after(s).adId && !!(R.notes[s.id] || R.noteDels[s.id] || R.moves[s.id] || noteNow(s.id)); }
  function noteWaiting() {
    var ks = {};
    Object.keys(R.notes).forEach(function (k) { if (noteDirty(k) && slotById(k)) ks[k] = 1; });
    Object.keys(R.noteDels).forEach(function (k) { if (!R.noteDels[k].saved && slotById(k)) ks[k] = 1; });
    Object.keys(R.moves).forEach(function (k) { if (!R.moves[k].saved && slotById(k)) ks[k] = 1; });
    return Object.keys(ks);
  }
  function plansUrl() {   // HC-P-PK50-1
    var w = window.PP_WEBHOOKS || {};
    if (w.plans) return String(w.plans);
    var b = String(w.planBoard || '').split('?')[0];
    return b.indexOf('/plan-board') >= 0 ? b.replace('/plan-board', '/plans') : '';
  }
  function titleAdminId() { var b = board(); return String((b && b.plan && (b.plan.titleAdminId || b.plan.titleId)) || ''); }
  function setNote(id, text) {
    if (locked() || R.saving) return;
    if (!noteField()) { toast('This plan cannot hold a note: the plan data does not name the note field (blockFields.note, Data Worker v1.0.75). Nothing was changed.', 'err'); return; }
    var s = slotById(id);
    delete R.noteDels[id]; delete R.moves[id]; delete R.fails[id];
    if (noteWire(text) === noteWire(savedNote(s))) delete R.notes[id];   // back to what is saved: nothing to write
    else R.notes[id] = { text: String(text || '') };
  }
  function addNote(id) {
    if (locked() || R.saving) return;
    if (!noteField()) { setNote(id, ''); return; }
    var s = slotById(id); if (!s || s.isNew || isDel(id) || after(s).adId) return;
    R.notes[id] = { text: '' };
    render();
    var box = canvas() && canvas().querySelector('[data-rv-note="' + id + '"]'); if (box) box.focus();
  }
  function delNote(id) {
    if (locked() || R.saving) return;
    var s = slotById(id);
    delete R.notes[id]; delete R.moves[id]; delete R.fails[id];
    if (s && savedNote(s)) R.noteDels[id] = { saved: false };
    if (R.armed === id) R.armed = nextEmpty(id);
    render();
  }
  function cancelNote(id) {
    delete R.notes[id]; delete R.noteDels[id]; delete R.moves[id]; delete R.fails[id];
    render();
  }
  function setMove(id, planIds, names) {
    var s = slotById(id);
    if (!s || !savedNote(s)) { toast('Save the note first; Move to\u2026 works on a saved note.', 'info'); return; }
    delete R.notes[id]; delete R.noteDels[id]; delete R.fails[id];
    R.moves[id] = { planIds: planIds.slice(), names: names.slice(), saved: false };
    if (R.armed === id) R.armed = nextEmpty(id);
    render();
  }
  // v1.6.5 — the note card is the tile.
  function noteTile(s, hero) {
    var id = s.id, saved = savedNote(s), lk = locked(), p = R.pending[id];
    var cls = ['ipp-rv-tile', 'is-note', 'is-empty'];
    if (hero) cls.push('is-hero', 'is-lead');
    if (R.armed === id) cls.push('is-armed');
    if (R.fails[id]) cls.push('is-fail');
    var body, word, acts = '';
    if (R.noteDels[id]) {
      cls.push(R.noteDels[id].saved ? 'is-saved' : 'is-pending');
      body = '<div class="ipp-rv-notetext is-gone">' + esc(saved) + '</div>';
      word = R.fails[id] ? '<span class="bad">Not saved: ' + esc(R.fails[id]) + '</span>' : R.noteDels[id].saved ? '<span class="ok">Saved</span>' : '<span class="gold">Note deletes on Save</span>';
      if (!lk && !R.saving && !R.noteDels[id].saved) acts = '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-notecancel="' + esc(id) + '">Keep this note</button>';
    } else if (R.moves[id]) {
      var mv = R.moves[id];
      cls.push(mv.saved ? 'is-saved' : 'is-pending');
      body = '<div class="ipp-rv-notetext is-gone">' + esc(saved) + '</div>';
      word = R.fails[id] ? '<span class="bad">Not saved: ' + esc(R.fails[id]) + '</span>' : mv.saved ? '<span class="ok">Saved</span>' : '<span class="gold">Moves on Save to ' + esc(mv.names.join(', ')) + '</span>';
      if (!lk && !R.saving && !mv.saved) acts = '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-notecancel="' + esc(id) + '">Cancel the move</button>';
    } else {
      var text = noteNow(id), dirty = noteDirty(id), done = !!(R.notes[id] && R.notes[id].saved);
      if (dirty) cls.push('is-pending'); else if (done) cls.push('is-saved'); else cls.push('is-held');
      body = '<textarea class="ipp-rv-notebox" data-rv-note="' + esc(id) + '" rows="4" maxlength="500" placeholder="What this slot is for"' + (lk || R.saving ? ' readonly' : '') + '>' + esc(text) + '</textarea>';
      word = R.fails[id] ? '<span class="bad">Not saved: ' + esc(R.fails[id]) + '</span>'
        : done ? '<span class="ok">Saved</span>'
        : dirty ? '<span class="gold">' + (saved ? 'Note changes on Save' : 'Note holds this slot on Save') + '</span>'
        : R.armed === id && !lk ? '<span class="dim">' + NEXT.ad + '</span>'
        : '<span class="dim">Note holds this slot</span>';
      if (!lk && !R.saving && !done) {
        acts = '<button type="button" class="ix-revert ipp-rv-notelink" data-rv-notefill="' + esc(id) + '">Fill this slot</button>' +
          (saved && !dirty ? '<button type="button" class="ix-revert ipp-rv-notelink" data-rv-notemove="' + esc(id) + '">Move to\u2026</button>' : '') +
          '<button type="button" class="ix-revert ipp-rv-del" data-rv-notedel="' + esc(id) + '">Delete</button>' +
          (dirty ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-notecancel="' + esc(id) + '">' + (saved ? 'Back to the saved note' : 'Drop this note') + '</button>' : '');
      }
    }
    return '<div class="' + cls.join(' ') + '" data-rv-slot="' + esc(id) + '"' + (lk ? '' : ' tabindex="0" role="button"') +
      ' title="' + esc(slotName(s) + ': note') + '">' +
      tileHead(slotName(s), hero ? 'First banner in the issue' : '', R.armed === id) +
      '<div class="ipp-rv-notehead">Note</div>' + body +
      '<div class="ipp-rv-note" data-rv-noteword>' + word + '</div>' +
      '<div class="ipp-rv-acts ipp-rv-noteacts">' + acts + '</div></div>';
  }
  // ── v1.6.5 the Move to… panel ───────────────────────────────────
  function mvEl() { var c = canvas(); return c ? c.querySelector('.ipp-rv-move') : null; }
  function openMove(id) {
    if (locked() || R.saving) return;
    var s = slotById(id); if (!s || !savedNote(s)) return;
    MV.key = id; MV.sel = {};
    if (!MV.plans && !MV.loading) loadPlans();
    renderMove();
  }
  function closeMove() { MV.key = ''; MV.sel = {}; var el = mvEl(); if (el) el.remove(); }
  function loadPlans() {
    var url = plansUrl(), ta = titleAdminId();
    if (!url) { MV.error = 'The plans address is not known (PP_WEBHOOKS.plans or planBoard).'; renderMove(); return; }
    if (!ta) { MV.error = 'This plan has no title (TITLES-ADMIN) to list plans for.'; renderMove(); return; }
    MV.loading = true; MV.error = '';
    fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta), { method: 'GET', credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (j) { MV.loading = false; if (!j || j.ok === false) throw new Error((j && j.error) || 'the plans answer was not ok'); MV.plans = j.plans || []; renderMove(); },
            function (e) { MV.loading = false; MV.error = 'Could not read this title\u2019s plans: ' + ((e && e.message) || e); renderMove(); });
  }
  function movePlanRows() {
    var b = board(), me = b && b.plan ? b.plan.id : '', today = new Date().toISOString().slice(0, 10);
    return (MV.plans || []).filter(function (p) { return p.id !== me && !p.locked && String(p.date || '').slice(0, 10) >= today; })
      .sort(function (a, c) { return String(a.date || '').localeCompare(String(c.date || '')) || String(a.name).localeCompare(String(c.name)); });
  }
  function renderMove() {
    var c = canvas(); if (!c || !MV.key) return;
    var s = slotById(MV.key); if (!s || !savedNote(s)) { closeMove(); return; }
    var tile = c.querySelector('[data-rv-slot="' + MV.key + '"]'); if (!tile) { closeMove(); return; }
    var el = mvEl();
    if (!el) { el = document.createElement('div'); el.className = 'ipp-rv-move'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Move this note to other plans'); c.appendChild(el); }
    var body;
    if (MV.error) body = '<div class="ipp-rv-empty is-bad">' + esc(MV.error) + '</div>';
    else if (MV.loading || !MV.plans) body = '<div class="ipp-rv-empty">Reading this title\u2019s plans\u2026</div>';
    else {
      var rows = movePlanRows();
      body = rows.length ? '<div class="ipp-rv-move-list">' + rows.map(function (p) {
        var d = String(p.date || '').slice(0, 10), when = d ? new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
        return '<label class="ix-picker-option ipp-rv-move-opt"><input type="checkbox" data-rv-mvplan="' + esc(p.id) + '"' + (MV.sel[p.id] ? ' checked' : '') + '>' +
          '<span class="t">' + esc(p.name || 'Plan') + '</span>' + (when ? '<span class="ix-picker-option-meta">' + esc(when) + (p.open === false ? ' \u00b7 not open' : '') + '</span>' : '') + '</label>';
      }).join('') + '</div>' : '<div class="ipp-rv-empty">No other unlocked plan for this title is dated today or later.</div>';
    }
    var n = Object.keys(MV.sel).filter(function (k) { return MV.sel[k]; }).length;
    el.innerHTML = '<div class="ipp-rv-move-head"><b>Move this note to\u2026</b><button type="button" class="ix-revert" data-rv-mvclose>Close</button></div>' +
      '<div class="ipp-rv-move-cur">\u201c' + esc(noteSnip(savedNote(s))) + '\u201d</div>' + body +
      '<div class="ipp-rv-move-foot"><span class="ipp-rv-move-note">Goes into each plan\u2019s lowest open banner slot and leaves this one.</span>' +
      '<button type="button" class="ix-btn ix-btn--primary" data-rv-mvgo' + (n ? '' : ' disabled') + '>Move' + (n ? ' to ' + n + ' plan' + (n === 1 ? '' : 's') : '') + '</button></div>';
    // sit the panel over the tile's top left corner, inside the canvas
    var cr = c.getBoundingClientRect(), tr = tile.getBoundingClientRect();
    el.style.left = Math.max(8, tr.left - cr.left + c.scrollLeft) + 'px';
    el.style.top = Math.max(8, tr.top - cr.top + c.scrollTop) + 'px';
  }
  // v1.6.5 — ipp-publish's hold links: open Banners with this slot chosen.
  function goTo(slotId) {
    if (window.IPP && typeof IPP.show === 'function') { try { IPP.show('revenue'); } catch (e) {} }
    mount();
    var fsl = null; findSlots().forEach(function (x) { if (x.id === slotId) fsl = x; });
    if (fsl) { if (R.tab !== 'text') { R.tab = 'text'; R.customer = null; R.query = ''; R.armed = null; } render(); return; }   // v1.8.0 a Find block opens Text ads
    if (R.tab !== 'banners') { R.tab = 'banners'; R.customer = null; R.query = ''; }
    if (!locked() && slotById(slotId)) R.armed = slotId;
    render();
    showArmed();
  }

  // ── v1.1 splash access ───────────────────────────────────────
  var SP = 'sp:';
  function spBoard() { var b = board(); return (b && b.splash) || null; }
  function spList() { var s = spBoard(); return s && Array.isArray(s.newsletters) ? s.newsletters : []; }
  function isSp(k) { return typeof k === 'string' && k.indexOf(SP) === 0; }
  function spById(id) { var l = spList(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function spOfKey(k) { return isSp(k) ? spById(k.slice(SP.length)) : null; }
  function spName(n) { return spList().length > 1 ? 'Splash \u00b7 ' + (n.name || 'issue') : 'Splash'; }
  function houseSp() { var s = spBoard(); return (s && s.house) || null; }
  function adBySplash(img) {
    if (!img) return null;
    var p = pool(); for (var i = 0; i < p.length; i++) if (p[i].splash === img && !p[i].house) return p[i];
    var l = custList() || [];                                                 // v1.7.4 a current splash not in the pool
    for (var j = 0; j < l.length; j++) { var cs = curOf(l[j], 'splash'); if (cs && cs.picture === img) return adById(cs.id); }
    return null;
  }
  // What a Splash tile will show after Save.
  function spAfter(n) {
    var p = R.sp[n.id], h = houseSp();
    if (p && p.kind === 'pick') { var a = adById(p.adId); return { mode: 'paid', ad: a, image: a ? a.splash : null, name: a ? (a.customer || a.name) : '' }; }
    if (p && p.kind === 'house') return h ? { mode: 'house', ad: null, image: h.image, name: h.name } : { mode: 'none' };
    var c = n.current || {};
    if (n.source === 'paid') return { mode: 'paid', ad: adBySplash(c.image), image: c.image, name: c.name || '' };
    return h ? { mode: 'house', ad: null, image: h.image, name: h.name } : { mode: 'none' };
  }
  function spWaiting() { return spList().map(function (n) { return n.id; }).filter(function (id) { return R.sp[id] && !R.sp[id].saved; }); }
  function mode() { return isSp(R.armed) ? 'splash' : 'banner'; }
  function picOf(a, m) { return m === 'splash' ? a.splash : a.banner; }
  function isHouseBanner(a) { return !!(a && a.house && String(a.houseKind || '').toLowerCase() !== 'splash'); }   // v1.6.10
  // The shelf for the Splash tile: ads with a splash picture, and of
  // the house ads only the one the splash page would use.
  function poolFor(m) {
    if (m !== 'splash') return pool().filter(function (a) { return !!a.banner || isHouseBanner(a); });   // v1.6.2: banner shape only; v1.6.10: house ads always
    var h = houseSp();
    return pool().filter(function (a) { return !!a.splash && (!a.house || (h && h.id === a.id)); });
  }

  // What the slot will hold after Save.
  function after(s) {
    var p = R.pending[s.id];
    if (p && p.kind === 'pick') return { adId: p.adId, ack: false };
    if (p && p.kind === 'remove') return { adId: null, ack: false };
    if (p && p.kind === 'delete') return { adId: s.asset && s.asset.id ? s.asset.id : null, ack: false, del: true };   // v1.4
    if (p && p.kind === 'cdel') return { adId: null, ack: false };                     // v1.7.0 clone Delete empties the slot
    if (p && p.kind === 'keep' && p.adId) return { adId: p.adId, ack: false };         // v1.7.4 Keep takes the current banner
    var id = s.asset && s.asset.id ? s.asset.id : null;
    return { adId: id, ack: waitsAd(s) && !(p && p.kind === 'keep') };                 // v1.7.0 the ad token
  }
  function isEmptyAfter(s) { return !after(s).adId; }
  function whereAd(adId, exceptSlot) {
    var out = [];
    adSlots().forEach(function (s) { if (s.id !== exceptSlot && !isDel(s.id) && after(s).adId === adId) out.push(slotName(s)); });
    spList().forEach(function (n) {                          // v1.1
      if (SP + n.id === exceptSlot) return;
      var x = spAfter(n);
      if (x.mode === 'paid' && x.ad && x.ad.id === adId) out.push(spName(n));
      if (x.mode === 'house' && houseSp() && houseSp().id === adId) out.push(spName(n));
    });
    return out;
  }

  // ── small helpers ────────────────────────────────────────────
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toast(msg, kind) {
    if (window.IxToast && typeof IxToast.show === 'function') IxToast.show(msg, kind, { key: 'ipp-revenue' });
    else if (window.IPP && IPP.toast) IPP.toast(msg, kind === 'err');
  }
  function canvas() { return document.querySelector('.ipp-view[data-view="revenue"] .ipp-canvas'); }
  function info() {
    if (!window.IxInfo || typeof IxInfo.badge !== 'function') return '';
    return IxInfo.badge({
      file: FILE, version: VERSION, title: 'Revenue · banners, splash, sponsors, house ads',
      blurb: 'Pick the banner ad for every banner slot in this issue, including the Lead banner.\n\n' +
             'Choose a slot (blue ring), then click a customer on the shelf. The shelf shows each customer\u2019s current ad of the shape ' +
             'being placed (set on the client page, T-A Clients tab), and a pick places that current ad. Customers with no current ad ' +
             'of the shape are greyed: on Banners, picking one holds the slot with a \u201cHeld for\u201d note. The change waits, with a gold ' +
             'border, until you Save. Each waiting tile has its own Cancel.\n\n' +
             'A banner whose customer has no current sidebar says \u201cno sidebar yet\u201d. It never blocks. On Splash, a faded customer opens their ' +
             'client page (Creative tab) in a new browser tab. The switch under the search shows Customers or House ads.\n\n' +
             'A pink tile was copied by Clone and waits for you: Keep keeps it, Delete takes it out ' +
             '(the slot empties, the sponsor comes off, the splash goes back to the house splash), or pick another. ' +
             'Keep on a copied banner takes the customer\u2019s current banner. Keep all at the top keeps every pink item on Revenue. Nothing is written until Save. ' +
             'Copied house ads are confirmed on Layout.\n\n' +
             'Splash is the first tile. Choose it and the shelf shows only ads with a splash picture. ' +
             '\u201cUse house splash\u201d puts the issue back on the title\u2019s own splash.\n\n' +
             'An empty slot can carry a note (Add note): a reminder that holds the slot until it is filled, moved to another plan, or deleted. ' +
             'Compile waits while a note remains.\n\n' +
             'House ads has one row per house kind the title has. Pick a version, take one out of this issue, or Add back one that was taken out. ' +
             'Taking one out is a normal choice and never blocks Publish. House ads do not count as banner spots.\n\n' +
             'Text ads holds The Find: the theme, the businesses (one current text ad per customer, from the shelf), their order (drag), and Done picking. ' +
             'A faded customer opens their client page to set a current text ad.\n\n' +
             'Sponsors lists every franchise the title sells. A sponsor with a send owed this month comes ticked (Run this issue); untick to skip. ' +
             'A franchise with no sale is free choice. A sale\u2019s end month is red when few sends are left.\n\n' +
             'What was sold comes from ix-sales: the shelf lists the sends owed this month first, and a placed ad says which sale it counts toward, ' +
             'or that it runs as an extra. Save marks each placed send to this issue and returns a send taken out to Open.\n\n' +
             'Each pill has a Done tick in the foot bar. Any change on a pill clears it. Compile waits until every pill is done.\n\n' +
             'The order of the slots is set on Layout.',
      heading: 'Writes through',   // v1.9.0 (ix-info v1.0.2)
      scenarios: [{ name: 'ix-content \u00b7 POST /nl-blocks/batch', note: 'one Save, one batch (v1.9.0): create (Add, house Add back, Add The Find, a slot Move to\u2026 makes on another plan), update (ad, sponsor, note, clone answer, The Find\u2019s list and theme in design-json, its design, Done picking and print item), delete (Delete slot, removing The Find); every row with its version; refused whole when a row changed since it was read, or when the issue is sent, released or held (PP_WEBHOOKS.content)' },
                  { name: 'ix-content \u00b7 POST /newsletter/write', note: 'the NEWSLETTER, after the batch (v1.10.5): op splash for the Splash; op nlmeta for the clone answers on Splash and Sponsors, and for the Done ticks (revenue-done); read back by ix-content and again from the plan; refused when the issue is sent or released (PP_WEBHOOKS.content). Scenario 124 only on a page that does not name ix-content (PP_WEBHOOKS.blockWriter)' },
                  { name: 'ix-sales \u00b7 POST /obligations/place', note: 'after Save and the fresh read (v1.10.0): each placed send Assigned to this issue, each send taken out back to Open; read: GET /revenue, GET /franchises (PP_WEBHOOKS.sales, staff login)' }],
      companions: 'ipp-revenue-v1.6.9.css \u00b7 ix-sales v1.3.15 \u00b7 ix-issue-data v1.0.210 (section.franchiseId, publish.fields.revenueDone) \u00b7 ix-form-controls v1.2.0 (ix-confirm) \u00b7 ipp-shell v1.48 (header Keep all) \u00b7 ix-info v1.0.2 \u00b7 pathways: ix-issue-data v1.0.180 /plan-board (row versions, blockFields, adFields, customers[].current, slots with pending tokens, adPool, splash, house, publish.fields.clonePending) and /plans (Move to\u2026); ix-content v1.2.1 /nl-blocks/batch (writes, Webflow first, then D1); Scenario 124 (NEWSLETTER) \u00b7 ipp-publish (hold links open this view)'
    });
  }

  // ── render ───────────────────────────────────────────────────
  function render() {
    var c = canvas(); if (!c) return;
    MV.key = ''; MV.sel = {};                         // v1.6.5: a redraw wipes the Move to… panel; it reopens from its link
    c.classList.add('ipp-rv-host');                   // v1.5.1: the canvas holds still; slots and shelf scroll
    var oldSlots = c.querySelector('.ipp-rv-slots'), keepSlots = oldSlots ? oldSlots.scrollTop : 0;
    var keep = c.scrollTop;
    var shelfList = c.querySelector('.ipp-rv-shelf-list'), keepShelf = shelfList ? shelfList.scrollTop : 0;
    var b = board();
    var head = function (pill) {   // v1.6.7: the tab header (ipp-shell v1.28) carries the title and badge
      headStatus();
      return pill ? '<div class="ipp-rv-head"><div class="ipp-rv-titlerow">' + pill + '</div></div>' : '';
    };
    if (!b) {
      var err = window.IPP && IPP.board ? IPP.board.error() : '';
      c.innerHTML = '<div class="ipp-rv">' + head() + '<div class="ipp-rv-msg' + (err ? ' is-err' : '') + '">' +
        esc(err ? 'Can\u2019t read this plan: ' + err : 'Reading this plan\u2026') + '</div></div>';
      return;
    }
    if (!fields()) {
      c.innerHTML = '<div class="ipp-rv">' + head() + '<div class="ipp-rv-msg is-err">The plan data has no ad fields ' +
        '(adFields). The Data Worker must be v1.0.25 or later.</div></div>';
      return;
    }
    var slots = adSlots();
    prune(slots);
    fPrune();                                                // v1.8.0
    if (R.tab === 'text' && !findOn()) R.tab = 'banners';
    if (!R.armedOnce && !locked()) { R.armedOnce = true; R.armed = nextEmpty(null); }
    OBP = null;                                                // v1.10.0 the placement plan, once per draw
    applyDefaults();                                           // v1.10.0 owed sponsors come ticked
    if (R.armed && !(isSp(R.armed) ? spOfKey(R.armed) : isSec(R.armed) ? secById(R.armed.slice(SEC.length)) : isFr(R.armed) ? frRow(R.armed.slice(FR.length)) : slotById(R.armed))) R.armed = null;
    Object.keys(R.spon).forEach(function (k) { if (!secById(k)) { delete R.spon[k]; delete R.sponFails[k]; } });   // v1.5
    var sps = spList();
    var rd = readiness();

    var notes = locked() ? '<div class="ipp-rv-msg">This plan is locked. Its ads are shown, and nothing can change.</div>' : '';
    var body;
    if (R.tab === 'splash') {
      var spTiles = spBoard() ? (sps.length ? sps.map(spTile).join('') : spBlank()) : spBlank();   // v1.1
      body = '<div class="ipp-rv-body"><section class="ipp-rv-slots"><div class="ipp-rv-hero is-splashes">' + spTiles + '</div></section>' + shelf() + '</div>';
    } else if (R.tab === 'text') {
      body = findBody();                                       // v1.8.0
    } else if (R.tab === 'sponsors') {
      body = sponBody();                                       // v1.5
    } else if (R.tab === 'house') {
      body = houseBody();                                      // v1.6.11
    } else {
      // v1.2 Lead card, then Banner 2..N
      var rest = slots.slice(1), at = addType(), canAdd = !!at && !locked();
      var addT = canAdd ? '<button type="button" class="ipp-rv-addtile" data-rv-add="1"' + (R.saving ? ' disabled' : '') + '>' +
        '<span class="ipp-rv-add-circle">+</span><span class="ipp-rv-add-lbl">Add a banner</span></button>' : '';
      var noAdd = !at && !locked() ? '<span class="ipp-rv-band-note">Adding banners needs IX_CONFIG.addTypes.ad</span>' : '';
      var grid = (slots.length ? '<div class="ipp-rv-hero">' + tile(slots[0], true) + '</div>' : '') +
        ((rest.length || addT || noAdd) ? '<div class="ipp-rv-band"><span>Banners</span><b>' + rest.length + '</b>' + noAdd + '</div>' +
          '<div class="ipp-rv-grid">' + rest.map(function (s) { return tile(s, false); }).join('') + addT + '</div>' : '') +
        (slots.length || addT ? '' : '<div class="ipp-rv-msg">This plan has no banner slots.</div>');
      body = '<div class="ipp-rv-body"><section class="ipp-rv-slots">' + grid + '</section>' + shelf() + '</div>';
    }

    c.innerHTML = '<div class="ipp-rv">' + head() + notes + tabs(rd) + body + savebar() + '</div>';
    c.scrollTop = keep;
    var ns = c.querySelector('.ipp-rv-slots'); if (ns) ns.scrollTop = keepSlots;   // v1.5.1
    var nl = c.querySelector('.ipp-rv-shelf-list'); if (nl) nl.scrollTop = keepShelf;
    var si = c.querySelector('.ipp-rv-search'); if (si) si.value = R.query;
    fit();
    announce(rd);
    announceGate();                                          // v1.6.0
  }

  // ── v1.3 tabs and readiness ──────────────────────────────────
  // Each tab is 'needs' (salmon, Not ready), 'unsaved' (gold) or 'ready'
  // (green). HC-P-RV1-7 says what counts.
  var TABS = [
    { key: 'banners', label: 'Banners' },
    { key: 'splash', label: 'Splash' },
    { key: 'text', label: 'Text ads' },                        // v1.8.0 The Find
    { key: 'sponsors', label: 'Sponsors' },
    { key: 'house', label: 'House ads' }];                     // v1.6.11
  function bannersState() {
    var l = adSlots(); if (!l.length) return 'ready';
    // v1.3.1 an empty banner slot is NOT a problem: banner count is
    // variable (8 one week, 14 the next), an empty slot runs a house ad,
    // and the way you clear a slot is to delete it (on Layout). Only a
    // clone ad awaiting approval or a failed save is Not ready.
    // v1.6.0 N of N: an empty slot that is not being deleted needs you.
    var needs = l.some(function (s) { return !isDel(s.id) && (after(s).ack || R.fails[s.id] || !after(s).adId); });
    if (needs) return 'needs';
    return waiting().length ? 'unsaved' : 'ready';
  }
  function splashState() {
    var s = spBoard(), l = spList();
    if (!s || s.error || !l.length) return 'needs';
    if (Object.keys(R.spFails).length) return 'needs';
    if (l.some(function (n) { return spWaits(n) && !R.sp[n.id]; })) return 'needs';   // v1.7.0 a copied splash not answered
    return spWaiting().length ? 'unsaved' : 'ready';
  }
  // v1.6.0 the Publish gate: every banner slot not empty, nothing unsaved.
  function gate() {
    var b = board(), loaded = !!(b && Array.isArray(b.slots)), empty = [], total = 0, filled = 0;
    if (loaded) adSlots().forEach(function (s) {
      if (isDel(s.id) || isHouseSlot(s)) return;                // v1.6.11: a house ad is not a banner spot
      total++;
      if (after(s).adId) filled++; else empty.push(slotName(s));
    });
    // v1.10.0 the Done ticks (saved, as Compile judges the saved plan) and what is owed this month
    var pills = loaded ? pillsShown().map(function (k) { var e = emptyPill(k); return { key: k, label: pillLabel(k), done: e || savedDone(k), empty: e }; }) : [];
    if (loaded) { var rd0 = readiness(); pills.forEach(function (p) {
      p.state = rd0[p.key];
      p.summary = pillSummary(p.key);                                          // v1.10.4 for Compile's Mark done row
      p.canMark = !p.done && p.state === 'ready' && !pillWaiting(p.key) && !doneWhy(p.key) && !R.saving && !locked();
    }); }
    return { loaded: loaded, total: total, filled: filled, empty: empty, unsaved: loaded ? waiting().length + fChanges() + doneWaiting() : 0,   // v1.8.0 Find changes; v1.10.0 Done
             pills: pills, notDone: pills.filter(function (p) { return !p.done; }).map(function (p) { return p.label; }), doneField: loaded && doneFieldOk(),
             owed: loaded ? owedInfo() : { state: 'idle' } };
  }
  // v1.6.7 — the tab header's badge and status
  function headStatus() {
    if (!(window.IPP && IPP.head)) return;
    var g = gate(), unsold = g.total - g.filled, pink = g.loaded ? pinkCount() : 0;
    if (pink) {                                                                 // v1.7.0 the clone comes first
      IPP.head('revenue', { badge: info(), tone: 'bad', status: pink + ' to confirm', action: { label: 'Keep all ' + pink, key: 'keepall' } });
      return;
    }
    var nd = g.loaded ? g.notDone.length : 0;                                  // v1.10.0
    IPP.head('revenue', { badge: info(), action: null,
      tone: !g.loaded ? '' : (g.unsaved || unsold || nd ? 'bad' : 'ok'),
      status: !g.loaded ? '' : (g.unsaved ? g.unsaved + ' unsaved change' + (g.unsaved === 1 ? '' : 's')
            : unsold ? unsold + ' banner spot' + (unsold === 1 ? '' : 's') + ' unsold'
            : nd ? nd + ' pill' + (nd === 1 ? '' : 's') + ' not done' : 'Every pill is done') });
  }
  function announceGate() {
    headStatus();
    var g = gate(), k = JSON.stringify(g);
    if (k === R.lastGate) return;
    R.lastGate = k;
    document.dispatchEvent(new CustomEvent('ipp:revenue-gate', { detail: g }));
  }
  function readiness() {
    var bs = bannersState(), ss = splashState(), ps = sponsorsState(), hs = houseState(), ts = textState();   // v1.5 sponsors count; v1.6.11 house; v1.8.0 text
    return { ready: bs === 'ready' && ss === 'ready' && ps === 'ready' && hs === 'ready' && ts === 'ready', banners: bs, splash: ss, sponsors: ps, house: hs, text: ts,
             done: doneMap() };                                                // v1.10.0
  }
  function doneMap() { var o = {}; try { pillsShown().forEach(function (k) { o[k] = doneNow(k); }); } catch (e) {} return o;
  }
  var MARK = { needs: 'Not ready', unsaved: 'Unsaved', ready: 'Ready' };
  function mark(st) {
    if (!MARK[st]) return '<span class="ipp-rv-mark is-soon">Not built</span>';
    return '<span class="ipp-rv-mark is-' + st + '">' + (st === 'ready' ? '\u2713 ' : '') + MARK[st] + '</span>';
  }
  function copiedOn(key) {                                                 // v1.7.3 copied items still to answer, by pill
    if (locked()) return 0;
    var p; try { p = pinkItems(); } catch (e) { return 0; }
    if (key === 'banners') return p.banners.filter(function (id) { var sl = slotById(id); return !(sl && isHouseSlot(sl)); }).length;
    if (key === 'splash') return p.splash.length;
    if (key === 'sponsors') return p.sections.length;
    if (key === 'text') return fPinkList().length;                      // v1.8.0
    return 0;                                                              // house ads are answered on Layout
  }
  function tabs(rd) {
    return '<div class="ipp-rv-tabs" role="tablist">' + TABS.filter(function (t) { return t.key !== 'text' || findOn(); }).map(function (t) {   // v1.8.0
      var on = R.tab === t.key;
      var needs = rd[t.key] === 'needs', cp = copiedOn(t.key), dt = '';   // v1.7.3 the clone ring per pill
      if (needs || cp) dt = '<span class="ipp-rv-dot' + (needs ? '' : ' is-quiet') + (cp ? ' is-clone' : '') + '" title="' +
        (needs && cp ? 'Needs attention \u00b7 ' : needs ? 'Needs attention' : '') + (cp ? cp + ' copied by Clone to keep or delete' : '') + '" aria-label="' +
        (needs ? 'Needs attention' : '') + (needs && cp ? ', ' : '') + (cp ? cp + ' copied by Clone to keep or delete' : '') + '"></span>';
      return '<button type="button" class="ix-tab-pill ipp-rv-tab' + (on ? ' is-active' : '') + '" role="tab" aria-selected="' + on + '"' +
        ' data-rv-tab="' + t.key + '"><span class="ipp-rv-tab-name">' + t.label + '</span><span class="ipp-rv-tab-end">' + tabCount(t.key) + dt +
        (!needs && rd.done && rd.done[t.key] ? '<span class="ipp-rv-pdone" title="Done" aria-label="Done">\u2713</span>' : '') + '</span></button>';   // v1.10.0
    }).join('') + '</div>';
  }
  // v1.5.4 filled / total for a tab, following what Save will produce.
  function tabCounts(key) {
    var f = 0, n = 0;
    if (key === 'banners') adSlots().forEach(function (s) { if (isDel(s.id) || isHouseSlot(s)) return; n++; if (after(s).adId) f++; });   // v1.6.11 house slots out
    else if (key === 'house') houseKinds().forEach(function (k) { n++; if (houseIn(k.kind)) f++; });   // v1.6.11
    else if (key === 'splash') spList().forEach(function (x) { n++; if (spAfter(x).mode === 'paid') f++; });
    else if (key === 'sponsors') frRows().forEach(function (r) { if (!r.secs.length) return; n++; if (r.cust) f++; });   // v1.10.0 rows in this issue
    else if (key === 'text') return textCounts();             // v1.8.0 businesses over the limit
    return { filled: f, total: n };
  }
  function tabCount(key) {
    var c; try { c = tabCounts(key); } catch (e) { return ''; }
    return '<span class="ipp-rv-count" aria-label="' + c.filled + ' of ' + c.total + ' filled">' + c.filled + '/' + c.total + '</span>';
  }
  function readyPill(rd) {
    return '<span class="ipp-rv-ready ' + (rd.ready ? 'is-ready' : 'is-not') + '">' +
      (rd.ready ? '\u2713 Revenue ready' : 'Revenue not ready') + '</span>';
  }
  function announce(rd) {
    var k = JSON.stringify(rd);
    if (k === R.lastReady) return;
    R.lastReady = k;
    document.dispatchEvent(new CustomEvent('ipp:revenue-ready', { detail: rd }));
  }
  function openTab(key) {
    if (R.tab === key) return;
    R.tab = key; R.customer = null; R.query = ''; R.side = 'cust';   // v1.7.5
    if (!locked()) {
      if (key === 'splash') { var l = spList(); R.armed = (isSp(R.armed) && spOfKey(R.armed)) ? R.armed : (l.length ? SP + l[0].id : null); }
      else if (key === 'banners') { if (!R.armed || isSp(R.armed) || isSec(R.armed)) R.armed = nextEmpty(null); }   // v1.5.4 fix
      else if (key === 'sponsors') {                            // v1.5
        var ls = frRows().filter(function (r) { return r.secs.length && !r.sale && !r.inAt; }), f = ls.filter(function (r) { return !r.cust; })[0] || ls[0];   // v1.10.0 rows; never auto-arm Around Town (v1.6.3) or a sold row
        R.armed = f ? FR + f.key : null;
      }
      else R.armed = null;                                      // house (v1.6.11) and text (v1.8.0) arm nothing
    }
    render();
  }

  // The slots column is exactly as wide as the tiles it holds, so the
  // shelf sits right beside them and no gap opens between the two.
  // Tiles keep their fixed size; only the number per row changes.
  var TILE_W = 260, TILE_GAP = 14, SHELF_W = 360, BODY_GAP = 24;
  var LEAD_W = 534;                                   // HC-P-RV1-6 two banner columns + gap
  function fit() {
    var c = canvas(); if (!c) return;
    var body = c.querySelector('.ipp-rv-body'), sec = c.querySelector('.ipp-rv-slots'), grid = c.querySelector('.ipp-rv-grid');
    if (!body || !sec) return;
    var w = body.clientWidth; if (!w) return;
    var stacked = w < TILE_W + BODY_GAP + SHELF_W + 12;   // v1.5.1: stack only when one tile column can't fit beside the shelf
    body.classList.toggle('is-stacked', stacked);
    var avail = stacked ? w : w - SHELF_W - BODY_GAP - 12;   // v1.5.1: 12 = the slots column's scrollbar room
    var step = TILE_W + TILE_GAP;
    var nFit = Math.max(1, Math.floor((avail + TILE_GAP) / step));
    var width;
    if (R.tab === 'house' || R.tab === 'text') {                // v1.6.11 one full-width row per kind; v1.8.0 the Find panel fills
      sec.style.width = '';
      return;
    }
    if (R.tab === 'sponsors') {                                 // v1.5 sponsor cards only
      var sgrid = c.querySelector('.ipp-rv-grid'), nS = Math.max(1, sections().length);
      var nn = Math.min(nFit, nS);
      if (sgrid) sgrid.style.gridTemplateColumns = 'minmax(0,1fr)';   // v1.6.8: one full-width row per section (nn kept for the stacked check)
      sec.style.width = '';   // v1.5.1: the slots column fills; the shelf is pinned right
      return;
    }
    if (R.tab === 'splash') {                                   // v1.3 Splash cards only
      var spN = Math.max(1, spList().length);
      width = Math.min(nFit, spN) * step - TILE_GAP;
      sec.style.width = '';
      return;
    }
    var slots = adSlots(), gridN = Math.max(0, slots.length - 1) + (addType() && !locked() ? 1 : 0);   // v1.4 Add tile
    var leadW = slots.length ? LEAD_W : 0;
    width = Math.max(Math.min(nFit, Math.max(gridN, 1)) * step - TILE_GAP, Math.min(nFit * step - TILE_GAP, leadW));
    var n = Math.max(1, Math.min(Math.floor((width + TILE_GAP) / step), Math.max(gridN, 1)));
    if (grid) grid.style.gridTemplateColumns = 'repeat(' + n + ', ' + TILE_W + 'px)';
    sec.style.width = '';
    var hero = c.querySelector('.ipp-rv-hero');
    var fullW = nFit * step - TILE_GAP;                                   // v1.6.6: the Lead spans the whole banner row
    if (hero) {
      hero.classList.toggle('is-narrow', fullW < LEAD_W);                // Lead 260 wide
      hero.style.setProperty('--rv-lead-w', Math.max(fullW, TILE_W) + 'px');
    }
  }

  function tile(s, hero) {
    if (isNoted(s)) return noteTile(s, hero);                                 // v1.6.5: the note card is the tile
    var p = R.pending[s.id], a = after(s), lk = locked();
    var shownAd = a.adId ? (adById(a.adId) || (s.asset && s.asset.id === a.adId ? s.asset : null)) : null;
    var pic = shownAd ? (shownAd.banner || shownAd.thumb || '') : '';
    var who = shownAd ? (shownAd.customer || (shownAd.house ? 'House ad' : '')) : '';
    var what = shownAd ? (shownAd.name || '') : '';
    var obl = a.adId && !a.del ? obLine(s.id) : '';                        // v1.10.0 the send this ad uses
    var cls = ['ipp-rv-tile'];
    if (hero) cls.push('is-hero', 'is-lead');            // v1.2
    if (R.armed === s.id) cls.push('is-armed');
    if (p && !p.saved) cls.push('is-pending');
    if (p && p.saved) cls.push('is-saved');
    if (a.ack) cls.push('is-ack', 'ix-confirm');                       // v1.7.0
    if (!a.adId) cls.push('is-empty');
    if (R.fails[s.id]) cls.push('is-fail');
    if (p && (p.kind === 'remove' || p.kind === 'cdel')) cls.push('is-removing');
    if (s.isNew) cls.push('is-new', 'is-pending');                       // v1.4
    if (a.del) cls.push('is-deleting');

    var note = '', acts = '';
    if (R.fails[s.id]) note = '<span class="bad">Not saved: ' + esc(R.fails[s.id]) + '</span>';
    else if (p && p.saved || (s.isNew && (addOf(s.id) || {}).saved)) note = '<span class="ok">Saved</span>';
    else if (a.del) note = '<span class="gold">Will be deleted on Save</span>';                    // v1.4
    else if (s.isNew && !(p && p.kind === 'pick')) note = '<span class="gold">New slot, waiting for Save</span>';
    else if (s.isNew) note = '<span class="gold">New slot and ad, waiting for Save</span>';
    else if (p && p.kind === 'pick') note = '<span class="gold">New ad' + (savedNote(s) && !s.isNew ? ', note clears' : '') + ', waiting for Save</span>';   // v1.6.5 RT-7a
    else if (p && p.kind === 'remove') note = '<span class="gold">Will be emptied on Save</span>';
    else if (p && p.kind === 'cdel') note = '<span class="gold">' + DEL_W + '</span>';      // v1.7.0
    else if (p && p.kind === 'keep') note = '<span class="gold">' + (p.adId ? KEEPCUR_W : KEEP_W) + '</span>';   // v1.7.4
    else if (a.ack) note = ackNote();
    else if (waitsHouse(s) && !p) note = '<span class="dim">' + LAYOUT_W + '</span>';
    else if (s.asset && s.asset.missing) note = '<span class="bad">This ad is no longer in ADS.</span>';
    else if (!a.adId) note = R.armed === s.id && !lk ? '<span class="dim">' + NEXT.ad + '</span>' : '<span class="ack">Fill or delete before Publish</span>';   // v1.6.0
    else {
      var dup = whereAd(a.adId, s.id);
      var cuT = shownAd && !shownAd.house ? custOfAd(a.adId, shownAd.customer) : null, noSide = !!(cuT && cuT.noSidebar);   // v1.7.4
      note = dup.length ? '<span class="gold">Also in ' + esc(dup.join(', ')) + '</span>' + (noSide ? '<span class="dim"> \u00b7 ' + NOSIDE_W + '</span>' : '')
        : '<span class="dim">In this issue' + (noSide ? ' \u00b7 ' + NOSIDE_W.toLowerCase() : '') + '</span>';
    }
    if (p && !p.saved && !lk) {
      var dup2 = (p.kind === 'pick') ? whereAd(p.adId, s.id) : [];
      if (dup2.length && !R.fails[s.id]) note = '<span class="gold">New ad, also in ' + esc(dup2.join(', ')) + '</span>';
    }

    if (!lk && !R.saving) {
      if (p && p.saved) p = null;
      if (s.isNew) {                                                      // v1.4
        if (!(addOf(s.id) || {}).saved) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-cancel="' + esc(s.id) + '">Cancel</button>';
      } else {
        if (a.ack && !p) acts += keepBtn('data-rv-keep', s.id) + delBtn('data-rv-cdel', s.id);   // v1.7.0 pink: Keep or Delete only
        else if (p && p.kind === 'keep') acts += delBtn('data-rv-cdel', s.id);                    // the opposite choice
        else if (p && p.kind === 'cdel') acts += keepBtn('data-rv-keep', s.id);
        else {
          if (a.adId && !(p && (p.kind === 'remove' || p.kind === 'delete'))) acts += '<button type="button" class="ix-revert" data-rv-remove="' + esc(s.id) + '">Remove</button>';
          if (!a.adId && !p && noteField()) acts += '<button type="button" class="ix-revert ipp-rv-notelink" data-rv-noteadd="' + esc(s.id) + '">Add note</button>';   // v1.6.5
          if (!(p && p.kind === 'delete')) acts += '<button type="button" class="ix-revert ipp-rv-del" data-rv-del="' + esc(s.id) + '">Delete slot</button>';
        }
        if (p) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-cancel="' + esc(s.id) + '">Cancel</button>';
      }
    }
    return '<div class="' + cls.join(' ') + '" data-rv-slot="' + esc(s.id) + '"' + (lk ? '' : ' tabindex="0" role="button"') +
      ' title="' + esc(slotName(s) + (what ? ': ' + what : '')) + '">' +
      tileHead(slotName(s) + (s.isNew ? ' \u00b7 New' : ''), hero ? 'First banner in the issue' : '', R.armed === s.id) +
      '<div class="ipp-rv-thumb">' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy">'
        : '<span>' + (a.adId ? 'No banner picture' : 'Empty slot') + '</span>') + '</div>' +
      '<div class="ipp-rv-who">' + esc(who || '\u00a0') + '</div>' +
      '<div class="ipp-rv-what' + (obl ? ' ipp-rv-obl' : '') + '"' + (obl ? ' title="' + esc(what) + '"' : '') + '>' + esc(obl || what || '\u00a0') + '</div>' +   // v1.10.0
      '<div class="ipp-rv-note">' + note + '</div>' +
      '<div class="ipp-rv-acts">' + acts + '</div></div>';
  }

  // v1.2 tile header: a hero card adds a one-line description.
  function tileHead(name, desc, chosen) {
    return '<div class="ipp-rv-tile-head"><span class="ipp-rv-headtext"><span class="ipp-rv-slotname">' + esc(name) + '</span>' +
      (desc ? '<span class="ipp-rv-desc">' + esc(desc) + '</span>' : '') + '</span>' +
      (chosen ? '<span class="ipp-rv-chosen">Chosen</span>' : '') + '</div>';
  }

  // ── v1.1 the Splash tile ─────────────────────────────────────
  function spWord(x) { return x.mode === 'paid' ? (x.name || 'paid') : x.mode === 'house' ? 'house' : 'none'; }
  function spBlank() {
    var s = spBoard();
    var why = !s ? 'Needs Data Worker v1.0.27' : s.error ? 'Can\u2019t read: ' + s.error : 'No NEWSLETTER for this plan yet';
    return '<div class="ipp-rv-tile is-hero is-splash is-empty is-blank" title="' + esc(why) + '">' +
      tileHead('Splash', 'The issue\u2019s opening ad', false) +
      '<div class="ipp-rv-thumb"><span>No splash</span></div>' +
      '<div class="ipp-rv-who">\u00a0</div><div class="ipp-rv-what">\u00a0</div>' +
      '<div class="ipp-rv-note"><span class="' + (s && s.error ? 'bad' : 'dim') + '">' + esc(why) + '</span></div>' +
      '<div class="ipp-rv-acts"></div></div>';
  }
  function spTile(n) {
    var key = SP + n.id, p = R.sp[n.id], x = spAfter(n), lk = locked(), h = houseSp();
    var cls = ['ipp-rv-tile', 'is-hero', 'is-splash'];
    if (R.armed === key) cls.push('is-armed');
    if (p && !p.saved) cls.push('is-pending');
    if (p && p.saved) cls.push('is-saved');
    if (x.mode === 'none') cls.push('is-empty');
    if (R.spFails[n.id]) cls.push('is-fail');
    var spPink = spWaits(n) && !p;                                          // v1.7.0 copied by Clone
    if (spPink) cls.push('is-ack', 'ix-confirm');
    var who = x.mode === 'paid' ? (x.ad ? (x.ad.customer || x.name) : (x.name || 'Paid splash'))
      : x.mode === 'house' ? 'House splash' : '';
    var what = x.mode === 'paid' ? (x.ad ? x.ad.name : 'Not an ad in ADS') : x.mode === 'house' ? x.name : '';
    var spObl = x.mode === 'paid' ? obLine(key) : '';                        // v1.10.0
    var note;
    if (R.spFails[n.id]) note = '<span class="bad">Not saved: ' + esc(R.spFails[n.id]) + '</span>';
    else if (p && p.saved) note = '<span class="ok">Saved</span>';
    else if (p && p.kind === 'pick') note = '<span class="gold">New splash' + (x.ad && !x.ad.redirect ? ' (no link)' : '') + ', waiting for Save</span>';
    else if (p && p.kind === 'keep') note = '<span class="gold">' + KEEP_W + '</span>';                    // v1.7.0
    else if (p && p.kind === 'house') note = '<span class="gold">' + (p.clone ? DEL_W + ', house splash runs' : 'House splash on Save') + '</span>';
    else if (spPink) note = ackNote();
    else if (x.mode === 'paid') note = '<span class="dim">Paid splash for this issue</span>';
    else if (x.mode === 'house') note = '<span class="dim">The title\u2019s house splash</span>';
    else note = R.armed === key && !lk ? '<span class="dim">' + NEXT.ad + '</span>' : '<span class="dim">Masthead only</span>';
    var acts = '';
    if (!lk && !R.saving) {
      if (p && p.saved) p = null;
      if (spPink) acts += keepBtn('data-rv-spkeep', n.id) + delBtn('data-rv-spdel', n.id);   // v1.7.0
      else if (p && p.kind === 'keep') acts += delBtn('data-rv-spdel', n.id);
      else if (p && p.kind === 'house' && p.clone) acts += keepBtn('data-rv-spkeep', n.id);
      else if (!p && n.source === 'paid' && h) acts += '<button type="button" class="ix-revert" data-rv-sphouse="' + esc(n.id) + '">Use house splash</button>';
      if (p) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-spcancel="' + esc(n.id) + '">Cancel</button>';
    }
    return '<div class="' + cls.join(' ') + '" data-rv-slot="' + esc(key) + '"' + (lk ? '' : ' tabindex="0" role="button"') +
      ' title="' + esc(spName(n) + (what ? ': ' + what : '')) + '">' +
      tileHead(spName(n), 'The issue\u2019s opening ad', R.armed === key) +
      '<div class="ipp-rv-thumb">' + (x.image ? '<img src="' + esc(x.image) + '" alt="" loading="lazy">' : '<span>No splash picture</span>') + '</div>' +
      '<div class="ipp-rv-who">' + esc(who || '\u00a0') + '</div>' +
      '<div class="ipp-rv-what' + (spObl ? ' ipp-rv-obl' : '') + '"' + (spObl ? ' title="' + esc(what) + '"' : '') + '>' + esc(spObl || what || '\u00a0') + '</div>' +   // v1.10.0
      '<div class="ipp-rv-note">' + note + '</div>' +
      '<div class="ipp-rv-acts">' + acts + '</div></div>';
  }

  function shelf() {
    // v1.5.5 head like Allocations; a note line only when it says something.
    var lk = locked();
    var txt = R.tab === 'text', fs = txt ? findSlot() : null;                         // v1.8.0
    var note = lk ? 'Locked: nothing can be placed.'
      : txt ? (!fs ? (FD.add ? 'Save first, then pick businesses.' : 'Add ' + findName() + ' first.') : (fs.allocation || FD.clears[fs.id]) ? 'Take the print item out first.' : fNow(fs).length >= fMax(fs) ? findName() + ' is full. Remove one to add another.' : '')
      : !R.armed ? (R.tab === 'splash' ? 'Click the Splash card, then an ad.' : R.tab === 'sponsors' ? 'For a franchise with no sale this month: click a row, then a customer.' : 'Click a banner slot, then an ad.')
      : '';
    var spon = R.tab === 'sponsors';
    var ph = spon ? 'Find a customer' : txt ? 'Find a customer or a text ad' : R.side === 'house' ? 'Find a house ad' : 'Find a customer or an ad';   // v1.7.5; v1.8.0
    var ico = '<svg class="ix-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>';
    return '<aside class="ipp-rv-shelf"><div class="ipp-rv-shelf-head"><h4 class="ipp-rv-shelf-title">' + (spon ? 'Sponsors' : 'Ad shelf') + '</h4></div>' +
      (note ? '<div class="ipp-rv-shelf-note">' + esc(note) + '</div>' : '') +
      '<div class="ix-search ipp-rv-searchwrap">' + ico +
      '<input type="text" class="ix-search-input ipp-rv-search" placeholder="' + ph + '" aria-label="' + ph + '"></div>' +
      (spon ? '' : shelfSwitch()) +                                                   // v1.7.5
      '<div class="ipp-rv-shelf-list">' + (spon ? sponShelfList() : txt ? textShelfList() : shelfList()) + '</div></aside>';
  }

  // v1.7.4 — the shelf: House ads (a group, as before), then one card per customer of the title by the
  // current ad of the shape being placed. Customers without one come after, greyed (HC-P-RV74-1).
  function houseShelf(m) {
    if (m !== 'splash') return pool().filter(isHouseBanner);
    var h = houseSp();
    return pool().filter(function (a) { return !!a.splash && a.house && h && h.id === a.id; });
  }
  function shelfList() {
    var m = mode(), shape = m === 'splash' ? 'splash' : 'banner';
    var cl = custList();
    if (!cl) return '<div class="ipp-rv-empty is-bad">The plan data has no customer list (customers[], Data Worker v1.0.151 or later), so the shelf cannot show current ads.</div>';
    var hs = houseShelf(m), q = R.query.trim().toLowerCase();
    if (R.side === 'house' && hs.length) {                                   // v1.7.5 the House ads side
      var hh = q ? hs.filter(function (a) { return String(a.name).toLowerCase().indexOf(q) >= 0 || String(a.houseKind || '').toLowerCase().indexOf(q) >= 0; }) : hs;
      return hh.length ? hh.map(function (a) { return adCard(a, false); }).join('') : '<div class="ipp-rv-empty">Nothing matches \u201c' + esc(R.query) + '\u201d.</div>';
    }
    var cs = cl.slice().sort(function (x, y) {
      var hx = curOf(x, shape) ? 0 : 1, hy = curOf(y, shape) ? 0 : 1;
      return hx - hy || String(x.name || '').localeCompare(String(y.name || ''));
    });
    if (q) cs = cs.filter(function (c) { var cur = curOf(c, shape);
      return String(c.name || '').toLowerCase().indexOf(q) >= 0 || (cur && String(cur.name || '').toLowerCase().indexOf(q) >= 0); });
    var box = shape === 'banner' && obOk() ? owedBox() : '';                 // v1.10.0 rulings 7 and 8
    if (obOk()) {
      var g = owedGroups(shape === 'splash' ? SHAPE.splash : SHAPE.banner, cl, q), oth = {};
      g.owed.forEach(function (x) { oth[x.c.id] = 1; });
      var rest = cs.filter(function (c) { return !oth[c.id]; });
      if (!g.owed.length && !rest.length) return box + (q ? '<div class="ipp-rv-empty">Nothing matches \u201c' + esc(R.query) + '\u201d.</div>' : '<div class="ipp-rv-empty">No customer is tied to this title yet.</div>');
      return box + (g.owed.length ? '<div class="ipp-rv-group">Owed this month</div>' + g.owed.map(function (x) { return custCard(x.c, shape, x); }).join('') : '') +
        (rest.length ? '<div class="ipp-rv-group">' + (g.owed.length ? 'Other customers' : 'Customers') + '</div>' + rest.map(function (c) { return custCard(c, shape); }).join('') : '');
    }
    if (!cs.length) return obNote() + (q ? '<div class="ipp-rv-empty">Nothing matches \u201c' + esc(R.query) + '\u201d.</div>'
                             : '<div class="ipp-rv-empty">No customer is tied to this title yet.</div>');
    return obNote() + cs.map(function (c) { return custCard(c, shape); }).join('');
  }
  // v1.10.0 — the sends of a shape owed to this issue (open and due this month, or assigned here), one card each, with
  // where the send lands after Save. Customers not on customers[] still show, by the name ix-sales gives.
  function owedGroups(shape, cl, q) {
    var byId = {}; (cl || []).forEach(function (c) { byId[c.id] = c; });
    var used = {}; obp().forEach(function (p) { if (p.ob) used[p.ob.id] = p; });
    var l = obList().filter(function (o) { return shapeKey(o.shape) === shape && ((carriable(o) && dueThisMonth(o)) || isHere(o)); })
      .sort(function (a, c) { return String(a.customer || '').localeCompare(String(c.customer || '')) || String(a.dueMonth).localeCompare(String(c.dueMonth)); });
    var out = [];
    l.forEach(function (o) {
      var c = byId[o.customerId] || { id: o.customerId, name: o.customer || 'Customer', current: {} };
      if (q && String(c.name || '').toLowerCase().indexOf(q) < 0) return;
      var p = used[o.id], where = p ? obWhere(p.key) : '', line, tone;
      if (p) { line = 'Placed' + (where ? ' \u00b7 ' + where : '') + (isHere(o) ? '' : ' \u00b7 on Save'); tone = isHere(o) ? 'ok' : 'gold'; }
      else if (isHere(o)) { line = 'Comes out on Save'; tone = 'gold'; }
      else { line = (o.makeGoodOf ? 'Make good due ' : 'Due ') + monS(o.dueMonth) + ' \u00b7 not placed'; tone = 'bad'; }
      out.push({ c: c, o: o, line: (o.sales || o.name) + ' \u00b7 ' + line, tone: tone });
    });
    return { owed: out };
  }
  function obWhere(key) {
    if (!key) return '';
    if (key.indexOf(SP) === 0) { var n = spById(key.slice(SP.length)); return n ? spName(n) : 'Splash'; }
    if (key.indexOf('find:') === 0) return findName();
    if (key.indexOf(FR) === 0) { var r = frRow(key.slice(FR.length)); return r ? r.name : ''; }
    var s = slotById(key); return s ? slotName(s) : '';
  }
  function owedBox() {
    var l = obList().filter(function (o) { return shapeKey(o.shape) === SHAPE.banner && ((carriable(o) && dueThisMonth(o)) || isHere(o)); });
    var used = {}; obp().forEach(function (p) { if (p.ob) used[p.ob.id] = 1; });
    var placed = l.filter(function (o) { return used[o.id]; }).length, left = (OB.data.laterIssues || []).length + 1, M = monL(obMonth());
    return '<div class="ipp-rv-owed"><div class="ipp-rv-owed-head"><span>Banner sends owed in ' + esc(M) + '</span><em>' + (left > 1 ? left + ' issues left' : 'Last ' + esc(M) + ' issue') + '</em></div>' +
      '<div class="ipp-rv-owed-n"><span><b>' + l.length + '</b>Owed</span><span><b>' + placed + '</b>Placed</span><span' + (l.length - placed ? ' class="is-bad"' : '') + '><b>' + (l.length - placed) + '</b>Not placed</span></div></div>';
  }
  // v1.7.5 — the Customers / House ads switch (fixed equal halves, HC-P-RV75-2). Only when house ads exist.
  function shelfSwitch() {
    if (R.tab !== 'banners' && R.tab !== 'splash') return '';
    var cl = custList(), hs = houseShelf(mode());
    if (!cl || !hs.length) { R.side = 'cust'; return ''; }
    function one(key, label, n) {
      var on = R.side === key;
      return '<button type="button" class="ipp-rv-side' + (on ? ' is-on' : '') + '" data-rv-side="' + key + '" aria-pressed="' + on + '">' +
        '<span class="ipp-rv-side-l">' + label + '</span><span class="ipp-rv-side-n">' + n + '</span></button>';
    }
    return '<div class="ipp-rv-switch" role="group" aria-label="Show on the shelf">' + one('cust', 'Customers', cl.length) + one('house', 'House ads', hs.length) + '</div>';
  }
  // Where a customer runs in this issue after Save, in the shape being placed: any banner slot whose ad is
  // theirs (an older copied row counts), or the Splash.
  function custWhere(c, shape) {
    var out = [];
    if (shape === 'splash') {
      spList().forEach(function (n) { var x = spAfter(n); if (x.mode === 'paid' && x.ad && custOfAd(x.ad.id, x.ad.customer) === c) out.push(spName(n)); });
      return out;
    }
    adSlots().forEach(function (s) {
      if (isDel(s.id)) return;
      var id = after(s).adId; if (!id) return;
      var a = adById(id), cu = custOfAd(id, a ? a.customer : (s.asset && s.asset.id === id ? s.asset.customer : ''));
      if (cu && cu.id === c.id) out.push(slotName(s));
    });
    return out;
  }
  function custCard(c, shape, ob) {                                          // v1.10.0 ob: { line, tone } for an owed send
    var cur = curOf(c, shape), lk = locked(), can = !lk && !!R.armed && !R.saving;
    var where = custWhere(c, shape), noSide = shape === 'banner' && !!cur && !!c.noSidebar;
    var missW = shape === 'splash' ? 'No current splash' : 'No current banner';          // HC-P-RV74-2
    var em = where.length ? 'In ' + where.join(', ') : '';
    var quiet = noSide ? NOSIDE_W : '';
    var tip = cur ? c.name + ': ' + (cur.name || '') : c.name + ': ' + missW + (shape === 'banner' ? '. Picking holds the slot with a note.' : '. Opens their client page to set one.');
    return '<button type="button" class="ipp-rv-ad ipp-rv-curcard' + (shape === 'splash' ? ' is-splash' : '') + (cur ? '' : ' is-nocur') + (can ? '' : ' is-off') + '"' +
      ' data-rv-cpick="' + esc(c.id) + '"' + (can ? '' : ' aria-disabled="true"') + ' title="' + esc(tip) + '">' +
      '<span class="ipp-rv-ad-pic">' + (cur && cur.picture ? '<img src="' + esc(cur.picture) + '" alt="" loading="lazy">' : '<span>' + missW + '</span>') + '</span>' +
      '<span class="ipp-rv-ad-text"><span class="n">' + esc(c.name || 'Customer') + '</span>' +
        '<span class="m">' + esc(cur ? (cur.name || '') : missW) + '</span>' +
        (ob ? '<em class="ipp-rv-obline is-' + esc(ob.tone) + '">' + esc(ob.line) + '</em>'
            : em ? '<em>' + esc(em) + (quiet ? '<span class="ipp-rv-quiet"> \u00b7 ' + esc(quiet.toLowerCase()) + '</span>' : '') + '</em>'
            : (quiet ? '<em class="off">' + esc(quiet) + '</em>' : '')) +
      '</span></button>';
  }
  // v1.7.4 — a customer card clicked: their current row of the shape, else a Held note (Banners only).
  function pickCustomer(custId) {
    if (locked() || R.saving) return;
    var c = custById(custId); if (!c) return;
    if (!R.armed) { toast('Choose a slot first, then a customer.', 'info'); return; }
    var sp = isSp(R.armed), cur = curOf(c, sp ? 'splash' : 'banner');
    if (cur) { place(cur.id); return; }
    if (sp) { askClient(c, 'splash'); return; }                              // v1.7.5 ruling C; v1.7.8 asks first
    holdFor(c);
  }
  // v1.7.5 — the customer's client page, Creative tab, in a new browser tab (HC-P-RV75-1). Writes nothing.
  function clientUrl(c) {
    var b = board(), slug = b && b.plan && b.plan.titleSlug;
    return slug ? '/title-admin/' + encodeURIComponent(slug) + '#client=' + encodeURIComponent(c.id) + '&tab=creative' : '';
  }
  function openClient(c) {
    var u = clientUrl(c);
    if (!u) { toast('This plan does not name its title page (plan.titleSlug), so ' + c.name + '\u2019s client page cannot be opened from here. Open it from the T-A Clients tab.', 'err'); return; }
    var w = window.open(u, '_blank');                                        // v1.7.6: no 'noopener' feature: with it the browser returns null and the page read every open as blocked
    if (w) { try { w.opener = null; } catch (e) {} }
    if (!w) toast('The browser blocked the new tab. Allow pop-ups for inbxify.com, or open ' + c.name + ' from the T-A Clients tab.', 'err');
    else R.awayFor = c.name;                                                 // v1.7.7 read again on return; v1.7.8 the window said it
  }
  // v1.10.7 — the send this banner fulfils in this issue, or null. Read from GET /revenue (OB): Assigned here, shape
  // banner, the slot's ad, else the ad's customer. A slot whose pick is not saved yet carries no send.
  function soldSendOf(s) {
    if (!s || !s.asset || !s.asset.id || !obOk()) return null;
    var ad = s.asset.id, a = adById(ad) || {}, cid = a.customerId || '';
    var l = obList().filter(function (o) { return isHere(o) && shapeKey(o.shape) === SHAPE.banner; });
    return l.filter(function (o) { return o.adId === ad; })[0] || (cid ? l.filter(function (o) { return o.customerId === cid; })[0] : null) || null;
  }
  // v1.10.7 — the window before a sale's banner is removed (ix-modals). HC-P-RV1107-1
  function askRemove(o, go) {
    if (document.querySelector('[data-ipp-rv-askremove]')) return;
    var ov = document.createElement('div'); ov.className = 'ix-overlay'; ov.setAttribute('data-ipp-rv-askremove', '');
    ov.innerHTML = '<div class="ix-modal" role="dialog" aria-modal="true" aria-labelledby="ippRvRmT" style="width:100%;max-width:500px">' +
      '<div class="ix-modal-bar"></div>' +
      '<div class="ix-modal-head"><div class="ix-modal-title-block"><h3 class="ix-modal-title" id="ippRvRmT">This banner fulfils ' + esc(o.customer || 'a customer') + '\u2019s sale</h3></div></div>' +
      '<div class="ix-modal-body"><p style="margin:0;font:400 14px/1.5 var(--ix-font-body);color:var(--ix-text-mid)">' +
        'It is one of the sends sold in ' + esc(o.sales || o.name || 'their sale') + '. If you remove it and Save, that send goes back to Open and shows as Waiting on the Month Plan until it is placed in another edition.</p></div>' +
      '<div class="ix-modal-footer"><button type="button" class="ix-revert" data-askremove="cancel">Cancel</button>' +
      '<div class="ix-modal-footer-right"><button type="button" class="ix-btn ix-btn--danger" data-askremove="go">Remove anyway</button></div></div></div>';
    document.body.appendChild(ov);
    var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-askremove]');
      if (e.target === ov || (b && b.getAttribute('data-askremove') === 'cancel')) { close(); return; }
      if (b && b.getAttribute('data-askremove') === 'go') { close(); go(); }
    });
    var c = ov.querySelector('[data-askremove="cancel"]'); if (c) c.focus();
  }
  // v1.7.8 — the window before the client page opens (ix-modals). shape: 'splash' | 'text ad'.
  function askClient(c, shape) {
    if (document.querySelector('[data-ipp-rv-askclient]')) return;
    var ov = document.createElement('div'); ov.className = 'ix-overlay'; ov.setAttribute('data-ipp-rv-askclient', '');
    ov.innerHTML = '<div class="ix-modal" role="dialog" aria-modal="true" aria-labelledby="ippRvAskT" style="width:100%;max-width:480px">' +
      '<div class="ix-modal-bar"></div>' +
      '<div class="ix-modal-head"><div class="ix-modal-title-block"><h3 class="ix-modal-title" id="ippRvAskT">' + esc(c.name) + ' has no current ' + esc(shape) + '</h3></div></div>' +
      '<div class="ix-modal-body"><p style="margin:0;font:400 14px/1.5 var(--ix-font-body);color:var(--ix-text-mid)">' +
        'A ' + esc(shape) + ' version has to be made current on their client page before you can pick it here. It opens in a new tab; this plan stays open.</p></div>' +
      '<div class="ix-modal-footer"><button type="button" class="ix-revert" data-askclient="cancel">Cancel</button>' +
      '<div class="ix-modal-footer-right"><button type="button" class="ix-btn ix-btn--primary" data-askclient="go">Open client page</button></div></div></div>';
    document.body.appendChild(ov);
    var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-askclient]');
      if (e.target === ov || (b && b.getAttribute('data-askclient') === 'cancel')) { close(); return; }
      if (b && b.getAttribute('data-askclient') === 'go') { close(); openClient(c); }
    });
    var g = ov.querySelector('[data-askclient="go"]'); if (g) g.focus();
  }
  function holdFor(c) {
    var s = slotById(R.armed); if (!s || isDel(s.id)) return;
    if (s.isNew) { toast(slotName(s) + ' is a new slot. Save it first, then pick ' + c.name + ' to hold it. Nothing was changed.', 'err'); return; }
    if (after(s).adId) { toast(slotName(s) + ' holds an ad. Choose an empty slot to hold for ' + c.name + ', or Remove the ad first. Nothing was changed.', 'err'); return; }
    if (!noteField()) { toast('This plan cannot hold a note: the plan data does not name the note field (blockFields.note, Data Worker v1.0.75). Nothing was changed.', 'err'); return; }
    setNote(s.id, HELD_W(c.name || 'Customer'));
    if (!R.notes[s.id]) R.notes[s.id] = { text: HELD_W(c.name || 'Customer') };   // the same words are already saved: keep the card showing
    R.armed = nextEmpty(s.id);
    R.customer = null;
    render();
    showArmed();
  }

  function adCard(a, showWho) {
    var m = mode(), lk = locked(), where = whereAd(a.id, null);
    if (m !== 'splash' && isHouseBanner(a)) {                                // v1.7.5 a house ad: its kind on the title's ground, one click
      var canH = !lk && !!R.armed && !R.saving;
      return '<button type="button" class="ipp-rv-ad ipp-rv-housecard' + (canH ? '' : ' is-off') + '" data-rv-ad="' + esc(a.id) + '"' +
        (canH ? '' : ' aria-disabled="true"') + ' title="' + esc(a.name) + '">' +
        '<span class="ipp-rv-ad-pic ipp-rv-house-pic"><b>' + esc(a.houseKind || 'House ad') + '</b><i>House ad</i></span>' +
        '<span class="ipp-rv-ad-text"><span class="n">' + esc(a.houseKind || a.name) + '</span>' +
        '<span class="m">' + esc(a.name) + '</span>' +
        (where.length ? '<em>In ' + esc(where.join(', ')) + '</em>' : '') + '</span></button>';
    }
    var pic = picOf(a, m), miss = m === 'splash' ? 'No splash picture' : 'No banner picture';
    var can = !lk && !!pic && !!R.armed && !R.saving;
    var why = !pic ? miss : (!R.armed && !lk ? 'Choose a slot first' : '');
    return '<button type="button" class="ipp-rv-ad' + (m === 'splash' ? ' is-splash' : '') + (can ? '' : ' is-off') + '" data-rv-ad="' + esc(a.id) + '"' +
      (can ? '' : ' aria-disabled="true"') + ' title="' + esc(a.name) + '">' +
      '<span class="ipp-rv-ad-pic">' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy">' : '<span>' + miss + '</span>') + '</span>' +
      '<span class="ipp-rv-ad-text">' +
        (showWho ? '<span class="w">' + esc(a.customer || (a.house ? 'House ad' : 'No customer set')) + '</span>' : '') +
        '<span class="n">' + esc(a.name) + '</span>' +
        '<span class="m">' + esc([a.status, a.house ? (a.houseKind ? 'House \u00b7 ' + a.houseKind : 'House') : a.type].filter(Boolean).join(' \u00b7 ')) +
        (where.length ? '<em>In ' + esc(where.join(', ')) + '</em>' : '') +
        (why && !pic ? '<em class="off">' + esc(why) + '</em>' : '') + '</span>' +
      '</span></button>';
  }

  // v1.10.0 — every waiting change, by the pill it belongs to (the save bar, and each pill's Done)
  function splashPart(id) {
    var n = spById(id), p = R.sp[id], a = p.kind === 'pick' ? adById(p.adId) : null;
    return spName(n) + ': ' + (p.kind === 'pick' ? (a ? a.name : 'new ad') : p.kind === 'keep' ? 'keep' : p.clone ? 'delete, house splash' : 'house splash');
  }
  function frPart(r) {
    if (!r.pending) return '';
    var ws = r.secs.map(function (x) { return R.spon[x.id]; }).filter(function (p) { return p && !p.saved; });
    var skip = r.frId && hasOwn(R.skip, r.frId) ? (R.skip[r.frId] ? 'skip this issue' : 'run again') : '';
    if (!ws.length) return skip ? r.name + ': ' + skip : '';
    var k0 = ws[0].kind;
    var w = k0 === 'keep' ? 'keep sponsor' : k0 === 'clear' ? (ws[0].clone ? 'delete sponsor' : (skip || 'no sponsor')) : custName(r.cust || ws[0].custId) + (r.auto ? ' (owed)' : '');
    return r.name + ': ' + w;
  }
  function partsByPill() {
    var out = { banners: [], splash: [], text: [], sponsors: [], house: [] };
    waiting().forEach(function (k) { var t = bannerPart(k); if (t) (out[pillOfKey(k)] || out.banners).push(t); });
    spWaiting().forEach(function (id) { out.splash.push(splashPart(id)); });
    fParts().forEach(function (t) { out.text.push(t); });
    frRows().forEach(function (r) { var t = frPart(r); if (t) out.sponsors.push(t); });
    return out;
  }
  function savebar() {
    var b0 = board(); if (!b0 || !fields()) return '';
    var P = partsByPill(), parts = P.splash.concat(P.banners, P.house, P.text, P.sponsors);
    doneChanges().forEach(function (k) { parts.push(pillLabel(k) + ': ' + (doneNow(k) ? 'done' : 'not done')); });   // v1.10.0
    var idle = !parts.length && !R.saving;
    var label = R.saving ? 'Saving ' + parts.length + ' change' + (parts.length === 1 ? '' : 's') + '\u2026'
      : parts.length ? parts.length + ' change' + (parts.length === 1 ? '' : 's') + ' waiting' : 'Nothing waiting';
    return '<div class="ipp-rv-savebar' + (R.saving ? ' is-saving' : '') + (idle ? ' is-idle' : '') + '">' + doneBar() + '<div class="ipp-rv-save-text">' +
      '<b>' + esc(label) + '</b>' + (parts.length ? '<span>' + esc(parts.join(' \u00b7 ')) + '</span>' : '') + '</div>' +
      (idle ? '' : (R.saving ? '' : '<button type="button" class="ix-revert" data-rv-cancel-all="1">Cancel all</button>') +
      '<button type="button" class="ix-btn ix-btn--primary" data-rv-save="1"' + (R.saving ? ' disabled' : '') + '>' +
      (R.saving ? 'Saving\u2026' : 'Save') + '</button>') + '</div>';
  }
  function bannerPart(k) {
      var s = slotById(k), p = R.pending[k]; if (!s) return '';
      var a = p && p.kind === 'pick' ? adById(p.adId) : null;
      if (s.isNew && (addOf(k) || {}).house) return (addOf(k).house) + ': added back';            // v1.6.11
      if (s.isNew) return slotName(s) + ': new slot' + (a ? ', ' + a.name : '');                 // v1.4
      if (!p || p.saved) {                                                                        // v1.6.5 a note change alone
        if (R.moves[k] && !R.moves[k].saved) return slotName(s) + ': note to ' + R.moves[k].names.join(', ');
        if (R.noteDels[k] && !R.noteDels[k].saved) return slotName(s) + ': note deleted';
        return slotName(s) + ': note';
      }
      var hk = adKind(s.asset && s.asset.id);                                                       // v1.6.11 house words
      if (hk && p.kind === 'delete') return (adById(s.asset.id) || {}).houseKind + ': out of this issue';
      if (hk && p.kind === 'pick' && a && a.house) return a.houseKind + ': ' + a.name;
      return slotName(s) + ': ' + (p.kind === 'pick' ? (a ? a.name : 'new ad') : p.kind === 'remove' ? 'empty' : p.kind === 'delete' ? 'delete slot' : p.kind === 'keep' ? (p.adId ? 'keep, current banner' : 'keep') : p.kind === 'cdel' ? 'delete ad' : p.kind);
  }

  // ── state changes ────────────────────────────────────────────
  // Saved changes stay on the tile, marked Saved, until the board is
  // read again, so a tile never flips back to its old ad in between.
  function waiting() {
    var order = {}; adSlots().forEach(function (s, i) { order[s.id] = i; });
    var ks = Object.keys(R.pending).filter(function (k) { return !R.pending[k].saved && !isNew(k); });
    R.adds.forEach(function (a) { if (!a.saved) ks.push(a.key); });   // v1.4 a new slot is a change with or without an ad
    noteWaiting().forEach(function (k) { if (ks.indexOf(k) < 0) ks.push(k); });   // v1.6.5 notes
    return ks
      .sort(function (x, y) { return (order[x] == null ? 999 : order[x]) - (order[y] == null ? 999 : order[y]); });
  }
  function prune(slots) {
    var ids = {}; slots.forEach(function (s) { ids[s.id] = 1; });
    Object.keys(R.pending).forEach(function (k) { if (!ids[k]) delete R.pending[k]; });
    Object.keys(R.fails).forEach(function (k) { if (!ids[k]) delete R.fails[k]; });
    // v1.6.5 notes: for slots gone, or back to what is saved, nothing waits
    Object.keys(R.notes).forEach(function (k) { if (!ids[k] || (!R.notes[k].saved && noteWire(R.notes[k].text) === noteWire(savedNote(slotById(k))) && R.notes[k].text !== '')) delete R.notes[k]; });
    Object.keys(R.noteDels).forEach(function (k) { if (!ids[k] || (!R.noteDels[k].saved && !savedNote(slotById(k)))) delete R.noteDels[k]; });
    Object.keys(R.moves).forEach(function (k) { if (!ids[k] || (!R.moves[k].saved && !savedNote(slotById(k)))) delete R.moves[k]; });
    // a pick that matches what the slot already holds is no change
    slots.forEach(function (s) {
      var p = R.pending[s.id];
      if (p && p.kind === 'pick' && s.asset && s.asset.id === p.adId && !waitsAd(s)) delete R.pending[s.id];
      if (p && p.kind === 'keep' && !p.saved && !waitsAd(s)) delete R.pending[s.id];          // v1.7.0 answered elsewhere
      if (p && (p.kind === 'remove' || p.kind === 'cdel') && !p.saved && !(s.asset && s.asset.id)) delete R.pending[s.id];
    });
    // v1.1 splash: drop picks for NEWSLETTERs gone, and picks that are no change
    var nls = {}; spList().forEach(function (n) { nls[n.id] = n; });
    Object.keys(R.sp).forEach(function (id) {
      var n = nls[id], p = R.sp[id];
      if (!n) { delete R.sp[id]; delete R.spFails[id]; return; }
      if (p.saved) return;
      var a = p.kind === 'pick' ? adById(p.adId) : null;
      if (p.kind === 'pick' && n.source === 'paid' && a && (n.current || {}).image === a.splash) delete R.sp[id];
      if (p.kind === 'house' && n.source !== 'paid') delete R.sp[id];
      if (p.kind === 'keep' && !spWaits(n)) delete R.sp[id];                                   // v1.7.0
    });
    Object.keys(R.spon).forEach(function (id) {                                               // v1.7.0
      var x = secById(id), p = R.spon[id]; if (!x || p.saved) return;
      if (p.kind === 'keep' && !x.ack) delete R.spon[id];
      if (p.kind === 'set' && x.current === p.custId && !x.ack && !x.mixed) delete R.spon[id];   // v1.10.0 the plan already holds it
    });
    Object.keys(R.spFails).forEach(function (id) { if (!nls[id]) delete R.spFails[id]; });
  }
  function nextEmpty(fromId) {
    var l = adSlots(), start = 0;
    if (fromId) { for (var i = 0; i < l.length; i++) if (l[i].id === fromId) { start = i + 1; break; } }
    for (var j = 0; j < l.length; j++) {
      var s = l[(start + j) % l.length];
      if (s.id !== fromId && !isDel(s.id) && isEmptyAfter(s) && !isNoted(s)) return s.id;   // v1.6.5: a noted slot is not open
    }
    return null;
  }
  function place(adId) {
    if (locked() || R.saving || !R.armed) return;
    if (isSp(R.armed)) { placeSplash(adId); return; }      // v1.1
    var a = adById(adId); if (!a || !(a.banner || isHouseBanner(a))) return;   // v1.6.10
    var s = slotById(R.armed); if (!s || isDel(s.id)) return;
    delete R.fails[s.id];
    if (s.asset && s.asset.id === adId && !waitsAd(s)) delete R.pending[s.id];
    else R.pending[s.id] = { kind: 'pick', adId: adId };
    R.armed = nextEmpty(s.id);
    R.customer = null;                          // v1.6.1: back to the customer list
    render();
    showArmed();                                // v1.6.1: the next slot comes into view
  }
  // v1.6.1 — scroll the chosen tile into view inside the slots column.
  function showArmed() {
    if (!R.armed) return;
    var c = canvas(); if (!c) return;
    var el = c.querySelector('.ipp-rv-tile.is-armed'); if (!el) return;
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); }
  }

  // v1.1 — a splash pick. The title's house splash means "clear".
  function placeSplash(adId) {
    var n = spOfKey(R.armed), a = adById(adId); if (!n || !a || !a.splash) return;
    var h = houseSp();
    delete R.spFails[n.id];
    if (a.house) {
      if (!h || h.id !== a.id) return;
      if (n.source === 'paid') R.sp[n.id] = { kind: 'house' }; else delete R.sp[n.id];
    } else if (n.source === 'paid' && (n.current || {}).image === a.splash) delete R.sp[n.id];
    else R.sp[n.id] = { kind: 'pick', adId: adId };
    R.customer = null;                          // v1.6.1
    render();                                   // v1.3 the Splash card stays chosen
  }

  // ════════════════════════════════════════════════════════════
  // v1.9.0 — SAVING THROUGH ix-content (Content Home S8)
  // One Save sends ONE NL-BLOCKS batch to POST {PP_WEBHOOKS.content}/nl-blocks/batch:
  //   creates (a new banner slot, a house Add back, Add The Find, a slot Move to… makes on another plan),
  //   one update per row (rows on other plans first, then this plan's rows, then the slots a moved note leaves),
  //   deletes (Delete slot, removing The Find).
  // Every update and delete carries the version /plan-board read; every slug comes from /plan-board
  // (blockFields, adFields), never from this file. More than 50 ops go in batches of 50, in order.
  // A stale row anywhere refuses the whole batch and nothing is sent: the page re-reads, keeps every
  // change, marks the row, and the user saves again. Sent, released or held: the Worker's sentence.
  // Every value is judged from the row ix-content echoes (TOAST-TRUTH).
  // Then Scenario 124, for the NEWSLETTER only: splash, and nlmeta (clone-pending) for the answers whose
  // rows landed. The NEWSLETTER answers are judged by a fresh read (three tries, v1.8.3).
  // ════════════════════════════════════════════════════════════
  var BATCH_MAX = 50;                                                         // HC-P-RV90-1 (ix-content BATCH_MAX, HC-P-CH3-2)
  var STALE_LINE = 'Changed elsewhere. Look it over, then Save again.';       // S6 ruling 3, words kept (HC-P-L62-5)
  function contentUrl() { return String((window.PP_WEBHOOKS || {}).content || '').replace(/\/+$/, ''); }   // HC-P-L62-1
  function blockWriter() { return String((window.PP_WEBHOOKS || {}).blockWriter || ''); }                  // 124: NEWSLETTER only
  function bfSlug(k) { var b = board(); return (b && b.blockFields && b.blockFields[k]) || ''; }
  function rowById(id) { var l = (board() || {}).slots || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function verOfRow(id) { var s = rowById(id); return (s && Number.isInteger(s.version)) ? s.version : null; }
  function versionWhy() { var v = (board() || {}).meta; v = v && v.versions; return (v && v.why) || 'the plan data carries no row versions (it needs ix-issue-data v1.0.176 or later with its D1 binding)'; }
  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function sayHead(head, detail, kind) {
    if (window.IxToast && typeof IxToast.show === 'function') { IxToast.show(head, kind, { detail: detail, key: 'ipp-revenue' }); return; }
    toast(head + '. ' + detail, kind);
  }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the save cannot be signed. Nothing was sent.'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('You are not signed in (no Memberstack login on this page). Nothing was sent.');
      return t;
    });
  }
  function postBatch(route, ops, tok) {
    return fetch(contentUrl() + route, {
      method: 'POST', credentials: 'omit', ixLabel: 'Revenue save',
      headers: { 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json' },
      body: JSON.stringify({ taId: ((board() || {}).plan || {}).titleAdminId || '', ops: ops })
    }).then(function (r) {
      return r.text().then(function (t) { var b = null; try { b = JSON.parse(t); } catch (e) { b = null; } return { status: r.status, body: b }; });
    });
  }
  // Batches of BATCH_MAX in order. The first refused batch stops the rest. results[i] lines up with ops[i].
  function sendAll(route, ops) {
    var out = { results: [], sentAny: false, refusal: null }, chunks = [];
    for (var i = 0; i < ops.length; i += BATCH_MAX) chunks.push(ops.slice(i, i + BATCH_MAX));
    return memberToken().then(function (tok) {
      return chunks.reduce(function (chain, ch, ci) {
        return chain.then(function () {
          var at = ci * BATCH_MAX;
          if (out.refusal) { ch.forEach(function (_, k) { out.results[at + k] = { error: 'not sent: an earlier batch was refused' }; }); return; }
          return postBatch(route, ch, tok).then(function (a) {
            var b = a.body || {}, rs = Array.isArray(b.results) ? b.results : [];
            ch.forEach(function (_, k) { out.results[at + k] = rs[k] || null; });
            if (rs.some(function (r) { return r && r.sent; })) out.sentAny = true;
            if (a.status === 200 || a.status === 207) return;
            out.refusal = {
              status: a.status,
              error: (b && typeof b.error === 'string' && b.error.trim()) ? b.error.trim() : ('ix-content answered HTTP ' + a.status + '.'),
              stale: rs.some(function (r) { return r && r.stale; }),
              lock: !!(b.released || b.hold || b.issueSent)
            };
          }, function (e) {
            out.sentAny = true;                          // no clear answer: it may have landed, so the fresh read decides
            out.refusal = { status: 0, error: 'ix-content gave no answer (' + ((e && e.message) || 'the request failed') + '). The fresh read shows what landed.' };
          });
        });
      }, Promise.resolve());
    }).then(function () { return out; }, function (e) {
      out.refusal = { status: 0, error: (e && e.message) || 'the save could not be signed' };
      return out;
    });
  }
  // the value Webflow stored, compared with what was sent (TOAST-TRUTH)
  function normV(v) { if (v === false || v == null || v === '') return ''; if (Array.isArray(v)) return v.slice().sort().join(','); return String(v).trim(); }
  var CHECK_WORD = { ad: 'the ad', sponsor: 'the sponsor', note: 'the note', approval: 'the answer to the clone', design: 'the design',
                     designJson: 'the list', listDone: 'the Done tick', allocation: 'the print item', type: 'the type', assetType: 'the asset type',
                     slotKey: 'the slot key', position: 'the position', plan: 'the plan', name: 'the name' };   // HC-P-RV90-2
  // The Find's list and theme, read back from the echoed design-json
  function jsonSays(raw, it) {
    var o = null; try { o = raw ? JSON.parse(raw) : {}; } catch (e) { return 'the stored design settings cannot be read'; }
    if (it.listW && !sameIds(Array.isArray(o[it.key]) ? o[it.key] : [], it.ids)) return 'did not store the new list';
    if (it.theme !== undefined && themeWire(o.txaKicker || '') !== (it.theme || '')) return 'did not store the new theme';
    return '';
  }

  // ── Scenario 124, NEWSLETTER writes only (splash, nlmeta) ──
  function batchUrl(url, op, batchId, ops) {
    return url + (url.indexOf('?') < 0 ? '?' : '&') + 'op=' + encodeURIComponent(op) +
      '&batchId=' + encodeURIComponent(batchId) + '&batch=' + encodeURIComponent(JSON.stringify({ ops: ops }));
  }
  function chunkOps(url, op, batchId, ops) {
    if (batchUrl(url, op, batchId, ops).length <= BATCH_URL_CEILING) return [ops];
    var out = []; for (var i = 0; i < ops.length; i += BATCH_CHUNK) out.push(ops.slice(i, i + BATCH_CHUNK));
    return out;
  }
  // v1.10.5 — ix-content POST /newsletter/write when the page names ix-content; Scenario 124 only when it does not.
  var NL_MAX = 20;                                                            // ix-content NL_WRITE_MAX (HC-P-MC2-3)
  function nlWriterOn() { return !!(contentUrl() || blockWriter()); }
  function sendBatchCx(op, ops) {
    var batchId = 'rev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    var chunks = [], results = [], base = 0;
    for (var i = 0; i < ops.length; i += NL_MAX) chunks.push(ops.slice(i, i + NL_MAX));
    try { console.info('[ipp-revenue] NEWSLETTER ' + op + ' → ix-content /newsletter/write'); } catch (x) {}
    return memberToken().then(function (tok) {
      return chunks.reduce(function (chain, chunk, ci) {
        return chain.then(function () {
          return fetch(contentUrl() + '/newsletter/write', {
            method: 'POST', credentials: 'omit', ixLabel: 'Revenue save',
            headers: { 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json' },
            body: JSON.stringify({ taId: ((board() || {}).plan || {}).titleAdminId || '', op: op, batchId: batchId + (ci ? '-' + ci : ''), ops: chunk })
          }).then(function (r) {
            return r.text().then(function (t) {
              var body; try { body = JSON.parse(t); } catch (e) { body = null; }
              if (!r.ok) throw new Error((body && (body.error || body.err)) || ('ix-content answered HTTP ' + r.status + ' to ' + op + '.'));
              if (!body) throw new Error('ix-content sent a reply that is not JSON (' + op + ').');
              ((body && body.results) || []).forEach(function (row) {
                if (row.error && !row.err) row.err = row.error;
                if (row.warning) { try { console.warn('[ipp-revenue] ' + row.warning); } catch (x) {} }
                row.__idx = base + (Number(row.i) - 1); results.push(row);
              });
              base += chunk.length;
            });
          });
        });
      }, Promise.resolve());
    }).then(function () { return results; });
  }
  function sendBatch(url, op, ops) {
    if (contentUrl()) return sendBatchCx(op, ops);                          // v1.10.5
    try { console.info('[ipp-revenue] NEWSLETTER ' + op + ' → Scenario 124'); } catch (x) {}
    if (!url) return Promise.reject(new Error('this page names neither ix-content (PP_WEBHOOKS.content) nor Scenario 124 (PP_WEBHOOKS.blockWriter)'));
    var batchId = 'rev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    var chunks = chunkOps(url, op, batchId, ops), results = [], base = 0;
    return chunks.reduce(function (chain, chunk, ci) {
      return chain.then(function () {
        return fetch(batchUrl(url, op, batchId + (ci ? '-' + ci : ''), chunk), { method: 'GET', credentials: 'omit' })
          .then(function (r) {
            return r.text().then(function (t) {
              var body; try { body = JSON.parse(t); } catch (e) { body = null; }
              if (!r.ok) throw new Error((body && (body.error || body.err)) || ('Scenario 124 answered HTTP ' + r.status + ' to ' + op + '.'));
              if (!body) throw new Error('Scenario 124 sent a reply that is not JSON (' + op + ').');
              ((body && body.results) || []).forEach(function (row) { row.__idx = base + (Number(row.i) - 1); results.push(row); });
              base += chunk.length;
            });
          });
      });
    }, Promise.resolve()).then(function () { return results; });
  }
  function resultFor(results, i) { for (var n = 0; n < results.length; n++) if (results[n].__idx === i) return results[n]; return null; }
  function verdict(res, want) {
    if (!res) return 'no result came back';
    if (res.ok !== true || !res.id) return res.err || 'Webflow refused the write';
    var got = (res.fieldData || {}).asset;
    if (String(got == null ? '' : got) !== String(want == null ? '' : want)) return 'the splash did not keep the change';
    return '';
  }
  // items: [{ slotId, op:{...}, want }] -> Promise<[{ slotId, why }]>
  function stage(url, op, items) {
    if (!items.length) return Promise.resolve([]);
    return sendBatch(url, op, items.map(function (it) { return it.op; })).then(function (results) {
      return items.map(function (it, i) { var res = resultFor(results, i); return { slotId: it.slotId, why: verdict(res, it.want), res: res }; });
    }, function (e) {
      var why = (e && e.message) || 'the request failed';
      return items.map(function (it) { return { slotId: it.slotId, why: why }; });
    });
  }
  // v1.7.0 — Scenario 124 op nlmeta, one NEWSLETTER per op (as Words and Send Setup write).
  function nlStage(url, items) {
    if (!items.length) return Promise.resolve([]);
    return sendBatch(url, 'nlmeta', items.map(function (it) { return it.op; })).then(function (results) {
      return items.map(function (it, i) {
        var res = resultFor(results, i);
        return { slotId: it.slotId, why: !res ? 'no result came back' : (res.ok === true && res.id) ? '' : (res.err || 'Webflow refused the write') };
      });
    }, function (e) { var why = (e && e.message) || 'the request failed'; return items.map(function (it) { return { slotId: it.slotId, why: why }; }); });
  }

  // v1.7.0 — the clone answers each answered row still owes other tabs, as a field of the row's own update (v1.9.0).
  // A banner change (pick, remove, clone Delete) answers whatever ad was in the slot (ad, house);
  // Keep answers ad. A sponsor answer answers sponsor on every row of the section. A token whose
  // thing is no longer on the row (the old "yes" read as ad + sponsor) is not carried forward.
  function tokenWrites() {
    var rows = {}, out = [];
    function answer(s, t, key) {
      if (!s || s.isNew || !hasTok(s, t)) return;
      var r = rows[s.id] || (rows[s.id] = { s: s, key: key, gone: {} }); r.gone[t] = 1;
    }
    waiting().forEach(function (k) {
      var s = slotById(k), p = R.pending[k];
      if (!s || !p || p.saved || s.isNew || p.kind === 'delete') return;     // a deleted row needs no mark
      answer(s, 'ad', k);
      if (p.kind !== 'keep') answer(s, 'house', k);
    });
    sponWaiting().forEach(function (id) { var x = secById(id); if (x) x.slots.forEach(function (s) { answer(s, 'sponsor', SEC + id); }); });
    Object.keys(rows).forEach(function (id) {
      var r = rows[id], s = r.s;
      var rest = toks(s).filter(function (t) {
        if (r.gone[t]) return false;
        if (t === 'ad') return !!(s.asset && s.asset.id);
        if (t === 'sponsor') return !!(s.sponsor && s.sponsor.id);
        return true;
      });
      out.push({ slotId: r.key, row: s.id, tok: true, sets: [['approval', rest.join(',')]] });
    });
    return out;
  }
  // v1.7.0 — answers to a clone are worked out against the plan as it is NOW: read it fresh first.
  // v1.8.2 — a read that never answers, and a save that never ends, are released (HC-P-RV82-1)
  var READ_LIMIT_MS = 25000, SAVE_LIMIT_MS = 120000, SAVE_GUARD = null;
  function withLimit(pr, why) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { rej(new Error(why)); }, READ_LIMIT_MS);
      Promise.resolve(pr).then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
    });
  }
  function readBack(tries) {                                             // v1.8.3: three tries, 3 s apart (HC-P-RV83-1)
    tries = tries || 3;
    return freshRead().catch(function (e) {
      try { console.warn('[ipp-revenue] read-back failed, ' + (tries - 1) + ' tries left', e); } catch (x) {}
      if (tries <= 1) throw e;
      return new Promise(function (r) { setTimeout(r, 3000); }).then(function () { return readBack(tries - 1); });
    });
  }
  function freshRead() { return withLimit(IPP.board.load({ fresh: true }), 'the plan read did not answer in ' + (READ_LIMIT_MS / 1000) + ' s'); }
  function saveStopped(e) {
    clearTimeout(SAVE_GUARD); SAVE_GUARD = null;
    if (!R.saving) return;
    R.saving = false;
    try { console.error('[ipp-revenue] save stopped', e); } catch (x) {}
    toast('Save stopped: ' + ((e && e.message) || e || 'an unexpected error') + '. Reload to see what was written.', 'err');
    render();
  }
  function cloneAnswersWaiting() {
    var any = false;
    waiting().forEach(function (k) { var s = slotById(k), p = R.pending[k]; if (s && p && !p.saved && (hasTok(s, 'ad') || hasTok(s, 'house'))) any = true; });
    sponWaiting().forEach(function (id) { var x = secById(id); if (x && (x.slots.some(function (s) { return hasTok(s, 'sponsor'); }) || secKeyWaits(id))) any = true; });   // v1.7.2 key
    spWaiting().forEach(function (id) { if (spWaits(spById(id))) any = true; });
    var fs0 = findSlot(); if (fs0 && fToks(fs0).length && (FD.lists[fs0.id] || FD.cki[fs0.id])) any = true;   // v1.8.0
    return any;
  }
  function anyWaiting() { return !!(waiting().length || spWaiting().length || sponWaiting().length || fChanges() || doneWaiting()); }   // v1.10.0
  function save() {
    if (R.saving) return;
    if (!anyWaiting()) return;                                              // v1.8.0; v1.10.0 Done
    if (!cloneAnswersWaiting() || !(window.IPP && IPP.board && IPP.board.load)) { doSave(); return; }
    R.saving = true; render();
    freshRead().then(function () {                                          // v1.8.2: gives up after 25 s
        R.saving = false;
        if (!anyWaiting()) { render(); toast('Nothing left to save: those items were already answered on another tab.', 'info'); return; }
        try { doSave(); } catch (x) { R.saving = true; saveStopped(x); } },
      function (e) { R.saving = false; render(); toast('Can\u2019t save: the plan could not be read fresh first (' + ((e && e.message) || e) + '). Nothing was sent.', 'err'); });
  }
  function doSave() {
    if (R.saving) return;
    var keys = waiting(), spk = spWaiting(), sok = sponWaiting(); if (!keys.length && !spk.length && !sok.length && !fChanges() && !doneWaiting()) return;   // v1.8.0; v1.10.0 Done
    var dN = doneWaiting(), pnl0 = planNlId();                               // v1.10.0 the Done ticks, written after the rest lands
    var doneAt = {}; pillsShown().forEach(function (k) { doneAt[k] = doneNow(k); });   // v1.10.4 recorded now, before the changes land (S13 fault 1)
    if (locked()) { toast('Can\u2019t save: this plan is locked. Nothing was sent.', 'err'); return; }
    var b0 = board();
    if (!b0 || !b0.plan) { toast('Can\u2019t save: the plan has not been read yet.', 'err'); return; }
    var plan = b0.plan, F = fields() || {}, wi = b0.writeIds || { assetType: {}, blockType: {} };
    // every slug a Save may use, named by the plan data (ix-issue-data v1.0.180); never typed here
    var SL = { plan: bfSlug('plan'), name: bfSlug('name'), slotKey: bfSlug('slotKey'), position: bfSlug('position'), type: bfSlug('type'),
               assetType: bfSlug('assetType'), design: bfSlug('design'), designJson: bfSlug('designJson'), allocation: bfSlug('allocation'),
               note: noteField(), listDone: bfSlug('listDone'), ad: F.ad || '', sponsor: sponField() || '', approval: F.approval || '' };
    var names = {}, preFail = {}, creates = [], rowItems = [], dels = [], moves = [];

    // v1.6.5 notes: typed, deleted, cleared under an ad (RT-7a), moved (copied to other plans, then cleared here)
    var noteRows = {};
    Object.keys(R.notes).forEach(function (k) {
      var ns = slotById(k); if (!noteDirty(k) || !ns || ns.isNew) return;
      var txt = noteWire(R.notes[k].text);
      if (txt) { rowItems.push({ slotId: k, row: k, sets: [['note', txt]] }); noteRows[k] = 1; }
      else if (savedNote(ns)) { rowItems.push({ slotId: k, row: k, sets: [['note', '']] }); noteRows[k] = 1; }
    });
    Object.keys(R.noteDels).forEach(function (k) { var ds = slotById(k); if (!R.noteDels[k].saved && ds && !noteRows[k]) { rowItems.push({ slotId: k, row: k, sets: [['note', '']] }); noteRows[k] = 1; } });
    Object.keys(R.moves).forEach(function (k) { var ms = slotById(k); if (ms && savedNote(ms) && !R.moves[k].saved) moves.push({ slotId: k, text: noteWire(savedNote(ms)), planIds: R.moves[k].planIds.slice(), names: R.moves[k].names.slice() }); });
    var boardBase = String((window.PP_WEBHOOKS || {}).planBoard || '').split('?')[0];
    if (moves.length && !boardBase) { toast('Can\u2019t save: this page has no PP_WEBHOOKS.planBoard address, so the other plans cannot be read for Move to\u2026. Nothing was sent.', 'err'); return; }

    // v1.1 — one splash write per NEWSLETTER (Scenario 124), built here so Make types no field name.
    var SF = (spBoard() || {}).fields;
    var spItems = spk.filter(function (id) { return R.sp[id].kind !== 'keep'; }).map(function (id) {   // v1.7.0 Keep writes no splash fields
      var p = R.sp[id], a = p.kind === 'pick' ? adById(p.adId) : null, fd = {};
      fd[SF.image] = a ? a.splash : null;
      fd[SF.go] = a ? (a.redirect || null) : null;
      fd[SF.name] = a ? (a.customer || a.name || null) : null;      // HC-P-RV1-5
      return { slotId: SP + id, op: { id: id, fImage: SF.image, body: JSON.stringify({ fieldData: fd }) }, want: a ? a.splash : '' };
    });

    // banner slots: new slots (v1.4, house Add back v1.6.11), picks, Keep, Remove, clone Delete, Delete slot
    var at = addType();
    keys.forEach(function (k) {
      var s = slotById(k), p = R.pending[k]; if (!s) return;
      names[k] = slotName(s);
      if (s.isNew) {
        var add0 = addOf(k) || {};                                              // v1.6.11 Add back carries its own type and design
        var ath = add0.assetTypeHash || (wi.assetType || {}).ad, bth = add0.blockTypeHash || (at && at.blockType ? (wi.blockType || {})[at.blockType] : '');
        if (!at && !add0.house) { preFail[k] = 'the plan data names no Add type for banners (IX_CONFIG.addTypes.ad)'; return; }
        if (!ath) { preFail[k] = 'no option id for asset type \u201cad\u201d (plan data writeIds)'; return; }
        if (add0.house && !bth) { preFail[k] = 'the Default Layout row for ' + add0.house + ' names no block type'; return; }
        if (!add0.house && at.blockType && !bth) { preFail[k] = 'no option id for block type \u201c' + at.blockType + '\u201d'; return; }
        var pos = s.position, sk = 'slot-' + pos, did = add0.house ? (add0.designId || '') : (at.designId || '');   // HC-P-IPP3-6 naming
        var sets = [['plan', plan.id], ['name', (plan.name || 'Plan') + '-b' + pos], ['slotKey', sk], ['position', pos], ['assetType', ath]];
        if (bth) sets.push(['type', bth]);
        if (did) sets.push(['design', did]);
        if (p && p.kind === 'pick') sets.push(['ad', p.adId]);
        creates.push({ slotId: k, row: k, create: true, sets: sets });
        return;
      }
      if (!p || p.saved) return;                                                   // v1.6.5 a note change alone: no ad op
      if (p.kind === 'delete') { dels.push({ slotId: k, row: k }); return; }
      if (p.kind === 'pick' || (p.kind === 'keep' && p.adId)) rowItems.push({ slotId: k, row: k, sets: [['ad', p.adId]] });   // v1.7.4 Keep
      if (p.kind === 'remove' || p.kind === 'cdel') rowItems.push({ slotId: k, row: k, sets: [['ad', null]] });             // v1.7.0 cdel empties the slot
      if (p.kind === 'pick' && savedNote(s) && !noteRows[k]) rowItems.push({ slotId: k, row: k, quiet: true, sets: [['note', '']] });   // v1.6.5 RT-7a: an ad in a noted slot takes the note off
    });
    if (Object.keys(preFail).length) {
      Object.keys(preFail).forEach(function (k) { R.fails[k] = preFail[k]; });
      render(); toast('Can\u2019t save: ' + Object.keys(preFail).map(function (k) { return names[k] + ' (' + preFail[k] + ')'; }).join('; ') + '. Nothing was sent.', 'err'); return;
    }
    keys.forEach(function (k) {                                              // v1.6.5 a note change alone needs a name too
      var s = slotById(k); if (s && !names[k]) names[k] = slotName(s);
      var p = R.pending[k];
      if (p && !p.saved) return;
      if (noteDirty(k) || (R.noteDels[k] && !R.noteDels[k].saved)) names[k] = slotName(s) + ' note';
      if (R.moves[k] && !R.moves[k].saved) names[k] = slotName(s) + ' note (move)';
    });
    spk.forEach(function (id) { var n = spById(id); names[SP + id] = n ? spName(n) : 'Splash'; });
    // v1.5 sponsors: every row of the section
    sok.forEach(function (id) {
      var x = secById(id), p = R.spon[id], k = SEC + id; if (!x) return;
      names[k] = x.name + ' sponsor';
      x.slots.forEach(function (s) {
        var cur = s.sponsor && s.sponsor.id ? s.sponsor.id : '';
        if (p.kind === 'set' && cur !== p.custId) rowItems.push({ slotId: k, row: s.id, sets: [['sponsor', p.custId]] });
        if (p.kind === 'clear' && cur) rowItems.push({ slotId: k, row: s.id, sets: [['sponsor', null]] });
      });
    });
    // v1.7.0 — the tokens each answered row still owes other tabs
    tokenWrites().forEach(function (t) { rowItems.push(t); });
    // v1.7.0 — the NEWSLETTER's remaining clone-pending keys, for each answered splash (Scenario 124 nlmeta)
    var CPF = cpField(), nlOps = [], nlAns = {};                       // v1.7.2: one write per newsletter, splash and sponsors together
    function nlAnswer(nlId, slotId, gone) { var a = nlAns[nlId] || (nlAns[nlId] = { slotIds: [], gone: {}, add: [] }); a.slotIds.push(slotId); gone.forEach(function (g) { a.gone[g] = 1; }); return a; }
    spk.forEach(function (id) { if (spWaits(spById(id))) nlAnswer(id, SP + id, ['splash']); });
    var pnl = planNlId(), pcp = nlPending(pnl);
    if (pnl && (pcp.indexOf('sponsors') >= 0 || pcp.some(function (t) { return t.indexOf('spon:') === 0; }))) {
      var answered = sok.filter(function (id) { return secKeyWaits(id); });
      if (answered.length) {
        var a0 = null;
        answered.forEach(function (id) { a0 = nlAnswer(pnl, SEC + id, ['spon:' + id]); });
        if (pcp.indexOf('sponsors') >= 0) {                                // the whole-issue key becomes one key per section still to answer
          a0.gone.sponsors = 1;
          sections().forEach(function (x) { if (answered.indexOf(x.id) < 0) a0.add.push('spon:' + x.id); });
        }
      }
    }
    Object.keys(nlAns).forEach(function (nlId) {
      var a = nlAns[nlId], rest = nlPending(nlId).filter(function (t) { return !a.gone[t]; });
      a.add.forEach(function (t) { if (rest.indexOf(t) < 0) rest.push(t); });
      var fd = {}; fd[CPF] = rest.length ? rest.join(',') : null;
      nlOps.push({ slotId: a.slotIds[0], slotIds: a.slotIds, nlId: nlId, gone: Object.keys(a.gone), op: { id: nlId, body: JSON.stringify({ fieldData: fd }) } });
    });
    if (nlOps.length && !CPF) { toast('Can\u2019t save: the plan data does not name the clone-pending field (publish.fields.clonePending, Data Worker v1.0.133). Nothing was sent.', 'err'); return; }
    if (spItems.length && (!SF || !SF.image || !SF.go || !SF.name)) { toast('Can\u2019t save: the plan data does not name the splash fields (Data Worker v1.0.27). Nothing was sent.', 'err'); return; }
    if (dN && !pnl0) { toast('Can\u2019t save the Done ticks: this plan has no newsletter yet. Nothing was sent.', 'err'); return; }   // v1.10.0
    if (dN && !doneFieldOk()) { toast('Can\u2019t save the Done ticks: NEWSLETTERS has no Revenue Done field (revenue-done), or the plan data does not name it (ix-issue-data v1.0.210 or later). Nothing was sent.', 'err'); return; }
    if (dN) names['done:' + pnl0] = 'Done ticks';
    if ((spItems.length || nlOps.length || dN) && !nlWriterOn()) { toast('Can\u2019t save: this page names neither ix-content (PP_WEBHOOKS.content) nor Scenario 124 (PP_WEBHOOKS.blockWriter), which write the newsletter. Nothing was sent.', 'err'); return; }   // v1.10.5
    // v1.8.0 — The Find's writes, worked out before anything is sent (v1.9.0: fields of its row's update)
    var fp = fChanges() ? fPlan() : { creates: [], rows: [], dels: [], lists: [], flags: [] };
    if (fp.err) { toast('Can\u2019t save: ' + fp.err + '. Nothing was sent.', 'err'); return; }
    var fnm = findName();
    fp.creates.concat(fp.rows, fp.dels, fp.lists, fp.flags).forEach(function (it) {
      names[it.slotId] = it.slotId === 'find:add' ? fnm + ' (adding it)' : it.slotId.indexOf('find:rm:') === 0 ? fnm + ' (removing it)' : it.slotId.indexOf('find:done:') === 0 ? fnm + ' Done picking' : fnm; });
    fp.creates.forEach(function (it) { creates.push(it); });
    fp.rows.concat(fp.lists, fp.flags).forEach(function (it) { rowItems.push(it); });
    fp.dels.forEach(function (it) { dels.push(it); });
    var nbOps = creates.length + rowItems.length + dels.length + moves.length;
    if (nbOps && !contentUrl()) { toast('Can\u2019t save: this page has no PP_WEBHOOKS.content address (ix-content). Nothing was sent.', 'err'); return; }
    if (nbOps && !plan.titleAdminId) { toast('Can\u2019t save: the plan data has no title id. Nothing was sent.', 'err'); return; }

    // ── the rows. One update per row; creates first, deletes last (HC-P-RV90-3)
    var removedRow = {}; dels.forEach(function (d) { removedRow[d.row] = 1; });
    var ups = {}, upOrder = [], used = {}, clash = '';
    function up(rowId, version, tier, planName) {
      if (!ups[rowId]) { ups[rowId] = { id: rowId, version: version, tier: tier, planName: planName || '', fields: {}, items: [] }; upOrder.push(rowId); }
      else if (tier > ups[rowId].tier) ups[rowId].tier = tier;
      return ups[rowId];
    }
    function apply(target, it) {
      it.checks = [];
      (it.sets || []).forEach(function (kv) {
        used[kv[0]] = 1; var slug = SL[kv[0]]; if (!slug) return;
        var v = kv[1];
        if (hasOwn(target.fields, slug) && normV(target.fields[slug]) !== normV(v)) {
          if (kv[0] === 'approval') {                                       // two answers on one row: keep only what both still owe
            var mine = String(v || '').split(',').filter(Boolean);
            v = String(target.fields[slug] || '').split(',').filter(function (t) { return t && mine.indexOf(t) >= 0; }).join(',');
          } else clash = clash || ((names[it.slotId] || 'A block') + ' has two changes to ' + (CHECK_WORD[kv[0]] || kv[0]));
        }
        target.fields[slug] = v; it.checks.push([kv[0], slug, v, target]);
      });
    }
    creates.forEach(function (it) { it.fields = {}; apply(it, it); });
    rowItems.forEach(function (it) {
      if (removedRow[it.row]) { it.skipped = true; return; }
      var u = up(it.row, verOfRow(it.row), it.tier || 1);
      u.items.push(it); apply(u, it);
    });

    closeMove();
    FD.fails = {};
    R.saving = true; R.fails = {}; R.spFails = {}; R.sponFails = {}; render();
    clearTimeout(SAVE_GUARD); SAVE_GUARD = setTimeout(function () { saveStopped(new Error('the save ran past ' + (SAVE_LIMIT_MS / 1000) + ' s')); }, SAVE_LIMIT_MS);   // v1.8.2
    var failed = {}, notes = [], moveCreates = [], moveFills = [];
    function fail(k, why) { if (k && why && !failed[k]) failed[k] = why; }
    function stop(msg) { clearTimeout(SAVE_GUARD); SAVE_GUARD = null; R.saving = false; render(); toast(msg, 'err'); }

    // v1.6.5 — Move to…: read each target plan, take its lowest open banner slot or add one
    function prepMoves() {
      if (!moves.length) return Promise.resolve();
      var seen = {};
      return moves.reduce(function (chain, m) {
        return m.planIds.reduce(function (ch, pid, pi) {
          return ch.then(function () {
            var rd = seen[pid] || (seen[pid] = fetch(boardBase + '?planId=' + encodeURIComponent(pid) + '&fresh=1', { method: 'GET', credentials: 'omit' })
              .then(function (r) { return r.json(); }).then(function (j) { if (!j || j.ok === false || !j.plan) throw new Error((j && j.error) || 'the plan could not be read'); return j; }));
            return rd.then(function (tb) {
              var name = m.names[pi] || (tb.plan && tb.plan.name) || 'the plan';
              if (tb.plan && tb.plan.locked) throw new Error(name + ' is locked, so the note cannot go there.');
              var taken = {}; moveFills.forEach(function (x) { if (x.planId === pid) taken[x.row] = 1; });
              var open = (tb.slots || []).filter(function (x) { return x.assetType === 'ad' && !(x.asset && x.asset.id) && !x.note && !taken[x.id]; })
                .sort(function (x, y) { return Number(x.position) - Number(y.position); })[0];
              if (open) {
                if (!Number.isInteger(open.version)) throw new Error('the open slot on ' + name + ' carries no version, so ix-content cannot check it. Reload and try again.');
                moveFills.push({ slotId: m.slotId, planId: pid, planName: name, row: open.id, version: open.version, sets: [['note', m.text]] });
                return;
              }
              var at2 = tb.addTypes && tb.addTypes.ad, tw = (tb.writeIds || {}).assetType || {}, tbt = (tb.writeIds || {}).blockType || {};
              if (!at2 || !tw.ad) throw new Error(name + ' has no open banner slot and cannot add one (IX_CONFIG.addTypes.ad).');
              var usedPos = {}, last = 0; (tb.slots || []).forEach(function (x) { usedPos[x.position] = 1; if (x.position > last) last = x.position; }); moveCreates.forEach(function (x) { if (x.planId === pid) usedPos[x.position] = 1; });
              var pos = Math.floor(last) + 1; while (usedPos[pos]) pos++;
              var sets = [['plan', pid], ['name', ((tb.plan && tb.plan.name) || 'Plan') + '-b' + pos], ['slotKey', 'slot-' + pos], ['position', pos], ['assetType', tw.ad], ['note', m.text]];
              if (at2.blockType && tbt[at2.blockType]) sets.push(['type', tbt[at2.blockType]]);
              if (at2.designId) sets.push(['design', at2.designId]);
              moveCreates.push({ slotId: m.slotId, planId: pid, planName: name, position: pos, row: 'mc:' + m.slotId + ':' + pid, create: true, sets: sets });
            });
          });
        }, chain);
      }, Promise.resolve()).then(function () {
        moveCreates.forEach(function (it) { it.fields = {}; apply(it, it); });
        moveFills.forEach(function (it) { var u = up(it.row, it.version, 0, it.planName); u.items.push(it); apply(u, it); });
        // the note leaves this slot in the same Save, after every copy (a refused copy stops it)
        moves.forEach(function (m) {
          var it = { slotId: m.slotId, row: m.slotId, tier: 2, sets: [['note', '']] };
          if (removedRow[it.row]) { it.skipped = true; return; }
          var u = up(it.row, verOfRow(it.row), 2); u.items.push(it); apply(u, it);
        });
      });
    }

    prepMoves().then(function () { return 'moved'; }, function (e) {
      stop('Can\u2019t save: ' + ((e && e.message) || 'another plan could not be read for Move to\u2026') + '. Nothing was sent.');
      return 'stopped';
    }).then(function (pm) {
      if (pm === 'stopped') return 'stopped';
      // every slug this Save needs must be named by the plan data
      var noSlug = Object.keys(used).filter(function (k) { return !SL[k]; });
      if (noSlug.length) { stop('Can\u2019t save: the plan data does not name ' + (noSlug.length === 1 ? 'the field ' : 'the fields ') + noSlug.join(', ') + ' (blockFields and adFields, ix-issue-data v1.0.180 or later). Nothing was sent.'); return 'stopped'; }
      if (clash) { stop('Can\u2019t save: ' + clash + '. Cancel one of them, then Save. Nothing was sent.'); return 'stopped'; }
      // every update and delete needs the version the page read
      var noVer = upOrder.filter(function (rid) { return ups[rid].version == null; }).concat(dels.filter(function (d) { return verOfRow(d.row) == null; }).map(function (d) { return d.row; }));
      if (noVer.length) { stop((noVer.length === 1 ? '1 block carries' : noVer.length + ' blocks carry') + ' no version, so ix-content cannot check ' + (noVer.length === 1 ? 'it' : 'them') + ': ' + versionWhy() + '. Reload the page and try again. Nothing was sent.'); return 'stopped'; }

      // the ops, in order: creates, updates (other plans, this plan, slots a moved note leaves), deletes
      var ops = [], opItems = [];
      creates.concat(moveCreates).forEach(function (it) { ops.push({ op: 'create', fields: it.fields }); opItems.push({ kind: 'create', items: [it], planName: it.planName || '' }); });
      upOrder.slice().sort(function (a, b) { return ups[a].tier - ups[b].tier; }).forEach(function (rid) {
        var u = ups[rid]; if (!Object.keys(u.fields).length) return;
        ops.push({ op: 'update', id: rid, version: u.version, fields: u.fields }); opItems.push({ kind: 'update', items: u.items, row: rid, planName: u.planName });
      });
      dels.forEach(function (d) { ops.push({ op: 'delete', id: d.row, version: verOfRow(d.row) }); opItems.push({ kind: 'delete', items: [d], row: d.row }); });

      return (ops.length ? sendAll('/nl-blocks/batch', ops) : Promise.resolve({ results: [], sentAny: false, refusal: null })).then(function (out) {
        var staleRows = 0, staleOther = [];
        opItems.forEach(function (oi, i) {
          var res = out.results[i], opWhy = '';
          if (!res) opWhy = out.refusal ? out.refusal.error : 'no result came back';
          else if (res.error) opWhy = res.stale ? STALE_LINE : res.error;
          if (res && res.stale) { if (oi.planName) staleOther.push(oi.planName); else staleRows++; }
          var fd = (res && res.row && res.row.fields) || {};
          oi.items.forEach(function (it) {
            var why = opWhy;
            if (!why) {
              if (oi.kind === 'delete') why = res.deleted === true ? '' : 'the row was not deleted';
              else if (!res.ok || !res.row) why = 'ix-content answered without the row';
              else (it.checks || []).forEach(function (ck) {
                if (why) return;
                var got = fd[ck[1]], want = ck[3] ? ck[3].fields[ck[1]] : ck[2];   // the value the op carried
                if (ck[0] === 'designJson') why = jsonSays(got, it);
                else if (ck[0] === 'position' ? Number(got) !== Number(want) : normV(got) !== normV(want)) why = 'did not store ' + (CHECK_WORD[ck[0]] || ck[0]);
              });
            }
            it.why = why;
            if (why) fail(it.slotId, it.planName ? it.planName + ': ' + why : why);
          });
        });

        if (!out.sentAny && out.refusal) {
          // nothing was sent: keep every change, re-read, and mark what stopped it (S6 ruling 3 words)
          var otherU = staleOther.filter(function (x, i, a) { return a.indexOf(x) === i; });
          var look = staleRows ? 'Look over the ' + (staleRows === 1 ? 'block with the gold ring' : 'blocks with gold rings') + (otherU.length ? ' and ' + otherU.join(', ') : '')
            : 'Look over ' + (otherU.length ? otherU.join(', ') : 'the plan');
          var head = out.refusal.stale && !out.refusal.lock ? 'Someone else changed this plan' : 'Not saved';
          var detail = out.refusal.lock ? out.refusal.error + (/Nothing was sent/.test(out.refusal.error) ? '' : ' Nothing was sent.')
            : out.refusal.stale ? 'We added their change and kept yours. ' + look + ', then Save again.'
            : out.refusal.error + (/Nothing was sent/.test(out.refusal.error) ? '' : ' Nothing was sent.');
          var marks = {};
          opItems.forEach(function (oi, i) {
            var res = out.results[i]; if (!res || !res.error || oi.planName) return;
            oi.items.forEach(function (it) { marks[it.slotId] = res.stale ? STALE_LINE : res.error; });
          });
          clearTimeout(SAVE_GUARD); SAVE_GUARD = null; R.saving = false;
          sayHead(head, detail, 'err');
          return IPP.board.load({ fresh: true }).then(function () {}, function () {}).then(function () {
            Object.keys(marks).forEach(function (k) { markFail(k, marks[k]); });
            render();
          }).then(function () { return 'stopped'; });
        }
        if (out.refusal) notes.push('a later batch was refused: ' + out.refusal.error);
        // anything the batch did not land stops its NEWSLETTER answer
        return stage(blockWriter(), 'splash', spItems).then(function (r3) {           // v1.1
          r3.forEach(function (x) { fail(x.slotId, x.why); });
          if (dN) { var dop = doneOp(failed, pnl0, doneAt); if (dop) nlOps.push(dop); }      // v1.10.0 the Done ticks, after the rest has landed
          return nlStage(blockWriter(), nlOps.filter(function (o) { return !o.slotIds.some(function (k) { return failed[k]; }); }));   // v1.7.0; v1.7.2 every answer on the op landed
        }).then(function (rn) {
          rn.forEach(function (x) { if (!x.why) return; nlOps.forEach(function (o) { if (o.slotId === x.slotId) o.slotIds.forEach(function (k) { fail(k, x.why); }); }); });
          // v1.7.0 the clone-pending answer counts only when a fresh read shows it
          var sent = nlOps.filter(function (o) { return !o.slotIds.some(function (k) { return failed[k]; }); });
          if (!sent.length || !(window.IPP && IPP.board && IPP.board.load)) return;
          function failAll(o, why) { o.slotIds.forEach(function (k) { failed[k] = why; }); }
          return readBack(3).then(function () {                                   // v1.8.2: gives up after 25 s; v1.8.3 three tries
            sent.forEach(function (o) {
              if (o.done) { if (savedTokens().slice().sort().join(',') !== o.done.slice().sort().join(',')) failAll(o, 'the newsletter did not keep the Done ticks'); return; }   // v1.10.0
              var now = nlPending(o.nlId); if (o.gone.some(function (g) { return now.indexOf(g) >= 0; })) failAll(o, 'the newsletter did not keep the answer'); });   // v1.7.2
          }, function (e) { var why = 'could not read the plan back: ' + ((e && e.message) || e); try { console.error('[ipp-revenue] read-back gave up', e); } catch (x) {}   // v1.8.3 the real reason
            sent.forEach(function (o) { failAll(o, why); }); });
        });
      }).then(function (said) {
        if (said === 'stopped') return;
        var okN = 0;
        keys.forEach(function (k) {
          if (failed[k]) { R.fails[k] = failed[k]; return; }
          okN++;
          if (isNew(k)) { var ad = addOf(k); if (ad) ad.saved = true; if (R.pending[k]) R.pending[k].saved = true; }
          else if (R.pending[k]) R.pending[k].saved = true;
          if (R.notes[k]) R.notes[k].saved = true;             // v1.6.5
          if (R.noteDels[k]) R.noteDels[k].saved = true;
          if (R.moves[k]) R.moves[k].saved = true;
        });
        sok.forEach(function (id) {                                // v1.5
          if (failed[SEC + id]) R.sponFails[id] = failed[SEC + id];
          else if (R.spon[id]) { R.spon[id].saved = true; okN++; }
          else okN++;                                              // v1.10.8
        });
        spk.forEach(function (id) {
          if (failed[SP + id]) R.spFails[id] = failed[SP + id];
          else if (R.sp[id]) { R.sp[id].saved = true; okN++; if (R.sp[id].kind !== 'keep') refreshSplash(id); }
          else okN++;                                              // v1.10.8 the read-back already showed it landed
        });
        okN += fFinish(fp, failed);                                // v1.8.0
        if (dN) { if (failed['done:' + pnl0]) R.doneFail = failed['done:' + pnl0]; else { R.done = {}; R.skip = {}; R.doneFail = ''; okN += dN; } }   // v1.10.0
        clearTimeout(SAVE_GUARD); SAVE_GUARD = null;               // v1.8.2
        R.saving = false;
        var badN = Object.keys(failed).length;
        if (!badN) toast('Saved ' + okN + ' change' + (okN === 1 ? '' : 's') + '.' + (notes.length ? ' Note: ' + notes.join('; ') + '.' : ''), notes.length ? 'info' : 'ok');
        else toast(badN + ' change' + (badN === 1 ? '' : 's') + ' not saved: ' +
          Object.keys(failed).map(function (k) { return (names[k] || 'A change') + ' (' + failed[k] + ')'; }).join('; ') +
          (okN ? '. ' + okN + ' saved.' : '.') + (notes.length ? ' Note: ' + notes.join('; ') + '.' : ''), 'err');
        render();
        // v1.10.0 then the sends follow what the plan holds (ruling 11), from the fresh read
        if (window.IPP && IPP.board) IPP.board.load({ fresh: true }).then(function () { return obSync(); }, function () { render(); }).catch(function (e) { try { console.error('[ipp-revenue] counting sends failed', e); } catch (x) {} });
      });
    }).catch(saveStopped);                                         // v1.8.2: never stuck
  }
  // v1.9.0 — a failure line on the right tile, by its key
  function markFail(k, why) {
    if (!k) return;
    if (k.indexOf('done:') === 0) { R.doneFail = why; return; }              // v1.10.0
    if (k.indexOf(SEC) === 0) { R.sponFails[k.slice(SEC.length)] = why; return; }
    if (k.indexOf(SP) === 0) { R.spFails[k.slice(SP.length)] = why; return; }
    if (k === 'find:add') { FD.fails.add = why; return; }
    if (k.indexOf('find:rm:') === 0) { FD.fails[k.slice(8)] = why; return; }
    if (k.indexOf('find:done:') === 0) { FD.fails['done:' + k.slice(10)] = why; return; }
    if (k.indexOf('find:') === 0) { FD.fails[k.slice(5)] = why; return; }
    R.fails[k] = why;
  }

  // v1.1 — refill the Worker's splash cache, so the splash page shows the
  // change now rather than after the cache time. Best effort: the save
  // already read back; a failure here only delays the splash page.
  function refreshSplash(id) {
    var n = spById(id); if (!n || !n.resolver) return;
    fetch(n.resolver + (n.resolver.indexOf('?') < 0 ? '?' : '&') + 'fresh=1', { method: 'GET', credentials: 'omit' })
      .catch(function () { console.warn('[IPP] Revenue: splash cache refresh failed for ' + id); });
  }

  // ════════════════════════════════════════════════════════════
  // v1.8.0 — THE FIND ON REVENUE (Text ads pill). Moved from ipp-picker v1.70, which no longer draws it.
  // The block is a list: its businesses (ADS ids) in design-json txaAds, its theme in txaKicker. Since v1.9.0
  // every Find write (list, theme, Done picking, the design for the count, the clone answers, adding and
  // removing the block, taking a held print item out) goes through ix-content /nl-blocks/batch with the rest
  // of the Save. Everything waits in FD until Save; each value is judged from the echoed row (TOAST-TRUTH).
  // ════════════════════════════════════════════════════════════
  var FD = { lists: {}, done: {}, themes: {}, cki: {}, add: null, remove: {}, clears: {}, fails: {}, drag: null };
  var TXT = 'text-ad';                                             // HC-P-RV80-1 the asset type The Find holds (Worker LIST_KEYS)
  var TXA_TOK = 'txa:';                                            // HC-P-PK69-1, moved here with The Find
  var THEME_MAX = 80;                                              // HC-P-PK57-2, moved
  var FIND_W = { theme: 'This issue\u2019s theme', themePh: 'For example: Holiday lineup in Wyckoff', sub: 'Text ads in this issue',   // HC-P-RV80-2
    order: 'Businesses run in this order. Drag a tile to reorder.', done: 'Done picking', add: 'Add business', noFind: 'This issue has no Find.',
    addFind: 'Add The Find', noCur: 'No current text ad' };
  function findMax() { var v = Number((window.IX_CONFIG || {}).findMax); return v > 0 ? Math.floor(v) : 6; }   // HC-P-PK58-1, moved
  function findSlots() { var b = board(); return ((b && b.slots) || []).filter(function (s) { return s.assetType === TXT; }); }
  function findSlot() { var l = findSlots().filter(function (s) { return !FD.remove[s.id]; }); return l[0] || null; }
  function findEntry() { var c = (board() && board().catalog) || []; for (var i = 0; i < c.length; i++) if (c[i] && c[i].blocks !== false && c[i].assetType === TXT) return c[i]; return null; }
  function findName() { var e = findEntry(); return (e && (e.sectionName || e.name)) || 'The Find'; }
  function findOn() { return !!findSlot() || !!FD.add || !!findEntry(); }          // the pill shows when the title can have a Find
  function blockF(k) { var b = board(); return (b && b.blockFields && b.blockFields[k]) || ''; }
  function fBlocked(s) {
    if (!s.list || !s.list.key) return 'The plan data does not say where this list is stored (Data Worker v1.0.18).';
    if (s.list.jsonOk === false) return 'This block\u2019s design settings cannot be read, so its list cannot be written. Fix them on the Layout tab first.';
    return '';
  }
  function fLabel(s) { return String((s && s.blockType) || '').toUpperCase(); }
  function fCountDesigns(s) { var dc = (board() && board().designChoices) || {}, l = dc[fLabel(s)] || []; return l.filter(function (d) { return d && Number.isInteger(d.itemCount) && d.itemCount > 0; }); }
  function fCounts(s) { var out = []; fCountDesigns(s).forEach(function (d) { if (out.indexOf(d.itemCount) < 0) out.push(d.itemCount); }); return out.sort(function (a, b) { return a - b; }); }
  function fFree(s) { return !fCounts(s).length; }                              // no design carries a count: the limit is findMax
  function fMax(s) { var c = fCounts(s); return c.length ? c[c.length - 1] : findMax(); }
  function fWords(l) { return l.length < 2 ? String(l[0] || '') : l.slice(0, -1).join(', ') + ' or ' + l[l.length - 1]; }
  function fCountWhy(s, n) {
    if (!n) return '';
    if (fFree(s)) return n > findMax() ? findName() + ' takes up to ' + findMax() + ' businesses. You have ' + n + '.' : '';
    var ok = fCounts(s); return ok.indexOf(n) < 0 ? 'Businesses take ' + fWords(ok) + ' items. You have ' + n + '.' : '';
  }
  function fDesignFor(s, n) {
    var rows = fCountDesigns(s).filter(function (d) { return d.itemCount === n; }), mine = rows.filter(function (d) { return d.mine; }), pool = mine.length ? mine : rows;
    if (pool.length === 1) return { id: pool[0].id, name: pool[0].name };
    return { why: pool.length ? pool.length + ' designs are made for ' + n + ' ' + fLabel(s) + ' items; keep one, or give this title its own' : 'no design is made for ' + n + ' ' + fLabel(s) + ' items' };
  }
  function fSaved(s) { return ((s && s.list && s.list.ids) || []).slice(); }
  function fNow(s) { return FD.lists[s.id] ? FD.lists[s.id].ids.slice() : fSaved(s); }
  function sameIds(a, b) { if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  function fSetIds(s, ids) {
    var mx = fMax(s);
    if (mx && ids.length > mx) { toast(findName() + ' takes up to ' + mx + ' businesses. Remove one to add another.', 'info'); return false; }
    if (sameIds(ids, fSaved(s)) && s.list.from !== 'reference') delete FD.lists[s.id]; else FD.lists[s.id] = { ids: ids, base: (FD.lists[s.id] && FD.lists[s.id].base) || fSaved(s) };   // v1.9.0 base: what the list was when you started
    delete FD.fails[s.id];
    var d = FD.done[s.id];                                                       // a list change unticks Done; taking it back puts it back
    if (FD.lists[s.id]) { if (s.listDone === true && !(d && !d.auto)) FD.done[s.id] = { on: false, auto: true }; }
    else if (d && d.auto) delete FD.done[s.id];
    return true;
  }
  // theme
  function themeWire(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, THEME_MAX); }
  function themeSaved(s) { return s && s.themeFrom === 'block' ? themeWire(s.theme) : ''; }
  function themeNow(s) { return Object.prototype.hasOwnProperty.call(FD.themes, s.id) ? FD.themes[s.id] : themeSaved(s); }
  function themeDirty(s) { return !!s && Object.prototype.hasOwnProperty.call(FD.themes, s.id) && themeWire(FD.themes[s.id]) !== themeSaved(s); }
  // done
  function fDoneNow(s) { var d = FD.done[s.id]; return d ? !!d.on : s.listDone === true; }   // v1.10.4 was doneNow, shadowed by the pill's
  // clone tokens (txa:<id>)
  function fToks(s) { return (s && Array.isArray(s.pending)) ? s.pending : []; }
  function fHasTok(s, id) { return fToks(s).indexOf(TXA_TOK + id) >= 0; }
  function fKept(s, id) { return !!(FD.cki[s.id] && FD.cki[s.id][id]); }
  function fPink(s, id) { return fHasTok(s, id) && fNow(s).indexOf(id) >= 0 && !fKept(s, id); }
  function fPinkList() { var s = findSlot(); if (!s || locked()) return []; return fSaved(s).filter(function (id) { return fPink(s, id); }); }
  function fKeepAll() { var s = findSlot(); if (!s) return; fPinkList().forEach(function (id) { (FD.cki[s.id] = FD.cki[s.id] || {})[id] = true; }); }
  function fKeptCount(s) { var c = FD.cki[s.id]; if (!c) return 0; var now = fNow(s); return Object.keys(c).filter(function (id) { return now.indexOf(id) >= 0 && fHasTok(s, id); }).length; }
  // one item's words: the customer's current row (customers[].current.text, ix-issue-data v1.0.159), else the block's item
  function fItem(s, id) {
    var x = cix().byAd[id], it = null;
    ((s && s.items) || []).forEach(function (i) { if (i && i.id === id) it = i; });
    var row = x ? x.row : null, pa = poolAd(id);
    return { id: id, title: (row && (row.title || row.name)) || (it && (it.title || it.name)) || (pa && pa.name) || 'Text ad',   // v1.8.1 item words
             text: (row && (row.text || (x.shape === 'text' ? row.picture : ''))) || (it && it.text) || '',
             who: (x && x.cust.name) || (pa && pa.customer) || (it && it.business) || '', custId: (x && x.cust.id) || (pa && pa.customerId) || '',
             missing: !!(it && it.missing) };
  }
  function fChanges() {
    var n = 0, s = findSlot();
    if (FD.add) n++;
    n += Object.keys(FD.remove).length + Object.keys(FD.clears).length;
    if (s) { if (FD.lists[s.id]) n++; if (themeDirty(s)) n++; if (FD.done[s.id]) n++; n += FD.lists[s.id] ? 0 : fKeptCount(s); }
    return n;
  }
  function fParts() {
    var out = [], s = findSlot(), nm = findName();
    if (FD.add) out.push(nm + ': added');
    Object.keys(FD.remove).forEach(function () { out.push(nm + ': removed'); });
    Object.keys(FD.clears).forEach(function () { out.push(nm + ': print item out'); });
    if (s) {
      if (FD.lists[s.id]) { var add = fNow(s).filter(function (id) { return fSaved(s).indexOf(id) < 0; }), rm = fSaved(s).filter(function (id) { return fNow(s).indexOf(id) < 0; });
        out.push(nm + ': ' + (add.length === 1 && !rm.length ? fItem(s, add[0]).who + ' goes in' : rm.length === 1 && !add.length ? fItem(s, rm[0]).who + ' comes out' : add.length || rm.length ? 'list changed' : 'new order')); }
      if (themeDirty(s)) out.push(nm + ': theme');
      if (FD.done[s.id] && !FD.done[s.id].auto) out.push(nm + ': ' + (FD.done[s.id].on ? 'done picking' : 'not done'));
      if (!FD.lists[s.id] && fKeptCount(s)) out.push(nm + ': ' + fKeptCount(s) + ' kept');
    }
    return out;
  }
  function fCancelAll() { FD.lists = {}; FD.done = {}; FD.themes = {}; FD.cki = {}; FD.add = null; FD.remove = {}; FD.clears = {}; FD.fails = {}; }
  function fPrune() {
    var ids = {}; findSlots().forEach(function (s) { ids[s.id] = s; });
    ['lists', 'done', 'themes', 'cki', 'remove', 'clears'].forEach(function (k) { Object.keys(FD[k]).forEach(function (id) { if (!ids[id]) delete FD[k][id]; }); });
    if (FD.add && findSlots().length) FD.add = null;                              // the read shows the new block
    Object.keys(FD.themes).forEach(function (id) { if (!themeDirty(ids[id])) delete FD.themes[id]; });
  }
  // readiness of the Text ads pill: 'needs' (salmon), 'unsaved' (gold) or 'ready'
  function textState() {
    var s = findSlot();
    if (Object.keys(FD.fails).length) return 'needs';
    if (!s) return fChanges() ? 'unsaved' : 'ready';
    if (fPinkList().length || s.allocation) return 'needs';
    if (fChanges()) return 'unsaved';
    var n = fNow(s).length;
    if (!n || s.listDone === false || fCountWhy(s, n) || (s.theme !== undefined && !themeWire(s.theme))) return 'needs';
    return 'ready';
  }
  function textCounts() { var s = findSlot(); return s ? { filled: fNow(s).length, total: fMax(s) } : { filled: 0, total: 0 }; }

  // ── the Find panel ──
  function findBody() {
    var s = findSlot(), lk = locked();
    var inner;
    var rmId = Object.keys(FD.remove)[0];
    if (!s && rmId) inner = '<div class="ipp-rv-find is-pending">' + findHead(null) + '<div class="ipp-rv-find-msg"><span class="gold">' + esc(findName()) + ' is removed from this issue on Save.</span>' +
      (lk || R.saving ? '' : '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fremove-cancel="' + esc(rmId) + '">Cancel</button>') + (FD.fails[rmId] ? '<span class="bad">Not saved: ' + esc(FD.fails[rmId]) + '</span>' : '') + '</div></div>';
    else if (!s) inner = findEmpty();
    else if (s.allocation || FD.clears[s.id]) inner = findHeld(s);
    else inner = findPanel(s);
    return '<div class="ipp-rv-body"><section class="ipp-rv-slots ipp-rv-findcol">' + inner + '</section>' + shelf() + '</div>';
  }
  function findHead(s, n, mx, bad) {
    return '<div class="ipp-rv-find-head"><div><div class="ipp-rv-find-name">' + esc(findName()) + '</div><div class="ipp-rv-find-sub">' + esc(FIND_W.sub) + '</div></div>' +
      (s ? '<span class="ipp-rv-find-count' + (bad ? ' is-bad' : '') + '"><b>' + n + '</b> ' + (n === 1 ? 'business' : 'businesses') + ' \u00b7 up to ' + mx + (bad ? ' \u00b7 <b>too many</b>' : '') + '</span>' : '') + '</div>';
  }
  function findEmpty() {
    var e = findEntry(), lk = locked();
    if (FD.add) return '<div class="ipp-rv-find is-pending">' + findHead(null) + '<div class="ipp-rv-find-msg"><span class="gold">' + esc(findName()) + ' is added on Save. Pick its businesses after Save.</span>' +
      (lk || R.saving ? '' : '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fadd-cancel="1">Cancel</button>') + (FD.fails.add ? '<span class="bad">Not saved: ' + esc(FD.fails.add) + '</span>' : '') + '</div></div>';
    return '<div class="ipp-rv-find">' + findHead(null) + '<div class="ipp-rv-find-msg"><span class="dim">' + esc(FIND_W.noFind) + '</span>' +
      (e && !lk ? '<button type="button" class="ix-btn ix-btn--secondary ix-btn--sm" data-rv-fadd="1"' + (R.saving ? ' disabled' : '') + '>' + esc(FIND_W.addFind) + '</button>' : '') + '</div></div>';
  }
  function findHeld(s) {
    var al = s.allocation || {}, out = !!FD.clears[s.id], lk = locked();
    return '<div class="ipp-rv-find' + (out ? ' is-pending' : '') + '">' + findHead(s, 0, fMax(s), false) +
      '<div class="ipp-rv-find-msg"><span class="' + (out ? 'gold' : 'dim') + '">' + (al.missing ? 'A print item holds this block, and it was not found.' :
        'The print item \u201c' + esc(al.printTitle || 'Untitled') + '\u201d holds this block.') + (out ? ' It comes out on Save.' : ' Take it out to pick businesses here.') + '</span>' +
      (lk || R.saving ? '' : out ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fheld-cancel="' + esc(s.id) + '">Cancel</button>'
        : '<button type="button" class="ix-revert" data-rv-fheld="' + esc(s.id) + '">Take the print item out</button>') +
      (FD.fails[s.id] ? '<span class="bad">Not saved: ' + esc(FD.fails[s.id]) + '</span>' : '') + '</div></div>';
  }
  function findPanel(s) {
    var lk = locked(), why = fBlocked(s), open = !lk && !why && !R.saving;
    var saved = fSaved(s), now = fNow(s), pending = !!FD.lists[s.id], mx = fMax(s), cw = fCountWhy(s, now.length), full = now.length >= mx;
    var inNow = {}; now.forEach(function (id, i) { inNow[id] = i + 1; });
    var merged = now.slice(); saved.forEach(function (id, i) { if (!(id in inNow)) merged.splice(Math.min(i, merged.length), 0, id); });
    var td = themeDirty(s);
    var theme = '<div class="ipp-rv-find-theme' + (td ? ' is-pending' : '') + '"><label class="ipp-rv-find-tl" for="ipp_rv_theme">' + esc(FIND_W.theme) + '</label>' +
      '<input type="text" class="ipp-rv-find-tin" id="ipp_rv_theme" data-rv-theme="' + esc(s.id) + '" maxlength="' + THEME_MAX + '" value="' + esc(themeNow(s)) + '" placeholder="' +
        esc(s.themeFrom === 'plan' ? themeWire(s.theme) : FIND_W.themePh) + '"' + (open ? '' : ' disabled') + '>' +
      '<span class="ipp-rv-find-tacts" data-rv-theme-acts>' + (td ? '<span class="gold">Changes on Save</span><button type="button" class="ix-revert ipp-rv-cancel" data-rv-theme-cancel="' + esc(s.id) + '">Cancel</button>' : '') + '</span>' +
      (FD.fails['theme:' + s.id] ? '<span class="bad">Not saved: ' + esc(FD.fails['theme:' + s.id]) + '</span>' : '') + '</div>';
    var tiles = merged.map(function (id) {
      var r = fItem(s, id), isNew = (id in inNow) && saved.indexOf(id) < 0, isRm = !(id in inNow);
      var isMoved = !isNew && !isRm && pending && saved.indexOf(id) !== inNow[id] - 1;
      var isTok = !isNew && fHasTok(s, id), kept = isTok && !isRm && fKept(s, id), pink = isTok && !isRm && !kept;
      var head = isRm ? 'Business \u00b7 ' + (isTok ? DEL_W : 'comes out on Save') : 'Business ' + inNow[id] + (isNew ? ' \u00b7 goes in on Save' : isMoved ? ' \u00b7 moves on Save' : kept ? ' \u00b7 ' + KEEP_W : '');
      var cls = 'ipp-rv-ftile' + (pink ? ' ix-confirm' : (isNew || isRm || isMoved || kept) ? ' is-pending' : '') + (isRm ? ' is-removing' : '');
      var acts = !open ? ''
        : (isTok && isRm) ? keepBtn('data-rv-fkeep', id) + '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fback="' + esc(id) + '">Cancel</button>'
        : pink ? keepBtn('data-rv-fkeep', id) + delBtn('data-rv-frm', id)
        : kept ? delBtn('data-rv-frm', id) + '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fkcancel="' + esc(id) + '">Cancel</button>'
        : isRm ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fback="' + esc(id) + '">Keep it</button>'
        : isNew ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-frm="' + esc(id) + '">Cancel this</button>'
        : '<button type="button" class="ix-revert" data-rv-frm="' + esc(id) + '">Remove</button>';
      var drag = open && !isRm && now.length > 1;
      var fp0 = !isRm ? obAt('find:' + id) : null, fob = fp0 ? (fp0.ob ? (fp0.ob.sales || fp0.ob.name) : 'extra') : '';   // v1.10.0
      return '<div class="' + cls + '" data-rv-fitem="' + esc(id) + '"' + (drag ? ' draggable="true" title="Drag to reorder"' : '') + '>' +
        '<div class="ipp-rv-ftile-head"><span class="ipp-rv-ftile-pos">' + esc(head) + '</span>' + (!isNew && !isRm && !isMoved && !isTok ? '<span class="ipp-rv-ftile-ok" aria-label="Saved">\u2713</span>' : '') + '</div>' +
        '<span class="ipp-rv-txa"><span class="ipp-rv-txa-t">' + esc(r.missing ? 'This text ad is no longer in ADS' : r.title) + '</span>' + (r.text ? '<span class="ipp-rv-txa-c">' + esc(r.text) + '</span>' : '') + '</span>' +
        '<div class="ipp-rv-ftile-foot"><span class="ipp-rv-ftile-who"' + (fob ? ' title="' + esc(fob) + '"' : '') + '>' + esc((r.who || '\u00a0') + (fob ? ' \u00b7 ' + fob : '')) + '</span><span class="ipp-rv-ftile-acts">' + acts + '</span></div></div>';
    }).join('');
    if (open && !full) tiles += '<button type="button" class="ipp-rv-ftile ipp-rv-fadd is-armed" data-rv-faddone="1"><span class="ipp-rv-chosen">Chosen</span>' +
      '<span class="ipp-rv-add-circle">+</span><span class="ipp-rv-add-lbl">' + esc(FIND_W.add) + '</span></button>';
    var notes = [];
    if (why && !lk) notes.push('<span class="bad">' + esc(why) + '</span>');
    if (open && full) notes.push('<span>Full at ' + mx + '. Remove one to add another.</span>');
    if (cw) notes.push('<span class="bad">' + esc(cw) + '</span>');
    if (FD.fails[s.id]) notes.push('<span class="bad">Not saved: ' + esc(FD.fails[s.id]) + '</span>');
    if ((pending || (FD.cki[s.id] && Object.keys(FD.cki[s.id]).length)) && open) notes.push('<span class="gold">Changes wait for Save</span><button type="button" class="ix-revert ipp-rv-cancel" data-rv-flcancel="' + esc(s.id) + '">Cancel changes</button>');
    if (!now.length && !saved.length && !pending && open) notes.push('<button type="button" class="ix-revert ipp-rv-del" data-rv-fremove="' + esc(s.id) + '">Remove ' + esc(findName()) + '</button>');
    var dn = fDoneNow(s), dd = !!FD.done[s.id], dWhy = s.listDone == null ? 'The plan data has no Done field yet (Data Worker v1.0.53).' : !blockF('listDone') ? 'NL-BLOCKS has no list-done field, so Done cannot be saved.' : lk ? 'This plan is locked.' : !now.length ? 'Pick at least one first.' : '';
    var done = '<span class="ipp-rv-find-done"><button type="button" class="ipp-rv-done' + (dn ? ' is-on' : '') + (dd ? ' is-pending' : '') + '" data-rv-fdone="' + esc(s.id) + '"' +
      (dWhy || R.saving ? ' disabled title="' + esc(dWhy) + '"' : '') + ' aria-pressed="' + dn + '"><span class="ipp-rv-done-box" aria-hidden="true"></span>' + esc(FIND_W.done) + '</button>' +
      (dd && !FD.done[s.id].auto && !lk ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-fdone-cancel="' + esc(s.id) + '">Cancel</button>' : '') +
      (dd && FD.done[s.id].auto ? '<span class="dim">unticked by the list change</span>' : '') +
      (FD.fails['done:' + s.id] ? '<span class="bad">Not saved: ' + esc(FD.fails['done:' + s.id]) + '</span>' : '') + '</span>';
    var rm = !!FD.remove[s.id];
    return '<div class="ipp-rv-find' + (rm ? ' is-removing' : '') + '" data-rv-find="' + esc(s.id) + '">' + findHead(s, now.length, mx, !!cw) + theme +
      '<div class="ipp-rv-fgrid" data-rv-fgrid>' + (tiles || '<div class="ipp-rv-find-msg"><span class="dim">No businesses yet.</span></div>') + '</div>' +
      '<div class="ipp-rv-find-foot"><span class="ipp-rv-find-notes">' + (open && now.length > 1 ? '<span>' + esc(FIND_W.order) + '</span>' : '') + notes.join('') + '</span>' + done + '</div></div>';
  }
  // ── the Text ads shelf: one card per customer by their current text ad (HC-P-RV74-1: text) ──
  function textShelfList() {
    var cl = custList(), s = findSlot();
    if (!cl) return '<div class="ipp-rv-empty is-bad">The plan data has no customer list (customers[], Data Worker v1.0.151 or later), so the shelf cannot show current text ads.</div>';
    var q = R.query.trim().toLowerCase();
    var cs = cl.slice().sort(function (x, y) { var hx = curOf(x, 'text') ? 0 : 1, hy = curOf(y, 'text') ? 0 : 1; return hx - hy || String(x.name || '').localeCompare(String(y.name || '')); });
    if (q) cs = cs.filter(function (c) { var cur = curOf(c, 'text');
      return String(c.name || '').toLowerCase().indexOf(q) >= 0 || (cur && ((cur.title || '') + ' ' + (cur.text || '') + ' ' + (cur.name || '')).toLowerCase().indexOf(q) >= 0); });
    if (obOk()) {                                                             // v1.10.0 owed text ads first (ruling 7)
      var g = owedGroups(SHAPE.text, cl, q), oth = {}; g.owed.forEach(function (x) { oth[x.c.id] = 1; });
      var rest = cs.filter(function (c) { return !oth[c.id]; });
      if (g.owed.length) return '<div class="ipp-rv-group">Owed this month</div>' + g.owed.map(function (x) { return textCard(x.c, s, x); }).join('') +
        (rest.length ? '<div class="ipp-rv-group">Other customers</div>' + rest.map(function (c) { return textCard(c, s); }).join('') : '');
    }
    if (!cs.length) return q ? '<div class="ipp-rv-empty">Nothing matches \u201c' + esc(R.query) + '\u201d.</div>' : '<div class="ipp-rv-empty">No customer is tied to this title yet.</div>';
    return cs.map(function (c) { return textCard(c, s); }).join('');
  }
  function fCustIn(s, c) { if (!s) return null; var now = fNow(s); for (var i = 0; i < now.length; i++) { var r = fItem(s, now[i]); if (r.custId === c.id) return now[i]; } return null; }
  function textCard(c, s, ob) {                                            // v1.10.0 ob: an owed send
    var cur = curOf(c, 'text'), lk = locked(), open = !!s && !lk && !R.saving && !fBlocked(s) && !s.allocation && !FD.clears[s.id];
    var inId = fCustIn(s, c), isNew = !!inId && fSaved(s).indexOf(inId) < 0;
    var em = ob ? '<em class="ipp-rv-obline is-' + esc(ob.tone) + '">' + esc(ob.line) + '</em>' : inId ? (isNew ? '<em class="gold">Goes in on Save</em>' : '<em>In ' + esc(findName()) + '</em>') : '';
    var tip = cur ? c.name + ': ' + (cur.title || cur.name || '') : c.name + ': ' + FIND_W.noCur + '. Opens their client page to set one.';
    return '<button type="button" class="ipp-rv-ad ipp-rv-curcard ipp-rv-textcard' + (cur ? '' : ' is-nocur') + (open ? '' : ' is-off') + '" data-rv-tpick="' + esc(c.id) + '"' +
      (open ? '' : ' aria-disabled="true"') + ' title="' + esc(tip) + '">' +
      (cur ? '<span class="ipp-rv-ad-pic ipp-rv-txa"><span class="ipp-rv-txa-t">' + esc(cur.title || cur.name || '') + '</span>' + (cur.text ? '<span class="ipp-rv-txa-c">' + esc(cur.text) + '</span>' : '') + '</span>'
           : '<span class="ipp-rv-ad-pic"><span>' + esc(FIND_W.noCur) + '</span></span>') +
      '<span class="ipp-rv-ad-text"><span class="n">' + esc(c.name || 'Customer') + '</span><span class="m">' + esc(cur ? (cur.name || 'Text ad') : FIND_W.noCur) + '</span>' + em + '</span></button>';
  }
  function pickText(custId) {
    if (locked() || R.saving) return;
    var c = custById(custId); if (!c) return;
    var cur = curOf(c, 'text');
    if (!cur) { askClient(c, 'text ad'); return; }                                 // ruling 2 (6 Nov): the window, then the client page
    var s = findSlot();
    if (!s) { toast(FD.add ? 'Save first: ' + findName() + ' is added on Save, then pick its businesses.' : 'This issue has no ' + findName() + '. Add it first.', 'info'); return; }
    var why = fBlocked(s); if (why) { toast(why, 'err'); return; }
    if (s.allocation || FD.clears[s.id]) { toast('A print item holds ' + findName() + '. Take it out first.', 'info'); return; }
    var now = fNow(s), had = fCustIn(s, c);
    if (had === cur.id) { toast(c.name + ' is already in ' + findName() + '.', 'info'); return; }
    if (had) { now[now.indexOf(had)] = cur.id; if (fSetIds(s, now)) toast(c.name + '\u2019s older text ad is swapped for their current one on Save.', 'info'); }
    else fSetIds(s, now.concat([cur.id]));
    render();
  }
  function fEl() { var c = canvas(); return c && c.querySelector('[data-rv-find]'); }
  // drag to reorder (with auto-scroll of the slots column)
  function fWireDrag(c) {
    c.addEventListener('dragstart', function (e) {
      var t = e.target.closest && e.target.closest('[data-rv-fitem][draggable="true"]'); if (!t) return;
      FD.drag = t.getAttribute('data-rv-fitem'); t.classList.add('is-dragging');
      try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', FD.drag); } catch (x) {}
    });
    c.addEventListener('dragover', function (e) {
      if (!FD.drag) return;
      var col = c.querySelector('.ipp-rv-slots');
      if (col) { var r = col.getBoundingClientRect(); if (e.clientY < r.top + 48) col.scrollTop -= 14; else if (e.clientY > r.bottom - 48) col.scrollTop += 14; }
      var t = e.target.closest && e.target.closest('[data-rv-fitem]'); if (!t) return;
      e.preventDefault();
      Array.prototype.forEach.call(c.querySelectorAll('.ipp-rv-ftile.is-over'), function (x) { x.classList.remove('is-over'); });
      if (t.getAttribute('data-rv-fitem') !== FD.drag) t.classList.add('is-over');
    });
    c.addEventListener('drop', function (e) {
      if (!FD.drag) return;
      var t = e.target.closest && e.target.closest('[data-rv-fitem]'); var from = FD.drag; FD.drag = null;
      if (!t) { render(); return; }
      e.preventDefault();
      var s = findSlot(), to = t.getAttribute('data-rv-fitem'); if (!s || to === from) { render(); return; }
      var now = fNow(s), i = now.indexOf(from), j = now.indexOf(to); if (i < 0 || j < 0) { render(); return; }
      now.splice(i, 1); now.splice(j, 0, from); fSetIds(s, now); render();
    });
    c.addEventListener('dragend', function () { if (FD.drag) { FD.drag = null; render(); } });
  }
  // clicks on the Find panel; true when handled
  function fClick(t) {
    var el, s = findSlot();
    if ((el = t.closest('[data-rv-fadd-cancel]'))) { FD.add = null; delete FD.fails.add; render(); return true; }
    if ((el = t.closest('[data-rv-fadd]'))) {
      if (locked()) return true;
      var e = findEntry(); if (!e) { toast('The block catalog has no entry for ' + findName() + ' (IX_CONFIG.catalog), so it cannot be added.', 'err'); return true; }
      FD.add = { position: anyFreePosition(), entry: e }; delete FD.fails.add; render(); return true;
    }
    if ((el = t.closest('[data-rv-fheld-cancel]'))) { delete FD.clears[el.getAttribute('data-rv-fheld-cancel')]; render(); return true; }
    if ((el = t.closest('[data-rv-fheld]'))) { if (!locked()) { FD.clears[el.getAttribute('data-rv-fheld')] = true; render(); } return true; }
    if ((el = t.closest('[data-rv-fremove-cancel]'))) { delete FD.remove[el.getAttribute('data-rv-fremove-cancel')]; render(); return true; }
    if (!s) return false;
    if ((el = t.closest('[data-rv-fremove]'))) { if (!locked()) { FD.remove[s.id] = true; render(); } return true; }
    if ((el = t.closest('[data-rv-theme-cancel]'))) { delete FD.themes[s.id]; delete FD.fails['theme:' + s.id]; render(); return true; }
    if ((el = t.closest('[data-rv-fdone-cancel]'))) { delete FD.done[s.id]; delete FD.fails['done:' + s.id]; render(); return true; }
    if ((el = t.closest('[data-rv-fdone]'))) {
      if (el.disabled || locked()) return true;
      var want = !fDoneNow(s); if (want === (s.listDone === true)) delete FD.done[s.id]; else FD.done[s.id] = { on: want, auto: false };
      delete FD.fails['done:' + s.id]; render(); return true;
    }
    if ((el = t.closest('[data-rv-flcancel]'))) { delete FD.lists[s.id]; delete FD.cki[s.id]; delete FD.fails[s.id]; var d0 = FD.done[s.id]; if (d0 && d0.auto) delete FD.done[s.id]; render(); return true; }
    if ((el = t.closest('[data-rv-fkeep]'))) {
      var kid = el.getAttribute('data-rv-fkeep'), cur = fNow(s); (FD.cki[s.id] = FD.cki[s.id] || {})[kid] = true;
      if (cur.indexOf(kid) < 0) { var at = fSaved(s).indexOf(kid); cur.splice(Math.min(at < 0 ? cur.length : at, cur.length), 0, kid); fSetIds(s, cur); }
      render(); return true;
    }
    if ((el = t.closest('[data-rv-fkcancel]'))) { var kc = el.getAttribute('data-rv-fkcancel'); if (FD.cki[s.id]) { delete FD.cki[s.id][kc]; if (!Object.keys(FD.cki[s.id]).length) delete FD.cki[s.id]; } render(); return true; }
    if ((el = t.closest('[data-rv-frm]'))) {
      var rid = el.getAttribute('data-rv-frm'); if (FD.cki[s.id]) delete FD.cki[s.id][rid];
      fSetIds(s, fNow(s).filter(function (x) { return x !== rid; })); render(); return true;
    }
    if ((el = t.closest('[data-rv-fback]'))) {
      var bid = el.getAttribute('data-rv-fback'), cb = fNow(s); if (FD.cki[s.id]) delete FD.cki[s.id][bid];
      var at2 = fSaved(s).indexOf(bid); cb.splice(Math.min(at2 < 0 ? cb.length : at2, cb.length), 0, bid); fSetIds(s, cb); render(); return true;
    }
    if ((el = t.closest('[data-rv-faddone]'))) { var q = canvas() && canvas().querySelector('.ipp-rv-search'); if (q) q.focus(); return true; }
    if (t.closest('[data-rv-theme]')) return true;
    return false;
  }
  // typing the theme: pending at once, painted in place so the box keeps focus
  function fInput(box, c) {
    if (locked() || R.saving) return;
    var s = findSlot(); if (!s) return;
    var v = String(box.value || '').slice(0, THEME_MAX);
    if (themeWire(v) === themeSaved(s)) delete FD.themes[s.id]; else FD.themes[s.id] = v;
    delete FD.fails['theme:' + s.id];
    var row = box.closest('.ipp-rv-find-theme'), dirty = themeDirty(s);
    if (row) { row.classList.toggle('is-pending', dirty); var a = row.querySelector('[data-rv-theme-acts]');
      if (a) a.innerHTML = dirty ? '<span class="gold">Changes on Save</span><button type="button" class="ix-revert ipp-rv-cancel" data-rv-theme-cancel="' + esc(s.id) + '">Cancel</button>' : ''; }
    var sb = c.querySelector('.ipp-rv-savebar'), bar = savebar();
    if (sb) { if (bar) sb.outerHTML = bar; else sb.remove(); } else if (bar) c.querySelector('.ipp-rv').insertAdjacentHTML('beforeend', bar);
    paintTabsOnly();
  }
  function paintTabsOnly() { var c = canvas(), el = c && c.querySelector('.ipp-rv-tabs'); if (el) el.outerHTML = tabs(readiness()); headStatus(); }
  function anyFreePosition() {
    var b = board(), used = {}, last = 0;
    ((b && b.slots) || []).forEach(function (s) { var n = Number(s.position) || 0; used[n] = 1; if (n > last) last = n; });
    ((b && b.loose) || []).forEach(function (l) { used[Number(l.position) || 0] = 1; });
    R.adds.forEach(function (a) { used[a.position] = 1; if (a.position > last) last = a.position; });
    var p = Math.floor(last) + 1; while (used[p]) p++; return p;
  }
  // ── Save: the Find's writes, worked out before anything is sent ──
  // Returns { err } or { creates, fills, clears, flags, dels, lists, toks } (124 items keyed by slotId 'find:…').
  function fPlan() {
    // v1.9.0: every Find write is a field of its row's update on ix-content (sets), or a create or delete
    var out = { creates: [], rows: [], dels: [], lists: [], flags: [] };
    var b0 = board(), plan = (b0 && b0.plan) || {}, wi = (b0 && b0.writeIds) || { assetType: {}, blockType: {} };
    if (FD.add) {
      var e = FD.add.entry || findEntry(), ath = (wi.assetType || {})[TXT], bth = e && e.add ? (wi.blockType || {})[e.add] : '';
      if (!ath) return { err: 'no option id for asset type \u201c' + TXT + '\u201d (plan data writeIds)' };
      if (e && e.add && !bth) return { err: 'no option id for block type \u201c' + e.add + '\u201d' };
      var pos = FD.add.position, sk = 'slot-' + pos, did = (e && e.design && e.design.id) || '';
      var sets = [['plan', plan.id], ['name', (plan.name || 'Plan') + '-b' + pos], ['slotKey', sk], ['position', pos], ['assetType', ath]];
      if (bth) sets.push(['type', bth]);
      if (did) sets.push(['design', did]);
      out.creates.push({ slotId: 'find:add', row: 'find:add', create: true, sets: sets });
    }
    Object.keys(FD.remove).forEach(function (id) { out.dels.push({ slotId: 'find:rm:' + id, row: id }); });
    // Take the print item out: the tile's field only, as the Editorial Picker does; the print item stays on this plan
    Object.keys(FD.clears).forEach(function (id) { out.rows.push({ slotId: 'find:' + id, row: id, sets: [['allocation', '']] }); });
    var s = findSlot(); if (!s || FD.remove[s.id]) return out;
    var lw = !!FD.lists[s.id], tw = themeDirty(s);
    if (lw || tw) {
      var bw = fBlocked(s); if (bw) return { err: findName() + ': ' + bw };
      var ids = fNow(s), n = ids.length, cw = fCountWhy(s, n); if (cw) return { err: findName() + ': ' + cw };
      if (lw && !fFree(s)) {
        if (n) { var d = fDesignFor(s, n); if (d.why) return { err: findName() + ': ' + d.why };
          if (s.design !== d.id) out.rows.push({ slotId: 'find:' + s.id, row: s.id, sets: [['design', d.id]] }); }
        else if (s.design) out.rows.push({ slotId: 'find:' + s.id, row: s.id, sets: [['design', null]] });
      }
      var theme = tw ? themeWire(FD.themes[s.id]) : undefined, raw = (s.list && s.list.designJson) || '', obj = {};
      try { if (raw.trim()) obj = JSON.parse(raw); } catch (x) { return { err: findName() + ': its design settings cannot be read' }; }
      if (n) obj[s.list.key] = ids; else delete obj[s.list.key];
      if (theme !== undefined) { if (theme) obj.txaKicker = theme; else delete obj.txaKicker; }   // the field both Find templates print
      var js = JSON.stringify(obj);
      out.lists.push({ slotId: 'find:' + s.id, row: s.id, sid: s.id, key: s.list.key, ids: ids, theme: theme, listW: lw, json: js, sets: [['designJson', js]] });
    }
    if (FD.done[s.id]) {
      var on = !!FD.done[s.id].on;
      out.flags.push({ slotId: 'find:done:' + s.id, row: s.id, sid: s.id, op: { id: s.id }, sets: [['listDone', on]] });
    }
    // clone answers on the Find row: the tokens it still owes once this Save lands
    var tk = fToks(s);
    if (tk.length && (lw || FD.cki[s.id])) {
      var now = fNow(s), gone = {};
      tk.forEach(function (t) { if (t.indexOf(TXA_TOK) !== 0) return; var id = t.slice(TXA_TOK.length); if (now.indexOf(id) < 0 || fKept(s, id)) gone[t] = 1; });
      if (Object.keys(gone).length) out.rows.push({ slotId: 'find:' + s.id, row: s.id, tok: true, sets: [['approval', tk.filter(function (t) { return !gone[t]; }).join(',')]] });
    }
    return out;
  }
  function fFinish(p, failed) {
    var okN = 0, s = findSlot();
    if (p.creates.length) { if (failed['find:add']) FD.fails.add = failed['find:add']; else { FD.add = null; okN++; } }
    Object.keys(FD.remove).forEach(function (id) { if (failed['find:rm:' + id]) FD.fails[id] = failed['find:rm:' + id]; else { delete FD.remove[id]; okN++; } });
    Object.keys(FD.clears).forEach(function (id) { if (failed['find:' + id]) FD.fails[id] = failed['find:' + id]; else { delete FD.clears[id]; okN++; } });
    p.lists.forEach(function (it) {
      if (failed[it.slotId]) { FD.fails[it.listW ? it.sid : 'theme:' + it.sid] = failed[it.slotId]; return; }
      if (it.listW) { delete FD.lists[it.sid]; okN++; } if (it.theme !== undefined) { delete FD.themes[it.sid]; okN++; }
    });
    p.flags.forEach(function (it) { var sid = it.op.id; if (failed[it.slotId]) FD.fails['done:' + sid] = failed[it.slotId]; else { delete FD.done[sid]; okN++; } });
    if (s && FD.cki[s.id] && !failed['find:' + s.id]) { okN += fKeptCount(s); delete FD.cki[s.id]; }
    return okN;
  }


  // ════════════════════════════════════════════════════════════
  // v1.10.0 — OBLIGATIONS DRIVE THE REVENUE TAB (Publisher Portal S12 · Build 2)
  // One engine for every sale (Jeff, 23 Nov): a sale is a number of sends; each issue that carries the customer
  // uses one send owed that month; once the month's sends are used, a further run is an extra and counts nothing.
  // ix-sales answers what is owed (GET /revenue, GET /franchises); this page computes no rule of its own beyond
  // which placement uses which send. Save marks the sends (POST /obligations/place) from what the plan holds
  // after the fresh read, so a send is Assigned only for content that landed.
  // ════════════════════════════════════════════════════════════
  var SHAPE = { banner: 'banner', sidebar: 'sidebar', splash: 'splash', sponsor: 'sponsor band', text: 'list block' };   // HC-P-RV110-2 ix-sales slot-shape labels
  var OB_SHAPES = [SHAPE.banner, SHAPE.sidebar, SHAPE.splash, SHAPE.sponsor, SHAPE.text];                               // the shapes this tab places
  var MON_S = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_L = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var OB = { state: 'idle', key: '', data: null, frs: null, frsPub: '', frsErr: '', error: '', seq: 0, busy: null };
  var OBP = null;                                                    // the placement plan, worked out once per draw
  function salesUrl() { return String((window.PP_WEBHOOKS || {}).sales || '').replace(/\/+$/, ''); }   // HC-P-RV110-1
  function shapeKey(v) { return String(v || '').trim().toLowerCase(); }
  function obOk() { return OB.state === 'ok' && !!OB.data; }
  function obMonth() { return obOk() ? String(OB.data.month || '') : ''; }
  function monS(ym) { var m = /^(\d{4})-(\d{2})/.exec(String(ym || '')); return m ? MON_S[+m[2] - 1] : ''; }
  function monL(ym) { var m = /^(\d{4})-(\d{2})/.exec(String(ym || '')); return m ? MON_L[+m[2] - 1] : ''; }
  function monYY(ym) { var m = /^(\d{4})-(\d{2})/.exec(String(ym || '')); return m ? MON_S[+m[2] - 1] + ' ’' + m[1].slice(2) : ''; }
  function obList() { return obOk() && Array.isArray(OB.data.obligations) ? OB.data.obligations : []; }
  function dueThisMonth(o) { var m = obMonth(); return !!m && (o.dueBy ? String(o.dueBy).slice(0, 7) === m : o.dueMonth === m); }
  function carriable(o) { return o.status === 'Open' && !o.here; }  // /revenue lists only the sends this title may carry
  function isHere(o) { return !!o.here && o.status === 'Assigned'; }
  function readJson(r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { j = null; } return j || { ok: false, error: 'ix-sales answered HTTP ' + r.status + '.' }; }); }
  // Read what this issue owes: GET /revenue (and the title's franchises once). Never throws; redraws when done.
  function loadSales() {
    var b = board(); if (!b || !b.plan) return Promise.resolve();
    var url = salesUrl();
    if (!url) { OB.state = 'off'; OB.data = null; OB.error = 'This page has no PP_WEBHOOKS.sales address, so what was sold cannot be read.'; announceGate(); return Promise.resolve(); }
    var ta = titleAdminId(), ed = planNlId();
    if (!ta) { OB.state = 'err'; OB.data = null; OB.error = 'The plan data has no title id.'; announceGate(); return Promise.resolve(); }
    var key = ta + '|' + ed;
    if (OB.busy && OB.key === key) return OB.busy;
    if (OB.key !== key) OB.data = null;
    OB.key = key; if (!OB.data) { OB.state = 'loading'; OB.error = ''; }
    var seq = ++OB.seq;
    var p = memberToken().then(function (tok) {
      var h = { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store', credentials: 'omit', ixLabel: 'Reading sales' };
      return fetch(url + '/revenue?title=' + encodeURIComponent(ta) + (ed ? '&edition=' + encodeURIComponent(ed) : ''), h).then(readJson).then(function (j) {
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'ix-sales did not answer.');
        if (OB.frs && OB.frsPub === j.publisher) return [j, null];
        return fetch(url + '/franchises?publisher=' + encodeURIComponent(j.publisher), h).then(readJson).then(function (f) { return [j, f]; }, function (e) { return [j, { ok: false, error: (e && e.message) || 'no answer' }]; });
      });
    }).then(function (r) {
      if (seq !== OB.seq) return;
      var j = r[0], f = r[1];
      if (f) {
        if (f.ok === true) { OB.frs = (f.franchises || []).filter(function (x) { return (x.titleIds || []).indexOf(ta) >= 0; }); OB.frsPub = j.publisher; OB.frsErr = ''; }
        else { OB.frs = OB.frs || []; OB.frsErr = 'The franchise list could not be read: ' + (f.error || 'no answer') + '. Only franchises in this issue or with a sale are listed.'; }
      }
      OB.data = j; OB.state = 'ok'; OB.error = '';
    }).catch(function (e) {
      if (seq !== OB.seq) return;
      OB.state = 'err'; OB.data = null; OB.error = 'What was sold could not be read: ' + ((e && e.message) || e) + '.';
    }).then(function () {
      if (seq !== OB.seq) return;
      OB.busy = null;
      if (canvas() && canvas().getAttribute('data-revenue-mounted') === '1') render(); else announceGate();
    });
    OB.busy = p;
    return p;
  }
  // The send a placement uses: the one already assigned to this issue first, else the oldest open one of the
  // customer (and franchise) for the shape (scoping §7: the customer path attaches the oldest open matching send).
  function obPick(shape, custId, frId, used) {
    if (!custId) return null;
    var l = obList().filter(function (o) { return shapeKey(o.shape) === shape && o.customerId === custId && (!frId || o.franchiseId === frId) && !used[o.id]; });
    var h = l.filter(isHere)[0]; if (h) return h;
    return l.filter(carriable).sort(function (a, c) { return String(a.dueMonth).localeCompare(String(c.dueMonth)) || String(a.name).localeCompare(String(c.name)); })[0] || null;
  }
  // What this issue carries, by shape and customer: after Save (saved false), or as saved (saved true).
  // A customer's sidebar runs with their banner (Model C), so a banner placement also carries a sidebar send (HC-P-RV110-6).
  function placements(saved) {
    var out = [], banners = {};
    adSlots().forEach(function (s) {
      if (saved && s.isNew) return;
      if (!saved && isDel(s.id)) return;
      var id = saved ? (s.asset && s.asset.id && !s.asset.missing ? s.asset.id : '') : after(s).adId; if (!id) return;
      var a = adById(id); if (isHouseBanner(a)) return;
      var cu = custOfAd(id, a ? a.customer : (s.asset && s.asset.id === id ? s.asset.customer : '')); if (!cu) return;
      out.push({ shape: SHAPE.banner, custId: cu.id, adId: id, key: s.id });
      if (!banners[cu.id]) { banners[cu.id] = 1; out.push({ shape: SHAPE.sidebar, custId: cu.id, key: 'side:' + cu.id }); }
    });
    spList().forEach(function (n) {
      var a = null;
      if (saved) { if (n.source === 'paid') a = adBySplash((n.current || {}).image); }
      else { var x = spAfter(n); if (x.mode === 'paid') a = x.ad; }
      var cu = a ? custOfAd(a.id, a.customer) : null; if (!cu) return;
      out.push({ shape: SHAPE.splash, custId: cu.id, adId: a.id, key: SP + n.id });
    });
    frRows().forEach(function (r) {
      if (!r.frId || !r.secs.length) return;
      var c = saved ? r.savedCust : r.cust; if (!c) return;
      out.push({ shape: SHAPE.sponsor, custId: c, frId: r.frId, key: FR + r.key });
    });
    var fs = findSlot();
    if (fs) (saved ? fSaved(fs) : fNow(fs)).forEach(function (id) { var it = fItem(fs, id); if (it.custId) out.push({ shape: SHAPE.text, custId: it.custId, adId: id, key: 'find:' + id }); });
    return out;
  }
  function obPlan(saved) {
    var seen = {}, used = {}, list = placements(saved);
    list.forEach(function (p) {
      var k = p.shape + '|' + p.custId + '|' + (p.frId || '');
      if (seen[k]) { p.ob = null; p.dup = true; return; }               // one send per customer per issue
      seen[k] = 1;
      p.ob = obOk() ? obPick(p.shape, p.custId, p.frId, used) : null;
      if (p.ob) used[p.ob.id] = 1;
    });
    return list;
  }
  function obp() { return OBP || (OBP = obPlan(false)); }
  function obAt(key) { var l = obp(); for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i]; return null; }
  // the line under a placed ad: "Counts toward SR-0005 · Nov" or "Runs as an extra (no sale)"   HC-P-RV110-3
  function obLine(key) {
    if (!obOk()) return '';
    var p = obAt(key); if (!p) return '';
    return p.ob ? 'Counts toward ' + (p.ob.sales || p.ob.name) + ' · ' + monS(p.ob.dueMonth) : 'Runs as an extra (no sale)';
  }
  // The sends owed this month that this issue does not carry (saved state), for Compile (rulings 6 and 10).
  function owedInfo() {
    if (!salesUrl()) return { state: 'off', error: OB.error || 'This page has no PP_WEBHOOKS.sales address.' };
    if (!obOk()) return { state: OB.state, error: OB.error };
    var d = OB.data, inIssue = {};
    frRows().forEach(function (r) { if (r.frId && r.secs.length) inIssue[r.frId] = 1; });
    var items = obList().filter(function (o) { return o.status === 'Open' && !o.here && dueThisMonth(o) && OB_SHAPES.indexOf(shapeKey(o.shape)) >= 0; }).map(function (o) {
      var sh = shapeKey(o.shape), what = sh === SHAPE.sponsor ? (o.franchise || 'Franchise') + ' sponsor' : sh === SHAPE.text ? 'Text ad' : sh === SHAPE.splash ? 'Splash' : sh === SHAPE.sidebar ? 'Sidebar' : 'Banner';
      if (o.makeGoodOf) what += ' make good';
      var why = o.pool ? 'Any of the sale’s titles can still carry it'
        : sh === SHAPE.sponsor && o.franchiseId && !inIssue[o.franchiseId] ? 'No ' + (o.franchise || 'franchise') + ' story here'
        : 'Due ' + monS(o.dueMonth) + ' · not placed';
      return { id: o.id, name: o.name, sales: o.sales || '', customer: o.customer || 'Customer', what: what, why: why, pool: !!o.pool };
    });
    var later = (d.laterIssues || []).map(function (x) { return x.name; });
    return { state: 'ok', month: d.month, monthWord: monL(d.month), lastInMonth: !!d.lastInMonth, later: later, items: items,
             stop: d.lastInMonth ? items.filter(function (x) { return !x.pool; }).length : 0 };
  }
  // After a Save: the sends follow what the plan holds now (ruling 11). Assigned for content that is in the issue,
  // back to Open for content taken out. Only the shapes this tab places are touched.
  function obDiff() {
    var plan = obPlan(true), keep = {}, assign = [];
    plan.forEach(function (p) { if (!p.ob) return; keep[p.ob.id] = 1; if (!isHere(p.ob)) assign.push({ id: p.ob.id, ad: p.adId || '', name: p.ob.name }); });
    var unassign = obList().filter(function (o) { return isHere(o) && OB_SHAPES.indexOf(shapeKey(o.shape)) >= 0 && !keep[o.id]; });
    return { assign: assign, unassign: unassign };
  }
  function obSay(head, detail, kind) {
    if (window.IxToast && typeof IxToast.show === 'function') IxToast.show(head, kind, { detail: detail, key: 'ipp-revenue-ob' });
    else toast(head + (detail ? '. ' + detail : ''), kind);
  }
  function obSync() {
    if (!salesUrl()) return Promise.resolve();
    var ed = planNlId(), ta = titleAdminId();
    if (!ed || !ta) return Promise.resolve();
    return loadSales().then(function () {
      if (!obOk()) { obSay('Sends not counted', OB.error || 'What was sold could not be read, so no send was marked to this issue.', 'err'); return; }
      var d = obDiff(); if (!d.assign.length && !d.unassign.length) return;
      var names = {}; d.assign.forEach(function (a) { names[a.id] = a.name; }); d.unassign.forEach(function (o) { names[o.id] = o.name; });
      return memberToken().then(function (tok) {
        return fetch(salesUrl() + '/obligations/place', { method: 'POST', credentials: 'omit', ixLabel: 'Counting sends',
          headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
          body: JSON.stringify({ edition: ed, title: ta, assign: d.assign.map(function (a) { var o = { id: a.id }; if (a.ad) o.ad = a.ad; return o; }), unassign: d.unassign.map(function (o) { return o.id; }) }) }).then(readJson);
      }).then(function (j) {
        var rs = (j && Array.isArray(j.results)) ? j.results : [];
        var bad = rs.filter(function (r) { return !r.ok; }), okA = rs.filter(function (r) { return r.ok && r.op === 'assign'; }).length, okU = rs.filter(function (r) { return r.ok && r.op === 'unassign'; }).length;
        if (!rs.length) { obSay('Sends not counted', (j && j.error) || 'ix-sales gave no answer for the sends.', 'err'); return; }
        if (bad.length) obSay(bad.length + ' send' + (bad.length === 1 ? '' : 's') + ' not updated', bad.map(function (r) { return (names[r.id] || r.id) + ': ' + (r.error || 'refused'); }).join('; ') + '.', 'err');
        else obSay((okA ? okA + ' send' + (okA === 1 ? '' : 's') + ' counted toward this issue' : '') + (okA && okU ? ', ' : '') + (okU ? okU + ' back to Open' : ''), '', 'ok');
      }, function (e) { obSay('Sends not counted', ((e && e.message) || 'ix-sales did not answer') + '. The issue saved; Save again to count its sends.', 'err'); });
    }).then(function () { return loadSales(); });
  }

  // ── v1.10.0 · the Sponsors pill: every franchise the title sells (rulings 4 and 9) ──
  var FR = 'fr:';
  function isFr(k) { return typeof k === 'string' && k.indexOf(FR) === 0; }
  function saleOf(frId) { if (!obOk() || !frId) return null; var l = OB.data.sponsors || []; for (var i = 0; i < l.length; i++) if (l[i].franchiseId === frId) return l[i]; return null; }
  function frName(id, fb) { var l = OB.frs || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i].name; var sp = saleOf(id); return (sp && sp.franchise) || fb || 'Franchise'; }
  function storiesIn(r) { var n = 0, a = 0; r.secs.forEach(function (x) { x.slots.forEach(function (s) { n++; if (s.assetType === 'article') a++; }); }); return a ? a + ' stor' + (a === 1 ? 'y' : 'ies') + ' in this issue' : n + ' block' + (n === 1 ? '' : 's') + ' in this issue'; }
  function frState(r) {
    var sale = saleOf(r.frId); r.sale = sale;
    var l = sale ? obList().filter(function (o) { return o.salesId === sale.salesId && shapeKey(o.shape) === SHAPE.sponsor; }) : [];
    r.hereOb = l.filter(isHere)[0] || null;
    r.owedOb = l.filter(function (o) { return carriable(o) && dueThisMonth(o); })[0] || l.filter(carriable)[0] || null;
    r.usedOb = l.filter(function (o) { return !o.here && (o.status === 'Assigned' || o.status === 'Fulfilled') && dueThisMonth(o); })[0] || null;
    r.missedOb = l.filter(function (o) { return o.status === 'Missed' && dueThisMonth(o); })[0] || null;
    r.owed = !!(r.hereOb || r.owedOb);
    var cs = r.secs.map(sponAfter), ids = {}, sv = {};
    cs.forEach(function (a) { ids[a.cust || ''] = 1; });
    r.secs.forEach(function (x) { sv[x.current || ''] = 1; if (x.mixed) sv.__m = 1; });
    var ks = Object.keys(ids), sk = Object.keys(sv);
    r.cust = ks.length === 1 ? (ks[0] || null) : null;
    r.savedCust = sk.length === 1 ? (sk[0] || null) : null;
    r.mixed = ks.length > 1 || cs.some(function (a) { return a.mixed; });
    r.ack = cs.some(function (a) { return a.ack; });
    r.pending = r.secs.some(function (x) { return R.spon[x.id] && !R.spon[x.id].saved; }) || (!!r.frId && hasOwn(R.skip, r.frId));
    r.saved = !r.pending && r.secs.some(function (x) { return R.spon[x.id] && R.spon[x.id].saved; });
    r.auto = r.secs.some(function (x) { return R.spon[x.id] && R.spon[x.id].auto && !R.spon[x.id].saved; });
    r.fail = r.secs.map(function (x) { return R.sponFails[x.id]; }).filter(Boolean)[0] || '';
    r.inAt = r.secs.some(inAroundTown);
    r.run = !!(sale && r.cust === sale.customerId);
    return r;
  }
  // In this issue first (issue order), then every other franchise of the title (information only). A section with no
  // franchise stays a row of its own, free choice, as it was before this version.
  function frRows() {
    var secs = sections(), rows = [], by = {};
    secs.forEach(function (x) {
      var k = x.frId ? x.frId : 's:' + x.id;
      if (!by[k]) { by[k] = { key: k, frId: x.frId || null, name: x.frId ? frName(x.frId, x.name) : x.name, secs: [] }; rows.push(by[k]); }
      by[k].secs.push(x);
    });
    var out = [];
    (OB.frs || []).forEach(function (f) { if (!by[f.id]) { by[f.id] = { key: f.id, frId: f.id, name: f.name, secs: [] }; out.push(by[f.id]); } });
    (obOk() ? (OB.data.sponsors || []) : []).forEach(function (sp) { if (!by[sp.franchiseId]) { by[sp.franchiseId] = { key: sp.franchiseId, frId: sp.franchiseId, name: sp.franchise || 'Franchise', secs: [] }; out.push(by[sp.franchiseId]); } });
    out.sort(function (a, c) { return String(a.name).localeCompare(String(c.name)); });
    return rows.concat(out).map(frState);
  }
  function frRow(key) { var l = frRows(); for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i]; return null; }
  // A sale with a send owed this month comes ticked: a waiting change that Save writes, unless skipped (ruling 4).
  function applyDefaults() {
    if (locked() || R.saving || !obOk()) return;
    var cap = sponsorsMax();
    frRows().forEach(function (r) {
      if (!r.sale || !r.owed || !r.secs.length || r.inAt || r.ack || r.mixed || skipNow(r.frId)) return;
      if (r.secs.some(function (x) { return R.spon[x.id]; })) return;    // a choice already waits on this row
      if (r.cust === r.sale.customerId) return;
      if (cap && !r.cust && sponsoredCount(null) + r.secs.length > cap) return;
      r.secs.forEach(function (x) { R.spon[x.id] = { kind: 'set', custId: r.sale.customerId, auto: true }; delete R.sponFails[x.id]; });
    });
  }
  function frToggle(key) {
    var r = frRow(key); if (!r || !r.sale || !r.secs.length || locked() || R.saving) return;
    if (r.inAt) { toast(AT_WHY + '.', 'err'); return; }
    var c = r.sale.customerId;
    if (!r.run) {
      var cap = sponsorsMax();
      if (cap && !r.cust && sponsoredCount(null) + r.secs.length > cap) { toast('This issue takes at most ' + cap + ' section sponsor' + (cap === 1 ? '' : 's') + '. Remove one first.', 'err'); return; }
      r.secs.forEach(function (x) { delete R.sponFails[x.id]; if (x.current === c && !x.mixed && !x.ack) delete R.spon[x.id]; else R.spon[x.id] = { kind: 'set', custId: c }; });
      if (savedSkip(r.frId)) R.skip[r.frId] = false; else delete R.skip[r.frId];
    } else {
      r.secs.forEach(function (x) { delete R.sponFails[x.id]; if (x.current === c) R.spon[x.id] = { kind: 'clear' }; else delete R.spon[x.id]; });
      if (r.owed && !savedSkip(r.frId)) R.skip[r.frId] = true; else if (savedSkip(r.frId)) delete R.skip[r.frId]; else delete R.skip[r.frId];
    }
    render();
  }
  function frCancel(key) {
    var r = frRow(key); if (!r) return;
    r.secs.forEach(function (x) { if (R.spon[x.id] && !R.spon[x.id].saved) delete R.spon[x.id]; delete R.sponFails[x.id]; });
    if (r.frId) delete R.skip[r.frId];
    render();
  }
  function frEach(key, fn) { var r = frRow(key); if (!r || locked() || R.saving) return; r.secs.forEach(function (x) { delete R.sponFails[x.id]; fn(x, r); }); render(); }
  function frTile(r) {
    var lk = locked(), key = FR + r.key, armed = R.armed === key, sale = r.sale, inI = !!r.secs.length, M = monL(obMonth()) || 'this month';
    var cls = ['ipp-rv-tile', 'is-sponsor', 'is-frrow'];
    if (armed) cls.push('is-armed');
    if (r.pending) cls.push('is-pending');
    if (r.saved) cls.push('is-saved');
    if ((r.ack || r.mixed) && !r.pending) cls.push('is-ack');
    if (r.ack && !r.pending) cls.push('ix-confirm');
    if (r.fail) cls.push('is-fail');
    if (!inI) cls.push('is-out');
    if (inI && !r.cust && !sale) cls.push('is-free');                       // not is-empty: the row keeps its who and what lines
    if (r.inAt) cls.push('is-at');
    var showC = sale ? sale.customerId : r.cust, pic = showC ? custPic(showC) : '';
    var who = sale ? (sale.customer || custName(sale.customerId)) : r.cust ? custName(r.cust) : 'No sale';
    var what = sale ? 'Franchise sponsor · ' + (sale.sales || '') + ' · ' + sale.remaining + ' of ' + sale.qty + ' left'
      : r.cust ? (r.frId ? 'Picked for this issue (no sale)' : 'Section sponsor')
      : !inI ? 'Nothing sold' : r.frId ? 'Free choice for this issue' : 'Section · free choice';
    var ends = sale && sale.runTo ? '<span class="ipp-rv-frends' + (sale.endsSoon ? ' is-soon' : '') + '">Ends ' + esc(monYY(sale.runTo)) + '</span>' : '';
    var note = '', tone = 'dim';
    if (r.fail) { note = 'Not saved: ' + r.fail; tone = 'bad'; }
    else if (!inI) {
      if (sale && r.owedOb) { note = M + ' send still owed. ' + (OB.data && OB.data.lastInMonth ? 'This is the last ' + M + ' issue, so it goes Missed unless another title carries it.' : 'Due in a later ' + M + ' issue.'); tone = 'bad'; }
      else if (sale && r.usedOb) note = M + ' send used in ' + (r.usedOb.edition || 'another issue') + '.';
    }
    else if (r.inAt && !r.pending) note = 'In Around Town, so no sponsor this issue';
    else if (r.mixed && !r.pending) { note = 'Blocks disagree. ' + (sale ? 'Tick or untick to set them all.' : 'Pick one to set them all.'); tone = 'ack'; }
    else if (sale) {
      if (r.run && r.hereOb) note = 'This issue carries the ' + M + ' send.';
      else if (r.run && r.owedOb) note = M + ' send is owed. This issue uses it when it sends.';
      else if (r.owed) note = M + ' send is owed. Unticked, so this issue skips it.';
      else if (r.usedOb) note = r.run ? 'Runs as an extra. The ' + M + ' send was used in ' + (r.usedOb.edition || 'another issue') + '.' : M + ' send already used in ' + (r.usedOb.edition || 'another issue') + '. Tick to run again as an extra.';
      else if (r.missedOb) note = M + ' send went Missed. ' + (r.run ? 'Runs as an extra.' : 'Tick to run as an extra.');
      else note = r.run ? 'Runs as an extra (no send due in ' + M + ').' : 'No send due in ' + M + '. Tick to run as an extra.';
      if (r.pending && !r.fail) tone = 'gold';
    }
    else if (r.pending) { var pc = r.cust; note = pc ? 'New sponsor, waiting for Save' : 'Sponsor removed on Save'; tone = 'gold'; }
    else if (r.ack) note = '';
    else if (r.cust) note = 'Sponsors this ' + (r.frId ? 'franchise' : 'section') + ' in this issue';
    else note = armed && !lk ? NEXT.sponsor : 'Pick a customer, or leave it empty.';
    var acts = '';
    if (!lk && !R.saving && inI) {
      if (r.ack && !r.pending) acts += keepBtn('data-rv-frkeep', r.key) + (r.cust || r.mixed ? delBtn('data-rv-frdel', r.key) : '');
      else if (sale) acts += '<button type="button" class="ipp-rv-done ipp-rv-run' + (r.run ? ' is-on' : '') + (r.pending ? ' is-pending' : '') + '" data-rv-frrun="' + esc(r.key) + '" aria-pressed="' + r.run + '"' + (r.inAt ? ' disabled' : '') + '>' +
        '<span class="ipp-rv-done-box" aria-hidden="true"></span>Run this issue</button>';
      else if (r.cust && !(r.pending && !r.cust)) acts += '<button type="button" class="ix-revert" data-rv-frclear="' + esc(r.key) + '">Remove sponsor</button>';
      else if (!r.inAt) acts += '<button type="button" class="ix-revert" data-rv-frpick="' + esc(r.key) + '">Pick a sponsor</button>';
      if (r.pending) acts += '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-frcancel="' + esc(r.key) + '">Cancel</button>';
    }
    var arm = inI && !sale && !lk && !r.inAt;
    return '<div class="' + cls.join(' ') + '" data-rv-fr="' + esc(r.key) + '"' + (arm ? ' tabindex="0" role="button"' : ' data-rv-noarm="1"') + ' title="' + esc(r.name) + '">' +
      '<div class="ipp-rv-tile-head"><span class="ipp-rv-headtext"><span class="ipp-rv-slotname">' + esc(r.name) + '</span>' +
        '<span class="ipp-rv-desc">' + esc(inI ? storiesIn(r) : 'Not in this issue') + '</span>' + ends + '</span>' + (armed ? '<span class="ipp-rv-chosen">Chosen</span>' : '') + '</div>' +
      '<div class="ipp-rv-thumb">' + (pic ? '<img src="' + esc(pic) + '" alt="" loading="lazy">' : '<span>' + (showC ? 'No current banner' : 'No sponsor') + '</span>') + '</div>' +
      '<div class="ipp-rv-who">' + esc(who) + '</div>' +
      '<div class="ipp-rv-what">' + esc(what) + '</div>' +
      '<div class="ipp-rv-note">' + (note ? '<span class="' + tone + '">' + esc(note) + '</span>' : '') + '</div>' +
      '<div class="ipp-rv-acts">' + acts + '</div></div>';
  }

  // ── v1.10.0 · one Done tick per pill (ruling 5), on NEWSLETTER revenue-done ──
  // The field holds the pill keys that are done, and skip:<franchise id> for an owed sponsor unticked on purpose, so a
  // skip survives a reload (HC-P-RV110-4). Written through Scenario 124 nlmeta after the rest of the Save lands.
  var SKIP = 'skip:';
  function doneField() { var p = (board() || {}).publish; return (p && p.fields && p.fields.revenueDone) || ''; }
  function doneFieldOk() { var p = (board() || {}).publish; return !!doneField() && !!(p && p.types && p.types.revenueDone); }
  function savedTokens() { var n = pubNl(planNlId()); return n && n.values && Array.isArray(n.values.revenueDone) ? n.values.revenueDone : []; }
  function savedDone(k) { return savedTokens().indexOf(k) >= 0; }
  function savedSkip(fr) { return !!fr && savedTokens().indexOf(SKIP + fr) >= 0; }
  function skipNow(fr) { return !!fr && (hasOwn(R.skip, fr) ? !!R.skip[fr] : savedSkip(fr)); }
  function skipChanges() { return Object.keys(R.skip).filter(function (f) { return !!R.skip[f] !== savedSkip(f); }); }
  function pillsShown() { return TABS.filter(function (t) { return t.key !== 'text' || findOn(); }).map(function (t) { return t.key; }); }
  function pillLabel(k) { for (var i = 0; i < TABS.length; i++) if (TABS[i].key === k) return TABS[i].label; return k; }
  function sig(k) { var p = partsByPill()[k] || []; return p.length ? JSON.stringify(p) : ''; }
  function doneNow(k) {
    var e = R.done[k];
    if (e) return e.on && e.sig === sig(k);                            // any change after the tick clears it
    return savedDone(k) && sig(k) === '';                              // a change on the pill clears the saved tick
  }
  function doneChanges() { return pillsShown().filter(function (k) { return !emptyPill(k) && doneNow(k) !== savedDone(k); }); }   // v1.10.4 empty pills: no tick
  // v1.10.4 — a pill with no slots in this issue (its count reads 0/0) needs no tick (ruling 6)
  function emptyPill(k) { var c; try { c = tabCounts(k); } catch (e) { return false; } return !!c && c.total === 0; }
  function pillWaiting(k) { return !!sig(k); }
  // v1.10.4 — one plain line about a pill, for Compile (HC-P-RV1104-1)
  function andNames(l) { return l.length <= 1 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]; }
  function uniqNames(l) { return l.filter(function (x, i) { return x && l.indexOf(x) === i; }); }
  function pillSummary(k) {
    try {
      var c = tabCounts(k);
      if (k === 'banners') {
        var who = [];
        adSlots().forEach(function (s) { if (isDel(s.id) || isHouseSlot(s)) return; var a = adById(after(s).adId); if (a) who.push(a.customer || a.name); });
        who = uniqNames(who);
        return c.filled + ' of ' + c.total + ' sold' + (who.length ? ': ' + andNames(who) : '');
      }
      if (k === 'splash') {
        return spList().map(function (n) { var a = spAfter(n); var w = a.mode === 'paid' ? (a.name || 'Paid splash') + ', paid' : a.mode === 'house' ? 'House splash' : 'No splash';
          return spList().length > 1 ? (n.name || 'Issue') + ': ' + w : w; }).join(' \u00b7 ');
      }
      if (k === 'text') {
        var fs = findSlot(); if (!fs) return 'No Find in this issue';
        var th = themeWire(themeNow(fs)), n = fNow(fs).length;
        return (th ? 'Theme: ' + th + ' \u00b7 ' : '') + n + ' business' + (n === 1 ? '' : 'es');
      }
      if (k === 'sponsors') {
        var l = frRows().filter(function (r) { return r.secs.length; }).map(function (r) { return r.name + ': ' + (r.cust ? custName(r.cust) : 'no sponsor'); });
        return l.length ? l.join(' \u00b7 ') : 'No sponsored section in this issue';
      }
      if (k === 'house') return c.filled + ' of ' + c.total + ' in';
    } catch (e) { try { console.error('[ipp-revenue] summary', e); } catch (x) {} }
    return '';
  }
  function doneWaiting() { return doneChanges().length + skipChanges().length; }
  function doneWhy(k) {
    if (!planNlId()) return 'This plan has no newsletter yet, so Done cannot be saved.';
    if (!doneFieldOk()) return 'NEWSLETTERS has no Revenue Done field (revenue-done) yet, so Done cannot be saved.';
    if (readiness()[k] === 'needs') return 'Fix what the pill marks first.';
    return '';
  }
  function togglePillDone(k) {
    if (locked() || R.saving) return;
    var want = !doneNow(k);
    if (want && doneWhy(k)) { toast(doneWhy(k), 'err'); return; }
    R.doneFail = '';
    if (want === savedDone(k) && sig(k) === '') delete R.done[k]; else R.done[k] = { on: want, sig: sig(k) };
    render();
  }
  function doneBar() {
    if (emptyPill(R.tab)) return '<div class="ipp-rv-donebar"><span class="ipp-rv-donebar-note">Nothing to place on ' + esc(pillLabel(R.tab)) + ' in this issue, so it needs no Done tick.</span></div>';   // v1.10.4
    var k = R.tab, on = doneNow(k), chg = on !== savedDone(k), lab = pillLabel(k), lk = locked(), why = on ? '' : doneWhy(k);
    var cleared = !on && savedDone(k) && !R.done[k];
    var note = R.doneFail ? '<span class="bad">Not saved: ' + esc(R.doneFail) + '</span>'
      : lk ? (on ? 'Done.' : 'Not done.')
      : cleared ? '<span class="gold">A change on this pill cleared Done. Tick it again when the pill is right.</span>'
      : why ? esc(why)
      : chg ? '<span class="gold">' + (on ? 'Done' : 'Not done') + ' on Save</span>'
      : k === 'sponsors' ? 'Ticking Done accepts the ticked sponsors. Any change on this pill clears it. Compile waits for every pill.'
      : 'Any change on this pill clears Done. Compile waits for every pill.';
    return '<div class="ipp-rv-donebar"><button type="button" class="ipp-rv-done' + (on ? ' is-on' : '') + (chg ? ' is-pending' : '') + '" data-rv-pilldone="' + esc(k) + '" aria-pressed="' + on + '"' +
      (lk || R.saving || (!on && why) ? ' disabled' : '') + (why && !on ? ' title="' + esc(why) + '"' : '') + '><span class="ipp-rv-done-box" aria-hidden="true"></span>Done with ' + esc(lab) + '</button>' +
      (R.done[k] && chg && !lk && !R.saving ? '<button type="button" class="ix-revert ipp-rv-cancel" data-rv-donecancel="' + esc(k) + '">Cancel</button>' : '') +
      '<span class="ipp-rv-donebar-note">' + note + '</span></div>';
  }
  // the pill a waiting change or a failure belongs to
  function pillOfKey(k) {
    if (!k) return '';
    if (k.indexOf(SP) === 0) return 'splash';
    if (k.indexOf(SEC) === 0 || k.indexOf(FR) === 0) return 'sponsors';
    if (k.indexOf('find') === 0) return 'text';
    if (k.indexOf('done:') === 0) return '';
    var a = addOf(k); if (a && a.house) return 'house';
    var s = slotById(k); if (s && (isHouseSlot(s) || adKind(s.asset && s.asset.id))) return 'house';
    return 'banners';
  }

  var PILL_KEYS = ['banners', 'splash', 'text', 'sponsors', 'house'];                     // HC-P-RV110-5
  // The Done ticks the NEWSLETTER should hold after this Save: every shown pill that is done now and whose changes all
  // landed, the ticks of pills not shown (kept), the skips, and anything else the field holds (kept).
  function doneOp(failed, pnl, doneAt) {                                    // v1.10.4 doneAt: each pill's Done when Save started
    var DF = doneField(); if (!pnl || !DF) return null;
    var bad = {}; Object.keys(failed).forEach(function (k) { var p = pillOfKey(k); if (p) bad[p] = 1; });
    var shown = pillsShown(), saved = savedTokens();
    var toks = saved.filter(function (t) { return PILL_KEYS.indexOf(t) < 0 && t.indexOf(SKIP) !== 0; });
    shown.forEach(function (k) { var on = doneAt && hasOwn(doneAt, k) ? doneAt[k] : doneNow(k); if (on && !bad[k] && !emptyPill(k)) toks.push(k); });
    PILL_KEYS.forEach(function (k) { if (shown.indexOf(k) < 0 && saved.indexOf(k) >= 0) toks.push(k); });
    var skips = {}; saved.forEach(function (t) { if (t.indexOf(SKIP) === 0) skips[t.slice(SKIP.length)] = 1; });
    Object.keys(R.skip).forEach(function (f) { if (R.skip[f]) skips[f] = 1; else delete skips[f]; });
    Object.keys(skips).forEach(function (f) { toks.push(SKIP + f); });
    var fd = {}; fd[DF] = toks.length ? toks.join(',') : null;
    return { slotId: 'done:' + pnl, slotIds: ['done:' + pnl], nlId: pnl, gone: [], done: toks, op: { id: pnl, body: JSON.stringify({ fieldData: fd }) } };
  }

  // v1.10.4 — Compile's "Mark done": one pill's tick, on top of the saved ticks, through 124 nlmeta, judged by a fresh read
  function markDone(k) {
    function no(why) { return Promise.resolve({ ok: false, error: why }); }
    if (pillsShown().indexOf(k) < 0) return no('That pill is not on this issue.');
    if (emptyPill(k)) return Promise.resolve({ ok: true });
    if (locked()) return no('This plan is locked.');
    if (R.saving) return no('Revenue is saving. Try again in a moment.');
    var why = doneWhy(k); if (why) return no(why);
    if (pillWaiting(k)) return no('Save the changes on ' + pillLabel(k) + ' first.');
    if (readiness()[k] !== 'ready') return no('Fix what ' + pillLabel(k) + ' marks first.');
    if (!nlWriterOn()) return no('This page names neither ix-content (PP_WEBHOOKS.content) nor Scenario 124 (PP_WEBHOOKS.blockWriter), so the tick cannot be written.');   // v1.10.5
    var pnl = planNlId(), DF = doneField(), saved = savedTokens();
    if (saved.indexOf(k) >= 0) return Promise.resolve({ ok: true });
    var toks = saved.concat([k]), fd = {}; fd[DF] = toks.join(',');
    R.saving = true; render(); announceGate();
    return nlStage(blockWriter(), [{ slotId: 'done:' + pnl, op: { id: pnl, body: JSON.stringify({ fieldData: fd }) } }]).then(function (r) {
      if (r[0] && r[0].why) throw new Error(r[0].why);
      return readBack(3);
    }).then(function () {
      if (savedTokens().indexOf(k) < 0) throw new Error('the newsletter did not keep the Done tick');
      delete R.done[k];
      return { ok: true };
    }).catch(function (e) {
      return { ok: false, error: (e && e.message) || String(e) };
    }).then(function (out) {
      R.saving = false; render(); announceGate();
      return out;
    });
  }

  // ── events (one delegated set on the canvas) ─────────────────
  function wire(c) {
    c.addEventListener('click', function (e) {
      var t = e.target;
      var el;
      if ((el = t.closest('[data-rv-tab]'))) { openTab(el.getAttribute('data-rv-tab')); return; }
      if ((el = t.closest('[data-rv-save]'))) { save(); return; }
      if ((el = t.closest('[data-rv-cancel-all]'))) {
        waiting().forEach(function (k) { if (isNew(k)) dropAdd(k); else delete R.pending[k]; delete R.notes[k]; delete R.noteDels[k]; delete R.moves[k]; }); R.fails = {};   // v1.6.5 notes too
        closeMove();
        spWaiting().forEach(function (id) { delete R.sp[id]; }); R.spFails = {};
        sponWaiting().forEach(function (id) { delete R.spon[id]; }); R.sponFails = {};   // v1.5
        fCancelAll();                                                  // v1.8.0
        R.done = {}; R.skip = {}; R.doneFail = '';                     // v1.10.0
        render(); return;
      }
      if (R.saving) return;
      // v1.6.5 notes
      if ((el = t.closest('[data-rv-mvclose]'))) { closeMove(); return; }
      if ((el = t.closest('[data-rv-mvgo]'))) {
        var ids = Object.keys(MV.sel).filter(function (k) { return MV.sel[k]; }), nms = [];
        ids.forEach(function (id) { (MV.plans || []).forEach(function (p) { if (p.id === id) nms.push(p.name || 'Plan'); }); });
        var mk = MV.key; closeMove(); if (ids.length) setMove(mk, ids, nms); return;
      }
      if (R.tab === 'text' && fClick(t)) return;                              // v1.8.0 the Find panel
      if ((el = t.closest('[data-rv-tpick]'))) { pickText(el.getAttribute('data-rv-tpick')); return; }   // v1.8.0
      if (t.closest('.ipp-rv-move')) return;                                  // clicks inside the panel (the checkboxes) are not tile clicks
      if (mvEl() && !t.closest('[data-rv-notemove]')) closeMove();            // any other click closes the panel
      if ((el = t.closest('[data-rv-noteadd]'))) { addNote(el.getAttribute('data-rv-noteadd')); return; }
      if ((el = t.closest('[data-rv-notefill]'))) { if (!locked()) { R.armed = el.getAttribute('data-rv-notefill'); render(); showArmed(); } return; }
      if ((el = t.closest('[data-rv-notemove]'))) { openMove(el.getAttribute('data-rv-notemove')); return; }
      if ((el = t.closest('[data-rv-notedel]'))) { delNote(el.getAttribute('data-rv-notedel')); return; }
      if ((el = t.closest('[data-rv-notecancel]'))) { cancelNote(el.getAttribute('data-rv-notecancel')); return; }
      if (t.closest('[data-rv-note]')) return;                                // typing in the box is not a tile click
      if ((el = t.closest('[data-rv-cancel]'))) { var k = el.getAttribute('data-rv-cancel');
        if (isNew(k)) dropAdd(k); else { delete R.pending[k]; delete R.fails[k]; } render(); return; }
      if ((el = t.closest('[data-rv-add]'))) { addBanner(); return; }
      // v1.6.11 house ads
      if ((el = t.closest('[data-rv-hadd]'))) { addBack(el.getAttribute('data-rv-hadd')); return; }
      if ((el = t.closest('[data-rv-hver]'))) {
        if (!locked()) { var hs = slotById(el.getAttribute('data-rv-hver')), hv = el.getAttribute('data-rv-hverad');
          if (hs) { delete R.fails[hs.id];
            if (hs.asset && hs.asset.id === hv && !waitsAd(hs) && !hs.isNew) delete R.pending[hs.id];
            else R.pending[hs.id] = { kind: 'pick', adId: hv }; }
          render(); }
        return;
      }
      // v1.10.0 Done ticks and the franchise rows
      if ((el = t.closest('[data-rv-pilldone]'))) { if (!el.disabled) togglePillDone(el.getAttribute('data-rv-pilldone')); return; }
      if ((el = t.closest('[data-rv-donecancel]'))) { delete R.done[el.getAttribute('data-rv-donecancel')]; R.doneFail = ''; render(); return; }
      if ((el = t.closest('[data-rv-frrun]'))) { if (!el.disabled) frToggle(el.getAttribute('data-rv-frrun')); return; }
      if ((el = t.closest('[data-rv-frcancel]'))) { frCancel(el.getAttribute('data-rv-frcancel')); return; }
      if ((el = t.closest('[data-rv-frclear]'))) { frEach(el.getAttribute('data-rv-frclear'), function (x) { if (x.current) R.spon[x.id] = { kind: 'clear' }; else delete R.spon[x.id]; }); return; }
      if ((el = t.closest('[data-rv-frkeep]'))) { frEach(el.getAttribute('data-rv-frkeep'), function (x) { if (sponAfter(x).ack || secKeyWaits(x.id)) R.spon[x.id] = { kind: 'keep' }; }); return; }
      if ((el = t.closest('[data-rv-frdel]'))) { frEach(el.getAttribute('data-rv-frdel'), function (x) { R.spon[x.id] = { kind: 'clear', clone: true }; }); return; }
      if ((el = t.closest('[data-rv-frpick]'))) { if (!locked()) { R.armed = FR + el.getAttribute('data-rv-frpick'); render(); } return; }
      if ((el = t.closest('[data-rv-fr]'))) { if (!locked() && !el.hasAttribute('data-rv-noarm')) { R.armed = FR + el.getAttribute('data-rv-fr'); render(); } return; }
      // v1.5 sponsors
      if ((el = t.closest('[data-rv-sponcancel]'))) { var sk2 = el.getAttribute('data-rv-sponcancel'); delete R.spon[sk2]; delete R.sponFails[sk2]; render(); return; }
      if ((el = t.closest('[data-rv-sponclear]'))) { if (!locked()) { var ck = el.getAttribute('data-rv-sponclear'); R.spon[ck] = { kind: 'clear' }; delete R.sponFails[ck]; render(); } return; }
      if ((el = t.closest('[data-rv-sponkeep]'))) { if (!locked()) { var sk3 = el.getAttribute('data-rv-sponkeep'); R.spon[sk3] = { kind: 'keep' }; delete R.sponFails[sk3]; render(); } return; }   // v1.7.0
      if ((el = t.closest('[data-rv-spondel]'))) { if (!locked()) { var sd3 = el.getAttribute('data-rv-spondel'); R.spon[sd3] = { kind: 'clear', clone: true }; delete R.sponFails[sd3]; render(); } return; }
      if ((el = t.closest('[data-rv-spon]'))) { placeSponsor(el.getAttribute('data-rv-spon')); return; }
      if ((el = t.closest('[data-rv-sec]'))) { if (!locked()) { if (el.hasAttribute('data-rv-noarm')) { toast(AT_WHY + '.', 'err'); return; } R.armed = SEC + el.getAttribute('data-rv-sec'); render(); } return; }   // v1.6.3                                        // v1.4
      if ((el = t.closest('[data-rv-del]'))) { if (!locked()) { var dk = el.getAttribute('data-rv-del');      // v1.4
        R.pending[dk] = { kind: 'delete' }; delete R.fails[dk]; if (R.armed === dk) R.armed = nextEmpty(dk); render(); } return; }
      if ((el = t.closest('[data-rv-spcancel]'))) { var sc = el.getAttribute('data-rv-spcancel'); delete R.sp[sc]; delete R.spFails[sc]; render(); return; }
      if ((el = t.closest('[data-rv-sphouse]'))) { if (!locked()) { R.sp[el.getAttribute('data-rv-sphouse')] = { kind: 'house' }; render(); } return; }
      if ((el = t.closest('[data-rv-keep]'))) { if (!locked()) { var kk = el.getAttribute('data-rv-keep'); R.pending[kk] = keepOf(slotById(kk)); delete R.fails[kk]; render(); } return; }   // v1.7.0; v1.7.4 current banner
      if ((el = t.closest('[data-rv-cdel]'))) { if (!locked()) { var cd = el.getAttribute('data-rv-cdel'); R.pending[cd] = { kind: 'cdel' }; delete R.fails[cd]; if (!R.armed || R.armed === cd) R.armed = cd; render(); } return; }
      if ((el = t.closest('[data-rv-spkeep]'))) { if (!locked()) { var spk2 = el.getAttribute('data-rv-spkeep'); R.sp[spk2] = { kind: 'keep' }; delete R.spFails[spk2]; render(); } return; }
      if ((el = t.closest('[data-rv-spdel]'))) { if (!locked()) { var spd2 = el.getAttribute('data-rv-spdel'); R.sp[spd2] = { kind: 'house', clone: true }; delete R.spFails[spd2]; render(); } return; }
      if ((el = t.closest('[data-rv-remove]'))) {
        if (!locked()) { var rk = el.getAttribute('data-rv-remove'), rs = slotById(rk);
          if (rs && rs.isNew) delete R.pending[rk];                                   // v1.4 just the pick
          else if (rs && rs.asset && rs.asset.id) {
            var rob = soldSendOf(rs);                                                   // v1.10.7 a sale's send asks first
            if (rob) { askRemove(rob, function () { R.pending[rk] = { kind: 'remove' }; render(); }); return; }
            R.pending[rk] = { kind: 'remove' };
          } else delete R.pending[rk];
          render(); }
        return;
      }
      if ((el = t.closest('[data-rv-back]'))) { R.customer = null; render(); return; }
      if ((el = t.closest('[data-rv-cust]'))) { R.customer = el.getAttribute('data-rv-cust'); render(); return; }
      if ((el = t.closest('[data-rv-side]'))) { R.side = el.getAttribute('data-rv-side') === 'house' ? 'house' : 'cust'; R.query = ''; render(); return; }   // v1.7.5
      if ((el = t.closest('[data-rv-cpick]'))) { pickCustomer(el.getAttribute('data-rv-cpick')); return; }   // v1.7.4
      if ((el = t.closest('[data-rv-ad]'))) { place(el.getAttribute('data-rv-ad')); return; }
      if ((el = t.closest('[data-rv-slot]'))) { if (!locked()) { R.armed = el.getAttribute('data-rv-slot'); render(); } return; }
    });
    c.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var el = e.target.closest && e.target.closest('[data-rv-slot],[data-rv-sec],[data-rv-fr]');
      if (el && e.target === el && !locked() && !R.saving) { e.preventDefault();
        if (el.hasAttribute('data-rv-noarm')) { if (!el.hasAttribute('data-rv-fr')) toast(AT_WHY + '.', 'err'); return; }   // v1.6.3
        R.armed = el.hasAttribute('data-rv-fr') ? FR + el.getAttribute('data-rv-fr') : el.hasAttribute('data-rv-sec') ? SEC + el.getAttribute('data-rv-sec') : el.getAttribute('data-rv-slot'); render(); }
    });
    c.addEventListener('change', function (e) {                             // v1.6.5 the Move to… ticks
      var cb = e.target.closest && e.target.closest('[data-rv-mvplan]'); if (!cb) return;
      MV.sel[cb.getAttribute('data-rv-mvplan')] = !!cb.checked;
      var el = mvEl(), go = el && el.querySelector('[data-rv-mvgo]'), n = Object.keys(MV.sel).filter(function (k) { return MV.sel[k]; }).length;
      if (go) { go.disabled = !n; go.textContent = 'Move' + (n ? ' to ' + n + ' plan' + (n === 1 ? '' : 's') : ''); }
    });
    c.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mvEl()) { e.preventDefault(); closeMove(); } });   // v1.6.5
    fWireDrag(c);                                                           // v1.8.0
    c.addEventListener('input', function (e) {
      var th = e.target.closest && e.target.closest('[data-rv-theme]');      // v1.8.0 typing the Find's theme
      if (th) { fInput(th, c); return; }
      // v1.6.5 typing a note: pending at once; painted in place so the box keeps focus
      var box = e.target.closest && e.target.closest('[data-rv-note]');
      if (box) {
        if (locked() || R.saving) return;
        var id = box.getAttribute('data-rv-note'), tile = box.closest('[data-rv-slot]');
        setNote(id, box.value);
        if (!R.notes[id]) R.notes[id] = { text: box.value };              // keep the card open while it reads as saved
        var dirty = noteDirty(id), saved = savedNote(slotById(id));
        if (tile) {
          tile.classList.toggle('is-pending', dirty); tile.classList.toggle('is-held', !dirty);
          var w = tile.querySelector('[data-rv-noteword]'); if (w) w.innerHTML = dirty ? '<span class="gold">' + (saved ? 'Note changes on Save' : 'Note holds this slot on Save') + '</span>' : '<span class="dim">Note holds this slot</span>';
          var acts = tile.querySelector('.ipp-rv-noteacts');
          if (acts) {
            var cx = acts.querySelector('[data-rv-notecancel]'), mv = acts.querySelector('[data-rv-notemove]');
            if (dirty && !cx) { cx = document.createElement('button'); cx.type = 'button'; cx.className = 'ix-revert ipp-rv-cancel'; cx.setAttribute('data-rv-notecancel', id); cx.textContent = saved ? 'Back to the saved note' : 'Drop this note'; acts.appendChild(cx); }
            if (!dirty && cx) cx.remove();
            if (mv) mv.hidden = dirty || !saved;
          }
        }
        var sb = c.querySelector('.ipp-rv-savebar'), bar = savebar();
        if (sb) { if (bar) sb.outerHTML = bar; else sb.remove(); } else if (bar) c.querySelector('.ipp-rv').insertAdjacentHTML('beforeend', bar);
        return;
      }
      if (!e.target.classList.contains('ipp-rv-search')) return;
      R.query = e.target.value || '';
      var l = c.querySelector('.ipp-rv-shelf-list'); if (l) { l.innerHTML = R.tab === 'sponsors' ? sponShelfList() : R.tab === 'text' ? textShelfList() : shelfList(); l.scrollTop = 0; }
    });
  }

  // ── mount ────────────────────────────────────────────────────
  function mount() {
    var c = canvas(); if (!c) return false;
    if (c.getAttribute('data-revenue-mounted') === '1') return true;
    c.setAttribute('data-revenue-mounted', '1');
    wire(c);
    render();
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(c);
    else window.addEventListener('resize', fit);
    if (window.IPP && IPP.board && !IPP.board.data()) IPP.board.load().catch(function () { render(); });
    console.info('[IPP] Revenue v' + VERSION + ' mounted');
    return true;
  }
  document.addEventListener('ipp:board', function (e) {
    if (e && e.detail && e.detail.ok) {
      Object.keys(R.pending).forEach(function (k) { if (R.pending[k].saved) delete R.pending[k]; });
      Object.keys(R.sp).forEach(function (k) { if (R.sp[k].saved) delete R.sp[k]; });
      R.adds.filter(function (a) { return a.saved; }).forEach(function (a) { dropAdd(a.key); });   // v1.4
      Object.keys(R.spon).forEach(function (k) { if (R.spon[k].saved) delete R.spon[k]; });    // v1.5
      Object.keys(R.notes).forEach(function (k) { if (R.notes[k].saved) delete R.notes[k]; });   // v1.6.5
      Object.keys(R.noteDels).forEach(function (k) { if (R.noteDels[k].saved) delete R.noteDels[k]; });
      Object.keys(R.moves).forEach(function (k) { if (R.moves[k].saved) delete R.moves[k]; });
      // v1.9.0: a waiting Find list keeps only YOUR picks. When the fresh read shows the list changed elsewhere, take the
      // fresh list, add what you added and take out what you took out, so the other change is shown, not overwritten.
      Object.keys(FD.lists).forEach(function (k) {
        var ls = null; findSlots().forEach(function (x) { if (x.id === k) ls = x; });
        var pl = FD.lists[k]; if (!ls || !pl) return;
        var fresh = ((ls.list && ls.list.ids) || []).slice();
        if (!pl.base) { pl.base = fresh; return; }
        if (sameIds(fresh, pl.base)) return;
        var added = pl.ids.filter(function (id) { return pl.base.indexOf(id) < 0; });
        var taken = pl.base.filter(function (id) { return pl.ids.indexOf(id) < 0; });
        var next = fresh.filter(function (id) { return taken.indexOf(id) < 0; });
        added.forEach(function (id) { if (next.indexOf(id) < 0) next.push(id); });
        if (sameIds(next, fresh) && ls.list.from !== 'reference') delete FD.lists[k];
        else FD.lists[k] = { ids: next, base: fresh };
      });
    }
    if (e && e.detail && e.detail.ok && (OB.state === 'idle' || OB.key !== titleAdminId() + '|' + planNlId())) loadSales();   // v1.10.0 what was sold, once per plan
    if (canvas() && canvas().getAttribute('data-revenue-mounted') === '1') {
      render();
      var v = document.querySelector('.ipp-view[data-view="revenue"]');
      if (v && v.offsetParent !== null) freshOnce();                         // v1.7.5 Revenue is on screen
    }
  });
  document.addEventListener('ipp:view', function (e) {
    if (!e || !e.detail || e.detail.view !== 'revenue') return;
    if (!mount()) return;
    render();
    freshOnce();                                                             // v1.7.5
    if (board() && !OB.busy) loadSales();                                    // v1.10.0 read again each time Revenue opens
  });
  // v1.7.7 — back on the planner after opening a client page: say so and read the plan fresh.
  function backFromClient() {
    if (!R.awayFor) return;
    if (document.visibilityState === 'hidden') { R.awayGone = true; return; }   // the planner went behind the new tab
    if (!R.awayGone) return;                                                     // never left: nothing to read again
    R.awayGone = false;
    var n = R.awayFor; R.awayFor = null;
    if (!(window.IPP && IPP.board && IPP.board.load)) return;
    toast('Back from ' + n + '. Reading current ads again.', 'info');
    IPP.board.load({ fresh: true }).catch(function () { toast('The plan could not be read again. Reload the page to see ' + n + '\u2019s current ads.', 'err'); });
  }
  document.addEventListener('visibilitychange', backFromClient);
  window.addEventListener('focus', backFromClient);
  // v1.7.5 — one fresh /plan-board read the first time Revenue opens, so it never starts from a kept copy.
  function freshOnce() {
    if (R.freshDone || !(window.IPP && IPP.board && IPP.board.load)) return;
    if (!IPP.board.data()) return;                                           // the first read is still running; ipp:board calls again
    R.freshDone = true;
    IPP.board.load({ fresh: true }).catch(function () { R.freshDone = false; });
  }
  document.addEventListener('ipp:head-action', function (e) {               // v1.7.0 Keep all (ipp-shell v1.31)
    if (e && e.detail && e.detail.view === 'revenue' && e.detail.key === 'keepall') keepAll();
  });
  document.addEventListener('ipp:ready', mount);
  if (window.IPP && canvas()) mount();
  // v1.10.6 — an ad picture that fails is asked for again (HC-P-RV1106-1).
  var PIC_WAITS = [2000, 5000, 10000];
  document.addEventListener('error', function (e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.closest || !im.closest('[class*="ipp-rv"]')) return;
    var src = im.getAttribute('src') || ''; if (!src) return;
    var n = im.__ixTry && im.__ixTry.src === src ? im.__ixTry.n : 0;
    if (n >= PIC_WAITS.length) {
      var box = im.parentNode;
      if (box && !box.querySelector('.ipp-rv-picfail')) { var sp = document.createElement('span'); sp.className = 'ipp-rv-picfail'; sp.textContent = 'Picture did not load'; box.appendChild(sp); }
      im.style.display = 'none';
      console.warn('[ipp-revenue v' + VERSION + '] picture did not load after ' + n + ' tries:', src);
      return;
    }
    im.__ixTry = { src: src, n: n + 1 };
    setTimeout(function () { if (!im.isConnected || im.getAttribute('src') !== src) return; im.removeAttribute('src'); im.setAttribute('src', src); }, PIC_WAITS[n]);
  }, true);
  window.IPPRevenue = { version: VERSION, render: render, state: R, readiness: readiness, gate: gate, openTab: openTab, addBanner: addBanner, goTo: goTo, pinkCount: pinkCount, keepAll: keepAll, openText: function () { goTo((findSlot() || {}).id || ''); if (findOn()) openTab('text'); }, findPending: fChanges, loadSales: loadSales, owed: owedInfo, markDone: markDone };   // v1.10.4 markDone   // v1.10.0 loadSales, owed   // v1.8.0 openText, findPending   // goTo v1.6.5; pinkCount, keepAll v1.7.0
})();
