/* client-manager-v1.4.47.js
   ============================================================
   v1.4.47 (20 Dec 2026, Performance Report S6) — DELETE PERFORMANCE REPORTS FROM HISTORY. Jeff, 20 Dec: "I need to be
     able to delete one or more in History." Each performance report row has a Delete link. It stages the row (gold edge,
     words struck, "Will be deleted" with its own cancel) and the save bar counts it; Save deletes every staged report
     (ix-sales v1.3.64 DELETE /sheets/<id>, which also removes the PDF from Uploadcare), Cancel keeps them all. Ad proofs
     and What will run sheets have no Delete: they are a job's record. Nothing else changed.
   v1.4.46 (20 Dec 2026, Performance Report S6) — NO IDLE SAVE BAR WHERE NOTHING SAVES; GO TO HISTORY. Jeff, 20 Dec:
     the gold save bar sitting dormant on the Performance tab is a distraction. On Performance and History, which have
     nothing to save, the bar is not drawn unless changes from another tab are waiting (then it shows, so they are not
     hidden). Other tabs unchanged. The report's finish moment (ix-client-perf v1.0.3) gets Go to History (onHistory).
   v1.4.45 (20 Dec 2026, Performance Report S6) — A REPORT IS "SAVED" ONLY WHEN HISTORY HAS IT. Jeff, 20 Dec: the green
     pop-ups proved nothing. saveReport now tells ix-client-perf v1.0.2 each step (Uploading · 2 of 3, Adding
     · 3 of 3), reads History back after adding and answers saved only when the new report is on it; else it
     fails with the reason. Its requests ask ix-progress for no card (salesApi opts.quiet → ixQuiet). Nothing else changed.
   v1.4.44 (20 Dec 2026, Performance Report S6) — GENERATE REPORT SAVES TO HISTORY. Jeff, 20 Dec: yes, the report PDF
     goes on the client's History by itself, with no printing step. The Performance tab hands ix-client-perf v1.0.1 a
     saveReport: the PDF is uploaded to Uploadcare (the page's key, as History's page-1 pictures are) and added with
     ix-sales POST /sheets (kind report, version v1.0, the period's words as period, no sent date). History reloads, so
     the report is listed there at once and its page-1 picture is drawn the usual way. Nothing else changed.
   v1.4.43 (17 Dec 2026, Performance Report S6) — THE PERFORMANCE TAB IS FILLED. Jeff approved mockup "Client Performance
     v0.1" artboard A (17 Dec). The tab between Commitments and History now mounts the shared view ix-client-perf v1.0.0
     (window.IxClientPerf), the same code Quill's Performance › Clients opens: period buttons, five figures, What ran,
     Live links to your site, Directory listing, Generate report. It reads ix-perf GET /client with the page's
     Memberstack login (staff), the customer and TA_CONFIG.taItemId. ix-perf's address is TA_CONFIG.perfUrl, else the
     platform default (HC-P-PR6-6). The chosen period is kept while the client page stays open. Nothing else changed.
     NEEDS ix-client-perf-v1.0.0.js and .css on the TITLES-ADMIN Template (manifests/ta.json) and ix-perf v1.2.7.
   v1.4.42 (14 Dec 2026, Ad Maker Build S15) — ANSWERED PROOFS STOP COUNTING AS WAITING. After SB-001 ended, the header said
     "1 needs you" and Creative showed 2: BA-019 A (disapproved) and SB-001 B (not picked) still counted as waiting for approval.
     isWaiting now leaves out any ad a job record has answered (a verdict, not picked, or an earlier round).
   v1.4.41 (14 Dec 2026, Ad Maker Build S15) — PROOFS SAY WHO ANSWERED, IN PLAIN WORDS. Jeff's BA-019 screenshot read
     "Approved by inbxify (test email) · jeff@… for the client" and, for an answer he gave on the approval link, "No
     answer · disapproved by the approval link for the client". The job record keeps the answer's role: 'publisher'
     (the approval link, or the Portal) or 'inbxify' (staff answering for the client, rule 5). Now: a link answer reads
     "Approved on the approval link by Jeffrey J Brady, Dec 13" ("… by jeff@… (test email)" for a test email); only a
     staff answer reads "for the client", and only a staff disapproval on a proof that had no answer says "No answer".
   v1.4.40 (14 Dec 2026, Ad Maker Build S15 · Ad Job Model v1.2, mock "Client page Proofs tab" ruled by Jeff: "leave
     it as it is and build it") — PROOFS IN THE MODEL'S WORDS, EVERY JOB, ANSWER FOR THE CLIENT. NEEDS ix-sales v1.3.62.
     · Every job of the client (ix-sales GET /jobs), open and out jobs first, then ended ones, each newest first. The
       band names the job, the shape and its phase (Open · in Ad Maker / Out · round N / Ended · approved or closed).
     · Every proof in the model's words, read from the job record's verdicts: Waiting, Approved · current (the running
       ad is shown in its job now), Approved · available, Disapproved · kept as an idea, Not picked · kept as an idea,
       Held · kept as an idea, Being made · round N. An earlier round sits indented under the proof that replaced it,
       "Earlier round · changes asked → B2", with the client's note. Who and when come from the verdict.
     · ANSWER FOR THE CLIENT (rule 5): a waiting proof has Approve and Disapprove. A click stages it (gold edge, its own
       cancel); nothing saves until the save rail's Save, which records the answer on the job (POST /jobs/<id>/verdict,
       approved first, then disapproved for what is still waiting; rule 10 marks the rest of a round Not picked).
     · HARDCODING: HC-P-AMS14c-2 (PROOF_WORDS, the model's words now); HC-P-AMS15-6 the job phase words (JOB_PHASE_WORDS).
   v1.4.39 (12 Dec 2026, Ad Maker Build S15) — PAGE 1 USES THE PUBLISHER'S UPLOADCARE ADDRESS; NO "CLIENTS · CLIENT".
     · Jeff: "Still no thumbnail". v1.4.38 drew page 1 and uploaded it, but stored it as https://ucarecdn.com/<id>/, which
       this Uploadcare project does not serve (it serves on its own address, TA_CONFIG.uploadcareBase, as ix-people
       does). Page 1 is now stored on that address, shown at the thumb size (IxUc), and a picture already stored on
       ucarecdn.com is shown on the right address and corrected on the sheet the next time History opens.
     · Jeff: "Why 'Clients - Client' above Customer name?" It said nothing the "← All clients" link above it does not.
       The record page drops it; Add Client keeps "Clients · New client".
   v1.4.38 (12 Dec 2026, Ad Maker Build S15 · Test 3) — HISTORY: SENT TO IS A PICK LIST, PAGE 1 IS DRAWN, HELD PROOFS
     WERE NOT SENT. Test 3 (Kitchen Wise, BA-046 v3.0) passed; Jeff asked for three changes.
     · Sent to (Jeff: "a drop-down allowing multi-select and combining Publisher + Customer email addresses"): a
       dropdown of ticks, grouped Publisher (the title's Portal members, ix-members GET /members) then Customer (People
       with an email, then the Business Email). Each shows name and email; a typed line adds anyone else. Stored in
       sent_to as "Name <email>, Name <email>"; History and Proofs show the names only. A list that cannot be read says so
       in the dropdown and the typed line still works. HARDCODING HC-P-AMS15-1: the ix-members address default.
     · Page 1 (Jeff: "will we see the thumbnail?"): a sheet with no picture has page 1 drawn in the browser (ix-pdf-pager),
       uploaded to Uploadcare and stored on the sheet (ix-sales PATCH /sheets/<id> thumbUrl), so it is drawn once. New
       sheets get it right after Save; older ones the first time History opens. A PDF that cannot be read keeps "page 1".
     · Ruled (Jeff, 12 Dec, option a): a proof on hold was held back, so its Went out on reads "Not sent · held".
   v1.4.37 (11 Dec 2026, Ad Maker Build S14c) — THE CLIENT PAGE ENDS WITH THE ONE SAVE RAIL. Jeff: "that save bar - it is
     a real problem - it must be fixed to the bottom, period. always. We have a gold standard for these bars". The client
     page and Add Client drew the old .asm-save-bar, which sat in the flow and could land mid-screen over the content.
     · Both now draw ix-save-rail's bar (ix-save-rail v1.0.3 CSS, already on TA): gold, full width, fixed to the bottom
       of the window, above everything, with the page given room so nothing hides under it.
     · Left: the unsaved count (Add Client also says how many fields are filled). Right: Cancel as a real button, then
       Save & Publish, then Save. Cancel, Save and Publish stay dimmed while nothing has changed.
     · The buttons keep their cm-mf-* classes, so every handler (cmDoSave, cmCancelAll, cmDoCreate, busy states) is
       unchanged.
   v1.4.36 (11 Dec 2026, Ad Maker Build S14c) — CURRENT ADS SHOWS ONLY WHAT RUNS NOW, IN A 2×2. Ruled (Jeff, 11 Dec, option
     A): "Current ads shows only what runs now … so you could redesign so the 4 ad types are in a 2x2 setup".
     · Four fixed cards, Banner · Sidebar on top, Text ad · Splash below (SHAPES_ORDER). Each holds the running version:
       picture centred in a fixed frame, its name, its date, "Running now". Nothing running reads so, in a dashed frame.
     · Every other version (sent, held, answered, earlier) lives on Proofs. A card with other versions says how many,
       and the link opens Proofs.
     · The Publisher Portal line stays above: choosing what runs is still done there.
   v1.4.35 (11 Dec 2026, Ad Maker Build S14c · Test 2) — A PROOF IS "PICKED" ONLY WHEN THE CLIENT HAS ANSWERED. Test 2 on
     Kitchen Wise showed BA-046's B, C and D all "Answered · picked" while the job is Sent and waiting. The state read the
     ad's own approval (and "selectable"), which says the ad may run, not that this round was answered.
     · While the job is started, in Canva, saved or out, every sent proof reads "Sent · waiting for answer".
     · Once the job is answered, authorized, approved or closed, the ad's approval decides: Approved = picked, Sent back =
       changes asked, Not approved = not picked, anything else = waiting. "Selectable" no longer counts as picked.
   v1.4.34 (11 Dec 2026, Ad Maker Build S14c · Test 1) — THE COLOUR AND FONT PARTS SIT ON ONE LINE, IN COLUMNS. Jeff:
     "Improve alignment to world class standard". Each part is a fixed cell: a small caps label (80px, the row label's size) then the value,
     centred on one 20px line. A swatch is 16px, square to the text, with its hex in tabular figures beside it. Main and
     Heading share the first column, Accent and Body the second, so the two rows line up. No dot separators.
   v1.4.33 (11 Dec 2026, Ad Maker Build S14c · Test 1) — EVERY COLOUR AND FONT IS SHOWN, NAMED, WITHOUT EDIT. Jeff: "Why are
     we hiding the detail colors? BAd UX to have to 'edit' to see color hex!!!! Put it out there?!"
     · Colours always reads "Main ■ #C17B1E · Accent ■ #FFFFFF". A part not set says so in place: "Main missing" in red
       (the main colour is required), "Accent none" in grey (optional).
     · Fonts the same: "Heading Lora · Body Inter", a part not set reads "Heading missing" / "Body missing" in red.
   v1.4.32 (11 Dec 2026, Ad Maker Build S14c · Test 1) — THE BRAND KIT LIST SAYS WHAT IS THERE. Test 1 saved an accent
     colour with no main colour; the list read "Colours · Missing" and hid the accent, and Social showed a green tick over
     "None on record".
     · Colours with only an accent reads "Main colour missing ·" then the accent's swatch. Still counted missing: the
       main colour is the one every ad uses.
     · Social is optional. Empty, it shows a grey dash (no tick, no red) and "None on record · optional".
   v1.4.31 (11 Dec 2026, Ad Maker Build S14c) — THE CLIENTS LIST OPENS WITH THE SHARED TITLE ROW. Jeff: "Clients … ha[s]
     no i affordance - still on olde design". The list (and its brand view) draws IxHeader.titleRow: the title, the ⓘ
     (file, version, what it reads and writes), the client count, "+ Add Client" as the shared primary button. No
     Refresh: the list is read from the page. Pages without ix-header v1.1 keep the old row.
   v1.4.30 (11 Dec 2026, Ad Maker Build S14c · Test 1) — THE BRAND KIT CARD EDITS IN ONE MODE. Jeff on v1.4.29: "i clicked
     EDIT so why the individual pencils? … no cancel shows … SHITTY UX".
     · Edit opens every kit field as a box. No pencil on any field, in either mode. The card's link reads Edit, then cancel
       (puts every kit field back and closes the card); Save stays on the gold bar.
     · A field's own cancel shows the moment its value differs from the saved one, and goes when it matches again; the
       bar's count follows each keystroke. Nothing redraws while typing. The Area line works the same way.
     · Other cards (Account, Overview) keep their per-field pencils for now.
   v1.4.29 (11 Dec 2026, Ad Maker Build S14c · PR 4) — THE CLIENT PAGE'S NEW TABS. Ruled (Jeff, 11 Dec, canvas
     "Ad Maker S14 · Task list and client page", artboards 2 to 5):
     · TOP ROW: Overview · Creative · People · Commitments · Performance · History · Account · Billing.
     · CREATIVE HAS SUB-TABS: Current ads · Proofs · Print ads · Pieces · Brand kit (equal-width buttons under the
       top row). Current ads is the old Creative tab, minus the Brand kit card that sat on top of it, and minus the
       "Make one in Studio › Ad Maker" line under an empty shape (Audit E10). Print ads and Pieces moved in unchanged.
       An old link to #client=<id>&tab=printads|pieces still lands on that sub-tab.
     · PROOFS (new): every proof not running now, from the client's jobs (ix-sales GET /jobs), one card per job,
       newest first, with a dark band (job number, shape, rounds, proofs), the column header row (Proof · Picture ·
       State · Went out on), and the rounds: the current one, then "Earlier rounds". Each proof: its letter (A to D),
       its picture (the ADS version), its state, the sheet it went out on (ix-sales GET /sheets) and Open job. States
       (ruled): Sent · waiting for answer · Answered · picked · Answered · changes asked · On hold · saved for later ·
       Not picked · Earlier round. A proof that is the current ad is left out (it is on Current ads).
     · BRAND KIT (moved): logo, light logo, phone, website, colours, fonts, area line, social, each with a green
       check or a red open circle and the missing ones named at the top; click targets beside them with
       "+ Add a click target". Editing follows the page's rules: Edit opens the fields, a changed one gets the gold
       edge and its own cancel, and nothing saves until the gold save bar's Save. The record's fields go through
       Scenario 114 as before; the area line and click targets go to ix-sales POST /kit (v1.3.51). The Account tab
       no longer repeats these fields (one place per fact).
     · HISTORY (new, was "Documents"): every sheet sent to the client, newest first (ix-sales GET /sheets): page
       picture, sheet and job, version (current, or replaced by), sent date and to whom, answers state, Open PDF,
       Open job. "+ Add a sheet you already sent" opens a small form (kind, job, version, date sent, sent to, PDF
       link); the sheet is added on Save (POST /sheets).
     · PERFORMANCE (new slot): the tab is there; the Performance Report chat fills it.
     · PRINT ADS: "Make ads from this" passes the shapes ticked (Banner · Sidebar · Splash) to
       IxAdsTab.makeFrom(customer, tile, shapes) (ta-admaker v4.13.0+), one linked job per shape.
     HARDCODING: HC-P-AMS14c-1 the Creative sub-tab list (CM_SUBS); HC-P-AMS14c-2 the proof state words (PROOF_WORDS);
     HC-P-CM140-1 (the tab list) changes as above.
   client-manager-v1.4.28.js
   v1.4.28 (7 Dec 2026, Ad Maker Build S11d) — WEBSITE STATUS ON THE CLIENTS LIST. Asked by Jeff: a Website column with a
     green tick (their website was read) or a red cross (it could not be read: not reached, refused, too slow), "Not read"
     when it has not been tried, and a dash when the record has no website. Hover shows when and why. From ix-sales
     v1.3.49 GET /finds/reads, read once when the list is drawn. Nothing else changed. HARDCODING: none.
   client-manager-v1.4.27.js
   v1.4.27 (7 Dec 2026, Ad Maker Build S11d) — THE PEOPLE TAB. Ruled (Jeff, 7 Dec): a client's people are managed on their own
     tab, between Pieces and Commitments (ix-people v1.0.0 draws it: name, job title, email, phone, bio, photos of them, the
     headshot chosen from those photos, a found headshot to use or not). Its badge counts people with a headshot waiting.
     Clicking a person's tile on Pieces (ix-pieces v1.0.11) opens them here. HARDCODING: REC_TABS gains People (HC-P-CM140-1).
   client-manager-v1.4.26.js
   v1.4.26 (6 Dec 2026, Ad Maker Build S11d) — LOGOS ARE TRIMMED. Ruled (Jeff, 5 Dec): every logo is kept trimmed of its empty
     edges, the original file untouched on Uploadcare. A logo chosen with the record's upload box (Logo Link, Logo Link Light)
     is saved as its trimmed copy (<file>/-/trim/, Uploadcare's edge trim); Add client's logo pick already was (v1.0.18).
     HARDCODING: HC-P-AMS11D-8 TRIM '-/trim/' (as ix-sales and ix-pieces). Nothing else changed.
   client-manager-v1.4.25.js
   v1.4.25 (5 Dec 2026, Ad Maker Build S11c) — LOOK AT THEIR WEBSITE AGAIN, FROM INSIDE THE CLIENT. The Pieces tab (ix-pieces
     v1.0.4) gets the client's website, saved brand colours and the colour reader's address, and onUseColours: when staff
     click "Use these colours" there, the two colours and their evidence are written through Scenario 114 (brand114, the
     echo checked, as the Brand kit always was) and the record's Brand kit shows them without a dirty edge. HARDCODING: none.
   client-manager-v1.4.24.js
   v1.4.24 (5 Dec 2026, Ad Maker Build S11c) — THE CLIENTS LIST HOLDS VIEWS OF THE LIST ONLY. Ruled (Jeff, 5 Dec): the row
     under the Clients title shows All, Active, Prospect, Paused and Inactive, nothing else; what belongs to one client
     lives inside that client's record. The Brand colours pill and the Website pictures pill (v1.4.5, v1.4.23) and their
     views are gone. Brand colours stay in each record's Brand kit; website pictures in each record's Pieces tab; existing
     customers' websites are read once overnight by ix-sales v1.3.42. The brand colours run's functions stay in the file
     unreached until a tidy pass. HARDCODING: none.
   client-manager-v1.4.23.js
   v1.4.23 (5 Dec 2026, Ad Maker Build S11c · step 2) — READ EVERY CUSTOMER'S WEBSITE FROM THE CLIENTS LIST. Ruled (Jeff, 5 Dec,
     option A of the placement mockup): a "Website pictures" pill beside Brand colours opens its own view, built like the Brand
     colours run. One summary line (read · refuse automated reads · failed · to read · with no website · pictures to check),
     a "Read N websites" button and Stop, a progress card with a running count, and one row per customer: name, website,
     what the read found, pictures waiting to check, and Open (the client record). The button calls ix-sales
     POST /finds/backfill (two customers per call) again and again until left is 0 or Stop is pressed; the view comes from
     GET /finds/summary (ix-sales v1.3.41). A failed read has Read again on its row (IxPieces.readSite). A website that refuses
     automated reads is shown as such and is never worked around. Leaving the page while it runs asks first.
     HARDCODING: none (two per call is the backfill's own default).
   client-manager-v1.4.22.js
   v1.4.22 (5 Dec 2026, Ad Maker Build S11c · step 1) — A NEW CUSTOMER'S WEBSITE IS READ ON ITS OWN. When Add client (the form,
     and CmQuickCreate for the Allocator) creates a customer that has a website, the page starts the website read for it
     (ix-pieces v1.0.3 IxPieces.readSite → ix-sales POST /finds/read) as soon as Scenario 111 returns the new id. It does not
     wait for the read: the pictures land in the customer's Pieces tab under To check a minute or two later. A website the
     site refuses is recorded as "Website refuses automated reads", as the tab's button does. No new screen. HARDCODING: none.
   client-manager-v1.4.21.js
   v1.4.21 (5 Dec 2026, Ad Maker Build S11b · step 3) — the client page gains Pieces (mockup ruled yes, Jeff 5 Dec), drawn by
     ix-pieces v1.0.0: website finds to check (Keep, Drop), the kept logo, people and pictures, Read their website again.
     The tab shows how many finds wait. HARDCODING: HC-P-CM140-1 (the tab list) gains Pieces.
   client-manager-v1.4.20.js

   v1.4.20 (1 Dec 2026, ASF Rethink A4 · board 8; Jeff: "Is the note even necessary? Isn't CURRENT obvious?") — THE
   CREATIVE TAB SAYS WHERE EACH VERSION STANDS. The notes under Banner, Sidebar, Text ad and Splash are gone. The
   running version keeps its green border and Current tag; every other version has one plain tag: Waiting for
   approval, Sent back, or Approved · not current (a pending choice still reads "<choice> on Save"). The line under
   the name is the date alone. Nothing else changed.

   v1.4.19 (1 Dec 2026; Jeff: "Needs to add PUBLISHER to form submission") — ADD CLIENT SENDS ITS PUBLISHER. The create
   post to Scenario 111 carried titleSlug only; the Clients tab's updates already sent publisherId. Create now sends
   publisherId (PUBLISHER_ID, the same value the updates send; on a title with no clients yet, #title-admin-id's
   data-pub, as ta-asf reads it) and taItemId. Pairs ta-asf v1.12.25. Nothing else changed.

   v1.4.18 (30 Nov 2026) — A WEBSITE WITHOUT https:// NO LONGER FAILS THE CREATE. Scenario 111 run 17d9522b (Jeff,
     30 Nov 7:11 pm): "Invalid URL in parameter 'contact-website'" for "www.Got-Rubbish.co", so Webflow refused the
     whole create and Make answered the page with a non-JSON failure. Add client (the form and CmQuickCreate) now puts
     https:// in front of any link field that has no scheme before sending (website and the social links alike).
     The create's error now says what Make answered when it is not JSON. HARDCODING: none.

   v1.4.17 (30 Nov 2026, Ad Maker Build S6) — ADD CLIENT WITHOUT THE FORM, FOR THE ALLOCATOR.
     Jeff asked whether Create on the Allocator makes a usable customer: it sent only the name to Scenario 111.
     window.CmQuickCreate(prefill) runs this page's own Add client path without showing it: the fields read off the
     print ad (name, website, phone, email, address, city/state/zip), then the website read (extract-client: tagline,
     description, services, socials, category, neighbourhood, logo initials, short code), then the brand colours and
     fonts (brandFind), then Create (Scenario 111) and the finish (Scenario 114), exactly as Add client does. Answers
     a Promise of { id, name, filled: [labels], notes: [what did not happen] }. The Clients tab is left as it was (no
     record opens). ix-print-ads v1.0.7 calls it. Nothing else changed.

   v1.4.16 (30 Nov 2026, Ad Maker Build S6) — A PRINT ADS TAB.
     Ruled (Jeff, 30 Nov, mockup "Print ads into inventory" v0.1): the client page gains "Print ads", the print ads
     kept for this customer from the Allocator, one tile per ad naming every issue it ran in. Tick tiles and Remove
     takes them off the customer only (the print issue keeps its page). "Make an ad from this" opens the Ads tab's
     Ad Maker with the tile as the source (ta-admaker v4.12.44, IxAdsTab.makeFrom). The tab is drawn by ix-print-ads
     v1.0.0 (stored in ix-content v1.5.0, not Webflow); without it the tab says so. Its count shows once read.
     HARDCODING: HC-P-CM140-1 (the tab list) gains Print ads.

   v1.4.15 (24 Nov 2026, Publisher Portal S14) — COMMITMENTS IN THE SAME SECTIONS AS THE PORTAL.
     Rulings (Jeff, 24 Nov, S13 rulings 4 and 5; S14 answer 2a): the client page keeps its Commitments tab, one customer's
     sales, read-only, in the same table and sections as the Publisher Portal: Needs you, Running now, Starting later,
     Ended (collapsed), each with its count and a chevron at the far right; empty sections are not drawn. The table is
     ix-table v1.1.0; the section is ix-sales' answer (GET /sales section, v1.3.16), worked out nowhere here. The Status
     column goes (the section says it); Comp is the Type tag.
     · Each row ends with "Open in Portal", which opens the Publisher Portal in this browser tab on that sale
       (?sale=<id>#obligations, its section opened), with ?back= this client's Commitments tab, so the Portal's
       "← Back to TA Studio" link returns here (ps-shell v1.0.6).
     · Sections and the table's state are kept while the page redraws (another tab, a save).
     Needs ix-table v1.1.0 (+ CSS) and ix-sales v1.3.16 on TA Studio. HARDCODING: HC-P-PP14-7 the column weights and words.

   v1.4.14 (10 Nov 2026, Publisher Portal S9) — AD DECISIONS MOVE TO THE PUBLISHER PORTAL (option B).
     Jeff ruled (10 Nov): staff act on ads in the Publisher Portal "as the publisher", so there is one
     screen and one write path, and every decision writes a PUBLISHER REVIEWS row with the staff login
     (this page wrote Scenario G and 114 directly: no review row, no approver, a send-back with no note).
     · The Creative tab's version cards are read-only: picture, name, date, approval word, and the
       "Current" chip. No Approve, Send back, Make current or undo here any more.
     · The Creative tab opens with one line and a button: "Ad decisions are made in the Publisher
       Portal" · "Open in Publisher Portal ↗". The button opens /publisher/<publisher slug>?customer=
       <this customer>#ads in a new tab (ps-ads v1.0.8 opens that customer's row). The route is
       TA_CONFIG.publisherRoute or '/publisher/{slug}' (the same pattern as Quill's Portal button);
       the slug is read from the page's data-publisher-slug (the binding ta-chrome reads). A missing
       slug says so on the button's line; nothing is guessed.
     · cmApproveAd / cmSendBackAd / cmPickAd now open the portal instead of staging, so an old link or
       a cached handler cannot stage an ad write from this page. The save bar no longer carries ad
       approvals or current-ad picks (nothing stages them).
     HARDCODING: HC-P-PP9-5 the default route '/publisher/{slug}' and the words on the Creative tab.

   v1.4.13 (9 Nov 2026, Publisher Portal S8) — THE STAFF LOGIN GOES TO /customer-ads.
     ix-issue-data v1.0.170 no longer answers /customer-ads on the origin
     alone: it takes the Make key, or an allowed origin carrying a
     Memberstack login that ix-members says is staff. This page is staff's,
     so loadCustomerAds now waits for the member token (memberToken(), the
     same helper loadSales uses) and sends it as Authorization: Bearer.
     Without a token the Worker answers 401 and the page says so in the
     same place it reported other Data Worker failures. Nothing else
     changes; the request still asks for one customer and never for the
     archive (?archived=1 is the portal's).

   v1.4.12 (8 Nov 2026) — ADD CLIENT SHOWS THE BRAND KIT ONCE.
     1. v1.4.11 appended the Brand kit group to GROUPS for the record's
        Creative tab, but the Add form renders every group, so Add showed
        the five brand fields twice: the Brand kit card (filled by the
        Worker, saved through 114) and an empty group at the bottom
        (filled by nothing; its colours were stripped from the 111 body
        and its fonts went to 111, which has no mapping — typed values
        were lost without a word). The group is now skipped on Add. The
        card is the one place; the group stays on the record.
     2. The 111 body also drops brandFontHeading / brandFontBody and
        logoLinkLight, matching the colours: everything in the Brand kit
        is written by 114 after the create.
     3. A font typed in the card without a weight gets the default on
        blur: 700 for Heading, 400 for Body ("EB Garamond" → "EB Garamond
        700"). Before, it failed FONT_RX and was silently not saved.
        HC-P-SSB5-5 (the "<Family> <weight>" form) is unchanged; the
        defaults are the same 700 / 400 the Worker uses.

   v1.4.11 (6 Nov 2026, SS-Fork B · Creative S5) — BRAND FONTS.
     Ruling 6 Nov (S4): a customer's ad fonts live on CUSTOMERS, Brand
     Font Heading (brand-font-heading) and Brand Font Body
     (brand-font-body), each "<Family> <weight>", e.g. "Playfair Display
     700". extract-client v1.3.0 reads them from the website on the same
     /brand-colours call (only fonts on the platform list come back).
     1 · ADD CLIENT. The Brand colours card is now the Brand kit card:
         under the two colours, two font boxes (Heading, Body) filled by
         the Worker's answer, gold when typed, each with a cancel link
         back to what was found. A font the site uses that is not on the
         platform list is named in the note. Create saves both through
         Scenario 114 as brandFontHeading / brandFontBody and checks the
         echo (TOAST-TRUTH), like the colours.
     2 · THE RECORD. A "Brand kit" group (Brand Color Main, Brand Color
         Accent, Brand Font Heading, Brand Font Body, Logo Link Light)
         shows on the Creative tab with the record's normal Edit / gold /
         Save path, so what Add can set, Edit can change (edit parity,
         ruled 11 Oct). The group is appended when TA_CONFIG
         .customerFieldGroups does not carry one, so a page override
         cannot hide it. The values are read from data-brand-font-heading,
         data-brand-font-body and data-logo-link-light on .customers-wrapper
         (add the attributes on the TITLES-ADMIN Template).
     Needs Scenario 114 v1.3 (maps brandFontHeading, brandFontBody).
     HARDCODING: HC-P-SSB5-4 (provisional) the Brand kit group's fields
     and placement on Creative; HC-P-SSB5-5 the font value form
     "<Family> <weight>" (one place: FONT_RX).

   v1.4.10 (6 Nov 2026, SS-Fork B · Creative S3) — CREATE FINISHES IN 114,
     AND OPENS THE NEW CLIENT ON THE TAB.
     1. Choice fields go through 114 with Webflow's option ids. Test 3
        created Ace Home Hardware with Client Status set but Customer Type
        empty: Scenario 111 turns option labels into ids with its own typed
        list (a hardcode in Make), which no longer matches Webflow's
        Customer Type choices. Customer Type, Client Status and Profile
        Status now leave the 111 body and are written by the same 114 call
        that saves the brand colours, as the option ids read live from
        Webflow (/customer-ads customerOptions, the way the client page
        already saves them). Each is checked against 114's echo. A label
        Webflow does not offer is named, never sent blank.
     2. After Create the page stays on the Clients tab and opens the new
        client's record there (ruled 6 Nov). The jump to the old
        /end-customers/<slug> page (v1.0.20) is gone.
     3. If the 114 write fails, the customer still exists: the success
        card names what was not saved (colours, or which choice field) and
        stays up; Done returns to the list.

   v1.4.9 (6 Nov 2026, SS-Fork B · Creative S3) — ADD CLIENT FIXES FROM
     TEST 1 (Ace Home Hardware).
     1. The first colour run after Auto-fill sends the website read's
        best-guess logo (imageUrl, else the first candidate). Ace's site
        names no logo the Worker could find, so the first run said Not
        found; with the logo it finds red #CC2127 and gold #E6B91E.
        Picking a logo still runs again with the uploaded file.
     2. Typing a colour shows at once: the swatch fills and the field
        turns gold while you type, not only after leaving the box. Each
        colour sits in the same gold card as the form's other filled
        fields, with its cancel link. Hex boxes are sized to show
        "#RRGGBB" (inline sizes; the page's input styling had squeezed
        them).
     3. cancel on the Add form goes back to the empty form you opened:
        the website URL, the logo thumbnails and the picked logo clear
        too, along with the brand colours.

   v1.4.8 (6 Nov 2026, SS-Fork B · Creative S3) — BRAND COLOURS ON ADD
     CLIENT. Ruling 5 Nov: a customer's brand colours are found from its
     website when the customer is added; Jeff is asked only when none are
     found. The Add form gains a Brand colours card under the website read:
       - After Auto-fill, extract-client /brand-colours runs with the
         website (the Worker finds the site's own logo).
       - When a logo candidate is picked and uploaded, it runs again with
         that logo (sent as PNG, which the model can read), because the
         logo is the strongest signal. A box Jeff has typed in is never
         overwritten by a later run.
       - "Find colours" runs it on demand from the Business Website field,
         for a client added without Auto-fill.
       - Found: two swatches with hex boxes and the Worker's evidence line.
         Not found: the boxes stay open with the reason beside them; that
         is the only time Jeff is asked. Typed values are gold until
         Create, each with its own cancel link back to what the Worker
         found.
     Create: Scenario 111 creates the customer as before, but no longer
     receives the colour keys. Once 111 answers with the new id, one
     Scenario 114 write saves brand-color-main, brand-color-accent and
     brand-color-evidence, checked against 114's echo (TOAST-TRUTH), and
     only then does the page go to the customer. A not-found result is
     saved too ("Not found: <why>"), so the Brand colours run skips it.
     A hand-typed colour saves its evidence as "Set by hand, <date>." If
     the 114 write fails the customer still exists: the success card says
     the colours were not saved and stays put (no redirect).
     The concurrency of the one-off Brand colours run (two at a time,
     HC-P-SSB-9) is unchanged. Nothing else changes.

   v1.4.7 (6 Nov 2026, SS-Fork B · Creative S2) — SWATCHES SHOW THEIR
     COLOUR. On the live T-A page a stylesheet rule with !important clears
     the background of spans, which beat v1.4.6's plain inline colours:
     every swatch drew as an empty box and the status pills lost their
     fill. The swatch and status pill are now <i> elements (not spans)
     and their inline background carries !important, which outranks any
     stylesheet rule. Nothing else changes.

   v1.4.6 (5 Nov 2026, SS-Fork B · Creative S2) — BRAND COLOURS VIEW
     SURVIVES THE PAGE CSS. On the live T-A page the view drew with none
     of its own styling: the "Find brand colours" button was invisible
     (white on white), the status pills and empty swatches had no fill.
     The page's own rules out-rank the tab's injected sheet for buttons
     and spans. Fix: the run, Stop and Save buttons use the shared
     ix-btn ix-btn--primary / --danger classes (written to win on .t-a),
     and the swatches, status pills and progress bar carry their colours
     as inline styles, which no sheet can override. Nothing else changes.

   v1.4.5 (5 Nov 2026, SS-Fork B · Creative S2) — BRAND COLOURS VIEW
     AND ONE-OFF RUN. A "Brand colours" pill on the Clients list opens a
     table: Client name, Main and Accent (swatch and hex), Evidence,
     Status. "Find brand colours" works through this publisher's clients
     that have a website and have not been tried yet, two at a time:
     extract-client v1.2.0 /brand-colours recommends the two colours with
     one line of evidence, and Scenario 114 writes brand-color-main,
     brand-color-accent and brand-color-evidence straight onto the
     customer (ruling 5 Nov: straight in; Jeff only corrects). A client
     with no clear colour gets "Not found: <why>" as its evidence and no
     colours. Each write is checked against 114's echo (TOAST-TRUTH).
     Progress card with Stop; the tab warns before closing while it runs.
     Hex values can be corrected in the table: gold border, cancel link,
     Save at the bottom right; the evidence becomes "Set by hand, <date>".
     The three fields are read from the page's data-brand-color-main,
     data-brand-color-accent and data-brand-color-evidence attributes on
     .customers-wrapper, beside the field groups, so a TA_CONFIG group
     override cannot hide them. Worker URL: TA_CONFIG.brandColoursUrl, else
     TA_CONFIG.extractClientUrl + '/brand-colours'. CREATE_KEY_MAP gains the
     three brand fields and logo-link-light (114 v1.2 maps all four).

   v1.4.4 (5 Nov 2026, SS-Fork A · Mechanics S2) — THE ADDRESS CAN NAME A TAB.
     A page loaded with #client=<id>&tab=<tab> opens that record on that tab
     (overview, creative, commitments, account, billing). The Revenue Picker
     (ipp-revenue v1.7.5) opens a customer with no current splash this way,
     on Creative, so a version can be made current. Without tab= the record
     opens on Overview, as before. Once open, the address goes back to
     #client=<id>. Nothing else changes.

   v1.4.3 (5 Nov 2026, SS-Fork A · Mechanics S1) — SWITCHES READ FROM THE
     RECORD, NOT THE PAGE. Graze Craze's Expert Contributor is on in
     Webflow, but the page said No: switches were read from the T-A page's
     DOM attributes, which do not carry them reliably. When /customer-ads
     answers (ix-issue-data v1.0.158+), every switch field takes the
     record's value (customer.switches); an edit already made is kept. The
     DOM read also accepts True / Yes now.

   v1.4.2 (5 Nov 2026, SS-Fork A · Mechanics S1) — the Account logo keeps
     its own proportions: the page's image rules set a width and height on
     it, so it now carries width and height auto (important) inside its
     200 x 64 box, with object-fit contain.

   v1.4.1 (5 Nov 2026, SS-Fork A · Mechanics S1) — FIRST LOOK FIXES (Test 4).
     1 · The page uses the full width of the tab. The v1.3.0 rule
         .cm-rec{max-width:1100px} came later in the sheet than v1.4.0's
         .cm-pl{max-width:none} and won; the record now overrides it.
     2 · The Overview Commitments card was 70px wide: its grid class
         cm-c5 collides with the client list's column class .cm-c5
         {width:70px}. The card grid uses cm-span-4…8 now.
     3 · Wider screens get wider layouts: Overview's cards sit on a
         12-column grid without a cap; the Account groups run three
         across from 1500px.
     4 · The current tab's coral underline is straight (the page's
         button radius bent it).
     5 · Account reads links short: the logo shows as its picture; any
         other link shows without https:// and www., on one line.

   v1.4.0 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE CLIENT PAGE,
   ORGANISED BY JOB, IN THE PUBLISHER PORTAL LOOK.

     Ruled by Jeff after client page mockup v0.2: opening a client is not
     data entry. The record is five tabs, each one job, in the Publisher
     Portal's design (ps-shell v1.0.2): Newsreader for the name and the
     shape names, Josefin Sans caps for the eyebrow, tabs and card
     labels, Sen for everything else; warm cream ground, white boxes on
     thin rules, coral underline on the current tab, blue pill buttons.
     No DM Sans or DM Mono on the record.
       OVERVIEW · "Needs you" (versions waiting for approval, sends due
         or missed, a missing sidebar, a current ad that is no longer
         one of the customer's live versions), the customer's
         commitments as green boards, the current ads, and contact.
       CREATIVE · each shape as a row of versions from /customer-ads:
         current (green), other approved versions with "Make current",
         versions waiting with "Approve & make current" and "Send back".
         Send back stages the shape's "Sent back" approval; nothing else.
       COMMITMENTS · the customer's sales records from ix-sales GET
         /sales?publisher=<id>, filtered to this customer: product,
         type, runs, frequency, qty, remaining, board, status. Needs
         TA_CONFIG.salesUrl and a Memberstack login (the page's own),
         like the Publisher Portal.
       ACCOUNT · the data-entry groups, read as plain text, each with an
         Edit link that opens only that group's fields. Changes are gold
         until Save, with the field's own cancel link.
       BILLING · a placeholder that says why: no price, invoice or
         payment is stored anywhere yet.
     One sticky save bar (.asm-save-bar) serves the whole record: staged
     approvals, current-ad picks and Account edits save together, by the
     v1.2.4 path (Scenario G approveAd, then Scenario 114).
     Add Client keeps the v1.3.0 form: it is the one time every field is
     typed in.
     Assumed, Jeff to correct: the five tabs as listed; the four "Needs
     you" items above; Billing visible as a placeholder.
     NEEDS: TA_CONFIG.salesUrl (the ix-sales Worker), the Google Fonts
     Newsreader, Josefin Sans and Sen (this file adds the link once).
     HARDCODING: HC-P-CM140-1 tab names and order; HC-P-CM140-2 the
     approval choice named "Sent back" (read by name, like "Approved",
     HC-P-CM124-2); HC-P-CM140-3 the Portal palette and fonts, copied
     from ps-shell v1.0.2 until the platform tokens carry them (Design
     Family Audit v0.1, step 1).

   v1.3.0 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE CLIENT RECORD IS A
   SURFACE, NOT A MODAL.

     Ruled by Jeff: follow what the platform already does when a list
     opens a record. Pub Plans opens IPP as its own surface, the Asset
     Library hands the whole surface to the Asset Workbench and ASF
     (and returns to the same list), Print Issues hands it to Intake
     Review. None uses a modal or a list-left split. So:
       - The record takes the whole Clients tab (#client-manager-mount).
         The body-level portal and its overlay are gone, and with them
         the z-index fight that began in v1.0.13.
       - Header as Intake Review: the way back ("All clients") sits
         ABOVE the header, never in it (UX-016). The eyebrow reads
         CLIENTS · CLIENT RECORD (or CLIENTS · NEW CLIENT) (UX-017);
         the client's name is the title, first and flush left. The
         version sits behind the ⓘ badge (IxInfo), not in the header.
         The avatar circle is dropped: the title goes first.
       - The canonical sticky save bar (.asm-save-bar,
         title-admin-page-design): counts on the left; cancel, Save and
         Save & Publish on the right; gold top edge while anything is
         unsaved.
       - Leaving with unsaved changes asks first: "All clients" asks
         in the page, and closing or reloading the browser tab gets the
         browser's own prompt.
       - Each record has an address, #client=<CUSTOMERS id>. Opening a
         record sets it; going back clears it; a page loaded with it
         opens the Clients tab and that record. The list comes back
         with the same filter, search and scroll position.
       - Toasts go through IxToast (ix-success-toast) when the page has
         it. v1.2.x's own toast sat at z-index 100000 under the modal
         overlay (2147483000), so no save ever showed one; Jeff saw no
         toast in Test 2 although both saves were written.
       - The text-ad card shows the version name above its text.
     Data paths are unchanged: /customer-ads, Scenario 114, Scenario G
     approveAd. Add Client is the same surface, empty.
     HARDCODING: HC-P-CM130-1 the eyebrow words "Clients · Client
     record" / "Clients · New client"; HC-P-CM130-2 the hash key
     "client".

   v1.2.5 (5 Nov 2026, SS-Fork A · Mechanics S1) — THE T-A PAGE HAS NO
   planBoard; DEFAULT ADS RETIRE FROM THE FORM.

     1 · The Data Worker base. v1.2.4 read it only from
         TA_CONFIG.planBoard, which the IPP page sets and the T-A page
         does not, so Current ads said "TA_CONFIG.planBoard is not set".
         It now reads TA_CONFIG.planBoard, else TA_CONFIG.planList (the
         Worker's /plans address, which T-A does set), and keeps the
         part before /plan-board or /plans. Same rule as
         ta-create-from-print (HC-P-CFP-6).
     2 · The "Default ads" group is removed: Default ART AD
         (default-paid-ad-ulc-link) and Default Sponsorship AD
         (default-sponsorship-ad-link---ulc). Nothing that runs reads
         either one any more: the Data Worker stopped at v1.0.154 (the
         site and the email in-article ads read the customer's current
         banner), Scenarios 206, 104, 108, 110G, 114 and 121 do not read
         them, and the remaining mentions are display only (the ASF ad
         form's "may be outdated" reference block) or code no tile
         uses (ipp-dropdown v1.0, a hidden field in ta-page-body). The
         Webflow fields stay, untouched; 114 keeps its ifempty mapping,
         so nothing is cleared.

   v1.2.4 (5 Nov 2026, SS-Fork A · Mechanics S1) — CURRENT ADS ON THE
   CUSTOMER, AND THE REAL WEBFLOW CHOICES.

     CURRENT ADS. A new "Current ads" group holds the customer's four
     current-ad pointers on CUSTOMERS: current-banner-ad,
     current-sidebar-ad, current-splash-ad, current-text-ad. They are
     read from the Data Worker (ix-issue-data v1.0.157+ GET
     /customer-ads?customer=<id>), which lists every version of each
     shape the customer has, newest first, with its approval.
       - Read mode shows the current version by name, with its
         picture (or its text, for a text ad). A customer with a
         banner and no sidebar shows the quiet note "No sidebar yet".
       - Edit (pencil) lists the approved versions as choices. Below a
         divider, versions not approved yet are greyed with their
         approval word (Pending, Sent back, or "Not approved") and an
         Approve link. Approve stages the approval AND picks that
         version; both show gold until Save; "undo" takes it back.
       - Save writes staged approvals first, one Scenario G (110G)
         call per ADS row, action "approveAd", and checks each echo.
         Then the pointers go to Scenario 114 with the other changes.
         A pointer whose approval was not confirmed is held back and
         stays gold, so a version is never made current unapproved.
       - Add mode cannot set current ads: a new customer has no
         versions yet. The group says so.

     THE REAL CHOICES. Customer Type, Client Status and Profile Status
     now list Webflow's own choices, read from /customer-ads
     (customerOptions), instead of the typed lists that did not match
     Webflow (Advertiser/Contributor/Sponsor/Vendor; Prospect; New).
     An unmatched pick used to make 114's switch() return empty, so
     the old value was kept silently. The form still holds names; on
     Save to 114 each is sent as its option id, and 114 maps the id
     straight (its switch() hash tables are removed). The echo is
     compared id to id. Create (Scenario 111) still sends names.

     NO MORE FALSE "SAVED". Fields 114 does not write could be edited
     and were reported saved because nothing echoed them:
     Directories, Directory Tags, Newsletter Archive, Logo Image,
     Profile Page Image, (Self) This Item ID. They are read-only here
     until 114 maps them (Directory Tags becomes a multi-reference
     picker then). Filtering Categories is removed. Save now counts a
     changed field as saved only when 114's echo shows it.

     FOOTER. The "cancel" link sits beside Save, bottom right, and
     counts staged approvals with the other unsaved changes.

     NEEDS: ix-issue-data v1.0.157; TA_CONFIG.planBoard (the Worker
     base is read from it) and TA_CONFIG.makeStudio (Scenario G);
     Scenario 114 mapping the four pointers and the three option ids;
     Scenario G route approveAd.
     HARDCODING: HC-P-CM124-1 the four shapes, their pointer slugs and
     their labels (mirror ix-issue-data CURRENT_ADS, HC-P-SSA1-1);
     HC-P-CM124-2 the approval choice named "Approved" (read by name
     from approvalOptions); HC-P-CM124-3 Scenario G action "approveAd"
     and its keys adItemId, bannerApproval, sidebarApproval,
     splashApproval, textAdApproval.

   v1.2.3 — Switches are ON or OFF. There is no third state.

     THE DEFECT. Webflow switches are booleans. This file treated
     false as "no value" in three places, which invented an empty
     state that does not exist:
       - line 812 hasVal excluded false, so an OFF switch rendered
         as an em-dash and read as "not set"
       - the same test in the live dirty-repaint path
       - the DOM scan produced false for a missing attribute, which
         then displayed as empty
     Turning Hide from Directory off therefore looked like nothing
     happened: the value changed, the row re-rendered as empty, and
     there was no visible difference from before.

     THE FIX. A switch always hasVal. Read mode prints On or Off.
     Edit mode is an explicit Off/On button pair rather than a bare
     checkbox. cmSetVal coerces to a real boolean on the way in, so
     the dirty diff and the "1"/"0" sentinel sent to 114 both stay
     honest. Anything falsy is OFF.

     ALSO — derived fields stopped going stale-dirty. Parent
     Category Name and Parent Category ID are written into
     MODAL.edit by the cascade but excluded from `changes` because
     the client does not own them, so MODAL.orig never caught up
     and they stayed gold after a successful save. They are now
     reconciled from the echoed fieldData, which is what Webflow
     actually stored. Still TOAST-TRUTH: read from the response,
     not assumed.

   v1.2.2 — Changed fields only; 114 fills the rest from Webflow.

     Scenario 114 now runs getItem in front of updateItem and maps
     every field as
         ifempty(1.fieldData.<camel>; 5.fieldData.<slug>)
     so an unsent field falls back to what the record holds AT
     WRITE TIME. Verified live: sending only `neighborhood` left
     tagline, name, hide-from-directory and all three option
     fields exactly as they were.

     That lets the client go back to sending only what changed,
     which removes the staleness hazard v1.2.1 carried: MODAL.orig
     comes from the page-load DOM scan, so a full merged payload
     would have written page-load values over anything edited in
     Webflow since.

     SWITCHES SEND "1"/"0", NOT BOOLEANS. false reads as empty to
     ifempty, so an untick would fall back to the stored true and
     silently revert. 114 reads the sentinel with if(). The one
     that matters is hide-from-directory: suspend a non-payer,
     save, un-suspend.

     PARENT CATEGORY NAME is sent from here. 114 dropped its
     get MAJOR CATEGORY module — it fired on an empty item_id for
     uncategorised customers and its filter killed the whole
     chain, so a save on an uncategorised customer was a silent
     no-op.

     KNOWN LIMITATION. A text field cannot be CLEARED through this
     path: "" reads as empty and ifempty restores the old value.
     Not silent — the diff sees the old value return, the field
     stays dirty, the toast names it. Fixing it needs a __CLEAR__
     sentinel in 114.

   v1.2.1 — Mapped Webflow modules; full merged payload.

     THE RULE. A field edited on the form updates the record. A
     field not edited survives untouched.

     Sending only changed keys cannot satisfy that. The scenario
     would need ifempty() against a getItem to preserve the rest,
     and ifempty cannot tell a deliberately cleared field or an
     unticked switch from an absent one - both would silently
     revert, and both ARE edits. So the client now sends the FULL
     merged field set: every editable field carries its edited or
     its current value. No preservation logic exists to be wrong.

     v1.2.0 used a raw Webflow API call because the changed-field
     set was dynamic. That was the wrong trade. It broke on header
     serialisation (HTTP 500, "Header name must be a valid HTTP
     token"), and it would have broken again on slugs: the client
     sends 'business-category' but Webflow's field is 'section'.
     114 is now built on mapped updateItem + publishAnItem,
     reusing Scenario 111 module 3's verified field map including
     its switch() expressions for the three option fields.

     CM_TO_WF translates Client Manager slugs to Webflow slugs for
     the TOAST-TRUTH diff. Several diverge - contact-website,
     txa---services-N, customer-4-letter-code, section - and none
     of them are guessable.

   v1.2.0 — SAVE ACTUALLY SAVES.

     Through v1.1.4, cmDoSave() built a payload, console.log'd it,
     mutated CUSTOMERS in memory, then copied `changes` into
     MODAL.orig. That copy is what cleared the gold dirty borders
     and dropped the unsaved-change count to zero, so the UI
     reported success because it had updated ITSELF. The webhook
     call was three commented-out lines under a TODO. Nothing
     reached Make. Nothing reached Webflow. Reloading discarded
     the edit.

     WHAT CHANGED
       - Real POST to TA_CONFIG.makeUpdateCustomer (Scenario 114).
       - UX-006 TOAST-TRUTH: ok:true is necessary, not sufficient.
         The response must echo the stored fieldData; it is diffed
         field by field against what was sent, and ONLY confirmed
         fields are committed. Unconfirmed fields stay dirty and
         are named in the toast.
       - UX-005: buttons disable, label changes to Saving... /
         Publishing..., toast reports the outcome.
       - On failure nothing is committed and nothing is cleared,
         so the operator's edit survives.
       - CM_VERSION constant; the mount log said 1.0.2 while the
         file said 1.1.4.

     WHY 114 AND NOT 111. Scenario 111 creates then updates
     unconditionally - modules 3 and 4 both carry filter:null - so
     it has no concept of an existing customer. 114 PATCHes
     /collections/{id}/items/{itemId}/live, updating and
     publishing in one call and returning the stored item, which
     is what makes the diff possible.

     REQUIRES TA_CONFIG.makeUpdateCustomer.
   ============================================================ */
/* ============================================================
   client-manager-v1.1.4.js
   INBXIFY Client Manager — T-A Page Clients Tab
   
   Mounts into #client-manager-mount on the T-A template page.
   Reads customer data from .customers-wrapper hidden collection list.
   Field grouping config from window.TA_CONFIG.customerFieldGroups.
   
   Features:
     - Sortable columns (name, status, type, profile)
     - Filter pills by Client Status + Incomplete modifier toggle
     - Inline search
     - Edit modal: all CMS fields in tile groups, pencil-to-edit,
       gold dirty state, per-field cancel, Save / Save & Publish
     - Add Client modal: empty-state variant with create action
     - Console.log payloads (Make webhook wired in v1.1)
   
   v1.0.0 — initial build
   v1.0.1 — fix DOM selector, attribute map
   v1.0.2 — reference field dropdowns (categories, directories, archives)
   v1.0.17 — cmScrapeClient now: (1) sends REF_DATA.majors names as
             `categories` in the extract-client-worker POST so the AI
             majorCategory guess is constrained to an exact string
             match — resolved to an id via direct lookup, never fuzzy-
             matched, and never touches Minor/subcategory; (2) derives
             `neighborhood` client-side from the city token in
             cityStZip (no AI signal for this field exists). Pairs
             with extract-client-worker v1.1 (footer-safe text
             extraction + social-link regex fallback, so address/
             socials living in page footers survive truncation).
   v1.0.18 — (1) Major AND Minor category dropdowns were both silently
             capped by Webflow's 100-item DOM render ceiling (165 total
             categories today, growing). Fixed by fetching the full
             collection once, live, when Add/Edit modal opens
             (ensureLiveCategories → 112_IBX_getBusinessSubcategories,
             paginated Make-side past the cap), overwriting
             REF_DATA.majors/subs wholesale. Corrected a field-slug bug
             from the first draft of this fix: the parent relationship
             is the "Parent ID" field (parent-id), not a guessed
             "parent-category-bc" — that mismatch is why the first pass
             returned an incomplete/wrong subset. Both dropdowns show
             "Loading…" while the fetch is in flight; falls back to the
             DOM-capped list if TA_CONFIG.getSubcategoriesUrl isn't set
             or the fetch fails.
             (2) Logo picking now uploads client-side, immediately, via
             uploadcare.fileFrom('url', src) — logo-link holds a live
             ucarecdn.com URL (trimmed to content) before Create Client
             is ever clicked, not just after Make processes it on
             submit. Adds a Trimmed/Square variant picker once the
             upload finishes. Falls back to storing the raw scraped URL
             if Uploadcare's JS isn't loaded on the page.
   v1.1.0  — MODAL REORG (per add-client-reorg-mockup-v0_1, Jeff-locked).
             Wide modal (940px), 6-col grid with per-field spans (`w`
             on field defs), fields as label-over-input cards. New
             section order: Who (Name + Type + Expert Contributor +
             Status) → Reach them (address/contact promoted) → Logo
             (Link + Initials + Short Code, one row) → Directory
             placement (Hide/Featured moved here; Parent Name/ID auto)
             → Story (TXA 1–6 as six mini-inputs on one row) → Social →
             Default ads → System drawer (collapsed <details>: Slug,
             Publisher, Titles-Admin, Profile Status, Archive, Logo
             Image, Profile Page Image, Item ID). Titles-Admin now
             shows the T-A NAME — TA_NAME rejects 24-hex IDs and falls
             back to prettified titleSlug. Field slugs unchanged: edit
             state, scrape map, CREATE_KEY_MAP, TXA split unaffected.
   v1.0.22 — Auto-fill now derives Logo Initials (ASF rule: first
             letter of up to 3 words, uppercased) and Short Code
             (uppercase alphanumerics of name, first 4 chars) from the
             scraped name. Fill-only-if-empty prefills; operator can
             overtype. Short Code feeds utm_term advertiser click
             reporting per the Jan-2026 UTM design.
   v1.0.21 — TXA Services 1–6 auto-fill: the AI's comma-sep services
             list is split into the six TXA slots (first six entries)
             after scrape, filling only currently-empty slots so
             hand-entered values are never overwritten. (TXA 1–6 had
             never been AI-wired; only services-comma-separated was.)
   v1.0.20 — (1) Create success auto-redirects to /end-customers/{slug}
             after a 600ms success beat. Requires Scenario 111's
             Webhook Response to include "slug" (module 3's Slug
             output) in the customer object; degrades to the in-place
             success screen + console warning if absent. (2) adgen
             deep-link consumer: arriving on the T-A page with
             ?adgenCust={id}&adgenName={name} (from the end-customers
             page's Generate Ad button) stashes the customer on
             window.IX_ADGEN_PRESELECT + sessionStorage and clicks
             Studio's Generate tab once it renders. AdGen does not yet
             read the preselect — future AdGen patch.
   v1.0.19 — new filename (v18 was cached mid-revision at CDN; also
             honors the never-reuse-deployed-filenames rule). Category
             fetch now parses the corrected 112 response shape:
             { categories: [{id, name, parentId}] } — a flat array
             built by Text Aggregators in Make. The prior page1/page2
             design was structurally impossible: webflow:listItems
             emits one bundle PER ITEM, so raw item arrays never
             existed in the webhook response, and the un-aggregated
             scenario would have fired the response 100+ times per
             call. Logs loaded major/sub counts to console on success.
   v1.0.16 — Create wired to Make + async feedback. cmDoCreate no
             longer console.logs and tears down the modal. It now maps
             internal slugs to the 111_IBX_createEditCustomer webhook's
             camelCase contract, POSTs JSON to CFG.webhookUrl
             (clientManagerWebhook), and runs a state machine: button
             disables + spinner + "Adding…" while creating; on the
             Make {ok:true,customer} response shows a "Client
             Successfully Added" card with a Done button; on failure
             shows an inline error and leaves the modal open to retry.
             Modal never disappears mid-flight. Validation moved off
             alert() to inline error. New client is pushed to the list
             and appears when the card is dismissed.
   v1.0.15 — portal query fix (regression from v1.0.14). v1.0.14 moved
             the modal into #cm-modal-portal but several handlers still
             ran mount.querySelector() for modal elements — and the
             modal is no longer in mount. Symptom: Auto-fill always said
             "Enter a website URL first" because it read the (missing)
             input from mount, got null, and fell back to empty state.
             Same breakage affected scroll-restore, dirty-dot updates,
             and footer save-button enable/disable. All modal queries
             now target portal; the list search (.cm-sr) stays on mount.
   v1.0.14 — modal portal (real z-index fix). v1.0.13 raised the
             overlay z-index and suppressed the active tab, but the
             page MASTHEAD then bled through — because the modal was
             rendered inside #client-manager-mount, trapped in the
             page's stacking contexts (tabs, .publisher-wrapper), so
             no z-index could win. v1.0.14 renders the modal into a
             #cm-modal-portal node appended directly to <body>, out of
             the page stacking soup entirely. Nothing on the page can
             bleed through now. The v1.0.13 tab-suppression CSS and
             body.cm-modal-open flag were removed as no longer needed.
             List still renders into #client-manager-mount; page mount
             is cleared while the modal is open and repainted on close.
   v1.0.12 — AI URL scrape on Add Client. A URL bar appears at the top
             of the Add modal only. Operator pastes the client's
             website; POST { url } to the extract-client Worker
             (CFG.extractClientUrl). Returned fields are written into
             M.edit and the modal re-renders — populated fields paint
             gold/dirty via existing logic, ready for review + Create.
             Returned candidate images render as a logo picker; clicking
             one sets logo-link. Nothing auto-commits. Text + logo only;
             other-image (vision) selection is a later phase.
             Mirrors the extract-event precedent.
            publisher/titles-admin read-only
            major→sub cascading category dropdown
            auto-fill parent-category-name/id from major selection
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ── Config ──
  var CFG = {
    get mountId()    { return 'client-manager-mount'; },
    get webhookUrl() { return window.TA_CONFIG?.clientManagerWebhook || ''; },
    // v1.2.0 — Scenario 114. The create path still uses webhookUrl (111).
    get updateUrl()  { return window.TA_CONFIG?.makeUpdateCustomer || ''; },
    get titleSlug()  { return window.TA_CONFIG?.titleSlug || ''; },
    get taItemId()   { return window.TA_CONFIG?.taItemId || ''; },
    get extractClientUrl() { return window.TA_CONFIG?.extractClientUrl || ''; },
    // v1.4.5 — extract-client v1.2.0 brand colour route.
    get brandUrl() {
      var c = window.TA_CONFIG || {};
      if (c.brandColoursUrl) return c.brandColoursUrl;
      return c.extractClientUrl ? String(c.extractClientUrl).replace(/\/+$/, '') + '/brand-colours' : '';
    },
    get subcatUrl() { return window.TA_CONFIG?.getSubcategoriesUrl || ''; },
    // v1.2.4 — the Data Worker base, read off TA_CONFIG.planBoard (as ipp-words does), and Scenario G.
    get workerBase() {                                                   // v1.2.5: planBoard, else planList (HC-P-CFP-6)
      var c = window.TA_CONFIG || {};
      return String(c.planBoard || c.planList || '').replace(/\/(plan-board|plans)(\?.*)?$/, '');
    },
    get studioUrl() { return window.TA_CONFIG?.makeStudio || ''; },
    get salesUrl() { return String(window.TA_CONFIG?.salesUrl || '').replace(/\/+$/, ''); },   // v1.4.0: ix-sales
    get membersUrl() { return String(window.TA_CONFIG?.membersUrl || 'https://ix-members.jeff-2cd.workers.dev').replace(/\/+$/, ''); },   // v1.4.38 · HC-P-AMS15-1 (Quill's default)
    get assetListUrl() { return String(window.TA_CONFIG?.assetListUrl || '').replace(/\/+$/, ''); },   // v1.4.38: People's emails
    get ucKey() { return window.TA_CONFIG?.uploadcarePublicKey || ''; },   // v1.4.38: page 1 pictures
    get ucBase() { return String(window.TA_CONFIG?.uploadcareBase || '').replace(/\/+$/, ''); }   // v1.4.39: the project's own CDN address
  };

  var mount = document.getElementById(CFG.mountId);
  if (!mount) { console.warn('[CLIENT MGR] No #' + CFG.mountId + ' found'); return; }

  // v1.0.14: modal portal. The list renders into #client-manager-mount
  // (buried in the page DOM, inside tab/wrapper stacking contexts).
  // The modal renders into a node appended directly to <body> so its
  // z-index actually beats every page element (masthead, tabs, etc.).
  // Patching individual offenders (v1.0.13) was whack-a-mole; portaling
  // out of the page stacking soup fixes the whole class of bug.
  // v1.3.0 — no portal: the record renders into the tab itself. `portal`
  // stays as a name for the record's root so every handler keeps working.
  var portal = mount;
  var oldPortal = document.getElementById('cm-modal-portal');
  if (oldPortal) oldPortal.remove();
  var LIST_SCROLL = 0;   // window scroll of the list when a record opened

  // ── Default field groups ──
  // v1.1.0 reorg (per add-client-reorg-mockup-v0_1): priority-ordered
  // sections, 6-col grid (`w` = column span, default 6/full), System
  // group renders as a collapsed drawer. Field slugs unchanged — edit
  // state, scrape map, CREATE_KEY_MAP, TXA split all keep working.
  var DEFAULT_GROUPS = [
    { id: 'who', label: 'Who', fields: [
      { s: 'name', l: 'Customer Name', t: 'text', w: 3 },
      { s: 'customer-type', l: 'Customer Type', t: 'option', w: 3 },          // v1.2.4: Webflow's choices, read live
      { s: 'expert-contributor', l: 'Expert Contributor', t: 'switch', w: 3 },
      { s: 'client-status', l: 'Client Status', t: 'option', w: 3 }
    ]},
    { id: 'reach', label: 'Reach them', fields: [
      { s: 'address', l: 'Address', t: 'text', w: 3 },
      { s: 'address-2', l: 'Address 2', t: 'text', w: 3 },
      { s: 'city-st-zip', l: 'City, ST Zip', t: 'text', w: 3 },
      { s: 'neighborhood', l: 'Neighborhood', t: 'text', w: 3 },
      { s: 'business-website', l: 'Business Website', t: 'link', w: 2 },
      { s: 'business-phone', l: 'Business Phone', t: 'phone', w: 2 },
      { s: 'business-email', l: 'Business Email', t: 'email', w: 2 }
    ]},
    { id: 'logo', label: 'Logo', fields: [
      { s: 'logo-link', l: 'Logo Link (ULC)', t: 'link', w: 4 },
      { s: 'logo-initials', l: 'Logo Initials', t: 'text', w: 1 },
      { s: 'customer-short-code', l: 'Short Code', t: 'text', w: 1 }
    ]},
    { id: 'directory', label: 'Directory placement', fields: [
      { s: 'major-category', l: 'Major Category', t: 'ref-select', src: 'majors', w: 3 },
      { s: 'business-category', l: 'Business Category', t: 'ref-cascade', src: 'subs', parentField: 'major-category', w: 3 },
      { s: 'directories', l: 'Directories', t: 'readonly', src: 'directories', w: 3 },          // v1.2.4: 114 does not write it yet
      { s: 'directory-tags', l: 'Directory Tags', t: 'readonly', w: 3 },    // v1.2.4: multi-reference picker once 114 maps it
      { s: 'hide-from-directory', l: 'Hide from Directory', t: 'switch', w: 3 },
      { s: 'featured-listing', l: 'Featured Listing', t: 'switch', w: 3 },
      { s: 'parent-category-name', l: 'Parent Category Name', t: 'auto', from: 'major-category', prop: 'name', w: 2 },
      { s: 'parent-category-id', l: 'Parent Category ID', t: 'auto', from: 'major-category', prop: 'id', w: 2 }
    ]},
    { id: 'story', label: 'Story', fields: [
      { s: 'tagline', l: 'Tagline', t: 'text', w: 6 },
      { s: 'long-description', l: 'Long Description', t: 'textarea', w: 6 },
      { s: 'services', l: 'Services (comma-sep)', t: 'text', w: 6 },
      { s: 'txa-services-1', l: 'TXA 1', t: 'text', w: 1 },
      { s: 'txa-services-2', l: 'TXA 2', t: 'text', w: 1 },
      { s: 'txa-services-3', l: 'TXA 3', t: 'text', w: 1 },
      { s: 'txa-services-4', l: 'TXA 4', t: 'text', w: 1 },
      { s: 'txa-services-5', l: 'TXA 5', t: 'text', w: 1 },
      { s: 'txa-services-6', l: 'TXA 6', t: 'text', w: 1 }
    ]},
    { id: 'social', label: 'Social', fields: [
      { s: 'facebook', l: 'Facebook', t: 'link', w: 2 },
      { s: 'instagram', l: 'Instagram', t: 'link', w: 2 },
      { s: 'tiktok', l: 'TikTok', t: 'link', w: 2 },
      { s: 'youtube', l: 'YouTube', t: 'link', w: 2 },
      { s: 'linkedin', l: 'LinkedIn', t: 'link', w: 2 },
      { s: 'x', l: 'X', t: 'link', w: 2 },
      { s: 'pinterest', l: 'Pinterest', t: 'link', w: 2 },
      { s: 'houzz', l: 'Houzz', t: 'link', w: 2 }
    ]},
    // v1.2.4 — the customer's current ad per shape (HC-P-CM124-1). Read and written by id.
    { id: 'current', label: 'Current ads', fields: [
      { s: 'current-banner-ad',  l: 'Banner',  t: 'current-ad', shape: 'banner',  w: 3 },
      { s: 'current-sidebar-ad', l: 'Sidebar', t: 'current-ad', shape: 'sidebar', w: 3 },
      { s: 'current-splash-ad',  l: 'Splash',  t: 'current-ad', shape: 'splash',  w: 3 },
      { s: 'current-text-ad',    l: 'Text ad', t: 'current-ad', shape: 'text',    w: 3 }
    ]},
    { id: 'system', label: 'System & auto-managed', drawer: true, fields: [
      { s: 'slug', l: 'Slug', t: 'readonly', w: 2 },
      { s: 'publisher', l: 'Publisher', t: 'readonly', w: 2 },
      { s: 'titles-admin', l: 'Titles-Admin', t: 'readonly', w: 2 },
      { s: 'profile-status', l: 'Profile Status', t: 'option', w: 2 },
      { s: 'archive-assignment', l: 'Newsletter Archive', t: 'readonly', src: 'archives', w: 2 },   // v1.2.4: 114 does not write these
      { s: 'logo-image', l: 'Logo Image', t: 'readonly', w: 2 },
      { s: 'profile-page-image', l: 'Profile Page Image', t: 'readonly', w: 2 },
      { s: 'self-this-item-id', l: '(Self) This Item ID', t: 'readonly', w: 2 }
    ]}
  ];

  var GROUPS = window.TA_CONFIG?.customerFieldGroups || DEFAULT_GROUPS;
  // v1.4.11 — the Brand kit group is always present (HC-P-SSB5-4).
  var BRAND_GROUP = { id: 'brand', label: 'Brand kit', fields: [
    { s: 'brand-color-main', l: 'Brand Color Main', t: 'text', w: 2 },
    { s: 'brand-color-accent', l: 'Brand Color Accent', t: 'text', w: 2 },
    { s: 'brand-font-heading', l: 'Brand Font Heading', t: 'text', w: 2 },
    { s: 'brand-font-body', l: 'Brand Font Body', t: 'text', w: 2 },
    { s: 'logo-link-light', l: 'Logo Link Light (ULC)', t: 'link', w: 4 }
  ]};
  if (!GROUPS.some(function (g) { return g.id === 'brand'; })) GROUPS = GROUPS.concat([BRAND_GROUP]);
  var FONT_RX = /^(.+?)\s+([1-9]00)$/;   // v1.4.11, HC-P-SSB5-5: "<Family> <weight>"

  // Build flat field list for total count
  var ALL_FIELDS = [];
  GROUPS.forEach(function (g) { g.fields.forEach(function (f) { ALL_FIELDS.push(f); }); });
  var TOTAL_FIELDS = ALL_FIELDS.length;

  // ── Read DOM data ──
  // Each .customers-wrapper div IS a customer item with data-* attributes
  var ATTR_MAP = {
    'name': 'name',
    'slug': 'slug',
    'customer-short-code': 'shortCode',
    'logo-initials': 'logoInitials',
    'logo-image': 'logoLink',
    'logo-link': 'logoLink',
    'customer-type': 'customerType',
    'client-status': 'clientStatus',
    'profile-status': 'profileStatus',
    'business-phone': 'phone',
    'business-email': 'email',
    'business-website': 'website',
    'facebook': 'facebook',
    'instagram': 'instagram',
    'tiktok': 'tiktok',
    'youtube': 'youtube',
    'linkedin': 'linkedin',
    'x': 'xTwitter',
    'pinterest': 'pinterest',
    'houzz': 'houzz',
    'default-art-ad-get': 'paidAdUrl',
    'default-sponsorship-ad-link-ulc': 'sponsorshipAd',
    'business-category': 'categoryId',
    'publisher': 'publisherName',
    'publisher-id': 'publisherId',
    'address': 'address',
    'address-2': 'address-2',
    'city-st-zip': 'cityStZip',
    'neighborhood': 'neighborhood',
    'tagline': 'tagline',
    'long-description': 'longDescription',
    'services': 'services',
    'txa-services-1': 'txa-1',
    'txa-services-2': 'txa-2',
    'txa-services-3': 'txa-3',
    'txa-services-4': 'txa-4',
    'txa-services-5': 'txa-5',
    'txa-services-6': 'txa-6',
    'self-this-item-id': 'id'
  };

  // T-A name from DOM (same elements PubPlan reads).
  // v1.1.0: on some pages data-ta carries the record ID, not the name —
  // reject 24-hex values and fall back to the prettified titleSlug
  // ('wyckoff-living-now' → 'Wyckoff Living Now'). Tenant-safe.
  var TA_NAME = document.querySelector('#title-admin-id')?.getAttribute('data-ta')
    || document.querySelector('.ta-wrapper')?.dataset?.titleName
    || '';
  if (!TA_NAME || /^[0-9a-f]{24}$/i.test(TA_NAME)) {
    var slugSrc = (window.TA_CONFIG && window.TA_CONFIG.titleSlug) || '';
    if (slugSrc) {
      TA_NAME = slugSrc.split('-').map(function (w) {
        return w.charAt(0).toUpperCase() + w.slice(1);
      }).join(' ');
    }
  }

  // Publisher name from first customer item's data-publisher-name
  var firstCustEl = document.querySelector('.customers-wrapper');
  var PUBLISHER_NAME = firstCustEl?.dataset?.publisherName || '';
  var PUBLISHER_ID = firstCustEl?.dataset?.publisherId || '';

  var CM_VERSION = '1.4.47';   // v1.2.0 — the mount log said 1.0.2 while the file said 1.1.4

  var CUSTOMERS = [];
  document.querySelectorAll('.customers-wrapper').forEach(function (el) {
    var d = el.dataset;
    if (!d.id) return;
    var rec = { id: d.id };
    ALL_FIELDS.forEach(function (f) {
      var key = f.s;
      // T-A is page-level, not per-customer
      if (key === 'titles-admin') { rec[key] = TA_NAME; return; }
      // Handle hyphenated dataset keys that don't auto-camelCase
      var attrName = ATTR_MAP[key] || camelCase(key);
      var attr;
      if (attrName.indexOf('-') > -1) {
        // Hyphenated keys need bracket access on dataset
        attr = el.getAttribute('data-' + attrName);
      } else {
        attr = d[attrName];
      }
      if (f.t === 'switch') {
        // v1.2.3 — absent / '' / 'false' all mean OFF. Never null, never
        // undefined: a switch is a boolean and must round-trip as one.
        rec[key] = /^(true|1|yes)$/i.test(String(attr || '').trim());   // v1.4.3: True / Yes too
      } else {
        rec[key] = attr || '';
      }
    });
    CUSTOMERS.push(rec);
  });

  // v1.4.5 — brand colours, read beside the field groups.
  var BRAND_KEYS = ['brand-color-main', 'brand-color-accent', 'brand-color-evidence', 'brand-font-heading', 'brand-font-body', 'logo-link-light'];   // fonts, light logo v1.4.11
  document.querySelectorAll('.customers-wrapper').forEach(function (el) {
    var c = CUSTOMERS.find(function (x) { return x.id === el.dataset.id; });
    if (!c) return;
    BRAND_KEYS.forEach(function (k) { c[k] = String(el.getAttribute('data-' + k) || '').trim(); });
    c['brand-color-main'] = normHexCM(c['brand-color-main']);
    c['brand-color-accent'] = normHexCM(c['brand-color-accent']);
  });
  function normHexCM(v) {
    var m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i);
    return m ? '#' + m[1].toUpperCase() : '';
  }

  // ── Read reference data from DOM ──
  var REF_DATA = { majors: [], subs: [], directories: [], archives: [] };

  // Categories: majors have no parentId, subs have parentId
  document.querySelectorAll('.client-category-wrapper').forEach(function (el) {
    var d = el.dataset;
    if (!d.id) return;
    var item = { id: d.id, name: d.name || '', parentId: d.parentId || '' };
    if (item.parentId) {
      REF_DATA.subs.push(item);
    } else {
      REF_DATA.majors.push(item);
    }
  });
  REF_DATA.majors.sort(function (a, b) { return a.name.localeCompare(b.name); });
  REF_DATA.subs.sort(function (a, b) { return a.name.localeCompare(b.name); });

  // Directories
  document.querySelectorAll('.directory-wrapper').forEach(function (el) {
    var d = el.dataset;
    if (!d.id) return;
    REF_DATA.directories.push({ id: d.id, name: d.name || '' });
  });

  // Archives
  document.querySelectorAll('.archives-wrapper').forEach(function (el) {
    var d = el.dataset;
    if (!d.id) return;
    REF_DATA.archives.push({ id: d.id, name: d.name || '', slug: d.slug || '' });
  });

  // ── v1.2.4: Webflow's option choices and the customer's ad versions ──
  // OPTS: { <webflow option slug>: [{id,name}] } from /customer-ads customerOptions.
  // APPROVAL_OPTS: { banner|sidebar|splash|text: [{id,name}] }.
  var OPTS = null, APPROVAL_OPTS = null, OPTS_LOADING = false, OPTS_ERROR = '';
  var SHAPE_LABEL = { banner: 'banner', sidebar: 'sidebar', splash: 'splash', text: 'text ad' };   // HC-P-CM124-1
  var APPROVAL_KEY = { banner: 'bannerApproval', sidebar: 'sidebarApproval', splash: 'splashApproval', text: 'textAdApproval' };   // HC-P-CM124-3
  function isCurAd(f) { return f && f.t === 'current-ad'; }
  function fieldOf(slug) { return ALL_FIELDS.find(function (x) { return x.s === slug; }); }
  function wfSlug(slug) { return CM_TO_WF[slug] || slug; }
  function optList(slug) { return (OPTS && OPTS[wfSlug(slug)]) || null; }
  function optIdOf(slug, name) {
    var l = optList(slug) || [], n = String(name == null ? '' : name).trim().toLowerCase();
    var o = l.find(function (x) { return String(x.name).trim().toLowerCase() === n; });
    return o ? o.id : '';
  }
  function approvedOptId(shape) {                                   // HC-P-CM124-2
    var l = (APPROVAL_OPTS && APPROVAL_OPTS[shape]) || [];
    var o = l.find(function (x) { return String(x.name).trim().toLowerCase() === 'approved'; });
    return o ? o.id : '';
  }
  function stagedCount() { return MODAL && MODAL.approve ? Object.keys(MODAL.approve).length : 0; }
  function dirtyCount() {
    if (!MODAL) return 0;
    var dc = 0;
    ALL_FIELDS.forEach(function (f) { if (MODAL.edit[f.s] !== MODAL.orig[f.s]) dc++; });
    if (MODAL.mode === 'add') dc += brandAddCount();   // v1.4.8
    return dc + stagedCount() + extraCount();   // v1.4.29: the kit and History
  }
  function shapeStaged(shape) {
    return Object.keys((MODAL && MODAL.approve) || {}).some(function (k) { return k.split('|')[1] === shape; });
  }
  function repaintKeepScroll() {
    var el = portal.querySelector('.cm-mb'), top = el ? el.scrollTop : 0;
    renderModal();
    var el2 = portal.querySelector('.cm-mb'); if (el2) el2.scrollTop = top;
  }
  // GET /customer-ads (ix-issue-data v1.0.157). Without a customer it answers the option lists only.
  function loadCustomerAds(custId) {
    var base = CFG.workerBase;
    if (!base) {
      OPTS_ERROR = 'TA_CONFIG has neither planBoard nor planList, so the Data Worker cannot be reached.';
      if (MODAL && custId && MODAL.custId === custId) MODAL.ads = { state: 'error', error: OPTS_ERROR };
      if (MODAL) repaintKeepScroll();
      return;
    }
    if (!custId) OPTS_LOADING = true;
    memberToken().then(function (tok) {                                     // v1.4.13 — the staff login
      return fetch(base + '/customer-ads' + (custId ? '?customer=' + encodeURIComponent(custId) : ''),
        { cache: 'no-store', headers: tok ? { Authorization: 'Bearer ' + tok } : {} });
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'The Data Worker did not answer.');
        OPTS = j.customerOptions || {}; APPROVAL_OPTS = j.approvalOptions || {}; OPTS_ERROR = '';
        if (custId && MODAL && MODAL.custId === custId) {
          // v1.4.3 — switches from the record itself (ix-issue-data v1.0.158+).
          var sw = (j.customer && j.customer.switches) || null;
          if (sw) ALL_FIELDS.forEach(function (f) {
            if (f.t !== 'switch' || !Object.prototype.hasOwnProperty.call(sw, wfSlug(f.s))) return;
            var v = sw[wfSlug(f.s)] === true;
            if (MODAL.edit[f.s] === MODAL.orig[f.s]) MODAL.edit[f.s] = v;
            MODAL.orig[f.s] = v;
            var c = CUSTOMERS.find(function (x) { return x.id === custId; }); if (c) c[f.s] = v;
          });
          MODAL.ads = { state: 'ok', versions: j.versions || {}, approvalFields: j.approvalFields || {}, problems: j.problems || [] };
          ALL_FIELDS.forEach(function (f) {
            if (!isCurAd(f)) return;
            var cur = (j.current && j.current[f.shape]) || '';
            if (MODAL.edit[f.s] === MODAL.orig[f.s]) MODAL.edit[f.s] = cur;   // an edit made meanwhile is kept
            MODAL.orig[f.s] = cur;
          });
          if (j.problems && j.problems.length) console.warn('[CLIENT MGR] /customer-ads problems:', j.problems);
        }
      })
      .catch(function (e) {
        OPTS_ERROR = (e && e.message) || 'The Data Worker did not answer.';
        if (custId && MODAL && MODAL.custId === custId) MODAL.ads = { state: 'error', error: OPTS_ERROR };
        console.warn('[CLIENT MGR] /customer-ads failed:', e);
      })
      .finally(function () { OPTS_LOADING = false; if (MODAL) repaintKeepScroll(); });
  }
  function adVersions(shape) { return (MODAL && MODAL.ads && MODAL.ads.versions && MODAL.ads.versions[shape]) || []; }
  function adById(shape, id) { return adVersions(shape).find(function (v) { return v.id === id; }) || null; }
  function isUrl(v) { return /^https?:\/\//i.test(String(v || '')); }
  function adThumb(v, shape) {
    if (!v) return '';
    if (shape !== 'text' && isUrl(v.picture)) return '<img class="cm-ca-img cm-ca-img--' + shape + '" src="' + esc(v.picture) + '" alt="" loading="lazy">';
    var t = String(v.picture || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return '<span class="cm-ca-txt">' + esc(t.length > 120 ? t.slice(0, 117) + '\u2026' : t) + '</span>';
  }
  function adDate(v) {
    var d = v && v.createdOn ? new Date(v.createdOn) : null;
    return d && !isNaN(d) ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  }
  // One current-ad card, read or edit (v1.2.4).
  function renderCurrentAd(f, spanClass, isAdd) {
    var M = MODAL, val = M.edit[f.s] || '', orig = M.orig[f.s] || '';
    var staged = shapeStaged(f.shape);
    var isDirty = val !== orig || staged;
    var h = '<div class="cm-gi cm-ca' + spanClass + (isDirty ? ' cm-dirty' : '') + '" data-cm-field="' + esc(f.s) + '">';
    var ads = M.ads || { state: 'loading' };
    var cur = adById(f.shape, val);
    h += '<div class="cm-gi-d ' + (val ? 'cm-gi-ok' : 'cm-gi-mt') + '"></div>';
    h += '<span class="cm-gi-l">' + esc(f.l) + '</span>';
    if (isAdd) {
      h += '<div class="cm-gi-v cm-empty">Set after the client is created</div></div>';
      return h;
    }
    if (ads.state === 'loading') { h += '<div class="cm-gi-v cm-empty">Loading\u2026</div></div>'; return h; }
    if (ads.state === 'error') { h += '<div class="cm-gi-v cm-ca-err">' + esc(ads.error || 'Could not load versions') + '</div></div>'; return h; }
    var editing = !!M.editing[f.s];
    if (!editing) {
      if (cur) {
        h += f.shape === 'text'   // v1.3.0: a text ad reads name, then text
          ? '<div class="cm-ca-cur cm-ca-cur--text"><span class="cm-ca-nm">' + esc(cur.name) + '</span>' + adThumb(cur, f.shape) + '</div>'
          : '<div class="cm-ca-cur">' + adThumb(cur, f.shape) + '<span class="cm-ca-nm">' + esc(cur.name) + '</span></div>';
      } else if (val) {
        h += '<div class="cm-gi-v cm-ca-err">The current ' + SHAPE_LABEL[f.shape] + ' is archived or no longer this customer\u2019s.</div>';
      } else {
        var quiet = f.shape === 'sidebar' && M.edit['current-banner-ad'];
        h += '<div class="cm-gi-v cm-empty">' + (quiet ? 'No sidebar yet' : 'none') + '</div>';
      }
      h += '<div class="cm-gi-act">';
      if (isDirty) h += '<button class="cm-cancel-lk" onclick="cmRevertField(\'' + esc(f.s) + '\')">cancel</button>';
      h += '<button class="cm-pen" onclick="cmToggleEdit(\'' + esc(f.s) + '\')" title="Edit">' + penSvg('#8a8a7a') + '</button></div>';
      h += '</div>';
      return h;
    }
    var vs = adVersions(f.shape), apId = approvedOptId(f.shape);
    var ok = vs.filter(function (v) { return v.selectable || M.approve[v.id + '|' + f.shape] === apId; });
    var wait = vs.filter(function (v) { return !v.selectable && M.approve[v.id + '|' + f.shape] !== apId; });
    h += '<div class="cm-ca-list">';
    if (!vs.length) h += '<div class="cm-empty cm-ca-none">No ' + SHAPE_LABEL[f.shape] + ' versions for this customer.</div>';
    ok.forEach(function (v) {
      var sel = v.id === val, st = M.approve[v.id + '|' + f.shape];
      h += '<button type="button" class="cm-ca-row' + (sel ? ' is-sel' : '') + '" onclick="cmPickAd(\'' + f.shape + '\',\'' + esc(v.id) + '\')">' +
           '<span class="cm-ca-radio"></span>' + adThumb(v, f.shape) +
           '<span class="cm-ca-meta"><span class="cm-ca-nm">' + esc(v.name) + '</span><span class="cm-ca-dt">' + esc(adDate(v)) + (v.draft ? ' \u00B7 draft' : '') + '</span></span>' +
           (st ? '<span class="cm-ca-st">approves on Save <span class="cm-ca-undo" onclick="event.stopPropagation();cmUnapproveAd(\'' + f.shape + '\',\'' + esc(v.id) + '\')">undo</span></span>' : '') +
           '</button>';
    });
    if (wait.length) {
      h += '<div class="cm-ca-div">Not approved yet</div>';
      wait.forEach(function (v) {
        h += '<div class="cm-ca-row is-off">' + adThumb(v, f.shape) +
             '<span class="cm-ca-meta"><span class="cm-ca-nm">' + esc(v.name) + '</span><span class="cm-ca-dt">' + esc(v.approval || 'Not approved') + (adDate(v) ? ' \u00B7 ' + esc(adDate(v)) : '') + '</span></span>' +
             (apId ? '<button type="button" class="cm-ca-ap" onclick="cmApproveAd(\'' + f.shape + '\',\'' + esc(v.id) + '\')">Approve</button>' : '') +
             '</div>';
      });
    }
    h += '</div>';
    h += '<div class="cm-gi-act">';
    if (isDirty) h += '<button class="cm-cancel-lk" onclick="cmRevertField(\'' + esc(f.s) + '\')">cancel</button>';
    h += '<button class="cm-pen" onclick="cmToggleEdit(\'' + esc(f.s) + '\')" title="Close">' + penSvg('#1a3a3a') + '</button></div>';
    h += '</div>';
    return h;
  }

  // ══ v1.4.0 · THE CLIENT PAGE ════════════════════════════════════
  var REC_TABS = [                                                  // HC-P-CM140-1
    { k: 'overview', l: 'Overview' }, { k: 'creative', l: 'Creative' }, { k: 'people', l: 'People' }, { k: 'commitments', l: 'Commitments' }, { k: 'performance', l: 'Performance' }, { k: 'history', l: 'History' },   // v1.4.29   // v1.4.27: People   // v1.4.16: Print ads · v1.4.21: Pieces
    { k: 'account', l: 'Account' }, { k: 'billing', l: 'Billing' }
  ];
  var CM_SUBS = [                                                   // v1.4.29 · HC-P-AMS14c-1 · Creative's sub-tabs
    { k: 'current', l: 'Current ads' }, { k: 'proofs', l: 'Proofs' }, { k: 'printads', l: 'Print ads' }, { k: 'pieces', l: 'Pieces' }, { k: 'kit', l: 'Brand kit' }
  ];
  function subKey(k) { return CM_SUBS.some(function (t) { return t.k === k; }) ? k : ''; }
  var ACCOUNT_GROUPS = ['who', 'reach', 'logo', 'directory', 'story', 'social', 'system'];
  var SHAPES_ORDER = ['banner', 'sidebar', 'text', 'splash'];
  var SHAPE_NOTE = {
    banner: 'The current banner runs on the site now, and in every email from the next send. A sent email keeps what it ran.',
    sidebar: 'Runs beside the banner on the site rail. Optional: the banner runs alone without it.',
    text: 'Runs in The Find.',
    splash: 'The full-screen splash.'
  };
  function optName(list, id) { var o = (list || []).find(function (x) { return String(x.id) === String(id); }); return o ? o.name : ''; }
  function sentBackOptId(shape) {                                   // HC-P-CM140-2
    var l = (APPROVAL_OPTS && APPROVAL_OPTS[shape]) || [];
    var o = l.find(function (x) { return String(x.name).trim().toLowerCase() === 'sent back'; });
    return o ? o.id : '';
  }
  function curField(shape) { return ALL_FIELDS.find(function (f) { return isCurAd(f) && f.shape === shape; }); }
  function jobAnswered() {                                           // v1.4.42: ads a job record has already answered (disapproved, not picked, earlier round)
    var M = MODAL, out = {}; if (!M || !M.jobs || M.jobs.state !== 'ok') return out;
    M.jobs.rows.forEach(function (j) { (j.proofs || []).forEach(function (p) { if (p && p.ad_id && (p.verdict || p.not_picked || p.state === 'earlier')) out[p.ad_id] = 1; }); });
    return out;
  }
  function isWaiting(v) { return !v.selectable && String(v.approval || '').trim().toLowerCase() !== 'sent back' && !jobAnswered()[v.id]; }   // v1.4.42: an answered proof is not waiting

  // ix-sales: the customer's sales records (Commitments), with the page's Memberstack login.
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
  function loadSales(custId) {
    var M = MODAL;
    if (!CFG.salesUrl) { M.sales = { state: 'error', error: 'TA_CONFIG.salesUrl is not set, so commitments cannot be read.' }; return; }
    if (!PUBLISHER_ID) { M.sales = { state: 'error', error: 'The page names no publisher, so commitments cannot be read.' }; return; }
    M.sales = { state: 'loading' };
    memberToken().then(function (tok) {
      if (!tok) throw new Error('No Memberstack login on this page, so ix-sales cannot be asked.');
      return fetch(CFG.salesUrl + '/sales?publisher=' + encodeURIComponent(PUBLISHER_ID), { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' });
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'ix-sales did not answer.');
        if (MODAL && MODAL.custId === custId) MODAL.sales = { state: 'ok', rows: (j.sales || []).filter(function (r) { return r.customerId === custId; }), sections: j.sections || null };   // v1.4.15 sections
      })
      .catch(function (e) { if (MODAL && MODAL.custId === custId) MODAL.sales = { state: 'error', error: (e && e.message) || 'ix-sales did not answer.' }; })
      .finally(function () { if (MODAL && MODAL.custId === custId) repaintKeepScroll(); });
  }

  function needsYou() {
    var M = MODAL, items = [];
    var waiting = 0;
    SHAPES_ORDER.forEach(function (sh) { adVersions(sh).forEach(function (v) { if (isWaiting(v) && !M.approve[v.id + '|' + sh]) waiting++; }); });
    if (waiting) items.push({ dot: 'g', text: waiting + ' ad version' + (waiting > 1 ? 's' : '') + ' waiting for approval', go: 'creative', act: 'Review' });
    if (M.sales && M.sales.state === 'ok') {
      var due = 0, missed = 0;
      M.sales.rows.forEach(function (r) { var b = r.board || {}; due += b.due || 0; missed += b.missed || 0; });
      if (due) items.push({ dot: 's', text: due + ' send' + (due > 1 ? 's' : '') + ' due now and not placed in an issue', go: 'commitments', act: 'Open' });
      if (missed) items.push({ dot: 's', text: missed + ' missed send' + (missed > 1 ? 's' : '') + ' with no make good', go: 'commitments', act: 'Open' });
    }
    if (M.ads && M.ads.state === 'ok') {
      SHAPES_ORDER.forEach(function (sh) {
        var f = curField(sh), val = f && M.edit[f.s];
        if (val && !adById(sh, val)) items.push({ dot: 's', text: 'The current ' + SHAPE_LABEL[sh] + ' is archived or no longer this customer\u2019s', go: 'creative', act: 'Fix' });
      });
      if (M.edit['current-banner-ad'] && !M.edit['current-sidebar-ad'])
        items.push({ dot: 'q', text: 'No sidebar yet. The banner runs alone on the site rail.', go: 'creative', act: 'Creative' });
    }
    return items;
  }

  function boardDots(b) {
    var h = '', add = function (n, cls) { for (var i = 0; i < (n || 0); i++) h += '<span class="cm-b ' + cls + '"></span>'; };
    add(b.ran, 'ran'); add(b.planned, 'pl'); add(b.missed, 'miss'); add(b.due, 'due'); add(b.toCome, 'tc');
    return h;
  }
  function boardBar(b, qty) {
    var t = Math.max(1, qty || 0), seg = function (n, cls) { return n ? '<i class="' + cls + '" style="width:' + (n / t * 100) + '%"></i>' : ''; };
    return '<span class="cm-bar">' + seg(b.ran, 'ran') + seg(b.planned, 'pl') + seg(b.due, 'due') + seg(b.missed, 'miss') + '</span>';
  }
  function boardSum(b, qty) {
    var p = [(b.ran || 0) + ' of ' + (qty || 0) + ' ran'];
    if (b.planned) p.push(b.planned + ' planned'); if (b.due) p.push(b.due + ' due now'); if (b.missed) p.push(b.missed + ' missed');
    return p.join(' \u00b7 ');
  }
  function fmtYm(ym) {
    var m = /^(\d{4})-(\d{2})/.exec(ym || ''); if (!m) return '';
    return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m[2] - 1] + ' \u2019' + m[1].slice(2);
  }
  function emptyLine(t) { return '<div class="cm-quiet">' + esc(t) + '</div>'; }

  function recOverview() {
    var M = MODAL, h = '<div class="cm-grid">';
    var items = needsYou();
    h += '<div class="cm-card cm-span-7' + (items.length ? ' attn' : '') + '"><h3>Needs you</h3>';
    if (!items.length) h += emptyLine((M.ads && M.ads.state === 'loading') || (M.sales && M.sales.state === 'loading') ? 'Checking\u2026' : 'Nothing needs you.');
    else {
      h += '<ul class="cm-todo">';
      items.forEach(function (it) { h += '<li><span class="cm-dot ' + it.dot + '"></span><span>' + esc(it.text) + '</span><button class="cm-lk cm-act" onclick="cmTab(\'' + it.go + '\')">' + esc(it.act) + '</button></li>'; });
      h += '</ul>';
    }
    h += '</div>';
    h += '<div class="cm-card cm-span-5"><h3>Commitments <button class="cm-lk" onclick="cmTab(\'commitments\')">All \u2192</button></h3>';
    var S = M.sales || { state: 'loading' };
    if (S.state === 'loading') h += emptyLine('Loading\u2026');
    else if (S.state === 'error') h += '<div class="cm-err">' + esc(S.error) + '</div>';
    else {
      var live = S.rows.filter(function (r) { return String(r.status).toLowerCase() !== 'ended'; });
      if (!live.length) h += emptyLine('No active sales records.');
      live.slice(0, 4).forEach(function (r) {
        h += '<div class="cm-cm"><b>' + esc(r.product || r.name) + ' \u00b7 ' + esc(r.frequency || '') + '</b> <span class="cm-quiet">\u00b7 ' + esc(r.type || '') + ' \u00b7 ' + esc(fmtYm(r.runFrom)) + ' to ' + esc(fmtYm(r.runTo)) + '</span>' +
             '<div class="cm-board">' + boardDots(r.board || {}) + '</div><div class="cm-sum">' + esc(boardSum(r.board || {}, r.qty)) + '</div></div>';
      });
    }
    h += '</div>';
    h += '<div class="cm-card cm-span-8"><h3>Current ads <button class="cm-lk" onclick="cmTab(\'creative\')">Creative \u2192</button></h3>';
    if (!M.ads || M.ads.state === 'loading') h += emptyLine('Loading\u2026');
    else if (M.ads.state === 'error') h += '<div class="cm-err">' + esc(M.ads.error) + '</div>';
    else {
      h += '<div class="cm-run">';
      ['banner', 'sidebar', 'text'].forEach(function (sh) {
        var f = curField(sh), v = f && adById(sh, M.edit[f.s]);
        h += '<div class="cm-slot"><div class="cm-k">' + esc(f ? f.l : sh) + '</div>';
        if (v) h += adThumb(v, sh) + '<div class="cm-w">' + esc(v.name) + '</div>';
        else h += '<div class="cm-emptybox">' + (sh === 'sidebar' && M.edit['current-banner-ad'] ? 'No sidebar yet' : 'None') + '</div>';
        h += '</div>';
      });
      h += '</div>';
    }
    h += '</div>';
    h += '<div class="cm-card cm-span-4"><h3>Contact <button class="cm-lk" onclick="cmTab(\'account\')">Account \u2192</button></h3><dl class="cm-kv">';
    [['business-phone', 'Phone'], ['business-email', 'Email'], ['contact-website', 'Website'], ['address', 'Address'], ['city-st-zip', '']].forEach(function (p) {
      var v = M.edit[p[0]]; if (!v) return;
      h += '<dt>' + esc(p[1]) + '</dt><dd>' + esc(String(v)) + '</dd>';
    });
    h += '</dl></div>';
    h += '</div>';
    return h;
  }

  function verCard(v, sh, curId) {
    var M = MODAL, st = M.approve[v.id + '|' + sh], apId = approvedOptId(sh), sbId = sentBackOptId(sh);
    var isCur = v.id === curId, isOrigCur = v.id === M.orig[curField(sh).s];
    var cls = 'cm-ver' + (isCur ? ' cur' : '') + (isWaiting(v) && !st ? ' wait' : '') + (st || (isCur && !isOrigCur) ? ' gold' : '');
    var label = st ? (optName(APPROVAL_OPTS[sh], st) + ' on Save') : (v.approval || 'Not approved');
    var h = '<div class="' + cls + '">' + (adThumb(v, sh) || '<div class="cm-emptybox">No picture</div>') +
            '<div class="cm-nm" title="' + esc(v.name) + '">' + esc(v.name) + '</div>' +
            '<div class="cm-mt">' + esc(adDate(v)) + (v.draft ? ' \u00b7 draft' : '') + '</div><div class="cm-vrow">';   // v1.4.20: the date alone
    // v1.4.20 — one plain tag says where the version stands.
    var ap = String(v.approval || '').trim().toLowerCase();
    if (isCur) h += '<span class="cm-chip ok">Current</span>';   // v1.4.14: read-only; decisions are made in the Publisher Portal
    else if (st) h += '<span class="cm-chip plain">' + esc(label) + '</span>';
    else if (ap === 'sent back') h += '<span class="cm-chip warn">Sent back</span>';
    else if (ap === 'approved' || v.selectable) h += '<span class="cm-chip plain">Approved \u00b7 not current</span>';
    else h += '<span class="cm-chip wait">Waiting for approval</span>';
    return h + '</div></div>';
  }
  // v1.4.11 — one field group as a card (the Account tab's rendering, reused).
  function groupCard(g) {
    var M = MODAL, open = !!(M.groupOpen && M.groupOpen[g.id]);
    var dirty = g.fields.some(function (f) { return M.edit[f.s] !== M.orig[f.s]; });
    var h = '<div class="cm-card' + (dirty ? ' dirty' : '') + '" style="margin-bottom:12px"><h3>' + esc(g.label) +
            '<button class="cm-lk" onclick="cmEditGroup(\'' + g.id + '\')">' + (open ? 'Done' : 'Edit') + '</button></h3>';
    if (open) {
      h += '<div class="cm-gr">';
      g.fields.forEach(function (f) { h += renderField(f, false); });
      h += '</div>';
    } else {
      h += '<dl class="cm-kv">';
      g.fields.forEach(function (f) {
        var v = readVal(f), d = M.edit[f.s] !== M.orig[f.s];
        var isHex = /^#[0-9A-F]{6}$/i.test(v), isLink = /^https?:\/\//i.test(v);
        var shown = !v ? '<span class="cm-quiet">\u2014</span>'
          : isHex ? '<i class="cm-bsw" style="' + brandSw(v) + '"></i> ' + esc(v)
          : isLink ? '<img class="cm-logo-read" src="' + esc(v) + '" alt="" style="background:repeating-conic-gradient(#E8E3D6 0% 25%,#fff 0% 50%) 50%/12px 12px">'
          : esc(v);
        h += '<dt>' + esc(f.l) + '</dt><dd' + (d ? ' class="chg"' : '') + '>' + shown + '</dd>';
      });
      h += '</dl>';
    }
    return h + '</div>';
  }
  function recCreative() {
    var M = MODAL;
    var top = '';   // v1.4.29: the Brand kit has its own sub-tab
    if (!M.ads || M.ads.state === 'loading') return top + '<div class="cm-card">' + emptyLine('Loading the versions\u2026') + '</div>';
    if (M.ads.state === 'error') return top + '<div class="cm-card"><div class="cm-err">' + esc(M.ads.error) + '</div></div>';
    var h = top + portalLine() + '<div class="cm-run4">';   // v1.4.36: what runs now, one card per shape
    SHAPES_ORDER.forEach(function (sh) {
      var f = curField(sh); if (!f) return;
      var vs = adVersions(sh), curId = M.edit[f.s], cur = curId ? adById(sh, curId) : null, others = vs.filter(function (v) { return v.id !== curId; }).length;
      h += '<section class="cm-card cm-run"><h3>' + esc(f.l) + (others ? '<button class="cm-lk" onclick="cmSub(\'proofs\')">' + others + ' other version' + (others === 1 ? '' : 's') + ' \u2192</button>' : '') + '</h3>';
      if (cur) {
        h += '<div class="cm-run-pic cm-run-pic--' + sh + '">' + (adThumb(cur, sh) || '<span class="cm-quiet">No picture</span>') + '</div>' +
             '<div class="cm-run-ft"><div class="cm-run-nm" title="' + esc(cur.name) + '">' + esc(cur.name) + '</div>' +
             '<div class="cm-run-mt"><span class="cm-chip ok">Running now</span><span class="cm-quiet">' + esc(adDate(cur)) + '</span></div></div>';
      } else if (curId) {
        h += '<div class="cm-run-pic cm-run-none"><span class="cm-kit-red">The current version is archived or no longer this client\u2019s.</span></div><div class="cm-run-ft"><div class="cm-quiet">Make another current in the Publisher Portal.</div></div>';
      } else {
        h += '<div class="cm-run-pic cm-run-none"><span class="cm-quiet">Nothing running</span></div><div class="cm-run-ft"><div class="cm-quiet">' + (vs.length ? 'Pick one in the Publisher Portal.' : 'No ' + esc(SHAPE_LABEL[sh]) + ' made yet.') + '</div></div>';
      }
      h += '</section>';
    });
    return h + '</div>';
  }
  // v1.4.14 · ad decisions live in the Publisher Portal (Jeff, option B). HC-P-PP9-5
  function portalHref() {
    var el = document.querySelector('[data-publisher-slug]');
    var slug = el ? String(el.getAttribute('data-publisher-slug') || '').trim() : '';
    if (!slug) return '';
    var route = String((window.TA_CONFIG && window.TA_CONFIG.publisherRoute) || '/publisher/{slug}');
    return route.replace('{slug}', encodeURIComponent(slug)) + '?customer=' + encodeURIComponent((MODAL && MODAL.custId) || '') + '#ads';
  }
  function portalLine() {
    var href = portalHref();
    return '<div class="cm-card" style="margin-bottom:12px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div style="flex:1;min-width:240px">' +
      '<b>Ad decisions are made in the Publisher Portal.</b> <span class="cm-quiet">Approve, hold, send back, ask the advertiser or make current there, as the publisher. Every decision is recorded with your login.</span></div>' +
      (href ? '<a class="cm-lk" href="' + esc(href) + '" target="_blank" rel="noopener" style="white-space:nowrap">Open in Publisher Portal \u2197</a>'
            : '<span class="cm-err" style="margin:0">The page has no data-publisher-slug, so the portal link cannot be built. Bind the publisher\u2019s slug on the TITLES-ADMIN Template.</span>') + '</div>';
  }
  window.cmOpenPortal = function () {
    var href = portalHref();
    if (href) window.open(href, '_blank', 'noopener'); else cmToast('The page has no data-publisher-slug, so the portal link cannot be built.', 'error');
  };
  // v1.4.15 · Commitments: ix-table v1.1.0 in ix-sales' sections, read-only, each row opens the Portal on its sale
  var CM_SECTIONS = [{ key: 'needs', label: 'Needs you' }, { key: 'running', label: 'Running now' }, { key: 'later', label: 'Starting later' }, { key: 'ended', label: 'Ended' }];
  var CM_TABLE = null, CM_TSTATE = null;
  function salePortalHref(r) {                                         // HC-P-PP9-5 route; ?sale and ?back (HC-P-PP14-4)
    var el = document.querySelector('[data-publisher-slug]');
    var slug = el ? String(el.getAttribute('data-publisher-slug') || '').trim() : '';
    if (!slug || !r) return '';
    var route = String((window.TA_CONFIG && window.TA_CONFIG.publisherRoute) || '/publisher/{slug}');
    var back = location.pathname + location.search + '#client=' + ((MODAL && MODAL.custId) || '') + '&tab=commitments';
    return route.replace('{slug}', encodeURIComponent(slug)) + '?sale=' + encodeURIComponent(r.id) + '&back=' + encodeURIComponent(back) + '#obligations';
  }
  function recCommitments() {
    var S = MODAL.sales || { state: 'loading' };
    var h = '<div class="cm-card"><h3>What they bought</h3>';
    if (S.state === 'loading') return h + emptyLine('Loading\u2026') + '</div>';
    if (S.state === 'error') return h + '<div class="cm-err">' + esc(S.error) + '</div></div>';
    if (!S.rows.length) return h + emptyLine('No sales records for this client. Add one in the Publisher Portal\u2019s Obligations tab.') + '</div>';
    if (!window.IxTable || typeof IxTable.create !== 'function') return h + '<div class="cm-err">ix-table v1.1.0 is not on this page, so the commitments cannot be listed.</div></div>';
    return h + '<div id="cm-commit-table"></div><div class="cm-quiet" style="margin-top:10px">Sales are made, changed and made good in the Publisher Portal. Open in Portal opens that sale there, with a link back here.</div></div>';
  }
  function drawCommitments() {                                         // after the page is drawn
    if (CM_TABLE) { try { CM_TSTATE = CM_TABLE.state(); } catch (e) {} CM_TABLE.destroy(); CM_TABLE = null; }
    var mt = document.getElementById('cm-commit-table'); if (!mt || !MODAL || !MODAL.sales || MODAL.sales.state !== 'ok') return;
    var secs = (MODAL.sales.sections || CM_SECTIONS).map(function (x) { return { key: x.key, label: x.label, collapsed: x.key === 'ended' }; });
    var plab = function (r) { return r.franchise ? r.franchise + ' sponsor' : (r.product || ''); };
    CM_TABLE = IxTable.create(mt, {
      id: 'cm-commitments', noun: ['sales record', 'sales records'], zebra: false, minWidth: 900,
      rows: MODAL.sales.rows, rowId: function (r) { return r.id; },
      sections: secs, section: function (r) { return r.section || 'running'; }, sort: { key: 'runs', dir: 'asc' },
      state: CM_TSTATE ? { collapsed: CM_TSTATE.collapsed } : null,
      columns: [                                                       // HC-P-PP14-7
        { key: 'name', label: 'Record', w: 90, type: 'id' },
        { key: 'product', label: 'Product', w: 190, type: 'strong', text: plab },
        { key: 'type', label: 'Type', w: 84, type: 'html', text: function (r) { return r.type || ''; }, html: function (r) { return r.type === 'Comp' ? IxTable.pill('comp', 'Comp') : esc(r.type || ''); } },
        { key: 'runs', label: 'Runs', w: 130, type: 'date', text: function (r) { return fmtYm(r.runFrom) + ' to ' + fmtYm(r.runTo); }, sortValue: function (r) { return String(r.runFrom || ''); } },
        { key: 'frequency', label: 'Frequency', w: 110, type: 'text', text: function (r) { return r.frequency || ''; } },
        { key: 'qty', label: 'Qty', w: 44, type: 'number', text: function (r) { return String(r.qty || 0); } },
        { key: 'remaining', label: 'Remaining', w: 100, type: 'html', align: 'right', text: function (r) { return String(r.remaining || 0); },
          html: function (r) { return (r.remaining || 0) + (r.missedOwed ? ' (' + r.missedOwed + ' missed)' : ''); } },
        { key: 'board', label: 'Board', w: 120, type: 'html', title: function (r) { return boardSum(r.board || {}, r.qty); }, html: function (r) { return boardBar(r.board || {}, r.qty); } },
        { key: 'open', label: '', w: 128, fixed: true, type: 'action', html: function (r) { var hf = salePortalHref(r); return hf ? '<a class="ix-table-btn" href="' + esc(hf) + '">Open in Portal</a>' : ''; } }
      ],
      words: { empty: 'No sales records for this client.' }
    });
  }
  function readVal(f) {
    var v = MODAL.edit[f.s];
    if (f.t === 'switch') return (v === true || v === 'true' || v === '1') ? 'Yes' : 'No';
    if (v === '' || v === null || v === undefined || v === false) return '';
    if (f.src) return refName(f.src, v) || String(v);
    if (f.t === 'ref-select' && f.src) return refName(f.src, v) || String(v);
    if (f.s === 'major-category') return refName('majors', v) || String(v);
    if (f.s === 'section') return refName('subs', v) || String(v);
    return String(v);
  }
  function recAccount() {
    var M = MODAL, h = '<div class="cm-grid acct">';
    GROUPS.forEach(function (g0) {
      if (ACCOUNT_GROUPS.indexOf(g0.id) < 0) return;
      var g = { id: g0.id, label: g0.label, fields: g0.fields.filter(function (f) { return KIT_SLUGS.indexOf(f.s) < 0; }) };   // v1.4.29: on the Brand kit
      if (!g.fields.length) return;
      var open = !!(M.groupOpen && M.groupOpen[g.id]);
      var dirty = g.fields.some(function (f) { return M.edit[f.s] !== M.orig[f.s]; });
      h += '<div class="cm-card cm-span-6' + (dirty ? ' dirty' : '') + '"><h3>' + esc(g.label) +
           '<button class="cm-lk" onclick="cmEditGroup(\'' + g.id + '\')">' + (open ? 'Done' : 'Edit') + '</button></h3>';
      if (open) {
        h += '<div class="cm-gr">';
        g.fields.forEach(function (f) { h += renderField(f, false); });
        h += '</div>';
      } else {
        h += '<dl class="cm-kv">';
        g.fields.forEach(function (f) {
          var v = readVal(f), d = M.edit[f.s] !== M.orig[f.s];
          var isLink = /^https?:\/\//i.test(v);
          var shown = !v ? '<span class="cm-quiet">\u2014</span>'
            : (isLink && f.s === 'logo-link') ? '<img class="cm-logo-read" src="' + esc(v) + '" alt="">'   // v1.4.1
            : isLink ? '<span title="' + esc(v) + '">' + esc(v.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')) + '</span>'
            : esc(v);
          var cls = [d ? 'chg' : '', isLink && f.s !== 'logo-link' ? 'lnk' : ''].filter(Boolean).join(' ');
          h += '<dt>' + esc(f.l) + '</dt><dd' + (cls ? ' class="' + cls + '"' : '') + '>' + shown + '</dd>';
        });
        h += '</dl>';
      }
      h += '</div>';
    });
    return h + '</div>';
  }
  function recBilling() {
    return '<div class="cm-placeholder"><b>Billing has no data yet.</b><br>Sales records say what was sold (Paid or Comp, sends, months) but hold no price, invoice or payment.<br>This tab waits until there is a billing source to read.</div>';
  }

  function renderRecord() {
    var M = MODAL, dc = dirtyCount();
    if (!M.tab) M.tab = 'overview';
    var items = needsYou();
    var waiting = 0; SHAPES_ORDER.forEach(function (sh) { adVersions(sh).forEach(function (v) { if (isWaiting(v) && !M.approve[v.id + '|' + sh]) waiting++; }); });
    var owed = 0; if (M.sales && M.sales.state === 'ok') M.sales.rows.forEach(function (r) { var b = r.board || {}; owed += (b.due || 0) + (b.missed || 0); });
    if (M.tab === 'creative' && !M.sub) M.sub = 'current';   // v1.4.29
    if (M.tab === 'printads' || M.tab === 'pieces') { M.sub = M.tab; M.tab = 'creative'; }   // v1.4.29: an older caller
    var counts = { creative: waiting, commitments: owed, printads: M.printAdsN || 0, pieces: M.piecesN || 0, people: M.peopleN || 0,
      current: waiting, proofs: proofCount(M), history: (M.sheets && M.sheets.state === 'ok') ? M.sheets.rows.length : 0 };   // v1.4.29
    var status = M.edit['client-status'] || '';
    var sCls = /^active$/i.test(status) ? 'ok' : (/inactive|paused/i.test(status) ? 'plain' : 'warn');
    var cat = refName('majors', M.edit['major-category']) || '';

    var h = '<div class="cm-rec cm-pl ix-own">';
    h += '<button type="button" class="cm-back" onclick="cmCloseModal()">\u2190 All clients</button>';
    h += '<div class="cm-hdr"><div style="min-width:0">';   // v1.4.39: no eyebrow
    h += '<h1 class="cm-h1">' + esc(M.edit.name || 'Unnamed') + '</h1><div class="cm-facts">';
    if (status) h += '<span class="cm-chip ' + sCls + '">\u25cf ' + esc(status) + '</span>';
    if (M.edit['customer-type']) h += '<span>' + esc(M.edit['customer-type']) + '</span>';
    if (cat) h += '<span>' + esc(cat) + '</span>';
    if (items.length) h += '<span class="cm-chip warn">' + items.length + ' need' + (items.length === 1 ? 's' : '') + ' you</span>';
    h += '</div></div><div class="cm-hdr-r">' + infoBadge() + '</div></div>';

    h += '<div class="cm-tabs">';
    REC_TABS.forEach(function (t) {
      h += '<button class="cm-tab' + (M.tab === t.k ? ' on' : '') + '" onclick="cmTab(\'' + t.k + '\')">' + esc(t.l) +
           (counts[t.k] ? '<span class="cm-ct">' + counts[t.k] + '</span>' : '') + '</button>';
    });
    h += '</div>';
    if (M.tab === 'creative') {                                       // v1.4.29: Creative's sub-tabs
      h += '<div class="cm-subtabs">';
      CM_SUBS.forEach(function (t) {
        h += '<button type="button" class="cm-subtab' + (M.sub === t.k ? ' on' : '') + '" data-sub="' + t.k + '" onclick="cmSub(\'' + t.k + '\')">' + esc(t.l) +
             (t.k !== 'current' && counts[t.k] ? '<span class="cm-ct">' + counts[t.k] + '</span>' : '') + '</button>';
      });
      h += '</div>';
    }
    h += '<div class="cm-pane">';
    var paneKey = M.tab === 'creative' ? (M.sub === 'current' ? 'creative' : M.sub) : M.tab;   // v1.4.29
    h += paneKey === 'proofs' ? recProofs() : paneKey === 'kit' ? recKit() : paneKey === 'history' ? recHistory() : paneKey === 'performance' ? recPerformance() :
      paneKey === 'people' ? '<div id="cm-people">' + (window.IxPeople ? '' : '<p class="cm-muted">ix-people v1.0.0 is not on this page, so the people cannot be shown.</p>') + '</div>' : paneKey === 'pieces' ? '<div id="cm-pieces">' + (window.IxPieces ? '' : '<p class="cm-muted">ix-pieces v1.0.0 is not on this page, so the pieces cannot be shown.</p>') + '</div>' : paneKey === 'printads' ? '<div id="cm-printads">' + (window.IxPrintAds ? '' : '<p class="cm-muted">ix-print-ads v1.0.0 is not on this page, so the print ads cannot be shown.</p>') + '</div>' : paneKey === 'creative' ? recCreative() : paneKey === 'commitments' ? recCommitments() : paneKey === 'account' ? recAccount() : paneKey === 'billing' ? recBilling() : recOverview();
    h += '</div>';

    if (dc > 0 || NO_SAVE_PANES.indexOf(paneKey) < 0) h += cmRail(dc, '', [   // v1.4.37: the one save rail · v1.4.46: not on a read-only tab
      '<button type="button" class="ix-sr-btn ix-sr-btn--ghost cm-mf-pub"' + (dc === 0 ? ' disabled' : '') + ' onclick="cmDoSave(true)">Save &amp; Publish</button>',
      '<button type="button" class="ix-sr-btn ix-sr-btn--save cm-mf-sv"' + (dc === 0 ? ' disabled' : '') + ' onclick="cmDoSave(false)">Save</button>']);
    h += '</div>';
    mount.innerHTML = h;
    if (M.tab === 'commitments') drawCommitments(); else if (CM_TABLE) { try { CM_TSTATE = CM_TABLE.state(); } catch (e) {} CM_TABLE.destroy(); CM_TABLE = null; }   // v1.4.15
    if (paneKey === 'printads' && window.IxPrintAds) drawPrintAds(M);   // v1.4.16 · v1.4.29 paneKey
    if (paneKey === 'performance') drawPerformance(M); else if (CM_PERF) { CM_PERF.destroy(); CM_PERF = null; }   // v1.4.43
    if (M.custId) loadJobs(M);   // v1.4.42: every tab, since the header's "needs you" leaves out answered proofs
    if ((M.tab === 'creative' || paneKey === 'history') && M.custId) loadSheets(M);   // v1.4.29: Proofs' count, History
    if (paneKey === 'kit' && M.custId) loadKit(M);                     // v1.4.29
    if (paneKey === 'people' && window.IxPeople) drawPeople(M);   // v1.4.27
    if (window.IxPeople && M.peopleN == null && M.custId) { M.peopleN = 0; window.IxPeople.tab.count(M.custId).then(function (n) { if (MODAL === M && n !== M.peopleN) { M.peopleN = n; renderModal(); } }); }   // v1.4.27: the tab's count
    if (paneKey === 'pieces' && window.IxPieces) drawPieces(M);   // v1.4.21 · v1.4.29 paneKey
    else if (window.IxPieces && M.piecesN == null && M.custId) { M.piecesN = 0; window.IxPieces.tab.count(M.custId).then(function (n) { if (MODAL === M && n !== M.piecesN) { M.piecesN = n; renderModal(); } }); }   // v1.4.21: the tab's count
  }
  // v1.4.16 · the Print ads tab (ix-print-ads draws it; this page gives it the customer and the two hand-offs)
  function drawPrintAds(M) {
    var el = document.getElementById('cm-printads'); if (!el) return;
    window.IxPrintAds.tab.mount(el, {
      customerId: M.custId,
      onCount: function (n) { if (MODAL !== M) return; var was = M.printAdsN; M.printAdsN = n; if (was !== n) { renderModal(); } },
      onMake: function (custId, tileId, shapes) {                    // v1.4.29: the shapes ticked (Banner · Sidebar · Splash)
        if (!window.IxAdsTab || !window.IxAdsTab.makeFrom) { alertLine('Ad Maker v4.13.0 is not on this page, so it cannot be opened from here.'); return; }
        if (window.cmCloseModal) window.cmCloseModal();
        window.IxAdsTab.makeFrom(custId, tileId, Array.isArray(shapes) && shapes.length ? shapes : undefined);
      }
    });
  }
  // v1.4.21 · the Pieces tab (ix-pieces draws it: website finds to check, kept logo, people and pictures)
  function drawPieces(M) {
    var el = document.getElementById('cm-pieces'); if (!el) return;
    window.IxPieces.tab.mount(el, { customerId: M.custId, customerName: M.edit.name || '', logo: M.edit['logo-link'] || '', logoLight: M.edit['logo-link-light'] || '',
      website: M.orig['business-website'] || M.edit['business-website'] || '', brandMain: M.orig['brand-color-main'] || '', brandAccent: M.orig['brand-color-accent'] || '', brandUrl: CFG.brandUrl,   // v1.4.25
      onOpenPerson: function (pid) { M.personSel = pid; M.tab = 'people'; renderModal(); },   // v1.4.27
      onUseColours: function (main, accent, ev) { return brand114({ id: M.custId }, main, accent, String(ev || '').slice(0, 300)).then(function () {   // v1.4.25
        var put = { 'brand-color-main': main, 'brand-color-accent': accent || M.orig['brand-color-accent'] || '', 'brand-color-evidence': String(ev || '').slice(0, 300) };
        var rec = CUSTOMERS.find(function (x) { return x.id === M.custId; });
        Object.keys(put).forEach(function (k) { if (M.edit[k] === M.orig[k]) M.edit[k] = put[k]; M.orig[k] = put[k]; if (rec) rec[k] = put[k]; }); }); },
      onCount: function (n) { if (MODAL !== M) return; var was = M.piecesN; M.piecesN = n; if (was !== n) { var keep = document.getElementById('cm-pieces'); if (keep) { var tabs = mount.querySelectorAll('.cm-tab, .cm-subtab'); tabs.forEach(function (b) { if (/^Pieces/.test(b.textContent)) b.innerHTML = 'Pieces' + (n ? '<span class="cm-ct">' + n + '</span>' : ''); }); } } } });
  }
  // v1.4.27 · the People tab (ix-people draws it)
  function drawPeople(M) {
    var el = document.getElementById('cm-people'); if (!el) return;
    window.IxPeople.tab.mount(el, { customerId: M.custId, customerName: M.edit.name || '', personId: M.personSel || '',
      onCount: function (n) { if (MODAL !== M) return; var was = M.peopleN; M.peopleN = n; if (was !== n) { var tabs = mount.querySelectorAll('.cm-tab'); tabs.forEach(function (b) { if (/^People/.test(b.textContent)) b.innerHTML = 'People' + (n ? '<span class="cm-ct">' + n + '</span>' : ''); }); } } });
    M.personSel = '';
  }
  // ══ v1.4.29 · PROOFS, BRAND KIT, HISTORY, PERFORMANCE (Ad Maker Build S14c · PR 4) ══════════
  // ix-sales (TA_CONFIG.salesUrl) with the page's staff login: the job record's /jobs, /sheets and /kit (v1.3.51+).
  function salesApi(path, opts) {
    opts = opts || {};
    if (!CFG.salesUrl) return Promise.reject(new Error('TA_CONFIG.salesUrl is not set, so ix-sales cannot be asked.'));
    if (!PUBLISHER_ID) return Promise.reject(new Error('The page names no publisher, so ix-sales cannot be asked.'));
    return memberToken().then(function (tok) {
      if (!tok) throw new Error('No Memberstack login on this page, so ix-sales cannot be asked.');
      var init = { method: opts.method || 'GET', headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' };
      if (opts.quiet) init.ixQuiet = true;                                  // v1.4.45: no ix-progress card
      if (opts.body) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(opts.body); }
      return fetch(CFG.salesUrl + path, init);
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }); })
      .then(function (j) { if (!j || j.ok !== true) throw new Error((j && j.error) || 'ix-sales did not answer.'); return j; });
  }
  function q(o) { return Object.keys(o).map(function (k) { return k + '=' + encodeURIComponent(o[k]); }).join('&'); }
  function paneRepaint(M) { if (MODAL === M) repaintKeepScroll(); }
  function dayOf(s) { if (!s) return ''; var d = new Date(s); return isNaN(d) ? String(s).slice(0, 10) : d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }); }

  // ── the client's jobs and sheets, read once per opening (Refresh reads again) ──
  function loadJobs(M, again) {
    if (!again && M.jobs && M.jobs.state !== 'error') return;
    M.jobs = { state: 'loading' };
    salesApi('/jobs?' + q({ publisher: PUBLISHER_ID, customer: M.custId }))
      .then(function (j) { M.jobs = { state: 'ok', rows: j.jobs || [] }; }, function (e) { M.jobs = { state: 'error', error: e.message }; })
      .then(function () { paneRepaint(M); });
  }
  function loadSheets(M, again) {
    if (!again && M.sheets && M.sheets.state !== 'error') return;
    M.sheets = { state: 'loading' };
    salesApi('/sheets?' + q({ publisher: PUBLISHER_ID, customer: M.custId }))
      .then(function (j) { M.sheets = { state: 'ok', rows: j.sheets || [] }; }, function (e) { M.sheets = { state: 'error', error: e.message }; })
      .then(function () { paneRepaint(M); drawThumbs(M); });   // v1.4.38
  }
  window.cmRefreshWork = function () { if (!MODAL) return; loadJobs(MODAL, true); loadSheets(MODAL, true); };

  // ── PROOFS (v1.4.40 · Ad Job Model v1.2, mock ruled 14 Dec) ──
  // Every job of the client, open and out ones first, then ended ones, each newest first. Each job is its own table:
  // every proof in the model's words (the running ad too, as Approved · current), an earlier round indented under the
  // proof that replaced it, kept ideas in place, and Approve / Disapprove on a waiting proof (staged gold until Save).
  var PROOF_WORDS = {                                                // HC-P-AMS14c-2 · v1.4.40: the Ad Job Model's words (§2)
    waiting: 'Waiting', current: 'Approved · current', available: 'Approved · available', disapproved: 'Disapproved · kept as an idea',
    notpicked: 'Not picked · kept as an idea', earlier: 'Earlier round · changes asked', changes: 'Changes asked · next round is yours',
    held: 'Held · kept as an idea', making: 'Being made · round {n}'
  };
  var PROOF_PILL = { waiting: 'blue', current: 'ok', available: 'ok', disapproved: 'plain', notpicked: 'plain', earlier: 'plain', changes: 'warn', held: 'amber', making: 'blue' };
  var JOB_PHASE_WORDS = { open: 'Open · in Ad Maker', out: 'Out · round {n}', ended: 'Ended · {how}' };   // HC-P-AMS15-6
  function proofState(p, job) {
    if (p.state === 'earlier') return 'earlier';
    if (p.state === 'making') return 'making';
    if (p.state === 'hold' || p.state === 'idea') return 'held';
    if (p.verdict === 'approved') { var cur = curField(job.shape), curId = cur ? MODAL.orig[cur.s] : ''; return p.ad_id && p.ad_id === curId ? 'current' : 'available'; }
    if (p.verdict === 'disapproved') return p.not_picked ? 'notpicked' : 'disapproved';
    if (p.changes_at) return 'changes';
    return 'waiting';
  }
  function proofsOf(job) {                                           // in table order: newest round first, each earlier round under its replacement
    var all = (job.proofs || []).filter(function (p) { return p && (p.ad_id || p.state === 'hold' || p.state === 'idea' || p.state === 'making'); })
      .map(function (p) { return { p: p, st: proofState(p, job) }; });
    var old = all.filter(function (x) { return x.st === 'earlier'; }), now = all.filter(function (x) { return x.st !== 'earlier'; });
    now.sort(function (a, b) { return (+(b.p.round) || 1) - (+(a.p.round) || 1) || String(a.p.letter || '~').localeCompare(String(b.p.letter || '~')); });
    var out = [], used = {};
    function under(x, depth) { out.push({ p: x.p, st: x.st, depth: depth });
      old.forEach(function (o) { if (!used[o.p.ad_id] && o.p.ad_id && x.p.from_ad === o.p.ad_id) { used[o.p.ad_id] = 1; under(o, depth + 1); } }); }
    now.forEach(function (x) { under(x, 0); });
    old.forEach(function (o) { if (!used[o.p.ad_id]) out.push({ p: o.p, st: o.st, depth: 0 }); });
    return out;
  }
  function proofCount(M) {
    if (!M.jobs || M.jobs.state !== 'ok' || !M.ads || M.ads.state !== 'ok') return 0;
    return M.jobs.rows.reduce(function (n, j) { return n + proofsOf(j).filter(function (x) { return x.st === 'waiting' || x.st === 'changes'; }).length; }, 0);   // v1.4.40: the count is what waits on an answer or a round
  }
  function proofSheets(job) {                                        // the proof sheets sent for this job, newest first
    var rows = (MODAL.sheets && MODAL.sheets.state === 'ok') ? MODAL.sheets.rows : [];
    return rows.filter(function (s) { return s.job_id === job.id && s.kind === 'proofs'; });
  }
  function whoWhen(p, verb) {                                         // v1.4.41: the answer's role decides the words
    var raw = String(p.verdict_by || '').trim(), staff = p.verdict_role === 'inbxify', t = /^inbxify \(test email\)\s*·?\s*/i;
    var name = t.test(raw) ? raw.replace(t, '') + ' (test email)' : raw.replace(/\s*·\s*(by email link|from the approval link)$/i, '');
    if (/^the approval link$/i.test(name)) name = '';
    var how = staff ? (name ? ' by ' + esc(name) : ' by inbxify') + ' for the client' : ' on the approval link' + (name ? ' by ' + esc(name) : '');
    return verb + how + (p.verdict_at ? ', ' + esc(dayOf(p.verdict_at)) : '');
  }
  function proofSub(x, job, sheet) {                                 // the line under the state, and the who-and-when column
    var p = x.p, r = +p.round || 1;
    switch (x.st) {
      case 'waiting': return ['Round ' + r + (sheet && sheet.sent_at ? ' · sent ' + esc(dayOf(sheet.sent_at)) : ''), sheet && sheet.sent_to ? 'Sent to ' + esc(sentNames(sheet.sent_to)) : 'Out with the client'];
      case 'current': return ['Round ' + r + ' · running now', whoWhen(p, 'Approved')];
      case 'available': return ['Round ' + r + ' · not running · Make current on the Ads board', whoWhen(p, 'Approved')];
      case 'disapproved': return ['Round ' + r + ' · offered in Ad Maker Start', whoWhen(p, p.verdict_role === 'inbxify' ? 'No answer · disapproved' : 'Not approved')];
      case 'notpicked': return ['Round ' + r + ' · another proof was picked', whoWhen(p, 'Not picked when the pick was made')];
      case 'earlier': return ['Round ' + r + ' · read-only', 'Sent back' + (p.changes_at ? ', ' + esc(dayOf(p.changes_at)) : '')];
      case 'changes': return ['Round ' + r + ' · start the next round from the Task list', 'Sent back' + (p.changes_at ? ', ' + esc(dayOf(p.changes_at)) : '')];
      case 'held': return ['Made in Canva' + (p.page ? ' · page ' + esc(p.page) : '') + ' · never sent', job.phase === 'ended' ? 'Kept when the job ended' : 'Held'];
      case 'making': return ['In Canva now', ''];
    }
    return ['', ''];
  }
  function proofRow(x, job, sheet) {
    var M = MODAL, p = x.p, v = p.ad_id ? adById(job.shape, p.ad_id) : null, old = x.st === 'earlier';
    var thumb = v ? (adThumb(v, job.shape) || '<div class="cm-emptybox">No picture</div>')
      : '<div class="cm-emptybox">' + (x.st === 'held' ? 'Held in Canva' + (p.page ? ' · page ' + esc(p.page) : '') : x.st === 'making' ? 'In Canva' : 'Not found') + '</div>';
    var word = PROOF_WORDS[x.st].replace('{n}', +p.round || 1), sub = proofSub(x, job, sheet), staged = p.ad_id && M.adj && M.adj[p.ad_id];
    if (old && p.next_round) { var nx = (job.proofs || []).filter(function (q) { return q && q.from_ad === p.ad_id; })[0]; word += ' → ' + esc((nx && nx.letter || p.letter || '') + p.next_round); }
    if (staged) { word = staged.v === 'approved' ? 'Approved · staged' : 'Disapproved · staged'; sub[1] = 'Saves as ' + staged.v + ' by inbxify for the client'; }
    var note = p.changes_note ? '<span class="cm-pf-note">“' + esc(p.changes_note) + '”</span>' : '';
    var act = '<span></span>';
    if (x.st === 'waiting' && p.ad_id && job.phase !== 'ended') {
      var a = function (v2, l) { return '<button type="button" class="cm-pf-adj' + (staged && staged.v === v2 ? ' on' : '') + (v2 === 'approved' ? ' dark' : '') + '" onclick="cmAdj(\'' + esc(p.ad_id) + '\',\'' + esc(job.id) + '\',\'' + v2 + '\')">' + l + '</button>'; };
      act = '<span class="cm-pf-acts">' + a('approved', 'Approve') + a('disapproved', 'Disapprove') + (staged ? '<button type="button" class="cm-lk cm-pf-cx" onclick="cmAdj(\'' + esc(p.ad_id) + '\',\'' + esc(job.id) + '\',\'\')">cancel</button>' : '') + '</span>';
    } else if (job.phase !== 'ended' && p.ad_id) act = '<span class="cm-pf-open"><button type="button" class="cm-lk" onclick="cmOpenProofJob(\'' + esc(p.ad_id) + '\')">Open job</button></span>';
    return '<div class="cm-pf-row' + (old ? ' old' : '') + (x.depth ? ' sub' : '') + (staged ? ' staged' : '') + '"><span class="cm-pf-letter">' + esc((p.letter || '–') + ((+p.round || 1) > 1 && !old ? (+p.round) : '')) + '</span>' +
      '<div class="cm-pf-pic">' + thumb + '</div>' +
      '<span class="cm-pf-st"><span class="cm-chip ' + (staged ? 'amber' : PROOF_PILL[x.st]) + '">' + esc(word) + '</span><span class="cm-quiet">' + sub[0] + '</span></span>' +
      '<span class="cm-pf-who">' + note + '<span class="cm-quiet">' + sub[1] + '</span></span>' + act + '</div>';
  }
  function jobPhaseWords(job) {
    var ph = job.phase || 'open', sum = job.summary || {};
    if (ph === 'out') return JOB_PHASE_WORDS.out.replace('{n}', sum.round || 1);
    if (ph === 'ended') return JOB_PHASE_WORDS.ended.replace('{how}', job.status === 'approved' ? 'approved' : 'closed');
    return JOB_PHASE_WORDS.open;
  }
  window.cmAdj = function (adId, jobId, v) {                        // stage an answer for the client; nothing saves until Save
    var M = MODAL; if (!M) return; M.adj = M.adj || {};
    if (!v || (M.adj[adId] && M.adj[adId].v === v)) delete M.adj[adId]; else M.adj[adId] = { job: jobId, v: v };
    repaintKeepScroll();
  };
  function recProofs() {
    var M = MODAL;
    var head = '<div class="cm-pane-intro"><span>Every ad job for this client: open and out jobs first, then ended ones, newest first. A job ends when every proof sent in it has an answer; ended jobs are read-only.</span>' +
      '<button type="button" class="cm-lk" onclick="cmRefreshWork()">Refresh</button></div>';
    if (!M.jobs || M.jobs.state === 'loading' || !M.ads || M.ads.state === 'loading') return head + '<div class="cm-card">' + emptyLine('Reading this client’s jobs…') + '</div>';
    if (M.jobs.state === 'error') return head + '<div class="cm-card"><div class="cm-err">' + esc(M.jobs.error) + '</div></div>';
    if (M.ads.state === 'error') return head + '<div class="cm-card"><div class="cm-err">' + esc(M.ads.error) + '</div></div>';
    var rank = { open: 0, out: 0, ended: 1 }, rows = M.jobs.rows.slice().sort(function (a, b) {
      return (rank[a.phase] || 0) - (rank[b.phase] || 0) || String(b.created_at || '').localeCompare(String(a.created_at || '')); });
    var h = head, any = false;
    rows.forEach(function (job) {
      var xs = proofsOf(job); if (!xs.length) return; any = true;
      var sh = proofSheets(job), cur = sh.filter(function (s) { return !s.replaced_by; })[0] || null;
      var rounds = Math.max.apply(null, [1].concat((job.proofs || []).map(function (p) { return +(p && p.round) || 1; })));
      var sum = job.summary || {}, line = job.phase === 'out' && (sum.waiting || []).length ? 'waiting on ' + esc((sum.waiting || []).join(', ')) + (cur && cur.sent_at ? ' · sent ' + esc(dayOf(cur.sent_at)) : '')
        : rounds + ' round' + (rounds === 1 ? '' : 's') + (job.phase === 'ended' && job.updated_at ? ' · ended ' + esc(dayOf(job.updated_at)) : '');
      h += '<div class="cm-pf-job' + (job.phase === 'ended' ? ' ended' : '') + '"><div class="cm-pf-band"><h2>' + esc(job.job_no || 'Job') + '</h2><span class="cm-pf-shp">' + esc(cap(SHAPE_LABEL[job.shape] || job.shape)) + '</span>' +
        '<span class="cm-pf-ph ' + esc(job.phase || 'open') + '">' + esc(jobPhaseWords(job)) + '</span><span>' + line + '</span></div>';
      h += '<div class="cm-pf-row cm-pf-hd"><span class="cm-cap">Proof</span><span class="cm-cap">Picture</span><span class="cm-cap">Where it stands</span><span class="cm-cap">Note · who and when</span><span class="cm-cap">' + (job.phase === 'ended' ? '' : 'Answer for the client') + '</span></div>';
      xs.forEach(function (x) { h += proofRow(x, job, cur); });
      if (job.phase === 'out' && xs.filter(function (x) { return x.st === 'waiting'; }).length > 1) h += '<div class="cm-pf-round">Approving one proof marks the others of its round Not picked · kept as an idea.</div>';
      h += '</div>';
    });
    if (!any) h += '<div class="cm-card">' + emptyLine('No ad jobs yet. A job and its proofs appear here once Ad Maker saves them.') + '</div>';
    return h;
  }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  window.cmOpenProofJob = function (adId) {
    if (!window.TaAdMaker || !window.TaAdMaker.openAd) { alertLine('Ad Maker is not on this page, so the job cannot be opened from here.'); return; }
    if (dirtyCount()) { cmToast('Save or cancel your changes first, then open the job.', 'err'); return; }
    if (window.cmCloseModal) window.cmCloseModal();
    window.TaAdMaker.openAd(adId);
  };

  // ── BRAND KIT ──
  var KIT_SLUGS = ['logo-link', 'logo-link-light', 'business-phone', 'business-website', 'brand-color-main', 'brand-color-accent', 'brand-font-heading', 'brand-font-body', 'facebook', 'instagram'];
  function kitGroup() { return { id: 'kit', label: 'Brand kit', fields: KIT_SLUGS.map(fieldOf).filter(Boolean) }; }
  var CLICK_WORDS = { form: 'Opens a form', page: 'Opens a page', call: 'Calls', email: 'Emails' };   // ix-sales JOB.clickActions
  function loadKit(M, again) {
    if (!again && M.kit && (M.kit.state === 'ok' || M.kit.req)) return;
    var keepEdit = M.kit && M.kit.edit;
    M.kit = { state: 'loading', req: true, edit: keepEdit || null };
    salesApi('/kit?' + q({ publisher: PUBLISHER_ID, customer: M.custId }))
      .then(function (j) { M.kit = { state: 'ok', area: (j.kit && j.kit.areaLine) || '', targets: (j.kit && j.kit.clickTargets) || [], edit: keepEdit || null }; },
            function (e) { M.kit = { state: 'error', error: e.message, edit: keepEdit || null }; })
      .then(function () { paneRepaint(M); });
  }
  function kitEdit(M) {                                              // staged kit changes: area line, new and removed targets
    if (!M.kit) M.kit = { state: 'loading' };
    if (!M.kit.edit) M.kit.edit = { area: null, adds: [], removes: [] };
    return M.kit.edit;
  }
  function kitDirty(M) {
    var e = M.kit && M.kit.edit; if (!e) return 0;
    return (e.area != null && e.area !== (M.kit.area || '') ? 1 : 0) + e.adds.filter(function (a) { return a.target.trim(); }).length + e.removes.length;
  }
  function kitVal(slug) { return String((MODAL.edit[slug] == null ? '' : MODAL.edit[slug])).trim(); }
  var DONE_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label="Done"><circle cx="12" cy="12" r="11" fill="#0F5C3F"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OPT_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label="Optional, none"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#B9B3A4" stroke-width="2"/><path d="M8 12h8" stroke="#B9B3A4" stroke-width="2.2" stroke-linecap="round"/></svg>';   // v1.4.32
  var MISS_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label="Missing"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#C2271A" stroke-width="2.4"/></svg>';
  function kitParts(parts, draw) {   // v1.4.33 · "Main ■ #C17B1E · Accent none": each part named, set or not
    return parts.map(function (p) {
      var v = kitVal(p[1]), shown = v ? ((draw && draw(p[1])) || esc(v)) : '';
      return '<span class="cm-kit-part"><span class="cm-kit-k">' + p[0] + '</span><span class="cm-kit-v">' + (v ? shown : (p[2] ? '<span class="cm-kit-red">Missing</span>' : '<span class="cm-quiet">None</span>')) + '</span></span>';
    }).join('');   // v1.4.34: cells, not dots
  }
  function kitItems(M) {
    var e = M.kit && M.kit.edit, area = e && e.area != null ? e.area : ((M.kit && M.kit.area) || '');
    var swatch = function (s) { var v = kitVal(s); return /^#[0-9A-F]{6}$/i.test(v) ? '<i class="cm-bsw" style="' + brandSw(v) + '"></i><span class="cm-kit-hex">' + esc(v.toUpperCase()) + '</span>' : ''; };   // v1.4.34
    var logo = function (s) { var v = kitVal(s); return /^https?:\/\//i.test(v) ? '<img class="cm-logo-read" src="' + esc(v) + '" alt="" style="background:repeating-conic-gradient(#E8E3D6 0% 25%,#fff 0% 50%) 50%/12px 12px">' : ''; };
    var social = ['facebook', 'instagram'].filter(function (s) { return kitVal(s); }).map(function (s) { return esc(fieldOf(s) ? fieldOf(s).l : s); }).join(' · ');
    return [
      { k: 'logo', l: 'Logo', ok: !!kitVal('logo-link'), show: logo('logo-link'), miss: 'Missing' },
      { k: 'logoLight', l: 'Light logo', ok: !!kitVal('logo-link-light'), show: logo('logo-link-light'), miss: 'Missing · for dark panels' },
      { k: 'phone', l: 'Phone', ok: !!kitVal('business-phone'), show: esc(kitVal('business-phone')), miss: 'Missing' },
      { k: 'website', l: 'Website', ok: !!kitVal('business-website'), show: esc(kitVal('business-website').replace(/^https?:\/\/(www\.)?/i, '')), miss: 'Missing' },
      { k: 'colours', l: 'Colours', ok: !!kitVal('brand-color-main'), show: '<span class="cm-kit-parts">' + kitParts([['Main', 'brand-color-main', true], ['Accent', 'brand-color-accent', false]], swatch) + '</span>', miss: 'Missing' },   // v1.4.33: both, named, always
      { k: 'fonts', l: 'Fonts', ok: !!(kitVal('brand-font-heading') && kitVal('brand-font-body')), show: '<span class="cm-kit-parts">' + kitParts([['Heading', 'brand-font-heading', true], ['Body', 'brand-font-body', true]]) + '</span>', miss: 'Missing' },
      { k: 'area', l: 'Area line', ok: !!area.trim(), show: esc(area), miss: 'Missing', dirty: !!(e && e.area != null && e.area !== ((M.kit && M.kit.area) || '')) },
      { k: 'social', l: 'Social', ok: !!social, optional: true, show: social }   // v1.4.32: empty is a grey dash, not a tick
    ];
  }
  function recKit() {
    var M = MODAL, g = kitGroup(), open = !!(M.groupOpen && M.groupOpen.kit), e = M.kit && M.kit.edit;
    var dirtyRec = g.fields.some(function (f) { return M.edit[f.s] !== M.orig[f.s]; });
    var items = kitItems(M), missing = items.filter(function (i) { return !i.ok && !i.optional; });
    var h = '<div class="cm-kit"><section class="cm-card' + (dirtyRec || (e && e.area != null && e.area !== (M.kit.area || '')) ? ' dirty' : '') + '">';
    h += '<h3>Brand kit <span class="cm-quiet" style="font-weight:400;text-transform:none;letter-spacing:0">Every ad uses this. Nothing is picked each time.</span>' +
         (open ? '<button class="cm-cancel-lk cm-kit-x" onclick="cmKitCancel()">cancel</button>' : '<button class="cm-lk" onclick="cmEditGroup(\'kit\')">Edit</button>') + '</h3>';   // v1.4.30
    if (missing.length) h += '<p class="cm-kit-miss">' + missing.length + ' missing: ' + missing.map(function (i) { return esc(i.l); }).join(', ') + '. They show on every brief until filled.</p>';
    if (open) {
      h += '<div class="cm-gr">';
      g.fields.forEach(function (f) { h += kitField(f); });   // v1.4.30: one mode, no pencils
      var areaNow = e && e.area != null ? e.area : ((M.kit && M.kit.area) || ''), areaDirty = !!(e && e.area != null && e.area !== ((M.kit && M.kit.area) || ''));
      h += '<div class="cm-gi cm-w6 cm-kf' + (areaDirty ? ' cm-dirty' : '') + '" data-cm-kit="area"><div class="cm-gi-d ' + (areaNow.trim() ? 'cm-gi-ok' : 'cm-gi-mt') + '"></div><span class="cm-gi-l">Area line</span>' +
           '<div class="cm-gi-act"><button class="cm-cancel-lk cm-kc" onclick="cmKitArea(null)">cancel</button></div>' +
           '<div class="cm-gi-e"><input class="cm-ei" type="text" maxlength="80" value="' + esc(areaNow) + '" placeholder="e.g. Northern &amp; Central NJ" oninput="cmKitArea(this.value)"></div></div>';
      h += '</div>';
    } else {
      if (!M.kit || M.kit.state === 'loading') h += emptyLine('Reading the area line and click targets…');
      else if (M.kit.state === 'error') h += '<div class="cm-err">' + esc(M.kit.error) + '</div>';
      items.forEach(function (i) {
        var chg = i.dirty || (i.k === 'logo' && M.edit['logo-link'] !== M.orig['logo-link']) || (i.k === 'logoLight' && M.edit['logo-link-light'] !== M.orig['logo-link-light']);
        h += '<div class="cm-kit-row' + (chg ? ' chg' : '') + '">' + (i.ok ? DONE_SVG : i.optional ? OPT_SVG : MISS_SVG) + '<span class="cm-cap">' + esc(i.l) + '</span><span>' +
             (i.ok || i.k === 'colours' || i.k === 'fonts' ? i.show : i.optional ? '<span class="cm-quiet">None on record \u00b7 optional</span>' : '<span class="cm-kit-red">' + esc(i.miss) + '</span>') + '</span></div>';
      });
    }
    h += '</section>';
    // click targets
    h += '<section class="cm-card"><h3>Click targets<button class="cm-lk" onclick="cmKitAddTarget()">+ Add a click target</button></h3>' +
         '<p class="cm-quiet" style="margin:0 0 10px">Where a click on an ad can go. The brief offers these; the proof sheet asks the client to confirm.</p>';
    if (M.kit && M.kit.state === 'ok') {
      var rm = (e && e.removes) || [];
      if (!M.kit.targets.length && !(e && e.adds.length)) h += emptyLine('None yet.');
      M.kit.targets.forEach(function (t) {
        var gone = rm.indexOf(t.id) >= 0;
        h += '<div class="cm-ct-row' + (gone ? ' gone' : '') + '"><div class="cm-ct-pic">' + (t.picture_url ? '<img src="' + esc(t.picture_url) + '" alt="">' : esc(t.action === 'call' ? 'phone call' : t.action === 'email' ? 'email' : 'page')) + '</div>' +
             '<div class="cm-ct-txt"><b>' + esc(CLICK_WORDS[t.action] || t.action) + (t.label ? ' · “' + esc(t.label) + '”' : '') + '</b><span>' + esc(t.target) + '</span>' +
             '<span class="cm-quiet">' + (t.confirmed_at ? 'Confirmed' + (t.confirmed_by ? ' by ' + esc(t.confirmed_by) : '') + ' · ' + esc(dayOf(t.confirmed_at)) : 'Not confirmed') + '</span></div>' +
             '<button class="cm-lk" onclick="cmKitRemoveTarget(\'' + esc(t.id) + '\')">' + (gone ? 'Keep' : 'Remove') + '</button></div>';
      });
      ((e && e.adds) || []).forEach(function (a, i) {
        h += '<div class="cm-ct-row chg"><div class="cm-ct-form">' +
             '<select class="cm-esel" onchange="cmKitTarget(' + i + ',\'action\',this.value)">' + Object.keys(CLICK_WORDS).map(function (k) { return '<option value="' + k + '"' + (a.action === k ? ' selected' : '') + '>' + esc(CLICK_WORDS[k]) + '</option>'; }).join('') + '</select>' +
             '<input class="cm-ei" type="text" placeholder="Address, phone or email" value="' + esc(a.target) + '" oninput="cmKitTarget(' + i + ',\'target\',this.value)">' +
             '<input class="cm-ei" type="text" placeholder="Button words (optional)" value="' + esc(a.label) + '" oninput="cmKitTarget(' + i + ',\'label\',this.value)">' +
             '<span class="cm-ct-form-r"><label class="cm-quiet"><input type="checkbox"' + (a.confirmed ? ' checked' : '') + ' onchange="cmKitTarget(' + i + ',\'confirmed\',this.checked)"> The client confirmed this</label>' +
             '<button class="cm-cancel-lk" onclick="cmKitTarget(' + i + ',\'drop\')">cancel</button></span></div></div>';
      });
    }
    h += '</section></div>';
    return h;
  }
  window.cmKitArea = function (v) {   // v1.4.30: the cancel and the gold edge follow each keystroke
    if (!MODAL) return; var e = kitEdit(MODAL); e.area = v; if (v == null) { repaintKeepScroll(); return; }
    var box = mount.querySelector('[data-cm-kit="area"]'), was = (MODAL.kit && MODAL.kit.area) || '';
    if (box) { box.classList.toggle('cm-dirty', v !== was); var d = box.querySelector('.cm-gi-d'); if (d) { d.classList.toggle('cm-gi-ok', !!v.trim()); d.classList.toggle('cm-gi-mt', !v.trim()); } }
    kitCardDirty(); updateSaveBar();
  };
  function kitField(f) {   // v1.4.30 · a kit field while the card is open: label, its cancel when changed, the box
    var M = MODAL, val = M.edit[f.s] == null ? '' : String(M.edit[f.s]), dirty = val !== String(M.orig[f.s] == null ? '' : M.orig[f.s]);
    var ph = f.t === 'link' ? 'https://...' : f.t === 'phone' ? '(201) 555-...' : /color/.test(f.s) ? '#1A3A3A' : 'Enter value...';
    return '<div class="cm-gi cm-w' + (f.w || 6) + ' cm-kf' + (dirty ? ' cm-dirty' : '') + '" data-cm-kit="' + esc(f.s) + '">' +
      '<div class="cm-gi-d ' + (val.trim() ? 'cm-gi-ok' : 'cm-gi-mt') + '"></div><span class="cm-gi-l">' + esc(f.l) + '</span>' +
      '<div class="cm-gi-act"><button class="cm-cancel-lk cm-kc" onclick="cmKitRevert(\'' + esc(f.s) + '\')">cancel</button></div>' +
      '<div class="cm-gi-e"><input class="cm-ei" type="text" value="' + esc(val) + '" placeholder="' + ph + '" oninput="cmKitSet(\'' + esc(f.s) + '\',this.value)"></div></div>';
  }
  function kitCardDirty() {
    var card = mount.querySelector('.cm-kit > .cm-card'); if (!card || !MODAL) return;
    var M = MODAL, e = M.kit && M.kit.edit;
    var d = KIT_SLUGS.some(function (s) { return String(M.edit[s] == null ? '' : M.edit[s]) !== String(M.orig[s] == null ? '' : M.orig[s]); }) || !!(e && e.area != null && e.area !== ((M.kit && M.kit.area) || ''));
    card.classList.toggle('dirty', d);
  }
  window.cmKitSet = function (slug, v) {
    if (!MODAL) return; MODAL.edit[slug] = v;
    var box = mount.querySelector('[data-cm-kit="' + slug + '"]');
    if (box) { box.classList.toggle('cm-dirty', v !== String(MODAL.orig[slug] == null ? '' : MODAL.orig[slug])); var d = box.querySelector('.cm-gi-d'); if (d) { d.classList.toggle('cm-gi-ok', !!v.trim()); d.classList.toggle('cm-gi-mt', !v.trim()); } }
    kitCardDirty(); updateSaveBar();
  };
  window.cmKitRevert = function (slug) { if (!MODAL) return; MODAL.edit[slug] = MODAL.orig[slug]; repaintKeepScroll(); };
  window.cmKitCancel = function () {   // the card's cancel: every kit field back, the card closed
    if (!MODAL) return; var M = MODAL;
    KIT_SLUGS.forEach(function (s) { M.edit[s] = M.orig[s]; M.editing[s] = false; });
    if (M.kit && M.kit.edit) { M.kit.edit.area = null; }
    M.groupOpen = M.groupOpen || {}; M.groupOpen.kit = false;
    repaintKeepScroll();
  };
  window.cmKitAddTarget = function () { if (!MODAL) return; kitEdit(MODAL).adds.push({ action: 'page', target: '', label: '', confirmed: false }); repaintKeepScroll(); };
  window.cmKitTarget = function (i, k, v) {
    if (!MODAL) return; var e = kitEdit(MODAL), a = e.adds[i]; if (!a) return;
    if (k === 'drop') { e.adds.splice(i, 1); repaintKeepScroll(); return; }
    a[k] = v; if (k === 'action' || k === 'confirmed') repaintKeepScroll(); else updateSaveBar();
  };
  window.cmKitRemoveTarget = function (id) { if (!MODAL) return; var e = kitEdit(MODAL), i = e.removes.indexOf(id); if (i >= 0) e.removes.splice(i, 1); else e.removes.push(id); repaintKeepScroll(); };

  // ── HISTORY ──
  var SHEET_WORDS = { proofs: 'Ad proofs', will_run: 'What will run', report: 'Performance report' };   // ix-sales JOB.sheetKinds
  var ANSWER_WORDS = { waiting: 'Waiting for answers', answered: 'Answered, publisher to authorize', authorized: 'Authorized' };
  function recHistory() {
    var M = MODAL;
    var h = '<div class="cm-pane-intro"><span>Everything sent to this client, newest first: ad proofs, What will run, performance reports.</span>' +
      (M.histAdd ? '' : '<button type="button" class="cm-pbtn ghost" onclick="cmHistAdd()">+ Add a sheet you already sent</button>') + '</div>';
    if (M.histAdd) h += histForm(M);
    if (!M.sheets || M.sheets.state === 'loading') return h + '<div class="cm-card">' + emptyLine('Reading what was sent…') + '</div>';
    if (M.sheets.state === 'error') return h + '<div class="cm-card"><div class="cm-err">' + esc(M.sheets.error) + '</div></div>';
    var jobs = (M.jobs && M.jobs.state === 'ok') ? M.jobs.rows : [], jobNo = function (id) { var j = jobs.find(function (x) { return x.id === id; }); return j ? j.job_no : ''; };
    var byId = {}; M.sheets.rows.forEach(function (s) { byId[s.id] = s; });
    h += '<div class="cm-card cm-hist"><div class="cm-hs-row cm-hs-hd"><span></span><span class="cm-cap">Sheet</span><span class="cm-cap">Version</span><span class="cm-cap">Sent</span><span class="cm-cap">Answers</span><span></span></div>';
    if (!M.sheets.rows.length) h += '<div class="cm-hs-row">' + emptyLine('Nothing sent yet, or nothing recorded. Add a sheet you already sent above.') + '</div>';
    M.sheets.rows.forEach(function (s) {
      var no = jobNo(s.job_id), old = !!s.replaced_by, rb = old ? byId[s.replaced_by] : null, del = !!(M.histDel && M.histDel[s.id]);   // v1.4.47
      h += '<div class="cm-hs-row' + (old ? ' old' : '') + (del ? ' cm-hs-del' : '') + '"><div class="cm-hs-pic">' + (s.thumb_url ? '<img src="' + esc(thumbShow(s.thumb_url)) + '" alt="">' : (M.thumbBusy === s.id ? 'drawing page 1\u2026' : 'page 1')) + '</div>' +
        '<span class="cm-hs-name"><b>' + esc(SHEET_WORDS[s.kind] || s.kind) + (no ? ' · ' + esc(no) : '') + '</b>' + (s.period ? '<span class="cm-quiet">' + esc(s.period) + '</span>' : '') + '</span>' +
        '<span class="cm-hs-ver"><b>' + esc(s.version || '') + '</b>' + (old ? '<span class="cm-quiet">Replaced by ' + esc((rb && rb.version) || 'a later version') + '</span>' : '<span class="cm-chip ok">Current</span>') + '</span>' +
        '<span class="cm-hs-sent"><span>' + esc(dayOf(s.sent_at) || 'date not recorded') + '</span>' + (s.sent_to ? '<span class="cm-quiet">to ' + esc(sentNames(s.sent_to)) + '</span>' : '') + '</span>' +
        '<span>' + (s.kind === 'report' ? '<span class="cm-quiet">—</span>' : '<span class="cm-chip ' + (s.answers === 'authorized' ? 'ok' : old ? 'plain' : 'wait') + '">' + esc(old && s.answers === 'waiting' ? 'Replaced, not answered' : (ANSWER_WORDS[s.answers] || 'Waiting for answers')) + '</span>') + '</span>' +
        '<span class="cm-hs-act"><a class="cm-pbtn ghost" href="' + esc(s.pdf_url) + '" target="_blank" rel="noopener">Open PDF</a>' +
        (histJobAd(jobs, s.job_id) ? '<button type="button" class="cm-lk" onclick="cmOpenProofJob(\'' + esc(histJobAd(jobs, s.job_id)) + '\')">Open job ' + esc(no) + '</button>' : '') +
        (s.kind !== 'report' ? '' : del ? '<span class="cm-hs-delnote">Will be deleted <button type="button" class="cm-cancel-lk" onclick="cmHistDel(\'' + esc(s.id) + '\')">cancel</button></span>'
          : '<button type="button" class="cm-lk cm-hs-dellk" onclick="cmHistDel(\'' + esc(s.id) + '\')">Delete</button>') + '</span></div>';   // v1.4.47
    });
    return h + '</div>';
  }
  function histJobAd(jobs, id) { var j = id && jobs.find(function (x) { return x.id === id; }); var p = j && (j.proofs || []).filter(function (x) { return x && x.ad_id; })[0]; return p ? p.ad_id : ''; }
  function histForm(M) {
    var a = M.histAdd, jobs = (M.jobs && M.jobs.state === 'ok') ? M.jobs.rows : [];
    var opt = function (v, l, cur) { return '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>'; };
    var box = function (w, label, has, inner) { return '<div class="cm-gi cm-w' + w + '"><div class="cm-gi-d ' + (has ? 'cm-gi-ok' : 'cm-gi-mt') + '"></div><span class="cm-gi-l">' + label + '</span><div class="cm-gi-e">' + inner + '</div></div>'; };
    var h = '<div class="cm-card dirty cm-hist-add"><h3>Add a sheet you already sent<button class="cm-cancel-lk" onclick="cmHistAdd(null)">cancel</button></h3><div class="cm-gr">';
    h += box(2, 'Kind', true, '<select class="cm-esel" onchange="cmHistSet(\'kind\',this.value)">' + Object.keys(SHEET_WORDS).map(function (k) { return opt(k, SHEET_WORDS[k], a.kind); }).join('') + '</select>');
    h += box(2, 'Job', !!a.job, '<select class="cm-esel" onchange="cmHistSet(\'job\',this.value)">' + opt('', 'No job', a.job) + jobs.map(function (j) { return opt(j.id, j.job_no + ' \u00b7 ' + (SHAPE_LABEL[j.shape] || j.shape), a.job); }).join('') + '</select>');
    h += box(2, 'Version', !!a.version, '<input class="cm-ei" type="text" value="' + esc(a.version) + '" placeholder="v1.0" oninput="cmHistSet(\'version\',this.value,1)">');
    h += box(2, 'Date sent', !!a.sentAt, '<input class="cm-ei" type="date" value="' + esc(a.sentAt) + '" onchange="cmHistSet(\'sentAt\',this.value)">');
    h += box(4, 'Sent to', !!(a.to.length || a.other.trim()), sendToBox(M, a));
    h += box(6, 'Link to the PDF (https)', histReady(a), '<input class="cm-ei" type="text" inputmode="url" value="' + esc(a.pdfUrl) + '" placeholder="https://ucarecdn.com/\u2026/2026-12-08 Client BA-046 Ad proofs v1.0.pdf" oninput="cmHistSet(\'pdfUrl\',this.value,1)">');
    if (a.pdfUrl && !/^https:\/\//.test(a.pdfUrl)) h += '<div class="cm-w6 cm-err">The link must start with https:// to be saved.</div>';
    return h + '</div><p class="cm-quiet" style="margin:8px 0 0">Added when you press Save.</p></div>';
  }
  window.cmHistAdd = function (off) {
    if (!MODAL) return;
    MODAL.histAdd = off === null ? null : { kind: 'proofs', job: '', version: 'v1.0', sentAt: '', to: [], other: '', open: false, pdfUrl: '' };   // v1.4.38: to = picked "Name <email>"
    if (MODAL.histAdd) loadRecipients(MODAL);
    if (MODAL.histAdd && (!MODAL.jobs || MODAL.jobs.state === 'error')) loadJobs(MODAL, true);
    repaintKeepScroll();
  };
  window.cmHistDel = function (id) {   // v1.4.47: stage or unstage one report for deletion
    if (!MODAL) return; var D = MODAL.histDel = MODAL.histDel || {};
    if (D[id]) delete D[id]; else D[id] = true;
    repaintKeepScroll();
  };
  window.cmHistSet = function (k, v, quiet) { if (!MODAL || !MODAL.histAdd) return; MODAL.histAdd[k] = v; if (quiet) updateSaveBar(); else repaintKeepScroll(); };
  function histReady(a) { return !!(a && /^https:\/\//.test(a.pdfUrl || '')); }


  // ── v1.4.38 · Sent to: the title's Portal members and the client's people, ticked in a dropdown ──
  function sentNames(t) { return String(t || '').replace(/\s*<[^>]*>/g, ''); }
  function sentToText(a) {
    var list = (a.to || []).slice(), o = String(a.other || '').trim();
    if (o) list.push(o);
    return list.join(', ').slice(0, 500);
  }
  function recipLine(name, email) { name = String(name || '').trim(); email = String(email || '').trim(); return name ? name + (email ? ' <' + email + '>' : '') : email; }
  function loadRecipients(M) {
    if (M.recips && M.recips.state !== 'error') return;
    M.recips = { state: 'loading', pub: [], cust: [], notes: [] };
    var R = M.recips;
    var pub = memberToken().then(function (tok) {
      if (!tok) throw new Error('no Memberstack login on this page');
      if (!PUBLISHER_ID) throw new Error('the page names no publisher');
      return fetch(CFG.membersUrl + '/members?publisher=' + encodeURIComponent(PUBLISHER_ID), { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store', credentials: 'omit' });
    }).then(function (r) { return r.json().catch(function () { return null; }).then(function (j) { if (!r.ok || !j || j.ok !== true) throw new Error((j && j.error) || ('ix-members answered HTTP ' + r.status)); return j; }); })
      .then(function (j) {
        R.pub = (j.members || []).filter(function (m) { return m && m.email; })
          .map(function (m) { return { name: (String(m.firstName || '') + ' ' + String(m.lastName || '')).trim(), email: m.email }; });
      }, function (e) { R.notes.push('Publisher people could not be read (' + e.message + ').'); });
    var cust = salesApi('/people/fields?' + q({ publisher: PUBLISHER_ID })).then(function (j) {
      var F = j.people || {};
      if (!F.email) throw new Error('PEOPLE has no Email field');
      if (!CFG.assetListUrl || !CFG.taItemId) throw new Error('TA_CONFIG.assetListUrl or taItemId is missing');
      return fetch(CFG.assetListUrl + '/list?type=person&title=' + encodeURIComponent(CFG.taItemId) + '&fresh=1', { cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().then(function (k) { if (!r.ok || !k || k.error) throw new Error((k && k.error) || 'HTTP ' + r.status); return k; }); })
        .then(function (k) {
          var ids = function (v) { return (Array.isArray(v) ? v : v ? [v] : []).map(function (x) { return x && x.id ? x.id : x; }); };
          (k.items || []).forEach(function (it) {
            var f = it.fieldData || {}; if (it.isArchived || ids(f[F.customer || 'customer']).indexOf(M.custId) < 0) return;
            var em = String(f[F.email] || '').trim(); if (em) R.cust.push({ name: String(f[F.name || 'name'] || '').trim(), email: em });
          });
        });
    }).catch(function (e) { R.notes.push('The client’s people could not be read (' + e.message + ').'); });
    Promise.all([pub, cust]).then(function () {
      var biz = String((M.orig && M.orig['business-email']) || '').trim();
      if (biz && !R.cust.some(function (p) { return p.email.toLowerCase() === biz.toLowerCase(); })) R.cust.push({ name: 'Business email', email: biz, biz: true });
      R.state = 'ok'; if (MODAL === M && M.histAdd) repaintKeepScroll();
    });
  }
  function sendToBox(M, a) {
    var R = M.recips || { state: 'loading', pub: [], cust: [], notes: [] };
    var picked = (a.to || []).map(sentNames), o = String(a.other || '').trim(); if (o) picked.push(o);
    var h = '<div class="cm-st' + (a.open ? ' open' : '') + '"><button type="button" class="cm-st-btn' + (picked.length ? ' has' : '') + '" onclick="cmSendToOpen()">' +
      (picked.length ? esc(picked.join(', ')) : '<span class="cm-quiet">Choose who it went to</span>') + '</button>';
    if (!a.open) return h + '</div>';
    h += '<div class="cm-st-list">';
    if (R.state === 'loading') h += '<div class="cm-st-note">Reading the publisher’s and the client’s people…</div>';
    var group = function (label, list) {
      h += '<div class="cm-st-gh">' + label + '</div>';
      if (!list.length && R.state !== 'loading') h += '<div class="cm-st-note">No one with an email.</div>';
      list.forEach(function (p) {
        var line = recipLine(p.name, p.email), on = (a.to || []).indexOf(line) > -1;
        h += '<label class="cm-st-opt' + (on ? ' on' : '') + '"><input type="checkbox"' + (on ? ' checked' : '') + ' onchange="cmSendToPick(\'' + esc(encodeURIComponent(line)) + '\')">' +
          '<span><b>' + esc(p.name || p.email) + '</b><span class="cm-quiet">' + esc(p.email) + '</span></span></label>';
      });
    };
    group('Publisher', R.pub || []); group('Customer', R.cust || []);
    (R.notes || []).forEach(function (n) { h += '<div class="cm-st-note cm-err">' + esc(n) + '</div>'; });
    h += '<div class="cm-st-gh">Someone else</div><input class="cm-ei" type="text" value="' + esc(a.other) + '" placeholder="Name, and email if you have it" oninput="cmHistSet(\'other\',this.value,1)">';
    h += '<div class="cm-st-foot"><button type="button" class="cm-lk" onclick="cmSendToOpen(false)">Done</button></div>';
    return h + '</div></div>';
  }
  window.cmSendToOpen = function (v) { if (!MODAL || !MODAL.histAdd) return; MODAL.histAdd.open = v === false ? false : !MODAL.histAdd.open; repaintKeepScroll(); };
  window.cmSendToPick = function (enc) {
    if (!MODAL || !MODAL.histAdd) return;
    var line = decodeURIComponent(enc), to = MODAL.histAdd.to, i = to.indexOf(line);
    if (i > -1) to.splice(i, 1); else to.push(line);
    repaintKeepScroll();
  };

  // ── v1.4.38 · page 1 of each sheet, drawn once and stored on the sheet ──
  function ucOwn(u) {   // v1.4.39: an Uploadcare link on the project's own address
    var m = /^https:\/\/[^\/]+\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\//i.exec(String(u || ''));
    return m && CFG.ucBase ? CFG.ucBase + '/' + m[1] + '/' : String(u || '');
  }
  function thumbShow(u) { var o = ucOwn(u); return window.IxUc && window.IxUc.sized ? window.IxUc.sized(o, 'thumb') : o; }
  function drawThumbs(M) {
    if (M.thumbRun || !M.sheets || M.sheets.state !== 'ok' || !window.IxPdfPager || !CFG.ucKey) return;
    M.thumbTried = M.thumbTried || {};
    (M.sheets.rows || []).forEach(function (s) {   // v1.4.39: a picture stored on ucarecdn.com goes onto the project's address
      if (s.thumb_url && /\/\/ucarecdn\.com\//i.test(s.thumb_url) && CFG.ucBase && !M.thumbTried['fix' + s.id]) { M.thumbTried['fix' + s.id] = true; var u2 = ucOwn(s.thumb_url);
        if (u2 !== s.thumb_url) salesApi('/sheets/' + s.id, { method: 'PATCH', body: { thumbUrl: u2 } }).then(function () { s.thumb_url = u2; }, function (e) { console.warn('[client-manager] sheet ' + s.id + ' picture address not corrected: ' + e.message); }); }
    });
    var todo = M.sheets.rows.filter(function (s) { return !s.thumb_url && s.pdf_url && !M.thumbTried[s.id]; });
    if (!todo.length) return;
    M.thumbRun = true;
    todo.reduce(function (pr, s) {
      return pr.then(function () {
        M.thumbTried[s.id] = true; M.thumbBusy = s.id; paneRepaint(M);
        return window.IxPdfPager.render(s.pdf_url, 1, 360).then(function (dataUrl) {
          return fetch(dataUrl).then(function (r) { return r.blob(); });
        }).then(function (blob) {
          var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', CFG.ucKey); fd.append('UPLOADCARE_STORE', 'auto');
          fd.append('file', blob, 'sheet-' + s.id + '-page-1.jpg');
          return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd }).then(function (r) { return r.json(); });
        }).then(function (j) {
          if (!j || !j.file) throw new Error('the picture did not land on Uploadcare');
          var url = ucOwn('https://ucarecdn.com/' + j.file + '/');   // v1.4.39: the project's address
          return salesApi('/sheets/' + s.id, { method: 'PATCH', body: { thumbUrl: url } }).then(function () { s.thumb_url = url; });
        }).catch(function (e) { console.warn('[client-manager] page 1 of sheet ' + s.id + ' was not drawn: ' + e.message); });
      });
    }, Promise.resolve()).then(function () { M.thumbBusy = ''; M.thumbRun = false; paneRepaint(M); });
  }

  // ── PERFORMANCE (the slot; the Performance Report chat fills it) ──
  // v1.4.43 · ix-client-perf (Performance Report S6). The slot is drawn empty and filled after the page is drawn.
  var PERF_DEFAULT = 'https://ix-perf.jeff-2cd.workers.dev';                // HC-P-PR6-6 (the same default as Quill's)
  var CM_PERF = null, CM_PERF_PERIOD = 'tq';
  function recPerformance() {
    if (!window.IxClientPerf) return '<div class="cm-card">' + emptyLine('ix-client-perf is not on this page, so the numbers cannot be shown. Check manifests/ta.json.') + '</div>';
    return '<div id="cm-perf"></div>';
  }
  function drawPerformance(M) {
    if (CM_PERF) { CM_PERF.destroy(); CM_PERF = null; }
    var el = document.getElementById('cm-perf'); if (!el || !window.IxClientPerf || !M.custId) return;
    CM_PERF = window.IxClientPerf.mount(el, { perfUrl: (window.TA_CONFIG && window.TA_CONFIG.perfUrl) || PERF_DEFAULT, token: memberToken,
      customerId: M.custId, customerName: (M.edit && M.edit.name) || '', ta: CFG.taItemId, publisherName: PUBLISHER_NAME, titleName: TA_NAME,
      period: CM_PERF_PERIOD, onPeriod: function (k) { CM_PERF_PERIOD = k; }, saveReport: function (blob, meta) { return saveReport(M, blob, meta); }, onHistory: function () { window.cmTab('history'); } });   // v1.4.46
  }
  // v1.4.44 · a generated report PDF onto Uploadcare, then onto History (ix-sales /sheets, kind report)
  // v1.4.45 · steps told to the button; History read back before "saved"; no pop-up cards
  function saveReport(M, blob, meta) {
    if (!CFG.ucKey) return Promise.reject(new Error('this page has no Uploadcare key (TA_CONFIG)'));
    var step = meta.step || function () {}, url = '';
    step(2, 'Uploading');
    var fd = new FormData(); fd.append('UPLOADCARE_PUB_KEY', CFG.ucKey); fd.append('UPLOADCARE_STORE', '1'); fd.append('file', blob, meta.fileName);
    return fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: fd, ixQuiet: true }).then(function (r) { return r.json().catch(function () { return null; }); }).then(function (j) {
      if (!j || !j.file) throw new Error('the PDF did not upload');
      url = ucOwn('https://ucarecdn.com/' + j.file + '/') + encodeURIComponent(meta.fileName);
      step(3, 'Adding to History');
      return salesApi('/sheets', { method: 'POST', quiet: true, body: { publisher: PUBLISHER_ID, customer: M.custId, kind: 'report', version: 'v1.0', period: meta.period, pdfUrl: url } });
    }).then(function () {
      return salesApi('/sheets?' + q({ publisher: PUBLISHER_ID, customer: M.custId }), { quiet: true });
    }).then(function (j) {
      var rows = j.sheets || [], mine = rows.filter(function (s) { return s.pdf_url === url; })[0];
      if (!mine) throw new Error('History did not show the report afterwards');
      M.sheets = { state: 'ok', rows: rows }; drawThumbs(M);
      return { url: url, id: mine.id };
    });
  }

  // ── the kit and History join the page's one Save ──
  function extraCount() { var M = MODAL; if (!M || M.mode === 'add') return 0; return kitDirty(M) + (M.histAdd ? 1 : 0) + Object.keys(M.adj || {}).length + Object.keys(M.histDel || {}).length; }   // v1.4.47: reports to delete   // v1.4.40: answers for the client
  // v1.4.37 · the one save rail (ix-save-rail v1.0.3's bar and CSS): fixed to the bottom, gold, Cancel then the saves.
  function dcText(dc) { return dc > 0 ? dc + ' unsaved change' + (dc > 1 ? 's' : '') : 'No unsaved changes'; }
  var NO_SAVE_PANES = ['performance', 'history'];   // v1.4.46: tabs with nothing to save show no idle save bar
  function cmRail(dc, lead, buttons) {
    return '<div class="ix-save-rail ix-own cm-save' + (dc > 0 ? ' has-changes' : '') + '" data-ixsr="cm" role="region" aria-label="Save"><div class="ix-sr-row">' +
      '<div class="ix-sr-note">' + (lead || '') + '<b class="cm-mf-dc">' + dcText(dc) + '</b></div>' +
      '<div class="ix-sr-acts cm-mf-r"><button type="button" class="ix-sr-btn ix-sr-btn--ghost cm-mf-ca"' + (dc === 0 ? ' disabled' : '') + ' onclick="cmCancelAll()">Cancel</button>' +
      buttons.join('') + '</div></div></div>';
  }
  function updateSaveBar() {                                          // the count and the buttons, without redrawing the inputs
    var dc = dirtyCount(), bar = mount.querySelector('.cm-save'); if (!bar) return;
    bar.classList.toggle('has-changes', dc > 0);
    var t = bar.querySelector('.cm-mf-dc'); if (t) t.textContent = dc > 0 ? dc + ' unsaved change' + (dc > 1 ? 's' : '') : 'No unsaved changes';
    bar.querySelectorAll('.cm-mf-sv, .cm-mf-pub, .cm-mf-ca').forEach(function (b) { b.disabled = dc === 0; });   // v1.4.37: Cancel is always there
  }
  function saveExtras(publish, report, inChain) {
    var M = MODAL, jobs = [], said = [], bad = [];
    var e = M.kit && M.kit.edit;
    if (kitDirty(M)) {
      var body = { publisher: PUBLISHER_ID, customer: M.custId };
      if (e.area != null && e.area !== (M.kit.area || '')) body.areaLine = e.area;
      var ts = e.adds.filter(function (a) { return a.target.trim(); }).map(function (a) { return { action: a.action, target: a.target.trim(), label: a.label.trim() || undefined, confirmed: !!a.confirmed, source: 'hand' }; })
        .concat(e.removes.map(function (id) { return { id: id, remove: true }; }));
      if (ts.length) body.clickTargets = ts;
      jobs.push(salesApi('/kit', { method: 'POST', body: body }).then(function (j) {
        M.kit = { state: 'ok', area: (j.kit && j.kit.areaLine) || '', targets: (j.kit && j.kit.clickTargets) || [], edit: null }; said.push('the brand kit');
      }, function (err) { bad.push('the brand kit (' + err.message + ')'); }));
    }
    if (M.histAdd) {
      var a = M.histAdd;
      if (!histReady(a)) bad.push('the sheet (its PDF link must start with https://)');
      else jobs.push(salesApi('/sheets', { method: 'POST', body: { publisher: PUBLISHER_ID, customer: M.custId, kind: a.kind, job: a.job || undefined, version: a.version || 'v1.0',
          sentAt: a.sentAt ? new Date(a.sentAt + 'T12:00:00Z').toISOString() : undefined, sentTo: sentToText(a) || undefined, pdfUrl: a.pdfUrl, answers: a.kind === 'report' ? undefined : 'waiting' } })
        .then(function (j) { M.histAdd = null; said.push('the sheet'); loadSheets(M, true); }, function (err) { bad.push('the sheet (' + err.message + ')'); }));
    }
    var nDel = 0, dels = [];
    Object.keys(M.histDel || {}).forEach(function (sid) {   // v1.4.47: delete the staged reports
      dels.push(salesApi('/sheets/' + encodeURIComponent(sid), { method: 'DELETE' }).then(function (j) {
        delete M.histDel[sid]; nDel++;
        if (j && j.kept && j.kept.length) console.warn('[client-manager] report ' + sid + ':', j.kept.join(' '));
        if (M.sheets && M.sheets.rows) M.sheets.rows = M.sheets.rows.filter(function (x) { return x.id !== sid; });
      }, function (err) { bad.push('deleting a report (' + err.message + ')'); }));
    });
    if (dels.length) jobs.push(Promise.all(dels).then(function () { if (nDel) said.push('the deletion of ' + nDel + ' report' + (nDel === 1 ? '' : 's')); }));
    var adj = M.adj || {}, byJob = {};   // v1.4.40 · answers for the client, per job: approved first, then disapproved for what still waits
    Object.keys(adj).forEach(function (id) { var a2 = adj[id]; (byJob[a2.job] = byJob[a2.job] || { approved: [], disapproved: [] })[a2.v].push(id); });
    Object.keys(byJob).forEach(function (jid) {
      var g = byJob[jid], post = function (v, ids) { return salesApi('/jobs/' + encodeURIComponent(jid) + '/verdict', { method: 'POST', body: { publisher: PUBLISHER_ID, proofs: ids, verdict: v } }); };
      var go = (g.approved.length ? post('approved', g.approved) : Promise.resolve(null)).then(function (j) {
        g.approved.forEach(function (id) { delete adj[id]; });
        var job = j && j.job, still = g.disapproved.filter(function (id) { var p = job && (job.proofs || []).filter(function (q) { return q && q.ad_id === id; })[0]; return !job || (p && !p.verdict); });
        g.disapproved.filter(function (id) { return still.indexOf(id) < 0; }).forEach(function (id) { delete adj[id]; });
        return still.length && !(job && job.phase === 'ended') ? post('disapproved', still).then(function () { still.forEach(function (id) { delete adj[id]; }); }) : null;
      });
      jobs.push(go.then(function () { said.push('the answers for the client'); }, function (err) { bad.push('the answers for the client (' + err.message + ')'); }));
    });
    if (!inChain) cmSaveBusy(true, publish);
    return Promise.all(jobs).then(function () {
      if (Object.keys(byJob).length) { loadJobs(M, true); loadCustomerAds(M.custId); }   // v1.4.40: read the jobs and the ads again
      if (inChain && report) { report.notSaved = report.notSaved.concat(bad); report.saved = report.saved.concat(said); return; }
      cmSaveBusy(false, publish);
      if (!bad.length) { M.editing = {}; M.groupOpen = {}; }   // as the record's own Save closes its cards
      repaintKeepScroll();
      if (bad.length) cmToast('Not saved: ' + bad.join(', ') + '. Still showing as unsaved.' + (said.length ? ' Saved: ' + said.join(' and ') + '.' : ''), 'err');
      else cmToast(cap(said.join(' and ')) + ' saved', 'ok');
    });
  }

  function alertLine(msg) { if (window.IxToast && window.IxToast.show) window.IxToast.show(msg, 'err'); else console.warn('[client-manager]', msg); }

  // Portal fonts, once (HC-P-CM140-3).
  (function () {
    if (document.getElementById('cm-portal-fonts')) return;
    var l = document.createElement('link');
    l.id = 'cm-portal-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Josefin+Sans:wght@600;700&family=Sen:wght@400;600;700&display=swap';
    document.head.appendChild(l);
  })();

  // Lookup helpers
  function refName(src, id) {
    var list = REF_DATA[src] || [];
    var item = list.find(function (x) { return x.id === id; });
    return item ? item.name : '';
  }
  function subsForMajor(majorId) {
    return REF_DATA.subs.filter(function (s) { return s.parentId === majorId; });
  }

  // v1.0.18: the DOM's client-category-source list is capped at Webflow's
  // 100-item render ceiling, and with 20 majors + 145 (growing) subs, most
  // categories never make it into REF_DATA at all — this hits BOTH the
  // Major dropdown and the Minor cascade, not just Minor. Fix: fetch the
  // full collection once (live, paginated Make-side past the 100-item cap)
  // when a modal opens, and overwrite REF_DATA.majors/subs wholesale from
  // that response. One fetch covers both dropdowns — the
  // 112_IBX_getBusinessSubcategories webhook already returns the whole
  // collection regardless of what majorId is posted, so there's no need
  // for a separate per-major call; simpler and it can't return a partial
  // subset because there's no per-major filtering happening in Make.
  //
  // CORRECTION from the first pass: the parent relationship used to filter
  // subs from majors is the "Parent ID" field (data-parent-id in the DOM,
  // confirmed against a real CMS record), NOT a "parent-category-bc"
  // reference field — that was an unverified guess in the prior version
  // and is almost certainly why subcategory results came back incomplete.
  var CATEGORIES_LIVE = false;
  var CATEGORIES_LOADING = false;

  function ensureLiveCategories() {
    if (CATEGORIES_LIVE || CATEGORIES_LOADING) return;
    if (!CFG.subcatUrl) {
      console.warn('[CLIENT MGR] Category endpoint not configured (TA_CONFIG.getSubcategoriesUrl) — Major/Minor dropdowns stay on the DOM-capped list.');
      return;
    }
    CATEGORIES_LOADING = true;
    if (MODAL) renderModal(); // shows "Loading categories…" in both dropdowns

    fetch(CFG.subcatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    })
      .then(function (res) { return res.json().catch(function () { throw new Error('Bad response'); }); })
      .then(function (data) {
        if (!data || !data.ok) throw new Error((data && data.error) || 'Category fetch failed');
        // v1.0.19: scenario 112 now returns a flat pre-shaped array —
        // { categories: [{id, name, parentId}, ...] } — built by Text
        // Aggregators in Make (List Items outputs one bundle per item, so
        // the raw page1/page2 arrays of the earlier design never actually
        // existed in Make's response). Empty parentId = Major.
        var cats = data.categories || [];
        var majors = [];
        var subs = [];
        cats.forEach(function (it) {
          if (!it || !it.id) return;
          var item = { id: it.id, name: it.name || '', parentId: it.parentId || '' };
          if (item.parentId) subs.push(item); else majors.push(item);
        });
        majors.sort(function (a, b) { return a.name.localeCompare(b.name); });
        subs.sort(function (a, b) { return a.name.localeCompare(b.name); });
        REF_DATA.majors = majors;
        REF_DATA.subs = subs;
        CATEGORIES_LIVE = true;
        console.log('[CLIENT MGR] Live categories loaded: ' + majors.length + ' majors, ' + subs.length + ' subs');
      })
      .catch(function (err) {
        console.warn('[CLIENT MGR] Category fetch failed, staying on DOM-capped list:', err && err.message);
      })
      .finally(function () {
        CATEGORIES_LOADING = false;
        if (MODAL) renderModal();
      });
  }

  // Derive major-category from business-category for each customer
  CUSTOMERS.forEach(function (c) {
    var subId = c['business-category'];
    if (subId && !c['major-category']) {
      var sub = REF_DATA.subs.find(function (s) { return s.id === subId; });
      if (sub && sub.parentId) {
        c['major-category'] = sub.parentId;
        var major = REF_DATA.majors.find(function (m) { return m.id === sub.parentId; });
        if (major) {
          c['parent-category-name'] = major.name;
          c['parent-category-id'] = major.id;
        }
      }
    }
  });

  // ── State ──
  var FILTER = 'all';
  var SEARCH = '';
  var SORT_COL = 'name';
  var SORT_DIR = 1;
  var MOD_INCOMPLETE = false;
  var VIEW = 'list';     // v1.4.5: 'list' | 'brand' (v1.4.23: | 'sites')
  var BRUN = null;       // v1.4.5: the brand colour run
  var BEDIT = {};        // v1.4.5: hand edits {custId: {main, accent}}
  var BSAVE = null;      // v1.4.5: saving hand edits
  var SELECTED = {};
  var MODAL = null;       // { mode:'edit'|'add', custId:string, orig:{}, edit:{}, editing:{} }

  // ── Utilities ──
  function camelCase(s) {
    return s.replace(/-([a-z])/g, function (m, c) { return c.toUpperCase(); });
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function truncUrl(u) {
    var p = String(u).replace(/^https?:\/\//, '');
    return p.length > 32 ? p.substring(0, 29) + '...' : p;
  }
  function initials(name) {
    return String(name).split(/\s+/).map(function (w) { return w[0]; }).join('').substring(0, 2).toUpperCase();
  }
  function filledCount(rec) {
    var n = 0;
    ALL_FIELDS.forEach(function (f) {
      var v = rec[f.s];
      if (v !== '' && v !== false && v !== undefined && v !== null) n++;
    });
    return n;
  }
  function profileStatus(rec) {
    var ps = rec['profile-status'] || rec['client-status'] || '';
    return ps.toLowerCase();
  }
  function statusOrder(s) { return s === 'active' ? 0 : s === 'paused' ? 1 : s === 'prospect' ? 2 : s === 'inactive' ? 3 : 4; }
  function typeOrder(s) { var v = String(s).toLowerCase(); return v === 'advertiser' ? 0 : v === 'sponsor' ? 1 : v === 'contributor' ? 2 : 3; }
  function profOrder(s) { return s === 'complete' ? 0 : 1; }

  var AVATAR_COLORS = ['#2d6a4f', '#6b2fa0', '#1a5276', '#8a6400', '#7a3b1e', '#1a5e8a', '#c07010', '#993556', '#5f5e5a', '#639922'];
  function avatarColor(id) {
    var n = 0; for (var i = 0; i < id.length; i++) n += id.charCodeAt(i);
    return AVATAR_COLORS[n % AVATAR_COLORS.length];
  }

  // ── Filtering & sorting ──
  function getVisible() {
    var list = CUSTOMERS.filter(function (c) {
      if (SEARCH && c.name.toLowerCase().indexOf(SEARCH.toLowerCase()) < 0) return false;
      var st = (c['client-status'] || '').toLowerCase();
      if (FILTER === 'active' && st !== 'active') return false;
      if (FILTER === 'prospect' && st !== 'prospect') return false;
      if (FILTER === 'paused' && st !== 'paused') return false;
      if (FILTER === 'inactive' && st !== 'inactive') return false;
      if (MOD_INCOMPLETE) {
        var ps = (c['profile-status'] || '').toLowerCase();
        if (ps !== 'incomplete' && ps !== 'new' && ps !== '') return true; // show if NOT complete
        if (ps === 'complete') return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      var va, vb;
      if (SORT_COL === 'name') {
        va = a.name.toLowerCase(); vb = b.name.toLowerCase();
        return va < vb ? -SORT_DIR : va > vb ? SORT_DIR : 0;
      }
      if (SORT_COL === 'status') {
        va = statusOrder((a['client-status'] || '').toLowerCase());
        vb = statusOrder((b['client-status'] || '').toLowerCase());
        return (va - vb) * SORT_DIR || (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1);
      }
      if (SORT_COL === 'type') {
        va = typeOrder(a['customer-type']); vb = typeOrder(b['customer-type']);
        return (va - vb) * SORT_DIR || (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1);
      }
      if (SORT_COL === 'profile') {
        va = profOrder((a['profile-status'] || '').toLowerCase());
        vb = profOrder((b['profile-status'] || '').toLowerCase());
        return (va - vb) * SORT_DIR || (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1);
      }
      return 0;
    });
    return list;
  }

  function incompleteCount() {
    return CUSTOMERS.filter(function (c) {
      var st = (c['client-status'] || '').toLowerCase();
      if (FILTER === 'active' && st !== 'active') return false;
      if (FILTER === 'prospect' && st !== 'prospect') return false;
      if (FILTER === 'paused' && st !== 'paused') return false;
      if (FILTER === 'inactive' && st !== 'inactive') return false;
      var ps = (c['profile-status'] || '').toLowerCase();
      return ps !== 'complete';
    }).length;
  }

  function selCount() {
    var n = 0; for (var k in SELECTED) if (SELECTED[k]) n++; return n;
  }

  // ── Inject CSS ──
  var style = document.createElement('style');
  style.textContent = getCss();
  document.head.appendChild(style);

  // ── Render ──
  function render() {
    // v1.0.14: modal renders into the body-level portal; list renders
    // into the page mount. When no modal is open, clear the portal.
    if (MODAL) { renderModal(); return; }
    var vis = getVisible();
    var counts = countByStatus();
    var ic = incompleteCount();
    var sc = selCount();

    var h = '';

    // Header
    // v1.1.4: header via the shared component. Subtitle is now the
    //         live TITLE name (same on every tab) — the old
    //         "ADVERTISERS · CONTRIBUTORS · SPONSORS" line is dropped
    //         so all tabs read identically.
    h += listHeader();   // v1.4.31

    // Filter pills
    // v1.1.3: filter row is now the banded Row 2 (.ix-tabs-l1),
    //         shared with Studio's channel tabs.
    h += '<div class="cm-tb ix-tabs-l1">';
    h += pill('all', 'All ' + CUSTOMERS.length, FILTER === 'all', 'on');
    h += pill('active', 'Active ' + counts.active, FILTER === 'active', 'gn');
    h += pill('prospect', 'Prospect ' + counts.prospect, FILTER === 'prospect', 'bl');
    h += pill('paused', 'Paused ' + counts.paused, FILTER === 'paused', 'am');
    h += pill('inactive', 'Inactive ' + counts.inactive, FILTER === 'inactive', 'rd');
    h += '<div class="cm-sp"></div>';
    h += '<input class="cm-sr" type="text" placeholder="Search\u2026" value="' + esc(SEARCH) + '" oninput="cmSearch(this.value)">';
    h += '</div>';

    // Modifier row
    h += '<div class="cm-mr"><label class="cm-mt' + (MOD_INCOMPLETE ? ' ac' : '') + '" onclick="cmToggleMod()">';
    h += '<input type="checkbox" class="cm-mc" ' + (MOD_INCOMPLETE ? 'checked' : '') + ' onclick="event.stopPropagation();cmToggleMod()">';
    h += '<span class="cm-ml">Incomplete profiles only</span>';
    h += '<span class="cm-mn">' + ic + '</span></label></div>';

    // Table
    h += '<div class="cm-tw"><table class="cm-tbl"><thead><tr>';
    h += sortTh('name', 'Client name');
    h += sortTh('status', 'Status', '95px');
    h += sortTh('type', 'Type', '140px');
    h += sortTh('profile', 'Profile', '140px');
    h += '<th class="cm-th" style="width:90px">Website</th>';   // v1.4.28
    h += '<th class="cm-c5"></th>';
    h += '</tr></thead><tbody>';
    loadSiteReads();

    if (!vis.length) {
      h += '<tr class="cm-er"><td colspan="6">No clients match</td></tr>';
    } else {
      vis.forEach(function (c) {
        var st = (c['client-status'] || '').toLowerCase();
        var tp = (c['customer-type'] || '').toLowerCase();
        var ps = (c['profile-status'] || '').toLowerCase();
        var fc = filledCount(c);
        var pct = Math.round(fc / TOTAL_FIELDS * 100);
        var stCls = st === 'active' ? 'sa' : st === 'paused' ? 'sps' : st === 'prospect' ? 'spr' : 'si';
        var tpCls = tp === 'advertiser' ? 'ta2' : tp === 'sponsor' ? 'ts2' : 'tc2';
        var pfDot = ps === 'complete' ? 'do' : 'dw';
        var pfLbl = ps === 'complete' ? 'Complete' : ps || 'Incomplete';

        h += '<tr onclick="cmEdit(\'' + c.id + '\')" style="cursor:pointer">';
        h += '<td><div class="cm-cn">' + esc(c.name) + '</div>';
        h += '<div class="cm-cc">' + esc(c['business-category'] || c['major-category'] || c['customer-type'] || '') + ' &middot; ' + fc + '/' + TOTAL_FIELDS + ' (' + pct + '%)</div></td>';
        h += '<td><span class="cm-pill ' + stCls + '">' + esc(st || 'none') + '</span></td>';
        h += '<td><span class="cm-pill ' + tpCls + '">' + esc(tp || 'none') + '</span></td>';
        h += '<td><span class="cm-pd"><span class="cm-dt ' + pfDot + '"></span>' + esc(pfLbl) + '</span></td>';
        h += '<td>' + siteCell(c) + '</td>';   // v1.4.28
        h += '<td><button class="cm-eb" onclick="event.stopPropagation();cmEdit(\'' + c.id + '\')">Open</button></td>';
        h += '</tr>';
      });
    }

    h += '</tbody></table></div>';
    mount.innerHTML = h;
  }

  /* ============================================================
     v1.4.5 — BRAND COLOURS VIEW AND RUN
     ============================================================ */
  // v1.4.28 · the Website column: each customer's last website read (ix-sales /finds/reads)
  var SITE_READS = null, SITE_READS_AT = 0;
  function loadSiteReads() {
    if (SITE_READS_AT && Date.now() - SITE_READS_AT < 60000) return; SITE_READS_AT = Date.now();
    if (!CFG.salesUrl || !PUBLISHER_ID) return;
    memberToken().then(function (tok) { if (!tok) throw new Error('no login');
      return fetch(CFG.salesUrl + '/finds/reads?publisher=' + encodeURIComponent(PUBLISHER_ID), { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' }); })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j || j.ok !== true) return; var m = {}; (j.reads || []).forEach(function (x) { m[x.customerId] = x; }); SITE_READS = m;
        document.querySelectorAll('[data-cm-site]').forEach(function (el) { var c = { id: el.getAttribute('data-cm-site'), 'business-website': el.getAttribute('data-w') }; el.outerHTML = siteCell(c); }); })
      .catch(function () {});
  }
  function siteCell(c) {
    var w = String(c['business-website'] || '').trim(), r = SITE_READS && SITE_READS[c.id], at = r && r.at ? new Date(r.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    var wrap = function (inner, tip) { return '<span data-cm-site="' + esc(c.id) + '" data-w="' + esc(w) + '" title="' + esc(tip) + '" style="font-weight:700;font-size:15px">' + inner + '</span>'; };
    if (!w) return wrap('<span style="color:#9a978c">\u2014</span>', 'No website on the record');
    if (!SITE_READS) return wrap('', w);
    if (!r) return wrap('<span style="color:#8a8a7a;font-weight:400;font-size:12px">Not read</span>', w + ' \u00b7 not read yet');
    if (r.status === 'ok') return wrap('<span style="color:#1e6a3e">\u2713</span>', w + ' \u00b7 read ' + at + ' \u00b7 ' + (r.found || 0) + ' pictures found');
    return wrap('<span style="color:#c0392b">\u2717</span>', w + ' \u00b7 not read ' + at + ': ' + (r.error || r.status));
  }
  function bSite(c) {
    var v = String(c['business-website'] || '').trim();
    if (!v) return '';
    return /^https?:\/\//i.test(v) ? v : 'https://' + v;
  }
  function bTargets() {
    return CUSTOMERS.filter(function (c) { return bSite(c) && !c['brand-color-main'] && !c['brand-color-evidence']; });
  }
  function bStatus(c) {
    var ev = c['brand-color-evidence'] || '';
    if (c._bstate === 'working') return ['bl', 'Working'];
    if (c._bstate === 'error') return ['rd', 'Error'];
    if (c['brand-color-main']) return /^set by hand/i.test(ev) ? ['gn', 'Set by hand'] : ['gn', 'Found'];
    if (/^not found/i.test(ev)) return ['am', 'Not found'];
    if (!bSite(c)) return ['gy', 'No website'];
    return ['gy', 'Not run'];
  }
  function bHexCell(c, k) {
    var ed = BEDIT[c.id] && Object.prototype.hasOwnProperty.call(BEDIT[c.id], k);
    var v = ed ? BEDIT[c.id][k] : (c['brand-color-' + k] || '');
    var ok = !v || /^#[0-9A-F]{6}$/i.test(v);
    return '<div class="cm-bhexw"><i class="cm-bsw' + (v && ok ? '' : ' none') + '" style="display:inline-block;width:20px;height:20px;border-radius:4px;border:1px solid rgba(0,0,0,.15);flex:none;' + (v && ok ? 'background:' + esc(v) + ' !important' : SW_NONE) + '"></i>' +
      '<input class="cm-bhex' + (ed ? (ok ? ' dirty' : ' bad') : '') + '" value="' + esc(v) + '" placeholder="#000000" maxlength="7" ' +
      (BRUN && BRUN.running || BSAVE ? 'disabled ' : '') +
      'onchange="cmBrandEdit(\'' + c.id + '\',\'' + k + '\',this.value)">' +
      (ed ? '<button class="cm-brv" onclick="cmBrandRevert(\'' + c.id + '\',\'' + k + '\')">cancel</button>' : '') + '</div>';
  }
  // v1.4.6 — inline colours: the page CSS strips the sheet's fills.
  var BST_BASE = 'display:inline-block;font-style:normal;font-size:11px;font-weight:600;padding:2px 9px;border-radius:10px;white-space:nowrap;';
  var BST_STYLE = {
    gn: BST_BASE + 'background:#E6F2EC !important;color:#1F7A5C !important', am: BST_BASE + 'background:#FBF3DF !important;color:#6F5722 !important',
    bl: BST_BASE + 'background:#EEF2FF !important;color:#3F57B0 !important', rd: BST_BASE + 'background:#FBEAE7 !important;color:#C0392B !important',
    gy: BST_BASE + 'background:#F1EDE2 !important;color:#6B7280 !important'
  };
  var SW_NONE = 'background:repeating-linear-gradient(45deg,#f1ede2 0 4px,#fff 4px 8px) !important';
  function renderBrand() {
    var counts = countByStatus();
    var h = '';
    h += listHeader();   // v1.4.31
    h += '<div class="cm-tb ix-tabs-l1">';
    h += pill('all', 'All ' + CUSTOMERS.length, false, 'on');
    h += pill('active', 'Active ' + counts.active, false, 'gn');
    h += pill('prospect', 'Prospect ' + counts.prospect, false, 'bl');
    h += pill('paused', 'Paused ' + counts.paused, false, 'am');
    h += pill('inactive', 'Inactive ' + counts.inactive, false, 'rd');
    h += pill('brand', 'Brand colours', true, '');
    h += pill('sites', 'Website pictures', false, '');   // v1.4.23
    h += '<div class="cm-sp"></div>';
    h += '<input class="cm-sr" type="text" placeholder="Search\u2026" value="' + esc(SEARCH) + '" oninput="cmSearch(this.value)">';
    h += '</div>';

    var have = CUSTOMERS.filter(function (c) { return c['brand-color-main']; }).length;
    var none = CUSTOMERS.filter(function (c) { return !c['brand-color-main'] && /^not found/i.test(c['brand-color-evidence'] || ''); }).length;
    var noSite = CUSTOMERS.filter(function (c) { return !bSite(c); }).length;
    var todo = bTargets().length;
    var running = BRUN && BRUN.running;
    h += '<div class="cm-brow"><div class="cm-bsum"><b>' + have + '</b> with colours \u00b7 <b>' + none + '</b> not found \u00b7 <b>' + todo + '</b> to run' +
         (noSite ? ' \u00b7 ' + noSite + ' with no website' : '') + '</div><div class="cm-sp"></div>';
    if (running) h += '<button class="ix-btn ix-btn--danger cm-bstop" onclick="cmBrandStop()">Stop</button>';
    else if (!CFG.brandUrl) h += '<span class="cm-bsum" style="color:#c0392b">Not configured: TA_CONFIG.extractClientUrl</span>';
    else if (!CFG.updateUrl) h += '<span class="cm-bsum" style="color:#c0392b">Not configured: TA_CONFIG.makeUpdateCustomer</span>';
    else h += '<button class="ix-btn ix-btn--primary cm-bgo" onclick="cmBrandRun()"' + (todo ? '' : ' disabled') + '>' + (todo ? 'Find brand colours for ' + todo + ' client' + (todo === 1 ? '' : 's') : 'Nothing left to run') + '</button>';
    h += '</div>';

    if (BRUN) {
      var pct = BRUN.total ? Math.round(BRUN.done / BRUN.total * 100) : 100;
      h += '<div class="cm-bprog"><div class="t"><b>' + (running ? 'Finding brand colours' : (BRUN.stopped ? 'Stopped' : 'Finished')) + '</b>' +
           '<span>' + BRUN.done + ' of ' + BRUN.total + '</span><span>' + BRUN.found + ' found</span><span>' + BRUN.none + ' not found</span>' +
           (BRUN.err ? '<span style="color:#c0392b">' + BRUN.err + ' error' + (BRUN.err === 1 ? '' : 's') + '</span>' : '') + '</div>' +
           '<div class="bar" style="height:6px;border-radius:3px;background:#E3E9FF !important;margin-top:8px;overflow:hidden"><i style="display:block;height:100%;background:#5B7FFF !important;border-radius:3px;width:' + pct + '%"></i></div>' +
           (running ? '<div class="w">Keep this tab open until it finishes.</div>' : '') + '</div>';
    }

    var vis = CUSTOMERS.filter(function (c) { return !SEARCH || c.name.toLowerCase().indexOf(SEARCH.toLowerCase()) > -1; })
      .sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    h += '<div class="cm-tw"><table class="cm-tbl"><thead><tr>';
    h += '<th class="cm-th" style="width:220px">Client name</th><th class="cm-th" style="width:150px">Main</th><th class="cm-th" style="width:150px">Accent</th><th class="cm-th">Evidence</th><th class="cm-th" style="width:110px">Status</th>';
    h += '</tr></thead><tbody>';
    if (!vis.length) h += '<tr class="cm-er"><td colspan="5">No clients match</td></tr>';
    vis.forEach(function (c) {
      var st = bStatus(c);
      var ev = c._bstate === 'error' ? (c._berr || '') : (c['brand-color-evidence'] || (bSite(c) ? '' : 'No website on the customer.'));
      h += '<tr><td><div class="cm-cn" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="' + esc(c.name) + '">' + esc(c.name) + '</div></td>';
      h += '<td>' + bHexCell(c, 'main') + '</td><td>' + bHexCell(c, 'accent') + '</td>';
      h += '<td class="cm-bev" title="' + esc(ev) + '">' + esc(ev) + '</td>';
      h += '<td><i class="cm-bst ' + st[0] + '" style="' + BST_STYLE[st[0]] + '"' + (c._berr ? ' title="' + esc(c._berr) + '"' : '') + '>' + st[1] + '</i></td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div id="cm-bsave">' + bSaveBar() + '</div>';
    mount.innerHTML = h;
  }
  function bEditCount() {
    return Object.keys(BEDIT).filter(function (id) {
      var e = BEDIT[id];
      return Object.keys(e).length && Object.keys(e).every(function (k) { return !e[k] || /^#[0-9A-F]{6}$/i.test(e[k]); });
    }).length;
  }
  function bSaveBar() {
    if (BSAVE) return '<div class="cm-bsave"><span class="n">Saving ' + BSAVE.done + ' of ' + BSAVE.total + '\u2026</span></div>';
    var n = bEditCount();
    if (!Object.keys(BEDIT).length) return '';
    return '<div class="cm-bsave"><span class="n">' + n + ' client' + (n === 1 ? '' : 's') + ' changed</span>' +
      '<button class="cx" onclick="cmBrandCancel()">Cancel</button>' +
      '<button class="ix-btn ix-btn--primary cm-bgo" onclick="cmBrandSave()"' + (n ? '' : ' disabled') + '>Save</button></div>';
  }

  // Scenario 114 write, checked against the echo (TOAST-TRUTH).
  function brand114(c, main, accent, evidence, publish) {   // v1.4.8: publish optional, default true
    var fd = { brandColorEvidence: evidence };
    if (main) fd.brandColorMain = main;
    if (accent) fd.brandColorAccent = accent;
    var payload = { action: 'update', titleSlug: CFG.titleSlug, taItemId: CFG.taItemId, publisherId: PUBLISHER_ID,
                    customerId: c.id, publish: publish !== false, fieldData: fd, source: 'client-manager-v' + CM_VERSION + ' brand-colours' };
    return fetch(CFG.updateUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('Scenario 114 answered HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) throw new Error('Save was not confirmed. Check Make execution history.');
        var e = j.fieldData || {};
        if (String(e['brand-color-evidence'] || '') !== evidence) throw new Error('Webflow did not keep the evidence. Is Scenario 114 v1.2 imported?');
        if (main && String(e['brand-color-main'] || '').toUpperCase() !== main) throw new Error('Webflow did not keep the main colour.');
        if (accent && String(e['brand-color-accent'] || '').toUpperCase() !== accent) throw new Error('Webflow did not keep the accent colour.');
      });
  }
  function bBeforeUnload(e) { if (BRUN && BRUN.running) { e.preventDefault(); e.returnValue = ''; return ''; } }

  window.cmBrandRun = function () {
    if (BRUN && BRUN.running) return;
    var list = bTargets();
    if (!list.length) return;
    BRUN = { running: true, stopped: false, total: list.length, done: 0, found: 0, none: 0, err: 0, queue: list.slice(), live: 0 };
    window.addEventListener('beforeunload', bBeforeUnload);
    for (var i = 0; i < 2; i++) bNext();
    render();
  };
  window.cmBrandStop = function () { if (!BRUN) return; BRUN.running = false; BRUN.stopped = true; render(); };
  function bNext() {
    if (!BRUN || !BRUN.running) return bMaybeEnd();
    var c = BRUN.queue.shift();
    if (!c) return bMaybeEnd();
    BRUN.live++;
    c._bstate = 'working'; c._berr = '';
    if (VIEW === 'brand' && !MODAL) render();
    fetch(CFG.brandUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ url: bSite(c), logoUrl: c['logo-link'] || '', name: c.name }) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'Worker answered HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'The colour Worker did not answer.');
        var main = normHexCM(j.main), accent = normHexCM(j.accent);
        var found = !!(j.found && main);
        var ev = found ? String(j.evidence || 'Found on the website.') : 'Not found: ' + String(j.evidence || 'no clear brand colour.');
        ev = ev.slice(0, 300);
        return brand114(c, found ? main : '', found ? accent : '', ev).then(function () {
          if (found) { c['brand-color-main'] = main; if (accent) c['brand-color-accent'] = accent; BRUN.found++; }
          else BRUN.none++;
          c['brand-color-evidence'] = ev; c._bstate = '';
        });
      })
      .catch(function (e) { c._bstate = 'error'; c._berr = (e && e.message) || 'Failed'; BRUN.err++; console.warn('[CLIENT MGR] brand colours failed for', c.name, e); })
      .finally(function () { BRUN.done++; BRUN.live--; if (VIEW === 'brand' && !MODAL) render(); bNext(); });
  }
  function bMaybeEnd() {
    if (!BRUN || BRUN.live > 0) return;
    if (BRUN.running && BRUN.queue.length) return;
    BRUN.running = false;
    window.removeEventListener('beforeunload', bBeforeUnload);
    CUSTOMERS.forEach(function (c) { if (c._bstate === 'working') c._bstate = ''; });
    if (VIEW === 'brand' && !MODAL) render();
  }

  window.cmBrandEdit = function (id, k, v) {
    var c = CUSTOMERS.find(function (x) { return x.id === id; }); if (!c) return;
    v = String(v || '').trim().toUpperCase(); if (v && v.charAt(0) !== '#') v = '#' + v;
    BEDIT[id] = BEDIT[id] || {};
    if (v === (c['brand-color-' + k] || '')) delete BEDIT[id][k]; else BEDIT[id][k] = v;
    if (!Object.keys(BEDIT[id]).length) delete BEDIT[id];
    render();
  };
  window.cmBrandRevert = function (id, k) { if (BEDIT[id]) { delete BEDIT[id][k]; if (!Object.keys(BEDIT[id]).length) delete BEDIT[id]; } render(); };
  window.cmBrandCancel = function () { BEDIT = {}; render(); };
  window.cmBrandSave = function () {
    var ids = Object.keys(BEDIT).filter(function (id) {
      var e = BEDIT[id]; return Object.keys(e).every(function (k) { return !e[k] || /^#[0-9A-F]{6}$/i.test(e[k]); });
    });
    if (!ids.length) return;
    var day = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    BSAVE = { total: ids.length, done: 0, failed: [] };
    render();
    var chain = Promise.resolve();
    ids.forEach(function (id) {
      chain = chain.then(function () {
        var c = CUSTOMERS.find(function (x) { return x.id === id; }), e = BEDIT[id];
        var main = Object.prototype.hasOwnProperty.call(e, 'main') ? e.main : c['brand-color-main'];
        var accent = Object.prototype.hasOwnProperty.call(e, 'accent') ? e.accent : c['brand-color-accent'];
        return brand114(c, main, accent, 'Set by hand, ' + day + '.')
          .then(function () { c['brand-color-main'] = main || c['brand-color-main']; c['brand-color-accent'] = accent || c['brand-color-accent'];
                              c['brand-color-evidence'] = 'Set by hand, ' + day + '.'; delete BEDIT[id]; })
          .catch(function (err) { BSAVE.failed.push(c.name + ': ' + ((err && err.message) || 'failed')); })
          .finally(function () { BSAVE.done++; var el = document.getElementById('cm-bsave'); if (el) el.innerHTML = bSaveBar(); });
      });
    });
    chain.then(function () {
      var failed = BSAVE.failed; BSAVE = null; render();
      if (failed.length) { console.warn('[CLIENT MGR] brand colour saves failed:', failed); alertNotSaved(failed); }
    });
  };
  function alertNotSaved(failed) {
    var el = document.getElementById('cm-bsave');
    if (el) el.insertAdjacentHTML('afterbegin', '<div class="cm-bsave" style="justify-content:flex-start;color:#c0392b;font-size:12.5px">Not saved: ' + esc(failed.join(' \u00b7 ')) + '</div>');
  }

  function pill(key, label, active, cls) {
    // v1.1.3: shared channel-tab button so Clients' Row 2 matches
    // Studio. The old .cm-fp status colours are intentionally
    // dropped - active is marked by the blue underline instead.
    return '<button class="ix-btn ix-btn--tab' + (active ? ' is-active' : '') + '"' +
           (active ? ' data-active="true"' : '') +
           ' onclick="cmSetFilter(\'' + key + '\')">' + label + '</button>';
  }

  function sortTh(col, label, w) {
    var isSorted = SORT_COL === col;
    var arrow = isSorted ? (SORT_DIR === 1 ? '\u25B2' : '\u25BC') : '\u25B2';
    var cls = isSorted ? ' cm-so' : '';
    var style = w ? ' style="width:' + w + '"' : '';
    return '<th class="cm-th' + cls + '"' + style + ' onclick="cmSort(\'' + col + '\')">' + label + ' <span class="cm-ar">' + arrow + '</span></th>';
  }

  function countByStatus() {
    var r = { active: 0, prospect: 0, paused: 0, inactive: 0 };
    CUSTOMERS.forEach(function (c) {
      var st = (c['client-status'] || '').toLowerCase();
      if (r[st] !== undefined) r[st]++;
    });
    return r;
  }

  // ── Modal rendering ──
  function renderModal() {
    var M = MODAL;
    var isAdd = M.mode === 'add';
    if (!isAdd) { renderRecord(); return; }   // v1.4.0: the client page
    var fc = 0;
    var dc = 0;
    ALL_FIELDS.forEach(function (f) {
      var v = M.edit[f.s];
      if (v !== '' && v !== false && v !== undefined && v !== null) fc++;
    });
    dc = dirtyCount();   // v1.2.4: staged approvals count too
    var pct = Math.round(fc / TOTAL_FIELDS * 100);
    var ini = isAdd ? '+' : initials(M.edit.name || '??');
    var nameDisplay = isAdd ? 'New Client' : esc(M.edit.name || 'Unnamed');
    var subLine = isAdd ? 'Fill in required fields to create' : esc((M.edit['customer-type'] || '') + ' \u00B7 ' + (M.edit['client-status'] || '') + ' \u00B7 ' + fc + '/' + TOTAL_FIELDS + ' (' + pct + '%)');

    // v1.3.0 — a surface on the tab. Back above the header (UX-016),
    // eyebrow + title (UX-017), version behind ⓘ.
    var h = '<div class="cm-rec ix-own">';
    h += '<button type="button" class="cm-back" onclick="cmCloseModal()">\u2190 All clients</button>';
    h += '<div class="cm-rh"><div class="cm-rh-l">';
    h += '<span class="cm-eyebrow">' + (isAdd ? 'Clients \u00B7 New client' : 'Clients \u00B7 Client record') + '</span>';   // HC-P-CM130-1
    h += '<h1 class="cm-rh-n">' + nameDisplay + '</h1>';
    h += '<div class="cm-mh-s">' + subLine + '</div>';
    h += '</div><div class="cm-rh-r">' + infoBadge() + '</div></div>';

    // ── v1.0.12: AI URL scrape bar (Add mode only) ──
    if (isAdd && CFG.extractClientUrl) {
      var scrapeState = M.scrapeState || 'idle';  // idle | loading | done | error
      h += '<div class="cm-scrape">';
      h += '<div class="cm-scrape-row">';
      h += '<span class="cm-scrape-ic">\u2728</span>';
      h += '<input type="url" class="cm-scrape-in" id="cm-scrape-url" placeholder="Paste the client\'s website URL to auto-fill\u2026" ' +
           'value="' + esc(M.scrapeUrl || '') + '"' + (scrapeState === 'loading' ? ' disabled' : '') +
           ' onkeydown="if(event.key===\'Enter\'){event.preventDefault();cmScrapeClient();}">';
      h += '<button class="cm-scrape-btn"' + (scrapeState === 'loading' ? ' disabled' : '') +
           ' onclick="cmScrapeClient()">' +
           (scrapeState === 'loading' ? '<span class="cm-spin"></span> Reading\u2026' : 'Auto-fill') + '</button>';
      h += '</div>';
      if (scrapeState === 'error' && M.scrapeError) {
        h += '<div class="cm-scrape-msg cm-scrape-err">' + esc(M.scrapeError) + '</div>';
      } else if (scrapeState === 'done') {
        h += '<div class="cm-scrape-msg cm-scrape-ok">Fields filled below \u2014 review the gold-bordered fields, edit anything, then Create Client.</div>';
      } else {
        h += '<div class="cm-scrape-msg cm-scrape-hint">We\u2019ll read the page and fill what we find. Nothing is saved until you click Create.</div>';
      }
      // Logo candidate picker — v1.0.18: picking a candidate now uploads it
      // to Uploadcare immediately (client-side, via uploadcare.fileFrom),
      // trims it to content, and offers a square crop variant — all before
      // Create Client is ever clicked. logo-link holds a live ucarecdn.com
      // URL by the time you submit, not the original site's raw image URL.
      if (M.scrapeImages && M.scrapeImages.length) {
        var lu = M.logoUpload;
        h += '<div class="cm-logo-pick"><div class="cm-logo-pick-lbl">Pick a logo (uploads to ULC, trims to content):</div><div class="cm-logo-strip">';
        M.scrapeImages.forEach(function (src, i) {
          var isPicked = M.logoPickedIndex === i;
          var sel = (isPicked && lu && lu.state === 'done') ? ' cm-logo-sel' : '';
          var busy = (isPicked && lu && lu.state === 'uploading');
          var errored = (isPicked && lu && lu.state === 'error');
          h += '<button class="cm-logo-thumb' + sel + (busy ? ' cm-logo-busy' : '') + (errored ? ' cm-logo-err' : '') +
               '" title="' + esc(src) + (errored ? ' — click to retry' : '') + '" onclick="cmPickLogo(' + i + ')">' +
               '<img src="' + esc(src) + '" alt="logo candidate ' + (i + 1) + '" loading="lazy" ' +
               'onerror="this.closest(\'.cm-logo-thumb\').style.display=\'none\'">' +
               (busy ? '<span class="cm-logo-spin">\u2026</span>' : '') +
               (errored ? '<span class="cm-logo-x">!</span>' : '') +
               '</button>';
        });
        h += '</div>';
        if (lu && lu.state === 'error') {
          h += '<div class="cm-logo-errmsg">Upload failed: ' + esc(lu.error || 'unknown error') + ' \u2014 click the thumbnail to retry.</div>';
        }
        if (lu && lu.state === 'done') {
          h += '<div class="cm-logo-variants"><div class="cm-logo-pick-lbl">Use:</div>';
          h += '<button class="cm-logo-vbtn' + (lu.selected === 'trim' ? ' cm-logo-vsel' : '') + '" onclick="cmSelectLogoVariant(\'trim\')">' +
               '<img src="' + esc(lu.variants.trim) + '" alt="trimmed logo"><span>Trimmed</span></button>';
          h += '<button class="cm-logo-vbtn' + (lu.selected === 'square' ? ' cm-logo-vsel' : '') + '" onclick="cmSelectLogoVariant(\'square\')">' +
               '<img src="' + esc(lu.variants.square) + '" alt="square logo"><span>Square</span></button>';
          h += '</div>';
        }
        h += '</div>';
      }
      h += '</div>';
    }

    // v1.4.8: brand colours card, under the website read.
    if (isAdd && CFG.brandUrl && M.createState !== 'done') h += brandCardHtml();

    // v1.0.16: Create success card — replaces the form body once Make
    // confirms. Modal stays mounted; user dismisses with Done.
    if (isAdd && M.createState === 'done') {
      h += '<div class="cm-mb"><div class="cm-success">';
      h += '<div class="cm-success-ic">\u2713</div>';
      h += '<div class="cm-success-t">Client Successfully Added</div>';
      h += '<div class="cm-success-s">' + esc(M.createName || M.edit.name || 'New client') + ' was created' + (M.createPublished ? ' and published' : '') + '.</div>';
      if (M.brandSaveErr) h += '<div class="cm-success-s" style="color:#c0392b">Not everything was saved: ' + esc(M.brandSaveErr) + ' Open the client to set it.</div>';   // v1.4.8, v1.4.10
      else if (M.brandSaved) h += '<div class="cm-success-s">Brand colours saved.</div>';
      h += '<button class="cm-success-btn" onclick="cmCloseModal()">Done</button>';
      h += '</div></div>';
      h += '</div>';
      mount.innerHTML = h;
      return;
    }

    // Modal body
    h += '<div class="cm-mb">';

    // v1.0.16: inline create error (modal stays; user can retry)
    if (isAdd && M.createState === 'error' && M.createError) {
      h += '<div class="cm-create-err">' + esc(M.createError) + '</div>';
    }

    GROUPS.forEach(function (g) {
      if (isAdd && g.id === 'brand') return;   // v1.4.12: on Add the Brand kit card is the one place
      var gf = g.fields.length;
      var gfilled = g.fields.filter(function (f) {
        var v = M.edit[f.s]; return v !== '' && v !== false && v !== undefined && v !== null;
      }).length;

      // v1.1.0: drawer groups render collapsed (System & auto-managed)
      if (g.drawer) {
        h += '<details class="cm-drawer"><summary class="cm-drawer-s">' + g.label +
             ' <span class="cm-gh-c">' + gfilled + '/' + gf + '</span></summary>';
      } else {
        h += '<div class="cm-gp"><div class="cm-gh">';
        h += '<span class="cm-gh-t">' + g.label + '</span>';
        h += '<span class="cm-gh-c">' + gfilled + '/' + gf + '</span></div>';
      }
      h += '<div class="cm-gr">';

      g.fields.forEach(function (f) { h += renderField(f, isAdd); });   // v1.4.0: one field renderer
      h += g.drawer ? '</div></details>' : '</div></div>';
    });

    h += '</div>';

    // v1.3.0 — the canonical sticky save bar (title-admin-page-design .asm-save-bar).
    var rb;   // v1.4.37: the one save rail
    if (isAdd) {
      var creating = M.createState === 'creating' || M.createState === 'colours';   // v1.4.8
      rb = ['<button type="button" class="ix-sr-btn ix-sr-btn--save cm-mf-sv"' + ((dc === 0 || creating) ? ' disabled' : '') + ' onclick="cmDoCreate()">' +
           (creating ? '<span class="cm-spin"></span> ' + (M.createState === 'colours' ? 'Saving colours\u2026' : 'Adding\u2026') : 'Create Client') + '</button>'];
    } else {
      rb = ['<button type="button" class="ix-sr-btn ix-sr-btn--ghost cm-mf-pub"' + (dc === 0 ? ' disabled' : '') + ' onclick="cmDoSave(true)">Save &amp; Publish</button>',
            '<button type="button" class="ix-sr-btn ix-sr-btn--save cm-mf-sv"' + (dc === 0 ? ' disabled' : '') + ' onclick="cmDoSave(false)">Save</button>'];
    }
    h += cmRail(dc, '<span class="cm-mf-i">' + fc + ' of ' + TOTAL_FIELDS + ' fields filled</span> \u00b7 ', rb);

    h += '</div>';
    mount.innerHTML = h;
  }


  // v1.4.0 — one field, read or edit; used by the Add form and the Account tab.
  function renderField(f, isAdd) {
    var M = MODAL, h = '';
        var spanClass = ' cm-w' + (f.w || 6);
        if (isCurAd(f)) { h += renderCurrentAd(f, spanClass, isAdd); return h; }   // v1.2.4
        var val = M.edit[f.s];
        var origVal = M.orig[f.s];
        // v1.2.3 — a switch has TWO states, on and off. Treating false as
        // "no value" rendered an OFF switch as an em-dash, which reads as
        // "not set" and invented a third state Webflow does not have.
        var hasVal = (f.t === 'switch')
          ? true
          : (val !== '' && val !== false && val !== undefined && val !== null);
        var isDirty = val !== origVal;
        // In Add mode, all editable fields start open
        var isEditing = isAdd ? true : (M.editing[f.s] || false);
        var dot = hasVal ? 'cm-gi-ok' : 'cm-gi-mt';

        // Readonly fields — no pencil, no editing (even in Add mode for slug)
        if (f.t === 'readonly') {
          h += '<div class="cm-gi' + spanClass + '">';
          h += '<div class="cm-gi-d ' + dot + '"></div>';
          h += '<span class="cm-gi-l">' + f.l + '</span>';
          h += '<div class="cm-gi-v">' + (hasVal ? esc(String((f.src && refName(f.src, val)) || val)) : '<span class="cm-empty">—</span>') + '</div>';   // v1.2.4: names for references
          h += '<div class="cm-gi-act"><span class="cm-lock">&#x1F512;</span></div>';
          h += '</div>';
          return h;
        }

        // Auto-filled fields — read-only, derived from another field
        if (f.t === 'auto') {
          var sourceVal = M.edit[f.from] || '';
          var autoVal = '';
          if (sourceVal && f.from === 'major-category') {
            var major = REF_DATA.majors.find(function (m) { return m.id === sourceVal; });
            autoVal = major ? major[f.prop] || '' : '';
          }
          M.edit[f.s] = autoVal;
          var autoHas = autoVal !== '';
          h += '<div class="cm-gi' + spanClass + (autoVal !== origVal ? ' cm-dirty' : '') + '">';
          h += '<div class="cm-gi-d ' + (autoHas ? 'cm-gi-ok' : 'cm-gi-mt') + '"></div>';
          h += '<span class="cm-gi-l">' + f.l + '</span>';
          h += '<div class="cm-gi-v">' + (autoHas ? esc(autoVal) : '<span class="cm-empty">auto-filled</span>') + '</div>';
          h += '<div class="cm-gi-act"><span class="cm-lock-auto">auto</span></div>';
          h += '</div>';
          return h;
        }

        h += '<div class="cm-gi' + spanClass + (isDirty ? ' cm-dirty' : '') + '" data-cm-field="' + esc(f.s) + '">';
        h += '<div class="cm-gi-d ' + dot + '"></div>';
        h += '<span class="cm-gi-l">' + f.l + '</span>';

        if (isEditing) {
          h += '<div class="cm-gi-e">';

          if (f.t === 'upload') {
            // Uploadcare widget button
            h += '<div class="cm-upload-wrap">';
            if (hasVal) {
              h += '<span class="cm-upload-val">' + truncUrl(val) + '</span>';
              h += '<button class="cm-upload-clear" onclick="cmSetVal(\'' + esc(f.s) + '\',\'\')">x</button>';
            }
            h += '<button class="cm-upload-btn" onclick="cmUploadcare(\'' + esc(f.s) + '\')">Upload</button>';
            h += '</div>';

          } else if (f.t === 'ref-select') {
            // Dropdown from reference data — src:'majors' is affected by the
            // same DOM cap as Minor, so show a loading state while the live
            // full-tree fetch (ensureLiveCategories) is in flight.
            var refList = REF_DATA[f.src] || [];
            var majorLoading = f.src === 'majors' && CATEGORIES_LOADING;
            h += '<select class="cm-esel" onchange="cmSetVal(\'' + esc(f.s) + '\',this.value)"' + (majorLoading ? ' disabled' : '') + '>';
            if (majorLoading) {
              h += '<option value="">Loading…</option>';
            } else {
              h += '<option value="">-- select --</option>';
              refList.forEach(function (item) {
                h += '<option value="' + esc(item.id) + '"' + (val === item.id ? ' selected' : '') + '>' + esc(item.name) + '</option>';
              });
            }
            h += '</select>';

          } else if (f.t === 'ref-cascade') {
            // Sub-dropdown filtered by parent field value
            var parentVal = M.edit[f.parentField] || '';
            var isLoadingSubs = CATEGORIES_LOADING;
            var filteredList = parentVal ? subsForMajor(parentVal) : [];
            h += '<select class="cm-esel" onchange="cmSetVal(\'' + esc(f.s) + '\',this.value)"' + (!parentVal || isLoadingSubs ? ' disabled' : '') + '>';
            if (isLoadingSubs) {
              h += '<option value="">Loading…</option>';
            } else if (!parentVal) {
              h += '<option value="">Select major first</option>';
            } else if (!filteredList.length) {
              h += '<option value="">No subcategories</option>';
            } else {
              h += '<option value="">-- select --</option>';
              filteredList.forEach(function (item) {
                h += '<option value="' + esc(item.id) + '"' + (val === item.id ? ' selected' : '') + '>' + esc(item.name) + '</option>';
              });
            }
            h += '</select>';

          } else if (f.t === 'option') {
            // v1.2.4 — Webflow's own choices (customerOptions), by name. A stored
            // value Webflow no longer offers stays listed so it is not lost.
            var ol = optList(f.s);
            if (!ol) {
              h += '<select class="cm-esel" disabled><option>' + (OPTS_ERROR ? 'Choices unavailable' : 'Loading\u2026') + '</option></select>';
            } else {
              h += '<select class="cm-esel" onchange="cmSetVal(\'' + esc(f.s) + '\',this.value)">';
              h += '<option value="">-- select --</option>';
              var seen = false;
              ol.forEach(function (o) {
                var on = String(val).trim().toLowerCase() === String(o.name).trim().toLowerCase();
                if (on) seen = true;
                h += '<option value="' + esc(o.name) + '"' + (on ? ' selected' : '') + '>' + esc(o.name) + '</option>';
              });
              if (val && !seen) h += '<option value="' + esc(val) + '" selected>' + esc(val) + ' (not a Webflow choice)</option>';
              h += '</select>';
            }
          } else if (f.t === 'switch') {
            // v1.2.3 — two explicit buttons. The bare checkbox gave no way
            // to tell OFF from "never set", and clicking it off looked like
            // nothing happened because the row then rendered as empty.
            var swOn  = (val === true || val === 'true' || val === '1');
            h += '<div class="cm-esw2" role="group">';
            h += '<button type="button" class="cm-esw2-b' + (swOn ? '' : ' is-sel') + '" onclick="cmSetVal(\'' + esc(f.s) + '\',false)">Off</button>';
            h += '<button type="button" class="cm-esw2-b' + (swOn ? ' is-sel' : '') + '" onclick="cmSetVal(\'' + esc(f.s) + '\',true)">On</button>';
            h += '</div>';
          } else if (f.t === 'textarea') {
            h += '<textarea class="cm-ei" rows="2" oninput="cmSetVal(\'' + esc(f.s) + '\',this.value,true)">' + esc(val) + '</textarea>';
          } else {
            var ph = f.t === 'link' ? 'https://...' : f.t === 'email' ? 'email@...' : f.t === 'phone' ? '(201) 555-...' : 'Enter value...';
            h += '<input class="cm-ei" type="text" value="' + esc(val) + '" placeholder="' + ph + '" oninput="cmSetVal(\'' + esc(f.s) + '\',this.value,true)">';
          }
          h += '</div>';
          h += '<div class="cm-gi-act">';
          if (isDirty) h += '<button class="cm-cancel-lk" onclick="cmRevertField(\'' + esc(f.s) + '\')">cancel</button>';
          h += '<button class="cm-pen" onclick="cmToggleEdit(\'' + esc(f.s) + '\')" title="Close">' + penSvg('#1a3a3a') + '</button>';
          h += '</div>';
        } else {
          if (hasVal) {
            h += '<div class="cm-gi-v">';
            if (f.t === 'switch') {
              h += (val === true || val === 'true' || val === '1') ? 'On' : 'Off';
            } else if (f.t === 'ref-select' || f.t === 'ref-cascade') {
              // Show name instead of ID
              var displayName = refName(f.src, val);
              h += esc(displayName || val);
            } else if ((f.t === 'link' || f.t === 'email') && val) {
              h += '<a href="' + esc(val) + '" target="_blank" onclick="event.stopPropagation()">' + truncUrl(val) + '</a>';
            } else if (f.t === 'upload' && val) {
              h += '<span class="cm-img-tag">' + truncUrl(val) + '</span>';
            } else if (f.t === 'image' && val) {
              h += '<span class="cm-img-tag">' + esc(val) + '</span>';
            } else {
              h += esc(String(val));
            }
            h += '</div>';
          } else {
            h += '<div class="cm-gi-v cm-empty">empty</div>';
          }
          h += '<div class="cm-gi-act"><button class="cm-pen" onclick="cmToggleEdit(\'' + esc(f.s) + '\')" title="Edit">' + penSvg('#8a8a7a') + '</button></div>';
        }
        h += '</div>';
    return h;
  }

  // v1.4.31 — the list's title row: the shared one when the page has ix-header v1.1, else the old row.
  function listHeader() {
    if (window.IxHeader && IxHeader.titleRow) {
      try {
        return IxHeader.titleRow({ title: 'Clients',
          info: { file: 'client-manager-v' + CM_VERSION + '.js', version: CM_VERSION, title: 'Clients',
            blurb: 'Every client of this title, read from the page. Open one for its record: Creative (current ads, proofs, print ads, pieces, brand kit), People, Commitments, History, Account. Saves go to Scenario 114; jobs, proof sheets, the area line and click targets to ix-sales.',
            scenarios: [{ name: '114 \u00b7 updateCustomer', note: 'client fields' }, { name: '111 \u00b7 createEditCustomer', note: 'Add Client' },
                        { name: 'G \u00b7 approveAd', note: 'ad approvals' }, { name: 'ix-sales', note: '/jobs, /sheets, /kit' }],
            companions: 'ix-header, ix-info, ix-print-ads, ix-pieces' },
          status: CUSTOMERS.length + ' client' + (CUSTOMERS.length === 1 ? '' : 's'),
          actions: ['<button type="button" class="ix-btn ix-btn--primary" onclick="cmAddClient()">+ Add Client</button>'],
          refresh: false });
      } catch (e) { console.warn('[CLIENT MGR] title row failed', e); }
    }
    var add = '<button class="cm-add-btn" onclick="cmAddClient()">+ Add Client</button>';
    return (window.IxHeader && IxHeader.render)
      ? IxHeader.render({ icon: '&#x1F465;', title: 'Clients', actions: [add] })
      : '<div class="ix-hdr"><div class="ix-hdr-left"><div class="ix-hdr-icon">&#x1F465;</div><div><h3>Clients</h3></div></div><div class="ix-hdr-right">' + add + '</div></div>';
  }

  // v1.3.0 — the ⓘ badge (ix-info) carries the version; nothing if the page lacks it.
  function infoBadge() {
    if (!(window.IxInfo && IxInfo.badge)) return '';
    try {
      return IxInfo.badge({ file: 'client-manager-v' + CM_VERSION + '.js', version: CM_VERSION, title: 'Client record',
        blurb: 'One client\u2019s record. Changes are gold until Save. Current ads come from the Data Worker (/customer-ads); approvals are written by Scenario G, everything else by Scenario 114.',
        scenarios: [{ name: '114 \u00b7 updateCustomer', note: 'fields, option ids, current-ad pointers' },
                    { name: 'G \u00b7 approveAd', note: 'ad approvals' },
                    { name: '111 \u00b7 createEditCustomer', note: 'Add Client create' },                                  // v1.4.8
                    { name: 'extract-client Worker', note: 'Auto-fill (website read) and /brand-colours' }] });
    } catch (e) { return ''; }
  }

  function penSvg(color) {
    return '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="' + (color || 'currentColor') + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 1.5l3 3-9 9H2.5v-3z"/><path d="M9.5 3.5l3 3"/></svg>';
  }

  // ── Global actions (attached to window for onclick) ──
  window.cmSetFilter = function (f) {
    VIEW = 'list'; FILTER = f;                          // v1.4.24: the row holds list views only
    render();
  };
  var _searchTimer = null;
  window.cmSearch = function (v) {
    SEARCH = v;
    clearTimeout(_searchTimer);
    _searchTimer = setTimeout(function () {
      var el = mount.querySelector('.cm-sr');
      var pos = el ? el.selectionStart : 0;
      render();
      var newEl = mount.querySelector('.cm-sr');
      if (newEl) { newEl.focus(); newEl.setSelectionRange(pos, pos); }
    }, 150);
  };
  window.cmToggleMod = function () { MOD_INCOMPLETE = !MOD_INCOMPLETE; render(); };
  window.cmSort = function (col) {
    if (SORT_COL === col) SORT_DIR = -SORT_DIR;
    else { SORT_COL = col; SORT_DIR = 1; }
    render();
  };
  window.cmToggleSel = function (id) { SELECTED[id] = !SELECTED[id]; render(); };
  window.cmToggleAll = function () {
    var vis = getVisible();
    var allOn = vis.every(function (c) { return SELECTED[c.id]; });
    vis.forEach(function (c) { SELECTED[c.id] = !allOn; });
    render();
  };
  window.cmClearSel = function () { SELECTED = {}; render(); };

  // Edit modal
  window.cmEdit = function (id) {
    var c = CUSTOMERS.find(function (x) { return x.id === id; });
    if (!c) return;
    var orig = {};
    var edit = {};
    ALL_FIELDS.forEach(function (f) { orig[f.s] = c[f.s]; edit[f.s] = c[f.s]; });
    MODAL = { mode: 'edit', custId: id, orig: orig, edit: edit, editing: {}, approve: {}, ads: { state: 'loading' } };
    render();
    ensureLiveCategories();
    loadCustomerAds(id);   // v1.2.4: versions, current ads and Webflow's option choices
    MODAL.tab = 'overview'; MODAL.groupOpen = {};
    loadSales(id);         // v1.4.0: commitments from ix-sales
    openedRecord(id);      // v1.3.0
  };

  // Add modal
  window.cmAddClient = function () {
    var orig = {};
    var edit = {};
    ALL_FIELDS.forEach(function (f) {
      var def = f.t === 'switch' ? false : '';
      orig[f.s] = def;
      edit[f.s] = def;
    });
    // Pre-fill publisher and titles-admin
    edit['publisher'] = PUBLISHER_NAME;
    orig['publisher'] = PUBLISHER_NAME;
    edit['titles-admin'] = TA_NAME;
    orig['titles-admin'] = TA_NAME;
    MODAL = { mode: 'add', custId: 'new-' + Date.now(), orig: orig, edit: edit, editing: {}, approve: {}, ads: null, brand: brandNew() };   // v1.4.8: brand
    render();
    ensureLiveCategories();
    if (!OPTS && !OPTS_LOADING) loadCustomerAds(null);   // v1.2.4: option choices only
    openedRecord(null);    // v1.3.0
  };

  // v1.3.0 — back to the list, asking first if anything is unsaved.
  window.cmCloseModal = function () {
    var n = dirtyCount();
    if (n > 0 && !(MODAL && MODAL.createState === 'done') &&
        !window.confirm('Leave this client without saving? ' + n + ' unsaved change' + (n > 1 ? 's' : '') + ' will be lost.')) return;
    MODAL = null;
    setHash('');
    render();
    window.scrollTo(0, LIST_SCROLL);
  };
  function setHash(id) {                                           // HC-P-CM130-2
    try {
      var base = location.pathname + location.search;
      history.replaceState(null, '', id ? base + '#client=' + id : base);
    } catch (e) {}
  }
  function openedRecord(id) {
    LIST_SCROLL = window.scrollY || 0;
    if (id) setHash(id);
    var top = mount.getBoundingClientRect().top + (window.scrollY || 0) - 16;
    window.scrollTo(0, Math.max(0, top));
  }
  window.addEventListener('beforeunload', function (e) {
    if (MODAL && dirtyCount() > 0 && MODAL.createState !== 'done') { e.preventDefault(); e.returnValue = ''; }
  });
  // A page loaded with #client=<id> opens the Clients tab and that record.
  (function () {
    var m = /(?:^#|&)client=([0-9a-f]{24})/i.exec(location.hash || '');
    if (!m) return;
    var id = m[1];
    var tm = /(?:^#|&)tab=([a-z]+)/i.exec(location.hash || ''), tab = tm ? tm[1].toLowerCase() : '';   // v1.4.4
    if (['overview', 'creative', 'commitments', 'account', 'billing', 'people', 'performance', 'history'].indexOf(tab) < 0 && !subKey(tab)) tab = '';   // v1.4.29
    if (!CUSTOMERS.some(function (c) { return c.id === id; })) { console.warn('[CLIENT MGR] #client=' + id + ' is not on this page'); return; }
    var go = function () {
      var pane = mount.closest('.w-tab-pane');
      var name = pane && pane.getAttribute('data-w-tab');
      var link = name && document.querySelector('.w-tab-link[data-w-tab="' + name + '"]');
      if (link && !link.classList.contains('w--current')) link.click();
      window.cmEdit(id);
      if (tab && tab !== 'overview') window.cmTab(tab);                       // v1.4.4
    };
    if (window.Webflow && Webflow.push) Webflow.push(function () { setTimeout(go, 50); });
    else setTimeout(go, 300);
  })();

  // ── v1.0.12: AI URL scrape ──
  // Wire map: Worker camelCase field → CMS slug in M.edit.
  var SCRAPE_FIELD_MAP = {
    name:            'name',
    tagline:         'tagline',
    longDescription: 'long-description',
    services:        'services',
    address:         'address',
    address2:        'address-2',
    cityStZip:       'city-st-zip',
    businessWebsite: 'business-website',
    businessPhone:   'business-phone',
    businessEmail:   'business-email',
    facebook:        'facebook',
    instagram:       'instagram',
    tiktok:          'tiktok',
    youtube:         'youtube',
    linkedin:        'linkedin',
    x:               'x',
    pinterest:       'pinterest',
    houzz:           'houzz'
  };

  window.cmScrapeClient = function () {
    if (!MODAL || MODAL.mode !== 'add') return;
    var input = portal.querySelector('#cm-scrape-url');
    var url = input ? (input.value || '').trim() : (MODAL.scrapeUrl || '');
    MODAL.scrapeUrl = url;
    if (!url) {
      MODAL.scrapeState = 'error';
      MODAL.scrapeError = 'Enter a website URL first.';
      renderModal();
      return;
    }
    if (!CFG.extractClientUrl) {
      MODAL.scrapeState = 'error';
      MODAL.scrapeError = 'Scrape endpoint not configured (TA_CONFIG.extractClientUrl).';
      renderModal();
      return;
    }
    MODAL.scrapeState = 'loading';
    MODAL.scrapeError = '';
    renderModal();

    // v1.0.17: send the known Major Category names so the worker can
    // return an exact-match guess instead of an unconstrained string.
    var majorNames = REF_DATA.majors.map(function (m) { return m.name; });

    fetch(CFG.extractClientUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: url, categories: majorNames })
    })
      .then(function (res) { return res.json().catch(function () { throw new Error('Bad response from scraper'); }); })
      .then(function (data) {
        if (!data || !data.ok) throw new Error((data && data.error) || 'Scrape failed');
        var fields = data.fields || {};
        // Write only non-empty values into M.edit so we don't blank existing entries.
        Object.keys(SCRAPE_FIELD_MAP).forEach(function (wireKey) {
          var slug = SCRAPE_FIELD_MAP[wireKey];
          var val = fields[wireKey];
          if (val != null && String(val).trim() !== '') {
            MODAL.edit[slug] = String(val).trim();
          }
        });

        // v1.0.17: majorCategory comes back as an exact string match
        // against REF_DATA.majors (or "" if nothing fit) — look up the
        // id directly, no fuzzy matching. Also cascades parent-category
        // name/id the same way manual selection does. Leaves
        // business-category (the Minor/subcategory) untouched — AI
        // never guesses that.
        var majorGuess = fields.majorCategory;
        if (majorGuess && String(majorGuess).trim() !== '') {
          var matched = REF_DATA.majors.find(function (m) { return m.name === majorGuess; });
          if (matched) {
            MODAL.edit['major-category'] = matched.id;
            MODAL.edit['parent-category-name'] = matched.name;
            MODAL.edit['parent-category-id'] = matched.id;
          }
        }

        // v1.0.17: neighborhood has no AI signal of its own — derive it
        // from the city token in cityStZip (e.g. "Wyckoff, NJ 07481" →
        // "Wyckoff"). Only fills if neighborhood is currently empty.
        if (!MODAL.edit['neighborhood']) {
          var csz = fields.cityStZip;
          if (csz && String(csz).trim() !== '') {
            var cityToken = String(csz).split(',')[0].trim();
            if (cityToken) MODAL.edit['neighborhood'] = cityToken;
          }
        }

        // v1.0.22: derive Logo Initials + Short Code from the name.
        // Initials rule matches ASF commitCreateCustomer exactly: first
        // letter of up to the first 3 words, uppercased; fallback first
        // 2 chars. Short Code: uppercase alphanumerics of the name,
        // first 4 chars ("JH Renovations LLC" -> "JHRE"). Both are
        // prefills — fill only if empty, operator can overtype.
        var nm = (MODAL.edit['name'] || '').trim();
        if (nm) {
          if (!MODAL.edit['logo-initials']) {
            MODAL.edit['logo-initials'] = (nm.split(/\s+/).filter(Boolean).slice(0, 3)
              .map(function (w) { return w.charAt(0); }).join('') || nm.slice(0, 2)).toUpperCase();
          }
          if (!MODAL.edit['customer-short-code']) {
            var compact = nm.toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (compact) MODAL.edit['customer-short-code'] = compact.slice(0, 4);
          }
        }

        // v1.0.21: TXA Services 1–6 were never AI-wired. Split the
        // comma-sep services list into the six TXA slots (first six
        // entries), filling only slots that are currently empty so a
        // hand-entered value is never overwritten.
        var svcRaw = fields.services;
        if (svcRaw && String(svcRaw).trim() !== '') {
          var svcList = String(svcRaw).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          for (var ti = 0; ti < 6; ti++) {
            var slot = 'txa-services-' + (ti + 1);
            if (svcList[ti] && !MODAL.edit[slot]) MODAL.edit[slot] = svcList[ti];
          }
        }

        MODAL.scrapeImages = Array.isArray(data.images) ? data.images.slice(0, 16) : [];
        MODAL.scrapeState = 'done';
        MODAL.scrapeError = '';
        renderModal();
        // v1.4.9: send the website read's best-guess logo (the Worker skips SVG).
        var guess = String(data.imageUrl || '').trim() || (MODAL.scrapeImages.filter(function (u) { return !/\.svg(\?|$)/i.test(u); })[0] || '');
        brandFind(guess);
      })
      .catch(function (err) {
        MODAL.scrapeState = 'error';
        MODAL.scrapeError = (err && err.message) ? err.message : 'Could not read that page.';
        renderModal();
      });
  };

  // v1.0.18: picking a logo candidate now uploads it to Uploadcare
  // immediately (client-side), instead of just storing the raw scraped
  // URL and pushing the upload into the Make create-flow. logo-link ends
  // up holding a live ucarecdn.com URL before Create Client is ever
  // clicked. Falls back to storing the raw URL if Uploadcare's JS lib
  // isn't loaded on this page for some reason, so picking still does
  // *something* rather than silently no-op.
  window.cmPickLogo = function (i) {
    if (!MODAL || !MODAL.scrapeImages) return;
    var src = MODAL.scrapeImages[i];
    if (!src) return;

    // Click the already-picked, already-uploaded candidate again → clear it.
    if (MODAL.logoPickedIndex === i && MODAL.logoUpload && MODAL.logoUpload.state === 'done') {
      MODAL.logoPickedIndex = null;
      MODAL.logoUpload = null;
      MODAL.edit['logo-link'] = '';
      renderModal();
      return;
    }

    MODAL.logoPickedIndex = i;
    MODAL.edit['logo-link'] = '';

    if (!window.uploadcare || !window.uploadcare.fileFrom) {
      console.warn('[CLIENT MGR] Uploadcare JS lib not available on this page — using raw scraped URL as a fallback.');
      MODAL.logoUpload = null;
      MODAL.edit['logo-link'] = src;
      renderModal();
      brandFind(src);   // v1.4.8
      return;
    }

    MODAL.logoUpload = { state: 'uploading', error: '' };
    renderModal();

    window.uploadcare.fileFrom('url', src)
      .done(function (fileInfo) {
        if (!MODAL || MODAL.logoPickedIndex !== i) return; // superseded by a later pick
        var base = fileInfo.cdnUrl;
        var trimUrl = base + '-/trim/-/preview/-/format/auto/';
        var squareUrl = base + '-/trim/-/scale_crop/500x500/center/-/format/auto/';
        MODAL.logoUpload = { state: 'done', variants: { trim: trimUrl, square: squareUrl }, selected: 'trim' };
        MODAL.edit['logo-link'] = trimUrl;
        renderModal();
        brandFind(base + '-/trim/-/preview/-/format/png/');   // v1.4.8: PNG, which the model can read
      })
      .fail(function (err) {
        if (!MODAL || MODAL.logoPickedIndex !== i) return;
        MODAL.logoUpload = { state: 'error', error: (err && err.message) ? err.message : 'Upload failed' };
        renderModal();
      });
  };

  window.cmSelectLogoVariant = function (variant) {
    if (!MODAL || !MODAL.logoUpload || MODAL.logoUpload.state !== 'done') return;
    if (!MODAL.logoUpload.variants[variant]) return;
    MODAL.logoUpload.selected = variant;
    MODAL.edit['logo-link'] = MODAL.logoUpload.variants[variant];
    renderModal();
  };

  // ── v1.4.8: brand colours on Add Client ──
  // MODAL.brand = {
  //   state: idle | finding | found | none | error,
  //   seq:   run counter (a later run makes an earlier answer stale),
  //   ai:    { found, main, accent, evidence } from the Worker, or null,
  //   val:   { main, accent } what Create will save,
  //   typed: { main, accent } true once Jeff typed in that box,
  //   logo:  true when the last run had a logo, err: message }
  function brandNew() { return { state: 'idle', seq: 0, ai: null, val: { main: '', accent: '', head: '', body: '' }, typed: {}, logo: false, err: '', fonts: null }; }
  // v1.4.11 — a font box holds "<Family> <weight>"; empty is allowed.
  function fontOk(v) { return !v || FONT_RX.test(v); }
  function fontStr(f) { return f && f.family ? f.family + ' ' + (f.weight || '') : ''; }
  function brandOk(v) { return !v || /^#[0-9A-F]{6}$/.test(v); }
  function brandAddCount() {
    var b = MODAL && MODAL.brand; if (!b) return 0;
    return (b.val.main ? 1 : 0) + (b.val.accent ? 1 : 0);
  }
  function brandSite() { return String((MODAL && (MODAL.edit['business-website'] || MODAL.scrapeUrl)) || '').trim(); }

  function brandFind(logoUrl) {
    if (!MODAL || MODAL.mode !== 'add' || !CFG.brandUrl) return;
    var b = MODAL.brand || (MODAL.brand = brandNew());
    var site = brandSite();
    if (!site && !logoUrl) { b.state = 'error'; b.err = 'Fill in Business Website first.'; repaintKeepScroll(); return; }
    var seq = ++b.seq;
    b.state = 'finding'; b.err = ''; b.logo = !!logoUrl;
    repaintKeepScroll();
    fetch(CFG.brandUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ url: site, logoUrl: logoUrl || '', name: String(MODAL.edit['name'] || '').trim() }) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'The colour Worker answered HTTP ' + r.status }; }); })
      .then(function (j) {
        if (!MODAL || MODAL.brand !== b || seq !== b.seq) return;   // stale
        if (!j || j.ok !== true) throw new Error((j && j.error) || 'The colour Worker did not answer.');
        var main = normHexCM(j.main), accent = normHexCM(j.accent), found = !!(j.found && main);
        var ev = String(j.evidence || '').replace(/\s+/g, ' ').trim().slice(0, 280);
        // A not-found never replaces an earlier found (the logo run can miss where the website run did not).
        if (!found && b.ai && b.ai.found) { b.state = 'found'; repaintKeepScroll(); return; }
        b.ai = { found: found, main: found ? main : '', accent: found ? accent : '', evidence: ev,
                 head: fontStr(j.fonts && j.fonts.heading), body: fontStr(j.fonts && j.fonts.body) };   // v1.4.11
        b.fonts = j.fonts || null;
        if (!b.typed.main) b.val.main = b.ai.main;
        if (!b.typed.accent) b.val.accent = b.ai.accent;
        if (!b.typed.head) b.val.head = b.ai.head;
        if (!b.typed.body) b.val.body = b.ai.body;
        b.state = found ? 'found' : 'none';
        repaintKeepScroll();
      })
      .catch(function (e) {
        if (!MODAL || MODAL.brand !== b || seq !== b.seq) return;
        b.state = 'error'; b.err = (e && e.message) || 'Failed.';
        repaintKeepScroll();
      });
  }
  window.cmBrandAddFind = function () {
    var lu = MODAL && MODAL.logoUpload;
    var logo = (lu && lu.state === 'done' && lu.variants && lu.variants.trim) ? lu.variants.trim.replace('-/format/auto/', '-/format/png/') : '';
    brandFind(logo);
  };
  function brandSw(v) {
    return 'display:inline-block;width:22px;height:22px;border-radius:4px;border:1px solid rgba(0,0,0,.15);flex:none;' +
           (v ? 'background:' + esc(v) + ' !important' : SW_NONE);
  }
  function brandNorm(v) { v = String(v || '').trim().toUpperCase(); return v && v.charAt(0) !== '#' ? '#' + v : v; }
  // v1.4.9 — while typing: state, swatch and gold card change in place (no repaint, so focus stays).
  window.cmBrandAddType = function (k, raw) {
    var b = MODAL && MODAL.brand; if (!b) return;
    var v = brandNorm(raw);
    b.val[k] = v; b.typed[k] = true;
    var box = portal.querySelector('#cm-bcf-' + k);
    if (!box) return;
    var full = /^#[0-9A-F]{6}$/.test(v);
    box.classList.toggle('on', !!v);
    box.classList.toggle('bad', !!v && !full && v.length >= 7);
    var sw = box.querySelector('.cm-bsw'); if (sw) sw.setAttribute('style', brandSw(full ? v : ''));
    var cx = box.querySelector('.cm-bc-cx');
    if (cx && !cx.firstChild) cx.innerHTML = '<button type="button" class="cm-brv" onclick="cmBrandAddRevert(\'' + k + '\')">cancel</button>';
  };
  window.cmBrandAddSet = function (k, v) {
    var b = MODAL && MODAL.brand; if (!b) return;
    v = (k === 'head' || k === 'body') ? String(v || '').replace(/\s+/g, ' ').trim() : brandNorm(v);   // v1.4.11
    if ((k === 'head' || k === 'body') && v && !FONT_RX.test(v) && !/\d/.test(v)) v += (k === 'head' ? ' 700' : ' 400');   // v1.4.12: default weight
    b.val[k] = v;
    b.typed[k] = true;
    repaintKeepScroll();
  };
  window.cmBrandAddRevert = function (k) {   // back to what the Worker found
    var b = MODAL && MODAL.brand; if (!b) return;
    b.typed[k] = false;
    b.val[k] = b.ai ? (b.ai[k] || '') : '';
    repaintKeepScroll();
  };
  // What Create saves through 114, or null when there is nothing to save.
  function brandAddSave() {
    var b = MODAL && MODAL.brand; if (!b) return null;
    var main = normHexCM(b.val.main), accent = normHexCM(b.val.accent);
    var byHand = (b.typed.main && b.val.main !== (b.ai ? b.ai.main : '')) || (b.typed.accent && b.val.accent !== (b.ai ? b.ai.accent : ''));
    var ev;
    if (byHand && (main || accent)) ev = 'Set by hand, ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + '.';
    else if (b.ai && b.ai.found) ev = b.ai.evidence || 'Found on the website.';
    else if (b.ai && !main && !accent) ev = 'Not found: ' + (b.ai.evidence || 'no clear brand colour.');
    else if (main || accent) ev = 'Set by hand, ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + '.';
    else if (b.val.head || b.val.body) ev = '';   // v1.4.11: fonts alone, no colour note
    else return null;   // never ran, nothing typed: the Brand colours run picks it up later
    return { main: main, accent: accent, evidence: ev.slice(0, 300),
             head: fontOk(b.val.head) ? b.val.head : '', body: fontOk(b.val.body) ? b.val.body : '' };   // v1.4.11
  }

  // v1.4.10 — the 114 write that finishes a new record.
  function finishWhat(brandSave, optSave) {
    var parts = Object.keys(optSave || {}).map(function (k) { var f = fieldOf(k); return f ? f.l : k; });
    if (brandSave && (brandSave.main || brandSave.evidence)) parts.push('the brand colours');
    if (brandSave && (brandSave.head || brandSave.body)) parts.push('the brand fonts');   // v1.4.11
    return parts.join(', ') || 'nothing';
  }
  function finish114(rec, brandSave, optSave, publish) {
    var fd = {}, bad = [];
    if (Object.keys(optSave).length && !OPTS) bad.push('Webflow\u2019s choices were not loaded (' + (OPTS_ERROR || 'Data Worker /customer-ads') + '), so ' + finishWhat(null, optSave) + ' could not be set');
    Object.keys(OPTS ? optSave : {}).forEach(function (k) {
      var id = optIdOf(k, optSave[k]), f = fieldOf(k);
      if (!id) { bad.push((f ? f.l : k) + ' "' + optSave[k] + '" is not one of Webflow\u2019s choices'); return; }
      fd[CREATE_KEY_MAP[k]] = id;
    });
    if (brandSave) {
      if (brandSave.evidence) fd.brandColorEvidence = brandSave.evidence;
      if (brandSave.main) fd.brandColorMain = brandSave.main;
      if (brandSave.accent) fd.brandColorAccent = brandSave.accent;
      if (brandSave.head) fd.brandFontHeading = brandSave.head;   // v1.4.11
      if (brandSave.body) fd.brandFontBody = brandSave.body;
    }
    if (!Object.keys(fd).length) return Promise.reject(new Error(bad.join('; ') + '.'));
    var payload = { action: 'update', titleSlug: CFG.titleSlug, taItemId: CFG.taItemId, publisherId: PUBLISHER_ID,
                    customerId: rec.id, publish: publish !== false, fieldData: fd, source: 'client-manager-v' + CM_VERSION + ' create-finish' };
    return fetch(CFG.updateUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('Scenario 114 answered HTTP ' + r.status + '.'); return r.text(); })
      .then(function (txt) {
        var j; try { j = JSON.parse(txt); } catch (e) { j = null; }
        if (!j || j.ok !== true) throw new Error('Scenario 114 did not confirm the save. Check Make execution history.');
        var e = j.fieldData || j.customer || {};
        var miss = bad.slice();
        Object.keys(OPTS ? optSave : {}).forEach(function (k) {
          var id = optIdOf(k, optSave[k]); if (!id) return;
          var f = fieldOf(k);
          if (cmSameValue(id, e[CM_TO_WF[k] || k])) rec[k] = optSave[k];
          else miss.push((f ? f.l : k) + ' was not kept');
        });
        if (brandSave) {
          var okB = (!brandSave.evidence || String(e['brand-color-evidence'] || '') === brandSave.evidence) &&
                    (!brandSave.main || String(e['brand-color-main'] || '').toUpperCase() === brandSave.main) &&
                    (!brandSave.accent || String(e['brand-color-accent'] || '').toUpperCase() === brandSave.accent);
          var okF = (!brandSave.head || String(e['brand-font-heading'] || '') === brandSave.head) &&
                    (!brandSave.body || String(e['brand-font-body'] || '') === brandSave.body);   // v1.4.11
          if (okB) {
            if (brandSave.main) rec['brand-color-main'] = brandSave.main;
            if (brandSave.accent) rec['brand-color-accent'] = brandSave.accent;
            if (brandSave.evidence) rec['brand-color-evidence'] = brandSave.evidence;
          } else miss.push('the brand colours were not kept');
          if (okF) { if (brandSave.head) rec['brand-font-heading'] = brandSave.head; if (brandSave.body) rec['brand-font-body'] = brandSave.body; }
          else miss.push('the brand fonts were not kept (is Scenario 114 v1.3 imported?)');
        }
        if (miss.length) throw new Error(miss.join('; ') + '.');
      });
  }

  function brandCardHtml() {
    var b = MODAL.brand || (MODAL.brand = brandNew());
    var st = '', note = '';
    if (b.state === 'finding') st = '<span class="cm-bc-spin"></span> Finding brand colours' + (b.logo ? ' from the logo' : ' from the website') + '\u2026';
    else if (b.state === 'found') { st = 'Found'; note = b.ai ? b.ai.evidence : ''; }
    else if (b.state === 'none') { st = 'Not found'; note = (b.ai && b.ai.evidence ? b.ai.evidence + ' ' : '') + 'Type the two colours, or leave them empty.'; }
    else if (b.state === 'error') { st = 'Could not check'; note = b.err; }
    else note = 'Found from the website after Auto-fill, and again when you pick a logo.';
    var h = '<div class="cm-bc">';
    h += '<div class="cm-bc-h"><span class="cm-bc-t">Brand kit</span>' +
         '<span class="cm-bc-st cm-bc-' + b.state + '">' + st + '</span><span class="cm-sp"></span>';
    if (b.state !== 'finding') h += '<button type="button" class="cm-brv" onclick="cmBrandAddFind()">' + (b.ai ? 'Find again' : 'Find colours') + '</button>';
    h += '</div><div class="cm-bc-r">';
    ['main', 'accent'].forEach(function (k) {
      var v = b.val[k] || '', ok = brandOk(v);
      // Inline fill with !important on an <i>: the T-A page CSS clears span fills (v1.4.7 lesson).
      h += '<div class="cm-bc-f' + (v ? ' on' : '') + (ok ? '' : ' bad') + '" id="cm-bcf-' + k + '">' +
           '<span class="cm-bc-l">' + (k === 'main' ? 'Main' : 'Accent') + '</span>' +
           '<i class="cm-bsw" style="' + brandSw(ok ? v : '') + '"></i>' +
           // v1.4.9: inline sizes; the page's input rules squeezed the box.
           '<input class="cm-bhex" type="text" maxlength="7" placeholder="#RRGGBB" value="' + esc(v) + '"' +
           ' style="width:104px !important;height:30px !important;padding:0 8px !important;margin:0 !important;font:13px ui-monospace,Menlo,monospace !important;border:1px solid #DDD9C8 !important;border-radius:6px !important;background:#fff !important;box-sizing:border-box !important"' +
           (b.state === 'finding' && !b.typed[k] ? ' disabled' : '') +
           ' oninput="cmBrandAddType(\'' + k + '\',this.value)" onchange="cmBrandAddSet(\'' + k + '\',this.value)">' +
           '<span class="cm-bc-cx">' + (b.typed[k] ? '<button type="button" class="cm-brv" onclick="cmBrandAddRevert(\'' + k + '\')">cancel</button>' : '') + '</span>' +
           '</div>';
    });
    h += '</div>';
    // v1.4.11 — the two fonts, same box style, text not hex.
    h += '<div class="cm-bc-r" style="margin-top:6px">';
    [['head', 'Heading font'], ['body', 'Body font']].forEach(function (p) {
      var k = p[0], v = b.val[k] || '', ok = fontOk(v);
      h += '<div class="cm-bc-f' + (v ? ' on' : '') + (ok ? '' : ' bad') + '" id="cm-bcf-' + k + '">' +
           '<span class="cm-bc-l">' + p[1] + '</span>' +
           '<input class="cm-bhex" type="text" maxlength="60" placeholder="Family 700" value="' + esc(v) + '"' +
           ' style="width:168px !important;height:30px !important;padding:0 8px !important;margin:0 !important;font:13px \'DM Sans\',sans-serif !important;border:1px solid ' + (b.typed[k] ? '#C4A35A' : '#DDD9C8') + ' !important;border-radius:6px !important;background:#fff !important;box-sizing:border-box !important"' +
           (b.state === 'finding' && !b.typed[k] ? ' disabled' : '') +
           ' onchange="cmBrandAddSet(\'' + k + '\',this.value)">' +
           '<span class="cm-bc-cx">' + (b.typed[k] ? '<button type="button" class="cm-brv" onclick="cmBrandAddRevert(\'' + k + '\')">cancel</button>' : '') + '</span>' +
           '</div>';
    });
    h += '</div>';
    if (b.fonts && b.fonts.evidence) h += '<div class="cm-bc-n" title="' + esc(b.fonts.evidence) + '">' + esc(b.fonts.evidence) + '</div>';
    if (note) h += '<div class="cm-bc-n' + (b.state === 'error' ? ' err' : '') + '" title="' + esc(note) + '">' + esc(note) + '</div>';
    h += '</div>';
    return h;
  }

  window.cmToggleEdit = function (slug) {
    MODAL.editing[slug] = !MODAL.editing[slug];
    var scrollEl = portal.querySelector('.cm-mb');
    var scrollTop = scrollEl ? scrollEl.scrollTop : 0;
    renderModal();
    var newScrollEl = portal.querySelector('.cm-mb');
    if (newScrollEl) newScrollEl.scrollTop = scrollTop;
  };

  // For text inputs: update state silently, no re-render (avoids focus loss)
  // For selects/checkboxes/upload: re-render to update UI
  window.cmSetVal = function (slug, val, noRender) {
    // v1.2.3 — switches store a real boolean, always. Anything else
    // ('', null, '0', undefined) collapses to false, so the dirty diff and
    // the "1"/"0" sentinel sent to Scenario 114 both stay honest.
    var fsw = ALL_FIELDS.find(function (x) { return x.s === slug; });
    if (fsw && fsw.t === 'switch') {
      val = (val === true || val === 'true' || val === '1');
    }
    MODAL.edit[slug] = val;
    if (slug === 'major-category') {
      MODAL.edit['business-category'] = '';
      MODAL.editing['business-category'] = true;
    }
    // Update the dot indicator in-place without full re-render
    if (noRender) {
      // Just update the dirty border on the current row
      var gi = portal.querySelector('[data-cm-field="' + slug + '"]');
      if (gi) {
        // v1.2.3 — same rule in the live dirty-repaint path.
        var fdef   = ALL_FIELDS.find(function (x) { return x.s === slug; });
        var hasVal = (fdef && fdef.t === 'switch')
          ? true
          : (val !== '' && val !== false);
        var isDirty = val !== MODAL.orig[slug];
        gi.classList.toggle('cm-dirty', isDirty);
        var dot = gi.querySelector('.cm-gi-d');
        if (dot) { dot.classList.toggle('cm-gi-ok', hasVal); dot.classList.toggle('cm-gi-mt', !hasVal); }
      }
      // Update footer counts
      var dc = dirtyCount();   // v1.2.4
      var dcEl = portal.querySelector('.cm-mf-dc');
      if (dcEl) dcEl.textContent = dcText(dc);
      var barEl = portal.querySelector('.cm-save'); if (barEl) barEl.classList.toggle('has-changes', dc > 0);   // v1.4.37
      var caBtn = portal.querySelector('.cm-mf-ca'); if (caBtn) caBtn.disabled = dc === 0;
      var svBtn = portal.querySelector('.cm-mf-sv');
      var pubBtn = portal.querySelector('.cm-mf-pub');
      if (svBtn) svBtn.disabled = dc === 0;
      if (pubBtn) pubBtn.disabled = dc === 0;
      return;
    }
    var scrollEl = portal.querySelector('.cm-mb');
    var scrollTop = scrollEl ? scrollEl.scrollTop : 0;
    renderModal();
    var newScrollEl = portal.querySelector('.cm-mb');
    if (newScrollEl) newScrollEl.scrollTop = scrollTop;
  };

  window.cmRevertField = function (slug) {
    var fr = fieldOf(slug);
    if (isCurAd(fr)) Object.keys(MODAL.approve || {}).forEach(function (k) { if (k.split('|')[1] === fr.shape) delete MODAL.approve[k]; });   // v1.2.4
    MODAL.edit[slug] = MODAL.orig[slug];
    MODAL.editing[slug] = false;
    var scrollEl = portal.querySelector('.cm-mb');
    var scrollTop = scrollEl ? scrollEl.scrollTop : 0;
    renderModal();
    var newScrollEl = portal.querySelector('.cm-mb');
    if (newScrollEl) newScrollEl.scrollTop = scrollTop;
  };

  window.cmCancelAll = function () {
    ALL_FIELDS.forEach(function (f) { MODAL.edit[f.s] = MODAL.orig[f.s]; });
    if (MODAL.mode === 'add') {
      MODAL.brand = brandNew();   // v1.4.8
      // v1.4.9 — back to the empty form: URL, thumbnails and picked logo too.
      MODAL.scrapeUrl = ''; MODAL.scrapeState = 'idle'; MODAL.scrapeError = '';
      MODAL.scrapeImages = null; MODAL.logoPickedIndex = null; MODAL.logoUpload = null;
      MODAL.createState = ''; MODAL.createError = '';
    }
    MODAL.approve = {};   // v1.2.4
    if (MODAL.kit) MODAL.kit.edit = null;   // v1.4.29
    MODAL.histAdd = null;                   // v1.4.29
    MODAL.histDel = {};                     // v1.4.47
    MODAL.adj = {};                         // v1.4.40
    MODAL.editing = {};
    MODAL.groupOpen = {};   // v1.4.0
    renderModal();
  };

  // ── v1.2.4: current ads ──
  function curAdField(shape) { return ALL_FIELDS.find(function (f) { return isCurAd(f) && f.shape === shape; }); }
  window.cmPickAd = function (shape, adId) {
    window.cmOpenPortal(); return;   // v1.4.14: decisions are made in the Publisher Portal
    var f = curAdField(shape); if (!f) return;
    var v = adById(shape, adId);
    if (!v || !(v.selectable || MODAL.approve[adId + '|' + shape] === approvedOptId(shape))) return;   // only approved versions are selectable
    MODAL.edit[f.s] = adId;
    repaintKeepScroll();
  };
  window.cmApproveAd = function (shape, adId) {
    window.cmOpenPortal(); return;   // v1.4.14
    var f = curAdField(shape), id = approvedOptId(shape);
    if (!f || !id || !adById(shape, adId)) return;
    MODAL.approve[adId + '|' + shape] = id;
    MODAL.edit[f.s] = adId;   // Approve also picks it
    repaintKeepScroll();
  };
  // v1.4.0 — the client page's handlers.
  window.cmTab = function (k) {                                       // v1.4.29: a sub-tab key opens Creative on it
    if (!MODAL) return;
    if (subKey(k)) { MODAL.tab = 'creative'; MODAL.sub = k; } else MODAL.tab = k;
    if (MODAL.tab === 'creative' && !MODAL.sub) MODAL.sub = 'current';
    renderModal();
  };
  window.cmSub = function (k) { if (!MODAL || !subKey(k)) return; MODAL.tab = 'creative'; MODAL.sub = k; renderModal(); };   // v1.4.29
  window.cmEditGroup = function (gid) {
    if (!MODAL) return;
    MODAL.groupOpen = MODAL.groupOpen || {};
    MODAL.groupOpen[gid] = !MODAL.groupOpen[gid];
    var g = gid === 'kit' ? kitGroup() : GROUPS.find(function (x) { return x.id === gid; });   // v1.4.29
    if (g) g.fields.forEach(function (f) { if (gid === 'kit' || KIT_SLUGS.indexOf(f.s) < 0) MODAL.editing[f.s] = MODAL.groupOpen[gid]; });
    repaintKeepScroll();
  };
  window.cmSendBackAd = function (shape, adId) {
    window.cmOpenPortal(); return;   // v1.4.14
    var id = sentBackOptId(shape);
    if (!id || !adById(shape, adId)) return;
    MODAL.approve[adId + '|' + shape] = id;   // the pointer does not move
    repaintKeepScroll();
  };
  window.cmUnapproveAd = function (shape, adId) {
    var f = curAdField(shape); if (!f) return;
    delete MODAL.approve[adId + '|' + shape];
    if (MODAL.edit[f.s] === adId) MODAL.edit[f.s] = MODAL.orig[f.s];
    repaintKeepScroll();
  };

  window.cmUploadcare = function (slug) {
    if (window.uploadcare && window.uploadcare.openDialog) {
      var dialog = uploadcare.openDialog(null, {
        publicKey: window.UPLOADCARE_PUBLIC_KEY || '',
        imagesOnly: true
      });
      dialog.done(function (file) {
        file.done(function (info) {
          var u = String(info.cdnUrl || '');   // v1.4.26: a logo is saved as its trimmed copy
          if (/^logo-link/.test(slug) && u && u.indexOf('-/trim/') < 0) u = u.replace(/\/?$/, '/') + '-/trim/';
          cmSetVal(slug, u);
        });
      });
    } else {
      var url = prompt('Paste image URL:');
      if (url) cmSetVal(slug, url);
    }
  };

  // ═══════════════════════════════════════════════════════════════
  //  v1.2.0 — SAVE ACTUALLY SAVES
  //
  //  THE DEFECT. Through v1.1.4 this function built a payload,
  //  console.log'd it, then mutated CUSTOMERS and copied `changes` into
  //  MODAL.orig. Copying into orig is what cleared the gold dirty borders
  //  and dropped the unsaved-change count to zero, so the UI reported
  //  success because it had updated ITSELF. The webhook call was three
  //  commented-out lines with a TODO above them. Nothing reached Make.
  //  Nothing reached Webflow. Reloading the page discarded the edit.
  //
  //  UX-006 (TOAST-TRUTH). ok:true is necessary and not sufficient. The
  //  response must echo the stored fieldData, and we diff it field by
  //  field against what we sent. Local state is updated ONLY for fields
  //  the server confirms. Anything that comes back different, or does not
  //  come back at all, stays dirty and is named in the toast.
  //
  //  Scenario 114 (makeUpdateCustomer), not 111. 111 creates then updates
  //  unconditionally — modules 3 and 4 both carry filter:null — so it has
  //  no notion of an existing customer. 114 PATCHes
  //  /collections/{id}/items/{itemId}/live, which updates and publishes
  //  in one call and returns the stored item.
  //
  //  The field set is dynamic, so 114 uses a raw API call rather than a
  //  mapped updateItem module. Slugs go over the wire as CMS slugs, not
  //  through CREATE_KEY_MAP — that map exists because the CREATE path
  //  goes to 111, which expects camelCase.
  // ═══════════════════════════════════════════════════════════════
  function cmToast(msg, kind) {
    // v1.3.0 — the platform toast when the page has it (UX-027).
    if (window.IxToast && typeof IxToast.show === 'function') {
      try { IxToast.show(msg, kind === 'err' ? 'err' : 'ok', kind === 'err' ? { sticky: true } : undefined); return; } catch (e) {}
    }
    var host = document.querySelector('.cm-toast-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'cm-toast-host';
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'cm-toast cm-toast--' + (kind || 'ok');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, kind === 'err' ? 6000 : 3200);
    setTimeout(function () { el.remove(); }, kind === 'err' ? 6400 : 3600);
  }

  function cmSaveBusy(on, publish) {
    ['.cm-mf-sv', '.cm-mf-pub'].forEach(function (sel) {
      var b = document.querySelector(sel);
      if (!b) return;
      b.disabled = on;
      b.classList.toggle('cm-busy', on);
    });
    var active = document.querySelector(publish ? '.cm-mf-pub' : '.cm-mf-sv');
    if (active) {
      if (on) {
        active.dataset.label = active.textContent;
        active.textContent = publish ? 'Publishing…' : 'Saving…';
      } else if (active.dataset.label) {
        active.textContent = active.dataset.label;
        delete active.dataset.label;
      }
    }
  }

  // Compare what we sent against what came back. Switches arrive as
  // booleans, everything else as strings; normalise before comparing so a
  // true/"true" mismatch isn't reported as a failure.
  function cmSameValue(sent, got) {
    // v1.2.2 — switches are SENT as "1"/"0" sentinels and ECHOED as real
    // booleans, so normalise both sides before comparing or every switch
    // save would report as unconfirmed.
    if (sent === '1' || sent === '0' || typeof sent === 'boolean' || typeof got === 'boolean') {
      return (sent === true || sent === 'true' || sent === '1') ===
             (got  === true || got  === 'true' || got  === '1');
    }
    if (sent === '' && (got == null || got === '')) {
      return true;                       // both empty; nothing to reconcile
    }
    if (typeof got === 'object' && got !== null) {
      return false;                      // reference/array echo — can't verify here
    }
    return String(sent == null ? '' : sent).trim() ===
           String(got  == null ? '' : got ).trim();
  }

  // v1.2.1 — Client Manager slug -> real Webflow CUSTOMERS slug. Lifted
  // from Scenario 111 module 3, which is the only verified source for
  // these. Several diverge and the divergence is not guessable.
  var CM_TO_WF = {
    'brand-color-main':'brand-color-main', 'brand-color-accent':'brand-color-accent',   // v1.4.11
    'brand-font-heading':'brand-font-heading', 'brand-font-body':'brand-font-body', 'logo-link-light':'logo-link-light',
    'name':'name', 'customer-short-code':'customer-4-letter-code',
    'logo-initials':'logo-initials', 'logo-link':'logo-link',
    'customer-type':'customer-type', 'client-status':'client-status',
    'profile-status':'profile-status', 'expert-contributor':'expert-contributor',
    'hide-from-directory':'hide-from-directory', 'featured-listing':'featured-listing',
    'major-category':'major-category', 'business-category':'section',
    'address':'address', 'address-2':'address-2', 'city-st-zip':'city-st-zip',
    'neighborhood':'neighborhood', 'business-website':'contact-website',
    'business-phone':'business-phone', 'business-email':'business-email',
    'tagline':'tagline', 'long-description':'long-description',
    'services':'services-comma-separated',
    'txa-services-1':'txa---services-1', 'txa-services-2':'txa---services-2',
    'txa-services-3':'txa---services-3', 'txa-services-4':'txa---services-4',
    'txa-services-5':'txa---services-5', 'txa-services-6':'txa---services-6',
    'facebook':'facebook', 'instagram':'instagram', 'tiktok':'tiktok',
    'youtube':'youtube', 'linkedin':'linkedin', 'x':'x-2',
    'pinterest':'pinterest', 'houzz':'houzz',
    'default-art-ad-get':'default-paid-ad-ulc-link',
    'default-sponsorship-ad-link-ulc':'default-sponsorship-ad-link---ulc',
    // v1.2.4 — the current-ad pointers (same slug on both sides)
    'current-banner-ad':'current-banner-ad', 'current-sidebar-ad':'current-sidebar-ad',
    'current-splash-ad':'current-splash-ad', 'current-text-ad':'current-text-ad',
    // v1.2.3 — derived; reconciled from the echo, never sent.
    'parent-category-name':'major-category-name',
    'parent-category-id':'major-category-id'
  };

  window.cmDoSave = function (publish) {
    // v1.2.2 — THE RULE: a field edited on the form updates the record; a
    // field NOT edited survives untouched. Scenario 114 maps every field as
    //     ifempty(1.fieldData.<camel>; 5.fieldData.<webflow-slug>)
    // against a getItem that reads the record at write time, so the client
    // sends ONLY what changed. Switches send "1"/"0" (114 reads them with
    // if()). A text field cannot be cleared through this path (known
    // limitation; the diff keeps it dirty and the toast names it).
    //
    // v1.2.4 — TWO STEPS, IN THIS ORDER.
    //   1 · Staged approvals: one Scenario G call per ADS row (action
    //       approveAd). An approval counts only when G's echo shows the
    //       Approved option id on that shape's approval field.
    //   2 · Scenario 114 with the field changes, the option fields as ids,
    //       and the current-ad pointers. A pointer whose version is still
    //       waiting for its approval is held back and stays gold, so a
    //       version is never made current unapproved.
    // A changed field counts as saved only when 114's echo shows it.
    var M = MODAL;
    var changes = {};
    ALL_FIELDS.forEach(function (f) {
      if (f.t === 'readonly' || f.t === 'auto') return;   // derived, or not ours to write
      if (M.edit[f.s] !== M.orig[f.s]) changes[f.s] = M.edit[f.s];
    });
    var stagedKeys = Object.keys(M.approve || {});
    if (!Object.keys(changes).length && !stagedKeys.length) { if (extraCount()) saveExtras(publish); return; }   // v1.4.29

    // Option fields go to 114 as Webflow option ids (v1.2.4).
    var noId = Object.keys(changes).filter(function (k) {
      var f = fieldOf(k);
      return f && f.t === 'option' && changes[k] !== '' && !optIdOf(k, changes[k]);
    });
    if (noId.length) {
      cmToast('Not saved: ' + noId.map(function (k) { return fieldOf(k).l; }).join(', ') +
              ' — Webflow\u2019s choices are not loaded or the value is not one of them. Pick it again.', 'err');
      return;
    }
    if (Object.keys(changes).length && !CFG.updateUrl) {
      cmToast('Update endpoint not configured — add TA_CONFIG.makeUpdateCustomer', 'err');
      return;
    }

    var report = { approved: 0, approveFailed: [], saved: [], notSaved: [], held: [] };
    cmSaveBusy(true, publish);

    approveStaged(report)
      .then(function () {
        // Hold back a pointer whose version still waits for its approval.
        Object.keys(changes).forEach(function (k) {
          var f = fieldOf(k);
          if (isCurAd(f) && M.approve[changes[k] + '|' + f.shape]) { report.held.push(f.l); delete changes[k]; }
        });
        if (!Object.keys(changes).length) return null;
        return send114(changes, publish, report);
      })
      .then(function () { return extraCount() ? saveExtras(publish, report, true) : null; })   // v1.4.29
      .then(function () {
        M.editing = {};
        M.groupOpen = {};   // v1.4.0
        renderModal();
        var bad = report.approveFailed.concat(report.notSaved, report.held.map(function (l) { return l + ' (waits for its approval)'; }));
        var parts = [];
        if (report.approved) parts.push(report.approved + ' approval' + (report.approved > 1 ? 's' : ''));
        if (report.saved.length) parts.push(report.saved.length + ' field' + (report.saved.length > 1 ? 's' : ''));
        if (!bad.length) {
          cmToast((parts.join(' and ') || 'Nothing') + (publish ? ' saved and published' : ' saved'), 'ok');
        } else {
          cmToast('Not saved: ' + bad.join(', ') + '. Still showing as unsaved.' + (parts.length ? ' Saved: ' + parts.join(' and ') + '.' : ''), 'err');
        }
      })
      .catch(function (err) {
        console.warn('[CLIENT MGR] Save failed:', err);
        // Whatever was not confirmed stays as it was: the edit survives.
        renderModal();
        cmToast(err && err.message ? err.message : 'Save failed', 'err');
      })
      .finally(function () { cmSaveBusy(false, publish); });
  };

  // v1.2.4 — step 1: staged approvals, one Scenario G call per ADS row (HC-P-CM124-3).
  function approveStaged(report) {
    var M = MODAL, byAd = {};
    Object.keys(M.approve || {}).forEach(function (k) {
      var p = k.split('|'); (byAd[p[0]] = byAd[p[0]] || {})[p[1]] = M.approve[k];
    });
    var ids = Object.keys(byAd);
    if (!ids.length) return Promise.resolve();
    if (!CFG.studioUrl) {
      ids.forEach(function (id) { Object.keys(byAd[id]).forEach(function (sh) { report.approveFailed.push(approveLabel(sh, id)); }); });
      return Promise.resolve();
    }
    var chain = Promise.resolve();
    ids.forEach(function (adId) {
      chain = chain.then(function () {
        var want = byAd[adId], body = { action: 'approveAd', titleSlug: CFG.titleSlug, adItemId: adId, source: 'client-manager-v' + CM_VERSION };
        Object.keys(APPROVAL_KEY).forEach(function (sh) { body[APPROVAL_KEY[sh]] = want[sh] || ''; });
        return fetch(CFG.studioUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
          .then(function (r) { return r.text().then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { j = null; } return j; }); })
          .catch(function () { return null; })
          .then(function (j) {
            var fd = j && j.ok === true && j.fieldData && typeof j.fieldData === 'object' ? j.fieldData : null;
            if (!fd) console.warn('[CLIENT MGR] approveAd not confirmed for', adId, j);
            var slugs = (M.ads && M.ads.approvalFields) || {};
            Object.keys(want).forEach(function (sh) {
              var slug = slugs[sh] || (sh === 'text' ? 'text-ad-approval' : sh + '-approval');
              if (fd && String(fd[slug] || '') === String(want[sh])) {
                delete M.approve[adId + '|' + sh];
                var v = adById(sh, adId);
                if (v) {                                                  // v1.4.0: Approved or Sent back
                  v.approval = optName(APPROVAL_OPTS && APPROVAL_OPTS[sh], want[sh]) || v.approval;
                  v.selectable = String(want[sh]) === String(approvedOptId(sh));
                }
                report.approved++;
              } else report.approveFailed.push(approveLabel(sh, adId));
            });
          });
      });
    });
    return chain;
  }
  function approveLabel(shape, adId) {
    var v = adById(shape, adId);
    return 'approval of ' + (v ? v.name : adId) + ' (' + SHAPE_LABEL[shape] + ')';
  }

  // v1.2.4 — step 2: Scenario 114, changed fields only. Resolves; never commits what the echo does not show.
  function send114(changes, publish, report) {
    var M = MODAL, keys = Object.keys(changes), out = {}, sent = [];
    keys.forEach(function (k) {
      var camel = CREATE_KEY_MAP[k], fld = fieldOf(k), v = changes[k];
      if (!camel) { report.notSaved.push(fld ? fld.l : k); return; }   // nothing writes it: never "saved"
      sent.push(k);
      if (fld && fld.t === 'switch') out[camel] = (v === true || v === 'true' || v === '1') ? '1' : '0';
      else if (fld && fld.t === 'option') out[camel] = optIdOf(k, v);
      else out[camel] = v == null ? '' : v;
    });
    // 114 has no category lookup, so the parent name comes from here.
    if (Object.prototype.hasOwnProperty.call(changes, 'major-category')) {
      var mj = REF_DATA.majors.find(function (m) { return m.id === changes['major-category']; });
      out.parentCategoryName = mj ? mj.name : '';
    }
    if (!sent.length) return Promise.resolve();
    var payload = { action: 'update', titleSlug: CFG.titleSlug, taItemId: CFG.taItemId, publisherId: PUBLISHER_ID,
                    customerId: M.custId, publish: !!publish, fieldData: out, source: 'client-manager-v' + CM_VERSION };
    return fetch(CFG.updateUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (body) {
        var j; try { j = JSON.parse(body); } catch (e) { j = null; }
        if (!j || j.ok !== true) {
          console.warn('[CLIENT MGR] Unexpected save response:', body);
          throw new Error('Save was not confirmed — check Make execution history.');
        }
        var echoed = j.fieldData || j.customer || null;
        if (!echoed || typeof echoed !== 'object') throw new Error('Save returned no field data to verify against.');
        var c = CUSTOMERS.find(function (x) { return x.id === M.custId; });
        sent.forEach(function (k) {
          var wf = CM_TO_WF[k], fld = fieldOf(k);
          var want = (fld && fld.t === 'option') ? optIdOf(k, changes[k]) : changes[k];
          if (wf && Object.prototype.hasOwnProperty.call(echoed, wf) && cmSameValue(want, echoed[wf])) {
            report.saved.push(k);
            if (c && !isCurAd(fld)) c[k] = changes[k];
            M.orig[k] = changes[k];
          } else report.notSaved.push(fld ? fld.l : k);
        });
        // v1.2.3 — the derived fields, reconciled from what Webflow stored.
        ALL_FIELDS.forEach(function (f) {
          if (f.t !== 'auto' && f.t !== 'readonly') return;
          var wf = CM_TO_WF[f.s] || f.s;
          if (!Object.prototype.hasOwnProperty.call(echoed, wf)) return;
          var stored = echoed[wf];
          if (stored === null || typeof stored === 'object') return;
          M.orig[f.s] = stored; M.edit[f.s] = stored;
          if (c) c[f.s] = stored;
        });
        if (report.notSaved.length) console.warn('[CLIENT MGR] Not confirmed by server:', report.notSaved, 'echoed:', echoed);
      });
  }

  // v1.0.16: maps internal CMS slugs → the camelCase keys the
  // 111_IBX_createEditCustomer webhook expects (from blueprint).
  // Dropdowns send their label ("Active","Regular"); the scenario's
  // switch() resolves option IDs. Switches send booleans.
  var CREATE_KEY_MAP = {
    'name':                              'name',
    'customer-short-code':               'shortCode',
    'logo-initials':                     'logoInitials',
    'logo-link':                         'logoLink',
    'customer-type':                     'customerType',
    'client-status':                     'clientStatus',
    'profile-status':                    'profileStatus',
    'expert-contributor':                'expertContributor',
    'hide-from-directory':               'hideFromDirectory',
    'featured-listing':                  'featuredListing',
    'major-category':                    'majorCategory',
    'business-category':                 'businessCategory',
    'address':                           'address',
    'address-2':                         'address2',
    'city-st-zip':                       'cityStZip',
    'neighborhood':                      'neighborhood',
    'business-website':                  'website',
    'business-phone':                    'phone',
    'business-email':                    'email',
    'tagline':                           'tagline',
    'long-description':                  'longDescription',
    'services':                          'services',
    'txa-services-1':                    'txa1',
    'txa-services-2':                    'txa2',
    'txa-services-3':                    'txa3',
    'txa-services-4':                    'txa4',
    'txa-services-5':                    'txa5',
    'txa-services-6':                    'txa6',
    'facebook':                          'facebook',
    'instagram':                         'instagram',
    'brand-color-main':                  'brandColorMain',      // v1.4.5 (114 v1.2)
    'brand-color-accent':                'brandColorAccent',
    'brand-color-evidence':              'brandColorEvidence',
    'brand-font-heading':                'brandFontHeading',    // v1.4.11 (114 v1.3)
    'brand-font-body':                   'brandFontBody',
    'logo-link-light':                   'logoLinkLight',
    'tiktok':                            'tiktok',
    'youtube':                           'youtube',
    'linkedin':                          'linkedin',
    'x':                                 'x',
    'pinterest':                         'pinterest',
    'houzz':                             'houzz',
    'default-art-ad-get':                'defaultArtAdGet',
    'default-sponsorship-ad-link-ulc':   'defaultSponsorshipAd',
    // v1.2.4 — Scenario 114 only (Add mode never sends these)
    'current-banner-ad':                 'currentBannerAd',
    'current-sidebar-ad':                'currentSidebarAd',
    'current-splash-ad':                 'currentSplashAd',
    'current-text-ad':                   'currentTextAd'
  };

  // v1.4.22 · read a new customer's website for pictures (Pieces tab → To check). Fire and forget; a failure only logs.
  function autoReadSite(custId, site) {
    if (!custId || !String(site || '').trim()) return;
    if (!window.IxPieces || typeof window.IxPieces.readSite !== 'function') { console.warn('[CLIENT MGR] ix-pieces v1.0.3+ is not on this page, so the new customer\u2019s website was not read.'); return; }
    window.IxPieces.readSite(custId).then(function (j) {
      var r = (j && j.read) || {};
      console.log('[CLIENT MGR] Website read for ' + custId + ': ' + (r.status || '?') + (r.added != null ? ', ' + r.added + ' to check' : '') + (r.error ? ' (' + r.error + ')' : ''));
    }, function (e) { console.warn('[CLIENT MGR] Website read for ' + custId + ' failed: ' + ((e && e.message) || e)); });
  }

  // v1.4.17 · Add client without the form (the Allocator's Create). Same path as the form, step by step.
  window.CmQuickCreate = function (pre) {
    pre = pre || {};
    var wait = function (test, ms) { return new Promise(function (res) { var t0 = Date.now(); (function tick() { if (test() || Date.now() - t0 > ms) { res(); return; } setTimeout(tick, 200); })(); }); };
    var notes = [];
    if (MODAL && MODAL.mode !== 'add' && dirtyCount() > 0) return Promise.reject(new Error('A client on the Clients tab has unsaved changes. Save or cancel them first.'));
    MODAL = null;
    window.cmAddClient();
    var M = MODAL; if (!M) return Promise.reject(new Error('The Add client form could not be opened.'));
    M.quick = true;
    var put = function (slug, v) { v = String(v == null ? '' : v).trim(); if (v) M.edit[slug] = v; };
    put('name', pre.name); put('business-website', pre.website); put('business-phone', pre.phone); put('business-email', pre.email);
    put('address', pre.address); put('city-st-zip', pre.cityStZip);
    var site = String(pre.website || '').trim();
    var step = Promise.resolve();
    if (site && CFG.extractClientUrl) {
      M.scrapeUrl = /^https?:\/\//i.test(site) ? site : 'https://' + site;
      renderModal();
      step = step.then(function () {
        window.cmScrapeClient();
        return wait(function () { return MODAL !== M || M.scrapeState !== 'loading'; }, 60000);
      }).then(function () {
        if (M.scrapeState === 'error') notes.push('The website read failed: ' + (M.scrapeError || 'no answer') + '.');
        return wait(function () { return MODAL !== M || !M.brand || M.brand.state !== 'finding'; }, 60000);
      });
    } else notes.push(site ? 'TA_CONFIG.extractClientUrl is not set, so the website was not read.' : 'No website was found on the ad, so only what the ad shows was filled.');
    return step.then(function () {
      if (MODAL !== M) throw new Error('The Add client form was closed while it was being filled.');
      if (pre.name && !M.edit.name) M.edit.name = pre.name;
      window.cmDoCreate();
      return wait(function () { return MODAL !== M || M.createState === 'done' || M.createState === 'error'; }, 90000);
    }).then(function () {
      if (M.createState === 'error') throw new Error(M.createError || 'Create failed.');
      if (M.createState !== 'done' || !M.newId) throw new Error('Scenario 111 did not return the new customer in time. Check the Clients tab before trying again.');
      if (M.brandSaveErr) notes.push(M.brandSaveErr);
      var filled = ALL_FIELDS.filter(function (fx) { var v = M.edit[fx.s]; return v !== '' && v !== false && v != null && ['publisher', 'titles-admin'].indexOf(fx.s) < 0; }).map(function (fx) { return fx.l; });
      if (M.brandSaved) filled.push('brand colours');
      var out = { id: M.newId, name: M.createName || M.edit.name || pre.name || '', filled: filled, notes: notes };
      if (MODAL === M) { MODAL = null; try { render(); } catch (x) {} }
      return out;
    }, function (e) { if (MODAL === M) { MODAL = null; try { render(); } catch (x) {} } throw e; });
  };

  window.cmDoCreate = function () {
    if (!MODAL || MODAL.mode !== 'add') return;
    if (MODAL.createState === 'creating' || MODAL.createState === 'colours') return;  // guard double-click

    // Validation — inline, no alert()
    var name = (MODAL.edit['name'] || '').trim();
    if (!name) {
      MODAL.createState = 'error';
      MODAL.createError = 'Customer Name is required.';
      renderModal();
      return;
    }
    if (!CFG.webhookUrl) {
      MODAL.createState = 'error';
      MODAL.createError = 'Create endpoint not configured (TA_CONFIG.clientManagerWebhook).';
      renderModal();
      return;
    }
    // v1.4.8 — brand colours must be 6-digit hex or empty.
    var bv = MODAL.brand ? MODAL.brand.val : {};
    if (!brandOk(bv.main) || !brandOk(bv.accent)) {
      MODAL.createState = 'error';
      MODAL.createError = 'Brand colour ' + (!brandOk(bv.main) ? 'Main' : 'Accent') + ' must be a 6-digit hex like #346667, or empty.';
      renderModal();
      return;
    }
    if (MODAL.brand && MODAL.brand.state === 'finding') {
      MODAL.createState = 'error';
      MODAL.createError = 'Brand colours are still being found. Create again in a moment.';
      renderModal();
      return;
    }
    var brandSave = brandAddSave();

    // Build webhook payload in the camelCase contract the scenario reads.
    var body = { titleSlug: CFG.titleSlug, taItemId: CFG.taItemId, publisherId: PUBLISHER_ID || ((document.querySelector('#title-admin-id') || { getAttribute: function () { return ''; } }).getAttribute('data-pub') || ''), publish: false };   // v1.4.19: from a customer row, else the title-admin element (a title with no clients yet)
    Object.keys(CREATE_KEY_MAP).forEach(function (slug) {
      var wireKey = CREATE_KEY_MAP[slug];
      var v = MODAL.edit[slug];
      if (v === undefined || v === null) return;
      if (typeof v === 'boolean') { body[wireKey] = v; return; }
      v = String(v).trim();
      var fdef = ALL_FIELDS.filter(function (x) { return x.s === slug; })[0];   // v1.4.18: link fields need a full address
      if (v !== '' && fdef && fdef.t === 'link' && !/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
      if (v !== '') body[wireKey] = v;
    });
    // v1.4.8 — colours are written by 114 after the create, never by 111.
    ['brandColorMain', 'brandColorAccent', 'brandColorEvidence',
     'brandFontHeading', 'brandFontBody', 'logoLinkLight'].forEach(function (k) { delete body[k]; });   // v1.4.12: whole Brand kit via 114
    // v1.4.10 — choice fields are written by 114 as Webflow option ids, never by 111's typed list.
    var OPT_KEYS = ALL_FIELDS.filter(function (f) { return f.t === 'option' && CREATE_KEY_MAP[f.s]; }).map(function (f) { return f.s; });
    var optSave = {};
    OPT_KEYS.forEach(function (k) {
      delete body[CREATE_KEY_MAP[k]];
      var v = String(MODAL.edit[k] == null ? '' : MODAL.edit[k]).trim();
      if (v) optSave[k] = v;
    });

    MODAL.createState = 'creating';
    MODAL.createError = '';
    renderModal();

    fetch(CFG.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
      .then(function (res) {
        return res.text().then(function (t) { try { return JSON.parse(t); } catch (e) { throw new Error('Scenario 111 did not create the client. It answered: "' + String(t || '').slice(0, 160) + '". See its history in Make.'); } });   // v1.4.18
      })
      .then(function (data) {
        if (!data || !data.ok) throw new Error((data && data.error) || 'Create failed. Please try again.');
        // Success — driven by Make response.
        var cust = data.customer || {};
        MODAL.createName = cust.name || name;
        MODAL.createPublished = !!body.publish;
        // Add the new record to the in-memory list so it appears on close.
        var newRec = { id: cust.id || ('new-' + Date.now()) };
        ALL_FIELDS.forEach(function (f) { newRec[f.s] = MODAL.edit[f.s]; });
        if (cust.id) newRec['self-this-item-id'] = cust.id;
        CUSTOMERS.push(newRec);
        MODAL.newId = cust.id || '';
        autoReadSite(cust.id, MODAL.edit['business-website']);   // v1.4.22: no wait
        // v1.4.10 — one 114 write finishes the record: choice fields (option ids) and brand colours.
        if (!brandSave && !Object.keys(optSave).length) return cust;
        if (!cust.id) { MODAL.brandSaveErr = 'Scenario 111 did not return the new customer\u2019s id, so ' + finishWhat(brandSave, optSave) + ' could not be saved.'; return cust; }
        if (!CFG.updateUrl) { MODAL.brandSaveErr = 'TA_CONFIG.makeUpdateCustomer is not set, so ' + finishWhat(brandSave, optSave) + ' could not be saved.'; return cust; }
        MODAL.createState = 'colours';
        renderModal();
        return finish114(newRec, brandSave, optSave, !!body.publish)
          .then(function () { MODAL.brandSaved = !!brandSave; return cust; })
          .catch(function (e) { MODAL.brandSaveErr = (e && e.message) || 'Scenario 114 failed.'; return cust; });
      })
      .then(function (cust) {
        if (!cust) return;
        MODAL.createState = 'done';
        renderModal();
        if (MODAL.brandSaveErr) return;   // v1.4.8: stay on the card so the error is read
        // v1.4.10 — stay on the Clients tab and open the new client's record (ruled 6 Nov).
        var nid = MODAL.newId;
        if (nid && CUSTOMERS.some(function (x) { return x.id === nid; })) {
          if (!MODAL.quick) setTimeout(function () { MODAL = null; window.cmEdit(nid); }, 700);   // brief beat so the success state is seen (v1.4.17: not for CmQuickCreate)
        }
      })
      .catch(function (err) {
        MODAL.createState = 'error';
        MODAL.createError = (err && err.message) ? err.message : 'Create failed. Please try again.';
        renderModal();
      });
  };

  // ── CSS ──
  function getCss() {
    return [
      /* v1.1.2: local .cm-hdr/.cm-hdr-l rules REMOVED. Markup now
         uses the shared .ix-hdr family (title-admin-page-design
         v1.4.20 s3). Re-adding local overrides here re-forks the
         header - don't. */
      '.cm-add-btn{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;padding:6px 14px;border-radius:3px;border:1.5px solid #1a3a3a;background:#fff;color:#1a3a3a;cursor:pointer;transition:all .15s}',
      '.cm-add-btn:hover{background:#1a3a3a;color:#f0edd8}',

      '.cm-tb{display:flex;gap:6px;margin-bottom:8px;align-items:center;flex-wrap:wrap}',
      '.cm-fp{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;padding:5px 12px;border-radius:3px;border:1.5px solid #e0ddd0;background:transparent;color:#5a6a5a;cursor:pointer;transition:all .15s}',
      '.cm-fp:hover{border-color:#c4a35a}',
      '.cm-fp.on{background:#1a3a3a;color:#fff;border-color:transparent}',
      '.cm-fp.gn{background:#1e7e4a;color:#fff;border-color:transparent}',
      '.cm-fp.bl{background:#1a5276;color:#fff;border-color:transparent}',
      '.cm-fp.am{background:#c07010;color:#fff;border-color:transparent}',
      '.cm-fp.rd{background:#c0392b;color:#fff;border-color:transparent}',
      '.cm-sp{flex:1}',
      /* v1.4.5 — brand colours view */
      '.cm-brow{display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:0 2px;min-height:34px}',
      '.cm-bsum{font-size:12px;color:#5a6478;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cm-bsum b{color:#1a3a3a}',
      '.cm-bgo{height:32px;padding:0 16px;border-radius:8px;border:0;background:linear-gradient(135deg,#5B7FFF,#4060DD);color:#fff;font-weight:600;font-size:12.5px;cursor:pointer;white-space:nowrap}',
      '.cm-bgo:disabled{background:#C9D2F5;cursor:not-allowed}',
      '.cm-bstop{height:32px;padding:0 14px;border-radius:8px;border:1.5px solid #c0392b;background:#fff;color:#c0392b;font-weight:600;font-size:12.5px;cursor:pointer}',
      '.cm-bprog{border:1px solid #CBD6FF;background:#fff;border-radius:8px;padding:10px 14px;margin-bottom:12px}',
      '.cm-bprog .t{font-size:12.5px;color:#1e2a3a;display:flex;gap:14px;align-items:center}',
      '.cm-bprog .t b{color:#3F57B0}',
      '.cm-bprog .bar{height:6px;border-radius:3px;background:#E3E9FF;margin-top:8px;overflow:hidden}',
      '.cm-bprog .bar i{display:block;height:100%;background:#5B7FFF;border-radius:3px;transition:width .3s}',
      '.cm-bprog .w{font-size:11.5px;color:#8a6e2e;margin-top:6px}',
      '.cm-bhexw{display:flex;align-items:center;gap:7px}',
      '.cm-bsw{width:20px;height:20px;border-radius:4px;border:1px solid rgba(0,0,0,.15);flex:none}',
      '.cm-bsw.none{background:repeating-linear-gradient(45deg,#f1ede2 0 4px,#fff 4px 8px)}',
      '.cm-bhex{width:84px;height:28px;border:1px solid #DDD9C8;border-radius:6px;padding:0 7px;font:12px ui-monospace,Menlo,monospace;color:#1e2a3a;background:#fff}',
      '.cm-bhex.dirty{border-color:#C4A35A;box-shadow:0 0 0 3px rgba(196,163,90,.20)}',
      '.cm-bhex.bad{border-color:#c0392b}',
      '.cm-brv{background:none;border:0;padding:0 2px;font-size:10.5px;color:#5a6478;text-decoration:underline;cursor:pointer}',
      '.cm-bev{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#5a6478}',
      '.cm-bst{display:inline-block;font-size:11px;font-weight:600;padding:2px 9px;border-radius:10px;white-space:nowrap}',
      '.cm-bst.gn{background:#E6F2EC;color:#1F7A5C}.cm-bst.am{background:#FBF3DF;color:#6F5722}.cm-bst.bl{background:#EEF2FF;color:#3F57B0}.cm-bst.rd{background:#FBEAE7;color:#C0392B}.cm-bst.gy{background:#F1EDE2;color:#6B7280}',
      '.cm-bsave{position:sticky;bottom:0;display:flex;align-items:center;justify-content:flex-end;gap:12px;padding:10px 4px;background:linear-gradient(rgba(255,255,255,0),#fff 30%)}',
      '.cm-bsave .n{font-size:12.5px;color:#8a6e2e;font-weight:600}',
      '.cm-bsave .cx{background:none;border:0;color:#8a6e2e;text-decoration:underline;font-size:12.5px;cursor:pointer}',
      '.cm-sr{font-family:"DM Sans",sans-serif;font-size:12px;padding:5px 10px 5px 28px;border:1.5px solid #d8d4c4;border-radius:3px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'13\' height=\'13\' fill=\'none\' stroke=\'%238a8a7a\' stroke-width=\'1.5\'%3E%3Ccircle cx=\'5.5\' cy=\'5.5\' r=\'4\'/%3E%3Cline x1=\'8.5\' y1=\'8.5\' x2=\'12\' y2=\'12\'/%3E%3C/svg%3E") no-repeat 8px center;color:#1a3a3a;outline:none;width:200px}',
      '.cm-sr:focus{border-color:#1a3a3a}',

      '.cm-mr{display:flex;align-items:center;gap:10px;margin-bottom:14px;padding:0 2px}',
      '.cm-mt{display:inline-flex;align-items:center;gap:6px;cursor:pointer;-webkit-user-select:none;user-select:none}',
      '.cm-mc{width:14px;height:14px;accent-color:#c07010;cursor:pointer}',
      '.cm-ml{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;color:#5a6a5a}',
      '.cm-mt.ac .cm-ml{color:#c07010;font-weight:600}',
      '.cm-mn{font-family:"DM Mono",monospace;font-size:9px;color:#a0a090;background:#f0ede4;padding:1px 6px;border-radius:2px}',
      '.cm-mt.ac .cm-mn{background:#fdf6e8;color:#c07010}',

      '.cm-sb{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#1a3a3a;color:#f0edd8;border-radius:6px;margin-bottom:10px;font-size:12px}',
      '.cm-sn{font-family:"DM Mono",monospace;font-size:11px;font-weight:600}',
      '.cm-ss{flex:1}',
      '.cm-sd{border:none;opacity:.7;font-size:10px;cursor:pointer;background:none;color:#f0edd8;font-family:"DM Mono",monospace}',
      '.cm-sd:hover{opacity:1}',

      '.cm-tw{border:1.5px solid #e0ddd0;border-radius:5px;overflow:hidden;background:#fff}',
      '.cm-tbl{width:100%;border-collapse:collapse;table-layout:fixed}',
      '.cm-tbl thead th{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a7a;background:#f6f4ee;padding:9px 12px;text-align:left;border-bottom:1.5px solid #e0ddd0;cursor:pointer;-webkit-user-select:none;user-select:none;white-space:nowrap;transition:color .12s}',
      '.cm-tbl thead th:hover{color:#1a3a3a}',
      '.cm-th.cm-so{color:#1a3a3a;font-weight:600}',
      '.cm-ar{font-size:9px;margin-left:3px;opacity:.5}',
      '.cm-so .cm-ar{opacity:1}',
      '.cm-c0{width:36px;cursor:default!important}',
      '.cm-c5{width:70px;cursor:default!important}',
      '.cm-tbl tbody tr{border-bottom:1px solid #f0ede4;transition:background .1s}',
      '.cm-tbl tbody tr:last-child{border-bottom:none}',
      '.cm-tbl tbody tr:hover{background:#fdfcf8}',
      '.cm-tbl tbody tr.cm-sl{background:#faf5e8}',
      '.cm-tbl td{padding:9px 12px;font-size:12px;vertical-align:middle}',
      '.cm-ck{width:15px;height:15px;accent-color:#1a3a3a;cursor:pointer}',
      '.cm-cn{font-weight:600;color:#1a3a3a}',
      '.cm-cc{font-size:9px;font-family:"DM Mono",monospace;color:#a0a090;margin-top:1px}',
      '.cm-pill{font-family:"DM Mono",monospace;font-size:9px;padding:3px 9px;border-radius:3px;letter-spacing:.03em;display:inline-block;white-space:nowrap}',
      '.cm-pill.sa{background:#e8f5e9;color:#1e7e4a;border:1px solid #c8e6c9}',
      '.cm-pill.sps{background:#fdf6e8;color:#c07010;border:1px solid #f0dbb0}',
      '.cm-pill.spr{background:#eaf2fb;color:#1a5276;border:1px solid #b8d4f0}',
      '.cm-pill.si{background:#fdf0ef;color:#c0392b;border:1px solid #f0c4c0}',
      '.cm-pill.ta2{background:#eef6f1;color:#2d6a4f;border:1px solid #c8e6c9}',
      '.cm-pill.tc2{background:#f3eefb;color:#6b2fa0;border:1px solid #d8c8f0}',
      '.cm-pill.ts2{background:#fdf8e8;color:#8a6400;border:1px solid #f0dbb0}',
      '.cm-pd{display:inline-flex;align-items:center;gap:5px;font-family:"DM Mono",monospace;font-size:10px;white-space:nowrap}',
      '.cm-dt{width:8px;height:8px;border-radius:50%;flex-shrink:0}',
      '.cm-dt.do{background:#1e7e4a}',
      '.cm-dt.dw{background:#c07010}',
      '.cm-eb{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.04em;padding:4px 10px;border-radius:3px;border:1.5px solid #e0ddd0;background:#fff;color:#5a6a5a;cursor:pointer;transition:all .12s;white-space:nowrap}',
      '.cm-eb:hover{border-color:#1a3a3a;color:#1a3a3a}',
      '.cm-er td{text-align:center;padding:32px;color:#8a8a7a;font-family:"DM Mono",monospace;font-size:11px}',

      // Modal
      '.cm-mh{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1.5px solid #e0ddd0;background:#f6f4ee}',
      '.cm-mh-l{display:flex;align-items:center;gap:10px}',
      '.cm-mh-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff}',
      '.cm-mh-n{font-size:15px;font-weight:700;color:#1a3a3a}',
      '.cm-mh-s{font-size:9px;font-family:"DM Mono",monospace;color:#8a8a7a;margin-top:1px}',
      '.cm-mx{font-family:"DM Mono",monospace;font-size:11px;color:#c0392b;cursor:pointer;background:none;border:none;padding:4px 8px}',
      '.cm-mx:hover{opacity:.7}',
      '.cm-mb{padding:18px 0}',
      // v1.4.0: the client page, Publisher Portal look (ps-shell v1.0.2), scoped to .cm-pl (HC-P-CM140-3)
      '.cm-pl{--pl-ground:#FAF6EE;--pl-ground-2:#F1ECE2;--pl-paper:#fff;--pl-ink:#22252B;--pl-ink-2:#3A3E46;--pl-muted:#5A5E66;--pl-rule:#D9D2C3;--pl-rule-soft:#ECE6DA;--pl-hover:#FBF8F2;--pl-blue:#5B7FFF;--pl-blue-text:#3550C8;--pl-coral:#F48164;--pl-red:#DF4128;--pl-red-deep:#C2271A;--pl-red-pale:#FBE3DD;--pl-green:#0F5C3F;--pl-green-pale:#E2F1E9;--pl-amber:#7A4E12;--pl-gold:#C4A35A;--pl-serif:Newsreader,Georgia,serif;--pl-caps:"Josefin Sans",system-ui,sans-serif;--pl-sans:Sen,system-ui,sans-serif;background:var(--pl-ground) !important;color:var(--pl-ink);font-family:var(--pl-sans) !important;padding:6px 22px 0;max-width:none}',
      '.cm-pl *{font-family:inherit}',
      '.cm-pl .cm-back{font-family:var(--pl-sans) !important;font-size:12.5px;color:var(--pl-blue-text) !important;margin:6px 0 14px}',
      '.cm-pl .cm-hdr{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}',
      '.cm-pl .cm-eyebrow{font-family:var(--pl-caps) !important;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--pl-muted) !important}',
      '.cm-pl .cm-h1{margin:4px 0 8px;font-family:var(--pl-serif) !important;font-weight:400;font-size:40px;line-height:1;letter-spacing:-.5px;color:var(--pl-ink) !important}',
      '.cm-pl .cm-facts{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--pl-muted);align-items:center}',
      '.cm-pl .cm-hdr-r{display:flex;gap:10px;align-items:center;margin-bottom:6px}',
      '.cm-pl .cm-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:600}',
      '.cm-pl .cm-chip.ok{color:var(--pl-green);background:var(--pl-green-pale)}',
      '.cm-pl .cm-chip.warn{color:var(--pl-red-deep);background:var(--pl-red-pale)}',
      '.cm-pl .cm-chip.plain{color:var(--pl-muted);background:var(--pl-ground-2)}',
      '.cm-pl .cm-chip.wait{color:#6E5212;background:#F3EBD8}',   // v1.4.20
      '.cm-pl .cm-tabs{display:flex;gap:28px;margin:22px 0 0;border-bottom:1px solid var(--pl-rule)}',
      '.cm-pl .cm-tab{font-family:var(--pl-caps) !important;font-size:14px;font-weight:600;letter-spacing:2px;text-transform:uppercase;padding:0 0 10px;background:none !important;border:0;border-bottom:3px solid transparent;margin-bottom:-1px;color:var(--pl-muted) !important;cursor:pointer;display:flex;align-items:center;gap:6px}',
      '.cm-pl .cm-tab.on{color:var(--pl-ink) !important;border-bottom-color:var(--pl-coral)}',
      '.cm-pl .cm-ct{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--pl-coral);color:#fff;font-family:var(--pl-sans) !important;font-size:11px;letter-spacing:0}',
      '.cm-pl .cm-pane{padding:20px 0 24px}',
      '.cm-pl .cm-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}',
      '.cm-pl .cm-span-4{grid-column:span 4}.cm-pl .cm-span-5{grid-column:span 5}.cm-pl .cm-span-6{grid-column:span 6}.cm-pl .cm-span-7{grid-column:span 7}.cm-pl .cm-span-8{grid-column:span 8}',
      '.cm-rec.cm-pl{max-width:none !important;width:100%;box-sizing:border-box}',
      '@media (min-width:1500px){.cm-pl .cm-grid.acct>.cm-card{grid-column:span 4}}',
      '@media (max-width:900px){.cm-pl .cm-grid>.cm-card{grid-column:span 12}}',
      '.cm-pl .cm-tab{border-radius:0 !important}',
      '.cm-pl img.cm-logo-read{display:block;width:auto !important;height:auto !important;max-width:200px !important;max-height:64px !important;object-fit:contain;padding:4px;border:1px solid var(--pl-rule-soft);background:#fff}',
      '.cm-pl .cm-kv dd.lnk{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cm-pl .cm-card{border:1px solid var(--pl-rule);background:var(--pl-paper) !important;padding:14px 18px 16px;min-width:0}',
      '.cm-pl .cm-card.attn{border-top:3px solid var(--pl-coral)}',
      '.cm-pl .cm-card.dirty{border-color:var(--pl-gold)}',
      '.cm-pl .cm-card h3{margin:0 0 10px;font-family:var(--pl-caps) !important;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--pl-muted) !important;display:flex;justify-content:space-between;align-items:center;gap:8px}',
      '.cm-pl .cm-lk{font-family:var(--pl-sans) !important;font-size:12.5px;font-weight:600;color:var(--pl-blue-text) !important;background:none !important;border:0;padding:0;cursor:pointer;letter-spacing:0;text-transform:none}',
      '.cm-pl .cm-lk:hover{text-decoration:underline}',
      '.cm-pl .cm-lk-q{color:var(--pl-muted) !important;font-weight:400}',
      '.cm-pl .cm-cancel{font-size:12.5px;color:var(--pl-red-deep) !important;background:none !important;border:0;padding:0;cursor:pointer;text-decoration:underline}',
      '.cm-pl .cm-quiet{color:var(--pl-muted);font-size:13px}',
      '.cm-pl .cm-err{color:var(--pl-red-deep);font-size:13px;font-weight:600}',
      '.cm-pl .cm-todo{list-style:none;margin:0;padding:0}',
      '.cm-pl .cm-todo li{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--pl-rule-soft);font-size:14px}',
      '.cm-pl .cm-todo li:first-child{border-top:0}',
      '.cm-pl .cm-act{margin-left:auto;flex:none}',
      '.cm-pl .cm-dot{width:9px;height:9px;border-radius:50%;flex:none}',
      '.cm-pl .cm-dot.s{background:var(--pl-coral)}.cm-pl .cm-dot.g{background:var(--pl-gold)}.cm-pl .cm-dot.q{background:var(--pl-rule)}',
      '.cm-pl .cm-cm{font-size:13.5px;margin-bottom:10px}',
      '.cm-pl .cm-board{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 4px}',
      '.cm-pl .cm-b{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--pl-green)}',
      '.cm-pl .cm-b.ran{background:var(--pl-green)}',
      '.cm-pl .cm-b.pl{background:repeating-linear-gradient(45deg,var(--pl-green) 0 2px,var(--pl-green-pale) 2px 4px)}',
      '.cm-pl .cm-b.due{background:var(--pl-coral);border-color:var(--pl-coral)}',
      '.cm-pl .cm-b.miss{border-color:var(--pl-red);border-width:2px}',
      '.cm-pl .cm-b.tc{border-color:var(--pl-rule)}',
      '.cm-pl .cm-sum{font-size:12.5px;color:var(--pl-muted)}',
      '.cm-pl .cm-bar{display:flex;width:120px;height:9px;border-radius:5px;overflow:hidden;background:var(--pl-rule-soft)}',
      '.cm-pl .cm-bar i{display:block;height:100%}',
      '.cm-pl .cm-bar i.ran{background:var(--pl-green)}.cm-pl .cm-bar i.pl{background:repeating-linear-gradient(45deg,var(--pl-green) 0 2px,var(--pl-green-pale) 2px 4px)}.cm-pl .cm-bar i.due{background:var(--pl-coral)}.cm-pl .cm-bar i.miss{background:var(--pl-red)}',
      '.cm-pl .cm-run{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}',
      '.cm-pl .cm-slot{border:1px solid var(--pl-rule-soft);padding:10px;background:var(--pl-hover) !important;min-width:0}',
      '.cm-pl .cm-k{font-family:var(--pl-caps) !important;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--pl-muted);margin-bottom:7px}',
      '.cm-pl .cm-w{font-size:12.5px;font-weight:600;margin-top:7px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.cm-pl .cm-emptybox{border:1.5px dashed var(--pl-rule);color:var(--pl-muted);font-size:12.5px;display:flex;align-items:center;justify-content:center;background:var(--pl-paper) !important;min-height:48px}',
      '.cm-pl .cm-ca-img{max-width:100%;max-height:72px;border:1px solid var(--pl-rule-soft);border-radius:0}',
      '.cm-pl .cm-ca-img--sidebar{max-height:120px}',
      '.cm-pl .cm-ca-txt{display:block;max-width:none;font-size:12.5px;color:var(--pl-ink-2);background:var(--pl-paper);border:1px solid var(--pl-rule-soft);padding:8px}',
      '.cm-pl .cm-kv{display:grid;grid-template-columns:130px minmax(0,1fr);gap:7px 12px;margin:0;font-size:14px}',
      '.cm-pl .cm-kv dt{font-size:12.5px;color:var(--pl-muted);padding-top:1px}',
      '.cm-pl .cm-kv dd{margin:0;min-width:0;overflow-wrap:anywhere}',
      '.cm-pl .cm-kv dd.chg{box-shadow:inset 3px 0 0 var(--pl-gold);padding-left:8px}',
      '.cm-pl .cm-run4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}',   // v1.4.36
      '.cm-pl .cm-run4 > .cm-run{display:grid !important;grid-template-columns:minmax(0,1fr) !important;grid-template-rows:auto 220px auto;grid-auto-flow:row !important;height:340px;margin:0 !important;overflow:hidden;align-content:start}',
      '.cm-pl .cm-run h3{margin-bottom:12px}',
      '.cm-pl .cm-run-pic{display:flex;align-items:center;justify-content:center;background:var(--pl-ground) !important;border:1px solid var(--pl-rule-soft);overflow:hidden;padding:12px}',
      '.cm-pl .cm-run-pic img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block;box-shadow:0 1px 3px rgba(0,0,0,.12)}',
      '.cm-pl .cm-run-pic .cm-ca-txt{font-size:14px;line-height:1.5;color:var(--pl-ink-2);text-align:left;max-width:100%}',
      '.cm-pl .cm-run-none{border:1px dashed var(--pl-rule) !important;background:transparent !important}',
      '.cm-pl .cm-run-ft{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;padding-top:12px}',
      '.cm-pl .cm-run-nm{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cm-pl .cm-run-mt{display:flex;align-items:center;gap:10px;white-space:nowrap}',
      '.cm-pl .cm-shape{display:grid;grid-template-columns:210px minmax(0,1fr);gap:20px;padding:18px 0;border-top:1px solid var(--pl-rule-soft)}',
      '.cm-pl .cm-shape:first-child{border-top:0;padding-top:4px}',
      '.cm-pl .cm-lbl{font-family:var(--pl-serif) !important;font-size:22px;color:var(--pl-ink);line-height:1.1}',
      '.cm-pl .cm-sub{font-size:12.5px;color:var(--pl-muted);margin-top:6px;line-height:1.45}',
      '.cm-pl .cm-vers{display:flex;gap:12px;overflow-x:auto;padding-bottom:4px}',
      '.cm-pl .cm-ver{flex:none;width:240px;border:1px solid var(--pl-rule);padding:8px;background:var(--pl-paper) !important}',
      '.cm-pl .cm-ver.cur{border:2px solid var(--pl-green)}',
      '.cm-pl .cm-ver.wait{background:var(--pl-ground) !important}',
      '.cm-pl .cm-ver.wait .cm-ca-img{opacity:.55}',
      '.cm-pl .cm-ver.gold{border:2px solid var(--pl-gold) !important;box-shadow:0 0 0 3px rgba(196,163,90,.12)}',
      '.cm-pl .cm-nm{font-size:13px;font-weight:600;margin-top:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cm-pl .cm-mt{font-size:12px;color:var(--pl-muted);margin-top:1px}',
      '.cm-pl .cm-vrow{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;min-height:20px}',
      '.cm-pl .cm-tblw{overflow-x:auto}',
      '.cm-pl .cm-rtbl{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--pl-paper)}',
      '.cm-pl .cm-rtbl th{font-weight:600;font-size:11.5px;color:var(--pl-muted);text-align:left;padding:8px 6px;background:var(--pl-ground-2) !important;border-bottom:1px solid var(--pl-rule);white-space:nowrap}',
      '.cm-pl .cm-rtbl td{padding:7px 6px;border-top:1px solid var(--pl-rule-soft);white-space:nowrap}',
      '.cm-pl .cm-placeholder{border:1.5px dashed var(--pl-rule);padding:32px;text-align:center;color:var(--pl-muted);font-size:14px;line-height:1.55;background:var(--pl-paper) !important}',
      '.cm-pl .cm-placeholder b{font-family:var(--pl-serif) !important;font-weight:500;font-size:20px;color:var(--pl-ink)}',
      '.cm-pl .cm-gr{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 12px}',
      '.cm-pl .cm-gi-l{font-family:var(--pl-sans) !important;font-size:12px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--pl-muted)}',
      '.cm-pl .cm-gi-v,.cm-pl .cm-esel,.cm-pl .cm-ei,.cm-pl .cm-ein,.cm-pl textarea,.cm-pl input,.cm-pl select{font-family:var(--pl-sans) !important}',
      '.cm-save .cm-mf-i{font-weight:400}',   // v1.4.37: the rail itself is ix-save-rail's CSS
      '.cm-pl .cm-mf-dc{font-family:var(--pl-sans) !important;font-size:12.5px;color:var(--pl-muted)}',
      '.cm-pl .has-changes .cm-mf-dc{color:var(--pl-amber);font-weight:600}',
      '.cm-pl .cm-pbtn{font-family:var(--pl-sans) !important;font-size:13px;font-weight:600;letter-spacing:0;padding:7px 18px;border-radius:999px;border:1.5px solid var(--pl-blue);background:var(--pl-blue) !important;color:#fff !important;cursor:pointer}',
      '.cm-pl .cm-pbtn.ghost{background:var(--pl-paper) !important;color:var(--pl-blue-text) !important}',
      '.cm-pl .cm-pbtn[disabled]{opacity:.45;cursor:default}',
      '.cm-pl .asm-cancel-link{font-family:var(--pl-sans) !important;font-size:12.5px}',
      // v1.4.29 · Creative's sub-tabs (fixed width, left-justified), Proofs, Brand kit, History
      '.cm-pl .cm-subtabs{display:flex;gap:8px;margin:14px 0 0}',
      '.cm-pl .cm-subtab{width:132px;height:32px;box-sizing:border-box;flex:none;border:1px solid var(--pl-rule) !important;border-radius:6px !important;background:var(--pl-paper) !important;color:var(--pl-ink-2) !important;font-family:var(--pl-sans) !important;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}',
      '.cm-pl .cm-subtab.on{background:var(--pl-ink) !important;color:#fff !important;border-color:var(--pl-ink) !important}',
      '.cm-pl .cm-subtab .cm-ct{margin-left:6px;font-weight:400}',
      '.cm-pl .cm-pane-intro{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 12px;font-size:13px;color:var(--pl-muted)}',
      '.cm-pl .cm-cap{font-family:var(--pl-caps) !important;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--pl-muted)}',
      '.cm-pl .cm-chip.blue{color:#23379A;background:#E8EDFB}',
      '.cm-pl .cm-chip.amber{color:var(--pl-amber);background:#FBF1DE}',
      '.cm-pl .cm-pf-job{background:var(--pl-paper);border:1px solid var(--pl-ink);border-radius:8px;overflow:hidden;margin:0 0 16px}',
      '.cm-pl .cm-pf-band{display:flex;align-items:baseline;gap:14px;padding:14px 16px;background:var(--pl-ink);color:#fff}',
      '.cm-pl .cm-pf-band h2{margin:0;font-family:var(--pl-serif) !important;font-weight:600;font-size:22px;line-height:1.1;color:#fff !important}',
      '.cm-pl .cm-pf-band span{font-size:13px;color:#D6D8DC}',
      '.cm-pl .cm-pf-row{display:grid;grid-template-columns:56px 168px 270px 1fr 250px;align-items:center;gap:16px;padding:10px 16px;border-top:1px solid var(--pl-rule-soft);font-size:13px}',   // v1.4.40
      '.cm-pl .cm-pf-hd{background:var(--pl-ground-2);border-top:0}',
      '.cm-pl .cm-pf-round{padding:8px 16px 6px;border-top:1px solid var(--pl-rule);font-size:12px;font-weight:600;color:var(--pl-muted);background:#FBF9F5}',
      '.cm-pl .cm-pf-letter{width:36px;height:36px;border-radius:50%;border:1.5px solid var(--pl-ink);display:flex;align-items:center;justify-content:center;font-family:var(--pl-serif) !important;font-size:16px;font-weight:600}',
      '.cm-pl .cm-pf-pic{width:168px;height:56px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--pl-ground-2);border:1px solid var(--pl-rule-soft)}',
      '.cm-pl .cm-pf-pic img{max-width:100%;max-height:100%;display:block}',
      '.cm-pl .cm-pf-pic .cm-emptybox{height:100%;width:100%;font-size:10.5px}',
      '.cm-pl .cm-pf-sheet,.cm-pl .cm-hs-sent,.cm-pl .cm-hs-ver,.cm-pl .cm-hs-name{display:flex;flex-direction:column;gap:2px;align-items:flex-start}',
      '.cm-pl .cm-pf-open{justify-self:end}',
      '.cm-pl .cm-pf-row.old{color:var(--pl-muted)}',
      '.cm-pl .cm-pf-row.old .cm-pf-letter{border-color:#9A9EA6;color:var(--pl-muted)}',
      '.cm-pl .cm-pf-row.old .cm-pf-pic{opacity:.7}',
      // v1.4.40 · Proofs in the model's words
      '.cm-pl .cm-pf-row.sub{background:#FBF9F5;padding-left:44px}',
      '.cm-pl .cm-pf-row.staged{box-shadow:inset 0 0 0 2px var(--pl-gold, #C9A227)}',
      '.cm-pl .cm-pf-st,.cm-pl .cm-pf-who{display:flex;flex-direction:column;gap:3px;align-items:flex-start}',
      '.cm-pl .cm-pf-note{font-style:italic;color:var(--pl-ink)}',
      '.cm-pl .cm-pf-acts{justify-self:end;display:flex;align-items:center;gap:8px}',
      '.cm-pl .cm-pf-adj{font:600 13px var(--pl-sans, inherit);padding:7px 12px;border-radius:4px;border:1px solid var(--pl-gold, #C9A227);background:#fff;color:var(--pl-ink);cursor:pointer}',
      '.cm-pl .cm-pf-adj.dark{background:var(--pl-ink);color:#fff;border-color:var(--pl-ink)}',
      '.cm-pl .cm-pf-adj.on{outline:2px solid var(--pl-gold, #C9A227);outline-offset:2px}',
      '.cm-pl .cm-pf-band .cm-pf-shp{font-family:var(--pl-serif) !important;font-size:18px;color:#fff}',
      '.cm-pl .cm-pf-band .cm-pf-ph{font-size:12px;font-weight:700;border-radius:999px;padding:2px 10px;color:#fff;background:rgba(255,255,255,.16)}',
      '.cm-pl .cm-pf-band .cm-pf-ph.out{background:#E8EDFB;color:#23379A}',
      '.cm-pl .cm-pf-band .cm-pf-ph.ended{background:#E3F2EA;color:#1D6B46}',
      '.cm-pl .cm-kit{display:grid;grid-template-columns:1.1fr 1fr;gap:16px;align-items:start}',
      '.cm-pl .cm-kit-miss{margin:0 0 10px;font-size:13px;color:var(--pl-red-deep)}',
      '.cm-pl .cm-kf:not(.cm-dirty) .cm-kc{display:none}',   // v1.4.30: a field's cancel only while it differs
      '.cm-pl .cm-kit h3 .cm-kit-x{margin-left:auto}',
      '.cm-pl .cm-kit-row{display:grid;grid-template-columns:16px 110px 1fr;align-items:center;gap:12px;padding:9px 0;border-top:1px solid var(--pl-rule-soft);font-size:13px}',
      '.cm-pl .cm-kit-parts{display:grid;grid-template-columns:repeat(2,minmax(0,250px));column-gap:24px;align-items:center}',   // v1.4.34
      '.cm-pl .cm-kit-part{display:grid;grid-template-columns:80px minmax(0,1fr);align-items:center;min-height:20px}',
      '.cm-pl .cm-kit-k{font-family:var(--pl-caps) !important;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--pl-muted);line-height:20px}',
      '.cm-pl .cm-kit-v{display:inline-flex;align-items:center;gap:8px;line-height:20px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.cm-pl .cm-kit-v .cm-bsw{display:block !important;width:16px !important;height:16px !important;border-radius:3px !important;flex:none;margin:0}',
      '.cm-pl .cm-kit-row .cm-cap,.cm-pl .cm-kit-k{position:relative;top:1px}',   // caps sit on the value's optical line
      '.cm-pl .cm-kit-hex{font-variant-numeric:tabular-nums;letter-spacing:.03em;color:var(--pl-ink)}',
      '.cm-pl .cm-kit-row.chg{box-shadow:inset 3px 0 0 var(--pl-gold);padding-left:8px}',
      '.cm-pl .cm-kit-red{color:var(--pl-red-deep)}',
      '.cm-pl .cm-ct-row{display:grid;grid-template-columns:120px 1fr auto;gap:14px;align-items:center;padding:10px 0;border-top:1px solid var(--pl-rule-soft);font-size:13px}',
      '.cm-pl .cm-ct-row.chg{box-shadow:inset 3px 0 0 var(--pl-gold);padding-left:8px}',
      '.cm-pl .cm-ct-row.gone{opacity:.5;text-decoration:line-through}',
      '.cm-pl .cm-ct-pic{width:120px;height:72px;display:flex;align-items:center;justify-content:center;background:var(--pl-ground-2);border:1px solid var(--pl-rule-soft);font-size:11px;color:var(--pl-muted);overflow:hidden;text-align:center}',
      '.cm-pl .cm-ct-pic img{width:100%;height:100%;object-fit:cover}',
      '.cm-pl .cm-ct-txt{display:flex;flex-direction:column;gap:3px;min-width:0;word-break:break-all}',
      '.cm-pl .cm-ct-form{grid-column:1 / -1;display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px;align-items:center}',
      '.cm-pl .cm-ct-form input[type=text],.cm-pl .cm-ct-form select{width:100%;box-sizing:border-box;min-width:0}',
      '.cm-pl .cm-ct-form > input:nth-of-type(2){grid-column:2}',
      '.cm-pl .cm-ct-form-r{grid-column:1 / -1;display:flex;align-items:center;justify-content:space-between;gap:12px}',
      '.cm-pl .cm-hist{padding:0;overflow:hidden}',
      '.cm-pl .cm-hs-row{display:grid;grid-template-columns:84px 1fr 130px 210px 220px 150px;align-items:center;gap:14px;padding:12px 16px;border-top:1px solid var(--pl-rule-soft);font-size:13px}',
      '.cm-pl .cm-hs-hd{background:var(--pl-ground-2);border-top:0;padding-top:10px;padding-bottom:10px}',
      '.cm-pl .cm-hs-row.old{color:var(--pl-muted)}',
      '.cm-pl .cm-hs-row.cm-hs-del{box-shadow:inset 3px 0 0 var(--pl-gold);background:var(--pl-ground-2)}',   // v1.4.47: staged for deletion
      '.cm-pl .cm-hs-del .cm-hs-name b,.cm-pl .cm-hs-del .cm-hs-ver b{text-decoration:line-through}',
      '.cm-pl .cm-hs-delnote{font-size:12px;font-weight:700;color:var(--pl-ink)}',
      '.cm-pl .cm-hs-dellk{color:var(--pl-muted)}',
      '.cm-pl .cm-hs-pic{width:84px;height:108px;display:flex;align-items:center;justify-content:center;background:var(--pl-ground-2);border:1px solid var(--pl-rule-soft);font-size:10.5px;color:var(--pl-muted);overflow:hidden}',
      '.cm-pl .cm-hs-pic img{width:100%;height:100%;object-fit:cover;object-position:top}',
      '.cm-pl .cm-hs-act{display:flex;flex-direction:column;gap:6px;align-items:flex-start}',
      '.cm-pl .cm-hist-add{margin:0 0 14px}',
      '.cm-pl .cm-hist-add .cm-gi{overflow:visible}',   // v1.4.38: the Sent to dropdown
      '.cm-pl .cm-st{position:relative}',
      '.cm-pl .cm-st-btn{width:100%;text-align:left;font:inherit;font-size:13px;padding:6px 26px 6px 8px;border:1px solid var(--pl-rule-soft);border-radius:3px;background:#fff;color:var(--pl-ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'5\'%3E%3Cpath d=\'M1 1l3 3 3-3\' fill=\'none\' stroke=\'%238a8a7a\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center}',
      '.cm-pl .cm-st-btn.has{border:1.5px solid #c4a35a}',
      '.cm-pl .cm-st-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);min-width:320px;max-height:360px;overflow:auto;background:#fff;border:1px solid var(--pl-rule-soft);border-radius:4px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:6px 10px 8px}',
      '.cm-pl .cm-st-gh{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--pl-muted);margin:8px 0 4px}',
      '.cm-pl .cm-st-opt{display:flex;gap:8px;align-items:flex-start;padding:5px 4px;border-radius:3px;cursor:pointer;font-size:13px}',
      '.cm-pl .cm-st-opt.on{background:var(--pl-ground-2)}',
      '.cm-pl .cm-st-opt input{margin-top:3px;width:auto}',
      '.cm-pl .cm-st-opt span{display:flex;flex-direction:column;gap:1px}',
      '.cm-pl .cm-st-note{font-size:12px;color:var(--pl-muted);padding:4px}',
      '.cm-pl .cm-st-foot{display:flex;justify-content:flex-end;margin-top:8px}',

      // v1.3.0: the record surface
      '.cm-rec{max-width:1100px}',
      '.cm-back{font-family:"DM Mono",monospace;font-size:11px;letter-spacing:.03em;color:#5a6a5a;background:none;border:none;padding:2px 0;margin:0 0 10px;cursor:pointer}',
      '.cm-back:hover{color:#1a3a3a;text-decoration:underline}',
      '.cm-rh{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:0 0 12px;border-bottom:1.5px solid #e0ddd0}',
      '.cm-rh-l{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.cm-eyebrow{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;line-height:1.2;color:var(--ix-gold-ink,#8A6E2E) !important}',
      '.cm-rh-n{font-size:22px;font-weight:700;line-height:1.2;color:#1a3a3a;margin:0}',
      '.cm-rh-r{display:flex;align-items:center;gap:8px;flex:none}',
      '.cm-ca-cur--text{flex-direction:column;align-items:flex-start;gap:3px}',
      '.cm-ca-cur--text .cm-ca-txt{max-width:none}',
      '.cm-gp{margin-bottom:16px}',
      '.cm-gh{display:flex;align-items:center;gap:8px;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid #f0ede4}',
      '.cm-gh-t{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a7a;font-weight:600}',
      '.cm-gh-c{font-family:"DM Mono",monospace;font-size:9px;color:#a0a090;margin-left:auto}',
      '.cm-gr{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 12px;align-items:start}',
      '.cm-w1{grid-column:span 1}.cm-w2{grid-column:span 2}.cm-w3{grid-column:span 3}',
      '.cm-w4{grid-column:span 4}.cm-w5{grid-column:span 5}.cm-w6{grid-column:span 6}',
      '@media(max-width:720px){.cm-w1,.cm-w2{grid-column:span 3}.cm-w3,.cm-w4,.cm-w5{grid-column:span 6}}',
      '.cm-drawer{border:1.5px solid #e0ddd0;border-radius:8px;background:#f4f2ea;margin:6px 0 14px}',
      '.cm-drawer-s{cursor:pointer;padding:11px 15px;font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.07em;text-transform:uppercase;color:#5a6a5a;list-style:none;display:flex;gap:8px;align-items:center}',
      '.cm-drawer-s::before{content:"\\25b8";color:#c4a35a}',
      '.cm-drawer[open] .cm-drawer-s::before{content:"\\25be"}',
      '.cm-drawer .cm-gr{padding:12px 15px;border-top:1.5px solid #e0ddd0}',
      '.cm-gi{display:flex;flex-direction:column;align-items:stretch;gap:3px;padding:6px 9px;border-radius:6px;min-height:30px;border:1.5px solid transparent;transition:all .12s}',
      '.cm-gi:hover{background:#faf9f5}',
      '.cm-gi.cm-dirty{border-color:#c4a35a;background:#faf5e8}',
    /* v1.2.3 — explicit Off/On pair. A checkbox could not distinguish */
    /* "off" from "never set", and off rendered as an em-dash. */
    '.cm-esw2{display:inline-flex;border:1px solid #d8d3c4;border-radius:7px;overflow:hidden}',
    '.cm-esw2-b{padding:6px 16px;font:600 12px/1 DM Sans,sans-serif;background:#fff;color:#77736a;border:0;cursor:pointer}',
    '.cm-esw2-b+.cm-esw2-b{border-left:1px solid #d8d3c4}',
    '.cm-esw2-b.is-sel{background:#1a3a3a;color:#fff}',
    '.cm-toast-host{position:fixed;right:20px;bottom:20px;z-index:2147483600;display:flex;flex-direction:column;gap:8px}',
    '.cm-toast{padding:11px 15px;border-radius:8px;font:600 13px/1.4 DM Sans,sans-serif;color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.22);max-width:380px;opacity:1;transition:opacity .35s}',
    '.cm-toast--ok{background:#2f6b46}',
    '.cm-toast--err{background:#a33a26}',
    '.cm-toast.out{opacity:0}',
    '.cm-mf-sv.cm-busy,.cm-mf-pub.cm-busy{opacity:.65;cursor:progress}',
      '.cm-gi{position:relative}',
      '.cm-gi-d{width:6px;height:6px;border-radius:50%;position:absolute;left:10px;top:12px}',
      '.cm-gi-ok{background:#1e7e4a}',
      '.cm-gi-mt{background:#d0cdc0}',
      '.cm-gi-l{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a7a;padding-left:12px;padding-right:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.cm-gi-v{font-size:12.5px;color:#1a3a3a;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 0 0 12px}',
      '.cm-gi-v.cm-empty{color:#a0a090;font-style:italic;text-align:left}',
      '.cm-gi-v a{color:#1a3a3a;text-decoration:none;font-size:11px}',
      '.cm-gi-v a:hover{text-decoration:underline}',
      '.cm-img-tag{font-family:"DM Mono",monospace;font-size:9px;color:#1a5276;background:#eaf2fb;padding:1px 6px;border-radius:2px}',
      '.cm-gi-e{min-width:0;padding:0}',
      '.cm-gi-act{display:flex;align-items:center;gap:4px;position:absolute;right:7px;top:6px}',
      '.cm-pen{width:22px;height:22px;border:none;background:none;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;border-radius:3px;transition:background .1s}',
      '.cm-pen:hover{background:#f0ede4}',
      '.cm-cancel-lk{font-family:"DM Mono",monospace;font-size:9px;color:#c0392b;cursor:pointer;background:none;border:none;padding:2px 4px}',
      '.cm-cancel-lk:hover{opacity:.7}',
      '.cm-ei{font-family:"DM Sans",sans-serif;font-size:11px;padding:3px 6px;border:1.5px solid #c4a35a;border-radius:3px;background:#fff;color:#1a3a3a;outline:none;width:100%}',
      '.cm-ei:focus{border-color:#1a3a3a}',
      '.cm-esel{font-family:"DM Sans",sans-serif;font-size:11px;padding:3px 6px;border:1.5px solid #c4a35a;border-radius:3px;background:#fff;color:#1a3a3a;outline:none;width:100%;cursor:pointer;-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'8\' height=\'5\'%3E%3Cpath d=\'M1 1l3 3 3-3\' fill=\'none\' stroke=\'%238a8a7a\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 6px center;padding-right:20px}',
      '.cm-esw{display:flex;align-items:center;gap:6px}',
      '.cm-esw input{accent-color:#1a3a3a}',
      '.cm-esw span{font-size:11px;color:#1a3a3a}',

      '.cm-mf{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;border-top:1.5px solid #e0ddd0;background:#f6f4ee;flex-wrap:wrap;gap:8px}',
      '.cm-mf-l{display:flex;align-items:center;gap:12px}',
      '.cm-mf-i{font-family:"DM Mono",monospace;font-size:9px;color:#8a8a7a}',
      '.cm-mf-dc{font-family:"DM Mono",monospace;font-size:9px;color:#c4a35a;font-weight:600}',
      '.cm-mf-ca{font-family:"DM Mono",monospace;font-size:10px;color:#c0392b;cursor:pointer;background:none;border:none}',
      '.cm-mf-ca:hover{opacity:.7}',
      '.cm-mf-r{display:flex;align-items:center;gap:8px}',
      '.cm-mf-sv{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;padding:6px 16px;border-radius:3px;border:none;background:#c4a35a;color:#fff;cursor:pointer;font-weight:600;transition:opacity .12s}',
      '.cm-mf-sv:hover{opacity:.85}',
      '.cm-mf-sv:disabled{opacity:.4;cursor:not-allowed}',
      '.cm-mf-pub{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;padding:6px 16px;border-radius:3px;border:none;background:#1a3a3a;color:#f0edd8;cursor:pointer;transition:opacity .12s}',
      '.cm-mf-pub:hover{background:#244a4a}',
      '.cm-mf-pub:disabled{opacity:.4;cursor:not-allowed}',
      '.cm-lock{font-size:11px;opacity:.4}',
      '.cm-lock-auto{font-family:"DM Mono",monospace;font-size:8px;color:#8a8a7a;background:#f0ede4;padding:1px 5px;border-radius:2px;letter-spacing:.03em}',
      '.cm-esel:disabled{opacity:.5;cursor:not-allowed;background:#f6f4ee}',
      '.cm-upload-wrap{display:flex;align-items:center;gap:6px}',
      '.cm-upload-val{font-family:"DM Mono",monospace;font-size:9px;color:#1a3a3a;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.cm-upload-clear{font-size:11px;color:#c0392b;background:none;border:none;cursor:pointer;padding:0 2px}',
      '.cm-upload-btn{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.04em;padding:3px 10px;border-radius:3px;border:1.5px solid #1a3a3a;background:#fff;color:#1a3a3a;cursor:pointer}',
      '.cm-upload-btn:hover{background:#1a3a3a;color:#f0edd8}',
      '.cm-scrape{padding:14px 20px;background:#faf9f5;border-bottom:1px solid #ece8dc}',
      '.cm-scrape-row{display:flex;align-items:center;gap:8px}',
      '.cm-scrape-ic{font-size:14px;flex:0 0 auto}',
      '.cm-scrape-in{flex:1 1 auto;font-family:"DM Sans",sans-serif;font-size:13px;padding:8px 11px;border:1.5px solid #d8d3c4;border-radius:5px;background:#fff;color:#1a293b;outline:none;transition:border-color .12s}',
      '.cm-scrape-in:focus{border-color:#5b7fff}',
      '.cm-scrape-in:disabled{opacity:.6;cursor:not-allowed}',
      '.cm-scrape-btn{flex:0 0 auto;font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;font-weight:600;padding:8px 16px;border-radius:5px;border:none;background:#5b7fff;color:#fff;cursor:pointer;transition:opacity .12s;display:inline-flex;align-items:center;gap:6px}',
      '.cm-scrape-btn:hover{opacity:.88}',
      '.cm-scrape-btn:disabled{opacity:.5;cursor:not-allowed}',
      '.cm-scrape-msg{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.02em;margin-top:7px;line-height:1.4}',
      '.cm-scrape-hint{color:#8a8a7a}',
      '.cm-scrape-ok{color:#1a3a3a}',
      '.cm-scrape-err{color:#c0392b}',
      '.cm-spin{width:11px;height:11px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;display:inline-block;animation:cm-spin .6s linear infinite}',
      '@keyframes cm-spin{to{transform:rotate(360deg)}}',
      '.cm-logo-pick{margin-top:11px}',
      /* v1.4.8 — brand colours card on Add Client */
      '.cm-bc{border:1px solid #e0ddd0;border-radius:6px;background:#fff;padding:10px 14px;margin:0 0 12px}',
      '.cm-bc-h{display:flex;align-items:center;gap:10px;min-height:22px}',
      '.cm-bc-t{font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.04em;color:#1a3a3a;font-weight:600;width:110px;flex:none}',
      '.cm-bc-st{font-size:12px;color:#5a6478;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}',
      '.cm-bc-found{color:#1F7A5C}.cm-bc-none{color:#6F5722}.cm-bc-error{color:#c0392b}',
      '.cm-bc-spin{width:11px;height:11px;border:2px solid #CBD6FF;border-top-color:#5B7FFF;border-radius:50%;display:inline-block;animation:cm-spin .6s linear infinite}',
      '.cm-bc-r{display:flex;gap:20px;margin-top:8px;padding-left:110px}',
      '.cm-bc-f{display:flex;align-items:center;gap:8px;width:250px;flex:none;padding:6px 10px;border:1.5px solid transparent;border-radius:6px}',
      '.cm-bc-f.on{border-color:#c4a35a;background:#faf5e8}',
      '.cm-bc-f.bad{border-color:#c0392b;background:#fbeae7}',
      '.cm-bc-cx{width:44px;flex:none}',
      '.cm-bc-l{font-size:11.5px;color:#5a6478;width:46px;flex:none}',
      '.cm-bc-n{margin-top:7px;padding-left:120px;font-size:11.5px;color:#5a6478;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cm-bc-n.err{color:#c0392b}',
      '.cm-logo-pick-lbl{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.03em;color:#8a8a7a;margin-bottom:6px}',
      '.cm-logo-strip{display:flex;flex-wrap:wrap;gap:7px}',
      '.cm-logo-thumb{width:54px;height:54px;padding:3px;border:1.5px solid #d8d3c4;border-radius:5px;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;overflow:hidden;transition:border-color .12s;position:relative}',
      '.cm-logo-thumb:hover{border-color:#5b7fff}',
      '.cm-logo-thumb img{max-width:100%;max-height:100%;object-fit:contain}',
      '.cm-logo-sel{border-color:#c4a35a;border-width:2.5px;background:#faf5e8}',
      '.cm-logo-busy{opacity:.55;position:relative}',
      '.cm-logo-spin{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px;color:#5b7fff;background:rgba(255,255,255,.7)}',
      '.cm-logo-err{border-color:#c94a4a}',
      '.cm-logo-x{position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#c94a4a;color:#fff;font-size:10px;line-height:14px;text-align:center}',
      '.cm-logo-errmsg{margin-top:6px;font-size:11px;color:#c94a4a}',
      '.cm-logo-variants{margin-top:10px;display:flex;align-items:center;gap:8px}',
      '.cm-logo-vbtn{display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px;border:1.5px solid #d8d3c4;border-radius:5px;background:#fff;cursor:pointer;font-family:"DM Mono",monospace;font-size:9px;color:#5a5a4a}',
      '.cm-logo-vbtn img{width:40px;height:40px;object-fit:contain}',
      '.cm-logo-vsel{border-color:#c4a35a;border-width:2px;background:#faf5e8}',
      '.cm-gi.cm-dirty .cm-esel{border-color:#c4a35a;background:#faf5e8}',
      // v1.2.4: current ads
      '.cm-ca-cur{display:flex;align-items:center;gap:8px;min-width:0;padding-right:44px}',
      '.cm-ca-img{display:block;max-height:44px;max-width:150px;object-fit:contain;border:1px solid #e0ddd0;border-radius:3px;background:#fff;flex:none}',
      '.cm-ca-img--sidebar{max-height:64px;max-width:56px}',
      '.cm-ca-txt{font-size:11px;color:#3a4a4a;line-height:1.35;max-width:220px;flex:none}',
      '.cm-ca-nm{font-size:12px;color:#1a3a3a;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}',
      '.cm-ca-dt{font-family:"DM Mono",monospace;font-size:9px;color:#8a8a7a}',
      '.cm-ca-meta{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}',
      '.cm-ca-list{display:flex;flex-direction:column;gap:4px;padding-right:44px;max-height:320px;overflow:auto}',
      '.cm-ca-row{display:flex;align-items:center;gap:8px;padding:5px 7px;border:1.5px solid #e0ddd0;border-radius:4px;background:#fff;text-align:left;cursor:pointer;font:inherit;width:100%}',
      '.cm-ca-row:hover{border-color:#c4a35a}',
      '.cm-ca-row.is-sel{border-color:#c4a35a;background:#faf5e8}',
      '.cm-ca-row.is-off{cursor:default;opacity:.55;background:#f6f4ee}',
      '.cm-ca-row.is-off:hover{border-color:#e0ddd0}',
      '.cm-ca-radio{width:12px;height:12px;border-radius:50%;border:1.5px solid #8a8a7a;flex:none}',
      '.cm-ca-row.is-sel .cm-ca-radio{border-color:#c4a35a;background:radial-gradient(#c4a35a 0 3px,transparent 3.5px)}',
      '.cm-ca-div{font-family:"DM Mono",monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a7a;border-top:1px solid #e0ddd0;padding-top:6px;margin-top:4px}',
      '.cm-ca-ap{font-family:"DM Mono",monospace;font-size:10px;color:#1a5276;background:none;border:none;cursor:pointer;padding:2px 4px;text-decoration:underline;flex:none}',
      '.cm-ca-st{font-family:"DM Mono",monospace;font-size:9px;color:#9a7a2a;flex:none}',
      '.cm-ca-undo{color:#c0392b;cursor:pointer;margin-left:4px;text-decoration:underline}',
      '.cm-ca-err{font-size:11px;color:#c0392b}',
      '.cm-ca-none{font-size:11px}',
      // v1.0.16: create success card + inline error
      '.cm-success{display:flex;flex-direction:column;align-items:center;text-align:center;padding:44px 24px;gap:12px}',
      '.cm-success-ic{width:52px;height:52px;border-radius:50%;background:#1a3a3a;color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center}',
      '.cm-success-t{font-size:18px;font-weight:700;color:#1a3a3a}',
      '.cm-success-s{font-size:12px;font-family:"DM Mono",monospace;color:#8a8a7a;line-height:1.5;max-width:380px}',
      '.cm-success-btn{margin-top:8px;font-family:"DM Mono",monospace;font-size:11px;letter-spacing:.04em;font-weight:600;padding:9px 28px;border-radius:5px;border:none;background:#5b7fff;color:#fff;cursor:pointer;transition:opacity .12s}',
      '.cm-success-btn:hover{opacity:.88}',
      '.cm-create-err{margin:0 0 14px;padding:10px 13px;border-radius:5px;background:#fdecea;border:1px solid #f0b4ad;color:#c0392b;font-family:"DM Mono",monospace;font-size:10px;letter-spacing:.02em;line-height:1.45}'
    ].join('\n');
  }

  // ── Init ──
  render();
  console.log('\u{1F465} Client Manager v' + CM_VERSION + ' mounted — ' + CUSTOMERS.length + ' customers, ' + REF_DATA.majors.length + ' majors, ' + REF_DATA.subs.length + ' subs, ' + REF_DATA.directories.length + ' dirs, ' + REF_DATA.archives.length + ' archives');

  // ── v1.0.20: adgen deep-link consumer ──
  // The end-customers page's "Generate Ad" button links to
  // /title-admin/{slug}?adgenCust={id}&adgenName={name}. On arrival:
  // stash the customer (window + sessionStorage) for AdGen to consume,
  // then open Studio's Generate tab by clicking it once it exists.
  // NOTE: AdGen v0.1.0 does not yet READ the preselect — landing on the
  // right panel works today; auto-filling the customer inside AdGen is
  // a small future AdGen patch (reads window.IX_ADGEN_PRESELECT).
  (function () {
    var qs = new URLSearchParams(window.location.search);
    var custId = qs.get('adgenCust');
    if (!custId) return;
    var pre = { id: custId, name: qs.get('adgenName') || '' };
    window.IX_ADGEN_PRESELECT = pre;
    try { sessionStorage.setItem('ix-adgen-preselect', JSON.stringify(pre)); } catch (e) {}
    console.log('[CLIENT MGR] adgen deep-link — customer stashed:', pre.name || pre.id);

    var tries = 0;
    var t = setInterval(function () {
      tries++;
      // Try known tab hooks first, then fall back to a Studio tab whose
      // visible label is exactly "Generate".
      var btn = document.querySelector('[data-std-tab="adgen"], [data-tab="adgen"], [data-panel-key="adgen"]');
      if (!btn) {
        var cands = document.querySelectorAll('.std-tab, [class*="std-tab"], button, a');
        for (var i = 0; i < cands.length; i++) {
          if ((cands[i].textContent || '').trim() === 'Generate') { btn = cands[i]; break; }
        }
      }
      if (btn) {
        clearInterval(t);
        btn.click();
        console.log('[CLIENT MGR] adgen deep-link — Generate tab opened.');
      } else if (tries > 40) { // ~10s
        clearInterval(t);
        console.warn('[CLIENT MGR] adgen deep-link — Generate tab not found; customer remains stashed for manual open.');
      }
    }, 250);
  })();
});
