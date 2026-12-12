/* ta-admaker-v4.13.9.js
   v4.13.9 (12 Dec 2026, Ad Maker Build S15) — CSS stays v4.12.25. A LIVE AD IS NEVER ASKED FOR AGAIN. Jeff, on BA-046:
     "I approved this ad two days ago and im still getting feedback that it is not live … there are contradictions".
     Proof A had been approved and live since 10 Dec, but the job's Save screen still read Pending with Approve buttons,
     and Save asked ix-sales to approve it again, which ix-sales rightly refused in red ("That version is live now").
     · Ad Maker now asks the Ads board's last read whether a saved proof is live before showing it. A live proof opened
       on Check shows "Live now · the customer's current {shape}" and Done, with no Save choices.
     · Save skips a proof that is already live (its step reads "Already live · nothing to change", in green), and if
       ix-sales answers "live now" anyway it is taken as done, never as an error.
     · The result rows and the Save screen say Live now for such a proof, with no Approve buttons.
     · A job that is still out says why: "BA-046 · Proof A is live · waiting on Doug Drohan about B, C and D".
   v4.13.8 (11 Dec 2026, Ad Maker Build S14c · save rail rollout) — EVERY SCREEN ENDS WITH THE ONE SAVE RAIL. Jeff: the
     save bar "must be fixed to the bottom, period. always … fix them everywhere". Every step already drew ix-save-rail
     through barHTML except "Rebuilding the version from its recipe", which drew the old white bar; it now uses barHTML
     too. (v4.13.7 was the closed Fine-tune PR #389 and was never merged.)
   v4.13.6 (10 Dec 2026, Jeff's retest on Graze Craze: "This ad's layout could not be read") — CSS stays v4.12.25.
     v4.13.5 looked for the ad's picture only on the source's saved read, and a saved banner taken as the source can
     have none, so it stopped before asking. Now it falls back to the picture "The ad as it is" shows (the whole ad,
     S.whole), then the page's own source picture, and keeps the layout on the first source (making its record when
     there is none). The message also says which part was missing. Nothing else changed.
   v4.13.5 (10 Dec 2026, Jeff's test on Graze Craze: "This ad's layout was not read") — CSS stays v4.12.25. EDIT IT IN
     PARTS READS THE LAYOUT ITSELF. A saved banner taken as the source can come in with its words and pictures but no
     layout (the parts and where each sits), and v4.13.4 then stopped with "Go back to Start and Read the ad first".
     Now the button sends the ad's picture to the read Worker (TA_CONFIG.adReformatWorker) once, fresh, keeps the layout
     it answers on that source, and goes on to break the ad into parts. Only if the Worker answers no layout does it say
     so. Nothing else changed.
   v4.13.4 (10 Dec 2026, Jeff by voice: "now that I have the ad as it is … it's not breaking up into the components") —
     CSS stays v4.12.25. "THE AD AS IT IS" GETS "EDIT IT IN PARTS". Its card's second button (was Fine-tune this, which
     on a flat picture could only change what is round it) now rebuilds the ad from the parts its Read found, each
     where it was printed: every line typed again so its size, font and colour can change, the pictures and logo as
     their own pieces, on the ad's own background colour. It joins the concepts as "The ad, in parts" and opens in
     Fine-tune, with the phone-size warnings working on each line. The saved ad itself is untouched. When the ad's
     layout was not read, the button says so instead (Read the ad on Start first).
   v4.13.3 (10 Dec 2026, Jeff by voice) — CSS stays v4.12.25. THE AD AS IT IS IS CHECKED FOR READABILITY BY ITSELF.
     As soon as "The ad as it is" is painted, one AI look (CHECK_MODEL, through TA_CONFIG.anthropicProxy) sees it at its
     desktop size (700 px wide for a banner, 480 for a sidebar) and at phone size (PHONE_W, 343 px), as a reader would, and
     names anything hard to read: type too small, weak contrast, blurry or pixelated, cut off at an edge. The answer shows
     on the concept's card: "Reads fine on desktop and phone", or the concerns under Desktop and Phone. Asked once per set of
     concepts (kept while the concepts stay). The check advises; it changes nothing on the ad.
     HARDCODING: HC-P-AM4133-1 the question asked and the card words.
   v4.13.2 (10 Dec 2026, Jeff by voice: "keep as is is still embellished … I need a completely unadulterated ad") — CSS stays
     v4.12.25. THE AD AS IT IS MEANS NOTHING ADDED. Concepts from a saved ad of the same shape now open with "The ad as it is":
     the saved picture alone, whole, with nothing put on it or under it (layout XF/YF; a margin, when the shapes differ, is
     the colour round the ad's edge). The version with the website-and-phone band is still offered, after it, as "The ad
     with a band" (it was labelled "The ad as it is" before). Nothing else changed.
   v4.13.1 (10 Dec 2026, Jeff by voice) — CSS stays v4.12.25. WHERE A CLICK GOES, TIDIED.
     · "The customer's default ad link" is gone from the list: that field holds the old default ad's picture, not a web
       page (ruled 27 Nov: those CUSTOMERS fields are deleted), so a click sent there opened an image.
     · The order is Online booking, The website, Instagram, Facebook, YouTube (then any other social page), Call, then
       A link I type at the bottom.
     · Each choice shows its name in bold in a column of its own, with its link after it, small, so the links line up.
     · A LINK I TYPE CAN BECOME THE ONLINE BOOKING LINK. When a typed web address is the choice, a tick under it reads
       "Also save it as <customer>'s online booking link" (or "…replace their online booking link" when one is set).
       Ticked, Save writes it to the CUSTOMERS field online-booking-link through Scenario 114 with the other customer
       writes (key onlineBookingLink), and checks Webflow kept it, as it does for phone and website. NEEDS Scenario 114
       to map fieldData.onlineBookingLink to online-booking-link; until it does, Save says Webflow did not keep it.
     HARDCODING: HC-P-AM4131-1 that order. Nothing else changed.
   v4.13.0 (8 Dec 2026, Ad Maker Build S14b · PR 3) — CSS stays v4.12.25. Built on v4.12.103. Needs ix-sales v1.3.52 and
     ix-task-list v1.0.0 (+ CSS v1.0.0) on the page. THE TASK LIST AND AD MAKER RUN ON THE JOB RECORD. Ruled (Jeff, 7 Dec;
     claude/Ad-Maker-S14-Audit-v1_0.md, claude/Ad-Maker-S14-Job-Record-Spec-v1_0.md, canvas "Ad Maker S14" 1a and 1b):
     · THE TASK LIST is ix-task-list, drawn from ix-sales GET /tasks: waiting rows (sold, requests) and open jobs, clients
       A to Z, one Actions menu per row, Select mode with the gold bar. Gone (Audit C1–C7, E6, E7, D1): nsRows,
       adsNeedsList, jobBusyFor, the board's newItems gap and slotItems rows (adsNewItems, adsWipItems), NEED_WORDS,
       NS_WORDS and "Close this request" on the old rows. The Ads board now draws only the Advertisers tab.
     · EVERY WAY INTO A JOB CALLS POST /jobs/start with its reason, links and source, when the job needs its number:
       + New ad and the client page's Make (reason hand), Start this ad on a waiting row (sold or request, with the
       OBLIGATIONS or the request as links; a sidebar starts from the client's open banner job's brief), a rebuild
       (kind rebuild, the ad it replaces). Its answer is the one duplicate check: an open job for the client and shape is
       handed back, and Ad Maker says so ("BA-046 is already open for … : this continues it"). An ad opened under its own
       number (Finish this ad, a saved ad, a fix) finds its job by number (POST /jobs/find), or starts one under that number.
     · AD MAKER KEEPS THE JOB RECORD CURRENT (PATCH /jobs/<id>, version-checked; a clash reads the job again and retries
       once): the Canva design and "In Canva" when a design is made or opened; on Save the proofs (letter, ad, sent or on
       hold, Canva page), the kind (proof set, finished, rebuild), what it replaces, the source, and the status (saved,
       out, approved). Sending, take-back and the publisher's decisions move the status in ix-sales v1.3.52 itself.
     · Finish this ad on a job row opens the work the job holds: an open tab, else its saved proofs on Check, else its
       latest Canva design, else a new tab under its number. A job out for approval is locked (status out: take back the
       email first), as before.
     · FIRST RUN PER BROWSER: the jobs this browser holds (with a number) and the In Canva list go once to POST
       /jobs/backfill { only: "browser" }. The browser keeps its copy: the pictures in progress live there.
     · CANVA (found 8 Dec on Kitchen Wise BA-046): Ad Maker read only the first four ad pages of a design, so proofs added
       at the end never came back. It now reads every page (up to 12); at most four can be marked Send (the sheet holds
       four). When the number of pages changes, Send and Hold start again (first four Send) instead of carrying over by
       page position. Check keeps watching Canva too: a later Return to inbxify brings the new pages onto Check by itself.
     HARDCODING (provisional): HC-P-AMS14b-3 JR_WORDS and the first-run key; HC-P-AMS14b-4 CANVA_PAGE_MAX (12).
   v4.12.103 (5 Dec 2026, Ad Maker Build S13) — CSS stays v4.12.25. v4.12.102 with its version line fixed: v4.12.102 still
     said 4.12.101 on screen (Jeff, 5 Dec). Nothing else changed.
   v4.12.102 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v4.12.25. Built on v4.12.101. THE BACK-FROM-CANVA
     MOMENT PLAYS ONLY IF YOU ARE THERE WHEN THE AD COMES BACK (Jeff, 5 Dec, ruling; replaces v4.12.68, .72 and .73,
     which held the moment until you returned). "If I'm there, if I get it, awesome. If not, no big deal." The moment
     plays only when Ad Maker found the returned ad while its tab was in view and in front, by its own regular check or
     Fetch from Canva, and you stayed on the tab until Check opened. Found by the check that runs when you come back to
     the tab, found while the tab was hidden, or the tab left or came back while the ad was being fetched: no moment,
     no toast, Check is simply there. Each case logs one line starting "[ix-admaker] moment".
     · Set up on a rebuild says what goes to Canva: a words page, then the saved ad's picture as page 2 (it said "a
       blank banner page").
   v4.12.101 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v4.12.25. Built on v4.12.100. ONE JOB, ONE DESIGN,
     EVERY WAY IN (Jeff, 5 Dec: three BA-013 rows after three rebuilds; "everywhere… any place where we don't want
     duplicative work"). Ad Maker makes a new Canva design in two places, and both now look first:
     · Make a design (Make it in Canva, Start over, Rebuild in Canva): when the job's number already has a design on
       the Task list (In Canva), or the job itself has one, it asks the Start over question first (Keep working on
       that design · Start over and delete the old design · Start over and keep the old design in Canva · Cancel).
       Keep working opens the newest of them on this job, no new design. Starting over takes every older design of
       that number off the Task list.
     · Copy an approved design (Edit in Ad Maker on an approved ad): when a copy of that ad is already on the Task
       list, the copy is opened again instead of making another.
   v4.12.100 (5 Dec 2026, Ad Maker Build S13) — CSS stays v4.12.25. v4.12.99 (never live) plus: NO TWO CANVA TABS THAT LOOK
     THE SAME (Jeff: after Start over he had two Canva tabs with the same title, the old design and the new). Start over
     now: names the new design "<no> · <customer> · <shape> · design 2" (3, 4…), so the tabs differ; with "keep the old
     design", closes the old design's Canva tab when Ad Maker opened it in this visit, or else the Canva step says
     which tab to close; with "delete the old design", the Canva step says to go to the old tab (the one without
     "design 2"), choose File › Move to trash, and close it, and still offers Open the old design.
   v4.12.99 (5 Dec 2026, Ad Maker Build S13) — CSS stays v4.12.25. v4.12.98 (never live) plus: THE START OVER QUESTION,
     REDRAWN (Jeff: "fix the juvenile design and alignment"). Its own card, not the shared modal parts: the question as
     a serif title with the job's number, customer and shape under it; three answers of one size, left aligned, each a
     bold name over one line of what it does; Cancel a real button at the bottom right, not a large blue link. Nothing
     spills or centres.
   v4.12.98 (5 Dec 2026, Ad Maker Build S13) — CSS stays v4.12.25. v4.12.97 (never live) plus: the Start over question's
     three answers no longer spill out of their buttons (Jeff's screenshot: the words ran past both edges). Each answer is
     a full-width box, left aligned, its name in bold on the first line and what it does on the second, wrapping as
     needed; the page's button rules (no wrap, fixed height, centred) no longer reach it.
   v4.12.97 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v4.12.25. Built on v4.12.96. REBUILD GOES STRAIGHT TO
     CANVA. Jeff (T3, by voice): "why do we make everybody click things that have already been clicked?" Rebuild in
     Canva knows the customer, the shape, the picture and the number, so it no longer stops on Start, Read and Set up:
     the click makes the Canva design at once (page 2 holds the saved ad's picture, read from its own link) and opens
     it, as Make it in Canva does. Back on the Canva step, Save replaces the same ad under the same number.
   v4.12.96 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v4.12.25. v4.12.95 (never live) plus: A REBUILD STARTS
     WITH THE AD ON THE PAGE. Jeff (T3, by voice and screenshot): Rebuild in Canva on BA-013 came back as a blank white
     banner. Since S11b a saved ad is a look to follow: it went to Canva small, on page 1 (the words page), and page 2,
     the ad, started empty. Now, on a rebuild (Save replaces the saved ad), page 2 starts with the saved ad's own
     picture filling the page, so the designer edits it rather than starting from nothing. Every other job is unchanged.
   v4.12.95 (5 Dec 2026, Ad Maker Build S13 · Test T3) — CSS stays v4.12.25. Built on v4.12.94. BACK FROM CANVA AT ONCE.
     Jeff (T3, by voice): after Return to inbxify the ad did not come back on its own; he had to press Fetch from Canva,
     and the "BA-013 is back" moment showed late, once he clicked around and came back. Cause: Ad Maker only checked
     Canva on a timer, and the browser slows timers in a tab that is not in view, so the check could come a minute or
     more after the tab was back. Now the check also runs the instant the tab comes back into view or its window gets
     focus, while a job is waiting on the Canva step; the timer stays as the fallback.
   v4.12.94 (5 Dec 2026, Ad Maker Build S13) — CSS stays v4.12.25. Built on v4.12.93. Pairs with ix-ads-board v1.0.31.
     Jeff's rulings (5 Dec, canvas "Ad Maker S13 · Out for approval lock and Start over", "go").
     · AN AD OUT FOR APPROVAL CANNOT BE EDITED. While an approval email is out (the board's version has sent, state
       needs, answered or adv), Ad Maker does not open it: every way in (Finish this ad, Asset Library or Workbench
       Edit) stops with "<name> is out for approval. To change it, take back the email on its card, then use Finish
       this ad on the Task list." The card (ix-ads-board v1.0.31) offers Send a reminder and Take back this email.
     · START OVER ASKS. Make it in Canva on a job that already has a design asks "<no> already has a design in Canva.
       Which do you want?": Keep working on that design (opens it, nothing new is made) · Start over and delete the
       old design · Start over and keep the old design in Canva · Cancel. Both start-over choices make the new design
       and take the old one off the Task list (ix-canva /draft/remove); delete then shows a line on the Canva step with
       Open the old design, to bin it in Canva (File › Move to trash: Canva lets no one else delete it, and the
       browser allows one new tab per click). One job keeps one design on the list.
     HARDCODING: HC-P-AMS10-5 gains OVER_WORDS and OUT_WORDS (UI copy).
   v4.12.93 (5 Dec 2026, Ad Maker Build S13 · before Test T3) — CSS stays v4.12.25. Built on v4.12.92.
     · REBUILD REPLACES THE SAME AD, AGAIN. v4.12.77 (Jeff, 4 Dec) made Rebuild in Canva save into the same ADS row under
       its own number: the job sent to Canva carried the saved ad as cv.fromVersion, so Save took the fix path (Scenario G
       updateAd, picture and recipe replaced, approval back to Pending). S11b's v4.12.78 rewrote canvaGo from an older
       copy and the lines were lost, so a rebuild would have written a second row under the same number. Restored in
       canvaGo: the saved ad's number is used (no new number) and Save replaces that row.
     · A scenario that answers HTTP 200 "Accepted" (Make queued the call instead of running it, as Scenario G did on
       5 Dec) now says so: "Make queued it instead of running it now. Wait about a minute, then Save again."
     · The red-step bar's button reads "Back to Write" on a text ad (it said "Back to Final check", a step a text ad
       does not have).
   v4.12.92 (5 Dec 2026, Ad Maker Build S13 · Test T2) — CSS stays v4.12.25. Built on v4.12.91. Pairs with ix-ads-board
     v1.0.30 (CSS v1.0.27). A SAVED TEXT AD OPENS IN AD MAKER. Jeff (Test T2, Part B step 1): Finish this ad on a Saved,
     not sent text ad row (TXA-001) started the work but the page stayed on the Task list. The text path returned before
     the page moved to the Ad Maker tab (the banner path moved first). Now every Finish this ad moves to Ad Maker first.
     The ⓘ names ix-save-rail v1.0.3 (it said v1.0.2).

   v4.12.91 (5 Dec 2026, Ad Maker Build S12) — Built on S11b's v4.12.90; CSS as v4.12.90. A picture handed in by link keeps
     the name its caller gives, less a trailing Uploadcare id (startFinished({ picture: { url, name } }) or { picture: url, name }):
     Intake and Canvas show the MEDIA file's name on the Picture step, not "Picture from a link". When the caller names the customer
     and no shape, and the picture fits a shape, the job goes straight on to Picture (no stop on Start). finVerdict answers "not yet"
     when no shape is picked (it threw on an empty shape: a customer given without a shape broke the step strip). Nothing else changed.
   v4.12.90 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on v4.12.89. THE PEOPLE GROUP. Start's Parts to put in
   reads the publisher's PEOPLE rows (ix-asset-list v1.4.0, type=person) and shows this customer's people as tiles: headshot,
   name, job title. A ticked person sends the headshot to Canva as a piece and adds two lines to Set up's words table, the name
   and the job title, marked From: People. Field slugs come from the Worker's `fields` by name (Name, Job title, Customer), so
   none is typed here (HC-P-AMS11B-10). Needs ix-asset-list v1.4.0 with COLL_PEOPLE set.
   v4.12.89 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on v4.12.88. Set up's gold bar on a job that already has a design no longer runs off the left: it says only '{no} has a Canva design · Start over makes a new one' (the page counts are in the Goes to Canva card).
   v4.12.88 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on v4.12.87. The ONE WAY BACK IN part of v4.12.87's notes below, which missed the #315 merge: In Canva rows keep only Finish this ad; Check shows the reminder line.
   v4.12.87 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on v4.12.86. ONE WAY BACK IN (Jeff, 5 Dec): the Task list's In Canva rows lose their second button; Finish this ad lands on Check with a reminder line, and Open in Canva is on the gold bar. THE WORK STAYS AFTER CANVA (Jeff, 5 Dec: "the work we do should persist refresh and reload"; replaces the S6 rule that a job left the store when it reached Canva). A job that has gone to Canva and is not saved is still kept in this browser, under the key cv-<designId>, with everything: the look, Read, the parts ticked, the words table and its added lines. Opening its In Canva row on the Task list (Finish this ad, Open in Canva) brings the whole job back, so Back to Set up shows what was sent. The kept copy goes on Save or on Discard draft. Such jobs are not listed under In Ad Maker (they are already under In Canva) and do not reopen as tabs on their own. HC-P-AMS11B-9: the cv- key.
   v4.12.86 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on v4.12.85. ONE WORD PER ACTION (Jeff, 5 Dec): Set up's button makes a new design and says so (Make it in Canva; Start over in Canva when the job already has one, with a note); every button that reopens a design says Open in Canva (Canva step, Check, saved ad, Task list row).
   v4.12.85 (5 Dec 2026, Ad Maker Build S11b) — CSS stays v4.12.25. Built on S12's v4.12.84. Words page: the grey font labels are drawn as small pictures, so Canva's PDF import cannot join them to the words; rows sit further apart (rowGap) so Canva keeps each line its own text box.
   v4.12.84 (4 Dec 2026, Ad Maker Build S12 · build C) — CSS stays v4.12.25. Built on S11b's v4.12.83. THE OTHER WAYS IN.
     Ruled S11 step 3 (4 Dec): every way into the asset form for an ad goes through Ad Maker; house ads stay on the form.
     · TaAdMaker.newAd(): opens the Ads tab, Ad Maker, and a new job on Start (Asset Library → Ads → + New; Studio's
       create menu → Ad).
     · TaAdMaker.startFinished({ custId, shape, picture, name }) now opens the Ads tab first (it assumed it was open),
       waits for the customer list, and when no shape is given picks the one the picture fits (Canvas; Intake bundles).
     · TaAdMaker.openAd(adId): a saved ad opens on Check under its own number, as Finish this ad does (Asset Workbench
       → Edit; Asset Library → Edit on an ad). A house ad (house-kind set, or Ad Type "House Ad") opens the asset form
       as before; an ad with no customer says so.
     Hardcoding (provisional): HC-P-AMS12-5 WAYIN_WORDS.
   v4.12.83 (4 Dec 2026, Ad Maker Build S11b · Test 2) — CSS v4.12.25. Built on S12's v4.12.82. SET UP, TIDIED.
     Jeff's screenshot of Set up:
     · the word boxes were tall with a drag handle (the page's own textarea rule won); CSS v4.12.25 makes each box one
       line high, growing only when the words wrap, with no handle;
     · a piece read "IMG___Got Rubbish …": Set up now uses the same tidy name as Start (pieceName0(), shared);
     · the gold bar's line was cut off at the left: it is shorter ("Page 1 · 5 lines, 1 piece · page 2 · the ad, 700 × 235").
   v4.12.82 (4 Dec 2026, Ad Maker Build S12 · B3) — CSS stays v4.12.24. THE JOB-NUMBER SAFETY NET (ruled S11, 4 Dec).
     An ad Ad Maker opens that has no job number (made in the Webflow editor or by Make) quietly gets the publisher's next
     number for its shape, and its name is rewritten with its own first-save date ("BA-012 · Nov 18, 2026 · Got Rubbish").
     · Where: Finish this ad (one ad or a proof set: the set shares one number), a saved text ad, Edit in Canva on a saved
       ad (a fix into the same row), a sent-back fix, and Rebuild in Canva. Each asks ix-sales v1.3.36
       POST /ads/job-number/assign { publisher, shape, adIds } once; the tab, Check's "Saved as" line and the page's copy
       of the row take the new name at once, and the Task list is read again.
     · Before v4.12.82 such a job was handed a fresh number on its tab while the ad kept its old name (two names for one
       ad). A job that opened an existing ad now never asks /ads/job-number; only new ads do.
     · Needs ix-sales v1.3.36. If ix-sales cannot give the number, one red notice says why, and the job carries on unnumbered.
     Hardcoding (provisional): HC-P-AMS12-4 JOB_SAFE_WORDS. Built on S11b’s v4.12.81.
   v4.12.81 (4 Dec 2026, Ad Maker Build S11b · Test 2) — CSS stays v4.12.24. Built on S12's v4.12.80. SET UP OPENS AGAIN.
     Jeff: "Next: set up for Canva is a dead button"; the console showed "afterRender" over 100,000 times. Set up started
     the match-sheet read and queued a redraw as an after-drawing job (later(render)). The after-drawing list was run
     before it was emptied, so the redraw ran the same list again, which held the redraw: a loop, and Set up never drew.
     Now the list is taken and emptied before its jobs run (a job that draws again starts a fresh list), and the
     match-sheet read asks for its redraw with a timer, never through the list. The look is still read once.
   v4.12.80 (4 Dec 2026, Ad Maker Build S12 · B1) — CSS stays v4.12.24. THE FINISHED-AD PATH: START · PICTURE · CHECK · SAVE.
     Ruled in S11 (canvas "Finish moment · confetti and check", artboard AdFormIn §3) and S11b (Start step 3 "How it's made").
     · Start step 3's "Use a finished ad" is on (FINISHED_READY true). Picking it hides "A look to follow" and "Parts to put in";
       the bar's button is "Next: add the picture".
     · Picture (new screen): drop the finished picture, click to choose a file, or paste a link to a picture already hosted.
       The size is checked against the shape on this step: the picture must have the shape's proportions (within 2%) and be
       at least the shape's own size; anything else is refused here with its size and the shape's, never at Save.
       The right-hand column is "Where a click goes", with the customer's website picked to start (empty = the website).
       A shape changed on Start checks the same picture again.
     · Check: the picture at size and on a phone, Final check (second look), What happens with three choices: Send for
       approval · Approve and make current · Approve for future use (no Keep as draft: nothing is in Canva). It says
       "finished picture", never Canva. The click shows as one line with Change (back to Picture).
     · Closing the tab keeps the job on the Task list under In Ad Maker, picture and all (a finished job is "past" only
       once it is saved).
     · Save: Uploadcare (a file is uploaded; a link is fetched by Uploadcare from_url) → MEDIA (Scenario B Route 4) →
       ADS row (Scenario 104) under the job number, no recipe (a picture-only ad: Finish this ad later offers Rebuild in
       Canva), then the usual ix-sales steps (send-approval or decide), the publisher's open requests closed.
     · TaAdMaker.startFinished({ custId, shape, picture, name }): opens Ad Maker on this path with the picture filled in
       (picture = a File/Blob or a link). For Canvas and Intake (build C). Without a customer or shape it opens on Start.
     · Repo tidy in the same PR: ta-admaker-v4.12.77.js, v4.12.78.js and ta-admaker-v4.12.23.css deleted (v4.12.79 / CSS v4.12.24 live).
     Hardcoding (provisional): HC-P-AMS12-1 FIN (2% proportion tolerance; smallest = the shape's size), HC-P-AMS12-2 FIN_WORDS,
     HC-P-AMS12-3 UC_FROM_URL (Uploadcare's from_url endpoints, 1 s poll, 60 s limit).
   v4.12.79 (4 Dec 2026, Ad Maker Build S11b · Test 1 step 5) — CSS stays v4.12.24. PICTURES ARE PIECES, NOT SAVED ADS.
     Jeff (screenshot): under Parts → Pictures, besides the picture he added, three tiles were saved ads
     ("IMG___Got-Rubbish-banner-2026-12-03.png"). Save records every finished ad as a MEDIA row too, and the Pictures
     row listed every MEDIA row pointing at the customer. Now a MEDIA row is left out when its picture is one of the
     customer's saved ads (same Uploadcare file), or its name is a saved-ad file name (<customer>-<shape>-<date>.png).
     · A picture's name drops the "IMG___" prefix and the customer's name; the line under it says "Cut from an ad"
       only for a cut ("… - cut N"), otherwise "Added picture".
     · When the customer's pieces cannot be read (ix-asset-list answered an error), the Pictures row says so,
       and + Add a picture says it was saved but cannot be shown, instead of a plain success.
   v4.12.78 (4 Dec 2026, Ad Maker Build S11b · build A) — CSS v4.12.24. A LOOK TO FOLLOW, PARTS TO PUT IN, AND A WORDS PAGE
     IN CANVA. Jeff's rulings (4 Dec, canvas artboards "S11b step 1" and "S11b step 1b", and three hand tests in Canva).
     Pairs with ix-canva v0.3.12.
     · Start asks, after Who and Which shape: 3 How it's made (Design it in Canva · Give me ideas · Use a finished ad,
       which waits for S11's finished-ad build and is shown greyed), 4 A look to follow (one ad, or No look: Print issue,
       Saved ads, Upload or paste, No look; a second pick replaces the first), 5 Parts to put in (Logo, People,
       Pictures, Words, ticked, kept on the customer). Saved pieces left the look chips: they are parts now.
       People waits for the PEOPLE collection reader (S11b step 2). A text ad's Start is unchanged in this build.
     · + Add a picture under Pictures uploads a file as one of the customer's pieces (Uploadcare, then a MEDIA row
       through Scenario B, as Mark the photo does). Mark the photo saves each cut at once; the Save pieces button only
       comes back for a cut that failed.
     · Set up: the words table is a tick, the slot, the words (editable, in full, wrapping only when they must) and
       where each line came from (The look, Customer record, Look and record, Added by you). Font, size and colour
       left the table. The record's Email is a new row. + Add a line adds a line for this job only. Only ticked lines
       go to Canva. The match sheet is read when Set up opens (it was read after the design was made).
     · Edit in Canva builds a two-page PDF in the browser (pdf-lib from jsDelivr) and ix-canva imports it: page 1 the
       words page (the look small at the top; each ticked line twice, cut from the look on the left and as a live text
       box on the right, with its font, weight and size under it; then the ticked pieces), page 2 the blank ad at the
       shape's size. Fonts come from Google Fonts (Fontsource on jsDelivr); a line whose font cannot be fetched is set
       in Helvetica and its label says so. If the page cannot be built or Canva will not take it, the blank design is
       made as before and a notice says why.
     · Fetch from Canva leaves the words page out: Check shows the ad pages only, with a line saying page 1 is the
       words page and is not sent.
   v4.12.77 (4 Dec 2026, Ad Maker Build S11) — CSS stays v4.12.23. REBUILD REPLACES THE SAME AD. Jeff (4 Dec, yes): a saved
     ad with no Canva design, rebuilt in Canva, is saved into the same ADS row (picture and recipe replaced, approval back
     to Pending, the same path as a fix), under its own job number; no second row to delete.
   v4.12.76 (4 Dec 2026, Ad Maker Build S11 · Test 1) — CSS stays v4.12.23. Jeff (Test 1 step 3): the saved ad's picture
     did not load, Check said "Back from Canva", and there was no way to edit it. Now:
     · The picture is the one the Advertisers cards show (the board's v.picture from ix-sales), with the page's copy of
       the ADS row only as a fallback. It loads as a plain picture (no cross-origin request).
     · Check on a saved ad is headed "Saved, not sent" and has no "Where a click goes" card: the saved ad keeps its link.
     · Editing a saved ad: Edit in Canva opens its Canva design (the same row is replaced on Save). An ad with no Canva
       design on record (made before Ad Maker used Canva, or outside it) gets Rebuild in Canva instead: a job that starts
       from this picture, the same as the card's Edit in Ad Maker; the line under the picture says so.
   v4.12.75 (4 Dec 2026, S11 build A) — CSS v4.12.23. v4.12.74 before it was merged, with the CSS file's hand-typed values
     replaced by tokens (scan-css); v4.12.74 and CSS v4.12.22 were never live.
   ════════════════════════════════════════════════════════════════
   INBXIFY TA Studio — AD MAKER (sub-tab)
   v4.12.74 (4 Dec 2026, Ad Maker Build S11 · build A) — CSS v4.12.22 (never live). AD MAKER IS THE ONE WAY OUT. Jeff (4 Dec, canvas
     artboards "S11 step 1", "S11 step 2", "S11 step 4", all yes). Pairs with ix-ads-board v1.0.27 (CSS v1.0.25).
     · Step 1 · a saved ad that is not sent opens on Check, as saved. The board's Finish this ad (Saved, not sent rows)
       and a pending card's Send for approval / Send again hand { kind: 'finish', set } here. The ad opens in its own
       tab under its own job number (read from its name; none is given out), with no trip to Canva and no moment.
       What happens offers Send for approval, Approve and make current, Approve for future use (no Keep as draft).
       Save sends or approves the saved row(s) through ix-sales; nothing is written again. A proof set opens all its
       waiting proofs together, each marked Send; Send emails them in one email. Edit in Canva on Check opens the
       saved design as a fix (the same path as Edit in Ad Maker). Back on Check goes back to the Task list; the tab
       stays open. A saved text ad opens on Write with its words: unchanged words are sent as saved; changed words
       update the same row first (Scenario G updateAd).
     · Step 2 · every Task list row Ad Maker draws passes its customer id, so the name opens Advertisers with that
       client open (opts.onOpenClient).
     · Step 4 · with no job open, the tab shows "No job open" with Go to the Task list and + New ad.
     HARDCODING: HC-P-AMS10-5 gains EMPTY_WORDS and SAVED_WORDS (UI copy).
   v4.12.73 (4 Dec 2026, Ad Maker Build S10 · Test 1e) — CSS stays v4.12.21. THE MOMENT WAITS ON SCREEN FOR YOU. Jeff (4 Dec,
     Test 1e step 4): back on the inbxify tab after Return to inbxify, still no moment. v4.12.72 held the moment back until
     the page saw you arrive, and the browser's signals proved unreliable a second time. Now the moment goes on screen the
     instant the ad is back, wherever you are, and it stays there. Its 2.6-second countdown starts only once you are on
     the page (tab in view with its window in front, or your mouse or keyboard on the page); a click closes it at once.
     So if the arrival signal is missed, the moment is still on screen when you look, and goes at your first click or
     mouse move plus 2.6 seconds. Its fade (CSS v4.12.21) is held the same way. Each step logs one line to the console, starting "[ix-admaker] moment".
   v4.12.72 (4 Dec 2026, Ad Maker Build S10 · Test 1d) — CSS stays v4.12.21. THE MOMENT PLAYS WHEN YOU ARE THERE. Jeff (4 Dec):
     back on the inbxify tab after Return to inbxify, Check showed with no moment; he left to write to Claude, came back,
     and the moment played then, late. v4.12.68 waited only for the browser's "tab in view" signal, which did not fire as
     expected. The moment now plays the first time you are plainly on the page: the tab in view and the window in front,
     or your mouse or keyboard on the page. Once it has played, or a new one replaces it, it never plays again; one
     waiting more than 10 minutes is dropped.
   v4.12.71 (4 Dec 2026, Ad Maker Build S10) — CSS stays v4.12.21. THE MOMENT IS FOR A TRIP TO CANVA. Ruled (Jeff, 4 Dec): the
     "BA-007 is back from Canva" moment plays only when the ad comes back after a trip to Canva (Canva's Return to inbxify
     button, or Fetch from Canva after Edit in Canva). Finish this ad on the Task list brings the picture back without
     leaving inbxify, so it goes straight to Check with no moment and no "back from Canva" toast.
   v4.12.70 (4 Dec 2026, Ad Maker Build S10 · Test 1b) — CSS stays v4.12.21. ONE DESIGN, ONE NUMBER. Jeff (4 Dec): the BA-006
     In Canva row came back BA-006, then after a reload BA-007. Opening a Canva design again (canvaEditAgain) now looks
     for the number in three places before asking ix-sales for a new one: what the caller passed, the design's In Canva
     record on the Task list, and its title. And ix-canva v0.3.11 answers the number the design already carries; the job
     takes that answer, so the tab, Check and the saved name always match Canva's Return page.
   v4.12.69 (4 Dec 2026, Ad Maker Build S10 · Test 1) — CSS stays v4.12.21. A CANVA DRAFT KEEPS ITS NUMBER. Jeff (4 Dec):
     Finish this ad on the BA-005 In Canva row, then Edit in Canva again, and the job came back as BA-006. Opening a
     draft from the Task list (adsDraftOpen) passed only the design and shape to canvaEditAgain, not the draft's job
     number or title, so a new number was asked for. Both are passed now; the job keeps the draft's number.
   v4.12.68 (4 Dec 2026, Ad Maker Build S10 · Test 1) — CSS stays v4.12.21. THE BACK-FROM-CANVA MOMENT WAITS FOR YOU.
     Jeff (4 Dec): BA-005 reached Check, but "BA-005 is back from Canva" was never seen. The inbxify tab picks the
     design up by itself while the Canva tab is in front, so the moment played on a hidden tab. Now, when the page is
     hidden, the moment waits and plays (about 2.6 s) the first time the tab comes back into view.
   v4.12.67 (4 Dec 2026, Ad Maker Build S10) — CSS stays v4.12.21; needs ix-ads-board v1.0.26 (CSS v1.0.24). TASK LIST
     OPTION E2. Rulings (Jeff, 4 Dec): "In progress has to implicitly mean that there's intent to finish it" — a job is
     In progress once a shape is picked and it has been taken past Start (that is also when it gets its number); a job
     opened but still on Start, or with no shape, is Not started (its shape chip, or an empty chip; "Opened <day>" in
     gold where the number goes; Open; trash). Rows line up in five fixed columns; no picture; Discard draft is a trash
     icon (it still asks first); on In Canva rows Finish this ad is the main button and Edit in Canva the second. A job
     saved before v4.12.66 takes its number from the open job, else from its saved data.
   v4.12.66 (4 Dec 2026, Ad Maker Build S10) — CSS stays v4.12.21; needs ix-ads-board v1.0.25 (CSS v1.0.23). TASK LIST
     OPTION E. Jeff (4 Dec): client first on every row; where the ad is, a small pill; no groups by where; each stage one
     list A to Z by client, a client's jobs newest first. The In Canva and In Ad Maker panels and the Not started table
     are gone: every one of their lines is now a row the board sorts in with its own (opts.slotItems), built with
     IxAdsBoard.taskRow, so all rows read alike: client, shape code, job number (a Canva draft's from ix-canva, an Ad
     Maker job's from the job; "No number" before job numbers or before a shape), one line, the pill, the picture, the
     buttons. On In Canva rows "Finish this ad" is the main button and "Edit in Canva" the second. A Not started row keeps
     its sold/due words at the front of its line, its Make button in the shape colour and its chevron with the details.
     The autosaved job record keeps jobNo for its row.
   v4.12.65 (4 Dec 2026, Ad Maker Build S10) — CSS stays v4.12.21. A SAVED AD READ ON READ NO LONGER COMES BACK AS AN
     UPLOAD. Jeff (4 Dec, BA-005, Back to Start): "BA-004 · Dec 3, 2026 · Got Rubbish · Proof B" three times under Picked,
     and Upload or paste counted 2. The cause: a saved ad with no recipe is read from its picture, which Read held as
     the job's dropped picture under the ad's name; back on Start, absorbDrop() took that picture in as a new upload,
     once per trip to Read. v4.12.64's check missed it (each copy had its own key). Now the picture is marked as the
     saved ad's own and is never taken in as an upload. Copies already in a job (an upload with no file and no PDF,
     named like a saved ad among its sources) are taken out when the job is drawn.
   v4.12.64 (4 Dec 2026, Ad Maker Build S10) — CSS stays v4.12.21. ONE TAB PER SOURCE. Jeff (4 Dec, BA-005 on Read): the
     same saved ad "BA-004 · Dec 3, 2026 · Got Rubbish · Proof B" showed as two source tabs. A job's sources are now
     kept unique by key every time the job is drawn, so a source added twice (from the board's Edit in Ad Maker and
     again on Start) shows once; the tab in front stays in front. Jobs saved with a doubled source are put right on open.
   v4.12.63 (3 Dec 2026, Ad Maker Build S10 · steps 1 and 4) — CSS v4.12.21. JOB NUMBERS, AND SAVED ADS NAMED BY THEM.
     Needs ix-sales v1.3.35 (with the IX_DB binding and schema v1.9.0) and ix-canva v0.3.9. Rulings (Jeff, 3 Dec, canvas
     "Finish moment · confetti and check", artboards Job number and Saved ad names):
     · A job gets a number like BA-006 from ix-sales (POST /ads/job-number) as soon as it leaves Start with a shape:
       one running count per publisher per shape code (BA, SB, SPL, TXA), never repeating. Text ads use the same count.
       A fix of a saved ad keeps that ad's number (read from its name); Edit in Canva on an approved ad works on a copy,
       which is a new job with a new number.
     · The tab leads with the number, the customer small after it. Toasts name the job by number.
     · A new Canva design is titled "BA-006 · Got Rubbish · banner"; the job number goes to ix-canva with the job, so
       Canva's Return page shows it large.
     · Back from Canva, a full-screen moment ("BA-006 is back from Canva", the customer, the shape and the pages) plays
       for about 2.6 s before Check, on top of Check. A click ends it. Reduce motion: no animation.
     · Saved ads are named "BA-006 · Dec 3, 2026 · Got Rubbish", and "· Proof A" … when a Save writes several ads of
       one shape. The date is the day of the first save: a row saved before keeps its name, and a fix never renames.
       The old "<Customer> · BA · Dec 2026 v2" counting is gone: a second set in a month is a new job, a new number.
     · On the first page load, Ad Maker asks ix-sales to number and rename the publisher's existing ADS rows (once per
       publisher, POST /ads/job-numbers/seed), then reloads the lists. The first job number does the same if needed.
   v4.12.62 (3 Dec 2026, Ad Maker Build S9) — CSS stays v4.12.20. A FINISH THAT FEELS LIKE ONE. Jeff (3 Dec): a saved ad
     gave no sense of being done, and the Saved bar made "Make the sidebar next" the main button.
     · The finish moment (ix-celebrate v1.0.0, ruled on the canvas "Finish moment · confetti and check") plays once when
       a Save that sends or approves finishes: sent for approval, approved and running, approved for future use, a
       proof set sent. Never on Keep as draft. The Saved screen is already underneath.
     · The Saved bar: "Done · back to Task list" is the main button (closes the job, opens the Task list). "Make the
       sidebar next" is an outline button, shown only when the title's shape-bundles pairs the saved shape with the
       next (SR-15; ix-sales v1.3.34 sends bundles; until then the platform default banner>sidebar) and the customer
       has no ad of that shape running. A sidebar save never offers the banner; a title set to none offers nothing.
   v4.12.61 (3 Dec 2026, Ad Maker Build S9 · Test 2) — CSS stays v4.12.20. WHY A COPY OPENED STAYS ON SCREEN. Jeff never
     saw v4.12.60's toast: it showed for seconds on the inbxify tab while Canva opened in front. The words now sit as a
     line on the Canva step (above the waiting card) and on Check, for as long as the job is open. No toast.
   v4.12.60 (3 Dec 2026, Ad Maker Build S9 · Test 2) — CSS stays v4.12.20. EDIT ON A PROOF WHOSE DESIGN HOLDS AN APPROVED
     PAGE STILL FIXES THAT PROOF. Jeff clicked Edit in Ad Maker on "… v2 · Proof B" (Not approved). Its sister page,
     Proof A, was approved, so ix-canva rightly opened a copy of the design; Ad Maker then dropped the link to Proof B
     and offered a new set ("… v3 · Proof A/B"). Now only an approved version starts a new ad: a version that is not
     approved keeps its fix (Save replaces its picture, its own page of the copy), and its ADS row points at the copy.
     The toast says why a copy opened.
   v4.12.59 (3 Dec 2026, Ad Maker Build S8 · Test 5b) — CSS stays v4.12.20. A new set of proofs gets a name no earlier set
     used: versionName() compares names with " · Proof A–D" taken off, so a second set in the same month is "… v2 · Proof A"
     and not a second "… · Proof B" (Jeff saw an older Proof B join a new set in the resend pop-up).
   v4.12.58 (3 Dec 2026, Ad Maker Build S8 · Step 2) — CSS stays v4.12.20. Needs ix-sales v1.3.30.
     After every Save that writes ADS rows (the builder, a fix, Canva, text ads), Ad Maker asks ix-sales POST /ads/link-media
     { adIds } so each picture row in MEDIA points at its ad (MEDIA "ad") and the ad’s Media Items holds the row. A
     failure is a toast; the Save itself stands. Keep as draft writes no rows and asks nothing.
   v4.12.57 (2 Dec 2026, Ad Maker Build S8 · Test 1): CSS v4.12.20 only. On Check a proof's main picture was drawn about 300 px
     wide, smaller than its phone view; it now fills its stage. No script change.
   v4.12.56 (2 Dec 2026, Ad Maker Build S8 · Step 1) — SEVERAL PROOFS OF ONE SHAPE. JS + CSS v4.12.19.
     Rulings (Jeff, 2 Dec, canvas "Ad Maker S8 · Several proofs per shape"; "go"):
     · One proof is one page of one Canva design. To offer a second banner, duplicate the page in Canva and change it.
       Check now brings back every page (ix-canva v0.3.7 GET /job/<id>/png?page=N), up to four (PROOF_MAX).
     · With two or more pages, Check shows each as a proof card with Send or Hold. Proofs marked Send are lettered A, B …
       in order (the same letters the email and the ADS names use). Hold keeps a page in Canva only.
     · Save writes each proof marked Send as its own Pending ADS row, "<name> · Proof A" …, its recipe naming its page.
       Send for approval sends them in ONE email (ix-sales v1.3.28); the pop-up shows each proof in its slot
       (ix-approval-mail v1.0.5). Approve and make current: the proof marked "Runs now" is made current and the others
       marked Send are approved for future use. Approve for future use: every proof marked Send.
     · A fix (a sent-back proof, or a Not approved one opened again) uses one page: the proof's own page from its recipe,
       changeable on Check ("Use this page").
     · "Approve and hold" reads "Approve for future use" everywhere in Ad Maker.
     · The proofs PDF is gone (ruled 2 Dec: the email carries the proofs; a download is not useful).
     · FIX (found while building): mailBody was defined twice and the second, older one ignored the pop-up's words, so a
       subject or message edited in the approval email pop-up from Check was not sent (the standard words went out).
       The older definition is removed.
     HARDCODING: HC-P-AMS8-4 PROOF_LETTERS (A to D) and the proof words in SAVE_WORDS / PF_WORDS.
   v4.12.55 (2 Dec 2026, Ad Maker Build S7, after Test 31 passed): an open 01 row drew as a pale oval with a dashed green
     outline. The page's own Webflow styles have a rule for the class "open"; the row now uses ta-ads-nsr-open, a name
     nothing else uses, with CSS v4.12.18. Otherwise as v4.12.54 (never merged; same branch, PR #236).
   v4.12.54 (2 Dec 2026, Ad Maker Build S7 · Step 2, Jeff: "do all the step 2; all those things are approved") — ONE 01
     NOT STARTED LIST. JS + CSS v4.12.17; needs ix-ads-board v1.0.18 (opts.ownNew, newItems(), the Make colours).
     · 01 Not started is drawn here as one list, as the S6 board "Task list · 01 Not started as one list" (approved):
       columns Priority · Customer and what · Where it came from · Source to start from · one Make button · chevron. The
       board's items (publisher requests; sold shapes with nothing running) and Ad Maker's own (open obligations, Held-for
       slots, missing sidebars, slot notes) are one list, one row style, no pictures (ruled 2 Dec). One row per customer
       and shape: a request and an obligation for the same shape merge.
     · Order: sold work first ("Sold · due <date>", earliest due first; sold with no date after), then the rest by date
       added, newest first ("Added <date>"); a row known only by a PubPlan date reads "Needed by <date>".
     · A row whose customer and shape already has a job (an open tab, or an In Ad Maker draft) is not in 01: it is in
       progress. Discard the draft and the row comes back; save, and a request closes as before.
     · The chevron opens the row's details (who asked and when, the note, files, the slot) and, on a request, Close this
       request (asks first; ix-sales POST /ads/request/<id>/done; the Portal shows it done).
     · Make <shape> wears the shape colour (banner blue, sidebar coral, splash amber, text ad dark green).
     · An In Ad Maker row made for a request names it: "Banner · for Doug Drohan's request of Nov 30 · at Start · ...".
     · Discard draft inside Ad Maker, on the save rail beside Cancel, once a job is kept (asks first).
     · The Start note says "the current sidebar is picked first" only when there is one; with no saved ads it says so.
     HARDCODING: HC-P-AMS7-6 NS_WORDS (01 list words, column heads, Close this request words).
   v4.12.53 (2 Dec 2026, Ad Maker Build S7 · Jeff: five look-alike "Effective Construction Home Remodeling · Banner · at
     Start" rows under In Ad Maker; "build" on the four changes) — ONE JOB PER CUSTOMER AND SHAPE. JS only; CSS stays v4.12.16.
     · Make <shape> on the board (and Quill's link with a shape) opens the customer's unsaved job of that shape if there
       is one: its tab, or its In Ad Maker draft. It no longer starts a second job each click (the job id carried the
       click's time, so every click made a new one). Edit in Ad Maker on a version reuses that version's job the same
       way. + New still starts a new job, for a second ad of the same shape.
     · A job is kept in the browser only once it has been worked on: a click or typing inside it (S.touched), gone past
       Start, or a text ad with words. A job that came from the board with its customer and shape picked, and was
       never touched, is not kept; closing its tab just closes it. A kept job that turns out untouched is taken off.
     · On load, In Ad Maker drafts still at Start, never touched, with no source of their own (only saved ads picked)
       and no words are removed (the S6 drafts never recorded touched).
     · Each In Ad Maker row says what is in the job and when it was started: "Banner · at Fine-tune · from WLN
       December 2026 p. 12 · started Dec 2, 6:41 am · last worked 7:02 am"; a text ad shows the start of its Title.
     HARDCODING: HC-P-AMS6-6 AS_WORDS gains line/dLine with {what} and {start}.
   v4.12.52 (2 Dec 2026, Ad Maker Build S7, after Test 27): names CSS v4.12.16, where a finished step stays dark green
     with its check mark (Jeff: "when you're on write, both the 1 and the 2 are green"). JS otherwise as v4.12.51
     (never merged; same branch, PR #228).
   v4.12.51 (2 Dec 2026, Ad Maker Build S7 · Step 1) — TEXT ADS READ FROM PRINT; THE BOARD MAKES EVERY SHAPE. JS + CSS v4.12.15.
     Rulings (Jeff, 2 Dec, canvas "Ad Maker S7 · Text ads from print": "build"; splash: "yes"):
     · Make text ad on the Task list (ix-ads-board v1.0.17) opens a text ad job straight on Write (Start has nothing to
       ask for a text ad). Its tab is the blue request tab; the request's line (who asked, when, their note) sits at
       the top of Write. Edit in Ad Maker on a text ad card opens Write with that version's words in the fields.
     · FROM THE PRINT AD: a card at the top of Write. For a request made on the Allocator, the saved Allocator row whose
       task made this request (ix-print-ads v1.0.15 checks(): its box, pdfUrl, page) is cut from its page drawn 2000
       wide, shown, and read once: the AI writes Title, Blurb and Meta line from the ad's own words only (third person,
       60 / 300 characters; one second ask if an answer runs over). The words land in the fields with the gold edge;
       Cancel changes empties them. "Read the print ad again" replaces them. If the fields already hold words (an edit,
       or a job brought back by autosave), the ad is shown but not read until "Read the print ad" is clicked.
     · Every text ad job gets the card: from the board straight on Write, and from Start (+ New, a Not started queue
       row) when Next: write the text ad is clicked.
     · No print ad linked (a Portal request, a sold space, + New): the card lists the customer's print ads on file
       (ix-print-ads tilesFor); a pick is read at once. None on file: no card, Write as before.
     · A linked print ad that cannot be opened: the card says why, and still lists the customer's other print ads.
     · Draft it for me gains the print ad as a source chip (ticked once cut); the picture goes to the drafter.
     · Make splash on the board opens Ad Maker for a splash (adsAction already could); Quill's request link opens a
       splash or text ad request as a job too (it used to open the customer's row and say "Mark this request done").
     HARDCODING: HC-P-AMS7-3 PRINT_WORDS (the card's words); HC-P-AMS7-4 the read instructions (TXA_PRINT_ASK) and
       PRINT_CUT_W 1400 (the widest cut sent to the reader).
   v4.12.50 (1 Dec 2026, seen in Chrome): one click on Task list read the board twice. boardReread() reads it at most
     once in 3 seconds.
   v4.12.49 (1 Dec 2026, seen in Chrome): the "in print" cards cut their line short ("page 21 · full page · cut…").
     The line is now "p. 21 · cut on file" / "p. 30 · not cut yet" (the size shows in the picture).
   v4.12.48 (1 Dec 2026, seen in Chrome on WLN) — newest first by the issue's month, not its file name: "Wyckoff
     Living_Dec26" sorted after "…_Nov26", so November came first in "<customer> in print" and in All issues.
     issueTime() reads the issue name ("December 2026"); the file name breaks a tie.
   v4.12.47 (1 Dec 2026, Jeff: "I don't like seeing duplicate ... why that's 2 different rows"; then "merge") —
     · Print issue: "<customer> · Print ads on file" and "<customer> in print" are one row, "<customer> in print": one card
       per time the customer ran. A page with an ad kept on the Allocator shows the cut ad and is read from the cut
       ("cut on file"); a page not cut yet shows the page ("not cut yet"). An ad kept from several issues is one card,
       under its newest issue, saying how many it ran in. All issues is unchanged.
     · Ads → Task list reads the board again each time it is shown (the Ads rail tab, or its Task list tab), so a task
       made on the Allocator shows without Refresh (Jeff: "I had to refresh ... it did not refresh on tab load").

   v4.12.46 (30 Nov 2026) — claude-sonnet-4-5 was retired by Anthropic on 30 Nov 2026 (every call answers 404). The
     Fine-tune check (CHECK_MODEL, HC-P-SSB8-22) and Ask for ideas (ASK_MODEL, HC-P-SSB8-11) now use claude-sonnet-5-5.
     Ad Maker's Read is the ix-adreformat Worker: v1.2.1 makes the same change there.

   v4.12.45 (30 Nov 2026) — seen in Chrome: "Make an ad from this" opened a job with no customer ("Choose a customer")
     when Ad Maker had not been opened yet, because its customer list fills from the Ads board. makeFrom now waits for
     the board's list (up to 6 s) and, failing that, adds the customer by the name on the tile.

   v4.12.44 (30 Nov 2026, Ad Maker Build S6) — THE PRINT ADS INVENTORY AS A SOURCE.
     · Start → From what → Print issue opens with "<customer> · Print ads on file": the tiles kept from the Allocator
       (ix-print-ads v1.0.0, stored in ix-content), each a picture of the boxed ad and the issues it ran in. A click
       adds that page with its box already drawn; Read shows it to confirm. The ads found by name at intake (v4.12.43)
       and All issues follow.
     · IxAdsTab.makeFrom(customerId, tileId): the client page's "Make an ad from this" opens the Ads tab, Ad Maker, a
       job for that customer with the tile picked as the source.
     · Without ix-print-ads on the page the chip is as in v4.12.43.

   v4.12.43 (30 Nov 2026, Ad Maker Build S6) — A PRINT ISSUE IS A SOURCE (Jeff, 12 Nov: "no more screenshots"; picked 30 Nov).
     · Start → From what → Print issue now lists this title's print issues that were taken in with their PDF stored
       (the Print Issues tab's rows on this page: print-pdf-url, issue name, pages, cover). Newest file first.
     · This customer's own print ads come first: every print-ad row whose Customer (suggested-customer) matches the
       customer's name, as "<issue> · page N · <size>". A click opens that issue at that page.
     · Any issue's tile opens it at page 1. Either way it joins Picked like a dropped PDF; Read shows the page with the
       pager and you box the ad. Nothing is downloaded: the stored PDF is read where it is (ix-pdf-pager, by URL).
     · Click a picked tile again to take it out. The chip's count is this customer's print ads.
     · A PDF source now remembers its own page: with two PDFs picked, each opens on its own page (it had shared one).
     · The idea tab "From a print issue" says it is built, and where.

   v4.12.42 (30 Nov 2026, Ad Maker Build S6) — TEST 17 FIXES (Jeff, 30 Nov).
     · A job opened from Not started with a known shape (e.g. a missing sidebar) arrives with that shape picked, and
       Which shape shows only that tile.
     · A job leaves Not started while it has a draft or an open tab: a draft now records the queue job it came from (sel),
       and the queue skips it. (It showed in both 01 and 02, before and after a refresh.)
     · Cancel on Start, on a draft reopened with Finish this ad, closes the tab and keeps the draft; it stays in 02. Cancel
       on a new job still throws it away, so a queue job goes back to 01. (Cancel had deleted the reopened draft.)
   v4.12.41 (29 Nov 2026, Ad Maker Build S6) — v4.12.40's read never ran: a fresh job starts with needs marked "loading", and
     the guard returned on that. It now reads once with the board, whatever the job's state (seen in Chrome).
   v4.12.40 (29 Nov 2026, Ad Maker Build S6) — the Not started queue is read when the Task list first loads (v4.12.39 read it only
     once the Ad Maker tab had been opened, so Not started showed 0 until then; seen in Chrome).
   v4.12.39 (29 Nov 2026, Ad Maker Build S6) — ONE LIST (THE TASK LIST); THE TAB'S × ONLY CLOSES THE TAB; THE OPEN TAB STANDS OUT.
     Jeff (29 Nov, by voice): closing Bfree's tab lost the draft with no question; the Working on / Sent back / Ad needed
     queue inside Ad Maker is a second list that the Task list doesn't match ("everything should be in the task list");
     the tab you are on is hard to see. Ruled: keep the tabs, drop the left queue, give the open tab ceremony (light green).
     · The × on a tab closes the tab and keeps the draft: it is saved as it stands and stays under In Ad Maker on the Task
       list (Finish this ad reopens it). No question is asked, because nothing is lost. A draft now remembers whether its
       tab was open, so a reload reopens only the tabs that were open. Discard draft on the Task list, Cancel on Start, and
       starting again after a save still throw a draft away. (v4.12.23's "a closed tab is a discarded draft" is reversed;
       its question also missed a text ad's words, which is how Bfree was lost.)
     · The left queue (Working on · Sent back · Ad needed · Note only) is gone. Its Ad needed and Note only jobs now sit on
       the Task list under 01 Not started, in an "In Ad Maker's queue" panel (the board's slot for that stage), each with
       Make in Ad Maker. Sent back jobs were already on the Task list under 04 From the publisher, to do.
     · The open tab: light green fill, a green top edge, joined to the panel under it (CSS v4.12.14).
   v4.12.38 (28 Nov 2026, Ad Maker Build S6) — A TEXT AD'S TASK LIST ROW NAMES ITS OWN STEP. Seen in Chrome after Jeff's Keep as
     draft: the Bfree row said "Text · at Start" while the job was on Write. stepWordOf read only the banner/sidebar steps;
     a text ad now reads Start · Write · Save.
   v4.12.37 (28 Nov 2026, Ad Maker Build S6) — needs ix-save-rail v1.0.2: the save rail is gold (Jeff: draw attention to it).
     No change to Ad Maker itself. (v4.12.35–36 were not in PR #146 when it merged; they come in with this one.)
   v4.12.36 (28 Nov 2026, Ad Maker Build S6) — THE ROW PICTURE IS THE AD ONLY, AND A LITTLE BIGGER. Jeff: "Businesses in The Find
     paid to appear here" is not part of the ad, so the row's Find card leaves it out (the Write preview keeps it, as the
     section's own footer). The picture slot grows to 160 × 88 (ix-ad-thumb v1.0.3, CSS v4.12.13).
   v4.12.35 (28 Nov 2026, Ad Maker Build S6) — A TEXT AD'S ROW PICTURE IS THE AD ITSELF. Jeff: the grey-bar card "is not
     a true thumbnail of the actual ad". The row now draws the same Find card the Write screen shows (txaCardHTML, one
     function for both), with the draft's own words, and ix-ad-thumb v1.0.2 scales it down whole into the slot. A job
     with no words yet shows the card with the business and its placeholder words, exactly as the Write screen does.
   v4.12.34 (28 Nov 2026, Ad Maker Build S6) — the text ad's Back wears the rail's outlined look (v4.12.33 drew it as
     grey words with no edge, seen in Chrome: the Back passed beside Cancel skipped the rail styling).
   v4.12.33 (28 Nov 2026, Ad Maker Build S6) — BACK STAYS ON THE TEXT AD'S RAIL. v4.12.32 dropped Back from the text ad's
     rail whenever there was nothing to cancel (seen in Chrome). Back now always sits left of Cancel changes and Save.
     NEEDS ix-save-rail v1.0.1 and ix-ad-thumb v1.0.1 (both carry ix-own, so the T-A page's white wildcard leaves them alone).
   v4.12.32 (28 Nov 2026, Ad Maker Build S6) — THE ONE SAVE RAIL; EVERY ROW PICTURE IN ITS OWN SHAPE.
     · Save rail (Jeff 28 Nov: "rail A, ink", one rail on every form). Ad Maker's white bottom bar and its side
       "What happens" card are gone. Every step's bar is now ix-save-rail v1.0.0: a full-width ink bar fixed to the
       bottom of the window. What happens is a choice on the rail that opens upward (the right-hand card is gone);
       the text ad's checks are the rail's ring and what's-left list (✓ done, red ○ missing, grey ○ optional),
       each one jumping to its field; Cancel changes and Save sit together at the right, Save in gold. Save with
       nothing picked opens the What happens list instead of doing nothing.
     · Row pictures (Jeff 28 Nov, said with force): the In Ad Maker, Dormant and In Canva rows draw their picture
       through ix-ad-thumb v1.0.0 — one fixed slot, a frame in the shape's own proportions from
       TA_CONFIG.elementTypes.ads (banner wide, sidebar near-square, splash upright), a text ad as a small Find
       card from its words, and the shape code when there is no picture yet. Never a blank white box. Autosave
       keeps a text ad's words for this.
     · The text ad's "over" notes no longer carry a hand-typed colour (a class instead).
     NEEDS: ix-save-rail and ix-ad-thumb (see v4.12.33 for the versions).
   v4.12.31 (28 Nov 2026, Ad Maker Build S6) — THE TEXT AD SAVE CHECKS AD TYPE CAME BACK.
     · Jeff asked whether Scenario 104 maps Ad Type. It does (module 200 add-type from fields.addType), and all 74
       Wyckoff ADS rows carry one. But txaSave never checked the echo for add-type the way the banner and sidebar
       save does, so a lost Ad Type would have saved quietly. It now does, and names add-type if Webflow drops it.
   v4.12.30 (28 Nov 2026, Ad Maker Build S6) — AI BUTTONS ARE PURPLE; TEXT AD LIMITS STOP THE TYPING. CSS v4.12.11 (v4.12.10 with token values).
     Rulings (Jeff, 28 Nov): every button that asks AI is purple with the ✦ (hard rule, every surface), from the new
     shared ix-ai-assist-v1.0.0.css; every ruled character limit is enforced by not letting more be typed, with a
     counter that counts down what is left.
     · AI buttons take the ix-ai-btn look: Draft three options (filled), Ask for a concept (filled), Look at it as an
       ad designer (filled), Ask for a second look on Check and on Save (quiet: white with purple edge). btn() gains
       kind 'ai'.
     · Text ad Title (60) and Blurb (300) carry maxlength; the counter reads "N left" and counts down. A drafted
       option longer than the limit is shown with "N over"; Use this fills it, the counter shows the overage in red
       and Save stays off until it is cut.

   v4.12.29 (28 Nov 2026, Ad Maker Build S6) — THE TEXT AD TOOL. JS + CSS v4.12.10.
     Rulings (Jeff, 28 Nov, mockup "Text ad tool · Ad Maker"): title up to 60 characters, blurb up to 300; the meta line
     is a street and a detail ("Wyckoff Ave · Open until 10"); AI drafts from the website and recent social posts, plus
     manual writing; recent posts come in as pasted words or screenshots through + Add a source (no Meta connection).
     · Start: the Text ad tile is live. With Text ad picked, From what is not asked; Next goes to Write.
     · Steps for a text ad: Start · Write · Save. Write has Draft it for me (website through extract-client v1.4.5
       POST /page-text, the customer's latest text ad on ADS, pasted words, screenshots), three options to start
       from (Use this), the Title / Blurb / Meta line fields (counters, gold edge, cancel), a live Find card, checks
       (lengths, third person, meta line), Where a click goes and What happens.
     · Save: Scenario 104 v3.21 writes the ADS row (textAdTitle, textAdText, txaMeta, textAdApproval Pending,
       redirectLink); the echo is checked; then Send for approval (the email pop-up; ix-sales v1.3.25 shows the text ad
       as a Find card), Approve and make current, or Approve and hold, as for the other shapes. Keep as draft keeps the
       job in Ad Maker only (In Ad Maker on the Task list); nothing goes to the site.
     · Sold, held and requested text ads are no longer marked "Tool coming" (nor splashes, which Canva has made since
       v4.11.0).
     HARDCODING: HC-P-AMS6-7 TXA limits and words; HC-P-AMS6-8 TXA_SYSTEM and the drafting instructions.

   v4.12.28 (28 Nov 2026, Ad Maker Build S6) — THE SAVED SPLASH SHOWS ITS APPROVAL. JS only.
     Jeff, 28 Nov (Test 7): the save screen still tagged a saved splash "saved · no approval field yet". The splash row
     now shows Pending (or Approved) like a banner or sidebar; the old "no splash approval" note is gone.

   v4.12.27 (28 Nov 2026, Ad Maker Build S6) — A SPLASH GETS THE SAME FOUR CHOICES AS A BANNER OR SIDEBAR. JS only.
     ADS now has Splash Approval (splash-approval, Jeff confirmed 28 Nov). A splash made in Canva is saved like a
     banner or sidebar: Keep as draft, Send for approval (saves Pending, the approval email pop-up), Approve and make
     current, Approve and hold. Scenario 104 v3.20 writes splash-approval; the Save checks its echo. The plain "Save"
     choice and the "no approval field for splash" notes are gone. A fix to a splash that is not approved goes
     through Scenario G updateAd with splashAdLink, splashImageSrc, splashImageMediaId and splashApproval (the same
     keys as the other shapes); the echo check names any field G did not keep. Making current writes the
     customer's current-splash-ad through ix-sales /decide (Scenario G approveAd splashApproval, then 114
     currentSplashAd), which the IPP Revenue Splash card already reads. Needs Scenario 104 v3.20 and ix-sales
     v1.3.22 (the splash sits beside the words in the email, at the sidebar's width).

   v4.12.26 (28 Nov 2026, Ad Maker Build S6) — EVERY IN CANVA ROW SHOWS THE DESIGN AS IT IS IN CANVA. JS only.
     Jeff, 28 Nov (Test 5): AA ChemDry's row ("not brought back yet") was still white: a row only asked for our picture
     when the design had come back. Every row now asks ix-canva v0.3.6 GET /draft/png with Canva's last-edit time and
     the shape; the Worker answers the kept picture, or exports the design as it is now when none is kept or it has
     been changed since. Canva's thumbnail is only the fall-back if that fails. The "Canva has no picture of it yet"
     note shows only then.

   v4.12.25 (28 Nov 2026, Ad Maker Build S6) — THE IN CANVA LIST IS READ AGAIN EACH TIME THE TASK LIST OPENS. JS only.
     Found in Test 5: a design just sent to Canva did not show under In Canva when Jeff clicked TASK LIST; the list was
     read only when the Ads page loaded or on Refresh. Opening the TASK LIST tab now reads it again (ix-canva /drafts),
     keeping the rows already shown until the new list arrives.

   v4.12.24 (28 Nov 2026, Ad Maker Build S6) — ONE TAB PER CANVA DESIGN; A SAVE THAT FINISHES LATE CANNOT BRING A JOB BACK. JS only.
     Found in Test 4 (Bfree Boutique): two "Bfree Boutique · banner" tabs. Two causes, both fixed:
     · Finish this ad / Edit in Canva on an In Canva row always opened a new tab, even when the job that sent that design
       to Canva was still open. It now goes to the open tab holding that Canva design and carries on there.
     · Ruled 28 Nov: the In Canva row's "Remove from list" is now "Discard draft" (the shared word, ASF Rethink rule of
       28 Nov). Its question keeps both choices: "Discard and delete in Canva" (opens the design to trash) and "Only take it
       off this list" (the design stays in the customer's Canva folder).
     · Autosave: a save still writing when the job reached Canva could land after the job was taken off the store and put
       it back. A job taken off is now marked, and a late save for it is dropped. If the job goes back to before Canva,
       it is kept again under a new key.

   v4.12.23 (28 Nov 2026, Ad Maker Build S6, step 2) — OPEN JOBS ARE KEPT IN THIS BROWSER AND COME BACK ON A RELOAD. CSS v4.12.9.
     Rulings (Jeff, 28 Nov): the jobs show in a second panel inside 02 In progress under In Canva (no mockup); open jobs
     come back as tabs by themselves on the step they were on; a job untouched for 60 days goes to a Dormant panel and is
     deleted 180 days later; one computer only for now (a store on the server is a later build). Words follow the ASF
     Rethink rule of 28 Nov (an unfinished asset never goes into Webflow; Drafts, Finish, Discard draft).
     · What is kept (IndexedDB 'ix-admaker-autosave'): every open job that has not reached Canva, about a second after
       each change: customer, shape, sources (dropped files, the box drawn, read pictures), what Read found, word edits,
       Set up choices, the step. Never the page-wide lists, never a passing state (reading, saving). A PDF document
       object is not kept; its page picture is. Pictures are stored once and re-used by later saves.
     · A job leaves the store when it reaches Canva (it then shows under In Canva), when it is saved, when its tab is
       closed (the close question now says so), or on Discard draft.
     · Task list: In Ad Maker (blue) and Dormant (grey) panels under In Canva, same rows as In Canva: picture, customer,
       shape · at <step> · last worked on <date>, Finish this ad, Discard draft (asks first). The In progress count
       includes In Ad Maker, not Dormant. Finish this ad on a dormant job reopens it and makes it active again.
     · Only this page's publisher and title. A job stored with another format number shows "cannot be reopened".
     HARDCODING: HC-P-AMS6-5 (60 / 180 days, database name, format 1), HC-P-AMS6-6 (AS_WORDS).

   v4.12.22 (27 Nov 2026, Ad Maker Build S6) — WITH SEND FOR APPROVAL PICKED, CHECK'S BUTTON READS "NEXT: SEE THE EMAIL". JS only.
     Jeff, 27 Nov (Test 1 passed): with Send for approval picked, the bottom button still said Save although it saves
     nothing; it opens the email pop-up. It now reads "Next: see the email" (for any other choice it stays Save), and
     the bar beside it says nothing is saved or sent until Save and send (Send email for a version already saved).

   v4.12.21 (27 Nov 2026, Ad Maker Build S6) — "CHECK AND SAVE" IS NOW "FINISH THIS AD". JS only (CSS v4.12.8).
     Jeff, 27 Nov (by voice, during Test 1): "Check and save" did not say what it does; he would not have clicked it on
     his own. Ruled: "Finish this ad" on every In Canva row, whatever state the design is in. It opens Check, the last
     step: look it over, choose what happens, save. The draft-kept message names it the same way and calls the panel
     In Canva (it still said Drafts in Canva). Nothing else changed.

   v4.12.20 (27 Nov 2026, Ad Maker Build S6) — AN IN CANVA ROW SHOWS THE DESIGN AS IT LAST CAME BACK. JS only (CSS v4.12.8).
     Jeff, 27 Nov (Test 1): a banner made from scratch in Canva and brought back showed a blank picture on its In Canva
     row. The row showed Canva's design thumbnail, which Canva drew when the design was made (an empty page) and had
     not redrawn (checked on the live Ads tab: Bergen Performance Marine, 771 × 259, white). A row whose design has
     been brought back now shows that PNG, read from ix-canva v0.3.5 GET /draft/png (kept at each export). A design
     never brought back still shows Canva's thumbnail. A picture that cannot be read falls back to Canva's thumbnail
     and is not asked for again until the page reloads. ⓘ: needs ix-canva v0.3.5.

   v4.12.19 (27 Nov 2026, Ad Maker Build S6) — B2: THE APPROVAL EMAIL OPENS IN A POP-UP BEFORE ANYTHING IS SAVED.
     Rulings (Jeff, 27 Nov, on the B2 mockup): one pop-up for Check and the board card; it shows the email as Doug gets
     it (picture, "Review and decide" button, "works until" line, all fixed) with the subject and message editable in
     place; a test goes to Jeff word for word; Save with Send for approval picked opens the pop-up, and nothing is saved
     or sent until "Save and send" in it.
     · Check's right-hand column keeps What happens, but Send for approval no longer opens Send to, Subject and Message
       under it. Those are in the pop-up (ix-approval-mail-v1.0.0.js, which must load before this file).
     · Save with Send for approval opens the pop-up (after the "Where a click goes" check, as before). Its "Save and
       send" closes it and runs the same Save steps, with the chosen address and only the changed words. For a
       version already saved, the button reads "Send email". Cancel or ✕ leaves Check as it was.
     · The pop-up's picture is the PNG back from Canva (ix-sales leaves it empty for an ad that is not saved yet).
     · ⓘ: needs ix-sales v1.3.20 (the email's layout in the preview) and ix-approval-mail v1.0.0.
     HARDCODING: HC-P-AMS6-3 SAVE_WORDS.pop (the pop-up's sub line, button and bar words); SAVE_WORDS.mail and the
     Send to words are gone.

   v4.12.18 (27 Nov 2026, Ad Maker Build S5) — CSS v4.12.8 ("Remove from list" in the body font). JS change: CSS_FILE
     names v4.12.8 so the ⓘ lists the file that loads. Nothing else changed.

   v4.12.17 (27 Nov 2026, Ad Maker Build S5) — THE IN CANVA DRAFTS GET THEIR OWN PANEL. JS and CSS v4.12.7.
     (v4.12.16 / CSS v4.12.6 were a preview only; checked in the browser, the names sat 14px right of the task rows'.)
     Jeff, 27 Nov: the IN CANVA drafts at the top of In progress "get lost". Ruled the proposal: their own tinted panel
     with a purple rule; heading "In Canva · not saved to the site yet" with a count at row-title size; each row shaped
     like the task rows below (customer name on the same left line, one muted line under it: shape · worked on · brought
     back), the picture to the right of the text, a fixed purple "In Canva" pill, the buttons lined up with the task
     rows' buttons. HARDCODING: HC-P-AMS3-6 (DRAFT_WORDS) gains pill.

   v4.12.15 (27 Nov 2026, Ad Maker Build S5) — CSS v4.12.5 (a ticked Set up tile fills its circle). JS change:
     CSS_FILE names v4.12.5 so the ⓘ lists the file that loads. Nothing else changed.

   v4.12.14 (27 Nov 2026, Ad Maker Build S5) — SCRATCH SKIPS READ. JS only; CSS v4.12.4.
     Jeff, 27 Nov: "Read the ad" makes no sense for Scratch. With only Scratch picked there is nothing to read, so
     Start's button skips Read: "Next: set up for Canva" on the Canva path, "Show the concepts" for ideas. On the Canva
     path, Back from Set up returns to Start, not to an empty Read.

   v4.12.13 (27 Nov 2026, Ad Maker Build S5) — THE SCRATCH CHIP PICKS SCRATCH. JS only; CSS v4.12.4.
     Jeff, 27 Nov: clicking Scratch on Start (From what) lit the chip but picked nothing ("Picked · 0"); a second
     button, Add Scratch, did the picking. Scratch has nothing to choose from, so the chip now puts Scratch in Picked
     on the click. The Add Scratch button is gone. Scratch comes out with its × in Picked, like every other pick.

   v4.12.12 (27 Nov 2026, Ad Maker Build S5) — BACK FROM START RETURNS TO THE TAB YOU CAME FROM; THE TAB STRIP FOLLOWS.
     JS only; CSS v4.12.4.
     1 Jeff, Test 1b (27 Nov): Back from Start left TA Studio. It should go back to the Task list first, and only the
       next Back leaves the page. Ad Maker now remembers the Ads tab it was opened from (Task list or Advertisers, by a
       card's button, a Canva draft or the AD MAKER tab). While Ad Maker shows and there is such a tab, it keeps its one
       history entry; Back on Start shows that tab again. Opened from outside (Quill's link), Back on Start leaves.
     2 Seen in Test 1b's screenshots: with a job open from a Task list card, the strip still underlined TASK LIST.
       adsShowTab looked for .ix-btn--tab; the strip's buttons are .ix-tab-l1. It now marks AD MAKER.

   v4.12.11 (27 Nov 2026, Ad Maker Build S5) — BROWSER BACK STEPS BACK ONE STEP EVERY TIME. JS only; CSS v4.12.4.
     Test 1b (27 Nov): a Senior Care Authority job opened at step 4 (Canva). Back went to step 3; the next Back left
     TA Studio for Quill. Cause: Chrome lets a page add one history entry per click. v4.11.5 added a new entry inside
     the Back handler (no click), and Chrome then skips the entry under it, which was TA Studio's own.
     Now Ad Maker keeps ONE extra entry above TA Studio's while a job is past Start, added only after a click on the page.
     Back lands on TA Studio's entry; Ad Maker steps back one step and, if still past Start, moves forward onto its
     entry again (history.forward), which adds nothing. From Start, Back leaves the page.

   v4.12.10 (26 Nov 2026, Ad Maker Build S4) — WORDS: "ALL ADS" IS NOW "TASK LIST" EVERYWHERE ON SCREEN. JS only; CSS v4.12.4.
     Test 8 (26 Nov) showed "its card on All ads can send it for approval" after a save; the tab was renamed in v4.12.3.
     The four messages that still named it now say Task list.

   v4.12.9 (26 Nov 2026, Ad Maker Build S4) — AD MAKER STAYS CLICKABLE AFTER "+ NEW AD"; THE AD MAKER TILE STARTS AN AD.
     JS only; CSS v4.12.4.
     1 Jeff, 26 Nov: after "+ New ad" (the tile page) and back, nothing in Ad Maker answered a click, "+ New ad" in its
       job list included. The tile page replaced the whole Ads tab, the Ad Maker's own element went with it, and the
       empty one made on the way back had no click handlers (mount() bound them once, to the first element only).
       Now the Ad Maker's element is kept across the tile page (A.makerEl), and mount() binds its handlers to whatever
       element it finds that has none yet (bindMount).
     2 The "Ad Maker" tile on the "+ New ad" page opened the Ad Maker tab and stopped there, which looked like going
       back. It now opens the tab with a new ad started (Start: choose the customer).

   v4.12.8 (26 Nov 2026, Ad Maker Build S4) — A FAILED SAVE CAN BE FIXED OR CANCELLED; PICTURES READ FROM img-main FIRST.
     JS only; CSS v4.12.4.
     1 Jeff, 26 Nov: after a failed save there was no way back, only "Back to All ads". The bar now has "Back to Final
       check" (the screen before Save, nothing lost, so the link or anything else can be fixed and Save pressed again)
       and a small "Cancel this ad" link (closes the job, back to the Task list). The bar says "Stopped at the red step"
       and no longer claims nothing was written (Scenario 104 can create the row before a later module fails).
       "Back to All ads" reads "Back to Task list" (the tab was renamed in v4.12.3).
     2 Image Links S4d: ADS img-main is the one picture field. Every picture this page reads from an ADS row (versions,
       Saved ads, the other shape on a fix, the save's own check) takes img-main first, then the old shape field.
       The save's check accepts the picture in either field, compared by its Uploadcare file id (picOf, sameFile).

   v4.12.7 (26 Nov 2026, Ad Maker Build S4) — "CALL …" SAVES. JS only; CSS v4.12.4. Needs ix-perf v1.2.4.
     26 Nov: Save stopped at Scenario 104 module 201, "Invalid URL in parameter 'redirect-link'": Make takes only a
     web address there and Call sent tel:+1…. A phone click is now https://localtap.link/call/+1… (CALL_BASE), which
     ix-perf sends on to the phone (HC-P-AMS4-4). Every click link is tidied by clickSafe() as it is picked or typed:
     a phone or tel: becomes the localtap call link, a bare site gets https://, spaces go. A typed link that still is
     not a web address (mailto:, a sentence) is refused in the box before Save starts, so 104 never half-writes a row.

   v4.12.6 (26 Nov 2026, Ad Maker Build S4) — A SCENARIO THAT DOES NOT CONFIRM SAYS WHAT IT ANSWERED. JS only; CSS v4.12.4.
     26 Nov live test: "Scenario 104 did not confirm the ADS row." with no clue why. Every "did not confirm" now adds what
     came back: the HTTP status and Make's own words (e.g. "Accepted" when the scenario is off or queued, or its error).

   v4.12.5 (26 Nov 2026, Ad Maker Build S4) — NEW ADS ARE NAMED "<Customer> · <BA|SB|SPL|TXA> · <Mon YYYY>". JS only; CSS v4.12.4.
     Image Links S4 renamed every ADS row to that pattern (ix-issue-data v1.0.213 /ads-image-backfill?do=rename, HC-P-IL4-3)
     and asked Ad Maker to follow. versionName(c, n, shape): the customer, the shape's code, the month in short form
     ("Nov 2026"), then " v2", " v3" for a second and third of the same customer, shape and month. When one Save
     writes several rows, each row is counted within its own shape. Codes: banner BA, sidebar SB, splash SPL, text TXA
     (HC-P-AMS4-3, mirrors HC-P-IL4-3; change both together).

   v4.12.4 (25 Nov 2026, Ad Maker Build S4) — THE AD FORM TAB IS BACK. JS only; the CSS is TA Reskin S4b's ta-admaker-v4.12.4.css.
     v4.12.3 put its version comment in front of ['form', 'Ad form', true] on the ADS_TABS line, which made that entry a
     comment, so the Ad form tab did not draw (Test 6, 25 Nov). The entry is restored; CSS_FILE names v4.12.4.css.

   v4.12.3 (25 Nov 2026, Ad Maker Build S4) — THE ADS TAB OPENS ON A TASK LIST; ADVERTISERS IS ITS OWN TAB. JS and CSS v4.12.3.
     Ruling (Jeff, 25 Nov, by voice): "All ads" becomes "Task list" (four stages, no Resolved, no B · S · Sp · T); the
     client list moves to a new second tab, "Advertisers", with a line saying they are the clients that advertise.
     · Both tabs show the one board (one read of ix-sales /ads): the board's host element moves into the open tab's pane
       and ix-ads-board v1.0.13's setView picks 'tasks' or 'advs'. Refresh works on either.
     · The ⓘ text describes the Task list and Advertisers; the New ad page's back link reads "Task list".
     · NEEDS: ix-ads-board v1.0.13.

   v4.12.2 (25 Nov 2026, Ad Maker Build S4) — DRAFTS IN CANVA MOVE INTO THE BOARD'S "IN PROGRESS" STAGE. JS and CSS v4.12.2.
     Ruling (Jeff, 25 Nov, by voice): the All ads page reads in the order of the work (ix-ads-board v1.0.11's five stages).
     · The Drafts in Canva block no longer sits above the board: it is the board's In progress slot (O.slot), headed
       "In Canva · not saved to the site yet", above the saved-but-not-sent rows; its rows and buttons are unchanged.
       With no drafts it shows nothing and the stage counts only the board's rows (O.slotCount).
     · NEEDS: ix-ads-board v1.0.11, ix-sales v1.3.18 (the send-back note carries the advertiser's words).

   v4.12.1 (25 Nov 2026, Ad Maker Build S4) — SAVE NEVER WAITS SILENTLY FOR "WHERE A CLICK GOES". JS and CSS v4.12.1.
     Test 1 (25 Nov): Save on Check stayed grey until a click was picked, and nothing in view said so. Ruling (Jeff, option
     A): keep the choice required (12 Nov), make the wait obvious.
     · Save on Check is clickable once What happens is chosen. With no click picked it does not save: it scrolls to Where a
       click goes, outlines it in red with "Pick where a click goes, then Save" in its head, and the bar says the same in
       bold. Picking one clears the outline.
     · The bar after Save: "Back to Needs action" is "Back to All ads" and opens the All ads tab (Needs action is gone
       since the Ads tab).
     · NEEDS: ix-ads-board v1.0.10 (pending ads with no email out read "Not sent").

   v4.12.0 (25 Nov 2026, Ad Maker Build S4) — A PUBLISHER'S REQUEST IS CLOSED WHEN ITS AD IS SAVED, AND QUILL'S LINK
     OPENS IT. JS and CSS v4.12.0 (CSS: one rule for the request tab).
     Found 24 Nov (TA Reskin S1, then this chat): Quill's "ad requests" link carried ?admaker=open&request=<id> with no
     #Ads, so the page stayed on Issues; this file never read request=; and nothing on the page closed a request, so
     a request stayed on the board's To make and in Quill's count after the ad was made. (The Requested list and
     "Mark this request done" were in ta-admaker v3.1.5 (Publisher Portal S9, 10 Nov) and were lost when v4.0.0
     replaced that file on 11 Nov. Since the Ads tab, the board's To make box lists requests, so the list is not
     rebuilt here; ix-ads-board v1.0.9 carries "Mark this request done".)
     · A job opened from a request row (ix-ads-board v1.0.9 passes the request) keeps it: its tab is shaded blue
       (ruling of 10 Nov), its start note says who asked, when, and their note.
     · Save (Canva Check, any choice but Keep as draft, not a send-back fix) closes every open request of that
       customer for that shape: ix-sales POST /ads/request/<id>/done { adIds:[the saved ad] }, one step per request on
       the Save screen. A job not opened from a request still closes them: the ad answers the ask either way.
     · Quill's link ?admaker=open&request=<id>#Ads opens the Ads tab, waits for the board, and opens that request as a
       job (banner, sidebar); a splash or text ad request opens the customer's row on the board instead, as the board's
       own row offers Mark this request done for those.
     · #ads is matched in any letter case (ta-chrome v1.0.14 writes #Ads).
     · NEEDS names ix-sales v1.3.17 (the board's Take back this email).

   v4.11.9 (24 Nov 2026, Ad Maker Build S3): the ⓘ card named Workers this page no longer matches ("ix-canva
     v0.3.1 · ix-sales v1.3.9"). It now names the least version each Worker must be (NEEDS, HC-P-AMS3-12), and
     lists POST /ads/delete. JS only; the CSS is still ta-admaker-v4.11.7.css. Nothing else changed.

   v4.11.8 (23 Nov 2026, TA Reskin S1 · Jeff: "the new Ads tab needs the same chrome as the other tabs") — THE ADS
     TAB OPENS WITH THE SHARED TITLE ROW (ix-header v1.1.0): "Ads", the ⓘ, "+ New ad", then Refresh last (reloads the
     board and the Canva drafts; ix-progress shows a card if it runs long). On the New ad page the way back
     ("‹ All ads") sits in the title row's small slot above the title, which reads "New ad". The ⓘ payload is the
     same as before. If IxHeader.titleRow is not on the page the old head is drawn, as v4.11.7. Nothing else changed.

   Turns an advertiser's print ad, a dropped file, an earlier version or
   nothing at all into a newsletter banner and sidebar, and lists every ad
   job waiting. Replaces ta-adreformat v0.6.0 (Ad Reformat) and ta-adgen
   v0.1.0 (Generate). Built to SS-Fork-B-Creative-Scoping-v0_4.md §04 and
   the "Ad Maker · UI mockup v0.3" artifact.

   Load in the TITLES-ADMIN Template page BODY custom code AFTER
   ix-ad-layouts-v1.0.1.js, ix-pdf-pager-v1.1.0.js, ix-info and
   ix-success-toast, and AFTER ta-studio (v1_4_13 dispatches
   std:panel:admaker). Companion: ta-admaker-v1.1.0.css (head).

   ── v4.11.7 (23 Nov 2026, Ad Maker Build S3) ── DELETE AN AD FOR GOOD (the board's link) ──
   ix-ads-board v1.0.6 deletes an ad through ix-sales. This file gives the board two things:
   · designUrl(adId): the Canva address of the ad's design, read from the ADS row's reformat-recipe, so the board's
     "left for you" notice can link to it.
   · onDeleted(adId): the ad leaves this page's list, and its ix-canva record is removed (POST /draft/remove with
     adDeleted:true, ix-canva v0.3.3) so nothing about it stays on our side.
   Companion: ta-admaker-v4.11.7.css (version only). Needs ix-sales v1.3.12 and ix-canva v0.3.3.
   ── v4.11.6 (23 Nov 2026, Ad Maker Build S3) ── DELETE IN CANVA, FROM THE DRAFTS LIST ──
   Ruling (Jeff, 23 Nov): yes to a way to delete a draft's design from T-A. Canva's API cannot delete a design, so:
   · Remove from list now asks with two answers: "Yes, remove" (as before, the design stays in Canva) and
     "Remove and delete in Canva". The second takes the row off the list and opens that design in Canva in a new
     tab, where File > Move to trash deletes it. The toast says so.
   HARDCODING: HC-P-AMS3-8 CANVA_DESIGN_URL (Canva's address for a design); HC-P-AMS3-6 gains the new words.
   (v4.11.6 companion: ta-admaker-v4.11.6.css.)
   ── v4.11.5 (22 Nov 2026, Ad Maker Build S3) ── WHAT HAPPENS BESIDE THE AD · THE EMAIL CAN BE CHANGED · BROWSER BACK ──
   Rulings (Jeff, 19 and 22 Nov): Send for approval from a card must not leave the page; nothing to pick may sit
   below the fold; the email is shown before it goes; the browser's Back steps back.
   · The board's Send for approval no longer opens Check. ix-ads-board v1.0.4 sends from inside the card.
     adsOpenCheck is gone, and with it Check for an ad that is already saved.
   · On Check, What happens sits in the right-hand column beside the ad, in view without scrolling.
   · Under Send for approval: Send to, then the email's Subject and Message, filled in from ix-sales
     (POST /ads/send-approval preview:true with the customer and shape) and editable. Changed words go out with Save.
   · The browser's Back button goes back one Ad Maker step (the same as the page's own Back) instead of leaving the
     page. On Start it leaves as before.
   HARDCODING: HC-P-AMS3-4 gains SAVE_WORDS.mail.
   (v4.11.5 companion: ta-admaker-v4.11.5.css.) Needs ix-sales v1.3.10.
   ── v4.11.4 (19 Nov 2026, Test 1 on the live page) ── DRAFTS IN CANVA: NOTHING CUT OFF, NOTHING SAID TWICE ──
   · The row dropped its Canva-name column: the name only repeated the customer and the shape. "Worked on … · not
     brought back yet" has the room and is no longer cut off. A copy of an approved ad says so there.
   · When Canva gives no picture for a draft, the row says why in small type (ix-canva's thumbError) instead of
     showing an empty box with no reason.
   · Pairs with ix-ads-board v1.0.3, whose CSS gives the inbxify side's sections the same card as Drafts in Canva.
   (v4.11.4 companion: ta-admaker-v4.11.4.css.)
   ── v4.11.3 · Ad Maker Build S3 (18 Nov 2026) ── ONE SAVE, "WHAT HAPPENS", AND DRAFTS IN CANVA ──
   Rulings (Jeff, 18 Nov): one Save on Check with a What happens choice above it; inbxify may always approve,
   through ix-sales like a publisher decision; approval goes by email for now; approved ads are frozen.
   · Check: the What happens card. Keep as draft (nothing is saved to the site; the design stays in Canva and is
     listed under Drafts in Canva) · Send for approval (saves Pending, then ix-sales POST /ads/send-approval emails
     the review link; Send to = the publisher's contact, or the staff login as a test with the very same email) ·
     Approve and make current · Approve and hold (both ix-sales POST /ads/<id>/decide with as:"inbxify": Scenario G,
     then 114, logged "inbxify for the publisher"; no email). Nothing is picked for you; Save waits for a choice.
     A splash has the same four choices (v4.12.27).
   · A fix goes into the same ADS row: a design opened from a saved version that is not approved saves through
     Scenario G updateAd (picture replaced, approval back to Pending), not a new row (ruled 5 Nov). A Sent back job
     whose version was made in Canva now opens in Canva (it used to stop on "the recipe cannot be read").
   · Approved ads are frozen: Edit in Canva on an approved version asks ix-canva for a copy and says so. Once an ad
     is approved its Canva design moves to the customer's "Approved" subfolder (ix-canva POST /design/state).
   · Drafts in Canva: a list above the board on All ads, every draft of this publisher's customers (ix-canva
     GET /drafts): picture, customer, shape, name, last worked on, with Edit in Canva, Check and save (brings the
     picture back without opening Canva), and Remove from list. Designs whose ad has since been saved or approved
     are marked so in ix-canva on load, so the list holds drafts only.
   · The board's "Send for approval" on a pending version opens that saved version on Check with the same choice
     (no Keep as draft: it is already saved).
   · The Saved screen's Approve & make current goes through ix-sales too (it used to call Scenario G itself and
     logged nothing).
   HARDCODING: HC-P-AMS3-4 SAVE_WORDS (the What happens card, Send to, the Saved lines); HC-P-AMS3-6 DRAFT_WORDS.
   Companion: ta-admaker-v4.11.3.css. Needs ix-ads-board v1.0.3, ix-sales v1.3.9, ix-canva v0.3.1, ix-members v1.1.1.
   ── v4.11.2 (18 Nov 2026, test 1 on Senior Care Authority) ── THE MATCH SHEET, AND THE CANVA TAB OPENS ──
   · Match sheet: on Edit in Canva, Ad Maker reads the original ad once more through the Anthropic proxy for what
     Jeff needs to rebuild it in Canva: every colour with its hex code, and every line of text with the closest Canva
     font (plus two alternatives), weight, size in px, colour, alignment and where it sits. The sheet goes to the job
     (ix-canva v0.3.0 POST /job/<id>/sheet), where the inbxify app inside Canva shows it and places the text; it also
     shows on the Canva screen here. A failed read is recorded so the app stops waiting.
   · The words list and the read colours go with the job too (the app shows them until the sheet arrives).
   · The Canva tab opens on the click itself (a blank tab, then pointed at the design), so the browser no longer
     blocks it as a pop-up. Same for Edit in Canva again on a saved version.
   · The words/sheet sit under the waiting card in the main column (they drew over the card in a narrow column).
   HARDCODING: HC-P-AMC1-6 SHEET_MAX_W 1400 px (the picture sent for the sheet); the sheet prompt's rules.
   ── v4.11.1 (18 Nov 2026) ── version only: pairs with ta-admaker-v4.11.1.css (tokens). No code change. ──
   ── v4.11.0 · Ad Maker Build S1 (18 Nov 2026) ── THE ADS RAIL TAB, AND DESIGN IN CANVA ──
   · Ad Maker leaves TA Studio. It lives in the T-A Ads rail tab (#ta-ads-mount), which this file also draws:
     header (Ads · ⓘ · + New ad), the strip All ads · Ad Maker · Ad form · Upload a file · Paste ad copy ·
     Already in Intake · From a print issue (the last four are idea pages: purpose, decided, open questions),
     and "+ New ad" tiles. All ads is ix-ads-board v1.0.0 from inbxify's side (To make · With the publisher or
     advertiser · Client list, every customer of the publisher, read from ix-sales GET /ads). Make sidebar /
     Make banner on a customer, Edit in Ad Maker and Open in Ad Maker on a version open an Ad Maker job on THAT
     customer's own ads only (Jeff, 18 Nov: no other customer's ads are ever offered). Ad form opens ta-asf's
     create-ad form. The Studio sub-tab and std:panel:admaker still mount this file if a page keeps them.
   · Design in Canva replaces Improve this ad on Start (Fine-tune and the parts kit stay in the code, reached
     only through Give me ideas and saved parts-kit versions). Steps: Start · Read · Set up · Canva · Check ·
     Save. Set up ticks the pieces (pool pictures, logo, the whole ad) and lists the words with font, size and
     colour (CANVA_SIZES); Edit in Canva sends them to ix-canva v0.2.0 (TA_CONFIG.canvaUrl), which files them in
     the customer's Canva Projects folder and opens a blank design at the shape's size in a new tab; Ad Maker
     polls the job and takes the 2× PNG when Canva's Return button (or Fetch from Canva) exports it; Check shows
     it at size and on a phone with an optional second look (anthropicProxy) and the click link; Save uploads
     the PNG (Uploadcare), records MEDIA (Scenario B Route 4) and the ADS row (104) with a canva recipe
     {"v":"canva","designId",...}, then Approve & make current as before. A saved Canva version opens again with
     Edit in Canva (POST /job/from-design carrying the shape). Save as is stays (Give me ideas path).
   · ix-ad-layouts never sees a canva recipe: loadVersion and startFromVersion detect it first.
   · Customers not in the page's hidden list (another title's) join CUST from the board's brand record
     (ix-sales v1.3.7), so Make sidebar works for every customer of the publisher.
   · Quill deep link: ?admaker=open&customer=<id>&shape= opens the Ads tab on Ad Maker with that job.
   HARDCODING: HC-P-AMC1-1 CANVA_WORDS; HC-P-AMC1-2 CANVA_SIZES; HC-P-AMC1-3 CANVA_POLL_MS 3 s; HC-P-AMA1-1 ADS_TABS;
   HC-P-AMA1-2 ADS_IDEAS; HC-P-AMA1-3 ADS_TILES; default canvaUrl https://ix-canva.jeff-2cd.workers.dev.
   Companion: ta-admaker-v4.11.1.css. Needs ix-ads-board v1.0.0, ix-sales v1.3.7, ix-canva v0.2.0, ta-asf (Ad form).

   ── v1.5.0 · SS-Fork B · Creative S7 (7 Nov 2026, logo read by Worker) ──
   Needs extract-client v1.4.0 (/logo). Logo files are no longer read
   in the browser: TA_CONFIG.extractClientUrl + /logo fetches the file
   server-side (Uploadcare 64px PNG preview, any host) and answers
   tone and transparency. Logo card redrawn at a readable size: 240px
   tiles on the background each file is meant for, grey text when a
   file is missing, swap offer whenever Logo Link Light is empty.
   ── v2.0.0 · SS-Fork B · Creative S7 (7 Nov 2026) · REBUILD TO THE CANVAS ──
   The screens are rebuilt to the approved click-through (canvas artboard
   "Click-through", https://claude.ai/artifact/XugJHxPZkAV5fXgeo6kDhV).
   The engine (reading, painting, fine-tune mechanics, the save chain, the
   send-back fix) is the v1.5 engine untouched. What changed:
   · ONE FRAME on every step: left = the job (Working on + Up next), right
     = The drafts will use (logo, photo, fonts, colours), centre = the work
     of that step. Only the centre changes.
   · The five steps are the spine: a row of boxes under the title with a
     line each; current solid teal, done ticked; a reached step is clickable.
   · The bar is identical on every step: message · Cancel · Back · one
     primary. Save is the step-5 primary, in the bar, like any other save.
     Step 5 shows what will be written before Save, then progress/result.
   · LOGO IS NOT A CHOICE. The customer's file is the logo: two chips (light
     panels / dark panels), "Nothing to decide". A known-light file in the
     dark slot gets one sentence and one link. No logo on the customer ->
     one ask for a file link (saved to the record on Save); the print cut
     is a last-resort link under that ask, this version only. The side-by-
     side picker (v1.4-1.5) is gone; logoTiles/readLogoPicker removed.
   · Selected = blue. Gold = changed and unsaved, nothing else.
   · Fine-tune keeps its ruled mechanics inside the frame: the shortlist is
     a strip over the stage, the controls take the right column.
   HC-P-SSB7-5 (provisional): STEP_NAMES / STEP_SUBS - the step row's words.
   ── v2.0.1 (7 Nov 2026) ── CSS only: the T-A page paints b/span white inside
   the step boxes; every element inside a step is forced transparent.
   ── v2.0.2 (8 Nov 2026) ── render() keeps every column's scroll position, not just the left one.
   ── v2.0.3 (8 Nov 2026) ── the stage's click box for a text piece hugs the drawn text, not the layout's reserved slot.
   ── v2.1.0 · SS-Fork B · Creative S7 (8 Nov 2026) · MAKE, the workbench (canvas "Make") ──
   Four steps: Start · Read · Make · Save. Drafts and Fine-tune are one step.
   · Make opens with the engine's best pick per shape, with and without the
     photo (two cards, or four with a photo). Every card is live; the selected
     one also sits on a 100% stage with the piece overlay, crop drag and the
     background split handle.
   · "Apply to: this one / all" at the top of the controls; every control
     obeys it (wording, type and colour, size, position, backgrounds, plate,
     arrangement, photo zoom). Arrangement and zoom only reach cards they fit.
   · Two backgrounds: ix-ad-layouts v1.3.0 paints sr.bg2 { color, w, side };
     dragged on the stage, or the slider. Palette = colours found in the ad,
     brand main/accent, ink, white, plus any hex you add (this session only).
   · "+ Variations of this one" clones the selected card with a nudge (photo
     zoomed, or a swapped background) as a new card, Saves off until ticked.
   · A font that arrives after the first paint triggers one more paint, so a
     typed or picked font takes without going back.
   · Fix-after-send-back keeps the v2.0 fine-tune screen (vTune) for its one shape.
   Requires ix-ad-layouts v1.3.0.
   ── v2.2.0 · SS-Fork B · Creative S7 (8 Nov 2026) · ONE SHAPE AT A TIME (canvas Start2 / Make2) ──
   · Start asks three things in order: who, WHICH SHAPE (banner · sidebar;
     splash and text ad shown as coming), from what. The Needs-action card
     pre-fills the shape; the choice is still shown and must be made.
   · Make is one room. It opens with up to PROPOSAL_MAX proposals of that one
     shape: every layout that suits it × every colour found in the ad (plus
     the layout's own) × the font pairs, colours dominating. Click one and it
     comes forward at 100% with the controls; the rest sit dimmed behind it,
     still clickable. Edits stay on the one you made them on.
   · KEEP puts the forward item in the save set; Keep again takes it out.
     CLONE copies it as a new, selected item. VARIATIONS replaces the unkept
     proposals with recolours of the forward one. Kept items never move.
   · Save writes the kept set, nothing else. The old Saves tick is gone.
   · Font controls are pickers (each option in its own face), not free text.
   · The "apply to all" switch (v2.1.0) is withdrawn with the four-shape grid.
   HC-P-SSB7-8 (provisional): PROPOSAL_MAX = 8, AD_COLOURS_MAX = 3.
   ── v4.10.6 (12 Nov 2026, Jeff on Kitchen Wise's Read: "I need the ability to use either number") ── EITHER NUMBER
   · The contact check offered the ad's number only, with or without updating the customer. A phone or website
     that differs now offers three buttons, each naming its value: "Use <ad's> and update the customer",
     "Use <ad's> in the ad only", and "Use the record's <record's>", which puts the record's value into the ad's
     wording and leaves the record alone. The third button shows only when the record holds a value, and only
     for phone and website (the two contact lines the ad's wording carries; email keeps its two buttons).
   · Undo on a decided row puts the ad's own value back in the wording when the record's value had been chosen.
   ── v4.10.5 (12 Nov 2026, Jeff on WLN-124A's four missing sidebars: "Alas, no.") ── AD NEEDED READS RELIABLY
   Two faults kept the four "no sidebar yet" jobs off Working on:
   · WEBFLOW 429. Ad needed asked the Data Worker for every unreleased plan's board at the same moment
     (Promise.all), while the rest of the TITLES-ADMIN page was loading too. Webflow allows 120 calls a
     minute per key; the boards came back "Webflow is busy" and were listed as "Could not read". Now the
     boards are read one after another, and a board refused for a 429 is asked again after 6 s, then
     12 s (HC-P-AM105-1). A plan still unreadable stays a "Could not read" row, and clicking that row
     now reads Ad needed again instead of opening an empty job.
   · NO PUBLISHER, SO NO OBLIGATIONS. pagePublisher() read TA_CONFIG.publisherId, then data-publisher-id on
     the customer rows; neither is on the page. It now also reads #title-admin-id[data-pub], the publisher
     the page already carries for ta-rte and the ASF (HC-023). Same order otherwise.
   The ⓘ now names the CSS by its own constant (ta-admaker-v4.10.4.css, unchanged).
   ── v4.10.4 (12 Nov 2026, S8) ── LAYERING SHOWS (Jeff: layering did nothing on any piece)
   zMove set the order but left untouched pieces inside the flat printed picture, which can't change places.
   It now lifts the moved piece and every piece it passes, as the pre-4.10.2 layer code did.
   ── v4.10.3 (12 Nov 2026, S8) ── A THIN SELECTION LINE (Jeff: the thick border got in the way of editing)
   · The selected piece shows a 1 px line (was 2 px plus a 3 px white halo); handles are smaller and sit on
     the line. CSS only.
   ── v4.10.2 (12 Nov 2026, S8) ── LAYERS THAT RESPOND (Jeff: layering not responding)
   · Forward/Back moved a piece one slot among ALL the kit's parts, most of them hidden, so nothing changed on
     screen; added pieces (shapes, icons, your own pictures) always sat on top. Now the ad has one stacking order
     (sr.zorder, ix-ad-layouts v2.12.0): Forward and Back step past the next piece that is on the ad, To front /
     To back go all the way, added pieces take part, and a box always carries its lines with it.
   ── v4.10.1 (12 Nov 2026, S8) ── ALL TEXT EDITABLE, EVEN WORDS PRINTED IN A PICTURE (Jeff)
   · Words printed inside a picture (e.g. the Instagram handle on the photo) are editable like any line: the
     first edit covers the printed words with the colour round them and sets the words as type (undoable).
   · A box with several lines: selecting the box gives one Words area, a line per row; add a row and a line is
     added to the box, clear a row and that line comes off.
   ── v4.10.0 (12 Nov 2026, S8) ── BUTTONS (AND EVERY LINE) EDITABLE, AND THE WHOLE AD SAVED (Jeff)
   · The toolbar has a Words box for the selected line or button: type and the ad changes as you type (undoable).
     Double-click a line on the ad to jump to it.
   · Save keeps the ad editable: the recipe (ix-ad-layouts v2.11.0, recipe v 3) holds every piece and every
     toolbar setting, the buttons, shapes and icons, and your own pictures (uploaded on Save).
   · Opening that version again (Start › existing version, or a sent-back fix) brings the parts-kit ad back as
     it was saved, every piece editable, instead of a flat picture.
   ── v4.9.1 (12 Nov 2026, S8) ── ALIGN THE SELECTION, NOT THE AD (Jeff: alignment felt like it used the canvas)
   · Alignment and Spread work on units: a box with its lines is one unit, a group is one unit, a loose piece is
     one unit. Several units selected: aligned to the edges of the selection. One unit (one piece, one box with
     its lines, or one group): aligned to the ad. A line and the box it sits in are never measured or moved twice.
   · Clicking a piece in a group selects the whole group (Shift-click still picks single pieces).
   ── v4.9.0 (12 Nov 2026, S8) ── THE TOOLS A DESIGNER EXPECTS (Jeff: trim lost the picture; a line acted grouped)
   · Nothing is ever lost: every piece keeps what it came in as (m.orig, src0). Reset this piece puts it back
     exactly; Reset crop gives the whole cut back. Remove background, Sharpen and the conditioner keep the
     earlier picture under a new key, so Undo and the Before/After switch both reach it.
   · Crop like any design tool: Crop opens crop mode on the selected picture — drag the picture to move it in
     its frame, Zoom − / + (or Fit) to show more or less, Done keeps it, Cancel goes back to where it was. Trim
     arrows are gone. A picture's frame now takes edge handles too (any width, any height).
   · A line in a box: the toolbar says so and offers "Detach from box" (Ungroup works on it); Group a line
     with a box to put it back in.
   · Every edit: "cancel" next to the selection name puts the piece back to how it was when you selected it.
   · Lock a piece (no dragging, no moving); Copy style / Paste style between lines; Replace picture keeps its
     frame (your own file); canvas zoom 50–200 %.
   · Undo/Redo covers all of it (⌘Z / ⇧⌘Z).
   ── v4.8.1 (12 Nov 2026, S8) ── THE TOOLBAR PINNED BY CODE (Jeff: the scroll lock did not work)
   · CSS sticky fails on the T-A page (a wrapper round Ad Maker clips scrolling). The toolbar is now pinned by
     script: when the place it holds scrolls past the top of whatever is scrolling (the window or a scrolling
     panel), it is fixed there at its column's width, with a spacer left behind so nothing jumps; it lets go when
     its place scrolls back, or when the end of the column passes. Offset: TA_CONFIG.adMakerStickyTop (px).
   ── v4.8.0 (12 Nov 2026, S8) ── FORMATTING FIRST, AND A PICTURE OF YOUR OWN (Jeff, by voice)
   · The toolbar locks to the top of the window once it gets there; the original ad and the canvas scroll under
     it. Its top offset is TA_CONFIG.adMakerStickyTop (px) for a page with a fixed header, else 0.
   · Click the grey space round the ad (or the ad's empty ground) and nothing is selected; Escape does the same.
   · While a piece is selected the right rail folds to one line, "Parts · Show", so formatting has the room;
     deselect and it opens again. "Show" opens it while something stays selected.
   · Row 2 shows only what fits the selection (words, box, picture), so the toolbar stays short; row 1 never changes.
   · Add a picture of your own: Parts › Pictures › + Add a picture (choose a file), or drop one on the canvas,
     or paste one (⌘V / Ctrl+V) while the canvas is open. It lands on the ad at once and goes through the
     conditioner (the upscale Worker) when it is small for the ad, swapping in the sharper copy when done. The
     toolbar's Sharpen re-runs it; Remove background works on it too.
   ── v4.7.3 (12 Nov 2026, S8) ── THE PUBLISHER FROM ANY CUSTOMER, NOT ONLY THE FIRST
   · Ad needed (obligations) took the publisher id from the first customer on the page only; a first customer with
     no publisher set stopped the whole list ("The page names no publisher"). Now: TA_CONFIG.publisherId if set,
     else the publisher most customers on the page carry. The message names how many customers lack one.
   ── v4.7.2 (12 Nov 2026, S8) ── THE CLICK LINK BY 104'S OWN NAME; THE CUSTOMER ATTRIBUTES AS THEY ARE ON THE PAGE
   · Scenario 104 v3.8 already writes Redirect Link - GO in module 201 from fields.redirectLink (else the
     customer's website). Save now sends redirectLink (v4.6.x sent clickUrl, which 104 never read). No Make change.
   · The T-A customers list carries data-website, data-phone, data-x-twitter and a data-paid-ad-… attribute for
     the default ad link: read as they are (business-/contact- names kept as fallbacks).
   ── v4.7.1 (12 Nov 2026, S8) ── NO HEIGHT LIMIT (Jeff: asked three times)
   · Ad Maker no longer sizes itself to the window. placeBar set the whole panel to the viewport's height and the
     columns scrolled inside it, so the stage was cut off and scrolled in its own box. Now the page is as tall as
     its content: the steps scroll off the top with the page, the stage and the tools are full height, and only
     the browser scrolls. The toolbar scrolls with the page, so it never sits over the ad.
   ── v4.7.0 (12 Nov 2026, S8) ── THE FIXED TOOLBAR (canvas board "Fixed toolbar", approved by Jeff)
   · On a re-fitted ad (Improve's parts kit, Magic resize) one toolbar sits across the very top of the surface,
     always in the same place, never over the ad. It replaces the floating toolbar under a piece and the Size row.
   · Row 1, every piece: Undo/Redo, X Y W H typed in px (lock proportions), align to the ad (or to each other
     when several are selected), Spread, Layer, Group/Ungroup, Duplicate, Delete, Opacity.
   · Row 2 by selection — words: font (the catalogue), weight, size typed in px with − + and its size on a phone,
     bold, italic, underline, capitals, colour (swatches, picker, hex), align left/centre/right/justify, bullets,
     numbered list, line height, letter spacing, fit box to words. A box or button: fill (or none), border colour
     and width, square/rounded (radius px)/circle, a line inside, where the ad's click goes. A picture: Show more
     or Trim ↑ ↓ ← →, Remove background, Sharpen, Clean up, shape, border. Nothing selected: the ad's background
     and where a click goes. Shift-click selects several.
   · Controls that do not apply are greyed, never hidden. Needs ix-ad-layouts v2.10.0.
   · Ideas-path concepts built on the layouts keep the floating toolbar for now.
   ── v4.6.2 (12 Nov 2026, S8) ── THE CLICK GOES ON THE ADS ROW
   · The live ADS schema has redirect-link ("Redirect Link - GO"), the ad's click target. Save sends it as
     clickUrl and checks Scenario 104's echo: if the row comes back without it, Save still finishes (the
     row exists) but says plainly that the click link was not stored, so 104's mapping can be fixed.
   ── v4.6.1 (12 Nov 2026, S8) ── CLICK CHOICES FROM THE REAL CUSTOMERS FIELDS (read from the live schema)
   · CUSTOMERS already carries facebook, instagram, tiktok, youtube, linkedin, x-2, pinterest, houzz,
     online-booking-link and default-paid-ad-ulc-link ("Default ART AD - GET"). Where a click goes offers each one
     the record has, plus phone and website. They reach the page as data-<slug> attributes on the customers list.
   ── v4.6.0 (12 Nov 2026, S8) ── JEFF'S SIX FROM THE GRAZE CRAZE KIT RUN
   1 The logo's box matches the logo file's own proportions (the customer's logo, in the kit and as an added logo).
   2 Boxes: drag the right and bottom edges as well as the corner, so a box can be any width and height. Group:
     a selected piece's toolbar has "Group with…"; grouped pieces move together; Ungroup undoes it.
   3 Social icons: Instagram, Facebook, LinkedIn and TikTok in their own colours, added like a photo. The icon
     files are Font Awesome's free brand icons (CC BY 4.0) fetched from jsDelivr and coloured here (SOCIAL_ICONS).
   4 Buttons: Call us, Visit our website, Order now, Book a consultation, or your own words — a rounded box in
     the brand colour with its line inside, both editable.
   5 Where a click goes: Save asks for it and will not run until it is set — the customer's phone, website, a
     social page from the record, or a link typed in. Sent to Scenario 104 as clickUrl / clickKind (104 must map
     it to the ADS row; see the HC delta).
   6 Improve shows the original ad above the canvas, small, with Hide.
   ── v4.5.1 (12 Nov 2026, S8) ── THE KIT, AFTER JEFF'S FIRST RUN ON GRAZE CRAZE
   · Parts listed line by line (one row each, a preview in the part's own colours), not tiles. A part is a head
     start: once on the ad, its words, font, size, colour and box colour are all changeable.
   · A line sitting on a box belongs to that box (found by its centre when the reader did not say), so they come
     on together, move together (dragging the line drags its box) and the box grows to keep its words inside
     when they are made bigger.
   · Pictures: Show more ↑ ↓ ← → on the picture's toolbar widens the cut back into the source ad (the woman's
     photo came cut off at the top every time because the reader stopped its box under the headline bar).
   · Parts adds Shapes (+ Box, + Rounded, + Circle) and "A new line" (goes into the box selected on the ad).
   · The customer's logo is always offered: from the record, or, when the record has no file, a link box.
   · The pink "Larger? / Remove?" suggestion chips stay off in the kit (they belong to the old Remove step).
   ── v4.5.0 (12 Nov 2026, S8) ── IMPROVE IS A PARTS KIT (Jeff, after the v4.4 rebuild of Graze Craze came out jumbled)
   · Improve no longer lays the ad out by itself. The ad is read into parts as before (every line retyped true, boxes
     with their lines, pictures cut as they are), but the canvas starts holding only the ad's background colour.
   · Every part sits in the right-hand column as a tile: a box with its lines is one part (the green "Business
     gifting" box comes as box + words), each loose line is a part, each picture is a part, the customer's logo
     from the record is a part, and the background colour is a part that can be taken off (white) and put back.
   · Drag a tile onto the ad and it lands where you drop it; click Put on and it lands where it sat in the ad.
     Take off sends it back to the column. Everything is undoable.
   · Pictures: Sharpen all pictures (the upscale Worker, once for the whole source) and Remove background per
     picture (the existing cut-out). A prompt for a replacement picture is for later.
   · Steps on Improve are Parts · Fine-tune.
   ── v4.4.1 (12 Nov 2026, S8) ── SMALL ON A PHONE YOU CAN ACT ON (Jeff: the warning was a sentence with no tool)
   · Each line under PHONE_MIN_PX on a phone is a button, like Compile's issues: click it and that piece is selected
     on the ad, with its size tool. "Make all readable" brings every flagged line up to PHONE_MIN_PX in one go.
   · A Size row sits at the top of the tools whenever a worded piece is selected: A−, its size on a phone, A+, and
     "Make it 9 px" when it is under. A line that cannot grow inside its box says so (drag the box bigger).
     Needs ix-ad-layouts v2.9.1 (a bigger line on a re-fitted ad takes a bigger box with it).
   ── v4.4.0 (12 Nov 2026, S8) ── IMPROVE REBUILDS THE AD; NO AI FILL ON ITS OWN (Jeff's ruling after the Graze Craze
     test: AI fill invented text where the logo, the photo and the headline's end had been, and Undo did not bring the
     picture back)
   · Improve this ad rebuilds the ad from its parts instead of editing the printed picture: the ground is a flat
     colour (the ad's own, changeable under Background), every line is typed again in the closest font and its read
     colour (crisp, any size), the boxes and bars are real shapes, and the pictures are cut out as they are and laid
     on top. Nothing sits behind a piece, so nothing is ever painted in. Needs ix-ad-layouts v2.9.0.
   · AI fill never runs on its own any more. Removing or moving a piece on the printed picture (Clean up, Magic
     resize) patches its spot with the colour around it; a spot on a picture is left for Clean up on the ad, where AI
     fill is a choice you make and see before you use it.
   · Undo and Redo bring the printed picture back too (each step keeps a copy of it when it changed).
   · Read: on Improve the button says "Improve the ad" and the pictures are listed without ticks (nothing to choose:
     they stay where they are). On Give me ideas the note says the ticks pick the photos the concepts may use.
   HARDCODING: HC-P-SSB8-26 (a retyped line's box grows 1.5 times its height for one line, 1.25 for several, 1.08 its
     width; picture copies kept for Undo: the last 15).
   ── v4.3.0 (12 Nov 2026, S8) ── TWO PATHS: IMPROVE THIS AD, OR GIVE ME IDEAS (Jeff's ruling by voice)
   · Start asks a fourth question, What you need: "Improve this ad" or "Give me ideas". Nothing is picked for you.
   · Improve this ad works from one ad (Read in needs exactly one source, not Scratch). Steps: Start · Read · Improve ·
     Save. Read leads straight to the ad re-fitted to this shape, faithful to the art, kept for Save already: Remove,
     Add back and Fine-tune as in Magic resize, every piece movable and sizeable, the printed background stretched to
     the shape, bigger type, Words tiles, shapes, layers, the phone preview. No concepts.
   · Give me ideas is the v4.2.0 road: Clean up (optional), concepts from what you kept, Fine-tune, Save.
   · "What do you think?" (Fine-tune and Improve, top of the tools): Claude looks at the ad as it stands and suggests
     a few changes for reading online. A suggestion to make a piece bigger or take it out has Apply; the rest are
     advice. Ignore hides one. Nothing changes on its own.
   HARDCODING: HC-P-SSB8-25 (the advice prompt; bigger = 1.25 times, the same model as the Final check).
   ── v4.2.0 (11 Nov 2026, S8) ── CLEAN UP FIRST, WORDS AS TILES, SHAPES, LAYERS, FINAL CHECK (canvas "Flow v7", Jeff's
     rulings by voice)
   · Six steps: Start · Read · Clean up · Pick · Fine-tune · Save. Clean up is Magic resize on its own step: the ad
     opens exactly as printed, Remove then Add back, and nothing is required. "Make concepts from this" (or "Skip ·
     make concepts from the ad as printed" when nothing was changed) goes to Pick. A source with no layout read
     skips the step.
   · Pick: the cleaned ad is the first concept. The other concepts use only what was kept: a line removed in Clean
     up is left out of them (it stays in Words), a picture removed is not offered, and the kept pictures are cut
     from the cleaned picture. Back to Clean up and Make concepts again keeps whatever was kept on Pick.
   · Words as tiles (Fine-tune · Words): every line the reader found, in the slots or not, is a tile. A heading in a
     heading font, the rest in Sen. Tap a tile to put it in the ad or take it out; its dropdown sets the role
     (Headline, Second headline, Supporting line, Call to action, Phone, Website, Small print, Business name, Not
     used). Supporting line takes several tiles (they stack, a line each); every other role holds one, so giving it
     to a second tile bumps the first off the ad: its tile turns red, says what it was and has "Put back", which
     undoes the swap. A changed tile has an orange border and its own Cancel; the memory lasts until Save. On a
     re-fitted ad (Magic resize) the tiles put the ad's own lines on or off.
   · Add · + Box, + Rounded box, + Circle on any concept (needs ix-ad-layouts v2.8.0), with Fill (any ad or brand
     colour, or none), Border (none, thin, thick) and Border colour in its toolbar.
   · Layers: To front, Forward, Back, To back on any added piece and on a re-fitted ad's own elements. An added
     piece sent all the way back sits just above the background, under the layout's own pieces.
   · Every added piece's toolbar has "cancel": back to how it was when you picked it.
   · Final check (Save): each ad is shown at phone width beside its full size; type that is under PHONE_MIN_PX on a
     phone, words with weak contrast, words that do not fit, and a phone or website that differs from the customer
     record are flagged; "Ask for a second look" sends the ads to Claude for typos and crowding. Each flag has Fix
     (where there is a safe fix) or Ignore; nothing changes on its own. A phone preview also sits under the stage
     in Fine-tune.
   HARDCODING: HC-P-SSB8-22 (PHONE_W 343, PHONE_MIN_PX 9, the check's model and prompt), HC-P-SSB8-23 (the tile
     roles and which hold one line), HC-P-SSB8-24 (new shape size and place, rounded corner 12 %, Sen and Fraunces
     for the tiles from Google Fonts).
   ── v4.1.0 (11 Nov 2026, S8) ── FAMILIES, SIMPLE TOOLS, ADD / DELETE, PROOFS (Jeff's rulings after the Lauren Liston run)
   · Fine-tune's tools column opens with four plain sections: Background (swatches and any colour), Add (+ Photo from
     any picture in the job, + Logo, + any line the layout leaves out), Delete (the selected piece), Words. Everything
     else is under "More tools".
   · An added photo drops in as a Rectangle or a Circle, with a border (none, thin, thick, any colour from the ad) and
     Crop (draw the part to show). An added logo is the customer's file. Both move and size like any piece (needs
     ix-ad-layouts v2.7.0).
   · Variations: under the stage, the main ad and its variations side by side. "Add a variation in" a colour makes the
     same design on that background; every change to the main one (words, pieces, sizes, added photos) carries to its
     variations. "Edit on its own" breaks one away; "Remove" drops it.
   · Proofs: every kept ad (any concept, any family) is on the Proofs shelf with Send or Hold. All are saved as pending
     versions; Send ones are Proof A, B, C, D per shape (at most four a shape). After Save, "Download the proofs PDF"
     makes a PDF headed with the title and publisher, the advertiser, the date and a reply line, one proof per block
     with its letter, shape and version name.
   HARDCODING: HC-P-SSB8-20 (four proofs a shape, Letter page, jsPDF 2.5.1 from cdnjs), HC-P-SSB8-21 (where an added
     photo or logo lands, border widths 3 / 8). Not yet in the recipe: added photos are drawn in the saved picture, but
     a rebuilt recipe does not carry their pictures.
   ── v4.0.11 (11 Nov 2026, S8) ── FAITHFUL FIRST (Jeff's ruling after the Graze Craze run lost the pines, the curve,
     the phone and the dark box)
   · Magic resize opens as the printed ad itself, losing nothing: the source is drawn whole behind everything
     (needs ix-ad-layouts v2.6.0). Every element is found (snapped to the pixels as before) and can be picked,
     but nothing is cleared up front.
   · A spot is cleaned only when Jeff acts on what is on it: Remove cleans it; moving, resizing, recolouring or
     re-wording a piece lifts it off the picture (it is drawn from its own printed pixels; words become type only
     when edited) and cleans the spot it left. Plain ground is filled with the colour round it; anything else
     (pines, a photo) by AI fill, in the background, with a note while it runs.
   · Removing a box turns its lines into type on the ground (they are not lost); removing a picture takes the
     words printed on it with it; removing the background lifts everything else onto white.
   · The up-front clearing, "Lift it out" and the stacking of a box's lines on open are gone (the print's own
     positions are kept). Clean up still works on the ad's picture.
   · Pick: every concept has Hide; "Show N hidden" brings them back.
   · Read's contact check: "Use in the ad and update the customer" writes the customer at once (Scenario 114),
     not at Save.
   · Fix: "Choose a file" on Start opens the file dialog again (the click on the hidden file input was being
     caught by the page's own click handling).
   ── v4.0.10 (11 Nov 2026, S8) ── THE CUSTOMER'S BRAND IN ASK FOR A CONCEPT (Jeff: Lauren Liston, new logo)
   · Ask for a concept always may use the customer record as well as the pool: her brand colours (named as
     brand main and brand accent, so "use her brand colours" works), her brand fonts (heading and body) and her
     logo file. The pool still bounds pictures and words.
   ── v4.0.9 (11 Nov 2026, S8) ── after Jeff's second live Graze Craze run
   · The same picture gets the same read (kept for the browser session), so Magic resize starts from the same
     place every time. "Read again" on Read asks the reader afresh.
   · A box's lines are one stack, top to bottom in the print's order, inside the box: they can no longer
     overlap. A line read twice (its words inside a longer line of the same box) is dropped.
   · A box that lies partly on a photo gets "Lift it out" on Remove: AI fill paints the photo back behind that
     part, and the box and its words become live across their whole width.
   · A picture gets "Cut out" in its toolbar: the object isolator lifts it off whatever was behind it (the grapes
     off the box), onto transparency. Needs ix-ad-layouts v2.5.0. "Uncut" puts the plain crop back.
   · AI fill always sends at least 256 × 256 of the picture (the service's minimum), and its errors are short.
   HARDCODING: HC-P-SSB8-19 (stack padding and gap, AI fill minimum).
   ── v4.0.8 (11 Nov 2026, S8) ── SNAP TO THE PIXELS (after the first live Graze Craze run of v4.0.7)
   · The reader's boxes are rough guesses. Before anything is cleared, every box is snapped to its real edges
     (found from its own colour), every line to its real letters, and a picture that runs over a box's edge is
     trimmed back to it. The live box now lands exactly on the printed one, and no slivers are left.
   · A "box" the colour of the ad's ground is the ground, not a box: it is dropped. A photo's rough box loses edges
     that are plain ground. Words that run past their box's edge are cleared too.
   · Clearing paints only what it is sure of (the plain ground round it). A box it cannot lift is marked "in the
     picture too" on Remove; a line it cannot lift stays in the picture.
   · "Clear from picture" starts AI fill straight away.
   · Read no longer sends the print logo to the object isolator when the customer has a logo file (the 504).
   HARDCODING: HC-P-SSB8-18 (snapping tolerances).
   ── v4.0.7 (11 Nov 2026, S8) ── MAGIC RESIZE IN TWO STEPS, AND CLEAN UP (Jeff's rulings)
   · Needs ix-ad-layouts v2.4.0 and, for AI fill, fluxgen v1.1.0 (TA_CONFIG.fluxGen, default
     https://fluxgen.jeff-2cd.workers.dev/).
   · The print words are cleared from the ad's own picture before anything is cut from it: on a box or plain
     ground each line is painted over with the colour round it (inside its box if it sits in one), and a box
     on plain ground is painted over too. Clearing never paints inside a picture. So the box is a real shape in its own colour, its words are live
     type, and nothing is doubled or left behind when either moves. Words on a photo or inside a logo stay
     in the picture: they are not drawn again as live type, and "Clear from picture" paints them out.
   · A box's lines belong to it: they move with it, and sit on its colour (on the ad's ground once the box
     is removed). Words wrap and shrink; they are never cut short with an ellipsis.
   · Fine-tune for a Magic resize concept runs in steps: 1 Remove (the background, then what the reader
     rebuilt, grouped by box and picture; strike what you don't want, down to a plain white ad; nothing is
     added), 2 Add back (bring back what you removed, a
     box in any colour from the ad, any line the reader found, the customer's logo file and contact details;
     a line goes into the box selected on the ad), 3 Fine-tune (the usual tools). Move between them freely.
   · Pink suggestions at step 1: a busy box gets one "Remove its N lines?" (the box stays); a logo cut from
     print gets "Remove?" when the customer record has a logo file; a long loose block gets "Remove?".
     "Larger?" waits for step 3.
   · CLEAN UP on any picture (the toolbar's Clean up, or Clear from picture): select with a brush, a box or
     by colour, zoom to 800% (buttons, or ⌘/Ctrl + wheel), then fill the selection from around, with a
     colour (picker or eyedropper) or by AI fill (FLUX.1 Fill through fluxgen). Undo inside; "cancel" leaves
     the picture as it was. On a Magic resize concept it cleans the ad's own picture, so every piece cut
     from it changes; on a photo it makes a cleaned copy beside the original.
   HARDCODING: HC-P-SSB8-14 (clearing print words), HC-P-SSB8-15 (where Add back puts new parts),
     HC-P-SSB8-16 (Clean up zoom, AI size cap, colour tolerance, area cap, undo depth), HC-P-SSB8-17 (the
     fluxgen URL fallback).
   ── v4.0.6 (11 Nov 2026, S8) ── MAGIC RESIZE (Jeff's ruling: "go straight to building it")
   · Pick's first concept is "Magic resize": the first source ad rebuilt in the new shape from its own
     elements, as read by ix-adreformat v1.4.0 (where each block of words, panel and picture sits, with its
     colours and type). Pictures are the ad's own pixels; words are live type, so they stay crisp and
     editable. Needs ix-ad-layouts v2.3.0 (layouts MG / MH).
   · In Fine-tune every element is clickable: move, resize, hide, bring back, recolour (words and panels),
     corners and Improve (pictures). Improve on a picture sharpens the whole source once, so every picture
     cut from it gets sharper.
   · Pink suggestions: a block of many words gets "Remove?"; words too small for a screen get "Larger?".
     Yes or No on each; nothing changes until you say yes.
   · Elements lists the ad's own elements; under it, "Add a line" offers every line the reader found (all
     the lines from a busy box, separately) to put back as a new line you can place.
   · Save uploads the source picture once for magic concepts so the recipe can rebuild them.
   HARDCODING: HC-P-SSB8-13 SUGGEST_WORDS 14 (a block longer than this is offered for removal), SUGGEST_PX 11
     (words drawn smaller than this are offered larger), the 1.5x "Larger" step.
   ── v4.0.5 (11 Nov 2026, S8) ── ASK FOR A CONCEPT (typed or spoken)
   · Pick has "Ask for a concept": type, or press the microphone and say, what you want ("keep her photo
     and the logo, drop the green box, use just one line from it"). Claude (through the platform's Anthropic
     proxy, TA_CONFIG.anthropicProxy) sees the first source ad and the pool and answers with up to three
     concepts as recipes. Each is checked before it is painted: colours only from the pool (plus white and
     black), fonts only from the list, wording only from words already in the pool (lines may be shortened
     or one sentence picked; nothing new is written), layouts only from the engine's own. New concepts
     appear first and are marked "Asked".
   · "Change this one" on any concept sends that concept with your request; the changed version is added
     beside it, the original stays.
   · ⓘ beside the box gives phrasing that works.
   · A concept may carry its own wording (e.g. one line kept from a busy box). Fine-tune's Wording shows and
     edits that concept's words; Save writes them into its recipe.
   · Fix: repainting every concept (a wording edit, Improve) now paints each with its own picture and words;
     v4.0.3 painted them all with the one in front.
   HARDCODING: HC-P-SSB8-11 ASK_MODEL 'claude-sonnet-4-5' (as ta-rte), ASK_MAX 3 concepts, the hint lines.
   ── v4.0.4 (11 Nov 2026, S8) ── PICTURES KEEP THEIR SHAPE
   · A cut piece shown in the Pictures tiles (Read and Fine-tune) keeps the shape it was cut in: the tile
     fits the whole picture inside it instead of stretching it to the tile. The piece saved to MEDIA was
     already the exact cut (no change there).
   ── v4.0.3 (11 Nov 2026, S8) ── CONCEPTS PER PICTURE, ELEMENTS, CORNERS, IMPROVE (Jeff's rulings)
   · "Directions" are now "concepts" everywhere.
   · Read: the pool's pictures are larger and tickable; one is ticked to start (the photo found, or the
     piece you marked last). Pick makes concepts for every ticked picture (the as-is concept once).
   · Pick watches its inputs (the ticked pictures, the wording, the sources): if they changed since the
     concepts were made, "Show the concepts" makes them again; any you kept stay, the rest are replaced.
   · Each concept keeps its own picture through Fine-tune and Save. Choosing another picture in
     Fine-tune's Picture group repaints the ad straight away.
   · Elements (was Layers) opens and closes like the other groups, in smaller type, with a divider and
     "The whole ad" heading above the groups. Wording keeps only the words (show or hide is in Elements);
     Colours keeps only the background (a piece's colour is in its toolbar).
   · A box made wider or taller keeps the size you dragged it to (the outline is the box, not the ink).
   · Photo and logo toolbars: corners Square · Rounded · Round (ix-ad-layouts v2.2.3, style.photo/logo.corner);
     Improve sends just that picture to the upscale Worker (submit/poll) and swaps the sharper one in,
     with Before / After; it is used in this job, and saved with the ad.
   · The customer's email is read from data-email (then data-business-email, data-contact-email).
   HARDCODING: HC-P-SSB8-10 IMPROVE_SCALE 2 and the 1.5 s poll, 3 min cap (as ta-converter HC-UPS-015).
   ── v4.0.2 (11 Nov 2026, S8) ── FROM TEST 4
   · Mark the photo (and the box on a PDF page or screenshot) shows the whole picture inside the screen,
     whatever its shape, so a box can be drawn round any part of it. No more cropped, scrolled picture.
   · The floating toolbar sits under the ad, never over it.
   · A worded piece's box can be made wider (right-edge handle) or taller (bottom-edge handle) so a line
     that wrapped gets room; the corner handle still scales the size. Kept inside the ad (ix-ad-layouts
     v2.2.2, sr.style[piece].dw / dh).
   · Fine-tune stays responsive: paints are coalesced (one at a time, the latest wins), a drag ends if the
     pointer leaves the window, and nothing is left half-dragged.
   ── v4.0.1 (11 Nov 2026, S8) ── THE CONTACT CHECK WRITES WHAT SCENARIO 114 READS
   · Checked against 114's blueprint (v1.5): it takes fieldData.phone → business-phone, fieldData.website →
     contact-website, fieldData.email → business-email. v4.0.0 sent other names, which 114 would have
     dropped (and Save would have stopped). The record's email is read from data-business-email.
   ── v4.0.0 (11 Nov 2026, S8) ── FLOW v6, PART 1: ONE POOL ON READ, CANVA-STYLE FINE-TUNE (canvas "Flow v6", ruled)
   · Read: no type to pick and no roles. Each source shows at its own proportions with the shape stated as
     a fact ("Tall, about 4 : 5 · the shape of a print ad"). The right column is the pool, label beside
     value with a hairline between rows: The look (colours sampled from the ads, the pictures found, Mark
     the photo) and The words (every line, every source's version). Read splits 55 / 45.
   · Contact check on Read: each phone number, website and email found is compared with the customer
     record; a mismatch offers "Use in the ad and update the customer" (written through Scenario 114 on
     Save, checked) or "Use in the ad only".
   · Fine-tune works on the ad itself: click a piece to select it; drag to move it; drag the corner handle
     to resize it; it snaps to the ad's centre, the 12 px safe margin and the other pieces' edges, with a
     guide line; nothing can be moved or sized off the ad. Arrow keys move 2 px (Shift 10 px); Delete hides;
     Esc lets go; ⌘Z / ⇧⌘Z undo and redo. A toolbar floats by the selected piece with only what fits it
     (font, size, colour for words; size and plate for the logo; zoom and fit for the photo; Hide, Reset).
   · The tools column: Undo / Redo / Reset all, Layers (every piece, select, show or hide, reset), then the
     whole-ad groups (Wording, Background and colours, Panels, Picture, Spacing, Borders and corners). The
     photo found in the sources is swapped in the Picture group.
   · Pasted screenshots are named "Screenshot pasted 9:17 am"; the tray card's picture is kept as a still
     copy so it always shows. The large Read picture keeps its proportions at every width.
   Part 2 (next): the read Worker returns where each piece sits and its colours and fonts; Pick's directions
   are then built only from the pool, the first being the source re-fitted. Part 3: Clean up (inpainting).
   HARDCODING: HC-P-SSB8-8 SNAP_PX 6 and SAFE_PX 12 (display/design px); HC-P-SSB8-9 the toolbar's offset.
   ── v3.1.1 (10 Nov 2026, S8) ── FROM TEST 3
   · A picked tile shows its tick (the page painted the tick box white). The tray is taller and shows each
     source as a picture; a paste or a dropped file says so (toast) and its tray card flashes.
   · Each source on Read has a role: Design (the directions are modelled on it), Words and pieces (its
     wording and pieces are offered, its look is not used), or Leave out (ignored). The first source is
     Design until you choose; the others are Words and pieces. Each tab also says what the source is,
     judged from its own proportions, and it is never forced into the shape being made.
   · Read and Fine-tune split the panel 60 / 40; the right-hand column's type is 2 px smaller throughout.
   · The click target over each piece is the box it was drawn in (ix-ad-layouts v2.2.0), so the logo's
     outline matches the logo at any size. Position has ← → as well as ↑ ↓ (sr.style[piece].dx).
   ── v3.1.0 (10 Nov 2026, S8) ── FROM WHAT: DESIGN A, SEVERAL SOURCES (Jeff's rulings)
   · From what is five chips (Print issue, Saved ads, Saved pieces, Upload or paste, Scratch), each with
     its count and an ⓘ that says what it is. The chip in front opens one fixed-height strip of same-size
     tiles that scrolls sideways (Upload or paste opens the drop/paste zone). Everything picked, from any
     chip, collects in the tray below with a × to drop it. Pick as many sources as you like.
   · Read shows every source, one tab each: the source in full and what was found in it. Nothing wins on
     Read. Each tab reads when it is first opened (a PDF page or screenshot asks for its box then).
     "Use this design" on a tab marks the source the directions are modelled on (the first one until
     you choose); the others still feed in.
   · What every read found is pooled: every photo and piece goes into one tray; where sources give a
     line different words, Fine-tune's Wording offers each version ("From: …") beside the field.
   · The shared panel is a tick list: which pieces sit on it (Jeff ruled 2: yes). Needs ix-ad-layouts
     v2.1.0 (sr.shared.slots).
   HARDCODING: HC-P-SSB8-7 SRC_CHIPS, the five chip names and their ⓘ descriptions.
   ── v3.0.1 (10 Nov 2026, S8) ── FROM TEST 2 AND JEFF'S NOTES A, B, D, F, G
   · A: the customer line above the steps is gone; the tab names the job.
   · B: a job's note (the slot note, the send-back words) shows on Start under Who.
   · D: "The drafts will use" shows only what the customer record holds. With no fonts on the record it
     says so: the directions use the platform pair and Fine-tune sets a font for each piece. No pair picker.
   · F: once a job is open the Working on column folds to a narrow tab (with the job count); click it to
     open the list again; picking a job folds it.
   · G: Fine-tune's tools column is wider (400 px) with smaller type; the stage has less padding.
   · Test 2, step 7: the T-A page's own .open class drew a dashed arc and pushed the open group to the
     right; the group now uses am-accopen. Every wording line has a Show tick: off hides it on this ad,
     on adds a line the layout does not carry (at the layout's spot for it).
   · Test 2, step 9: "Make the sidebar next" now opens Start with the sidebar picked and a note: it is
     made from the banner just saved; the wording, photo and logo carry over, and Read shows that banner.
   ── v3.0.0 (9 Nov 2026, S8) ── FIVE STEPS: START · READ · PICK · FINE-TUNE · SAVE (canvas "Flow v5", ruled)
   · Start: a shape must be picked every time (a job no longer pre-picks one); "The drafts will use"
     is back on Start, where the default font pair is chosen.
   · Read: the ad as it is, large; beside it "What we found": the wording as read, the logo, the photo
     found (with Mark the photo) and Read as. Nothing else to set.
   · Pick: a few directions that differ in kind, large, each with "Keep as it is" and "Fine-tune this".
     Same type: the ad as it is (with a band); photo with words; photo behind on one white panel;
     words and logo on the accent with a frame; the headline on its own panel. A source with no photo
     gets the worded directions only.
   · Fine-tune: the one ad at full size and one tools column, one group open at a time, in this order:
     Wording, Colours (background and every worded piece), Type (font and size for every worded piece),
     Spacing and alignment, Picture (crop, arrangement, behind with a strength), Panels (per piece and
     one shared panel), Logo, Borders and corners. A changed group shows a gold dot and a cancel link.
     Clicking a piece on the stage still opens that piece's own tools.
   · Save: every kept ad at full size before Save; afterwards "Make the <other shape> next" keeps the
     customer, the source and the read.
   Needs ix-ad-layouts v2.0.0.
   HARDCODING: HC-P-SSB8-5 the direction set (which layouts make the directions, and their settings) in
     directionsFor(); HC-P-SSB8-6 the shared panel and photo-behind defaults (white panel, strength 0.75),
     a border of 3 px for the framed direction.
   ── v2.8.4 (9 Nov 2026, S8) ── READ SHOWS WHAT WAS FOUND; MAKE EDITS THE WORDING
   · Jeff: Read had become a pre-Make edit screen. Read now shows each wording line as read, with
     where it came from, and nothing to type into. Picking the photo, Mark the photo, Read as and the
     starting font pair stay on Read (they are about reading the ad and the customer's record).
   · Make's Wording group carries every line (all nine), each with a gold border while changed and a
     cancel link back to the wording Make opened with. An edit there changes every proposal; a
     piece clicked on the stage still edits that proposal only. The headline chooser is now
     "Leads the ad" (which line the layouts treat as the headline).
   · A line changed on Make shows "Edited on Make" when you go back to Read.
   ── v2.8.3 (9 Nov 2026, S8) ── THE SHAPE STAYS CHANGEABLE; START TIDIED
   · Jeff, Test 1: going back to Start and picking Banner after Sidebar seemed locked. Picking a shape
     wiped the source choice, so Read the ad greyed out. Now a shape change keeps the source, the read
     wording and everything found; only the proposals are remade in the new shape. When proposals are
     already kept, it asks first: "Change to banner? Your N kept sidebars will be dropped."
   · The job line (customer · making a … · starting from …) sits above the step strip, on every step.
   · Read the ad, pressed again with the same customer and source, goes straight back to Read: no
     second read, so wording edits and marked pieces stay.
   · Start has no "The drafts will use" column (nothing to decide there yet).
   · Step numbers and the Who / Which shape / From what headings, and the Read labels, take a clay
     accent (#B5651D) so they stand apart from the filled-in values. Gold stays unsaved, blue selected.
   HARDCODING: none new (the clay is a design value in the CSS).
   ── v2.8.2 (9 Nov 2026, S8) ── A NOTE JOB BRINGS ITS CUSTOMER
   · Jeff: picking a job from the list must not ask for the customer. A slot note ("SENIOR CARE
     AUTHORITY", "GRAZE CRAZE!") is matched to a customer: the same name first (case, spaces and
     punctuation ignored), then the one customer whose name starts with the note's words ("Senior Care
     Authority - Northern & Central New Jersey"). Only a single match is taken; two or more, or none,
     and Start asks as before.
   ── v2.8.1 (8 Nov 2026, S8) ── FIXES FROM TEST 1 ON SENIOR CARE AUTHORITY
   · The source ad IS the whole-ad picture. v2.7.1 took it only from a read piece covering 80 % of the
     ad; the read of the SCA banner returned none, so "The ad · Read as" never showed and no as-is
     proposal could be made. Now, with no such piece, the source picture itself is the whole ad.
   · Job cards and group heads use prefixed kind classes (am-k-sent, am-k-needed, am-k-note): the T-A
     page has its own .note class, which centred the Note only head, hid its count and marked the card.
   · Group heads and their wrapper sit on the column's ground (the page painted them white).
   · The job line drops a part that only repeats the customer's name (a note reading the name, a
     version named after the customer).
   · Text links (Mark the photo, Change customer) keep Ad Maker's own type; the page's link style made
     them large serif.
   ── v2.8.0 (8 Nov 2026, S8) ── THE FRAME: JOB LIST BESIDE ONE JOB PANEL, OPEN JOBS AS TABS
   Built to the canvas artboard "Frame v3" (Jeff: "excellent"; tabs as drawn; ask before closing unsaved).
   · Working on is the left column on its own warm surface, its head level with the job panel's top:
     "+ New ad" in the head, then every job (Sent back, Ad needed, Note only). An open job's card says
     "Open · <step>", with a gold dot when it has unsaved changes. The picked job is ringed blue.
   · The job panel (white, raised, hairline) holds, top to bottom: the open jobs as tabs (fixed 230 px,
     gold dot when unsaved, × to close), the Start · Read · Make · Save strip for that job only, a job
     line (customer, the job, any send-back words), the work and its column, and the save bar.
   · Several jobs at once: each open job keeps its own step, wording, proposals, kept set and edits;
     switching tabs loses nothing. The page-wide lists (Needs action, the ADS list, MEDIA) are shared.
     A tab cannot be switched or closed while its job is reading, painting or saving (it would lose
     the answer); a toast says so.
   · Closing a job with unsaved changes asks first (ix-modals): "Close without saving?", naming what
     would be lost; "Keep working" or "Close without saving". Cancel on Start and Cancel on a fix
     close the job outright, as before.
   · Kept for Save moves from the left column to the foot of the Make work area.
   HARDCODING: none new (tab width and surface colours are design values in the CSS).
   ── v2.7.1 (8 Nov 2026, S8) ── AS-IS BY AD TYPE (Jeff's ruling), THE PHOTO INSIDE THE AD
   · The source has a type: Banner, Sidebar, Splash, Print ad or Something else. A version on file
     knows it (its ADS shape); a PDF page is a print ad; a dropped picture or a screenshot is judged
     from its proportions against TA_CONFIG.elementTypes.ads. Read shows it in "The ad" row
     ("Read as") with a dropdown and a cancel link; a change shows gold until cancelled.
   · Same type as the shape being made (a banner from a banner): the ad is proposed as itself first.
     "With a band" comes in up to three ground colours (brand main, brand accent, the colour round the
     ad's edge), then "As it is" and "Filled" once each, then the layouts.
     "As it is" is not varied: a same-type ad fills its space, so its ground barely shows.
   · Another type (a banner into a sidebar, a print ad into anything): the ad is the brief. No as-is
     proposals; the layouts are made from its words, logo, colours and the photo found inside it.
   · The photo found inside the ad (the biggest piece that is not the whole ad, a photo before a
     graphic) feeds the photo layouts by default, for either type. A piece marked by hand, or one
     picked from the found pieces, takes its place as before.
   · The whole-ad picture is kept apart (S.whole) and travels to the engine as input.asIs; the
     recipe of a saved row records the picture that row was painted from. Needs ix-ad-layouts v1.5.1.
   HARDCODING: HC-P-SSB8-1 SRC_TYPES, the five source types and their words; HC-P-SSB8-2
     TYPE_GUESS_TOL 1.3, how far a picture's proportions may be from the nearest ad shape before it
     is judged "Something else"; HC-P-SSB8-3 AS_IS_GROUNDS 3, the most ground colours offered.
   ── v2.7.0 (8 Nov 2026) ── TOOLS FOLLOW THE ELEMENT + BUSINESS NAME + ADD ANY FIELD + VERTICAL BG2 + AS-IS
   · Make: nothing selected = the proposal's tools (wording, add a piece, backgrounds, font pair,
     arrangement, sizes). Click a piece on the stage = that piece's tools only (type and colour,
     size, position, its wording; the logo gets the plate switch). Click the picture's empty ground,
     or "proposal tools", to go back. Needs ix-ad-layouts v1.5.0.
   · Business name is a wording slot, filled from the customer ("From the customer").
   · "Add to this proposal": every slot with words that the layout does not draw (business name,
     second headline, website, small print). Adding places it at the layout's default spot; it then
     moves and styles like any text. "Remove" takes it off again.
   · Two backgrounds: the second panel can sit top or bottom as well as left or right; the split
     drags vertically then.
   · A source picture that is the whole ad (the Worker's whole-ad case) is proposed as itself first:
     As it is, Filled, With a band. The layout proposals follow. "Use it" as a photo still works.
   ── v2.6.0 (8 Nov 2026) ── PIECES CART + SAVED PIECES AS A SOURCE
   · Read: a "Pieces" section on the right lists every piece you cut (thumb,
     size, state, drop). The bar gains "Save N pieces as media": writes those
     MEDIA rows (Uploadcare + Scenario B Route 4, customer on the payload)
     and stays on Read. Pieces left unsaved are written by the end Save.
     The v2.5.0 tick is gone.
   · Start: the "An ad already on file" tile also lists the customer's saved
     pieces (MEDIA rows that reference the customer; read from ix-asset-list
     v1.2.0 /list?type=media). Pick one → Read opens with that picture as the
     photo and the wording to type, like Scratch.
   ── v2.5.0 (8 Nov 2026) ── HARVEST: SHAPES, MANY MARKS, SAVE AS MEDIA
   · Mark view: Rectangle | Circle. Shift while dragging locks the box to a
     square (so Circle gives a true circle). Circle cuts to the ellipse
     inscribed in the box, transparent outside, and is tagged a graphic so
     the layouts fit it whole and never crop the round edge.
   · "Add this piece" adds the box as a found piece and keeps you on the
     picture (numbered outlines show what you have cut); "Done" returns.
     The last piece added is the one in use; pick another from the tiles.
   · One tick under Photo: "Save the marked pieces to the customer's media".
     On Save each marked piece is uploaded and recorded as a MEDIA row via
     Scenario B Route 4 with customerId / customerName in the payload.
   · The ADS rows' MEDIA calls also carry customerId / customerName now.
   ── v2.4.0 (8 Nov 2026) ── MARK THE PHOTO + FOUND PIECES
   · The Photo entry on the Read step offers every picture the Worker found
     as a small tile (pick one by eye; the biggest is taken by default), and
     a "Mark the photo" link: the ad opens at full size in the centre, the
     same drag box as the crop step, and the box becomes the photo, cut from
     the source at its own pixels. "put it back" restores what was found.
   · One photo per job, as before: it feeds every proposal. Scratch has no
     source, so no link; a version job marks on its saved picture.
   ── v2.3.0 (8 Nov 2026) ── PASTE A SCREENSHOT + MATCH BY ID
   · Fourth source on Start: "Paste a screenshot". Copy an ad off any screen,
     press ⌘V / Ctrl+V while the tile is picked (or drop/click as for a file).
     A pasted picture always goes through the box step next, because a
     screenshot carries what was round the ad; "Use the whole picture" if
     not. Same Uploadcare path and sharpness check as a dropped file.
   · Needs-action: a placed ad slot is matched to the board's customer by
     id first (asset.customerId / asset.customer.id against customers[].id),
     then by a normalised name (case, spaces, punctuation ignored); the
     board customer is then matched to CLIENTS by id first, name second.
   · Source tiles reordered: file, paste, on file, scratch; the print issue
     (coming) sits last.
     Held-for notes use the same normalised name. Fixes a customer missing
     from the list when the slot's customer string and the board name differ.
   ── v2.2.1 (8 Nov 2026) ── a found picture covering ≥ WHOLE_AD_SHARE of the
   source is the ad itself (a picture-only saved ad, read back): left out by
   default, named as such on the right, so SP/SQ don't fit the old banner
   inside the new sidebar. HC-P-SSB7-9: WHOLE_AD_SHARE = 0.8.
   ── v1.5.2 · SS-Fork B · Creative S7 (7 Nov 2026) ──
   Dark-slot tile is white only once the file is confirmed dark; unknown or
   light files sit on a grey checker so a white logo can be seen. Swap offer
   is one line. The /logo failure is logged to the console once per file.
   ── v1.5.1 · SS-Fork B · Creative S7 (7 Nov 2026, Read screen redo) ──
   The Read screen's right column held two 260px tiles in a 320px column
   (the page side-scrolled; everything beneath inherited the half-width
   lane) and a second logo picker under the first. Now: one logo control
   (readLogoPicker) in a 340px column, the customer's two files side by
   side inside option 1, the print cut as option 2. Selected = blue; gold
   only for a choice that writes to the customer on Save (Replace the
   file). Failure copy in plain words (the Worker's error is a title
   attribute). CMS field names out of the labels. The how-it-was-read note
   sits under the source. placeBar() sizes the panel to the viewport so the
   fixed save bar never covers a column. Back link is grey, not gold.
   Companion CSS ta-admaker-v1.5.0.css.
   ── v1.4.0 · SS-Fork B · Creative S6 (7 Nov 2026, two logos) ──
   Needs ix-ad-layouts v1.2.0. A customer has a dark logo (Logo Link,
   for light panels) and a light logo (Logo Link Light, for dark
   panels). Ad Maker reads both, shows both on Start and Read on the
   swatch they are meant for, tells you the tone of each file and when
   Logo Link holds a light file (with a one-click swap, saved to the
   customer on Save if ticked), and Fine-tune's Logo piece gets a
   Which file control: Auto / Dark / Light, kept in the recipe.
   Companion CSS ta-admaker-v1.5.0.css.
   ── v1.3.0 · SS-Fork B · Creative S6 (7 Nov 2026, Start screen) ──
   Start rebuilt to the ruled sequence: who → how to start → what the
   drafts will use. One customer line, large, with Change customer and
   a job pill; the plan note to the right. Start from is four equal
   full-width tiles with plain names; the versions list lives inside
   the "ad already on file" tile. Logo, colours and fonts drop to a
   compact strip. Gold is reserved for changed-and-unsaved; the chosen
   queue card, tile and version use the blue stage border.
   Companion CSS ta-admaker-v1.5.0.css.
   v1.3.2: piece overlays transparent (the page paints divs white);
   the stage has a fixed minimum height so the picture never leaves it.
   v1.3.1: selected-state rules (queue card, start tile, version row,
   shortlist card) carry the section.publisher-wrapper prefix so they
   outrank the base rules; tile copy forced to the body font. (v1.2.1's am-swb rename kept.)
   ── v1.2.0 · SS-Fork B · Creative S6 (7 Nov 2026, Fine-tune v2) ──
   Needs ix-ad-layouts v1.1.0 (recipe v2). Click a piece on the stage to
   select it; Type and colour group per piece: any Google font, weight,
   size, colour (ad and brand swatches, picker, hex), nudge 2px steps,
   show/hide, button fill. Layout group: background, logo plate. Saved
   screen: Approve & make current per version (G approveAd, then 114).
   No print ad pre-fills website and phone from the customer. Read step
   shows a length count per line. Companion CSS ta-admaker-v1.5.0.css.
   v1.3.2: piece overlays transparent (the page paints divs white);
   the stage has a fixed minimum height so the picture never leaves it.
   v1.3.1: selected-state rules (queue card, start tile, version row,
   shortlist card) carry the section.publisher-wrapper prefix so they
   outrank the base rules; tile copy forced to the body font.
   v1.2.1: the colour-swatch buttons were classed am-sw, which the Start
   screen already uses for its brand-colour row; renamed am-swb.
   ── v1.1.0 · SS-Fork B · Creative S6 (7 Nov 2026, Jeff's rulings) ──
   Fine-tune rebuilt to the settled three-zone frame: shortlist (what to
   work on) · stage (one ad at 100%, chosen by its shortlist card) ·
   controls (Wording · Picture · Sizes). Checks are a count row with the
   list under the stage. The shortlist gate takes either shape; Save
   writes only ticked shapes and never touches an unticked banner.
   Save-step lines name the shape and version, with one header count.
   Start screen labels versions "Made in Ad Maker" / "Picture only".
   Companion CSS is ta-admaker-v1.2.0.css.
   ── v1.0.2 · SS-Fork B · Creative S6 (6 Nov 2026, first live test) ──
   Three defects from the live Start screen: the colour swatch covered the
   placeholder (inline padding beat the stylesheet); "Transparent file" now
   tests the pixels (alpha), not that a file exists; the save bar is fixed
   to the bottom of the viewport, z-index 1000, per the new UX-031.
   Companion CSS is now ta-admaker-v1.0.1.css.
   ── v1.0.1 · SS-Fork B · Creative S5 (6 Nov 2026, Jeff's rulings) ──
   v1.0.0 was never deployed; v1.0.1 replaces it.
     1 · NO PAIRING. Each ticked banner and each ticked sidebar saves as
         its OWN ADS version row (add-type Banner Ad or Sidebar Ad), named
         <Customer> · <Month Year>, v2, v3 … across both shapes. Shapes are
         made together because a banner needs a sidebar, but they are
         stored apart; the publisher and the advertiser look at banners
         and sidebars as two lists, and approval makes one of each
         current. A later TITLES-ADMIN setting may say a title wants its
         banner and sidebar to travel as a pair; nothing here assumes it.
     2 · AD NEEDED READS OBLIGATIONS FIRST. ix-sales GET /obligations?
         publisher=&title= (Memberstack login, as client-manager reads
         /sales): every Open obligation marked noCreative (the customer
         has no ad of that shape and the send is inside the title's
         lead) is an Ad needed item, due month first. Held-for slot
         notes from the unreleased plans then ADD the slot to the item
         for that customer and shape, or make an item of their own when
         no obligation names it. A sidebar is still inferred from a
         placed banner whose customer has no current sidebar.
     3 · Scenario 104 v3.6 contract: assetType 'ad', addType (the ADS
         add-type option id for the shape, read live), bannerImageSrc /
         sidebarImageSrc (the Uploadcare URL) beside the MEDIA ids,
         reformatRecipe, bannerApproval / sidebarApproval, and the row
         echoed as fieldData.

   ── v1.0.0 · SS-Fork B · Creative S5 (6 Nov 2026) ──
   SCREENS (header steps: Customer · Read · Drafts · Fine-tune · Save)
     1 Start      Needs action (left): Sent back, Ad needed, Note only,
                  nearest send date first. Right side empty until an item
                  is clicked or New creative. Customer first; then logo,
                  brand colours (or Needs you with two boxes), fonts and
                  versions; then the four ways to start.
     2 Read       A dropped PDF page is shown whole and Jeff draws the box
                  round the ad (or takes the whole page). ix-adreformat
                  v1.3.0 reads it with the PDF text (IxPdfPager.text) when
                  there is one. The check step: seven wording lines (gold
                  border and own cancel link when edited), the logo choice
                  (customer's file or print cut; print cut asks this
                  version only / replace the customer's file; no file →
                  print cut flagged "Check it" with a tick to save it), the
                  photo (Use it / Leave it out, sharpness per shape), the
                  fonts (the customer's, or 6 pairs with a tick to save the
                  pick), and the colours.
     3 Drafts     IxAdLayouts.choose then paint. Banners and sidebars are
                  shortlisted SEPARATELY (gold tick). Checks every draft
                  shares show once above the grid; the left-out line too.
     4 Fine-tune  Shortlist on the left (banners above sidebars), the shape
                  being edited in the middle, controls on the right: drag
                  the photo and Zoom, headline choice, text fields, size
                  sliders 70% to 140%. Checks update live. Jeff ticks 1 to
                  3 of each shape to save.
     5 Save       One ADS row per ticked shape (v1.0.1). Each row: paint at 2× →
                  Uploadcare → MEDIA (Scenario B Route 4) → ADS row with the
                  recipe (Scenario 104) → then customer writes once
                  (Scenario 114). Every step shows as it runs. Every write
                  is checked against its echo (TOAST-TRUTH).
     Fix          Opens the sent-back ADS row from its recipe, shows only
                  the returned shape, Save = "Replace banner/sidebar":
                  Scenario G action updateAd replaces that shape's link,
                  the recipe, and resets only its approval to Pending.

   DATA
     Customers      .customers-wrapper[data-item] (the page's hidden list):
                    data-id, data-name, data-logo-link, data-logo-link-light,
                    data-brand-color-main, data-brand-color-accent,
                    data-brand-font-heading, data-brand-font-body,
                    data-business-website. A missing ATTRIBUTE (not a
                    missing value) is reported, never guessed round.
     Ad needed      Data Worker /plans?titleAdminId= then /plan-board?planId=
                    for every unreleased, unlocked plan: slot notes
                    "Held for <Customer>" (banner), and banner slots whose
                    customer has no current sidebar (customers[].noSidebar).
     Sent back      ix-asset-list /list?type=ad&full=reformat-recipe: rows
                    whose shape approval reads the "Sent back" choice.
     Versions       the same list, per customer, newest first.
   NEEDS  TA_CONFIG: taItemId, titleSlug, adReformatWorker,
          objectIsolatorWorker, assetListUrl, planBoard or planList,
          makeConditioner (B), makeCreateAssets (104), makeUpdateCustomer
          (114), makeStudio (G), uploadcarePublicKey, elementTypes.ads.
          salesUrl (ix-sales, Memberstack login on the page).
          Scenario 104 v3.6 (addType, reformatRecipe, the approvals, echo).

   HARDCODING (provisional ids; the doc-maintenance chat numbers them)
     HC-P-SSB-8   Ad needed shapes come from TA_CONFIG.elementTypes.ads
                  (id → label). Resolved here.
     HC-P-SSB4-4  FONT_PAIRS: the six pairs offered when a customer has no
                  brand fonts. One place.
     HC-P-SSB5-6  HELD_RX: Ad needed parses the slot-note words "Held for
                  <Customer> · no <shape> yet" that ipp-revenue v1.7.4 writes
                  (HC-P-RV74-2). Fix: a structured held-for field.
     HC-P-SSB5-7  APPROVAL_WORDS: the ADS approval choices read by name,
                  Pending / Sent back / Approved (TA_CONFIG.adApprovalWords
                  overrides). Same class as HC-P-CM124-2.
     HC-P-SSB5-8  Scenario 104 payload keys (adName, customerId, customerName,
                  bannerImageMediaId, sidebarImageMediaId, reformatRecipe,
                  bannerApproval, sidebarApproval, titleAdminId) and the
                  Scenario G action "updateAd" with ADS camel keys.
     HC-P-SSB5-9  W: every word on the surface, one place.
     HC-P-SSB5-10 SOURCE_MAX 1600: the longest side of the picture sent to
                  the read Worker; READ_JPEG 0.92.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var VERSION = '4.13.9', CSS_FILE = 'ta-admaker-v4.12.25.css';
  var NEEDS = 'needs ix-canva v0.3.6 or later · ix-sales v1.3.52 or later · ix-task-list v1.0.0 · ix-members v1.1.1 or later · ix-approval-mail v1.0.4 or later · ix-ai-assist v1.0.0 · ix-save-rail v1.0.3 · ix-ad-thumb v1.0.3 · extract-client v1.4.5 or later · Scenario 104 v3.21 or later';   // HC-P-AMS3-12   // v4.11.0: the Ads tab and the Canva screens
  var BOARD_RETRY_MS = [6000, 12000];   // v4.10.5, HC-P-AM105-1: waits before asking again for a board Webflow refused (429)
  var RB_GROW1 = 1.5, RB_GROWN = 1.25, RB_GROWW = 1.08, BASE_KEEP = 15;   // HC-P-SSB8-26
  var ADVICE_BIGGER = 1.25;   // HC-P-SSB8-25
  var PHONE_W = 343, PHONE_MIN_PX = 9, CHECK_MODEL = 'claude-sonnet-5-5';   // v4.12.46: claude-sonnet-4-5 retired 30 Nov 2026   // HC-P-SSB8-22
  var TILE_ROLES = [['headline', 'Headline'], ['headline2', 'Second headline'], ['supporting', 'Supporting line'], ['button', 'Call to action'], ['phone', 'Phone'], ['website', 'Website'], ['small_print', 'Small print'], ['business', 'Business name'], ['none', 'Not used']], TILE_MULTI = { supporting: 1, none: 1 };   // HC-P-SSB8-23
  var TILE_FONTS = 'https://fonts.googleapis.com/css2?family=Sen:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600&display=swap';   // HC-P-SSB8-24
  var SUGGEST_WORDS = 14, SUGGEST_PX = 11, LARGER_STEP = 1.5;   // HC-P-SSB8-13
  var ASK_MODEL = 'claude-sonnet-5-5', ASK_MAX = 3;   // v4.12.46: claude-sonnet-4-5 retired   // HC-P-SSB8-11
  var ASK_HINTS = ['Keep the photo and the logo; drop the busy box; use only its first line.', 'Use the darkest colour as the background and the brightest for the button.', 'Make the phone bigger and put the headline on a white panel.', 'Only the headline, the phone and the website \u2014 nothing else.', 'Round photo, logo top left, words on the right.', 'Resize only: keep this ad as it is and fit it to the new shape (best once the reader finds where each piece sits).'];
  var IMPROVE_SCALE = 2, IMPROVE_POLL_MS = 1500, IMPROVE_CAP_MS = 180000;   // HC-P-SSB8-10
  var SNAP_PX = 6, SAFE_PX = 12;   // HC-P-SSB8-8
  var FILE = 'ta-admaker-v' + VERSION + '.js';
  var MOUNT_ID = 'std-admaker-mount';
  var PANEL = '[data-std-panel-body="admaker"]';

  function CFG() { return window.TA_CONFIG || {}; }
  function log() { try { console.log.apply(console, ['[AdMaker v' + VERSION + ']'].concat([].slice.call(arguments))); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  // ── Platform constants ───────────────────────────────────────
  var FONT_PAIRS = [                                                   // HC-P-SSB4-4
    { id: 'playfair-dmsans', head: 'Playfair Display', headWeight: 700, body: 'DM Sans' },
    { id: 'fraunces-worksans', head: 'Fraunces', headWeight: 700, body: 'Work Sans' },
    { id: 'manrope', head: 'Manrope', headWeight: 800, body: 'Manrope' },
    { id: 'bebas-inter', head: 'Bebas Neue', headWeight: 400, body: 'Inter' },
    { id: 'dmserif-nunito', head: 'DM Serif Display', headWeight: 400, body: 'Nunito' },
    { id: 'poppins', head: 'Poppins', headWeight: 700, body: 'Poppins' }
  ];
  var HELD_RX = /^Held for\s+(.+?)\s*(?:\u00b7|-|\u2013|\u2014)\s*no\s+(banner|sidebar|splash|text ad)\s+yet/i;   // HC-P-SSB5-6
  var APPROVAL_WORDS = Object.assign({ pending: 'Pending', sentBack: 'Sent back', approved: 'Approved' }, CFG().adApprovalWords || {});   // HC-P-SSB5-7
  var SHAPE_SLUG = { banner: { link: 'banner-ad-link', approval: 'banner-approval' }, sidebar: { link: 'sidebar-ad-link', approval: 'sidebar-approval' },
                     splash: { link: 'splash-ad-link--get', approval: 'splash-approval' }, text: { link: 'short-text', approval: 'text-ad-approval' } };
  function picOf(fd, sh) {   // v4.12.8: ADS img-main first (Image Links S4), then the shape's old field; a text ad's words as before
    fd = fd || {}; var old = SHAPE_SLUG[sh] ? String(fd[SHAPE_SLUG[sh].link] || '').trim() : '';
    if (sh === 'text') return old;
    return String(fd['img-main'] || '').trim() || old;
  }
  function shapePic(fd, sh) {   // v4.12.8: the row's picture for this shape: its old field, or img-main when the row's Ad Type is this shape
    fd = fd || {}; var old = String(fd[SHAPE_SLUG[sh].link] || '').trim(), t = adShapeOf(fd);
    return t === sh ? picOf(fd, sh) : old;
  }
  function ucId(u) { var m = String(u || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i); return m ? m[0].toLowerCase() : String(u || '').trim(); }
  function sameFile(a, b) { return !!a && !!b && ucId(a) === ucId(b); }   // v4.12.8: the same Uploadcare file, however the link is written
  var SOURCE_MAX = 1600, READ_JPEG = 0.92;                             // HC-P-SSB5-10
  var SLOTS = [['headline', 'Headline'], ['headline2', 'Second headline'], ['supporting', 'Supporting line'], ['button', 'Button'], ['phone', 'Phone'], ['website', 'Website'], ['small_print', 'Small print'], ['business', 'Business name']];   // v2.7.0: + business
  var PIECES = [['logo', 'Logo'], ['headline', 'Headline'], ['supporting', 'Supporting line'], ['button', 'Button'], ['phone', 'Phone']];
  var MAX_SAVE = 3;
  // v1.2.0 · the pieces a layout can carry and their stage names
  var PIECE_WORDS = { logo: 'Logo', headline: 'Headline', headline2: 'Second headline', supporting: 'Supporting line', button: 'Button', phone: 'Phone', website: 'Website', small_print: 'Small print', business: 'Business name' };
  // v1.2.0 · a starting list for the font box; any Google family can be typed (HC-P-SSB7-3)
  var FONT_LIST = ['Manrope', 'Inter', 'DM Sans', 'Work Sans', 'Montserrat', 'Poppins', 'Raleway', 'Nunito', 'Lato', 'Open Sans', 'Roboto', 'Source Sans 3', 'Oswald', 'Bebas Neue', 'Anton', 'Playfair Display', 'Fraunces', 'Lora', 'Merriweather', 'Libre Baskerville', 'EB Garamond', 'Cormorant Garamond', 'DM Serif Display', 'Abril Fatface', 'Pacifico', 'Caveat', 'Dancing Script'];
  var INK = '#1E2A3A', WHITE = '#FFFFFF';
  var KIT_MORE = 0.04;
  var ADD_PIC_MAX = 2400, ADD_PIC_SHARP = 1;   // v4.8.0: a picture of your own is kept to 2400 px on its long side; upscaled when it has fewer than 2 px per px it fills on the ad (the ad paints at 2x)
  // v4.6.0 · the social icons: Font Awesome free brand icons (CC BY 4.0), each coloured with the network's own colour
  var SOCIAL_ICONS = {
    instagram: { label: 'Instagram', url: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/brands/instagram.svg', color: '#E4405F' },
    facebook: { label: 'Facebook', url: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/brands/facebook.svg', color: '#1877F2' },
    linkedin: { label: 'LinkedIn', url: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/brands/linkedin.svg', color: '#0A66C2' },
    tiktok: { label: 'TikTok', url: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/brands/tiktok.svg', color: '#000000' }
  };
  var BUTTON_WORDS = ['Call us', 'Visit our website', 'Order now', 'Book a consultation', 'Learn more'];   // v4.5.1: Show more widens a picture's cut by 4 % of the source ad per click
  var STEP_NAMES = ['Start', 'Read', 'Clean up', 'Pick', 'Fine-tune', 'Save'];   // v4.2.0                         // HC-P-SSB7-5
  var STEP_SUBS = ['Who, which shape, from what', 'The ad, and what we found', 'Optional: take out what you don\u2019t want', 'Concepts from what you kept', 'Make it yours', 'Final check, then save'];
  var SCREEN_STEP = { start: 1, read: 2, clean: 3, drafts: 4, make: 4, pick: 4, finetune: 5, tune: 5, save: 6, done: 6 };
  var STEP_SCREEN = { 1: 'start', 2: 'read', 3: 'clean', 4: 'pick', 5: 'finetune', 6: 'save' };
  var CARD_W = { banner: 340, sidebar: 232 };   // card width on the Make grid; the stage is 100%
  var PROPOSAL_MAX = 8, AD_COLOURS_MAX = 3;                                               // HC-P-SSB7-8
  var SRC_CHIPS = [   // v3.1.0 · HC-P-SSB8-7
    ['print', 'Print issue', 'A page of a print issue already taken in. This customer\u2019s own print ads come first.'],   // v4.12.43
    ['saved', 'Saved ads', 'This customer\u2019s ads already in inbxify: made in Ad Maker, or older pictures.'],
    ['pieces', 'Saved pieces', 'Photos and logos cut from ads and kept as media.'],
    ['upload', 'Upload or paste', 'A PDF, a JPG or a screenshot from outside inbxify.'],
    ['scratch', 'Scratch', 'No ad: type the wording; the logo and colours come from the customer.']
  ];
  // v4.12.78 · S11b: Start's look and parts (HC-P-AMS11B-2)
  var LOOK_CHIPS = [
    ['print', 'Print issue', 'A page of a print issue already taken in. This customer\u2019s own print ads come first.'],
    ['saved', 'Saved ads', 'This customer\u2019s ads already in inbxify: made in Ad Maker, or older pictures.'],
    ['upload', 'Upload or paste', 'A PDF, a JPG or a screenshot from outside inbxify.'],
    ['none', 'No look', 'No ad to follow. The logo, colours and parts come from the customer.']
  ];
  var HOW_TILES = [
    ['canva', 'Design it in Canva', 'Canva gets the parts, the words and a match sheet. You lay the ad out there.'],
    ['ideas', 'Give me ideas', 'Concepts from the look and the parts, in the customer\u2019s brand colours, fonts and logo. Banner and sidebar.'],
    ['finished', 'Use a finished ad', 'The picture is final: add the click link, check it, save.']   // v4.12.80
  ];
  // ── v4.12.80 · S12 B1 · THE FINISHED-AD PATH: Start · Picture · Check · Save (ruled 4 Dec, canvas AdFormIn §3) ──
  var FINISHED_READY = true, FIN_STEP_OF = { start: 1, picture: 2, check: 3, save: 4, done: 4 }, FIN_SCREEN = { 1: 'start', 2: 'picture', 3: 'check' };
  var FIN = { tol: 0.02 };   // HC-P-AMS12-1: the picture's proportions may differ from the shape's by 2%; it must be at least the shape's own size
  var FIN_WORDS = {   // HC-P-AMS12-2
    steps: ['Start', 'Picture', 'Check', 'Save'], subs: ['Who, which shape, how it’s made', 'The finished picture, where a click goes', 'The finished ad, on a phone', 'Then save'],
    startMsg: 'Using a finished {shape} · next, add the picture', startNext: 'Next: add the picture', startLine: 'The picture is used as it is: it is not opened in Canva. You add it on the next step.',
    head: 'The finished {shape}', sub: 'used as it is · it is not opened in Canva',
    drop: 'Drop the finished {shape} here', dropSub: 'or click here to choose a file', size: 'a {shape} is {sw} × {sh} px, or the same shape larger',
    linkH: 'Or paste a link to a picture already hosted', linkGo: 'Use this link', fromLink: 'Picture from a link',
    loading: 'Opening the picture…', replace: 'Use a different picture',
    fits: '{w} × {h} px · fits a {shape} ({sw} × {sh})',
    wrongShape: 'This picture is {w} × {h} px. A {shape} is {sw} × {sh} px, or the same shape larger (such as {sw2} × {sh2}). It is {off}% too {dir}, so it was not used. Make it the {shape}’s shape, then add it again.',
    tooSmall: 'This picture is {w} × {h} px, smaller than a {shape} ({sw} × {sh} px). It would look blurry, so it was not used. Add a larger one.',
    notPic: 'That file is not a picture. Add a PNG, JPG, WebP or GIF.', linkBad: 'That link did not open as a picture: {url}', linkNotWeb: 'Paste a link that starts with https://',
    noDims: 'TA_CONFIG has no size for the {shape} (elementTypes.ads), so the picture cannot be checked.',
    need: 'Add the finished picture to go on', needClick: 'Pick where a click goes to go on', ready: '<b>{name}</b> · {w} × {h} px · a click goes to {url}', next: 'Next: Check',
    checkSub: 'check it on a phone before Save', made: 'finished picture', clickLine: 'A click goes to <b>{url}</b>', clickChange: 'Change',
    stepUp: 'uploading the finished picture', stepUpLink: 'Uploadcare fetching the picture from its link', stepRow: 'ADS row “{name}”',
    askAbout: 'supplied as a finished picture (not made in Ad Maker or Canva)', nextNote: 'Making the {shape} after the {was} you just saved. Add its own finished picture on the next step.'
  };
  var UC_FROM_URL = { start: 'https://upload.uploadcare.com/from_url/', status: 'https://upload.uploadcare.com/from_url/status/?token=', pollMs: 1000, maxMs: 60000 };   // HC-P-AMS12-3
  function finMode() { return S.mode === 'finished' && S.shape !== 'text'; }
  function finCv() { return { fin: { name: '', from: '', link: '', linkTyped: '', type: '', w: 0, h: 0, loading: false, err: '' }, img: null, blob: null, what: null, fc: null, pages: null, existing: null, busy: false, err: '' }; }
  function finOf() { if (!S.canva || !S.canva.fin) S.canva = finCv(); return S.canva; }
  function finVerdict() {   // fits the shape picked now, or the words that say why not
    if (!S.shape) return { ok: false, msg: '' };   // v4.12.91: no shape yet (a caller gave a customer, not a shape)
    var cv = S.canva || {}, F = cv.fin || {}, d = shapeDims(S.shape), low = shapeLabel(S.shape).toLowerCase();
    if (!cv.img || !F.w || !F.h) return { ok: false, msg: '' };
    if (!d || !d.w || !d.h) return { ok: false, msg: fillW(FIN_WORDS.noDims, { shape: low }) };
    var o = { w: F.w, h: F.h, shape: low, sw: d.w, sh: d.h, sw2: d.w * 2, sh2: d.h * 2 }, off = (F.w / F.h) / (d.w / d.h) - 1;
    if (Math.abs(off) > FIN.tol) { o.off = Math.max(1, Math.round(Math.abs(off) * 100)); o.dir = off > 0 ? 'wide' : 'tall'; return { ok: false, msg: fillW(FIN_WORDS.wrongShape, o) }; }
    if (F.w < d.w) return { ok: false, msg: fillW(FIN_WORDS.tooSmall, o) };
    return { ok: true, msg: fillW(FIN_WORDS.fits, o) };
  }
  function finReady() { return finMode() && !!cust() && finVerdict().ok && !!S.click; }
  function finishedAdStart() {   // Start step 3's "Use a finished ad" (S11b's tile)
    finOf(); S.mode = 'finished'; render();
  }
  function finClickDefault() {   // empty = the customer's website, as ruled
    if (S.click) return; var w = clickChoices().filter(function (q) { return q.kind === 'website'; })[0]; if (w) S.click = asClick(w);
  }
  function finToPicture() { if (!cust() || !S.shape) return; finOf(); finClickDefault(); go('picture'); }
  function finPut(job, cv, im, o) {
    cv.img = im; cv.blob = o.blob || null; cv.fc = null; cv.pages = null;
    if (!job.shape && job.mode === 'finished') withS(job, function () { ['banner', 'sidebar', 'splash'].some(function (sh) { S.shape = sh; cv.img = im; cv.fin = { w: im.naturalWidth || im.width || 0, h: im.naturalHeight || im.height || 0 }; if (finVerdict().ok) return true; S.shape = ''; return false; }); });   // v4.12.84: no shape given: the one the picture fits
    cv.fin = { name: o.name || FIN_WORDS.fromLink, from: o.from, link: o.link || '', linkTyped: o.link || '', type: o.type || '', w: im.naturalWidth || im.width || 0, h: im.naturalHeight || im.height || 0, loading: false, err: '' };
    job.touched = true;
    if (job.screen === 'start' && job.mode === 'finished' && job.custId && job.shape) withS(job, function () { if (finVerdict().ok) { finClickDefault(); S.screen = 'picture'; } });   // v4.12.91: customer given, shape found: on to Picture
    render();
  }
  function finTake(file, name) {   // a dropped or chosen file
    var cv = finOf(), job = S; if (!file) return;
    if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type || '')) { cv.fin.err = FIN_WORDS.notPic; render(); return; }
    cv.fin.loading = true; cv.fin.err = ''; render();
    var im = new Image();
    im.onload = function () { finPut(job, cv, im, { from: 'file', name: name || file.name || 'picture', type: file.type, blob: file }); };
    im.onerror = function () { cv.fin.loading = false; cv.fin.err = FIN_WORDS.notPic; render(); };
    im.src = URL.createObjectURL(file);
  }
  function finLink(raw, given) {   // a link to a picture already hosted: measured here; Uploadcare fetches it at Save · v4.12.91: given = the caller's name for it
    var cv = finOf(), job = S, u = String(raw || '').trim();
    cv.fin.linkTyped = u;
    if (!/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(u)) { cv.fin.err = FIN_WORDS.linkNotWeb; render(); return; }
    cv.fin.loading = true; cv.fin.err = ''; render();
    var load = function (cors) { return new Promise(function (ok, bad) { var im = new Image(); if (cors) im.crossOrigin = 'anonymous'; im.onload = function () { ok(im); }; im.onerror = bad; im.src = u; }); };
    load(true).catch(function () { return load(false); }).then(function (im) {   // a host that refuses CORS still shows; only the second look cannot read it
      var last = ''; try { last = decodeURIComponent(new URL(u).pathname.split('/').filter(Boolean).pop() || ''); } catch (e) {}
      finPut(job, cv, im, { from: 'link', name: String(given || '').trim().replace(/-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, '') || (/\.[a-z0-9]{2,5}$/i.test(last) ? last : FIN_WORDS.fromLink), link: u });
    }, function () { cv.fin.loading = false; cv.fin.err = fillW(FIN_WORDS.linkBad, { url: u }); render(); });
  }
  function finFrom(p, name) {   // startFinished's picture: a File or Blob, a link, or { blob } / { url }
    if (!p) return;
    if (window.Blob && p instanceof Blob) { finTake(p, name || p.name); return; }
    if (typeof p === 'string') { finLink(p, name); return; }
    if (p.blob) { finTake(p.blob, p.name || name); return; }
    if (p.url) finLink(p.url, p.name || name);
  }
  function finClear() { var cv = finOf(); cv.img = null; cv.blob = null; cv.fc = null; cv.what = null; cv.fin = finCv().fin; render(); }
  function finWire() {   // the Picture step's drop zone and link box (after each render)
    var z = document.getElementById('am-findrop'), f = document.getElementById('am-finfile'), u = document.getElementById('am-finurl');
    if (z && f && !z.__fw) {
      z.__fw = 1;
      z.addEventListener('click', function (e) { if (e.target === f) return; f.click(); });
      z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } });
      f.addEventListener('change', function () { finTake(f.files && f.files[0]); });
      z.addEventListener('dragover', function (e) { e.preventDefault(); z.classList.add('over'); });
      z.addEventListener('dragleave', function () { z.classList.remove('over'); });
      z.addEventListener('drop', function (e) { e.preventDefault(); z.classList.remove('over'); var dt = e.dataTransfer || {}, fl = dt.files && dt.files[0];
        if (fl) { finTake(fl); return; } var lk = dt.getData ? (dt.getData('text/uri-list') || dt.getData('text/plain') || '').split('\n')[0] : ''; if (lk) finLink(lk); });   // a picture dragged from another web page arrives as its link
    }
    if (u && !u.__fw) { u.__fw = 1; u.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); finLink(u.value); } }); }
  }
  function vPicture() {
    var cv = finOf(), F = cv.fin, FW = FIN_WORDS, low = shapeLabel(S.shape).toLowerCase(), vd = finVerdict(), d = shapeDims(S.shape);
    var drop = '<div class="am-drop" id="am-findrop" tabindex="0" role="button"><div class="t"><b>' + esc(fillW(FW.drop, { shape: low })) + '</b> ' + esc(FW.dropSub) + (d ? ' · ' + esc(fillW(FW.size, { shape: low, sw: d.w, sh: d.h })) : '') + '</div><input type="file" id="am-finfile" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none"></div>';
    var link = '<div style="display:flex;gap:8px;align-items:center;margin-top:12px"><label for="am-finurl" class="am-srcl" style="white-space:nowrap;margin:0">' + esc(FW.linkH) + '</label><input class="am-inp" id="am-finurl" style="flex:1;min-width:0" placeholder="https://…" value="' + esc(F.linkTyped || '') + '">' + btn('finLink', FW.linkGo, 'secondary') + '</div>';
    var body;
    if (F.loading) body = '<div class="am-prog"><b>' + esc(FW.loading) + '</b><div class="bar"><i></i></div></div>';
    else if (cv.img && vd.ok) body = '<div class="am-card am-sum"><div class="am-fch"><b>' + esc(F.name) + '</b><span>' + esc(vd.msg) + '</span><a href="#" class="am-up" data-act="finClear">' + esc(FW.replace) + '</a></div><div class="pic" id="am-finpic"></div></div>';
    else body = (vd.msg ? '<div class="am-err">' + esc((F.name ? F.name + ': ' : '') + vd.msg) + '</div>' : '') + (F.err ? '<div class="am-err">' + esc(F.err) + '</div>' : '') + drop + link;
    later(function () { var b = document.getElementById('am-finpic'); if (!b || !cv.img) return; var i1 = new Image(); i1.src = cv.img.src; i1.alt = F.name || ''; i1.style.width = Math.min((d && d.w) || 700, 700) + 'px'; i1.style.maxWidth = '100%'; i1.style.display = 'block'; b.innerHTML = ''; b.appendChild(i1); });
    var msg = !(cv.img && vd.ok) ? FW.need : !S.click ? '<b' + (S.clickNudge ? ' class="am-bad"' : '') + '>' + FW.needClick + '</b>' : fillW(FW.ready, { name: esc(F.name), w: F.w, h: F.h, url: esc(S.click.url) });
    shell(colh(fillW(FW.head, { shape: low }), FW.sub) + body, barHTML(msg, ghost('back', W.back) + btn('finCheck', FW.next, 'primary', !finReady())), { right: clickCardHTML() });
  }
  function finGoCheck() { if (!finReady()) { if (finVerdict().ok && !S.click) clickNudge(); return; } var cv = finOf(); cv.fc = null; go('check'); }
  function uploadUrl(url, name) {   // Uploadcare fetches a hosted picture itself (no CORS needed)
    var pub = CFG().uploadcarePublicKey; if (!pub) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing.'));
    var fd = new FormData(); fd.append('pub_key', pub); fd.append('source_url', url); fd.append('store', '1'); if (name) fd.append('filename', name);
    var base = (CFG().uploadcareBase || 'https://ucarecdn.com').replace(/\/$/, ''), t0 = Date.now();
    var done = function (uuid) { if (!uuid) throw new Error('Uploadcare returned no file id.'); return { uuid: uuid, cdnUrl: base + '/' + uuid + '/' }; };
    return fetch(UC_FROM_URL.start, { method: 'POST', body: fd, ixLabel: 'Uploadcare' }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.type === 'file_info' && j.uuid) return done(j.uuid);
      if (!j || !j.token) throw new Error('Uploadcare did not take the link' + (j && (j.error || j.detail) ? ': ' + (j.error || j.detail) : '.'));
      var poll = function () { return new Promise(function (ok) { setTimeout(ok, UC_FROM_URL.pollMs); }).then(function () { return fetch(UC_FROM_URL.status + encodeURIComponent(j.token)).then(function (r) { return r.json(); }); }).then(function (s) {
        if (s && s.status === 'success') return done(s.uuid || s.file_id);
        if (s && (s.status === 'error' || s.status === 'unknown')) throw new Error('Uploadcare could not fetch the picture: ' + (s.error || s.status));
        if (Date.now() - t0 > UC_FROM_URL.maxMs) throw new Error('Uploadcare took more than ' + Math.round(UC_FROM_URL.maxMs / 1000) + ' seconds to fetch the picture.');
        return poll(); }); };
      return poll();
    });
  }
  function finExt() { var cv = S.canva || {}, F = cv.fin || {}, t = (cv.blob && cv.blob.type) || F.type || '', m = /(png|jpe?g|webp|gif)/i.exec(t) || /\.(png|jpe?g|webp|gif)(\?|$)/i.exec(F.link || ''); return m ? '.' + m[1].toLowerCase().replace('jpeg', 'jpg') : '.png'; }
  function finMime() { var e = finExt().slice(1); return 'image/' + (e === 'jpg' ? 'jpeg' : e); }
  function finUpload(fname) { var cv = S.canva || {}; return cv.blob ? upload(cv.blob, fname) : uploadUrl(cv.fin.link, fname); }
  // ── v4.12.84 · S12 build C: the other ways in ──
  var WAYIN_WORDS = { noMaker: 'Ad Maker did not open on this page.', noCust: 'This ad has no customer on its ADS row, so Ad Maker cannot open it. Set its customer first.', noAd: 'That ad is not on this page’s list of ads. Click Refresh on the Ads tab and try again.', readFail: 'The ads could not be read: {why}' };   // HC-P-AMS12-5
  function adsGo(then, custId) {   // the Ads tab with Ad Maker open and mounted; then() once the customer list (and custId) is there
    var lk = document.querySelector('.w-tab-link[data-w-tab="Ads"]'); if (lk) lk.click();
    setTimeout(function () {
      try { adsMount(); } catch (e) { log('adsGo mount', e); }
      A.tab = 'maker'; if (A.page !== 'tabs') { A.page = 'tabs'; try { adsRender(); } catch (e) { log('adsGo render', e); } }
      try { adsShowTab(); } catch (e) { log('adsGo tab', e); }
      var n = 0;
      (function wait() {
        var ok = mount();
        if (ok && (custId ? custById(custId) : CUST.length)) { then(); return; }
        if (n++ < 40) { setTimeout(wait, 150); return; }
        if (ok) then(); else toast(WAYIN_WORDS.noMaker, 'err');
      })();
    }, 0);
  }
  function newAd() { adsGo(function () { openJob({ id: 'new-' + (++newN), custId: '' }); }); }
  function isHouseAd(fd) { return !!(fd && (fd['house-kind'] || /^house/i.test(String(optName('add-type', fd['add-type']) || '')))); }
  function openAd(adId) {   // Asset Workbench → Edit, Asset Library → Edit: a saved ad, on Check, as Finish this ad
    var go = function () {
      var it = (S.ads || []).filter(function (x) { return x.id === adId; })[0];
      if (!it) { toast(WAYIN_WORDS.noAd, 'err'); return; }
      var fd = it.fieldData || {};
      if (isHouseAd(fd)) { if (window.InbxASF && InbxASF.open) InbxASF.open({ mode: 'edit', assetType: 'ad', assetId: adId, articleId: adId }); return; }   // house ads stay on the asset form (ruled S11)
      var cid = adCustomerId(fd), sh = adShapeOf(fd);
      if (!cid) { toast(WAYIN_WORDS.noCust, 'err'); return; }
      adsGo(function () {
        var c = custById(cid) || { id: cid, name: 'Customer' };
        adsAction({ kind: 'finish', customer: c, shape: sh || 'banner', version: { id: adId, name: fd.name || '', picture: sh === 'text' ? '' : picOf(fd, sh || 'banner') } });
      }, cid);
    };
    if (S.ads) go(); else loadAds().then(go, function (e) { toast(fillW(WAYIN_WORDS.readFail, { why: (e && e.message) || String(e) }), 'err'); });
  }
  function startFinished(o) {   // v4.12.80: Canvas and Intake (build C) open the finished-ad path with the picture filled in
    o = o || {};
    adsGo(function () {   // v4.12.84: the Ads tab first
      if (!mount()) { toast('Ad Maker is not on this page, so the finished ad cannot open here.', 'err'); return; }
      var c = o.custId ? CUST.filter(function (x) { return x.id === o.custId; })[0] : null, sh = /^(banner|sidebar|splash)$/.test(o.shape || '') ? o.shape : '';
      if (o.custId && !c) toast('That customer is not in Ad Maker’s list. Pick the customer on Start.', 'err');
      openJob({ id: 'new-' + (++newN), custId: c ? c.id : '' }, function () {
        if (sh) S.shape = sh; S.mode = 'finished'; finOf(); S.touched = true;
        if (c && sh) { finClickDefault(); S.screen = 'picture'; } else S.screen = 'start';
        render(); finFrom(o.picture, o.name);
      });
    }, o.custId);
  }
  var PARTS_WORDS = { title: 'Parts to put in', sub: 'as many as you like \u00b7 kept on the customer for every job', look: 'A look to follow', lookSub: 'one ad, or none \u00b7 Read takes its layout, colours, fonts and wording',
    how: 'How it\u2019s made', howSub: 'decides which questions follow', following: 'Following', noLookYet: 'Nothing yet. Pick one ad, or No look.', noLook: 'No look: Read is skipped. The logo, colours and parts come from the customer.',
    logo: 'Logo', people: 'People', pictures: 'Pictures', words: 'Words', custFile: 'Customer file', lightLogo: 'Light logo', noLogo: 'No logo file on the customer record.',
    noPeople: 'No one on PEOPLE for {cust} yet.', peopleFail: 'The people could not be read: {why}', peopleLoading: 'Reading the people\u2026', noJob: 'No job title', person: 'Name', job: 'Job title', headshot: 'headshot',
    added: 'Added picture', readFail: 'The customer\u2019s pictures could not be read: {why}', addedHidden: 'The picture was saved to the customer, but the pictures list could not be read ({why}).', addPic: '+ Add a picture', addPicSub: 'Drop or choose a file. It is kept on the customer.', adding: 'Saving the picture to the customer\u2026', cut: 'Cut from an ad', record: 'Customer record',
    phone: 'Phone', website: 'Website', email: 'Email', noWords: 'No phone, website or email on the customer record.', loading: 'Reading the customer\u2019s pieces\u2026' };
  var SRC_TYPES = [['banner', 'Banner'], ['sidebar', 'Sidebar'], ['splash', 'Splash'], ['print', 'Print ad'], ['other', 'Something else']];   // HC-P-SSB8-1
  var TYPE_GUESS_TOL = 1.3, AS_IS_GROUNDS = 3;                                                // HC-P-SSB8-2, HC-P-SSB8-3
  var WHOLE_AD_SHARE = 0.8;   // a found picture covering this much of the source is the ad itself, not a photo   // HC-P-SSB7-9
  var SHAPE_TILES = [['banner', 'Banner', '700 \u00d7 235', false], ['sidebar', 'Sidebar', '480 \u00d7 400', false], ['splash', 'Splash', '1080 \u00d7 1280 \u00b7 Canva only', false], ['text', 'Text ad', 'The Find \u00b7 words only', false]];   // v4.11.0: splash through Canva

  var W = {                                                            // HC-P-SSB5-9
    title: 'Ad Maker', tagline: 'one shape at a time, from what the customer already has', whichShape: 'Which shape', oneAtATime: 'one at a time; come back for the next', keep: 'Keep', kept: 'Kept \u2713', clone: 'Clone', variations: 'Variations', putBack: 'put it back', keptFor: 'Kept for Save', workingOn: 'Working on', upNext: 'Up next', willUse: 'The drafts will use', nothingToDecide: 'Nothing to decide.', needs: 'Needs action', sent: 'Sent back', needed: 'Ad needed', note: 'Note only',
    coming: 'Tool coming', empty: 'Open a job from the Task list, or click + New ad.',   // v4.12.39: the left queue is gone
    newC: 'New ad', chooseCust: 'Choose a customer', custFirst: 'Choose the customer first.', howStart: 'Choose how to start.',
    startFrom: 'Start from', startFromSub: 'Pick one. Everything after this step is the same whichever you choose.', srcPrint: 'The print issue', srcPrintSub: 'The ad as it ran in the magazine, found for you when a print issue is taken in.', srcPrintHint: 'Arrives with Print Ads as Input. Nothing waiting for this customer.',
    srcDrop: 'A file you have', srcDropSub: 'A PDF page, a JPG of the ad, or an old banner. We read the wording and the logo off it.', srcDropHint: 'Best when the advertiser sent you something.', srcVersionHint: 'Best when the customer already has a banner and needs a sidebar.', srcNoneHint: 'Best for a new advertiser with nothing yet.',
    srcVersion: 'An ad already on file', srcNone: 'Scratch', srcNoneSub: 'No ad to work from. Type the wording; the drafts use the customer\u2019s logo and colours.',
    dropHere: 'Drop a PDF page, an ad image or an old banner here', orClick: 'or click to choose.',
    srcPaste: 'Paste a screenshot', srcPasteSub: 'Copy the ad off any screen, then paste it here. You crop to the ad next.', srcPasteHint: 'Best when the ad is on a website or in an email. Text in a screenshot stays a picture.',
    pasteHere: 'Press {k} to paste', pasteOr: 'or drop a picture, or click to choose.', wholePicture: 'Use the whole picture',
    needsYou: 'Needs you', noColours: 'No brand colours on the customer. Type them, or leave them empty and a neutral colour is used.',
    readAd: 'Read the ad', showDrafts: 'Show drafts', confirm: 'Confirm and show drafts', tuneBtn: 'Fine-tune the shortlist',
    saveBtn: 'Save', back: 'Back', cancel: 'Cancel', keepThese: 'Keep these', looksRight: 'Looks right', whatSaveWrites: 'What Save writes', seeAd: 'See the ad', pickAd: 'Draw a box round the ad', wholePage: 'Use the whole page',
    reading: 'Reading the ad', readingSub: 'The ix-adreformat Worker is reading the words, pictures and colours.',
    wording: 'Wording', wordingSub: 'check and fix before the drafts', edited: 'Edited by you',
    logo: 'Logo', custFile: 'Customer\u2019s file', fromAd: 'From this ad', cutFromPrint: 'Cut from print', versionOnly: 'This version only',
    replaceFile: 'Replace the customer\u2019s file', checkIt: 'Check it', noFile: 'No file on the customer.', keepLogo: 'Save it to the customer once checked',
    photo: 'Photo', useIt: 'Use it', leaveOut: 'Leave it out', noPhoto: 'No photo was found in the ad.',
    markPhoto: 'Mark the photo', markPhotoSub: 'Drag a box round a piece of the ad. Hold Shift for a square or a true circle.', markedByYou: 'Marked by you', useAsPhoto: 'Add this piece', foundPieces: 'Found in the ad',
    shapeRect: 'Rectangle', shapeCircle: 'Circle', markDone: 'Done', piecesCut: 'cut so far', pieces: 'Pieces', piecesSub: 'cut from the ad, saved as media', savedPieces: 'Saved pieces', srcPieceSub: 'Start from a picture already in this customer\u2019s media.',
    fonts: 'Fonts', custFonts: 'From the customer', pickPair: 'The customer has no brand fonts. Pick a pair.', keepFonts: 'Save this pair to the customer',
    colours: 'Brand colours', neutral: 'Missing, neutral used', fromCust: 'From the customer', setByYou: 'Set by you, saved to the customer on Save',
    drafts: 'Drafts', draftsSub: 'Click banners and sidebars to shortlist them.', shortlist: 'Shortlist', banners: 'Banners', sidebars: 'Sidebars',
    atLeastOne: 'Pick at least one banner or sidebar.', saves: 'Saves', editing: 'Editing', crop: 'Crop', dragPhoto: 'drag the photo', zoom: 'Zoom',
    resetCrop: 'Reset crop', separate: 'Separate the subject \u00b7 Coming', headline: 'Headline', sizes: 'Sizes', thisOnly: 'this shape only',
    checks: 'Checks', toSave: 'Save this one', saved: 'Saved', saving: 'Saving', keepOpen: 'Saving. Keep this tab open.',
    savedMsg: 'Saved. The publisher can now review the shapes.', again: 'Back to Task list', done: 'Done · back to Task list', pending: 'Pending',   // v4.12.62: done
    fixing: 'Fixing a sent-back shape', whatSave: 'What Save does', forRef: 'For reference: the',
    noteOnly: 'From a slot note', addInClients: 'Add the customer in CLIENTS', notInList: 'Not in the list?',
    sentNoNote: 'No note came with the send-back.', toolComing: 'are made in a tool that is coming soon. This item stays on the list until then, so nothing booked is missed.'
  };

  // ── State ────────────────────────────────────────────────────
  var S = {};
  function reset() {
    S = { screen: 'start', srcs: [], srcChip: 'saved', srcAt: 0, srcN: 0, loading: { needs: true, ads: true }, needs: [], ads: null, adOpts: null, sel: null, custId: '', custPre: '',
          col: { main: '', accent: '' }, shape: '', src: '', drop: null, page: 1, box: null, boxing: false, drawing: null,
          reading: false, read: null, srcCanvas: null, srcImg: null, words: {}, base: {}, from: {},
          logoUse: 'file', logoScope: 'version', logoKeep: false, logoNewUrl: '', logoNewImg: null, logoSwap: false, logoSwapKeep: false, printLogo: null, photo: null, usePhoto: true, pics: [], photoFound: null, whole: null, srcType: '', srcType0: '', srcTypeFrom: '', photoMark: false, markBox: null, markShape: 'rect', marks: [], savingPieces: false, fromPiece: '',
          fontPair: '', fontKeep: false, drafts: null, short: { banner: [], sidebar: [] }, ed: null, savePick: { banner: [], sidebar: [] },
          saving: null, fix: null, err: '', jobNos: {} };
  }
  reset();

  // ── v2.8.0 · open jobs (tabs). S is the job in front; JOBS holds every open job's own state. ──
  var JOBS = [], newN = 0, railOpen = false;   // v3.0.1: the Working on column folds once a job is open
  var SHARED_KEYS = ['loading', 'needs', 'ads', 'adOpts', 'media', 'mediaOpts', 'people', 'peopleSlugs', 'obErr'];   // page-wide lists, not the job's
  function shareInto(dst, src) { SHARED_KEYS.forEach(function (k) { if (src && k in src) dst[k] = src[k]; }); }
  function busyWord(s) {
    s = s || S;
    if (s.reading) return 'reading';
    if (s.savingPieces || (s.saving && !s.saving.done && !s.saving.err)) return 'saving';
    if (s.screen === 'make' && s.sel && !s.drafts && !s.draftErr) return 'painting';
    if (s.printLogo && s.printLogo.isolating) return 'cutting the logo';
    return '';
  }
  function withS(s, f) { var k = S; S = s; try { return f(); } finally { S = k; } }
  function lostOf(s) {   // what closing this job would throw away
    return withS(s, function () {
      var out = [];
      if (!S.sel || S.screen === 'fixdone' || (S.saving && S.saving.done)) return out;
      var nw = SLOTS.filter(function (sl) { return (S.words[sl[0]] || '') !== (S.base[sl[0]] || ''); }).length;
      if (nw) out.push(nw + ' wording change' + (nw > 1 ? 's' : ''));
      if (S.ed) {
        var nk = keptItems().length; if (nk) out.push(nk + ' kept proposal' + (nk > 1 ? 's' : ''));
        var ne = allCards().filter(function (x) { return !x.kept && x.sr0 && JSON.stringify(x.sr) !== JSON.stringify(x.sr0); }).length;
        if (ne) out.push(ne + ' edited proposal' + (ne > 1 ? 's' : ''));
      }
      var np = (S.pics || []).filter(function (p) { return p.marked && !p.mediaId; }).length; if (np) out.push(np + ' piece' + (np > 1 ? 's' : '') + ' not saved as media');
      if (S.col && (S.col.main || S.col.accent)) out.push('brand colours typed');
      if (S.srcType !== S.srcType0) out.push('the ad\u2019s type');
      return out;
    });
  }
  function dirtyOf(s) { return lostOf(s).length > 0; }
  function stepWordOf(s) { if (s.screen === 'fix' || s.screen === 'fixdone') return W.fixing;
    if (s.mode === 'finished' && s.shape !== 'text') return FIN_WORDS.steps[(FIN_STEP_OF[s.screen] || 1) - 1];   // v4.12.80
    if (s.shape === 'text') return TXA_WORDS.steps[({ start: 1, txa: 2, save: 3, done: 3 }[s.screen] || 1) - 1];   // v4.12.38: a text ad's own steps (Start · Write · Save)
    return STEP_NAMES[(SCREEN_STEP[s.screen] || 1) - 1]; }
  function tabName(s) {
    var no = tabNo(s), who = tabWho(s);
    if (no) return no + ' \u00b7 ' + who;   // v4.12.63: the job number leads
    return withS(s, function () {
      var c = cust(), it = item(), nm = c ? c.name : (it && it.title) || W.newC;
      var sh = S.screen === 'fix' || S.screen === 'fixdone' ? (S.fix ? shapeLabel(S.fix.shape).toLowerCase() + ' fix' : 'fix') : S.shape ? shapeLabel(S.shape).toLowerCase() : 'no shape yet';
      return nm + ' \u00b7 ' + sh;
    });
  }
  function tabWho(s) { return withS(s, function () { var c = cust(), it = item(); return c ? c.name : (it && it.title) || W.newC; }); }
  function tabNo(s) { s = s || S; var sh = (s.screen === 'fix' || s.screen === 'fixdone') && s.fix ? s.fix.shape : s.shape; return sh && s.jobNos ? (s.jobNos[sh] || '') : ''; }
  function jobFor(id) { for (var i = 0; i < JOBS.length; i++) if (JOBS[i].sel === id) return JOBS[i]; return null; }
  function busyToast() { toast('Wait for ' + tabName(S) + ' to finish ' + busyWord() + ' first.', 'err'); }
  function openJob(it, then) {
    railOpen = false;   // v3.0.1
    var j = jobFor(it.id); if (j) { switchTo(j); return; }
    if (S.sel && busyWord()) { busyToast(); return; }
    if (S.sel) { var prev = S; reset(); shareInto(S, prev); }
    JOBS.push(S); startItem(it);
    if (then) then(); else render();
    setTimeout(adsNeedsSync, 0);   // v4.12.54: a started job leaves 01
  }
  function switchTo(j) {
    railOpen = false;
    if (j === S) { render(); return; }
    if (busyWord()) { busyToast(); return; }
    var prev = S; S = j; shareInto(S, prev); render();
  }
  function closeJob(j, keep) {   // v4.12.39: keep = the tab's × (the draft stays on the Task list); otherwise the job is thrown away
    if (busyWord(j)) { toast('Wait for ' + tabName(j) + ' to finish ' + busyWord(j) + ' first.', 'err'); return; }
    doClose(j, !keep);
  }
  function doClose(j, discard) {
    var i = JOBS.indexOf(j); if (i > -1) JOBS.splice(i, 1);
    if (discard === false) asSaveJob(j);   // v4.12.39: saved as it stands (it shows under In Ad Maker), its tab marked closed
    else if (j.asKey) asDel(j.asKey);
    setTimeout(adsNeedsSync, 300);   // v4.12.54: a closed or discarded job may give its row back to 01
    if (j === S || i < 0) {
      var nxt = JOBS[Math.min(Math.max(i, 0), JOBS.length - 1)];
      if (nxt) { S = nxt; shareInto(S, j); } else { reset(); shareInto(S, j); }
    }
    render();
  }
  function confirmClose(j, lost, ok) {
    var ov = document.createElement('div'); ov.className = 'ix-overlay am-ov';
    ov.innerHTML = '<div class="ix-modal" role="dialog" aria-modal="true" aria-label="Close without saving?" style="max-width:480px">' +
      '<div class="ix-modal-banner ix-modal-banner--alert">Close without saving?</div>' +
      '<div class="ix-modal-body"><p style="margin:0 0 8px"><b>' + esc(tabName(j)) + '</b> has changes that are not saved: ' + esc(lost.join(', ')) + '.</p>' +
      '<p style="margin:0">Closing throws them away and takes the job off In Ad Maker on the Task list. To keep it, leave the tab open: it is kept in this browser.</p></div>' +
      '<div class="ix-modal-footer"><div class="ix-modal-footer-right">' +
      '<button type="button" class="ix-btn ix-btn--secondary" data-k="no">Keep working</button> ' +
      '<button type="button" class="ix-btn ix-btn--danger" data-k="yes">Close without saving</button></div></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b && e.target !== ov) return; ov.remove(); if (b && b.getAttribute('data-k') === 'yes') ok(); });
  }
  function tabsHTML() {
    return '<div class="am-tabs" role="tablist">' + JOBS.map(function (j, i) {
      var on = j === S, nm = tabName(j), d = dirtyOf(j);
      return '<div class="am-tab' + (on ? ' on' : '') + (j.req ? ' req' : '') + '"' + (j.req ? ' title="' + esc(REQ_WORDS.tab) + '"' : '') + '><button type="button" class="am-tabb" role="tab" aria-selected="' + on + '" data-tab="' + i + '" title="' + esc(nm) + '">' + (tabNo(j) ? '<span class="nm jn"><b class="am-jno">' + esc(tabNo(j)) + '</b><span class="am-jcu">' + esc(tabWho(j)) + '</span></span>' : '<span class="nm">' + esc(nm) + '</span>') +
        (d ? '<i class="am-gdot" role="img" aria-label="Unsaved changes"></i>' : '') + '</button><button type="button" class="am-tabx" data-tabx="' + i + '" aria-label="Close ' + esc(nm) + '">\u00d7</button></div>';
    }).join('') + '</div>';
  }

  // ── Customers from the page ──────────────────────────────────
  var CUST = [], CUST_ATTRS = { missing: [] };
  function readCustomers() {
    var want = ['logo-link', 'logo-link-light', 'brand-color-main', 'brand-color-accent', 'brand-font-heading', 'brand-font-body'];
    var els = document.querySelectorAll('.customers-wrapper[data-item]'), seen = {}, out = [];
    var first = els[0], miss = [];
    if (first) want.forEach(function (a) { if (!first.hasAttribute('data-' + a)) miss.push('data-' + a); });
    CUST_ATTRS.missing = miss;
    for (var i = 0; i < els.length; i++) {
      var el = els[i], d = el.dataset, id = (d.id || '').trim();
      if (!id || seen[id]) continue; seen[id] = 1;
      var g = function (a) { return String(el.getAttribute('data-' + a) || '').trim(); };
      out.push({ id: id, name: (d.name || '').trim() || id, logo: g('logo-link'), logoLight: g('logo-link-light'),
                 main: hex(g('brand-color-main')), accent: hex(g('brand-color-accent')),
                 fontHead: g('brand-font-heading'), fontBody: g('brand-font-body'),
                 website: g('website') || g('business-website') || g('contact-website'), email: g('email') || g('business-email') || g('contact-email'), phone: g('phone') || g('business-phone') || g('contact-phone'),   // v4.7.2: the page's own names first publisherId: (d.publisherId || '').trim(),
                 socials: { instagram: g('instagram'), facebook: g('facebook'), linkedin: g('linkedin'), tiktok: g('tiktok'), youtube: g('youtube'), x: g('x-twitter') || g('x-2') || g('x'), pinterest: g('pinterest'), houzz: g('houzz') },   // v4.6.1: the CUSTOMERS slugs
                 booking: g('online-booking-link'), defaultLink: g('default-paid-ad-ulc-link') || attrStarting(el, 'data-paid-ad') });
    }
    out.sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    CUST = out;
  }
  function hex(v) { var m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i); return m ? '#' + m[1].toUpperCase() : ''; }
  function attrStarting(el, pre) { for (var i = 0; i < el.attributes.length; i++) { var a = el.attributes[i]; if (a.name.indexOf(pre) === 0 && String(a.value || '').trim()) return String(a.value).trim(); } return ''; }   // v4.7.2
  function cust() { for (var i = 0; i < CUST.length; i++) if (CUST[i].id === S.custId) return CUST[i]; return null; }
  function custById(id) { for (var i = 0; i < CUST.length; i++) if (CUST[i].id === id) return CUST[i]; return null; }
  function normName(n) { return String(n || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ''); }   // v2.3.0: case, spaces, punctuation ignored
  // v2.8.2: a slot note names a customer loosely: same name, else the ONE customer whose name starts with it
  function custFromNote(note) {
    var k = normName(note); if (k.length < 4) return null;
    var exact = custByName(note); if (exact) return exact;
    var hits = CUST.filter(function (c) { return normName(c.name).indexOf(k) === 0; });
    return hits.length === 1 ? hits[0] : null;
  }
  function custByName(n) { var k = normName(n); if (!k) return null; for (var i = 0; i < CUST.length; i++) if (normName(CUST[i].name) === k) return CUST[i]; return null; }
  function custByIdOrName(id, name) { return (id && custById(id)) || custByName(name); }
  function fontOf(v) { var m = String(v || '').trim().match(/^(.+?)\s+([1-9]00)$/); return m ? { family: m[1], weight: +m[2] } : (v ? { family: String(v).trim(), weight: 0 } : null); }

  // ── Worker base (same rule as client-manager: planBoard, else planList) ──
  function workerBase() { var c = CFG(); return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '').replace(/\/$/, ''); }
  function said(r) {   // v4.12.6: what a scenario or Worker answered, for a "did not confirm" message
    if (!r) return '';
    var t = r.j && (r.j.error || r.j.message) ? String(r.j.error || r.j.message) : String(r.t || '').replace(/\s+/g, ' ').trim();
    if (r.status === 200 && /^accepted$/i.test(String(r.t || '').trim())) return ' Make queued it instead of running it now. Wait about a minute, then Save again.';   // v4.12.93: Make's own answer for a queued call
    return ' It answered ' + (r.status ? 'HTTP ' + r.status : 'nothing') + (t ? ': \u201c' + t.slice(0, 160) + '\u201d' : ', with no words') + '.';
  }
  function fetchJson(url, opts) {
    return fetch(url, opts).then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) {} return { ok: r.ok, status: r.status, j: j, t: t }; }); });
  }

  // ── Memberstack login token, as client-manager reads it (ix-sales needs it) ──
  function memberToken() {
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
  // ── Ad needed, part 1 (v1.0.1): open obligations with no creative, from ix-sales ──
  var OB_SHAPE = { banner: 'banner', sidebar: 'sidebar', splash: 'splash', 'sponsor band': 'banner', 'list block': 'text' };   // ix-sales slot-shape labels → shapes (its SHAPE_AD_TYPE)
  function pagePublisher() {   // v4.7.3: TA_CONFIG first, else the publisher most customers on the page carry
    var c0 = CFG().publisherId || (window.TA_CONFIG && window.TA_CONFIG.publisherId); if (c0) return String(c0);
    var tae = document.querySelector('#title-admin-id[data-pub]'), tp = tae ? String(tae.getAttribute('data-pub') || '').trim() : '';   // v4.10.5: the page's own publisher (HC-023)
    if (/^[0-9a-f]{24}$/.test(tp)) return tp;
    var n = {}, best = '', bn = 0; CUST.forEach(function (c) { var p = c.publisherId; if (!p) return; n[p] = (n[p] || 0) + 1; if (n[p] > bn) { bn = n[p]; best = p; } }); return best;
  }
  function loadObligations() {
    var u = String(CFG().salesUrl || '').replace(/\/+$/, ''), ta = CFG().taItemId, pub = pagePublisher();
    if (!u) { S.obErr = 'TA_CONFIG.salesUrl is not set, so open obligations cannot be read.'; return Promise.resolve([]); }
    if (!pub) { S.obErr = 'This page names no publisher (TA_CONFIG.publisherId, #title-admin-id data-pub, or data-publisher-id on the customer rows), so obligations cannot be read.'; return Promise.resolve([]); }
    return memberToken().then(function (tok) {
      if (!tok) throw new Error('No Memberstack login on this page, so ix-sales cannot be asked for obligations.');
      return fetchJson(u + '/obligations?publisher=' + encodeURIComponent(pub) + '&title=' + encodeURIComponent(ta) + '&status=Open', { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' });
    }).then(function (r) {
      if (!r.ok || !r.j || r.j.ok !== true) throw new Error((r.j && r.j.error) || ('ix-sales answered HTTP ' + r.status));
      S.obErr = '';
      return (r.j.obligations || []).filter(function (o) { return o.noCreative; }).map(function (o) {
        var shape = OB_SHAPE[String(o.shape || '').toLowerCase()] || 'banner', c = custById(o.customerId) || custByName(o.customer);
        return { kind: 'needed', id: 'ob-' + o.id, obId: o.id, title: o.customer || (c ? c.name : o.customerId), custId: c ? c.id : (o.customerId || ''), shape: shape, what: shapeLabel(shape),
                 m: 'Sold \u00b7 due ' + (o.dueMonth || '') + (o.nudge ? ' \u00b7 ' + o.nudge : ''), when: (o.dueMonth || '') + '-01', q: o.name || '', coming: !(shape === 'banner' || shape === 'sidebar' || shape === 'splash' || shape === 'text') };   // v4.12.29
      });
    }).catch(function (e) { S.obErr = (e && e.message) || 'Obligations could not be read.'; return []; });
  }
  // ── Ad needed, part 2: every unreleased plan's Held-for notes and missing sidebars ──
  function loadNeeds() {
    var base = workerBase(), ta = CFG().taItemId;
    S.loading.needs = true; S.needs = [];
    if (!base || !ta) { S.loading.needs = 'TA_CONFIG has neither planBoard nor planList, or no taItemId, so Ad needed cannot be read.'; return Promise.resolve(); }
    var obP = loadObligations();
    return fetchJson(base + '/plans?titleAdminId=' + encodeURIComponent(ta))
      .then(function (r) {
        if (!r.ok || !r.j || r.j.ok !== true) throw new Error((r.j && r.j.error) || ('/plans answered HTTP ' + r.status));
        var plans = (r.j.plans || []).filter(function (p) { return !p.locked && !(p.publish && p.publish.released); });
        plans.sort(function (a, b) { return String(a.date || '').localeCompare(String(b.date || '')); });
        // v4.10.5: one board at a time, and a 429 is asked again after a wait (HC-P-AM105-1)
        var busy = function (b) { return b.status === 429 || /\b429\b|busy/i.test(String((b.j && b.j.error) || '')); };
        var readOne = function (p, tryN) {
          return fetchJson(base + '/plan-board?planId=' + encodeURIComponent(p.id)).then(function (b) {
            if (b.ok && b.j && b.j.ok === true) return { plan: p, board: b.j };
            if (busy(b) && tryN < BOARD_RETRY_MS.length) return new Promise(function (res) { setTimeout(res, BOARD_RETRY_MS[tryN]); }).then(function () { return readOne(p, tryN + 1); });
            return { plan: p, err: (b.j && b.j.error) || ('HTTP ' + b.status) };
          }, function (e) { return { plan: p, err: (e && e.message) || 'request failed' }; });
        };
        var out = [];
        return plans.reduce(function (chain, p) { return chain.then(function () { return readOne(p, 0).then(function (x) { out.push(x); }); }); }, Promise.resolve()).then(function () { return out; });
      })
      .then(function (boards) {
        var items = [], ids = {};
        boards.forEach(function (x) {
          var p = x.plan, bd = x.board; if (!bd) { items.push({ kind: 'needed', id: 'err-' + p.id, title: p.name, what: 'Could not read', m: x.err, err: true }); return; }
          var custs = {}, custsById = {}; (bd.customers || []).forEach(function (c) { custs[normName(c.name)] = c; if (c.id) custsById[c.id] = c; });   // v2.3.0
          var when = fmtDate(p.sendAt || p.date), slots = bd.slots || [];
          slots.forEach(function (sl) {
            var m = sl.note && HELD_RX.exec(sl.note);
            if (m) {
              var c = custByName(m[1]), shape = m[2].toLowerCase() === 'text ad' ? 'text' : m[2].toLowerCase();
              items.push({ kind: 'needed', id: 'held-' + sl.id, title: m[1], custId: c ? c.id : '', shape: shape, what: shapeLabel(shape),
                           m: p.name + ' \u00b7 ' + when, when: p.sendAt || p.date, q: 'Held on slot ' + sl.position, coming: !(shape === 'banner' || shape === 'sidebar' || shape === 'splash' || shape === 'text') });   // v4.12.29
              return;
            }
            if (sl.asset && sl.asset.kind === 'ad' && (sl.asset.customer || sl.asset.customerId)) {
              var ac = sl.asset.customer, acId = sl.asset.customerId || (ac && typeof ac === 'object' ? ac.id : '') || '';
              var acName = ac && typeof ac === 'object' ? (ac.name || '') : (ac || '');
              var cc = (acId && custsById[acId]) || custs[normName(acName)];   // v2.3.0: id first, then normalised name
              if (cc && cc.noSidebar && !ids['sb-' + cc.id]) {
                ids['sb-' + cc.id] = 1;
                var cp = custByIdOrName(cc.id, cc.name);
                items.push({ kind: 'needed', id: 'sb-' + cc.id + '-' + p.id, title: cc.name, custId: cp ? cp.id : '', shape: 'sidebar', what: 'Sidebar',
                             m: p.name + ' \u00b7 ' + when, when: p.sendAt || p.date, q: 'Banner placed at ' + sl.position + ', no sidebar yet', coming: false });
              }
            }
            if (sl.note && !m && /^(?!Held for)/i.test(sl.note) && (sl.assetType === 'ad' || /banner|sidebar/i.test(sl.note))) {
              var nc = custFromNote(sl.note);   // v2.8.2
              items.push({ kind: 'note', id: 'note-' + sl.id, title: 'Slot ' + sl.position, custId: nc ? nc.id : '', shape: 'banner', what: 'Note', m: p.name + ' \u00b7 ' + when, when: p.sendAt || p.date, q: sl.note, coming: false });
            }
          });
        });
        return obP.then(function (obs) {
          // obligations first; a Held-for or missing-sidebar item for the same customer and shape joins its obligation
          var merged = obs.slice();
          items.forEach(function (it) {
            var ob = it.kind === 'needed' && merged.filter(function (o) { return o.obId && o.custId && o.custId === it.custId && o.shape === it.shape; })[0];
            if (ob) { ob.q = (ob.q ? ob.q + ' \u00b7 ' : '') + it.q; ob.m = ob.m + ' \u00b7 ' + it.m; if (!ob.when || it.when < ob.when) ob.when = it.when; }
            else merged.push(it);
          });
          S.needs = merged;
          S.loading.needs = false;
        });
      })
      .catch(function (e) { S.loading.needs = (e && e.message) || 'Ad needed could not be read.'; });
  }
  function shapeLabel(shape) {                                          // HC-P-SSB-8 resolved: labels from TA_CONFIG.elementTypes.ads
    var ads = CFG().elementTypes && CFG().elementTypes.ads, id = { banner: 'banner-ad', sidebar: 'sidebar-ad', splash: 'splash-ad', text: 'text-ad' }[shape] || shape;
    var row = null;
    if (Array.isArray(ads)) ads.forEach(function (r) { if (r && r.id === id) row = r; });
    else if (ads && ads[id]) row = ads[id];
    var l = row ? String(row.l || row.label || '') : '';
    return (l ? l.replace(/\s*\(.*\)\s*$/, '').replace(/\s+Ad$/i, '') : shape[0].toUpperCase() + shape.slice(1));
  }
  function fmtDate(v) {
    if (!v) return '';
    var d = new Date(v); if (isNaN(d)) return String(v).slice(0, 10);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: CFG().titleTimezone || 'America/New_York' });
  }

  // ── ADS rows: sent back + versions ───────────────────────────
  function loadAds() {
    jobSeedOnce();   // v4.12.63
    var u = CFG().assetListUrl, ta = CFG().taItemId;
    S.loading.ads = true;
    if (!u || !ta) { S.loading.ads = 'TA_CONFIG.assetListUrl or taItemId is missing, so Sent back and the versions cannot be read.'; return Promise.resolve(); }
    return fetchJson(String(u).replace(/\/$/, '') + '/list?type=ad&title=' + encodeURIComponent(ta) + '&full=reformat-recipe&fresh=1')
      .then(function (r) {
        if (!r.ok || !r.j || r.j.error) throw new Error((r.j && r.j.error) || ('ix-asset-list answered HTTP ' + r.status));
        S.ads = (r.j.items || []).filter(function (it) { return !it.isArchived && !it.isDraft; });
        S.adOpts = r.j.options || {};
        S.adTruncated = !!r.j.truncated;
        S.loading.ads = false;
      })
      .catch(function (e) { S.loading.ads = (e && e.message) || 'The ADS list could not be read.'; });
  }
  // v2.6.0: MEDIA rows for this publisher (ix-asset-list v1.2.0); a customer's pieces are the rows that reference the customer
  function loadMedia() {
    var u = CFG().assetListUrl, ta = CFG().taItemId; S.loading.media = true; S.media = S.media || [];
    if (!u || !ta) { S.loading.media = 'TA_CONFIG.assetListUrl or taItemId is missing.'; return Promise.resolve(); }
    return fetchJson(String(u).replace(/\/$/, '') + '/list?type=media&title=' + encodeURIComponent(ta) + '&fresh=1')
      .then(function (r) {
        if (!r.ok || !r.j || r.j.error) throw new Error((r.j && r.j.error) || ('ix-asset-list answered HTTP ' + r.status));
        S.media = (r.j.items || []).filter(function (it) { return !it.isArchived && !it.isDraft; }); S.mediaOpts = r.j.options || {}; S.loading.media = false;
      }).catch(function (e) { S.loading.media = (e && e.message) || 'The MEDIA list could not be read.'; });
  }
  // v4.12.90 · PEOPLE: the publisher's people, read through ix-asset-list (type=person)
  function loadPeople() {
    var u = CFG().assetListUrl, ta = CFG().taItemId; S.loading.people = true; S.people = S.people || [];
    if (!u || !ta) { S.loading.people = 'TA_CONFIG.assetListUrl or taItemId is missing.'; return Promise.resolve(); }
    return fetchJson(String(u).replace(/\/$/, '') + '/list?type=person&title=' + encodeURIComponent(ta) + '&fresh=1')
      .then(function (r) {
        if (!r.ok || !r.j || r.j.error) throw new Error((r.j && r.j.error) || ('ix-asset-list answered HTTP ' + r.status));
        var fs = r.j.fields || [], by = function (re) { var f = fs.filter(function (x) { return re.test(String(x.name || '').trim()); })[0]; return f ? f.slug : ''; };
        S.peopleSlugs = { name: by(/^name$/i) || 'name', job: by(/^job ?title$/i), cust: by(/^customer$/i) };   // HC-P-AMS11B-10 · found by field name
        S.people = (r.j.items || []).filter(function (it) { return !it.isArchived && !it.isDraft; }); S.loading.people = false;
      }).catch(function (e) { S.loading.people = (e && e.message) || 'The PEOPLE list could not be read.'; });
  }
  function peopleOf(custId) {
    var sl = S.peopleSlugs || {}; if (!custId || !sl.cust) return [];
    return (S.people || []).filter(function (it) { var v = (it.fieldData || {})[sl.cust]; return Array.isArray(v) ? v.indexOf(custId) > -1 : v === custId; })
      .map(function (it) { var fd = it.fieldData || {}; return { id: it.id, name: String(fd[sl.name] || '').trim() || 'Person', job: sl.job ? String(fd[sl.job] || '').trim() : '', url: it.headshotUrl || '' }; });
  }
  function refersTo(fd, id) { return Object.keys(fd || {}).some(function (k) { var v = fd[k]; if (Array.isArray(v)) return v.some(function (x) { return (x && x.id) === id || x === id; }); return v === id || (v && typeof v === 'object' && v.id === id); }); }
  var AD_PIC_NAME = /-(banner|sidebar|splash)-\d{4}-\d{2}-\d{2}(-v\d+)?\.png$/i;   // HC-P-AMS11B-8 · the file name Save gives a finished ad (fileName())
  function ucId(u) { var m = String(u || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i); return m ? m[0].toLowerCase() : ''; }
  function piecesOf(custId) {
    if (!custId) return [];
    var adPics = {}; versionsOf(custId).forEach(function (v) { [v.banner, v.sidebar, v.splash].forEach(function (u) { var k = ucId(u); if (k) adPics[k] = 1; }); });   // v4.12.79: saved ads are not pieces
    return (S.media || []).filter(function (it) { var fd = it.fieldData || {}, u = fd['image-url'] || (fd.image && fd.image.url); return refersTo(fd, custId) && u && !adPics[ucId(u)] && !AD_PIC_NAME.test(String(fd.name || '')); })
      .map(function (it) { var fd = it.fieldData || {}, roleMap = S.mediaOpts && S.mediaOpts['component-role'] || {};
        return { id: it.id, name: fd.name || 'Picture', url: fd['image-url'] || fd.image.url, w: +fd['pixel-width'] || 0, h: +fd['pixel-height'] || 0, role: roleMap[fd['component-role']] || '' }; });
  }
  function optName(slug, id) { var m = S.adOpts && S.adOpts[slug]; return m && id ? (m[id] || '') : ''; }
  function optId(slug, name) {
    var m = S.adOpts && S.adOpts[slug]; if (!m) return '';
    var keys = Object.keys(m); for (var i = 0; i < keys.length; i++) if (String(m[keys[i]]).toLowerCase() === String(name).toLowerCase()) return keys[i];
    return '';
  }
  function adCustomerId(fd) { var v = fd['associated-advertiser']; if (Array.isArray(v)) v = v[0]; return v && typeof v === 'object' ? v.id : (v || ''); }
  function sentBackItems() {
    if (!S.ads) return [];
    var out = [];
    S.ads.forEach(function (it) {
      var fd = it.fieldData || {};
      ['banner', 'sidebar', 'splash'].forEach(function (sh) {   // v4.12.27: a sent-back splash is listed too
        var ap = optName(SHAPE_SLUG[sh].approval, fd[SHAPE_SLUG[sh].approval]);
        if (ap && ap.toLowerCase() === APPROVAL_WORDS.sentBack.toLowerCase()) {
          var cid = adCustomerId(fd), c = custById(cid);
          out.push({ kind: 'sent', id: 'sent-' + it.id + '-' + sh, adId: it.id, title: c ? c.name : (fd.name || it.id), custId: cid, shape: sh, what: shapeLabel(sh),
                     q: String(fd['send-back-note'] || fd['feedback'] || '').trim() || W.sentNoNote, m: fd.name || '', when: it.lastUpdated || '',
                     picture: picOf(fd, sh), recipe: fd['reformat-recipe'] || '', row: it, coming: false });
        }
      });
    });
    out.sort(function (a, b) { return String(b.when).localeCompare(String(a.when)); });
    return out;
  }
  function versionsOf(custId) {
    if (!S.ads || !custId) return [];
    return S.ads.filter(function (it) { return adCustomerId(it.fieldData || {}) === custId && !(it.fieldData || {})['house-kind']; })
      .sort(function (a, b) { return String(b.createdOn || '').localeCompare(String(a.createdOn || '')); })
      .map(function (it) { var fd = it.fieldData || {}; return { id: it.id, name: fd.name || it.id, banner: shapePic(fd, 'banner'), sidebar: shapePic(fd, 'sidebar'), splash: shapePic(fd, 'splash'), recipe: fd['reformat-recipe'] || '',
        bannerApproval: optName('banner-approval', fd['banner-approval']), sidebarApproval: optName('sidebar-approval', fd['sidebar-approval']), splashApproval: optName('splash-approval', fd['splash-approval']), createdOn: it.createdOn || '' }; });
  }
  // v4.12.63 · JOB NUMBERS AND SAVED NAMES (Ad Maker Build S10). "BA-006 · Dec 3, 2026 · Got Rubbish" (· Proof A).
  var NAME_CODES = { banner: 'BA', sidebar: 'SB', splash: 'SPL', text: 'TXA' };   // v4.12.5 · HC-P-AMS4-3 (mirrors ix-sales JOB_CODES, HC-P-AMS10-1)
  var JOB_RE = /^(BA|SB|SPL|TXA)-(\d{3,})(?= · |$)/;
  var JN = { busy: new WeakMap(), seedAsked: false, retryMs: 3000, tries: 4 };   // HC-P-AMS10-4: a seed running elsewhere is asked again every 3 s, 4 times
  var JOB_WORDS = { back: 'is back from Canva', renamed: '{n} existing ads now carry job numbers.', fail: 'No job number yet: {why}', pages: '{n} page{s}' };   // HC-P-AMS10-5
  function jobNoOfName(n) { var m = JOB_RE.exec(String(n || '')); return m ? m[1] + '-' + m[2] : ''; }
  function jobNoOf(s, sh) { s = s || S; sh = sh || s.shape; return (s.jobNos && s.jobNos[sh]) || ''; }
  function jobDay() { return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function adName(c, sh) { return (jobNoOf(S, sh) || (NAME_CODES[sh] || 'BA') + '-…') + ' · ' + jobDay() + ' · ' + c.name; }
  function adNameNow(id, fallback) { var hit = (S.ads || []).filter(function (it) { return it.id === id; })[0]; return (hit && hit.fieldData && hit.fieldData.name) || fallback || ''; }
  function jobNoGet(sh, s) {   // the job's number for a shape: kept on the job, else asked of ix-sales once
    s = s || S; s.jobNos = s.jobNos || {};
    if (!NAME_CODES[sh]) return Promise.reject(new Error('No shape chosen.'));
    if (s.jobNos[sh]) return Promise.resolve(s.jobNos[sh]);
    var b = JN.busy.get(s) || {}; if (b[sh]) return b[sh];
    var pub = pagePublisher(), tries = 0;
    function ask() {
      tries++;
      if (s.custId) return jrStart(s, sh).then(function (job) { if (!job || !job.job_no) throw new Error('ix-sales started no job.'); return job.job_no; });   // v4.13.0: the number comes with the job record
      return adsApi('/ads/job-number', { method: 'POST', body: { publisher: pub, shape: sh }, label: 'Job number' }).then(function (r) {
        if (r.status === 503 && tries < JN.tries) return new Promise(function (ok) { setTimeout(ok, JN.retryMs); }).then(ask);
        if (!r.ok || !r.json || !r.json.jobNo) throw new Error((r.json && r.json.error) || ('ix-sales answered HTTP ' + r.status));
        if (r.json.seeded && r.json.seeded.renamed) jobRenamed(r.json.seeded.renamed);
        return r.json.jobNo;
      });
    }
    var pr = (pub ? ask() : Promise.reject(new Error('This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub).'))).then(function (no) {
      s.jobNos[sh] = no; s.jobNoErr = ''; var bb = JN.busy.get(s) || {}; delete bb[sh]; render(); return no;
    }, function (e) { var bb = JN.busy.get(s) || {}; delete bb[sh]; s.jobNoErr = (e && e.message) || String(e); throw e; });
    b[sh] = pr; JN.busy.set(s, b); return pr;
  }
  function jobNosFor(shapes) { var u = []; shapes.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); return Promise.all(u.map(function (x) { return jobNoGet(x); })); }
  function jobNoAuto() {   // a job past Start with a shape gets its number; a fix takes the number of the ad it fixes
    if (!S.sel) return; S.jobNos = S.jobNos || {};
    if ((S.screen === 'fix' || S.screen === 'fixdone') && S.fix) { if (!S.jobNos[S.fix.shape]) { var fx = jobNoOfName(adNameNow(S.fix.adId, S.fix.name)); if (fx) S.jobNos[S.fix.shape] = fx; else jobNoEnsure(S.fix.shape, [S.fix.adId]); } return; }   // v4.12.82
    var cv = S.canva || {}, ex0 = cv.existing, tx0 = S.txa && S.txa.existing;
    if (S.shape && S.jobNos[S.shape]) return;
    if (ex0 && S.shape) { var en = jobNoOfName(adNameNow(ex0.adId, ex0.name)); if (en) S.jobNos[S.shape] = en; else jobNoEnsure(S.shape, ex0.set && ex0.set.length ? ex0.set : [ex0.adId]); return; }   // v4.12.82: a saved ad keeps (or is given) its own number
    if (S.shape === 'text' && tx0) { var tn = jobNoOfName(adNameNow(tx0.id, tx0.name)); if (tn) S.jobNos.text = tn; else jobNoEnsure('text', [tx0.id]); return; }
    if (S.replaceAd && S.replaceAd.id && S.shape) { if (S.replaceAd.no) S.jobNos[S.shape] = S.replaceAd.no; else jobNoEnsure(S.shape, [S.replaceAd.id]); return; }
    if (!S.shape || S.screen === 'start' || cv.busy || S.jobNos[S.shape] || S.jobNoErr) return;
    if (cv.fromVersion) { var fv = jobNoOfName(adNameNow(cv.fromVersion.id, cv.fromVersion.name)); if (fv) S.jobNos[S.shape] = fv; else jobNoEnsure(S.shape, [cv.fromVersion.id]); return; }   // v4.12.82: never a fresh number for a fix
    jobNoGet(S.shape).catch(function (e) { toast(fillW(JOB_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.13.0 · THE JOB RECORD (Ad Maker Build S14b, PR 3). One record per job number in ix-sales (D1). Ad Maker starts
  //  it (POST /jobs/start), finds it by number (POST /jobs/find) and keeps it current (PATCH /jobs/<id>, version-checked).
  // ══════════════════════════════════════════════════════════════
  var JR_WORDS = { existing: '{no} is already open for {name}: this continues it.', fail: 'The job record was not updated: {why}' };   // HC-P-AMS14b-3
  var JR = { busy: new WeakMap(), sentKey: 'ix-am-jobs-sent:' };   // HC-P-AMS14b-3: the first-run key, per publisher
  function jrWhy(s, sh) { return (A.why && A.why[(s.custId || '') + '|' + sh]) || null; }
  function jrCall(path, o) { return adsApi(path, o || {}).then(function (r) { if (!r.ok || !r.json) { var e = new Error((r.json && r.json.error) || ('ix-sales answered HTTP ' + r.status)); e.status = r.status; throw e; } return r.json; }); }
  function jrKeep(s, sh, job) { if (!job) return job; s.jobRecs = s.jobRecs || {}; s.jobRecs[sh] = job; s.jobNos = s.jobNos || {}; if (job.job_no) s.jobNos[sh] = job.job_no; return job; }
  function jrTasks() { if (A.tasks && A.tasks.refresh) { clearTimeout(A.tasksT); A.tasksT = setTimeout(function () { A.tasks.refresh(); }, 400); } }
  function jrStart(s, sh, jobNo) {   // every way in: + New ad, Make, Start this ad, a rebuild; jobNo = an existing number
    var pub = pagePublisher(), w = jrWhy(s, sh) || {};
    if (!s.custId) return Promise.reject(new Error('Pick the client first.'));
    if (!pub) return Promise.reject(new Error('This page names no publisher.'));
    var body = { publisher: pub, customer: s.custId, shape: sh, reason: w.reason || 'hand', links: w.links || [], source: w.source || 'ad maker' };
    if (w.briefFrom) body.briefFrom = w.briefFrom;
    if (jobNo) { body.jobNo = jobNo; body.newAnyway = true; }
    var rep = s.replaceAd && s.replaceAd.id && s.replaceAd.shape === sh ? s.replaceAd : null;
    if (rep) { body.kind = 'rebuild'; body.replacesAdId = rep.id; }
    else if (sh === 'text') body.kind = 'text';
    return jrCall('/jobs/start', { method: 'POST', body: body, label: 'Starting the job' }).then(function (j) {
      if (j.existing) { var c = custById(s.custId); toast(fillW(JR_WORDS.existing, { no: j.job.job_no, name: c ? c.name : 'this client' }), 'ok'); }
      if (A.why) delete A.why[s.custId + '|' + sh];
      jrTasks(); return jrKeep(s, sh, j.job);
    });
  }
  function jrEnsure(s, sh) {   // the record of a job that already has its number (a saved ad, a draft, a fix)
    s = s || S; s.jobRecs = s.jobRecs || {};
    if (s.jobRecs[sh]) return Promise.resolve(s.jobRecs[sh]);
    var no = (s.jobNos || {})[sh]; if (!no) return Promise.resolve(null);
    var b = JR.busy.get(s) || {}; if (b[sh]) return b[sh];
    var pr = jrCall('/jobs/find', { method: 'POST', body: { publisher: pagePublisher(), jobNo: no }, label: 'Reading ' + no })
      .then(function (j) { return j.job ? jrKeep(s, sh, j.job) : jrStart(s, sh, no); })
      .then(function (x) { delete b[sh]; return x; }, function (e) { delete b[sh]; log('job record', no, e && e.message); throw e; });
    b[sh] = pr; JR.busy.set(s, b); return pr;
  }
  function jrPatch(s, sh, f) {   // f: fields, or function (job) → fields, read against the job as it stands
    return jrEnsure(s, sh).then(function (job) {
      if (!job) return null;
      var go = function (j0, again) {
        var body = Object.assign({ version: j0.version }, typeof f === 'function' ? f(j0) : f);
        return adsApi('/jobs/' + encodeURIComponent(j0.id), { method: 'PATCH', body: body, label: 'Updating ' + j0.job_no }).then(function (r) {
          if (r.status === 409 && !again) return jrCall('/jobs/' + encodeURIComponent(j0.id), { label: 'Reading ' + j0.job_no }).then(function (g) { return go(g.job, true); });
          if (!r.ok || !r.json || !r.json.job) throw new Error((r.json && r.json.error) || ('ix-sales answered HTTP ' + r.status));
          return jrKeep(s, sh, r.json.job);
        });
      };
      return go(job, false);
    }).then(function (j) { jrTasks(); return j; }, function (e) { toast(fillW(JR_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); return null; });
  }
  function jrDesign(s, sh, designId) {   // a design made or opened in Canva: on the job, and the job is in Canva
    if (!designId) return;
    jrPatch(s, sh, function (j) { var ds = (j.designs || []).slice(); if (ds.indexOf(designId) < 0) ds.push(designId); return { designs: ds, status: j.status === 'out' ? 'out' : 'in_canva' }; });
  }
  function jrAfterSave(s, sh, o) {   // o: { rows, what, ex, fromV, multi, held, fin, designId }
    var st = o.what === 'send' ? 'out' : (o.what === 'current' || o.what === 'hold') ? 'approved' : o.what === 'draft' ? 'in_canva' : 'saved';
    return jrPatch(s, sh, function (j) {
      var f = { status: st };
      if (o.designId) { var ds = (j.designs || []).slice(); if (ds.indexOf(o.designId) < 0) { ds.push(o.designId); f.designs = ds; } }
      if (o.what === 'draft' || o.ex) return f;
      var ps;
      if (o.fromV) {
        ps = (j.proofs || []).slice(); if (!ps.some(function (p) { return p && p.ad_id === o.fromV.id; })) ps.push({ letter: '', ad_id: o.fromV.id, state: 'sent' });
        f.replaces_ad_id = o.fromV.id; f.kind = 'rebuild';
      } else {
        var now = (o.rows || []).map(function (rw) { return rw.id; });
        ps = (o.rows || []).map(function (rw, i) { return { letter: o.multi ? PROOF_LETTERS[i] : '', ad_id: rw.id, state: 'sent', page: rw.page || 0 }; })
          .concat((o.held || []).map(function (q) { return { letter: '', ad_id: null, state: 'hold', page: q.n }; }))
          .concat((j.proofs || []).filter(function (p) { return p && p.ad_id && now.indexOf(p.ad_id) < 0; }).map(function (p) { return Object.assign({}, p, { state: 'earlier' }); }));   // an earlier round's saved proofs stay on the record
        if (o.multi) f.kind = 'proofset'; else if (o.fin) f.kind = 'finished';
      }
      f.proofs = ps;
      if (!j.source) f.source = o.fin ? 'finished upload' : sh === 'text' ? 'text ad tool' : 'made in canva';
      return f;
    });
  }
  function jrBackfillOnce() {   // once per browser and publisher: this browser's held jobs and the In Canva list go to the job record
    var pub = pagePublisher(); if (!pub) return;
    var key = JR.sentKey + pub; try { if (localStorage.getItem(key)) return; } catch (e) { return; }
    Promise.all([asAllRecs().catch(function () { return []; }), canvaApi('/drafts').catch(function () { return { drafts: [] }; })]).then(function (r) {
      var browserJobs = (r[0] || []).filter(function (x) { return x && x.fmt === AS.fmt && x.custId && x.shape; }).map(function (x) {
        var no = x.jobNo || (x.data && x.data.jobNos && typeof x.data.jobNos[x.shape] === 'string' ? x.data.jobNos[x.shape] : '');
        return { key: x.key, customerId: x.custId, shape: x.shape, jobNo: no || '' }; });
      var designs = ((r[1] && r[1].drafts) || []).filter(function (d) { return d && d.designId && d.customer && d.customer.id; })
        .map(function (d) { return { designId: d.designId, customerId: d.customer.id, jobNo: d.jobNo || jobNoOfName(d.title), state: d.state, shape: d.shape || '' }; });
      var done = function () { try { localStorage.setItem(key, new Date().toISOString()); } catch (e) {} };
      if (!browserJobs.length && !designs.length) { done(); return; }
      return jrCall('/jobs/backfill', { method: 'POST', body: { publisher: pub, only: 'browser', browserJobs: browserJobs, designs: designs }, label: 'Sending this browser’s jobs to the job record' })
        .then(function (j) { done(); log('job record: first run', j.report || {}); jrTasks(); });
    }).catch(function (e) { log('job record: first run failed; it is tried again on the next visit', e && e.message); });
  }
  // ── v4.12.82 · S12 B3 · the safety net: an ad opened with no number gets one (ix-sales /ads/job-number/assign) ──
  var JOB_SAFE_WORDS = { fail: 'This ad has no job number, and ix-sales could not give it one: {why}' };   // HC-P-AMS12-4
  var JN_SAFE = { busy: {}, fail: {} };
  function jobNoEnsure(sh, ids) {   // ids: the ADS rows the job opened (a proof set shares one number)
    ids = (ids || []).filter(function (x) { return /^[0-9a-f]{24}$/.test(x || ''); });
    var k = ids.join(','), job = S, pub = pagePublisher();
    if (!ids.length || !NAME_CODES[sh] || !pub || JN_SAFE.busy[k] || JN_SAFE.fail[k]) return;
    JN_SAFE.busy[k] = 1;
    salesCall('/ads/job-number/assign', { publisher: pub, shape: sh, adIds: ids }, 'Job number').then(function (j) {
      delete JN_SAFE.busy[k];
      if (!j || !j.jobNo) throw new Error('ix-sales answered no number.');
      job.jobNos = job.jobNos || {}; job.jobNos[sh] = j.jobNo;
      jobNamesLocal(job, j.names || {});
      log('job number given', { ads: k, jobNo: j.jobNo, already: !!j.already });
      render(); if (window.IxAdsTab) IxAdsTab.refresh();
    }).catch(function (e) { delete JN_SAFE.busy[k]; JN_SAFE.fail[k] = (e && e.message) || String(e); toast(fillW(JOB_SAFE_WORDS.fail, { why: JN_SAFE.fail[k] }), 'err'); });
  }
  function jobNamesLocal(job, names) {   // the new names, everywhere this page holds the old ones
    (S.ads || []).forEach(function (it) { if (names[it.id] && it.fieldData) it.fieldData.name = names[it.id]; });
    var cv = job.canva || {}, ex = cv.existing;
    if (ex && names[ex.adId]) ex.name = names[ex.adId];
    (cv.pages || []).forEach(function (q) { if (q.adId && names[q.adId]) q.name = names[q.adId]; });
    if (cv.fromVersion && names[cv.fromVersion.id]) cv.fromVersion.name = names[cv.fromVersion.id];
    if (job.txa && job.txa.existing && names[job.txa.existing.id]) job.txa.existing.name = names[job.txa.existing.id];
    if (job.fix && names[job.fix.adId]) job.fix.name = names[job.fix.adId];
    if (job.replaceAd && names[job.replaceAd.id]) { job.replaceAd.name = names[job.replaceAd.id]; job.replaceAd.no = jobNoOfName(job.replaceAd.name); }
  }
  function jobRenamed(n) { toast(fillW(JOB_WORDS.renamed, { n: n }), 'ok'); loadAds().then(render); if (window.IxAdsTab) IxAdsTab.refresh(); }
  function jobSeedOnce() {   // once per page: the publisher's existing ADS rows get their numbers (ix-sales does it once ever)
    if (JN.seedAsked) return; JN.seedAsked = true;
    var pub = pagePublisher(); if (!pub) return;
    adsApi('/ads/job-numbers/seed', { method: 'POST', body: { publisher: pub }, label: 'Job numbers' }).then(function (r) {
      if (r.ok && r.json && r.json.now && r.json.renamed) jobRenamed(r.json.renamed);
      else if (!r.ok && r.status !== 503) log('err', 'Job numbers: ' + ((r.json && r.json.error) || ('HTTP ' + r.status)));
    });
  }
  var VIS = { gen: 0 };   // v4.12.102: counts every time the tab leaves view or comes back; a moment needs it unchanged
  (function () { var bump = function () { VIS.gen++; }; document.addEventListener('visibilitychange', bump); window.addEventListener('blur', bump); window.addEventListener('focus', bump); })();
  function hereNow() { return document.visibilityState === 'visible' && (!document.hasFocus || document.hasFocus()); }
  var JBM = { end: null, showMs: 2600 };   // HC-P-AMS10-8: the moment stays on screen until you are on the page, then 2.6 s
  function jbmLog(w, o) { try { console.info('[ix-admaker] moment · ' + w, o || ''); } catch (e) {} }
  function jobBackMoment(no, line) {   // "BA-006 is back from Canva", before Check (Job number artboard)
    if (JBM.end) JBM.end();   // only the newest moment shows
    var here = function () { return document.visibilityState === 'visible' && (!document.hasFocus || document.hasFocus()); };
    var el = document.createElement('div'); el.className = 'am-back'; el.setAttribute('role', 'status'); el.style.animation = 'none';   // the fade waits for you too (CSS v4.12.21 fades it out at 2.6 s)
    el.innerHTML = '<div class="chip">' + esc(no) + '</div><div class="is">' + esc(JOB_WORDS.back) + '</div>' + (line ? '<div class="sub">' + esc(line) + '</div>' : '');
    var done = false, t = 0, evs = [[document, 'visibilitychange'], [window, 'focus'], [document, 'pointermove'], [document, 'pointerdown'], [document, 'keydown']];
    function off() { evs.forEach(function (x) { x[0].removeEventListener(x[1], on, true); }); }
    function end() { if (done) return; done = true; clearTimeout(t); off(); el.remove(); if (JBM.end === end) JBM.end = null; jbmLog('gone', no); }
    function count(why) { off(); jbmLog('you are here (' + why + ')', no); el.style.animation = ''; t = setTimeout(end, JBM.showMs); }
    function on(e) { if (document.visibilityState !== 'visible') return; if ((e.type === 'visibilitychange' || e.type === 'focus') && !here()) return; count(e.type); }
    el.addEventListener('click', end); document.body.appendChild(el); JBM.end = end;
    jbmLog('on screen', { no: no, visible: document.visibilityState, focus: document.hasFocus ? document.hasFocus() : null });
    if (here()) count('already'); else evs.forEach(function (x) { x[0].addEventListener(x[1], on, true); });
  }
  function nthOfShape(rows, i) { var sh = rows[i].shape, k = 0; for (var j = 0; j <= i; j++) if (rows[j].shape === sh) k++; return k; }   // v4.12.5
  function needsAll() {
    var sent = sentBackItems(), needed = S.needs.filter(function (x) { return x.kind === 'needed'; }), notes = S.needs.filter(function (x) { return x.kind === 'note'; });
    var byWhen = function (a, b) { return String(a.when || '').localeCompare(String(b.when || '')); };
    needed.sort(byWhen); notes.sort(byWhen);
    return { sent: sent, needed: needed, note: notes, all: sent.concat(needed, notes) };
  }
  function item() { var all = needsAll().all; for (var i = 0; i < all.length; i++) if (all[i].id === S.sel) return all[i]; return null; }

  // ══════════════════════════════════════════════════════════════
  //  Shell: header (title flush left, ⓘ, steps), body, save bar
  // ══════════════════════════════════════════════════════════════
  function badge() {
    if (!(window.IxInfo && IxInfo.badge)) return '';
    return IxInfo.badge({ file: FILE, version: VERSION, title: W.title,
      blurb: 'Lists every ad job waiting (sent back, ad needed, note only) and makes a banner and sidebar Set from a print ad, a dropped file, an earlier version or nothing. Drafts are painted by ix-ad-layouts from the ten platform layouts; each saved option is its own ADS version row, Pending, with its recipe.',
      scenarios: [
        { name: 'Worker \u2014 ix-adreformat', note: 'TA_CONFIG.adReformatWorker: reads the ad (parts, plan, subject boxes)' },
        { name: 'Worker \u2014 ix-object-isolator', note: 'TA_CONFIG.objectIsolatorWorker: cuts a print logo onto transparency' },
        { name: 'Worker \u2014 ix-issue-data', note: '/plans and /plan-board: Ad needed' },
        { name: 'Worker \u2014 ix-asset-list', note: '/list?type=ad: sent back, versions, recipes' },
        { name: 'Scenario B \u2014 Route 4', note: 'TA_CONFIG.makeConditioner: MEDIA rows for the painted shapes' },
        { name: 'Scenario 104', note: 'TA_CONFIG.makeCreateAssets: the ADS version row with its recipe' },
        { name: 'Scenario 114', note: 'TA_CONFIG.makeUpdateCustomer: colours, fonts, a replaced logo' },
        { name: 'Scenario G \u2014 updateAd', note: 'TA_CONFIG.makeStudio: the send-back fix' }
      ],
      companions: CSS_FILE + ' \u00b7 ix-ad-layouts v' + (window.IxAdLayouts ? IxAdLayouts.VERSION : '?') + ' \u00b7 ix-pdf-pager v1.1.0 \u00b7 ix-canva v0.2.0 \u00b7 ix-ads-board v1.0.0 \u00b7 ix-info \u00b7 ix-buttons' });
  }
  // v2.0.0: the five steps are the spine - a row of boxes, one line each; a reached step is a button back to it.
  // v3.0.0: a step is open when its screen has something to show: Read once read, Pick once painted, Fine-tune with one picked, Save with one kept
  function canStep(n) {
    if (S.saving) return false;
    if (n === 1) return true;
    if (finMode()) return n === 2 ? !!(cust() && S.shape) : n === 3 ? finReady() : false;   // v4.12.80
    if (textMode()) return n === 2 && !!cust();   // v4.12.29
    if (canvaMode()) { var cv0 = S.canva || {}; if (n === 2) return !!(S.read || S.src === 'none'); if (n === 3) return !!(S.read || S.src === 'none') && S.screen !== 'start'; if (n === 4) return !!cv0.job; if (n === 5) return !!cv0.img; return false; }   // v4.11.0
    if (improveMode()) { if (n === 2) return !!(S.read || S.ed); if (n === 3) return !!(S.ed && !S.ed.clean && forward()); if (n === 4) return !!(S.ed && keptItems().length); return false; }   // v4.3.0
    if (n === 2) return !!(S.read || S.src === 'none' || S.ed);
    if (n === 3) return !!(S.ed && S.cleanReady);   // v4.2.0: Clean up, once it has been opened for this job
    if (n === 4) return !!(S.ed && !S.ed.clean && S.drafts && S.screen !== 'clean');
    if (n === 5) return !!(S.ed && !S.ed.clean && S.screen !== 'clean' && forward());
    if (n === 6) return !!(S.ed && !S.ed.clean && S.screen !== 'clean' && keptItems().length);
    return false;
  }
  function improveMode() { return S.mode === 'improve'; }
  var CANVA_STEPS = ['Start', 'Read', 'Set up', 'Canva', 'Check', 'Save'], CANVA_SUBS = ['Who, which shape, from what', 'The ad, and what we found', 'What goes to Canva', 'Lay it out there', 'The finished ad, on a phone', 'Then save'];   // v4.11.0
  var CANVA_STEP_OF = { start: 1, read: 2, setup: 3, canva: 4, check: 5, save: 6, done: 6 }, CANVA_SCREEN = { 1: 'start', 2: 'read', 3: 'setup', 4: 'canva', 5: 'check', 6: 'save' };
  function stepNames() { if (textMode()) return TXA_WORDS.steps; if (finMode()) return FIN_WORDS.steps; return canvaMode() ? CANVA_STEPS : improveMode() ? ['Start', 'Read', 'Improve', 'Save'] : STEP_NAMES; }
  function stepSubs() { if (textMode()) return TXA_WORDS.subs; if (finMode()) return FIN_WORDS.subs; return canvaMode() ? CANVA_SUBS : improveMode() ? ['Who, which shape, from what', 'The ad, and what we found', 'This shape, better online', 'Final check, then save'] : STEP_SUBS; }
  function stepOf(scr) { if (textMode()) return { start: 1, txa: 2, save: 3, done: 3 }[scr] || 1; if (finMode()) return FIN_STEP_OF[scr] || 1; return canvaMode() ? (CANVA_STEP_OF[scr] || 1) : improveMode() ? ({ start: 1, read: 2, finetune: 3, tune: 3, save: 4, done: 4 }[scr] || 1) : (SCREEN_STEP[scr] || 1); }
  function stepsHTML() {
    if (S.screen === 'fix' || S.screen === 'fixdone') return '<div class="am-steps"><div class="am-step now wide"><em>!</em><div><b>' + W.fixing + '</b><span>Replaces the returned shape only</span></div></div></div>';
    var k = stepOf(S.screen), saved = S.screen === 'save' && S.saving && (S.saving.done || S.saving.err), names = stepNames(), subs = stepSubs();
    return '<div class="am-steps">' + names.map(function (n, i) {
      var num = i + 1, st = num < k ? 'done' : num === k ? 'now' : '', can = num !== k && canStep(num);
      var isLast = num === names.length;
      return '<' + (can ? 'button type="button" data-step="' + num + '"' : 'div') + ' class="am-step ' + st + '"><em>' + (num < k || (isLast && saved) ? '\u2713' : num) + '</em><div><b>' + n + '</b><span>' + subs[i] + '</span></div></' + (can ? 'button' : 'div') + '>';
    }).join('') + '</div>';
  }
  // v2.0.0: one frame. shell(centre, bar, opts) - opts.left / opts.right override the standing columns (null = none).
  function shell(body, bar, opts) {
    opts = opts || {};
    var m = document.getElementById(MOUNT_ID); if (!m) return;
    var right = 'right' in opts ? opts.right : (cust() && S.screen === 'start' ? useCol() : '');   // v3.0.0: The drafts will use sits on Start; Read and Fine-tune bring their own
    // v2.8.0: the job list on the left; the open jobs' tabs and ONE job panel (steps, job line, work, save bar) beside it
    var job = !!S.sel;
    m.innerHTML = '<div class="am"><div class="am-head"><div class="am-headrow"><h2>' + W.title + '</h2><span class="am-tag">' + W.tagline + '</span>' + badge() + '</div></div>' +
      '<div class="am-frame am-frame--one">' +   // v4.12.39: no left queue; jobs come from the Task list
      '<div class="am-work">' + tabsHTML() +
      '<div class="am-panel scr-' + S.screen + (JOBS.length ? '' : ' notabs') + '">' + (job ? stepsHTML() : '') +   // v3.0.1: no customer line; the tab names the job
      '<div class="am-body">' + col('am-main', '', body + keptStrip()) + (right === null || right === '' ? '' : col('am-right', '', right)) + '</div>' +
      (/^<div class="ix-save-rail/.test(bar) ? bar : '<div class="am-savebar">' + bar + '</div>') + '</div></div></div></div>';   // v4.12.32: the rail is full width, fixed
    placeBar();
    var q0 = afterRender; afterRender = []; q0.forEach(function (f) { try { f(); } catch (e) { log('afterRender', e); } });   // v4.12.81: emptied before it runs
    try { trackSel(); pinBar(); } catch (e) { /* no toolbar on this screen */ }   // v4.8.1: a redrawn toolbar takes its pinned place at once
  }
  var afterRender = [];
  function later(f) { afterRender.push(f); }
  function barHTML(msg, acts, o) {   // v4.12.32: every step's bar is the one save rail (ix-save-rail)
    if (!window.IxSaveRail) return '<div class="am-msg">' + msg + '</div><div class="am-grow"></div>' + acts;
    o = o || {};
    var railBtns = function (h) { return String(h || '').replace(/ style="height:34px !important;padding:0 16px !important;font-size:13px !important"/g, '')
      .replace(/class="am-ghost"/g, 'class="am-ghost ix-sr-sec"').replace(/class="am-revert"/g, 'class="am-revert ix-sr-sec"'); };   // v4.12.34: Back passed as lead too
    acts = railBtns(acts);
    var disc = S.sel && (S.asKey || S.touched) && !asPast(S) ? '<button type="button" class="am-ghost ix-sr-sec" data-act="jobDiscard">Discard draft</button>' : '';   // v4.12.54: throw the job away from where it is worked on
    return IxSaveRail.html({ key: 'am', attr: 'data-act', note: msg, ready: o.ready || null, choice: o.choice || null, before: railBtns(o.lead) + disc + (o.cancel ? '' : acts), cancel: o.cancel || null, after: o.cancel ? acts : '' });   // Back on the left, Cancel beside Save
  }
  function whatChoice() {   // v4.12.32: What happens, as a choice on the rail (was the right-hand card)
    var cv = S.canva || {}, c = cust() || {}, low = shapeLabel(S.shape).toLowerCase(), SW = SAVE_WORDS, keys = whatKeys();
    if (cv.what && keys.indexOf(cv.what) < 0) cv.what = null;
    return { label: SW.head, need: SW.sub, value: cv.what || '', act: 'whatPick', options: keys.map(function (k) { var o = SW.opts[k];
      return { v: k, label: o[0], sub: fillW((textMode() && k === 'draft' && TXA_WORDS.draftOpt) || (cv.existing && SW.optsSaved[k]) || o[1], { customer: c.name || 'the customer', shape: low }) }; }) };
  }
  // v1.0.2 (UX-031): the save bar is fixed to the bottom of the viewport, the width of the pane it serves, above everything else.
  function placeBar() {
    var m = document.getElementById(MOUNT_ID), am = m && m.querySelector('.am'), bar = m && m.querySelector('.am-savebar');
    if (!am || !bar) return;
    var r = am.getBoundingClientRect();
    am.style.height = '';   // v4.7.1: no height from the window; the page grows with its content
    var pn = m.querySelector('.am-panel'), pr = pn ? pn.getBoundingClientRect() : r;   // v2.8.0: the bar is the job panel's
    bar.style.left = Math.round(pr.left) + 'px'; bar.style.width = Math.round(pr.width) + 'px';
  }
  window.addEventListener('resize', placeBar);
  function btn(act, label, kind, disabled, extra) {
    return '<button type="button" class="' + (kind === 'ai' ? 'ix-btn ix-ai-btn' : 'ix-btn ix-btn--' + (kind || 'primary')) + '" data-act="' + act + '"' + (disabled ? ' disabled' : '') + (extra || '') +
      ' style="height:34px !important;padding:0 16px !important;font-size:13px !important">' + label + '</button>';
  }
  function ghost(act, label, data) { return '<button type="button" class="am-ghost" data-act="' + act + '"' + (data || '') + '>' + label + '</button>'; }
  function revert(act, data) { return '<button type="button" class="am-revert" data-act="' + act + '"' + (data || '') + '>cancel</button>'; }
  var FLAG_BG = { ok: '#E6F2EC', warn: '#FBF3DF', bad: '#FBEAE7' };
  function flag(level, text) { return '<span class="am-flag ' + level + '" style="background:' + (FLAG_BG[level] || FLAG_BG.warn) + ' !important">' + esc(text) + '</span>'; }
  function col(cls, style, inner) { return '<div class="am-col ' + (cls || '') + '" style="' + (style || '') + '">' + inner + '</div>'; }
  function colh(t, sub) { return '<div class="am-colh">' + esc(t) + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>'; }
  function inp(attrs, value, dirty, pad) {
    // v1.0.2: pad lets the colour boxes clear their swatch (the inline !important here beat the stylesheet's padding-left).
    return '<input class="am-inp' + (dirty ? ' am-dirty' : '') + '" type="text" ' + attrs + ' value="' + esc(value) + '"' +
      ' style="height:30px !important;padding:' + (pad || '0 10px') + ' !important;font-size:12.5px !important;width:100% !important;box-sizing:border-box !important;margin:0 !important">';
  }
  function swatch(v) { return '<i class="dot' + (v ? '' : ' empty') + '" style="background:' + (v || 'transparent') + ' !important"></i>'; }
  var COL_PAD = '0 10px 0 34px';

  // ══════════════════════════════════════════════════════════════
  //  1 · Start
  // ══════════════════════════════════════════════════════════════
  function queueHTML(N, skipId) {
    var h = '';
    [['sent', W.sent, N.sent], ['needed', W.needed, N.needed], ['note', W.note, N.note]].forEach(function (g) {
      var rows = g[2].filter(function (x) { return x.id !== skipId; }); if (!rows.length) return;
      h += '<div class="am-nag"><div class="am-nagh am-k-' + g[0] + '">' + g[1] + '<span class="n">' + rows.length + '</span></div>';
      rows.forEach(function (x) { h += naHTML(x, x.id === S.sel); });   // v2.8.0: the job in front is ringed
      h += '</div>';
    });
    return h;
  }
  function naHTML(x, on) {
    return '<button type="button" class="am-na am-k-' + x.kind + (on ? ' on' : '') + (x.err ? ' err' : '') + '" data-na="' + esc(x.id) + '">' +
      (x.picture ? '<div class="th"><img src="' + esc(x.picture) + '" alt=""></div>' : '') +
      '<div class="am-nab"><h4>' + esc(x.title) + '</h4><div class="w">' + esc(x.what) + (x.coming ? '<span class="am-coming">' + W.coming + '</span>' : '') + '</div>' +
      (x.q ? '<div class="q" title="' + esc(x.q) + '">' + esc(x.q) + '</div>' : '') + '<div class="m">' + esc(x.m) + '</div>' + openMark(x.id) + '</div></button>';
  }
  function openMark(id) {   // v2.8.0: an open job says so on its card
    var j = jobFor(id); if (!j) return '';
    return '<div class="am-openm">' + (dirtyOf(j) ? '<i class="am-gdot" role="img" aria-label="Unsaved changes"></i>' : '') + 'Open \u00b7 ' + esc(stepWordOf(j)) + '</div>';
  }
  // LEFT - the job, on every step. Nothing picked yet -> the whole queue under Needs action.
  // v2.8.0: LEFT - every job, always. The job in front is ringed; open jobs say so.
  function jobCol() {
    var N = needsAll(), h = '';
    if (typeof S.loading.needs === 'string') h += '<div class="am-err">' + esc(S.loading.needs) + '</div>';
    if (typeof S.loading.ads === 'string') h += '<div class="am-err">' + esc(S.loading.ads) + '</div>';
    if (S.obErr) h += '<div class="am-err">' + esc(S.obErr) + '</div>';
    if (CUST_ATTRS.missing.length) h += '<div class="am-err">The page\u2019s .customers-wrapper has no ' + esc(CUST_ATTRS.missing.join(', ')) + '. Add the attribute' + (CUST_ATTRS.missing.length > 1 ? 's' : '') + ' on the TITLES-ADMIN Template.</div>';
    var loading = S.loading.needs === true || S.loading.ads === true;
    return '<div class="am-wohead"><span class="am-wotitle">' + W.workingOn + '</span><span class="am-wocount">' + (loading ? 'loading\u2026' : N.all.length + ' jobs') + '</span>' +
      '<button type="button" class="am-newad" data-act="newC">+ ' + W.newC + '</button>' + (S.sel ? '<button type="button" class="am-railx" data-act="railClose" title="Fold the job list">\u00ab</button>' : '') + '</div>' +
      '<div class="am-wosub">Click a job to open it. Open jobs keep their place.</div>' + h + queueHTML(N, null);
  }
  // v2.8.0: the line under the steps: who, the job, the send-back words, where it started
  function jobLine() {
    var it = item(), c = cust();
    var srcWord = { print: W.srcPrint, drop: W.srcDrop, paste: 'a screenshot', version: W.srcVersion, piece: 'a saved piece', none: W.srcNone }[S.src] || '';
    var fv = S.src === 'version' && S.fromVersion ? versionsOf(S.custId).filter(function (v) { return v.id === S.fromVersion; })[0] : null;
    var nm = String(c ? c.name : (it && it.title) || '').toLowerCase().trim(), same = function (t) { t = String(t || '').toLowerCase().trim(); return !t || t === nm || nm.indexOf(t) === 0; };   // v2.8.1: no repeats of the name
    var bits = [jobWord(it)];
    if (it && it.kind !== 'note' && it.m) bits.push(it.m);
    if (it && it.q && !same(it.q)) bits.push(it.q);
    if (S.screen !== 'start' && srcWord) bits.push('starting from ' + srcWord.toLowerCase() + (fv && !same(fv.name) ? ' \u00b7 ' + fv.name : ''));
    return '<div class="am-jobline"><b>' + esc(c ? c.name : (it && it.title) || W.newC) + '</b><span>' + esc(bits.join(' \u00b7 ')) + '</span></div>';
  }
  // v2.8.0: Kept for Save sits at the foot of the Make work area (it was in the left column)
  function keptStrip() {
    if (!S.ed || S.screen !== 'make') return '';
    var ks = keptItems();
    later(function () { document.querySelectorAll('#' + MOUNT_ID + ' [data-keptcv]').forEach(function (el) { var k = itemById(+el.getAttribute('data-keptcv')); if (k && k.paint) { el.innerHTML = ''; el.appendChild(canvasView(k.paint.canvas, 60)); } }); });
    return '<div class="am-keptwrap">' + colh(W.keptFor, ks.length ? ks.length + ' so far' : '') + (ks.length ? '<div class="am-keptstrip">' + ks.map(function (k) { return '<div class="am-keptrow"><div class="pic" data-keptcv="' + k.id + '"></div><div class="tx"><b>' + esc(k.label) + '</b></div><button type="button" class="am-revert" data-act="unkeep" data-id="' + k.id + '">drop</button></div>'; }).join('') + '</div>' : '<div class="am-note">Nothing yet. Keep a proposal as it is, or edit one and keep that.</div>') + '</div>';
  }
  // RIGHT - The drafts will use. Quiet when the record has it; one thing to do when it does not. Never a worse source beside a better one.
  function useCol() {
    var c = cust(); if (!c) return '';
    var editing = S.screen !== 'start';
    var h = colh(W.willUse);
    var lg = '<div class="am-urow"><div class="k">' + W.logo;
    if (c.logo || S.logoNewUrl) {
      var dark = S.logoSwap ? '' : (c.logo || S.logoNewUrl), light = S.logoSwap ? c.logo : c.logoLight, td = logoTone(dark);
      var knownLight = td && td !== 'checking' && td.ok && td.transparent && td.light;
      lg += '<span>\u00b7 ' + (S.logoNewUrl && !c.logo ? 'your file, saved to the customer on Save' : 'from the customer') + '</span></div>' +
        '<div class="am-chips"><div class="am-chip ' + darkPlate(dark) + '">' + (dark ? '<img src="' + esc(dark) + '" alt="">' : '<span>Light panels: the business name is drawn</span>') + '</div>' +
        '<div class="am-chip ondark">' + (light ? '<img src="' + esc(light) + '" alt="">' : '<span>No light logo \u00b7 on dark, a white plate only where it would not read</span>') + '</div></div>';
      if (S.logoSwap) lg += '<div class="am-urnote">Dark-slot file moved to dark panels for this ad. ' + revert('logoSwapOff') + ' <label class="am-tick small"><input type="checkbox" id="am-logoswapkeep"' + (S.logoSwapKeep ? ' checked' : '') + '> Save the swap to the customer</label></div>';
      else if (knownLight && !light) lg += '<div class="am-urnote">' + flag('warn', 'This file is light') + ' It will vanish on light panels. <button type="button" class="am-revert am-link" data-act="logoSwapOn">Use it on dark panels instead</button></div>';
      else if (td === 'checking') lg += '<div class="am-urnote">Checking the file\u2026</div>';
      else lg += '<div class="am-urnote">Light panels \u00b7 dark panels. ' + W.nothingToDecide + '</div>';
      if (S.logoUse === 'print') lg += '<div class="am-urnote">' + flag('warn', 'Using the cut from the print ad') + ' this version only. ' + revert('logoCancel') + '</div>';
    } else {
      lg += '<span class="am-flag warn" style="background:#FBF3DF !important">None on the customer</span></div>' +
        '<div class="am-ask"><div>Fetch one and save it to the customer. Paste a link to the file.</div>' +
        inp('data-logonew="1" placeholder="Logo file link (Uploadcare or any image URL)"', S.logoNewUrl, false) +
        (S.printLogo && S.logoUse !== 'print' ? '<div class="am-urnote">No file to be had? <button type="button" class="am-revert am-link" data-act="logoPrint">Use the cut from the print ad</button> for this version only.</div>' : '') +
        (S.logoUse === 'print' ? '<div class="am-urnote">' + flag('warn', 'Using the cut from the print ad') + ' this version only. ' + revert('logoCancel') + '</div>' : '') + '</div>';
    }
    h += lg + '</div>';
    if (editing && S.whole && S.screen === 'read') {   // v2.7.1: what the source is decides whether it is offered as itself
      var tCh = S.srcType !== S.srcType0, same = sameType(), tgt = shapeLabel(targetShape() || 'banner').toLowerCase();
      h += '<div class="am-urow"><div class="k">The ad<span>\u00b7 ' + (tCh ? 'set by you' : esc(S.srcTypeFrom || '')) + '</span>' + (tCh ? revert('srcTypeCancel') : '') + '</div>' +
        '<div class="am-ctl"><div class="am-lab">Read as</div><select class="am-sel' + (tCh ? ' am-dirty' : '') + '" id="am-srctype" style="height:32px !important;font-size:12.5px !important;width:100% !important">' +
        (S.srcType ? '' : '<option value="" selected disabled>Choose what this ad is</option>') +
        SRC_TYPES.map(function (t) { return '<option value="' + t[0] + '"' + (S.srcType === t[0] ? ' selected' : '') + '>' + esc(t[1]) + '</option>'; }).join('') + '</select></div>' +
        '<div class="am-urnote">' + (same ? 'Same type as the ' + esc(tgt) + ' you are making: offered as it is first, then the layouts.'
          : 'A ' + esc(typeWord(S.srcType).toLowerCase()) + ' made into a ' + esc(tgt) + ': used as the brief. The layouts take its words, logo, colours and the photo inside it.') + '</div></div>';
    }
    if (editing) {
      var ph = '<div class="am-urow"><div class="k">' + W.photo + '<span>\u00b7 cut from the ad</span></div>';
      var markSrc = photoSource(), canMark = !!markSrc && S.screen === 'read' && !S.reading;
      var markLink = canMark ? '<a href="#" class="am-up" data-act="photoMark">' + W.markPhoto + '</a>' : '';
      var showPieces = S.pics.length > 1, nMarked = S.pics.filter(function (p) { return p.marked; }).length;
      var pieces = showPieces ? '<div class="am-phpicks">' + S.pics.map(function (p) { return '<button type="button" class="am-phpick' + (p.marked ? ' cut' : '') + (S.photo && S.photo.i === p.i ? ' on' : '') + '" data-pick="' + p.i + '" title="' + esc(p.label || p.kind) + '"><span class="th" data-pickth="' + p.i + '"></span></button>'; }).join('') + '<small>' + (nMarked ? nMarked + ' marked \u00b7 ' : '') + W.foundPieces + (markLink ? ' \u00b7 ' : '') + markLink + '</small></div>' : (markLink ? '<div class="am-phpicks"><small>' + markLink + '</small></div>' : '');
      var cart = S.pics.filter(function (p) { return p.marked; });
      if (cart.length) {
        var unsaved = cart.filter(function (p) { return !p.mediaId; }).length;
        pieces += '<div class="am-urow am-cart"><div class="k">' + W.pieces + '<span>\u00b7 ' + W.piecesSub + '</span></div>' + cart.map(function (p) {
          var st = p.mediaId ? flag('ok', 'Saved \u00b7 MEDIA') : p.state === 'saving' ? flag('warn', 'Saving\u2026') : p.state === 'bad' ? flag('bad', 'Failed') : flag('warn', 'Not saved');
          return '<div class="am-cartrow"><span class="th' + (p.cutout ? ' checker' : '') + '" data-cartth="' + p.i + '"></span><div class="tx"><b>' + esc(p.label) + '</b><small>' + (p.shape === 'circle' ? 'circle \u00b7 ' : '') + p.img.width + ' \u00d7 ' + p.img.height + ' px' + (p.err ? ' \u00b7 ' + esc(p.err) : '') + '</small></div>' + st + (p.mediaId || p.state === 'saving' ? '' : ' <a href="#" class="am-revert" data-drop-piece="' + p.i + '">drop</a>') + '</div>'; }).join('') +
          '<div class="am-srcl" style="margin-top:6px">' + (unsaved ? unsaved + ' not saved \u00b7 ' + (S.screen === 'read' ? 'Save pieces as media in the bar, or they are saved with the ad.' : 'saved with the ad.') : 'All saved to ' + esc(cust().name) + '\u2019s media.') + '</div></div>';
        later(function () { cart.forEach(function (p) { var t = document.querySelector('[data-cartth="' + p.i + '"]'); if (t) { t.innerHTML = ''; t.appendChild(thumbOf(p.img, 34)); } }); });
      }
      if (S.photo) {
        var sh = ['banner', 'sidebar'].map(function (shape) { return sharpFor(shape); });
      var isAsIs = function () { return S.photo && S.photo.whole; };
        var allSharp = sh.every(function (r) { return r[0] === 'ok'; });
        ph += '<div class="am-phrow"><div class="am-phth" id="am-photo-th"></div><div style="flex:1;min-width:0"><div class="am-flags">' + (S.photo.marked ? flag('ok', W.markedByYou + (S.photo.shape === 'circle' ? ' \u00b7 circle, transparent' : '')) + ' ' : '') + (S.photo.whole ? flag('warn', 'This is the whole ad, not a photo') : (allSharp ? flag('ok', 'Sharp for both shapes') : sh.map(function (r, i) { return flag(r[0], shapeLabel(i ? 'sidebar' : 'banner') + ': ' + r[1]); }).join(' '))) + '</div>' + (S.photo.whole ? '<div class="am-urnote">No photo was found inside the ad, so the layouts that need one are left out. ' + (canMark ? 'Mark a part of it to use as a photo. ' : '') + 'Use it only if you want the whole old ad inside the new one.</div>' : '') +
          '<div class="am-seg"><button type="button" class="' + (S.usePhoto ? 'on' : '') + '" data-photo="1">' + W.useIt + '</button><button type="button" class="' + (!S.usePhoto ? 'on' : '') + '" data-photo="0">' + W.leaveOut + '</button></div></div></div>' + pieces;
        later(function () { var pht = document.getElementById('am-photo-th'); if (pht && S.photo) { pht.innerHTML = ''; pht.appendChild(thumbOf(S.photo.img, 64)); } });
      } else ph += '<div class="am-urnote">' + W.noPhoto + ' Logo-led and brand-block layouts only.</div>' + pieces;
      later(function () { S.pics.forEach(function (p) { var t = document.querySelector('[data-pickth="' + p.i + '"]'); if (t) { t.innerHTML = ''; t.appendChild(thumbOf(p.img, 34)); } }); });
      h += ph + '</div>';
    }
    var fh = fontOf(c.fontHead), fb = fontOf(c.fontBody), ft = '<div class="am-urow"><div class="k">' + W.fonts;
    if (fh && fb) ft += '<span>\u00b7 from the customer</span></div><div class="am-urnote" style="color:var(--am-ink)">' + esc(fh.family + ' ' + fh.weight + ' / ' + fb.family + ' ' + fb.weight) + '. ' + W.nothingToDecide + '</div>';
    else if (true) ft += '<span class="am-flag warn" style="background:#FBF3DF !important">None on the customer</span></div><div class="am-urnote">The concepts use the platform pair; Fine-tune sets a font for each piece. Set fonts on the client record to use them everywhere.</div>';   // v3.0.1: the rail shows the record only
    else ft += '<span class="am-flag warn" style="background:#FBF3DF !important">None on the customer</span></div><div class="am-pairs">' + FONT_PAIRS.map(function (p) {
      return '<button type="button" class="am-pair' + (S.fontPair === p.id ? ' on' : '') + '" data-pair="' + p.id + '"><span style="font-family:\'' + p.head + '\';font-weight:' + p.headWeight + '">Aa Headline</span><small style="font-family:\'' + p.body + '\'">Body text 123</small></button>'; }).join('') + '</div>' +
      '<label class="am-tick' + (S.fontKeep ? ' gold' : '') + '"><input type="checkbox" id="am-fontkeep"' + (S.fontKeep ? ' checked' : '') + '> ' + W.keepFonts + '</label>';
    h += ft + '</div>';
    var cl = colours(), co = '<div class="am-urow"><div class="k">' + W.colours;
    if (c.main) co += '<span>\u00b7 from the customer</span></div><div class="am-urnote" style="display:flex;align-items:center;gap:8px;color:var(--am-ink)"><i class="am-dot" style="background:' + cl.main + ' !important"></i><i class="am-dot" style="background:' + (cl.accent || '#fff') + ' !important"></i>Main \u00b7 Accent. ' + W.nothingToDecide + '</div>';
    else co += '<span class="am-flag warn" style="background:#FBF3DF !important">' + W.needsYou + '</span></div>' +
      '<div class="am-cols">' + ['main', 'accent'].map(function (k) { var v = S.col[k]; return '<div class="am-swf"><div class="am-lab">' + (k === 'main' ? 'Main' : 'Accent') + (v ? revert('colCancel', ' data-k="' + k + '"') : '') + '</div><div class="wrap">' + swatch(v) + inp('data-col="' + k + '" placeholder="#000000" maxlength="7"', v, !!v, COL_PAD) + '</div></div>'; }).join('') + '</div>' +
      (S.adColours && S.adColours.length ? '<div class="am-sug">In the ad: ' + S.adColours.map(function (x) { return '<button type="button" style="background:' + esc(x) + ' !important" title="' + esc(x) + '" data-sug="' + esc(x) + '"></button>'; }).join('') + '<span>Click to fill Main, then Accent.</span></div>' : '') +
      '<div class="am-urnote">Leave empty and a neutral colour is used. Filled, they are saved to the customer on Save.</div>';
    h += co + '</div>';
    return h;
  }

  // ══════════════════════════════════════════════════════════════
  //  1 · Start - who, and from what
  // ══════════════════════════════════════════════════════════════
  function vStart() {
    var it = item(), c = cust();
    var mid;
    if (!S.sel) mid = '<div class="am-empty am-nojob"><div class="am-nojobbox"><h3>' + EMPTY_WORDS.head + '</h3><p>' + EMPTY_WORDS.line + '</p><div class="am-nojobbtns">' + btn('goTasks', EMPTY_WORDS.tasks, 'secondary') + btn('newC', EMPTY_WORDS.newAd, 'primary') + '</div></div></div>';   // v4.12.74: S11 step 4
    else if (it && it.coming) mid = colh(it.title) + '<div class="am-card"><div class="am-note">' + esc(it.what) + ' ads ' + W.toolComing + '</div></div>';
    else if (it && it.err) mid = colh(it.title) + '<div class="am-err">' + esc(it.m) + '</div>';
    else mid = startCentre(it);
    var oneSrc = S.srcs && S.srcs.length === 1 && S.srcs[0].kind !== 'none';
    var ready = S.shape === 'text' ? !!c : !!(c && S.shape && S.srcs && S.srcs.length && S.mode && S.mode !== 'finished' && (S.mode !== 'improve' || oneSrc) && !(S.shape === 'splash' && S.mode !== 'canva'));
    var finGo = finMode() && !!(c && S.shape);   // v4.12.80: the finished-ad path needs only who and which shape   // v3.1.0 · v4.3.0 · v4.11.0: splash is Canva only · v4.12.78: finished waits for S11
    var pend = (S.col.main ? 1 : 0) + (S.col.accent ? 1 : 0);
    var srcWord = { print: W.srcPrint, drop: W.srcDrop, paste: 'a screenshot', version: W.srcVersion, piece: 'a saved piece', none: W.srcNone }[S.src] || '';
    var fv = S.src === 'version' && S.fromVersion ? versionsOf(S.custId).filter(function (v) { return v.id === S.fromVersion; })[0] : null;
    var lk0 = S.srcs && S.srcs[0], np0 = partsCount();
    var msg = S.sel && c && S.shape && S.shape !== 'text' && S.mode !== 'improve' ? (!S.mode ? 'How is it made?' : S.mode === 'finished' ? fillW(FIN_WORDS.startMsg, { shape: shapeLabel(S.shape).toLowerCase() }) : S.shape === 'splash' && S.mode !== 'canva' ? 'A splash is made in Canva \u00b7 pick Design it in Canva' : !lk0 ? 'Pick a look to follow, or No look' :
      'Making a ' + S.shape + (S.mode === 'canva' ? ' in Canva' : ' from ideas') + ' \u00b7 ' + (lk0.kind === 'none' ? 'no look' : 'following <b>' + esc(lk0.name || 'this ad') + '</b>') + ' \u00b7 <b>' + np0 + ' part' + (np0 === 1 ? '' : 's') + '</b> going in' + (pend ? ' \u00b7 ' + pend + ' brand colour' + (pend > 1 ? 's' : '') + ' to the customer on Save' : '')) :   // v4.12.78
      S.sel ? (c ? (!S.shape ? W.whichShape + '?' : S.srcs && S.srcs.length && !S.mode ? 'What do you need: design it in Canva, or ideas?' : S.shape === 'splash' && S.mode && S.mode !== 'canva' ? 'A splash is made in Canva \u00b7 pick Design in Canva' : S.mode === 'improve' && S.srcs && S.srcs.length > 1 ? 'Improve works from one ad \u00b7 take the others out of Picked' : S.mode === 'improve' && S.srcs && S.srcs.length && !oneSrc ? 'Improve needs an ad to start from, not Scratch' : S.srcs && S.srcs.length && S.mode === 'improve' ? 'Improving <b>' + esc(S.srcs[0].name || 'this ad') + '</b> as a ' + S.shape : S.srcs && S.srcs.length ? 'Making a ' + S.shape + ' from <b>' + S.srcs.length + ' source' + (S.srcs.length > 1 ? 's' : '') + '</b>' + (pend ? ' \u00b7 ' + pend + ' brand colour' + (pend > 1 ? 's' : '') + ' to the customer on Save' : '') : W.howStart) : W.custFirst) : 'Open a job from the Task list, or click + New ad.';
    shell(mid, barHTML(msg, (S.sel ? ghost('startCancel', W.cancel) : '') + (S.sel && !(it && (it.coming || it.err)) && finMode() ? btn('finNext', FIN_WORDS.startNext, 'primary', !finGo) : S.sel && !(it && (it.coming || it.err)) ? btn('toRead', S.shape === 'text' ? TXA_WORDS.next : scratchOnly() ? (canvaMode() ? 'Next: set up for Canva' : 'Show the concepts') : W.readAd, 'primary', !ready) : '')));
  }
  function jobWord(it) { return S.shape ? 'Making a ' + S.shape : (it && it.what ? String(it.what) : 'Not on the list'); }
  function startCentre(it) {
    var userPicked = S.custId !== S.custPre, c = cust(), h = '';
    if (!c || S.changeCust) {
      h += colh(W.chooseCust) + '<div class="am-custpick"><select class="am-sel' + (userPicked ? ' am-dirty' : '') + '" id="am-cust" style="width:420px !important;height:36px !important;font-size:13.5px !important;padding:0 28px 0 10px !important">' +
        '<option value=""' + (!S.custId ? ' selected' : '') + ' disabled>' + W.chooseCust + '</option>' +
        CUST.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === S.custId ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select>' +
        (it && it.kind === 'note' ? '<div class="am-srcl" style="margin-top:6px">' + W.notInList + ' <a href="#" class="am-up" data-act="clients">' + W.addInClients + '</a></div>' : '') + '</div>';
      if (!c) return h;
    }
    var ask = function (n, title, sub, body, todo) { return '<div class="am-askrow' + (todo ? ' todo' : '') + '"><div class="n">' + n + '</div><div class="am-askb"><div class="t">' + title + (sub ? ' <span>' + sub + '</span>' : '') + '</div>' + body + '</div></div>'; };
    h = ask(1, 'Who', '', '<div class="am-who2"><span class="nm">' + esc(c.name) + '</span>' + (S.changeCust ? '' : '<a href="#" class="am-up" data-act="changeCust">Change customer</a>') + (S.custId !== S.custPre ? ' ' + revert('custCancel') : '') + '</div>' + (S.changeCust ? h : '') + '<div class="am-srcl">The logo and colours on this record are what the ads use.</div>' + (item() && item().q ? '<div class="am-jobnote"><b>Note</b> ' + esc(item().q) + '</div>' : ''));   // v3.0.1: the job's note lives here
    if (S.startNote) h = '<div class="am-startnote">' + esc(S.startNote) + '</div>' + h;
    h += ask(2, W.whichShape, W.oneAtATime, '<div class="am-shapes">' + SHAPE_TILES.filter(function (t) { return !S.shapeLock || t[0] === S.shapeLock; }).map(function (t) {   // v4.12.42: only the job's own shape
       var off = t[3]; return '<button type="button" class="am-shape' + (off ? ' off' : S.shape === t[0] ? ' on' : '') + '"' + (off ? ' disabled' : ' data-shape="' + t[0] + '"') + '><i class="' + t[0] + '"></i><b>' + t[1] + '</b><small>' + t[2] + '</small></button>'; }).join('') + '</div>');
    if (!S.shape) return h + ask(3, PARTS_WORDS.how, '', '<div class="am-srcl">Pick the shape first.</div>', true);
    if (S.shape === 'text') return h + ask(3, 'From what', '', '<div class="am-srcl">' + TXA_WORDS.startNote + '</div>');   // v4.12.29
    // v4.12.78 · S11b: 3 How it's made, 4 A look to follow (one), 5 Parts to put in
    h += ask(3, PARTS_WORDS.how, PARTS_WORDS.howSub, '<div class="am-needs am-how">' + HOW_TILES.map(function (q) {
      var off = (q[0] === 'finished' && !FINISHED_READY) || (S.shape === 'splash' && q[0] === 'ideas');
      return '<button type="button" class="am-need' + (off ? ' off' : S.mode === q[0] ? ' on' : '') + '"' + (off ? ' disabled' : ' data-act="needPick" data-v="' + q[0] + '"') + '><b>' + esc(q[1]) + '</b><small>' + esc(q[2]) + '</small></button>'; }).join('') + '</div>' + (S.mode === 'finished' ? '<div class="am-srcl">' + esc(FIN_WORDS.startLine) + '</div>' : ''), !S.mode);
    if (S.mode === 'finished') return h;   // v4.12.80: no look to follow, no parts: the picture is final
    absorbDrop(); oneLook();
    var vs = versionsOf(c.id), chip = LOOK_CHIPS.some(function (k) { return k[0] === S.srcChip; }) ? S.srcChip : 'saved';   // v4.12.78
    var countOf = { print: printAdsOf(c).length, saved: vs.length, upload: '', none: '' };
    var chips = '<div class="am-chips2">' + LOOK_CHIPS.map(function (k) {
      return '<button type="button" class="am-chip2' + (chip === k[0] ? ' on' : '') + '" data-act="srcChip" data-v="' + k[0] + '" title="' + esc(k[2]) + '">' + esc(k[1]) + (countOf[k[0]] !== '' ? '<i>' + countOf[k[0]] + '</i>' : '') + '<span class="am-chipi" aria-label="' + esc(k[2]) + '">i</span></button>';
    }).join('') + '</div><div class="am-chipdesc">' + esc((LOOK_CHIPS.filter(function (k) { return k[0] === chip; })[0] || [])[2] || '') + '</div>';
    var picked = function (kind, id) { return S.srcs.some(function (r) { return r.kind === kind && r.id === id; }); };
    var tile = function (kind, id, img, name, meta) { var on = picked(kind, id); return '<button type="button" class="am-st' + (on ? ' on' : '') + '" data-act="srcToggle" data-k="' + kind + '" data-v="' + esc(id) + '" title="' + esc(name) + '"><span class="ck">' + (on ? '\u2713' : '') + '</span><span class="bx">' + (img ? '<img src="' + esc(img) + '" alt="">' : '<i></i>') + '</span><b>' + esc(name) + '</b><small>' + esc(meta) + '</small></button>'; };
    var strip = '';
    if (chip === 'saved') strip = vs.length ? '<div class="am-strip">' + vs.map(function (v) { return tile('version', v.id, v.banner || v.sidebar || v.splash, v.name, (isCanvaRecipe(v.recipe) ? 'Made in Canva' : v.recipe ? 'Made in Ad Maker' : 'Picture only') + (v.banner ? ' \u00b7 banner' : v.sidebar ? ' \u00b7 sidebar' : ' \u00b7 splash')); }).join('') + '</div>' : '<div class="am-srcl">No saved ads for this customer yet.</div>';
    else if (chip === 'print') strip = printStrip(c, tile);   // v4.12.43
    else if (chip === 'upload') strip = (S.drop ? '<div class="am-srcl">Opening ' + esc(S.drop.name) + '\u2026</div>' : '<div class="am-drop am-paste" data-act="fileDrop" id="am-dropzone" tabindex="0"><div class="t"><b>Drop a PDF or picture here</b>, or click here and press ' + esc(pasteKey()) + ' to paste a screenshot. <a href="#" class="am-up" data-act="pickFile">Choose a file</a></div><input type="file" id="am-file" accept="image/*,application/pdf" style="display:none"></div>');
    else if (chip === 'none') strip = '<div class="am-srcl">' + esc(PARTS_WORDS.noLook) + '</div>';
    var lk = S.srcs[0];
    var tray = '<div class="am-tray"><span class="lbl">' + esc(PARTS_WORDS.following) + '</span>' + (lk ? '<span class="am-tpill' + (S.srcFlash === lk.key ? ' flash' : '') + '"><span class="mini">' + (lk.thumb ? '<img src="' + esc(lk.thumb) + '" alt="">' : '') + '</span><span class="nm" title="' + esc(lk.kind === 'none' ? 'No look' : lk.name) + '">' + esc(lk.kind === 'none' ? 'No look' : lk.name) + '</span><button type="button" data-act="srcDrop" data-v="0" aria-label="Remove">\u00d7</button></span>' : '<span class="am-srcl">' + esc(PARTS_WORDS.noLookYet) + '</span>') + '</div>';
    h += ask(4, PARTS_WORDS.look, PARTS_WORDS.lookSub, chips + strip + tray, !S.srcs.length);
    h += ask(5, PARTS_WORDS.title, PARTS_WORDS.sub, partsHTML(c));
    return h;
  }
  // v4.12.78 · one look: the newest pick wins; a saved piece is a part, never a look
  function pieceName0(n, c) { var t = String(n || '').replace(/^IMG_+/i, ''), cn = String((c || {}).name || ''); [cn + ' - ', cn.replace(/\s+/g, '-') + '-', cn + '-'].forEach(function (pre) { if (pre.length > 2 && t.toLowerCase().indexOf(pre.toLowerCase()) === 0) t = t.slice(pre.length); }); return t.replace(/\.(png|jpe?g|webp|gif)$/i, '') || 'Picture'; }   // v4.12.83
  function oneLook() { S.srcs = (S.srcs || []).filter(function (r) { return r.kind !== 'piece'; }); if (S.srcs.length > 1) S.srcs = S.srcs.slice(-1); }
  function partsOf() { if (!S.parts || S.parts.cust !== S.custId) S.parts = { cust: S.custId, logo: true, logoLight: false, pics: {}, people: {}, words: { phone: true, website: true, email: true }, adding: false }; if (!S.parts.people) S.parts.people = {}; return S.parts; }
  function partsCount() { var c = cust() || {}, P = partsOf(), k = 0; if (c.logo && P.logo) k++; if (c.logoLight && P.logoLight) k++;
    piecesOf(c.id).forEach(function (q) { if (P.pics[q.id]) k++; }); peopleOf(c.id).forEach(function (q) { if (P.people[q.id]) k++; }); ['phone', 'website', 'email'].forEach(function (w) { if (c[w] && P.words[w] !== false) k++; }); return k; }
  function partsHTML(c) {
    var P = partsOf(), ps = piecesOf(c.id);
    var tile = function (grp, key, img, name, from, on, checker) { return '<button type="button" class="am-st am-part' + (on ? ' on' : '') + (img === null ? ' am-pword' : '') + '" data-act="partTick" data-k="' + grp + '" data-v="' + esc(key) + '" title="' + esc(name) + '"><span class="ck">' + (on ? '\u2713' : '') + '</span>' + (img === null ? '' : '<span class="bx' + (checker ? ' checker' : '') + '">' + (img ? '<img src="' + esc(img) + '" alt="">' : '<i></i>') + '</span>') + '<b>' + esc(name) + '</b><small>' + esc(from) + '</small></button>'; };
    var grp = function (k, body) { return '<div class="am-pgrp"><div class="k">' + esc(k) + '</div><div class="am-strip">' + body + '</div></div>'; };
    var logos = (c.logo ? tile('logo', 'logo', c.logo, PARTS_WORDS.logo, PARTS_WORDS.custFile, P.logo, true) : '') + (c.logoLight ? tile('logo', 'logoLight', c.logoLight, PARTS_WORDS.lightLogo, PARTS_WORDS.custFile, P.logoLight, true) : '');
    var pname = function (n) { return pieceName0(n, c); };   // v4.12.83: shared with Set up
    var ppl = peopleOf(c.id);   // v4.12.90
    var pics = ps.map(function (q) { return tile('pic', q.id, q.url, pname(q.name), / - cut \d+/i.test(q.name) ? PARTS_WORDS.cut : PARTS_WORDS.added, !!P.pics[q.id]); }).join('');   // v4.12.79
    var add = '<button type="button" class="am-st am-padd" data-act="partAdd"' + (P.adding ? ' disabled' : '') + '><b>' + esc(P.adding ? PARTS_WORDS.adding : PARTS_WORDS.addPic) + '</b><small>' + esc(PARTS_WORDS.addPicSub) + '</small></button>';
    var words = ['phone', 'website', 'email'].filter(function (w) { return c[w]; }).map(function (w) { return tile('word', w, null, c[w], PARTS_WORDS.record + ' \u00b7 ' + PARTS_WORDS[w], P.words[w] !== false); }).join('');
    return grp(PARTS_WORDS.logo, logos || '<div class="am-srcl">' + esc(PARTS_WORDS.noLogo) + '</div>') +
      grp(PARTS_WORDS.people, typeof S.loading.people === 'string' ? '<div class="am-err">' + esc(fillW(PARTS_WORDS.peopleFail, { why: S.loading.people })) + '</div>' : S.loading.people === true && !ppl.length ? '<div class="am-srcl">' + esc(PARTS_WORDS.peopleLoading) + '</div>' : ppl.length ? ppl.map(function (q) { return tile('person', q.id, q.url, q.name, q.job || PARTS_WORDS.noJob, !!P.people[q.id]); }).join('') : '<div class="am-srcl">' + esc(fillW(PARTS_WORDS.noPeople, { cust: c.name })) + '</div>') +   // v4.12.90
      grp(PARTS_WORDS.pictures, (S.loading.media === true && !ps.length ? '<div class="am-srcl">' + esc(PARTS_WORDS.loading) + '</div>' : typeof S.loading.media === 'string' ? '<div class="am-err">' + esc(fillW(PARTS_WORDS.readFail, { why: S.loading.media })) + '</div>' : pics) + add) +   // v4.12.79: a failed read is said
      grp(PARTS_WORDS.words, words || '<div class="am-srcl">' + esc(PARTS_WORDS.noWords) + '</div>');
  }
  // v4.12.78 · + Add a picture: a file becomes one of the customer's pieces (Uploadcare, then MEDIA through Scenario B)
  function partAddPick() {
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none';
    f.addEventListener('change', function () { var fl = f.files && f.files[0]; f.remove(); if (!fl) return; var P = partsOf(), c = cust(); P.adding = true; render();
      var nm = (c.name + ' - ' + (fl.name || 'picture')).replace(/[^A-Za-z0-9._ -]+/g, '-');
      upload(fl, nm).then(function (u) { return mediaRow(u, nm, 'other'); }).then(function (id) { P.pics[id] = true; return loadMedia(); })
        .then(function () { P.adding = false; if (typeof S.loading.media === 'string') toast(fillW(PARTS_WORDS.addedHidden, { why: S.loading.media }), 'err'); else toast('The picture is one of ' + c.name + '\u2019s pieces now.', 'ok'); render(); })
        .catch(function (e) { P.adding = false; toast('The picture was not saved: ' + ((e && e.message) || e), 'err'); render(); }); });
    document.body.appendChild(f); f.click();
  }

  // ══════════════════════════════════════════════════════════════
  //  Sources: a dropped file, a PDF page, a version, nothing
  // ══════════════════════════════════════════════════════════════
  function pasteKey() { return /Mac|iPhone|iPad/i.test(navigator.platform || '') ? '\u2318V' : 'Ctrl+V'; }
  function takePaste(e) {
    if (S.screen !== 'start' || !(S.src === 'paste' || (S.src === 'drop' && S.srcChip === 'upload')) || S.drop) return;
    S.srcPasting = true;   // v3.1.0
    var tg = e.target; if (tg && tg.closest && tg.closest('input, textarea, [contenteditable]') && !tg.closest('#am-dropzone')) return;
    var items = (e.clipboardData && e.clipboardData.items) || [], f = null;
    for (var i = 0; i < items.length; i++) if (/^image\//.test(items[i].type)) { f = items[i].getAsFile(); if (f) break; }
    if (!f) { toast('Nothing pasted that is a picture. Copy the ad as an image and try again.', 'err'); return; }
    e.preventDefault();
    var stamp = new Date(), hh = stamp.getHours(); var nm = 'Screenshot pasted ' + ((hh % 12) || 12) + ':' + String(stamp.getMinutes()).padStart(2, '0') + (hh < 12 ? ' am' : ' pm');   // v4.0.0
    takeFile(f, nm);
  }
  function takeFile(file, nameOverride) {
    if (!file) return;
    if (S.src === 'paste' && (/pdf$/i.test(file.type) || /\.pdf$/i.test(file.name || ''))) { toast('Paste a screenshot takes a picture, not a PDF. Use \u201cA file you have\u201d for a PDF.', 'err'); return; }
    S.drop = { name: nameOverride || file.name || 'Pasted picture', file: file, pages: 0, key: null, img: null };
    S.box = null;
    if (/pdf$/i.test(file.type) || /\.pdf$/i.test(file.name)) {
      if (!window.IxPdfPager || !IxPdfPager.load) { S.drop = null; toast('ix-pdf-pager v1.1.0 is not on the page, so a PDF cannot be opened.', 'err'); render(); return; }
      IxPdfPager.load(file).then(function (key) { S.drop.key = key; return IxPdfPager.pages(key); })
        .then(function (n) { S.drop.pages = n || 1; S.page = 1; render(); })
        .catch(function (e) { S.drop = null; toast('The PDF could not be opened: ' + ((e && e.message) || e), 'err'); render(); });
    } else {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { S.drop.img = img; render(); };
      img.onerror = function () { S.drop = null; toast('That file is not a picture or a PDF.', 'err'); render(); };
      img.src = url;
    }
    render();
  }
  // The page picture (for boxing) as an <img>: a rendered PDF page or the dropped picture.
  function pageImage() {
    if (!S.drop) return Promise.resolve(null);
    if (S.drop.img) return Promise.resolve(S.drop.img);
    if (S.drop.pageImg && S.drop.pageImgN === S.page) return Promise.resolve(S.drop.pageImg);
    return IxPdfPager.render(S.drop.key, S.page, 1800).then(function (dataUrl) {
      return new Promise(function (ok, bad) { var i = new Image(); i.onload = function () { S.drop.pageImg = i; S.drop.pageImgN = S.page; ok(i); }; i.onerror = function () { bad(new Error('The page did not render.')); }; i.src = dataUrl; });
    });
  }
  // Crop the source picture to the box (fractions of the picture) → canvas at full resolution.
  function cropToCanvas(img, box) {
    var W0 = img.naturalWidth || img.width, H0 = img.naturalHeight || img.height, b = box || { x: 0, y: 0, w: 1, h: 1 };
    var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(W0 * b.w)); cv.height = Math.max(1, Math.round(H0 * b.h));
    cv.getContext('2d').drawImage(img, Math.round(W0 * b.x), Math.round(H0 * b.y), cv.width, cv.height, 0, 0, cv.width, cv.height);
    return cv;
  }
  // v2.5.0: the ellipse inscribed in the box, transparent outside (the clip edge is anti-aliased by the canvas)
  function cropToEllipse(img, box) {
    var cv = cropToCanvas(img, box), o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height;
    var g = o.getContext('2d'); g.save(); g.beginPath(); g.ellipse(o.width / 2, o.height / 2, o.width / 2, o.height / 2, 0, 0, Math.PI * 2); g.clip(); g.drawImage(cv, 0, 0); g.restore();
    return o;
  }
  // v4.13.3 — "The ad as it is": one AI look at desktop and phone size for anything hard to read (HC-P-AM4133-1)
  function atWidth(cv, w) { var o = document.createElement('canvas'); o.width = Math.round(w); o.height = Math.max(1, Math.round(cv.height * w / cv.width)); var g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, o.width, o.height); return o; }
  function readCheck(y) {
    S.rcCache = S.rcCache || {};
    var key = (S.draftSig || '') + '|' + (S.shape || 'banner');
    if (S.rcCache[key]) { y.rc = S.rcCache[key]; return; }
    var cv = y.paint && y.paint.canvas, cfg = CFG(); if (!cv) return;
    var rc = S.rcCache[key] = y.rc = { busy: true, err: '', desk: [], phone: [] };
    if (!cfg.anthropicProxy) { rc.busy = false; rc.err = 'TA_CONFIG.anthropicProxy is missing on this page'; render(); return; }
    var deskW = (S.shape || 'banner') === 'banner' ? 700 : 480, img = function (c) { return { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.9).split(',')[1] } }; };
    var content;
    try { content = [img(atWidth(cv, deskW)), img(atWidth(cv, PHONE_W)), { type: 'text', text: 'These are the same ' + (S.shape || 'banner') + ' ad for an email newsletter, exactly as a reader sees it: image 1 on a desktop (' + deskW + ' px wide), image 2 on a phone (' + PHONE_W + ' px wide). Judge only whether it can be read at each size: type too small to read, weak contrast between words and background, blurry or pixelated words or logo, words cut off at an edge, too much text to take in. Name the words concerned. Do not suggest redesigns. Answer ONLY with JSON: {"desktop":["one plain sentence per concern"],"phone":["..."]}. Use empty lists when it reads fine at that size.' }]; }
    catch (e) { rc.busy = false; rc.err = 'the picture could not be sent'; render(); return; }
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, ixQuiet: true, body: JSON.stringify({ model: CHECK_MODEL, max_tokens: 800, system: 'You check newsletter ads for readability. You answer ONLY with JSON, no prose, no code fences.', messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('the Anthropic proxy answered HTTP ' + r.status);
        var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
        try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('the answer could not be read'); }
        var list = function (v) { return (Array.isArray(v) ? v : []).map(String).filter(function (t) { return t.trim(); }).slice(0, 6); };
        rc.desk = list(obj.desktop); rc.phone = list(obj.phone); rc.busy = false; render();
      }).catch(function (e) { rc.busy = false; rc.err = (e && e.message) || 'the check failed'; render(); });
  }
  function readCheckHTML(y) {
    var rc = y.rc || (S.rcCache && S.rcCache[(S.draftSig || '') + '|' + (S.shape || 'banner')]);
    if (!rc || rc.busy) return '<div class="am-dirw"><span class="am-light">Checking it at desktop and phone size\u2026</span></div>';
    if (rc.err) return '<div class="am-dirw"><span class="am-light">The readability check could not run (' + esc(rc.err) + ').</span></div>';
    if (!rc.desk.length && !rc.phone.length) return '<div class="am-dirw"><b>\u2713 Reads fine on desktop and phone.</b></div>';
    var part = function (lab, l) { return l.length ? '<div><b>' + lab + ':</b> ' + l.map(esc).join(' ') + '</div>' : '<div><b>' + lab + ':</b> reads fine.</div>'; };
    return '<div class="am-dirw"><span class="am-flag warn" style="background:#FBF3DF !important">Readability</span>' + part('Desktop', rc.desk) + part('Phone', rc.phone) + '</div>';
  }
  function scaled(cv, maxSide) {
    var k = Math.min(1, maxSide / Math.max(cv.width, cv.height)); if (k === 1) return cv;
    var o = document.createElement('canvas'); o.width = Math.round(cv.width * k); o.height = Math.round(cv.height * k);
    o.getContext('2d').drawImage(cv, 0, 0, o.width, o.height); return o;
  }
  function subCanvas(cv, bbox, pad) {
    pad = pad || 0;
    var x = clamp(bbox[0] - pad, 0, 1), y = clamp(bbox[1] - pad, 0, 1), w = clamp(bbox[2] + pad * 2, 0, 1 - x), h = clamp(bbox[3] + pad * 2, 0, 1 - y);
    var o = document.createElement('canvas'); o.width = Math.max(1, Math.round(cv.width * w)); o.height = Math.max(1, Math.round(cv.height * h));
    o.getContext('2d').drawImage(cv, Math.round(cv.width * x), Math.round(cv.height * y), o.width, o.height, 0, 0, o.width, o.height); return o;
  }

  // ── The read: ix-adreformat v1.3.0 ─────────────────────────────
  function readAd() {
    var c = cust(), worker = CFG().adReformatWorker;
    if (!worker) { S.err = 'TA_CONFIG.adReformatWorker is missing.'; render(); return; }
    S.reading = true; S.err = ''; render();
    pageImage().then(function (img) {
      var box = S.box || { x: 0, y: 0, w: 1, h: 1 };
      S.srcCanvas = cropToCanvas(img, box);
      var small = scaled(S.srcCanvas, SOURCE_MAX), data = small.toDataURL('image/jpeg', READ_JPEG).split(',')[1];
      var textP = (S.drop && S.drop.key) ? IxPdfPager.text(S.drop.key, S.page, S.box || undefined).catch(function () { return null; }) : Promise.resolve(null);
      return textP.then(function (pdfText) {
        var rk = readKey(data + '|' + (pdfText ? 'p' : '')), fresh = S.readFresh; S.readFresh = false; S.readKeyNow = rk;   // v4.0.9
        var hit = fresh ? null : readCached(rk); if (hit) return { ok: true, status: 200, j: hit, cached: true };
        return fetchJson(worker, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: { media_type: 'image/jpeg', data: data }, pdfText: pdfText || undefined, customer: { name: c.name } }) });
      });
    }).then(function (r) {
      if (!r.ok || !r.j || r.j.ok !== true) throw new Error((r.j && r.j.error) || ('ix-adreformat answered HTTP ' + r.status));
      if (!r.cached && S.readKeyNow) readStore(S.readKeyNow, r.j);   // v4.0.9
      S.read = r.j; S.readWasCached = !!r.cached; S.reading = false; S.magicLead = null; S.magicCuts = {};
      setSrcType(); takePlan(r.j); takeParts(r.j);
      render();
    }).catch(function (e) { S.reading = false; S.err = (e && e.message) || 'The read failed.'; render(); });
  }
  function takePlan(j) {
    S.words = {}; S.base = {}; S.from = {};
    (j.plan || []).forEach(function (l) { S.words[l.slot] = l.words || ''; S.base[l.slot] = l.words || ''; S.from[l.slot] = l.label || ''; });
    SLOTS.forEach(function (s) { if (S.words[s[0]] == null) { S.words[s[0]] = ''; S.base[s[0]] = ''; S.from[s[0]] = 'Empty'; } });
    if (!S.words.button) { S.words.button = ''; }
    businessDefault();   // v2.7.0: the read leaves it empty unless the ad carried a business line
  }
  // Pictures out of the parts: the biggest photo/mascot/graphic, and the logo cut.
  function takeParts(j) {
    var parts = (j.parts && j.parts.images) || [], c = cust();
    var pics = parts.filter(function (p) { return /^(photo|mascot|graphic)$/.test(p.kind); }).sort(function (a, b) { return (b.bbox[2] * b.bbox[3]) - (a.bbox[2] * a.bbox[3]); });
    S.photo = null; S.usePhoto = true; S.photoMark = false; S.markBox = null; S.marks = [];
    // v2.4.0: every found piece is kept as a choice; the biggest is the default
    S.pics = pics.map(function (p, i) { var cv = subCanvas(S.srcCanvas, p.bbox, 0); return { i: i, img: cv, kind: p.kind === 'photo' ? 'photo' : 'graphic', label: p.label, url: '', nativeWidth: cv.width, subject: p.subject || null, bbox: p.bbox, whole: (p.bbox[2] * p.bbox[3]) >= WHOLE_AD_SHARE }; });
    // v2.7.1: the whole-ad picture is kept apart (offered as itself only for a source of the same type);
    // the photo for the layouts is the biggest piece inside the ad, a photo before a graphic
    var w0 = S.pics.filter(function (p) { return p.whole; })[0]; S.whole = w0 ? Object.assign({}, w0) : null;
    if (!S.whole && S.srcCanvas) S.whole = { i: -1, img: S.srcCanvas, kind: 'photo', label: 'the whole ad', url: '', nativeWidth: S.srcCanvas.width, subject: null, bbox: [0, 0, 1, 1], whole: true };   // v2.8.1: the source is the ad
    var inner = S.pics.filter(function (p) { return !p.whole; }), best = inner.filter(function (p) { return p.kind === 'photo'; })[0] || inner[0] || null;
    if (best) S.photo = Object.assign({}, best);
    else if (S.whole) { S.photo = Object.assign({}, S.whole); S.usePhoto = false; }
    S.photoFound = S.photo ? Object.assign({}, S.photo) : null;
    var logos = parts.filter(function (p) { return p.kind === 'logo' || p.kind === 'badge'; }).sort(function (a, b) { return (b.bbox[2] * b.bbox[3]) - (a.bbox[2] * a.bbox[3]); });
    S.printLogo = null; S.logoUse = c.logo ? 'file' : 'print'; S.logoScope = 'version'; S.logoKeep = false; S.logoSwap = false; S.logoSwapKeep = false;
    if (logos.length) {
      var l = logos[0], lc = subCanvas(S.srcCanvas, l.bbox, 0);
      S.printLogo = { img: lc, raw: lc, transparent: false, isolating: false };
      isolateLogo();   // onto transparency (ruled 5 Nov: all logos transparent)
    }
    S.adColours = (j.parts && j.parts.brand_colors) || [];
    if (!c.main && !S.col.main && S.adColours.length) { /* suggestion only: Jeff fills the boxes on Start */ }
    S.fontPair = (fontOf(c.fontHead) && fontOf(c.fontBody)) ? '' : (S.fontPair || FONT_PAIRS[0].id);
  }
  function isolateLogo() {
    var worker = CFG().objectIsolatorWorker, L = S.printLogo, cu0 = cust() || {}; if (!worker || !L || cu0.logo || cu0.logoLight) return;   // v4.0.8: the customer's logo file is used; no cut-out needed
    L.isolating = true;
    fetchJson(worker, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ return_base64: true, image: L.raw.toDataURL('image/png'), box_prompts: [[0, 0, L.raw.width, L.raw.height]] }) })
      .then(function (r) {
        if (!r.ok || !r.j || r.j.ok !== true || !r.j.data) throw new Error((r.j && r.j.error) || 'Isolation failed');
        return new Promise(function (ok, bad) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { bad(new Error('Could not decode the cut-out.')); }; i.src = 'data:' + (r.j.media_type || 'image/png') + ';base64,' + r.j.data; });
      })
      .then(function (img) { var cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight; cv.getContext('2d').drawImage(img, 0, 0); L.img = cv; L.transparent = true; L.isolating = false; if (S.screen === 'read') render(); })
      .catch(function (e) { L.isolating = false; L.isoErr = (e && e.message) || 'Isolation failed'; if (S.screen === 'read') render(); });
  }
  // Start from a version: rebuild from the recipe, or read its banner picture.
  function loadVersion(v) {
    S.fromVersion = v.id;
    if (!v.recipe) return;
    if (isCanvaRecipe(v.recipe)) { S.verRecipe = null; try { S.verCanva = JSON.parse(v.recipe); } catch (e) { S.verCanva = null; } return; }   // v4.11.0: a Canva version has no layout recipe; its picture is read
    S.verCanva = null;
    try { S.verRecipe = IxAdLayouts.recipe.parse(v.recipe); } catch (e) { S.verRecipe = null; S.verRecipeErr = e.message; }
  }

  // ══════════════════════════════════════════════════════════════
  //  2 · Read: box the ad on a page, then the check step
  // ══════════════════════════════════════════════════════════════
  function needsBox() { return S.drop && !S.boxed && ((S.src === 'drop' && !S.drop.img) || S.src === 'paste'); }
  // v2.4.0: the picture a photo can be marked on — the read source, or a version's saved picture
  function photoSource() { return S.srcCanvas || (S.src === 'version' && S.verImg) || null; }
  // v3.1.0 · one tab per source on Read
  // v4.0.0: a source's shape, as a fact
  function shapeFact(img) {
    var w = img ? (img.width || img.naturalWidth || 0) : 0, h = img ? (img.height || img.naturalHeight || 0) : 0; if (!w || !h) return '';
    var r = w / h, near = function (a, b) { return Math.abs(Math.log(r / (a / b))) < 0.12; };
    var ratio = r >= 1 ? (r >= 1.9 ? Math.round(r * 10) / 10 + ' : 1' : near(4, 3) ? '4 : 3' : near(3, 2) ? '3 : 2' : near(6, 5) ? '6 : 5' : near(1, 1) ? '1 : 1' : Math.round(r * 10) / 10 + ' : 1') : (near(4, 5) ? '4 : 5' : near(3, 4) ? '3 : 4' : near(2, 3) ? '2 : 3' : '1 : ' + Math.round(10 / r) / 10);
    var kind = r >= 2.2 ? 'the shape of a banner' : (r >= 1.05 && r < 1.6) ? 'the shape of a sidebar' : r < 0.95 ? 'the shape of a print ad' : 'about square';
    return (r >= 1.05 ? 'Wide' : r <= 0.95 ? 'Tall' : 'Square') + ', about ' + ratio + ' \u00b7 ' + kind;
  }
  function srcTabs() {
    if (!S.srcs || !S.srcs.length) return '';
    var d = designRec();
    return '<div class="am-srctabs">' + S.srcs.map(function (r, i) {
      return '<div class="am-srctab' + (i === S.srcAt ? ' on' : '') + '"><button type="button" class="am-srctabb" data-act="srcTab" data-v="' + i + '"><span class="mini">' + (r.thumb ? '<img src="' + esc(r.thumb) + '" alt="">' : '') + '</span><span class="nm" title="' + esc(r.name) + '">' + esc(r.name) + '</span>' + (r.snap ? '<span class="rd">\u2713</span>' : '') + '</button>' +
        (r.snap ? '<span class="am-srctype">' + esc(shapeFact(r.snap.srcCanvas || r.snap.verImg)) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function vRead() {
    var c = cust();
    var ar = S.srcs && S.srcs[S.srcAt]; if (ar && ar.snap && S._shownSrc !== ar.key && !S.reading) { restoreSnap(ar); S._shownSrc = ar.key; }   // v3.1.0: Read shows the source in front as read
    if (S.photoMark && photoSource()) {
      var ms = photoSource(), mb = S.markBox, cut = S.marks.length;
      var left = colh('The ad', S.drop ? S.drop.name : (S.src === 'version' ? 'saved picture' : '')) + '<div class="am-pagebox am-markbox" id="am-mark"></div>';
      var mid = colh(W.markPhoto) + '<div class="am-card"><div class="am-note" style="color:var(--am-ink);font-size:13px">' + W.markPhotoSub + ' Leave the wording out; it is set as text by the layouts.</div>' +
        '<div class="am-seg" style="margin-top:10px"><button type="button" class="' + (S.markShape === 'rect' ? 'on' : '') + '" data-mshape="rect">' + W.shapeRect + '</button><button type="button" class="' + (S.markShape === 'circle' ? 'on' : '') + '" data-mshape="circle">' + W.shapeCircle + '</button></div>' +
        (mb ? '<div style="margin-top:10px">' + flag('ok', (S.markShape === 'circle' ? 'Circle' : 'Box') + ' drawn \u00b7 ' + Math.round(ms.width * mb.w) + ' \u00d7 ' + Math.round(ms.height * mb.h) + ' px') + ' ' + revert('markBoxCancel') + '</div>' : '') +
        (cut ? '<div class="am-urnote" style="margin-top:10px">' + cut + ' piece' + (cut > 1 ? 's' : '') + ' ' + W.piecesCut + '. The last one added is the photo in use.</div>' : '') + '</div>';
      later(function () {
        var el = document.getElementById('am-mark'); if (!el) return;
        var done = S.marks.map(function (m, i) { return '<div class="bx did' + (m.shape === 'circle' ? ' round' : '') + '" style="left:' + m.x * 100 + '%;top:' + m.y * 100 + '%;width:' + m.w * 100 + '%;height:' + m.h * 100 + '%"><i>' + (i + 1) + '</i></div>'; }).join('');
        el.innerHTML = '<img src="' + scaled(ms, 1600).toDataURL('image/png') + '" alt="The ad" draggable="false">' + done + (mb ? '<div class="bx on' + (S.markShape === 'circle' ? ' round' : '') + '" style="left:' + mb.x * 100 + '%;top:' + mb.y * 100 + '%;width:' + mb.w * 100 + '%;height:' + mb.h * 100 + '%"></div>' : '');
        wireBoxDrawing(el, function (b) { S.markBox = b; }, { round: S.markShape === 'circle', aspect: ms.width / ms.height });
      });
      shell('<div class="am-boxcols">' + col('', 'flex:1;min-width:0', left) + col('', 'width:340px;flex:none', mid) + '</div>',
        barHTML(mb ? 'Ready to add.' : (cut ? 'Drag another, or Done.' : 'Drag a box round a piece of the ad.'), ghost('photoMarkCancel', W.markDone) + btn('photoMarkUse', W.useAsPhoto, 'primary', !mb)), { right: null });
      return;
    }
    if (needsBox()) {
      var left = colh(S.src === 'paste' ? 'Screenshot' : 'Page', S.drop.name + (S.drop.pages > 1 ? ' \u00b7 page ' + S.page + ' of ' + S.drop.pages : '')) +
        '<div class="am-pagebox" id="am-page"><div class="am-note" style="padding:20px">Rendering the page\u2026</div></div>' +
        (S.drop.pages > 1 ? '<div class="am-pager">' + ghost('pagePrev', '\u2039 Page') + '<span>' + S.page + ' / ' + S.drop.pages + '</span>' + ghost('pageNext', 'Page \u203a') + '</div>' : '');
      var mid = colh('Pick the ad') + '<div class="am-card"><div class="am-note" style="color:var(--am-ink);font-size:13px">' + W.pickAd + ' for ' + esc(c.name) + (S.src === 'paste' ? '. Drag on the screenshot.' : '. Drag on the page.') + '</div>' +
        (S.box ? '<div style="margin-top:10px">' + flag('ok', 'Box drawn \u00b7 ' + Math.round(S.box.w * 100) + '% \u00d7 ' + Math.round(S.box.h * 100) + '% of the page') + ' ' + revert('boxCancel') + '</div>' : '') +
        '<div class="am-srcl" style="margin-top:10px">' + (S.src === 'paste' ? 'The screenshot is just the ad? <a href="#" class="am-up" data-act="wholePage">' + W.wholePicture + '</a>' : 'One ad fills the page? <a href="#" class="am-up" data-act="wholePage">' + W.wholePage + '</a>') + '</div></div>';
      shell(srcTabs() + '<div class="am-boxcols">' + col('', 'width:460px;flex:none', left) + col('', 'flex:1', mid) + '</div>',
        barHTML(S.box ? 'Ready to read the boxed ad.' : 'Draw a box round the ad.', ghost('back', W.back) + btn('readBox', W.readAd, 'primary', !S.box)), { right: null });
      pageImage().then(function (img) {
        var el = document.getElementById('am-page'); if (!el || !img) return;
        el.innerHTML = '<img src="' + img.src + '" alt="Page" draggable="false">' + (S.box ? '<div class="bx on" style="left:' + S.box.x * 100 + '%;top:' + S.box.y * 100 + '%;width:' + S.box.w * 100 + '%;height:' + S.box.h * 100 + '%"></div>' : '');
        wireBoxDrawing(el);
      }).catch(function (e) { var el = document.getElementById('am-page'); if (el) el.innerHTML = '<div class="am-err">' + esc(e.message) + '</div>'; });
      return;
    }
    // v2.0.0: Read = the wording in the centre; where the words came from sits above it.
    var rd0 = S.read && S.read.read;
    var srcStrip = function () {
      return '<div class="am-from"><div class="am-fromth" id="am-srcimg">' + (S.reading ? '<div class="am-scan"></div>' : '') + '</div><div class="am-fromtx">' + (rd0 ? '<b>' + (rd0.method === 'pdf' ? 'PDF text, exact.' : rd0.method === 'recipe' ? 'From the saved recipe.' : rd0.method === 'piece' ? 'From a saved piece.' : 'Read by vision.') + '</b> ' + esc(rd0.note || '') + (rd0.method === 'vision' || !rd0.method ? ' <span class="am-light">' + (S.readWasCached ? 'Same read as before for this picture.' : '') + '</span> <a href="#" class="am-up" data-act="readAgain" title="Ask the reader afresh: Magic resize starts again from the new read">Read again</a>' : '') : (S.reading ? '<b>' + W.reading + '</b> ' + W.readingSub : S.src === 'none' ? '<b>Nothing to read.</b> Type the wording below; website and phone come from the customer.' : '')) +
        (S.read && S.read.warnings || []).map(function (w) { return '<span class="am-warnline">' + esc(w) + '</span>'; }).join('') + '</div></div>';
    };
    if (S.reading) {
      shell(srcTabs() + colh(W.wording, W.wordingSub) + srcStrip() + '<div class="am-prog"><b>' + W.reading + '</b><div class="am-note">' + W.readingSub + '</div><div class="bar"><i></i></div></div>',
        barHTML('Reading\u2026', btn('x', W.confirm, 'primary', true)));
      showSource(); return;
    }
    if (S.err) {
      shell(colh(W.wording) + srcStrip() + '<div class="am-err">' + esc(S.err) + '</div><div style="margin-top:10px">' + btn('readAgain', 'Read again', 'secondary') + '</div>', barHTML('', ghost('back', W.back)));
      showSource(); return;
    }
    // v3.0.0: Read = the ad as it is, large; beside it what we found. Nothing to set but the photo and Read as.
    snapActive(); if (ar) S._shownSrc = ar.key;   // v3.1.0: a finished read is kept for this source
    var mid = srcTabs() + colh('The ad as it is', ar ? ar.name : (S.drop ? S.drop.name : '')) +
      '<div class="am-readbig" id="am-srcbig">' + (S.src === 'none' ? '<div class="am-note" style="padding:30px">No ad to read: the wording is typed on Fine-tune.</div>' : '') + '</div>' + srcStrip();
    var found = poolCol();   // v4.0.0: the pool
    var unsavedN = S.pics.filter(function (p) { return p.marked && !p.mediaId && p.state === 'bad'; }).length;   // v2.6.0 · v4.12.78: only a cut that failed to save
    var pieceBtn = S.savingPieces ? btn('x', 'Saving pieces\u2026', 'secondary', true) : unsavedN ? btn('savePieces', 'Save ' + unsavedN + ' piece' + (unsavedN > 1 ? 's' : '') + ' again', 'secondary') : '';
    shell(mid, barHTML(S.savingPieces ? 'Saving the pieces to ' + esc(c.name) + '\u2019s media\u2026' : 'What was read off the ad \u00b7 nothing to set here',
      ghost('back', W.back) + pieceBtn + btn('toDrafts', canvaMode() ? 'Next: set up for Canva' : improveMode() ? 'Improve the ad' : layoutLead() ? 'Next: clean up the ad' : S.ed && S.drafts && S.draftSig === inputSig() ? 'See the concepts' : 'Show the concepts', 'primary', S.savingPieces)), { right: found });
    showSource();
    (function () { var el = document.getElementById('am-srcbig'), src = S.srcCanvas || S.verImg; if (!el || !src) return; var wv = Math.min(760, el.clientWidth - 40 || 700); var im = canvasView(src.tagName === 'IMG' ? imgToCanvas(src) : src, wv); im.style.maxWidth = '100%'; im.style.margin = '0 auto'; el.innerHTML = ''; el.appendChild(im); })();   // after shell: the column exists now
  }
  // v4.0.0 · Read's right column: the pool and the contact check
  // v4.0.3 · the pictures ticked for concepts (kept by picture, so it survives the pool being rebuilt)
  function picKey(p) { return p ? p.img : null; }
  function tickedPics() {
    var pics = (S.pics || []).filter(function (p) { return !p.whole; }).concat((S._poolPics || []).filter(function (p) { return (S.pics || []).every(function (q) { return q.img !== p.img; }); }));
    if (!S.ticks) { var d0 = S.photo && S.usePhoto ? pics.filter(function (p) { return p.img === S.photo.img; })[0] : null; S.ticks = d0 ? [picKey(d0)] : (pics[0] ? [picKey(pics[0])] : []); }
    var seen = []; return pics.filter(function (p) { var k = picKey(p); if (S.ticks.indexOf(k) < 0 || seen.indexOf(k) > -1) return false; seen.push(k); return true; });
  }
  function inputSig() { var t = tickedPics().map(function (p) { return (p.label || '') + (p.img && p.img.width) + 'x' + (p.img && p.img.height); }); return JSON.stringify([t, S.words, (S.srcs || []).map(function (r) { return r.key; }), S.shape]); }
  function usePicOf(x) { if (!x || !x.picRef) return; var p = (S.pics || []).filter(function (q) { return picKey(q) === x.picRef || q.img === x.picImg; })[0]; if (p) { S.photo = Object.assign({}, p); S.usePhoto = true; } }
  function poolCol() {
    mergeSources();
    var read = (S.srcs || []).filter(function (r) { return r.snap; });
    var cols = []; read.forEach(function (r) { (r.snap.adColours || []).forEach(function (cc) { var h0 = hex(cc); if (h0 && cols.indexOf(h0) < 0) cols.push(h0); }); });
    if (!cols.length) (S.adColours || []).forEach(function (cc) { var h0 = hex(cc); if (h0 && cols.indexOf(h0) < 0) cols.push(h0); });
    var allP = [], seenP = []; read.forEach(function (r) { (r.snap.pics || []).forEach(function (p) { if (!p.whole && seenP.indexOf(p.img) < 0) { seenP.push(p.img); allP.push(p); } }); });   // v4.0.3: every source's pictures
    (S.pics || []).forEach(function (p) { if (!p.whole && seenP.indexOf(p.img) < 0) { seenP.push(p.img); allP.push(p); } });
    S._poolPics = allP; if (!S.ticks && allP.length) S.ticks = [S.photo && S.usePhoto && seenP.indexOf(S.photo.img) > -1 ? S.photo.img : allP[0].img];
    var pics = allP.map(function (p, i) { return { p: p, i: i }; });
    var h = '<div class="am-sech2" style="margin-top:0">The look</div><dl class="am-pool">' +
      '<dt>Colours</dt><dd>' + (cols.length ? cols.map(function (cc) { return '<span class="am-pchip"><i style="background:' + cc + ' !important"></i>' + esc(colourWord(cc)) + '</span>'; }).join('') : '<span class="am-light">None sampled yet</span>') + '</dd>' +
      '<dt>Pictures</dt><dd><div class="am-tnote">' + (improveMode() ? 'The pictures found on the ad. Improve keeps each where it is; you can move, size or take any out.' : 'Tick the photos the concepts may use.') + '</div><div class="am-ppics big' + (improveMode() ? ' noticks' : '') + '">' + pics.map(function (q) { var on = (S.ticks || []).indexOf(q.p.img) > -1; return improveMode() ? '<span class="am-ppic big"><span class="im" data-pcv="' + q.i + '"></span></span>' : '<button type="button" class="am-ppic big' + (on ? ' on' : '') + '" data-act="picTick" data-v="' + q.i + '" title="' + esc(q.p.label || 'piece') + '"><span class="ck">' + (on ? '\u2713' : '') + '</span><span class="im" data-pcv="' + q.i + '"></span></button>'; }).join('') + '</div><a href="#" class="am-up" data-act="photoMark">Mark the photo</a></dd>' +
      '<dt>Logo</dt><dd>' + (cust() && cust().logo ? 'From the customer record' : 'None on the customer') + '</dd></dl>';
    later(function () { document.querySelectorAll('#' + MOUNT_ID + ' [data-pcv]').forEach(function (el) { var p = (S._poolPics || [])[+el.getAttribute('data-pcv')]; if (p && p.img) { el.innerHTML = ''; el.appendChild(canvasView(p.img.getContext ? p.img : imgToCanvas(p.img), 150, true)); } }); });
    h += '<div class="am-sech2">The words</div><dl class="am-pool">' + SLOTS.map(function (sl) {
      var vars = (S.variants && S.variants[sl[0]]) || [], v = S.words[sl[0]] || '';
      if (!vars.length && v) vars = [{ v: v, from: '' }];
      return '<dt>' + esc(sl[1]) + '</dt><dd>' + (vars.length ? vars.map(function (q) { return '<div>' + esc(q.v) + (read.length > 1 && q.from ? ' <span class="am-pfrom">' + esc(q.from) + '</span>' : '') + '</div>'; }).join('') : '<span class="am-light">None</span>') + '</dd>';
    }).join('') + '</dl>';
    h += contactCheck();
    return h;
  }
  function normPhone(v) { return String(v || '').replace(/\D+/g, '').replace(/^1(?=\d{10}$)/, ''); }
  function normWeb(v) { return String(v || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, ''); }
  function foundContacts() {
    var out = { phone: [], website: [], email: [] }, seen = {};
    var add = function (k, v) { if (!v) return; var key = k + '|' + (k === 'phone' ? normPhone(v) : normWeb(v)); if (seen[key]) return; seen[key] = 1; out[k].push(v); };
    var vals = []; (S.srcs || []).forEach(function (r) { if (r.snap && r.snap.words) Object.keys(r.snap.words).forEach(function (k) { vals.push([k, r.snap.words[k]]); }); });
    if (!vals.length) Object.keys(S.words || {}).forEach(function (k) { vals.push([k, S.words[k]]); });
    vals.forEach(function (kv) { var v = String(kv[1] || ''); if (kv[0] === 'phone') add('phone', v); if (kv[0] === 'website') add('website', v);
      (v.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []).forEach(function (m) { add('email', m); }); });
    return out;
  }
  function contactCheck() {
    var c = cust() || {}, f = foundContacts(), rows = [];
    S.contactDecide = S.contactDecide || {};
    var rec = { phone: c.phone || '', website: c.website || '', email: c.email || '' }, word = { phone: 'Phone', website: 'Website', email: 'Email' };
    ['phone', 'website', 'email'].forEach(function (k) {
      f[k].forEach(function (v) {
        var same = k === 'phone' ? normPhone(v) === normPhone(rec[k]) : normWeb(v) === normWeb(rec[k]), key = k + '|' + v, dec = S.contactDecide[key];
        if (same) { rows.push('<div class="am-cflag ok"><b>' + word[k] + ' matches.</b> ' + esc(v) + ' is on the record.</div>'); return; }
        if (dec === 'rec') { rows.push('<div class="am-cflag ok"><b>' + word[k] + ':</b> the ad uses ' + esc(rec[k]) + ', the record\u2019s; the customer record is left as it is. ' + revert('contactUndo', ' data-k="' + esc(key) + '"') + '</div>'); return; }   // v4.10.6
        if (dec) { rows.push('<div class="am-cflag ok"><b>' + word[k] + ':</b> the ad uses ' + esc(v) + (dec === 'saving' ? '; updating the customer record\u2026' : dec === 'written' ? '; the customer record is updated.' : dec === 'both' ? '; the customer record is updated on Save.' : '; the customer record is left as it is.') + ' ' + revert('contactUndo', ' data-k="' + esc(key) + '"') + '</div>'); return; }
        rows.push('<div class="am-cflag"><b>' + word[k] + ' differs.</b> The ad says <b>' + esc(v) + '</b>; the record has <b>' + esc(rec[k] || 'nothing') + '</b>.' +
          '<div class="am-cflagb"><button type="button" class="am-btn2 dark" data-act="contactBoth" data-k="' + esc(key) + '">Use ' + esc(v) + ' and update the customer</button><button type="button" class="am-btn2" data-act="contactAd" data-k="' + esc(key) + '">Use ' + esc(v) + ' in the ad only</button>' +
          ((k === 'phone' || k === 'website') && rec[k] ? '<button type="button" class="am-btn2" data-act="contactRec" data-k="' + esc(key) + '">Use the record\u2019s ' + esc(rec[k]) + '</button>' : '') + '</div></div>');   // v4.10.6: either value
      });
    });
    return rows.length ? '<div class="am-sech2">Contact check \u00b7 against the customer record</div>' + rows.join('') : '';
  }
  function imgToCanvas(img) { var c = document.createElement('canvas'); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height; c.getContext('2d').drawImage(img, 0, 0); return c; }
  // v3.0.0: the found-things part of the old column: logo, Read as, the photo found and Mark the photo (no fonts, no colours to set)
  function useColFound() {
    var full = useCol(), d = document.createElement('div'); d.innerHTML = full;
    var keep = [];
    d.querySelectorAll('.am-urow').forEach(function (r) { var k = r.querySelector('.k'), t = k ? k.textContent : ''; if (/^(Logo|The ad|Photo)/.test(t)) keep.push(r.outerHTML); });
    return keep.join('');
  }
  function showSource() {
    var el = document.getElementById('am-srcimg'); if (!el) return;
    if (S.srcCanvas) { var t = thumbOf(S.srcCanvas, 56); el.insertBefore(t, el.firstChild); }
    else if (S.src === 'none') el.innerHTML = '<div class="am-note" style="padding:6px;font-size:11px">No print ad</div>';
    else if (S.src === 'version' && S.verImg) { var t2 = thumbOf(S.verImg, 56); el.insertBefore(t2, el.firstChild); }
  }
  function thumbOf(cv, h, w) {
    var img = document.createElement('img');
    img.src = cv.toDataURL ? cv.toDataURL('image/png') : cv.src;
    if (h) { img.style.maxHeight = h + 'px'; } if (w) { img.style.width = w + 'px'; } img.style.maxWidth = '100%'; img.style.display = 'block';
    return img;
  }
  function sharpFor(shape) {
    if (!S.photo || !window.IxAdLayouts) return ['warn', '?'];
    var SH; try { SH = IxAdLayouts.shapes()[shape]; } catch (e) { return ['warn', 'no size']; }
    var need = SH.w * IxAdLayouts.CONST.SHARP_FACTOR * 0.55, have = S.photo.nativeWidth || 0, r = have / need;
    return r >= 1 ? ['ok', 'Sharp'] : r >= IxAdLayouts.CONST.SOFT_RATIO ? ['warn', 'Soft'] : ['bad', 'Too small'];
  }
  // ── v2.7.1 · the source's type ─────────────────────────────
  function targetShape() { return S.fix ? S.fix.shape : S.shape; }
  function sameType() { return !!S.srcType && S.srcType === targetShape(); }
  function typeWord(t) { for (var i = 0; i < SRC_TYPES.length; i++) if (SRC_TYPES[i][0] === t) return SRC_TYPES[i][1]; return 'Not known'; }
  function shapeDims(shape) {   // from TA_CONFIG.elementTypes.ads: { w, h } or explicit numbers in the label, "(700x235)"
    var ads = CFG().elementTypes && CFG().elementTypes.ads, id = { banner: 'banner-ad', sidebar: 'sidebar-ad', splash: 'splash-ad' }[shape], row = null;
    if (Array.isArray(ads)) ads.forEach(function (r) { if (r && r.id === id) row = r; }); else if (ads && ads[id]) row = ads[id];
    if (!row) return null;
    var w = +row.w, h = +row.h; if (!(w > 0 && h > 0)) { var m = String(row.l || row.label || '').match(/(\d+)\s*[x\u00d7]\s*(\d+)/i); if (m) { w = +m[1]; h = +m[2]; } }
    return w > 0 && h > 0 ? { w: w, h: h } : null;
  }
  function guessType(w, h) {   // the nearest ad shape by proportion; too far from all of them = Something else (HC-P-SSB8-2)
    if (!(w > 0 && h > 0)) return 'other';
    var r = w / h, best = 'other', bestD = Math.log(TYPE_GUESS_TOL);
    ['banner', 'sidebar', 'splash'].forEach(function (t) { var d = shapeDims(t); if (!d) return; var k = Math.abs(Math.log(r / (d.w / d.h))); if (k <= bestD) { bestD = k; best = t; } });
    return best;
  }
  function setSrcType() {
    var t = '', from = '';
    if (S.src === 'version') { var fv = versionsOf(S.custId).filter(function (v) { return v.id === S.fromVersion; })[0]; t = fv && !fv.banner && fv.sidebar ? 'sidebar' : 'banner'; from = 'the version on file'; }
    else if (S.drop && S.drop.key) { t = 'print'; from = 'a PDF page'; }
    else if (S.srcCanvas) { t = guessType(S.srcCanvas.width, S.srcCanvas.height); from = 'judged from its proportions'; }
    S.srcType = t; S.srcType0 = t; S.srcTypeFrom = from;
  }
  // A recipe's photo: a whole-ad picture (an as-is row) goes to S.whole, any other to S.photo
  function takeRecipePhoto(ph, shape) {
    S.whole = null; S.photo = null; S.usePhoto = false;
    if (!ph) return;
    if (ph.whole) { S.whole = Object.assign({}, ph, { whole: true }); S.srcType = shape; S.srcType0 = shape; S.srcTypeFrom = 'the version on file'; }
    else { S.photo = Object.assign({}, ph); S.usePhoto = true; }
  }
  function photoOf(x) { return !!(S.input && x && IxAdLayouts.inputFor(S.input, x.sr).photo); }
  function colours() { var c = cust() || {}; var main = c.main || S.col.main, accent = c.accent || S.col.accent; return { main: main, accent: accent, missing: !main }; }
  function wireBoxDrawing(el, set, opt) {
    set = set || function (b) { S.box = b; }; opt = opt || {};
    var img = el.querySelector('img'); if (!img) return;
    var start = null, bx = null, aspect = opt.aspect || (img.naturalWidth / img.naturalHeight) || 1;
    function pos(e) { var r = img.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return { x: clamp((p.clientX - r.left) / r.width, 0, 1), y: clamp((p.clientY - r.top) / r.height, 0, 1) }; }
    el.addEventListener('mousedown', function (e) { if (e.button !== 0) return; e.preventDefault(); start = pos(e); var old = el.querySelector('.bx.on'); if (old) old.remove(); bx = document.createElement('div'); bx.className = 'bx on' + (opt.round ? ' round' : ''); el.appendChild(bx); });
    window.addEventListener('mousemove', function (e) { if (!start || !bx) return; var p = pos(e);
      if (e.shiftKey) {   // v2.5.0: Shift locks to a square in pixels (w and h equal on the picture), so Circle gives a true circle
        var dx = p.x - start.x, dy = p.y - start.y, side = Math.max(Math.abs(dx), Math.abs(dy) / aspect);
        p = { x: clamp(start.x + Math.sign(dx || 1) * side, 0, 1), y: clamp(start.y + Math.sign(dy || 1) * side * aspect, 0, 1) };
      }
      var x = Math.min(start.x, p.x), y = Math.min(start.y, p.y), w = Math.abs(p.x - start.x), h = Math.abs(p.y - start.y); bx.style.left = x * 100 + '%'; bx.style.top = y * 100 + '%'; bx.style.width = w * 100 + '%'; bx.style.height = h * 100 + '%'; bx._b = { x: x, y: y, w: w, h: h }; });
    window.addEventListener('mouseup', function () { if (!start) return; if (bx && bx._b && bx._b.w > 0.02 && bx._b.h > 0.02) { set(bx._b); render(); } else if (bx) bx.remove(); start = null; bx = null; });
  }

  // ══════════════════════════════════════════════════════════════
  //  The layout input (what ix-ad-layouts paints from)
  // ══════════════════════════════════════════════════════════════
  var IMG_CACHE = {};
  // v1.0.2: "Transparent file" is a pixel test, not a file-exists test. Result cached per URL:
  // 'transparent' (any sampled pixel has alpha < 250), 'opaque', or 'unknown' (the picture could not be read back: CORS).
  // v1.5.0 · each logo file is read server-side by extract-client /logo: { ok, transparent, light, lum, error }.
  var TONE = {};
  function logoTone(url) {
    if (!url) return null;
    var r = TONE[url];
    if (!r) {
      TONE[url] = 'checking'; r = 'checking';
      var base = String(CFG().extractClientUrl || '').replace(/\/+$/, '');
      if (!base) { TONE[url] = { ok: false, error: 'TA_CONFIG.extractClientUrl is missing' }; return TONE[url]; }
      fetchJson(base + '/logo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: url }) })
        .then(function (q) { var j = q.j || {}; TONE[url] = q.ok && j.ok ? { ok: true, transparent: !!j.transparent, light: !!j.light, lum: j.lum, w: j.w, h: j.h } : { ok: false, error: j.error || ('Worker answered ' + q.status) }; })
        .catch(function (e) { TONE[url] = { ok: false, error: (e && e.message) || String(e) }; })
        .then(function () { if (S.screen === 'start' || S.screen === 'read') render(); });
    }
    return r;
  }
  function logoFlag(url, expect) {   // expect: 'dark' | 'light' (what the field is for)
    var t = logoTone(url);
    if (t === 'checking') return flag('warn', 'Reading the file\u2026');
    if (!t || !t.ok) { if (!t._logged) { t._logged = true; try { console.warn('[ad-maker] /logo could not read ' + url + ': ' + (t && t.error)); } catch (e) {} } return flag('warn', 'Couldn\u2019t check this file') + '<span class="am-srcl" title="' + esc((t && t.error) || '') + '">Judge it by eye on the tile.</span>'; }
    if (!t.transparent) return flag('bad', 'Not transparent') + '<span class="am-srcl">The file brings its own background, so it is drawn as it is. A transparent PNG works on every panel.</span>';
    var tone = t.light ? 'Light logo' : 'Dark logo', fits = (expect === 'light') === t.light;
    return flag(fits ? 'ok' : 'bad', tone + ' \u00b7 transparent') + (fits ? '' : '<span class="am-srcl">' + (expect === 'dark' ? 'This field is for the dark logo, used on light panels.' : 'This field is for the light logo, used on dark panels.') + '</span>');
  }
  // v1.5.2: the dark slot is drawn on white only once the file is known to be dark. Unknown or light → grey checker,
  // so a white-on-transparent file is visible instead of vanishing into a white tile.
  function darkPlate(url) { var t = logoTone(url); return (t && t !== 'checking' && t.ok && !t.light) ? 'onlight' : 'onchk'; }
  // v2.0.0: logoTiles / readLogoPicker (v1.4-v1.5) removed. The customer's file is the logo; see useCol().
  function loadImg(url) {
    if (!url) return Promise.resolve(null);
    if (IMG_CACHE[url]) return Promise.resolve(IMG_CACHE[url]);
    return new Promise(function (ok) { var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { IMG_CACHE[url] = i; ok(i); }; i.onerror = function () { ok(null); }; i.src = url; });
  }
  function fontsFor() {
    var c = cust() || {}, fh = fontOf(c.fontHead), fb = fontOf(c.fontBody);
    if (fh && fb) return { head: fh.family, headWeight: fh.weight || 700, body: fb.family, from: 'customer' };
    var p = FONT_PAIRS.filter(function (x) { return x.id === S.fontPair; })[0] || FONT_PAIRS[0];
    return { head: p.head, headWeight: p.headWeight, body: p.body, from: 'pair' };
  }
  function layoutInput() {
    mSync();   // v4.0.11
    var c = cust(), cl = colours(), f = fontsFor();
    return Promise.all([loadImg(c.logo), loadImg(c.logoLight)]).then(function (imgs) {
      if (!imgs[0] && S.logoNewImg) imgs[0] = S.logoNewImg;   // v2.0.0: a file pasted for a customer with none
      var useFile = (c.logo || S.logoNewUrl) && S.logoUse === 'file' && imgs[0];
      var logo = useFile ? (S.logoSwap ? { main: null, light: imgs[0], source: 'customer', url: '', lightUrl: c.logo, nativeWidth: null, lightNativeWidth: imgs[0].naturalWidth } : { main: imgs[0], light: imgs[1], source: 'customer', url: c.logo || S.logoNewUrl, lightUrl: c.logoLight || '', nativeWidth: imgs[0].naturalWidth, lightNativeWidth: imgs[1] ? imgs[1].naturalWidth : null })
        : (S.printLogo ? { main: S.printLogo.img, light: null, source: 'print', url: S.printLogoUrl || '', lightUrl: '', nativeWidth: S.printLogo.img.width } : null);
      var magicImg = S.magicImg || null;   // v4.0.6: the source the magic concept is cut from
      if (logo && S.logoImproved && S.logoImproved.img) { if (logo.main) { logo.main = S.logoImproved.img; logo.url = S.logoImproved.url; logo.nativeWidth = S.logoImproved.img.naturalWidth; } else if (logo.light) { logo.light = S.logoImproved.img; logo.lightUrl = S.logoImproved.url; } }   // v4.0.3: Improve
      var lp = (S.photo && S.usePhoto) ? S.photo : null;   // v2.7.1: the photo for the layouts (the whole ad only if you chose Use it)
      var photo = lp ? { img: cleanImgOf(lp), kind: lp.kind, url: lp.url || '', nativeWidth: lp.nativeWidth, subject: lp.subject || null, focus: null, cutout: !!lp.cutout, whole: false } : null;
      var wp = (S.whole && sameType()) ? { img: cleanImgOf(S.whole), kind: S.whole.kind, url: S.whole.url || '', nativeWidth: S.whole.nativeWidth, subject: null, focus: null, cutout: false, whole: true } : null;   // the ad as itself
      var w = {}; SLOTS.forEach(function (s) { w[s[0]] = (S._wOverride && S._wOverride[s[0]] != null) ? S._wOverride[s[0]] : (S.words[s[0]] || ''); });   // v4.0.5: a concept's own words
      return { magicImg: magicImg, magicBase: S.magicBase || null, magicCuts: S.magicCuts || null, addImgs: S_PIC.reg, name: c.name, wording: w, headlineSlot: (S.ed && S.ed.head) || 'headline', colors: { main: cl.main, accent: cl.accent }, fonts: { head: f.head, headWeight: f.headWeight, body: f.body }, logo: logo, photo: photo, asIs: wp, sourceType: S.srcType || '' };
    });
  }

  // ══════════════════════════════════════════════════════════════
  //  3 · Drafts
  // ══════════════════════════════════════════════════════════════
  function makeDrafts() {
    S.drafts = null; S.short = { banner: [], sidebar: [] }; S.draftErr = '';
    return layoutInput().then(function (input) {
      S.input = input;
      var ch = IxAdLayouts.choose(input), shape = S.shape || 'banner';
      // v2.2.0: proposals of the one shape — colours dominate, then layouts, then font pairs
      var all = ch[shape] || [], c = cust() || {}, asIsCodes = (IxAdLayouts.AS_IS || {})[shape] || [];
      var asIs = all.filter(function (q) { return asIsCodes.indexOf(q.layout) > -1; }), layouts = all.filter(function (q) { return asIsCodes.indexOf(q.layout) < 0; });
      var bgs = [''].concat((S.adColours || []).map(hex).filter(Boolean).slice(0, AD_COLOURS_MAX)); if (c.main && bgs.indexOf(hex(c.main)) < 0) bgs.push(hex(c.main));
      if (bgs.length === 1) bgs.push(INK);   // nothing found in the ad and no brand colour: still offer a dark version
      var custFonts = !!(fontOf(c.fontHead) && fontOf(c.fontBody)), pairs = custFonts ? [null] : FONT_PAIRS;
      var props = [], li = 0, pi = 0;
      // v2.7.1: the ad as itself (same type only; the engine leaves these out otherwise). With a band in up to
      // AS_IS_GROUNDS ground colours (brand main, brand accent, the colour round the ad's edge), then As it is, then Filled.
      if (asIs.length && input.asIs) {   // v3.0.0: one as-is direction, with a band in the brand main
        // v4.13.2: first the ad untouched (whole picture, nothing added), then the band version under its own name
        var plainQ = asIs.filter(function (q) { return q.layout.slice(-1) === 'F'; })[0];
        if (plainQ) {
          var srP = JSON.parse(JSON.stringify(plainQ)), edge = IxAdLayouts.edgeColour ? hex(IxAdLayouts.edgeColour(input.asIs.img)) : '';
          if (edge) srP.bg = edge;
          props.push({ key: 'asis-plain', sr: srP, label: 'The ad as it is', what: 'The ' + (S.srcType || 'ad') + ' on file, exactly as it is. Nothing added.' });
        }
        var bandQ = asIs.filter(function (q) { return q.layout.slice(-1) === 'B'; })[0] || asIs[0], srA = JSON.parse(JSON.stringify(bandQ)); if (hex(colours().main)) srA.bg = hex(colours().main);
        if (!plainQ || bandQ !== plainQ) props.push({ key: 'asis', sr: srA, label: 'The ad with a band', what: 'The ' + (S.srcType || 'ad') + ' on file, with a band added carrying the website and phone.' });
      }
      if (false) {
        var cl0 = colours(), grounds = [], gWord = {};
        [[cl0.main, 'brand main'], [cl0.accent, 'brand accent'], [IxAdLayouts.edgeColour ? IxAdLayouts.edgeColour(input.asIs.img) : '', 'the ad\u2019s edge']].forEach(function (v) { var h = hex(v[0]); if (h && grounds.indexOf(h) < 0) { grounds.push(h); gWord[h] = v[1]; } });
        grounds = grounds.slice(0, AS_IS_GROUNDS);
        var byEnd = function (e) { return asIs.filter(function (q) { return q.layout.slice(-1) === e; })[0]; };
        var band = byEnd('B'), fitW = byEnd('F'), fill = byEnd('C');
        if (band) (grounds.length ? grounds : ['']).forEach(function (gc) { var sr = JSON.parse(JSON.stringify(band)); if (gc) sr.bg = gc; props.push({ key: 'asis|' + band.layout + '|' + gc, sr: sr, label: 'the ad with a band' + (gc ? ' \u00b7 ' + gWord[gc] : '') + ' \u00b7 ' + band.layout }); });
        if (fitW) props.push({ key: 'asis|' + fitW.layout, sr: JSON.parse(JSON.stringify(fitW)), label: 'the ad as it is \u00b7 ' + fitW.layout });
        if (fill) props.push({ key: 'asis|' + fill.layout, sr: JSON.parse(JSON.stringify(fill)), label: 'the ad filled \u00b7 ' + fill.layout });
      }
      // v4.0.3: concepts for every ticked picture (none ticked: the concepts without a photo)
      var ticked = tickedPics().filter(function (p) { return !picGone(p); }), sets = ticked.length ? ticked : [null], photo0 = S.photo, use0 = S.usePhoto;   // v4.2.0: a picture taken out in Clean up is not offered
      var mg = S.cleanSr ? JSON.parse(JSON.stringify(S.cleanSr)) : magicSr(shape); if (mg) { input.magicImg = S.magicImg; input.magicBase = S.magicBase; props.unshift({ key: 'magic', sr: mg, mstep: 'tune', label: S.cleanTouched ? 'The ad, cleaned up' : 'The ad, re-fitted', what: S.cleanTouched ? 'What you kept in Clean up, in this shape. Change anything in Fine-tune.' : 'The ad itself, re-fitted to this shape.' }); }   // v4.0.6 · v4.2.0: from Clean up
      var jobs = props.map(function (q) { return { q: q, pic: null, input: input }; });
      return sets.reduce(function (pr, pic, pi) {
        return pr.then(function () {
          if (pic) { S.photo = Object.assign({}, pic); S.usePhoto = true; } else { S.usePhoto = false; }
          return layoutInput().then(function (inp) {
            var lay = (IxAdLayouts.choose(inp)[shape] || []).filter(function (q) { return asIsCodes.indexOf(q.layout) < 0; });
            directionsFor(shape, lay, custFonts).forEach(function (q) { var L0 = IxAdLayouts.LAYOUTS[q.sr.layout] || {}; if (pi > 0 && !L0.usesPhoto) return; q.label = q.label + (pic && L0.usesPhoto && sets.length > 1 ? ' \u00b7 picture ' + (pi + 1) : ''); jobs.push({ q: q, pic: L0.usesPhoto ? pic : null, input: inp }); });
          });
        });
      }, Promise.resolve()).then(function () {
        S.photo = photo0; S.usePhoto = use0;
        return Promise.all(jobs.map(function (j) { return IxAdLayouts.paint(j.input, j.q.sr).then(function (p) { return { sr: j.q.sr, paint: p, mstep: j.q.mstep || null, label: j.q.label, what: j.q.what || '', asis: j.q.key === 'asis-plain', picRef: j.pic ? picKey(j.pic) : null, picImg: j.pic ? j.pic.img : null }; }); }));
      }).then(function (res) {
        S.drafts = { banner: shape === 'banner' ? res : [], sidebar: shape === 'sidebar' ? res : [], leftOut: ch.leftOut }; S.draftSig = inputSig();
      });
    }).catch(function (e) { S.draftErr = (e && e.message) || 'The drafts could not be painted.'; });
  }
  // v3.0.0 · HC-P-SSB8-5 / -6: the directions. Each is a layout the engine offered, with its own settings.
  // v4.0.6 · Magic resize: the source ad's own elements, in the new shape
  function magicSr(shape) {
    var lead = S.pool && S.pool.lead && S.pool.lead.snap; if (!lead) { var r0 = (S.srcs || [])[0]; lead = r0 && r0.snap; }
    var L = lead && lead.read && lead.read.layout; if (!L || !L.elements || !L.elements.length) return null;
    var src = lead.srcCanvas || lead.verImg; if (!src) return null;
    if (S.magicLead !== lead || !S.magicImg || !S.magicCl) { var raw = src.getContext ? src : imgToCanvas(src), elsIn = L.elements.slice(); elsIn.__bg = L.background; var cl0 = cleanSource(raw, elsIn); S.magicRaw = raw; S.magicImg = raw; var bs = document.createElement('canvas'); bs.width = raw.width; bs.height = raw.height; bs.getContext('2d').drawImage(raw, 0, 0); S.magicBase = bs; S.magicCleaned = {}; S.magicCl = cl0; S.magicLead = lead; S.baseVer = 0; S.baseCopies = {}; }   // v4.0.11: the snapping only; the picture is not cleared
    var cl = S.magicCl, style = {};
    var els = L.elements.map(function (e, i) {
      if (cl.drop[i]) return null;   // v4.0.8: a "box" the colour of the ground is the ground
      var b = cl.box[i] || e.bbox, o = { id: 'm' + i, x: b[0], y: b[1], w: b[2], h: b[3] };   // v4.0.8: snapped to the pixels

      if (e.kind === 'text') { o.panel = cl.panelOf[i] != null ? 'm' + cl.panelOf[i] : false; o.src = [b[0], b[1], b[2], b[3]]; }   // v4.0.11: its own printed pixels until edited
      if (e.kind === 'panel') return Object.assign(o, { k: 'panel', color: e.color, shape: e.shape });
      if (e.kind === 'image') return Object.assign(o, { k: 'image', src: [b[0], b[1], b[2], b[3]], what: e.what || e.label || 'picture', label: e.label || e.what || 'picture' });
      return Object.assign(o, { k: 'text', txt: e.text, font: e.font, weight: e.weight, italic: e.italic, color: e.color, align: e.align, lines: e.lines, role: e.role });
    }).filter(Boolean);

    var norm = function (t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }, dup = {};   // v4.0.11: a line read twice (its words inside a longer line of the same box) is dropped, so removing it cannot wipe the real one
    els.forEach(function (a) { if (a.k !== 'text') return; els.forEach(function (b) { if (b !== a && b.k === 'text' && b.panel === a.panel && !dup[b.id] && norm(b.txt).length > norm(a.txt).length && norm(b.txt).indexOf(norm(a.txt)) > -1) dup[a.id] = 1; }); });
    els = els.filter(function (m) { return !dup[m.id]; });
    return { layout: shape === 'banner' ? 'MG' : 'MH', magic: { bg: L.background || '#FFFFFF', els: els }, sizes: {}, style: style };
  }
  function magicEl(x, id) { return x && x.sr && x.sr.magic ? x.sr.magic.els.filter(function (e) { return e.id === id; })[0] || null : null; }
  function magicName(x, id) { var ad0 = addOf(x, id); if (ad0) return addName(ad0); var m = magicEl(x, id); if (!m) return PIECE_WORDS[id] || id; if (m.k === 'text') { var t = String(m.txt || ''); return '\u201c' + (t.length > 34 ? t.slice(0, 32) + '\u2026' : t) + '\u201d' + (m.inPic && !m.cleared ? ' in the picture' : ''); } if (m.k === 'panel') return 'Box'; if (m.use === 'logo') return 'Customer logo'; return 'Picture \u00b7 ' + (m.label || m.what || ''); }
  function magicSuggestions(x) {   // the pink ones: long blocks to remove, small words to enlarge
    var out = []; if (!x || !x.sr.magic || !x.paint || !x.paint.fit) return out; x.sugNo = x.sugNo || {};
    var kt = x.paint.width / IxAdLayouts.CONST.DESIGN[IxAdLayouts.LAYOUTS[x.sr.layout].shape].w, step = mStepOf(x);
    if (step === 'add') return out;
    if (step === 'remove') {   // v4.0.7: only removals at step 1
      var els0 = x.sr.magic.els, grouped = {}, c0 = cust() || {};
      els0.forEach(function (p) {
        if (p.k !== 'panel' || !mShown(x, p.id) || x.sugNo['L' + p.id]) return;
        var kids = els0.filter(function (m) { return m.k === 'text' && m.panel === p.id && !m.inPic && mShown(x, m.id); }), nw0 = kids.reduce(function (a, m) { return a + String(m.txt || '').split(/\s+/).filter(Boolean).length; }, 0);
        if (kids.length > 1 && nw0 > SUGGEST_WORDS) { kids.forEach(function (m) { grouped[m.id] = 1; }); out.push({ id: p.id, no: 'L' + p.id, kind: 'lines', word: 'Remove its ' + kids.length + ' lines? ' + nw0 + ' words (the box stays)' }); }
      });
      if (c0.logo || c0.logoLight) els0.forEach(function (m) { if (m.k === 'image' && !m.use && /logo/i.test(String(m.what || '') + ' ' + String(m.label || '')) && mShown(x, m.id) && !x.sugNo[m.id]) out.push({ id: m.id, kind: 'remove', word: 'Remove? The customer\u2019s logo file is better' }); });
      els0.forEach(function (m) { if (m.k !== 'text' || m.inPic || grouped[m.id] || x.sugNo[m.id] || !mShown(x, m.id)) return; var nw1 = String(m.txt || '').split(/\s+/).filter(Boolean).length; if (nw1 > SUGGEST_WORDS) out.push({ id: m.id, kind: 'remove', word: 'Remove? It is ' + nw1 + ' words' }); });
      return out;
    }
    x.sr.magic.els.forEach(function (m) {
      if (m.k !== 'text' || x.sugNo[m.id]) return; var st = (x.sr.style && x.sr.style[m.id]) || {}; if (st.show === false) return;
      var nw = String(m.txt || '').split(/\s+/).filter(Boolean).length, f = x.paint.fit[m.id];
      if (f && f.size && f.size / kt < SUGGEST_PX && !(x.sr.sizes && x.sr.sizes[m.id] > 1)) out.push({ id: m.id, kind: 'larger', word: 'Larger? Small on a screen' });
    });
    return out;
  }
  // ── v4.0.7 · Magic resize: the cleaned source, Remove then Add back, Clean up ─────────────
  // HC-P-SSB8-14 · clearing the print words: the pad round a line (share of its line height, px cap), the ring read
  //   round it, how close a ring pixel must be to its median to count as flat, and the share that must be flat.
  var CLEAN_PAD = 0.22, CLEAN_PAD_MAX = 14, CLEAN_RING = 4, FLAT_TOL = 40, FLAT_SHARE = 0.7;
  // HC-P-SSB8-18 · snapping the reader's rough boxes to the pixels: a box's colour may vary by SNAP_TOL per channel; a box
  //   may grow SNAP_GROW of its size past the rough box; a pixel is ink when it differs from the ground by INK_TOL.
  var SNAP_TOL = 34, SNAP_GROW = 0.3, INK_TOL = 48;
  // HC-P-SSB8-19 · a box's stacked lines: padding inside the box and the gap between lines (shares); AI fill's minimum side
  var STACK_PAD = 0.06, STACK_GAP = 0.18, CU_AI_MIN = 256;
  // HC-P-SSB8-15 · where Add back puts a new box, line or logo (fractions of the ad)
  var NEW_BOX = { x: 0.25, y: 0.36, w: 0.5, h: 0.28 }, NEW_LINE = { x: 0.05, y: 0.72, w: 0.6, h: 0.11 }, NEW_LOGO = { x: 0.04, y: 0.04, w: 0.3, h: 0.2 };
  // HC-P-SSB8-16 · Clean up: zoom steps (actual pixels), the largest side sent to AI fill, the colour-select tolerance,
  //   the largest area (px²) Fill from around takes before it says to use AI fill, undo depth.
  var CU_ZOOMS = [0.25, 0.5, 1, 2, 4, 8], CU_AI_MAX = 1024, CU_WAND_TOL = 36, CU_AROUND_MAX = 160000, CU_UNDO = 12;
  function fluxUrl() { var cfg = CFG(); return cfg.fluxGen || (window.TA_CONFIG && window.TA_CONFIG.fluxGen) || 'https://fluxgen.jeff-2cd.workers.dev/'; }
  // v4.0.8 · the reader's boxes are only rough: every box, line and picture is snapped to the real pixels first.
  //   A box: its own colour (the commonest colour inside the rough box), grown out as one connected patch, within a
  //   bound round the rough box; that patch's edges are the box. A "box" the same colour as the ground is the ground,
  //   not a box. A line: the pixels that differ from the ground round it, followed outward until none are left.
  //   A picture that runs over the edge of a box is trimmed back to it. Then clearing paints only what it is sure of:
  //   the whole snapped box (its words with it) when the ground round it is plain, each snapped line when the ground
  //   round it is plain; anything else is left in the picture and flagged.
  function cleanSource(raw, elements) {
    var W = raw.width, H = raw.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'); g.drawImage(raw, 0, 0);
    var out = { canvas: cv, inPic: {}, panelOf: {}, box: {}, drop: {}, stuck: {}, cleared: 0 }, id;
    try { id = g.getImageData(0, 0, W, H); } catch (e) { return out; }
    var d = id.data, o0 = new Uint8ClampedArray(d);   // o0: the original pixels, only read
    var clampR = function (r) { var x0 = Math.max(0, Math.round(r.x)), y0 = Math.max(0, Math.round(r.y)), x1 = Math.min(W, Math.round(r.x + r.w)), y1 = Math.min(H, Math.round(r.y + r.h)); return { x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) }; };
    var px = function (b) { return clampR({ x: b[0] * W, y: b[1] * H, w: b[2] * W, h: b[3] * H }); };
    var frac = function (r) { return [r.x / W, r.y / H, r.w / W, r.h / H]; };
    var full = { x: 0, y: 0, w: W, h: H };
    var near = function (o, c, tol) { return Math.abs(o0[o] - c[0]) <= tol && Math.abs(o0[o + 1] - c[1]) <= tol && Math.abs(o0[o + 2] - c[2]) <= tol; };
    var hexRGB = function (h) { var m = String(h || '').match(/^#?([0-9a-f]{6})$/i); if (!m) return null; var n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
    var bgRGB = null;
    var panels = [], pics = [];
    elements.forEach(function (e, i) { if (!Array.isArray(e.bbox)) return; if (e.kind === 'panel') panels.push({ i: i, r: px(e.bbox), e: e }); else if (e.kind === 'image') pics.push({ i: i, r: px(e.bbox), what: String(e.what || '') + ' ' + String(e.label || '') }); });
    var inR = function (x, y, a) { return x >= a.x && y >= a.y && x < a.x + a.w && y < a.y + a.h; };
    var inPicPx = function (x, y) { for (var q = 0; q < pics.length; q++) if (inR(x, y, pics[q].r)) return true; return false; };
    var ring = function (r, lim, skipPics) {
      var R = [], G = [], B = [];
      var take = function (x, y) { if (!inR(x, y, lim) || x < 0 || y < 0 || x >= W || y >= H || (skipPics && inPicPx(x, y))) return; var o = (y * W + x) * 4; R.push(o0[o]); G.push(o0[o + 1]); B.push(o0[o + 2]); };
      var st = Math.max(1, Math.round((r.w + r.h) / 300)), x, y, k;
      for (k = 1; k <= CLEAN_RING; k++) {
        for (x = r.x - k; x < r.x + r.w + k; x += st) { take(x, r.y - k); take(x, r.y + r.h - 1 + k); }
        for (y = r.y; y < r.y + r.h; y += st) { take(r.x - k, y); take(r.x + r.w - 1 + k, y); }
      }
      if (R.length < 8) return null;
      var med = function (a) { var s = a.slice().sort(function (p, q) { return p - q; }); return s[s.length >> 1]; };
      var c = [med(R), med(G), med(B)], flat = 0;
      for (var i = 0; i < R.length; i++) if (Math.abs(R[i] - c[0]) <= FLAT_TOL && Math.abs(G[i] - c[1]) <= FLAT_TOL && Math.abs(B[i] - c[2]) <= FLAT_TOL) flat++;
      return { c: c, flat: flat / R.length };
    };
    var fill = function (r, c, lim) {
      var x0 = Math.max(r.x, lim.x, 0), y0 = Math.max(r.y, lim.y, 0), x1 = Math.min(r.x + r.w, lim.x + lim.w, W), y1 = Math.min(r.y + r.h, lim.y + lim.h, H);
      for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) { if (inPicPx(x, y)) continue; var o = (y * W + x) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; }
    };
    var dominant = function (r) {   // the commonest colour in a box (16 levels a channel), averaged
      var bins = {}, best = null, st = Math.max(1, Math.round(Math.sqrt(r.w * r.h / 4000)));
      for (var y = r.y; y < r.y + r.h; y += st) for (var x = r.x; x < r.x + r.w; x += st) { if (inPicPx(x, y)) continue; var o = (y * W + x) * 4, k = (o0[o] >> 4) + '.' + (o0[o + 1] >> 4) + '.' + (o0[o + 2] >> 4), b = bins[k] || (bins[k] = { n: 0, r: 0, g: 0, b: 0 }); b.n++; b.r += o0[o]; b.g += o0[o + 1]; b.b += o0[o + 2]; if (!best || b.n > best.n) best = b; }
      return best ? [Math.round(best.r / best.n), Math.round(best.g / best.n), Math.round(best.b / best.n)] : null;
    };
    // the ground: the commonest colour round the edge of the ad
    (function () { var bins = {}, best = null, add = function (x, y) { var o = (y * W + x) * 4, k = (o0[o] >> 4) + '.' + (o0[o + 1] >> 4) + '.' + (o0[o + 2] >> 4), b = bins[k] || (bins[k] = { n: 0, r: 0, g: 0, b: 0 }); b.n++; b.r += o0[o]; b.g += o0[o + 1]; b.b += o0[o + 2]; if (!best || b.n > best.n) best = b; }; for (var x = 0; x < W; x += 3) { add(x, 2); add(x, H - 3); } for (var y = 0; y < H; y += 3) { add(2, y); add(W - 3, y); } bgRGB = best ? [best.r / best.n, best.g / best.n, best.b / best.n] : null; })();
    var readBg = hexRGB(elements.__bg);
    var same = function (a, b, tol) { return a && b && Math.abs(a[0] - b[0]) <= tol && Math.abs(a[1] - b[1]) <= tol && Math.abs(a[2] - b[2]) <= tol; };
    // 1 · boxes
    panels.forEach(function (p) {
      var c = dominant(p.r); if (!c) return; p.c = c;
      if (same(c, bgRGB, SNAP_TOL) || same(c, readBg, SNAP_TOL)) { out.drop[p.i] = true; p.drop = true; return; }   // the ground, not a box
      var m = Math.max(20, Math.round(Math.max(p.r.w, p.r.h) * SNAP_GROW)), lim = clampR({ x: p.r.x - m, y: p.r.y - m, w: p.r.w + 2 * m, h: p.r.h + 2 * m });
      var lw = lim.w, lh = lim.h, seen = new Uint8Array(lw * lh), stack = [], x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0;
      var cx = p.r.x + (p.r.w >> 1), cy = p.r.y + (p.r.h >> 1), st = Math.max(1, Math.round(Math.min(p.r.w, p.r.h) / 12));
      for (var yy = p.r.y + (p.r.h >> 2); yy < p.r.y + p.r.h * 0.75; yy += st) for (var xx = p.r.x + (p.r.w >> 2); xx < p.r.x + p.r.w * 0.75; xx += st) { var oo = (yy * W + xx) * 4; if (near(oo, c, SNAP_TOL)) { var q0 = (yy - lim.y) * lw + (xx - lim.x); if (!seen[q0]) { seen[q0] = 1; stack.push(q0); } } }
      while (stack.length) { var q = stack.pop(), qx = q % lw, qy = (q - qx) / lw, X = qx + lim.x, Y = qy + lim.y; n++; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
        var nb = [q - 1, q + 1, q - lw, q + lw], ok = [qx > 0, qx < lw - 1, qy > 0, qy < lh - 1];
        for (var k = 0; k < 4; k++) { if (!ok[k] || seen[nb[k]]) continue; var nx = nb[k] % lw + lim.x, ny = ((nb[k] - nb[k] % lw) / lw) + lim.y; if (near((ny * W + nx) * 4, c, SNAP_TOL)) { seen[nb[k]] = 1; stack.push(nb[k]); } } }
      if (x1 < 0) { out.stuck[p.i] = true; return; }
      var touches = (x0 <= lim.x) + (y0 <= lim.y) + (x1 >= lim.x + lim.w - 1) + (y1 >= lim.y + lim.h - 1);
      if (touches >= 3) { out.stuck[p.i] = true; return; }   // it ran away: keep the reader's box, flag it
      p.r = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; out.box[p.i] = frac(p.r);
    });
    var live = panels.filter(function (p) { return !p.drop; });
    // 2 · a photo's rough box loses any edge rows or columns that are plain ground; then a picture that runs over a
    //   box's edge is trimmed back to it
    pics.forEach(function (pc) {
      if (/logo|badge|graphic|qr|seal|emblem/i.test(pc.what) || !bgRGB) return;
      var a = pc.r, gnd = function (x0, y0, x1, y1) { var n = 0, t = 0; for (var y = y0; y < y1; y += 2) for (var x = x0; x < x1; x += 2) { t++; if (near((y * W + x) * 4, bgRGB, FLAT_TOL)) n++; } return t && n / t >= 0.9; };
      while (a.w > 8 && gnd(a.x, a.y, a.x + 1, a.y + a.h)) { a.x++; a.w--; }
      while (a.w > 8 && gnd(a.x + a.w - 1, a.y, a.x + a.w, a.y + a.h)) a.w--;
      while (a.h > 8 && gnd(a.x, a.y, a.x + a.w, a.y + 1)) { a.y++; a.h--; }
      while (a.h > 8 && gnd(a.x, a.y + a.h - 1, a.x + a.w, a.y + a.h)) a.h--;
    });
    pics.forEach(function (pc) {
      live.forEach(function (p) {
        var a = pc.r, b = p.r, ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if (ox <= 0 || oy <= 0) return;
        if (ox < a.w * 0.4 && oy > a.h * 0.3) { if (b.x + b.w / 2 < a.x + a.w / 2) { var nx0 = b.x + b.w; a.w -= nx0 - a.x; a.x = nx0; } else a.w = b.x - a.x; }
        else if (oy < a.h * 0.4 && ox > a.w * 0.3) { if (b.y + b.h / 2 < a.y + a.h / 2) { var ny0 = b.y + b.h; a.h -= ny0 - a.y; a.y = ny0; } else a.h = b.y - a.y; }
      });
      if (pc.r.w > 4 && pc.r.h > 4) out.box[pc.i] = frac(pc.r);
    });
    // 3 · lines
    elements.forEach(function (e, i) {
      if (e.kind !== 'text' || !Array.isArray(e.bbox)) return;
      var r0 = px(e.bbox), cx = r0.x + r0.w / 2, cy = r0.y + r0.h / 2, pan = null, pic = null;
      live.forEach(function (p) { if (inR(cx, cy, p.r)) pan = p; });
      if (!pan) live.forEach(function (p) { var ox = Math.min(r0.x + r0.w, p.r.x + p.r.w) - Math.max(r0.x, p.r.x), oy = Math.min(r0.y + r0.h, p.r.y + p.r.h) - Math.max(r0.y, p.r.y); if (ox > 0 && oy > 0 && ox * oy > r0.w * r0.h * 0.5) pan = p; });
      pics.forEach(function (p) { if (inR(cx, cy, p.r)) pic = p; });
      if (pan) out.panelOf[i] = pan.i;
      if (pic && !pan) { out.inPic[i] = true; return; }   // words on a picture or a logo stay in it
      var lim = pan ? pan.r : full, rg = ring(r0, lim, true), ground = pan ? pan.c : (rg ? rg.c : null);
      if (!ground) { out.inPic[i] = true; return; }
      // the ink: pixels unlike the ground, from the rough box outward until a clear band
      var lh = r0.h / Math.max(1, +e.lines || 1), mx = Math.round(lh * 1.2), my = Math.round(lh * 0.6);
      var area = clampR({ x: r0.x - mx, y: r0.y - my, w: r0.w + 2 * mx, h: r0.h + 2 * my });
      if (pan) area = clampR({ x: Math.max(area.x, pan.r.x), y: Math.max(area.y, pan.r.y), w: Math.min(area.x + area.w, pan.r.x + pan.r.w) - Math.max(area.x, pan.r.x), h: Math.min(area.y + area.h, pan.r.y + pan.r.h) - Math.max(area.y, pan.r.y) });
      var ink = function (x, y) { if (inPicPx(x, y)) return false; var o = (y * W + x) * 4; return !near(o, ground, INK_TOL); };
      var colInk = function (x, ya, yb) { for (var y = ya; y < yb; y++) if (ink(x, y)) return true; return false; };
      var rowInk = function (y, xa, xb) { for (var x = xa; x < xb; x++) if (ink(x, y)) return true; return false; };
      var b = { x0: r0.x, y0: r0.y, x1: r0.x + r0.w, y1: r0.y + r0.h }, gap = Math.max(3, Math.round(lh * 0.5));
      var growSide = function () {   // push each side out while there is ink within a gap of it
        var moved = false, k;
        for (k = 1; k <= gap && b.x0 - k >= area.x; k++) if (colInk(b.x0 - k, b.y0, b.y1)) { b.x0 -= k; moved = true; break; }
        for (k = 1; k <= gap && b.x1 + k <= area.x + area.w; k++) if (colInk(b.x1 + k - 1, b.y0, b.y1)) { b.x1 += k; moved = true; break; }
        for (k = 1; k <= gap && b.y0 - k >= area.y; k++) if (rowInk(b.y0 - k, b.x0, b.x1)) { b.y0 -= k; moved = true; break; }
        for (k = 1; k <= gap && b.y1 + k <= area.y + area.h; k++) if (rowInk(b.y1 + k - 1, b.x0, b.x1)) { b.y1 += k; moved = true; break; }
        return moved;
      };
      for (var t = 0; t < 400 && growSide(); t++) {}
      // then tighten to the ink
      while (b.x0 < b.x1 && !colInk(b.x0, b.y0, b.y1)) b.x0++; while (b.x1 > b.x0 && !colInk(b.x1 - 1, b.y0, b.y1)) b.x1--;
      while (b.y0 < b.y1 && !rowInk(b.y0, b.x0, b.x1)) b.y0++; while (b.y1 > b.y0 && !rowInk(b.y1 - 1, b.x0, b.x1)) b.y1--;
      if (b.x1 - b.x0 < 3 || b.y1 - b.y0 < 3) { out.stuck[i] = true; return; }
      var r = { x: b.x0, y: b.y0, w: b.x1 - b.x0, h: b.y1 - b.y0 }; out.box[i] = frac(r);
      if (pan) return;   // cleared with its box below
      var pad = Math.max(2, Math.min(CLEAN_PAD_MAX, Math.round(lh * CLEAN_PAD))), rp = { x: r.x - pad, y: r.y - pad, w: r.w + 2 * pad, h: r.h + 2 * pad };
      var rg2 = ring(rp, full, true);
      if (rg2 && rg2.flat >= FLAT_SHARE) { fill(rp, rg2.c, full); out.cleared++; } else { out.inPic[i] = true; out.stuck[i] = true; }
    });
    // 4 · boxes, with everything inside them, where the ground round them is plain
    live.forEach(function (p) {
      if (out.stuck[p.i]) return;
      var r = { x: p.r.x - 2, y: p.r.y - 2, w: p.r.w + 4, h: p.r.h + 4 }, rg = ring(r, full, true);
      var q = p.r; if (pics.some(function (pc) { return Math.min(q.x + q.w, pc.r.x + pc.r.w) - Math.max(q.x, pc.r.x) > 3 && Math.min(q.y + q.h, pc.r.y + pc.r.h) - Math.max(q.y, pc.r.y) > 3; })) out.stuck[p.i] = true;   // part of it lies on a picture: that part stays
      if (!(rg && rg.flat >= FLAT_SHARE)) { out.stuck[p.i] = true; return; }   // the box stays in the picture too; the live box covers it exactly
      fill(r, rg.c, full); out.cleared++;
      // words that run past the box's edge: followed out along their rows while there is ink, painted with the ground
      elements.forEach(function (e, i) {
        if (out.panelOf[i] !== p.i || !out.box[i]) return;
        var lb = px(out.box[i]), ey = Math.max(2, Math.round(lb.h * 0.35)), y0 = Math.max(0, lb.y - ey), y1 = Math.min(H, lb.y + lb.h + ey), gap = Math.max(4, Math.round(lb.h * 0.6));
        var colInk = function (x) { if (x < 0 || x >= W || inPicPx(x, y0)) return false; for (var y = y0; y < y1; y++) if (!near((y * W + x) * 4, rg.c, INK_TOL)) return true; return false; };
        [[r.x + r.w, 1], [r.x - 1, -1]].forEach(function (sd) {
          var x = sd[0], last = sd[0] - sd[1], miss = 0;
          while (miss <= gap && x >= 0 && x < W) { if (colInk(x)) { last = x; miss = 0; } else miss++; x += sd[1]; }
          if (last !== sd[0] - sd[1]) { var xa = Math.min(sd[0], last) - 1, xb = Math.max(sd[0], last) + 2; fill({ x: xa, y: y0, w: xb - xa, h: y1 - y0 }, rg.c, full); }
        });
      });
    });
    g.putImageData(id, 0, 0);
    return out;
  }
  // ── v4.0.9 · the same picture gets the same read; Read again asks afresh ──
  var READ_CACHE = {};
  function readKey(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i += 5) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + '.' + s.length; }
  function readCached(k) { if (READ_CACHE[k]) return READ_CACHE[k]; try { var v = sessionStorage.getItem('am-read:' + k); if (v) return (READ_CACHE[k] = JSON.parse(v)); } catch (e) {} return null; }
  function readStore(k, j) { READ_CACHE[k] = j; try { sessionStorage.setItem('am-read:' + k, JSON.stringify(j)); } catch (e) {} }
  // ── v4.0.9 · a box's lines are one stack, top to bottom in the print's order, inside the box: they cannot overlap ──
  function stackBox(els, p, widenOne) {
    var norm = function (t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
    var kids = els.filter(function (m) { return m.k === 'text' && m.panel === p.id && !m.inPic && !m.added; }).sort(function (a, b) { return a.y - b.y; });
    var drop = {};   // a line whose words are all inside a longer line of the same box is the same words, read twice
    kids.forEach(function (a) { kids.forEach(function (b) { if (a !== b && !drop[b.id] && norm(b.txt).length > norm(a.txt).length && norm(b.txt).indexOf(norm(a.txt)) > -1) drop[a.id] = 1; }); });
    kids = kids.filter(function (m) { return !drop[m.id]; });
    if (!kids.length || (kids.length === 1 && !widenOne)) return Object.keys(drop);
    var ix = p.x + p.w * STACK_PAD, iw = p.w * (1 - 2 * STACK_PAD), iy = p.y + p.h * STACK_PAD, ih = p.h * (1 - 2 * STACK_PAD);
    if (kids.length === 1) { kids[0].x = ix; kids[0].w = iw; return Object.keys(drop); }
    var wts = kids.map(function (m) { return Math.max(1, +m.lines || 1); }), sum = wts.reduce(function (a, b) { return a + b; }, 0), unit = ih / (sum + STACK_GAP * (kids.length - 1)), y = iy;
    kids.forEach(function (m, i) { m.x = ix; m.w = iw; m.y = y; m.h = wts[i] * unit; y += m.h + STACK_GAP * unit; });
    return Object.keys(drop);
  }
  // ── v4.0.9 · Lift it out: the part of a box that lies on a photo is repainted by AI fill, so the whole box is live ──
  function liftBox(id) {
    var fx = forward(), m = fx && magicEl(fx, id); if (!m || !S.magicImg) return;
    var hits = fx.sr.magic.els.filter(function (q) { return q.k === 'image' && q.src && !q.use; }).map(function (q) { var a = q.src, x0 = Math.max(m.x, a[0]), y0 = Math.max(m.y, a[1]), x1 = Math.min(m.x + m.w, a[0] + a[2]), y1 = Math.min(m.y + m.h, a[1] + a[3]); return x1 > x0 && y1 > y0 ? { x0: x0, y0: y0, x1: x1, y1: y1 } : null; }).filter(Boolean);
    var r = hits.length ? hits.reduce(function (a, b) { return { x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }; }) : { x0: m.x, y0: m.y, x1: m.x + m.w, y1: m.y + m.h };
    var f = { x: r.x0, y: r.y0, w: r.x1 - r.x0, h: r.y1 - r.y0 };
    openCleanup({ img: S.magicImg, title: magicName(fx, id) + ' \u00b7 lifting it out of the photo (AI fill paints the photo back behind it)', focus: f, preMask: f, tool: 'brush', auto: 'ai',
      onUse: function (cv) { S.baseVer = (S.baseVer || 0) + 1; S.magicImg = cv; allCards().forEach(function (y) { var p2 = magicEl(y, id); if (p2) { p2.stuck = false; stackBox(y.sr.magic.els, p2, true); } }); repaintAll(); render(); toast('Lifted out. The box and its words are live across their whole width.', 'ok'); } });
  }
  // ── v4.0.9 · Cut out: a picture lifted off whatever was behind it (the object isolator), onto transparency ──
  function cutOut(id) {
    var fx = forward(), m = fx && magicEl(fx, id), worker = CFG().objectIsolatorWorker; if (!m || !m.src || !S.magicImg) return;
    if (!worker) { toast('TA_CONFIG.objectIsolatorWorker is missing.', 'err'); return; }
    S.cutBusy = id; render();
    var W0 = S.magicImg.width, H0 = S.magicImg.height, cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(m.src[2] * W0)); cv.height = Math.max(1, Math.round(m.src[3] * H0));
    cv.getContext('2d').drawImage(S.magicImg, m.src[0] * W0, m.src[1] * H0, cv.width, cv.height, 0, 0, cv.width, cv.height);
    fetchJson(worker, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ return_base64: true, image: cv.toDataURL('image/png'), box_prompts: [[0, 0, cv.width, cv.height]] }) })
      .then(function (r) {
        if (r.status === 504) throw new Error('the background remover took too long. Try again.');
        if (!r.ok || !r.j || r.j.ok !== true || !r.j.data) throw new Error((r.j && r.j.error) || ('HTTP ' + r.status));
        return new Promise(function (ok, bad) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { bad(new Error('the cut-out would not load.')); }; i.src = 'data:' + (r.j.media_type || 'image/png') + ';base64,' + r.j.data; });
      }).then(function (img) {
        var c2 = document.createElement('canvas'); c2.width = img.naturalWidth; c2.height = img.naturalHeight; c2.getContext('2d').drawImage(img, 0, 0);
        S.magicCuts = S.magicCuts || {}; S.magicCuts[id] = c2; S.cutBusy = null;
        allCards().forEach(function (y) { var q = magicEl(y, id); if (q) q.cut = true; }); repaintAll(); render(); toast('Cut out. It now sits on whatever is behind it.', 'ok');
      }).catch(function (e) { S.cutBusy = null; render(); toast('Cut out: ' + ((e && e.message) || 'failed.'), 'err'); });
  }
  function aiErr(m) { m = String(m || ''); var k = m.match(/"msg"\s*:\s*"([^"]+)"/); if (k) return k[1].replace(/^Value error,\s*/i, ''); return m.length > 160 ? m.slice(0, 157) + '\u2026' : m; }
  // ── v4.0.11 · FAITHFUL MAGIC RESIZE: the printed ad first; a spot is cleaned only when Jeff removes or moves what is on it ──
  // S.magicRaw: the source as printed (never changed) · S.magicImg: where lifted pieces are cut from (Improve sharpens it)
  // S.magicBase: the picture drawn behind everything, cleaned spot by spot · S.magicCleaned[id]: that piece's spot is cleaned
  function mBoxPx(m, cv) { var W = cv.width, H = cv.height, b = m.src || [m.x, m.y, m.w, m.h]; return { x: Math.round(b[0] * W), y: Math.round(b[1] * H), w: Math.max(1, Math.round(b[2] * W)), h: Math.max(1, Math.round(b[3] * H)) }; }
  function mRing(cv, r) {   // the colour round a box on the base, and how plain it is
    var g = cv.getContext('2d'), W = cv.width, H = cv.height, x0 = Math.max(0, r.x - CLEAN_RING - 1), y0 = Math.max(0, r.y - CLEAN_RING - 1), x1 = Math.min(W, r.x + r.w + CLEAN_RING + 1), y1 = Math.min(H, r.y + r.h + CLEAN_RING + 1), d;
    try { d = g.getImageData(x0, y0, x1 - x0, y1 - y0).data; } catch (e) { return null; }
    var R = [], G = [], B = [], ww = x1 - x0;
    for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) { if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) continue; var o = ((y - y0) * ww + (x - x0)) * 4; R.push(d[o]); G.push(d[o + 1]); B.push(d[o + 2]); }
    if (R.length < 8) return null;
    var med = function (a) { var s2 = a.slice().sort(function (p, q) { return p - q; }); return s2[s2.length >> 1]; }, c = [med(R), med(G), med(B)], flat = 0;
    for (var i = 0; i < R.length; i++) if (Math.abs(R[i] - c[0]) <= FLAT_TOL && Math.abs(G[i] - c[1]) <= FLAT_TOL && Math.abs(B[i] - c[2]) <= FLAT_TOL) flat++;
    return { c: c, flat: flat / R.length };
  }
  function aiFillRect(cv, r, done) {   // AI fill one rectangle of a canvas in place (FLUX.1 Fill through fluxgen)
    var W = cv.width, H = cv.height, pad = Math.max(48, Math.round(Math.max(r.w, r.h) * 0.5));
    var rx = Math.max(0, r.x - pad), ry = Math.max(0, r.y - pad), rw = Math.min(W, r.x + r.w + pad) - rx, rh = Math.min(H, r.y + r.h + pad) - ry;
    var need = function (lo, len, full) { var want = Math.min(CU_AI_MIN, full); if (len >= want) return [lo, len]; var nlo = Math.max(0, lo - Math.ceil((want - len) / 2)); if (nlo + want > full) nlo = full - want; return [nlo, want]; };
    var nx = need(rx, rw, W), ny = need(ry, rh, H); rx = nx[0]; rw = nx[1]; ry = ny[0]; rh = ny[1];
    var k = Math.min(CU_AI_MAX / Math.max(rw, rh), Math.max(1, CU_AI_MIN / Math.min(rw, rh))), sw = Math.max(CU_AI_MIN, Math.round(rw * k)), sh = Math.max(CU_AI_MIN, Math.round(rh * k));
    var ic = document.createElement('canvas'); ic.width = sw; ic.height = sh; ic.getContext('2d').drawImage(cv, rx, ry, rw, rh, 0, 0, sw, sh);
    var mc = document.createElement('canvas'); mc.width = sw; mc.height = sh; var mg = mc.getContext('2d'); mg.fillStyle = '#000'; mg.fillRect(0, 0, sw, sh); mg.fillStyle = '#fff'; mg.fillRect((r.x - rx) * sw / rw - 2, (r.y - ry) * sh / rh - 2, r.w * sw / rw + 4, r.h * sh / rh + 4);
    fetch(fluxUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'fill', image: ic.toDataURL('image/png'), mask: mc.toDataURL('image/png') }) })
      .then(function (q) { return q.json(); }).then(function (j) { if (!j || !j.url) throw new Error((j && j.error) || 'nothing came back.'); return loadImg(j.url); })
      .then(function (im) { if (!im) throw new Error('the filled picture would not load.'); var t = document.createElement('canvas'); t.width = rw; t.height = rh; var tg = t.getContext('2d'); tg.drawImage(im, 0, 0, rw, rh); cv.getContext('2d').drawImage(t, r.x - rx - 1, r.y - ry - 1, r.w + 2, r.h + 2, r.x - 1, r.y - 1, r.w + 2, r.h + 2); done(null); })
      .catch(function (e) { done(aiErr((e && e.message) || 'the fill service could not be reached.')); });
  }
  function cleanSpot(m, x) {   // clean one piece's spot on the base: the colour round it if plain · v4.4.0: never AI fill on its own
    if (x && x.sr && x.sr.magic && (x.sr.magic.flat || !mShown(x, 'mbg'))) return;   // a rebuilt ad (or no printed picture): nothing to clean
    S.magicCleaned = S.magicCleaned || {}; if (S.magicCleaned[m.id] || !S.magicBase || m.added) return; S.magicCleaned[m.id] = true;
    var cv = S.magicBase, r = mBoxPx(m, cv), p = Math.max(2, Math.min(CLEAN_PAD_MAX, Math.round(r.h * (m.k === 'text' ? CLEAN_PAD / Math.max(1, +m.lines || 1) : 0.02))));
    if (m.k === 'panel') p = 2;
    r = { x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p };
    var rg = mRing(cv, r), fx0 = forward(), onPic = fx0 && fx0.sr.magic ? fx0.sr.magic.els.some(function (q) { if (q.k !== 'image' || q.use || !q.src || q.id === m.id) return false; var a = mBoxPx({ src: q.src }, cv); return Math.min(r.x + r.w, a.x + a.w) - Math.max(r.x, a.x) > 2 && Math.min(r.y + r.h, a.y + a.h) - Math.max(r.y, a.y) > 2; }) : false;
    /* on plain ground only */ if (rg && rg.flat >= FLAT_SHARE && !onPic) { var g = cv.getContext('2d'); g.fillStyle = 'rgb(' + rg.c.join(',') + ')'; g.fillRect(r.x, r.y, r.w, r.h); S.baseVer = (S.baseVer || 0) + 1; return; }
    if (rg && rg.c) { var g2 = cv.getContext('2d'); g2.fillStyle = 'rgb(' + rg.c.join(',') + ')'; g2.fillRect(r.x, r.y, r.w, r.h); }   // v4.4.0: the colour around it; AI fill only from Clean up, as a choice
    S.baseVer = (S.baseVer || 0) + 1;
    toast('Patched the spot behind ' + magicName(forward(), m.id) + ' with the colour around it. For a picture, use Clean up on the ad (AI fill, which you see before you use it).', 'ok');
  }
  function mStyled(x, id) { var st = x.sr.style && x.sr.style[id]; if (st && Object.keys(st).some(function (k) { return k !== 'show'; })) return true; return !!(x.sr.sizes && x.sr.sizes[id] != null && x.sr.sizes[id] !== 1); }
  function mSync() {   // before any paint: whatever has been moved, changed or cleaned is lifted off the printed picture
    if (!S.ed) return; S.magicCleaned = S.magicCleaned || {};
    allCards().forEach(function (x) {
      if (!x.sr || !x.sr.magic) return; var els = x.sr.magic.els;
      var lift = function (m) { if (m.lifted || m.added) return; m.lifted = true; cleanSpot(m, x); if (m.k === 'panel') els.forEach(function (q) { if (q.panel === m.id && q.k === 'text') lift(q); }); };
      els.forEach(function (m) { if (m.k === 'text' && !m.live) { var st = x.sr.style && x.sr.style[m.id]; if (st && (st.font || st.color || st.weight || st.fill)) m.live = true; } });   // a new font or colour needs type
      els.forEach(function (m) { if (m.lifted || m.added) return; if (S.magicCleaned[m.id] || mStyled(x, m.id) || (m.k === 'text' && m.live)) lift(m); });
    });
  }
  function mRemoveIds(x, ids) {   // remove: hide it and clean its spot; a box's lines go live on the ground, a picture's own words go with it
    var els = x.sr.magic.els;
    ids.forEach(function (id) {
      if (id === 'mbg') { els.forEach(function (q) { if (mShown(x, q.id) && !q.added) { q.lifted = true; if (q.k === 'text') { q.live = true; q.color = null; } } }); pieceOf(x.sr, 'mbg').show = false; return; }
      var m = magicEl(x, id); if (!m) return; pieceOf(x.sr, id).show = false;
      if (m.k === 'panel') els.forEach(function (q) { if (q.k === 'text' && q.panel === id && mShown(x, q.id)) { q.live = true; if (!x.sr.magic.flat) q.color = null; q.lifted = true; cleanSpot(q, x); } });
      if (m.k === 'image' && !m.use) els.forEach(function (q) { if (q.k === 'text' && !q.panel && mShown(x, q.id) && !q.lifted) { var cx = q.x + q.w / 2, cy = q.y + q.h / 2; if (cx >= m.x && cx <= m.x + m.w && cy >= m.y && cy <= m.y + m.h) pieceOf(x.sr, q.id).show = false; } });
      cleanSpot(m, x);
    });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.1.0 · FAMILIES, SIMPLE TOOLS, ADD / DELETE, PROOFS
  // ══════════════════════════════════════════════════════════════
  // HC-P-SSB8-20 · proofs: at most PROOF_MAX sent per shape; PDF page Letter portrait, 40 pt margins; jsPDF 2.5.1 from cdnjs
  var CANVA_PAGE_MAX = 12;   // v4.13.0 · HC-P-AMS14b-4: pages read from one design (the words page aside)
  var CANVA_MORE_WORDS = { back: 'New pages from Canva: Check shows all {n} now. Choose Send or Hold again.', many: 'This design has {n} ad pages. At most {max} go on the sheet: the first {max} are marked Send.', full: 'At most {max} proofs go on the sheet. Hold one first.' };   // HC-P-AMS14b-3
  var PROOF_MAX = 4, PDF_LIB = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  // ── pictures an added piece can use: a string key per picture (recipes are JSON) ──
  var S_PIC = { n: 0, reg: {} };
  function picRegKey(p) { if (!p || !p.img) return ''; if (!p._ak) { p._ak = 'p' + (++S_PIC.n); } S_PIC.reg[p._ak] = p.img; return p._ak; }
  function allPics() { var out = [], seen = []; (S.pics || []).concat(S._poolPics || []).forEach(function (p) { if (p && p.img && seen.indexOf(p.img) < 0) { seen.push(p.img); out.push(p); } }); return out; }
  function addOf(x, id) { return x && x.sr && Array.isArray(x.sr.adds) ? x.sr.adds.filter(function (a) { return a.id === id; })[0] || null : null; }
  function addName(a) { if (a.kind === 'shape') return a.shape === 'circle' ? 'Circle' : a.shape === 'rounded' ? 'Rounded box' : 'Box'; return a.kind === 'logo' ? 'Logo (added)' : 'Photo \u00b7 ' + (a.label || 'added'); }
  function designOf(x) { var L = IxAdLayouts.LAYOUTS[x.sr.layout]; return IxAdLayouts.CONST.DESIGN[L.shape]; }
  function addPhoto(x, p) {
    var D = designOf(x), key = picRegKey(p); if (!key) return null;
    var iw = p.img.naturalWidth || p.img.width || 1, ih = p.img.naturalHeight || p.img.height || 1, h = D.h * 0.62, w = Math.min(D.w * 0.42, h * iw / ih);
    var a = { id: 'a' + Date.now() % 1000000, kind: 'photo', pic: key, picOrig: key, label: p.label || 'photo', crop: [0, 0, 1, 1], x: D.w - w - D.w * 0.04, y: (D.h - h) / 2, w: w, h: h, shape: 'rect', bw: 0, bc: '#FFFFFF' };
    x.sr.adds = (x.sr.adds || []).concat([a]); return a.id;
  }
  function logoImg() { var lg = S.input && S.input.logo; return lg ? (lg.main || lg.light) : null; }
  function logoBox(b) {   // v4.6.0: a logo box the shape of the logo file, as tall as asked, kept inside the ad (fractions)
    var im = logoImg(), SH = IxAdLayouts.shapes()[S.shape || 'banner']; if (!im || !SH) return Object.assign({}, b);
    var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height; if (!iw || !ih) return Object.assign({}, b);
    var h = b.h, w = h * SH.h * iw / (ih * SH.w); if (w > 0.6) { w = 0.6; h = w * SH.w * ih / (SH.h * iw); }
    return { x: b.x, y: b.y, w: w, h: h };
  }
  function addLogo(x) {
    var D = designOf(x), im = logoImg(), lh = D.h * 0.3, lw = im && (im.naturalWidth || im.width) ? Math.min(D.w * 0.6, lh * (im.naturalWidth || im.width) / (im.naturalHeight || im.height)) : D.w * 0.3;   // v4.6.0
    var a = { id: 'a' + Date.now() % 1000000, kind: 'logo', x: D.w * 0.04, y: D.h * 0.06, w: lw, h: lh, shape: 'rect', bw: 0, bc: '#FFFFFF' };
    x.sr.adds = (x.sr.adds || []).concat([a]); return a.id;
  }
  function addToolbarHTML(x, a) {
    var seg = function (act, cur, opts) { return opts.map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="' + act + '" data-k="' + a.id + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join(''); };
    var cols = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, arr) { return v && arr.indexOf(v) === i; }).slice(0, 6);
    if (!S.ed.aOrig || S.ed.aOrig.id !== a.id) S.ed.aOrig = { id: a.id, snap: addSnap(x, a.id), at: (x.sr.adds || []).indexOf(a) };   // v4.2.0: what cancel goes back to
    var changed = S.ed.aOrig.snap !== addSnap(x, a.id), shp = a.kind === 'shape';
    return '<span class="lab">' + esc(addName(a)) + '</span><span class="sep"></span>' +
      (a.kind === 'photo' ? seg('addShape', a.shape || 'rect', [['rect', 'Rectangle'], ['circle', 'Circle']]) + '<span class="sep"></span>' : '') +
      (shp ? seg('addShape', a.shape || 'box', [['box', 'Box'], ['rounded', 'Rounded'], ['circle', 'Circle']]) + '<span class="sep"></span><span class="lab">Fill</span><button type="button" class="sw none' + (!hex(a.fill) ? ' on' : '') + '" data-act="addFill" data-k="' + a.id + '" data-v="none" title="No fill">\u2205</button>' +
        cols.concat(['#FFFFFF']).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).map(function (c) { return '<button type="button" class="sw' + (hex(a.fill) === c ? ' on' : '') + '" style="background:' + c + ' !important" data-act="addFill" data-k="' + a.id + '" data-v="' + c + '" title="' + esc(colourWord(c)) + '"></button>'; }).join('') + '<span class="sep"></span>' : '') +
      '<span class="lab">Border</span>' + seg('addBorder', String(a.bw || 0), [['0', 'None'], ['3', 'Thin'], ['8', 'Thick']]) +
      (a.bw ? cols.concat(['#FFFFFF']).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).map(function (c) { return '<button type="button" class="sw' + (hex(a.bc) === c ? ' on' : '') + '" style="background:' + c + ' !important" data-act="addBorderCol" data-k="' + a.id + '" data-v="' + c + '"></button>'; }).join('') : '') +
      (a.kind === 'photo' ? '<span class="sep"></span><button type="button" data-act="addCrop" data-k="' + a.id + '" title="Cut away what you don\u2019t want to see">Crop\u2026</button>' : '') +
      '<span class="sep"></span>' + layerBtnsHTML(a.id) +
      '<span class="sep"></span><button type="button" data-act="delSel" title="Delete (or press Delete)">Delete</button>' +
      (changed ? '<button type="button" class="cx" data-act="addCancel" data-k="' + a.id + '" title="Back to how it was when you picked it">cancel</button>' : '');
  }
  function openCrop(x, a) {   // draw the part of the picture to show
    var img = S_PIC.reg[a.pic]; if (!img) { toast('That picture is no longer here.', 'err'); return; }
    var root = document.createElement('div'); root.className = 'am-cu';
    var src = img.src || (img.toDataURL ? img.toDataURL('image/png') : '');
    root.innerHTML = '<div class="am-cuw am-cropw" role="dialog" aria-label="Crop"><div class="am-cuh"><b>Crop</b><span class="am-light">Drag a box over the part to show' + (a.shape === 'circle' ? ' (hold Shift for a true circle)' : '') + '.</span><a href="#" class="am-up am-cux" data-cr="cancel">cancel</a></div>' +
      '<div class="am-cuv" style="display:flex;align-items:center;justify-content:center"><div class="am-cropbox"><img alt="" src="' + esc(src) + '"><div class="bx was" style="left:' + a.crop[0] * 100 + '%;top:' + a.crop[1] * 100 + '%;width:' + a.crop[2] * 100 + '%;height:' + a.crop[3] * 100 + '%"></div></div></div>' +
      '<div class="am-cuf"><a href="#" class="am-up" data-cr="whole">Show the whole picture</a><span style="flex:1"></span><a href="#" class="am-up" data-cr="cancel">cancel</a></div></div>';
    document.body.appendChild(root);
    var box = root.querySelector('.am-cropbox'), done = function () { root.remove(); };
    wireBoxDrawing(box, function (b) { pushHist(); var y = forward(), q = addOf(y, a.id); if (q) q.crop = [b.x, b.y, b.w, b.h]; if (q && q.shape === 'circle') { var D = designOf(y), iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, ar = (b.w * iw) / (b.h * ih); q.h = q.w / ar; } done(); repaint(y); }, { aspect: (img.naturalWidth || img.width) / (img.naturalHeight || img.height), round: a.shape === 'circle' });
    root.addEventListener('click', function (ev) { var t = ev.target.closest('[data-cr]'); if (!t) return; ev.preventDefault(); if (t.getAttribute('data-cr') === 'whole') { pushHist(); var y = forward(), q = addOf(y, a.id); if (q) q.crop = [0, 0, 1, 1]; repaint(y); } done(); render(); });
  }
  // ── families: the main ad and its variations; the main one's changes carry to every variation ──
  function famVars(p) { return allCards().filter(function (v) { return v.famOf === p.id; }); }
  function famDerive() {
    allCards().forEach(function (v) {
      if (!v.famOf) return; var p = itemById(v.famOf); if (!p) { delete v.famOf; return; }
      var sr = JSON.parse(JSON.stringify(p.sr)); if (v.vary && v.vary.bg) { sr.bg = v.vary.bg; if (sr.bg2) sr.bg2 = Object.assign({}, sr.bg2); }
      v.sr = sr; v.words = p.words; v.picRef = p.picRef; v.picImg = p.picImg;
    });
  }
  function famPaint(p) {   // paint the variations of the main one just painted
    var vs = famVars(p); if (!vs.length) return Promise.resolve();
    var chain = Promise.resolve();
    vs.forEach(function (v) { chain = chain.then(function () { usePicOf(v); S._wOverride = v.words || null; return layoutInput().then(function (input) { S._wOverride = null; return IxAdLayouts.paint(input, v.sr).then(function (pp) { v.paint = pp; }); }); }); });
    return chain.then(function () { usePicOf(p); drawFamily(); drawShelf(); });
  }
  function sendCount(shape) { return rowsToSave().filter(function (r) { return r.shape === shape && r.x.send !== false; }).length; }
  function setKept(y, on) { if (!y) return; y.kept = !!on; if (on && y.send === undefined) y.send = sendCount(cardShape(y)) < PROOF_MAX; if (on && y.send && sendCount(cardShape(y)) > PROOF_MAX) y.send = false; syncSavePick(); }
  function proofLetters() { var L = {}, n = { banner: 0, sidebar: 0 }; rowsToSave().forEach(function (r) { if (r.x.send === false) return; L[r.x.id] = String.fromCharCode(65 + n[r.shape]++); }); return L; }
  function famStripHTML(x) {
    if (!x) return '';
    if (x.famOf) x = itemById(x.famOf) || x;
    if (x.sr.magic) return '<div class="am-fam"><div class="am-famh"><b>Variations</b> <span class="am-light">Colour variations work on the concepts, not on Magic resize yet.</span></div></div>';
    var vs = famVars(x), pal = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 8), L = proofLetters();
    var proof = function (y) { return y.kept ? '<div class="am-pst"><button type="button" class="' + (y.send !== false ? 'on' : '') + '" data-act="proofSend" data-id="' + y.id + '" data-v="1">' + (y.send !== false ? 'Send' + (L[y.id] ? ' \u00b7 ' + L[y.id] : '') : 'Send') + '</button><button type="button" class="' + (y.send === false ? 'on hold' : '') + '" data-act="proofSend" data-id="' + y.id + '" data-v="0">Hold</button></div>' : '<button type="button" class="am-btn2 am-pin" data-act="keepItem" data-id="' + y.id + '">Add to proofs</button>'; };
    var tile = function (y, main) { return '<div class="am-ftile' + (main ? ' main' : '') + '"><div class="pic" data-famcv="' + y.id + '"></div><div class="nm">' + (main ? '<b>Main</b>' : '<i class="am-mdot" style="background:' + esc(y.vary && y.vary.bg || '#fff') + ' !important"></i>' + esc(colourWord(y.vary && y.vary.bg || '')) ) + '</div>' + proof(y) + (main ? '' : '<div class="acts"><a href="#" class="am-up" data-act="famDetach" data-id="' + y.id + '" title="Make it its own ad; it stops following the main one">Edit on its own</a><a href="#" class="am-up" data-act="famRemove" data-id="' + y.id + '">Remove</a></div>') + '</div>'; };
    return '<div class="am-fam"><div class="am-famh"><b>Variations</b> <span class="am-light">The same design in another background. Change the main one and every variation follows.</span></div><div class="am-famrow">' + tile(x, true) + vs.map(function (v) { return tile(v, false); }).join('') +
      '<div class="am-ftile add"><div class="am-lab">Add a variation in</div><div class="am-swrow">' + pal.map(function (h) { return '<button type="button" class="am-swb" style="background:' + h + ' !important" data-act="famVar" data-v="' + h + '" title="' + esc(colourWord(h)) + ' background"></button>'; }).join('') + '</div></div></div></div>';
  }
  function drawFamily() { document.querySelectorAll('#' + MOUNT_ID + ' [data-famcv]').forEach(function (el) { var y = itemById(+el.getAttribute('data-famcv')); el.innerHTML = ''; if (y && y.paint) el.appendChild(canvasView(y.paint.canvas, cardShape(y) === 'banner' ? 210 : 130)); }); }
  // ── the proofs shelf: every ad kept, across families, Send or Hold ──
  function shelfHTML() {
    var rows = rowsToSave(); if (!rows.length) return '';
    var L = proofLetters(), ns = rows.filter(function (r) { return r.x.send !== false; }).length;
    return '<div class="am-shelf"><div class="am-shelfh"><b>Proofs</b> <span class="am-light">' + ns + ' to send, ' + (rows.length - ns) + ' held \u00b7 all ' + rows.length + ' are saved as pending versions; only Send goes in the PDF (at most ' + PROOF_MAX + ' a shape)</span></div><div class="am-shelfrow">' +
      rows.map(function (r) { var y = r.x; return '<div class="am-stile' + (y.send === false ? ' held' : '') + '"><div class="pic" data-shcv="' + y.id + '"></div><div class="nm">' + (y.send === false ? 'Hold' : '<b>Proof ' + (L[y.id] || '') + '</b>') + ' \u00b7 ' + esc(shapeLabel(r.shape)) + '</div><div class="am-pst"><button type="button" class="' + (y.send !== false ? 'on' : '') + '" data-act="proofSend" data-id="' + y.id + '" data-v="1">Send</button><button type="button" class="' + (y.send === false ? 'on hold' : '') + '" data-act="proofSend" data-id="' + y.id + '" data-v="0">Hold</button><button type="button" title="Take it out of the proofs" data-act="unkeep" data-id="' + y.id + '">\u00d7</button></div></div>'; }).join('') + '</div></div>';
  }
  function drawShelf() { document.querySelectorAll('#' + MOUNT_ID + ' [data-shcv]').forEach(function (el) { var y = itemById(+el.getAttribute('data-shcv')); el.innerHTML = ''; if (y && y.paint) el.appendChild(canvasView(y.paint.canvas, cardShape(y) === 'banner' ? 150 : 96)); }); }
  // ── the simple tools: Background, Add, Delete, Words; everything else under More tools ──
  function simpleToolsHTML(x) {
    var e = S.ed, pal = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 9), bgNow = hex(x.sr.magic && x.sr.magic.flat ? x.sr.magic.bg : x.sr.bg) || '';
    var sec = function (t, body) { return '<div class="am-ssec"><div class="am-ssh">' + t + '</div>' + body + '</div>'; };
    var sel = e.piece, selName = sel ? (addOf(x, sel) ? addName(addOf(x, sel)) : x.sr.magic ? magicName(x, sel) : (PIECE_WORDS[sel] || sel)) : '';
    var pics = allPics(), adds = x.sr.magic ? [] : addable(x);
    return '<div class="am-simple">' + sizeRowHTML(x) + advHTML(x) +   // v4.3.0: What do you think? · v4.4.1: Size first when a line is picked
      (x.sr.magic && !x.sr.magic.flat ? '' : sec('Background', '<div class="am-swrow">' + pal.map(function (h) { return '<button type="button" class="am-swb' + (bgNow === h ? ' on' : '') + '" style="background:' + h + ' !important" data-act="bgColour" data-v="' + h + '" title="' + esc(colourWord(h)) + '"></button>'; }).join('') + '<input type="color" class="am-bgc" data-bgc value="' + (bgNow || '#ffffff') + '" title="Any colour"></div>')) +
      sec('Add', '<div class="am-addrow"><button type="button" class="am-btn2" data-act="addTray">+ Photo</button><button type="button" class="am-btn2" data-act="addLogoX">+ Logo</button><button type="button" class="am-btn2" data-act="addShapeX" data-v="box">+ Box</button><button type="button" class="am-btn2" data-act="addShapeX" data-v="rounded">+ Rounded box</button><button type="button" class="am-btn2" data-act="addShapeX" data-v="circle">+ Circle</button>' + adds.map(function (k) { return '<button type="button" class="am-btn2" data-act="addExtra" data-v="' + k + '">+ ' + esc(PIECE_WORDS[k] || k) + '</button>'; }).join('') + '</div>' +
        (e.addTray ? (pics.length ? '<div class="am-addtray">' + pics.map(function (p, i) { return '<button type="button" class="am-addpic" data-act="addPhotoX" data-v="' + i + '" title="' + esc(p.label || 'photo') + '"><span data-addcv="' + i + '"></span></button>'; }).join('') + '</div><div class="am-note">Click a photo to drop it in. Then pick Rectangle or Circle, a border, and Crop in its toolbar.</div>' : '<div class="am-note">No photos in this job yet. Add a source on Start (paste or upload the photo).</div>') : '')) +
      sec('Delete', sel ? '<button type="button" class="am-btn2" data-act="delSel">Delete ' + esc(selName) + '</button>' : '<div class="am-note">Click a piece on the ad, then Delete here (or press Delete).</div>') +
      sec('Words', x.sr.magic ? magicTilesHTML(x) : tilesHTML(x)) +   // v4.2.0: tiles
      '<button type="button" class="am-more" data-act="moreTools">' + (e.more ? 'Fewer tools \u25be' : 'More tools \u25b8') + '</button></div>';
  }
  function drawAddTray() { var pics = allPics(); document.querySelectorAll('#' + MOUNT_ID + ' [data-addcv]').forEach(function (el) { var p = pics[+el.getAttribute('data-addcv')]; if (!p) return; var c = p.img, im = document.createElement('img'); im.alt = ''; im.src = c.src || (c.toDataURL ? c.toDataURL('image/jpeg', 0.7) : ''); el.innerHTML = ''; el.appendChild(im); }); }
  // ══════════════════════════════════════════════════════════════
  //  v4.2.0 · CLEAN UP FIRST, WORDS AS TILES, SHAPES, LAYERS, FINAL CHECK
  // ══════════════════════════════════════════════════════════════
  function layoutLead() {   // the source Magic resize is cut from, when its layout was read
    var lead = S.pool && S.pool.lead && S.pool.lead.snap; if (!lead) { var r0 = (S.srcs || [])[0]; lead = r0 && r0.snap; }
    var L = lead && lead.read && lead.read.layout; return (L && L.elements && L.elements.length && (lead.srcCanvas || lead.verImg)) ? lead : null;
  }
  function cleanKey() { return srcsKey() + '|' + (S.shape || 'banner'); }
  function cleanChanged(x) { return !!(x && x.sr && x.sr.magic && (JSON.stringify(x.sr) !== JSON.stringify(x.sr0) || Object.keys(S.magicCleaned || {}).length || (S.magicImg && S.magicRaw && S.magicImg !== S.magicRaw))); }
  function openClean() {
    var shape = S.shape || 'banner';
    if (S.ed && !S.ed.clean) S.keptStash = keptItems().slice();   // what was kept on Pick comes back with the new concepts
    S.screen = 'clean'; S.cleanBusy = true; S.cleanErr = ''; render();
    layoutInput().then(function (input) {
      var sr = S.cleanSr ? JSON.parse(JSON.stringify(S.cleanSr)) : magicSr(shape);
      if (!sr) { S.cleanBusy = false; S.cleanReady = false; buildConcepts(); return; }
      var card = { id: 1, sr: sr, sr0: S.cleanSr0 ? JSON.parse(JSON.stringify(S.cleanSr0)) : JSON.parse(JSON.stringify(sr)), paint: null, label: 'The ad as printed', what: '', kept: false, mstep: S.cleanStep && S.cleanStep !== 'tune' ? S.cleanStep : 'remove' };
      S.cleanSr0 = JSON.parse(JSON.stringify(card.sr0));
      S.ed = { B: shape === 'banner' ? [card] : [], S: shape === 'sidebar' ? [card] : [], sel: shape, b: shape === 'banner' ? 0 : -1, s: shape === 'sidebar' ? 0 : -1, next: 2, piece: null, head: input.headlineSlot || 'headline', head0: input.headlineSlot || 'headline', w0: JSON.parse(JSON.stringify(S.words)), scope: 'one', palette: [], clean: true };
      mSync();   // a spot cleaned since (in Fine-tune) lifts its piece here too
      input.magicImg = S.magicImg; input.magicBase = S.magicBase; S.input = input;
      return IxAdLayouts.paint(input, sr).then(function (p) {
        card.paint = p; syncSavePick(); S.cleanReady = true; S.cleanKey = cleanKey(); S.cleanBusy = false; if (S.screen === 'clean') render();
      });
    }).catch(function (e) { S.cleanBusy = false; S.cleanErr = (e && e.message) || 'The ad could not be laid out.'; render(); });
  }
  function cleanReset() {   // cancel: back to the printed ad, nothing taken out
    if (S.magicRaw) { S.magicImg = S.magicRaw; var bs = document.createElement('canvas'); bs.width = S.magicRaw.width; bs.height = S.magicRaw.height; bs.getContext('2d').drawImage(S.magicRaw, 0, 0); S.magicBase = bs; }
    S.magicCleaned = {}; S.magicCuts = null; S.cleanSr = null; S.cleanSr0 = null; S.cleanStep = null; S.cleanOut = null; S.cleanTouched = false;
    var x = forward(), sr = magicSr(S.shape || 'banner'); if (x && sr) { x.sr = sr; x.sr0 = JSON.parse(JSON.stringify(sr)); x.mstep = 'remove'; S.ed.hist = []; S.ed.fut = []; S.ed.piece = null; repaint(x); }
    render();
  }
  function waitClean() { return new Promise(function (ok) { var t0 = Date.now(); (function poll() { if (!S.cleaning || Date.now() - t0 > 90000) ok(); else setTimeout(poll, 400); })(); }); }
  function tileNorm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function cleanOutcome(sr) {   // what Clean up took out: lines (as normal text) and pictures (their place in the source)
    var els = sr.magic.els, shownM = function (id) { var st = sr.style && sr.style[id]; return !(st && st.show === false); };
    var gone = els.filter(function (m) { return m.k === 'text' && (!shownM(m.id) || (m.inPic && m.cleared)); }).map(function (m) { return tileNorm(m.txt); }).filter(Boolean);
    var kept = els.filter(function (m) { return m.k === 'text' && shownM(m.id) && !(m.inPic && m.cleared); }).map(function (m) { return tileNorm(m.txt); }).filter(Boolean);
    var pics = els.filter(function (m) { return m.k === 'image' && !m.use && !shownM(m.id) && Array.isArray(m.src); }).map(function (m) { return m.src; });
    return { gone: gone, kept: kept, picsGone: pics };
  }
  function lineGone(t) {   // a line Clean up took out (and did not keep elsewhere)
    var o = S.cleanOut, k = tileNorm(t); if (!o || !k) return false;
    var hit = function (list) { return list.some(function (g) { return g === k || (k.length >= 6 && g.indexOf(k) > -1); }); };
    return hit(o.gone) && !hit(o.kept);
  }
  function iou(a, b) { var x0 = Math.max(a[0], b[0]), y0 = Math.max(a[1], b[1]), x1 = Math.min(a[0] + a[2], b[0] + b[2]), y1 = Math.min(a[1] + a[3], b[1] + b[3]); if (x1 <= x0 || y1 <= y0) return 0; var i = (x1 - x0) * (y1 - y0); return i / (a[2] * a[3] + b[2] * b[3] - i); }
  function picGone(p) { return !!(S.cleanOut && p && Array.isArray(p.bbox) && S.cleanOut.picsGone.some(function (src) { return iou(src, p.bbox) > 0.4; })); }
  var CLEAN_CUTS = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  function cleanImgOf(p) {   // a picture cut from the source again, from the cleaned copy, once Clean up has changed it
    if (!p || !p.img) return null;
    if (!S.cleanTouched || !S.cleanSr || !S.magicBase || !S.magicRaw || !CLEAN_CUTS || !Array.isArray(p.bbox)) return p.img;
    var iw = p.img.naturalWidth || p.img.width || 0, ih = p.img.naturalHeight || p.img.height || 0;
    if (Math.abs(iw - Math.round(S.magicRaw.width * p.bbox[2])) > 2 || Math.abs(ih - Math.round(S.magicRaw.height * p.bbox[3])) > 2) return p.img;   // cut from another source
    var c = CLEAN_CUTS.get(p.img); if (c && c.stamp === S.cleanStamp) return c.cv;
    var cv = subCanvas(S.magicBase, p.bbox, 0); CLEAN_CUTS.set(p.img, { stamp: S.cleanStamp, cv: cv }); return cv;
  }
  function cleanGo() {
    var x = forward();
    if (!x || !x.sr.magic) { buildConcepts(); return; }
    S.cleanSr = JSON.parse(JSON.stringify(x.sr)); S.cleanSr0 = JSON.parse(JSON.stringify(x.sr0)); S.cleanStep = x.mstep;
    S.cleanTouched = cleanChanged(x); S.cleanOut = cleanOutcome(x.sr);
    if (S.cleaning) { toast('Finishing the clean up first (AI fill)\u2026', 'ok'); S.cleanWait = true; render(); }
    waitClean().then(function () { S.cleanWait = false; S.cleanStamp = (S.cleanStamp || 0) + 1; tilesAfterClean(); buildConcepts(); });
  }
  function buildConcepts() {
    var keepObjs = S.keptStash || []; S.keptStash = null;
    S.screen = 'pick'; S.ed = null; S.drafts = null; render();
    makeDrafts().then(function () { if (S.screen === 'pick') { if (S.drafts) { initMake(); if (keepObjs.length) { var sh0 = S.shape || 'banner', arr0 = sh0 === 'banner' ? S.ed.B : S.ed.S; keepObjs.forEach(function (k) { k.id = S.ed.next++; k.kept = true; arr0.unshift(k); }); syncSavePick(); } } render(); } });
  }
  function vClean() {
    var shape = S.shape || 'banner';
    if (S.cleanBusy || !S.ed || !S.ed.clean || S.cleanErr) {
      shell(colh('Clean up \u00b7 ' + shapeLabel(shape)) + (S.cleanErr ? '<div class="am-err">' + esc(S.cleanErr) + '</div>' : '<div class="am-prog"><b>Laying out the ad as printed</b><div class="am-note">Every piece the reader found, ready to take out or keep.</div><div class="bar"><i></i></div></div>'),
        barHTML('', ghost('back', W.back) + (S.cleanErr ? btn('cleanSkip', 'Make concepts without it', 'primary') : '')), { right: null });
      return;
    }
    var x = forward(); if (!x) return; if (!x.mstep || x.mstep === 'tune') x.mstep = 'remove';
    var ch = cleanChanged(x), dims = shape === 'banner' ? '700 \u00d7 235' : '480 \u00d7 400';
    var stage = '<div class="am-fwd"><div class="am-fwdacts"><span class="nm"><b>The ad as printed</b> \u00b7 ' + dims + ' at 100% \u00b7 click a piece to take it out, move it or clean behind it</span></div>' +
      '<div class="am-stage"><div class="am-shapebox edit" data-shape="' + shape + '" id="am-st"></div></div>' + phoneBoxHTML() + '<div class="am-card am-ckcard" id="am-checks"></div></div>';
    var mid = '<div class="am-colh">Clean up \u00b7 optional<span>Take out what you don\u2019t want. Every concept is made only from what you keep.</span></div>' + stage;
    var panel = mStepBar(x) + histBar() + (x.mstep === 'add' ? magicAddHTML(x) : magicRemoveHTML(x));
    shell(mid, barHTML(S.cleanWait ? 'Finishing the clean up (AI fill)\u2026' : ch ? '<b>Changed</b> \u00b7 the concepts will use what you kept' : 'Nothing taken out \u00b7 this step is optional',
      ghost('back', W.back) + (ch ? revert('cleanCancel').replace('>cancel<', '>cancel \u00b7 back to the printed ad<') : '') + btn('cleanGo', ch ? 'Make concepts from this' : 'Skip \u00b7 make concepts from the ad as printed', 'primary', !!S.cleanWait)),
      { right: colh('Clean up') + panel });
    drawStage();
  }
  // ── the phone preview ──
  function phoneBoxHTML() { return '<div class="am-phonebox"><div class="am-phoneh">On a phone <span>' + PHONE_W + ' px wide, as most phones show the newsletter</span></div><div class="am-phonepic" id="am-phone"></div><div class="am-phonenote" id="am-phonenote"></div></div>'; }
  function phoneScale(x) { var cv = x && x.paint && x.paint.canvas, ps = (IxAdLayouts.CONST && IxAdLayouts.CONST.PAINT_SCALE) || 1; return PHONE_W / (cv ? cv.width / ps : 700); }
  function pieceWord(x, key) { var a = addOf(x, key); if (a) return addName(a); if (x.sr.magic && magicEl(x, key)) return magicName(x, key); return PIECE_WORDS[key] || key; }
  function smallOnPhone(x) { var k = phoneScale(x), fit = (x.paint && x.paint.fit) || {}, out = []; Object.keys(fit).forEach(function (key) { var f = fit[key]; if (!f || !f.size) return; if (x.sr.style && x.sr.style[key] && x.sr.style[key].show === false) return; var px = f.size * k; if (px < PHONE_MIN_PX) out.push({ key: key, px: px }); }); return out; }
  function drawPhone(x) {
    var sr0 = document.querySelector('#' + MOUNT_ID + ' .am-sizerow'); if (sr0 && x && x.paint) { var nh = sizeRowHTML(x); if (nh) sr0.outerHTML = nh; }   // v4.4.1: the size row follows the repaint
    var el = document.getElementById('am-phone'); if (!el || !x || !x.paint) return;
    el.innerHTML = ''; el.appendChild(canvasView(x.paint.canvas, PHONE_W));
    var n = document.getElementById('am-phonenote'), sm = smallOnPhone(x);   // v4.4.1: each one a button
    if (n) n.innerHTML = sm.length ? '<div class="am-phwarn"><span class="am-flag warn" style="background:#FBF3DF !important">Small on a phone</span>' + sm.map(function (q) { return '<button type="button" class="am-phq' + (S.ed && S.ed.piece === q.key ? ' on' : '') + '" data-act="phoneSel" data-k="' + esc(q.key) + '" title="Select it on the ad, with its size tool">' + esc(pieceWord(x, q.key)) + ' <b>' + (Math.round(q.px * 10) / 10) + ' px</b></button>'; }).join('') + '<button type="button" class="am-btn2" data-act="phoneFixAll">Make all readable (' + PHONE_MIN_PX + ' px)</button></div>' : '<span class="am-light">Every line is at least ' + PHONE_MIN_PX + ' px on a phone.</span>';
  }
  function phoneTo(x, key) {   // the size that makes this piece PHONE_MIN_PX on a phone
    var f = x.paint && x.paint.fit && x.paint.fit[key]; if (!f || !f.size) return false;
    var px = f.size * phoneScale(x); if (px >= PHONE_MIN_PX) return false;
    if (fixedMode(x) && magicEl(x, key)) { var stp9 = pieceOf(x.sr, key), kt9 = tbKt(x); stp9.px = Math.ceil((f.size / kt9) * (PHONE_MIN_PX / px) * 1.03 * 10) / 10; return true; }   // f.size is the ad's px; px design   // v4.7.0: an exact size
    var kk = styleKey(x, key); x.sr.sizes = x.sr.sizes || {}; var cur = x.sr.sizes[kk] != null ? x.sr.sizes[kk] : 1;
    x.sr.sizes[kk] = clamp(Math.round(cur * (PHONE_MIN_PX / px) * 1.08 * 100) / 100, IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX); return true;
  }
  function sizeRowHTML(x) {   // v4.4.1: the selected line's size, at the top of the tools · v4.7.0: the fixed toolbar has it
    if (fixedMode(x)) return '';
    var key = S.ed && S.ed.piece, f = key && x.paint && x.paint.fit && x.paint.fit[key]; if (!f || !f.size) return '';
    var px = Math.round(f.size * phoneScale(x) * 10) / 10, small = px < PHONE_MIN_PX, kk = styleKey(x, key), sz = (x.sr.sizes || {})[kk];
    var stuck = small && sz != null && sz >= IxAdLayouts.CONST.SIZE_FREE_MAX - 0.01;
    return '<div class="am-ssec am-sizerow"><div class="am-ssh">Size \u00b7 ' + esc(pieceWord(x, key)) + '</div><div class="am-szline"><button type="button" class="am-btn2" data-act="pSize" data-v="-0.1" title="Smaller">A\u2212</button><span class="am-szpx' + (small ? ' warn' : '') + '">' + px + ' px on a phone</span><button type="button" class="am-btn2" data-act="pSize" data-v="0.1" title="Bigger">A+</button>' +
      (small ? '<button type="button" class="am-btn2 dark" data-act="phoneFix" data-k="' + esc(key) + '">Make it ' + PHONE_MIN_PX + ' px</button>' : '') + '</div>' +
      (small && sz != null && sz > 1 ? '<div class="am-note">' + (stuck ? 'As big as it goes. ' : '') + 'If it stops growing, its box is full: drag the box\u2019s corner on the ad to make it bigger.</div>' : '') + '</div>';
  }
  // ── Words as tiles ──
  var TILE_FONTS_ON = false;
  function ensureTileFonts() { if (TILE_FONTS_ON) return; TILE_FONTS_ON = true; try { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = TILE_FONTS; document.head.appendChild(l); } catch (e) { /* the tiles fall back to the page's fonts */ } }
  function roleWord(r) { for (var i = 0; i < TILE_ROLES.length; i++) if (TILE_ROLES[i][0] === r) return TILE_ROLES[i][1]; return r; }
  function readLines() {
    var out = (S.srcs || []).reduce(function (acc, r) { var L = r.snap && r.snap.read && r.snap.read.layout; (L && L.elements || []).forEach(function (el) { if (el.kind === 'text' && el.text) acc.push(el.text); }); return acc; }, []);
    try { out = out.concat(poolLines()); } catch (e) { /* no pool yet */ }
    var c = cust() || {}; [c.phone, c.website, c.email].forEach(function (v) { if (v) out.push(v); });
    return out;
  }
  function tileById(id) { return (S.tiles || []).filter(function (t) { return t.id === id; })[0] || null; }
  function buildTiles() {
    if (S.tiles && S.tilesKey === srcsKey()) return S.tiles;
    var tiles = [], n = 0;
    var add = function (text, role) {
      text = String(text || '').trim(); var k = tileNorm(text); if (!k) return null;
      var dup = tiles.filter(function (t) { return tileNorm(t.text) === k; })[0];
      if (dup) { if (role !== 'none' && dup.role === 'none') { dup.role = dup.role0 = role; } return dup; }
      if (role === 'none' && tiles.some(function (t) { var tk = tileNorm(t.text); return tk.length > k.length && tk.indexOf(k) > -1; })) return null;   // already inside a longer line
      var t = { id: 't' + (++n), text: text, role: role, role0: role, last: role === 'none' ? '' : role, bump: null }; tiles.push(t); return t;
    };
    SLOTS.forEach(function (sl) { var v = S.words[sl[0]]; if (!v) return; if (sl[0] === 'supporting') String(v).split('\n').forEach(function (l) { add(l, 'supporting'); }); else add(v, sl[0]); });
    readLines().forEach(function (l) { add(l, 'none'); });
    S.tiles = tiles; S.tilesKey = srcsKey(); return tiles;
  }
  function tilesAfterClean() {   // lines taken out in Clean up start out of the concepts (still a tile, still a click away)
    buildTiles();
    S.tiles.forEach(function (t) {
      var g = lineGone(t.text);
      if (g && t.role !== 'none') { t.preClean = t.role; t.role = t.role0 = 'none'; t.last = t.preClean; t.cleanGone = true; }
      else if (g) t.cleanGone = true;   // already out: still say where it went
      else if (!g && t.cleanGone) { t.role = t.role0 = (t.preClean && (TILE_MULTI[t.preClean] || !S.tiles.some(function (q) { return q !== t && q.role === t.preClean; }))) ? t.preClean : 'none'; t.cleanGone = false; }
    });
    applyTiles(true);
  }
  function syncTiles() {   // a line edited under More tools · Wording shows on its tile
    if (!S.tiles) return;
    SLOTS.forEach(function (sl) {
      var k = sl[0], v = S.words[k] || '';
      if (k === 'supporting') { var lines = v.split('\n').map(function (l) { return l.trim(); }).filter(Boolean), sup = S.tiles.filter(function (t) { return t.role === 'supporting'; });
        lines.forEach(function (l, i) { if (sup[i]) { if (sup[i].text !== l) sup[i].text = l; } else S.tiles.push({ id: 't' + (S.tiles.length + 1) + '_' + i, text: l, role: 'supporting', role0: 'none', last: 'supporting', bump: null }); });
        return; }
      var t = S.tiles.filter(function (q) { return q.role === k; })[0];
      if (v && t && t.text !== v) t.text = v; else if (v && !t) S.tiles.push({ id: 't' + (S.tiles.length + 1) + k, text: v, role: k, role0: 'none', last: k, bump: null });
    });
  }
  function tileWords() { var w = {}; (S.tiles || []).forEach(function (t) { if (t.role === 'none') return; if (t.role === 'supporting') w.supporting = (w.supporting ? w.supporting + '\n' : '') + t.text; else w[t.role] = t.text; }); return w; }
  function applyTiles(quiet) {
    var w = tileWords(); SLOTS.forEach(function (sl) { S.words[sl[0]] = w[sl[0]] || ''; });
    if (S.ed && !S.ed.clean) {
      S.ed.head = 'headline';   // a tile set as Headline leads the ad
      var x = forward();
      if (x && !x.sr.magic) {
        if (x.words) SLOTS.forEach(function (sl) { x.words[sl[0]] = w[sl[0]] || ''; });   // a concept with its own words follows the tiles
        Object.keys(w).forEach(function (k) { if ((IxAdLayouts.CONST.EXTRA_SLOTS || []).indexOf(k) > -1 && isExtra(x, k)) { var st = pieceOf(x.sr, k); st.show = true; } });
      }
    }
    if (!quiet) { var fx = S.ed && forward(); if (fx) repaint(fx); }
  }
  function setTileRole(t, r) {
    if (!t || t.role === r) return;
    if (r !== 'none' && !TILE_MULTI[r]) S.tiles.forEach(function (u) { if (u !== t && u.role === r) { u.bump = { was: r, by: t.id, byWas: t.role }; if (u.role !== 'none') u.last = u.role; u.role = 'none'; } });   // one line a role: the old one comes off
    if (t.role !== 'none') t.last = t.role;
    t.role = r; if (r !== 'none') t.bump = null;
  }
  function roleFree(r, but) { return TILE_MULTI[r] || !S.tiles.some(function (q) { return q !== but && q.role === r; }); }
  function tilePutBack(u) {   // undo the swap: the bumped line takes its role back; the line that took it goes back to what it was
    var b = u && u.bump; if (!b) return;
    var t = tileById(b.by); if (t && t.role === b.was) t.role = b.byWas && b.byWas !== b.was && roleFree(b.byWas, t) ? b.byWas : 'none';
    setTileRole(u, b.was); u.bump = null;
  }
  function tileCancel(t, depth) {
    depth = depth || 0; var r0 = t.role0; t.bump = null;
    if (r0 !== 'none' && !TILE_MULTI[r0]) S.tiles.forEach(function (q) { if (q !== t && q.role === r0) { if (depth < 4 && q.role0 !== q.role) tileCancel(q, depth + 1); else { q.bump = { was: r0, by: t.id, byWas: t.role }; q.role = 'none'; } } });
    var was = t.role; t.role = r0;
    S.tiles.forEach(function (u) { if (u.bump && u.bump.by === t.id && u.bump.was === was && roleFree(was, u) && u.role0 === was) { u.role = was; u.bump = null; } });
  }
  function layoutPlaces(x) {   // the roles this concept has a place for
    var L = IxAdLayouts.LAYOUTS[x.sr.layout] || {}, has = { none: 1 };
    (L.els || []).forEach(function (el) { if (el.k === 'text') has[el.slot] = 1; if (el.k === 'button') has.button = 1; });
    if (has.headline) has.headline2 = has.headline2 || ((IxAdLayouts.CONST.EXTRA_SLOTS || []).indexOf('headline2') > -1);
    (IxAdLayouts.CONST.EXTRA_SLOTS || []).forEach(function (k) { has[k] = 1; });
    return has;
  }
  function tilesHTML(x) {
    ensureTileFonts(); buildTiles(); syncTiles();
    var tiles = S.tiles, any = tiles.some(function (t) { return t.role !== t.role0; }), places = layoutPlaces(x);
    return '<div class="am-tnote">Every line from the ad. Tap a tile to put it in or take it out; its role sets the look.' + (any ? ' <a href="#" class="am-up" data-act="tilesCancel">cancel all</a>' : '') + '</div><div class="am-tiles">' +
      tiles.map(function (t) {
        var on = t.role !== 'none', ch = t.role !== t.role0, bumped = !!(t.bump && !on), r = on ? t.role : (t.bump ? t.bump.was : t.last || '');
        var hd = r === 'headline' || r === 'headline2' || r === 'business';
        var opts = TILE_ROLES.map(function (q) { return '<option value="' + q[0] + '"' + (t.role === q[0] ? ' selected' : '') + '>' + q[1] + '</option>'; }).join('');
        return '<div class="am-tile' + (on ? '' : ' out') + (ch ? ' chg' : '') + (bumped ? ' bumped' : '') + '">' +
          '<button type="button" class="tx' + (hd ? ' hd' : '') + (r === 'button' ? ' cta' : '') + '" data-act="tileToggle" data-k="' + t.id + '" title="' + (on ? 'Take it out of the ad' : 'Put it in the ad') + '">' + esc(t.text) + '</button>' +
          (bumped ? '<div class="bmp">Was the ' + esc(roleWord(t.bump.was)) + ' \u00b7 <a href="#" class="am-up" data-act="tilePutBack" data-k="' + t.id + '">Put back</a></div>' : '') +
          (!on && t.cleanGone && !bumped ? '<div class="gone">Taken out in Clean up</div>' : '') +
          (on && !places[t.role] ? '<div class="gone">This design has no place for a ' + esc(roleWord(t.role).toLowerCase()) + '</div>' : '') +
          '<div class="ft"><select class="am-tsel' + (ch ? ' am-dirty' : '') + '" data-tile="' + t.id + '" aria-label="Role of this line">' + opts + '</select><span class="st">' + (on ? 'In the ad' : 'Not in the ad') + '</span></div>' +
          (ch ? '<a href="#" class="am-up am-tcx" data-act="tileCancel" data-k="' + t.id + '">cancel</a>' : '') + '</div>';
      }).join('') + '</div>';
  }
  function magicTilesHTML(x) {   // a re-fitted ad: its own lines on or off, and every other line the reader found
    ensureTileFonts();
    var els = x.sr.magic.els.filter(function (m) { return m.k === 'text'; }), seen = {}, rows = [];
    els.forEach(function (m) { var k = tileNorm(m.txt); if (!k || seen[k]) return; seen[k] = 1; rows.push({ text: m.txt, id: m.id, on: mShown(x, m.id) && !(m.inPic && m.cleared), m: m }); });
    readLines().forEach(function (l) { var k = tileNorm(l); if (!k || seen[k]) return; if (Object.keys(seen).some(function (s) { return s.length > k.length && s.indexOf(k) > -1; })) return; seen[k] = 1; rows.push({ text: l, id: null, on: false }); });
    return '<div class="am-tnote">Every line from the ad. Tap a tile to put it on the ad or take it off. A new line goes into the box you have selected.</div><div class="am-tiles">' + rows.map(function (r) {
      var act = r.on ? (r.m.inPic ? 'data-act="mClear" data-k="' + r.id + '"' : 'data-act="mRemove" data-k="' + r.id + '"') : (r.id && !(r.m.inPic && r.m.cleared) ? 'data-act="mBack" data-k="' + r.id + '"' : 'data-act="mAddLine" data-v="' + esc(r.text) + '"');
      var hd = r.m && /head/i.test(String(r.m.role || ''));
      return '<div class="am-tile' + (r.on ? '' : ' out') + '"><button type="button" class="tx' + (hd ? ' hd' : '') + '" ' + act + ' title="' + (r.on ? 'Take it off the ad' : 'Put it on the ad') + '">' + esc(r.text) + '</button><div class="ft"><span class="st">' + (r.on ? (r.m.inPic ? 'In the picture' : 'On the ad') : 'Not on the ad') + '</span></div></div>';
    }).join('') + '</div>';
  }
  // ── shapes and layers ──
  function addShapePiece(x, kind) {
    var D = designOf(x), s = Math.min(D.w, D.h) * 0.42, w = kind === 'circle' ? s : s * 1.5, h = s, cl = colours();   // HC-P-SSB8-24
    var a = { id: 'a' + Date.now() % 1000000, kind: 'shape', shape: kind, fill: kind === 'circle' ? 'none' : (hex(cl.accent) || hex(cl.main) || '#E6E2D8'), bw: kind === 'circle' ? 3 : 0, bc: hex(cl.main) || INK, x: (D.w - w) / 2, y: (D.h - h) / 2, w: w, h: h };
    x.sr.adds = (x.sr.adds || []).concat([a]); return a.id;
  }
  function layerMove(x, id, how) {
    if (fixedMode(x)) return zMove(x, id, how);   // v4.10.2
    var a = addOf(x, id);
    if (a) {
      var adds = x.sr.adds, seq = adds.filter(function (q) { return q.back; }).map(function (q) { return q.id; }).concat(['__L'], adds.filter(function (q) { return !q.back; }).map(function (q) { return q.id; }));
      var i = seq.indexOf(id); seq.splice(i, 1); var j = how === 'front' ? seq.length : how === 'bottom' ? 0 : how === 'fwd' ? Math.min(seq.length, i + 1) : Math.max(0, i - 1); seq.splice(j, 0, id);
      var li = seq.indexOf('__L'), byId = {}; adds.forEach(function (q) { byId[q.id] = q; });
      x.sr.adds = seq.filter(function (k) { return k !== '__L'; }).map(function (k) { var q = byId[k]; if (seq.indexOf(k) < li) q.back = true; else delete q.back; return q; });
      return true;
    }
    var m = magicEl(x, id); if (!m) return false;
    var els = x.sr.magic.els, i2 = els.indexOf(m); els.splice(i2, 1); var j2 = how === 'front' ? els.length : how === 'bottom' ? 0 : how === 'fwd' ? Math.min(els.length, i2 + 1) : Math.max(0, i2 - 1); els.splice(j2, 0, m);
    if (!m.lifted && !m.added) pieceOf(x.sr, id).layer = 1;   // moving it in the stack lifts it off the printed picture
    return true;
  }
  function layerBtnsHTML(key) { return '<span class="lab">Layer</span>' + [['front', 'To front'], ['fwd', 'Forward'], ['back', 'Back'], ['bottom', 'To back']].map(function (o) { return '<button type="button" data-act="layer" data-k="' + key + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join(''); }
  function addSnap(x, id) { var a = addOf(x, id); return a ? JSON.stringify({ a: a, st: (x.sr.style || {})[id] || null, sz: (x.sr.sizes || {})[id] == null ? null : x.sr.sizes[id] }) : ''; }
  // ── Final check ──
  function finalFlags(x, ri) {
    var out = [], c = cust() || {}, ig = (S.fc && S.fc.ignored) || {}, k0 = 'r' + (x.id || ri) + ':';
    smallOnPhone(x).forEach(function (q) { out.push({ id: 'phone-' + q.key, level: 'warn', text: pieceWord(x, q.key) + ' is about ' + (Math.round(q.px * 10) / 10) + ' px on a phone (under ' + PHONE_MIN_PX + ')', fix: { kind: 'size', key: q.key, by: PHONE_MIN_PX / q.px } }); });
    ((x.paint && x.paint.checks) || []).forEach(function (cq) { if (/^contrast-/.test(cq.id)) out.push({ id: cq.id, level: 'warn', text: cq.text, fix: /your colour/.test(cq.text) ? { kind: 'autoColour', key: cq.id.slice(9) } : null }); else if (/^fit-/.test(cq.id)) out.push({ id: cq.id, level: 'bad', text: cq.text + ' \u00b7 give it a wider box or fewer words in Fine-tune', fix: null }); });
    var phoneRe = /\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}/;
    if (x.sr.magic) {
      x.sr.magic.els.forEach(function (m) { if (m.k !== 'text' || !mShown(x, m.id)) return; var mm = String(m.txt || '').match(phoneRe); if (mm && c.phone && normPhone(mm[0]) !== normPhone(c.phone)) out.push({ id: 'contact-' + m.id, level: 'warn', text: 'Phone ' + mm[0] + ' on the ad differs from the customer record (' + c.phone + ')', fix: { kind: 'mtext', key: m.id, find: mm[0], v: c.phone } }); });
    } else {
      if (S.words.phone && c.phone && normPhone(S.words.phone) !== normPhone(c.phone)) out.push({ id: 'contact-phone', level: 'warn', text: 'Phone ' + S.words.phone + ' differs from the customer record (' + c.phone + ')', fix: { kind: 'word', key: 'phone', v: c.phone } });
      if (S.words.website && c.website && normWeb(S.words.website) !== normWeb(c.website)) out.push({ id: 'contact-website', level: 'warn', text: 'Website ' + S.words.website + ' differs from the customer record (' + c.website + ')', fix: { kind: 'word', key: 'website', v: c.website } });
    }
    ((S.fc && S.fc.ai && S.fc.ai[ri]) || []).forEach(function (q, qi) { out.push({ id: 'ai-' + qi, level: 'warn', ai: true, text: q.text, fix: q.find && q.replace && q.find !== q.replace ? { kind: 'replace', find: q.find, v: q.replace } : null }); });
    return out.filter(function (f) { return !ig[k0 + f.id]; }).map(function (f) { f.key0 = k0 + f.id; return f; });
  }
  function paintOne(x) { usePicOf(x); S._wOverride = x.words || null; return layoutInput().then(function (inp) { S._wOverride = null; return IxAdLayouts.paint(inp, x.sr); }).then(function (p) { x.paint = p; }).catch(function (e) { S._wOverride = null; toast(e.message, 'err'); }); }
  function applyFix(x, f) {
    var fx = f.fix; if (!fx) return Promise.resolve();
    if (fx.kind === 'size') { var kk = x.sr.magic ? fx.key : styleKey(x, fx.key); x.sr.sizes = x.sr.sizes || {}; var cur = x.sr.sizes[kk] != null ? x.sr.sizes[kk] : 1; x.sr.sizes[kk] = Math.min(IxAdLayouts.CONST.SIZE_MAX || 3, Math.round(cur * fx.by * 1.05 * 100) / 100); }
    else if (fx.kind === 'autoColour') { var st = x.sr.style && x.sr.style[styleKey(x, fx.key)]; if (st) { delete st.color; tidy(x.sr, styleKey(x, fx.key)); } }
    else if (fx.kind === 'word') { S.words[fx.key] = fx.v; if (x.words) x.words[fx.key] = fx.v; }
    else if (fx.kind === 'mtext') { var m = magicEl(x, fx.key); if (m) { m.txt = String(m.txt).replace(fx.find, fx.v); m.live = true; var mw = m.w; m.w = Math.min(1 - m.x, m.w * 1.35); m.x = Math.max(0, m.x - (m.w - mw) / 2); var mh = m.h; m.h = Math.min(1 - m.y, m.h * 1.45); m.y = Math.max(0, m.y - (m.h - mh) / 2); } }   // typed now (the snapped box hugs the ink, so the type needs a taller line), so it gets the room the printed pixels did not need
    else if (fx.kind === 'replace') {
      var done = false;
      if (x.sr.magic) x.sr.magic.els.forEach(function (m) { if (!done && m.k === 'text' && String(m.txt || '').indexOf(fx.find) > -1) { m.txt = String(m.txt).replace(fx.find, fx.v); m.live = true; done = true; } });
      else SLOTS.forEach(function (sl) { var src = x.words || S.words; if (!done && String(src[sl[0]] || '').indexOf(fx.find) > -1) { src[sl[0]] = String(src[sl[0]]).replace(fx.find, fx.v); if (src !== S.words && S.words[sl[0]]) S.words[sl[0]] = String(S.words[sl[0]]).replace(fx.find, fx.v); done = true; } });
      if (!done) { toast('Those words were not found on the ad; change them in Fine-tune.', 'err'); return Promise.resolve(); }
    }
    return paintOne(x);
  }
  function askSecondLook() {
    var cfg = CFG(), rows = rowsToSave(); if (!rows.length) return;
    if (!cfg.anthropicProxy) { S.fc.err = 'TA_CONFIG.anthropicProxy is missing on this page, so there is no one to ask.'; render(); return; }
    var content = [], c = cust() || {};
    rows.forEach(function (r, i) {
      var cv = r.x.paint && r.x.paint.canvas; if (cv) { try { var sc = scaled(cv, 900); content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: sc.toDataURL('image/jpeg', 0.85).split(',')[1] } }); } catch (e) { /* skip the picture */ } }
      content.push({ type: 'text', text: 'Ad ' + i + ' (' + r.shape + ', ' + (r.shape === 'banner' ? '700 x 235' : '480 x 400') + ' px, shown in a newsletter about ' + PHONE_W + ' px wide on a phone).' });
    });
    content.push({ type: 'text', text: 'Customer record: ' + JSON.stringify({ name: c.name || '', phone: c.phone || '', website: c.website || '' }) + '. Look at each ad as a careful proofreader and ad designer. Report only real problems: misspellings or typos in the words on the ad, words that are crowded or touch the edge, anything hard to read on a phone, and a phone or website that differs from the customer record. Do not suggest new wording or restyling. Answer ONLY with JSON: {"issues":[{"ad":0,"text":"one plain sentence","find":"the exact words as printed on the ad, only for a typo","replace":"the corrected words, only for a typo"}]}. No issues: {"issues":[]}.' });
    S.fc.busy = true; S.fc.err = ''; render();
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: CHECK_MODEL, max_tokens: 1500, system: 'You check finished newsletter ads before they are sent to a client. You answer ONLY with JSON, no prose, no code fences.', messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('The Anthropic proxy answered HTTP ' + r.status + '.');
        var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
        try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('The answer could not be read.'); }
        var ai = {}; (obj.issues || []).forEach(function (q) { var ri = +q.ad || 0; if (!rows[ri] || !q.text) return; (ai[ri] = ai[ri] || []).push({ text: String(q.text), find: q.find ? String(q.find) : '', replace: q.replace ? String(q.replace) : '' }); });
        S.fc.ai = ai; S.fc.asked = true; S.fc.busy = false; render();
      }).catch(function (e) { S.fc.busy = false; S.fc.err = e.message || 'The check failed.'; render(); });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.3.0 · IMPROVE THIS AD, and WHAT DO YOU THINK?
  // ══════════════════════════════════════════════════════════════
  // v4.13.4 — "The ad as it is", rebuilt from its parts in place (typed lines, pictures as pieces), as a new concept in Fine-tune
  function asisParts(y) {
    var shape = S.shape || 'banner';
    var have = allCards().filter(function (q) { return q.partsOf === (y && y.id); })[0];
    if (have) { setForward(have); S.ed.piece = null; S.ed.open = S.ed.open || 'words'; go('finetune'); return; }
    if (!layoutLead()) { readLayoutFor(y); return; }   // v4.13.5: read it now, then come back
    toast('Breaking the ad into its parts\u2026', 'info');
    layoutInput().then(function (input) {
      var sr = magicSr(shape); if (!sr) throw new Error('The ad could not be laid out in this shape.');
      rebuildSr(sr);   // typed lines, every piece lifted, a flat background: all in place (no parts kit)
      input.magicImg = S.magicImg; input.magicBase = S.magicBase; S.input = input;
      return IxAdLayouts.paint(input, sr).then(function (p) {
        var e = S.ed, x = { id: e.next++, partsOf: y ? y.id : null, sr: sr, sr0: JSON.parse(JSON.stringify(sr)), paint: p, label: 'The ad, in parts', what: 'The ad rebuilt piece by piece where it was printed: every line typed again, so you can make it bigger, change it or take it out.', kept: false, mstep: 'tune' };
        var arr = shape === 'banner' ? e.B : e.S, at = y ? arr.indexOf(y) + 1 : 0; arr.splice(Math.max(0, at), 0, x);
        setForward(x); e.piece = null; e.open = e.open || 'words'; go('finetune');
      });
    }).catch(function (er) { toast((er && er.message) || 'The ad could not be broken into parts.', 'err'); });
  }
  // v4.13.5 — the source has no layout read: one fresh read of its picture, kept on the source, then Edit it in parts again
  function readLayoutFor(y) {
    var lead = S.pool && S.pool.lead && S.pool.lead.snap, r0 = (S.srcs || [])[0];
    if (!lead && r0) lead = r0.snap || (r0.snap = {});   // v4.13.6: a source with no saved read gets a record for the layout
    var pic = (lead && (lead.srcCanvas || lead.verImg)) || (S.whole && S.whole.img) || S.srcCanvas || S.verImg, worker = CFG().adReformatWorker, c = cust() || {};
    var why = !worker ? 'TA_CONFIG.adReformatWorker is missing' : !lead ? 'there is no source to keep it on' : !pic ? 'the ad\u2019s picture is not on the page' : (y && y._layoutTried) ? 'the read already came back without one' : '';
    if (why) { toast('This ad\u2019s layout could not be read, so it cannot be broken into parts (' + why + ').', 'err'); return; }
    if (y) y._layoutTried = true;
    toast('Reading where each part of the ad sits\u2026', 'info');
    var cv, data;
    try { cv = pic.getContext ? pic : imgToCanvas(pic); data = scaled(cv, SOURCE_MAX).toDataURL('image/jpeg', READ_JPEG).split(',')[1]; }
    catch (e) { toast('The ad\u2019s picture could not be sent to be read (' + ((e && e.message) || e) + ').', 'err'); return; }
    fetchJson(worker, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: { media_type: 'image/jpeg', data: data }, customer: { name: c.name } }) })
      .then(function (r) {
        if (!r.ok || !r.j || r.j.ok !== true) throw new Error((r.j && r.j.error) || ('ix-adreformat answered HTTP ' + r.status));
        var L = r.j.layout; if (!L || !L.elements || !L.elements.length) throw new Error('the read found no parts on this ad');
        lead.read = Object.assign({}, lead.read || {}, { layout: L }); if (!lead.srcCanvas) lead.srcCanvas = cv;
        S.magicLead = null; S.magicImg = null; S.magicCl = null;
        asisParts(y);
      }).catch(function (e) { toast('This ad\u2019s layout could not be read: ' + ((e && e.message) || e) + '.', 'err'); });
  }
  function startImprove() {   // the one ad, re-fitted to this shape, straight into the tools and kept for Save
    var shape = S.shape || 'banner';
    S.screen = 'improvewait'; S.ed = null; S.drafts = null; S.improveErr = ''; S.adv = null; render();
    if (!layoutLead()) { S.improveErr = 'This ad\u2019s layout could not be read, so it cannot be improved piece by piece. Go back to Start and pick Give me ideas, or Read again.'; render(); return; }
    S.magicLead = null; S.cleanSr = null; S.cleanTouched = false; S.cleanOut = null;
    layoutInput().then(function (input) {
      var sr = magicSr(shape); if (!sr) throw new Error('The ad could not be laid out in this shape.');
      rebuildSr(sr); kitSr(sr);   // v4.4.0 · v4.5.0: then every part off the canvas, into the kit
      input.magicImg = S.magicImg; input.magicBase = S.magicBase; S.input = input;
      return IxAdLayouts.paint(input, sr).then(function (p) {
        S.drafts = { banner: [], sidebar: [] }; S.drafts[shape] = [{ sr: sr, paint: p, label: 'Your parts kit', what: 'The ad\u2019s background colour, with every part of the ad on the right. Drag parts onto the ad.', mstep: 'kit' }];
        S.draftSig = inputSig(); initMake();
        var x = (shape === 'banner' ? S.ed.B : S.ed.S)[0]; setForward(x); setKept(x, true); x.mstep = 'kit'; syncSavePick();
        S.improveKey = cleanKey(); go('finetune');
      });
    }).catch(function (e) { S.improveErr = (e && e.message) || 'The ad could not be laid out.'; render(); });
  }
  function rebuildSr(sr) {   // v4.4.0: the ad rebuilt from its parts on a flat colour; nothing behind any piece
    var els = sr.magic.els; sr.magic.flat = true; sr.style = sr.style || {}; sr.style.mbg = Object.assign({}, sr.style.mbg || {}, { show: false });
    els.forEach(function (m) {
      m.lifted = true;
      if (m.k !== 'text' || m.inPic) return;   // words inside a picture stay part of that picture
      m.live = true;
      var n = Math.max(1, +m.lines || 1), h0 = m.h, w0 = m.w; if (n === 1) m.oneLine = true;
      m.h = Math.min(1, m.h * (n === 1 ? RB_GROW1 : RB_GROWN)); m.y = Math.max(0, Math.min(1 - m.h, m.y - (m.h - h0) / 2));
      m.w = Math.min(1, m.w * RB_GROWW); m.x = m.align === 'center' ? m.x - (m.w - w0) / 2 : m.align === 'right' ? m.x - (m.w - w0) : m.x; m.x = Math.max(0, Math.min(1 - m.w, m.x));
    });
    var area = function (m) { return m.w * m.h; };
    sr.magic.els = els.filter(function (m) { return m.k === 'image'; }).sort(function (a, b) { return area(b) - area(a); })
      .concat(els.filter(function (m) { return m.k === 'panel'; }).sort(function (a, b) { return area(b) - area(a); }), els.filter(function (m) { return m.k === 'text'; }));
    return sr;
  }
  function kitSr(sr) {   // v4.5.0: every part off the canvas; the background colour stays (and can come off)
    sr.magic.kit = true; sr.magic.bg0 = sr.magic.bg; sr.style = sr.style || {};
    var panels = sr.magic.els.filter(function (m) { return m.k === 'panel'; });   // v4.5.1: a line on a box belongs to it
    sr.magic.els.forEach(function (m) {
      if (m.k !== 'text' || m.inPic || m.panel || m.panel === false) return;
      var cx = m.x + m.w / 2, cy = m.y + m.h / 2, best = null;
      panels.forEach(function (p) { if (cx >= p.x && cx <= p.x + p.w && cy >= p.y && cy <= p.y + p.h && (!best || p.w * p.h < best.w * best.h)) best = p; });
      if (best) m.panel = best.id;
    });
    sr.magic.els.forEach(function (m) { m.home = { x: m.x, y: m.y }; if (Array.isArray(m.src)) m.src0 = m.src.slice(); m.orig = JSON.parse(JSON.stringify({ x: m.x, y: m.y, w: m.w, h: m.h, src: m.src || null, color: m.color || null, txt: m.txt || null, panel: m.panel || null })); if (!sr.style[m.id]) sr.style[m.id] = {}; sr.style[m.id].show = false; });   // v4.9.0: what it came in as
    return sr;
  }
  function kitParts(x) {   // a box with its lines is one part; a picture with the words printed in it is one part; each loose line is a part
    return mGroups(x).reduce(function (acc, gp) {
      if (gp.head && gp.head.added && gp.head.k === 'image') return acc;   // the record's logo is offered under From the customer record
      if (gp.head) acc.push({ ids: [gp.head.id].concat(gp.kids.map(function (m) { return m.id; })), head: gp.head, kids: gp.kids });
      else gp.kids.forEach(function (m) { acc.push({ ids: [m.id], head: m, kids: [] }); });
      return acc;
    }, []);
  }
  function grpOthers(x, key) {   // v4.6.0: the other pieces in key's group, with where they start (a box's own lines ride with it already)
    var m = x && x.sr.magic ? magicEl(x, key) : null; if (!m || !m.grp) return [];
    return x.sr.magic.els.filter(function (o) { return o.id !== key && o.grp === m.grp && o.panel !== key && mShown(x, o.id); }).map(function (o) { var st = (x.sr.style && x.sr.style[o.id]) || {}; return { id: o.id, dx0: +st.dx || 0, dy0: +st.dy || 0 }; });
  }
  function groupBarHTML(x, key) {   // on the selected piece's toolbar
    var m = magicEl(x, key); if (!m) return '';
    if (m.grp) { var n = x.sr.magic.els.filter(function (o) { return o.grp === m.grp && mShown(x, o.id); }).length; return '<span class="sep"></span><span class="v">In a group of ' + n + '</span><button type="button" data-act="ungroup" data-k="' + key + '">Ungroup</button>'; }
    var opts = x.sr.magic.els.filter(function (o) { return o.id !== key && mShown(x, o.id) && o.panel !== key && !(m.panel && o.id === m.panel); });
    if (!opts.length) return '';
    return '<span class="sep"></span><select data-pgrp="' + key + '" aria-label="Group with"><option value="">Group with\u2026</option>' + opts.map(function (o) { return '<option value="' + o.id + '">' + esc(magicName(x, o.id)) + '</option>'; }).join('') + '</select>';
  }
  function socialIcon(name) {   // v4.6.0: fetch, colour and draw one icon; resolves to a canvas
    var ic = SOCIAL_ICONS[name]; if (!ic) return Promise.reject(new Error('no such icon'));
    S.icons = S.icons || {}; if (S.icons[name]) return Promise.resolve(S.icons[name]);
    return fetch(ic.url).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(function (svg) {
      svg = svg.replace(/<svg\b/, '<svg fill="' + ic.color + '" width="256" height="256"');
      return new Promise(function (ok, bad) { var im = new Image(); im.onload = function () { var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg), r = vb ? (+vb[1]) / (+vb[2]) : 1, cv = document.createElement('canvas'); cv.width = Math.round(256 * Math.min(1, r)); cv.height = Math.round(256 / Math.max(1, r)); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); S.icons[name] = cv; ok(cv); }; im.onerror = function () { bad(new Error('the icon would not draw')); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    });
  }
  function addSocial(name) {
    var x = forward(); if (!x) return;
    socialIcon(name).then(function (cv) {
      pushHist(); var id = addPhoto(x, { img: cv, label: SOCIAL_ICONS[name].label + ' icon' }), a = addOf(x, id), D = designOf(x);
      if (a) { var s0 = D.h * 0.16; a.w = s0 * cv.width / cv.height; a.h = s0; a.x = D.w * 0.04; a.y = D.h - s0 - D.h * 0.06; a.icon = name; }
      S.ed.piece = id; repaint(x); render();
    }).catch(function (e) { toast(SOCIAL_ICONS[name].label + ' icon: ' + (e.message || 'could not be fetched') + '.', 'err'); });
  }
  function kitAddButton(x, text) {   // v4.6.0: a rounded box in the brand colour with its line inside; both editable
    var cl = colours(), fill = hex(cl.accent) || hex(cl.main) || INK, ink = IxAdLayouts.textOn(fill).color, n = String(text).length;
    var w = clamp(0.08 + n * 0.017, 0.2, 0.6), h = 0.16, bx = 0.95 - w, by = 0.78, pid = mNewId(x), lid = pid + 'b';
    var lastP = -1; x.sr.magic.els.forEach(function (m, i) { if (m.k === 'panel') lastP = i; });
    x.sr.magic.els.splice(lastP + 1, 0, { id: pid, k: 'panel', color: fill, shape: 'rounded', x: bx, y: by, w: w, h: h, added: true });
    x.sr.magic.els.push({ id: lid, k: 'text', txt: String(text), font: 'sans', weight: 700, italic: false, color: ink, align: 'center', lines: 1, oneLine: true, live: true, added: true, panel: pid, x: bx + w * 0.07, y: by + h * 0.16, w: w * 0.86, h: h * 0.68 });
    return lid;
  }
  var CALL_BASE = 'https://localtap.link/call/';   // v4.12.7 · HC-P-AMS4-4: ix-perf v1.2.4 sends it on to tel:
  function clickSafe(u) {   // v4.12.7: a web address Scenario 104 (Make) accepts in ADS redirect-link, or '' when there is none
    u = String(u || '').trim(); if (!u) return '';
    var tel = u.match(/^tel:\s*(.+)$/i), digits = (tel ? tel[1] : u).replace(/[\s().-]/g, '');
    if (tel || /^\+?\d{7,15}$/.test(digits) && !/[a-z]/i.test(u)) return /^\+?\d{7,15}$/.test(digits) ? CALL_BASE + (digits.charAt(0) === '+' ? digits : (digits.length === 10 ? '+1' + digits : '+' + digits)) : '';
    u = u.replace(/\s+/g, ''); if (!/^https?:\/\//i.test(u)) { if (/^[a-z][a-z0-9+.-]*:/i.test(u) && !/^[^:]+\.[a-z]{2,}(:\d+)?(\/|$)/i.test(u)) return ''; u = 'https://' + u.replace(/^\/+/, ''); }
    try { var x = new URL(u); return /^https?:$/.test(x.protocol) && /\./.test(x.hostname) ? u : ''; } catch (e) { return ''; }
  }
  function asClick(o) { var u = o && clickSafe(o.url); return u ? { kind: o.kind, url: u } : null; }   // v4.12.7: every S.click is a web address
  function clickChoices() {   // v4.6.0: where a click on the ad can go
    var c = cust() || {}, out = [], so = c.socials || {};
    var CLICK_SOCIAL = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', linkedin: 'LinkedIn', tiktok: 'TikTok', x: 'X', pinterest: 'Pinterest', houzz: 'Houzz' };   // v4.6.1; v4.13.1 YouTube third
    var link = function (u) { return /^(https?:|tel:|mailto:)/i.test(u) ? u : 'https://' + u; };
    // v4.13.1: no default ad link (a picture, not a page); booking, the website, the social pages, then Call
    var add = function (kind, name, show, url) { out.push({ kind: kind, name: name, show: show, label: name + ' \u00b7 ' + show, url: url }); };
    if (c.booking) add('booking', 'Online booking', c.booking, link(c.booking));
    if (c.website) add('website', 'The website', c.website, /^https?:/i.test(c.website) ? c.website : 'https://' + c.website);
    Object.keys(CLICK_SOCIAL).forEach(function (k) { if (so[k]) add(k, CLICK_SOCIAL[k], so[k], link(so[k])); });
    if (c.phone && clickSafe('tel:' + c.phone)) out.push({ kind: 'phone', name: 'Call', show: c.phone, label: 'Call ' + c.phone, url: clickSafe('tel:' + c.phone) });   // v4.12.7
    return out;
  }
  // v4.13.1 — a typed web address may also be saved as the customer's online booking link
  function bookAsk() { var c = cust() || {}; return !!(S.click && S.click.kind === 'custom' && /^https?:/i.test(S.click.url || '') && S.click.url !== c.booking); }
  function bookTickHTML() {
    if (!bookAsk()) return '';
    var c = cust() || {}, nm = c.name || 'the customer';
    return '<label class="am-clk" style="margin-left:24px"><input type="checkbox" data-clickbook="1"' + (S.clickToBooking ? ' checked' : '') + '> ' +
      (c.booking ? 'On Save, also replace ' + esc(nm) + '\u2019s online booking link <span class="am-light">(now ' + esc(c.booking) + ')</span>' : 'On Save, also save it as ' + esc(nm) + '\u2019s online booking link') + '</label>';
  }
  function clickCardHTML() {
    var ch = clickChoices(), cur = S.click || null, typed = cur && cur.kind === 'custom';
    if (cur) S.clickNudge = false;   // v4.12.1
    return '<div class="am-card am-click' + (cur ? '' : ' need') + (!cur && S.clickNudge ? ' nudge' : '') + '"><div class="am-fch"><b>Where a click goes</b><span>' + (cur ? esc(cur.url) : S.clickNudge ? '<b class="am-bad">Pick where a click goes, then Save</b>' : 'Choose one before saving') + '</span></div>' +
      ch.map(function (q) { return '<label class="am-clk"><input type="radio" name="am-click" data-click="' + esc(q.kind) + '" data-url="' + esc(q.url) + '"' + (cur && cur.kind === q.kind ? ' checked' : '') + '> <b style="display:inline-block;min-width:130px">' + esc(q.name || q.label) + '</b>' + (q.name ? '<span class="am-light">' + esc(q.show) + '</span>' : '') + '</label>'; }).join('') +   // v4.13.1
      (ch.length ? '' : '<div class="am-light">The customer record has no phone, website or social pages. Type the link.</div>') +
      '<label class="am-clk"><input type="radio" name="am-click" data-click="custom"' + (typed || S.clickCustom ? ' checked' : '') + '> <b style="display:inline-block;min-width:130px">A link I type</b></label><input class="am-inp" data-clickurl="1" placeholder="a website or a phone number" value="' + esc(typed ? cur.url : '') + '"' + (typed || S.clickCustom ? '' : ' style="display:none"') + '>' + bookTickHTML() + '</div>';   // v4.13.1
  }
  function origHTML() {   // v4.6.0: the original ad, small, above the canvas on Improve
    if (!improveMode() || !S.magicRaw) return '';
    if (!S.magicRawUrl || S.magicRawUrlOf !== S.magicRaw) { try { S.magicRawUrl = (S.magicRaw.toDataURL ? S.magicRaw : imgToCanvas(S.magicRaw)).toDataURL('image/jpeg', 0.85); S.magicRawUrlOf = S.magicRaw; } catch (e) { return ''; } }
    return '<div class="am-orig"><div class="am-origh"><b>The original ad</b><a href="#" class="am-up" data-act="origToggle">' + (S.origHide ? 'show' : 'hide') + '</a></div>' + (S.origHide ? '' : '<img src="' + S.magicRawUrl + '" alt="The original ad">') + '</div>';
  }
  // ── v4.7.0 · the fixed toolbar ──
  function fixedMode(x) { return !!(x && x.sr && x.sr.magic); }
  function tbSel() { var e = S.ed; if (!e) return []; var m = (e.multi || []).filter(function (k, i, a) { return k && a.indexOf(k) === i; }); return m.length > 1 ? m : (e.piece ? [e.piece] : []); }
  function tbKt(x) { var D = IxAdLayouts.CONST.DESIGN[S.shape || 'banner']; return x.paint && x.paint.width && D ? x.paint.width / D.w : 1; }   // fit is in the ad's px; style values in design px
  function tbKind(x, id) { var a = addOf(x, id); if (a) return a.kind === 'shape' ? 'box' : 'pic'; var m = magicEl(x, id); if (!m) return ''; return m.k === 'text' ? 'text' : m.k === 'panel' ? 'box' : 'pic'; }
  function tbMover(x, id) { var m = magicEl(x, id); return m && m.k === 'text' && m.panel && mShown(x, m.panel) ? m.panel : id; }   // a line on a box moves with its box
  function tbBox(x, id) {   // the piece's frame in design px
    var f = x.paint && x.paint.fit && x.paint.fit[id], b = f && (f.cell || f.box); if (!b) return null;   // the ad's own px, as shown
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.w), h: Math.round(b.h) };
  }
  function tbSetBox(x, id, nb) {   // move or resize to nb (any of x y w h, design px)
    var mv = tbMover(x, id), b = tbBox(x, id), st = pieceOf(x.sr, mv), kt = tbKt(x); if (!b) return;   // the move is measured on the piece picked, applied to whatever carries it
    if (nb.x != null) st.dx = Math.round((+st.dx || 0) + (nb.x - b.x) / kt);
    if (nb.y != null) st.dy = Math.round((+st.dy || 0) + (nb.y - b.y) / kt);
    var rs = id, rt = pieceOf(x.sr, rs);
    if (nb.w != null) rt.dw = Math.round((+rt.dw || 0) + (nb.w - b.w) / kt);
    if (nb.h != null) rt.dh = Math.round((+rt.dh || 0) + (nb.h - b.h) / kt);
    tidy(x.sr, mv); tidy(x.sr, rs);
  }
  function tbSt(x, id) { return (x.sr.style && x.sr.style[id]) || {}; }
  function tbListNumber(x, ids, kind) {   // bullets or numbers on every line of the boxes involved, numbered top to bottom
    var lines = []; ids.forEach(function (id) { var m = magicEl(x, id); if (!m) return; if (m.k === 'panel') x.sr.magic.els.forEach(function (o) { if (o.k === 'text' && o.panel === m.id && mShown(x, o.id)) lines.push(o); }); else if (m.k === 'text') { if (m.panel) x.sr.magic.els.forEach(function (o) { if (o.k === 'text' && o.panel === m.panel && mShown(x, o.id)) lines.push(o); }); else lines.push(m); } });
    lines = lines.filter(function (o, i, a) { return a.indexOf(o) === i; }).sort(function (a, b) { return a.y - b.y; });
    lines.forEach(function (o, i) { var st = pieceOf(x.sr, o.id); if (kind) { st.list = kind; st.listN = i + 1; } else { delete st.list; delete st.listN; } tidy(x.sr, o.id); });
  }
  function tbDup(x, id) {
    var a = addOf(x, id); if (a) { var c = JSON.parse(JSON.stringify(a)); c.id = 'a' + (Date.now() % 1000000) + 'd'; c.x += 20; c.y += 20; x.sr.adds.push(c); return c.id; }
    var m = magicEl(x, id); if (!m) return null; var nid = mNewId(x) + 'd', copy = function (o, newId, pan) { var c2 = JSON.parse(JSON.stringify(o)); c2.id = newId; c2.x = Math.min(1 - c2.w, c2.x + 0.03); c2.y = Math.min(1 - c2.h, c2.y + 0.04); c2.added = true; delete c2.grp; if (pan) c2.panel = pan; x.sr.magic.els.push(c2); if (x.sr.style && x.sr.style[o.id]) { var st = JSON.parse(JSON.stringify(x.sr.style[o.id])); delete st.show; x.sr.style[newId] = st; } };
    copy(m, nid, null); if (m.k === 'panel') x.sr.magic.els.filter(function (o) { return o.k === 'text' && o.panel === m.id && mShown(x, o.id); }).forEach(function (o, i) { copy(o, nid + 'k' + i, nid); });
    return nid;
  }
  function tbApply(op, v) {   // every toolbar change lands here; undoable
    var x = forward(); if (!x || !x.sr.magic) return; var sel = tbSel(), SH = IxAdLayouts.shapes()[S.shape || 'banner'], one = sel[0];
    pushHist();
    var each2 = function (fn) { sel.forEach(function (id) { fn(id, pieceOf(x.sr, id)); tidy(x.sr, id); }); };
    var texts = function () { var out = []; sel.forEach(function (id) { var m = magicEl(x, id); if (!m) return; if (m.k === 'text') out.push(id); else if (m.k === 'panel') x.sr.magic.els.forEach(function (o) { if (o.k === 'text' && o.panel === m.id && mShown(x, o.id)) out.push(o.id); }); }); return out; };
    var eachText = function (fn) { texts().forEach(function (id) { fn(id, pieceOf(x.sr, id)); tidy(x.sr, id); }); };
    switch (op) {
      case 'x': case 'y': case 'w': case 'h': { var n = parseFloat(v); if (!isFinite(n) || !one) break; var b0 = tbBox(x, one) || {}, nb = {}; nb[op] = n; if (S.tbLock && (op === 'w' || op === 'h') && b0.w && b0.h) { if (op === 'w') nb.h = Math.round(n * b0.h / b0.w); else nb.w = Math.round(n * b0.w / b0.h); } tbSetBox(x, one, nb); } break;
      case 'lock': S.tbLock = !S.tbLock; break;
      case 'alignAd': case 'alignEach': {   // v4.9.1: units; several = to the selection's edges, one = to the ad
        var us = tbUnits(x, sel); if (!us.length) break; var adW = (x.paint && x.paint.width) || SH.w, adH = (x.paint && x.paint.height) || SH.h, sp = SAFE_PX * tbKt(x);
        var R = us.length < 2 ? { x: sp, y: sp, w: adW - 2 * sp, h: adH - 2 * sp } : (function () { var l = Math.min.apply(null, us.map(function (u) { return u.b.x; })), t = Math.min.apply(null, us.map(function (u) { return u.b.y; })), r = Math.max.apply(null, us.map(function (u) { return u.b.x + u.b.w; })), bt = Math.max.apply(null, us.map(function (u) { return u.b.y + u.b.h; })); return { x: l, y: t, w: r - l, h: bt - t }; })();
        us.forEach(function (u) { var b = u.b, tx = b.x, ty = b.y; if (v === 'l') tx = R.x; if (v === 'c') tx = R.x + (R.w - b.w) / 2; if (v === 'r') tx = R.x + R.w - b.w; if (v === 't') ty = R.y; if (v === 'm') ty = R.y + (R.h - b.h) / 2; if (v === 'b') ty = R.y + R.h - b.h; moveUnit(x, u, tx - b.x, ty - b.y); });
      } break;
      case 'spread': {
        var bx = tbUnits(x, sel); if (bx.length < 3) break;
        var hz = v === 'h', key = hz ? 'x' : 'y', len = hz ? 'w' : 'h'; bx.sort(function (a, b) { return a.b[key] - b.b[key]; });
        var first = bx[0].b[key], last = bx[bx.length - 1].b[key] + bx[bx.length - 1].b[len], tot = bx.reduce(function (s0, u) { return s0 + u.b[len]; }, 0), gap = (last - first - tot) / (bx.length - 1), at = first;
        bx.forEach(function (u) { moveUnit(x, u, hz ? at - u.b.x : 0, hz ? 0 : at - u.b.y); at += u.b[len] + gap; });
      } break;
      case 'group': {   // v4.9.0: a line grouped with a box goes back into the box; anything else becomes a group
        var gp = sel.map(function (id) { return magicEl(x, id); }).filter(Boolean), pans = gp.filter(function (m) { return m.k === 'panel'; }), lines = gp.filter(function (m) { return m.k === 'text'; });
        if (pans.length === 1 && lines.length && pans.length + lines.length === gp.length) { lines.forEach(function (m) { m.panel = pans[0].id; }); break; }
        var gid = 'g' + Date.now() % 100000; gp.forEach(function (m) { m.grp = gid; }); } break;
      case 'ungroup': { if (sel.length === 1) { var um0 = magicEl(x, one); if (um0 && !um0.grp && (um0.k === 'text' ? um0.panel : um0.k === 'panel')) { detachLine(x, one); break; } } var gs = {}; sel.forEach(function (id) { var m = magicEl(x, id); if (m && m.grp) gs[m.grp] = 1; }); x.sr.magic.els.forEach(function (o) { if (gs[o.grp]) delete o.grp; }); } break;
      case 'dup': { var nids = sel.map(function (id) { return tbDup(x, id); }).filter(Boolean); S.ed.multi = []; S.ed.piece = nids[0] || null; } break;
      case 'del': { sel.forEach(function (id) { if (addOf(x, id)) { x.sr.adds = x.sr.adds.filter(function (a) { return a.id !== id; }); if (x.sr.style) delete x.sr.style[id]; } else pieceOf(x.sr, id).show = false; }); S.ed.multi = []; S.ed.piece = null; } break;
      case 'op': { var o2 = clamp(parseFloat(v) / 100, 0, 1); each2(function (id, st) { if (o2 >= 1) delete st.op; else st.op = Math.round(o2 * 100) / 100; }); } break;
      case 'font': eachText(function (id, st) { if (v) { st.font = v; IxAdLayouts.ensureFont(v); } else delete st.font; }); x._fontRetry = false; break;
      case 'weight': eachText(function (id, st) { if (v) st.weight = +v; else delete st.weight; }); break;
      case 'px': { var px = parseFloat(v), ktp = tbKt(x); if (!isFinite(px) || px < 4) break; eachText(function (id, st) { st.px = Math.round(px / ktp * 10) / 10; }); } break;
      case 'pxStep': { var kt0 = tbKt(x), fit0 = x.paint.fit || {}; eachText(function (id, st) { var cur = (fit0[id] && fit0[id].size) ? fit0[id].size : (+st.px || 14) * kt0; st.px = Math.max(4, Math.round(cur + (+v))) / kt0; }); } break;
      case 'bold': { var allB = texts().every(function (id) { return +tbSt(x, id).weight >= 700 || (!tbSt(x, id).weight && (+(magicEl(x, id) || {}).weight || 400) >= 700); }); eachText(function (id, st) { st.weight = allB ? 400 : 700; }); } break;
      case 'italic': case 'under': case 'caps': { var k3 = op, allOn = texts().every(function (id) { var st3 = tbSt(x, id); return k3 === 'italic' ? (st3.italic === true || (st3.italic !== false && (magicEl(x, id) || {}).italic)) : !!st3[k3]; }); eachText(function (id, st) { if (allOn) { if (k3 === 'italic') st.italic = false; else delete st[k3]; } else st[k3] = true; }); } break;
      case 'color': { var hx = hex(v); eachText(function (id, st) { if (hx) st.color = hx; else delete st.color; }); } break;
      case 'talign': eachText(function (id, st) { st.align = v; }); break;
      case 'list': tbListNumber(x, sel, v === 'none' ? '' : v); break;
      case 'lh': { var lh = parseFloat(v); eachText(function (id, st) { if (isFinite(lh) && lh > 0.6) st.lh = lh; else delete st.lh; }); } break;
      case 'ls': { var ls = parseFloat(v); eachText(function (id, st) { if (isFinite(ls) && ls) st.ls = ls; else delete st.ls; }); } break;
      case 'fit': eachText(function (id, st) { if (st.fit) delete st.fit; else st.fit = true; }); break;
      case 'fill': each2(function (id, st) { if (v === 'none') st.fill = 'none'; else if (hex(v)) st.fill = hex(v); }); break;
      case 'bc': each2(function (id, st) { if (hex(v)) { st.bc = hex(v); if (!(+st.bw > 0)) st.bw = 2; } }); break;
      case 'bw': { var bw = parseFloat(v); each2(function (id, st) { if (isFinite(bw) && bw > 0) st.bw = bw; else delete st.bw; }); } break;
      case 'shape': each2(function (id, st) { if (tbKind(x, id) === 'pic') { if (v === 'square') delete st.corner; else st.corner = v === 'circle' ? 'round' : 'rounded'; } else { if (v === 'square') st.shape = 'rect'; else st.shape = v; } }); break;
      case 'radius': { var rr = parseFloat(v); each2(function (id, st) { if (isFinite(rr) && rr >= 0) { st.radius = rr; st.shape = 'rounded'; } }); } break;
      case 'more': case 'trim': if (one) kitMore(x, one, v, op === 'trim'); break;
      case 'lockPiece': { var lm = magicEl(x, one) || addOf(x, one); if (lm) { if (lm.lock) delete lm.lock; else lm.lock = true; } } break;
      case 'reset': if (one) resetPiece(x, one); break;
      case 'cancelSel': if (S.selSnap && S.selSnap.xid === x.id) selSnapRestore(x, S.selSnap.id, S.selSnap.sn); break;
      case 'zoom': S.zoom = +v || 100; break;
      case 'cropZoom': if (one) cropZoom(x, one, +v); break;
      case 'cropFit': if (one) cropFit(x, one); break;
      case 'copyStyle': { var cs = texts()[0], cst = cs ? tbSt(x, cs) : {}; S.styleClip = {}; STYLE_KEYS.forEach(function (k) { if (cst[k] != null) S.styleClip[k] = cst[k]; }); toast('Style copied. Select another line and Paste style.', 'ok'); } break;
      case 'pasteStyle': if (S.styleClip) eachText(function (id, st) { STYLE_KEYS.forEach(function (k) { if (S.styleClip[k] != null) st[k] = S.styleClip[k]; else delete st[k]; }); }); break;
      case 'picSwap': { var pa = addOf(x, one); if (pa && v === 'before' && pa.picPrev) { pa.picBefore = pa.pic; pa.pic = pa.picPrev; delete pa.picPrev; } else if (pa && v === 'after' && pa.picBefore) { pa.picPrev = pa.pic; pa.pic = pa.picBefore; delete pa.picBefore; } } break;
      case 'bg': { var mg = x.sr.magic; if (v === 'none') { mg.bgOff = true; mg.bg = '#FFFFFF'; } else if (hex(v)) { delete mg.bgOff; mg.bg = hex(v); if (!mg.bg0) mg.bg0 = mg.bg; } } break;
    }
    repaint(x); render();
  }
  function tbIcon(d) { return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + d + '</svg>'; }
  var TB_IC = {
    l: '<path d="M4 3v18"/><rect x="7" y="6" width="12" height="4"/><rect x="7" y="14" width="8" height="4"/>', c: '<path d="M12 3v18"/><rect x="5" y="6" width="14" height="4"/><rect x="7" y="14" width="10" height="4"/>',
    r: '<path d="M20 3v18"/><rect x="5" y="6" width="12" height="4"/><rect x="9" y="14" width="8" height="4"/>', t: '<path d="M3 4h18"/><rect x="6" y="7" width="4" height="12"/><rect x="14" y="7" width="4" height="8"/>',
    m: '<path d="M3 12h18"/><rect x="6" y="5" width="4" height="14"/><rect x="14" y="7" width="4" height="10"/>', b: '<path d="M3 20h18"/><rect x="6" y="5" width="4" height="12"/><rect x="14" y="9" width="4" height="8"/>',
    tl: '<path d="M4 6h16M4 12h10M4 18h14"/>', tc: '<path d="M4 6h16M7 12h10M5 18h14"/>', tr: '<path d="M4 6h16M10 12h10M6 18h14"/>', tj: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bul: '<circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/><path d="M10 6h10M10 12h10M10 18h10"/>', num: '<path d="M4 5h2v4M4 9h3M4 14h3l-3 4h3M10 6h10M10 12h10M10 18h10"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0"/>'
  };
  function fixBarHTML(x) {
    if (!fixedMode(x)) return '';
    var sel = tbSel(), one = sel.length === 1 ? sel[0] : null, kinds = sel.map(function (id) { return tbKind(x, id); }), kt = tbKt(x), fit = (x.paint && x.paint.fit) || {};
    var hasText = kinds.indexOf('text') > -1 || sel.some(function (id) { var m = magicEl(x, id); return m && m.k === 'panel' && x.sr.magic.els.some(function (o) { return o.k === 'text' && o.panel === m.id && mShown(x, o.id); }); });
    var B = function (op, v, label, o) { o = o || {}; return '<button type="button" class="am-tbb' + (o.on ? ' on' : '') + '" data-act="tb" data-op="' + op + '" data-v="' + esc(v == null ? '' : v) + '"' + (o.off ? ' disabled' : '') + (o.aria ? ' aria-label="' + esc(o.aria) + '" title="' + esc(o.aria) + '"' : '') + '>' + label + '</button>'; };
    var N = function (op, lab, val, unit, o) { o = o || {}; return '<label class="am-tbn' + (o.off ? ' off' : '') + (o.dirty ? ' dirty' : '') + '"><span>' + lab + '</span><input data-tbin="' + op + '" value="' + esc(val == null ? '' : val) + '"' + (o.off ? ' disabled' : '') + ' aria-label="' + esc(o.aria || lab) + '">' + (unit ? '<em>' + unit + '</em>' : '') + '</label>'; };
    var G = function (lab, body) { return '<div class="am-tbg">' + (lab ? '<span class="am-tbl">' + lab + '</span>' : '') + body + '</div>'; };
    var pal = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 7);
    var swat = function (op, cur, off) { return pal.map(function (c) { return '<button type="button" class="am-tbsw' + (hex(cur) === c ? ' on' : '') + '" style="background:' + c + ' !important" data-act="tb" data-op="' + op + '" data-v="' + c + '" aria-label="' + c + '"' + (off ? ' disabled' : '') + '></button>'; }).join('') + '<input type="color" class="am-tbcol" data-tbin="' + op + '" value="' + (hex(cur) || '#1E2A3A') + '" aria-label="Colour picker"' + (off ? ' disabled' : '') + '>' + '<label class="am-tbn"><input data-tbin="' + op + '" value="' + esc(hex(cur) || '') + '" placeholder="#hex" aria-label="Hex colour"' + (off ? ' disabled' : '') + '></label>'; };
    var bx = one ? tbBox(x, one) : null, no = !one, st1 = one ? tbSt(x, one) : {}, nUnits = sel.length ? tbUnits(x, sel).length : 0;
    var m1 = one ? magicEl(x, one) : null, inBox = !!(one && m1 && ((m1.k === 'text' && m1.panel && mShown(x, m1.panel)) || (m1.k === 'panel' && x.sr.magic.els.some(function (o) { return o.k === 'text' && o.panel === m1.id && mShown(x, o.id); })))), locked = !!(one && (m1 ? m1.lock : (addOf(x, one) || {}).lock));
    var r1 = G('Edit', '<button type="button" class="am-tbb" data-act="undo" aria-label="Undo" title="Undo">\u21b6</button><button type="button" class="am-tbb" data-act="redo" aria-label="Redo" title="Redo">\u21b7</button>') +
      G('Position', N('x', 'X', bx ? bx.x : '', 'px', { off: no }) + N('y', 'Y', bx ? bx.y : '', 'px', { off: no })) +
      G('Size', N('w', 'W', bx ? bx.w : '', 'px', { off: no }) + N('h', 'H', bx ? bx.h : '', 'px', { off: no }) + B('lock', '', tbIcon(TB_IC.lock), { on: S.tbLock, off: no, aria: 'Lock proportions' })) +
      G('Align', ['l', 'c', 'r', 't', 'm', 'b'].map(function (k) { return B(nUnits > 1 ? 'alignEach' : 'alignAd', k, tbIcon(TB_IC[k]), { off: !sel.length, aria: { l: 'Left', c: 'Centre', r: 'Right', t: 'Top', m: 'Middle', b: 'Bottom' }[k] + (nUnits > 1 ? ' of the selection' : ' of the ad') }); }).join('') + '<span class="am-tbhint">' + (nUnits > 1 ? 'to the selection' : 'to the ad') + '</span>' + B('spread', 'h', 'Spread \u2194', { off: nUnits < 3 }) + B('spread', 'v', 'Spread \u2195', { off: nUnits < 3 })) +
      G('Layer', one ? [['front', 'To front'], ['fwd', 'Forward'], ['back', 'Back'], ['bottom', 'To back']].map(function (o) { return '<button type="button" class="am-tbb" data-act="layer" data-k="' + one + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') : '<button type="button" class="am-tbb" disabled>To front</button><button type="button" class="am-tbb" disabled>Forward</button><button type="button" class="am-tbb" disabled>Back</button><button type="button" class="am-tbb" disabled>To back</button>') +
      G('Group', B('group', '', 'Group', { off: sel.length < 2 }) + B('ungroup', '', inBox ? 'Detach from box' : 'Ungroup', { off: !(inBox || sel.some(function (id) { var m = magicEl(x, id); return m && m.grp; })) })) +
      G('Piece', B('dup', '', 'Duplicate', { off: !sel.length }) + B('del', '', 'Delete', { off: !sel.length }) + B('lockPiece', '', locked ? 'Unlock' : 'Lock', { on: locked, off: !one, aria: 'Lock: it cannot be dragged or moved' }) + B('reset', '', 'Reset', { off: !one, aria: 'Back to how it came out of the ad' }) + N('op', 'Opacity', sel.length ? Math.round((isFinite(+st1.op) ? +st1.op : 1) * 100) : '', '%', { off: !sel.length })) +
      G('View', [50, 100, 150, 200].map(function (z) { return B('zoom', z, z + '%', { on: (S.zoom || 100) === z }); }).join(''));
    var r2;
    if (!sel.length) {
      r2 = '<span class="am-tbctx">The ad</span>' + G('Background', swat('bg', x.sr.magic.bgOff ? '' : x.sr.magic.bg) + B('bg', 'none', 'None', { on: !!x.sr.magic.bgOff })) +
        G('Ad click', clickSelHTML()) + '<span class="am-tbhint">Click a piece on the ad to edit it. Shift-click to pick several.</span>';
    } else {
      var head = sel.length > 1 ? sel.length + ' pieces' : (kinds[0] === 'text' ? 'Words \u00b7 ' : kinds[0] === 'box' ? (addOf(x, one) ? 'Shape' : 'Box') : 'Picture') + (kinds[0] === 'text' ? magicName(x, one) : '');
      r2 = '<span class="am-tbctx' + (selDirty(x) ? ' dirty' : '') + '">' + esc(head) + (inBox && m1 && m1.k === 'text' ? ' \u00b7 in a box' : '') + '</span>' + (selDirty(x) ? '<a href="#" class="am-up am-tbcancel" data-act="tb" data-op="cancelSel" data-v="">cancel</a>' : '');
      var tId = hasText ? (kinds[0] === 'text' ? sel[0] : (x.sr.magic.els.filter(function (o) { return o.k === 'text' && sel.indexOf(o.panel) > -1 && mShown(x, o.id); })[0] || {}).id) : null, tm = tId ? magicEl(x, tId) : null, ts = tId ? tbSt(x, tId) : {};
      var curPx = tId && fit[tId] && fit[tId].size ? Math.round(fit[tId].size * 10) / 10 : (tId && ts.px ? Math.round(+ts.px * kt * 10) / 10 : ''), phPx = tId && fit[tId] && fit[tId].size ? Math.round(fit[tId].size * phoneScale(x) * 10) / 10 : null;
      var fams = FONT_PAIRS.map(function (p) { return p.head; }).concat(FONT_LIST).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
      var curW = ts.weight || (tm ? tm.weight : 400), bold = (+curW || 400) >= 700, ital = ts.italic === true || (ts.italic !== false && tm && tm.italic), noT = !hasText;
      if (one && kinds[0] === 'text' && tm) r2 += G('Words', '<label class="am-tbn am-tbwords"><input id="am-tbwords" data-mt="' + tId + '" value="' + esc(tm.txt || '') + '" aria-label="The words"></label>' + (tm.inPic && !tm.live ? '<span class="am-tbhint">printed in the picture; editing sets it as type</span>' : ''));   // v4.10.0 · v4.10.1
      else if (one && m1 && m1.k === 'panel') r2 += G('Words', '<label class="am-tbn am-tbwords box"><textarea id="am-tbwords" data-mtbox="' + one + '" rows="' + Math.max(1, Math.min(5, boxLines(x, one).length)) + '" aria-label="The box\u2019s lines, one per row">' + esc(boxLines(x, one).map(function (o) { return o.txt || ''; }).join('\n')) + '</textarea></label><span class="am-tbhint">a line per row</span>');   // v4.10.1: every line in the box
      if (hasText) r2 += G('Font', '<select class="am-tbs" data-tbin="font" aria-label="Font"' + (noT ? ' disabled' : '') + ' style="width:140px"><option value="">As in the ad</option>' + fams.map(function (f) { return '<option value="' + esc(f) + '"' + (ts.font === f ? ' selected' : '') + ' style="font-family:\'' + esc(f) + '\'">' + esc(f) + '</option>'; }).join('') + '</select>' +
          '<select class="am-tbs" data-tbin="weight" aria-label="Weight"' + (noT ? ' disabled' : '') + '>' + [400, 500, 600, 700, 800].map(function (w0) { return '<option value="' + w0 + '"' + (+curW === w0 ? ' selected' : '') + '>' + ({ 400: 'Regular', 500: 'Medium', 600: 'Semibold', 700: 'Bold', 800: 'Heavy' }[w0]) + '</option>'; }).join('') + '</select>') +
        G('Size', B('pxStep', '-1', '\u2212', { off: noT, aria: 'Smaller' }) + N('px', '', curPx, 'px', { off: noT, dirty: !!ts.px, aria: 'Font size in px' }) + B('pxStep', '1', '+', { off: noT, aria: 'Larger' }) + (phPx != null ? '<span class="am-tbphone' + (phPx < PHONE_MIN_PX ? ' warn' : '') + '">' + phPx + ' px on a phone</span>' : '')) +
        G('Style', B('bold', '', '<b>B</b>', { on: bold, off: noT, aria: 'Bold' }) + B('italic', '', '<i>I</i>', { on: ital, off: noT, aria: 'Italic' }) + B('under', '', '<u>U</u>', { on: !!ts.under, off: noT, aria: 'Underline' }) + B('caps', '', 'AA', { on: !!ts.caps, off: noT, aria: 'Capitals' })) +
        G('Colour', swat('color', ts.color || (tm && tm.color), noT)) +
        G('Paragraph', [['left', 'tl', 'Left'], ['center', 'tc', 'Centre'], ['right', 'tr', 'Right'], ['justify', 'tj', 'Justify']].map(function (q) { return B('talign', q[0], tbIcon(TB_IC[q[1]]), { on: (ts.align || (tm && tm.align)) === q[0], off: noT, aria: q[2] }); }).join('') + B('list', ts.list === 'bullet' ? 'none' : 'bullet', tbIcon(TB_IC.bul), { on: ts.list === 'bullet', off: noT, aria: 'Bullets' }) + B('list', ts.list === 'number' ? 'none' : 'number', tbIcon(TB_IC.num), { on: ts.list === 'number', off: noT, aria: 'Numbered list' })) +
        G('Spacing', N('lh', 'Line', ts.lh || '', '', { off: noT, aria: 'Line height' }) + N('ls', 'Letter', ts.ls || '', 'px', { off: noT, aria: 'Letter spacing' }) + B('fit', '', 'Fit box to words', { on: !!ts.fit, off: noT })) +
        G('Style', B('copyStyle', '', 'Copy style', { off: !tId }) + B('pasteStyle', '', 'Paste style', { off: !S.styleClip }));
      var isBox = kinds.indexOf('box') > -1, isPic = kinds.indexOf('pic') > -1, mb = one ? magicEl(x, one) : null, ab = one ? addOf(x, one) : null;
      if (isBox) r2 += G('Fill', swat('fill', st1.fill && st1.fill !== 'none' ? st1.fill : (mb ? mb.color : ab && ab.fill), false) + B('fill', 'none', 'None', { on: st1.fill === 'none' })) +
        G('Border', swat('bc', st1.bc || (ab && ab.bc), false) + N('bw', 'Width', st1.bw || (ab && ab.bw) || 0, 'px')) +
        G('Corners', B('shape', 'square', 'Square', { on: (st1.shape || (mb && mb.shape) || (ab && ab.shape)) === 'rect' || !(st1.shape || (mb && mb.shape) || (ab && ab.shape)) }) + B('shape', 'rounded', 'Rounded', { on: (st1.shape || (mb && mb.shape) || (ab && ab.shape)) === 'rounded' }) + N('radius', 'Radius', st1.radius != null ? st1.radius : '', 'px') + B('shape', 'circle', 'Circle', { on: (st1.shape || (mb && mb.shape) || (ab && ab.shape)) === 'circle' })) +
        G('Words', '<label class="am-tbn"><input id="am-tbline" placeholder="A line inside" aria-label="A new line inside the box" style="width:120px"></label>' + B('newline', '', 'Add', { off: !mb })) +
        G('Click goes to', clickSelHTML());
      var canCrop = !!(mb && Array.isArray(mb.src)), cropping = !!(S.crop && S.crop.id === one);
      if (isPic) r2 += G('Crop', cropping ? '<span class="am-tbhint"><b>Cropping:</b> drag the picture in its frame</span>' + B('cropZoom', '0.9', 'Zoom +', { aria: 'Show less, larger' }) + B('cropZoom', '1.1', 'Zoom \u2212', { aria: 'Show more' }) + B('cropFit', '', 'Whole picture') + B('cropDone', '', 'Done', { on: true }) + '<a href="#" class="am-up am-tbcancel" data-act="tb" data-op="cropCancel" data-v="">cancel</a>' : B('cropStart', '', 'Crop', { off: !canCrop }) + B('cropFit', '', 'Reset crop', { off: !canCrop })) +
        (ab && ab.picPrev ? G('Before / After', B('picSwap', 'before', 'Before', { on: false }) + '<span class="am-tbhint">' + (ab.cutBg ? 'background removed' : ab.sharp ? 'sharpened' : 'replaced') + '</span>') : (ab && ab.picBefore ? G('Before / After', B('picSwap', 'after', 'After')) : '')) +
        G('Clean', (mb && !mb.use ? '<button type="button" class="am-tbb" data-act="mCutOut" data-k="' + one + '">' + (S.cutBusy === one ? 'Removing\u2026' : 'Remove background') + '</button><button type="button" class="am-tbb" data-act="pImprove" data-k="magic">Sharpen</button><button type="button" class="am-tbb" data-act="mCleanPic" data-k="' + one + '">Clean up</button>' :
          ab && ab.kind === 'photo' ? '<button type="button" class="am-tbb" data-act="addCut" data-k="' + one + '">' + (S.cutBusy === one ? 'Removing\u2026' : 'Remove background') + '</button>' + (S.cond && S.cond[one] && S.cond[one].busy ? '<span class="am-tbhint">Conditioning\u2026 <span data-condsecs="' + one + '">' + (S.cond[one].secs || 0) + 's</span></span>' : '<button type="button" class="am-tbb" data-act="addSharpen" data-k="' + one + '">' + (S.cond && S.cond[one] && S.cond[one].done ? 'Sharpened \u00b7 again' : 'Sharpen') + '</button>') + '<button type="button" class="am-tbb" disabled title="Clean up works on pictures cut from the ad">Clean up</button>' :
          '<button type="button" class="am-tbb" disabled>Remove background</button><button type="button" class="am-tbb" disabled>Sharpen</button><button type="button" class="am-tbb" disabled>Clean up</button>')) +
        G('Shape', B('shape', 'square', 'Square', { on: !st1.corner }) + B('shape', 'rounded', 'Rounded', { on: st1.corner === 'rounded' }) + B('shape', 'circle', 'Circle', { on: st1.corner === 'round' })) +
        G('Border', swat('bc', st1.bc, false) + N('bw', 'Width', st1.bw || 0, 'px')) +
        G('Replace', B('replace', '', 'Another picture', { off: !one }) + '<button type="button" class="am-tbb" disabled title="Later">Describe one</button>');
    }
    return '<div class="am-tbrow">' + r1 + '</div><div class="am-tbrow ctx">' + r2 + '</div>';
  }
  function clickSelHTML() { var ch = clickChoices(), cur = S.click; return '<select class="am-tbs" data-tbin="click" aria-label="Where a click goes"><option value="">Choose where a click goes</option>' + ch.map(function (q) { return '<option value="' + esc(q.kind + '|' + q.url) + '"' + (cur && cur.kind === q.kind ? ' selected' : '') + '>' + esc(q.label) + '</option>'; }).join('') + (cur && cur.kind === 'custom' ? '<option selected value="custom|' + esc(cur.url) + '">' + esc(cur.url) + '</option>' : '') + '</select>'; }
  function scrollHost(el) {   // the nearest ancestor that scrolls, else the window
    for (var p = el && el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      var cs = getComputedStyle(p); if (/(auto|scroll|overlay)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 2) return p;
    }
    return window;
  }
  function pinBar() {   // v4.8.1: pin the toolbar by script, whatever the page's wrappers do
    var bar = document.getElementById('am-fixbar'), ph = document.getElementById('am-fixbar-ph'); if (!bar || !ph) return;
    var host = scrollHost(ph), off = +(CFG().adMakerStickyTop || (window.TA_CONFIG && window.TA_CONFIG.adMakerStickyTop)) || 0;
    var topLine = (host === window ? 0 : Math.max(0, host.getBoundingClientRect().top)) + off;
    var pr = ph.getBoundingClientRect(), col = ph.parentElement, cr = col ? col.getBoundingClientRect() : pr, h = bar.offsetHeight;
    var pin = pr.top < topLine && cr.bottom > topLine + h + 60;
    if (pin) {
      if (!bar.classList.contains('pinned')) { ph.style.height = h + 'px'; bar.classList.add('pinned'); }
      bar.style.top = topLine + 'px'; bar.style.left = Math.round(pr.left) + 'px'; bar.style.width = Math.round(pr.width) + 'px';
    } else if (bar.classList.contains('pinned')) { bar.classList.remove('pinned'); bar.style.top = bar.style.left = bar.style.width = ''; ph.style.height = '0px'; }
  }
  if (!window.__amPinWired) { window.__amPinWired = true; document.addEventListener('scroll', function () { pinBar(); }, true); window.addEventListener('resize', function () { pinBar(); }); }
  function drawFixBar() { var el = document.getElementById('am-fixbar'), x = forward(); if (!el || !x) return; if (el.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return; el.innerHTML = fixBarHTML(x); var ph = document.getElementById('am-fixbar-ph'); if (ph && el.classList.contains('pinned')) ph.style.height = el.offsetHeight + 'px'; pinBar(); }
  // ── v4.8.0 · a picture of your own, through the conditioner ──
  function upscaleImage(src, onTick) {   // the upscale Worker, submit then poll; resolves to the sharper image
    var cv = src.getContext ? src : imgToCanvas(src), data = cv.toDataURL('image/png'), t0 = Date.now(), url = upscaleUrl(), ctx = { source_surface: 'ad-maker-add-picture' };
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'submit', source: { type: 'base64', data: data }, scale: IMPROVE_SCALE, face_restore: false, context: ctx }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j || j.ok !== true || !j.vendor_request_id) throw new Error((j && j.error && j.error.message) || 'the upscale service did not take the picture.');
        return new Promise(function (ok, bad) {
          var poll = function () {
            if (onTick) onTick(Math.round((Date.now() - t0) / 1000));
            if (Date.now() - t0 > IMPROVE_CAP_MS) { bad(new Error('it took more than 3 minutes.')); return; }
            fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'poll', vendor_request_id: j.vendor_request_id, context: ctx }) })
              .then(function (r) { return r.json(); }).then(function (q) {
                if (!q || q.ok !== true) { bad(new Error((q && q.error && q.error.message) || 'the upscale failed.')); return; }
                if (q.phase === 'processing') { setTimeout(poll, IMPROVE_POLL_MS); return; }
                var u = q.upscaled && q.upscaled.url; if (!u) { bad(new Error('no picture came back.')); return; }
                loadImg(u).then(function (im) { if (im) ok(im); else bad(new Error('the sharper picture would not load.')); });
              }).catch(function () { setTimeout(poll, IMPROVE_POLL_MS); });
          };
          setTimeout(poll, IMPROVE_POLL_MS);
        });
      });
  }
  function fileToCanvas(file) {   // a chosen, dropped or pasted file, as a canvas no larger than ADD_PIC_MAX on its long side
    return new Promise(function (ok, bad) {
      if (!file || !/^image\//.test(file.type || '')) { bad(new Error('That is not a picture file.')); return; }
      var fr = new FileReader(); fr.onerror = function () { bad(new Error('The file could not be read.')); };
      fr.onload = function () { var im = new Image(); im.onerror = function () { bad(new Error('The picture would not open.')); }; im.onload = function () { var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, ADD_PIC_MAX / Math.max(w, h)), cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k)); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); ok(cv); }; im.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  function addOwnPicture(file, at) {   // on the ad at once, then through the conditioner when it is small for the ad
    var x = forward(); if (!x || !x.sr.magic) return;
    fileToCanvas(file).then(function (cv) {
      pushHist(); var D = designOf(x), id = addPhoto(x, { img: cv, label: String((file && file.name) || 'your picture').replace(/\.[a-z0-9]+$/i, '') }), a = addOf(x, id); if (!a) return;
      var r = cv.width / cv.height, h = D.h * 0.6, w = h * r; if (w > D.w * 0.45) { w = D.w * 0.45; h = w / r; }
      a.w = w; a.h = h; a.x = at ? clamp(at.x * D.w - w / 2, 0, D.w - w) : (D.w - w) / 2; a.y = at ? clamp(at.y * D.h - h / 2, 0, D.h - h) : (D.h - h) / 2;
      S.ed.piece = id; S.ed.multi = []; repaint(x); render();
      if (cv.width < ADD_PIC_SHARP * D.w * (w / D.w) * 2) conditionAdd(x, id); else toast('Picture added. It is sharp enough for the ad, so it was not upscaled.', 'ok');
    }).catch(function (e) { toast(e.message || 'The picture could not be added.', 'err'); });
  }
  function conditionAdd(x, id) {
    var a = addOf(x, id); if (!a || !a.pic) return; var src = S_PIC.reg[a.pic]; if (!src) return;
    S.cond = S.cond || {}; S.cond[id] = { busy: true, secs: 0 }; render();
    upscaleImage(src, function (s0) { if (S.cond[id]) { S.cond[id].secs = s0; var v = document.querySelector('#' + MOUNT_ID + ' [data-condsecs="' + id + '"]'); if (v) v.textContent = s0 + 's'; } })
      .then(function (im) { var x2 = forward(), a2 = addOf(x2, id); if (!a2) return; pushHist(); var nk = picRegKey({ img: im }); a2.picPrev = a2.pic; a2.pic = nk; a2.sharp = true; S.cond[id] = { busy: false, done: true }; repaint(x2); render(); toast('Sharpened by the conditioner. Before / After is on the toolbar.', 'ok'); })   // v4.9.0: a new key, so Undo and Before reach the old one
      .catch(function (e) { S.cond[id] = { busy: false, err: true }; render(); toast('Conditioner: ' + (e.message || 'failed') + ' The original stays on the ad.', 'err'); });
  }
  function cutOutAdd(id) {   // Remove background on a picture of your own
    var x = forward(), a = addOf(x, id), worker = CFG().objectIsolatorWorker; if (!a || !a.pic || !S_PIC.reg[a.pic]) return;
    if (!worker) { toast('TA_CONFIG.objectIsolatorWorker is missing.', 'err'); return; }
    var src = S_PIC.reg[a.pic], cv = src.getContext ? src : imgToCanvas(src); S.cutBusy = id; render();
    fetchJson(worker, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ return_base64: true, image: cv.toDataURL('image/png'), box_prompts: [[0, 0, cv.width, cv.height]] }) })
      .then(function (r) { if (!r.ok || !r.j || r.j.ok !== true || !r.j.data) throw new Error((r.j && r.j.error) || ('HTTP ' + r.status)); return new Promise(function (ok, bad) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { bad(new Error('the cut-out would not load.')); }; i.src = 'data:' + (r.j.media_type || 'image/png') + ';base64,' + r.j.data; }); })
      .then(function (img) { var x2 = forward(), a2 = addOf(x2, id); S.cutBusy = null; if (!a2) return; pushHist(); var nk = picRegKey({ img: img }); a2.picPrev = a2.pic; a2.pic = nk; a2.cutBg = true; repaint(x2); render(); toast('Background removed. Before / After is on the toolbar.', 'ok'); })
      .catch(function (e) { S.cutBusy = null; render(); toast('Remove background: ' + ((e && e.message) || 'failed.'), 'err'); });
  }
  function pickOwnPicture() { var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none'; f.addEventListener('change', function () { if (f.files && f.files[0]) addOwnPicture(f.files[0], null); f.remove(); }); document.body.appendChild(f); f.click(); }
  function railFolded(x) { return fixedMode(x) && tbSel().length > 0 && !S.railOpen; }
  function railFoldHTML(x) { var parts = kitParts ? kitParts(x) : [], on = parts.filter(function (pt) { return pt.ids.some(function (id) { return mShown(x, id); }); }).length; return '<div class="am-railfold"><b>Parts</b><span class="am-light">' + on + ' of ' + parts.length + ' on the ad</span><button type="button" class="am-btn2" data-act="railOpen">Show</button></div><div class="am-note">Formatting is in the toolbar above the ad. Click the grey space round the ad to deselect.</div>'; }
  // ── v4.9.0 · reset, crop mode, detach, lock, style copy, replace, zoom, cancel ──
  function selSnapOf(x, id) { var m = magicEl(x, id), a = addOf(x, id); return JSON.stringify({ m: m ? m : null, a: a ? a : null, st: (x.sr.style && x.sr.style[id]) || null, size: x.sr.sizes ? x.sr.sizes[id] : null }); }
  function selSnapRestore(x, id, sn) { var o = JSON.parse(sn), m = magicEl(x, id); if (o.m && m) { Object.keys(m).forEach(function (k) { delete m[k]; }); Object.assign(m, o.m); } if (o.a) { var i = (x.sr.adds || []).map(function (q) { return q.id; }).indexOf(id); if (i > -1) x.sr.adds[i] = o.a; } x.sr.style = x.sr.style || {}; if (o.st) x.sr.style[id] = o.st; else delete x.sr.style[id]; x.sr.sizes = x.sr.sizes || {}; if (o.size != null) x.sr.sizes[id] = o.size; else delete x.sr.sizes[id]; }
  function trackSel() { var x = forward(), id = S.ed && S.ed.piece; if (!x || !id || tbSel().length !== 1) { S.selSnap = null; return; } if (!S.selSnap || S.selSnap.id !== id || S.selSnap.xid !== x.id) S.selSnap = { id: id, xid: x.id, sn: selSnapOf(x, id) }; }
  function selDirty(x) { return !!(S.selSnap && S.selSnap.xid === x.id && S.ed.piece === S.selSnap.id && selSnapOf(x, S.selSnap.id) !== S.selSnap.sn); }
  function resetPiece(x, id) {
    var m = magicEl(x, id), a = addOf(x, id), keepShow = mShown(x, id);
    if (m && m.orig) { m.x = m.orig.x; m.y = m.orig.y; m.w = m.orig.w; m.h = m.orig.h; if (m.orig.src) { m.src = m.orig.src.slice(); } if (m.orig.color) m.color = m.orig.color; if (m.orig.txt != null) m.txt = m.orig.txt; m.panel = m.orig.panel || m.panel; m.cut = false; }
    if (a && a.picOrig) { a.pic = a.picOrig; delete a.picPrev; delete a.sharp; delete a.cutBg; }
    if (x.sr.style) delete x.sr.style[id]; if (x.sr.sizes) delete x.sr.sizes[id]; if (!keepShow) pieceOf(x.sr, id).show = false;
  }
  function cropStart() { var x = forward(), id = S.ed && S.ed.piece, m = x && magicEl(x, id); if (!m || !Array.isArray(m.src)) return; S.crop = { id: id, src: m.src.slice(), xid: x.id }; render(); }
  function cropEnd(keep) { var x = forward(), c = S.crop; if (!c) return; if (!keep && x) { var m = magicEl(x, c.id); if (m) { pushHist(); m.src = c.src.slice(); repaint(x); } } S.crop = null; render(); }
  function cropZoom(x, id, k) {   // k < 1 shows less (zooms in), > 1 shows more; the frame stays, the picture's shape is kept
    var m = magicEl(x, id); if (!m || !Array.isArray(m.src)) return;
    var cx = m.src[0] + m.src[2] / 2, cy = m.src[1] + m.src[3] / 2, w = clamp(m.src[2] * k, 0.02, 1), h = clamp(m.src[3] * k, 0.02, 1);
    m.src = [clamp(cx - w / 2, 0, 1 - w), clamp(cy - h / 2, 0, 1 - h), w, h];
  }
  function cropFit(x, id) { var m = magicEl(x, id); if (m && m.src0) m.src = m.src0.slice(); }
  function cropPan(x, id, dxPx, dyPx, boxW, boxH) {   // drag the picture inside its frame: moving it right shows more of its left
    var m = magicEl(x, id); if (!m || !Array.isArray(m.src)) return;
    var nx = m.src[0] - dxPx / boxW * m.src[2], ny = m.src[1] - dyPx / boxH * m.src[3];
    m.src[0] = clamp(nx, 0, 1 - m.src[2]); m.src[1] = clamp(ny, 0, 1 - m.src[3]);
  }
  function detachLine(x, id) { var m = magicEl(x, id); if (!m) return; if (m.k === 'panel') x.sr.magic.els.forEach(function (o) { if (o.k === 'text' && o.panel === m.id) o.panel = false; }); else if (m.k === 'text') m.panel = false; }
  function pickReplacement(id) { var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none'; f.addEventListener('change', function () { var fl = f.files && f.files[0]; f.remove(); if (!fl) return; fileToCanvas(fl).then(function (cv) { var x = forward(); if (!x) return; pushHist(); var a = addOf(x, id), m = magicEl(x, id), D = designOf(x); if (a) { a.picPrev = a.pic; a.pic = picRegKey({ img: cv }); } else if (m) { var b = tbBox(x, id), kt = tbKt(x), nid = addPhoto(x, { img: cv, label: fl.name.replace(/\.[a-z0-9]+$/i, '') }), na = addOf(x, nid); if (na && b) { na.x = b.x / kt; na.y = b.y / kt; na.w = b.w / kt; na.h = b.h / kt; } pieceOf(x.sr, id).show = false; S.ed.piece = nid; } repaint(x); render(); toast('Picture replaced; it keeps the frame. Undo puts the old one back.', 'ok'); }).catch(function (e) { toast(e.message || 'The picture could not be used.', 'err'); }); }); document.body.appendChild(f); f.click(); }
  var STYLE_KEYS = ['font', 'weight', 'px', 'italic', 'under', 'caps', 'color', 'align', 'lh', 'ls'];
  function tbUnits(x, sel) {   // v4.9.1: what moves as one — a box with its lines, a group, or a loose piece
    var units = {}, order = [];
    var addMover = function (u, mv) { if (u.movers.indexOf(mv) < 0) u.movers.push(mv); };
    sel.forEach(function (id) {
      var m = magicEl(x, id), mv = tbMover(x, id), key = m && m.grp ? 'g:' + m.grp : 'p:' + mv;
      if (!units[key]) { units[key] = { key: key, movers: [] }; order.push(key); }
      if (m && m.grp) x.sr.magic.els.forEach(function (o) { if (o.grp === m.grp && mShown(x, o.id)) addMover(units[key], tbMover(x, o.id)); });
      else addMover(units[key], mv);
    });
    return order.map(function (k) {
      var u = units[k], bs = u.movers.map(function (mv) { return tbBox(x, mv); }).filter(Boolean); if (!bs.length) return null;
      var l = Math.min.apply(null, bs.map(function (b) { return b.x; })), t = Math.min.apply(null, bs.map(function (b) { return b.y; })), r = Math.max.apply(null, bs.map(function (b) { return b.x + b.w; })), bt = Math.max.apply(null, bs.map(function (b) { return b.y + b.h; }));
      u.b = { x: l, y: t, w: r - l, h: bt - t }; return u;
    }).filter(Boolean);
  }
  function moveUnit(x, u, ddx, ddy) { var kt = tbKt(x); u.movers.forEach(function (mv) { var st = pieceOf(x.sr, mv); if (ddx) st.dx = Math.round((+st.dx || 0) + ddx / kt); if (ddy) st.dy = Math.round((+st.dy || 0) + ddy / kt); tidy(x.sr, mv); }); }
  function makeLive(x, m) {   // v4.10.1: printed words become type; the print is covered with the colour round it (a new copy, so Undo brings it back)
    if (!m || m.k !== 'text' || m.live || !S.magicImg || !Array.isArray(m.src)) { if (m) m.live = true; return; }
    var src = S.magicImg, cv = document.createElement('canvas'); cv.width = src.width || src.naturalWidth; cv.height = src.height || src.naturalHeight; cv.getContext('2d').drawImage(src, 0, 0);
    var r = mBoxPx(m, cv), p = Math.max(2, Math.round(r.h * 0.12)); r = { x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p };
    var rg = mRing(cv, r); if (rg && rg.c) { var g = cv.getContext('2d'); g.fillStyle = 'rgb(' + rg.c.join(',') + ')'; g.fillRect(r.x, r.y, r.w, r.h); }
    S.magicImg = cv; S.baseVer = (S.baseVer || 0) + 1; m.live = true; m.cleared = true;
    if (!m.color && rg && rg.c) m.color = IxAdLayouts.textOn('#' + rg.c.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('')).color;
  }
  function boxLines(x, pid) { return x.sr.magic.els.filter(function (o) { return o.k === 'text' && o.panel === pid && mShown(x, o.id); }).sort(function (a, b) { return a.y - b.y; }); }
  function zMove(x, id, how) {   // v4.10.2: one stacking order; a box with its lines is one unit; only pieces on the ad count as steps
    var L = IxAdLayouts.LAYOUTS[x.sr.layout]; if (!L) return false;
    var order = IxAdLayouts.elsFor(L, x.sr).map(function (e) { return e.id || e.slot; }).filter(function (k, i, a) { return k && a.indexOf(k) === i; });
    var kidOf = function (k) { var m = magicEl(x, k); return m && m.k === 'text' && m.panel && order.indexOf(m.panel) > -1 ? m.panel : null; };
    var units = []; order.forEach(function (k) { if (kidOf(k)) return; units.push([k].concat(order.filter(function (q) { return kidOf(q) === k; }))); });
    var on = function (u) { return mShown(x, u[0]) || !!addOf(x, u[0]); };
    var mv = magicEl(x, id), key = mv && mv.k === 'text' && kidOf(id) ? kidOf(id) : id, ui = -1; units.forEach(function (u, i) { if (u[0] === key) ui = i; }); if (ui < 0) return false;
    var u = units.splice(ui, 1)[0], j = ui;
    if (how === 'front') j = units.length; else if (how === 'bottom') j = 0;
    else if (how === 'fwd') { j = ui; while (j < units.length && !on(units[j])) j++; j = Math.min(units.length, j + 1); }
    else { j = ui - 1; while (j >= 0 && !on(units[j])) j--; j = Math.max(0, j); }
    var passed = j > ui ? units.slice(ui, j) : units.slice(j, ui);   // v4.10.4: the pieces it now goes over or under
    var lift = function (k) { var m = magicEl(x, k); if (m && !m.lifted && !m.added) pieceOf(x.sr, k).layer = 1; };   // a piece still printed in the flat picture can't change places, so lift it off
    u.forEach(lift); passed.forEach(function (q) { if (on(q)) q.forEach(lift); });
    units.splice(j, 0, u); x.sr.zorder = [].concat.apply([], units); return true;
  }
  function kitDesc(x, pt) {   // what the part was, in plain words: "Green box · white · capitals"
    var h = pt.head, lines = h.k === 'panel' ? pt.kids : [h], out = [];
    if (h.k === 'panel') out.push(colourWord(mFill(x, h)) + ' box');
    var l0 = lines[0]; if (l0) { if (hex(l0.color)) out.push(colourWord(hex(l0.color)) + ' words'); if (l0.txt && l0.txt === String(l0.txt).toUpperCase() && /[A-Z]/.test(l0.txt)) out.push('capitals'); if ((+l0.weight || 400) >= 600) out.push('bold'); if (l0.font === 'serif') out.push('serif'); }
    if (lines.length > 1) out.push(lines.length + ' lines');
    return out.join(' \u00b7 ');
  }
  function colourWord(h) {   // a rough everyday name for a colour
    h = hex(h); if (!h) return 'Plain'; var r = parseInt(h.substr(1, 2), 16), g = parseInt(h.substr(3, 2), 16), b = parseInt(h.substr(5, 2), 16), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, sat = mx === mn ? 0 : (mx - mn) / (255 - Math.abs(mx + mn - 255));
    if (sat < 0.15) return l > 0.85 ? 'White' : l < 0.2 ? 'Black' : 'Grey';
    var hue = mx === r ? ((g - b) / (mx - mn) + 6) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; hue *= 60;
    var nm = hue < 15 || hue >= 330 ? 'Red' : hue < 40 ? 'Orange' : hue < 65 ? 'Yellow' : hue < 165 ? 'Green' : hue < 200 ? 'Teal' : hue < 250 ? 'Blue' : hue < 290 ? 'Purple' : 'Pink';
    if (nm === 'Red' && l > 0.45) nm = 'Pink'; if (nm === 'Blue' && l > 0.65 || nm === 'Purple' && l > 0.65) nm = 'Lavender';
    return (l < 0.3 && nm !== 'Lavender' ? 'Dark ' + nm.toLowerCase() : nm);
  }
  function kitRowHTML(x, pt) {
    var h = pt.head, on = pt.ids.some(function (id) { return mShown(x, id); }), ids = pt.ids.join(','), face;
    if (h.k === 'image') face = '<canvas class="am-kitpic" data-kitpic="' + h.id + '"></canvas>';
    else {
      var box = h.k === 'panel' ? h : null, lines = box ? pt.kids : [h], ink = function (m) { return hex(m.color) || (box ? IxAdLayouts.textOn(mFill(x, box)).color : INK); };
      face = '<div class="am-kitwd" style="background:' + (box ? mFill(x, box) : (hex(x.sr.magic.bg0) || '#FFFFFF')) + ' !important">' + (lines.length ? lines.map(function (m) { return '<span style="color:' + ink(m) + ' !important;font-weight:' + (m.weight || 400) + ';font-style:' + (m.italic ? 'italic' : 'normal') + (m.font === 'serif' ? ';font-family:Georgia,serif' : '') + '">' + esc(m.txt || '') + '</span>'; }).join('') : '<span>&nbsp;</span>') + '</div>';
    }
    var tools = h.k === 'image' && !h.use ? (S.cutBusy === h.id ? '<span class="am-light">Removing background\u2026</span>' : h.cut ? '<span class="am-light">Background removed</span>' : '<a href="#" class="am-up" data-act="mCutOut" data-k="' + h.id + '">Remove background</a>') : '';
    return '<div class="am-kit' + (on ? ' on' : '') + (h.k === 'image' ? ' pic' : '') + '" draggable="true" data-kit="' + ids + '" title="Drag onto the ad">' + face +
      '<div class="am-kitf"><span class="nm">' + esc(h.k === 'image' ? (h.use === 'logo' ? 'Logo as printed' : 'Picture') : kitDesc(x, pt) || 'Line') + '</span>' + tools +
      (on ? '<button type="button" class="am-mbtn" data-act="kitOff" data-v="' + ids + '">Take off</button>' : '<button type="button" class="am-mbtn back" data-act="kitOn" data-v="' + ids + '">Put on</button>') + '</div></div>';
  }
  function kitHTML(x) {
    var c = cust() || {}, parts = kitParts(x), bgOn = !x.sr.magic.bgOff, bg0 = hex(x.sr.magic.bg0) || '#FFFFFF';
    var hasLogo = !!(c.logo || c.logoLight || S.logoNewUrl), logoIn = x.sr.magic.els.some(function (m) { return m.use === 'logo' && m.added && mShown(x, m.id); });
    var shown = {}; x.sr.magic.els.forEach(function (m) { if (m.k === 'text' && mShown(x, m.id)) shown[String(m.txt || '').trim()] = 1; });
    var contacts = [['phone', c.phone], ['website', c.website], ['email', c.email]].filter(function (q) { return q[1] && !shown[String(q[1]).trim()]; });
    var st = S.improve && S.improve.magic, sharp = st && st.busy ? '<span class="am-light">Sharpening\u2026 ' + (st.secs || 0) + 's</span>' : st && st.url ? '<span class="am-light">Pictures sharpened</span> <a href="#" class="am-up" data-act="pImproveShow" data-k="magic" data-v="' + (st.on ? 'before' : 'after') + '">' + (st.on ? 'use the originals' : 'use the sharpened') + '</a>' : '<button type="button" class="am-btn2" data-act="pImprove" data-k="magic">Sharpen all pictures</button>';
    var sec = function (t, sub, body) { return body ? '<div class="am-msec"><div class="am-mgh">' + t + (sub ? ' <span class="am-light">' + sub + '</span>' : '') + '</div>' + body + '</div>' : ''; };
    var pics = parts.filter(function (pt) { return pt.head.k === 'image'; }), words = parts.filter(function (pt) { return pt.head.k !== 'image'; });
    var selBox = magicEl(x, S.ed.piece), into = selBox && selBox.k === 'panel' ? selBox : selBox && selBox.k === 'text' && selBox.panel ? magicEl(x, selBox.panel) : null;
    var logoRow = hasLogo ? (logoIn ? '<span class="am-light">The customer\u2019s logo is on the ad.</span>' : '<button type="button" class="am-madd" data-act="mAddLogo">+ The customer\u2019s logo</button>') :
      '<div class="am-light" style="margin-bottom:4px">No logo file on the customer record. Paste a link to the logo file:</div><input class="am-inp" data-logonew="1" placeholder="https://\u2026 (Uploadcare or any image link)" value="' + esc(S.logoNewUrl || '') + '">';
    return '<div class="am-mstep"><div class="am-mnote">Every part of the ad as it was printed, as a head start. Drag one onto the ad, or Put on to set it where it sat. Once it is on, click it to change its words, font, size and colours.</div>' +
      sec('Background', '', '<div class="am-kitbg' + (bgOn ? ' on' : '') + '"><i class="am-mdot" style="background:' + bg0 + ' !important"></i><span class="nm">The ad\u2019s colour ' + bg0 + '</span>' + (bgOn ? '<button type="button" class="am-mbtn" data-act="kitBg" data-v="off">Take off</button>' : '<button type="button" class="am-mbtn back" data-act="kitBg" data-v="on">Put on</button>') + '</div>') +
      sec('Logo', 'from the customer record', logoRow) +
      sec('Words', 'a box comes with its lines', '<div class="am-kitlist">' + words.map(function (pt) { return kitRowHTML(x, pt); }).join('') + '</div>' + contacts.map(function (q) { return '<button type="button" class="am-madd" data-act="mAddLine" data-v="' + esc(q[1]) + '">+ ' + esc(q[1]) + ' <span class="am-light">from the record</span></button>'; }).join('')) +
      sec('A new line', into ? 'goes into the selected box' : 'select a box on the ad to put it in the box', '<div class="am-kitnew"><input class="am-inp" id="am-kitnew" placeholder="Type the words"><button type="button" class="am-btn2" data-act="kitNewLine">Add</button></div>') +
      sec('Buttons', 'a box with its words; change either once on', '<div class="am-addrow">' + BUTTON_WORDS.map(function (b) { return '<button type="button" class="am-btn2" data-act="kitButton" data-v="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') + '</div><div class="am-kitnew" style="margin-top:6px"><input class="am-inp" id="am-kitbtn" placeholder="Your own words for a button"><button type="button" class="am-btn2" data-act="kitButton">Add</button></div>') +
      sec('Social icons', 'in their own colours', '<div class="am-addrow">' + Object.keys(SOCIAL_ICONS).map(function (k) { return '<button type="button" class="am-btn2 am-soc" data-act="kitSocial" data-v="' + k + '"><i style="background:' + SOCIAL_ICONS[k].color + ' !important"></i>' + SOCIAL_ICONS[k].label + '</button>'; }).join('') + '</div>') +
      sec('Shapes', 'blank, any colour once on', '<div class="am-addrow"><button type="button" class="am-btn2" data-act="addShapeX" data-v="box">+ Box</button><button type="button" class="am-btn2" data-act="addShapeX" data-v="rounded">+ Rounded</button><button type="button" class="am-btn2" data-act="addShapeX" data-v="circle">+ Circle</button></div>') +
      sec('Pictures', '', '<div class="am-addrow" style="margin-bottom:8px"><button type="button" class="am-btn2 dark" data-act="addOwnPic">+ Add a picture</button><span class="am-light">or drop one on the ad, or paste (\u2318V). Small pictures go through the conditioner.</span></div>' + (pics.length ? '<div class="am-kitsharp">' + sharp + '</div><div class="am-kitlist">' + pics.map(function (pt) { return kitRowHTML(x, pt); }).join('') + '</div>' : '')) +
      '<div class="am-mfoot"><span class="am-light">' + parts.filter(function (pt) { return pt.ids.some(function (id) { return mShown(x, id); }); }).length + ' of ' + parts.length + ' parts on the ad</span><button type="button" class="am-btn2 dark" data-act="mStep" data-v="tune">Next: fine-tune \u2192</button></div></div>';
  }
  function kitFitPanels(x) {   // a box grows to keep its words inside (after a paint); true when something changed
    if (!x || !x.sr.magic || !x.sr.magic.kit || !x.paint || !x.paint.fit) return false;
    var fit = x.paint.fit, kt = tbKt(x), pad = 6 * kt, changed = false;   // v4.7.0: fit is in the ad's px
    x.sr.magic.els.forEach(function (p) {
      if (p.k !== 'panel' || !mShown(x, p.id) || !fit[p.id] || !fit[p.id].box) return;
      var pb = fit[p.id].box, kids = x.sr.magic.els.filter(function (m) { return m.k === 'text' && m.panel === p.id && mShown(x, m.id) && fit[m.id] && (fit[m.id].box || fit[m.id].cell); });
      if (!kids.length) return;
      kids.sort(function (a, b) { return a.y - b.y; });   // v4.7.0: lines in a box stack; a bigger line pushes the ones under it down
      var prevB = null; kids.forEach(function (m) { var b0 = fit[m.id].box || fit[m.id].cell; if (prevB != null && b0.y < prevB + 2 * kt) { var push = prevB + 2 * kt - b0.y, sk0 = pieceOf(x.sr, m.id); sk0.dy = Math.round((+sk0.dy || 0) + push / kt); b0 = { x: b0.x, y: b0.y + push, w: b0.w, h: b0.h }; fit[m.id] = Object.assign({}, fit[m.id], { box: b0 }); changed = true; } prevB = b0.y + b0.h; });
      var bx = kids.map(function (m) { return fit[m.id].box || fit[m.id].cell; });
      var l = Math.min.apply(null, bx.map(function (b) { return b.x; })) - pad, t = Math.min.apply(null, bx.map(function (b) { return b.y; })) - pad;
      var r = Math.max.apply(null, bx.map(function (b) { return b.x + b.w; })) + pad, b2 = Math.max.apply(null, bx.map(function (b) { return b.y + b.h; })) + pad;
      var gl = Math.max(0, pb.x - l), gt = Math.max(0, pb.y - t), gr = Math.max(0, r - (pb.x + pb.w)), gb = Math.max(0, b2 - (pb.y + pb.h));
      if (gl + gt + gr + gb < 1) return;
      var st = pieceOf(x.sr, p.id); st.dx = Math.round((+st.dx || 0) - gl / kt); st.dy = Math.round((+st.dy || 0) - gt / kt); st.dw = Math.round((+st.dw || 0) + (gl + gr) / kt); st.dh = Math.round((+st.dh || 0) + (gt + gb) / kt);
      kids.forEach(function (m) { var sk = pieceOf(x.sr, m.id); sk.dx = Math.round((+sk.dx || 0) + gl / kt); sk.dy = Math.round((+sk.dy || 0) + gt / kt); });   // the words stay where they were
      changed = true;
    });
    return changed;
  }
  function kitMore(x, id, side, trim) {   // a picture's cut widened back into the source ad · v4.7.0: or trimmed
    var m = magicEl(x, id); if (!m || !Array.isArray(m.src)) return;
    var sr0 = m.src.slice(), d = KIT_MORE, kx = m.w / sr0[2], ky = m.h / sr0[3];
    if (trim) { var dt0 = Math.min(d, sr0[side === 't' || side === 'b' ? 3 : 2] * 0.5);
      if (side === 't') { m.src[1] += dt0; m.src[3] -= dt0; m.y += dt0 * ky; m.h -= dt0 * ky; } if (side === 'b') { m.src[3] -= dt0; m.h -= dt0 * ky; }
      if (side === 'l') { m.src[0] += dt0; m.src[2] -= dt0; m.x += dt0 * kx; m.w -= dt0 * kx; } if (side === 'r') { m.src[2] -= dt0; m.w -= dt0 * kx; }
      if (m.cut && S.magicCuts) { delete S.magicCuts[m.id]; m.cut = false; } return; }
    if (side === 't') { var dt = Math.min(d, sr0[1]); m.src[1] -= dt; m.src[3] += dt; m.y = Math.max(0, m.y - dt * ky); m.h = Math.min(1, m.h + dt * ky); }
    if (side === 'b') { var db = Math.min(d, 1 - sr0[1] - sr0[3]); m.src[3] += db; m.h = Math.min(1 - m.y, m.h + db * ky); }
    if (side === 'l') { var dl = Math.min(d, sr0[0]); m.src[0] -= dl; m.src[2] += dl; m.x = Math.max(0, m.x - dl * kx); m.w = Math.min(1, m.w + dl * kx); }
    if (side === 'r') { var dr = Math.min(d, 1 - sr0[0] - sr0[2]); m.src[2] += dr; m.w = Math.min(1 - m.x, m.w + dr * kx); }
    if (m.cut && S.magicCuts) { delete S.magicCuts[m.id]; m.cut = false; }   // a cut-out no longer matches the wider picture
  }
  function kitPut(x, ids, at) {   // show these parts; at = {x,y} fractions of the ad for the centre of the group, else where they sat
    var els = ids.map(function (id) { return magicEl(x, id); }).filter(Boolean); if (!els.length) return;
    els.forEach(function (m) { var st = pieceOf(x.sr, m.id); delete st.show; tidy(x.sr, m.id); });
    if (!at) return;
    var x0 = Math.min.apply(null, els.map(function (m) { return m.x; })), y0 = Math.min.apply(null, els.map(function (m) { return m.y; }));
    var x1 = Math.max.apply(null, els.map(function (m) { return m.x + m.w; })), y1 = Math.max.apply(null, els.map(function (m) { return m.y + m.h; }));
    var dx = clamp(at.x - (x0 + x1) / 2, -x0, 1 - x1), dy = clamp(at.y - (y0 + y1) / 2, -y0, 1 - y1);
    els.forEach(function (m) { m.x += dx; m.y += dy; });
  }
  function kitDraw() {   // the picture faces on the kit tiles
    var x = forward(); if (!x || !x.sr.magic) return;
    document.querySelectorAll('#' + MOUNT_ID + ' [data-kitpic]').forEach(function (cv) {
      var m = magicEl(x, cv.getAttribute('data-kitpic')); if (!m) return;
      var cut = m.cut && S.magicCuts && S.magicCuts[m.id], src = cut || S.magicImg; if (!src || !Array.isArray(m.src) && !cut) return;
      var iw = src.naturalWidth || src.width, ih = src.naturalHeight || src.height, r = cut ? [0, 0, 1, 1] : m.src;
      var sw = r[2] * iw, sh = r[3] * ih, k = Math.min(200 / sw, 110 / sh); cv.width = Math.max(1, Math.round(sw * k)); cv.height = Math.max(1, Math.round(sh * k));
      try { cv.getContext('2d').drawImage(src, r[0] * iw, r[1] * ih, sw, sh, 0, 0, cv.width, cv.height); } catch (e) { /* nothing to draw */ }
    });
    document.querySelectorAll('#' + MOUNT_ID + ' [data-kit]').forEach(function (t) {
      t.addEventListener('dragstart', function (ev) { ev.dataTransfer.setData('text/plain', 'am-kit:' + t.getAttribute('data-kit')); ev.dataTransfer.effectAllowed = 'copy'; });
    });
  }
  function kitWireStage(el, pic) {   // the ad takes a dropped part where it is dropped
    el.addEventListener('dragover', function (ev) { ev.preventDefault(); el.classList.add('am-drop'); });
    el.addEventListener('dragleave', function () { el.classList.remove('am-drop'); });
    el.addEventListener('drop', function (ev) {
      ev.preventDefault(); el.classList.remove('am-drop');
      var rr = pic.getBoundingClientRect(), at = { x: clamp((ev.clientX - rr.left) / rr.width, 0, 1), y: clamp((ev.clientY - rr.top) / rr.height, 0, 1) };
      var fl = ev.dataTransfer.files && ev.dataTransfer.files[0]; if (fl) { addOwnPicture(fl, at); return; }   // v4.8.0: a picture file dropped on the ad
      var d = ev.dataTransfer.getData('text/plain') || ''; if (d.indexOf('am-kit:') !== 0) return;
      var x = forward(); if (!x || !x.sr.magic) return;
      var ids = d.slice(7).split(','); pushHist(); kitPut(x, ids, at); S.ed.piece = ids[0]; repaint(x); render();
    });
  }
  function vImproveWait() {
    shell(colh('Improve this ad \u00b7 ' + shapeLabel(S.shape || 'banner')) + (S.improveErr ? '<div class="am-err">' + esc(S.improveErr) + '</div>' : '<div class="am-prog"><b>Rebuilding the ad in this shape</b><div class="am-note">A flat colour, every line typed again, the pictures laid on top: every piece ready to move, enlarge, take out or put back.</div><div class="bar"><i></i></div></div>'),
      barHTML('', ghost('back', W.back)), { right: null });
  }
  function adviceKey(x) { return x.id + ':' + JSON.stringify(x.sr).length; }
  function advHTML(x) {
    var a = S.adv && S.adv.id === x.id ? S.adv : null, open = a && a.list.filter(function (q) { return !q.done; });
    return '<div class="am-ssec am-adv"><div class="am-advh"><button type="button" class="am-btn2 ix-ai-btn" data-act="advAsk"' + (a && a.busy ? ' disabled' : '') + ' title="Claude looks at the ad as it stands and suggests changes for reading online. Nothing changes on its own.">' + (a && a.busy ? 'Looking\u2026' : 'What do you think?') + '</button><span>Suggestions for reading it online</span></div>' +
      (a && a.err ? '<div class="am-err">' + esc(a.err) + '</div>' : '') +
      (a && !a.busy && !a.err ? (open.length ? '<div class="am-advlist">' + a.list.map(function (q, i) { if (q.done) return ''; return '<div class="am-advrow"><span class="tx">' + esc(q.text) + '</span>' + (q.act ? '<button type="button" class="am-btn2" data-act="advApply" data-v="' + i + '">' + (q.act.kind === 'remove' ? 'Take it out' : 'Make it bigger') + '</button>' : '') + '<a href="#" class="am-up" data-act="advIgnore" data-v="' + i + '">Ignore</a></div>'; }).join('') + '</div>' : '<div class="am-note">' + (a.list.length ? 'All done. Ask again after more changes.' : 'Nothing to suggest; it reads well.') + '</div>') : '') + '</div>';
  }
  function pieceList(x) {   // what Claude may point at: id, what it is, its words, and how big it is on a phone
    var k = phoneScale(x), fit = (x.paint && x.paint.fit) || {}, out = [];
    if (x.sr.magic) x.sr.magic.els.forEach(function (m) { if (!mShown(x, m.id) || m.k === 'bg') return; out.push({ id: m.id, kind: m.k === 'text' ? 'words' : m.k === 'image' ? 'picture' : 'box', words: m.k === 'text' ? String(m.txt || '').slice(0, 120) : '', phonePx: fit[m.id] && fit[m.id].size ? Math.round(fit[m.id].size * k * 10) / 10 : null }); });
    else Object.keys(fit).forEach(function (key) { if (x.sr.style && x.sr.style[key] && x.sr.style[key].show === false) return; out.push({ id: key, kind: (PIECE_WORDS[key] || key), words: String(((x.words || S.words)[key]) || '').slice(0, 120), phonePx: fit[key].size ? Math.round(fit[key].size * k * 10) / 10 : null }); });
    return out;
  }
  function askAdvice() {
    var x = forward(), cfg = CFG(); if (!x || !x.paint) return;
    S.adv = { id: x.id, busy: true, err: '', list: [] }; render();
    if (!cfg.anthropicProxy) { S.adv.busy = false; S.adv.err = 'TA_CONFIG.anthropicProxy is missing on this page, so there is no one to ask.'; render(); return; }
    var pieces = pieceList(x), img = '';
    try { img = scaled(x.paint.canvas, 900).toDataURL('image/jpeg', 0.85).split(',')[1]; } catch (e) { /* words only */ }
    var content = (img ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img } }] : []).concat([{ type: 'text', text:
      'This is a ' + (S.shape || 'banner') + ' ad for an email newsletter, ' + ((S.shape || 'banner') === 'banner' ? '700 x 235' : '480 x 400') + ' px, seen about ' + PHONE_W + ' px wide on a phone. ' + (improveMode() ? 'The client already approved this art: keep it close to the art; the aim is only to make it better online.' : '') +
      ' Its pieces: ' + JSON.stringify(pieces) + '. Suggest up to 5 specific changes that would make it read better online (type too small on a phone, a fuzzy picture, crowding, a line that adds nothing, weak contrast). Do not rewrite the words or restyle the ad. Answer ONLY with JSON: {"suggestions":[{"text":"one plain sentence","action":"bigger"|"remove"|"none","piece":"the piece id, for bigger or remove"}]}.' }]);
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: CHECK_MODEL, max_tokens: 1200, system: 'You are an ad designer advising on a finished newsletter ad. You answer ONLY with JSON, no prose, no code fences.', messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('The Anthropic proxy answered HTTP ' + r.status + '.');
        var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
        try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('The answer could not be read.'); }
        var ids = {}; pieces.forEach(function (q) { ids[q.id] = 1; });
        S.adv.list = (obj.suggestions || []).filter(function (q) { return q && q.text; }).slice(0, 5).map(function (q) { var ok = (q.action === 'bigger' || q.action === 'remove') && ids[q.piece]; return { text: String(q.text), act: ok ? { kind: q.action, piece: String(q.piece) } : null, done: false }; });
        S.adv.busy = false; render();
      }).catch(function (e) { if (S.adv) { S.adv.busy = false; S.adv.err = e.message || 'The question failed.'; } render(); });
  }
  function applyAdvice(x, q) {
    if (!q.act) return;
    if (q.act.kind === 'remove') { if (x.sr.magic) mRemoveIds(x, [q.act.piece]); else { var st = pieceOf(x.sr, styleKey(x, q.act.piece)); st.show = false; } return; }
    var kk = x.sr.magic ? q.act.piece : styleKey(x, q.act.piece); x.sr.sizes = x.sr.sizes || {};
    x.sr.sizes[kk] = Math.min(IxAdLayouts.CONST.SIZE_MAX || 3, Math.round((x.sr.sizes[kk] != null ? x.sr.sizes[kk] : 1) * ADVICE_BIGGER * 100) / 100);
  }
  // v4.12.56: the proofs PDF is gone (ruled 2 Dec)
  function mStepOf(x) { return x && x.sr && x.sr.magic ? (x.mstep || 'remove') : ''; }
  function mShown(x, id) { var st = x.sr.style && x.sr.style[id]; return !(st && st.show === false); }
  function mFill(x, m) { var st = (x.sr.style && x.sr.style[m.id]) || {}; return hex(st.fill) || hex(m.color) || '#FFFFFF'; }
  function mStepBar(x) {
    var cur = mStepOf(x), steps = x.sr.magic.kit ? [['kit', '1', 'Parts'], ['tune', '2', 'Fine-tune']] : [['remove', '1', 'Remove'], ['add', '2', 'Add back'], ['tune', '3', 'Fine-tune']];   // v4.5.0 if (S.screen === 'clean') steps = steps.slice(0, 2);   // v4.2.0: Clean up has two
    return '<div class="am-msteps">' + steps.map(function (s) { return '<button type="button" class="' + (cur === s[0] ? 'on' : '') + '" data-act="mStep" data-v="' + s[0] + '"><i>' + s[1] + '</i>' + s[2] + '</button>'; }).join('') + '</div>';
  }
  function mGroups(x) {   // boxes with their lines, pictures with the words inside them, then the loose lines
    var els = x.sr.magic.els, used = {}, groups = [];
    var inside = function (m, p) { var cx = m.x + m.w / 2, cy = m.y + m.h / 2; return cx >= p.x && cx <= p.x + p.w && cy >= p.y && cy <= p.y + p.h; };
    els.filter(function (m) { return m.k === 'panel'; }).forEach(function (p) { used[p.id] = 1; var kids = els.filter(function (m) { return m.k === 'text' && m.panel === p.id; }); kids.forEach(function (m) { used[m.id] = 1; }); groups.push({ head: p, kids: kids }); });
    els.filter(function (m) { return m.k === 'image'; }).forEach(function (p) { used[p.id] = 1; var kids = p.use ? [] : els.filter(function (m) { return m.k === 'text' && !used[m.id] && m.inPic && inside(m, p); }); kids.forEach(function (m) { used[m.id] = 1; }); groups.push({ head: p, kids: kids }); });
    var loose = els.filter(function (m) { return !used[m.id]; }); if (loose.length) groups.push({ head: null, kids: loose });
    return groups;
  }
  function magicRemoveHTML(x) {
    var e = S.ed, gone = 0;
    var row = function (m, kid) {
      var on = mShown(x, m.id), act;
      if (m.inPic) act = m.cleared ? '<span class="am-light">cleared from the picture</span>' : '<button type="button" class="am-mbtn" data-act="mClear" data-k="' + m.id + '" title="Paint these words out of the picture">Clear from picture</button>';
      else if (on) act = '<button type="button" class="am-mbtn" data-act="mRemove" data-k="' + m.id + '">Remove</button>';
      else { gone++; act = '<button type="button" class="am-mbtn back" data-act="mBack" data-k="' + m.id + '">Bring back</button>'; }

      return '<div class="am-mrow' + (kid ? ' kid' : '') + (on || m.inPic ? '' : ' gone') + (e.piece === m.id ? ' on' : '') + '"><span class="nm" data-act="pickPiece" data-v="' + m.id + '">' + (m.k === 'panel' ? '<i class="am-mdot" style="background:' + mFill(x, m) + ' !important"></i>' : '') + esc(magicName(x, m.id)) + '</span>' + act + '</div>';
    };
    var bgOn = mShown(x, 'mbg'); if (!bgOn) gone++;
    var bgRow = '<div class="am-mgrp"><div class="am-mrow' + (bgOn ? '' : ' gone') + '"><span class="nm"><i class="am-mdot" style="background:' + (hex(x.sr.magic.bg) || '#FFFFFF') + ' !important"></i>Background</span>' + (bgOn ? '<button type="button" class="am-mbtn" data-act="mRemove" data-k="mbg" title="The ad goes plain white">Remove</button>' : '<button type="button" class="am-mbtn back" data-act="mBack" data-k="mbg">Bring back</button>') + '</div></div>';
    var body = bgRow + mGroups(x).map(function (gp) { return '<div class="am-mgrp">' + (gp.head ? row(gp.head, false) : '<div class="am-mgh">Lines</div>') + gp.kids.map(function (m) { return row(m, !!gp.head); }).join('') + '</div>'; }).join('');
    return '<div class="am-mstep"><div class="am-mnote">The ad as printed. Strike what you don\u2019t want; its spot is cleaned behind it. Nothing is added at this step. A box and its lines go separately, so you can drop the words and keep the box.</div>' + body +
      '<div class="am-mfoot"><span class="am-light">' + (gone ? gone + ' removed' : 'Nothing removed yet') + '</span><button type="button" class="am-btn2 dark" data-act="mStep" data-v="add">Next: add back \u2192</button></div></div>';
  }
  function mBoxColours(x) {
    var out = [], add = function (v) { v = hex(v); if (v && out.indexOf(v) < 0) out.push(v); };
    x.sr.magic.els.forEach(function (m) { if (m.k === 'panel') add(m.color); }); add(x.sr.magic.bg); (S.adColours || []).forEach(add); var cl = colours(); add(cl.main); add(cl.accent); add(WHITE); add(INK);
    return out.slice(0, 10);
  }
  function magicAddHTML(x) {
    var e = S.ed, els = x.sr.magic.els, c = cust() || {}, selBox = magicEl(x, e.piece), into = selBox && selBox.k === 'panel' ? selBox : null;
    var back = els.filter(function (m) { return !m.inPic && !mShown(x, m.id); });
    var shownTxt = {}; els.forEach(function (m) { if (m.k === 'text' && (mShown(x, m.id) || !m.inPic)) shownTxt[String(m.txt || '').trim()] = 1; });   // shown, or already offered under Bring back
    var lines = (S.srcs || []).reduce(function (acc, r) { var L = r.snap && r.snap.read && r.snap.read.layout; (L && L.elements || []).forEach(function (el) { if (el.kind === 'text' && el.text) acc.push(el.text); }); return acc; }, []).concat(poolLines());
    var seen = {}, adds = lines.filter(function (l) { l = String(l || '').trim(); if (!l || seen[l] || shownTxt[l]) return false; seen[l] = 1; return true; });
    var contacts = [['phone', c.phone], ['website', c.website], ['email', c.email]].filter(function (q) { return q[1] && !shownTxt[String(q[1]).trim()]; });
    var hasLogo = !!(c.logo || c.logoLight || S.logoNewUrl), logoIn = els.some(function (m) { return m.use === 'logo' && mShown(x, m.id); });
    var sec = function (t, sub, body) { return body ? '<div class="am-msec"><div class="am-mgh">' + t + (sub ? ' <span class="am-light">' + sub + '</span>' : '') + '</div>' + body + '</div>' : ''; };
    return '<div class="am-mstep"><div class="am-mnote">Put back what the ad needs. Select a box on the ad first and a line goes into it.' + (into ? ' <b>Lines go into: ' + esc(magicName(x, into.id)) + '</b>' : '') + '</div>' +
      sec('Bring back', 'removed at step 1', (mShown(x, 'mbg') ? '' : '<button type="button" class="am-madd" data-act="mBack" data-k="mbg">+ Background</button>') + back.map(function (m) { return '<button type="button" class="am-madd" data-act="mBack" data-k="' + m.id + '">+ ' + esc(magicName(x, m.id)) + '</button>'; }).join('')) +
      sec('A box', 'in a colour from the ad', '<div class="am-swrow">' + mBoxColours(x).map(function (h) { return '<button type="button" class="am-swb" style="background:' + h + ' !important" data-act="mAddBox" data-v="' + h + '" title="Add a box in ' + h + '"></button>'; }).join('') + '</div>') +
      sec('Words', 'every line the reader found', adds.length || els.some(function (m) { return m.k === 'text'; }) ? magicTilesHTML(x) : '') +   // v4.2.0: tiles
      sec('From the customer record', '', (hasLogo && !logoIn ? '<button type="button" class="am-madd" data-act="mAddLogo">+ The customer\u2019s logo file</button>' : '') + contacts.map(function (q) { return '<button type="button" class="am-madd" data-act="mAddLine" data-v="' + esc(q[1]) + '">+ ' + esc(q[1]) + '</button>'; }).join('')) +
      '<div class="am-mfoot"><a href="#" class="am-up" data-act="mStep" data-v="remove">\u2190 Back to Remove</a>' + (S.screen === 'clean' ? '<button type="button" class="am-btn2 dark" data-act="cleanGo">Done: make concepts \u2192</button>' : '<button type="button" class="am-btn2 dark" data-act="mStep" data-v="tune">Done: fine-tune \u2192</button>') + '</div></div>';
  }
  function mNewId(x) { return 'n' + (x.sr.magic.els.length + 1) + '_' + (Date.now() % 100000); }
  function mAddLine(x, text) {
    var into = magicEl(x, S.ed.piece); if (!into || into.k !== 'panel') into = null;
    var o = { id: mNewId(x), k: 'text', txt: text, font: 'sans', weight: 700, italic: false, color: null, align: 'left', lines: 1, added: true, panel: false };
    if (into) {
      var sibs = x.sr.magic.els.filter(function (m) { return m.k === 'text' && m.panel === into.id && mShown(x, m.id) && !m.inPic; });
      var bottom = sibs.reduce(function (a, m) { return Math.max(a, m.y + m.h); }, 0), y = bottom ? bottom + 0.006 : into.y + into.h * 0.08;
      var h = Math.min(NEW_LINE.h, into.y + into.h - y - 0.006); if (h < 0.04) { h = Math.min(NEW_LINE.h, into.h * 0.3); y = into.y + into.h - h - 0.006; }
      Object.assign(o, { x: into.x + into.w * 0.06, y: y, w: into.w * 0.88, h: h, panel: into.id, align: sibs[0] ? sibs[0].align : 'left', weight: sibs[0] ? sibs[0].weight : 700 });
    } else Object.assign(o, NEW_LINE);
    x.sr.magic.els.push(o); return o.id;
  }
  // ── Clean up: brush, box or colour select; fill with the colour round it, a colour, or AI fill. Zoom to 800%. ──
  function openCleanup(o) {
    var src = o.img.getContext ? o.img : imgToCanvas(o.img), W = src.width, H = src.height;
    var base = document.createElement('canvas'); base.width = W; base.height = H; var bg = base.getContext('2d'); bg.drawImage(src, 0, 0);
    var mask = document.createElement('canvas'); mask.width = W; mask.height = H; var mg = mask.getContext('2d');
    var cu = { tool: o.tool || 'brush', size: 24, zoom: 1, colour: '#FFFFFF', hist: [], busy: false, edited: false, picking: false };
    S.cu = cu;
    var root = document.createElement('div'); root.className = 'am-cu';
    root.innerHTML = '<div class="am-cuw" role="dialog" aria-label="Clean up"><div class="am-cuh"><b>Clean up</b><span class="am-light">' + esc(o.title || '') + '</span><a href="#" class="am-up am-cux" data-cu="cancel">cancel</a></div>' +
      '<div class="am-cut"><div class="am-seg">' + [['brush', 'Brush'], ['box', 'Box'], ['wand', 'Select a colour']].map(function (t) { return '<button type="button" data-cu="tool" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<label class="am-cusz">Size <input type="range" min="4" max="120" step="2" value="24" data-cu="size"></label><span class="sep"></span>' +
      '<button type="button" class="am-btn2" data-cu="zout">\u2212</button><span class="am-cuzv">100%</span><button type="button" class="am-btn2" data-cu="zin">+</button><button type="button" class="am-btn2" data-cu="fit">Fit</button><span class="sep"></span>' +
      '<button type="button" class="am-btn2" data-cu="undo">\u21b6 Undo</button><button type="button" class="am-btn2" data-cu="clear">Clear selection</button></div>' +
      '<div class="am-cuv"><div class="am-cuc"></div></div>' +
      '<div class="am-cuf"><span class="am-light">Fill the selection</span><button type="button" class="am-btn2" data-cu="around" title="Blend in from the pixels round it">From around</button>' +
      '<span class="am-cucol"><button type="button" class="am-btn2" data-cu="colour">With colour</button><input type="color" value="#FFFFFF" data-cu="col" aria-label="Fill colour"><button type="button" class="am-btn2" data-cu="eye" title="Pick the fill colour from the picture">\u2316</button></span>' +
      '<button type="button" class="am-btn2 dark" data-cu="ai" title="AI repaints the selection to match what is round it">AI fill</button><span class="am-custat"></span>' +
      '<span style="flex:1"></span><a href="#" class="am-up" data-cu="cancel">cancel</a><button type="button" class="am-btn2 dark" data-cu="use">Use this</button></div></div>';
    document.body.appendChild(root);
    var box = root.querySelector('.am-cuc'), view = root.querySelector('.am-cuv'), stat = root.querySelector('.am-custat');
    base.className = 'am-cuimg'; var ov = document.createElement('canvas'); ov.width = W; ov.height = H; ov.className = 'am-cuov'; var og = ov.getContext('2d');
    box.appendChild(base); box.appendChild(ov);
    var drawOv = function () { og.clearRect(0, 0, W, H); og.globalCompositeOperation = 'source-over'; og.drawImage(mask, 0, 0); og.globalCompositeOperation = 'source-in'; og.fillStyle = 'rgba(224,69,123,0.5)'; og.fillRect(0, 0, W, H); og.globalCompositeOperation = 'source-over'; };
    var snap = function () { var c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(base, 0, 0); var m = document.createElement('canvas'); m.width = W; m.height = H; m.getContext('2d').drawImage(mask, 0, 0); cu.hist.push({ b: c, m: m }); if (cu.hist.length > CU_UNDO) cu.hist.shift(); };
    var fitZ = function () { return Math.min((view.clientWidth - 24) / W, (view.clientHeight - 24) / H); };
    var setZoom = function (z, cx, cy) {
      var r = view.getBoundingClientRect(), fx = cx == null ? 0.5 : cx, fy = cy == null ? 0.5 : cy;
      var ax = (view.scrollLeft + view.clientWidth * fx) / (W * cu.zoom), ay = (view.scrollTop + view.clientHeight * fy) / (H * cu.zoom);
      cu.zoom = Math.max(0.05, Math.min(8, z)); box.style.width = Math.round(W * cu.zoom) + 'px'; box.style.height = Math.round(H * cu.zoom) + 'px';
      view.scrollLeft = ax * W * cu.zoom - view.clientWidth * fx; view.scrollTop = ay * H * cu.zoom - view.clientHeight * fy;
      root.querySelector('.am-cuzv').textContent = Math.round(cu.zoom * 100) + '%';
    };
    var focus = function (f) {   // fit a region (fractions) with room round it, centred
      var rw = f.w * W * 3, rh = f.h * H * 3, z = Math.min(8, Math.max(fitZ(), Math.min((view.clientWidth - 24) / Math.max(rw, 40), (view.clientHeight - 24) / Math.max(rh, 40))));
      cu.zoom = z; box.style.width = Math.round(W * z) + 'px'; box.style.height = Math.round(H * z) + 'px';
      view.scrollLeft = (f.x + f.w / 2) * W * z - view.clientWidth / 2; view.scrollTop = (f.y + f.h / 2) * H * z - view.clientHeight / 2;
      root.querySelector('.am-cuzv').textContent = Math.round(z * 100) + '%';
    };
    var paintTools = function () {
      root.querySelectorAll('[data-cu="tool"]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === cu.tool && !cu.picking); });
      root.querySelector('[data-cu="eye"]').classList.toggle('on', cu.picking);
      root.querySelector('.am-cusz').style.visibility = cu.tool === 'brush' ? 'visible' : 'hidden';
      box.style.cursor = cu.picking ? 'copy' : cu.tool === 'wand' ? 'pointer' : 'crosshair';
      root.querySelectorAll('[data-cu="around"],[data-cu="colour"],[data-cu="ai"],[data-cu="use"],[data-cu="undo"],[data-cu="clear"]').forEach(function (b) { b.disabled = cu.busy; });
    };
    var hasMask = function () { var b = maskBox(); return !!b; };
    var maskBox = function () {
      var md = mg.getImageData(0, 0, W, H).data, x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (md[(y * W + x) * 4 + 3] > 127) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    };
    var at = function (ev) { var r = base.getBoundingClientRect(); return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H }; };
    var wand = function (p) {
      var bd = bg.getImageData(0, 0, W, H).data, md = mg.getImageData(0, 0, W, H), mdd = md.data, sx = Math.floor(p.x), sy = Math.floor(p.y); if (sx < 0 || sy < 0 || sx >= W || sy >= H) return;
      var o0 = (sy * W + sx) * 4, c = [bd[o0], bd[o0 + 1], bd[o0 + 2]], seen = new Uint8Array(W * H), stack = [sy * W + sx]; seen[sy * W + sx] = 1;
      while (stack.length) { var q = stack.pop(), qx = q % W, qy = (q - qx) / W, o = q * 4;
        if (Math.abs(bd[o] - c[0]) > CU_WAND_TOL || Math.abs(bd[o + 1] - c[1]) > CU_WAND_TOL || Math.abs(bd[o + 2] - c[2]) > CU_WAND_TOL) continue;
        mdd[o] = mdd[o + 1] = mdd[o + 2] = mdd[o + 3] = 255;
        if (qx > 0 && !seen[q - 1]) { seen[q - 1] = 1; stack.push(q - 1); } if (qx < W - 1 && !seen[q + 1]) { seen[q + 1] = 1; stack.push(q + 1); }
        if (qy > 0 && !seen[q - W]) { seen[q - W] = 1; stack.push(q - W); } if (qy < H - 1 && !seen[q + W]) { seen[q + W] = 1; stack.push(q + W); } }
      mg.putImageData(md, 0, 0);
      mg.save(); mg.globalCompositeOperation = 'source-over'; mg.shadowColor = '#fff'; mg.shadowBlur = 0; mg.restore();
    };
    var grow = function (n) {   // a pixel or two more round the selection, so no fringe of the old print is left
      var t = document.createElement('canvas'); t.width = W; t.height = H; var tg = t.getContext('2d');
      for (var dx = -n; dx <= n; dx++) for (var dy = -n; dy <= n; dy++) if (dx * dx + dy * dy <= n * n) tg.drawImage(mask, dx, dy);
      mg.drawImage(t, 0, 0);
    };
    var drag = null;
    box.addEventListener('mousedown', function (ev) {
      if (cu.busy || ev.button !== 0) return; ev.preventDefault(); var p = at(ev);
      if (cu.picking) { var pd = bg.getImageData(Math.max(0, Math.min(W - 1, Math.floor(p.x))), Math.max(0, Math.min(H - 1, Math.floor(p.y))), 1, 1).data; cu.colour = '#' + [pd[0], pd[1], pd[2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); root.querySelector('[data-cu="col"]').value = cu.colour; cu.picking = false; paintTools(); return; }
      snap();
      if (cu.tool === 'wand') { wand(p); drawOv(); return; }
      drag = { p0: p, last: p };
      if (cu.tool === 'brush') { mg.fillStyle = '#fff'; mg.beginPath(); mg.arc(p.x, p.y, cu.size / 2 / cu.zoom, 0, Math.PI * 2); mg.fill(); drawOv(); }
    });
    var mm = function (ev) {
      if (!drag) return; var p = at(ev);
      if (cu.tool === 'brush') { mg.strokeStyle = '#fff'; mg.lineWidth = cu.size / cu.zoom; mg.lineCap = 'round'; mg.beginPath(); mg.moveTo(drag.last.x, drag.last.y); mg.lineTo(p.x, p.y); mg.stroke(); drag.last = p; drawOv(); }
      else { drawOv(); og.strokeStyle = '#E0457B'; og.lineWidth = 2 / cu.zoom; og.strokeRect(Math.min(drag.p0.x, p.x), Math.min(drag.p0.y, p.y), Math.abs(p.x - drag.p0.x), Math.abs(p.y - drag.p0.y)); drag.last = p; }
    };
    var mu = function () { if (!drag) return; if (cu.tool === 'box') { var a = drag.p0, b = drag.last; mg.fillStyle = '#fff'; mg.fillRect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(b.x - a.x), Math.abs(b.y - a.y)); drawOv(); } drag = null; };
    window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu);
    view.addEventListener('wheel', function (ev) { if (!(ev.ctrlKey || ev.metaKey)) return; ev.preventDefault(); var r = view.getBoundingClientRect(); setZoom(cu.zoom * (ev.deltaY < 0 ? 1.25 : 0.8), (ev.clientX - r.left) / view.clientWidth, (ev.clientY - r.top) / view.clientHeight); }, { passive: false });
    var done = function () { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); document.removeEventListener('keydown', key, true); root.remove(); S.cu = null; };
    var key = function (ev) { if (ev.key === 'Escape') { ev.stopPropagation(); ev.preventDefault(); if (!cu.busy) done(); } else if ((ev.metaKey || ev.ctrlKey) && (ev.key === 'z' || ev.key === 'Z')) { ev.stopPropagation(); ev.preventDefault(); undo(); } };
    document.addEventListener('keydown', key, true);
    var undo = function () { var h = cu.hist.pop(); if (!h) return; bg.clearRect(0, 0, W, H); bg.drawImage(h.b, 0, 0); mg.clearRect(0, 0, W, H); mg.drawImage(h.m, 0, 0); drawOv(); };
    var afterFill = function () { mg.clearRect(0, 0, W, H); drawOv(); cu.edited = true; };
    var fillColour = function () { var b = maskBox(); if (!b) { toast('Select something first: brush, box or a colour.', 'err'); return; } snap(); grow(1); var t = document.createElement('canvas'); t.width = W; t.height = H; var tg = t.getContext('2d'); tg.fillStyle = cu.colour; tg.fillRect(0, 0, W, H); tg.globalCompositeOperation = 'destination-in'; tg.drawImage(mask, 0, 0); bg.drawImage(t, 0, 0); afterFill(); };
    var fillAround = function () {
      var b = maskBox(); if (!b) { toast('Select something first: brush, box or a colour.', 'err'); return; }
      if (b.w * b.h > CU_AROUND_MAX) { toast('That is a large area: AI fill will do it better.', 'err'); return; }
      snap(); grow(1); b = maskBox();
      var x0 = Math.max(0, b.x - 2), y0 = Math.max(0, b.y - 2), w = Math.min(W, b.x + b.w + 2) - x0, h = Math.min(H, b.y + b.h + 2) - y0;
      var im = bg.getImageData(x0, y0, w, h), d = im.data, md = mg.getImageData(x0, y0, w, h).data, known = new Uint8Array(w * h), i, todo = 0;
      for (i = 0; i < w * h; i++) { known[i] = md[i * 4 + 3] > 127 ? 0 : 1; if (!known[i]) todo++; }
      var guard = 0;
      while (todo > 0 && guard++ < 2000) {
        var next = [];
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var q = y * w + x; if (known[q]) continue; var r = 0, g = 0, bl = 0, n = 0;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var xx = x + dx, yy = y + dy; if ((dx || dy) && xx >= 0 && yy >= 0 && xx < w && yy < h && known[yy * w + xx]) { var o = (yy * w + xx) * 4; r += d[o]; g += d[o + 1]; bl += d[o + 2]; n++; } }
          if (n) next.push(q, r / n, g / n, bl / n); }
        if (!next.length) break;
        for (i = 0; i < next.length; i += 4) { var oo = next[i] * 4; d[oo] = next[i + 1]; d[oo + 1] = next[i + 2]; d[oo + 2] = next[i + 3]; d[oo + 3] = 255; known[next[i]] = 1; todo--; }
      }
      bg.putImageData(im, x0, y0); afterFill();
    };
    var aiFill = function () {
      var b = maskBox(); if (!b) { toast('Select something first: brush, box or a colour.', 'err'); return; }
      snap(); grow(2); b = maskBox();
      var pad = Math.max(48, Math.round(Math.max(b.w, b.h) * 0.5)), rx = Math.max(0, b.x - pad), ry = Math.max(0, b.y - pad), rw = Math.min(W, b.x + b.w + pad) - rx, rh = Math.min(H, b.y + b.h + pad) - ry;
      var need = function (lo, len, full) { var want = Math.min(CU_AI_MIN, full); if (len >= want) return [lo, len]; var nlo = Math.max(0, lo - Math.ceil((want - len) / 2)); if (nlo + want > full) nlo = full - want; return [nlo, want]; };   // v4.0.9: at least 256 of picture round it
      var nx = need(rx, rw, W), ny = need(ry, rh, H); rx = nx[0]; rw = nx[1]; ry = ny[0]; rh = ny[1];
      var k = Math.min(CU_AI_MAX / Math.max(rw, rh), Math.max(1, CU_AI_MIN / Math.min(rw, rh))), sw = Math.max(CU_AI_MIN, Math.round(rw * k)), sh = Math.max(CU_AI_MIN, Math.round(rh * k));
      var ic = document.createElement('canvas'); ic.width = sw; ic.height = sh; ic.getContext('2d').drawImage(base, rx, ry, rw, rh, 0, 0, sw, sh);
      var mc = document.createElement('canvas'); mc.width = sw; mc.height = sh; var mcg = mc.getContext('2d'); mcg.fillStyle = '#000'; mcg.fillRect(0, 0, sw, sh); var mw = document.createElement('canvas'); mw.width = sw; mw.height = sh; var mwg = mw.getContext('2d'); mwg.drawImage(mask, rx, ry, rw, rh, 0, 0, sw, sh); mwg.globalCompositeOperation = 'source-in'; mwg.fillStyle = '#fff'; mwg.fillRect(0, 0, sw, sh); mcg.drawImage(mw, 0, 0);
      cu.busy = true; paintTools(); var t0 = Date.now(), tick = setInterval(function () { stat.textContent = 'AI fill\u2026 ' + Math.round((Date.now() - t0) / 1000) + 's'; }, 500);
      var stop = function (msg) { clearInterval(tick); cu.busy = false; stat.textContent = ''; paintTools(); if (msg) { undo(); toast('AI fill: ' + msg, 'err'); } };
      fetch(fluxUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'fill', image: ic.toDataURL('image/png'), mask: mc.toDataURL('image/png') }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.url) throw new Error((j && j.error) || 'nothing came back.');
          return loadImg(j.url).then(function (im) {
            if (!im) throw new Error('the filled picture would not load.');
            var t = document.createElement('canvas'); t.width = rw; t.height = rh; var tg = t.getContext('2d'); tg.drawImage(im, 0, 0, rw, rh);
            var fm = document.createElement('canvas'); fm.width = rw; fm.height = rh; var fg = fm.getContext('2d'); if ('filter' in fg) fg.filter = 'blur(1.5px)'; fg.drawImage(mask, rx, ry, rw, rh, 0, 0, rw, rh);
            tg.globalCompositeOperation = 'destination-in'; tg.drawImage(fm, 0, 0); bg.drawImage(t, rx, ry); stop(); afterFill();
          });
        }).catch(function (e) { stop(aiErr((e && e.message) || 'the fill service could not be reached.')); });
    };
    root.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-cu]'); if (!t || t.tagName === 'INPUT') return; ev.preventDefault(); var a = t.getAttribute('data-cu');
      if (cu.busy && a !== 'cancel') return;
      if (a === 'cancel') { if (cu.busy) return; done(); }
      else if (a === 'tool') { cu.tool = t.getAttribute('data-v'); cu.picking = false; paintTools(); }
      else if (a === 'zin' || a === 'zout') { var zs = CU_ZOOMS.concat([fitZ()]).sort(function (p, q) { return p - q; }), i = 0; if (a === 'zin') { while (i < zs.length && zs[i] <= cu.zoom + 1e-3) i++; setZoom(zs[Math.min(zs.length - 1, i)]); } else { i = zs.length - 1; while (i >= 0 && zs[i] >= cu.zoom - 1e-3) i--; setZoom(zs[Math.max(0, i)]); } }
      else if (a === 'fit') setZoom(fitZ());
      else if (a === 'undo') undo();
      else if (a === 'clear') { snap(); mg.clearRect(0, 0, W, H); drawOv(); }
      else if (a === 'eye') { cu.picking = !cu.picking; paintTools(); }
      else if (a === 'colour') fillColour();
      else if (a === 'around') fillAround();
      else if (a === 'ai') aiFill();
      else if (a === 'use') { if (!cu.edited) { done(); return; } var outc = document.createElement('canvas'); outc.width = W; outc.height = H; outc.getContext('2d').drawImage(base, 0, 0); done(); o.onUse(outc); }
    });
    root.querySelector('[data-cu="size"]').addEventListener('input', function (ev) { cu.size = +ev.target.value; });
    root.querySelector('[data-cu="col"]').addEventListener('input', function (ev) { cu.colour = ev.target.value; });
    if (o.preMask) { var pm = o.preMask; mg.fillStyle = '#fff'; mg.fillRect(pm.x * W, pm.y * H, pm.w * W, pm.h * H); }
    drawOv(); paintTools();
    requestAnimationFrame(function () { if (o.focus) focus(o.focus); else setZoom(fitZ()); if (o.auto === 'ai') aiFill(); });   // v4.0.8: Clear from picture fills at once
    return cu;
  }
  function mPadBox(m) { var lh = m.h / Math.max(1, +m.lines || 1), p = Math.max(0.004, lh * CLEAN_PAD); return { x: m.x - p, y: m.y - p, w: m.w + 2 * p, h: m.h + 2 * p }; }
  function cleanMagic(id, pre) {
    var fx = forward(), m = fx && magicEl(fx, id); if (!S.magicImg) { toast('There is no picture to clean here.', 'err'); return; }
    var f = m ? (m.k === 'image' && m.src ? { x: m.src[0], y: m.src[1], w: m.src[2], h: m.src[3] } : mPadBox(m)) : null;
    openCleanup({ img: S.magicBase || S.magicImg, title: m ? magicName(fx, id) + ' \u00b7 the ad\u2019s own picture (every piece cut from it changes)' : 'the ad\u2019s own picture', focus: f, preMask: pre ? f : null, tool: 'brush', auto: pre ? 'ai' : '',
      onUse: function (cv) { S.baseVer = (S.baseVer || 0) + 1; S.magicImg = cv; if (S.magicBase && S.magicBase.width === cv.width && S.magicBase.height === cv.height) { var bc = document.createElement('canvas'); bc.width = cv.width; bc.height = cv.height; bc.getContext('2d').drawImage(cv, 0, 0); S.magicBase = bc; } if (m && pre) allCards().forEach(function (y) { var mm2 = magicEl(y, id); if (mm2) mm2.cleared = true; }); repaintAll(); render(); toast('Cleaned. Every piece cut from the ad now uses it.', 'ok'); } });
  }
  function cleanPhoto() {
    var fx = forward(), p0 = S.photo; if (!p0 || !p0.img) { toast('There is no photo to clean here.', 'err'); return; }
    openCleanup({ img: p0.img, title: (p0.label || 'the photo') + ' \u00b7 a cleaned copy goes beside the original', onUse: function (cv) {
      var maxI = (S.pics || []).reduce(function (a, q) { return Math.max(a, +q.i || 0); }, 0);
      var np = Object.assign({}, p0, { img: cv, url: '', mediaId: null, i: maxI + 1, label: (p0.label || 'picture') + ' \u00b7 cleaned', nativeWidth: cv.width });
      S.pics = (S.pics || []).concat([np]); S.photo = Object.assign({}, np); S.usePhoto = true; if (fx) { pushHist(); fx.picRef = picKey(np); fx.picImg = cv; repaint(fx); } render(); toast('Cleaned copy added beside the original.', 'ok');
    } });
  }
  function directionsFor(shape, layouts, custFonts) {
    var cl = colours(), main = hex(cl.main) || INK, acc = hex(cl.accent) || '', out = [];
    var get = function (code) { var q = layouts.filter(function (z) { return z.layout === code && !(z.crop && z.crop.mode === 'close'); })[0]; return q ? JSON.parse(JSON.stringify(q)) : null; };
    var alt = FONT_PAIRS[1] || FONT_PAIRS[0];
    var B = shape === 'banner';
    var plan = [
      { code: B ? 'BP' : 'SP', label: 'Photo with words', what: B ? 'The photo on the left, the words re-set beside it.' : 'The photo across the top, the words below it.', set: function (sr) { } },
      { code: B ? 'BR' : 'SQ', label: 'Photo behind \u00b7 white panel', what: 'The photo fills the ad; the headline and its line sit together on one white panel.', set: function (sr) { sr.behind = { op: 0.75 }; sr.shared = { color: '#FFFFFF' }; sr.plate = true; } },
      { code: B ? 'BB' : 'SB', label: 'Words and logo', what: 'No photo. The accent colour, a thin frame, a different headline font.', set: function (sr) { if (acc) sr.bg = acc; sr.border = { w: 3, color: main }; if (!custFonts && alt) { sr.style = sr.style || {}; sr.style.headline = { font: alt.head, weight: alt.headWeight }; IxAdLayouts.ensureFont(alt.head); } } },
      { code: B ? 'BS' : 'SL', label: 'Headline on a panel', what: 'The headline on its own ' + (acc ? 'accent' : 'white') + ' panel; rounded corners.', set: function (sr) { sr.style = sr.style || {}; sr.style.headline = { fill: acc || '#FFFFFF' }; sr.radius = 'round'; } }
    ];
    plan.forEach(function (d) { var sr = get(d.code); if (!sr) return; d.set(sr); out.push({ key: 'dir|' + d.code, sr: sr, label: d.label, what: d.what }); });
    if (out.length < 3) [B ? 'BL' : 'SB', B ? 'BB' : 'SL'].forEach(function (code) { if (out.length >= 3 || out.some(function (o) { return o.sr.layout === code; })) return; var sr = get(code); if (sr) out.push({ key: 'dir|' + code + '|plain', sr: sr, label: 'Logo led', what: 'The logo first, the words beside it, the brand main colour.' }); });
    return out;
  }
  function colourWord(h) {   // a plain word for a palette colour, for labels only
    var m = String(h).replace('#', ''), r = parseInt(m.substr(0, 2), 16), g = parseInt(m.substr(2, 2), 16), b = parseInt(m.substr(4, 2), 16), l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 24) return l > 0.85 ? 'white' : l < 0.2 ? 'black' : 'grey';
    var hue = mx === r ? (60 * ((g - b) / (mx - mn)) + 360) % 360 : mx === g ? 60 * ((b - r) / (mx - mn)) + 120 : 60 * ((r - g) / (mx - mn)) + 240;
    return hue < 20 || hue >= 340 ? 'red' : hue < 50 ? 'orange' : hue < 70 ? 'yellow' : hue < 170 ? 'green' : hue < 200 ? 'teal' : hue < 260 ? 'blue' : hue < 300 ? 'purple' : 'pink';
  }
  function sharedChecks() {
    var all = S.drafts.banner.concat(S.drafts.sidebar), first = all[0]; if (!first) return [];
    var ids = {}; first.paint.checks.forEach(function (c) { ids[c.id] = c; });
    all.forEach(function (d) { var have = {}; d.paint.checks.forEach(function (c) { have[c.id] = 1; }); Object.keys(ids).forEach(function (k) { if (!have[k]) delete ids[k]; }); });
    return Object.keys(ids).map(function (k) { return ids[k]; });
  }
  function vDrafts() {
    if (!S.drafts && !S.draftErr) { shell(colh(W.drafts) + '<div class="am-prog"><b>Painting the drafts</b><div class="am-note">Every layout that suits this ad, at 2\u00d7.</div><div class="bar"><i></i></div></div>', barHTML('Painting\u2026', ghost('back', W.back))); return; }
    if (S.draftErr) { shell(colh(W.drafts) + '<div class="am-err">' + esc(S.draftErr) + '</div>', barHTML('', ghost('back', W.back))); return; }
    var nb = S.short.banner.length, ns = S.short.sidebar.length, shared = sharedChecks(), sharedIds = {}; shared.forEach(function (c) { sharedIds[c.id] = 1; });
    var top = '<div class="am-shared">' + shared.map(function (c) { return flag(c.level, c.text); }).join('') + '<span class="am-note">' + esc(S.drafts.leftOut) + '</span></div>';
    var grid = function (shape) {
      return '<div class="am-dsec">' + (shape === 'banner' ? W.banners : W.sidebars) + ' <span>' + S.drafts[shape].length + '</span></div><div class="am-dgrid ' + shape + '">' + S.drafts[shape].map(function (d, i) {
        var on = S.short[shape].indexOf(i) > -1, L = IxAdLayouts.LAYOUTS[d.sr.layout];
        return '<div class="am-draft' + (on ? ' on' : '') + '" data-pk="' + shape + ':' + i + '"><div class="ph"><b>' + esc(d.sr.layout + ' \u00b7 ' + L.name) + '</b>' + (d.sr.crop && d.sr.crop.mode !== 'whole' ? '<span class="crop">' + (d.sr.crop.mode === 'close' ? 'Close' : 'Wide') + '</span>' : '') + '</div><div class="pic" data-cv="' + shape + ':' + i + '"></div><div class="chks">' + d.paint.checks.filter(function (c) { return !sharedIds[c.id]; }).map(function (c) { return flag(c.level, c.text); }).join('') + '</div></div>';
      }).join('') + '</div>';
    };
    shell(colh(W.drafts, 'From the same wording, logo and photo. Pick the ones to keep; the rest are dropped.') + top + grid('banner') + grid('sidebar'),
      barHTML(W.shortlist + ': <b>' + nb + ' banner' + (nb === 1 ? '' : 's') + ', ' + ns + ' sidebar' + (ns === 1 ? '' : 's') + '</b>' + (nb || ns ? ' \u00b7 the others are dropped' : '. ' + W.atLeastOne), (nb || ns ? ghost('draftsCancel', W.cancel) : '') + ghost('back', W.back) + btn('toTune', W.keepThese, 'primary', !(nb || ns))));
    document.querySelectorAll('#' + MOUNT_ID + ' [data-cv]').forEach(function (el) {
      var p = el.getAttribute('data-cv').split(':'), d = S.drafts[p[0]][+p[1]]; el.appendChild(canvasView(d.paint.canvas, p[0] === 'banner' ? 300 : 192));
    });
  }
  function canvasView(cv, w, fit) { var i = document.createElement('img'); i.src = cv.toDataURL('image/png'); if (fit) { i.style.maxWidth = '100%'; i.style.maxHeight = '100%'; i.style.width = 'auto'; i.style.height = 'auto'; } else i.style.width = w + 'px'; i.style.display = 'block'; i.draggable = false; return i; }   // v4.0.4: fit keeps the shape

  // ══════════════════════════════════════════════════════════════
  //  4 · Fine-tune. Each shortlisted shape keeps its own recipe;
  //  wording is shared. Checks repaint live.
  // ══════════════════════════════════════════════════════════════
  function initTune() {
    var mk = function (shape) { return S.short[shape].map(function (i) { var d = S.drafts[shape][i]; return { sr: JSON.parse(JSON.stringify(d.sr)), sr0: JSON.parse(JSON.stringify(d.sr)), paint: d.paint }; }); };
    S.ed = { B: mk('banner'), S: mk('sidebar'), sel: S.short.banner.length ? 'banner' : 'sidebar', b: 0, s: 0, piece: 'headline', head: S.input.headlineSlot || 'headline', head0: S.input.headlineSlot || 'headline', w0: JSON.parse(JSON.stringify(S.words)) };
    S.savePick = { banner: S.ed.B.length ? [0] : [], sidebar: S.ed.S.length ? [0] : [] };
  }
  // v2.1.0 · Make: the engine's best pick per shape, with and without the photo
  function initMake() {
    var shape = S.shape || 'banner', n = 0;
    var items = (S.drafts[shape] || []).map(function (d) { n++; return { id: n, picRef: d.picRef || null, picImg: d.picImg || null, sr: JSON.parse(JSON.stringify(d.sr)), sr0: JSON.parse(JSON.stringify(d.sr)), paint: d.paint, label: d.label || shapeLabel(shape), what: d.what || '', asis: !!d.asis, kept: false, mstep: d.mstep || undefined }; });
    S.ed = { B: shape === 'banner' ? items : [], S: shape === 'sidebar' ? items : [], sel: shape, b: -1, s: -1, next: n + 1, piece: null, head: S.input.headlineSlot || 'headline', head0: S.input.headlineSlot || 'headline', w0: JSON.parse(JSON.stringify(S.words)), scope: 'one', palette: [] };
    syncSavePick();
  }
  function keptItems() { return allCards().filter(function (x) { return x.kept; }); }
  function itemById(id) { return allCards().filter(function (x) { return x.id === id; })[0] || null; }
  function syncSavePick() { S.savePick = { banner: [], sidebar: [] }; S.ed.B.forEach(function (x, i) { if (x.kept) S.savePick.banner.push(i); }); S.ed.S.forEach(function (x, i) { if (x.kept) S.savePick.sidebar.push(i); }); }
  function forward() { var e = S.ed, i = e.sel === 'banner' ? e.b : e.s, arr = e.sel === 'banner' ? e.B : e.S; return i >= 0 ? arr[i] : null; }
  function setForward(x) { var e = S.ed; if (!x) { e.b = -1; e.s = -1; return; } var i = e.B.indexOf(x); if (i > -1) { e.sel = 'banner'; e.b = i; } else { e.sel = 'sidebar'; e.s = e.S.indexOf(x); } }
  function allCards() { return S.ed ? S.ed.B.concat(S.ed.S) : []; }
  function cardShape(x) { return S.ed.B.indexOf(x) > -1 ? 'banner' : 'sidebar'; }
  function targets() { var f = forward(); return f ? [f] : []; }   // v2.2.0: the forward item only
  function each(fn) { var ts = targets(); if (!ts.length) return; if (!S._noHist) pushHist(); ts.forEach(fn); repaint(ts[0]); }   // v4.0.0: every change can be undone
  function cardLabel(x) { return shapeLabel(cardShape(x)) + ' \u00b7 ' + (x.label || ''); }
  function curShape(shape) { var e = S.ed; return shape === 'banner' ? e.B[e.b] : e.S[e.s]; }
  function changeCount() {
    var e = S.ed, n = 0; if (!e) return 0;
    if (e.head !== e.head0) n++;
    ['supporting', 'button', 'phone', 'website', 'small_print', 'business', 'headline2'].forEach(function (k) { if (S.words[k] !== e.w0[k]) n++; });
    e.B.concat(e.S).forEach(function (x) { if (!x.kept && JSON.stringify(x.sr) !== JSON.stringify(x.sr0)) n++; });   // v4.3.0: a kept ad's changes are kept with it
    return n;
  }
  var paintTimer = null;
  var PAINTING = false, PAINT_NEXT = null;   // v4.0.2: one paint at a time; the latest request wins
  function repaint(x, shape) {
    if (paintTimer) clearTimeout(paintTimer);
    paintTimer = setTimeout(function () {
      if (PAINTING) { PAINT_NEXT = x; return; }
      PAINTING = true; famDerive(); if (x && x.famOf) x = itemById(x.famOf) || x; usePicOf(x); S._wOverride = x && x.words ? x.words : null;   // v4.0.3: its own picture · v4.0.5: its own words · v4.1.0: a variation follows its main one
      layoutInput().then(function (input) { S._wOverride = null; S.input = input; return IxAdLayouts.paint(input, x.sr); }).then(function (p) { x.paint = p; if (kitFitPanels(x) && (x._kfit = (x._kfit || 0) + 1) < 3) { PAINT_NEXT = x; } else x._kfit = 0; drawStage(); drawShortlist(); fontRetry(x, p); return famPaint(x); }).catch(function (e) { S._wOverride = null; toast(e.message, 'err'); })
        .then(function () { PAINTING = false; if (PAINT_NEXT) { var nx = PAINT_NEXT; PAINT_NEXT = null; repaint(nx); } });
    }, 40);
  }
  // v2.1.0: a font that was still loading at paint time gets one more paint once the browser has it
  function fontRetry(x, p) {
    if (!p || !p.checks || !document.fonts || x._fontRetry) return;
    if (!p.checks.some(function (c) { return /^font-/.test(c.id); })) return;
    x._fontRetry = true;
    document.fonts.ready.then(function () { setTimeout(function () { if (S.ed && allCards().indexOf(x) > -1) repaint(x); }, 400); });
  }
  function repaintAll() {   // v4.0.5: each concept with its own picture and words
    famDerive(); var items = S.ed ? S.ed.B.concat(S.ed.S) : [], fx = forward(), chain = Promise.resolve();   // v4.1.0
    items.forEach(function (x) { chain = chain.then(function () { usePicOf(x); S._wOverride = x.words || null; return layoutInput().then(function (input) { S._wOverride = null; return IxAdLayouts.paint(input, x.sr).then(function (p) { x.paint = p; }); }); }); });
    chain.then(function () { if (fx) usePicOf(fx); S._wOverride = fx && fx.words ? fx.words : null; return layoutInput(); }).then(function (input) { S._wOverride = null; S.input = input; drawStage(); drawShortlist(); drawFamily(); drawShelf(); }).catch(function (e) { S._wOverride = null; toast(e.message, 'err'); });
  }
  function sizesHTML(x) {
    return PIECES.map(function (p) { var k = p[0], v = x.sr.sizes[k] || 1, ch = Math.abs(v - 1) > 0.001;
      return '<div class="am-szr' + (ch ? ' dirty' : '') + '"><span class="n">' + p[1] + '</span><input type="range" min="' + IxAdLayouts.CONST.SIZE_MIN + '" max="' + IxAdLayouts.CONST.SIZE_MAX + '" step="0.05" value="' + v + '" data-sz="' + k + '"><span class="v">' + Math.round(v * 100) + '%</span>' + (ch ? revert('szCancel', ' data-k="' + k + '"') : '<span class="am-revert"></span>') + '</div>'; }).join('');
  }
  // v1.2.0 · per-piece style helpers
  function pieceOf(sr, k) { if (!sr.style) sr.style = {}; if (!sr.style[k]) sr.style[k] = {}; return sr.style[k]; }
  function tidy(sr, k) { var st = sr.style && sr.style[k]; if (st) { Object.keys(st).forEach(function (q) { if (st[q] === '' || st[q] == null || st[q] === false && q !== 'show' || ((q === 'dy' || q === 'dx' || q === 'dw' || q === 'dh') && !st[q]) || (q === 'show' && st[q] === true)) delete st[q]; }); if (!Object.keys(st).length) delete sr.style[k]; } if (sr.style && !Object.keys(sr.style).length) delete sr.style; }
  function pieceSlots(x) {   // the pieces this layout actually carries, as [key, label]
    var L = IxAdLayouts.LAYOUTS[x.sr.layout], out = [], seen = {}, e = S.ed;
    (L.els || []).concat(extrasOf(x)).forEach(function (el) { var k = el.k === 'chip' || el.k === 'lbox' ? 'logo' : el.k === 'button' ? 'button' : el.k === 'text' ? (el.slot === 'headline' ? e.head : el.slot) : ''; if (!k || seen[k]) return; if (k !== 'logo' && k !== 'button' && !S.words[k]) return; if (k === 'button' && !S.words.button) return; seen[k] = 1; out.push([k, PIECE_WORDS[k] || k]); });
    return out;
  }
  function extrasOf(x) { return IxAdLayouts.extraEls ? IxAdLayouts.extraEls(IxAdLayouts.LAYOUTS[x.sr.layout], x.sr) : []; }   // v2.7.0: pieces added to this proposal
  function addable(x) {   // slots with words that this layout does not draw and that are not yet added
    var L = IxAdLayouts.LAYOUTS[x.sr.layout], has = {}; (L.els || []).forEach(function (el) { if (el.k === 'text') has[el.slot] = 1; });
    return (IxAdLayouts.CONST.EXTRA_SLOTS || []).filter(function (k) { var st = (x.sr.style || {})[k] || {}; var word = k === 'headline2' ? S.words[S.ed.head === 'headline' ? 'headline2' : 'headline'] : S.words[k]; return !has[k] && st.show !== true && !!word; });
  }
  function isExtra(x, k) { var L = IxAdLayouts.LAYOUTS[x.sr.layout]; return (IxAdLayouts.CONST.EXTRA_SLOTS || []).indexOf(k) > -1 && !(L.els || []).some(function (el) { return el.k === 'text' && el.slot === k; }); }
  function styleKey(x, piece) { return piece === 'headline2' && !isExtra(x, 'headline2') ? 'headline' : piece; }   // the layout's headline slot paints whichever headline is chosen
  function swatchList(extra) {
    var cl = colours(), list = [];
    var add = function (v, t) { v = hex(v); if (v && !list.some(function (q) { return q[0] === v; })) list.push([v, t]); };
    (S.adColours || []).forEach(function (v) { add(v, 'From the ad'); });
    add(cl.main, 'Brand main'); add(cl.accent, 'Brand accent'); add(INK, 'Ink'); add(WHITE, 'White'); (extra || []).forEach(function (q) { add(q[0], q[1]); });
    (S.ed && S.ed.palette || []).forEach(function (h) { add(h, 'Added'); });
    return list;
  }
  function swatchesHTML(cur, act, extra) {
    var list = swatchList(extra);
    return list.map(function (q) { return '<button type="button" class="am-swb' + (cur === q[0] ? ' on' : '') + '" style="background:' + q[0] + ' !important" title="' + esc(q[1] + ' ' + q[0]) + '" data-act="' + act + '" data-v="' + q[0] + '"></button>'; }).join('');
  }
  function styleGroupHTML(x, piece) {
    var k = styleKey(x, piece), st = (x.sr.style && x.sr.style[k]) || {}, st0 = (x.sr0.style && x.sr0.style[k]) || {}, ch = JSON.stringify(st) !== JSON.stringify(st0);
    var f = fontsFor(), autoFam = k === 'headline' ? f.head : f.body, isText = k !== 'logo';
    var slots = pieceSlots(x);
    var tabs = '<div class="am-pcs">' + slots.map(function (q) { return '<button type="button" class="am-pc' + (q[0] === piece ? ' on' : '') + '" data-act="pickPiece" data-v="' + q[0] + '">' + esc(q[1]) + (x.sr.style && x.sr.style[styleKey(x, q[0])] && Object.keys(x.sr.style[styleKey(x, q[0])]).length ? '<i></i>' : '') + '</button>'; }).join('') + '</div>';
    var h = '<div class="am-grp' + (ch ? ' am-grp-dirty' : '') + '"><h4>Type and colour <small>' + esc(PIECE_WORDS[piece] || piece) + ' only</small>' + (ch ? revert('pieceCancel', ' data-k="' + k + '"') : '') + '</h4>' + tabs;
    if (isText) {
      h += '<div class="am-two"><div class="am-ctl"><div class="am-lab">Font</div><select class="am-sel' + (st.font ? ' am-dirty' : '') + '" data-st="font" style="height:30px !important;font-size:12.5px !important;width:100% !important"><option value="">' + esc(autoFam) + ' (layout)</option>' + FONT_PAIRS.map(function (p) { return p.head; }).concat(FONT_LIST).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).map(function (v) { return '<option value="' + esc(v) + '"' + (st.font === v ? ' selected' : '') + ' style="font-family:\'' + esc(v) + '\'">' + esc(v) + '</option>'; }).join('') + '</select></div>' +
        '<div class="am-ctl"><div class="am-lab">Weight</div><select class="am-sel' + (st.weight ? ' am-dirty' : '') + '" data-st="weight" style="height:30px !important;font-size:12.5px !important;width:100% !important"><option value="">Layout</option>' + IxAdLayouts.CONST.FONT_WEIGHTS.map(function (w) { return '<option value="' + w + '"' + (st.weight === w ? ' selected' : '') + '>' + w + '</option>'; }).join('') + '</select></div></div>';
    }
    var sz = x.sr.sizes[k] != null ? x.sr.sizes[k] : 1;
    h += '<div class="am-row3"><div class="am-ctl"><div class="am-lab">Size</div><div class="am-numwrap"><input class="am-inp' + (Math.abs(sz - 1) > 0.001 ? ' am-dirty' : '') + '" type="number" min="30" max="300" step="5" data-st="size" value="' + Math.round(sz * 100) + '" style="height:30px !important;font-size:12.5px !important;width:100% !important"><span>%</span></div></div>' +
      '<div class="am-ctl"><div class="am-lab">Position</div><div class="am-nudge"><button type="button" data-act="nudge" data-v="-1" title="Up ' + IxAdLayouts.CONST.NUDGE_STEP + 'px">\u2191</button><button type="button" data-act="nudge" data-v="1" title="Down ' + IxAdLayouts.CONST.NUDGE_STEP + 'px">\u2193</button><button type="button" data-act="nudgeX" data-v="-1" title="Left ' + IxAdLayouts.CONST.NUDGE_STEP + 'px">\u2190</button><button type="button" data-act="nudgeX" data-v="1" title="Right ' + IxAdLayouts.CONST.NUDGE_STEP + 'px">\u2192</button><span class="v' + (st.dy || st.dx ? ' on' : '') + '">' + (st.dy || st.dx ? (st.dx ? (st.dx > 0 ? '\u2192' : '\u2190') + Math.abs(st.dx) + ' ' : '') + (st.dy ? (st.dy > 0 ? '\u2193' : '\u2191') + Math.abs(st.dy) : '') + ' px' : 'in place') + '</span></div></div>' +
      '<div class="am-ctl"><div class="am-lab">Shown</div><label class="am-tick" style="margin-top:6px"><input type="checkbox" data-st="show"' + (st.show === false ? '' : ' checked') + '> ' + (st.show === false ? 'Hidden' : 'Yes') + '</label></div></div>';
    if (isText) h += '<div class="am-ctl"><div class="am-lab">Colour <span class="am-light">' + (st.color ? 'your colour' : 'by contrast') + '</span></div><div class="am-swrow">' + swatchesHTML(st.color || '', 'pieceColour') + '<input type="color" data-st="colorPick" value="' + (st.color || '#000000') + '" title="Any colour"><input class="am-inp' + (st.color ? ' am-dirty' : '') + '" data-st="color" placeholder="auto" maxlength="7" value="' + esc(st.color || '') + '" style="height:28px !important;width:84px !important;font-size:12px !important">' + (st.color ? revert('pieceClear', ' data-k="color"') : '') + '</div></div>';
    if (k === 'logo') { var hasD = !!(cust() && cust().logo) && !S.logoSwap, hasL = !!(cust() && (cust().logoLight || S.logoSwap)), cur = st.variant || '';
      h += '<div class="am-ctl"><div class="am-lab">Which file <span class="am-light">' + (cur ? 'forced' : 'picked per panel') + '</span></div><div class="am-seg"><button type="button" class="' + (!cur ? 'on' : '') + '" data-act="logoVariant" data-v="">Auto</button><button type="button" class="' + (cur === 'dark' ? 'on' : '') + '" data-act="logoVariant" data-v="dark"' + (hasD ? '' : ' disabled') + '>Dark</button><button type="button" class="' + (cur === 'light' ? 'on' : '') + '" data-act="logoVariant" data-v="light"' + (hasL ? '' : ' disabled') + '>Light</button></div></div>'; }
    if (k === 'button') h += '<div class="am-ctl"><div class="am-lab">Button fill <span class="am-light">' + (st.fill ? 'your colour' : 'brand accent') + '</span></div><div class="am-swrow">' + swatchesHTML(st.fill || '', 'pieceFill') + '<input type="color" data-st="fillPick" value="' + (st.fill || '#000000') + '" title="Any colour"><input class="am-inp' + (st.fill ? ' am-dirty' : '') + '" data-st="fill" placeholder="accent" maxlength="7" value="' + esc(st.fill || '') + '" style="height:28px !important;width:84px !important;font-size:12px !important">' + (st.fill ? revert('pieceClear', ' data-k="fill"') : '') + '</div></div>';
    return h + '</div>';
  }
  function layoutGroupHTML(x) {
    var bg = x.sr.bg || '', plate = typeof x.sr.plate === 'boolean' ? (x.sr.plate ? 'on' : 'off') : 'auto', ch = bg !== (x.sr0.bg || '') || plate !== (typeof x.sr0.plate === 'boolean' ? (x.sr0.plate ? 'on' : 'off') : 'auto');
    var cl = colours(), seg = function (act, cur, opts) { return '<div class="am-seg">' + opts.map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="' + act + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var custom = bg && ['main', 'accent', 'white'].indexOf(bg) < 0 ? hex(bg) : '';
    return '<div class="am-grp' + (ch ? ' am-grp-dirty' : '') + '"><h4>Layout <small>this shape</small>' + (ch ? revert('layoutCancel') : '') + '</h4>' +
      '<div class="am-ctl"><div class="am-lab">Background</div>' + seg('bgPick', custom ? 'custom' : (bg || ''), [['', 'Layout'], ['main', 'Main'], ['accent', 'Accent'], ['white', 'White'], ['custom', 'Custom']]) + (custom || bg === 'custom' ? '<div class="am-swrow" style="margin-top:6px">' + swatchesHTML(custom, 'bgColour') + '<input type="color" data-st="bgPick" value="' + (custom || cl.main || '#000000') + '"><input class="am-inp am-dirty" data-st="bg" maxlength="7" value="' + esc(custom) + '" placeholder="#000000" style="height:28px !important;width:84px !important;font-size:12px !important"></div>' : '') + '</div>' +
      '<div class="am-ctl"><div class="am-lab">Logo plate</div>' + seg('platePick', plate, [['auto', 'As needed'], ['on', 'Always'], ['off', 'Never']]) + '</div></div>';
  }
  // v4.0.0: select, drag, resize, snap, a floating toolbar. Boxes are the ones each piece was drawn in.
  var HITS = [];
  function drawPieceOverlay() {
    var e = S.ed, x = curShape(e.sel), el = document.getElementById('am-st'); if (!x || !el) return;
    var img = el.querySelector('img'); if (!img) return;
    var L = IxAdLayouts.LAYOUTS[x.sr.layout], D = IxAdLayouts.CONST.DESIGN[L.shape], r = img.getBoundingClientRect(), er = el.getBoundingClientRect(), k = r.width / D.w;
    var ox = r.left - er.left, oy = r.top - er.top;   // the picture's place inside the stage
    var RH = x.paint && x.paint.width ? r.width * x.paint.height / x.paint.width : (r.height || D.h * k);   // v4.0.2: the ad's height even before the picture has laid out
    el.querySelectorAll('.am-hit,.am-ftb,.am-guide,.am-sug').forEach(function (n) { n.remove(); });
    el.style.position = 'relative'; HITS = [];
    var kb = x.paint && x.paint.width ? r.width / x.paint.width : k;
    if (x.sr.magic && !x.sr.magic.kit) drawSuggestions(x, el, ox, oy, kb);   // v4.0.6
    (IxAdLayouts.elsFor ? IxAdLayouts.elsFor(L, x.sr) : L.els || []).forEach(function (q) {
      var key = q.k === 'mrect' || q.k === 'mimg' ? q.id : q.magic ? q.slot : q.k === 'chip' || q.k === 'lbox' ? 'logo' : q.k === 'button' ? 'button' : q.k === 'text' ? (q.slot === 'headline' ? e.head : q.slot) : q.k === 'photo' ? 'photo' : '';
      if (!key) return; var isMagic = !!(q.magic || q.k === 'mrect' || q.k === 'mimg'); if (isMagic && x.sr.style && x.sr.style[key] && x.sr.style[key].show === false) return;
      if (!isMagic && key !== 'logo' && key !== 'photo' && key !== 'headline2' && !S.words[key]) return;
      if (key === 'photo' && !(S.input && S.input.photo)) return;
      var left = q.x * k, top = q.y * k, w = (q.w || q.maxw || 160) * k, h = (q.h || 40) * k;
      var fq = x.paint && x.paint.fit && q.k === 'text' ? x.paint.fit[q.slot] : null, stq = (x.sr.style && x.sr.style[styleKey(x, key)]) || {};
      var fb = x.paint && x.paint.fit ? ((q.k === 'mrect' || q.k === 'mimg') ? (x.paint.fit[key] || {}).box : key === 'logo' ? x.paint.fit.logoBox : q.k === 'button' ? (x.paint.fit.button || {}).box : key === 'photo' ? null : (fq && fq.cell && (stq.dw || stq.dh) ? fq.cell : (fq || {}).box)) : null;   // v4.0.3: a widened box shows as set
      if (fb) { left = fb.x * kb; top = fb.y * kb; w = fb.w * kb; h = fb.h * kb; }
      var d = document.createElement('div'); d.className = 'am-hit' + (key === e.piece || (e.multi && e.multi.length > 1 && e.multi.indexOf(key) > -1) ? ' on' : '') + (key === 'photo' ? ' photo' : ''); d.setAttribute('data-act', 'pickPiece'); d.setAttribute('data-v', key); d.title = key === 'photo' ? 'Photo: drag to move it inside its frame' : (isMagic ? magicName(x, key) : (PIECE_WORDS[key] || key)) + ': drag to move';
      d.style.cssText = 'left:' + (ox + left - 3) + 'px;top:' + (oy + top - 3) + 'px;width:' + (w + 6) + 'px;height:' + (h + 6) + 'px';
      el.appendChild(d);
      if (fixedMode(x) && q.k === 'text') d.addEventListener('dblclick', function () { setTimeout(function () { var wf = document.getElementById('am-tbwords'); if (wf) { wf.focus(); wf.select(); } }, 60); });   // v4.10.0
      var hit = { key: key, l: left, t: top, w: w, h: h, el: d }; if (key !== 'photo') HITS.push(hit);
      d.addEventListener('mousedown', function (ev) {
        if (ev.button) return; ev.preventDefault(); ev.stopPropagation();
        if (ev.shiftKey && fixedMode(x) && key !== 'photo') { var ms = (e.multi && e.multi.length ? e.multi : (e.piece ? [e.piece] : [])).slice(), mi = ms.indexOf(key); if (mi > -1) ms.splice(mi, 1); else ms.push(key); e.multi = ms; e.piece = ms[0] || null; DRAG_MOVED = true; render(); return; }   // v4.7.0: Shift-click picks several
        if (fixedMode(x)) { var gm = magicEl(x, key); e.multi = gm && gm.grp ? x.sr.magic.els.filter(function (o) { return o.grp === gm.grp && mShown(x, o.id); }).map(function (o) { return o.id; }) : []; if (e.multi.length && e.multi[0] !== key) { e.multi.splice(e.multi.indexOf(key), 1); e.multi.unshift(key); } }   // v4.9.1: a group selects whole
        var lk = fixedMode(x) ? (magicEl(x, key) || addOf(x, key)) : null; if (lk && lk.lock) { e.piece = key; render(); return; }   // v4.9.0: a locked piece selects but never moves
        if (S.crop && S.crop.id === key) { pushHist(); S._noHist = true; DRAG = { cropPan: true, key: key, x: x, sx: ev.clientX, sy: ev.clientY, bw: Math.max(1, d.offsetWidth - 6), bh: Math.max(1, d.offsetHeight - 6), src0: (magicEl(x, key).src || []).slice() }; return; }   // v4.9.0: drag the picture in its frame
        pushHist(); S._noHist = true;
        if (key === 'photo') { if (!x.sr.crop) return; DRAG = { pic: img, x: x, sx: ev.clientX, sy: ev.clientY, cx: x.sr.crop.cx, cy: x.sr.crop.cy, sel: 'photo' }; return; }
        var st = (x.sr.style && x.sr.style[styleKey(x, key)]) || {}; e.piece = key;
        var me0 = x.sr.magic && x.sr.magic.kit ? magicEl(x, key) : null, ph0 = me0 && me0.k === 'text' && me0.panel && mShown(x, me0.panel) ? HITS.filter(function (q) { return q.key === me0.panel; })[0] : null;   // v4.5.1: a line on a box moves the box
        if (ph0) { var stp = (x.sr.style && x.sr.style[me0.panel]) || {}; DRAG = { move: true, key: me0.panel, x: x, sx: ev.clientX, sy: ev.clientY, box: ph0, dx0: +stp.dx || 0, dy0: +stp.dy || 0, k: k, W: r.width, H: RH, ox: ox, oy: oy, el: d, stage: el, grp: grpOthers(x, me0.panel) }; return; }
        DRAG = { move: true, key: key, x: x, sx: ev.clientX, sy: ev.clientY, box: hit, dx0: +st.dx || 0, dy0: +st.dy || 0, k: k, W: r.width, H: RH, ox: ox, oy: oy, el: d, stage: el, grp: grpOthers(x, key) };
      });
      if (key === e.piece && key !== 'photo') {
        var hd = document.createElement('div'); hd.className = 'am-handle'; hd.title = 'Drag to resize';
        d.appendChild(hd);
        hd.addEventListener('mousedown', function (ev) { ev.preventDefault(); ev.stopPropagation(); pushHist(); S._noHist = true; var kk = styleKey(x, key); DRAG = { resize: true, key: key, x: x, sx: ev.clientX, box: hit, s0: (x.sr.sizes && x.sr.sizes[kk] != null) ? x.sr.sizes[kk] : 1, W: r.width, H: RH, el: d }; });
        if (key !== 'logo' && key !== 'button' && !(q.k === 'mimg' && (q.use === 'logo' || !fixedMode(x)))) ['w', 'h'].forEach(function (ax) {   // v4.0.2: give the words room
          var eh = document.createElement('div'); eh.className = 'am-edge ' + ax; eh.title = ax === 'w' ? 'Drag to make the box wider' : 'Drag to make the box taller'; d.appendChild(eh);
          eh.addEventListener('mousedown', function (ev) { ev.preventDefault(); ev.stopPropagation(); pushHist(); S._noHist = true; var st0 = (x.sr.style && x.sr.style[styleKey(x, key)]) || {}; DRAG = { edge: ax, key: key, x: x, sx: ev.clientX, sy: ev.clientY, box: hit, d0: +(ax === 'w' ? st0.dw : st0.dh) || 0, k: k, W: r.width, H: RH, el: d }; });
        });
      }
      if (key === e.piece && !fixedMode(x)) {   // the floating toolbar · v4.7.0: not on a re-fitted ad
        var tb = document.createElement('div'); tb.className = 'am-ftb';
        tb.innerHTML = toolbarHTML(x, key);
        var ty = oy + RH + 12;   // v4.0.2: under the ad, never over it (the picture may not have laid out yet)
        tb.style.cssText = 'left:' + Math.max(0, Math.min(ox + left, er.width - 420)) + 'px;top:' + ty + 'px';
        tb.addEventListener('mousedown', function (ev) { ev.stopPropagation(); });
        el.appendChild(tb);
        var tbw = tb.offsetWidth; if (tbw > er.width - 8) { tb.style.flexWrap = 'wrap'; tb.style.whiteSpace = 'normal'; tb.style.maxWidth = (er.width - 8) + 'px'; tbw = tb.offsetWidth; } tb.style.left = Math.max(4, Math.min(ox + (r.width - tbw) / 2, er.width - tbw - 4)) + 'px';   // kept inside the stage
      }
    });
  }
  // v4.0.3 · Improve: just this picture through the upscale Worker (submit, then poll), Before / After
  function upscaleUrl() { var cfg = CFG(); return cfg.upscaleWorker || (window.TA_CONFIG && window.TA_CONFIG.upscaleWorker) || 'https://upscaleinbxifycom.jeff-2cd.workers.dev/'; }
  function picOfKey(pk) { if (pk === 'magic') return S.magicImg; if (pk === 'logo') { var lg = S.input && S.input.logo; return lg ? (lg.main || lg.light) : null; } return S.photo && S.photo.img; }
  function improvePicture(pk) {
    var src = picOfKey(pk); if (!src) { toast('There is no picture to improve here.', 'err'); return; }
    S.improve = S.improve || {}; var st = S.improve[pk] = { busy: true, secs: 0, before: src, url: '', on: false, img: null }; render();
    var cv = src.getContext ? src : imgToCanvas(src), data = cv.toDataURL('image/png'), t0 = Date.now(), url = upscaleUrl(), ctx = { source_surface: 'ad-maker-improve' };
    var fail = function (m) { st.busy = false; delete S.improve[pk]; toast('Improve: ' + m, 'err'); render(); };
    var tick = setInterval(function () { st.secs = Math.round((Date.now() - t0) / 1000); var v = document.querySelector('#' + MOUNT_ID + ' .am-ftb .v'); if (v && st.busy) v.textContent = 'Improving\u2026 ' + st.secs + 's'; }, 1000);
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'submit', source: { type: 'base64', data: data }, scale: IMPROVE_SCALE, face_restore: false, context: ctx }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j || j.ok !== true || !j.vendor_request_id) throw new Error((j && j.error && j.error.message) || 'the upscale service did not take the picture.');
        var poll = function () {
          if (Date.now() - t0 > IMPROVE_CAP_MS) { clearInterval(tick); fail('it is taking more than 3 minutes. Try again.'); return; }
          fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'poll', vendor_request_id: j.vendor_request_id, context: ctx }) })
            .then(function (r) { return r.json(); }).then(function (q) {
              if (!q || q.ok !== true) { clearInterval(tick); fail((q && q.error && q.error.message) || 'the upscale failed.'); return; }
              if (q.phase === 'processing') { setTimeout(poll, IMPROVE_POLL_MS); return; }
              var u = q.upscaled && q.upscaled.url; if (!u) { clearInterval(tick); fail('no picture came back.'); return; }
              loadImg(u).then(function (im) { clearInterval(tick); if (!im) { fail('the improved picture would not load.'); return; } st.busy = false; st.url = u; st.img = im; st.on = true; applyImprove(pk); toast('Improved. Compare with Before / After.', 'ok'); });
            }).catch(function () { setTimeout(poll, IMPROVE_POLL_MS); });
        };
        setTimeout(poll, IMPROVE_POLL_MS);
      }).catch(function (e) { clearInterval(tick); fail(e.message || 'the upscale service could not be reached.'); });
  }
  function applyImprove(pk) {
    var st = S.improve && S.improve[pk]; if (!st) return;
    var use = st.on ? st.img : st.before;
    if (pk === 'magic') { S.baseVer = (S.baseVer || 0) + 1; S.magicImg = use; }   // v4.0.6: every picture cut from the ad gets sharper
    else if (pk === 'logo') { S.logoImproved = st.on ? { img: st.img, url: st.url } : null; }
    if (pk !== 'magic' && pk !== 'logo' && S.ticks) S.ticks = S.ticks.map(function (k) { return k === st.before || k === st.img ? use : k; });   // the tick follows the picture
    else { var p = (S.pics || []).filter(function (q) { return q.img === st.before || q.img === st.img; })[0]; if (p) { p.img = use; p.url = st.on ? st.url : (p.url === st.url ? '' : p.url); p.nativeWidth = use.naturalWidth || use.width; } if (S.photo) { S.photo.img = use; S.photo.url = p ? p.url : S.photo.url; S.photo.nativeWidth = use.naturalWidth || use.width; } var fx = S.ed && forward(); if (fx) fx.picImg = use; }
    repaintAll(); render();
  }
  function drawSuggestions(x, el, ox, oy, kb) {   // v4.0.6
    magicSuggestions(x).forEach(function (sg) {
      var f = x.paint.fit[sg.id], b = f && (f.cell || f.box); if (!b) return;
      var d = document.createElement('div'); d.className = 'am-sug'; d.style.cssText = 'left:' + (ox + b.x * kb - 4) + 'px;top:' + (oy + b.y * kb - 4) + 'px;width:' + (b.w * kb + 8) + 'px;height:' + (b.h * kb + 8) + 'px';
      var chip = document.createElement('div'); chip.className = 'am-sugchip'; chip.innerHTML = '<span>' + esc(sg.word) + '</span><button type="button" data-act="sugYes" data-k="' + sg.id + '" data-v="' + sg.kind + '">Yes</button><button type="button" data-act="sugNo" data-k="' + (sg.no || sg.id) + '">No</button>';
      chip.addEventListener('mousedown', function (ev) { ev.stopPropagation(); });
      d.appendChild(chip); el.appendChild(d);
    });
  }
  function toolbarHTML(x, key) {   // v4.2.0: a re-fitted ad's own elements get Layer too
    var h0 = toolbarHTML0(x, key); if (!addOf(x, key) && x.sr.magic && magicEl(x, key)) h0 += '<span class="sep"></span>' + layerBtnsHTML(key) + (x.sr.magic.kit ? groupBarHTML(x, key) : ''); return h0;
  }
  function toolbarHTML0(x, key) {
    var adX = addOf(x, key); if (adX) return addToolbarHTML(x, adX);   // v4.1.0
    var mEl = magicEl(x, key), st = (x.sr.style && x.sr.style[styleKey(x, key)]) || {}, name = mEl ? magicName(x, key) : key === 'photo' ? 'Photo' : (PIECE_WORDS[key] || key), h = '<span class="nm">' + esc(name) + '</span><span class="sep"></span>';
    var pal = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 6);
    var cornerSeg = function (pk) { var cur = ((x.sr.style && x.sr.style[pk]) || {}).corner || 'square'; return '<span class="sep"></span>' + [['square', 'Square'], ['rounded', 'Rounded'], ['round', 'Round']].map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="pCorner" data-k="' + pk + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join(''); };   // v4.0.3
    var impr = function (pk) { var st2 = S.improve && S.improve[pk]; return '<span class="sep"></span>' + (st2 && st2.busy ? '<span class="v">Improving\u2026 ' + (st2.secs || 0) + 's</span>' : st2 && st2.url ? '<button type="button" class="' + (st2.on ? 'on' : '') + '" data-act="pImproveShow" data-k="' + pk + '" data-v="after">After</button><button type="button" class="' + (st2.on ? '' : 'on') + '" data-act="pImproveShow" data-k="' + pk + '" data-v="before">Before</button>' : '<button type="button" data-act="pImprove" data-k="' + pk + '" title="Sharpen just this picture">Improve</button>'); };
    if (mEl && mEl.k === 'image' && Array.isArray(mEl.src) && x.sr.magic.kit) h += '<span class="v">Show more</span>' + [['t', '\u2191'], ['b', '\u2193'], ['l', '\u2190'], ['r', '\u2192']].map(function (q) { return '<button type="button" data-act="kitMore" data-k="' + key + '" data-v="' + q[0] + '" title="Show more of the picture this side">' + q[1] + '</button>'; }).join('') + '<span class="sep"></span>';   // v4.5.1
    if (mEl && mEl.k === 'image') return h + '<button type="button" data-act="pSize" data-v="-0.1">\u2212</button><span class="v">' + Math.round(((x.sr.sizes && x.sr.sizes[key]) || 1) * 100) + '%</span><button type="button" data-act="pSize" data-v="0.1">+</button>' + cornerSeg(key) + (mEl.use ? '' : impr('magic') + '<button type="button" data-act="mCleanPic" data-k="' + key + '" title="Paint out what you don\u2019t want">Clean up</button>' + (S.cutBusy === key ? '<span class="v">Cutting out\u2026</span>' : mEl.cut ? '<button type="button" class="on" data-act="mUncut" data-k="' + key + '" title="Back to the plain crop">Uncut</button>' : '<button type="button" data-act="mCutOut" data-k="' + key + '" title="Lift it off whatever is behind it, onto transparency">Cut out</button>')) + '<span class="sep"></span><button type="button" data-act="pHide">' + (mStepOf(x) === 'tune' ? 'Hide' : 'Remove') + '</button><button type="button" data-act="pReset" data-k="' + key + '">Reset</button>';   // v4.0.6
    if (mEl && mEl.k === 'panel') return h + '<button type="button" class="sw' + (!st.fill ? ' on' : '') + '" style="background:' + (mEl.color || '#fff') + ' !important" data-act="pFill" data-k="' + key + '" data-v="" title="As read"></button>' + pal.map(function (c) { return '<button type="button" class="sw' + (hex(st.fill) === c ? ' on' : '') + '" style="background:' + c + ' !important" data-act="pFill" data-k="' + key + '" data-v="' + c + '"></button>'; }).join('') + '<span class="sep"></span><button type="button" data-act="pHide">' + (mStepOf(x) === 'tune' ? 'Hide' : 'Remove') + '</button><button type="button" data-act="pReset" data-k="' + key + '">Reset</button>';
    if (key === 'photo') h += '<button type="button" data-act="pZoom" data-v="-0.1">Zoom \u2212</button><span class="v">' + Math.round(((x.sr.crop && x.sr.crop.zoom) || 1) * 100) + '%</span><button type="button" data-act="pZoom" data-v="0.1">Zoom +</button><button type="button" data-act="pFit">Fit</button>' + cornerSeg('photo') + impr('photo') + '<button type="button" data-act="pCleanPhoto" title="Paint out what you don\u2019t want; a cleaned copy goes beside the original">Clean up</button>';
    else if (key === 'logo') { var pl = typeof x.sr.plate === 'boolean' ? (x.sr.plate ? 'on' : 'off') : 'auto'; h += '<button type="button" data-act="pSize" data-v="-0.1">\u2212</button><span class="v">' + Math.round(((x.sr.sizes && x.sr.sizes.logo) || 1) * 100) + '%</span><button type="button" data-act="pSize" data-v="0.1">+</button><span class="sep"></span>' + ['auto', 'on', 'off'].map(function (v) { return '<button type="button" class="' + (pl === v ? 'on' : '') + '" data-act="platePick" data-v="' + v + '">Plate ' + v + '</button>'; }).join('') + cornerSeg('logo') + impr('logo'); }
    else {
      var f = fontsFor(), auto = mEl ? 'As in the ad' : (key === 'headline' || key === 'headline2' ? f.head : f.body), cur = st.font || '';
      var fams = FONT_PAIRS.map(function (p) { return p.head; }).concat(FONT_LIST).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 14);
      h += '<select data-pf="' + key + '" aria-label="Font"><option value="">' + esc(auto) + '</option>' + fams.map(function (fm) { return '<option value="' + esc(fm) + '"' + (fm === cur ? ' selected' : '') + '>' + esc(fm) + '</option>'; }).join('') + '</select>' +
        '<button type="button" data-act="pSize" data-v="-0.05" aria-label="Smaller">A\u2212</button><span class="v">' + Math.round(((x.sr.sizes && x.sr.sizes[styleKey(x, key)]) || 1) * 100) + '%</span><button type="button" data-act="pSize" data-v="0.05" aria-label="Larger">A+</button><span class="sep"></span>' +
        '<button type="button" class="sw none' + (!st.color ? ' on' : '') + '" data-act="pcColour" data-k="' + key + '" data-v="" title="By contrast">\u2205</button>' + pal.map(function (c) { return '<button type="button" class="sw' + (hex(st.color) === c ? ' on' : '') + '" style="background:' + c + ' !important" data-act="pcColour" data-k="' + key + '" data-v="' + c + '" aria-label="' + c + '"></button>'; }).join('');
    }
    return h + '<span class="sep"></span>' + (key === 'photo' ? '' : '<button type="button" data-act="pHide" title="' + (mEl && mStepOf(x) !== 'tune' ? 'Remove' : 'Hide') + ' (Delete)">' + (mEl && mStepOf(x) !== 'tune' ? 'Remove' : 'Hide') + '</button>') + '<button type="button" data-act="pReset" data-k="' + key + '">Reset</button>';
  }
  function guide(stage, vert, pos) { var g = document.createElement('div'); g.className = 'am-guide ' + (vert ? 'v' : 'h'); g.style[vert ? 'left' : 'top'] = pos + 'px'; stage.appendChild(g); }
  function nudgePiece(dxd, dyd) {   // keyboard: move the selected piece, kept inside the ad
    var e = S.ed, key = e && e.piece; if (!key || key === 'photo') return;
    var hit = HITS.filter(function (q) { return q.key === key; })[0], x = forward(); if (!hit || !x) return;
    var L = IxAdLayouts.LAYOUTS[x.sr.layout], D = IxAdLayouts.CONST.DESIGN[L.shape], img = document.querySelector('#am-st img'); if (!img) return;
    var r = img.getBoundingClientRect(), k = r.width / D.w;
    var rh = x.paint && x.paint.width ? r.width * x.paint.height / x.paint.width : r.height;
    var nl = clamp(hit.l + dxd * k, 0, r.width - hit.w), nt = clamp(hit.t + dyd * k, 0, rh - hit.h);
    each(function (y) { var pp = pieceOf(y.sr, styleKey(y, key)); pp.dx = Math.round((+pp.dx || 0) + (nl - hit.l) / k); pp.dy = Math.round((+pp.dy || 0) + (nt - hit.t) / k); tidy(y.sr, styleKey(y, key)); });
    render();
  }
  function onKeyFT(ev) {
    if (S.screen !== 'finetune' || !S.ed || S.cu) return;   // v4.0.7: not while Clean up is open
    var tg = ev.target && ev.target.tagName; if (tg === 'INPUT' || tg === 'SELECT' || tg === 'TEXTAREA') return;
    if ((ev.metaKey || ev.ctrlKey) && (ev.key === 'z' || ev.key === 'Z')) { ev.preventDefault(); var b0 = document.querySelector('#' + MOUNT_ID + ' [data-act="' + (ev.shiftKey ? 'redo' : 'undo') + '"]'); if (b0) b0.click(); return; }
    if (!S.ed.piece) return;
    var step = ev.shiftKey ? 10 : 2, mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[ev.key];
    if (mv) { ev.preventDefault(); nudgePiece(mv[0], mv[1]); return; }
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); var hb = document.querySelector('#' + MOUNT_ID + ' #am-fixbar [data-op="del"]') || document.querySelector('#' + MOUNT_ID + ' .am-ftb [data-act="pHide"]') || document.querySelector('#' + MOUNT_ID + ' .am-ftb [data-act="delSel"]'); if (hb) hb.click(); return; }
    if (ev.key === 'Escape') { S.ed.piece = null; S.ed.multi = []; S.railOpen = false; render(); }
  }
  // ══════════════════════════════════════════════════════════════
  //  3 · Make — the workbench
  // ══════════════════════════════════════════════════════════════
  function paletteHTML(cur, act, extra) {
    var sw = swatchesHTML(cur, act, (S.ed.palette || []).map(function (h) { return [h, 'Added']; }));
    return '<div class="am-swrow">' + sw + '<input type="color" data-st="' + extra + 'Pick" value="' + (cur || '#000000') + '" title="Any colour"><input class="am-inp' + (cur ? ' am-dirty' : '') + '" data-st="' + extra + '" placeholder="#hex" maxlength="7" value="' + esc(cur || '') + '" style="height:28px !important;width:84px !important;font-size:12px !important"></div>';
  }
  function backgroundsGroupHTML(x) {
    var bg = x.sr.bg || '', b2 = x.sr.bg2 || null, plate = typeof x.sr.plate === 'boolean' ? (x.sr.plate ? 'on' : 'off') : 'auto';
    var ch = JSON.stringify([x.sr.bg || null, x.sr.bg2 || null, x.sr.plate]) !== JSON.stringify([x.sr0.bg || null, x.sr0.bg2 || null, x.sr0.plate]);
    var seg = function (act, cur, opts) { return '<div class="am-seg">' + opts.map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="' + act + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var cl = colours(), custom = bg && ['main', 'accent', 'white'].indexOf(bg) < 0 ? hex(bg) : (bg === 'main' ? hex(cl.main) : bg === 'accent' ? hex(cl.accent) : bg === 'white' ? WHITE : '');
    var h = '<div class="am-grp' + (ch ? ' am-grp-dirty' : '') + '"><h4>Backgrounds' + (ch ? revert('layoutCancel') : '') + '</h4>' +
      '<div class="am-ctl">' + seg('bgCount', b2 ? '2' : '1', [['1', 'One'], ['2', 'Two']]) + '</div>' +
      '<div class="am-ctl"><div class="am-lab">Panel 1 <span class="am-light">' + (bg ? '' : 'the layout\u2019s') + '</span>' + (bg ? revert('bgPick', ' data-v=""') : '') + '</div>' + paletteHTML(custom, 'bgColour', 'bg') + '</div>';
    if (b2) h += '<div class="am-ctl"><div class="am-lab">Panel 2 <span class="am-light">' + Math.round((b2.w || 0.35) * 100) + '% of the ' + (b2.side === 'top' || b2.side === 'bottom' ? 'height' : 'width') + ' \u00b7 drag the split on the stage</span></div>' + paletteHTML(hex(b2.color) || '', 'bg2Colour', 'bg2') +
      '<div class="am-zoomrow" style="margin-top:6px"><input type="range" min="0.05" max="0.8" step="0.01" value="' + (b2.w || 0.35) + '" data-st="bg2w"><span class="v">' + Math.round((b2.w || 0.35) * 100) + '%</span></div>' +
      seg('bg2Side', ['left', 'right', 'top', 'bottom'].indexOf(b2.side) > -1 ? b2.side : 'right', [['left', 'Left'], ['right', 'Right'], ['top', 'Top'], ['bottom', 'Bottom']]) + '</div>';
    h += '<div class="am-ctl"><div class="am-lab">Add a colour to the palette</div><div class="am-swrow"><input type="color" data-st="palPick" value="#000000"><input class="am-inp" data-st="palAdd" placeholder="#hex, then Enter" maxlength="7" style="height:28px !important;width:110px !important;font-size:12px !important"></div></div></div>';
    return h;
  }
  function arrangementGroupHTML(x) {
    var shape = cardShape(x), L = IxAdLayouts.LAYOUTS, codes = Object.keys(L).filter(function (c) { return L[c].shape === shape && (L[c].asIs ? !!(S.input && S.input.asIs) : (!L[c].usesPhoto || (S.input && S.input.photo))); });   // v2.7.1: as-is only for a same-type source
    var ch = x.sr.layout !== x.sr0.layout;
    return '<div class="am-grp' + (ch ? ' am-grp-dirty' : '') + '"><h4>Arrangement <small>' + esc(shapeLabel(shape)) + '</small>' + (ch ? revert('layoutBack') : '') + '</h4>' +
      '<select class="am-sel' + (ch ? ' am-dirty' : '') + '" id="am-layout" style="height:32px !important;font-size:12.5px !important;width:100% !important">' + codes.map(function (c) { return '<option value="' + c + '"' + (c === x.sr.layout ? ' selected' : '') + '>' + esc(c + ' \u00b7 ' + L[c].name + (L[c].usesPhoto ? ' (photo)' : '')) + '</option>'; }).join('') + '</select></div>';
  }
  function fontPickHTML(x) {
    var k = styleKey(x, S.ed.piece), st = (x.sr.style && x.sr.style[k]) || {}, f = fontsFor(), autoFam = k === 'headline' ? f.head : f.body;
    var fams = FONT_PAIRS.map(function (p) { return p.head; }).concat(FONT_LIST).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 12);
    fams.forEach(IxAdLayouts.ensureFont);
    return '<div class="am-fontpick"><button type="button" class="' + (!st.font ? 'on' : '') + '" data-act="fontPick" data-v="">' + esc(autoFam) + '<small>the layout\u2019s</small></button>' + fams.map(function (fam) { return '<button type="button" class="' + (st.font === fam ? 'on' : '') + '" style="font-family:\'' + esc(fam) + '\'" data-act="fontPick" data-v="' + esc(fam) + '">' + esc(fam) + '</button>'; }).join('') + '</div>';
  }
  // v3.0.0 · Pick: a few directions, large. Keep one as it is, or take one into Fine-tune.
  // v3.0.0: which recipe keys each Fine-tune group owns (for its gold dot and its cancel)
  // v3.0.1: every wording line with a Show tick (off hides it on this ad; on adds a line the layout does not carry)
  function wordRows(x) {
    if (x.sr.magic) return x.sr.magic.els.filter(function (m) { return m.k === 'text'; }).map(function (m) { return '<div class="am-wrow"><div class="am-lab">' + esc(magicName(x, m.id)) + '</div><textarea class="am-inp am-mtxt" data-mt="' + m.id + '" rows="' + Math.min(4, Math.max(1, Math.ceil(String(m.txt || '').length / 48))) + '">' + esc(m.txt || '') + '</textarea></div>'; }).join('');   // v4.0.6: the ad's own words, editable
    var e = S.ed, carried = {}; (IxAdLayouts.LAYOUTS[x.sr.layout].els || []).forEach(function (el) { if (el.k === 'text') carried[el.slot === 'headline' ? e.head : el.slot] = 1; if (el.k === 'button') carried.button = 1; });   // the layout's own places
    var EXTRA = (IxAdLayouts.CONST.EXTRA_SLOTS || []);
    return SLOTS.map(function (sl) {
      var k = sl[0], st = (x.sr.style && x.sr.style[styleKey(x, k)]) || {}, ch = S.words[k] !== e.w0[k];
      var canAdd = EXTRA.indexOf(k) > -1, onAd = carried[k] ? st.show !== false : (canAdd && st.show === true);
      var tickable = carried[k] || canAdd;
      var vars = (S.variants && S.variants[k]) || [];
      var varSel = vars.length > 1 ? '<select class="am-sel am-varsel" data-var="' + k + '" title="Other sources say it differently" style="height:26px !important;font-size:11.5px !important;width:100% !important;margin-top:4px"><option value="">Other sources: ' + (vars.length - 1) + ' more version' + (vars.length > 2 ? 's' : '') + '</option>' + vars.map(function (q) { return '<option value="' + esc(q.v) + '">From ' + esc(q.from) + ': ' + esc(q.v.slice(0, 70)) + '</option>'; }).join('') + '</select>' : '';
      return '<div class="am-wrow"><div class="am-lab">' + esc(sl[1]) + (ch ? revert('fCancel', ' data-k="' + k + '"') : '') +
        (tickable ? '' : '<span class="am-light" style="margin-left:auto;font-size:11px">this layout has no place for it</span>') + '</div>' +   // v4.0.3: show or hide lives in Elements
        inp('data-f="' + k + '"', (x.words && x.words[k] != null) ? x.words[k] : S.words[k], ch) + varSel + '</div>';
    }).join('');
  }
  // ── v4.0.0 · Canva-style Fine-tune ───────────────────────
  function histBar() {
    var e = S.ed;
    return '<div class="am-hist"><button type="button" class="am-btn2" data-act="undo"' + ((e.hist || []).length ? '' : ' disabled') + ' title="Undo (\u2318Z)">\u21b6 Undo</button><button type="button" class="am-btn2" data-act="redo"' + ((e.fut || []).length ? '' : ' disabled') + ' title="Redo (\u21e7\u2318Z)">\u21b7 Redo</button><button type="button" class="am-btn2" data-act="resetAll">Reset all</button></div>';
  }
  function layerKeys(x) { var ks = pieceSlots(x).map(function (q) { return q[0]; }); if (S.input && S.input.photo && (IxAdLayouts.LAYOUTS[x.sr.layout] || {}).usesPhoto) ks.push('photo'); return ks; }
  function magicLayersHTML(x) {   // v4.0.6: the ad's own elements, and every line the reader found to put back
    var e = S.ed, openE = e.elOpen !== false, shownTxt = {};
    var rows = x.sr.magic.els.map(function (m) {
      var st = (x.sr.style && x.sr.style[m.id]) || {}, shown = st.show !== false; if (m.k === 'text' && shown) shownTxt[String(m.txt || '').trim()] = 1;
      return '<div class="am-ly' + (e.piece === m.id ? ' on' : '') + (shown ? '' : ' off') + '"><span class="nm" data-act="pickPiece" data-v="' + m.id + '">' + esc(magicName(x, m.id)) + '</span>' +
        '<button type="button" data-act="layerEyeM" data-k="' + m.id + '" title="' + (shown ? 'Hide' : 'Show') + '">' + (shown ? '\u25cf' : '\u25cc') + '</button><button type="button" data-act="pReset" data-k="' + m.id + '" title="Reset">\u21ba</button></div>';
    }).join('');
    var lines = poolLines().concat((S.srcs || []).reduce(function (acc, r) { var L = r.snap && r.snap.read && r.snap.read.layout; (L && L.elements || []).forEach(function (el) { if (el.kind === 'text' && el.text) acc.push(el.text); }); return acc; }, []));
    var seen = {}, adds = lines.filter(function (l) { l = String(l || '').trim(); if (!l || seen[l] || shownTxt[l]) return false; seen[l] = 1; return true; });
    return '<div class="am-acc' + (openE ? ' am-accopen' : '') + ' am-elacc"><button type="button" class="am-acch" data-act="elToggle"><span>Elements</span><span class="pm">' + (openE ? '\u2212' : '+') + '</span></button>' +
      (openE ? '<div class="am-layers">' + rows + '</div><div class="am-note" style="margin-top:6px">To put things back, go to <a href="#" class="am-up" data-act="mStep" data-v="add">2 Add back</a>.</div>' : '') +   // v4.0.7
      '</div><div class="am-wholehd">The whole ad</div>';
  }
  function layersHTML(x) {
    if (x.sr.magic) return magicLayersHTML(x);
    var e = S.ed, carried = {}; (IxAdLayouts.LAYOUTS[x.sr.layout].els || []).forEach(function (el) { if (el.k === 'text') carried[el.slot === 'headline' ? e.head : el.slot] = 1; if (el.k === 'button') carried.button = 1; if (el.k === 'chip' || el.k === 'lbox') carried.logo = 1; });
    var all = SLOTS.map(function (sl) { return sl[0]; }).concat(['logo']).filter(function (k) { return carried[k] || (IxAdLayouts.CONST.EXTRA_SLOTS || []).indexOf(k) > -1; });
    if (S.input && S.input.photo && (IxAdLayouts.LAYOUTS[x.sr.layout] || {}).usesPhoto) all.unshift('photo');
    var openE = S.ed.elOpen !== false;   // v4.0.3: Elements opens and closes like the groups
    return '<div class="am-acc' + (openE ? ' am-accopen' : '') + ' am-elacc"><button type="button" class="am-acch" data-act="elToggle"><span>Elements</span><span class="pm">' + (openE ? '\u2212' : '+') + '</span></button>' + (openE ? '<div class="am-layers">' + all.map(function (k) {
      var st = (x.sr.style && x.sr.style[styleKey(x, k)]) || {}, extra = isExtra(x, k), shown = k === 'photo' ? true : extra ? st.show === true : st.show !== false;
      var empty = k !== 'logo' && k !== 'photo' && !S.words[k];
      return '<div class="am-ly' + (e.piece === k ? ' on' : '') + (shown && !empty ? '' : ' off') + '"><span class="nm" data-act="pickPiece" data-v="' + k + '">' + esc(k === 'photo' ? 'Photo' : PIECE_WORDS[k] || k) + (empty ? ' <i>no words</i>' : '') + '</span>' +
        (k === 'photo' ? '' : '<button type="button" data-act="layerEye" data-k="' + k + '" title="' + (shown ? 'Hide' : 'Show') + '" aria-label="' + (shown ? 'Hide' : 'Show') + ' ' + esc(PIECE_WORDS[k] || k) + '">' + (shown ? '\u25cf' : '\u25cc') + '</button>') +
        '<button type="button" data-act="pReset" data-k="' + k + '" title="Reset this piece" aria-label="Reset ' + esc(PIECE_WORDS[k] || k) + '">\u21ba</button></div>';
    }).join('') + '</div>' : '') + '</div><div class="am-wholehd">The whole ad</div>';
  }
  function foundPicsHTML() {
    var pics = (S.pics || []).map(function (p, i) { return { p: p, i: i }; }).filter(function (q) { return !q.p.whole; }); if (!pics.length) return '';
    later(function () { document.querySelectorAll('#' + MOUNT_ID + ' [data-fpcv]').forEach(function (el) { var p = S.pics[+el.getAttribute('data-fpcv')]; if (p && p.img) { el.innerHTML = ''; el.appendChild(canvasView(p.img.getContext ? p.img : imgToCanvas(p.img), 56, true)); } }); });
    var fx2 = S.ed && forward(); return '<div class="am-lab">The photo, from the sources</div><div class="am-ppics">' + pics.map(function (q) { return '<button type="button" class="am-ppic' + ((fx2 && fx2.picImg ? fx2.picImg === q.p.img : (S.photo && S.photo.img === q.p.img)) && S.usePhoto ? ' on' : '') + '" data-pick="' + q.i + '" data-fpcv="' + q.i + '" title="' + esc(q.p.label || 'piece') + '"></button>'; }).join('') + '</div>';
  }
  function keepBase() {   // v4.4.0: a copy of the printed picture (and the one under Clean up) for Undo, once per change
    if (!S.magicBase) return null; var v = S.baseVer || 0; S.baseCopies = S.baseCopies || {};
    if (!S.baseCopies[v]) { var cp = function (c) { if (!c) return null; var k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); return k; };
      S.baseCopies[v] = { base: cp(S.magicBase), img: S.magicImg === S.magicRaw ? null : cp(S.magicImg), cleaned: JSON.parse(JSON.stringify(S.magicCleaned || {})) };
      Object.keys(S.baseCopies).map(Number).sort(function (a, b) { return a - b; }).slice(0, -BASE_KEEP).forEach(function (k) { delete S.baseCopies[k]; }); }
    return v;
  }
  function snapHist() { var e = S.ed, x = forward(); if (!e || !x) return null; return JSON.stringify({ id: x.id, sr: x.sr, words: S.words, head: e.head, bv: keepBase() }); }
  function pushHist() { var e = S.ed, sn = snapHist(); if (!sn) return; e.hist = (e.hist || []).concat([sn]).slice(-60); e.fut = []; }
  function applySnap(sn) {
    var o = JSON.parse(sn), e = S.ed, x = itemById(o.id); if (!x) return; x.sr = o.sr; S.words = o.words; e.head = o.head;
    var bc = o.bv != null && S.baseCopies && S.baseCopies[o.bv];   // v4.4.0: the printed picture as it was at that step
    if (bc && o.bv !== S.baseVer) { keepBase(); var g = S.magicBase.getContext('2d'); g.clearRect(0, 0, S.magicBase.width, S.magicBase.height); g.drawImage(bc.base, 0, 0); S.magicImg = bc.img || S.magicRaw; S.magicCleaned = JSON.parse(JSON.stringify(bc.cleaned)); S.baseVer = o.bv; }
    repaintAll();
  }
  function grpKeys(k) { return { words: [], colours: ['bg', 'bg2', 'style'], type: ['style', 'sizes'], space: ['align'], picture: ['crop', 'layout', 'behind'], panels: ['shared', 'style'], logo: ['plate', 'sizes'], frame: ['border', 'radius'] }[k] || []; }
  function grpDirty(x, k) {
    var e = S.ed, d = function (a, b) { return JSON.stringify(a === undefined ? null : a) !== JSON.stringify(b === undefined ? null : b); };
    var stv = function (sr, prop) { var o = {}; Object.keys((sr.style || {})).forEach(function (pk) { var v = sr.style[pk] && sr.style[pk][prop]; if (v) o[pk] = v; }); return o; };
    if (k === 'words') return SLOTS.some(function (sl) { return S.words[sl[0]] !== e.w0[sl[0]]; }) || e.head !== e.head0;
    if (k === 'colours') return d(x.sr.bg, x.sr0.bg) || d(x.sr.bg2, x.sr0.bg2) || d(stv(x.sr, 'color'), stv(x.sr0, 'color'));
    if (k === 'type') return d(stv(x.sr, 'font'), stv(x.sr0, 'font')) || d(x.sr.sizes, x.sr0.sizes);
    if (k === 'space') return d(x.sr.align, x.sr0.align);
    if (k === 'picture') return d(x.sr.crop, x.sr0.crop) || d(x.sr.layout, x.sr0.layout) || d(x.sr.behind, x.sr0.behind);
    if (k === 'panels') return d(x.sr.shared, x.sr0.shared) || d(stv(x.sr, 'fill'), stv(x.sr0, 'fill'));
    if (k === 'logo') return d(x.sr.plate, x.sr0.plate);
    if (k === 'frame') return d(x.sr.border, x.sr0.border) || d(x.sr.radius, x.sr0.radius);
    return false;
  }
  // ── v4.0.5 · Ask for a concept ───────────────────────────
  function askPanel() {
    var a = S.ask = S.ask || { text: '', busy: false, err: '', target: null, hints: false, listening: false }, tg = a.target ? itemById(a.target) : null;
    return '<div class="am-ask"><div class="am-askh"><b>Ask for a concept</b><span class="am-light">Type or say what you want. It is made from these ads\u2019 colours, pictures and words, and the customer\u2019s brand colours, fonts and logo.</span><button type="button" class="am-info" data-act="askHints" title="Phrasing that works" aria-label="Phrasing that works">i</button></div>' +
      (a.hints ? '<div class="am-askhints">' + ASK_HINTS.map(function (hh) { return '<button type="button" data-act="askUse" data-v="' + esc(hh) + '">' + esc(hh) + '</button>'; }).join('') + '</div>' : '') +
      (tg ? '<div class="am-asktarget">Changing <b>' + esc(tg.label) + '</b> \u00b7 the original stays. <a href="#" class="am-up" data-act="askClear">Make new concepts instead</a></div>' : '') +
      '<div class="am-askrow"><textarea id="am-askt" rows="2" placeholder="e.g. Keep her photo and the logo, drop the green box, use just one line from it"' + (a.busy ? ' disabled' : '') + '>' + esc(a.text) + '</textarea>' +
      '<button type="button" class="am-mic' + (a.listening ? ' on' : '') + '" data-act="askMic" title="Say it" aria-label="Say it">' + (a.listening ? '\u25a0' : '\ud83c\udf99') + '</button>' +
      '<button type="button" class="am-btn2 ix-ai-btn" data-act="askGo"' + (a.busy || !a.text.trim() ? ' disabled' : '') + '>' + (a.busy ? 'Making\u2026' : tg ? 'Change it' : 'Make concepts') + '</button></div>' +
      (a.err ? '<div class="am-err" style="margin-top:8px">' + esc(a.err) + '</div>' : '') + '</div>';
  }
  var REC = null;
  function askMic() {
    var a = S.ask; var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('This browser cannot take dictation; type it, or use the Mac\u2019s dictation key.', 'err'); return; }
    if (a.listening && REC) { REC.stop(); return; }
    REC = new SR(); REC.lang = 'en-US'; REC.continuous = true; REC.interimResults = true; var base = a.text ? a.text.replace(/\s+$/, '') + ' ' : '';
    REC.onresult = function (ev) { var txt = ''; for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript; a.text = base + txt; var ta = document.getElementById('am-askt'); if (ta) ta.value = a.text; var go = document.querySelector('#' + MOUNT_ID + ' [data-act="askGo"]'); if (go) go.disabled = !a.text.trim(); };
    REC.onend = function () { a.listening = false; REC = null; render(); };
    REC.onerror = function (ev) { a.listening = false; toast('Dictation stopped: ' + (ev.error || 'unknown'), 'err'); };
    a.listening = true; REC.start(); render();
  }
  function poolColourList() { var out = []; (S.srcs || []).forEach(function (r) { if (r.snap) (r.snap.adColours || []).forEach(function (cc) { var h0 = hex(cc); if (h0 && out.indexOf(h0) < 0) out.push(h0); }); }); (S.adColours || []).forEach(function (cc) { var h0 = hex(cc); if (h0 && out.indexOf(h0) < 0) out.push(h0); }); var cl = colours(); [cl.main, cl.accent].forEach(function (cc) { var h0 = hex(cc); if (h0 && out.indexOf(h0) < 0) out.push(h0); }); return out; }
  function poolLines() { var out = []; SLOTS.forEach(function (sl) { var vs = (S.variants && S.variants[sl[0]]) || []; if (!vs.length && S.words[sl[0]]) vs = [{ v: S.words[sl[0]] }]; vs.forEach(function (q) { if (q.v && out.indexOf(q.v) < 0) out.push(q.v); }); }); return out; }
  function wordsFromPool(txt, lines) {   // every word must already be in the pool's words: lines may be cut, nothing added
    var bag = {}; lines.join(' ').toLowerCase().replace(/[^a-z0-9@.'\- ]+/g, ' ').split(/\s+/).forEach(function (w) { if (w) bag[w.replace(/^[.'\-]+|[.'\-]+$/g, '')] = 1; });
    return String(txt || '').toLowerCase().replace(/[^a-z0-9@.'\- ]+/g, ' ').split(/\s+/).every(function (w) { w = w.replace(/^[.'\-]+|[.'\-]+$/g, ''); return !w || bag[w]; });
  }
  function askGo() {
    var a = S.ask, cfg = CFG(), shape = S.shape || 'banner', tg = a.target ? itemById(a.target) : null;
    if (!cfg.anthropicProxy) { a.err = 'TA_CONFIG.anthropicProxy is missing on this page, so there is no one to ask.'; render(); return; }
    var lead = S.pool && S.pool.lead && S.pool.lead.snap, srcCv = lead && (lead.srcCanvas || lead.verImg) || S.srcCanvas, img64 = '';
    try { if (srcCv) { var sc0 = scaled(srcCv.getContext ? srcCv : imgToCanvas(srcCv), 1200); img64 = sc0.toDataURL('image/jpeg', 0.85).split(',')[1]; } } catch (e) { img64 = ''; }
    var cols = poolColourList(), lines = poolLines(), pics = (S._poolPics || (S.pics || []).filter(function (p) { return !p.whole; }));
    var cb = cust() || {}, bf = fontsFor(), brandMain = hex(cb.main), brandAcc = hex(cb.accent);   // v4.0.10: the customer record always counts
    [brandMain, brandAcc].forEach(function (h0) { if (h0 && cols.indexOf(h0) < 0) cols.push(h0); });
    var brandFonts = bf.from === 'customer' ? [bf.head, bf.body].filter(Boolean) : [];
    var fonts = brandFonts.concat(FONT_PAIRS.map(function (p) { return p.head; }), FONT_PAIRS.map(function (p) { return p.body; }), FONT_LIST).filter(function (v, i, arr) { return v && arr.indexOf(v) === i; }).slice(0, 26);
    var brandNote = (brandMain || brandAcc ? ' The customer\'s BRAND colours (from the customer record): ' + (brandMain ? 'main ' + brandMain : '') + (brandAcc ? (brandMain ? ', ' : '') + 'accent ' + brandAcc : '') + '. When the user asks for the brand, her colours, or the logo\'s colours, use these.' : '') + (brandFonts.length ? ' The customer\'s BRAND fonts: heading ' + bf.head + ', body ' + bf.body + '.' : '');
    var lays = Object.keys(IxAdLayouts.LAYOUTS).filter(function (k) { var L = IxAdLayouts.LAYOUTS[k]; return L.shape === shape && !L.asIs; }).map(function (k) { var L = IxAdLayouts.LAYOUTS[k]; return k + ': ' + (L.label || L.name || k) + (L.usesPhoto ? ' (has a photo place)' : ' (no photo)') + '; places: ' + (L.els || []).filter(function (e) { return e.k === 'text' || e.k === 'button'; }).map(function (e) { return e.slot || e.k; }).join(', '); });
    var words = {}; SLOTS.forEach(function (sl) { var vs = (S.variants && S.variants[sl[0]]) || []; words[sl[0]] = vs.length ? vs.map(function (q) { return q.v; }) : (S.words[sl[0]] ? [S.words[sl[0]]] : []); });
    var system = 'You design small newsletter ads for local businesses inside an ad editor. You answer ONLY with JSON, no prose, no code fences. ' +
      'Make at most ' + ASK_MAX + ' concepts for a ' + shape + ' (' + (shape === 'banner' ? '700 x 235' : '480 x 400') + ' px) that do what the user asks, using ONLY what is in the pool. Rules: ' +
      '1) colours: only these hex values, or #FFFFFF / #000000: ' + cols.join(', ') + '. 2) fonts: only these names: ' + fonts.join(', ') + '. ' +
      '3) words: you may pick a line, cut a line down, or pick one sentence of it, but every word you use must already appear in the pool words; never write new words. Leave a slot out of "words" to keep it as it is; set it to "" to remove it. ' +
      '4) layout: one of these codes: ' + lays.join(' | ') + '. 5) picture: an index into the pictures list, or null for no photo. ' +
      'Schema: {"concepts":[{"label":"2-5 words","what":"one plain sentence","layout":"CODE","picture":0,"bg":"#hex or null","words":{"headline":"..."},"hide":["slot"],"show":["slot"],"style":{"slot":{"color":"#hex","fill":"#hex","font":"Name"}},"sizes":{"slot":1.2},"shared":{"color":"#hex","slots":["headline","supporting"]},"behind":false,"border":{"w":3,"color":"#hex"},"radius":"round or null","photoCorner":"square|rounded|round"}]}. ' +
      'Slots: headline, headline2, supporting, button, phone, website, small_print, business, logo. The logo comes from the customer record and is always available.' + brandNote;
    var user = 'Request: ' + a.text.trim() + '\n\nPool words (by slot): ' + JSON.stringify(words) + '\nPictures: ' + JSON.stringify(pics.map(function (p, i) { return { index: i, label: p.label || 'picture', w: p.img && p.img.width, h: p.img && p.img.height, cutByUser: !!p.marked }; })) +
      (tg ? '\n\nChange THIS concept (keep what the request does not mention): ' + JSON.stringify({ label: tg.label, layout: tg.sr.layout, recipe: tg.sr, words: tg.words || null }) : '') + (img64 ? '\n\nThe image is the source ad the pool was read from.' : '');
    var content = (img64 ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img64 } }] : []).concat([{ type: 'text', text: user }]);
    a.busy = true; a.err = ''; render();
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: ASK_MODEL, max_tokens: 2500, system: system, messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('The Anthropic proxy answered HTTP ' + r.status + '.');
        var txt = (r.j.content || []).map(function (c) { return c.type === 'text' ? c.text : ''; }).join('').replace(/```json|```/g, '').trim();
        var obj; try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('The answer was not a recipe Ad Maker can read.'); }
        return applyAsked((obj.concepts || []).slice(0, ASK_MAX), tg, cols, fonts, lines, pics);
      }).then(function (n) { a.busy = false; if (!n) a.err = 'Nothing usable came back. Try saying it another way (\u24d8 has examples).'; else { a.text = ''; a.target = null; toast(n + ' concept' + (n > 1 ? 's' : '') + ' made from your request.', 'ok'); } render(); })
      .catch(function (e) { a.busy = false; a.err = e.message || 'The request failed.'; render(); });
  }
  function applyAsked(list, tg, cols, fonts, lines, pics) {
    var shape = S.shape || 'banner', okHex = function (v) { var h0 = hex(v); return h0 && (cols.indexOf(h0) > -1 || h0 === '#FFFFFF' || h0 === '#000000') ? h0 : null; };
    var SL = SLOTS.map(function (sl) { return sl[0]; }).concat(['logo']), made = [], chain = Promise.resolve(), photo0 = S.photo, use0 = S.usePhoto;
    list.forEach(function (c) {
      chain = chain.then(function () {
        var L = IxAdLayouts.LAYOUTS[c.layout]; if (!L || L.shape !== shape || L.asIs) { if (!tg) return; c.layout = tg.sr.layout; L = IxAdLayouts.LAYOUTS[c.layout]; }
        var pic = (c.picture != null && pics[+c.picture]) ? pics[+c.picture] : (tg ? null : null);
        if (pic) { S.photo = Object.assign({}, pic); S.usePhoto = true; } else if (tg) usePicOf(tg); else S.usePhoto = false;
        return layoutInput().then(function (inp) {
          var base = tg && tg.sr.layout === c.layout ? JSON.parse(JSON.stringify(tg.sr)) : ((IxAdLayouts.choose(inp)[shape] || []).filter(function (q) { return q.layout === c.layout && !(q.crop && q.crop.mode === 'close'); })[0] || null);
          if (!base) return; var sr = JSON.parse(JSON.stringify(base)); sr.style = sr.style || {}; sr.sizes = sr.sizes || {};
          if (okHex(c.bg)) sr.bg = okHex(c.bg);
          (c.hide || []).forEach(function (k) { if (SL.indexOf(k) > -1) { sr.style[k] = Object.assign({}, sr.style[k] || {}, { show: false }); } });
          (c.show || []).forEach(function (k) { if (SL.indexOf(k) > -1) { sr.style[k] = Object.assign({}, sr.style[k] || {}); if ((IxAdLayouts.CONST.EXTRA_SLOTS || []).indexOf(k) > -1) sr.style[k].show = true; else delete sr.style[k].show; } });
          Object.keys(c.style || {}).forEach(function (k) { if (SL.indexOf(k) < 0) return; var v = c.style[k] || {}, st = sr.style[k] = Object.assign({}, sr.style[k] || {}); if (okHex(v.color)) st.color = okHex(v.color); if (okHex(v.fill)) st.fill = okHex(v.fill); if (v.font && fonts.indexOf(v.font) > -1) st.font = v.font; });
          Object.keys(c.sizes || {}).forEach(function (k) { if (SL.indexOf(k) > -1 && isFinite(+c.sizes[k])) sr.sizes[k] = clamp(+c.sizes[k], IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX); });
          if (c.shared && okHex(c.shared.color)) sr.shared = { color: okHex(c.shared.color), slots: (c.shared.slots || []).filter(function (k) { return SL.indexOf(k) > -1; }) };
          if (c.behind === true && L.usesPhoto) sr.behind = { op: 0.75 }; else if (c.behind === false) delete sr.behind;
          if (c.border && okHex(c.border.color)) sr.border = { w: clamp(+c.border.w || 3, 1, 12), color: okHex(c.border.color) };
          if (c.radius === 'round') sr.radius = 'round';
          if (c.photoCorner === 'rounded' || c.photoCorner === 'round') sr.style.photo = Object.assign({}, sr.style.photo || {}, { corner: c.photoCorner });
          var w2 = null; Object.keys(c.words || {}).forEach(function (k) { if (SL.indexOf(k) < 0 || k === 'logo') return; var v = String(c.words[k] == null ? '' : c.words[k]).trim(); if (v && !wordsFromPool(v, lines)) return; w2 = w2 || {}; w2[k] = v; });
          var tw = tg && tg.words ? Object.assign({}, tg.words, w2 || {}) : w2;
          S._wOverride = tw; return layoutInput().then(function (inp2) { S._wOverride = null; return IxAdLayouts.paint(inp2, sr); }).then(function (p) {
            var e = S.ed, x = { id: e.next++, asked: true, picRef: pic ? picKey(pic) : (tg ? tg.picRef : null), picImg: pic ? pic.img : (tg ? tg.picImg : null), words: tw, sr: sr, sr0: JSON.parse(JSON.stringify(sr)), paint: p, label: String(c.label || 'Asked concept').slice(0, 40) + (tg ? ' \u00b7 changed' : ''), what: String(c.what || '').slice(0, 160), kept: false };
            var arr = shape === 'banner' ? e.B : e.S, at = tg ? arr.indexOf(tg) + 1 : 0; arr.splice(at + made.length, 0, x); made.push(x);
          });
        });
      });
    });
    return chain.then(function () { S.photo = photo0; S.usePhoto = use0; syncSavePick(); return made.length; }, function (e) { S.photo = photo0; S.usePhoto = use0; throw e; });
  }
  function vPick() {
    var shape = S.shape || 'banner';
    if (!S.drafts && !S.draftErr) { shell(colh('Pick \u00b7 ' + shapeLabel(shape)) + '<div class="am-prog"><b>Painting the concepts</b><div class="am-note">A few different ways to make this ' + shape + '.</div><div class="bar"><i></i></div></div>', barHTML('Painting\u2026', ghost('back', W.back))); return; }
    if (S.draftErr) { shell(colh('Pick') + '<div class="am-err">' + esc(S.draftErr) + '</div>', barHTML('', ghost('back', W.back))); return; }
    if (!S.ed) initMake();
    var all0 = allCards(), nHid = all0.filter(function (y) { return y.hidden; }).length, items = all0.filter(function (y) { return !y.hidden || S.showHidden; }), nk = keptItems().length, wv = shape === 'banner' ? 520 : 380;   // v4.0.11
    var cards = items.map(function (y) {
      return '<div class="am-dir' + (y.kept ? ' kept' : '') + (y.asked ? ' asked' : '') + '"><div class="am-dirh">' + (y.asked ? '<span class="am-askedtag">Asked</span>' : '') + '<b>' + esc(y.label) + '</b>' + (y.kept ? '<span class="am-kepttag">' + W.kept + '</span>' : '') + '</div>' +
        (y.what ? '<div class="am-dirw">' + esc(y.what) + '</div>' : '') + (y.asis ? readCheckHTML(y) : '') + '<div class="am-dirpic" data-dircv="' + y.id + '"></div>' +   // v4.13.3
        '<div class="am-diracts"><button type="button" class="am-btn2" data-act="keepItem" data-id="' + y.id + '">' + (y.kept ? 'Kept \u2713' : 'Keep as it is') + '</button>' +
        (y.asis ? '<button type="button" class="am-btn2 dark" data-act="asisParts" data-id="' + y.id + '">Edit it in parts</button>' : '<button type="button" class="am-btn2 dark" data-act="tuneItem" data-id="' + y.id + '">Fine-tune this</button>') + '<a href="#" class="am-up am-askfor" data-act="askFor" data-id="' + y.id + '">Change this one</a><a href="#" class="am-up am-hidec" data-act="hideItem" data-id="' + y.id + '">' + (y.hidden ? 'Unhide' : 'Hide') + '</a></div></div>';
    }).join('');
    later(function () { drawShelf(); items.forEach(function (y) { if (y.asis) readCheck(y); }); });   // v4.1.0; v4.13.3 the as-is readability check
    later(function () { document.querySelectorAll('#' + MOUNT_ID + ' [data-dircv]').forEach(function (el) { var y = itemById(+el.getAttribute('data-dircv')); if (y && y.paint) { el.innerHTML = ''; el.appendChild(canvasView(y.paint.canvas, wv)); } }); });
    shell(colh('Pick \u00b7 ' + (all0.length - nHid) + ' concepts for the ' + shape, 'Keep one as it is, or take one into Fine-tune and change anything.') + askPanel() + shelfHTML() + (nHid ? '<div class="am-hidbar"><a href="#" class="am-up" data-act="showHidden">' + (S.showHidden ? 'Put the ' + nHid + ' hidden away again' : 'Show ' + nHid + ' hidden') + '</a></div>' : '') + '<div class="am-dirgrid ' + shape + '">' + cards + '</div>',
      barHTML(nk ? '<b>' + nk + ' kept for Save</b>' : 'Keep one as it is, or Fine-tune one', ghost('back', W.back) + btn('toSave', nk ? 'Review and save ' + nk : 'Review and save', 'primary', !nk)), { right: null });
  }
  function vMake() {
    var e = S.ed, shape = S.shape || 'banner';
    if (!S.drafts && !S.draftErr) { shell(colh('Make \u00b7 ' + shapeLabel(shape)) + '<div class="am-prog"><b>Painting the proposals</b><div class="am-note">Every layout that suits a ' + shape + ', in every colour found in the ad.</div><div class="bar"><i></i></div></div>', barHTML('Painting\u2026', ghost('back', W.back))); return; }
    if (S.draftErr) { shell(colh('Make') + '<div class="am-err">' + esc(S.draftErr) + '</div>', barHTML('', ghost('back', W.back))); return; }
    if (!e) { initMake(); e = S.ed; }
    var x = forward(), items = allCards(), kept = keptItems();
    if (!x) { S.screen = 'pick'; vPick(); return; }   // v3.0.0: Fine-tune always has one ad
    var card = function (y) { if (y === x) return ''; return '<div class="am-mcard' + (y.kept ? ' kept' : '') + '" data-fw="' + y.id + '"><div class="pic" data-slcv="' + y.id + '"></div><div class="cap"><b>' + esc(y.label) + '</b>' + (y.kept ? '<span class="am-kepttag">' + W.kept + '</span>' : '') + '</div></div>'; };
    var grid = '<div class="am-gridh"><span class="am-lbl2">' + (x ? 'The rest' : 'Proposals') + '</span><span class="am-note">' + (x ? 'behind the one you\u2019re on \u00b7 click to swap' : 'every layout that suits a ' + shape + ' \u00d7 every colour found in the ad \u00b7 click one to bring it forward') + '</span></div><div class="am-mgrid' + (x ? ' back' : '') + '">' + items.map(card).join('') + '</div>';
    var stage = '';
    if (x) {
      var L = IxAdLayouts.LAYOUTS[x.sr.layout] || {}, dims = shape === 'banner' ? '700 \u00d7 235' : '480 \u00d7 400', hasPhoto = photoOf(x) && x.sr.crop && x.sr.crop.mode !== 'whole' && !(L.asIs && x.sr.layout.slice(-1) !== 'C');
      stage = '<div class="am-fwd"><div class="am-fwdacts"><span class="nm"><b>' + esc(x.label) + '</b> \u00b7 ' + esc(x.sr.layout + (L.name ? ' ' + L.name : '')) + ' \u00b7 ' + dims + ' at 100% \u00b7 click a piece for its tools, the ground for the proposal\u2019s' + (hasPhoto ? ' \u00b7 drag the photo' : '') + (x.sr.bg2 ? ' \u00b7 drag the split' : '') + '</span>' +
        ghost('cloneItem', W.clone) + ghost('variation', W.variations) + '<button type="button" class="am-keep' + (x.kept ? ' done' : '') + '" data-act="keep">' + (x.kept ? W.kept : W.keep) + '</button>' + revert('putBack').replace('>cancel<', '>' + W.putBack + '<') + '</div>' +
        origHTML() + '<div class="am-stage"><div class="am-shapebox edit" data-shape="' + shape + '" id="am-st"></div></div>' + phoneBoxHTML() + famStripHTML(x) + '<div class="am-card am-ckcard" id="am-checks"></div>' + shelfHTML() + '</div>';   // v4.1.0
    }
    var mid = (fixedMode(x) ? '<div id="am-fixbar-ph"></div><div id="am-fixbar" class="am-fixbar">' + fixBarHTML(x) + '</div>' : '') + '<div class="am-colh">' + (improveMode() ? 'Improve' : 'Fine-tune') + ' \u00b7 ' + esc(shapeLabel(shape)) + '<span>' + (improveMode() ? 'Build the ad from its parts: drag them on from the right, then click one to size it. Ask What do you think? for suggestions.' : 'Change anything on the right. Keep puts this version in the save set.') + '</span></div>' + stage;   // v3.0.0: one ad, no grid
    var panel;
    if (!x) panel = '<div class="am-note" style="line-height:1.5">Click a proposal to bring it forward. The controls work on the one that\u2019s forward.</div>';
    else {
      var fld = function (k, label) { var ch = S.words[k] !== e.w0[k]; return '<div class="am-ctl"><div class="am-lab">' + label + (ch ? '<span class="am-edited">edited</span>' + revert('fCancel', ' data-k="' + k + '"') : '') + '</div>' + inp('data-f="' + k + '"', S.words[k], ch) + '</div>'; };
      var headCh = e.head !== e.head0, crCh = JSON.stringify(x.sr.crop) !== JSON.stringify(x.sr0.crop), hasPh = photoOf(x) && x.sr.crop && x.sr.crop.mode !== 'whole' && !((IxAdLayouts.LAYOUTS[x.sr.layout] || {}).asIs && x.sr.layout.slice(-1) !== 'C');
      var allWords = function () {   // v2.8.4: all nine lines; short ones in pairs
        var shortK = { button: 1, phone: 1 }, h = '', pend = [];
        SLOTS.forEach(function (sl) { if (shortK[sl[0]]) { pend.push(fld(sl[0], sl[1])); if (pend.length === 2) { h += '<div class="am-two">' + pend.join('') + '</div>'; pend = []; } } else h += fld(sl[0], sl[1]); });
        if (pend.length) h += pend.join('');
        return h;
      };
      var headSel = '<div class="am-ctl"><div class="am-lab">Leads the ad' + (headCh ? revert('headCancel') : '') + '</div><select class="am-sel' + (headCh ? ' am-dirty' : '') + '" id="am-head" style="height:32px !important;font-size:12.5px !important;width:100% !important"><option value="headline"' + (e.head === 'headline' ? ' selected' : '') + '>' + esc(S.words.headline || '(empty)') + '</option><option value="headline2"' + (e.head === 'headline2' ? ' selected' : '') + '>' + esc(S.words.headline2 || '(empty)') + '</option></select></div>';
      var L7 = IxAdLayouts.LAYOUTS[x.sr.layout] || {}, asIsItem = !!L7.asIs;
      var seg7 = function (act, cur, opts) { return '<div class="am-seg">' + opts.map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="' + act + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
      var plate7 = typeof x.sr.plate === 'boolean' ? (x.sr.plate ? 'on' : 'off') : 'auto';
      if (false && e.piece) {   // v4.0.0: piece tools moved to the floating toolbar on the stage
        var pk = e.piece, pword = PIECE_WORDS[pk] || pk, wordKey = pk === 'headline' || pk === 'headline2' ? (isExtra(x, 'headline2') && pk === 'headline2' ? (e.head === 'headline' ? 'headline2' : 'headline') : e.head) : pk;
        panel = '<div class="am-note" style="margin:-4px 0 10px">Editing <b style="color:var(--am-ink)">' + esc(pword) + '</b> on ' + esc(x.label) + '. <a href="#" class="am-up" data-act="pickPiece" data-v="">proposal tools</a></div>' +
          (pk === 'logo' ? '<div class="am-grp"><h4>Logo</h4><div class="am-ctl"><div class="am-lab">Plate on dark <span class="am-light">a white plate only where the logo would not read</span></div>' + seg7('platePick', plate7, [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']]) + '</div></div>' : '') +
          (pk !== 'logo' && pk !== 'button' && wordKey !== e.head ? '<div class="am-grp"><h4>Wording</h4>' + fld(wordKey, pword) + (isExtra(x, pk) ? '<div class="am-ctl"><a href="#" class="am-up" data-act="removeExtra" data-v="' + pk + '">Remove from this proposal</a></div>' : '') + '</div>' : '') +
          (pk !== 'logo' && wordKey === e.head ? '<div class="am-grp"><h4>Wording</h4>' + headSel + '</div>' : '') +
          (pk === 'button' ? '<div class="am-grp"><h4>Wording</h4>' + fld('button', 'Button') + '</div>' : '') +
          styleGroupHTML(x, pk);
      } else {   // v3.0.0: the proposal's tools, in groups, one open at a time
        var adds = addable(x), op = e.open === undefined ? 'words' : e.open;
        var grp = function (key, title, body) {
          var dirty = grpDirty(x, key), open = op === key;
          return '<div class="am-acc' + (open ? ' am-accopen' : '') + '"><button type="button" class="am-acch" data-act="grpOpen" data-v="' + key + '">' + esc(title) + (dirty ? '<i class="am-gdot" role="img" aria-label="Changed"></i>' : '') + '<span class="am-accarr">' + (open ? '\u2212' : '+') + '</span></button>' +
            (open ? '<div class="am-accb">' + body + (dirty ? '<div style="margin-top:6px">' + revert('grpCancel', ' data-v="' + key + '"').replace('>cancel<', '>cancel ' + esc(title.toLowerCase()) + '<') + '</div>' : '') + '</div>' : '') + '</div>';
        };
        var seg8 = function (act, cur, opts, extra) { return '<div class="am-seg">' + opts.map(function (o) { return '<button type="button" class="' + (cur === o[0] ? 'on' : '') + '" data-act="' + act + '" data-v="' + o[0] + '"' + (extra || '') + '>' + o[1] + '</button>'; }).join('') + '</div>'; };
        var pal8 = swatchList().map(function (q) { return q[0]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 7);
        var sw8 = function (act, k, cur, withNone) { return '<div class="am-swrow">' + (withNone ? '<button type="button" class="am-swb none' + (!cur ? ' on' : '') + '" data-act="' + act + '" data-k="' + k + '" data-v="" title="None">\u2205</button>' : '') + pal8.map(function (h) { return '<button type="button" class="am-swb' + (hex(cur) === h ? ' on' : '') + '" style="background:' + h + ' !important" data-act="' + act + '" data-k="' + k + '" data-v="' + h + '" title="' + h + '"></button>'; }).join('') + '</div>'; };
        var textPieces = pieceSlots(x).filter(function (q) { return q[0] !== 'logo'; });
        var stOf = function (k) { return (x.sr.style && x.sr.style[styleKey(x, k)]) || {}; };
        var fams = FONT_PAIRS.map(function (p) { return p.head; }).concat(FONT_LIST).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 14);
        var fontSel = function (k) { var cur = stOf(k).font || '', f = fontsFor(), auto = k === 'headline' || k === 'headline2' ? f.head : f.body; return '<select class="am-sel' + (cur ? ' am-dirty' : '') + '" data-pf="' + k + '" style="height:30px !important;font-size:12px !important;width:100% !important"><option value="">' + esc(auto) + ' (layout)</option>' + fams.map(function (fm) { return '<option value="' + esc(fm) + '"' + (fm === cur ? ' selected' : '') + ' style="font-family:\'' + esc(fm) + '\'">' + esc(fm) + '</option>'; }).join('') + '</select>'; };
        var sizeIn = function (k) { var sz = x.sr.sizes && x.sr.sizes[styleKey(x, k)] != null ? x.sr.sizes[styleKey(x, k)] : 1; return '<input class="am-inp' + (Math.abs(sz - 1) > 0.001 ? ' am-dirty' : '') + '" type="number" min="30" max="300" step="5" data-ps="' + k + '" value="' + Math.round(sz * 100) + '" style="height:30px !important;width:64px !important;font-size:12px !important" aria-label="' + esc(PIECE_WORDS[k] || k) + ' size, percent">'; };
        var rows = function (fn) { return textPieces.map(function (q) { return '<div class="am-trow"><span class="k">' + esc(q[1]) + '</span>' + fn(q[0]) + '</div>'; }).join(''); };
        var plate8 = typeof x.sr.plate === 'boolean' ? (x.sr.plate ? 'on' : 'off') : 'auto';
        var MST = mStepOf(x);   // v4.0.7: a Magic resize concept runs Remove, Add back, Fine-tune
        panel = (MST ? mStepBar(x) : '') + histBar() + (MST && MST !== 'tune' ? '<div class="am-simple">' + sizeRowHTML(x) + advHTML(x) + '</div>' + (MST === 'kit' ? kitHTML(x) : MST === 'add' ? magicAddHTML(x) : magicRemoveHTML(x)) : simpleToolsHTML(x) + (!e.more ? '' : layersHTML(x) +   // v4.1.0: the simple tools first; the rest under More tools
        (asIsItem ? '<div class="am-grp"><h4>The ad as it is</h4><div class="am-note">The picture is the ad; only what is round it changes. Fine-tune a worded concept to re-set the words.</div></div>' + grp('colours', 'Colours', backgroundsGroupHTML(x)) :
        grp('words', 'Wording', wordRows(x) + headSel) +
        grp('colours', 'Background', backgroundsGroupHTML(x)) +   // v4.0.3: a piece's colour is in its toolbar
        grp('space', 'Spacing and alignment', '<div class="am-lab">Align the words</div>' + seg8('alignPick', x.sr.align || '', [['', 'Layout'], ['left', 'Left'], ['center', 'Centre'], ['right', 'Right']]) + '<div class="am-note" style="margin-top:8px">To move one piece up or down, click it on the stage and use \u2191 \u2193.</div>') +
        grp('picture', 'Picture', foundPicsHTML() + (hasPh ? '<div class="am-grp"><h4>Picture</h4><div class="am-ctl"><div class="am-lab">' + W.crop + '<span class="am-light">' + W.dragPhoto + ' on the stage</span>' + (crCh ? '<button type="button" class="am-revert" data-act="cropCancel">' + W.resetCrop + '</button>' : '') + '</div><div class="am-zoomwrap' + (crCh ? ' am-dirty' : '') + '"><div class="am-zoomrow"><span class="am-note">' + W.zoom + '</span><input type="range" min="1" max="' + IxAdLayouts.CONST.ZOOM_MAX + '" step="0.05" value="' + (x.sr.crop.zoom || 1) + '" id="am-zoom"><span class="v">' + (+(x.sr.crop.zoom || 1)).toFixed(2) + '\u00d7</span></div></div></div></div>' : '') + arrangementGroupHTML(x) + (S.input && S.input.photo ? '<div class="am-lab" style="margin-top:8px">The photo</div>' + seg8('behindPick', x.sr.behind ? 'on' : '', [['', 'In its place'], ['on', 'Behind everything']]) + (x.sr.behind ? '<div class="am-zoomrow" style="margin-top:6px"><input type="range" min="0.1" max="1" step="0.05" value="' + x.sr.behind.op + '" data-st="behindOp" aria-label="Photo strength"><span class="v">' + Math.round(x.sr.behind.op * 100) + '%</span></div>' : '') : '')) +
        grp('panels', 'Panels', '<div class="am-lab">One panel behind several pieces</div>' + sw8('panelPick', 'shared', x.sr.shared && x.sr.shared.color, true) +
          (x.sr.shared ? '<div class="am-shticks"><span class="am-light">On this panel:</span>' + pieceSlots(x).filter(function (q) { return q[0] !== 'logo'; }).map(function (q) { var on = (x.sr.shared.slots || ['headline', 'headline2', 'supporting', 'business']).indexOf(q[0] === e.head ? 'headline' : q[0]) > -1 || (x.sr.shared.slots || ['headline', 'headline2', 'supporting', 'business']).indexOf(q[0]) > -1; return '<label class="am-showtick"><input type="checkbox" data-shslot="' + (q[0] === e.head ? 'headline' : q[0]) + '"' + (on ? ' checked' : '') + '> ' + esc(q[1]) + '</label>'; }).join('') + '</div>' : '') + '<div class="am-lab" style="margin-top:8px">Behind one piece</div>' + rows(function (k) { return k === 'button' ? '<span class="am-light" style="font-size:11.5px">the button is its own panel (Colours)</span>' : sw8('panelPick', k, stOf(k).fill, true); })) +
        grp('frame', 'Borders and corners', '<div class="am-lab">Border</div>' + seg8('borderPick', String((x.sr.border && x.sr.border.w) || 0), [['0', 'None'], ['3', 'Thin'], ['8', 'Thick']]) + '<div class="am-lab" style="margin-top:8px">Corners</div>' + seg8('radiusPick', x.sr.radius || '', [['', 'Layout'], ['square', 'Square'], ['round', 'Rounded']])))));
      }
    }
    var nk = kept.length, n = changeCount();
    shell(mid, barHTML('<b>' + nk + ' kept for Save</b>' + (n ? ' <span class="am-flag warn" style="background:#FBF3DF !important">' + n + ' change' + (n > 1 ? 's' : '') + ' not kept</span>' : ''),
      ghost('tuneCancel', W.cancel) + (improveMode() ? ghost('back', 'Back to Read') : ghost('toPick', 'Back to the concepts')) + btn('toSave', nk ? 'Review and save ' + nk : 'Review and save', 'primary', !nk)), { right: colh('Tools') + (x && railFolded(x) ? (mStepOf(x) ? mStepBar(x) : '') + railFoldHTML(x) : panel) });   // v4.8.0: formatting first   // v3.0.0
    if (x) drawStage(); drawShortlist(); later(function () { drawFamily(); drawShelf(); drawAddTray(); });
  }
  function vTune() {
    var e = S.ed, fix = S.screen === 'fix', target = fix ? S.fix.shape : e.sel, x = curShape(target);
    if (fix) e.sel = target;
    if (!x) { e.sel = target = e.B.length ? 'banner' : 'sidebar'; x = curShape(target); }
    var fld = function (k, label) { var ch = S.words[k] !== e.w0[k]; return '<div class="am-ctl"><div class="am-lab">' + label + (ch ? '<span class="am-edited">edited</span>' + revert('fCancel', ' data-k="' + k + '"') : '') + '</div>' + inp('data-f="' + k + '"', S.words[k], ch) + '</div>'; };
    var crCh = JSON.stringify(x.sr.crop) !== JSON.stringify(x.sr0.crop), hasPhoto = photoOf(x) && x.sr.crop && x.sr.crop.mode !== 'whole';
    var L = IxAdLayouts.LAYOUTS[x.sr.layout] || {}, dims = target === 'banner' ? '700 \u00d7 235' : '480 \u00d7 400';
    var left;
    if (fix) {
      var other = target === 'sidebar' ? 'banner' : 'sidebar';
      left = colh(W.sent) + '<div class="am-card"><div class="am-note" style="color:var(--am-ink);font-size:12.5px;line-height:1.45">' + esc(S.fix.q) + '</div><div class="am-note" style="margin-top:6px">' + esc(S.fix.m) + '</div></div>' +
        '<div class="am-card" style="margin-top:10px"><div class="am-lab">' + W.whatSave + '</div><div class="am-note">Replaces the ' + target + ' and resets its approval to ' + APPROVAL_WORDS.pending + '. The ' + other + ' is not touched.</div></div>' +
        (S.fix.otherUrl ? '<div class="am-sec">' + W.forRef + ' ' + other + '</div><img src="' + esc(S.fix.otherUrl) + '" alt="" style="width:100%;border-radius:4px"><div class="am-srcl">' + esc(S.fix.otherApproval || '') + '</div>' : '');
    } else {
      var li = function (shape, arr, cur) { if (!arr.length) return '<div class="am-note" style="margin-bottom:8px">None shortlisted.</div>'; return arr.map(function (y, i) { var on = S.savePick[shape].indexOf(i) > -1, here = shape === e.sel && i === cur;
        return '<div class="am-sli' + (here ? ' on' : '') + '" data-sl="' + shape + ':' + i + '"><div class="pic" data-slcv="' + shape + ':' + i + '"></div><div class="cap"><b>' + esc(y.sr.layout + (y.sr.crop && y.sr.crop.mode !== 'whole' ? ' \u00b7 ' + (y.sr.crop.mode === 'close' ? 'Close' : 'Wide') : '')) + '</b>' + (here ? '<span class="here">on the stage</span>' : '') +
          '<label class="am-tick small" title="' + W.toSave + '"><input type="checkbox" data-save="' + shape + ':' + i + '"' + (on ? ' checked' : '') + '> ' + W.saves + '</label></div></div>'; }).join(''); };
      left = '<div class="am-strip"><div class="am-striph">' + W.banners + ' <span>' + e.B.length + '</span></div>' + li('banner', e.B, e.b) + '<div class="am-striph">' + W.sidebars + ' <span>' + e.S.length + '</span></div>' + li('sidebar', e.S, e.s) + '</div>' +
        '<div class="am-note" style="margin:4px 0 10px">Click a card to put it on the stage. Tick <b>Saves</b> on each version to write. Either shape can be saved alone.</div>';
    }
    var stage = '<div class="am-stagehd"><b>' + esc(shapeLabel(target)) + ' \u00b7 ' + esc(x.sr.layout + (L.name ? ' ' + L.name : '')) + '</b><span>' + dims + ' \u00b7 shown at 100% \u00b7 click a piece to edit it' + (hasPhoto ? ' \u00b7 drag the photo to crop' : '') + '</span>' + (fix ? '' : '<span class="r">Pick a card above to change which ad is here</span>') + '</div>' +
      '<div class="am-stage"><div class="am-shapebox edit" data-shape="' + target + '" id="am-st"></div></div>' +
      '<div class="am-card am-ckcard" id="am-checks"></div>';
    var headCh = e.head !== e.head0;
    var panel = '<div class="am-colh">' + W.editing + ' <span style="color:var(--am-ink)">' + esc(shapeLabel(target)) + ' \u00b7 ' + esc(PIECE_WORDS[e.piece] || e.piece) + '</span></div><div class="am-note" style="margin:-4px 0 6px">Changes here apply to this shape only. Gold means changed and not yet saved.</div>' +
      '<div class="am-grp"><h4>Wording</h4>' +
      '<div class="am-ctl"><div class="am-lab">' + W.headline + (headCh ? revert('headCancel') : '') + '</div><select class="am-sel' + (headCh ? ' am-dirty' : '') + '" id="am-head" style="height:32px !important;font-size:12.5px !important;width:100% !important"><option value="headline"' + (e.head === 'headline' ? ' selected' : '') + '>' + esc(S.words.headline || '(empty)') + '</option><option value="headline2"' + (e.head === 'headline2' ? ' selected' : '') + '>' + esc(S.words.headline2 || '(empty)') + '</option></select></div>' +
      fld('supporting', 'Supporting line') + '<div class="am-two">' + fld('button', 'Button') + fld('phone', 'Phone') + '</div></div>' +
      (hasPhoto ? '<div class="am-grp"><h4>Picture</h4><div class="am-ctl"><div class="am-lab">' + W.crop + '<span class="am-light">' + W.dragPhoto + ' on the stage</span>' + (crCh ? '<button type="button" class="am-revert" data-act="cropCancel">' + W.resetCrop + '</button>' : '') + '</div><div class="am-zoomwrap' + (crCh ? ' am-dirty' : '') + '"><div class="am-zoomrow"><span class="am-note">' + W.zoom + '</span><input type="range" min="1" max="' + IxAdLayouts.CONST.ZOOM_MAX + '" step="0.05" value="' + x.sr.crop.zoom + '" id="am-zoom"><span class="v">' + (+x.sr.crop.zoom).toFixed(2) + '\u00d7</span></div></div><button type="button" class="am-sepbtn" disabled>' + W.separate + '</button></div></div>' : '') +
      styleGroupHTML(x, e.piece) + layoutGroupHTML(x) +
      '<div class="am-grp"><h4>' + W.sizes + ' <small>' + W.thisOnly + '</small></h4><div id="am-sizes">' + sizesHTML(x) + '</div></div>';
    var n = changeCount(), np = S.savePick.banner.length + S.savePick.sidebar.length;
    var npWords = np + ' version' + (np === 1 ? '' : 's');
    shell((fix ? left : '') + colh(fix ? W.fixing : 'Fine-tune', fix ? '' : 'Click a piece on the stage, then nudge it. Stepped moves only.') + (fix ? '' : left) + stage,
      barHTML((fix ? '' : '<b>' + npWords + '</b> to save: ' + S.savePick.banner.length + ' banner' + (S.savePick.banner.length === 1 ? '' : 's') + ', ' + S.savePick.sidebar.length + ' sidebar' + (S.savePick.sidebar.length === 1 ? '' : 's') + ', each its own ADS row.') + (n ? ' <span class="am-flag warn" style="background:#FBF3DF !important">' + n + ' change' + (n > 1 ? 's' : '') + ' not saved</span>' : ''),
        ghost('tuneCancel', W.cancel) + (fix ? '' : ghost('back', W.back)) + btn(fix ? 'doFix' : 'toSave', fix ? 'Replace ' + target : W.looksRight, 'primary', fix ? false : !np)),
      { right: colh('What you can do') + panel });
    drawStage(); if (!fix) drawShortlist();
  }
  function drawStage() {
    var e = S.ed; if (!e) return;
    var x = curShape(e.sel), el = document.getElementById('am-st'); if (!x || !el) return;
    el.innerHTML = ''; var v = canvasView(x.paint.canvas, Math.round((e.sel === 'banner' ? 700 : 480) * (fixedMode(x) ? (S.zoom || 100) / 100 : 1)));   /* v4.9.0: canvas zoom */ v.className = 'am-stagepic'; el.appendChild(v);
    if (photoOf(x) && x.sr.crop && x.sr.crop.mode !== 'whole' && !((IxAdLayouts.LAYOUTS[x.sr.layout] || {}).asIs && x.sr.layout.slice(-1) !== 'C')) wireCropDrag(el, x);
    drawPieceOverlay();
    if (x.sr.magic && x.sr.magic.kit) { kitWireStage(el, v); kitDraw(); }   // v4.5.0
    var stg = el.closest('.am-stage'); if (stg && !stg._desel) { stg._desel = true; stg.addEventListener('click', function (ev) { if (DRAG_MOVED) { DRAG_MOVED = false; return; } if (ev.target.closest('.am-hit') || ev.target.closest('.am-sugchip')) return; if (S.ed && (S.ed.piece || (S.ed.multi && S.ed.multi.length))) { S.ed.piece = null; S.ed.multi = []; S.railOpen = false; render(); } }); }   // v4.8.0: the grey space round the ad deselects
    v.addEventListener('click', function (ev) { ev.stopPropagation(); if (DRAG_MOVED) { DRAG_MOVED = false; return; } if (S.ed.piece || (S.ed.multi && S.ed.multi.length)) { S.ed.piece = null; S.ed.multi = []; S.railOpen = false; render(); } });   // v2.7.0: the empty ground = the proposal's tools
    if (x.sr.bg2) {   // v2.1.0: the split between the two backgrounds, draggable · v2.7.0: vertical for top/bottom
      var hd = document.createElement('div'), vert = x.sr.bg2.side === 'top' || x.sr.bg2.side === 'bottom'; hd.className = 'am-split' + (vert ? ' vert' : ''); hd.title = 'Drag to resize panel 2';
      var rr = v.getBoundingClientRect(), pw = rr.width || (e.sel === 'banner' ? 700 : 480), ph = rr.height || (e.sel === 'banner' ? 235 : 400), w2 = x.sr.bg2.w || 0.35;
      if (vert) hd.style.top = ((x.sr.bg2.side === 'top' ? w2 : 1 - w2) * ph - 4) + 'px'; else hd.style.left = ((x.sr.bg2.side === 'left' ? w2 : 1 - w2) * pw - 4) + 'px';
      hd.addEventListener('mousedown', function (ev) { ev.preventDefault(); ev.stopPropagation(); DRAG = { split: true, pic: v, x: x, sx: ev.clientX, sy: ev.clientY, w0: w2, vert: vert }; });
      el.appendChild(hd);
    }
    var ck = document.getElementById('am-checks');
    if (ck) { var cs = x.paint.checks || [], nf = cs.filter(function (c) { return c.level === 'bad'; }).length, nw = cs.filter(function (c) { return c.level === 'warn'; }).length, no = cs.filter(function (c) { return c.level === 'ok'; }).length;
      ck.innerHTML = '<div class="am-ckrow"><span class="am-chk ckh">' + W.checks + ' \u00b7 ' + esc(shapeLabel(e.sel)) + '</span>' + (nf ? flag('bad', nf + ' fix') : '') + (nw ? flag('warn', nw + ' check') : '') + (no ? flag('ok', no + ' ok') : '') + (cs.length ? '' : flag('ok', 'Nothing to flag')) + '</div>' +
        cs.filter(function (c) { return c.level !== 'ok'; }).map(function (c) { return '<div class="am-chk"><span class="n">' + esc(c.text) + '</span><span class="c">' + flag(c.level, c.level === 'warn' ? 'Check' : 'Fix') + '</span></div>'; }).join(''); }
    var sz = document.getElementById('am-sizes'); if (sz) sz.innerHTML = sizesHTML(x);
    drawPhone(x);   // v4.2.0
    drawFixBar();   // v4.7.0: the values follow the paint
  }
  function drawShortlist() {
    document.querySelectorAll('#' + MOUNT_ID + ' [data-slcv]').forEach(function (el) { var v = el.getAttribute('data-slcv'), y = v.indexOf(':') > -1 ? (v.split(':')[0] === 'banner' ? S.ed.B : S.ed.S)[+v.split(':')[1]] : itemById(+v); el.innerHTML = ''; if (y) el.appendChild(canvasView(y.paint.canvas, CARD_W[cardShape(y)])); });
  }
  // One pair of window listeners for the crop drag (wired at mount); the drag itself lives in DRAG.
  var DRAG = null;
  function wireCropDrag(el, x) {
    var pic = el.querySelector('img'); if (!pic) return; pic.classList.add('am-drag');
    pic.addEventListener('mousedown', function (ev) { ev.preventDefault(); DRAG = { pic: pic, x: x, sx: ev.clientX, sy: ev.clientY, cx: x.sr.crop.cx, cy: x.sr.crop.cy }; });
  }
  var DRAG_MOVED = false;
  var RAF = 0;
  function dragMove(ev) {
    var d = DRAG; if (!d) return;
    DRAG_MOVED = true;
    if (d.cropPan) { var mc = magicEl(d.x, d.key); if (mc) { mc.src = d.src0.slice(); cropPan(d.x, d.key, ev.clientX - d.sx, ev.clientY - d.sy, d.bw, d.bh); } if (!RAF) RAF = requestAnimationFrame(function () { RAF = 0; repaint(d.x); }); return; }   // v4.9.0
    if (d.move) {   // v4.0.0: move a piece, snapping, never off the ad
      var b0 = d.box, nl = b0.l + (ev.clientX - d.sx), nt = b0.t + (ev.clientY - d.sy), gv = null, gh = null, sp = SAFE_PX * d.k;
      var xs = [[d.W / 2, 'c'], [sp, 'l'], [d.W - sp, 'r']], ys = [[d.H / 2, 'c'], [sp, 't'], [d.H - sp, 'b']];
      HITS.forEach(function (q) { if (q.key === d.key) return; xs.push([q.l, 'l'], [q.l + q.w, 'r'], [q.l + q.w / 2, 'c']); ys.push([q.t, 't'], [q.t + q.h, 'b'], [q.t + q.h / 2, 'c']); });
      xs.some(function (t) { var v = t[1] === 'c' ? nl + b0.w / 2 : t[1] === 'l' ? nl : nl + b0.w; if (Math.abs(v - t[0]) <= SNAP_PX) { nl += t[0] - v; gv = t[0]; return true; } return false; });
      ys.some(function (t) { var v = t[1] === 'c' ? nt + b0.h / 2 : t[1] === 't' ? nt : nt + b0.h; if (Math.abs(v - t[0]) <= SNAP_PX) { nt += t[0] - v; gh = t[0]; return true; } return false; });
      nl = clamp(nl, 0, d.W - b0.w); nt = clamp(nt, 0, d.H - b0.h);
      var pp = pieceOf(d.x.sr, styleKey(d.x, d.key)); pp.dx = Math.round(d.dx0 + (nl - b0.l) / d.k); pp.dy = Math.round(d.dy0 + (nt - b0.t) / d.k);
      (d.grp || []).forEach(function (g0) { var pg = pieceOf(d.x.sr, g0.id); pg.dx = g0.dx0 + (pp.dx - d.dx0); pg.dy = g0.dy0 + (pp.dy - d.dy0); });   // v4.6.0: the group moves together
      d.el.style.left = (d.ox + nl - 3) + 'px'; d.el.style.top = (d.oy + nt - 3) + 'px';
      d.stage.querySelectorAll('.am-guide').forEach(function (n) { n.remove(); });
      if (gv !== null) guide(d.stage, true, d.ox + gv); if (gh !== null) guide(d.stage, false, d.oy + gh);
      if (!RAF) RAF = requestAnimationFrame(function () { RAF = 0; repaint(d.x); });
      return;
    }
    if (d.edge) {   // v4.0.2: a wider or taller box, inside the ad
      var b2 = d.box, pe = pieceOf(d.x.sr, styleKey(d.x, d.edge === 'w' ? d.key : d.key));
      if (d.edge === 'w') { var nw = clamp(b2.w + (ev.clientX - d.sx), 20, d.W - b2.l); pe.dw = Math.round(d.d0 + (nw - b2.w) / d.k); d.el.style.width = (nw + 6) + 'px'; }
      else { var nh = clamp(b2.h + (ev.clientY - d.sy), 10, d.H - b2.t); pe.dh = Math.round(d.d0 + (nh - b2.h) / d.k); d.el.style.height = (nh + 6) + 'px'; }
      if (!RAF) RAF = requestAnimationFrame(function () { RAF = 0; repaint(d.x); });
      return;
    }
    if (d.resize) {   // v4.0.0: corner drag scales the piece, kept inside the ad
      var b1 = d.box, sc = (b1.w + (ev.clientX - d.sx)) / b1.w;
      sc = Math.min(sc, (d.W - b1.l) / b1.w, (d.H - b1.t) / b1.h); sc = Math.max(sc, 0.3);
      d.x.sr.sizes = d.x.sr.sizes || {}; d.x.sr.sizes[styleKey(d.x, d.key)] = clamp(d.s0 * sc, IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX);
      d.el.style.width = (b1.w * sc + 6) + 'px'; d.el.style.height = (b1.h * sc + 6) + 'px';
      if (!RAF) RAF = requestAnimationFrame(function () { RAF = 0; repaint(d.x); });
      return;
    }
    if (d.split) {
      var rb = d.pic.getBoundingClientRect(), hd = document.querySelector('#am-st .am-split');
      if (d.vert) { var dyv = (ev.clientY - d.sy) / rb.height; d.x.sr.bg2.w = clamp(d.x.sr.bg2.side === 'top' ? d.w0 + dyv : d.w0 - dyv, 0.05, 0.8); if (hd) hd.style.top = ((d.x.sr.bg2.side === 'top' ? d.x.sr.bg2.w : 1 - d.x.sr.bg2.w) * rb.height - 4) + 'px'; }
      else { var dx = (ev.clientX - d.sx) / rb.width; d.x.sr.bg2.w = clamp(d.x.sr.bg2.side === 'left' ? d.w0 + dx : d.w0 - dx, 0.05, 0.8); if (hd) hd.style.left = ((d.x.sr.bg2.side === 'left' ? d.x.sr.bg2.w : 1 - d.x.sr.bg2.w) * rb.width - 4) + 'px'; }
      repaint(d.x); return; }
    var r = d.pic.getBoundingClientRect(), z = d.x.sr.crop.zoom || 1;
    d.x.sr.crop.cx = clamp(d.cx - (ev.clientX - d.sx) / r.width / z, 0, 1); d.x.sr.crop.cy = clamp(d.cy - (ev.clientY - d.sy) / r.height / z, 0, 1);
    repaint(d.x);
  }
  function dragEnd() { if (DRAG) { if (DRAG.sel) S.ed.piece = DRAG.sel; DRAG = null; S._noHist = false; document.querySelectorAll('#am-st .am-guide').forEach(function (n) { n.remove(); }); render(); } }

  // ══════════════════════════════════════════════════════════════
  //  5 · Save: pairs by position, one ADS row each, then 114 once
  // ══════════════════════════════════════════════════════════════
  function toBlob(cv) { return new Promise(function (ok, bad) { cv.toBlob(function (b) { b ? ok(b) : bad(new Error('The paint could not be exported.')); }, 'image/png'); }); }
  function upload(blob, name) {
    var pub = CFG().uploadcarePublicKey; if (!pub) return Promise.reject(new Error('TA_CONFIG.uploadcarePublicKey is missing.'));
    var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', pub); fd.append('UPLOADCARE_STORE', '1'); fd.append('file', blob, name);
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd, ixLabel: 'Uploadcare' }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.file) throw new Error('Uploadcare returned no file id.');
      return { uuid: j.file, cdnUrl: (CFG().uploadcareBase || 'https://ucarecdn.com').replace(/\/$/, '') + '/' + j.file + '/' };
    });
  }
  // v2.6.0: one piece → Uploadcare → MEDIA row (Scenario B Route 4). Used by the Read bar and by the end Save.
  function pieceName(c, p, k) { return (c.name + ' - cut ' + k + (p.shape === 'circle' ? ' circle' : '') + '.png').replace(/[^A-Za-z0-9._ -]+/g, '-'); }
  function savePiece(p, k) {
    var c = cust(), nm = pieceName(c, p, k); p.state = 'saving'; p.err = ''; render();
    return toBlob(p.img).then(function (b) { return upload(b, nm); }).then(function (u) { p.url = u.cdnUrl; if (S.photo && S.photo.i === p.i) S.photo.url = u.cdnUrl; return mediaRow(u, nm, 'other'); })
      .then(function (id) { p.mediaId = id; p.state = 'saved'; if (S.photo && S.photo.i === p.i) S.photo.mediaId = id; render(); return id; })
      .catch(function (e) { p.state = 'bad'; p.err = (e && e.message) || String(e); render(); throw e; });
  }
  function savePieces() {
    var todo = S.pics.filter(function (p) { return p.marked && !p.mediaId; }); if (!todo.length || S.savingPieces) return;
    S.savingPieces = true; render();
    var chain = Promise.resolve(), k = 0;
    todo.forEach(function (p) { chain = chain.then(function () { k++; return savePiece(p, cartIndex(p)).catch(function () {}); }); });
    chain.then(function () { S.savingPieces = false; var bad = todo.filter(function (p) { return p.state === 'bad'; }).length; toast(bad ? bad + ' piece' + (bad > 1 ? 's' : '') + ' did not save; the rest are in MEDIA.' : todo.length + ' piece' + (todo.length > 1 ? 's' : '') + ' saved to ' + cust().name + '\u2019s media.', bad ? 'err' : 'ok'); render(); return loadMedia(); }).then(function () { render(); });
  }
  function cartIndex(p) { var cart = S.pics.filter(function (x) { return x.marked; }); return cart.indexOf(p) + 1; }
  function mediaRow(up, name, role, mime) {   // v4.12.80: mime (a finished JPG is not a PNG)
    var cfg = CFG(), c = cust() || {}; if (!cfg.makeConditioner) return Promise.reject(new Error('TA_CONFIG.makeConditioner is missing.'));
    return fetchJson(cfg.makeConditioner, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      action: 'createMediaFromBrowserUpload', uploadcareUuid: up.uuid, uploadcareUrl: up.cdnUrl, originalFilename: name, mimeType: mime || 'image/png',
      titleSlug: cfg.titleSlug || '', taItemId: cfg.taItemId || '', componentRole: role || '', customerId: c.id || '', customerName: c.name || '', autoAttach: false, sourceChannel: 'reformatter', source: 'ta-admaker-v' + VERSION }) })
      .then(function (r) { if (!r.ok || !r.j || r.j.ok !== true || !(r.j.mediaId || r.j.mediaItemId)) throw new Error('Scenario B did not confirm the MEDIA row for ' + name + '.' + said(r)); return r.j.mediaId || r.j.mediaItemId; });
  }
  function fileName(c, shape, n) { return (c.name + '-' + shape + '-' + new Date().toISOString().slice(0, 10) + (n > 1 ? '-v' + n : '')).replace(/[^A-Za-z0-9._-]+/g, '-') + '.png'; }
  // v1.0.1 · one row per ticked shape: banners first, then sidebars.
  function rowsToSave() {
    var e = S.ed, out = [];
    e.B.forEach(function (x, i) { if (x.kept || (x.label == null && S.savePick.banner.indexOf(i) > -1)) out.push({ shape: 'banner', x: x }); });
    e.S.forEach(function (x, i) { if (x.kept || (x.label == null && S.savePick.sidebar.indexOf(i) > -1)) out.push({ shape: 'sidebar', x: x }); });
    return out;
  }
  // The ADS add-type option id for a shape, read live from the list's options (never typed here).
  function adShapeOf(fd) {   // v4.12.8: the row's shape from its Ad Type label, '' when it says none
    var t = String(optName('add-type', (fd || {})['add-type']) || ''); return /^banner/i.test(t) ? 'banner' : /^sidebar/i.test(t) ? 'sidebar' : /^splash/i.test(t) ? 'splash' : /^text/i.test(t) ? 'text' : '';
  }
  function addTypeId(shape) { return optId('add-type', shape === 'banner' ? 'Banner Ad' : 'Sidebar Ad'); }
  function custWrites() {
    var c = cust(), fd = {}, what = [];
    if (!c.main && S.col.main) { fd.brandColorMain = S.col.main; if (S.col.accent) fd.brandColorAccent = S.col.accent; fd.brandColorEvidence = 'Set by hand in Ad Maker, ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + '.'; what.push('brand colours'); }
    if (S.fontKeep && !(fontOf(c.fontHead) && fontOf(c.fontBody))) { var f = fontsFor(); fd.brandFontHeading = f.head + ' ' + f.headWeight; fd.brandFontBody = f.body + ' 400'; what.push('fonts'); }
    if (!c.logo && S.logoNewUrl && S.logoUse === 'file') { fd.logoLink = S.logoNewUrl; what.push('logo'); }   // v2.0.0: the file you fetched
    if (S.logoSwap && S.logoSwapKeep && c.logo && !c.logoLight) { fd.logoLinkLight = c.logo; fd.logoLink = fd.logoLink || ''; what.push('logo swap'); }
    Object.keys(S.contactDecide || {}).forEach(function (key) { if (S.contactDecide[key] !== 'both') return; var k = key.slice(0, key.indexOf('|')), v = key.slice(key.indexOf('|') + 1);   // v4.0.0: the contact check
      if (k === 'phone') { fd.phone = v; what.push('phone'); } if (k === 'website') { fd.website = v; what.push('website'); } if (k === 'email') { fd.email = v; what.push('email'); }   /* v4.0.1: 114's keys */ });
    if (bookAsk() && S.clickToBooking) { fd.onlineBookingLink = S.click.url; what.push('online booking link'); }   // v4.13.1
    return { fd: fd, what: what };
  }
  function write114(fd, label) {
    var cfg = CFG(), c = cust(); if (!cfg.makeUpdateCustomer) return Promise.reject(new Error('TA_CONFIG.makeUpdateCustomer is missing.'));
    return fetchJson(cfg.makeUpdateCustomer, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'update', titleSlug: cfg.titleSlug, taItemId: cfg.taItemId, publisherId: c.publisherId, customerId: c.id, publish: true, fieldData: fd, source: 'ta-admaker-v' + VERSION + ' ' + label }) })
      .then(function (r) {
        if (!r.ok || !r.j || r.j.ok !== true) throw new Error('Scenario 114 did not confirm the customer write.' + said(r));
        var e = r.j.fieldData || {}, miss = [];
        var pairs = { phone: 'business-phone', website: 'contact-website', email: 'business-email', brandColorMain: 'brand-color-main', brandColorAccent: 'brand-color-accent', brandFontHeading: 'brand-font-heading', brandFontBody: 'brand-font-body', logoLink: 'logo-link', logoLinkLight: 'logo-link-light', currentBannerAd: 'current-banner-ad', currentSidebarAd: 'current-sidebar-ad', currentSplashAd: 'current-splash-ad', onlineBookingLink: 'online-booking-link' };   // v4.13.1 booking
        var idOf = function (v) { if (Array.isArray(v)) v = v[0]; return v && typeof v === 'object' ? (v.id || v.itemId || '') : (v || ''); };
        Object.keys(fd).forEach(function (k) { var slug = pairs[k]; if (slug && String(idOf(e[slug])).toUpperCase() !== String(fd[k]).toUpperCase()) miss.push(slug); });
        if (miss.length) throw new Error('Webflow did not keep ' + miss.join(', ') + '. Check Scenario 114\u2019s mapping for those fields.');
        if (fd.brandColorMain) { c.main = fd.brandColorMain; c.accent = fd.brandColorAccent || c.accent; }
        if (fd.brandFontHeading) { c.fontHead = fd.brandFontHeading; c.fontBody = fd.brandFontBody; }
        if (fd.logoLink) c.logo = fd.logoLink;
        if (fd.phone) c.phone = fd.phone; if (fd.website) c.website = fd.website; if (fd.email) c.email = fd.email;
        if (fd.onlineBookingLink) { c.booking = fd.onlineBookingLink; S.clickToBooking = false; }   // v4.13.1
      });
  }

  // ── v4.13.9 · is a saved proof live? (the Ads board's last read) ──
  var LIVE_WORDS = { already: 'Already live · nothing to change', badge: 'Live now · the customer’s current {shape}', since: 'Live now · the customer’s current {shape} since {on}',
    checkNote: 'This proof is already approved and running. There is nothing to save. To change it, start a new version from it on the Task list.',
    job: '{no} · {live} is live · waiting on {who} about {rest}', jobDone: '{no} · {live} is live' };
  function liveVer(cid, sh, adId) { return adId ? (boardVersions(cid, sh).filter(function (v) { return v.id === adId && v.state === 'current'; })[0] || null) : null; }
  function isLiveErr(e) { return /live now/i.test(String((e && e.message) || e || '')); }
  function liveDay(v) { var d = new Date((v && v.ranFrom) || ''); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
  function liveBadge(cid, sh, adId) { var v = liveVer(cid, sh, adId), on = liveDay(v); return v ? fillW(on ? LIVE_WORDS.since : LIVE_WORDS.badge, { shape: shapeLabel(sh).toLowerCase(), on: on }) : ''; }
  function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function jobLiveLine(s, sh) {   // "BA-046 · Proof A is live · waiting on Doug about B, C and D"
    s = s || S; sh = sh || s.shape; if (!s || !sh) return '';
    var job = s.jobRecs && s.jobRecs[sh];
    if (!job) { if ((s.jobNos || {})[sh] && !(s.jrLiveAsked || {})[sh]) { s.jrLiveAsked = s.jrLiveAsked || {}; s.jrLiveAsked[sh] = true; jrEnsure(s, sh).then(function () { render(); }, function () {}); } return ''; }
    var ps = (job.proofs || []).filter(function (p) { return p && p.ad_id && p.state !== 'earlier'; }), live = [], rest = [];
    ps.forEach(function (p, i) { var L = p.letter || PROOF_LETTERS[i] || String(i + 1); if (liveVer(s.custId, sh, p.ad_id)) live.push('Proof ' + L); else rest.push(L); });
    if (!live.length) return '';
    var who = (A.contact && A.contact.person) || 'the publisher';
    return '<div class="am-card am-cvback">' + esc(fillW(job.status === 'out' && rest.length ? LIVE_WORDS.job : LIVE_WORDS.jobDone, { no: job.job_no || '', live: andList(live), who: who, rest: andList(rest) })) + '</div>';
  }
  function step(label, who) { var st = { label: label, who: who, state: 'wait' }; S.saving.steps.push(st); return st; }
  function run(st, p) { st.state = 'run'; render(); return p.then(function (v) { st.state = 'done'; render(); return v; }, function (e) { st.state = 'bad'; st.err = (e && e.message) || String(e); render(); throw e; }); }
  function doSave() {   // v4.12.63: the job's numbers first, for the names
    var rs = rowsToSave(); if (!rs.length) return doSaveNow();
    jobNosFor(rs.map(function (r) { return r.shape; })).then(doSaveNow, function (e) { toast(fillW(JOB_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); });
  }
  function doSaveNow() {
    var c = cust(), cfg = CFG(), rows = rowsToSave();
    if (!cfg.makeCreateAssets) { toast('TA_CONFIG.makeCreateAssets is missing.', 'err'); return; }
    var pendB = optId('banner-approval', APPROVAL_WORDS.pending), pendS = optId('sidebar-approval', APPROVAL_WORDS.pending);
    if (!pendB || !pendS) { toast('The ADS collection has no "' + APPROVAL_WORDS.pending + '" choice on banner-approval or sidebar-approval, so nothing was saved.', 'err'); return; }
    if (!addTypeId('banner') || !addTypeId('sidebar')) { toast('The ADS add-type field has no "Banner Ad" or "Sidebar Ad" choice, so nothing was saved.', 'err'); return; }
    var nB = rows.filter(function (r) { return r.shape === 'banner'; }).length, nS = rows.length - nB;
    S.screen = 'save'; S.saving = { steps: [], rows: [], done: false, err: '', head: rows.length + ' version' + (rows.length === 1 ? '' : 's') + ': ' + nB + ' banner' + (nB === 1 ? '' : 's') + ', ' + nS + ' sidebar' + (nS === 1 ? '' : 's') + ', each its own ADS row' }; render();
    var chain = Promise.resolve();
    if (S.printLogo && (S.logoUse === 'print' || !c.logo)) chain = chain.then(function () { return run(step('Uploading the print logo', 'Uploadcare'), toBlob(S.printLogo.img).then(function (b) { return upload(b, fileName(c, 'logo', 1)); })).then(function (u) { S.printLogoUrl = u.cdnUrl; }); });
    var keptAsIs = rows.some(function (row) { var L1 = IxAdLayouts.LAYOUTS[row.x.sr.layout]; return L1 && L1.asIs; });   // v2.7.0
    var keptPhoto = rows.some(function (row) { var L1 = IxAdLayouts.LAYOUTS[row.x.sr.layout]; return L1 && !L1.asIs && L1.usesPhoto; });   // v2.7.1: each picture uploaded only if a kept row uses it
    var keptMagic = rows.filter(function (row) { return row.x.sr.magic; });   // v4.0.6
    if (keptMagic.length && S.magicImg && !S.magicUrl) chain = chain.then(function () { return run(step('Uploading the ad picture for the magic recipe', 'Uploadcare'), toBlob(S.magicImg).then(function (b) { return upload(b, fileName(c, 'photo', 9)); })).then(function (u) { S.magicUrl = u.cdnUrl; }); });
    chain = chain.then(function () { keptMagic.forEach(function (row) { if (S.magicUrl) row.x.sr.magic.src = S.magicUrl; }); });
    keptMagic.forEach(function (row) { (row.x.sr.adds || []).forEach(function (a, ai) { if (a.kind !== 'photo' || a.url || !S_PIC.reg[a.pic]) return;   // v4.10.0: your own pictures and icons go with the recipe
      chain = chain.then(function () { return run(step('Uploading ' + (a.label || 'an added picture') + ' for the recipe', 'Uploadcare'), toBlob(S_PIC.reg[a.pic]).then(function (b) { return upload(b, fileName(c, 'photo', 20 + ai)); })).then(function (u) { a.url = u.cdnUrl; }); }); }); });
    var upPics = []; rows.forEach(function (row) { var L1 = IxAdLayouts.LAYOUTS[row.x.sr.layout]; if (!L1 || L1.asIs || !L1.usesPhoto) return; usePicOf(row.x); var p0 = (S.pics || []).filter(function (q) { return S.photo && q.img === S.photo.img; })[0] || S.photo; if (p0 && upPics.indexOf(p0) < 0) upPics.push(p0); });   // v4.0.3: each concept's own picture
    upPics.forEach(function (p0, pi) { if (p0.url) return; chain = chain.then(function () { return run(step('Uploading picture ' + (pi + 1) + ' for the recipe', 'Uploadcare'), toBlob(p0.img).then(function (b) { return upload(b, fileName(c, 'photo', pi + 1)); })).then(function (u) { p0.url = u.cdnUrl; if (S.photo && S.photo.img === p0.img) S.photo.url = u.cdnUrl; }); }); });
    if (S.whole && keptAsIs && !S.whole.url) chain = chain.then(function () { return run(step('Uploading the ad picture for the recipe', 'Uploadcare'), toBlob(S.whole.img).then(function (b) { return upload(b, fileName(c, 'photo', 2)); })).then(function (u) { S.whole.url = u.cdnUrl; }); });
    S.pics.filter(function (p) { return p.marked && !p.mediaId; }).forEach(function (p) {   // v2.6.0: pieces not yet saved go with the ad
      var k = cartIndex(p);
      chain = chain.then(function () { return run(step('Piece ' + k + ': uploading and recording in MEDIA for ' + c.name, 'Uploadcare \u00b7 Scenario B Route 4'), savePiece(p, k)); });
    });
    rows.forEach(function (row, i) {
      var n = nthOfShape(rows, i), sh = row.shape, x = row.x, ofShape = rows.filter(function (q) { return q.shape === sh; }).length;
      var vName = adName(c, sh) + (ofShape > 1 ? ' \u00b7 Proof ' + (PROOF_LETTERS[n - 1] || n) : ''), label = shapeLabel(sh) + ' \u00b7 ' + vName;   // v4.12.63
      chain = chain.then(function () {
        var name = vName, up = null, mediaId = null, input;
        usePicOf(x); S._wOverride = x.words || null; if (S.photo) { var pu = (S.pics || []).filter(function (q) { return q.img === S.photo.img; })[0]; if (pu && pu.url) S.photo.url = pu.url; }   // v4.0.3
        return layoutInput().then(function (inp) { input = inp; S._wOverride = null;
          return run(step(label + ': painting at 2\u00d7', 'in the browser'), IxAdLayouts.paint(input, x.sr).then(function (p) { x.paint = p; }));
        }).then(function () {
          return run(step(label + ': uploading', 'Uploadcare'), toBlob(x.paint.canvas).then(function (b) { return upload(b, fileName(c, sh, n)); })).then(function (u) { up = u; });
        }).then(function () {
          return run(step(label + ': recording in MEDIA', 'Scenario B Route 4'), mediaRow(up, fileName(c, sh, n))).then(function (id) { mediaId = id; });
        }).then(function () {
          var recipe = IxAdLayouts.recipe.stringify(IxAdLayouts.recipe.make({ input: IxAdLayouts.inputFor(input, x.sr), banner: sh === 'banner' ? x.sr : null, sidebar: sh === 'sidebar' ? x.sr : null }));
          var fields = { adName: name, customerId: c.id, customerName: c.name, addType: addTypeId(sh), reformatRecipe: recipe, redirectLink: S.click ? clickSafe(S.click.url) : '', clickKind: S.click ? S.click.kind : '' };   // v4.7.2: 104 module 201 writes redirectLink to Redirect Link - GO
          if (sh === 'banner') { fields.bannerImageMediaId = mediaId; fields.bannerImageSrc = up.cdnUrl; fields.bannerApproval = pendB; }
          else { fields.sidebarImageMediaId = mediaId; fields.sidebarImageSrc = up.cdnUrl; fields.sidebarApproval = pendS; }
          return run(step(label + ': ADS row "' + name + '" with the recipe', 'Scenario 104'),
            fetchJson(cfg.makeCreateAssets, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assetType: 'ad', titleSlug: cfg.titleSlug, taItemId: cfg.taItemId, fields: fields, source: 'ta-admaker-v' + VERSION }) })
              .then(function (r) {
                if (!r.ok || !r.j || r.j.ok !== true) throw new Error('Scenario 104 did not confirm the ADS row.' + said(r));
                var e = r.j.fieldData || null, miss = [];
                if (!e) throw new Error('Scenario 104 echoed no fieldData, so the row cannot be checked. Check Scenario 104\u2019s echo module.');
                if (String(e['reformat-recipe'] || '').trim() !== recipe.trim()) miss.push('reformat-recipe');
                if (!picOf(e, sh)) miss.push('img-main');
                if (String(e[SHAPE_SLUG[sh].approval] || '') !== (sh === 'banner' ? pendB : pendS)) miss.push(SHAPE_SLUG[sh].approval);
                if (String(e['add-type'] || '') !== addTypeId(sh)) miss.push('add-type');
                if (miss.length) throw new Error('The row was created but Webflow did not keep ' + miss.join(', ') + '. Check Scenario 104\u2019s mapping for those fields.');
                if (S.click && String(e['redirect-link'] || '').trim() !== S.click.url && !S.clickWarned) { S.clickWarned = true; toast('Saved, but the click link was not stored on the ADS row (redirect-link). Scenario 104 module 201 maps fields.redirectLink to Redirect Link - GO; check that mapping, or whether Webflow refused the link.', 'err'); }   // v4.6.2: told, not hidden
                S.saving.rows.push({ name: name, id: r.j.adId || r.j.itemId || '', shape: sh, banner: sh === 'banner' ? picOf(e, 'banner') : '', sidebar: sh === 'sidebar' ? picOf(e, 'sidebar') : '' });
              }));
        });
      });
    });
    var cw = custWrites();
    if (cw.what.length) chain = chain.then(function () { return run(step('Saving the ' + cw.what.join(', ') + ' to the customer', 'Scenario 114'), write114(cw.fd, 'save')); });
    chain.then(function () { S.saving.done = true; linkMedia(S.saving.rows); (S.tiles || []).forEach(function (q) { q.role0 = q.role; q.bump = null; }); render(); return loadAds(); }).then(function () { render(); })   // v4.2.0: the tiles' memory lasts until Save
      .catch(function (e) { S.saving.err = (e && e.message) || String(e); render(); });
  }
  // v1.2.0 · Approve & make current from the Saved screen. v4.11.3: through ix-sales as inbxify (Scenario G approveAd, then 114, then the
  // PUBLISHER REVIEWS log row), the same path as the board's card and the publisher's Portal. It used to call Scenario G itself and logged nothing.
  function approveRow(i, hold) {
    var r = S.saving.rows[i], pub = pagePublisher(); if (!r || r.busy) return;
    if (liveVer(S.custId, r.shape, r.id)) { r.outcome = 'current'; r.current = true; render(); return; }   // v4.13.9: already live
    if (!pub) { toast('This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub), so ix-sales cannot be asked.', 'err'); return; }
    var sh = r.shape;
    r.busy = hold ? 'Approving it for future use…' : 'Approving and making it current…'; r.approveErr = ''; render();
    salesCall('/ads/' + encodeURIComponent(r.id) + '/decide', { publisher: pub, shape: sh, action: hold ? 'approve-hold' : 'approve-current', as: 'inbxify' }, 'Approving ' + r.name)
      .then(function (j) { if ((j.unconfirmed || []).length) throw new Error('Webflow did not confirm ' + j.unconfirmed.join(', ') + '.');
        r.busy = ''; r.outcome = hold ? 'hold' : 'current'; r.current = !hold; render(); toast(esc(r.name) + (hold ? ' approved for future use.' : ' approved and set as the current ' + sh + '.'), 'ok');
        if (r.designId) canvaMark(r.designId, 'approved', r.id, true);
        if (window.IxAdsTab) IxAdsTab.refresh(); return loadAds(); })
      .catch(function (e) { r.busy = ''; if (isLiveErr(e)) { r.outcome = 'current'; r.current = true; render(); toast(esc(r.name) + ': ' + LIVE_WORDS.already + '.', 'ok'); return; } r.approveErr = (e && e.message) || String(e); render(); });   // v4.13.9
  }
  function vSave() {
    var sv = S.saving;
    if (!sv) {   // v2.0.0: what Save writes, before it writes it - Save is the bar's primary, like any other save
      var c = cust(), rows = rowsToSave(), cw = custWrites(), n = changeCount();
      var sig9 = rows.map(function (r) { return r.x.id; }).join(',');   // v4.2.0: Final check
      if (!S.fc || S.fc.sig !== sig9) S.fc = { sig: sig9, ignored: (S.fc && S.fc.ignored) || {}, ai: {}, asked: false, busy: false, err: '', busyFix: '' };
      var nFlags = 0, fcRows = rows.map(function (r, i) { var fl = finalFlags(r.x, i); nFlags += fl.length; return fl; });
      var fcHead = '<div class="am-fch"><b>Final check</b><span>' + (nFlags ? nFlags + ' thing' + (nFlags > 1 ? 's' : '') + ' to look at \u00b7 Fix or Ignore each; nothing changes on its own' : 'Nothing flagged') + '</span>' +
        (S.fc.busy ? '<span class="am-note">Asking for a second look\u2026</span>' : '<button type="button" class="am-btn2 ix-ai-btn ix-ai-btn--quiet" data-act="fcAsk" title="Claude reads the finished ads for typos, crowding and anything hard to read on a phone">' + (S.fc.asked ? 'Ask again' : 'Ask for a second look') + '</button>') + '</div>' + (S.fc.err ? '<div class="am-err">' + esc(S.fc.err) + '</div>' : '') + (S.fc.asked && !S.fc.busy && !Object.keys(S.fc.ai).length ? '<div class="am-note" style="margin:-4px 0 8px">The second look found nothing.</div>' : '');
      var h0 = colh(W.whatSaveWrites, 'Press Save in the bar. Nothing is written until then.') + clickCardHTML() + '<div class="am-card am-sum">' + fcHead +   // v4.6.0: where a click goes, first
        rows.map(function (r, i) { var L = IxAdLayouts.LAYOUTS[r.x.sr.layout] || {}, fl = fcRows[i];
          return '<div class="am-sumrow big"><div class="pic" data-sumcv="' + i + '"></div><div class="am-sumr"><b>' + esc(shapeLabel(r.shape)) + '</b> \u00b7 ' + esc((r.x.label ? r.x.label + ' \u00b7 ' : '') + r.x.sr.layout + (L.name ? ' ' + L.name : '')) + '<div class="am-srcl">Saved as <b>' + esc(adName(c, r.shape) + (rows.filter(function (q) { return q.shape === r.shape; }).length > 1 ? ' \u00b7 Proof ' + (PROOF_LETTERS[nthOfShape(rows, i) - 1] || nthOfShape(rows, i)) : '')) + '</b> \u00b7 ' + APPROVAL_WORDS.pending + '</div>' +
            '<div class="am-phoneh" style="margin-top:8px">On a phone <span>' + PHONE_W + ' px</span></div><div class="am-phonepic" data-sumph="' + i + '"></div>' +
            '<div class="am-fclist">' + (fl.length ? fl.map(function (f) { return '<div class="am-fc"><span class="am-flag ' + f.level + '" style="background:' + (f.level === 'bad' ? '#FBE3E0' : '#FBF3DF') + ' !important">' + (f.ai ? 'Second look' : f.level === 'bad' ? 'Fix' : 'Check') + '</span><span class="tx">' + esc(f.text) + (f.fix && f.fix.kind === 'replace' ? ' <span class="am-light">(\u201c' + esc(f.fix.find) + '\u201d \u2192 \u201c' + esc(f.fix.v) + '\u201d)</span>' : '') + '</span>' +
              (S.fc.busyFix === f.key0 ? '<span class="am-note">Fixing\u2026</span>' : (f.fix ? '<button type="button" class="am-btn2" data-act="fcFix" data-i="' + i + '" data-k="' + esc(f.key0) + '">Fix</button>' : '') + '<a href="#" class="am-up" data-act="fcIgnore" data-k="' + esc(f.key0) + '">Ignore</a>') + '</div>'; }).join('') : '<div class="am-note">Nothing flagged on this one.</div>') + '</div></div></div>'; }).join('') +
        (cw.what.length ? '<div class="am-sumline gold">Also writes to the customer: ' + esc(cw.what.join(', ')) + '.</div>' : '<div class="am-sumline">Nothing is written to the customer record.</div>') +
        (n ? '<div class="am-sumline">' + n + ' fine-tune change' + (n > 1 ? 's' : '') + ' go into the recipes.</div>' : '') +
        '</div>';   // v4.12.56: no proofs PDF
      later(function () { document.querySelectorAll('#' + MOUNT_ID + ' [data-sumcv]').forEach(function (el) { var r = rows[+el.getAttribute('data-sumcv')]; el.innerHTML = ''; el.appendChild(canvasView(r.x.paint.canvas, r.shape === 'banner' ? 700 : 480)); }); document.querySelectorAll('#' + MOUNT_ID + ' [data-sumph]').forEach(function (el) { var r = rows[+el.getAttribute('data-sumph')]; el.innerHTML = ''; el.appendChild(canvasView(r.x.paint.canvas, PHONE_W)); }); });
      shell(h0, barHTML('<b>' + rows.length + ' version' + (rows.length === 1 ? '' : 's') + '</b> to the customer, pending' + (cw.what.length ? ' \u00b7 ' + cw.what.length + ' customer write' + (cw.what.length > 1 ? 's' : '') : ''),
        ghost('back', W.back) + (S.click ? '' : '<span class="am-light" style="margin-right:8px">Choose where a click goes first</span>') + btn('doSave', W.saveBtn + ' ' + rows.length + ' version' + (rows.length === 1 ? '' : 's'), 'primary', !rows.length || !S.click)));
      return;
    }
    var h = colh(sv.done ? W.saved : W.saving, sv.head || '') + '<div class="am-card">' + sv.steps.map(function (st) {
      return '<div class="am-ps ' + st.state + '"><i>' + (st.state === 'done' ? '\u2713' : st.state === 'bad' ? '!' : '') + '</i>' + esc(st.label) + (st.err ? '<span class="am-err inline">' + esc(st.err) + '</span>' : '') + '<span class="who">' + esc(st.who) + '</span></div>'; }).join('');
    if (sv.err) h += '<div class="am-err" style="margin-top:10px">' + esc(sv.err) + '</div>';
    (sv.rows || []).forEach(function (r) { if (!r.current && r.outcome !== 'sent' && liveVer(S.custId, r.shape, r.id)) { r.outcome = 'current'; r.current = true; } });   // v4.13.9: live is live
    h += jobLiveLine(S, S.shape);
    var SW2 = SAVE_WORDS, apW = function (r) { return r.outcome === 'current' || r.outcome === 'hold' || r.current ? APPROVAL_WORDS.approved : APPROVAL_WORDS.pending; };
    if (sv.note && sv.done) h += '<div class="am-note am-savenote">' + esc(sv.note) + '</div>';
    if (sv.rows.length) h += '<div class="am-result"><h4>' + (sv.was ? esc(SW2.head2Saved[sv.outcome] || '') : sv.rows.length + ' version' + (sv.rows.length > 1 ? 's' : '') + ' saved') + '</h4>' + sv.rows.map(function (r, i) { return '<div class="am-rr">' + (r.banner ? '<img src="' + esc(r.banner) + '" alt="" style="width:260px">' : '') + (r.sidebar ? '<img src="' + esc(r.sidebar) + '" alt="" style="width:120px">' : '') + (r.splash ? '<img src="' + esc(r.splash) + '" alt="" style="width:120px">' : '') + '<div class="lines"><b>' + esc(r.name) + '</b><br>' + (r.banner ? 'Banner <span class="am-pend">' + apW(r) + '</span> ' : '') + (r.sidebar ? 'Sidebar <span class="am-pend">' + apW(r) + '</span>' : '') + (r.splash ? 'Splash <span class="am-pend">' + apW(r) + '</span>' : '') + (r.shape === 'text' ? 'Text ad <span class="am-pend">' + apW(r) + '</span> \u00b7 ' + esc((r.text && r.text.title) || '') : '') + '<br>' +   // v4.12.29
      (r.outcome === 'current' || r.current ? '<span class="am-flag ok" style="background:#E6F2EC !important">' + esc(fillW(SW2.rowCurrent, { shape: r.shape })) + '</span>'
        : r.outcome === 'hold' ? '<span class="am-flag ok" style="background:#E6F2EC !important">' + esc(SW2.rowHold) + '</span>'
        : r.outcome === 'sent' ? '<span class="am-flag ok" style="background:#E6F2EC !important">' + esc(fillW(r.sentTest ? SW2.rowSentTest : SW2.rowSent, { to: r.sentTo, days: r.days || 14 })) + '</span>'
        : r.busy ? '<span class="am-note">' + esc(r.busy) + '</span>'
        : (r.approveErr ? '<span class="am-err inline">' + esc(r.approveErr) + '</span> ' : '') + '<button type="button" class="ix-btn ix-btn--secondary" data-act="approveRow" data-i="' + i + '" style="height:30px !important;padding:0 12px !important;font-size:12.5px !important;margin-top:6px">Approve &amp; make current</button> <button type="button" class="ix-btn ix-btn--secondary" data-act="approveRowHold" data-i="' + i + '" style="height:30px !important;padding:0 12px !important;font-size:12.5px !important;margin-top:6px">Approve &amp; hold</button> <span class="am-note">or leave it ' + APPROVAL_WORDS.pending + '; its card on the Task list can send it for approval</span>') + '</div></div>'; }).join('') + '</div>';
    h += '</div>';
    var nx = sv.done && sv.outcome !== 'draft' ? nextShapeFor(S.shape, S.custId) : '';   // v4.12.62: only when the title's bundle asks for it
    if (sv.done && !sv.cheered && sv.outcome !== 'draft') { sv.cheered = true; cheer(sv); }   // v4.12.62: the finish moment
    shell(h, barHTML(sv.done ? ((sv.outcome && ((sv.was && SAVE_WORDS.savedMsgSaved[sv.outcome]) || SAVE_WORDS.savedMsg[sv.outcome])) || W.savedMsg) : sv.err ? 'Stopped at the red step. Go back to fix it and Save again, or cancel this ad.' : W.keepOpen, (sv.done || sv.err) ? (sv.err && !sv.done ? '<a href="#" class="am-up" data-act="again" style="margin-right:14px">Cancel this ad</a>' + btn('saveBack', sv.from === 'txa' ? 'Back to Write' : 'Back to Final check', 'primary') : (nx ? btn('nextShape', 'Make the ' + nx + ' next', 'secondary') + ' ' : '') + btn('again', W.done, 'primary')) : ''), { right: null });
  }

  // ══════════════════════════════════════════════════════════════
  //  Fix after send-back: the returned shape only
  // ══════════════════════════════════════════════════════════════
  function openFix(it) {
    S.sel = it.id; S.custId = it.custId; S.custPre = it.custId; S.src = 'version';
    var other = it.shape === 'banner' ? 'sidebar' : 'banner', fd = it.row.fieldData || {};
    if (isCanvaRecipe(it.recipe)) {   // v4.11.3: made in Canva, so the fix is made in Canva and saved into the same ADS row
      var dz = canvaDesignOf(it.recipe);
      if (dz) { S.fix = null; S.shape = it.shape; canvaEditAgain({ id: it.adId, name: fd.name || '' }, { designId: dz, shape: it.shape, page: canvaPageOf(it.recipe) }, { note: it.q }); return; }
    }
    S.fix = { adId: it.adId, shape: it.shape, q: it.q, m: it.m, otherUrl: picOf(fd, other), otherApproval: optName(SHAPE_SLUG[other].approval, fd[SHAPE_SLUG[other].approval]), name: fd.name || '' };
    if (!it.recipe) { toast('This version has no recipe (made before Ad Maker), so it cannot be rebuilt here. Start a new ad from a version instead.', 'err'); if (jobFor(it.id) === S) doClose(S, true); return; }
    var r; try { r = IxAdLayouts.recipe.parse(it.recipe); } catch (e) { toast('The recipe cannot be read: ' + e.message, 'err'); if (jobFor(it.id) === S) doClose(S, true); return; }
    if (r[it.shape] && r[it.shape].magic) { restoreKit(r, it.shape); return; }   // v4.10.0: a parts-kit ad comes back editable (Save writes a new version)
    S.screen = 'fix'; S.reading = true; render();
    IxAdLayouts.rebuild(r).then(function (out) {
      S.input = out.input; S.words = Object.assign({}, r.wording); S.base = Object.assign({}, r.wording); businessDefault();
      S.srcType = ''; S.srcType0 = ''; S.srcTypeFrom = ''; takeRecipePhoto(out.input.photo ? Object.assign({}, out.input.photo, { nativeWidth: r.photo.nativeWidth }) : null, it.shape);   // v2.7.1
      S.logoUse = r.logo && r.logo.source === 'print' ? 'print' : 'file'; S.printLogoUrl = r.logo && r.logo.source === 'print' ? r.logo.url : '';
      if (S.logoUse === 'print' && out.input.logo) S.printLogo = { img: out.input.logo.main, transparent: true };
      var sr = { shape: it.shape, layout: r[it.shape].layout, crop: r[it.shape].crop, sizes: r[it.shape].sizes };
      var x = { sr: sr, sr0: JSON.parse(JSON.stringify(sr)), paint: out[it.shape] };
      S.ed = { B: it.shape === 'banner' ? [x] : [], S: it.shape === 'sidebar' ? [x] : [], sel: it.shape, b: 0, s: 0, head: r.headlineSlot || 'headline', head0: r.headlineSlot || 'headline', w0: Object.assign({}, r.wording) };
      S.fix.recipe = r; S.reading = false; render();
    }).catch(function (e) { S.reading = false; S.screen = 'start'; toast('The version could not be rebuilt: ' + e.message, 'err'); render(); });
  }
  function doFix() {
    var cfg = CFG(), c = cust(), sh = S.fix.shape, x = curShape(sh), pend = optId(SHAPE_SLUG[sh].approval, APPROVAL_WORDS.pending);
    if (!cfg.makeStudio) { toast('TA_CONFIG.makeStudio is missing.', 'err'); return; }
    if (!pend) { toast('The ADS collection has no "' + APPROVAL_WORDS.pending + '" choice on ' + SHAPE_SLUG[sh].approval + '.', 'err'); return; }
    S.screen = 'save'; S.saving = { steps: [], rows: [], done: false, err: '', fix: true }; render();
    var r = S.fix.recipe, media = {};
    r[sh] = { layout: x.sr.layout, crop: x.sr.crop, sizes: x.sr.sizes }; r.wording = Object.assign({}, S.words); r.headlineSlot = S.ed.head;
    layoutInput().then(function (input) { return run(step('Painting the ' + sh + ' at 2\u00d7', 'in the browser'), IxAdLayouts.paint(input, x.sr).then(function (p) { x.paint = p; })); })
      .then(function () { return run(step('Uploading', 'Uploadcare'), toBlob(x.paint.canvas).then(function (b) { return upload(b, fileName(c, sh, 1)); })).then(function (u) { media.up = u; }); })
      .then(function () { return run(step('Recording in MEDIA', 'Scenario B Route 4'), mediaRow(media.up, fileName(c, sh, 1))).then(function (id) { media.id = id; }); })
      .then(function () {
        var recipe = IxAdLayouts.recipe.stringify(r), body = { action: 'updateAd', titleSlug: cfg.titleSlug, adItemId: S.fix.adId, source: 'ta-admaker-v' + VERSION, fieldData: { reformatRecipe: recipe } };
        body.fieldData[sh + 'AdLink'] = media.up.cdnUrl; body.fieldData[sh + 'ImageMediaId'] = media.id;   // v4.12.27: banner, sidebar or splash
        body.fieldData[sh + 'ImageSrc'] = media.up.cdnUrl; body.fieldData[sh + 'Approval'] = pend;
        return run(step('Replacing the ' + sh + ' on "' + S.fix.name + '", approval back to ' + APPROVAL_WORDS.pending, 'Scenario G \u00b7 updateAd'),
          fetchJson(cfg.makeStudio, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (res) {
            if (!res.ok || !res.j || res.j.ok !== true) throw new Error('Scenario G did not confirm the update.' + said(res));
            var e = res.j.fieldData || {}, miss = [];
            if (!sameFile(picOf(e, sh), media.up.cdnUrl)) miss.push('img-main');
            if (String(e[SHAPE_SLUG[sh].approval] || '') !== pend) miss.push(SHAPE_SLUG[sh].approval);
            if (String(e['reformat-recipe'] || '').trim() !== recipe.trim()) miss.push('reformat-recipe');
            if (miss.length) throw new Error('Webflow did not keep ' + miss.join(', ') + '. Does Scenario G have the updateAd route?');
            S.saving.rows.push({ name: S.fix.name, id: S.fix.adId, banner: sh === 'banner' ? media.up.cdnUrl : '', sidebar: sh === 'sidebar' ? media.up.cdnUrl : '' });
          }));
      })
      .then(function () { S.saving.done = true; linkMedia(S.saving.rows); render(); return loadAds(); }).then(function () { render(); })
      .catch(function (e) { S.saving.err = (e && e.message) || String(e); render(); });
  }


  // ══════════════════════════════════════════════════════════════
  //  v4.11.0 · DESIGN IN CANVA: Set up → Canva → Check → Save
  //  The pieces (ticked pictures, the logo, the whole ad) go to the customer's Canva Projects folder through
  //  ix-canva v0.2.0; a blank design opens at the shape's size; the words wait on the Set up screen as a list
  //  with font, size and colour; Canva's Return button (or Fetch from Canva here) brings the PNG back at 2×;
  //  Check shows it with an optional second look; Save writes it like any version, with a canva recipe.
  // ══════════════════════════════════════════════════════════════
  var CANVA_WORDS = {   // HC-P-AMC1-1
    tile: 'Design in Canva', tileSub: 'The pieces go to Canva; you lay the ad out there with Canva’s tools, then it comes back here to check and save. Banner, sidebar or splash.',
    setup: 'Set up', setupSub: 'What goes to Canva', canva: 'Canva', canvaSub: 'Lay it out there', check: 'Check', checkSub: 'The finished ad, before Save',
    pieces: 'Pieces', piecesSub: 'tick what should go to the customer’s Canva folder', words: 'The words', wordsSub: 'keep this list beside Canva; the text boxes are typed there',
    go: 'Make it in Canva', goOver: 'Start over in Canva', overNote: '{no} has a Canva design \u00b7 Start over makes a new one', going: 'Sending to Canva…', again: 'Open in Canva', fetch: 'Fetch from Canva', fetching: 'Fetching the finished picture…',
    waiting: 'Canva is open in another tab. When you are done, click Canva’s <b>Return to inbxify</b> button (top right), or press Fetch from Canva here.',
    open: 'Open in Canva', sentOk: 'In Canva. Your pieces are in Projects → the customer’s folder, beside the design.',
    copy: 'Copy the words', copied: 'Words copied.', looks: 'Looks right', noPieces: 'Nothing ticked: only the blank design goes to Canva.',
    notConnected: 'ix-canva is not connected to the Canva account. Open the Worker’s /connect page once.',
    checkHead: 'Back from Canva', checkSub2: 'at twice the ad size · check it on a phone before Save'
  };
  var CANVA_SIZES = {   // HC-P-AMC1-2 · suggested type sizes in Canva, px at the design size
    banner: { headline: 36, headline2: 24, supporting: 18, button: 16, phone: 18, website: 14, small_print: 11, business: 16 },
    sidebar: { headline: 40, headline2: 26, supporting: 20, button: 18, phone: 20, website: 16, small_print: 12, business: 18 },
    splash: { headline: 84, headline2: 56, supporting: 42, button: 38, phone: 42, website: 34, small_print: 24, business: 38 }
  };
  var CANVA_POLL_MS = 3000;   // HC-P-AMC1-3
  function canvaMode() { return S.mode === 'canva'; }
  function scratchOnly() { return !!(S.srcs && S.srcs.length) && S.srcs.every(function (r) { return r.kind === 'none'; }); }   // v4.12.14: nothing to read
  function canvaUrl() { return String(CFG().canvaUrl || 'https://ix-canva.jeff-2cd.workers.dev').replace(/\/+$/, ''); }
  function canvaApi(path, opts) {
    opts = opts || {};
    return memberToken().then(function (tok) {
      if (!tok) throw new Error('No Memberstack login on this page, so ix-canva cannot be asked.');
      var init = { method: opts.method || 'GET', headers: { Authorization: 'Bearer ' + tok } };
      if (opts.body !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(opts.body); }
      if (opts.raw) return fetch(canvaUrl() + path, init).then(function (r) { if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || ('ix-canva answered HTTP ' + r.status)); }); return r.blob(); });
      return fetchJson(canvaUrl() + path, init).then(function (r) { if (!r.ok || !r.j || r.j.ok !== true) throw new Error((r.j && r.j.error) || ('ix-canva answered HTTP ' + r.status)); return r.j; });
    });
  }
  function canvaPieces() {   // the pictures that go to Canva: ticked pool pictures, the logo, the whole ad
    var out = [], c = cust() || {}, seen = [];
    (S.pics || []).concat(S._poolPics || []).forEach(function (p) { if (!p || !p.img || p.whole || seen.indexOf(p.img) > -1) return; seen.push(p.img); out.push({ key: 'pic' + out.length, img: p.img, label: p.label || 'Picture', kind: 'photo', on: (S.ticks || []).indexOf(picKey(p)) > -1 }); });
    if (S.printLogo && S.printLogo.img && (!c.logo || S.logoUse === 'print')) out.push({ key: 'logo-print', img: S.printLogo.img, label: 'Logo (cut from the ad)', kind: 'logo', on: true });
    var P = partsOf();   // v4.12.78: the parts picked on Start
    if (c.logo) out.push({ key: 'logo-file', url: c.logo, label: 'Logo (customer’s file)', kind: 'logo', on: !!P.logo });
    if (c.logoLight) out.push({ key: 'logo-light', url: c.logoLight, label: 'Light logo (for dark panels)', kind: 'logo', on: !!P.logoLight });
    peopleOf(c.id).forEach(function (q) { if (P.people[q.id] && q.url) out.push({ key: 'person-' + q.id, url: q.url, label: q.name + ' \u00b7 ' + PARTS_WORDS.headshot, kind: 'photo', on: true }); });   // v4.12.90
    piecesOf(c.id).forEach(function (q) { if (P.pics[q.id]) out.push({ key: 'part-' + q.id, url: q.url, label: pieceName0(q.name, c), kind: 'photo', on: true }); });
    if (S.whole && S.whole.img) out.push({ key: 'whole', img: S.whole.img, label: 'The whole ad, as read', kind: 'whole', on: false });
    return out;
  }
  function canvaTicked() { var cv = S.canva || (S.canva = {}); if (!cv.ticks) { cv.ticks = {}; canvaPieces().forEach(function (p) { cv.ticks[p.key] = p.on; }); } return canvaPieces().filter(function (p) { return cv.ticks[p.key]; }); }
  // v4.12.78 · Set up's words: every line read off the look, the record's phone, website and email, and lines added here
  var CVW_WORDS = { head: 'The words', sub: 'ticked lines go to Canva \u00b7 click any words to change them', email: 'Email', extra: 'Extra line', add: '+ Add a line', addNote: 'For this job only. It goes to Canva in the supporting style.',
    from: { look: 'The look', rec: 'Customer record', both: 'Look and record', you: 'Added by you', people: 'People' }, none: 'No words yet. Add a line, or type them in Canva.', cols: ['', 'Slot', 'Words', 'From'],
    sheetReading: 'Reading the fonts and colours off the look\u2026', sheetFailed: 'The fonts and colours could not be read off the look ({why}). The words go in the customer\u2019s brand fonts.', sheetReady: 'Fonts, sizes and colours read off the look.' };   // HC-P-AMS11B-7
  function wnorm(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  function cvwRows() {
    var cv = S.canva || (S.canva = {}); if (cv.wrows) return cv.wrows;
    var c = cust() || {}, P = partsOf(), rows = [], noLook = scratchOnly();
    SLOTS.forEach(function (sl) { var k = sl[0], v = noLook ? '' : String(S.words[k] || '').trim();
      if (k === 'phone' || k === 'website') {
        var rv = String(c[k] || '').trim(), same = !!(v && rv && (k === 'phone' ? normPhone(v) === normPhone(rv) : normWeb(v) === normWeb(rv)));
        if (v) rows.push({ k: k, slot: sl[1], text: v, orig: v, from: same ? 'both' : 'look', on: true });
        if (rv && !same) rows.push({ k: k, slot: sl[1], text: rv, orig: rv, from: 'rec', on: !v && P.words[k] !== false });
        return; }
      if (v) rows.push({ k: k, slot: sl[1], text: v, orig: v, from: 'look', on: true });
    });
    peopleOf(c.id).forEach(function (q) { if (!P.people[q.id]) return; rows.push({ k: 'person-' + q.id, slot: PARTS_WORDS.person, text: q.name, orig: q.name, from: 'people', on: true }); if (q.job) rows.push({ k: 'job-' + q.id, slot: PARTS_WORDS.job, text: q.job, orig: q.job, from: 'people', on: true }); });   // v4.12.90
    var em = String(c.email || '').trim(); if (em) rows.push({ k: 'email', slot: CVW_WORDS.email, text: em, orig: em, from: 'rec', on: P.words.email !== false });
    cv.wrows = rows; return rows;
  }
  function sheetLineFor(r) {
    var sh = (S.canva || {}).sheet; if (!sh || !sh.lines || !sh.lines.length) return null;
    var t = wnorm(r.orig || r.text); if (!t) return null;
    var hit = sh.lines.filter(function (l) { return wnorm(l.text) === t; })[0] || sh.lines.filter(function (l) { var lt = wnorm(l.text); return lt && (lt.indexOf(t) > -1 || t.indexOf(lt) > -1); })[0];
    if (hit) return hit;
    var role = { headline: 'headline', headline2: 'second headline', supporting: 'supporting', button: 'button', phone: 'phone', website: 'website', small_print: 'small print', business: 'business name' }[r.k];
    return role ? sh.lines.filter(function (l) { return String(l.role || '').toLowerCase() === role; })[0] || null : null;
  }
  function cvwStyle(r) {
    var f = fontsFor(), cl = colours(), sz = CANVA_SIZES[S.shape] || CANVA_SIZES.banner, ink = cl.main || INK, k = r.k === 'email' ? 'website' : /^(extra|person-|job-)/.test(r.k) ? 'supporting' : r.k;
    var head = k === 'headline' || k === 'headline2', b0 = k === 'button';
    var st = { font: head ? f.head : f.body, weight: head ? (f.headWeight || 700) : (b0 ? 700 : 400), size: sz[k] || sz.supporting, colour: b0 ? (cl.accent || ink) : ink, note: b0 ? 'on a button, white type' : '', box: null };
    var L = r.from === 'you' ? null : sheetLineFor(r), sh = (S.canva || {}).sheet, d = shapeDims(S.shape) || { w: 700 };
    if (L) { st.font = L.font || st.font; st.weight = +L.weight || st.weight; if (L.sizePx && sh && sh.srcW) st.size = Math.max(8, Math.min(Math.round((sz.headline || 36) * 1.6), Math.round(L.sizePx * d.w / sh.srcW))); st.colour = hex(L.colour) || st.colour; st.box = L.box || null; }
    return st;
  }
  function canvaWordRows() {
    return cvwRows().filter(function (r) { return r.on && String(r.text || '').trim(); }).map(function (r) { var st = cvwStyle(r);
      return { slot: r.slot, text: String(r.text).trim(), font: st.font, weight: st.weight, size: st.size, colour: st.colour, note: st.note, box: st.box, from: r.from }; });
  }
  function canvaWordsText() { return canvaWordRows().map(function (r) { return r.slot + ': ' + r.text + '  [' + r.font + ' ' + r.weight + ', ' + r.size + ' px, ' + r.colour + (r.note ? ', ' + r.note : '') + ']'; }).join('\n'); }
  function vSetup() {
    var c = cust(), cv = S.canva || (S.canva = {}), pcs = canvaPieces(), ticked = canvaTicked(), dims = shapeDims(S.shape) || { w: 0, h: 0 };
    canvaTicked();
    if (!cv.sheetState && !scratchOnly() && sheetSource()) sheetRead(cv);   // v4.12.78: the match sheet is read when Set up opens
    var left = colh(CANVA_WORDS.pieces, CANVA_WORDS.piecesSub) + '<div class="am-cvpieces">' + pcs.map(function (p) {
      var on = !!cv.ticks[p.key];
      return '<button type="button" class="am-cvpiece' + (on ? ' on' : '') + '" data-act="cvTick" data-v="' + esc(p.key) + '"><span class="ck">' + (on ? '✓' : '') + '</span><span class="im' + (p.kind === 'logo' ? ' checker' : '') + '" data-cvim="' + esc(p.key) + '">' + (p.url ? '<img src="' + esc(p.url) + '" alt="">' : '') + '</span><b>' + esc(p.label) + '</b></button>';
    }).join('') + (pcs.length ? '' : '<div class="am-note">' + CANVA_WORDS.noPieces + '</div>') + '</div>' +
      '<div class="am-card" style="margin-top:12px"><b>Goes to Canva</b><div class="am-note" style="margin-top:4px">A words page, then ' + (S.replaceAd && S.replaceAd.shape === S.shape ? esc((S.replaceAd.no || 'the saved ad') + '\u2019s saved ' + shapeLabel(S.shape).toLowerCase() + ' as page 2') : 'a blank ' + esc(shapeLabel(S.shape).toLowerCase()) + ' page') + ', ' + dims.w + ' × ' + dims.h + ' px, in the folder <b>inbxify · ' + esc(c.name) + '</b> under Projects, with ' + ticked.length + ' piece' + (ticked.length === 1 ? '' : 's') + '.' + (c.main ? ' Brand colours: <span class="am-pchip"><i style="background:' + esc(c.main) + ' !important"></i>' + esc(c.main) + '</span>' + (c.accent ? ' <span class="am-pchip"><i style="background:' + esc(c.accent) + ' !important"></i>' + esc(c.accent) + '</span>' : '') : '') + '</div></div>';
    later(function () { pcs.forEach(function (p) { if (!p.img) return; var el = document.querySelector('#' + MOUNT_ID + ' [data-cvim="' + p.key + '"]'); if (el) { el.innerHTML = ''; el.appendChild(canvasView(p.img.getContext ? p.img : imgToCanvas(p.img), 120, true)); } }); });
    var wr = cvwRows(), sheetLine = cv.sheetState === 'reading' ? CVW_WORDS.sheetReading : cv.sheetState === 'failed' ? fillW(CVW_WORDS.sheetFailed, { why: cv.sheetErr || '' }) : cv.sheetState === 'ready' ? CVW_WORDS.sheetReady : '';
    var right = colh(CVW_WORDS.head, CVW_WORDS.sub) + (sheetLine ? '<div class="am-srcl am-cvwsheet">' + esc(sheetLine) + '</div>' : '') + '<div class="am-card am-cvwords am-cvw">' +
      (wr.length ? '<table><thead><tr>' + CVW_WORDS.cols.map(function (h0, i) { return '<th' + (i === 0 ? ' class="tk"' : i === 2 ? ' class="w"' : '') + '>' + esc(h0) + '</th>'; }).join('') + '</tr></thead><tbody>' + wr.map(function (r, i) {
        var dirty = !r.extra && r.text !== r.orig;
        return '<tr class="' + (r.on ? 'on' : 'off') + '"><td class="tk"><button type="button" class="am-cvwck' + (r.on ? ' on' : '') + '" data-act="cvwTick" data-v="' + i + '" aria-label="' + (r.on ? 'Leave out ' : 'Bring ') + esc(r.slot) + '">' + (r.on ? '\u2713' : '') + '</button></td><td class="k">' + esc(r.slot) + '</td>' +
          '<td class="w"><textarea class="am-cvwta' + (dirty ? ' am-dirty' : '') + '" data-cvw="' + i + '" rows="1" aria-label="' + esc(r.slot) + '">' + esc(r.text) + '</textarea>' + (dirty ? revert('cvwCancel', ' data-v="' + i + '"') : '') + (r.extra ? ' <button type="button" class="am-revert" data-act="cvwDrop" data-v="' + i + '">remove</button>' : '') + '</td>' +
          '<td class="f">' + esc(CVW_WORDS.from[r.from] || '') + '</td></tr>'; }).join('') + '</tbody></table>' : '<div class="am-note">' + esc(CVW_WORDS.none) + '</div>') +
      '<div class="am-cvwfoot">' + btn('cvwAdd', CVW_WORDS.add, 'secondary') + '<span class="am-light">' + esc(CVW_WORDS.addNote) + '</span><span style="flex:1"></span>' + btn('cvCopy', CANVA_WORDS.copy, 'secondary') + '</div></div>';
    later(cvwFit);
    var nl = canvaWordRows().length, reading = cv.sheetState === 'reading';
    shell('<div class="am-boxcols">' + col('', 'flex:1;min-width:0', left) + col('', 'width:560px;flex:none', right) + '</div>',
      barHTML(cv.err ? '<span class="am-err inline">' + esc(cv.err) + '</span>' : cv.busy ? esc(cv.busyWord || CANVA_WORDS.going) : reading ? CVW_WORDS.sheetReading : cvHas(cv) ? esc(fillW(CANVA_WORDS.overNote, { no: (S.jobNos && S.jobNos[S.shape]) || 'This ad' })) : '<b>Page 1</b> \u00b7 ' + nl + ' line' + (nl === 1 ? '' : 's') + ', ' + ticked.length + ' piece' + (ticked.length === 1 ? '' : 's') + ' \u00b7 <b>page 2</b> \u00b7 the ad, ' + dims.w + ' \u00d7 ' + dims.h, ghost('back', W.back) + btn('cvGo', cv.busy ? (cv.busyWord || CANVA_WORDS.going) : (cvHas(cv) ? CANVA_WORDS.goOver : CANVA_WORDS.go), 'primary', !!cv.busy || reading)), { right: null });
  }
  function cvwFit() { Array.prototype.forEach.call(document.querySelectorAll('#' + MOUNT_ID + ' textarea[data-cvw]'), function (ta) { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }); }
  function canvaDataUrl(img, max) { var cv0 = img.getContext ? img : imgToCanvas(img); return scaled(cv0, max || 2400).toDataURL('image/png'); }
  function cvHas(cv) { return !!(cv && (cv.editUrl || (cv.job && cv.job.designId))); }   // v4.12.86: this job already has a design in Canva
  var OVER_WORDS = { ask: '{no} already has a design in Canva. Which do you want?', keep: 'Keep working on that design', keepSub: 'Opens it in Canva. Nothing new is made.',
    del: 'Start over and delete the old design', delSub: 'Makes a new design from Set up. You then open the old one and bin it in Canva.',
    keepOld: 'Start over and keep the old design in Canva', keepOldSub: 'Makes a new design from Set up. The old one leaves the Task list and stays in the customer\u2019s Canva folder.', cancel: 'Cancel',
    binLine: 'The old design is off the Task list. To delete it: go to its Canva tab (the one without \u201cdesign {n}\u201d in its title), choose File \u203a Move to trash, then close that tab.',
    closeOld: 'The old design is off the Task list and stays in the customer\u2019s Canva folder. If its Canva tab is still open (the one without \u201cdesign {n}\u201d in its title), close it.', binGo: 'Open the old design', removeFail: 'The old design is still on the Task list: {msg}' };   // v4.12.94 · HC-P-AMS10-5
  function overPick(others) {   // v4.12.94 (Jeff, 5 Dec): Start over in Canva asks; the button pressed is the decision · v4.12.101: others = the number's designs on the Task list
    others = others || [];
    var cv = S.canva || {}, no = (S.jobNos && S.jobNos[S.shape]) || 'This ad', W2 = OVER_WORDS;
    var F = "font-family:var(--am-body,'DM Sans',system-ui,sans-serif);", c0 = cust() || {};
    var choice = function (k, main, sub, primary) {   // v4.12.99: one size, left aligned, name over one line of what it does
      return '<button type="button" data-k="' + k + '" style="' + F + 'display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:3px;box-sizing:border-box;width:100%;height:68px;margin:0;padding:0 18px;text-align:left;white-space:normal;cursor:pointer;border-radius:6px;' +
        (primary ? 'background:#1E2A3A;color:#fff;border:1.5px solid #1E2A3A' : 'background:#fff;color:#1E2A3A;border:1.5px solid #C4A35A') + '"><span style="font-weight:700;font-size:15px;line-height:1.25">' + esc(main) + '</span><span style="font-weight:400;font-size:13px;line-height:1.3;opacity:.82">' + esc(sub) + '</span></button>'; };
    var ov = document.createElement('div'); ov.className = 'ix-overlay am-ov';
    ov.innerHTML = '<div role="dialog" aria-modal="true" aria-label="' + esc(fillW(W2.ask, { no: no })) + '" style="' + F + 'box-sizing:border-box;width:600px;max-width:calc(100vw - 32px);background:#fff;border-radius:10px;padding:28px 28px 24px;box-shadow:0 18px 48px rgba(30,42,58,.28);color:#1E2A3A">' +
      '<h2 style="margin:0;font-family:var(--am-display,Fraunces,Georgia,serif);font-weight:600;font-size:22px;line-height:1.25;color:#1E2A3A">' + esc(fillW(W2.ask, { no: no })) + '</h2>' +
      '<p style="margin:6px 0 20px;font-size:13px;color:#5A6478">' + esc([no, c0.name || '', shapeLabel(S.shape).toLowerCase()].filter(Boolean).join(' \u00b7 ')) + '</p>' +
      '<div style="display:flex;flex-direction:column;gap:10px">' + choice('keep', W2.keep, W2.keepSub, true) + choice('del', W2.del, W2.delSub) + choice('keepOld', W2.keepOld, W2.keepOldSub) + '</div>' +
      '<div style="display:flex;justify-content:flex-end;margin-top:20px"><button type="button" data-k="no" style="' + F + 'height:40px;padding:0 20px;border-radius:6px;background:#fff;color:#1E2A3A;border:1.5px solid #1E2A3A;font-weight:700;font-size:14px;cursor:pointer">' + esc(W2.cancel) + '</button></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b && e.target !== ov) return; e.preventDefault(); ov.remove(); if (!b) return;
      var k = b.getAttribute('data-k'), mineId = cv.job && cv.job.designId ? cv.job.designId : '', old = mineId || (others[0] && others[0].designId) || '', all = (mineId ? [mineId] : []).concat(others.map(function (d) { return d.designId; }));   // v4.12.101
      if (k === 'keep' && !mineId && others[0]) { var R = S.replaceAd; canvaEditAgain(R ? { id: R.id, name: R.name } : null, { designId: others[0].designId, shape: S.shape, page: 2 }); return; }   // v4.12.101: carry on with the design already on the list
      if (k === 'keep') { var u = cv.editUrl || (old ? CANVA_DESIGN_URL.replace('{id}', encodeURIComponent(old)) : ''); if (!u) return; cv.quiet = false; S.screen = 'canva'; cv.seenExport = cv.job && cv.job.exportedAt; render(); window.open(u, '_blank'); canvaPollStart(); return; }
      if (k === 'del' || k === 'keepOld') canvaGo({ decided: true, old: old, olds: all, bin: k === 'del' });
    });
  }
  function overRetire(o, cv) {   // v4.12.94: the old design leaves the Task list (ix-canva); delete keeps a line to open it for the bin
    if (!o || !o.old) return;
    var c = cust(), D = A.drafts || {};
    (o.olds || []).filter(function (x) { return x && x !== o.old; }).forEach(function (id) { canvaApi('/draft/remove', { method: 'POST', body: { designId: id, customerId: c ? c.id : '' } }).then(function () { D.list = (D.list || []).filter(function (x) { return x.designId !== id; }); asDel(AS_CV + id); adsDraftsRender(); }).catch(function () {}); });   // v4.12.101: every older design of the number
    if (o.bin) cv.binUrl = CANVA_DESIGN_URL.replace('{id}', encodeURIComponent(o.old));
    canvaApi('/draft/remove', { method: 'POST', body: { designId: o.old, customerId: c ? c.id : '' } })
      .then(function () { D.list = (D.list || []).filter(function (x) { return x.designId !== o.old; }); asDel(AS_CV + o.old); adsDraftsRender(); })
      .catch(function (e) { toast(fillW(OVER_WORDS.removeFail, { msg: (e && e.message) || String(e) }), 'err'); });
  }
  function sameNoDrafts() {   // v4.12.101: designs on the Task list (In Canva) under this job's number, this customer, newest first
    var no = (S.jobNos && S.jobNos[S.shape]) || (S.replaceAd && S.replaceAd.no) || '', c = cust(); if (!no || !c) return [];
    var mine = S.canva && S.canva.job ? S.canva.job.designId : '';
    return ((A.drafts && A.drafts.list) || []).filter(function (d) { return d.customer && d.customer.id === c.id && d.designId !== mine && (d.jobNo || jobNoOfName(d.title)) === no; })
      .sort(function (a, b) { return String(b.canvaUpdated || b.updated || '').localeCompare(String(a.canvaUpdated || a.updated || '')); });
  }
  function canvaGo(o) {
    if (!(o && o.decided) && !(S.canva && S.canva.busy)) { var dup = sameNoDrafts(); if (dup.length) { overPick(dup); return; } }   // v4.12.101: one job, one design, every way in
    var c = cust(), cv = S.canva || (S.canva = {}), me = S; if (cv.busy) return;   // v4.13.0: me, for the job record
    var tab = canvaBlankTab();   // v4.11.2: open on the click, so it is not a blocked pop-up
    var oldTab = cv.tabRef || null; cv.tabRef = tab;   // v4.12.100: the Canva tab this visit opened, to close on Start over
    if (o && o.old) cv.take = (cv.take || 1) + 1;   // v4.12.100: design 2, 3… so the tabs differ
    cv.busy = true; cv.err = ''; cv.pdfErr = ''; cv.resumed = false; cv.busyWord = CANVA_WORDS.going; render();
    var ticked = canvaTicked(), pieces = [], links = [];
    ticked.forEach(function (p, i) { if (p.img) pieces.push({ name: (c.name + ' - ' + p.label + '.png').replace(/[^\w .()\-]+/g, '-'), dataUrl: canvaDataUrl(p.img) }); else if (p.url) links.push(p.url); });
    var taUrl = location.origin + location.pathname + '#ads';
    var src = sheetSource(), no = '', rows = canvaWordRows(), rep = S.replaceAd && S.replaceAd.shape === S.shape ? S.replaceAd : null;   // v4.12.93: v4.12.77 restored
    (rep && rep.no ? Promise.resolve(rep.no) : jobNoGet(S.shape)).then(function (n) { no = n;   // v4.12.63: "BA-006 · Got Rubbish · banner"
      cv.busyWord = WP_WORDS.building; render();
      return canvaPdf(no, rows, ticked).catch(function (e) { cv.pdfErr = (e && e.message) || String(e); return null; }); })   // v4.12.78: the words page
      .then(function (pdf) { cv.busyWord = CANVA_WORDS.going; render();
        var title = no + ' \u00b7 ' + c.name + ' \u00b7 ' + shapeLabel(S.shape).toLowerCase() + (cv.take > 1 ? ' \u00b7 design ' + cv.take : '');   // v4.12.100
        var body = { customer: { id: c.id, name: c.name }, shape: S.shape, title: title, jobNo: no, taUrl: taUrl, pieces: pieces, links: links,
          words: rows.map(function (r) { return { slot: r.slot, text: r.text, font: r.font, weight: r.weight, size: r.size, colour: r.colour }; }),
          colours: (S.adColours || []).map(function (x) { return { hex: hex(x) || '', where: 'in the ad' }; }), sheetPending: !!src };
        if (pdf) body.pdf = pdf;
        return canvaApi('/job', { method: 'POST', body: body }); })
      .then(function (j) { cv.busy = false; cv.busyWord = ''; cv.job = j.job; cv.editUrl = j.editUrl; cv.png = null; cv.img = null; cv.blob = null; cv.pages = null; cv.fixPage = 0; cv.status = 'open'; S.screen = 'canva';
        if (rep) { cv.fromVersion = { id: rep.id, name: rep.name, shape: S.shape }; S.jobNos = S.jobNos || {}; if (rep.no) S.jobNos[S.shape] = rep.no; }   // v4.12.93 (v4.12.77): Save replaces the saved ad; its first ad page
        cv.binUrl = ''; cv.oldTabNote = ''; overRetire(o, cv);   // v4.12.94: Start over takes the old design off the list
        if (o && o.old && !o.bin) { var closed = false; try { if (oldTab && !oldTab.closed) { oldTab.close(); closed = oldTab.closed; } } catch (x) {} if (!closed) cv.oldTabNote = fillW(OVER_WORDS.closeOld, { n: cv.take || 2 }); }   // v4.12.100
        render();
        canvaPointTab(tab, j.editUrl); canvaPollStart(); sheetSend(cv);
        jrDesign(me, me.shape, j.job && j.job.designId);   // v4.13.0
        if (cv.pdfErr) toast(fillW(WP_WORDS.notBuilt, { why: cv.pdfErr }), 'err'); else if (j.job && j.job.importErr) toast(fillW(WP_WORDS.notTaken, { why: j.job.importErr }), 'err'); })
      .catch(function (e) { if (tab) try { tab.close(); } catch (x) {} cv.busy = false; cv.busyWord = ''; cv.err = /not connected/i.test(e.message) ? CANVA_WORDS.notConnected + ' (' + e.message + ')' : e.message; render(); });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.12.78 · THE WORDS PAGE: a two-page PDF that Canva imports as live text boxes and separate pictures
  //  (tested by hand, 4 Dec): page 1 the words page, page 2 the blank ad at the shape's size.
  // ══════════════════════════════════════════════════════════════
  var PDF_LIBS = ['https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js', 'https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js'];   // HC-P-AMS11B-3
  var PX_PT = 0.75;   // HC-P-AMS11B-4 · Canva reads one PDF point as 4/3 px (4 Dec: a 700 pt page came in 933 px wide)
  var WP = { minW: 700, pad: 30, headPx: 13, lookMaxW: 360, lookMaxH: 220, cropShare: 0.4, cropMaxH: 110, gap: 20, rowGap: 44, labelPx: 10, pieceBox: 150, picMax: 1600 };   // HC-P-AMS11B-5 · the words page's layout, in Canva px
  var FONT_URL = 'https://cdn.jsdelivr.net/fontsource/fonts/{id}@latest/latin-{w}-normal.ttf';   // HC-P-AMS11B-6 · Google Fonts as TTF (Fontsource on jsDelivr)
  var WP_WORDS = { head: 'Words for {no} \u00b7 copy onto page 2 \u00b7 not sent', pieces: 'Pieces', standIn: 'Helvetica stand-in', building: 'Building the words page\u2026',
    notBuilt: 'The words page could not be built ({why}). Canva has a blank design instead; the words are on Set up.', notTaken: 'Canva would not take the words page ({why}). It made a blank design instead; the words are on Set up.',
    checkNote: 'Canva page 1 is the words page \u00b7 not sent.',
    resumed: 'Back in Ad Maker \u00b7 {no} is in Canva as you left it \u00b7 Open in Canva to keep working there, Back to change what goes to Canva, or Save.' };   // HC-P-AMS11B-7
  function loadScript(u) { return new Promise(function (ok, bad) { var e = document.createElement('script'); e.src = u; e.async = true; e.onload = function () { ok(); }; e.onerror = function () { bad(new Error('Could not load ' + u)); }; document.head.appendChild(e); }); }
  function pdfLibs() { if (window.PDFLib && window.fontkit) return Promise.resolve(); return PDF_LIBS.reduce(function (p, u) { return p.then(function () { return loadScript(u); }); }, Promise.resolve()).then(function () { if (!window.PDFLib || !window.fontkit) throw new Error('pdf-lib did not load'); }); }
  function pngBytes(cv0) { var d = scaled(cv0.getContext ? cv0 : imgToCanvas(cv0), WP.picMax).toDataURL('image/png'), b = atob(d.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function bytesDataUrl(u8, type) { var bin = '', CH = 0x8000; for (var i = 0; i < u8.length; i += CH) bin += String.fromCharCode.apply(null, u8.subarray(i, i + CH)); return 'data:' + type + ';base64,' + btoa(bin); }
  function rgbOf(h0) { var h = hex(h0) || '#1E2A3A'; return PDFLib.rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }
  var FONT_BYTES = {};
  function fontFetch(family, weight) {
    var id = String(family || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), w = Math.max(100, Math.min(900, Math.round((+weight || 400) / 100) * 100));
    if (!id) return Promise.resolve(null);
    var tryW = function (ww) { var u = FONT_URL.replace('{id}', id).replace('{w}', ww); if (FONT_BYTES[u] !== undefined) return Promise.resolve(FONT_BYTES[u]);
      return fetch(u).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; }).then(function (b) { FONT_BYTES[u] = b; return b; }); };
    return tryW(w).then(function (b) { return b || (w !== 400 ? tryW(400) : null); });
  }
  function safeText(font, t) { try { font.widthOfTextAtSize(t, 10); return t; } catch (e) { var u = String(t).replace(/[^\x20-\x7E\u00A0-\u00FF\u2018\u2019\u201C\u201D\u2013\u2014\u2022]/g, ''); try { font.widthOfTextAtSize(u, 10); return u; } catch (e2) { return String(t).replace(/[^\x20-\x7E]/g, ''); } } }
  function wrapText(font, t, sizePt, maxPt) {
    var out = []; String(t).split(/\n/).forEach(function (para) { var words = para.split(/\s+/), line = '';
      words.forEach(function (w) { var tryL = line ? line + ' ' + w : w; if (!line || font.widthOfTextAtSize(tryL, sizePt) <= maxPt) line = tryL; else { out.push(line); line = w; } });
      out.push(line); }); return out;
  }
  // v4.12.85 · a grey label as a picture at 3x
  function labelPic(t) { try { var c = document.createElement('canvas'), x = c.getContext('2d'), f = (WP.labelPx * 3) + 'px Helvetica, Arial, sans-serif'; x.font = f; var w = Math.ceil(x.measureText(t).width) + 4; c.width = w; c.height = Math.ceil(WP.labelPx * 3 * 1.3); x = c.getContext('2d'); x.font = f; x.fillStyle = '#6B7280'; x.textBaseline = 'top'; x.fillText(t, 0, 2); return c; } catch (e) { return null; } }
  function canvaPdf(no, rows, ticked) {
    var d = shapeDims(S.shape) || { w: 700, h: 235 }, look = scratchOnly() ? null : sheetSource(), lookCv = look && look.canvas;
    return pdfLibs().then(function () {
      var L = window.PDFLib, doc;
      return L.PDFDocument.create().then(function (dd) { doc = dd; doc.registerFontkit(window.fontkit); doc.setTitle(String(no || 'inbxify') + ' words');
        var stdR = doc.embedFont(L.StandardFonts.Helvetica), stdB = doc.embedFont(L.StandardFonts.HelveticaBold);
        return Promise.all([stdR, stdB, Promise.all(rows.map(function (r) { return fontFetch(r.font, r.weight).then(function (b) { return b ? doc.embedFont(b).catch(function () { return null; }) : null; }); })),
          Promise.all(ticked.map(function (p) { return p.img ? Promise.resolve(p.img) : loadImg(p.url); }))]); })
        .then(function (got) {
          var hv = got[0], hvB = got[1], fonts = got[2], pics = got[3], W0 = Math.max(WP.minW, d.w), pad = WP.pad, ops = [], y = pad;
          // heading
          ops.push({ t: 'text', x: pad, y: y, size: WP.headPx, font: hv, colour: '#6B7280', text: fillW(WP_WORDS.head, { no: no || '' }) }); y += WP.headPx + 14;
          // the look, small
          if (lookCv) { var sc = Math.min(WP.lookMaxW / lookCv.width, WP.lookMaxH / lookCv.height, 1), lw = lookCv.width * sc, lh = lookCv.height * sc; ops.push({ t: 'img', cv: lookCv, x: pad, y: y, w: lw, h: lh }); y += lh + WP.gap; }
          // the lines
          var cropW = lookCv ? Math.round((W0 - pad * 2) * WP.cropShare) : 0, tx = lookCv ? pad + cropW + WP.gap : pad, tw = W0 - tx - pad;
          rows.forEach(function (r, i) {
            var f = fonts[i], fell = !f, ff = f || (+r.weight >= 600 ? hvB : hv), text = safeText(ff, r.text), sz = r.size, lines = wrapText(ff, text, sz * PX_PT, tw * PX_PT), lineH = Math.round(sz * 1.25), th = lines.length * lineH, ch = 0;
            if (lookCv && r.box) { var bx = r.box, x0 = Math.max(0, (bx.x - 0.01) * lookCv.width), y0 = Math.max(0, (bx.y - 0.01) * lookCv.height), cw = Math.min(lookCv.width - x0, (bx.w + 0.02) * lookCv.width), chh = Math.min(lookCv.height - y0, (bx.h + 0.02) * lookCv.height);
              if (cw > 4 && chh > 4) { var cc = document.createElement('canvas'); cc.width = Math.round(cw); cc.height = Math.round(chh); cc.getContext('2d').drawImage(lookCv, x0, y0, cw, chh, 0, 0, cc.width, cc.height); var s2 = Math.min(cropW / cc.width, WP.cropMaxH / cc.height, 2); ch = cc.height * s2; ops.push({ t: 'img', cv: cc, x: pad, y: y, w: cc.width * s2, h: ch }); } }
            lines.forEach(function (ln, j) { ops.push({ t: 'text', x: tx, y: y + j * lineH, size: sz, font: ff, colour: r.colour, text: ln }); });
            var lab = r.font + ' ' + r.weight + ' \u00b7 ' + r.size + (fell ? ' \u00b7 ' + WP_WORDS.standIn : '');
            var lc = labelPic(lab); if (lc) ops.push({ t: 'img', cv: lc, x: tx, y: y + th + 6, w: lc.width / 3, h: lc.height / 3 });   // v4.12.85: a picture, not text, so Canva keeps it apart from the words
            y += Math.max(ch, th + 6 + WP.labelPx + 4) + WP.rowGap;
          });
          // the pieces
          var good = ticked.map(function (p, i) { return { p: p, im: pics[i] }; }).filter(function (q) { return q.im; });
          if (good.length) { ops.push({ t: 'text', x: pad, y: y, size: WP.headPx, font: hvB, colour: '#6B7280', text: WP_WORDS.pieces }); y += WP.headPx + 10;
            var px = pad, rowH = 0;
            good.forEach(function (q) { var cv1 = q.im.getContext ? q.im : imgToCanvas(q.im), s3 = Math.min(WP.pieceBox / cv1.width, WP.pieceBox / cv1.height, 1), pw = cv1.width * s3, ph = cv1.height * s3;
              if (px + pw > W0 - pad) { px = pad; y += rowH + WP.gap; rowH = 0; } ops.push({ t: 'img', cv: cv1, x: px, y: y, w: pw, h: ph }); px += pw + WP.gap; rowH = Math.max(rowH, ph); });
            y += rowH + WP.gap; }
          var H0 = Math.ceil(y + pad), p1 = doc.addPage([W0 * PX_PT, H0 * PX_PT]);
          p1.drawRectangle({ x: 0, y: 0, width: W0 * PX_PT, height: H0 * PX_PT, color: L.rgb(1, 1, 1) });
          var embeds = ops.filter(function (o) { return o.t === 'img'; }).map(function (o) { var b; try { b = pngBytes(o.cv); } catch (e) { return Promise.resolve(null); } return doc.embedPng(b).then(function (im) { o.im = im; }).catch(function () { o.im = null; }); });
          return Promise.all(embeds).then(function () {
            ops.forEach(function (o) {
              if (o.t === 'img') { if (o.im) p1.drawImage(o.im, { x: o.x * PX_PT, y: (H0 - o.y - o.h) * PX_PT, width: o.w * PX_PT, height: o.h * PX_PT }); return; }
              var asc = o.font.heightAtSize(o.size * PX_PT, { descender: false });
              try { p1.drawText(o.text, { x: o.x * PX_PT, y: (H0 - o.y) * PX_PT - asc, size: o.size * PX_PT, font: o.font, color: rgbOf(o.colour) }); } catch (e) { /* a line the font cannot set is left out */ }
            });
            var p2 = doc.addPage([d.w * PX_PT, d.h * PX_PT]); p2.drawRectangle({ x: 0, y: 0, width: d.w * PX_PT, height: d.h * PX_PT, color: L.rgb(1, 1, 1) });
            var R = S.replaceAd && S.replaceAd.shape === S.shape ? S.replaceAd : null;   // v4.12.96: a rebuild starts with the saved ad on page 2 (v4.12.97: read from its own link)
            return (R ? (R.picture ? loadImg(R.picture) : Promise.resolve((S.whole && S.whole.img) || S.srcCanvas || null)) : Promise.resolve(null)).then(function (reb) {
              var rcv = reb ? (reb.getContext ? reb : imgToCanvas(reb)) : null, rb = null;
              try { rb = rcv && rcv.width ? pngBytes(rcv) : null; } catch (e) { rb = null; }
              return rb ? doc.embedPng(rb).catch(function () { return null; }) : null;
            }).then(function (rim) {
              if (rim) p2.drawImage(rim, { x: 0, y: 0, width: d.w * PX_PT, height: d.h * PX_PT });
              return doc.save();
            });
          });
        })
        .then(function (u8) { return bytesDataUrl(u8, 'application/pdf'); });
    });
  }
  // v4.11.2 · the Canva tab opens on the click; the design address arrives a few seconds later
  function canvaBlankTab() {
    var t = null; try { t = window.open('', '_blank'); if (t) t.document.write('<title>Opening Canva</title><p style="font:15px Sen,system-ui,sans-serif;color:#22252B;padding:48px">Opening the design in Canva…</p>'); } catch (e) { t = null; }
    return t;
  }
  function canvaPointTab(tab, url) {
    if (tab && !tab.closed) { try { tab.location.href = url; return; } catch (e) {} }
    var w = window.open(url, '_blank'); if (!w) toast('The browser blocked the Canva tab. Use Open in Canva.', 'err');
  }
  // v4.11.2 · THE MATCH SHEET: colours, fonts, sizes and places read off the original ad for rebuilding it in Canva
  var SHEET_MAX_W = 1400;   // HC-P-AMC1-6
  function sheetSource() {
    var img = (S.whole && S.whole.img) || S.srcCanvas || null; if (!img) return null;
    var cv0 = img.getContext ? img : imgToCanvas(img); if (!cv0 || !cv0.width) return null;
    var sc = scaled(cv0, SHEET_MAX_W); return { canvas: sc, w: sc.width, h: sc.height };
  }
  function sheetPrompt(src) {
    var c = cust() || {};
    return 'This is a print ad for ' + (c.name || 'a local business') + ', ' + src.w + ' x ' + src.h + ' px. A designer will rebuild it in Canva and needs a match sheet.\n' +
      'Answer ONLY with JSON, no prose, no code fences:\n' +
      '{"srcW":' + src.w + ',"srcH":' + src.h + ',"background":"#RRGGBB","colours":[{"hex":"#RRGGBB","where":"short words: e.g. right panel, headline text, bottom band"}],' +
      '"lines":[{"text":"exact words, with \\n where the ad breaks the line","role":"headline|second headline|supporting|button|phone|website|small print|business name|tagline|other",' +
      '"font":"closest font family offered in Canva (Google Fonts names such as Montserrat, Nunito, Playfair Display, Open Sans, Poppins, Lato, Raleway, Oswald, Merriweather, Varela Round, Quicksand, DM Sans)",' +
      '"alts":["two more close Canva families"],"weight":400,"sizePx":24,"colour":"#RRGGBB","align":"start|center|end","box":{"x":0.1,"y":0.1,"w":0.3,"h":0.1}}]}\n' +
      'Rules: weight is 100 to 900. sizePx is the font size in px at this image size (a capital letter is about 0.7 of it). ' +
      'Colours: every distinct colour that matters to the design (panels, bands, text, logo ring), at most 8, most important first, real sampled hex values. ' +
      'Lines: one entry per block of text that shares one style, in reading order; include small lines (captions, small print, labels on a band). ' +
      'box is the block\'s position as fractions of the image (x, y = top-left). Leave out text that is only inside the logo.';
  }
  // v4.12.78: the sheet is read when Set up opens (no job yet) and sent to the job once there is one
  function sheetRead(cv) {
    var cfg = CFG(), src = sheetSource(); if (!src) return;
    cv.sheetState = 'reading'; cv.sheet = null; setTimeout(render, 0);   // v4.12.81: called from inside vSetup: draw again once this drawing is done
    var fail = function (why) { cv.sheetState = 'failed'; cv.sheetErr = why; render(); sheetSend(cv); };
    if (!cfg.anthropicProxy) { setTimeout(function () { fail('TA_CONFIG.anthropicProxy is not set on this page.'); }, 0); return; }
    var content = [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: src.canvas.toDataURL('image/jpeg', 0.9).split(',')[1] } }, { type: 'text', text: sheetPrompt(src) }];
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: CHECK_MODEL, max_tokens: 3000, system: 'You are a print designer reading an ad precisely. You answer ONLY with JSON.', messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('the Anthropic proxy answered HTTP ' + r.status);
        var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
        try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('the answer was not readable JSON'); }
        if (!obj || !Array.isArray(obj.lines)) throw new Error('the answer had no lines');
        obj.srcW = obj.srcW || src.w; obj.srcH = obj.srcH || src.h; obj.by = 'ta-admaker-v' + VERSION;
        cv.sheet = obj; cv.sheetState = 'ready'; render(); sheetSend(cv);
      })
      .catch(function (e) { fail((e && e.message) || String(e)); });
  }
  function sheetSend(cv) {
    var jobId = cv.job && cv.job.id; if (!jobId || cv.sheetSent || cv.sheetState === 'reading') return;
    if (cv.sheetState === 'ready' && cv.sheet) { cv.sheetSent = true; canvaApi('/job/' + encodeURIComponent(jobId) + '/sheet', { method: 'POST', body: { sheet: cv.sheet } }).catch(function () { cv.sheetSent = false; }); }
    else if (cv.sheetState === 'failed') { cv.sheetSent = true; canvaApi('/job/' + encodeURIComponent(jobId) + '/sheet', { method: 'POST', body: { failed: cv.sheetErr || 'not read' } }).catch(function () {}); }
  }
  function canvaSheet(cv) { if (!cv.sheetState) sheetRead(cv); else sheetSend(cv); }   // kept for older callers
  function sheetHTML(cv) {
    var sh = cv.sheet, st = cv.sheetState;
    var head = '<div class="am-cvsheeth"><b>Match sheet</b> <span class="am-light">' + (st === 'reading' ? 'Reading the fonts and colours off the ad…' : st === 'failed' ? 'Could not read the fonts and colours: ' + esc(cv.sheetErr || '') : sh ? 'Also in Canva: Apps → inbxify, with Add buttons' : 'Ad Maker’s words') + '</span></div>';
    if (!sh) return head + '<div class="am-card am-cvwords"><table><tbody>' + canvaWordRows().map(function (r) { return '<tr><td class="k">' + esc(r.slot) + '</td><td class="w">' + esc(r.text) + '</td><td><small>' + esc(r.font) + ' ' + r.weight + ' · ' + r.size + ' px · ' + esc(r.colour) + '</small></td></tr>'; }).join('') + '</tbody></table><div class="am-cvwfoot">' + btn('cvCopy', CANVA_WORDS.copy, 'secondary') + '</div></div>';
    var cols = (sh.colours || []).map(function (c0) { var h0 = hex(c0.hex) || c0.hex; return '<span class="am-pchip"><i style="background:' + esc(h0) + ' !important"></i><b>' + esc(String(h0).toUpperCase()) + '</b> ' + esc(c0.where || '') + '</span>'; }).join(' ');
    var rows = (sh.lines || []).map(function (l) { var h0 = hex(l.colour) || l.colour; return '<tr><td class="k">' + esc(l.role || '') + '</td><td class="w">' + esc(l.text).replace(/\n/g, '<br>') + '</td><td>' + esc(l.font || '') + (l.alts && l.alts.length ? '<small>or ' + esc(l.alts.join(', ')) + '</small>' : '') + '</td><td>' + esc(String(l.weight || '')) + '</td><td>' + Math.round(l.sizePx || 0) + ' px</td><td><span class="am-pchip"><i style="background:' + esc(h0) + ' !important"></i>' + esc(String(h0).toUpperCase()) + '</span></td></tr>'; }).join('');
    return head + '<div class="am-card am-cvwords"><div class="am-cvcols" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">' + cols + '</div><table><thead><tr><th>Role</th><th>Words</th><th>Font</th><th>Weight</th><th>Size</th><th>Colour</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="am-cvwfoot"><span class="am-light">Sizes are at the original ad’s ' + sh.srcW + ' × ' + sh.srcH + ' px; the app scales them to the design.</span></div></div>';
  }
  var CANVA_TIMER = null;
  function canvaPollStart() { canvaPollStop(); CANVA_TIMER = setInterval(canvaPollOnce, CANVA_POLL_MS); canvaWakeOn(); }
  var CANVA_WAKE = false;
  function canvaWakeOn() {   // v4.12.95: check Canva the moment the tab is back in view (hidden tabs' timers are slowed)
    if (CANVA_WAKE) return; CANVA_WAKE = true;
    var wake = function () { if (document.visibilityState === 'visible' && CANVA_TIMER && S && (S.screen === 'canva' || S.screen === 'check')) canvaPollOnce('wake'); };   // v4.13.0: Check too
    document.addEventListener('visibilitychange', wake); window.addEventListener('focus', wake);
  }
  function canvaPollStop() { if (CANVA_TIMER) { clearInterval(CANVA_TIMER); CANVA_TIMER = null; } }
  function canvaPollOnce(why) {
    var cv = S.canva, watch = S.screen === 'canva' || (S.screen === 'check' && cv && cv.job && !cv.existing);   // v4.13.0: Check keeps watching Canva too
    if (!cv || !cv.job || !watch || cv.fetching) { if (!cv || !watch) canvaPollStop(); return; }
    canvaApi('/job/' + encodeURIComponent(cv.job.id)).then(function (j) { cv.job = j.job; if (j.job.status === 'exported' && j.job.exportedAt !== cv.seenExport) { cv.seenExport = j.job.exportedAt; cv.found = { here: why !== 'wake' && hereNow(), gen: VIS.gen, why: why === 'wake' ? 'found on coming back' : hereNow() ? '' : 'found while away' }; canvaFetch(); } else { var el = document.querySelector('#' + MOUNT_ID + ' .am-cvstatus'); if (el) el.textContent = canvaStatusWord(); } }).catch(function () {});
  }
  function canvaStatusWord() { var cv = S.canva || {}, j = cv.job || {}; return j.status === 'exported' ? 'Exported ' + fmtDate(j.exportedAt) : 'Waiting for Canva’s Return button · checked ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  function canvaFetch() {
    var cv = S.canva; if (!cv || !cv.job || cv.fetching) return;
    cv.fetching = true; cv.err = ''; render();
    var p = cv.job.status === 'exported' ? Promise.resolve() : canvaApi('/job/' + encodeURIComponent(cv.job.id) + '/export', { method: 'POST' }).then(function (j) { cv.job = j.job; });
    p.then(function () {   // v4.12.56: every page, up to PROOF_MAX; each page is one proof
        var wp = +(cv.job.wordsPage || 0), n = Math.max(1, Math.min(CANVA_PAGE_MAX + wp, +cv.job.pages || 1)), ks = []; for (var k = 1 + (wp && n > 1 ? wp : 0); k <= n; k++) ks.push(k);   // v4.12.78: the words page stays out · v4.13.0: every page, not the first four
        return Promise.all(ks.map(function (k) { return canvaApi('/job/' + encodeURIComponent(cv.job.id) + '/png' + (k > 1 ? '?page=' + k : ''), { raw: true })
          .then(function (blob) { return new Promise(function (ok, bad) { var i = new Image(); i.onload = function () { ok({ n: k, blob: blob, img: i }); }; i.onerror = function () { bad(new Error('Page ' + k + ' from Canva could not be shown.')); }; i.src = URL.createObjectURL(blob); }); }); }));
      })
      .then(function (pages) {
        var old = {}, again = (cv.pages || []).length === pages.length; (cv.pages || []).forEach(function (q) { old[q.n] = q.send; });   // v4.13.0: a different page count starts Send and Hold again
        var fix = !!cv.fromVersion, want = fix ? (pages.some(function (q) { return q.n === cv.fixPage; }) ? cv.fixPage : pages[0].n) : 0;   // v4.12.78: the first ad page
        pages.forEach(function (q, i) { q.send = fix ? q.n === want : (again && old[q.n] != null ? old[q.n] : i < PROOF_MAX); });
        var was = cv.pages && !again && S.screen === 'check';
        cv.pages = pages; cv.pagesInDesign = Math.max(pages.length, (+cv.job.pages || pages.length) - (+(cv.job.wordsPage || 0)));
        if (cv.runPage && !pages.some(function (q) { return q.n === cv.runPage && q.send; })) cv.runPage = 0;
        var lead = cvSend()[0] || pages[0]; cv.blob = lead.blob; cv.img = lead.img;
        cv.fetching = false; cv.fc = null; cv.seenExport = cv.job.exportedAt; S.screen = 'check'; render();   // v4.13.0: the poll keeps running on Check
        if (was) toast(fillW(CANVA_MORE_WORDS.back, { n: pages.length }), 'ok');
        if (pages.length > PROOF_MAX && !fix) toast(fillW(CANVA_MORE_WORDS.many, { n: pages.length, max: PROOF_MAX }), 'ok');
        var no = jobNoOf(S, S.shape), cB = cust();   // v4.12.63: the job announces itself before Check
        if (cv.quiet) { cv.quiet = false; jbmLog('none: Finish this ad', no); return; }   // v4.12.71: no trip to Canva, no moment
        var fd = cv.found || { here: false, gen: -1, why: 'not found by a check' }; cv.found = null;   // v4.12.102: there when it came back, or no moment
        if (!(fd.here && fd.gen === VIS.gen && hereNow())) { jbmLog('none: ' + (fd.why || 'you left or came back while it was fetched'), no); return; }
        if (!no) jbmLog('none: the job has no number');
        if (no) jobBackMoment(no, (cB ? cB.name + ' \u00b7 ' : '') + shapeLabel(S.shape).toLowerCase() + ' \u00b7 ' + fillW(JOB_WORDS.pages, { n: pages.length, s: pages.length === 1 ? '' : 's' }));
        else toast(pages.length > 1 ? fillW(PF_WORDS.back, { n: pages.length }) : 'The ad is back from Canva.', 'ok'); })
      .catch(function (e) { cv.fetching = false; cv.err = e.message; render(); });
  }
  function vCanva() {
    var cv = S.canva || {}, c = cust();
    var mid = colh(CANVA_WORDS.canva, CANVA_WORDS.canvaSub) + (cv.backNote ? '<div class="am-card am-cvback"><b>Sent back</b> ' + esc(cv.backNote) + '</div>' : '') + (cv.oldTabNote ? '<div class="am-note" style="margin-bottom:10px">' + esc(cv.oldTabNote) + '</div>' : '') + (cv.binUrl ? '<div class="am-note" style="margin-bottom:10px">' + esc(fillW(OVER_WORDS.binLine, { n: cv.take || 2 })) + ' <a href="' + esc(cv.binUrl) + '" target="_blank" rel="noopener">' + esc(OVER_WORDS.binGo) + '</a></div>' : '') + (cv.copyNote ? '<div class="am-note" style="margin-bottom:10px">' + esc(cv.copyNote) + '</div>' : '') + '<div class="am-card am-cvwait">' + (cv.fetching ? '<div class="am-prog"><b>' + CANVA_WORDS.fetching + '</b><div class="bar"><i></i></div></div>' :
      '<div class="am-cvdots"><i></i><i></i><i></i></div><p>' + CANVA_WORDS.waiting + '</p><div class="am-cvstatus am-light">' + esc(canvaStatusWord()) + '</div>' +
      '<div class="am-cvacts">' + btn('cvOpen', CANVA_WORDS.open, 'secondary') + btn('cvFetch', CANVA_WORDS.fetch, 'primary') + '</div>' + (cv.err ? '<div class="am-err" style="margin-top:10px">' + esc(cv.err) + '</div>' : '')) + '</div>' +
      '<div class="am-note" style="margin-top:10px">' + CANVA_WORDS.sentOk + ' Design <code>' + esc(cv.job ? cv.job.designId : '') + '</code>.</div>';
    mid += '<div style="margin-top:18px">' + sheetHTML(cv) + '</div>';   // v4.11.2: under the card, full width
    shell(mid, barHTML(cv.fetching ? CANVA_WORDS.fetching : 'In Canva · ' + esc(c.name) + ', ' + esc(shapeLabel(S.shape).toLowerCase()), ghost('back', W.back)), { right: null });
  }
  function vCheck() {
    var cv = S.canva || {}, c = cust(), dims = shapeDims(S.shape) || { w: 0, h: 0 }, img = cv.img;
    if (!cv.fc) cv.fc = { asked: false, busy: false, err: '', issues: null };
    var fc = cv.fc;
    var fcHead = '<div class="am-fch"><b>Final check</b><span>' + (fc.issues ? (fc.issues.length ? fc.issues.length + ' thing' + (fc.issues.length > 1 ? 's' : '') + ' to look at' : 'The second look found nothing') : 'Look at it on a phone; ask for a second look if you like') + '</span>' +
      (fc.busy ? '<span class="am-note">Asking for a second look…</span>' : '<button type="button" class="am-btn2 ix-ai-btn ix-ai-btn--quiet" data-act="cvAsk">' + (fc.asked ? 'Ask again' : 'Ask for a second look') + '</button>') + '</div>' + (fc.err ? '<div class="am-err">' + esc(fc.err) + '</div>' : '') +
      (fc.issues && fc.issues.length ? '<div class="am-fclist">' + fc.issues.map(function (q) { return '<div class="am-fc"><span class="am-flag warn" style="background:#FBF3DF !important">Second look</span><span class="tx">' + esc(q) + '</span></div>'; }).join('') + '</div>' : '');
    if (cv.resumed && S.screen === 'check') fcHead += '<div class="am-card am-cvback">' + esc(fillW(WP_WORDS.resumed, { no: (S.jobNos && S.jobNos[S.shape]) || 'This ad' })) + '</div>';   // v4.12.87: Finish this ad, the reminder
    if (cv.job && cv.job.wordsPage) fcHead += '<div class="am-srcl">' + esc(WP_WORDS.checkNote) + '</div>';   // v4.12.78
    fcHead += jobLiveLine(S, S.shape);   // v4.13.9
    if (cv.existing && !cv.existing.set && liveVer(S.custId, S.shape, cv.existing.adId)) { vCheckLive(cv); return; }   // v4.13.9: nothing to ask of a live ad
    if (cvMulti()) { vCheckProofs(fcHead); return; }   // v4.12.56: two or more Canva pages
    var fin = finMode() && !cv.existing;   // v4.12.80: the finished-ad path
    var mid = colh(cv.existing ? SAVED_WORDS.head : fin ? fillW(FIN_WORDS.head, { shape: shapeLabel(S.shape).toLowerCase() }) : CANVA_WORDS.checkHead, (img && img.naturalWidth ? img.naturalWidth + ' × ' + img.naturalHeight + ' px · ' : '') + (fin ? FIN_WORDS.checkSub : CANVA_WORDS.checkSub2)) +   // v4.12.76
      '<div class="am-card am-sum">' + fcHead + '<div class="am-sumrow big"><div class="pic" id="am-cvbig"></div><div class="am-sumr"><b>' + esc(shapeLabel(S.shape)) + '</b> · ' + (cv.existing ? 'saved' : fin ? FIN_WORDS.made : 'made in Canva') + '<div class="am-srcl">' + checkNameLine(cv, c) + '</div>' + (fin && S.click ? '<div class="am-srcl">' + fillW(FIN_WORDS.clickLine, { url: esc(S.click.url) }) + ' · <a href="#" class="am-up" data-act="finClick">' + esc(FIN_WORDS.clickChange) + '</a></div>' : '') +
      '<div class="am-phoneh" style="margin-top:8px">On a phone <span>' + PHONE_W + ' px</span></div><div class="am-phonepic" id="am-cvphone"></div></div></div>' +
      (cv.existing && img && !img.naturalWidth ? '<div class="am-err">' + esc(fillW(SAVED_WORDS.broken, { url: cv.existing.picture })) + '</div>' : '') + (cv.existing && !cv.existing.designId ? '<div class="am-note">' + esc(SAVED_WORDS.noDesign) + '</div>' : '') + '</div>' + (cv.existing || fin ? '' : clickCardHTML());   // v4.12.80: the finished path picks the click on Picture   // v4.12.76   // v4.11.5: What happens moved to the right-hand column
    later(function () { if (!img) return; var b = document.getElementById('am-cvbig'), p = document.getElementById('am-cvphone'); if (b) { var i1 = new Image(); i1.src = img.src; i1.style.width = Math.min(dims.w || 700, 700) + 'px'; i1.style.display = 'block'; b.innerHTML = ''; b.appendChild(i1); } if (p) { var i2 = new Image(); i2.src = img.src; i2.style.width = PHONE_W + 'px'; i2.style.display = 'block'; p.innerHTML = ''; p.appendChild(i2); } });
    shell(mid, barHTML(whatBarMsg(), ghost('back', W.back) + againBtn(cv) + (cv.what ? btn('cvSave', (cv.what === 'send' ? SAVE_WORDS.pop.next : W.saveBtn), 'primary', !whatCanBut()) : btn('railWhat', W.saveBtn, 'primary')), { choice: whatChoice() }), { right: '' });   // v4.12.32: What happens is on the rail   // v4.11.3: one Save; the choice above it decides what it does
  }
  // ── v4.12.56 · proofs: each Canva page is one proof (HC-P-AMS8-4) ──
  var PROOF_LETTERS = ['A', 'B', 'C', 'D'];
  var SAVED_WORDS_SET = 'Saved already. The proofs marked Send go together: {list}.';   // v4.12.74 · HC-P-AMS10-5
  var PF_WORDS = {
    head: '{Shape} proofs from Canva', sub: '{n} pages in this design · each page is one proof', exHead: '{Shape} proofs, saved and not sent', exSub: '{n} proofs of one set · each is its own ad',   // v4.12.74: exHead, exSub fixHead: 'Pages in this design', fixSub: 'Pick the page that replaces the {shape} on “{name}”',
    proof: 'Proof {L}', held: 'Held', page: 'Canva page {n}', send: 'Send', hold: 'Hold', use: 'Use this page', using: 'Replaces the {shape}', run: 'Runs now', makeRun: 'Make this the one that runs',
    more: 'Want another option? Duplicate the page in Canva and change it. Up to {max} proofs a shape.', over: 'This design has {n} pages; only the first {max} come back as proofs.',
    holdNote: 'Hold keeps a page in the Canva design only. It is not saved and not sent.',
    names: 'Each proof marked Send is saved as its own ad, Pending: {list}.', none: 'Mark at least one proof Send.', back: '{n} pages are back from Canva: each is a proof.'
  };
  function cvPages() { return ((S.canva || {}).pages) || []; }
  function cvMulti() { return cvPages().length > 1; }
  function cvSend() { var p = cvPages(); return p.length ? p.filter(function (q) { return q.send; }) : []; }
  function cvLetter(q) { var i = cvSend().indexOf(q); return i < 0 ? '' : PROOF_LETTERS[i]; }
  function cvRunPage() { var cv = S.canva || {}, sp = cvSend(); return sp.some(function (q) { return q.n === cv.runPage; }) ? cv.runPage : (sp[0] ? sp[0].n : 0); }
  function vCheckLive(cv) {   // v4.13.9: a live proof, opened on Check: what it is, and Done
    var img = cv.img, low = shapeLabel(S.shape).toLowerCase();
    var mid = colh('Live now', cv.existing.name) + jobLiveLine(S, S.shape) +
      '<div class="am-card am-sum"><div class="am-sumrow big"><div class="pic" id="am-cvbig"></div><div class="am-sumr"><b>' + esc(shapeLabel(S.shape)) + '</b> · ' + esc(cv.existing.name) +
      '<div style="margin-top:6px"><span class="am-flag ok" style="background:#E6F2EC !important">' + esc(liveBadge(S.custId, S.shape, cv.existing.adId)) + '</span></div>' +
      '<div class="am-note" style="margin-top:8px">' + esc(LIVE_WORDS.checkNote) + '</div></div></div></div>';
    later(function () { var b = document.getElementById('am-cvbig'); if (b && img) { var i1 = new Image(); i1.src = img.src; i1.style.width = (low === 'banner' ? 700 : 300) + 'px'; i1.style.maxWidth = '100%'; i1.style.display = 'block'; b.innerHTML = ''; b.appendChild(i1); } });
    shell(mid, barHTML(esc(liveBadge(S.custId, S.shape, cv.existing.adId)), btn('again', W.done, 'primary')), { right: '' });
  }
  function vCheckProofs(fcHead) {
    var cv = S.canva || {}, c = cust(), low = shapeLabel(S.shape).toLowerCase(), pages = cvPages(), fix = !!cv.fromVersion, ex = cv.existing, sp = cvSend(), base = fix ? adNameNow(cv.fromVersion.id, cv.fromVersion.name) : ex ? ex.name.replace(/ · Proof [A-D]$/, '') : adName(c, S.shape);   // v4.12.74: ex
    var showRun = !fix && cv.what === 'current' && sp.length > 1, run0 = cvRunPage();
    var cards = pages.map(function (q) {
      var L = cvLetter(q), on = q.send, runs = showRun && on && q.n === run0;
      var acts = fix ? '<button type="button" class="am-pfb' + (on ? ' on' : '') + '" data-act="pfUse" data-n="' + q.n + '">' + esc(on ? fillW(PF_WORDS.using, { shape: low }) : PF_WORDS.use) + '</button>'
        : '<button type="button" class="am-pfb' + (on ? ' on' : '') + '" data-act="pfSend" data-n="' + q.n + '" data-v="1">' + esc(PF_WORDS.send) + '</button><button type="button" class="am-pfb hold' + (on ? '' : ' on') + '" data-act="pfSend" data-n="' + q.n + '" data-v="0">' + esc(PF_WORDS.hold) + '</button>';
      return '<div class="am-pf' + (on ? ' on' : ' held') + (runs ? ' runs' : '') + '"><div class="am-pfh"><b>' + esc(fix ? fillW(PF_WORDS.page, { n: q.n }) : on ? fillW(PF_WORDS.proof, { L: L }) : PF_WORDS.held) + '</b>' + (fix ? '' : '<span>' + esc(ex ? q.name : fillW(PF_WORDS.page, { n: q.n })) + '</span>') + (runs ? '<span class="am-pfrun">' + esc(PF_WORDS.run) + '</span>' : '') + '</div>' +
        '<div class="am-pfpic" id="am-pf-' + q.n + '"></div><div class="am-phoneh">On a phone <span>' + PHONE_W + ' px</span></div><div class="am-pfphone" id="am-pfph-' + q.n + '"></div>' +
        '<div class="am-pfacts">' + acts + '</div>' + (showRun && on && !runs ? '<button type="button" class="am-up am-pfmk" data-act="pfRun" data-n="' + q.n + '">' + esc(PF_WORDS.makeRun) + '</button>' : '') + '</div>';
    }).join('');
    var list = sp.map(function (q) { return '<b>' + esc(ex ? q.name : base + ' · ' + fillW(PF_WORDS.proof, { L: cvLetter(q) })) + '</b>'; }).join(', ');
    var mid = colh(fix ? PF_WORDS.fixHead : fillW(ex ? PF_WORDS.exHead : PF_WORDS.head, { Shape: shapeLabel(S.shape) }), fix ? fillW(PF_WORDS.fixSub, { shape: low, name: base }) : fillW(ex ? PF_WORDS.exSub : PF_WORDS.sub, { n: pages.length })) +
      (cv.copyNote ? '<div class="am-note" style="margin-bottom:10px">' + esc(cv.copyNote) + '</div>' : '') + '<div class="am-card am-sum">' + fcHead + '<div class="am-pfs s-' + esc(S.shape) + '">' + cards + '</div>' +
      (fix || ex ? '' : '<div class="am-pfmore"><span>' + esc(fillW(PF_WORDS.more, { max: PROOF_MAX })) + '</span>' + (cv.editUrl ? '<button type="button" class="am-up" data-act="cvAgain">' + esc(CANVA_WORDS.again) + '</button>' : '') + '</div>') +
      (cv.pagesInDesign > PROOF_MAX ? '<div class="am-note">' + esc(fillW(PF_WORDS.over, { n: cv.pagesInDesign, max: PROOF_MAX })) + '</div>' : '') +
      (fix ? '' : '<div class="am-srcl">' + (ex ? '' : esc(PF_WORDS.holdNote) + ' ') + (sp.length ? fillW(ex ? SAVED_WORDS_SET : PF_WORDS.names, { list: list }) : '<b class="am-bad">' + esc(PF_WORDS.none) + '</b>') + '</div>') + '</div>' + (ex ? '' : clickCardHTML());   // v4.12.76: a saved set keeps its link
    later(function () { pages.forEach(function (q) { var b = document.getElementById('am-pf-' + q.n), ph = document.getElementById('am-pfph-' + q.n);
      if (b) { var i1 = new Image(); i1.src = q.img.src; i1.alt = 'Canva page ' + q.n; b.innerHTML = ''; b.appendChild(i1); }
      if (ph) { var i2 = new Image(); i2.src = q.img.src; i2.alt = ''; i2.style.width = PHONE_W + 'px'; ph.innerHTML = ''; ph.appendChild(i2); } }); });
    shell(mid, barHTML(whatBarMsg(), ghost('back', W.back) + againBtn(cv) + (cv.what ? btn('cvSave', (cv.what === 'send' ? SAVE_WORDS.pop.next : W.saveBtn), 'primary', !whatCanBut()) : btn('railWhat', W.saveBtn, 'primary')), { choice: whatChoice() }), { right: '' });
  }
  function pfLead() { var cv = S.canva; if (!cv) return; var lead = cvSend()[0] || cvPages()[0]; if (lead) { cv.blob = lead.blob; cv.img = lead.img; } cv.fc = null; }
  function canvaAsk() {
    var cv = S.canva, cfg = CFG(); if (!cv || !cv.img || cv.fc.busy) return;
    if (!cfg.anthropicProxy) { cv.fc.err = 'TA_CONFIG.anthropicProxy is missing on this page, so there is no one to ask.'; render(); return; }
    cv.fc.busy = true; cv.fc.err = ''; render();
    var content = [];
    var looks = cvMulti() ? cvSend() : [{ img: cv.img }];   // v4.12.56: each proof marked Send
    looks.forEach(function (q) { try { if (cvMulti()) content.push({ type: 'text', text: 'Proof ' + cvLetter(q) + ':' }); var sc = scaled(imgToCanvas(q.img), 900); content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: sc.toDataURL('image/jpeg', 0.85).split(',')[1] } }); } catch (e) {} });
    content.push({ type: 'text', text: (cvMulti() ? 'These are ' + looks.length + ' proofs of a finished ' + shapeLabel(S.shape).toLowerCase() + ' ad (name the proof in each issue, ' : 'This is a finished ' + shapeLabel(S.shape).toLowerCase() + ' ad (') + (shapeDims(S.shape) || {}).w + '×' + (shapeDims(S.shape) || {}).h + ' px) for ' + (cust() || {}).name + (finMode() && !cv.existing ? ', ' + FIN_WORDS.askAbout + '.' : ', made in Canva from these words:\n' + canvaWordsText()) + '\n\nList anything a reader on a phone would stumble on: typos, words cut off, type too small (under 11 px at the design size), crowding, a missing phone or website, low contrast. Answer ONLY with JSON: {"issues":["..."]}. An empty list means it is fine.' });
    fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: CHECK_MODEL, max_tokens: 800, system: 'You check finished newsletter ads before they are sent to a client. You answer ONLY with JSON, no prose, no code fences.', messages: [{ role: 'user', content: content }] }) })
      .then(function (r) {
        if (!r.ok || !r.j) throw new Error('The Anthropic proxy answered HTTP ' + r.status + '.');
        var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
        try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('The answer could not be read.'); }
        cv.fc.issues = (obj.issues || []).map(String); cv.fc.asked = true; cv.fc.busy = false; render();
      }).catch(function (e) { cv.fc.busy = false; cv.fc.err = e.message || 'The check failed.'; render(); });
  }
  // ── v4.11.3 · WHAT HAPPENS: the one Save's choice (Jeff, 18 Nov) ──
  var SAVE_WORDS = {   // HC-P-AMS3-4
    head: 'What happens', sub: 'Pick one, then Save',
    opts: {
      draft: ['Keep as draft', 'Stays in Canva, listed under {customer} in Drafts in Canva. Nothing is saved to the site.'],
      send: ['Send for approval', 'Saves the ad as Pending and emails a review link that needs no login.'],
      current: ['Approve and make current', 'inbxify’s own approval. It becomes the {shape} that runs for {customer}. No email goes out.'],
      hold: ['Approve for future use', 'inbxify’s own approval. It is ready for later; the {shape} running now keeps running. No email goes out.'],
    },
    optsMulti: {   // v4.12.56: two or more proofs marked Send
      send: 'Saves each proof marked Send as Pending and emails one review link. The publisher makes one current, or asks for changes on one.',
      current: 'inbxify’s own approval. The proof marked Runs now becomes the {shape} that runs; the other proofs marked Send are approved for future use. No email goes out.',
      hold: 'inbxify’s own approval. Every proof marked Send is approved for future use; the {shape} running now keeps running. No email goes out.'
    },
    pop: { subMulti: '{n} proofs, each saved as its own ad', barMulti: 'Save writes the {n} {shape} proofs as Pending, then emails {to} once.', subNew: 'will be saved as “{name}”', subFix: 'replaces the {shape} on “{name}”', subSaved: 'saved as “{name}”', loading: 'Reading the email…',
      next: 'Next: see the email', go: 'Save and send', goSaved: 'Send email', bar: 'Save writes the {shape} as Pending, then emails {to}.', barSaved: 'Send emails {to}. The ad stays Pending until the answer comes back.',
      missing: 'The approval email pop-up (ix-approval-mail) is not on this page, so nothing was saved. Add it to the page’s loader list.' },   // v4.12.19 · HC-P-AMS6-3
    need: 'Choose what happens, then Save', needClick: 'Pick where a click goes, then Save',
    bar: { draft: 'Save keeps the design in Canva as a draft', send: 'Nothing is saved or sent until you press Save and send in the email', current: 'Save writes the ad, approves it and makes it current', hold: 'Save writes the ad and approves it for future use' },
    barSaved: { send: 'Nothing goes until you press Send email in the email', current: 'Save approves it and makes it current', hold: 'Save approves it for future use' },
    barMulti: { send: 'Nothing is saved or sent until you press Save and send in the email', current: 'Save writes {n} proofs: Runs now is made current, the others approved for future use', hold: 'Save writes {n} proofs and approves each for future use' },
    optsSaved: { send: 'Emails a review link that needs no login. The ad stays Pending until the answer comes back.' },
    step: { draft: 'Keeping the design as a draft in Canva', send: 'Emailing the review link to {to}', sendMulti: 'Emailing one review link for the {n} {shape} proofs to {to}', current: 'Approving and making it the current {shape}, for the publisher', hold: 'Approving it for future use, for the publisher', sent: 'Marking the design as saved in Canva', approved: 'Moving the design to the customer’s Approved folder in Canva' },
    head2: { draft: 'Kept as a draft in Canva', send: '1 version saved and sent for approval', current: '1 version saved, approved and made current', hold: '1 version saved and approved for future use' },
    head2Multi: { send: '{n} {shape} proofs saved and sent for approval in one email', current: '{n} {shape} proofs saved: one made current, the others approved for future use', hold: '{n} {shape} proofs saved and approved for future use' },
    head2Saved: { send: 'Sent for approval', current: 'Approved and made current', hold: 'Approved for future use' },
    savedMsgSaved: { send: 'Sent. The decision comes back by email.', current: 'Approved and running.', hold: 'Approved for future use. The current ad keeps running.' },
    draftDone: 'The design is in Canva, in {customer}’s folder. It is listed under In Canva on the Task list, with Open in Canva and Finish this ad.',
    draftDoneFix: 'Your changes stay in Canva. The saved ad still shows its earlier picture until you save it here.',
    rowSent: 'Approval email sent to {to}. The link works for {days} days.', rowSentTest: 'Test approval email sent to {to}. Approving from it counts.',
    rowCurrent: 'Approved by inbxify for the publisher · the customer’s current {shape}', rowHold: 'Approved by inbxify for the publisher · for future use, not running',
    copy: 'That ad is approved, so it stays as it is. You are working on a copy.',
    copySister: 'Another proof in this Canva design is approved, so it opened as a copy. Save replaces {name}.',   // v4.12.60
    savedMsg: { draft: 'Kept as a draft. Nothing was saved to the site.', send: 'Saved and sent. The decision comes back by email.', current: 'Saved, approved and running.', hold: 'Saved and approved for future use. The current ad keeps running.' }
  };
  var EMPTY_WORDS = { head: 'No job open', line: 'Every job is on the Task list. Open one there, or start a new ad.', tasks: 'Go to the Task list', newAd: '+ New ad' };   // v4.12.74 · HC-P-AMS10-5
  var SAVED_WORDS = { tab: 'Finish this ad', fix: 'Open in Canva', noPic: 'This saved ad has no picture on the site, so it cannot be checked here. Open it with Edit in Ad Maker on its card.', gone: 'That ad is no longer on the site. The Task list is read again.',
    remake: 'Rebuild in Canva', head: 'Saved, not sent', noDesign: 'No Canva design is on record for this ad, so Open in Canva cannot open it. Rebuild in Canva starts a new design from this picture; Save then replaces this ad, under the same number.', broken: 'The saved picture did not load: {url}',   // v4.12.76
    txaUpd: 'Text ad · {name}: changed words into the same row', txaUpdFail: 'Scenario G did not keep {f}. Is the updateAd route mapping the text ad fields?' };   // v4.12.74 · HC-P-AMS10-5
  function fillW(t, o) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function whatKeys() { var cv = S.canva || {}; return cv.existing || finMode() || (textMode() && S.txa && S.txa.existing) ? ['send', 'current', 'hold'] : ['draft', 'send', 'current', 'hold']; }   // v4.12.74: a saved text ad   // v4.12.27: a splash has the same four
  // v4.12.19 · B2: the approval email opens in the shared pop-up (ix-approval-mail) when Save is pressed with Send for
  // approval picked. Send to, the subject and the message are chosen there; nothing is saved or sent until its
  // "Save and send". Its words come back in cv.mailWords and canvaSave() runs with them.
  function mailToName(words) { return words && words.to === 'test' ? ((A.you && A.you.email) || 'you') : ((A.contact && A.contact.person) || 'the publisher'); }
  function mailOpen() {
    var cv = S.canva, c = cust(); if (!cv || !c) return;
    if (!(window.IxApprovalMail && IxApprovalMail.open)) { toast(SAVE_WORDS.pop.missing, 'err'); return; }
    var ex = cv.existing || (textMode() && S.txa && S.txa.existing ? { name: S.txa.existing.name, picture: '' } : null), fromV = cv.fromVersion || null, low = shapeLabel(S.shape).toLowerCase(), PW = SAVE_WORDS.pop, nP = (!ex && !fromV) || (ex && ex.set) ? cvSend().length : 0;   // v4.12.56: nP proofs (v4.12.74: a saved set too)
    IxApprovalMail.open({
      sub: shapeLabel(S.shape) + ' · ' + c.name + ' · ' + (nP > 1 ? fillW(PW.subMulti, { n: nP, shape: low }) : ex ? fillW(PW.subSaved, { name: ex.name }) : fromV ? fillW(PW.subFix, { shape: low, name: fromV.name }) : fillW(PW.subNew, { name: adName(c, S.shape) })),
      load: function () {
        return salesCall('/ads/send-approval', { publisher: pagePublisher(), customer: c.id, shape: S.shape, to: 'publisher', preview: true, proofs: nP > 1 ? nP : undefined, textAd: textMode() && S.txa ? { title: S.txa.title, body: S.txa.text, meta: S.txa.meta } : undefined }, PW.loading).then(function (j) {
          if (j && j.to) { A.contact = j.to.publisher ? { person: j.to.publisher.name, email: j.to.publisher.email } : (A.contact || { person: '', email: '' }); if (j.to.test) A.you = Object.assign({}, A.you, { email: j.to.test }); }
          return j; });
      },
      picture: function (shape, proof) { if (nP > 1 && proof) { var q = cvSend()[PROOF_LETTERS.indexOf(proof)]; if (q) return q.img.src; } return cv.img ? cv.img.src : (ex && ex.picture) || ''; },   // v4.12.56: each proof in its slot
      go: ex ? PW.goSaved : PW.go,
      bar: function (to) { return fillW(nP > 1 ? PW.barMulti : ex ? PW.barSaved : PW.bar, { shape: low, to: to, n: nP }); },
      send: function (words) { cv.mailWords = words; cv.to = words.to; setTimeout(textMode() ? txaSave : canvaSave, 0); return null; }   // v4.12.29: txaSave   // closes the pop-up; the Save screen shows the steps
    });
  }
  function mailBody(b, words) { if (words) { if (words.subject != null) b.subject = words.subject; if (words.message != null) b.message = words.message; } return b; }   // only changed words are sent
  function whatHTML() {
    var cv = S.canva || {}, c = cust() || {}, low = shapeLabel(S.shape).toLowerCase(), SW = SAVE_WORDS, keys = whatKeys();
    if (cv.what && keys.indexOf(cv.what) < 0) cv.what = null;
    var rows = keys.map(function (k) { var on = cv.what === k, o = SW.opts[k];
      return '<label class="am-clk am-whatl' + (on ? ' am-what-on' : '') + '"><input type="radio" name="am-what" data-what="' + k + '"' + (on ? ' checked' : '') + '><span class="tx"><b>' + esc(o[0]) + '</b><small>' + esc(fillW((textMode() && k === 'draft' && TXA_WORDS.draftOpt) || (cv.existing && SW.optsSaved[k]) || (!cv.existing && !cv.fromVersion && cvSend().length > 1 && SW.optsMulti[k]) || o[1], { customer: c.name || 'the customer', shape: low })) + '</small></span></label>'; }).join('');
    return '<div class="am-card am-what' + (cv.what ? '' : ' need') + '"><div class="am-fch"><b>' + SW.head + '</b><span>' + (cv.what ? esc(SW.opts[cv.what][0]) : SW.sub) + '</span>' + (cv.what ? revert('whatCancel') : '') + '</div>' + rows + '</div>';
  }
  function whatCanBut() { var cv = S.canva || {}; return !!(cv.what && (textMode() ? txaOk() : cv.img && (!cvPages().length || cvSend().length))); }   // v4.12.56: a proof marked Send   // v4.12.29: a text ad has no picture   // v4.12.1: all but the click
  function clickNudge() {   // v4.12.1: Save pressed with no click picked
    S.clickNudge = true; render();
    setTimeout(function () { var el = document.querySelector('#' + MOUNT_ID + ' .am-click'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30);
  }
  function whatCan() { var cv = S.canva || {}; if (!cv.what || !(textMode() ? txaOk() : cv.img)) return false; if (!textMode() && cvPages().length && !cvSend().length) return false; if (cv.what === 'draft') return true; return !!(cv.existing || (textMode() && S.txa && S.txa.existing) || S.click); }   // v4.12.76: a saved text ad keeps its link
  function whatBarMsg() {
    var cv = S.canva || {}, SW = SAVE_WORDS;
    if (!cv.what) return SW.need;
    if (!textMode() && cvPages().length && !cvSend().length) return '<b class="am-bad">' + PF_WORDS.none + '</b>';   // v4.12.56
    if (cv.what !== 'draft' && !cv.existing && !S.click) return '<b' + (S.clickNudge ? ' class="am-bad"' : '') + '>' + SW.needClick + '</b>';   // v4.12.1: bold, red once Save was pressed
    if (!cv.existing && !cv.fromVersion && cvSend().length > 1) return fillW(SW.barMulti[cv.what] || SW.bar[cv.what], { n: cvSend().length });   // v4.12.56
    return fillW((cv.existing ? SW.barSaved : SW.bar)[cv.what] || SW.bar[cv.what], {});
  }
  function checkNameLine(cv, c) {
    if (cv.existing) return 'Saved as <b>' + esc(cv.existing.name) + '</b>';
    if (cv.fromVersion) return 'Replaces the ' + shapeLabel(S.shape).toLowerCase() + ' on <b>' + esc(adNameNow(cv.fromVersion.id, cv.fromVersion.name)) + '</b>';
    return 'Will be saved as <b>' + esc(adName(c, S.shape)) + '</b>';
  }
  function canvaRecipe(cv, page) { var d = shapeDims(S.shape) || {}, o = { v: 'canva', designId: cv.job.designId, jobId: cv.job.id, shape: S.shape, w: d.w, h: d.h, scale: 2, made: new Date().toISOString(), by: 'ta-admaker-v' + VERSION }; if (page) o.page = page; return JSON.stringify(o); }   // v4.12.56: page
  function canvaPageOf(recipe) { if (!isCanvaRecipe(recipe)) return 0; try { return +JSON.parse(recipe).page || 0; } catch (e) { return 0; } }
  function isCanvaRecipe(s) { return /^\s*\{\s*"v"\s*:\s*"canva"/.test(String(s || '')); }
  function canvaDesignOf(recipe) { if (!isCanvaRecipe(recipe)) return ''; try { return String(JSON.parse(recipe).designId || ''); } catch (e) { return ''; } }
  function linkMedia(rows) {   // v4.12.58: MEDIA ⇄ ADS, after the rows exist; never undoes the Save
    var ids = (rows || []).map(function (r) { return r && r.id; }).filter(function (x) { return /^[0-9a-f]{24}$/.test(x || ''); });
    if (!ids.length) return;
    salesCall('/ads/link-media', { adIds: ids }, 'Linking the pictures').catch(function (e) { log('linkMedia', e); toast('Saved, but the picture rows were not linked to the ad: ' + ((e && e.message) || String(e)), 'err'); });
  }
  function salesCall(path, body, label) {   // ix-sales under the staff login; an answer that is not ok is an error with ix-sales's own words
    return adsApi(path, { method: 'POST', body: body, label: label }).then(function (r) { if (!r.ok) throw new Error((r.json && r.json.error) || ('ix-sales answered HTTP ' + r.status)); return r.json; });
  }
  function canvaMark(designId, state, adId, soft) {   // tells ix-canva what became of a design; "approved" moves it to the Approved subfolder
    var c = cust() || {};
    return canvaApi('/design/state', { method: 'POST', body: { designId: designId, customer: { id: c.id, name: c.name }, shape: S.shape, state: state, adId: adId || '' } })
      .then(function (j) { if (j.moveNote) toast(j.moveNote, 'err'); return j; }, function (e) { if (soft) { log('canvaMark', e); return null; } throw e; });
  }
  function canvaKeepDraft() {
    var c = cust(), cv = S.canva, designId = cv.job && cv.job.designId, fix = !!cv.fromVersion;
    S.screen = 'save'; S.saving = { steps: [], rows: [], done: false, err: '', head: SAVE_WORDS.head2.draft, outcome: 'draft', note: fix ? SAVE_WORDS.draftDoneFix : fillW(SAVE_WORDS.draftDone, { customer: c.name }) }; render();
    var p = fix || !designId ? Promise.resolve() : run(step(SAVE_WORDS.step.draft, 'ix-canva'), canvaMark(designId, 'draft', ''));
    var me = S, sh0 = S.shape;
    p.then(function () { S.saving.done = true; render(); if (designId) jrAfterSave(me, sh0, { what: 'draft', designId: designId }); if (window.IxAdsTab) IxAdsTab.refresh(); }).catch(function (e) { S.saving.err = (e && e.message) || String(e); render(); });   // v4.13.0
  }
  // v4.12.56 · one Save for one ad, or for every proof marked Send (each its own ADS row, one email or one approval each)
  function canvaSave() {
    var c = cust(), cfg = CFG(), cv = S.canva, sh = S.shape; if (cv && cv.what && whatCanBut() && cv.what !== 'draft' && !cv.existing && !S.click) { clickNudge(); return; }
    if (!cv || !cv.what || !whatCan()) return;
    if (cv.what !== 'draft' && !cv.existing && !cv.fromVersion && !jobNoOf(S, sh)) { jobNoGet(sh).then(canvaSave, function (e) { toast(fillW(JOB_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); }); return; }   // v4.12.63: the name needs the number
    var what = cv.what, ex = cv.existing || null, fromV = cv.fromVersion || null, low = shapeLabel(sh).toLowerCase(), pub = pagePublisher();
    if (what === 'draft') { canvaKeepDraft(); return; }
    var sendPages = ex ? (ex.set ? cvSend() : []) : cvSend(), multi = !fromV && sendPages.length > 1;   // v4.12.74: a saved proof set sends its proofs marked Send
    if (!ex && fromV && sendPages.length) cv.blob = sendPages[0].blob;   // a fix: the page picked to replace it
    if (!ex && !cv.blob && !sendPages.length && !(finMode() && cv.img && cv.fin && cv.fin.link)) return;   // v4.12.80: a linked picture has no blob; Uploadcare fetches it
    if (ex && ex.set && !sendPages.length) return;   // v4.12.74
    if (what !== 'plain' && !pub) { toast('This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub), so ix-sales cannot be asked.', 'err'); return; }
    // v4.12.27: ADS has splash-approval (28 Nov); Scenario 104 v3.20 writes it
    var pend = optId(SHAPE_SLUG[sh].approval, APPROVAL_WORDS.pending), addT = sh === 'splash' ? optId('add-type', 'Splash Ad') : addTypeId(sh);
    if (!ex) {
      if (fromV ? !cfg.makeStudio : !cfg.makeCreateAssets) { toast('TA_CONFIG.' + (fromV ? 'makeStudio' : 'makeCreateAssets') + ' is missing.', 'err'); return; }
      if (!pend) { toast('The ADS collection has no "' + APPROVAL_WORDS.pending + '" choice on ' + SHAPE_SLUG[sh].approval + ', so nothing was saved.', 'err'); return; }
      if (!fromV && !addT) { toast('The ADS add-type field has no choice for ' + shapeLabel(sh) + ', so nothing was saved.', 'err'); return; }
    }
    if (what === 'send' && !cv.mailWords) { mailOpen(); return; }   // v4.12.19: the email first, in the pop-up
    var words = what === 'send' ? cv.mailWords : null, toName = words ? mailToName(words) : ''; cv.mailWords = null;   // used once: a second Save opens the pop-up again
    var head = ex ? SAVE_WORDS.head2Saved[what] : multi ? fillW(SAVE_WORDS.head2Multi[what], { n: sendPages.length, shape: low }) : SAVE_WORDS.head2[what];   // v4.12.74: a saved set reads as saved
    S.screen = 'save'; S.saving = { from: 'check', steps: [], rows: [], done: false, err: '', head: head, outcome: what, was: !!ex, multi: multi }; render();
    var base = ex ? ex.name : fromV ? adNameNow(fromV.id, fromV.name) : adName(c, sh);   // v4.12.63
    var designId = ex ? (ex.designId || '') : (cv.job ? cv.job.designId : ''), chain = Promise.resolve(), rows = S.saving.rows;
    function rowOf(name, id, link, page) { var r = { name: name, id: id, shape: sh, banner: sh === 'banner' ? link : '', sidebar: sh === 'sidebar' ? link : '', splash: sh === 'splash' ? link : '', designId: designId, page: page || 0 }; rows.push(r); return r; }
    function writeNew(name, blob, n, page) {   // Uploadcare, MEDIA, then the ADS row (Scenario 104), each echo checked
      var fin = finMode(), label = shapeLabel(sh) + ' · ' + name, up = null, mediaId = null, recipe = fin ? '' : canvaRecipe(cv, page), fname = fin ? fileName(c, sh, n).replace(/\.png$/, finExt()) : fileName(c, sh, n);   // v4.12.80: a finished picture has no recipe
      return run(step(label + ': ' + (fin ? (cv.blob ? FIN_WORDS.stepUp : FIN_WORDS.stepUpLink) : 'uploading the PNG from Canva' + (page ? ' (page ' + page + ')' : '')), 'Uploadcare'), fin ? finUpload(fname) : upload(blob, fname)).then(function (u) { up = u; })
        .then(function () { return run(step(label + ': recording in MEDIA', 'Scenario B Route 4'), mediaRow(up, fname, '', fin ? finMime() : '')).then(function (id) { mediaId = id; }); })
        .then(function () {
          var fields = { adName: name, customerId: c.id, customerName: c.name, addType: addT, reformatRecipe: recipe, redirectLink: S.click ? clickSafe(S.click.url) : '', clickKind: S.click ? S.click.kind : '' };
          if (sh === 'banner') { fields.bannerImageMediaId = mediaId; fields.bannerImageSrc = up.cdnUrl; fields.bannerApproval = pend; }
          else if (sh === 'sidebar') { fields.sidebarImageMediaId = mediaId; fields.sidebarImageSrc = up.cdnUrl; fields.sidebarApproval = pend; }
          else { fields.splashImageMediaId = mediaId; fields.splashImageSrc = up.cdnUrl; fields.splashApproval = pend; }
          return run(step(label + ': ' + (fin ? fillW(FIN_WORDS.stepRow, { name: name }) : 'ADS row "' + name + '" with the Canva design id'), 'Scenario 104'),
            fetchJson(cfg.makeCreateAssets, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assetType: 'ad', titleSlug: cfg.titleSlug, taItemId: cfg.taItemId, fields: fields, source: 'ta-admaker-v' + VERSION }) })
              .then(function (r) {
                if (!r.ok || !r.j || r.j.ok !== true) throw new Error('Scenario 104 did not confirm the ADS row.' + said(r));
                var e = r.j.fieldData || null, miss = [], id = r.j.adId || r.j.itemId || '';
                if (!e) throw new Error('Scenario 104 echoed no fieldData, so the row cannot be checked.');
                if (String(e['reformat-recipe'] || '').trim() !== recipe.trim()) miss.push('reformat-recipe');
                if (!picOf(e, sh)) miss.push('img-main');
                if (pend && String(e[SHAPE_SLUG[sh].approval] || '') !== pend) miss.push(SHAPE_SLUG[sh].approval);
                if (miss.length) throw new Error('The row was created but Webflow did not keep ' + miss.join(', ') + '. Check Scenario 104’s mapping for those fields.');
                if (!id) throw new Error('Scenario 104 created the row but answered no id, so it cannot be sent or approved from here. It is saved as ' + APPROVAL_WORDS.pending + '; use its card on the Task list.');
                return rowOf(name, id, picOf(e, sh), page);
              }));
        });
    }
    if (ex) { if (ex.set) sendPages.forEach(function (q) { rowOf(q.name, q.adId, q.picture || '', q.n); }); else rowOf(ex.name, ex.adId, ex.picture || ''); }   // v4.12.74: a set
    else if (fromV) {   // a fix goes into the same ADS row: the picture is replaced, the approval goes back to Pending (ruled 5 Nov)
      var page0 = sendPages.length ? sendPages[0].n : 0, recipe0 = canvaRecipe(cv, page0), up0 = null, media0 = null, fname0 = fileName(c, sh, 1), label0 = shapeLabel(sh) + ' · ' + base;
      chain = run(step(label0 + ': uploading the PNG from Canva', 'Uploadcare'), upload(cv.blob, fname0)).then(function (u) { up0 = u; })
        .then(function () { return run(step(label0 + ': recording in MEDIA', 'Scenario B Route 4'), mediaRow(up0, fname0)).then(function (id) { media0 = id; }); })
        .then(function () {
          var body = { action: 'updateAd', titleSlug: cfg.titleSlug, adItemId: fromV.id, source: 'ta-admaker-v' + VERSION, fieldData: { reformatRecipe: recipe0 } };
          body.fieldData[sh + 'AdLink'] = up0.cdnUrl; body.fieldData[sh + 'ImageMediaId'] = media0;   // v4.12.27: banner, sidebar or splash
          body.fieldData[sh + 'ImageSrc'] = up0.cdnUrl; body.fieldData[sh + 'Approval'] = pend;
          return run(step('Replacing the ' + low + ' on "' + base + '", approval back to ' + APPROVAL_WORDS.pending, 'Scenario G · updateAd'),
            fetchJson(cfg.makeStudio, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (res) {
              if (!res.ok || !res.j || res.j.ok !== true) throw new Error('Scenario G did not confirm the update.' + said(res));
              var e = res.j.fieldData || {}, miss = [];
              if (!sameFile(picOf(e, sh), up0.cdnUrl)) miss.push('img-main');
              if (String(e[SHAPE_SLUG[sh].approval] || '') !== pend) miss.push(SHAPE_SLUG[sh].approval);
              if (String(e['reformat-recipe'] || '').trim() !== recipe0.trim()) miss.push('reformat-recipe');
              if (miss.length) throw new Error('Webflow did not keep ' + miss.join(', ') + '. Does Scenario G have the updateAd route?');
              rowOf(base, fromV.id, up0.cdnUrl, page0);
            }));
        });
    } else if (multi) {   // v4.12.56: each proof marked Send, its own ADS row "<name> · Proof A" …
      sendPages.forEach(function (pg, i) { chain = chain.then(function () { return writeNew(base + ' · Proof ' + PROOF_LETTERS[i], pg.blob, i + 1, pg.n); }); });
    } else chain = writeNew(base, sendPages.length ? sendPages[0].blob : cv.blob, 1, sendPages.length ? sendPages[0].n : 0);
    if (!ex) {
      chain = chain.then(function () { var cw = custWrites(); if (cw.what.length) return run(step('Saving the ' + cw.what.join(', ') + ' to the customer', 'Scenario 114'), write114(cw.fd, 'save')); });
      if (designId) chain = chain.then(function () { return run(step(SAVE_WORDS.step.sent, 'ix-canva'), canvaMark(designId, 'sent', rows[0].id, true)); });
    }
    // the choice: all three go through ix-sales, the same path as a publisher's decision in the Portal (Scenario G, then 114, then the log row)
    if (what === 'send') chain = chain.then(function () {
      return run(step(fillW(multi ? SAVE_WORDS.step.sendMulti : SAVE_WORDS.step.send, { to: toName, n: rows.length, shape: low }), 'ix-sales · Resend'), salesCall('/ads/send-approval', mailBody({ publisher: pub, items: rows.map(function (r) { return { adId: r.id, shape: sh }; }), to: words.to || 'publisher' }, words), 'Emailing the review link'))
        .then(function (j) { rows.forEach(function (row) { row.outcome = 'sent'; row.sentTo = (j.test ? '' : (j.sentToName ? j.sentToName + ' · ' : '')) + j.sentTo; row.sentTest = !!j.test; row.link = j.link || ''; row.days = A.linkDays || 14; }); });
    });
    if (what === 'current' || what === 'hold') chain = chain.then(function () {
      var runRow = what === 'current' ? (rows.filter(function (r) { return r.page && r.page === cvRunPage(); })[0] || rows[0]) : null, p = Promise.resolve();
      rows.forEach(function (row) { var cur = row === runRow, act = cur ? 'approve-current' : 'approve-hold';
        p = p.then(function () {
          if (liveVer(c.id, sh, row.id)) { run(step(LIVE_WORDS.already + (rows.length > 1 ? ' · ' + row.name : ''), 'Ads board'), Promise.resolve()); row.outcome = 'current'; row.current = true; return; }   // v4.13.9
          return run(step(fillW(SAVE_WORDS.step[cur ? 'current' : 'hold'], { shape: low }) + (rows.length > 1 ? ' · ' + row.name : ''), 'ix-sales · Scenario G' + (cur ? ' · 114' : '')), salesCall('/ads/' + encodeURIComponent(row.id) + '/decide', { publisher: pub, shape: sh, action: act, as: 'inbxify' }, 'Approving ' + row.name)
            .catch(function (e) { if (isLiveErr(e)) return { already: true }; throw e; }))   // v4.13.9: already live is done
          .then(function (j) { if (j && j.already) { var st0 = S.saving.steps[S.saving.steps.length - 1]; if (st0) st0.label = LIVE_WORDS.already + (rows.length > 1 ? ' · ' + row.name : ''); row.outcome = 'current'; row.current = true; return; } if ((j.unconfirmed || []).length) throw new Error('ix-sales answered, but Webflow did not confirm ' + j.unconfirmed.join(', ') + '. Open the customer on the Task list and check the ' + low + '.'); row.outcome = cur ? 'current' : 'hold'; row.current = cur; }); }); });
      return p.then(function () { if (designId) return run(step(SAVE_WORDS.step.approved, 'ix-canva'), canvaMark(designId, 'approved', (runRow || rows[0]).id, true)); });
    });
    if (!fromV) chain = chain.then(function () {   // v4.12.0: the saved ad answers the publisher's open requests for this shape
      var list = openReqsFor(c.id, sh), who = (A.contact && A.contact.person) || 'the publisher', p = Promise.resolve();
      list.forEach(function (r) { p = p.then(function () {
        return run(step(fillW(REQ_WORDS.step, { who: who, shape: low }), 'ix-sales'), salesCall('/ads/request/' + encodeURIComponent(r.id) + '/done', { adIds: rows.map(function (x) { return x.id; }) }, 'Closing the request'))
          .catch(function (e) { throw new Error(fillW(REQ_WORDS.fail, { msg: (e && e.message) || String(e) })); }); }); });
      return p.then(function () { if (list.length) S.req = null; });
    });
    var me = S, held = ex ? [] : cvPages().filter(function (q) { return !q.send; });   // v4.13.0: the job record follows the Save
    chain.then(function () { S.saving.done = true; linkMedia(S.saving.rows); render(); jrAfterSave(me, sh, { rows: rows, what: what, ex: !!ex, fromV: fromV, multi: multi, held: fromV ? [] : held, fin: finMode(), designId: designId }); return loadAds(); }).then(function () { render(); if (window.IxAdsTab) IxAdsTab.refresh(); })
      .catch(function (e) { S.saving.err = (e && e.message) || String(e); render(); if (S.saving.rows.length) { loadAds().then(render); if (window.IxAdsTab) IxAdsTab.refresh(); } });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.12.29 · THE TEXT AD TOOL (Jeff, 28 Nov; mockup "Text ad tool · Ad Maker")
  //  Start (shape Text ad) → Write → Save. Write: Draft it for me (the customer's website through extract-client
  //  /page-text, the latest text ad on ADS, and words or screenshots pasted with + Add a source, sent to the Anthropic
  //  proxy for three options in third person), the Title / Blurb / Meta line fields with counters, a live Find card,
  //  checks, Where a click goes and What happens. Save writes the ADS row through Scenario 104 (textAdTitle, textAdText,
  //  txaMeta, textAdApproval), then the same ix-sales steps as every other shape. Keep as draft keeps the job in
  //  Ad Maker only (In Ad Maker on the Task list).
  // ══════════════════════════════════════════════════════════════
  var TXA = { titleMax: 60, textMax: 300, imgMax: 1000, opts: 3 };   // HC-P-AMS6-7
  var TXA_WORDS = {   // HC-P-AMS6-7
    cancelAll: 'Cancel changes',   // v4.12.32: on the rail, beside Save
    startNote: 'A text ad is words only. You write it, or have it drafted, on the next step.', next: 'Next: write the text ad',
    steps: ['Start', 'Write', 'Save'], subs: ['Who, which shape', 'The words, as readers see them', 'Then save'],
    draftH: 'Draft it for me', draftSub: 'AI reads what you tick and writes three options in third person',
    web: 'Website', noWeb: 'No website on the customer', old: 'Earlier text ad', noOld: 'No earlier text ad', add: '+ Add a source',
    addWords: 'Paste a post’s words, or anything else to use', addOk: 'Add these words', addPic: 'Add a screenshot', pasted: 'Pasted words', shot: 'Screenshot',
    go: 'Draft three options', more: 'Draft three more', busy: 'Drafting…', noteFirst: 'Or write it yourself below.', notePick: 'Pick one to start from, then change anything below.',
    use: 'Use this', inAd: 'In the ad', from: 'From',
    fieldsH: 'The text ad', title: 'Title', text: 'Blurb', meta: 'Meta line', metaSub: 'street and a detail', metaPh: 'Wyckoff Ave · Open until 10',
    titlePh: 'One line about the business', textPh: 'Two or three sentences, written about the business, not by it',
    pvH: 'In The Find · as readers see it', pvTitle: 'The title goes here', pvText: 'The blurb goes here: two or three sentences about the business.', pvMeta: 'Street · a detail', pvGo: 'Check them out →', pvPaid: 'Businesses in The Find paid to appear here.',
    checksH: 'Checks', ckTitle: 'Title {n} of {max} characters', ckTitle0: 'Title is empty', ckText: 'Blurb {n} of {max} characters', ckText0: 'Blurb is empty',
    ckThird: 'Written about the business, not by it', ckFirst: 'Reads as the business talking (we, our, us): rewrite in third person', ckMeta: 'Meta line has a street and a detail', ckMeta0: 'Meta line is empty or has no detail after the ·',
    draftDone: 'Kept in Ad Maker. It stays under In Ad Maker on the Task list until you save or discard it.',
    draftOpt: 'Stays in Ad Maker only, under In Ad Maker on the Task list. Nothing is saved to the site.'
  };
  var TXA_SYSTEM = 'You write short text ads for a local newsletter section called The Find. Each ad is written ABOUT the business in the third person (never "we", "our" or "us"), warm and specific, never hype. ' +
    'Use ONLY facts found in the sources given: never invent hours, prices, offers, dates or awards. Answer ONLY with JSON, no prose, no code fences.';   // HC-P-AMS6-8
  function textMode() { return S.shape === 'text'; }
  function txaInit() {
    var c = cust() || {};
    if (!S.txa || S.txa.custId !== c.id) S.txa = { custId: c.id, title: '', text: '', meta: '', base: { title: '', text: '', meta: '' }, useWeb: !!c.website, useOld: true, pasted: [], adding: false, opts: null, used: -1, seen: [], busy: false, err: '', webText: null, webErr: '' };
    S.canva = S.canva || {}; S.canva.txa = true;
  }
  function txaOld(cid) {   // the customer's newest text ad on ADS
    var rows = (S.ads || []).filter(function (it) { var fd = it.fieldData || {}; return adCustomerId(fd) === cid && adShapeOf(fd) === 'text' && !fd['house-kind']; })
      .sort(function (a, b) { return String(b.createdOn || '').localeCompare(String(a.createdOn || '')); });
    if (!rows.length) return null; var f = rows[0].fieldData || {}, plain = function (v) { return String(v || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); };
    return { name: f.name || '', title: plain(f['short-title']), text: plain(f['short-text']), meta: plain(f['txa-meta']), when: rows[0].createdOn || '' };
  }
  function txaN(s) { return String(s || '').length; }
  function txaLeft(n, max) { return n > max ? (n - max) + ' over \u00b7 cut to save' : (max - n) + ' left'; }   // v4.12.30: counts down
  function txaChecks() {
    var t = S.txa || {}, W2 = TXA_WORDS, nt = txaN(t.title), nx = txaN(t.text), third = !/\b(we|our|ours|us)\b/i.test(t.title + ' ' + t.text), m = String(t.meta || '').trim();
    return [
      { ok: nt > 0 && nt <= TXA.titleMax, text: nt ? fillW(W2.ckTitle, { n: nt, max: TXA.titleMax }) : W2.ckTitle0 },
      { ok: nx > 0 && nx <= TXA.textMax, text: nx ? fillW(W2.ckText, { n: nx, max: TXA.textMax }) : W2.ckText0 },
      { ok: third && nx > 0, text: third ? W2.ckThird : W2.ckFirst },
      { ok: /\S\s*·\s*\S/.test(m), soft: true, text: /\S\s*·\s*\S/.test(m) ? W2.ckMeta : W2.ckMeta0 }
    ];
  }
  function txaOk() { return txaChecks().every(function (k) { return k.ok || k.soft; }); }
  function txaChecksHTML() {
    return txaChecks().map(function (k) { return '<div class="am-txa-ck' + (k.ok ? ' ok' : k.soft ? ' soft' : ' bad') + '"><i>' + (k.ok ? '✓' : '!') + '</i><span>' + esc(k.text) + '</span></div>'; }).join('');
  }
  function txaCardHTML(t, biz, live) {   // v4.12.35: the Find card as readers see it; the Write preview (live ids) and the row thumbnail
    t = t || {}; var W2 = TXA_WORDS, id = function (k) { return live ? ' id="am-txa-pv' + k + '"' : ''; };
    return '<div class="am-txa-pv"><div class="eb">The Find</div><div class="row"><span class="dm" aria-hidden="true"></span><div class="bd">' +
      '<span class="biz">' + esc(biz || '') + '</span><b' + id('t') + '>' + esc(t.title || W2.pvTitle) + '</b><p' + id('x') + '>' + esc(t.text || W2.pvText) + '</p>' +
      '<span class="meta"' + id('m') + '>' + esc(t.meta || W2.pvMeta) + '</span><span class="go">' + W2.pvGo + '</span></div></div>' + (live ? '<div class="paid">' + W2.pvPaid + '</div>' : '') + '</div>';   // v4.12.36: the section's "paid to appear" line is not part of the ad, so the row picture leaves it out
  }
  function txaPreviewHTML() { var c = cust() || {}; return txaCardHTML(S.txa, c.name, true); }
  function vTxa() {
    txaInit();
    var t = S.txa, c = cust() || {}, W2 = TXA_WORDS, old = txaOld(c.id), chg = function (k) { return t[k] !== t.base[k]; }, anyChg = chg('title') || chg('text') || chg('meta');
    var src = function (on, act, label, off) { return '<button type="button" class="am-txa-src' + (on ? ' on' : '') + (off ? ' off' : '') + '"' + (off ? ' disabled' : ' data-act="' + act + '"') + '>' + esc(label) + '</button>'; };
    var pasted = t.pasted.map(function (p, i) { return '<span class="am-txa-src on">' + esc(p.kind === 'img' ? W2.shot + ' · ' + p.name : W2.pasted + ' · ' + p.text.slice(0, 28) + (p.text.length > 28 ? '…' : '')) + ' <button type="button" class="am-txa-x" data-act="txaUnpaste" data-v="' + i + '" aria-label="Remove">×</button></span>'; }).join('');
    var adder = t.adding ? '<div class="am-txa-add"><textarea class="am-inp am-txa-ta" id="am-txa-paste" rows="3" placeholder="' + esc(W2.addWords) + '"></textarea><div class="am-txa-addb">' +
      '<button type="button" class="am-btn2" data-act="txaPasteOk">' + W2.addOk + '</button><button type="button" class="am-btn2" data-act="txaPic">' + W2.addPic + '</button>' + revert('txaAddCancel') + '</div></div>' : '';
    var opts = t.opts ? '<div class="am-txa-opts">' + t.opts.map(function (o, i) { var on = t.used === i;
      return '<div class="am-txa-opt' + (on ? ' on' : '') + '"><b>' + esc(o.title) + '</b><p>' + esc(o.text) + '</p><span class="meta">' + esc(o.meta || '') + '</span>' + (txaN(o.title) > TXA.titleMax || txaN(o.text) > TXA.textMax ? '<span class="from am-over">' + (txaN(o.title) > TXA.titleMax ? 'Title ' + (txaN(o.title) - TXA.titleMax) + ' over. ' : '') + (txaN(o.text) > TXA.textMax ? 'Blurb ' + (txaN(o.text) - TXA.textMax) + ' over.' : '') + '</span>' : '') + '<span class="from">' + W2.from + ': ' + esc(o.from || '') + '</span>' +
        '<button type="button" class="am-btn2' + (on ? ' dark' : '') + '" data-act="txaUse" data-v="' + i + '">' + (on ? W2.inAd : W2.use) + '</button></div>'; }).join('') + '</div>' : '';
    var fld = function (k, label, count, max, ph, area) {
      return '<label class="am-txa-f"><span class="lbl"><span>' + label + '</span>' + (max ? '<span class="n' + (count > max ? ' am-over' : '') + '" id="am-txa-n-' + k + '">' + txaLeft(count, max) + '</span>' : '') + '</span>' +
        (area ? '<textarea class="am-inp am-txa-ta' + (chg(k) ? ' am-dirty' : '') + '" data-txa="' + k + '"' + (max ? ' maxlength="' + max + '"' : '') + ' rows="4" placeholder="' + esc(ph) + '">' + esc(t[k]) + '</textarea>'
              : '<input class="am-inp' + (chg(k) ? ' am-dirty' : '') + '" data-txa="' + k + '"' + (max ? ' maxlength="' + max + '"' : '') + ' placeholder="' + esc(ph) + '" value="' + esc(t[k]) + '">') + '</label>';
    };
    var P = t.print, pchip = P && P.img && P.run ? src(!!P.use, 'txaPrintT', PRINT_WORDS.chip + ' \u00b7 ' + printWhere(P.run, true)) : '';   // v4.12.51
    var mid = (S.req ? '<div class="am-startnote">' + esc(reqNote(S.req, 'text')) + '</div>' : '') + txaPrintHTML() + '<div class="am-card am-txa-draft"><div class="am-fch"><b>' + W2.draftH + '</b><span>' + W2.draftSub + '</span></div>' +
      '<div class="am-txa-srcs">' + pchip + src(t.useWeb && !!c.website, 'txaWeb', c.website ? W2.web + ' · ' + normWeb(c.website) : W2.noWeb, !c.website) +
        src(t.useOld && !!old, 'txaOldT', old ? W2.old + ' · ' + old.name : W2.noOld, !old) + pasted +
        (t.adding ? '' : '<button type="button" class="am-txa-src" data-act="txaAdd">' + W2.add + '</button>') + '</div>' + adder +
      '<div class="am-txa-go">' + btn('txaDraft', t.busy ? W2.busy : t.opts ? W2.more : W2.go, 'ai', !!t.busy) + '<span class="am-srcl">' + (t.opts ? W2.notePick : W2.noteFirst) + '</span></div>' +
      (t.err ? '<div class="am-err">' + esc(t.err) + '</div>' : '') + (t.webErr ? '<div class="am-srcl">' + esc(t.webErr) + '</div>' : '') + opts + '</div>' +
      '<div class="am-card am-txa-fields"><div class="am-fch"><b>' + W2.fieldsH + '</b><span></span>' + (anyChg ? revert('txaCancel') : '') + '</div>' +
        fld('title', W2.title, txaN(t.title), TXA.titleMax, W2.titlePh) + fld('text', W2.text, txaN(t.text), TXA.textMax, W2.textPh, true) +
        fld('meta', W2.meta + ' <i>· ' + W2.metaSub + '</i>', 0, 0, W2.metaPh) + '</div>' + clickCardHTML();
    var right = '<div class="am-txa-right"><div class="am-colh">' + W2.pvH + '</div>' + txaPreviewHTML() + '</div>';   // v4.12.32: checks and What happens are on the rail
    shell(mid, txaBar(), { right: right });
  }
  var TXA_JUMP = ['title', 'text', 'text', 'meta'];   // v4.12.32: each check's field, in txaChecks() order
  function txaBar() {   // v4.12.32: the text ad's rail — checks as the ring and what's left, What happens, Cancel changes, Save
    var t = S.txa || {}, cv = S.canva || {}, anyChg = ['title', 'text', 'meta'].some(function (q) { return t[q] !== (t.base || {})[q]; });
    var items = txaChecks().map(function (k, i) { return { label: k.text, ok: k.ok, soft: !!k.soft, act: 'txaJump', v: TXA_JUMP[i] }; });
    var save = cv.what ? btn('txaSave', (cv.what === 'send' ? SAVE_WORDS.pop.next : W.saveBtn), 'primary', !whatCanBut()) : btn('railWhat', W.saveBtn, 'primary');
    return barHTML(whatBarMsg(), save, { lead: ghost('back', W.back), ready: { items: items }, choice: whatChoice(), cancel: anyChg ? { label: TXA_WORDS.cancelAll, act: 'txaCancel' } : null });
  }
  function txaLive(k, v) {   // typing: the counters, the gold edge, the card and the checks change without a redraw (the caret stays)
    var t = S.txa; if (!t) return; t[k] = v;
    var root = document.getElementById(MOUNT_ID); if (!root) return;
    var f = root.querySelector('[data-txa="' + k + '"]'); if (f) f.classList.toggle('am-dirty', t[k] !== t.base[k]);
    var max = k === 'title' ? TXA.titleMax : k === 'text' ? TXA.textMax : 0, n = root.querySelector('#am-txa-n-' + k);
    if (n && max) { n.textContent = txaLeft(txaN(v), max); n.classList.toggle('am-over', txaN(v) > max); }
    var pv = root.querySelector(k === 'title' ? '#am-txa-pvt' : k === 'text' ? '#am-txa-pvx' : '#am-txa-pvm'); if (pv) pv.textContent = v || TXA_WORDS[k === 'title' ? 'pvTitle' : k === 'text' ? 'pvText' : 'pvMeta'];
    var rl = root.querySelector('.ix-save-rail'); if (rl) rl.outerHTML = txaBar();   // v4.12.32: the rail follows typing (ring, what's left, Cancel changes, Save)
    var hasRev = !!root.querySelector('.am-txa-fields [data-act="txaCancel"]'), anyChg = ['title', 'text', 'meta'].some(function (q) { return t[q] !== t.base[q]; });
    if (hasRev !== anyChg) setTimeout(function () { var a = document.activeElement, key = a && a.getAttribute && a.getAttribute('data-txa'), pos = a && a.selectionStart; render(); if (key) { var b = document.querySelector('#' + MOUNT_ID + ' [data-txa="' + key + '"]'); if (b) { b.focus(); try { b.setSelectionRange(pos, pos); } catch (e) {} } } }, 0);
  }
  function txaWebText() {   // the customer's website words, once per job
    var t = S.txa, c = cust() || {}, base = String(CFG().extractClientUrl || '').replace(/\/+$/, '');
    if (!t.useWeb || !c.website) return Promise.resolve('');
    if (t.webText != null) return Promise.resolve(t.webText);
    if (!base) { t.webErr = 'TA_CONFIG.extractClientUrl is missing, so the website could not be read.'; return Promise.resolve(''); }
    return fetchJson(base + '/page-text', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: c.website }) }).then(function (r) {
      if (!r.ok || !r.j || !r.j.ok) { t.webErr = 'The website could not be read: ' + ((r.j && r.j.error) || ('HTTP ' + r.status)) + (r.status === 404 || r.status === 400 && !(r.j && r.j.error) ? ' (extract-client needs v1.4.5 for /page-text)' : '') + '. The other sources are used.'; t.webText = ''; return ''; }
      t.webErr = ''; t.webText = [r.j.title, r.j.description, r.j.text].filter(Boolean).join('\n'); return t.webText;
    }, function (e) { t.webErr = 'The website could not be read: ' + ((e && e.message) || e) + '. The other sources are used.'; t.webText = ''; return ''; });
  }
  function txaDraft() {
    var t = S.txa, c = cust() || {}, cfg = CFG(); if (!t || t.busy) return;
    if (!cfg.anthropicProxy) { t.err = 'TA_CONFIG.anthropicProxy is missing on this page, so there is no one to ask.'; render(); return; }
    var old = t.useOld ? txaOld(c.id) : null;
    var P = t.print && t.print.use && t.print.img ? t.print : null;   // v4.12.51: the print ad as a source
    if (!(t.useWeb && c.website) && !old && !t.pasted.length && !P) { t.err = 'Tick or add at least one source, or write the ad yourself below.'; render(); return; }
    t.busy = true; t.err = ''; render();
    txaWebText().then(function (web) {
      var content = [], parts = ['Business: ' + (c.name || '') + (c.phone ? '\nPhone on record: ' + c.phone : '') + (c.website ? '\nWebsite on record: ' + c.website : '')];
      if (web) parts.push('SOURCE "website" (the business’s own website):\n' + web);
      if (old) parts.push('SOURCE "earlier text ad" (' + old.name + '):\nTitle: ' + old.title + '\nBlurb: ' + old.text + (old.meta ? '\nMeta: ' + old.meta : ''));
      t.pasted.forEach(function (p, i) { if (p.kind === 'text') parts.push('SOURCE "pasted words ' + (i + 1) + '" (pasted by the editor, often a recent social post):\n' + p.text); });
      if (P) { content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: P.img.split(',')[1] } }); parts.push('The first picture is the business\u2019s print ad (' + printWhere(P.run) + '). Use its words; name it "print ad" in from.'); }   // v4.12.51
      t.pasted.forEach(function (p) { if (p.kind === 'img') content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: p.data } }); });
      if (t.pasted.some(function (p) { return p.kind === 'img'; })) parts.push('The pictures above are screenshots the editor added (often recent social posts). Read their words; name them "screenshot" in from.');
      parts.push('Write ' + TXA.opts + ' clearly different text ads for The Find (different angles: what the business is, something timely from the sources, what locals like about it). Each: a title of at most ' + TXA.titleMax + ' characters; a blurb of at most ' + TXA.textMax +
        ' characters (two or three sentences, third person, about the business); a meta line "street · detail" (the street from the sources, and one short detail such as hours or a standing offer, only if found; if no detail is found give the street only; if no street is found leave it empty); and from: which sources you used, in a few words.' +
        (t.seen.length ? ' Do not repeat these titles or their angles: ' + JSON.stringify(t.seen.slice(-9)) + '.' : '') +
        ' Answer ONLY with JSON: {"options":[{"title":"","text":"","meta":"","from":""}]}');
      content.push({ type: 'text', text: parts.join('\n\n') });
      return fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: ASK_MODEL, max_tokens: 1500, system: TXA_SYSTEM, messages: [{ role: 'user', content: content }] }) });
    }).then(function (r) {
      if (!r.ok || !r.j) throw new Error('The Anthropic proxy answered HTTP ' + r.status + '.');
      var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), obj;
      try { obj = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('The answer could not be read. Try again.'); }
      var list = (obj.options || []).filter(function (o) { return o && o.title && o.text; }).slice(0, TXA.opts).map(function (o) { return { title: String(o.title).trim(), text: String(o.text).trim(), meta: String(o.meta || '').trim(), from: String(o.from || '').trim() }; });
      if (!list.length) throw new Error('No options came back. Try again, or add another source.');
      t.opts = list; t.used = -1; list.forEach(function (o) { t.seen.push(o.title); }); t.busy = false; render();
    }).catch(function (e) { t.busy = false; t.err = (e && e.message) || String(e); render(); });
  }
  // ── v4.12.51 · FROM THE PRINT AD (Ad Maker S7, Step 1) ─────────────────────────────────────────────────────
  // A text ad job reads its words from the customer's boxed print ad. The Allocator row behind a request is found by
  // the request id its task recorded (ix-print-ads v1.0.15 checks()); otherwise the customer's print ads on file are
  // offered. The state lives on S.txa.print (kept by autosave); what is running lives in PRINT_BUSY, so a job brought
  // back by a reload never shows a read that is not running.
  var PRINT_CUT_W = 1400;   // HC-P-AMS7-4
  var PRINT_BUSY = new WeakMap();
  var PRINT_WORDS = {   // HC-P-AMS7-3
    head: 'From the print ad', open: 'Open the page', chip: 'Print ad', finding: 'Finding the print ad behind this request…',
    cutting: 'Cutting the ad from the page…', reading: 'Reading the ad’s words…', readBtn: 'Read the print ad', againBtn: 'Read the print ad again', busyBtn: 'Reading…',
    ok: '✓ Read {when}. Title, Blurb and Meta line hold its words, written about the business and cut to the limits.',
    only: 'Only words found in the ad are used: no hours, prices or offers that are not printed there.',
    again: 'Replaces the three fields. Cancel changes empties them.', ready: 'Not read yet: the fields already hold words. Reading replaces them.',
    noLink: 'No print ad is linked to this request. ', pick: 'Pick one of {name}’s print ads on file to read its words, or skip this and draft below.',
    picked: 'A pick is read at once and fills the three fields.', cantOpen: 'The print ad for this request could not be opened: {msg}',
    cantRead: 'The print ad could not be read: {msg}', retry: 'Try again', noPic: 'No picture yet',
    other: 'Or pick another of {name}’s print ads on file:', noProxy: 'TA_CONFIG.anthropicProxy is missing on this page, so the ad cannot be read.'
  };
  var TXA_PRINT_ASK = 'The picture is this business’s print ad from a local magazine. Write ONE text ad for The Find from the words in the ad. ' +
    'A title of at most {tmax} characters; a blurb of at most {xmax} characters (two or three sentences, third person, about the business, keeping the ad’s own facts and any offer it prints); ' +
    'a meta line "street · detail" (the street printed in the ad, and one short detail printed in it such as hours or a standing offer; the street only if there is no detail; empty if no street is printed). ' +
    'Use only what is printed in the ad. If the ad’s words cannot be read, answer {"read":false}. Answer ONLY with JSON: {"read":true,"title":"","text":"","meta":""}';   // HC-P-AMS7-4
  function printRun(r) { return r ? { pdfUrl: r.pdfUrl || '', pdfPage: r.pdfPage || r.page || 1, page: r.page || r.pdfPage || '', box: r.box || null, size: r.size || '', issue: r.issueName || r.issueKey || r.issue || '' } : null; }
  function printWhere(r, short) { if (!r) return ''; var sz = PRINT_W.size[String(r.size || '').toLowerCase()] || ''; return (r.issue || 'Print issue') + (r.page ? (short ? ' p. ' : ' · page ') + r.page : '') + (!short && sz ? ' · ' + sz : ''); }
  function adsTextJob(c, v, rq, kind) {   // the board's Make text ad / Edit in Ad Maker on a text ad: a job straight on Write
    var it = { kind: 'needed', id: (kind === 'finish' ? 'saved-' : 'board-') + c.id + '-text-' + (v ? v.id : 'new'), custId: c.id, shape: 'text', title: c.name, what: shapeLabel('text'), m: kind === 'make' ? 'From the Ads board' : kind === 'finish' ? SAVED_WORDS.tab : 'Edit in Ad Maker', q: '', coming: false };   // v4.12.74: finish
    openJob(it, function () {
      S.shape = 'text'; S.shapeLock = 'text'; S.startNote = '';
      if (rq) S.req = rq;
      txaInit();
      var w = v ? txaWordsOf(v.id) : null;
      if (w) { S.txa.title = w.title; S.txa.text = w.text; S.txa.meta = w.meta; S.txa.base = { title: w.title, text: w.text, meta: w.meta }; }
      if (kind === 'finish' && v) { var nm0 = adNameNow(v.id, v.name), no0 = jobNoOfName(nm0); S.txa.existing = { id: v.id, name: nm0 }; S.jobNos = S.jobNos || {}; if (no0) S.jobNos.text = no0; }   // v4.12.74: a saved text ad, sent as saved
      S.txa.print = { reqId: rq ? rq.id : '', state: 'find', run: null, img: '', tiles: null, err: '', use: true, at: '' };
      S.screen = 'txa'; render(); txaPrintFind();
    });
  }
  function txaWordsOf(adId) {   // a saved text ad's words, from the page's copy of the ADS row
    var it = (S.ads || []).filter(function (x) { return x.id === adId; })[0], f = it ? it.fieldData || {} : null, plain = function (v) { return String(v || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); };
    return f ? { title: plain(f['short-title']), text: plain(f['short-text']), meta: plain(f['txa-meta']) } : null;
  }
  function txaPrintFind() {
    var t = S.txa, P = t && t.print; if (!P || PRINT_BUSY.get(P)) return;
    if (!window.IxPrintAds || !IxPrintAds.checks || !IxPrintAds.cut) { P.state = 'hidden'; render(); return; }   // ix-print-ads v1.0.15 is not on the page
    var cid = S.custId, job = S; PRINT_BUSY.set(P, 'find'); P.state = 'find'; P.err = ''; render();
    (P.reqId ? IxPrintAds.checks().then(function (rows) { return (rows || []).filter(function (r) { return r.task && (r.task.requestIds || []).indexOf(P.reqId) > -1 && r.box && r.pdfUrl; })[0] || null; }) : Promise.resolve(null))
      .then(function (row) {
        if (row) { PRINT_BUSY.delete(P); P.run = printRun(row); withS(job, function () { txaPrintCut(true); }); return; }
        withS(job, function () { txaPrintTiles(cid, function (n) { PRINT_BUSY.delete(P); P.state = n ? 'pick' : 'hidden'; }); });   // still busy until the tiles answer
      })
      .catch(function (e) { PRINT_BUSY.delete(P); P.state = 'err'; P.err = fillW(PRINT_WORDS.cantOpen, { msg: (e && e.message) || String(e) }); withS(job, function () { txaPrintTiles(cid); }); render(); });
  }
  function txaPrintTiles(cid, then) {   // the customer's print ads on file, each with a boxed page
    var P = S.txa && S.txa.print; if (!P) return;
    IxPrintAds.tilesFor(cid).then(function (ts) {
      P.tiles = (ts || []).map(function (x) { var r = (x.runs || []).filter(function (q) { return q.pdfUrl && q.box; })[0]; return r ? { id: x.id, run: printRun(r), thumb: '' } : null; })
        .filter(function (x) { return x && !(P.run && x.run.pdfUrl === P.run.pdfUrl && x.run.pdfPage === P.run.pdfPage && JSON.stringify(x.run.box) === JSON.stringify(P.run.box)); });
      if (then) then(P.tiles.length);
      P.tiles.forEach(function (x) { IxPrintAds.thumb({ runs: [x.run] }, 224).then(function (u) { x.thumb = u; render(); }, function () { x.thumb = 'err'; render(); }); });
      render();
    }, function () { P.tiles = []; if (then) then(0); render(); });
  }
  function txaPrintCut(thenRead) {
    var t = S.txa, P = t && t.print; if (!P || !P.run || PRINT_BUSY.get(P)) return;
    var cid = S.custId, job = S; PRINT_BUSY.set(P, 'cut'); P.state = 'cut'; P.err = ''; render();
    IxPrintAds.cut(P.run, PRINT_CUT_W).then(function (img) {
      PRINT_BUSY.delete(P); P.img = img;
      var has = !!(t.title || t.text || t.meta);
      if (thenRead && !has) { withS(job, txaPrintRead); return; }
      P.state = 'ready'; render();
    }, function (e) { PRINT_BUSY.delete(P); P.state = 'err'; P.err = fillW(PRINT_WORDS.cantOpen, { msg: (e && e.message) || String(e) }); P.img = ''; if (!P.tiles) withS(job, function () { txaPrintTiles(cid); }); render(); });
  }
  function txaPrintPick(i) {
    var P = S.txa && S.txa.print, x = P && P.tiles && P.tiles[i]; if (!x || PRINT_BUSY.get(P)) return;
    P.run = x.run; P.img = ''; P.tiles = P.tiles.filter(function (q, k) { return k !== i; });
    var t = S.txa; t.title = ''; t.text = ''; t.meta = '';   // a pick fills the three fields from that ad
    txaPrintCut(true);
  }
  function txaPrintAsk(c, img, strict) {
    var cfg = CFG(), ask = fillW(TXA_PRINT_ASK, { tmax: TXA.titleMax, xmax: TXA.textMax }) + (strict ? ' Your last answer was too long: count the characters; the title must be at most ' + TXA.titleMax + ' and the blurb at most ' + TXA.textMax + '.' : '');
    var who = 'Business: ' + (c.name || '') + (c.phone ? '\nPhone on record: ' + c.phone : '') + (c.website ? '\nWebsite on record: ' + c.website : '');
    return fetchJson(cfg.anthropicProxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: ASK_MODEL, max_tokens: 800, system: TXA_SYSTEM,
      messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img.split(',')[1] } }, { type: 'text', text: who + '\n\n' + ask }] }] }) }).then(function (r) {
      if (!r.ok || !r.j) throw new Error('the Anthropic proxy answered HTTP ' + r.status);
      var txt = (r.j.content || []).map(function (q) { return q.type === 'text' ? q.text : ''; }).join('').replace(/```json|```/g, '').trim(), o;
      try { o = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)); } catch (e) { throw new Error('the answer could not be read'); }
      if (!o || o.read === false || !o.title || !o.text) throw new Error('its words could not be made out in the picture');
      return { title: String(o.title).trim(), text: String(o.text).trim(), meta: String(o.meta || '').trim() };
    });
  }
  function txaPrintRead() {
    var t = S.txa, P = t && t.print, c = cust() || {}; if (!P || !P.run || PRINT_BUSY.get(P)) return;
    if (!P.img) { txaPrintCut(true); return; }
    if (!CFG().anthropicProxy) { P.state = 'err'; P.err = PRINT_WORDS.noProxy; render(); return; }
    var job = S; PRINT_BUSY.set(P, 'read'); P.state = 'read'; P.err = ''; render();
    var over = function (o) { return o.title.length > TXA.titleMax || o.text.length > TXA.textMax; };
    txaPrintAsk(c, P.img, false).then(function (o) { return over(o) ? txaPrintAsk(c, P.img, true) : o; }).then(function (o) {
      PRINT_BUSY.delete(P); P.state = 'ok'; P.at = new Date().toISOString();
      t.title = o.title; t.text = o.text; t.meta = o.meta; t.used = -1; P.use = true;
      render(); withS(job, asSchedule);
    }, function (e) { PRINT_BUSY.delete(P); P.state = 'err'; P.err = fillW(PRINT_WORDS.cantRead, { msg: (e && e.message) || String(e) }); render(); });
  }
  function txaPrintHTML() {
    var P = S.txa && S.txa.print, PW = PRINT_WORDS, c = cust() || {}; if (!P || P.state === 'hidden') return '';
    var busy = PRINT_BUSY.get(P);
    if (!busy && (P.state === 'find' || P.state === 'cut' || P.state === 'read')) { setTimeout(function () { if (P.state === 'find') txaPrintFind(); else if (P.run) { P.state = P.img ? 'ready' : 'cut'; if (P.img) render(); else txaPrintCut(false); } }, 0); }   // brought back by autosave: start again
    var pick = function () { return (P.tiles || []).length ? '<div class="am-strip am-txa-ptiles">' + P.tiles.map(function (x, i) {
      return '<button type="button" class="am-st" data-act="txaPrintPick" data-v="' + i + '"' + (busy ? ' disabled' : '') + '><span class="ck"></span><span class="bx">' + (x.thumb && x.thumb.indexOf('data:') === 0 ? '<img src="' + x.thumb + '" alt="">' : '<i></i>') + '</span><b>' + esc(x.run.issue || 'Print ad') + '</b><small>' + esc((x.run.page ? 'p. ' + x.run.page + ' · ' : '') + 'cut on file') + '</small></button>'; }).join('') + '</div>' : ''; };
    if (P.state === 'pick' || (!P.run && P.state !== 'find')) {
      if (!(P.tiles || []).length) return P.state === 'err' ? '<div class="am-card am-txa-print"><div class="am-txa-pbd"><div class="am-fch"><b>' + PW.head + '</b></div><div class="am-err">' + esc(P.err) + '</div></div></div>' : '';
      return '<div class="am-card am-txa-print am-txa-pcol"><div class="am-fch"><b>' + PW.head + '</b></div>' + (P.err ? '<div class="am-err">' + esc(P.err) + '</div>' : '') +
        '<div class="am-srcl">' + esc((P.reqId ? PW.noLink : '') + fillW(PW.pick, { name: c.name || 'the customer' })) + '</div>' + pick() + '<div class="am-srcl">' + PW.picked + '</div></div>';
    }
    var pic = P.img ? '<img src="' + P.img + '" alt="' + esc(PW.head) + '">' : '<span class="am-srcl">' + esc(P.state === 'find' ? PW.finding : P.state === 'cut' ? PW.cutting : PW.noPic) + '</span>';
    var line = '', go = '';
    if (P.state === 'find') line = '<div class="am-srcl">' + PW.finding + '</div>';
    else if (P.state === 'cut') line = '<div class="am-srcl">' + PW.cutting + '</div>';
    else if (P.state === 'read') { line = '<div class="am-srcl">' + PW.reading + '</div>'; go = btn('txaPrintRead', PW.busyBtn, 'ai', true); }
    else if (P.state === 'ok') { line = '<div class="am-txa-pok">' + esc(fillW(PW.ok, { when: P.at ? new Date(P.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '' })) + '</div><div class="am-srcl">' + PW.only + '</div>'; go = btn('txaPrintRead', PW.againBtn, 'ai') + '<span class="am-srcl">' + PW.again + '</span>'; }
    else if (P.state === 'ready') { line = '<div class="am-srcl">' + PW.ready + '</div><div class="am-srcl">' + PW.only + '</div>'; go = btn('txaPrintRead', PW.readBtn, 'ai'); }
    else if (P.state === 'err') { line = '<div class="am-err">' + esc(P.err) + '</div>'; go = P.img ? btn('txaPrintRead', PW.retry, 'ai') : btn('txaPrintRetry', PW.retry, 'secondary'); }
    var others = P.state === 'err' && (P.tiles || []).length ? '<div class="am-srcl">' + esc(fillW(PW.other, { name: c.name || 'the customer' })) + '</div>' + pick() : '';
    return '<div class="am-card am-txa-print"><div class="am-txa-pimg">' + pic + '</div><div class="am-txa-pbd"><div class="am-fch"><b>' + PW.head + '</b><span></span>' + (P.run && P.run.pdfUrl ? '<button type="button" class="am-ghost" data-act="txaPrintOpen">' + PW.open + '</button>' : '') + '</div>' +
      (P.run ? '<div class="am-srcl">' + esc(printWhere(P.run)) + '</div>' : '') + line + others + (go ? '<div class="am-txa-pgo">' + go + '</div>' : '') + '</div></div>';
  }
  function txaAddPic() {
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none';
    f.addEventListener('change', function () { var fl = f.files && f.files[0]; f.remove(); if (!fl) return;
      fileToCanvas(fl).then(function (cv) { var sc = scaled(cv, TXA.imgMax); S.txa.pasted.push({ kind: 'img', name: fl.name || 'screenshot', data: sc.toDataURL('image/jpeg', 0.85).split(',')[1] }); S.txa.adding = false; render(); })
        .catch(function (e) { toast((e && e.message) || 'The picture could not be used.', 'err'); }); });
    document.body.appendChild(f); f.click();
  }
  function txaKeepDraft() { asSchedule(); toast(TXA_WORDS.draftDone, 'ok'); A.tab = 'all'; A.page = 'tabs'; adsRender(); if (window.IxAdsTab) IxAdsTab.refresh(); }
  function txaSave() {
    var c = cust(), cfg = CFG(), cv = S.canva || {}, t = S.txa, sh = 'text';
    if (cv.what && whatCanBut() && cv.what !== 'draft' && !S.click && !(t && t.existing)) { clickNudge(); return; }   // v4.12.76
    if (!cv.what || !whatCan() || !t) return;
    if (cv.what !== 'draft' && !t.existing && !jobNoOf(S, sh)) { jobNoGet(sh).then(txaSave, function (e) { toast(fillW(JOB_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); }); return; }   // v4.12.63
    var what = cv.what, pub = pagePublisher(), low = 'text ad';
    if (what === 'draft') { txaKeepDraft(); return; }
    if (!pub) { toast('This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub), so ix-sales cannot be asked.', 'err'); return; }
    if (!cfg.makeCreateAssets) { toast('TA_CONFIG.makeCreateAssets is missing.', 'err'); return; }
    var pend = optId(SHAPE_SLUG.text.approval, APPROVAL_WORDS.pending), addT = optId('add-type', 'Text Ad');
    if (!pend) { toast('The ADS collection has no "' + APPROVAL_WORDS.pending + '" choice on ' + SHAPE_SLUG.text.approval + ', so nothing was saved.', 'err'); return; }
    if (!addT) { toast('The ADS add-type field has no "Text Ad" choice, so nothing was saved.', 'err'); return; }
    if (what === 'send' && !cv.mailWords) { mailOpen(); return; }
    var words = what === 'send' ? cv.mailWords : null, toName = words ? mailToName(words) : ''; cv.mailWords = null;
    S.screen = 'save'; S.saving = { from: 'txa', steps: [], rows: [], done: false, err: '', head: (t.existing ? SAVE_WORDS.head2Saved : SAVE_WORDS.head2)[what], outcome: what, was: !!t.existing };   // v4.12.74 render();
    var ex = t.existing || null, same = ex && t.title.trim() === (t.base.title || '').trim() && t.text.trim() === (t.base.text || '').trim() && t.meta.trim() === (t.base.meta || '').trim();   // v4.12.74
    var name = ex ? ex.name : adName(c, sh), row = null;   // v4.12.63
    if (ex) S.saving.was = true;
    var fields = { adName: name, customerId: c.id, customerName: c.name, addType: addT, textAdTitle: t.title.trim(), textAdText: t.text.trim(), txaMeta: t.meta.trim(), textAdApproval: pend,
      redirectLink: S.click ? clickSafe(S.click.url) : '', clickKind: S.click ? S.click.kind : '' };
    var chain = ex ? (same ? Promise.resolve().then(function () { row = { name: name, id: ex.id, shape: sh, text: { title: fields.textAdTitle, body: fields.textAdText, meta: fields.txaMeta } }; S.saving.rows.push(row); })
      : run(step(fillW(SAVED_WORDS.txaUpd, { name: name }), 'Scenario G · updateAd'), fetchJson(cfg.makeStudio, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'updateAd', titleSlug: cfg.titleSlug, adItemId: ex.id, source: 'ta-admaker-v' + VERSION, fieldData: Object.assign({ textAdTitle: fields.textAdTitle, textAdText: fields.textAdText, txaMeta: fields.txaMeta, textAdApproval: pend }, S.click ? { redirectLink: fields.redirectLink } : {}) }) })   // v4.12.76: the saved link stays unless a new one is picked
        .then(function (res) {
          if (!res.ok || !res.j || res.j.ok !== true) throw new Error('Scenario G did not confirm the update.' + said(res));
          var e = res.j.fieldData || {}, miss = [];
          if (String(e['short-title'] || '').trim() !== fields.textAdTitle) miss.push('short-title');
          if (String(e['short-text'] || '').replace(/<[^>]+>/g, '').trim() !== fields.textAdText.replace(/\s+/g, ' ').trim() && String(e['short-text'] || '').trim() !== fields.textAdText) miss.push('short-text');
          if (fields.txaMeta && String(e['txa-meta'] || '').trim() !== fields.txaMeta) miss.push('txa-meta');
          if (miss.length) throw new Error(fillW(SAVED_WORDS.txaUpdFail, { f: miss.join(', ') }));
          row = { name: name, id: ex.id, shape: sh, text: { title: fields.textAdTitle, body: fields.textAdText, meta: fields.txaMeta } }; S.saving.rows.push(row); })))   // v4.12.74: changed words go into the same row
      : run(step('Text ad · ' + name + ': ADS row', 'Scenario 104'),
      fetchJson(cfg.makeCreateAssets, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assetType: 'ad', titleSlug: cfg.titleSlug, taItemId: cfg.taItemId, fields: fields, source: 'ta-admaker-v' + VERSION }) })
        .then(function (r) {
          if (!r.ok || !r.j || r.j.ok !== true) throw new Error('Scenario 104 did not confirm the ADS row.' + said(r));
          var e = r.j.fieldData || null, miss = [], id = r.j.adId || r.j.itemId || '';
          if (!e) throw new Error('Scenario 104 echoed no fieldData, so the row cannot be checked.');
          if (String(e['short-title'] || '').trim() !== fields.textAdTitle) miss.push('short-title');
          if (String(e['short-text'] || '').replace(/<[^>]+>/g, '').trim() !== fields.textAdText.replace(/\s+/g, ' ').trim() && String(e['short-text'] || '').trim() !== fields.textAdText) miss.push('short-text');
          if (fields.txaMeta && String(e['txa-meta'] || '').trim() !== fields.txaMeta) miss.push('txa-meta');
          if (String(e[SHAPE_SLUG.text.approval] || '') !== pend) miss.push(SHAPE_SLUG.text.approval);
          if (String(e['add-type'] || '') !== addT) miss.push('add-type');   // v4.12.31
          if (miss.length) throw new Error('The row was created but Webflow did not keep ' + miss.join(', ') + '. Check Scenario 104 v3.21 is imported (it maps those fields).');
          if (!id) throw new Error('Scenario 104 created the row but answered no id, so it cannot be sent or approved from here. It is saved as ' + APPROVAL_WORDS.pending + '; use its card on the Task list.');
          row = { name: name, id: id, shape: sh, text: { title: fields.textAdTitle, body: fields.textAdText, meta: fields.txaMeta } }; S.saving.rows.push(row);
        }));
    if (what === 'send') chain = chain.then(function () {
      return run(step(fillW(SAVE_WORDS.step.send, { to: toName }), 'ix-sales · Resend'), salesCall('/ads/send-approval', mailBody({ publisher: pub, items: [{ adId: row.id, shape: sh }], to: words.to || 'publisher' }, words), 'Emailing the review link'))
        .then(function (j) { row.outcome = 'sent'; row.sentTo = (j.test ? '' : (j.sentToName ? j.sentToName + ' · ' : '')) + j.sentTo; row.sentTest = !!j.test; row.link = j.link || ''; row.days = A.linkDays || 14; });
    });
    if (what === 'current' || what === 'hold') chain = chain.then(function () {
      return run(step(fillW(SAVE_WORDS.step[what], { shape: low }), 'ix-sales · Scenario G' + (what === 'current' ? ' · 114' : '')), salesCall('/ads/' + encodeURIComponent(row.id) + '/decide', { publisher: pub, shape: sh, action: what === 'current' ? 'approve-current' : 'approve-hold', as: 'inbxify' }, 'Approving ' + name))
        .then(function (j) { if ((j.unconfirmed || []).length) throw new Error('ix-sales answered, but Webflow did not confirm ' + j.unconfirmed.join(', ') + '. Open the customer on the Task list and check the text ad.'); row.outcome = what; row.current = what === 'current'; });
    });
    chain = chain.then(function () {   // the saved ad answers the publisher's open requests for a text ad
      var list = openReqsFor(c.id, sh), who = (A.contact && A.contact.person) || 'the publisher', p = Promise.resolve();
      list.forEach(function (r) { p = p.then(function () { return run(step(fillW(REQ_WORDS.step, { who: who, shape: low }), 'ix-sales'), salesCall('/ads/request/' + encodeURIComponent(r.id) + '/done', { adIds: [row.id] }, 'Closing the request'))
        .catch(function (e) { throw new Error(fillW(REQ_WORDS.fail, { msg: (e && e.message) || String(e) })); }); }); });
      return p.then(function () { if (list.length) S.req = null; });
    });
    var me = S;   // v4.13.0: the job record follows the Save
    chain.then(function () { S.saving.done = true; linkMedia(S.saving.rows); render(); jrAfterSave(me, sh, { rows: S.saving.rows, what: what, ex: false, multi: false }); return loadAds(); }).then(function () { render(); if (window.IxAdsTab) IxAdsTab.refresh(); })
      .catch(function (e) { S.saving.err = (e && e.message) || String(e); render(); if (S.saving.rows.length) { loadAds().then(render); if (window.IxAdsTab) IxAdsTab.refresh(); } });
  }
  // Edit in Canva again: a saved version whose recipe is a canva recipe opens its design with a fresh job (shape carried, so the export is at 2×).
  // v4.11.3: an approved version is frozen, so ix-canva copies it and the work goes on in the copy; a version that is not approved is fixed in its own row.
  // v4.12.62 · SR-15 shape bundles: the shape the title pairs with this one, if the customer has none running
  function nextShapeFor(sh, custId) {
    var all = A.bundles && A.bundles[CFG().taItemId], pairs = Array.isArray(all) ? all : [['banner', 'sidebar']];   // no answer yet (ix-sales before v1.3.34): the platform default
    var p = pairs.filter(function (x) { return x[0] === sh && (x[1] === 'banner' || x[1] === 'sidebar'); })[0]; if (!p) return '';
    var c = (A.draftCusts || []).filter(function (x) { return x.id === custId; })[0], s2 = c && c.shapes && c.shapes[p[1]];
    return s2 && s2.current ? '' : p[1];
  }
  // v4.12.62 · the finish moment (ix-celebrate): words from what the Save did
  function cheer(sv) {
    if (!window.IxCelebrate) return;
    var c = cust() || {}, rows = sv.rows || [], low = shapeLabel(S.shape).toLowerCase(), n = rows.length;
    var title = n > 1 ? n + ' ' + low + ' proofs saved' : shapeLabel(S.shape) + ' saved';
    var did = { send: 'sent for approval', sent: 'sent for approval', current: 'approved and running', hold: 'approved for future use' }[sv.outcome] || 'saved';
    try { IxCelebrate.play({ title: title, sub: (c.name ? c.name + ' · ' : '') + did }); } catch (e) {}
  }
  function approvedWord(x) { return String(x || '').toLowerCase() === APPROVAL_WORDS.approved.toLowerCase(); }
  function versionApproved(v, sh) { return !!v && (approvedWord(v.approval) || approvedWord(v[sh + 'Approval']) || v.state === 'current' || v.state === 'ready' || v.state === 'earlier'); }
  function canvaEditAgain(v, rec, o) {
    var c = cust(), cv = S.canva || (S.canva = {}); if (cv.busy) return;
    o = o || {};
    var tab = o.noTab ? null : (o.tab || canvaBlankTab());   // v4.11.2 · v4.12.87: a tab opened on the click
    cv.busy = true; cv.err = ''; cv.existing = null; cv.what = null; cv.fromVersion = null; cv.copyNote = ''; cv.backNote = o.note || ''; cv.quiet = !!o.noTab; cv.resumed = !!o.noTab;   // v4.12.71 · v4.12.87: resumed shows the reminder on Check: Finish this ad is no trip to Canva
    var me = S; S.mode = 'canva'; S.shape = rec.shape || S.shape || 'banner'; S.screen = 'canva'; render();
    var cpy = ((A.drafts && A.drafts.list) || []).filter(function (x) { return x.copiedFrom && x.copiedFrom === rec.designId; })[0];   // v4.12.101: a copy of this approved ad is already in Canva: open it again, make no other
    if (cpy) rec = Object.assign({}, rec, { designId: cpy.designId, jobNo: cpy.jobNo || rec.jobNo });
    var dr = ((A.drafts && A.drafts.list) || []).filter(function (x) { return x.designId === rec.designId; })[0] || {};   // v4.12.70: the In Canva record knows the design's number
    var frozen = versionApproved(v, S.shape), had = frozen ? '' : (rec.jobNo || jobNoOfName(v && adNameNow(v.id, v.name)) || jobNoOfName(rec.title) || dr.jobNo || jobNoOfName(dr.title));   // v4.12.63: a fix keeps its number; an approved ad's copy is a new job
    S.jobNos = S.jobNos || {}; if (had) S.jobNos[S.shape] = had;
    (had ? Promise.resolve(had) : jobNoGet(S.shape)).then(function (no) {
      return canvaApi('/job/from-design', { method: 'POST', body: { designId: rec.designId, shape: S.shape, customer: { id: c.id, name: c.name }, taUrl: location.origin + location.pathname + '#ads', copy: frozen, jobNo: no } }); })
      .then(function (j) { if (j.job && JOB_RE.test(j.job.jobNo || '')) { me.jobNos = me.jobNos || {}; me.jobNos[me.shape] = j.job.jobNo; }   // v4.12.70: ix-canva answers the number the design carries
        cv.busy = false; cv.job = j.job; cv.editUrl = j.editUrl; cv.img = null; cv.blob = null; cv.pages = null; cv.seenExport = null; cv.copied = !!j.copied;
        cv.fromVersion = (v && v.id && (!j.copied || !frozen)) ? { id: v.id, name: v.name || '', shape: S.shape } : null;   // v4.12.60: a copy made for a sister page's approval still fixes this one
        cv.fixPage = cv.fromVersion ? (+rec.page || 1) : 0;   // v4.12.56: a fix uses the proof's own page
        cv.copyNote = j.copied ? (frozen || !cv.fromVersion ? SAVE_WORDS.copy : fillW(SAVE_WORDS.copySister, { name: cv.fromVersion.name })) : '';   // v4.12.61: a line on Canva and Check, not a toast
        render();
        if (o.noTab) { canvaFetch(); return; }   // Finish this ad: bring the picture back without opening Canva
        jrDesign(me, me.shape, j.job && j.job.designId);   // v4.13.0: opened again for work: in Canva on the job record
        canvaPointTab(tab, j.editUrl); canvaPollStart(); })
      .catch(function (e) { if (tab) try { tab.close(); } catch (x) {} cv.busy = false; cv.err = e.message; render(); });
  }

  // ══════════════════════════════════════════════════════════════
  //  v4.11.0 · THE T-A ADS RAIL TAB (seed rulings 1-8, 14 Nov; mockup Main.dc.html)
  //  #ta-ads-mount holds: header (Ads · ⓘ · + New ad), the strip (All ads · Ad Maker · Ad form · four idea tabs),
  //  and the panes. All ads is ix-ads-board (side inbxify); Ad Maker is this file's own mount; Ad form opens the
  //  Asset Form; the idea tabs say what they are for. "+ New ad" shows the tile page.
  // ══════════════════════════════════════════════════════════════
  var ADS_MOUNT_ID = 'ta-ads-mount';
  var ADS_TABS = [   // HC-P-AMA1-1 · key, label, works
    ['all', 'Task list', true], ['advs', 'Advertisers', true], ['maker', 'Ad Maker', true], ['form', 'Ad form', true],   // v4.12.3: Task list, Advertisers (v4.12.4: Ad form restored)
    ['upload', 'Upload a file', false], ['paste', 'Paste ad copy', false], ['intake', 'Already in Intake', false], ['print', 'From a print issue', false]
  ];
  var ADS_IDEAS = {   // HC-P-AMA1-2 · the idea pages: purpose, decided, open questions
    upload: { t: 'Upload a file', p: 'A finished ad the advertiser sent (PNG, JPG or PDF) goes straight onto an ADS row as a version, no redesign.', d: ['Ad Maker already reads a dropped file; this tab would skip Read and save the picture as it is.', 'Any shape; the shape is guessed from the proportions and confirmed.'], o: ['Does a file saved as-is still get the Check step?', 'Who approves: straight to Pending for the publisher, or inbxify first?'] },
    paste: { t: 'Paste ad copy', p: 'Words only (an email from the advertiser, a flyer’s text): the copy becomes the words list and the pieces come from the customer record, then Design in Canva.', d: ['Scratch in Ad Maker is the nearest thing today: it types the wording with no source ad.'], o: ['Should pasted copy be read by the Worker for slots (headline, phone) or typed into the slots by hand?'] },
    intake: { t: 'Already in Intake', p: 'Ads found when a print issue was taken in (Print Ads as Input) wait here, by customer, ready to open in Ad Maker.', d: ['The Start screen’s Print issue chip now lists the customer’s print ads found at intake (v4.12.43); this tab would gather them across customers.'], o: ['Where do the found ads live: ALLOCATIONS rows, MEDIA rows, or a D1 table on ix-content?'] },
    print: { t: 'From a print issue', p: 'Pick a page of an uploaded print issue, box the ad, and it opens in Ad Maker: the same as dropping a PDF, but from the issue already on file.', d: ['Built (v4.12.43): Ad Maker → Start → From what → Print issue. It lists the issues taken in on the Print Issues tab with their PDF, the customer’s own print ads first; a click opens the page to box the ad.'], o: [] }
  };
  var ADS_TILES = [   // HC-P-AMA1-3 · the "+ New ad" tile page
    { k: 'maker', icon: 'maker', t: 'Ad Maker', s: 'Read an old ad, a file or a saved version; lay it out in Canva or pick a concept; check and save.', works: true },
    { k: 'form', icon: 'form', t: 'Ad form', s: 'Type the ADS row by hand: name, customer, pictures already hosted, links.', works: true },
    { k: 'upload', icon: 'upload', t: 'Upload a file', s: 'A finished ad from the advertiser, saved as it is.', works: false },
    { k: 'paste', icon: 'paste', t: 'Paste ad copy', s: 'Words from an email or flyer become the ad’s wording.', works: false },
    { k: 'intake', icon: 'intake', t: 'Already in Intake', s: 'Ads found when a print issue was taken in.', works: false },
    { k: 'print', icon: 'print', t: 'From a print issue', s: 'Box an ad on a page of an issue already on file.', works: false }
  ];
  var ADS_ICONS = {
    maker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/></svg>',
    paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 12h6M9 16h4"/></svg>',
    intake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v13H3z"/><path d="M3 7l3-4h12l3 4"/><path d="M9 12h6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>'
  };
  var ADS_W = { title: 'Ads', newAd: '+ New ad', allAds: 'Task list', idea: 'Idea · not built', works: 'Works today', notBuilt: 'Not built · thinking only', purpose: 'Purpose', decided: 'Decided so far', open: 'Open questions',
    formLine: 'Type an ADS row by hand: the name, the customer, pictures already hosted, the click link. The same form the Articles, Events and Real Estate tabs use.', formBtn: 'Open the ad form', formMissing: 'The Asset Form (ta-asf) is not on this page.' };
  var A = { drPng: {}, drPngBusy: {}, drPngFail: {}, tab: 'all', page: 'tabs', board: null, mounted: false, pubId: '', pubName: '', contact: null, you: null, linkDays: 14, drafts: { list: null, err: '', loading: false, ask: '', busy: '' } };
  function adsEl() { return document.getElementById(ADS_MOUNT_ID); }
  function adsBadge() {
    if (!(window.IxInfo && IxInfo.badge)) return '';
    return IxInfo.badge(adsInfo());
  }
  function adsInfo() {   // v4.11.8: the ⓘ payload, shared by the old head and the title row
    return ({ file: FILE, version: VERSION, title: ADS_W.title,
      blurb: 'The Ads rail tab. Task list: every ad job of the publisher in four stages (Not started; In progress, with designs still in Canva; With the publisher, waiting; From the publisher, to do); a row opens that customer’s cards under it. Advertisers: the clients with an ad, ad space sold or an ad request, with what runs for each shape. Then Ad Maker (Design in Canva or concepts), the ad form, and four idea tabs. Make sidebar / Make banner opens an Ad Maker job on that customer’s own ads.',
      scenarios: [
        { name: 'Worker — ix-sales', note: 'GET /ads?publisher= (every customer, versions, states, brand, contact); POST /ads/<id>/decide as inbxify (Approve and make current / hold: Scenario G, then 114, logged); POST /ads/send-approval (the review link by email, through ix-members and Resend); POST /ads/delete (a true delete: the ADS row, its MEDIA row, its Uploadcare file, its open links)' },
        { name: 'Worker — ix-canva', note: 'TA_CONFIG.canvaUrl: POST /job, GET /job/<id>, GET /job/<id>/png, POST /job/<id>/export, POST /job/from-design (copies an approved design), GET /drafts, GET /draft/png (the row picture), POST /design/state, POST /draft/remove' },
        { name: 'Worker — ix-adreformat', note: 'TA_CONFIG.adReformatWorker: reads the ad' },
        { name: 'Worker — ix-asset-list', note: '/list?type=ad: sent back, versions, recipes' },
        { name: 'Scenario B — Route 4', note: 'MEDIA rows for the saved pictures' },
        { name: 'Scenario 104', note: 'the ADS version row (recipe: layouts, parts kit or canva design id)' },
        { name: 'Scenario 114', note: 'customer writes; current-<shape>-ad pointer' },
        { name: 'Scenario G', note: 'approveAd / updateAd' }
      ],
      companions: CSS_FILE + ' · ix-ads-board v' + (window.IxAdsBoard ? IxAdsBoard.VERSION : '?') + ' · ix-ad-layouts v' + (window.IxAdLayouts ? IxAdLayouts.VERSION : '?') + ' · ' + NEEDS });
  }
  function adsPublisher() {
    var id = pagePublisher(), nm = '';
    var tae = document.querySelector('#title-admin-id'); if (tae) nm = String(tae.getAttribute('data-pub-name') || '').trim();
    if (!nm) nm = String(CFG().publisherName || '').trim();
    return { id: id, name: nm, contact: '' };
  }
  function adsApi(path, o) {
    o = o || {};
    var base = String(CFG().salesUrl || '').replace(/\/+$/, '');
    if (!base) return Promise.resolve({ ok: false, status: 0, json: { ok: false, error: 'TA_CONFIG.salesUrl is not set.' } });
    return memberToken().then(function (tok) {
      if (!tok) return { ok: false, status: 401, json: { ok: false, error: 'No Memberstack login on this page.' } };
      var init = { method: o.method || 'GET', headers: { Authorization: 'Bearer ' + tok }, ixLabel: o.label || undefined };
      if (o.body !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(o.body); }
      return fetch(base + path, init).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }).then(function (j) { return { ok: r.ok && j && j.ok !== false, status: r.status, json: j }; }); }, function (e) { return { ok: false, status: 0, json: { ok: false, error: 'No answer from ix-sales: ' + ((e && e.message) || e) } }; });
    });
  }
  function adsRender() {
    var el = adsEl(); if (!el) return;
    var row = window.IxHeader && IxHeader.titleRow;   // v4.11.8: the shared title row when it is on the page
    var h = '<div class="ta-ads">';
    if (row) {
      adsRefreshWire();
      h += IxHeader.titleRow(A.page === 'new'
        ? { title: 'New ad', back: { label: ADS_W.allAds, attr: 'data-ads="tabs"' }, info: adsInfo(), refresh: false }
        : { title: ADS_W.title, info: adsInfo(), actions: ['<button type="button" class="ix-btn ix-btn--primary ta-ads-new" data-ads="new">' + ADS_W.newAd + '</button>'], refresh: 'ta-ads' });
    } else {
      h += '<div class="ta-ads-head"><h2>' + ADS_W.title + '</h2>' + adsBadge() + '<span class="sp"></span>' + (A.page === 'new' ? '' : '<button type="button" class="ix-btn ix-btn--primary ta-ads-new" data-ads="new">' + ADS_W.newAd + '</button>') + '</div>';
    }
    if (A.page === 'new') {
      h += (row ? '' : '<a href="#" class="ta-ads-back" data-ads="tabs">‹ ' + ADS_W.allAds + '</a><h3 class="ta-ads-h3">New ad</h3>') + '<div class="ta-ads-sub">Pick how to start. Two work today; four are ideas.</div><div class="ta-ads-tiles">' + ADS_TILES.map(function (t) {
        return '<button type="button" class="ta-ads-tile' + (t.works ? '' : ' idea') + '" data-ads="tab" data-v="' + t.k + '"><span class="ic">' + ADS_ICONS[t.icon] + '</span><b>' + esc(t.t) + '</b><small>' + esc(t.s) + '</small><em>' + (t.works ? ADS_W.works : ADS_W.idea) + '</em></button>';
      }).join('') + '</div></div>';
      A.makerEl = document.getElementById(MOUNT_ID) || A.makerEl;   // v4.12.9: kept for the way back
      el.innerHTML = h; return;
    }
    h += '<div class="ix-tabs-l1 ta-ads-strip" role="tablist">' + ADS_TABS.map(function (t) { return '<button type="button" role="tab" class="ix-tab-l1' + (A.tab === t[0] ? ' is-active' : '') + (t[2] ? '' : ' idea') + '" aria-selected="' + (A.tab === t[0]) + '" data-ads="tab" data-v="' + t[0] + '">' + esc(t[1]) + (t[2] ? '' : '<i title="' + ADS_W.idea + '"></i>') + '</button>'; }).join('') + '</div>';
    h += '<div class="ta-ads-pane" data-pane="all"' + (A.tab === 'all' ? '' : ' hidden') + '><div class="ta-ads-bslot"></div></div>';   // v4.12.3: the board host moves into the open tab's slot
    h += '<div class="ta-ads-pane" data-pane="advs"' + (A.tab === 'advs' ? '' : ' hidden') + '><div class="ta-ads-bslot"></div></div>';
    h += '<div class="ta-ads-pane" data-pane="maker"' + (A.tab === 'maker' ? '' : ' hidden') + '><div id="' + MOUNT_ID + '"></div></div>';
    h += '<div class="ta-ads-pane" data-pane="form"' + (A.tab === 'form' ? '' : ' hidden') + '><div class="ta-ads-form"><p>' + ADS_W.formLine + '</p>' + (window.InbxASF && InbxASF.open ? '<button type="button" class="ix-btn ix-btn--primary" data-ads="form">' + ADS_W.formBtn + '</button>' : '<div class="am-err">' + ADS_W.formMissing + '</div>') + '</div></div>';
    Object.keys(ADS_IDEAS).forEach(function (k) { var I = ADS_IDEAS[k];
      h += '<div class="ta-ads-pane" data-pane="' + k + '"' + (A.tab === k ? '' : ' hidden') + '><div class="ta-ads-idea"><div class="ta-ads-ideah"><h3>' + esc(I.t) + '</h3><span class="ta-ads-pill">' + ADS_W.notBuilt + '</span></div>' +
        '<h4>' + ADS_W.purpose + '</h4><p>' + esc(I.p) + '</p><h4>' + ADS_W.decided + '</h4><ul>' + I.d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><h4>' + ADS_W.open + '</h4><ul>' + I.o.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>'; });
    h += '</div>';
    var keepMaker = document.getElementById(MOUNT_ID) || A.makerEl; A.makerEl = null;   // v4.12.9: or the one kept across the tile page   // the Ad Maker's DOM survives a tab switch (its jobs live in JOBS; the mount is recreated by mount())
    el.innerHTML = h;
    if (keepMaker && keepMaker.childNodes.length) { var slot = document.getElementById(MOUNT_ID); if (slot) slot.replaceWith(keepMaker); }
    adsShowTab();
  }
  // v4.11.8 — Refresh in the title row: the board reloads (its onLoad reloads the Canva drafts)
  var adsRefreshOn = false;
  function adsRefreshWire() {
    if (adsRefreshOn || !(window.IxHeader && IxHeader.onRefresh)) return;
    adsRefreshOn = true;
    IxHeader.onRefresh('ta-ads', function () {
      if (A.tab === 'all' && A.tasks && A.tasks.refresh) { boardReread(); return A.tasks.refresh(); }   // v4.13.0: the Task list reads ix-sales /tasks
      if (A.tab === 'advs' && A.board && A.board.refresh) return A.board.refresh();   // v4.12.3
      adsRender(); return Promise.resolve();
    });
  }
  function boardReread() {   // v4.12.50: at most once in 3 seconds
    if (!A.board || !A.board.refresh || Date.now() - (A.rereadAt || 0) < 3000) return;
    A.rereadAt = Date.now(); A.board.refresh();
  }
  function adsShowTab() {
    var el = adsEl(); if (!el) return;
    if (A.tab === 'maker' && A.lastTab && A.lastTab !== 'maker') A.prevTab = A.lastTab; else if (A.tab !== 'maker') A.prevTab = '';   // v4.12.12: Back on Start returns here
    if (A.tab === 'all' && A.lastTab && A.lastTab !== 'all' && A.tasks && A.tasks.refresh) { A.tasks.refresh(); boardReread(); }   // v4.13.0: back to the Task list reads it again
    else if (A.tab === 'all' && A.lastTab !== 'all' && A.draftCusts && !A.drafts.loading) adsDraftsLoad(A.draftCusts);   // v4.12.25: In Canva read again on each visit (tab click, Back, Back to Task list)
    A.lastTab = A.tab;
    el.querySelectorAll('.ta-ads-pane').forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== A.tab; });
    el.querySelectorAll('.ta-ads-strip .ix-tab-l1').forEach(function (b) { var on = b.getAttribute('data-v') === A.tab; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    if (!A.boardHost) { A.boardHost = document.createElement('div'); A.boardHost.id = 'ta-ads-board'; }   // v4.13.0: the board draws the Advertisers tab only; it is read on every tab (Ad Maker uses its customers and versions)
    var bs = el.querySelector('.ta-ads-pane[data-pane="advs"] .ta-ads-bslot'); if (bs && A.boardHost.parentNode !== bs) bs.appendChild(A.boardHost);
    adsBoardMount(); if (A.board && A.board.setView) A.board.setView('advs');
    if (A.tab === 'all') tlMount(el);   // v4.13.0: the Task list on the job record
    if (A.tab === 'maker') { mount(); placeBar(); }
  }
  function adsBoardMount() {
    var host = document.getElementById('ta-ads-board'); if (!host) return;
    if (A.board) { if (!host.childNodes.length) { A.board = null; } else return; }
    if (!window.IxAdsBoard) { host.innerHTML = '<div class="am-err">ix-ads-board is not on the page.</div>'; return; }
    var pub = adsPublisher();
    if (!pub.id) { host.innerHTML = '<div class="am-err">This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub), so the ads cannot be read.</div>'; return; }
    A.board = IxAdsBoard.mount(host, { side: 'inbxify', view: 'advs', title: '', api: adsApi, publisher: pub, who: { staff: true, email: '', name: '' }, info: null, ownNew: true,   // v4.12.54: 01 is drawn here
      onLoad: function (custs, ans) { A.draftCusts = custs; adsBrand(custs); if (ans) { A.bundles = ans.bundles || null; A.contact = ans.contact || null; A.you = ans.you || null; A.linkDays = ans.linkDays || 14; } adsDraftsLoad(custs); adsDeepReq(); },
      onAction: function (a) { adsAction(a); }, designUrl: adsDesignUrl, onDeleted: adsDeleted,   // v4.11.7
      onOpenClient: function (cid) { A.tab = 'advs'; adsShowTab(); if (A.board && A.board.open) A.board.open(cid); },   // v4.12.74: S11 step 2
      onRender: function (el) { thumbFit(el); adsDraftPngs(); } });   // v4.12.39: the queue's jobs under Not started   // v4.12.2
  }
  function adsDeepReq() {   // v4.12.0 · Quill's ?admaker=open&request=<id>: once, after the board's first read
    var id = A.deepReq; if (!id || !A.board || !A.board.findRequest) return; A.deepReq = '';
    var f = A.board.findRequest(id);
    if (!f) { toast(REQ_WORDS.gone, 'err'); return; }
    // v4.12.51: every shape is made in Ad Maker now (splash and text ad too)
    if (f.request) tlWhy(f.customer.id, f.shape, { reason: 'request', source: 'quill link', links: [{ kind: 'request', ref: f.request.id }] });   // v4.13.0
    adsAction({ kind: 'make', customer: f.customer, shape: f.shape, version: null, request: f.request });
  }
  // the board's customers carry their brand record (ix-sales v1.3.7); a customer not in the page's hidden list joins CUST from it
  function adsBrand(custs) {
    (custs || []).forEach(function (c) { if (custById(c.id)) return; var b = c.brand || {};
      CUST.push({ id: c.id, name: c.name, logo: b.logo || '', logoLight: b.logoLight || '', main: hex(b.main), accent: hex(b.accent), fontHead: b.fontHead || '', fontBody: b.fontBody || '', website: b.website || '', email: b.email || '', phone: b.phone || '', socials: b.socials || {}, booking: b.booking || '', defaultLink: b.defaultLink || '', publisherId: A.pubId || '' }); });
    CUST.sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
  }
  // Make sidebar / Make banner / Edit in Ad Maker / Open in Ad Maker from the board → an Ad Maker job on that customer (seed rulings 5-8)
  var REQ_WORDS = {   // v4.12.0 · HC-P-AMS4-1
    tab: 'The publisher asked for this ad', note: '{who} asked for a new {shape} on {on}.', wanted: ' Wanted by {on}.', said: ' Their note: \u201c{note}\u201d', files: ' {n} file{s} came with it (on the board\u2019s request).',
    step: 'Closing {who}\u2019s request for the {shape}', fail: 'The ad is saved, but the publisher\u2019s request is still open on the board: {msg}',
    textAd: '{shape} requests are not made in Ad Maker yet. The request is on {name}\u2019s row: use Mark this request done there once it is handled.', gone: 'That request is no longer open. The Ads board shows what is.'
  };
  function reqDay(v) { var d = new Date(v || ''); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
  function reqNote(r, sh) {
    var who = (A.contact && A.contact.person) || 'The publisher', n = (r.files || []).length;
    return fillW(REQ_WORDS.note, { who: who, shape: shapeLabel(sh).toLowerCase(), on: reqDay(r.askedAt) }) + (r.wantedBy ? fillW(REQ_WORDS.wanted, { on: reqDay(r.wantedBy) }) : '') +
      (r.note ? fillW(REQ_WORDS.said, { note: String(r.note).slice(0, 400) }) : '') + (n ? fillW(REQ_WORDS.files, { n: n, s: n === 1 ? '' : 's' }) : '');
  }
  function openReqsFor(custId, sh) {   // every open request of one customer for one shape, from the board's last read
    var st = A.board && A.board.state ? A.board.state() : null, c = st && (st.customers || []).filter(function (x) { return x.id === custId; })[0];
    return c && c.shapes && c.shapes[sh] ? (c.shapes[sh].requests || []).slice() : [];
  }
  function adsAction(a) {
    var c = a.customer, sh = a.shape, v = a.version, rq = a.request || null;   // v4.12.0: a request row passes its request
    if (!(sh === 'banner' || sh === 'sidebar' || sh === 'splash' || sh === 'text')) { toast(shapeLabel(sh) + ' ads are made in a tool that is coming.', 'err'); return; }
    if (a.kind === 'finish' && v) { adsFinishSaved(c, sh, v, a.set); return; }   // v4.12.74: S11 step 1
    if (reuseJob(c.id, sh, v ? 'board-' + c.id + '-' + sh + '-' + v.id : '', rq)) return;   // v4.12.53: one job per customer and shape
    A.tab = 'maker'; adsShowTab();
    if (sh === 'text') { adsTextJob(c, v, rq, a.kind); return; }   // v4.12.51
    var it = { kind: 'needed', id: 'board-' + c.id + '-' + sh + '-' + (v ? v.id : 'new'), custId: c.id, shape: sh, title: c.name, what: shapeLabel(sh), m: a.kind === 'make' ? 'From the Ads board' : 'Edit in Ad Maker', q: '', coming: false };
    openJob(it, function () {
      S.shape = sh; S.mode = 'canva'; S.srcChip = 'saved'; S.srcs = [];
      var vs = versionsOf(c.id), cur = null;
      if (v) cur = vs.filter(function (x) { return x.id === v.id; })[0] || null;
      if (!cur && a.kind === 'make') { var other = sh === 'sidebar' ? 'banner' : 'sidebar'; cur = vs.filter(function (x) { return x[other] && !isCanvaRecipe(x.recipe); })[0] || vs.filter(function (x) { return x[other]; })[0] || null; }   // the current other shape, first
      if (cur) { var rec = srcRecFor('version', cur.id); if (rec) S.srcs.push(rec); }
      S.startNote = a.kind === 'make' ? 'Making the ' + sh + ' for ' + c.name + '. ' + (cur ? 'Pick one of their own ads to start from below; the current ' + (sh === 'sidebar' ? 'banner' : 'sidebar') + ' is picked first.' : vs.length ? 'Pick one of their own ads to start from below.' : 'They have no saved ads yet: start from a print issue, an upload or scratch below.') : 'Opening ' + (v ? v.name : c.name) + ' in Ad Maker.';   // v4.12.54: say only what is true
      if (rq) { S.req = rq; S.startNote = reqNote(rq, sh) + ' ' + S.startNote; }   // v4.12.0
      var vv = v ? (cur && cur.id === v.id ? cur : v) : null, dz = vv ? canvaDesignOf(vv.recipe) : '';   // v4.11.3: the board's version carries no recipe; the page's own copy of the row does
      if (dz) { canvaEditAgain(Object.assign({}, vv, { state: v.state, approval: v.approval }), { designId: dz, shape: sh, page: canvaPageOf(vv.recipe) }, { note: v.state === 'back' && v.sentBack ? v.sentBack.note || '' : '' }); return; }
      render();
    });
  }
  // ── v4.12.74 · S11 step 1: a saved ad (or its waiting proof set) opens on Check as saved ──
  function adsFinishSaved(c, sh, v, set) {
    if (!S.ads && !adsFinishSaved.waited) { adsFinishSaved.waited = true; loadAds().then(function () { adsFinishSaved(c, sh, v, set); }, function () { adsFinishSaved(c, sh, v, set); }); return; }   // the page's ADS copy is still loading
    adsFinishSaved.waited = false;
    var vs = versionsOf(c.id), ids = (set && set.length ? set : [v]).map(function (x) { return x.id; });
    var rows = ids.map(function (id) { return vs.filter(function (x) { return x.id === id; })[0] || null; }).filter(Boolean);
    if (!rows.length) { toast(SAVED_WORDS.gone, 'err'); loadAds().then(function () { if (window.IxAdsTab) IxAdsTab.refresh(); }); return; }
    var outV = rows.map(function (r) { return adOut(c.id, r.id); }).filter(Boolean)[0];   // v4.12.94: an ad out for approval is not opened
    if (outV) { toast(fillW(OUT_WORDS.locked, { name: jobNoOfName(adNameNow(outV.id, outV.name)) || adNameNow(outV.id, outV.name) }), 'err'); return; }
    A.tab = 'maker'; adsShowTab();   // v4.12.92: every Finish this ad moves to Ad Maker first (the text path did not)
    if (sh === 'text') { adsTextJob(c, v, null, 'finish'); return; }
    var bpic = {}; (set && set.length ? set : [v]).forEach(function (x) { if (x && x.picture) bpic[x.id] = x.picture; }); if (v && v.picture) bpic[v.id] = bpic[v.id] || v.picture;   // v4.12.76: the cards' picture
    var lead = rows[0], it = { kind: 'needed', id: 'saved-' + c.id + '-' + sh + '-' + lead.id, custId: c.id, shape: sh, title: c.name, what: shapeLabel(sh), m: SAVED_WORDS.tab, q: '', coming: false };
    openJob(it, function () {
      S.shape = sh; S.shapeLock = sh; S.mode = 'canva'; S.srcChip = 'saved'; S.srcs = []; S.startNote = '';
      var no = jobNoOfName(adNameNow(lead.id, lead.name)); S.jobNos = S.jobNos || {}; if (no) S.jobNos[sh] = no;   // its own number; none is given out
      var pic = function (r) { var u = bpic[r.id] || r[sh] || ''; return /^https?:\/\//.test(u) ? u : ''; };   // v4.12.76: the board's picture first
      log('finish saved', { ad: lead.id, picture: pic(lead) || '(none)', design: canvaDesignOf(lead.recipe) || '(none: ' + (lead.recipe ? 'recipe is not a Canva recipe' : 'no recipe') + ')' });
      if (rows.some(function (r) { return !pic(r); })) { toast(SAVED_WORDS.noPic, 'err'); }
      var good = rows.filter(pic), multi = good.length > 1;
      var cv = S.canva = { existing: { name: adNameNow(lead.id, lead.name), adId: lead.id, picture: pic(lead), designId: canvaDesignOf(lead.recipe), recipe: lead.recipe, page: canvaPageOf(lead.recipe), set: multi ? good.map(function (r) { return r.id; }) : null },
        what: null, fc: null, pages: null, img: null, blob: null, editUrl: '', busy: false, err: '' };
      if (!good.length) { S.screen = 'start'; render(); return; }
      S.screen = 'check'; render();
      Promise.all(good.map(function (r, i) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok({ n: i + 1, img: im, send: true, adId: r.id, name: adNameNow(r.id, r.name), picture: pic(r) }); }; im.onerror = function () { ok({ n: i + 1, img: im, send: true, adId: r.id, name: adNameNow(r.id, r.name), picture: pic(r), broken: true }); }; im.src = pic(r); }); }))
        .then(function (pages) { if (S.canva !== cv) return; if (multi) { cv.pages = pages; cv.pagesInDesign = pages.length; } cv.img = pages[0].img; render(); });
    });
  }
  var OUT_WORDS = { locked: '{name} is out for approval. To change it, take back the email on its card, then use Finish this ad on the Task list.' };   // v4.12.94 · HC-P-AMS10-5
  function adOut(custId, adId) {   // v4.12.94: the board's version of this ad, when an approval email for it is out
    var st = A.board && A.board.state ? A.board.state() : null, c = st && (st.customers || []).filter(function (x) { return x.id === custId; })[0], k, v;
    if (!c || !c.shapes) return null;
    for (k in c.shapes) { v = ((c.shapes[k] || {}).versions || []).filter(function (x) { return x.id === adId; })[0]; if (v && v.sent && (v.state === 'needs' || v.state === 'answered' || v.state === 'adv')) return v; }
    return null;
  }
  function savedFix() {   // Edit in Canva on a saved ad: the same fix path as Edit in Ad Maker on its card
    var cv = S.canva || {}, ex = cv.existing; if (!ex || !ex.designId) return;
    var v = versionsOf(S.custId).filter(function (x) { return x.id === ex.adId; })[0] || { id: ex.adId, name: ex.name, recipe: ex.recipe };
    S.canva = {}; canvaEditAgain(v, { designId: ex.designId, shape: S.shape, page: ex.page || 1 });
  }
  function savedRemake() {   // v4.12.76: no Canva design on record: the card's Edit in Ad Maker (a job that starts from this picture)
    var cv = S.canva || {}, ex = cv.existing, c = cust(), sh = S.shape; if (!ex || !c) return;
    var v = versionsOf(c.id).filter(function (x) { return x.id === ex.adId; })[0] || { id: ex.adId, name: ex.name };
    var job = S, keep = { id: ex.adId, name: ex.name, no: jobNoOfName(ex.name), shape: sh, picture: ex.picture || '' };   // v4.12.97: its picture, for page 2 doClose(job, true); adsAction({ kind: 'edit', customer: c, shape: sh, version: v });
    if (S && S.custId === c.id) { S.replaceAd = keep; if (keep.no) { S.jobNos = S.jobNos || {}; S.jobNos[sh] = keep.no; } render(); canvaGo(); }   // v4.12.77: the rebuilt ad replaces this row, under its own number · v4.12.97: straight to Canva, in this click
  }
  function againBtn(cv) { return cv.existing ? (cv.existing.designId ? btn('exFix', SAVED_WORDS.fix, 'secondary') : btn('exRemake', SAVED_WORDS.remake, 'secondary')) : (cv.editUrl ? btn('cvAgain', CANVA_WORDS.again, 'secondary') : ''); }   // v4.12.74
  // ── v4.11.3 · DRAFTS IN CANVA: designs kept in Canva and not saved to the site, per customer (ix-canva GET /drafts) ──
  var CANVA_DESIGN_URL = 'https://www.canva.com/design/{id}/edit';   // HC-P-AMS3-8 · Canva's own address for a design (v4.11.6)
  var DRAFT_WORDS = {   // HC-P-AMS3-6
    head: 'In Canva', sub: 'not saved to the site yet', pill: 'In Canva', none: 'No drafts in Canva.', loading: 'Reading the drafts from Canva…',
    edit: 'Open in Canva', check: 'Finish this ad', remove: 'Discard draft', removeAsk: 'Discard this draft?', yes: 'Only take it off this list', yesNote: 'the design stays in the customer’s Canva folder', del: 'Discard and delete in Canva', delNote: 'opens the design; use File > Move to trash', no: 'Keep it',
    removed: 'Draft taken off the list. The design is still in Canva.', removedDel: 'Draft discarded. The design is open in Canva: use File > Move to trash to delete it.', blocked: 'The browser blocked the Canva tab. The row is still on the list.',
    noPic: 'No picture from Canva', noPicYet: 'Canva has no picture of it yet', worked: 'Worked on {on}', notBack: 'not brought back yet', back: 'brought back {on}', copy: 'A copy of an approved ad', noShape: 'Shape not recorded'
  };
  // v4.11.7 · what the board's Delete needs from this page
  function adsDesignOf(adId) { var m = adsCanvaVersions(), k; for (k in m) if (m[k].adId === adId) return k; return ''; }
  function adsDesignUrl(adId) { var d = adsDesignOf(adId); return d ? CANVA_DESIGN_URL.replace('{id}', encodeURIComponent(d)) : ''; }
  function adsDeleted(adId) {
    var d = adsDesignOf(adId), it = (S.ads || []).filter(function (x) { return x.id === adId; })[0], ra = it ? (it.fieldData || {})['associated-advertiser'] : '', cid = typeof ra === 'string' ? ra : (Array.isArray(ra) ? String(ra[0] || '') : String((ra && ra.id) || ''));
    S.ads = (S.ads || []).filter(function (x) { return x.id !== adId; });
    if (d && cid) canvaApi('/draft/remove', { method: 'POST', body: { designId: d, customerId: cid, adDeleted: true } }).catch(function (e) { log('draft remove after delete', e); });
  }
  function adsCanvaVersions() {   // design id → { adId, shape, approved } for every ADS row on this page made in Canva
    var out = {};
    (S.ads || []).forEach(function (it) { var fd = it.fieldData || {}, rc = fd['reformat-recipe']; if (!isCanvaRecipe(rc)) return; var o = null; try { o = JSON.parse(rc); } catch (e) {} if (!o || !o.designId) return;
      var sh = o.shape || adShapeOf(fd) || (fd['sidebar-ad-link'] ? 'sidebar' : 'banner'), ap = SHAPE_SLUG[sh] ? optName(SHAPE_SLUG[sh].approval, fd[SHAPE_SLUG[sh].approval]) : '';
      out[o.designId] = { adId: it.id, shape: sh, approved: approvedWord(ap) }; });
    return out;
  }
  function adsDraftsLoad(custs) {
    var D = A.drafts, ids = {}; (custs || []).forEach(function (c) { ids[c.id] = c.name; });
    if (!Object.keys(ids).length) { D.list = []; D.err = ''; adsDraftsRender(); return; }
    D.loading = true; D.err = ''; adsDraftsRender();
    var adsReady = S.ads ? Promise.resolve() : loadAds();
    Promise.all([canvaApi('/drafts'), adsReady]).then(function (r) {
      var all = (r[0].drafts || []).filter(function (d) { return d.customer && ids[d.customer.id]; }), made = adsCanvaVersions();
      all.forEach(function (d) { var m = made[d.designId]; if (!m) return;   // its ad has been saved (or approved) since: say so in ix-canva, so the list holds drafts only
        var want = m.approved ? 'approved' : 'sent'; if (d.state === want || d.state === 'approved') return; d.state = want;
        canvaApi('/design/state', { method: 'POST', body: { designId: d.designId, customer: d.customer, shape: d.shape || m.shape, state: want, adId: m.adId } }).catch(function (e) { log('draft state', e); }); });
      var mine = all.filter(function (d) { return d.state === 'draft'; });
      if (!mine.length) return [];
      var cids = []; mine.forEach(function (d) { if (cids.indexOf(d.customer.id) < 0) cids.push(d.customer.id); });
      return canvaApi('/drafts?customer=' + encodeURIComponent(cids.join(','))).then(function (j) { var keep = {}; mine.forEach(function (d) { keep[d.designId] = 1; }); return (j.drafts || []).filter(function (d) { return d.state === 'draft' && keep[d.designId]; }); });
    }).then(function (list) {
      list.sort(function (a, b) { var an = (a.customer.name || '').toLowerCase(), bn = (b.customer.name || '').toLowerCase(); return an < bn ? -1 : an > bn ? 1 : String(b.updated).localeCompare(String(a.updated)); });
      D.list = list; D.loading = false; adsDraftsRender();
    }).catch(function (e) { D.loading = false; D.err = (e && e.message) || String(e); adsDraftsRender(); });
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.13.0 · THE TASK LIST ON THE JOB RECORD (ix-task-list v1.0.0, artboards 1a and 1b). Retired here (Audit C1–C7,
  //  E6, E7, D1): NEED_WORDS, adsNeedsList, NS_WORDS, jobBusyFor, nsRows and the rows built from them, the board's
  //  newItems gap, adsNewItems and adsWipItems. Two stubs stay, called from older paths.
  // ══════════════════════════════════════════════════════════════
  function adsNeedsSync() {}
  function adsNeedsRefresh() { jrTasks(); }
  function tlMount(el) {
    var slot = el.querySelector('.ta-ads-pane[data-pane="all"] .ta-ads-bslot'); if (!slot) return;
    if (!A.tlHost) { A.tlHost = document.createElement('div'); A.tlHost.id = 'ta-ads-tasks'; }
    if (A.tlHost.parentNode !== slot) slot.appendChild(A.tlHost);
    if (A.tasks && A.tlHost.childNodes.length) return;
    if (!window.IxTaskList) { A.tlHost.innerHTML = '<div class="am-err">ix-task-list is not on the page. Add ix-task-list v1.0.0 (JS and CSS) to the TITLES-ADMIN loader lists.</div>'; return; }
    var pub = adsPublisher(); if (!pub.id) { A.tlHost.innerHTML = '<div class="am-err">This page names no publisher (TA_CONFIG.publisherId or #title-admin-id data-pub), so the Task list cannot be read.</div>'; return; }
    A.tasks = IxTaskList.mount(A.tlHost, { api: adsApi, publisher: pub.id, onStart: tlStart, onFinish: tlFinish, adsFor: tlAdsFor,
      onChanged: function () { boardReread(); if (A.draftCusts) adsDraftsLoad(A.draftCusts); }, toast: function (m, k) { toast(m, k === 'err' ? 'err' : 'ok'); } });
  }
  function boardVersions(cid, sh) {   // the Ads board's versions of one client and shape (id, name, picture, state)
    var st = A.board && A.board.state ? A.board.state() : null, c = st && (st.customers || []).filter(function (x) { return x.id === cid; })[0];
    return c && c.shapes && c.shapes[sh] ? (c.shapes[sh].versions || []) : [];
  }
  function tlAdsFor(cid, sh) {   // Use an existing ad: the client's approved ads of that shape
    return boardVersions(cid, sh).filter(function (v) { return v.state === 'current' || v.state === 'ready'; })
      .map(function (v) { return { id: v.id, name: v.name || '', picture: v.picture || '', current: v.state === 'current' }; });
  }
  function tlWhy(custId, sh, w) { A.why = A.why || {}; A.why[custId + '|' + sh] = w; }
  function tlStart(r) {   // Start this ad on a waiting row: Ad Maker opens; the job starts with its reason and links when it takes its number
    var c = custById(r.customerId) || { id: r.customerId, name: r.customer || '' };
    tlWhy(r.customerId, r.shape, { reason: r.type === 'request' ? 'request' : 'sold', source: 'task list', briefFrom: r.briefFrom ? r.briefFrom.id : '',
      links: r.type === 'request' ? [{ kind: 'request', ref: r.requestId }] : (r.obligationIds || []).map(function (id) { return { kind: 'obligation', ref: id }; }) });
    var rq = r.type === 'request' ? { id: r.requestId, note: r.note || '', askedAt: r.askedAt || '', wantedBy: r.wantedBy || '', files: r.files || [] } : null;
    adsAction({ kind: 'make', customer: c, shape: r.shape, version: null, request: rq });
  }
  function tlFinish(job) {   // Finish this ad on a job row: the work the job holds
    var c = custById(job.customer_id) || { id: job.customer_id, name: job.customer || '' }, sh = job.shape;
    if (job.status === 'out') { toast(fillW(OUT_WORDS.locked, { name: job.job_no }), 'err'); return; }   // locked while out for approval (Audit D9)
    var open = JOBS.filter(function (j) { return j.jobNos && j.jobNos[sh] === job.job_no; })[0];
    if (open) { jrKeep(open, sh, job); A.tab = 'maker'; adsShowTab(); setTimeout(function () { if (!mount()) return; railOpen = false; switchTo(open); }, 0); return; }
    var ids = (job.proofs || []).filter(function (p) { return p && p.ad_id; }).map(function (p) { return p.ad_id; });
    var vs = boardVersions(c.id, sh), set = ids.map(function (id) { return vs.filter(function (v) { return v.id === id; })[0]; }).filter(Boolean);
    if (set.length) { adsAction({ kind: 'finish', customer: c, shape: sh, version: set[0], set: set.length > 1 ? set : null }); return; }
    var ds = job.designs || [], d = ds[ds.length - 1];
    if (d) {
      A.drafts.list = A.drafts.list || [];
      if (!A.drafts.list.some(function (x) { return x.designId === d; })) A.drafts.list.push({ designId: d, customer: { id: c.id, name: c.name }, shape: sh, jobNo: job.job_no, title: job.job_no, state: 'draft' });
      adsDraftOpen(d, 'check'); return;
    }
    if (reuseJob(c.id, sh, '', null)) return;
    A.tab = 'maker'; adsShowTab();
    var it = { kind: 'needed', id: 'job-' + job.id, custId: c.id, shape: sh, title: c.name, what: shapeLabel(sh), m: job.job_no, q: '', coming: false };
    setTimeout(function () { if (!mount()) return; openJob(it, function () { S.shape = sh; S.mode = 'canva'; jrKeep(S, sh, job); render(); }); }, 0);
  }
  function adsDraftsNode() { if (!A.draftsEl) { A.draftsEl = document.createElement('div'); A.draftsEl.id = 'ta-ads-drafts'; } return A.draftsEl; }   // v4.12.2: kept across board renders
  // ── v4.12.23 · AUTOSAVE OF OPEN JOBS (Ad Maker Build S6, step 2; rulings 28 Nov) ──────────────────────────────────
  // An open job that has not reached Canva is kept in this browser (IndexedDB), never in Webflow (ASF Rethink rule,
  // 28 Nov: an unfinished asset never goes into Webflow). It is saved a moment after each change. On a reload the
  // jobs come back as tabs, on the step they were on, and they are listed on the Task list under In Ad Maker with
  // Finish this ad and Discard draft. A job leaves the store when it reaches Canva (it then shows under In Canva),
  // when it is saved, when its tab is closed, or on Discard draft. Untouched for 60 days it goes to Dormant (not
  // reopened as a tab); 180 days after that it is deleted. One computer only (ruled 12 Nov and 28 Nov; a store on the
  // server is a later build). HC-P-AMS6-5: the 60 / 180 days, the database name and the format number.
  var AS = { gone: {}, fmt: 1, dbName: 'ix-admaker-autosave', activeDays: 60, dormantDays: 180, db: null, list: null, booted: false, timer: 0, ask: '', ids: new WeakMap(), seq: 0, restoring: false };
  var AS_SKIP = { reading: 1, cleanBusy: 1, savingPieces: 1, saving: 1, drawing: 1, boxing: 1, improveErr: 1, err: 1 };   // passing states, never kept
  var AS_WORDS = {   // HC-P-AMS6-6 · shared words (ASF Rethink, 28 Nov): Drafts, Finish, Discard draft
    head: 'In Ad Maker', sub: 'not in Canva yet · kept in this browser', pill: 'In Ad Maker', dHead: 'Dormant', dSub: 'untouched for 60 days · deleted 180 days later', dPill: 'Dormant',
    finish: 'Finish this ad', open: 'Open', opened: 'Opened {on}', discard: 'Discard draft',   // v4.12.67: open, opened
    ask: 'Discard this draft?', yes: 'Yes, discard', no: 'Keep it', gone: 'Draft discarded.',
    line: '{shape}{req} · at {step}{what} · started {start} · last worked {on}', dLine: '{shape}{req} · at {step}{what} · started {start} · last worked {on} · deleted after {end}', reqFor: ' · for {who}\u2019s request of {on}',   // v4.12.53 · v4.12.54: {req} noShape: 'No shape yet', old: 'Saved by an older Ad Maker; it cannot be reopened.',
    noIdb: 'This browser cannot keep Ad Maker jobs (no IndexedDB), so a reload loses them.'
  };
  function asOpen() {
    if (AS.db) return Promise.resolve(AS.db);
    return new Promise(function (ok, bad) {
      if (!window.indexedDB) { bad(new Error(AS_WORDS.noIdb)); return; }
      var rq = indexedDB.open(AS.dbName, 1);
      rq.onupgradeneeded = function () { var db = rq.result; if (!db.objectStoreNames.contains('jobs')) db.createObjectStore('jobs', { keyPath: 'key' }); if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs'); };
      rq.onsuccess = function () { AS.db = rq.result; ok(AS.db); };
      rq.onerror = function () { bad(rq.error || new Error('IndexedDB did not open.')); };
    });
  }
  function asTx(stores, mode, fn) {
    return asOpen().then(function (db) { return new Promise(function (ok, bad) { var t = db.transaction(stores, mode), out; t.oncomplete = function () { ok(out); }; t.onerror = t.onabort = function () { bad(t.error || new Error('IndexedDB write failed.')); }; out = fn(t); }); });
  }
  function asPage() { var c = CFG() || {}; return { pub: pagePublisher() || '', ta: c.taItemId || '' }; }
  function asAllRecs() { return asTx(['jobs'], 'readonly', function (t) { var r = t.objectStore('jobs').getAll(), box = { v: [] }; r.onsuccess = function () { box.v = r.result || []; }; return box; }).then(function (b) { return b.v; }); }
  // ── turning a job into storable data, and back ──
  function asPlain(v) { if (!v || typeof v !== 'object') return false; var p = Object.getPrototypeOf(v); return p === Object.prototype || p === null; }
  function asEnc(v, key, blobs, stack) {   // blobs: { fresh: [[id, thing]] new this save, refs: [ids] every picture this job uses }
    if (v === null || v === undefined || typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') return v;
    if (typeof v === 'function') return undefined;
    if (v instanceof HTMLCanvasElement || (window.ImageBitmap && v instanceof ImageBitmap)) { var id = AS.ids.get(v); if (!id) { id = key + ':c' + Date.now().toString(36) + (++AS.seq); AS.ids.set(v, id); blobs.fresh.push([id, v]); } blobs.refs.push(id); return { __c: id }; }
    if (v instanceof HTMLImageElement) {
      if (/^https?:/i.test(v.src || '')) return { __i: v.src };
      var cid = AS.ids.get(v); if (!cid) { cid = key + ':i' + Date.now().toString(36) + (++AS.seq); AS.ids.set(v, cid); blobs.fresh.push([cid, v]); } blobs.refs.push(cid); return { __im: cid };
    }
    if (v instanceof Blob) { var bid = AS.ids.get(v); if (!bid) { bid = key + ':b' + Date.now().toString(36) + (++AS.seq); AS.ids.set(v, bid); blobs.fresh.push([bid, v]); } blobs.refs.push(bid); return { __b: bid, n: v.name || '', t: v.type || '' }; }
    if (Array.isArray(v)) { if (stack.indexOf(v) > -1) return undefined; stack.push(v); var a = v.map(function (x) { var e = asEnc(x, key, blobs, stack); return e === undefined ? null : e; }); stack.pop(); return a; }
    if (!asPlain(v) || stack.indexOf(v) > -1) return undefined;   // class instances (a PDF document, a DOM node) are not kept
    stack.push(v); var o = {}; Object.keys(v).forEach(function (k) { var e = asEnc(v[k], key, blobs, stack); if (e !== undefined) o[k] = e; }); stack.pop(); return o;
  }
  function asPng(src) {   // a canvas, bitmap or loaded picture as a PNG blob
    return new Promise(function (ok) {
      var c = src;
      if (!(src instanceof HTMLCanvasElement)) { c = document.createElement('canvas'); c.width = src.naturalWidth || src.width || 1; c.height = src.naturalHeight || src.height || 1; try { c.getContext('2d').drawImage(src, 0, 0); } catch (e) { ok(null); return; } }
      try { c.toBlob(function (b) { ok(b); }, 'image/png'); } catch (e) { ok(null); }   // a tainted canvas cannot be read: that picture is not kept
    });
  }
  function asDec(v, blobs) {
    if (v === null || typeof v !== 'object') return Promise.resolve(v);
    if (Array.isArray(v)) return Promise.all(v.map(function (x) { return asDec(x, blobs); }));
    if (v.__i) return asImg(v.__i);
    if (v.__c || v.__im) { var b = blobs[v.__c || v.__im]; if (!b) return Promise.resolve(null); var u = URL.createObjectURL(b);
      return asImg(u).then(function (img) { if (img && v.__im) AS.ids.set(img, v.__im); if (!img || v.__im) return img; var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0); AS.ids.set(c, v.__c); return c; }); }
    if (v.__b) { var bb = blobs[v.__b]; if (!bb) return Promise.resolve(null); var f = bb; try { if (v.n) f = new File([bb], v.n, { type: v.t || bb.type }); } catch (e) {} AS.ids.set(f, v.__b); return Promise.resolve(f); }
    var ks = Object.keys(v), out = {};
    return Promise.all(ks.map(function (k) { return asDec(v[k], blobs).then(function (d) { out[k] = d; }); })).then(function () { return out; });
  }
  function asImg(src) { return new Promise(function (ok) { var i = new Image(); i.crossOrigin = /^https?:/i.test(src) ? 'anonymous' : null; i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  // ── which jobs are kept ──
  function asKeyOf(s) { if (!s.asKey) s.asKey = 'j' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); return s.asKey; }
  function asWorth(s) { return !!(s && s.sel && (s.touched || (s.screen && s.screen !== 'start' && s.shape !== 'text') || (s.txa && (s.txa.title || s.txa.text || s.txa.meta)))); }   // v4.12.53: worked on, not merely opened
  function asPast(s) { if (s && s.mode === 'finished' && s.shape !== 'text') return !!(s.saving && s.saving.done && !s.saving.err);   // v4.12.80: a finished ad stays under In Ad Maker until it is saved
    return !!(s && ((s.txa && s.txa.existing) || (s.canva && s.canva.existing) || (s.canva && s.canva.job) || s.screen === 'canva' || s.screen === 'check' || s.screen === 'fixdone' || (s.saving && s.saving.done && !s.saving.err))); }   // reached Canva, or saved
  function asSchedule() { if (AS.restoring) return; clearTimeout(AS.timer); AS.timer = setTimeout(function () { asSaveJob(S); }, 1200); }
  // v4.12.53 · telling kept jobs apart, and leaving untouched ones out
  function asStarted(r) { var m = /^j([0-9a-z]{8})/.exec((r && r.key) || ''), t = m ? parseInt(m[1], 36) : NaN; return isNaN(t) ? (r && r.savedAt) || '' : new Date(t).toISOString(); }   // the key carries the time it was first kept
  function asWhen(v, sameDayAs) {   // "Dec 2, 6:41 am"; only the time when it is the same day as sameDayAs
    var d = new Date(v || ''); if (isNaN(d)) return '';
    var tm = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase(), b = new Date(sameDayAs || '');
    return !isNaN(b) && b.toDateString() === d.toDateString() ? tm : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + tm;
  }
  function asWhat(s) {   // what is in the job, in a few words
    if (s.mode === 'finished' && s.shape !== 'text') { var ff = s.canva && s.canva.fin; return ff && ff.w ? 'finished picture ' + ff.name : 'finished picture, not added yet'; }   // v4.12.80
    if (s.shape === 'text') { var tt = s.txa && String(s.txa.title || '').trim(); return tt ? '“' + (tt.length > 40 ? tt.slice(0, 38) + '…' : tt) + '”' : ''; }
    var src = (s.srcs || []).filter(Boolean)[0]; if (!src || !src.name) return s.drop && s.drop.name ? 'from ' + s.drop.name : '';
    var n = (s.srcs || []).filter(Boolean).length; return 'from ' + src.name + (n > 1 ? ' +' + (n - 1) : '');
  }
  function asUntouched(r) {   // a kept job that is still at Start, never touched, with nothing of its own added
    if (!r || r.fmt !== AS.fmt) return false;
    var d = r.data || {}, st = r.step || '';
    if (d.touched) return false;
    if (st && st !== STEP_NAMES[0] && st !== TXA_WORDS.steps[0]) return false;
    if (r.txa && (r.txa.title || r.txa.text || r.txa.meta)) return false;
    if (d.drop) return false;
    return !(d.srcs || []).some(function (x) { return x && x.kind && x.kind !== 'version'; });
  }
  // v4.12.53 · one job per customer and shape: Make on the board opens the one already started
  function sameJob(custId, sh, sel) {
    var i, j; for (i = 0; i < JOBS.length; i++) { j = JOBS[i]; if (sel ? j.sel === sel : (j.custId === custId && j.shape === sh && !asPast(j) && !/^board-.*-(?!new$)[0-9a-f]{24}$/.test(j.sel || ''))) return { job: j }; }
    var L = AS.list || [];
    for (i = 0; i < L.length; i++) { var r = L[i]; if (r.fmt !== AS.fmt) continue; if (sel ? r.sel === sel : (r.custId === custId && r.shape === sh && !/^board-.*-(?!new$)[0-9a-f]{24}$/.test(r.sel || ''))) return { key: r.key }; }
    return null;
  }
  function reuseJob(custId, sh, sel, rq) {   // true when an existing job was opened
    var f = sameJob(custId, sh, sel); if (!f) return false;
    var attach = function (j) { if (rq && j && !j.req) { j.req = rq; render(); } };
    A.tab = 'maker'; adsShowTab();
    if (f.job) { setTimeout(function () { if (!mount()) return; railOpen = false; switchTo(f.job); attach(f.job); }, 0); }
    else asFinish(f.key, attach);
    return true;
  }
  function asSaveJob(s) {
    if (!s || !s.sel || AS.restoring) return Promise.resolve();
    if (asPast(s)) { var dk = asCvKey(s), mine = s.asKey && !asIsCv(s.asKey) ? asDel(s.asKey).then(function () { s.asKey = ''; }) : Promise.resolve();   // v4.12.87
      if (asInCanva(s)) return mine.then(function () { return asWrite(s, dk, { canvaDesign: s.canva.job.designId, open: false }); });
      return mine.then(function () { return dk ? asDel(dk) : null; }); }
    if (s.asKey && AS.gone[s.asKey]) s.asKey = '';   // v4.12.24: taken off earlier, back before Canva: a new key
    if (!asWorth(s)) return s.asKey ? asDel(s.asKey) : Promise.resolve();   // v4.12.53: an untouched job is not kept
    if (busyWord(s) || (s.saving && !s.saving.done)) { asSchedule(); return Promise.resolve(); }   // wait until the job is quiet
    return asWrite(s, asKeyOf(s), null);
  }
  // v4.12.87 · a job in Canva, not saved, is kept under cv-<designId>
  var AS_CV = 'cv-';   // HC-P-AMS11B-9
  function asIsCv(k) { return String(k || '').indexOf(AS_CV) === 0; }
  function asCvKey(s) { var d = s && s.canva && s.canva.job && s.canva.job.designId; return d ? AS_CV + d : ''; }
  function asInCanva(s) { return !!(asCvKey(s) && !(s.saving && s.saving.done && !s.saving.err) && !(s.canva && s.canva.existing) && !(s.txa && s.txa.existing) && s.mode !== 'finished'); }
  function asWrite(s, key, extra) {
    if (busyWord(s) || (s.saving && !s.saving.done)) { asSchedule(); return Promise.resolve(); }
    if (extra) AS.gone[key] = 0;
    var blobs = { fresh: [], refs: [] }, data = {};
    Object.keys(s).forEach(function (k) { if (SHARED_KEYS.indexOf(k) > -1 || AS_SKIP[k]) return; var e = asEnc(s[k], key, blobs, []); if (e !== undefined) data[k] = e; });
    var c = withS(s, function () { return cust(); }), pg = asPage(), now = new Date().toISOString();
    var pic = s.srcCanvas || s.verImg || null;
    return Promise.all(blobs.fresh.map(function (p) { return p[1] instanceof Blob ? Promise.resolve([p[0], p[1]]) : asPng(p[1]).then(function (b) { return [p[0], b]; }); }))
      .then(function (pairs) { return asThumb(pic).then(function (th) { return [pairs, th]; }); })
      .then(function (r) {
        if (AS.gone[key] || (!extra && asPast(s))) return;   // v4.12.24: taken off (or reached Canva) while this save was being made
        var pairs = r[0].filter(function (p) { return p[1]; });
        var rec = { key: key, fmt: AS.fmt, pub: pg.pub, ta: pg.ta, sel: s.sel || '', custId: s.custId || '', custName: c ? c.name : '', shape: s.shape || '', jobNo: (s.jobNos && s.shape && s.jobNos[s.shape]) || '', step: stepWordOf(s), savedAt: now, front: s === S, open: JOBS.indexOf(s) > -1, thumb: s.shape === 'text' ? '' : (r[1] || ''), txa: s.shape === 'text' && s.txa ? { title: s.txa.title || '', text: s.txa.text || '', meta: s.txa.meta || '' } : null, what: asWhat(s), blobIds: blobs.refs.filter(function (id, i, a) { return a.indexOf(id) === i; }), data: data };
        return asTx(['jobs', 'blobs'], 'readwrite', function (t) {
          var bs = t.objectStore('blobs'); pairs.forEach(function (p) { bs.put(p[1], p[0]); });
          var js = t.objectStore('jobs'), g = js.get(key);
          if (extra) Object.assign(rec, extra);
          g.onsuccess = function () { var old = g.result; if (old && old.blobIds) old.blobIds.forEach(function (id) { if (rec.blobIds.indexOf(id) < 0) bs.delete(id); }); js.put(rec); };
        }).then(function () { if (!extra) asListPut(rec); });
      }).catch(function (e) { log('autosave', e && e.message); });
  }
  function asThumb(src) {
    if (!src) return Promise.resolve('');
    var w = src.naturalWidth || src.width, h = src.naturalHeight || src.height; if (!w || !h) return Promise.resolve('');
    var k = Math.min(264 / w, 88 / h, 1), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    try { c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return Promise.resolve(c.toDataURL('image/png')); } catch (e) { return Promise.resolve(''); }
  }
  function asDel(key) {
    if (!key) return Promise.resolve();
    AS.gone[key] = 1; asListDrop(key);   // v4.12.24
    return asTx(['jobs', 'blobs'], 'readwrite', function (t) {
      var js = t.objectStore('jobs'), bs = t.objectStore('blobs'), g = js.get(key);
      g.onsuccess = function () { var r = g.result; if (r && r.blobIds) r.blobIds.forEach(function (id) { bs.delete(id); }); js.delete(key); };
    }).catch(function (e) { log('autosave delete', e && e.message); });
  }
  // ── the Task list's view of the store (this page's publisher only) ──
  function asAge(r) { return (Date.now() - new Date(r.savedAt).getTime()) / 86400000; }
  function asDormant(r) { return asAge(r) > AS.activeDays; }
  function asListPut(rec) { if (!AS.list) return; var m = Object.assign({}, rec); delete m.data; AS.list = AS.list.filter(function (x) { return x.key !== rec.key; }).concat([m]); adsDraftsRender(); adsNeedsSync(); }
  function asListDrop(key) { if (!AS.list) return; AS.list = AS.list.filter(function (x) { return x.key !== key; }); adsDraftsRender(); adsNeedsSync(); }
  // ── on page load: tidy the store, then bring the active jobs back as tabs ──
  function asBoot() {
    if (AS.booted) return; AS.booted = true;
    var pg = asPage();
    asAllRecs().then(function (recs) {
      var mine = [];
      recs.forEach(function (r) {
        if (asAge(r) > AS.activeDays + AS.dormantDays) { asDel(r.key); return; }   // 60 days active, then 180 dormant
        if (r.pub && pg.pub && r.pub !== pg.pub) return;   // another publisher's page
        if (r.ta && pg.ta && r.ta !== pg.ta) return;
        if (asIsCv(r.key)) return;   // v4.12.87: comes back through its In Canva row
        if (asUntouched(r)) { asDel(r.key); return; }   // v4.12.53: opened, never worked on
        var m = Object.assign({}, r); if (!m.jobNo && r.data && r.data.jobNos && typeof r.data.jobNos === 'object' && typeof r.data.jobNos[r.shape] === 'string') m.jobNo = r.data.jobNos[r.shape]; delete m.data; mine.push(m);   // v4.12.67
      });
      AS.list = mine; adsDraftsRender(); if (A.board && A.board.rerender) A.board.rerender();
      var reopen = recs.filter(function (r) { return mine.some(function (m) { return m.key === r.key; }) && !asDormant(r) && r.fmt === AS.fmt && r.open !== false; });   // v4.12.39: only tabs that were open
      reopen.sort(function (a, b) { return String(a.savedAt).localeCompare(String(b.savedAt)); });
      return reopen.reduce(function (p, r) { return p.then(function () { return asRestore(r, false); }); }, Promise.resolve());
    }).then(function () { if (mounted) render(); }).catch(function (e) { AS.list = AS.list || []; log('autosave boot', e && e.message); adsDraftsRender(); });
  }
  function asJobByKey(key) { for (var i = 0; i < JOBS.length; i++) if (JOBS[i].asKey === key) return JOBS[i]; return null; }
  function asRestore(rec, toFront) {   // v4.12.42: a restored job is marked resumed (Cancel then keeps its draft)
    if (asJobByKey(rec.key)) return Promise.resolve(asJobByKey(rec.key));
    AS.restoring = true;
    return asTx(['blobs'], 'readonly', function (t) { var bs = t.objectStore('blobs'), box = {}; (rec.blobIds || []).forEach(function (id) { var g = bs.get(id); g.onsuccess = function () { if (g.result) box[id] = g.result; }; }); return box; })
      .then(function (blobs) { return asDec(rec.data || {}, blobs); })
      .then(function (d) {
        var keep = S; reset(); var j = S; S = keep;
        Object.keys(d).forEach(function (k) { j[k] = d[k]; });
        shareInto(j, S); j.asKey = rec.key; j.resumed = true; j.reading = false; j.saving = null;
        if (j.canva) { j.canva.busy = false; j.canva.fetching = false; }
        if (j.screen === 'read' && !j.read && !(j.srcs || []).some(function (r) { return r.snap; })) j.screen = 'start';   // a read that never finished: start again from Start
        var m = /^new-(\d+)$/.exec(j.sel || ''); if (m) newN = Math.max(newN, +m[1]);
        if (!S.sel && !JOBS.length) { S = j; JOBS.push(j); } else JOBS.push(j);
        if (toFront || rec.front) { var prev = S; S = j; shareInto(S, prev); }
        AS.restoring = false; return j;
      }, function (e) { AS.restoring = false; throw e; });
  }
  // ── Task list actions ──
  function asFinish(key, then) {   // v4.12.53: then(job) once it is open
    var r = (AS.list || []).filter(function (x) { return x.key === key; })[0]; if (!r) return;
    if (r.fmt !== AS.fmt) { toast(AS_WORDS.old, 'err'); return; }
    A.tab = 'maker'; adsShowTab();
    var go = function (j) { if (!mount()) return; railOpen = false; switchTo(j); asSaveJob(j); if (then) then(j); };   // saving it again wakes a dormant job
    var j = asJobByKey(key); if (j) { go(j); return; }
    asAllRecs().then(function (recs) { var rec = recs.filter(function (x) { return x.key === key; })[0]; if (!rec) throw new Error('The draft is no longer in this browser.'); return asRestore(rec, true); })
      .then(go).catch(function (e) { toast('The draft did not open: ' + ((e && e.message) || e), 'err'); });
  }
  function asDiscard(key) {
    AS.ask = ''; var j = asJobByKey(key);
    if (j) { doClose(j, true); }   // v4.12.39: discard throws the draft away
    asDel(key).then(function () { toast(AS_WORDS.gone, 'ok'); });
  }
  function thumbFit(host) { if (window.IxAdThumb && IxAdThumb.fit) requestAnimationFrame(function () { IxAdThumb.fit(host); }); }   // v4.12.35: the whole card shows
  var TXA_THUMB_W = 480;   // v4.12.35 · HC-P-AMS6-13: the width the Find card is drawn at before it is scaled into a row
  function rowThumb(o) {   // v4.12.32: every Task list row picture through ix-ad-thumb, in the shape's own proportions (never a blank box)
    if (!window.IxAdThumb) return o.src ? '<img src="' + esc(o.src) + '" alt="">' : '';
    if (o.shape === 'text') return IxAdThumb.html({ shape: 'text', live: { html: txaCardHTML(o.text, o.biz, false), w: TXA_THUMB_W } });   // v4.12.35: the ad itself, scaled
    return IxAdThumb.html({ shape: o.shape, src: o.src, dims: o.shape ? shapeDims(o.shape) : null, biz: o.biz, imgAttrs: o.imgAttrs });
  }
  function asRowsHTML(list, dormant) {
    var DW = AS_WORDS;
    return list.map(function (r) {
      var k = esc(r.key), old = r.fmt !== AS.fmt, end = new Date(new Date(r.savedAt).getTime() + (AS.activeDays + AS.dormantDays) * 86400000);
      var rq0 = r.custId && r.shape ? openReqsFor(r.custId, r.shape)[0] : null, rqW = rq0 ? fillW(DW.reqFor, { who: (A.contact && A.contact.person) || 'the publisher', on: reqDay(rq0.askedAt) }) : '';   // v4.12.54
      var line = old ? esc(DW.old) : esc(fillW(dormant ? DW.dLine : DW.line, { req: rqW, shape: r.shape ? shapeLabel(r.shape) : DW.noShape, step: r.step || 'Start', what: r.what ? ' \u00b7 ' + r.what : '', start: asWhen(asStarted(r)), on: asWhen(r.savedAt, asStarted(r)), end: fmtDate(end) }));   // v4.12.53
      var acts = AS.ask === r.key ? '<span class="q">' + DW.ask + '</span><button type="button" class="ix-btn ix-btn--danger ta-ads-drbtn" data-ads="asDiscardYes" data-v="' + k + '">' + DW.yes + '</button><a href="#" class="ta-ads-drx" data-ads="asDiscardNo">' + DW.no + '</a>'
        : (old ? '' : '<button type="button" class="ix-btn ix-btn--secondary ta-ads-drbtn" data-ads="asFinish" data-v="' + k + '">' + DW.finish + '</button>') + '<a href="#" class="ta-ads-drx" data-ads="asDiscard" data-v="' + k + '">' + DW.discard + '</a>';
      return '<div class="ta-ads-drrow' + (AS.ask === r.key ? ' asking' : '') + '"><span class="tx"><span class="cu" title="' + esc(r.custName || '') + '">' + esc(r.custName || W.newC) + '</span><span class="l2">' + line + '</span></span>' +
        '<span class="th">' + rowThumb({ shape: r.shape, src: r.thumb, text: r.txa, biz: r.custName }) + '</span><span class="pill">' + (dormant ? DW.dPill : DW.pill) + '</span><span class="ac">' + acts + '</span><span></span></div>';
    }).join('');
  }
  function asPanelsHTML() {
    var L = AS.list || [], act = L.filter(function (r) { return !asDormant(r); }), dor = L.filter(asDormant), DW = AS_WORDS, h = '';
    var by = function (a, b) { return String(b.savedAt).localeCompare(String(a.savedAt)); }; act.sort(by); dor.sort(by);
    if (act.length) h += '<div class="ta-ads-dr ta-ads-as"><div class="ta-ads-drh"><h3>' + DW.head + '</h3><span class="n">' + act.length + '</span><span class="s">' + DW.sub + '</span></div>' + asRowsHTML(act, false) + '</div>';
    if (dor.length) h += '<div class="ta-ads-dr ta-ads-asd"><div class="ta-ads-drh"><h3>' + DW.dHead + '</h3><span class="n">' + dor.length + '</span><span class="s">' + DW.dSub + '</span></div>' + asRowsHTML(dor, true) + '</div>';
    return h;
  }
  function asActiveCount() { return (AS.list || []).filter(function (r) { return !asDormant(r); }).length; }
  window.addEventListener('pagehide', function () { if (S && S.sel) asSaveJob(S); });   // best effort on the way out
  function adsBoardRedraw() { if (!A.board || !A.board.rerender) return; clearTimeout(A.rrT); A.rrT = setTimeout(function () { A.board.rerender(); }, 0); }   // v4.12.66
  function adsDraftsRender() { adsBoardRedraw(); }   // v4.12.66: the rows are the board's now (adsWipItems)
  var TRASH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';   // v4.12.67
  // v4.12.20 · the row's picture is the design as it last came back from Canva (ix-canva v0.3.5 GET /draft/png), not Canva's
  // thumbnail, which Canva draws when a design is made (a design started from scratch shows white) and does not redraw.
  function drPngKey(d) { return d.designId + '|' + (d.exportedAt || '') + '|' + (d.canvaUpdated || ''); }   // v4.12.26: a change in Canva asks again
  function adsDraftPngs() {
    (A.drafts.list || []).forEach(function (d) {
      var k = drPngKey(d);
      if (A.drPng[k] || A.drPngBusy[k]) return;
      A.drPngBusy[k] = 1;
      canvaApi('/draft/png?design=' + encodeURIComponent(d.designId) + '&updated=' + encodeURIComponent(d.canvaUpdated || '') + '&shape=' + encodeURIComponent(d.shape || ''), { raw: true }).then(function (blob) {
        A.drPng[k] = URL.createObjectURL(blob); delete A.drPngBusy[k];
        var img = document.querySelector('img[data-drpng="' + d.designId.replace(/"/g, '') + '"]'); if (img) img.src = A.drPng[k];
      }, function (e) {
        log('draft png', d.designId, e && e.message); A.drPngFail[d.designId] = 1; setTimeout(adsDraftsRender, 0);
        if (d.thumb) { var img = document.querySelector('img[data-drpng="' + d.designId.replace(/"/g, '') + '"]'); if (img) img.src = d.thumb; }   // fall back to Canva's thumbnail
      });   // a failed picture is not asked for again until the page reloads
    });
  }
  function adsDraftOpen(designId, mode) {
    var d = (A.drafts.list || []).filter(function (x) { return x.designId === designId; })[0]; if (!d) return;
    var c = custById(d.customer.id); if (!c) { toast(d.customer.name + ' is not one of this page’s customers.', 'err'); return; }
    var sh = d.shape || 'banner';
    A.tab = 'maker'; adsShowTab();
    var open = JOBS.filter(function (j) { return j.canva && j.canva.job && j.canva.job.designId === d.designId; })[0];   // v4.12.24: the tab that already holds this design
    if (open && mount()) { switchTo(open); if (S === open) { S.shape = sh; S.mode = 'canva'; canvaEditAgain(null, { designId: d.designId, shape: sh, jobNo: d.jobNo || '', title: d.title || '' }, { noTab: mode === 'check' }); } return; }
    var again = function () { if (S.canva) S.canva.busy = false; S.shape = sh; S.mode = 'canva'; canvaEditAgain(null, { designId: d.designId, shape: sh, jobNo: d.jobNo || '', title: d.title || '' }, { noTab: mode === 'check', tab: tab0 }); };
    var tab0 = mode !== 'check' ? canvaBlankTab() : null;   // v4.12.87: open on the click; the kept job is read first
    asAllRecs().then(function (recs) { var rec = recs.filter(function (x) { return x.key === AS_CV + d.designId; })[0]; if (!rec || rec.fmt !== AS.fmt) return null; return asRestore(rec, true); })
      .catch(function () { return null; })
      .then(function (j) {
        if (j && mount()) { j.asKey = ''; railOpen = false; switchTo(j); if (S === j) again(); return; }
        fresh(); });
    return;
    function fresh() {
    var it = { kind: 'needed', id: 'draft-' + d.designId, custId: c.id, shape: sh, title: c.name, what: shapeLabel(sh), m: 'Draft in Canva', q: '', coming: false };
    openJob(it, function () { S.shape = sh; S.mode = 'canva'; S.srcs = []; canvaEditAgain(null, { designId: d.designId, shape: sh, jobNo: d.jobNo || '', title: d.title || '' }, { noTab: mode === 'check', tab: tab0 }); });
    }   // v4.12.69: keep the draft's number
  }
  function adsDraftRemove(designId, del) {
    var D = A.drafts, d = (D.list || []).filter(function (x) { return x.designId === designId; })[0]; if (!d) return;
    if (del) { var w = window.open(CANVA_DESIGN_URL.replace('{id}', encodeURIComponent(designId)), '_blank'); if (!w) { toast(DRAFT_WORDS.blocked, 'err'); return; } }   // opened on the click itself, so the browser allows the tab
    D.busy = designId; D.ask = ''; adsDraftsRender();
    canvaApi('/draft/remove', { method: 'POST', body: { designId: designId, customerId: d.customer.id } })
      .then(function () { D.busy = ''; D.list = D.list.filter(function (x) { return x.designId !== designId; }); asDel(AS_CV + designId); adsDraftsRender();   // v4.12.87: the kept job goes too
 toast(del ? DRAFT_WORDS.removedDel : DRAFT_WORDS.removed, 'ok'); })
      .catch(function (e) { D.busy = ''; adsDraftsRender(); toast('The draft was not removed: ' + ((e && e.message) || e), 'err'); });
  }
  function adsOnClick(e) {
    var t = e.target.closest('[data-ads]'); if (!t) return;
    var k = t.getAttribute('data-ads'); e.preventDefault();
    if (k === 'new') { A.page = 'new'; adsRender(); return; }
    if (k === 'tabs') { A.page = 'tabs'; adsRender(); return; }
    if (k === 'tab') { var fromNew = A.page === 'new'; A.tab = t.getAttribute('data-v'); A.page = 'tabs'; adsRender();
      if (fromNew && A.tab === 'maker') setTimeout(function () { if (mount()) openJob({ id: 'new-' + (++newN), custId: '' }); }, 0);   // v4.12.9: the Ad Maker tile starts an ad
      return; }
    if (k === 'drEdit' || k === 'drCheck') { adsDraftOpen(t.getAttribute('data-v'), k === 'drCheck' ? 'check' : 'edit'); return; }   // v4.11.3
    if (k === 'asFinish') { asFinish(t.getAttribute('data-v')); return; }   // v4.12.23
    if (k === 'asDiscard') { AS.ask = t.getAttribute('data-v'); adsDraftsRender(); return; }
    if (k === 'asDiscardNo') { AS.ask = ''; adsDraftsRender(); return; }
    if (k === 'asDiscardYes') { asDiscard(t.getAttribute('data-v')); return; }
    if (k === 'drRemove') { A.drafts.ask = t.getAttribute('data-v'); adsDraftsRender(); return; }
    if (k === 'drRemoveNo') { A.drafts.ask = ''; adsDraftsRender(); return; }
    if (k === 'drRemoveYes') { adsDraftRemove(t.getAttribute('data-v')); return; }
    if (k === 'drRemoveDel') { adsDraftRemove(t.getAttribute('data-v'), true); return; }   // v4.11.6
    if (k === 'form') { if (window.InbxASF && InbxASF.open) { try { InbxASF.open({ mode: 'create', assetType: 'ad' }); } catch (ex) { toast('The ad form did not open: ' + ex.message, 'err'); } } return; }
  }
  function adsMount() {
    var el = adsEl(); if (!el) return false;
    if (A.mounted) { adsShowTab(); if (A.tab === 'all' || A.tab === 'advs') boardReread();   // v4.12.47: read again on each visit
      return true; }
    A.mounted = true; A.pubId = adsPublisher().id; setTimeout(asBoot, 0);   // v4.12.23
    setTimeout(jrBackfillOnce, 4000);   // v4.13.0: once per browser, this browser's jobs go to the job record
    el.addEventListener('click', adsOnClick);
    var q = {}; try { new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; }); } catch (e) {}
    if (q.admaker === 'open') A.tab = /^[0-9a-f]{24}$/.test(q.request || '') ? 'all' : 'maker';   // Quill's deep link opens Ad Maker (v4.12.0: a request waits for the board first)
    if (q.admaker === 'open' && /^[0-9a-f]{24}$/.test(q.request || '')) A.deepReq = q.request;
    adsRender();
    if (q.admaker === 'open' && q.customer && !A.deepReq) setTimeout(function () {   // v4.12.0: a request link opens its request instead (adsDeepReq)
      var c0 = custById(q.customer); if (c0 && q.shape && reuseJob(c0.id, q.shape, '', null)) return; if (c0) openJob({ kind: 'needed', id: 'deep-' + c0.id + '-' + (q.shape || 'any'), custId: c0.id, shape: q.shape || '', title: c0.name, what: q.shape ? shapeLabel(q.shape) : 'Ad', m: 'Opened from Quill', q: '', coming: false }); }, 400);
    return true;
  }
  function adsWire() {
    var open = function () { setTimeout(adsMount, 0); };
    document.querySelectorAll('[data-w-tab="Ads"]').forEach(function (l) { l.addEventListener('click', open); });
    if (/^#ads\b/i.test(location.hash)) {   // v4.12.0: any case (ta-chrome writes #Ads)
      var lk = document.querySelector('.w-tab-link[data-w-tab="Ads"]'); if (lk) { lk.click(); open(); } }
    var pane = adsEl(); if (pane && pane.closest('.w-tab-pane') && pane.closest('.w-tab-pane').classList.contains('w--tab-active')) open();
  }
  // v4.12.44 · the client page's "Make an ad from this": the Ads tab, Ad Maker, a job for the customer with the tile as its source
  function makeFrom(custId, tileId, shapes) {   // v4.13.0: shapes (the client page's Banner · Sidebar · Splash) = one linked job per shape
    shapes = (Array.isArray(shapes) ? shapes : []).filter(function (x, i, a) { return NAME_CODES[x] && a.indexOf(x) === i; });
    var lk = document.querySelector('.w-tab-link[data-w-tab="Ads"]'); if (lk) lk.click();
    var n0 = 0;
    (function waitCust() {   // v4.12.45: the customer list fills from the Ads board once it has read
      if (!custById(custId) && n0++ < 40) { setTimeout(waitCust, 150); return; }
      if (custById(custId)) { makeFromGo(custId, tileId, shapes); return; }
      (window.IxPrintAds ? IxPrintAds.tilesFor(custId) : Promise.resolve([])).then(function (ts) {
        var t = (ts || []).filter(function (x) { return x.id === tileId; })[0] || (ts || [])[0];
        if (!custById(custId)) CUST.push({ id: custId, name: (t && t.customerName) || 'Customer', logo: '', logoLight: '', main: '', accent: '', fontHead: '', fontBody: '', website: '', email: '', phone: '', socials: {}, booking: '', defaultLink: '', publisherId: A.pubId || '' });
        makeFromGo(custId, tileId, shapes);
      }, function () { makeFromGo(custId, tileId, shapes); });
    })();
  }
  function makeFromGo(custId, tileId, shapes) {
    var c = custById(custId), nm = c ? c.name : '', first = (shapes || [])[0] || '', rest = (shapes || []).slice(1);
    A.tab = 'maker'; adsShowTab();
    var it = { kind: 'needed', id: 'inv-' + custId + '-' + (tileId || '') + '-' + Date.now(), custId: custId, shape: first, title: nm, what: first ? shapeLabel(first) : 'From a print ad', m: 'From the Print ads tab', q: '', coming: false };
    var src = { reason: 'hand', source: 'print ad', links: tileId ? [{ kind: 'print_ad', ref: String(tileId) }] : [] };
    if (first) tlWhy(custId, first, src);
    openJob(it, function () {
      var me = S;
      if (first) { S.shape = first; if (rest.length) jobNoGet(first, me).then(function () {   // v4.13.0: the other shapes start now, linked, from the first job's brief
        var j0 = me.jobRecs && me.jobRecs[first], pub = pagePublisher();
        return rest.reduce(function (p, sh) { return p.then(function () {
          return jrCall('/jobs/start', { method: 'POST', body: { publisher: pub, customer: custId, shape: sh, reason: 'hand', source: 'print ad', links: src.links.concat(j0 ? [{ kind: 'job', ref: j0.id }] : []), briefFrom: j0 ? j0.id : undefined }, label: 'Starting the ' + shapeLabel(sh).toLowerCase() });
        }); }, Promise.resolve()).then(function () { jrTasks(); toast(fillW(MAKE_FROM_WORDS.more, { list: rest.map(function (x) { return shapeLabel(x).toLowerCase(); }).join(' and ') }), 'ok'); });
      }).catch(function (e) { toast(fillW(JR_WORDS.fail, { why: (e && e.message) || String(e) }), 'err'); }); }
      S.srcChip = 'print'; S.srcs = [];
      S.startNote = 'Making an ad from ' + (nm || 'the customer') + '\u2019s print ad. Pick the shape, then Read.';
      INV.cust = ''; invLoad(custId);
      var wait = function (n) { if (INV.tiles == null && n < 40) { setTimeout(function () { wait(n + 1); }, 150); return; } if (tileId) invOpen(tileId); else render(); };
      wait(0);
    });
  }
  var MAKE_FROM_WORDS = { more: 'The {list} jobs are started too, from this job’s brief. They are on the Task list.' };   // HC-P-AMS14b-3
  window.IxAdsTab = { mount: adsMount, refresh: function () { if (A.board) A.board.refresh(); jrTasks(); }, makeFrom: makeFrom, _state: function () { return A; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adsWire); else adsWire();

  // ══════════════════════════════════════════════════════════════
  //  Render, events, mount
  // ══════════════════════════════════════════════════════════════
  function toast(msg, kind) { if (window.IxToast && IxToast.show) { try { IxToast.show(msg, kind === 'err' ? 'err' : 'ok', kind === 'err' ? { sticky: true } : undefined); return; } catch (e) {} } log(kind || 'ok', msg); }
  // v4.12.11 · the browser's Back goes back one step (v4.11.5, redone). Chrome allows one new history entry per click on the
  // page; an entry added without one makes Back skip the entry beneath it. So Ad Maker adds ONE entry (the guard) while a job
  // is past Start, only once the page has had a click, and never adds one in the Back handler: after stepping back it moves
  // forward onto the guard again, which adds nothing.
  var guard = false, restoring = false, popping = false;
  function histWants() { return A.tab === 'maker' && (S.screen !== 'start' || !!A.prevTab); }   // v4.12.12: a step to go back to, or a tab to return to
  function histNote() {
    if (popping || guard || !histWants()) return;
    if (history.state && history.state.amGuard) { guard = true; return; }   // already standing on the guard (Forward after Start)
    if (window.navigator && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;   // no click yet: try again on a later render
    try { history.pushState({ amGuard: 1 }, ''); guard = true; } catch (e) { log('history', e); }
  }
  window.addEventListener('popstate', function (e) {
    if (!mounted) return;
    if (restoring) { restoring = false; return; }   // our own move forward onto the guard
    if (e.state && e.state.amGuard) { guard = histWants(); return; }   // the Forward button onto the guard
    if (!guard) return;   // not ours
    guard = false;
    if (A.tab !== 'maker') { history.back(); return; }   // another Ads tab is showing: leave the page
    if (S.screen === 'start') {   // v4.12.12: on Start, go back to the tab Ad Maker was opened from; the next Back leaves
      if (A.prevTab) { A.tab = A.prevTab; adsRender(); } else history.back();
      return;
    }
    var m = document.getElementById(MOUNT_ID), bk = m && m.offsetParent !== null && !S.saving ? m.querySelector('.ix-save-rail [data-act="back"]') : null;
    if (!bk) { history.back(); return; }   // nothing to step back from: leave the page
    popping = true; try { bk.click(); } finally { popping = false; }
    if (histWants()) { guard = true; restoring = true; history.forward(); }   // still past Start, or a tab to return to: stand on the guard again
  });
  function srcDedupe() {   // v4.12.64: one tab per source · v4.12.65: no upload copies of a saved ad
    if (!S.srcs || S.srcs.length < 2) return;
    var seen = {}, front = S.srcs[S.srcAt], out = [], verNames = {};
    S.srcs.forEach(function (r) { if (r && r.kind === 'version') verNames[r.name] = 1; });
    function ghost(r) { var d = r.drop; return (r.kind === 'drop' || r.kind === 'paste') && d && !d.file && !d.pages && !d.print && verNames[r.name]; }
    S.srcs.forEach(function (r) { var k = r && (r.key || (r.kind + '|' + r.id)); if (!r || seen[k] || ghost(r)) return; seen[k] = 1; out.push(r); });
    if (out.length === S.srcs.length) return;
    S.srcs = out; var at = front ? out.indexOf(front) : -1;
    if (at < 0 && front) out.forEach(function (r, i) { if ((r.key || (r.kind + '|' + r.id)) === (front.key || (front.kind + '|' + front.id))) at = i; });
    S.srcAt = at > -1 ? at : 0;
  }
  function render() {
    srcDedupe();
    histNote();
    jobNoAuto();   // v4.12.63
    // v2.0.2: every column keeps its scroll position across a re-render (a click on a sidebar draft used to jump the centre back to the top)
    var keep = {}; ['am-left', 'am-main', 'am-right'].forEach(function (k) { var el = document.querySelector('#' + MOUNT_ID + ' .am-col.' + k); keep[k] = el ? el.scrollTop : 0; });
    var v = { start: vStart, read: vRead, clean: vClean, improvewait: vImproveWait, drafts: vPick, make: vPick, pick: vPick, finetune: vMake, tune: vMake, fix: vTune, save: vSave, setup: vSetup, canva: vCanva, check: vCheck, txa: vTxa, picture: vPicture }[S.screen] || vStart;   // v4.12.80: picture   // v4.11.0: the Canva screens   // v3.0.0 · v4.2.0: clean
    if (S.screen === 'fix' && S.reading) { shell(colh(W.fixing) + '<div class="am-prog"><b>Rebuilding the version from its recipe</b><div class="bar"><i></i></div></div>', barHTML('', ghost('startCancel', W.cancel))); return; }   // v4.13.8: the one save rail
    v();
    if (S.sel) asSchedule();   // v4.12.23: autosave
    Object.keys(keep).forEach(function (k) { var el = document.querySelector('#' + MOUNT_ID + ' .am-col.' + k); if (el && keep[k]) el.scrollTop = keep[k]; });
    if (S.screen === 'start' && (S.src === 'drop' || S.src === 'paste' || S.srcChip === 'upload') && !S.drop) wireDrop();
    if (S.screen === 'picture') finWire();   // v4.12.80
  }
  function wireDrop() {
    var z = document.getElementById('am-dropzone'), f = document.getElementById('am-file'); if (!z || !f) return;
    z.addEventListener('click', function (e) { if (e.target.closest('.am-revert') || e.target === f || e.target.closest('[data-act="pickFile"]')) return; if (z.classList.contains('am-paste')) { z.focus(); if (e.detail > 1) f.click(); return; } f.click(); });
    if (z.classList.contains('am-paste')) { z.addEventListener('paste', takePaste); z.focus(); }
    f.addEventListener('change', function () { takeFile(f.files && f.files[0]); });
    z.addEventListener('dragover', function (e) { e.preventDefault(); z.classList.add('over'); });
    z.addEventListener('dragleave', function () { z.classList.remove('over'); });
    z.addEventListener('drop', function (e) { e.preventDefault(); z.classList.remove('over'); takeFile(e.dataTransfer.files && e.dataTransfer.files[0]); });
  }
  function startItem(it) {   // v3.0.0: the shape is picked on Start every time
    S.startNote = '';
    S.sel = it.id; S.custId = it.custId || ''; S.custPre = S.custId; S.shape = '';
    S.shapeLock = (it.kind === 'needed' || it.kind === 'note') && !it.coming && /^(banner|sidebar|splash|text)$/.test(it.shape || '') ? it.shape : '';   // v4.12.42: a queue job comes with its shape
    if (S.shapeLock) S.shape = S.shapeLock;
    S.slotShape = (it.shape === 'banner' || it.shape === 'sidebar') ? it.shape : ''; S.src = ''; S.drop = null; S.box = null; S.boxed = false; S.col = { main: '', accent: '' }; S.fromVersion = ''; S.err = '';
  }
  function go(screen) { S.screen = screen; render(); }
  function srcKey() { return [S.custId, S.src, S.fromVersion, S.drop && S.drop.name, S.box ? JSON.stringify(S.box) : ''].join('|'); }   // v2.8.3
  // v2.8.3: a new shape keeps the source and the read; only the proposals go. Kept ones are asked about first.
  function changeShape(sh) {
    if (!sh || sh === S.shape) return;
    var nk = S.ed ? keptItems().length : 0;
    var doIt = function () { S.shape = sh; S.drafts = null; S.draftErr = ''; S.ed = null; S.short = { banner: [], sidebar: [] }; S.savePick = { banner: [], sidebar: [] }; render(); };
    if (!nk) { doIt(); return; }
    var was = S.shape ? shapeLabel(S.shape).toLowerCase() : 'proposal';
    confirmBox('Change to ' + shapeLabel(sh).toLowerCase() + '?', 'Your ' + nk + ' kept ' + was + (nk > 1 ? 's' : '') + ' will be dropped. The wording and what was read off the ad stay.', 'Keep the ' + was, 'Change to ' + shapeLabel(sh).toLowerCase(), doIt);
  }
  function confirmBox(title, body, noWord, yesWord, ok) {
    var ov = document.createElement('div'); ov.className = 'ix-overlay am-ov';
    ov.innerHTML = '<div class="ix-modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '" style="max-width:480px"><div class="ix-modal-banner ix-modal-banner--alert">' + esc(title) + '</div>' +
      '<div class="ix-modal-body"><p style="margin:0">' + esc(body) + '</p></div><div class="ix-modal-footer"><div class="ix-modal-footer-right">' +
      '<button type="button" class="ix-btn ix-btn--secondary" data-k="no">' + esc(noWord) + '</button> <button type="button" class="ix-btn ix-btn--danger" data-k="yes">' + esc(yesWord) + '</button></div></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b && e.target !== ov) return; ov.remove(); if (b && b.getAttribute('data-k') === 'yes') ok(); });
  }
  function onClick(e) {
    if (e.target && e.target.type === 'file') return;   // v4.0.11: the file input's own click (Choose a file) must not be caught, or its dialog never opens
    var tb = e.target.closest('[data-tab],[data-tabx]');   // v2.8.0: tabs
    if (tb) { var tj = JOBS[+(tb.getAttribute('data-tab') || tb.getAttribute('data-tabx'))]; if (!tj) return; if (tb.hasAttribute('data-tabx')) closeJob(tj, true); else switchTo(tj); return; }
    var t = e.target.closest('[data-act],[data-na],[data-src],[data-ver],[data-piece],[data-drop-piece],[data-step],[data-shape],[data-fw],[data-photo],[data-pick],[data-mshape],[data-pair],[data-sug],[data-pk],[data-sl]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (t.hasAttribute('data-na')) { var it = needsAll().all.filter(function (x) { return x.id === t.getAttribute('data-na'); })[0]; if (!it) return; if (it.err) { loadNeeds().then(render); render(); return; }   // v4.10.5: a Could-not-read row reads again
      openJob(it, it.kind === 'sent' ? function () { openFix(it); } : null); return; }   // v2.8.0
    if (S.sel) S.touched = true;   // v4.12.53: worked on (kept in the browser from now on)
    if (t.hasAttribute('data-shape')) { changeShape(t.getAttribute('data-shape')); return; }   // v2.8.3
    if (t.hasAttribute('data-fw')) { var fw = itemById(+t.getAttribute('data-fw')); if (fw) setForward(fw); render(); return; }
    if (t.hasAttribute('data-src')) { S.src = t.getAttribute('data-src'); S.drop = null; S.box = null; S.boxed = false; S.fromVersion = ''; render(); return; }
    if (t.hasAttribute('data-drop-piece')) { var di = +t.getAttribute('data-drop-piece'), dp = S.pics.filter(function (p) { return p.i === di; })[0]; if (dp && !dp.mediaId) { S.pics = S.pics.filter(function (p) { return p.i !== di; }); S.marks = S.marks.filter(function (m, k) { return S.pics.some(function (p) { return p.marked && p.bbox && p.bbox[0] === m.x && p.bbox[1] === m.y; }); }); if (S.photo && S.photo.i === di) { S.photo = S.photoFound ? Object.assign({}, S.photoFound) : null; S.usePhoto = !!(S.photo && !S.photo.whole); } } render(); return; }
    if (t.hasAttribute('data-piece')) { S.src = 'piece'; S.fromPiece = t.getAttribute('data-piece'); S.drop = null; S.fromVersion = ''; render(); return; }
    if (t.hasAttribute('data-ver')) { var v = versionsOf(S.custId).filter(function (x) { return x.id === t.getAttribute('data-ver'); })[0]; if (v) { S.src = 'version'; S.drop = null; loadVersion(v); } render(); return; }
    if (t.hasAttribute('data-step')) { var sn = +t.getAttribute('data-step'); if (!canStep(sn)) return; if (textMode()) { if (sn === 2) txaInit(); go({ 1: 'start', 2: 'txa', 3: 'save' }[sn]); return; } if (finMode()) { if (sn === 2) finToPicture(); else if (sn === 3) finGoCheck(); else go(FIN_SCREEN[sn]); return; } if (canvaMode()) { go(CANVA_SCREEN[sn]); return; } if (improveMode()) { go({ 1: 'start', 2: 'read', 3: 'finetune', 4: 'save' }[sn]); return; } if (sn === 3) { openClean(); return; } if (S.screen === 'clean' && sn > 3) return; go(STEP_SCREEN[sn]); return; }   // v4.2.0
    if (t.hasAttribute('data-photo')) { S.usePhoto = t.getAttribute('data-photo') === '1'; render(); return; }
    if (t.hasAttribute('data-mshape')) { S.markShape = t.getAttribute('data-mshape'); render(); return; }
    if (t.hasAttribute('data-pick')) { var pk = S.pics[+t.getAttribute('data-pick')]; if (pk) { S.photo = Object.assign({}, pk); S.usePhoto = !pk.whole; var fx = S.ed && forward(); if (fx) { pushHist(); fx.picRef = picKey(pk); fx.picImg = pk.img; repaint(fx); } } render(); return; }   // v4.0.3
    if (t.hasAttribute('data-pair')) { S.fontPair = t.getAttribute('data-pair'); render(); return; }
    if (t.hasAttribute('data-sug')) { var h = t.getAttribute('data-sug'); if (!S.col.main) S.col.main = hex(h); else if (!S.col.accent) S.col.accent = hex(h); render(); return; }
    if (t.hasAttribute('data-pk')) { var p = t.getAttribute('data-pk').split(':'), arr = S.short[p[0]], i = +p[1], at = arr.indexOf(i); if (at > -1) arr.splice(at, 1); else arr.push(i); render(); return; }
    if (t.hasAttribute('data-sl')) { if (e.target.closest('label')) return; var q = t.getAttribute('data-sl').split(':'); S.ed.sel = q[0]; if (q[0] === 'banner') S.ed.b = +q[1]; else S.ed.s = +q[1]; render(); return; }
    if (!act) return;
    e.preventDefault();
    switch (act) {
      case 'newC': openJob({ id: 'new-' + (++newN), custId: '' }); break;   // v2.8.0: a job of its own
      case 'goTasks': A.tab = 'all'; adsShowTab(); break;   // v4.12.74: S11 step 4
      case 'exFix': savedFix(); break;   // v4.12.74: Edit in Canva on a saved ad
      case 'exRemake': savedRemake(); break;   // v4.12.76
      case 'startCancel': closeJob(S, !!(S.asKey && S.resumed)); break;   // v4.12.42: a reopened draft is kept; a new job is thrown away   // v2.8.0: Cancel on Start closes the job
      case 'custCancel': S.custId = S.custPre; S.changeCust = false; render(); break;
      case 'changeCust': S.changeCust = !S.changeCust; render(); break;
      case 'logoSwapOn': S.logoSwap = true; render(); if (S.ed) repaintAll(); break;
      case 'logoSwapOff': S.logoSwap = false; S.logoSwapKeep = false; render(); if (S.ed) repaintAll(); break;
      case 'colCancel': S.col[t.getAttribute('data-k')] = ''; render(); break;
      case 'srcCancel': S.src = ''; S.drop = null; S.box = null; S.fromVersion = ''; S.fromPiece = ''; render(); break;
      case 'clients': var lk = document.querySelector('.w-tab-link[data-w-tab="Clients"]'); if (lk) lk.click(); break;
      case 'toRead':
        if (textMode()) { txaInit(); var nP = !S.txa.print; if (nP) S.txa.print = { reqId: S.req ? S.req.id : '', state: 'find', run: null, img: '', tiles: null, err: '', use: true, at: '' }; go('txa'); if (nP) txaPrintFind(); break; }   // v4.12.29 · v4.12.51: the print card on every text job
        absorbDrop();
        if (S.readKey && S.readKey === srcsKey() && !S.err && !S.reading) { go('read'); break; }   // v3.1.0: same sources: no second read
        S.readKey = srcsKey(); S.srcs.forEach(function (r) { r.snap = null; }); S.pool = null; S.srcAt = 0; useSource(S.srcs[0]);
        runSourceRead();
        if (scratchOnly() && S.screen === 'read') { var nx = document.querySelector('#' + MOUNT_ID + ' .ix-save-rail [data-act="toDrafts"]'); if (nx) nx.click(); }   // v4.12.14: nothing to read; go on
        break;
      case 'readBox': S.boxed = true; readAd(); break;
      case 'wholePage': S.box = null; S.boxed = true; readAd(); break;
      case 'boxCancel': S.box = null; render(); break;
      case 'savePieces': savePieces(); break;
      case 'photoMark': S.photoMark = true; S.markBox = null; S.marks = []; S.screen = 'read'; render(); break;
      case 'photoMarkCancel': S.photoMark = false; S.markBox = null; render(); break;
      case 'markBoxCancel': S.markBox = null; render(); break;
      case 'photoMarkUse': if (S.markBox && photoSource()) { var mb0 = S.markBox, round = S.markShape === 'circle', mcv = round ? cropToEllipse(photoSource(), mb0) : cropToCanvas(photoSource(), mb0);
          var piece = { i: S.pics.length, img: mcv, kind: round ? 'graphic' : 'photo', shape: round ? 'circle' : 'rect', label: W.markedByYou + ' ' + (S.marks.length + 1), url: '', nativeWidth: mcv.width, subject: null, bbox: [mb0.x, mb0.y, mb0.w, mb0.h], whole: false, marked: true, cutout: round };
          S.pics.push(piece); S.marks.push({ x: mb0.x, y: mb0.y, w: mb0.w, h: mb0.h, shape: piece.shape }); S.photo = Object.assign({}, piece); S.usePhoto = true; tickedPics(); if (S.ticks.indexOf(picKey(piece)) < 0) S.ticks.push(picKey(piece));   // v4.0.3: ticked for concepts
          savePiece(piece, cartIndex(piece)).then(function (id) { partsOf().pics[id] = true; return loadMedia(); }).then(function () { render(); }).catch(function (e) { toast('The piece was not saved to the customer: ' + ((e && e.message) || e), 'err'); }); }   // v4.12.78: a cut is a part at once
        S.markBox = null; render(); break;
      case 'photoRevert': S.photo = S.photoFound ? Object.assign({}, S.photoFound) : null; S.usePhoto = !!(S.photo && !S.photo.whole); render(); break;
      case 'pagePrev': S.page = Math.max(1, S.page - 1); if (S.drop) S.drop.page = S.page; S.box = null; render(); break;
      case 'pageNext': S.page = Math.min(S.drop.pages, S.page + 1); if (S.drop) S.drop.page = S.page; S.box = null; render(); break;
      case 'printOpen': printOpen(t.getAttribute('data-v'), +t.getAttribute('data-p') || 1); break;   // v4.12.43
      case 'invOpen': invOpen(t.getAttribute('data-v')); break;   // v4.12.44
      case 'readAgain': S.err = ''; S.readFresh = true; readAd(); break;   // v4.0.9: always afresh
      case 'back': if (S.screen === 'check' && S.canva && S.canva.existing) { A.tab = 'all'; adsShowTab(); break; }
                   if (finMode()) { go({ picture: 'start', check: 'picture', save: 'check' }[S.screen] || 'start'); break; }   // v4.12.80   // v4.12.74: a saved ad came from the Task list
                   if (textMode() && S.screen === 'txa') { if (S.txa && S.txa.existing) { A.tab = 'all'; adsShowTab(); break; } go('start'); break; } if (canvaMode()) { if (S.screen === 'canva') canvaPollStop(); go({ read: 'start', setup: scratchOnly() ? 'start' : 'read', canva: 'setup', check: (S.canva && S.canva.job) ? 'canva' : 'setup', save: 'check' }[S.screen] || 'start'); break; } if (improveMode() && (S.screen === 'finetune' || S.screen === 'tune')) { go('read'); break; } if (improveMode() && S.screen === 'save') { go('finetune'); break; } if ((S.screen === 'pick' || S.screen === 'drafts' || S.screen === 'make') && S.cleanReady) { openClean(); break; } go({ read: 'start', clean: 'read', drafts: 'read', make: 'read', pick: 'read', finetune: 'pick', tune: 'pick', save: (S.ed && forward()) ? 'finetune' : 'pick' }[S.screen] || 'start'); break;   // v3.0.0 · v4.2.0: Pick goes back to Clean up
      case 'wCancel': var k = t.getAttribute('data-k'); S.words[k] = S.base[k]; render(); break;
      case 'logoCancel': S.logoUse = 'file'; S.logoScope = 'version'; render(); if (S.ed) repaintAll(); break;
      case 'logoPrint': S.logoUse = 'print'; S.logoScope = 'version'; render(); if (S.ed) repaintAll(); break;
      case 'srcTypeCancel': S.srcType = S.srcType0; render(); break;   // v2.7.1
      case 'readCancel': SLOTS.forEach(function (sl) { S.words[sl[0]] = S.base[sl[0]]; }); render(); break;
      case 'draftsCancel': S.short = { banner: [], sidebar: [] }; render(); break;
      case 'toSave': S.saving = null; go('save'); break;
      case 'toDrafts': { snapActive();   // v4.2.0
        if (canvaMode()) { if (!S.ed) applyPool(); else mergeSources(); if (!S.canva || S.canva.job) S.canva = { ticks: null }; go('setup'); break; }   // v4.11.0: the Canva path: Read leads to Clean up when the ad's layout was read, else straight to Pick
        if (S.ed && !S.ed.clean) S.keptStash = keptItems().slice();
        if (improveMode()) { if (S.ed && !S.ed.clean && S.improveKey === cleanKey() && forward()) { go('finetune'); break; } if (!S.ed) applyPool(); else mergeSources(); startImprove(); break; }   // v4.3.0
        var ck0 = cleanKey(), wasEd = !!S.ed;
        if (S.cleanReady && S.cleanKey === ck0 && wasEd) { mergeSources(); openClean(); break; }
        if (!S.ed) applyPool(); else { mergeSources(); var ld = S.pool && S.pool.lead && S.pool.lead.snap; if (ld) { S.whole = ld.whole; S.srcType = ld.srcType; S.srcType0 = ld.srcType0; } }   // the as-is candidate is the first source again
        if (S.cleanKey !== ck0) { S.cleanReady = false; S.cleanSr = null; S.cleanSr0 = null; S.cleanOut = null; S.cleanTouched = false; S.cleanStep = null; S.magicLead = null; }
        if (S.cleanReady && S.cleanKey === ck0) { openClean(); break; }
        if (layoutLead()) { S.cleanKey = ck0; openClean(); break; }
        if (S.ed && !S.ed.clean && S.drafts && S.draftSig === inputSig()) { S.keptStash = null; go('pick'); break; }   // v4.0.3: same inputs, same concepts
        buildConcepts(); } break;
      case 'toPick': go('pick'); break;
      case 'contactBoth': case 'contactAd': { S.contactDecide = S.contactDecide || {}; var ck = t.getAttribute('data-k'), cv = ck.slice(ck.indexOf('|') + 1), cf = ck.slice(0, ck.indexOf('|')); S.contactDecide[ck] = act === 'contactBoth' ? 'both' : 'ad'; if (cf === 'phone' || cf === 'website') { S.words[cf] = cv; if (S.base) S.base[cf] = cv; }
        if (act === 'contactBoth') { var fdc = {}; fdc[cf] = cv; S.contactDecide[ck] = 'saving'; write114(fdc, 'contact check').then(function () { S.contactDecide[ck] = 'written'; toast('Customer record updated: ' + cf + ' ' + cv + '.', 'ok'); render(); }).catch(function (e) { S.contactDecide[ck] = 'both'; toast('The customer was not updated yet (' + e.message + ') It will be tried again on Save.', 'err'); render(); }); }   // v4.0.11: at once
        render(); } break;   // v4.0.0
      case 'picTick': { var tp = (S._poolPics || [])[+t.getAttribute('data-v')]; if (tp) { tickedPics(); var tk = picKey(tp), at = S.ticks.indexOf(tk); if (at > -1) S.ticks.splice(at, 1); else S.ticks.push(tk); } render(); } break;   // v4.0.3
      case 'contactRec': { S.contactDecide = S.contactDecide || {}; var rk = t.getAttribute('data-k'), rf = rk.slice(0, rk.indexOf('|')), rc = cust() || {}, rv = rc[rf] || '';   // v4.10.6: the record's value into the ad's wording
        if (rv && (rf === 'phone' || rf === 'website')) { S.contactDecide[rk] = 'rec'; S.words[rf] = rv; if (S.base) S.base[rf] = rv; }
        render(); } break;
      case 'contactUndo': { var uk = t.getAttribute('data-k'), uf = uk.slice(0, uk.indexOf('|')), uv = uk.slice(uk.indexOf('|') + 1);
        if (S.contactDecide && S.contactDecide[uk] === 'rec' && (uf === 'phone' || uf === 'website')) { S.words[uf] = uv; if (S.base) S.base[uf] = uv; }   // v4.10.6: the ad's own value back
        if (S.contactDecide) delete S.contactDecide[uk]; render(); } break;
      case 'partTick': { var P9 = partsOf(), pk9 = t.getAttribute('data-k'), pv9 = t.getAttribute('data-v');   // v4.12.78
        if (pk9 === 'logo') P9[pv9] = !P9[pv9]; else if (pk9 === 'pic') P9.pics[pv9] = !P9.pics[pv9]; else if (pk9 === 'person') P9.people[pv9] = !P9.people[pv9]; else if (pk9 === 'word') P9.words[pv9] = P9.words[pv9] === false;
        render(); } break;
      case 'partAdd': partAddPick(); break;   // v4.12.78
      case 'cvwTick': { var wr = cvwRows()[+t.getAttribute('data-v')]; if (wr) wr.on = !wr.on; render(); } break;   // v4.12.78
      case 'cvwCancel': { var wc = cvwRows()[+t.getAttribute('data-v')]; if (wc) wc.text = wc.orig; render(); } break;
      case 'cvwAdd': { var wl = cvwRows(), nk = 'extra' + (wl.filter(function (q) { return q.extra; }).length + 1); wl.push({ k: nk, slot: CVW_WORDS.extra, text: '', orig: '', from: 'you', on: true, extra: true }); render(); later(function () { var tas = document.querySelectorAll('#' + MOUNT_ID + ' [data-cvw]'); if (tas.length) tas[tas.length - 1].focus(); }); } break;
      case 'cvwDrop': { cvwRows().splice(+t.getAttribute('data-v'), 1); render(); } break;
      case 'srcChip': S.srcChip = t.getAttribute('data-v'); if (S.srcChip === 'upload') { S.src = 'drop'; S.drop = null; S.srcPasting = false; }
        if (S.srcChip === 'none' && !S.srcs.some(function (r) { return r.kind === 'none'; })) { var scn = srcRecFor('none', 'scratch'); if (scn) S.srcs.push(scn); }   // v4.12.78: No look
        if (S.srcChip === 'scratch' && !S.srcs.some(function (r) { return r.kind === 'none' && r.id === 'scratch'; })) { var scr = srcRecFor('none', 'scratch'); if (scr) S.srcs.push(scr); }   // v4.12.13: the chip picks Scratch
        render(); break;   // v3.1.0
      case 'srcToggle': { var sk = t.getAttribute('data-k'), sv = t.getAttribute('data-v'), at = -1; S.srcs.forEach(function (r, i) { if (r.kind === sk && r.id === sv) at = i; }); if (at > -1) S.srcs.splice(at, 1); else { var rec = srcRecFor(sk, sv); if (rec) S.srcs.push(rec); } render(); } break;
      case 'srcDrop': S.srcs.splice(+t.getAttribute('data-v'), 1); render(); break;
      case 'pickFile': { var fi = document.getElementById('am-file'); if (fi) fi.click(); } break;
      case 'srcTab': { snapActive(); var ti2 = +t.getAttribute('data-v'), r2 = S.srcs[ti2]; if (!r2) break; S.srcAt = ti2; useSource(r2); if (r2.snap) { restoreSnap(r2); S.screen = 'read'; render(); } else { S.read = null; S.srcCanvas = null; S.verImg = null; runSourceRead(); } } break;
      case 'srcRole': { var ri = +t.getAttribute('data-v'), rr = t.getAttribute('data-r'); if (rr === 'design') S.srcs.forEach(function (q) { if (roleOf(q) === 'design') q.role = 'use'; }); S.srcs[ri].role = rr; mergeSources(); if (S.ed) { S.ed = null; S.drafts = null; } render(); } break;   // v3.1.1
      case 'railOpen': railOpen = true; render(); break;
      case 'railClose': railOpen = false; render(); break;
      case 'asisParts': asisParts(itemById(+t.getAttribute('data-id'))); break;   // v4.13.4
      case 'tuneItem': { var ti = itemById(+t.getAttribute('data-id')); if (ti && ti.famOf) ti = itemById(ti.famOf) || ti; if (ti) { /* v4.1.0: a variation opens its main one */ setForward(ti); S.ed.piece = null; S.ed.open = S.ed.open || 'words'; go('finetune'); } } break;
      case 'hideItem': { var hi = itemById(+t.getAttribute('data-id')); if (hi) { hi.hidden = !hi.hidden; if (hi.hidden) { hi.kept = false; syncSavePick(); } } render(); } break;   // v4.0.11
      case 'showHidden': S.showHidden = !S.showHidden; render(); break;
      case 'keepItem': { var ki = itemById(+t.getAttribute('data-id')); if (ki) setKept(ki, !ki.kept); render(); } break;
      case 'grpOpen': S.ed.open = S.ed.open === t.getAttribute('data-v') ? '' : t.getAttribute('data-v'); S.ed.piece = null; render(); break;
      case 'alignPick': each(function (x) { var av = t.getAttribute('data-v'); if (av) x.sr.align = av; else delete x.sr.align; }); render(); break;
      case 'behindPick': each(function (x) { if (t.getAttribute('data-v') === 'on') x.sr.behind = { op: 0.75 }; else delete x.sr.behind; }); render(); break;
      case 'panelPick': each(function (x) { var pk2 = t.getAttribute('data-k'), pv2 = t.getAttribute('data-v'); if (pk2 === 'shared') { if (pv2) x.sr.shared = { color: hex(pv2) }; else delete x.sr.shared; } else { var pp2 = pieceOf(x.sr, styleKey(x, pk2)); pp2.fill = pv2 ? hex(pv2) : ''; tidy(x.sr, styleKey(x, pk2)); } }); render(); break;
      case 'pcColour': each(function (x) { var pk3 = styleKey(x, t.getAttribute('data-k')), pp3 = pieceOf(x.sr, pk3); pp3.color = t.getAttribute('data-v') ? hex(t.getAttribute('data-v')) : ''; tidy(x.sr, pk3); }); render(); break;
      case 'borderPick': each(function (x) { var bv2 = +t.getAttribute('data-v'); if (bv2) x.sr.border = { w: bv2 }; else delete x.sr.border; }); render(); break;
      case 'radiusPick': each(function (x) { var rv = t.getAttribute('data-v'); if (rv) x.sr.radius = rv; else delete x.sr.radius; }); render(); break;
      case 'grpCancel': { var gk = t.getAttribute('data-v'); each(function (x) { grpKeys(gk).forEach(function (k) { if (k === 'style') { x.sr.style = JSON.parse(JSON.stringify(x.sr0.style || {})); } else if (k === 'sizes') { x.sr.sizes = JSON.parse(JSON.stringify(x.sr0.sizes || {})); } else if (x.sr0[k] === undefined) delete x.sr[k]; else x.sr[k] = JSON.parse(JSON.stringify(x.sr0[k])); }); }); if (gk === 'words') { S.words = JSON.parse(JSON.stringify(S.ed.w0)); S.ed.head = S.ed.head0; repaintAll(); } render(); } break;
      case 'nextShape': { var made = S.ed ? keptItems()[0] : null, was = S.shape, other = was === 'banner' ? 'sidebar' : 'banner';   // v3.0.1
        if (made && made.paint && made.paint.canvas) S.srcCanvas = made.paint.canvas;
        if (canvaMode() && S.canva && S.canva.img) { S.srcCanvas = imgToCanvas(S.canva.img); S.canva = { ticks: null }; }   // v4.11.0
        if (finMode()) { S.saving = null; S.shape = other; S.canva = finCv(); S.startNote = fillW(FIN_WORDS.nextNote, { shape: other, was: was }); go('start'); break; }   // v4.12.80: a finished picture is one shape only
        S.saving = null; S.shape = other; S.drafts = null; S.draftErr = ''; S.ed = null; S.short = { banner: [], sidebar: [] }; S.savePick = { banner: [], sidebar: [] };
        S.startNote = 'Making the ' + other + ' from the ' + was + ' you just saved. Its wording, photo and logo carry over; Read shows that ' + was + '.';
        go('start'); } break;
      case 'toTune': go('make'); break;
      case 'tuneCancel': if (S.screen === 'fix') { closeJob(S, false); } else { S.ed.B.concat(S.ed.S).forEach(function (x) { x.sr = JSON.parse(JSON.stringify(x.sr0)); }); S.words = JSON.parse(JSON.stringify(S.ed.w0)); S.ed.head = S.ed.head0; (S.tiles || []).forEach(function (q) { q.role = q.role0; q.bump = null; }); repaintAll(); render(); } break;
      case 'keep': { var kx = forward(); if (kx) setKept(kx, !kx.kept); render(); } break;   // v4.1.0: kept = a proof (Send unless four are already going)
      case 'addTray': S.ed.addTray = !S.ed.addTray; render(); break;
      case 'addPhotoX': { var fxp = forward(), pp = allPics()[+t.getAttribute('data-v')]; if (!fxp || !pp) break; pushHist(); S.ed.piece = addPhoto(fxp, pp); S.ed.addTray = false; repaint(fxp); render(); } break;
      case 'addLogoX': { var fxl = forward(); if (!fxl) break; var cl0 = cust() || {}; if (!(cl0.logo || cl0.logoLight || S.logoNewUrl)) { toast('This customer has no logo file on their record.', 'err'); break; } pushHist(); S.ed.piece = addLogo(fxl); repaint(fxl); render(); } break;
      case 'moreTools': S.ed.more = !S.ed.more; render(); break;
      case 'addShape': case 'addBorder': case 'addBorderCol': { var fxa = forward(), aa = addOf(fxa, t.getAttribute('data-k')), av = t.getAttribute('data-v'); if (!aa) break; pushHist();
        if (act === 'addShape') { aa.shape = av; if (av === 'circle') { var sd = Math.min(aa.w, aa.h); aa.w = sd; aa.h = sd; } } else if (act === 'addBorder') { aa.bw = +av || 0; } else aa.bc = av;
        repaint(fxa); render(); } break;
      case 'addShapeX': { var fsx = forward(); if (!fsx) break; pushHist(); S.ed.piece = addShapePiece(fsx, t.getAttribute('data-v')); repaint(fsx); render(); } break;   // v4.2.0
      case 'addFill': { var fxf = forward(), af = addOf(fxf, t.getAttribute('data-k')); if (!af) break; pushHist(); af.fill = t.getAttribute('data-v') === 'none' ? 'none' : t.getAttribute('data-v'); repaint(fxf); render(); } break;
      case 'addCancel': { var fxk = forward(), ak = t.getAttribute('data-k'), o9 = S.ed.aOrig; if (!fxk || !o9 || o9.id !== ak || !o9.snap) break; pushHist(); var sn9 = JSON.parse(o9.snap), at9 = fxk.sr.adds.map(function (q) { return q.id; }).indexOf(ak); if (at9 > -1) { fxk.sr.adds.splice(at9, 1); fxk.sr.adds.splice(Math.min(o9.at < 0 ? at9 : o9.at, fxk.sr.adds.length), 0, sn9.a); } fxk.sr.style = fxk.sr.style || {}; fxk.sr.sizes = fxk.sr.sizes || {}; if (sn9.st) fxk.sr.style[ak] = sn9.st; else delete fxk.sr.style[ak]; if (sn9.sz != null) fxk.sr.sizes[ak] = sn9.sz; else delete fxk.sr.sizes[ak]; repaint(fxk); render(); } break;
      case 'layer': { var fxy = forward(), ly = t.getAttribute('data-k'); if (!fxy) break; pushHist(); if (layerMove(fxy, ly, t.getAttribute('data-v'))) { repaint(fxy); render(); } } break;
      case 'needPick': { var nv = t.getAttribute('data-v'); if (nv === 'finished') { if (FINISHED_READY) finishedAdStart(); break; } if (S.mode !== nv) { if (S.canva && S.canva.fin) S.canva = null;   // v4.12.80
 S.mode = nv; if (S.ed) { S.ed = null; S.drafts = null; S.cleanReady = false; } } render(); } break;   // v4.3.0
      case 'advAsk': askAdvice(); break;
      case 'kitOn': case 'kitOff': { var kx = forward(); if (!kx || !kx.sr.magic) break; pushHist(); var kids = t.getAttribute('data-v').split(','); if (act === 'kitOn') { kitPut(kx, kids, null); S.ed.piece = kids[0]; } else { kids.forEach(function (id) { pieceOf(kx.sr, id).show = false; }); if (kids.indexOf(S.ed.piece) > -1) S.ed.piece = null; } repaint(kx); render(); } break;   // v4.5.0
      case 'kitMore': { var mx = forward(); if (!mx || !mx.sr.magic) break; pushHist(); kitMore(mx, t.getAttribute('data-k'), t.getAttribute('data-v')); repaint(mx); render(); } break;   // v4.5.1
      case 'kitNewLine': { var nx = forward(), inp = document.getElementById('am-kitnew'), tx = inp && inp.value.trim(); if (!nx || !nx.sr.magic || !tx) break; pushHist(); var sel = magicEl(nx, S.ed.piece); if (sel && sel.k === 'text' && sel.panel) S.ed.piece = sel.panel; var nid = mAddLine(nx, tx); S.ed.piece = nid; repaint(nx); render(); } break;
      case 'tb': { var op9 = t.getAttribute('data-op');
        if (op9 === 'cropStart') { cropStart(); break; } if (op9 === 'cropDone') { cropEnd(true); break; } if (op9 === 'cropCancel') { cropEnd(false); break; } if (op9 === 'replace') { pickReplacement(S.ed.piece); break; }   /* v4.9.0 */
        if (op9 === 'newline') { var nl = document.getElementById('am-tbline'), nx9 = forward(); if (nl && nl.value.trim() && nx9) { pushHist(); var nid9 = mAddLine(nx9, nl.value.trim()); S.ed.piece = nid9; repaint(nx9); render(); } break; } tbApply(op9, t.getAttribute('data-v')); } break;   // v4.7.0
      case 'addOwnPic': pickOwnPicture(); break;   // v4.8.0
      case 'addCut': cutOutAdd(t.getAttribute('data-k')); break;
      case 'addSharpen': { var sx9 = forward(); if (sx9) conditionAdd(sx9, t.getAttribute('data-k')); } break;
      case 'railOpen': S.railOpen = true; render(); break;
      case 'kitButton': { var bx9 = forward(), bt = t.getAttribute('data-v'); if (!bt) { var bi = document.getElementById('am-kitbtn'); bt = bi && bi.value.trim(); } if (!bx9 || !bx9.sr.magic || !bt) break; pushHist(); S.ed.piece = kitAddButton(bx9, bt); repaint(bx9); render(); } break;   // v4.6.0
      case 'kitSocial': addSocial(t.getAttribute('data-v')); break;
      case 'ungroup': { var ux = forward(), um = ux && magicEl(ux, t.getAttribute('data-k')); if (!um || !um.grp) break; pushHist(); var gid = um.grp; ux.sr.magic.els.forEach(function (o) { if (o.grp === gid) delete o.grp; }); render(); } break;
      case 'origToggle': S.origHide = !S.origHide; render(); break;
      case 'kitBg': { var bx = forward(); if (!bx || !bx.sr.magic) break; pushHist(); var mg = bx.sr.magic; if (t.getAttribute('data-v') === 'off') { mg.bgOff = true; mg.bg = '#FFFFFF'; } else { delete mg.bgOff; mg.bg = mg.bg0 || mg.bg; } repaint(bx); render(); } break;
      case 'phoneSel': S.ed.piece = t.getAttribute('data-k'); render(); break;   // v4.4.1
      case 'phoneFix': { var pk1 = t.getAttribute('data-k'), fx1 = forward(); if (!fx1) break; pushHist(); if (phoneTo(fx1, pk1)) { S.ed.piece = pk1; repaint(fx1); } render(); } break;
      case 'phoneFixAll': { var fx2 = forward(); if (!fx2) break; pushHist(); var any2 = false; smallOnPhone(fx2).forEach(function (q) { if (phoneTo(fx2, q.key)) any2 = true; }); if (any2) repaint(fx2); render(); } break;
      case 'advApply': { var axx = forward(), ai9 = +t.getAttribute('data-v'), sg = S.adv && S.adv.list[ai9]; if (!axx || !sg) break; pushHist(); applyAdvice(axx, sg); sg.done = true; repaint(axx); render(); } break;
      case 'advIgnore': { var sg2 = S.adv && S.adv.list[+t.getAttribute('data-v')]; if (sg2) sg2.done = true; render(); } break;
      case 'cleanGo': cleanGo(); break;
      case 'cleanCancel': cleanReset(); break;
      case 'cleanSkip': S.cleanReady = false; S.cleanSr = null; S.cleanOut = null; S.cleanTouched = false; buildConcepts(); break;
      case 'tileToggle': { var tt = tileById(t.getAttribute('data-k')); if (!tt) break; if (tt.role !== 'none') setTileRole(tt, 'none'); else if (tt.bump) tilePutBack(tt); else setTileRole(tt, tt.last || 'supporting'); applyTiles(); render(); } break;
      case 'tilePutBack': { var tb9 = tileById(t.getAttribute('data-k')); if (tb9) { tilePutBack(tb9); applyTiles(); render(); } } break;
      case 'tileCancel': { var tc9 = tileById(t.getAttribute('data-k')); if (tc9) { tileCancel(tc9); applyTiles(); render(); } } break;
      case 'tilesCancel': (S.tiles || []).forEach(function (q) { q.role = q.role0; q.bump = null; }); applyTiles(); render(); break;
      case 'fcFix': { var rr9 = rowsToSave()[+t.getAttribute('data-i')]; if (!rr9) break; var ff9 = finalFlags(rr9.x, +t.getAttribute('data-i')).filter(function (q) { return q.key0 === t.getAttribute('data-k'); })[0]; if (!ff9) break; S.fc.busyFix = ff9.key0; render(); applyFix(rr9.x, ff9).then(function () { if (ff9.ai) S.fc.ignored[ff9.key0] = 1; S.fc.busyFix = ''; render(); }); } break;
      case 'fcIgnore': S.fc.ignored[t.getAttribute('data-k')] = 1; render(); break;
      case 'fcAsk': askSecondLook(); break;
      case 'addCrop': { var fxc = forward(), ac = addOf(fxc, t.getAttribute('data-k')); if (ac) openCrop(fxc, ac); } break;
      case 'famVar': { var fp = forward(); if (!fp) break; if (fp.famOf) fp = itemById(fp.famOf) || fp; if (fp.sr.magic) break; var vh = t.getAttribute('data-v'), arrF = cardShape(fp) === 'banner' ? S.ed.B : S.ed.S;
        if (!fp.kept) setKept(fp, true);
        var nv = { id: S.ed.next++, sr: JSON.parse(JSON.stringify(fp.sr)), sr0: JSON.parse(JSON.stringify(fp.sr)), paint: fp.paint, label: colourWord(vh) + ' \u00b7 variation of ' + (fp.label || '').split(' \u00b7 ')[0], famOf: fp.id, vary: { bg: vh } };
        arrF.splice(arrF.indexOf(fp) + 1 + famVars(fp).length, 0, nv); setKept(nv, true); if (nv.send === false) toast('Four proofs of this shape are already going; this one is held. Switch another to Hold to send it.', 'ok');
        repaint(fp); render(); } break;
      case 'famDetach': { var dv = itemById(+t.getAttribute('data-id')); if (!dv) break; delete dv.famOf; delete dv.vary; dv.label = (dv.label || '').replace(' \u00b7 variation of ', ' \u00b7 from '); dv.sr0 = JSON.parse(JSON.stringify(dv.sr)); setForward(dv); render(); } break;
      case 'famRemove': { var rv = itemById(+t.getAttribute('data-id')); if (!rv) break; var arrR = cardShape(rv) === 'banner' ? S.ed.B : S.ed.S, fw0 = forward(); arrR.splice(arrR.indexOf(rv), 1); if (fw0) setForward(fw0); syncSavePick(); render(); } break;
      case 'proofSend': { var py = itemById(+t.getAttribute('data-id')); if (!py) break; var want = t.getAttribute('data-v') === '1'; if (want && py.send === false && sendCount(cardShape(py)) >= PROOF_MAX) { toast('Four ' + cardShape(py) + ' proofs are already going. Hold one first.', 'err'); break; } py.send = want; render(); } break;
      case 'unkeep': { var ux = itemById(+t.getAttribute('data-id')); if (ux) { ux.kept = false; syncSavePick(); } render(); } break;
      case 'putBack': setForward(null); render(); break;
      case 'fontPick': each(function (x) { var kf = styleKey(x, S.ed.piece), pf = pieceOf(x.sr, kf), fv = t.getAttribute('data-v'); if (fv) { pf.font = fv; var pr = FONT_PAIRS.filter(function (q) { return q.head === fv; })[0]; if (pr && kf === 'headline') pf.weight = pr.headWeight; else delete pf.weight; IxAdLayouts.ensureFont(fv); } else { delete pf.font; delete pf.weight; } x._fontRetry = false; tidy(x.sr, kf); }); render(); break;
      case 'cloneItem': { var co = forward(); if (!co) break; var cc = { id: S.ed.next++, sr: JSON.parse(JSON.stringify(co.sr)), sr0: JSON.parse(JSON.stringify(co.sr)), paint: co.paint, label: (co.label || '').replace(/ \u00b7 clone.*$/, '') + ' \u00b7 clone', kept: false };
        (S.ed.sel === 'banner' ? S.ed.B : S.ed.S).push(cc); setForward(cc); syncSavePick(); render(); } break;
      case 'variation': { var cv0 = forward(); if (!cv0) break; if (!cv0.sr.magic) { var vp = itemById(cv0.famOf) || cv0, have = famVars(vp).map(function (v) { return v.vary && v.vary.bg; }).concat([hex(vp.sr.bg || '')]); swatchList().map(function (q) { return q[0]; }).filter(function (h, i, a) { return h && a.indexOf(h) === i && have.indexOf(h) < 0; }).slice(0, 3).forEach(function (h) { var b0 = document.createElement('button'); b0.setAttribute('data-act', 'famVar'); b0.setAttribute('data-v', h); onClick({ target: b0, preventDefault: function () {} }); }); break; }   // v4.1.0: variations join the family
        var pal = swatchList().map(function (q) { return q[0]; }).filter(function (h) { return h !== hex(cv0.sr.bg || ''); }).slice(0, 3);
        var arr = S.ed.sel === 'banner' ? S.ed.B : S.ed.S, keepers = arr.filter(function (y) { return y.kept || y === cv0; });
        var vs = pal.map(function (h) { var sr = JSON.parse(JSON.stringify(cv0.sr)); sr.bg = h; return { id: S.ed.next++, sr: sr, sr0: JSON.parse(JSON.stringify(sr)), paint: cv0.paint, label: colourWord(h) + ' \u00b7 variation of ' + (cv0.label || '').split(' \u00b7 ')[0], kept: false }; });
        arr.length = 0; keepers.concat(vs).forEach(function (y) { arr.push(y); }); setForward(cv0); syncSavePick();
        layoutInput().then(function (input) { S.input = input; return Promise.all(vs.map(function (y) { return IxAdLayouts.paint(input, y.sr).then(function (p) { y.paint = p; }); })); }).then(function () { render(); }).catch(function (er) { toast(er.message, 'err'); });
        render(); } break;
      case 'bgCount': each(function (x) { if (t.getAttribute('data-v') === '2') { if (!x.sr.bg2) x.sr.bg2 = { color: hex(colours().accent) || hex(colours().main) || '#333333', w: 0.35, side: 'right' }; } else delete x.sr.bg2; }); render(); break;
      case 'bg2Colour': each(function (x) { if (!x.sr.bg2) x.sr.bg2 = { w: 0.35, side: 'right' }; x.sr.bg2.color = hex(t.getAttribute('data-v')); }); render(); break;
      case 'bg2Side': each(function (x) { if (x.sr.bg2) x.sr.bg2.side = t.getAttribute('data-v'); }); render(); break;
      case 'layoutBack': each(function (x) { x.sr.layout = x.sr0.layout; x.sr.crop = x.sr0.crop ? JSON.parse(JSON.stringify(x.sr0.crop)) : null; }); render(); break;
      case 'fCancel': var fk = t.getAttribute('data-k'); S.words[fk] = S.ed.w0[fk]; repaintAll(); render(); break;
      case 'headCancel': S.ed.head = S.ed.head0; repaintAll(); render(); break;
      case 'cropCancel': each(function (x) { if (x.sr.crop && x.sr0.crop) x.sr.crop = JSON.parse(JSON.stringify(x.sr0.crop)); }); render(); break;
      case 'pickPiece': S.ed.piece = t.getAttribute('data-v') || null; if (S.crop && S.crop.id !== S.ed.piece) S.crop = null; render(); break;
      case 'pCorner': { var ck2 = t.getAttribute('data-k'), cv2 = t.getAttribute('data-v'); each(function (x) { var pp = pieceOf(x.sr, ck2); if (cv2 === 'square') delete pp.corner; else pp.corner = cv2; tidy(x.sr, ck2); }); render(); } break;   // v4.0.3
      case 'pImprove': improvePicture(t.getAttribute('data-k')); break;
      case 'pImproveShow': { var ik = t.getAttribute('data-k'), io = S.improve && S.improve[ik]; if (io) { io.on = t.getAttribute('data-v') === 'after'; applyImprove(ik); } } break;
      case 'askGo': askGo(); break;   // v4.0.5
      case 'sugYes': { var sk2 = t.getAttribute('data-k'), sv2 = t.getAttribute('data-v'); each(function (x) { if (!x.sr.magic) return; if (sv2 === 'lines') { mRemoveIds(x, x.sr.magic.els.filter(function (m) { return m.k === 'text' && m.panel === sk2 && mShown(x, m.id); }).map(function (m) { return m.id; })); } else if (sv2 === 'remove' && magicEl(x, sk2)) { mRemoveIds(x, [sk2]); } else if (sv2 === 'remove') { pieceOf(x.sr, sk2).show = false; } else { x.sr.sizes = x.sr.sizes || {}; x.sr.sizes[sk2] = LARGER_STEP; var pp = pieceOf(x.sr, sk2); pp.dh = (+pp.dh || 0) + 12; } }); render(); } break;   // v4.0.6
      case 'sugNo': { var fxn = forward(); if (fxn) { fxn.sugNo = fxn.sugNo || {}; fxn.sugNo[t.getAttribute('data-k')] = true; } render(); } break;
      case 'pFill': { var fk2 = t.getAttribute('data-k'), fv2 = t.getAttribute('data-v'); each(function (x) { var pp = pieceOf(x.sr, fk2); if (fv2) pp.fill = fv2; else delete pp.fill; tidy(x.sr, fk2); }); render(); } break;
      case 'mStep': { var fxs = forward(); if (fxs && fxs.sr.magic) { fxs.mstep = t.getAttribute('data-v'); } render(); } break;   // v4.0.7
      case 'mRemove': { var rk7 = t.getAttribute('data-k'); each(function (x) { mRemoveIds(x, [rk7]); }); if (S.ed.piece === rk7) S.ed.piece = null; render(); } break;   // v4.0.11
      case 'mBack': { var bk7 = t.getAttribute('data-k'); each(function (x) { var pp7 = pieceOf(x.sr, bk7); delete pp7.show; tidy(x.sr, bk7); }); S.ed.piece = bk7 === 'mbg' ? null : bk7; render(); } break;
      case 'mAddLine': { var fx7 = forward(); if (!fx7 || !fx7.sr.magic) break; pushHist(); var into7 = magicEl(fx7, S.ed.piece), nid7 = mAddLine(fx7, t.getAttribute('data-v')); if (!(into7 && into7.k === 'panel')) S.ed.piece = nid7; repaint(fx7); render(); } break;   // a box stays selected, so lines stack inside it
      case 'mAddBox': { var fx8 = forward(); if (!fx8 || !fx8.sr.magic) break; pushHist(); var bid = mNewId(fx8), lastP = -1; fx8.sr.magic.els.forEach(function (m, i) { if (m.k === 'panel') lastP = i; }); fx8.sr.magic.els.splice(lastP + 1, 0, Object.assign({ id: bid, k: 'panel', color: t.getAttribute('data-v'), shape: 'rect', added: true }, NEW_BOX)); S.ed.piece = bid; repaint(fx8); render(); } break;
      case 'mAddLogo': { var fx9 = forward(); if (!fx9 || !fx9.sr.magic) break; pushHist(); var lid = mNewId(fx9); fx9.sr.magic.els.push(Object.assign({ id: lid, k: 'image', use: 'logo', what: 'logo', label: 'customer logo', added: true }, logoBox(NEW_LOGO)));   /* v4.6.0: the file's own proportions */ S.ed.piece = lid; repaint(fx9); render(); } break;
      case 'mClear': cleanMagic(t.getAttribute('data-k'), true); break;
      case 'mLift': liftBox(t.getAttribute('data-k')); break;   // v4.0.9
      case 'mCutOut': cutOut(t.getAttribute('data-k')); break;
      case 'mUncut': { var uk = t.getAttribute('data-k'); allCards().forEach(function (y) { var q = magicEl(y, uk); if (q) q.cut = false; }); repaintAll(); render(); } break;
      case 'mCleanPic': cleanMagic(t.getAttribute('data-k'), false); break;
      case 'pCleanPhoto': cleanPhoto(); break;
      case 'magicAdd': { var line = t.getAttribute('data-v'), fx4 = forward(); if (!fx4 || !fx4.sr.magic) break; pushHist(); var nid = 'a' + (fx4.sr.magic.els.length + 1) + '_' + Date.now() % 1000; fx4.sr.magic.els.push({ id: nid, k: 'text', txt: line, x: 0.05, y: 0.72, w: 0.6, h: 0.16, font: 'sans', weight: 700, italic: false, color: null, align: 'left', lines: 1 }); S.ed.piece = nid; repaint(fx4); render(); } break;
      case 'askMic': askMic(); break;
      case 'askHints': S.ask.hints = !S.ask.hints; render(); break;
      case 'askUse': S.ask.text = t.getAttribute('data-v'); S.ask.hints = false; render(); break;
      case 'askFor': S.ask = S.ask || { text: '', busy: false, err: '', target: null, hints: false, listening: false }; S.ask.target = +t.getAttribute('data-id'); render(); later(function () { var ta = document.getElementById('am-askt'); if (ta) { ta.focus(); ta.scrollIntoView({ block: 'center' }); } }); break;
      case 'askClear': S.ask.target = null; render(); break;
      case 'layerEyeM': { var mk = t.getAttribute('data-k'); each(function (x) { var pp = pieceOf(x.sr, mk); if (pp.show === false) delete pp.show; else pp.show = false; tidy(x.sr, mk); }); render(); } break;   // v4.0.6
      case 'elToggle': S.ed.elOpen = S.ed.elOpen === false; render(); break;   // v4.0.3
      case 'undo': { var eu = S.ed; if (eu && eu.hist && eu.hist.length) { var cur = snapHist(); applySnap(eu.hist.pop()); eu.fut = (eu.fut || []).concat([cur]); } render(); } break;   // v4.0.0
      case 'redo': { var er = S.ed; if (er && er.fut && er.fut.length) { var cur2 = snapHist(); applySnap(er.fut.pop()); er.hist = (er.hist || []).concat([cur2]); } render(); } break;
      case 'resetAll': each(function (x) { x.sr = JSON.parse(JSON.stringify(x.sr0)); }); S.ed.piece = null; render(); break;
      case 'layerEye': { var lk = t.getAttribute('data-k'); each(function (x) { var kk = styleKey(x, lk); if (isExtra(x, lk)) { x.sr.style = x.sr.style || {}; var on0 = x.sr.style[lk] && x.sr.style[lk].show === true; if (on0) delete x.sr.style[lk]; else x.sr.style[lk] = Object.assign({}, x.sr.style[lk] || {}, { show: true }); } else { var pp = pieceOf(x.sr, kk); if (pp.show === false) delete pp.show; else pp.show = false; tidy(x.sr, kk); } }); render(); } break;
      case 'pReset': { var rk = t.getAttribute('data-k') || S.ed.piece; each(function (x) { var kk = styleKey(x, rk); if (rk === 'photo') { x.sr.crop = JSON.parse(JSON.stringify(x.sr0.crop || x.sr.crop)); return; } if (x.sr.style) { if (x.sr0.style && x.sr0.style[kk]) x.sr.style[kk] = JSON.parse(JSON.stringify(x.sr0.style[kk])); else delete x.sr.style[kk]; } if (x.sr.sizes) { if (x.sr0.sizes && x.sr0.sizes[kk] != null) x.sr.sizes[kk] = x.sr0.sizes[kk]; else delete x.sr.sizes[kk]; } }); render(); } break;
      case 'pSize': { var sk = S.ed.piece, sd = +t.getAttribute('data-v'); each(function (x) { var kk = styleKey(x, sk); x.sr.sizes = x.sr.sizes || {}; x.sr.sizes[kk] = clamp((x.sr.sizes[kk] != null ? x.sr.sizes[kk] : 1) + sd, IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX); }); render(); } break;
      case 'pZoom': { var zd = +t.getAttribute('data-v'); each(function (x) { if (!x.sr.crop) return; x.sr.crop.zoom = clamp((x.sr.crop.zoom || 1) + zd, 1, 4); }); render(); } break;
      case 'pFit': each(function (x) { if (x.sr.crop) { x.sr.crop.zoom = 1; x.sr.crop.cx = 0.5; x.sr.crop.cy = 0.5; } }); render(); break;
      case 'delSel': { var dk = S.ed.piece, fxd = forward(); if (!dk || !fxd) break; if (addOf(fxd, dk)) { pushHist(); fxd.sr.adds = fxd.sr.adds.filter(function (a) { return a.id !== dk; }); if (fxd.sr.style) delete fxd.sr.style[dk]; S.ed.piece = null; repaint(fxd); render(); break; } var hb2 = document.querySelector('#' + MOUNT_ID + ' .am-ftb [data-act="pHide"]'); if (hb2) hb2.click(); } break;   // v4.1.0
      case 'pHide': { var hk = S.ed.piece, fxh = forward(); if (fxh && fxh.sr.magic && magicEl(fxh, hk)) { each(function (x) { if (magicEl(x, hk)) mRemoveIds(x, [hk]); }); S.ed.piece = null; render(); break; }   // v4.0.11
        each(function (x) { var kk = styleKey(x, hk); if (isExtra(x, hk)) { if (x.sr.style) delete x.sr.style[hk]; } else { pieceOf(x.sr, kk).show = false; } }); S.ed.piece = null; render(); } break;
      case 'addExtra': (function () { var k = t.getAttribute('data-v'); each(function (x) { x.sr.style = x.sr.style || {}; x.sr.style[k] = Object.assign({}, x.sr.style[k] || {}, { show: true }); }); S.ed.piece = k; })(); render(); break;
      case 'removeExtra': (function () { var k = t.getAttribute('data-v'); each(function (x) { if (x.sr.style) delete x.sr.style[k]; if (x.sr.sizes) delete x.sr.sizes[k]; }); S.ed.piece = null; })(); render(); break;
      case 'logoVariant': each(function (x) { var pv2 = pieceOf(x.sr, 'logo'), vv = t.getAttribute('data-v'); if (vv) pv2.variant = vv; else delete pv2.variant; tidy(x.sr, 'logo'); }); render(); break;
      case 'nudgeX': each(function (x) { var kn = styleKey(x, S.ed.piece), pn = pieceOf(x.sr, kn); pn.dx = (+pn.dx || 0) + (+t.getAttribute('data-v')) * IxAdLayouts.CONST.NUDGE_STEP; tidy(x.sr, kn); }); render(); break;   // v3.1.1
      case 'nudge': each(function (x) { var kn = styleKey(x, S.ed.piece), pn = pieceOf(x.sr, kn); pn.dy = (+pn.dy || 0) + (+t.getAttribute('data-v')) * IxAdLayouts.CONST.NUDGE_STEP; tidy(x.sr, kn); }); render(); break;
      case 'pieceColour': case 'pieceFill': each(function (x) { var kp = styleKey(x, S.ed.piece), pp = pieceOf(x.sr, kp); pp[act === 'pieceFill' ? 'fill' : 'color'] = hex(t.getAttribute('data-v')); tidy(x.sr, kp); }); render(); break;
      case 'pieceClear': each(function (x) { var kq = styleKey(x, S.ed.piece), pq = pieceOf(x.sr, kq); delete pq[t.getAttribute('data-k')]; tidy(x.sr, kq); }); render(); break;
      case 'pieceCancel': each(function (x) { var kr = t.getAttribute('data-k'); if (x.sr.style) delete x.sr.style[kr]; if (x.sr0.style && x.sr0.style[kr]) { x.sr.style = x.sr.style || {}; x.sr.style[kr] = JSON.parse(JSON.stringify(x.sr0.style[kr])); } x.sr.sizes[kr] = x.sr0.sizes[kr] != null ? x.sr0.sizes[kr] : 1; tidy(x.sr, kr); }); render(); break;
      case 'bgPick': each(function (x) { var bv = t.getAttribute('data-v'); if (bv === 'custom') x.sr.bg = hex(colours().main) || '#333333'; else if (bv) x.sr.bg = bv; else delete x.sr.bg; }); render(); break;
      case 'bgColour': each(function (x) { if (x.sr.magic && x.sr.magic.flat) x.sr.magic.bg = hex(t.getAttribute('data-v')); else x.sr.bg = hex(t.getAttribute('data-v')); }); render(); break;   // v4.4.0: a rebuilt ad's flat colour
      case 'platePick': each(function (x) { var pv = t.getAttribute('data-v'); if (pv === 'auto') delete x.sr.plate; else x.sr.plate = pv === 'on'; }); render(); break;
      case 'layoutCancel': each(function (x) { if (x.sr0.bg) x.sr.bg = x.sr0.bg; else delete x.sr.bg; if (x.sr0.bg2) x.sr.bg2 = JSON.parse(JSON.stringify(x.sr0.bg2)); else delete x.sr.bg2; if (typeof x.sr0.plate === 'boolean') x.sr.plate = x.sr0.plate; else delete x.sr.plate; }); render(); break;
      case 'approveRow': approveRow(+t.getAttribute('data-i')); break;
      case 'approveRowHold': approveRow(+t.getAttribute('data-i'), true); break;   // v4.11.3
      case 'whatCancel': if (S.canva) { S.canva.what = null; S.canva.to = ''; render(); } break;
      case 'whatPick': if (S.canva) { S.canva.what = t.getAttribute('data-v'); render(); } break;   // v4.12.32: the rail's What happens list
      case 'railWhat': if (window.IxSaveRail) IxSaveRail.open('am', 'choice'); break;   // v4.12.32: Save with nothing picked opens the list
      case 'txaJump': (function () { var f = document.querySelector('#' + MOUNT_ID + ' [data-txa="' + t.getAttribute('data-v') + '"]'); if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.focus(); } })(); break;   // v4.12.32
      case 'szCancel': each(function (x) { x.sr.sizes[t.getAttribute('data-k')] = 1; }); render(); break;
      case 'doSave': S.clickWarned = false; doSave(); break;
      case 'saveBack': { var fromSv = S.saving && S.saving.from; S.saving = null; S.screen = fromSv || 'save'; render(); break; }   // v4.12.8: back to the screen before Save
      case 'cvTick': { var cvk = t.getAttribute('data-v'); canvaTicked(); S.canva.ticks[cvk] = !S.canva.ticks[cvk]; render(); } break;   // v4.11.0
      case 'cvCopy': { var ctx0 = canvaWordsText(); (navigator.clipboard ? navigator.clipboard.writeText(ctx0) : Promise.reject()).then(function () { toast(CANVA_WORDS.copied, 'ok'); }, function () { toast('Could not copy. Select the list and copy it by hand.', 'err'); }); } break;
      case 'cvGo': if (S.canva && cvHas(S.canva) && !S.canva.busy) overPick(); else canvaGo(); break;   // v4.12.94: Start over asks (v4.12.101: canvaGo also asks when the number has a design on the Task list)
      case 'cvOpen': if (S.canva && S.canva.editUrl) window.open(S.canva.editUrl, '_blank'); break;
      case 'cvFetch': if (S.canva) S.canva.found = { here: true, gen: VIS.gen, why: '' }; canvaFetch(); break;   // v4.12.102: you pressed it, so you are here
      case 'cvAsk': canvaAsk(); break;
      case 'cvAgain': if (S.canva && S.canva.editUrl) { S.canva.quiet = false; S.screen = 'canva'; S.canva.seenExport = S.canva.job && S.canva.job.exportedAt; render(); window.open(S.canva.editUrl, '_blank'); canvaPollStart(); } break;
      case 'cvSave': canvaSave(); break;
      case 'finNext': finToPicture(); break;   // v4.12.80: the finished-ad path
      case 'finLink': { var fu = document.getElementById('am-finurl'); finLink(fu ? fu.value : ''); } break;
      case 'finClear': finClear(); break;
      case 'finCheck': finGoCheck(); break;
      case 'finClick': go('picture'); break;
      case 'pfSend': { var pq = cvPages().filter(function (q) { return q.n === +t.getAttribute('data-n'); })[0], on1 = t.getAttribute('data-v') === '1';
        if (pq && on1 && !pq.send && cvSend().length >= PROOF_MAX) { toast(fillW(CANVA_MORE_WORDS.full, { max: PROOF_MAX }), 'err'); break; }   // v4.13.0: the sheet holds four
        if (pq) { pq.send = on1; pfLead(); render(); } } break;   // v4.12.56
      case 'pfUse': cvPages().forEach(function (q) { q.send = q.n === +t.getAttribute('data-n'); }); pfLead(); render(); break;
      case 'pfRun': if (S.canva) { S.canva.runPage = +t.getAttribute('data-n'); render(); } break;
      case 'txaSave': txaSave(); break;   // v4.12.29 · the text ad tool
      case 'txaDraft': txaDraft(); break;
      case 'jobDiscard': (function (j) { confirmBox('Discard this draft?', 'The ' + (shapeLabel(j.shape || 'banner') || 'ad').toLowerCase() + ' job for ' + ((withS(j, cust) || {}).name || 'this customer') + ' closes and is thrown away. Nothing has been saved to the site.', 'Keep it', 'Discard draft', function () { doClose(j, true); toast(AS_WORDS.gone, 'ok'); }); })(S); break;   // v4.12.54
      case 'txaPrintRead': txaPrintRead(); break;   // v4.12.51 · from the print ad
      case 'txaPrintPick': txaPrintPick(+t.getAttribute('data-v')); break;
      case 'txaPrintT': if (S.txa && S.txa.print) { S.txa.print.use = !S.txa.print.use; render(); } break;
      case 'txaPrintOpen': (function () { var P = S.txa && S.txa.print, r = P && P.run; if (r && r.pdfUrl) window.open(r.pdfUrl + '#page=' + (r.pdfPage || r.page || 1), '_blank', 'noopener'); })(); break;
      case 'txaPrintRetry': if (S.txa && S.txa.print) { S.txa.print.state = 'find'; S.txa.print.img = ''; txaPrintFind(); } break;
      case 'txaUse': (function () { var o = S.txa.opts[+t.getAttribute('data-v')]; if (!o) return; S.txa.used = +t.getAttribute('data-v'); S.txa.title = o.title; S.txa.text = o.text; S.txa.meta = o.meta; S.txa.base = { title: o.title, text: o.text, meta: o.meta }; render(); })(); break;
      case 'txaCancel': S.txa.title = S.txa.base.title; S.txa.text = S.txa.base.text; S.txa.meta = S.txa.base.meta; render(); break;
      case 'txaWeb': S.txa.useWeb = !S.txa.useWeb; render(); break;
      case 'txaOldT': S.txa.useOld = !S.txa.useOld; render(); break;
      case 'txaAdd': S.txa.adding = true; render(); setTimeout(function () { var ta = document.getElementById('am-txa-paste'); if (ta) ta.focus(); }, 0); break;
      case 'txaAddCancel': S.txa.adding = false; render(); break;
      case 'txaPasteOk': (function () { var ta = document.getElementById('am-txa-paste'), v = ta ? ta.value.trim() : ''; if (!v) return; S.txa.pasted.push({ kind: 'text', text: v.slice(0, 4000) }); S.txa.adding = false; render(); })(); break;
      case 'txaPic': txaAddPic(); break;
      case 'txaUnpaste': S.txa.pasted.splice(+t.getAttribute('data-v'), 1); render(); break;
      case 'doFix': doFix(); break;
      case 'again': doClose(S, true); canvaPollStop(); loadNeeds().then(render); loadAds().then(render); loadMedia().then(render); loadPeople().then(render); if (window.IxAdsTab) IxAdsTab.refresh(); A.tab = 'all'; A.page = 'tabs'; adsRender(); break;   // v4.12.1: back to the All ads tab   // v2.8.0: the saved job closes; the lists reload
    }
  }
  // v2.7.0: the business name slot is filled from the customer unless the read supplied one
  function businessDefault() { var c0 = cust() || {}; if (!S.words.business && c0.name) { S.words.business = c0.name; S.base.business = c0.name; S.from.business = 'From the customer'; } }
  // ── v3.1.0 · several sources ─────────────────────────────
  function srcRecFor(kind, id) {
    var c = cust() || {};
    if (kind === 'version') { var v = versionsOf(c.id).filter(function (x) { return x.id === id; })[0]; return v ? { key: 'v|' + id, kind: 'version', id: id, name: v.name, thumb: v.banner || v.sidebar || '' } : null; }
    if (kind === 'piece') { var q = piecesOf(c.id).filter(function (x) { return x.id === id; })[0]; return q ? { key: 'p|' + id, kind: 'piece', id: id, name: q.name, thumb: q.url } : null; }
    if (kind === 'none') return { key: 'none', kind: 'none', id: 'scratch', name: 'Scratch', thumb: '' };
    return null;
  }
  // ══════════════════════════════════════════════════════════════
  //  v4.12.43 · A PRINT ISSUE AS A SOURCE
  //  The issues are the Print Issues tab's rows on this page (.slate-item, the ALLOCATIONS mirror): one issue per
  //  data-source, kept only when a row carries the stored PDF (data-print-pdf-url). A print-ad row names its customer
  //  (data-suggested-customer, free text) and page (data-pdf-page, else data-page).
  // ══════════════════════════════════════════════════════════════
  var PRINT_W = { none: 'No print issues with a stored PDF on this title yet. Take one in on the Print Issues tab.',
    mine: ' in print', mineNone: 'No print ads found for this customer at intake. Open any issue and find the page.', all: 'All issues',
    page: 'page', pages: 'pages', opening: 'Opening the issue\u2026', size: { full: 'full page', half: 'half page', third: 'third page', quarter: 'quarter page', eighth: 'eighth page' } };
  function printIssues() {
    var by = {}, order = [];
    Array.prototype.forEach.call(document.querySelectorAll('.slate-item'), function (el) {
      var g = function (a) { return String(el.getAttribute(a) || '').trim(); };
      if (!g('data-name')) return;
      var src = g('data-source'); if (!src) return;
      var I = by[src];
      if (!I) { I = by[src] = { key: src, name: '', pages: 0, pdf: '', cover: '', ads: [] }; order.push(src); }
      if (!I.name) I.name = g('data-issue-name') || g('data-print-issue-name');
      if (!I.pages) I.pages = parseInt(g('data-issue-pages') || g('data-print-issue-pages'), 10) || 0;
      if (!I.pdf) I.pdf = g('data-print-pdf-url');
      if (!I.cover) I.cover = g('data-cover-url');
      var ty = g('data-type').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      if (ty === 'print-ad') {
        var pg = parseInt(g('data-pdf-page'), 10) || parseInt(g('data-page'), 10) || 0;
        if (pg) I.ads.push({ page: pg, cust: g('data-suggested-customer'), size: g('data-ad-size').toLowerCase() });
      }
    });
    return order.map(function (k) { return by[k]; }).filter(function (I) { return I.pdf; })
      .sort(function (a, b) { return issueTime(b.name, b.key) - issueTime(a.name, a.key) || (a.key < b.key ? 1 : a.key > b.key ? -1 : 0); });   // v4.12.48: newest month first
  }
  function issueTime(name, key) {   // v4.12.48: "December 2026" (the issue name), else a month and year in the file name ("_Dec26")
    var t = Date.parse(String(name || '').replace(/\s*[-\u2013\u00b7]\s*\w+$/, '')); if (!isNaN(t)) return t;
    var m = /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s_-]*(\d{2,4})/i.exec(String(key || '') + ' ' + String(name || ''));
    if (m) { var y = +m[2]; if (y < 100) y += 2000; t = Date.parse(m[1] + ' 1, ' + y); if (!isNaN(t)) return t; }
    return 0;
  }
  function nameKey(x) { return String(x || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(llc|inc|co|the|corp|ltd)\b/g, ' ').replace(/[^a-z0-9]+/g, ''); }
  function sameCust(a, b) { var x = nameKey(a), y = nameKey(b); if (!x || !y) return false; if (x === y) return true; var s0 = x.length < y.length ? x : y, l0 = s0 === x ? y : x; return s0.length >= 6 && l0.indexOf(s0) === 0; }
  function printAdsOf(c) {
    if (!c) return [];
    var out = [], seen = {};
    printIssues().forEach(function (I) { I.ads.forEach(function (a) { if (!sameCust(a.cust, c.name)) return; var k = I.key + '|' + a.page; if (seen[k]) return; seen[k] = 1; out.push({ issue: I, page: a.page, size: a.size }); }); });
    return out;
  }
  function printPicked(I, page) { return (S.srcs || []).some(function (r) { return r.drop && r.drop.print && r.drop.key === I.pdf && (page == null || r.drop.page0 === page); }); }
  function printStrip(c, tile) {
    var iss = printIssues(); if (!iss.length) return '<div class="am-srcl">' + PRINT_W.none + '</div>';
    var mine = printAdsOf(c), h = '';
    var t = function (I, page, meta) {
      var on = printPicked(I, page);
      return '<button type="button" class="am-st' + (on ? ' on' : '') + '" data-act="printOpen" data-v="' + esc(I.key) + '" data-p="' + page + '" title="' + esc(I.name || I.key) + '"><span class="ck">' + (on ? '\u2713' : '') + '</span><span class="bx">' + (I.cover ? '<img src="' + esc(I.cover) + '" alt="">' : '<i></i>') + '</span><b>' + esc(I.name || I.key) + '</b><small>' + esc(meta) + '</small></button>';
    };
    h += inPrintStrip(c, mine, t);   // v4.12.47: one row (was invStrip + the pages row)
    h += '<div class="am-srcl" style="margin:10px 0 6px"><b>' + PRINT_W.all + '</b></div>';
    h += '<div class="am-strip">' + iss.map(function (I) { return t(I, 1, (I.pages ? I.pages + ' ' + PRINT_W.pages : '') + (I.ads.length ? ' \u00b7 ' + I.ads.length + ' print ads' : '')); }).join('') + '</div>';
    if (S.drop && S.drop.print) h += '<div class="am-srcl" style="margin-top:6px">' + PRINT_W.opening + '</div>';
    return h;
  }
  // v4.12.47 · one card per time the customer ran: the cut ad when the Allocator kept it, else the page
  function inPrintStrip(c, mine, pageCard) {
    var h = '<div class="am-srcl" style="margin:2px 0 6px"><b>' + esc(c.name) + PRINT_W.mine + '</b></div>';
    var useInv = !!(window.IxPrintAds && c); if (useInv) invLoad(c.id);
    var tiles = useInv && INV.tiles && !INV.err ? INV.tiles : [], covered = {}, cards = [];
    var pkey = function (pdf, page) { return String(pdf || '') + '|' + (page || 0); };
    tiles.forEach(function (t) {
      var runs = (t.runs || []).slice().sort(function (a, b) { return issueTime(b.issueName, b.issueKey) - issueTime(a.issueName, a.issueKey); });   // v4.12.48
      runs.forEach(function (r) { covered[pkey(r.pdfUrl, r.pdfPage || r.page)] = 1; });
      if (runs.length) cards.push({ sort: issueTime(runs[0].issueName, runs[0].issueKey), html: invCard(t, runs) });
    });
    mine.forEach(function (m) {
      if (covered[pkey(m.issue.pdf, m.page)]) return;
      cards.push({ sort: issueTime(m.issue.name, m.issue.key), html: pageCard(m.issue, m.page, 'p. ' + m.page + ' \u00b7 not cut yet') });
    });
    cards.sort(function (a, b) { return b.sort - a.sort; });
    if (useInv && INV.tiles == null) h += '<div class="am-srcl">Reading the print ads on file\u2026</div>';
    else if (useInv && INV.err) h += '<div class="am-srcl">The print ads on file could not be read: ' + esc(INV.err) + '</div>';
    if (cards.length) h += '<div class="am-strip">' + cards.map(function (x) { return x.html; }).join('') + '</div>';
    else if (!(useInv && INV.tiles == null)) h += '<div class="am-srcl">' + PRINT_W.mineNone + '</div>';
    return h;
  }
  function invCard(t, runs) {
    var on = (S.srcs || []).some(function (r) { return r.invTile === t.id; }), th = INV.thumbs[t.id];
    if (!th) { INV.thumbs[t.id] = 'wait'; IxPrintAds.thumb(t, 224).then(function (u) { INV.thumbs[t.id] = u; render(); }).catch(function () { INV.thumbs[t.id] = 'err'; }); }
    var r0 = runs[0], names = {}; runs.forEach(function (r) { names[r.issueName || r.issueKey || r.allocId] = 1; });
    var n = Object.keys(names).length, sz = PRINT_W.size[String(r0.size || '').toLowerCase()] || r0.size || '';
    var meta = (r0.page ? 'p. ' + r0.page + ' \u00b7 ' : '') + (n > 1 ? 'cut \u00b7 ' + n + ' issues' : 'cut on file'); void sz;
    return '<button type="button" class="am-st' + (on ? ' on' : '') + '" data-act="invOpen" data-v="' + esc(t.id) + '"><span class="ck">' + (on ? '\u2713' : '') + '</span><span class="bx">' +
      (th && th.indexOf('data:') === 0 ? '<img src="' + th + '" alt="">' : '<i></i>') + '</span><b>' + esc(r0.issueName || r0.issueKey || IxPrintAds.label(t)) + '</b><small>' + esc(meta) + '</small></button>';
  }
  // v4.12.44 · the customer's Print ads inventory (ix-print-ads), boxed by the Allocator
  var INV = { cust: '', tiles: null, err: '', thumbs: {} };
  function invLoad(cid) {
    if (!window.IxPrintAds || !IxPrintAds.tilesFor || INV.cust === cid) return;
    INV.cust = cid; INV.tiles = null; INV.err = '';
    IxPrintAds.tilesFor(cid).then(function (ts) { if (INV.cust !== cid) return; INV.tiles = ts; render(); })
      .catch(function (e) { if (INV.cust !== cid) return; INV.tiles = []; INV.err = (e && e.message) || String(e); render(); });
  }
  function invStrip(c) {
    if (!window.IxPrintAds || !c) return '';
    invLoad(c.id);
    var h = '<div class="am-srcl" style="margin:2px 0 6px"><b>' + esc(c.name) + ' \u00b7 Print ads on file</b></div>';
    if (INV.tiles == null) return h + '<div class="am-srcl">Reading the print ads on file\u2026</div>';
    if (INV.err) return h + '<div class="am-srcl">' + esc(INV.err) + '</div>';
    if (!INV.tiles.length) return h + '<div class="am-srcl">None kept yet. Print ads are kept from the Allocator on the Print Issues tab.</div>';
    return h + '<div class="am-strip" style="margin-bottom:10px">' + INV.tiles.map(function (t) {
      var on = (S.srcs || []).some(function (r) { return r.invTile === t.id; }), th = INV.thumbs[t.id];
      if (!th) { INV.thumbs[t.id] = 'wait'; IxPrintAds.thumb(t, 224).then(function (u) { INV.thumbs[t.id] = u; render(); }).catch(function () { INV.thumbs[t.id] = 'err'; }); }
      var run = t.runs && t.runs[0];
      return '<button type="button" class="am-st' + (on ? ' on' : '') + '" data-act="invOpen" data-v="' + esc(t.id) + '"><span class="ck">' + (on ? '\u2713' : '') + '</span><span class="bx">' +
        (th && th.indexOf('data:') === 0 ? '<img src="' + th + '" alt="">' : '<i></i>') + '</span><b>' + esc(IxPrintAds.label(t)) + '</b><small>' + esc(run ? (run.size || '') + (run.page ? ' \u00b7 p. ' + run.page : '') : '') + '</small></button>';
    }).join('') + '</div>';
  }
  function invOpen(tileId) {
    var t = (INV.tiles || []).filter(function (x) { return x.id === tileId; })[0]; if (!t) return;
    var at = -1; (S.srcs || []).forEach(function (r, i) { if (r.invTile === tileId) at = i; });
    if (at > -1) { S.srcs.splice(at, 1); render(); return; }
    var run = t.runs && t.runs[0]; if (!run || !run.pdfUrl) { toast('This print ad has no stored page to open.', 'err'); return; }
    if (!window.IxPdfPager || !IxPdfPager.pages) { toast('ix-pdf-pager v1.1.0 is not on the page, so the print ad cannot be opened.', 'err'); return; }
    var pg = run.pdfPage || run.page || 1, th = INV.thumbs[tileId];
    IxPdfPager.pages(run.pdfUrl).then(function (n) {
      var d = { name: (run.issueName || run.issueKey || 'Print ad') + ' \u00b7 p. ' + (run.page || pg), file: null, pages: n || 1, key: run.pdfUrl, img: null, page: pg, page0: pg, thumb: th && th.indexOf('data:') === 0 ? th : '', print: true };
      S.srcN = (S.srcN || 0) + 1;
      S.srcs.push({ key: 'd|' + S.srcN, kind: 'drop', id: 'd' + S.srcN, name: d.name, thumb: d.thumb, drop: d, box: run.box || null, invTile: tileId });
      toast(d.name + ' added to the sources, with its box.', 'ok'); render();
    }).catch(function (e) { toast('The print ad could not be opened: ' + ((e && e.message) || e), 'err'); });
  }
  function printOpen(key, page) {
    var I = printIssues().filter(function (x) { return x.key === key; })[0]; if (!I) return;
    var at = -1; (S.srcs || []).forEach(function (r, i) { if (r.drop && r.drop.print && r.drop.key === I.pdf && r.drop.page0 === page) at = i; });
    if (at > -1) { S.srcs.splice(at, 1); render(); return; }   // a second click takes it out
    if (!window.IxPdfPager || !IxPdfPager.pages) { toast('ix-pdf-pager v1.1.0 is not on the page, so the issue cannot be opened.', 'err'); return; }
    var d = { name: (I.name || I.key) + ' \u00b7 p. ' + page, file: null, pages: 0, key: I.pdf, img: null, page: page, page0: page, thumb: I.cover, print: true };
    S.drop = d; S.box = null; render();
    (I.pages ? Promise.resolve(I.pages) : IxPdfPager.pages(I.pdf)).then(function (n) {
      if (S.drop !== d) return; d.pages = n || 1; if (d.page > d.pages) { d.page = d.pages; d.page0 = d.pages; } render();
    }).catch(function (e) { if (S.drop === d) S.drop = null; toast('The issue could not be opened: ' + ((e && e.message) || e), 'err'); render(); });
  }
  // a dropped or pasted file joins the sources once it has opened
  function absorbDrop() {
    if (!S.drop || !(S.drop.img || S.drop.pages)) return;
    if (S.drop.fromVer) return;   // v4.12.65: a saved ad's picture, read for that ad: never an upload
    var d = S.drop; S.drop = null; S.srcN = (S.srcN || 0) + 1;
    var still = ''; try { if (d.img) { var tc = document.createElement('canvas'), tw = 224, th = Math.max(1, Math.round(tw * (d.img.naturalHeight || d.img.height || 1) / (d.img.naturalWidth || d.img.width || 1))); tc.width = tw; tc.height = th; tc.getContext('2d').drawImage(d.img, 0, 0, tw, th); still = tc.toDataURL('image/jpeg', 0.8); } } catch (ex) { still = ''; }   // v4.0.0
    S.srcs.push({ key: 'd|' + S.srcN, kind: d.pages ? 'drop' : (S.srcPasting ? 'paste' : 'drop'), id: 'd' + S.srcN, name: d.name, thumb: still || (d.img ? d.img.src : '') || d.thumb || '', drop: d });
    S.srcFlash = 'd|' + S.srcN; later(function () { toast((S.srcPasting ? 'Screenshot' : d.name) + ' added to the sources.', 'ok'); setTimeout(function () { S.srcFlash = ''; var f = document.querySelector('#' + MOUNT_ID + ' .am-tpill.flash'); if (f) f.classList.remove('flash'); }, 1600); });
    S.srcPasting = false;
  }
  function srcsKey() { return S.custId + '|' + (S.srcs || []).map(function (r) { return r.key; }).join(','); }
  function roleOf(r) { r.role = null; /* v4.0.0: no roles; every source feeds the pool, the first is the as-is candidate */ var first = (S.srcs || []).filter(function (q) { return q.role !== 'out'; })[0]; return r === first && !(S.srcs || []).some(function (q) { return q.role === 'design'; }) ? 'design' : 'use'; }   // v3.1.1
  function designRec() { var live = (S.srcs || []).filter(function (r) { return roleOf(r) !== 'out'; }); return live.filter(function (r) { return roleOf(r) === 'design'; })[0] || live[0] || null; }
  // put one source in the single-source fields the read machinery uses
  function useSource(r) {
    S.src = r.kind === 'none' ? 'none' : r.kind; S.fromVersion = r.kind === 'version' ? r.id : ''; S.fromPiece = r.kind === 'piece' ? r.id : '';
    S.drop = r.drop || null; S.box = r.box || null; S.boxed = !!r.boxed; S.err = ''; S.verRecipe = null; S.verRecipeErr = '';
    if (r.drop && r.drop.pages) S.page = r.drop.page || 1;   // v4.12.43: each PDF source on its own page
    if (r.kind === 'version') { var v = versionsOf(S.custId).filter(function (x) { return x.id === r.id; })[0]; if (v) loadVersion(v); }
  }
  var SNAP_KEYS = ['srcCanvas', 'verImg', 'read', 'words', 'base', 'from', 'pics', 'whole', 'photo', 'usePhoto', 'photoFound', 'srcType', 'srcType0', 'srcTypeFrom', 'adColours', 'printLogo', 'printLogoUrl', 'logoUse'];
  function snapActive() {
    var r = S.srcs[S.srcAt]; if (!r || S.reading || S.err) return;
    if (r.snap) { r.snap.pics = (S.pics || []).slice(); mergeSources(); return; }   // only new marked pieces after the first read
    if (!S.read && r.kind !== 'none') return;
    r.box = S.box; r.boxed = S.boxed;
    var sn = {}; SNAP_KEYS.forEach(function (k) { var v = S[k]; sn[k] = (v && typeof v === 'object' && !(v.getContext || v.tagName) && !Array.isArray(v)) ? Object.assign({}, v) : Array.isArray(v) ? v.slice() : v; });
    sn.srcType = S.srcType; r.snap = sn; mergeSources();
  }
  function restoreSnap(r) { SNAP_KEYS.forEach(function (k) { var v = r.snap[k]; S[k] = (v && typeof v === 'object' && !(v.getContext || v.tagName) && !Array.isArray(v)) ? Object.assign({}, v) : Array.isArray(v) ? v.slice() : v; }); }
  // pool what every read source found. Words: the design source's, with every other version kept as an alternative.
  function mergeSources() {
    var read = S.srcs.filter(function (r) { return r.snap && roleOf(r) !== 'out'; }); if (!read.length) { S.pool = null; return; }   // v3.1.1: left-out sources give nothing
    var d = designRec(); var lead = (d && d.snap) ? d : read[0];
    S.variants = {};
    SLOTS.forEach(function (sl) { var k = sl[0], seen = []; [lead].concat(read.filter(function (r) { return r !== lead; })).forEach(function (r) { var v = (r.snap.words || {})[k]; if (v && !seen.some(function (q) { return q.v === v; })) seen.push({ v: v, from: r.name }); }); S.variants[k] = seen; });
    S.merged = { lead: lead.key };
    S.pool = { words: {}, pics: [], adColours: [] };
    SLOTS.forEach(function (sl) { S.pool.words[sl[0]] = S.variants[sl[0]][0] ? S.variants[sl[0]][0].v : ''; });
    read.forEach(function (r) { (r.snap.pics || []).forEach(function (p) { if (!p.whole) S.pool.pics.push(Object.assign({}, p, { from: r.name })); }); (r.snap.adColours || []).forEach(function (cc) { if (S.pool.adColours.indexOf(cc) < 0) S.pool.adColours.push(cc); }); });
    S.pool.lead = lead;
  }
  // after Read, before the directions: the pooled words, pieces and colours; the design source's picture and type
  function applyPool() {
    if (!S.pool || !S.pool.lead) return;
    var L = S.pool.lead.snap, marked = (S.pics || []).filter(function (p) { return p.marked; });
    restoreSnap(S.pool.lead); S._shownSrc = '';
    S.words = Object.assign({}, S.pool.words); S.base = Object.assign({}, S.pool.words);
    var seenI = []; S.pics = (L.whole ? [L.whole] : []).concat(S.pool.pics, marked).filter(function (q) { if (seenI.indexOf(q.img) > -1) return false; seenI.push(q.img); return true; });   // v4.0.3: each picture once
    S.adColours = S.pool.adColours.slice();
  }
  function runSourceRead() {
    S.boxed = false; S.screen = 'read';
    if (S.src === 'none') { startEmpty(); render(); return; }
    if (S.src === 'version') { startFromVersion(); return; }
    if (S.src === 'piece') { startFromPiece(); return; }
    if (!needsBox()) { S.boxed = true; readAd(); } else render();
  }
  function startEmpty() { S.read = null; S.words = {}; S.base = {}; S.from = {}; var c0 = cust() || {}; SLOTS.forEach(function (s) { S.words[s[0]] = ''; S.base[s[0]] = ''; S.from[s[0]] = 'Type it'; });
    if (c0.website) { S.words.website = c0.website; S.base.website = c0.website; S.from.website = 'From the customer'; }
    if (c0.phone) { S.words.phone = c0.phone; S.base.phone = c0.phone; S.from.phone = 'From the customer'; } businessDefault(); S.photo = null; S.pics = []; S.photoFound = null; S.whole = null; S.srcType = ''; S.srcType0 = ''; S.srcTypeFrom = ''; S.photoMark = false; S.marks = []; S.savingPieces = false; S.printLogo = null; S.srcCanvas = null; S.logoUse = 'file'; S.err = ''; var c = cust(); S.fontPair = (fontOf(c.fontHead) && fontOf(c.fontBody)) ? '' : FONT_PAIRS[0].id; }
  // v2.6.0: a saved piece is the photo; the wording is typed, as for Scratch
  function startFromPiece() {
    var p = piecesOf(S.custId).filter(function (x) { return x.id === S.fromPiece; })[0]; if (!p) return;
    startEmpty(); S.screen = 'read'; S.reading = true; render();
    loadImg(p.url).then(function (img) {
      S.reading = false;
      if (!img) { S.err = 'The saved piece could not be loaded from ' + p.url; render(); return; }
      var cut = looksCutout(img);
      S.photo = { i: 0, img: img, kind: cut ? 'graphic' : 'photo', label: p.name, url: p.url, nativeWidth: img.naturalWidth || p.w, subject: null, bbox: null, whole: false, marked: false, cutout: cut, mediaId: p.id };
      S.pics = [Object.assign({}, S.photo)]; S.photoFound = Object.assign({}, S.photo); S.usePhoto = true;
      S.read = { read: { method: 'piece', note: p.name + (cut ? ', a cut-out.' : '.') + ' Type the wording; website and phone come from the customer.' }, warnings: [] };
      render();
    });
  }
  function looksCutout(img) { try { var cv = document.createElement('canvas'); cv.width = 8; cv.height = 8; var c = cv.getContext('2d'); c.drawImage(img, 0, 0, 8, 8); var d = c.getImageData(0, 0, 8, 8).data, see = 0; [0, 7, 56, 63].forEach(function (k) { if (d[k * 4 + 3] < 64) see++; }); return see >= 2; } catch (e) { return false; } }
  function kitShapeOf(r) { return r && r.banner && r.banner.magic ? 'banner' : r && r.sidebar && r.sidebar.magic ? 'sidebar' : ''; }
  function restoreKit(r, shape, after) {   // v4.10.0: a saved parts-kit ad, back as it was, every piece editable
    var part = r[shape], mg = part.magic; S.screen = 'improvewait'; S.ed = null; S.drafts = null; S.improveErr = ''; S.mode = 'improve'; S.shape = shape; render();
    var addsIn = (part.adds || []).filter(function (a) { return a.kind === 'photo' && a.pic; });
    return Promise.all([loadImg(mg.src || '')].concat(addsIn.map(function (a) { return loadImg(a.pic); }))).then(function (imgs) {
      var src = imgs[0]; if (!src && mg.els.some(function (m) { return m.k === 'image' && !m.use; })) throw new Error('The ad\u2019s own picture (saved with the recipe) could not be loaded.');
      if (src) { S.magicRaw = src.getContext ? src : imgToCanvas(src); S.magicImg = S.magicRaw; S.magicUrl = mg.src; S.magicBase = null; }
      addsIn.forEach(function (a, i) { if (imgs[i + 1]) { var k = picRegKey({ img: imgs[i + 1] }); a.url = a.pic; a.pic = k; a.picOrig = k; } });
      var sr = { shape: shape, layout: part.layout, crop: part.crop, sizes: part.sizes || {}, style: part.style || {}, magic: JSON.parse(JSON.stringify(mg)), adds: part.adds || [] }; if (Array.isArray(part.zorder)) sr.zorder = part.zorder.slice();   // v4.10.2
      if (part.bg) sr.bg = part.bg;
      return layoutInput().then(function (input) { input.magicImg = S.magicImg; input.magicBase = null; S.input = input; return IxAdLayouts.paint(input, sr); }).then(function (p) {
        S.drafts = { banner: [], sidebar: [] }; S.drafts[shape] = [{ sr: sr, paint: p, label: 'Your parts kit', what: 'The saved ad, every piece editable.', mstep: sr.magic.kit ? 'kit' : 'tune' }];
        S.draftSig = inputSig(); initMake();
        var x = (shape === 'banner' ? S.ed.B : S.ed.S)[0]; setForward(x); setKept(x, true); x.mstep = sr.magic.kit ? 'kit' : 'tune'; syncSavePick();
        if (r.click) S.click = asClick(r.click); if (after) after(x); go('finetune');
      });
    }).catch(function (e) { S.improveErr = (e && e.message) || 'The saved ad could not be opened.'; render(); });
  }
  function startFromVersion() {
    var v = versionsOf(S.custId).filter(function (x) { return x.id === S.fromVersion; })[0]; if (!v) return;
    if (S.verRecipe && kitShapeOf(S.verRecipe)) { restoreKit(S.verRecipe, kitShapeOf(S.verRecipe)); return; }   // v4.10.0
    if (S.verRecipe) {
      var r = S.verRecipe; S.screen = 'read'; S.reading = true; render();
      IxAdLayouts.rebuild(r).then(function (out) {
        S.read = { read: { method: 'recipe', note: 'Wording, logo and photo from the saved recipe of ' + v.name + '.' }, warnings: [] };
        S.words = Object.assign({}, r.wording); S.base = Object.assign({}, r.wording); S.from = {}; SLOTS.forEach(function (s) { S.from[s[0]] = 'From the version'; }); businessDefault();
        S.srcType = ''; S.srcType0 = ''; S.srcTypeFrom = ''; takeRecipePhoto(out.input.photo, v.banner ? 'banner' : 'sidebar'); S.srcCanvas = null; S.verImg = out.banner ? out.banner.canvas : (out.sidebar ? out.sidebar.canvas : null);
        S.printLogo = (r.logo && r.logo.source === 'print' && out.input.logo) ? { img: out.input.logo.main, transparent: true } : null; S.printLogoUrl = S.printLogo ? r.logo.url : '';
        S.logoUse = S.printLogo ? 'print' : 'file'; S.reading = false; render();
      }).catch(function (e) { S.reading = false; S.err = 'The version could not be rebuilt: ' + e.message; render(); });
    } else {
      // no recipe: read the banner picture through the Worker, as a dropped picture
      S.screen = 'read'; S.reading = true; render();
      loadImg(v.banner || v.sidebar || v.splash).then(function (img) { if (!img) throw new Error('The version\u2019s picture could not be loaded.'); S.drop = { name: v.name, img: img, fromVer: v.id }; S.box = null; S.boxed = true; readAd(); }).catch(function (e) { S.reading = false; S.err = e.message; render(); });
    }
  }
  function onInput(e) {
    var t = e.target;
    if (S.sel) S.touched = true;   // v4.12.53
    if (t.matches('[data-txa]')) { txaLive(t.getAttribute('data-txa'), t.value); return; }   // v4.12.29: the text ad's fields
    if (t.matches('[data-cvw]')) { var wr9 = cvwRows()[+t.getAttribute('data-cvw')]; if (wr9) { wr9.text = t.value; t.classList.toggle('am-dirty', !wr9.extra && wr9.text !== wr9.orig); t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } return; }   // v4.12.78: Set up's words
    if (t.matches('[data-mt]')) { var mfx = S.ed && forward(), mm = magicEl(mfx, t.getAttribute('data-mt')); if (mm) { if (!t._hist) { pushHist(); t._hist = true; } if (!mm.live) makeLive(mfx, mm); mm.txt = t.value; repaint(mfx); } return; }   // v4.10.0: undoable · v4.10.1: printed words become type
    if (t.matches('[data-mtbox]')) {   // v4.10.1: a box's lines, one per row
      var bfx = S.ed && forward(), pid = t.getAttribute('data-mtbox'); if (!bfx) return; if (!t._hist) { pushHist(); t._hist = true; }
      var rows = t.value.split('\n'), ls = t._ls || (t._ls = boxLines(bfx, pid)), keepSel = S.ed.piece;   // the lines as they were when typing began, so rows keep their lines
      rows.forEach(function (txt, i) { if (ls[i]) { if (!ls[i].live) makeLive(bfx, ls[i]); ls[i].txt = txt; var stx = pieceOf(bfx.sr, ls[i].id); if (txt.trim()) delete stx.show; tidy(bfx.sr, ls[i].id); } else if (txt.trim()) { S.ed.piece = pid; var nid = mAddLine(bfx, txt); var nm = magicEl(bfx, nid); if (nm) ls.push(nm); } });
      ls.slice(rows.length).forEach(function (o) { pieceOf(bfx.sr, o.id).show = false; });
      rows.forEach(function (txt, i) { if (ls[i] && !txt.trim()) pieceOf(bfx.sr, ls[i].id).show = false; });
      S.ed.piece = keepSel; repaint(bfx); return;
    }   // v4.0.6 · v4.0.11: edited words become type
    if (t.id === 'am-askt') { S.ask.text = t.value; var go = document.querySelector('#' + MOUNT_ID + ' [data-act="askGo"]'); if (go) go.disabled = !t.value.trim() || S.ask.busy; return; }   // v4.0.5
    if (t.matches('[data-w]')) { var wk = t.getAttribute('data-w'); S.words[wk] = t.value; var line = t.closest('.am-wline'); if (line) { var ch = t.value !== S.base[wk]; t.classList.toggle('am-dirty', ch); var cn = line.querySelector('[data-cnt]'); if (cn) cn.textContent = t.value ? t.value.length + ' chars' : ''; } return; }
    if (t.matches('[data-col]')) { S.col[t.getAttribute('data-col')] = t.value; var d = t.parentNode.querySelector('.dot'); if (d && hex(t.value)) d.style.setProperty('background', hex(t.value), 'important'); t.classList.toggle('am-dirty', !!t.value); return; }
    if (t.matches('[data-f]')) { var fk = t.getAttribute('data-f'), fx3 = S.ed && forward(); if (fx3 && fx3.words && fx3.words[fk] != null) fx3.words[fk] = t.value; else S.words[fk] = t.value; t.classList.add('am-dirty'); repaintAll(); return; }   // v4.0.5
    if (t.matches('[data-sz]')) { each(function (x) { x.sr.sizes[t.getAttribute('data-sz')] = +t.value; }); var v = t.parentNode.querySelector('.v'); if (v) v.textContent = Math.round(t.value * 100) + '%'; return; }
    if (t.matches('[data-st]')) {
      var what = t.getAttribute('data-st'), val = t.value;
      if (what === 'behindOp') { each(function (x) { if (x.sr.behind) x.sr.behind.op = clamp(+val, 0.1, 1); }); var vb = t.parentNode.querySelector('.v'); if (vb) vb.textContent = Math.round(val * 100) + '%'; return; }   // v3.0.0
      if (what === 'palAdd' || what === 'palPick') { if (what === 'palPick') { var pa = t.parentNode.querySelector('[data-st="palAdd"]'); if (pa) pa.value = val; } return; }
      if (what === 'bg2w') { each(function (x) { if (x.sr.bg2) x.sr.bg2.w = clamp(+val, 0.05, 0.8); }); var v2 = t.parentNode.querySelector('.v'); if (v2) v2.textContent = Math.round(val * 100) + '%'; return; }
      var mirror = function (sel, v) { var o = t.parentNode.querySelector('[data-st="' + sel + '"]'); if (o && v) o.value = v; };
      each(function (x) {
        var kk = styleKey(x, S.ed.piece), p = pieceOf(x.sr, kk);
        if (what === 'font') { p.font = val.trim(); x._fontRetry = false; if (p.font) IxAdLayouts.ensureFont(p.font); }
        else if (what === 'size') { x.sr.sizes[kk] = clamp((+val || 100) / 100, IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX); }
        else if (what === 'color' || what === 'fill') { if (hex(val) || !val) p[what] = hex(val); }
        else if (what === 'colorPick' || what === 'fillPick') { p[what === 'colorPick' ? 'color' : 'fill'] = hex(val); }
        else if (what === 'bg' || what === 'bgPick') { if (hex(val)) x.sr.bg = hex(val); }
        else if (what === 'bg2' || what === 'bg2Pick') { if (hex(val)) { if (!x.sr.bg2) x.sr.bg2 = { w: 0.35, side: 'right' }; x.sr.bg2.color = hex(val); } }
        tidy(x.sr, kk);
      });
      if (what === 'color' || what === 'fill') mirror(what + 'Pick', hex(val)); if (what === 'colorPick' || what === 'fillPick') mirror(what.replace('Pick', ''), hex(val));
      if (what === 'bg') mirror('bgPick', hex(val)); if (what === 'bgPick') mirror('bg', hex(val)); if (what === 'bg2') mirror('bg2Pick', hex(val)); if (what === 'bg2Pick') mirror('bg2', hex(val));
      return;
    }
    if (t.matches('[data-ps]')) { var psk = t.getAttribute('data-ps'); each(function (x) { x.sr.sizes[styleKey(x, psk)] = clamp((+t.value || 100) / 100, IxAdLayouts.CONST.SIZE_FREE_MIN, IxAdLayouts.CONST.SIZE_FREE_MAX); }); t.classList.add('am-dirty'); return; }   // v3.0.0
    if (t.id === 'am-zoom') { each(function (x) { if (x.sr.crop && x.sr.crop.mode !== 'whole') x.sr.crop.zoom = +t.value; }); var vz = t.parentNode.querySelector('.v'); if (vz) vz.textContent = (+t.value).toFixed(2) + '\u00d7'; return; }
  }
  function onChange(e) {
    var t = e.target;
    if (S.sel) S.touched = true;   // v4.12.53
    if (t.matches && t.matches('[data-cvw]')) { render(); return; }   // v4.12.78: shows the cancel once the words are left
    if (t.id === 'am-cust') { S.custId = t.value; S.src = ''; S.changeCust = false; S.col = { main: '', accent: '' }; S.logoNewUrl = ''; S.logoNewImg = null; S.logoSwap = false; S.logoSwapKeep = false; render(); return; }
    if (t.id === 'am-srctype') { S.srcType = t.value; render(); return; }   // v2.7.1
    if (t.matches('[data-tile]')) { var tl = tileById(t.getAttribute('data-tile')); if (tl) { setTileRole(tl, t.value); applyTiles(); } render(); return; }   // v4.2.0
    if (t.id === 'am-head') { S.ed.head = t.value; repaintAll(); render(); return; }
    if (t.matches('[data-var]')) { if (t.value) { S.words[t.getAttribute('data-var')] = t.value; repaintAll(); } render(); return; }   // v3.1.0: another source's words
    if (t.matches('[data-shslot]')) { var ssk = t.getAttribute('data-shslot'), son = t.checked; each(function (x) { if (!x.sr.shared) return; var cur = (x.sr.shared.slots || ['headline', 'headline2', 'supporting', 'business']).slice(), at = cur.indexOf(ssk); if (son && at < 0) cur.push(ssk); if (!son && at > -1) cur.splice(at, 1); x.sr.shared.slots = cur; }); render(); return; }   // v3.1.0
    if (t.matches('[data-show]')) { var shk = t.getAttribute('data-show'), on = t.checked; each(function (x) { var kk = styleKey(x, shk); if (isExtra(x, shk)) { if (on) { x.sr.style = x.sr.style || {}; x.sr.style[shk] = Object.assign({}, x.sr.style[shk] || {}, { show: true }); } else if (x.sr.style) { delete x.sr.style[shk]; if (x.sr.sizes) delete x.sr.sizes[shk]; } } else { var pp = pieceOf(x.sr, kk); if (on) delete pp.show; else pp.show = false; tidy(x.sr, kk); } }); render(); return; }   // v3.0.1: base places hide; extra lines are added
    if (t.matches('[data-bgc]')) { var bgv = hex(t.value); each(function (x) { if (x.sr.magic && x.sr.magic.flat) x.sr.magic.bg = bgv; else x.sr.bg = bgv; }); render(); return; }   // v4.1.0 · v4.4.0
    if (t.matches('[data-tbin]')) { var ti = t.getAttribute('data-tbin'); if (ti === 'click') { var cv9 = t.value; S.click = cv9 ? asClick({ kind: cv9.split('|')[0], url: cv9.slice(cv9.indexOf('|') + 1) }) : null; render(); return; } t.blur(); tbApply(ti, t.value); return; }   // v4.7.0
    if (t.matches('[data-pgrp]')) { var gx = forward(), ga = gx && magicEl(gx, t.getAttribute('data-pgrp')), gb = gx && magicEl(gx, t.value); if (ga && gb) { pushHist(); var gid2 = ga.grp || gb.grp || ('g' + Date.now() % 100000); [ga, gb].forEach(function (o) { var old = o.grp; if (old && old !== gid2) gx.sr.magic.els.forEach(function (q) { if (q.grp === old) q.grp = gid2; }); o.grp = gid2; }); } render(); return; }   // v4.6.0
    if (t.matches('[data-what]')) { if (S.canva) { S.canva.what = t.getAttribute('data-what'); render(); } return; }   // v4.11.3: What happens
    if (t.matches('[data-clickbook]')) { S.clickToBooking = !!t.checked; render(); return; }   // v4.13.1
    if (t.matches('[data-click]')) { var ck = t.getAttribute('data-click'); if (ck === 'custom') { var ci = document.querySelector('#' + MOUNT_ID + ' [data-clickurl]'), cu = ci ? ci.value.trim() : ''; S.click = cu ? asClick({ kind: 'custom', url: cu }) : null; S.clickCustom = true; } else { S.click = asClick({ kind: ck, url: t.getAttribute('data-url') }); S.clickCustom = false; } render(); return; }
    if (t.matches('[data-clickurl]')) { var cv2 = t.value.trim(); S.click = cv2 ? asClick({ kind: 'custom', url: cv2 }) : null; if (cv2 && !S.click) toast('That is not a web address or a phone number. Type the site (e.g. chemdry.com) or a phone number.', 'err'); render(); return; }   // v4.12.7
    if (t.matches('[data-pf]')) { var pfk = t.getAttribute('data-pf'); each(function (x) { var kk = styleKey(x, pfk), pp = pieceOf(x.sr, kk); pp.font = t.value.trim(); x._fontRetry = false; if (pp.font) IxAdLayouts.ensureFont(pp.font); tidy(x.sr, kk); }); render(); return; }   // v3.0.0
    if (t.matches('[data-ps]')) { render(); return; }
    if (t.id === 'am-layout') { var code = t.value, Lc = IxAdLayouts.LAYOUTS[code]; each(function (x) { if (cardShape(x) !== Lc.shape) return; x.sr.layout = code; if (Lc.usesPhoto) { var src = (S.drafts[Lc.shape] || []).filter(function (d) { return d.sr.layout === code; })[0]; x.sr.crop = x.sr.crop && x.sr.crop.mode !== 'whole' ? x.sr.crop : (src ? JSON.parse(JSON.stringify(src.sr.crop)) : null); } else x.sr.crop = null; }); render(); return; }
    if (t.matches('[data-st="palAdd"]')) { var ph = hex(t.value); if (ph && S.ed.palette.indexOf(ph) < 0) S.ed.palette.push(ph); render(); return; }
    if (t.id === 'am-logokeep') { S.logoKeep = t.checked; return; }
    if (t.id === 'am-fontkeep') { S.fontKeep = t.checked; return; }
    if (t.id === 'am-logoswapkeep') { S.logoSwapKeep = t.checked; return; }
    if (t.matches('[data-st]')) {
      var wc = t.getAttribute('data-st');
      if (wc === 'behindOp') { render(); return; }   // v3.0.0
      if (wc === 'font') { onInput(e); return; }
      if (wc !== 'weight' && wc !== 'show') return;
      each(function (x) { var kc = styleKey(x, S.ed.piece), pc2 = pieceOf(x.sr, kc); if (wc === 'weight') pc2.weight = +t.value || 0; else pc2.show = t.checked ? true : false; tidy(x.sr, kc); }); render(); return;
    }
    if (t.matches('[data-col]')) { S.col[t.getAttribute('data-col')] = hex(t.value); render(); return; }
    if (t.matches('[data-logonew]')) { var u = t.value.trim(); S.logoNewUrl = /^https?:\/\//i.test(u) ? u : ''; S.logoNewImg = null; if (!S.logoNewUrl && u) toast('Paste a full link, starting https://', 'err'); if (S.logoNewUrl && forward() && forward().sr.magic) repaint(forward()); render();
      if (S.logoNewUrl) loadImg(S.logoNewUrl).then(function (img) { if (!img) { toast('That link did not load as an image.', 'err'); S.logoNewUrl = ''; } else S.logoNewImg = img; render(); if (S.ed) repaintAll(); }); return; }
    if (t.matches('[data-w],[data-f],[data-sz]')) { render(); return; }
    if (t.matches('[data-save]')) { var p = t.getAttribute('data-save').split(':'), arr = S.savePick[p[0]], i = +p[1], at = arr.indexOf(i);
      if (t.checked && at < 0) { if (arr.length >= MAX_SAVE) { t.checked = false; toast('Up to ' + MAX_SAVE + ' ' + p[0] + 's per save.', 'err'); return; } arr.push(i); } else if (!t.checked && at > -1) arr.splice(at, 1); render(); return; }
  }

  var mounted = false;
  function bindMount(m) {   // v4.12.9: the click, typing and key handlers, once per element
    if (!m || m.__amBound) return; m.__amBound = true;
    m.addEventListener('click', onClick); m.addEventListener('input', onInput); m.addEventListener('change', onChange);
    m.addEventListener('keydown', function (ev) {  // v4.7.0: arrow keys step a typed box, 1 or 10 with Shift
      var t = ev.target; if (!t || !t.matches || !t.matches('input[data-tbin]') || (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown')) return;
      var n = parseFloat(t.value); if (!isFinite(n)) return; ev.preventDefault(); var st = (ev.shiftKey ? 10 : 1) * (ev.key === 'ArrowUp' ? 1 : -1), op = t.getAttribute('data-tbin');
      if (op === 'lh') st = st / 20; t.value = Math.round((n + st) * 100) / 100; tbApply(op, t.value);
    });
  }
  function mount() {
    var m = document.getElementById(MOUNT_ID), panel = m ? null : document.querySelector(PANEL);   // v4.11.0: the Ads tab makes the mount itself; the Studio panel is the fallback
    if (!m && !panel) { log('no Ad Maker mount yet'); return false; }
    if (!m) { m = document.createElement('div'); m.id = MOUNT_ID; panel.innerHTML = ''; panel.appendChild(m); }
    if (mounted) { bindMount(m); if (!m.childNodes.length) render(); return true; }   // v4.12.9: a new element gets the handlers too
    mounted = true;
    var miss = [];
    if (!window.IxAdLayouts) miss.push('ix-ad-layouts');
    try { IxAdLayouts.shapes(); } catch (e) { miss.push(e.message); }
    readCustomers();
    try { if (A.board && A.board.state) adsBrand((A.board.state() || {}).customers); } catch (e) { log('adsBrand', e); }   // v4.11.3: readCustomers rebuilt the list; the board's other customers join it again
    bindMount(m);
    document.addEventListener('paste', takePaste);   // v2.3.0: a screenshot pasted anywhere while the Paste tile is picked
    document.addEventListener('paste', function (e) {   // v4.8.0: a picture pasted while the canvas is open goes on the ad
      if (S.screen !== 'finetune' || !S.ed) { return; } var fx = forward(); if (!fx || !fx.sr.magic) return;
      var tg = e.target; if (tg && tg.closest && tg.closest('input, textarea, [contenteditable]')) return;
      var items = (e.clipboardData && e.clipboardData.items) || []; for (var i = 0; i < items.length; i++) if (/^image\//.test(items[i].type)) { var f = items[i].getAsFile(); if (f) { e.preventDefault(); addOwnPicture(f, null); return; } }
    });
    window.addEventListener('mousemove', dragMove); window.addEventListener('mouseup', dragEnd); document.addEventListener('keydown', onKeyFT); window.addEventListener('blur', dragEnd); document.addEventListener('mouseleave', dragEnd);   // v4.0.0 · v4.0.2: no half-finished drag
    if (miss.length) { m.innerHTML = '<div class="am"><div class="am-head"><h2>' + W.title + '</h2>' + badge() + '</div><div class="am-body"><div class="am-err">' + esc(miss.join(' ')) + '</div></div></div>'; return true; }
    render();
    Promise.all([loadNeeds(), loadAds(), loadMedia(), loadPeople()]).then(function () { render(); adsNeedsRefresh(); });   // v4.12.39: the Task list's Not started too
    asBoot();   // v4.12.23
    log('mounted');
    return true;
  }
  window.addEventListener('std:panel:admaker', function () { setTimeout(mount, 0); });
  window.TaAdMaker = { mount: mount, VERSION: VERSION, startFinished: startFinished, newAd: newAd, openAd: openAd, _state: function () { return S; }, _render: render, _restoreKit: function (r, sh) { return restoreKit(r, sh); }, _bizDefault: function () { businessDefault(); } };
  log('loaded, listening for std:panel:admaker');
})();
