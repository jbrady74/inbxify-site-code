/* ta-cadence-board-v0.7.58.js
   v0.7.58 (30 Dec 2026, Allocator Check Ads S1; names ruled by Jeff, 30 Dec) — THE ALLOCATOR is the tab and its list of issues; its screens are Intake Review, Allocate and Check ads. Words only.
   ── v0.7.57 (29 Dec 2026, File Intake · Photos and Split Stories Build 1) — TWO PRINT ITEMS, ONE STORY: JOIN THEM HERE ──
   January 2027: p34 "NYC Marathon Runners" and p35 "Marathon Photos" were sent as two items. Intake Review cannot be
   reopened, so the join is here (Jeff, 24 Oct: "that's where it really needs to be"; ruled 29 Dec).
     · Two article items on following pages are flagged when both drafts matched the same Intake folder, or when the
       second has no byline, is mostly photos and shares the story's word (ix-split-story v1.0.0, the rule Intake
       Review asks). Both rows wear "One story?", and a strip under the second says why, with Join into one article
       and Not the same story (remembered in this browser).
     · Join asks first, in the strip, and says what it does. Then: nothing starts while a PubPlan tile holds the second
       item; the first item gets both pages in its Name and both photo counts; the second is removed (as Remove does)
       and its draft discarded; the first one's draft keeps its words and edits and learns its pages. If the second
       cannot be removed, the first is put back as it was.
     · The Pg cell shows "34-35" for a joined item: read from its Name, where ALLOCATIONS holds it.
   HARDCODING: HC-P-FIP-7 the strip's words; "not the same" pairs are kept in localStorage (ix.split.not.v1).
   ── v0.7.56 (28 Dec 2026) — THE SAVE RAIL NO LONGER BORROWS THE COLUMN RAIL'S CLASS ──
   Jeff (28 Dec, screenshot "fucked bottom menu"): the save rail stood 97px tall, laid out as a column, and turned pale
   on hover, over the last rows. Its extra class ixcb-rail is the board's column-header rail (flex column, 14px padding,
   gold-glow hover). It is now ixcb-saverail, which no rule styles, so ix-save-rail v1.0.3 alone draws it (68px, gold).
   ── v0.7.55 (11 Dec 2026, Ad Maker Build S14c · save rail rollout) — THE ALLOCATOR'S SAVE BAR IS THE ONE SAVE RAIL ──
   Jeff: the save bar "must be fixed to the bottom, period. always … fix them everywhere". slateSaveBar() now draws
   ix-save-rail v1.0.3's bar (gold, full width, fixed to the bottom of the window): "N changes pending" left; Cancel all
   changes and Save right, as real buttons. Same data-ixcb hooks, same rules for when Save is dimmed. Nothing else changed.
   ── v0.7.54 (11 Dec 2026) — EVERY CHIP GETS ITS ISSUE'S COLOUR ──
   Test 3 failed again on v0.7.53: 126B still showed in 125's colour. The colour map was built only from the plans
   rows have SAVED; 126B's chips come from the edition, not from any row's saved plans, so 126B was missing from the
   map and every chip of a missing plan fell back to lane 0 (the first issue's colour). Now a plan missing from the
   map takes its issue's colour (laneFor), and a new issue the next colour.
   ── v0.7.53 (11 Dec 2026) — THE ISSUE COMES FROM THE PLAN'S NAME ──
   Jeff's Test 3 on v0.7.52 failed: 126B still showed in 125's colour. v0.7.52 used the plan's stored issue number
   (the page's data-issue-number) before its name, and 126B's stored number is not 126. The issue is now read from
   the plan's name first (WLN-126B -> 126), the stored number only when the name has no number. Nothing else changes.
   ── v0.7.52 (11 Dec 2026, Month Plan S2) — ONE COLOUR PER ISSUE ──
   Jeff, 11 Dec, on the December allocation: 126B showed in the same colour as 125A and 125B while 126A was blue, and
   "the whole point of this was to create colour differentials between the first issue and the second issue in a
   month". Lanes were per PLAN and sorted by the plan's issueNo; editions without an issueNo sorted first and took the
   wrong colours. A lane is now an ISSUE: every edition of 125 shares one colour, every edition of 126 the next, in
   issue order. The issue number is the plan's issueNo, or read from its name when that is missing. Solid (in a tile
   on that PubPlan) versus outlined (assigned, in the rail) is unchanged. CSS unchanged (v0.6.44).
   ── v0.7.51 (3 Dec 2026, ASF Rethink C2) — DRAFT ITEMS, FOR THE ISSUE AND BY LINE ITEM ──
   Ruled (Jeff, 3 Dec): "We need BOTH - Draft Items for the whole issue up top, then individual buttons that persist
   unless the Draft has occurred." The drafting job (ix-draft-job v1.3.0) runs from here, not from Print Issues.
     · Up top, beside Link existing articles: "Draft items (N)", N being the article rows with no article, no draft
       and not already being drafted. It drafts all of them (IxDraftJob.start with only: those rows).
     · On each such row, beside Create: "Draft". It drafts that one print item. It stays on the row until the item
       has a draft. While the job has it: "Queued…" or "Drafting…". Once drafted: "Open draft" (with the draft's status
       in its tip) opens it where it is finished (ix-drafts v1.0.2 open), and Create gives way to it.
     · An item the job linked to an existing article (same headline) shows its check after the job ends: the board
       reads its rows again then.
     The board redraws when the job or the drafts move ('draft-job:changed', 'drafts:read' on the page bus).
     HARDCODING: none new (the words are the ruling's: "Draft items", "Draft", "Open draft").
   ── v0.7.50 (3 Dec 2026, ASF Rethink C1) — THE TICK BOX GETS ITS OWN COLUMN; ROWS ONE HEIGHT ──
   Jeff, on v0.7.49 live: "unacceptable table display". The tick box had been squeezed into the 3% status cell beside
   the rail mark, which crushed the mark into a dark sliver and set the box higher than the row's text. Now the tick
   box has its own narrow first column (header blank), the status mark is back in its own cell exactly as before,
   and every cell of a row is centred on one line, so the tick box, page number, type, title, plan chips, Asset
   exists and Hide · Done sit on the same middle. The status mark in its own cell is now a round badge (same colours
   and glyphs), so it no longer reads as a second tick box beside the real one. Every manifest row is the same height (64px), whether its type is
   locked or still editable. Ad rows and band rows span the extra column. CSS stays v0.6.44 (rules injected).
   HARDCODING: none new.
   ── v0.7.49 (3 Dec 2026, ASF Rethink C1, part 2b) — TICK SEVERAL STORIES, SEND THEM TO ONE PLAN ──
   Ruled (Jeff, 3 Dec): "a tick box where I could pick multiple stories" and put them into one issue (e.g. 125, or
   126). Every live row that can take a plan gets a tick box in its first cell, beside the rail mark. Ticking one or
   more opens a bar above the table: "N ticked · Add to [plan] · Add · Cancel". The plan list is the open plans,
   newest first (the same list as + Plan); a chosen plan carries the gold edge. Add stages the plan on every ticked
   row exactly as ticking it in each row's + Plan list would (gold chip, Cancel per row) and clears the ticks;
   the board's Save writes them, as always. Rows that already have that plan are left as they are; a locked plan
   refuses; a row that cannot take a plan has no tick box (its reason shows in its PubPlan Assignment cell, as
   before). Ads, Hidden and Done rows have no tick box. CSS stays v0.6.44 (the few new rules are injected).
   HARDCODING: none new (words only: "ticked", "Add to", "Add").
   ── v0.7.48 (2 Dec 2026, Ad Maker Build S7 · Step 3, Jeff on Test 33b) — ONLY THE BOX THAT CHANGED IS GOLD ──
   Ticking Done drew the gold "changed" edge on Hide too: the cell marked every box whenever the row's disposition
   was pending. Now Hide is marked only when Hide itself changes (it is ticked or unticked, or a saved Hide is cleared
   by Done), and Done only when Done changes. CSS stays v0.6.44. JS otherwise as v0.7.47 (merged in PR #240). Own PR, branch agent-ad-maker-s7-done-gold-fix.
   ── v0.7.47 (2 Dec 2026, Ad Maker Build S7 · Step 3, after Test 33) — CSS v0.6.44: the Hide · Done column holds
      Cancel and both ticks on one line (a staged row stacked them, pushing Hide under). JS otherwise as v0.7.46
      (never merged; same branch, PR #240).
   ── v0.7.46 (2 Dec 2026, Ad Maker Build S7 · Step 3) — DONE WITH THIS, PER ROW ──
   Ruled (Jeff, S6 30 Nov: "it should close the item, not the page"; S7 2 Dec, canvas artboard "Step 3 · Allocator:
   Done with this, per row": "design is fine"). Every row, of any type, gets a Done tick beside Hide:
     · Hide stays as it was (Held: not now, can come back). Done means settled: taken what is needed, or nothing to
       take. Done is a fifth Disposition on the ALLOCATIONS row, option "Done" (added by Jeff, 2 Dec), an operator
       choice like Held (SLATE_MANUAL), so it does not follow assignment, and a Done row keeps its PubPlan assignment.
     · Staged like Hide (gold edge, Cancel), saved with Save. The two ticks clear each other.
     · Saved Done rows drop into one Done band at the very bottom, collapsed (S.slateDoneOpen); unticking a row in it
       reopens it. The Hidden band and the Hidden filter cover Held and Not for NL only.
     · Ad rows (house ads, and print ads once Done) carry the Done tick too. Live print ads are in ix-print-ads' own
       table: this board hands it the Done cell (IxPrintAds.alloc.table(rows, { done })), ix-print-ads v1.0.16.
   HARDCODING: HC-P-AMS7-7 the words "Done", "Done · N items · untick Done to reopen one".
   ── v0.7.45 (1 Dec 2026) — SCENARIO I THROUGH IxIntakeRead ──
   A headless test browser reloading the live TA Studio burned ~1,000 Make
   credits in half an hour; the Allocator's load was one of the two calls
   each reload fired. fetchData now reads through ix-intake-read-v1.0.0.js:
   no call from a robot browser, one answer per title per minute shared
   with the other panels, 12 calls per tab in 5 minutes at most. Showing
   the board (view-on) reads the shared answer; a save, Refresh, the asset
   form closing or Create from print finishing reads fresh. readMake stays
   the fallback when the helper is not on the page.

   ── v0.7.44 (30 Nov 2026) — PRINT ADS GET THEIR OWN TABLE ──
   Jeff, on v0.7.43: the print ads sat under the newsletter table's headers (PubPlan Assignment, Asset exists, Hide)
   that do not apply to them, the name showed twice, and only part of the row opened it. With ix-print-ads on the
   page, live print-ad rows leave the main table and ix-print-ads draws them in a table of their own under it
   (IxPrintAds.alloc.table: Pg · Customer · tag · Checked · chevron; the whole row opens it). House ads and hidden print
   ads stay in the main table as before. HARDCODING: none. Includes all of v0.7.43.
   ── v0.7.43 (30 Nov 2026, Ad Maker Build S6) — PRINT ADS GO INTO THE CUSTOMER'S INVENTORY ──
   Ruled (Jeff, 30 Nov, mockup "Print ads into inventory" v0.1): each print-ad row on the Allocator is checked once.
   Its right-hand cell shows the customer (best guess, Matched / Best guess / New) and whether it is checked; a click
   opens the row underneath: the page with a box round the ad, the customer (or Create), "Same ad as one already on
   file?", Keep on the customer's Print ads tab, Make a task (banner, then sidebar). Submit saves that row and opens
   the next. All of it is ix-print-ads v1.0.0 (stored in ix-content v1.5.0, not Webflow); this board only gives it the
   cell, the row under it, and a call after every redraw. House ads are unchanged. The ad rows' old Customer / Not a
   customer chip (adCellHtml, v0.7.0) was never drawn and stays unused. Without ix-print-ads on the page the rows look
   as before. HARDCODING: none. Includes all of v0.7.42.
   ═════════════════════════════════════════════════
   ── v0.7.42 (23 Nov 2026, Image Links S1 · phase 1b) — NO main-image FALLBACK ──
   Legacy Sunset S2 hand-off v0.2: every reader moves off the ARTICLES
   field main-image (LEGACY) so Legacy Sunset S3 can delete it.
   firstImage() no longer reads it: the article Main link first, then
   image-url, main-image-url and ad-image as before, else none.
   HARDCODING: none. Includes all of v0.7.41.
   ═════════════════════════════════════════════════
   ── v0.7.41 (17 Nov 2026, Content Home S12) — LANE PANELS LOAD CLOSED ──
   Jeff, 17 Nov: both lane search boxes opened on page load. The board
   saved which lane panel (Search, Filter, Sort) was open and reopened it
   on the next load. Panels now always load closed: the saved open state
   is no longer read. Sort order and collapsed lanes are still remembered.
   A filter still in force says so in words with the panel shut, as before.
   HARDCODING: none. Includes all of v0.7.40.
   ════════════════════════════════════════════════════════════════
   ── v0.7.40 (16 Nov 2026, Content Home S12) — THE COMPONENTS LANE SHOWS
      ITS SEARCH BOX ──
   Found in S12 Test 5: the Components lane's magnifying glass did
   nothing. Its icon opened the panel state, and the list already
   filtered on S.q.components, but colBody() drew the controls panel for
   the Assets lane only, so the box never appeared. colBody now draws
   controlsHtml('components') above the Components list, as it does for
   Assets (the same Search and Sort panel). Nothing else changes.
   HARDCODING: none. Includes all of v0.7.39.
   ════════════════════════════════════════════════════════════════
   ── v0.7.39 (16 Nov 2026, Content Home S12) — THE LANE SEARCH BOX FILTERS ──
   Typing in a lane's search box (Filename or month, and the other lane
   boxes) called renderLane(), which never existed, so every keystroke
   threw after 130 ms and the list never narrowed (found by lint in S11,
   fix ruled by Jeff 16 Nov). renderLane(lane) now redraws the board
   (renderAll, which keeps every scroll position) and puts the cursor back
   in that lane's box where it was, so typing carries on. Nothing else
   changes.
   Also: the Scenario 124 batch helpers are deleted (newBatchId, batchUrl,
   chunkOps, runChunks, diffResults, writeBatch, BATCH_URL_CEILING,
   BATCH_CHUNK). Nothing has called them since v0.7.37 moved every write
   onto ix-content. readMake and its Make "Accepted" handling stay: the
   Components and Assets read (Scenario I) still uses them.
   HARDCODING: none. Includes all of v0.7.38.
   ════════════════════════════════════════════════════════════════
   ── v0.7.38 (16 Nov 2026, Content Home S12) — A SAVE COMPARES WITH WHAT
      THE ROW SHOWED, NOT WITH THE STORED PLAN LIST ──
   Found in S12 Test 1 on "Meet The Dooners": ticking WLN-910A refused the
   Save with "changes WLN-123B, which is locked". The row's chips show the
   plans in its ALLOCATIONS publication-plans PLUS every plan whose
   newsletter already holds its article (v0.7.11). That article sits in
   WLN-123B's tile, but WLN-123B is not in the stored list. An edit starts
   from the chips (rowPlans), but the Save's lock check and its tile work
   compared the edit with the stored list alone (planIdsOf). So WLN-123B
   read as a plan being ADDED: the lock check refused it, and, had the plan
   been open, the Save would have placed a second tile for an article
   already in one.
     · shownPlanIds(r): the stored list plus the plans whose newsletter
       holds the article, the same set the chips draw before any edit.
     · The lock check and the tile work (which plans get a tile, which lose
       one) compare the edit with shownPlanIds. A plan only shown, and left
       ticked, is neither added nor dropped: no lock check, no tile.
     · Unchanged: the Save still writes the full ticked list to the
       ALLOCATIONS row (publication-plans), so the stored list now names
       WLN-123B too, matching what the row showed. ix-content checks no
       plan lock on ALLOCATIONS writes; only tile writes are checked.
   HARDCODING: none. Includes all of v0.7.37.
   ════════════════════════════════════════════════════════════════
   ── v0.7.37 (15 Nov 2026, Content Home S11 · phase 3) — PLACEMENT FROM
      ix-content, AND TILES WRITTEN THROUGH ix-content, NOT 124 OR 132 ──
   Phase 2 moved every IPP tab's NL-BLOCKS writes onto ix-content but missed
   this board: ticking a plan still placed a tile through Scenario 124, and
   placement was still read through Scenario 132 (TA_CONFIG.makeListNlBlocks).
   Content Home scoping §6 (ruled 9 Nov): 132 is replaced by a Worker read,
   and 124's NL-BLOCKS routes retire in phase 4, which needs no page left on
   them.
     · READ. Placement (which plan's tile holds each asset and print item)
       comes from ix-content GET /nl-blocks?taId= (D1, this title only),
       signed with the staff login, quietly (no progress card). One call, no
       paging. Each row's version is kept (NLB.ver). TA_CONFIG.makeListNlBlocks
       is no longer read. Without TA_CONFIG.contentUrl or taItemId the board
       says placement cannot be read, as before (NLB.truncated).
     · WRITE. Every tile write is one POST TA_CONFIG.contentUrl +
       /nl-blocks/batch (nlbWrite), the route the Picker and Layout use:
         place  an open article slot: update { allocation, and the row's own
                article when it has one } on that slot, ONE op (124 needed two
                calls, fill then fill); no open slot: create, with the plan,
                name, slot key, position and asset type named by the plan data
                (blockFields, writeIds), never typed here.
         clear  update { allocation: "" } on each tile this row holds there.
                A tile whose article was matched on the Picker is still
                refused by the release check (RT-3), with its sentence.
         trim   the slot count rule: delete the highest empty article slots.
         rail   unticking a plan in the rail deletes its loose row.
       Each update and delete carries the version this page read (from the
       read above, else the plan data); a row changed since is refused and
       named, and nothing is guessed. TOAST-TRUTH: each landed op is checked
       against the row ix-content stored (every field sent).
     · The ⓘ lists ix-content's two NL-BLOCKS routes in place of the
       NL-blocks lister and 124.
   Needs ix-content v1.2.0+ (GET /nl-blocks, POST /nl-blocks/batch), and
   ix-issue-data v1.0.179+ (blockFields). CSS unchanged: v0.6.43.
   HARDCODING: none new. ASSET_FIELD.article ('asset-article') was already
   here; every other slug comes from the plan data.
   ═══════════════════════════════════════
   ta-cadence-board-v0.7.36.js (previous)
   ── v0.7.36 (9 Nov 2026, Content Home S3) — ALLOCATIONS WRITES GO TO
      ix-content, NOT SCENARIO 103B ──
   Make before break (Jeff, 9 Nov): Webflow stays the master; the Worker
   ix-content writes Webflow first, publishes, stores the row in D1 and
   answers with the row as stored. 103B stays switched on for the
   Editorial Picker's link until the IPP moves.
     · Save (assignments, disposition, type), Attach (the stored PDF on
       every row) and the confirm-box Remove now post to
       TA_CONFIG.contentUrl + /allocations/batch, signed with the staff
       member's Memberstack token. One sender, writeAlloc(), answers the
       same { pass, fail } the old writeBatch() did, so the toasts and the
       gold borders behave as before.
     · EVERY ROW CARRIES A VERSION. On mount the board asks ix-content
       once, quietly (no progress card), for this title's rows and their
       versions (GET /allocations). A save sends the version it holds; a
       row changed since (by anyone, Make included) is refused, named, and
       the operator is told to reload. Each save's reply carries the new
       versions. Rows the Intake Review sends arrive with theirs on the
       'slate:written' bus. A row with no version is looked up once more
       just before the save; if it still has none the save is refused.
     · TOAST-TRUTH is stronger: the reply is the row as stored, so the
       board compares the full plan list (not a count), the disposition and
       type by name, and the PDF link.
     · REMOVE (the confirm box; nothing on the board opens it today, the
       red-cross disposition is the board's "delete") no longer deletes:
       ix-content sets Webflow's Archived flag and the row stays on record.
       A row a tile still holds is refused; a row assigned to plans is
       taken off them first, as the old Delete did.
   Needs ix-content v1.1.0 and TA_CONFIG.contentUrl (head INS-S2 + S3).
   124 writes (tiles, rail rows) are unchanged. CSS unchanged: v0.6.43.
   ════════════════════════════════════════════════════════════════
   ta-cadence-board-v0.7.35.js (previous)
   ── v0.7.35 (1 Nov 2026, Allocator RE Events · 7) — MAKE'S "ACCEPTED"
      IN PLAIN WORDS ──
   A Make webhook answers the bare word "Accepted" when it queued the
   request instead of running it (the scenario is busy or switched off).
   The board fed that word to the JSON reader and showed "Unexpected
   token 'A', "Accepted" is not valid JSON".
     · Reads (Scenario I, the feed): "Accepted" or HTTP 410 gets one
       retry after a short pause (technical invariant). If the second
       try is also queued, the board says so in plain words.
     · Writes (103B Allocations Writer, 124 Block Writer): "Accepted" is
       NOT resent. Make still runs the queued copy later, and a second
       copy would write twice (a tick would place two tiles). The board
       says the write was queued and asks for a reload in a minute; the
       reload's fresh read is the only proof of what landed.
     · Write errors name the right scenario. Both writers share one
       sender, which said "Scenario 124" for 103B's errors too.
   Companions unchanged: CSS v0.6.43.
   ════════════════════════════════════════════════════════════════
   ta-cadence-board-v0.7.34.js (previous)
   ── v0.7.34 (1 Nov 2026, Allocator RE Events · 6) — ONE RULE FOR
      CREATE LISTINGS AND CREATE EVENTS ──
   Jeff's ruling (option A): the two buttons follow one rule. Both show,
   side by side, whenever the issue has a stored PDF. Each opens on its
   best page (an RE page / Events page if the issue has one) and both
   offer "Any page", which reads whatever page is shown. Rows with no
   stored PDF page are offered at their printed page (pageGuessed).
   v0.7.33's "rows with no type yet" source is replaced by "Any page".
   Needs ta-create-listings v1.0.5 and ta-create-events v1.0.3.
   ── v0.7.33 (1 Nov 2026, Allocator RE Events · 6, Test 1) — OLDER
      ROWS CAN BE READ FOR EVENTS ──
   Test 1 on Watchung Post August 2026 - T: "Create events" never
   showed. That issue was read before the Intake Review stored a PDF
   page per row (pdf-page) and before it had the Events page type: its
   p.8 calendar sits as eight rows with no type, one per audience
   heading (Adult, Grades K - 5, …). v0.7.32 offered only rows with a
   stored PDF page and a type of Events page, article or print ad.
     · A row with no stored PDF page is offered at its printed page
       number, marked so Create events can say the page is a guess.
     · Rows with no type yet are offered too, one source per page, read
       as an Events page ("p.8 · rows with no type yet").
     · "Create events" shows whenever the issue has any such row.
   Nothing is written to the rows; typing and hiding them stays the
   operator's choice. Needs ta-create-events v1.0.2. CSS unchanged.
   ════════════════════════════════════════════════════════════════
   ── v0.7.32 (1 Nov 2026, Allocator RE Events · 6) — CREATE EVENTS ──
   Replaces v0.7.31, which was never deployed (withdrawn): v0.7.31 read
   the Intake Review's "Also create event" flag from a page attribute
   bound to an ALLOCATIONS Switch, and Webflow cannot bind a Switch to an
   attribute. That read is gone; the flag is not used.
   Events printed in the magazine never became EVENTS records (Intake
   Review ticks them and writes nothing). The new ta-create-events
   module does it; this board opens it, the same way as Create listings.
     · "Create events" in the board head, beside Create listings, when
       the issue has an Events page, article or print ad with a stored
       PDF page. Its sources: every Events page of the issue, then every
       article and print ad.
     · "Events" on each Events page row opens it with that row chosen.
     · Needs ta-create-events v1.0.1 on the page; says so if missing.
   Builds on v0.7.30. CSS unchanged (v0.6.43).
   ════════════════════════════════════════════════════════════════
   ── v0.7.30 (29 Oct 2026, Image Fields S1) — PICTURES SIZED WHERE SHOWN ──
   Jeff ruled (29 Oct) that each article keeps one clean Main URL and
   every size is made where the picture is shown. The preview picture
   (firstImage) now reads the article's Main link first
   (main-image-ulc-link---1-1-ratio) and sizes it through ix-uc (recipe
   "card": whole photo, 1400 wide). It used to read only the native MAIN
   Image field, which is being deleted. The other fields it reads are
   unchanged (ADS, EVENTS and RE LISTINGS come in later steps). Needs
   ix-uc-v1.0.0.js in the T-A page body before this file; without it the
   link shows as stored. CSS unchanged (v0.6.43).
   ════════════════════════════════════════════════════════════════
   ── v0.7.29 (25 Oct 2026, November Build) — CREATE LISTINGS ──
   Ticked homes in Intake Review never became RE records (step C was
   never built). The new ta-create-listings module does it; this board
   opens it.
     · "Create listings" in the board head, beside Link existing
       articles, when the issue has an RE page or print ads with a
       stored PDF page. Every RE page and print ad of that issue is a
       source in its picker.
     · "Listings" on each RE page row opens it with that row chosen.
     · Needs ta-create-listings v1.0.0 on the page; says so if missing.
   Builds on v0.7.28 (the Not published pill, needs ix-issue-data
   v1.0.78; without it the board falls back to the green check).

   ── v0.7.28 (25 Oct 2026, November Build) — "NOT PUBLISHED" ──
   "Meet The Dooners" was created, matched to its print row and placed,
   but Webflow refused to publish it (sub-title over its limit). The row
   never went solid and nothing said why. Jeff ruled the safety net.
     · The Asset exists cell asks the Data Worker's /publish-state
       (ix-issue-data v1.0.78+) about every asset it shows, once per page
       load, batched. Where it used to show only the green check:
         draft    amber "Not published"     (never published, or a draft)
         changed  amber "Edits not published" (edited over a minute
                  after its last publish)
         missing  amber "Not found"          (the link points nowhere)
         live, or no answer yet: the green check as before.
     · An unanswered or failed check never paints amber: it falls back to
       the green check and logs the reason. Reload after publishing.
     · The amber pill style is injected here (two rules); fold into the
       board CSS at its next version.
   ────────────────────────────────────────────────────────────────

   ── v0.7.27 (23 Oct 2026, Reserved Tiles Build S3) — ONE BAND PER
      GROUP, AND A REAL PAGE HEADER (Jeff's rulings) ──
   1. Rows no longer sort by plan first. Each group ("Needs a type",
      then each newsletter section, then ads) now appears once, in page
      order, so every "Needs a type" row sits in one band at the top and
      each band's count matches the rows inside it. Before, the table
      sorted by each row's earliest plan, so a band repeated once per
      plan while its count covered the whole issue (3 shown as 1 + 2).
   2. The dark bar drops the issue name. The gold band below already
      carries it. "Print Issue · Allocator" is now the bar's title at
      page-header size (26px display face) instead of an 11px eyebrow.
   3. The badge lists CSS v0.6.43 (it still said v0.6.42) and its blurb
      says "+ Plan" where it said "Assign…". No CSS change: deploy the
      JS only.
   ════════════════════════════════════════════════════════════════
   ── v0.7.26 (23 Oct 2026, Reserved Tiles Build S3) — ROWS GIVE THE
      ROOM TO PUBPLANS (allocator-rows-mockup v0.2, Jeff's ruling) ──
   1. Every plan on a row shows as its own chip. The two-chip cap and
      the "+N" overflow are gone; chips wrap to a second line instead
      (CSS v0.6.43 sizes the column for six chips a line).
   2. A "+ Plan" chip at the end of every row opens the plan list. A row
      with no plans shows only that chip (it replaces "Assign…").
   3. A pending change keeps the chips: a newly ticked plan shows with
      the gold border, an unticked one struck through, and a small
      Cancel puts the row back. Save writes them.
   4. "Pick a type" works on a row with no stored type even when that
      row sits in a locked plan. Setting a FIRST type changes no plan's
      contents; changing an existing type in a locked plan stays refused.
   ════════════════════════════════════════════════════════════════
   ── v0.7.25 (23 Oct 2026, Reserved Tiles Build S3) — A TILE THAT HOLDS
      AN ARTICLE CANNOT BE UNTICKED HERE (RT-3) ──
   Found in S3 test 9 (Jeff, 23 Oct): Meet Frank and Carol Floriani sat
   in a tile on WLN-902A with its article placed on the Picker, and the
   Allocator let the plan be unticked and saved. v0.7.21 kept the untick
   live for a tile this row placed ('mine'), on the reasoning that the
   untick takes back what the tick put there. The CMS cannot tell a
   tick-placed article from a Picker-placed one, so that exception
   broke RT-3 as written: "refused at the click if an article is
   already matched to it". Now:
   1. tileClaim(row, plan) answers 'article' whenever the row's article
      sits in a tile on that plan, whoever put it there. The box stays
      ticked, greyed and locked, "In a tile", with the sentence: "Its
      article is in a tile on this PubPlan. Take the article out of the
      tile on the Picker first, then untick it here." A tile holding
      only the print item (no article yet) still unticks freely.
   2. Save checks again, fresh, before anything is written: for every
      plan an article row is unticked from, the plan is read from the
      Data Worker; if the tile holding that print item now holds an
      article (placed on the Picker after this page loaded), the whole
      Save is refused with the same sentence and nothing is sent (no
      103B write, so the row and the tile never disagree).
   3. clearTile no longer takes an article back with the print item
      (nothing reaches it with an article now). If one ever does, the
      allocation clear goes alone and the Worker's /release-check
      refuses it (v1.0.75), as designed.
   CSS unchanged (ta-cadence-board-v0.6.42.css).
   HARDCODING: the refusal sentence joins HC-P-RT-1's class (English
   refusal words); no new value.
   ════════════════════════════════════════════════════════════════
   ── v0.7.24 (22 Oct 2026, Reserved Tiles Build S2) — THE RAIL IS GONE,
      SO IS placeArmed; ONE TILE-LOCK TEST ──
   The Picker (v1.50) no longer has an Allocations rail, so the old path
   that armed an asset here and placed it with "Place here" is deleted
   for good: placeArmed(), disarm(), the arm bar and the targeting class
   in the Issues lane, S.armed and S.placing, the arm/place/disarm
   dispatch. armAsset() stays as the one-line pointer ("Placing moved")
   for any button that still calls it. CSS v0.6.42 drops the arm-bar
   rules.
   The tile-lock test the popover render (v0.7.21) and the change
   handler (v0.7.22) each carried is now one function, tileClaim(row,
   planId): 'mine' when this row placed the tile (NLB.byAlloc; the untick
   is live), 'picker' when the tile holds the article without this row's
   print item (matched on the Picker; locked, RT-3), '' when no tile.
   Both call it; neither re-derives it. Slot count rule unchanged: an
   extra slot this board added is trimmed when its item is unticked;
   a seeded slot never is (Choice B, ruled 22 Oct; the Picker never
   trims).
   ── v0.7.23 — A PENDING UNTICK SHOWS UNTICKED ──
   v0.7.21 rendered the box checked whenever the plan was in a tile,
   so an untick (recorded in S.slateEdits) was redrawn ticked and the
   box looked dead. Now checked = in the row's current plans, or a
   Picker-matched tile (locked). A pending untick stays unticked; the
   pill goes gold; Save clears the tile.

   ── v0.7.22 — THE CHANGE HANDLER AGREES WITH THE POPOVER ──
   v0.7.21 freed the popover render but onSlateChange still carried
   the v0.7.13 guard and re-ticked the box. Both now use the same
   test: a tile this row placed (NLB.byAlloc) unticks; a tile holding
   the article only (Picker match) does not, and says so.

   ── v0.7.21 — A TILE THIS ROW PLACED STAYS LIVE ──
   Found in Reserved Tiles S1 test 1 (22 Oct): the plan popover still
   applied v0.7.13 ("a tile holding the article locks the tick"), so a
   plan placed by the Allocator could not be unticked after a reload.
   Since v0.7.19 the untick takes print item and article back in one
   batch, so the lock is now wrong for tiles this row placed. Rule:
     Tile placed by this row (NLB.byAlloc):  ticked, LIVE, "In a tile".
                                             Untick + Save clears both.
     Tile holding the article only (Picker): ticked, greyed, locked,
                                             "In a tile". Freed on the
                                             Picker (RT-3).
   No other change. CSS v0.6.41 unchanged.

   ── v0.7.20 — SLOT COUNT RULE; TILES NUMBERED THE PICKER'S WAY;
      TOASTS ON THE SHARED RAIL ──
   22 Oct 2026. Reserved Tiles Build S1, after the v0.7.19 retest
   passed. Three changes, one file. CSS v0.6.41 unchanged.
   1. SLOT COUNT RULE (Jeff's ruling, 22 Oct). A plan keeps as many
      article slots as its title's Default Layout seeds, or as many
      as are filled, whichever is larger. After an untick clears a
      tile, the plan is read back; when it now holds more empty
      article slots than that allows, the highest-positioned empty
      ones are deleted (124 `delete`), wherever the clear happened.
      Seven filled, clear slot two: slot two goes, the other six
      stay. Four filled on six seeded: nothing goes. The seed count
      is read from the Data Worker's /catalog?taId= (layout.rows with
      assetType article), once per title per page load. If the
      catalog cannot be read the slot is kept and the toast says so;
      a kept slot is never wrong, only untidy. Count, not position:
      a slot's number never decides whether it survives. The Picker's
      Remove slot should adopt the same rule (S2).
   2. TILE NUMBERS. The Save toast named the CMS position ("article
      slot 27") while the Picker numbers article tiles 1..n in
      position order. The toast now counts the Picker's way: "Placed
      in WLN-902A · article tile 8 (added)". Same for "already in".
   3. TOASTS. note() hands every message to the shared rail
      (IxToast.show, ix-success-toast) when it is loaded, instead of
      the span wedged beside the mode switcher in the app bar.
      Standing rule (Jeff, 22 Oct): an error toast persists until
      dismissed; a success may fade. The rail already does that
      (err sticky, ok 2.8 s); the held Save landing stays sticky.
      When the rail is not loaded the app-bar span is the fallback,
      and there too an error now holds until ×. fetchData no longer
      erases a held message on refetch.
   HARDCODING: none new. The rule in 1 is a rule, not a value; the
   seed count comes from the title's Default Layout through the
   Worker. ix-success-toast v1.0.1 must be in the T-A body for 3.
   Includes all of v0.7.19.
   ════════════════════════════════════════════════════════════════
   ── v0.7.19 — A TICK FILLS THE ARTICLE TOO; PLACE HERE RETIRED ──
   22 Oct 2026. Reserved Tiles Build S1, after tests A and D passed on
   v0.7.18. Four changes, one file.
   1. A tick on an article row that already has its article (green
      check: the ALLOCATIONS row's asset-article) fills the reserved
      tile with BOTH the print item and the article in the same Save:
      124 `fill`/`create` on asset-allocation-id as before, then 124
      `fill` on asset-article for the same block. The tile lands solid
      green with nothing left to match. Toast: "Placed in WLN-902A ·
      article slot 3, article filled." A row with no article reserves
      the tile only, as v0.7.18 did. Unticking takes back what the tick
      put there: when the tile's article is the row's own article, the
      clear batch clears asset-article and asset-allocation-id together,
      which is the pair the Data Worker (v1.0.75 /release-check)
      accepts. An article matched on the Picker is NOT the row's own
      article, so that clear is still refused with the Worker's
      sentence (RT-3). NLB.byAlloc now carries articleId per tile.
   2. "Place here" is retired. The asset-arming path on the Produce /
      Both / Assemble board (arm bar, Place here on every edition,
      placeArmed's loose-row create) did the same job a step later and
      produced loose rows the rail is about to lose. Clicking an asset
      row now says where to do it: Overview, tick the plan on the print
      item's row, Save. placeArmed is kept, unreachable, until the rail
      goes (Picker v1.50); delete both together.
   3. The placement toast is sticky. The Save result that names where
      each print item landed stays until dismissed (×), instead of
      auto-clearing at NOTE_DWELL; Jeff missed it during test A.
      note(msg, tone, hold) gains a third argument.
   4. The plan list under a row's chip no longer repeats the ROW's
      block reason ("Needs a type") beside every plan; it showed as if
      each plan needed a type. The reason is said once at the top of
      the list, and each plan shows its own date from the Pub Plans
      card, as that card does.
   CSS unchanged (ta-cadence-board-v0.6.41.css); the sticky × reuses
   .ix-revert.
   HARDCODING: none new. asset-article is ASSET_FIELD.article, the
   existing map.
   ════════════════════════════════════════════════════════════════
   ── v0.7.18 — ALLOCATE PLACES THE TILE (Reserved Tiles, RT-1 / RT-3) ──
   ── v0.7.18 — ALLOCATE PLACES THE TILE (Reserved Tiles, RT-1 / RT-3) ──
   22 Oct 2026. Reserved Tiles Build S1 (Reserved-Tiles-Scoping v0.2
   §5, build order step 4). Ticking a plan on an article row no longer
   only records intent on the ALLOCATIONS row: after Scenario 103B lands
   the Save, the board reads that plan from the Data Worker
   (/plan-board, derived from TA_CONFIG.planList) and puts the print
   item into the plan's lowest open article slot through Scenario 124
   `fill` on asset-allocation-id — or `create` a new article slot when
   none is open — exactly the Picker's own rule (HC-P-IPP5-1). The tile
   is RESERVED: the Picker offers Match article / Create article on it.
   Both writes are read back before the toast says done; the toast
   names the landing: "Placed in WLN-122B · article slot 6".
   Unticking a plan clears the reserved tile it holds there (124 `clear`
   on asset-allocation-id). A tile that already holds the matched
   article locks the tick as before ("In a tile"), which is RT-3 at the
   click; the Data Worker refuses the clear too (v1.0.75) if a stale
   render gets past it, and the Worker's sentence is shown.
   Allocating to a locked plan is refused at the click as before (RT-4).
   Scenario 103B is unchanged (v1.4.1). NL-BLOCKS read (loadNlBlocks)
   now also indexes asset-allocation-id, so the board knows which tile
   holds which print item (NLB.byAlloc). RT-5, RT-6 unchanged: Events,
   RE and ad rows keep their path. ⓘ popover: companion CSS corrected to
   v0.6.41 (it said v0.6.33); 124 and the Worker routes listed.
   CSS unchanged (ta-cadence-board-v0.6.41.css).
   HARDCODING: none new. The slot rule is HC-P-IPP5-1; the field slug
   comes from the board's blockFields.allocation.
   ════════════════════════════════════════════════════════════════
   INBXIFY T-A — PRINT ISSUE ALLOCATOR (was "Print Issue Slate Plan")
   Needs ix-refresh-helper-v1.1.0.js loaded BEFORE this file (page bus
   + write ledger). Without it the board works as v0.6.50 did.
   Companion: ta-cadence-board-v0.6.41.css — INDEPENDENTLY VERSIONED.
   Needs Data Worker ix-issue-data v1.0.17 (GET /plans with sections),
   at TA_CONFIG.planList (the full /plans URL).


   ── v0.7.17 — LINK EXISTING ARTICLES (a whole issue) ──
   8 Oct 2026. Jeff, yes. Issues built the old way (October 2026) have
   articles that no print item points at, so their Asset exists cells
   are empty. "Link existing articles (N)" sits in the magazine header
   whenever N article rows have no article and are not hidden. It opens
   ta-create-from-print v1.0.3's linkMany: every such row paired with its
   best article from this title, strong pairs ticked, one 103B batch,
   every row's read-back checked. Linked rows go into the write ledger
   (same as Create), so their checks show at once. Articles already
   linked to a row are left out of the pairing. CSS unchanged.

   ── v0.7.16 — CREATE ON THE ROW (Create from print, P1) ──
   8 Oct 2026. Ruled 7 Oct: Create lives on the Allocator. An article row
   with no article yet (and not hidden) shows a small "Create" in its
   Asset exists cell. It opens ta-create-from-print v1.0.0 in place: the
   print page beside the Intake files that match it, then the Asset Form
   (ta-asf v1.11.7), then Scenario 103B links the new article to this
   row. There is no tile here, so nothing is placed. When the palette
   closes, the board refetches, so the row shows the green check from a
   fresh read. If ta-create-from-print is not loaded, the click says so.
   CSS unchanged (ta-cadence-board-v0.6.41.css): Create uses ix-revert.

   ── v0.7.15 — ONE PLAIN FAILURE LINE ──
   IPP Build S7, 8 Oct 2026. Jeff ruled the wording. When the Data
   Worker cannot answer /plans, the board says exactly one thing:
   "Can't reach the data worker. Try again." — with the Retry link.
   The technical reason (status code, Worker error text) goes to the
   console only, never the page. "Lock state unknown" and "Plans are
   read-only:" no longer appear on failure. The loading line
   ("Checking which plans are locked…") is unchanged.
   Same ruling session: any plan not In Progress is read-only. That is
   config, not code — IX_CONFIG.lockedPlanStatuses = ["Locked","Next"],
   openPlanStatuses = ["In Progress"]. Next still drives the Pub Plans
   summary band; for editing it behaves exactly like Locked.
   HARDCODING: the failure line joins HC-P-S7-2 (board copy).

   ── v0.7.14 — LOCK AND SECTIONS FROM THE DATA WORKER; NO "OTHER" ──
   IPP Build S7, 8 Oct 2026. Rulings: A (read the Worker, no TA_CONFIG
   copy), B (sections for newsletter rows; Print ads and House ads keep
   their own groups, because the Allocator accounts for EVERY item in
   the printed magazine), and "Other" is removed everywhere.
     1 · ONE READ. On mount and on Refresh the board calls
         TA_CONFIG.planList?titleAdminId=<taItemId> (ix-issue-data
         /plans). It answers, per plan, locked and open, and once for
         the title, IX_CONFIG.sections. Nothing about lock or sections
         is typed into the page.
     2 · LOCK = the Worker's `locked` (IX_CONFIG.lockedPlanStatuses).
         LOCK_LABELS, isLockedStatus() and planningOptId() are gone, and
         so is the DOM planning-status lock warning. A locked plan is
         read-only on this board: its tick stays visible, ticked or not,
         and cannot change; a row sitting in a locked plan keeps its
         Type. Until the Worker answers, or if it fails, lock is UNKNOWN
         and every plan tick is read-only, with the reason and a Retry
         on the board. Save refuses any plan or type change that touches
         a locked or unknown plan, out loud, before anything is sent.
     3 · THE ASSIGN LIST is the plans the Worker calls open
         (IX_CONFIG.openPlanStatuses), plus any plan the row already
         has, so every tick on the row stays visible. Locked plans show
         "• Locked".
     4 · NO "OTHER". It is gone from the Type list. A row stored as
         Other, or with no type, shows "Pick a type" in salmon, sits
         in a "Needs a type" group at the top, and offers no plan. Pick
         a type and Save writes it (103B, as before). Once no row holds
         Other, the option can be deleted from the ALLOCATIONS
         collection. A row like that that already has a plan keeps
         showing it so it can be unticked.
     5 · GROUPS FROM SECTIONS. Live rows group as: Needs a type, then
         each IX_CONFIG.sections entry that has rows (its label, in its
         order), then "No newsletter section" (a type no section
         lists), then Print ads and House ads. A row can take a plan
         only when its type sits in exactly one section (never
         guessed, same rule as the Worker). SLATE_GROUPS is gone; the
         two ad group names stay here (HC-P-S7-1).
     6 · TYPE is read as a key (lowercase, hyphens), so an option named
         "Events page" and one named "events-page" read the same.
     Lane (board view): live = not locked and not known-closed; the
     rest is one click away as "others". Place refuses an unknown lock.
     lastSentPlan() now means "locked" in the Worker's sense; watch it
     if sent plans carry a status other than Locked.
     HARDCODING (provisional; numbers come from the doc chat):
       HC-P-S7-1  the Print ads / House ads group labels and sub-lines.
       HC-P-S7-2  the words "Pick a type", "Needs a type",
                  "No newsletter section" and the lock notes.
       HC-P-S7-3  SLATE_TYPES, the five type labels (existing table,
                  Other removed). Retire when the Worker answers the
                  ALLOCATIONS type options.
       RETIRED    LOCK_LABELS (and TA_CONFIG.optionIds.planningStatus
                  here).


   ── v0.7.13 — ONLY A TILE LOCKS THE TICK ──
   Ruled 7 Oct, replacing v0.7.12 (and the IA68 reading behind it):
   a plan's tick on this board is LIVE until that PubPlan has the
   article in one of its tiles. Then it is greyed and locked.
     In a tile (a slot):  ticked, greyed, locked, "In a tile". Taking
                          the article out of the tile on the Picker is
                          what frees it (ipp-picker v1.20 behaviour).
     In the rail:         saved on the row, or sitting on the plan as a
                          loose row (position >= UNPLACED_BASE), with
                          or without an article. Ticked and LIVE:
                          untick it, Save, and the plan comes off.
   Untick is a pending edit like any other: gold border on the pill,
   its own Cancel, the save bar counts it, nothing is written until
   Save. On Save 103B writes the row's remaining plans (none left =
   undecided, as before). If the article sat on that plan as a loose
   row, 124 deletes that row AFTER 103B lands, or "placed means
   assigned" (v0.7.11) would put the plan straight back. A Save that
   needs a loose-row delete with TA_CONFIG.makeBlockWriter unset is
   refused whole, out loud, before anything is sent.
     · Chips: SOLID now means "in a tile". A plan held only in the
       rail draws outline, so the chip never looks locked when the
       tick is live.
     · Release on the Picker (ipp-picker v1.21) is withdrawn; Picker
       goes to v1.22 = v1.20.
   CSS unchanged: ta-cadence-board-v0.6.40.css (.ixcb-opt--claimed is
   reused for the tile lock). No new hardcoding: UNPLACED_BASE is
   already logged (HC-CB-777-1).


   ── v0.7.12 — A SAVED ASSIGNMENT IS CLAIMED ──
   Ruled 7 Oct: once a row is assigned to a PubPlan, that PubPlan has
   claimed it. The Allocator can ADD plans; it can never take one off.
   Every saved plan, and every plan the article is placed in, shows
   ticked, greyed and disabled in the Assign list, and the change
   handler refuses an untick of any of them. A plan ticked in this edit
   and not yet saved can still be unticked (that is undoing the edit).
     Placed:      "In this newsletter"
     Saved only:  "Assigned"
   Releasing an assignment belongs to the PubPlan side.
   Pairs ta-cadence-board-v0.6.38.css (fixed pill width).

   ── v0.7.11 — PLACED MEANS ASSIGNED, NO "NOT RECORDED" STATE ──
   Ruled 7 Oct on the live list: a plan the row's article sits in is
   ALWAYS shown ticked, greyed, "In this newsletter" — whether or not
   the ALLOCATIONS row has recorded it. The v0.7.10 orphan state (gold
   ring, unticked "In this newsletter, not recorded") is removed.
     · rowPlans() = the stored plans plus every plan the article is
       placed in. So the chip, the list, the rail tick, the Unassigned
       filter and Hide all agree with the newsletter.
     · The record catches up on the row's next Save: any edit to that
       row writes the placed plan into publication-plans with it.
     · Unticking a placed plan stays refused (v0.7.10).
   CSS unchanged: still ta-cadence-board-v0.6.37.css (the gold-ring
   rule is now unused and harmless).


   ── v0.7.10 — THE PUBPLAN'S CLAIM WINS ──
   Ruled 7 Oct: once an article actually sits in a PubPlan, the
   Allocator cannot take that plan off the row. Taking the article out
   of the PubPlan (the Picker, ipp-picker v1.20) is what frees it, and
   the Picker writes the row's plans back through 103B so this board
   shows it unassigned on its next read.
     · In the Assign list, a plan the row's article is placed in is
       ticked and DISABLED, marked "In this newsletter". The change
       handler refuses an untick of such a plan as well.
     · A row whose article sits in a plan the row is NOT assigned to
       (old data: Inside This Issue on WLN-998, unassigned 7 Oct) shows
       that plan's chip solid with a gold ring, and no separate Assign
       button. The chip opens the list, where that plan is offered
       unticked with "In this newsletter, not recorded". Tick and Save
       records it; it then locks like any other.
   Companion CSS v0.6.37: the gold ring on that chip, the list note.


   ── v0.7.9 — TYPE SHOWS WHAT SLATE STORES, NOTHING ELSE ──
   Ruled 7 Oct: v0.7.8 displayed "Article" for a row stored as Other
   when an article was linked, without writing it. A value on screen
   that the CMS does not hold is the TOAST-TRUTH failure. Removed:
   savedType() returns the stored type (blank reads Other, as before
   v0.7.8). Wrong stored types are corrected by WRITING them (the Type
   column + Save), never by display. Hide lock (v0.7.8) is kept.
   Companion CSS unchanged: v0.6.36.


   ── v0.7.8 — A LINKED ARTICLE MAKES THE ROW AN ARTICLE; HIDE LOCKS ──
   Ruled 7 Oct (October issue read "Other" on every line while the
   articles existed):
     · Type was read from the SLATE type field alone, and a blank fell
       back to Other. Now a row whose stored type is blank or Other and
       which has an Article linked (data-article-id) reads as Article —
       for the tag, the group and PAID. Same rule the Picker ruled for
       "Other that can take an article". Display only: the SLATE type
       field is not rewritten. (Article shows as the checked option, so
       the list cannot store it; a stored backfill is a separate call.)
     · Hide is greyed out (disabled, with a reason on hover) while the
       row is allocated to a PubPlan — saved or pending — or its asset
       actually sits in one. Remove the assignment first. A row that is
       ALREADY hidden keeps the box live so it can always be unhidden.


   ── v0.7.7 — THE ROW, REDRAWN (allocator-row-mock v0.7, 7 Oct) ──
   Built from the approved mock. Seven columns:
     rail · Pg · Type · Title · PubPlan Assignment · Asset exists · Hide
     · Print Section is gone. Actual PP is gone as a column.
     · Type is back as an editable column (the slateCell kind='typ'
       path parked in v0.6.31; its 103B save path was never removed).
       Flat word plus a small chevron. A pending change takes the gold
       ix-picker-input--changed border and a small Cancel link.
     · The PubPlan chip carries what Actual PP used to: outline when
       assigned, SOLID (lane colour, white text) once the asset is
       actually in that newsletter. An asset sitting in a newsletter
       the row is NOT assigned to draws that newsletter's chip solid
       beside the others, so the mismatch is still visible.
     · No lane offset. Every chip starts at the left of its column;
       colour alone says which issue. Each chip carries its own lane.
     · Asset exists: a green circle with a white check, or nothing.
     · One checkbox, Hide = Park (held), reversible. A row stored as
       Not for NL shows as hidden; unticking returns it to undecided.
       Hidden rows sit under one collapsed Hidden band.
     · Rows stay where they are until Save: band and group are read
       from the SAVED type and disposition, so a pending edit shows on
       the row (gold border + Cancel) instead of making it jump.
     · Ad rows: Pg, Type and Title only. The Customer / OBLIGATION
       note is gone, and the whole-row page click is gone (it fought
       the Type list); the page number still opens the page.
     · Filter chip "Not for NL" becomes "Hidden".
     · Save sent a STORED type over a pending one (stored-first read in
       slateSave). Dormant since v0.6.31; fixed now Type is editable.
   Not in this version: loosePositionFrom from the Worker. This board
   does not call ix-issue-data, so UNPLACED_BASE (900) stays, matching
   the Worker's value. HC-CB-777-1 logged.
   These two are NOT a matched pair and have not been since 0.6.12.
   Requires ix-tokens v1.0.4+ (the CSS consumes --ix-ok-light).


   ── v0.7.6 — THE BOARD FITS THE WINDOW, SO SAVE IS ON SCREEN ──
   Live 6 Oct: the pinned save bar sat just below the bottom of the
   window. Cause: fitHeight set the board's height as a plain inline
   style, but the CSS sets height, min-height and max-height with
   !important (min(82vh, 900px)), and a stylesheet !important beats a
   plain inline style. So the measured fit was never applied; the board
   was 82% of the window tall, starting well down the page, and its
   foot ran past the bottom edge. This has been true since the CSS
   gained !important; the old in-list bar hid it.
     · fitHeight now sets all three with priority 'important', which
       does beat the stylesheet.
     · It measures from the board's place on the page (not where the
       window happens to be scrolled), so a page scrolled at mount time
       no longer inflates the height.
     · It runs again after every redraw, so a line added above the
       board after mount (the "‹ Print Issues" link) is allowed for.
     Companion CSS unchanged: v0.6.34.

   ── v0.7.5 — SAVE IS ALWAYS IN REACH (IPP Build S2) ──
   Ruled 6 Oct: the save bar sat above the table, so with the list
   scrolled it was out of sight and had to be scrolled back to.
     · "N changes pending · Cancel all changes · Save" is now drawn
       outside the scrolling list, at the foot of the board, which is
       fitted to the window: it sits at the bottom of the screen
       whenever changes are waiting, and is gone when nothing is.
     · Item 6 (the fixed-height board) is otherwise kept as is (option
       a): with Save pinned, the box hides nothing you need.
     · Needs ta-cadence-board-v0.6.34.css (the bar's foot-of-board
       look). With v0.6.33 it still works, with the old inline look.
     Header correction: the companion line said v0.6.22; the page loads
     v0.6.34 from this version on.

   ── v0.7.4 — THE ALLOCATOR STAYS WHERE YOU ARE (IPP Build S2) ──
   Live 6 Oct, assigning October items to WLN-998 from lower down
   the list:
     · NO JUMP TO THE TOP. Every redraw replaced the board, and with it
       the scrolling list, so ticking Not for NL, opening the Assign
       list or ticking a plan threw the view back to the first row
       (breaks the standing rule). renderAll now keeps the scroll
       position of the list, of every column body and of the page.
     · THE ASSIGN LIST CLOSES. It closed only on Done, Cancel or a
       second click on its own button, so it sat over the rows below
       and even outlived Save. Now it also closes on a click anywhere
       outside it, on Escape, and when Save starts. Ticking plans
       inside it still keeps it open (a row can take several plans).
     · THE LIST OPENS UPWARD when there is no room below it inside the
       board, instead of being cut off at the board's edge.
     · Not changed here: the board's fixed height (fitHeight and the
       CSS height cap). Whether the board should grow with the page is
       a ruling, and needs the CSS file too.
     Companion CSS unchanged.

   ── v0.7.3 — THE MISMATCH WARNING LOOSENS, AND CAN BE CLEARED ──
   Live 29 Sept: "Wyckoff Living_Oct26.pdf" against a stored
   "WyckoffLiving_Oct26test.pdf" warned, though it is the same issue.
     · Names are compared without ".pdf", letters and digits only, and
       now MATCH when either contains the other, so a copy saved as
       "…test", "…final" or "…v2" no longer warns. A different issue
       ("Sept26" against "Oct26") still does.
     · The warning carries a small "It's the right file" link (the
       override rule, UX-P-OVR-1). Clearing it is remembered in this
       browser for this issue and this stored file; replacing the file
       brings the check back.

   ── v0.7.2 — THE STORED PDF CAN BE REPLACED, AND SAYS WHICH IT IS ──
   Live 29 Sept: the October PDF was attached to the September issue,
   and v0.7.1 offered no way back.
     · Under "View the magazine": "Stored: <file name>" and a small
       Replace link. Replace opens the same field, filled with the
       current link, and writes the new one to every row through the
       same attach route, checked row by row. Gold border while it
       differs, Cancel reverts.
     · MISMATCH WARNING. The stored file's name is compared with the
       issue's source (letters and digits only, since Uploadcare drops
       dashes and spaces). If they differ, a salmon line says so:
       "This PDF's name does not match the issue's source". It warns,
       never blocks: a renamed file can be the right one.

   ── v0.7.1 — STEP B-3 · EVERY ROW OPENS ITS PAGE (29 Sept) ──
   Needs ix-pdf-pager-v1.0.0.js (and ix-lightbox v1.1.0) loaded before
   this file. Without them, pages open in a new tab, as before.
     · The PG cell is a button on every row: it opens the stored PDF in
       an in-page viewer at that row's pdf-page (printed page as the
       fallback). Ad rows open from anywhere on the row, since they
       carry no other controls.
     · "View the magazine" under the cover opens the same viewer at
       page 1, in-page, instead of a new tab.
     · ATTACH THE STORED PDF. An issue whose rows carry no print-pdf-url
       (issues finished before Step B-0) shows, under the cover, "No
       stored PDF · Attach it". Paste the Uploadcare URL once: it is
       written to every row of the issue through 103B v1.3.4's new
       attach route and checked row by row (TOAST-TRUTH). Editing rules
       apply: gold border while pending, Cancel reverts. Confirmed rows
       go into the ledger, so the viewer works at once, no reload.

   ── v0.7.0 — STEP B-1 · PRINT ADS AND HOUSE ADS (ruled 29 Sept) ──
   Ads are a record of what printed and a sales signal, not decisions.
     · Two sections of their own, after Articles and Front of book &
       other: PRINT ADS and HOUSE ADS, each in page order. The old
       "Advertising" group is gone.
     · An ad row has no Assign, no Park, no Not for NL. The section
       column shows the ad size (read from data-ad-size), and one wide
       cell shows, for a print ad, whether the advertiser is already a
       CUSTOMER on this title (matched against the page's CMS customer
       list, the same one the Intake Review suggests from) and that it
       reaches the newsletter by fulfilling an OBLIGATION. "Not a
       customer" is a sales prospect: buys print, not the newsletter.
       House ads are the publisher's own, so no customer check.
     · Ads leave the decision counts: the undecided badge, Unassigned
       and Not for NL count content only; the badge adds "· N ads".
     · The legacy `ad` and `advertorial` types are dropped (the CMS
       filter found no rows; the options are being deleted). PAID
       follows the rule or the hand override only.
     · ⓘ blurb mentions ads. Entry point for Print Ads as Input (PA-0+).

   ── v0.6.54 — PAID FOLLOWS THE RULE, OR THE HAND (29 Sept) ──
   PAID showed only for the old `advertorial` type, which nothing has
   written since v3.4.0, and the Customer was never read. Now:
     · The rule (D-CB-7): an Article with a Customer is PAID.
     · The override wins, either way: paid-override "paid" shows PAID
       on any row; "not-paid" suppresses it and shows a muted NOT PAID
       so a deliberate exception is visible. Its reason (paid-note) is
       the tag's hover text; the rule's hover names the Customer.
     · Legacy `advertorial` rows keep PAID until that option is gone.
     · Reads three new bindings on .slate-item: data-suggested-customer,
       data-paid-override, data-paid-note. Rows just sent by the Intake
       Review (v1.5.3) show it at once, from the ledger.
   Editing the override here is a later step (it needs a 103B save
   route change); it is set in the Intake Review for now.

   ── v0.6.53 — "VIEW THE MAGAZINE" SITS UNDER THE COVER (29 Sept) ──
   First live look: the link rendered in the gold bar in gold text
   (ix-btn--ghost inherits --ix-gold there), so it was invisible until
   hovered, and it sat far from the thing it opens. Ruled 29 Sept: it
   belongs beneath the cover image.
     · Removed from the gold bar. Rendered under the cover and its
       filename caption as a full-width secondary button, "View the
       magazine ↗", teal on white with a teal border. Colors are
       inline-important (cascade law: this renders inside
       .publisher-wrapper).
     · Same rule as before: no stored PDF, no button. Never a dead
       control.
   Nothing else changes.

   ── v0.6.52 — THIS SURFACE IS THE PRINT ISSUE ALLOCATOR (29 Sept) ──

   Naming ruled 29 Sept. The Print Issues tab holds three surfaces
   and each names itself and its family:
       Print Issues                     the list (ta-print-issues)
       Print Issue · Intake Review      ta-print-review
       Print Issue · Allocator          THIS surface
   The rows live in the ALLOCATIONS collection (was SLATE; display
   name only). "Board" and "Slate Plan" are retired from UI copy.
     · The teal bar: a small PRINT ISSUE · ALLOCATOR eyebrow above the
       issue name, which is the title. No issue picked (Studio host):
       the title reads "All print issues".
     · The Studio pill reads "Print Issue Allocator ›".
     · Every remaining "board" in UI copy (error lines, the name-this
       field, the view switch's label) says Allocator.
     · ⓘ title and scenario name follow (103B · Allocations Writer).
   FILENAME STAYS ta-cadence-board, and so do every class, attribute
   and ledger key a script reads (.slate-item, data-slate-id, the
   'slate' topic, InbxCadenceBoard). They are contracts (UX-014).
   Nothing else changes from v0.6.51.

   ── v0.6.51 — A SAVE IS NEVER THROWN AWAY (the Park defect) ──

   Proven live 29 Sept: Park was saved (103B confirmed it, the CMS
   showed "held") and the row came back unparked. The cause was not
   the v0.6.48 re-pull itself. renderAll() calls harvestSlate() on
   EVERY Overview render, and the hidden list is what Webflow
   rendered at page load, so the first render after a save (the one
   fetchData('save') triggers) put every pre-save value back. The
   v0.6.41 fix (apply landed values in memory) lasted one render.
   slateDelete() had the same flaw: it re-harvested, so a deleted
   row came straight back.

   The fix is the tab-wide rule from ix-refresh-helper v1.1.0: A
   CONFIRMED WRITE OUTRANKS ANY READ THAT HAS NOT CAUGHT UP WITH IT.
     · Every row 103B confirms is recorded in the ledger (disposition
       and type as labels, publication-plans as sorted ids). A delete
       is recorded as { _deleted: true }.
     · harvestSlate() reads the page, then lays the ledger over it:
       pending values replace stale ones, deleted rows are dropped,
       and rows the page does not have yet (new from the review) are
       added from the ledger. When the page catches up (a reload),
       the ledger entry settles and disappears on its own.
     · The board announces its own saves and deletes on the bus
       ('slate:written'), so the Allocator's tallies move too, and it
       redraws when anything else announces SLATE writes (the review's
       Finish), which is what lets Finish stop reloading the page.

   ALSO IN v0.6.51:
     · TITLE COLUMN READS print-title. From review v1.4.0 the SLATE
       Name says what a row is ("August 2026 - T · p8 · Other · …")
       and the printed title alone lives in print-title, bound as
       data-print-title. No binding, or an older row: Name, as before.
     · "View the magazine" can finally light. v0.6.49's header said
       harvestSlate() read data-print-pdf-url; it never did, so
       firstOf('pdfUrl') was always empty. It is read now, with
       data-pdf-page.
     · The four new SLATE types have labels: Events page, RE page,
       Print ad, House ad. Print ad and House ad group under
       Advertising until B-1 gives ads their own sections. (Review
       v1.4.0's header says "Front of book & other"; this supersedes.)
     · ⓘ blurb says the board holds its own saves.

   ── v0.6.50 — THE VERSION CHIP TELLS THE TRUTH, VIA ⓘ ──

   Two fixes in one. The chip read v0.6.47 on live v0.6.49 because
   the VERSION constant was never bumped in 48/49 — the header
   comment moved, the constant did not. Bumped, and the miss cannot
   silently recur: the chip is now IxInfo.badge(...) (ix-info
   v1.0.0), the ⓘ affordance ruled 29 Sept — file + version, a
   plain-language account of how this surface works, and the Make
   scenarios it talks to. STANDING RULE: every T-A module adopts
   the ⓘ as it next ships. Falls back to the plain chip when
   ix-info is not loaded — a missing script never costs the badge.

   ── v0.6.49 — VIEW THE MAGAZINE (28 Sept ruling: the pager is
   permanent) ──

   The slate is the record of what was printed, so the printed thing
   should be viewable where its record lives. harvestSlate() now
   reads data-print-pdf-url off the hidden rows (mirror of
   data-cover-url), and when any row carries it the gold bar offers
   "View the magazine ↗" — the stored PDF in a new tab, where the
   native viewer supplies page-turn and thumbnails until the embedded
   ix-pdf-pager arrives. No url, no button: the affordance never
   renders dead. The url starts flowing in Step B (SLATE field
   print-pdf-url + 103B v1.3 + review v1.4.0 sending it on Finish +
   the Webflow attr binding); existing issues backfill from
   Uploadcare.


   ── v0.6.48 — THE BOARD REFRESHES ITSELF AFTER A SAVE ──

   First live allocation (28 Sept) surfaced it: after Save the board
   kept stale fetched state until the operator pressed refresh. The
   save success path now calls fetchData('save') — the same re-pull
   the refresh button runs — so tallies, assignment chips and ACTUAL
   PP redraw on their own. Local rows are untouched (the v0.6.41
   no-harvest rule stands); failed rows keep their pending edits and
   gold borders. Part of the adopted refresh architecture: each
   module re-pulls its own fetched data after its own writes; the
   cross-module ix refresh bus is the next platform piece.



   ── v0.6.24 — MEMBERSHIP IS A FIELD, NOT A GUESS ──

   v0.6.23 IS BROKEN — DO NOT RUN IT. A bad splice deleted ten live
   functions (slateRows, planNo, planLabel, planLetter, editionsOf,
   highestPlan, nextIssueNo, lastSentPlan, lastSentLabel,
   lastEditionCount) while replacing openIssues. The file stayed
   syntactically valid, so `node --check` passed and the board threw
   at mount instead — a blank Studio panel with no board at all.
   v0.6.24 is v0.6.22 with the change applied surgically.

   Nothing said which cadence board a PUBLICATION PLAN belongs to, so
   Editions and the assignment columns were guessing. v0.6.21 took the
   first four plans harvested — which offered a tick-box for putting a
   September article into WLN-117, an issue that shipped in July.
   v0.6.22 narrowed that to plans at or above the gate's Start at,
   still the wrong question: Start at is about the plans being
   CREATED, not the ones this board already covers. Under it 119A,
   119B and 120A were invisible on the September board, which is
   exactly where they live.

   PUBLICATION PLAN . cadence-label now carries membership, read as
   data-cadence-label on pubplan-item. Same string the operator types
   in the gold bar. A plan belongs to one board and nothing else.

   Considered and rejected:
     · A DATE RANGE. Plans would drift in and out as send dates move,
       and one built early for a later cycle would land on the wrong
       board. An explicit label cannot be wrong by accident.
     · SLATE.publication-plan, working backwards from assignment. That
       is the work the operator has not done yet, so the board would
       show nothing until it was finished — empty exactly when it is
       most needed.
     · source. A filename identifies a PDF, not a working period, and
       "June-August 2026" spans three of them.

   AN UNTITLED BOARD OWNS NOTHING. With no label there is nothing to
   match, and the strip says so rather than falling back to a
   proximity guess and quietly showing the wrong issues again.

   ── v0.6.22 — NAME IS THE TRUTH ──

   The board displayed issues from `data-issue-label`, bound to
   PUBLICATION PLAN's "Issue Number Display". That field is already
   wrong on two of six live rows: WLN-120A publishes as "120" and
   WLN-117B as "117". Both dropped their edition letter, which is why
   Overview showed a bare "120" while the operator was working on
   120A.

   The field is a leftover. It was needed when one PubPlan was
   expected to span several newsletters and so required a label
   distinct from the numeric key. One plan per newsletter makes it a
   hand-maintained restatement of two other fields, and a field that
   restates other fields drifts. It has.

   THE PLAN'S NAME IS NOW PRIMARY. "WLN-120A" is what the Add-a-
   PubPlan modal composes, what the CMS lists, and what the operator
   calls it. issueLabel survives only as a last resort for a row whose
   Name never bound.

   THE EDITION LETTER IS PARSED FROM THE NAME, off the tail. No
   letter means A — WLN-118 is the first edition of 118, not an
   edition-less oddity.

   NOT THE SAME THING as the modal's Edition field, which takes
   "Holiday" or "Spring". That is an editorial label; this is a
   positional letter within an issue. They must not collapse into
   each other.

   EDITIONS AND THE ASSIGNMENT COLUMNS NOW SHOW WHAT IS BEING SET UP,
   not the last four plans that happened to be harvested. openIssues()
   returned plans in DOM order and called them open, so September's
   manifest offered a tick-box for putting an article in WLN-117 —
   an issue that shipped in July. Only plans at or above the gate's
   Start at are eligible now, so before anything is created the strip
   is honestly empty and the note says assignment is closed.

   ── v0.6.22 — THE SETUP BOX, PER ITS OWN MOCKUP ──

   Built from inbxify-cadence-setup-box-v0.1, which is a far fuller
   design than the row of controls that stood in for it.

   GENERATE WORKS. So does the proposal, and Change it. All three are
   arithmetic on values already in the browser, so none of them needs
   a scenario — only Create these does. The box is genuinely usable
   now rather than a disabled sketch: the operator can shape the
   cadence, see every send date and gap, and reject it, before
   anything is written.

   THREE STAGES, one visible at a time, per the mockup:
     controls  →  Generate  →  proposal  →  Create these / Change it

   The proposal is not a summary line. Each issue is a card carrying
   its edition letters, each send date, and the gap from the one
   before — including the gap from the last issue already built, which
   is the number that says whether the new cadence actually follows on
   or leaves a hole.

   THE REFERENCE BLOCK carries what the mockup asks for: the last
   issue's number, every edition on it with its send date, and its
   status. Dates are printed VERBATIM from the plan rows. They are
   free text on the collection and parsing them to reformat would be
   a guess; the operator recognises their own dates.

   START AT AND FIRST EDITION are kept, though the mockup has neither.
   The mockup runs the numbering on from LAST with no way to disagree,
   and that is exactly what made 120B impossible to express while 120A
   sat built. Suggested from what exists, overridable, and the
   proposal recomputes from whatever is in them.

   ── v0.6.21 — "LAST SENT" WAS THE WRONG ANCHOR ──

   The reference line led with "Last sent 119B" while the operator was
   working on 120A. Both facts were true — 120A is built and has not
   gone out — and the line was still wrong, because it answered a
   question nobody was asking.

   Someone working issues ahead of the send does not orient by what
   shipped. They orient by what EXISTS: the furthest plan already
   made. That is the number the next one has to clear, and it is the
   only one the gate needs. "Last sent" is dropped.

   The line now reads the highest plan and nothing else, so a stray
   row is unmistakable rather than a second fact competing with a
   misleading first one.

   ── v0.6.20 — GOLD BAR SETTLED, MOCKUP MEASUREMENTS ──

   The surface was built by eye against mockup v0.9 rather than from
   its stylesheet, and every number drifted: 16px gutters where the
   mockup has 24, a 190px cover where it has 238, and control labels
   set as uppercase mono at 10px where the mockup has plain 11.5px
   body text. Those labels were the expensive mistake — wide, so the
   control row wrapped to three lines and the gate ate half the
   viewport.

   Companion CSS v0.6.18 is now taken from the mockup's own rules.
   Copy here is cut to match: the gate note is one short line, not a
   paragraph, and the labels read "Split into" rather than "SPLIT
   INTO".

   THE GOLD BAR IS SETTLED: teal at full strength, everywhere on it.

   The colour argument was mine and it was badly framed. --ix-gold
   carries exactly ONE legible colour — teal at 5.11:1 — and I had
   built the bar out of faded teals that all failed: source line
   2.66:1, placeholder 2.25:1, cancel link 3.19:1. Three of five, two
   of them worse than the white that got questioned.

   Using teal at full strength for every element on the bar solves it
   with no new token and no darkened bed. Nothing on that bar is
   secondary enough to earn a faded tone.

   Worth keeping: contrast-audit.py reads solid hex pairs. Every one
   of those failures was rgba alpha over a background, which it cannot
   composite, so it reported a clean pass throughout. A clean audit is
   not evidence that a surface passes.

   The title carries no border. Its left padding is zero so the first
   letter lines up with the cover image below it, and the source
   filename is gone from the right — it already sits under the cover.

   ── v0.6.47 — laneCount DECLARED WHERE IT IS USED ──

   v0.6.46 declared laneCount beside SPAN in slateRows() and read it
   in overviewHtml(), a different function. ReferenceError on every
   render, and because the whole board is one innerHTML assignment,
   the throw took the entire surface with it — blank page, not a
   missing attribute.

   It moves into overviewHtml() next to the markup that consumes it.

   Worth saying plainly: SPAN and laneCount are not siblings. SPAN is
   a row-building constant; laneCount is a table-level fact. Putting
   the new line next to a line that looked similar is what caused
   this, and node --check cannot catch it — the reference is legal
   JavaScript right up until it runs.

   ── v0.6.46 — ASSIGNMENT TAKES THE WIDTH IT NEEDS, TITLE GIVES IT ──

   v0.6.45 fixed the assignment column at 26%, which holds about three
   lanes. A five-issue parse would have clipped its own pills.

   The three columns that carry the decision — PubPlan Assignment,
   Asset, Actual PP — are the priority and keep their room. Title is
   the column with slack in it, so Title is now the one that yields:
   its col is width:auto and it takes whatever is left.

   The table carries data-lanes, the count of distinct plans in this
   manifest. CSS sizes the assignment column from it. The JS does not
   compute a width and does not write a style attribute; it reports a
   count and the stylesheet decides what that is worth.

   The width is capped at 46% of the table. Past that Title would fall
   below a readable width on a laptop, and clipping a pill is the
   lesser loss — the pill carries a short label and a title attribute,
   the headline does not. So a five-lane parse on a narrow viewport
   clips rather than pushing the table off the page, which is the
   failure v0.6.45 shipped.

   The table wrapper stays overflow:hidden deliberately. Setting
   overflow-x:auto to scroll instead would force overflow-y to auto as
   well, and the assignment popover — which relies on the cell
   escaping the wrapper — would be clipped at the row.

   ── v0.6.45 — THE NEW COLUMNS JOIN THE COLGROUP ──

   v0.6.44 added two cells to every row and two headers, and left the
   colgroup at six cols. This table is table-layout:fixed, so the
   colgroup is the width authority: two unlisted columns take their
   width from content instead, the declared percentages no longer
   describe the table, and the whole thing runs off the right edge.
   Pixel widths on the th and td made it worse rather than better —
   under fixed layout they add to a total that was already 100%.

   The colgroup now has eight cols and the percentages are
   redistributed, still totalling 100. Section and Title give up the
   room, because they were the two carrying slack.

   THE ISSUE COLUMN IS THE CONSTRAINT WORTH STATING. At 26% it holds
   about three lanes at the 96px step. Two issues fit with room to
   spare, which is October. Five would not, and no redistribution of
   the other columns buys enough — five lanes is 468px and the table
   is not wide enough for that plus a readable Title. When a five-issue
   parse actually happens the step has to shrink, or the lane has to
   stop being a fixed offset. Not solved here, and not pretended
   otherwise.

   ── v0.6.44 — ASSET AND ACTUAL PLACEMENT AS REPORTING COLUMNS ──

   The manifest said what the allocation plan INTENDS. Two columns now
   say what is true: whether an asset exists for the row, and which
   PubPlan that asset actually sits in.

   Neither is new knowledge. harvestSlate already read the four asset
   refs to decide THAT one exists, then discarded the id; it keeps it
   now. placementOf() already resolves both eras — legacy slots on the
   PubPlan, and NL-BLOCKS rows — and has since v0.6.11. Nothing
   consulted either from this table.

   The columns REPORT. They do not judge. A row allocated to 121A
   whose asset sits in 122A shows 122A plainly and says nothing about
   the disagreement; reading the two columns side by side is the
   point, and a warning badge would be the surface deciding which of
   the two is the mistake.

   Three honest states, and the third one matters:
     no asset             — and —
     asset, not placed     ✓ and "Not placed"
     asset, placed         ✓ and the plan names
   Plus a fourth that is not a state but an admission: legacy
   placement needs no fetch and renders at once, so "…" appears only
   when legacy found nothing AND NL-BLOCKS has not answered yet. An
   asset placed the old way never flickers through it. Reporting
   "Not placed" while the answer is still in flight is the same class
   of error as reporting absence because a lookup failed.

   SPAN goes 6 to 8. It is the colspan of the empty-filter and band
   separator rows, so a stale value silently shortens every rule
   across the table.

   ── v0.6.43 — LANE STYLING LEAVES THE JS ──

   v0.6.42 wrote the lane offset and the pill colours as inline style
   strings, because the live stylesheet version was unconfirmed and
   shipping the behaviour mattered more than shipping it in the right
   place. CSS v0.6.27 is confirmed, so the whole block moves to
   ta-cadence-board-v0.6.28.css.

   The JS now writes data-lane and nothing else. Offset, pill width,
   colour, border and hover all live in the stylesheet, keyed off that
   attribute. The LANE_INK table and the color-mix strings are gone
   from here; no colour value originates in this file.

   REQUIRES CSS v0.6.28. On v0.6.27 the pills render in the old flat
   teal with no offset — degraded, not broken.

   ── v0.6.42 — LANES READ AS LANES ──

   The 18px step was a guess made before the column was full width,
   and it left the pills bunched against the left edge with all the
   space to their right unused. The step is now 96px and the pill has
   a floor width, so an issue occupies a position rather than an
   indent. Five lanes fit inside the column at this size.

   Each lane also takes its own colour. Every value comes from the ix
   token set: teal, blue, gold, salmon, then ok. No new hex enters the
   platform here. The tint and the border are derived from the same
   ink with color-mix, so a lane is one token and everything else
   follows it. Past five lanes the palette repeats, which is honest
   about there being five distinguishable colours and not eight.

   Colour is never the only signal. The pill still carries the issue
   label, so a colourblind read or a greyscale print loses nothing.

   Unassigned no longer counts Not-for-NL rows. Those will never take
   an assignment, so counting them as outstanding work made the pill
   read 4 when there was nothing left to do. Parked rows still count:
   parked means not this issue, not never, and they come back.

   Still inline rather than in the stylesheet, because the live CSS
   version has not been confirmed. Every value is a var() with an ix
   token fallback, so moving the block into ta-cadence-board.css later
   changes where it lives and nothing about what it does.

   ── v0.6.41 — A SAVE THAT LANDED IS NOT RE-READ FROM A STALE PAGE ──

   slateSave() cleared the pending edits on success and then called
   harvestSlate(). That DOM was rendered by Webflow at page load and
   cannot have changed: the write went to the CMS server-side, and
   nothing republishes the page. So every row fell back to its
   pre-save value and the board discarded the result of its own save.

   Park and Not for NL showed it most plainly, because the tick simply
   vanished. Assignment hid it, because the habit after assigning is
   to reload, and a reload does re-render the collection.

   The landed values are now applied to the rows in memory, and
   harvestSlate() is not called again. The board holds what it wrote
   until the page is reloaded, at which point Webflow serves the same
   values from the CMS.

   This is a display truth, not a write fix. The writes were always
   landing. 103B was never the problem.

   ── v0.6.40 — THE MANIFEST SORTS BY ISSUE ──

   Live rows sorted by page number alone, so the two issues in an
   October parse interleaved and the allocation could only be read a
   row at a time. Issue is now the first key inside the live band:
   121A together, then 122A, then everything unassigned, and page
   order inside each.

   Lane order and sort order are the same sequence, so the indent a
   row carries matches the block it sits in.

   It sorts on the SAVED assignment, never the pending one. Sorting
   on pending would yank a row out from under the cursor the instant
   a plan was ticked, before Save was pressed. Rows move when the
   write lands, which is what was asked for.

   Unassigned sorts last rather than first. It is the work still to
   do, and it collects at the bottom the way Parked and Not-for-NL
   already do.

   slateLanes() also reads saved plans now, for the same reason: a
   lane that renumbered mid-edit would move every other badge on the
   page sideways.

   ── v0.6.39 — THE PILL IS THE EDIT CONTROL ──

   An assigned row showed its issue as a flat chip with a small pencil
   beside it. The pencil opened the picker, the chip did nothing, and
   the chip is what the operator aims at.

   The chip is now a button carrying the same slate-pop action, so
   clicking the issue reopens the picker with the current selection
   checked. The pencil stays, because a row assigned to two plans
   shows a "+1" rather than a second chip and that still needs a
   target. The +1 is clickable for the same reason.

   Rendered as a real button, not a span with a handler, so it is
   reachable by keyboard and announces as a control. Its border and
   cursor are set inline because .ixcb-chip was written for a span
   and resets neither; the stylesheet is untouched by this version.

   ── v0.6.38 — ASSIGNED ISSUES SIT IN LANES ──

   Every assigned badge started at the same left edge, so telling
   which row belongs to which issue meant reading each label. The
   badge now indents by a small step per issue, and the same issue
   lines up down the column.

   Lanes are built from the plans actually used in this manifest, not
   from every plan on the title. WLN carries 28 plans; lanes against
   28 would indent past the cell. October uses two, so two lanes.

   Order is issue number ascending, so the earliest issue is lane 0
   and the order does not shift when rows are re-sorted or filtered.
   A row assigned to more than one plan takes its lowest lane; one
   badge cannot sit in two lanes.

   The step is inline as calc(var(--ixcb-lane-step, 18px) * lane), so
   no stylesheet change ships with this and the step can be overridden
   by defining --ixcb-lane-step anywhere above .ixcb-root. Five lanes
   costs 72px, which the cell already has. Unassigned rows keep the
   full-width dropdown at lane 0.

   ── v0.6.37 — PLAN ASSIGNMENT READS CHILD TEXT, NOT ATTRIBUTES ──

   harvestSlate() read the assigned plan from data-plan-id and
   data-plan-label on .slate-plan. Neither attribute was ever bound
   in the Designer, so plans came back empty on every row, and every
   row rendered "Assign..." no matter what the CMS held.

   Webflow will not expose a CMS item id as a custom attribute value
   inside a nested collection list, so the id now arrives the way
   .pubplan-id already delivers it: a bound text block. The Designer
   adds .slate-plan-id inside .slate-plan, bound to the PUBLICATION
   PLANS field "(Self) This PUBPLAN ID". The label is the .slate-plan
   text block that was already there.

   The attribute read stays first. If those attributes are ever bound
   they win and nothing here changes. The child-text read is the
   fallback, and it is what is live today.

   Two DOM facts this has to survive. The class .slate-plan sits on
   the collection item and on the text block inside it, so
   querySelectorAll returns each plan twice; the inner copy carries no
   .slate-plan-id child, yields nothing, and is dropped. And the outer
   element textContent is label and id run together, so the label is
   never taken from the outer element, only from the inner text block,
   with the id stripped as a last resort.

   ── v0.6.36 — ONE REFRESH CONTROL, NOT ANOTHER ONE ──

   The appbar hand-rolled its refresh: a text button reading
   "\u21bb Refresh" with its own spinner span and its own disabled
   state. Asset Library shows a bordered icon square, Newsletters
   shows the same square, and this showed a text link — three
   surfaces, three refreshes, all doing one job.

   ix-header has owned the canonical control since v1.0.0.
   IxHeader.refreshBtn() emits it and ix-header's CSS carries the
   size, border, hover and .is-spinning state, so every surface that
   calls it looks and behaves identically. That is the whole point of
   the module and this file was ignoring it.

   The spin is now driven by the class ix-header already styles
   rather than by a span this file drew.

   SOFT DEPENDENCY, unlike ta-print-issues. If ix-header is absent
   the old text button renders and still works — the board mounts on
   deployments this file cannot see, and a missing stylesheet must
   not cost the ability to reload.

   NOT CHANGED, deliberately: the mode switcher, the brand and the
   version badge stay. They are board chrome, not page chrome. The
   appbar is a toolbar INSIDE a panel, not a T-A page header, so
   IxHeader.render() would be the wrong shape for it — and when the
   board is nested under Print Issues the page header is already
   there, one level up.


   ── v0.6.35 — ROW ZERO IS NOT THE ISSUE ──

   The cover and the page count were read off S.slate[0] — whichever
   row happens to sort first. Every per-ISSUE field is repeated on
   every row of a parse, so row zero is only right when all sixteen
   are filled. Fill fifteen and leave page 4 blank, and the board
   shows a placeholder while the Print Issues index shows the cover,
   which is exactly what happened.

   These are issue facts, not row facts. They now scan for the first
   row that HAS a value, the same way ta-print-issues does — the two
   surfaces read the same data and must not disagree about it.

   Applies to `cover-url`, `print-issue-name` and `print-issue-pages`.
   The board also prefers the issue NAME over the source filename in
   the gold bar now that the name exists, falling back to the filename
   styled as a fallback.

   Page count comes from `print-issue-pages` when set, and only falls
   back to the highest page number in the manifest — which is the LAST
   ITEM'S page, not the issue's length. September reads 36 that way
   and the PDF is 40.

   The repetition is the root cause and this is a workaround for it.
   A PRINT ISSUE collection makes all four of these a single value on
   a parent row and the scan disappears.


   ── v0.6.34 — ONE ISSUE AT A TIME ──

   harvestSlate() took every SLATE row on the title. With one print
   issue that is invisible; with two it is wrong — September's
   manifest would carry August's rows and every count would be the
   sum of both.

   It now filters on `data-source` against window.IX_PRINT_ISSUE,
   which ta-print-issues publishes when an issue is picked. Read on
   every harvest, so mount order does not matter, and the board
   re-harvests on `ix:print-issue-change` so a pick re-renders it.

   NULL MEANS ALL, deliberately. On a deployment without the index
   the global is never set and the board behaves exactly as it did
   in v0.6.33. Nothing to configure and nothing to break.

   Pending edits are DROPPED on an issue change. They belong to rows
   that are no longer on screen, and carrying them across would let
   a Save write to a manifest the operator has left.


   ── v0.6.33 — IT HAS ITS OWN TAB NOW ──

   A `PrintIssue` tab was added in Designer on Sep 5, so the board
   stops squatting in Studio. findHost() tries it directly, ahead of
   the shared-Studio fallback, and mounts unshared — which means it
   no longer hides Studio's own children to make room.

   The Studio fallback STAYS. It is what keeps the board reachable on
   a site where the tab has not been added yet, and D-CB-24's rule
   still holds there: sharing hides legacy children, never removes
   them. Delete the fallback only when no deployment lacks the tab.


   ── v0.6.32 — A BAND OVER EVERYTHING SAYS NOTHING ──

   v0.6.31 grouped by `type`, which is empty on all sixteen live rows.
   rowType() falls back to 'other' for DISPLAY, so every row landed in
   one band labelled "Front of book & other" — a heading covering the
   whole table, and wrong about most of it.

   Bands now render only when the live rows actually split across more
   than one group. One group means no bands, which is the honest
   rendering of a manifest with no types stored. They appear on their
   own the moment types exist, and the grouping ORDER still applies
   underneath either way.

   Also: the term column could not hold "Park / Not for NL" at 11% and
   the cell's overflow:hidden clipped the first checkbox to a stray
   bracket. Widened, and the cell opts out of the clip.


   ── v0.6.31 — PRINT ISSUE SLATE PLAN ──

   Presentation only. Nothing in the payload changes, no scenario is
   touched, and 103B is untouched. The board is renamed, regrouped and
   re-weighted; what it writes is identical to v0.6.30.

   RENAMED. "Cadence Board" described a schedule. This describes an
   issue — first an accountability tool, second a rough allocation
   tool. Print Issue Slate Plan.

   GROUPED. Articles first in page order, then Advertising, then Front
   of book. Advertorial is NOT a group: it is an article someone paid
   for, so it stays in page order with the rest and carries a PAID tag
   after the last word of its title. Marking it, not sequestering it.

   TWO COLUMNS RETIRED. Estimated Type is gone — grouping carries the
   same information in the row order and PAID carries the only
   distinction the column made. Images is gone — a photo count off the
   print page matters when chasing files, not when deciding which issue
   a story runs in. Title takes the width back.

   A STATUS RAIL AT THE FAR LEFT. Solid teal tick = allocated, gold
   pause = parked, red cross = deleted on save, blank = undecided. The
   whole row washes to match, but the rail carries a glyph so colour is
   never the only signal.

   PARK AND DELETE ARE TWO CHECKBOXES, not a picker. Both are one click
   and neither is a default. Ticking one clears the other.

   ADJUDICATED ROWS SINK. Live rows hold magazine order at the top;
   parked drops below, deleted below that, each under its own band. The
   surface clears itself as you decide, so what is left at the top is
   what still needs one.

   ALLOCATION SURVIVES ADJUDICATION. Parking holds the ticks rather
   than clearing them — they hollow out and stop counting, so a parked
   row can never inflate a plan, and unticking restores the row exactly
   as it was.

   60/40. Left is what the page says: rail, Pg, Print Section, Title.
   Right is what you are deciding: assignment and Not running. Not
   running is narrow and right-justified, because it is the last column
   and its edge is the table's edge.


   ── v0.6.30 — PLACEMENT IS READ IN FULL, NOT FIRST-PAGE-ONLY ──

   NEW HARD DEPENDENCY: ix-collection-fetch-v1.0.0.js must load
   BEFORE this file. Without it the board says so and reads nothing,
   rather than reading a hundred rows and calling it the answer.

   THE BUG. loadNlBlocks asked for offset=0&limit=100 and stopped.
   One page. Webflow's v2 list endpoint caps at 100 rows per call,
   so past row 100 placement was simply invisible — and the visible
   symptom is an asset reading "unplaced" when it is placed. WLN
   passes 100 blocks inside a year at fifteen a issue, so this was
   not a future problem.

   It matters more than a miscount because of which way it fails.
   The Assets lane exists to answer "what still needs an issue". A
   dropped row does not make that answer approximate; it makes the
   board offer up something already in a plan.

   THE FIX is not a loop in this file. Three surfaces now read
   collections through Make webhooks and each wrote its own paging
   or forgot to — content-library paged by hand, client-manager
   fetched whole, this file did neither. IXFetch.all() is the one
   loop, consumed by class. Next surface gets it free.

   TRUNCATION IS NOW VISIBLE. A read that did not complete — safety
   cap, network failure, abort — sets NLB.truncated and warns. It no
   longer looks identical to a complete read of a smaller set. Any
   caller inferring absence from this index must check the flag.

   NEWSLETTER + STAGE ARE CARRIED. Both sit on the row and the
   scenario already returns them. Both are empty on every row today
   (nothing is at stage=locked — Promote is unbuilt), and keeping
   them costs nothing while letting a surface eventually say WHERE
   an asset sits rather than only whether.

   THE TITLE SCOPE IS CORRECT — a note, because it reads like a bug.
   Rows are matched against this title's plans only. That is right:
   availability is per TITLE-ADMIN. An asset that ran in Watchung is
   in use in Watchung and free in Westfield. A publisher-wide read
   would answer a question this surface is not asking.

   ── v0.6.18 — HELP, NOT HANDCUFFS ──

   The gate suggested well and then refused to let the operator
   disagree with it. Working four issues ahead, or finishing the
   editions of an issue already part-built, was impossible to express
   — the numbering was computed and locked.

   Two changes:

   START AT and FIRST EDITION are now fields. Both pre-filled from
   what exists, both editable. 120A already built and 120B wanted?
   Set 120 / B. The suggestion is a starting point, never a rule.

   NEXT IS DERIVED FROM THE HIGHEST PLAN, sent or not. v0.6.17 used
   the last SENT plan, which broke the moment work ran ahead of
   sending: 120A existed as a plan and the gate still proposed 120.
   A plan that exists is a number that is taken.

   That reopens the risk that one junk row poisons the suggestion, so
   the gate now SHOWS ITS WORKING — "from WLN-999, the highest plan on
   this title". A test row becomes visible at a glance instead of
   quietly skewing the number. Last sent stays on the reference line
   as its own separate fact, because "what shipped" and "what number
   is taken" are two different questions and v0.6.17 collapsed them.

   Still open, and it needs the operator: when 120A exists and 120B
   does not, the gate cannot know whether the intent is to finish 120
   or to start 121. It fills in what exists and gets out of the way.
   The write scenario should ask.

   TYPE. The board title and the gate header were losing Fraunces to
   a heavier selector elsewhere on the T-A page. Both now force the
   display family at enough specificity to hold it, and both are set
   at the mockup's sizes rather than smaller ones.

   ── v0.6.17 — THE BAR, LAST-SENT, AND A GATE THAT SUGGESTS ──

   THE GOLD BAR IS NOW THE BOARD'S TITLE. Every cadence board covers a
   named stretch — "September 2026", "June–August 2026" — and that
   name is the operator's, not derived. Next Step and Last Built are
   gone from the bar; the title, the source and the item count remain.

   Storage is `cadence-label`, a plain-text field on SLATE carrying the
   SAME value on every row of an issue. Denormalised on purpose: the
   label has to survive per issue, and a PRINT-ISSUES collection is
   not available with the site at its 40-collection ceiling. Reading
   takes row 0; writing takes all of them, which is cheap for a string.

   LAST-SENT REPLACED MAX-ISSUE-NUMBER, and this was a real defect.
   v0.6.16 picked the "last built" plan by taking the highest issueNo,
   comparing them AS STRINGS. Two faults compounding:

     · String comparison put "999" above "120", so one test row
       outranked every real issue permanently.
     · Even numerically, highest-numbered is the wrong question. An
       unsent draft numbered 121 would have claimed to be the last
       built. What the operator means by "last built" is the last one
       that actually WENT.

   lastSentPlan() now walks only plans whose status reads as locked —
   the board's existing sent/published signal — and compares issue
   numbers as integers. A stray test row is inert rather than
   something that has to be hunted down and deleted, and the
   suggestion built on top of it is derived from what shipped.

   THE GATE SUGGESTS, THE OPERATOR COMMITS. It stays on Overview,
   because deciding the shape of the next issues is exactly the kind
   of step Overview exists to make possible. But nothing about it is
   automatic: values are proposed from what actually shipped, every
   field is editable, edits carry the gold changed-border, and nothing
   is created until Create these is pressed.

   Derived, and labelled as such in the UI:
     · next issue number — last SENT number + 1
     · editions each     — how many editions that last issue carried

   Defaults, not derivations, and labelled that way too:
     · first send, cadence — the send dates on plans are free text and
       parsing them would be a guess wearing a derivation's clothes.

   ── OVERVIEW AT FULL MOCKUP PARITY ──

   v0.6.15 shipped the manifest table alone. Everything below is
   that release plus the rest of mockup v0.9 — Next bar, cover,
   setup gate, Editions, Matched file and per-issue columns,
   orphan panel, lane rail — and the mockup's own chip labels
   restored.

   ── OVERVIEW, THE FOURTH MODE ──

   Overview is the manifest of what ran in the print magazine. Its
   job is narrow and comes before everything else on this board: tell
   the operator what is in the issue, so they can say of each item
   whether it goes in a newsletter.

   It is a MODE, not a tab. The mockup put it in this same segmented
   control alongside Produce / Both / Assemble, and it shares this
   board's shell, toast and refresh. No Designer tab, no new mount.

   ── HOW IT DIFFERS FROM THE OTHER THREE ──

   Produce / Both / Assemble are the SAME three columns at different
   collapse states, which is why syncMode() can infer the mode from
   S.collapsed alone. Overview is not that — it replaces the column
   area entirely. So:

     · MODES[0] carries `cols: null`, meaning "not a column
       arrangement". setMode leaves S.collapsed untouched for it, so
       leaving Overview returns the operator to the board they had.
     · syncMode() returns early while in Overview. Without that, a
       hand-collapsed column would silently relabel the segment and
       the operator would be told they were somewhere they were not.
     · modeDef() no longer falls back to MODES[1] by index. Adding a
       mode at the front moved 'both' from index 1 to 2, and an index
       default would have silently changed the default mode. It looks
       up 'both' by value.

   ── READ-ONLY, DELIBERATELY ──

   Every control renders disabled. No disposition toggle, no assign,
   no delete, no PubPlan create. This proves the whole design against
   real rows with zero write plumbing, which is the only way to find
   out whether the field set survives contact with a real issue
   before a scenario is built around it.

   ── FULL MOCKUP PARITY. READ-ONLY MEANS DISABLED, NOT ABSENT ──

   STANDING RULE, learned the hard way on the first cut of this
   surface: every element in the mockup renders. A control that
   cannot act yet renders DISABLED. It is never deleted.

   The first attempt shipped the manifest table alone and dropped the
   Next bar, the cover, the setup gate, the Editions strip, the
   Matched file and per-issue columns, the orphan list and the lane
   rail — each omission separately justified as "not built yet".
   The result proved nothing, because the point of a read-only cut is
   to see the WHOLE design against real rows before any scenario
   exists. A fragment cannot do that.

   Data that genuinely does not exist yet gets an honest empty state,
   never silence:

     · Matched file — needs the manifest diffed against the Drive
       drop by filename. Not built. Column renders, cells show a
       dash and the header carries a title explaining why.
     · Cover — no source for the print cover image. A labelled
       placeholder holds the space.
     · Orphans — same matching dependency. Panel renders and says
       what it will hold.
     · Setup gate — every control live and legible, Generate and
       Create these disabled. Numbering is DERIVED from the last
       published plan, never hardcoded.

   The mockup's chip labels are kept verbatim: All / No file /
   Unassigned / Not for NL. Renaming "No file" to "Unbuilt" was the
   same error in miniature — substituting a label the data could
   support for the one the design asked for. "No file" reports zero
   until the matching lands, and the note above the table says so.

   ── SELF-ID IS EXPECTED TO BE MISSING ──

   Webflow cannot populate self-slate-item-id at CSV import, so the
   bootstrap rows have none and data-slate-id will be absent on all
   of them. Rows fall back to their slug for identity. Harmless while
   read-only; it must be backfilled before any write scenario, and
   the diagnostic says so rather than leaving it to be discovered.



   ── v0.6.29 — ESTIMATED TYPE IS A READING, NOT A CONTROL ──

   Type becomes ESTIMATED TYPE and renders as a colour-coded tag with
   no picker. It is the parse's assessment at intake, so presenting it
   as a dropdown invited it to be treated as a field the operator owns.
   It is not. Status is the thing the operator decides.

   TRADE-OFF, STATED: a wrong estimate now has no correction path on
   this surface. Accepted deliberately — if estimates prove wrong often
   enough to need fixing here, that is an argument about the parse, not
   about adding a dropdown back.

   AN EMPTY TYPE IS NO LONGER WRITTEN AS "other". rowType() falls back
   to 'other' for DISPLAY, because a blank tag reads as broken. But a
   fallback is not a reading, and saving it would launder a default
   into a stored value that looks assessed. `type` is now omitted from
   the op entirely unless the row actually carries one. Same rule as
   HC-021: a fabricated value is worse than a blank because it looks
   finished.

   Issue Assignment is renamed PubPlan Assignment — the column points
   at PUBLICATION PLAN rows, and "issue" is already overloaded on this
   board by print issue number.


   ── v0.6.28 — THE PANEL TAKES THE GATE'S PLACE ──

   The layout half of the redesign, which v0.6.25 left undone. v0.6.25
   put the new table in the OLD position — stacked under a setup gate
   and an Editions strip — which read as a stranded panel rather than
   the design.

     · SETUP GATE removed from the hero. Multi-create belongs in the
       + Add a PubPlan modal, which already does it properly.
     · EDITIONS strip removed. Gone for good.
     · "What's in the magazine" moves INTO the hero, right of the
       cover, taking the space the gate had.
     · Cover narrows and goes sticky, so the manifest scrolls against
       a fixed reference rather than pushing it off screen.

   PARKED, NOT DELETED. gateVal, heroGateVals, editionsHtml,
   openIssues, highestPlan, nextIssueNo, editionsOf, nextLetterFor and
   lastEditionCount are RETAINED and unreferenced. The gate's issue
   numbering — start from the highest plan, fill the next free edition
   letter, never hardcode — is the piece migrating into + Add a PubPlan
   next. Deleting it here would mean re-deriving it there, and the
   v0.6.23 splice is the standing argument against removing live
   functions to tidy up. S.gate stays in state for the same reason.

   The onClick branches for 'gate' and 'gate-reset' also stay. Nothing
   renders them, so they are unreachable, and they are the handlers the
   modal will want.


   ── v0.6.27 — THE SHORT CHIP WAS LYING ──

   `arrivedCount()` returns null because matching is not built. The
   Short filter tested `arrivedCount(r) < r.images`, and null coerces
   to 0, so 0 < 3 was true and all sixteen rows counted as Short. The
   Images cell honestly rendered an em-dash while the chip beside it
   asserted a fact the cell had just declined to claim.

   Unknown is not zero. The test now requires a real number first, so
   Short reports 0 until arrival exists, and the chip renders disabled
   with the reason on hover rather than silently reporting nothing.


   ── v0.6.26 — WIRED TO 103B ──

   Payload only. The table is v0.6.25 unchanged.

   THE ARRAY IS SERIALISED HERE, NOT IN MAKE. `plansJson` carries the
   assignment as a JSON string that 103B drops into its PATCH body raw.
   Make has no clean array-to-JSON and every hand-rolled join breaks on
   the empty case — `distinct(add(...))` collapsing to [null] is the
   same lesson from the media-items MRF. The client already holds a real
   array, so it serialises it. Same precedent as 124 taking assetField
   from the client rather than deriving it.

   THE DIFF NOW HAS SOMETHING TO CHECK. diffResults asserted position,
   slot-key and asset — none of which a SLATE row has, so every save
   would have passed on res.ok alone. That is the exact hole TOAST-TRUTH
   exists to close: ok:true is necessary, not sufficient. Three SLATE
   assertions are added, each guarded by `!== undefined` so 124's ops
   are untouched.

   THE SCENARIO ECHOES KEYS, NOT HASHES. Webflow returns option hashes
   in fieldData. Rather than teach the client four hashes it would then
   be hardcoding, 103B reverse-maps the hash from Webflow's own response
   back to the key the client sent. The evidence still comes from the
   write; only its spelling is translated.

   PLANS ARE COMPARED BY COUNT. Webflow does not guarantee reference
   order, so asserting the array element-for-element would fail on a
   correct write. Count is what can honestly be asserted.

   THE FIELD IS `publication-plans`, PLURAL, and the self-id is
   `self-slate-item-id`. Both were singular/short in every doc and in
   the Cadence E Designer instructions. Read off the live collection
   schema 2026-08-27. A write to the singular name stores nothing and
   reports success.


   ── v0.6.25 — THE MANIFEST TABLE, REBUILT ──

   Only the table inside "What's in the magazine" changed. The gold
   bar, the hero, the setup gate, the Editions strip, the orphan panel
   and the lane rail are untouched.

   WHAT MOVED

     · Section is now PRINT SECTION and keeps its meaning — the running
       head read verbatim off the page. "Front of Book" and the "EC ·"
       prefix are data, not noise, and neither is inferred.
     · TYPE is new: the intake assessment, Article / Ad / Advertorial /
       Other, off SLATE `type`. It answers a different question from
       Print Section and both are kept.
     · Img and Matched file were two counts of one thing in two narrow
       columns. They are now one IMAGES column reading arrived/expected.
       Expected is the parse's `image-count`. Arrived is the Drive drop
       and is NOT BUILT, so it reads em-dash over the expected count and
       the header says why. It never guesses.
     · The four per-issue checkbox columns are GONE. They only ever
       offered plans carrying this board's cadence-label, which is the
       limit that made the surface unusable. Assignment is now one
       picker per row over every In Progress plan on the title.
     · NEXT STEP is gone. Status carries it.

   STATUS IS DERIVED, NOT CHOSEN

   Assignment is the decision; status is the consequence. Assign
   anything and the row reads Intended; clear the last one and it reads
   Undecided. Only HELD and NOT-FOR-NEWSLETTER are operator acts, and
   once either is set the derivation stops — otherwise assigning to a
   second issue would silently un-hold something deliberately held.
   Derived values render with a dashed border so a consequence never
   passes for a decision.

   WHY THE PICKER CELLS OPT OUT OF THE CLIP

   Every td carries overflow:hidden to hold the one-line rule. A
   popover inside such a cell is clipped to the cell box and opens
   invisibly. The picker cells set overflow:visible, and the cell
   holding the OPEN popover also takes an explicit z-index — a
   positioned td with z-index:auto is painted in DOM order, so without
   it the popover renders behind every row below it. z-index on the
   popover cannot fix that; it has to be on the cell.

   NOTHING NEW IS ASKED OF THE DESIGNER

   The picker's options come from harvestPlans, which already reads
   name (.q-header), date (.q-header-mini) and lock state. `.slate-plan`
   already carries data-plan-id, which is all that is needed to know
   what a row is assigned to — the label is looked up by id, so the
   wrong `issue-number-display` binding is never read. The one new
   attribute is data-type on slate-item, for the field just added.

   SAVE IS HONEST WHEN IT IS NOT WIRED

   Edits are held in S.slateEdits and survive re-render. Save posts
   through the same writeBatch/diffResults path as Place. With no
   TA_CONFIG.makeSlateWriter the button renders DISABLED and says so —
   it never pretends to write. Delete is its own act with its own
   confirm and does not queue behind Save.


   ── v0.6.14 — ONE TOAST SLOT, TWO THINGS TO SAY ──

   Refusing a second Place mid-write produced a flash, a second
   flash, then nothing. Both messages were TRUE and the placement
   was correct — the refusal, then the first write's success half a
   second later. They simply arrived into a single slot, and note()
   overwrote whatever was showing and cancelled its dismiss timer.
   The message the operator needed was the one destroyed; the one
   that survived was about a click they had already moved past.

   note() now holds a message for MIN_HOLD before anything may
   replace it. A message arriving inside that window QUEUES rather
   than overwrites, and the current one steps aside as soon as its
   hold is up rather than sitting out the full dwell — so two
   messages read as two messages, in the order they happened,
   without adding four seconds of waiting.

   Identical consecutive messages collapse: a double-click on a
   refused button says it once.

   This is the narrow fix. S.error carrying both errors and
   confirmations remains the underlying muddle — flagged in v0.6.10,
   still true. Separate slots would mean a success could never
   overwrite a warning at all, and that is a bigger change than
   belongs in a version under test.
   ── v0.6.13 — THE HALF-FIXED DIM, AND BLOCK NAMES ──

   1. EVERY PLACE BUTTON STILL DIMMED. v0.6.10 claimed this closed. It
      closed half of it. S.placing became the target pubplan id, which
      corrected the LABEL on the next line — and the `disabled`
      attribute one line above kept testing S.placing for truthiness,
      so all 24 rows still greyed to 40% opacity on a single click.
      The changelog said fixed; the louder of the two signals was
      untouched. Reading the note instead of the code is how it
      survived a version.

      Disabling the other rows was never what made a second write
      safe — the guard at the top of placeArmed is, and it stays.
      Only the target row dims now. Clicking another mid-flight
      refuses OUT LOUD rather than silently, which is what the
      disabled attribute was really being used to express.

   2. BLOCK NAMES WERE ALL "Block 900 -". Untyped blocks send an empty
      blockType and unplaced ones land on the position sentinel, so
      Scenario 124's name template produced the same string every
      time. Harmless to the render — everything references by id — but
      it makes the NL-BLOCKS list useless for exactly the forensics
      you open it for.

      124 only ever receives ids, so it cannot build a good name. The
      client can: it knows the edition and the asset. Same division of
      labour as assetField. blockName is now sent as
      "WLN-119B \u00b7 Test PE 005" — edition first so the CMS list
      groups by issue on its own, and NO position in it, so a reorder
      never leaves the name lying.

      Pairs with Scenario 124: name becomes
      {{ifempty(34.blockName; 34.slotKey)}}. The ifempty means deploy
      order does not matter in either direction.
   ── v0.6.12 — placementOf WAS CALLED WITH undefined ──
   v0.6.10 and v0.6.11 both read placement correctly and both showed
   every article as "unplaced". The lookup was fine; the argument was
   not.

   assetMeta receives the ASSETS-LANE shape:

       { rec, kind, type }          <- no .id

   The item id lives at a.rec.id. placementOf(a.id) therefore ran with
   undefined for every article and matched nothing, on both the legacy
   and the modular path. One character short of working.

   Confusingly, placeArmed's `a` is a DIFFERENT object —
   S.armed = { id, type, name } — where a.id IS the id. Two shapes,
   same variable name, one of them wrong. Every other line in
   assetMeta's caller already used a.rec.id; only mine did not.

   Field evidence that the readers themselves were right:
     1225 .pubplan-slot-wrapper elements, 162 carrying an articleId,
     fa-2 -> 6a835e7428de2978241f9aa4 = "Light it up!", which the
     board was calling unplaced.

   ── v0.6.11 — PLACEMENT SPANS BOTH ERAS ──
   v0.6.10 read placement from NL-BLOCKS only. That is the MODULAR
   model. The legacy model — everything WLN has published to date —
   does not use NL-BLOCKS at all: an article is placed by being
   assigned to a slot ON THE PUBPLAN (FA-1, TS-1 …). That is what the
   `uses-legacy` switch gates.

   So v0.6.10 would still have shown "unplaced" for every legacy
   article, which is most of them. Same class of error as the bug it
   fixed: looking in one place and reporting absence.

   The board already HARVESTS legacy placement — harvestPlans reads
   .pubplan-slot-wrapper and keeps articleId and eventId per slot. It
   was in memory the whole time and nothing consulted it.

   placementOf now reads BOTH:
     legacy  S.plans[].slots[].articleId / .eventId   (already loaded)
     modular NLB.byAsset                              (fetched)
   and merges the plan names, de-duplicated.

   Two consequences worth stating.

   Legacy placement needs NO fetch, so it renders immediately. The "…"
   pending state now shows only when legacy found nothing AND
   NL-BLOCKS has not answered yet — an article placed the old way
   never flickers through an unknown state.

   The duplicate-placement guard checks both too. Without that, an
   article already in a legacy slot could be placed again as a modular
   block into the same issue, and appear twice in one newsletter.

   ── v0.6.10 — FOUR DEFECTS FROM THE FIRST REAL PLACE ──
   v0.6.8 made Place write for the first time. Field test found four
   things, three of them mine.

   1. NO TOAST. note() sets S.error and renders; placeArmed then called
      fetchData(), whose first act is S.error = null. The toast was
      created and erased in the same tick. fetchData now preserves a
      SUCCESS note (errorTone 'ok') across the refetch and clears only
      stale errors. S.error carrying both errors and success toasts is
      the underlying muddle; this is the narrow fix.

   2. EVERY PLACE BUTTON SPUN. S.placing was a boolean and every
      edition row read it, so one click put all 24 into "Placing…".
      S.placing now holds the pubplan id being written to; only that
      row shows the spinner. The others go disabled — a second write
      while one is in flight is still refused, which was the point.

   3. EVERY ARTICLE READ "unplaced", including ones demonstrably in a
      PubPlan. placementOf read `publication-plan` off ARTICLES. It is
      not there and never was: a NL-BLOCKS ROW IS the placement. The
      board wrote to NL-BLOCKS and then read ARTICLES — it never read
      back what it wrote. Now it loads NL-BLOCKS from
      TA_CONFIG.makeListNlBlocks, the same endpoint Asset Library uses,
      and resolves pubplan ids to names against S.plans.
      (v0.6.6 attempted this and was withdrawn for inventing a parallel
      mechanism. This uses the existing one.)

   4. TWO IDENTICAL ROWS. Placing the same article into the same plan
      twice created two blocks, both "Block 900 -". Nothing checked.
      Now refused with a named message, using the NL-BLOCKS map from
      (3). Position also increments from the highest already in that
      plan instead of every row landing on UNPLACED_BASE.

   TENANT SCOPE. Asset Library filters NL-BLOCKS on fd['title-admin'],
   but that field DOES NOT EXIST on NL-BLOCKS — it is the one that
   could not be added at the 10/10 reference cap. The condition is
   `ta && ta !== TA_ITEM_ID`, so with ta undefined it never excludes
   anything and every title's blocks pass through. The board instead
   keeps only rows whose publication-plan is in S.plans, which is
   already tenant-filtered by the Webflow collection list. Flagged for
   Asset Library separately.

   ── v0.6.9 — TILE TYPE SCALE (CSS ONLY; js is a version bump) ──
   The tile carried NINE font sizes: 20 / 13 / 12 / 11.5 / 10.5 / 10 /
   9.5 / 8.5 px across display, body and mono. Every one had a local
   reason and together they read as noise — no two elements agreed on
   what "small" meant.

   Collapsed to five, all from ix-tokens:
     17px display   tile title (ix-section-title--sm scale)
     12px display   edition letter
     10.5px mono    dates and sub-line (.ix-meta scale)
     11px body      counts and links (--ix-text-tiny)
     8.5px mono     ALL THREE chips — LOCKED, N EDITIONS, locked
   The chips previously ran 8.5 / 10 / 9.5 with three different
   letter-spacings and two border radii. They are one thing now.

   Spacing tightened with it — header 13/15/11 -> 9/13/8, body
   11/15/13 -> 5/13/7, edition rows 9px -> 6px, stack gap 11 -> 8.
   About a third off tile height, which matters at 21 issues.

   NOT the window strip (S-6). That is the approved answer to a long
   lane and it is still unbuilt; this is the interim.

   Unlettered first editions stay unlabelled per decision — WLN-118's
   first PubPlan is named "WLN-118", not "WLN-118A", so there is no
   letter to show and inventing one would be inventing data.

   ── v0.6.8 — PLACE WRITES THROUGH THE BATCH CONTRACT ──
   Scenario 124 v3.0 shipped and is verified end to end. Until now the
   board sent FLAT query params to it — pubplanId, assetId, position —
   while 124 has always expected a batch. The feeders iterated ZERO
   times, nothing was written, and 124 answered {ok:true}. The client
   checked r.ok, saw 200, and toasted "Placed."

   So every Place since this board shipped reported success and wrote
   nothing. That is also the whole explanation for articles reading
   "unplaced": the board wrote placement to NL-BLOCKS, except it
   didn't, and then read placement off ARTICLES, where it never lives.
   (v0.6.6 tried to fix the READ. Withdrawn — the read was fine, there
   was simply nothing to read.)

   THE CONTRACT, as verified against 124 v3.0:

     GET {webhook}?op=<op>&batchId=<id>&batch={"ops":[…]}

     op is one of reorder | update | create | delete — one call per
     op type. "save" no longer exists.

     Response:
       { "batchId": …, "op": …, "results": [ {i, ok, id, fieldData} ] }

   TWO PROPERTIES OF THAT RESPONSE THE CLIENT MUST RESPECT:

   1. i IS 1-BASED. Make's iteration index starts at 1, so ops[0]
      returns as i:1. Off by one here names the wrong row in a failure
      message, which is worse than not naming one.

   2. A MISSING RESULT IS A FAILURE. reorder/update/create report
      failures as ok:false. DELETE CANNOT — its Skip handler discards
      the failed bundle, so a failed delete produces no result at all.
      Send three, get two back, one failed. Code that only scans for
      ok:false would toast "3 deleted" after deleting 2. diffResults
      therefore walks what was SENT and demands a result for each.

   TOAST-TRUTH. placeArmed previously did:

       if (!r.ok) throw ...   then toast success

   which is the violation verbatim: ok:true is necessary, never
   sufficient. Now every value sent is compared field-by-field against
   the value 124 echoed back FROM WEBFLOW'S OWN RESPONSE, and success
   is toasted only on a match.

   writeBatch/diffResults are deliberately general, not Place-shaped.
   The Order column Save, the "every edition" fan-out and the
   multi-create modal all hit this same path. Three write paths with
   independent failure handling is the cost the Canvas decision
   already refused to pay.

   ── v0.6.7 — ISSUES LANE GROUPS EDITIONS INTO PRINT ISSUES ──
   (v0.6.6 was issued and WITHDRAWN — it read article placement off
   ARTICLES and invented a mechanism Asset Library already had. Not
   built on. This is v0.6.5 + grouping.)

   THE GRAIN WAS WRONG. PUBLICATION PLAN is PER EDITION and 1:1 with
   NEWSLETTER — WLN-119A PubPlan pairs with WLN-119A Newsletter,
   WLN-119B with WLN-119B. Two PubPlans, two Newsletters, one shared
   print edition. Evidence: PubPlan.name is "Issue name (e.g.
   WLN-118A)", publication-date is a single "Live send date", and
   print-edition-url is "duplicated across print-cycle PubPlans by
   design" — plural.

   So the lane was drawing 24 tiles for 12 print issues. The approved
   mockup draws one tile per PRINT ISSUE with editions inside it.
   Nothing had to be modelled; the records only had to be grouped.

   GROUPING KEY — issue-number, exact match, no parsing.
   The +PubPlan modal has dual-written since 2026-08-11:
       issue-number          Number  <- numeric stem   "119"
       issue-number-display  Text    <- operator label "119B"
   Both WLN-119A and WLN-119B therefore already carry
   issue-number = 119. Grouping is an equality test on a Number
   field.

   print-edition-url was CONSIDERED AND REJECTED as the key. It is
   "prefilled from title's most recent PubPlan at issue creation", so
   a fresh WLN-120A carries WLN-119's Flipsnack link until someone
   edits it — grouping by it would silently fold 120A into the 119
   tile and present as a data problem rather than a grouping bug. It
   is also marked NEW, so legacy plans have none and would all
   collapse into one group. It remains the D-CB-5 print link only.

   Requires two Designer attributes on pubplan-item in the hidden
   pubplan-source list:
       data-issue-number  -> PUBLICATION PLAN . issue-number
       data-issue-label   -> PUBLICATION PLAN . issue-number-display
   Confirmed bound 2026-08-23. When ABSENT the lane degrades to one
   tile per plan — today's behaviour — and says so in a named
   diagnostic rather than mis-grouping silently.

   TILE TITLE is derived, not configured. Given name "WLN-119B" and
   label "119B", the prefix is whatever precedes the label, so the
   tile reads "WLN-119". No abbreviation lookup, no invented config
   key, and it degrades to the plan name if either part is missing.

   LOCK SEMANTICS ACROSS A GROUP. Lock is per edition, because
   planning-status lives on PubPlan and PubPlan is the edition. The
   filter therefore hides locked EDITIONS, and a group disappears only
   when every edition in it is hidden. The lock bar counts editions,
   not tiles, so the number still matches what the operator can act
   on.

   PLACE STAYS PER EDITION. The mockup's "Every edition" zone is a
   fan-out — one gesture, N NL-BLOCKS rows sharing a slot-key — and a
   fan-out is a batch write. Batch is the agreed contract (S-5) but is
   not built, and a partial fan-out that toasted success would be a
   TOAST-TRUTH violation of exactly the kind already open on this
   path. So this release groups the tiles and leaves Place where it
   is: one edition, one write, one honest result. "Every edition"
   arrives with the batch contract, not before it.

   ── v0.6.5 — DUPLICATE PUBPLAN ITEMS ARE MERGED, NOT DISCARDED ──
   Field evidence (2026-08-23): the T-A page carries 48 .pubplan-item
   elements but only 24 elements carrying data-planning-status, one
   per item, and every one of them sits INSIDE a .pubplan-item. The
   attribute binding is correct and the values are LABELS —
   "In Progress" / "Locked" — which the v0.6.4 regex already matches.

   So the read was failing between the DOM and the regex. 48 items /
   24 carriers is the collection rendered TWICE with only one copy
   binding the attribute. harvestPlans deduped with

       if (!pid || seen[pid]) return;

   which keeps whichever copy appears FIRST in the DOM and discards
   the other outright. With the unbound list first, all 24 plans
   harvested with status '' and the copies holding the answer were
   thrown away as duplicates.

   FIX: duplicates are MERGED, not dropped. A repeated pubplan-id
   folds into the record already held, and each field is filled from
   the first copy that actually supplies it — status, printUrl, name,
   sub, and slots. DOM order still decides send order, because the
   first copy seen defines the position.

   This is correct whether or not the two-list reading is right. If
   there are no duplicates the merge never fires and nothing changes.
   That is deliberate: two releases were already spent on theories
   that were only correct if the theory was.

   ALSO — THE DIAGNOSTIC THAT LIED. _logged and _warned were one-shot
   for the page lifetime, but harvestPlans runs on first render, which
   can land before the hidden collection list has painted. On that
   pass plans.length is 0, the log fires with {}, the flag burns, and
   every later harvest is silent. The one line you would use to debug
   this could be spent on an empty pass and never appear again. Both
   flags now arm only on the first harvest that actually returns
   plans, and the log reports coverage — how many plans yielded a
   status out of how many found, plus the duplicate count — rather
   than a bare value tally.

   ── v0.6.4 — PLANNING STATUS NORMALISATION (label or option id) ──
   Planning Status is a Webflow Option field. Bound to a custom
   attribute it can emit either the option LABEL or a 32-char option
   ID depending on context, so isLockedStatus resolves both, with
   TA_CONFIG.optionIds.planningStatus for the ID case. Field evidence
   in v0.6.5 confirms this page emits LABELS; the ID path is retained
   because it costs nothing and other tenants may differ.

   ── v0.6.0–v0.6.3 — CONTROLS COLLAPSE TO ICONS ──
   v0.1.3 kept the search box and both chip rows permanently open,
   which cost roughly 70px of every lane before a single item showed.
   In a 26%-wide column that is a lot of the useful area spent on
   controls the operator is not currently using.

   Now: three thin icons — search, filter, sort — sit on the column
   title row itself, right-aligned beside the collapse chevron. No
   second row. Clicking one opens its panel beneath the header;
   clicking it again closes it. One panel at a time per lane, so the
   controls never stack up and re-eat the lane.

   THE RISK THIS CREATES, AND THE ANSWER: a hidden control that is
   still filtering makes a lane look broken — you search "sept",
   collapse the panel, come back later and see three items where
   there should be forty. So an icon whose control is IN FORCE turns
   gold and carries a dot. Sort only marks itself when it is off its
   default. Nothing filters invisibly.

   Search box is ~20% shorter, and the whole control strip is tuned
   for the narrow column rather than borrowed from a full-width form.

   ── v0.1.3 — TENANT ID, PERSISTED LAYOUT, SEARCH / SORT / FILTER ──

   1. TENANT ID — the multi-tenant invariant was not being enforced.
      v0.1.2 read the tenant from the webhook response
      (data.tenant.titleAdminId), copying ta-canvas. Scenario I does
      not echo that back here, so tenantId was null and BOTH tenant
      filters were no-ops. Nothing leaked, because Scenario I scopes
      by titleSlug server-side — but the client guard was decorative,
      which is worse than absent because it looks like protection.

      Now read from TA_CONFIG.taItemId, the canonical page-level id
      that content-library and client-manager both use. Better than
      the webhook in two ways: it exists BEFORE the fetch resolves, so
      the filter is live from first render, and it does not depend on
      a response shape that can change without notice. The webhook
      value stays as a fallback.

   2. PERSISTED LAYOUT — v0.1.2 persisted `view` and nothing else, so
      Focus and collapse evaporated on reload. Arbitrary: a surface
      that remembers which view you were in should remember how you
      had arranged it. All three now persist together.

   3. SEARCH — one box per lane, matching name, customer, and DATE.
      Typing "September" or "Sept" matches items created that month.

      THE TRAP: Webflow stores dates in UTC and the operator is US
      Eastern, so an item created 1 Sep 00:30 UTC was created 31 Aug
      20:30 Eastern. Month-name search would silently mis-file every
      item near a month boundary. Dates are therefore formatted with
      an explicit IANA zone, per-title, defaulting America/New_York —
      the standing UTC-offset rule, which applies to search exactly
      as it applies to mastheads.

   4. SORT + TYPE FILTER on both lanes. Newest / Oldest / A–Z, and on
      Assets a chip row for Article / Ad / Event / RE.

   NOT YET: the ta-canvas kind-ordering (TXT→IMG→VID→AUD) and the
   Available/In-Use status chips. Both are ports, not inventions, and
   belong in the pass where the Components lane gets its real
   behaviour rather than bolted on here.

   ── v0.1.2 — MOUNT TARGET FIX + unconditional load logging ──
   v0.1.1 resolved its host with querySelector('[data-w-tab="Studio"]').
   On this page that attribute is carried by TWELVE elements: an <a>
   tab LINK for each tab and a <div> tab PANE for each. Webflow emits
   every link before any pane, so the first match was always the link.
   The board mounted inside a tab button — a 30px anchor — and was
   invisible. Confirmed in the field:
     host: a#w-tabs-0-data-w-tab-0.pl-link-tabs...w--current
     legacyKept: Array(1)   ← the link's label span, not the panels

   FIX: resolve panes only. The pane carries BOTH .w-tab-pane and a
   per-tab class (.tab-pane-studio), so the selector is specific twice
   over, and a final guard rejects any host that is not a DIV carrying
   .w-tab-pane. Mounting into the wrong element must fail loudly rather
   than silently succeed in the wrong place.

   ALSO: load and mount now log UNCONDITIONALLY. v0.1.1 routed both
   through log(), which is gated on TA_CONFIG.debug, so a failed mount
   produced no console line at all and looked identical to a file that
   never loaded. Every other file in the stack announces itself on
   load; this one now does too.

   ── v0.1.1 — LEGACY/NEW SWITCH + real feed contract ──
   v0.1.0 called host.innerHTML = '' on whatever pane it found. On a
   page with no Cadence tab that pane is Studio, so loading the script
   destroyed all eight Studio panels for the session. Reversible by
   removing the script tag, but not a preview — working tools went
   away. That was wrong and this bump removes it.

   The pattern is the one issues-tab v1.0.17 already uses on the
   PubPlan tab: the legacy DOM is HIDDEN (display:none), never
   removed, and the new surface mounts as a SIBLING. Both trees stay
   in the document; a switch decides which is visible. Flipping back
   is instant and total — no reload, nothing to restore, no risk that
   a failed teardown leaves the operator with neither surface.

   ALSO IN THIS BUMP
   · Legacy/New switch in the app bar, persisted per browser, and a
     matching pill injected into the legacy view so the way back is
     visible from BOTH sides. A one-way door is not a switch.
   · Defaults to LEGACY. A skeleton must not seize the tab on first
     load just because its script tag went in.
   · Real Scenario I contract, read from ta-canvas v0.1.1 rather than
     guessed: media + mediaExtra merged; assets are articles / ads /
     events / reListings (v0.1.0 guessed "listings" — wrong key, the
     lane would have rendered permanently empty).
   · TENANT FILTER RESTORED. v0.1.0 dropped it, which could have
     shown another title's assets — a direct breach of the
     multi-tenant invariant. Media filter on fieldData['title-admin'];
     articles on 'associated-title'; ads/events/RE on the 'titles'
     array. Same predicates the Canvas uses.
   · Loud zero-result diagnosis on the Issues lane, mirroring
     issues-tab: name the missing DOM contract instead of rendering a
     silent empty column.

   Governed by Cadence-Board-Scoping v0.2. This file implements the
   structural decisions only; lane behaviour lands in later bumps.

   IN THIS BUMP
     · D-CB-1  Issue-agnostic left (Components, Assets), issue-scoped
               right (Issues). No board-level plan selector — the
               reversal of D-CVS-9 is structural, not cosmetic, so it
               is expressed here as the absence of a plan bar.
     · D-CB-2  Two operations on one surface. Create flows left, Plan
               sits right; the operator moves left-to-right without a
               mode switch.
     · D-CB-3  Collapse to 44px rails. Any column, any time.
     · D-CB-21 Focus state = MANUAL toggle. Planning Status carries
               only In Progress / Locked and Locked is already spoken
               for by the read-only view, so there is no third state
               to fire on. Focus collapses columns 1+2 and gives the
               width to Issues. Still fully editable — focus, not
               lockdown.
     · D-CB-5  print-edition-url surfaces as a per-issue link, new
               tab, hidden when absent.
     · Column 3 is "Issues", never "Print Issues" — that name died
       when a real print artifact arrived on the same surface.

   NOT IN THIS BUMP (deliberate)
     · + New tool menu (D-CB-25) — needs the eight actions wired.
     · Assign / attach, ASF hand-off, bundle bar.
     · Print intake + manifest (§05), locked-issue view (D-CB-14).
     Tiles render and columns behave; nothing writes yet.

   DATA
     · Components + Assets: Scenario I via TA_CONFIG.makeBundles —
       the same contract ta-canvas v0.1.1 proved. Not re-invented.
     · Issues: harvested from the T-A page's .pubplan-item hidden
       collection, same source as pubplan-overview v1.0.12.
     · No hardcoded tenant, title, publisher or URL anywhere. Missing
       config hard-fails with a visible message rather than guessing.

   MOUNT
     Mount-agnostic, because D-CB-24's Studio replacement is a Webflow
     Designer action this file must not depend on. Resolution order:
       1. [data-ix-board]        — explicit host, board owns it
       2. [data-w-tab="Cadence"] — real tab, board owns it
       3. [data-w-tab="Studio"]  — SHARED. Legacy hidden, not removed.
     In cases 1 and 2 the host is ours and the switch is hidden: there
     is no legacy surface to go back to. Only case 3 is a co-tenancy,
     and only there does the switch appear.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var VERSION = '0.7.58';
  var TAG = '[cadence-board v' + VERSION + ']';

  var RAIL_PX = 44;           // D-CB-3 — matches the mockup lock
  var COLS = [
    { id: 'components', label: 'Components', scope: 'free',  hint: 'Files that passed conditioning' },
    { id: 'assets',     label: 'Assets',     scope: 'free',  hint: 'Articles, ads, events, listings' },
    { id: 'issues',     label: 'Issues',     scope: 'issue', hint: 'Plans and editions' }
  ];

  function cfg() { return (typeof window !== 'undefined' && window.TA_CONFIG) ? window.TA_CONFIG : null; }
  function log() {
    var c = cfg();
    if (c && c.debug) { try { console.log.apply(console, [TAG].concat([].slice.call(arguments))); } catch (e) {} }
  }

  /* ── State ──
     collapsed is per-column and survives a Focus toggle, because an
     operator who deliberately shut Components before entering Focus
     should not find it reopened on the way out. focusPrev remembers
     what Focus itself changed so leaving restores only that. */
  var VIEW_KEY = 'ixcb.view';   // per-browser, per-operator. Studio is single-operator by design.

  var S = {
    mounted:   false,
    shared:    false,   // true only when co-tenant with the Studio pane
    view:      'legacy',
    host:      null,
    legacyKept: [],     // legacy children we hid — restored verbatim on switch back
    root:      null,
    loading:   false,
    error:     null,
    data:      null,
    tenantId:  null,
    plans:     [],
    collapsed: { components: false, assets: false, issues: false },
    q:         { components: '', assets: '' },
    sort:      { components: 'new', assets: 'new' },
    typeFilter: 'article', // v0.6.4 — Articles are most of the work
    open:      { components: '', assets: '' },   // '' | 'q' | 'filter' | 'sort'
    status:    'available',        // D-CVS-6: available | inuse | all
    picked:    {},                 // component id -> true
    shutGroups:{},                 // arrival key -> true
    openBundles:{},                // bundle id -> true (peek, not select)
    showLocked: false,             // In Progress only, until asked
    lockUnknown: false,            // v0.7.14 - unused; lock state lives in WK

    mode:      'both',   // 'overview' | 'produce' | 'both' | 'assemble'
    slate:     [],       // harvested SLATE rows (Overview)
    slateFilter: 'all',  // 'all' | 'short' | 'unassigned' | 'hidden'
    slateHiddenOpen: false,  // v0.7.7 - the Hidden band, collapsed
    slateDoneOpen: false,    // v0.7.46 - the Done band, collapsed
    slateEdits: {},      // row id -> { plans:[ids], disp, type } pending only
    slatePop:  null,     // { id, kind } open picker, kind = iss|typ|disp
    join: null,          // v0.7.57 { id: the second row's id, phase: 'ask' | 'busy' }
    slatePick: {},       // v0.7.49 row id -> 1, ticked for Add to plan
    slateSendTo: '',     // v0.7.49 the plan id chosen in the bar
    slateDel:  null,     // row id awaiting delete confirmation
    ver:       {},       // v0.7.36 - ALLOCATIONS row id -> version (ix-content)
    verLoaded: false,
    slateSaving: false,
    labelDraft: null,    // pending cadence-board title, null = untouched
    attach: null,        // v0.7.1 - { value, saving } while attaching a PDF
    gate:      {},       // pending setup-gate edits, {} = all suggested
    focusPrev: null,
    lastFetchAt: 0
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ═══════════════════════════════════════════
     FEED — Scenario I (Components + Assets)
     Contract lifted verbatim from ta-canvas v0.1.1. No hardcoded
     fallback URL: a missing config is a visible failure, not a
     silent guess at someone else's endpoint.
     ═══════════════════════════════════════════ */

  /* The canonical page-level TITLE-ADMIN id. content-library and
     client-manager both read this; the board now agrees with them. */
  function tenantId() {
    var c = cfg();
    return (c && c.taItemId) || null;
  }

  /* Per-title IANA zone. Webflow dates are UTC and the operator is
     not, so every date rendered or searched needs an explicit zone or
     month-boundary items land in the wrong month. */
  function titleTz() {
    var c = cfg();
    return (c && (c.timeZone || c.timezone)) || 'America/New_York';
  }

  function scenarioIUrl() {
    var c = cfg();
    return (c && typeof c.makeBundles === 'string' && c.makeBundles) ? c.makeBundles : null;
  }

  function fetchData(reason) {
    if (S.loading) return;
    var c = cfg();
    if (!c || !c.titleSlug) {
      S.error = 'TA_CONFIG.titleSlug missing — cannot identify tenant.';
      renderAll(); return;
    }
    var url = scenarioIUrl();
    if (!url) {
      S.error = 'TA_CONFIG.makeBundles missing — Allocate cannot load Components or Assets.';
      renderAll(); return;
    }
    S.loading = true;
    /* v0.6.10 — a success toast must survive the refetch that follows
       it. Previously note() rendered and this line erased it in the
       same tick, so a verified write looked like nothing happened.
       v0.7.20 - a held message (every error, fallback path) survives too. */
    if (S.errorTone !== 'ok' && !S.errorHold) { S.error = null; S.errorTone = null; }
    renderAll();
    log('fetch', reason || '');

    /* v0.7.35 - read through readMake: "Accepted" retries once. */
    /* v0.7.45 - through IxIntakeRead; only view-on may use the shared answer. */
    (window.IxIntakeRead
      ? window.IxIntakeRead.read({ url: url, titleSlug: c.titleSlug, fresh: reason !== 'view-on', who: 'Scenario I', reason: 'allocator ' + (reason || '') })
      : readMake(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ titleSlug: c.titleSlug })
        }, 'Scenario I'))
    .then(function (data) {
      if (!data || data.ok !== true) throw new Error('Scenario I response missing ok=true');
      S.data = data;
      /* Config first — see header note 1. The webhook value is only a
         fallback now, not the source of truth. */
      S.tenantId = tenantId() || (data.tenant && data.tenant.titleAdminId) || null;
      S.loading = false;
      if (S.errorTone !== 'ok' && !S.errorHold) { S.error = null; S.errorTone = null; }   /* v0.7.20 */
      S.lastFetchAt = Date.now();
      renderAll();
      /* After plans are harvested — the tenant filter for NL-BLOCKS is
         S.plans, so order matters. */
      loadNlBlocks();
    })
    .catch(function (err) {
      console.error(TAG, 'fetch error:', err);
      S.loading = false;
      S.error = (err && err.message) || 'Could not load the feed.';
      renderAll();
    });
  }

  /* Components = MEDIA only (D-CVS-5, carried forward). Anything that
     has not passed Scenario B is in no collection and must not appear
     here — the lane is not a file browser.

     media + mediaExtra are merged because Scenario I splits them; the
     Canvas and the Intake Manager both do this and a lane that read
     only `media` would silently under-report. */
  /* ── Date handling ──
     Webflow item dates live at the item level (createdOn / lastPublished),
     not inside fieldData. Both are checked, plus a couple of field-level
     fallbacks for records that carry their own date. */
  function itemDate(rec) {
    if (!rec) return '';
    var fd = rec.fieldData || {};
    return rec.createdOn || rec.lastPublished || rec.lastUpdated ||
           fd['created-on'] || fd['publish-date'] || fd['date'] || '';
  }

  function dateMs(rec) {
    var t = Date.parse(itemDate(rec));
    return isNaN(t) ? 0 : t;
  }

  /* Searchable date text, zoned. "september 2026 sep 09/14/2026" — so
     "September", "Sept", "sep", "2026" and "09/14" all match the same
     item, and an item created just after midnight UTC on the 1st is
     filed under the month the operator actually experienced. */
  var _dtCache = {};
  function dateTokens(rec) {
    var iso = itemDate(rec);
    if (!iso) return '';
    if (_dtCache[iso] !== undefined) return _dtCache[iso];
    var d = new Date(iso);
    if (isNaN(d.getTime())) { _dtCache[iso] = ''; return ''; }
    var tz = titleTz(), out = '';
    try {
      var long  = new Intl.DateTimeFormat('en-US', { timeZone: tz, month: 'long',  year: 'numeric' }).format(d);
      var short = new Intl.DateTimeFormat('en-US', { timeZone: tz, month: 'short' }).format(d);
      var num   = new Intl.DateTimeFormat('en-US', { timeZone: tz, month: '2-digit', day: '2-digit', year: 'numeric' }).format(d);
      /* "Sep" is what Intl gives; "sept" is what a person types. Both. */
      out = (long + ' ' + short + ' ' + short + 't ' + num).toLowerCase();
    } catch (e) {
      out = String(iso).toLowerCase();
    }
    _dtCache[iso] = out;
    return out;
  }

  function displayName(rec) {
    var fd = (rec && rec.fieldData) || rec || {};
    return fd.name || fd['article-title'] || fd.title || fd.slug || (rec && rec.id) || 'Untitled';
  }

  function customerName(rec) {
    var fd = (rec && rec.fieldData) || {};
    return fd['customer-name'] || fd['business-name'] || fd['advertiser'] || '';
  }

  /* One haystack per item, built once per render pass. Matching is
     AND across whitespace-separated terms, so "sept ad" narrows
     rather than widens — which is what a person expects from a
     second word. */
  function matches(hay, q) {
    var terms = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return true;
    for (var i = 0; i < terms.length; i++) {
      if (hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function sortRecs(list, mode, nameOf, recOf) {
    var arr = list.slice();
    arr.sort(function (a, b) {
      var ra = recOf(a), rb = recOf(b);
      if (mode === 'az')  return nameOf(a).toLowerCase().localeCompare(nameOf(b).toLowerCase());
      if (mode === 'old') return dateMs(ra) - dateMs(rb);
      return dateMs(rb) - dateMs(ra);   // 'new'
    });
    return arr;
  }

  /* ═══════════════════════════════════════════
     COMPONENTS — D-CVS-6 readers
     Hashes and field names taken from ta-canvas v0.1.1 and the data
     reference, not re-derived. Config wins; the constants are the
     documented platform fallbacks (§10).
     ═══════════════════════════════════════════ */

  var MEDIA_TYPE_HASH = {
    image: 'be8534c8e7579ff07ffbd6032f3a4bf7',
    video: '37581cd40911a2cc7b5f2913e3aeba71',
    audio: '97bef53fbe76af04c395e1d9e0419de1',
    text:  '5332c884efac157407557cf3efd387b7'
  };
  var MEDIA_STATUS_HASH = {
    available: 'ba841056d10f582cf1fc3b852381ef70',
    attached:  '33d44ad5cec9780f6aacd259c4a44fbc',
    archived:  '57a4f54ecb4035d3c5b706222e82dee5'
  };

  function optId(group, key, fallback) {
    var c = cfg() || {};
    var m = (c.optionIds && c.optionIds[group]) || {};
    return m[key] || fallback;
  }

  function mediaTypeOf(fd) {
    var raw = (fd && fd['media-type']) || '';
    if (raw === optId('mediaType', 'text',  MEDIA_TYPE_HASH.text))  return 'text';
    if (raw === optId('mediaType', 'image', MEDIA_TYPE_HASH.image)) return 'image';
    if (raw === optId('mediaType', 'video', MEDIA_TYPE_HASH.video)) return 'video';
    if (raw === optId('mediaType', 'audio', MEDIA_TYPE_HASH.audio)) return 'audio';
    return 'other';
  }
  var TYPE_LABEL = { text: 'TXT', image: 'IMG', video: 'VID', audio: 'AUD', other: 'FILE' };
  /* Sort weight. Bundles are hoisted separately; this orders loose rows. */
  var TYPE_ORDER = { text: 1, image: 2, video: 3, audio: 4, other: 5 };

  function isAttached(fd) {
    return (fd && fd.status) === optId('mediaStatus', 'attached', MEDIA_STATUS_HASH.attached);
  }
  function isArchived(fd) {
    return (fd && fd.status) === optId('mediaStatus', 'archived', MEDIA_STATUS_HASH.archived);
  }

  /* Provenance is a badge, not a category. A component whose filename
     carries the generator's signature, or that arrived from a tool
     rather than a Drive drop, is marked AI — the operator should never
     have to remember which images a machine made. */
  function provenanceOf(m) {
    var fd = m.fieldData || {};
    var src = String(fd['source'] || fd['origin'] || '').toLowerCase();
    if (src.indexOf('ai') !== -1 || src.indexOf('flux') !== -1 ||
        src.indexOf('generat') !== -1 || src.indexOf('transcri') !== -1) return 'AI';
    var n = String(fd.name || fd.slug || '').toLowerCase();
    if (n.indexOf('flux-') === 0 || n.indexOf('generated-') === 0 ||
        n.indexOf('transcribed-') === 0) return 'AI';
    return 'DRIVE';
  }

  /* Human size. A row that says "2.4 MB" tells the operator something
     the grid never could — whether an image is print-usable. */
  function sizeOf(fd) {
    var b = parseInt(fd['file-size'] || fd['size'] || 0, 10);
    if (!b) return '';
    if (b >= 1048576) return (b / 1048576).toFixed(1) + ' MB';
    if (b >= 1024)    return Math.round(b / 1024) + ' KB';
    return b + ' B';
  }

  function dimsOf(fd) {
    var w = parseInt(fd['width']  || fd['pixel-width']  || 0, 10);
    var h = parseInt(fd['height'] || fd['pixel-height'] || 0, 10);
    if (!w || !h) return null;
    return { w: w, h: h, low: (w < 1400) };   /* 1400 = the platform working width */
  }

  /* The meta line. Everything the tile grid could not say. */
  /* v0.6.4 — the meta line is gone. Size, dimensions and word counts
     answered questions nobody asks while scanning a lane, and in a
     30%-wide column they cost a second line on every row.
     TWO EXCEPTIONS survive, both because they are defects rather
     than statistics: a low-res image is unusable, and an attached
     component is not free to take. */
  function metaOf(m) {
    var fd = m.fieldData || {}, out = [];
    if (mediaTypeOf(fd) === 'image') {
      var d = dimsOf(fd);
      if (d && d.low) out.push('<span class="ixcb-lo">low-res \u00b7 ' + d.w + '\u00d7' + d.h + '</span>');
    }
    if (isAttached(fd)) out.push('in use');
    return out.join(' \u00b7 ');
  }

  /* Arrival key — the day it landed, in the title's zone. Webflow
     stores UTC; a 00:30 UTC arrival belongs to the previous day for
     an Eastern operator, and grouping it wrong puts a component in
     a day the operator never worked. */
  function arrivalKey(m) {
    var iso = itemDate(m);
    if (!iso) return { k: 'unknown', label: 'No date', sort: 0 };
    var d = new Date(iso);
    if (isNaN(d.getTime())) return { k: 'unknown', label: 'No date', sort: 0 };
    var tz = titleTz(), key, label;
    try {
      key = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
      label = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' }).format(d);
    } catch (e) { key = iso.slice(0, 10); label = key; }
    return { k: key, label: label, sort: d.getTime() };
  }

  /* Returns arrival groups, newest first. Each group holds gold
     bundle rows followed by loose rows in D-CVS-6 order. */
  function components() {
    var d = S.data;
    if (!d) return [];
    var a = Array.isArray(d.media)      ? d.media      : [];
    var b = Array.isArray(d.mediaExtra) ? d.mediaExtra : [];
    var list = filterMediaByTenant(a.concat(b), S.tenantId);

    /* Archived never appears — D-CVS-5's spirit: the lane shows work,
       not history. */
    list = list.filter(function (m) { return !isArchived(m.fieldData || {}); });

    if (S.status === 'available') list = list.filter(function (m) { return !isAttached(m.fieldData || {}); });
    else if (S.status === 'inuse') list = list.filter(function (m) { return  isAttached(m.fieldData || {}); });

    var q = S.q.components;
    if (q) list = list.filter(function (m) {
      var fd = m.fieldData || m;
      return matches((displayName(m) + ' ' + (fd.slug || '') + ' ' + dateTokens(m)).toLowerCase(), q);
    });

    var groups = {}, order = [];
    list.forEach(function (m) {
      var a2 = arrivalKey(m);
      if (!groups[a2.k]) { groups[a2.k] = { key: a2.k, label: a2.label, sort: a2.sort, bundles: {}, bOrder: [], loose: [] }; order.push(a2.k); }
      var g = groups[a2.k];
      if (a2.sort > g.sort) g.sort = a2.sort;
      var fd = m.fieldData || {};
      var bid = fd['bundle-id'];
      if (bid) {
        if (!g.bundles[bid]) { g.bundles[bid] = { id: bid, label: fd['bundle-label'] || bid, items: [] }; g.bOrder.push(bid); }
        g.bundles[bid].items.push(m);
      } else {
        g.loose.push(m);
      }
    });

    /* D-CVS-6 sort inside a group: TXT → IMG → VID → AUD, newest
       first within a type, Attached sinking to the bottom. */
    function sortRows(arr) {
      return arr.sort(function (x, y) {
        var fx = x.fieldData || {}, fy = y.fieldData || {};
        var ax = isAttached(fx) ? 1 : 0, ay = isAttached(fy) ? 1 : 0;
        if (ax !== ay) return ax - ay;
        var tx = TYPE_ORDER[mediaTypeOf(fx)] || 9, ty = TYPE_ORDER[mediaTypeOf(fy)] || 9;
        if (tx !== ty) return tx - ty;
        return dateMs(y) - dateMs(x);
      });
    }

    return order.map(function (k) {
      var g = groups[k];
      g.bundleList = g.bOrder.map(function (id) {
        g.bundles[id].items = sortRows(g.bundles[id].items);
        return g.bundles[id];
      });
      g.loose = sortRows(g.loose);
      g.count = g.loose.length + g.bundleList.reduce(function (n, x) { return n + x.items.length; }, 0);
      return g;
    }).sort(function (x, y) { return y.sort - x.sort; });
  }

  function componentCount() {
    return components().reduce(function (n, g) { return n + g.count; }, 0);
  }

  /* MULTI-TENANT INVARIANT. v0.1.0 shipped without these two
     predicates, which meant an untenanted Scenario I payload would
     have rendered another title's records. Both are lifted verbatim
     from ta-canvas v0.1.1 rather than re-derived. */
  function filterMediaByTenant(items, tenantId) {
    if (!tenantId) return items;
    return items.filter(function (it) {
      var fd = it && it.fieldData;
      return fd && fd['title-admin'] === tenantId;
    });
  }

  function assetBelongsToTenant(rec, type, tenantId) {
    if (!tenantId) return true;
    var fd = rec && rec.fieldData;
    if (!fd) return false;
    if (type === 'article') return fd['associated-title'] === tenantId;
    var titles = fd['titles'];
    return Array.isArray(titles) && titles.indexOf(tenantId) !== -1;
  }

  /* Keys are Scenario I's, read from the live contract. Note
     'reListings' — v0.1.0 guessed 'listings' and that lane would have
     been permanently empty with no error to explain why. */
  var ASSET_KEYS = [
    { key: 'articles',   type: 'article', label: 'Article' },
    { key: 'ads',        type: 'ad',      label: 'Ad' },
    { key: 'events',     type: 'event',   label: 'Event' },
    { key: 'reListings', type: 're',      label: 'RE Listing' }
  ];

  function assets() {
    var d = S.data;
    if (!d) return [];
    var out = [];
    for (var i = 0; i < ASSET_KEYS.length; i++) {
      var k = ASSET_KEYS[i];
      var arr = d[k.key];
      if (!Array.isArray(arr)) continue;
      for (var j = 0; j < arr.length; j++) {
        if (!assetBelongsToTenant(arr[j], k.type, S.tenantId)) continue;
        if (S.typeFilter && S.typeFilter !== k.type) continue;
        out.push({ rec: arr[j], kind: k.label, type: k.type });
      }
    }
    var q = S.q.assets;
    if (q) {
      out = out.filter(function (a) {
        var hay = (displayName(a.rec) + ' ' + customerName(a.rec) + ' ' +
                   a.kind + ' ' + dateTokens(a.rec)).toLowerCase();
        return matches(hay, q);
      });
    }
    return sortRecs(out, S.sort.assets,
                    function (a) { return displayName(a.rec); },
                    function (a) { return a.rec; });
  }

  /* ═══════════════════════════════════════════
     ISSUES — harvested from the T-A hidden collection
     DOM order is send order, same as pubplan-overview. This lane is
     the ONLY issue-scoped surface on the board (D-CB-1).
     ═══════════════════════════════════════════ */

  /* ═══════════════════════════════════════════
     v0.7.14 - PLAN META FROM THE DATA WORKER
     GET TA_CONFIG.planList?titleAdminId=<taItemId> (ix-issue-data
     /plans, v1.0.17). Per plan: locked, open, planningStatus. Once:
     sections. The only source of lock and sections on this board.
     ═══════════════════════════════════════════ */
  var WK = { state: 'idle', error: '', byId: {}, sections: null, warnings: [], p: null };

  function planListUrl() {
    var c = cfg();
    return (c && typeof c.planList === 'string' && c.planList) ? c.planList : null;
  }

  function loadPlanMeta(fresh) {
    if (WK.state === 'loading' && WK.p) return WK.p;
    var url = planListUrl(), ta = tenantId();
    if (!url || !ta) {
      WK.state = 'error';
      WK.error = !url ? 'TA_CONFIG.planList is not set, so the board cannot read which plans are locked or the sections list.'
                      : 'TA_CONFIG.taItemId is not set, so the board cannot ask for this title\u2019s plans.';
      WK.byId = {}; WK.sections = null;
      applyPlanMeta(S.plans); renderAll();
      return Promise.resolve();
    }
    WK.state = 'loading'; WK.error = '';
    renderAll();
    var q = url + (url.indexOf('?') < 0 ? '?' : '&') + 'titleAdminId=' + encodeURIComponent(ta) + (fresh ? '&fresh=1' : '');
    WK.p = fetch(q, { method: 'GET' })
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (j) {
          if (!j) throw new Error('The Data Worker answered ' + res.status + ' with no JSON.');
          if (!res.ok || j.ok !== true) throw new Error(j.error || ('The Data Worker answered ' + res.status + '.'));
          return j;
        });
      })
      .then(function (j) {
        var map = {};
        (j.plans || []).forEach(function (p) {
          if (p && p.id) map[p.id] = { locked: p.locked, open: p.open, planningStatus: p.planningStatus || null };
        });
        WK.byId = map;
        WK.sections = Array.isArray(j.sections) ? j.sections : null;
        WK.warnings = (j.meta && Array.isArray(j.meta.warnings)) ? j.meta.warnings : [];
        if (!('sections' in j)) WK.warnings = WK.warnings.concat(['The Data Worker did not answer sections (ix-issue-data v1.0.17 or later is needed).']);
        if (WK.warnings.length) console.warn(TAG, 'Data Worker /plans warnings:', WK.warnings);
        WK.state = 'ok'; WK.p = null;
        applyPlanMeta(S.plans);
        renderAll();
      })
      .catch(function (err) {
        WK.state = 'error'; WK.p = null;
        WK.error = (err && err.message) || 'The Data Worker could not be reached.';
        WK.byId = {}; WK.sections = null;
        console.warn(TAG, 'plan meta failed:', WK.error);
        applyPlanMeta(S.plans);
        renderAll();
      });
    return WK.p;
  }

  /* Copies the Worker's answer onto the harvested plans. Harvest builds
     new records every time, so every harvest goes through readPlans(). */
  function applyPlanMeta(plans) {
    for (var i = 0; i < (plans || []).length; i++) {
      var p = plans[i];
      p.locked = planLocked(p);
      p.open   = planOpen(p);
    }
  }

  function readPlans() {
    var plans = harvestPlans();
    applyPlanMeta(plans);
    return plans;
  }

  /* true | false | null. null = not known: the Worker has not answered,
     failed, does not list the plan, or has no lockedPlanStatuses. */
  function planLocked(p) {
    if (!p || WK.state !== 'ok') return null;
    var m = WK.byId[p.id || p];
    if (!m) return null;
    return m.locked === true ? true : (m.locked === false ? false : null);
  }
  function planOpen(p) {
    if (!p || WK.state !== 'ok') return null;
    var m = WK.byId[p.id || p];
    if (!m) return null;
    return m.open === true ? true : (m.open === false ? false : null);
  }
  /* A plan's tick may change only when it is known to be unlocked. */
  function planChangeable(pid) { return planLocked(pid) === false; }

  /* v0.7.15 - ruled wording. Detail stays in the console. */
  var WK_FAIL_TEXT = 'Can\u2019t reach the data worker. Try again.';
  /* The one line that says why plan ticks are read-only right now. */
  function wkStatusText() {
    if (WK.state === 'ok') return '';
    if (WK.state === 'error') return WK_FAIL_TEXT;
    return 'Checking which plans are locked\u2026';
  }

  /* ── Sections (IX_CONFIG.sections via the Worker) ──
     A type belongs to a section only when exactly one section lists it.
     Never guessed: a type in two sections belongs to none. */
  function sectionOfType(t) {
    if (!t || !WK.sections) return null;
    var hit = null, n = 0;
    for (var i = 0; i < WK.sections.length; i++) {
      var sx = WK.sections[i];
      if (sx && Array.isArray(sx.allocationTypes) && sx.allocationTypes.indexOf(t) > -1) { hit = sx; n++; }
    }
    return n === 1 ? hit : null;
  }

  /* null when the row can take a plan, else { short, long }. Reads the
     row's CURRENT type, so picking a type makes it assignable at once. */
  function assignBlock(r) {
    if (isAdRow(r)) return { short: '', long: 'Ads are accounted for, not assigned.' };
    var t = rowType(r);
    if (!t || t === 'other') return { short: 'Needs a type', long: 'Pick a type for this row. Then it can take a plan.' };
    if (WK.state !== 'ok') return { short: WK.state === 'error' ? 'Sections not read' : 'Checking\u2026', long: wkStatusText() || 'Checking the sections list\u2026' };
    if (!WK.sections) return { short: 'Sections not read', long: 'The Data Worker answered no sections list (IX_CONFIG.sections).' };
    if (!sectionOfType(t)) return { short: 'No newsletter section', long: 'No section in IX_CONFIG.sections lists this type, so it cannot go into a newsletter.' };
    return null;
  }

  function harvestPlans() {
    var items = document.querySelectorAll('.pubplan-item');
    var plans = [], byId = {}, dupes = 0;
    Array.prototype.forEach.call(items, function (item) {
      var idEl = item.querySelector('.pubplan-id');
      var pid = idEl ? idEl.textContent.trim() : '';
      if (!pid) return;
      /* MERGE, do not discard (v0.6.5). A second copy of the same
         plan is another RENDERING of it, not another plan — and it
         may be the only copy carrying a given binding. */
      var existing = byId[pid];
      if (existing) dupes++;

      var nameEl = item.querySelector('.q-header');
      var dateEl = item.querySelector('.q-header-mini');

      /* D-CB-5 — the print edition link. Read from a data attribute if
         the Designer binding is in place, otherwise absent. Never
         constructed from a pattern: flipbook slugs are not reliably
         predictable and a broken derivation costs more than a paste. */
      /* Lock state. v0.6.0 read one selector and, when it found
         nothing, silently treated every plan as unlocked — so the
         rule "you cannot place into a locked issue" quietly stopped
         existing. Four sources, in order of authority. */
      var status = '';
      var sw = item.querySelector('[data-planning-status]');
      if (sw) status = (sw.getAttribute('data-planning-status') || '').trim();
      if (!status && item.getAttribute('data-planning-status'))
        status = (item.getAttribute('data-planning-status') || '').trim();
      if (!status) {
        var se = item.querySelector('.pubplan-status, .planning-status, [data-status]');
        if (se) status = (se.getAttribute('data-status') || se.textContent || '').trim();
      }
      /* No text-content sniff: a plan named "…Unlocked" or notes
         mentioning the word would have poisoned it. */

      /* v0.6.7 — grouping key. Number field, read as text and kept as
         text: it is only ever compared for equality and used as an
         object key, so coercing to Number would buy nothing and would
         turn a missing binding into 0. */
      var issueNo = '';
      if (item.dataset && item.dataset.issueNumber) issueNo = String(item.dataset.issueNumber).trim();
      if (!issueNo) {
        var inEl = item.querySelector('[data-issue-number]');
        if (inEl) issueNo = (inEl.getAttribute('data-issue-number') || '').trim();
      }
      var issueLabel = '';
      if (item.dataset && item.dataset.issueLabel) issueLabel = String(item.dataset.issueLabel).trim();
      if (!issueLabel) {
        var ilEl = item.querySelector('[data-issue-label]');
        if (ilEl) issueLabel = (ilEl.getAttribute('data-issue-label') || '').trim();
      }

      var cadence = '';
      if (item.dataset && item.dataset.cadenceLabel) cadence = String(item.dataset.cadenceLabel).trim();
      if (!cadence) {
        var cdEl = item.querySelector('[data-cadence-label]');
        if (cdEl) cadence = (cdEl.getAttribute('data-cadence-label') || '').trim();
      }

      var printUrl = (item.dataset && item.dataset.printEditionUrl) || '';
      if (!printUrl) {
        var pe = item.querySelector('[data-print-edition-url]');
        if (pe) printUrl = pe.getAttribute('data-print-edition-url') || '';
      }

      var slots = [];
      Array.prototype.forEach.call(item.querySelectorAll('.pubplan-slot-wrapper'), function (w) {
        var d = w.dataset || {};
        var sc = d.slotCode || '';
        if (!sc || sc.indexOf('-cat') !== -1) return;   // content slots only
        slots.push({
          slotCode:     sc,
          sectionCode:  d.sectionCode  || '',
          articleTitle: d.articleTitle || '',
          articleId:    d.articleId    || '',
          customerName: d.customerName || '',
          adTitle:      d.adTitle      || '',
          eventId:      d.eventId      || ''
        });
      });

      var rec = {
        id:         pid,
        status:     status,
        name:       nameEl ? nameEl.textContent.trim() : pid,
        sub:        dateEl ? dateEl.textContent.trim() : '',
        printUrl:   printUrl,
        issueNo:    issueNo,
        issueLabel: issueLabel,
        /* v0.6.24 — which cadence board this plan belongs to. */
        cadence:    cadence,
        slots:      slots
      };

      if (!existing) {
        /* First copy defines the position. DOM order is send order. */
        rec.locked = null;   /* v0.7.14 - set by applyPlanMeta() from the Worker */
        byId[pid] = rec;
        plans.push(rec);
        return;
      }

      /* Fill only what the held record is missing. A later copy never
         overwrites a value an earlier one supplied — otherwise the
         merge would depend on list order, which is the trap we are
         climbing out of. Slots take the richer of the two. */
      if (!existing.status   && rec.status)   existing.status   = rec.status;
      if (!existing.printUrl && rec.printUrl) existing.printUrl = rec.printUrl;
      if ((!existing.name || existing.name === pid) && rec.name && rec.name !== pid)
        existing.name = rec.name;
      if (!existing.sub && rec.sub) existing.sub = rec.sub;
      if (!existing.issueNo    && rec.issueNo)    existing.issueNo    = rec.issueNo;
      if (!existing.issueLabel && rec.issueLabel) existing.issueLabel = rec.issueLabel;
      if (!existing.cadence    && rec.cadence)    existing.cadence    = rec.cadence;
      if (rec.slots.length > existing.slots.length) existing.slots = rec.slots;
    });
    /* v0.7.14 - lock is the Data Worker's answer (applyPlanMeta), not a
       DOM status, so there is no planning-status coverage to warn on. */
    if (plans.length && !harvestPlans._logged) {
      harvestPlans._logged = true;
      console.log(TAG, plans.length + ' plans, ' + items.length + ' DOM items, ' + dupes + ' merged duplicates');
    }
    return plans;
  }

  function filledCount(plan) {
    var n = 0;
    for (var i = 0; i < plan.slots.length; i++) {
      var s = plan.slots[i];
      if (s.articleId || s.adTitle || s.customerName || s.eventId) n++;
    }
    return n;
  }

  /* ═══════════════════════════════════════════
     LAYOUT — collapse + focus
     ═══════════════════════════════════════════ */

/* D-CB-21 — manual. Each mode is a declarative column arrangement,
     not a diff applied to whatever came before, so switching between
     them is predictable however the operator got here. */
  var MODES = [
    /* cols:null marks a mode that is NOT a column arrangement. Overview
       replaces the column area rather than collapsing parts of it. */
    { v: 'overview', l: 'Overview', t: 'What ran in the print magazine.',
      cols: null },
    { v: 'produce',  l: 'Produce',  t: 'Create assets. Issues collapses.',
      cols: { components: false, assets: false, issues: true  } },
    { v: 'both',     l: 'Both',     t: 'All three columns',
      cols: { components: false, assets: false, issues: false } },
    { v: 'assemble', l: 'Assemble', t: 'Assemble the issue. Create side collapses.',
      cols: { components: true,  assets: true,  issues: false } }
  ];

  /* Look 'both' up by VALUE, never by index. Adding Overview at the
     front moved it from MODES[1] to MODES[2]; an index default would
     have quietly changed the board's default mode. */
  function modeDef(v) {
    for (var i = 0; i < MODES.length; i++) if (MODES[i].v === v) return MODES[i];
    for (var j = 0; j < MODES.length; j++) if (MODES[j].v === 'both') return MODES[j];
    return MODES[0];
  }

  function setMode(v) {
    var m = modeDef(v);
    S.mode = m.v;
    /* A mode with no column arrangement leaves the columns as they
       were, so leaving Overview returns the operator to the board
       they had rather than a reset one. */
    if (m.cols) {
      S.collapsed = { components: m.cols.components, assets: m.cols.assets, issues: m.cols.issues };
    }
    persist(); renderAll();
  }

  /* A hand-collapsed column no longer matches any named mode. Say so
     rather than leaving a segment lit that does not describe the
     screen — a control that lies about state is worse than none. */
  function syncMode() {
    /* Overview does not describe the columns, so a hand-collapse made
       while in it must not relabel the segment. */
    if (S.mode === 'overview') return;
    for (var i = 0; i < MODES.length; i++) {
      var c = MODES[i].cols;
      if (!c) continue;
      if (c.components === S.collapsed.components &&
          c.assets     === S.collapsed.assets &&
          c.issues     === S.collapsed.issues) { S.mode = MODES[i].v; return; }
    }
    S.mode = '';
  }

  function toggleCollapse(id) {
    if (!S.collapsed.hasOwnProperty(id)) return;
    S.collapsed[id] = !S.collapsed[id];
    syncMode();
    persist(); renderAll();
  }

  /* ═══════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════ */

  function railHtml(col) {
    return '<div class="ixcb-rail" data-ixcb="expand" data-col="' + col.id + '" ' +
             'title="' + esc(col.label) + ' — click to open">' +
             '<span class="ixcb-rail-lbl">' + esc(col.label) + '</span>' +
             '<span class="ixcb-rail-caret">\u203a</span>' +
           '</div>';
  }

  /* Title, count, control icons and the collapse chevron all share ONE
     row. The icons earn their place here rather than in a strip of
     their own — a second row would cost the lane the vertical space
     this bump exists to give back. */
  /* One dropdown pattern, two lanes. It names its current value in a
     fifth of the width a chip row needs, and it does not spend that
     width advertising the states the operator is not in. */
  var LANE_DROPS = {
    components: { get: function () { return S.status; },
      opts: [ { v:'available', l:'Available' }, { v:'inuse', l:'In use' }, { v:'all', l:'All' } ] },
    assets: { get: function () { return S.typeFilter || 'all'; },
      opts: [ { v:'article', l:'Articles' }, { v:'ad', l:'Ads' }, { v:'event', l:'Events' },
              { v:'re', l:'RE Listings' }, { v:'all', l:'All types' } ] }
  };

  function dropLabel(laneId) {
    var d = LANE_DROPS[laneId], cur = d.get();
    for (var i = 0; i < d.opts.length; i++) if (d.opts[i].v === cur) return d.opts[i].l;
    return d.opts[0].l;
  }

  function dropBtn(laneId) {
    return '<button type="button" class="ixcb-drop" data-ixcb="drop" data-lane="' + laneId + '">' +
             esc(dropLabel(laneId)) + '<span class="ixcb-drop-c">\u25be</span></button>';
  }

  function openDrop(anchor, laneId) {
    var old = document.querySelector('.ixcb-menu');
    if (old) { old.remove(); return; }
    var d = LANE_DROPS[laneId], cur = d.get();
    var m = document.createElement('div');
    m.className = 'ixcb-menu';
    m.innerHTML = d.opts.map(function (o) {
      return '<button type="button" class="' + (o.v === cur ? 'ixcb-menu-on' : '') + '" ' +
        'data-ixcb="dropset" data-lane="' + laneId + '" data-v="' + o.v + '">' + esc(o.l) + '</button>';
    }).join('');
    document.body.appendChild(m);
    var r = anchor.getBoundingClientRect();
    m.style.top  = (r.bottom + 6 + window.scrollY) + 'px';
    m.style.left = (r.left + window.scrollX) + 'px';
  }


  function colHead(col, countText) {
    var hasCtrls = (col.id === 'components' || col.id === 'assets');
    return '<div class="ixcb-colhead">' +
             '<div class="ixcb-colhead-l">' +
               '<span class="ix-section-title">' + esc(col.label) + '</span>' +
               (countText ? '<span class="ix-count">' + esc(countText) + '</span>' : '') +
             '</div>' +
             '<div class="ixcb-colhead-r">' +
               (LANE_DROPS[col.id] ? dropBtn(col.id) : '') +
               /* D-CVS-7 — the creators menu lives in the lane title row. */
               (col.id === 'components'
                 ? '<button type="button" class="ixcb-new" data-ixcb="new">+ New</button>' : '') +
               (hasCtrls ? laneIcons(col.id) : '') +
               '<button type="button" class="ixcb-collapse" data-ixcb="collapse" data-col="' + col.id + '" ' +
                 'title="Collapse ' + esc(col.label) + '">\u2039</button>' +
             '</div>' +
           '</div>';
  }

  function emptyHtml(msg) {
    return '<div class="ixcb-empty">' + esc(msg) + '</div>';
  }

  /* ── Lane controls ──
     Collapsed to icons on the title row; one panel open at a time.
     The search input remains UNCONTROLLED — its value is read on
     input and only its own lane body redraws, because a full render
     would replace the element being typed into and eat the caret
     mid-word. Same rule ta-image-gen follows for the prompt box. */

  var SORT_OPTS = [
    { v: 'new', l: 'Newest' },
    { v: 'old', l: 'Oldest' },
    { v: 'az',  l: 'A\u2013Z' }
  ];
  var SORT_DEFAULT = 'new';

  /* Stroke icons at 13px. Drawn rather than glyphed so weight stays
     consistent with the column chrome instead of inheriting whatever
     the system emoji font decides. */
  var ICONS = {
    q:      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.4"/><path d="M10.3 10.3 14 14"/></svg>',
    filter: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M4.5 8h7M6.5 12h3"/></svg>',
    sort:   '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11M4.5 13.5 2 11M11.5 13.5v-11M11.5 2.5 14 5"/></svg>'
  };

  /* Is this control currently changing what the lane shows? Sort only
     counts when it is off default — otherwise every lane would sit
     permanently gold and the signal would mean nothing. */
  function ctrlActive(laneId, which) {
    if (which === 'q')      return !!(S.q[laneId] || '').trim();
    if (which === 'filter') return laneId === 'assets' && !!S.typeFilter;
    if (which === 'sort')   return S.sort[laneId] !== SORT_DEFAULT;
    return false;
  }

  function iconBtn(laneId, which, label) {
    var on  = S.open[laneId] === which;
    var act = ctrlActive(laneId, which);
    return '<button type="button" class="ix-btn ix-btn--ghost ix-btn--icon ixcb-ic' +
             (on ? ' is-active' : '') + (act ? ' ixcb-inforce' : '') +
             '" data-ixcb="panel" data-lane="' + laneId +
             '" data-v="' + which + '" aria-expanded="' + on + '" ' +
             'title="' + esc(label) + '" aria-label="' + esc(label) + '">' +
             ICONS[which] + '</button>';
  }

  function laneIcons(laneId) {
    return iconBtn(laneId, 'q', 'Search') +
           /* Type moved to the row-1 dropdown; two controls for one thing
              is worse than either alone. */
           iconBtn(laneId, 'sort', 'Sort');
  }

  function chipRow(laneId, which) {
    var out = '';
    if (which === 'sort') {
      for (var i = 0; i < SORT_OPTS.length; i++) {
        var o = SORT_OPTS[i];
        out += '<button type="button" class="ix-btn ix-btn--pill' +
               (S.sort[laneId] === o.v ? ' is-active' : '') + '" ' +
               'data-ixcb="sort" data-lane="' + laneId + '" data-v="' + o.v + '">' +
               esc(o.l) + '</button>';
      }
    } else {
      out += '<button type="button" class="ix-btn ix-btn--pill' + (!S.typeFilter ? ' is-active' : '') +
             '" data-ixcb="type" data-v="">All</button>';
      for (var j = 0; j < ASSET_KEYS.length; j++) {
        var k = ASSET_KEYS[j];
        out += '<button type="button" class="ix-btn ix-btn--pill' +
               (S.typeFilter === k.type ? ' is-active' : '') +
               '" data-ixcb="type" data-v="' + k.type + '">' + esc(k.label) + '</button>';
      }
    }
    return '<div class="ix-chip-group ixcb-chips">' + out + '</div>';
  }

  /* A filter that hides items must be legible WHILE it is hiding
     them. v0.3.0 relied on a 4px dot on an icon, which is fine as a
     reminder and useless as an explanation — an empty lane reads as
     broken long before anyone inspects an icon. */
  function inForceHtml(laneId) {
    var bits = [];
    var q = (S.q[laneId] || '').trim();
    if (q) bits.push('matches for \u201c' + esc(q) + '\u201d');
    /* Type is named in the row-1 dropdown now; repeating it here
       was a banner that never went away. */
    if (!bits.length) return '';
    return '<div class="ixcb-inforce-bar">' +
             '<span>Showing ' + bits.join(' \u00b7 ') + '</span>' +
             '<button type="button" class="ix-revert" data-ixcb="clearall" data-lane="' +
               laneId + '">Clear</button>' +
           '</div>';
  }

  function controlsHtml(laneId) {
    var which = S.open[laneId];
    /* Panel shut but something still filtering — say so in words. */
    if (!which) return inForceHtml(laneId);

    var body;
    if (which === 'q') {
      var q = S.q[laneId] || '';
      var ph = (laneId === 'assets')
        ? 'Name, customer, or month'
        : 'Filename or month';
      body = '<div class="ix-picker ixcb-search">' +
               '<input type="text" class="ix-picker-input' +
                 (q ? ' ix-picker-input--changed' : '') + '" ' +
                 'data-lane="' + laneId + '" placeholder="' + esc(ph) + '" ' +
                 'value="' + esc(q) + '" aria-label="Search ' + laneId + '">' +
               (q ? '<button type="button" class="ixcb-qx" data-ixcb="clearq" data-lane="' +
                    laneId + '" title="Clear search">\u00d7</button>' : '') +
             '</div>';
    } else {
      body = chipRow(laneId, which);
    }
    return '<div class="ixcb-ctrls">' + body + '</div>';
  }

  function compRow(m, inBundle) {
    var fd = m.fieldData || {};
    var id = m.id || fd.id || '';
    var k  = mediaTypeOf(fd);
    var att = isAttached(fd);
    var on = !!S.picked[id];
    var prov = provenanceOf(m);
    var meta = metaOf(m);
    return '<div class="ixcb-r' + (on ? ' ixcb-r-sel' : '') + (att ? ' ixcb-r-att' : '') +
             (inBundle ? ' ixcb-r-kid' : '') + '" data-ixcb="pick" data-id="' + esc(id) + '"' +
             ' tabindex="0" role="button">' +
             '<span class="ixcb-t ixcb-t--' + k + '">' + TYPE_LABEL[k] + '</span>' +
             '<span class="ixcb-n"><span class="ixcb-n-t">' + esc(displayName(m)) + '</span>' +
               (meta ? '<span class="ixcb-n-m">' + meta + '</span>' : '') + '</span>' +
             '<span class="ixcb-prov' + (prov === 'AI' ? ' ixcb-prov-ai' : '') + '">' + prov + '</span>' +
           '</div>';
  }

  /* A bundle is a SELECTION construct (D-CVS-6). Tapping the row
     selects every Available member at once; the caret peeks inside
     without selecting anything, so the operator can drop a member
     before committing. */
  function bundleRow(bun) {
    var openB = !!S.openBundles[bun.id];
    var live = bun.items.filter(function (m) { return !isAttached(m.fieldData || {}); });
    var allOn = live.length > 0 && live.every(function (m) { return S.picked[m.id || '']; });
    var counts = {};
    bun.items.forEach(function (m) {
      var L = TYPE_LABEL[mediaTypeOf(m.fieldData || {})];
      counts[L] = (counts[L] || 0) + 1;
    });

    var out =
      '<div class="ixcb-r ixcb-r-fold' + (allOn ? ' ixcb-r-sel' : '') + (openB ? ' ixcb-open' : '') +
        '" data-ixcb="pickbundle" data-id="' + esc(bun.id) + '" tabindex="0" role="button">' +
        '<button type="button" class="ixcb-exp" data-ixcb="peek" data-id="' + esc(bun.id) +
          '" title="Peek inside" aria-expanded="' + openB + '">\u203a</button>' +
        '<span class="ixcb-t ixcb-t--fold">BDL</span>' +
        '<span class="ixcb-n"><span class="ixcb-n-t">' + esc(bun.label) + '</span>' +
          '</span>' +
        '<span class="ixcb-bcount">' + bun.items.length + '</span>' +
      '</div>';
    if (openB) {
      out += '<div class="ixcb-kids">';
      for (var i = 0; i < bun.items.length; i++) out += compRow(bun.items[i], true);
      out += '</div>';
    }
    return out;
  }

  /* D-CVS-6: status is the ONLY filter on this lane, and it defaults
     to Available. No media-type pills — the coloured tiles carry
     type, and a pill row that repeats them is noise. */
  var STATUSES = [
    { v: 'available', l: 'Available' },
    { v: 'inuse',     l: 'In use' },
    { v: 'all',       l: 'All' }
  ];
  function statusChips() {
    var out = '';
    for (var i = 0; i < STATUSES.length; i++) {
      var o = STATUSES[i];
      out += '<button type="button" class="ix-btn ix-btn--pill' +
             (S.status === o.v ? ' is-active' : '') + '" ' +
             'data-ixcb="status" data-v="' + o.v + '">' + o.l + '</button>';
    }
    return '<div class="ixcb-ctrls ixcb-statusrow"><div class="ix-chip-group ixcb-chips">' + out + '</div></div>';
  }

  function componentsBody() {
    if (S.loading) return '<div class="ixcb-loading"><span class="ixcb-spin"></span>Loading components…</div>';
    var groups = components();
    if (!groups.length) {
      return emptyHtml(S.q.components
        ? 'Nothing matches \u201c' + S.q.components + '\u201d.'
        : (S.status === 'available'
            ? 'Nothing available. Try In use or All.'
            : 'No components yet. Conditioned files land here.'));
    }
    var out = '';
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      /* Newest open, older shut — the grouping IS the filter, so the
         default arrangement does the work with nothing to set. */
      var shut = S.shutGroups.hasOwnProperty(g.key) ? S.shutGroups[g.key] : (i > 1);
      out +=
        '<div class="ixcb-g' + (shut ? ' ixcb-shut' : '') + '">' +
          '<button type="button" class="ixcb-g-h" data-ixcb="group" data-id="' + esc(g.key) + '">' +
            '<span class="ixcb-g-c">\u25be</span>' +
            '<span class="ixcb-g-d">' + esc(g.label) + '</span>' +
            '<span class="ixcb-g-n">' + g.count + '</span>' +
          '</button>' +
          '<div class="ixcb-g-b">';
      for (var b = 0; b < g.bundleList.length; b++) out += bundleRow(g.bundleList[b]);
      for (var L = 0; L < g.loose.length; L++)    out += compRow(g.loose[L], false);
      out += '</div></div>';
    }
    return out;
  }

  /* The tray. Selecting components is only useful if it leads
     somewhere, and where it leads is an asset. */
  function trayHtml() {
    var ids = Object.keys(S.picked).filter(function (k) { return S.picked[k]; });
    if (!ids.length) return '';
    return '<div class="ixcb-tray">' +
             '<span class="ixcb-tray-n">' + ids.length +
               (ids.length === 1 ? ' selected' : ' selected') + '</span>' +
             '<button type="button" class="ix-revert ixcb-tray-x" data-ixcb="unpick">Clear</button>' +
             '<button type="button" class="ixcb-tray-go" data-ixcb="create">Create asset \u2192</button>' +
           '</div>';
  }

  /* ── Reader-facing views (v0.6.4) ──
     An article has a page a reader can visit. An ad, an event and a
     listing do not — they only ever appear inside a newsletter, which
     is precisely why the operator cannot check them without help. */

  function articleUrl(rec) {
    var fd = rec.fieldData || {};
    var c = cfg() || {};
    if (fd['article-url']) return fd['article-url'];
    var base = c.articleBaseUrl || '';
    if (!base) return '';        /* no guessed URL pattern — see below */
    return base.replace(/\/+$/, '') + '/' + (fd.slug || '');
  }

  function firstImage(rec) {
    var fd = rec.fieldData || {};
    var main = String(fd['main-image-ulc-link---1-1-ratio'] || '').trim();   /* v0.7.30: the article Main link first, sized */
    if (main) return (window.IxUc && window.IxUc.sized) ? window.IxUc.sized(main, 'card') : main;
    return fd['image-url'] || fd['main-image-url'] || fd['ad-image'] || '';   /* v0.7.42: no main-image fallback */
  }

  /* Ads are a picture, so the lightbox IS the reader view. Events and
     listings are a card, so the reader view has to be assembled from
     their fields — the same ones the render reads. */
  function previewAsset(rec, type) {
    var fd = rec.fieldData || {};
    var img = firstImage(rec);

    if (type === 'ad') {
      if (!img) { note('That ad has no creative attached yet.'); return; }
      if (window.InbxLightbox) { window.InbxLightbox.open(img, { caption: displayName(rec) }); return; }
      window.open(img, '_blank', 'noopener');
      return;
    }

    var rows = [];
    function add(label, val) { if (val) rows.push([label, String(val)]); }
    if (type === 'event') {
      add('When',  fd['event-date-text'] || fd['event-date'] || fd['date'] || '');
      add('Where', fd['venue-name'] || fd['venue'] || fd['location'] || '');
      add('Address', fd['venue-address'] || fd['address'] || '');
      add('Cost',  fd['cost'] || fd['price'] || '');
    } else {
      add('Address', fd['address'] || fd['street-address'] || '');
      add('Price',   fd['price'] || fd['list-price'] || '');
      add('Beds',    fd['beds'] || fd['bedrooms'] || '');
      add('Baths',   fd['baths'] || fd['bathrooms'] || '');
      add('Agent',   fd['agent-name'] || fd['agent'] || '');
    }
    var body = String(fd['event-description'] || fd['description'] || fd['summary'] || '');

    var ov = document.createElement('div');
    ov.className = 'ixcb-ov';
    ov.innerHTML =
      '<div class="ixcb-ov-card ix-keep-bg">' +
        '<div class="ixcb-ov-h ix-on-dark">' +
          '<span class="ixcb-ov-t">' + esc(displayName(rec)) + '</span>' +
          '<button type="button" class="ixcb-ov-x" aria-label="Close">\u00d7</button>' +
        '</div>' +
        (img ? '<img class="ixcb-ov-img" src="' + esc(img) + '" alt="">' : '') +
        '<div class="ixcb-ov-b">' +
          (rows.length
            ? '<dl class="ixcb-ov-dl">' + rows.map(function (r) {
                return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>'
            : '') +
          (body ? '<div class="ixcb-ov-p">' + body + '</div>' : '') +
          (!rows.length && !body && !img
            ? '<div class="ixcb-ov-none">This record has no reader-facing content yet.</div>' : '') +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown', esckey); }
    function esckey(e) { if (e.key === 'Escape') close(); }
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('.ixcb-ov-x')) close();
    });
    document.addEventListener('keydown', esckey);
  }

  /* Where an asset already lives. The Assets lane exists to answer
     "what still needs an issue", and until now it could not. */
  /* ═══════════════════════════════════════════
     NL-BLOCKS — the record of placement (v0.6.10)
     A NL-BLOCKS row IS the statement "this asset is in this PubPlan".
     Placement is not a field on ARTICLES and never was, which is why
     every asset read "unplaced" while rows existed.
     ═══════════════════════════════════════════ */

  var NLB = {   /* assetId -> [{ blockId, pubplanId, position, newsletter, stage }] */
    byAsset:   {},
    byAlloc:   {},   /* v0.7.18: allocation id -> [{ blockId, pubplanId, position, hasArticle, articleId }] (articleId v0.7.19) */
    ver:       {},   /* v0.7.37: NL-BLOCKS row id -> version (ix-content) */
    loaded:    false,
    wired:     true,   /* false once we know the endpoint is absent */
    truncated: false   /* v0.6.30 — true when the read did NOT complete.
                          Anything inferring "unused" MUST check this. */
  };

  function loadNlBlocks() {
    /* v0.7.37 - placement from ix-content GET /nl-blocks (D1, this title
       only), not Scenario 132. One call, no paging; each row's version is
       kept for the tile writes. */
    var u = contentUrl(), ta = tenantId();
    if (!u || !ta) {
      NLB.wired = false; NLB.loaded = true; NLB.truncated = true;
      console.warn(TAG, 'TA_CONFIG.contentUrl (ix-content) or TA_CONFIG.taItemId is missing \u2014 placement cannot be read.');
      return Promise.resolve();
    }
    return memberToken()
      .then(function (t) {
        return fetch(u + '/nl-blocks?taId=' + encodeURIComponent(ta),
          { headers: { Authorization: 'Bearer ' + t }, ixQuiet: true, credentials: 'omit' });
      })
      .then(function (r) {
        return r.text().then(function (txt) {
          var j = null; try { j = JSON.parse(txt); } catch (e) { j = null; }
          if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status));
          NLB.ver = {};
          var rows = (j.rows || []).map(function (x) {
            if (x && Number.isInteger(x.version)) NLB.ver[x.id] = x.version;
            return { id: x.id, fieldData: x.fields || {} };
          });
          rows.truncated = false;
          return rows;
        });
      })
      .then(function (rows) {
        NLB.loaded    = true;
        NLB.truncated = !!rows.truncated;

        /* Tenant scope comes from S.plans, which the Webflow collection
           list already filters to this title. NOT from a title-admin
           field on the row — that field does not exist on NL-BLOCKS.

           v0.6.30 note: this title scope is CORRECT and deliberate.
           Availability is per TITLE-ADMIN — an asset that ran in one
           title is in use there and free in another. A publisher-wide
           read would be the wrong answer to this surface's question. */
        var mine = {};
        for (var q = 0; q < S.plans.length; q++) mine[S.plans[q].id] = true;

        var map = {}, byAlloc = {};
        for (var i = 0; i < rows.length; i++) {
          var fd = (rows[i] && rows[i].fieldData) || {};
          var pp = fd['publication-plan'] || '';
          if (!pp || !mine[pp]) continue;
          /* v0.7.18 - a tile holding a print item (reserved, or matched) */
          var alId = String(fd['asset-allocation-id'] || '').trim();
          if (/^[0-9a-f]{24}$/.test(alId)) {
            (byAlloc[alId] = byAlloc[alId] || []).push({
              blockId: rows[i].id || '', pubplanId: pp, position: Number(fd.position) || 0,
              hasArticle: !!fd['asset-article'], articleId: String(fd['asset-article'] || '') });   /* articleId v0.7.19 */
          }
          var aid = fd['asset-article'] || fd['asset-event'] || fd['asset-re'] || fd['asset-ad'] || '';
          if (!aid) continue;
          (map[aid] = map[aid] || []).push({
            blockId:    rows[i].id || '',
            pubplanId:  pp,
            position:   Number(fd.position) || 0,
            /* v0.6.30 — carried so a surface can say WHERE, not just
               whether. Both are empty on today's rows (nothing is at
               stage=locked yet) and cost nothing to keep. */
            newsletter: fd['newsletter'] || '',
            stage:      fd['stage'] || ''
          });
        }
        NLB.byAsset = map;
        NLB.byAlloc = byAlloc;   /* v0.7.18 */

        if (NLB.truncated) {
          /* A partial read makes placed assets look unplaced. Say so
             loudly: anything inferring "unused" from this is unsafe. */
          console.warn(TAG, 'NL-BLOCKS read was TRUNCATED — placement is INCOMPLETE. ' +
            'Assets may show as unplaced when they are not.');
        }
        log('nl-blocks', Object.keys(map).length + ' assets placed across ' +
            rows.length + ' rows' + (NLB.truncated ? ' (TRUNCATED)' : ''));
        renderAll();
      })
      .catch(function (e) {
        NLB.loaded = true; NLB.truncated = true;
        console.warn(TAG, 'NL-BLOCKS load failed:', e && e.message);
      });
  }

  function placementsFor(assetId) { return NLB.byAsset[assetId] || []; }

  /* LEGACY placement. No fetch — harvestPlans already captured
     articleId and eventId on every .pubplan-slot-wrapper. Returns the
     plan ids this asset occupies a slot in. */
  function legacyPlansFor(assetId) {
    var out = [];
    if (!assetId) return out;
    for (var i = 0; i < S.plans.length; i++) {
      var p = S.plans[i], hit = false;
      for (var n = 0; n < p.slots.length && !hit; n++) {
        var sl = p.slots[n];
        if (sl.articleId === assetId || sl.eventId === assetId) hit = true;
      }
      if (hit) out.push(p.id);
    }
    return out;
  }

  function planNameOf(pid) {
    for (var n = 0; n < S.plans.length; n++) if (S.plans[n].id === pid) return S.plans[n].name;
    return '';
  }

  /* Both eras. An article already in a legacy slot must not also be
     placed as a modular block in the same issue — that is the same
     article twice in one newsletter. */
  function isPlacedIn(assetId, pubplanId) {
    var rows = placementsFor(assetId);
    for (var i = 0; i < rows.length; i++) if (rows[i].pubplanId === pubplanId) return true;
    var leg = legacyPlansFor(assetId);
    for (var n = 0; n < leg.length; n++) if (leg[n] === pubplanId) return true;
    return false;
  }

  /* Next free slot in this plan. Every row landing on UNPLACED_BASE
     made two placements indistinguishable. */
  function nextPositionIn(pubplanId) {
    var max = UNPLACED_BASE - 1;
    var ids = Object.keys(NLB.byAsset);
    for (var i = 0; i < ids.length; i++) {
      var rows = NLB.byAsset[ids[i]];
      for (var n = 0; n < rows.length; n++) {
        if (rows[n].pubplanId === pubplanId && rows[n].position > max) max = rows[n].position;
      }
    }
    return max + 1;
  }

  /* Reads NL-BLOCKS, not ARTICLES. Returns the plan NAMES an asset is
     placed in — one per row — resolved against S.plans, which the board
     already holds. No extra fetch per asset. */
  /* Returns { text, legacy } — text is the plan names, legacy says
     whether any of them came from a PubPlan slot rather than a block.
     The caller needs that to know whether "…" is still warranted. */
  function placementOf(assetId) {
    var names = [], seen = {}, sawLegacy = false;

    function add(pid, isLegacy) {
      /* A plan we cannot name is still a real placement — say "placed",
         never "unplaced". Reporting absence because a lookup failed is
         the whole bug being fixed here. */
      var label = planNameOf(pid) || 'placed';
      if (seen[label]) return;
      seen[label] = true; names.push(label);
      if (isLegacy) sawLegacy = true;
    }

    var leg = legacyPlansFor(assetId);
    for (var i = 0; i < leg.length; i++) add(leg[i], true);

    var rows = placementsFor(assetId);
    for (var n = 0; n < rows.length; n++) add(rows[n].pubplanId, false);

    return { text: names.join(' \u00b7 '), legacy: sawLegacy };
  }

  /* Events invite one specific mistake — placing one that has already
     happened. The date is therefore the meta line, and a past date is
     called out rather than merely printed. */
  function eventWhen(rec) {
    var fd = rec.fieldData || {};
    var raw = fd['event-date'] || fd['start-date'] || fd['date'] || fd['event-date-text'] || '';
    if (!raw) return '';
    var d = new Date(raw);
    if (isNaN(d.getTime())) return String(raw);
    var txt;
    try {
      txt = new Intl.DateTimeFormat('en-US',
        { timeZone: titleTz(), month: 'short', day: 'numeric', year: 'numeric' }).format(d);
    } catch (e) { txt = String(raw).slice(0, 10); }
    var past = d.getTime() < Date.now() - 86400000;
    return past ? '<span class="ixcb-lo">' + esc(txt) + ' \u00b7 past</span>' : esc(txt);
  }

  function assetMeta(a) {
    if (a.type === 'event') return eventWhen(a.rec);
    if (a.type === 'article') {
      /* a is { rec, kind, type } here — the id is on rec. NOT the same
         shape as S.armed, which is { id, type, name }. */
      var p = placementOf(a.rec.id || '');
      /* Legacy placement is already in memory, so it renders at once —
         no flicker through an unknown state for the articles that make
         up most of the archive. */
      if (p.text) return esc(p.text);
      /* Nothing in the slots. If NL-BLOCKS has not answered yet we do
         not KNOW it is unplaced, and saying so would be a guess dressed
         as a fact. */
      if (!NLB.loaded) return '<span class="ixcb-pl-pending">\u2026</span>';
      return '<span class="ixcb-unpl">unplaced</span>';
    }
    return '';
  }

  function assetsBody() {
    if (S.loading) return '<div class="ixcb-loading"><span class="ixcb-spin"></span>Loading assets…</div>';
    var list = assets();
    if (!list.length) {
      return emptyHtml((S.q.assets || S.typeFilter)
        ? 'Nothing matches the current search or filter.'
        : 'No assets yet. Components become assets here.');
    }
    var out = '<div class="ixcb-rows">';
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var f = a.rec.fieldData || a.rec;
      var name = f.name || f['article-title'] || f.title || 'Untitled';
      out +=
        '<div class="ixcb-row" data-ixcb="arm" data-id="' + esc(a.rec.id || '') +
          '" data-type="' + esc(a.type) + '" data-name="' + esc(name) +
          '" tabindex="0" role="button" title="Place in an issue">' +
          '<span class="ixcb-kind ixcb-kind--' + a.type + '">' + esc(a.kind) + '</span>' +
          (function () {
            var mt = assetMeta(a);
            return '<span class="ixcb-n"><span class="ixcb-row-n">' + esc(name) + '</span>' +
                   (mt ? '<span class="ixcb-n-m">' + mt + '</span>' : '') + '</span>';
          })() +
          /* Editing is secondary here. It stays reachable — and always
             reachable by keyboard — but it is no longer what a stray
             click on the row does. */
          (function () {
            /* Article → its live page. Everything else → a reader
               preview, because it has no page to visit. */
            if (a.type === 'article') {
              var u = articleUrl(a.rec);
              return u
                ? '<a class="ix-revert ixcb-edit" href="' + esc(u) + '" target="_blank" rel="noopener" ' +
                    'data-ixcb="noop" title="Open the article in a new tab">Open \u2197</a>'
                : '';
            }
            return '<button type="button" class="ix-revert ixcb-edit" data-ixcb="preview" ' +
                     'data-id="' + esc(a.rec.id || '') + '" data-type="' + esc(a.type) + '" ' +
                     'title="See it as a reader would">View</button>';
          })() +
          '<button type="button" class="ix-revert ixcb-edit" data-ixcb="open-asset" ' +
            'data-id="' + esc(a.rec.id || '') + '" data-type="' + esc(a.type) + '" ' +
            'title="Open in the editor">Edit</button>' +
        '</div>';
    }
    return out + '</div>';
  }

  /* ═══════════════════════════════════════════
     PRINT-ISSUE GROUPING (v0.6.7)
     A PubPlan is one EDITION. A print issue is the set of PubPlans
     sharing an issue-number. See the v0.6.7 header note for why
     print-edition-url is not the key.
     ═══════════════════════════════════════════ */

  /* "WLN-119B" minus label "119B" leaves "WLN-", so the group titles
     itself "WLN-119" without an abbreviation lookup. Falls back to the
     plan name whenever either half is missing — a wrong-looking title
     is better than a thrown error, and the diagnostic covers the case
     where nothing is bound at all. */
  function groupTitle(plan) {
    var name = plan.name || '';
    var lbl  = plan.issueLabel || '';
    if (name && lbl) {
      var at = name.lastIndexOf(lbl);
      if (at > 0) return name.slice(0, at) + (plan.issueNo || '');
    }
    if (plan.issueNo) return plan.issueNo;
    return name;
  }

  /* Editions sort by their operator label so 119A precedes 119B.
     Deliberately NOT by date: a plan with no publication-date yet
     would sort to an arbitrary end, and the label is always present
     when the binding is. */
  function editionLabel(plan) {
    var lbl = plan.issueLabel || '';
    var no  = plan.issueNo || '';
    if (lbl && no && lbl.indexOf(no) === 0) {
      var suffix = lbl.slice(no.length).trim();
      if (suffix) return suffix.toUpperCase();
    }
    /* No suffix means the issue has no editions — "WLN-120", not
       "WLN-120A". Return EMPTY rather than the label or the name: the
       tile is already titled WLN-120, so a row labelled "120" or
       "WLN-120" restates the header and reads like a bug. The render
       omits the label entirely when this is blank. */
    return '';
  }

  /* Returns [{ key, title, editions:[plan…] }] in first-seen DOM
     order, which is send order. Plans with no issue-number each become
     their own group of one — that is exactly the pre-grouping
     behaviour, so an unbound field degrades instead of merging
     unrelated issues. */
  function groupPlans(plans) {
    var groups = [], byKey = {};
    for (var i = 0; i < plans.length; i++) {
      var p = plans[i];
      var key = p.issueNo ? ('n:' + p.issueNo) : ('id:' + p.id);
      var g = byKey[key];
      if (!g) {
        g = byKey[key] = { key: key, title: groupTitle(p), editions: [] };
        groups.push(g);
      }
      g.editions.push(p);
    }
    for (var k = 0; k < groups.length; k++) {
      /* Empty labels (single-edition issues) sort stably at the front;
         there is only ever one of them in a group. */
      groups[k].editions.sort(function (a, b) {
        return editionLabel(a).localeCompare(editionLabel(b));
      });
    }
    return groups;
  }

  function groupIsBound(plans) {
    for (var i = 0; i < plans.length; i++) if (plans[i].issueNo) return true;
    return false;
  }

  function issuesBody() {
    var plans = S.plans;
    if (!plans.length) {
      var hasItem = !!document.querySelector('.pubplan-item');
      var hasSlot = !!document.querySelector('.pubplan-item .pubplan-slot-wrapper');
      var why = !hasItem
        ? 'No .pubplan-item elements on this page — the hidden PUBLICATION PLAN collection is missing or renamed.'
        : (!hasSlot
            ? '.pubplan-item found, but no .pubplan-slot-wrapper inside it — the slot binding has drifted.'
            : 'Plan items found but none carried a .pubplan-id.');
      return '<div class="ixcb-empty ixcb-diag"><b>Issues lane found nothing.</b>' + esc(why) + '</div>';
    }

    /* v0.7.14 - live = not locked and not known to be closed. */
    var live = plans.filter(function (p) { return p.locked !== true && p.open !== false; });
    var lockedN = plans.length - live.length;
    var shown = S.showLocked ? plans : live;

    var out = '';
    /* 21 finished plans between the operator and the 3 they are
       working on is 21 things to scroll past. In Progress by default;
       the rest is one click away and counted so nothing is hidden
       silently. */
    if (WK.state !== 'ok') {
      out += '<div class="ixcb-empty ixcb-diag" style="margin-bottom:10px">' +
             esc(wkStatusText()) +
             (WK.state === 'error' ? ' <button type="button" class="ix-revert" data-ixcb="wk-retry">Retry</button>' : '') +
             '</div>';
    }
    if (lockedN) {
      out += '<div class="ixcb-lockbar">' +
               '<span>' + live.length + ' in progress \u00b7 ' + lockedN + ' others</span>' +
               '<button type="button" class="ix-revert" data-ixcb="showlocked">' +
                 (S.showLocked ? 'Hide others' : 'Show others') + '</button>' +
             '</div>';
    }
    /* Two attributes carry the whole grouping. When neither is bound
       the lane still works — one tile per edition, as before — but it
       must SAY so, or the operator reads 24 tiles as the truth. */
    if (!groupIsBound(plans)) {
      out += '<div class="ixcb-empty ixcb-diag" style="margin-bottom:10px"><b>Editions not grouped.</b>' +
             'No data-issue-number is bound on .pubplan-item, so each edition is shown as its own tile. ' +
             'Bind data-issue-number and data-issue-label on pubplan-item in the hidden pubplan-source list.</div>';
    }

    out += '<div class="ixcb-plans">';
    /* One tile per PRINT ISSUE. Editions live inside it. The tile is
       built from the editions that survived the lock filter, so a
       group whose editions are all locked does not render at all —
       and the lock bar above already counted them. */
    var groups = groupPlans(shown);

    for (var gi = 0; gi < groups.length; gi++) {
      var g  = groups[gi];
      var eds = g.editions;

      /* NEXT marks the first tile only, and only when nothing in it is
         locked. A print issue with a locked edition is not the thing
         the operator is working on next. */
      var anyLocked = false, totalPlaced = 0;
      for (var e = 0; e < eds.length; e++) {
        if (eds[e].locked) anyLocked = true;
        totalPlaced += filledCount(eds[e]);
      }

      /* The print edition is a property of the ISSUE, not the edition —
         print-edition-url is duplicated across siblings by design. Take
         the first one present so it is not repeated per edition row. */
      var printUrl = '';
      for (var u = 0; u < eds.length && !printUrl; u++) printUrl = eds[u].printUrl || '';

      var multi = eds.length > 1;

      out +=
        '<article class="ixcb-plan ix-spine' +
          (anyLocked ? ' ixcb-locked' : (gi === 0 ? ' ix-spine--now' : '')) +
          '" data-group="' + esc(g.key) + '">' +
          '<header class="ixcb-plan-hd ix-on-dark">' +
            '<div class="ixcb-plan-id">' +
              '<span class="ixcb-plan-n">' + esc(g.title) + '</span>' +
              (multi
                ? '<span class="ixcb-edcount">' + eds.length + ' editions</span>'
                : '') +
              (anyLocked ? '<span class="ixcb-lockchip">LOCKED</span>'
                         : (gi === 0 ? '<span class="ix-needs-you">NEXT</span>' : '')) +
            '</div>' +
            '<div class="ixcb-plan-s">' +
              '<b>' + totalPlaced + '</b> ' +
              (totalPlaced === 1 ? 'item placed' : 'items placed') +
              (printUrl
                ? ' \u00b7 <a class="ixcb-print" href="' + esc(printUrl) +
                  '" target="_blank" rel="noopener">Print edition \u2197</a>'
                : '') +
            '</div>' +
          '</header>' +
          '<div class="ixcb-plan-b">';

      /* One row per edition. Place is per edition and stays a single
         write — see the v0.6.7 header on why "Every edition" waits for
         the batch contract. */
      for (var x = 0; x < eds.length; x++) {
        var p = eds[x];
        var placed = filledCount(p);
        var edLbl = editionLabel(p);

        out +=
          '<div class="ixcb-ed' + (p.locked ? ' ixcb-ed-locked' : '') + '" data-id="' + esc(p.id) + '">' +
            (edLbl ? '<span class="ixcb-ed-lbl">' + esc(edLbl) + '</span>' : '') +
            (p.sub ? '<span class="ixcb-ed-date">' + esc(p.sub) + '</span>' : '') +
            '<span class="ixcb-fill"><b>' + placed + '</b> ' +
              (placed === 1 ? 'item' : 'items') + '</span>' +
            (p.locked ? '<span class="ixcb-ed-lock">locked</span>' : '') +
            /* v0.7.19 - "Place here" retired; v0.7.24 - the button is gone. */
          '</div>';
      }

      out +=
          '</div>' +
        '</article>';
    }
    return out + '</div>';
  }

  function colBody(col) {
    if (col.id === 'components') return controlsHtml('components') + '<div class="ixcb-lane">' + componentsBody() + '</div>';   /* v0.7.40 */
    if (col.id === 'assets')     return controlsHtml('assets')     + '<div class="ixcb-lane">' + assetsBody() + '</div>';
    return issuesBody();
  }

  function colCount(col) {
    if (col.id === 'components') return S.data ? String(componentCount()) : '';
    if (col.id === 'assets')     return S.data ? String(assets().length) : '';
    /* v0.6.7 — the lane draws print issues now, so the count must
       count print issues. Showing 24 above 12 tiles would read as a
       rendering failure. */
    if (!S.plans.length) return '0';
    var gn = groupPlans(S.plans).length;
    return gn === S.plans.length
      ? String(gn)
      : (gn + ' \u00b7 ' + S.plans.length + ' ed');
  }

  function tenantLabel() {
    var c = cfg() || {};
    var name = c.titleName || c.title || '';
    var slug = c.titleSlug || '';
    if (!name && slug) name = slug.replace(/-/g, ' ');
    return name ? name.toUpperCase() : '';
  }

  /* ═══════════════════════════════════════════
     OVERVIEW — the print manifest
     ═══════════════════════════════════════════ */

  /* DOM contract. Hidden Collection List `slate-source`, filtered
     title-admin = Current TITLES-ADMIN, one .slate-item per row.
     Read literally — never inferred, never constructed. Bound in the
     Designer 2026-08-26.

       data-slate-id      self-slate-item-id      may be ABSENT
       data-name          Name
       data-page          page
       data-section       section
       data-byline        byline
       data-image-count   image-count
       data-source        source
       data-disposition   disposition (NAME, not the hash — Webflow
                          would not expose the hash for binding, so
                          the write scenario will resolve it through
                          TA_CONFIG.optionIds the way mediaStatus
                          already does)
       data-hold-note     hold-note
       data-article-id / -re-id / -event-id / -ad-id
                          the built asset's own item id, ABSENT until
                          System 2 makes the thing

     PubPlan is a multi-reference and cannot be a flat attribute, so
     it arrives as a nested list of .slate-plan inside the row:
       data-plan-id, data-plan-label                                */
  /* v0.6.34 — which print issue the operator is in, published by
     ta-print-issues. Null means no index is present, or none picked,
     and the board reads everything exactly as before. */
  function pickedIssue() {
    var v = window.IX_PRINT_ISSUE;
    return (typeof v === 'string' && v) ? v : null;
  }

  /* v0.7.14 - an option name as a key, the Worker's keyOf(). */
  function typeKey(v) {
    return String(v || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function harvestSlate() {
    var items = document.querySelectorAll('.slate-item');
    var want = pickedIssue();
    var out = [];
    Array.prototype.forEach.call(items, function (el) {
      var name = (el.getAttribute('data-name') || '').trim();
      if (!name) return;                       /* an unbound row is not a row */

      /* One issue at a time. A manifest carrying two issues' rows is
         not a manifest — the page count and the accountability read
         both stop meaning anything. */
      if (want && (el.getAttribute('data-source') || '').trim() !== want) return;

      var plans = [];
      var seenPlan = {};
      Array.prototype.forEach.call(el.querySelectorAll('.slate-plan'), function (p) {
        var lbl = (p.getAttribute('data-plan-label') || '').trim();
        var pid = (p.getAttribute('data-plan-id') || '').trim();

        /* v0.6.37 - the attributes are not bound. Read the child text
           blocks the Designer does deliver. .slate-plan is on the
           collection item AND on the label text block inside it, so
           this runs twice per plan; the inner copy has no
           .slate-plan-id child, falls through with nothing, and is
           dropped below. */
        if (!pid) {
          var idEl = p.querySelector('.slate-plan-id');
          if (idEl) pid = (idEl.textContent || '').trim();
        }
        if (!lbl) {
          /* Never the outer element own text - that is label and id
             run together. Only the inner .slate-plan text block. */
          var lblEl = p.querySelector('.slate-plan');
          if (lblEl) lbl = (lblEl.textContent || '').trim();
          if (!lbl && pid) {
            var own = (p.textContent || '').trim();
            if (own.length > pid.length && own.indexOf(pid) !== -1) {
              lbl = own.split(pid).join('').trim();
            }
          }
        }

        if (!lbl && !pid) return;
        var key = pid || ('lbl:' + lbl);
        if (seenPlan[key]) return;
        seenPlan[key] = 1;
        plans.push({ id: pid, label: lbl || pid });
      });

      /* Any one of the four asset refs means the thing exists. Which
         type it became is System 2's business, not the manifest's. */
      var built = '', builtId = '';
      var kinds = [['article', 'data-article-id'], ['re', 'data-re-id'],
                   ['event', 'data-event-id'], ['ad', 'data-ad-id']];
      for (var i = 0; i < kinds.length; i++) {
        var kv = (el.getAttribute(kinds[i][1]) || '').trim();
        /* v0.6.44 - the id was read and thrown away. placementOf() needs
           it to answer where the asset actually landed. */
        if (kv) { built = kinds[i][0]; builtId = kv; break; }
      }

      var pageRaw = (el.getAttribute('data-page') || '').trim();
      /* Per-ISSUE fields, repeated on every row. Harvested per row so
         firstOf() can scan them; see v0.6.35. */
      var issueName  = (el.getAttribute('data-issue-name')  || '').trim();
      var issuePages = (el.getAttribute('data-issue-pages') || '').trim();
      /* v0.6.51 - the printed title, when bound; Name otherwise. */
      var printTitle = (el.getAttribute('data-print-title') || '').trim();
      /* v0.6.54 - paid: the rule's input and the hand override */
      var custAttr   = (el.getAttribute('data-suggested-customer') || '').trim();
      var paidOvr    = (el.getAttribute('data-paid-override') || '').trim().toLowerCase();
      var paidNote   = (el.getAttribute('data-paid-note') || '').trim();
      var adSize     = (el.getAttribute('data-ad-size') || '').trim();   /* v0.7.0 */
      var pdfPageRaw = (el.getAttribute('data-pdf-page') || '').trim();
      out.push({
        /* Slug fallback: CSV-imported rows have no self-id, because
           Webflow cannot know an item's own id at import. */
        id:      (el.getAttribute('data-slate-id') || '').trim() || ('slug:' + name),
        hasId:   !!(el.getAttribute('data-slate-id') || '').trim(),
        name:    printTitle || name,
        fullName: name,
        page:    pageRaw === '' ? null : parseInt(pageRaw, 10),
        section: (el.getAttribute('data-section') || '').trim(),
        /* v0.6.25 — the intake assessment. Absent binding reads empty
           and renders as Other rather than inventing a class. */
        /* v0.7.14 - read as a key: "Events page" and "events-page" agree. */
        type:    typeKey(el.getAttribute('data-type')),
        byline:  (el.getAttribute('data-byline') || '').trim(),
        images:  parseInt(el.getAttribute('data-image-count') || '0', 10) || 0,
        source:  (el.getAttribute('data-source') || '').trim(),
        disp:    (el.getAttribute('data-disposition') || '').trim().toLowerCase(),
        hold:    (el.getAttribute('data-hold-note') || '').trim(),
        built:   built,
        builtId: builtId,
        plans:   plans,
        label:   (el.getAttribute('data-cadence-label') || '').trim(),
        cover:   (el.getAttribute('data-cover-url') || '').trim(),
        /* v0.6.51 - v0.6.49 promised this read and never made it. */
        pdfUrl:  (el.getAttribute('data-print-pdf-url') || '').trim(),
        customer: custAttr, paidOverride: paidOvr, paidNote: paidNote, adSize: adSize,
        pdfPage: pdfPageRaw === '' ? null : parseInt(pdfPageRaw, 10),
        issueName:  issueName,
        issuePages: parseInt(issuePages, 10) || 0,
        file:    null              /* set below — see matchedFile() */
      });
      out[out.length - 1].file = matchedFile(out[out.length - 1]);
    });

    /* v0.6.51 - the ledger outranks the page. */
    out = overlayLedger(out, want);

    /* Print order. A manifest the operator checks against the
       magazine in their hand must run in the magazine's order. */
    out.sort(function (a, b) {
      if (a.page == null && b.page == null) return 0;
      if (a.page == null) return 1;
      if (b.page == null) return -1;
      return a.page - b.page;
    });
    return out;
  }

  /* ═══════════════════════════════════════════
     v0.6.51 - THE LEDGER (ix-refresh-helper v1.1.0)
     A confirmed write outranks any read that has not caught up with
     it. Keys are CMS slugs; Option fields are labels; plans are
     sorted ids; { _deleted: true } marks a delete.
     ═══════════════════════════════════════════ */
  function ledger() {
    var X = window.IxRefresh;
    return (X && X.confirm && X.settle && X.pendingAll) ? X : null;
  }

  function planIdsOf(r) {
    var ids = [];
    for (var i = 0; i < (r.plans || []).length; i++) if (r.plans[i].id) ids.push(r.plans[i].id);
    return ids.sort();
  }

  /* v0.7.38 - the plans the row's chips show before any edit: the stored
     list plus every plan whose newsletter holds the article (rowPlans with
     no edit). A Save's lock check and tile work compare with this. */
  function shownPlanIds(r) {
    var ids = planIdsOf(r), placed = placedPlanSet(r);
    for (var pid in placed) if (placed.hasOwnProperty(pid) && ids.indexOf(pid) < 0) ids.push(pid);
    return ids.sort();
  }

  function plansFromIds(ids) {
    var out = [];
    for (var j = 0; j < (ids || []).length; j++) {
      var rec = planRec(ids[j]);
      out.push({ id: ids[j], label: rec ? planLabel(rec) : ids[j] });
    }
    return out;
  }

  /* What the page says about the three fields a save can change. */
  function readOf(r) {
    return {
      'disposition': r.disp || 'undecided',
      'publication-plans': planIdsOf(r),
      'type': r.type || '',
      'print-pdf-url': r.pdfUrl || '',   /* v0.7.1 */
      'asset-article': r.built === 'article' ? r.builtId : '',   /* v0.7.16 */
      'name': r.fullName || '', 'image-count': r.images || 0   /* v0.7.57 */
    };
  }

  function applyPending(r, p) {
    if (!p) return r;
    if (p['disposition'] != null) r.disp = String(p['disposition']).toLowerCase();
    if (p['publication-plans']) r.plans = plansFromIds(p['publication-plans']);
    if (p['type']) r.type = typeKey(p['type']);
    if (p['name']) r.fullName = String(p['name']);   /* v0.7.57 */
    if (p['image-count'] != null) r.images = Number(p['image-count']) || 0;
    if (p['print-pdf-url']) r.pdfUrl = String(p['print-pdf-url']);   /* v0.7.1 */
    /* v0.7.16 - a link Create from print confirmed (103B read it back). */
    if (p['asset-article']) { r.built = 'article'; r.builtId = String(p['asset-article']); }
    return r;
  }

  /* A row the page does not have yet, built from what was confirmed. */
  function rowFromLedger(id, f) {
    var pg = f['page'], pp = f['pdf-page'];
    var r = {
      id: id, hasId: true,
      name: String(f['print-title'] || f['name'] || '').trim(),
      fullName: String(f['name'] || '').trim(),
      page: pg === '' || pg == null ? null : parseInt(pg, 10),
      section: String(f['section'] || ''),
      type: typeKey(f['type']),
      byline: String(f['byline'] || ''),
      images: parseInt(f['image-count'] || 0, 10) || 0,
      source: String(f['source'] || ''),
      disp: String(f['disposition'] || 'undecided').toLowerCase(),
      hold: String(f['hold-note'] || ''),
      built: '', builtId: '',
      plans: plansFromIds(f['publication-plans'] || []),
      label: '',
      cover: String(f['cover-url'] || ''),
      pdfUrl: String(f['print-pdf-url'] || ''),
      customer: String(f['suggested-customer'] || ''),
      paidOverride: String(f['paid-override'] || '').toLowerCase(),
      paidNote: String(f['paid-note'] || ''),
      adSize: String(f['ad-size'] || ''),
      pdfPage: pp === '' || pp == null ? null : parseInt(pp, 10),
      issueName: String(f['print-issue-name'] || ''),
      issuePages: parseInt(f['print-issue-pages'] || 0, 10) || 0,
      file: null
    };
    r.file = matchedFile(r);
    return r;
  }

  function overlayLedger(rows, want) {
    var X = ledger(); if (!X) return rows;
    var mine = tenantId();
    var seen = {}, out = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      seen[r.id] = 1;
      if (!r.hasId) { out.push(r); continue; }
      var p = X.pending('slate', r.id);
      if (p && p._deleted) continue;          /* deleted; the page has not caught up */
      if (p) {
        /* Settle against the page: keys it agrees with are dropped. A
           created row's other fields are caught up by definition once
           the page has the row, so they are read as agreeing. */
        var read = {};
        for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) read[k] = p[k];
        var mineRead = readOf(r);
        for (var k2 in mineRead) if (Object.prototype.hasOwnProperty.call(mineRead, k2)) read[k2] = mineRead[k2];
        applyPending(r, X.settle('slate', r.id, read));
      }
      out.push(r);
    }
    /* Rows confirmed on this page that the page does not list yet. */
    X.pendingAll('slate').forEach(function (e) {
      var f = e.fields || {};
      if (seen[e.id] || f._deleted) return;
      if (mine && f['title-admin'] && f['title-admin'] !== mine) return;
      if (want && String(f['source'] || '') !== want) return;
      if (!f['name'] && !f['print-title']) return;   /* a partial record is not a row */
      out.push(rowFromLedger(e.id, f));
    });
    return out;
  }

  /* Record what 103B confirmed, and tell the page. */
  function confirmRows(recs) {
    var X = ledger();
    if (!X || !recs.length) return;
    recs.forEach(function (rc) { X.confirm('slate', rc.id, rc.fields); });
    if (X.emit) {
      S.selfEmit = true;
      try {
        X.emit('slate:written', { taId: tenantId() || '', source: pickedIssue() || '', rows: recs, from: 'board' });
      } finally { S.selfEmit = false; }
    }
  }

  /* Labels verbatim from the mockup. 'No file' reports zero until the
     drop-matching lands; the note above the table says so rather than
     the chip being quietly renamed to something the data supports. */
  /* 'Short' replaces 'No file'. It reports photos still owed against
     the print count, which is a number that means something, rather
     than a filename match that is not built and always read zero. */
  var SLATE_CHIPS = [
    { v: 'all',        l: 'All' },
    { v: 'short',      l: 'Short' },
    { v: 'unassigned', l: 'Unassigned' },
    { v: 'hidden',     l: 'Hidden' }
  ];

  function slateMatch(r, f) {
    /* UNKNOWN IS NOT ZERO. Until arrival is measured no row can be
       called short, and `null < n` would coerce to `0 < n` and call
       every row short. */
    if (f === 'short') {
      var a = arrivedCount(r);
      return (typeof a === 'number') && a < (r.images || 0);
    }
    /* v0.6.42 - Not-for-NL is not outstanding work; it will never take
       an assignment. Parked still counts: parked is not this issue,
       not never. */
    /* v0.7.0 - ads are never outstanding work */
    /* v0.7.7 - Hide is Park. A hidden row is not outstanding work. */
    if (f === 'unassigned') return !isAdRow(r) && !slateBand(r) && !rowPlans(r).length;
    if (f === 'hidden')     return !isAdRow(r) && slateBand(r) > 0 && slateBand(r) < 3;   /* v0.7.46: Done is not Hidden */
    return true;
  }

  /* ═══════════════════════════════════════════
     MANIFEST ROW STATE  (v0.6.25)
     Pending edits live in S.slateEdits keyed by row id and survive
     re-render. An absent key means clean; the stored value is never
     mutated until Save lands.
     ═══════════════════════════════════════════ */

  var SLATE_TYPES = [
    { v: 'article',     l: 'Article' },
    /* v0.6.51 - the SLATE options 103B v1.3.1 now stores as themselves */
    { v: 'events-page', l: 'Events page' },
    { v: 're-page',     l: 'RE page' },
    { v: 'print-ad',    l: 'Print ad' },
    { v: 'house-ad',    l: 'House ad' }
    /* v0.7.14 - Other is removed everywhere (ruled 7 Oct). HC-P-S7-3. */
  ];

  var SLATE_DISP = [
    { v: 'undecided',          l: 'Undecided' },
    { v: 'intended',           l: 'Intended' },
    { v: 'held',               l: 'Held' },
    { v: 'not-for-newsletter', l: 'Not for NL' },
    { v: 'done',               l: 'Done' }   /* v0.7.46 */
  ];

  /* The only two an operator actually chooses. The other two are
     consequences of assignment and are written by the surface. */
  var SLATE_MANUAL = { 'held': 1, 'not-for-newsletter': 1, 'done': 1 };   /* v0.7.46: Done is an operator choice */

  /* ── GROUPS (v0.7.14) ──
     Built from IX_CONFIG.sections (via the Worker) for the rows that can
     reach a newsletter. Print ads and House ads keep their own groups:
     the Allocator accounts for every item in the printed magazine, and
     those two never enter a newsletter as they are (HC-P-S7-1).
     "Needs a type" leads, because it is work waiting on you. */
  var AD_GROUPS = [
    { k: 'print-ad', l: 'Print ads', s: 'in page order \u00b7 not decisions' },
    { k: 'house-ad', l: 'House ads', s: 'the publisher\u2019s own' }
  ];
  function groupDefs() {
    var out = [{ k: 'needs-type', l: 'Needs a type', s: 'pick a type to allocate', need: true }];
    if (WK.sections) {
      for (var i = 0; i < WK.sections.length; i++) {
        var sx = WK.sections[i];
        if (!sx || !sx.key) continue;
        out.push({ k: 'sec:' + sx.key, l: sx.label || sx.key, s: 'in page order' });
      }
      out.push({ k: 'no-section', l: 'No newsletter section', s: 'no section lists this type' });
    } else {
      out.push({ k: 'nl', l: 'Newsletter items', s: WK.state === 'error' ? 'sections not read' : 'checking sections\u2026' });
    }
    return out.concat(AD_GROUPS);
  }

  /* v0.7.7 - the SAVED type: a pending type change shows on the row
     but the row keeps its place until Save. */
  function slateGroupOf(r) {
    var t = savedType(r);   /* v0.7.8 */
    if (t === 'print-ad' || t === 'house-ad') return t;
    if (!t || t === 'other') return 'needs-type';
    if (!WK.sections) return 'nl';
    var sx = sectionOfType(t);
    return sx ? 'sec:' + sx.key : 'no-section';
  }

  /* v0.7.0 - ads are a record and a signal, never a decision */
  function isAdRow(r) { var t = rowType(r); return t === 'print-ad' || t === 'house-ad'; }

  var AD_SIZE_L = { full: 'Full page', half: 'Half page', third: 'Third', quarter: 'Quarter',
                    eighth: 'Eighth', strip: 'Strip' };

  /* v0.7.0 - this title's customers, from the same hidden CMS list the
     Intake Review suggests from. Read once per render pass. */
  function normCust(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  var _cust = null;
  function customerSet() {
    if (_cust) return _cust;
    _cust = {};
    var els = document.querySelectorAll('.customers-wrapper[data-item="true"]');
    Array.prototype.forEach.call(els, function (el) {
      var n = normCust((el.dataset && el.dataset.name) || el.getAttribute('data-name'));
      if (n) _cust[n] = 1;
    });
    return _cust;
  }
  function isCustomer(r) {
    var set = customerSet();
    return !!(set[normCust(r.customer)] || set[normCust(r.name)]);
  }

  function adCellHtml(r) {
    var t = rowType(r);
    if (t === 'house-ad') {
      return '<span class="ixcb-ad-note">House ad \u00b7 the publisher\u2019s own promotion</span>';
    }
    var yes = isCustomer(r);
    var chip = yes
      ? '<span class="ixcb-ad-cust" style="display:inline-block;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:700;' +
          'background:var(--ix-teal-soft, rgba(26,58,58,.10)) !important;color:var(--ix-teal, #1A3A3A) !important">Customer</span>'
      : '<span class="ixcb-ad-cust" title="Buys print, not the newsletter: a sales prospect" ' +
          'style="display:inline-block;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:700;' +
          'background:var(--ix-salmon-soft, rgba(236,114,89,.14)) !important;color:var(--ix-salmon-ink, #C0432B) !important">Not a customer</span>';
    return chip + '<span class="ixcb-ad-note" style="margin-left:10px;color:var(--ix-text-light, #6B7280) !important;font-size:12px">' +
           'Newsletter: fulfils an OBLIGATION</span>';
  }
  function slateGroupIx(r) {
    var g = slateGroupOf(r), defs = groupDefs();
    for (var i = 0; i < defs.length; i++) if (defs[i].k === g) return i;
    return defs.length - 1;
  }

  /* Live rows keep magazine order. Parked sinks below them, deleted
     below that — the surface clears itself as decisions are made. */
  /* v0.7.7 - the SAVED disposition, for the same reason. */
  function slateBand(r) {
    var d = r.disp || 'undecided';
    if (d === 'done')               return 3;   /* v0.7.46: the Done band, last */
    if (d === 'not-for-newsletter') return 2;
    if (d === 'held')               return 1;
    return 0;
  }

  /* v0.6.40 - the row's lane from its SAVED assignment. Unassigned
     returns a sentinel above any real lane so it sorts last. A row on
     several plans takes its lowest lane, matching the badge. */
  var NO_LANE = 9e6;
  function slateLaneOf(r, lanes) {
    var ps = r.plans || [], best = NO_LANE;
    for (var i = 0; i < ps.length; i++) {
      var l = ps[i] && ps[i].id ? lanes[ps[i].id] : null;
      if (l != null && l < best) best = l;
    }
    return best;
  }

  function slateOrdered() {
    /* Computed once. Inside the comparator it would rebuild on every
       comparison. */
    var lanes = slateLanes();
    var ix = S.slate.map(function (r, i) { return { r: r, i: i }; });
    ix.sort(function (a, b) {
      var d = slateBand(a.r) - slateBand(b.r);
      if (d) return d;
      /* Group and issue only order the LIVE band. Parked and deleted
         rows are already out of play; ordering them again is noise. */
      if (slateBand(a.r) === 0) {
        /* v0.6.40 - issue first. Allocation is what the operator is
           reading down this column, and page order inside an issue is
           only useful once the issue blocks hold together. */
        /* v0.7.27 - no plan-first sort: each group shows once. */
        var g = slateGroupIx(a.r) - slateGroupIx(b.r);
        if (g) return g;
      }
      var pa = (a.r.page == null) ? 9999 : a.r.page;
      var pb = (b.r.page == null) ? 9999 : b.r.page;
      if (pa !== pb) return pa - pb;
      return a.i - b.i;            /* stable: original manifest order */
    });
    return ix;
  }

  /* PAID rides on the LAST WORD, wrapped with it, so it can never
     orphan onto its own line when a title truncates. */
  /* v0.6.54 - the rule (Article + Customer) or the hand override.
     Same logic as the Intake Review's paidOf(). */
  function paidOf(r) {
    var o = r.paidOverride || '';
    if (o === 'paid')     return { paid: true,  hand: true };
    if (o === 'not-paid') return { paid: false, hand: true };
    return { paid: rowType(r) === 'article' && !!r.customer, hand: false };
  }

  function slateTitleHtml(r) {
    var t = esc(r.name);
    var p = paidOf(r);
    var tag = '';
    if (S.splitSet && S.splitSet[r.id]) t += ' <span class="ixcb-one" title="' + esc(S.splitSet[r.id]) + '">One story?</span>';   /* v0.7.57 */
    if (p.paid) {
      var tip = p.hand ? 'Paid, set by hand: ' + (r.paidNote || 'no reason given')
                       : 'Paid: ' + (r.customer || 'paid placement');
      tag = '<span class="ixcb-paid" title="' + esc(tip) + '">PAID</span>';
    } else if (p.hand) {
      tag = '<span class="ixcb-paid" title="' + esc('Not paid, set by hand: ' + (r.paidNote || 'no reason given')) + '"' +
            ' style="background:transparent !important;color:var(--ix-text-light, #6B7280) !important;' +
            'border:1px solid var(--ix-text-light, #6B7280) !important">NOT PAID</span>';
    }
    if (!tag) return t;
    if (S.splitSet && S.splitSet[r.id]) return t + ' ' + tag;   /* v0.7.57 */
    var i = t.lastIndexOf(' ');
    var head = i > -1 ? t.slice(0, i + 1) : '';
    var tail = i > -1 ? t.slice(i + 1) : t;
    return head + '<span class="ixcb-nowrap">' + tail + tag + '</span>';
  }

  /* v0.7.14 - null when the value is not in the set (a row stored as
     Other, or with no type). It used to fall back to the last label,
     which would have read House ad once Other left the list. */
  function optLabel(set, v) {
    for (var i = 0; i < set.length; i++) if (set[i].v === v) return set[i].l;
    return null;
  }

  function edit(id) { return S.slateEdits[id] || null; }

  function editOn(id) {
    if (!S.slateEdits[id]) S.slateEdits[id] = {};
    return S.slateEdits[id];
  }

  /* Drop the key entirely when an edit is reverted to its stored value,
     so "is this row dirty" stays a plain key test. */
  function editClean(id) {
    var e = S.slateEdits[id];
    if (e && !Object.keys(e).length) delete S.slateEdits[id];
  }

  function rowPlans(r) {
    var e = edit(r.id);
    if (e && e.plans) return e.plans;
    var out = [];
    for (var i = 0; i < r.plans.length; i++) if (r.plans[i].id) out.push(r.plans[i].id);
    /* v0.7.11 - a newsletter the article sits in IS an assignment. */
    var placed = placedPlanSet(r);
    for (var pid in placed) if (placed.hasOwnProperty(pid) && out.indexOf(pid) < 0) out.push(pid);
    return out;
  }

  /* v0.7.12 - is this plan in the row's SAVED assignment? */
  function savedHas(r, pid) {
    for (var i = 0; i < r.plans.length; i++) if (r.plans[i].id === pid) return true;
    return false;
  }

  /* v0.7.9 - the SAVED type, exactly as stored. No derivation. */
  /* v0.7.14 - '' when nothing (or the retired Other) is stored. */
  function savedType(r) {
    return r.type || '';
  }

  function rowType(r) {
    var e = edit(r.id);
    if (e && e.type) return e.type;
    return savedType(r);
  }

  /* Stored disposition before derivation. */
  function rowDispRaw(r) {
    var e = edit(r.id);
    if (e && e.disp) return e.disp;
    return r.disp || 'undecided';
  }

  /* THE DERIVATION. Held and Not-for-NL stop it; everything else
     follows assignment. */
  function rowDisp(r) {
    var base = rowDispRaw(r);
    if (SLATE_MANUAL[base]) return base;
    return rowPlans(r).length ? 'intended' : 'undecided';
  }

  function rowDispAuto(r) { return !SLATE_MANUAL[rowDispRaw(r)]; }

  function rowDirty(r) { return !!edit(r.id); }

  function slateDirtyCount() {
    var n = 0;
    for (var i = 0; i < S.slate.length; i++) if (rowDirty(S.slate[i])) n++;
    return n;
  }

  /* ARRIVAL IS NOT BUILT. Same discipline as matchedFile below: it
     returns null rather than a zero that would read as a real count of
     nothing having arrived. The cell renders an em-dash. */
  function arrivedCount(/* r */) { return null; }

  /* In Progress plans on this title, newest publication date first.
     NOT filtered by cadence-label — that gate is exactly what v0.6.25
     removes. */
  /* v0.7.14 - open = the Worker's answer (IX_CONFIG.openPlanStatuses).
     Empty until the Worker answers. */
  function inProgressPlans() {
    var out = [];
    for (var i = 0; i < S.plans.length; i++) {
      var p = S.plans[i];
      if (planOpen(p) !== true) continue;
      out.push(p);
    }
    /* planNo descending gives newest-first without parsing the date
       string, which is a display value and not a sortable one. */
    out.sort(function (a, b) {
      var d = planNo(b) - planNo(a);
      if (d) return d;
      return planLabel(a) < planLabel(b) ? 1 : -1;
    });
    return out;
  }

  function planRec(id) {
    for (var i = 0; i < S.plans.length; i++) if (S.plans[i].id === id) return S.plans[i];
    return null;
  }

  /* MATCHING IS NOT BUILT. This returns null for every row, on
     purpose and visibly, rather than guessing at a filename overlap
     that would be wrong in ways nobody could see. When Overview can
     read the drop, this is the one function that changes. */
  function matchedFile(/* row */) { return null; }

  function slateCount(f) {
    var n = 0;
    for (var i = 0; i < S.slate.length; i++) if (slateMatch(S.slate[i], f)) n++;
    return n;
  }

  /* The next step, in the operator's words rather than a field name.
     Disposition first because it is the decision; build state second
     because it is the consequence. */
  function nextStep(r) {
    if (r.disp === 'done')               return { t: 'Done with this', tone: 'mute' };   /* v0.7.46 */
    if (r.disp === 'not-for-newsletter') return { t: 'Not running', tone: 'mute' };
    if (r.disp === 'held')               return { t: r.hold ? 'Held \u2014 ' + r.hold : 'Held', tone: 'warn' };
    if (!r.plans.length)                 return { t: 'Assign an issue', tone: 'now' };
    if (!r.built)                        return { t: 'Build it', tone: 'now' };
    return { t: 'Done', tone: 'ok' };
  }

  /* The per-issue assignment columns. In the mockup these are one
     checkbox per open issue per row — the pre-planning gesture, and
     the reason Overview exists before System 2 does. They render
     disabled here and stay that way until the write scenario lands.

     When no issues exist the columns are absent rather than empty:
     the mockup hides them with .hidecol for exactly this state, and
     the note above the table explains it. */
  /* Plans belonging to THIS cadence board. Membership is
     PUBLICATION PLAN . cadence-label matched against the board's own
     title — one field, one string, no inference.

     Case- and whitespace-insensitive, because the label is typed by
     hand in two places and "September 2026" must not miss
     "september 2026 ". Nothing looser: a fuzzy match would be a
     guess, and guessing is what this field exists to stop. */
  function cadenceKey(v) { return String(v || '').trim().toLowerCase(); }

  function boardPlans() {
    var key = cadenceKey(cadenceLabel());
    if (!key) return [];              /* an untitled board owns nothing */
    var out = [];
    for (var i = 0; i < S.plans.length; i++) {
      if (cadenceKey(S.plans[i].cadence) === key) out.push(S.plans[i]);
    }
    return out;
  }

  /* Editions and the assignment columns render these, sorted by issue
     number then edition letter: 119A, 119B, 120A. */
  function openIssues() {
    var mine = boardPlans(), seen = {}, out = [];
    for (var i = 0; i < mine.length; i++) {
      var p = mine[i], lbl = planLabel(p);
      if (!lbl || lbl === '\u2014' || seen[lbl]) continue;
      seen[lbl] = 1;
      out.push({ key: p.id, label: lbl, no: planNo(p), letter: planLetter(p) });
    }
    out.sort(function (a, b) {
      if (a.no !== b.no) return a.no - b.no;
      return a.letter < b.letter ? -1 : 1;
    });
    return out.slice(0, 4);   /* four columns is all the width allows */
  }

  /* ── The row ──
     One line, always. Widths are proportional so the whole width is
     allocated rather than dumped into Title, and every cell clips with
     an ellipsis and carries its full value in a title attribute. */
  /* PARKED in v0.6.31 for kind='disp' — Park and Delete are two
     checkboxes now. Kept whole: it is the generic tag-picker and the
     Block column (FA/TS) will use it unchanged. */
  function slateCell(r, kind, set, cur, head, note) {
    var o = '', pend = false, e = edit(r.id);
    if (e && ((kind === 'typ' && e.type) || (kind === 'disp' && e.disp))) pend = true;
    for (var j = 0; j < set.length; j++) {
      o += '<label class="ixcb-opt"><input type="radio" name="sl-' + kind + '-' + esc(r.id) + '" ' +
             'data-ixcb-radio="' + esc(r.id) + '" data-rk="' + kind + '" data-rv="' + esc(set[j].v) + '"' +
             (set[j].v === cur ? ' checked' : '') + '>' +
           '<span class="ixcb-opt-n">' + esc(set[j].l) + '</span></label>';
    }
    var cls = (kind === 'typ')
      ? 'ixcb-typ--' + (cur || 'none') + (optLabel(set, cur) ? '' : ' ixcb-typ--need')
      : 'ixcb-disp--' + (cur === 'intended' ? 'intended'
                       : cur === 'held' ? 'held'
                       : cur === 'not-for-newsletter' ? 'out' : 'undecided') +
        (rowDispAuto(r) ? ' ixcb-disp--auto' : '');
    return '<button type="button" class="ixcb-tag ' + cls + (pend ? ' ix-picker-input--changed' : '') +
             '" data-ixcb="slate-pop" data-id="' + esc(r.id) + '" data-kind="' + kind + '">' +
             '<span class="ixcb-tag-l">' + esc(optLabel(set, cur) || (kind === 'typ' ? 'Pick a type' : cur)) + '</span>' +
             '<span class="ixcb-pick-c">\u25BE</span></button>' +
           '<div class="ixcb-pop ixcb-pop--narrow" data-pop="' + esc(r.id) + '" data-pk="' + kind + '">' +
             '<div class="ixcb-pop-h">' + esc(head) + '</div>' + o +
             (note ? '<div class="ixcb-pop-note">' + esc(note) + '</div>' : '') +
             '<div class="ixcb-pop-f">' +
               '<button type="button" class="ix-revert" data-ixcb="slate-revert" ' +
                 'data-id="' + esc(r.id) + '" data-kind="' + kind + '">Cancel</button>' +
               '<span class="ixcb-pop-sp"></span>' +
               '<button type="button" class="ix-btn ix-btn--primary ix-btn--teal ixcb-btn-xs" data-ixcb="slate-close">Done</button>' +
             '</div></div>';
  }

  /* PARKED in v0.6.31 — the Estimated Type column was retired, so
     nothing calls this. Retained because rowType() still drives the
     grouping and the PAID tag, and a tooltip or a detail view may want
     the cell back. Do not delete to tidy up (the v0.6.23 lesson).

     Read-only. The estimate is reported, not offered. A row with no
     stored type is tagged 'other' so the cell is legible, and says so
     on hover rather than passing the fallback off as a reading. */
  /* v0.7.7 - the editable Type cell. slateCell does the list; this adds
     the flat look and the small Cancel link while a change is pending. */
  /* v0.7.14 - a row in a locked plan (or, until the Worker answers, in
     any plan) keeps its type: the plan's contents must not change. */
  /* v0.7.24 - the one tile-lock test. '' no tile on that plan; 'mine' a
     tile this row placed (NLB.byAlloc: the untick is live, Save takes
     print item and article back); 'picker' a tile holding the article
     without this row's print item (matched on the Picker; locked, RT-3). */
  /* v0.7.25 - RT-3 as written: a tile that holds the row's article locks
     the tick, whoever placed the article. 'article' or ''. */
  var RT3_WHY = 'Its article is in a tile on this PubPlan. Take the article out of the tile on the Picker first, then untick it here.';
  function tileClaim(r, planId) {
    if (tilePlanSet(r)[planId]) return 'article';
    var held = (NLB.byAlloc[r.id] || []).some(function (b) { return b.pubplanId === planId && b.hasArticle; });
    return held ? 'article' : '';
  }
  function typeFrozen(r) {
    if (isAdRow(r) && !rowPlans(r).length) return null;
    if (!savedType(r)) return null;   /* v0.7.26 - a first type changes no plan */
    var ps = rowPlans(r);
    for (var i = 0; i < ps.length; i++) {
      var lk = planLocked(ps[i]);
      if (lk === true) return 'In a locked plan. Its type cannot change.';
      if (lk === null) return wkStatusText() || 'Checking which plans are locked\u2026';
    }
    return null;
  }

  function slateTypeEdit(r) {
    var e = edit(r.id), pend = !!(e && e.type);
    var why = !pend && typeFrozen(r);
    if (why) {
      var tv = rowType(r), lbl = optLabel(SLATE_TYPES, tv);
      return '<div class="ixcb-typbox"><span class="ixcb-tag ixcb-typflat ixcb-tag--ro ixcb-typ--' + esc(tv || 'none') +
             (lbl ? '' : ' ixcb-typ--need') + '" title="' + esc(why) + '"><span class="ixcb-tag-l">' +
             esc(lbl || 'Pick a type') + '</span></span></div>';
    }
    return '<div class="ixcb-typbox">' +
      slateCell(r, 'typ', SLATE_TYPES, rowType(r), 'Type').replace('class="ixcb-tag ', 'class="ixcb-tag ixcb-typflat ') +
      (pend ? '<button type="button" class="ix-revert ixcb-cx" data-ixcb="slate-revert" data-id="' + esc(r.id) +
              '" data-kind="typ">Cancel</button>' : '') +
      '</div>';
  }

  function slateTypeCell(r, tv) {
    var known = !!(r.type || (edit(r.id) && edit(r.id).type));
    return '<span class="ixcb-tag ixcb-tag--ro ixcb-typ--' + tv +
             (known ? '' : ' ixcb-typ--unset') + '" title="' +
             esc(known ? 'Estimated at intake from the print page.'
                       : 'No type was recorded for this row \u2014 showing the default.') +
             '"><span class="ixcb-tag-l">' + esc(optLabel(SLATE_TYPES, tv) || 'Pick a type') + '</span></span>';
  }

  /* v0.6.38 - plan id -> lane index, for the horizontal offset on
     assigned badges. Scoped to plans present in this manifest and
     sorted by issue number ascending, so lane position is stable
     across sorts, filters and reloads. Pending edits count, so a
     selection lands in its lane before Save. */
  /* v0.7.52 — a lane is an ISSUE, not a plan (Jeff, 11 Dec: "the whole point was to create colour differentials
     between the first issue and the second issue in a month"). Every edition of one issue (125A, 125B) takes that
     issue's colour; the next issue (126A, 126B) the next colour. The issue number comes from the plan's issueNo, or
     from its name (WLN-126B -> 126) when issueNo is missing, which it was for some editions: they fell to the front of
     the order and took the wrong colour. */
  /* v0.7.53 — the NAME first (WLN-126B -> 126), the stored issue number only when the name has none. v0.7.52 trusted
     the stored number first, and 126B still took 125's colour: its stored issue number is not 126. */
  function issueNoOf(pid) {
    var p = planRec(pid);
    var m = /(\d+)\s*[A-Za-z]?\s*$/.exec(String((p && p.name) || planNameOf(pid) || ''));
    if (m) return parseInt(m[1], 10);
    return planNo(p);
  }
  function slateLanes() {
    var seen = {}, pids = [], nums = [];
    for (var i = 0; i < S.slate.length; i++) {
      /* SAVED plans, not rowPlans(). A pending tick must not renumber
         lanes mid-edit. Placed plans count too (stray chips). */
      var ps = S.slate[i].plans || [];
      for (var j = 0; j < ps.length; j++) {
        var pid = ps[j] && ps[j].id;
        if (pid && !seen[pid]) { seen[pid] = 1; pids.push(pid); }
      }
    }
    pids.forEach(function (pid) { var n = issueNoOf(pid); if (nums.indexOf(n) < 0) nums.push(n); });
    nums.sort(function (a, b) { return a - b; });
    var map = {};
    pids.forEach(function (pid) { map[pid] = nums.indexOf(issueNoOf(pid)); });
    Object.defineProperty(map, '__nums', { value: nums, enumerable: false });   /* v0.7.54 */
    return map;
  }
  /* v0.7.54 — a chip's colour for ANY plan, not only plans some row has saved. 126B's chips are not in any row's saved
     plans (the edition carries them), so lanes[126B] was missing and the chip fell back to lane 0, the first issue's
     colour. A plan missing from the map takes the colour of its issue; a new issue takes the next colour. */
  function laneFor(lanes, pid) {
    if (lanes[pid] != null) return lanes[pid];
    var nums = lanes.__nums || [], n = issueNoOf(pid), i = nums.indexOf(n);
    if (i < 0) { nums.push(n); nums.sort(function (a, b) { return a - b; }); i = nums.indexOf(n); }
    return i;
  }

  /* v0.7.7 - plan ids this row's asset actually sits in (blocks and
     legacy slots), as a set. Empty until NL-BLOCKS answers. */
  function placedPlanSet(r) {
    var out = {};
    if (!r.builtId) return out;
    var leg = legacyPlansFor(r.builtId);
    for (var i = 0; i < leg.length; i++) out[leg[i]] = 1;
    var rows = placementsFor(r.builtId);
    for (var n = 0; n < rows.length; n++) if (rows[n].pubplanId) out[rows[n].pubplanId] = 1;
    return out;
  }

  /* v0.7.13 - plan ids where the asset sits in a TILE: a legacy slot,
     or an NL-BLOCKS row below UNPLACED_BASE. A loose row (at or above
     it) is the PubPlan's rail, not a tile. Only these lock the tick. */
  function tilePlanSet(r) {
    var out = {};
    if (!r.builtId) return out;
    var leg = legacyPlansFor(r.builtId);
    for (var i = 0; i < leg.length; i++) out[leg[i]] = 1;
    var rows = placementsFor(r.builtId);
    for (var n = 0; n < rows.length; n++) {
      if (rows[n].pubplanId && rows[n].position < UNPLACED_BASE) out[rows[n].pubplanId] = 1;
    }
    return out;
  }

  /* v0.7.13 - the loose (rail) NL-BLOCKS rows this asset has on one plan. */
  function looseBlocksFor(r, pid) {
    var out = [];
    if (!r.builtId) return out;
    var rows = placementsFor(r.builtId);
    for (var n = 0; n < rows.length; n++) {
      if (rows[n].pubplanId === pid && rows[n].position >= UNPLACED_BASE && rows[n].blockId) out.push(rows[n].blockId);
    }
    return out;
  }

  /* v0.7.7 - the asset is in a newsletter this row is not assigned to.
     Actual PP used to say so; now that newsletter's chip is drawn solid
     beside the assigned ones. Not a control: it reports. */
  function strayChips(r, sel, inSet, lanes) {
    var h = '';
    for (var pid in inSet) {
      if (!inSet.hasOwnProperty(pid) || sel.indexOf(pid) > -1) continue;
      var p = planRec(pid);
      /* v0.7.10 - a control: opens the list, where the plan can be recorded. */
      h += '<button type="button" class="ixcb-chip ixcb-chip--in ixcb-chip--stray" data-lane="' +
             laneFor(lanes, pid) + '" data-ixcb="slate-pop" data-id="' + esc(r.id) +
             '" data-kind="iss" title="In this newsletter, but not recorded on this row. Click to record it.">' +
             esc(p ? planLabel(p) : (planNameOf(pid) || 'placed')) + '</button>';
    }
    return h;
  }

  function slateIssueCell(r) {
    var sel = rowPlans(r), e = edit(r.id), pend = !!(e && e.plans), html;
    /* v0.7.14 - a row that cannot take a plan (no type, or a type in no
       section) and has none says why, and offers no list. */
    var block = assignBlock(r);
    if (block && !sel.length && !pend) {
      return '<span class="ixcb-asn-none' + (block.short === 'Needs a type' ? ' ixcb-asn-none--need' : '') +
             '" title="' + esc(block.long) + '">' + esc(block.short) + '</span>';
    }

    /* v0.7.26 - one chip per plan, wrapping; "+ Plan" opens the list;
       a pending change keeps the chips and marks what Save will do. */
    var lanes = slateLanes(), inSet = tilePlanSet(r), chips = '';
    var CHIP_ATTR = ' type="button" data-ixcb="slate-pop" data-id="' + esc(r.id) + '" data-kind="iss"';
    function chipFor(pid, extra, tip) {
      var p = planRec(pid), isIn = !!inSet[pid], isLk = planLocked(pid) === true;
      var t = tip || (isLk ? 'Locked plan \u2014 read-only'
              : isIn ? 'In a tile on this PubPlan' : 'Assigned, in the rail \u2014 can be unticked');
      return '<button class="ixcb-chip' + (isIn ? ' ixcb-chip--in' : '') + (isLk ? ' ixcb-chip--locked' : '') +
             (extra || '') + '" data-lane="' + laneFor(lanes, pid) + '"' + CHIP_ATTR +
             ' title="' + esc(t) + '">' + esc(p ? planLabel(p) : (planNameOf(pid) || pid)) + '</button>';
    }
    var was = [];
    if (pend) {
      for (var w0 = 0; w0 < r.plans.length; w0++) if (r.plans[w0].id) was.push(r.plans[w0].id);
      var pl0 = placedPlanSet(r);
      for (var w1 in pl0) if (pl0.hasOwnProperty(w1) && was.indexOf(w1) < 0) was.push(w1);
    }
    for (var k = 0; k < sel.length; k++) {
      var added = pend && was.indexOf(sel[k]) < 0;
      chips += chipFor(sel[k], added ? ' ixcb-chip--pend' : '', added ? 'Added \u2014 Save writes it' : '');
    }
    for (var k2 = 0; k2 < was.length; k2++) {
      if (sel.indexOf(was[k2]) > -1) continue;
      chips += chipFor(was[k2], ' ixcb-chip--pend ixcb-chip--drop', 'Removed \u2014 Save takes it off');
    }
    chips += '<button class="ixcb-chip ixcb-chip--add"' + CHIP_ATTR + ' title="Choose PubPlans for this row">+ Plan</button>';
    html = '<div class="ixcb-saved ixcb-saved--wrap' + (pend ? ' ixcb-saved--pend' : '') + '">' + chips +
           (pend ? '<button type="button" class="ix-revert ixcb-cx" data-ixcb="slate-revert" data-id="' +
                   esc(r.id) + '" data-kind="iss">Cancel</button>' : '') + '</div>';

    /* v0.7.14 - the open plans, plus every plan the row already has, so
       no tick on the row is ever out of sight. */
    var plans = inProgressPlans().slice(), have = {}, o = '';
    for (var h0 = 0; h0 < plans.length; h0++) have[plans[h0].id] = 1;
    for (var h1 = 0; h1 < sel.length; h1++) {
      if (have[sel[h1]]) continue;
      have[sel[h1]] = 1;
      plans.push(planRec(sel[h1]) || { id: sel[h1], name: planNameOf(sel[h1]) || sel[h1], sub: '' });
    }
    var head = WK.state === 'ok' ? '' : '<div class="ixcb-pop-none">' + esc(wkStatusText()) + '</div>';
    /* v0.7.19 - the ROW's reason it cannot take a plan is said once
       here, not beside every plan (where it read as the plan's state). */
    var rowWhy = (!head && block && block.short) ? '<div class="ixcb-pop-none">' + esc(block.long || block.short) + '</div>' : '';
    if (!plans.length) {
      /* Named, not blank. Three different reasons produce an empty list. */
      o = head || ('<div class="ixcb-pop-none">' +
          (S.plans.length
            ? 'No plan on this title is open. Open one in Pub Plans, or create one.'
            : 'No Publication Plan on this title. Create one from the Pub Plans tab.') +
          '</div>');
    } else {
      o = head + rowWhy;   /* v0.7.19 - the row's own reason, once */
      var tiles = tilePlanSet(r), placedAny = placedPlanSet(r);
      for (var j = 0; j < plans.length; j++) {
        var pl = plans[j], on = sel.indexOf(pl.id) > -1;
        /* v0.7.13 - only a tile locks the row. Saved or loose (the rail) stays live. */
        var claim = tileClaim(r, pl.id), inTile = !!claim;   /* v0.7.24 - one test */
        var claimed = claim === 'article';   /* v0.7.25 */
        var lk = planLocked(pl.id);                 /* v0.7.14 */
        var addNo = !!block && !on;                 /* v0.7.14 - cannot add to this row */
        var dis = claimed || lk !== false || addNo;
        var inRail = !inTile && (savedHas(r, pl.id) || !!placedAny[pl.id]);
        var why = lk === true ? 'Locked plan. Nothing on it can change.'
                : lk === null ? (wkStatusText() || 'Checking which plans are locked\u2026')
                : claimed ? RT3_WHY   /* v0.7.25 */
                : addNo ? block.long : '';
        o += '<label class="ixcb-opt' + (dis ? ' ixcb-opt--claimed' : '') + '"' +
               (why ? ' title="' + esc(why) + '"' : '') + '>' +
               '<input type="checkbox" data-ixcb-opt="' + esc(r.id) + '" ' +
                 'data-pid="' + esc(pl.id) + '"' + ((on || claimed) ? ' checked' : '')   /* v0.7.23 - a pending untick shows unticked */ + (dis ? ' disabled' : '') + '>' +
               '<span class="ixcb-opt-n">' + esc(planLabel(pl)) + '</span>' +
               (lk === true ? '<span class="ixcb-opt-d">\u2022 Locked</span>'
                : inTile ? '<span class="ixcb-opt-d ixcb-opt-in">\u2022 In a tile</span>'
                : lk === null ? '<span class="ixcb-opt-d">\u2022 Lock unknown</span>'
                : (inRail && on) ? '<span class="ixcb-opt-d">\u2022 In the rail</span>'
                : (pl.sub ? '<span class="ixcb-opt-d">\u2022 ' + esc(pl.sub) + '</span>' : '')) +
             '</label>';
      }
    }

    return html +
      '<div class="ixcb-pop" data-pop="' + esc(r.id) + '" data-pk="iss">' +
        '<div class="ixcb-pop-h">Open plans \u00b7 newest first</div>' + o +
        '<div class="ixcb-pop-f">' +
          '<button type="button" class="ix-revert" data-ixcb="slate-revert" ' +
            'data-id="' + esc(r.id) + '" data-kind="iss">Cancel</button>' +
          '<span class="ixcb-pop-sp"></span>' +
          '<button type="button" class="ix-btn ix-btn--primary ix-btn--teal ixcb-btn-xs" data-ixcb="slate-close">Done</button>' +
        '</div></div>';
  }

  /* PARKED in v0.6.31 — the Images column was retired. arrivedCount()
     still drives the Short filter, so this stays for when arrival is
     built and the column earns its place back.

     Arrived over expected. Arrival is not built, so the numerator is an
     em-dash and the header tooltip says why — a zero would read as a
     measured result. */
  function slateImgCell(r) {
    var arr = arrivedCount(r), exp = r.images || 0;
    var cls = (arr === null) ? 'unknown' : (arr >= exp ? 'full' : (arr ? 'part' : 'none'));
    var tip = (arr === null)
      ? exp + ' counted in print. Matching against the Drive drop is not built.'
      : arr + ' arrived of ' + exp + ' counted in print.';
    return '<span class="ixcb-imgs ixcb-imgs--' + cls + '" title="' + esc(tip) + '">' +
             '<span class="ixcb-imgs-a">' + (arr === null ? '\u2014' : arr) + '</span>' +
             '<span class="ixcb-imgs-s">/</span>' +
             '<span class="ixcb-imgs-e">' + exp + '</span></span>';
  }

  /* Park and Delete as two independent checkboxes. Both one click,
     neither a default, ticking one clears the other. */
  /* v0.6.44 - does an asset exist for this row. Purely a report of
     what harvestSlate found; it does not assert the asset is right,
     finished or placed. */
  var BUILT_L = { article: 'Article', re: 'Real Estate', event: 'Event', ad: 'Ad' };

  /* v0.7.28 — is the row's asset published? Asked once per page load,
     batched by type, from the Data Worker's /publish-state. */
  var PUBST = { state: {}, sent: {}, queue: [], timer: 0, css: false };
  function publishStateUrl() {
    var u = planBoardUrl();
    return u ? u.replace(/\/plan-board$/, '/publish-state') : '';
  }
  function askPublishState(type, id) {
    if (!id || !BUILT_L[type] || PUBST.sent[id]) return;
    PUBST.sent[id] = 1;
    PUBST.queue.push([type, id]);
    if (!PUBST.timer) PUBST.timer = setTimeout(flushPublishState, 80);
  }
  function flushPublishState() {
    PUBST.timer = 0;
    var q = PUBST.queue; PUBST.queue = [];
    var u = publishStateUrl();
    if (!u || !q.length) { if (!u) console.warn(TAG, 'publish-state: TA_CONFIG.planList does not point at the Data Worker'); return; }
    var byType = {};
    q.forEach(function (p) { (byType[p[0]] = byType[p[0]] || []).push(p[1]); });
    var calls = [];
    Object.keys(byType).forEach(function (t) {
      var ids = byType[t];
      for (var i = 0; i < ids.length; i += 100) {
        calls.push(fetch(u + '?type=' + encodeURIComponent(t) + '&ids=' + ids.slice(i, i + 100).join(','), { credentials: 'omit' })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.ok && j.states) Object.keys(j.states).forEach(function (id) { PUBST.state[id] = j.states[id]; });
            else console.warn(TAG, 'publish-state:', (j && j.error) || 'no answer');
          })
          .catch(function (e) { console.warn(TAG, 'publish-state failed:', e && e.message); }));
      }
    });
    Promise.all(calls).then(function () { renderAll(); });
  }
  function pubstCss() {
    if (PUBST.css) return; PUBST.css = true;
    var st = document.createElement('style');
    st.textContent =
      '.ixcb-root .ixcb-ax-np{display:inline-block;padding:1px 6px;border-radius:999px;font:700 10px/1.4 var(--ix-font-body);' +
        'white-space:nowrap;background:#e8a030 !important;color:var(--ix-warn,#6F5722) !important;}';
    document.head.appendChild(st);
  }
  var PUBST_L = { draft: 'Not published', changed: 'Edits not published', missing: 'Not found' };
  var PUBST_TIP = {
    draft: ' exists but is not published in Webflow, so the newsletter and the live site cannot see it. Open it in Webflow: it will say what is stopping it (often a field over its limit). Publish it, then reload.',
    changed: ' was edited after its last publish, so the live copy is older. Publish it in Webflow, then reload.',
    missing: ' this row links to was not found in Webflow (deleted?).'
  };

  function slateAssetCell(r) {
    /* v0.7.7 - a green circle with a white check, or nothing.
       v0.7.16 - an article row with no article and not hidden: Create. */
    if (!r.builtId) {
      if (r.type === 'article' && r.hasId && slateBand(r) === 0) {
        /* v0.7.51 — Draft stays until the item has a draft; then Open draft takes Create's place. */
        var dj = draftJobState(r.id), dr = draftOf(r.id);
        if (dj) return '<span class="ixcb-sl-src" style="color:#22252B !important;font-weight:600">' + (dj === 'queued' ? 'Queued\u2026' : 'Drafting\u2026') + '</span>';
        if (dr) return '<button type="button" class="ix-revert ixcb-cfp" data-ixcb="draft-open" data-did="' + esc(dr.id) + '" title="' +
               esc(dr.status === 'ok' ? 'Drafted, ready to finish' : dr.status === 'needs' ? 'Drafted, needs you' : 'Drafted, waiting') + '">Open draft</button>';
        return '<button type="button" class="ix-revert ixcb-cfp" data-ixcb="cfp-create" data-id="' +
               esc(r.id) + '" title="Build the article for this print item from Intake files">Create</button>' +
               (draftJobOn() ? ' <button type="button" class="ix-revert ixcb-cfp" data-ixcb="draft-one" data-id="' + esc(r.id) +
               '" title="Draft this print item now. The draft goes to Content Library, Articles, Drafts.">Draft</button>' : '');
      }
      if (r.type === 're-page' && r.pdfUrl && (r.pdfPage || r.page)) {   /* v0.7.29, v0.7.34 */
        return '<button type="button" class="ix-revert ixcb-cfp" data-ixcb="cl-open" data-id="' +
               esc(r.id) + '" title="Read the homes on this page and create or update their RE listings">Listings</button>';
      }
      if (r.type === 'events-page' && r.pdfUrl && (r.pdfPage || r.page)) {   /* v0.7.32, v0.7.34 */
        return '<button type="button" class="ix-revert ixcb-cfp" data-ixcb="ce-open" data-id="' +
               esc(r.id) + '" title="Read the events on this page and create or update them, one per date">Events</button>';
      }
      return '';
    }
    var k = BUILT_L[r.built] || 'Asset';
    askPublishState(r.built, r.builtId);   /* v0.7.28 */
    var pst = PUBST.state[r.builtId];
    if (PUBST_L[pst]) {
      pubstCss();
      return '<span class="ixcb-ax-np" title="' + esc(k + PUBST_TIP[pst]) + '">' + PUBST_L[pst] + '</span>';
    }
    return '<span class="ixcb-ax-dot" role="img" aria-label="' + esc(k) + ' exists" title="' +
           esc(k) + ' exists">\u2713</span>';
  }

  /* v0.6.44 - where the asset ACTUALLY sits, whatever the manifest
     intended. Legacy slots answer instantly; NL-BLOCKS is fetched. An
     unanswered fetch reads as pending, never as "Not placed". */
  function slateActualCell(r) {
    if (!r.builtId) {
      return '<span class="ixcb-pp ixcb-pp--none" title="No asset to place">\u2014</span>';
    }
    var pl = placementOf(r.builtId);
    if (pl.text) {
      return '<span class="ixcb-pp ixcb-pp--in" title="' + esc(pl.text) + '">' +
             esc(pl.text) + '</span>';
    }
    if (!NLB.loaded) {
      return '<span class="ixcb-pp ixcb-pp--wait" title="Checking NL-BLOCKS\u2026">\u2026</span>';
    }
    return '<span class="ixcb-pp ixcb-pp--out" title="Asset exists but is in no PubPlan">' +
           'Not placed</span>';
  }

  /* v0.7.7 - ONE checkbox. Hide = Park (held). A stored Not for NL
     reads as hidden too; unticking either returns the row to undecided. */
  /* v0.7.8 - allocated (saved or pending) or actually in a PubPlan. */
  function rowLocked(r) {
    if (rowPlans(r).length) return true;
    var inSet = placedPlanSet(r);
    for (var k in inSet) if (inSet.hasOwnProperty(k)) return true;
    return false;
  }

  function slateHideCell(r) {
    var d = rowDispRaw(r), pend = !!(edit(r.id) && edit(r.id).disp);
    var on = (d === 'held' || d === 'not-for-newsletter');
    var was = (r.disp === 'held' || r.disp === 'not-for-newsletter'), hidePend = pend && on !== was;   /* v0.7.48: gold only if Hide changed */
    /* A hidden row is never locked: it must always be unhideable. */
    var lock = !on && d !== 'done' && rowLocked(r);
    return '<div class="ixcb-tbox">' +
      (pend ? '<button type="button" class="ix-revert ixcb-cx" data-ixcb="slate-revert" data-id="' +
              esc(r.id) + '" data-kind="disp">Cancel</button>' : '') +
      '<label class="ixcb-tck ixcb-hide' + (on ? ' is-ixcb-on' : '') + (hidePend ? ' is-ixcb-pend' : '') +
        (lock ? ' ixcb-hide--lock" title="Assigned to a PubPlan. Remove the assignment to hide it.' : '') + '">' +
        '<input type="checkbox" data-ixcb-term="' + esc(r.id) + '" data-v="held"' +
        (on ? ' checked' : '') + (lock ? ' disabled' : '') + '>Hide</label>' +
      slateDoneTick(r) +
    '</div>';
  }
  /* v0.7.46 - Done with this: one tick, any row type, never locked (an assigned row keeps its assignment). */
  function slateDoneTick(r) {
    var d = rowDispRaw(r), pend = !!(edit(r.id) && edit(r.id).disp), on = d === 'done', donePend = pend && on !== (r.disp === 'done');   /* v0.7.48 */
    return '<label class="ixcb-tck ixcb-done' + (on ? ' is-ixcb-on' : '') + (donePend ? ' is-ixcb-pend' : '') + '" title="Done with this: settled, moves to the Done band on Save">' +
      '<input type="checkbox" data-ixcb-term="' + esc(r.id) + '" data-v="done"' + (on ? ' checked' : '') + '>Done</label>';
  }
  /* v0.7.46 - the Done cell for an ad row, and for ix-print-ads' own table */
  function slateDoneCell(r) {
    var pend = !!(edit(r.id) && edit(r.id).disp);
    return '<div class="ixcb-tbox">' + (pend ? '<button type="button" class="ix-revert ixcb-cx" data-ixcb="slate-revert" data-id="' + esc(r.id) + '" data-kind="disp">Cancel</button>' : '') + slateDoneTick(r) + '</div>';
  }

  /* PARKED in v0.7.7 - Park + Not for NL as two boxes. Kept whole. */
  function slateTermCell(r) {
    var d = rowDispRaw(r), pend = !!(edit(r.id) && edit(r.id).disp);
    return '<div class="ixcb-tbox">' +
      '<label class="ixcb-tck' + (d === 'held' ? ' is-ixcb-on' : '') + (pend ? ' is-ixcb-pend' : '') + '">' +
        '<input type="checkbox" data-ixcb-term="' + esc(r.id) + '" data-v="held"' +
        (d === 'held' ? ' checked' : '') + '>Park</label>' +
      '<label class="ixcb-tck ixcb-tck--del' + (d === 'not-for-newsletter' ? ' is-ixcb-on' : '') +
        (pend ? ' is-ixcb-pend' : '') + '">' +
        '<input type="checkbox" data-ixcb-term="' + esc(r.id) + '" data-v="not-for-newsletter"' +
        (d === 'not-for-newsletter' ? ' checked' : '') + '>Not for NL</label>' +
    '</div>';
  }

  /* v0.7.1 - the page number opens that page. No stored PDF: plain text. */
  /* v0.7.43 - ix-print-ads on the page (the print ads inventory) */
  function printAdsOn() { return !!(window.IxPrintAds && window.IxPrintAds.alloc); }
  function paOwn(r) { return printAdsOn() && !!window.IxPrintAds.alloc.table && rowType(r) === 'print-ad' && !slateBand(r); }   /* v0.7.44 */
  function printAdRows() {
    if (!S.slate) return [];
    return S.slate.filter(function (r) { return rowType(r) === 'print-ad' && !slateBand(r); })
      .sort(function (a, b) { return (a.page == null ? 9e6 : a.page) - (b.page == null ? 9e6 : b.page); });
  }

  function pageBtn(r) {
    var label = r.page == null ? '\u2014' : (spanOf(r) || String(r.page));   /* v0.7.57 */
    if (!firstOf('pdfUrl')) return label;
    return '<button type="button" class="tpr-pg ixcb-pgbtn" data-ixcb="open-page" data-p="' + (r.pdfPage || r.page || 1) + '" ' +
      'title="Open this page" style="background:transparent !important;border:0;padding:0;cursor:pointer;' +
      'color:var(--ix-teal, #1A3A3A) !important;text-decoration:underline;font:inherit">' + esc(label) + '</button>';
  }

  /* ═══════════════════════════════════════════
     v0.7.57 - TWO PRINT ITEMS, ONE STORY
     ═══════════════════════════════════════════ */
  var JOIN_CSS =
    '.ixcb-root .ixcb-one{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;font:700 11px/1.5 var(--ix-font-body);white-space:nowrap;' +
      'background:#FBF3E2 !important;color:#5C4210 !important;border:1px solid #C4A35A}' +
    '.ixcb-root tr.ixcb-joinrow > td{padding:10px 12px 12px 62px !important;background:transparent !important;white-space:normal !important}' +
    '.ixcb-root .ixcb-join{display:flex;align-items:center;gap:12px;padding:10px 14px;border:1px solid #C4A35A;border-radius:8px;background:#FBF3E2 !important;font-size:13px;line-height:1.45;color:#22252B}' +
    '.ixcb-root .ixcb-join-t{flex:1;min-width:0;white-space:normal !important;background:transparent !important}' +
    '.ixcb-root .ixcb-join-t b{display:block;background:transparent !important}' +
    '.ixcb-root .ixcb-join .ix-btn{flex:none;white-space:nowrap}';
  var NOT_KEY = 'ix.split.not.v1';                                                      /* HC-P-FIP-7 */
  function notPairs() { try { return JSON.parse(localStorage.getItem(NOT_KEY) || 'null') || {}; } catch (e) { return {}; } }
  function spanOf(r) {
    var m = /(?:^|\s)p(\d+)[-\u2013](\d+)(?:\s|$)/.exec(String((r && r.fullName) || ''));
    return m && Number(m[1]) === r.page && Number(m[2]) > Number(m[1]) ? m[1] + '-' + m[2] : '';
  }
  function lastPage(r) { var s = spanOf(r); return s ? Number(s.split('-')[1]) : r.page; }
  function splitPairs() {
    var SS = window.IxSplitStory, out = [];
    if (!SS || !allocWired()) return out;
    var c = cfg() || {}, no = notPairs();
    var arts = S.slate.filter(function (r) { return r.hasId && r.page != null && !r.builtId && slateBand(r) === 0 && rowType(r) === 'article'; });
    var folder = function (r) { return window.IxDrafts && typeof window.IxDrafts.folderOf === 'function' ? window.IxDrafts.folderOf(r.id) : null; };
    var used = {};
    arts.forEach(function (b) {
      if (used[b.id]) return;
      for (var i = 0; i < arts.length; i++) {
        var a = arts[i];
        if (a === b || used[a.id] || (a.issueName || '') !== (b.issueName || '') || lastPage(a) !== b.page - 1 || no[a.id + '|' + b.id]) continue;
        var fa = folder(a), fb = folder(b);
        var hit = SS.check({
          prev: { title: a.name, byline: a.byline, images: a.images, folder: fa && fa.label, score: fa && fa.score },
          next: { title: b.name, byline: b.byline, images: b.images, folder: fb && fb.label, score: fb && fb.score },
          titles: arts.filter(function (r) { return (r.issueName || '') === (a.issueName || ''); }).map(function (r) { return r.name; }),
          ignore: [c.titleName || '', String(c.titleSlug || '').replace(/-/g, ' ')]
        });
        if (hit) { used[a.id] = used[b.id] = 1; out.push({ a: a, b: b, why: hit.why }); break; }
      }
    });
    return out;
  }
  function joinedPages(p) { return p.a.page + '-' + lastPage(p.b); }
  function joinRow(p, span) {
    var J = S.join && S.join.id === p.b.id ? S.join : null, busy = J && J.phase === 'busy';
    var draftB = draftOf(p.b.id), draftA = draftOf(p.a.id), txt, acts;
    var A = '\u201c' + esc(p.a.name) + '\u201d', B = '\u201c' + esc(p.b.name) + '\u201d';
    if (J) {
      txt = '<b>Join p' + lastPage(p.b) + ' into p' + p.a.page + '?</b>' + A + ' becomes one print item on pages ' + joinedPages(p) + '.' +
            (draftA ? ' Its draft and your edits stay.' : '') + ' ' + B + ' is removed from this list' + (draftB ? ' and its draft is discarded' : '') + '.';
      acts = '<button type="button" class="ix-revert" data-ixcb="join-no"' + (busy ? ' disabled' : '') + '>Cancel</button>' +
             '<button type="button" class="ix-btn ix-btn--primary" data-ixcb="join-yes" data-id="' + esc(p.b.id) + '"' + (busy || S.slateSaving ? ' disabled' : '') + '>' + (busy ? 'Joining\u2026' : 'Join them') + '</button>';
    } else {
      txt = '<b>p' + p.a.page + ' ' + A + ' and p' + p.b.page + ' ' + B + ' look like one story.</b>' + esc(p.why);
      acts = '<button type="button" class="ix-revert" data-ixcb="join-not" data-a="' + esc(p.a.id) + '" data-b="' + esc(p.b.id) + '">Not the same story</button>' +
             '<button type="button" class="ix-btn ix-btn--secondary" data-ixcb="join-ask" data-id="' + esc(p.b.id) + '">Join into one article</button>';
    }
    return '<tr class="ixcb-joinrow"><td colspan="' + span + '"><div class="ixcb-join" role="group" aria-label="These two items look like one story"><span class="ixcb-join-t">' + txt + '</span>' + acts + '</div></td></tr>';
  }
  /* A tile that still holds this print item, in words, or ''. */
  function heldBy(id, plans) {
    return plans.reduce(function (chain, pid) {
      return chain.then(function (why) {
        if (why) return why;
        return readBoard(pid).then(function (board) {
          var hit = (board.slots || []).some(function (s) { return s.allocation && String(s.allocation.id || '') === String(id); });
          return hit ? 'a tile on ' + (planNameOf(pid) || 'a plan') + ' still holds it. Clear that tile first.' : '';
        }, function (e) { return (planNameOf(pid) || 'a plan') + ' could not be read to check its tiles (' + wkSentence(e) + ').'; });
      });
    }, Promise.resolve(''));
  }
  function joinRun(id) {
    var p = splitPairs().filter(function (x) { return x.b.id === id; })[0];
    if (!p) { S.join = null; note('Those two items changed meanwhile. Nothing was joined.'); renderAll(); return; }
    if (S.slateEdits[p.a.id] || S.slateEdits[p.b.id]) { S.join = null; note('Save or cancel the changes on these two rows first. Nothing was joined.'); renderAll(); return; }
    var plansB = planIdsOf(p.b), pages = joinedPages(p), images = (p.a.images || 0) + (p.b.images || 0);
    var was = { name: p.a.fullName, images: p.a.images || 0 };
    var re = /(^|\s)p\d+(?:[-\u2013]\d+)?(?=\s|$)/;
    var name = re.test(was.name || '') ? was.name.replace(re, '$1p' + pages) : [p.a.issueName, 'p' + pages, 'Article', p.a.name].filter(Boolean).join(' \u00b7 ');
    var lbl = function () { return p.a.name; }, lblB = function () { return p.b.name; };
    var plain = function (m) { var e = new Error(m); e.plain = true; return e; };
    S.join = { id: id, phase: 'busy' }; S.slateSaving = true; renderAll();
    heldBy(p.b.id, plansB).then(function (why) {
      if (why) throw plain('Not joined: on \u201c' + p.b.name + '\u201d, ' + why + ' Nothing was sent.');
      return writeAlloc('join', [{ id: p.a.id, name: name, images: images }], lbl);
    }).then(function (r) {
      if (r.fail.length) throw plain('Not joined: \u201c' + p.a.name + '\u201d could not be saved (' + r.fail[0].why + ').');
      var clear = plansB.length ? writeAlloc('save', [{ id: p.b.id, plansJson: '[]', plansCount: 0, disposition: 'undecided' }], lblB) : Promise.resolve({ fail: [] });
      return clear.then(function (r1) {
        if (r1.fail.length) return r1;
        return writeAlloc('remove', [{ id: p.b.id }], lblB);
      }).catch(function (e) { return { fail: [{ why: (e && e.message) || String(e) }] }; }).then(function (r2) {
        if (!r2.fail.length) return;
        return writeAlloc('join', [{ id: p.a.id, name: was.name, images: was.images }], lbl).then(function (b) { return !b.fail.length; }, function () { return false; }).then(function (back) {
          throw plain('Not joined: \u201c' + p.b.name + '\u201d could not be removed (' + r2.fail[0].why + '). ' +
            (back ? '\u201c' + p.a.name + '\u201d was put back as it was.' : '\u201c' + p.a.name + '\u201d still says pages ' + pages + ' in ALLOCATIONS (Name and Image Count): press Join again.'));
        });
      });
    }).then(function () {
      delete S.slateEdits[p.b.id];
      confirmRows([{ id: p.a.id, fields: { 'name': name, 'image-count': images } }, { id: p.b.id, fields: { _deleted: true } }]);
      if (window.IxDrafts && typeof window.IxDrafts.joined === 'function') return window.IxDrafts.joined({ into: p.a.id, from: p.b.id, page: pages, images: images });
      return { ok: true, note: '' };
    }).then(function (d) {
      S.join = null; S.slateSaving = false; S.slate = harvestSlate(); renderAll();
      note('Joined: \u201c' + p.a.name + '\u201d is one print item on pages ' + pages + '.' + (d && d.note ? ' But ' + d.note + '.' : ''), d && d.note ? undefined : 'ok');
    }).catch(function (e) {
      S.join = null; S.slateSaving = false; S.slate = harvestSlate(); renderAll();
      note((e && e.message) || 'Not joined.');
    });
  }

  function slateRows() {
    var pairs = splitPairs(), pairOf = {};   /* v0.7.57 */
    S.splitSet = {};
    pairs.forEach(function (p) { S.splitSet[p.a.id] = S.splitSet[p.b.id] = p.why; pairOf[p.b.id] = p; });
    var rows = '', shown = 0, lastBand = -1, lastGrp = -1;
    _cust = null;   /* v0.7.0 - re-read the customer list each pass */
    var ord = slateOrdered();
    var SPAN = 8;   /* v0.7.50 - tick, rail, pg, type, title, assignment, asset exists, hide · done */
    var nHidden = 0, nDone = 0;
    for (var hq = 0; hq < S.slate.length; hq++) {
      var bq = slateBand(S.slate[hq]);
      if (slateMatch(S.slate[hq], S.slateFilter) && bq > 0) { if (bq === 3) nDone++; else nHidden++; }   /* v0.7.46 */
    }
    var hidOpen = !!S.slateHiddenOpen || S.slateFilter === 'hidden', doneOpen = !!S.slateDoneOpen;

    /* Live-band group counts, for the band labels. */
    var gc = {}, gKinds = 0;
    for (var q = 0; q < S.slate.length; q++) {
      if (!slateMatch(S.slate[q], S.slateFilter)) continue;
      if (slateBand(S.slate[q])) continue;
      if (paOwn(S.slate[q])) continue;   /* v0.7.44 */
      var gk = slateGroupOf(S.slate[q]);
      if (!gc[gk]) gKinds++;
      gc[gk] = (gc[gk] || 0) + 1;
    }
    /* A BAND OVER EVERYTHING SAYS NOTHING. With `type` unpopulated every
       row falls to 'other' and a single heading would cover the whole
       table while describing almost none of it. Bands appear only when
       the rows genuinely split. */
    var showGroups = gKinds > 1;

    for (var x = 0; x < ord.length; x++) {
      var r = ord[x].r;
      if (!slateMatch(r, S.slateFilter)) continue;
      if (paOwn(r)) continue;   /* v0.7.44 - ix-print-ads draws it in its own table */
      shown++;

      var band = slateBand(r), dv = rowDisp(r);
      var popOpen = S.slatePop && S.slatePop.id === r.id;

      /* v0.7.7 - one Hidden band, collapsed by default. */
      if (band > 0 && band < 3 && (lastBand === 0 || lastBand === -1)) {
        rows += '<tr class="ixcb-sep ixcb-sep--hid" data-ixcb="slate-hidden"><td colspan="' + SPAN + '"><span>' +
                (hidOpen ? '\u25BE' : '\u25B8') + ' Hidden \u00b7 ' + nHidden + ' item' +
                (nHidden === 1 ? '' : 's') + (hidOpen ? ' \u00b7 untick Hide to bring one back' : '') +
                '</span></td></tr>';
        lastGrp = -1;
      }
      /* v0.7.46 - one Done band, collapsed by default, after Hidden. */
      if (band === 3 && lastBand !== 3) {
        rows += '<tr class="ixcb-sep ixcb-sep--hid ixcb-sep--done" data-ixcb="slate-done"><td colspan="' + SPAN + '"><span>' +
                (doneOpen ? '\u25BE' : '\u25B8') + ' Done \u00b7 ' + nDone + ' item' + (nDone === 1 ? '' : 's') +
                (doneOpen ? ' \u00b7 untick Done to reopen one' : '') + '</span></td></tr>';
        lastGrp = -1;
      }
      if (band > 0 && band < 3 && !hidOpen) { lastBand = band; continue; }
      if (band === 3 && !doneOpen) { lastBand = band; continue; }
      if (band === 0 && showGroups) {
        var g = slateGroupIx(r);
        if (g !== lastGrp) {
          var G = groupDefs()[g], n2 = gc[G.k] || 0;
          rows += '<tr class="ixcb-grp' + (G.need ? ' ixcb-grp--need' : '') + '"><td colspan="' + SPAN + '"><span>' + esc(G.l) +
                  '</span><em>' + n2 + ' item' + (n2 === 1 ? '' : 's') +
                  (G.s ? ' \u00b7 ' + G.s : '') + '</em></td></tr>';
          lastGrp = g;
        }
      }
      lastBand = band;

      /* v0.7.0 - an ad row: size, advertiser, customer, no decisions */
      if (isAdRow(r)) {
        /* v0.7.7 - Pg, Type, Title. No note; no whole-row click.
           v0.7.43 - a print ad's last cell is ix-print-ads' customer and check; open, its panel follows. */
        var PA = false;   /* v0.7.44 - live print ads are in ix-print-ads' own table */
        rows +=
          '<tr class="ixcb-sl-row ixcb-r--none ixcb-r--ad">' +
            '<td class="ixcb-pk"></td>' +   /* v0.7.50 */
            '<td class="ixcb-st"><span class="ixcb-rail ixcb-rail--none"></span></td>' +
            '<td class="ixcb-sl-pg">' + pageBtn(r) + '</td>' +
            '<td class="ixcb-asn ixcb-typ-td' + (popOpen && S.slatePop.kind === 'typ' ? ' ixcb-asn--open' : '') + '">' +
              slateTypeEdit(r) + '</td>' +
            '<td class="ixcb-sl-ttl" title="' + esc(r.name) + '">' + esc(r.name) + '</td>' +
            '<td colspan="2">' + (PA ? window.IxPrintAds.alloc.cell(r) : '') + '</td>' +
            '<td class="ixcb-term">' + slateDoneCell(r) + '</td>' +   /* v0.7.46 - ads get Done too */
          '</tr>';
        if (PA && window.IxPrintAds.alloc.isOpen(r.id)) rows += window.IxPrintAds.alloc.panelRow(r, SPAN);
        continue;
      }

      /* The rail. Colour is never the only signal — it carries a glyph
         and a title too. */
      var rail = band === 3 ? ['done',  '\u2713', 'Done with this']   /* v0.7.46 */
               : band === 2 ? ['out',   '\u00d7', 'Not for the newsletter']
               : band === 1 ? ['park',  '\u23F8', 'Parked']
               : rowPlans(r).length ? ['alloc', '\u2713', 'Allocated']
               : ['none', '', 'Undecided'];

      /* v0.7.49 - a live row that can take a plan can be ticked for Add to plan */
      var canPick = band === 0 && !assignBlock(r), picked = canPick && !!S.slatePick[r.id];
      rows +=
        '<tr class="ixcb-sl-row ixcb-r--' + rail[0] + (picked ? ' ixcb-sl-row--pick' : '') + '">' +
          '<td class="ixcb-pk">' +
            (canPick ? '<input type="checkbox" class="ixcb-pick" data-ixcb-pick="' + esc(r.id) + '"' + (picked ? ' checked' : '') +
                       ' title="Tick to add this row to a plan with others" aria-label="Tick ' + esc(r.name) + '">' : '') + '</td>' +
          '<td class="ixcb-st"><span class="ixcb-rail ixcb-rail--' + rail[0] +
            '" title="' + rail[2] + '">' + rail[1] + '</span></td>' +
          '<td class="ixcb-sl-pg">' + pageBtn(r) + '</td>' +
          '<td class="ixcb-asn ixcb-typ-td' + (popOpen && S.slatePop.kind === 'typ' ? ' ixcb-asn--open' : '') + '">' +
            slateTypeEdit(r) + '</td>' +
          '<td class="ixcb-sl-ttl" title="' + esc(r.name) + '">' +
            slateTitleHtml(r) + '</td>' +
          '<td class="ixcb-asn' + (popOpen && S.slatePop.kind === 'iss' ? ' ixcb-asn--open' : '') + '">' +
            slateIssueCell(r) + '</td>' +
          '<td class="ixcb-ax-td">' + slateAssetCell(r) + '</td>' +
          '<td class="ixcb-term">' + slateHideCell(r) + '</td>' +
        '</tr>';
      if (pairOf[r.id]) rows += joinRow(pairOf[r.id], SPAN);   /* v0.7.57 */
    }

    if (!shown) {
      /* A filtered list must never read as an empty one. */
      rows = '<tr><td colspan="' + SPAN + '" class="ixcb-sl-none">' +
             'Nothing matches this filter. ' + S.slate.length + ' item' +
             (S.slate.length === 1 ? '' : 's') + ' in the manifest.' +
             '</td></tr>';
    }
    return rows;
  }

  /* ── Save bar ──
     Only present when something is pending. Save refuses out loud when
     the write scenario is not configured rather than rendering a button
     that silently does nothing. */
  /* v0.7.49 - TICK SEVERAL ROWS, ADD THEM TO ONE PLAN */
  var PICK_CSS =
    '.ixcb-root .ixcb-sl-tbl col.ixcb-c-pk{width:34px}' +
    '.ixcb-root .ixcb-sl-tbl td.ixcb-pk,.ixcb-root .ixcb-sl-tbl th.ixcb-pk{text-align:center;padding:0 0 0 6px!important}' +
    '.ixcb-root .ixcb-sl-tbl tr.ixcb-sl-row > td{height:64px;vertical-align:middle!important;box-sizing:border-box}' +
    '.ixcb-root .ixcb-pick{display:block;margin:0 auto;width:14px;height:14px;cursor:pointer;accent-color:#C4A35A}' +
    '.ixcb-root .ixcb-sl-tbl td.ixcb-st .ixcb-rail{width:18px;height:18px;border-radius:50%;font-size:10px}' +
    '.ixcb-root .ixcb-sl-row--pick > td{background:rgba(196,163,90,.08)}' +
    '.ixcb-root .ixcb-pickbar{display:flex;align-items:center;gap:12px;margin:0 0 10px;padding:8px 12px;border:2px solid #C4A35A;' +
      'border-radius:8px;background:#FAF6EE;font-size:13px;color:#22252B}' +
    '.ixcb-root .ixcb-pickbar-n{font-weight:600;white-space:nowrap}' +
    '.ixcb-root .ixcb-pickbar-sp{flex:1}' +
    '.ixcb-root .ixcb-pickbar select{height:32px;min-width:220px;padding:0 10px;border:1px solid #D9D2C3;border-radius:6px;background:#fff;font:inherit;font-size:13px;color:#22252B}' +
    '.ixcb-root .ixcb-pickbar select.ixcb-pickbar-on{border:2px solid #C4A35A}';
  function slatePickIds() {
    var out = [];
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i];
      if (S.slatePick[r.id] && slateBand(r) === 0 && !assignBlock(r)) out.push(r.id);
    }
    return out;
  }
  function slatePickBar() {
    var ids = slatePickIds();
    var css = '<style>' + PICK_CSS + JOIN_CSS + '</style>';
    if (!ids.length) { S.slatePick = {}; return css; }
    var plans = inProgressPlans(), o = '<option value="">Choose a plan\u2026</option>';
    var found = false;
    for (var i = 0; i < plans.length; i++) {
      var on = plans[i].id === S.slateSendTo; if (on) found = true;
      o += '<option value="' + esc(plans[i].id) + '"' + (on ? ' selected' : '') +
           (planLocked(plans[i].id) === true ? ' disabled' : '') + '>' + esc(planLabel(plans[i])) + '</option>';
    }
    if (!found) S.slateSendTo = '';
    return css +
      '<div class="ixcb-pickbar" role="region" aria-label="Add ticked rows to a plan">' +
        '<span class="ixcb-pickbar-n">' + ids.length + ' ticked</span>' +
        '<span>Add to</span>' +
        (plans.length
          ? '<select data-ixcb-sendto="1"' + (S.slateSendTo ? ' class="ixcb-pickbar-on"' : '') + '>' + o + '</select>'
          : '<span>' + esc(S.plans.length ? 'No plan on this title is open. Open one in Pub Plans, or create one.'
                                         : 'No Publication Plan on this title. Create one from the Pub Plans tab.') + '</span>') +
        '<span class="ixcb-pickbar-sp"></span>' +
        '<button type="button" class="ix-revert" data-ixcb="slate-pick-cancel">Cancel</button>' +
        '<button type="button" class="ix-btn ix-btn--primary" data-ixcb="slate-pick-add"' +
          (S.slateSendTo ? '' : ' disabled title="Choose a plan first"') + '>Add</button>' +
      '</div>';
  }
  function slatePickAdd() {
    var pid = S.slateSendTo, ids = slatePickIds();
    if (!pid || !ids.length) return;
    if (!planChangeable(pid)) {
      note(planLocked(pid) === true ? 'That plan is locked. Nothing on it can change.' : (wkStatusText() || 'Checking which plans are locked\u2026'));
      return;
    }
    var added = 0, had = 0;
    for (var i = 0; i < ids.length; i++) {
      var row = null;
      for (var j = 0; j < S.slate.length; j++) if (S.slate[j].id === ids[i]) row = S.slate[j];
      if (!row) continue;
      var cur = rowPlans(row).slice();
      if (cur.indexOf(pid) > -1) { had++; continue; }
      cur.push(pid);
      var stored = [];
      for (var k = 0; k < row.plans.length; k++) if (row.plans[k].id) stored.push(row.plans[k].id);
      if (cur.slice().sort().join() === stored.slice().sort().join()) {
        var e1 = S.slateEdits[row.id]; if (e1) { delete e1.plans; editClean(row.id); }
      } else {
        editOn(row.id).plans = cur;
      }
      added++;
    }
    var p = planRec(pid), name = p ? planLabel(p) : (planNameOf(pid) || pid);
    S.slatePick = {}; S.slateSendTo = '';
    renderAll();
    note(added + ' row' + (added === 1 ? '' : 's') + ' added to ' + name + '. Save writes ' + (added === 1 ? 'it' : 'them') + '.' +
         (had ? ' ' + had + ' already had ' + name + '.' : ''), 'ok');
  }

  function slateSaveBar() {
    var n = slateDirtyCount();
    if (!n) return '';
    var wired = allocWired();   /* v0.7.36 */
    return '<div class="ix-save-rail ix-own ixcb-saverail" data-ixsr="ixcb" role="region" aria-label="Unsaved changes"><div class="ix-sr-row">' +   /* v0.7.55: the one save rail */
             '<div class="ix-sr-note"><b class="ixcb-savebar-t">' + n + ' change' + (n === 1 ? '' : 's') + ' pending</b></div><div class="ix-sr-acts">' +
             '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" data-ixcb="slate-cancel">Cancel all changes</button>' +
             '<button type="button" class="ix-sr-btn ix-sr-btn--save" data-ixcb="slate-save"' +
               (wired && !S.slateSaving ? '' : ' disabled') +
               (wired ? '' : ' title="TA_CONFIG.contentUrl (ix-content) is not configured, so nothing can be written yet."') +
               '>' + (S.slateSaving ? 'Saving\u2026' : 'Save') + '</button>' +
           '</div></div></div>';
  }

  /* ── Delete confirm ──
     A delete is its own act against its own row. It does not queue
     behind Save, so it asks on its own and says what it will take
     with it. */
  function slateDeleteModal() {
    if (!S.slateDel) return '';
    var r = null;
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].id === S.slateDel) r = S.slate[i];
    if (!r) return '';
    var sel = rowPlans(r), names = [];
    for (var k = 0; k < sel.length; k++) { var p = planRec(sel[k]); names.push(p ? planLabel(p) : sel[k]); }
    var note = names.length
      ? 'This row is assigned to ' + names.join(' and ') + '. Removing it takes it off ' + (names.length === 1 ? 'that plan' : 'those plans') + ' first. If a tile there still holds it, Remove is refused.'
      : 'The row carries no issue assignment.';
    var wired = allocWired();   /* v0.7.36 */
    return '<div class="ix-overlay ixcb-ov" data-ixcb="slate-del-no">' +
      '<div class="ix-modal ixcb-modal" role="dialog" aria-modal="true" data-ixcb="noop">' +
        '<div class="ix-modal-banner ix-modal-banner--alert">Remove from Allocate</div>' +
        '<div class="ix-modal-body">' +
          '<p>Remove <b>' + esc(r.name) + '</b> from Allocate?</p>' +
          '<p>The row is hidden, not deleted: it stays on record with its print issue. ' +
            'Bringing it back is done in the Webflow editor (unarchive the ALLOCATIONS item). ' +
            'It does not go through Save.</p>' +
          '<div class="ixcb-modal-note">' + esc(note) + '</div>' +
          (r.hasId ? '' :
            '<div class="ixcb-modal-note">This row has no self-slate-item-id, so it cannot ' +
            'be addressed. Backfill the id first.</div>') +
        '</div>' +
        '<div class="ix-modal-footer">' +
          '<button type="button" class="ix-revert" data-ixcb="slate-del-no">Cancel</button>' +
          '<span class="ixcb-modal-fsp"></span>' +
          '<button type="button" class="ix-btn ix-btn--danger" data-ixcb="slate-del-yes"' +
            (wired && r.hasId ? '' : ' disabled') +
            (wired ? '' : ' title="TA_CONFIG.contentUrl (ix-content) is not configured."') +
            '>Remove it</button>' +
        '</div>' +
      '</div></div>';
  }

  /* ── Last SENT plan ──
     Not the highest-numbered one. v0.6.16 asked for max(issueNo) and
     compared as strings, so a test row numbered 999 outranked every
     real issue forever. Both halves were wrong: the comparison, and
     the question. "Last built" means the last one that went out, so
     only plans the board reads as locked/sent are eligible, and the
     numbers are compared as integers. */
  function planNo(p) {
    var v = parseInt(p && p.issueNo ? p.issueNo : '', 10);
    return isNaN(v) ? -1 : v;
  }

  function lastSentPlan() {
    var best = null;
    for (var i = 0; i < S.plans.length; i++) {
      var p = S.plans[i];
      if (!p.locked) continue;                 /* unsent drafts cannot be "last built" */
      if (planNo(p) < 0) continue;
      if (!best || planNo(p) > planNo(best)) best = p;
    }
    return best;
  }

  /* Display name. NAME FIRST — issueLabel maps to "Issue Number
     Display", which is already wrong on two of six live rows. */
  function planLabel(p) {
    if (!p) return '\u2014';
    return p.name || p.issueLabel || '\u2014';
  }

  /* Edition letter, off the tail of the name: WLN-120A -> A.
     No letter means A. WLN-118 is the first edition of 118. */
  function planLetter(p) {
    var m = /(\d+)\s*([A-Z])\s*$/.exec(planLabel(p));
    return m ? m[2] : 'A';
  }

  function lastSentLabel() {
    var p = lastSentPlan();
    return p ? planLabel(p) : null;
  }

  /* How many editions the last sent issue carried. Derived by counting
     plans that share its issue number, which is what an edition IS. */
  function lastEditionCount() {
    var p = lastSentPlan();
    if (!p) return null;
    var n = 0;
    for (var i = 0; i < S.plans.length; i++) if (planNo(S.plans[i]) === planNo(p)) n++;
    return n || null;
  }

  /* The highest plan on the title, SENT OR NOT. A plan that exists is
     a number that is taken — v0.6.17 asked only about sent plans and
     so proposed 120 while 120A sat there already built. */
  function highestPlan() {
    var best = null;
    for (var i = 0; i < S.plans.length; i++) {
      if (planNo(S.plans[i]) < 0) continue;
      if (!best || planNo(S.plans[i]) > planNo(best)) best = S.plans[i];
    }
    return best;
  }

  function nextIssueNo() {
    var p = highestPlan();
    return p ? (planNo(p) + 1) : null;
  }

  /* Which edition letters issue N already has, so the gate can fill in
     the next one rather than assuming A. */
  function editionsOf(no) {
    var out = [];
    for (var i = 0; i < S.plans.length; i++) {
      if (planNo(S.plans[i]) !== no) continue;
      var L = planLetter(S.plans[i]);
      if (out.indexOf(L) < 0) out.push(L);
    }
    return out.sort();
  }

  var LETTERS = 'ABCDEFGH';

  function nextLetterFor(no) {
    var have = editionsOf(no);
    for (var i = 0; i < LETTERS.length; i++) if (have.indexOf(LETTERS[i]) < 0) return LETTERS[i];
    return 'A';
  }

  /* ── The gold bar ──
     The board's own title, editable, plus the source and item count.
     Next Step and Last Built are deliberately gone. */
  function cadenceLabel() {
    if (S.labelDraft !== null && S.labelDraft !== undefined) return S.labelDraft;
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].label) return S.slate[i].label;
    return '';
  }

  function labelStored() {
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].label) return S.slate[i].label;
    return '';
  }

  /* An ISSUE fact repeated on every row. Row zero only carries it if
     all sixteen were filled, so scan for the first that did. */
  function firstOf(key) {
    for (var i = 0; i < S.slate.length; i++) {
      var v = S.slate[i][key];
      if (v) return v;
    }
    return '';
  }

  function nextBar() {
    var n = S.slate.length;
    var src = firstOf('source');
    /* print-issue-pages is the issue's LENGTH. The highest page in the
       manifest is the last ITEM's page, which is shorter — September
       reads 36 that way against a 40-page PDF. Use the stated value
       when there is one. */
    var pages = firstOf('issuePages');
    if (!pages) for (var i = 0; i < n; i++) if (S.slate[i].page > pages) pages = S.slate[i].page;

    var lbl = cadenceLabel();
    var dirty = S.labelDraft !== null && S.labelDraft !== undefined &&
                S.labelDraft !== labelStored();

    /* Fallback is the source filename, and it is styled as a fallback
       so an untitled board never passes for a titled one. */
    var placeholder = firstOf('issueName') || src || 'Untitled issue';

    var sub = n
      ? (pages ? pages + 'pp \u00b7 ' : '') + n + ' item' + (n === 1 ? '' : 's') + ' read'
      : 'No manifest \u2014 run the parse to read a print issue.';

    /* v0.6.49 - the record of what was printed should be viewable
       where it lives. When any row carries the stored print PDF
       (print-pdf-url, Step B), the gold bar offers it; the native
       viewer brings page-turn and thumbnails until ix-pdf-pager
       embeds here. No url, no button - never a dead control. */
    /* v0.6.53 - "View the magazine" moved under the cover (heroHtml). */

    return '<div class="ixcb-nextbar">' +
             '<input type="text" class="ixcb-nb-title' + (dirty ? ' ixcb-nb-title--changed' : '') +
               '" data-ixcb-label="1" value="' + esc(lbl) + '" ' +
               'placeholder="' + esc(placeholder) + '" ' +
               'aria-label="Name this issue">' +
             (dirty
               ? '<button type="button" class="ix-revert ixcb-nb-revert" ' +
                   'data-ixcb="label-cancel">Cancel</button>' +
                 '<button type="button" class="ix-btn ix-btn--teal ixcb-nb-save" disabled ' +
                   'title="Writing cadence-label arrives with the write scenario">Save</button>'
               : '') +
             '<span class="ixcb-nb-sp"></span>' +
             '<span class="ixcb-nb-s">' + esc(sub) + '</span>' +
           '</div>';
  }

  /* ── Hero: cover + setup gate ──
     The gate SUGGESTS and the operator commits. Nothing is automatic,
     every field is editable, edits carry the gold changed-border, and
     nothing is created until Create these. */
  /* PARKED for the + Add a PubPlan migration. Nothing renders the gate
     since v0.6.28; this and the numbering helpers below are the logic
     the modal inherits. Do not delete to tidy up. */
  function gateVal(k, fallback) {
    return (S.gate && S.gate[k] !== undefined && S.gate[k] !== null) ? S.gate[k] : fallback;
  }

  /* ── Hero: cover + the manifest ──
     The cover is a fixed narrow column and sticks, so it stays a
     reference while the manifest scrolls. The manifest gets everything
     else, which is what the setup gate used to hold. */
  /* v0.6.53 - under the cover. No stored PDF, no button. Colors
     inline-important: rendered inside .publisher-wrapper. */
  /* v0.7.1 - the in-page viewer (ix-pdf-pager), or a new tab without it. */
  function openPage(n) {
    var url = firstOf('pdfUrl');
    if (!url) { note('No stored PDF for this issue yet. Attach it under the cover.'); return; }
    var P = window.IxPdfPager;
    if (P && P.open) {
      P.open({ url: url, page: n || 1, pages: firstOf('issuePages') || 0,
               title: firstOf('issueName') || firstOf('source') || '' });
    } else {
      window.open(url + '#page=' + (n || 1), '_blank', 'noopener');
    }
  }

  var MAG_BTN_STYLE = 'display:flex !important;justify-content:center;margin-top:10px;width:100%;' +
    'box-sizing:border-box;text-decoration:none !important;background:#FFFFFF !important;' +
    'color:var(--ix-teal, #1A3A3A) !important;border:1px solid var(--ix-teal, #1A3A3A) !important';

  /* v0.7.2 - the stored file's own name, from the end of its link */
  function pdfFileName(url) {
    var m = String(url || '').split('?')[0].replace(/\/+$/, '').split('/');
    var last = m[m.length - 1] || '';
    try { last = decodeURIComponent(last); } catch (e) {}
    return /\.pdf$/i.test(last) ? last : '';
  }
  function normFile(s) { return String(s || '').toLowerCase().replace(/\.pdf$/, '').replace(/[^a-z0-9]+/g, ''); }
  /* v0.7.3 - a saved copy ("…test", "…v2") is the same issue */
  function sameFile(a, b) {
    var x = normFile(a), y = normFile(b);
    if (!x || !y) return true;
    return x === y || x.indexOf(y) !== -1 || y.indexOf(x) !== -1;
  }
  /* v0.7.3 - a cleared warning, remembered in this browser */
  function okKey(src, url) { return 'ixcb-pdfok:' + normFile(src) + '|' + url; }
  function pdfOk(src, url) { try { return localStorage.getItem(okKey(src, url)) === '1'; } catch (e) { return false; } }
  function setPdfOk(src, url) { try { localStorage.setItem(okKey(src, url), '1'); } catch (e) {} }

  function viewMagazineHtml() {
    var pdfUrl = firstOf('pdfUrl');
    if (pdfUrl && !S.attach) {
      var fname = pdfFileName(pdfUrl), src = firstOf('source');
      var mismatch = fname && src && !sameFile(fname, src) && !pdfOk(src, pdfUrl);
      return '<button type="button" class="ix-btn ix-btn--secondary ixcb-viewmag" data-ixcb="view-mag" ' +
               'style="' + MAG_BTN_STYLE + '">View the magazine</button>' +
             '<div style="margin-top:6px;font-size:11px;line-height:1.4;color:var(--ix-text-light, #6B7280) !important;' +
               'word-break:break-all">Stored: ' + esc(fname || 'PDF') +
               ' \u00b7 <button type="button" class="ix-revert" data-ixcb="attach-replace">Replace</button></div>' +
             (mismatch
               ? '<div style="margin-top:4px;font-size:11px;line-height:1.4;color:var(--ix-salmon-ink, #C0432B) !important">' +
                   'This PDF\u2019s name does not match the issue\u2019s source (' + esc(src) + '). ' +
                   '<button type="button" class="ix-revert" data-ixcb="pdf-ok">It\u2019s the right file</button></div>'
               : '');
    }
    if (!pickedIssue()) return '';
    return attachHtml();
  }

  /* v0.7.1 - an issue finished before Step B-0 has no stored PDF on its
     rows. Paste the Uploadcare URL once; it goes onto every row. */
  function attachHtml() {
    var A = S.attach;
    if (!A) {
      return '<div style="margin-top:10px;font-size:12px;color:var(--ix-text-light, #6B7280) !important">No stored PDF</div>' +
             '<button type="button" class="ix-btn ix-btn--secondary" data-ixcb="attach-open" style="' + MAG_BTN_STYLE + '">' +
               'Attach it</button>';
    }
    var ok = /^https:\/\/\S+$/.test(String(A.value || '').trim()) &&
             String(A.value || '').trim() !== String(A.orig || '');
    var changed = String(A.value || '') !== String(A.orig || '');
    var gold = changed ? 'border:2px solid var(--ix-gold, #C4A35A) !important;' : '';
    return '<div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">' +
      '<input class="ix-picker-input' + (changed ? ' ix-picker-input--changed' : '') + '" data-ixcb-attach="1" ' +
        'placeholder="https://\u2026 stored PDF URL" value="' + esc(A.value || '') + '" ' +
        'style="width:100%;box-sizing:border-box;' + gold + '"' + (A.saving ? ' disabled' : '') + '>' +
      '<div style="display:flex;align-items:center;gap:10px">' +
        '<button type="button" class="ix-btn ix-btn--primary" data-ixcb="attach-save"' +
          (ok && !A.saving ? '' : ' disabled') + '>' + (A.saving ? (A.orig ? 'Replacing\u2026' : 'Attaching\u2026') : (A.orig ? 'Replace on every row' : 'Attach to every row')) + '</button>' +
        (A.saving ? '' : '<button type="button" class="ix-revert" data-ixcb="attach-cancel">Cancel</button>') +
      '</div></div>';
  }

  function attachSave() {
    var A = S.attach; if (!A || A.saving) return;
    var url = String(A.value || '').trim();
    if (!/^https:\/\/\S+$/.test(url)) { note('That is not a web address. Paste the stored PDF\u2019s https:// link.'); return; }
    if (!allocWired()) { note('Cannot attach \u2014 TA_CONFIG.contentUrl (ix-content) is not configured.'); return; }   /* v0.7.36 */
    var ops = [], labels = {};
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i];
      if (!r.hasId) continue;
      ops.push({ id: r.id, pdfUrl: url });
      labels[r.id] = r.name;
    }
    if (!ops.length) { note('No row of this issue has an id to write to.'); return; }
    A.saving = true; renderAll();
    writeAlloc('attach', ops, function (op) { return labels[op.id] || op.id; })   /* v0.7.36 */
      .then(function (res) {
        S.attach = null;
        var landed = {};
        res.pass.forEach(function (p) { landed[ops[p.i].id] = 1; });
        var recs = [];
        for (var k = 0; k < S.slate.length; k++) {
          if (landed[S.slate[k].id]) { S.slate[k].pdfUrl = url; recs.push({ id: S.slate[k].id, fields: { 'print-pdf-url': url } }); }
        }
        confirmRows(recs);
        toastBatch(res, 'attached', 'Stored PDF ' + (A.orig ? 'replaced' : 'attached') + ' on ' + ops.length + ' row' + (ops.length === 1 ? '' : 's') + '.');
        renderAll();
      })
      .catch(function (err) {
        if (S.attach) S.attach.saving = false;
        note((err && err.message) || 'Attach failed.');
        renderAll();
      });
  }

  function heroHtml(panel) {
    /* NOT S.slate[0] — see v0.6.35. A cover set on fifteen of sixteen
       rows must still render. */
    var srcName = firstOf('source');
    var cover   = firstOf('cover');

    return '<div class="ixcb-hero">' +
      '<div class="ixcb-cover">' +
        (cover
          ? '<img class="ixcb-cover-img" src="' + esc(cover) + '" alt="Print cover">'
          : '<div class="ixcb-cover-ph"><span>Cover</span>' +
            '<span class="ixcb-cover-note">Set cover-url on SLATE and it appears here</span></div>') +
        '<div class="ixcb-cvcap">' + (srcName ? esc(srcName) : 'No print issue loaded') + '</div>' +
        viewMagazineHtml() +
      '</div>' +
      (panel || '') +
    '</div>';
  }

  /* ── Editions strip ── PARKED. Removed from the render in v0.6.28.
     Retained only because openIssues/editionsOf feed the numbering the
     + Add a PubPlan modal needs. */
  function editionsHtml(issues) {
    var cells = '';
    if (!issues.length) {
      cells = '<div class="ixcb-ed-none">' +
              (cadenceKey(cadenceLabel())
                ? 'No plan carries the cadence label \u201c' + esc(cadenceLabel()) + '\u201d yet. ' +
                  'Set it on an existing plan, or create issues above.'
                : 'Name this issue in the bar above, then set the same label on the plans ' +
                  'that belong to it.') +
              '</div>';
    } else {
      for (var i = 0; i < issues.length; i++) {
        cells += '<div class="ixcb-ed"><span class="ixcb-ed-k">' + esc(issues[i].label) + '</span>' +
                 '<span class="ixcb-ed-c">\u2014</span></div>';
      }
    }
    return '<div class="ixcb-edwrap">' +
             '<div class="ixcb-edhd"><span class="ix-section-title">Editions</span>' +
               '<span class="ixcb-ed-chip">' + issues.length + '</span></div>' +
             '<div class="ixcb-edgrid">' + cells + '</div>' +
           '</div>';
  }

  /* ── Orphans ── */
  function orphansHtml() {
    return '<div class="ixcb-orph">' +
             '<span class="ix-section-title">In the drop, matched to nothing</span>' +
             '<p class="ixcb-orph-p">Either it belongs to an item the PDF read differently, ' +
               'or it isn\u2019t for this issue.</p>' +
             '<div class="ixcb-orph-none">Filename matching against the drop is not built, ' +
               'so nothing can be listed here yet.</div>' +
           '</div>';
  }

  /* ── Lane rail ── */
  function lanesHtml() {
    var comp = (S.data && S.data.components) ? S.data.components.length : 0;
    var asset = (S.data && S.data.assets) ? S.data.assets.length : 0;
    var lanes = [
      ['Components', comp ? comp + ' total' : '\u2014', 'produce'],
      ['Assets',     asset ? asset + ' total' : '\u2014', 'both'],
      ['Issues',     S.plans.length ? S.plans.length + ' plans' : 'none yet', 'assemble']
    ];
    var out = '';
    for (var i = 0; i < lanes.length; i++) {
      out += '<button type="button" class="ixcb-lane" data-ixcb="mode" data-v="' + lanes[i][2] + '">' +
               '<span class="ixcb-lane-nm">' + esc(lanes[i][0]) + '</span>' +
               '<span class="ixcb-lane-ct">' + esc(lanes[i][1]) + '</span>' +
               '<span class="ixcb-lane-ch">\u203a</span>' +
             '</button>';
    }
    return '<div class="ixcb-lanes">' + out + '</div>';
  }

  /* Named diagnostics, not a blank panel. Every one of these states
     is a real thing that has gone wrong, and each says which. */
  function slateDiag() {
    if (S.slate.length) return '';
    var anyEl = !!document.querySelector('.slate-item');
    var msg = anyEl
      ? '.slate-item elements are on the page but none carries data-name \u2014 ' +
        'the Designer attribute bindings on slate-item have drifted.'
      : 'No .slate-item elements on this page. Either the hidden slate-source ' +
        'collection list is missing, or its title-admin = Current TITLES-ADMIN ' +
        'filter is excluding every row \u2014 check that title-admin is actually ' +
        'set on the SLATE rows, and that the site has been published since they ' +
        'were imported.';
    return '<div class="ixcb-sl-diag">' + esc(msg) + '</div>';
  }

  /* Returns the PANEL only. v0.6.28 — the shell is assembled by
     overviewHtml so the panel can sit inside the hero. With no manifest
     the panel still renders and carries the diagnostic, rather than the
     hero collapsing to a lone cover. */
  function overviewBody() {
    if (!S.slate.length) {
      /* v0.6.47 - how many distinct plans this manifest allocates to.
       CSS turns it into the assignment column's width. Declared HERE
       because the table markup below is the only thing that reads it.
       One minimum: a manifest with nothing assigned still shows the
       picker, which needs a lane's worth of room. */
    var laneMap = slateLanes(), laneCount = 0;
    for (var lk in laneMap) if (Object.prototype.hasOwnProperty.call(laneMap, lk)) laneCount++;
    if (laneCount < 1) laneCount = 1;

    return '<div class="ixcb-sl">' +
               '<div class="ixcb-sl-head">' +
                 '<span class="ix-section-title">What\u2019s in the magazine</span>' +
               '</div>' + slateDiag() +
             '</div>';
    }

    var chips = '';
    for (var i = 0; i < SLATE_CHIPS.length; i++) {
      var c = SLATE_CHIPS[i], on = (S.slateFilter === c.v), n = slateCount(c.v);
      /* A filter that can only ever return zero is disabled and says
         why, rather than sitting there looking clickable. */
      var dead = (c.v === 'short' && arrivedCount(S.slate[0] || {}) === null);
      chips += '<button type="button" class="ix-btn ix-btn--pill' + (on ? ' is-ixcb-on' : '') +
                 (dead ? ' ixcb-pill--dead' : '') +
                 '" data-ixcb="slate-filter" data-v="' + c.v + '" aria-pressed="' + on + '"' +
                 (dead ? ' disabled title="Photo matching against the Drive drop is not built, ' +
                         'so nothing can be counted as short yet."' : '') + '>' +
                 esc(c.l) + '<span class="ixcb-sl-n">' + n + '</span></button>';
    }

    /* Source and undecided count are the two facts that answer "am I
       done", so they sit above the table rather than inside it. */
    var src = S.slate[0].source || '';
    var undec = 0;
    var nAds = 0;
    for (var j = 0; j < S.slate.length; j++) {
      if (isAdRow(S.slate[j])) { nAds++; continue; }          /* v0.7.0 */
      if (!S.slate[j].disp || S.slate[j].disp === 'undecided') undec++;
    }

    var noId = 0;
    for (var k = 0; k < S.slate.length; k++) if (!S.slate[k].hasId) noId++;

    /* v0.6.25 — the note reports the two facts that decide whether the
       operator can work: are there plans to assign to, and are photos
       required yet. It no longer mentions the cadence label, which no
       longer gates anything. */
    var openN = inProgressPlans().length;
    var note = (WK.state !== 'ok')
      ? 'Read from the print PDF. ' + wkStatusText()
      : openN
      ? 'Read from the print PDF. Files are not required \u2014 assign now and photo matching ' +
        'picks them up whenever they land. Status follows assignment on its own.'
      : (S.plans.length
          ? 'Read from the print PDF. No plan on this title is open, so there is nothing ' +
            'to assign to \u2014 open one in Pub Plans, or create one.'
          : 'Read from the print PDF. No Publication Plan exists on this title yet, so ' +
            'assignment is closed \u2014 create one from the Pub Plans tab.');

    return '<div class="ixcb-sl">' +
      '<div class="ixcb-sl-head">' +
        '<span class="ix-section-title">What\u2019s in the magazine</span>' +
        (src ? '<span class="ixcb-sl-src">' + esc(src) + '</span>' : '') +
        '<span class="ixcb-sl-badge">' + undec + ' undecided</span>' +
        linkExistingBtn() +   /* v0.7.17 */
        draftAllBtn() +       /* v0.7.51 */
        listingsBtn() +       /* v0.7.29 */
        eventsBtn() +         /* v0.7.32 */
        (nAds ? '<span class="ixcb-sl-src">' + nAds + ' ad' + (nAds === 1 ? '' : 's') + '</span>' : '') +

        '<span class="ixcb-sl-sp"></span>' +
        '<div class="ixcb-sl-chips">' + chips + '</div>' +
      '</div>' +
      '<p class="ixcb-sl-ro">' + esc(note) + '</p>' +
      /* v0.7.5 - the save bar moved to the foot of the board (renderAllNow). */
      (noId ? '<div class="ixcb-sl-diag ixcb-sl-diag--soft">' + noId + ' row' +
              (noId === 1 ? ' has' : 's have') + ' no self-slate-item-id. Rows fall back to ' +
              'their title for identity, which is fine while read-only \u2014 backfill before ' +
              'any write scenario runs.</div>' : '') +
      slatePickBar() +   /* v0.7.49 */
      '<div class="ixcb-sl-tw"><table class="ixcb-sl-tbl" data-lanes="' + laneCount + '">' +
        '<colgroup>' +
          '<col class="ixcb-c-pk"><col class="ixcb-c-st"><col class="ixcb-c-pg"><col class="ixcb-c-ty">' +
          '<col class="ixcb-c-ttl">' +
          '<col class="ixcb-c-iss">' +
          '<col class="ixcb-c-ax">' +
          '<col class="ixcb-c-term">' +
        '</colgroup>' +
        '<thead><tr>' +
          '<th class="ixcb-pk"></th><th class="ixcb-st"></th>' +
          '<th class="ixcb-sl-pg">Pg</th><th class="ixcb-typ-td">Type</th><th>Title</th>' +
          '<th>PubPlan Assignment</th>' +
          '<th class="ixcb-ax-td">Asset exists</th>' +
          '<th class="ixcb-term">Hide \u00b7 Done</th>' +   /* v0.7.46 */
        '</tr></thead><tbody>' + slateRows() + '</tbody>' +
      '</table></div>' +
      (printAdsOn() && window.IxPrintAds.alloc.table ? window.IxPrintAds.alloc.table(printAdRows(), { done: slateDoneCell }) : '') +   /* v0.7.44 · v0.7.46: with the Done cell */
      slateDeleteModal() +
    '</div>';
  }

  /* The whole Overview, in mockup order. */
  function overviewHtml() {
    return nextBar() + heroHtml(overviewBody()) + orphansHtml() + lanesHtml();
  }

  /* The mockup's segmented control. One track, three segments, the
     live one filled — so the operator reads the whole set of choices
     at once instead of a single button whose label changes. */
  function modeSwitcher() {
    var out = '';
    for (var i = 0; i < MODES.length; i++) {
      var m = MODES[i], on = (S.mode === m.v);
      out += '<button type="button" class="ixcb-seg' + (on ? ' ixcb-seg-on' : '') + '" ' +
               'data-ixcb="mode" data-v="' + m.v + '" ' +
               'aria-pressed="' + on + '" title="' + esc(m.t) + '">' + esc(m.l) + '</button>';
    }
    return '<div class="ixcb-segs" role="group" aria-label="Allocate view">' + out + '</div>';
  }

  /* v0.6.52 - the issue this Allocator is showing. */
  function allocatorTitle() {
    if (!pickedIssue()) return 'All print issues';
    return firstOf('issueName') || firstOf('source') || 'Print issue';
  }

  function appBar() {
    return '<div class="ixcb-appbar ix-on-dark">' +
             /* v0.6.52 - eyebrow names the surface and its family; the
                issue name is the title. Inline-important color: the bar
                renders inside .publisher-wrapper (cascade law). */
             /* v0.7.27 - the gold band names the issue; the bar names
                the page, at page-header size. */
             '<span class="ixcb-brand" style="font:600 26px/1.15 var(--ix-font-display, Georgia, serif) !important;' +
               'letter-spacing:-.01em;color:#fff !important">' +
               'Allocate' +
             '</span>' +

             '<div class="ixcb-appbar-sp"></div>' +
             (S.error ? '<span class="ixcb-err' +
                (S.errorTone === 'ok' ? ' ixcb-err-ok' : '') + '">' + esc(S.error) +
                (S.errorHold ? ' <button type="button" class="ix-revert" data-ixcb="note-x" ' +
                   'title="Dismiss" style="margin-left:8px">\u00d7</button>' : '') + '</span>' : '') +
             (S.shared
               ? '<button type="button" class="ix-btn ix-btn--ghost ixcb-onbar" data-ixcb="to-legacy" ' +
                   'title="Return to the Studio panels">\u2039 Studio</button>'
               : '') +
             refreshControl() +
             modeSwitcher() +
             (window.IxInfo
               ? window.IxInfo.badge({
                   file:    'ta-cadence-board-v' + VERSION + '.js',
                   version: VERSION,
                   title:   'Allocate',
                   companions: 'ta-cadence-board-v0.6.43.css \u00b7 ix-tokens v1.0.4 \u00b7 ix-refresh-helper v1.1.0 \u00b7 ix-success-toast v1.0.1 \u00b7 ix-collection-fetch \u00b7 ta-create-from-print \u00b7 ta-create-listings v1.0.5 \u00b7 ta-create-events v1.0.3',
                   blurb:   'The record of what was printed, one screen per ' +
                            'print issue. Rows are ALLOCATIONS the Intake ' +
                            'Review sent; Allocate reads plans and placement ' +
                            'live, and + Plan puts an item into an In ' +
                            'Progress Publication Plan. Saves write to the ' +
                            'CMS and Allocate holds what was saved until ' +
                            'the page catches up, so nothing needs a reload. ' +
                            'Print ads and house ads are listed as a record, ' +
                            'with each advertiser marked Customer or Not a ' +
                            'customer; they are never assigned here. ' +
                            'Rows stay editable and deletable; nothing is ' +
                            'ever added to a printed issue after Finish.',
                   scenarios: [
                     { name: '110 \u00b7 I \u2014 Bundles read',
                       note: 'loads Components and Assets for this title' },
                     { name: 'ix-content \u00b7 GET /nl-blocks',
                       note: 'reads which plan\u2019s tile holds each asset and print item, this title only, with each tile\u2019s version (v0.7.37; was Scenario 132)' },
                     { name: 'ix-content \u00b7 /allocations, /allocations/batch',
                       note: 'reads each row\u2019s version; writes assignments, dispositions, type, the stored PDF, Join (Name and Image Count) and Remove (Webflow first, then D1), refusing a row changed since the page loaded (TA_CONFIG.contentUrl)' },
                     { name: 'ix-content \u00b7 POST /nl-blocks/batch',
                       note: 'places a tile when a plan is ticked (an open article slot takes the print item, and its article when the row has one; else a new slot), clears it when unticked, removes empty article slots past the seeded count, and deletes a rail row; every tile with its version, Webflow first, then D1 (v0.7.37; was Scenario 124)' },
                     { name: 'ix-issue-data \u00b7 /plans, /plan-board',
                       note: 'plans with lock state (TA_CONFIG.planList); the plan\u2019s slots when a tile is placed or cleared; /catalog for the title\u2019s seeded article-slot count' }
                   ]
                 })
               : '<span class="ixcb-ver">v' + VERSION + '</span>') +
           '</div>';
  }

  /* THE canonical refresh, from ix-header. Falls back to the old text
     button when ix-header is not loaded — the board mounts on
     deployments this file cannot see, and a missing stylesheet must
     not cost the ability to reload. */
  function refreshControl() {
    if (window.IxHeader && window.IxHeader.refreshBtn) {
      return window.IxHeader.refreshBtn({
        attr:     'data-ixcb="refresh"',
        spinning: !!S.loading
      });
    }
    return '<button type="button" class="ix-btn ix-btn--ghost ixcb-onbar" data-ixcb="refresh"' +
             (S.loading ? ' disabled' : '') + '>' +
             (S.loading ? '<span class="ixcb-spin"></span>Loading' : '\u21bb Refresh') +
           '</button>';
  }

  /* v0.7.4 - a redraw never moves the view. Scroll positions of the
     list, each column body and the page are read before and put back
     after; then an open Assign list is turned upward if it would be
     cut off. */
  function renderAll() {
    if (!S.root) return;
    var keep = [], ovw = S.root.querySelector('.ixcb-ovw');
    if (ovw) keep.push(['.ixcb-ovw', ovw.scrollTop]);
    Array.prototype.forEach.call(S.root.querySelectorAll('[data-col] .ixcb-colbody'), function (b) {
      var col = b.closest('[data-col]');
      keep.push(['[data-col="' + col.getAttribute('data-col') + '"] .ixcb-colbody', b.scrollTop]);
    });
    var wx = window.pageXOffset, wy = window.pageYOffset;
    renderAllNow();
    if (printAdsOn()) { try { window.IxPrintAds.alloc.after(S.root, printAdRows(), renderAll); } catch (e) { console.warn(TAG, 'ix-print-ads:', e); } }   // v0.7.43
    keep.forEach(function (k) { var el = S.root.querySelector(k[0]); if (el) el.scrollTop = k[1]; });
    if (window.pageYOffset !== wy || window.pageXOffset !== wx) window.scrollTo(wx, wy);
    if (S.view === 'board') { try { fitHeight(); } catch (e) {} }   // v0.7.6
    fitPop();
  }

  /* v0.7.4 - open upward when the nearest clipping box has no room. */
  function fitPop() {
    if (!S.root || !S.slatePop) return;
    var pop = S.root.querySelector('.ixcb-asn--open .ixcb-pop');
    if (!pop) return;
    var r = pop.getBoundingClientRect(), bottom = window.innerHeight, top = 0;
    for (var el = pop.parentElement; el && el !== document.body; el = el.parentElement) {
      var o = window.getComputedStyle(el).overflowY;
      if (o === 'hidden' || o === 'auto' || o === 'scroll') {
        var b = el.getBoundingClientRect();
        bottom = Math.min(bottom, b.bottom); top = Math.max(top, b.top);
      }
    }
    var cell = pop.parentElement.getBoundingClientRect();
    if (r.bottom > bottom && (cell.top - top) > (bottom - cell.bottom)) {
      pop.style.top = 'auto';
      pop.style.bottom = 'calc(100% + 4px)';
    }
  }

  function renderAllNow() {
    if (!S.root) return;

    /* Overview replaces the column area. Harvest at render rather
       than caching: the hidden list is server-rendered and cannot
       change under us between renders, and a stale manifest is worse
       than a re-read that costs nothing. */
    if (S.mode === 'overview') {
      S.slate = harvestSlate();
      S.root.innerHTML = appBar() + '<div class="ixcb-ovw">' + overviewHtml() + '</div>' +
                         slateSaveBar() + trayHtml();   // v0.7.5 - Save pinned at the foot
      return;
    }

    var cols = '';
    for (var i = 0; i < COLS.length; i++) {
      var col = COLS[i];
      var isC = S.collapsed[col.id];
      cols +=
        '<section class="ixcb-col ixcb-col--' + col.id + (isC ? ' ixcb-shut' : '') +
          (col.scope === 'issue' ? ' ixcb-scoped' : '') + '" data-col="' + col.id + '">' +
          (isC ? railHtml(col)
               : colHead(col, colCount(col)) +
                 '<div class="ixcb-colbody">' + colBody(col) + '</div>' +
                 /* Footer, not a child of the scrolling body — see the
                    v0.6.4 note. */
                 '') +
        '</section>';
    }
    S.root.innerHTML =
      appBar() +
      '<div class="ixcb-cols' + (S.mode === 'assemble' ? ' ixcb-focused' : '') + '">' + cols + '</div>' +
      trayHtml();
  }

  /* ═══════════════════════════════════════════
     EVENTS
     ═══════════════════════════════════════════ */

  /* ASF speaks 'realestate'; the board labels the lane 'RE'. Map at
     the boundary rather than renaming the lane — publicOpen() coerces
     an unknown assetType to 'article' WITHOUT failing, so a bad value
     here would silently open the wrong editor on the right record. */
  var ASF_TYPE = { article: 'article', ad: 'ad', event: 'event', re: 'realestate' };

  /* v0.6.14 — minimum hold. Two messages can land within a few hundred
     ms of each other (a refusal, then the in-flight write's result).
     One slot plus last-write-wins meant the first was destroyed before
     it could be read. */
  var NOTE_HOLD  = 1200;   /* untouchable once shown */
  var NOTE_DWELL = 4200;   /* full display when nothing is waiting */

  function note(msg, tone, hold) {
    if (!msg) return;
    tone = tone || 'bad';
    /* v0.7.20 - the shared rail (ix-success-toast) when it is on the
       page: errors stick until ×, successes fade, a held success
       sticks. Same sentence twice inside a second is said once. */
    if (window.IxToast && typeof window.IxToast.show === 'function') {
      var now = Date.now();
      if (note._lastMsg === msg && (now - (note._lastAt || 0)) < NOTE_HOLD) return;
      note._lastMsg = msg; note._lastAt = now;
      var variant = (tone === 'ok') ? 'ok' : 'err';
      window.IxToast.show(msg, variant, { sticky: variant === 'err' || !!hold });
      return;
    }
    /* Fallback: the app-bar span. v0.7.20 - an error holds until ×
       here too (standing rule: error toasts persist). */
    if (tone !== 'ok') hold = true;
    /* v0.7.19 - a held note stays until dismissed (×); it replaces
       whatever is up and skips the queue. For results worth reading
       twice, like where each print item landed. */
    if (hold) { note._q = []; clearTimeout(note._t); noteShow(msg, tone, true); return; }

    /* Say it once. A double-click on a refused button should not
       stutter the same sentence twice. */
    var q = note._q || (note._q = []);
    if (S.error === msg && !q.length) return;
    if (q.length && q[q.length - 1].msg === msg) return;

    var elapsed = note._shownAt ? (Date.now() - note._shownAt) : Infinity;
    if (S.error && elapsed < NOTE_HOLD) {
      q.push({ msg: msg, tone: tone });
      /* Step aside as soon as the hold is up, not at the full dwell —
         a queued message should not cost four seconds of staring. */
      clearTimeout(note._t);
      note._t = setTimeout(noteAdvance, NOTE_HOLD - elapsed);
      return;
    }
    noteShow(msg, tone);
  }

  function noteShow(msg, tone, hold) {
    S.error = msg;
    S.errorTone = tone;
    S.errorHold = !!hold;   /* v0.7.19 */
    note._shownAt = Date.now();
    renderAll();
    clearTimeout(note._t);
    if (hold) return;   /* v0.7.19 - no timer; × clears it */
    /* Dwell only when nothing is waiting. With a queue behind it, this
       message steps aside at the hold — otherwise a third message sat
       out a full dwell it had not earned. */
    var waiting = note._q && note._q.length;
    note._t = setTimeout(noteAdvance, waiting ? NOTE_HOLD : NOTE_DWELL);
  }

  function noteAdvance() {
    var q = note._q || (note._q = []);
    if (q.length) { var n = q.shift(); noteShow(n.msg, n.tone); return; }
    S.error = null; S.errorTone = null; S.errorHold = false; note._shownAt = null;
    renderAll();
  }

  function openAsset(id, type) {
    if (!window.InbxASF || typeof window.InbxASF.open !== 'function') {
      note('The asset editor is not loaded on this page.');
      return;
    }
    /* ASF refuses an empty id loudly (v1.5.11, the blank-form bug).
       Check first so the operator learns WHICH record is malformed
       rather than reading a generic editor toast. */
    if (!id || !String(id).trim()) {
      note('That record has no id — it cannot be opened. Refresh, and tell Jeff if it persists.');
      return;
    }
    var asfType = ASF_TYPE[type] || 'article';
    var params  = { mode: 'edit', assetType: asfType, tenantId: S.tenantId };
    /* Articles are keyed differently from every other type. */
    if (asfType === 'article') params.articleId = id;
    else                      params.assetId   = id;

    var ok = false;
    try { ok = window.InbxASF.open(params); } catch (err) {
      console.error(TAG, 'ASF open threw:', err);
      note('Could not open the editor.');
      return;
    }
    if (ok === false) { note('The editor declined to open that record.'); return; }

    console.log(TAG, 'opened in ASF:', asfType, id);
    watchAsfClose();
  }

  /* v0.7.17 — Link existing articles, a whole issue at once. */
  function linkableRows() {
    var out = [];
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i];
      if (r.type === 'article' && !r.builtId && r.hasId && slateBand(r) === 0) out.push(r);
    }
    return out;
  }
  function linkExistingBtn() {
    var n = linkableRows().length;
    if (!n || !allocWired()) return '';   /* v0.7.36: Create from print links through ix-content */
    return '<button type="button" class="ix-revert ixcb-linkx" data-ixcb="link-existing" ' +
           'title="Pair print items that have no article with this title\u2019s existing articles">' +
           'Link existing articles (' + n + ')</button>';
  }
  /* v0.7.51 — the drafting job, for the issue and by line item */
  function draftJobOn() { return !!(window.IxDraftJob && typeof window.IxDraftJob.start === 'function' && typeof window.IxDraftJob.itemState === 'function'); }
  function draftJobState(id) { return draftJobOn() ? window.IxDraftJob.itemState(id) : ''; }
  function draftOf(id) { return window.IxDrafts && typeof window.IxDrafts.forAlloc === 'function' ? window.IxDrafts.forAlloc(id) : null; }
  function draftableRows() { return linkableRows().filter(function (r) { return !draftOf(r.id) && !draftJobState(r.id); }); }
  function draftAllBtn() {
    if (!draftJobOn()) return '';
    var n = draftableRows().length;
    if (!n) return '';
    return '<button type="button" class="ix-revert ixcb-linkx" data-ixcb="draft-all" ' +
           'title="Draft every print item with no article and no draft yet. The drafts go to Content Library, Articles, Drafts.">' +
           'Draft items (' + n + ')</button>';
  }
  function draftRows(rows) {
    if (!rows.length) return;
    var issue = String(rows[0].issueName || '').trim();
    if (!issue) { note('These print items have no print issue name, so they cannot be drafted.'); return; }
    var ok = window.IxDraftJob.start({ issueName: issue, only: rows.map(function (r) { return r.id; }), source: 'allocator' });
    if (!ok) note('The drafting job did not start (see the console). Nothing was drafted.');
    renderAll();
  }
  function linkExisting() {
    if (!window.InbxCreateFromPrint || typeof window.InbxCreateFromPrint.linkMany !== 'function') {
      note('Link existing articles needs ta-create-from-print v1.0.3 or later on this page.'); return;
    }
    var rows = linkableRows(), linked = [];
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].builtId && S.slate[i].built === 'article') linked.push(S.slate[i].builtId);
    window.InbxCreateFromPrint.linkMany({
      rows: rows.map(function (r) { return { id: r.id, printTitle: r.name, page: r.page }; }),
      linkedIds: linked,
      issueName: (rows[0] && rows[0].issueName) || '',
      onDone: function (res) {
        var X = ledger();
        (res && res.linked || []).forEach(function (x) {
          if (X) X.confirm('slate', x.allocId, { 'asset-article': x.articleId });
        });
        if (S.view === 'board') fetchData('link-existing'); else renderAll();
      }
    });
  }

  /* v0.7.34 — Create listings and Create events, ONE RULE (Jeff, 1 Nov:
     option A). Both buttons show side by side whenever the issue has a
     stored PDF. Each module gets the issue's rows typed for it (a row
     with no stored PDF page goes at its printed page, marked
     pageGuessed) plus one "Any page" source: the page shown, read whole.
     Create listings: RE pages, then print ads. Create events: Events
     pages, then articles and print ads. */
  function issueOf(startId) {
    for (var i = 0; i < S.slate.length; i++) if (startId && S.slate[i].id === startId) return S.slate[i].issueName || '';
    for (var j = 0; j < S.slate.length; j++) if (S.slate[j].pdfUrl) return S.slate[j].issueName || '';
    return '';
  }
  function issuePdf(issueName) {
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i];
      if (r.pdfUrl && (!issueName || (r.issueName || '') === issueName)) return r;
    }
    return null;
  }
  function sourceRows(issueName, types) {
    var out = [];
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i], pg = r.pdfPage || r.page;
      if (!r.pdfUrl || !pg || types.indexOf(r.type || '') === -1 || (issueName && (r.issueName || '') !== issueName)) continue;
      out.push({ id: r.id, type: r.type, name: r.name, page: r.page, pdfPage: pg, pageGuessed: !r.pdfPage,
                 pdfUrl: r.pdfUrl, issueName: r.issueName || '', issuePages: r.issuePages || 0 });
    }
    var any = issuePdf(issueName);
    if (any) out.push({ id: 'page', type: 'page', name: 'the page shown', page: 1, pdfPage: 1, pageGuessed: false,
                        pdfUrl: any.pdfUrl, issueName: any.issueName || '', issuePages: any.issuePages || 0 });
    return out;
  }
  function listingsBtn() {
    if (!issuePdf('')) return '';
    return '<button type="button" class="ix-revert ixcb-linkx" data-ixcb="cl-open" ' +
           'title="Read the homes on a page of the magazine and create or update their RE listings">Create listings</button>';
  }
  function eventsBtn() {
    if (!issuePdf('')) return '';
    return '<button type="button" class="ix-revert ixcb-linkx" data-ixcb="ce-open" ' +
           'title="Read the events on a page of the magazine and create or update them">Create events</button>';
  }
  function openListings(startId) {
    if (!window.InbxCreateListings || typeof window.InbxCreateListings.open !== 'function') {
      note('Create listings is not loaded on this page (ta-create-listings v1.0.5).'); return;
    }
    window.InbxCreateListings.open({
      startId: startId || '',
      rows: sourceRows(issueOf(startId), ['re-page', 'print-ad']),
      onDone: function (res) { if (res && res.made) note(res.made + ' listing' + (res.made === 1 ? '' : 's') + ' created or updated.', 'ok'); }
    });
  }
  function openEvents(startId) {
    if (!window.InbxCreateEvents || typeof window.InbxCreateEvents.open !== 'function') {
      note('Create events is not loaded on this page (ta-create-events v1.0.3).'); return;
    }
    window.InbxCreateEvents.open({
      startId: startId || '',
      rows: sourceRows(issueOf(startId), ['events-page', 'article', 'print-ad']),
      onDone: function (res) { if (res && res.made) note(res.made + ' event' + (res.made === 1 ? '' : 's') + ' created or updated.', 'ok'); }
    });
  }

  /* v0.7.16 — Create from print, in place. */
  function createFromPrint(id) {
    var r = null;
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].id === id) { r = S.slate[i]; break; }
    if (!r) { note('That print item is not on the board any more. Refresh and try again.'); return; }
    if (!window.InbxCreateFromPrint || typeof window.InbxCreateFromPrint.open !== 'function') {
      note('Create from print is not loaded on this page (ta-create-from-print).'); return;
    }
    window.InbxCreateFromPrint.open({
      origin: 'allocator',
      allocation: {
        id: r.id, printTitle: r.name, byline: r.byline || '', imageCount: r.images || 0,
        section: r.section || '', page: r.page, pdfPage: r.pdfPage, pdfUrl: r.pdfUrl || '',
        issueName: r.issueName || '', issuePages: r.issuePages || 0, type: 'article'
      },
      onDone: function (res) {
        /* The link is confirmed by 103B's read-back. Record it in the
           write ledger so the row shows its check before the page's own
           list catches up (same path as every other confirmed write). */
        if (res && res.articleId) {
          var X = ledger();
          if (X) X.confirm('slate', r.id, { 'asset-article': res.articleId });
        }
        if (res && res.msg) note(res.msg, 'ok');
        if (S.view === 'board') fetchData('cfp-done'); else renderAll();
      }
    });
  }

  /* Refetch when the overlay closes, so an asset edited in ASF is
     current in the lane the operator returns to. Pattern from
     ta-intake-manager v2.1.0; capped so a stuck overlay cannot leave
     a timer running forever. */
  function watchAsfClose() {
    if (typeof window.InbxASF.isOpen !== 'function') return;
    clearInterval(watchAsfClose._iv);
    var waited = 0;
    watchAsfClose._iv = setInterval(function () {
      waited += 600;
      if (!window.InbxASF.isOpen()) {
        clearInterval(watchAsfClose._iv);
        if (S.view === 'board') fetchData('asf-closed');
        return;
      }
      if (waited > 300000) clearInterval(watchAsfClose._iv);   // 5 min
    }, 600);
  }

  /* ═══════════════════════════════════════════
     PLACEMENT — the two-post flow from content-library v1.0.61.
     Keys copied verbatim; do not re-derive them.
     ═══════════════════════════════════════════ */

  var ASSET_TYPE_PARAM = { article: 'article', ad: 'ad', event: 'event', re: 'realestate' };

  /* NL-BLOCKS reference slug per asset type. 124 v3.0 writes ONE
     computed key rather than all five with four empty strings — an
     empty string is not a valid ItemRef and fails the create — so the
     client is the single place this mapping lives. Note the keys are
     the RAW type, not ASSET_TYPE_PARAM's value ('re', not
     'realestate'). */
  var ASSET_FIELD = {
    article: 'asset-article',
    ad:      'asset-ad',
    event:   'asset-event',
    re:      'asset-re'
  };
  var UNPLACED_BASE = 900;   /* HC-CL-UNPLACED sentinel — same as content-library */

  function armAsset(id, type, name) {
    if (!id) { note('That record has no id and cannot be placed.'); return; }
    /* v0.7.19 - "Place here" is retired; v0.7.24 - placeArmed is gone.
       Say where placing lives now. */
    note('Placing moved: in Overview, tick a plan on the print item\u2019s row and Save. ' +
         'If the item already has its article, the tile fills with both.', 'ok');
  }

  /* v0.7.39 - the Scenario 124 batch helpers (BATCH WRITE CONTRACT: newBatchId,
     batchUrl, chunkOps, runChunks, diffResults, writeBatch) are deleted. Nothing has called them since v0.7.37. */

  /* v0.7.35 - MAKE "ACCEPTED". A Make webhook answers the bare word
     "Accepted" when it queued the request instead of running it, and
     HTTP 410 under load. Neither is JSON. */
  var MAKE_RETRY_MS = 2500;   /* HC-P-CB735-1: pause before the one read retry */
  function makeQueued(status, text) { return /^\s*accepted\s*$/i.test(String(text || '')); }
  function makeQueuedSentence(who) { return 'Make queued this instead of running it: ' + who + ' is busy or switched off.'; }
  function makeWho(url) {
    var c = cfg() || {};
    if (url && url === c.makeBlockWriter) return 'Scenario 124 (Block Writer)';
    if (url && url === c.makeSlateWriter) return 'Scenario 103B (Allocations Writer)';
    if (url && contentUrl() && url.indexOf(contentUrl()) === 0) return 'ix-content';   /* v0.7.36 */
    return 'The Make scenario';
  }
  /* Reads only. A read is safe to send twice, so a queued or 410 answer
     gets one retry after a pause. Resolves the parsed JSON. */
  function readMake(url, init, who) {
    function once() {
      return fetch(url, init).then(function (res) {
        return res.text().then(function (t) { return { res: res, t: t }; });
      });
    }
    return once().then(function (a) {
      if (!makeQueued(a.res.status, a.t) && a.res.status !== 410) return a;
      log('make-retry', who + ' answered ' + (a.res.status === 410 ? '410' : '"Accepted"') + '; retrying once');
      return new Promise(function (ok) { setTimeout(ok, MAKE_RETRY_MS); }).then(once);
    }).then(function (a) {
      if (makeQueued(a.res.status, a.t) || a.res.status === 410)
        throw new Error(makeQueuedSentence(who) + ' Nothing was loaded. Reload the page in a minute.');
      if (!a.res.ok) throw new Error(who + ' returned ' + a.res.status);
      try { return JSON.parse(a.t); }
      catch (e) { throw new Error(who + ' answered with something that is not data: \u201c' + String(a.t).slice(0, 60) + '\u201d'); }
    });
  }
  /* ═══════════════════════════════════════════
     v0.7.36 - ALLOCATIONS WRITES THROUGH ix-content
     POST {contentUrl}/allocations/batch, JSON, signed with the staff
     member's Memberstack token. Answers { pass, fail } like writeBatch.
     kinds: 'save'   { id, plansJson, disposition, type? }  -> update
            'attach' { id, pdfUrl }                         -> update
            'remove' { id }                                 -> remove
     ═══════════════════════════════════════════ */
  var ALLOC_BATCH_MAX = 50;   /* HC-P-CB736-1: ix-content's BATCH_MAX */
  function contentUrl() { var c = cfg() || {}; return String(c.contentUrl || '').replace(/\/+$/, ''); }
  function allocWired() { return !!contentUrl(); }
  function memberToken() {
    var ms = window.$memberstackDom;
    if (!ms || typeof ms.getMemberCookie !== 'function') return Promise.reject(new Error('Memberstack is not on this page, so the save cannot be signed.'));
    return Promise.resolve(ms.getMemberCookie()).then(function (t) {
      if (!t) throw new Error('You are not signed in to Memberstack, so the save cannot be signed. Sign in and try again.');
      return t;
    });
  }
  function keyOf(v) { return String(v == null ? '' : v).trim().toLowerCase().replace(/[\s_]+/g, '-'); }
  function noteVersions(rows) {
    (rows || []).forEach(function (x) { if (x && x.id && Number.isInteger(x.version)) S.ver[x.id] = x.version; });
  }
  /* Quiet: a read, not a submission, so no progress card (ix-progress v1.0.4 ixQuiet). */
  function loadVersions() {
    var u = contentUrl(), ta = tenantId();
    if (!u || !ta) return Promise.resolve(false);
    return memberToken().then(function (t) {
      return fetch(u + '/allocations?taId=' + encodeURIComponent(ta) + '&archived=1',
        { headers: { Authorization: 'Bearer ' + t }, ixQuiet: true, credentials: 'omit' });
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status));
        noteVersions(j.rows); S.verLoaded = true;
        log('versions', (j.rows || []).length);
        return true;
      });
    }).catch(function (e) { console.warn(TAG, 'row versions not loaded:', (e && e.message) || e); return false; });
  }
  function allocOpOf(kind, op) {
    if (kind === 'remove') return { op: 'remove', id: op.id, version: S.ver[op.id] };
    var f = {};
    if (kind === 'attach') f['print-pdf-url'] = op.pdfUrl;
    else if (kind === 'join') { f['name'] = op.name; f['image-count'] = op.images; }   /* v0.7.57 */
    else {
      var ids = []; try { ids = JSON.parse(op.plansJson) || []; } catch (e) { ids = []; }
      f['publication-plans'] = ids;
      f['disposition'] = op.disposition || 'undecided';
      if (op.type) f['type'] = op.type;
    }
    return { op: 'update', id: op.id, version: S.ver[op.id], fields: f };
  }
  /* TOAST-TRUTH: the reply is the row as stored. Compare what was sent. */
  function allocBad(kind, op, row) {
    var bad = [];
    if (!row) return ['no row came back'];
    if (kind === 'remove') { if (!row.removed) bad.push('not removed'); return bad; }
    if (kind === 'attach') { if (String((row.fields || {})['print-pdf-url'] || '') !== String(op.pdfUrl)) bad.push('print-pdf-url'); return bad; }
    if (kind === 'join') {   /* v0.7.57 */
      if (String((row.fields || {}).name || '') !== op.name) bad.push('name');
      if (Number((row.fields || {})['image-count'] || 0) !== op.images) bad.push('image-count');
      return bad;
    }
    var ids = []; try { ids = JSON.parse(op.plansJson) || []; } catch (e) { ids = []; }
    if ((row.plans || []).slice().sort().join(',') !== ids.slice().sort().join(',')) bad.push('publication-plans');
    if (keyOf((row.labels || {}).disposition) !== keyOf(op.disposition || 'undecided')) bad.push('disposition');
    if (op.type && keyOf((row.labels || {}).type) !== keyOf(op.type)) bad.push('type');
    return bad;
  }
  function writeAlloc(kind, ops, labelOf) {
    var u = contentUrl(), ta = tenantId();
    if (!u) return Promise.reject(new Error('TA_CONFIG.contentUrl (ix-content) is not configured. Nothing was sent.'));
    if (!ta) return Promise.reject(new Error('TA_CONFIG.taItemId is missing, so the title is not known. Nothing was sent.'));
    var missing = function () { return ops.filter(function (o) { return !Number.isInteger(S.ver[o.id]); }); };
    var ready = missing().length ? loadVersions() : Promise.resolve(true);
    return ready.then(function () {
      var still = missing();
      if (still.length) throw new Error('Cannot save \u2014 ix-content has no version for ' +
        still.map(function (o, k) { return '\u201c' + (labelOf ? labelOf(o, k) : o.id) + '\u201d'; }).join(', ') +
        '. Reload the page. Nothing was sent.');
      return memberToken();
    }).then(function (token) {
      var chunks = [];
      for (var i = 0; i < ops.length; i += ALLOC_BATCH_MAX) chunks.push(ops.slice(i, i + ALLOC_BATCH_MAX));
      var pass = [], fail = [], base = 0, stop = '';
      return chunks.reduce(function (chain, ch) {
        return chain.then(function () {
          var from = base; base += ch.length;
          if (stop) { ch.forEach(function (o, k) { fail.push({ i: from + k, label: labelOf ? labelOf(o, from + k) : o.id, why: 'not sent: ' + stop }); }); return; }
          return fetch(u + '/allocations/batch', {
            method: 'POST', credentials: 'omit',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ taId: ta, ops: ch.map(function (o) { return allocOpOf(kind, o); }) }),
            ixLabel: kind === 'attach' ? 'Attach PDF' : kind === 'remove' ? 'Remove print item' : kind === 'join' ? 'Join print items' : 'Save print items'
          }).then(function (r) {
            return r.text().then(function (t) {
              var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
              if (!j || !Array.isArray(j.results)) throw new Error((j && j.error) || ('ix-content answered HTTP ' + r.status + ' with no results. Reload before trying again.'));
              j.results.forEach(function (res) {
                var k = Number(res.i), o = ch[k], lbl = labelOf ? labelOf(o, from + k) : o.id;
                if (res.row) noteVersions([res.row]);
                if (res.stale) { fail.push({ i: from + k, label: lbl, why: 'changed since this page loaded it; reload the page' }); return; }
                if (!res.ok) { fail.push({ i: from + k, label: lbl, why: res.error || 'not saved' }); return; }
                var bad = allocBad(kind, o, res.row);
                if (bad.length) fail.push({ i: from + k, label: lbl, why: 'did not store ' + bad.join(', ') });
                else pass.push({ i: from + k, label: lbl, id: res.id });
              });
              if (!j.ok) stop = 'an earlier part of this save failed';
            });
          });
        });
      }, Promise.resolve()).then(function () { return { pass: pass, fail: fail }; });
    });
  }

  /* v0.7.37 - NL-BLOCKS writes through ix-content POST /nl-blocks/batch
     (the route the Picker and Layout use). ops are ix-content ops:
       { op:'create', fields } | { op:'update', id, version, fields } | { op:'delete', id, version }
     Resolves { pass:[{ i, id, row }], fail:[{ i, why }] }; rejects only when
     nothing could be sent. TOAST-TRUTH: an op passes only when ix-content
     stored every field sent (the row it echoes). */
  function nlbStoredBad(fields, row) {
    if (!row) return ['no row came back'];
    var got = row.fields || {}, bad = [];
    Object.keys(fields || {}).forEach(function (k) {
      var a = fields[k], b = got[k];
      var ea = a == null || a === '', eb = b == null || b === '';
      if (ea && eb) return;
      if (ea !== eb) { bad.push(k); return; }
      if (typeof a === 'number' || typeof b === 'number') { if (Number(a) !== Number(b)) bad.push(k); return; }
      if (String(a) !== String(b)) bad.push(k);
    });
    return bad;
  }
  function nlbWrite(ops, ixLabel) {
    var u = contentUrl(), ta = tenantId();
    if (!ops.length) return Promise.resolve({ pass: [], fail: [] });
    if (!u) return Promise.reject(new Error('TA_CONFIG.contentUrl (ix-content) is not configured. Nothing was sent'));
    if (!ta) return Promise.reject(new Error('TA_CONFIG.taItemId is missing, so the title is not known. Nothing was sent'));
    if (ops.length > ALLOC_BATCH_MAX) return Promise.reject(new Error('more than ' + ALLOC_BATCH_MAX + ' tiles in one save. Nothing was sent'));
    var noVer = ops.filter(function (o) { return o.op !== 'create' && !Number.isInteger(o.version); });
    if (noVer.length) return Promise.reject(new Error('ix-content has no version for ' + noVer.length + ' tile' + (noVer.length === 1 ? '' : 's') + '; reload the page. Nothing was sent'));
    return memberToken().then(function (token) {
      return fetch(u + '/nl-blocks/batch', {
        method: 'POST', credentials: 'omit',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ taId: ta, ops: ops }),
        ixLabel: ixLabel || 'Save tiles'
      });
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!j) throw new Error('ix-content answered HTTP ' + r.status + ' with no reply. Reload before trying again');
        var pass = [], fail = [], seen = {};
        (Array.isArray(j.results) ? j.results : []).forEach(function (res) {
          var i = Number(res.i), o = ops[i];
          if (!o) return;
          seen[i] = 1;
          if (res.row && Number.isInteger(res.row.version)) NLB.ver[res.row.id] = res.row.version;
          if (res.stale) { fail.push({ i: i, why: 'the tile changed since this page read it; reload the page' }); return; }
          if (!res.ok) { fail.push({ i: i, why: res.error || j.error || 'not saved' }); return; }
          if (o.op === 'delete') { delete NLB.ver[o.id]; pass.push({ i: i, id: res.id || o.id, row: null }); return; }
          var bad = nlbStoredBad(o.fields, res.row);
          if (bad.length) fail.push({ i: i, why: 'ix-content did not store ' + bad.join(', ') });
          else pass.push({ i: i, id: res.id || (res.row && res.row.id) || o.id, row: res.row });
        });
        ops.forEach(function (o, i) { if (!seen[i]) fail.push({ i: i, why: j.error || ('ix-content answered HTTP ' + r.status + ' with no result for it') }); });
        return { pass: pass, fail: fail };
      });
    });
  }

  /* Mixed results are a FAILURE, not a partial success. The operator
     pressed one button; if six of eight landed the plan is in a state
     they did not ask for and must see. */
  function toastBatch(r, verb, whenClean, hold) {
    if (!r.fail.length) { note(whenClean, 'ok', hold); return true; }   /* hold v0.7.19 */
    var names = r.fail.map(function (f) { return '\u201c' + f.label + '\u201d (' + f.why + ')'; });
    if (!r.pass.length) note('Nothing was ' + verb + '. ' + names.join('; '));
    else note(r.pass.length + ' ' + verb + ', but ' + r.fail.length +
              ' failed: ' + names.join('; '));
    return false;
  }

  /* D-CVS-7 — plain language, context-launched, so nobody leaves the
     board to make a component. Each entry hands off to the tool that
     already owns that job. */
  var CREATORS = [
    { l: 'Transcribe Text',       ev: 'std:panel:transcriber' },
    { l: 'Generate an Image',     ev: 'std:panel:generate' },
    { l: 'Reformat an Ad',        ev: 'std:panel:generator' },
    { l: 'Upscale a Small Image', ev: 'std:panel:converter', tool: 'upscale' }
  ];

  function openCreators(anchor) {
    var old = document.querySelector('.ixcb-menu');
    if (old) { old.remove(); return; }
    var m = document.createElement('div');
    m.className = 'ixcb-menu';
    m.innerHTML = CREATORS.map(function (c, i) {
      return '<button type="button" data-ixcb="creator" data-i="' + i + '">' + esc(c.l) + '</button>';
    }).join('');
    document.body.appendChild(m);
    var r = anchor.getBoundingClientRect();
    m.style.top  = (r.bottom + 6 + window.scrollY) + 'px';
    m.style.left = (r.left + window.scrollX) + 'px';
  }

  function onClick(e) {
    /* v0.7.4 - a click outside an open Assign list closes it. Clicks
       inside it, or on a list's own button, are left to the actions. */
    if (S.slatePop && S.root && e.target.closest &&
        !e.target.closest('.ixcb-pop, [data-ixcb="slate-pop"]')) {
      S.slatePop = null;
      var openCell = S.root.querySelector('.ixcb-asn--open');
      if (openCell) openCell.classList.remove('ixcb-asn--open');
    }
    var t = e.target.closest && e.target.closest('[data-ixcb]');
    if (!t) return;
    var act = t.getAttribute('data-ixcb');
    if (act === 'to-board' || act === 'to-legacy') return;   // onSwitchClick owns these
    if (!S.root || !S.root.contains(t)) return;
    if (act === 'collapse' || act === 'expand') {
      toggleCollapse(t.getAttribute('data-col'));
      return;
    }
    if (act === 'mode') { setMode(t.getAttribute('data-v')); return; }
    if (act === 'label-cancel') { S.labelDraft = null; renderAll(); return; }
    /* v0.7.1 - B-3 viewer and attach */
    if (act === 'open-page')     { openPage(parseInt(t.getAttribute('data-p'), 10) || 1); return; }
    if (act === 'view-mag')      { openPage(1); return; }
    if (act === 'pdf-ok')        { setPdfOk(firstOf('source'), firstOf('pdfUrl')); renderAll(); return; }
    if (act === 'attach-replace') { var cur = firstOf('pdfUrl');
                                    S.attach = { value: cur, orig: cur, saving: false }; renderAll();
                                    var ri = S.root.querySelector('[data-ixcb-attach]'); if (ri) { ri.focus(); ri.select(); } return; }
    if (act === 'attach-open')   { S.attach = { value: '', orig: '', saving: false }; renderAll();
                                   var ai = S.root.querySelector('[data-ixcb-attach]'); if (ai) ai.focus(); return; }
    if (act === 'attach-cancel') { S.attach = null; renderAll(); return; }
    if (act === 'attach-save')   { attachSave(); return; }
    if (act === 'gate-reset')   { S.gate = {}; renderAll(); return; }
    if (act === 'slate-filter') {
      var f = t.getAttribute('data-v') || 'all';
      /* Click the live chip to clear, same gesture as the placement
         codes in the Asset Library. */
      S.slateFilter = (S.slateFilter === f) ? 'all' : f;
      renderAll(); return;
    }
    /* ── Manifest table (v0.6.25) ── */
    if (act === 'slate-pop') {
      var sid = t.getAttribute('data-id'), skind = t.getAttribute('data-kind');
      S.slatePop = (S.slatePop && S.slatePop.id === sid && S.slatePop.kind === skind)
        ? null : { id: sid, kind: skind };
      renderAll(); return;
    }
    if (act === 'slate-close') { S.slatePop = null; renderAll(); return; }
    if (act === 'slate-hidden') { S.slateHiddenOpen = !S.slateHiddenOpen; renderAll(); return; }
    if (act === 'slate-done') { S.slateDoneOpen = !S.slateDoneOpen; renderAll(); return; }   /* v0.7.46 */
    if (act === 'slate-revert') {
      var rid = t.getAttribute('data-id'), rk = t.getAttribute('data-kind');
      var re2 = S.slateEdits[rid];
      if (re2) {
        if (rk === 'iss') delete re2.plans;
        else if (rk === 'typ') delete re2.type;
        else delete re2.disp;
        editClean(rid);
      }
      S.slatePop = null; renderAll(); return;
    }
    if (act === 'slate-cancel') { S.slateEdits = {}; S.slatePop = null; renderAll(); return; }
    if (act === 'slate-pick-cancel') { S.slatePick = {}; S.slateSendTo = ''; renderAll(); return; }   /* v0.7.49 */
    if (act === 'slate-pick-add')    { slatePickAdd(); return; }                                       /* v0.7.49 */
    if (act === 'slate-del')    { S.slateDel = t.getAttribute('data-id'); S.slatePop = null; renderAll(); return; }
    if (act === 'slate-del-no') {
      /* Backdrop and Cancel share this action; the dialog itself is
         data-ixcb="noop" so a click inside does not close it. */
      S.slateDel = null; renderAll(); return;
    }
    if (act === 'slate-del-yes') { slateDelete(S.slateDel); return; }
    if (act === 'slate-save')    { slateSave(); return; }

    if (act === 'refresh') { S.plans = readPlans(); loadPlanMeta(true); fetchData('manual'); return; }
    if (act === 'wk-retry') { loadPlanMeta(true); return; }   /* v0.7.14 */

    if (act === 'new')     { openCreators(t); return; }
    if (act === 'creator') {
      var c = CREATORS[parseInt(t.getAttribute('data-i'), 10)];
      var mm = document.querySelector('.ixcb-menu'); if (mm) mm.remove();
      if (!c) return;
      /* The tools live in Studio and self-mount on their own events.
         Switching views is honest about that rather than pretending
         the tool runs here — until each tool grows an overlay mount,
         this is the truthful handoff. */
      try { window.dispatchEvent(new CustomEvent(c.ev, { detail: { initialTool: c.tool || null } })); }
      catch (err) {}
      setView('legacy');
      return;
    }
    if (act === 'drop')    { openDrop(t, t.getAttribute('data-lane')); return; }
    if (act === 'dropset') {
      var dl = t.getAttribute('data-lane'), dv = t.getAttribute('data-v');
      var mx = document.querySelector('.ixcb-menu'); if (mx) mx.remove();
      if (dl === 'components') S.status = dv;
      else S.typeFilter = (dv === 'all') ? '' : dv;
      persist(); renderAll(); return;
    }
    if (act === 'noop')       { return; }   /* plain link, let it through */
    if (act === 'showlocked') { S.showLocked = !S.showLocked; persist(); renderAll(); return; }
    if (act === 'preview') {
      e.stopPropagation();
      var pid2 = t.getAttribute('data-id'), pty = t.getAttribute('data-type');
      var found = null;
      assets().forEach(function (a) { if ((a.rec.id || '') === pid2) found = a; });
      if (found) previewAsset(found.rec, pty);
      return;
    }
    if (act === 'status') { S.status = t.getAttribute('data-v'); persist(); renderAll(); return; }
    if (act === 'group') {
      var gk = t.getAttribute('data-id');
      var groups = components(), idx = -1;
      for (var i = 0; i < groups.length; i++) if (groups[i].key === gk) idx = i;
      var cur = S.shutGroups.hasOwnProperty(gk) ? S.shutGroups[gk] : (idx > 1);
      S.shutGroups[gk] = !cur;
      renderAll(); return;
    }
    if (act === 'peek') {
      e.stopPropagation();   /* peek must not also select the bundle */
      var bid = t.getAttribute('data-id');
      S.openBundles[bid] = !S.openBundles[bid];
      renderAll(); return;
    }
    if (act === 'pick') {
      var pid = t.getAttribute('data-id');
      if (S.picked[pid]) delete S.picked[pid]; else S.picked[pid] = true;
      renderAll(); return;
    }
    if (act === 'pickbundle') {
      /* One tap takes every AVAILABLE member. Attached rows are left
         alone — they already belong to something. */
      var bid2 = t.getAttribute('data-id'), grps = components(), bun = null;
      for (var g2 = 0; g2 < grps.length; g2++)
        for (var b2 = 0; b2 < grps[g2].bundleList.length; b2++)
          if (grps[g2].bundleList[b2].id === bid2) bun = grps[g2].bundleList[b2];
      if (!bun) return;
      var live = bun.items.filter(function (m) { return !isAttached(m.fieldData || {}); });
      var allOn = live.length > 0 && live.every(function (m) { return S.picked[m.id || '']; });
      live.forEach(function (m) {
        if (allOn) delete S.picked[m.id]; else S.picked[m.id] = true;
      });
      renderAll(); return;
    }
    if (act === 'unpick') { S.picked = {}; renderAll(); return; }
    if (act === 'create') {
      var sel = Object.keys(S.picked).filter(function (k) { return S.picked[k]; });
      if (!sel.length) return;
      if (!window.InbxASF || typeof window.InbxASF.open !== 'function') {
        note('The asset editor is not loaded on this page.'); return;
      }
      /* D-CVS-2 again: ASF owns creation. The board resolves the
         selection into the shape ta-intake-manager v3.0.1 established
         and hands off — it does not create anything itself. */
      var picked = [], all = components();
      all.forEach(function (g) {
        g.loose.forEach(function (m) { if (S.picked[m.id]) picked.push(m); });
        g.bundleList.forEach(function (b) { b.items.forEach(function (m) { if (S.picked[m.id]) picked.push(m); }); });
      });
      var prefilledMedia = picked.map(function (m) {
        var fd = m.fieldData || {};
        return { id: m.id, mediaType: mediaTypeOf(fd),
                 imageUrl: fd['image-url'] || '', htmlContent: fd['html-content'] || '' };
      });
      try {
        window.InbxASF.open({
          mode: 'create', assetType: 'article',
          prefilledMediaIds: sel, prefilledMedia: prefilledMedia,
          tenantId: S.tenantId
        });
        S.picked = {};
        renderAll();
        watchAsfClose();
      } catch (err) {
        console.error(TAG, 'ASF create threw:', err);
        note('Could not open the editor.');
      }
      return;
    }
    if (act === 'arm') {
      armAsset(t.getAttribute('data-id'), t.getAttribute('data-type'), t.getAttribute('data-name'));
      return;
    }
    if (act === 'note-x') { clearTimeout(note._t); noteAdvance(); return; }   /* v0.7.19 */
    if (act === 'link-existing') { e.stopPropagation(); linkExisting(); return; }   /* v0.7.17 */
    if (act === 'cl-open') { e.stopPropagation(); openListings(t.getAttribute('data-id') || ''); return; }   /* v0.7.29 */
    if (act === 'ce-open') { e.stopPropagation(); openEvents(t.getAttribute('data-id') || ''); return; }     /* v0.7.32 */
    if (act === 'join-ask') { e.stopPropagation(); S.join = { id: t.getAttribute('data-id'), phase: 'ask' }; renderAll(); return; }   /* v0.7.57 */
    if (act === 'join-no')  { e.stopPropagation(); S.join = null; renderAll(); return; }
    if (act === 'join-yes') { e.stopPropagation(); if (!S.slateSaving) joinRun(t.getAttribute('data-id')); return; }
    if (act === 'join-not') {
      e.stopPropagation();
      var np = notPairs(); np[t.getAttribute('data-a') + '|' + t.getAttribute('data-b')] = 1;
      try { localStorage.setItem(NOT_KEY, JSON.stringify(np)); } catch (x0) {}
      renderAll(); return;
    }
    if (act === 'draft-all') { e.stopPropagation(); draftRows(draftableRows()); return; }   /* v0.7.51 */
    if (act === 'draft-one') {   /* v0.7.51 */
      e.stopPropagation();
      var did = t.getAttribute('data-id'), dr0 = null;
      for (var di = 0; di < S.slate.length; di++) if (S.slate[di].id === did) { dr0 = S.slate[di]; break; }
      if (dr0) draftRows([dr0]);
      return;
    }
    if (act === 'draft-open') {   /* v0.7.51 */
      e.stopPropagation();
      if (window.IxDrafts && typeof window.IxDrafts.open === 'function') window.IxDrafts.open(t.getAttribute('data-did'));
      else note('ix-drafts v1.0.2 is not on this page, so the draft cannot open here.');
      return;
    }
    if (act === 'cfp-create') {   /* v0.7.16 */
      e.stopPropagation();
      createFromPrint(t.getAttribute('data-id'));
      return;
    }
    if (act === 'open-asset') {
      e.stopPropagation();   /* the Edit link sits inside an armable row */
      openAsset(t.getAttribute('data-id'), t.getAttribute('data-type'));
      return;
    }
    /* Retained only as a stable entry point; the tile grid that
       emitted it is gone. */
    if (act === 'open-component') {
      /* A MEDIA row is not an asset and has no ASF edit surface.
         Saying so beats doing nothing, which reads as a broken click. */
      note('Components open when the component lane gets its behaviour. Use Assets to edit a record.');
      return;
    }
    if (act === 'panel') {
      var pl = t.getAttribute('data-lane'), pv = t.getAttribute('data-v');
      /* Toggle: the same icon closes what it opened. One panel per
         lane, so opening another replaces rather than stacks. */
      S.open[pl] = (S.open[pl] === pv) ? '' : pv;
      persist();
      renderAll();
      if (S.open[pl] === 'q' && S.root) {
        var box = S.root.querySelector('.ixcb-col--' + pl + ' .ix-picker-input');
        if (box) { try { box.focus(); box.setSelectionRange(box.value.length, box.value.length); } catch (e) {} }
      }
      return;
    }
    if (act === 'sort') {
      var lane = t.getAttribute('data-lane');
      S.sort[lane] = t.getAttribute('data-v');
      persist(); renderAll(); return;
    }
    if (act === 'type') {
      S.typeFilter = t.getAttribute('data-v') || '';
      persist(); renderAll(); return;
    }
    if (act === 'clearall') {
      var cl = t.getAttribute('data-lane');
      S.q[cl] = '';
      if (cl === 'assets') S.typeFilter = '';
      persist(); renderAll(); return;
    }
    if (act === 'clearq') {
      var l = t.getAttribute('data-lane');
      S.q[l] = '';
      persist(); renderAll(); return;
    }
  }

  /* Search input. Debounced so a fast typist does not re-filter on
     every character, and scoped to one lane so focus survives. */
  var _qTimer = null;
  /* Manifest pickers. Checkboxes carry data-ixcb-opt (issue assignment,
     many per row); radios carry data-ixcb-radio (type and status, one
     each). Both write to S.slateEdits and drop the key when the value
     returns to what is stored, so the gold border always means a real
     difference. */
  function onSlateChange(e) {
    var el = e.target;
    if (!el || !el.getAttribute || !S.root || !S.root.contains(el)) return;

    /* v0.7.49 - tick a row for Add to plan; choose the plan */
    var pkId = el.getAttribute('data-ixcb-pick');
    if (pkId) { if (el.checked) S.slatePick[pkId] = 1; else delete S.slatePick[pkId]; renderAll(); return; }
    if (el.hasAttribute && el.hasAttribute('data-ixcb-sendto')) { S.slateSendTo = el.value || ''; renderAll(); return; }

    var cbId = el.getAttribute('data-ixcb-opt');
    if (cbId) {
      var row = null;
      for (var i = 0; i < S.slate.length; i++) if (S.slate[i].id === cbId) row = S.slate[i];
      if (!row) return;
      var stored = [];
      for (var j = 0; j < row.plans.length; j++) if (row.plans[j].id) stored.push(row.plans[j].id);
      var cur = rowPlans(row).slice();
      var pid = el.getAttribute('data-pid'), k = cur.indexOf(pid);
      /* v0.7.13 - never untick a plan whose PubPlan has it in a tile.
         v0.7.22 - unless this row placed that tile (NLB.byAlloc): then
         the untick is live and Save takes print item and article back
         (v0.7.19). Same test as the popover render (v0.7.21). */
      if (!el.checked && k > -1 && tileClaim(row, pid) === 'article') {   /* v0.7.24 - one test; v0.7.25 any article */
        el.checked = true; note(RT3_WHY); renderAll(); return;
      }
      /* v0.7.14 - a locked (or not yet known) plan never changes, and a
         row that cannot take a plan never gains one. */
      if (!planChangeable(pid)) {
        el.checked = k > -1;
        note(planLocked(pid) === true ? 'That plan is locked. Nothing on it can change.' : (wkStatusText() || 'Checking which plans are locked\u2026'));
        renderAll(); return;
      }
      if (el.checked && k < 0 && assignBlock(row)) {
        el.checked = false; note(assignBlock(row).long); renderAll(); return;
      }
      if (el.checked) { if (k < 0) cur.push(pid); }
      else if (k > -1) cur.splice(k, 1);
      if (cur.slice().sort().join() === stored.slice().sort().join()) {
        var e1 = S.slateEdits[cbId]; if (e1) { delete e1.plans; editClean(cbId); }
      } else {
        editOn(cbId).plans = cur;
      }
      renderAll(); return;
    }

    /* Two checkboxes, mutually exclusive in effect. Unticking returns
       the row to the live band. Allocation is NOT cleared — parking
       holds the ticks so unparking restores the row exactly. */
    var tId = el.getAttribute('data-ixcb-term');
    if (tId) {
      var rowT = null;
      for (var z = 0; z < S.slate.length; z++) if (S.slate[z].id === tId) rowT = S.slate[z];
      if (!rowT) return;
      var v = el.getAttribute('data-v');
      var next = el.checked ? v : '';
      var stored = rowT.disp || 'undecided';
      var eT = S.slateEdits[tId];
      if (next === stored || (!next && stored === 'undecided')) {
        if (eT) { delete eT.disp; editClean(tId); }
      } else {
        editOn(tId).disp = next || 'undecided';
      }
      renderAll(); return;
    }

    var rId = el.getAttribute('data-ixcb-radio');
    if (rId) {
      var row2 = null;
      for (var m = 0; m < S.slate.length; m++) if (S.slate[m].id === rId) row2 = S.slate[m];
      if (!row2) return;
      var kind = el.getAttribute('data-rk'), val = el.getAttribute('data-rv');
      /* v0.7.14 - a row in a locked plan keeps its type. */
      if (kind === 'typ' && typeFrozen(row2)) { note(typeFrozen(row2)); renderAll(); return; }
      var was = (kind === 'typ') ? (row2.type || '') : (row2.disp || 'undecided');
      var e2 = S.slateEdits[rId];
      if (val === was) {
        if (e2) { delete e2[kind === 'typ' ? 'type' : 'disp']; editClean(rId); }
      } else {
        editOn(rId)[kind === 'typ' ? 'type' : 'disp'] = val;
      }
      renderAll(); return;
    }
  }

  /* ── Save ──
     One batch through the same writeBatch/diffResults path Place uses,
     so TOAST-TRUTH holds: the toast reports what the scenario echoed
     back, not that the request was sent. Derived status is written
     alongside the assignment because the stored field must agree with
     what the surface shows. */
  /* v0.6.41 - write the landed values back onto the in-memory row, so
     the board shows what it just saved. Mirrors exactly the keys
     slateSave() sends and nothing else: a key 103B was not given is a
     field 103B did not touch. */
  function applySavedOp(op) {
    var r = null;
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].id === op.id) r = S.slate[i];
    if (!r) return;

    var ids = [];
    try { ids = JSON.parse(op.plansJson) || []; } catch (e) { ids = []; }
    var next = [];
    for (var j = 0; j < ids.length; j++) {
      var rec = planRec(ids[j]);
      next.push({ id: ids[j], label: rec ? planLabel(rec) : ids[j] });
    }
    r.plans = next;

    /* rowDisp() sends the DERIVED value, which is what the CMS now
       holds. Storing it raw keeps rowDispRaw() and the CMS in step. */
    r.disp = (op.disposition || 'undecided').toLowerCase();

    if (op.type) r.type = op.type;
  }

  function slateSave() {
    if (S.slateSaving) return;
    S.slatePop = null;   // v0.7.4 - Save closes an open Assign list
    var c = cfg() || {};
    if (!allocWired()) { note('Cannot save \u2014 TA_CONFIG.contentUrl (ix-content) is not configured.'); return; }   /* v0.7.36 */

    /* v0.7.14 - refuse the whole Save, out loud, if any change touches a
       plan that is locked or whose lock is not known. The controls
       already prevent it; this is the wall a stale render hits. */
    for (var g0 = 0; g0 < S.slate.length; g0++) {
      var rg = S.slate[g0], eg = edit(rg.id);
      if (!eg) continue;
      var before = shownPlanIds(rg), after = rowPlans(rg), bad = null;   /* v0.7.38: what the row showed */
      for (var g1 = 0; g1 < after.length && !bad; g1++)
        if (before.indexOf(after[g1]) < 0 && !planChangeable(after[g1])) bad = after[g1];
      for (var g2 = 0; g2 < before.length && !bad; g2++)
        if (after.indexOf(before[g2]) < 0 && !planChangeable(before[g2])) bad = before[g2];
      if (bad) {
        note('Cannot save \u2014 \u201c' + rg.name + '\u201d changes ' + (planNameOf(bad) || 'a plan') + ', which is ' +
             (planLocked(bad) === true ? 'locked' : 'not known to be unlocked yet') + '. Nothing was sent.');
        return;
      }
      if (eg.type && typeFrozen(rg)) {
        note('Cannot save \u2014 \u201c' + rg.name + '\u201d: ' + typeFrozen(rg) + ' Nothing was sent.');
        return;
      }
      if (rowPlans(rg).length && assignBlock(rg) && after.some(function (x) { return before.indexOf(x) < 0; })) {
        note('Cannot save \u2014 \u201c' + rg.name + '\u201d: ' + assignBlock(rg).long + ' Nothing was sent.');
        return;
      }
    }

    var ops = [], labels = {}, looseDels = [], tileWork = [];   /* v0.7.13; tileWork v0.7.18 */
    for (var i = 0; i < S.slate.length; i++) {
      var r = S.slate[i];
      if (!rowDirty(r)) continue;
      if (!r.hasId) {
        note('\u201c' + r.name + '\u201d has no self-slate-item-id and cannot be written. ' +
             'Backfill self-slate-item-id before saving.');
        return;
      }
      labels[r.id] = r.name;
      var pl = rowPlans(r);
      /* v0.7.13 - a plan unticked while the article sits on it as a loose
         (rail) row: that row goes too, after 103B lands, or v0.7.11 would
         read the plan straight back onto the row. */
      var had = placedPlanSet(r);
      for (var hp in had) {
        if (!had.hasOwnProperty(hp) || pl.indexOf(hp) > -1) continue;
        var lb = looseBlocksFor(r, hp);
        for (var lq = 0; lq < lb.length; lq++) {
          looseDels.push({ rowId: r.id, pid: hp, assetId: r.builtId, blockId: lb[lq],
                           label: r.name + ' (' + (planNameOf(hp) || 'plan') + ')' });
        }
      }
      var op = {
        id:          r.id,
        /* Serialised here. 103B inserts it into its PATCH body raw, so
           Make never has to format an array. Empty selection sends []. */
        plansJson:   JSON.stringify(pl),
        plansCount:  pl.length,
        disposition: rowDisp(r)
      };
      /* Only send a type the row actually has. rowType()'s 'other' is a
         display fallback, and writing it would turn a blank into a
         value that looks assessed. 103B leaves the field alone when the
         key is absent, and diffResults asserts nothing it was not sent. */
      /* v0.7.7 - the pending edit wins. This read stored-first, so a
         changed type was sent as the old one; it went unseen while the
         Type column was retired (v0.6.31) and nothing could edit it. */
      var storedType = (edit(r.id) && edit(r.id).type) || r.type || '';
      if (storedType) op.type = storedType;
      ops.push(op);
      /* v0.7.18 - the tiles this Save must place or clear once 103B lands:
         an article row's newly ticked plans get a reserved tile; its
         unticked plans lose the tile they hold. Ad, event and RE rows
         keep their path (RT-5, RT-6). */
      if (isArticleRow(r)) {
        var was = shownPlanIds(r), add = [], drop = [];   /* v0.7.38: a plan already holding the article gets no second tile */
        for (var ta1 = 0; ta1 < pl.length; ta1++) if (was.indexOf(pl[ta1]) < 0) add.push(pl[ta1]);
        for (var ta2 = 0; ta2 < was.length; ta2++) if (pl.indexOf(was[ta2]) < 0) drop.push(was[ta2]);
        /* v0.7.19 - a row that already has its article sends it along, so
           the tile lands solid green; an untick may take back that same
           article and no other. */
        var ownArt = (r.built === 'article' && r.builtId) ? String(r.builtId) : '';
        if (add.length || drop.length) tileWork.push({ rowId: r.id, name: r.name, add: add, drop: drop, articleId: ownArt });
      }
    }
    if (!ops.length) return;
    var nlbOk = allocWired();   /* v0.7.37: tiles and rail rows go through ix-content */
    if (looseDels.length && !nlbOk) {
      /* v0.7.13 - refuse the whole Save. 103B alone would take the plan
         off and the loose row would put it straight back. */
      note('Cannot save \u2014 unticking a plan in the rail also removes its row there, ' +
           'and TA_CONFIG.contentUrl (ix-content) is not configured. Nothing was sent.');
      return;
    }
    /* v0.7.18 - refuse the whole Save when a tile must be placed or
       cleared and the writer or the board address is missing. 103B alone
       would record a plan with no tile behind it. */
    if (tileWork.length && !nlbOk) {
      note('Cannot save \u2014 ticking a plan places a tile on it through ix-content, and TA_CONFIG.contentUrl is not configured. Nothing was sent.');
      return;
    }
    if (tileWork.length && !planBoardUrl()) {
      note('Cannot save \u2014 ticking a plan places a tile on it, which needs the Data Worker (TA_CONFIG.planList). Nothing was sent.');
      return;
    }

    S.slateSaving = true; renderAll();
    dropCheck(tileWork).then(function (why) {   /* v0.7.25: RT-3 again, fresh, before anything is written */
      if (why) { var ex = new Error(why); ex.rt3 = true; throw ex; }
      return writeAlloc('save', ops, function (op) { return labels[op.id] || op.id; });   /* v0.7.36 */
    })
      .then(function (r) {
        /* v0.7.13 - a rail row comes off only for a row 103B stored. */
        var landed = {};
        for (var pi = 0; pi < r.pass.length; pi++) landed[ops[r.pass[pi].i].id] = 1;
        var go = looseDels.filter(function (d) { return landed[d.rowId]; });
        /* v0.7.18 - tiles, for rows 103B stored */
        var tw = tileWork.filter(function (t) { return landed[t.rowId]; });
        var delP = !go.length ? Promise.resolve(null) : deleteLoose(go);
        return delP.then(function (del) {
          return (tw.length ? tileWrites(tw) : Promise.resolve(null)).then(function (tiles) { return { r: r, del: del, tiles: tiles }; });
        });
      })
      .then(function (out) {
        var r = out.r, del = out.del, tiles = out.tiles;
        S.slateSaving = false;
        var clean = ops.length + ' item' + (ops.length === 1 ? '' : 's') + ' saved.';
        /* v0.7.18 - name where each print item landed */
        if (tiles && tiles.lines.length) clean = clean + ' ' + tiles.lines.join(' ');
        var railBad = !!(del && del.fail.length);
        var ok = toastBatch(r, 'saved', clean, !!(tiles && tiles.lines.length));   /* v0.7.19 - held when it names a landing */
        if (tiles && tiles.fail.length) {
          note((ok ? 'Saved, but ' : 'Also, ') + tiles.fail.map(function (f) { return f.why; }).join('; ') +
               ' The plan is recorded on the row; untick and tick it again to retry the tile.');
          ok = false;   /* a recorded plan with no tile is not a clean save */
        }
        if (railBad) {
          /* 103B landed; the rail row did not go. Say exactly that. */
          note((ok ? ops.length + ' saved, but ' : 'Also, ') + 'the rail row was not removed for ' +
               del.fail.map(function (f) { return '\u201c' + f.label + '\u201d (' + f.why + ')'; }).join('; ') +
               '. It reads as assigned there until it is removed.');
        }
        if (ok) {
          /* Only clear the rows that actually landed. A failed row keeps
             its pending edit and its gold border. */
          var recs = [];
          for (var k = 0; k < ops.length; k++) {
            applySavedOp(ops[k]);
            delete S.slateEdits[ops[k].id];
            /* v0.6.51 - the ledger, so the next render cannot undo it */
            var lf = { 'disposition': ops[k].disposition || 'undecided' };
            try { lf['publication-plans'] = (JSON.parse(ops[k].plansJson) || []).slice().sort(); }
            catch (x) { lf['publication-plans'] = []; }
            if (ops[k].type) lf['type'] = ops[k].type;
            recs.push({ id: ops[k].id, fields: lf });
          }
          confirmRows(recs);
          /* v0.6.41 - NO harvestSlate() here (the page DOM is what
             Webflow rendered at load). v0.6.48 - re-pull the Make-side
             reads so chips and tallies redraw. */
          fetchData('save');
        }
        if ((del && del.pass.length) || (tiles && tiles.touched)) loadNlBlocks();   /* v0.7.13 - placement after the rail deletes; v0.7.18 tiles */
        renderAll();
      })
      .catch(function (err) {
        S.slateSaving = false;
        note(err && err.rt3 ? 'Cannot save \u2014 ' + err.message + ' Nothing was sent.' : ((err && err.message) || 'Save failed.'));   /* v0.7.25 */
        renderAll();
      });
  }

  /* v0.7.25 - before a Save writes anything: every plan an article row is
     unticked from is read fresh; a tile there that holds this row's print
     item and an article refuses the whole Save (RT-3). Resolves the
     refusal sentence, or '' to go ahead. A plan that cannot be read
     refuses too: an untick must never record a plan off the row while
     its tile still holds the article. */
  function dropCheck(tileWork) {
    var jobs = [];
    (tileWork || []).forEach(function (w) { (w.drop || []).forEach(function (pid) { jobs.push({ rowId: w.rowId, name: w.name, pid: pid }); }); });
    if (!jobs.length) return Promise.resolve('');
    return jobs.reduce(function (chain, j) {
      return chain.then(function (why) {
        if (why) return why;
        var pname = planNameOf(j.pid) || j.pid;
        return readBoard(j.pid).then(function (board) {
          var hit = (board.slots || []).some(function (s) { return s.allocation && String(s.allocation.id || '') === String(j.rowId) && s.asset && (s.asset.id || s.asset.missing); });
          return hit ? '\u201c' + j.name + '\u201d on ' + pname + ': ' + RT3_WHY : '';
        }, function (e) {
          return '\u201c' + j.name + '\u201d: ' + pname + ' could not be read to check its tile (' + wkSentence(e) + ').';
        });
      });
    }, Promise.resolve(''));
  }

  /* ── v0.7.18: reserved tiles ──
     After 103B stores a row, every newly ticked plan gets the print item
     in a tile and every unticked plan loses the tile it held. One plan
     at a time, in order, each read back. Returns { lines, fail, touched }. */
  function isArticleRow(r) { return (rowType(r) || '') === 'article'; }
  function planBoardUrl() {
    var u = planListUrl() || '';
    return /\/plans(\?|$)/.test(u) ? u.replace(/\/plans(\?.*)?$/, '/plan-board') : '';
  }
  function readBoard(pid) {
    var u = planBoardUrl();
    return fetch(u + '?planId=' + encodeURIComponent(pid) + '&fresh=1', { credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('the Data Worker answered HTTP ' + r.status));
        return j;
      }); });
  }
  /* The Picker's rule (HC-P-IPP5-1): the lowest-position open article
     slot; a slot holding an article, a print item, a note or a list is
     not open. */
  function openArticleSlot(board) {
    var best = null, from = Number(board.loosePositionFrom) || UNPLACED_BASE;
    (board.slots || []).forEach(function (s) {
      if (s.assetType !== 'article' || s.list) return;
      if (s.asset || s.allocation || s.note || Number(s.listCount) > 0) return;
      if (Number(s.position) >= from) return;
      if (!best || Number(s.position) < Number(best.position)) best = s;
    });
    return best;
  }
  /* The Picker's newPosition(): after the last article slot (else the
     last slot), skipping positions in use. */
  function newArticlePosition(board) {
    var used = {}, last = 0, maxAll = 0;
    (board.slots || []).forEach(function (s) { used[s.position] = 1; if (s.position > maxAll) maxAll = s.position; if (s.assetType === 'article' && s.position > last) last = s.position; });
    (board.loose || []).forEach(function (l) { used[l.position] = 1; });
    var p = Math.floor(last || maxAll) + 1;
    while (used[p]) p++;
    return p;
  }
  function wkSentence(err) { return (err && err.message) || 'the request failed'; }

  /* ── v0.7.20: article slots, counted the Picker's way ──
     The plan's article slots (not lists, not loose rows) in position
     order. A tile's number is its place in that order, 1..n; the CMS
     position is a storage detail nobody reads off a Picker. */
  function articleSlots(board) {
    var from = Number(board.loosePositionFrom) || UNPLACED_BASE;
    return (board.slots || []).filter(function (s) {
      return s.assetType === 'article' && !s.list && Number(s.position) < from;
    }).sort(function (a, b) { return Number(a.position) - Number(b.position); });
  }
  function slotIsEmpty(s) { return !(s.asset || s.allocation || s.note || Number(s.listCount) > 0); }
  function tileNumber(board, slotId) {
    var a = articleSlots(board);
    for (var i = 0; i < a.length; i++) if (a[i].id === slotId) return i + 1;
    return a.length + 1;   /* a slot about to be added lands last */
  }
  /* The title's seeded article-slot count: the Default Layout's
     article rows, from the Worker's /catalog (same answer ta-default-
     layout and 126 read). Once per title per page load. */
  function catalogUrl() {
    var u = planBoardUrl();
    return u ? u.replace(/\/plan-board$/, '/catalog') : '';
  }
  function seededArticleCount(taId) {
    S.seedByTitle = S.seedByTitle || {};
    if (!taId) return Promise.reject(new Error('the plan names no title'));
    if (S.seedByTitle[taId] !== undefined) return Promise.resolve(S.seedByTitle[taId]);
    var u = catalogUrl();
    if (!u) return Promise.reject(new Error('TA_CONFIG.planList does not point at the Data Worker'));
    return fetch(u + '?taId=' + encodeURIComponent(taId), { credentials: 'omit' })
      .then(function (r) { return r.text().then(function (t) {
        var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
        if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('the Data Worker answered HTTP ' + r.status));
        var rows = (j.layout && j.layout.rows) || [];
        var n = rows.filter(function (row) { return row.assetType === 'article'; }).length;
        S.seedByTitle[taId] = n;
        return n;
      }); });
  }
  /* THE SLOT COUNT RULE. keep = max(seed, filled). Every empty article
     slot beyond that goes, highest position first. Returns a sentence
     fragment for the toast ('' when nothing went). Never throws: a
     slot that stays is untidy, not wrong. */
  /* v0.7.37 - a tile's version: from the placement read, else the plan data. */
  function blockVersion(id, board) {
    if (Number.isInteger(NLB.ver[id])) return NLB.ver[id];
    var all = [].concat((board && board.slots) || [], (board && board.loose) || []);
    for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === id && Number.isInteger(all[i].version)) return all[i].version;
    return null;
  }
  function trimArticleSlots(pid) {
    return readBoard(pid).then(function (board) {
      var taId = (board.plan && board.plan.titleAdminId) || '';
      var all = articleSlots(board);
      var empty = all.filter(slotIsEmpty);
      var filled = all.length - empty.length;
      return seededArticleCount(taId).then(function (seed) {
        var keep = Math.max(seed, filled);
        var excess = all.length - keep;
        if (excess <= 0) return '';
        var going = empty.slice().sort(function (a, b) { return Number(b.position) - Number(a.position); }).slice(0, excess);
        var ops = going.map(function (s) { return { op: 'delete', id: s.id, version: blockVersion(s.id, board) }; });
        return nlbWrite(ops, 'Remove empty slots').then(function (r) {
          var gone = r.pass.length;
          var left = all.length - gone;
          if (!gone) return ' The empty slot was not removed; the plan still has ' + all.length + ' article slots.';
          return ' ' + (gone === 1 ? 'Its empty slot went too' : gone + ' empty slots went too') + ' (' + left + ' article slots, ' + filled + ' filled).';
        });
      }, function (e) {
        return ' The empty slot was kept: ' + wkSentence(e) + '.';
      });
    }).catch(function (e) {
      return ' The empty slot was kept: ' + wkSentence(e) + '.';
    });
  }
  function tileWrites(work) {
    var out = { lines: [], fail: [], touched: false };
    var jobs = [];
    work.forEach(function (w) {
      w.add.forEach(function (pid) { jobs.push({ kind: 'place', rowId: w.rowId, name: w.name, pid: pid, articleId: w.articleId || '' }); });
      w.drop.forEach(function (pid) { jobs.push({ kind: 'clear', rowId: w.rowId, name: w.name, pid: pid, articleId: w.articleId || '' }); });
    });
    return jobs.reduce(function (chain, job) {
      return chain.then(function () { return job.kind === 'place' ? placeTile(job, out) : clearTile(job, out); });
    }, Promise.resolve()).then(function () { return out; });
  }
  function placeTile(job, out) {
    var pname = planNameOf(job.pid) || job.pid;
    return readBoard(job.pid).then(function (board) {
      var bf = board.blockFields || {};
      var field = bf.allocation || '';
      if (!field) throw new Error('the plan data does not name the tile field for print items (blockFields.allocation)');
      if (board.plan && board.plan.locked) throw new Error(pname + ' is locked');
      /* already in a tile there (a retry, or the Picker got there first) */
      var have = (NLB.byAlloc[job.rowId] || []).filter(function (b) { return b.pubplanId === job.pid; });
      if (have.length) { out.lines.push('\u201c' + job.name + '\u201d is already in ' + pname + ' \u00b7 article tile ' + tileNumber(board, have[0].blockId) + '.'); return; }   /* tile number v0.7.20 */
      /* v0.7.37 - the print item, and the row's own article when it has
         one, in ONE op (124 needed a second call for the article). */
      var sets = {};
      sets[field] = job.rowId;
      if (job.articleId) sets[ASSET_FIELD.article] = String(job.articleId);
      var slot = openArticleSlot(board), op;
      if (slot) {
        op = { op: 'update', id: slot.id, version: blockVersion(slot.id, board), fields: sets };
      } else {
        var pos = newArticlePosition(board), at = ((board.writeIds || {}).assetType || {}).article;
        if (!at) throw new Error('the plan data has no option id for article slots (writeIds)');
        if (!(bf.plan && bf.name && bf.slotKey && bf.position && bf.assetType)) throw new Error('the plan data does not name the fields a new slot needs (blockFields)');
        var f = {};
        f[bf.plan] = job.pid;
        f[bf.name] = ((board.plan && board.plan.name) || 'Plan') + '-b' + pos;
        f[bf.slotKey] = 'slot-' + pos;
        f[bf.position] = pos;
        f[bf.assetType] = at;
        Object.keys(sets).forEach(function (k) { f[k] = sets[k]; });
        op = { op: 'create', fields: f };
      }
      return nlbWrite([op], 'Place print item').then(function (r) {
        if (r.fail.length) throw new Error(r.fail[0].why);
        out.touched = true;
        var p2 = slot ? slot.position : op.fields[bf.position];
        var blockId = (r.pass[0] && r.pass[0].id) || (slot ? slot.id : '');
        var rec = { blockId: blockId, pubplanId: job.pid, position: p2, hasArticle: !!job.articleId, articleId: job.articleId ? String(job.articleId) : '' };
        (NLB.byAlloc[job.rowId] = NLB.byAlloc[job.rowId] || []).push(rec);
        var tileNo = slot ? tileNumber(board, slot.id) : (articleSlots(board).length + 1);   /* v0.7.20 - the Picker's number, not the CMS position */
        out.lines.push('Placed in ' + pname + ' \u00b7 article tile ' + tileNo + (slot ? '' : ' (added)') + (job.articleId ? ', article filled.' : '.'));
      });
    }).catch(function (e) {
      out.fail.push({ why: '\u201c' + job.name + '\u201d was not placed in ' + pname + ': ' + wkSentence(e) + '.' });
    });
  }
  function clearTile(job, out) {
    var pname = planNameOf(job.pid) || job.pid;
    var have = (NLB.byAlloc[job.rowId] || []).filter(function (b) { return b.pubplanId === job.pid; });
    if (!have.length) return Promise.resolve();   /* no tile there: nothing to clear */
    return readBoard(job.pid).then(function (board) {
      var field = (board.blockFields && board.blockFields.allocation) || '';
      if (!field) throw new Error('the plan data does not name the tile field for print items (blockFields.allocation)');
      /* v0.7.25: the article is never taken back here (RT-3); a tile whose
         article was matched on the Picker is refused by the release check. */
      var ops = have.map(function (b) { var f = {}; f[field] = ''; return { op: 'update', id: b.blockId, version: blockVersion(b.blockId, board), fields: f }; });
      return nlbWrite(ops, 'Clear tile').then(function (r) {
        if (r.fail.length) throw new Error(r.fail[0].why);
        out.touched = true;
        NLB.byAlloc[job.rowId] = (NLB.byAlloc[job.rowId] || []).filter(function (b) { return b.pubplanId !== job.pid; });
        /* v0.7.20 - the slot count rule: now that the tile is empty,
           does the plan hold more empty article slots than its seed
           allows? If so the highest empty one goes. */
        return trimArticleSlots(job.pid).then(function (tail) {
          out.lines.push('Tile cleared on ' + pname + '.' + tail);
        });
      });
    }).catch(function (e) {
      out.fail.push({ why: 'the tile on ' + pname + ' was not cleared: ' + wkSentence(e) + '.' });
    });
  }

  /* v0.7.13 - delete for loose (rail) rows; v0.7.37 through ix-content.
     A row that went is dropped from NLB at once, so the render cannot read
     the plan back onto the row before the next placement read lands. */
  function deleteLoose(dels) {
    var ops = dels.map(function (d) { return { op: 'delete', id: d.blockId, version: blockVersion(d.blockId, null) }; });
    return nlbWrite(ops, 'Remove rail rows').then(function (r) {
      var pass = [], fail = [];
      r.pass.forEach(function (p) {
        var d = dels[p.i]; if (!d) return;
        pass.push(d);
        var list = NLB.byAsset[d.assetId] || [];
        NLB.byAsset[d.assetId] = list.filter(function (b) { return b.blockId !== d.blockId; });
      });
      r.fail.forEach(function (f) { var d = dels[f.i]; if (d) fail.push({ label: d.label, why: f.why }); });
      return { pass: pass, fail: fail };
    }, function (e) {
      return { pass: [], fail: dels.map(function (d) { return { label: d.label, why: (e && e.message) || 'the request failed' }; }) };
    });
  }

  /* v0.7.36 - REMOVE, through ix-content. Nothing on the board opens
     the confirm box today; kept correct so nothing points at 103B.
     Webflow's Archived flag; the row stays on record. Refused when a
     tile on one of its plans still holds it; otherwise its plans are
     cleared first (the old Delete dropped them), then it is archived. */
  function slateDelete(id) {
    if (!id) return;
    if (!allocWired()) { note('Cannot remove \u2014 TA_CONFIG.contentUrl (ix-content) is not configured.'); return; }
    var row = null;
    for (var i = 0; i < S.slate.length; i++) if (S.slate[i].id === id) row = S.slate[i];
    if (!row) { S.slateDel = null; renderAll(); return; }
    S.slateDel = null; S.slateSaving = true; renderAll();
    var plans = planIdsOf(row);
    var held = heldBy(id, plans);   /* v0.7.57: shared with Join */
    held.then(function (why) {
      if (why) { var ex = new Error('Cannot remove \u201c' + row.name + '\u201d: ' + why + ' Nothing was sent.'); ex.plain = true; throw ex; }
      if (!plans.length) return null;
      return writeAlloc('save', [{ id: id, plansJson: '[]', plansCount: 0, disposition: 'undecided' }], function () { return row.name; })
        .then(function (r0) { if (r0.fail.length) { var e0 = new Error('Cannot remove \u201c' + row.name + '\u201d: its plans could not be cleared (' + r0.fail[0].why + ').'); e0.plain = true; throw e0; } return r0; });
    }).then(function () {
      return writeAlloc('remove', [{ id: id }], function () { return row.name; });
    }).then(function (r) {
      S.slateSaving = false;
      if (toastBatch(r, 'removed', '\u201c' + row.name + '\u201d removed. It stays on record; unarchive it in the Webflow editor to bring it back.')) {
        delete S.slateEdits[id];
        /* v0.6.51 - recorded first, or the re-read brings it back */
        confirmRows([{ id: id, fields: { _deleted: true } }]);
        S.slate = harvestSlate();
      }
      renderAll();
    }).catch(function (err) {
      S.slateSaving = false;
      note((err && err.message) || 'Remove failed.');
      renderAll();
    });
  }


  function onSearchInput(e) {
    var el = e.target;
    if (!S.root || !S.root.contains(el)) return;
    /* v0.7.1 - attach URL: update in place, never steal the caret */
    if (el.getAttribute && el.getAttribute('data-ixcb-attach')) {
      if (!S.attach) return;
      S.attach.value = el.value;
      var has = String(el.value || '') !== String(S.attach.orig || '');
      el.classList.toggle('ix-picker-input--changed', has);
      if (has) el.style.setProperty('border', '2px solid var(--ix-gold, #C4A35A)', 'important');
      else el.style.removeProperty('border');
      var sb = S.root.querySelector('[data-ixcb="attach-save"]');
      if (sb) sb.disabled = !/^https:\/\/\S+$/.test(String(el.value || '').trim()) ||
                            String(el.value || '').trim() === String(S.attach.orig || '');
      return;
    }

    /* Overview's title. Held in JS state, gold-bordered while pending,
       revertible, and not written until Save. Re-rendering on every
       keystroke would steal the caret, so the input is left alone and
       only the chrome around it is refreshed when the dirty state
       actually flips. */
    if (el.getAttribute && el.getAttribute('data-ixcb-label')) {
      var wasDirty = S.labelDraft !== null && S.labelDraft !== labelStored();
      S.labelDraft = el.value;
      var nowDirty = S.labelDraft !== labelStored();
      el.classList.toggle('ixcb-nb-title--changed', nowDirty);
      if (wasDirty !== nowDirty) {
        var caret = el.selectionStart;
        renderAll();
        var again = S.root.querySelector('[data-ixcb-label]');
        if (again) { again.focus(); try { again.setSelectionRange(caret, caret); } catch (x) {} }
      }
      return;
    }

    if (!el.classList || !el.classList.contains('ix-picker-input')) return;

    /* Setup-gate fields. Same staged model: the edit lives in S.gate,
       shows the gold border, and Cancel puts every field back to what
       history suggested. */
    if (el.getAttribute('data-ixcb') === 'gate') {
      var k = el.getAttribute('data-k');
      S.gate[k] = el.value;
      /* Start-at is free text. Re-rendering per keystroke would steal
         the caret, so only the gold marker is toggled in place and the
         full render waits for blur. Selects and the date field have no
         caret to lose and can render immediately. */
      if (k === 'start') {
        el.classList.add('ix-picker-input--changed');
        return;
      }
      renderAll();
      return;
    }

    var lane = el.getAttribute('data-lane');
    if (!lane) return;
    S.q[lane] = el.value;
    clearTimeout(_qTimer);
    _qTimer = setTimeout(function () { renderLane(lane); persist(); }, 130);
  }

  /* v0.7.39 - redraw for a lane's search, keeping the cursor in its box. */
  function renderLane(lane) {
    var a = document.activeElement, mine = a && a.getAttribute && a.getAttribute('data-lane') === lane && a.tagName === 'INPUT';
    var p0 = mine ? a.selectionStart : null, p1 = mine ? a.selectionEnd : null;
    renderAll();
    if (!mine || !S.root) return;
    var box = S.root.querySelector('input[data-lane="' + lane + '"]');
    if (!box) return;
    try { box.focus({ preventScroll: true }); box.setSelectionRange(p0, p1); } catch (e) {}
  }

  /* Switch clicks are handled separately: the legacy pill lives
     OUTSIDE .ixcb-root, so the containment guard in onClick would
     reject it. */
  function onSwitchClick(e) {
    var t = e.target.closest && e.target.closest('[data-ixcb="to-board"],[data-ixcb="to-legacy"]');
    if (!t) return;
    setView(t.getAttribute('data-ixcb') === 'to-board' ? 'board' : 'legacy');
  }

  /* ═══════════════════════════════════════════
     MOUNT — see the header note on mount-agnosticism
     ═══════════════════════════════════════════ */

  /* Resolve the tab PANE, never the tab link.

     This page emits 12 elements carrying [data-w-tab] — one <a> link
     and one <div> pane per tab — and every link precedes every pane in
     document order. A bare attribute selector therefore always returns
     a link. Both extra hooks are used: .w-tab-pane marks it as a pane,
     and the pane also carries a per-tab class such as .tab-pane-studio. */
  function pane(tabName, paneClass) {
    var el = document.querySelector('div.w-tab-pane[data-w-tab="' + tabName + '"]');
    if (el) return el;
    if (paneClass) {
      el = document.querySelector('div.' + paneClass);
      if (el) return el;
    }
    return null;
  }

  function findHost() {
    var el = document.querySelector('[data-ix-board]');
    if (el) return { el: el, shared: false };

    /* v0.6.33 — the surface has its own tab. Unshared, so Studio's
       children are left alone. */
    el = pane('PrintIssue', 'tab-pane-printissue');
    if (el) return { el: el, shared: false };

    el = pane('Cadence', 'tab-pane-cadence');
    if (el) return { el: el, shared: false };

    /* D-CB-24 — the board used to replace Studio, and on a deployment
       without the PrintIssue tab it still must. Sharing means HIDING
       the legacy children, never removing them. Drop this branch only
       when no deployment lacks the tab. */
    el = pane('Studio', 'tab-pane-studio');
    if (el) return { el: el, shared: true };

    return null;
  }

  /* A host that is not a pane is a bug, not a fallback. v0.1.1 mounted
     into an <a> and reported success; silence like that costs more to
     diagnose than a refusal does. */
  function hostIsSane(el) {
    if (!el) return false;
    if (el.hasAttribute('data-ix-board')) return true;
    if (el.tagName !== 'DIV') return false;
    return el.classList.contains('w-tab-pane');
  }

  /* One record for the whole arrangement. v0.1.2 persisted `view`
     alone, which meant the board remembered WHICH surface you were on
     but not how you had set it up — an arbitrary half-measure. */
  function persist() {
    try {
      window.localStorage.setItem(VIEW_KEY, JSON.stringify({
        view:       S.view,
        mode:       S.mode,
        collapsed:  S.collapsed,
        sort:       S.sort,
        open:       S.open
        /* q and typeFilter are deliberately NOT persisted — see the
           v0.6.4 note. A question asked last session must not silently
           filter this one. */
      }));
    } catch (e) {}
  }

  function restore() {
    var raw = null;
    try { raw = window.localStorage.getItem(VIEW_KEY); } catch (e) { return 'legacy'; }
    if (!raw) return 'legacy';
    /* v0.1.2 stored the bare string "board"/"legacy". Read it rather
       than discarding the operator's choice on upgrade. */
    if (raw === 'board' || raw === 'legacy') return raw;
    var o;
    try { o = JSON.parse(raw); } catch (e) { return 'legacy'; }
    if (!o || typeof o !== 'object') return 'legacy';
    if (o.collapsed)  S.collapsed  = o.collapsed;
    if (o.sort)       S.sort       = o.sort;
    /* v0.7.41: o.open is not read. Lane panels always load closed (Jeff, 17 Nov). */
    /* Discard anything v0.1.3–v0.3.0 wrote for the transient pair.
       Reading o.q / o.typeFilter here is what left a stale query
       filtering a lane across sessions. */
    S.q          = { components: '', assets: '' };
    S.typeFilter = 'article';
    S.showLocked = !!o.showLocked;

    /* v0.1.3–v0.3.3 stored a boolean `focus`. Read it so an operator
       who left the board collapsed comes back to the equivalent mode
       rather than a reset board. */
    S.mode = o.mode || (o.focus ? 'assemble' : 'both');
    if (!o.collapsed) { var md = modeDef(S.mode); S.collapsed = {
      components: md.cols.components, assets: md.cols.assets, issues: md.cols.issues }; }
    return (o.view === 'board') ? 'board' : 'legacy';
  }

  /* The way back must be visible from the legacy side too, or the
     switch is a one-way door and the operator's only recovery is to
     know about localStorage. Injected once, above the legacy tools. */
  function ensureLegacyPill() {
    if (!S.shared || !S.host) return;
    if (S.host.querySelector('[data-ixcb="to-board"]')) return;
    var pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'ixcb-legacy-pill';
    pill.setAttribute('data-ixcb', 'to-board');
    pill.innerHTML = 'Allocate \u203a';
    S.host.insertBefore(pill, S.host.firstChild);
  }

  function applyView() {
    if (!S.host) return;
    var boardOn = (S.view === 'board');

    if (S.shared) {
      /* Hide, never remove. issues-tab v1.0.17 established this on the
         PubPlan tab: both trees stay in the document and visibility is
         the only thing that changes, so the flip back cannot fail
         halfway and leave the operator with neither surface. */
      for (var i = 0; i < S.legacyKept.length; i++) {
        var n = S.legacyKept[i];
        if (n && n.style) n.style.display = boardOn ? 'none' : '';
      }
      var pill = S.host.querySelector('[data-ixcb="to-board"]');
      if (pill) pill.style.display = boardOn ? 'none' : '';
    }
    if (S.root) S.root.style.display = boardOn ? '' : 'none';

    /* Only pay for the feed when the board is actually being looked
       at. A hidden surface has no business calling Scenario I. */
    if (boardOn) { try { fitHeight(); } catch (e) {} }
    if (boardOn && !S.data && !S.loading) {
      S.plans = readPlans();
      fetchData('view-on');
    } else if (boardOn) {
      renderAll();
    }
  }

  function setView(v) {
    S.view = (v === 'board') ? 'board' : 'legacy';
    persist();
    applyView();
  }

  /* The board does not begin at the top of the viewport — the site
     nav, the title block and the tab strip sit above it. A vh height
     therefore overshoots by exactly that offset and pushes the
     board's own footer below the fold. Measure instead. */
  function fitHeight() {
    if (!S.root || S.view !== 'board') return;
    /* v0.7.6 - from the board's place on the page, and 'important' so
       the CSS height cap (also !important) cannot override it. */
    var docTop = S.root.getBoundingClientRect().top + (window.pageYOffset || 0);
    var h = Math.max(460, Math.round(window.innerHeight - docTop - 16));
    if (S.fitH === h) return;
    S.fitH = h;
    S.root.style.setProperty('height', h + 'px', 'important');
    S.root.style.setProperty('min-height', h + 'px', 'important');
    S.root.style.setProperty('max-height', h + 'px', 'important');
  }

  function mount() {
    if (S.mounted) return true;
    var found = findHost();
    if (!found) return false;

    if (!hostIsSane(found.el)) {
      console.warn(TAG, 'refusing to mount — resolved host is not a tab pane:',
                   found.el.tagName, found.el.className);
      return false;
    }

    S.host   = found.el;
    S.shared = found.shared;

    if (S.shared) {
      /* Snapshot the legacy children ONCE, before anything of ours is
         appended, so the restore set can never include our own root. */
      S.legacyKept = Array.prototype.slice.call(S.host.children);
      ensureLegacyPill();
    }

    var root = document.createElement('div');
    /* ix-surface-scope brings the wildcard defence from ix-tokens.
       Do not replace this with a local reset. */
    root.className = 'ixcb-root ix-surface-scope';
    root.setAttribute('data-ixcb-root', VERSION);
    root.style.display = 'none';
    S.host.appendChild(root);
    S.root = root;
    S.mounted = true;

    document.addEventListener('click', onClick);
    document.addEventListener('click', onSwitchClick);
    document.addEventListener('input', onSearchInput);
    /* <select> fires change, not input, in some browsers. */
    document.addEventListener('change', onSearchInput);
    document.addEventListener('change', onSlateChange);

    /* Re-harvest when the index changes issue. Cheap — a DOM read,
       not a fetch — and it keeps the two files ignorant of each
       other. */
    document.addEventListener('ix:print-issue-change', function () {
      S.slate = harvestSlate();
      S.slateEdits = {}; S.slatePop = null; S.slateDel = null;
      renderAll();
    });
    /* Free-text gate fields settle on blur — see onSearchInput. */
    document.addEventListener('blur', function (e) {
      var el = e.target;
      if (el && el.getAttribute && el.getAttribute('data-ixcb') === 'gate' &&
          el.getAttribute('data-k') === 'start' && S.mode === 'overview') renderAll();
    }, true);
    /* Resize only. Recomputing on scroll would resize the board under
       the operator while they are reading it. */
    window.addEventListener('resize', fitHeight);
    /* Rows are role=button, so Enter and Space must work. */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && S.slatePop) { S.slatePop = null; renderAll(); return; }   // v0.7.4
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var r = e.target.closest && e.target.closest('[data-ixcb="arm"],[data-ixcb="open-asset"]');
      if (!r || !S.root || !S.root.contains(r)) return;
      e.preventDefault();
      if (r.getAttribute('data-ixcb') === 'open-asset') {
        openAsset(r.getAttribute('data-id'), r.getAttribute('data-type'));
      } else {
        armAsset(r.getAttribute('data-id'), r.getAttribute('data-type'), r.getAttribute('data-name'));
      }
    });
    window.addEventListener('inbx:asset-saved', function () {
      if (S.view === 'board') fetchData('asset-saved');
    });

    /* v0.6.51 - SLATE writes from elsewhere on the page (the review's
       Finish). Our own announcements are skipped: the save path has
       already redrawn. The probe answer lets a writer know a reader
       is here, so it does not fall back to a page reload. */
    if (window.IxRefresh && window.IxRefresh.on) {
      window.IxRefresh.on('slate:listening?', function () {});
      /* v0.7.51 — the drafting job and the drafts move: redraw; when a run ends, read the rows (a job link shows). */
      var djT = null, djWas = '';
      var djRedraw = function () {
        clearTimeout(djT);
        djT = setTimeout(function () {
          var st = window.IxDraftJob && window.IxDraftJob.state ? window.IxDraftJob.state() : null, ph = st ? st.phase : '';
          if (ph === 'done' && djWas !== 'done' && S.view === 'board') { djWas = ph; fetchData('draft-job'); return; }
          djWas = ph; renderAll();
        }, 300);
      };
      window.IxRefresh.on('draft-job:changed', djRedraw);
      window.IxRefresh.on('drafts:read', djRedraw);
      window.IxRefresh.on('slate:written', function (p) {
        if (S.selfEmit) return;
        noteVersions((p && p.rows || []).map(function (x) { return { id: x.id, version: x.version }; }));   /* v0.7.36 */
        renderAll();
      });
    }

    /* On a dedicated host there is no legacy surface to defer to, so
       the board is simply on. */
    S.view = S.shared ? restore() : (restore(), 'board');
    S.plans = readPlans();
    loadPlanMeta(false);   /* v0.7.14 - lock and sections */
    loadVersions();        /* v0.7.36 - row versions from ix-content, quietly */
    renderAll();
    applyView();
    fitHeight();

    /* Unconditional — a mount is the one event worth a console line
       whether or not debug is on. */
    console.log(TAG, 'mounted into', S.host.tagName + '.' + (S.host.className || '').split(' ')[0],
                S.shared ? '· shared with Studio' : '· dedicated host',
                '· view=' + S.view, '· legacy children hidden:', S.legacyKept.length);
    return true;
  }

  /* The hidden collections and the tab panes are Webflow-rendered, so
     they may not exist at first script execution. Poll briefly rather
     than racing — and give up rather than spinning forever. */
  function boot() {
    if (mount()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (mount()) { clearInterval(iv); return; }
      if (tries > 40) {
        clearInterval(iv);
        console.warn(TAG, 'gave up after 6s — no [data-ix-board], no Cadence pane, no Studio pane found.');
      }
    }, 150);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.InbxCadenceBoard = {
    version:  VERSION,
    setView:  setView,
    refresh:  function () { S.plans = readPlans(); loadPlanMeta(true); fetchData('api'); },
    setMode:  setMode,
    collapse: toggleCollapse,
    _state:   S
  };
  console.log(TAG, 'loaded');
})();
