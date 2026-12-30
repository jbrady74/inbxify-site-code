/* ipp-picker-v1.92.js */
/* v1.92 (30 Dec 2026, Allocator Check Ads S1): one message names The Allocator tab and Allocate, their new names. Nothing else. */
/* v1.91 (16 Dec 2026, From the Archives S3): THE PICTURE IT DRAWS IS NOW THE TAG. Jeff, 16 Dec: a subtle "FROM THE ARCHIVES"
   tag, like this page's tile tag, replaces the round stamp, in the title's button colours (Accent behind, Main for the words).
   When ix-issue-data v1.0.263+ hands the parts tag, tagBg and tagInk, the picture saved for email is the tag (drawTag):
   the words in the title's UI font, bold, spaced 0.1em, on a rounded block, drawn at four times its 12px size. The save,
   the Uploadcare upload, ix-content /titles-admin/archive-stamp and the fingerprint check are unchanged. A title no longer
   needs the 3 Digit T-A Abbreviation; it needs Accent or Main. With an older Data Worker (no tag parts) the stamp is drawn
   as before. Words now say "tag". Pairs ipp-picker-v1.47.css and ipp-picker-markup-v1.21.js (both unchanged).
   HARDCODING: HC-P-FTA-12 now the tag's shape (12px words, 0.1em spacing, 9px / 6px / 5px padding, 4px corners, at 4x). */
/* v1.90 (15 Dec 2026, From the Archives S2): archThumb recognised only Uploadcare addresses with a subdomain, so a
   picture at the plain ucarecdn.com address fell back to the CSS filter and turned the tag grey too. Fixed; nothing else.
   Pairs ipp-picker-v1.45.css (unchanged) and ipp-picker-markup-v1.21.js (unchanged). */
/* v1.89 (15 Dec 2026, From the Archives S2 · Build, step 4, after Tests 1 to 4): TWO LOOK FIXES, nothing else.
   1 · The tile tag FROM THE ARCHIVES sits on the picture's top-left corner instead of above it, so an archive tile's
       picture, title and facts start on the same lines as the tiles beside it (Jeff's rule: titles in repeated tiles
       line up). The black and white comes from the picture link (Uploadcare -/grayscale/), so the tag keeps its colour;
       a picture not in Uploadcare falls back to a CSS filter (archThumb).
   2 · The shelf tabs show no browser focus box after a click; keyboard focus still shows an ink outline.
   Pairs ipp-picker-v1.45.css and ipp-picker-markup-v1.21.js (unchanged). */
/* v1.88 (15 Dec 2026, From the Archives S2 · Build, step 4): THE ARCHIVES TAB ON THE ARTICLE SHELF. Scoping v0.2 R19 to R23.
   Ruled (Jeff, 15 Dec): two tabs on the shelf, "Articles" (today's list, unchanged) and "From the Archives". From the
   Archives is not a section and not a Content Controller row (R1): an archive story is an ordinary FA or TS tile whose
   block design-json says "treatment": "archives".
   1 · THE TABS. The shelf head gains two tabs with their counts. The tab last used is kept for this plan (this browser
       only). In a list block's shelf (Events, Listings, The Find) the tabs are hidden, as before.
   2 · FROM THE ARCHIVES lists this title's articles created more than rules.shelfDays ago (ix-issue-data /archive-facts,
       28 days), newest first, not in this issue, and not marked Not for reuse (R19, R21). Each row says where the story
       first ran ("First ran in No. 112 · March 2026", from its latest-newsletter), else when it was made. A story run as
       an archive in the last rules.recentWeeks (8) is shown grey with "Ran as archive in No. ..." and can still be picked.
   3 · TAKE OFF (R20). Each row has Take off: it saves at once (ix-content POST /articles/reuse, the ARTICLES Switch "Not for
       reuse" on) and the row stays as "Taken off the Archives shelf · Undo" until the next thing you do. "Taken off (n)"
       under the list opens the stories taken off, each with Put back. Neither touches the plan or waits for Save.
   4 · A PICK FROM THE ARCHIVES TAB fills the armed slot as an archive story: the tile shows FROM THE ARCHIVES and a black
       and white picture, and Save writes the slot's design-json with "treatment": "archives", keeping every other key
       (ix-issue-data v1.0.253 slots[].dj). A pick from the Articles tab into a slot saved as an archive story clears the
       treatment; emptying such a slot clears it too. Only FA and TS stories can be archive stories (R9).
   5 · THE STAMP (R15, R23). When /archive-facts says the title's stamp is not current, opening the Archives tab draws it
       in the browser in the title's own fonts and colour (the ring words, the 3 Digit T-A Abbreviation, the bottom word),
       stores the picture in Uploadcare with IX_CONFIG.uploadcare, and records it on TITLES-ADMIN (ix-content POST
       /titles-admin/archive-stamp) with the fingerprint the Data Worker handed out. Compile stops on an archive story
       until that is done (ix-issue-data v1.0.251). A missing abbreviation or colour is said on the tab.
   Needs ix-issue-data v1.0.253 and ix-content v1.7.8. Pairs ipp-picker-v1.44.css and ipp-picker-markup-v1.21.js.
   HARDCODING (provisional, From the Archives S2): HC-P-FTA-10 the shelf words (ARCH_W); HC-P-FTA-11 the FA and TS labels an
   archive pick accepts (ARCH_TYPES); HC-P-FTA-12 the stamp drawing (sizes and places, drawing "v1" in ix-issue-data);
   HC-P-FTA-13 the Google Fonts address the stamp's fonts are read from. */
/* v1.87 (11 Dec 2026, Month Plan S2): USE GREETING PER TITLE. Ruling (Jeff, 11 Dec): the Greeting is the title's choice,
   the TITLES-ADMIN Switch "Use Greeting" (ix-issue-data v1.0.246, /plan-board greeting.use). ON (or the field not made
   yet): the Greeting row is ticked when the plan has the block and cannot be unticked; when the block is missing, the row
   says so and ticking adds it (v1.86). OFF: the Greeting is an ordinary row, ticked on and off like any block (off only
   while it holds no words). Nothing else changes.
   HARDCODING: HC-P-PK187-1 the words "This title always has a greeting: tick to add it, then Save." */
/* v1.86 (11 Dec 2026, Month Plan S2): THE GREETING ROW TELLS THE TRUTH. Jeff, on TAW-101C: Greeting showed ticked (and
   could not be unticked) on the Content Controller while Layout had no Greeting block. The row was ticked by rule, not by
   the plan. Now it is ticked only when the plan has the block. When it has none, the row is unticked, says "Missing.
   Every issue needs it: tick to add it, then Save.", and ticking it adds the block like any other (Save writes it). Once
   there it still cannot be turned off. Nothing else changes.
   HARDCODING: HC-P-PK186-1 the words "Missing. Every issue needs it: tick to add it, then Save." */
/* v1.85 (24 Nov 2026, Jeff): EDIT ARTICLE ON A FILLED ARTICLE TILE.
   Until now the only way from a placed article to its form was "Set it on the article", shown only when the article has
   no Section. An article with the wrong Section (or any other fix) had no way in. A saved, filled article tile now shows
   a small "Edit article" text link in its actions row, left of "Empty this slot". It opens the article's form (the ASF)
   in edit mode with the article's current values, Section included, by the same path as "Set it on the article"
   (editArticle): in place when the ASF is on this page, else on the TITLES-ADMIN Template page and back here when the
   form closes. The form's own Cancel reverts. The tile and the shelf are read fresh when the form closes, so a changed
   Section shows on the tile (the 24 Nov look-back rule). A tile with no Section keeps "Set it on the article" and gets no
   second link, so one tile never offers the same action twice. A locked plan shows neither. Copied tiles waiting for
   Keep or Delete get no Edit link (their actions row is Keep / Delete). Pairs ipp-picker-v1.43.css (unchanged; the link
   reuses .ipp-tsec-go, with margin-left reset in the actions row inline) and markup v1.20 (unchanged).
   HARDCODING: HC-P-PK85-1 the link words "Edit article". */
/* v1.84 (23 Nov 2026, Image Links S3): A LISTING'S THUMBNAIL IS img-main.
   REAL ESTATE has one picture field, img-main (raw Uploadcare link), backfilled 23 Nov. On the Market's thumb reads
   it alone; property-image-link (Photo URL) is no longer read. Nothing else changed. */
/* v1.83 (23 Nov 2026, Legacy Sunset S3): THE ARTICLE THUMBNAIL NO LONGER FALLS BACK TO main-image.
   The Articles shelf thumb read main-image-ulc-link---1-1-ratio, then the native ARTICLES field main-image (LEGACY).
   Image Links S1 phase 1b moved every other reader off main-image; this was the one left. All 148 live articles
   have a Main link (Image Links pre-check, 23 Nov), so nothing changes on screen. Legacy Sunset S3 deletes the
   field. Nothing else changed. */
/* v1.82 (15 Nov 2026, Content Home S12, Jeff's ruling S11-4 and the S12 seed §1.3): FROM THE ASSET LIBRARY, WAITING TO BE
   PLACED. An event or listing assigned on the Asset Library is recorded on the plan as a loose row (position at or above
   loosePositionFrom), and so were articles before content-library v1.0.88. No tile shows a loose row, so it never reached
   the issue. The Picker now shows every one in a card at the top of the canvas, above Articles:
     · WHICH ROWS. Every /plan-board loose[] row whose asset kind is article, event or re (listing). Ad rows stay off the
       Picker (v1.13). A row whose record is gone (asset.missing) shows "This record is gone" and offers only Take off.
       Print-item rows with no asset are not in the card.
     · PLACE, by the Picker's own rules:
         article  the next open article slot (the slot the Picker arms, openArticleSlot), else a new article slot
                  (addSlot, as the Add tile). The fill carries srcLoose, the dormant path since v1.11: Save deletes the
                  loose row in the same batch, after the fill. An article already in a tile: the row just goes on Save.
                  An article already picked on this page but not saved: that pick takes the row with it.
         event    the plan's Events list, listing  its On the Market (Real Estate) list: the item joins the list
                  (setListIds, events in date order), the loose row goes on Save. The list's count limit holds at the
                  click ("Events take up to 6"); a count with no design holds Save, and the design follows the count
                  on Save (designForCount), as any list change. No list block on the plan: says so and how to add one.
     · TAKE OFF THIS ISSUE: the loose row goes on Save. The record itself stays.
     · Every choice waits in gold with its own Cancel, until Save. One Save, one batch: the fill or list update first,
       the loose row's delete last, each with its version. The first refused op stops the rest, so a row never goes
       ahead of its fill. Green comes from the fresh read: the row leaves the card when the plan no longer holds it.
     · The save bar names them ("1 waiting row placed", "1 taken off this issue"); a failed delete names the record.
     · Compile will not compile while any row waits (ipp-publish v2.81).
   Also: FILE named v1.80 in v1.81; it now names this file. Pairs ipp-picker-v1.43.css (the card) and markup v1.20
   (unchanged; the card is drawn into the canvas). HARDCODING: HC-P-PK82-1 the card words and the kind labels
   (Article, Event, Listing); HC-P-PK82-2 the button widths (Place 92px, Take off this issue 170px, as HC-P-PUB78-1). */
/* v1.81 (14 Nov 2026, Content Home S10, Jeff ruled yes to S10 question 3): THE DEAD GREETING CODE IS GONE. The greeting card
   left the Picker in markup v1.19 (19 Oct 2026); the Words tab writes the GR row now (ipp-words v1.2.0, through ix-content).
   The card's code stayed behind with nothing on the page to draw into (S7 finding 4), and its Save was the IPP's last caller
   of Scenario 122 (PP_WEBHOOKS.ipp, op block-save gr). Removed: GR_FIELDS and every gr* helper (inputs, counts, box fit,
   missing-box toast, read-back), the 122 save, the card's Save and Cancel wiring, the AI Generate greeting writer and its
   gate (genBlocker, paintGenGate), the greeting's share of the save bar line, the lock and Close checks, and the greeting
   entry on IPP.picker. Nothing reads PP_WEBHOOKS.ipp from this file now. The Content Controller's Greeting row (always in
   the issue, GR_LABEL) is not the card and stays. Pairs markup v1.20 and CSS v1.42, both unchanged. Everything else is v1.80.
   HARDCODING: retires HC-P-IPP3-3 (GR_CHECK_TRIES / GR_CHECK_GAP_MS), HC-P-S7-12 (GR_MODEL) and the Picker's share of
   HC-P-S7-13 (the greeting lengths and prompt; Words holds its own). GR_NEW_POSITION goes with them. None new. */
/* v1.80 (13 Nov 2026, Content Home S7, Jeff's Test 5 on WLN-910A): THE ARMED SLOT IS ALWAYS THE FIRST OPEN ONE. In v1.79 an
   automatically armed slot stayed where it was when an earlier slot opened up again: Jeff picked three articles (slot 4 armed),
   cancelled the three picks, and the next shelf click went to slot 4 instead of slot 1; likewise slot 2 after cancelling slot 1.
   Now a slot the Picker armed by itself is worked out again on every redraw, so it moves back to the lowest open slot as soon as
   one opens (a cancelled pick, an emptied slot, a removed fill). A slot YOU armed (clicking a tile, Match article, a noted slot's
   fill) stays yours until it is filled or cancelled. Cancel on the armed slot still disarms until the next pick, Save or tile
   click. Nothing else changes. (The blue dotted outline on a tile is the mouse-over style, not an armed slot.)
   HARDCODING: none new. */
/* v1.79 (13 Nov 2026, Content Home S7, Jeff): THE NEXT OPEN SLOT IS ALWAYS ARMED. Jeff could not pick from the shelf because
   no slot was armed, and an unarmed shelf looks the same as an armed one. His ruling: the Picker arms the first open article
   slot when it opens, and the next open slot after each pick, so clicking a shelf article always fills a slot. This is the
   standing pick-from-a-shelf rule the Revenue Picker already follows.
   · An open slot is an article slot (saved, or added and waiting) with no article, no print item, no note, nothing waiting
     to go in, and not being emptied, removed or moved away. The first one by position is armed: dashed outline, "Next: pick an
     article from the shelf", and the shelf header "Filling an open slot. Pick an article below." Arming never moves the page or
     takes the keyboard focus.
   · It arms when the plan is first read, after each pick, after each Save, and when the shelf comes back to Articles from an
     Events or On the Market list. If the armed slot is filled elsewhere, the next open slot is armed instead.
   · Cancel on the armed slot (on the tile, on the shelf header, or Esc) disarms it and it stays disarmed until the next pick,
     Save or tile click, so Cancel is never undone by itself. Clicking another tile, or Match article, arms that one as before.
   · No open slot: nothing is armed, and the shelf reads as before ("Click an empty slot, then pick an article here.").
   No CSS change (the armed tile uses the existing target style). Needs nothing new on the Workers.
   HARDCODING: none new. */
/* v1.78 (13 Nov 2026, Content Home S7, Jeff on WLN-910A): A SAVED ARTICLE CAN BE TAKEN OUT AGAIN. Since v1.50 moved article
   picking to the shelf, a saved article tile had no action at all: the old panel that carried "Empty this slot" no longer
   opened for article slots, so a placed article could not be removed on the Picker (only a copied one, through Delete). That
   broke the standing rule that anything added to a plan must be deletable (27 Oct). The saved article tile now carries an
   "Empty this slot" link in its action row, on the same line as the empty tiles' Add note / Remove slot. It uses the existing
   empty path: the tile turns gold with "Empties on Save" and a "Keep this article" Cancel, and Save sends it through ix-content
   with the type, design and print-item free that path already carries. A locked plan shows no link. Nothing else changes.
   HARDCODING: none new (the words "Empty this slot" are HC-P-IPP-era copy, already in this file's empty path). */
/* v1.77 (13 Nov 2026, Content Home S7, Jeff): THE PICKER SAVES THROUGH ix-content. Scenario 124, 127 and 103B are no longer
   called from here. Needs ix-issue-data v1.0.180 (blockFields.designJson, allocFields, allocations[].version), ix-content
   v1.2.1 (unchanged), PP_WEBHOOKS.content on the PUBLICATION PLAN Template head (there since S6), and a Memberstack staff
   login on the page. CSS v1.42 and markup v1.20 unchanged.
   1 · ONE SAVE, ONE NL-BLOCKS BATCH (the Layout pattern, S6 ruling 1). POST /nl-blocks/batch, signed with the staff login:
       the creates (Add, tick on, a new slot a note moves into on another plan), then ONE update per row holding every field
       that row changes (article, print item, note, block type, design, the Events or On the Market list in design-json, Done,
       the clone answer), then the deletes (Remove, and the loose row an article came from). Rows on other plans that take a
       moved note go first; the slots a move empties go last, so a refused write stops before anything is lost. What 124 did
       in steps (type after fill, design clear after type, clone answer last) now lands with its row or not at all. Every
       update and delete carries the version /plan-board read; every slug comes from /plan-board. More than 50 ops go in
       batches of 50, in order.
   2 · THEN ONE ALLOCATIONS BATCH (Jeff, S7 question 1: yes). POST /allocations/batch: Match links, then the print items an
       emptied slot frees (publication-plans and disposition), sent only where the echoed row shows the article left the
       slot. If the NL-BLOCKS batch is refused, nothing at all is sent. 103B's last caller is gone.
   3 · STALE: a row changed since this page read it refuses the whole save; nothing is sent. The page re-reads, keeps every
       change waiting, marks the row with "Changed elsewhere. Look it over, then Save again.", and the toast reads "Someone
       else changed this plan / We added their change and kept yours. Look over the block with the gold ring, then Save
       again." (S6 ruling 3 words, unchanged). A list keeps only YOUR picks: on any re-read, the fresh list plus what you
       added, minus what you took out, so another person's pick is not wiped.
   4 · LOCKS: a sent, released or held issue gets ix-content's sentence in a toast that stays; edits stay; save-bar Cancel
       reverts.
   5 · TOAST-TRUTH: every value is judged by the row ix-content echoes; the fresh read after Save then decides green, as before.
   The (i) heading reads "Writes through" and names the two ix-content routes. The FILE constant now names this file.
   HARDCODING: HC-P-PK77-1 the op order (creates; updates: other plans, this plan, rows a move empties; deletes) and one
   update per row; HC-P-PK77-2 the 50-op batch (ix-content BATCH_MAX, HC-P-CH3-2); HC-P-PK77-3 the check words ("did not
   store the article", ...). Shares HC-P-L62-1 (PP_WEBHOOKS key 'content') and HC-P-L62-5 (stale words) with Layout. */
/* v1.76 (13 Nov 2026, Content Home S6, Jeff): "+ NEW EVENT" AND "+ NEW LISTING" ON THE SHELF (Hold-For-Create R1-R3).
   The Events shelf opens with a "+ New event" link, On the Market's with "+ New listing". Each opens this title's T-A page
   in a new tab with the create form already open (/title-admin/<titleSlug>?asf_new=event or =realestate; the page from
   IPP_RETURN when set, as Create from print does). This tab stays as it is, so unsaved picks are safe. When this tab comes
   back into view after one of those links was used, the shelf re-reads that list fresh (ix-asset-list fresh=1) on its own,
   so the new item shows with no click; picks waiting for Save are left alone. Needs ta-create-from-print v1.2.9 on the
   T-A page (it reads asf_new). No CSS change: the link carries its own small style.
   HARDCODING: HC-P-PK76-1 the link words "+ New event" / "+ New listing" and the Picker-to-ASF type map (event -> event,
   re -> realestate); HC-P-PK76-2 the address parameter asf_new. The T-A address reuses HC-P-IPP2-7. */
/* v1.75 (13 Nov 2026, Jeff): TIGHTER, TWO PARTS, NO WRAPPING. v1.74 set Customer and Writer in the same two-column list as
   the two flags, so the long "Business in byline" label pushed every value far right and the lines wrapped. Now Customer
   and Writer are their own part, one line each with the label right against the value (cut with "…", whole text on
   hover); the two flags are a separate part under a hairline, side by side on one line. Pairs ipp-picker-v1.40.css. */
/* v1.74 (13 Nov 2026, Jeff on WLN-124B): THE ARTICLE FACTS ARE A PLAIN LIST, READ ONLY. Jeff dropped the switch cells and the
   confirm popup ("I don't need the ceremony of the editing"). Under the title each article tile lists Customer and Writer,
   a hairline, then Business in byline and Paid article, each as "✓ Yes" in red (it changes what prints) or "✗ No" in green.
   They are changed on the article's form. Tiles run three across (CSS v1.39). Scenario G's "Article · flags only" route is
   no longer called from here; it can stay or go.
   HARDCODING: HC-P-PK72-1 now covers the words Customer, Writer, No customer, [Writer name], [Writer title], Business in
   byline, Paid article, Yes, No; HC-P-PK72-2 retires. */
/* v1.73 (13 Nov 2026, Jeff's Test 1 on WLN-124B): THE SWITCHES SHOW ON COPIED TILES TOO. v1.72 drew Customer, Writer and the two
   switch cells only on a plain placed article. On a cloned plan every article first shows as a copied item waiting for Keep or
   Delete (and "Keeps on Save" once kept), a different branch, so no tile showed them. They now show on those tiles as well,
   above the Keep / Delete / Cancel links. The switches save to the article, so they work whether or not the copy is kept yet.
   Nothing else changed; Pairs ipp-picker-v1.38.css (two across, type and section on top). */
/* v1.72 (12 Nov 2026): THE ARTICLE TILE SHOWS WHO IT IS FOR AND THE TWO SWITCHES THAT CATCH YOU (design C, Jeff 12 Nov).
   A placed article's tile now shows, under the title, Customer (its name, or "No customer") and Writer (name and title; a
   missing title shows as "[Writer title]", a missing name as "[Writer name]"), then a footer of two cells: Business in
   byline (Shown / Hidden) and Paid article (Yes / No; the cell turns rust when Yes). Each cell is a button. It opens a
   popup that names the article and what the change does; "Yes, …" saves to the ARTICLE at once through Scenario G
   (updateAsset, part "flags": fields isPaid or showBusinessInByline; needs G's "Article · flags only" route), then the
   plan is read fresh and the tile shows what the read says (TOAST-TRUTH). The change is the article's, everywhere it
   appears, so it does not wait for the Picker's Save. Making a story paid with no Customer is refused in the popup, which
   offers Edit on article instead. A locked plan shows the cells as plain text. Needs ix-issue-data v1.0.174 (asset
   customerId, writerTitle, paid, bylineBusiness) and ipp-picker-v1.37.css; markup v1.20 unchanged. An older Worker
   shows no footer.
   HARDCODING: HC-P-PK72-1 the words Customer, Writer, No customer, [Writer name], [Writer title], Business in byline,
   Shown, Hidden, Paid article, Yes, No and the popup sentences; HC-P-PK72-2 the G part name "flags". */
/* v1.71 (6 Nov 2026, SS-Fork A · Mechanics S3): THE FIND LEAVES THE EDITORIAL PICKER. Jeff's ruling of 5 Nov (Mechanics S2,
   ruling 4): The Find moves to the Revenue Picker's Text ads pill (ipp-revenue v1.8.0), with its businesses, theme box, Done
   picking, clone answers, and adding or removing the block. The Picker no longer draws The Find's section, tiles, theme row,
   count, Done tick or shelf; the section (markup v1.20 [data-ipp-sec="txa"]) stays hidden. Copied Find items (txa:<id>) are
   no longer counted or answered here: "N to confirm" and Keep all leave them to Revenue. IPP.picker.openList on a Find block
   hands over to IPPRevenue.goTo, so an older caller still lands in the right place. The Content Controller lists catalog rows
   whose side is editorial; with the KV catalog's Find row set to side revenue, The Find's tick leaves too (config, not code).
   Events and On the Market are unchanged. Markup v1.20 and CSS v1.36 unchanged.
   HARDCODING: HC-P-PK71-1 the Picker skips the asset type 'text-ad' (The Find is Revenue's). HC-P-PK57-1, PK57-2, PK58-1 and
   PK58-2 move to ipp-revenue with The Find (PK58-2 retires: Revenue reads customers' current text ads, not the ADS list). */
/* v1.70 (31 Oct 2026, Clone Fix S2, Test 7): "N TO CONFIRM" SHOWS BESIDE THE WARNINGS. v1.69 put "13 to confirm" in the header status, but the shell replaces the status with the warnings count when the warnings list is sent, so only "5 data warnings · Keep all 13" showed. The confirm count now goes to the header as lead (ipp-shell v1.35), which stays in front: "13 to confirm · 5 data warnings · Keep all 13". Nothing else changes. Needs ipp-shell v1.35. Pairs markup v1.20 and CSS v1.36. */
/* v1.69 (31 Oct 2026, Clone Fix S2 Build 2): KEEP OR DELETE WHAT THE CLONE COPIED. A cloned plan marks each copied item on its row (ix-issue-data v1.0.132: /plan-board slots[].pending, the tokens "article" and, for list blocks, "ev:<id>", "re:<id>", "txa:<id>"). The Picker answers the ones it owns. A copied article tile and each copied event, listing and The Find business is pink (ix-confirm, ix-form-controls v1.2.0) with two links, Keep and Delete, and no green tick until it is answered. Keep turns it gold, "Keeps on Save", with Delete beside it and a Cancel. Delete on an article empties the slot (the existing empty path, now worded "Deletes on Save", with Keep beside it); Delete on a list item takes it out of the block (the existing Remove path), with Keep and Cancel on it. Picking another article for a pink slot answers it too. The tab header shows "N to confirm" beside the data warnings, and "Keep all N" marks every pink item Keep. Save and Cancel stay in the bottom-right save bar, which counts each Keep. On Save the plan is read fresh first; after the slot and list writes, each answered row gets one Scenario 124 write of the approval field (adFields.approval): the tokens it still owes other tabs (an ad, a sponsor, a house ad, words), or a clear when none remain. A row whose own change failed gets no token write, so it stays to answer. Tokens owned by other tabs (ad, house, sponsor: Revenue; gr-*: Words; block: Layout) are never touched here. Also: the FILE constant now names this file. Needs ix-issue-data v1.0.133, ix-form-controls v1.2.0, ipp-shell v1.31+ (header action). Pairs markup v1.20 and CSS v1.36, both unchanged. HARDCODING: HC-P-PK69-1 the list-kind token prefixes (event ev, re re, text-ad txa) and the article token; HC-P-PK69-2 the words "Keeps on Save", "Deletes on Save", "N to confirm", "Keep all N", "copy kept / copies kept". */
/* v1.68 (29 Oct 2026, Image Fields S1): PICTURES SIZED WHERE SHOWN. Jeff ruled (29 Oct) that each article keeps one clean Main URL and every size is made where the picture is shown. Every picture this file draws (slot tiles, shelf rows, the listing photo) now goes through ix-uc (IxUc.sized, recipe "thumb": the whole photo, at most 480, never cropped by Uploadcare; the tile's CSS does the framing). Works on today's stored links and on clean ones. Needs ix-uc-v1.0.0.js on the IPP page, loaded before this file; without it the link shows as stored and the console says so once. Nothing else changes from v1.67. */
/* v1.67 (26 Oct 2026, November Build): ONE WARNINGS CONTROL. Jeff: the canvas fold-out "Show the 5 data warnings" and the header's "5 data warnings" said the same thing twice. The fold-out is gone; the Picker hands the Data Worker's warnings to the header (IPP.head notes), which drops the list down and lets each be dismissed or restored (ipp-shell v1.30). Needs ipp-shell v1.30; with an older shell the header still shows the count, without the list. */
/* v1.66 (26 Oct 2026, November Build): SAME AS v1.65, VERSION BADGE CORRECTED. v1.65 shipped with its version constant still at 1.64, so its badge read v1.64. Nothing else changes. Pairs markup v1.20 and CSS v1.36. */
/* v1.65 (26 Oct 2026, November Build): ON THE MARKET'S SHELF LISTS THE NEWEST LISTINGS FIRST. Jeff: listings should sort recent to oldest on the Pub Plan page. The Listings shelf now orders by when each listing was created in Webflow (createdOn), newest at the top; two made at the same moment fall back to the address. Events keep date order; The Find keeps name order. Nothing else changes. Pairs markup v1.20 and CSS v1.36. HARDCODING: HC-P-PK65-1 listings newest first by createdOn. */
/* v1.64 (23 Oct 2026, Events filter S1 on WLN-902A): THE EVENTS SHELF READS REAL DATES. Jeff's console reading of the EVENTS collection found three faults, none in the filter rule itself. (1) Undated events (no event-start and no event-end) passed the freshness test because there was nothing to compare, so ten of them sat on the shelf, one showing "Apr 24" from its text field. Jeff ruled 1A: they now sit at the bottom of the shelf under "No date set", cannot be picked, and a line says to set the date in the Asset Library. (2) The date on each row came from the text field dt-date-short, which had gone stale on at least one event (wlw-1 – 1 runs Nov 21 to 26, its text said "Jul 30"). The row date is now built from event-start, the same source the Data Worker uses for the issue; dt-date-short is no longer read. The date shows in the title's time zone when the plan board names one (plan.tz), else the browser's. (3) The plan's publish date (stored 2026-11-22T00:00:00.000Z) was read in the browser's zone, so it became Nov 21 at 7 pm and the shelf measured freshness from Nov 21. It is now read as a calendar date (Nov 22), as the Data Worker does since v1.0.62 (D3). Nothing else changes. Pairs markup v1.20 and CSS v1.36, both unchanged. HARDCODING: HC-P-PK64-1 the words "No date set" and "Set a date in the Asset Library to use these." */
/* v1.63 (23 Oct 2026): THE TAB HEADER. Jeff's ruling: every tab opens with one header (ipp-shell v1.28 draws it). The Picker hands it its version badge (moved off the shelf card, whose badge line is now hidden) and its status: the data warnings count in red ("5 data warnings"), or nothing. The fold-out over the tiles stays, so the warnings can still be read; its line now reads "Show the 5 data warnings". Nothing else changes. Needs ipp-shell v1.28. Pairs markup v1.20 and CSS v1.36. */
/* v1.62 (23 Oct 2026, Test 3 on WLN-902A): THE PICKER NO LONGER SHOWS THROUGH OTHER PAGES. Jeff's console reading while it happened: "picker:off:flex | layout:ON:block". v1.59 marked the Picker's page with the class ipp-shelf-list whenever the shelf was filling a list block, but ipp-picker-v1.36.css already uses that name for the shelf's own list of rows ([data-ipp-root] .ipp-shelf-list{display:flex}), and that rule outranks the shell's .ipp-view{display:none}. So after picking businesses or events, leaving the Picker left it drawn under every other page. The page's mark is now ipp-shelf-listmode, a name no stylesheet uses. Nothing else changes. Pairs markup v1.20 and CSS v1.36. */
/* v1.61 (23 Oct 2026, Test 3 on WLN-902A): LAYOUT CAN OPEN A LIST BLOCK'S SHELF. IPP.picker.openList(slotId) opens the shelf on that list block (The Find, Events, On the Market), scrolls its tile into view and lights it, as Add does. ipp-layout v1.0.50 calls it from "Open the Picker" on an empty list block, so a block whose design follows its count is filled where it can be. Nothing else changes. Pairs markup v1.20 and CSS v1.36. */
/* v1.60 (23 Oct 2026, Test 3 on WLN-902A): A CLEANER LIST SHELF. Jeff's rulings on the v1.59 shelf while filling The Find: (1) the gold line at the top of the shelf goes. It said "Filling An article slot · 0 of up to 6" (slotName() fell through to the article wording for The Find) with "Back to articles", and the section on the page already shows the count, the limit and any count problem; clicking an article tile or pressing Esc already returns the shelf to Articles. A list shelf now shows no top line at all (the Articles shelf keeps its own "Matching / Filling" line). (2) The Find's shelf is called "Text Ads": title "Text Ads", hint "Click a text ad to add it to The Find.", list heading "This title's text ads", search "Search by headline or business". Each list kind carries its own heading in LIST_SHELF.list, so Events and Real Estate keep "The publisher's events / listings". (3) slotName() names a list block by its section heading on the page (used in Save messages), so The Find is never called "An article slot". Rows still dim and stop taking clicks when the block is full. Pairs markup v1.20 and CSS v1.36. HARDCODING: HC-P-PK59-1 extended with the per-kind list heading. */
/* v1.59 (23 Oct 2026, Test 3 on WLN-902A): THE SHELF FOLLOWS THE SECTION. Jeff's ruling: lists fill from the right-hand shelf, never a panel under the tile; v1.58 reused the old Events/Real Estate popover for The Find, which broke that rule. Now the shelf changes with the section being worked: Articles (the default when the Picker opens, and whenever an article tile is clicked), The Find (Add business, a business tile or the theme box: this title's businesses, headline with the customer's name), Events (fresh events, by date) and On the Market (fresh listings). The shelf's heading, hint and search box name what it holds; the line at its top says which block is being filled and its count ("Filling The Find · 2 of up to 6"), with "Back to articles". A click on a row puts it straight into the block as a tile with the gold border ("goes in on Save"); the row stays on the shelf in gold with a Cancel link, as articles do. When the block is full the rows stop taking clicks and the line says so. The block being filled carries the dashed target outline on its Add tile. The popover is gone for lists (it stays only for a note's Move to…). Counts, limits, Done picking, the theme and Save are v1.58's, unchanged. Pairs markup v1.20 and CSS v1.36, both unchanged. HARDCODING: HC-P-PK59-1 the shelf words per kind (LIST_SHELF). */
/* v1.58 (23 Oct 2026, Compile "What's left" Test 2 on WLN-902A): THE FIND IS FILLED ON THE PICKER. Jeff's test showed The Find tile saying "Filling The Find comes later.": the Picker had no list for it, so Compile's two Find jobs (Pick businesses, Add theme) sent the user to a tile where neither could be done, and v1.57's theme box never drew because it only draws on a Find that can be filled. (1) The Find is now a list tile like Events and Real Estate. Its businesses are ADS items (one per customer; a text ad is an ADS item with its text-ad copy filled), read from ix-asset-list type=ad, the list the Library already uses. The shelf offers this title's ADS items that have a short-title, not archived, each shown by its short-title with its customer's name beside it (from /plan-board adPool, else customers[]); search matches either. Picks are written into the block's design-json txaAds through Scenario 127, exactly as Events write evEvents; the order picked is the order run, and tiles drag to reorder. Done picking appears for The Find as for Events. (2) The theme box ("This issue's theme", v1.57) now sits on top of the Find's tiles. (3) THE LIMIT. When The Find's design rows carry item counts, the counts rule as for Events (the design is set from the count on Save). When none do, The Find takes up to IX_CONFIG.findMax businesses, default 6, its design stays the one chosen on Layout (or the one the Data Worker fills when there is only one), and Save does not touch it. The section head reads "0 businesses · up to 6"; the shelf says "This block is full at 6" when full. (4) The badge reads v1.58 (v1.57 still said 1.56). CSS stays ipp-picker-v1.36.css. HARDCODING: HC-P-PK58-1 the fallback limit 6 when IX_CONFIG.findMax is unset and no Find design carries a count; HC-P-PK58-2 the ADS slugs read for a business (short-title, titles, associated-advertiser, status) and the "archiv/inactive" test on the status label. */
/* v1.57 (23 Oct 2026, Compile "What's left" redesign): THE FIND'S THEME IS TYPED ON THE PICKER. Jeff ruled that each issue's Find carries a theme typed fresh for that issue (for example "Holiday lineup in Wyckoff"); the six fixed Find categories of the product library retire, and Compile asks for the theme until it is set. The Find block now opens with a full-width row, "This issue's theme", a text box above its business tiles. Typing makes the theme pending at once: the box takes the gold border (.ipp-dirty), a "Cancel" link puts the saved theme back, and the save bar counts it. It is painted in place, so the box keeps focus while you type. Save writes it with the block's businesses through Scenario 127, into the block's design-json as txaKicker (the field both Find templates already print as the section heading), whether or not the businesses changed; an empty box removes it. The read after Save decides it, as for lists: green only when /plan-board answers the same theme from the block (ix-issue-data v1.0.77 slot.theme, slot.themeFrom). A theme set on the plan rather than the block shows as the box's placeholder. Needs ix-issue-data v1.0.77 and ipp-picker CSS v1.36. HARDCODING: HC-P-PK57-1 the words "This issue's theme" and the placeholder; HC-P-PK57-2 the 80-character cap on a theme. */
/* v1.56 (22 Oct 2026, Reserved Tiles Build S3): TWO SHELF FIXES. (1) "In an earlier newsletter" could fire for an article assigned to THIS newsletter but unplaced: planNewsletterId() read keys the board never answers (plan.newsletterId, plan.nlId), so the plan's own newsletter was unknown and every associated-newsletter read as another issue. planNewsletterIds() now reads the ids the board does answer, publish.newsletters and splash.newsletters (every edition of this plan), and the test is "set and not one of ours". No Worker change. (2) RAN IN ISSUE. Legacy issues never wrote NL-BLOCKS rows, so a Ran before row could only say "In an earlier newsletter". Jeff's one-time backfill writes ARTICLES ran-in-issue (HC-P-S3-1, plain text: the latest issue number the article ran in, plus "+" when more than one, e.g. "112+"); the shelf shows it as "Ran in issue 112+". A plan-era article names its plan instead ("In WLN-988A \u00b7 Nov 4"), resolved from the Data Worker's /plans list the Picker already holds for Move to\u2026 (read once when the shelf first needs it; "Assigned to another plan" until it answers). Nothing else changes. Pairs markup v1.20 and CSS v1.35, both unchanged. HARDCODING: HC-P-S3-1 the ARTICLES field slug ran-in-issue (same class as HC-P-PK51-1); HC-P-PK56-1 the words "Ran in issue". */
/* v1.55 (22 Oct 2026, Reserved Tiles S2 close): the fold-out line at the top of the Picker said "5 notes from the plan data". Those are the Data Worker's warnings about the plan, not slot notes, and "note" now means a slot note. It now reads "5 data warnings" ("1 data warning"), HC-P-PK55-1 wording, ruled by Jeff. Nothing else changes. Pairs markup v1.20 and CSS v1.35, both unchanged. */
/* v1.54 (22 Oct 2026, Reserved Tiles S2): once the IPP's own Close has run (ipp:close), the browser's "Leave site?" guard stands down, so "Close without saving" is never followed by a second question from Chrome. Closing the tab or using Back with unsaved edits still warns. Pairs markup v1.20 and CSS v1.35, both unchanged. */
/* v1.50 (22 Oct 2026, Reserved Tiles Build S2 · Picker matches, notes).
   Pairs ipp-picker-markup-v1.20.js and ipp-picker-v1.34.css. Needs
   ix-issue-data v1.0.75 (slot.note, blockFields.note, holds,
   shelf.usedArticleIds), Scenario 124 v2.26 (fill and clear pass the
   field raw, so slot-note writes need no 124 change) and 103B v1.4.1.
   1 · THE RAIL IS THE ARTICLES SHELF. "Allocations from Print" (lines,
       dots, Assign, Link, the fold strip, the Place bar) is gone: no live
       plan predates the Allocator placing tiles, so nothing needs the old
       path (ruled 22 Oct). The right rail now lists this title's articles
       not yet in this issue, with a search, in three groups (RT-9b):
       "Matches a print item on this plan" (same name as a reserved tile's
       print title, or the article a print item on this plan already
       names), "Never used in an issue" (not in shelf.usedArticleIds), and
       "Ran before". Newest first inside a group. Nothing is greyed.
   2 · FILL IS A SHELF PICK. Click an empty article slot (saved or new),
       or Match article on a reserved tile: that tile becomes the target
       (gold dashed ring, "Next: pick an article from the shelf") and the
       shelf says which slot it is filling, with a Cancel. Click an article
       on the shelf: it lands on the tile pending (gold, its own Cancel)
       and the shelf returns to the top of its list. A Match records the
       article on the print item through 103B in the same Save (as the
       old slot panel did). The slot popover is deleted; the panel code
       stays only for Events and Real Estate lists, and for Move to….
   3 · RESERVED TILES show Match article beside Create article.
   4 · NOTES ON EMPTY ARTICLE SLOTS (C6, ruled YES). An empty slot has an
       Add note link. The note card is the tile itself: a text box and
       three links, Fill this slot, Move to…, Delete. Typing is pending at
       once (gold, Cancel); nothing writes until the Picker's one Save.
       Save writes the note as a 124 fill of blockFields.note (RT-8 refusal
       comes back from the Worker); Delete is a 124 clear of it; filling a
       noted slot clears the note in the same batch, silently (RT-7a).
       Move to… lists this title's other open, unlocked plans by date
       (Data Worker /plans) with a tick each; Save copies the note to each
       chosen plan's lowest open article slot (a slot is added when none
       is open, RT-2) and takes it off this one. Text sent to 124 has its
       whitespace folded to single spaces and straight double quotes
       turned to curly ones (the text rides inside Make's JSON string).
   5 · REMOVE SLOT stays a plain link on any empty slot (Choice B, ruled
       22 Oct). The Picker never trims a slot on its own; only the
       Allocator cleans up a slot it added itself.
   6 · TOASTS STACK on the shared IxToast rail: every message carries its
       own key, so a second error no longer replaces the first. Errors
       and unverified messages persist until dismissed; ok and info fade
       (UI Standing Rules v2.3).
   Hardcoding (provisional, numbered by the doc-maintenance chat):
     HC-P-PK50-1  /plans is reached from PP_WEBHOOKS.plans, else from
                  PP_WEBHOOKS.planBoard with "/plan-board" swapped for
                  "/plans".
     HC-P-PK50-2  the shelf group names and the NEXT words.
     HC-P-PK51-1  the ran-before test reads ARTICLES publication-plan and
                  associated-newsletter (the slugs the Asset Library reads).
                  This plan's newsletter id is taken from the board when it
                  answers one (plan.newsletterId / newsletter.id); when it does
                  not, any associated-newsletter counts as an earlier issue.
     HC-P-PK50-3  the note text rules before 124 (whitespace folded,
                  straight double quotes to curly).
   Not in this version: Revenue ad-slot notes (S3), Compile's holds tile
   (S3), the Layout and Send Setup "edits not saved" on load (S3).
   v1.49 (21 Oct 2026, 106 Gap Interview S10): SHORTER NEXT WORDS, AND A
   REFUSED WRITE SAYS WHY. The Place target read "Next: click to place",
   the open slot "Next: pick an article" (HC-P-PK48-1 reworded). Scenario
   124 v2.26 answers 409 with the Data Worker's own sentence in error, so
   the batch writer throws that sentence (refusalOf(), as ipp-publish
   v2.51). FILE constant corrected.
   v1.48 (21 Oct 2026, 106 Gap Interview S9 · S5 ruling 8): ARMED SLOTS
   SAY WHAT COMES NEXT (NEXT words, HC-P-PK48-1). */
/* v1.47 (20 Oct 2026, 106 Gap Interview S5): the rail's Editorial Picker button no longer shows the Content Controller ticked/total count ("4/6"), ruled noise by Jeff. paintPickerTab keeps its signature; the .ipp-pk-tabn span is no longer drawn, so the CSS rule for it is unused until the next ipp-picker CSS bump. */
/* ipp-picker-v1.53.js (the block below is the running history) */
/* ============================================================
   ipp-picker — Picker view (history)
   CHANGELOG
     v1.53 (22 Oct 2026, Reserved Tiles Build S2 · test 4 finding, Jeff ruling).
       Pairs ipp-picker-markup-v1.20.js and ipp-picker-v1.35.css.
       1 · NOTE SAVE READ-BACK. Scenario 124 echoes the field it wrote under
           the key "asset", whatever field it was (fill and clear results
           alike). The note checks read fieldData[slot-note], which 124
           never sends back, so every note write was called "did not store
           note" even when Webflow took it. Note fill, note clear and the
           Move to… copy now read "asset", as the design checks always did.
           The failure line no longer doubles its words ("The note on The
           note ...").
       2 · ARTICLE READY (ruled 22 Oct). A reserved tile whose print item
           already names its article says "Article ready: <name>" in green
           and shows one button, Place article, which puts that article in
           the tile pending (gold, Cancel), one change on Save. Create
           article is not offered there: the article exists.
     v1.52 (22 Oct 2026, Reserved Tiles Build S2 · test 3 finding).
       Match article on a reserved tile whose print item already names the
       picked article no longer refuses with "That print item cannot take
       an article here." Nothing is recorded again (it is already on the
       print item); the article just fills the tile, one change. If the
       print item names a DIFFERENT article, the message now says which one
       it already has. Markup v1.20 and CSS v1.34 unchanged.
     v1.51 (22 Oct 2026, Reserved Tiles Build S2 · test 1 findings).
       Markup v1.20 and CSS v1.34 unchanged.
       - THE SHELF HAS NO ROW CAP. v1.50 cut the list at 60 rows, so a
         group heading could print with its rows cut off underneath and a
         "Showing 60 of 153" line under that. The whole list now scrolls
         inside the card; the group counts are the real counts; search
         narrows.
       - "RAN BEFORE" IS TRUE FOR THE OLD ISSUES TOO. The Worker's
         shelf.usedArticleIds names only articles in an NL-BLOCKS row of
         another plan, and issues built before the Picker (Scenario 106)
         left no NL-BLOCKS rows, so every article from those issues
         scored "never used". The shelf now also reads the article's own
         issue references that the Asset Library has read since 25 Sept
         (publication-plan, associated-newsletter): an article is "ran
         before" when it is in an NL-BLOCKS row of another plan, OR its
         publication-plan is a plan other than this one, OR its
         associated-newsletter is set and is not this plan's newsletter
         (HC-P-PK51-1). The sub line says which. No Worker change.
     v1.46 (20 Oct 2026, 106 Gap Interview S4, Jeff on 901A at six
       events: "Add event should not show after there's a sixth tile;
       you should be forced to delete one before you add another. Same
       with real estate"). Pairs markup v1.19 and CSS v1.33, unchanged.
       - NO ADD TILE WHEN THE BLOCK IS FULL. At the largest design count
         the add tile is not drawn; the note line under the row says
         "Full at 6. Remove one to add another." Remove a tile and the
         add tile comes back. v1.45's greyed add tile (.is-full) is no
         longer drawn; its CSS rules stay unused until the next CSS bump.
     v1.45 kept below.
     v1.45 (20 Oct 2026, 106 Gap Interview S4, Jeff on 901A: "Not seeing
       anything turn salmon. In fact, I'm even allowed to save."). Pairs
       markup v1.19 (unchanged) and CSS v1.33.
       - SAVE IS OFF WHILE A LIST COUNT HAS NO DESIGN (standing rule of
         19 Oct: a forbidden state is refused before Save, never caught
         at Save). With 3 events and designs for 1, 2, 4 or 6 the Save
         button stays off and the save bar says why: "Events: 3 has no
         design (takes 1, 2, 4 or 6)". Adding is still allowed at 3,
         because 4 is one add away; only Save is held. v1.38's refusal
         inside Save stays as the last guard.
       - THE SALMON HEAD WAS LOST TO THE CASCADE. v1.32's .ipp-ct.is-bad
         rule lost to the section-head rule's higher specificity; v1.33
         states it at the same specificity, so "no design for 3" is
         salmon.
     v1.44 kept below.
     v1.44 (20 Oct 2026, 106 Gap Interview S4 · list tiles). Pairs
       markup v1.19 (unchanged) and CSS v1.32. Mockup ipp-picker-list-
       tiles-mockup v0.1, Jeff: "yes that is what I meant"; address
       alone on listings, a photo where there is one, drag to reorder.
       - ONE TILE PER EVENT AND PER LISTING. An Events or Real Estate
         block no longer draws as one tile that says "2 events"; each
         item in the block is a tile of its own, the size of an article
         tile (210 wide, fixed height): position tag top left ("Event 2",
         "Listing 3"), green check top right when saved, the name on two
         lines, a meta line (date and venue for events; listings show the
         address alone, with the listing photo at the left when there is
         one), Remove at the bottom right. The add tile closes the row,
         as it does for Articles; it greys out when the block is full at
         its largest design count. The block itself is unchanged: still
         one Events block and one Real Estate block per plan (perIssue
         one); Save still writes the id list through 124 as v1.26 did.
       - GOLD FOR WHAT WAITS, IN PLACE. An added item is a gold tile,
         "Event 3 · goes in on Save", with Cancel this. A removed item
         stays in its position, gold, struck through, "comes out on
         Save", with Keep it. Nothing shifts while the operator decides.
       - DRAG TO REORDER LISTINGS. Listings run in the order they sit;
         dragging a tile left or right in the row sets the order, gold
         until Save. Events keep date order, so their tiles do not drag.
         The canvas scrolls on its own while a drag sits near its top or
         bottom edge (standing rule, 15 Oct).
       - THE COUNT RULE MOVES TO THE SECTION HEAD. "2 events · takes 1,
         2, 4 or 6" replaces the count inside the tile; it goes salmon the
         moment the count has no design, before Save is reached. The row
         ends in a note line for what waits ("Changes wait for Save ·
         Cancel changes"), a failed save, and the order rule.
       - THE PANEL IS THE SHELF ONLY. The side panel no longer lists what
         is in the block (the tiles show it; ruling of 17 Oct); it is
         headed "Add events" / "Add listings" and offers the publisher's
         items not yet in the block. Remove lives on the tiles.
       - Block-level states keep their one tile: a slot being removed, a
         print item held or coming out, and The Find (blocked). v1.43's
         add link inside the block tile is retired; the add tile does it.
       - listItem reads RE LISTINGS property-image-link as thumb (the
         field the Data Worker uses, v1.0.45).
       HARDCODING
         HC-P-PK44-1  DRAG_EDGE 60px, DRAG_STEP 12px: the canvas scrolls
                      by 12px per dragover while a tile drag sits within
                      60px of its top or bottom edge.
     v1.43 kept below.
     v1.43 (20 Oct 2026, 106 Gap Interview S4 · Picker add). Pairs
       markup v1.19 (unchanged) and CSS v1.31 (the add link).
       - EVERY EVENTS AND REAL ESTATE TILE SAYS HOW TO ADD. Since v1.26
         a list tile opened its panel only when the tile itself was
         clicked, and nothing on the tile said so (Jeff on 901A: "How do
         I add another event?"). Each open list tile now carries a small
         blue text link in its footer, left of Cancel: "+ Add events" /
         "+ Add listings" when the block has items, "Pick events" /
         "Pick listings" when it is empty, "Change events" / "Change
         listings" when it is full at its largest design count. The link
         and the tile click do the same thing: open the panel. Blocked
         tiles (The Find, a locked plan, an unreadable list) show no
         link; the tile's own why line still says what is wrong.
         A plan has one Real Estate block and one Events block
         (perIssue one, v1.35 oneAlready): the link adds items inside
         that block, never a second block.
       - LIST_NOUN gains the link words (HC-P-IPP3-4 covers the copy).
     v1.42 kept below.
     v1.42 (19 Oct 2026, 106 Gap Interview S3 · greeting title). Pairs
       markup v1.18 and CSS v1.30, both unchanged.
       - THE REFUSAL TOAST GOES AWAY WHEN THE OPERATOR COMPLIES. v1.41's
         red "The greeting needs a title..." message is sticky (errors
         persist until dismissed, ix-success-toast rule) and nothing
         ever dismissed it: the operator filled the box, saved, and the
         green "Greeting saved." landed beside the stale red one (seen
         on WLN-901A, 19 Oct). The refusal now carries its own toast key
         (GR_MISSING_KEY) and is dismissed (IxToast.dismissKey) the
         moment the last red box is filled by typing, and again at the
         top of any Save that passes the empty check. Only this one
         message is touched; other Picker toasts keep their kind keys.
       - FILE constant corrected (v1.41 carried 'ipp-picker-v1.40.js').
     v1.41 (19 Oct 2026, 106 Gap Interview S3 · greeting title). Pairs
       markup v1.18 (title labelled required) and CSS v1.30 (the
       missing-field border).
       - SAVE REFUSES AN EMPTY REQUIRED FIELD (ruled 19 Oct: "why design
         something that Saves when something required is empty"). Title,
         paragraph and short greeting are all required (S2 ruling 1 for
         the title; the Worker's readiness rule, ix-issue-data v1.0.63,
         for all three). Save with any of them blank sends nothing: the
         empty boxes take a red border, the first one gets focus and the
         toast names them ("The greeting needs a title and a short
         greeting before it can save."). Typing in a box clears its red.
         Lengths are unchanged: a short hand-written field still saves
         (v1.39); only an empty one is refused. GR_FIELDS carries
         required:true and a plain-English `word` per field; nothing else
         in the file types the rule.
     v1.40 (17 Oct 2026, 106 Gap Interview S2 · shadow plan). Pairs
       markup v1.17 and CSS v1.29, both unchanged.
       - NO AROUND TOWN LINE ON THE PICKER (ruled 17 Oct on WLN-901A,
         and queued since S17: "AT opener line off the Picker"). Around
         Town is a Layout matter: the group, its design and its teaser
         live on the Layout tab. The Picker draws its article slots as
         one flat row of tiles in plan order; opener rows stay in the
         board and in every save op, they are just not drawn. atLine()
         is kept for reference and no longer called.
       - VERSION constant corrected (v1.39 carried '1.38'; badge read
         v1.38).
     v1.39 (17 Oct 2026, 106 Gap Interview S2 · shadow plan). Pairs
       markup v1.17 (maxlength 50 / 600 / 140); CSS v1.29 unchanged.
       - GREETING LENGTHS MATCH WHAT THE PUBLISHER ALREADY WRITES (ruled
         17 Oct from the "WLN Greetings & Closings" instructions): title at
         most 50, paragraph 550 to 600, short greeting at most 140. The
         Picker had 30 / 300 / 140 and cut WLN-122B's real paragraph
         (590 chars) at 300. GR_FIELDS now carries min as well as max;
         the paragraph is the only field with a min and it applies to
         the AI answer only, never to Save (a hand-written greeting is
         never refused for being short).
       - AI GENERATE gets the same targets: paragraph 550 to 600 in the
         publisher's voice, title at most 50, short greeting at most 140,
         always positive, and told to spread the mentions across several
         items rather than lead with one. An answer outside the paragraph
         range counts as "does not fit" and gets the usual one retry.
       - HC-P-S7-13 stays the home of these numbers (GR_FIELDS + markup
         maxlength); nothing else in the file types a length.
     v1.38 (13 Oct 2026, Allocator RE Events · 5, step 2: COUNTS AND DONE).
       Built on S16's v1.37. Pairs ipp-picker-v1.27.css + markup v1.15
       (the Done tick and its host in each list frame's header); shell
       v1.16 unchanged. Needs Data Worker ix-issue-data v1.0.53
       (designChoices[].itemCount, slot.listDone, blockFields.listDone),
       Scenario 124 v2.23 (op flag), and the DESIGNS item-count records.
       Spec Allocator-RE-Events v1.13, Section 7.4.
       - THE COUNTS A LIST TAKES ARE THE COUNTS THAT HAVE A DESIGN. For a
         list block (events, listings; The Find when it can be filled
         here) the allowed item counts are the itemCount values of the
         live DESIGNS rows made for its type (board.designChoices). The
         slot panel shows "3 of 1, 2, 4 or 6"; a count with no design is
         refused at Save, per tile: "Events take 1, 2, 4 or 6 items. You
         have 3." Nothing past the largest count can be added. No count
         is typed in code; add a 3-item record and 3 is allowed.
       - THE DESIGN FOLLOWS THE COUNT. On Save, a list that lands with n
         items also writes the block's design: the one DESIGNS row of its
         type whose itemCount is n (this title's own row first, then the
         platform row), through 124 fill on blockFields.design, the same
         write Layout makes. An emptied list clears the design (124
         clear). Two rows for one count, or none, refuse the Save and say
         which.
       - A COUNT-DESIGNED KIND IS BORN WITHOUT A DESIGN, ON PURPOSE. When
         every design made for a Content Controller row's block type
         carries an item count, the row's pending note reads "design set
         by the count on Save" instead of "no design yet", and the tick
         shows no "Layout picks one" toast.
       - DONE PICKING. Each list frame (Real Estate, Events; The Find
         once fillable) shows one tick, "Done picking", for its one block.
         It reads slot.listDone. Ticking is a change like any other: gold
         until Save, with a Cancel link, written through 124 op flag on
         blockFields.listDone and read back. Adding or removing an item
         on a block marked done unticks it (gold) automatically; taking
         the list change back puts the tick back. The tick waits while
         the block has no items or is being removed. Publish reads it
         (ipp-publish v2.16): Compile stays off until every list block
         in the plan is marked done.
       - FRESHNESS ON THE SLOT PANEL. The publisher's events are offered
         only when they end on or after this plan's publish date (any
         date of a multi-date event counts); listings only when created
         or changed within LIST_FRESH_MONTHS of it. No publish date: today
         is used and the panel says so. Reuse across plans and editions is
         unlimited (ruled 13 Oct); these two rules are the only filter.
       HARDCODING
         HC-P-STC-4  LIST_FRESH_MONTHS { re: 4 }: listings offered are those
                     created or changed within four months of the publish
                     date. Candidate for a publisher setting (spec §11).
     v1.37 (13 Oct 2026, IPP Build S16 · Catalog S2: THE CONTENT
       CONTROLLER COMES FROM THE CATALOG). Pairs ipp-picker-v1.26.css
       and ipp-picker-markup-v1.14.js (both new), ipp-shell-v1.16.js
       (Editorial and Revenue under Picker). Needs Data Worker
       ix-issue-data v1.0.43 or later (/plan-board answers catalog) and
       the IX_CONFIG changes made with this file: catalog the-find says
       perIssue one; addTypes drops text-ad. Rulings BC-1, BC-2, BC-4
       (12 Oct) and Jeff's S16 answers (13 Oct): C1 to C8.
       - THE ROWS ARE THE CATALOG. One row per BOARD.catalog entry with
         side editorial and controller true, in catalog order. Nothing
         is typed in markup (v1.14 ships an empty list). The row's
         label is the title's SECTIONS name (sectionName), else the
         catalog name. Add a catalog line and the row appears.
       - TICKED MEANS THE PLAN HAS THE BLOCK (BC-2), read from the
         board (plan.blockIds) plus what is waiting: a block marked for
         removal does not count, a waiting new slot does. The include-*
         fields are no longer read or written: cc-save is gone, hydrate
         is gone, [data-ipp-cc-state] is not read. Only the Picker ever
         read them (S1 finding); the Webflow fields stay until plan 888
         proves this, then Jeff deletes them by hand.
       - EVERY TICK WAITS FOR THE ONE SAVE. Tick on: one new slot of
         the entry's kind (blockType = add, design = the catalog's born
         design, position after the kind's last block), gold, written
         by Save through 124 create as any new slot. Tick off: the
         kind's empty saved blocks are marked for removal (124 delete
         on Save) and any waiting one is dropped. A row with a change
         waiting turns gold, says what Save will do ("adds 1 slot on
         Save", "removed on Save") and has its own small Cancel. The
         same rule for every row: Articles, The Find, Real Estate,
         Events, Local Weather (C7). perIssue one never makes a second
         block; perIssue many (Articles) adds one slot per tick, more
         come from Add slot as today.
       - UNTICK WITH CONTENT REFUSES (C6): a row whose blocks hold
         anything (plan.filledIds, as the Worker counts them) shows the
         grey box and says "Remove items first."
       - GREETING STAYS (C3, reversing the 8 Oct move): its row is
         always ticked and never toggles; its card and its own Save
         stay at the bottom of the canvas. The Greeting row is the
         catalog entry whose labels name the Greeting block type
         (HC-P-S16-1), and its canvas section is the markup section
         carrying that label (data-ipp-sec-block).
       - COUNTS (C8): the number on a row is how many things its blocks
         hold now: filled article slots, events, listings, businesses.
         Blank at zero, and blank on rows with nothing to count
         (content none: Greeting, Local Weather).
       - CANVAS SECTIONS follow the rows: a row's section (markup
         [data-ipp-sec], keyed by IX_CONFIG.sections, found through the
         row's assetType) shows while the row is ticked, pending ticks
         included. A row with no section (Local Weather) shows nothing
         on the canvas; Layout shows its block.
       - THE EDITORIAL TAB COUNT: the rail's Picker › Editorial button
         shows ticked/total rows (.ipp-pk-tabn), as Layout shows its
         designs.
       - Gone: CATS, cat(), hydrate(), saveCC(), syncOneInclude(),
         oneEntryForCC(), ccKeyOfAsset(), addOneFromCatalog(),
         removeOneOf(), ccCount(), ccFromBoard(), the EditState 'cc'
         scope. IPP.picker no longer exports hydrate or CATS.
       HARDCODING
         HC-P-S16-1  GR_LABEL 'GR' names the Greeting's NL-BLOCKS block
                     type, to find its catalog row and keep it always
                     on. Same constant and class as HC-P-S12-3 (Layout)
                     and the 'GR' test in renderBoard below. Platform
                     level, unless IX_CONFIG.greetingBlock names another
                     (not yet read; added when a title needs it).
         HC-P-S16-2  Copy on the rows: "adds 1 slot/block on Save",
                     "removed on Save", "no design yet", "Remove items
                     first." Platform level.
     v1.36 (13 Oct 2026, Allocator RE Events · 4, step 1 continued: THE
       CONTENT CONTROLLER TICK ADDS THE ONE BLOCK). Pairs ipp-picker-v1.25
       .css + markup v1.13 (both unchanged). Supersedes v1.35, which took
       Add events / Add real estate away before anything else could add the
       block (Jeff, 13 Oct: "how do we add anything to the section?").
       Block Catalog ruling BC-2 (12 Oct): the tick is read from the
       blocks. Spec Allocator-RE-Events v1.13, Section 7.3.
       - A ONE-BLOCK KIND IS TICKED INTO THE PLAN. For a Content Controller
         row whose section's catalog entry says perIssue "one" and names an
         add label (today Real Estate and Events; Greeting stays always on):
           tick ON   adds the block, gold, as a new slot with the entry's
                     label and born design (BOARD.catalog[].design, the
                     same rule Add used). Save writes it through 124
                     create, as any new slot. Cancel on the tile, or
                     unticking, takes it back.
           tick OFF  when the block is empty: the saved block is marked
                     for removal (gold, "removed on Save") and any waiting
                     one is dropped. When it holds anything the tick stays
                     on and says so, as before.
         Nothing adds a second: a tick on a kind that already has its
         block changes nothing.
       - THE TICK IS READ FROM THE BLOCKS (BC-2) for one-block kinds: on
         when the plan has the block (saved and not being removed, or
         waiting), off otherwise. "Has content" means an item, a print
         item or an article in it, not merely that the block exists, so
         an empty block can be unticked.
       - The plan's include-* switch (PP_WEBHOOKS.cc, op cc-save) is still
         written on every tick and whenever a Cancel or Remove slot leaves
         a one-block kind with no block, so anything that still reads it
         agrees with the blocks. It is no longer what the tick shows.
       - Remove slot on an empty list tile is offered for one-block kinds
         (catalog perIssue "one") instead of the typed words event and re.
       - Which Content Controller row is which kind: the row's data-section
         is a key in IX_CONFIG.sections; that section's assetType finds the
         catalog entry. Nothing here names event or re.
       - No new hardcoding. CATS (the include-* slugs and section ids)
         stays as it was.
     v1.35 (13 Oct 2026, Allocator RE Events · 4, build step 1: ONE BLOCK
       EACH). Pairs ipp-picker-v1.25.css + markup v1.13 (both unchanged).
       Spec Allocator-RE-Events v1.13, Section 7.3 and build order step 1.
       Needs Data Worker ix-issue-data v1.0.43 or later (/plan-board
       answers catalog) and the IX_CONFIG changes made with this file:
       addTypes drops event and re; catalog events and real-estate say
       perIssue: one.
       - THE PICKER READS THE CATALOG (BOARD.catalog, the one list every
         page reads). A section's catalog entry is the one whose assetType
         is the section's key (article, event, re, text-ad).
       - NO SECOND BLOCK OF A perIssue: one KIND. The Add tile is not drawn,
         and addSlot refuses, when the catalog entry for that section says
         perIssue "one" and the plan already has a block of it (saved, or
         waiting as a new slot). IX_CONFIG.addTypes still decides whether
         Add is offered at all; this is the second check, so the rule holds
         even if addTypes lists the type again one day.
       - A PRINT ROW NEVER GOES INTO A LIST TILE. Assign on an orange row
         (an Events page, an RE page, a Find page) is offered, and hold()
         accepts, only when the section's catalog entry says content "one"
         (a tile that holds one asset, today the article tiles). An Events
         page or RE page row shows on the Allocations list with no Assign;
         the Events and Real Estate tiles are filled from their items. This
         retires the path that made WLN-998B's extra blocks. Saved holds on
         list tiles from before today still show as they are (reality);
         none can be made.
       - No catalog on the board: Add is unchanged (addTypes alone), and an
         orange row's Assign is refused with a sentence naming
         IX_CONFIG.catalog. Nothing falls back silently.
       - No new hardcoding. The words "one", "list" and "perIssue" are the
         catalog's own values (HC-P-BC-1, Data Worker). Nothing here names
         event or re.
     v1.34 (13 Oct 2026). Pairs ipp-picker-v1.25.css + markup v1.13
       (unchanged). Needs ta-create-from-print v1.1.2 on the T-A page for
       "Set it on the article" when the ASF is not on this page. Ruled by
       Jeff 13 Oct (mockup inbxify-picker-slot-type-mockup-v0_1, all five
       accepted): the Section is set only on the Article form, and a slot
       has no type of its own; it takes the type of the article in it.
       - THE SECTION SHOWS AS TEXT. No dropdown, no Cancel, no 124
         article-section write. The tile shows the Section's name and its
         type tag, read from the article.
       - NO SECTION: "No Section" in salmon, a dashed "No type" tag, and
         "Set it on the article", which opens that article's form: in
         place when the ASF is on this page (window.InbxASF), else on the
         T-A page (?ipp_edit=<article>&ipp_ret=<this page>), coming back
         here when the form closes. The board is read fresh either way.
       - AN EMPTY SLOT TAKES ANY ARTICLE. Assign fills the lowest open
         slot whatever type was saved on it; the Picker never refuses an
         article for its slot's type.
       - ON SAVE, A FILLED SLOT TAKES ITS ARTICLE'S TYPE (124 layout,
         read back), whenever the saved type differs. If its saved design
         is not one of that type's designs (board.designChoices), the
         design is cleared (124 clear on blockFields.design, read back),
         so Layout and Publish ask for one. An article with no Section
         leaves the slot's type and design as they are.
       - ON SAVE, AN EMPTIED ARTICLE SLOT LOSES ITS TYPE AND DESIGN, in
         the same Save (124 layout with type null, 124 clear on design).
       - No new hardcoding.

     v1.33 (Controls parity, 12 Oct 2026). Pairs ipp-picker-v1.24.css (new)
       + markup v1.13 (unchanged). Needs Data Worker ix-issue-data
       v1.0.49 and Scenario 124 v2.22 (op article-section).
       Ruled by Jeff: an article references a Section; its type ALWAYS
       comes from that Section. The ARTICLES block-type field is deleted.
       Supersedes v1.32's own-type reading and its article-type write.
       - THE ARTICLE TILE: every picture the same size (4:3), every title
         two lines tall, then a small Section dropdown and the type.
         The type is shown, never edited: the Section's FA / TS / LBP, or
         "No Section yet" in salmon. A type that clashes with the slot's
         shows in salmon ("in an FA slot").
       - THE SECTION DROPDOWN lists this title's Sections that carry a
         type (/sections, labels in layout.articleTypes). A change turns
         gold, stays while you work elsewhere, saves with Save (124
         article-section, read back), and a small Cancel on the tile puts
         it back. Locked plans show it read-only.
       - FIT: an article with no Section has no type, so it only goes in a
         slot with no type. An untyped slot still takes the article's
         Section type on Save (124 layout op).
       - The tile no longer prints the business line under the headline;
         the slot panel still names it.
       HARDCODING: HC-P-CP-2 narrows to the ARTICLES 'section' slug.
     v1.32 (Controls parity · S2 step 4, 12 Oct 2026). Pairs
       ipp-picker-v1.23.css + markup v1.13 (both unchanged). Needs Data
       Worker ix-issue-data v1.0.48 (/sections answers blockType) and
       Scenario 124 v2.21 (op article-type).
       Ruled 12 Oct (Jeff): an article's type (FA, TS, LBP) is its own,
       else its Section's; it must match its block; the Picker is where it
       is decided for certain and writes it back to the article.
       - AN ARTICLE ONLY GOES WHERE IT FITS. Every way into a slot (the
         slot panel, Show available assets, Assign) checks the article's
         type against the slot's. A TS article is shown, not offered, in
         an FA slot ("TS article · this is an FA slot"). Assign picks the
         next open slot of the article's type, or an untyped one.
       - AN UNTYPED SLOT TAKES THE ARTICLE'S TYPE. A new slot is created
         with it; a saved one is typed through 124's layout op (end-group
         and block-text sent back as they are), checked by read-back.
       - THE TYPE IS WRITTEN BACK TO THE ARTICLE when the article has none
         of its own: the slot's type, through 124's new article-type op.
         ARTICLES' option ids are read from ix-asset-list's options, never
         typed in. This is a note, not a failure: the fill still counts.
         Before 124 v2.21 is live the note says 124 refused article-type.
       - An article with no type and no Section fits any slot.
       - Where the types come from: ix-asset-list (the article's own
         block-type and its section), and the Data Worker's /sections
         (each Section's blockType), whose address is planBoard with
         /plan-board swapped for /sections, as Layout's Preview does.
       HARDCODING
         HC-P-CP-2  ARTICLES slugs 'block-type' and 'section' read from
                    ix-asset-list's fieldData. Same class as HC-P-DW1-2.
         The words "FA", "TS", "LBP" are never typed: labels come from
         ARTICLES' options, /sections and writeIds.
     v1.31 (from v1.30). Pairs ipp-picker-v1.23.css + markup v1.13 (both
       unchanged). Needs Data Worker ix-issue-data v1.0.21 and Scenario
       124 writing `design` on create (see below).
       - A LIST SLOT IS BORN WITH ITS DESIGN. Add on Events, Real Estate
         or The Find now writes the block's design along with its type,
         so Scenario 206 keeps the block instead of skipping it. The
         design comes from /plan-board (addTypes.<key>.designId): the one
         DESIGNS row that fits that block type for this title. Nothing is
         named in this file.
       - 124 create gets designId. The read-back checks `design` came back
         as sent (TOAST-TRUTH); a 124 that ignores it fails the slot with
         "did not store design".
       - Article Adds are unchanged: no type, no design. The Layout tab
         chooses FA/TS/LBP and its design.
       - When the plan data has no design for a typed section, Add still
         works and says the slot will have no design, so 206 will skip it
         until one is set.
     v1.30 (from v1.29, Create from print P1). Pairs ipp-picker-v1.23.css
       + markup v1.13 (both unchanged). Needs ta-create-from-print v1.0.0
       and ta-asf v1.11.7 on the T-A page.
       - CREATE ARTICLE IS CONNECTED (HC-P-IPP6-2 wired). On a hollow-green
         tile, Create article opens the T-A page with the print item, this
         plan and this tile in the address:
           /title-admin/<title slug>?cfp_alloc=<allocation id>
             &cfp_plan=<plan id>&cfp_slot=<tile id>&cfp_ret=<this page>
         The T-A page shows the print page beside the Intake files it
         guesses belong, the operator confirms, the Asset Form builds the
         article, and the article is linked to the print item (103B) and
         put in this tile (124). Then the operator lands back here, on the
         Picker.
       - Create waits while other changes are unsaved: it says to Save or
         Cancel them first, so nothing typed here is lost on the way.
       - BACK FROM CREATE, THE PICKER SAYS WHAT HAPPENED. The T-A page
         leaves one message in this tab's sessionStorage (ix.cfp.result);
         the Picker shows it once, after the board has been read fresh.
         The tile's green comes from that fresh read, not from the message.
       HARDCODING (provisional)
         HC-P-CFP-10 the cfp_* address names and '#ipp-view=picker' as
                     the return view. '/title-admin/' reuses HC-P-IPP2-7;
                     window.IPP_RETURN.url still overrides the page path.
     v1.29 (from v1.28). Pairs ipp-picker-v1.23.css + markup v1.13
       (unchanged).
       - GREETING BOXES FIT THEIR WORDS. Title, super-short and paragraph
         grow to show every line, so nothing hides behind a scroll or a
         clipped edge. Fitted on typing, AI fill, Undo, Cancel, load,
         and whenever the card changes width.
       - AI GENERATE SHOWS IT IS WORKING. While it writes, the button
         stays green and its stars pulse (CSS, ipp-picker-v1.23.css),
         instead of greying out like a disabled button.
     v1.28 (from v1.27, IPP Build S7 · AI Generate connected). Pairs
       ipp-picker-v1.22.css + ipp-picker-markup-v1.13.js (unchanged) and
       Data Worker v1.0.18. Needs PP_WEBHOOKS.anthropicProxy on the page.
       - AI GENERATE WRITES THE GREETING. When the gate is open, a click
         reads the saved plan: every article slot (title, plus teaser or
         short summary when the article has one) and every event slot
         (name, date, place), in issue order, and asks Claude through
         inbxify-anthropic-proxy for a title, super-short and paragraph.
       - Lengths come from the Greeting boxes (GR_FIELDS max: 30 / 140 /
         300 then; 50 / 140 / 550-600 since v1.39), not from the prompt text. An answer that does not fit, or
         is not the three fields, gets one retry; if it still does not
         fit, nothing changes and the line says so.
       - The words land in the boxes as unsaved edits (gold, Cancel), and
         Undo puts back exactly what the boxes held before. Nothing is
         written until Save. AI never saves.
       - While it writes, the button reads "Writing…" and is off.
       - Missing PP_WEBHOOKS.anthropicProxy: the click says so and
         nothing is sent. Proxy or model errors are shown in plain words;
         the boxes are untouched (TOAST-TRUTH).
       - The "not connected yet" note is retired.
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-S7-12 GR_MODEL 'claude-sonnet-4-6' (same model ta-generate
                  uses). Retires into IX_CONFIG / TA_CONFIG with the
                  other model names.
       HC-P-S7-13 The greeting prompt (platform voice rules, no invented
                  facts, no emoji). English only, same class as HC-013.
       HC-P-S7-14 Article fields read for context: teaser, short-article-
                  summary, post-summary (first present wins).
     v1.27 (from v1.26). Pairs ipp-picker-v1.21.css, markup v1.13 and
       Data Worker v1.0.18, all unchanged. One fix:
       - THE AI GENERATE LINE NAMES THE REAL WORK. An article tile holding
         a print item with no article (hollow green) used to read "Fill or
         remove 1 article slot", which sent the operator looking for an
         empty slot. It now reads "Create the article for “<print title>”,
         or take its print item out." Two or more say how many. Truly
         empty slots keep "Fill or remove…". Both can show at once. The
         rule is unchanged: a hollow-green tile still keeps AI off.
       HC-P-S7-4 (wording) grows by these lines.
     v1.26 (from v1.25, IPP Build S7 · slice 4: fill Events and Real
       Estate). Pairs ipp-picker-v1.21.css + ipp-picker-markup-v1.13.js
       (unchanged) and Data Worker ix-issue-data v1.0.18 (slots[].list).
       Shell, Scenario 124 and 103B unchanged.
       - CLICK AN EVENTS OR REAL ESTATE TILE to open its panel. Top: what
         is in the slot now. Below: the publisher's events (or listings)
         from ix-asset-list, with a search. Click one to add it, Remove to
         take it out. The tile turns gold with Cancel; nothing is sent
         until Save.
       - ORDER. Events go in date order automatically (event-start).
         Listings go in the order you add them. (Provisional, HC-P-S7-9;
         Jeff's ruling on order still open.)
       - AN ITEM ALREADY IN ANOTHER SLOT OF THIS PLAN is shown, not
         offered. Archived items are not offered. Past events and
         cancelled or postponed ones are offered but say so.
       - SAVE WRITES THE LIST THROUGH SCENARIO 127 (block level). 127
         replaces the whole design-json field, so the Picker sends the
         block's stored design-json back with only the list key changed
         (evEvents / reListings, named by the Data Worker). A block whose
         stored design-json is not valid JSON is not written: the tile
         says so. Emptying a list removes the key.
       - GREEN ONLY FROM THE READ (TOAST-TRUTH). A list counts as saved
         only when the fresh plan read shows exactly the ids sent, in
         order. If 127 cannot be reached or the read disagrees, the tile
         stays gold with "Did not save" and the reason.
       - A NEW list slot fills after its first Save (127 needs the row's
         id). The tile says so.
       - THE FIND is not fillable yet: it picks businesses and
         ix-asset-list has no business list. Its tile says so.
       - Missing PP_WEBHOOKS.designWrite: Save refuses before sending
         anything and names the missing address.
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-S7-8  LIST_SOURCE: which ix-asset-list type feeds each list
                  slot (event → event, re → realestate). Retires when the
                  Data Worker answers it with the sections.
       HC-P-S7-9  LIST_ORDER: events by date, listings by pick order.
       HC-P-S7-10 Panel and tile wording for list slots.
       HC-P-S7-11 Event fields read for the panel line (event-start,
                  event-end, dt-date-short, event-location, status,
                  schedule-status) and listing field (name).
     v1.25 (from v1.24, IPP Build S7 · Greeting last). Pairs
       ipp-picker-markup-v1.13.js + ipp-picker-v1.20.css. Shell, Data
       Worker, Scenario 124 and 103B unchanged.
       - AI GENERATE WAITS FOR A FULL ISSUE. The button is off until
         every article slot and every event slot on the plan has content.
         Two ways to get there: fill the slot, or remove it. An article
         slot counts when it holds an article (a print item waiting for
         its article does not: there is nothing for AI to read yet). An
         event slot counts when its list has events. The Greeting's own
         three boxes do not count; they are what AI writes. Changes
         waiting for Save also keep it off (AI reads the saved plan).
         The line under the button says why it is off, with numbers.
       - Locked plan: AI Generate stays off, as before.
       - AI Generate is still not connected to a model. Clicking it when
         on says so; it does not pretend (TOAST-TRUTH).
       - GREETING STAYS ON in the Content Controller: always ticked,
         never unticked. Clicking it says it is always in the issue.
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-S7-4  The gate's wording (#ipp_grGenWhy lines) and the
                  not-connected note.
       HC-P-S7-5  Which slot types gate AI Generate: article + event
                  (Jeff, 8 Oct 2026). Retires if IX_CONFIG.sections
                  gains a per-section "feeds the greeting" flag.
     v1.24 (from v1.23, IPP Build S6 · layout B and first-look fixes).
       Pairs ipp-picker-v1.19.css, ipp-picker-markup-v1.12.js and
       ipp-shell-v1.11.js / ipp-shell-v1.6.css (all new). Data Worker,
       Scenario 124 and 103B unchanged.
       - THE PANEL COLLAPSES. A collapse button on the Allocations card
         folds the right column to a 48px strip, and the plan takes the
         full width. The strip opens it again, and shows a dot for each
         kind of row still waiting on you (gray to place, orange no
         article yet, gold a change waiting for Save). The choice is
         remembered in this browser for every plan (localStorage
         ipp:alFolded). Collapsing is a view setting, not an edit: it
         works on a locked plan too.
       - REFRESH SPINS AND RE-READS THE ARTICLES. The refresh icon turns
         while the plan is read again, for at least 0.9 seconds. Refresh
         also re-reads the publisher's article list when it has been read
         before, so an article made in the Studio shows in a tile's panel
         without a page reload. (v1.23 had dropped this.)
       - A LOCKED PLAN CLOSES ALL EDITING, not just the tiles and the
         list: the Greeting boxes are read-only, AI Generate, Undo, the
         Greeting's Save and Cancel are off, and the Content Controller
         does not toggle. Greeting edits waiting when the plan reads
         locked are put back, and said, like the tile changes.
       - Card head: "Allocations from Print" on one line; the version
         badge on its own line under it (markup v1.12).
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-IPP6-4  localStorage key 'ipp:alFolded', one setting per
                    browser for every plan. By design (a viewer
                    convenience; nothing about a publisher is stored).
       HC-P-IPP6-5  SPIN_MS 900, the least time the refresh icon turns.
                    By design (UX timing).
     v1.23 (from v1.22, IPP Build S6 · the Allocations ledger). Pairs
       ipp-picker-v1.18.css and ipp-picker-markup-v1.11.js (both new),
       Data Worker ix-issue-data v1.0.16, Scenario 124 v2.14 and
       Scenario 103B v1.4.1 (both unchanged). Approved canvas boards
       "A · Ledger" and "A · Ledger — plan locked".
       - THE RAIL IS A LEDGER. Title "Allocations from print" with a
         refresh icon. Rows grouped under the plan's sections, in the
         order of IX_CONFIG.sections (Data Worker `sections`); each
         allocation sits where its `sectionKey` says. A row whose
         sectionKey is null (print ads, house ads, Other) is not on the
         rail; no exclusion list here. A section with no rows is not
         drawn. Library rows sit in the section whose asset type matches.
       - Plain 38px rows, no cards, no counts, no strike-throughs. The
         Customer shows after " · " only when the item is paid. A 9px dot
         carries the state:
           hollow gray    the article exists, not in the issue (to place)
           hollow orange  no article, not in a tile
           hollow green   in a tile, no article yet
           solid green    in the issue
         Gold dot and gold border: a change waiting for Save, with its own
         Cancel. Nothing is written until Save.
       - ONE ACTION, "Assign →", in a fixed 68px column, on gray and
         orange rows only.
           gray    puts the article into the next open article slot
                   (unchanged rule, HC-P-IPP5-1). Only on articles: an
                   event or listing placed into a list is slice 4.
           orange  puts the print item into the next open tile of its
                   section (an empty article slot, or an Events or Real
                   Estate tile with nothing in it), adding one if the plan
                   can. Save writes the ALLOCATIONS id into the tile's
                   asset-allocation-id through 124 `fill` (a new tile
                   through 124 `create`). The field name comes from the
                   board (blockFields); none is typed here.
       - A TILE CAN HOLD A PRINT ITEM WITH NO ARTICLE (hollow green). It
         shows the print title, "No article yet" and a filled "Create
         article" button. Create is shown and NOT wired: it will open the
         Studio ASF. Picking an article for that tile in its slot panel
         fills it and records the article on the print item (103B), on
         the same Save. "Empty this slot" takes the print item out
         (124 `clear` on asset-allocation-id, and on asset-article when
         the tile has one). The tile turns green only from the read.
       - NO FOCUS. No chips, and clicking a canvas section no longer
         narrows the list (IA20 withdrawn, S6 ruling 3).
       - NO "Show available assets", "Article found", "Choose" or Create
         on the rail. Available assets stay in the slot panel.
       - LOCKED PLAN. When the plan's planning-status is one of
         IX_CONFIG.lockedPlanStatuses (board plan.locked), every row and
         dot stays, Assign, Cancel and Retry are hidden, tiles lose Create,
         Add, Remove slot and their panel, a lock icon replaces the
         refresh icon, and Save refuses. Changes waiting when the plan
         reads locked are dropped, and said. The Content Controller and
         the Greeting card are not locked by this version.
       - "Extra row left" (a Library row whose delete did not land) keeps
         its Retry in the action column: it is the only way to finish it.
       - The rail is about 50px wider on the Picker (CSS v1.18).
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-IPP6-1  The four state words in the legend (to place, no article
                    yet, in a tile no article, in the issue). By design (copy).
       HC-P-IPP6-2  Copy for "Create article", "No article yet" on a tile and
                    its not-wired note. By design (copy). Retires the rail
                    Create copy in HC-P-IPP5-3.
       HC-P-IPP6-3  The rail's 68px action column and 38px row. By design
                    (UX-030 fixed sizes).
       Dot colours are platform tokens (HC-P-IA-11). HC-P-IPP2-3
       (ALLOC_FOCUS) is no longer used to place lines; it stays only for
       canLink. HC-P-IPP2-4 MISSING_WORD no longer shows.
     v1.22 (from v1.20, ruled 7 Oct: Release is withdrawn). The code is
       v1.20 exactly; v1.21's Release action is taken back out. Taking a
       plan off a print item that sits in the PubPlan's rail is done by
       unticking it on the Allocator (ta-cadence-board v0.7.13), not on
       the Picker. Emptying a slot still frees its allocation (v1.20).
       Pairs ipp-picker-v1.17.css and ipp-picker-markup-v1.10.js
       (unchanged). v1.21 must not be loaded.
     v1.20 (from v1.19, ruled 7 Oct: taking an article out of the PubPlan
       frees its allocation). Pairs ipp-picker-v1.17.css and
       ipp-picker-markup-v1.10.js (unchanged). NEEDS Data Worker v1.0.14
       (each allocation's `plans`) and Scenario 103B v1.4.1 (unchanged).
       - When a Save takes an article out of this plan (Empty this slot,
         or a slot filled with a different article), the print item it
         was allocated from has THIS plan taken off its PubPlan
         assignment through 103B `save`, in the same Save, after the 124
         write lands. Other plans on the item are kept. With none left,
         the item goes back to undecided. The Allocator then shows it
         unassigned and its Hide unlocks.
       - Not freed when the same article still sits in another slot of
         this plan (it has not left the plan).
       - Verified: 103B must echo the plan count and disposition sent.
         A free that fails is named in the message; the slot change
         itself still stands.
       - Refuses the whole Save, saying why, when a free is needed but
         the plan data has no `plans` (Worker older than v1.0.14) or the
         page has no PP_WEBHOOKS.slateWriter. Nothing is sent.
     v1.19 (from v1.18, first live look, ruled 7 Oct: print provenance
       does not travel to the PubPlan). Pairs ipp-picker-v1.17.css and
       ipp-picker-markup-v1.10.js (both unchanged).
       - A line no longer shows the print item's type word (Other, Events
         page, RE page) or its page number / print-page link. A line from
         the Asset Library still says Library.
       - The Allocator's type no longer decides anything for an article on
         the Picker: a print item typed Other that can take an article
         counts as an Article (Articles chip, Assign). Events and RE pages
         are unchanged (slice 4).
       - Messages and panels name a print item by its title, not its page.
       - HC-P-IPP2-4 (TYPE_WORD) no longer shows anywhere on the Picker.
     v1.18 (from v1.17, ruled 7 Oct: the Picker picks, it does not lay
       out). Pairs ipp-picker-v1.17.css (unchanged),
       ipp-picker-markup-v1.10.js (unchanged), Data Worker v1.0.13,
       Scenario 103B v1.4.1 and Scenario 124 v2.14 (all unchanged).
       - NO POSITIONS ON THE PICKER. Tiles show filled or empty. No Pos
         tag on a tile, a line, the Around Town line, the slot panel or a
         message. Position still lives on every NL-BLOCKS row; the Layout
         tab shows it and owns order. A new tile is tagged "New".
       - ASSIGN replaces Place, Link and Link and place. One button on a
         line puts its article into the next open article slot (lowest
         position first, then a waiting new slot). If none is open and the
         plan can add one (IX_CONFIG.addTypes), it adds one, gold and New.
         No slot clicking.
       - THE ALLOCATIONS LIST, three states:
           article exists, not in the issue: "Not in the issue yet" + Assign
           print item with no article recorded:
             same-title article found: "Article found: <name>" + Assign,
               and "Choose another"
             none found: "No article yet" + Create, and "Choose an
               existing article"
           in the issue: green, "In the issue"
         Create is shown and NOT wired. Clicking it says so and points to
         the Allocator. It opens the Studio ASF when /match lands.
       - ASSIGN ON A PRINT ITEM WITH NO ARTICLE writes two things on one
         Save: 103B records the article on the allocation, 124 fills the
         slot. One gold state, one Cancel (on the line or the tile) that
         drops both. The word "link" is gone from the page; the plumbing
         and save order are unchanged (§09: 103B first, then 124).
       - An article picked for a print item that is already in a slot
         (built and placed by hand) is recorded on Save without moving it.
       - The slot panel (click a tile) still fills or empties that one
         slot. A same-title pick there still records the article on its
         print item, quietly.
       - The publisher's articles load in the background when the plan is
         read, so the list can say "Article found" without a click.
       - Removed from the Picker: Pos tags, Place, the Place bar, Link,
         Create and link, "link waiting". The move code stays inert for the
         Layout tab (v1.14).
       - NOT IN THIS VERSION: an undo for a wrong article on a green line
         ("Not the right article"); Layout tab drag-to-reorder.
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-IPP5-1  Assign's slot rule: lowest-position open article slot,
                    then a waiting new slot, then add one. By design.
       HC-P-IPP5-2  "Article found" is an exact title match (trimmed, any
                    case) between the print item and the article name. By
                    design until /match.
       HC-P-IPP5-3  Copy for the three line states, Assign, Create and its
                    not-wired note. By design (copy).
       HC-P-IPP4-3 (LINKABLE) applies as before. HC-P-IPP4-4 retires.
     v1.17 (from v1.16, first live look). Pairs ipp-picker-v1.17.css.
       - FIX: on the Allocations list, Create and link and Link sat beside
         the title and squeezed it to two letters. A line's buttons now sit
         on their own row under the source line, right-aligned, so the
         title has the full width. Same for Place, Retry and Cancel, and for
         the available-assets lines. Nothing else changed.
     v1.16 (from v1.15, IPP Build S4 · slice 3 · LINK). Pairs
       ipp-picker-v1.16.css, ipp-picker-markup-v1.10.js (unchanged),
       Data Worker ix-issue-data v1.0.13 and Scenario 103B v1.4.1.
       Spec: IPP-Allocations-Scoping-v0_5.md §06 R7 and R9, §09.
       - LINK (R7). A salmon "no article" line on an Article or Other
         allocation has Link. It opens a panel of the publisher's articles,
         same title as the printed item first ("Same title as the printed
         item"), then this plan's own, then the newest, with search. The
         pick waits for Save: the line turns gold, shows "Article: <name>"
         and "link waiting", and keeps its own Cancel while you work
         elsewhere. A waiting link can be placed at once (Place).
       - CREATE AND LINK is shown and not wired (IA23). Clicking it says
         so and does nothing.
       - LINK AND PLACE (R9). An available article whose title matches an
         unlinked allocation says "Same title as the p.n allocation · links
         it too". Picking it in a slot picker, or placing it from the
         available list ("Link and place"), makes two pending changes, the
         link and the fill, each with its own Cancel.
       - SAVE. Links go first, through Scenario 103B `link` at
         PP_WEBHOOKS.slateWriter, then 124 create, fill, clear, delete as
         before. The field written comes from the board (linkFields, Data
         Worker v1.0.13); no slug is typed here. A link counts only when
         103B says ok, fieldOk, and the value it read back equals the id
         sent. A fill whose link failed is still sent; the toast names the
         failed link (§09). After Save the board read must show the link,
         or the page says it has not caught up.
       - Links waiting on an allocation that is gone, or that someone
         else linked meanwhile, are dropped on the next read, and said.
       - Link is offered only on Article and Other allocations: the panel
         lists articles. Events and RE pages link in slice 4.
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-IPP4-3  LINKABLE: Link is offered on allocations that focus as
                    article or other (ALLOC_FOCUS words). By design until
                    slice 4 lists events and listings.
       HC-P-IPP4-4  Copy for Link, Create and link and their notes. By
                    design (copy).
     v1.15 (from v1.14). Pairs ipp-picker-markup-v1.10.js and
       ipp-picker-v1.15.css.
       - Greeting fields take no line breaks. Enter does nothing, and a
         line break pasted in becomes a space. A line break in a text
         field sent on to Scenario 206 breaks the render (standing risk).
       - Nothing else changed.
     v1.14 (from v1.13, ruled 6 Oct: moving an article between slots is a
       Layout act, IA55). Pairs ipp-picker-v1.13.css,
       ipp-picker-markup-v1.9.js (unchanged).
       - The slot picker no longer offers an article that is saved in
         another slot. It still lists it, greyed, with "in Pos n · move it
         on the Layout tab", so the operator sees where it is.
       - setFill refuses the same move if any path asks for it, and says
         why. No move clears are ever sent from the Picker.
       - Unchanged on the Picker (ruled): fill an empty slot, Empty this
         slot, Add slot, Remove slot, Place.
       - The move code (srcSlot, movingAwayTo, the move clear in Save) is
         kept but cannot run from the Picker. The Layout tab reuses it.
     v1.13 (from v1.12, ruled 6 Oct: banners leave the Picker, IA53).
       Pairs ipp-picker-markup-v1.9.js and ipp-picker-v1.12.css (unchanged).
       - The Picker is editorial. Ads belong on the coming Revenue tab
         (IA54), where OBLIGATIONS inventory meets ad slot availability.
       - No Banner Ads section, no Splash Ad column, no "Banner Ads" row in
         the Content Controller (markup v1.9). Its include-ads switch is
         no longer on the Picker; it moves to Revenue.
       - The Allocations list leaves out ad items: allocations typed
         print-ad or house-ad, anything whose linked asset is an ad, and
         loose rows holding an ad. They stay on the Allocator.
       - Ad rows stay in the plan untouched. Positions stay on the Picker.
       - Includes v1.12 (The Find's Add tile, no doubled "No slots" line).
     v1.12 (from v1.11, first live look on WLN-998). Pairs
       ipp-picker-v1.12.css, ipp-picker-markup-v1.8.js (unchanged).
       - The Find can have an Add tile ("Add The Find") when
         IX_CONFIG.addTypes names "text-ad". No code decides it; the
         config line does. Filling its businesses is still slice 4.
       - An empty section with no Add tile no longer says "No slots in
         this plan" twice (once in its heading, once in its body). The
         heading says it; the body stays empty.
       - Nothing else changed.
     v1.11 (from v1.10, IPP Build S3 · slice 2 · WRITE). Pairs
       ipp-picker-v1.11.css, ipp-picker-markup-v1.8.js, ipp-shell-v1.8.js
       (unchanged) and Data Worker ix-issue-data v1.0.12.
       Spec: IPP-Allocations-Scoping-v0_5.md §06 R1 to R6, §09, with the
       S1 closure's corrections (124 v2.14 routes).
       - FILL A SLOT. Click an article tile. A panel opens on it: this
         plan's own articles first, then "Show available assets" (the
         publisher's other articles, with search), then "Empty this slot".
         An article already in another slot says "moves here"; picking it
         fills this slot and empties the old one on Save.
       - PLACE FROM THE LIST (R3). Plain lines (and available lines) have
         Place. Every empty article slot is outlined; click one. Esc or
         Cancel stops.
       - ONE-TAP ADD (R1, IA24). Articles, Events and Real Estate end with
         an Add tile. It adds a slot of that section's type right away,
         gold and marked New, with its own Cancel. A new article slot can
         be filled before Save. What Add makes comes from the plan board
         (IX_CONFIG.addTypes via Data Worker v1.0.12); no option id is
         typed here. Position: the first free whole number after the
         section's last slot (the Layout tab sets exact order).
       - REMOVE SLOT. Empty article, events and real estate tiles carry a
         small Remove slot link. A filled slot has none: empty it first.
       - PENDING, GOLD, CANCEL (R5, standing rules). Every change waits in
         JS (never in the DOM), so it persists while the operator moves
         around and the board redraws. Each pending tile and line has the
         gold border and its own small Cancel. The save bar says what
         Save will write and has Cancel all.
       - SAVE (R6, §09). One Save, through Scenario 124 v2.14 at
         PP_WEBHOOKS.blockWriter, in this order: create, fill, clear,
         delete. A move empties the old slot only after the new slot has
         the article. A loose row is deleted only after its fill landed.
         Every value sent is compared with what Webflow sent back; a
         missing result is a failure. What landed leaves the pending list;
         what did not stays gold with "Did not save: why", ready to retry.
       - GREEN ONLY FROM THE READ (IA18, TOAST-TRUTH). After Save the page
         reads /plan-board again. A tile turns green only when that read
         shows the article. If a confirmed fill is not on the read yet,
         the page says so instead of painting green.
       - LOOSE ROW LEFT. A loose row whose article is already in a slot
         shows "loose row left" with Retry (removes it on Save).
       - THE GREETING USES THE PLAN'S GR ROW (S2 closure §05 item 1). The
         card reads and updates the GR row the board names. It no longer
         reads the hidden NL-BLOCKS list the page never rendered, so a
         Greeting Save no longer creates a second GR row. Save waits for
         the board. Its webhook (PP_WEBHOOKS.ipp) cannot answer the page,
         so the card re-reads the plan and says "Greeting saved" only when
         the three fields read back as sent.
       - PAID ON LINES. A line shows the Customer only on a paid item
         (Data Worker v1.0.12: the rule, Article + Customer, or the hand
         override).
       - The ix-refresh bus hears 'nl-blocks:written' { planId, source,
         rows } after a Save, when ix-refresh-helper is on the page.
       - The page asks before leaving with changes waiting.
       - Unchanged: IPP.editState, the Content Controller and its per-click
         save, focus and chips, available assets, the print-page link.
         ipp-dropdown v1.0 still loads; no tile uses it.
       NOT IN THIS VERSION: banner ad filling (out of scope), Events, RE and
       The Find list fills (slice 4), Link and Link and place (slice 3,
       103B link), the "Already in WLN-121A" flag across plans (R4).
     HARDCODING (provisional ids, for the doc-maintenance chat)
       HC-P-IPP3-3  GR_CHECK_TRIES 4 × GR_CHECK_GAP_MS 2500: how long the
                    Greeting waits for its write to show on a read. By
                    design (Make's usual run time).
       HC-P-IPP3-4  ADD_LABEL copy for the Add tiles. By design (copy).
       HC-P-IPP3-5  BATCH_URL_CEILING 1800 and BATCH_CHUNK 15, the same
                    values as the Allocator's 124 calls. By design.
       HC-P-IPP3-6  New slot names "<plan name>-b<position>" and slot keys
                    "slot-<position>", Scenario 126's own pattern. By design.
       GR_NEW_POSITION '1' (existing): only when the plan has no GR row.
       HC-P-IPP2-3/4/5 and HC-P-IA-1/2/6/11 apply as before.
     v1.10 and earlier: see ipp-picker-v1.10.js.
   ============================================================ */
(function () {
  'use strict';
  if (!window.IPP) { console.error('[ipp-picker] shell not loaded'); return; }
  var IPP = window.IPP;
  var VERSION = '1.92';
  var FILE = 'ipp-picker-v1.91.js';

  /* ════════════════════════════════════════════════════════════
     IPP.editState — CANONICAL EDIT-STATE CONTROLLER
     The one place edit behavior is defined so it is IDENTICAL for
     every control type (text inputs, customer dropdowns, tiles).

     A "control" is registered with:
       register(scope, key, spec)
         scope : logical group sharing one Save/Cancel (e.g. 'greeting',
                 'cc', 'ads-banners'). Cancel reverts a whole scope.
         key   : unique id of the control within the scope.
         spec  : {
           el        : the element to flag .ipp-dirty on (input or tile),
           getValue  : () => current value (string/bool),
           setValue  : (v) => apply v to the UI (used by revert + persist),
           original  : initial value (captured now if omitted via getValue),
           onChange  : optional () => {} fired after any dirty recompute
         }

     Persistent selection: setValue is the single write path. Dropdowns
     call editState.set(scope,key,value) on pick — that stores it AND
     repaints via setValue, so the choice survives re-render / moving
     around. Dirty = getValue() !== original.

     Save reads dirtyKeys(scope) to write only changed controls.
     ════════════════════════════════════════════════════════════ */
  var EditState = (function () {
    var scopes = {};   // scope -> { key -> rec }

    function ensure(scope){ return (scopes[scope] || (scopes[scope] = {})); }
    function rec(scope, key){ var s = scopes[scope]; return s ? s[key] : null; }

    function isDirty(r){
      if (!r) return false;
      var cur = r.getValue();
      return String(cur) !== String(r.original == null ? '' : r.original);
    }

    function paint(r){
      if (!r || !r.el) return;
      var d = isDirty(r);
      r.el.classList.toggle('ipp-dirty', d);
      // compat: greeting inputs historically used .ix-picker-input--changed
      if (r.compatChanged) r.el.classList.toggle('ix-picker-input--changed', d);
      if (typeof r.onChange === 'function') r.onChange(d);
    }

    function reflectScope(scope){
      var s = scopes[scope]; if (!s) return;
      for (var k in s) if (s.hasOwnProperty(k)) paint(s[k]);
      var n = dirtyKeys(scope).length;
      if (typeof scopeHooks[scope] === 'function') scopeHooks[scope](n);
      ensureCancel(scope, n);
    }

    function dirtyKeys(scope){
      var s = scopes[scope]; var out = []; if (!s) return out;
      for (var k in s) if (s.hasOwnProperty(k) && isDirty(s[k])) out.push(k);
      return out;
    }

    function register(scope, key, spec){
      var s = ensure(scope);
      var r = {
        el: spec.el || null,
        getValue: spec.getValue,
        setValue: spec.setValue || function(){},
        original: spec.original != null ? spec.original
                  : (typeof spec.getValue === 'function' ? spec.getValue() : ''),
        onChange: spec.onChange || null,
        compatChanged: !!spec.compatChanged
      };
      s[key] = r;
      paint(r);
      return r;
    }

    // call after the UI value changed (input event, toggle, etc.)
    function touched(scope, key){ paint(rec(scope, key)); reflectScope(scope); }

    // canonical write path for selections (dropdowns): store + repaint + reflect
    function set(scope, key, value){
      var r = rec(scope, key); if (!r) return;
      if (typeof r.setValue === 'function') r.setValue(value);
      paint(r); reflectScope(scope);
    }

    // snapshot current values as the new "original" (after a successful save)
    function commit(scope){
      var s = scopes[scope]; if (!s) return;
      for (var k in s) if (s.hasOwnProperty(k)) s[k].original = s[k].getValue();
      reflectScope(scope);
    }
    function commitKey(scope, key){ var r = rec(scope, key); if (r){ r.original = r.getValue(); paint(r); reflectScope(scope); } }

    // revert every control in a scope to its captured original
    function revert(scope){
      var s = scopes[scope]; if (!s) return;
      for (var k in s) if (s.hasOwnProperty(k)){
        var r = s[k];
        if (typeof r.setValue === 'function') r.setValue(r.original == null ? '' : r.original);
      }
      reflectScope(scope);
    }

    // scope-level "is anything dirty" + per-scope reflect hook registration
    var scopeHooks = {};
    function onReflect(scope, fn){ scopeHooks[scope] = fn; }

    /* ── Canonical Cancel link ──────────────────────────────────
       One affordance, one handler, every scope. A scope opts in by
       providing a host element (data-ipp-cancel-host="<scope>") OR an
       explicit anchor element via cancelAnchor(scope, el). When the
       scope is dirty we ensure a `.ipp-cancel-link` exists in the host
       and is visible; when clean we hide it. Click → revert(scope). */
    var cancelEls = {};   // scope -> link element
    var cancelHosts = {}; // scope -> host element

    function cancelAnchor(scope, hostEl){ if (hostEl) cancelHosts[scope] = hostEl; }

    function ensureCancel(scope, dirtyCount){
      var host = cancelHosts[scope]
        || document.querySelector('[data-ipp-cancel-host="'+scope+'"]');
      if (!host) return; // scope manages its own cancel (e.g. greeting legacy btn)
      var link = cancelEls[scope];
      if (!link){
        link = document.createElement('button');
        link.type = 'button';
        link.className = 'ipp-cancel-link';
        link.textContent = 'Cancel';
        link.setAttribute('aria-label', 'Cancel ' + scope + ' edits');
        link.addEventListener('click', function(){ revert(scope); });
        host.appendChild(link);
        cancelEls[scope] = link;
      }
      link.hidden = !(dirtyCount > 0);
    }

    return {
      register: register, touched: touched, set: set,
      commit: commit, commitKey: commitKey, revert: revert,
      isDirtyScope: function(scope){ return dirtyKeys(scope).length > 0; },
      dirtyKeys: dirtyKeys, reflect: reflectScope,
      onReflect: onReflect, cancelAnchor: cancelAnchor,
      _rec: rec
    };
  })();
  IPP.editState = EditState;

  /* ──────────────────────────────────────────────────────────
     CONTENT CONTROLLER (v1.37) — rows from the catalog.
     One row per BOARD.catalog entry with side editorial and controller
     true. Ticked = the plan has a block of that kind (plan.blockIds,
     less removals, plus waiting adds). Every tick waits for Save.
     ────────────────────────────────────────────────────────── */
  var GR_LABEL = 'GR';   // HC-P-S16-1 (same constant as HC-P-S12-3)
  function ccListEl(){ var v = view(); return v && IPP.q('.ipp-cc-list', v); }
  function ccRows(){
    var c = catalogList(); if (!c) return [];
    return c.filter(function(e){ return e && e.blocks !== false && e.side === 'editorial' && e.controller === true; });
  }
  function ccEntry(key){ var r = ccRows(); for (var i=0;i<r.length;i++) if (r[i].key === key) return r[i]; return null; }
  function ccLabel(e){ return String(e.sectionName || e.name || e.key); }
  function isGreetingEntry(e){ return !!(e && Array.isArray(e.labels) && e.labels.indexOf(GR_LABEL) >= 0); }
  function grRequired(){ var g = BOARD && BOARD.greeting; return !(g && g.use === false); }   // v1.87: the title's Use Greeting; not made yet reads as on
  function grFixed(e){ return isGreetingEntry(e) && grRequired(); }
  // The canvas section a row shows: the markup section carrying one of the
  // row's block labels (data-ipp-sec-block), else the IX_CONFIG.sections
  // entry whose assetType is the row's (data-ipp-sec). null: no section.
  function ccSectionEl(e){
    var v = view(); if (!v || !e) return null;
    var labs = e.labels || [];
    for (var i=0;i<labs.length;i++) { var el = IPP.q('[data-ipp-sec-block="' + labs[i] + '"]', v); if (el) return el; }
    if (!e.assetType || e.assetType === 'other') return null;
    var l = sectionList() || [];
    for (var j=0;j<l.length;j++) if (l[j].assetType === e.assetType) return IPP.q('[data-ipp-sec="' + l[j].key + '"]', v);
    return null;
  }
  function showSectionOf(e, on){ var el = ccSectionEl(e); if (el) { if (on) el.removeAttribute('hidden'); else el.setAttribute('hidden',''); } }
  // Which saved blocks are this row's: the Worker's blockIds, else its rule.
  function ccBlocks(e){
    var ids = (e.plan && Array.isArray(e.plan.blockIds)) ? e.plan.blockIds : null;
    return slots().filter(function(s){
      if (ids) return ids.indexOf(s.id) >= 0;
      return s.blockType ? (e.labels || []).indexOf(s.blockType) >= 0 : (e.add === '' && s.assetType === e.assetType);
    });
  }
  function ccAdds(e){
    return P.adds.filter(function(a){
      if (a.cat) return a.cat === e.key;
      return a.blockType ? (e.labels || []).indexOf(a.blockType) >= 0 : (e.add === '' && a.assetType === e.assetType);
    });
  }
  function ccLiveBlocks(e){ return ccBlocks(e).filter(function(s){ return !P.removes[s.id]; }); }
  function ccLive(e){ return ccLiveBlocks(e).length + ccAdds(e).length; }
  function ccOn(e){ return ccLive(e) > 0; }   // v1.86: the Greeting too is ticked only when the plan has the block
  // Blocks holding anything, as the Worker counts them (filledIds).
  function ccFilled(e){
    var f = (e.plan && Array.isArray(e.plan.filledIds)) ? e.plan.filledIds : [];
    return ccBlocks(e).filter(function(s){ return f.indexOf(s.id) >= 0 || !isEmptySaved(s); });
  }
  // C8: how many things the row's blocks hold now. '' when none or nothing to count.
  /* v1.38 — the Done tick in a list frame's header (markup v1.15 host
     [data-ipp-sec-done]). One block per plan, so one tick per frame. */
  function doneTick(key, list){
    var host = IPP.q('[data-ipp-sec-done="' + key + '"]'); if (!host) return;
    var live = list.filter(function(s){ return s.list && !P.removes[s.id]; });
    if (live.length !== 1 || listBlocked(live[0])) { host.innerHTML = ''; host.hidden = true; return; }
    var s = live[0], on = doneNow(s), dirty = doneDirty(s), n = listIdsNow(s).length;
    var why = s.listDone === null || s.listDone === undefined ? 'The plan data has no Done field yet (Data Worker v1.0.53).' :
              !doneField() ? 'NL-BLOCKS has no list-done field, so Done cannot be saved.' :
              LOCKED ? 'This plan is locked.' : (!n ? 'Pick at least one first.' : '');
    var off = !!why;
    host.hidden = false;
    host.innerHTML = '<button type="button" class="ipp-done' + (on ? ' ipp-on' : '') + (dirty ? ' ipp-dirty' : '') + '" data-ipp-done="' + esc(s.id) + '"' +
      (off ? ' disabled title="' + esc(why) + '"' : '') + ' aria-pressed="' + (on ? 'true' : 'false') + '">' +
      '<span class="ipp-done-box" aria-hidden="true"></span><span class="ipp-done-label">Done picking</span></button>' +
      (dirty && !P.done[s.id].auto ? '<button type="button" class="ix-revert ipp-done-cancel" data-ipp-done-cancel="' + esc(s.id) + '">Cancel</button>' : '') +
      (dirty && P.done[s.id].auto ? '<span class="ipp-done-note">unticked by the list change</span>' : '') +
      (P.fails['done:' + s.id] ? '<span class="ipp-tile-fail">Did not save: ' + esc(P.fails['done:' + s.id]) + '</span>' : '');
  }
  function ccCountText(e){
    if (e.content === 'none') return '';
    var n = 0;
    ccLiveBlocks(e).forEach(function(s){
      if (e.content === 'list') n += Number(s.listCount) || 0;
      else if ((s.asset && !s.asset.missing) || s.allocation) n++;
    });
    return n > 0 ? String(n) : '';
  }
  function ccPending(e){
    if (ccAdds(e).length) return 'add';
    if (ccBlocks(e).some(function(s){ return !!P.removes[s.id]; })) return 'remove';
    return '';
  }
  function ccNote(e){
    var st = ccPending(e); if (!st) return '';
    if (st === 'add') return (e.perIssue === 'many' ? 'adds 1 slot on Save' : 'adds 1 block on Save') + ((e.add && !(e.design && e.design.id)) ? (byCount(e.add) ? ' \u00b7 design set by the count on Save' : ' \u00b7 no design yet') : '');   // HC-P-S16-2; byCount v1.38
    var n = ccBlocks(e).filter(function(s){ return !!P.removes[s.id]; }).length;
    return ccLive(e) > 0 ? plural(n, ['empty slot removed on Save','empty slots removed on Save']) : 'removed on Save';
  }
  // Tick on: one new slot of this kind. perIssue one never makes a second.
  function ccTickOn(e){
    if (e.perIssue === 'one' && ccLive(e) > 0) return;
    var d = e.design || null;
    P.seq++;
    var nk = 'new-' + P.seq;
    P.adds.push({ key:nk, cat:e.key, assetType:e.assetType, blockType:e.add || '', designId:(d && d.id) || '', position:newPosition(e.assetType) });
    if (e.add && !(d && d.id) && !byCount(e.add)) say('This ' + ccLabel(e) + ' block will have no design: the plan data names none for ' + e.add + '. Layout picks one.', 'info');   // v1.38: a count-designed kind gets its design from the count
    changed();
  }
  // Tick off: drop the waiting ones, mark the empty saved ones for removal.
  function ccTickOff(e){
    ccAdds(e).forEach(function(a){ cancelKey(a.key); });
    ccLiveBlocks(e).forEach(function(s){
      if (isEmptySaved(s)) { P.removes[s.id] = true; delete P.lists[s.id]; delete P.done[s.id]; delete P.fails[s.id]; }   // done v1.38
    });
    changed();
  }
  function ccCancel(e){
    ccAdds(e).forEach(function(a){ cancelKey(a.key); });
    ccBlocks(e).forEach(function(s){ if (P.removes[s.id]) cancelKey(s.id); });
  }
  function ccRowHtml(e){
    var on = ccOn(e), gr = isGreetingEntry(e), filled = grFixed(e) || ccFilled(e).length > 0, grMissing = grFixed(e) && !on && !ccPending(e), st = ccPending(e), label = ccLabel(e), n = ccCountText(e);
    var cls = 'ipp-cc-item' + (on ? ' ipp-on' : '') + (filled && on ? ' ipp-locked' : '') + (st ? ' ipp-cc-pending' : '');
    return '<div class="' + cls + '" data-cc-key="' + esc(e.key) + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '" tabindex="0">' +
      '<div class="ipp-cc-box"></div><div class="ipp-cc-label" title="' + esc(label) + '">' + esc(label) + '</div>' +
      '<span class="ipp-cc-count"' + (n ? '' : ' hidden') + '>' + esc(n) + '</span>' +
      (grMissing ? '<span class="ipp-cc-note">This title always has a greeting: tick to add it, then Save.</span>' : '') +
      (st ? '<span class="ipp-cc-note">' + esc(ccNote(e)) + (LOCKED ? '' : '<button type="button" class="ix-revert ipp-cc-cx" data-ipp-cc-cancel="' + esc(e.key) + '">Cancel</button>') + '</span>' : '') +
      '</div>';
  }
  function renderCC(){
    var el = ccListEl(); if (!el) return;
    var rows = ccRows();
    if (!catalogList()) { el.innerHTML = '<div class="ipp-cc-wait ipp-cc-wait--bad">The plan data has no block catalog (IX_CONFIG.catalog, Data Worker v1.0.43), so nothing can be ticked.</div>'; paintPickerTab(0, 0); return; }
    if (!rows.length) { el.innerHTML = '<div class="ipp-cc-wait">The catalog has no editorial rows.</div>'; paintPickerTab(0, 0); return; }
    el.innerHTML = rows.map(ccRowHtml).join('');
    var on = 0;
    rows.forEach(function(e){ var o = ccOn(e); if (o) on++; showSectionOf(e, o); });
    IPP.qa('.ipp-cc-item', el).forEach(function(it){ it.setAttribute('aria-disabled', LOCKED ? 'true' : 'false'); });
    paintPickerTab(on, rows.length);
  }
  // The rail's Editorial button: ticked/total, the way Layout paints its count.
  function paintPickerTab(on, total){                                        // v1.47: name only; the ticked/total count is retired (ruled noise by Jeff)
    document.querySelectorAll('.ipp-switcher button[data-view="picker"]').forEach(function(b){
      if (!b.querySelector('.ipp-pk-tabname')) b.innerHTML = '<span class="ipp-pk-tabname">' + esc(b.textContent.trim() || 'Editorial') + '</span>';
      b.classList.add('ipp-pk-tab');
    });
  }
  function wireCC(){
    var el = ccListEl(); if (!el || el.dataset.ccWired) return; el.dataset.ccWired = '1';
    var act = function(t){
      var cx = t.closest('[data-ipp-cc-cancel]');
      if (cx) { if (LOCKED || P.saving) return; var e0 = ccEntry(cx.getAttribute('data-ipp-cc-cancel')); if (e0) ccCancel(e0); return; }
      var item = t.closest('.ipp-cc-item'); if (!item) return;
      if (LOCKED) return;   // v1.24: a locked plan's Content Controller does not toggle
      var e = ccEntry(item.getAttribute('data-cc-key')); if (!e) return;
      if (grFixed(e) && ccOn(e)) { IPP.toast('The <b>Greeting</b> is always in the issue.'); return; }   // v1.86: a missing Greeting ticks on like any block
      if (P.saving) return;
      if (ccOn(e)) {
        if (ccFilled(e).length) { IPP.toast('Cannot turn off <b>' + esc(ccLabel(e)) + '</b> \u2014 it has content. Remove items first.', true); return; }   // HC-P-S16-2
        ccTickOff(e);
      } else ccTickOn(e);
    };
    el.addEventListener('click', function(ev){ act(ev.target); });
    el.addEventListener('keydown', function(ev){ if (ev.key === ' ' || ev.key === 'Enter') { var it = ev.target.closest && ev.target.closest('.ipp-cc-item'); if (it) { ev.preventDefault(); act(it); } } });
  }



  /* ════════════════════════════════════════════════════════════
     THE BOARD — tiles, the Allocations list, and (v1.11) writes
     ════════════════════════════════════════════════════════════ */

  /* HC-P-IPP2-3: the Allocator's type words, as the asset type they focus as. */
  var ALLOC_FOCUS = { 'article':'article', 'events-page':'event', 're-page':'re',
                      'print-ad':'ad', 'house-ad':'ad', 'other':'other' };
  /* HC-P-IPP2-4 */
  var MISSING_WORD = { article:'No article yet', event:'No events yet', re:'No listings yet', ad:'No ad yet', other:'No article yet' };
  var TYPE_WORD = { event:'Events page', re:'RE page', ad:'Ad', other:'Other' };
  var LIST_NOUN = { event:['event','events'], re:['listing','listings'], 'text-ad':['business','businesses'] };
  // v1.26 — slice 4. HC-P-S7-8 / HC-P-S7-9.
  var LIST_SOURCE = { event:'event', re:'realestate', 'text-ad':'ad' };   // text-ad v1.58: The Find reads ADS
  var LIST_ORDER  = { event:'date', re:'pick', 'text-ad':'pick' };
  var LIST_FRESH_MONTHS = { re: 4 };   // v1.38, HC-P-STC-4: listings offered are those changed within four months of the publish date
  var LISTS = {};   // per source type: { items, options, loading, error, truncated }
  /* HC-P-IPP3-4: what each Add tile is called (copy). */
  var ADD_LABEL = { article:'Add article', event:'Add events', re:'Add real estate', 'text-ad':'Add The Find' };
  /* HC-P-IPP2-5 */
  var AVAIL_MAX = 60;
  /* HC-P-IPP3-5: 124's write contract, as the Allocator uses it. */
  var BATCH_URL_CEILING = 1800, BATCH_CHUNK = 15;
  /* Which tile container shows which asset type's slots. */
  var TILE_BOX = { article:'ipp_artTiles', event:'ipp_evTiles', re:'ipp_reTiles', 'text-ad':'ipp_txaTiles' };

  var LOCKED = false;      // v1.23: the plan reads locked (board plan.locked)
  var BOARD = null;        // last good /plan-board answer
  var AVAIL = { open:false, items:null, titles:[], truncated:false, error:'', loading:false, q:'' };
  // v1.32 — article types: ARTICLES option labels (from ix-asset-list) and Section types (/sections)
  var TYPES = { sec:null, list:[], names:{}, secLoading:false, secError:'' };   // v1.33: Section only; names v1.34

  /* ── PENDING: everything Save will write (v1.11) ─────────────
     Lives in JS, never in the DOM, so a selection persists while the
     operator moves around and the board redraws.
       adds    [ { key:'new-1', assetType, blockType, position } ]
       fills   key -> { asset:{kind,id,name,thumb,customer}, srcLoose, srcSlot }
               key is a slot id, or an add's key
       clears  slot id -> true   (Empty this slot)
       removes slot id -> true   (Remove slot)
       fails   key -> why        (the last Save did not land it)
     Gold means waiting for Save. Green comes only from the board's
     own read after Save (IA18, TOAST-TRUTH). */
  var P = { adds:[], fills:{}, clears:{}, removes:{}, links:{}, holds:{}, lists:{}, done:{}, notes:{}, noteDels:{}, moves:{}, fails:{}, themes:{}, cks:{}, cki:{}, wait:{}, seq:0, saving:false };   // wait v1.82   // v1.34: no Section edits here; done v1.38; notes v1.50; themes v1.57
  /* v1.23: holds  slot key -> { allocId, printTitle, assetType }
     A print item with no article going into a tile on Save. */
  /* v1.16: links  allocation id -> { asset:{kind,id,name,thumb} }
     A link failure is kept in fails under 'link:<allocation id>'. */
  /* v1.50: notes     slot key -> { text }        a note typed, waiting (124 fill of blockFields.note)
            noteDels  slot id  -> true            a saved note deleted on Save (124 clear)
            moves     slot id  -> { planIds:[], names:[] }  a saved note copied to those plans and taken off here */
  var SHELF = { target:'', allocId:'', q:'', list:'' };   // list v1.59: the list block the shelf is filling   // v1.50: the tile the next shelf pick fills; allocId when it is a Match
  var SP = { key:'', avail:false, q:'', mode:'list', allocId:'' };   // the open panel: 'list' (Events, Real Estate) or 'move' (v1.50)
  var MOVE = { sel:{}, plans:null, loading:false, error:'' };   // v1.50: the Move to… panel
  /* HC-P-IPP4-3: allocations Link is offered on (the panel lists articles). */
  var LINKABLE = { article:1, other:1 };

  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function plural(n, pair){ return n + ' ' + (n === 1 ? pair[0] : pair[1]); }
  function view(){ return IPP.q('.ipp-view[data-view="picker"]'); }
  function canvasEl(){ var v = view(); return v && IPP.q('.ipp-canvas', v); }
  function byId(id){ return document.getElementById(id); }
  function hasOwn(o,k){ return Object.prototype.hasOwnProperty.call(o,k); }

  // v1.50: every message carries its own key, so messages stack on the shared rail; the same sentence twice supersedes itself.
  function msgKey(msg){ var h = 0, t = String(msg || ''); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function say(msg, kind){
    if (window.IxToast && typeof window.IxToast.show === 'function') {
      window.IxToast.show(msg, kind === 'ok' ? 'ok' : (kind === 'err' ? 'err' : (kind === 'unverified' ? 'unverified' : 'info')),
        { key:'ipp-picker:' + (kind || 'info') + ':' + msgKey(msg) });
      return;
    }
    IPP.toast(esc(msg), kind === 'err' || kind === 'unverified');
  }

  // Redraw without moving the view (standing rule).
  function keepScroll(fn){
    var c = canvasEl(), l = byId('ipp_shelfList');   // v1.50: the shelf keeps its place too
    var ct = c ? c.scrollTop : 0, lt = l ? l.scrollTop : 0;
    fn();
    if (c) c.scrollTop = ct;
    if (l) l.scrollTop = lt;
  }

  // ── board lookups ─────────────────────────────────────────
  function slots(){ return (BOARD && BOARD.slots) || []; }
  function slotById(id){ var s = slots(); for (var i=0;i<s.length;i++) if (s[i].id === id) return s[i]; return null; }
  function looseById(id){ var l = (BOARD && BOARD.loose) || []; for (var i=0;i<l.length;i++) if (l[i].id === id) return l[i]; return null; }
  function addByKey(k){ for (var i=0;i<P.adds.length;i++) if (P.adds[i].key === k) return P.adds[i]; return null; }
  function posOf(key){ var s = slotById(key); if (s) return s.position; var a = addByKey(key); return a ? a.position : '?'; }
  // v1.18: how a slot is named in messages, without its position.
  function slotName(key){
    var f = P.fills[key]; if (f) return '\u201c' + (f.asset.name || 'Untitled') + '\u201d';
    var h = P.holds[key]; if (h) return '\u201c' + (h.printTitle || 'Untitled') + '\u201d';
    var s = slotById(key); if (s && s.asset && s.asset.name) return 'The slot holding \u201c' + s.asset.name + '\u201d';
    if (s && s.list) { var st = secTitle(s.assetType); if (st) return st; }   // v1.60: a list block by its section's heading
    if (s && (s.assetType === 'event' || s.assetType === 're')) return s.assetType === 'event' ? 'An Events slot' : 'A Real Estate slot';   // v1.26
    if (P.notes[key] || (s && s.note)) return 'The note \u201c' + noteSnip(P.notes[key] ? P.notes[key].text : s.note) + '\u201d';   // v1.50
    return addByKey(key) ? 'A new article slot' : 'An article slot';
  }
  var SEC_OF = { 'text-ad':'txa', event:'events', re:'re' };   // v1.60: the markup's section keys (ipp-picker-markup v1.20)
  function secTitle(assetType){
    var k = SEC_OF[assetType], h = k && IPP.q('[data-ipp-sec="' + k + '"] h5');
    return h ? String(h.textContent || '').trim() : '';
  }
  function acceptsField(assetType){ var a = (BOARD && BOARD.accepts) || {}; return a[assetType]; }
  // Where an asset sits on the saved board: { slotId, position } or null.
  function savedSlotOf(assetId){
    var s = slots();
    for (var i=0;i<s.length;i++) if (s[i].asset && s[i].asset.id === assetId) return { slotId:s[i].id, position:s[i].position };
    return null;
  }
  /* v1.20 - the allocation to free when this article leaves the plan, or
     null. `leaving` = slot ids whose saved article is going (cleared or
     filled over) on this Save. Returns { op, name } or { error }. */
  function freeFor(assetId, leaving){
    if (!assetId || !BOARD || !BOARD.plan) return null;
    var s = slots();
    for (var i = 0; i < s.length; i++) {
      if (s[i].asset && s[i].asset.id === assetId && !leaving[s[i].id]) return null;   // still in the plan
    }
    var k2; for (k2 in P.fills) if (hasOwn(P.fills,k2) && P.fills[k2].asset.id === assetId) return null;   // being placed again
    var al = BOARD.allocations || [], a = null;
    for (var n = 0; n < al.length; n++) if (al[n].asset && al[n].asset.id === assetId) { a = al[n]; break; }
    if (!a) return null;                       // not from a print item (Library)
    if (!Array.isArray(a.plans)) return { error: 'the plan data does not list each print item\u2019s plans (Data Worker v1.0.14 needed)' };
    var planId = BOARD.plan.id, rest = a.plans.filter(function(p){ return p && p !== planId; });
    return { name: a.asset.name || a.printTitle || 'the article',
             op: { id: a.id, plans: rest, plansJson: JSON.stringify(rest), plansCount: rest.length,   // plans v1.77
                   disposition: rest.length ? 'intended' : 'undecided' } };
  }

  function pendingKeyFor(assetId){
    for (var k in P.fills) if (hasOwn(P.fills,k) && P.fills[k].asset.id === assetId) return k;
    return '';
  }
  // v1.16 — links
  function allocById(id){ var a = (BOARD && BOARD.allocations) || []; for (var i=0;i<a.length;i++) if (a[i].id === id) return a[i]; return null; }
  function linkField(){ return (BOARD && BOARD.linkFields && BOARD.linkFields.article) || ''; }
  function canLink(a){ return !!a && !a.asset && !!LINKABLE[ALLOC_FOCUS[a.type] || 'other'] && !!linkField(); }
  // The allocation an article is waiting to be linked to, or ''.
  function linkWaitFor(assetId){
    for (var k in P.links) if (hasOwn(P.links,k) && P.links[k].asset.id === assetId) return k;
    return '';
  }
  // The saved allocation on this plan that already names an article, or null.
  function allocOfAsset(assetId){
    var a = (BOARD && BOARD.allocations) || [];
    for (var i=0;i<a.length;i++) if (a[i].asset && a[i].asset.id === assetId) return a[i];
    return null;
  }
  /* v1.18: withFill marks a record made together with a slot fill
     (Assign). Cancelling either cancels both. */
  function setLink(allocId, asset, withFill, quiet){
    var a = allocById(allocId);
    if (!canLink(a)) { say('That print item cannot take an article here.', 'info'); return false; }
    var on = allocOfAsset(asset.id);
    if (on) { say('\u201c' + (asset.name || 'That article') + '\u201d is already the article for \u201c' + (on.printTitle || 'another print item') + '\u201d.', 'info'); return false; }
    var other = linkWaitFor(asset.id); if (other && other !== allocId) { delete P.links[other]; delete P.fails['link:' + other]; }
    P.links[allocId] = { asset:{ kind:'article', id:asset.id, name:asset.name || '', thumb:asset.thumb || '' }, withFill: !!withFill };
    delete P.fails['link:' + allocId];
    if (!quiet) changed();
    return true;
  }
  // v1.18: drop a record that was made together with this article's fill.
  function dropPairedLink(assetId){
    var lk = assetId ? linkWaitFor(assetId) : '';
    if (lk && P.links[lk].withFill) { delete P.links[lk]; delete P.fails['link:' + lk]; }
  }
  function cancelLinkOf(allocId){ delete P.links[allocId]; delete P.fails['link:' + allocId]; changed(); }

  // A saved slot whose article is moving to another slot, and nothing
  // else is waiting on it: the move will empty it.
  function movingAwayTo(slotId){
    if (P.fills[slotId] || P.removes[slotId] || P.clears[slotId]) return '';
    for (var k in P.fills) if (hasOwn(P.fills,k) && P.fills[k].srcSlot === slotId) return k;
    return '';
  }
  function isEmptySaved(s){ return !s.asset && !s.allocation && !(Number(s.listCount) > 0); }
  // v1.50 — notes. A slot is "noted" when it is empty and a note sits on it, saved or typed.
  function noteField(){ return (BOARD && BOARD.blockFields && BOARD.blockFields.note) || ''; }
  function savedNote(s){ return (s && s.note) ? String(s.note) : ''; }
  function noteNow(key){ var s = slotById(key); if (P.notes[key]) return P.notes[key].text; return P.noteDels[key] ? '' : savedNote(s); }
  function noteSnip(t){ t = String(t || '').trim(); return t.length > 40 ? t.slice(0, 38) + '\u2026' : t; }
  // HC-P-PK50-3: what 124 is sent. One line, single spaces, curly double quotes.
  function noteWire(t){ return String(t || '').replace(/\s+/g, ' ').trim().replace(/"([^"]*)"/g, '\u201c$1\u201d').replace(/"/g, '\u201d'); }
  function noteDirty(key){ var s = slotById(key); return !!P.notes[key] && noteWire(P.notes[key].text) !== noteWire(savedNote(s)); }
  function plansUrl(){   // HC-P-PK50-1
    var w = window.PP_WEBHOOKS || {};
    if (w.plans) return String(w.plans);
    var b = String(w.planBoard || '').split('?')[0];
    return b.indexOf('/plan-board') >= 0 ? b.replace('/plan-board', '/plans') : '';
  }

  // ── list slots (v1.26, slice 4) ──────────────────────────
  // Why this saved list slot cannot be filled here, or ''.
  function listBlocked(s){
    if (!LIST_SOURCE[s.assetType]) return 'This slot type cannot be filled here.';
    if (!s.list || !s.list.key) return 'The plan data does not say where this list is stored (Data Worker v1.0.18).';
    if (s.list.jsonOk === false) return 'This slot\u2019s design settings cannot be read, so its list cannot be written. Fix them on the Layout tab first.';
    return '';
  }
  function listSrc(assetType){ var t = LIST_SOURCE[assetType]; return t ? (LISTS[t] || (LISTS[t] = { items:null, options:{}, loading:false, error:'', truncated:false })) : null; }
  function loadList(assetType, fresh){
    var src = listSrc(assetType), t = LIST_SOURCE[assetType]; if (!src) return;
    var base = assetListBase(), ta = titleAdminId();
    if (!base) { src.error = 'The asset list address is not set on this page (PP_WEBHOOKS.assetList).'; redraw(); return; }
    if (!ta) { src.error = 'This plan has no title (TITLES-ADMIN) to list items for.'; redraw(); return; }
    src.loading = true; src.error = '';
    IPP.getJSON(base + '/list?type=' + encodeURIComponent(t) + '&title=' + encodeURIComponent(ta) + (fresh ? '&fresh=1' : ''))
      .then(function(j){
        src.loading = false; src.items = j.items || []; src.options = j.options || {}; src.truncated = !!j.truncated;
        redraw();
      }, function(e){
        src.loading = false; src.error = 'Could not read the publisher\u2019s ' + (LIST_NOUN[assetType] || ['','items'])[1] + ': ' + ((e && e.message) || e);
        redraw();
      });
  }
  function optLabel(src, field, v){ var o = (src.options || {})[field] || {}; return String(o[v] || ''); }
  // One shaped row for an event or listing.
  function listItem(assetType, it){
    var src = listSrc(assetType), f = it.fieldData || {};
    var r = { id:it.id, name:String(f.name || 'Untitled'), archived: !!it.isArchived, start:'', when:'', where:'', flag:'', past:false, stale:false,
              changed: String(it.lastUpdated || it.createdOn || ''), created: String(it.createdOn || '') };   // changed v1.38 · created v1.65
    if (assetType === 'event') {
      r.start = String(f['event-start'] || '');
      var end = String(f['event-end'] || r.start);
      r.when = eventDay(r.start) || eventDay(end);   // v1.64: from event-start; dt-date-short is not read
      if (!r.start && !String(f['event-end'] || '')) r.undated = true;   // v1.64, ruling 1A
      r.where = String(f['event-location'] || '');
      if (end && new Date(end).getTime() < freshFrom().getTime()) r.past = true;   // v1.38: against the publish date
    } else if (assetType === 're') {
      // v1.38, HC-P-STC-4: a listing is fresh when created or changed within LIST_FRESH_MONTHS of the publish date
      var mo = LIST_FRESH_MONTHS[assetType], ch = r.changed ? new Date(r.changed) : null;
      if (mo && ch && !isNaN(ch)) { var lim = freshFrom(); lim.setMonth(lim.getMonth() - mo); r.stale = ch.getTime() < lim.getTime(); }
      r.thumb = String(f['img-main'] || '');   // v1.44: the listing photo; v1.84 img-main
      if (/archiv/i.test(optLabel(src, 'status', f.status))) r.archived = true;
      var sch = optLabel(src, 'schedule-status', f['schedule-status']);
      if (sch && !/^scheduled$/i.test(sch)) r.flag = sch;
    } else if (assetType === 'text-ad') {   // v1.58: a business for The Find is an ADS item with its text-ad copy
      var tt = String(f[FIND_AD.title] || '').trim(), tl = [].concat(f[FIND_AD.titles] || []), ta = titleAdminId();
      r.name = tt || r.name;
      if (!tt) r.hide = true;                                   // not a text ad
      if (ta && tl.indexOf(ta) < 0) r.hide = true;              // another title of this publisher
      r.where = adCustomerName(it.id, f);
      if (/archiv|inactive/i.test(optLabel(src, FIND_AD.status, f[FIND_AD.status]))) r.archived = true;
    }
    return r;
  }
  /* v1.58 — The Find's businesses. HC-P-PK58-2: the ADS slugs read. */
  var FIND_AD = { title:'short-title', titles:'titles', customer:'associated-advertiser', status:'status' };
  function adCustomerName(adId, f){
    var pool = (BOARD && BOARD.adPool) || [];
    for (var i = 0; i < pool.length; i++) if (pool[i].id === adId && pool[i].customer) return String(pool[i].customer);
    var c = f[FIND_AD.customer], cid = Array.isArray(c) ? c[0] : c, cs = (BOARD && BOARD.customers) || [];
    for (var j = 0; j < cs.length; j++) if (cs[j].id === cid) return String(cs[j].name || '');
    return '';
  }
  /* v1.58 — HC-P-PK58-1: The Find's limit when none of its designs carries a count. */
  function findMax(){ var v = Number((window.IX_CONFIG || {}).findMax); return v > 0 ? Math.floor(v) : 6; }
  function countFree(s){ return !!s && s.assetType === 'text-ad' && !allowedCounts(listLabel(s)).length; }
  /* v1.38 — the day freshness is measured from: this plan's publish
     date, else today (the panel says which). Local midnight. */
  // v1.64: the publish date is a calendar date. '2026-11-22T00:00:00.000Z'
  // is Nov 22 wherever the browser is; reading it as an instant made it
  // Nov 21 in New York.
  function planDay(){
    var raw = BOARD && BOARD.plan && BOARD.plan.date ? String(BOARD.plan.date) : '';
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var d = raw ? new Date(raw) : null;
    return (d && !isNaN(d)) ? d : null;
  }
  // v1.64: an event's day as the reader sees it, from event-start (the
  // Data Worker's source). The title's zone when the board names one.
  function eventDay(iso){
    var d = iso ? new Date(iso) : null; if (!d || isNaN(d)) return '';
    var o = { month:'short', day:'numeric' }, tz = BOARD && BOARD.plan && BOARD.plan.tz;
    if (tz) o.timeZone = tz;
    try { return d.toLocaleDateString('en-US', o); } catch (e) { delete o.timeZone; return d.toLocaleDateString('en-US', o); }
  }
  function freshFrom(){
    var d = planDay() || new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function freshNote(assetType){
    var pd = planDay(), when = pd ? 'this plan\u2019s publish date (' + pd.toLocaleDateString('en-US', { month:'short', day:'numeric' }) + ')' : 'today (this plan has no publish date yet)';
    if (assetType === 'event') return 'Showing events that end on or after ' + when + '.';
    var mo = LIST_FRESH_MONTHS[assetType];
    return mo ? 'Showing listings created or changed within ' + mo + ' months of ' + when + '.' : '';
  }
  /* v1.38 — the counts a list block takes are the counts that have a
     design (DESIGNS item-count, via board.designChoices[label]). */
  function listLabel(s){ return String((s && s.blockType) || '').toUpperCase(); }
  function countDesigns(label){
    var ch = (BOARD && BOARD.designChoices && BOARD.designChoices[label]) || [];
    return ch.filter(function(d){ return d && Number.isInteger(d.itemCount) && d.itemCount > 0; });
  }
  // Every design made for this label carries a count: the design is set from the count, never picked.
  function byCount(label){
    var ch = (BOARD && BOARD.designChoices && BOARD.designChoices[String(label || '').toUpperCase()]) || [];
    return !!ch.length && countDesigns(String(label || '').toUpperCase()).length === ch.length;
  }
  function allowedCounts(label){
    var out = [];
    countDesigns(label).forEach(function(d){ if (out.indexOf(d.itemCount) < 0) out.push(d.itemCount); });
    return out.sort(function(a, b){ return a - b; });
  }
  function countWords(list){ return list.length < 2 ? String(list[0] || '') : list.slice(0, -1).join(', ') + ' or ' + list[list.length - 1]; }
  // '' when n items is a count this block's type has a design for.
  function countWhy(s, n){
    if (!n) return '';
    var label = listLabel(s), noun = LIST_NOUN[s.assetType] || ['item','items'];
    if (!label) return 'this slot has no block type, so no design can be chosen for its count';
    if (countFree(s)) return n > findMax() ? 'The Find takes up to ' + findMax() + ' businesses. You have ' + n + '.' : '';   // v1.58
    var ok = allowedCounts(label);
    if (!ok.length) return 'no live DESIGNS row for ' + label + ' carries an item count, so this list cannot take a design (needs the item-count records and Data Worker v1.0.53)';
    if (ok.indexOf(n) < 0) return noun[1].charAt(0).toUpperCase() + noun[1].slice(1) + ' take ' + countWords(ok) + ' items. You have ' + n + '.';
    return '';
  }
  function maxCount(s){ var ok = allowedCounts(listLabel(s)); return ok.length ? ok[ok.length - 1] : (countFree(s) ? findMax() : 0); }   // v1.58: The Find's limit
  // The design for n items: this title's own row first, then the platform row.
  function designForCount(s, n){
    var label = listLabel(s), rows = countDesigns(label).filter(function(d){ return d.itemCount === n; });
    var mine = rows.filter(function(d){ return d.mine; }), pool = mine.length ? mine : rows;
    if (pool.length === 1) return { id: pool[0].id, name: pool[0].name };
    if (!pool.length) return { why: 'no design is made for ' + n + ' ' + label + ' items' };
    return { why: pool.length + ' designs are made for ' + n + ' ' + label + ' items (' + pool.map(function(d){ return '\u201c' + d.name + '\u201d'; }).join(', ') + '); keep one, or give this title its own' };
  }
  /* v1.38 — Done picking, one tick per list block. */
  function doneField(){ return (BOARD && BOARD.blockFields && BOARD.blockFields.listDone) || ''; }
  function doneNow(s){ var d = P.done[s.id]; return d ? !!d.on : s.listDone === true; }
  function doneDirty(s){ return !!P.done[s.id]; }
  function toggleDone(key){
    var s = slotById(key); if (!s || LOCKED || P.saving) return;
    var want = !doneNow(s);
    if (want === (s.listDone === true)) delete P.done[key]; else P.done[key] = { on: want, auto: false };
    delete P.fails['done:' + key];
    changed();
  }
  // A list change on a block marked done unticks it; taking the change back puts it back.
  function doneFollowsList(key){
    var s = slotById(key); if (!s) return;
    var d = P.done[key];
    if (P.lists[key]) { if (s.listDone === true && !(d && !d.auto)) P.done[key] = { on: false, auto: true }; }
    else if (d && d.auto) delete P.done[key];
  }
  function listItemById(assetType, id){
    var src = listSrc(assetType); if (!src || !src.items) return null;
    for (var i = 0; i < src.items.length; i++) if (src.items[i].id === id) return listItem(assetType, src.items[i]);
    return null;
  }
  function listItemName(assetType, id){ var r = listItemById(assetType, id); return r ? r.name : (listSrc(assetType) && listSrc(assetType).items ? 'Not found' : '\u2026'); }
  function listIdsNow(s){ return P.lists[s.id] ? P.lists[s.id].ids.slice() : ((s.list && s.list.ids) || []).slice(); }
  // Events by date (HC-P-S7-9); anything without a date keeps its place at the end.
  function orderIds(assetType, ids){
    if (LIST_ORDER[assetType] !== 'date') return ids;
    var at = function(id){ var r = listItemById(assetType, id); var t = r && r.start ? new Date(r.start).getTime() : NaN; return isNaN(t) ? Infinity : t; };
    return ids.map(function(id, i){ return { id:id, i:i, t:at(id) }; })
      .sort(function(a, b){ return a.t - b.t || a.i - b.i; }).map(function(x){ return x.id; });
  }
  function sameIds(a, b){ if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  function setListIds(key, ids){
    var s = slotById(key); if (!s) return;
    var mx = maxCount(s);
    if (mx && ids.length > mx) { say((LIST_NOUN[s.assetType] || ['','Items'])[1].replace(/^./, function(c){ return c.toUpperCase(); }) + ' take up to ' + mx + ' items.', 'info'); return; }   // v1.38
    ids = orderIds(s.assetType, ids);
    var base = P.lists[key] && P.lists[key].base ? P.lists[key].base : ((s.list && s.list.ids) || []).slice();   // v1.77: what the page read when you started
    if (sameIds(ids, (s.list && s.list.ids) || []) && s.list.from !== 'reference') delete P.lists[key];
    else P.lists[key] = { ids: ids, base: base };
    delete P.fails[key];
    doneFollowsList(key);   // v1.38
    changed();
  }
  // Where else on this plan an id already sits (saved or waiting).
  function listElsewhere(key, id){
    var out = '';
    slots().forEach(function(s){
      if (out || s.id === key || !s.list) return;
      if (listIdsNow(s).indexOf(id) >= 0) out = slotName(s.id);
    });
    return out;
  }
  // The merged design-json to send: stored JSON, list key replaced.
  function listJson(s, ids, theme){
    var raw = (s.list && s.list.designJson) || '', obj = {};
    if (raw.trim()) obj = JSON.parse(raw);
    if (ids.length) obj[s.list.key] = ids; else delete obj[s.list.key];
    if (theme !== undefined) { if (theme) obj.txaKicker = theme; else delete obj.txaKicker; }   // v1.57: the Find's theme
    return JSON.stringify(obj);
  }
  // v1.57 — the Find's theme (ix-issue-data v1.0.77 slot.theme / themeFrom)
  var THEME_MAX = 80;   // HC-P-PK57-2
  function themeWire(v){ return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, THEME_MAX); }
  function isFind(s){ return !!s && s.assetType === 'text-ad' && !!s.list; }
  function savedTheme(s){ return s && s.themeFrom === 'block' ? themeWire(s.theme) : ''; }
  function themeNow(key){ var s = slotById(key); return (P.themes && hasOwn(P.themes, key)) ? P.themes[key] : savedTheme(s); }
  function themeDirty(key){ var s = slotById(key); return !!s && !!P.themes && hasOwn(P.themes, key) && themeWire(P.themes[key]) !== savedTheme(s); }
  function themePending(key){ return themeDirty(key) ? themeWire(P.themes[key]) : undefined; }
  function setTheme(key, v){
    if (!P.themes) P.themes = {};
    var s = slotById(key); if (!s) return;
    if (themeWire(v) === savedTheme(s)) delete P.themes[key]; else P.themes[key] = String(v == null ? '' : v).slice(0, THEME_MAX);
    delete P.fails['theme:' + key];
  }
  function themeRow(s){
    if (!isFind(s)) return '';
    var key = s.id, dirty = themeDirty(key), plan = s.themeFrom === 'plan' ? themeWire(s.theme) : '';
    var dis = (LOCKED || P.saving) ? ' disabled' : '';
    return '<div class="ipp-find-theme' + (dirty ? ' ipp-dirty' : '') + '" data-ipp-theme-row="' + esc(key) + '">' +
      '<label class="ipp-find-theme-lbl" for="ipp_theme_' + esc(key) + '">This issue\u2019s theme</label>' +   // HC-P-PK57-1
      '<input type="text" class="ipp-find-theme-in" id="ipp_theme_' + esc(key) + '" data-ipp-theme="' + esc(key) + '" maxlength="' + THEME_MAX + '" value="' + esc(themeNow(key)) + '"' +
        ' placeholder="' + esc(plan || 'For example: Holiday lineup in Wyckoff') + '"' + dis + '>' +   // HC-P-PK57-1
      '<span class="ipp-find-theme-acts">' + (dirty ? '<span class="ipp-al-word--gold">Changes on Save</span><button type="button" class="ix-revert" data-ipp-theme-cancel="' + esc(key) + '">Cancel</button>' : '') + '</span>' +
      (P.fails['theme:' + key] ? '<span class="ipp-find-theme-bad">Did not save: ' + esc(P.fails['theme:' + key]) + '</span>' : '') +
      '</div>';
  }
  /* v1.23 — the tile field that holds a print item (Data Worker v1.0.16). */
  function allocField(){ return (BOARD && BOARD.blockFields && BOARD.blockFields.allocation) || ''; }
  // v1.34 — the design field, and whether a design is one of a type's designs
  var DESIGN_CLEARS = [];
  function designField(){ return (BOARD && BOARD.blockFields && BOARD.blockFields.design) || ''; }
  function designFits(designId, label){
    var ch = (BOARD && BOARD.designChoices && BOARD.designChoices[label]) || [];
    for (var i = 0; i < ch.length; i++) if (ch[i].id === designId) return true;
    return false;
  }
  function holdKeyFor(allocId){
    for (var k in P.holds) if (hasOwn(P.holds,k) && P.holds[k].allocId === allocId) return k;
    return '';
  }
  function sectionList(){ return (BOARD && Array.isArray(BOARD.sections)) ? BOARD.sections : null; }
  function sectionByKey(k){ var l = sectionList() || []; for (var i=0;i<l.length;i++) if (l[i].key === k) return l[i]; return null; }
  function sectionKeyOfAsset(kind){
    var l = sectionList() || [];
    for (var i=0;i<l.length;i++) if (l[i].assetType && l[i].assetType === kind) return l[i].key;
    return '';
  }
  /* v1.35 — the block catalog (IX_CONFIG.catalog via /plan-board, Data
     Worker v1.0.43). A section's entry is the one whose assetType is the
     section's key. null when the board has no catalog. */
  function catalogList(){ return (BOARD && Array.isArray(BOARD.catalog)) ? BOARD.catalog : null; }
  function catEntryFor(assetType){
    var c = catalogList(); if (!c) return null;
    for (var i=0;i<c.length;i++) if (c[i] && c[i].blocks !== false && c[i].assetType === assetType) return c[i];
    return null;
  }
  // v1.35 — a tile that holds one asset (catalog content "one"); only these take a print row.
  function holdsOne(assetType){ var e = catEntryFor(assetType); return !!(e && e.content === 'one'); }
  // v1.35 — true when this kind is perIssue "one" and the plan already has one (saved or waiting).
  function oneAlready(assetType){
    var e = catEntryFor(assetType); if (!e || e.perIssue !== 'one') return false;
    var have = slots().some(function(s){ return s.assetType === assetType && !P.removes[s.id]; });
    if (!have) have = P.adds.some(function(a){ return a.assetType === assetType; });
    return have;
  }
  /* v1.36 — a "one kind" is a catalog entry with perIssue "one", blocks,
     and an add label (Remove slot is offered on its empty tile). */
  function oneKind(assetType){ var e = catEntryFor(assetType); return (e && e.perIssue === 'one' && e.add) ? e : null; }
  function fillable(s){ return s.assetType === 'article' && acceptsField('article') && acceptsField('article') !== 'list'; }

  // ── v1.32: article type against slot type ─────────────────
  function sectionsUrl(){
    var u = String((window.PP_WEBHOOKS || {}).planBoard || '');
    return /\/plan-board(\?|$)/.test(u) ? u.replace(/\/plan-board(\?.*)?$/, '/sections') : '';
  }
  function loadSectionTypes(){
    if (TYPES.sec || TYPES.secLoading) return;
    var u = sectionsUrl(), ta = titleAdminId();
    if (!u || !ta) { TYPES.secError = 'the Sections address is not known'; return; }
    TYPES.secLoading = true;
    IPP.getJSON(u + '?taId=' + encodeURIComponent(ta)).then(function(j){
      var m = {}, list = [], nm = {}; ((j && j.items) || []).forEach(function(it){
        m[it.id] = String(it.blockType || '').toUpperCase();
        nm[it.id] = String(it.name || '');                                                    // v1.34
        if (m[it.id]) list.push({ id: it.id, name: String(it.name || ''), type: m[it.id] });   // v1.33: typed Sections only
      });
      TYPES.sec = m; TYPES.list = list; TYPES.names = nm; TYPES.secLoading = false; TYPES.secError = ''; redraw();
    }, function(e){ TYPES.secLoading = false; TYPES.secError = (e && e.message) || 'the Sections read failed'; });
  }
  function upLabel(v){ return String(v || '').trim().split(/\s+/)[0].toUpperCase(); }
  function availItem(id){ var l = AVAIL.items || []; for (var i=0;i<l.length;i++) if (l[i].id === id) return l[i]; return null; }
  // { own, sec, type }: own is the article's block-type, sec its Section's; type = own || sec
  // v1.33: the article's Section id (a waiting change first), and the type it carries
  function savedSecOf(id){
    var it = availItem(id);
    if (it) { var sid = (it.fieldData || {}).section; sid = Array.isArray(sid) ? sid[0] : sid; return sid || ''; }
    var out = ''; slots().forEach(function(s){ if (s.asset && s.asset.id === id && s.section && s.section.from === 'article') out = s.section.id; });
    return out;
  }
  function secOf(id){ return savedSecOf(id); }   // v1.34: the article's saved Section only
  function artTypeOf(id){
    var sid = secOf(id), sec = '';
    if (sid && TYPES.sec) sec = TYPES.sec[sid] || '';
    else slots().forEach(function(s){ if (s.asset && s.asset.id === id) sec = upLabel(s.asset.sectionType); });
    return { sec: sec, type: sec, sectionId: sid };
  }
  function slotTypeOf(key){
    var a = addByKey(key); if (a) return upLabel(a.blockType);
    var s = slotById(key); return s ? upLabel(s.blockType) : '';
  }
  function aOrAn(l){ return (/^[AEFHILMNORSX]/.test(l) ? 'an ' : 'a ') + l; }
  // '' when it fits, else the reason
  function misfit(assetId, key){
    return '';   // v1.34: a slot takes the type of the article in it, so no article misfits
    var at = artTypeOf(assetId).type, st = slotTypeOf(key);
    if (!at && st) return 'no Section yet \u00b7 this is ' + aOrAn(st) + ' slot';   // v1.33
    return (at && st && at !== st) ? aOrAn(at) + ' article \u00b7 this is ' + aOrAn(st) + ' slot' : '';
  }

  // ── pending actions ───────────────────────────────────────
  function changed(){ delete P.fails.__save; redraw(); }

  // ── v1.69 · Clone confirm: the copied items this tab answers ──────────
  var TOK_PREFIX = { event:'ev', re:'re' };   // HC-P-PK69-1 (ix-issue-data v1.0.132 tokens); v1.71: txa is answered on Revenue
  var CF_KEEP_W = 'Keeps on Save', CF_DEL_W = 'Deletes on Save';   // HC-P-PK69-2
  var TOKR = { labels:[], kept:0 };
  function toks(s){ return (s && Array.isArray(s.pending)) ? s.pending : []; }
  function hasTok(s, t){ return !!t && toks(s).indexOf(t) >= 0; }
  function itemTok(s, id){ var p = s && TOK_PREFIX[s.assetType]; return p ? p + ':' + id : ''; }
  function artAnswered(k){ return !!(P.cks[k] || P.clears[k] || P.fills[k] || P.holds[k] || P.removes[k]); }
  function artPink(s){ return !!s && s.assetType === 'article' && hasTok(s, 'article') && !!s.asset && !s.asset.missing && !artAnswered(s.id); }
  function artKept(s){ return !!s && P.cks[s.id] === 'keep' && !P.clears[s.id] && !P.fills[s.id] && !P.holds[s.id] && !P.removes[s.id] && hasTok(s, 'article') && !!s.asset; }
  function itemKept(k, id){ return !!(P.cki[k] && P.cki[k][id]); }
  function itemPink(s, id){ return hasTok(s, itemTok(s, id)) && listIdsNow(s).indexOf(id) >= 0 && !itemKept(s.id, id); }
  function pinkList(){
    var out = [];
    slots().forEach(function(s){
      if (P.removes[s.id]) return;
      if (artPink(s)) out.push({ key:s.id });
      if (TOK_PREFIX[s.assetType] && s.list) ((s.list && s.list.ids) || []).forEach(function(id){ if (itemPink(s, id)) out.push({ key:s.id, id:id }); });
    });
    return out;
  }
  function keepCount(){
    var n = 0;
    slots().forEach(function(s){
      if (P.removes[s.id]) return;
      if (artKept(s)) n++;
      var ck = P.cki[s.id]; if (!ck) return;
      var now = listIdsNow(s);
      Object.keys(ck).forEach(function(id){ if (now.indexOf(id) >= 0 && hasTok(s, itemTok(s, id))) n++; });
    });
    return n;
  }
  function keepAll(){
    if (LOCKED || P.saving) return;
    pinkList().forEach(function(x){
      if (x.id) { (P.cki[x.key] = P.cki[x.key] || {})[x.id] = true; }
      else P.cks[x.key] = 'keep';
      delete P.fails[x.key];
    });
    changed();
  }
  function keepItem(k, id){
    var s = slotById(k); if (!s) return;
    var cur = listIdsNow(s);
    (P.cki[k] = P.cki[k] || {})[id] = true;
    if (cur.indexOf(id) < 0) { var at = ((s.list && s.list.ids) || []).indexOf(id); cur.splice(Math.min(at < 0 ? cur.length : at, cur.length), 0, id); setListIds(k, cur); return; }
    changed();
  }
  function unkeepItem(k, id){ if (P.cki[k]) { delete P.cki[k][id]; if (!Object.keys(P.cki[k]).length) delete P.cki[k]; } }
  // The rows answered in this Save, against the plan as read: what each still owes other tabs.
  function tokPlan(){
    var out = [];
    slots().forEach(function(s){
      if (P.removes[s.id] || !toks(s).length) return;
      var gone = {}, keeps = 0;
      if (hasTok(s, 'article') && (P.cks[s.id] === 'keep' || P.clears[s.id] || P.fills[s.id] || P.holds[s.id])) {
        gone.article = 1; if (artKept(s)) keeps++;
      }
      var pre = TOK_PREFIX[s.assetType];
      if (pre && s.list && (P.lists[s.id] || P.cki[s.id])) {
        var now = listIdsNow(s);
        toks(s).forEach(function(t){
          if (t.indexOf(pre + ':') !== 0) return;
          var id = t.slice(pre.length + 1);
          if (now.indexOf(id) < 0) gone[t] = 1;
          else if (itemKept(s.id, id)) { gone[t] = 1; keeps++; }
        });
      }
      if (!Object.keys(gone).length) return;
      out.push({ key:'tok:' + s.id, slotKey:s.id, keeps:keeps, rest: toks(s).filter(function(t){ return !gone[t]; }) });
    });
    return out;
  }
  function approvalField(){ return (BOARD && BOARD.adFields && BOARD.adFields.approval) || ''; }
  function confirmBtns(keepAttr, delAttr, key, id){
    var extra = id ? ' data-ipp-item-slot="' + esc(key) + '"' : '';
    return (keepAttr ? '<button type="button" class="ix-revert ix-confirm-keep" ' + keepAttr + '="' + esc(id || key) + '"' + extra + '>Keep</button>' : '') +
      (delAttr ? '<button type="button" class="ix-revert ix-confirm-del" ' + delAttr + '="' + esc(id || key) + '"' + extra + '>Delete</button>' : '');
  }

  function setFill(key, asset, src){
    src = src || {};
    var s = slotById(key);
    // the slot already holds this article: nothing to write
    if (s && s.asset && s.asset.id === asset.id && !!s.archive === !!src.archive) { delete P.fills[key]; delete P.clears[key]; delete P.fails[key]; changed(); return; }
    // one article, one slot: drop any other waiting fill of it
    var other = pendingKeyFor(asset.id); if (other && other !== key) { delete P.fills[other]; delete P.fails[other]; }
    var saved = savedSlotOf(asset.id);
    // v1.14 (IA55): moving a saved article between slots is a Layout act.
    if (saved && saved.slotId !== key) {
      say('\u201c' + (asset.name || 'That article') + '\u201d is already in this issue. ' +
          'Moving it between slots is done on the Layout tab.', 'info');
      return;
    }
    if (src.archive) {                                                     // v1.88: FA and TS only (R9)
      var at9 = artTypeOf(asset.id).type || upLabel(s ? s.blockType : (addByKey(key) || {}).blockType);
      if (at9 && ARCH_TYPES.indexOf(at9) < 0) { say('\u201c' + (asset.name || 'That article') + '\u201d is ' + aOrAn(at9) + ' story. ' + ARCH_W.typeOnly, 'info'); return; }
    }
    var why = misfit(asset.id, key);                                       // v1.32
    if (why) { say('\u201c' + (asset.name || 'That article') + '\u201d has ' + why.replace(' \u00b7 this is ', ', and this is ').replace(/^an? (\w+) article/, 'type $1') + '. ' +
      (artTypeOf(asset.id).type ? 'Put it in a slot of its own type.' : 'Give it a Section first.'), 'info'); return; }
    var addRow = addByKey(key), at0 = artTypeOf(asset.id).type;
    if (addRow && !addRow.blockType && at0) addRow.blockType = at0;           // v1.32: a new slot is born with the article's type
    delete P.holds[key];   // v1.23: an article picked for a tile replaces a print item waiting there
    delete P.notes[key]; delete P.noteDels[key]; delete P.moves[key];   // v1.50: an article in the slot ends its note (RT-7a, cleared on Save)
    P.fills[key] = {
      asset: { kind:asset.kind || 'article', id:asset.id, name:asset.name || '', thumb:asset.thumb || '', customer:asset.customer || '' },
      srcLoose: src.srcLoose || '',
      srcSlot: (saved && saved.slotId !== key) ? saved.slotId : '',
      archive: !!src.archive                                               // v1.88
    };
    delete P.clears[key]; delete P.removes[key]; delete P.fails[key];
    changed();
  }
  function setClear(key){
    if (P.fills[key]) dropPairedLink(P.fills[key].asset.id);   // v1.18
    if (addByKey(key)) { delete P.fills[key]; delete P.holds[key]; changed(); return; }
    var s = slotById(key);
    delete P.fills[key]; delete P.holds[key]; delete P.fails[key];
    if (s && (s.asset || s.allocation)) P.clears[key] = true;   // v1.23: a held print item empties too
    changed();
  }
  function toggleRemove(id){
    if (P.removes[id]) delete P.removes[id]; else { P.removes[id] = true; delete P.lists[id]; delete P.done[id]; delete P.notes[id]; delete P.noteDels[id]; delete P.moves[id]; }   // done v1.38; notes v1.50
    delete P.fails[id];
    if (SHELF.target === id) clearTarget(false);
    changed();
  }
  // ── v1.50 · notes ─────────────────────────────────────────
  function setNote(key, text){
    if (LOCKED) return;
    if (!noteField()) { say('This plan cannot hold a note: the plan data does not name the note field (blockFields.note, Data Worker v1.0.75). Nothing was changed.', 'err'); return; }
    var s = slotById(key);
    delete P.noteDels[key]; delete P.moves[key]; delete P.fails[key];
    if (noteWire(text) === noteWire(savedNote(s))) delete P.notes[key];   // back to what is saved: nothing to write
    else P.notes[key] = { text: String(text || '') };
  }
  function delNote(key){
    var s = slotById(key);
    delete P.notes[key]; delete P.moves[key]; delete P.fails[key];
    if (s && savedNote(s)) P.noteDels[key] = true;
    if (SHELF.target === key) clearTarget(false);
    changed();
  }
  function setMove(key, planIds, names){
    var s = slotById(key);
    if (!s || !savedNote(s)) { say('Save the note first; Move to\u2026 works on a saved note.', 'info'); return; }
    delete P.notes[key]; delete P.noteDels[key]; delete P.fails[key];
    P.moves[key] = { planIds: planIds.slice(), names: names.slice() };
    changed();
  }
  function addSlot(section){
    var at = BOARD && BOARD.addTypes && BOARD.addTypes[section];
    if (!at) { say('This plan cannot add a slot here: the plan data names no Add type for it (IX_CONFIG.addTypes).', 'err'); return; }
    if (oneAlready(section)) { say('A plan has one ' + ((catEntryFor(section) || {}).name || section) + ' block. This plan already has it (IX_CONFIG.catalog, perIssue one).', 'info'); return; }   // v1.35
    P.seq++;
    var nk = 'new-' + P.seq;
    P.adds.push({ key:nk, assetType:at.assetType, blockType:at.blockType, designId:at.designId || '', position:newPosition(section) });   // v1.31
    if (at.blockType && !at.designId) say('This slot will have no design: the plan data names none for ' + at.blockType + '. The newsletter will leave it out until one is set.', 'info');   // v1.31
    changed();
    return nk;
  }

  /* Assign, hold and nextOpenSlot (v1.18, v1.23) left with the rail in
     v1.50: the Allocator places print items into tiles; the Picker fills
     a slot the operator clicked. */
  // Cancel one thing. A key is a slot id or an add's key.
  function cancelKey(key){
    var i;
    if (P.fills[key]) dropPairedLink(P.fills[key].asset.id);   // v1.18: one Cancel, both writes
    for (i = 0; i < P.adds.length; i++) if (P.adds[i].key === key) { P.adds.splice(i,1); delete P.fills[key]; delete P.holds[key]; delete P.fails[key]; changed(); return; }
    var away = movingAwayTo(key);
    if (away) { delete P.fills[away]; delete P.fails[away]; changed(); return; }
    delete P.fills[key]; delete P.holds[key]; delete P.clears[key]; delete P.removes[key]; delete P.lists[key]; delete P.done[key]; delete P.notes[key]; delete P.noteDels[key]; delete P.moves[key]; delete P.fails[key]; delete P.fails['done:' + key]; if (P.themes) delete P.themes[key]; delete P.cks[key]; delete P.cki[key];   // done v1.38; notes v1.50; themes v1.57; cks/cki v1.69
    if (SHELF.target === key) clearTarget(false);
    changed();
  }
  function cancelAll(){
    P.adds = []; P.fills = {}; P.clears = {}; P.removes = {}; P.links = {}; P.holds = {}; P.lists = {}; P.done = {}; P.notes = {}; P.noteDels = {}; P.moves = {}; P.fails = {}; P.themes = {}; P.cks = {}; P.cki = {}; P.wait = {};   // done v1.38; notes v1.50; themes v1.57; cks/cki v1.69; wait v1.82
    clearTarget(false); closeSlotPicker();
    redraw();
  }
  function pendingCounts(){
    var c = { added:P.adds.length, removed:0, filled:0, emptied:0, loose:0, linked:0, held:0, listed:Object.keys(P.lists).length, records:Object.keys(P.links).length };
    for (var hk in P.holds) if (hasOwn(P.holds,hk) && !addByKey(hk)) c.held++;   // v1.23
    // v1.18: a record waiting with its fill is part of that fill, not a change of its own
    for (var lk in P.links) if (hasOwn(P.links,lk) && !(P.links[lk].withFill && pendingKeyFor(P.links[lk].asset.id))) c.linked++;
    c.wplaced = 0; c.woff = 0;   // v1.82: the waiting card's rows, for the save bar's words
    for (var k in P.fills) if (hasOwn(P.fills,k)) {
      if (P.fills[k].srcLoose) { c.loose++; c.wplaced++; }                 // v1.82: a waiting row placed is one change, not also a fill
      else if (!addByKey(k)) c.filled++;
      if (P.fills[k].srcSlot && !P.fills[P.fills[k].srcSlot] && !P.removes[P.fills[k].srcSlot] && !P.clears[P.fills[k].srcSlot]) c.emptied++;
    }
    for (k in P.clears) if (hasOwn(P.clears,k)) c.emptied++;
    for (k in P.removes) if (hasOwn(P.removes,k)) { if (looseById(k)) { c.loose++; if ((P.wait[k] || {}).mode === 'off') c.woff++; else c.wplaced++; } else c.removed++; }
    c.done = Object.keys(P.done).length;   // v1.38
    c.noted = 0; for (k in P.notes) if (hasOwn(P.notes,k) && noteDirty(k)) c.noted++;   // v1.50
    c.noteDel = Object.keys(P.noteDels).length;
    c.moved = Object.keys(P.moves).length;
    c.themed = 0; for (k in (P.themes || {})) if (hasOwn(P.themes,k) && themeDirty(k)) c.themed++;   // v1.57
    c.kept = keepCount();   // v1.69: a Keep on a copied item is a change
    c.total = c.added + c.removed + c.filled + c.emptied + c.loose + c.linked + c.held + c.listed + c.done + c.noted + c.noteDel + c.moved + c.themed + c.kept;
    return c;
  }
  function anyPending(){ return pendingCounts().total > 0; }

  // First free whole position after the section's last slot (the Layout
  // tab sets the exact order). Never one a row or a waiting Add holds.
  function newPosition(section){
    var used = {}, last = 0, maxAll = 0;
    slots().forEach(function(s){ used[s.position] = 1; if (s.position > maxAll) maxAll = s.position; if (s.assetType === section && s.position > last) last = s.position; });
    ((BOARD && BOARD.loose) || []).forEach(function(l){ used[l.position] = 1; });
    P.adds.forEach(function(a){ used[a.position] = 1; if (a.assetType === section && a.position > last) last = a.position; });
    var p = Math.floor(last || maxAll) + 1;
    while (used[p]) p++;
    return p;
  }

  // ── v1.82 · From the Asset Library, waiting to be placed ──
  /* HC-P-PK82-1: the card words and the kind labels. */
  var WAIT_KIND = { article:'Article', event:'Event', re:'Listing' };
  var WAIT_W = { title:'From the Asset Library, waiting to be placed',
                 sub:'Assigned to this issue on the Asset Library, but in no tile yet. Place each one, or take it off this issue. Compile waits until none are left.',
                 gone:'This record is gone. Take it off this issue.' };
  function waitName(l){ return (l && l.asset && l.asset.missing) ? 'A record that is gone' : '\u201c' + ((l && l.asset && l.asset.name) || 'Untitled') + '\u201d'; }
  function waitRows(){
    return ((BOARD && BOARD.loose) || []).filter(function(l){ return l && l.asset && WAIT_KIND[l.asset.kind]; })
      .sort(function(a, b){ return Number(a.position) - Number(b.position); });
  }
  function waitFillKey(lid){ for (var k in P.fills) if (hasOwn(P.fills,k) && P.fills[k].srcLoose === lid) return k; return ''; }
  // What is waiting for Save on this row: { mode:'article'|'dup'|'list'|'off', key } or null.
  function waitState(lid){
    var fk = waitFillKey(lid); if (fk) return { mode:'article', key:fk };
    if (P.removes[lid]) return P.wait[lid] || { mode:'off' };
    return null;
  }
  // The open article slot the Picker would arm (saved slots and new ones, lowest position first).
  function waitArticleTarget(){
    var keys = slots().filter(function(x){ return x.assetType === 'article'; }).map(function(x){ return { k:x.id, p:Number(x.position) }; })
      .concat(P.adds.filter(function(a){ return a.assetType === 'article'; }).map(function(a){ return { k:a.key, p:Number(a.position) }; }))
      .sort(function(x, y){ return x.p - y.p; });
    for (var i = 0; i < keys.length; i++) if (openArticleSlot(keys[i].k)) return keys[i].k;
    return '';
  }
  function waitListBlock(kind){
    return slots().filter(function(x){ return x.assetType === kind && !!x.list && !P.removes[x.id] && !x.allocation && !listBlocked(x); })
      .sort(function(a, b){ return Number(a.position) - Number(b.position); })[0] || null;
  }
  function placeWaiting(lid){
    var l = looseById(lid); if (!l || !l.asset || LOCKED || P.saving) return;
    var a = l.asset, nm = waitName(l);
    if (a.missing) { say(WAIT_W.gone, 'info'); return; }
    delete P.fails[lid];
    if (a.kind === 'article') {
      var saved = savedSlotOf(a.id);
      if (saved) { P.removes[lid] = true; P.wait[lid] = { mode:'dup', key:saved.slotId }; changed(); return; }
      var pk = pendingKeyFor(a.id);
      if (pk) { P.fills[pk].srcLoose = lid; P.wait[lid] = { mode:'article', key:pk, adopted:true }; changed(); return; }
      var key = waitArticleTarget(), made = '';
      if (!key) { made = addSlot('article') || ''; if (!made) return; key = made; }
      setFill(key, { kind:'article', id:a.id, name:a.name || '', thumb:a.thumb || '', customer:a.customer || '' }, { srcLoose: lid });
      if (!(P.fills[key] && P.fills[key].srcLoose === lid)) { if (made) cancelKey(made); return; }   // setFill said why
      P.wait[lid] = { mode:'article', key:key, made:made };
      changed();
      return;
    }
    var s = waitListBlock(a.kind), title = secTitle(a.kind) || WAIT_KIND[a.kind];
    if (!s) { say('This plan has no ' + title + ' block to place ' + nm + ' in. Tick ' + title + ' in the Content Controller and Save, then Place it.', 'info'); return; }
    var ids = listIdsNow(s);
    if (ids.indexOf(a.id) >= 0) { P.removes[lid] = true; P.wait[lid] = { mode:'dup', key:s.id }; changed(); return; }
    var mx = maxCount(s);
    if (mx && ids.length >= mx) { say(title + ' takes up to ' + mx + ' items and is full. Remove one from it, then Place ' + nm + '.', 'info'); return; }
    var src = listSrc(a.kind); if (src && !src.items && !src.loading) loadList(a.kind);
    setListIds(s.id, ids.concat([a.id]));
    if (listIdsNow(s).indexOf(a.id) < 0) return;                            // setListIds said why
    P.removes[lid] = true; P.wait[lid] = { mode:'list', key:s.id, id:a.id };
    changed();
  }
  function takeOffWaiting(lid){
    if (!looseById(lid) || LOCKED || P.saving) return;
    P.removes[lid] = true; P.wait[lid] = { mode:'off' }; delete P.fails[lid];
    changed();
  }
  function cancelWaiting(lid){
    var fk = waitFillKey(lid), w = P.wait[lid] || {};
    if (fk) {
      if (w.adopted) P.fills[fk].srcLoose = '';                              // the pick was yours before Place: it stays
      else if (addByKey(fk) && w.made !== fk) { delete P.fills[fk]; delete P.fails[fk]; }   // your new slot stays, empty
      else cancelKey(fk);                                                    // the fill, and the slot Place added
    } else if (w.mode === 'list') {
      var s = slotById(w.key); if (s) setListIds(s.id, listIdsNow(s).filter(function(x){ return x !== w.id; }));
    }
    delete P.removes[lid]; delete P.wait[lid]; delete P.fails[lid];
    changed();
  }
  function waitLine(l){
    var a = l.asset;
    if (a.missing) return 'Take it off this issue';
    if (a.kind === 'event') { var ev = listItemById('event', a.id); return ev ? [ev.when, ev.where].filter(Boolean).join(' \u00b7 ') : ''; }
    return a.customer || '';
  }
  function waitStateWords(lid, w){
    if (!w) return '';
    var tile = function(k){ var n = waitTileNo(k); return n ? 'article tile ' + n : 'its article tile'; };
    if (w.mode === 'article') return 'Goes into ' + (addByKey(w.key) ? 'a new article tile' : tile(w.key)) + ' on Save';
    if (w.mode === 'dup') return 'Already in ' + (slotById(w.key) && slotById(w.key).list ? (secTitle(slotById(w.key).assetType) || 'its list') : tile(w.key)) + '. This row goes on Save';
    if (w.mode === 'list') return 'Joins ' + (secTitle((slotById(w.key) || {}).assetType) || 'its list') + ' on Save';
    return 'Leaves this issue on Save';
  }
  // A slot's number among the plan's article slots, as the Allocator counts it.
  function waitTileNo(key){
    var from = Number(BOARD && BOARD.loosePositionFrom) || 900;
    var a = slots().filter(function(x){ return x.assetType === 'article' && !x.list && Number(x.position) < from; })
      .sort(function(x, y){ return Number(x.position) - Number(y.position); });
    for (var i = 0; i < a.length; i++) if (a[i].id === key) return i + 1;
    return '';
  }
  function waitRowHtml(l){
    var a = l.asset, w = waitState(l.id), pend = !!w;
    var acts = LOCKED ? '' : pend
      ? '<span class="ipp-wait-word">' + esc(waitStateWords(l.id, w)) + '</span><button type="button" class="ix-revert ipp-wait-cancel" data-ipp-wcancel="' + esc(l.id) + '">Cancel</button>'
      : '<button type="button" class="ix-btn ix-btn--secondary ipp-wait-place" data-ipp-wplace="' + esc(l.id) + '"' + (a.missing ? ' disabled' : '') + '>Place</button>' +
        '<button type="button" class="ix-btn ix-btn--secondary ipp-wait-off" data-ipp-woff="' + esc(l.id) + '">Take off this issue</button>';
    return '<div class="ipp-wait-row' + (pend ? ' ipp-dirty' : '') + (P.fails[l.id] ? ' is-failed' : '') + '" data-ipp-wait="' + esc(l.id) + '">' +
      '<span class="ipp-wait-kind ipp-wait-kind--' + esc(a.kind) + '">' + esc(WAIT_KIND[a.kind]) + '</span>' +
      '<div class="ipp-wait-who"><b title="' + esc(a.missing ? WAIT_W.gone : (a.name || 'Untitled')) + '">' + esc(a.missing ? 'Record gone' : (a.name || 'Untitled')) + '</b><span>' + esc(waitLine(l)) + '</span></div>' +
      '<div class="ipp-wait-acts">' + acts + '</div>' + failLine(l.id) + '</div>';
  }
  function renderWaiting(b){
    var cv = canvasEl(); if (!cv) return;
    var card = byId('ippCatWaiting');
    if (!card) {
      card = document.createElement('section');
      card.className = 'ipp-cat-section ipp-cat-waiting'; card.id = 'ippCatWaiting'; card.setAttribute('data-ipp-wait-card', '');
      var msg = byId('ipp_boardMsg');
      if (msg && msg.parentNode === cv) cv.insertBefore(card, msg.nextSibling); else cv.insertBefore(card, cv.firstChild);
    }
    var rows = waitRows(), live = {};
    rows.forEach(function(l){ live[l.id] = 1; });
    Object.keys(P.wait).forEach(function(k){ if (!live[k]) delete P.wait[k]; });   // gone from the plan: done
    if (!rows.length) { card.hidden = true; card.innerHTML = ''; return; }
    var left = rows.filter(function(l){ return !waitState(l.id); }).length;
    card.hidden = false;
    card.innerHTML = '<div class="ipp-wait-head"><h5>' + esc(WAIT_W.title) + '</h5><span class="ipp-wait-n" title="' + esc(plural(left, ['row waiting', 'rows waiting'])) + '"' + (left ? '' : ' hidden') + '>' + left + '</span></div>' +
      '<p class="ipp-wait-sub">' + esc(WAIT_W.sub) + '</p>' +
      '<div class="ipp-wait-list">' + rows.map(waitRowHtml).join('') + '</div>';
  }

  // ── tiles ────────────────────────────────────────────────
  // v1.68 — every picture is sized where it is shown (ix-uc, recipe "thumb").
  function ucThumb(u){
    u = String(u || '').trim(); if (!u) return '';
    if (window.IxUc && window.IxUc.sized) return window.IxUc.sized(u, 'thumb');
    if (!ucThumb.warned) { ucThumb.warned = 1; try { console.warn('[ipp-picker] ix-uc is not on this page, so pictures show as stored. Add ix-uc-v1.0.0.js to the page body before ipp-picker.'); } catch (e) {} }
    return u;
  }
  function thumbHtml(url, cls){
    url = ucThumb(url);
    if (!url) return '<div class="' + cls + ' ipp-ghost-img"></div>';
    return '<div class="' + cls + ' ipp-slot-thumb" style="background-image:url(&quot;' + esc(url) + '&quot;)"></div>';
  }
  function check(){ return '<span class="ipp-slot-check" aria-label="Filled and saved">\u2713</span>'; }
  // v1.43 — the add link inside an open list tile; the tile click does the same
  function listAddLink(s, count){
    if (LOCKED || listBlocked(s)) return '';
    var noun = LIST_NOUN[s.assetType] || ['item','items'], mx = maxCount(s);
    var word = count > 0 ? (mx && count >= mx ? 'Change ' : '+ Add ') : 'Pick ';
    return '<button type="button" class="ix-revert ipp-tile-add" data-ipp-list-add="' + esc(s.id) + '">' + word + esc(noun[1]) + '</button>';
  }
  function cancelLink(key, label){
    if (LOCKED) return '';
    return '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-cancel="' + esc(key) + '"' +
      ' aria-label="' + esc(label || 'Cancel this change') + '">Cancel</button>';
  }
  function failLine(key){
    return P.fails[key] ? '<div class="ipp-tile-fail">Did not save: ' + esc(P.fails[key]) + '</div>' : '';
  }
  var NEXT = { pick: 'Next: pick an article from the shelf' };   // v1.48, HC-P-PK48-1; v1.50 (HC-P-PK50-2): one state, the shelf
  // v1.50 — the meta line of an empty slot: the next act while it is the shelf's target, else the resting words
  function slotNext(key, target, rest){ return target ? NEXT.pick : rest; }
  function targetCls(s, key){ return SHELF.target === key ? ' ipp-slot--target' : ''; }
  // v1.50 — arm a tile as the shelf's target. allocId when the pick also records the article on that print item (Match).
  function setTarget(key, allocId){
    if (LOCKED || P.saving) return;
    closeSlotPicker();
    if (SHELF.list) { SHELF.list = ''; SHELF.q = ''; }   // v1.59: back to articles
    SHELF.target = key; SHELF.allocId = allocId || ''; ARM.want = true; ARM.auto = false;   // v1.79; v1.80: armed by you
    if (!AVAIL.items && !AVAIL.loading) loadAvail(false);
    redraw();
    var q = byId('ipp_shelfQ'); if (q) q.focus();
  }
  function clearTarget(draw){ SHELF.target = ''; SHELF.allocId = ''; if (draw !== false) redraw(); }
  /* v1.79 — the next open article slot is armed by itself (Jeff, S7). ARM.want is off only after a Cancel. */
  var ARM = { want: true, plan: '', auto: false };   // auto v1.80: the target was armed by the Picker, not by a click
  function openArticleSlot(key){
    if (P.fills[key] || P.holds[key] || P.removes[key] || P.clears[key] || P.notes[key] || P.noteDels[key] || P.moves[key]) return false;
    var s = slotById(key);
    if (s) {
      if (s.assetType !== 'article' || s.asset || s.allocation || savedNote(s) || Number(s.listCount) > 0) return false;
      if (movingAwayTo(key)) return false;
      return true;
    }
    var a = addByKey(key); return !!a && a.assetType === 'article';
  }
  function armNext(){
    if (!ARM.want || LOCKED || P.saving || SHELF.list || !BOARD) return '';
    var t = SHELF.target, ts = t ? slotById(t) : null;   // a target YOU armed stays while it waits for its article (a Match, a noted slot, a tile you clicked)
    if (t && !ARM.auto && !P.fills[t] && !P.holds[t] && ((ts && !ts.asset) || addByKey(t))) return t;
    var keys = slots().filter(function(x){ return x.assetType === 'article'; }).map(function(x){ return { k:x.id, p:Number(x.position) }; })
      .concat(P.adds.filter(function(a){ return a.assetType === 'article'; }).map(function(a){ return { k:a.key, p:Number(a.position) }; }))
      .sort(function(x, y){ return x.p - y.p; });
    for (var i = 0; i < keys.length; i++) if (openArticleSlot(keys[i].k)) { SHELF.target = keys[i].k; SHELF.allocId = ''; ARM.auto = true; return keys[i].k; }
    SHELF.target = ''; SHELF.allocId = ''; ARM.auto = false;
    return '';
  }
  function disarm(){ ARM.want = false; clearTarget(); }
  // v1.50 — a shelf row was clicked: it lands on the target, pending.
  function pickForTarget(r, opt){
    opt = opt || {};
    var key = SHELF.target, allocId = SHELF.allocId; if (!key || !r) return;
    var asset = { kind:'article', id:r.id, name:r.name, thumb:r.thumb };
    if (P.fills[key]) dropPairedLink(P.fills[key].asset.id);   // replacing a waiting pick
    if (opt.archive) {   // v1.88: an archive story is not a print item's article
      SHELF.target = ''; SHELF.allocId = ''; SHELF.q = ''; ARM.want = true;
      setFill(key, asset, { archive: true });
      if (armNext()) redraw();
      var la = byId('ipp_shelfList'); if (la) la.scrollTop = 0;
      return;
    }
    var hs = slotById(key), heldId = allocId || ((hs && !hs.asset && hs.allocation && !hs.allocation.missing) ? hs.allocation.id : '');
    if (heldId) {
      var ha = allocById(heldId);
      if (ha && ha.asset) {   // v1.52: the print item already names an article
        if (ha.asset.id !== r.id) {
          say('\u201c' + (ha.printTitle || 'That print item') + '\u201d already has its article, \u201c' + (ha.asset.name || 'another article') + '\u201d. Pick that one, or use Create article.', 'info');
          redraw(); return;
        }
        // same article: already recorded, so only the fill is pending
      } else if (!setLink(heldId, asset, true, true)) { redraw(); return; }
    }
    else if (r.match && !r.alloc) setLink(r.match.id, asset, true, true);   // same title as a print item: recorded quietly (R9)
    SHELF.target = ''; SHELF.allocId = ''; SHELF.q = '';
    ARM.want = true;
    setFill(key, asset, {});
    if (armNext()) redraw();   // v1.79: the next open slot
    var l = byId('ipp_shelfList'); if (l) l.scrollTop = 0;
  }

  /* v1.23 — a tile holding a print item with no article (hollow green). */
  function heldTitle(s){ return (s.allocation && s.allocation.printTitle) || 'Untitled'; }
  function createBtn(allocId, key){
    if (LOCKED) return '';
    // v1.50: Match article (the shelf) beside Create article
    return '<div class="ipp-tile-create">' +
      (key ? '<button type="button" class="ipp-match-btn" data-ipp-match="' + esc(key) + '" data-ipp-match-alloc="' + esc(allocId) + '">Match article</button>' : '') +
      '<button type="button" class="ipp-create-btn" data-ipp-create="' + esc(allocId) + '">Create article</button></div>';
  }
  // v1.53: the article a print item on this plan already names, or null.
  function readyArticle(allocId){
    var a = allocById(allocId); if (!a || !a.asset || !a.asset.id) return null;
    var r = AVAIL_BY_ID[a.asset.id] || {};
    return { kind:'article', id:a.asset.id, name:a.asset.name || r.name || a.printTitle || 'Untitled', thumb:a.asset.thumb || r.thumb || '' };
  }
  function heldArticleTile(s, head){
    var key = s.id, al = s.allocation;
    if (al.missing) {
      return '<div class="ipp-ctile ipp-slot ipp-slot--bad" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-ttitle">Print item not found</div><div class="ipp-tmeta">' + esc(al.id) + '</div></div>';
    }
    var tc = targetCls(s, key);   // v1.50: a reserved tile is the target while Match article waits on the shelf
    var rd = readyArticle(al.id);   // v1.53
    var word = tc ? NEXT.pick : (rd ? 'Article ready: \u201c' + esc(rd.name) + '\u201d' : 'No article yet');
    var acts = tc ? '<div class="ipp-tile-actions">' + '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-untarget="' + esc(key) + '">Cancel</button></div>'
                  : (rd ? (LOCKED ? '' : '<div class="ipp-tile-create"><button type="button" class="ipp-match-btn" data-ipp-place-ready="' + esc(key) + '" data-ipp-place-alloc="' + esc(al.id) + '">Place article</button></div>') : createBtn(al.id, key));
    return '<div class="ipp-ctile filled ipp-slot ipp-slot--held' + tc + '" data-slot-key="' + esc(key) + '">' + head +
      '<div class="ipp-ghost-img ipp-held-img"></div>' +
      '<div class="ipp-ttitle">' + esc(heldTitle(s)) + '</div>' +
      '<div class="ipp-tile-noart' + (rd && !tc ? ' is-ready' : '') + '">' + word + '</div>' + failLine(key) + acts + '</div>';
  }
  // v1.34 — the Section as text and its type; no Section links to the form
  function secNameOf(assetId){
    var sid = secOf(assetId);
    if (sid && TYPES.names && TYPES.names[sid]) return TYPES.names[sid];
    var out = ''; slots().forEach(function(s){ if (s.asset && s.asset.id === assetId && s.asset.sectionName) out = s.asset.sectionName; });
    return out || (sid ? 'Section' : '');
  }
  function factsHtml(assetId){
    if (!assetId) return '';
    var t = artTypeOf(assetId), nm = secNameOf(assetId);
    var line = nm
      ? '<div class="ipp-tsec-name"><span class="ipp-tsec-dot"></span>' + esc(nm) + '</div>'
      : '<div class="ipp-tsec-none">No Section</div>';
    var type = t.type
      ? '<span class="ipp-ttag">' + esc(t.type) + '</span>'
      : '<span class="ipp-ttag is-none">No type</span>' +
        (LOCKED ? '' : '<button type="button" class="ipp-tsec-go" data-ipp-edit-art="' + esc(assetId) + '">Set it on the article</button>');
    return '<div class="ipp-tfacts" data-ipp-facts>' + line + '<div class="ipp-ttype">' + type + '</div></div>';
  }
  // v1.85 — "Edit article" on a filled tile; only when the article has a Section ("Set it on the article" covers the rest).
  var EDIT_ART_W = 'Edit article';   // HC-P-PK85-1
  function editArtLink(id){
    if (!id || LOCKED || !artTypeOf(id).type) return '';
    return '<button type="button" class="ipp-tsec-go" style="margin-left:0;margin-right:auto" data-ipp-edit-art="' + esc(id) + '">' + EDIT_ART_W + '</button>';
  }
  // v1.34 — open the article's form: here if the ASF is on this page, else on the T-A page.
  function editArticle(id){
    if (!id) return;
    var asf = window.InbxASF;
    if (asf && typeof asf.open === 'function') {
      asf.open({ mode:'edit', assetType:'article', assetId:id, articleId:id,
        onClosed: function(){ loadAvail(true); if (IPP.board && typeof IPP.board.load === 'function') IPP.board.load({ fresh:true }).catch(function(){}); } });
      return;
    }
    if (anyPending()) { say('Save or cancel your changes first; opening the article leaves this page.', 'info'); return; }
    var plan = BOARD && BOARD.plan;
    var page = (window.IPP_RETURN && window.IPP_RETURN.url) ? String(window.IPP_RETURN.url).split('#')[0].split('?')[0]
             : (plan && plan.titleSlug ? '/title-admin/' + plan.titleSlug : '');   // HC-P-IPP2-7
    if (!page) { say('Can\u2019t open the article: the plan data has no title slug, so the T-A page is unknown.', 'err'); return; }
    var ret = window.location.pathname + window.location.search + '#ipp-view=picker';   // HC-P-CFP-10
    window.location.href = page + '?ipp_edit=' + encodeURIComponent(id) + '&ipp_ret=' + encodeURIComponent(ret);
  }
  // v1.75 — the article's facts at a glance, read only, in two separate parts with no wrapping (Jeff 13 Nov):
  // Customer and Writer, one line each (cut with "…", the whole text on hover); then, under a hairline, one line holding
  // Business in byline and Paid article, each "✓ Yes" in red or "✗ No" in green. Labels sit right against their values.
  // Only when the Worker answers them (ix-issue-data v1.0.174).
  function artFlags(a, key){
    if (!a || !Object.prototype.hasOwnProperty.call(a, 'paid')) return '';
    var cust = a.customer ? esc(a.customer) : '<span class="ipp-af-none">No customer</span>';
    var wrTxt = (a.writer || '[Writer name]') + ' \u00b7 ' + (a.writerTitle || '[Writer title]');
    var wr = (a.writer ? esc(a.writer) : '<span class="ipp-af-gap">[Writer name]</span>') + ' \u00b7 ' +
             (a.writerTitle ? esc(a.writerTitle) : '<span class="ipp-af-gap">[Writer title]</span>');
    var yn = function(on){
      return on ? '<span class="ipp-af-yn is-on"><span aria-hidden="true">\u2713</span> Yes</span>'
                : '<span class="ipp-af-yn is-off"><span aria-hidden="true">\u2717</span> No</span>';
    };
    return '<div class="ipp-af-who" data-ipp-facts>' +
        '<p class="ipp-af-ln" title="' + esc(a.customer || 'No customer') + '"><span class="ipp-af-k">Customer</span> <span class="ipp-af-cust">' + cust + '</span></p>' +
        '<p class="ipp-af-ln" title="' + esc(wrTxt) + '"><span class="ipp-af-k">Writer</span> ' + wr + '</p>' +
      '</div>' +
      '<div class="ipp-af-flags" data-ipp-facts>' +
        '<span class="ipp-af-f"><span class="ipp-af-k">Business in byline</span> ' + yn(!!a.bylineBusiness) + '</span>' +
        '<span class="ipp-af-f"><span class="ipp-af-k">Paid article</span> ' + yn(!!a.paid) + '</span>' +
      '</div>';
  }
  function articleTile(s){
    var key = s.id, a = s.asset, f = P.fills[key];
    var head = '';   // v1.18: no positions on the Picker
    if (P.removes[key]) {
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty ipp-slot--removing" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-tmeta ipp-tile-word">Slot will be removed</div>' +
        failLine(key) + '<div class="ipp-tile-actions">' + cancelLink(key, 'Keep this slot') + '</div></div>';
    }
    if (f) {
      var same = !!a && a.id === f.asset.id;   // v1.88: the same story, turned into an archive story or back
      return '<div class="ipp-ctile filled ipp-slot ipp-dirty' + (f.archive ? ' ipp-ctile--archive' : '') + '" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        (f.archive ? archThumb(f.asset.thumb, 'ipp-art-thumb') : thumbHtml(f.asset.thumb, 'ipp-art-thumb')) +
        '<div class="ipp-ttitle">' + esc(f.asset.name || 'Untitled article') + '</div>' + factsHtml(f.asset.id) +
        '<div class="ipp-tmeta ipp-tile-word">' + (same ? (f.archive ? ARCH_W.becomes : ARCH_W.unbecomes) : a ? 'Replaces \u201c' + esc(a.name || 'article') + '\u201d' : 'Fills on Save') + '</div>' +
        failLine(key) + '<div class="ipp-tile-actions">' + cancelLink(key, 'Cancel this fill') + '</div></div>';
    }
    var h = P.holds[key];
    if (h) {
      return '<div class="ipp-ctile filled ipp-slot ipp-dirty ipp-slot--held" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-ghost-img ipp-held-img"></div><div class="ipp-ttitle">' + esc(h.printTitle) + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">Print item goes in on Save</div>' +
        failLine(key) + '<div class="ipp-tile-actions">' + cancelLink(key, 'Cancel this') + '</div></div>';
    }
    if (P.clears[key] && a && hasTok(s, 'article')) {   // v1.69: a copied article deleted
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-ttitle">' + esc(a.name || 'Untitled article') + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">' + CF_DEL_W + '</div>' +
        failLine(key) + (LOCKED ? '' : '<div class="ipp-tile-actions">' + confirmBtns('data-ipp-ckeep', '', key) + cancelLink(key, 'Cancel') + '</div>') + '</div>';
    }
    if (P.clears[key]) {
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-ttitle">' + esc(a ? a.name : (s.allocation ? heldTitle(s) : '')) + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">Empties on Save</div>' +
        failLine(key) + '<div class="ipp-tile-actions">' + cancelLink(key, 'Keep this article') + '</div></div>';
    }
    var away = movingAwayTo(key);
    if (away) {
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-ttitle">' + esc(a ? a.name : '') + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">Moving to another slot</div>' +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Cancel the move') + '</div></div>';
    }
    if (a && a.missing) {
      return '<div class="ipp-ctile ipp-slot ipp-slot--bad" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-ghost-img"></div><div class="ipp-ttitle">Article not found</div><div class="ipp-tmeta">' + esc(a.id) + '</div></div>';
    }
    if (!a && s.allocation) return heldArticleTile(s, head);   // v1.23
    if (artPink(s) || artKept(s)) {   // v1.69: a copied article waits for Keep or Delete
      var kp = artKept(s);
      return '<div class="ipp-ctile filled ipp-slot ' + (kp ? 'ipp-dirty' : 'ix-confirm') + '" data-slot-key="' + esc(key) + '">' + head +
        thumbHtml(a.thumb, 'ipp-art-thumb') +
        '<div class="ipp-ttitle">' + esc(a.name || 'Untitled article') + '</div>' + factsHtml(a.id, key) + artFlags(a, key) +   // v1.73: copied tiles too
        (kp ? '<div class="ipp-tmeta ipp-tile-word">' + CF_KEEP_W + '</div>' : '') + failLine(key) +
        (LOCKED ? '' : '<div class="ipp-tile-actions">' + (kp ? confirmBtns('', 'data-ipp-cdel', key) + cancelLink(key, 'Cancel') : confirmBtns('data-ipp-ckeep', 'data-ipp-cdel', key)) + '</div>') + '</div>';
    }
    if (a) {
      return '<div class="ipp-ctile filled ipp-slot ipp-slot--ok' + (s.archive ? ' ipp-ctile--archive' : '') + '" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head + check() +
        (s.archive ? archThumb(a.thumb, 'ipp-art-thumb') : thumbHtml(a.thumb, 'ipp-art-thumb')) +
        '<div class="ipp-ttitle">' + esc(a.name || 'Untitled article') + '</div>' + factsHtml(a.id, key) + artFlags(a, key) + failLine(key) +
        (LOCKED ? '' : '<div class="ipp-tile-actions">' + editArtLink(a.id) + '<button type="button" class="ix-revert ipp-tile-remove" data-ipp-empty="' + esc(key) + '">Empty this slot</button></div>') + '</div>';   // v1.33; flags v1.72; Empty v1.78; Edit v1.85
    }
    if (P.noteDels[key]) {   // v1.50: a saved note deleted on Save
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty ipp-slot--note" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-note-text ipp-note-text--gone">' + esc(savedNote(s)) + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">Note deletes on Save</div>' + failLine(key) +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Keep this note') + '</div></div>';
    }
    if (P.moves[key]) {   // v1.50: a saved note going to other plans
      var mv = P.moves[key];
      return '<div class="ipp-ctile ghost ipp-slot ipp-dirty ipp-slot--note" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-note-text ipp-note-text--gone">' + esc(savedNote(s)) + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">Moves on Save to ' + esc(mv.names.join(', ')) + '</div>' + failLine(key) +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Cancel the move') + '</div></div>';
    }
    var tc = targetCls(s, key);   // v1.48; v1.50: the shelf's target
    var note = noteNow(key), noteOpen = !!P.notes[key] || !!note;
    if (noteOpen && !tc) return noteTile(s, key, note, P.notes[key] ? noteDirty(key) : false);   // v1.50: the note card is the tile
    return '<div class="ipp-ctile ghost ipp-slot' + tc + '" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
      '<div class="ipp-ghost-img"></div><div class="ipp-ghost-line long"></div><div class="ipp-ghost-line short"></div>' +
      '<div class="ipp-tmeta">' + slotNext(key, !!tc, 'Open slot. Takes any article.') + '</div>' + failLine(key) +
      (LOCKED ? '' : '<div class="ipp-tile-actions">' +
        (tc ? '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-untarget="' + esc(key) + '">Cancel</button>'
            : (note ? '' : '<button type="button" class="ix-revert ipp-tile-note" data-ipp-note-add="' + esc(key) + '">Add note</button>') +
              '<button type="button" class="ix-revert ipp-tile-remove" data-ipp-remove="' + esc(key) + '">Remove slot</button>') + '</div>') + '</div>';
  }
  /* v1.50 — the note card (C6). The slot is held by its note until it is
     filled, moved or deleted. Typing is pending at once; the text box keeps
     focus because the input handler paints in place and does not redraw. */
  function noteTile(s, key, text, dirty){
    var saved = savedNote(s);
    var word = dirty ? (saved ? 'Note changes on Save' : 'Note holds this slot on Save') : 'Note holds this slot';
    return '<div class="ipp-ctile ghost ipp-slot ipp-slot--note' + (dirty ? ' ipp-dirty' : '') + '" data-slot-key="' + esc(key) + '">' +
      '<div class="ipp-note-head">Note</div>' +
      '<textarea class="ipp-note-box" data-ipp-note="' + esc(key) + '" rows="3" maxlength="500" placeholder="What this slot is for"' + (LOCKED ? ' readonly' : '') + '>' + esc(text) + '</textarea>' +
      '<div class="ipp-tmeta' + (dirty ? ' ipp-tile-word' : '') + '" data-ipp-note-word>' + word + '</div>' + failLine(key) +
      (LOCKED ? '' : '<div class="ipp-tile-actions ipp-note-actions">' +
        '<button type="button" class="ix-revert ipp-tile-note" data-ipp-note-fill="' + esc(key) + '">Fill this slot</button>' +
        (saved && !dirty ? '<button type="button" class="ix-revert ipp-tile-note" data-ipp-note-move="' + esc(key) + '">Move to\u2026</button>' : '') +
        '<button type="button" class="ix-revert ipp-tile-remove" data-ipp-note-del="' + esc(key) + '">Delete</button>' +
        (dirty ? cancelLink(key, saved ? 'Back to the saved note' : 'Drop this note') : '') + '</div>') + '</div>';
  }
  function newArticleTile(n){
    var key = n.key, f = P.fills[key], h = P.holds[key];
    var head = '<span class="pos-tag">New</span>';
    var body = f
      ? (f.archive ? archThumb(f.asset.thumb, 'ipp-art-thumb') : thumbHtml(f.asset.thumb, 'ipp-art-thumb')) + '<div class="ipp-ttitle">' + esc(f.asset.name || 'Untitled article') + '</div>' + factsHtml(f.asset.id) +
        '<div class="ipp-tmeta ipp-tile-word">New slot, filled on Save</div>'
      : h ? '<div class="ipp-ghost-img ipp-held-img"></div><div class="ipp-ttitle">' + esc(h.printTitle) + '</div>' +
        '<div class="ipp-tmeta ipp-tile-word">New slot, print item goes in on Save</div>'
      : '<div class="ipp-ghost-img"></div><div class="ipp-ghost-line long"></div>' +
        '<div class="ipp-tmeta ipp-tile-word">' + slotNext(key, !!targetCls(null, key), 'New article slot') + '</div>';   // v1.48
    return '<div class="ipp-ctile ' + (f || h ? 'filled' : 'ghost') + ' ipp-slot ipp-dirty ipp-slot--new' + (f && f.archive ? ' ipp-ctile--archive' : '') + (f || h ? '' : targetCls(null, key)) +
      '" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head + body + failLine(key) +
      '<div class="ipp-tile-actions">' + (targetCls(null, key) ? '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-untarget="' + esc(key) + '">Cancel</button>' : '') + cancelLink(key, 'Cancel this new slot') + '</div></div>';
  }
  function addTile(section){
    if (LOCKED) return '';   // v1.23
    if (!(BOARD && BOARD.addTypes && BOARD.addTypes[section])) return '';
    if (oneAlready(section)) return '';   // v1.35: one block of this kind per plan, and it is here
    var cls = section === 'article' ? 'ipp-ctile add ipp-add-tile' : 'ipp-list-tile ipp-add-tile';
    return '<button type="button" class="' + cls + '" data-ipp-add="' + esc(section) + '">' +
      '<span class="ipp-add-circle">+</span><span class="ipp-add-lbl">' + esc(ADD_LABEL[section] || 'Add') + '</span></button>';
  }
  function atLine(s){
    return '<div class="ipp-at-line" data-slot-id="' + esc(s.id) + '" data-ipp-focus="">' +
      '<span class="ipp-at-tag">Around Town</span>' +
      '<span class="ipp-at-teaser">' + (s.blockText ? esc(s.blockText) : '<i>No teaser yet</i>') + '</span></div>';
  }
  function listTile(s){
    var key = s.id, n = Number(s.listCount) || 0;
    var noun = LIST_NOUN[s.assetType] || ['item','items'];
    var head = '', h = P.holds[key], al = s.allocation;
    if (P.removes[key]) {
      return '<div class="ipp-list-tile ghost ipp-slot ipp-dirty ipp-slot--removing" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-list-count">Slot will be removed</div>' + failLine(key) +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Keep this slot') + '</div></div>';
    }
    // v1.23 — a print item waiting to go in, being taken out, or held
    if (h) {
      return '<div class="ipp-list-tile ipp-slot ipp-dirty ipp-slot--held" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-list-title">' + esc(h.printTitle) + '</div>' +
        '<div class="ipp-list-count">Print item goes in on Save</div>' + failLine(key) +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Cancel this') + '</div></div>';
    }
    if (al && P.clears[key]) {
      return '<div class="ipp-list-tile ghost ipp-slot ipp-dirty" data-slot-key="' + esc(key) + '">' + head +
        '<div class="ipp-list-title">' + esc(heldTitle(s)) + '</div>' +
        '<div class="ipp-list-count">Print item comes out on Save</div>' + failLine(key) +
        '<div class="ipp-tile-actions">' + cancelLink(key, 'Keep the print item') + '</div></div>';
    }
    // v1.26 — a list waiting for Save
    var pl = P.lists[key];
    if (pl) {
      var names = pl.ids.slice(0, 3).map(function(id){ return esc(listItemName(s.assetType, id)); }).join(', ') + (pl.ids.length > 3 ? ', \u2026' : '');
      var cw = countWhy(s, pl.ids.length);   // v1.38
      return '<div class="ipp-list-tile ipp-slot ipp-dirty" data-slot-key="' + esc(key) + '" data-ipp-open="1">' + head +
        '<div class="ipp-list-count">' + (pl.ids.length ? plural(pl.ids.length, noun) + ' \u00b7 goes in on Save' : 'List empties on Save') + '</div>' +
        (pl.ids.length ? '<div class="ipp-list-names">' + names + '</div>' : '') +
        (cw ? '<div class="ipp-list-why ipp-list-why--bad">' + esc(cw) + '</div>' : '') + failLine(key) +
        '<div class="ipp-tile-actions">' + listAddLink(s, pl.ids.length) + cancelLink(key, 'Cancel this') + '</div></div>';   // v1.43: add link
    }
    var why = listBlocked(s), open = !LOCKED && !why;
    var canRemove = !LOCKED && n === 0 && !al && !!oneKind(s.assetType);   // v1.36: one-block kinds, from the catalog
    var titleLine = al ? '<div class="ipp-list-title">' + esc(al.missing ? 'Print item not found' : heldTitle(s)) + '</div>' : '';
    var takeOut = (al && !LOCKED) ? '<div class="ipp-tile-actions"><button type="button" class="ix-revert ipp-tile-remove" data-ipp-empty="' + esc(key) + '">Take the print item out</button></div>' : '';
    var look = n > 0 ? 'ipp-slot--ok' : (al ? 'ipp-slot--held' : 'ghost');
    var savedNames = (n > 0 && s.list && LISTS[LIST_SOURCE[s.assetType]] && LISTS[LIST_SOURCE[s.assetType]].items)
      ? '<div class="ipp-list-names">' + s.list.ids.slice(0, 3).map(function(id){ return esc(listItemName(s.assetType, id)); }).join(', ') + (s.list.ids.length > 3 ? ', \u2026' : '') + '</div>' : '';
    return '<div class="ipp-list-tile ipp-slot ' + look + '" data-slot-key="' + esc(key) + '"' + (open ? ' data-ipp-open="1"' : '') + '>' + head +
      (n > 0 ? check() : '') + titleLine + '<div class="ipp-list-count">' + (n > 0 ? plural(n, noun) : 'No ' + noun[1] + ' yet') + '</div>' + savedNames +
      (!LOCKED && why ? '<div class="ipp-list-why">' + esc(why) + '</div>' : '') +
      failLine(key) + takeOut +
      ((open && !al) || canRemove ? '<div class="ipp-tile-actions">' + (open && !al ? listAddLink(s, n) : '') +   // v1.43: add link
        (canRemove ? '<button type="button" class="ix-revert ipp-tile-remove" data-ipp-remove="' + esc(key) + '">Remove slot</button>' : '') + '</div>' : '') +
      '</div>';
  }
  // v1.44 — one tile per item in a list block, the add tile at the end, a note line under the row
  function itemTiles(s){
    var key = s.id, t = s.assetType, noun = LIST_NOUN[t] || ['item','items'], Noun = noun[0].replace(/^./, function(c){ return c.toUpperCase(); });
    var savedIds = ((s.list && s.list.ids) || []).slice(), now = listIdsNow(s), pending = !!P.lists[key];
    var inNow = {}; now.forEach(function(id, i){ inNow[id] = i + 1; });
    var merged = now.slice();
    savedIds.forEach(function(id, i){ if (!(id in inNow)) merged.splice(Math.min(i, merged.length), 0, id); });
    var why = listBlocked(s), open = !LOCKED && !why, canDrag = open && LIST_ORDER[t] !== 'date' && now.length > 1;
    var ready = !!(listSrc(t) && listSrc(t).items);
    var html = merged.map(function(id){
      var r = listItemById(t, id);
      var name = r ? r.name : (ready ? 'Not in the publisher\u2019s list' : '\u2026');
      var meta = r ? [r.when, r.where].filter(Boolean).map(esc).join(' \u00b7 ') : '';
      var isNew = (id in inNow) && savedIds.indexOf(id) < 0, isRm = !(id in inNow);
      var isMoved = !isNew && !isRm && pending && savedIds.indexOf(id) !== inNow[id] - 1;   // reordered, waits for Save
      var isTok = !isNew && hasTok(s, itemTok(s, id)), kept = isTok && !isRm && itemKept(key, id), pink = isTok && !isRm && !kept;   // v1.69
      var pos = isRm ? Noun + ' \u00b7 comes out on Save' : Noun + ' ' + inNow[id] + (isNew ? ' \u00b7 goes in on Save' : isMoved ? ' \u00b7 moves on Save' : '');
      var cls = 'ipp-list-tile ipp-item-tile' + (pink ? ' ix-confirm' : kept ? ' ipp-dirty' : isRm ? ' ipp-dirty ipp-item--rm' : isNew ? ' ipp-dirty ipp-item--new' : isMoved ? ' ipp-dirty ipp-item--moved' : ' ipp-slot--ok');
      var thumb = r && r.thumb ? '<span class="ipp-item-thumb" style="background-image:url(&quot;' + esc(ucThumb(r.thumb)) + '&quot;)"></span>' : '';   // v1.68 sized
      var acts = !open ? ''
        : (isTok && isRm) ? confirmBtns('data-ipp-ikeep', '', key, id) + '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-lkeep="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '">Cancel</button>'   // v1.69
        : pink ? confirmBtns('data-ipp-ikeep', 'data-ipp-lrm', key, id)
        : kept ? confirmBtns('', 'data-ipp-lrm', key, id) + '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-ikcancel="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '">Cancel</button>'
        : isRm ? '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-lkeep="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '">Keep it</button>'
        : isNew ? '<button type="button" class="ix-revert ipp-tile-cancel" data-ipp-lrm="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '">Cancel this</button>'
        : '<button type="button" class="ix-revert ipp-tile-remove" data-ipp-lrm="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '">Remove</button>';
      return '<div class="' + cls + '" data-ipp-item="' + esc(id) + '" data-ipp-item-slot="' + esc(key) + '"' + (canDrag && !isRm ? ' draggable="true" title="Drag to reorder"' : '') + '>' +
        '<span class="pos-tag">' + esc(pos) + '</span>' + (!isNew && !isRm && !isMoved && !isTok ? check() : '') +
        '<div class="ipp-item-body">' + thumb + '<div class="ipp-item-text"><div class="ipp-list-title">' + esc(name) + '</div>' +
          (isTok && (isRm || kept) ? '<div class="ipp-item-meta ipp-item-meta--gold">' + (isRm ? CF_DEL_W : CF_KEEP_W) + '</div>' : '') +   // v1.69
          (meta ? '<div class="ipp-item-meta">' + meta + '</div>' : (isRm && isTok) ? '' : isRm ? '<div class="ipp-item-meta ipp-item-meta--gold">Removed on Save</div>' : isNew ? '<div class="ipp-item-meta ipp-item-meta--gold">Added on Save</div>' : '') + '</div></div>' +
        '<div class="ipp-tile-actions">' + acts + '</div></div>';
    }).join('');
    var mx = maxCount(s), full = !!(mx && now.length >= mx);
    if (open && !full) html += '<button type="button" class="ipp-list-tile ipp-add-tile ipp-slot' + (SHELF.list === key ? ' ipp-slot--target' : '') + '" data-slot-key="' + esc(key) + '" data-ipp-open="1" data-ipp-list-add="' + esc(key) + '">' +   // v1.46: no add tile when full
      '<span class="ipp-add-circle">+</span><span class="ipp-add-lbl">Add ' + esc(noun[0]) + '</span></button>';
    var note = [];
    if (open && full) note.push('<span>Full at ' + mx + '. Remove one to add another.</span>');
    if (!LOCKED && why) note.push('<span>' + esc(why) + '</span>');
    if ((pending || (P.cki[key] && Object.keys(P.cki[key]).length)) && open) note.push('<span class="ipp-al-word--gold">Changes wait for Save</span><button type="button" class="ix-revert" data-ipp-lcancel="' + esc(key) + '">Cancel changes</button>');
    if (P.fails[key]) note.push('<span class="is-bad">Did not save: ' + esc(P.fails[key]) + '</span>');
    if (open && now.length) note.push('<span>' + (LIST_ORDER[t] === 'date' ? 'Events run in date order.' : noun[1].replace(/^./, function(c){ return c.toUpperCase(); }) + ' run in this order. Drag a tile to reorder.') + '</span>');
    var canRemove = !LOCKED && now.length === 0 && !savedIds.length && !pending && !!oneKind(t);
    if (canRemove) note.push('<button type="button" class="ix-revert ipp-tile-remove" data-ipp-remove="' + esc(key) + '">Remove slot</button>');
    return html + (note.length ? '<div class="ipp-list-note">' + note.join('') + '</div>' : '');
  }
  // v1.44 — the section head reads the count rule for the block (one block per kind)
  function secListCount(key, list){
    var el = IPP.q('[data-ipp-sec-count="' + key + '"]'); if (!el) return;
    el.classList.remove('is-bad');
    if (!list.length) { el.innerHTML = '<span class="ipp-muted">No slots in this plan</span>'; return; }
    var s = list[0], noun = LIST_NOUN[s.assetType] || ['item','items'], n = listIdsNow(s).length, ok = allowedCounts(listLabel(s)), cw = n ? countWhy(s, n) : '';
    if (list.length > 1 || !s.list) { secCount(key, list, function(x){ return Number(x.listCount) > 0 || !!x.allocation; }); return; }
    if (countFree(s)) {   // v1.58: The Find with no count designs
      el.innerHTML = '<b>' + n + '</b> ' + (n === 1 ? noun[0] : noun[1]) + ' \u00b7 up to ' + findMax() + (cw ? ' \u00b7 <b>too many</b>' : '');
      if (cw) el.classList.add('is-bad');
      return;
    }
    el.innerHTML = '<b>' + n + '</b> ' + (n === 1 ? noun[0] : noun[1]) + (ok.length ? ' \u00b7 takes ' + countWords(ok) : ' \u00b7 <b>no designs made for ' + esc(listLabel(s)) + '</b>') + (cw ? ' \u00b7 <b>no design for ' + n + '</b>' : '');
    if (cw || !ok.length) el.classList.add('is-bad');
  }
  function newListTile(n){
    var noun = LIST_NOUN[n.assetType] || ['item','items'], h = P.holds[n.key];
    return '<div class="ipp-list-tile ghost ipp-slot ipp-dirty ipp-slot--new' + (h ? ' ipp-slot--held' : '') + '" data-slot-key="' + esc(n.key) + '">' +
      '<span class="pos-tag">New</span>' +
      (h ? '<div class="ipp-list-title">' + esc(h.printTitle) + '</div><div class="ipp-list-count">New slot, print item goes in on Save</div>'
         : '<div class="ipp-list-count">New slot, no ' + esc(noun[1]) + ' yet</div><div class="ipp-list-why">Fill it after Save.</div>') + failLine(n.key) +
      '<div class="ipp-tile-actions">' + cancelLink(n.key, 'Cancel this new slot') + '</div></div>';
  }

  function secCount(key, list, filledFn){
    var el = IPP.q('[data-ipp-sec-count="' + key + '"]'); if (!el) return;
    if (!list.length) { el.innerHTML = '<span class="ipp-muted">No slots in this plan</span>'; return; }
    var f = list.filter(filledFn).length;
    el.innerHTML = '<b>' + list.length + '</b> slot' + (list.length === 1 ? '' : 's') + ' \u00b7 <b>' + f + '</b> filled';
  }
  function setMsg(html, kind){
    var m = byId('ipp_boardMsg'); if (!m) return;
    m.className = 'ipp-board-msg' + (kind ? ' ipp-board-msg--' + kind : '');
    m.innerHTML = html; m.hidden = !html;
  }

  function renderBoard(b){
    var group = { article:[], ad:[], 'text-ad':[], re:[], event:[], none:[], gr:[] };
    var artFlow = [];
    ((b && b.slots) || []).forEach(function(s){
      if (s.assetType === null || s.assetType === undefined) { group.none.push(s); return; }
      if (s.assetType === 'article') { group.article.push(s); artFlow.push(s); return; }
      if (s.assetType === 'other') {
        if (s.blockType === 'AT') artFlow.push(s);
        if (s.blockType === 'GR') group.gr.push(s);
        return;
      }
      if (group[s.assetType]) group[s.assetType].push(s);
    });
    var addsOf = function(t){ return P.adds.filter(function(a){ return a.assetType === t; }); };
    var filled = function(s){ return !!((s.asset && !s.asset.missing) || s.allocation); };   // v1.23: a held print item counts
    var listed = function(s){ return Number(s.listCount) > 0 || !!s.allocation; };

    keepScroll(function(){
      var at = byId(TILE_BOX.article);
      if (at) {
        var html = artFlow.filter(function(s){ return s.assetType === 'article'; }).map(articleTile).join('') +   // v1.40: no Around Town line here
          addsOf('article').map(newArticleTile).join('') + addTile('article');
        at.innerHTML = html || '<div class="ipp-sec-empty">No article slots in this plan.</div>';
      }
      // v1.13: ad slots are not drawn on the Picker (IA53, the Revenue tab).
      var txaBox = byId(TILE_BOX['text-ad']); if (txaBox) { txaBox.innerHTML = ''; txaBox.hidden = true; }   // v1.71: The Find is on Revenue (HC-P-PK71-1)
      [['re'],['event']].forEach(function(p){
        var t = p[0], el = byId(TILE_BOX[t]); if (!el) return;
        var html = group[t].map(function(s){ return (P.removes[s.id] || P.holds[s.id] || s.allocation || listBlocked(s)) ? listTile(s) : themeRow(s) + itemTiles(s); }).join('') + addsOf(t).map(newListTile).join('') + addTile(t);   // v1.44; theme row v1.57
        el.innerHTML = html;   // v1.12: the heading already says "No slots in this plan"
        el.hidden = !html;
      });
      var ut = byId('ipp_untypedList'), us = byId('ippCatUntyped');
      if (ut) ut.innerHTML = group.none.map(function(s){
        return '<div class="ipp-untyped-row">' + (s.blockType ? 'Block type ' + esc(s.blockType) : 'No block type') + '</div>';
      }).join('');
      if (us) us.hidden = !group.none.length;

      secCount('articles', group.article, filled);
      secListCount('re', group.re);        // v1.44
      secListCount('events', group.event);
      doneTick('re', group.re);
      doneTick('events', group.event);

      renderWaiting(b);   // v1.82: From the Asset Library, waiting to be placed
      renderCC();   // v1.37: the Content Controller, from the catalog
      var txaSec = IPP.q('[data-ipp-sec="txa"]'); if (txaSec) txaSec.setAttribute('hidden', '');   // v1.71: never shown here, even while the catalog still marks The Find editorial

      var warns = (b && b.meta && b.meta.warnings) || [];
      setMsg('', '');   // v1.67: the warnings live in the header's drop-down only (ipp-shell v1.30)
      var pinkN = pinkList().length, wtxt = warns.length ? plural(warns.length, ['data warning','data warnings']) : '';   // v1.69
      if (IPP.head) IPP.head('picker', { badge: infoBadge(), tone: (warns.length || pinkN) ? 'bad' : '',
        status: wtxt, lead: pinkN ? pinkN + ' to confirm' : '',   // v1.70: lead (ipp-shell v1.35) stays in front of the warnings count
        action: (pinkN && !LOCKED) ? { label: 'Keep all ' + pinkN, key: 'keepall' } : null,
        notes: warns.map(function(w){ return String(w); }), noun: ['data warning', 'data warnings'] });   // v1.63; v1.67 notes; v1.69 confirm
      paintLock();
    });
    renderShelf();   // v1.50: the right rail
    paintSavebar();
    if (SP.key) renderSlotPicker();
  }
  function redraw(){ if (BOARD && !P.saving) armNext(); if (BOARD) renderBoard(BOARD); else paintSavebar(); }   // v1.80: the Picker's own target follows the first open slot

  // ── lock (v1.23) ─────────────────────────────────────────
  // A locked plan keeps every line and dot; edits are hidden.
  function paintLock(){
    var lock = IPP.q('[data-ipp-al-lock]'), reload = IPP.q('[data-ipp-al-reload]');
    if (lock) lock.hidden = !LOCKED;
    if (reload) reload.hidden = LOCKED;
    var v = view(); if (v) v.classList.toggle('ipp-plan-locked', LOCKED);
  }

  // ── the shelf's refresh (was the rail's, v1.24) ───────────
  var SPIN_MS = 900;               // HC-P-IPP6-5
  function refreshAll(btn){
    var t0 = Date.now();
    if (btn) btn.classList.add('ipp-al-spin');
    var stop = function(){
      setTimeout(function(){ if (btn) btn.classList.remove('ipp-al-spin'); }, Math.max(0, SPIN_MS - (Date.now() - t0)));
    };
    loadAvail(true);   // v1.24: the articles too
    if (ARCH.facts || ARCH.tab === 'archives') { ARCH.stamp = ''; loadArchFacts(true); }   // v1.88
    if (IPP.board && typeof IPP.board.load === 'function') IPP.board.load({ fresh:true }).then(stop, stop);
    else stop();
  }

  // ── available assets (R2, IA14) ──────────────────────────
  function assetListBase(){ return String((window.PP_WEBHOOKS || {}).assetList || '').replace(/\/+$/, ''); }
  function titleAdminId(){ return (BOARD && BOARD.plan && BOARD.plan.titleAdminId) || IPP.tenant().titleAdminId || ''; }
  function loadAvail(fresh){
    var base = assetListBase(), ta = titleAdminId();
    if (!base) { AVAIL.error = 'The asset list address is not set on this page (PP_WEBHOOKS.assetList).'; renderShelf(); return; }
    if (!ta) { AVAIL.error = 'This plan has no title (TITLES-ADMIN) to list articles for.'; renderShelf(); return; }
    AVAIL.loading = true; AVAIL.error = ''; renderShelf();
    IPP.getJSON(base + '/list?type=article&title=' + encodeURIComponent(ta) + (fresh ? '&fresh=1' : ''))
      .then(function(j){
        AVAIL.loading = false;
        AVAIL.items = (j.items || []).filter(function(it){ return !it.isArchived; });
        AVAIL.titles = j.titles || []; AVAIL.truncated = !!j.truncated;
        renderShelf();
      }, function(e){
        AVAIL.loading = false; AVAIL.error = 'Could not read the publisher\u2019s articles: ' + ((e && e.message) || e);
        renderShelf();
      });
  }
  /* v1.50 — THE SHELF (RT-9b). This title's articles not in this issue,
     in three groups: 1 matches a print item on this plan (the article a
     print item already names, or the same name as a reserved tile's print
     title); 2 never used in an issue (not in BOARD.shelf.usedArticleIds);
     3 ran before. Newest first inside a group. An article saved in a slot
     of this plan is not listed; one waiting on a tile is listed gold. */
  var SHELF_GROUPS = [['match', 'Matches a print item on this plan'], ['fresh', 'Never used in an issue'], ['ran', 'Ran before']];   // HC-P-PK50-2
  /* v1.51 — the article's own issue references (HC-P-PK51-1). Returns ''
     when the article names no other issue, else a short reason. */
  function refOne(v){ v = Array.isArray(v) ? v[0] : v; return v && typeof v === 'object' ? String(v.id || '') : String(v || ''); }
  // v1.56 — every newsletter of this plan (each edition), as the board answers them.
  function planNewsletterIds(){
    var b = BOARD || {}, out = {};
    (((b.publish || {}).newsletters) || []).forEach(function(n){ if (n && n.id) out[String(n.id)] = 1; });
    (((b.splash || {}).newsletters) || []).forEach(function(n){ if (n && n.id) out[String(n.id)] = 1; });
    return out;
  }
  function planLabel(pid){   // v1.56: a plan's name and date from the /plans list, once it is read
    var ps = MOVE.plans || [];
    for (var i = 0; i < ps.length; i++) if (ps[i].id === pid) { var d = String(ps[i].date || '').slice(0, 10); return (ps[i].name || 'another plan') + (d ? ' \u00b7 ' + new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month:'short', day:'numeric' }) : ''); }
    return '';
  }
  function ensurePlans(){   // v1.56: the /plans list, read once for the shelf (Move to\u2026 shares it)
    if (MOVE.plans || MOVE.loading) return;
    var url = plansUrl(), ta = titleAdminId(); if (!url || !ta) return;
    MOVE.loading = true; MOVE.error = '';
    IPP.getJSON(url + (url.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta))
      .then(function(j){ MOVE.loading = false; MOVE.plans = j.plans || []; renderShelf(); if (SP.key && SP.mode === 'move') renderSlotPicker(); },
            function(e){ MOVE.loading = false; MOVE.error = 'Could not read this title\u2019s plans: ' + ((e && e.message) || e); if (SP.key && SP.mode === 'move') renderSlotPicker(); });
  }
  function ranBeforeWhy(f, used, id){
    var ran = String(f['ran-in-issue'] || '').trim();                              // v1.56, HC-P-S3-1: the backfilled legacy record
    var pp = refOne(f['publication-plan']), here = String((BOARD && BOARD.plan && BOARD.plan.id) || '');
    var nl = refOne(f['associated-newsletter']), mine = planNewsletterIds();
    if (ran) return 'Ran in issue ' + ran;                                           // HC-P-PK56-1
    if (used[id]) return 'In another issue';
    if (pp && pp !== here) { var lab = planLabel(pp); if (!lab) ensurePlans(); return lab ? 'In ' + lab : 'Assigned to another plan'; }
    if (nl && !mine[nl]) return 'In an earlier newsletter';
    return '';
  }
  function shelfRows(q){
    var byAlloc = {}, reserved = [];
    ((BOARD && BOARD.allocations) || []).forEach(function(a){
      if (a.asset) byAlloc[a.asset.id] = a;
      else if (canLink(a) && !P.links[a.id]) reserved.push(a);
    });
    var titleName = {}; (AVAIL.titles || []).forEach(function(t){ titleName[t.id] = t.name; });
    var used = {}; (((BOARD && BOARD.shelf) || {}).usedArticleIds || []).forEach(function(id){ used[id] = 1; });
    var mine = titleAdminId();
    q = String(q || '').trim().toLowerCase();
    var rows = (AVAIL.items || []).filter(function(it){
      if (savedSlotOf(it.id)) return false;   // in the issue
      var n = String((it.fieldData || {}).name || '');
      return !q || n.toLowerCase().indexOf(q) >= 0;
    }).map(function(it){
      var f = it.fieldData || {}, n = String(f.name || '');
      var match = null;
      for (var i = 0; i < reserved.length; i++) {
        if (n.trim() && String(reserved[i].printTitle || '').trim().toLowerCase() === n.trim().toLowerCase()) { match = reserved[i]; break; }
      }
      var t = f['associated-title']; t = Array.isArray(t) ? t[0] : t;
      var thumb = f['main-image-ulc-link---1-1-ratio'] || '';   // v1.83: no main-image fallback
      var alloc = byAlloc[it.id] || null, ran = ranBeforeWhy(f, used, it.id);   // v1.51
      return { id: it.id, name: n, match: match, alloc: alloc, thumb: thumb, ran: ran,
               group: (match || alloc) ? 'match' : (ran ? 'ran' : 'fresh'),
               title: (t && t !== mine) ? (titleName[t] || '') : '', at: String(it.lastUpdated || '') };
    });
    rows.sort(function(a, b){ return b.at.localeCompare(a.at); });
    return rows;
  }
  var AVAIL_BY_ID = {};
  function shelfHead(){
    var box = byId('ipp_shelfTarget'); if (!box) return;
    if (!SHELF.target) { box.hidden = true; box.innerHTML = ''; return; }
    var s = slotById(SHELF.target), al = SHELF.allocId ? allocById(SHELF.allocId) : null;
    var what = al ? 'Matching \u201c' + esc(al.printTitle || 'Untitled') + '\u201d' : (s && s.allocation ? 'Matching \u201c' + esc(heldTitle(s)) + '\u201d' : (addByKey(SHELF.target) ? 'Filling the new slot' : 'Filling an open slot'));
    box.hidden = false;
    box.innerHTML = '<span>' + what + '. <b>Pick an article below.</b></span><button type="button" class="ix-revert" data-ipp-untarget="' + esc(SHELF.target) + '">Cancel</button>';
  }
  function renderShelf(){
    var ls = listShelfSlot(); shelfWords(ls);   // v1.59
    var v0 = view(); if (v0) v0.classList.toggle('ipp-shelf-listmode', !!ls); v0.classList.remove('ipp-shelf-list');   // v1.62: the old name clashed with the shelf list's display:flex
    if (ls) { if (v0) v0.classList.remove('ipp-shelf-armed'); renderListShelf(ls); return; }
    var list = byId('ipp_shelfList'), q = byId('ipp_shelfQ'); shelfHead();
    var v = view(); if (v) v.classList.toggle('ipp-shelf-armed', !!SHELF.target);
    if (!list) return;
    if (q && q.value !== SHELF.q) q.value = SHELF.q;
    paintTabs();                                              // v1.88
    if (archTab()) { renderArchShelf(list); return; }
    if (AVAIL.error) { list.innerHTML = '<div class="ipp-al-empty ipp-al-empty--bad">' + esc(AVAIL.error) + '</div>'; return; }
    if (AVAIL.loading || !AVAIL.items) { list.innerHTML = '<div class="ipp-al-empty">Reading this title\u2019s articles\u2026</div>'; return; }
    var rows = shelfRows(SHELF.q), total = rows.length;
    AVAIL_BY_ID = {}; rows.forEach(function(r){ AVAIL_BY_ID[r.id] = r; });
    var html = SHELF_GROUPS.map(function(g){
      var items = rows.filter(function(r){ return r.group === g[0]; }); if (!items.length) return '';   // v1.51: no cap
      var gr = items;
      return '<div class="ipp-al-sec"><div class="ipp-al-sechead">' + esc(g[1]) + ' <span class="ipp-al-secn">' + gr.length + '</span></div>' +
        items.map(function(r){
          var wait = pendingKeyFor(r.id), sub = [];
          if (r.title) sub.push('<span class="ipp-al-cust">' + esc(r.title) + '</span>');
          if (r.alloc) sub.push('<span class="ipp-al-word ipp-al-word--match">Article for \u201c' + esc(r.alloc.printTitle || 'a print item') + '\u201d</span>');
          else if (r.match) sub.push('<span class="ipp-al-word ipp-al-word--match">Same name as \u201c' + esc(r.match.printTitle || 'a print item') + '\u201d</span>');
          else if (r.ran) sub.push('<span class="ipp-al-word">' + esc(r.ran) + '</span>');   // v1.51
          if (wait) sub.push('<span class="ipp-al-word ipp-al-word--gold">Goes in on Save</span>');
          var pickable = !!SHELF.target && !wait && !LOCKED && !P.saving;
          return '<div class="ipp-al-it' + (wait ? ' ipp-al-it--gold' : '') + (pickable ? ' ipp-al-it--pick' : '') + '"' + (pickable ? ' data-ipp-shelf-pick="' + esc(r.id) + '" role="button" tabindex="0"' : '') + '>' +
            '<div class="ipp-al-row"><div class="ipp-al-t">' + esc(r.name || 'Untitled') + '</div>' + (wait ? '<div class="ipp-al-act">' + cancelLink(wait, 'Cancel') + '</div>' : '') + '</div>' +
            (sub.length ? '<div class="ipp-al-sub">' + sub.join('<span class="ipp-al-dot">\u00b7</span>') + '</div>' : '') + '</div>';
        }).join('') + '</div>';
    }).join('');
    if (!total) html = '<div class="ipp-al-empty">' + (SHELF.q.trim() ? 'No article matches \u201c' + esc(SHELF.q) + '\u201d.' : 'Every article for this title is in this issue.') + '</div>';
    if (AVAIL.truncated) html = '<div class="ipp-al-empty ipp-al-empty--bad">This list is incomplete: the asset list stopped early. Refresh to try again.</div>' + html;
    keepScroll(function(){ list.innerHTML = html; });
  }

  // ── v1.88: FROM THE ARCHIVES (Scoping v0.2 R19 to R23) ────
  var ARCH_W = {   // HC-P-FTA-10
    hint: 'Click an empty slot, then pick an older story here. It runs as From the Archives.',
    search: 'Search this title’s older stories',
    lead: 'Stories created more than {n} weeks ago, newest first.',
    takeOff: 'Take off', takeOffWhy: 'Take this story off the Archives shelf for good',
    takenOff: 'Taken off the Archives shelf', undo: 'Undo',
    offLink: 'Taken off', offHead: 'Taken off the Archives shelf', putBack: 'Put back', back: 'Back to the shelf',
    offNone: 'Nothing has been taken off.', none: 'No older stories for this title yet.',
    firstRan: 'First ran in No. ', ranAgain: 'Ran as archive in No. ', made: 'Made ',
    tag: 'From the Archives', becomes: 'Becomes From the Archives on Save', unbecomes: 'Back to an ordinary story on Save',
    typeOnly: 'Only FA and TS stories can run as From the Archives.',
    reading: 'Reading the archive facts…',
    stampBusy: 'Drawing this title’s From the Archives tag…',
    stampDone: 'This title’s From the Archives tag is drawn and saved.',
    noAbbr: 'This title has no 3 Digit T-A Abbreviation on TITLES-ADMIN, so its stamp cannot be drawn, and Compile stops on an archive story. Fill it in, then Refresh here.',
    noColor: 'This title has no Secondary or Primary colour, so its From the Archives tag cannot be drawn, and Compile stops on an archive story. Set one, then Refresh here.'
  };
  var ARCH_TYPES = ['FA', 'TS'];                                  // HC-P-FTA-11 (ix-issue-data FTA.codes)
  var ARCH_DJ_ON = { treatment: 'archives' };                     // ix-issue-data FTA.treatment
  var ARCH_FONTS = 'https://fonts.googleapis.com/css2?family=';   // HC-P-FTA-13
  var ARCH = { tab: '', plan: '', ta: '', facts: null, loading: false, error: '', off: {}, on: {}, just: '', busy: {},
               showOff: false, stamp: '', stampWhy: '' };
  var ARCH_BY_ID = {};

  function archTab(){ return ARCH.tab === 'archives'; }
  function archTag(){ return '<span class="ipp-arch-tag">' + esc(ARCH_W.tag) + '</span>'; }
  // v1.89 — an archive tile's picture: black and white by its Uploadcare link, the tag on its top-left corner
  function archThumb(url, cls){
    var u = ucThumb(url);
    if (!u) return '<div class="' + cls + ' ipp-ghost-img ipp-arch-pic">' + archTag() + '</div>';
    var uc = /^https:\/\/([a-z0-9-]+\.)?(ucarecdn\.com|ucarecd\.net)\//.test(u) && /\/$/.test(u);   // v1.90: the plain ucarecdn.com address too
    return '<div class="' + cls + ' ipp-slot-thumb ipp-arch-pic' + (uc ? '' : ' ipp-arch-pic--filter') + '" style="background-image:url(&quot;' +
      esc(uc ? u + '-/grayscale/' : u) + '&quot;)">' + archTag() + '</div>';
  }
  function archTabKey(){ return 'ix.ipp.shelfTab.' + ARCH.plan; }
  function archOnBoard(){
    var pid = String((BOARD && BOARD.plan && BOARD.plan.id) || ''), ta = titleAdminId();
    if (pid !== ARCH.plan) {
      ARCH.plan = pid; ARCH.just = ''; ARCH.showOff = false;
      var t = ''; try { t = window.localStorage.getItem(archTabKey()) || ''; } catch (e) { t = ''; }
      ARCH.tab = t === 'archives' ? 'archives' : 'articles';
    }
    if (ta !== ARCH.ta) { ARCH.ta = ta; ARCH.facts = null; ARCH.error = ''; ARCH.stamp = ''; ARCH.stampWhy = ''; ARCH.off = {}; ARCH.on = {}; }
    if (archTab() && !ARCH.facts && !ARCH.loading) loadArchFacts(false);
  }
  function setArchTab(t){
    t = t === 'archives' ? 'archives' : 'articles';
    if (ARCH.tab === t) return;
    ARCH.tab = t; ARCH.just = ''; ARCH.showOff = false; SHELF.q = '';
    try { window.localStorage.setItem(archTabKey(), t); } catch (e) { /* this browser keeps no choice */ }
    if (t === 'archives') { if (!ARCH.facts && !ARCH.loading) loadArchFacts(false); else ensureStamp(); }
    renderShelf();
    var l = byId('ipp_shelfList'); if (l) l.scrollTop = 0;
  }
  function archFactsUrl(){
    var w = window.PP_WEBHOOKS || {};
    if (w.archiveFacts) return String(w.archiveFacts);
    var b = String(w.planBoard || '').split('?')[0];
    return b.indexOf('/plan-board') >= 0 ? b.replace('/plan-board', '/archive-facts') : '';
  }
  function loadArchFacts(fresh){
    var url = archFactsUrl(), ta = titleAdminId();
    if (!url) { ARCH.error = 'This page has no PP_WEBHOOKS.planBoard address, so the archive facts cannot be read.'; renderShelf(); return; }
    if (!ta) { ARCH.error = 'This plan has no title (TITLES-ADMIN) to read archive facts for.'; renderShelf(); return; }
    ARCH.loading = true; ARCH.error = ''; renderShelf();
    IPP.getJSON(url + (url.indexOf('?') < 0 ? '?' : '&') + 'title=' + encodeURIComponent(ta) + (fresh ? '&fresh=1' : ''))
      .then(function(j){
        ARCH.loading = false;
        if (!j || j.ok === false) { ARCH.error = 'Could not read the archive facts: ' + ((j && j.error) || 'no answer') + '.'; renderShelf(); return; }
        ARCH.facts = j; renderShelf(); if (archTab()) ensureStamp();
      }, function(e){
        ARCH.loading = false; ARCH.error = 'Could not read the archive facts: ' + ((e && e.message) || e) + '. Is ix-issue-data v1.0.253 deployed?';
        renderShelf();
      });
  }
  function archRules(){ var r = (ARCH.facts && ARCH.facts.rules) || {}; return { days: Number(r.shelfDays) > 0 ? Number(r.shelfDays) : 28, slug: r.notForReuse || 'not-for-reuse' }; }
  function archOff(it){
    if (ARCH.off[it.id]) return true;
    if (ARCH.on[it.id]) return false;
    return (it.fieldData || {})[archRules().slug] === true;
  }
  function archMade(it){ var t = Date.parse(String(it.createdOn || (it.fieldData || {})['created-on'] || '')); return isNaN(t) ? 0 : t; }
  function archDay(ms){ return ms ? new Date(ms).toLocaleDateString(undefined, { day:'numeric', month:'short', year:'numeric' }) : ''; }
  function archMonth(m){ var p = String(m || '').split(' '); return p.length === 2 ? p[0].slice(0, 3) + ' ' + p[1] : String(m || ''); }
  // every older story of this title not in this issue; off: the ones taken off
  function archRows(q, off){
    var cut = Date.now() - archRules().days * 86400000;
    var first = (ARCH.facts && ARCH.facts.firstRan) || {}, again = (ARCH.facts && ARCH.facts.ranAsArchive) || {};
    var titleName = {}; (AVAIL.titles || []).forEach(function(t){ titleName[t.id] = t.name; });
    var mine = titleAdminId();
    q = String(q || '').trim().toLowerCase();
    var rows = (AVAIL.items || []).filter(function(it){
      var made = archMade(it);
      if (!made || made > cut) return false;
      if (savedSlotOf(it.id)) return false;                             // in the issue
      if (!!off !== (archOff(it) && ARCH.just !== it.id)) return false; // a story just taken off stays put until the next thing you do
      var n = String((it.fieldData || {}).name || '');
      return !q || n.toLowerCase().indexOf(q) >= 0;
    }).map(function(it){
      var f = it.fieldData || {}, t = f['associated-title']; t = Array.isArray(t) ? t[0] : t;
      return { id: it.id, name: String(f.name || ''), thumb: f['main-image-ulc-link---1-1-ratio'] || '', made: archMade(it),
               first: first[it.id] || null, again: again[it.id] || null, title: (t && t !== mine) ? (titleName[t] || '') : '' };
    });
    rows.sort(function(a, b){ return b.made - a.made; });
    return rows;
  }
  function paintTabs(){
    var card = IPP.q('.ipp-shelf-card'); if (!card) return;
    Array.prototype.forEach.call(card.querySelectorAll('[data-ipp-shelf-tab]'), function(b){
      var on = b.getAttribute('data-ipp-shelf-tab') === (archTab() ? 'archives' : 'articles');
      b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var na = card.querySelector('[data-ipp-shelf-tabn="articles"]'), nr = card.querySelector('[data-ipp-shelf-tabn="archives"]');
    var ready = !!AVAIL.items && !AVAIL.loading;
    if (na) na.textContent = ready ? String(shelfRows('').length) : '';
    if (nr) nr.textContent = ready ? String(archRows('', false).length) : '';
  }
  function archSub(r){
    var sub = [];
    if (r.again) sub.push('<span>' + esc(ARCH_W.ranAgain + (r.again.issueNo || '?') + (r.again.month ? ' · ' + archMonth(r.again.month) : '')) + '</span>');
    if (r.first) sub.push('<span>' + esc(ARCH_W.firstRan + (r.first.issueNo || '?') + (r.first.month ? ' · ' + archMonth(r.first.month) : '')) + '</span>');
    else sub.push('<span class="ipp-al-word">' + esc(ARCH_W.made + archDay(r.made)) + '</span>');
    if (r.title) sub.push('<span class="ipp-al-cust">' + esc(r.title) + '</span>');
    return '<div class="ipp-al-sub">' + sub.join('<span class="ipp-al-dot">·</span>') + '</div>';
  }
  function archOffBtn(r){
    var busy = !!ARCH.busy[r.id];
    return '<button type="button" class="ipp-arch-off" data-ipp-arch-off="' + esc(r.id) + '" aria-label="' + esc(ARCH_W.takeOffWhy) + '" title="' + esc(ARCH_W.takeOffWhy) + '"' + (busy ? ' disabled' : '') + '>' +
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M5.6 5.6l12.8 12.8"></path></svg>' +
      (busy ? 'Saving…' : esc(ARCH_W.takeOff)) + '</button>';
  }
  function renderArchShelf(list){
    if (AVAIL.error) { list.innerHTML = '<div class="ipp-al-empty ipp-al-empty--bad">' + esc(AVAIL.error) + '</div>'; return; }
    if (AVAIL.loading || !AVAIL.items) { list.innerHTML = '<div class="ipp-al-empty">Reading this title’s articles…</div>'; return; }
    var html = '';
    if (ARCH.error) html += '<div class="ipp-al-empty ipp-al-empty--bad">' + esc(ARCH.error) + '</div>';
    else if (ARCH.loading && !ARCH.facts) html += '<div class="ipp-al-empty">' + esc(ARCH_W.reading) + '</div>';
    if (ARCH.stamp === 'busy') html += '<div class="ipp-arch-note">' + esc(ARCH_W.stampBusy) + '</div>';
    else if (ARCH.stampWhy) html += '<div class="ipp-arch-note ipp-arch-note--bad">' + esc(ARCH.stampWhy) + '</div>';
    else if (ARCH.stamp === 'done') html += '<div class="ipp-arch-note ipp-arch-note--ok">' + esc(ARCH_W.stampDone) + '</div>';
    ARCH_BY_ID = {};
    if (ARCH.showOff) {
      var offs = archRows(SHELF.q, true);
      offs.forEach(function(r){ ARCH_BY_ID[r.id] = r; });
      html += '<div class="ipp-arch-offhead"><span>' + esc(ARCH_W.offHead) + ' <span class="ipp-al-secn">' + offs.length + '</span></span>' +
        '<button type="button" class="ix-revert" data-ipp-arch-back>' + esc(ARCH_W.back) + '</button></div>';
      html += offs.length ? offs.map(function(r){
        var busy = !!ARCH.busy[r.id];
        return '<div class="ipp-al-it ipp-al-it--off"><div class="ipp-al-row"><div class="ipp-al-t">' + esc(r.name || 'Untitled') + '</div>' +
          '<div class="ipp-al-act"><button type="button" class="ix-revert" data-ipp-arch-on="' + esc(r.id) + '"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Saving…' : esc(ARCH_W.putBack)) + '</button></div></div>' + archSub(r) + '</div>';
      }).join('') : '<div class="ipp-al-empty">' + esc(ARCH_W.offNone) + '</div>';
      keepScroll(function(){ list.innerHTML = html; });
      return;
    }
    var rows = archRows(SHELF.q, false), offN = archRows('', true).length;
    rows.forEach(function(r){ ARCH_BY_ID[r.id] = r; });
    html += '<div class="ipp-arch-lead">' + esc(ARCH_W.lead.replace('{n}', String(Math.round(archRules().days / 7)))) + '</div>';
    html += rows.map(function(r){
      if (ARCH.just === r.id) {
        return '<div class="ipp-al-it ipp-al-it--taken"><div class="ipp-al-row"><div class="ipp-al-t">' + esc(r.name || 'Untitled') + '</div>' +
          '<div class="ipp-al-act"><button type="button" class="ix-revert" data-ipp-arch-undo="' + esc(r.id) + '"' + (ARCH.busy[r.id] ? ' disabled' : '') + '>' + esc(ARCH_W.undo) + '</button></div></div>' +
          '<div class="ipp-al-sub"><span class="ipp-al-word ipp-al-word--gold">' + esc(ARCH_W.takenOff) + '</span></div></div>';
      }
      var wait = pendingKeyFor(r.id);
      var pickable = !!SHELF.target && !wait && !LOCKED && !P.saving;
      var cls = 'ipp-al-it' + (wait ? ' ipp-al-it--gold' : '') + (r.again && !wait ? ' ipp-al-it--recent' : '') + (pickable ? ' ipp-al-it--pick' : '');
      var act = wait ? '<div class="ipp-al-act"><span class="ipp-al-word ipp-al-word--gold">Goes in on Save</span>' + cancelLink(wait, 'Cancel') + '</div>'
                     : '<div class="ipp-al-act">' + archOffBtn(r) + '</div>';
      return '<div class="' + cls + '"' + (pickable ? ' data-ipp-arch-pick="' + esc(r.id) + '" role="button" tabindex="0"' : '') + '>' +
        '<div class="ipp-al-row"><div class="ipp-al-t">' + esc(r.name || 'Untitled') + '</div>' + act + '</div>' + archSub(r) + '</div>';
    }).join('');
    if (!rows.length) html += '<div class="ipp-al-empty">' + (SHELF.q.trim() ? 'No older story matches “' + esc(SHELF.q) + '”.' : esc(ARCH_W.none)) + '</div>';
    html += '<button type="button" class="ipp-arch-offlink" data-ipp-arch-showoff>' + esc(ARCH_W.offLink) + ' (' + offN + ')</button>';
    if (AVAIL.truncated) html = '<div class="ipp-al-empty ipp-al-empty--bad">This list is incomplete: the asset list stopped early. Refresh to try again.</div>' + html;
    keepScroll(function(){ list.innerHTML = html; });
  }
  // Take off, Undo, Put back: the ARTICLES Switch "Not for reuse", saved at once (R20)
  function archReuse(id, notForReuse, after){
    if (!contentUrl()) { say('Can’t save: this page has no PP_WEBHOOKS.content address (ix-content). Nothing was sent.', 'err'); return; }
    ARCH.busy[id] = 1; renderShelf();
    memberToken().then(function(tok){
      return fetch(contentUrl() + '/articles/reuse', { method:'POST', credentials:'omit', ixLabel:'Archives shelf',
        headers:{ 'Authorization':'Bearer ' + tok, 'Content-Type':'application/json' },
        body: JSON.stringify({ articleId: id, notForReuse: notForReuse }) })
        .then(function(r){ return r.text().then(function(t){ var b = null; try { b = JSON.parse(t); } catch (e) { b = null; } return { status: r.status, body: b }; }); });
    }).then(function(a){
      delete ARCH.busy[id];
      var b = a.body || {};
      if (a.status !== 200 || !b.ok || b.notForReuse !== notForReuse) {
        say('Not saved: ' + ((b && b.error) || ('ix-content answered HTTP ' + a.status)) + '. Nothing changed on the story.', 'err'); renderShelf(); return;
      }
      if (notForReuse) { ARCH.off[id] = 1; delete ARCH.on[id]; } else { ARCH.on[id] = 1; delete ARCH.off[id]; }
      if (b.warning) say(b.warning, 'unverified');
      after(); renderShelf();
    }, function(e){
      delete ARCH.busy[id];
      say('Not saved: ' + ((e && e.message) || e), 'err'); renderShelf();
    });
  }
  function archClick(e){
    var tb = e.target.closest('[data-ipp-shelf-tab]');
    if (tb) { setArchTab(tb.getAttribute('data-ipp-shelf-tab')); return true; }
    if (!archTab() || listShelfSlot()) return false;
    var un = e.target.closest('[data-ipp-arch-undo]');
    if (un) { var uid = un.getAttribute('data-ipp-arch-undo'); archReuse(uid, false, function(){ ARCH.just = ''; }); return true; }
    var was = ARCH.just; ARCH.just = '';                                      // any other act ends the Undo
    var of = e.target.closest('[data-ipp-arch-off]');
    if (of) { var oid = of.getAttribute('data-ipp-arch-off'); archReuse(oid, true, function(){ ARCH.just = oid; }); return true; }
    var on = e.target.closest('[data-ipp-arch-on]');
    if (on) { archReuse(on.getAttribute('data-ipp-arch-on'), false, function(){}); return true; }
    if (e.target.closest('[data-ipp-arch-showoff]')) { ARCH.showOff = true; SHELF.q = ''; renderShelf(); return true; }
    if (e.target.closest('[data-ipp-arch-back]')) { ARCH.showOff = false; SHELF.q = ''; renderShelf(); return true; }
    var pk = e.target.closest('[data-ipp-arch-pick]');
    if (pk) {
      if (LOCKED || P.saving) return true;
      if (e.target.closest('[data-ipp-cancel]')) return false;
      pickForTarget(ARCH_BY_ID[pk.getAttribute('data-ipp-arch-pick')], { archive: true });
      ensureStamp();
      return true;
    }
    if (was) renderShelf();
    return false;
  }
  // The design-json the slot gets on Save: the stored one with the treatment set or cleared. { set } or { error } or {}.
  function archWrite(s, on){
    if (!s || s.assetType !== 'article') return {};
    if (!!s.archive === !!on) return {};
    if (!s.dj) return { error: 'the plan data is older than ix-issue-data v1.0.253, so From the Archives cannot be set. Reload once it is deployed' };
    if (!s.dj.ok) return { error: 'its design settings cannot be read, so From the Archives cannot be set' };
    var o = {}; try { o = String(s.dj.raw || '').trim() ? JSON.parse(s.dj.raw) : {}; } catch (e) { return { error: 'its design settings cannot be read' }; }
    if (on) o.treatment = ARCH_DJ_ON.treatment; else delete o.treatment;
    return { set: ['archJson', Object.keys(o).length ? JSON.stringify(o) : ''] };
  }

  // ── the stamp (R15, R23): drawn here in the title's fonts, stored in Uploadcare, recorded on TITLES-ADMIN ──
  function ensureStamp(){
    var f = ARCH.facts; if (!f || !f.stamp || f.stamp.current || ARCH.stamp === 'busy' || ARCH.stamp === 'done' || ARCH.stamp === 'bad') return;
    var p = f.stamp.parts || {}, up = f.upload || null;
    ARCH.stampWhy = '';
    var isTag = !!p.tag;   // v1.91: ix-issue-data v1.0.263+ hands the tag's parts
    if (isTag) { if (!p.tagBg) { ARCH.stampWhy = ARCH_W.noColor; renderShelf(); return; } }
    else {
      if (!p.abbr) { ARCH.stampWhy = ARCH_W.noAbbr; renderShelf(); return; }
      if (!p.color) { ARCH.stampWhy = ARCH_W.noColor; renderShelf(); return; }
    }
    if (!up || !up.publicKey || !up.base) { ARCH.stampWhy = 'The stamp cannot be stored: ' + ((up && up.missing && up.missing.join(', ')) || 'the upload settings were not answered (ix-issue-data v1.0.253)') + '.'; renderShelf(); return; }
    if (!contentUrl()) { ARCH.stampWhy = 'The stamp cannot be recorded: this page has no PP_WEBHOOKS.content address (ix-content).'; renderShelf(); return; }
    var fp = f.stamp.fp, ta = titleAdminId();
    ARCH.stamp = 'busy'; renderShelf();
    (isTag ? drawTag(p) : drawStamp(p)).then(function(blob){
      var fd = new FormData();
      fd.append('UPLOADCARE_PUB_KEY', up.publicKey); fd.append('UPLOADCARE_STORE', '1');
      fd.append('file', blob, (isTag ? 'archive-tag-' : 'archive-stamp-' + String(p.abbr).toLowerCase().replace(/[^a-z0-9]+/g, '') + '-') + fp + '.png');
      return fetch('https://upload.uploadcare.com/base/', { method:'POST', body: fd, ixLabel:'Uploadcare' })
        .then(function(r){ if (!r.ok) throw new Error('Uploadcare answered HTTP ' + r.status); return r.json(); });
    }).then(function(j){
      if (!j || !j.file) throw new Error('Uploadcare gave no file id');
      var link = String(up.base).replace(/\/?$/, '/') + j.file + '/';
      return memberToken().then(function(tok){
        return fetch(contentUrl() + '/titles-admin/archive-stamp', { method:'POST', credentials:'omit', ixLabel:'Archives stamp',
          headers:{ 'Authorization':'Bearer ' + tok, 'Content-Type':'application/json' },
          body: JSON.stringify({ taId: ta, file: link, fp: fp }) });
      }).then(function(r){ return r.json().catch(function(){ return null; }).then(function(b){ return { status: r.status, body: b }; }); });
    }).then(function(a){
      var b = a.body || {};
      if (a.status !== 200 || !b.ok || !b.stamp || b.stamp.fp !== fp) throw new Error((b && b.error) || ('ix-content answered HTTP ' + a.status));
      ARCH.stamp = 'done'; ARCH.stampWhy = '';
      loadArchFacts(true);
    }).catch(function(e){
      ARCH.stamp = 'bad'; ARCH.stampWhy = 'The From the Archives tag was not saved: ' + ((e && e.message) || e) + '. Compile stops on an archive story until it is. Refresh to try again.';
      renderShelf();
    });
  }
  // the title's font from Google Fonts, at the first weight it has of the ones asked (HC-P-FTA-13)
  function stampFont(family, weights){
    var fam = String(family || '').replace(/['"]/g, '').trim();
    if (!fam) return Promise.resolve({ family: 'sans-serif', weight: weights[0], ok: false });
    var plus = encodeURIComponent(fam).replace(/%20/g, '+');
    return weights.reduce(function(ch, w){
      return ch.then(function(got){
        if (got) return got;
        return fetch(ARCH_FONTS + plus + ':wght@' + w + '&display=block').then(function(r){
          if (!r.ok) return null;
          return r.text().then(function(css){
            var st = document.createElement('style'); st.setAttribute('data-ipp-stamp-font', fam + ' ' + w); st.textContent = css; document.head.appendChild(st);
            return document.fonts.load(w + ' 40px "' + fam + '"').then(function(){ return document.fonts.check(w + ' 40px "' + fam + '"') ? { family: fam, weight: w, ok: true } : null; });
          });
        }, function(){ return null; });
      });
    }, Promise.resolve(null)).then(function(got){
      if (!got) throw new Error('the font “' + fam + '” could not be read from Google Fonts, so the stamp would not be in the title’s own type');
      return got;
    });
  }
  // v1.91 · HC-P-FTA-12: the tag ("tag1", ix-issue-data FTA.stampDrawing), the same shape as the web tag, drawn at 4x
  function drawTag(p){
    return stampFont(p.fontUi, [700, 800, 600, 900, 400]).then(function(U){
      var K = 4, size = 12, track = 1.2, padX = 9, padTop = 6, padBot = 5, rad = 4;
      var words = Array.from(String(p.tag || ''));
      var m = document.createElement('canvas').getContext('2d'); if (!m) throw new Error('this browser cannot draw');
      m.font = U.weight + ' ' + (size * K) + 'px "' + U.family + '"';
      var widths = words.map(function(ch){ return m.measureText(ch).width; });
      var textW = widths.reduce(function(a, b){ return a + b; }, 0) + track * K * Math.max(0, words.length - 1);
      var cap = m.measureText('H'), capH = (cap.actualBoundingBoxAscent || size * K * 0.72);
      var W = Math.ceil(textW + 2 * padX * K), H = Math.ceil(capH + (padTop + padBot) * K + 2 * K);
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var c = cv.getContext('2d');
      var r = rad * K;
      c.fillStyle = String(p.tagBg);
      c.beginPath(); c.moveTo(r, 0); c.lineTo(W - r, 0); c.quadraticCurveTo(W, 0, W, r); c.lineTo(W, H - r); c.quadraticCurveTo(W, H, W - r, H);
      c.lineTo(r, H); c.quadraticCurveTo(0, H, 0, H - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.closePath(); c.fill();
      c.fillStyle = String(p.tagInk || '#FFFFFF'); c.font = m.font; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      var x = padX * K, y = (padTop + 1) * K + capH;
      words.forEach(function(ch, i){ c.fillText(ch, x, y); x += widths[i] + track * K; });
      return new Promise(function(res, rej){ cv.toBlob(function(b){ if (b) res(b); else rej(new Error('the tag picture could not be made')); }, 'image/png'); });
    });
  }
  // HC-P-FTA-12 (before v1.91): the drawing "v1", 128 units drawn at 512 px, the same shapes as the web stamp (older Data Workers)
  function drawStamp(p){
    return Promise.all([stampFont(p.fontDisplay, [700, 800, 600, 900, 400]), stampFont(p.fontUi, [800, 700, 900, 600, 400])]).then(function(ff){
      var D = ff[0], U = ff[1], col = String(p.color);
      var cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
      var c = cv.getContext('2d'); if (!c) throw new Error('this browser cannot draw');
      c.scale(4, 4); c.translate(64, 64); c.rotate(-11 * Math.PI / 180); c.translate(-64, -64);
      c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 62, 0, Math.PI * 2); c.fill();
      c.strokeStyle = col; c.lineWidth = 5; c.setLineDash([2.2, 2.6]); c.beginPath(); c.arc(64, 64, 60, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
      c.lineWidth = 1.6; c.beginPath(); c.arc(64, 64, 55, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(64, 64, 33, 0, Math.PI * 2); c.stroke();
      c.fillStyle = col;
      // the ring words, round the 43-unit circle from nine o'clock over the top, spread to 266 units
      c.font = U.weight + ' 8.6px "' + U.family + '"'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var chars = Array.from(String(p.ring || '')), widths = chars.map(function(ch){ return c.measureText(ch).width; });
      var total = widths.reduce(function(a, b){ return a + b; }, 0), gap = chars.length ? (266 - total) / chars.length : 0, at = 0;
      chars.forEach(function(ch, i){
        var mid = at + widths[i] / 2, phi = Math.PI + mid / 43;
        c.save(); c.translate(64 + 43 * Math.cos(phi), 64 + 43 * Math.sin(phi)); c.rotate(phi + Math.PI / 2); c.fillText(ch, 0, 0); c.restore();
        at += widths[i] + gap;
      });
      c.font = D.weight + ' 21px "' + D.family + '"'; c.fillText(String(p.abbr || ''), 64, 62);
      c.lineWidth = 1.2; c.beginPath(); c.moveTo(44, 69); c.lineTo(84, 69); c.stroke();
      c.font = U.weight + ' 7.5px "' + U.family + '"';
      var bc = Array.from(String(p.bottom || '')), bw = bc.map(function(ch){ return c.measureText(ch).width; });
      var bt = bw.reduce(function(a, b){ return a + b; }, 0) + 1.4 * Math.max(0, bc.length - 1), bx = 64 - bt / 2;
      c.textAlign = 'left'; bc.forEach(function(ch, i){ c.fillText(ch, bx, 80); bx += bw[i] + 1.4; });
      return new Promise(function(res, rej){ cv.toBlob(function(b){ if (b) res(b); else rej(new Error('the stamp picture could not be made')); }, 'image/png'); });
    });
  }

  // ── the panel (R4) ───────────────────────────────────────
  /* One popover, opened on a tile. v1.50: article slots fill from the
     shelf, so the panel has two modes left: 'list' (an Events or Real
     Estate slot picks its items) and 'move' (a note picks the plans it
     goes to). */
  function spEl(){
    var r = IPP.root(); if (!r) return null;
    var el = r.querySelector('.ipp-sp');
    if (el) return el;
    el = document.createElement('div');
    el.className = 'ipp-sp'; el.hidden = true;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Fill this list');
    r.appendChild(el);
    el.addEventListener('click', onSlotPickerClick);
    el.addEventListener('input', function(e){
      if (e.target.matches('[data-sp-q]')) { SP.q = e.target.value; renderSlotPicker(true); }
    });
    return el;
  }
  // v1.50 — the Move to… panel on a note tile: this title's other plans, a tick each
  function openMovePicker(key, tile){
    if (P.saving || LOCKED) return;
    var s = slotById(key); if (!s || !savedNote(s)) return;
    SP.key = key; SP.q = ''; SP.avail = false; SP.mode = 'move'; SP.allocId = '';
    MOVE.sel = {};
    var el = spEl(); if (!el) return;
    el.setAttribute('aria-label', 'Move this note to other plans');
    if (!MOVE.plans && !MOVE.loading) loadPlans();
    renderSlotPicker();
    el.hidden = false;
    placeSlotPicker(tile);
  }
  function loadPlans(){
    var url = plansUrl(), ta = titleAdminId();
    if (!url) { MOVE.error = 'The plans address is not known (PP_WEBHOOKS.plans or planBoard).'; renderSlotPicker(); return; }
    if (!ta) { MOVE.error = 'This plan has no title (TITLES-ADMIN) to list plans for.'; renderSlotPicker(); return; }
    MOVE.loading = true; MOVE.error = '';
    IPP.getJSON(url + (url.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta))
      .then(function(j){ MOVE.loading = false; MOVE.plans = j.plans || []; renderSlotPicker(); },
            function(e){ MOVE.loading = false; MOVE.error = 'Could not read this title\u2019s plans: ' + ((e && e.message) || e); renderSlotPicker(); });
  }
  function movePlanRows(){
    var me = BOARD && BOARD.plan ? BOARD.plan.id : '', today = new Date().toISOString().slice(0, 10);
    return (MOVE.plans || []).filter(function(p){ return p.id !== me && !p.locked && String(p.date || '').slice(0, 10) >= today; })
      .sort(function(a, b){ return String(a.date || '').localeCompare(String(b.date || '')) || String(a.name).localeCompare(String(b.name)); });
  }
  function renderMovePicker(el){
    var s = slotById(SP.key);
    if (!s || !savedNote(s)) { closeSlotPicker(); return; }
    var head = '<div class="ipp-sp-head"><b>Move this note to\u2026</b><button type="button" class="ix-revert ipp-sp-close" data-sp-close>Close</button></div>';
    var cur = '<div class="ipp-sp-cur">\u201c' + esc(noteSnip(savedNote(s))) + '\u201d</div>';
    var body;
    if (MOVE.error) body = '<div class="ipp-al-empty ipp-al-empty--bad">' + esc(MOVE.error) + '</div>';
    else if (MOVE.loading || !MOVE.plans) body = '<div class="ipp-al-empty">Reading this title\u2019s plans\u2026</div>';
    else {
      var rows = movePlanRows();
      body = rows.length ? '<div class="ipp-sp-list">' + rows.map(function(p){
        var d = String(p.date || '').slice(0, 10), when = d ? new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month:'short', day:'numeric' }) : '';
        return '<label class="ix-picker-option ipp-sp-opt ipp-sp-plan"><input type="checkbox" data-sp-plan="' + esc(p.id) + '"' + (MOVE.sel[p.id] ? ' checked' : '') + '>' +
          '<span class="ipp-sp-t">' + esc(p.name || 'Plan') + '</span>' + (when ? '<span class="ix-picker-option-meta">' + esc(when) + (p.open === false ? ' \u00b7 not open' : '') + '</span>' : '') + '</label>';
      }).join('') + '</div>' : '<div class="ipp-al-empty">No other unlocked plan for this title is dated today or later.</div>';
    }
    var n = Object.keys(MOVE.sel).filter(function(k){ return MOVE.sel[k]; }).length;
    var foot = '<div class="ipp-sp-foot"><span class="ipp-sp-note">Goes into each plan\u2019s lowest open article slot and leaves this one.</span>' +
      '<button type="button" class="ix-btn ix-btn--primary ipp-sp-move" data-sp-move' + (n ? '' : ' disabled') + '>Move' + (n ? ' to ' + plural(n, ['plan', 'plans']) : '') + '</button></div>';
    el.innerHTML = head + cur + body + foot;
  }
  function placeSlotPicker(tile){
    var el = spEl(); if (!el || el.hidden) return;
    var cssq = function(v){ return window.CSS && CSS.escape ? CSS.escape(v) : v; };
    tile = tile || IPP.q('[data-slot-key="' + cssq(SP.key) + '"]');
    if (!tile) { closeSlotPicker(); return; }
    var r = tile.getBoundingClientRect(), w = Math.min(360, window.innerWidth - 24);
    var left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12));
    var below = window.innerHeight - r.bottom - 16, above = r.top - 16;
    el.style.width = w + 'px';
    el.style.left = left + 'px';
    if (below >= 280 || below >= above) { el.style.top = (r.bottom + 6) + 'px'; el.style.bottom = 'auto'; el.style.maxHeight = Math.max(200, below) + 'px'; }
    else { el.style.top = 'auto'; el.style.bottom = (window.innerHeight - r.top + 6) + 'px'; el.style.maxHeight = Math.max(200, above) + 'px'; }
  }
  function closeSlotPicker(){
    SP.key = ''; SP.mode = 'list'; SP.allocId = ''; MOVE.sel = {};
    var r = IPP.root(); var el = r && r.querySelector('.ipp-sp');
    if (el) { el.hidden = true; el.innerHTML = ''; }
  }
  function spOption(o){
    return '<button type="button" class="ix-picker-option ipp-sp-opt" data-sp-pick="' + esc(o.ref) + '">' +
      '<span class="ipp-sp-t">' + esc(o.name || 'Untitled') + '</span>' +
      (o.meta ? '<span class="ix-picker-option-meta">' + o.meta + '</span>' : '') + '</button>';
  }
  // v1.14: an article saved in another slot is shown, not offered.
  function spOff(name, meta){
    return '<div class="ix-picker-option ipp-sp-opt ipp-sp-opt--off" aria-disabled="true">' +
      '<span class="ipp-sp-t">' + esc(name || 'Untitled') + '</span>' +
      '<span class="ix-picker-option-meta">' + meta + '</span></div>';
  }
  var SP_REFS = {};
  // v1.26 — the list panel for an Events or Real Estate slot
  function openListPicker(key, tile){
    if (P.saving) return;
    var s = slotById(key); if (!s) return;
    var why = listBlocked(s); if (why) { say(why, 'info'); return; }
    openListShelf(key, true);   // v1.59: the shelf, not a panel
  }
  /* v1.59 — the shelf fills a list block. */
  var LIST_SHELF = {   // HC-P-PK59-1
    'text-ad': { title:'Text Ads', hint:'Click a text ad to add it to The Find.', search:'Search by headline or business', list:'This title\u2019s text ads', none:'No other text ads for this title.' },   // v1.60
    event:     { title:'Events',   hint:'Click an event to add it.',              search:'Search this publisher\u2019s events', list:'The publisher\u2019s events', none:'No other fresh events for this publisher.',
                 undated:'No date set', undatedWhy:'Set a date in the Asset Library to use these.' },   // undated v1.64, HC-P-PK64-1
    re:        { title:'Listings', hint:'Click a listing to add it.',             search:'Search this publisher\u2019s listings', list:'The publisher\u2019s listings', none:'No other fresh listings for this publisher.' }
  };
  var SHELF_ART = null;   // the markup's own Articles words, read once
  function openListShelf(key, focus, light){
    if (P.saving) return;
    var s = slotById(key); if (!s || !s.list || s.assetType === 'text-ad') return;   // v1.71
    var why = listBlocked(s); if (why) { say(why, 'info'); return; }
    closeSlotPicker();
    SHELF.target = ''; SHELF.allocId = '';
    if (SHELF.list !== key) SHELF.q = '';
    SHELF.list = key;
    var src = listSrc(s.assetType);
    if (src && !src.items && !src.loading) loadList(s.assetType, false);
    if (light) {   // the theme box keeps its focus: repaint the shelf and the outline only
      renderShelf();
      var root = IPP.root(); if (root) {
        Array.prototype.forEach.call(root.querySelectorAll('.ipp-add-tile.ipp-slot--target[data-ipp-list-add]'), function(x){ x.classList.remove('ipp-slot--target'); });
        Array.prototype.forEach.call(root.querySelectorAll('.ipp-add-tile[data-ipp-list-add]'), function(x){ if (x.getAttribute('data-ipp-list-add') === key) x.classList.add('ipp-slot--target'); });
      }
    } else redraw();
    var l = byId('ipp_shelfList'); if (l) l.scrollTop = 0;
    if (focus) { var q = byId('ipp_shelfQ'); if (q) q.focus(); }
  }
  function clearList(draw){ if (!SHELF.list) return; SHELF.list = ''; SHELF.q = ''; armNext(); if (draw !== false) redraw(); }   // v1.79: arms on the way back
  function listShelfSlot(){
    var s = SHELF.list ? slotById(SHELF.list) : null;
    if (!s || !s.list || P.removes[s.id] || listBlocked(s)) { if (SHELF.list) { SHELF.list = ''; SHELF.q = ''; } return null; }
    return s;
  }
  function shelfWords(s){
    var card = IPP.q('.ipp-shelf-card'); if (!card) return;
    var h = card.querySelector('.ipp-al-title'), hint = card.querySelector('.ipp-shelf-hint'), q = byId('ipp_shelfQ');
    if (!SHELF_ART) SHELF_ART = { title: h ? h.textContent : 'Articles', hint: hint ? hint.textContent : '', search: q ? q.getAttribute('placeholder') : '' };
    var w = s ? (LIST_SHELF[s.assetType] || { title:'Items', hint:'', search:'Search' }) : (archTab() ? { title: SHELF_ART.title, hint: ARCH_W.hint, search: ARCH_W.search } : SHELF_ART);   // v1.88
    if (h && h.textContent !== w.title) h.textContent = w.title;
    if (hint && hint.textContent !== w.hint) hint.textContent = w.hint;
    if (q && q.getAttribute('placeholder') !== w.search) { q.setAttribute('placeholder', w.search); q.setAttribute('aria-label', w.search); }
  }
  function renderListShelf(s){
    var list = byId('ipp_shelfList'), q = byId('ipp_shelfQ'), box = byId('ipp_shelfTarget');
    var t = s.assetType, noun = LIST_NOUN[t] || ['item','items'], w = LIST_SHELF[t] || {}, src = listSrc(t);
    var ids = listIdsNow(s), saved = (s.list && s.list.ids) || [], inSaved = {}, inNow = {};
    saved.forEach(function(id){ inSaved[id] = 1; }); ids.forEach(function(id){ inNow[id] = 1; });
    var mx = maxCount(s), full = !!(mx && ids.length >= mx);
    if (box) { box.hidden = true; box.innerHTML = ''; }   // v1.60: no top line on a list shelf; the section shows count and limit
    if (q && q.value !== SHELF.q) q.value = SHELF.q;
    if (!list) return;
    if (src && src.error) { list.innerHTML = '<div class="ipp-al-empty ipp-al-empty--bad">' + esc(src.error) + '</div>'; return; }
    if (!src || !src.items) { list.innerHTML = '<div class="ipp-al-empty">Reading the publisher\u2019s ' + esc(noun[1]) + '\u2026</div>'; return; }
    var qq = String(SHELF.q || '').trim().toLowerCase();
    var rows = src.items.map(function(it){ return listItem(t, it); }).filter(function(r){
      if (inSaved[r.id]) return false;   // already in the block: its tile shows it
      if (!inNow[r.id] && (r.hide || r.archived || r.past || r.stale)) return false;
      return !qq || r.name.toLowerCase().indexOf(qq) >= 0 || String(r.where || '').toLowerCase().indexOf(qq) >= 0;
    });
    if (t === 'event') rows.sort(function(a, b){ return String(a.start).localeCompare(String(b.start)); });
    else if (t === 're') rows.sort(function(a, b){ return String(b.created).localeCompare(String(a.created)) || a.name.localeCompare(b.name); });   // v1.65, HC-P-PK65-1
    else rows.sort(function(a, b){ return a.name.localeCompare(b.name); });
    var wait = rows.filter(function(r){ return inNow[r.id]; }), rest = rows.filter(function(r){ return !inNow[r.id] && !r.undated; });
    var undated = rows.filter(function(r){ return !inNow[r.id] && r.undated; });   // v1.64, ruling 1A: shown, not pickable
    var row = function(r){
      var isWait = !!inNow[r.id], elsewhere = isWait ? '' : listElsewhere(s.id, r.id);
      var sub = [r.when, r.where].filter(Boolean).map(function(x){ return '<span class="ipp-al-cust">' + esc(x) + '</span>'; });
      if (r.flag) sub.push('<span class="ipp-al-word ipp-al-word--gold">' + esc(r.flag) + '</span>');
      if (elsewhere) sub.push('<span class="ipp-al-word">In ' + esc(elsewhere) + '</span>');
      if (isWait) sub.push('<span class="ipp-al-word ipp-al-word--gold">Goes in on Save</span>');
      var pickable = !isWait && !r.undated && !elsewhere && !full && !LOCKED && !P.saving;
      return '<div class="ipp-al-it' + (isWait ? ' ipp-al-it--gold' : '') + (pickable ? ' ipp-al-it--pick' : '') + '"' +
        (pickable ? ' data-ipp-list-pick="' + esc(r.id) + '" role="button" tabindex="0"' : '') + (full && !isWait ? ' style="opacity:.5"' : '') + '>' +
        '<div class="ipp-al-row"><div class="ipp-al-t">' + esc(r.name || 'Untitled') + '</div>' +
        (isWait && !LOCKED ? '<div class="ipp-al-act"><button type="button" class="ix-revert ipp-tile-cancel" data-ipp-list-unpick="' + esc(r.id) + '">Cancel</button></div>' : '') + '</div>' +
        (sub.length ? '<div class="ipp-al-sub">' + sub.join('<span class="ipp-al-dot">\u00b7</span>') + '</div>' : '') + '</div>';
    };
    var sec = function(head, items){ return items.length ? '<div class="ipp-al-sec"><div class="ipp-al-sechead">' + esc(head) + ' <span class="ipp-al-secn">' + items.length + '</span></div>' + items.map(row).join('') + '</div>' : ''; };
    var Noun = noun[1].replace(/^./, function(c){ return c.toUpperCase(); });
    var html = sec('Waiting for Save', wait) + sec(w.list || 'The publisher\u2019s ' + noun[1], rest);
    if (!wait.length && !rest.length) html = '<div class="ipp-al-empty">' + (qq ? 'Nothing matches \u201c' + esc(SHELF.q) + '\u201d.' : esc(w.none || 'No other ' + noun[1] + '.')) + '</div>';   // v1.64: before the undated section
    if (undated.length) html += '<div class="ipp-al-sec"><div class="ipp-al-sechead">' + esc(w.undated || 'No date set') + ' <span class="ipp-al-secn">' + undated.length + '</span></div>' +
      (w.undatedWhy ? '<div class="ipp-al-empty">' + esc(w.undatedWhy) + '</div>' : '') + undated.map(row).join('') + '</div>';   // v1.64
    var fn = freshNote(t);
    if (fn) html += '<div class="ipp-al-empty">' + esc(fn) + '</div>';
    if (src.truncated) html = '<div class="ipp-al-empty ipp-al-empty--bad">This list is incomplete: the asset list stopped early. Refresh to try again.</div>' + html;
    html = newLink(t) + html;   // v1.76
    keepScroll(function(){ list.innerHTML = html; });
  }
  /* v1.76 — "+ New event" / "+ New listing": the create form on the T-A page, in a new tab. HC-P-PK76-1/2. */
  var NEW_LINK = { event: { words:'+ New event', asf:'event' }, re: { words:'+ New listing', asf:'realestate' } };
  var NEW_OPENED = '';   // the list type whose create tab was opened; re-read when this tab is seen again
  function taPage(){
    var plan = BOARD && BOARD.plan;
    return (window.IPP_RETURN && window.IPP_RETURN.url) ? String(window.IPP_RETURN.url).split('#')[0].split('?')[0]
         : (plan && plan.titleSlug ? '/title-admin/' + plan.titleSlug : '');   // HC-P-IPP2-7
  }
  function newLink(t){
    var n = NEW_LINK[t], page = taPage(); if (!n || !page || LOCKED) return '';
    return '<div style="margin:0 0 10px"><a href="' + esc(page + '?asf_new=' + encodeURIComponent(n.asf)) + '" target="_blank" rel="noopener"' +
      ' data-ipp-list-new="' + esc(t) + '" style="font-size:13px;font-weight:600;color:inherit;text-decoration:underline;text-underline-offset:3px">' + esc(n.words) + '</a></div>';
  }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest && e.target.closest('[data-ipp-list-new]');
    if (a) NEW_OPENED = a.getAttribute('data-ipp-list-new') || '';
  }, true);
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState !== 'visible' || !NEW_OPENED) return;
    var t = NEW_OPENED; NEW_OPENED = '';
    loadList(t, true);   // the list only; picks waiting for Save are kept in their own state
  });
  function renderSlotPicker(keepInput){
    var el = spEl(); if (!el || !SP.key) return;
    if (SP.mode === 'move') { renderMovePicker(el); return; }   // v1.50
    closeSlotPicker();   // v1.59: lists fill from the shelf
  }
  function onSlotPickerClick(e){
    e.stopPropagation();
    if (e.target.closest('[data-sp-close]')) { closeSlotPicker(); return; }
    // v1.50 — Move to…: ticks, then Move
    if (SP.mode === 'move') {
      var cb = e.target.closest('[data-sp-plan]');
      if (cb) { MOVE.sel[cb.getAttribute('data-sp-plan')] = !!cb.checked; var mb = spEl().querySelector('[data-sp-move]'), n = Object.keys(MOVE.sel).filter(function(k){ return MOVE.sel[k]; }).length; if (mb) { mb.disabled = !n; mb.textContent = 'Move' + (n ? ' to ' + plural(n, ['plan', 'plans']) : ''); } return; }
      if (e.target.closest('[data-sp-move]')) {
        var ids = Object.keys(MOVE.sel).filter(function(k){ return MOVE.sel[k]; }), names = [];
        ids.forEach(function(id){ (MOVE.plans || []).forEach(function(p){ if (p.id === id) names.push(p.name || 'Plan'); }); });
        var mk = SP.key; closeSlotPicker();
        if (ids.length) setMove(mk, ids, names);
      }
      return;
    }
  }

  // ── print page ───────────────────────────────────────────
  function openPdf(btn){
    var url = btn.getAttribute('data-pdf'), page = Number(btn.getAttribute('data-pdf-page')) || 1;
    if (window.IxPdfPager && typeof window.IxPdfPager.open === 'function') {
      window.IxPdfPager.open({ url: url, page: page, title: btn.getAttribute('data-pdf-title') || '' });
      return;
    }
    window.open(url + '#page=' + page, '_blank', 'noopener');
  }

  // ── the save bar (R6) ────────────────────────────────────
  function savebarEl(){ var v = view(); return (v && IPP.q('.ipp-savebar', v)) || IPP.q('.ipp-savebar'); }
  function ensureSavebarActions(){
    var bar = savebarEl(); if (!bar) return null;
    var box = bar.querySelector('.ipp-board-actions');
    if (box) return box;
    box = document.createElement('span');
    box.className = 'ipp-board-actions';
    box.innerHTML = '<button type="button" class="ix-revert" data-ipp-cancel-all hidden>Cancel all</button>' +
      '<button type="button" class="ix-btn ix-btn--primary" data-ipp-save disabled>Save</button>';
    bar.appendChild(box);
    box.addEventListener('click', function(e){
      if (e.target.closest('[data-ipp-cancel-all]')) { cancelAll(); return; }
      if (e.target.closest('[data-ipp-save]')) saveBoard();
    });
    return box;
  }
  // v1.45 — list blocks whose waiting count has no design; Save stays off while any exist
  function listsBad(){
    var out = [];
    slots().forEach(function(s){
      if (!s.list || !P.lists[s.id] || P.removes[s.id]) return;
      var n = P.lists[s.id].ids.length; if (!n) return;
      var cw = countWhy(s, n); if (!cw) return;
      var label = (LIST_NOUN[s.assetType] || ['item','items'])[1].replace(/^./, function(c){ return c.toUpperCase(); }), ok = allowedCounts(listLabel(s));
      out.push(label + ': ' + n + ' has no design' + (ok.length ? ' (takes ' + countWords(ok) + ')' : ''));
    });
    return out;
  }
  function paintSavebar(){
    var bar = savebarEl(); if (!bar) return;
    var box = ensureSavebarActions();
    var c = pendingCounts(), parts = [];
    if (c.added)   parts.push(plural(c.added,   ['slot added','slots added']));
    if (c.removed) parts.push(plural(c.removed, ['slot removed','slots removed']));
    if (c.filled)  parts.push(plural(c.filled,  ['slot filled','slots filled']));
    if (c.emptied) parts.push(plural(c.emptied, ['slot emptied','slots emptied']));
    if (c.wplaced) parts.push(plural(c.wplaced, ['waiting row placed','waiting rows placed']));          // v1.82
    if (c.woff)    parts.push(plural(c.woff,    ['taken off this issue','taken off this issue']));
    if (c.linked)  parts.push(plural(c.linked,  ['print item matched','print items matched']));
    if (c.held)    parts.push(plural(c.held,    ['print item placed','print items placed']));   // v1.23
    if (c.listed)  parts.push(plural(c.listed,  ['list changed','lists changed']));
    if (c.done)    parts.push(plural(c.done,    ['Done tick changed','Done ticks changed']));   // v1.38
    if (c.noted)   parts.push(plural(c.noted,   ['note','notes']));                              // v1.50
    if (c.noteDel) parts.push(plural(c.noteDel, ['note deleted','notes deleted']));
    if (c.moved)   parts.push(plural(c.moved,   ['note moved','notes moved']));
    if (c.themed)  parts.push(plural(c.themed,  ['theme','themes']));                            // v1.57
    if (c.kept)    parts.push(plural(c.kept,    ['copy kept','copies kept']));                   // v1.69
    var text = P.saving ? 'Saving ' + plural(c.total, ['write','writes']) + '\u2026'
      : (c.total ? plural(c.total, ['write','writes']) + ' waiting: ' + parts.join(', ') : 'No unsaved changes');
    var lb = P.saving ? [] : listsBad();                                   // v1.45
    if (lb.length) text += ' \u00b7 Save is off: ' + lb.join('; ');
    var stat = bar.querySelector('.stat'); if (stat) stat.textContent = text;
    bar.classList.toggle('ipp-savebar--bad', lb.length > 0);
    bar.classList.toggle('ipp-dirty', c.total > 0);
    bar.classList.toggle('saving', !!P.saving);
    if (box) {
      var save = box.querySelector('[data-ipp-save]'), all = box.querySelector('[data-ipp-cancel-all]');
      if (save) { save.disabled = !c.total || P.saving || lb.length > 0; save.title = lb.length ? lb.join('; ') : ''; save.textContent = P.saving ? 'Saving\u2026' : (c.total ? 'Save ' + plural(c.total, ['change','changes']) : 'Save'); }
      if (all) all.hidden = !c.total || P.saving;
    }
  }

  /* ════════════════════════════════════════════════════════════
     SAVE — ix-content (v1.77, Content Home S7)
     One Save sends ONE NL-BLOCKS batch to POST {PP_WEBHOOKS.content}/nl-blocks/batch:
       creates (new slots here, then new slots Move to… makes on other plans),
       one update per row (rows on other plans first, then this plan's rows, then the slots a move empties),
       deletes (Remove, and the loose row an article came from).
     Every update and delete carries the version /plan-board read. The slugs come from /plan-board
     (blockFields, accepts.article, adFields.approval), never from this file. More than 50 ops go in
     batches of 50, in order. Then ONE ALLOCATIONS batch to POST /allocations/batch: Match links, then the
     print items an emptied slot frees (only where the echoed row shows the article left).
     A stale row anywhere refuses the whole NL-BLOCKS batch and nothing is sent: the page re-reads, keeps
     every change, marks the row, and the user saves again. Sent, released or held: the Worker's sentence.
     Every value is judged from the row ix-content echoes (TOAST-TRUTH); the fresh read then decides green.
     ════════════════════════════════════════════════════════════ */
  var BATCH_MAX = 50;                                   // HC-P-PK77-2 (ix-content BATCH_MAX, HC-P-CH3-2)
  var STALE_LINE = 'Changed elsewhere. Look it over, then Save again.';   // S6 ruling 3, words kept (HC-P-L62-5)
  function contentUrl(){ return String((window.PP_WEBHOOKS || {}).content || '').replace(/\/+$/, ''); }   // HC-P-L62-1
  function bfSlug(k){ return (BOARD && BOARD.blockFields && BOARD.blockFields[k]) || ''; }
  function afSlug(k){ return (BOARD && BOARD.allocFields && BOARD.allocFields[k]) || ''; }
  function verOfRow(id){ var s = slotById(id) || looseById(id); return (s && Number.isInteger(s.version)) ? s.version : null; }
  function verOfAlloc(id){ var a = allocById(id); return (a && Number.isInteger(a.version)) ? a.version : null; }
  function versionWhy(kind){
    var v = BOARD && BOARD.meta && BOARD.meta.versions;
    if (kind === 'alloc') return (v && v.allocations && v.allocations.why) || 'the plan data carries no print item versions (it needs ix-issue-data v1.0.180 or later)';
    return (v && v.why) || 'the plan data carries no row versions (it needs ix-issue-data v1.0.176 or later with its D1 binding)';
  }
  function sayHead(head, detail, kind){
    if (window.IxToast && typeof window.IxToast.show === 'function') { window.IxToast.show(head, kind, { detail: detail, key: 'ipp-picker:save' }); return; }
    say(head + '. ' + detail, kind);
  }
  function memberToken(){
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the save cannot be signed. Nothing was sent.'));
    return Promise.resolve(ms.getMemberCookie()).then(function(t){
      if (!t) throw new Error('You are not signed in (no Memberstack login on this page). Nothing was sent.');
      return t;
    });
  }
  function postBatch(route, ops, tok, label){
    return fetch(contentUrl() + route, {
      method:'POST', credentials:'omit', ixLabel: label,
      headers:{ 'Authorization':'Bearer ' + tok, 'Content-Type':'application/json' },
      body: JSON.stringify({ taId: (BOARD && BOARD.plan && BOARD.plan.titleAdminId) || '', ops: ops })
    }).then(function(r){
      return r.text().then(function(t){ var b = null; try { b = JSON.parse(t); } catch (e) { b = null; } return { status: r.status, body: b }; });
    });
  }
  // Batches of BATCH_MAX in order. The first refused batch stops the rest. results[i] lines up with ops[i].
  function sendAll(route, ops, label){
    var out = { results: [], sentAny: false, refusal: null }, chunks = [];
    for (var i = 0; i < ops.length; i += BATCH_MAX) chunks.push(ops.slice(i, i + BATCH_MAX));
    return memberToken().then(function(tok){
      return chunks.reduce(function(chain, ch, ci){
        return chain.then(function(){
          var at = ci * BATCH_MAX;
          if (out.refusal) { ch.forEach(function(_, k){ out.results[at + k] = { error: 'not sent: an earlier batch was refused' }; }); return; }
          return postBatch(route, ch, tok, label).then(function(a){
            var b = a.body || {}, rs = Array.isArray(b.results) ? b.results : [];
            ch.forEach(function(_, k){ out.results[at + k] = rs[k] || null; });
            if (rs.some(function(r){ return r && r.sent; })) out.sentAny = true;
            if (a.status === 200 || a.status === 207) return;
            out.refusal = {
              status: a.status,
              error: (b && typeof b.error === 'string' && b.error.trim()) ? b.error.trim() : ('ix-content answered HTTP ' + a.status + '.'),
              stale: rs.some(function(r){ return r && r.stale; }),
              lock: !!(b.released || b.hold || b.issueSent)
            };
          }, function(e){
            out.sentAny = true;                          // no clear answer: it may have landed, so the fresh read decides
            out.refusal = { status: 0, error: 'ix-content gave no answer (' + ((e && e.message) || 'the request failed') + '). The fresh read shows what landed.' };
          });
        });
      }, Promise.resolve());
    }).then(function(){ return out; }, function(e){
      out.refusal = { status: 0, error: (e && e.message) || 'the save could not be signed' };
      return out;
    });
  }
  // the value Webflow stored, compared with what was sent (TOAST-TRUTH)
  function normV(v){ if (v === false || v == null || v === '') return ''; if (Array.isArray(v)) return v.slice().sort().join(','); return String(v).trim(); }
  var CHECK_WORD = { article:'the article', allocation:'the print item', note:'the note', design:'the design', designJson:'the list',
                     listDone:'the Done tick', approval:'the answer to the clone', type:'the type', slotKey:'the slot key', position:'the position',
                     archJson:'the From the Archives setting' };   // HC-P-PK77-3; archJson v1.88

  // v1.69 — answers to a clone are worked out against the plan as it is NOW: read it fresh first.
  function saveBoard(){
    if (P.saving) return;
    if (!pendingCounts().total) return;
    if (!tokPlan().length || !(IPP.board && IPP.board.load)) { doSaveBoard(); return; }
    P.saving = true; paintSavebar();
    IPP.board.load({ fresh:true }).then(function(){
      P.saving = false;
      if (!pendingCounts().total) { redraw(); say('Nothing left to save: those items were already answered.', 'info'); return; }
      doSaveBoard();
    }, function(e){ P.saving = false; redraw(); say('Can\u2019t save: the plan could not be read fresh first (' + ((e && e.message) || e) + '). Nothing was sent.', 'err'); });
  }
  function doSaveBoard(){
    if (P.saving) return;
    var c = pendingCounts(); if (!c.total) return;
    if (LOCKED) { say('Can\u2019t save: this plan is locked. Nothing was sent.', 'err'); return; }   // v1.23
    if (!contentUrl()) { say('Can\u2019t save: this page has no PP_WEBHOOKS.content address (ix-content). Nothing was sent.', 'err'); return; }   // v1.77
    if (!BOARD || !BOARD.plan) { say('Can\u2019t save: the plan has not been read yet.', 'err'); return; }
    if (!BOARD.plan.titleAdminId) { say('Can\u2019t save: the plan data has no title id. Nothing was sent.', 'err'); return; }
    var lfield = linkField();
    if (c.records && !lfield) { say('Can\u2019t save: the plan data does not name the print item\u2019s article field (linkFields, Data Worker v1.0.13). Nothing was sent.', 'err'); return; }
    var plan = BOARD.plan, wi = BOARD.writeIds || { assetType:{}, blockType:{} };
    var articleField = acceptsField('article');
    var needsHeld = Object.keys(P.holds).length > 0 || Object.keys(P.clears).some(function(k){ var s0 = slotById(k); return s0 && s0.allocation; });
    if (needsHeld && !allocField()) { say('Can\u2019t save: the plan data does not name the tile field for print items (blockFields, Data Worker v1.0.16). Nothing was sent.', 'err'); return; }
    // every slug a Save may use, named by the plan data (ix-issue-data v1.0.180)
    var SL = { plan: bfSlug('plan'), name: bfSlug('name'), slotKey: bfSlug('slotKey'), position: bfSlug('position'), type: bfSlug('type'),
               assetType: bfSlug('assetType'), design: bfSlug('design'), designJson: bfSlug('designJson'), allocation: bfSlug('allocation'),
               note: bfSlug('note'), listDone: bfSlug('listDone'), approval: approvalField(),
               article: (articleField && articleField !== 'list') ? articleField : '',
               archJson: bfSlug('designJson') };   // v1.88: an article slot's design-json, for the archive treatment
    var hasType = function(label){ return !!(wi.blockType || {})[label]; };

    // v1.50 — notes: typed, deleted, cleared under a fill (RT-7a), moved (copied to other plans, then cleared here)
    var noteFills = [], noteClears = [], moves = [];
    Object.keys(P.notes).forEach(function(k){
      if (!noteDirty(k) || !slotById(k)) return;
      var txt = noteWire(P.notes[k].text);
      if (txt) noteFills.push({ key:'note:' + k, slotKey:k, row:k, note:true, text:txt, op:{ assetId:txt }, sets:[['note', txt]] });
      else if (savedNote(slotById(k))) noteClears.push({ key:'notedel:' + k, slotKey:k, row:k, note:true, op:{}, sets:[['note', '']] });
    });
    Object.keys(P.noteDels).forEach(function(k){ if (slotById(k)) noteClears.push({ key:'notedel:' + k, slotKey:k, row:k, note:true, op:{}, sets:[['note', '']] }); });
    Object.keys(P.fills).concat(Object.keys(P.holds)).forEach(function(k){   // RT-7a: an article or print item into a noted slot takes the note off, silently
      var ns = slotById(k); if (!ns || !savedNote(ns) || P.noteDels[k]) return;
      noteClears.push({ key:'notecl:' + k, slotKey:k, row:k, note:true, quiet:true, op:{}, sets:[['note', '']] });
    });
    Object.keys(P.moves).forEach(function(k){ var ms = slotById(k); if (ms && savedNote(ms)) moves.push({ slotKey:k, text:noteWire(savedNote(ms)), planIds:P.moves[k].planIds.slice(), names:P.moves[k].names.slice() }); });
    var boardBase = String((window.PP_WEBHOOKS || {}).planBoard || '');
    if (moves.length && !boardBase) { say('Can\u2019t save: this page has no PP_WEBHOOKS.planBoard address, so the other plans cannot be read for Move to\u2026. Nothing was sent.', 'err'); return; }

    // v1.26 — lists, now one field (design-json) of the row's update; v1.38: the count's design goes with it
    var listW = [], listErr = '', designW = [];
    Object.keys(P.lists).forEach(function(k){
      var ls = slotById(k);
      if (!ls) { listErr = 'a waiting list belongs to a slot that is no longer on the plan'; return; }
      var bw = listBlocked(ls); if (bw) { listErr = slotName(k) + ': ' + bw; return; }
      var n = P.lists[k].ids.length;
      var cw = countWhy(ls, n); if (cw) { listErr = slotName(k) + ': ' + cw; return; }
      if (n && !countFree(ls)) {   // v1.58: a Find with no count designs keeps the design chosen on Layout
        var d = designForCount(ls, n); if (d.why) { listErr = slotName(k) + ': ' + d.why; return; }
        if (ls.design !== d.id) designW.push({ key:'design:' + k, slotKey:k, row:k, design:true, name:d.name, op:{ assetId:d.id }, sets:[['design', d.id]] });
      } else if (!n && !countFree(ls) && ls.design) designW.push({ key:'design:' + k, slotKey:k, row:k, design:true, clear:true, op:{}, sets:[['design', null]] });
      try { var js = listJson(ls, P.lists[k].ids, themePending(k)); listW.push({ key:'list:' + k, slotKey:k, row:k, ids:P.lists[k].ids.slice(), json:js, theme: themePending(k), sets:[['designJson', js]] }); }
      catch (e) { listErr = slotName(k) + ': its design settings cannot be read'; }
    });
    Object.keys(P.themes || {}).forEach(function(k){   // v1.57 — a theme change whose list did not change
      if (P.lists[k] || !themeDirty(k)) return;
      var ls = slotById(k);
      if (!ls || !isFind(ls)) { listErr = 'a waiting theme belongs to a block that is no longer on the plan'; return; }
      var ids = listIdsNow(ls);
      try { var js2 = listJson(ls, ids, themePending(k)); listW.push({ key:'list:' + k, slotKey:k, row:k, ids:ids, json:js2, theme: themePending(k), themeOnly:true, sets:[['designJson', js2]] }); }
      catch (e) { listErr = slotName(k) + ': its design settings cannot be read'; }
    });
    if (listErr) { say('Can\u2019t save: ' + listErr + '. Nothing was sent.', 'err'); return; }
    // v1.38 — Done ticks
    var dones = [];
    Object.keys(P.done).forEach(function(k){
      if (!slotById(k)) return;
      dones.push({ key:'done:' + k, slotKey:k, row:k, on: !!P.done[k].on, sets:[['listDone', !!P.done[k].on]] });
    });
    // v1.69 — the clone answers, now a field of the row's own update
    var TOKW = tokPlan();
    TOKR = { labels:[], kept:0 };
    var toks = TOKW.map(function(t){ return { key:t.key, slotKey:t.slotKey, row:t.slotKey, tok:true, keeps:t.keeps, rest:t.rest, sets:[['approval', t.rest.join(',')]] }; });

    var creates = [], fills = [], clears = [], dels = [], links = [], soft = [], typeNotes = [];
    Object.keys(P.links).forEach(function(k){
      // v1.18: paired = made with a fill on this Save, so not a change of its own in the count
      links.push({ key:'link:' + k, allocId:k, asset:P.links[k].asset, paired: !!(P.links[k].withFill && pendingKeyFor(P.links[k].asset.id)),
                   op:{ assetId:P.links[k].asset.id } });
    });
    var addFails = {};
    P.adds.forEach(function(a){
      var f = P.fills[a.key], h = P.holds[a.key];
      var at = (wi.assetType || {})[a.assetType], bt = a.blockType ? (wi.blockType || {})[a.blockType] : '';
      if (!at) { addFails[a.key] = 'no option id for asset type \u201c' + a.assetType + '\u201d (plan data writeIds)'; return; }
      if (a.blockType && !bt) { addFails[a.key] = 'no option id for block type \u201c' + a.blockType + '\u201d'; return; }
      if (f && !SL.article) { addFails[a.key] = 'this slot type cannot hold an article'; return; }
      var sk = 'slot-' + a.position;
      var sets = [['plan', plan.id], ['name', (plan.name || 'Plan') + '-b' + a.position], ['slotKey', sk], ['position', a.position], ['assetType', at]];
      if (bt) sets.push(['type', bt]);
      if (a.designId) sets.push(['design', a.designId]);   // v1.31
      if (f) sets.push(['article', f.asset.id]); else if (h) sets.push(['allocation', h.allocId]);   // v1.23
      if (f && f.archive) sets.push(['archJson', JSON.stringify(ARCH_DJ_ON)]);                      // v1.88
      creates.push({ key:a.key, row:a.key, create:true, fill:f || null, hold:(!f && h) ? h : null, op:{ position:a.position, slotKey:sk, assetId: f ? f.asset.id : (h ? h.allocId : sk) }, sets:sets });
    });
    if (Object.keys(addFails).length) {
      Object.keys(addFails).forEach(function(k){ P.fails[k] = addFails[k]; });
      redraw(); say('Can\u2019t save: ' + Object.keys(addFails).map(function(k){ return slotName(k) + ' (' + addFails[k] + ')'; }).join('; ') + '. Nothing was sent.', 'err'); return;
    }
    if (!SL.article && Object.keys(P.fills).some(function(k){ return !addByKey(k); })) { say('Can\u2019t save: the plan data does not say which field holds an article. Nothing was sent.', 'err'); return; }
    var archErr = '';
    Object.keys(P.fills).forEach(function(k){
      if (addByKey(k)) return;
      var fsets = [['article', P.fills[k].asset.id]], aj = archWrite(slotById(k), !!P.fills[k].archive);   // v1.88
      if (aj.error) { archErr = slotName(k) + ': ' + aj.error; return; }
      if (aj.set) fsets.push(aj.set);
      fills.push({ key:k, row:k, fill:P.fills[k], op:{ assetId:P.fills[k].asset.id }, sets:fsets });
    });
    Object.keys(P.holds).forEach(function(k){   // v1.23: a print item into a saved tile
      if (addByKey(k)) return;
      fills.push({ key:k, row:k, hold:P.holds[k], op:{ assetId:P.holds[k].allocId }, sets:[['allocation', P.holds[k].allocId]] });
    });
    Object.keys(P.clears).forEach(function(k){   // v1.23: emptying a tile clears its article, its print item, or both
      var s2 = slotById(k);
      if (!s2 || s2.asset) {
        var csets = [['article', null]], cj = archWrite(s2, false);   // v1.88: an emptied archive slot loses the treatment
        if (cj.error) { archErr = slotName(k) + ': ' + cj.error; return; }
        if (cj.set) csets.push(cj.set);
        clears.push({ key:k, slotKey:k, row:k, op:{}, sets:csets });
      }
      if (s2 && s2.allocation) clears.push({ key:'hc:' + k, slotKey:k, row:k, held:true, op:{}, sets:[['allocation', '']] });
    });
    if (archErr) { say('Can\u2019t save: ' + archErr + '. Nothing was sent.', 'err'); return; }
    // a move empties the old slot; sent after every other row of this plan, so a refused fill stops it
    fills.concat(creates).forEach(function(it){
      var f = it.fill; if (!f || !f.srcSlot) return;
      if (P.fills[f.srcSlot] || P.removes[f.srcSlot] || P.clears[f.srcSlot]) return;
      clears.push({ key:f.srcSlot, slotKey:f.srcSlot, row:f.srcSlot, late:true, moveOf:it.key, op:{}, sets:[['article', null]] });
    });
    designW.forEach(function(d){ if (d.clear) clears.push(d); else fills.push(d); });   // v1.38
    noteFills.forEach(function(n){ fills.push(n); });                                   // v1.50
    noteClears.forEach(function(n){ clears.push(n); });
    // v1.34 — a filled slot takes its article's type, and loses a design of another type (same row, same update)
    fills.forEach(function(it){
      if (!it.fill) return;
      var s3 = slotById(it.key), t3 = artTypeOf(it.fill.asset.id).type;
      if (!s3 || !t3) return;                                       // no Section: the slot stays as it is
      if (upLabel(s3.blockType) !== t3) {
        var h3 = (wi.blockType || {})[t3];
        if (!h3) typeNotes.push(slotName(it.key) + ': no option id for block type ' + t3);
        else soft.push({ key:'type:' + it.key, slotKey:it.key, row:it.key, note:'the slot\u2019s type did not save', sets:[['type', h3]] });
      }
      if (s3.design && !designFits(s3.design, t3)) soft.push({ key:'dc:' + it.key, slotKey:it.key, row:it.key, note:'the old design was not cleared', sets:[['design', null]] });
    });
    // v1.34 — an emptied article slot loses its type and its design
    clears.forEach(function(it){
      if (it.held || it.note || it.design) return;
      var s4 = slotById(it.row); if (!s4 || s4.assetType !== 'article') return;
      if (P.fills[it.row] || P.holds[it.row]) return;                 // something else goes in
      if (s4.blockType) soft.push({ key:'untype:' + it.row, slotKey:it.row, row:it.row, late:it.late, note:'the slot\u2019s type was not cleared', sets:[['type', null]] });
      if (s4.design) soft.push({ key:'dc:' + it.row, slotKey:it.row, row:it.row, late:it.late, note:'the old design was not cleared', sets:[['design', null]] });
    });
    Object.keys(P.removes).forEach(function(k){ dels.push({ key:k, row:k, op:{ id:k } }); });
    fills.concat(creates).forEach(function(it){
      if (it.fill && it.fill.srcLoose) dels.push({ key:'loose:' + it.fill.srcLoose, row:it.fill.srcLoose, ofKey:it.key, op:{ id:it.fill.srcLoose } });
    });

    // v1.20: articles leaving this plan, and the print items they free (sent after, from the echoed rows)
    var leaving = {}, outgoing = [];
    clears.forEach(function(it){ if (it.held || it.note || it.design) return; var s0 = slotById(it.row); if (s0 && s0.asset) { leaving[it.row] = 1; outgoing.push({ key:it.key, slot:it.row, assetId:s0.asset.id }); } });
    fills.forEach(function(it){ if (!it.fill) return; var s1 = slotById(it.key); if (s1 && s1.asset && s1.asset.id !== it.op.assetId) { leaving[it.key] = 1; outgoing.push({ key:it.key, slot:it.key, assetId:s1.asset.id }); } });
    var frees = [], freeErr = '', seenFree = {};
    outgoing.forEach(function(o){
      var f = freeFor(o.assetId, leaving); if (!f) return;
      if (f.error) { freeErr = f.error; return; }
      if (seenFree[f.op.id]) return; seenFree[f.op.id] = 1;
      frees.push({ key:'free:' + f.op.id, slotKey:o.key, name:f.name, op:f.op });
    });
    if (freeErr) { say('Can\u2019t save: an article leaving this plan came from a print item, and ' + freeErr + '. Nothing was sent.', 'err'); return; }
    if (frees.length && !(afSlug('plans') && afSlug('disposition'))) { say('Can\u2019t save: an article leaving this plan came from a print item, and the plan data does not name the print item\u2019s plan fields (allocFields, ix-issue-data v1.0.180). Nothing was sent.', 'err'); return; }

    // ── the rows. One update per row; creates first, deletes last (HC-P-PK77-1)
    var removedRow = {}; dels.forEach(function(d){ removedRow[d.row] = 1; });
    var ups = {}, upOrder = [], used = {};
    function up(rowId, version, tier, planName){
      if (!ups[rowId]) { ups[rowId] = { id:rowId, version:version, tier:tier, planName:planName || '', fields:{}, items:[] }; upOrder.push(rowId); }
      else if (tier > ups[rowId].tier) ups[rowId].tier = tier;
      return ups[rowId];
    }
    function apply(target, it){
      it.checks = [];
      (it.sets || []).forEach(function(kv){ used[kv[0]] = 1; var slug = SL[kv[0]]; if (!slug) return; target.fields[slug] = kv[1]; it.checks.push([kv[0], slug, kv[1]]); });
    }
    creates.forEach(function(it){ it.fields = {}; apply(it, it); });
    var rowItems = fills.concat(clears, dones, listW, toks, soft);
    rowItems.forEach(function(it){
      if (removedRow[it.row]) { it.skipped = true; return; }
      var u = up(it.row, verOfRow(it.row), it.late ? 2 : 1);
      u.items.push(it); apply(u, it);
    });

    // v1.50 — Move to…: read each chosen plan, take its lowest open article slot (or add one, RT-2)
    var moveFills = [], moveCreates = [];
    function prepMoves(){
      if (!moves.length) return Promise.resolve();
      var seen = {};
      return moves.reduce(function(chain, m){
        return m.planIds.reduce(function(ch, pid, pi){
          return ch.then(function(){
            var rd = seen[pid] || (seen[pid] = IPP.getJSON(boardBase + (boardBase.indexOf('?') < 0 ? '?' : '&') + 'planId=' + encodeURIComponent(pid) + '&fresh=1'));
            return rd.then(function(tb){
              var name = m.names[pi] || (tb.plan && tb.plan.name) || 'the plan';
              if (tb.plan && tb.plan.locked) throw new Error(name + ' is locked, so the note cannot go there.');
              var taken = {}; moveFills.forEach(function(x){ if (x.planId === pid) taken[x.row] = 1; });
              var open = (tb.slots || []).filter(function(x){ return x.assetType === 'article' && !x.asset && !x.allocation && !x.note && !(Number(x.listCount) > 0) && !taken[x.id]; })
                .sort(function(x, y){ return Number(x.position) - Number(y.position); })[0];
              if (open) {
                if (!Number.isInteger(open.version)) throw new Error('the open slot on ' + name + ' carries no version, so ix-content cannot check it. Reload and try again.');
                moveFills.push({ key:'move:' + m.slotKey + ':' + pid, slotKey:m.slotKey, planId:pid, planName:name, note:true, move:true, text:m.text, row:open.id, version:open.version, op:{ assetId:m.text }, sets:[['note', m.text]] });
                return;
              }
              var at = tb.addTypes && tb.addTypes.article, tw = (tb.writeIds || {}).assetType || {};
              if (!at || !tw[at.assetType]) throw new Error(name + ' has no open article slot and cannot add one (IX_CONFIG.addTypes).');
              var usedPos = {}, last = 0; (tb.slots || []).forEach(function(x){ usedPos[x.position] = 1; if (x.position > last) last = x.position; }); moveCreates.forEach(function(x){ if (x.planId === pid) usedPos[x.op.position] = 1; });
              var pos = Math.floor(last) + 1; while (usedPos[pos]) pos++;
              var sets = [['plan', pid], ['name', ((tb.plan && tb.plan.name) || 'Plan') + '-b' + pos], ['slotKey', 'slot-' + pos], ['position', pos], ['assetType', tw[at.assetType]], ['note', m.text]];
              if (at.designId) sets.push(['design', at.designId]);
              moveCreates.push({ key:'move:' + m.slotKey + ':' + pid, slotKey:m.slotKey, planId:pid, planName:name, note:true, move:true, text:m.text, row:'mc:' + m.slotKey + ':' + pid, create:true,
                op:{ position:pos, slotKey:'slot-' + pos, assetId:m.text }, sets:sets });
            });
          });
        }, chain);
      }, Promise.resolve()).then(function(){
        moveCreates.forEach(function(it){ it.fields = {}; apply(it, it); });
        moveFills.forEach(function(it){ var u = up(it.row, it.version, 0, it.planName); u.items.push(it); apply(u, it); });
        // the note leaves this slot in the same Save, after every copy (a refused copy stops it)
        moves.forEach(function(m){
          var it = { key:'notemv:' + m.slotKey, slotKey:m.slotKey, row:m.slotKey, note:true, moveNote:true, op:{}, sets:[['note', '']] };
          clears.push(it);
          if (removedRow[it.row]) { it.skipped = true; return; }
          var u = up(it.row, verOfRow(it.row), 2); u.items.push(it); apply(u, it);
        });
      });
    }

    closeSlotPicker(); clearTarget(false); ARM.want = true;   // v1.79: the fresh read after Save arms the next open slot
    P.saving = true; P.fails = {}; redraw();
    var passed = {}, failed = {}, moved = [];
    var stop = function(msg){ P.saving = false; redraw(); say(msg, 'err'); };

    prepMoves().then(function(){
      moved = moveFills.concat(moveCreates);
      // every slug this Save needs must be named by the plan data
      var noSlug = Object.keys(used).filter(function(k){ return !SL[k]; });
      if (noSlug.length) { stop('Can\u2019t save: the plan data does not name ' + (noSlug.length === 1 ? 'the field ' : 'the fields ') + noSlug.join(', ') + ' (blockFields, ix-issue-data v1.0.180 or later; approval is adFields.approval). Nothing was sent.'); return; }
      // every update and delete needs the version the page read
      var noVer = upOrder.filter(function(rid){ return ups[rid].version == null; }).concat(dels.filter(function(d){ return verOfRow(d.row) == null; }).map(function(d){ return d.row; }));
      if (noVer.length) {
        noVer.forEach(function(id){ if (slotById(id)) P.fails[id] = 'no version from the plan data'; });
        stop(plural(noVer.length, ['slot carries', 'slots carry']) + ' no version, so ix-content cannot check ' + (noVer.length === 1 ? 'it' : 'them') + ': ' + versionWhy() + '. Reload the page and try again. Nothing was sent.'); return;
      }
      var allocNeed = links.map(function(l){ return l.allocId; }).concat(frees.map(function(f){ return f.op.id; }));
      var noAVer = allocNeed.filter(function(id){ return verOfAlloc(id) == null; });
      if (noAVer.length) { stop(plural(noAVer.length, ['print item carries', 'print items carry']) + ' no version, so ix-content cannot check ' + (noAVer.length === 1 ? 'it' : 'them') + ': ' + versionWhy('alloc') + '. Reload the page and try again. Nothing was sent.'); return; }

      // the ops, in order: creates, updates (other plans, this plan, rows a move empties), deletes
      var ops = [], opItems = [];
      creates.concat(moveCreates).forEach(function(it){ ops.push({ op:'create', fields:it.fields }); opItems.push({ kind:'create', items:[it], slotKey:it.op.slotKey }); });
      upOrder.slice().sort(function(a, b){ return ups[a].tier - ups[b].tier; }).forEach(function(rid){
        var u = ups[rid]; if (!Object.keys(u.fields).length) return;
        ops.push({ op:'update', id:rid, version:u.version, fields:u.fields }); opItems.push({ kind:'update', items:u.items, row:rid, planName:u.planName });
      });
      dels.forEach(function(d){ ops.push({ op:'delete', id:d.row, version:verOfRow(d.row) }); opItems.push({ kind:'delete', items:[d], row:d.row }); });
      if (!ops.length && !links.length) { P.saving = false; redraw(); say('Nothing to send.', 'info'); return; }

      return (ops.length ? sendAll('/nl-blocks/batch', ops, 'Picker save') : Promise.resolve({ results:[], sentAny:false, refusal:null })).then(function(out){
        var staleRows = [], staleOther = [];
        opItems.forEach(function(oi, i){
          var res = out.results[i], opWhy = '';
          if (!res) opWhy = out.refusal ? out.refusal.error : 'no result came back';
          else if (res.error) opWhy = res.stale ? STALE_LINE : res.error;
          if (res && res.stale) { if (oi.planName) staleOther.push(oi.planName); else staleRows.push(oi.row || ''); }
          var fd = (res && res.row && res.row.fields) || {};
          oi.items.forEach(function(it){
            var why = opWhy;
            if (!why) {
              if (oi.kind === 'delete') why = res.deleted === true ? '' : 'the row was not deleted';
              else if (!res.ok || !res.row) why = 'ix-content answered without the row';
              else (it.checks || []).forEach(function(ck){
                if (why) return;
                var got = fd[ck[1]], want = ck[2];
                if (ck[0] === 'position' ? Number(got) !== Number(want) : normV(got) !== normV(want)) why = 'did not store ' + (CHECK_WORD[ck[0]] || ck[0]);
              });
            }
            it.why = why; it.res = res;
            if (it.tok || soft.indexOf(it) >= 0) return;          // judged below, not counted as a change of their own
            if (why) failed[it.key] = why; else passed[it.key] = res || true;
          });
        });
        soft.forEach(function(it){ if (it.why && !it.skipped) typeNotes.push(slotName(it.slotKey) + ': ' + it.note + ' (' + it.why + ')'); });
        listW.forEach(function(it){ it.said = it.skipped ? '' : (it.why || ''); });

        if (!out.sentAny && out.refusal) {
          // nothing was sent: keep every change, re-read, and mark what stopped it (S6 ruling 3 words)
          var head = out.refusal.lock ? 'Not saved' : out.refusal.stale ? 'Someone else changed this plan' : 'Not saved';
          var otherU = staleOther.filter(function(x, i, a){ return a.indexOf(x) === i; });
          var staleN = staleRows.filter(function(x){ return !!x; }).length;
          var look = staleN ? 'Look over the ' + (staleN === 1 ? 'block with the gold ring' : 'blocks with gold rings') + (otherU.length ? ' and ' + otherU.join(', ') : '')
            : 'Look over ' + (otherU.length ? otherU.join(', ') : 'the plan');
          var detail = out.refusal.lock ? out.refusal.error + (/Nothing was sent/.test(out.refusal.error) ? '' : ' Nothing was sent.')
            : out.refusal.stale ? 'We added their change and kept yours. ' + look + ', then Save again.'
            : out.refusal.error + (/Nothing was sent/.test(out.refusal.error) ? '' : ' Nothing was sent.');
          var marks = {};
          opItems.forEach(function(oi, i){
            var res = out.results[i]; if (!res || !res.error || oi.planName) return;
            var why = res.stale ? STALE_LINE : res.error;
            oi.items.forEach(function(it){ marks[it.slotKey || it.row || it.key] = why; });
          });
          P.saving = false;
          sayHead(head, detail, 'err');
          return IPP.board.load({ fresh:true }).then(function(){}, function(){}).then(function(){
            Object.keys(marks).forEach(function(k){ if (slotById(k) || addByKey(k) || looseById(k)) P.fails[k] = marks[k]; });
            redraw();
          });
        }
        var laterNote = out.refusal ? 'A later batch was refused: ' + out.refusal.error : '';
        if (laterNote) typeNotes.push(laterNote);

        // ALLOCATIONS: Match links, then print items freed where the echoed row shows the article left
        var goFrees = frees.filter(function(f){ return passed[f.slotKey] && !failed[f.slotKey]; });
        var aItems = [], aOps = [];
        links.forEach(function(it){ aItems.push(it); aOps.push({ op:'update', id:it.allocId, version:verOfAlloc(it.allocId), fields:(function(){ var o = {}; o[lfield] = it.op.assetId; return o; })() }); });
        goFrees.forEach(function(it){
          var o = {}; o[afSlug('plans')] = it.op.plans; o[afSlug('disposition')] = it.op.disposition;
          aItems.push(it); aOps.push({ op:'update', id:it.op.id, version:verOfAlloc(it.op.id), fields:o });
        });
        var aStep = !aOps.length ? Promise.resolve(null) : sendAll('/allocations/batch', aOps, 'Picker save \u00b7 print items');
        return aStep.then(function(aout){
          if (aout) aItems.forEach(function(it, i){
            var res = aout.results[i], why = '';
            if (!res) why = aout.refusal ? aout.refusal.error : 'no result came back';
            else if (res.error) why = res.stale ? STALE_LINE : res.error;
            else if (!res.ok || !res.row) why = 'ix-content answered without the print item';
            else {
              var fd = res.row.fields || {}, lb = res.row.labels || {};
              if (it.allocId) { if (normV(fd[lfield]) !== normV(it.op.assetId)) why = 'the print item does not hold the article after the write'; }
              else {
                var norm = function(x){ return String(x || '').trim().toLowerCase().replace(/[\s_]+/g, '-'); };
                if (normV(fd[afSlug('plans')]) !== normV(it.op.plans)) why = 'did not store the plans';
                else if (norm(lb[afSlug('disposition')]) !== norm(it.op.disposition)) why = 'did not store the disposition';
              }
            }
            if (why) failed[it.key] = why; else passed[it.key] = res;
          });
          // v1.69 — clone answers that landed with their row
          toks.forEach(function(t){
            if (t.skipped) return;
            if (t.why) { P.fails[t.slotKey] = t.why; TOKR.labels.push(slotName(t.slotKey) + ': the answer to the clone (' + t.why + ')'); return; }
            TOKR.kept += t.keeps; delete P.cks[t.slotKey]; delete P.cki[t.slotKey];
          });
          finishSave(creates, fills, clears.filter(function(x){ return !x.skipped; }), dels, passed, failed, typeNotes, links, goFrees, listW.filter(function(x){ return !x.skipped; }), dones.filter(function(x){ return !x.skipped; }), moved);
        });
      });
    }).catch(function(e){
      P.saving = false; redraw();
      say('Save stopped: ' + ((e && e.message) || e) + '. Nothing after that point was sent. Your changes are kept.', 'err');
    });
  }
  var FINAL = null;
  // The read decides every list: green only when it shows exactly what was sent.
  function settleLists(b, listW, lag){
    var bad = [], good = 0, f = FINAL || {};
    listW.forEach(function(it){
      var s = null; (b.slots || []).forEach(function(x){ if (x.id === it.slotKey) s = x; });
      var got = (s && s.list && s.list.ids) || [];
      var ok = sameIds(got, it.ids) && (it.ids.length && !it.themeOnly ? s.list.from === 'design-json' : true);
      var themeOk = it.theme === undefined || (it.theme ? (s && s.themeFrom === 'block' && themeWire(s.theme) === it.theme) : !(s && s.themeFrom === 'block'));   // v1.57
      if (ok && themeOk) { good++; delete P.lists[it.slotKey]; delete P.fails[it.slotKey]; if (P.themes) delete P.themes[it.slotKey]; delete P.fails['theme:' + it.slotKey]; return; }
      if (ok && !themeOk) { delete P.lists[it.slotKey]; P.fails['theme:' + it.slotKey] = 'the plan read does not show the new theme'; bad.push(slotName(it.slotKey) + ' (the plan read does not show the new theme)'); return; }
      var why = it.said || (it.ids.length || !got.length ? 'the plan read does not show the new list' :
        'the list is empty, but the old single-item field still holds one, so it still shows');
      P.fails[it.slotKey] = why;
      bad.push(slotName(it.slotKey) + ' (' + why + ')');
    });
    FINAL = null; P.saving = false;
    var labels = (f.labels || []).concat(bad), passedN = Object.keys(f.passed || {}).length + good + (f.kept || 0);   // kept v1.69
    (f.links || []).forEach(function(it){ if (it.paired && f.passed[it.key]) passedN--; });
    (f.frees || []).forEach(function(it){ if (f.passed[it.key]) passedN--; });
    (f.clears || []).forEach(function(it){ if (it.held && f.passed[it.key] && !f.failed[it.slotKey] && f.clears.some(function(x){ return !x.held && x.slotKey === it.slotKey; })) passedN--; });
    (f.fills || []).concat(f.clears || []).forEach(function(it){ if (it.design && f.passed[it.key]) passedN--; });   // v1.38: the design rides with its list
    if (labels.length) say((passedN ? 'Some changes saved, but not all. ' : 'Nothing was saved. ') + labels.join('; ') +
      '. What did not save is still waiting, gold, ready to try again.' + ((f.freeBad || []).length ? ' Also: ' + f.freeBad.join('; ') + '.' : ''), 'err');
    else if ((f.freeBad || []).length) say('The slot change saved. ' + f.freeBad.join('; ') + '.', 'err');
    else if (lag.length) say('Saved, but the plan read has not caught up for ' + lag.join(', ') + '. Reload in a moment; nothing is lost.', 'unverified');
    else say('Saved ' + plural(passedN, ['change','changes']) + '.' + ((f.notes || []).length ? ' Note: ' + f.notes.join('; ') + '.' : ''), (f.notes || []).length ? 'unverified' : 'ok');
    redraw();
  }

  function noteRow(v){ var o = {}; o[noteField() || 'note'] = v; return o; }   // v1.50: the field by its slug from the board, for IxRefresh
  function finishSave(creates, fills, clears, dels, passed, failed, notes, links, frees, listW, dones, moved){
    var labels = TOKR.labels.slice(), landed = [];   // v1.69: clone answers that did not save
    links = links || []; frees = frees || []; listW = listW || []; dones = dones || []; moved = moved || [];
    // v1.50 — a note's copies on other plans
    moved.forEach(function(it){
      if (failed[it.key]) { P.fails[it.slotKey] = failed[it.key]; labels.push('The note into ' + it.planName + ' (' + failed[it.key] + ')'); }
    });
    // v1.38 — Done ticks
    dones.forEach(function(it){
      if (failed[it.key]) { P.fails[it.key] = failed[it.key]; labels.push('Done on ' + slotName(it.slotKey) + ' (' + failed[it.key] + ')'); }
      else if (passed[it.key]) delete P.done[it.slotKey];
    });
    // v1.20: the slot change stands; say plainly that the print item did not follow
    var freeBad = [];
    frees.forEach(function(it){
      if (failed[it.key]) freeBad.push('\u201c' + it.name + '\u201d left this plan, but its print item still lists it (' + failed[it.key] + '). Take the plan off it on The Allocator tab, in Allocate');
    });
    links.forEach(function(it){
      if (failed[it.key]) { P.fails[it.key] = failed[it.key]; labels.push('Recording \u201c' + it.asset.name + '\u201d on its print item (' + failed[it.key] + ')'); }
      else if (passed[it.key]) delete P.links[it.allocId];
    });
    var nameOf = function(key){ return slotName(key); };
    creates.forEach(function(it){ if (failed[it.key]) { P.fails[it.key] = failed[it.key]; labels.push(nameOf(it.key) + ' (' + failed[it.key] + ')'); } });
    // v1.23: a tile emptied of both article and print item is done only when both landed
    fills.forEach(function(it){ if (failed[it.key]) { var fk = it.slotKey || it.key; P.fails[fk] = failed[it.key]; labels.push(nameOf(fk) + (it.design ? ', its design' : '') + ' (' + failed[it.key] + ')'); } });   // design v1.38; note v1.50
    var clearBad = {};
    clears.forEach(function(it){
      if (!failed[it.key]) return;
      var sk = it.slotKey || it.key;
      if (it.design) { labels.push(slotName(sk) + ': its old design was not cleared (' + failed[it.key] + ')'); return; }   // v1.38
      if (it.note) {   // v1.50
        if (it.quiet) { labels.push('The note on ' + nameOf(sk) + ' was not cleared under the fill (' + failed[it.key] + '). Delete it from the tile.'); return; }
        if (it.moveNote) { labels.push('The note copied to its plans but still sits on this one (' + failed[it.key] + '). Delete it from the tile.'); delete P.moves[sk]; return; }
        P.fails[sk] = failed[it.key]; labels.push('Deleting the note on ' + nameOf(sk) + ' (' + failed[it.key] + ')'); return;
      }
      if (it.moveOf) labels.push(slotName(it.key) + ' still holds its old article (' + failed[it.key] + '). Empty it from its slot panel.');
      else { clearBad[sk] = 1; P.fails[sk] = failed[it.key]; labels.push(slotName(sk) + (it.held ? ', its print item' : '') + ' (' + failed[it.key] + ')'); }
    });
    dels.forEach(function(it){
      if (!failed[it.key]) return;
      if (it.ofKey) { P.fails[it.row] = failed[it.key]; labels.push(nameOf(it.ofKey) + ' is in its slot, but its waiting row is still on the plan (' + failed[it.key] + '). Take it off this issue from the waiting card.'); }   // v1.82
      else { P.fails[it.key] = failed[it.key]; labels.push((looseById(it.key) ? waitName(looseById(it.key)) + ' (waiting row)' : slotName(it.key)) + ' (' + failed[it.key] + ')'); }   // v1.82: the record's name
    });
    // what landed leaves the pending list; the board read decides green
    var rows = [];
    creates.forEach(function(it){ if (passed[it.key] && !failed[it.key]) {
      for (var i = 0; i < P.adds.length; i++) if (P.adds[i].key === it.key) { P.adds.splice(i,1); break; }
      delete P.fills[it.key]; delete P.holds[it.key]; landed.push(it.key);
      rows.push({ id: (passed[it.key] && passed[it.key].id) || '', fields:{ position: it.op.position, 'slot-key': it.op.slotKey } });
    } });
    fills.forEach(function(it){ if (passed[it.key]) {
      if (it.design) { rows.push({ id:it.slotKey, fields:{ design: it.op.assetId } }); return; }   // v1.38
      if (it.note) { delete P.notes[it.slotKey]; landed.push(it.slotKey); rows.push({ id:it.slotKey, fields:noteRow(it.op.assetId) }); return; }   // v1.50
      if (it.hold) delete P.holds[it.key]; else delete P.fills[it.key];
      landed.push(it.key); rows.push({ id:it.key, fields:{ asset: it.op.assetId } }); } });
    clears.forEach(function(it){
      var sk = it.slotKey || it.key;
      if (it.design) { if (passed[it.key]) rows.push({ id:sk, fields:{ design:'' } }); return; }   // v1.38
      if (it.note) { if (passed[it.key]) { delete P.noteDels[sk]; delete P.notes[sk]; if (it.moveNote) delete P.moves[sk]; rows.push({ id:sk, fields:noteRow('') }); } return; }   // v1.50
      if (passed[it.key] && !clearBad[sk]) { if (!it.moveOf) delete P.clears[sk]; rows.push({ id:sk, fields:{ asset:'' } }); }
    });
    dones.forEach(function(it){ if (passed[it.key]) rows.push({ id:it.slotKey, fields:{ 'list-done': it.on } }); });   // v1.38
    dels.forEach(function(it){ if (passed[it.key] && !it.ofKey) { delete P.removes[it.key]; rows.push({ id:it.key, deleted:true }); } });
    listW.forEach(function(it){ rows.push({ id:it.slotKey, fields:{ 'design-json': it.json } }); });
    P.saving = !!listW.length;   // v1.26: lists wait for the read

    var planId = BOARD && BOARD.plan ? BOARD.plan.id : '';
    if (window.IxRefresh && typeof window.IxRefresh.emit === 'function' && rows.length) {
      window.IxRefresh.emit('nl-blocks:written', { planId: planId, source:'ipp-picker', rows: rows });
    }
    var reread = IPP.board.load({ fresh:true });
    reread.then(function(b){
      // every confirmed fill must show on the read, or say so
      var lag = [];
      fills.forEach(function(it){
        if (!passed[it.key]) return;
        var s = null; (b.slots || []).forEach(function(x){ if (x.id === (it.slotKey || it.key)) s = x; });
        if (it.design) { if (!s || s.design !== it.op.assetId) lag.push(slotName(it.slotKey) + '\u2019s design'); return; }   // v1.38
        if (it.note) { if (!s || String(s.note || '') !== it.op.assetId) lag.push('the note on article slot ' + (s ? s.position : '?')); return; }   // v1.50
        if (it.hold) {   // v1.23: the tile must read back holding the print item
          if (!s || !s.allocation || s.allocation.id !== it.op.assetId) lag.push('\u201c' + it.hold.printTitle + '\u201d in its tile');
          return;
        }
        if (!s || !s.asset || s.asset.id !== it.op.assetId) lag.push('\u201c' + it.fill.asset.name + '\u201d');
      });
      links.forEach(function(it){
        if (!passed[it.key]) return;
        var a = null; (b.allocations || []).forEach(function(x){ if (x.id === it.allocId) a = x; });
        if (!a || !a.asset || a.asset.id !== it.op.assetId) lag.push('\u201c' + it.asset.name + '\u201d on its print item');
      });
      frees.forEach(function(it){
        if (!passed[it.key]) return;
        (b.allocations || []).forEach(function(x){ if (x.id === it.op.id) lag.push('\u201c' + it.name + '\u201d leaving its print item'); });
      });
      dones.forEach(function(it){   // v1.38
        if (!passed[it.key]) return;
        var sd = null; (b.slots || []).forEach(function(x){ if (x.id === it.slotKey) sd = x; });
        if (!sd || (sd.listDone === true) !== it.on) lag.push('Done on ' + slotName(it.slotKey));
      });
      if (lag.length && !listW.length) say('Saved, but the plan read has not caught up for ' + lag.join(', ') + '. Reload in a moment; nothing is lost.', 'unverified');
      if (listW.length) settleLists(b, listW, lag);
    }, function(){
      /* onBoard shows the read error */
      if (listW.length) { FINAL = null; P.saving = false; listW.forEach(function(it){ P.fails[it.slotKey] = 'the plan could not be read back to check it'; });
        say('Sent, but the plan could not be read back, so the event and listing lists are not confirmed. They stay gold; reload and check before trying again.', 'unverified'); redraw(); }
    });
    if (listW.length) { FINAL = { labels:labels, freeBad:freeBad, passed:passed, notes:notes, links:links, frees:frees, clears:clears, fills:fills, failed:failed, kept:TOKR.kept }; redraw(); return; }   // fills v1.38; kept v1.69

    if (labels.length) {
      say(((Object.keys(passed).length || TOKR.kept) ? 'Some changes saved, but not all. ' : 'Nothing was saved. ') + labels.join('; ') +
        '. What did not save is still waiting, gold, ready to try again.' + (freeBad.length ? ' Also: ' + freeBad.join('; ') + '.' : ''), 'err');
    } else if (freeBad.length) {
      // v1.20: the slot change landed; only the print item did not follow
      say('The slot change saved. ' + freeBad.join('; ') + '.', 'err');
    } else {
      var n = Object.keys(passed).length + TOKR.kept;   // v1.69: each Keep that landed
      links.forEach(function(it){ if (it.paired && passed[it.key]) n--; });   // v1.18: counted with its fill
      frees.forEach(function(it){ if (passed[it.key]) n--; });                 // v1.20: counted with its slot
      clears.forEach(function(it){ if (it.held && passed[it.key] && !failed[it.slotKey] && clears.some(function(x){ return !x.held && x.slotKey === it.slotKey; })) n--; });   // v1.23: one tile, one change
      fills.concat(clears).forEach(function(it){ if (it.design && passed[it.key]) n--; });   // v1.38: the design rides with its list
      clears.forEach(function(it){ if (it.note && (it.quiet || it.moveNote) && passed[it.key]) n--; });   // v1.50: a note cleared under a fill or a move rides with it
      var movedSlots = {}; moved.forEach(function(it){ if (passed[it.key]) movedSlots[it.slotKey] = (movedSlots[it.slotKey] || 0) + 1; });
      Object.keys(movedSlots).forEach(function(k){ n -= movedSlots[k] - 1; });   // one move, however many plans
      say('Saved ' + plural(n, ['change','changes']) + '.' + (notes.length ? ' Note: ' + notes.join('; ') + '.' : ''), notes.length ? 'unverified' : 'ok');
    }
    redraw();
  }

  // ── v1.30 · Create from print ────────────────────────────
  var CFP_RESULT_KEY = 'ix.cfp.result';
  function createFromPrint(allocId, slotId){
    if (!allocId) return;
    if (anyPending()) {
      say('Save or Cancel your other changes first. Create article leaves this page, and unsaved changes would be lost.', 'info');
      return;
    }
    var plan = BOARD && BOARD.plan;
    var page = (window.IPP_RETURN && window.IPP_RETURN.url) ? String(window.IPP_RETURN.url).split('#')[0].split('?')[0]
             : (plan && plan.titleSlug ? '/title-admin/' + plan.titleSlug : '');   // HC-P-IPP2-7
    if (!page) { say('Can\u2019t open Create: the plan data has no title slug, so the T-A page is unknown.', 'err'); return; }
    if (!plan.id) { say('Can\u2019t open Create: the plan data has no plan id.', 'err'); return; }
    var ret = window.location.pathname + window.location.search + '#ipp-view=picker';   // HC-P-CFP-10
    window.location.href = page + '?cfp_alloc=' + encodeURIComponent(allocId) +
      '&cfp_plan=' + encodeURIComponent(plan.id) +
      (slotId ? '&cfp_slot=' + encodeURIComponent(slotId) : '') +
      '&cfp_ret=' + encodeURIComponent(ret);
  }
  // Shown once, after a fresh board read, when Create from print sent us back.
  function cfpResult(){
    var raw = null; try { raw = sessionStorage.getItem(CFP_RESULT_KEY); } catch (e) { raw = null; }
    if (!raw) return;
    try { sessionStorage.removeItem(CFP_RESULT_KEY); } catch (e) {}
    var r = null; try { r = JSON.parse(raw); } catch (e) { r = null; }
    if (!r || !r.msg || (Date.now() - Number(r.at || 0)) > 600000) return;
    var al = (BOARD && BOARD.allocations || []).filter(function(a){ return a.id === r.allocId; })[0];
    var shown = al && al.asset;
    say(shown ? r.msg : r.msg + ' The plan read just now does not show it yet; refresh in a moment.', shown ? 'ok' : 'unverified');
  }

  // ── the shelf card (v1.50) ───────────────────────────────
  function infoBadge(){
    if (!window.IxInfo || typeof window.IxInfo.badge !== 'function') return '';
    return window.IxInfo.badge({
      file: FILE, version: VERSION, title: 'Picker \u00b7 Articles',
      blurb: 'The tiles are this plan\u2019s real slots, read fresh from the CMS each time the page opens. ' +
             'Ads are not on the Picker; they belong to the Revenue tab. ' +
             'The Picker picks; it does not lay out. Order and moving between slots are done on the Layout tab.\n\n' +
             'The shelf lists this title\u2019s articles that are not in this issue, in three groups: ones that match a print item ' +
             'on this plan (the article a print item already names, or the same name as a reserved tile\u2019s print title), ' +
             'ones never used in an issue, and ones that ran before (in an NL-BLOCKS row of another plan, or assigned to another plan, or in an earlier newsletter by the article\u2019s own references). To fill a slot, click an empty tile (or Match article on a ' +
             'reserved tile), then pick an article on the shelf. A reserved tile is a print item the Allocator placed with no ' +
             'article yet; Create article opens the T-A page with its print page beside the Asset Form, then brings you back.\n\n' +
             'From the Asset Library, waiting to be placed: events, listings and articles assigned to this issue on the Asset ' +
             'Library that no tile holds yet. Place puts an article in the next open article slot (or a new one), and an event or ' +
             'listing in the Events or Real Estate list (its count limit and the design for the count apply); Take off this issue ' +
             'drops it from the plan and keeps the record. Save deletes the waiting row in the same batch, after the fill. ' +
             'Compile will not compile while a row waits.\n\n' +
             'An empty slot can hold a note (Add note): the note keeps the slot and stops Compile until the slot is filled, the note ' +
             'is moved to other plans, or it is deleted. Move to\u2026 copies it into each chosen plan\u2019s lowest open article slot.\n\n' +
             'Every change waits in gold, with its own Cancel, until you press Save. One Save sends one batch of slot writes to ' +
             'ix-content, every row with the version this page read, then one batch for the print items a Match or an emptied slot ' +
             'changes. If someone else changed a slot since you read it, nothing is sent: the page reads the plan again, keeps your ' +
             'changes, marks that slot, and you Save again. A tile turns green only when the plan, read again after Save, shows the ' +
             'change. A locked, sent or held plan shows everything and changes nothing.',
      heading: 'Writes through',   // v1.77 (ix-info v1.0.2)
      scenarios: [{ name: 'ix-content \u00b7 POST /nl-blocks/batch', note: 'one Save, one batch (v1.77): create (Add, tick on, a moved note\u2019s new slot, a new slot for a waiting article), update (article, print item, note, type, design, Events and On the Market lists, Done, clone answer), delete (Remove, the waiting rows Placed or taken off, v1.82), every row with its version; refused whole when a row changed since it was read, or when the issue is sent, released or held (PP_WEBHOOKS.content)' },
                  { name: 'ix-content \u00b7 POST /allocations/batch', note: 'after the slots: Match links and the print items an emptied slot frees, each with its version (PP_WEBHOOKS.content)' },
                  { name: 'Data Worker \u00b7 ix-issue-data', note: '/plan-board (rows and print items with versions, blockFields, allocFields, notes, holds, shelf groups), /plans (Move to\u2026), /sections \u2014 v1.0.180 or later (PP_WEBHOOKS.planBoard)' },
                  { name: 'ix-asset-list Worker', note: 'this title\u2019s articles, events and listings, for the shelf (PP_WEBHOOKS.assetList)' }],
      companions: 'ipp-picker-markup-v1.20.js \u00b7 ipp-picker-v1.43.css \u00b7 ipp-shell v1.48 \u00b7 ix-info v1.0.2 \u00b7 pathways: ix-issue-data v1.0.180 /plan-board, /plans; ix-content v1.2.1 /nl-blocks/batch and /allocations/batch (writes, Webflow first, then D1); ix-asset-list /list \u00b7 ipp-publish (hold rows open this view)'
    });
  }
  function mountShelf(v){
    var rail = IPP.q('.ipp-rail-right', v); if (!rail || IPP.q('.ipp-shelf-card', rail)) return;
    var card = document.createElement('div');
    card.className = 'ipp-card ipp-al-card ipp-shelf-card';
    card.innerHTML = window.IPP_PICKER_SHELF_MARKUP || '';
    if (!window.IPP_PICKER_SHELF_MARKUP) console.warn('[ipp-picker] IPP_PICKER_SHELF_MARKUP is missing: load ipp-picker-markup-v1.20.js');
    rail.insertBefore(card, rail.firstChild);
    var slot = IPP.q('[data-ipp-al-info]', card); if (slot) { var sl = slot.closest('.ipp-al-subtitle') || slot; sl.hidden = true; sl.style.display = 'none'; }   // v1.63: the badge lives in the tab header
    if (IPP.head) IPP.head('picker', { badge: infoBadge() });
    card.addEventListener('click', function(e){
      var rb = e.target.closest('[data-ipp-al-reload]');
      if (rb) { refreshAll(rb); return; }
      if (archClick(e)) return;                                   // v1.88: tabs, Take off, Undo, Put back, archive picks
      var ut = e.target.closest('[data-ipp-untarget]');
      if (ut) { disarm(); return; }   // v1.79
      if (LOCKED || P.saving) return;   // v1.23: a locked plan shows, it does not change
      var cx = e.target.closest('[data-ipp-cancel]');
      if (cx) { cancelKey(cx.getAttribute('data-ipp-cancel')); return; }
      var pk = e.target.closest('[data-ipp-shelf-pick]');
      if (pk) { pickForTarget(AVAIL_BY_ID[pk.getAttribute('data-ipp-shelf-pick')]); return; }
      if (e.target.closest('[data-ipp-unlist]')) { clearList(); return; }   // v1.59
      var ls = listShelfSlot(); if (!ls) return;
      var up = e.target.closest('[data-ipp-list-unpick]');
      if (up) { var uid = up.getAttribute('data-ipp-list-unpick'); setListIds(ls.id, listIdsNow(ls).filter(function(x){ return x !== uid; })); return; }
      var lp = e.target.closest('[data-ipp-list-pick]');
      if (lp) { var mx = maxCount(ls), now = listIdsNow(ls); if (mx && now.length >= mx) { say('This block is full at ' + mx + '. Remove one to add another.', 'info'); return; } setListIds(ls.id, now.concat([lp.getAttribute('data-ipp-list-pick')])); return; }
    });
    card.addEventListener('keydown', function(e){
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var lk = e.target.closest && e.target.closest('[data-ipp-list-pick]');   // v1.59
      if (lk) { e.preventDefault(); lk.click(); return; }
      var ak = e.target.closest && e.target.closest('[data-ipp-arch-pick]');   // v1.88
      if (ak) { e.preventDefault(); ak.click(); return; }
      var pk = e.target.closest && e.target.closest('[data-ipp-shelf-pick]'); if (!pk) return;
      e.preventDefault(); pickForTarget(AVAIL_BY_ID[pk.getAttribute('data-ipp-shelf-pick')]);
    });
    card.addEventListener('input', function(e){
      if (e.target.matches('#ipp_shelfQ')) { SHELF.q = e.target.value; ARCH.just = ''; renderShelf(); }
    });
  }

  function wireCanvas(canvas){
    canvas.addEventListener('click', function(e){
      if (e.target.closest('[data-ipp-board-retry]')) { IPP.board.load({ fresh:true }).catch(function(){}); return; }
      // v1.59 — the shelf follows the section: Articles back on any click there; a list block's tiles or theme box bring its list
      if (SHELF.list && e.target.closest('[data-ipp-sec="articles"]')) clearList();
      var lsec = e.target.closest('[data-ipp-item-slot], [data-ipp-theme-row]');
      if (lsec && !e.target.closest('button')) {
        var lkey = lsec.getAttribute('data-ipp-item-slot') || (lsec.querySelector('[data-ipp-theme]') || lsec).getAttribute('data-ipp-theme');
        if (lkey && SHELF.list !== lkey && slotById(lkey)) { var inTheme = !!e.target.closest('[data-ipp-theme-row]'); openListShelf(lkey, false, inTheme); if (!inTheme) return; }
      }
      var ut = e.target.closest('[data-ipp-untarget]');                        // v1.50: Cancel on the shelf's target
      if (ut) { disarm(); return; }   // v1.79
      if (LOCKED || P.saving) return;   // v1.23
      var wp = e.target.closest('[data-ipp-wplace]');                          // v1.82: the waiting card
      if (wp) { placeWaiting(wp.getAttribute('data-ipp-wplace')); return; }
      var wo = e.target.closest('[data-ipp-woff]');
      if (wo) { takeOffWaiting(wo.getAttribute('data-ipp-woff')); return; }
      var wc = e.target.closest('[data-ipp-wcancel]');
      if (wc) { cancelWaiting(wc.getAttribute('data-ipp-wcancel')); return; }
      if (e.target.closest('[data-ipp-wait-card]')) return;                    // the card is not a tile
      var pr = e.target.closest('[data-ipp-place-ready]');                     // v1.53: Place article
      if (pr) { var ra = readyArticle(pr.getAttribute('data-ipp-place-alloc')); if (ra && !LOCKED && !P.saving) setFill(pr.getAttribute('data-ipp-place-ready'), ra, {}); return; }
      var mt = e.target.closest('[data-ipp-match]');                           // v1.50: Match article on a reserved tile
      if (mt) { setTarget(mt.getAttribute('data-ipp-match'), mt.getAttribute('data-ipp-match-alloc')); return; }
      var na = e.target.closest('[data-ipp-note-add]');                        // v1.50: the note card
      if (na) { var nk = na.getAttribute('data-ipp-note-add'); if (!noteField()) { setNote(nk, ''); return; } P.notes[nk] = { text:'' }; changed(); var box = IPP.q('[data-ipp-note="' + nk + '"]'); if (box) box.focus(); return; }
      var nf = e.target.closest('[data-ipp-note-fill]');
      if (nf) { setTarget(nf.getAttribute('data-ipp-note-fill'), ''); return; }
      var nm = e.target.closest('[data-ipp-note-move]');
      if (nm) { var mk = nm.getAttribute('data-ipp-note-move'); openMovePicker(mk, nm.closest('[data-slot-key]')); return; }
      var nd = e.target.closest('[data-ipp-note-del]');
      if (nd) { delNote(nd.getAttribute('data-ipp-note-del')); return; }
      if (e.target.closest('[data-ipp-note]')) return;                         // typing in the box is not a tile click
      var tcx = e.target.closest('[data-ipp-theme-cancel]');                    // v1.57: Cancel on the Find's theme
      if (tcx) { var tk = tcx.getAttribute('data-ipp-theme-cancel'); if (P.themes) delete P.themes[tk]; delete P.fails['theme:' + tk]; changed(); return; }
      if (e.target.closest('[data-ipp-theme-row]')) return;                     // the theme row is not a tile click
      if (e.target.closest('[data-ipp-create]')) {
        /* v1.30 — HC-P-IPP6-2 wired: Create from print on the T-A page. */
        var cb = e.target.closest('[data-ipp-create]');
        var ct = cb.closest('[data-slot-key]');
        createFromPrint(cb.getAttribute('data-ipp-create'), ct ? ct.getAttribute('data-slot-key') : '');
        return;
      }
      var em = e.target.closest('[data-ipp-empty]');
      if (em) { setClear(em.getAttribute('data-ipp-empty')); return; }
      var add = e.target.closest('[data-ipp-add]');
      if (add) { addSlot(add.getAttribute('data-ipp-add')); return; }
      var rm = e.target.closest('[data-ipp-remove]');
      if (rm) { toggleRemove(rm.getAttribute('data-ipp-remove')); return; }
      var dn = e.target.closest('[data-ipp-done]');                            // v1.38
      if (dn) { if (!dn.disabled) toggleDone(dn.getAttribute('data-ipp-done')); return; }
      var dc = e.target.closest('[data-ipp-done-cancel]');
      if (dc) { var dk = dc.getAttribute('data-ipp-done-cancel'); delete P.done[dk]; delete P.fails['done:' + dk]; changed(); return; }
      var cx = e.target.closest('[data-ipp-cancel]');
      if (cx) { cancelKey(cx.getAttribute('data-ipp-cancel')); return; }
      var ck = e.target.closest('[data-ipp-ckeep]');                        // v1.69: Keep a copied article
      if (ck) { var ckk = ck.getAttribute('data-ipp-ckeep'); delete P.clears[ckk]; delete P.fails[ckk]; P.cks[ckk] = 'keep'; changed(); return; }
      var cdl = e.target.closest('[data-ipp-cdel]');                        // v1.69: Delete a copied article (empties the slot)
      if (cdl) { var cdk = cdl.getAttribute('data-ipp-cdel'); delete P.cks[cdk]; setClear(cdk); return; }
      var ik = e.target.closest('[data-ipp-ikeep]');                        // v1.69: Keep a copied list item
      if (ik) { keepItem(ik.getAttribute('data-ipp-item-slot'), ik.getAttribute('data-ipp-ikeep')); return; }
      var ikc = e.target.closest('[data-ipp-ikcancel]');                    // v1.69: Cancel a Keep
      if (ikc) { unkeepItem(ikc.getAttribute('data-ipp-item-slot'), ikc.getAttribute('data-ipp-ikcancel')); changed(); return; }
      var lr = e.target.closest('[data-ipp-lrm]');                          // v1.44: Remove / Cancel this on an item tile
      if (lr) { var lrs = slotById(lr.getAttribute('data-ipp-item-slot')), lrid = lr.getAttribute('data-ipp-lrm'); unkeepItem(lr.getAttribute('data-ipp-item-slot'), lrid); if (lrs) setListIds(lrs.id, listIdsNow(lrs).filter(function(x){ return x !== lrid; })); return; }
      var lk = e.target.closest('[data-ipp-lkeep]');                        // v1.44: Keep it on a removed item tile
      if (lk) { var lks = slotById(lk.getAttribute('data-ipp-item-slot')), lkid = lk.getAttribute('data-ipp-lkeep'); unkeepItem(lk.getAttribute('data-ipp-item-slot'), lkid); if (lks) { var cur = listIdsNow(lks), at = ((lks.list && lks.list.ids) || []).indexOf(lkid); cur.splice(Math.min(at < 0 ? cur.length : at, cur.length), 0, lkid); setListIds(lks.id, cur); } return; }
      var lc = e.target.closest('[data-ipp-lcancel]');                      // v1.44: Cancel changes to the block
      if (lc) { var lck = lc.getAttribute('data-ipp-lcancel'); delete P.lists[lck]; delete P.cki[lck]; delete P.fails[lck]; doneFollowsList(lck); changed(); return; }
      var la = e.target.closest('[data-ipp-list-add]');                     // v1.43/v1.44: the add tile opens the shelf
      if (la) { if (!la.classList.contains('is-full')) openListPicker(la.getAttribute('data-ipp-list-add'), la.closest('[data-slot-key]')); else say('This block is full. Remove one to add another.', 'info'); return; }
      var ea = e.target.closest('[data-ipp-edit-art]');                     // v1.34
      if (ea) { editArticle(ea.getAttribute('data-ipp-edit-art')); return; }
      if (e.target.closest('[data-ipp-facts]')) return;                     // the facts line is not a tile click
      var tile = e.target.closest('[data-ipp-open][data-slot-key]');
      if (!tile) return;
      var key = tile.getAttribute('data-slot-key');
      var ls = slotById(key);
      if (ls && ls.list && !addByKey(key)) { openListPicker(key, tile); return; }   // v1.26
      // v1.50: an empty article tile (saved or new) becomes the shelf's target; a filled one does nothing here
      var isEmpty = addByKey(key) ? !(P.fills[key] || P.holds[key]) : (ls && ls.assetType === 'article' && isEmptySaved(ls) && !P.fills[key] && !P.holds[key] && !P.removes[key]);
      if (!isEmpty) return;
      if (SHELF.target === key) { clearTarget(); return; }
      setTarget(key, '');
    });
    // v1.57 — typing the Find's theme: pending at once, painted in place so the box keeps focus
    canvas.addEventListener('input', function(e){
      var tb = e.target.closest && e.target.closest('[data-ipp-theme]'); if (!tb || LOCKED || P.saving) return;
      var k = tb.getAttribute('data-ipp-theme'); setTheme(k, tb.value);
      var row = tb.closest('[data-ipp-theme-row]'), dirty = themeDirty(k);
      if (row) {
        row.classList.toggle('ipp-dirty', dirty);
        var acts = row.querySelector('.ipp-find-theme-acts');
        if (acts) acts.innerHTML = dirty ? '<span class="ipp-al-word--gold">Changes on Save</span><button type="button" class="ix-revert" data-ipp-theme-cancel="' + esc(k) + '">Cancel</button>' : '';
        var bad = row.querySelector('.ipp-find-theme-bad'); if (bad) bad.remove();
      }
      paintSavebar();
    });
    // v1.50 — typing in a note box: pending at once, painted in place so the box keeps focus
    canvas.addEventListener('input', function(e){
      var box = e.target.closest && e.target.closest('[data-ipp-note]'); if (!box || LOCKED || P.saving) return;
      var k = box.getAttribute('data-ipp-note'); setNote(k, box.value);
      var tile = box.closest('.ipp-slot'), dirty = noteDirty(k), saved = savedNote(slotById(k));
      if (tile) {
        tile.classList.toggle('ipp-dirty', dirty);
        var w = tile.querySelector('[data-ipp-note-word]'); if (w) { w.textContent = dirty ? (saved ? 'Note changes on Save' : 'Note holds this slot on Save') : 'Note holds this slot'; w.classList.toggle('ipp-tile-word', dirty); }
        var acts = tile.querySelector('.ipp-note-actions');
        if (acts) {
          var c = acts.querySelector('[data-ipp-cancel]'), mv = acts.querySelector('[data-ipp-note-move]');
          if (dirty && !c) acts.insertAdjacentHTML('beforeend', cancelLink(k, saved ? 'Back to the saved note' : 'Drop this note'));
          if (!dirty && c) c.remove();
          if (mv) mv.hidden = dirty;
        }
      }
      paintSavebar();
    });
    // the panel follows its tile; a scroll of the canvas moves it
    canvas.addEventListener('scroll', function(){ if (SP.key) placeSlotPicker(); }, { passive:true });
    // v1.44 — drag a listing tile to reorder it; the canvas scrolls itself near its edges
    var DRAG = null, DRAG_EDGE = 60, DRAG_STEP = 12;   // HC-P-PK44-1: the auto-scroll edge and step for a tile drag
    canvas.addEventListener('dragstart', function(e){
      var tile = e.target.closest && e.target.closest('.ipp-item-tile[draggable="true"]'); if (!tile) return;
      DRAG = { slot: tile.getAttribute('data-ipp-item-slot'), id: tile.getAttribute('data-ipp-item') };
      tile.classList.add('is-dragging');
      try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', DRAG.id); } catch (x) {}
    });
    canvas.addEventListener('dragover', function(e){
      if (!DRAG) return;
      var r = canvas.getBoundingClientRect(), edge = DRAG_EDGE;   // HC-P-PK44-1
      if (e.clientY < r.top + edge) canvas.scrollTop -= DRAG_STEP; else if (e.clientY > r.bottom - edge) canvas.scrollTop += DRAG_STEP;
      var over = e.target.closest && e.target.closest('.ipp-item-tile'); if (!over || over.getAttribute('data-ipp-item-slot') !== DRAG.slot || over.classList.contains('ipp-item--rm')) return;
      e.preventDefault();
      var or = over.getBoundingClientRect(), before = e.clientX < or.left + or.width / 2;
      IPP.qa('.ipp-item-tile.is-drop-before, .ipp-item-tile.is-drop-after', canvas).forEach(function(x){ x.classList.remove('is-drop-before', 'is-drop-after'); });
      if (over.getAttribute('data-ipp-item') !== DRAG.id) over.classList.add(before ? 'is-drop-before' : 'is-drop-after');
    });
    canvas.addEventListener('drop', function(e){
      if (!DRAG) return;
      var over = e.target.closest && e.target.closest('.ipp-item-tile'); if (!over || over.getAttribute('data-ipp-item-slot') !== DRAG.slot) return;
      e.preventDefault();
      var s = slotById(DRAG.slot), tid = over.getAttribute('data-ipp-item'); if (!s || tid === DRAG.id) { DRAG = null; redraw(); return; }
      var or = over.getBoundingClientRect(), before = e.clientX < or.left + or.width / 2;
      var ids = listIdsNow(s).filter(function(x){ return x !== DRAG.id; }), at = ids.indexOf(tid); if (at < 0) { DRAG = null; redraw(); return; }
      ids.splice(before ? at : at + 1, 0, DRAG.id);
      DRAG = null; setListIds(s.id, ids);
    });
    canvas.addEventListener('dragend', function(){ DRAG = null; IPP.qa('.ipp-item-tile.is-dragging, .ipp-item-tile.is-drop-before, .ipp-item-tile.is-drop-after', canvas).forEach(function(x){ x.classList.remove('is-dragging', 'is-drop-before', 'is-drop-after'); }); });
  }

  function onBoard(e){
    var d = (e && e.detail) || {};
    if (d.ok) {
      BOARD = d.data;
      archOnBoard();                                              // v1.88
      setTimeout(cfpResult, 0);   // v1.30
      loadSectionTypes();                                         // v1.32: Section types
      if (!AVAIL.items && !AVAIL.loading) loadAvail(false);       // v1.32: the articles' own types
      // v1.23: a locked plan takes no changes; anything waiting is dropped, and said
      LOCKED = !!(BOARD.plan && BOARD.plan.locked === true);
      // v1.26: names for saved list tiles
      (BOARD.slots || []).forEach(function(s){ var src = s.list && listSrc(s.assetType); if (src && !src.items && !src.loading && !src.error) loadList(s.assetType, false); });
      if (LOCKED && anyPending()) {
        P.adds = []; P.fills = {}; P.clears = {}; P.removes = {}; P.links = {}; P.holds = {}; P.lists = {}; P.notes = {}; P.noteDels = {}; P.moves = {}; P.fails = {}; P.cks = {}; P.cki = {};   // cks/cki v1.69
        clearTarget(false); closeSlotPicker();
        say('This plan is locked. The changes you had waiting were dropped; nothing was sent.', 'unverified');
      }
      if (LOCKED) closeSlotPicker();
      // pending changes whose slot no longer exists are dropped, and said
      var gone = [];
      ['fills','clears','removes','holds','lists','notes','noteDels','moves'].forEach(function(n){   // notes v1.50
        Object.keys(P[n]).forEach(function(k){
          if (addByKey(k) || slotById(k) || (n === 'removes' && looseById(k))) return;
          delete P[n][k];
          if (!(n === 'removes' && !slotById(k))) gone.push(k);   // a loose row that is gone is what Retry wanted
        });
      });
      if (gone.length) say('A slot you had a change waiting on is no longer in this plan. That change was dropped.', 'unverified');
      // v1.77: a waiting list keeps only YOUR picks. When the fresh read shows the list changed elsewhere, take the fresh
      // list, add what you added and take out what you took out, so the other change is shown, not overwritten.
      Object.keys(P.lists).forEach(function(k){
        var ls = slotById(k), pl = P.lists[k]; if (!ls || !pl) return;
        var fresh = ((ls.list && ls.list.ids) || []).slice();
        if (!pl.base) { pl.base = fresh; return; }
        if (sameIds(fresh, pl.base)) return;
        var added = pl.ids.filter(function(id){ return pl.base.indexOf(id) < 0; });
        var taken = pl.base.filter(function(id){ return pl.ids.indexOf(id) < 0; });
        var next = fresh.filter(function(id){ return taken.indexOf(id) < 0; });
        added.forEach(function(id){ if (next.indexOf(id) < 0) next.push(id); });
        next = orderIds(ls.assetType, next);
        if (sameIds(next, fresh) && ls.list.from !== 'reference') delete P.lists[k];
        else P.lists[k] = { ids: next, base: fresh };
      });
      // v1.69: a Keep whose copy is already answered (here, or on another tab) is done
      Object.keys(P.cks).forEach(function(k){ var cs = slotById(k); if (!cs || !hasTok(cs, 'article')) delete P.cks[k]; });
      Object.keys(P.cki).forEach(function(k){ var cs = slotById(k); Object.keys(P.cki[k]).forEach(function(id){ if (!cs || !hasTok(cs, itemTok(cs, id))) delete P.cki[k][id]; }); if (!Object.keys(P.cki[k]).length) delete P.cki[k]; });
      // v1.50: an empty note card with nothing typed closes on a fresh read; a deleted or moved note that is already gone is done
      Object.keys(P.notes).forEach(function(k){ if (!noteDirty(k) && !savedNote(slotById(k))) delete P.notes[k]; });
      Object.keys(P.noteDels).forEach(function(k){ if (!savedNote(slotById(k))) delete P.noteDels[k]; });
      Object.keys(P.moves).forEach(function(k){ if (!savedNote(slotById(k))) delete P.moves[k]; });
      if (SHELF.target && !addByKey(SHELF.target) && !slotById(SHELF.target)) clearTarget(false);
      if (BOARD.plan && ARM.plan !== BOARD.plan.id) { ARM.plan = BOARD.plan.id; ARM.want = true; }   // v1.79: a plan opened
      armNext();                                                                                      // v1.79: first read, after Save, filled elsewhere
      // v1.16: a waiting link whose allocation is gone, or now holds an article
      var lgone = [];
      Object.keys(P.links).forEach(function(k){
        var a = allocById(k);
        if (a && !a.asset) return;
        if (a && a.asset && a.asset.id === P.links[k].asset.id) { delete P.links[k]; return; }
        lgone.push(P.links[k].asset.name || 'an article'); delete P.links[k]; delete P.fails['link:' + k];
      });
      if (lgone.length) say('An article you had chosen (' + lgone.join(', ') + ') was dropped: its print item is gone or already has an article.', 'unverified');
      // v1.23: a print item waiting to go in whose allocation is gone, already has its article, or is already in a tile
      var hgone = [];
      Object.keys(P.holds).forEach(function(k){
        var a = allocById(P.holds[k].allocId);
        if (a && !a.asset && !a.placement) return;
        hgone.push(P.holds[k].printTitle || 'a print item'); delete P.holds[k]; delete P.fails[k];
      });
      if (hgone.length) say('A print item you had waiting (' + hgone.join(', ') + ') was dropped: it is gone, has its article, or is already in a tile.', 'unverified');
      renderBoard(BOARD);
      return;
    }
    var msg = '<b>Could not read this plan.</b> ' + esc(d.error || '') +
      ' <button type="button" class="ipp-board-retry" data-ipp-board-retry>Try again</button>';
    setMsg(msg, 'bad');
    var el = byId('ipp_alList');
    if (el) el.innerHTML = '<div class="ipp-al-empty ipp-al-empty--bad">The list could not be read. ' +
      (BOARD ? 'What shows may be out of date.' : '') + '</div>';
  }

  /* Canonical dropdown registration helper (unchanged). ipp-dropdown
     v1.0 still loads; no Picker tile uses it in v1.11. */
  IPP.registerDropdown = function(scope, key, opts){
    opts = opts || {};
    var tile = opts.el, labelEl = opts.labelEl || (tile && tile.querySelector('.ipp-name'));
    var current = (opts.value != null) ? opts.value : (labelEl ? labelEl.textContent.trim() : '');
    return IPP.editState.register(scope, key, {
      el: tile,
      getValue: function(){ return (opts.read ? opts.read() : current); },
      setValue: function(v){ current = v; if (labelEl) labelEl.textContent = (v==null?'':v); if (opts.apply) opts.apply(v); },
      original: current
    });
  };

  function mount(){
    var view=IPP.q('.ipp-view[data-view="picker"]'); if(!view) return;
    if(view.dataset.pickerMounted) return;
    var rail=IPP.q('.ipp-rail',view), canvas=IPP.q('.ipp-canvas',view);
    if(!rail||!canvas) return;
    view.dataset.pickerMounted='1';
    var ccCard=document.createElement('div'); ccCard.className='ipp-card ipp-cc-card';
    ccCard.innerHTML=window.IPP_PICKER_CC_MARKUP||''; rail.appendChild(ccCard);
    canvas.innerHTML=window.IPP_PICKER_CANVAS_MARKUP||'';
    wireCC(); renderCC();
    mountShelf(view); wireCanvas(canvas); paintLock(); paintSavebar();
    // close the panel on a click anywhere else, or Esc
    document.addEventListener('click', function(e){
      if (!SP.key) return;
      var el = IPP.root() && IPP.root().querySelector('.ipp-sp');
      if (el && el.contains(e.target)) return;
      if (e.target.closest && e.target.closest('[data-ipp-open][data-slot-key], [data-ipp-choose], [data-ipp-note-move]')) return;
      closeSlotPicker();
    });
    document.addEventListener('keydown', function(e){
      if (e.key !== 'Escape') return;
      if (SP.key) { closeSlotPicker(); return; }
      if (SHELF.list) { clearList(); return; }   // v1.59
      if (SHELF.target) disarm();   // v1.50; v1.79 stays disarmed
    });
    window.addEventListener('resize', function(){ if (SP.key) placeSlotPicker(); });
    // never leave with changes waiting, without being asked
    var CLOSING = false;                                                         // v1.54
    document.addEventListener('ipp:close', function(){ CLOSING = true; });
    window.addEventListener('beforeunload', function(e){
      if (CLOSING) return;                                                      // v1.54: Close already asked you
      if (!anyPending()) return;
      e.preventDefault(); e.returnValue = ''; return '';
    });
    document.addEventListener('ipp:board', onBoard);
    if (!IPP.board || typeof IPP.board.load !== 'function') {
      setMsg('<b>This page loads an older IPP shell.</b> The Picker needs ipp-shell-v1.6.js or later to read the plan.', 'bad');
    } else if (IPP.board.data()) {
      onBoard({ detail:{ ok:true, data:IPP.board.data() } });
    } else {
      IPP.board.load().catch(function(){ /* shown by onBoard */ });
    }
    if (!contentUrl()) console.warn('[ipp-picker] PP_WEBHOOKS.content is not set; Save will refuse and say so.');   // v1.77
    console.info('[ipp-picker] mounted (v' + VERSION + ' \u00b7 catalog controller \u00b7 articles shelf \u00b7 notes \u00b7 writes through ix-content /nl-blocks/batch and /allocations/batch)');
  }

  document.addEventListener('ipp:head-action', function(e){   // v1.69: Keep all (ipp-shell v1.31)
    if (e && e.detail && e.detail.view === 'picker' && e.detail.key === 'keepall') keepAll();
  });
  document.addEventListener('ipp:ready',mount);
  document.addEventListener('ipp:view',function(e){ if(e.detail&&e.detail.view==='picker') mount(); });
  if(document.querySelector('[data-ipp-root]')) mount();

  window.IPP.picker={ mount:mount, version:VERSION, catalogRows:ccRows,
    locked:function(){ return LOCKED; }, board:function(){ return BOARD; },
    pending:function(){ return JSON.parse(JSON.stringify({ adds:P.adds, fills:P.fills, clears:P.clears, removes:P.removes, links:P.links, holds:P.holds, lists:P.lists, notes:P.notes, noteDels:P.noteDels, moves:P.moves, fails:P.fails, cks:P.cks, cki:P.cki })); },   // lists v1.44; notes v1.50; cks/cki v1.69
    shelfTarget:function(){ return SHELF.target; },
    openList:function(key){   // v1.61: Layout's "Open the Picker"
      var s = slotById(key); if (!s || !s.list) return false;
      if (s.assetType === 'text-ad') { if (window.IPPRevenue && typeof IPPRevenue.goTo === 'function') { IPPRevenue.goTo(key); return true; } return false; }   // v1.71
      openListShelf(key, true);
      var el = IPP.q('[data-slot-key="' + (window.CSS && CSS.escape ? CSS.escape(key) : key) + '"]') || IPP.q('[data-ipp-list-add="' + key + '"]');
      if (el) { try { el.scrollIntoView({ block:'center', behavior:'smooth' }); } catch (e) {} }
      return true;
    },
    save:saveBoard, cancelAll:cancelAll, keepAll:keepAll, pinkCount:function(){ return pinkList().length; },   // v1.69
  };
})();
