// ix-ads-board-v1.0.44.js
// v1.0.44 (14 Dec 2026, Ad Maker Build S15) — FIXES TWO SLIPS IN v1.0.43. CSS stays v1.0.33. A comment in the words line swallowed
//   runningSince and runningUnknown, so the live card read "undefined Approved …". A staff answer, logged as
//   "inbxify for the publisher · <login>", read "by inbxify for the publisher · <login> for the client"; it now reads "by <login>
//   for the client".
// v1.0.43 (14 Dec 2026, Ad Maker Build S15) — WHO APPROVED, IN THE PROOFS TAB'S WORDS. CSS stays v1.0.33. The approval line
//   named the publisher's contact for every answer ("Approved by inbxify for Jeffrey J Brady") even when the answer came
//   from the approval link. It now reads the logged answerer: "Approved on the approval link by <who>" (" (test email)"
//   for a test link), "Approved by <staff> for the client" for an inbxify answer, "Approved by <who>" in the Portal.
//   HARDCODING: HC-P-AMB1-2 gains W.meta.byLink, byLinkNone, byStaff, byPerson, testMark (byInbxify retired).
// v1.0.42 (13 Dec 2026, Ad Maker Build S15) = v1.0.41 plus, with CSS v1.0.33: the Ads available box sits inside the card's
//   own margins (its own class, .ps-ad-avail: a boxed note, not the request band's edge-to-edge strip, which ran past the
//   card's padding and left a tall empty foot; Jeff, 13 Dec). And the card shows the most recently APPROVED ad (by the
//   decision's date, then the day it was made): v1.0.41 sorted on a field the board rows lack, so ZZZ Delete Me showed
//   BA-013 (approved 5 Dec) over B2 (approved 13 Dec).
// v1.0.41 (13 Dec 2026, Ad Maker Build S15 · Ad Job Model rule 7) = v1.0.40 plus, CSS stays v1.0.32: ADS AVAILABLE. A shape
//   with approved ads and none running no longer reads "Nothing running yet": its Current versions card shows the newest
//   approved ad with Make current (the button Other versions already had), headed by a band "Ads available · {n}
//   approved, none running" and, when there are more than one, "See all {n}" (opens Other versions, where each has Make
//   current). First real case: Senior Care Authority's BA-047 B, C and D. The band reuses the request band's markup
//   (.ps-ad-req), so no CSS changes. Words: HC-P-PP8-7 (W.avail).
// v1.0.40 (12 Dec 2026, Newsletter Manager S1) = v1.0.39 (Ad Job Model) plus, with CSS v1.0.32: A "NO CUSTOMER" GROUP WITH A TRASH ON EACH AD. Ruled (Jeff,
//   12 Dec): an ad with no customer (ADS 693b17f7…, the Carbon artwork) could not be seen or deleted; it gets a trash on the
//   Ads board. On the inbxify side, under the advertiser list, a box lists ix-sales v1.3.58's orphans (name, picture, the
//   day it was made, "no title" when it names none), each with a trash. The trash asks in the row ("Delete <name> for
//   good?", what happens, cancel) and then calls the same POST /ads/delete, which now also clears the ad from every
//   newsletter block. The Deleted notice (shown above the list) gains "N newsletter blocks cleared".
//   HARDCODING: HC-P-AMB1-2 gains W.ix.orph and W.ix.del.withBlocks1/N.
// v1.0.39 (12 Dec 2026, Ad Maker Build S15 · Ad Job Model v1.0 rule 6) — CSS stays v1.0.31. AN APPROVED AD IS NEVER EDITED.
//   Its card's Edit in Ad Maker (current, ready to run, ran before) and a Not approved idea's become New job from this
//   (onAction kind 'seed'): Ad Maker starts a new job, with a new number, from a copy; the ad and its job stay as they are.
// v1.0.38 (11 Dec 2026, Ad Maker Build S14c · save rail rollout) — CSS v1.0.31. THE STAGED-CHANGES CARD BECOMES THE ONE
//   SAVE RAIL. Jeff: the save bar "must be fixed to the bottom, period. always … fix them everywhere"; the small lower-right
//   card (.ps-ad-savebar) is the look he ruled out on 28 Nov. While anything is staged, the board now ends with
//   ix-save-rail v1.0.3's bar: gold, full width, fixed to the bottom. Left: how many changes and what they are, on one
//   line (the full list on hover). Right: Cancel and Save, same ids (#ps-ad-cancelall, #ps-ad-saveall), so the handlers
//   are unchanged. While saving, the rail shows the step it is on. Needs ix-save-rail-v1.0.3.css on the page (the
//   Portal manifest gains it in the same PR).
// v1.0.37 (11 Dec 2026, Ad Maker Build S14b) — CSS v1.0.31. REMOVE AS CURRENT, AND ITS BUTTONS STAY INSIDE THE TILE. Jeff
//   (11 Dec, on v1.0.36): the link reads "Remove as current"; the first button "Remove", the second "Remove and delete";
//   the buttons keep to the tile’s width, never overflowing. The box’s buttons now sit one under the other, each the
//   tile’s full width, with cancel under them (class ps-ad-vacbox, CSS v1.0.31). HC-P-AMS14b-5 words updated.
// v1.0.36 (11 Dec 2026, Ad Maker Build S14b) — CSS stays v1.0.30. A CURRENT AD CAN BE TAKEN OFF WITH NOTHING IN ITS PLACE.
//   Jeff (11 Dec, AA ChemDry of North Jersey, current banner BA-001 is the wrong ad): "Need to be able to vacate Current
//   Ads without requiring a replacement. Here I want to just delete this incorrect ad." On inbxify’s side, a card on the
//   Current versions tab has a small link under its buttons, "Take off as current". It asks in the card (the same red box
//   as Delete this ad): nothing runs in its place until another version is made current; issues already built keep it.
//   Two choices: "Take it off" (the ad is kept and moves to Other versions) and "Take it off and delete it" (then the same
//   delete as Delete this ad; an ad that ran or that a sale points at is kept, and the box says why). Plus cancel.
//   Uses ix-sales v1.3.54 POST /ads/vacate. HARDCODING: HC-P-AMS14b-5 the words (W.ix.vac).
// v1.0.35 (8 Dec 2026, Ad Maker Build S14b · PR 3) — CSS stays v1.0.30. THE TASK LIST LEAVES THE BOARD. Ruled (Jeff, 7 Dec;
//   Audit C1–C7, D1, E7): the T-A Task list is ix-task-list v1.0.0, drawn from the job record (ix-sales GET /tasks). On
//   the inbxify side this board now draws the Advertisers tab only. Gone: the Task list stages (renderStages), the host
//   rows (opts.slotItems, opts.slot, opts.slotCount), API newItems() (the "sold, nothing running" gap the Task list
//   worked out a second time) and the reqdone path with "Mark this request done" (a request is closed from the Task
//   list's Actions menu, ix-sales POST /tasks/action close-request). setView() keeps its name and always shows
//   Advertisers. The publisher side (the Portal) is unchanged. HARDCODING: HC-P-AMB1-2 loses W.ix.act.reqDone and W.ix.reqDone.
// v1.0.34 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS v1.0.29. CARDS LINE UP (Jeff, 5 Dec: the Not sent card's buttons
//   sat lower than its out-for-approval neighbours'). Every pending card now has the same anatomy under its buttons:
//   the out-for-approval line, or on a saved, not sent card "Not sent yet. Use Finish this ad to send it or change
//   it." Both lines take a fixed two-line height (CSS v1.0.29), so the button rows sit at the same height on every card.
// v1.0.33 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v1.0.28. ONE WAY IN FOR A SAVED, NOT SENT AD (Jeff, 5 Dec,
//   by voice: "just make the button Finish this ad"). A card whose ad is saved and not sent (state unsent, or pending
//   with no email out) had Send for approval and Edit in Ad Maker; Edit started a fresh job from the picture instead
//   of opening the ad, and nobody could know that. Now the card has Approve & make current, Approve for future use,
//   and one Finish this ad across the card: it opens the ad itself on Check, exactly as the Task list's row does.
// v1.0.32 (5 Dec 2026, Ad Maker Build S13 · Test T4) — CSS stays v1.0.28. Needs ix-sales v1.3.40. Send a reminder on a card
//   whose email is out asks ix-sales for the reminder email (reminder: true): its subject reads "Reminder - Please
//   Approve <Banner Ad> · <customer>" and its message says it is the same ad, not a new one (Jeff, 5 Dec: "so people
//   don't think it's a second ad").
// v1.0.31 (5 Dec 2026, Ad Maker Build S13) — CSS v1.0.28. AN AD OUT FOR APPROVAL IS LOCKED (Jeff, 5 Dec, canvas
//   "Ad Maker S13 · Out for approval lock and Start over", "go"). On the inbxify side, a version with an approval email
//   out (v.sent; state needs, answered or adv) keeps Approve & make current and Approve for future use (a publisher who
//   approves by phone) and gains two buttons in place of Send again and Edit in Ad Maker: Send a reminder (the email
//   pop-up, the same ad, no trip to Ad Maker) and Take back this email (a button now; the small link under the card
//   goes). A line under them says how to change the ad: take back the email, then Finish this ad on the Task list.
//   Not sent, sent back, approved and current cards are unchanged. HARDCODING: HC-P-AMB1-2 gains W.ix.act.remind,
//   W.ix.act.takeBack, W.ix.lockLine.
// v1.0.30 (5 Dec 2026, Ad Maker Build S13) — CSS v1.0.27. ONE COUNT PER ROW (Jeff, 5 Dec, on BA-020: "Choosing from 2 banner
//   proofs · 2 versions"). When a row's versions are one proof set, its line no longer adds "· 2 versions": a line that
//   already names the proofs (Choose from / Choosing from 2 banner proofs) shows no count; any other line (New banner ·
//   not sent for approval) says "· 2 proofs". Rows whose versions are not one set keep "· {n} versions". Both sides.
//   CSS v1.0.27: a row that asks (Discard this draft?, Delete this ad for good?) puts the question on its own line under
//   the row, so it no longer runs over the where-pill. HARDCODING: HC-P-AMB1-2 gains W.board.countProofs.
// v1.0.29 (4 Dec 2026, Ad Maker Build S11 · Test 2) — CSS v1.0.26: the board's Task list rows line up with Ad Maker's.
//   JS unchanged apart from the version names.
// v1.0.28 (4 Dec 2026, Ad Maker Build S11 · Test 1) — CSS stays v1.0.25. Finish this ad passes each proof's picture
//   (v.picture, the one the cards show) with the set, so Ad Maker shows the saved picture on Check.
// v1.0.27 (4 Dec 2026, Ad Maker Build S11) — CSS v1.0.25. AD MAKER IS THE ONE WAY OUT; SAVED-AD ROWS WITHOUT A FOLD-OUT.
//   Jeff (4 Dec, canvas artboards "S11 step 1" and "S11 step 2", all yes).
//   · Step 1: a Saved, not sent row's one button is Finish this ad (no direct Send). On the inbxify side a pending
//     card's Send for approval and Send again do the same: both hand { kind: 'finish' } to the host (Ad Maker opens
//     the saved ad, or its whole proof set, on Check). The Publisher Portal side is unchanged.
//   · Step 2: a saved-ad row (Saved, not sent; With <who>; With the client; Sent back) has no chevron and no fold-out.
//     Its end slot is a trash: it asks in the row ("Delete this ad for good?", or "Delete these 2 proofs for good?" on
//     a proof set row, which deletes every waiting proof of the set), then the same ix-sales /ads/delete as a card.
//     The notice of what was deleted shows at the top of that stage. The row itself is no longer a click target.
//   · The client's name on every Task list row (taskRow o.cid) is a link: it opens Advertisers with that client open
//     (host hook opts.onOpenClient(cid); without one the board switches itself).
//   HC-P-AMS10-7 gains W.ix.act.finish, W.ix.del.askSet, W.task.openClient.
// v1.0.26 (4 Dec 2026, Ad Maker Build S10) — CSS v1.0.24. TASK LIST OPTION E2 (canvas artboard "Task list · option E2",
//   Jeff 4 Dec: "that looks good … move this to build"). Rows line up: five fixed columns on every row — client and
//   line · a small where-pill · one main button of fixed width · a second slot (Edit in Canva, or empty) · an end slot
//   (trash or chevron). No picture. Equal padding left and right. Main buttons are ink outlines on every row, never a
//   dark block (a stronger rule than the page's button style; Make keeps its shape colour). A Not started row shows
//   no number: in its place, in gold, why it is due ("Sold · due Dec 10", "Asked Dec 2", "Note Dec 3"). A row whose
//   shape is not known yet shows an empty chip of the same size (dashed outline), so the columns stay put.
//   IxAdsBoard.taskRow takes { name, sh, chip, no, tag, line, pill, pk, main, second, end, ask, cls, attrs }; ask, when
//   given, fills the three button columns (a "Discard this draft?" question and its buttons).
// v1.0.25 (4 Dec 2026, Ad Maker Build S10) — CSS v1.0.23. TASK LIST OPTION E: CLIENT FIRST, ONE A TO Z LIST A STAGE.
//   Jeff (4 Dec, canvas "Task list · option E", both questions yes): "I'm looking for clients. So client has to be
//   first"; where the ad is (In Canva, In Ad Maker …) is a small pill on the line, not a group of its own; no stark dark
//   contrast. Ruled: each stage is one list, A to Z by client, a client's jobs newest first.
//   · One row for every Task list line, from the board or the host (IxAdsBoard.taskRow): the client's name first; under
//     it the shape code, the job number (read from the ad's name; "No number" when it has none) and one line; a pill of
//     fixed width for where it is; the picture; the buttons; the chevron. The main button is an outline, not a block.
//   · Host hook opts.slotItems(stage) → [{ key, name, at, html }]: the host's rows (Ad Maker's In Canva, In Ad Maker and
//     Not started lines) are sorted in with the board's own; the stage's count is the list's length. opts.onRender(el)
//     runs after each draw. opts.slot / opts.slotCount still work for a host without slotItems.
//   · Pills (HC-P-AMS10-7, W.where): Not started · In Canva · In Ad Maker · In Ad Maker, idle · Saved, not sent ·
//     With <the publisher's contact> · With the client · Sent back.
// v1.0.24 (4 Dec 2026, Ad Maker Build S10) — CSS v1.0.22. DELETE FROM THE LIST TAB, SEVERAL AT ONCE. inbxify side only.
//   Jeff (4 Dec): "Add ability to delete on the List tab. Ideally a multi select approach to delete via a select button".
//   · Each row but the live ad has a tick box at its left; the header box ticks every row that can go (or clears them).
//     Shift-click ticks the range from the last box clicked. The live ad has none: ix-sales refuses to delete it.
//   · With one or more ticked, a bar above the table reads "3 selected", with Delete selected and clear.
//   · Delete selected opens the same red box as a card's Delete this ad: "Delete 3 ads for good?", what goes,
//     "This cannot be undone.", Delete 3 for good, cancel. It then calls the same ix-sales POST /ads/delete for each,
//     one after another ("Deleting 2 of 3…").
//   · Then one notice in the open customer's area says what was deleted and what is left to do (each ad's Canva design,
//     each line ix-sales keeps). An ad ix-sales refused stays ticked, and its Status reads "Not deleted: <why>".
//   HC-P-AMS10-6 gains W.list's select and delete words.
// v1.0.23 (4 Dec 2026, Ad Maker Build S10) — CSS v1.0.21. A FOURTH TAB, LIST. Jeff (4 Dec): "a 4th tab called List to the
//   right of Other versions that merely lists in reverse date order all the ads for this client - basic table with date,
//   name, type, status". Every version of every shape the customer has (current, pending, approved, not approved,
//   archived), newest first by the day it was saved (createdOn). Columns: Date (Dec 3, 2026), Name, Type (Banner …),
//   Status (the state in words: Live, Not sent, With publisher / Needs you, With advertiser, Sent back, Approved for
//   future use, Not approved, Archived). No buttons: the other tabs act. The tab's count is the number of ads. This file
//   serves the T-A Ads tab and the Publisher Portal, so both get the tab. HC-P-AMS10-6: W.rail.list, W.list.
// v1.0.22 (3 Dec 2026, Ad Maker Build S9 · Test 2) — CSS stays v1.0.20. NOT APPROVED PROOFS SHOW UNDER OTHER VERSIONS.
//   Jeff (3 Dec): after Doug's page saved "… v2 · Proof B" as Not approved, it was nowhere on the board. A version in
//   state 'idea' (ix-sales: approval "Not approved") was given its badge, words and Edit in Ad Maker in v1.0.19, but
//   Other versions listed only 'ready' and 'earlier', so it was never drawn. Other versions now has three parts in
//   order: Approved, in inventory · Not approved, kept for ideas · Archived; the tab's count includes Not approved.
// v1.0.21 (3 Dec 2026, Ad Maker Build S8 · Test 5b) — CSS v1.0.20. A PROOF SET IS ONE SAVE. Jeff saw three proofs in the
//   resend pop-up: an older "· Proof B" from an earlier set had the same name as the new set. Proofs now count as one set
//   only when they share the name and were saved within SET_WINDOW_MIN minutes of each other (HC-P-AMS8-6).
// v1.0.20 (3 Dec 2026, Ad Maker Build S8 · Test 5) — CSS v1.0.20. SEND AGAIN ON A PROOF SENDS ITS WHOLE SET.
//   Jeff (3 Dec): after taking an email back he had no way to send two proofs in one email again. Send again (or Send
//   for approval) on a card named "… · Proof A/B/C/D" now sends every proof of that name still waiting (not sent, with
//   the publisher, answered, or with the advertiser) in one email, in letter order; the pop-up shows each proof's
//   picture. A card that is not a proof sends itself only, as before.
// ============================================================
// INBXIFY · ix-ads-board · the Ads board, shared by the Publisher Portal and the T-A Ads tab
//
// v1.0.19 (2 Dec 2026, Ad Maker Build S8) — PROOF SETS, NOT APPROVED, APPROVE FOR FUTURE USE. JS only; CSS stays v1.0.18.
//   Needs ix-sales v1.3.28.
//   · A version whose approval is "Not approved" (ix-sales state 'idea': a proof the publisher did not pick) shows
//     "Not approved" and "Kept for ideas; it never runs." It never counts as waiting or to make. On the inbxify side
//     its card has Edit in Ad Maker (which opens it again) and Delete this ad.
//   · Proofs out in one email (sent.proofs > 1) read "Choosing from {n} {shape} proofs" on the Task list; they already
//     fold into one row a customer and shape.
//   · "Approve and hold" / "Approve & hold" read "Approve for future use"; "Approved and held" reads "Approved for
//     future use". (The Portal reads the same words: this file serves both sides.)
//   HARDCODING: HC-P-PP8-7 / HC-P-AMB1-2 gain the idea and proof-set words.
//
// v1.0.18 (2 Dec 2026, Ad Maker Build S7 · Step 2, Jeff: "do all the step 2; all those things are approved") — ONE 01 LIST.
//   JS + CSS v1.0.18.
//   · opts.ownNew (inbxify side): the host draws every 01 Not started row itself, in one list with its own jobs (ta-admaker
//     v4.12.54). The board then draws no rows of its own in 01; the box shows the host's slot and O.slotCount('new').
//   · API newItems(): every 01 item the board knows (open publisher requests; sold shapes with nothing running), each
//     { customer, shape, kind 'req'|'gap', request, at, sold, saved }, saved = how many versions the customer has.
//   · The board's Make buttons wear their shape's colour (ruled 2 Dec): Make banner blue, Make sidebar coral, Make
//     splash amber, Make text ad dark green. Classes ps-ad-mk-<shape> (CSS v1.0.18), shared with ta-admaker's rows.
//     HC-P-AMS7-5: the four shape colours (tokens --ps-blue-text, --ps-coral, --ps-amber, --ps-green).
// v1.0.17 (2 Dec 2026, Ad Maker Build S7 · Step 1) — EVERY SHAPE IS MADE IN AD MAKER. JS only; CSS stays v1.0.17.
//   Rulings (Jeff, 2 Dec, canvas "Ad Maker S7 · Text ads from print": "build"; "Splash: yes"):
//   · A Text ad request and a Splash request on the Task list get "Make text ad" / "Make splash" (onAction kind 'make'
//     with the request), like Make banner. "Mark this request done" is no longer offered: Ad Maker's Save closes the
//     request. (The reqdone path stays in the code for a shape the board might gain later that no tool makes.)
//   · A sold splash or text ad with nothing running: "Make splash" / "Make text ad" on its card, not "Tool coming".
//   · Splash and text ad versions get Edit in Ad Maker and Send for approval on their cards, like banner and sidebar
//     (ix-sales v1.3.25 builds a text ad's approval email from its ADS row).
//   · MAKES (HC-P-AMS7-2): the shapes this board offers to make, all four. Ad Maker v4.12.51 makes each one.
// v1.0.16 (28 Nov 2026, Ad Maker Build S6) — TAKE BACK LETS YOU PICK WHICH EMAILS. Ruling (Jeff, 28 Nov).
//   · With more than one approval email out for an ad, the card says how many ("2 approval emails out.").
//   · Take back this email then lists each one (who it went to, when, opened or not), each ticked; untick the ones
//     to keep. The button reads "Take back 2 emails" / "Take back 1 email" and is off with none ticked. Only the
//     ticked ones close (ix-sales v1.3.24 POST /ads/approval/withdraw with reviewIds). With one email out, nothing
//     changes. CSS v1.0.17 adds the list (.ps-ad-tbpick). HARDCODING: HC-P-AMB1-2 W.ix.tb gains pick words.
// v1.0.15 (27 Nov 2026, Ad Maker Build S6) — B2: "SEND FOR APPROVAL" ON A CARD OPENS THE APPROVAL EMAIL POP-UP. JS only.
//   Rulings (Jeff, 27 Nov, on the B2 mockup): one pop-up for the card and Ad Maker's Check, showing the whole email as
//   the publisher gets it, subject and message editable in place; a test goes to Jeff word for word.
//   · The card's "Send for approval" / "Send again" (and the Task list row's send button) open IxApprovalMail
//     (ix-approval-mail-v1.0.0.js, loaded before this file on the T-A page). The box that opened inside the card is gone.
//   · "Send email" in the pop-up sends, shows "Sent to …" with the link's last day, and reloads the board. Cancel or ✕
//     leaves the card as it was.
//   · CSS_VERSION now names v1.0.16, the CSS that loads (it said 1.0.13). The .ps-ad-sendbox rules in it are unused.
//   HARDCODING: HC-P-AMS6-4 W.ix.send is now the pop-up's sub line, bar and done words.
//
// v1.0.14 (26 Nov 2026, Ad Maker Build S4) — A SENT-BACK CARD'S PILL READS "SENT BACK". JS only; CSS stays v1.0.13.
//   Test 6 (26 Nov): on the inbxify side a sent-back version's pill said "To make" while the Task list files it under
//   "From the publisher, to do". Its pill is now "Sent back", like "Not sent" for an unsent one (same look, b-ix).
// v1.0.13 (25 Nov 2026, Ad Maker Build S4) — TASK LIST AND ADVERTISERS ARE TWO VIEWS. JS and CSS v1.0.13.
//   Ruling (Jeff, 25 Nov, by voice): the first Ads tab is a task list; the client list moves to its own tab, Advertisers.
//   · O.view / API setView('tasks' | 'advs') picks the inbxify side's view (the host's two tabs share one board, one read).
//   · tasks: four stages, Not started · In progress · With the publisher, waiting · From the publisher, to do. No
//     Resolved stage, no B · S · Sp · T column. A task row opens that customer's cards right under it (click again to
//     close); every path that opens a customer (Send for approval on a row, a decision) opens them under the
//     customer's first task row.
//   · advs: "Advertisers", with the line "Clients of this publisher with an ad, ad space sold or an ad request. Every
//     client is on the Clients tab.", the search and the B · S · Sp · T column. Only those clients are listed.
//   · The Portal side is unchanged.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.board.advs, advsNote; Resolved words dropped.
// v1.0.12 (25 Nov 2026, Ad Maker Build S4) — THE COVERAGE MARKS SHOW ON THE T-A PAGE. JS only; CSS stays v1.0.11.
//   Found 25 Nov (Test 4): on the T-A page the B · S · Sp · T column showed dashes and blanks only. The green "running"
//   dot was painted white by title-admin-page-design's background wildcard (section.publisher-wrapper *, !important),
//   because the board's root did not carry `ix-own` (that file's standing rule: every JS-rendered T-A surface puts
//   ix-own on its root). The root now does, on both sides (the Portal has no wildcard; no change there).
// v1.0.11 (25 Nov 2026, Ad Maker Build S4) — THE INBXIFY SIDE IN FIVE STAGES, IN THE ORDER OF THE WORK.
//   Ruling (Jeff, 25 Nov, by voice): the page reads like a document's status, not two boxes. Stages, top to bottom:
//     1 Not started                  publisher requests, sold shapes with nothing running
//     2 In progress                  designs in Canva not yet saved (the host's slot: ta-admaker's Drafts in Canva),
//                                    saved ads not sent for approval
//     3 With the publisher, waiting  an approval email out; the advertiser looking at it; the advertiser has answered
//                                    and the publisher decides
//     4 From the publisher, to do    sent back with changes asked for (the note carries the advertiser's words too:
//                                    ix-sales v1.3.18)
//     5 Resolved                     approved in the last {linkDays} days: made current, or approved and held
//   then the Client list. A send-back never goes back to Not started.
//   · Host hooks (inbxify side): O.slot(stage) → a DOM node placed at the top of that stage's box after each render;
//     O.slotCount(stage) → how many rows it holds (added to the box's count). API rerender() redraws without a read.
//   · The Portal side is unchanged (Needs action / Waiting).
//   HARDCODING: HC-P-AMB1-2 gains W.ix.board.stage, W.ix.board.none*, W.ix.board.done*.
// v1.0.10 (25 Nov 2026, Ad Maker Build S4) — A PENDING AD WITH NO APPROVAL EMAIL OUT IS NOT WITH THE PUBLISHER.
//   Ruling (Jeff, 25 Nov, after Test 2: "needs to move back to make, not sent… why would it stay in a state it is not?").
//   · On load, a version ix-sales calls 'needs' (Pending) with no open approval email (v.sent empty: never sent, taken
//     back, or the link ran out) becomes state 'unsent'. Both sides read it:
//     inbxify side: under To make, "New {shape} · not sent for approval", button Send for approval (opens the customer's
//       Pending versions with the send box); the card's pill "Not sent", its line "Pending · no approval email out.",
//       its buttons as before (Approve & make current, Approve & hold, Send for approval, Edit in Ad Maker).
//     Portal side: the publisher is not asked: "inbxify: New {shape} · being prepared" under Waiting, pill With inbxify,
//       no approve buttons, line "inbxify is still preparing this one. Nothing is needed from you yet."
//   · The line after a take-back is shorter ("Email taken back · link closed") and the line's links never wrap.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.board.unsent, W.ix.meta.unsent, W.ix.badge.unsent, W.ix.act.sendRow,
//   W.board.unsent, W.meta.unsent.
// v1.0.9 (25 Nov 2026, Ad Maker Build S4) — TAKE BACK AN APPROVAL EMAIL, KEEP THE AD. JS and CSS v1.0.9. inbxify side only.
//   Ruling (Jeff, 24 Nov, S4 B1; wording 25 Nov: "use a clearer question"): an action that stops an approval link but
//   keeps the ad, asked first.
//   · A card with an approval email out has a small "Take back this email" link on the left of the line that holds
//     "Delete this ad" (same line, so the card does not grow).
//   · It opens a box in the card: "Take back the approval email to <name>?", what happens (the link stops, the page
//     says it is closed, the ad stays pending, a new email can be sent any time), and, when it applies, that two
//     emails are open and both stop, or that the email also carries other ads and stops for them too.
//     Buttons: Take back the email, keep it.
//   · Take back the email calls ix-sales v1.3.17 POST /ads/approval/withdraw { publisher, adId } at once (not staged
//     for Save), reloads, and the card then says "Approval email taken back. Its link is closed." where the link was.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.tb.
//   AD REQUESTS (same version, found 24 Nov: nothing closed a request, so it stayed on To make and in Quill's count):
//   · A "To make" row for a request carries the request: onAction gets { kind:'make', …, request } (the oldest open one),
//     so the host can close it when the ad is saved.
//   · A request for a shape Ad Maker cannot make yet (splash, text ad) gets "Mark this request done" in place of the
//     greyed "Tool coming" (ruling of 10 Nov, Publisher Portal S9): ix-sales POST /ads/request/<id>/done at once,
//     then the board reloads and the row is gone.
//   · New API: findRequest(id) → { customer, shape, request } from the loaded board, or null (Quill's link, v4.12.0).
//   HARDCODING: HC-P-AMB1-2 gains W.ix.act.reqDone, W.ix.reqDone.
// v1.0.8 (23 Nov 2026, Ad Maker Build S3): the deleted notice also counts the picture files ix-sales v1.3.13 removed
//   from Uploadcare (deleted.files). CSS v1.0.8 is a version only. HARDCODING: HC-P-AMB1-2 gains W.ix.del.withFiles*.
// v1.0.7 (23 Nov 2026, Ad Maker Build S3) — THE DELETED NOTICE SITS WHERE THE WORK IS. JS and CSS v1.0.7.
//   Rulings (Jeff, 23 Nov, Test 5 on the live page): the notice was at the top of the page, scrolls away from the
//   customer being worked on, and was not seen; and there was no way to tell which MEDIA row went.
//   · The notice is drawn inside the open customer's area, above its cards. It is at the top of the page only when
//     that customer's row is closed.
//   · It now says what went with the ad, from ix-sales's answer: the ADS row, how many MEDIA rows, how many links
//     were stopped. Each picture still on Uploadcare is a link.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.del.with*, .pic.
// v1.0.6 (23 Nov 2026, Ad Maker Build S3) — DELETE AN AD FOR GOOD. JS and CSS v1.0.6. inbxify side only.
//   Ruling (Jeff, 23 Nov): Delete is a true delete, behind an acknowledgement that says it cannot be undone, and the
//   page then says what is left to do by hand.
//   · Every card that is not the current ad has a small "Delete this ad" link under its buttons.
//   · The link opens a red box in the card: what goes, "This cannot be undone.", Delete for good, cancel.
//   · Delete for good calls ix-sales POST /ads/delete { publisher, adId } at once (it is not staged for Save).
//     ix-sales refuses a current, scheduled or already-run ad and says why in the box.
//   · After it, a notice at the top of the page says what was deleted and what is left: the design in Canva (a link,
//     when the host knows the design: opts.designUrl(adId)), and each line ix-sales answers in "kept". The host is
//     told with opts.onDeleted(adId). The notice stays until closed.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.del.
// v1.0.5 (23 Nov 2026, Ad Maker Build S3) — CARDS IN A ROW ARE ONE HEIGHT. JS and CSS v1.0.5. Card changes are
//   inbxify side only; the folded board rows are both sides.
//   Rulings (Jeff, 23 Nov, Test 2 on the live page): a card must not change height because its line says more;
//   "Send again" was not seen as a small link.
//   · Cards in a row are the same height and their buttons sit on one line across the row (CSS). While a card's
//     Send box is open that card alone is taller.
//   · A pending card always has four buttons. Once an approval email is out the third reads "Send again" (it was
//     a small link beside the line, and the card dropped to three buttons).
//   · To make / With the publisher or advertiser: several versions of one customer waiting at the same step are
//     one row with a count ("3 versions"), not one row each.
//   HARDCODING: HC-P-AMB1-2 gains W.board.count (both sides).
// v1.0.4 (22 Nov 2026, Ad Maker Build S3) — SEND FOR APPROVAL HAPPENS IN THE CARD. JS and CSS v1.0.4.
//   Rulings (Jeff, 19 and 22 Nov): the button must not leave the page; the email is shown and can be changed before
//   it goes; the card must say an email went; an ad already with the publisher looks different when sent again.
//   inbxify side only (the Portal side is unchanged):
//   · A pending card has four buttons on an even grid: Approve & make current, Approve & hold (both staged in gold
//     and sent on Save, as inbxify), Send for approval, Edit in Ad Maker.
//   · Send for approval opens a box inside the card: Send to (the publisher's contact, or the staff login as a
//     test), Subject and Message filled in from ix-sales (POST /ads/send-approval preview:true) and editable, a
//     line saying what is added under the message, Send email, and cancel. Send email sends at once
//     (POST /ads/send-approval with the words), closes the box and reloads the board.
//   · Once an approval email is out, the card's line says so in bold and the third button is gone: a small
//     "Send again" link sits beside that line. Its box is headed "Send again" and says the earlier link keeps working.
//   · onAction no longer gets kind 'send'.
//   HARDCODING: HC-P-AMB1-2 gains W.ix.send (the box's words) and W.ix.act.sendAgain.
// v1.0.3 (19 Nov 2026, Ad Maker Build S3): version only, to pair with ix-ads-board-v1.0.3.css (the inbxify side's sections take
//   the Drafts in Canva card: Jeff, 19 Nov). No code change beyond the names.
// v1.0.2 (18 Nov 2026, Ad Maker Build S3) — INBXIFY'S OWN APPROVAL, AND APPROVAL BY EMAIL. JS only; the CSS stayed v1.0.1.
//   · inbxify side: Save sends as:"inbxify" with every decision, so ix-sales (v1.3.9) logs "inbxify for the publisher"
//     (the same Scenario G / 114 path as the publisher's own decision). The Portal side is unchanged.
//   · inbxify side: a pending version's card gains "Send for approval" (onAction kind 'send': the host opens it on
//     Ad Maker's Check screen, where the What happens choice lives). Its line says when an approval email is out,
//     to whom, and whether the link has been opened ("link not opened yet").
//   · Both sides: an approval made by inbxify reads "Approved by inbxify for <contact>".
//   · onLoad(customers, answer): the whole ix-sales answer is passed too (contact, you).
//   · ctx.publisher.contact is filled from the answer's contact when the host gave none (T-A).
//   HARDCODING: HC-P-AMB1-2 gains W.ix.act.send, W.ix.meta.sent*, W.meta.byInbxify.
// v1.0.1 (18 Nov 2026): version only, so the file pair matches ix-ads-board-v1.0.1.css (tokens). No code change.
// v1.0.0 (18 Nov 2026, Ad Maker Build S1) — LIFTED FROM ps-ads v1.0.12, ONE COPY FOR BOTH SIDES.
//   Everything ps-ads drew is here, unchanged for the Portal: the two boards, the client list with coverage
//   marks (B S Sp T: green dot running, red ring sold with nothing running, dash not sold), the open row's
//   Current · Pending · Other tabs, four equal Current cards, staging in gold, the save bar, the Ask email box,
//   Request new ads and Withdraw. ps-ads v1.0.13 is now a thin file that mounts this with side 'publisher'.
//   Every class keeps its ps-ad- name so the Portal's stylesheet rules apply as before; the stylesheet itself
//   moved to ix-ads-board-v1.0.1.css, which also carries the Portal's --ps-* tokens on .ix-ab for pages that do
//   not load ps-shell (T-A).
//
//   THE TWO SIDES (opts.side)
//   · 'publisher'  The Portal, as before. Needs action · Waiting (fixed height, scrolling inside); the publisher's
//                  actions on cards (approve, hold, ask, send back, make current, restore); Request new ads.
//   · 'inbxify'    The T-A Ads tab (seed rulings 3 and 4, 14 Nov). The same items sorted from inbxify's side:
//                  "To make" (sent back, requested, sold with nothing running) and "With the publisher or
//                  advertiser" (waiting for the publisher's OK, advertiser answered, link out), STACKED full width,
//                  no height cap (the page grows), then the client list. Cards carry inbxify's actions instead:
//                  Edit in Ad Maker on a running or pending version; Make sidebar / Make banner on a sold shape
//                  with nothing running; Approve & make current on a pending version (staged in gold, written by
//                  Save through ix-sales /ads/<id>/decide under the staff login); Open in Ad Maker on a sent-back
//                  version. "To make" rows carry the same action as a button. No Request box, no Ask, no Send back.
//
//   API
//     IxAdsBoard.mount(node, opts) → { refresh(), state(), destroy() }
//       opts.side        'publisher' | 'inbxify'
//       opts.api         function (path, { method, body, label }) → Promise<{ ok, status, json }>  (ix-sales, signed)
//       opts.publisher   { id, name, contact }
//       opts.who         { staff, email, name }
//       opts.info        function (badgeProps) → html, or null (the ⓘ badge belongs to the host surface)
//       opts.placeholder function (rows, cols) → html, optional (ps-shell's)
//       opts.title       the h1 words, or '' for none (T-A draws its own header)
//       opts.onAction    function ({ kind, customer, shape, version }) — 'make' | 'edit' | 'open' (inbxify side)
//       opts.designUrl   function (adId) → the Canva address of that ad's design, or '' (inbxify side, v1.0.6)
//       opts.onDeleted   function (adId, answer) after an ad is deleted for good (inbxify side, v1.0.6)
//       opts.deepCustomer a customer id to open on load (the Portal's ?customer=)
//
//   DATA One read: ix-sales GET /ads?publisher=<id> (v1.3.7 adds brand per customer; this file passes it through
//   in state().customers for the host). Writes: /ads/<id>/decide, /ads/ask, /ads/request, /ads/request/file,
//   /ads/request/<id>/withdraw, exactly as ps-ads v1.0.12.
//
//   HARDCODING (provisional ids; the ps-ads ids carry over)
//     HC-P-PP8-7  W: every word, in one object; W.ix holds the inbxify side's words.
//     HC-P-PP8-8  SH / SHN: the four shapes (ix-sales's shapes[] wins when it answers them).
//     HC-P-PP9-7  BOARD_ROWS_PX: the Portal boards' fixed height (publisher side only).
//     HC-P-AMB1-2 the inbxify side's action words (W.ix.act).
// ============================================================
(function () {
  'use strict';
  var VERSION = '1.0.44', CSS_VERSION = '1.0.33', FILE = 'ix-ads-board-v' + VERSION + '.js';
  var SH = ['banner', 'sidebar', 'splash', 'text'];                        // HC-P-PP8-8
  var MAKES = { banner: 1, sidebar: 1, splash: 1, text: 1 };   // v1.0.17 · HC-P-AMS7-2: the shapes Ad Maker makes
  var SHN = { banner: 'Banner', sidebar: 'Sidebar', splash: 'Splash', text: 'Text ad' };
  var W = {                                                              // HC-P-PP8-7
    title: 'Ads',
    search: 'Find a customer',
    own: { you: 'You', adv: 'Advertiser', ix: 'inbxify' },
    tip: { you: 'Your move: approve, hold, send back or ask the advertiser', adv: 'Waiting on the advertiser',
           ix: 'inbxify’s move: making or fixing this ad', ok: 'Approved and running', dash: 'Not sold', req: 'New ad requested' },
    emptyAll: 'No customers yet. A customer shows here once one of your titles, ads or sales records names it.',
    emptyQ: 'No customer matches that name.',
    badge: { you: 'Needs you', adv: 'With advertiser', ix: 'With inbxify', ok: 'This one is live', ready: 'Approved for future use', earlier: 'Earlier', idea: 'Not approved' },   // v1.0.19: idea
    meta: { unsent: 'inbxify is still preparing this one. Nothing is needed from you yet.',
      currentBy: 'Approved {by}, {on}.', byLink: 'on the approval link by {by}', byLinkNone: 'on the approval link', byStaff: 'by {by} for the client', byPerson: 'by {by}', testMark: ' (test email)', runningSince: 'Running since {on}.', runningUnknown: 'Running since before the portal kept dates.',   // v1.0.43: the Proofs tab's words · v1.0.44: the comment no longer swallows runningSince
      needs: 'New version, waiting for your OK.', needsMade: 'Made {on}.',
      answered: '{who} answered on {on}: {answer}{more} It runs once you approve it.',
      ansOk: 'approved it.', ansChange: 'asked for changes.',
      adv: 'With the advertiser. You can still decide now.',
      back: 'Sent back by {by}, {on}: {note} inbxify is making a new version.',
      ready: 'Approved for future use{by}. Not running yet.', readyBy: ' {by}, {on}',
      idea: 'Not approved{by}. Kept for ideas; it never runs.',   // v1.0.19
      earlier: 'Ran {from} to {to}.', earlierTo: 'Ran until {to}.', earlierUnknown: 'Ran before the portal kept dates.',
      archived: ' Archived.',
      stale: 'Last ran {ago}. Prices, dates or the offer may have changed, so it comes back through Needs you for a fresh OK.',
      agoMonths: '{n} months ago', agoUnknown: 'at an unknown date'
    },
    act: { current: 'Approve and make current', hold: 'Approve for future use', ask: 'Ask the advertiser', back: 'Send back',
           make: 'Make current', makeAgain: 'Make current again', restore: 'Restore for future use', review: 'Restore for review' },   // v1.0.19: future use
    onSave: 'On save: {what}',
    cancel: 'Cancel',
    askNote: 'Every ad you mark this way for {name} goes in one link, good for {days} days. Save opens your email with the link; you add the address.',
    noteLabel: 'What should change? inbxify sees this note.',
    notePh: 'For example: use the new logo, make the phone number bigger',
    noteNeed: 'Add a note before you save.',
    rail: { current: 'Current versions', process: 'Pending versions', ready: 'Approved, in inventory', idea: 'Not approved, kept for ideas', other: 'Other versions', archived: 'Archived', list: 'List' },
    notSoldShort: 'Not sold', noRunShort: 'Nothing running yet',
    avail: { head: 'Ads available', one: '1 approved, none running', many: '{n} approved, none running', all: 'See all {n}' },   // v1.0.41 · rule 7
    task: { openClient: 'Open {name} on Advertisers' },   // v1.0.27
    where: { todo: 'Not started', canva: 'In Canva', maker: 'In Ad Maker', idle: 'In Ad Maker, idle', saved: 'Saved, not sent', pub: 'With {who}', client: 'With the client', back: 'Sent back' },   // v1.0.25
    noNo: 'No number',
    list: { date: 'Date', name: 'Name', type: 'Type', status: 'Status', none: 'No ads yet.',   // v1.0.23
            st: { current: 'Live', unsent: 'Not sent', needs: 'Needs you', answered: 'Needs you', adv: 'With advertiser', back: 'Sent back', ready: 'Approved for future use', idea: 'Not approved', earlier: 'Archived' },
            stIx: { needs: 'With publisher', answered: 'With publisher' },
            selAll: 'Tick every ad that can be deleted', sel: 'Tick {name}', live: 'The live ad cannot be deleted.', nSel: '{n} selected', del: 'Delete selected', clear: 'clear',
            askN: 'Delete {n} ads for good?', goN: 'Delete {n} for good', going: 'Deleting {i} of {n}\u2026', notDel: 'Not deleted: {msg}', goneN: '{n} ads' },   // v1.0.24
    colNone: { process: 'Nothing pending.', ready: 'None in inventory.', idea: 'None kept for ideas.', archived: 'None archived.' },
    linkOut: 'Approval link out: good until {until}', linkOpened: 'Opened {on}', linkNotOpened: 'Not opened yet', copyLink: 'Copy link', copied: 'Link copied.', copyFail: 'Could not copy. The link is: {url}',
    answeredBox: '{who} answered on {on}.',
    save: { n1: '1 change to save', n: '{n} changes to save', need: 'A send-back needs a note.', save: 'Save', saving: 'Saving your changes…',
            steps: ['Checking your login', 'Saving the approvals', 'Pointing the site at the new ads', 'Making the advertiser links', 'Confirming each one was written'],
            line: '{name}, {shape}: {what}' },
    saved: '{n} saved.', savedOne: '1 change saved.', savedPart: '{ok} saved, {bad} not saved. {msg}',
    unconfirmed: 'Saved, but Webflow did not confirm: {list}. Reload to check.',
    loadFail: 'The ads could not be read: {msg}',
    mail: { head: 'Your message to {name}', subject: 'Subject', open: 'Open in my mail program', copy: 'Copy subject and message', copied: 'Message copied.', close: 'Done', note: 'To is left blank: add the advertiser’s address. The link in the message is also under In-process versions.' },
    api: { ads: 'Reading the ads', decide: 'Saving {what}', ask: 'Making the link for {name}', request: 'Sending the request to inbxify', file: 'Uploading {name}', withdraw: 'Withdrawing the {shape} request' },
    board: { count: '{n} versions', countProofs: '{n} proofs',   // v1.0.30: countProofs
      action: 'Needs action', waiting: 'Waiting', list: 'Client list', since: 'since {on}', more: ' · +{n} more',
      noneAction: 'Nothing needs you.', noneWaiting: 'Nothing is waiting.', ix: 'inbxify:', adv: 'Advertiser:',
      needs: 'Approve the new {shape}', needsSet: 'Choose from {n} {shape} proofs', answered: 'Advertiser answered on the {shape}', back: 'New {shape} · you sent it back',
      advIn: 'Reviewing the new {shape}', req: 'New {shape} · you asked for it', gap: '{Shape} · sold, none yet', avail: '{Shape} · ads available, none running', unsent: 'New {shape} · being prepared',
      cols: { customer: 'Customer', next: 'Next step', since: 'Since' },
      cov: { live: 'Running', gap: 'Sold, nothing running', avail: 'Ads available, none running', no: 'Not sold' }
    },
    req: {
      button: 'Request new ads', head: 'Request new ads', sub: '{name}',
      which: 'Which ads', tickAll: 'Tick all four', when: 'Wanted by', optional: 'optional', note: 'Note for inbxify',
      notePh: 'What should the new ad say or show? An offer, an event, a season, new photos, or changes to the current ad. Add files below if the advertiser sent any.',
      noteNeed: 'A note is needed: say what the new ads should say or show.', files: 'Files', addFiles: 'Add photos or files', remove: 'Remove', uploading: 'uploading…',
      fileFail: '{name} did not upload: {msg}', tooBig: '{name} is over 20 MB.',
      whatNone: 'Tick at least one ad and write a note.', whatNote: 'Write a note to send the request.', whatFiles: 'Wait for the files to finish uploading.',
      what: 'Sends a request for a new {list} to inbxify{when}.', whatWhen: ', wanted by {on}', and: ' and ',
      send: 'Send request', sending: 'Sending the request to inbxify…', cancel: 'Cancel',
      sent: 'Request sent to inbxify: new {list} for {name}.', fail: 'The request was not sent: {msg}',
      one: 'New {shape} requested {on}', many: '{n} new {shapes} requested, the latest {on}',
      wanted: 'Wanted by {on}', withIx: 'with inbxify', withIxCap: 'With inbxify', asked: 'Asked by {who}', withdraw: 'Withdraw',
      confirm: 'Withdraw the {shape} request?', keep: 'Keep it', withdrawn: 'The {shape} request for {name} was withdrawn.', wdFail: 'The request was not withdrawn: {msg}',
      plural: { banner: 'banners', sidebar: 'sidebars', splash: 'splashes', text: 'text ads' }
    },
    // ── the inbxify side (T-A Ads tab) · HC-P-AMB1-2 ──
    ix: {
      lockLine: 'To change this ad, take back the email, then use Finish this ad on the Task list.',   // v1.0.31
      unsentLine: 'Not sent yet. Use Finish this ad to send it or change it.',   // v1.0.34: the same row under the buttons
      board: { action: 'To make', waiting: 'With the publisher or advertiser', noneAction: 'Nothing to make.', noneWaiting: 'Nothing is out with the publisher or an advertiser.',
               pub: 'Publisher:', adv: 'Advertiser:',
               back: 'New {shape} · sent back by the publisher', req: 'New {shape} · the publisher asked for it', gap: '{Shape} · sold, nothing running', avail: '{Shape} · ads available, none running',
               needs: 'Approving the new {shape}', needsSet: 'Choosing from {n} {shape} proofs', answered: 'Advertiser answered on the {shape}', advIn: 'Reviewing the new {shape}', unsent: 'New {shape} · not sent for approval',
               stage: { 'new': 'Not started', wip: 'In progress', wait: 'With the publisher, waiting', todo: 'From the publisher, to do' },   // v1.0.11 (v1.0.13: no Resolved)
               advs: 'Advertisers', advsNote: 'Clients of this publisher with an ad, ad space sold or an ad request. Every client is on the Clients tab.',
               none: { 'new': 'Nothing waiting to be started.', wip: 'Nothing in progress.', wait: 'Nothing is out with the publisher or an advertiser.', todo: 'Nothing has come back from the publisher.' } },
      act: { seed: 'New job from this', edit: 'Edit in Ad Maker', open: 'Open in Ad Maker', make: 'Make {shape}', approve: 'Approve & make current', makeCurrent: 'Make current', coming: 'Tool coming', send: 'Send for approval', sendAgain: 'Send again', hold: 'Approve for future use', sendRow: 'Send for approval', finish: 'Finish this ad', remind: 'Send a reminder', takeBack: 'Take back this email' },   // v1.0.31: remind, takeBack   // v1.0.27: finish
        vac: { link: 'Remove as current', ask: 'Remove this {shape} as current?', what: 'Nothing runs as {name}’s {shape} until you make another version current. Issues already built keep it.',   // v1.0.36 · HC-P-AMS14b-5
          keep: 'Remove', del: 'Remove and delete', never: 'Delete cannot be undone.', going: 'Removing…', cancel: 'cancel', label: 'Removing the ad as current',
          done: '{name}’s {shape} is removed as current. Nothing runs in its place.', kept: 'Removed as current, but not deleted: {why}', fail: 'Not removed: {msg}' },
        del: { link: 'Delete this ad', ask: 'Delete this ad for good?', askSet: 'Delete these {n} proofs for good?', trash: 'Delete for good', what: 'The ad comes off the site. Any approval link for it stops working.', never: 'This cannot be undone.', go: 'Delete for good', going: 'Deleting\u2026', cancel: 'cancel',
          done: 'Deleted: {name}', withHead: 'Deleted with it:', withAd: 'the ADS row', withMedia1: '1 MEDIA row (the one holding its picture)', withMediaN: '{n} MEDIA rows (the ones holding its pictures)', withMedia0: 'no MEDIA row (none held its picture)', withFiles1: 'its picture file on Uploadcare', withFilesN: '{n} picture files on Uploadcare', withLinks1: '1 open link stopped', withLinksN: '{n} open links stopped', withBlocks1: '1 newsletter block cleared', withBlocksN: '{n} newsletter blocks cleared', pic: 'picture file', left: 'Left for you to do:', canva: 'Open the design in Canva and move it to trash (File > Move to trash).', close: 'close', fail: 'Not deleted: {msg}', deleting: 'Deleting the ad' },
        orph: { head: 'No customer', note: 'Ads not linked to any client. They never run; delete the ones you do not need.', noTitle: 'no title', made: 'made {on}', trash: 'Delete for good',
          ask: 'Delete {name} for good?', what: 'It comes off the site and off any newsletter block that uses it, sent or not. This cannot be undone.', go: 'Delete for good', going: 'Deleting\u2026', cancel: 'cancel', fail: 'Not deleted: {msg}' },   // v1.0.39
        tb: { link: 'Take back this email', ask: 'Take back the approval email to {to}?', what: 'The link in it stops working. If it is opened, the page says the link is closed. The ad stays pending, and you can send a new email at any time.',
          two: '{n} approval emails for this ad are open. All of them stop.', others1: 'That email also carries 1 other ad. Its link stops for that ad too.', othersN: 'That email also carries {n} other ads. Its link stops for them too.',
          others1Pl: 'Those emails also carry 1 other ad. Their links stop for that ad too.', othersNPl: 'Those emails also carry {n} other ads. Their links stop for them too.', goPl: 'Take back the emails',
          go: 'Take back the email', goN: 'Take back {n} emails', go1: 'Take back 1 email', pickHead: 'Tick the emails to take back:', pickTo: 'To {to} · sent {on}', pickOpened: 'opened {on}', pickUnopened: 'not opened', pickNone: 'Tick at least one email.', whatPl: 'Each link you tick stops working. If it is opened, the page says the link is closed. The links you leave unticked keep working. The ad stays pending.', count: '{n} approval emails out.', going: 'Taking back\u2026', keep: 'keep it', done: 'Email taken back \u00b7 link closed', fail: 'Not taken back: {msg}', label: 'Taking back the approval email' },
        send: { first: 'Pending · not sent yet', again: 'sending again: the link sent to {name} on {on} keeps working', go: 'Send email', going: 'Sending…', loading: 'Reading the email…',   // v1.0.15: the pop-up's words (HC-P-AMS6-4)
          bar: 'Send emails {to}. The ad stays Pending until the answer comes back.', done: 'Sent to {to}', doneTest: 'Test email sent to {to}', doneLine: 'The link works until {until}. The card on the Task list now shows the email is out.',
          fail: 'The email was not sent: {msg}', missing: 'The approval email pop-up (ix-approval-mail) is not on this page. Add it to the page’s loader list.' },
      meta: { sent: 'Approval email sent to {to} on {on}.', sentTest: 'Test approval email sent to {to} on {on}.', sentUnopened: 'Link not opened yet.', sentOpened: 'Link opened {on}.', sentUntil: 'Good until {until}.',
              unsent: 'Pending · no approval email out.', needs: 'Pending with the publisher since {on}.', answered: 'The advertiser answered on {on}; the publisher decides.', adv: 'Out with the advertiser.', back: 'Sent back by the publisher, {on}: {note}' },
      tip: { you: 'With the publisher: waiting for their OK', adv: 'Waiting on the advertiser', ix: 'To make: inbxify’s move' },
      badge: { you: 'With publisher', adv: 'With advertiser', ix: 'To make', unsent: 'Not sent', back: 'Sent back' },
      save: { steps: ['Checking your login', 'Saving the approvals', 'Pointing the site at the new ads', 'Confirming each one was written'] }
    }
  };
  var PLUS = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
  var TRASH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';   // v1.0.27
  var CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var BOARD_ROWS_PX = 268;   // HC-P-PP9-7 (publisher side only)

  // v1.0.25 · one Task list row for the board and its host (Option E)
  var JOB_NO = /^(BA|SB|SPL|TXA)-(\d{3,})(?= \u00b7 |$)/, CODE_OF = { banner: 'BA', sidebar: 'SB', splash: 'SPL', text: 'TXA' };
  function jobNoOf(name) { var m = JOB_NO.exec(String(name || '')); return m ? m[1] + '-' + m[2] : ''; }
  function taskRow(o) {   // v1.0.26 · option E2: { name, cid, sh, chip, no, tag, line, pill, pk, main, second, end, ask, cls, attrs } (v1.0.27: cid makes the name a link to Advertisers)
    var code = CODE_OF[o.sh] || '', chip = code ? '<span class="ecode c-' + esc(o.sh) + '">' + code + '</span>' : o.chip ? '<span class="ecode empty" aria-hidden="true"></span>' : '';
    var noH = o.no ? '<b class="eno">' + esc(o.no) + '</b>' : o.tag ? '<b class="etag">' + esc(o.tag) + '</b>' : o.no === '' ? '<span class="enn">' + esc(W.noNo) + '</span>' : '';
    var acts = o.ask ? '<span class="eask">' + o.ask + '</span>' : '<span class="em">' + (o.main || '') + '</span><span class="es">' + (o.second || '') + '</span><span class="et">' + (o.end || '') + '</span>';
    var nm = o.cid ? '<button type="button" class="en en-a" data-advopen="' + esc(o.cid) + '" title="' + esc(fill(W.task.openClient, { name: o.name || '' })) + '">' + esc(o.name || '') + '</button>' : '<span class="en" title="' + esc(o.name || '') + '">' + esc(o.name || '') + '</span>';   // v1.0.27
    return '<div class="ps-ad-erow ' + (o.cls || '') + '"' + (o.attrs || '') + '><span class="ec">' + nm + '<span class="e2">' + chip + noH +
      '<span class="el" title="' + esc(o.line || '') + '">' + esc(o.line || '') + '</span></span></span>' +
      '<span class="ep">' + (o.pill ? '<span class="ps-ad-wp wp-' + esc(o.pk || 'todo') + '" title="' + esc(o.pill) + '">' + esc(o.pill) + '</span>' : '') + '</span>' + acts + '</div>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function day(v) { if (!v) return ''; var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v)); var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(v); if (isNaN(d)) return String(v).slice(0, 10); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }

  function create(node, opts) {
    var el = node, O = opts || {}, side = O.side === 'inbxify' ? 'inbxify' : 'publisher', IX = side === 'inbxify';
    var ctx = { api: O.api, publisher: O.publisher || {}, who: O.who || {}, info: O.info || null, placeholder: O.placeholder || null };
    var S;
    function approver() { var p = ctx.publisher || {}; return p.contact || p.name || 'the publisher'; }
    function byWho(d) {   // v1.0.43: who answered, as the Proofs tab says it (was the publisher's contact for every answer)
      d = d || {}; var raw = String(d.by || '').trim(), t = /^inbxify \(test email\)\s*\u00b7?\s*/i, test = t.test(raw);
      var name = test ? raw.replace(t, '') + W.meta.testMark : raw.replace(/^inbxify for the publisher\s*\u00b7?\s*/i, '').replace(/\s*\u00b7\s*(by email link|from the approval link)$/i, '');   // v1.0.44: a staff answer is logged "inbxify for the publisher · <login>"
      if (/^the approval link$/i.test(name) || name === W.meta.testMark) name = '';
      if (d.via === 'email') return name ? fill(W.meta.byLink, { by: esc(name) }) : W.meta.byLinkNone;
      if (d.inbxify) return fill(W.meta.byStaff, { by: esc(name && !/^inbxify$/i.test(name) ? name : 'inbxify') });
      return fill(W.meta.byPerson, { by: esc(name || approver()) });
    }
    function toast(msg, v, key) { if (window.IxToast) window.IxToast.show(msg, v, { key: 'ix-ab:' + key }); else console.log('[ix-ads-board]', msg); }
    function B() { return IX ? Object.assign({}, W.board, W.ix.board) : W.board; }

    // ── data shape helpers ──
    function cust(id) { return S.customers.find(function (c) { return c.id === id; }); }
    function vOf(c, sh) { return c.shapes[sh].versions; }
    function curOf(c, sh) { var id = c.shapes[sh].current; return vOf(c, sh).find(function (v) { return v.id === id; }) || null; }
    function findV(id) { for (var i = 0; i < S.customers.length; i++) { var c = S.customers[i]; for (var j = 0; j < SH.length; j++) { var v = vOf(c, SH[j]).find(function (x) { return x.id === id; }); if (v) return { v: v, c: c, sh: SH[j] }; } } return null; }
    function vOwn(v) { return ({ needs: 'you', answered: 'you', adv: 'adv', back: 'ix', unsent: 'ix' })[v.state] || null; }   // v1.0.10: unsent
    function owners(c, sh, forCell) {
      var vs = vOf(c, sh), o = [];
      var has = function (st) { return vs.some(function (v) { return v.state === st; }); };
      if (has('needs') || has('answered')) o.push('you');
      if (has('back') || has('unsent') || (!forCell && reqsOf(c, sh).length) || (!curOf(c, sh) && c.shapes[sh].sold && !has('needs') && !has('answered') && !has('adv'))) o.push('ix');
      if (has('adv')) o.push('adv');
      if (o.length) return o;
      return [curOf(c, sh) ? 'ok' : 'dash'];
    }
    function reqsOf(c, sh) { return (c.shapes[sh] && c.shapes[sh].requests) || []; }
    function anyReq(c) { return SH.some(function (sh) { return reqsOf(c, sh).length; }); }
    function viewing(c, sh) {
      var id = S.view[c.id + '|' + sh], v = id && vOf(c, sh).find(function (x) { return x.id === id; });
      if (v) return v;
      var vs = vOf(c, sh), order = ['needs', 'answered', 'adv', 'back', 'unsent', 'ready'];
      if (curOf(c, sh)) return curOf(c, sh);
      for (var i = 0; i < order.length; i++) { var f = vs.find(function (x) { return x.state === order[i]; }); if (f) return f; }
      return vs[0] || null;
    }
    function art(v, sh, th) {
      var p = v.picture || '';
      if (/^https?:\/\//.test(p)) return '<img class="ps-ad-img' + (th ? ' th' : '') + '" src="' + esc(p) + '" alt="' + esc(SHN[sh] + ': ' + v.name) + '" loading="lazy">';
      return '<div class="ps-ad-textad' + (th ? ' th' : '') + '"><b>' + esc(v.name) + '</b><div>' + esc(p) + '</div></div>';
    }
    function agoWords(v) { return v.monthsAgo == null ? W.meta.agoUnknown : fill(W.meta.agoMonths, { n: v.monthsAgo }); }
    function metaFor(v, c) {
      var d = v.decided || {}, L = v.link || {}, M = W.meta;
      if (IX) {   // the same facts, said from inbxify's side
        var b0 = v.sentBack || {};
        var s0 = v.sent ? fill(v.sent.test ? W.ix.meta.sentTest : W.ix.meta.sent, { to: esc(v.sent.test ? v.sent.to : (v.sent.toName || v.sent.to)), on: day(v.sent.sentAt) }) + ' ' + (v.sent.openedAt ? fill(W.ix.meta.sentOpened, { on: day(v.sent.openedAt) }) : W.ix.meta.sentUnopened) + ' ' + fill(W.ix.meta.sentUntil, { until: day(v.sent.until) }) + (Number(v.sent.links) > 1 ? ' ' + fill(W.ix.tb.count, { n: v.sent.links }) : '') : '';   // v1.0.2 · v1.0.16: the count
        if (v.sent && (v.state === 'needs' || v.state === 'answered' || v.state === 'adv')) { var p0 = s0.indexOf('. ') + 1; return '<b>' + s0.slice(0, p0) + '</b>' + s0.slice(p0); }   // v1.0.4
        if (v.state === 'unsent') return W.ix.meta.unsent;   // v1.0.10
        if (v.state === 'needs') return fill(W.ix.meta.needs, { on: day(v.createdOn) });
        if (v.state === 'answered') return fill(W.ix.meta.answered, { on: day(L.answeredAt) }) + (L.answer === 'change' && (L.change || L.like) ? ' <q>' + esc(L.change || L.like) + '</q>' : '');
        if (v.state === 'adv') return W.ix.meta.adv;
        if (v.state === 'back') return fill(W.ix.meta.back, { on: day(b0.at), note: b0.note ? '<q>' + esc(b0.note) + '</q>' : '' });
      }
      switch (v.state) {
        case 'current': return [v.ranFrom ? fill(M.runningSince, { on: day(v.ranFrom) }) : M.runningUnknown, d.at ? fill(M.currentBy, { by: byWho(d), on: day(d.at) }) : ''].filter(Boolean).join(' ');
        case 'unsent': return M.unsent;   // v1.0.10
        case 'needs': return M.needs + (v.createdOn ? ' ' + fill(M.needsMade, { on: day(v.createdOn) }) : '');
        case 'answered': return fill(M.answered, { who: esc(L.answeredBy || 'The advertiser'), on: day(L.answeredAt), answer: L.answer === 'approve' ? M.ansOk : M.ansChange,
          more: L.answer === 'change' ? ' <q>' + esc([L.like && ('Likes: ' + L.like), L.change && ('Change: ' + L.change)].filter(Boolean).join(' ')) + '</q>' : '' });
        case 'adv': return M.adv;
        case 'back': var b = v.sentBack || {}; return fill(M.back, { by: esc(approver()), on: day(b.at), note: b.note ? '<q>' + esc(b.note) + '</q>' : '' });
        case 'ready': return fill(M.ready, { by: d.at ? fill(M.readyBy, { by: byWho(d), on: day(d.at) }) : '' });
        case 'idea': return fill(M.idea, { by: d.at ? fill(M.readyBy, { by: byWho(d), on: day(d.at) }) : '' });   // v1.0.19
        case 'earlier': return (v.ranFrom && v.ranTo ? fill(M.earlier, { from: day(v.ranFrom), to: day(v.ranTo) }) : v.ranTo ? fill(M.earlierTo, { to: day(v.ranTo) }) : M.earlierUnknown) + (v.archived ? M.archived : '');
      }
      return '';
    }
    function stagedWhat(g, v) { return g.act === 'make' && v.state === 'earlier' ? W.act.makeAgain : g.act === 'current' && IX ? W.ix.act.approve : W.act[g.act]; }

    // ── drawing ──
    function infoHTML() {
      if (!ctx.info) return '';
      return ctx.info({ file: FILE, version: VERSION, title: W.title,
        blurb: (IX ? 'To make and With the publisher or advertiser at the top, then the Client list: every customer of the publisher, the next step in words, and coverage per shape. ' : 'Needs action and Waiting at the top (fixed height, scrolling inside), then the Client list: every customer, the next step in words, and coverage per shape. ') +
          'Each customer opens to its versions. Choices are staged (gold) until Save. Reads: ix-sales GET /ads?publisher= (versions from ix-issue-data /customer-ads, sold shapes from sales records, links and decisions from PUBLISHER REVIEWS). Saves: ix-sales POST /ads/<id>/decide (Scenario G for approvals, 114 for current ads, each echo checked; every decision logged in PUBLISHER REVIEWS)' + (IX ? '.' : ' and POST /ads/ask (one PUBLISHER REVIEWS row per link; the email opens in your own mail program). Request new ads: POST /ads/request, files through POST /ads/request/file (Uploadcare), Withdraw through POST /ads/request/<id>/withdraw; Ad Maker closes a request when it saves the job.') + ' Run dates come from ADS Run Log, written by 114 through ix-sales /run-log.',
        scenarios: ['G', '114'], companions: 'ix-ads-board-v' + CSS_VERSION + '.css · ix-sales v1.3.10 · ix-issue-data /customer-ads' });
    }
    function covMark(c, sh) {
      var live = !!curOf(c, sh), sold = !!c.shapes[sh].sold, k = live ? 'live' : sold ? 'gap' : 'no', av = !live && vOf(c, sh).some(function (v) { return v.state === 'ready'; });   // v1.0.41
      return '<span class="ps-ad-cv ' + k + '" title="' + esc(SHN[sh] + ': ' + (av ? W.board.cov.avail : W.board.cov[k])) + '"><i></i></span>';
    }
    function covRow(c) { return '<span class="ps-ad-cov">' + SH.map(function (sh) { return covMark(c, sh); }).join('') + '</span>'; }
    function covHead() { return '<span class="ps-ad-covh">' + SH.map(function (sh) { return '<span title="' + esc(SHN[sh]) + '">' + esc({ banner: 'B', sidebar: 'S', splash: 'Sp', text: 'T' }[sh] || SHN[sh].charAt(0)) + '</span>'; }).join('') + '</span>'; }
    function stageOf(it) { return it.kind === 'back' ? 'todo' : it.kind === 'unsent' ? 'wip' : (it.who === 'you' || it.who === 'adv') ? 'wait' : 'new'; }   // v1.0.11
    function itemsOf(c) {   // every thing in motion for one customer: { who: you|ix|adv, words, at, tab, sh, kind, v }
      var out = [], Bd = B();
      SH.forEach(function (sh) {
        var low = SHN[sh].toLowerCase(), cap = SHN[sh];
        vOf(c, sh).forEach(function (v) {
          var L = v.link || {}, sb = v.sentBack || {};
          if (v.state === 'needs') out.push({ who: 'you', words: v.sent && v.sent.proofs > 1 ? fill(Bd.needsSet, { shape: low, n: v.sent.proofs }) : fill(Bd.needs, { shape: low }), at: v.createdOn, tab: 'process', sh: sh, kind: 'needs', v: v });   // v1.0.19: a proof set
          else if (v.state === 'answered') out.push({ who: 'you', words: fill(Bd.answered, { shape: low }), at: L.answeredAt || v.createdOn, tab: 'process', sh: sh, kind: 'answered', v: v });
          else if (v.state === 'back') out.push({ who: 'ix', words: fill(Bd.back, { shape: low }), at: sb.at || v.createdOn, tab: 'process', sh: sh, kind: 'back', v: v });
          else if (v.state === 'adv') out.push({ who: 'adv', words: fill(Bd.advIn, { shape: low }), at: L.sentAt || v.createdOn, tab: 'process', sh: sh, kind: 'adv', v: v });
          else if (v.state === 'unsent') out.push({ who: 'ix', words: fill(Bd.unsent, { shape: low }), at: v.createdOn, tab: 'process', sh: sh, kind: 'unsent', v: v });   // v1.0.10
        });
        reqsOf(c, sh).forEach(function (r) { out.push({ who: 'ix', words: fill(Bd.req, { shape: low }), at: r.askedAt, tab: 'current', sh: sh, kind: 'req', req: r }); });
        var inPlay = vOf(c, sh).some(function (v) { return ['needs', 'answered', 'back', 'adv', 'unsent'].indexOf(v.state) > -1; });
        var hasRdy = vOf(c, sh).some(function (v) { return v.state === 'ready'; });   // v1.0.41: approved ads, none running: a pick, not a gap (kept off the Task list)
        if (c.shapes[sh].sold && !curOf(c, sh) && !inPlay && !reqsOf(c, sh).length) out.push(hasRdy ? { who: 'ix', words: fill(Bd.avail || Bd.gap, { Shape: cap }), at: null, tab: 'current', sh: sh, kind: 'avail' } : { who: 'ix', words: fill(Bd.gap, { Shape: cap }), at: null, tab: 'current', sh: sh, kind: 'gap' });
      });
      var rank = IX ? { ix: 0, you: 1, adv: 1 } : { you: 0, adv: 1, ix: 1 };
      return out.sort(function (a, b) { return (rank[a.who] - rank[b.who]) || String(a.at || '9').localeCompare(String(b.at || '9')); });
    }
    function stepHTML(it) {
      if (!it) return '';
      var Bd = B(), pre = '';
      if (IX) { if (it.who === 'you') pre = '<span class="pre">' + esc(Bd.pub) + '</span> '; else if (it.who === 'adv') pre = '<span class="pre">' + esc(Bd.adv) + '</span> '; }
      else { if (it.who === 'ix') pre = '<span class="pre">' + esc(Bd.ix) + '</span> '; else if (it.who === 'adv') pre = '<span class="pre">' + esc(Bd.adv) + '</span> '; }
      return '<span class="ps-ad-step s-' + it.who + '"><i aria-hidden="true"></i>' + pre + esc(it.words) + '</span>';
    }
    // the inbxify side: what a "To make" item asks for (HC-P-AMB1-2)
    function ixActionFor(c, it) {
      if (!IX || it.who !== 'ix') return null;
      var tool = !!MAKES[it.sh];   // v1.0.17
      if (it.kind === 'back') return { kind: 'open', label: W.ix.act.open, sh: it.sh, v: it.v, coming: false };
      if (it.kind === 'unsent') return { kind: 'finish', label: W.ix.act.finish, sh: it.sh, v: it.v, coming: !tool };   // v1.0.27: Ad Maker sends it (was sendrow)
      if (it.kind === 'gap' || it.kind === 'req') return { kind: 'make', label: tool ? fill(W.ix.act.make, { shape: SHN[it.sh].toLowerCase() }) : W.ix.act.coming, sh: it.sh, v: null, req: it.req || null, coming: !tool };
      return null;
    }
    function actBtn(a, c, kind2) {
      if (!a) return '';
      if (a.kind === 'sendrow') return '<button type="button" class="ix-btn ix-btn--primary ps-ad-sm" data-sendrow="' + esc(c.id + '|' + a.v.id) + '"' + (a.coming ? ' disabled' : '') + '>' + esc(a.label) + '</button>';   // v1.0.10
      return '<button type="button" class="ix-btn ' + (kind2 || 'ix-btn--secondary') + ' ps-ad-sm' + (a.kind === 'make' && MAKES[a.sh] ? ' ps-ad-mk ps-ad-mk-' + a.sh : '') + '" data-ix="' + esc(a.kind + '|' + c.id + '|' + a.sh + '|' + (a.v ? a.v.id : '') + '|' + (a.req ? a.req.id : '')) + '"' + (a.coming ? ' disabled title="' + esc(W.ix.act.coming) + '"' : '') + '>' + esc(a.label) + '</button>';
    }
    function countOf(c, it, n) {   // v1.0.30: one count per row: a proof set is counted as proofs, and only once
      if (!(n > 1)) return '';
      var v = it.v || null, set = v && it.sh && typeof proofSet === 'function' ? proofSet({ c: c, v: v, sh: it.sh }) : null;
      if (!set || set.length !== n) return fill(B().count, { n: n });
      if (it.kind === 'needs' && v.sent && v.sent.proofs > 1) return '';   // the line already says "Choose from 2 banner proofs"
      return fill(B().countProofs || '{n} proofs', { n: n });
    }
    function boardRow(c, it, n, task) {   // v1.0.13: task = a Task list row (no coverage column; the customer's cards open under it)
      var a = ixActionFor(c, it), key = task ? c.id + '|' + it.tab + '|' + (it.kind || '') + '|' + (it.sh || '') : '';
      if (task) {   // v1.0.27: no fold-out; the end slot is a trash that asks in the row; the name opens Advertisers
        var v = it.v || null, who = String(approver()).split(' ')[0] || 'the publisher', X = W.ix.del;
        var pk = { needs: 'pub', answered: 'pub', adv: 'client', back: 'back', unsent: 'saved', req: 'todo', gap: 'todo' }[it.kind] || 'todo';
        var line = it.words + (countOf(c, it, n) ? ' · ' + countOf(c, it, n) : '') + (it.at ? ' · ' + fill(W.board.since, { on: day(it.at) }) : '');
        var ids = v ? rowIds(c, v, it.sh) : [], R = S.rdel && S.rdel.key === key ? S.rdel : null;
        var ask = R ? '<span class="q">' + esc(R.err || (ids.length > 1 ? fill(X.askSet, { n: ids.length }) : X.ask)) + '</span><button type="button" class="ix-btn ix-btn--danger" data-rowdelgo="1"' + (R.busy ? ' disabled' : '') + '>' + esc(R.busy ? X.going : X.go) + '</button>' +
          '<button type="button" class="ps-ad-cancel" data-rowdelcancel="1">' + esc(X.cancel) + '</button>' : '';
        var end = v && ids.length ? '<button type="button" data-rowdel="' + esc(key) + '" aria-label="' + esc(X.trash) + '" title="' + esc(X.trash) + '">' + TRASH + '</button>' : '';
        return taskRow({ name: c.name, cid: c.id, sh: it.sh, chip: true, no: v ? jobNoOf(v.name) : null, line: line, pill: fill(W.where[pk], { who: who }), pk: pk,
          main: a ? actBtn(a, c, 'ix-btn--primary') : '', end: end, ask: ask, cls: 'ps-ad-brow nocov' + (R ? ' asking' : ''), attrs: ' data-anchor="' + esc(c.id) + '" data-rowkey="' + esc(key) + '"' }); }
      return '<div class="ps-ad-brow' + (a ? ' has-act' : '') + '" data-go="' + esc(c.id + '|' + it.tab) + '" role="button" tabindex="0"><span class="tx"><span class="cn">' + esc(c.name) + '</span><span class="l2">' + stepHTML(it) +
        (countOf(c, it, n) ? '<span class="wh">· ' + esc(countOf(c, it, n)) + '</span>' : '') + (it.at ? '<span class="wh">· ' + esc(it.kind === 'done' ? day(it.at) : fill(W.board.since, { on: day(it.at) })) + '</span>' : '') + '</span></span>' + (a ? '<span class="act">' + actBtn(a, c, 'ix-btn--primary') + '</span>' : '') + covRow(c) + '<span class="chv">' + CHEV + '</span></div>';
    }
    function renderBoard() {
      var act = [], wait = [], Bd = B();
      S.customers.forEach(function (c) { itemsOf(c).forEach(function (it) { ((IX ? it.who === 'ix' : it.who === 'you') ? act : wait).push({ c: c, it: it }); }); });
      var byAt = function (a, b) { return String(a.it.at || '9').localeCompare(String(b.it.at || '9')); };
      act.sort(byAt); wait.sort(byAt);
      var fold = function (list) {   // v1.0.5: versions of one customer at the same step are one row
        var seen = {}, out = [];
        list.forEach(function (x) { var k = x.c.id + '|' + x.it.tab + '|' + stepHTML(x.it); if (seen[k]) seen[k].n++; else { seen[k] = { c: x.c, it: x.it, n: 1 }; out.push(seen[k]); } });
        return out;
      };
      act = fold(act); wait = fold(wait);
      var box = function (cls, title, list, none) {
        return '<section class="ps-ad-box ' + cls + '"><div class="bh"><b>' + esc(title) + '</b><span class="n">' + list.length + '</span><span class="sp"></span>' + covHead() + '<span class="chvsp"></span></div>' +
          '<div class="bb"' + (IX ? '' : ' style="height:' + BOARD_ROWS_PX + 'px"') + '>' + (list.length ? list.map(function (x) { return boardRow(x.c, x.it, x.n); }).join('') : '<div class="none">' + esc(none) + '</div>') + '</div></section>';
      };
      return '<div class="ps-ad-two' + (IX ? ' stack' : '') + '">' + box('b-act', Bd.action, act, Bd.noneAction) + box('b-wait', Bd.waiting, wait, Bd.noneWaiting) + '</div>';
    }
    function isAdv(c) { return SH.some(function (sh) { var x = c.shapes[sh] || {}; return (x.versions || []).length || x.sold || (x.requests || []).length; }); }   // v1.0.13
    function listCusts() { return IX ? S.customers.filter(isAdv) : S.customers; }
    function listRows() {
      var q = S.q.trim().toLowerCase(), rs = listCusts().filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) > -1; });
      if (!rs.length) return '<div class="ps-ad-empty">' + esc(!S.customers.length ? W.emptyAll : W.emptyQ) + '</div>';
      return rs.map(function (c) {
        var open = S.open === c.id, its = itemsOf(c), first = its[0];
        var h = '<div class="ps-ad-lr r' + (open ? ' ps-ad-openrow' : '') + '" data-c="' + esc(c.id) + '" role="button" tabindex="0" aria-expanded="' + open + '"><span class="nm">' + esc(c.name) + '</span>' +
          '<span class="nx">' + stepHTML(first) + (its.length > 1 ? '<span class="more">' + esc(fill(W.board.more, { n: its.length - 1 })) + '</span>' : '') + '</span>' +
          '<span class="wh">' + (first && first.at ? esc(day(first.at)) : '') + '</span>' + covRow(c) + '<span class="chv">' + CHEV + '</span></div>';
        if (open) h += renderOpen(c);
        return h;
      }).join('');
    }
    function renderList() {
      return '<section class="ps-ad-box b-list"><div class="bh"><b>' + esc(IX ? W.ix.board.advs : W.board.list) + '</b><span class="n">' + listCusts().length + '</span>' + (IX ? '<span class="sub">' + esc(W.ix.board.advsNote) + '</span>' : '') + '<span class="sp"></span>' +
        '<input type="search" class="ps-ad-search" id="ps-ad-q" placeholder="' + esc(W.search) + '" aria-label="' + esc(W.search) + '" value="' + esc(S.q) + '"></div>' +
        '<div class="ps-ad-lr th"><span>' + esc(W.board.cols.customer) + '</span><span>' + esc(W.board.cols.next) + '</span><span>' + esc(W.board.cols.since) + '</span>' + covHead() + '<span></span></div>' +
        '<div id="ps-ad-list">' + listRows() + '</div></section>';
    }
    function renderOrphans() {                                         // v1.0.39 · ads with no customer
      var os = S.orphans || [], X = W.ix.orph; if (!os.length) return '';
      return '<section class="ps-ad-box b-orph"><div class="bh"><b>' + esc(X.head) + '</b><span class="n">' + os.length + '</span><span class="sub">' + esc(X.note) + '</span></div>' +
        os.map(function (o) {
          var A = S.odel && S.odel.id === o.id ? S.odel : null;
          var h = '<div class="ps-ad-orow"><span class="pic">' + (o.picture ? '<img src="' + esc(o.picture) + '" alt="" loading="lazy">' : '') + '</span>' +
            '<span class="nm">' + esc(o.name) + (o.noTitle ? ' <i>' + esc(X.noTitle) + '</i>' : '') + '</span><span class="wh">' + (o.createdOn ? esc(fill(X.made, { on: day(o.createdOn) })) : '') + '</span>' +
            '<button type="button" class="ps-ad-otrash" data-odel="' + esc(o.id) + '" title="' + esc(X.trash) + '" aria-label="' + esc(X.trash + ': ' + o.name) + '"' + (A ? ' disabled' : '') + '>' + TRASH + '</button></div>';
          if (A) h += '<div class="ps-ad-tbbox" role="alertdialog"><b>' + esc(fill(X.ask, { name: o.name })) + '</b><div>' + esc(X.what) + '</div>' + (A.err ? '<div class="ps-ad-need">' + esc(A.err) + '</div>' : '') +
            '<div class="dba"><button type="button" class="ix-btn ix-btn--secondary" data-odelgo="1"' + (A.busy ? ' disabled' : '') + '>' + esc(A.busy ? X.going : X.go) + '</button><button type="button" class="ps-ad-cancel" data-odelcancel="1"' + (A.busy ? ' disabled' : '') + '>' + esc(X.cancel) + '</button></div></div>';
          return h;
        }).join('') + '</section>';
    }
    async function goDeleteOrphan() {                                  // v1.0.39
      var A = S.odel; if (!A || A.busy) return;
      var o = (S.orphans || []).find(function (x) { return x.id === A.id; }) || {};
      A.busy = true; A.err = ''; render();
      var r = await ctx.api('/ads/delete', { method: 'POST', body: { publisher: ctx.publisher.id, adId: A.id }, label: W.ix.del.deleting });
      if (!r.ok || !r.json || !r.json.ok) { A.busy = false; A.err = fill(W.ix.orph.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); render(); return; }
      S.gone = { cust: '__orphans', name: r.json.name || o.name || '', kept: r.json.kept || [], url: '', d: r.json.deleted || {}, pics: r.json.pictures || [] }; S.odel = null;
      try { if (O.onDeleted) O.onDeleted(A.id, r.json); } catch (e) { console.error('[ix-ads-board] onDeleted', e); }
      await load(); render();
    }
    function mark(st) {
      if (st === 'dash') return '<i class="ps-ad-dash" aria-hidden="true"></i>';
      if (st === 'ok') return '<i class="ps-ad-dot" aria-hidden="true"></i>';
      return '<span class="ps-ad-own o-' + st + '">' + esc(W.own[st]) + '</span>';
    }
    function badge(o) {
      var BW = IX ? Object.assign({}, W.badge, W.ix.badge) : W.badge;
      if (o === 'ok') return '<span class="ps-ad-badge b-ok" title="' + esc(BW.ok) + '">' + mark('ok') + '<span class="bl">' + esc(BW.ok) + '</span></span>';
      if (o === 'unsent' || o === 'back') return '<span class="ps-ad-badge b-ix" title="' + esc(BW[o]) + '"><span class="bl">' + esc(BW[o]) + '</span></span>';   // v1.0.10 (v1.0.14: back)
      if (o === 'you' || o === 'adv' || o === 'ix') return '<span class="ps-ad-badge b-' + o + '" title="' + esc(BW[o]) + '"><span class="bl">' + esc(BW[o]) + '</span></span>';
      return '<span class="ps-ad-badge b-plain" title="' + esc(BW[o] || o) + '"><span class="bl">' + esc(BW[o] || o) + '</span></span>';
    }
    function vBadge(v) { if (v.state === 'idea') return badge('idea'); return v.state === 'current' ? badge('ok') : IX && (v.state === 'unsent' || v.state === 'back') ? badge(v.state) : vOwn(v) ? badge(vOwn(v)) : badge(v.state === 'ready' ? 'ready' : 'earlier'); }   // v1.0.10: Not sent
    function cardActs(c, sh, v) {   // the buttons on a version card, by side
      var h = '';
      if (IX) {
        var tool = !!MAKES[sh];   // v1.0.17
        if (v.state === 'current') h += actBtn({ kind: 'seed', label: W.ix.act.seed, sh: sh, v: v, coming: !tool }, c);   // v1.0.39
        else if (v.state === 'needs' || v.state === 'unsent' || v.state === 'answered' || v.state === 'adv') {   // v1.0.4: both approvals and Send for approval live on the card (v1.0.10: unsent too)
          if (v.sent) {   // v1.0.31: out for approval: no edits until the answer comes back or the email is taken back
            h += '<button type="button" class="ix-btn ix-btn--primary" data-act="current|' + esc(v.id) + '">' + esc(W.ix.act.approve) + '</button><button type="button" class="ix-btn ix-btn--primary" data-act="hold|' + esc(v.id) + '">' + esc(W.ix.act.hold) + '</button>' +
              '<button type="button" class="ix-btn ix-btn--secondary" data-send="' + esc(v.id) + '">' + esc(W.ix.act.remind) + '</button><button type="button" class="ix-btn ix-btn--secondary" data-tb="' + esc(v.id) + '">' + esc(W.ix.act.takeBack) + '</button>';
            return '<div class="ps-ad-acts">' + h + '</div><p class="ps-ad-lockline">' + esc(W.ix.lockLine) + '</p>';
          }
          h += '<button type="button" class="ix-btn ix-btn--primary" data-act="current|' + esc(v.id) + '">' + esc(W.ix.act.approve) + '</button><button type="button" class="ix-btn ix-btn--primary" data-act="hold|' + esc(v.id) + '">' + esc(W.ix.act.hold) + '</button>' +
            actBtn({ kind: 'finish', label: W.ix.act.finish, sh: sh, v: v, coming: !tool }, c);   // v1.0.33: one way in, the same as the Task list's Finish this ad
          return '<div class="ps-ad-acts three">' + h + '</div><p class="ps-ad-lockline">' + esc(W.ix.unsentLine) + '</p>';   // v1.0.34
        }
        else if (v.state === 'back') h += actBtn({ kind: 'open', label: W.ix.act.open, sh: sh, v: v, coming: !tool }, c, 'ix-btn--primary');
        else if (v.state === 'ready') h += '<button type="button" class="ix-btn ix-btn--primary" data-act="make|' + esc(v.id) + '">' + esc(W.ix.act.makeCurrent) + '</button>' + actBtn({ kind: 'seed', label: W.ix.act.seed, sh: sh, v: v, coming: !tool }, c);
        else if (v.state === 'earlier') h += '<button type="button" class="ix-btn ix-btn--secondary" data-act="make|' + esc(v.id) + '">' + esc(W.act.makeAgain) + '</button>' + actBtn({ kind: 'seed', label: W.ix.act.seed, sh: sh, v: v, coming: !tool }, c);
        else if (v.state === 'idea') h += actBtn({ kind: 'seed', label: W.ix.act.seed, sh: sh, v: v, coming: !tool }, c, 'ix-btn--primary');   // v1.0.39: an idea seeds a new job   // v1.0.19: open it again in Ad Maker
        return h ? '<div class="ps-ad-acts">' + h + '</div>' : '';
      }
      if (v.state === 'needs' || v.state === 'answered' || v.state === 'adv') {
        h += '<div class="ps-ad-acts"><button type="button" class="ix-btn ix-btn--primary" data-act="current|' + esc(v.id) + '">' + esc(W.act.current) + '</button><button type="button" class="ix-btn ix-btn--secondary" data-act="hold|' + esc(v.id) + '">' + esc(W.act.hold) + '</button>' +
          (v.state === 'needs' ? '<button type="button" class="ix-btn ix-btn--secondary" data-act="ask|' + esc(v.id) + '">' + esc(W.act.ask) + '</button>' : '') + '<button type="button" class="ps-ad-link" data-act="back|' + esc(v.id) + '">' + esc(W.act.back) + '</button></div>';
      } else if (v.state === 'ready') {
        h += '<div class="ps-ad-acts"><button type="button" class="ix-btn ix-btn--primary" data-act="make|' + esc(v.id) + '">' + esc(W.act.make) + '</button></div>';
      } else if (v.state === 'earlier') {
        if (v.stale) h += '<div class="ps-ad-stale">' + esc(fill(W.meta.stale, { ago: agoWords(v) })) + '</div><div class="ps-ad-acts"><button type="button" class="ix-btn ix-btn--primary" data-act="review|' + esc(v.id) + '">' + esc(W.act.review) + '</button></div>';
        else h += '<div class="ps-ad-acts"><button type="button" class="ix-btn ix-btn--primary" data-act="make|' + esc(v.id) + '">' + esc(W.act.makeAgain) + '</button><button type="button" class="ix-btn ix-btn--secondary" data-act="restore|' + esc(v.id) + '">' + esc(W.act.restore) + '</button></div>';
      }
      return h;
    }
    // ── v1.0.6 · Delete this ad, inside the card (inbxify side) ──
    function delHTML(v) {
      var X = W.ix.del, Dl = S.del && S.del.id === v.id ? S.del : null;
      if (S.tb && S.tb.id === v.id) return tbHTML(v);   // v1.0.9
      if (!Dl) return '<div class="ps-ad-delrow">' + (v.sent && (v.state === 'needs' || v.state === 'answered' || v.state === 'adv') ? '<span></span>' : v.sent ? '<button type="button" class="ps-ad-cancel tb" data-tb="' + esc(v.id) + '">' + esc(W.ix.tb.link) + '</button>' : S.took[v.id] ? '<span class="tbdone">' + esc(W.ix.tb.done) + '</span>' : '<span></span>') +
        '<button type="button" class="ps-ad-cancel" data-del="' + esc(v.id) + '">' + esc(X.link) + '</button></div>';
      return '<div class="ps-ad-delbox" role="alertdialog"><b>' + esc(X.ask) + '</b><div>' + esc(X.what) + '</div><div class="never">' + esc(X.never) + '</div>' + (Dl.err ? '<div class="ps-ad-need">' + esc(Dl.err) + '</div>' : '') +
        '<div class="dba"><button type="button" class="ix-btn ix-btn--danger" data-delgo="1"' + (Dl.busy ? ' disabled' : '') + '>' + esc(Dl.busy ? X.going : X.go) + '</button><button type="button" class="ps-ad-cancel" data-delcancel="1">' + esc(X.cancel) + '</button></div></div>';
    }
    // ── v1.0.36 · Take off as current, inside the current card (inbxify side) ──
    function vacHTML(c, sh, v) {
      var X = W.ix.vac, V = S.vac && S.vac.id === v.id && S.vac.sh === sh ? S.vac : null, low = SHN[sh].toLowerCase();
      if (!V) return '<div class="ps-ad-delrow"><span></span><button type="button" class="ps-ad-cancel" data-vac="' + esc(v.id + '|' + sh) + '">' + esc(X.link) + '</button></div>';
      return '<div class="ps-ad-delbox ps-ad-vacbox" role="alertdialog"><b>' + esc(fill(X.ask, { shape: low })) + '</b><div>' + esc(fill(X.what, { name: c.name, shape: low })) + '</div><div class="never">' + esc(X.never) + '</div>' + (V.err ? '<div class="ps-ad-need">' + esc(V.err) + '</div>' : '') +
        '<div class="dba"><button type="button" class="ix-btn ix-btn--secondary" data-vacgo="0"' + (V.busy ? ' disabled' : '') + '>' + esc(V.busy === 1 ? X.going : X.keep) + '</button><button type="button" class="ix-btn ix-btn--danger" data-vacgo="1"' + (V.busy ? ' disabled' : '') + '>' + esc(V.busy === 2 ? X.going : X.del) + '</button><button type="button" class="ps-ad-cancel" data-vaccancel="1">' + esc(X.cancel) + '</button></div></div>';
    }
    async function goVacate(del) {
      var V = S.vac, f = V && findV(V.id); if (!V || !f || V.busy) return;
      V.busy = del ? 2 : 1; V.err = ''; render();
      var url = ''; if (del) { try { url = (O.designUrl && O.designUrl(V.id)) || ''; } catch (e) { url = ''; } }
      var r = await ctx.api('/ads/vacate', { method: 'POST', body: { publisher: ctx.publisher.id, adId: V.id, shape: V.sh, delete: !!del }, label: W.ix.vac.label });
      if (!r.ok || !r.json || !r.json.ok) { V.busy = 0; V.err = fill(W.ix.vac.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); render(); return; }
      var j = r.json, low = SHN[V.sh].toLowerCase(); S.vac = null;
      if (j.deleted) {
        S.gone = { cust: f.c.id, name: j.deleted.name || f.v.name || '', kept: j.deleted.kept || [], url: url, d: j.deleted.deleted || {}, pics: j.deleted.pictures || [] };
        try { if (O.onDeleted) O.onDeleted(V.id, j.deleted); } catch (e) { console.error('[ix-ads-board] onDeleted', e); }
        toast(fill(W.ix.del.done, { name: S.gone.name }), 'ok', 'vac');
      } else if (j.keptWhy) toast(fill(W.ix.vac.kept, { why: j.keptWhy }), 'error', 'vac');
      else toast(fill(W.ix.vac.done, { name: f.c.name, shape: low }), 'ok', 'vac');
      await load(); render();
    }
    // ── v1.0.9 · Take back this email, inside the card (inbxify side) ──
    function tbHTML(v) {
      var X = W.ix.tb, T = S.tb, sn = v.sent || {}, to = sn.test ? sn.to : (sn.toName || sn.to), n = Number(sn.otherAds) || 0, l = Number(sn.links) || 1;
      var all = Array.isArray(sn.all) ? sn.all : [], many = all.length > 1;   // v1.0.16: pick which emails
      if (many && !T.pick) { T.pick = {}; all.forEach(function (x) { T.pick[x.reviewId] = true; }); }
      var nPick = many ? all.filter(function (x) { return T.pick[x.reviewId]; }).length : 1;
      if (many) { n = all.filter(function (x) { return T.pick[x.reviewId]; }).reduce(function (s0, x) { return s0 + (Number(x.otherAds) || 0); }, 0); l = nPick; }
      var list = many ? '<div class="ps-ad-tbhead">' + esc(X.pickHead) + '</div>' + all.map(function (x) { var on = !!T.pick[x.reviewId];
        return '<button type="button" class="ps-ad-tbpick' + (on ? ' on' : '') + '" role="checkbox" aria-checked="' + on + '" data-tbpick="' + esc(x.reviewId) + '"' + (T.busy ? ' disabled' : '') + '><i aria-hidden="true">' + (on ? '\u2713' : '') + '</i><span>' +
          esc(fill(X.pickTo, { to: x.test ? x.to : (x.toName || x.to), on: day(x.sentAt) })) + ' \u00b7 ' + esc(x.openedAt ? fill(X.pickOpened, { on: day(x.openedAt) }) : X.pickUnopened) + '</span></button>'; }).join('') : '';
      var extra = (!many && l > 1 ? '<div>' + esc(fill(X.two, { n: l })) + '</div>' : '') + (n ? '<div>' + esc(n === 1 ? (l > 1 ? X.others1Pl : X.others1) : fill(l > 1 ? X.othersNPl : X.othersN, { n: n })) + '</div>' : '');
      var goTxt = T.busy ? X.going : many ? (nPick === 1 ? X.go1 : nPick ? fill(X.goN, { n: nPick }) : X.goPl) : l > 1 ? X.goPl : X.go;
      return '<div class="ps-ad-tbbox" role="alertdialog"><b>' + esc(many ? X.goPl + '?' : fill(X.ask, { to: to || '' })) + '</b><div>' + esc(many ? X.whatPl : X.what) + '</div>' + list + extra + (T.err ? '<div class="ps-ad-need">' + esc(T.err) + '</div>' : '') + (many && !nPick ? '<div class="ps-ad-need">' + esc(X.pickNone) + '</div>' : '') +
        '<div class="dba"><button type="button" class="ix-btn ix-btn--secondary" data-tbgo="1"' + (T.busy || !nPick ? ' disabled' : '') + '>' + esc(goTxt) + '</button><button type="button" class="ps-ad-cancel" data-tbkeep="1">' + esc(X.keep) + '</button></div></div>';
    }
    async function goTakeBack() {
      var T = S.tb, f = T && findV(T.id); if (!T || !f || T.busy) return;
      T.busy = true; T.err = ''; render();
      var all = ((f.v || f).sent || {}).all || [], body = { publisher: ctx.publisher.id, adId: T.id };
      if (all.length > 1 && T.pick) { body.reviewIds = all.filter(function (x) { return T.pick[x.reviewId]; }).map(function (x) { return x.reviewId; }); if (!body.reviewIds.length) { T.busy = false; render(); return; } }   // v1.0.16
      var r = await ctx.api('/ads/approval/withdraw', { method: 'POST', body: body, label: W.ix.tb.label });
      if (!r.ok || !r.json || !r.json.ok) { T.busy = false; T.err = fill(W.ix.tb.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); render(); return; }
      S.took[T.id] = true; (r.json.otherAds || []).forEach(function (o) { if (o && o.adId) S.took[o.adId] = true; });
      S.tb = null; if (S.send && S.send.id === T.id) S.send = null;
      await load(); render();
    }
    async function goDelete() {
      var Dl = S.del, f = Dl && findV(Dl.id); if (!Dl || !f || Dl.busy) return;
      Dl.busy = true; Dl.err = ''; render();
      var url = ''; try { url = (O.designUrl && O.designUrl(Dl.id)) || ''; } catch (e) { url = ''; }
      var r = await ctx.api('/ads/delete', { method: 'POST', body: { publisher: ctx.publisher.id, adId: Dl.id }, label: W.ix.del.deleting });
      if (!r.ok || !r.json || !r.json.ok) { Dl.busy = false; Dl.err = fill(W.ix.del.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); render(); return; }
      S.gone = { cust: f.c.id, name: r.json.name || f.v.name || '', kept: r.json.kept || [], url: url, d: r.json.deleted || {}, pics: r.json.pictures || [] }; S.del = null; delete S.staged[Dl.id]; if (S.send && S.send.id === Dl.id) S.send = null;
      try { if (O.onDeleted) O.onDeleted(Dl.id, r.json); } catch (e) { console.error('[ix-ads-board] onDeleted', e); }
      await load(); render();
    }
    function goneHTML() {
      var G = S.gone, X = W.ix.del; if (!G) return '';
      var m = Number(G.d.media) || 0, l = Number(G.d.links) || 0, w = [X.withAd, m === 1 ? X.withMedia1 : m ? fill(X.withMediaN, { n: m }) : X.withMedia0];
      var fl = Number(G.d.files) || 0; if (fl) w.push(fl === 1 ? X.withFiles1 : fill(X.withFilesN, { n: fl }));
      if (l) w.push(l === 1 ? X.withLinks1 : fill(X.withLinksN, { n: l }));
      var bk = Number(G.d.blocks) || 0; if (bk) w.push(bk === 1 ? X.withBlocks1 : fill(X.withBlocksN, { n: bk }));   // v1.0.39
      var li = (G.url ? '<li><a href="' + esc(G.url) + '" target="_blank" rel="noopener">' + esc(X.canva) + '</a></li>' : '') + (G.urls || []).map(function (u) { return '<li><a href="' + esc(u.url) + '" target="_blank" rel="noopener">' + esc(X.canva) + '</a> \u00b7 ' + esc(u.name) + '</li>'; }).join('') + G.kept.map(function (k) {
        var pics = /Uploadcare/.test(k) ? G.pics.map(function (u, i) { return ' <a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(X.pic + (G.pics.length > 1 ? ' ' + (i + 1) : '')) + '</a>'; }).join('') : '';
        return '<li>' + esc(k) + pics + '</li>'; }).join('');
      return '<div class="ps-ad-gone" role="status"><div class="gh"><b>' + esc(fill(X.done, { name: G.name })) + '</b><button type="button" class="ps-ad-cancel" data-goneclose="1">' + esc(X.close) + '</button></div>' +
        '<div>' + esc(X.withHead) + ' ' + esc(w.join(', ')) + '.</div>' + (li ? '<div class="gl">' + esc(X.left) + '</div><ul>' + li + '</ul>' : '') + '</div>';
    }
    // ── v1.0.15 · B2: Send for approval opens the shared approval email pop-up (ix-approval-mail), not a box in the card ──
    var PROOF_NAME = / · Proof ([A-D])$/, SET_WINDOW_MIN = 30;           // v1.0.21 · HC-P-AMS8-6: one Save takes a minute or two                               // v1.0.20 · HC-P-AMS8-1 letters
    function proofSet(f) {                                             // the waiting proofs that share this proof's name
      var v = f.v, m = PROOF_NAME.exec(v.name || ''); if (!m) return [v];
      var t0 = Date.parse(v.createdOn || ''), near = function (a) { var t = Date.parse(a.createdOn || ''); return !(t0 > 0 && t > 0) || Math.abs(t - t0) <= SET_WINDOW_MIN * 60000; };
      var base = v.name.replace(PROOF_NAME, ''), waiting = { unsent: 1, needs: 1, answered: 1, adv: 1 };
      var set = vOf(f.c, f.sh).filter(function (x) { var k = PROOF_NAME.exec(x.name || ''); return k && x.name.replace(PROOF_NAME, '') === base && (x.id === v.id || (waiting[x.state] && near(x, v))); });
      return set.sort(function (a, b) { return PROOF_NAME.exec(a.name)[1] < PROOF_NAME.exec(b.name)[1] ? -1 : 1; });
    }
    function openSend(id) {
      var f = findV(id); if (!f) return;
      var X = W.ix.send, v = f.v, again = !!v.sent, set = proofSet(f), items = set.map(function (x) { return { adId: x.id, shape: f.sh }; });
      if (!(window.IxApprovalMail && IxApprovalMail.open)) { toast(X.missing, 'error', 'send'); return; }
      S.send = { id: id }; render();   // the card's button shows it is the one open
      IxApprovalMail.open({
        sub: SHN[f.sh] + ' · ' + (f.c.name || '') + ' · ' + (again ? fill(X.again, { name: v.sent.test ? v.sent.to : (v.sent.toName || v.sent.to), on: day(v.sent.sentAt) }) : X.first),
        load: function () {
          return ctx.api('/ads/send-approval', { method: 'POST', body: Object.assign({ publisher: ctx.publisher.id, items: items, to: 'publisher', preview: true }, again ? { reminder: true } : {}), label: X.loading })
            .then(function (r) { if (!r.ok) throw new Error((r.json && r.json.error) || ('HTTP ' + r.status)); return r.json; });
        },
        picture: function (shape, L) { var i = L ? 'ABCD'.indexOf(L) : 0, x = set[i] || v; return x.picture || ''; },   // v1.0.20: the email letters the set in this order
        go: X.go,
        bar: function (to) { return fill(X.bar, { to: to }); },
        send: function (words) {
          var body = { publisher: ctx.publisher.id, items: items, to: words.to }; if (again) body.reminder = true;   // v1.0.32
          if (words.subject != null) body.subject = words.subject; if (words.message != null) body.message = words.message;
          return ctx.api('/ads/send-approval', { method: 'POST', body: body, label: X.going }).then(function (r) {
            if (!r.ok || !r.json || !r.json.mailId) throw new Error(fill(X.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }));
            set.forEach(function (x) { delete S.took[x.id]; });
            var j = r.json, to = j.test ? j.sentTo : (j.sentToName || j.sentTo);
            load().then(render);
            return { head: fill(j.test ? X.doneTest : X.done, { to: to }), line: fill(X.doneLine, { until: day(j.until) }) };
          });
        },
        onClose: function () { if (S.send && S.send.id === id) { S.send = null; render(); } }
      });
    }
    function vCard(c, sh, v, opts) {
      opts = opts || {};
      var shp = SHN[sh], g = S.staged[v.id], w = 'w-' + (sh === 'text' ? 'banner' : sh), L = v.link || {};
      var h = '<div class="ps-ad-shp' + (g ? ' gold' : '') + (opts.four ? ' four' : '') + (opts.four && S.flash[c.id + '|' + sh] ? ' flash' : '') + '" id="' + (opts.four ? 'shp-' + esc(c.id) + '-' + sh : 'v-' + esc(v.id)) + '"><div class="shead"><span class="sl">' + esc(shp) + '</span><span class="sp"></span>' + (v.state === 'current' ? badge('ok') : opts.badge !== false ? vBadge(v) : '') + '</div><div class="vt">' + esc(v.name) + '</div>';
      h += (opts.four ? '<div class="ps-ad-stage s-' + sh + '">' : '') + '<div class="ps-ad-frame' + (g ? ' chg' : '') + ' ' + (sh === 'text' ? '' : w) + '">' + art(v, sh) + '</div>' + (opts.four ? '</div>' : '');
      var meta = metaFor(v, c); if (meta || opts.four) h += '<div class="ps-ad-meta">' + (meta || '&nbsp;') + '</div>';
      if (IX && v.sent && S.send && S.send.id === v.id && !(v.state === 'needs' || v.state === 'answered' || v.state === 'adv')) S.send = null;
      if (v.state === 'answered' && L.answer === 'change' && (L.change || L.like)) h += '<div class="ps-ad-ans"><b>' + esc(fill(W.answeredBox, { who: L.answeredBy || 'The advertiser', on: day(L.answeredAt) })) + '</b>' + esc(L.change || L.like) + (L.files && L.files.length ? ' <span class="ps-ad-quiet">· ' + L.files.length + (L.files.length === 1 ? ' file' : ' files') + '</span>' : '') + '</div>';
      if (g) {
        h += '<div class="ps-ad-staged"><span class="tag">' + esc(fill(W.onSave, { what: stagedWhat(g, v) })) + '</span><button type="button" class="ps-ad-cancel" data-unstage="' + esc(v.id) + '">' + esc(W.cancel) + '</button></div>';
        if (g.act === 'ask') h += '<div class="ps-ad-quiet" style="margin-top:8px;max-width:60ch">' + esc(fill(W.askNote, { name: c.name, days: S.linkDays })) + '</div>';
        if (g.act === 'back') h += '<div style="margin-top:10px"><label class="ps-ad-quiet" for="note-' + esc(v.id) + '">' + esc(W.noteLabel) + '</label><br><textarea class="ps-ad-note' + (g.note ? ' chg' : '') + '" id="note-' + esc(v.id) + '" data-note="' + esc(v.id) + '" placeholder="' + esc(W.notePh) + '">' + esc(g.note || '') + '</textarea>' + (g.note ? '' : '<div class="ps-ad-need">' + esc(W.noteNeed) + '</div>') + '</div>';
      } else h += cardActs(c, sh, v);
      if (IX && !opts.four && v.state !== 'current' && !g) h += delHTML(v);   // v1.0.6
      if (IX && opts.four && v.state === 'current' && !g) h += vacHTML(c, sh, v);   // v1.0.36
      if (opts.four && !IX && anyReq(c)) h += reqBand(c, sh);
      return h + '</div>';
    }
    function plainDay(v) { return v ? day(v) : ''; }
    function reqBand(c, sh) {
      var list = reqsOf(c, sh), R = W.req;
      if (!list.length) return '<div class="ps-ad-req blank" aria-hidden="true"></div>';
      var latest = list[list.length - 1], low = SHN[sh].toLowerCase(), key = c.id + '|' + sh;
      if (S.wd && S.wd.key === key) {
        return '<div class="ps-ad-req"><div class="cf">' + esc(fill(R.confirm, { shape: low })) + ' <button type="button" class="ix-btn ix-btn--danger ps-ad-sm" data-wdgo="' + esc(key) + '"' + (S.wd.busy ? ' disabled' : '') + '>' + esc(R.withdraw) + '</button><button type="button" class="ps-ad-cancel" data-wdkeep="1">' + esc(R.keep) + '</button></div></div>';
      }
      var head = list.length > 1 ? fill(R.many, { n: list.length, shapes: R.plural[sh] || (low + 's'), on: plainDay(latest.askedAt) }) : fill(R.one, { shape: low, on: plainDay(latest.askedAt) });
      var wants = list.map(function (r) { return r.wantedBy; }).filter(Boolean).sort();
      var line2 = wants.length ? fill(R.wanted, { on: plainDay(wants[0]) }) + ' · ' + R.withIx : R.withIxCap;
      return '<div class="ps-ad-req"><b>' + esc(head) + '</b><span class="ln">' + esc(line2) + '</span><span class="ln">' + esc(fill(R.asked, { who: approver() })) + ' · <button type="button" class="ps-ad-link" data-wdask="' + esc(key) + '">' + esc(R.withdraw) + '</button></span></div>';
    }
    function renderShape(c, sh) {   // the Current tab: one equal card per shape, always four
      var vs = vOf(c, sh), cur = curOf(c, sh), sold = c.shapes[sh].sold, shp = SHN[sh];
      var tool = !!MAKES[sh];   // v1.0.17
      var empty = function (line, actHtml) { return '<div class="ps-ad-shp four noad' + (S.flash[c.id + '|' + sh] ? ' flash' : '') + '" id="shp-' + esc(c.id) + '-' + sh + '"><div class="shead"><span class="sl">' + esc(shp) + '</span><span class="sp"></span></div><div class="vt">&nbsp;</div><div class="ps-ad-stage"><span class="ps-ad-holder">' + esc(line) + '</span></div><div class="ps-ad-meta">' + (actHtml || '&nbsp;') + '</div>' + (!IX && anyReq(c) ? reqBand(c, sh) : '') + '</div>'; };
      if (!sold && !vs.length) return empty(W.notSoldShort);
      var rdy = vs.filter(function (v) { return v.state === 'ready'; }).sort(function (a, b) { var ka = ((a.decided || {}).at || a.createdOn || ''), kb = ((b.decided || {}).at || b.createdOn || ''); return String(kb).localeCompare(String(ka)); /* v1.0.42: most recently approved first */ });
      if (!cur && rdy.length) {   // v1.0.41 · rule 7: approved ads, none running
        var AV = W.avail, band = '<div class="ps-ad-avail"><b>' + esc(AV.head) + '</b><span class="ln">' + esc(rdy.length > 1 ? fill(AV.many, { n: rdy.length }) : AV.one) + (rdy.length > 1 ? ' · <button type="button" class="ps-ad-link" data-tab="' + esc(c.id) + '|other">' + esc(fill(AV.all, { n: rdy.length })) + '</button>' : '') + '</span></div>';
        return vCard(c, sh, rdy[0], { four: true }).replace('<div class="ps-ad-meta">', band + '<div class="ps-ad-meta">');
      }
      if (!cur) {   // sold, nothing running: on inbxify's side the card carries Make <shape> (seed ruling 8)
        var mk = IX ? '<div class="ps-ad-acts" style="margin-top:0">' + actBtn({ kind: 'make', label: tool ? fill(W.ix.act.make, { shape: shp.toLowerCase() }) : W.ix.act.coming, sh: sh, v: null, coming: !tool }, c, 'ix-btn--primary') + '</div>' : '';
        return empty(W.noRunShort, mk);
      }
      return vCard(c, sh, cur, { four: true });
    }
    function perShape(list) {
      var n = {}; list.forEach(function (x) { n[x.sh] = (n[x.sh] || 0) + 1; });
      return SH.filter(function (sh) { return n[sh]; }).map(function (sh) { return esc(SHN[sh]) + ' ' + n[sh]; }).join(' · ');
    }
    function renderCols(c) {
      var all = []; SH.forEach(function (sh) { vOf(c, sh).forEach(function (v) { all.push({ v: v, sh: sh }); }); });
      var pend = all.filter(function (x) { return ['needs', 'unsent', 'answered', 'adv', 'back'].indexOf(x.v.state) > -1; });
      var hot = pend.some(function (x) { return IX ? x.v.state === 'back' : (x.v.state === 'needs' || x.v.state === 'answered'); });
      var ready = all.filter(function (x) { return x.v.state === 'ready'; }), old = all.filter(function (x) { return x.v.state === 'earlier'; }), idea = all.filter(function (x) { return x.v.state === 'idea'; });   // v1.0.22: Not approved
      var tab = S.tab[c.id] || (pend.length ? 'process' : 'current');
      var th = '<div class="ps-ad-tabs" role="tablist">' + [['current', W.rail.current, ''], ['process', W.rail.process, pend.length ? perShape(pend) : ''], ['other', W.rail.other, (ready.length + idea.length + old.length) ? perShape(ready.concat(idea, old)) : ''], ['list', W.rail.list, all.length ? String(all.length) : '']].map(function (t) {
        return '<button type="button" role="tab" class="ps-ad-tab' + (tab === t[0] ? ' on' : '') + (t[0] === 'process' && hot ? ' hot' : '') + '" aria-selected="' + (tab === t[0]) + '" data-tab="' + esc(c.id) + '|' + t[0] + '">' + esc(t[1]) + (t[2] ? ' <span class="cnt">' + t[2] + '</span>' : '') + '</button>'; }).join('') + '<span class="sp"></span>' +
        (IX ? '' : '<button type="button" class="ix-btn ix-btn--secondary ps-ad-reqbtn" data-reqopen="' + esc(c.id) + '">' + PLUS + esc(W.req.button) + '</button>') + '</div>';
      var body;
      if (tab === 'current') body = '<div class="ps-ad-four">' + SH.map(function (sh) { return renderShape(c, sh); }).join('') + '</div>';
      else if (tab === 'process') {
        var links = {}; pend.forEach(function (x) { var L = x.v.link; if (L && x.v.state === 'adv' && !links[L.reviewId]) links[L.reviewId] = L; });
        var lh = Object.keys(links).map(function (k) { var L = links[k];
          return '<div class="ps-ad-linkbox"><b>' + esc(fill(W.linkOut, { until: day(L.until) })) + '</b>' + (L.url ? ' · <button type="button" class="ps-ad-link" data-copy="' + esc(L.url) + '">' + esc(W.copyLink) + '</button>' : '') + '<span class="s">' + esc(L.openedAt ? fill(W.linkOpened, { on: day(L.openedAt) }) : W.linkNotOpened) + '</span></div>'; }).join('');
        body = lh + (pend.length ? '<div class="ps-ad-grid' + (S.send || S.del ? ' sending' : '') + '">' + pend.map(function (x) { return vCard(c, x.sh, x.v); }).join('') + '</div>' : '<div class="ps-ad-quiet">' + esc(W.colNone.process) + '</div>');
      } else if (tab === 'list') body = renderVList(all);   // v1.0.23
      else {
        body = '<div class="ps-ad-sub">' + esc(W.rail.ready) + (ready.length ? ' <span>· ' + perShape(ready) + '</span>' : '') + '</div>' + (ready.length ? '<div class="ps-ad-grid' + (S.del ? ' sending' : '') + '">' + ready.map(function (x) { return vCard(c, x.sh, x.v, { badge: false }); }).join('') + '</div>' : '<div class="ps-ad-quiet">' + esc(W.colNone.ready) + '</div>') +
          '<div class="ps-ad-sub">' + esc(W.rail.idea) + (idea.length ? ' <span>· ' + perShape(idea) + '</span>' : '') + '</div>' + (idea.length ? '<div class="ps-ad-grid' + (S.del ? ' sending' : '') + '">' + idea.map(function (x) { return vCard(c, x.sh, x.v, { badge: false }); }).join('') + '</div>' : '<div class="ps-ad-quiet">' + esc(W.colNone.idea) + '</div>') +
          '<div class="ps-ad-sub">' + esc(W.rail.archived) + (old.length ? ' <span>· ' + perShape(old) + '</span>' : '') + '</div>' + (old.length ? '<div class="ps-ad-grid' + (S.del ? ' sending' : '') + '">' + old.map(function (x) { return vCard(c, x.sh, x.v, { badge: false }); }).join('') + '</div>' : '<div class="ps-ad-quiet">' + esc(W.colNone.archived) + '</div>');
      }
      return th + '<div class="ps-ad-tabbody" role="tabpanel">' + (IX && S.gone && S.gone.cust === c.id ? goneHTML() : '') + body + '</div>';   // v1.0.7: the notice sits where the work is
    }
    function renderVList(all) {   // v1.0.23: every ad of the customer, newest first · v1.0.24: tick and delete (inbxify side)
      if (!all.length) return '<div class="ps-ad-quiet">' + esc(W.list.none) + '</div>';
      var L = W.list, X = W.ix.del, rows = all.slice().sort(function (a, b) { return String(b.v.createdOn || '').localeCompare(String(a.v.createdOn || '')); });
      function full(v) { if (!v) return ''; var d = new Date(v); return isNaN(d) ? String(v).slice(0, 10) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
      function st(v) { return (IX && L.stIx[v.state]) || L.st[v.state] || String(v.state || ''); }
      var can = rows.filter(function (x) { return x.v.state !== 'current'; }).map(function (x) { return x.v.id; });
      S.lorder = can; var D = S.ldel, busy = !!(D && D.busy);
      var picked = can.filter(function (id) { return S.lsel[id]; }), allOn = can.length && picked.length === can.length;
      function box(on, attr, label, off) { return '<button type="button" class="ps-ad-lck' + (on ? ' on' : '') + '" role="checkbox" aria-checked="' + !!on + '" aria-label="' + esc(label) + '" ' + attr + (busy || off ? ' disabled' : '') + '><i aria-hidden="true">' + (on ? '✓' : '') + '</i></button>'; }
      var bar = '';
      if (IX && (picked.length || busy)) {
        if (D && (D.ask || busy)) bar = '<div class="ps-ad-delbox ps-ad-lbox" role="alertdialog"><b>' + esc(picked.length === 1 ? X.ask : fill(L.askN, { n: picked.length })) + '</b><div>' + esc(X.what) + '</div><div class="never">' + esc(X.never) + '</div>' +
          '<div class="dba"><button type="button" class="ix-btn ix-btn--danger" data-ldelgo="1"' + (busy ? ' disabled' : '') + '>' + esc(busy ? fill(L.going, { i: D.i, n: D.n }) : picked.length === 1 ? X.go : fill(L.goN, { n: picked.length })) + '</button>' + (busy ? '' : '<button type="button" class="ps-ad-cancel" data-ldelcancel="1">' + esc(X.cancel) + '</button>') + '</div></div>';
        else bar = '<div class="ps-ad-lbar"><b>' + esc(fill(L.nSel, { n: picked.length })) + '</b><button type="button" class="ix-btn ix-btn--danger" data-ldelask="1">' + esc(L.del) + '</button><button type="button" class="ps-ad-cancel" data-lclear="1">' + esc(L.clear) + '</button></div>';
      }
      var errs = (D && D.err) || {};
      return bar + '<table class="ps-ad-vlist' + (IX ? ' ix' : '') + '"><colgroup>' + (IX ? '<col class="k">' : '') + '<col class="d"><col class="n"><col class="t"><col class="s"></colgroup><thead><tr>' +
        (IX ? '<th>' + (can.length ? box(allOn, 'data-lselall="1"', L.selAll) : '') + '</th>' : '') + '<th>' + esc(L.date) + '</th><th>' + esc(L.name) + '</th><th>' + esc(L.type) + '</th><th>' + esc(L.status) + '</th></tr></thead><tbody>' +
        rows.map(function (x) { var v = x.v, nm = v.name || '', ok = v.state !== 'current', on = ok && S.lsel[v.id];
          return '<tr' + (on ? ' class="on"' : '') + '>' + (IX ? '<td class="k"' + (ok ? '' : ' title="' + esc(L.live) + '"') + '>' + (ok ? box(on, 'data-lsel="' + esc(v.id) + '"', fill(L.sel, { name: nm })) : '') + '</td>' : '') +
            '<td>' + esc(full(v.createdOn)) + '</td><td title="' + esc(nm) + '">' + esc(nm) + '</td><td>' + esc(SHN[x.sh]) + '</td><td' + (errs[v.id] ? ' class="bad" title="' + esc(errs[v.id]) + '"' : '') + '>' + esc(errs[v.id] ? fill(L.notDel, { msg: errs[v.id] }) : st(v)) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    function rowIds(c, v, sh) {   // v1.0.27: what a row's trash deletes: the ad, or every waiting proof of its set; never the live ad
      var set = (typeof proofSet === 'function' ? proofSet({ c: c, v: v, sh: sh }) : [v]) || [v];
      return set.filter(function (x) { return x && x.state !== 'current'; }).map(function (x) { return x.id; });
    }
    async function goDeleteRow() {   // v1.0.27: a Task list row's trash, after its question
      var R = S.rdel; if (!R || R.busy) return;
      var f0 = findV(R.vid); if (!f0) { S.rdel = null; render(); return; }
      var ids = rowIds(f0.c, f0.v, f0.sh || (f0.v && f0.v.shape)), done = [], fail = ''; R.busy = true; R.err = ''; render();
      for (var k = 0; k < ids.length; k++) {
        var id = ids[k], f = findV(id); if (!f) continue;
        var url = ''; try { url = (O.designUrl && O.designUrl(id)) || ''; } catch (e) { url = ''; }
        var r = await ctx.api('/ads/delete', { method: 'POST', body: { publisher: ctx.publisher.id, adId: id }, label: W.ix.del.deleting });
        if (!r.ok || !r.json || !r.json.ok) { fail = fill(W.ix.del.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); break; }
        done.push({ id: id, name: r.json.name || f.v.name || '', url: url, j: r.json }); delete S.staged[id]; if (S.send && S.send.id === id) S.send = null;
        try { if (O.onDeleted) O.onDeleted(id, r.json); } catch (e) { console.error('[ix-ads-board] onDeleted', e); }
      }
      if (done.length) {
        var sum = { media: 0, files: 0, links: 0 }, kept = [], pics = [];
        done.forEach(function (x) { var dd = x.j.deleted || {}; ['media', 'files', 'links'].forEach(function (k2) { sum[k2] += Number(dd[k2]) || 0; });
          (x.j.kept || []).forEach(function (k2) { if (kept.indexOf(k2) < 0) kept.push(k2); }); (x.j.pictures || []).forEach(function (u) { pics.push(u); }); });
        S.gone = { cust: f0.c.id, stage: R.stage, name: done.length === 1 ? done[0].name : fill(W.list.goneN, { n: done.length }) + ': ' + done.map(function (x) { return x.name; }).join('; '), kept: kept, url: done.length === 1 ? done[0].url : '',
          urls: done.length > 1 ? done.filter(function (x) { return x.url; }).map(function (x) { return { url: x.url, name: x.name }; }) : [], d: sum, pics: pics };
      }
      if (fail) { R.busy = false; R.err = fail; } else S.rdel = null;
      await load(); render();
    }
    async function goDeleteMany() {   // v1.0.24: the ticked ads, one after another, then one notice
      var ids = (S.lorder || []).filter(function (id) { return S.lsel[id]; }); if (!ids.length || (S.ldel && S.ldel.busy)) return;
      var D = S.ldel = { busy: true, i: 0, n: ids.length, err: {} }, done = [], cid = null; render();
      for (var k = 0; k < ids.length; k++) {
        var id = ids[k], f = findV(id); D.i = k + 1; render(); if (!f) continue; cid = f.c.id;
        var url = ''; try { url = (O.designUrl && O.designUrl(id)) || ''; } catch (e) { url = ''; }
        var r = await ctx.api('/ads/delete', { method: 'POST', body: { publisher: ctx.publisher.id, adId: id }, label: W.ix.del.deleting });
        if (!r.ok || !r.json || !r.json.ok) { D.err[id] = (r.json && r.json.error) || ('HTTP ' + r.status); continue; }
        done.push({ id: id, name: r.json.name || f.v.name || '', url: url, j: r.json }); delete S.lsel[id]; delete S.staged[id]; if (S.send && S.send.id === id) S.send = null;
        try { if (O.onDeleted) O.onDeleted(id, r.json); } catch (e) { console.error('[ix-ads-board] onDeleted', e); }
      }
      if (done.length) {
        var sum = { media: 0, files: 0, links: 0 }, kept = [], pics = [];
        done.forEach(function (x) { var dd = x.j.deleted || {}; ['media', 'files', 'links'].forEach(function (k2) { sum[k2] += Number(dd[k2]) || 0; });
          (x.j.kept || []).forEach(function (k2) { if (kept.indexOf(k2) < 0) kept.push(k2); }); (x.j.pictures || []).forEach(function (u) { pics.push(u); }); });
        S.gone = { cust: cid, name: done.length === 1 ? done[0].name : fill(W.list.goneN, { n: done.length }) + ': ' + done.map(function (x) { return x.name; }).join('; '), kept: kept, url: done.length === 1 ? done[0].url : '',
          urls: done.length > 1 ? done.filter(function (x) { return x.url; }).map(function (x) { return { url: x.url, name: x.name }; }) : [], d: sum, pics: pics };
      }
      D.busy = false; if (!Object.keys(D.err).length) S.ldel = null;
      await load(); render();
    }
    function openClient(cid) {   // v1.0.27: a Task list name opens Advertisers with that client open
      if (O.onOpenClient) { try { O.onOpenClient(cid); return; } catch (e) { console.error('[ix-ads-board] onOpenClient', e); } }
      S.mode = 'advs'; S.open = cid; S.scrollTo = cid; render();
    }
    function renderOpen(c) {
      var probs = (c.problems || []).length && ctx.who.staff ? '<div class="ps-ad-probs">' + c.problems.map(esc).join('<br>') + '</div>' : '';
      return '<div class="ps-ad-ex">' + probs + renderCols(c) + '</div>';
    }
    function renderSave() {
      var ids = Object.keys(S.staged);
      if (!ids.length && !S.saving) return '';
      var steps = IX ? W.ix.save.steps : W.save.steps;
      var rail = function (note, title, acts) {   // v1.0.38: the one save rail
        return '<div class="ix-save-rail ix-own ps-ad-rail" data-ixsr="ab" role="region" aria-label="Save"><div class="ix-sr-row"><div class="ix-sr-note"' + (title ? ' title="' + esc(title) + '"' : '') + '>' + note + '</div><div class="ix-sr-acts">' + acts + '</div></div></div>';
      };
      if (S.saving) {
        var st = S.saving, cur = steps[Math.min(st.step, steps.length - 1)] || '';
        return rail('<b>' + esc(W.save.saving) + '</b>' + (ctx.who.staff && cur ? ' \u00b7 ' + esc(cur) + ' (' + (Math.min(st.step, steps.length - 1) + 1) + ' of ' + steps.length + ')' : ''), '', '<button type="button" class="ix-sr-btn ix-sr-btn--save" disabled>' + esc(W.save.saving) + '</button>');
      }
      var missing = ids.some(function (id) { return S.staged[id].act === 'back' && !S.staged[id].note; });
      var lines = ids.map(function (id) { var f = findV(id); if (!f) return ''; return fill(W.save.line, { name: f.c.name, shape: SHN[f.sh].toLowerCase(), what: stagedWhat(S.staged[id], f.v).toLowerCase() }); }).filter(Boolean);
      return rail('<b>' + esc(ids.length > 1 ? fill(W.save.n, { n: ids.length }) : W.save.n1) + '</b> \u00b7 ' + esc(lines.join(' \u00b7 ')) + (missing ? ' \u00b7 <span class="is-bad">' + esc(W.save.need) + '</span>' : ''), lines.join('\n'),
        '<button type="button" class="ix-sr-btn ix-sr-btn--ghost" id="ps-ad-cancelall">' + esc(W.cancel) + '</button><button type="button" class="ix-sr-btn ix-sr-btn--save" id="ps-ad-saveall"' + (missing ? ' disabled' : '') + '>' + esc(W.save.save) + '</button>');
    }
    function render() {
      var y = window.scrollY, act = document.activeElement, keep = act && act.id === 'ps-ad-q' ? { s: act.selectionStart, e: act.selectionEnd } : null;
      var h = '<div class="ps-ad ix-ab ix-own side-' + side + '">' + (O.title === '' ? '' : '<div class="ps-titlerow"><h1>' + esc(O.title || W.title) + '</h1>' + infoHTML() + '<div class="sp"></div></div>');
      if (!S.loaded) h += ctx.placeholder ? '<div class="ps-ad-tbl"><table style="width:100%"><tbody>' + ctx.placeholder(5, 6) + '</tbody></table></div>' : '<div class="ps-ad-empty">' + esc(W.api.ads) + '…</div>';
      else if (S.loadErr) h += '<div class="ps-err" role="alert">' + esc(fill(W.loadFail, { msg: S.loadErr })) + '</div>';
      else h += (IX && S.gone && !(S.gone.stage && S.mode !== 'advs') && S.open !== S.gone.cust ? goneHTML() : '') + (IX ? renderList() + renderOrphans() : renderBoard() + renderList());   // v1.0.13: two views on the inbxify side
      h += renderMail() + '<div id="ps-ad-savewrap">' + renderSave() + '</div>' + renderReq() + '</div>';
      el.innerHTML = h;
      if (O.onRender) { try { O.onRender(el); } catch (e) { console.error('[ix-ads-board] onRender', e); } }   // v1.0.25
      if (keep) { var q = el.querySelector('#ps-ad-q'); if (q) { q.focus(); try { q.setSelectionRange(keep.s, keep.e); } catch (e) {} } }
      window.scrollTo(0, y);
      if (S.scrollTo) {
        var target = S.scrollTo; S.scrollTo = null;
        [0, 300, 900].forEach(function (ms) { setTimeout(function () {
          var n = el.querySelector('[data-c="' + target + '"]') || el.querySelector('.ps-ad-openrow[data-anchor="' + target + '"]') || el.querySelector('[data-anchor="' + target + '"]'); if (!n) return;   // v1.0.13: a task row
          var th = el.querySelector('.ps-ad-lr.th'), off = (th ? th.offsetHeight : 0) + 16;
          window.scrollTo(0, Math.max(0, n.getBoundingClientRect().top + window.scrollY - off));
        }, ms); });
      }
    }
    function flashTo(cid, sh, block) {
      requestAnimationFrame(function () { var n = document.getElementById('shp-' + cid + '-' + sh); if (n) { n.scrollIntoView({ behavior: 'smooth', block: block || 'center' }); n.classList.add('flash'); } });
    }

    // ── data ──
    async function load() {
      var r = await ctx.api('/ads?publisher=' + encodeURIComponent(ctx.publisher.id), { label: W.api.ads });
      if (!r.ok) { S.loaded = true; S.loadErr = (r.json && r.json.error) || ('HTTP ' + r.status); return; }
      S.orphans = r.json.orphans || [];                                // v1.0.39
      S.customers = r.json.customers || []; S.linkDays = r.json.linkDays || 14; S.staleMonths = r.json.staleMonths || 6;
      S.customers.forEach(function (c) { Object.keys(c.shapes || {}).forEach(function (k) { (c.shapes[k].versions || []).forEach(function (v) { if (v.state === 'needs' && !v.sent) v.state = 'unsent'; }); }); });   // v1.0.10
      if (Array.isArray(r.json.shapes) && r.json.shapes.length) { SH = r.json.shapes.map(function (s) { return s.key; }); r.json.shapes.forEach(function (s) { SHN[s.key] = s.label; }); }
      S.loaded = true; S.loadErr = '';
      if (S.deep && S.customers.some(function (c) { return c.id === S.deep; })) { S.open = S.deep; S.tab[S.deep] = 'current'; S.scrollTo = S.deep; S.deep = null; }
      if (r.json.contact && ctx.publisher && !ctx.publisher.contact) ctx.publisher.contact = r.json.contact.person || '';   // v1.0.2
      if (O.onLoad) try { O.onLoad(S.customers, r.json); } catch (e) { console.warn('[ix-ads-board] onLoad', e); }
    }

    // ── save ──
    var ACT_API = { current: 'approve-current', hold: 'approve-hold', back: 'send-back', make: 'make-current', restore: 'restore-hold', review: 'restore-review' };
    async function save() {
      var ids = Object.keys(S.staged); if (!ids.length) return;
      S.saving = { step: 0 }; render();
      var ok = 0, bad = 0, msgs = [], unconf = [], mails = [];
      var byCust = {};
      ids.forEach(function (id) { var f = findV(id); if (!f) return; if (S.staged[id].act === 'ask') (byCust[f.c.id] = byCust[f.c.id] || []).push({ adId: id, shape: f.sh, name: f.c.name }); });
      S.saving.step = 1; render();
      for (var i = 0; i < ids.length; i++) {
        var id = ids[i], g = S.staged[id], f = findV(id); if (!f || g.act === 'ask') continue;
        if (g.act === 'current' || g.act === 'make') { S.saving.step = Math.max(S.saving.step, 2); render(); }
        var r = await ctx.api('/ads/' + encodeURIComponent(id) + '/decide', { method: 'POST', body: IX ? { publisher: ctx.publisher.id, shape: f.sh, action: ACT_API[g.act], note: g.note || '', as: 'inbxify' } : { publisher: ctx.publisher.id, shape: f.sh, action: ACT_API[g.act], note: g.note || '' }, label: fill(W.api.decide, { what: f.c.name + ', ' + SHN[f.sh].toLowerCase() }) });
        if (r.ok) { ok++; (r.json.unconfirmed || []).forEach(function (u) { unconf.push(f.c.name + ' ' + u); }); }
        else { bad++; msgs.push(f.c.name + ', ' + SHN[f.sh].toLowerCase() + ': ' + ((r.json && r.json.error) || ('HTTP ' + r.status))); }
      }
      var custIds = Object.keys(byCust);
      if (custIds.length) { S.saving.step = 3; render(); }
      for (var k = 0; k < custIds.length; k++) {
        var items = byCust[custIds[k]], name = items[0].name;
        var ra = await ctx.api('/ads/ask', { method: 'POST', body: { publisher: ctx.publisher.id, items: items.map(function (it) { return { adId: it.adId, shape: it.shape }; }) }, label: fill(W.api.ask, { name: name }) });
        if (ra.ok) { ok += items.length; mails.push({ name: name, subject: ra.json.subject, body: ra.json.message }); (ra.json.unconfirmed || []).forEach(function (u) { unconf.push(name + ' ' + u); }); }
        else { bad += items.length; msgs.push(name + ', ' + W.act.ask.toLowerCase() + ': ' + ((ra.json && ra.json.error) || ('HTTP ' + ra.status))); }
      }
      S.saving.step = IX ? 3 : 4; render();
      S.staged = {};
      await load();
      S.saving = null; render();
      if (bad) toast(fill(W.savedPart, { ok: ok, bad: bad, msg: msgs.join(' ') }), 'error', 'save');
      else toast(ok === 1 ? W.savedOne : fill(W.saved, { n: ok + ' changes' }), 'ok', 'save');
      if (unconf.length) toast(fill(W.unconfirmed, { list: unconf.join(', ') }), 'unverified', 'unconf');
      if (mails.length) { S.mail = mails; render(); }
    }
    function mailHref(m) { return 'mailto:?subject=' + encodeURIComponent(m.subject || '') + '&body=' + encodeURIComponent(m.body || ''); }
    function renderMail() {
      if (!S.mail || !S.mail.length) return '';
      return '<div class="ps-ad-mailwrap">' + S.mail.map(function (m, i) {
        return '<div class="ps-ad-mail"><div class="mh"><b>' + esc(fill(W.mail.head, { name: m.name })) + '</b><button type="button" class="ps-ad-cancel" data-mailclose="' + i + '">' + esc(W.mail.close) + '</button></div>' +
          '<div class="ml"><span>' + esc(W.mail.subject) + '</span><input type="text" readonly value="' + esc(m.subject || '') + '"></div>' +
          '<textarea readonly rows="7">' + esc(m.body || '') + '</textarea>' +
          '<div class="ma"><a class="ix-btn ix-btn--primary" href="' + esc(mailHref(m)) + '">' + esc(W.mail.open) + '</a><button type="button" class="ix-btn ix-btn--secondary" data-mailcopy="' + i + '">' + esc(W.mail.copy) + '</button><span class="ps-ad-quiet">' + esc(W.mail.note) + '</span></div></div>';
      }).join('') + '</div>';
    }

    // ── request new ads (publisher side) ──
    function reqPicked() { var R = S.req; return SH.filter(function (sh) { return R.picks[sh]; }); }
    function listWords(arr) { return arr.length > 1 ? arr.slice(0, -1).join(', ') + W.req.and + arr[arr.length - 1] : (arr[0] || ''); }
    function reqWhat() {
      var R = S.req, n = reqPicked();
      if (!n.length) return W.req.whatNone;
      if (!R.note.trim()) return W.req.whatNote;
      if (R.files.some(function (f) { return f.busy; })) return W.req.whatFiles;
      return fill(W.req.what, { list: listWords(n.map(function (sh) { return SHN[sh].toLowerCase(); })), when: R.when ? fill(W.req.whatWhen, { on: day(R.when) }) : '' });
    }
    function reqReady() { var R = S.req; return reqPicked().length && R.note.trim() && !R.files.some(function (f) { return f.busy; }) && !R.sending; }
    function todayYmd() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function renderReq() {
      var R = S.req; if (!R) return '';
      var c = cust(R.cid); if (!c) return '';
      var Q = W.req;
      var tiles = SH.map(function (sh) { var on = !!R.picks[sh];
        return '<button type="button" class="ps-ad-pick' + (on ? ' on' : '') + '" data-pick="' + sh + '" aria-pressed="' + on + '"' + (R.sending ? ' disabled' : '') + '><span class="box" aria-hidden="true"></span>' + esc(SHN[sh]) + '</button>'; }).join('');
      var files = R.files.map(function (f, i) { return '<span class="ps-ad-fchip">' + esc(f.name) + (f.busy ? ' <em>' + esc(Q.uploading) + '</em>' : '') + (R.sending ? '' : ' <button type="button" class="ps-ad-cancel" data-rmfile="' + i + '">' + esc(Q.remove) + '</button>') + '</span>'; }).join('');
      return '<div class="ps-ad-ov" role="dialog" aria-modal="true" aria-labelledby="ps-ad-reqh"><div class="ps-ad-modal">' +
        '<div class="mh"><h2 id="ps-ad-reqh">' + esc(Q.head) + '</h2><p>' + esc(fill(Q.sub, { name: c.name })) + '</p></div>' +
        '<div class="mb">' +
          '<div class="fld"><div class="fl">' + esc(Q.which) + '<span class="sp"></span><button type="button" class="ps-ad-link" data-tickall="1">' + esc(Q.tickAll) + '</button></div><div class="ps-ad-picks">' + tiles + '</div></div>' +
          '<div class="fld"><label class="fl" for="ps-ad-reqwhen">' + esc(Q.when) + ' <span class="opt">' + esc(Q.optional) + '</span></label><input type="date" id="ps-ad-reqwhen" class="ps-ad-in' + (R.when ? ' chg' : '') + '" min="' + todayYmd() + '" value="' + esc(R.when) + '"' + (R.sending ? ' disabled' : '') + '></div>' +
          '<div class="fld"><label class="fl" for="ps-ad-reqnote">' + esc(Q.note) + '</label><textarea id="ps-ad-reqnote" class="ps-ad-in ps-ad-reqnote' + (R.note.trim() ? ' chg' : '') + '" placeholder="' + esc(Q.notePh) + '"' + (R.sending ? ' disabled' : '') + '>' + esc(R.note) + '</textarea><div class="ps-ad-need" id="ps-ad-reqneed">' + (reqPicked().length && !R.note.trim() ? esc(Q.noteNeed) : '') + '</div></div>' +
          '<div class="fld"><div class="fl">' + esc(Q.files) + ' <span class="opt">' + esc(Q.optional) + '</span></div><div class="ps-ad-files">' + files + (R.sending ? '' : '<button type="button" class="ps-ad-addf" data-addfile="1">' + esc(Q.addFiles) + '</button>') + '</div><input type="file" id="ps-ad-reqfile" multiple hidden></div>' +
        '</div>' +
        '<div class="mf"><div class="what" id="ps-ad-reqwhat">' + (R.sending ? esc(Q.sending) + '<div class="ps-ad-prog"><i></i></div>' : R.err ? '<span class="ps-ad-need">' + esc(R.err) + '</span>' : esc(reqWhat())) + '</div>' +
          (R.sending ? '' : '<button type="button" class="ps-ad-cancel" data-reqcancel="1">' + esc(Q.cancel) + '</button>') +
          '<button type="button" class="ix-btn ix-btn--primary" id="ps-ad-reqsend"' + (reqReady() ? '' : ' disabled') + '>' + esc(Q.send) + '</button></div>' +
      '</div></div>';
    }
    function reqFoot() {
      var R = S.req; if (!R) return;
      var w = el.querySelector('#ps-ad-reqwhat'), b = el.querySelector('#ps-ad-reqsend'), nd = el.querySelector('#ps-ad-reqneed'), nt = el.querySelector('#ps-ad-reqnote'), wh = el.querySelector('#ps-ad-reqwhen');
      if (w && !R.sending) w.textContent = R.err || reqWhat();
      if (b) b.disabled = !reqReady();
      if (nd) nd.textContent = reqPicked().length && !R.note.trim() ? W.req.noteNeed : '';
      if (nt) nt.classList.toggle('chg', !!R.note.trim());
      if (wh) wh.classList.toggle('chg', !!R.when);
    }
    function openReq(cid) { S.req = { cid: cid, picks: {}, when: '', note: '', files: [], sending: false, err: '' }; S.wd = null; render(); requestAnimationFrame(function () { var t = el.querySelector('.ps-ad-pick'); if (t) t.focus(); }); }
    function closeReq() { S.req = null; render(); }
    function addFiles(list) {
      var R = S.req; if (!R) return;
      Array.prototype.forEach.call(list || [], function (file) {
        if (file.size > 20 * 1024 * 1024) { toast(fill(W.req.tooBig, { name: file.name }), 'error', 'file'); return; }
        var f = { name: file.name, busy: true, url: '' }; R.files.push(f); render();
        var rd = new FileReader();
        rd.onload = function () {
          ctx.api('/ads/request/file', { method: 'POST', body: { publisher: ctx.publisher.id, name: file.name, type: file.type || '', data: String(rd.result || '') }, label: fill(W.api.file, { name: file.name }) }).then(function (r) {
            if (!S.req || S.req !== R) return;
            if (r.ok && r.json.url) { f.busy = false; f.url = r.json.url; }
            else { R.files.splice(R.files.indexOf(f), 1); toast(fill(W.req.fileFail, { name: file.name, msg: (r.json && r.json.error) || ('HTTP ' + r.status) }), 'error', 'file'); }
            render();
          });
        };
        rd.onerror = function () { R.files.splice(R.files.indexOf(f), 1); toast(fill(W.req.fileFail, { name: file.name, msg: 'the browser could not read it' }), 'error', 'file'); render(); };
        rd.readAsDataURL(file);
      });
    }
    async function sendReq() {
      var R = S.req; if (!R || !reqReady()) return;
      var c = cust(R.cid), picks = reqPicked();
      R.sending = true; R.err = ''; render();
      var r = await ctx.api('/ads/request', { method: 'POST', label: W.api.request,
        body: { publisher: ctx.publisher.id, customer: R.cid, shapes: picks, wantedBy: R.when || '', note: R.note.trim(), files: R.files.filter(function (f) { return f.url; }).map(function (f) { return { name: f.name, url: f.url }; }) } });
      if (!r.ok) { R.sending = false; R.err = fill(W.req.fail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }); render(); return; }
      S.req = null; S.flash = {}; picks.forEach(function (sh) { S.flash[R.cid + '|' + sh] = 1; });
      S.tab[R.cid] = 'current';
      await load(); render();
      setTimeout(function () { S.flash = {}; }, 1600);
      toast(fill(W.req.sent, { list: listWords(picks.map(function (sh) { return SHN[sh].toLowerCase(); })), name: c ? c.name : '' }), 'ok', 'req');
      if ((r.json.unconfirmed || []).length) toast(fill(W.unconfirmed, { list: r.json.unconfirmed.join(', ') }), 'unverified', 'requnconf');
    }
    async function withdraw(key) {
      var p = key.split('|'), c = cust(p[0]); if (!c) return;
      var list = reqsOf(c, p[1]), latest = list[list.length - 1]; if (!latest) { S.wd = null; render(); return; }
      S.wd = { key: key, busy: true }; render();
      var r = await ctx.api('/ads/request/' + encodeURIComponent(latest.id) + '/withdraw', { method: 'POST', body: { publisher: ctx.publisher.id }, label: fill(W.api.withdraw, { shape: SHN[p[1]].toLowerCase() }) });
      S.wd = null;
      if (!r.ok) { render(); toast(fill(W.req.wdFail, { msg: (r.json && r.json.error) || ('HTTP ' + r.status) }), 'error', 'wd'); return; }
      await load(); render();
      toast(fill(W.req.withdrawn, { shape: SHN[p[1]].toLowerCase(), name: c.name }), 'ok', 'wd');
    }

    // ── wiring ──
    var handlers = [];
    function on(target, type, fn) { target.addEventListener(type, fn); handlers.push([target, type, fn]); }
    function wire() {
      on(el, 'click', function (e) {
        var t = e.target.closest('button,[data-c],[data-go]'); if (!t || !el.contains(t)) return;
        var d = t.dataset;
        if (d.send) { if (S.send && S.send.id === d.send) { S.send = null; render(); } else openSend(d.send); return; }   // v1.0.4
        if (d.lsel) {   // v1.0.24: tick a List row; Shift-click ticks the range from the last box clicked
          var on1 = !S.lsel[d.lsel], ord = S.lorder || [], ia = ord.indexOf(S.lanchor), ib = ord.indexOf(d.lsel);
          if (e.shiftKey && ia > -1 && ib > -1) ord.slice(Math.min(ia, ib), Math.max(ia, ib) + 1).forEach(function (id) { if (on1) S.lsel[id] = true; else delete S.lsel[id]; });
          else if (on1) S.lsel[d.lsel] = true; else delete S.lsel[d.lsel];
          S.lanchor = d.lsel; if (S.ldel && !S.ldel.busy) S.ldel = null; render(); return; }
        if (d.lselall) { var ord2 = S.lorder || [], every = ord2.length && ord2.every(function (id) { return S.lsel[id]; }); ord2.forEach(function (id) { if (every) delete S.lsel[id]; else S.lsel[id] = true; }); S.ldel = null; render(); return; }
        if (d.lclear) { (S.lorder || []).forEach(function (id) { delete S.lsel[id]; }); S.ldel = null; render(); return; }
        if (d.ldelask) { S.ldel = { ask: true, err: (S.ldel && S.ldel.err) || {} }; render(); return; }
        if (d.ldelcancel) { S.ldel = null; render(); return; }
        if (d.ldelgo) { goDeleteMany(); return; }
        if (d.odel) { S.odel = { id: d.odel, busy: false, err: '' }; render(); return; }   // v1.0.39
        if (d.odelcancel) { S.odel = null; render(); return; }
        if (d.odelgo) { goDeleteOrphan(); return; }
        if (d.del) { S.del = { id: d.del, busy: false, err: '' }; S.tb = null; render(); return; }   // v1.0.6
        if (d.delcancel) { S.del = null; render(); return; }
        if (d.vac) { var vp = d.vac.split('|'); S.vac = { id: vp[0], sh: vp[1], busy: 0, err: '' }; S.del = null; S.tb = null; render(); return; }   // v1.0.36
        if (d.vaccancel) { S.vac = null; render(); return; }
        if (d.vacgo) { goVacate(d.vacgo === '1'); return; }
        if (d.tb) { S.tb = { id: d.tb, busy: false, err: '' }; S.del = null; render(); return; }   // v1.0.9
        if (d.tbkeep) { S.tb = null; render(); return; }
        if (d.tbgo) { goTakeBack(); return; }
        if (d.tbpick) { if (S.tb && S.tb.pick && !S.tb.busy) { S.tb.pick[d.tbpick] = !S.tb.pick[d.tbpick]; render(); } return; }   // v1.0.16
        if (d.sendrow) { var sr = d.sendrow.split('|'), rw = t.closest('[data-go]'), gk = rw ? rw.getAttribute('data-go').split('|') : []; S.open = sr[0]; S.openAt = gk.length > 2 ? gk.slice(2).join('|') : ''; S.tab[sr[0]] = 'process'; S.scrollTo = sr[0]; openSend(sr[1]); return; }   // v1.0.10 (v1.0.13: under its task row)
        if (d.delgo) { goDelete(); return; }
        if (d.advopen) { e.stopPropagation(); openClient(d.advopen); return; }   // v1.0.27
        if (d.rowdel) { var rw0 = t.closest('[data-rowkey]'), st0 = t.closest('.ps-ad-box'), k0 = d.rowdel.split('|'), f1 = null;
          (function () { var c1 = cust(k0[0]); if (!c1) return; var it1 = itemsOf(c1).filter(function (x) { return c1.id + '|' + x.tab + '|' + (x.kind || '') + '|' + (x.sh || '') === d.rowdel; })[0]; if (it1 && it1.v) f1 = it1.v; })();
          if (!f1) return; S.rdel = { key: d.rowdel, vid: f1.id, stage: st0 ? (st0.className.match(/st-(\w+)/) || [])[1] : '', busy: false, err: '' }; S.gone = null; render(); return; }
        if (d.rowdelcancel) { S.rdel = null; render(); return; }
        if (d.rowdelgo) { goDeleteRow(); return; }
        if (d.goneclose) { S.gone = null; render(); return; }
        if (d.ix) {   // inbxify side: hand the action to the host (Ad Maker)
          var ix = d.ix.split('|'), c0 = cust(ix[1]); if (!c0 || !O.onAction) return;
          var v0 = ix[3] ? (vOf(c0, ix[2]).find(function (x) { return x.id === ix[3]; }) || null) : null;
          var q0 = ix[4] ? (reqsOf(c0, ix[2]).find(function (x) { return x.id === ix[4]; }) || null) : null;   // v1.0.9
          var set0 = ix[0] === 'finish' && v0 ? proofSet({ c: c0, v: v0, sh: ix[2] }).map(function (x) { return { id: x.id, name: x.name, state: x.state, picture: x.picture || '' }; }) : null;   // v1.0.27: a proof's whole set goes to Ad Maker
          O.onAction({ kind: ix[0], customer: c0, shape: ix[2], version: v0, request: q0, set: set0 }); return;
        }
        if (d.reqopen) { openReq(d.reqopen); return; }
        if (d.reqcancel) { closeReq(); return; }
        if (t.id === 'ps-ad-reqsend') { sendReq(); return; }
        if (d.pick && S.req) { if (S.req.picks[d.pick]) delete S.req.picks[d.pick]; else S.req.picks[d.pick] = 1; render(); return; }
        if (d.tickall && S.req) { SH.forEach(function (sh) { S.req.picks[sh] = 1; }); render(); return; }
        if (d.addfile) { var fi = el.querySelector('#ps-ad-reqfile'); if (fi) fi.click(); return; }
        if (d.rmfile !== undefined && S.req) { S.req.files.splice(+d.rmfile, 1); render(); return; }
        if (d.wdask) { S.wd = { key: d.wdask }; render(); return; }
        if (d.wdkeep) { S.wd = null; render(); return; }
        if (d.wdgo) { withdraw(d.wdgo); return; }
        if (d.go) { var g = d.go.split('|'); if (g.length > 2) { var k = g.slice(2).join('|'); if (S.open === g[0] && S.openAt === k) { S.open = null; S.openAt = ''; render(); return; } S.open = g[0]; S.openAt = k; S.tab[g[0]] = g[1]; render(); return; }   // v1.0.13: a task row opens the cards under it
          S.open = g[0]; S.tab[g[0]] = g[1]; S.scrollTo = g[0]; render(); return; }
        if (d.mailclose !== undefined) { S.mail.splice(+d.mailclose, 1); render(); return; }
        if (d.mailcopy !== undefined) { var mm = S.mail[+d.mailcopy], txt = (mm.subject || '') + '\n\n' + (mm.body || ''); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast(W.mail.copied, 'ok', 'copy'); }, function () { toast(W.copyFail.replace('{url}', ''), 'error', 'copy'); }); return; }
        if (d.tab) { var tt = d.tab.split('|'); S.tab[tt[0]] = tt[1]; render(); return; }
        if (d.copy) { var url = d.copy; (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast(W.copied, 'ok', 'copy'); }, function () { toast(fill(W.copyFail, { url: url }), 'error', 'copy'); }); return; }
        if (d.act) { var a = d.act.split('|'), act = a[0], id = a[1], f0 = findV(id); if (!f0) return;
          if (act === 'current' || act === 'make') Object.keys(S.staged).forEach(function (k) { var x = findV(k); if (x && x.c.id === f0.c.id && x.sh === f0.sh && (S.staged[k].act === 'current' || S.staged[k].act === 'make')) delete S.staged[k]; });
          S.staged[id] = { act: act, note: '' }; render();
          if (act === 'back') requestAnimationFrame(function () { var n = document.getElementById('note-' + id); if (n) n.focus(); });
          return; }
        if (d.unstage) { delete S.staged[d.unstage]; render(); return; }
        if (t.id === 'ps-ad-saveall') { save(); return; }
        if (t.id === 'ps-ad-cancelall') { S.staged = {}; render(); return; }
        if (d.c && !e.target.closest('.ps-ad-ex')) { S.open = S.open === d.c ? null : d.c; render(); return; }
      });
      on(el, 'change', function (e) { if (e.target.id === 'ps-ad-reqfile') { addFiles(e.target.files); e.target.value = ''; } });
      on(document, 'keydown', function (e) { if (e.key === 'Escape' && S.req && !S.req.sending) closeReq(); });
      on(el, 'keydown', function (e) {
        var t = e.target;
        if ((e.key === 'Enter' || e.key === ' ') && t.dataset && (t.dataset.c || t.dataset.go) && (t.classList.contains('r') || t.classList.contains('ps-ad-brow'))) { e.preventDefault(); t.click(); }
      });
      on(el, 'input', function (e) {
        var t = e.target;
        if (t.id === 'ps-ad-reqnote' && S.req) { S.req.note = t.value; S.req.err = ''; reqFoot(); return; }
        if (t.id === 'ps-ad-reqwhen' && S.req) { S.req.when = t.value; reqFoot(); return; }
        if (t.id === 'ps-ad-q') { S.q = t.value; var lst = el.querySelector('#ps-ad-list'); if (lst) lst.innerHTML = listRows(); return; }
        if (t.dataset && t.dataset.note) { var g = S.staged[t.dataset.note]; if (!g) return; g.note = t.value; t.classList.toggle('chg', !!t.value);
          var need = t.parentNode.querySelector('.ps-ad-need'); if (need && t.value) need.remove(); else if (!need && !t.value) t.insertAdjacentHTML('afterend', '<div class="ps-ad-need">' + esc(W.noteNeed) + '</div>');
          var sw = el.querySelector('#ps-ad-savewrap'); if (sw) sw.innerHTML = renderSave(); }
      });
    }

    // ── mount ──
    var deep = O.deepCustomer || '';
    S = { rdel: null, lsel: {}, lorder: [], lanchor: null, ldel: null, mode: 'advs', openAt: '', openShown: false, customers: [], loaded: false, loadErr: '', q: '', open: null, view: {}, staged: {}, saving: null, mail: [], tab: {}, linkDays: 14, staleMonths: 6,
          req: null, wd: null, tb: null, took: {}, flash: {}, deep: /^[0-9a-f]{24}$/.test(deep) ? deep : null };
    wire(); render();
    load().then(render);
    return {
      refresh: function () { return load().then(render); },
      state: function () { return S; },
      rerender: function () { if (S.loaded) render(); },   // v1.0.11
      setView: function () { if (S.mode === 'advs') return; S.mode = 'advs'; if (S.loaded) render(); },   // v1.0.35: Advertisers only (the Task list is ix-task-list)
      findRequest: function (id) {   // v1.0.9
        for (var i = 0; i < S.customers.length; i++) { var c = S.customers[i];
          for (var j = 0; j < SH.length; j++) { var q = reqsOf(c, SH[j]).find(function (x) { return x.id === id; }); if (q) return { customer: c, shape: SH[j], request: q }; } }
        return null;
      },
      open: function (cid, tab) { S.open = cid; if (tab) S.tab[cid] = tab; S.scrollTo = cid; render(); },
      destroy: function () { handlers.forEach(function (h) { h[0].removeEventListener(h[1], h[2]); }); handlers = []; el.innerHTML = ''; }
    };
  }

  window.IxAdsBoard = { VERSION: VERSION, FILE: FILE, mount: create, taskRow: taskRow, jobNoOf: jobNoOf, SHAPES: SH.slice(), words: W };
})();
