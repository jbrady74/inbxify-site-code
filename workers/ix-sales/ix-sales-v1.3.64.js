// ix-sales-v1.3.64.js
// v1.3.64 (20 Dec 2026, Performance Report S6) = v1.3.63 plus: A PERFORMANCE REPORT CAN BE DELETED FROM HISTORY.
//   Jeff, 20 Dec: "I need to be able to delete one or more in History." DELETE /sheets/<id>, staff only, for a sheet of
//   kind report (ad proofs and What will run sheets stay: they are the job's record and its answers). The ad_sheets row
//   is deleted, then its PDF and page-1 picture are removed from Uploadcare (needs UPLOADCARE_SECRET_KEY, as ad delete;
//   without it, or if Uploadcare refuses, the row still goes and the answer says the file stayed). Nothing else changed.
// v1.3.63 (13 Dec 2026, Ad Maker Build S15 · Ad Job Model rule 3a as ruled 13 Dec) = v1.3.62 plus: AN EARLIER ROUND'S
//   PROOF LEAVES THE ADS BOARD. Jeff, 13 Dec (BA-019): round 1's Proof B, sent back with "larger logo", sat under Pending
//   versions with Open in Ad Maker after round 2 was out: "old news and only confuses". GET /ads now leaves out every ad
//   that a job record holds as an earlier round (proof state 'earlier'); the ADS row is kept, with its picture and note,
//   for the client page's History and Proofs. Nothing else on the board changes. If the job table cannot be read, the
//   board is drawn as before (nothing hidden) rather than failing.
// v1.3.62 (12 Dec 2026, Ad Maker Build S15) = v1.3.61 plus: SEVERAL PROOFS OF ONE ROUND CAN BE APPROVED TOGETHER. Jeff on
//   BA-047 (Senior Care): all four proofs are approved (A running, B, C, D kept as Ads available). Rule 10 marks the rest
//   of a round Not picked when ONE proof is approved, so approving them one at a time would undo B, C, D.
//   · POST /jobs/<id>/verdict takes proofs: [adId…] as well as proof: adId. With verdict approved, every named proof is
//     recorded approved in one step first (so none of them is "the rest of the round"), then each ad not yet Approved on
//     its ADS row is approved for future use (approve-hold) through decide; makeCurrent applies to the first named.
//     Disapproved takes a list the same way. One proof works as before.
//   Repo: the older ix-sales files (v1.3.59, v1.3.60, v1.3.61) are removed; only the live version stays.
// v1.3.61 (12 Dec 2026, Newsletter Manager S1) — HOUSE ADS ARE NOT ORPHANS. Found by Jeff on the live board (12 Dec): the
//   "No customer" box listed WLN House · Splash, Splash 2, Bookmark, Advertise and Subscribe, each with a trash. A house ad
//   has no customer on purpose and does run. orphans[] and the no-customer delete now leave out house ads and default ads:
//   house = ADS house-kind set, or Ad Type ("add-type") whose label starts "House" (the same test as ta-admaker's
//   isHouseAd); default = default-for-shape set. Deleting one through POST /ads/delete with no customer is refused (400).
//   HARDCODING: none new (the "House" label test is ta-admaker's, read from the option, not an id).
// v1.3.60 (12 Dec 2026, Newsletter Manager S1) = v1.3.59 (Ad Job Model rule 10) plus: DELETE AN AD WITH NO CUSTOMER, AND TAKE IT OFF NEWSLETTER BLOCKS FIRST.
//   Found by Jeff (12 Dec): ADS 693b17f74e831b03b77387b0 has no customer, so it never showed on the Ads board, and Webflow
//   refused to delete it while NL-BLOCKS WLN-910B-b1.7 pointed at it. Ruled (Jeff, 12 Dec): the trash lives on the Ads
//   board, which gains a "No customer" group; delete clears the ad from every newsletter block, sent issue or not; an ad
//   the Run Log shows ran is still kept.
//   · GET /ads gains orphans[] for inbxify staff: ADS rows with no customer whose titles include one of this publisher's
//     titles, or that name no title at all. Each { id, name, picture, createdOn, noTitle }.
//   · POST /ads/delete takes an ad with no customer (staff only; its titles, when it has any, must be this publisher's).
//     Its Run Log is read from the ADS row itself. The other refusals are unchanged.
//   · POST /ads/delete { …, dry:true } runs the refusals only and answers { ok, dry, name }; nothing changes.
//   · Before the ADS row goes, POST /ads/delete asks ix-content POST /nl-blocks/unhook-ad { adId } through the new
//     CONTENT service binding, with the person's own login. If any block still names the ad, nothing more is deleted and
//     the answer says which blocks (409). Only for staff: a publisher's "Not approved, delete it" skips it. Without the binding the delete goes on as before and "kept" says blocks were
//     not checked. The answer's deleted gains blocks (a count).
//   BINDINGS: CONTENT → ix-content (new). HARDCODING: none new.
// v1.3.59 (12 Dec 2026, Ad Maker Build S15 · Ad Job Model rule 10, Jeff: "confirmed") — IN A PROOF SET, APPROVING ONE PROOF
//   ADJUDICATES THE REST OF THAT ROUND. When a proof is approved (any path: Ads board, review page, Ad Maker, POST
//   /jobs/<id>/verdict) and the job holds other sent proofs of the same round with no verdict and no changes asked, each
//   is recorded disapproved with not_picked: true (Not picked · kept as an idea), by the same person, and its ADS row is
//   set Not approved through Scenario G (best effort; a failure is warned, the verdict stands). The job then ends as
//   usual. Before, BA-046's Proof A was approved on 10 Dec and B, C, D stayed "waiting", so BA-046 stayed on the Task
//   list as Sent. HARDCODING: none new.
// v1.3.58 (12 Dec 2026, Ad Maker Build S15 · Ad Job Model v1.0, claude/Ad-Job-Model-v1_0.md) — A JOB ENDS WHEN EVERY PROOF
//   SENT IN IT IS ADJUDICATED. Before, any approval set the whole job "approved" (jobSyncAds), so BA-046 read approved,
//   then out, then Pending in different places. Now each proof carries its own verdict and the job follows its proofs.
//   · Proofs (ad_jobs.proofs JSON, no schema change) gain: round (1, 2…), verdict ('approved' | 'disapproved'), verdict_by,
//     verdict_role ('inbxify' | 'publisher' | 'client'), on_behalf (true unless the client answered), verdict_at,
//     changes_at / changes_note (changes asked: not a verdict), next_round, from_ad (a new round's source proof).
//   · decide (Ads board, review page, Ad Maker) and Not approved now record the verdict on the proof (jobVerdict), and
//     send-back records changes asked. The job ENDS when every proof with state 'sent' has a verdict: status 'approved'
//     when one or more are approved, else 'closed' ("Ended · none approved"); held pages become state 'idea'. Until then
//     the job stays out ('answered' once anything is answered). An approved proof can be made current at once (rule 8).
//   · NEW POST /jobs/<id>/verdict { proof: adId, verdict: approved|disapproved, makeCurrent?, publisher } (staff):
//     adjudicates one proof, on the client's behalf, through decide / Not approved so the ADS row follows.
//   · NEW POST /jobs/<id>/round { proofs: [adId…], version } (staff): changes asked → the next round in the same job. Each
//     named proof becomes state 'earlier' (kept, read-only) with next_round; a new proof (same letter and page, round n+1,
//     state 'making', from_ad) waits for Ad Maker's save. The job goes back to in_canva (open).
//   · GET answers carry phase ('open' | 'out' | 'ended') and summary { round, waiting, approved, disapproved, changes, held }.
//   · PATCH /jobs/<id> refuses an ended job (409): an ended job is never changed; start a new job from it.
//   HARDCODING: HC-P-AMS15-2 the phase map and the "Ended · none approved" words (JOB.phase, JOB.closedWords.ended).
// v1.3.57 (11 Dec 2026, Month Plan S3, Jeff on Test 1) — THE EMAIL TO THE PUBLISHER IS ASSEMBLED AND COPIED, AS THE IPP'S
//   VENDOR EMAIL IS. TA Studio's Share band builds one email from what the publisher has not been told yet: a version not
//   yet emailed, and Jeff's replies to their notes in note order. Jeff copies it into his own email and presses Mark as
//   sent, so nothing is told twice. inbxify sends nothing to the publisher.
//   · GET /month-plan (staff) also answers contact { person, email, company } and portalUrl, and each version and each
//     message carries emailedAt.
//   · NEW POST /month-plan/emailed { title, month, n?, msgIds? } (staff): marks version n (and any earlier version of the
//     month not marked) and those staff messages as emailed now; read back.
//   NEEDS: schema v1.14.1 (two columns: mp_versions.emailed_at, mp_msgs.emailed_at). HARDCODING: none new.
// v1.3.56 (11 Dec 2026, Month Plan S3 · Share with Publishers; rulings in claude/Month-Plan-S3-Share-Scoping-v0_2.md) — A MONTH
//   PLAN THE PUBLISHER CAN SEE, AGREE TO AND NOTE. TA Studio's Month Plan sends a frozen picture of a month (Share); the
//   Portal's new Month Plan tab reads only those pictures. Stored in D1 (the ix-content database, IX_DB): schema v1.14.0.
//   NEW ROUTES (origin + login, as every browser route):
//   · POST /month-plan/share { title, month, snapshot, taPath?, name? }  inbxify staff only. Stores version n (n+1 of the
//       last) for that title and month, reads it back, and answers the publisher's contact { person, email, company } and
//       portalUrl (origin + IX_CONFIG.portalPath or "/publisher/" + the PUBLISHERS slug + "#plan") for Jeff's own email.
//   · GET  /month-plan/index?publisher=   every shared month of each of the publisher's titles: latest n, when, what this
//       login last opened (seen), open notes. Titles with nothing shared are left out (ruled: only shared months show).
//   · GET  /month-plan?title=&month=[&name=]   the latest version, plus `compare`: for a publisher member, the version they
//       had opened before it (so the Portal marks what changed since). A member's read records the view; a staff read
//       never does (HC-P-MP3-5). Also views (who opened which version when), agreed (who agreed to which version), notes.
//   · POST /month-plan/notes { title, month, target, label, body, name? }   a new note, numbered 1, 2, 3… per title and
//       month (the number never changes). target names the item (HC-P-MP3-3); "m" is the whole month.
//   · POST /month-plan/notes/<id>/reply { body, name? }    · POST /month-plan/notes/<id>/done { done }  (staff)
//   · POST /month-plan/agree { title, month, n, name? }   a publisher member agrees to version n (only the latest).
//   A publisher's note, reply or agreement emails the staff login that shared the latest version (ix-members /send, as the
//   approval notices). A failed email never undoes the note; it is reported in notify.
//   NEEDS: schema v1.14.0 run on the ix-content database (one line in the D1 Console, in the schema file's header).
//   HARDCODING: HC-P-MP3-2 one version = one title and one month; HC-P-MP3-3 the target keys; HC-P-MP3-4 the words;
//   HC-P-MP3-5 a staff read never records a view; HC-P-MP3-6 the size limits; HC-P-MP3-7 the "/publisher/" fallback;
//   HC-P-MP3-8 the writer's name is the one the page sends (display only). Nothing else changes.
// v1.3.55 (11 Dec 2026, Month Plan S1e) — MARKING A SEND IN AN EDITION THAT HAS ALREADY GONE OUT RECORDS IT FULFILLED.
//   Jeff is entering sales after the fact (e.g. a sale that started in November); its sends in editions already sent
//   must count as delivered, not as Assigned, because Scenario 108 (POST /fulfil) only runs when an issue publishes and
//   those issues published before the sales existed.
//   · POST /obligations/place: an assign item may carry sent: true. After the send is assigned (same checks as before),
//     when the edition's PUBLICATION PLAN date is today or earlier, the send is set Fulfilled with fulfilled-at = that
//     plan date and audience = the NEWSLETTER send-volume (as /fulfil does). A plan dated after today is refused for
//     sent: true ("this edition has not gone out yet") and the send stays Assigned. Without sent, nothing changes.
//   · Caller: ta-month-plan v1.0.4 (Mark on a sent edition). Login as before; no IX_CONFIG change.
//   HARDCODING: HC-P-SL1355-1 "gone out" means the plan date is on or before today (UTC).
// v1.3.54 (11 Dec 2026, Ad Maker Build S14b) — A CURRENT AD CAN BE TAKEN OFF WITH NOTHING IN ITS PLACE. Jeff (11 Dec, AA
//   ChemDry of North Jersey, whose current banner BA-001 is the wrong ad): "Need to be able to vacate Current Ads without
//   requiring a replacement. Here I want to just delete this incorrect ad." Until now a current ad could only be replaced
//   (make another version current), and /ads/delete refuses a current ad.
//   · NEW POST /ads/vacate { publisher, adId, shape, delete? } (inbxify staff only). Checks the ad is still the client’s
//     current <shape>, clears that one CUSTOMERS pointer (current-banner-ad etc.) directly (one PATCH + publish, read back),
//     and nothing takes its place. delete:true then runs the same delete as /ads/delete (its refusals stand: an ad an
//     obligation points at, or one the Run Log shows ran, is kept). When the ad is kept, its Run Log for the shape gets an
//     end date of today (as Scenario 114’s /run-log does on any pointer change), so it shows under Other versions.
//   · Answer: { ok, ad, shape, vacated: true, deleted: <the /ads/delete answer> | null, keptWhy }. keptWhy names why a
//     requested delete did not happen; the take-off stands either way.
//   Nothing else changes.
// v1.3.53 (11 Dec 2026, Ad Maker Build S14b) — THE TASK LIST FINDS EVERY GAP AGAIN. Found by Jeff on Wyckoff Living NOW
//   (11 Dec): "several banner ads need sidebars, but the task list is empty". GET /tasks read only open OBLIGATIONS with
//   no creative and requests. Audit Decision 2 (ruled 7 Dec) counts two more things as sold, which the old Task list
//   showed and v1.3.52 dropped:
//   · SOLD, NOTHING RUNNING: the client bought the shape (the Advertisers board's sold, from the sales records), has no
//     current ad of it, nothing of that shape in play (out, answered, sent back, with the advertiser, saved not sent),
//     no open request and no open job → a waiting row, why "Sold".
//   · HAS A BANNER, NO SIDEBAR: a title's TITLES-ADMIN shape-bundles pairs the shapes (default banner>sidebar), the client
//     has a current banner and no current sidebar, nothing of the sidebar in play, no request and no open job → a waiting
//     row, why "Has a banner, no sidebar" (pair: 'banner'). Starting it starts the sidebar job (reason sold).
//   Both read the same answer as the Advertisers tab (GET /ads/board's own reader, adsTab), so the two never disagree.
//   A row already made from OBLIGATIONS is not repeated. Work saved before the job record (saved ads with a number,
//   In Canva designs) still needs the back-fill to become job rows.
//   HARDCODING: none new (shape-bundles is per title in TITLES-ADMIN).
// v1.3.52 (8 Dec 2026, Ad Maker Build S14b · PR 3) — A JOB'S STATUS FOLLOWS ITS ADS. Ruled (Audit D9 and F4): "out for
//   approval" and "sent back" are plain facts on the job record, not worked out from the saved ad's fields. Every route
//   that moves an ad now moves the open job whose proofs hold that ad (ad_jobs.proofs[].ad_id), best effort (a failed job
//   write never undoes the ad's own change; it is logged as a warning):
//   · POST /ads/send-approval (to the publisher, not a test)          → out
//   · POST /ads/approval/withdraw (Take back this email)              → saved
//   · /ads/<id>/decide and the publisher's /review/<t>/decide:
//       approve-current, approve-hold, make-current → approved; send-back → answered
//   · the advertiser's answer on the client page (/review/<t>/answer) → answered
//   A closed job is never moved. NEW ROUTE (for the client page's Proofs tab, PR 4):
//   · GET /jobs?publisher=&customer=[&open=1]   → { jobs: [every job of that client, newest first, with links] }.
//   POST /jobs/backfill takes only: "browser": steps 3 and 4 alone (the In Canva list and a browser's held jobs), which
//   Ad Maker v4.13.0 sends once per browser; the Allocator requests, the numbering seed, the saved ads and the click
//   targets are left to the full back-fill you run by hand. A browser job with no number is skipped (not a job yet).
//   HARDCODING: none new.
// v1.3.51 (7 Dec 2026, Ad Maker Build S14) — THE JOB RECORD. Ruled (Jeff, 7 Dec; claude/Ad-Maker-S14-Audit-v1_0.md and
//   claude/Ad-Maker-S14-Job-Record-Spec-v1_0.md): one job record per job number, in D1 (the ix-content database, schema
//   v1.13.0), in this new, clearly marked section of ix-sales. A job starts when work on it starts; the Task list shows
//   work waiting (sold sends with no ad, publisher requests) and open jobs; kept artwork never makes a row. Staff only.
//   NEW ROUTES (inbxify staff login):
//   · GET  /tasks?publisher=&title=            → { waiting: [sold rows grouped by client and shape, requests], jobs: [open jobs] }.
//                                                 Requests the Allocator made ("Made on the Allocator") are never listed.
//   · POST /tasks/action { publisher, action, items, adId? } → action take-off | discard (jobs) | close-request (requests)
//                                                 | use-ad (waiting rows: a request closes with the ad; sold sends: the ad
//                                                 gains their titles, and Ad Maker then makes it current). One row or many.
//   · POST /jobs/start { publisher, customer, shape, kind?, reason, links?, source?, sourceRef?, jobNo?, replacesAdId?, briefFrom?, brief?, cta?, parts? }
//                                                 → the one duplicate check: an open job for the client and shape is handed
//                                                 back (existing: true) with the new links added; else a new job and number.
//   · GET  /jobs?publisher=&customer=[&open=1]  (v1.3.52) → that client's jobs, newest first
//   · POST /jobs/find { publisher, jobNo } or { publisher, customer, shape } → { job | null }
//   · GET  /jobs/<id> · PATCH /jobs/<id> { version, …fields } (409 when someone saved since) · POST /jobs/<id>/link { kind, ref, remove? }
//   · GET  /sheets?publisher=&customer=|job=   · POST /sheets · PATCH /sheets/<id>   (the client's History tab)
//   · POST /answers { sheet, … } · POST /answers/<id>/authorize
//   · GET  /kit?publisher=&customer= · POST /kit { publisher, customer, areaLine?, clickTargets? }   (the Brand kit tab)
//   · GET  /profile · POST /profile   ("Tell us about your business") · GET /ideas · POST /ideas · PATCH /ideas/<id>
//   · POST /jobs/backfill { publisher, dry?, designs?, browserJobs? } → the one-time back-fill (Spec, Part 3): closes the
//                                                 Allocator's requests quietly, makes one job per numbered ad, joins the In
//                                                 Canva designs, takes in browser-held jobs, turns ads' click links into
//                                                 click targets. dry: true reports and writes nothing.
//   RETIRED: POST /ads/<id>/default (was 410) and POST /obligations (was 405) are gone (Audit E9); they answer the usual
//   "Unknown route".
//   NEEDS: schema v1.13.0 run on the ix-content database (IX_DB binding, already set for job numbers).
//   HARDCODING (provisional): HC-P-AMS14-1 the JOB lists and words; HC-P-AMS14-2 the Allocator's request note pattern.
// v1.3.50 (7 Dec 2026, Ad Maker Build S11d) — TAGGING A PERSON ON A PICTURE. Found in Test (Ed Kalpagian): tagging failed
//   with "(a || []).map is not a function". The echo check now reads a reference field whether Webflow gives back one id or
//   a list, and MEDIA's People field must be a Multi-reference to PEOPLE: if it is another type, tagging says so by name
//   instead of writing. Nothing else changed. HARDCODING: none.
// v1.3.49 (7 Dec 2026, Ad Maker Build S11d) — WEBSITE STATUS ON THE CLIENTS LIST. GET /finds/reads?publisher= gives each
//   customer's last website read (status ok | failed | refused, when, error, pictures found), from site_reads, for the
//   Website column (client-manager v1.4.28). Nothing else changed. HARDCODING: none.
// v1.3.48 (7 Dec 2026, Ad Maker Build S11d) — THE PEOPLE TAB. Ruled (Jeff, 7 Dec): a person is managed on its own tab of the
//   client record (ix-people v1.0.0): name, job title, email, phone, bio and credentials, photos of them, the headshot chosen
//   from those photos. PEOPLE gains Email, Phone and Bio (found by field name; each optional until added in Webflow); MEDIA
//   gains People (a multi-reference to PEOPLE: who is in the picture). GET /people/fields says which of these exist.
//   /pieces/update on a person takes email, phone, bio (and head, v1.3.47: the head is also tagged as a photo of them).
//   POST /people/photo {personId, mediaId, add} tags or untags a person on a picture. A kept website find, a new person and
//   a chosen headshot tag the person on the picture by themselves; a kept Picture whose find named a person here tags them
//   too. HARDCODING: none (fields found by name).
// v1.3.47 (7 Dec 2026, Ad Maker Build S11d) — CHOOSE A PERSON'S HEADSHOT. /pieces/update on a person takes head: a MEDIA id
//   (one of this publisher's pictures, checked as any piece is) and makes it their headshot. ix-pieces v1.0.10. HARDCODING: none.
// INBXIFY · Cloudflare Worker · ix-sales
//
// v1.3.46 (6 Dec 2026, Ad Maker Build S11d) — ONE PERSON, ONE HEADSHOT; LOGOS TRIMMED; THE /pictures PAGE. Ruled (Jeff, 6 Dec):
//   one PEOPLE row per person per customer; a headshot is one person alone facing the camera; a second headshot of a known
//   person is kept as a Picture and offered on the person ("Use this headshot instead"); logos are trimmed of empty edges
//   (Uploadcare -/trim/; the original file stays untouched); the customer's page moves to www.inbxify.com/pictures.
//   · POST /people/create: a person of the same name already on the customer is not made again: → { personId: <theirs>,
//     existed: true }. (ix-pieces v1.0.8 asks first; this is the backstop.)
//   · POST /finds/mark takes offerPersonId: the find was kept as a Picture and is offered to that person (offer_status open).
//     GET /finds gives offerPersonId and offerStatus on each find.
//   · POST /finds/offer { publisher, findId, use } → as /pictures/offer, for a website find: use: true puts its MEDIA row on
//     the person as Headshot (echo checked); either way the offer closes (used | declined).
//   · POST /pieces/update with role "Logo" on a picture also points its image at the trimmed copy (<file>/-/trim/), unless
//     it already is; trim: true does the same without a role change.
//   · Send us your pictures: a sent logo's MEDIA row is the trimmed copy; links made from now on read
//     https://www.inbxify.com/pictures?p=<token> (old /review?p= links still open the page: ix-pictures-page v1.0.1).
//   NEEDS: schema v1.12.0 (site_finds.offer_person_id, offer_status). Without it, mark with an offer and /finds/offer fail
//   with the D1 error; everything else works.
//   HARDCODING: HC-P-AMS11D-2 PICS.page now /pictures; HC-P-AMS11D-8 TRIM ('-/trim/', Uploadcare's edge trim).
// v1.3.45 (6 Dec 2026, Ad Maker Build S11d) — THE ONE-NIGHT CATCH-UP IS GONE. It read every never-read customer website on the
//   night of 5–6 Dec (v1.3.42–v1.3.43). Removed: CATCHUP_CRON, CATCHUP_UNTIL, CATCHUP_BUDGET_MS, findsCatchup and its branch in
//   scheduled(). Any cron now runs the daily sweep, as before v1.3.42. Deploy this only after the "*/10 6-9 * * *" trigger is
//   deleted on ix-sales (Settings › Triggers): with this version a trigger left in place would run the sweep every 10 minutes.
//   HC-P-AMS11C-1 retires. Nothing else changed.
// v1.3.44 (5 Dec 2026, Ad Maker Build S11d) — SEND US YOUR PICTURES. Ruled (Jeff, 5 Dec, mockup "S11c step 3 · Send us your
//   pictures"): one link per customer, no end date, made on the customer's Pieces tab; the customer's page guesses what each
//   file is, the customer confirms; every file lands kept, tagged "Sent by the customer"; nothing replaces anything.
//   The link, its opens and sends, and every file live in D1 (schema v1.11.0: picture_links, picture_sends, picture_files).
//   STAFF ROUTES (login, as every browser route):
//   · GET  /pictures/link?publisher=&customer= → { customer, link: { token, url, on, createdAt, openedAt, emailedAt, emailedTo,
//     offAt, … } | null, sends (last 5: at, by, note, files, failed), kept (every file that arrived: kind, label, mediaId,
//     personId, offerPersonId, offerStatus), draft: { to (CUSTOMERS business email), subject, message, button, fromName,
//     replyTo }, publisher, problems (setup that is missing; the Pieces tab shows it and no link is made) }.
//   · POST /pictures/link { publisher, customerId } → the link that is on, else a new one (made: true).
//   · POST /pictures/link/off { publisher, customerId } → the link stops working ("This link is turned off").
//   · POST /pictures/link/email { publisher, customerId, to, subject, message } → staff only. One email through ix-members,
//     in the publisher's name (fromName "<Contact Name> at <publisher>", ix-members v1.1.2), replies to the publisher's
//     Business Email; the message as edited, then an "Add your pictures" button and the link.
//   · POST /pictures/offer { publisher, fileId, use } → a sent headshot offered to a person already on PEOPLE (same name):
//     use: true puts it on the person (echo checked); false keeps theirs. Either way the offer closes.
//   THE CUSTOMER'S PAGE (origin + the token, no login; www.inbxify.com/review?p=<token>):
//   · GET  /pictures/<token> → { kind: 'pictures', on, publisher { company, person, logo, email when off }, title, customer,
//     limits }. The first open is recorded (opened_at) and the last one too.
//   · POST /pictures/<token>/file (multipart: file, and preview = a small JPEG the page made) → the original goes to
//     Uploadcare as it is; the preview goes to extract-client POST /sent-pictures (v1.7.0, service binding EXTRACT) for the
//     guess { kind: logo | person | picture, label, person: { name, job } | null }. → { file: { id, name, mime, size }, guess }.
//   · POST /pictures/<token>/send { name, note, files: [{ id, kind, label, person: { name, job } }] } → for each file, three
//     at a time: a MEDIA row through Scenario B (IX_CONFIG.webhooks.conditioner; uploadcareUrl on IX_CONFIG.uploadcareBase;
//     the customer's title), its Component Role checked and set by label (Logo, Headshot, Other); the name is the
//     description (a person's name for a headshot). A person: a PEOPLE row (Source "Sent by the customer"), unless one of
//     the customer's PEOPLE rows has the same name: then no new row, and the headshot is offered on the Pieces tab.
//     The publisher's Business Email gets one notice with the list and the note. A file that fails stays failed and the
//     answer lists it (sent, failed); nothing sent answers 502.
//   NEEDS: schema v1.11.0 in the ix-content D1 database; IX_CONFIG.uploadcareBase and IX_CONFIG.webhooks.conditioner;
//   extract-client v1.7.0 (binding EXTRACT, as v1.3.37); ix-members v1.1.2 for the sender name (older: the email still goes,
//   from inbxify's own name). PEOPLE Source needs the choice "Sent by the customer" (without it the row is made, unsourced,
//   with a warning).
//   HARDCODING (provisional): HC-P-AMS11D-2 PICS (40 files a send, 20 MB a file, the page address, Scenario B channel
//   "reformatter", the Source label); HC-P-AMS11D-3 PICS_ROLE (logo → Logo, person → Headshot, picture → Other);
//   HC-P-AMS11D-4 PICS_WORDS (the email, its button, the notice to the publisher). IX_CONFIG.pictures may override PICS.
//   Nothing else changed: the catch-up (HC-P-AMS11C-1) stays for tonight and goes in v1.3.45.
// v1.3.43 (5 Dec 2026, Ad Maker Build S11c; replaces v1.3.42 before its night ran) — THE CATCH-UP CANNOT GET STUCK ON ONE SITE.
//   Jeff asked what stops tonight's run from getting stuck. Two changes:
//   · Before each read the customer is marked "failed: the read started at <time> and did not finish". The read's own
//     outcome replaces that mark. So a site that hangs until Cloudflare ends the run is not tried again in the next run;
//     it shows on the Pieces tab as failed, with Read their website again.
//   · CATCHUP_BUDGET_MS is 6 minutes (was 8): no new read starts after 6 minutes, so a read in progress (a minute or two)
//     ends before the next run starts 10 minutes after this one, and two runs never read the same customer at once.
//   HARDCODING: HC-P-AMS11C-1 CATCHUP_BUDGET_MS 6 minutes. Nothing else changed.
// v1.3.42 (5 Dec 2026, Ad Maker Build S11c) — ONE NIGHT'S CATCH-UP OF CUSTOMER WEBSITES, THEN NOTHING. Ruled (Jeff, 5 Dec): the
//   Clients list holds views of the list only, so the "Website pictures" view and its button go (client-manager v1.4.24);
//   every existing customer's website is read once, overnight, 1 to 5 am Eastern on 6 Dec, and the catch-up is then removed.
//   · A second cron trigger, CATCHUP_CRON "*/10 6-9 * * *" (UTC: every 10 minutes from 1:00 to 4:50 am Eastern), runs
//     findsCatchup: for every publisher with titles, the customers with a website and no website read yet (as
//     /finds/backfill picks them), one at a time, until about 8 minutes have passed in that run or none are left. Each
//     read is the same as Read their website again (findReadOne): new pictures wait under To check on the Pieces tab; a
//     site that refuses automated reads is recorded as such. Progress goes to the Worker's log ("[ix-sales] catch-up …").
//   · After CATCHUP_UNTIL (6 Dec 2026, 10:00 UTC) the trigger does nothing, so a trigger left in place is harmless.
//   · Any other cron is the daily sweep, as before.
//   · GET /finds/summary (v1.3.41, only for the retired view) is gone.
//   HARDCODING (provisional): HC-P-AMS11C-1 CATCHUP_CRON, CATCHUP_UNTIL, CATCHUP_BUDGET_MS 8 minutes. Retire: the next
//   ix-sales version removes the catch-up.
// v1.3.41 (5 Dec 2026, Ad Maker Build S11c · step 2) — WHERE EVERY CUSTOMER'S WEBSITE READ STANDS. Ruled (Jeff, 5 Dec): the
//   Clients list gets a "Website pictures" view beside Brand colours (option A) that reads every customer's website.
//   · GET /finds/summary?publisher= → { ok, customers: [{ id, name, site, read: { status, error, at, found, added } | null,
//     waiting }], toRead, noSite }. The customers are the publisher's own (the same set /finds/backfill reads, drafts and
//     archived left out), A to Z. waiting = finds still to check. toRead = customers with a website and no read yet (what
//     /finds/backfill will read). No new table; site_reads and site_finds as v1.3.37.
//   Nothing else changed.
// v1.3.40 (5 Dec 2026, Ad Maker Build S13) — A REMINDER SAYS IT IS A REMINDER. Jeff (5 Dec, Test T4): a second email
//   for the same ad must not read as a second ad; the two subjects must tell themselves apart at a glance.
//   · The approval email's subject is now "New <Banner Ad> for Approval · <customer>" ("Banner Ad Proofs" for a proof
//     set, "Ads" for several shapes in one email).
//   · POST /ads/send-approval { …, reminder: true } (preview too): subject "Reminder - Please Approve <Banner Ad> ·
//     <customer>", and the message opens with "A reminder: … is still waiting for your OK. It is the same ad we sent
//     before, not a new one." The PUBLISHER REVIEWS row's data carries reminder: true. Everything else as v1.3.39.
//   HARDCODING: HC-P-AMS3-2 (APPROVAL_WORDS) gains the two subjects and the reminder lede.
// INBXIFY · Cloudflare Worker · ix-sales
//
// v1.3.39 (5 Dec 2026, Ad Maker Build S11b · the Pieces tab) — KEEP, DROP, AND LOOKING AFTER KEPT PIECES. Mockup
//   "S11b step 3 · Customer page Pieces tab", ruled yes (Jeff, 5 Dec).
//   · POST /finds/mark { publisher, findId, status: kept|dropped|to-check, mediaId?, personId? } → the find's status (and
//     the rows Keep made). The MEDIA row itself is made by the page through Scenario B, as every other picture is.
//   · POST /people/create { publisher, customerId, name, job, mediaId, source } → a PEOPLE row (one per person-business
//     pair): Name, Job title, Headshot (the MEDIA row), Customer, Publisher, Source (Their website / Upload / From the
//     publisher). PEOPLE's field slugs are found in its schema by their names, so none is typed here (HC-W-AMS11B-1).
//   · POST /pieces/update { publisher, kind: media|person, id, name?, job?, role?, takeOff? } → rename, change kind
//     (MEDIA Component Role, by its label), job title (PEOPLE), or take it off this customer (the customer reference
//     emptied; the row stays for the publisher).
//   · POST /pieces/delete { publisher, kind, id } → deletes the row. A MEDIA row is refused while an ad holds it or an
//     article, event, listing or person names it (the same rule as /ads/delete).
//   The row must belong to the publisher: MEDIA by its customer or its title, PEOPLE by its Publisher.
//   NEEDS: IX_CONFIG.collections.people = the PEOPLE collection id (6b130588d20fe735559c28d0), and .media as before.
//
// v1.3.38 (5 Dec 2026, Ad Maker Build S11b · Test 7) — kitchenwise.com: extract-client found 14 pictures, but copying
//   each one answered HTTP 403. extract-client asks for pictures as "INBXIFY-ClientExtractor"; this Worker asked with no
//   User-Agent at all, which many sites refuse. The copy now names itself the same way (FIND_UA, our own name, not a
//   browser's) and sends the page it was found on as Referer. Nothing else changed.
//
// v1.3.37 (5 Dec 2026, Ad Maker Build S11b) — WEBSITE FINDS, "TO CHECK". Rulings (Jeff, S11b): a customer's website is read
//   for pictures (home, About, Team, Our Staff, galleries; no blogs; at most 24); found pictures and people wait in D1
//   until inbxify staff check them, then become MEDIA and PEOPLE rows (that step is the Pieces tab, built next).
//   · POST /finds/read { publisher, customerId } → reads the customer's website (CUSTOMERS website, as brandOf picks it)
//     through extract-client /site-pictures (service binding EXTRACT), copies each new picture to Uploadcare, and adds it
//     to site_finds as status 'to-check'. A picture already found for the customer (same address) is not added again,
//     whatever its status, so a picture staff dropped never comes back. The read itself is kept in site_reads: ok,
//     refused (the website turns automated reads away: 401/403/406/429/503, shown as "Website refuses automated reads"),
//     no-site, or failed with the reason. → { ok, read: { status, error, pages, found, added }, finds }.
//   · GET /finds?publisher=&customer= → { ok, read, finds } (finds newest first; every status).
//   · POST /finds/backfill { publisher, max } → reads up to max (1 to 3, default 2) of the publisher's customers that have
//     a website and no site_reads row yet → { ok, done: [{ customerId, name, status, added }], left }. The page calls it
//     again until left is 0.
//   NEEDS: schema v1.10.0's two tables in the ix-content database (IX_DB), and a service binding EXTRACT → extract-client
//   (v1.6.0 or later). Uploads use the existing UPLOADCARE_PUB_KEY.
//   HARDCODING (provisional): HC-P-AMS11B-11 FIND_REFUSED statuses 401/403/406/429/503; FIND_BACKFILL_MAX 3;
//   FIND_UPLOAD_MAX_BYTES 5 MB (matches extract-client SP_MAX_BYTES).
//   Nothing else changed.
//
// v1.3.36 (4 Dec 2026, Ad Maker Build S12 · B3) — THE JOB-NUMBER SAFETY NET. Ruling (Jeff, 4 Dec, S11): Ad Maker quietly
//   gives a job number to any ad it opens that has none (an ad made in the Webflow editor or by Make), and the ad's name
//   is rewritten with its own first-save date.
//   · POST /ads/job-number/assign { publisher, shape, adIds: [1–4 ADS ids] } → { jobNo, names: { <id>: <new name> }, already }.
//     The publisher's old rows are seeded first (as /ads/job-number does). Each ad is read from Webflow, never the mirror,
//     and must belong to the publisher (one of its titles, or one of its customers). An ad already numbered keeps its
//     number and is not renamed (already: true when every ad had one). Otherwise the next number for the shape comes from
//     the same D1 count, and every ad given is renamed "<code>-<nnn> · <day of the earliest one's createdOn> · <customer's
//     name now>", with " · Proof A–D" (in the order given) when there are two or more. Only rows already published are
//     published again. Several ads in one call are one proof set and share the number.
//   Nothing else changed.
//
// v1.3.35 (3 Dec 2026, Ad Maker Build S10) — JOB NUMBERS, AND EXISTING ADS RENAMED TO THE NEW FORMAT. Rulings (Jeff, 3 Dec):
//   a job number like BA-005 is one running count per publisher per shape code (BA banner, SB sidebar, SPL splash,
//   TXA text ad), kept on the server, never repeating, handed out when a job starts. Saved ads are named
//   "BA-005 · Dec 3, 2026 · Got Rubbish" (· Proof A when the ad is one of a set); the date is the day of the first save
//   and never changes. The existing ADS rows are renamed, numbered oldest first.
//   1 · POST /ads/job-number { publisher, shape } → { jobNo: "BA-006", code, n }. The count lives in D1 (table
//       job_numbers, schema v1.9.0) through the IX_DB binding (the ix-content database): one statement adds one and
//       reads it back, so two jobs started at the same moment never share a number. KV could not promise that.
//   2 · POST /ads/job-numbers/seed { publisher } → { seeded, renamed, now }. Once per publisher, before its first
//       number: every ADS row of its customers (house ads apart) not yet in the new format gets one, oldest first per
//       shape. Rows of one proof set (same customer, shape and name before " · Proof A–D", saved within 30 minutes of
//       the set's first row) share one number. The count then starts after the highest. The new name is
//       "<code>-<nnn> · <day of the first row, IX_CONFIG.timeZone> · <customer's name now>[ · Proof X]". Webflow
//       renames go 100 rows a call; only rows that were already published are published again (a draft stays a draft).
//       What was renamed is kept in job_number_seeds.report_json. /ads/job-number seeds first by itself, so a number
//       can never be handed out before the publisher's old rows are numbered.
//   3 · A seed already running for the publisher (another tab) answers 503 "being set up"; Ad Maker asks again.
//       A seed left half-done for over 5 minutes is taken over.
//   NEEDS: the IX_DB D1 binding on this Worker (the ix-content database), with schema v1.9.0's two tables.
//   HARDCODING (provisional ids for the HC delta)
//   · HC-P-AMS10-1  JOB_CODES banner BA, sidebar SB, splash SPL, text TXA (mirrors ta-admaker NAME_CODES, HC-P-AMS4-3)
//   · HC-P-AMS10-2  JOB_PAD 3 digits (BA-001; BA-1000 after 999); SEED_SET_MIN 30; SEED_STALE_MIN 5
//   · HC-P-AMS10-3  the date in a renamed row's name uses IX_CONFIG.timeZone, else America/New_York
//
// v1.3.34 (3 Dec 2026, Ad Maker Build S9) — GET /ads ANSWERS EACH TITLE'S SHAPE BUNDLES. Ruling (Jeff, 3 Dec): Ad Maker's
//   Saved screen offers "Make the sidebar next" only when the title's TITLES-ADMIN `shape-bundles` pairs the saved shape
//   with another (SR-15: pairs like banner>sidebar; empty = IX_CONFIG.shapeBundleDefault, else banner>sidebar; `none` =
//   every shape apart). The answer gains bundles: { <TITLES-ADMIN id>: [[from, to], …] } for the publisher's titles.
//   Nothing else changed. First reader of the `shape-bundles` field (named in JOIN.ta since v1.0).
//
// v1.3.33 (3 Dec 2026, Ad Maker Build S8 · Test 5b) — THE PROOF-SET EMAIL MATCHES THE FOUR CHOICES. Its words still
//   offered "approve others for future use", which the publisher's page no longer has on a set (ruled 3 Dec). Words only.
//
// v1.3.32 (3 Dec 2026, Ad Maker Build S8, Step 2) — DELETE NEVER TAKES A PICTURE SOMETHING ELSE USES.
//   Ruling (Jeff, 3 Dec): delete keeps any picture row that an article, event or listing uses, as it keeps one another
//   ad uses.
//   · POST /ads/delete reads ARTICLES, EVENTS and REAL ESTATE (IX_CONFIG.collections.articles, .events, .realEstate).
//     A MEDIA row is kept when any of their rows names it, or holds its picture file; the picture file on Uploadcare
//     is kept the same way. If any of the three is not set, no MEDIA row is deleted and the notice says which to set.
//   · Found in Test 4: an open link that also carries other ads kept the deleted ad, so the publisher's page would
//     still show it and could not be submitted. After the ADS row is deleted, the ad is taken off every such link
//     (data.items), and the notice no longer lists those links as something left to do.
//   HARDCODING: none new. Which rows "use" a MEDIA row is read from the whole row (its id or its file id anywhere),
//   not from field slugs.
//
// v1.3.31 (3 Dec 2026, Ad Maker Build S8, Step 2 · Test 4) — DELETE UNHOOKS THE PICTURE ROWS FIRST.
//   Found in Test 4: Webflow refuses to delete an ADS row while a MEDIA row's "ad" still points at it (HTTP 409,
//   "still being referenced by"). POST /ads/delete now: works out the MEDIA rows first; clears "ad" on every row that
//   names this ad; deletes the ADS row (if that fails, the "ad" links are put back and the error is told); then
//   deletes the ad's own MEDIA rows (a row another ad holds is kept, as before). Any other 409 from Webflow is told in
//   plain words with the name of the row that still points at the ad.
//
// v1.3.30 (3 Dec 2026, Ad Maker Build S8, Step 2) — EVERY AD'S PICTURE ROWS ARE LINKED BOTH WAYS.
//   Ruling (Jeff, 3 Dec): MEDIA gains a reference to ADS, slug "ad". An ad's picture row points at the ad, and the
//   ad's Media Items (media-items) points at the row.
//   · NEW POST /ads/link-media { adIds:[…] } or { all:true }, plus dry:true to report without writing. Staff only.
//     For each ad: its MEDIA rows are the ones in media-items, plus any row holding one of the ad's picture files
//     (img-main or the old shape fields) that media-items is missing (added to media-items). Each row's "ad" is set
//     to the ad. A row that two ads hold, or whose "ad" already names another ad that still exists, is left as it is
//     and reported under shared. Answers { ok, dry, ads, linked, added, already, shared[], missing[], changes[] }.
//     Ad Maker calls it after every Save; { all:true } is the one-off run for ads made before this.
//   · POST /ads/delete (and a publisher's "Not approved, delete it") finds the ad's MEDIA rows through the links
//     (media-items, and rows whose "ad" names it) and keeps the file-id match as a fallback for older rows. A row that
//     another ad also holds in its media-items is kept and reported, never deleted.
//   Needs IX_CONFIG.collections.media (as delete already did). Nothing else to set.
//   HARDCODING (provisional): HC-P-AMS8-5 JOIN.ad.media 'media-items' and JOIN.media.ad 'ad'.
//
// v1.3.29 (3 Dec 2026, Ad Maker Build S8) — FOUR CHOICES ON EACH PROOF, FOR THE CLIENT AND FOR THE PUBLISHER.
//   Rulings (Jeff, 3 Dec): each proof of a set offers: Approve this one to run · I want to use this one, but want
//   changes first · Not approved, but save for potential future use · Not approved, delete it. The publisher's page has
//   the same four (ruled: "Approve for future use" is dropped on proof sets; a single ad keeps its three choices).
//   Only the one pick is required (approve, or use with changes); a proof left unanswered counts as "save".
//   · The client's answer (POST /review/<token>/answer) on a proof of a set: 'approve' | 'change' | 'keep' | 'delete'.
//     At most one approve/change a set. A single ad still takes approve | change.
//   · The publisher's decision (POST /review/<token>/decide) on a proof of a set: 'approve-current' | 'send-back' (the
//     one pick) | 'not-approved' | 'delete'; anything else, or nothing, is 'not-approved'. 'delete' runs last, after the
//     pick and the not-approved ones, and is the same true delete as Delete this ad on the board (ADS row, its MEDIA rows,
//     its Uploadcare picture; a link that carries other ads stays open; the shared Canva design is not touched).
//     Nothing is deleted on the client's word alone: only when the publisher submits.
//   · deleteAd's work moves to deleteAdCore so a publisher's confirmed decision can run it without a staff login;
//     deleteAd (the board's Delete) still needs staff.
//   · The "your client answered" email names every answer, keep and delete included.
//   HARDCODING: HC-P-AMS8-2 gains the keep and delete words.
//
// v1.3.28 (2 Dec 2026, Ad Maker Build S8) — SEVERAL PROOFS OF ONE SHAPE, ONE DECISION, AND THE CLIENT'S HOP.
//   Rulings (Jeff, 2 Dec, canvas "Ad Maker S8 · Several proofs per shape", text and voice):
//   · One proof is one page of one Canva design. Each proof sent is its own Pending ADS row (Ad Maker names them
//     "… · Proof A"). One approval email can carry up to 4 proofs of a shape (PROOF.max); two or more of one shape are
//     a proof set, lettered A, B, C, D in the order sent.
//   · A set needs ONE decision: the picked proof is either approved and made current, or sent back with a note (the
//     changes are asked on that proof). With a pick made current, the publisher may also approve others "for future
//     use" (the existing Approved value on an ad that is not current). Every other proof is set to "Not approved":
//     kept, never runs, never waiting, and Ad Maker can open it again. A single ad keeps its three choices.
//   · "Approve and hold" reads "Approve for future use" in every word this Worker writes (emails, notices). The
//     PUBLISHER REVIEWS Action option keeps its label "Approve and hold" (a Webflow option; renaming it changes nothing
//     for anyone who reads the words).
//   · Two hops: inbxify never writes to the publisher's client. From his approval page the publisher can ask his client
//     first: POST /review/<token>/ask makes an "Ask the advertiser" link (no login) for the proofs still waiting, tied
//     to his link (Review Data parent), and answers the words for his own email program. His client picks one proof of
//     each shape and approves it or asks for changes on it (POST /review/<token>/answer, one answer per set). The
//     publisher is then emailed "your client answered" with his own link; his page shows the client's pick filled in.
//     He can keep it or change it, and nothing is final until he submits.
//   · GET /review/<token> (an approval link) gains on each item proof and setSize, and client { answer, change, by, at }
//     when his client has answered; and asked { sentAt, answeredAt, by, link } for the newest client link.
//     An advertiser link's items gain proof, setSize and text, and pictures read from the ADS row first.
//   · GET /ads: a version whose approval is "Not approved" has state 'idea'. A sent{} entry gains proofs (how many of
//     that shape rode on that email).
//   · POST /ads/send-approval preview with { customer, shape, proofs: n } draws n proof slots in the frame; every
//     picture mark carries data-proof="A" … (ix-approval-mail v1.0.5 fills each from Check's own pages).
//   · Take back an approval email also closes the client links made from it. A decided approval link closes them too.
//   WEBFLOW: the ADS Option fields banner-approval, sidebar-approval, splash-approval and text-ad-approval need the choice
//   "Not approved" (a set's decision refuses plainly, before anything is written, when it is missing).
//   HARDCODING: HC-P-AMS8-1 PROOF (4 a shape, letters A to D); HC-P-AMS8-2 the words in APPROVAL_WORDS, FWD_WORDS and
//   CLIENT_WORDS; HC-P-AMS8-3 the approval option label "Not approved" (ADS_TAB.approval.notApproved).
//
// v1.3.27 (2 Dec 2026, ASF Rethink A5) — PROMISED ARTICLES ARE NOT SENDS.
//   Found in Test 6 (Jeff, 2 Dec): a sponsorship with 12 sends and 1 article a month showed Qty 24 and two tiles a
//   month, because every obligation on a sale was counted as a send. The same mix would have reached the Revenue
//   tab (the month's sponsor slot), Ad Maker (an obligation with no shape reads as a banner) and the sponsor list.
//   · An obligation of type "Article" (HC-S-12) is never a send: the board, Qty, Remaining, pace, the section, the
//     run months, the sponsor list (/sponsors, /revenue's sponsors and its obligations) all leave it out.
//   · GET /sales rows add articleObs { qty, linked, ran, open } beside articles (the promise).
//   · GET /obligations leaves article obligations out unless kind=article (only them) or kind=all (everything).
//     The Article Form asks kind=article (ta-asf-article v1.0.50); the Obligations tab asks kind=all (ps-obligations
//     v1.0.10) and draws them in their own box. Ad Maker and every other caller see no change.
//   Nothing in Webflow changes: the 12 article obligations already made for SR-0007 are right as they are.
//
// v1.3.26 (2 Dec 2026, ASF Rethink A5) — A FRANCHISE SPONSORSHIP CAN PROMISE ARTICLES.
//   Ruled (Jeff, 2 Dec): an article that comes with a franchise sponsorship is recorded through OBLIGATIONS, and the
//   article obligations exist when the sale is entered. A sponsorship may promise a number of articles each month, or a
//   number over the whole sale ("it's likely both").
//   · The sale body takes articles: { count, per: 'month' | 'sale' } for a franchise sponsor only. Stored as JSON in
//     the SALES RECORDS PlainText field articles-included (Jeff adds it in Webflow). Count 0, or no field sent, is no
//     promise. A count above 0 with no such field on SALES RECORDS is refused with the fix.
//   · Saving the sale makes the article obligations, beside the band sends: per month, that many for each month the
//     sale runs; over the whole sale, that many spread evenly across its months. Each is an OBLIGATIONS row of type
//     "Article", Open, due in its month, on the sale's title, named on from the band sends (SR-0012-05 …).
//   · Editing the sale treats them as the band sends are treated: open ones are cancelled and made again from the new
//     terms; ones that are placed, ran or missed keep their month.
//   · GET /sales returns articles: { count, per } (or null) so the sale form can show it.
//   The Article Form (ta-asf-article v1.0.49) lists these under Sponsorship and links one to an article on Save.
//   HARDCODING: HC-S-12 the field slug articles-included and the obligation type label "Article" (an existing option).
// SALES RECORDS and OBLIGATIONS: the one place the rules live. The portal
// (S2) and Studio (S3) both call this; the Revenue Picker (S4) and Scenario
// 108 (S5) call it too. Scoping: Sales-Records-Obligations-Scoping-v0_7.md.
// Since v1.3.0 also the portal's Ads tab and the advertiser review page.
//
// v1.3.25 (28 Nov 2026, Ad Maker Build S6) — A TEXT AD IN THE APPROVAL EMAIL AND ON THE REVIEW PAGE.
//   Ad Maker now writes text ads (ta-admaker v4.12.29) and sends them for approval like any shape. A text ad has no
//   picture, so where a picture goes the email shows the ad as a small Find card: its title, its blurb and its
//   meta line ("street · detail"), read from ADS (TXA_FIELDS: short-title, short-text, txa-meta).
//   · POST /ads/send-approval: each text item carries text { title, body, meta } from its ADS row. The preview for
//     an ad not saved yet (customer + shape) takes them from the request: textAd { title, body, meta }.
//   · GET /review/<token>: a text item gains text { title, body, meta } beside picture (null).
//   No schema change. No new variable or binding. HARDCODING: HC-P-AMS6-10 TXA_FIELDS, the card's look in the email.
// v1.3.24 (28 Nov 2026, Ad Maker Build S6) — TAKE BACK CHOOSES WHICH EMAILS; WARNINGS REACH THE LOG.
//   Ruling (Jeff, 28 Nov): with more than one approval email out for an ad, Take back lets him pick which to close.
//   · GET /ads: a version's sent gains all: every open approval email for that ad and shape, newest first
//     { reviewId, to, toName, test, sentAt, openedAt, until, otherAds }. sent itself is still the newest one, with
//     links = how many are open. Closing one link no longer hides the others: before, a closed link that was newer
//     than an open one dropped the open one from the card.
//   · POST /ads/approval/withdraw { publisher, adId, reviewIds? }: with reviewIds, only those open emails close;
//     without, every open one (as before).
//   · Every warning (run.warn) is also written to the Worker log (console.warn), so a failed notice email shows in
//     Observability with its reason. Before, it only went back in the answer's meta.warnings.
//   No schema change. No new variable or binding.
// v1.3.23 (28 Nov 2026, Ad Maker Build S6) — ONE DECISION CLOSES EVERY OTHER APPROVAL LINK FOR THAT AD.
//   Found by Jeff (28 Nov, Test 8): AA ChemDry's banner had two approval emails out. He approved and held from one;
//   the other link stayed Open, so the board still showed the banner "With publisher · link not opened yet", and that
//   second link could still have been used to decide again. Now, whenever an ad is approved (made current or held) or
//   sent back, from any place (the email link, the Portal, Ad Maker, the board), every other open "Send for approval"
//   link holding that ad and shape records the same decision on it (decidedElsewhere: true). A link whose every ad is
//   then decided is marked Done, so it opens on "This link has been used" with what was decided. A link that holds
//   other ads still waiting stays open for those. No schema change. No new variable or binding.
// v1.3.22 (28 Nov 2026, Ad Maker Build S6) — A SPLASH SITS BESIDE THE WORDS IN THE APPROVAL EMAIL, LIKE A SIDEBAR.
//   ADS now has Splash Approval, so Ad Maker sends splashes for approval (ta-admaker v4.12.27). A splash is tall
//   (1080 x 1280): at 536 px under the words it would be about 635 px tall and push the button out of sight. Splash
//   and sidebar are the two upright shapes; both go out 240 px wide, and when every picture is one of them they sit
//   to the right of the words, the button and the date line. With a banner in the email too, the banner stays 536 px
//   under the words and the upright ones follow at 240 px. The splash already had its approval field, pointer and
//   Scenario G / 114 keys in ADS_TAB.shapes (HC-P-PP8-3), so /decide and the review page need no change.
//   No schema change. No new variable or binding. HC-P-AMS6-1 now covers the splash too.
// v1.3.21 (27 Nov 2026, Ad Maker Build S6) — THE APPROVAL EMAIL IN A POP-UP; A SIDEBAR SITS BESIDE THE WORDS.
//   (v1.3.20 was on the preview branch only, never deployed. v1.3.21 adds the email's paragraph style on the message mark.)
//   Rulings (Jeff, 27 Nov, on the B2 mockup): Check and the board card open one pop-up that shows the whole email as
//   it lands, with the subject and the message editable in place; a test goes to Jeff word for word ("Hi Doug").
//   · The approval email's body is built in one place, approvalMailInner(). The email that is sent and the pop-up's
//     copy come from the same code, so the pop-up can never show a different layout from the one Doug gets.
//   · POST /ads/send-approval { …, preview:true } (both forms: items, or customer + shape) gains
//     frame: the email's body HTML (the cream ground and the white card, no <html>/<body>) with two marks the pop-up
//     fills: <div data-ix-mail="message" style="<the email paragraph style>"></div> where the message goes, and on each picture data-ix-mail="picture"
//     data-shape="<shape>" (src empty when the ad is not saved yet: Check fills it with the Canva PNG). The link is "#".
//   · A sidebar goes out 240 px wide. When every picture in the email is a sidebar, the sidebar sits to the right of
//     the words, the button and the date line (it was 536 px wide under the words, about 1,070 px tall). In an email
//     with a banner too, the banner stays 536 px under the words and the sidebar follows at 240 px.
//   No schema change. No new variable or binding.
//   HARDCODING: HC-P-AMS6-1 the sidebar's 240 px width and the 24 px gap beside it (email layout).
// v1.3.19 (26 Nov 2026, Ad Maker Build S4) — AD PICTURES READ FROM ADS img-main FIRST (Image Links S4d).
//   adPicture() (the approval email and the /review page) takes img-main, then the shape's old field. POST /ads/delete
//   collects img-main with the old fields, so its picture file and MEDIA row are still found once the old fields go.
//   The board's version pictures already come from ix-issue-data /customer-ads, which reads img-main first.
//   No schema change. No new variable or binding.
// v1.3.18 (25 Nov 2026, Ad Maker Build S4) — A SEND-BACK CARRIES THE ADVERTISER'S WORDS UNDER THE PUBLISHER'S NOTE.
//   Ruling (Jeff, 25 Nov, by voice): when the advertiser has answered and the publisher sends the ad back, the note inbxify
//   sees holds both, the publisher's note on top, so the publisher does not copy and paste.
//   · GET /ads: a version's sentBack gains publisherNote (the publisher's own words) and advertiser { at, by, answer,
//     like, change } (the last answer on that ad before the send-back); sentBack.note is the two together:
//     "<publisher's note>\n\nThe advertiser (<name>, <day>) asked for changes. Changes: <change> · Liked: <like>".
//     Everything that shows the note (the board, Ad Maker's fix) shows both with no change of its own.
//   Built on v1.3.17. Nothing else changes.
// v1.3.17 (25 Nov 2026, Ad Maker Build S4) — TAKE BACK AN APPROVAL EMAIL, KEEP THE AD.
//   Ruling (Jeff, 24 Nov, S4 B1): an action that stops an approval link but keeps the ad. The card asks first.
//   · NEW POST /ads/approval/withdraw { publisher, adId }  Staff only. Every open "Send for approval" row of this
//     publisher that carries the ad (Send again leaves the earlier link working, so there can be more than one)
//     → Withdrawn, with withdrawnAt / withdrawnBy in its data. A link past its date is left alone (it has stopped).
//     The ADS row is not touched. A stopped link shows "This link is closed" (v1.3.14's rule).
//     Answers { ok, links, otherAds:[{ adId, shape, name }], unconfirmed }. otherAds are the other ads on those links:
//     their link stops too. 409 when no open approval link carries the ad.
//   · GET /ads: a version's sent{} gains links (how many open approval links carry it) and otherAds (how many other
//     ads ride on them), so the card can say so before it asks.
//   Built on main's v1.3.16. Nothing else changes.
// v1.3.16 (24 Nov 2026, Publisher Portal S14) — EVERY SALE ANSWERS ITS SECTION. THE RULE LIVES HERE ONLY.
//   Ruling (Jeff, 24 Nov, S13 ruling 4, S14 answers 2 and 3): obligations tables are four sections, top to bottom, and a sale
//   sits in the first one that fits. GET /sales rows gain section ('needs' | 'running' | 'later' | 'ended') and sectionWhy
//   (one plain sentence for the Needs you rows, else ''). The Portal, the client page and anything else read these words;
//   none of them works the rule out.
//     needs    a missed send with no make good (any status); or, on an Active sale, behind pace; or a send due and not
//              placed in the month's last issue: the month has passed, or at most one issue of the sale's magazines is
//              still to come this month (today or later). Before that, a due send leaves the sale in Running now.
//     ended    the sale is Ended; or nothing is left to run and its last month has passed (S14 answer 2).
//     later    the first send is in a future month.
//     running  everything else: this month is inside the run.
//   GET /sales also answers sections: [{ key, label }] in order, so every table draws the same names.
//   Built on main's v1.3.15. Nothing else changes.
//   HARDCODING (provisional): HC-P-PP14-1 the four section keys and labels (SECTIONS); HC-P-PP14-2 "the month's last issue"
//   is at most one PUBLICATION PLAN of the sale's magazines with a publication-date from today to the month's end.
//// v1.3.15 (24 Nov 2026, Publisher Portal S11/S12 · Build 2) — OBLIGATIONS DRIVE THE REVENUE TAB.
//   Written in S11 as v1.3.14 on v1.3.13 (branch agent-pp12-build2, never deployed). Ad Maker S3 took v1.3.14 on main
//   (the stopped approval link, deployed), so this is that change merged onto main's v1.3.14 as v1.3.15. Nothing below differs.
//   Rulings (Jeff, 23 Nov): one engine for every sale. A sale is a number of sends; each issue that carries the
//   customer uses one send owed that month; once the month's sends are used, a further run is an extra and counts
//   nothing. A franchise sponsor is counted the same way. How long a sponsor shows on the website is a separate
//   choice on the sale: "On the website" = Whole run (default; blank means Whole run) or Weeks in an issue.
//   · SALES RECORDS gains the Option field on-the-website (Whole run, Weeks in an issue). POST /sales and
//     PATCH /sales/<id> take onWebsite (a franchise sponsor only; 400 on any other product). It is written only
//     when sent, so a Worker deployed before the field exists still saves every other sale. /sales answers
//     onWebsite on sponsor records (blank → Whole run).
//   · GET /sponsors takes an optional month=YYYY-MM (default this month). It (ix-issue-data's call) leaves out "Weeks in an issue" sponsors, so the site falls back to the sponsor
//     on the franchise's story in the current issue: the weeks they run. ?all=1 gives every live sponsor, each
//     with web: "Whole run" | "Weeks in an issue". Each entry also carries endsSoon (see renewal below).
//   · NEW GET /revenue?title=<TITLES-ADMIN id>&edition=<NEWSLETTER id> (login). One read for the IPP Revenue tab:
//       month        the issue's month (its PUBLICATION PLAN publication-date; today's month without an edition)
//       plan         { id, name, date }; laterIssues [{ id, name, date }] the title's other plans later that month;
//       lastInMonth  true when no later plan of the title falls in the month (Compile's stop)
//       obligations  every send for the title due that month (pool sends the title may carry included), and any
//                    send assigned to this edition, not cancelled: { id, name, salesId, sales, customerId,
//                    customer, shape, franchiseId, franchise, week, dueMonth, status, editionId, edition, here,
//                    adId, makeGoodOf, pool }. here = assigned to this edition.
//       sponsors     every live Franchise Sponsor sale on the title this month (as /sponsors?all=1)
//       renewSends   the red-expiry threshold in use
//   · NEW POST /obligations/place { edition, title, assign:[{ id, ad? }], unassign:[id] } (login). The Revenue
//     tab's Save. Each item goes through the same assign rules as /obligations/<id>/assign, with the edition, and
//     is answered on its own: results [{ id, ok, status, error, unconfirmed }]. A send already assigned to another
//     edition is refused (409) and not moved. Unassign only takes sends assigned to this edition.
//   · /obligations/<id>/assign refuses a send already assigned to another edition (was silently moved).
//   · Renewal: a sponsor sale with remaining sends at or under IX_CONFIG.sponsorRenewalSends (default 2) is
//     endsSoon, the IPP and TA Studio show its end month in red.
//   Built on v1.3.14 (Ad Maker Build S3). Nothing else changes.
//   HARDCODING (provisional): HC-P-PP11-1 the option labels "Whole run" and "Weeks in an issue" (WEB), read by
//   label from the schema as every option is. HC-P-PP11-2 the renewal default of 2 sends when
//   IX_CONFIG.sponsorRenewalSends is not set. HC-P-PP11-3 "the month's later issues" are the title's PUBLICATION
//   PLAN rows with a later publication-date in the same month (the same source as HC-S-6).
//
// v1.3.14 (24 Nov 2026, Ad Maker Build S3) — A STOPPED APPROVAL LINK SAYS SO.
//   Found by Jeff (24 Nov, Test 6): after an ad was deleted, the old approval email's link still opened the page
//   with its three choices, as if it could be answered. (The answer itself was already refused.)
//   · GET /review/<token> for an approval link answers { kind:'approval', closed:true, publisher, sentBy } and no
//     items when the row is Withdrawn, or when none of its ads exists any more. ps-review v1.0.5 shows one card.
//   · An approval link whose ads are partly gone lists only the ads that still exist.
// v1.3.13 (23 Nov 2026, Ad Maker Build S3) — DELETE ALSO REMOVES THE PICTURE FILE FROM UPLOADCARE.
//   Ruling (Jeff, 23 Nov): yes, store the Uploadcare secret key on ix-sales so Delete removes the file too.
//   · New secret UPLOADCARE_SECRET_KEY (with the existing UPLOADCARE_PUB_KEY). Without it Delete works as in
//     v1.3.12 and says the file is still there.
//   · POST /ads/delete, step 4, after the rows are gone: for each of the ad's picture file ids,
//     DELETE https://api.uploadcare.com/files/<id>/storage/ (REST v0.7, Uploadcare.Simple).
//     A file is KEPT, and said so, when another ADS row or a remaining MEDIA row still holds its id.
//     The answer gains deleted.files (a count). Uploadcare's CDN may go on serving a copy for a while.
//   HARDCODING: HC-P-AMS3-11 UC_API (Uploadcare's REST address and version header).
// v1.3.12 (23 Nov 2026, Ad Maker Build S3) — DELETE AN AD FOR GOOD. Staff only.
//   Ruling (Jeff, 23 Nov): Delete is a true delete, behind an acknowledgement that says it cannot be undone.
//   · POST /ads/delete { publisher, adId }
//     Refuses (409) when the ad is a customer's current ad for any shape, when an OBLIGATIONS row points at it, or
//     when the Run Log shows it has run. Otherwise, in this order:
//       1. every open or answered PUBLISHER REVIEWS row whose items are all this ad → Withdrawn (its link stops);
//          a row that also carries other ads is left and named in "kept";
//       2. the ADS row: unpublished (DELETE …/live), then deleted (DELETE);
//       3. MEDIA rows that hold one of the ad's picture files, when IX_CONFIG.collections.media is set: the same two
//          calls. A row is matched by the Uploadcare file id found anywhere in its fields (no MEDIA slug is typed).
//     Answers { ok, deleted:{ ad, media, links }, kept:[…], pictures:[urls], name }.
//     NOT done here, and said in "kept": the picture files on Uploadcare (this Worker has only the public key, which
//     cannot delete) and the Canva design (Canva's API cannot delete; the page opens it).
//   · Run.remove(collId, id): the two Webflow calls.
//   HARDCODING: HC-P-AMS3-9 UC_FILE_ID (the shape of an Uploadcare file id in a link).
//
// v1.3.11 (22 Nov 2026, Publisher Portal S10 · Build 1) — THE LIVE FRANCHISE SPONSOR, ONE READ FOR THE SITE AND THE IPP.
//   Rulings (Jeff, 15, 18, 19 Nov): a franchise sponsor comes from the Franchise Sponsor sale first. One sponsor per
//   franchise at a time; the sponsor is shown for the whole month its sale covers. Several sponsors on one franchise
//   in the same month is deferred (when it comes: up to a set limit, someone always shown, site displays split by
//   alternating page views, the newsletter not split). The limit is a setting now so that change is not a rewrite.
//   · GET /sponsors?title=<TITLES-ADMIN id>  (X-IX-Key: this Worker's IX_KEY, or ISSUE_DATA_KEY, the value
//     ix-issue-data holds as IX_SERVICE_KEY, so ix-issue-data can call through a service binding with no new secret).
//     Answers { ok, title, month, limit, sponsors:[{ franchiseId, franchise, customerId, customer, salesId, sales,
//     runFrom, runTo, qty, remaining, thisMonth:{ state, obligationId, name } | null }], waiting:[…same shape],
//     problems:[] }. A record is LIVE when it is not archived, its status is not Ended, its product's slot-shape is
//     the sponsor band, it names a franchise and a customer, it is sold on the title, and this month (UTC) falls
//     inside its run (the first to the last due month of its sends that are not cancelled; a Window ends at its
//     window end). sponsors holds at most `limit` per franchise, the earliest run first; any further live record
//     goes in waiting and is named in problems. thisMonth is the state of the send due this month (ran, planned,
//     due, missed, toCome), null when the record has no send this month.
//   · POST /sales and PATCH /sales/<id> refuse (409) a Franchise Sponsor record whose months overlap `limit` other
//     records that are not Ended on the same franchise and title, naming them. Scoping v0_7 open item 3: a state the
//     rule forbids is not reachable. An Ended record never blocks.
//   · IX_CONFIG gains optional "sponsorsPerFranchise" (whole number, default 1).
//   Nothing else changes. Built on v1.3.10 (Ad Maker Build S3).
//   HARDCODING: HC-P-PP10-1 the sponsor slot-shape label 'sponsor band' (SPONSOR_SHAPE; validateSale tested the same
//   words since v1.0). HC-P-PP10-2 the limit's default of 1 when IX_CONFIG.sponsorsPerFranchise is not set.
//   HC-P-PP10-3 "this month" is the UTC month, not the title's time zone (a few hours' difference at a month's turn).
//   HC-P-PP10-4 /sponsors accepts ISSUE_DATA_KEY as well as IX_KEY (the secret both Workers already share).
// v1.3.10 (22 Nov 2026, Ad Maker Build S3) — THE APPROVAL EMAIL CAN BE READ AND EDITED BEFORE IT GOES.
//   Ruling (Jeff, 19 Nov): Send for approval must show the email and let him change it, in place, before sending.
//   · POST /ads/send-approval { …, preview:true } writes nothing and sends nothing. It answers the email as it would
//     go: { preview:true, subject, message, to:{ publisher:{name,email}|null, test:email }, until, linkDays }.
//     With preview, a publisher with no Contact Name or Business Email is not an error (to.publisher is null).
//     preview may name { customer, shape } in place of items: the words for an ad that is not saved yet.
//   · POST /ads/send-approval { …, subject?, message? } sends those words in place of the standard ones (subject up
//     to 200 characters, message up to 4000; a blank line starts a new paragraph). The pictures, the Review and
//     decide button and the "works until" line are still added under the message. Review Data records edited:true.
//   HARDCODING: HC-P-AMS3-2 gains the limits MAIL_SUBJECT_MAX 200 and MAIL_MESSAGE_MAX 4000.
//
// v1.3.9 (18 Nov 2026, Ad Maker Build S3) — INBXIFY APPROVES, AND APPROVAL BY EMAIL.
//   Rulings (Jeff, 18 Nov): inbxify always keeps the right to approve, through this Worker, on the same path as the
//   publisher's Portal decisions (Scenario G approveAd, then 114, then the PUBLISHER REVIEWS row), logged as approved
//   by inbxify for the publisher. Until the Portal is in use, approval goes by email: a link that needs no login.
//   · POST /ads/<adId>/decide gains { as:"inbxify" } (honoured for a staff login only): Sent By reads "inbxify for
//     the publisher · <login>" and Review Data carries by:"inbxify". Nothing else in the route changed, so the same
//     Make scenarios fire. Without the flag a staff login still acts as the publisher (the Portal's staff view).
//   · POST /ads/send-approval { publisher, items:[{adId, shape}], to:"publisher"|"test" }   Staff only. One email
//     with one link for every ad named (same customer; each must be Pending or Sent back, and not live).
//     to "publisher" = PUBLISHERS Business Email and Contact Name (both required: no fallback address);
//     to "test" = the staff login's own address, with the very same email. Writes a PUBLISHER REVIEWS row (Action
//     "Send for approval", Status Open, Token, Expires = now + linkDays; Review Data { kind:"approval", test, sentTo,
//     sentToName, sentAt, items[] }), then sends through ix-members POST /send (the MEMBERS binding, the caller's
//     login). Counts only when Resend answers with a message id; a failed send marks the row Expired and errors.
//   · GET  /review/<token> answers kind:"approval" for such a link: the items with their pictures and what is
//     running now per shape. An advertiser link answers as before (kind "advertiser").
//   · POST /review/<token>/decide { items:[{adId, shape, action, note?}] }   No login: the token is the key.
//     action approve-current | approve-hold | send-back (note required). Each runs the very same decide() as the
//     Portal. Sent By reads "<Contact Name> · by email link", or "inbxify (test email) · <address>" for a test link
//     (ruled 18 Nov: an approval from a test email counts). The link row closes (Status Done) once every item has a
//     decision. The staff login that sent the link is then emailed what was decided (ix-members /send with the
//     service proof); a failed notice never undoes a decision and is reported in notify.
//   · GET  /ads also answers contact { person, email } (PUBLISHERS Contact Name and Business Email) and you { email, staff }.
//   · GET  /ads: a version with an open approval link carries sent { reviewId, to, toName, test, sentAt, openedAt,
//     until, url }. decided gains inbxify (true for an inbxify approval) and via ("email" for a link decision).
//   · The daily sweep also expires open approval links past Expires.
//   WEBFLOW: PUBLISHER REVIEWS Action needs the choice "Send for approval" (the route says so plainly if it is missing).
//   HARDCODING: HC-P-AMS3-1 RV_ACTION.sendApproval "Send for approval" (Option label); HC-P-AMS3-2 APPROVAL_WORDS
//   (the email's words and layout, the Sent By phrases); HC-P-AMS3-3 MAIL_PROOF "ix-mail:" (pairs with ix-members).
//
// v1.3.7 (18 Nov 2026, Ad Maker Build S1 · the T-A Ads tab) — EACH CUSTOMER CARRIES ITS BRAND RECORD.
//   GET /ads?publisher= : every customer row gains brand { logo, logoLight, main, accent, fontHead, fontBody, phone,
//   website, email, socials{instagram, facebook, linkedin, tiktok, youtube, x, pinterest, houzz}, booking, defaultLink }
//   read straight off the CUSTOMERS row ix-sales already lists (no extra Webflow call). The T-A Ads tab lists every
//   customer of the publisher, and Ad Maker's Make sidebar needs the logo, colours, fonts and contacts of a customer
//   who may sit on another title's TITLES-ADMIN page, where the page's hidden customers list cannot supply them.
//   The portal (ps-ads) ignores the new field. No other change.
//   HARDCODING: HC-P-AMB1-1 the CUSTOMERS slugs in CUST_BRAND (the same slugs client-manager and ta-admaker read).
// v1.3.6 (10 Nov 2026, Publisher Portal S9, Test 6) — GET /ads/requests also answers sentBack[]: the latest Send back
//   decision per ad and shape for the publisher, { adId, shape, note, by, at }, read from PUBLISHER REVIEWS. Ad Maker's
//   Sent back items read their note from here; the portal writes the note to PUBLISHER REVIEWS (Send-back Note), never to
//   ADS, so Ad Maker showed "No note came with the send-back". No other change.
// v1.3.5 (10 Nov 2026, Publisher Portal S9 · Request a new ad) — THE PUBLISHER ASKS INBXIFY FOR NEW ADS.
//   Rulings (Jeff, 10 Nov, mockup v0.13 accepted): one "Request new ads" box per customer in the portal; the publisher
//   ticks one or more shapes, gives an optional wanted-by date, a required note and optional files. No limit: every
//   ticked shape is its own PUBLISHER REVIEWS row (Action "Request new ad", Status Open), one job in Ad Maker each, and a
//   shape may have several open at once. A request is for all of the publisher's titles (it names no title). It closes
//   when inbxify saves the job made from it in Ad Maker (Status Done), or when the publisher withdraws it (Withdrawn).
//   What the request holds sits in Review Data (field rule: no template binds it, nothing finds rows by it, nobody edits
//   it in Webflow): { kind:'request', requestId, shape, wantedBy, note, files[{name,url}], askedAt }.
//   WRITE (login + origin; the customer must be the publisher's)
//   · POST /ads/request { publisher, customer, shapes[], wantedBy?, note, files? }  → one row per shape, sent together
//     (one requestId). Note required. Answers { requests:[{id, shape}] }.
//   · POST /ads/request/file { publisher, name, type, data }  data = the file as base64 (the portal's api is JSON only).
//     → Uploadcare (UPLOADCARE_PUB_KEY, the review page's path) → { url, name }. 20 MB at most.
//   · POST /ads/request/<reviewId>/withdraw { publisher }  An open request of this publisher → Withdrawn.
//   · POST /ads/request/<reviewId>/done { adIds? }  Staff only (Ad Maker, after its Save). An open request → Done.
//   READ
//   · GET /ads?publisher=  each shape gains requests[] (the open ones, oldest first).
//   · GET /ads/requests?publisher=<id>  every open request of the publisher, wanted-by date first (Ad Maker's Requested
//     group). Each carries the customer's name and askedBy (PUBLISHERS Contact Name, else the company).
//   · GET /ads/requests/counts  Staff only. { publishers: { <id>: { open, oldest:{ id, customerId }, titleSlug } } } for
//     Quill home's count; titleSlug is the TITLES-ADMIN the oldest request's customer belongs to (else the publisher's
//     first title), so the count can open Ad Maker on it.
//   Also: the unused Anthropic summary function and REVIEW_DEFAULTS.summaryModel are gone (v1.3.4 stopped calling them);
//   nothing on this Worker reads ANTHROPIC_API_KEY. The secret can be deleted in Cloudflare.
//   HARDCODING: HC-P-PP9-1 RV_ACTION.request "Request new ad" and RV_STATUS.withdrawn "Withdrawn" (Option labels, §PAIR
//   with PUBLISHER REVIEWS Action and Status); HC-P-PP9-2 REQUEST_LIMITS (note 4000 chars, 20 files, 20 MB per file).
// v1.3.4 (10 Nov 2026, Publisher Portal S8, Jeff's rethink of the review page) — /review/<token>/transcribe answers the
//   transcript only ({ said, like: '', change: said }); the Anthropic summary is gone (it was the slow part, and the page now
//   sends the advertiser's own words as the one message). ANTHROPIC_API_KEY is no longer read. No other change.
// v1.3.3 (10 Nov 2026, Publisher Portal S8, live test step 9) — FIX: the CORS preflight now allows X-Ad-Label, the header the
//   review page sends with a recording; without it the browser refused /review/<token>/transcribe before it left ("No answer
//   from the server"). No other change.
// v1.3.2 (10 Nov 2026, Publisher Portal S8, live test step 4) — FIX: the pointer sent to Scenario 114 now sits inside
//   fieldData ({ customerId, fieldData: { currentBannerAd } }), which is where 114 reads every field. v1.3.1 sent it at the
//   top level, so 114 rewrote the customer unchanged and the echo check reported the pointer unconfirmed. No other change.
// v1.3.1 (10 Nov 2026, Publisher Portal S8) — GET /ads: each open link carries url (pageUrl + token) so the
//   portal's Copy link works. No other change. Supersedes v1.3.0 (committed, never deployed).
// v1.3.0 (9 Nov 2026, Publisher Portal S8 · Ads Tab Build) — THE ADS TAB, THE REVIEW PAGE, RUN LOG.
//   READ (login + origin, publisher scoping as every other route)
//   · GET /ads?publisher=<id>  The whole Ads tab in one answer: every customer of the publisher (the v1.2.0 rule),
//     each with four shapes { sold, current, versions[] }. Versions come from ix-issue-data /customer-ads
//     (?customers=…&archived=1) through the ISSUE_DATA service binding with ix-issue-data's IX_SERVICE_KEY (secret
//     ISSUE_DATA_KEY here, the same value ix-content holds; else IX_KEY). Sold shapes come from the publisher's live sales records (product slot-shape).
//     Each version carries state: current | needs | adv (open advertiser link) | answered | back | ready (approved,
//     never ran) | earlier (ran before, or archived, or older than the pointer cutoff with no Run Log), its run
//     dates, stale (last ran staleMonths or more ago, or unknown), the last decision (who, when), the open or
//     answered link, and the last send-back note. All of that is read from PUBLISHER REVIEWS.
//   WRITE (login + origin; the customer must be the publisher's)
//   · POST /ads/<adId>/decide { publisher, shape, action, note? }  action: approve-current | approve-hold |
//     make-current | restore-hold | restore-review | send-back (note required). Approval changes go through
//     Scenario G approveAd (IX_CONFIG.webhooks.studio) and pointer changes through Scenario 114
//     (IX_CONFIG.webhooks.updateCustomer); each echo is checked (TOAST-TRUTH). A live version is refused. A stale
//     version is refused make-current and restore-hold (Restore for review instead). An Archived row coming back
//     gets ADS Status → Active written here (G has no status route; handover note). Every decision writes one
//     PUBLISHER REVIEWS row (Action = the choice, Status Done, Sent By = the login, Send-back Note, Review Data).
//   · POST /ads/ask { publisher, items:[{adId, shape}] }  One link for every ad named (same customer). Writes a
//     PUBLISHER REVIEWS row (Action Ask the advertiser, Status Open, Token, Expires = now + linkDays) and answers
//     { link, subject, message } for the publisher's own email program. inbxify never sends the email.
//   · POST /ads/<id>/default is retired (410): current ads are pointers on CUSTOMERS, set through 114.
//   SCENARIO 114 → HERE (X-IX-Key)
//   · POST /run-log { customerId, before:{currentBannerAd…}, after:{…} }  Writes ADS Run Log (run-log, JSON per
//     shape {from,to}): the outgoing version gets to = today, the incoming gets from = today. 114 v1.4 calls this
//     after every customer write, so staff, Ad Maker and the portal all log the same way.
//   THE ADVERTISER REVIEW PAGE (origin only; the token in the link is the key; no login)
//   · GET  /review/<token>                 { expired | publisher{company,person,email,logo}, title, customer, until, items[] }.
//                                          Records the first open in Review Data.
//   · POST /review/<token>/transcribe      body = the audio; Workers AI (AI binding, whisper) → transcript; Anthropic
//                                          (ANTHROPIC_API_KEY) → { like, change }. Answers { said, like, change }.
//   · POST /review/<token>/file            multipart "file" → Uploadcare (UPLOADCARE_PUB_KEY) → { url, name }.
//   · POST /review/<token>/answer          { name, items:[{adId, shape, answer, like, change, said, files}] } →
//                                          Review Data, Status Answered. The publisher's OK still decides.
//   PUBLISHER REVIEWS rows are created and patched as STAGED items only (isDraft, never published): a review has no
//   live page. The daily sweep also marks open links past Expires as Expired.
//   IX_CONFIG additions: collections.reviews "6af25a80c75922aa147e85a9"; webhooks { studio, updateCustomer } (the
//   Make webhook URLs of Scenario G and 114); review { linkDays 14, staleMonths 6, pageUrl } optional.
//   BINDINGS: MEMBERS (as before), ISSUE_DATA → ix-issue-data, AI (Workers AI). SECRETS added: ISSUE_DATA_KEY,
//   ANTHROPIC_API_KEY, UPLOADCARE_PUB_KEY.
//   HARDCODING: HC-P-PP8-3 ADS_TAB.shapes (pointer, approval, G key, 114 key, slot label per shape); HC-P-PP8-4
//   approval labels Approved / Pending / Sent back; HC-P-PP8-2 run-log; HC-P-PP8-5 pointerCutoff 2026-11-05;
//   HC-P-PP8-6 review defaults and the email words (REVIEW_DEFAULTS, REVIEW_WORDS); PUBLISHERS display names
//   Contact Name / Business Email / Publisher Logo (PUB_FIELDS, slugs read from the schema).
//
// v1.2.0 (4 Nov 2026, Publisher Portal S4) — WHAT THE PORTAL FORM NEEDS.
//   The Obligations tab's sales record form needs three lists that no
//   route answered, and one check was missing:
//   · GET /customers?publisher=<id>   { customers:[{id,name}] } by name.
//     A customer is the publisher's when CUSTOMERS associated-titles names
//     one of the publisher's TITLES-ADMIN rows, or a live ADS row of the
//     customer names one (legacy customers may have the field empty; the
//     same rule as ix-issue-data's Sponsors shelf), or one of the
//     publisher's sales records already names the customer.
//   · GET /franchises?publisher=<id>  { franchises:[{id,name,titleIds}] }.
//     PRODUCT LIBRARY rows with no slot-shape whose `titles` reference
//     names one of the publisher's TITLES-ADMIN rows. PRODUCT LIBRARY is
//     shared across publishers, so the list is scoped by those titles.
//   · GET /options                    { frequencies, weeks, types }. The
//     form's choices come from here, not from the page: frequencies are
//     the ones this code can schedule (FREQ, HC-S-8) that exist on SALES
//     RECORDS, in the order of scoping §5A; weeks and types are read from
//     the SALES RECORDS schema. Needs the login like every browser route.
//   · MULTI-TENANT CHECK. POST /sales and PATCH /sales now refuse (403) a
//     customer that is not the publisher's, and (400) a franchise that does
//     not run on the sold title. Before, a login could attach any CUSTOMERS
//     or PRODUCT LIBRARY id. On edit the check runs only when the customer
//     or franchise changes, so an older record stays editable.
// v1.1.2 (4 Nov 2026) — soft cap per title dropped from /pool (HC-P-SR-4
//   closed: softCapPerTitle and overCap are gone from the response). The
//   write check counts a blank sent as "" and returned as null as the same.
// v1.1.1 (4 Nov 2026) — Specific months entries may carry a week per send
//   ("2027-05 W1") and a month may repeat. The entry's week is written to
//   that send's OBLIGATIONS week; no week = the record's week (HC-S-10/11).
//
// v1.1.0 (3 Nov 2026, ix-sales v1.1 chat) — THE PORTAL S3 DESIGN.
//   · C1 POST /obligations is gone (405 with a plain message). A one-time
//     sale is POST /sales with frequency One time. Every obligation now
//     belongs to a sales record (scoping §9).
//   · C2 No route changes a send's customer or detaches it. assign keeps a
//     directed send on its own title (only a pool send takes a title).
//     PATCH /sales refuses a customer or product change while any send is
//     placed (Assigned): unplace it first, or cancel the record. An Ended
//     record cannot be edited.
//   · C3 Frequency gains Every other month and Specific months. Specific
//     months are stored on SALES RECORDS run-months as "2027-05,2027-06".
//     Body: months:["2027-05",...]; startMonth becomes the first month.
//   · C4 Type Trade is refused on create and edit (400). Paid or Comp.
//   · C5 GET /titles answers one alphabetical list. TITLES (and its county
//     field) is no longer read anywhere; IX_CONFIG.collections.titlesSite
//     is no longer required.
//   · C6 Behind pace is worked out here, not in the portal: GET /sales rows
//     and GET /pool both answer pace {placed, expected, behind}.
//   · C7 GET /sales rows answer qty, remaining and board counts (ran,
//     planned, due, missed, toCome), runFrom / runTo. Delivered and reached
//     stay in the payload.
//   · C8 Make good is refused when the missed send already has a live
//     make good. A month before this month is refused too.
//   FIXES found reading v1.0.2:
//   · Edit regenerated the remaining sends from the start month and reused
//     names (and slugs) of cancelled sends, so Webflow could refuse the
//     create. Now: the full schedule is worked out, sends that stand
//     (placed, ran, missed) take their own slot, the free slots are
//     created, and numbering continues after the highest number on the
//     record.
//   · Edit cancelled open make goods. A make good is owed for a miss, not
//     part of the schedule, so edit leaves it. Cancel still cancels it.
//   · Split and Pool ignored the frequency (always spread over 12 months).
//     Now the run's months come from the frequency (HC-S-5, revised).
//
// v1.0.2 (2 Nov 2026, Publisher Portal S2) — THE LOGIN CHECK.
//   v1.0.1 trusted the Origin header alone, which anyone can fake from
//   Terminal. Every browser route now also needs the caller's Memberstack
//   login token ("Authorization: Bearer <token>"). ix-sales passes it to
//   ix-members through the Cloudflare service binding MEMBERS (GET /whoami)
//   and gets back the member id, staff yes/no and the member's publishers.
//   · Staff (ix-members IX_CONFIG.staffMemberIds) may act for any publisher.
//   · Anyone else may act only for a publisher that lists them in PUBLISHERS
//     portal-member-ids. Checked in scope() and on every route that starts
//     from a record id (cancel, make good, assign, default ad), using the
//     record's own publisher, never one the page names.
//   · assign also refuses a title that is not the obligation's publisher's.
//   · entered-by is written from the login (email, else member id). A body
//     value is ignored, so the audit trail cannot be typed in.
//   · Make routes (/fulfil, /sweep by hand) are unchanged: X-IX-Key only.
//   Needs the service binding MEMBERS → ix-members on this Worker.
// v1.0.1 (2 Nov 2026, S1) — SALES RECORDS multi-ref slug is titles-sold (targets TITLES-ADMIN). No other change.
// v1.0.0 (2 Nov 2026, S1) — FIRST BUILD.
//   Rulings carried (SR-1 to SR-17, the lifecycle, the sweep):
//   · One sales record per product line. Obligations are generated on save,
//     one per EDITION SEND, by placement: Single, Mirrored, Split, Pool.
//     Window frequency: every send due by window-end. Every edition: one
//     send per PUBLICATION PLAN of the title from start-month, count capped
//     at sends. End date is never stored.
//   · Edit: Open obligations are regenerated; Assigned, Fulfilled, Missed
//     stay. Cancel: Open and Assigned → Cancelled; the record → Ended.
//   · Missed goes stale; Make good writes a replacement in a chosen month
//     and names the Missed one in make-good-of.
//   · Fulfil: Scenario 108 posts the edition; every Assigned obligation on
//     it → Fulfilled, fulfilled-at = now, audience = NEWSLETTER send-volume
//     (the number a person kept on Send Setup).
//   · The sweep (cron, daily): Open past its due month's last edition, or
//     past due-by → Missed. No creative: Open, due within the title's
//     no-creative-lead editions, no ADS of the shape for the customer on the
//     title → flagged (computed, never stored).
//   · Default ad: /ads/<id>/default sets default-for-shape and clears every
//     other ad of the same customer and shape. No fallback anywhere.
//   · Pool obligations have no title-admin until /assign sets it.
//   · Products: PRODUCT LIBRARY rows whose sold-by names any of the
//     publisher's TITLES-ADMIN rows. Titles: one alphabetical list (v1.1.0).
//   WRITES. Webflow v2 create / PATCH / publish with WEBFLOW_WRITE_TOKEN.
//   Every create writes self-this-item-id. A write counts only when Webflow
//   echoes the value sent (TOAST-TRUTH); the answer says written and
//   unconfirmed. Option values are written by ID, read from each schema by
//   label (never typed). Reads use WEBFLOW_TOKEN, staged.
//   ACCESS. Browser routes answer only IX_CONFIG.allowedOrigins (the portal
//   and Studio pages). Make routes (/fulfil, /sweep by hand) take X-IX-Key.
//   (v1.0.2: plus the Memberstack login check through ix-members.)
//
// IX_CONFIG (Plain text, JSON) — platform values, HC-S-1 by design
//   { "collections": { "sales": "68fbca18098fd19160cfd6d7",
//       "obligations": "68fd04367a3d8ba79eb3bf6e",
//       "publishers": "64e905038caaa2edd76842ba", "customers": "6539226238805f7127e99189",
//       "titles": "64e905038caaa2edd76842bb",
//       "newsletters": "64e905038caaa2edd76842bc", "ads": "68929c45dc27b1bb31fb4404",
//       "articles": "64e905038caaa2edd76842b5", "franchises": "68fa2e3c16639f180010d514",
//       "plans": "68b1ce556019ec55bf4727f3" },
//     "allowedOrigins": ["https://www.inbxify.com","https://inbxify.com","https://app.inbxify.com"],
//     "shapeBundleDefault": "banner>sidebar",      // HC-P-SR-8
//     "noCreativeLeadDefault": 2,                   // when a title has none
//     "paceSlack": 1,                              // HC-S-7, optional
//     "sponsorsPerFranchise": 1,                   // HC-P-PP10-2, optional (v1.3.11)
//     "cacheSeconds": 600 }
//   (a titlesSite entry left over from v1.0.x is harmless and unused)
// SECRETS  WEBFLOW_TOKEN (CMS read), WEBFLOW_WRITE_TOKEN (CMS read+write), IX_KEY
// CRON     wrangler.toml  [triggers] crons = ["30 9 * * *"]   (05:30 Eastern in winter)
//
// HARDCODING (provisional ids, for the tracker)
//   HC-S-1  Collection ids and origins in IX_CONFIG. By design.
//   HC-S-2  Field slugs in JOIN. Same class as HC-P-DW1-2. The S0 contract.
//   HC-S-3  ADS add-type label per slot shape (SHAPE_AD_TYPE). The only way
//           to know which ADS rows fit a shape until ADS carries slot-shape.
//   HC-S-4  Name pattern SR-0001 / SR-0001-01 (SR_PAD, OB_PAD).
//   HC-S-5  Split and Pool: sends spread evenly over the run's months, the
//           remainder on the earliest months. The run is one year from the
//           start month at the frequency's step (Monthly and Every edition
//           12 months, Every other month 6, Quarterly 4), or the window,
//           or the named months, or the start month for One time.
//   HC-S-7  Behind pace: placed sends trail an even spread over the run by
//           more than IX_CONFIG.paceSlack (default 1). Was HC-P-SR-10 in the
//           portal; now here so every surface reads one answer.
//   HC-S-8  Frequency labels the code understands (FREQ). A new frequency
//           is a code change by nature: the code must know what it means.
//   HC-S-2  (v1.2.0) JOIN gains CUSTOMERS associated-titles and PRODUCT
//           LIBRARY titles. Same class: the S0 contract.
//   HC-S-12 (v1.2.0) FREQ_ORDER, the order the form lists frequencies in
//           (scoping §5A). Goes with HC-S-8.
//   HC-S-6  The "last edition of the month" rule for Missed reads
//           PUBLICATION PLAN publication-date; a title with no plan in the
//           month falls back to the calendar month end.
// ============================================================

const VERSION = '1.3.64';
// v1.3.16 the obligations table sections, in order (HC-P-PP14-1)
const SECTIONS = [{ key: 'needs', label: 'Needs you' }, { key: 'running', label: 'Running now' }, { key: 'later', label: 'Starting later' }, { key: 'ended', label: 'Ended' }];
// v1.3.7 · CUSTOMERS slugs that make up a customer's brand record (HC-P-AMB1-1)
const CUST_BRAND = { logo: 'logo-link', logoLight: 'logo-link-light', main: 'brand-color-main', accent: 'brand-color-accent', fontHead: 'brand-font-heading', fontBody: 'brand-font-body',
  phone: ['business-phone', 'phone', 'contact-phone'], website: ['contact-website', 'website', 'business-website'], email: ['business-email', 'email', 'contact-email'],
  booking: 'online-booking-link', defaultLink: 'default-paid-ad-ulc-link',
  socials: { instagram: 'instagram', facebook: 'facebook', linkedin: 'linkedin', tiktok: 'tiktok', youtube: 'youtube', x: ['x-twitter', 'x-2', 'x'], pinterest: 'pinterest', houzz: 'houzz' } };
function brandOf(f) {
  const pick = k => { const ks = Array.isArray(k) ? k : [k]; for (const s of ks) { const v = f[s]; if (v == null || v === '') continue; return typeof v === 'object' ? String(v.url || v.id || '') : String(v); } return ''; };
  const hex = v => { const m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i); return m ? '#' + m[1].toUpperCase() : ''; };
  const socials = {}; Object.keys(CUST_BRAND.socials).forEach(k => { socials[k] = pick(CUST_BRAND.socials[k]); });
  return { logo: pick(CUST_BRAND.logo), logoLight: pick(CUST_BRAND.logoLight), main: hex(pick(CUST_BRAND.main)), accent: hex(pick(CUST_BRAND.accent)), fontHead: pick(CUST_BRAND.fontHead), fontBody: pick(CUST_BRAND.fontBody),
    phone: pick(CUST_BRAND.phone), website: pick(CUST_BRAND.website), email: pick(CUST_BRAND.email), booking: pick(CUST_BRAND.booking), defaultLink: pick(CUST_BRAND.defaultLink), socials };
}
const WF = 'https://api.webflow.com/v2';
const PAGE = 100, MAX_PAGES = 100, PARALLEL = 4, MAX_RETRIES = 4;
const SR_PAD = 4, OB_PAD = 2;                                        // HC-S-4

// HC-S-2 · the S0 contract. Slugs confirmed by API dump 2 Nov 2026.
const JOIN = {
  sales: { publisher: 'publisher', customer: 'customer', product: 'product', franchise: 'franchise',
           titles: 'titles-sold', status: 'status', type: 'type', placement: 'placement', frequency: 'frequency',
           week: 'week', startMonth: 'start-month', windowEnd: 'window-end', sends: 'sends',
           splitCounts: 'split-counts', months: 'run-months', enteredBy: 'entered-by', self: 'self-this-item-id',
           web: 'on-the-website', articles: 'articles-included' },     // v1.3.14 · v1.3.26
  ob: { publisher: 'publisher', customer: 'customer', sales: 'sales-record', title: 'title-admin',
        edition: 'edition', ad: 'ad', article: 'article', type: 'type', status: 'status', shape: 'slot-shape',
        productId: 'product-id', dueMonth: 'due-month', dueBy: 'due-by', week: 'week', audience: 'audience',
        fulfilledAt: 'fulfilled-at', makeGoodOf: 'make-good-of', enteredBy: 'entered-by', self: 'self-this-item-id' },
  ta: { publisher: 'associated-client', bundles: 'shape-bundles', lead: 'no-creative-lead', volumeDefault: 'send-volume-default' },
  plan: { ta: 'title-admin', date: 'publication-date', status: 'planning-status' },
  nl: { plan: 'publication-plan', ta: 'sector', volume: 'send-volume' },
  ad: { customer: 'associated-advertiser', titles: 'titles', type: 'add-type', status: 'status', isDefault: 'default-for-shape',
        banner: 'banner-ad-link', sidebar: 'sidebar-ad-link', splash: 'splash-ad-link--get', companion: 'companion-sidebar', img: 'img-main', media: 'media-items' },   // v1.3.30: media   // v1.3.19: img (Image Links S4)
  product: { soldBy: 'sold-by', shape: 'slot-shape', titles: 'titles' },
  customer: { titles: 'associated-titles' },
  media: { ad: 'ad' },                                                  // v1.3.30: MEDIA → ADS (HC-P-AMS8-5)                            // v1.2.0, same slug ix-issue-data reads
};
// HC-S-3 · which ADS rows fit a slot shape, by the add-type LABEL.
const SHAPE_AD_TYPE = { banner: 'Banner Ad', sidebar: 'Sidebar Ad', splash: 'Splash Ad', 'sponsor band': 'Banner Ad', 'list block': 'Text Ad' };
const STATUS = { open: 'Open', assigned: 'Assigned', fulfilled: 'Fulfilled', missed: 'Missed', cancelled: 'Cancelled' };
const SR_STATUS = { active: 'Active', ended: 'Ended' };
const PLACEMENT = { single: 'Single', mirrored: 'Mirrored', split: 'Split', pool: 'Pool' };
// HC-S-8 · the frequencies this code knows how to schedule (labels on SALES RECORDS frequency)
const FREQ = { monthly: 'Monthly', everyEdition: 'Every edition', everyOther: 'Every other month', quarterly: 'Quarterly',
               specific: 'Specific months', window: 'Window', once: 'One time' };
const TYPES = ['Paid', 'Comp'];
const WEB = { run: 'Whole run', issue: 'Weeks in an issue' };            // v1.3.14 · HC-P-PP11-1
const RENEW_DEFAULT = 2;                                                // v1.3.14 · HC-P-PP11-2
// v1.2.0 · the order the form shows the frequencies in (scoping §5A, T1 to T7)
const FREQ_ORDER = [FREQ.everyEdition, FREQ.monthly, FREQ.everyOther, FREQ.quarterly, FREQ.specific, FREQ.window, FREQ.once];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname.replace(/\/+$/, '') || '/';
    if (p === '/health') return json({ ok: true, version: VERSION }, 200);
    if (request.method === 'OPTIONS') return preflight(request, env);
    let run;
    try {
      const cfg = loadConfig(env);
      run = new Run(env, ctx, cfg, request);
      const m = request.method;
      const id = (p.match(/^\/(sales|obligations|ads)\/([0-9a-f]{24})(?:\/([a-z-]+))?$/) || []);
      // ── Make routes (key) ──
      if (p === '/fulfil' && m === 'POST') { run.needKey(); return run.out(await fulfil(run, await body(request)), 200); }
      if (p === '/sweep' && m === 'GET') { run.needKey(); return run.out(await sweep(run), 200); }
      if (p === '/sponsors' && m === 'GET') { run.needServiceKey(); return run.out(await liveSponsors(run, url), 200); }   // v1.3.11, ix-issue-data
      if (p === '/run-log' && m === 'POST') { run.needKey(); return run.out(await runLog(run, await body(request)), 200); }   // v1.3.0, Scenario 114
      // ── v1.3.0 · the advertiser review page: origin + the token in the link, no login ──
      // ── v1.3.44 · the customer's "Send us your pictures" page: origin + the token, no login ──
      const pv = p.match(/^\/pictures\/([0-9a-f]{32})(?:\/(file|send))?$/);
      if (pv) {
        run.needOrigin();
        if (!pv[2] && m === 'GET') return run.out(await picsPageGet(run, pv[1]), 200);
        if (pv[2] === 'file' && m === 'POST') return run.out(await picsFile(run, pv[1], request), 200);
        if (pv[2] === 'send' && m === 'POST') return run.out(await picsSend(run, pv[1], await body(request)), 200);
        return run.out({ ok: false, error: 'Unknown pictures route.' }, 404);
      }
      const rv = p.match(/^\/review\/([0-9a-f]{32})(?:\/(answer|transcribe|file|decide|ask))?$/);
      if (rv) {
        run.needOrigin();
        if (!rv[2] && m === 'GET') return run.out(await reviewGet(run, rv[1]), 200);
        if (rv[2] === 'decide' && m === 'POST') return run.out(await reviewDecide(run, rv[1], await body(request)), 200);   // v1.3.9
        if (rv[2] === 'ask' && m === 'POST') return run.out(await askClient(run, rv[1]), 200);   // v1.3.28: the publisher asks his client first
        if (rv[2] === 'answer' && m === 'POST') return run.out(await reviewAnswer(run, rv[1], await body(request)), 200);
        if (rv[2] === 'transcribe' && m === 'POST') return run.out(await reviewTranscribe(run, rv[1], request), 200);
        if (rv[2] === 'file' && m === 'POST') return run.out(await reviewFile(run, rv[1], request), 200);
        return run.out({ ok: false, error: 'Unknown review route.' }, 404);
      }
      // ── browser routes (origin + login) ──
      run.needOrigin();
      await run.authorize();
      if (p === '/sales' && m === 'GET') return run.out(await listSales(run, url), 200);
      if (p === '/sales' && m === 'POST') return run.out(await createSale(run, await run.body()), 200);
      if (id[1] === 'sales' && !id[3] && m === 'PATCH') return run.out(await editSale(run, id[2], await run.body()), 200);
      if (id[1] === 'sales' && id[3] === 'cancel' && m === 'POST') return run.out(await cancelSale(run, id[2]), 200);
      if (p === '/obligations' && m === 'GET') return run.out(await listObligations(run, url), 200);
      if (p === '/revenue' && m === 'GET') return run.out(await revenue(run, url), 200);                   // v1.3.14
      if (p === '/obligations/place' && m === 'POST') return run.out(await place(run, await run.body()), 200);   // v1.3.14
      if (id[1] === 'obligations' && id[3] === 'make-good' && m === 'POST') return run.out(await makeGood(run, id[2], await run.body()), 200);
      if (id[1] === 'obligations' && id[3] === 'assign' && m === 'POST') return run.out(await assign(run, id[2], await run.body(), true), 200);
      if (id[1] === 'obligations' && id[3] === 'unassign' && m === 'POST') return run.out(await assign(run, id[2], {}, false), 200);
      if (p === '/ads' && m === 'GET') return run.out(await adsTab(run, url), 200);                           // v1.3.0
      // ── v1.3.5 · requests for new ads ──
      if (p === '/ads/request' && m === 'POST') return run.out(await createRequests(run, await run.body()), 200);
      if (p === '/ads/request/file' && m === 'POST') return run.out(await requestFile(run, await run.body()), 200);
      const rq = p.match(/^\/ads\/request\/([0-9a-f]{24})\/(withdraw|done)$/);
      if (rq && m === 'POST') return run.out(rq[2] === 'withdraw' ? await withdrawRequest(run, rq[1], await run.body()) : await doneRequest(run, rq[1], await run.body()), 200);
      if (p === '/ads/approval/withdraw' && m === 'POST') return run.out(await withdrawApproval(run, await run.body()), 200);   // v1.3.17
      if (p === '/ads/requests' && m === 'GET') return run.out(await listRequests(run, url), 200);
      if (p === '/ads/requests/counts' && m === 'GET') return run.out(await requestCounts(run), 200);
      if (p === '/ads/link-media' && m === 'POST') return run.out(await linkMedia(run, await run.body()), 200);           // v1.3.30
      if (p === '/ads/delete' && m === 'POST') return run.out(await deleteAd(run, await run.body()), 200);                 // v1.3.12
      if (p === '/ads/vacate' && m === 'POST') return run.out(await vacateAd(run, await run.body()), 200);              // v1.3.54
      if (p === '/ads/send-approval' && m === 'POST') return run.out(await sendApproval(run, await run.body()), 200);   // v1.3.9
      if (p === '/ads/ask' && m === 'POST') return run.out(await ask(run, await run.body()), 200);           // v1.3.0
      if (p === '/ads/job-number' && m === 'POST') return run.out(await jobNumber(run, await run.body()), 200);           // v1.3.35
      if (p === '/ads/job-number/assign' && m === 'POST') return run.out(await jobAssign(run, await run.body()), 200);    // v1.3.36
      if (p === '/ads/job-numbers/seed' && m === 'POST') return run.out(await jobSeed(run, await run.body()), 200);    // v1.3.35
      // ── v1.3.51 · the job record (Ad Maker Build S14) ──
      if (p === '/tasks' && m === 'GET') return run.out(await tasksList(run, url), 200);
      if (p === '/tasks/action' && m === 'POST') return run.out(await tasksAction(run, await run.body()), 200);
      if (p === '/jobs/start' && m === 'POST') return run.out(await jobStart(run, await run.body()), 200);
      if (p === '/jobs/find' && m === 'POST') return run.out(await jobFind(run, await run.body()), 200);
      if (p === '/jobs/backfill' && m === 'POST') return run.out(await jobsBackfill(run, await run.body()), 200);
      if (p === '/jobs' && m === 'GET') return run.out(await jobsList(run, url), 200);   // v1.3.52
      const jb = p.match(/^\/(jobs|sheets|answers|ideas)\/([0-9a-f]{24})(?:\/(link|authorize|verdict|round))?$/);
      if (jb && jb[1] === 'jobs' && jb[3] === 'verdict' && m === 'POST') return run.out(await jobVerdictPost(run, jb[2], await run.body()), 200);   // v1.3.58
      if (jb && jb[1] === 'jobs' && jb[3] === 'round' && m === 'POST') return run.out(await jobRoundPost(run, jb[2], await run.body()), 200);       // v1.3.58
      if (jb && jb[1] === 'jobs' && !jb[3] && m === 'GET') return run.out(await jobGet(run, jb[2]), 200);
      if (jb && jb[1] === 'jobs' && !jb[3] && m === 'PATCH') return run.out(await jobPatch(run, jb[2], await run.body()), 200);
      if (jb && jb[1] === 'jobs' && jb[3] === 'link' && m === 'POST') return run.out(await jobLink(run, jb[2], await run.body()), 200);
      if (jb && jb[1] === 'sheets' && !jb[3] && m === 'PATCH') return run.out(await sheetPatch(run, jb[2], await run.body()), 200);
      if (jb && jb[1] === 'sheets' && !jb[3] && m === 'DELETE') return run.out(await sheetDelete(run, jb[2]), 200);   // v1.3.64
      if (jb && jb[1] === 'answers' && jb[3] === 'authorize' && m === 'POST') return run.out(await answerAuthorize(run, jb[2], await run.body()), 200);
      if (jb && jb[1] === 'ideas' && !jb[3] && m === 'PATCH') return run.out(await ideaPatch(run, jb[2], await run.body()), 200);
      if (p === '/sheets' && m === 'GET') return run.out(await sheetsList(run, url), 200);
      if (p === '/sheets' && m === 'POST') return run.out(await sheetAdd(run, await run.body()), 200);
      if (p === '/answers' && m === 'POST') return run.out(await answerAdd(run, await run.body()), 200);
      if (p === '/kit' && m === 'GET') return run.out(await kitGet(run, url), 200);
      if (p === '/kit' && m === 'POST') return run.out(await kitSet(run, await run.body()), 200);
      if (p === '/profile' && m === 'GET') return run.out(await profileGet(run, url), 200);
      if (p === '/profile' && m === 'POST') return run.out(await profileSet(run, await run.body()), 200);
      if (p === '/ideas' && m === 'GET') return run.out(await ideasList(run, url), 200);
      if (p === '/ideas' && m === 'POST') return run.out(await ideasAdd(run, await run.body()), 200);
      if (id[1] === 'ads' && id[3] === 'decide' && m === 'POST') return run.out(await decide(run, id[2], await run.body()), 200);   // v1.3.0
      if (p === '/finds/reads' && m === 'GET') return run.out(await findsReads(run, url), 200);                  // v1.3.49
      if (p === '/finds' && m === 'GET') return run.out(await findsList(run, url), 200);                      // v1.3.37
      if (p === '/finds/read' && m === 'POST') return run.out(await findsRead(run, await run.body()), 200);   // v1.3.37
      if (p === '/finds/mark' && m === 'POST') return run.out(await findsMark(run, await run.body()), 200);          // v1.3.39
      if (p === '/people/create' && m === 'POST') return run.out(await peopleCreate(run, await run.body()), 200);   // v1.3.39
      if (p === '/people/fields' && m === 'GET') return run.out(await peopleFields(run), 200);                        // v1.3.48
      if (p === '/people/photo' && m === 'POST') return run.out(await peoplePhoto(run, await run.body()), 200);       // v1.3.48
      if (p === '/pieces/update' && m === 'POST') return run.out(await piecesUpdate(run, await run.body()), 200);   // v1.3.39
      if (p === '/pieces/delete' && m === 'POST') return run.out(await piecesDelete(run, await run.body()), 200);   // v1.3.39
      if (p === '/pictures/link' && m === 'GET') return run.out(await picsLinkGet(run, url), 200);                 // v1.3.44
      if (p === '/pictures/link' && m === 'POST') return run.out(await picsLinkMake(run, await run.body()), 200);     // v1.3.44
      if (p === '/pictures/link/off' && m === 'POST') return run.out(await picsLinkOff(run, await run.body()), 200);  // v1.3.44
      if (p === '/pictures/link/email' && m === 'POST') return run.out(await picsLinkEmail(run, await run.body()), 200);   // v1.3.44
      if (p === '/finds/offer' && m === 'POST') return run.out(await findsOffer(run, await run.body()), 200);           // v1.3.46
      if (p === '/pictures/offer' && m === 'POST') return run.out(await picsOffer(run, await run.body()), 200);        // v1.3.44
      if (p === '/finds/backfill' && m === 'POST') return run.out(await findsBackfill(run, await run.body()), 200);   // v1.3.37
      if (p === '/pool' && m === 'GET') return run.out(await pool(run, url), 200);
      if (p === '/products' && m === 'GET') return run.out(await products(run, url), 200);
      if (p === '/titles' && m === 'GET') return run.out(await titles(run, url), 200);
      if (p === '/customers' && m === 'GET') return run.out(await customers(run, url), 200);
      if (p === '/franchises' && m === 'GET') return run.out(await franchises(run, url), 200);
      if (p === '/options' && m === 'GET') return run.out(await options(run), 200);
      // ── v1.3.56 · the shared month plan (Month Plan S3) ──
      if (p === '/month-plan/share' && m === 'POST') return run.out(await mpShare(run, await run.body()), 200);
      if (p === '/month-plan/index' && m === 'GET') return run.out(await mpIndex(run, url), 200);
      if (p === '/month-plan' && m === 'GET') return run.out(await mpGet(run, url), 200);
      if (p === '/month-plan/notes' && m === 'POST') return run.out(await mpNoteAdd(run, await run.body()), 200);
      if (p === '/month-plan/agree' && m === 'POST') return run.out(await mpAgree(run, await run.body()), 200);
      if (p === '/month-plan/emailed' && m === 'POST') return run.out(await mpEmailed(run, await run.body()), 200);   // v1.3.57
      const mpn = p.match(/^\/month-plan\/notes\/([0-9a-f]{24})\/(reply|done)$/);
      if (mpn && m === 'POST') return run.out(mpn[2] === 'reply' ? await mpNoteReply(run, mpn[1], await run.body()) : await mpNoteDone(run, mpn[1], await run.body()), 200);
      return run.out({ ok: false, error: 'Unknown route. See the header of this file.' }, 404);
    } catch (e) {
      const status = (e && e.status) || 502;
      const o = run ? run.out.bind(run) : (b, s) => json(b, s);
      return o({ ok: false, error: (e && e.message) || String(e), version: VERSION, meta: run ? run.meta() : null }, status);
    }
  },
  async scheduled(event, env, ctx) {                                   // the daily sweep (v1.3.45: the one-night catch-up is gone)
    const run = new Run(env, ctx, loadConfig(env), null);
    ctx.waitUntil(sweep(run).catch(e => console.log('sweep failed: ' + ((e && e.message) || e))));
  },
};

// ── config, access, run ──────────────────────────────────────
function loadConfig(env) {
  let cfg; try { cfg = JSON.parse(env.IX_CONFIG || ''); } catch (e) { throw httpErr(500, 'IX_CONFIG is missing or is not valid JSON.'); }
  const C = cfg.collections || {};
  const need = ['sales', 'obligations', 'publishers', 'customers', 'titles', 'newsletters', 'ads', 'franchises', 'plans'];
  const missing = need.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));
  if (missing.length) throw httpErr(500, 'IX_CONFIG.collections is missing: ' + missing.join(', ') + '.');
  return cfg;
}
function preflight(request, env) {
  let cfg = null; try { cfg = loadConfig(env); } catch (e) {}
  const origin = request.headers.get('Origin') || '';
  const ok = !!cfg && (cfg.allowedOrigins || []).includes(origin);
  return new Response(null, { status: 204, headers: ok ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-IX-Key, Authorization, X-Ad-Label', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : { 'Vary': 'Origin' } });
}
async function body(request) { try { return await request.json(); } catch (e) { throw httpErr(400, 'The body is not JSON.'); } }

class Run {
  constructor(env, ctx, cfg, request) {
    this.env = env; this.ctx = ctx; this.cfg = cfg; this.request = request;
    this.origin = request ? (request.headers.get('Origin') || '') : '';
    this.ttl = Number(cfg.cacheSeconds) > 0 ? Number(cfg.cacheSeconds) : 600;
    this.calls = 0; this.writes = 0; this.retries = 0; this.warnings = []; this.t0 = Date.now();
    this.active = 0; this.waiting = []; this.memo = new Map();
  }
  warn(m) { if (!this.warnings.includes(m)) { this.warnings.push(m); try { console.warn('[ix-sales] ' + m); } catch (e) {} } }   // v1.3.24: to the log too
  meta() { return { version: VERSION, webflowCalls: this.calls, writes: this.writes, retries: this.retries, ms: Date.now() - this.t0, warnings: this.warnings }; }
  needKey() { if (!this.env.IX_KEY || !this.request || this.request.headers.get('X-IX-Key') !== this.env.IX_KEY) throw httpErr(401, 'Missing or wrong X-IX-Key header.'); }
  // v1.3.11 · a call from ix-issue-data through its service binding: IX_KEY, or the secret both Workers already share (HC-P-PP10-4)
  needServiceKey() {
    const k = this.request ? this.request.headers.get('X-IX-Key') : '';
    if (!k || (k !== this.env.IX_KEY && k !== this.env.ISSUE_DATA_KEY)) throw httpErr(401, 'Missing or wrong X-IX-Key header.');
  }
  needOrigin() {
    const allowed = Array.isArray(this.cfg.allowedOrigins) ? this.cfg.allowedOrigins : [];
    if (!allowed.length) throw httpErr(403, 'IX_CONFIG.allowedOrigins is not set, so this route answers no one.');
    if (!allowed.includes(this.origin)) throw httpErr(403, 'This origin may not call ix-sales.');
  }
  // v1.0.2 · who is calling, from ix-members through the MEMBERS service binding
  async authorize() {
    const auth = this.request.headers.get('Authorization') || '';
    if (!/^Bearer\s+\S+/i.test(auth)) throw httpErr(401, 'Not logged in: no Memberstack token was sent.');
    if (!this.env.MEMBERS || typeof this.env.MEMBERS.fetch !== 'function') throw httpErr(500, 'The MEMBERS service binding (to ix-members) is not set on this Worker.');
    let res, j = null;
    try { res = await this.env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth } })); j = await res.json().catch(() => null); }
    catch (e) { throw httpErr(502, 'ix-members did not answer: ' + ((e && e.message) || e)); }
    if (!res.ok || !j || !j.ok) throw httpErr(res && res.status === 401 ? 401 : 403, (j && j.error) || 'The login check failed.');
    this.who = { memberId: j.memberId, email: j.email || null, staff: !!j.staff, publishers: new Set((j.publishers || []).map(p => p.id)) };
    if (!this.who.staff && !this.who.publishers.size) throw httpErr(403, 'This login has no publisher portal access.');
  }
  allow(publisherId) {                                                // no-op on Make routes (no login)
    if (!this.who || this.who.staff) return;
    if (!publisherId || !this.who.publishers.has(publisherId)) throw httpErr(403, 'This login may not act for that publisher.');
  }
  actor() { return this.who ? String(this.who.email || this.who.memberId || '').slice(0, 120) : ''; }
  async body() { const b = await body(this.request); if (b && typeof b === 'object') b.enteredBy = this.actor(); return b; }
  out(obj, status) {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' };
    if (this.origin && (this.cfg.allowedOrigins || []).includes(this.origin)) h['Access-Control-Allow-Origin'] = this.origin;
    if (obj && obj.ok !== undefined && !obj.meta) obj.meta = this.meta();
    return new Response(JSON.stringify(obj), { status, headers: h });
  }
  async slot(fn) { while (this.active >= PARALLEL) await new Promise(r => this.waiting.push(r)); this.active++;
    try { return await fn(); } finally { this.active--; const n = this.waiting.shift(); if (n) n(); } }
  async wf(path, opts) {
    const o = opts || {};
    const write = !!o.method && o.method !== 'GET';
    const token = write ? this.env.WEBFLOW_WRITE_TOKEN : this.env.WEBFLOW_TOKEN;
    if (!token) throw httpErr(500, (write ? 'WEBFLOW_WRITE_TOKEN' : 'WEBFLOW_TOKEN') + ' is not set on this Worker.');
    for (let attempt = 0; ; attempt++) {
      const res = await this.slot(() => { this.calls++; if (write) this.writes++;
        return fetch(WF + path, { method: o.method || 'GET', body: o.body ? JSON.stringify(o.body) : undefined,
          headers: Object.assign({ Authorization: 'Bearer ' + token, 'accept-version': '2.0.0' }, o.body ? { 'Content-Type': 'application/json' } : {}) }); });
      if (res.ok) return res.status === 204 ? {} : res.json();
      if (res.status === 404 && o.allow404) return null;
      if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) { this.retries++;
        const ra = Number(res.headers.get('Retry-After')); await sleep(ra > 0 ? Math.min(ra, 60) * 1000 : 1000 * Math.pow(2, attempt)); continue; }
      const txt = await res.text().catch(() => '');
      throw httpErr(res.status === 429 ? 503 : 502, 'Webflow HTTP ' + res.status + ' on ' + (o.method || 'GET') + ' ' + path + (txt ? ' · ' + txt.slice(0, 240) : ''));
    }
  }
  async listAll(collId) {                                            // every page, never a partial list
    const mk = 'list:' + collId; if (this.memo.has(mk)) return this.memo.get(mk);
    const p = (async () => {
      const base = '/collections/' + collId + '/items?limit=' + PAGE + '&offset=';
      const first = await this.wf(base + 0); const pages = [first.items || []];
      const total = Number(first.pagination && first.pagination.total) || 0;
      const planned = Math.ceil(total / PAGE); if (planned > MAX_PAGES) throw httpErr(502, 'Collection ' + collId + ' is over the read limit.');
      const offs = []; for (let i = 1; i < planned; i++) offs.push(i * PAGE);
      (await Promise.all(offs.map(off => this.wf(base + off).then(r => r.items || [])))).forEach(x => pages.push(x));
      while (pages[pages.length - 1].length === PAGE) { if (pages.length >= MAX_PAGES) throw httpErr(502, 'Collection ' + collId + ' is over the read limit.'); pages.push((await this.wf(base + pages.length * PAGE)).items || []); }
      const seen = new Set(); return pages.flat().filter(r => seen.has(r.id) ? false : (seen.add(r.id), true));
    })();
    this.memo.set(mk, p); p.catch(() => this.memo.delete(mk)); return p;
  }
  async schema(collId) { const mk = 'schema:' + collId; if (!this.memo.has(mk)) this.memo.set(mk, this.wf('/collections/' + collId)); return this.memo.get(mk); }
  async getItem(collId, id) { return /^[0-9a-f]{24}$/.test(id || '') ? this.wf('/collections/' + collId + '/items/' + id, { allow404: true }) : null; }
  // option id by label, from the schema (never typed)
  async optId(collId, slug, label) {
    const s = await this.schema(collId);
    const f = ((s && s.fields) || []).find(x => x.slug === slug && x.type === 'Option');
    if (!f) throw httpErr(500, 'Collection ' + collId + ' has no Option field "' + slug + '".');
    const o = ((f.validations || {}).options || []).find(x => keyOf(x.name) === keyOf(label));
    if (!o) throw httpErr(500, 'Option field "' + slug + '" has no value "' + label + '".');
    return o.id;
  }
  async optLabel(collId, slug, id) {
    if (!id) return '';
    const s = await this.schema(collId);
    const f = ((s && s.fields) || []).find(x => x.slug === slug && x.type === 'Option');
    const o = f && ((f.validations || {}).options || []).find(x => x.id === id);
    return o ? o.name : '';
  }
  async optMap(collId, slug) {                                        // option id → label, one schema read
    const s = await this.schema(collId);
    const f = ((s && s.fields) || []).find(x => x.slug === slug && x.type === 'Option');
    return new Map((((f || {}).validations || {}).options || []).map(o => [o.id, o.name]));
  }
  async optLabels(collId, slug) { return [...(await this.optMap(collId, slug)).values()]; }
  async hasOption(collId, slug) { const s = await this.schema(collId); return ((s && s.fields) || []).some(x => x.slug === slug && x.type === 'Option'); }   // v1.3.14
  // ── writes, TOAST-TRUTH ──
  async create(collId, fieldData) {
    const r = await this.wf('/collections/' + collId + '/items', { method: 'POST', body: { isArchived: false, isDraft: false, fieldData } });
    const id = r && r.id; if (!id) throw httpErr(502, 'Webflow answered a create with no id.');
    const r2 = await this.wf('/collections/' + collId + '/items/' + id, { method: 'PATCH', body: { fieldData: { 'self-this-item-id': id } } });
    const echoed = echoes(r2, Object.assign({}, fieldData, { 'self-this-item-id': id }));
    await this.publish(collId, [id]);
    return { id, item: r2, unconfirmed: echoed };
  }
  async patch(collId, id, fieldData) {
    const r = await this.wf('/collections/' + collId + '/items/' + id, { method: 'PATCH', body: { fieldData } });
    await this.publish(collId, [id]);
    return { id, item: r, unconfirmed: echoes(r, fieldData) };
  }
  async remove(collId, id) {                                           // v1.3.12: off the live site, then out of the collection
    await this.wf('/collections/' + collId + '/items/' + id + '/live', { method: 'DELETE', allow404: true }).catch(e => { if (!/HTTP (400|404|409)/.test(String(e && e.message))) throw e; });   // never published: nothing live to take down
    await this.wf('/collections/' + collId + '/items/' + id, { method: 'DELETE', allow404: true });
  }
  async publish(collId, ids) {
    try { await this.wf('/collections/' + collId + '/items/publish', { method: 'POST', body: { itemIds: ids } }); }
    catch (e) { this.warn('Publish of ' + ids.length + ' item(s) in ' + collId + ' failed: ' + ((e && e.message) || e) + '. The staged write stands.'); }
  }
}
function echoes(item, sent) {                                          // the fields Webflow did NOT echo back as sent
  const f = (item && item.fieldData) || {}, bad = [];
  Object.keys(sent).forEach(k => { const a = f[k], b = sent[k];
    const same = Array.isArray(b) ? JSON.stringify(refIds(a).sort()) === JSON.stringify(refIds(b).sort())   // v1.3.50: one id or a list
      : ((b == null || b === '') ? (a == null || a === '') : String(refId(a) || a) === String(refId(b) || b));
    if (!same) bad.push(k); });
  return bad;
}

// ── sales records ────────────────────────────────────────────
async function scope(run, publisherId) {
  if (!/^[0-9a-f]{24}$/.test(publisherId || '')) throw httpErr(400, 'Missing or malformed publisher.');
  run.allow(publisherId);
  const C = run.cfg.collections;
  const tas = await run.listAll(C.titles);
  const mine = tas.filter(t => !t.isArchived && refId(fd(t)[JOIN.ta.publisher]) === publisherId);
  if (!mine.length) throw httpErr(404, 'No TITLES-ADMIN row belongs to publisher ' + publisherId + '.');
  const taIds = new Set(mine.map(t => t.id));
  return { publisherId, tas: mine, taIds, taById: new Map(mine.map(t => [t.id, t])) };
}
async function listSales(run, url) {
  const C = run.cfg.collections, S = JOIN.sales, O = JOIN.ob;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const [sales, obs, custs, prods, plans] = await Promise.all([run.listAll(C.sales), run.listAll(C.obligations), run.listAll(C.customers), run.listAll(C.franchises),
    run.listAll(C.plans)]);                                                                                          // v1.3.16 plans for the last-issue rule
  const custBy = index(custs), prodBy = index(prods), taById = sc.taById;
  const obStatus = await run.optMap(C.obligations, O.status), typeMap = await articleTypeMap(run);   // v1.3.27
  const obsBySale = new Map(), artsBySale = new Map();
  obs.forEach(o => { if (o.isArchived) return; const s = refId(fd(o)[O.sales]); if (!s) return;
    const m = isArticleOb(o, typeMap) ? artsBySale : obsBySale; if (!m.has(s)) m.set(s, []); m.get(s).push(o); });
  const rows = [];
  for (const s of sales) {
    const f = fd(s); if (s.isArchived || refId(f[S.publisher]) !== sc.publisherId) continue;
    const mine = obsBySale.get(s.id) || [];                              // v1.3.27: band sends only
    const arts = (artsBySale.get(s.id) || []).filter(o => obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
    const st = {}; mine.forEach(o => { const l = obStatus.get(fd(o)[O.status]) || ''; st[l] = (st[l] || 0) + 1; });
    const reached = mine.reduce((a, o) => a + (Number(fd(o)[O.audience]) || 0), 0);
    const shape = await saleShape(run, s, custBy, prodBy, taById);
    const b = boardOf(mine, obStatus);
    const live = mine.filter(o => obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
    const months = live.map(o => String(fd(o)[O.dueMonth] || '')).filter(Boolean).sort();
    rows.push(Object.assign(shape, {
      qty: b.qty, remaining: b.remaining, missedOwed: b.missed, board: b.counts,
      pace: paceOf(run, shape, mine, obStatus),
      runFrom: months[0] || shape.startMonth || null, runTo: f[S.windowEnd] ? ym(f[S.windowEnd]) : (months[months.length - 1] || null),
      sends: mine.length, delivered: st[STATUS.fulfilled] || 0, missed: st[STATUS.missed] || 0, open: st[STATUS.open] || 0,
      assigned: st[STATUS.assigned] || 0, cancelled: st[STATUS.cancelled] || 0, reached,
      endsMonth: f[S.windowEnd] ? ym(f[S.windowEnd]) : (months[months.length - 1] || null),
      articleObs: arts.length ? { qty: arts.length, linked: arts.filter(o => !!refId(fd(o)[O.article])).length,                  // v1.3.27
        ran: arts.filter(o => obStatus.get(fd(o)[O.status]) === STATUS.fulfilled).length,
        open: arts.filter(o => obStatus.get(fd(o)[O.status]) === STATUS.open).length } : null }));
    Object.assign(rows[rows.length - 1], sectionOf(rows[rows.length - 1], mine, obStatus, plans));                 // v1.3.16
  }
  rows.sort((a, b) => b.name.localeCompare(a.name));
  return { ok: true, publisher: sc.publisherId, sections: SECTIONS, sales: rows };
}
// v1.3.16 — the section a sale sits in (S13 ruling 4; S14 answers 2 and 3). The first that fits wins.
function sectionOf(row, obs, obStatus, plans) {
  const O = JOIN.ob, now = new Date().toISOString(), nowYm = ym(now), today = dayOf(now);
  const titleIds = (row.titles || []).map(t => t.id);
  const left = month => plans.filter(p => !p.isArchived && titleIds.includes(refId(fd(p)[JOIN.plan.ta])) &&
    ym(fd(p)[JOIN.plan.date]) === month && dayOf(fd(p)[JOIN.plan.date]) >= today).length;   // HC-P-PP14-2
  const mgOf = liveMakeGoods(obs, obStatus);
  const slots = obs.filter(o => !o.isArchived && !fd(o)[O.makeGoodOf] && obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
  const dueMonths = [];
  slots.forEach(o => {
    const live = obStatus.get(fd(o)[O.status]) === STATUS.missed ? mgOf.get(o.id) : o;
    if (!live || stateOf(live, obStatus, mgOf, nowYm) !== 'due') return;
    const f = fd(live); dueMonths.push(f[O.dueBy] ? ym(f[O.dueBy]) : String(f[O.dueMonth] || ''));
  });
  const active = row.status === SR_STATUS.active;
  const lastCall = dueMonths.filter(m => m && (m < nowYm || left(m) <= 1));
  if (row.missedOwed > 0) return { section: 'needs', sectionWhy: row.missedOwed + ' missed send' + (row.missedOwed === 1 ? '' : 's') + ' with no make good.' };
  if (active && row.pace && row.pace.behind) return { section: 'needs', sectionWhy: 'Behind pace: ' + row.pace.placed + ' placed, about ' + row.pace.expected + ' expected by now.' };
  if (active && lastCall.length) return { section: 'needs', sectionWhy: lastCall.length + ' send' + (lastCall.length === 1 ? '' : 's') + ' due and not placed, and this month\u2019s last issue is the last chance.' };
  if (!active) return { section: 'ended', sectionWhy: '' };
  const last = row.runTo || row.runFrom || row.startMonth || '';
  if (!row.remaining && last && last < nowYm) return { section: 'ended', sectionWhy: '' };
  const first = row.runFrom || row.startMonth || '';
  if (first && first > nowYm) return { section: 'later', sectionWhy: '' };
  return { section: 'running', sectionWhy: '' };
}
// The green board (scoping §10). A slot is one send sold: not cancelled, not
// a make good. A missed send with a live make good takes the make good's
// state. qty = slots; remaining = slots not yet run (a miss counts until it
// has a make good).
function stateOf(o, obStatus, mgOf, nowYm) {
  const O = JOIN.ob, f = fd(o), l = obStatus.get(f[O.status]) || '';
  if (l === STATUS.fulfilled) return 'ran';
  if (l === STATUS.assigned) return 'planned';
  if (l === STATUS.cancelled) return 'cancelled';
  if (l === STATUS.missed) { const mg = mgOf.get(o.id); return mg ? stateOf(mg, obStatus, mgOf, nowYm) : 'missed'; }
  const due = f[O.dueBy] ? ym(f[O.dueBy]) : String(f[O.dueMonth] || '');
  return due && due <= nowYm ? 'due' : 'toCome';
}
function liveMakeGoods(obs, obStatus) {                                 // missed id → its live make good
  const O = JOIN.ob, m = new Map();
  obs.forEach(o => { const of = String(fd(o)[O.makeGoodOf] || ''); if (of && obStatus.get(fd(o)[O.status]) !== STATUS.cancelled && !o.isArchived) m.set(of, o); });
  return m;
}
function boardOf(obs, obStatus) {
  const O = JOIN.ob, nowYm = ym(new Date().toISOString()), mgOf = liveMakeGoods(obs, obStatus);
  const slots = obs.filter(o => !o.isArchived && !fd(o)[O.makeGoodOf] && obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
  const counts = { ran: 0, planned: 0, due: 0, missed: 0, toCome: 0 };
  slots.forEach(o => { const s = stateOf(o, obStatus, mgOf, nowYm); if (counts[s] !== undefined) counts[s]++; });
  return { qty: slots.length, remaining: counts.planned + counts.due + counts.missed + counts.toCome, missed: counts.missed, counts };
}
// Behind pace (HC-S-7): pool records only, Active only. Placed = ran or
// planned. Expected = slots × months elapsed ÷ months in the run.
function paceOf(run, sale, obs, obStatus) {
  const O = JOIN.ob;
  if (sale.placement !== PLACEMENT.pool || sale.status !== SR_STATUS.active) return null;
  const slots = obs.filter(o => !o.isArchived && !fd(o)[O.makeGoodOf] && obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
  if (!slots.length) return null;
  const s0 = sale.frequency === FREQ.specific && sale.months.length ? sale.months[0] : sale.startMonth;
  if (!/^\d{4}-\d{2}$/.test(s0 || '')) return null;
  const e0 = sale.windowEnd ? ym(sale.windowEnd) : slots.map(o => String(fd(o)[O.dueMonth] || '')).filter(Boolean).sort().slice(-1)[0] || s0;
  const span = Math.max(1, monthsBetween(s0, e0) + 1);
  const el = Math.min(span, Math.max(0, monthsBetween(s0, ym(new Date().toISOString())) + 1));
  const placed = slots.filter(o => [STATUS.fulfilled, STATUS.assigned].includes(obStatus.get(fd(o)[O.status]))).length;
  const expected = Math.round(slots.length * el / span);
  const slack = Number.isFinite(Number(run.cfg.paceSlack)) ? Number(run.cfg.paceSlack) : 1;
  return { placed, expected, behind: placed < expected - slack };
}
async function saleShape(run, s, custBy, prodBy, taById) {
  const C = run.cfg.collections, S = JOIN.sales, f = fd(s);
  const cust = custBy.get(refId(f[S.customer])), prod = prodBy.get(refId(f[S.product])), fr = prodBy.get(refId(f[S.franchise]));
  return { id: s.id, name: String(f.name || ''), customerId: refId(f[S.customer]), customer: cust ? String(fd(cust).name || '') : null,
    productId: refId(f[S.product]), product: prod ? String(fd(prod).name || '') : null,
    shape: prod ? await run.optLabel(C.franchises, JOIN.product.shape, fd(prod)[JOIN.product.shape]) : null,
    franchiseId: refId(f[S.franchise]), franchise: fr ? String(fd(fr).name || '') : null,
    titles: refIds(f[S.titles]).map(id => ({ id, name: (taById.get(id) ? String(fd(taById.get(id)).name || '') : null) })),
    status: await run.optLabel(C.sales, S.status, f[S.status]), type: await run.optLabel(C.sales, S.type, f[S.type]),
    placement: await run.optLabel(C.sales, S.placement, f[S.placement]), frequency: await run.optLabel(C.sales, S.frequency, f[S.frequency]),
    week: await run.optLabel(C.sales, S.week, f[S.week]), startMonth: String(f[S.startMonth] || ''), windowEnd: f[S.windowEnd] || null,
    months: parseMonths(f[S.months]), sendsBought: Number(f[S.sends]) || 0, splitCounts: parseSplit(f[S.splitCounts]), enteredBy: String(f[S.enteredBy] || ''),
    onWebsite: refId(f[S.franchise]) ? ((await run.optLabel(C.sales, S.web, f[S.web])) || WEB.run) : null,   // v1.3.14
    articles: parseArticles(f[S.articles]) };                                                                  // v1.3.26
}
// v1.3.26 · a sponsorship's article promise, stored as JSON on SALES RECORDS articles-included
function parseArticles(v) {
  if (!v) return null;
  try { const o = typeof v === 'string' ? JSON.parse(v) : v; const n = Number(o && o.count);
        return Number.isInteger(n) && n > 0 ? { count: n, per: o.per === 'sale' ? 'sale' : 'month' } : null; } catch (e) { return null; }
}
async function hasField(run, collId, slug) { const sc = await run.schema(collId); return ((sc && sc.fields) || []).some(x => x.slug === slug); }
function parseSplit(v) { if (!v) return null; try { const o = JSON.parse(v); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
// Specific months entries: "YYYY-MM" or "YYYY-MM W1".."W4". A month may repeat
// (two sends in one month). "2027-05 W1,2027-05 W3" or ["2027-05 W1"] -> sorted list.
function parseMonths(v) {
  const list = Array.isArray(v) ? v : String(v || '').split(/[,;\n]+/);
  return list.map(x => String(x).trim().replace(/\s+/g, ' ').toUpperCase().replace(/^(\d{4}-\d{2})\s*(W[1-4])$/, '$1 $2'))
    .filter(x => /^\d{4}-(0[1-9]|1[0-2])( W[1-4])?$/.test(x)).sort();
}
const entMonth = e => String(e).slice(0, 7);
const entWeek = e => { const m = / W([1-4])$/.exec(String(e)); return m ? 'Week ' + m[1] : null; };

// The request body for create and edit:
// { publisher, customer, product, franchise?, titles:[TITLES-ADMIN ids], placement, type, frequency,
//   startMonth:"YYYY-MM", windowEnd?:"YYYY-MM-DD", months?:["YYYY-MM"], sends, week?, splitCounts?:{taId:n} }
// entered-by comes from the login, never the body.
async function validateSale(run, b, sc, cur) {
  const C = run.cfg.collections, S = JOIN.sales;
  const err = m => { throw httpErr(400, m); };
  if (!/^[0-9a-f]{24}$/.test(b.customer || '')) err('customer is required.');
  // v1.2.0 · the customer must be this publisher's (checked on create, and on edit when it changes)
  if (!cur || cur.customer !== b.customer) {
    const mine = await customerIds(run, sc);
    if (!mine.has(b.customer)) throw httpErr(403, 'That customer is not one of this publisher\'s customers.');
  }
  if (!/^[0-9a-f]{24}$/.test(b.product || '')) err('product is required.');
  const titles = [...new Set((Array.isArray(b.titles) ? b.titles : []).filter(id => /^[0-9a-f]{24}$/.test(id)))];
  if (!titles.length) err('At least one title is required.');
  const bad = titles.filter(id => !sc.taIds.has(id)); if (bad.length) err('Titles not owned by this publisher: ' + bad.join(', ') + '.');
  // type (C4)
  const type = String(b.type || 'Paid').trim();
  if (keyOf(type) === 'trade') err('Trade is no longer a sale type. Use Paid or Comp.');
  const typeLabel = TYPES.find(t => keyOf(t) === keyOf(type)); if (!typeLabel) err('type must be Paid or Comp.');
  if (!(await run.optLabels(C.sales, S.type)).some(l => keyOf(l) === keyOf(typeLabel))) throw httpErr(500, 'SALES RECORDS type has no "' + typeLabel + '" option.');
  // frequency (C3)
  const frequency = Object.values(FREQ).find(x => keyOf(x) === keyOf(b.frequency || FREQ.monthly));
  if (!frequency) err('frequency must be one of: ' + Object.values(FREQ).join(', ') + '.');
  if (!(await run.optLabels(C.sales, S.frequency)).some(l => keyOf(l) === keyOf(frequency))) throw httpErr(500, 'SALES RECORDS frequency has no "' + frequency + '" option yet. Add it in Webflow.');
  const placement = titles.length === 1 ? PLACEMENT.single : String(b.placement || PLACEMENT.mirrored);
  if (!Object.values(PLACEMENT).includes(placement)) err('placement must be Single, Mirrored, Split or Pool.');
  let months = [], startMonth = String(b.startMonth || '');
  let sends = Number(b.sends);
  if (frequency === FREQ.specific) {
    months = parseMonths(b.months);
    if (!months.length) err('Specific months needs months: a list of YYYY-MM.');
    startMonth = entMonth(months[0]);
    // Single and Mirrored: one send per named month on each title
    if (placement === PLACEMENT.single || placement === PLACEMENT.mirrored) {
      if (b.sends == null || b.sends === '') sends = months.length;
      if (sends !== months.length) err('Specific months: ' + months.length + (months.length === 1 ? ' month' : ' months') + ' named, sends is ' + sends + '. They must match.');
    }
  }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(startMonth)) err('startMonth must be YYYY-MM.');
  if (!Number.isInteger(sends) || sends < 1) err('sends must be a whole number, 1 or more.');
  if (frequency === FREQ.window) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.windowEnd || '')) err('windowEnd (YYYY-MM-DD) is required for a Window.');
    if (ym(b.windowEnd) < startMonth) err('windowEnd is before the start month.');
  }
  let split = null;
  if (placement === PLACEMENT.split) {
    split = b.splitCounts && typeof b.splitCounts === 'object' ? b.splitCounts : null;
    if (!split) err('splitCounts {titleId: n} is required for Split.');
    const sum = titles.reduce((a, id) => a + (Number(split[id]) || 0), 0);
    if (sum !== sends) err('splitCounts add up to ' + sum + ', sends is ' + sends + '.');
    split = Object.fromEntries(titles.map(id => [id, Number(split[id]) || 0]));
  }
  const prod = await run.getItem(C.franchises, b.product); if (!prod) err('product is not a PRODUCT LIBRARY row.');
  const soldBy = refIds(fd(prod)[JOIN.product.soldBy]);
  if (!soldBy.some(id => sc.taIds.has(id))) err('This publisher does not sell "' + fd(prod).name + '" (sold-by).');
  const shape = await run.optLabel(C.franchises, JOIN.product.shape, fd(prod)[JOIN.product.shape]);
  if (!shape) run.warn('PRODUCT LIBRARY "' + fd(prod).name + '" has no slot-shape; its obligations carry none.');
  if (shape === 'sponsor band' && !/^[0-9a-f]{24}$/.test(b.franchise || '')) err('A franchise sponsor needs a franchise.');
  if (b.franchise && placement !== PLACEMENT.single) err('A franchise sponsor is sold on one title.');
  // v1.2.0 · the franchise must run on the sold title (checked on create, and on edit when it or the title changes)
  if (b.franchise && (!cur || cur.franchise !== b.franchise || cur.title !== titles[0])) {
    const fr = await run.getItem(C.franchises, b.franchise);
    if (!fr) err('franchise is not a PRODUCT LIBRARY row.');
    if (!refIds(fd(fr)[JOIN.product.titles]).includes(titles[0])) err('"' + fd(fr).name + '" does not run on that title (PRODUCT LIBRARY titles).');
  }
  // v1.3.14 · On the website: a franchise sponsor only; blank means Whole run
  let web = null;
  if (b.onWebsite != null && b.onWebsite !== '') {
    if (shape !== SPONSOR_SHAPE) err('On the website is a choice for a franchise sponsor only.');
    web = Object.values(WEB).find(x => keyOf(x) === keyOf(b.onWebsite));
    if (!web) err('onWebsite must be "' + WEB.run + '" or "' + WEB.issue + '".');
    if (!(await run.hasOption(C.sales, S.web))) throw httpErr(500, 'SALES RECORDS has no Option field "' + S.web + '" (On the website) yet. Add it in Webflow.');
    if (!(await run.optLabels(C.sales, S.web)).some(l => keyOf(l) === keyOf(web))) throw httpErr(500, 'SALES RECORDS On the website has no "' + web + '" option.');
  }
  // v1.3.26 · articles promised with a franchise sponsorship
  let articles = null;
  if (b.articles != null && b.articles !== '') {
    const n = Number(b.articles.count), per = String(b.articles.per || 'month');
    if (!Number.isInteger(n) || n < 0) err('articles.count must be a whole number, 0 or more.');
    if (per !== 'month' && per !== 'sale') err('articles.per must be "month" or "sale".');
    if (n > 0) {
      if (shape !== SPONSOR_SHAPE) err('Articles included is a choice for a franchise sponsor only.');
      if (!(await hasField(run, C.sales, S.articles))) throw httpErr(500, 'SALES RECORDS has no field "' + S.articles + '" (Articles Included) yet. Add a Plain text field named Articles Included in Webflow, then save again.');
      articles = { count: n, per };
    }
  }
  return { titles, sends, placement, frequency, type: typeLabel, months, startMonth, split, shape, prod, web, articles };
}
async function nextSrName(run) {
  const sales = await run.listAll(run.cfg.collections.sales);
  const n = sales.reduce((m, s) => { const x = /^SR-(\d+)$/.exec(String(fd(s).name || '')); return x ? Math.max(m, Number(x[1])) : m; }, 0);
  return 'SR-' + String(n + 1).padStart(SR_PAD, '0');
}
async function createSale(run, b) {
  const C = run.cfg.collections, S = JOIN.sales;
  const sc = await scope(run, b.publisher);
  const v = await validateSale(run, b, sc);
  await sponsorClash(run, Object.assign({}, b, v), null);              // v1.3.11
  const name = await nextSrName(run);
  const fields = {
    name, slug: name.toLowerCase(),
    [S.publisher]: sc.publisherId, [S.customer]: b.customer, [S.product]: b.product, [S.titles]: v.titles,
    [S.status]: await run.optId(C.sales, S.status, SR_STATUS.active), [S.type]: await run.optId(C.sales, S.type, v.type),
    [S.placement]: await run.optId(C.sales, S.placement, v.placement), [S.frequency]: await run.optId(C.sales, S.frequency, v.frequency),
    [S.week]: await run.optId(C.sales, S.week, b.week || 'Any week'), [S.startMonth]: v.startMonth, [S.sends]: v.sends,
    [S.enteredBy]: String(b.enteredBy || '').slice(0, 120),
  };
  if (b.franchise) fields[S.franchise] = b.franchise;
  if (v.frequency === FREQ.window) fields[S.windowEnd] = b.windowEnd + 'T00:00:00.000Z';
  if (v.frequency === FREQ.specific) fields[S.months] = v.months.join(',');
  if (v.split) fields[S.splitCounts] = JSON.stringify(v.split);
  if (v.web) fields[S.web] = await run.optId(C.sales, S.web, v.web);   // v1.3.14
  if (v.articles) fields[S.articles] = JSON.stringify(v.articles);     // v1.3.26
  const w = await run.create(C.sales, fields);
  const all = Object.assign({}, b, v, { publisher: sc.publisherId });
  const gen = await generate(run, w.id, name, all, [], 0);
  const arts = await generateArticles(run, w.id, name, all, [], gen.length);   // v1.3.26
  return { ok: true, id: w.id, name, unconfirmed: w.unconfirmed, obligations: gen.concat(arts) };
}
async function editSale(run, id, b) {
  const C = run.cfg.collections, S = JOIN.sales, O = JOIN.ob;
  const s = await run.getItem(C.sales, id); if (!s) throw httpErr(404, 'Sales record not found.');
  const sc = await scope(run, refId(fd(s)[S.publisher]));               // the record's own publisher, never the page's
  if (b.publisher && b.publisher !== sc.publisherId) throw httpErr(403, 'This sales record belongs to another publisher.');
  const cur = fd(s);
  if ((await run.optLabel(C.sales, S.status, cur[S.status])) === SR_STATUS.ended) throw httpErr(409, 'This sales record has ended. Start a new one.');
  const curFreq = await run.optLabel(C.sales, S.frequency, cur[S.frequency]);
  const merged = Object.assign({
    customer: refId(cur[S.customer]), product: refId(cur[S.product]), franchise: refId(cur[S.franchise]) || '', titles: refIds(cur[S.titles]),
    placement: await run.optLabel(C.sales, S.placement, cur[S.placement]), type: await run.optLabel(C.sales, S.type, cur[S.type]),
    frequency: curFreq, week: await run.optLabel(C.sales, S.week, cur[S.week]),
    startMonth: cur[S.startMonth], windowEnd: cur[S.windowEnd] ? String(cur[S.windowEnd]).slice(0, 10) : '', sends: cur[S.sends],
    months: parseMonths(cur[S.months]), splitCounts: parseSplit(cur[S.splitCounts]),
    articles: parseArticles(cur[S.articles]),                          // v1.3.26
  }, b);
  if (Array.isArray(b.months) && (b.sends == null || b.sends === '')) merged.sends = null;   // Specific months: sends follows the months
  const v = await validateSale(run, merged, sc, { customer: refId(cur[S.customer]), franchise: refId(cur[S.franchise]) || '', title: refIds(cur[S.titles])[0] || null });
  await sponsorClash(run, Object.assign({}, merged, v), id);            // v1.3.11
  const obStatus = await run.optMap(C.obligations, O.status);
  const obs = (await run.listAll(C.obligations)).filter(o => !o.isArchived && refId(fd(o)[O.sales]) === id);
  // C2: a placed send keeps its customer and product, so neither changes while one is placed
  const placed = obs.filter(o => obStatus.get(fd(o)[O.status]) === STATUS.assigned);
  if (placed.length && (merged.customer !== refId(cur[S.customer]) || merged.product !== refId(cur[S.product])))
    throw httpErr(409, placed.length + ' send' + (placed.length === 1 ? ' is' : 's are') + ' placed in an edition (' + placed.map(o => fd(o).name).join(', ') +
      '). The customer and product cannot change while a send is placed. Unplace it in the Revenue Picker, or cancel this record and start a new one.');
  const fields = {
    [S.customer]: merged.customer, [S.product]: merged.product, [S.titles]: v.titles, [S.franchise]: merged.franchise || null,
    [S.type]: await run.optId(C.sales, S.type, v.type), [S.placement]: await run.optId(C.sales, S.placement, v.placement),
    [S.frequency]: await run.optId(C.sales, S.frequency, v.frequency), [S.week]: await run.optId(C.sales, S.week, merged.week || 'Any week'),
    [S.startMonth]: v.startMonth, [S.sends]: v.sends, [S.splitCounts]: v.split ? JSON.stringify(v.split) : '',
    [S.months]: v.frequency === FREQ.specific ? v.months.join(',') : '',
    [S.windowEnd]: v.frequency === FREQ.window ? merged.windowEnd + 'T00:00:00.000Z' : null,
  };
  if (v.web) fields[S.web] = await run.optId(C.sales, S.web, v.web);   // v1.3.14: only when sent
  if (v.articles || await hasField(run, C.sales, S.articles)) fields[S.articles] = v.articles ? JSON.stringify(v.articles) : '';   // v1.3.26
  const w = await run.patch(C.sales, id, fields);
  // Open schedule sends go (SR-10). Make goods stay: they are owed for a miss, not part of the schedule.
  const cancelledId = await run.optId(C.obligations, O.status, STATUS.cancelled);
  let dropped = 0;
  for (const o of obs) if (obStatus.get(fd(o)[O.status]) === STATUS.open && !fd(o)[O.makeGoodOf]) {
    await run.patch(C.obligations, o.id, { [O.status]: cancelledId }); dropped++; }
  // Standing sends (placed, ran, missed) keep their slot in the new schedule.
  const standing = obs.filter(o => !fd(o)[O.makeGoodOf] && [STATUS.assigned, STATUS.fulfilled, STATUS.missed].includes(obStatus.get(fd(o)[O.status])));
  // v1.3.26 · article obligations keep their own months; they never hold a band send's slot
  const artId = await articleTypeId(run);
  const isArt = o => artId && fd(o)[O.type] === artId;
  const all = Object.assign({}, merged, v, { publisher: sc.publisherId, enteredBy: b.enteredBy });
  const gen = await generate(run, id, String(cur.name || ''), all, standing.filter(o => !isArt(o)), maxSeq(obs, String(cur.name || '')));
  const arts = await generateArticles(run, id, String(cur.name || ''), all, standing.filter(isArt), maxSeq(obs, String(cur.name || '')) + gen.length);
  return { ok: true, id, unconfirmed: w.unconfirmed, keptStanding: standing.length, openCancelled: dropped, obligations: gen.concat(arts) };
}
function maxSeq(obs, saleName) {                                        // highest -NN on this record, so names never repeat
  const re = new RegExp('^' + saleName.replace(/[-]/g, '\\-') + '-(\\d+)$');
  return obs.reduce((m, o) => { const x = re.exec(String(fd(o).name || '')); return x ? Math.max(m, Number(x[1])) : m; }, 0);
}
async function cancelSale(run, id) {
  const C = run.cfg.collections, S = JOIN.sales, O = JOIN.ob;
  const s = await run.getItem(C.sales, id); if (!s) throw httpErr(404, 'Sales record not found.');
  run.allow(refId(fd(s)[S.publisher]));
  const openId = await run.optId(C.obligations, O.status, STATUS.open), asgId = await run.optId(C.obligations, O.status, STATUS.assigned);
  const cancelledId = await run.optId(C.obligations, O.status, STATUS.cancelled);
  const obs = (await run.listAll(C.obligations)).filter(o => refId(fd(o)[O.sales]) === id);
  let n = 0;
  for (const o of obs) if ([openId, asgId].includes(fd(o)[O.status])) { await run.patch(C.obligations, o.id, { [O.status]: cancelledId }); n++; }
  const w = await run.patch(C.sales, id, { [S.status]: await run.optId(C.sales, S.status, SR_STATUS.ended) });
  return { ok: true, id, cancelled: n, unconfirmed: w.unconfirmed };
}

// ── generation ───────────────────────────────────────────────
// The schedule: every send sold as a slot {title, dueMonth}. Pool slots
// have no title until placed.
async function schedule(run, v) {
  const C = run.cfg.collections;
  const [y, m] = v.startMonth.split('-').map(Number);
  const monthAt = i => { const d = new Date(Date.UTC(y, m - 1 + i, 1)); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'); };
  const step = { [FREQ.everyOther]: 2, [FREQ.quarterly]: 3 }[v.frequency] || 1;
  const windowMonths = v.frequency === FREQ.window ? Math.max(1, monthsBetween(v.startMonth, ym(v.windowEnd)) + 1) : null;
  let plans = null;
  const plansOf = async taId => { if (!plans) plans = (await run.listAll(C.plans)).filter(p => !p.isArchived);
    return plans.filter(p => refId(fd(p)[JOIN.plan.ta]) === taId && ym(fd(p)[JOIN.plan.date]) >= v.startMonth)
      .sort((a, b) => String(fd(a)[JOIN.plan.date]).localeCompare(String(fd(b)[JOIN.plan.date]))); };
  // one title's own series of n sends (Single, Mirrored)
  const series = async (taId, n) => {
    const out = [];
    const mine = v.frequency === FREQ.everyEdition ? await plansOf(taId) : null;
    for (let i = 0; i < n; i++) {
      let due;
      if (v.frequency === FREQ.once) due = v.startMonth;
      else if (v.frequency === FREQ.specific) due = v.months[i] || v.months[v.months.length - 1];
      else if (v.frequency === FREQ.window) due = monthAt(Math.floor(i * windowMonths / n));
      else if (v.frequency === FREQ.everyEdition) {
        if (mine[i]) due = ym(fd(mine[i])[JOIN.plan.date]);
        else { run.warn('Every edition: a title has fewer planned editions than sends; the rest fall monthly.'); due = monthAt(i); }
      } else due = monthAt(i * step);
      out.push(due);
    }
    return out;
  };
  // the run's months for a spread (Split, Pool), HC-S-5
  const runMonths = () => {
    if (v.frequency === FREQ.once) return [v.startMonth];
    if (v.frequency === FREQ.specific) return v.months.slice();
    if (v.frequency === FREQ.window) return Array.from({ length: windowMonths }, (_, i) => monthAt(i));
    return Array.from({ length: Math.ceil(12 / step) }, (_, i) => monthAt(i * step));
  };
  const spread = n => { const r = runMonths(); return Array.from({ length: n }, (_, i) => r[Math.floor(i * r.length / n)]); };
  const slots = [];
  if (v.placement === PLACEMENT.single || v.placement === PLACEMENT.mirrored) {
    const ts = v.placement === PLACEMENT.single ? [v.titles[0]] : v.titles;
    for (const t of ts) (await series(t, v.sends)).forEach(d => slots.push({ title: t, dueMonth: d }));
  } else if (v.placement === PLACEMENT.split) {
    v.titles.forEach(t => spread(Number(v.split[t]) || 0).forEach(d => slots.push({ title: t, dueMonth: d })));
  } else spread(v.sends).forEach(d => slots.push({ title: null, dueMonth: d }));
  slots.forEach(s => { s.week = entWeek(s.dueMonth); s.dueMonth = entMonth(s.dueMonth); });   // a per-send week overrides the record's week
  slots.sort((a, b) => a.dueMonth.localeCompare(b.dueMonth) || String(a.week || '').localeCompare(String(b.week || '')) || String(a.title || '').localeCompare(String(b.title || '')));
  return slots;
}
// Creates the slots not already held by a standing send. seq = the highest
// number already used on the record.
async function generate(run, saleId, saleName, v, standing, seq) {
  const C = run.cfg.collections, O = JOIN.ob;
  const slots = await schedule(run, v);
  const pool = v.placement === PLACEMENT.pool;
  const free = slots.map(s => Object.assign({ taken: false }, s));
  for (const s of free) s.weekId = s.week ? await run.optId(C.obligations, O.week, s.week) : null;
  const keyOfSlot = t => pool ? '' : (t || '');
  standing.slice().sort((a, b) => String(fd(a)[O.dueMonth] || '').localeCompare(String(fd(b)[O.dueMonth] || ''))).forEach(o => {
    const k = keyOfSlot(refId(fd(o)[O.title])), d = String(fd(o)[O.dueMonth] || '');
    const cands = free.filter(s => !s.taken && keyOfSlot(s.title) === k);
    if (!cands.length) return;                                         // a send on a title no longer sold: history, holds no slot
    const w = String(fd(o)[O.week] || '');
    let best = cands.find(s => s.dueMonth === d && s.weekId && s.weekId === w) || cands.find(s => s.dueMonth === d);
    if (!best) best = cands.slice().sort((a, b) => Math.abs(monthsBetween(a.dueMonth, d)) - Math.abs(monthsBetween(b.dueMonth, d)) || a.dueMonth.localeCompare(b.dueMonth))[0];
    best.taken = true;
  });
  const todo = free.filter(s => !s.taken);
  if (!todo.length) return [];
  const ids = {
    type: await run.optId(C.obligations, O.type, v.type || 'Paid'), open: await run.optId(C.obligations, O.status, STATUS.open),
    week: await run.optId(C.obligations, O.week, v.week || 'Any week'),
    shape: v.shape ? await run.optId(C.obligations, O.shape, v.shape) : null,
  };
  const out = []; let n = seq || 0;
  for (const r of todo) {
    n++;
    const name = saleName + '-' + String(n).padStart(OB_PAD, '0');
    const fields = { name, slug: name.toLowerCase(), [O.publisher]: v.publisher, [O.customer]: v.customer, [O.sales]: saleId,
      [O.type]: ids.type, [O.status]: ids.open, [O.week]: r.weekId || ids.week, [O.productId]: v.product, [O.enteredBy]: String(v.enteredBy || '').slice(0, 120),
      [O.dueMonth]: r.dueMonth };
    if (r.title) fields[O.title] = r.title;
    if (ids.shape) fields[O.shape] = ids.shape;
    if (v.frequency === FREQ.window) fields[O.dueBy] = v.windowEnd + 'T00:00:00.000Z';
    const w = await run.create(C.obligations, fields);
    out.push({ id: w.id, name, title: r.title, dueMonth: r.dueMonth, unconfirmed: w.unconfirmed });
  }
  return out;
}

// ── v1.3.26 · a sponsorship's promised articles, as OBLIGATIONS of type "Article" ──
const ARTICLE_TYPE = 'Article';                                         // HC-S-12 (an existing OBLIGATIONS type option)
async function articleTypeMap(run) { return run.optMap(run.cfg.collections.obligations, JOIN.ob.type); }   // v1.3.27
const isArticleOb = (o, typeMap) => (typeMap.get(fd(o)[JOIN.ob.type]) || '') === ARTICLE_TYPE;              // v1.3.27
async function articleTypeId(run) {
  try { return await run.optId(run.cfg.collections.obligations, JOIN.ob.type, ARTICLE_TYPE); } catch (e) { return null; }
}
async function generateArticles(run, saleId, saleName, v, standing, seq) {
  const a = v.articles; if (!a || !(a.count > 0)) return [];
  const C = run.cfg.collections, O = JOIN.ob;
  const slots = await schedule(run, v);
  const byTitle = new Map();                                            // title -> its months, in order
  for (const sl of slots) { const k = sl.title || ''; if (!byTitle.has(k)) byTitle.set(k, []); if (!byTitle.get(k).includes(sl.dueMonth)) byTitle.get(k).push(sl.dueMonth); }
  const want = [];
  for (const [t, ms] of byTitle) {
    ms.sort();
    if (a.per === 'sale') { for (let i = 0; i < a.count; i++) want.push({ title: t, dueMonth: ms[Math.floor(i * ms.length / a.count)] }); }
    else for (const m of ms) for (let i = 0; i < a.count; i++) want.push({ title: t, dueMonth: m });
  }
  // standing ones (placed, ran, missed) keep their place: each takes the wanted one nearest its month on its title
  standing.slice().sort((x, y) => String(fd(x)[O.dueMonth] || '').localeCompare(String(fd(y)[O.dueMonth] || ''))).forEach(o => {
    const t = refId(fd(o)[O.title]) || '', d = String(fd(o)[O.dueMonth] || '');
    const c = want.filter(w => !w.taken && w.title === t); if (!c.length) return;
    const best = c.find(w => w.dueMonth === d) || c.slice().sort((p, q) => Math.abs(monthsBetween(p.dueMonth, d)) - Math.abs(monthsBetween(q.dueMonth, d)))[0];
    best.taken = true;
  });
  const todo = want.filter(w => !w.taken); if (!todo.length) return [];
  const type = await articleTypeId(run);
  if (!type) throw httpErr(500, 'OBLIGATIONS type has no "' + ARTICLE_TYPE + '" option, so the promised articles were not made. Add it in Webflow and save the sale again.');
  const open = await run.optId(C.obligations, O.status, STATUS.open), week = await run.optId(C.obligations, O.week, 'Any week');
  const out = []; let n = seq || 0;
  for (const r of todo) {
    n++;
    const name = saleName + '-' + String(n).padStart(OB_PAD, '0');
    const fields = { name, slug: name.toLowerCase(), [O.publisher]: v.publisher, [O.customer]: v.customer, [O.sales]: saleId,
      [O.type]: type, [O.status]: open, [O.week]: week, [O.productId]: v.product, [O.enteredBy]: String(v.enteredBy || '').slice(0, 120), [O.dueMonth]: r.dueMonth };
    if (r.title) fields[O.title] = r.title;
    const w = await run.create(C.obligations, fields);
    out.push({ id: w.id, name, title: r.title, dueMonth: r.dueMonth, kind: 'article', unconfirmed: w.unconfirmed });
  }
  return out;
}

// ── v1.3.11 · franchise sponsors: who is live, and no two at once ──
const SPONSOR_SHAPE = 'sponsor band';                                    // HC-P-PP10-1
const SPONSOR_LIMIT_DEFAULT = 1;                                         // HC-P-PP10-2
function sponsorLimit(run) { const n = Number(run.cfg.sponsorsPerFranchise); return Number.isInteger(n) && n > 0 ? n : SPONSOR_LIMIT_DEFAULT; }
function monthWords(v) {                                                 // "2026-11" → "Nov 2026"
  const m = /^(\d{4})-(\d{2})$/.exec(String(v || '')); if (!m) return String(v || '');
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(m[2]) - 1] + ' ' + m[1];
}
// Every Franchise Sponsor sales record that is not archived, with its run.
async function sponsorRecords(run) {
  const C = run.cfg.collections, S = JOIN.sales, O = JOIN.ob;
  const [sales, obs, prods, srStatus, shapeOf, obStatus, webOf, typeMap] = await Promise.all([run.listAll(C.sales), run.listAll(C.obligations), run.listAll(C.franchises),
    run.optMap(C.sales, S.status), run.optMap(C.franchises, JOIN.product.shape), run.optMap(C.obligations, O.status), run.optMap(C.sales, S.web), articleTypeMap(run)]);
  const prodBy = index(prods);
  const obsBySale = new Map();
  obs.forEach(o => { if (o.isArchived || isArticleOb(o, typeMap)) return; const s = refId(fd(o)[O.sales]); if (!s) return; if (!obsBySale.has(s)) obsBySale.set(s, []); obsBySale.get(s).push(o); });   // v1.3.27 sends only
  const rows = [];
  sales.forEach(s => {
    const f = fd(s); if (s.isArchived) return;
    const prod = prodBy.get(refId(f[S.product]));
    if (keyOf(shapeOf.get(fd(prod)[JOIN.product.shape]) || '') !== keyOf(SPONSOR_SHAPE)) return;
    const franchiseId = refId(f[S.franchise]), customerId = refId(f[S.customer]);
    if (!franchiseId || !customerId) return;
    const mine = obsBySale.get(s.id) || [];
    const live = mine.filter(o => obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
    const months = live.map(o => String(fd(o)[O.dueMonth] || '')).filter(Boolean).sort();
    const fr = prodBy.get(franchiseId);
    rows.push({ id: s.id, name: String(f.name || ''), titles: refIds(f[S.titles]), franchiseId, franchise: fr ? String(fd(fr).name || '') : null,
      customerId, ended: srStatus.get(f[S.status]) === SR_STATUS.ended, web: webOf.get(f[S.web]) || WEB.run,   // v1.3.14
      runFrom: months[0] || String(f[S.startMonth] || '') || null,
      runTo: f[S.windowEnd] ? ym(f[S.windowEnd]) : (months[months.length - 1] || String(f[S.startMonth] || '') || null), obs: mine });
  });
  return { rows, obStatus };
}
// GET /sponsors?title=<TITLES-ADMIN id> · key
async function liveSponsors(run, url) {
  const C = run.cfg.collections, O = JOIN.ob;
  const titleId = (url.searchParams.get('title') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(titleId)) throw httpErr(400, 'Missing or malformed title (the TITLES-ADMIN item id).');
  const mq = (url.searchParams.get('month') || '').trim();                // v1.3.14: the issue's month (the Revenue tab)
  const nowYm = /^\d{4}-(0[1-9]|1[0-2])$/.test(mq) ? mq : ym(new Date().toISOString()), limit = sponsorLimit(run);       // HC-P-PP10-3
  const [{ rows, obStatus }, custs] = await Promise.all([sponsorRecords(run), run.listAll(C.customers)]);
  const custBy = index(custs);
  const all = url.searchParams.get('all') === '1';                     // v1.3.14: the site leaves out Weeks in an issue
  const live = rows.filter(r => !r.ended && r.titles.includes(titleId) && r.runFrom && r.runTo && r.runFrom <= nowYm && nowYm <= r.runTo && (all || r.web !== WEB.issue))
    .sort((a, b) => String(a.runFrom).localeCompare(String(b.runFrom)) || a.name.localeCompare(b.name));
  const shape = r => {
    const b = boardOf(r.obs, obStatus), mgOf = liveMakeGoods(r.obs, obStatus);
    const due = r.obs.filter(o => obStatus.get(fd(o)[O.status]) !== STATUS.cancelled && String(fd(o)[O.dueMonth] || '') === nowYm)
      .sort((x, y) => String(fd(x).name || '').localeCompare(String(fd(y).name || '')))[0] || null;
    const cust = custBy.get(r.customerId);
    return { franchiseId: r.franchiseId, franchise: r.franchise, customerId: r.customerId, customer: cust ? String(fd(cust).name || '') : null,
      salesId: r.id, sales: r.name, runFrom: r.runFrom, runTo: r.runTo, qty: b.qty, remaining: b.remaining,
      web: r.web, endsSoon: b.remaining <= renewSends(run),               // v1.3.14
      thisMonth: due ? { state: stateOf(due, obStatus, mgOf, nowYm), obligationId: due.id, name: String(fd(due).name || '') } : null };
  };
  const sponsors = [], waiting = [], problems = [], count = new Map();
  live.forEach(r => {
    const n = count.get(r.franchiseId) || 0; count.set(r.franchiseId, n + 1);
    if (n < limit) sponsors.push(shape(r));
    else { waiting.push(shape(r)); problems.push('"' + (r.franchise || r.franchiseId) + '" has more live sponsor records than the limit of ' + limit + ': ' + r.name + ' is not shown.'); }
  });
  return { ok: true, title: titleId, month: nowYm, limit, sponsors, waiting, problems };
}
// A Franchise Sponsor record may not overlap `limit` others on the same franchise and title. v = the validated sale
// (shape, titles, franchise, the schedule's inputs); selfId = the record being edited, null on create.
async function sponsorClash(run, v, selfId) {
  if (keyOf(v.shape || '') !== keyOf(SPONSOR_SHAPE) || !/^[0-9a-f]{24}$/.test(v.franchise || '')) return;
  const months = (await schedule(run, v)).map(s => s.dueMonth).filter(Boolean).sort();
  if (!months.length) return;
  const from = months[0], to = v.frequency === FREQ.window && v.windowEnd ? ym(v.windowEnd) : months[months.length - 1];
  const limit = sponsorLimit(run);
  const { rows } = await sponsorRecords(run);
  const hits = rows.filter(r => r.id !== selfId && !r.ended && r.franchiseId === v.franchise && r.titles.includes(v.titles[0]) &&
    r.runFrom && r.runTo && r.runFrom <= to && from <= r.runTo);
  if (hits.length < limit) return;
  const C = run.cfg.collections;
  const names = [];
  for (const r of hits) { const c = await run.getItem(C.customers, r.customerId);
    names.push(r.name + ', ' + (c ? String(fd(c).name || '') : 'a customer') + ', ' + monthWords(r.runFrom) + ' to ' + monthWords(r.runTo)); }
  throw httpErr(409, '"' + (hits[0].franchise || 'This franchise') + '" already has ' + (limit === 1 ? 'a sponsor' : limit + ' sponsors') + ' on this title for those months: ' +
    names.join('; ') + '. A franchise takes ' + (limit === 1 ? 'one sponsor' : limit + ' sponsors') + ' at a time. Start this record after ' +
    monthWords(hits.map(r => r.runTo).sort().pop()) + ', or end the other record first.');
}

// ── obligations ──────────────────────────────────────────────
async function obShape(run, o, custBy, taById, nlBy) {
  const C = run.cfg.collections, O = JOIN.ob, f = fd(o);
  const cust = custBy.get(refId(f[O.customer])), ta = taById.get(refId(f[O.title])), nl = nlBy && nlBy.get(refId(f[O.edition]));
  return { id: o.id, name: String(f.name || ''), salesId: refId(f[O.sales]), customerId: refId(f[O.customer]), customer: cust ? String(fd(cust).name || '') : null,
    titleId: refId(f[O.title]), title: ta ? String(fd(ta).name || '') : null, pool: !refId(f[O.title]),
    status: await run.optLabel(C.obligations, O.status, f[O.status]), type: await run.optLabel(C.obligations, O.type, f[O.type]),
    shape: await run.optLabel(C.obligations, O.shape, f[O.shape]), week: await run.optLabel(C.obligations, O.week, f[O.week]),
    productId: String(f[O.productId] || ''), dueMonth: String(f[O.dueMonth] || ''), dueBy: f[O.dueBy] ? String(f[O.dueBy]).slice(0, 10) : null,
    editionId: refId(f[O.edition]), edition: nl ? String(fd(nl).name || '') : null, adId: refId(f[O.ad]), articleId: refId(f[O.article]),
    audience: f[O.audience] == null ? null : Number(f[O.audience]), fulfilledAt: f[O.fulfilledAt] || null, makeGoodOf: String(f[O.makeGoodOf] || '') || null };
}
async function listObligations(run, url) {
  const C = run.cfg.collections, O = JOIN.ob;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const q = k => (url.searchParams.get(k) || '').trim();
  const [obs, custs, nls, ads] = await Promise.all([run.listAll(C.obligations), run.listAll(C.customers), run.listAll(C.newsletters), run.listAll(C.ads)]);
  const custBy = index(custs), nlBy = index(nls);
  const obStatus = await run.optMap(C.obligations, O.status);
  const kind = q('kind') || 'send', typeMap = await articleTypeMap(run);   // v1.3.27 send (default) | article | all
  const mine = obs.filter(o => !o.isArchived && refId(fd(o)[O.publisher]) === sc.publisherId &&
    (kind === 'all' || (kind === 'article') === isArticleOb(o, typeMap)));
  const mgOf = liveMakeGoods(mine, obStatus), nowYm = ym(new Date().toISOString());
  const flags = await noCreativeFlags(run, sc, obs, ads);
  const out = [];
  for (const o of mine) {
    const s = await obShape(run, o, custBy, sc.taById, nlBy);
    if (q('title') && s.titleId !== q('title')) continue;
    if (q('month') && s.dueMonth !== q('month')) continue;
    if (q('customer') && s.customerId !== q('customer')) continue;
    if (q('sales') && s.salesId !== q('sales')) continue;
    if (q('status') && keyOf(s.status) !== keyOf(q('status'))) continue;
    s.state = stateOf(o, obStatus, mgOf, nowYm);                       // ran | planned | due | missed | toCome | cancelled (a made-good miss takes its make good's state)
    s.madeGoodBy = mgOf.has(o.id) ? mgOf.get(o.id).id : null;
    s.noCreative = flags.has(o.id);
    s.nudge = nudgeOf(s);
    out.push(s);
  }
  out.sort((a, b) => a.dueMonth.localeCompare(b.dueMonth) || a.name.localeCompare(b.name));
  return { ok: true, publisher: sc.publisherId, obligations: out };
}
function nudgeOf(s) {
  if (s.status !== STATUS.open) return null;
  const now = ym(new Date().toISOString());
  if (s.dueBy) return s.dueBy < new Date().toISOString().slice(0, 10) ? 'overdue' : 'by ' + s.dueBy;
  if (s.dueMonth < now) return 'overdue';
  if (s.dueMonth === now) return 'due this month';
  return null;
}
// Make good (C8): one live make good per missed send. If the earlier make
// good was cancelled, a new one is allowed and is named -MG2, -MG3, …
async function makeGood(run, id, b) {
  const C = run.cfg.collections, O = JOIN.ob;
  const o = await run.getItem(C.obligations, id); if (!o) throw httpErr(404, 'Obligation not found.');
  const f = fd(o);
  run.allow(refId(f[O.publisher]));
  if (f[O.status] !== await run.optId(C.obligations, O.status, STATUS.missed)) throw httpErr(409, 'Only a Missed send can be made good.');
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(b.dueMonth || '')) throw httpErr(400, 'dueMonth must be YYYY-MM.');
  if (b.dueMonth < ym(new Date().toISOString())) throw httpErr(400, 'A make good cannot be due in a month that has already passed.');
  const obStatus = await run.optMap(C.obligations, O.status);
  const all = (await run.listAll(C.obligations)).filter(x => !x.isArchived && String(fd(x)[O.makeGoodOf] || '') === id);
  const live = all.find(x => obStatus.get(fd(x)[O.status]) !== STATUS.cancelled);
  if (live) throw httpErr(409, String(f.name || id) + ' already has a make good (' + String(fd(live).name || live.id) + ').');
  const base = String(f.name || id) + '-MG';
  const used = new Set(all.map(x => String(fd(x).name || '')));
  let name = base, k = 1; while (used.has(name)) { k++; name = base + k; }
  const fields = { name, slug: name.toLowerCase(), [O.publisher]: refId(f[O.publisher]), [O.customer]: refId(f[O.customer]), [O.title]: refId(f[O.title]) || null,
    [O.type]: f[O.type], [O.status]: await run.optId(C.obligations, O.status, STATUS.open), [O.shape]: f[O.shape] || null, [O.week]: f[O.week],
    [O.productId]: f[O.productId] || '', [O.dueMonth]: b.dueMonth, [O.makeGoodOf]: id, [O.enteredBy]: String(b.enteredBy || '').slice(0, 120) };
  if (refId(f[O.sales])) fields[O.sales] = refId(f[O.sales]);
  const w = await run.create(C.obligations, fields);
  return { ok: true, id: w.id, name, replaces: id, unconfirmed: w.unconfirmed };
}
// assign: { title, edition?, ad?, article? }   unassign: nothing
// A directed send (Single, Mirrored, Split) stays on its own title; only a
// pool send takes a title here.
async function assign(run, id, b, on) {
  const C = run.cfg.collections, O = JOIN.ob, S = JOIN.sales;
  const o = await run.getItem(C.obligations, id); if (!o) throw httpErr(404, 'Obligation not found.');
  const f = fd(o);
  run.allow(refId(f[O.publisher]));
  const openId = await run.optId(C.obligations, O.status, STATUS.open), asgId = await run.optId(C.obligations, O.status, STATUS.assigned);
  const s = await run.getItem(C.sales, refId(f[O.sales]));
  const pool = !!s && (await run.optLabel(C.sales, S.placement, fd(s)[S.placement])) === PLACEMENT.pool;
  if (on) {
    if (f[O.status] !== openId && f[O.status] !== asgId) throw httpErr(409, 'Only an Open obligation can be assigned.');
    if (f[O.status] === asgId && b.edition && refId(f[O.edition]) && refId(f[O.edition]) !== b.edition)   // v1.3.14
      throw httpErr(409, String(f.name || id) + ' is already placed in another issue. Take it out there first.');
    const own = refId(f[O.title]);
    if (!pool && own && b.title && b.title !== own) throw httpErr(409, 'This send was sold for one title and cannot move to another. Edit the sales record to change titles.');
    const title = pool ? (b.title || own) : (own || b.title);
    if (!/^[0-9a-f]{24}$/.test(title || '')) throw httpErr(400, 'A pool send needs a title when it is assigned.');
    if (run.who) { const sc = await scope(run, refId(f[O.publisher])); if (!sc.taIds.has(title)) throw httpErr(400, 'That title does not belong to this obligation\'s publisher.'); }
    const fields = { [O.status]: asgId, [O.title]: title };
    if (b.edition) fields[O.edition] = b.edition; if (b.ad) fields[O.ad] = b.ad; if (b.article) fields[O.article] = b.article;
    const w = await run.patch(C.obligations, id, fields);
    return { ok: true, id, status: STATUS.assigned, unconfirmed: w.unconfirmed };
  }
  if (f[O.status] !== asgId) throw httpErr(409, 'Only an Assigned obligation can be unassigned.');
  const fields = { [O.status]: openId, [O.edition]: null, [O.ad]: null, [O.article]: null };
  if (pool) fields[O.title] = null;                                    // a pool send loses its title again; a directed one keeps it
  const w = await run.patch(C.obligations, id, fields);
  return { ok: true, id, status: STATUS.open, pool, unconfirmed: w.unconfirmed };
}

// ── v1.3.14 · the Revenue tab ────────────────────────────────
function renewSends(run) { const n = Number(run.cfg.sponsorRenewalSends); return Number.isInteger(n) && n >= 0 ? n : RENEW_DEFAULT; }
// GET /revenue?title=&edition=  · login
async function revenue(run, url) {
  const C = run.cfg.collections, O = JOIN.ob, S = JOIN.sales;
  const titleId = (url.searchParams.get('title') || '').trim(), edition = (url.searchParams.get('edition') || '').trim();
  if (!/^[0-9a-f]{24}$/.test(titleId)) throw httpErr(400, 'Missing or malformed title (the TITLES-ADMIN item id).');
  if (edition && !/^[0-9a-f]{24}$/.test(edition)) throw httpErr(400, 'Malformed edition (the NEWSLETTER item id).');
  const ta = await run.getItem(C.titles, titleId); if (!ta) throw httpErr(404, 'TITLES-ADMIN row not found.');
  const sc = await scope(run, refId(fd(ta)[JOIN.ta.publisher]));
  // the issue's month and the month's other issues (HC-P-PP11-3)
  let plan = null;
  if (edition) {
    const nl = await run.getItem(C.newsletters, edition); if (!nl) throw httpErr(404, 'NEWSLETTER not found.');
    const pl = await run.getItem(C.plans, refId(fd(nl)[JOIN.nl.plan]));
    if (pl && fd(pl)[JOIN.plan.date]) plan = { id: pl.id, name: String(fd(pl).name || ''), date: dayOf(fd(pl)[JOIN.plan.date]) };
    else run.warn('The NEWSLETTER has no PUBLICATION PLAN with a publication-date, so this month is used.');
  }
  const month = plan ? plan.date.slice(0, 7) : ym(new Date().toISOString());
  const [plans, obs, sales, custs, nls, prods] = await Promise.all([run.listAll(C.plans), run.listAll(C.obligations), run.listAll(C.sales),
    run.listAll(C.customers), run.listAll(C.newsletters), run.listAll(C.franchises)]);
  const laterIssues = plan ? plans.filter(p => !p.isArchived && p.id !== plan.id && refId(fd(p)[JOIN.plan.ta]) === titleId &&
      ym(fd(p)[JOIN.plan.date]) === month && dayOf(fd(p)[JOIN.plan.date]) > plan.date)
    .map(p => ({ id: p.id, name: String(fd(p).name || ''), date: dayOf(fd(p)[JOIN.plan.date]) })).sort((a, b) => a.date.localeCompare(b.date)) : [];
  const custBy = index(custs), nlBy = index(nls), saleBy = index(sales), prodBy = index(prods);
  const obStatus = await run.optMap(C.obligations, O.status), typeMap = await articleTypeMap(run);   // v1.3.27
  const out = [];
  for (const o of obs) {
    const f = fd(o); if (o.isArchived || refId(f[O.publisher]) !== sc.publisherId || isArticleOb(o, typeMap)) continue;   // v1.3.27 articles are not sends
    const status = obStatus.get(f[O.status]) || '';
    if (status === STATUS.cancelled) continue;
    const sale = saleBy.get(refId(f[O.sales])), sf = fd(sale);
    const own = refId(f[O.title]);
    const fits = own ? own === titleId : refIds(sf[S.titles]).includes(titleId);                 // a pool send: any title the sale names
    const here = !!edition && refId(f[O.edition]) === edition;
    const windowOpen = f[O.dueBy] && String(f[O.dueMonth] || '') <= month && dayOf(f[O.dueBy]) >= (plan ? plan.date : dayOf(iso()));
    if (!here && !(fits && (String(f[O.dueMonth] || '') === month || (status === STATUS.open && windowOpen)))) continue;
    const cust = custBy.get(refId(f[O.customer])), nl = nlBy.get(refId(f[O.edition])), fr = prodBy.get(refId(sf[S.franchise]));
    out.push({ id: o.id, name: String(f.name || ''), salesId: sale ? sale.id : null, sales: sale ? String(sf.name || '') : null,
      customerId: refId(f[O.customer]), customer: cust ? String(fd(cust).name || '') : null,
      shape: await run.optLabel(C.obligations, O.shape, f[O.shape]), week: await run.optLabel(C.obligations, O.week, f[O.week]),
      franchiseId: refId(sf[S.franchise]), franchise: fr ? String(fd(fr).name || '') : null,
      dueMonth: String(f[O.dueMonth] || ''), dueBy: f[O.dueBy] ? dayOf(f[O.dueBy]) : null, status,
      editionId: refId(f[O.edition]), edition: nl ? String(fd(nl).name || '') : null, here, adId: refId(f[O.ad]),
      makeGoodOf: String(f[O.makeGoodOf] || '') || null, pool: !own });
  }
  out.sort((a, b) => a.dueMonth.localeCompare(b.dueMonth) || a.name.localeCompare(b.name));
  const sp = await liveSponsors(run, new URL('https://x/sponsors?all=1&title=' + titleId + '&month=' + month));
  return { ok: true, publisher: sc.publisherId, title: titleId, edition: edition || null, plan, month,
    lastInMonth: !!plan && !laterIssues.length, laterIssues, renewSends: renewSends(run), obligations: out, sponsors: sp.sponsors, problems: sp.problems };
}
// POST /obligations/place { edition, title, assign:[{ id, ad? }], unassign:[id] } · login
async function place(run, b) {
  const C = run.cfg.collections, O = JOIN.ob;
  if (!/^[0-9a-f]{24}$/.test(b.edition || '')) throw httpErr(400, 'edition (NEWSLETTER id) is required.');
  if (!/^[0-9a-f]{24}$/.test(b.title || '')) throw httpErr(400, 'title (TITLES-ADMIN id) is required.');
  const ta = await run.getItem(C.titles, b.title); if (!ta) throw httpErr(404, 'TITLES-ADMIN row not found.');
  await scope(run, refId(fd(ta)[JOIN.ta.publisher]));
  const results = [];
  for (const id of (Array.isArray(b.unassign) ? b.unassign : [])) {
    try {
      if (!/^[0-9a-f]{24}$/.test(id || '')) throw httpErr(400, 'Malformed obligation id.');
      const o = await run.getItem(C.obligations, id); if (!o) throw httpErr(404, 'Obligation not found.');
      if (refId(fd(o)[O.edition]) !== b.edition) throw httpErr(409, String(fd(o).name || id) + ' is not placed in this issue.');
      results.push(Object.assign({ id, op: 'unassign' }, await assign(run, id, {}, false)));
    } catch (e) { results.push({ id, op: 'unassign', ok: false, error: (e && e.message) || String(e) }); }
  }
  for (const it of (Array.isArray(b.assign) ? b.assign : [])) {
    const id = it && it.id;
    try {
      if (!/^[0-9a-f]{24}$/.test(id || '')) throw httpErr(400, 'Malformed obligation id.');
      const body = { title: b.title, edition: b.edition }; if (/^[0-9a-f]{24}$/.test(it.ad || '')) body.ad = it.ad;
      const r = await assign(run, id, body, true);
      if (it.sent === true && r.ok) { const fr = await fulfilSent(run, id, b.edition); const un = (r.unconfirmed || []).concat(fr.unconfirmed || []); Object.assign(r, fr, { unconfirmed: un }); }   // v1.3.55
      results.push(Object.assign({ id, op: 'assign' }, r));
    } catch (e) { results.push({ id, op: 'assign', ok: false, error: (e && e.message) || String(e) }); }
  }
  results.forEach(r => { if (r.ok && r.unconfirmed && r.unconfirmed.length) { r.ok = false; r.error = 'Webflow did not echo: ' + r.unconfirmed.join(', '); } });
  return { ok: results.every(r => r.ok), edition: b.edition, results };
}

// v1.3.55 — a send assigned to an edition that has already gone out is Fulfilled at that edition's date (HC-P-SL1355-1)
async function fulfilSent(run, id, edition) {
  const C = run.cfg.collections, O = JOIN.ob;
  const nl = await run.getItem(C.newsletters, edition); if (!nl) throw httpErr(404, 'NEWSLETTER not found.');
  const pl = await run.getItem(C.plans, refId(fd(nl)[JOIN.nl.plan]));
  const date = pl && fd(pl)[JOIN.plan.date] ? dayOf(fd(pl)[JOIN.plan.date]) : '';
  if (!date) return { fulfilled: false, warning: 'The edition has no publication date, so the send stays Assigned.' };
  if (date > new Date().toISOString().slice(0, 10)) return { fulfilled: false, warning: 'This edition has not gone out yet, so the send stays Assigned.' };
  const fulId = await run.optId(C.obligations, O.status, STATUS.fulfilled), audience = Number(fd(nl)[JOIN.nl.volume]);
  const fields = { [O.status]: fulId, [O.fulfilledAt]: date + 'T12:00:00.000Z' }; if (audience > 0) fields[O.audience] = audience;
  const w = await run.patch(C.obligations, id, fields);
  return { status: STATUS.fulfilled, fulfilled: true, unconfirmed: (w.unconfirmed || []) };
}

// ── fulfil (Scenario 108, on publish) ────────────────────────
// { edition: <NEWSLETTER id> }  → every Assigned obligation on that edition.
async function fulfil(run, b) {
  const C = run.cfg.collections, O = JOIN.ob;
  if (!/^[0-9a-f]{24}$/.test(b.edition || '')) throw httpErr(400, 'edition (NEWSLETTER id) is required.');
  const nl = await run.getItem(C.newsletters, b.edition); if (!nl) throw httpErr(404, 'NEWSLETTER not found.');
  const audience = Number(fd(nl)[JOIN.nl.volume]);
  if (!(audience > 0)) run.warn('NEWSLETTER "' + fd(nl).name + '" has no send-volume; audience is left empty.');
  const asgId = await run.optId(C.obligations, O.status, STATUS.assigned), fulId = await run.optId(C.obligations, O.status, STATUS.fulfilled);
  const obs = (await run.listAll(C.obligations)).filter(o => refId(fd(o)[O.edition]) === b.edition && fd(o)[O.status] === asgId);
  const now = new Date().toISOString(), done = [];
  for (const o of obs) {
    const fields = { [O.status]: fulId, [O.fulfilledAt]: now }; if (audience > 0) fields[O.audience] = audience;
    const w = await run.patch(C.obligations, o.id, fields); done.push({ id: o.id, name: fd(o).name, unconfirmed: w.unconfirmed });
  }
  return { ok: true, edition: b.edition, audience: audience > 0 ? audience : null, fulfilled: done };
}

// ── the sweep ────────────────────────────────────────────────
// Missed: Open, and the due month's last edition has gone (HC-S-6), or
// due-by has passed. No creative is computed by noCreativeFlags and
// answered here for the log; the lists compute it live.
async function sweep(run) {
  const C = run.cfg.collections, O = JOIN.ob;
  const [obs, plans, tas, ads] = await Promise.all([run.listAll(C.obligations), run.listAll(C.plans), run.listAll(C.titles), run.listAll(C.ads)]);
  const today = new Date().toISOString().slice(0, 10), thisMonth = today.slice(0, 7);
  const openId = await run.optId(C.obligations, O.status, STATUS.open), missedId = await run.optId(C.obligations, O.status, STATUS.missed);
  const lastEdition = (taIds, month) => {                            // latest plan date in the month across these titles
    const ds = plans.filter(p => !p.isArchived && taIds.includes(refId(fd(p)[JOIN.plan.ta])) && ym(fd(p)[JOIN.plan.date]) === month)
      .map(p => String(fd(p)[JOIN.plan.date]).slice(0, 10)).sort();
    return ds.length ? ds[ds.length - 1] : null;
  };
  const taByPub = new Map(); tas.forEach(t => { const pub = refId(fd(t)[JOIN.ta.publisher]); if (!pub) return; if (!taByPub.has(pub)) taByPub.set(pub, []); taByPub.get(pub).push(t.id); });
  const missed = [];
  for (const o of obs) {
    const f = fd(o); if (o.isArchived || f[O.status] !== openId) continue;
    let gone = false;
    if (f[O.dueBy]) gone = String(f[O.dueBy]).slice(0, 10) < today;
    else {
      const month = String(f[O.dueMonth] || ''); if (!month) continue;
      if (month > thisMonth) continue;
      const taIds = refId(f[O.title]) ? [refId(f[O.title])] : (taByPub.get(refId(f[O.publisher])) || []);
      const last = lastEdition(taIds, month);
      gone = last ? last < today : (month < thisMonth);                 // HC-S-6 fallback: calendar month end
    }
    if (!gone) continue;
    const w = await run.patch(C.obligations, o.id, { [O.status]: missedId });
    missed.push({ id: o.id, name: f.name, unconfirmed: w.unconfirmed });
  }
  const flags = [], justMissed = new Set(missed.map(m => m.id));
  const stillOpen = obs.filter(o => !justMissed.has(o.id));
  for (const pub of taByPub.keys()) {
    const sc = { publisherId: pub, taIds: new Set(taByPub.get(pub)) };
    (await noCreativeFlags(run, sc, stillOpen, ads, plans)).forEach(id => flags.push(id));
  }
  const reviews = await expireReviews(run).catch(e => { run.warn('Review expiry failed: ' + e.message); return null; });   // v1.3.0
  return { ok: true, at: new Date().toISOString(), missed, noCreative: flags.length, reviews };
}
// Open obligations whose first eligible edition is within the title's
// no-creative-lead editions and whose customer has no live ADS row of the
// shape naming the title (pool: any of the publisher's titles).
async function noCreativeFlags(run, sc, obs, ads, plansIn) {
  const C = run.cfg.collections, O = JOIN.ob;
  const plans = plansIn || await run.listAll(C.plans);
  const tas = await run.listAll(C.titles);
  const today = new Date().toISOString().slice(0, 10);
  const adType = new Map(); for (const a of ads) { if (a.isDraft || a.isArchived) continue; adType.set(a.id, await run.optLabel(C.ads, JOIN.ad.type, fd(a)[JOIN.ad.type])); }
  const openId = await run.optId(C.obligations, O.status, STATUS.open);
  const flagged = new Set();
  for (const o of obs) {
    const f = fd(o); if (o.isArchived || f[O.status] !== openId || refId(f[O.publisher]) !== sc.publisherId) continue;
    const shape = await run.optLabel(C.obligations, O.shape, f[O.shape]);
    const want = SHAPE_AD_TYPE[shape]; if (!want) continue;           // articles are not ads
    const taIds = refId(f[O.title]) ? [refId(f[O.title])] : [...sc.taIds];
    const leadOf = id => { const t = tas.find(x => x.id === id); const n = Number(fd(t)[JOIN.ta.lead]); return Number.isInteger(n) && n > 0 ? n : (Number(run.cfg.noCreativeLeadDefault) || 2); };
    const month = String(f[O.dueMonth] || '');
    const soon = taIds.some(id => {
      const ahead = plans.filter(p => !p.isArchived && refId(fd(p)[JOIN.plan.ta]) === id && String(fd(p)[JOIN.plan.date]).slice(0, 10) >= today)
        .map(p => String(fd(p)[JOIN.plan.date]).slice(0, 10)).sort();
      const idx = ahead.findIndex(d => ym(d) >= month);
      return idx >= 0 && idx < leadOf(id);
    });
    if (!soon) continue;
    const has = ads.some(a => !a.isDraft && !a.isArchived && refId(fd(a)[JOIN.ad.customer]) === refId(f[O.customer]) &&
      adType.get(a.id) === want && refIds(fd(a)[JOIN.ad.titles]).some(t => taIds.includes(t)));
    if (!has) flagged.add(o.id);
  }
  return flagged;
}

// ════════════════════════════════════════════════════════════════
// v1.3.51 · THE JOB RECORD (Ad Maker Build S14)
// One row per job number in D1 (ix-content database, schema v1.13.0), and what sits beside it: links to what a job
// covers, the sheets sent, the answers, the client's brand kit additions, click targets, business profile and ideas.
// Ruled: claude/Ad-Maker-S14-Audit-v1_0.md and claude/Ad-Maker-S14-Job-Record-Spec-v1_0.md (Jeff, 7 Dec 2026).
// Staff only: every route needs an inbxify staff login. Nothing here writes to Webflow except the back-fill (requests
// the Allocator made are closed) and "use an existing ad" (the ad gains the title it is used for).
// ════════════════════════════════════════════════════════════════
const JOB = {                                                           // HC-P-AMS14-1 · the job record's words and lists
  kinds: ['new', 'rebuild', 'finished', 'text', 'proofset'],
  reasons: ['sold', 'request', 'hand'],                                 // none (null) = brought in by the back-fill, reason not recorded
  statuses: ['started', 'in_canva', 'saved', 'out', 'answered', 'authorized', 'approved', 'closed'],
  done: ['approved', 'closed'],                                         // a job in these is off the Task list
  linkKinds: ['obligation', 'request', 'print_ad', 'idea', 'review', 'job', 'ad'],
  sheetKinds: ['proofs', 'will_run', 'report'],
  answersStates: ['waiting', 'answered', 'authorized'],
  clickActions: ['form', 'page', 'call', 'email'],
  ideaStatuses: ['idea', 'proposed', 'picked', 'ran', 'skipped'],
  json: ['designs', 'proofs', 'brief', 'cta', 'parts'],
  patchable: ['status', 'closed_reason', 'kind', 'designs', 'proofs', 'brief', 'cta', 'parts', 'layout_template', 'replaces_ad_id', 'source', 'source_ref', 'source_at'],
  allocatorNote: /Made on the Allocator/i,                              // HC-P-AMS14-2 · the note ix-print-ads put on its requests (ix-print-ads taskNote)
  closedWords: { takeOff: 'Taken off the Task list', discard: 'Discarded', notForUs: 'Advertiser said not for us', withdrawn: 'Request withdrawn', ended: 'Ended · none approved' },   // v1.3.58: ended · HC-P-AMS15-2
  phase: { started: 'open', in_canva: 'open', saved: 'open', out: 'out', answered: 'out', authorized: 'out', approved: 'ended', closed: 'ended' },   // v1.3.58 · HC-P-AMS15-2
  obShape: { banner: 'banner', sidebar: 'sidebar', splash: 'splash', 'sponsor band': 'banner', 'list block': 'text' },
  codeShape: { BA: 'banner', SB: 'sidebar', SPL: 'splash', TXA: 'text' },
};
function jobStaff(run) { if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff work with ad jobs.'); }
function jid() { return crypto.randomUUID().replace(/-/g, '').slice(0, 24); }
function jparse(v, dflt) { if (v == null || v === '') return dflt; try { return JSON.parse(v); } catch (e) { return dflt; } }
function jobOut(r, links) {
  if (!r) return null;
  const o = Object.assign({}, r);
  JOB.json.forEach(k => { o[k] = jparse(r[k], k === 'designs' || k === 'proofs' ? [] : null); });
  if (links) o.links = links;
  o.phase = JOB.phase[r.status] || 'open'; o.summary = jobSummary(o.proofs);   // v1.3.58
  return o;
}
// v1.3.58 · what a job's proofs say, by letter (Ad Job Model §2)
function proofKey(p, i) { return (p.letter || String(i + 1)) + (p.round > 1 ? p.round : ''); }
function jobSummary(ps) {
  const out = { round: 1, waiting: [], approved: [], disapproved: [], changes: [], held: [], making: [] };
  (ps || []).forEach((p, i) => { if (!p) return; out.round = Math.max(out.round, +p.round || 1); const k = proofKey(p, i);
    if (p.state === 'hold' || p.state === 'idea') out.held.push(p.page ? 'page ' + p.page : k);
    else if (p.state === 'making') out.making.push(k);
    else if (p.state === 'earlier') { if (p.changes_at && !p.next_round) out.changes.push(k); }
    else if (p.verdict === 'approved') out.approved.push(k);
    else if (p.verdict === 'disapproved') out.disapproved.push(k + (p.not_picked ? ' (not picked)' : ''));
    else if (p.changes_at) out.changes.push(k);
    else out.waiting.push(k); });
  return out;
}
// v1.3.58 · one or more ads were adjudicated (or changes asked): every job holding them follows. Best effort.
async function jobVerdict(run, adIds, v) {   // v: { verdict?, changes?, note?, by, role }
  try {
    const ids = [...new Set((adIds || []).filter(x => /^[0-9a-f]{24}$/.test(x || '')))];
    if (!ids.length || !run.env.IX_DB) return 0;
    const db = jobDb(run), seen = new Set(), now = iso(), by = String(v.by || run.actor() || 'ix-sales').slice(0, 120); let n = 0;
    for (const id of ids) {
      const rs = await db.prepare('SELECT * FROM ad_jobs WHERE status NOT IN (\'approved\', \'closed\') AND proofs LIKE ?').bind('%' + id + '%').all();
      for (const j of (rs.results || [])) {
        if (seen.has(j.id)) continue;   // every named ad of this job is done in one write
        const ps = jparse(j.proofs, []); let hit = false;
        ps.forEach(p => { if (!p || !ids.includes(p.ad_id) || p.state === 'earlier' || p.state === 'idea') return; hit = true;
          if (v.verdict) Object.assign(p, { verdict: v.verdict, verdict_by: by, verdict_role: v.role || 'inbxify', on_behalf: (v.role || 'inbxify') !== 'client', verdict_at: now });
          if (v.changes) Object.assign(p, { changes_at: now, changes_note: String(v.note || '').slice(0, 500), verdict: null }); });
        if (!hit) continue;
        const notPicked = [];   // v1.3.59 · rule 10: one pick per round of a proof set
        if (v.verdict === 'approved') {
          const rounds = new Set(ps.filter(p => p && ids.includes(p.ad_id) && p.state === 'sent').map(p => +p.round || 1));
          ps.forEach(p => { if (!p || p.state !== 'sent' || !p.ad_id || ids.includes(p.ad_id) || p.verdict || p.changes_at || !rounds.has(+p.round || 1)) return;
            Object.assign(p, { verdict: 'disapproved', not_picked: true, verdict_by: by, verdict_role: v.role || 'inbxify', on_behalf: (v.role || 'inbxify') !== 'client', verdict_at: now }); notPicked.push(p.ad_id); });
        }
        seen.add(j.id);
        const st = jobSettle(ps, j.status);
        await db.prepare('UPDATE ad_jobs SET proofs = ?, status = ?, closed_reason = ?, updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ?')
          .bind(JSON.stringify(ps), st.status, st.closedReason || j.closed_reason || null, by, now, j.id).run();
        for (const adId of notPicked) await notApprove(run, adId, { publisher: j.publisher_id, shape: j.shape }).catch(e => run.warn('Not picked is recorded on ' + j.job_no + ', but its ad ' + adId + ' was not set Not approved: ' + ((e && e.message) || e)));   // v1.3.59
        n++;
      }
    }
    return n;
  } catch (e) { run.warn('The ad changed, but its job record did not follow: ' + ((e && e.message) || e)); return 0; }
}
function jobSettle(ps, status) {   // ended when every sent proof has a verdict; held pages are kept as ideas then
  const sent = ps.filter(p => p && p.state === 'sent'), making = ps.some(p => p && p.state === 'making');
  if (sent.length && !making && sent.every(p => p.verdict)) {
    ps.forEach(p => { if (p && p.state === 'hold') p.state = 'idea'; });
    return sent.some(p => p.verdict === 'approved') ? { status: 'approved' } : { status: 'closed', closedReason: JOB.closedWords.ended };
  }
  const answered = sent.some(p => p.verdict || p.changes_at);
  return { status: (status === 'out' || status === 'saved' || status === 'answered') && answered ? 'answered' : status };
}
async function jobRow(run, id) {
  if (!/^[0-9a-f]{24}$/.test(id || '')) throw httpErr(400, 'Malformed job id.');
  const r = await jobDb(run).prepare('SELECT * FROM ad_jobs WHERE id = ?').bind(id).first();
  if (!r) throw httpErr(404, 'No job ' + id + '.');
  run.allow(r.publisher_id);
  return r;
}
async function jobLinks(run, ids) {
  if (!ids.length) return new Map();
  const out = new Map(ids.map(i => [i, []]));
  for (let i = 0; i < ids.length; i += 80) {
    const part = ids.slice(i, i + 80);
    const rs = await jobDb(run).prepare('SELECT job_id, kind, ref_id, created_at FROM ad_job_links WHERE job_id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all();
    (rs.results || []).forEach(l => out.get(l.job_id).push({ kind: l.kind, ref: l.ref_id, at: l.created_at }));
  }
  return out;
}
async function custCheck(run, sc, customer) {
  if (!/^[0-9a-f]{24}$/.test(customer || '')) throw httpErr(400, 'Missing or malformed customer.');
  const ids = await customerIds(run, sc);
  if (!ids.has(customer)) throw httpErr(403, 'That customer is not this publisher’s.');
}

// ── the one duplicate check (Audit, Decision 5) ──
async function jobOpenFor(run, publisherId, customer, shape) {
  return jobDb(run).prepare('SELECT * FROM ad_jobs WHERE publisher_id = ? AND customer_id = ? AND shape = ? AND status NOT IN (\'approved\', \'closed\') ORDER BY created_at DESC LIMIT 1')
    .bind(publisherId, customer, shape).first();
}
async function jobFind(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), db = jobDb(run);
  let r = null;
  if (b.jobNo) r = await db.prepare('SELECT * FROM ad_jobs WHERE publisher_id = ? AND job_no = ?').bind(sc.publisherId, String(b.jobNo)).first();
  else if (b.customer && b.shape) r = await jobOpenFor(run, sc.publisherId, String(b.customer), String(b.shape));
  else throw httpErr(400, 'Give jobNo, or customer and shape.');
  const links = r ? (await jobLinks(run, [r.id])).get(r.id) : null;
  return { ok: true, job: jobOut(r, links) };
}

// ── start a job: every way in comes through here ──
async function jobStart(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), db = jobDb(run);
  const customer = String(b.customer || ''), shape = String(b.shape || '');
  if (!JOB_CODES[shape]) throw httpErr(400, 'shape must be banner, sidebar, splash or text.');
  await custCheck(run, sc, customer);
  const reason = b.reason == null ? null : String(b.reason);
  if (reason !== null && !JOB.reasons.includes(reason)) throw httpErr(400, 'reason must be sold, request or hand.');
  const kind = String(b.kind || (shape === 'text' ? 'text' : 'new'));
  if (!JOB.kinds.includes(kind)) throw httpErr(400, 'kind must be one of ' + JOB.kinds.join(', ') + '.');
  const links = (Array.isArray(b.links) ? b.links : []).filter(l => l && JOB.linkKinds.includes(l.kind) && l.ref).slice(0, 60);
  const open = await jobOpenFor(run, sc.publisherId, customer, shape);
  if (open && !b.newAnyway) {                                           // one job per client and shape: hand back the one there is
    for (const l of links) await db.prepare('INSERT OR IGNORE INTO ad_job_links (job_id, kind, ref_id, created_at) VALUES (?, ?, ?, ?)').bind(open.id, l.kind, String(l.ref), iso()).run();
    return { ok: true, existing: true, job: jobOut(open, (await jobLinks(run, [open.id])).get(open.id)) };
  }
  let jobNo = String(b.jobNo || '');
  if (jobNo) {                                                          // an existing number (a rebuild keeps its number)
    if (!JOB_NEW.test(jobNo + ' · ')) throw httpErr(400, 'jobNo must look like BA-012.');
    const taken = await db.prepare('SELECT id FROM ad_jobs WHERE publisher_id = ? AND job_no = ? AND status NOT IN (\'approved\', \'closed\')').bind(sc.publisherId, jobNo).first();
    if (taken) throw httpErr(409, jobNo + ' already has an open job.');
  } else jobNo = (await jobNumber(run, { publisher: sc.publisherId, shape })).jobNo;
  let brief = b.brief || null;
  if (b.briefFrom) {                                                    // a sidebar started from its banner's brief (Spec, Part 4 question 2)
    const src = await jobRow(run, String(b.briefFrom));
    if (src.customer_id !== customer) throw httpErr(400, 'briefFrom must be a job of the same customer.');
    brief = jparse(src.brief, null); links.push({ kind: 'job', ref: src.id });
  }
  const now = iso(), id = jid();
  await db.prepare('INSERT INTO ad_jobs (id, publisher_id, title_admin_id, customer_id, job_no, shape, kind, reason, status, source, source_ref, source_at, replaces_ad_id, designs, proofs, brief, cta, parts, created_by, created_at, updated_by, updated_at, version) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)')
    .bind(id, sc.publisherId, b.titleAdmin || null, customer, jobNo, shape, kind, reason, 'started', b.source || null, b.sourceRef || null, b.source ? now : null, b.replacesAdId || null,
      '[]', '[]', brief ? JSON.stringify(brief) : null, b.cta ? JSON.stringify(b.cta) : null, b.parts ? JSON.stringify(b.parts) : null, run.actor(), now, run.actor(), now).run();
  for (const l of links) await db.prepare('INSERT OR IGNORE INTO ad_job_links (job_id, kind, ref_id, created_at) VALUES (?, ?, ?, ?)').bind(id, l.kind, String(l.ref), now).run();
  const r = await db.prepare('SELECT * FROM ad_jobs WHERE id = ?').bind(id).first();
  return { ok: true, existing: false, job: jobOut(r, (await jobLinks(run, [id])).get(id)) };
}
async function jobGet(run, id) { jobStaff(run); const r = await jobRow(run, id); return { ok: true, job: jobOut(r, (await jobLinks(run, [id])).get(id)) }; }
async function jobPatch(run, id, b) {
  jobStaff(run); b = b || {};
  const r = await jobRow(run, id), sets = [], vals = [];
  if (JOB.phase[r.status] === 'ended') throw httpErr(409, r.job_no + ' has ended, so it is never changed. Start a new job from it.');   // v1.3.58
  if (!Number.isInteger(b.version)) throw httpErr(400, 'version is required (the version you read), so two saves never overwrite each other.');
  for (const k of JOB.patchable) {
    if (!(k in b)) continue;
    let v = b[k];
    if (k === 'status' && !JOB.statuses.includes(v)) throw httpErr(400, 'status must be one of ' + JOB.statuses.join(', ') + '.');
    if (k === 'kind' && !JOB.kinds.includes(v)) throw httpErr(400, 'kind must be one of ' + JOB.kinds.join(', ') + '.');
    if (JOB.json.includes(k)) v = v == null ? null : JSON.stringify(v);
    if (k === 'source') { sets.push('source_at = ?'); vals.push(iso()); }
    sets.push(k + ' = ?'); vals.push(v == null ? null : v);
  }
  if (!sets.length) return { ok: true, job: jobOut(r), unchanged: true };
  sets.push('updated_by = ?', 'updated_at = ?', 'version = version + 1'); vals.push(run.actor(), iso());
  const w = await jobDb(run).prepare('UPDATE ad_jobs SET ' + sets.join(', ') + ' WHERE id = ? AND version = ?').bind(...vals, id, b.version).run();
  if (!w.meta || !w.meta.changes) throw httpErr(409, 'Someone saved ' + r.job_no + ' since you read it. Read it again, then save.');
  return jobGet(run, id);
}
async function jobLink(run, id, b) {
  jobStaff(run); b = b || {};
  await jobRow(run, id);
  if (!JOB.linkKinds.includes(b.kind) || !b.ref) throw httpErr(400, 'kind must be one of ' + JOB.linkKinds.join(', ') + ', with ref.');
  const db = jobDb(run);
  if (b.remove) await db.prepare('DELETE FROM ad_job_links WHERE job_id = ? AND kind = ? AND ref_id = ?').bind(id, b.kind, String(b.ref)).run();
  else await db.prepare('INSERT OR IGNORE INTO ad_job_links (job_id, kind, ref_id, created_at) VALUES (?, ?, ?, ?)').bind(id, b.kind, String(b.ref), iso()).run();
  return jobGet(run, id);
}

// ── v1.3.58 · adjudicate one proof (staff, on the client's behalf); the ADS row follows through decide / Not approved ──
async function jobVerdictPost(run, id, b) {
  jobStaff(run); b = b || {};
  const r = await jobRow(run, id), verdict = String(b.verdict || '');
  const ids = [...new Set((Array.isArray(b.proofs) ? b.proofs : [b.proof]).map(x => String(x || '')).filter(Boolean))];   // v1.3.62: one or several
  if (JOB.phase[r.status] === 'ended') throw httpErr(409, r.job_no + ' has ended.');
  if (verdict !== 'approved' && verdict !== 'disapproved') throw httpErr(400, 'verdict must be approved or disapproved.');
  if (!ids.length) throw httpErr(400, 'Name the proof (proof: adId) or proofs (proofs: [adId…]).');
  const sent = jparse(r.proofs, []).filter(x => x && x.state === 'sent').map(x => x.ad_id);
  const bad = ids.filter(x => !sent.includes(x));
  if (bad.length) throw httpErr(400, (bad.length === 1 ? 'That ad is' : bad.length + ' ads are') + ' not a sent proof of ' + r.job_no + ' (an earlier round or a held page has no verdict).');
  const pub = { publisher: r.publisher_id, shape: r.shape }, who = { by: run.actor(), role: 'inbxify' };
  await jobVerdict(run, ids, Object.assign({ verdict }, who));   // all named at once: none is "the rest of the round"
  if (verdict === 'disapproved') { for (const adId of ids) await notApprove(run, adId, pub); return jobGet(run, id); }
  const S = ADS_TAB.shapes[r.shape], apMap = await run.optMap(run.cfg.collections.ads, S.approval);
  for (let i = 0; i < ids.length; i++) {
    const adId = ids[i], X = await adContext(run, adId, r.publisher_id);
    const approved = keyOf(apMap.get(fd(X.ad)[S.approval]) || '') === keyOf(ADS_TAB.approval.approved), live = refId(fd(X.custRow)[S.pointer]) === adId;
    const cur = !!b.makeCurrent && i === 0;
    if (!approved) await decide(run, adId, Object.assign({ action: cur ? 'approve-current' : 'approve-hold', as: 'inbxify' }, pub));
    else if (cur && !live) await decide(run, adId, Object.assign({ action: 'make-current', as: 'inbxify' }, pub));
  }
  return jobGet(run, id);
}
// ── v1.3.58 · changes asked → the next round in the same job; earlier rounds are kept, read-only ──
async function jobRoundPost(run, id, b) {
  jobStaff(run); b = b || {};
  const r = await jobRow(run, id);
  if (JOB.phase[r.status] === 'ended') throw httpErr(409, r.job_no + ' has ended. Start a new job from it.');
  if (!Number.isInteger(b.version)) throw httpErr(400, 'version is required (the version you read).');
  const want = new Set((Array.isArray(b.proofs) ? b.proofs : []).map(String)), ps = jparse(r.proofs, []);
  const pick = ps.filter(p => p && p.state === 'sent' && want.has(p.ad_id) && p.verdict !== 'approved');
  if (!pick.length) throw httpErr(400, 'Name the sent proofs that need changes (an approved proof never changes).');
  const round = Math.max(1, ...ps.map(p => +((p && p.round) || 1))) + 1, now = iso();
  pick.forEach(p => { p.round = +p.round || 1; p.state = 'earlier'; p.next_round = round; if (!p.changes_at) p.changes_at = now;
    ps.push({ letter: p.letter || '', ad_id: null, state: 'making', page: p.page || 0, round, from_ad: p.ad_id }); });
  const w = await jobDb(run).prepare('UPDATE ad_jobs SET proofs = ?, status = \'in_canva\', updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ? AND version = ?')
    .bind(JSON.stringify(ps), run.actor(), now, id, b.version).run();
  if (!w.meta || !w.meta.changes) throw httpErr(409, 'Someone saved ' + r.job_no + ' since you read it. Read it again, then save.');
  return jobGet(run, id);
}

// ── v1.3.52 · a client's jobs (the client page's Proofs tab) ──
async function jobsList(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), cust = (url.searchParams.get('customer') || '').trim();
  await custCheck(run, sc, cust);
  const open = url.searchParams.get('open') === '1';
  const rs = await jobDb(run).prepare('SELECT * FROM ad_jobs WHERE publisher_id = ? AND customer_id = ?' + (open ? ' AND status NOT IN (\'approved\', \'closed\')' : '') + ' ORDER BY created_at DESC LIMIT 200').bind(sc.publisherId, cust).all();
  const rows = rs.results || [], links = await jobLinks(run, rows.map(r => r.id));
  return { ok: true, jobs: rows.map(r => jobOut(r, links.get(r.id))) };
}
// ── v1.3.52 · a job's status follows its ads (Audit D9, F4). Best effort: never fails the ad's own change. ──
async function jobSyncAds(run, adIds, status) {
  try {
    if (!JOB.statuses.includes(status)) return 0;
    const ids = [...new Set((adIds || []).filter(x => /^[0-9a-f]{24}$/.test(x || '')))];
    if (!ids.length || !run.env.IX_DB) return 0;
    const db = jobDb(run), seen = new Set(); let n = 0;
    for (const id of ids) {
      const rs = await db.prepare('SELECT id, proofs FROM ad_jobs WHERE status NOT IN (\'approved\', \'closed\') AND proofs LIKE ?').bind('%' + id + '%').all();   // v1.3.58: an ended job never moves
      for (const j of (rs.results || [])) {
        if (seen.has(j.id) || !jparse(j.proofs, []).some(p => p && p.ad_id === id)) continue;
        seen.add(j.id);
        await db.prepare('UPDATE ad_jobs SET status = ?, updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ? AND status NOT IN (\'approved\', \'closed\')').bind(status, run.actor() || 'ix-sales', iso(), j.id).run();
        n++;
      }
    }
    return n;
  } catch (e) { run.warn('The ad changed, but its job record did not follow: ' + ((e && e.message) || e)); return 0; }
}

// ── the Task list (Audit, Decision 2): work waiting to start, and open jobs ──
async function tasksList(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), db = jobDb(run), C = run.cfg.collections;
  const title = (url.searchParams.get('title') || '').trim();
  const [jobsRs, custs] = await Promise.all([
    db.prepare('SELECT * FROM ad_jobs WHERE publisher_id = ? AND status NOT IN (\'approved\', \'closed\') ORDER BY created_at DESC').bind(sc.publisherId).all(),
    run.listAll(C.customers)]);
  const custName = new Map(custs.map(c => [c.id, String(fd(c).name || '').trim()]));
  const jobs = jobsRs.results || [], links = await jobLinks(run, jobs.map(j => j.id));
  const covered = { obligation: new Set(), request: new Set() };
  links.forEach(ls => ls.forEach(l => { if (covered[l.kind]) covered[l.kind].add(l.ref); }));
  const obUrl = new URL('https://x/obligations'); obUrl.searchParams.set('publisher', sc.publisherId); obUrl.searchParams.set('status', 'Open'); if (title) obUrl.searchParams.set('title', title);
  const rqUrl = new URL('https://x/ads/requests'); rqUrl.searchParams.set('publisher', sc.publisherId);
  const [obs, rqs] = await Promise.all([listObligations(run, obUrl), listRequests(run, rqUrl)]);
  const sold = new Map();
  (obs.obligations || []).filter(o => o.noCreative && !covered.obligation.has(o.id)).forEach(o => {
    const shape = JOB.obShape[String(o.shape || '').toLowerCase()]; if (!shape || !o.customerId) return;
    const k = o.customerId + '|' + shape, cur = sold.get(k);
    if (!cur) sold.set(k, { type: 'sold', key: 'sold|' + k, customerId: o.customerId, customer: custName.get(o.customerId) || o.customer || '', shape, due: o.dueMonth || '', count: 1, obligationIds: [o.id] });
    else { cur.count++; cur.obligationIds.push(o.id); if (o.dueMonth && (!cur.due || o.dueMonth < cur.due)) cur.due = o.dueMonth; }
  });
  const reqs = (rqs.requests || []).filter(r => !covered.request.has(r.id) && !JOB.allocatorNote.test(r.note || ''))
    .map(r => ({ type: 'request', key: 'request|' + r.id, requestId: r.id, customerId: r.customerId, customer: custName.get(r.customerId) || r.customer || '', shape: r.shape, note: r.note, askedAt: r.askedAt, wantedBy: r.wantedBy, files: r.files }));
  // v1.3.53 · sold with nothing running, and a bundle's missing partner (Audit Decision 2), from the Advertisers board's own answer
  const openJob = new Set(jobs.map(j => j.customer_id + '|' + j.shape)), reqKey = new Set((rqs.requests || []).map(r => r.customerId + '|' + r.shape));
  const inPlay = ['needs', 'answered', 'back', 'adv', 'unsent'];
  let board = null; try { const bu = new URL('https://x/ads/board'); bu.searchParams.set('publisher', sc.publisherId); board = await adsTab(run, bu); } catch (e) { run.warn('Task list: the Advertisers board could not be read, so sold gaps are left out: ' + ((e && e.message) || e)); }
  if (board) {
    const pairs = []; Object.keys(board.bundles || {}).forEach(t => (board.bundles[t] || []).forEach(pr => { if (!pairs.some(x => x[0] === pr[0] && x[1] === pr[1])) pairs.push(pr); }));
    (board.customers || []).forEach(c => {
      const free = sh => { const x = c.shapes[sh] || {}; const k = c.id + '|' + sh;
        return !x.current && !openJob.has(k) && !reqKey.has(k) && !sold.has(k) && !(x.versions || []).some(v => inPlay.includes(v.state)); };
      Object.keys(c.shapes || {}).forEach(sh => { const k = c.id + '|' + sh;
        if (!SHAPE_KEYS.includes(sh) || !(c.shapes[sh] || {}).sold || !free(sh)) return;
        sold.set(k, { type: 'sold', key: 'sold|' + k, customerId: c.id, customer: custName.get(c.id) || c.name, shape: sh, due: '', count: 0, obligationIds: [] }); });
      pairs.forEach(([from, to]) => { const k = c.id + '|' + to;
        if (!SHAPE_KEYS.includes(to) || !(c.shapes[from] || {}).current || !free(to)) return;
        sold.set(k, { type: 'sold', key: 'sold|' + k, customerId: c.id, customer: custName.get(c.id) || c.name, shape: to, due: '', count: 0, obligationIds: [], pair: from, pairAd: c.shapes[from].current }); });
    });
  }
  const waiting = [...sold.values(), ...reqs];
  const jobRows = jobs.map(j => Object.assign(jobOut(j, links.get(j.id)), { customer: custName.get(j.customer_id) || '' }));
  return { ok: true, publisher: sc.publisherId, waiting, jobs: jobRows };
}
// ── Task list actions, for one row or many (Select mode) ──
async function tasksAction(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), action = String(b.action || ''), items = Array.isArray(b.items) ? b.items.slice(0, 100) : [];
  if (!items.length) throw httpErr(400, 'Pick at least one row.');
  const done = [], failed = [];
  for (const it of items) {
    try {
      if (action === 'take-off' || action === 'discard') {
        if (it.type !== 'job') throw httpErr(400, 'Only a job can be ' + (action === 'discard' ? 'discarded.' : 'taken off the Task list here.'));
        const r = await jobRow(run, it.id);
        await jobDb(run).prepare('UPDATE ad_jobs SET status = \'closed\', closed_reason = ?, updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ?')
          .bind(action === 'discard' ? JOB.closedWords.discard : JOB.closedWords.takeOff, run.actor(), iso(), r.id).run();
        done.push({ key: it.key || it.id, jobNo: r.job_no });
      } else if (action === 'close-request') {
        if (it.type !== 'request') throw httpErr(400, 'Only a publisher request can be closed.');
        await doneRequest(run, it.id, {}); done.push({ key: it.key || it.id });
      } else if (action === 'use-ad') {
        const adId = String(b.adId || it.adId || '');
        if (it.type === 'request') { await doneRequest(run, it.id, { adIds: [adId] }); done.push({ key: it.key || it.id, adId }); }
        else if (it.type === 'sold') done.push(Object.assign({ key: it.key }, await useAdForSold(run, sc, adId, it)));
        else throw httpErr(400, 'Use an existing ad works on a waiting row.');
      } else throw httpErr(400, 'action must be take-off, discard, close-request or use-ad.');
    } catch (e) { failed.push({ key: it.key || it.id, error: (e && e.message) || String(e) }); }
  }
  return { ok: !failed.length, done, failed };
}
async function useAdForSold(run, sc, adId, it) {                        // the ad gains the titles of the sold sends; Ad Maker then makes it current
  if (!/^[0-9a-f]{24}$/.test(adId)) throw httpErr(400, 'Pick the ad to use.');
  const C = run.cfg.collections, A = JOIN.ad, O = JOIN.ob;
  const ad = await run.getItem(C.ads, adId); if (!ad) throw httpErr(404, 'No ADS row ' + adId + '.');
  if (refId(fd(ad)[A.customer]) !== it.customerId) throw httpErr(400, 'That ad belongs to another client.');
  const obIds = (it.obligationIds || []).filter(x => /^[0-9a-f]{24}$/.test(x)).slice(0, 60);
  const obs = await Promise.all(obIds.map(id => run.getItem(C.obligations, id)));
  const want = new Set(obs.filter(Boolean).map(o => refId(fd(o)[O.title])).filter(t => t && sc.taIds.has(t)));
  const have = new Set(refIds(fd(ad)[A.titles])), add = [...want].filter(t => !have.has(t));
  if (add.length) {
    await run.wf('/collections/' + C.ads + '/items', { method: 'PATCH', body: { items: [{ id: adId, fieldData: { [A.titles]: [...have, ...add] } }] } });
    if (!ad.isDraft) await run.publish(C.ads, [adId]);
  }
  return { adId, titlesAdded: add.length, makeCurrent: true };
}

// ── sheets (the client's History tab, the job's "Sheets on this job") ──
async function sheetsList(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), q = k => (url.searchParams.get(k) || '').trim();
  let sql = 'SELECT * FROM ad_sheets WHERE publisher_id = ?', vals = [sc.publisherId];
  if (q('customer')) { sql += ' AND customer_id = ?'; vals.push(q('customer')); }
  if (q('job')) { sql += ' AND job_id = ?'; vals.push(q('job')); }
  const rs = await jobDb(run).prepare(sql + ' ORDER BY COALESCE(sent_at, created_at) DESC').bind(...vals).all();
  return { ok: true, sheets: (rs.results || []).map(s => Object.assign({}, s, { custom: jparse(s.custom, null) })) };
}
async function sheetAdd(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), db = jobDb(run);
  await custCheck(run, sc, String(b.customer || ''));
  if (!JOB.sheetKinds.includes(b.kind)) throw httpErr(400, 'kind must be proofs, will_run or report.');
  if (!/^https:\/\//.test(b.pdfUrl || '')) throw httpErr(400, 'pdfUrl must be an https link to the PDF (stored with the client’s files).');
  let job = null;
  if (b.job) { job = await jobRow(run, String(b.job)); if (job.customer_id !== b.customer) throw httpErr(400, 'That job is another client’s.'); }
  const id = jid(), now = iso(), version = String(b.version || 'v1.0');
  if (job) await db.prepare('UPDATE ad_sheets SET replaced_by = ? WHERE job_id = ? AND kind = ? AND replaced_by IS NULL').bind(id, job.id, b.kind).run();
  await db.prepare('INSERT INTO ad_sheets (id, publisher_id, customer_id, job_id, kind, version, period, pdf_url, thumb_url, sent_at, sent_to, answers, custom, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, sc.publisherId, b.customer, job ? job.id : null, b.kind, version, b.period || null, b.pdfUrl, b.thumbUrl || null, b.sentAt || null, b.sentTo || null,
      JOB.answersStates.includes(b.answers) ? b.answers : (b.kind === 'report' ? null : 'waiting'), b.custom ? JSON.stringify(b.custom) : null, run.actor(), now).run();
  return { ok: true, sheet: await db.prepare('SELECT * FROM ad_sheets WHERE id = ?').bind(id).first() };
}
async function sheetPatch(run, id, b) {
  jobStaff(run); b = b || {};
  const db = jobDb(run), s = await db.prepare('SELECT * FROM ad_sheets WHERE id = ?').bind(id).first();
  if (!s) throw httpErr(404, 'No sheet ' + id + '.'); run.allow(s.publisher_id);
  const sets = [], vals = [];
  if ('answers' in b) { if (!JOB.answersStates.includes(b.answers)) throw httpErr(400, 'answers must be waiting, answered or authorized.'); sets.push('answers = ?'); vals.push(b.answers); }
  ['sentAt:sent_at', 'sentTo:sent_to', 'thumbUrl:thumb_url'].forEach(p => { const [k, col] = p.split(':'); if (k in b) { sets.push(col + ' = ?'); vals.push(b[k] || null); } });
  if (!sets.length) return { ok: true, sheet: s, unchanged: true };
  await db.prepare('UPDATE ad_sheets SET ' + sets.join(', ') + ' WHERE id = ?').bind(...vals, id).run();
  return { ok: true, sheet: await db.prepare('SELECT * FROM ad_sheets WHERE id = ?').bind(id).first() };
}
// v1.3.64 · delete a performance report from History, and its files
async function sheetDelete(run, id) {
  jobStaff(run);
  const db = jobDb(run), s = await db.prepare('SELECT * FROM ad_sheets WHERE id = ?').bind(id).first();
  if (!s) throw httpErr(404, 'No sheet ' + id + '.'); run.allow(s.publisher_id);
  if (s.kind !== 'report') throw httpErr(400, 'Only a performance report can be deleted here; ad proofs and What will run sheets are the job\u2019s record.');
  await db.prepare('DELETE FROM ad_sheets WHERE id = ?').bind(id).run();
  const kept = [], pub = run.env.UPLOADCARE_PUB_KEY, sec = run.env.UPLOADCARE_SECRET_KEY;
  const ids = [s.pdf_url, s.thumb_url].map(u => (String(u || '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i) || [])[0]).filter(Boolean);
  let files = 0;
  if (ids.length && !(pub && sec)) kept.push('The PDF is still on Uploadcare: UPLOADCARE_SECRET_KEY is not set on ix-sales.');
  else for (const f of ids) {
    try {
      const res = await fetch(UC_API.base + '/files/' + f + '/storage/', { method: 'DELETE', headers: { Accept: UC_API.accept, Authorization: 'Uploadcare.Simple ' + pub + ':' + sec } });
      if (res.ok || res.status === 404) files++; else kept.push('File ' + f + ' is still on Uploadcare (Uploadcare answered ' + res.status + ').');
    } catch (e) { kept.push('File ' + f + ' is still on Uploadcare (' + ((e && e.message) || e) + ').'); }
  }
  return { ok: true, deleted: id, files, kept };
}
// ── answers (the answers page is S15; staff can enter them now, e.g. from Doug's email) ──
async function answerAdd(run, b) {
  jobStaff(run); b = b || {};
  const db = jobDb(run), s = await db.prepare('SELECT * FROM ad_sheets WHERE id = ?').bind(String(b.sheet || '')).first();
  if (!s) throw httpErr(404, 'No sheet ' + b.sheet + '.'); run.allow(s.publisher_id);
  const id = jid(), now = iso();
  await db.prepare('INSERT INTO ad_answers (id, sheet_id, job_id, entered_by, entered_for, proofs, click, assumptions, ideas, received_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, s.id, s.job_id, run.actor(), String(b.enteredFor || 'advertiser').slice(0, 120), JSON.stringify(b.proofs || null), JSON.stringify(b.click || null), JSON.stringify(b.assumptions || null), JSON.stringify(b.ideas || null), now).run();
  await db.prepare('UPDATE ad_sheets SET answers = \'answered\' WHERE id = ? AND answers = \'waiting\'').bind(s.id).run();
  if (s.job_id) await db.prepare('UPDATE ad_jobs SET status = \'answered\', updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ? AND status IN (\'out\', \'saved\')').bind(run.actor(), now, s.job_id).run();
  return { ok: true, id };
}
async function answerAuthorize(run, id, b) {
  jobStaff(run); b = b || {};
  const db = jobDb(run), a = await db.prepare('SELECT a.*, s.publisher_id FROM ad_answers a JOIN ad_sheets s ON s.id = a.sheet_id WHERE a.id = ?').bind(id).first();
  if (!a) throw httpErr(404, 'No answer ' + id + '.'); run.allow(a.publisher_id);
  const now = iso();
  await db.prepare('UPDATE ad_answers SET authorized_by = ?, authorized_at = ?, changed_on_authorize = ? WHERE id = ?').bind(String(b.by || run.actor()).slice(0, 120), now, b.changes ? JSON.stringify(b.changes) : null, id).run();
  await db.prepare('UPDATE ad_sheets SET answers = \'authorized\' WHERE id = ?').bind(a.sheet_id).run();
  if (a.job_id) await db.prepare('UPDATE ad_jobs SET status = \'authorized\', updated_by = ?, updated_at = ?, version = version + 1 WHERE id = ? AND status = \'answered\'').bind(run.actor(), now, a.job_id).run();
  return { ok: true };
}

// ── the client's brand kit (Audit, Decision 8): what CUSTOMERS holds, plus the area line and click targets ──
async function kitGet(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), cust = String(url.searchParams.get('customer') || '');
  await custCheck(run, sc, cust);
  const db = jobDb(run), row = await run.getItem(run.cfg.collections.customers, cust);
  const brand = brandOf(fd(row));
  const [k, ts] = await Promise.all([db.prepare('SELECT * FROM client_kit WHERE customer_id = ?').bind(cust).first(),
    db.prepare('SELECT * FROM client_click_targets WHERE customer_id = ? ORDER BY created_at').bind(cust).all()]);
  const targets = ts.results || [];
  const kit = Object.assign({}, brand, { areaLine: (k && k.area_line) || '', clickTargets: targets });
  const missing = [];                                                   // the brief flags these (ruling 25)
  if (!kit.logo) missing.push('logo'); if (!kit.logoLight) missing.push('logoLight'); if (!kit.phone) missing.push('phone'); if (!kit.website) missing.push('website');
  if (!kit.main) missing.push('colours'); if (!kit.fontHead || !kit.fontBody) missing.push('fonts'); if (!targets.length) missing.push('clickTargets');
  return { ok: true, customer: cust, name: String(fd(row).name || ''), kit, missing };
}
async function kitSet(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), cust = String(b.customer || ''); await custCheck(run, sc, cust);
  const db = jobDb(run), now = iso();
  if ('areaLine' in b) await db.prepare('INSERT INTO client_kit (customer_id, publisher_id, area_line, updated_by, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (customer_id) DO UPDATE SET area_line = excluded.area_line, updated_by = excluded.updated_by, updated_at = excluded.updated_at')
    .bind(cust, sc.publisherId, String(b.areaLine || '').trim().slice(0, 80), run.actor(), now).run();
  for (const t of (Array.isArray(b.clickTargets) ? b.clickTargets : []).slice(0, 20)) {
    if (t.remove && t.id) { await db.prepare('DELETE FROM client_click_targets WHERE id = ? AND customer_id = ?').bind(t.id, cust).run(); continue; }
    if (!JOB.clickActions.includes(t.action)) throw httpErr(400, 'A click target’s action must be form, page, call or email.');
    const target = String(t.target || '').trim(); if (!target) throw httpErr(400, 'A click target needs its address, phone or email.');
    const conf = t.confirmed ? [t.confirmedAt || now, String(t.confirmedBy || run.actor()).slice(0, 120)] : [null, null];
    if (t.id) await db.prepare('UPDATE client_click_targets SET action = ?, target = ?, label = ?, picture_url = ?, confirmed_at = ?, confirmed_by = ?, source = COALESCE(?, source) WHERE id = ? AND customer_id = ?')
      .bind(t.action, target, t.label || null, t.pictureUrl || null, conf[0], conf[1], t.source || null, t.id, cust).run();
    else await db.prepare('INSERT INTO client_click_targets (id, customer_id, publisher_id, action, target, label, picture_url, confirmed_at, confirmed_by, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(jid(), cust, sc.publisherId, t.action, target, t.label || null, t.pictureUrl || null, conf[0], conf[1], t.source || 'hand', now).run();
  }
  return kitGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cust));
}
// ── "Tell us about your business" (ruling 27): one answer per question; the questions are a Quill list ──
async function profileGet(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), cust = String(url.searchParams.get('customer') || ''); await custCheck(run, sc, cust);
  const rs = await jobDb(run).prepare('SELECT question, answer, given_by, given_at, source FROM client_profile WHERE customer_id = ? ORDER BY question').bind(cust).all();
  return { ok: true, answers: rs.results || [] };
}
async function profileSet(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), cust = String(b.customer || ''); await custCheck(run, sc, cust);
  const db = jobDb(run), now = iso();
  for (const a of (Array.isArray(b.answers) ? b.answers : []).slice(0, 40)) {
    const q = String(a.question || '').trim().slice(0, 60); if (!q) continue;
    await db.prepare('INSERT INTO client_profile (customer_id, question, answer, given_by, given_at, source) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (customer_id, question) DO UPDATE SET answer = excluded.answer, given_by = excluded.given_by, given_at = excluded.given_at, source = excluded.source')
      .bind(cust, q, String(a.answer || '').slice(0, 4000), String(a.givenBy || run.actor()).slice(0, 120), a.givenAt || now, String(a.source || 'hand').slice(0, 40)).run();
  }
  return profileGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cust));
}
// ── ideas (ruling 26): client ideas and the seasonal library, one table ──
async function ideasList(run, url) {
  jobStaff(run);
  const sc = await scope(run, url.searchParams.get('publisher')), cust = (url.searchParams.get('customer') || '').trim(), cat = (url.searchParams.get('category') || '').trim();
  let sql = 'SELECT * FROM ad_ideas WHERE (publisher_id = ? OR publisher_id IS NULL)', vals = [sc.publisherId];
  if (cust) { sql += ' AND customer_id = ?'; vals.push(cust); }
  if (cat) { sql += ' AND customer_id IS NULL AND category = ?'; vals.push(cat); }
  const rs = await jobDb(run).prepare(sql + ' ORDER BY month, created_at').bind(...vals).all();
  return { ok: true, ideas: (rs.results || []).map(i => Object.assign({}, i, { results: jparse(i.results, null), reaction: jparse(i.reaction, null) })) };
}
async function ideasAdd(run, b) {                                       // one idea, or many (rows) for an import
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), db = jobDb(run), now = iso();
  const rows = (Array.isArray(b.rows) ? b.rows : [b]).slice(0, 200), out = [];
  for (const r of rows) {
    if (r.customer) await custCheck(run, sc, String(r.customer));
    if (!r.customer && !r.category) throw httpErr(400, 'An idea needs a customer, or a category for the seasonal library.');
    if (!String(r.headline || r.theme || '').trim()) throw httpErr(400, 'An idea needs a headline or a theme.');
    const st = r.status || 'idea'; if (!JOB.ideaStatuses.includes(st)) throw httpErr(400, 'status must be one of ' + JOB.ideaStatuses.join(', ') + '.');
    const id = jid();
    await db.prepare('INSERT INTO ad_ideas (id, publisher_id, customer_id, category, month, theme, headline, line, offer, source, source_ref, status, job_id, results, reaction, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, sc.publisherId, r.customer || null, r.category || null, String(r.month || 'any').slice(0, 20), r.theme || null, r.headline || null, r.line || null, r.offer || null,
        String(r.source || 'jeff').slice(0, 40), r.sourceRef || null, st, r.job || null, r.results ? JSON.stringify(r.results) : null, r.reaction ? JSON.stringify(r.reaction) : null, run.actor(), now).run();
    out.push(id);
  }
  return { ok: true, ids: out };
}
async function ideaPatch(run, id, b) {
  jobStaff(run); b = b || {};
  const db = jobDb(run), i = await db.prepare('SELECT * FROM ad_ideas WHERE id = ?').bind(id).first();
  if (!i) throw httpErr(404, 'No idea ' + id + '.'); if (i.publisher_id) run.allow(i.publisher_id);
  const sets = [], vals = [];
  ['month', 'theme', 'headline', 'line', 'offer', 'status', 'job_id'].forEach(k => { const bk = k === 'job_id' ? 'job' : k; if (bk in b) { if (k === 'status' && !JOB.ideaStatuses.includes(b[bk])) throw httpErr(400, 'Bad status.'); sets.push(k + ' = ?'); vals.push(b[bk] || null); } });
  ['results', 'reaction'].forEach(k => { if (k in b) { sets.push(k + ' = ?'); vals.push(b[k] ? JSON.stringify(b[k]) : null); } });
  if (!sets.length) return { ok: true, unchanged: true };
  await db.prepare('UPDATE ad_ideas SET ' + sets.join(', ') + ' WHERE id = ?').bind(...vals, id).run();
  return { ok: true };
}

// ── the one-time back-fill (Spec, Part 3) ──
// dry: true reports what would change and writes nothing. designs: the In Canva list as Ad Maker reads it from ix-canva
// ([{ designId, customerId, jobNo, title, state }]); browserJobs: unfinished jobs a browser held ([{ customerId, shape, jobNo, step }]).
async function jobsBackfill(run, b) {
  jobStaff(run); b = b || {};
  const sc = await scope(run, b.publisher), dry = !!b.dry, db = jobDb(run), C = run.cfg.collections, A = JOIN.ad;
  const browserOnly = b.only === 'browser';                             // v1.3.52: Ad Maker's first run sends only its own copy (steps 3 and 4)
  const rep = { allocatorRequests: [], jobs: [], designs: [], browserJobs: [], clickTargets: 0, reviewLinks: 0, skipped: [], only: browserOnly ? 'browser' : 'all' };
  // 1 · requests the Allocator made in the publisher's name: closed quietly (Audit, Decision 4), no email
  const rows = browserOnly ? [] : (await reviewRows(run)).filter(r => r.publisher === sc.publisherId && r.action === RV_ACTION.request && r.status === RV_STATUS.open && JOB.allocatorNote.test((r.data && r.data.note) || ''));
  for (const r of rows) {
    rep.allocatorRequests.push({ id: r.id, customer: r.customer, shape: (r.data || {}).shape });
    if (dry) continue;
    const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
    const data = Object.assign({}, r.data, { doneAt: iso(), doneBy: run.actor(), cleared: 'S14 back-fill: made by the Allocator, not a publisher request. Closed quietly; nothing sent.' });
    await patchReview(run, r.id, { [RV.status]: await run.optId(coll, RV.status, RV_STATUS.done), [RV.data]: JSON.stringify(data) });
  }
  // 2 · every saved ad gets its number (the existing seed), then one job per number
  if (!dry && !browserOnly) await jobSeedCore(run, sc);
  const ids = await customerIds(run, sc), ads = browserOnly ? [] : (await run.listAll(C.ads)).filter(a => !a.isArchived && ids.has(refId(fd(a)[A.customer])) && !fd(a)['house-kind']);
  const byNo = new Map();
  ads.forEach(a => { const m = JOB_NEW.exec(String(fd(a).name || '')); if (!m) { rep.skipped.push({ adId: a.id, why: 'no job number yet' }); return; }
    const no = m[1] + '-' + m[2]; if (!byNo.has(no)) byNo.set(no, []); byNo.get(no).push(a); });
  const have = new Set(((await db.prepare('SELECT job_no FROM ad_jobs WHERE publisher_id = ?').bind(sc.publisherId).all()).results || []).map(r => r.job_no));
  const openApproval = new Map();                                       // adId → open approval email row id
  if (!browserOnly) (await reviewRows(run)).filter(r => r.publisher === sc.publisherId && r.action === RV_ACTION.sendApproval).forEach(r =>
    (Array.isArray(r.data.items) ? r.data.items : []).forEach(it => { if (it && it.adId) { if (!openApproval.has(it.adId) || r.status === RV_STATUS.open) openApproval.set(it.adId, { id: r.id, open: r.status === RV_STATUS.open }); } }));
  for (const [no, list] of byNo) {
    if (have.has(no)) continue;
    const code = no.split('-')[0], shape = JOB.codeShape[code], f0 = fd(list[0]);
    const appr = await Promise.all(list.map(a => run.optLabel(C.ads, ADS_TAB.shapes[shape].approval, fd(a)[ADS_TAB.shapes[shape].approval]).catch(() => '')));
    const anyOpen = list.some(a => openApproval.has(a.id) && openApproval.get(a.id).open);
    const status = appr.includes(ADS_TAB.approval.approved) ? 'approved' : anyOpen ? 'out' : 'saved';
    const proofs = list.sort((x, y) => String(fd(x).name).localeCompare(String(fd(y).name))).map(a => { const pm = JOB_PROOF.exec(String(fd(a).name || '')); return { letter: pm ? pm[1] : '', ad_id: a.id, state: 'sent' }; });
    const designs = [...new Set(list.map(a => { try { const r = JSON.parse(fd(a)['reformat-recipe'] || '{}'); return r && r.v === 'canva' ? r.designId : null; } catch (e) { return null; } }).filter(Boolean))];
    const first = list.map(a => a.createdOn || '').filter(Boolean).sort()[0] || iso();
    rep.jobs.push({ jobNo: no, customer: refId(f0[A.customer]), shape, status, proofs: proofs.length });
    if (dry) continue;
    const id = jid();
    await db.prepare('INSERT INTO ad_jobs (id, publisher_id, customer_id, job_no, shape, kind, reason, status, source, designs, proofs, created_by, created_at, updated_by, updated_at, version) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, 1)')
      .bind(id, sc.publisherId, refId(f0[A.customer]), no, shape, list.length > 1 ? 'proofset' : (shape === 'text' ? 'text' : 'new'), status, 'not recorded', JSON.stringify(designs), JSON.stringify(proofs), 'S14 back-fill', first, run.actor(), iso()).run();
    for (const a of list) {
      await db.prepare('INSERT OR IGNORE INTO ad_job_links (job_id, kind, ref_id, created_at) VALUES (?, \'ad\', ?, ?)').bind(id, a.id, iso()).run();
      const rv = openApproval.get(a.id); if (rv) { await db.prepare('INSERT OR IGNORE INTO ad_job_links (job_id, kind, ref_id, created_at) VALUES (?, \'review\', ?, ?)').bind(id, rv.id, iso()).run(); rep.reviewLinks++; }
    }
    have.add(no);
  }
  // 3 · the In Canva list: each design joins its job by number; a design with no saved ad becomes a job "in Canva"
  for (const d of (Array.isArray(b.designs) ? b.designs : []).slice(0, 300)) {
    const no = String(d.jobNo || ''); if (!d.designId || !d.customerId || !ids.has(d.customerId)) { rep.skipped.push({ designId: d.designId, why: 'no customer of this publisher' }); continue; }
    const r = no ? await db.prepare('SELECT * FROM ad_jobs WHERE publisher_id = ? AND job_no = ?').bind(sc.publisherId, no).first() : null;
    rep.designs.push({ designId: d.designId, jobNo: no || null, joins: !!r });
    if (dry) continue;
    if (r) { const ds = jparse(r.designs, []); if (!ds.includes(d.designId)) { ds.push(d.designId); await db.prepare('UPDATE ad_jobs SET designs = ?, version = version + 1 WHERE id = ?').bind(JSON.stringify(ds), r.id).run(); } }
    else if (no && JOB.codeShape[no.split('-')[0]] && d.state === 'draft') {
      await db.prepare('INSERT INTO ad_jobs (id, publisher_id, customer_id, job_no, shape, kind, reason, status, source, designs, proofs, created_by, created_at, updated_by, updated_at, version) VALUES (?, ?, ?, ?, ?, \'new\', NULL, \'in_canva\', \'made in Canva\', ?, \'[]\', ?, ?, ?, ?, 1)')
        .bind(jid(), sc.publisherId, d.customerId, no, JOB.codeShape[no.split('-')[0]], JSON.stringify([d.designId]), 'S14 back-fill', iso(), run.actor(), iso()).run();
    }
  }
  // 4 · unfinished jobs a browser held (sent once by Ad Maker, then it clears its copy)
  for (const j of (Array.isArray(b.browserJobs) ? b.browserJobs : []).slice(0, 100)) {
    if (!j.customerId || !ids.has(j.customerId) || !JOB_CODES[j.shape]) { rep.skipped.push({ browserJob: j.key || null, why: 'no customer or shape' }); continue; }
    if (!j.jobNo) { rep.skipped.push({ browserJob: j.key || null, why: 'never given a number: not a job yet' }); continue; }   // v1.3.52
    rep.browserJobs.push({ customer: j.customerId, shape: j.shape, jobNo: j.jobNo || null });
    if (dry) continue;
    const open = await jobOpenFor(run, sc.publisherId, j.customerId, j.shape); if (open) continue;
    if (await db.prepare('SELECT id FROM ad_jobs WHERE publisher_id = ? AND job_no = ?').bind(sc.publisherId, String(j.jobNo)).first()) continue;   // v1.3.52: that number already has a job
    await jobStart(run, { publisher: sc.publisherId, customer: j.customerId, shape: j.shape, jobNo: j.jobNo || undefined, reason: 'hand', source: 'kept in a browser' });
  }
  // 5 · saved ads' click links become the client's click targets, not confirmed
  const seen = new Set(((await db.prepare('SELECT customer_id, target FROM client_click_targets WHERE publisher_id = ?').bind(sc.publisherId).all()).results || []).map(r => r.customer_id + '|' + r.target));
  for (const a of ads) {
    const link = String(fd(a)['redirect-link'] || '').trim(), cust = refId(fd(a)[A.customer]); if (!link || !cust) continue;
    const k = cust + '|' + link; if (seen.has(k)) continue; seen.add(k); rep.clickTargets++;
    if (dry) continue;
    const action = /^tel:/i.test(link) ? 'call' : /^mailto:/i.test(link) ? 'email' : 'page';
    await db.prepare('INSERT INTO client_click_targets (id, customer_id, publisher_id, action, target, source, created_at) VALUES (?, ?, ?, ?, ?, \'saved ad\', ?)').bind(jid(), cust, sc.publisherId, action, link, iso()).run();
  }
  return { ok: true, dry, report: rep };
}

// ── default ad, pool, products, titles ───────────────────────
// setDefaultAd removed in v1.3.0 (route retired, see header)
async function pool(run, url) {
  const C = run.cfg.collections, O = JOIN.ob, S = JOIN.sales;
  const id = (url.searchParams.get('sales') || '').trim(); if (!/^[0-9a-f]{24}$/.test(id)) throw httpErr(400, 'Missing sales (SALES RECORD id).');
  const s = await run.getItem(C.sales, id); if (!s) throw httpErr(404, 'Sales record not found.');
  const sc = await scope(run, refId(fd(s)[S.publisher]));
  const [custs, prods] = await Promise.all([run.listAll(C.customers), run.listAll(C.franchises)]);
  const sale = await saleShape(run, s, index(custs), index(prods), sc.taById);
  const obStatus = await run.optMap(C.obligations, O.status);
  const obs = (await run.listAll(C.obligations)).filter(o => refId(fd(o)[O.sales]) === id && !o.isArchived);
  const live = obs.filter(o => obStatus.get(fd(o)[O.status]) !== STATUS.cancelled);
  const left = live.filter(o => obStatus.get(fd(o)[O.status]) === STATUS.open).length;
  const months = live.map(o => String(fd(o)[O.dueMonth] || '')).filter(Boolean).sort();
  const endMonth = fd(s)[S.windowEnd] ? ym(fd(s)[S.windowEnd]) : months[months.length - 1];
  const monthsLeft = endMonth ? Math.max(1, monthsBetween(ym(new Date().toISOString()), endMonth) + 1) : 1;
  const spread = {}; refIds(fd(s)[S.titles]).forEach(t => { spread[t] = 0; });
  live.forEach(o => { const t = refId(fd(o)[O.title]); if (t && obStatus.get(fd(o)[O.status]) !== STATUS.open) spread[t] = (spread[t] || 0) + 1; });
  // HC-P-SR-4 · soft cap per title dropped 4 Nov (v1.1.2): Behind pace and the spread show lopsided placement
  return { ok: true, sales: id, sends: live.length, left, monthsLeft, perMonthNeeded: Math.round(left / monthsLeft * 10) / 10, endMonth,
    pace: paceOf(run, sale, obs, obStatus),
    spread: Object.keys(spread).map(t => ({ titleId: t, title: sc.taById.get(t) ? String(fd(sc.taById.get(t)).name || '') : null, placed: spread[t] })) };
}
async function products(run, url) {
  const C = run.cfg.collections;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const rows = (await run.listAll(C.franchises)).filter(p => !p.isArchived && !p.isDraft && refIds(fd(p)[JOIN.product.soldBy]).some(id => sc.taIds.has(id)));
  const out = []; for (const p of rows) out.push({ id: p.id, name: String(fd(p).name || ''), shape: await run.optLabel(C.franchises, JOIN.product.shape, fd(p)[JOIN.product.shape]) || null });
  out.sort((a, b) => a.name.localeCompare(b.name));
  if (!out.length) run.warn('No PRODUCT LIBRARY row names any of this publisher\'s titles in sold-by.');
  return { ok: true, publisher: sc.publisherId, products: out };
}
async function titles(run, url) {                                     // C5 · one alphabetical list, no grouping (SR-7)
  const sc = await scope(run, url.searchParams.get('publisher'));
  const list = sc.tas.map(t => ({ id: t.id, name: String(fd(t).name || '') })).sort((a, b) => a.name.localeCompare(b.name));
  return { ok: true, publisher: sc.publisherId, titleCount: list.length, titles: list };
}

// ── v1.2.0 · the form's lists ────────────────────────────────
// A customer is the publisher's when CUSTOMERS associated-titles names one
// of its titles, a live ADS row of the customer names one, or one of its
// sales records names the customer.
async function customerIds(run, sc) {
  const C = run.cfg.collections, A = JOIN.ad;
  const [custs, ads, sales] = await Promise.all([run.listAll(C.customers), run.listAll(C.ads), run.listAll(C.sales)]);
  const ids = new Set();
  custs.forEach(c => { if (!c.isArchived && refIds(fd(c)[JOIN.customer.titles]).some(t => sc.taIds.has(t))) ids.add(c.id); });
  ads.forEach(a => { if (a.isDraft || a.isArchived) return; const f = fd(a);
    if (refIds(f[A.titles]).some(t => sc.taIds.has(t))) { const c = refIds(f[A.customer])[0]; if (c) ids.add(c); } });
  sales.forEach(s => { const f = fd(s); if (!s.isArchived && refId(f[JOIN.sales.publisher]) === sc.publisherId && refId(f[JOIN.sales.customer])) ids.add(refId(f[JOIN.sales.customer])); });
  return ids;
}
async function customers(run, url) {
  const C = run.cfg.collections;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const ids = await customerIds(run, sc);
  const rows = (await run.listAll(C.customers)).filter(c => ids.has(c.id) && !c.isArchived && !c.isDraft)
    .map(c => ({ id: c.id, name: String(fd(c).name || '') })).sort((a, b) => a.name.localeCompare(b.name));
  if (!rows.length) run.warn('No CUSTOMERS row is linked to this publisher\'s titles (associated-titles), its ads or its sales records.');
  return { ok: true, publisher: sc.publisherId, customers: rows };
}
async function franchises(run, url) {
  const C = run.cfg.collections;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const rows = (await run.listAll(C.franchises)).filter(p => !p.isArchived && !p.isDraft && !fd(p)[JOIN.product.shape])
    .map(p => ({ p, t: refIds(fd(p)[JOIN.product.titles]).filter(id => sc.taIds.has(id)) })).filter(x => x.t.length)
    .map(x => ({ id: x.p.id, name: String(fd(x.p).name || ''), titleIds: x.t })).sort((a, b) => a.name.localeCompare(b.name));
  if (!rows.length) run.warn('No PRODUCT LIBRARY franchise row names any of this publisher\'s titles in titles.');
  return { ok: true, publisher: sc.publisherId, franchises: rows };
}
async function options(run) {
  const C = run.cfg.collections, S = JOIN.sales;
  const haveF = await run.optLabels(C.sales, S.frequency), haveT = await run.optLabels(C.sales, S.type);
  const frequencies = FREQ_ORDER.filter(f => haveF.some(l => keyOf(l) === keyOf(f)));
  const missing = FREQ_ORDER.filter(f => !frequencies.includes(f));
  if (missing.length) run.warn('SALES RECORDS frequency has no option for: ' + missing.join(', ') + '.');
  return { ok: true, frequencies, weeks: await run.optLabels(C.sales, S.week), types: TYPES.filter(t => haveT.some(l => keyOf(l) === keyOf(t))) };
}

// ════════════════════════════════════════════════════════════════
// v1.3.0 · THE PORTAL'S ADS TAB, THE ADVERTISER REVIEW PAGE, RUN LOG
// ════════════════════════════════════════════════════════════════
// HC-P-PP8-3 · the four portal shapes: CUSTOMERS pointer, ADS approval field, the key Scenario G's approveAd
//              takes (client-manager HC-P-CM124-3), the key Scenario 114 takes, and the PRODUCT LIBRARY slot-shape label.
const ADS_TAB = {
  shapes: {
    banner:  { label: 'Banner',   pointer: 'current-banner-ad',  approval: 'banner-approval',  gKey: 'bannerApproval',  k114: 'currentBannerAd',  slot: 'banner' },
    sidebar: { label: 'Sidebar',  pointer: 'current-sidebar-ad', approval: 'sidebar-approval', gKey: 'sidebarApproval', k114: 'currentSidebarAd', slot: 'sidebar' },
    splash:  { label: 'Splash',   pointer: 'current-splash-ad',  approval: 'splash-approval',  gKey: 'splashApproval',  k114: 'currentSplashAd',  slot: 'splash' },
    text:    { label: 'Text ad',  pointer: 'current-text-ad',    approval: 'text-ad-approval', gKey: 'textAdApproval',  k114: 'currentTextAd',    slot: 'list block' },
  },
  approval: { approved: 'Approved', pending: 'Pending', sentBack: 'Sent back', notApproved: 'Not approved' },     // HC-P-PP8-4 · ADS approval option labels (v1.3.28: Not approved, HC-P-AMS8-3)
  runLog: 'run-log',                                                                  // HC-P-PP8-2 · ADS Run Log (JSON per shape)
  pointerCutoff: '2026-11-05',                                                        // HC-P-PP8-5 · rows older than this with no Run Log ran before the log existed
};
const SHAPE_KEYS = Object.keys(ADS_TAB.shapes);
// PUBLISHER REVIEWS (6af25a80c75922aa147e85a9, created 9 Nov 2026). The two Reference slugs are read from the schema.
const RV = { action: 'action', status: 'status', token: 'token', expires: 'expires', sentBy: 'sent-by', note: 'send-back-note', data: 'review-data', self: 'self-this-item-id' };
const RV_ACTION = { ask: 'Ask the advertiser', back: 'Send back', approveCurrent: 'Approve and make current', approveHold: 'Approve and hold',
                    makeCurrent: 'Make current', restoreHold: 'Restore and hold', restoreReview: 'Restore for review',
                    request: 'Request new ad', sendApproval: 'Send for approval' };                                                    // v1.3.5 · HC-P-PP9-1
const RV_STATUS = { open: 'Open', answered: 'Answered', expired: 'Expired', done: 'Done', withdrawn: 'Withdrawn' };   // v1.3.5 · HC-P-PP9-1
const REQUEST_LIMITS = { note: 4000, files: 20, fileBytes: 20 * 1024 * 1024 };                   // v1.3.5 · HC-P-PP9-2
const DECIDE = { 'approve-current': RV_ACTION.approveCurrent, 'approve-hold': RV_ACTION.approveHold, 'make-current': RV_ACTION.makeCurrent,
                 'restore-hold': RV_ACTION.restoreHold, 'restore-review': RV_ACTION.restoreReview, 'send-back': RV_ACTION.back };
// HC-P-PP8-6 · the review link's settings and words. IX_CONFIG.review may override linkDays, staleMonths, pageUrl.
const REVIEW_DEFAULTS = { linkDays: 14, staleMonths: 6, pageUrl: 'https://www.inbxify.com/review', maxAudioBytes: 8 * 1024 * 1024, maxFileBytes: 20 * 1024 * 1024,
  transcribeModel: '@cf/openai/whisper-large-v3-turbo' };   // v1.3.5: summaryModel gone with the summary
const REVIEW_WORDS = {
  subject: (title) => 'Please take a look at your ads for ' + title,
  message: (o) => 'Hi,\n\nYour ' + (o.count === 1 ? 'ad' : o.count + ' ads') + ' for ' + o.customer + ' ' + (o.count === 1 ? 'is' : 'are') + ' ready for your OK. Open this link, approve each one or tell me what to change:\n\n' + o.link +
                  '\n\nThe link works until ' + o.until + '.\n\nThanks,\n' + o.person + '\n' + o.company,
};
// HC-P-AMS3-2 · the approval email and the Sent By phrases
const APPROVAL_WORDS = {
  subject: (o) => (o.reminder ? 'Reminder - Please Approve ' + adHead(o) : 'New ' + adHead(o) + ' for Approval') + (o.customer ? ' \u00b7 ' + o.customer : ''),   // v1.3.40 (Jeff, 5 Dec)
  remind: (o) => 'A reminder: ' + (o.proofs ? 'the ' + o.what + ' for ' + o.customer + ' are' : o.count === 1 ? 'the ' + o.shapes + ' for ' + o.customer + ' is' : 'the ads for ' + o.customer + ' (' + o.shapes + ') are') +
    ' still waiting for your OK' + (o.title ? ' for ' + o.title : '') + '. ' + (o.count === 1 ? 'It is the same ad we sent before, not a new one.' : 'They are the same ' + (o.proofs ? 'proofs' : 'ads') + ' we sent before, not new ones.'),   // v1.3.40
  hello: (first) => first ? 'Hi ' + first + ',' : 'Hello,',
  lede: (o) => o.proofs ? 'There are ' + o.what + ' for ' + o.customer + (o.title ? ' for ' + o.title : '') + '. Approve the one to run, or the one to use with changes first.'
    : (o.count === 1 ? 'The new ' + o.shapes + ' for ' + o.customer + ' is' : 'New ads for ' + o.customer + ' (' + o.shapes + ') are') + ' ready' + (o.title ? ' for ' + o.title : '') + '. Take a look and tell us what to do with ' + (o.count === 1 ? 'it' : 'each one') + '.',
  choices: 'You can approve it and make it the ad that runs, approve it for future use, or send it back with a note.',
  choicesSet: 'Any other proof is kept and not used, unless you choose to delete it. You can also send the proofs to your client to pick first.',   // v1.3.33   // v1.3.28
  button: 'Review and decide', until: (d) => 'The link needs no login and works until ' + d + '.',
  signoff: 'inbxify',
  byInbxify: (login) => 'inbxify for the publisher' + (login ? ' \u00b7 ' + login : ''),
  byTest: (addr) => 'inbxify (test email)' + (addr ? ' \u00b7 ' + addr : ''),
  byLink: (who) => (who || 'The publisher') + ' \u00b7 by email link',
  noticeSubject: (o) => o.who + ' ' + o.verb + ' ' + (o.count === 1 ? 'the ' + o.shapes : o.count + ' ads') + ' for ' + o.customer,
  verb: { 'approve-current': 'approved and made current', 'approve-hold': 'approved for future use', 'send-back': 'sent back', 'not-approved': 'not approved, saved for future use', 'delete': 'not approved, deleted' },   // v1.3.29: delete   // v1.3.28
};
// v1.3.28 · HC-P-AMS8-1 · proofs: at most 4 of one shape in one email, lettered in the order sent
const PROOF = { max: 4, letters: ['A', 'B', 'C', 'D'] };
function adHead(o) {   // v1.3.40: "Banner Ad", "Banner Ad Proofs", "Ads"
  const sh = String(o.shapes || ''); if (!sh || / and |, /.test(sh)) return 'Ads';
  const word = sh.replace(/ ad$/i, '').split(' ').map(capFirst).join(' ') + ' Ad';
  return o.proofs ? word + ' Proofs' : o.count > 1 ? word + 's' : word;
}
function capFirst(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }
// letters the proofs of each shape that has more than one (in place); answers whether any set exists
function letterProofs(items) {
  const by = {}; items.forEach(it => { (by[it.shape] = by[it.shape] || []).push(it); });
  let sets = false;
  Object.keys(by).forEach(sh => { const g = by[sh];
    if (g.length > PROOF.max) throw httpErr(400, 'At most ' + PROOF.max + ' ' + ((ADS_TAB.shapes[sh] || {}).label || sh).toLowerCase() + ' proofs go in one email.');
    if (g.length > 1) { sets = true; g.forEach((it, i) => { it.proof = PROOF.letters[i]; }); } else delete g[0].proof; });
  return sets;
}
// "2 banner proofs and a sidebar"
function whatPhrase(items) {
  const by = {}, order = []; items.forEach(it => { if (!by[it.shape]) { by[it.shape] = 0; order.push(it.shape); } by[it.shape]++; });
  const parts = order.map(sh => { const low = ((ADS_TAB.shapes[sh] || {}).label || sh).toLowerCase(); return by[sh] > 1 ? by[sh] + ' ' + low + ' proofs' : 'a ' + low; });
  return parts.length <= 1 ? (parts[0] || 'an ad') : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
}
function setSizes(items) { const n = {}; items.forEach(it => { n[it.shape] = (n[it.shape] || 0) + 1; }); return n; }
// v1.3.28 · HC-P-AMS8-2 · the publisher's own email to his client (it opens in his email program; inbxify never sends it)
const FWD_WORDS = {
  subject: (o) => (o.proofs ? 'Pick one of your ' + o.shapeWords : 'Your ' + o.shapeWords) + ' for ' + o.title,
  message: (o) => 'Hi,\n\n' + (o.proofs ? 'Here are ' + o.what + ' for ' + o.customer + '. Open this link, pick the one you like, and approve it or tell me what to change on it:'
      : 'Your ' + o.shapeWords + ' for ' + o.customer + ' ' + (o.count === 1 ? 'is' : 'are') + ' ready for your OK. Open this link, approve ' + (o.count === 1 ? 'it' : 'each one') + ' or tell me what to change:') +
    '\n\n' + o.link + '\n\nThe link works until ' + o.until + '.\n\nThanks,\n' + o.person + '\n' + o.company,
};
// v1.3.28 · HC-P-AMS8-2 · the email to the publisher once his client has answered
const CLIENT_WORDS = {
  subject: (o) => o.who + ' answered on the ' + o.shapeWords + ' for ' + o.customer,
  approve: (o) => o.label + (o.proof ? ' ' + o.proof + ': approved to run.' : ': approved it.'),
  change: (o) => o.label + (o.proof ? ' ' + o.proof + ': wants to use it, with changes first.' : ': asked for changes.'),
  keep: (o) => o.label + ' ' + o.proof + ': not approved, save for potential future use.',   // v1.3.29
  delete: (o) => o.label + ' ' + o.proof + ': not approved, delete it.',
  changes: 'Changes: ', none: (label) => label + ': no answer.',
  button: 'See it and confirm', final: 'Nothing is final until you confirm it on your page. You can keep the choice or change it.',
};
const MAIL_SUBJECT_MAX = 200, MAIL_MESSAGE_MAX = 4000;                    // HC-P-AMS3-2 · v1.3.10
const MAIL_PROOF = 'ix-mail:';                                         // HC-P-AMS3-3 · the same prefix ix-members checks
// the ADS picture link per shape is JOIN.ad's (banner, sidebar, splash); read off the row itself, so a version saved a second ago has its picture
function adPicture(ad, shape) { if (!ad) return ''; const f = fd(ad), img = shape !== 'text' ? String(f[JOIN.ad.img] || '').trim() : '', v = img || (JOIN.ad[shape] ? String(f[JOIN.ad[shape]] || '').trim() : ''); return /^https?:\/\//.test(v) ? v : ''; }   // v1.3.19: img-main first
const TXA_FIELDS = { title: 'short-title', body: 'short-text', meta: 'txa-meta' };   // v1.3.25 · HC-P-AMS6-10
function plainWords(v) { return String(v == null ? '' : v).replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>\s*<p[^>]*>/gi, '\n\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim(); }
function adText(ad) { if (!ad) return null; const f = fd(ad); const t = { title: plainWords(f[TXA_FIELDS.title]), body: plainWords(f[TXA_FIELDS.body]), meta: plainWords(f[TXA_FIELDS.meta]) }; return t.title || t.body ? t : null; }
function cleanText(t) { if (!t || typeof t !== 'object') return null; const o = { title: String(t.title || '').slice(0, 200).trim(), body: String(t.body || '').slice(0, 1200).trim(), meta: String(t.meta || '').slice(0, 200).trim() }; return o.title || o.body ? o : null; }
const PUB_FIELDS = { person: 'Contact Name', email: 'Business Email', logo: 'Publisher Logo' };       // PUBLISHERS display names, slugs read from the schema

function reviewCfg(run) { return Object.assign({}, REVIEW_DEFAULTS, (run.cfg.review && typeof run.cfg.review === 'object') ? run.cfg.review : {}); }
function needCollection(run, key, what) {
  const id = (run.cfg.collections || {})[key];
  if (!/^[0-9a-f]{24}$/.test(id || '')) throw httpErr(500, 'IX_CONFIG.collections.' + key + ' is missing (' + what + ').');
  return id;
}
function needHook(run, key, what) {
  const u = ((run.cfg.webhooks || {})[key] || '').trim();
  if (!/^https:\/\/hook\./.test(u)) throw httpErr(500, 'IX_CONFIG.webhooks.' + key + ' is missing (' + what + ').');
  return u;
}
async function slugByName(run, collId, displayName, type) {
  const s = await run.schema(collId);
  const f = ((s && s.fields) || []).find(x => keyOf(x.displayName) === keyOf(displayName) && (!type || x.type === type));
  if (!f) throw httpErr(500, 'Collection ' + collId + ' has no field named "' + displayName + '".');
  return f.slug;
}
async function refSlugTo(run, collId, targetCollId) {                 // the Reference field on collId that points at targetCollId
  const s = await run.schema(collId);
  const f = ((s && s.fields) || []).find(x => x.type === 'Reference' && ((x.validations || {}).collectionId === targetCollId));
  if (!f) throw httpErr(500, 'Collection ' + collId + ' has no Reference field to ' + targetCollId + '.');
  return f.slug;
}
function parseData(v) { if (!v) return {}; try { const o = JSON.parse(v); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
function iso(d) { return (d || new Date()).toISOString(); }
function dayOf(v) { return String(v || '').slice(0, 10); }
function monthsAgo(day) { if (!/^\d{4}-\d{2}-\d{2}/.test(day || '')) return null; return monthsBetween(day.slice(0, 7), new Date().toISOString().slice(0, 7)); }
function randomToken() { const b = new Uint8Array(16); crypto.getRandomValues(b); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); }

// ── reading ix-issue-data through the ISSUE_DATA service binding ──
async function issueData(run, path) {
  const key = run.env.ISSUE_DATA_KEY || run.env.IX_KEY;
  if (!run.env.ISSUE_DATA || typeof run.env.ISSUE_DATA.fetch !== 'function') throw httpErr(500, 'The ISSUE_DATA service binding (to ix-issue-data) is not set on this Worker.');
  if (!key) throw httpErr(500, 'ISSUE_DATA_KEY (ix-issue-data\'s IX_SERVICE_KEY) is not set on this Worker.');
  let res, j = null;
  try { res = await run.env.ISSUE_DATA.fetch(new Request('https://ix-issue-data' + path, { headers: { 'X-IX-Key': key } })); j = await res.json().catch(() => null); }
  catch (e) { throw httpErr(502, 'ix-issue-data did not answer: ' + ((e && e.message) || e)); }
  if (!res.ok || !j || !j.ok) throw httpErr(502, 'ix-issue-data said: ' + ((j && j.error) || ('HTTP ' + res.status)));
  (j.problems || []).forEach(p => run.warn('ix-issue-data: ' + p));
  return j;
}
async function versionsFor(run, customerIds) {                        // { customerId: answer } for many customers, 200 per call
  const ids = [...customerIds], out = {};
  for (let i = 0; i < ids.length; i += 200) {
    const j = await issueData(run, '/customer-ads?archived=1&customers=' + ids.slice(i, i + 200).join(','));
    Object.assign(out, j.customers || {});
  }
  return out;
}

// ── v1.3.35 · JOB NUMBERS (Ad Maker Build S10) ──────────────────────────────────────────────────────────────────
const JOB_CODES = { banner: 'BA', sidebar: 'SB', splash: 'SPL', text: 'TXA' };   // HC-P-AMS10-1
const JOB_PAD = 3, SEED_SET_MIN = 30, SEED_STALE_MIN = 5;                          // HC-P-AMS10-2
const JOB_NEW = /^(BA|SB|SPL|TXA)-(\d{3,}) · /;
const JOB_PROOF = / · Proof ([A-D])$/;
function jobDb(run) {
  const db = run.env.IX_DB;
  if (!db || typeof db.prepare !== 'function') throw httpErr(500, 'The IX_DB binding (the ix-content D1 database) is not set on this Worker, so job numbers cannot be counted.');
  return db;
}
function jobNoOf(code, n) { return code + '-' + String(n).padStart(JOB_PAD, '0'); }
function jobDay(run, iso) {                                             // HC-P-AMS10-3
  const tz = run.cfg.timeZone || 'America/New_York';
  try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: tz }); }
  catch (e) { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }); }
}
async function jobNumber(run, b) {
  const sc = await scope(run, b && b.publisher);
  const code = JOB_CODES[String((b && b.shape) || '')];
  if (!code) throw httpErr(400, 'shape must be banner, sidebar, splash or text.');
  const seed = await jobSeedCore(run, sc);
  const now = new Date().toISOString();
  const r = await jobDb(run).prepare('INSERT INTO job_numbers (publisher_id, code, last, updated_at) VALUES (?, ?, 1, ?) ON CONFLICT (publisher_id, code) DO UPDATE SET last = last + 1, updated_at = excluded.updated_at RETURNING last')
    .bind(sc.publisherId, code, now).first();
  const n = r && Number(r.last);
  if (!n) throw httpErr(502, 'D1 did not answer with the new number.');
  return { ok: true, jobNo: jobNoOf(code, n), code, n, seeded: seed.now ? { renamed: seed.renamed } : null };
}
async function jobAssign(run, b) {                                     // v1.3.36 · the safety net: number and rename ads made outside Ad Maker
  b = b || {};
  const sc = await scope(run, b.publisher);
  const code = JOB_CODES[String(b.shape || '')];
  if (!code) throw httpErr(400, 'shape must be banner, sidebar, splash or text.');
  const ids = [...new Set((Array.isArray(b.adIds) ? b.adIds : [b.adId]).map(x => String(x || '').trim()).filter(Boolean))];
  if (!ids.length || ids.length > 4 || ids.some(x => !/^[0-9a-f]{24}$/.test(x))) throw httpErr(400, 'adIds must be 1 to 4 ADS item ids.');
  await jobSeedCore(run, sc);                                          // old rows first, so this ad cannot jump the queue
  const C = run.cfg.collections, A = JOIN.ad;
  const items = await Promise.all(ids.map(id => run.getItem(C.ads, id)));
  const gone = ids.filter((id, i) => !items[i]); if (gone.length) throw httpErr(404, 'No ADS row ' + gone.join(', ') + '.');
  const custs = await customerIds(run, sc);
  const bad = items.filter(it => { const f = fd(it); return !refIds(f[A.titles]).some(t => sc.taIds.has(t)) && !custs.has(refId(f[A.customer])); });
  if (bad.length) throw httpErr(403, 'ADS row ' + bad.map(x => x.id).join(', ') + ' is not one of this publisher\u2019s ads.');
  const have = items.map(it => JOB_NEW.exec(String(fd(it).name || ''))).find(Boolean);
  const todo = items.filter(it => !JOB_NEW.test(String(fd(it).name || '')));
  if (!todo.length) return { ok: true, jobNo: have[1] + '-' + have[2], names: Object.fromEntries(items.map(it => [it.id, fd(it).name])), already: true };
  let no;
  if (have) no = have[1] + '-' + have[2];                              // part of the set has a number: the rest join it
  else {
    const r = await jobDb(run).prepare('INSERT INTO job_numbers (publisher_id, code, last, updated_at) VALUES (?, ?, 1, ?) ON CONFLICT (publisher_id, code) DO UPDATE SET last = last + 1, updated_at = excluded.updated_at RETURNING last')
      .bind(sc.publisherId, code, new Date().toISOString()).first();
    const n = r && Number(r.last); if (!n) throw httpErr(502, 'D1 did not answer with the new number.');
    no = jobNoOf(code, n);
  }
  const first = items.map(it => it.createdOn || '').filter(Boolean).sort()[0] || new Date().toISOString();
  const cid = refId(fd(items[0])[A.customer]), cust = cid ? await run.getItem(C.customers, cid) : null;
  const who = String(fd(cust).name || '').trim() || 'Customer', day = jobDay(run, first), many = items.length > 1;
  const names = {};
  items.forEach((it, i) => { const nm = String(fd(it).name || ''), pm = JOB_PROOF.exec(nm);
    names[it.id] = JOB_NEW.test(nm) ? nm : no + ' · ' + day + ' · ' + who + (many ? ' · Proof ' + (pm ? pm[1] : 'ABCD'[i]) : ''); });
  await run.wf('/collections/' + C.ads + '/items', { method: 'PATCH', body: { items: todo.map(it => ({ id: it.id, fieldData: { name: names[it.id] } })) } });
  const live = todo.filter(it => !it.isDraft).map(it => it.id);
  if (live.length) await run.publish(C.ads, live);
  return { ok: true, jobNo: no, names, already: false };
}
async function jobSeed(run, b) {
  const sc = await scope(run, b && b.publisher);
  return Object.assign({ ok: true }, await jobSeedCore(run, sc));
}
async function jobSeedCore(run, sc) {
  const db = jobDb(run), pub = sc.publisherId, now = new Date().toISOString();
  const row = await db.prepare('SELECT started_at, done_at, renamed FROM job_number_seeds WHERE publisher_id = ?').bind(pub).first();
  if (row && row.done_at) return { seeded: true, renamed: Number(row.renamed) || 0, now: false };
  if (row) {
    const age = Date.now() - new Date(row.started_at).getTime();
    if (age < SEED_STALE_MIN * 60000) throw httpErr(503, 'Job numbers are being set up for this publisher (its existing ads are being renamed). Try again in a moment.');
    const took = await db.prepare('UPDATE job_number_seeds SET started_at = ? WHERE publisher_id = ? AND started_at = ? AND done_at IS NULL').bind(now, pub, row.started_at).run();
    if (!took || !took.meta || !took.meta.changes) throw httpErr(503, 'Job numbers are being set up for this publisher. Try again in a moment.');
  } else {
    const ins = await db.prepare('INSERT INTO job_number_seeds (publisher_id, started_at) VALUES (?, ?) ON CONFLICT (publisher_id) DO NOTHING').bind(pub, now).run();
    if (!ins || !ins.meta || !ins.meta.changes) throw httpErr(503, 'Job numbers are being set up for this publisher. Try again in a moment.');
  }
  let rep;
  try { rep = await jobRename(run, sc); }
  catch (e) { await db.prepare('DELETE FROM job_number_seeds WHERE publisher_id = ? AND done_at IS NULL').bind(pub).run().catch(() => null); throw e; }
  const stmts = Object.keys(rep.highest).map(code => db.prepare('INSERT INTO job_numbers (publisher_id, code, last, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (publisher_id, code) DO UPDATE SET last = MAX(last, excluded.last), updated_at = excluded.updated_at')
    .bind(pub, code, rep.highest[code], now));
  stmts.push(db.prepare('UPDATE job_number_seeds SET done_at = ?, renamed = ?, report_json = ? WHERE publisher_id = ?').bind(new Date().toISOString(), rep.rows.length, JSON.stringify(rep.rows).slice(0, 900000), pub));
  await db.batch(stmts);
  return { seeded: true, renamed: rep.rows.length, now: true, highest: rep.highest };
}
async function jobRename(run, sc) {
  const C = run.cfg.collections;
  const ids = await customerIds(run, sc);
  const [custRows, versions] = await Promise.all([run.listAll(C.customers), versionsFor(run, ids)]);
  const custName = new Map(custRows.map(c => [c.id, String(fd(c).name || '').trim()]));
  const used = {}, highest = {}, todo = [];
  Object.keys(JOB_CODES).forEach(k => { used[JOB_CODES[k]] = new Set(); highest[JOB_CODES[k]] = 0; });
  const seen = new Set(), rows = [];
  Object.keys(versions).forEach(cid => {
    const v = versions[cid] || {}, vs = v.versions || {};
    SHAPE_KEYS.forEach(shape => { (vs[shape] || []).forEach(x => {
      const key = x.id + '|' + shape; if (seen.has(key)) return; seen.add(key);
      rows.push({ id: x.id, name: String(x.name || ''), shape, customer: cid, createdOn: x.createdOn || '', draft: !!x.draft });
    }); });
  });
  rows.forEach(r => { const m = JOB_NEW.exec(r.name); if (!m) return; const n = Number(m[2]); used[m[1]].add(n); if (n > highest[m[1]]) highest[m[1]] = n; });
  const old = rows.filter(r => !JOB_NEW.test(r.name) && JOB_CODES[r.shape]).sort((a, b) => String(a.createdOn).localeCompare(String(b.createdOn)) || a.id.localeCompare(b.id));
  const jobs = [], open = {};
  old.forEach(r => {
    const pm = JOB_PROOF.exec(r.name), base = pm ? r.name.replace(JOB_PROOF, '') : null;
    const k = r.customer + '|' + r.shape + '|' + base, t = new Date(r.createdOn || 0).getTime();
    const g = base !== null ? open[k] : null;
    if (g && t - g.t0 <= SEED_SET_MIN * 60000) { g.rows.push(r); return; }
    const ng = { shape: r.shape, customer: r.customer, t0: t, first: r.createdOn, rows: [r] };
    jobs.push(ng); if (base !== null) open[k] = ng;
  });
  jobs.forEach(g => {
    const code = JOB_CODES[g.shape];
    let n = 0; do { n++; } while (used[code].has(n));
    used[code].add(n); if (n > highest[code]) highest[code] = n;
    const no = jobNoOf(code, n), day = g.first ? jobDay(run, g.first) : jobDay(run, new Date().toISOString());
    const who = custName.get(g.customer) || 'Customer';
    g.rows.forEach(r => { const pm = JOB_PROOF.exec(r.name);
      todo.push({ id: r.id, draft: r.draft, from: r.name, to: no + ' · ' + day + ' · ' + who + (pm && g.rows.length > 1 ? ' · Proof ' + pm[1] : '') }); });
  });
  const coll = C.ads;
  for (let i = 0; i < todo.length; i += 100) {
    const part = todo.slice(i, i + 100);
    await run.wf('/collections/' + coll + '/items', { method: 'PATCH', body: { items: part.map(t => ({ id: t.id, fieldData: { name: t.to } })) } });
    const live = part.filter(t => !t.draft).map(t => t.id);
    if (live.length) await run.publish(coll, live);
  }
  Object.keys(highest).forEach(k => { if (!highest[k]) delete highest[k]; });
  return { rows: todo.map(t => ({ id: t.id, from: t.from, to: t.to })), highest };
}

// ── PUBLISHER REVIEWS rows ──
async function reviewRows(run) {
  const C = run.cfg.collections, coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const [rows, pubSlug, custSlug, actions, statuses] = await Promise.all([run.listAll(coll), refSlugTo(run, coll, C.publishers), refSlugTo(run, coll, C.customers),
    run.optMap(coll, RV.action), run.optMap(coll, RV.status)]);
  return rows.filter(r => !r.isArchived).map(r => { const f = fd(r); return { id: r.id, createdOn: r.createdOn, publisher: refId(f[pubSlug]), customer: refId(f[custSlug]),
    action: actions.get(f[RV.action]) || '', status: statuses.get(f[RV.status]) || '', token: String(f[RV.token] || ''), expires: f[RV.expires] || null,
    sentBy: String(f[RV.sentBy] || ''), note: String(f[RV.note] || ''), data: parseData(f[RV.data]) }; });
}
async function createReview(run, o) {                                 // staged only, never published (S8: no review ever gets a live page)
  const C = run.cfg.collections, coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const [pubSlug, custSlug] = await Promise.all([refSlugTo(run, coll, C.publishers), refSlugTo(run, coll, C.customers)]);
  const name = (o.action + ' · ' + (o.customerName || o.customer) + ' · ' + dayOf(iso())).slice(0, 250);
  const fields = { name, slug: keyOf(o.action) + '-' + Date.now().toString(36) + '-' + randomToken().slice(0, 6), [pubSlug]: o.publisher, [custSlug]: o.customer,
    [RV.action]: await run.optId(coll, RV.action, o.action), [RV.status]: await run.optId(coll, RV.status, o.status || RV_STATUS.done),
    [RV.token]: o.token || '', [RV.expires]: o.expires || null, [RV.sentBy]: (o.sentBy || '').slice(0, 250), [RV.note]: o.note || '', [RV.data]: JSON.stringify(o.data || {}) };
  const r = await run.wf('/collections/' + coll + '/items', { method: 'POST', body: { isArchived: false, isDraft: true, fieldData: fields } });
  const id = r && r.id; if (!id) throw httpErr(502, 'Webflow answered the review create with no id.');
  const r2 = await run.wf('/collections/' + coll + '/items/' + id, { method: 'PATCH', body: { isDraft: true, fieldData: { [RV.self]: id } } });
  return { id, unconfirmed: echoes(r2, Object.assign({}, fields, { [RV.self]: id })) };
}
async function patchReview(run, id, fields) {                         // staged only
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const r = await run.wf('/collections/' + coll + '/items/' + id, { method: 'PATCH', body: { isDraft: true, fieldData: fields } });
  return { id, unconfirmed: echoes(r, fields) };
}

// ── sold shapes per customer, from the publisher's live sales records ──
async function soldShapes(run, sc) {
  const C = run.cfg.collections, S = JOIN.sales;
  const [sales, prods, srStatus, shapeOf] = await Promise.all([run.listAll(C.sales), run.listAll(C.franchises), run.optMap(C.sales, S.status), run.optMap(C.franchises, JOIN.product.shape)]);
  const prodShape = new Map(prods.map(p => [p.id, keyOf(shapeOf.get(fd(p)[JOIN.product.shape]) || '')]));
  const slotToShape = {}; SHAPE_KEYS.forEach(k => { slotToShape[keyOf(ADS_TAB.shapes[k].slot)] = k; });
  const out = {};
  sales.forEach(s => { const f = fd(s);
    if (s.isArchived || refId(f[S.publisher]) !== sc.publisherId || srStatus.get(f[S.status]) === SR_STATUS.ended) return;
    const cust = refId(f[S.customer]), shape = slotToShape[prodShape.get(refId(f[S.product])) || ''];
    if (!cust || !shape) return; (out[cust] = out[cust] || {})[shape] = true; });
  return out;
}

// v1.3.18 · the send-back note inbxify reads: the publisher's words, then the advertiser's (HC-P-AMS4-2, words)
const BACK_WORDS = { adv: 'The advertiser ({by}, {on}) {what}', approve: 'approved it', change: 'asked for changes', changes: 'Changes: ', liked: 'Liked: ' };
function backWords(note, av) {
  const pub = String(note || '').trim(); if (!av) return pub;
  const d = new Date(av.at || ''), on = isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), parts = [];
  if (av.change) parts.push(BACK_WORDS.changes + av.change.trim()); if (av.like) parts.push(BACK_WORDS.liked + av.like.trim());
  const head = BACK_WORDS.adv.replace('{by}', av.by || 'name not given').replace('{on}', on).replace('{what}', av.answer === 'approve' ? BACK_WORDS.approve : BACK_WORDS.change);
  return (pub ? pub + '\n\n' : '') + head + '.' + (parts.length ? ' ' + parts.join(' \u00b7 ') : '');
}
// ── GET /ads?publisher= · the whole tab in one answer ──
// v1.3.34 · SR-15: "banner>sidebar, banner>splash" → [['banner','sidebar'],['banner','splash']]; empty → the default; "none" → []
function bundlePairs(v, dflt) {
  let s = String(v == null ? '' : v).trim().toLowerCase();
  if (!s) s = String(dflt || 'banner>sidebar').trim().toLowerCase();
  if (s === 'none') return [];
  return s.split(/[,;\n]+/).map(x => x.split('>').map(y => y.trim())).filter(x => x.length === 2 && SHAPE_KEYS.includes(x[0]) && SHAPE_KEYS.includes(x[1]) && x[0] !== x[1]);
}
async function adsTab(run, url) {
  const C = run.cfg.collections, cfg = reviewCfg(run);
  const sc = await scope(run, url.searchParams.get('publisher'));
  const ids = await customerIds(run, sc);
  const [custRows, versions, sold, reviews] = await Promise.all([run.listAll(C.customers), versionsFor(run, ids), soldShapes(run, sc), reviewRows(run)]);
  const earlierIds = new Set();   // v1.3.63: ads a job record holds as an earlier round
  try { const rs = await jobDb(run).prepare('SELECT proofs FROM ad_jobs WHERE publisher_id = ? AND proofs LIKE ?').bind(sc.publisherId, '%"earlier"%').all();
    ((rs && rs.results) || []).forEach(r => { let ps = []; try { ps = JSON.parse(r.proofs || '[]'); } catch (e) {} ps.forEach(p => { if (p && p.state === 'earlier' && p.ad_id) earlierIds.add(p.ad_id); }); }); } catch (e) {}
  const mine = reviews.filter(r => r.publisher === sc.publisherId);
  // per ad+shape: the open or answered link item, the last decision, the last send-back note
  const link = {}, decided = {}, backNote = {}, reqs = {}, sent = {}, advAns = {}, openSent = {};   // v1.3.24: openSent   // v1.3.18: advAns, the advertiser's last answer per ad
  mine.forEach(r => { if (r.action !== RV_ACTION.request || r.status !== RV_STATUS.open) return;   // v1.3.5: open requests per customer and shape
    const k = r.customer + '|' + (r.data.shape || ''); (reqs[k] = reqs[k] || []).push(requestOut(r)); });
  mine.slice().sort((a, b) => String(a.createdOn).localeCompare(String(b.createdOn))).forEach(r => {
    const items = Array.isArray(r.data.items) ? r.data.items : [];
    items.forEach(it => { const k = it.adId + '|' + it.shape;
      if (r.action === RV_ACTION.ask && r.data.answeredAt && it.answer) advAns[k] = { at: r.data.answeredAt, by: r.data.answeredBy || '', answer: it.answer, like: it.like || '', change: it.change || '' };   // v1.3.18
      if (r.action === RV_ACTION.ask && (r.status === RV_STATUS.open || r.status === RV_STATUS.answered))
        link[k] = { reviewId: r.id, status: r.status, sentBy: r.sentBy, sentAt: r.data.sentAt || r.createdOn, openedAt: r.data.openedAt || null, until: r.expires,
          url: r.token ? cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + r.token : null,   // v1.3.1
          answeredAt: r.data.answeredAt || null, answeredBy: r.data.answeredBy || null, answer: it.answer || null, like: it.like || '', change: it.change || '', files: it.files || [] };
      if (r.action === RV_ACTION.sendApproval) {                       // v1.3.9: an approval link out to the publisher (or a test)
        if (r.status === RV_STATUS.open && !(r.expires && new Date(r.expires).getTime() < Date.now()) && !it.decision)   // v1.3.24: a list of every open one
          (openSent[k] = openSent[k] || []).push({ reviewId: r.id, proofs: items.filter(o => o.shape === it.shape).length, proof: it.proof || '', otherAds: items.filter(o => o.adId !== it.adId).length, to: r.data.sentTo || '', toName: r.data.sentToName || '', test: !!r.data.test, sentBy: r.sentBy, sentAt: r.data.sentAt || r.createdOn, openedAt: r.data.openedAt || null, until: r.expires,
            url: r.token ? cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + r.token : null });
        return; }
      if (r.action !== RV_ACTION.ask) { decided[k] = { action: r.action, by: r.sentBy, at: r.createdOn, inbxify: r.data.by === 'inbxify', via: r.data.via || '' }; delete openSent[k]; }
      if (r.action === RV_ACTION.back) { const av = advAns[k] && String(advAns[k].at) <= String(r.createdOn) ? advAns[k] : null;   // v1.3.18
        backNote[k] = { note: backWords(r.note, av), publisherNote: r.note || '', advertiser: av, by: r.sentBy, at: r.createdOn }; } });
  });
  Object.keys(openSent).forEach(k => { const all = openSent[k].slice().reverse(), top = all[0];   // v1.3.24: newest first; sent = the newest, with the count and the list
    sent[k] = Object.assign({}, top, { links: all.length, otherAds: all.reduce((n, x) => n + (x.otherAds || 0), 0), all }); });
  const customers = custRows.filter(c => ids.has(c.id) && !c.isArchived && !c.isDraft).map(c => {
    const v = versions[c.id] || { current: {}, versions: {}, problems: ['ix-issue-data had no answer for this customer.'] };
    const shapes = {};
    SHAPE_KEYS.forEach(shape => {
      const cur = (v.current || {})[shape] || null, list = ((v.versions || {})[shape] || []).filter(x => x.id === cur || !earlierIds.has(x.id)).map(x => {   // v1.3.63
        const k = x.id + '|' + shape, ap = keyOf(x.approval || ''), rl = x.runLog || {}, ranTo = rl.to || null, ranFrom = rl.from || null;
        let state;
        if (x.id === cur) state = 'current';
        else if (ap === keyOf(ADS_TAB.approval.notApproved)) state = 'idea';   // v1.3.28: kept, never runs, never waiting
        else if (ap === keyOf(ADS_TAB.approval.sentBack)) state = 'back';
        else if (ap === keyOf(ADS_TAB.approval.approved)) {
          if (x.archived || ranTo || ranFrom) state = 'earlier';
          else if (dayOf(x.createdOn) < ADS_TAB.pointerCutoff) state = 'earlier';   // ran before the log existed; dates unknown
          else state = 'ready';
        } else state = link[k] ? (link[k].status === RV_STATUS.answered ? 'answered' : 'adv') : 'needs';
        const ago = ranTo ? monthsAgo(dayOf(ranTo)) : null;
        const stale = state === 'earlier' && (ago === null || ago >= cfg.staleMonths);
        return { id: x.id, name: x.name, picture: x.picture, approval: x.approval || '', archived: !!x.archived, createdOn: x.createdOn, state,
          ranFrom, ranTo, monthsAgo: ago, stale, decided: decided[k] || null, link: link[k] || null, sentBack: backNote[k] || null,
          sent: (state === 'needs' || state === 'adv' || state === 'answered' || state === 'back') ? (sent[k] || null) : null };
      });
      shapes[shape] = { sold: !!((sold[c.id] || {})[shape]), current: cur, versions: list,
        requests: (reqs[c.id + '|' + shape] || []).sort((a, b) => String(a.askedAt).localeCompare(String(b.askedAt))) };   // v1.3.5
    });
    return { id: c.id, name: String(fd(c).name || ''), brand: brandOf(fd(c)), shapes, problems: v.problems || [] };   // v1.3.7: the brand record
  }).sort((a, b) => a.name.localeCompare(b.name));
  const pc = await publisherCard(run, sc.publisherId).catch(() => null);   // v1.3.9: who an approval email goes to, and who is asking
  const bundles = {};   // v1.3.34: SR-15 shape bundles per title
  sc.tas.forEach(t => { bundles[t.id] = bundlePairs(fd(t)[JOIN.ta.bundles], run.cfg.shapeBundleDefault); });
  let orphans = [];                                                    // v1.3.58: ads with no customer, for inbxify staff
  const noCust = run.who && run.who.staff ? (await run.listAll(C.ads)).filter(a => !a.isArchived && !refId(fd(a)[JOIN.ad.customer])) : [];
  const keepOrph = []; for (const a of noCust) if (!(await isHouseOrDefault(run, a))) keepOrph.push(a);   // v1.3.61
  if (run.who && run.who.staff) orphans = keepOrph.map(a => {
    const t = refIds(fd(a)[JOIN.ad.titles]); if (t.length && !t.some(x => sc.taIds.has(x))) return null;
    return { id: a.id, name: String(fd(a).name || a.id), picture: adPicture(a, 'banner') || adPicture(a, 'sidebar') || adPicture(a, 'splash'), createdOn: a.createdOn || null, noTitle: !t.length };
  }).filter(Boolean).sort((a, b) => String(b.createdOn).localeCompare(String(a.createdOn)));
  return { ok: true, publisher: sc.publisherId, shapes: SHAPE_KEYS.map(k => ({ key: k, label: ADS_TAB.shapes[k].label })),
    staleMonths: cfg.staleMonths, linkDays: cfg.linkDays, customers, bundles, orphans,
    contact: pc ? { person: pc.person, email: pc.email } : { person: '', email: '' }, you: run.who ? { email: run.who.email || '', staff: !!run.who.staff } : null };
}

// ── POST /ads/<adId>/decide · one choice on one version, through Scenario G and 114, logged ──
async function hook(run, url, bodyObj) {
  let res, j = null, txt = '';
  try { res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bodyObj) }); txt = await res.text(); j = JSON.parse(txt); }
  catch (e) { if (!res) throw httpErr(502, 'Make did not answer: ' + ((e && e.message) || e)); }
  if (!res.ok || !j || j.ok === false) throw httpErr(502, 'Make answered ' + (res ? res.status : '?') + (j && j.error ? ': ' + j.error : txt ? ': ' + txt.slice(0, 200) : '.'));
  return j;
}
async function isHouseOrDefault(run, ad) {                             // v1.3.61: house and default ads have no customer on purpose
  const f = fd(ad), A = JOIN.ad;
  if (f['house-kind'] || f[A.isDefault]) return true;
  const t = f[A.type] ? await run.optLabel(run.cfg.collections.ads, A.type, f[A.type]).catch(() => '') : '';
  return /^house/i.test(String(t || ''));
}
async function adContext(run, adId, publisherId, opts) {             // v1.3.58: opts.orphanOk (delete, staff) takes an ad with no customer
  const C = run.cfg.collections, A = JOIN.ad;
  const ad = await run.getItem(C.ads, adId); if (!ad) throw httpErr(404, 'Ad not found.');
  const cust = refId(fd(ad)[A.customer]);
  if (!cust && opts && opts.orphanOk && run.who && run.who.staff && await isHouseOrDefault(run, ad)) throw httpErr(400, 'That is a house or default ad. It has no customer on purpose and is not deleted here.');   // v1.3.61
  if (!cust && opts && opts.orphanOk && run.who && run.who.staff) {
    const sc = await scope(run, publisherId), titles = refIds(fd(ad)[A.titles]);
    if (titles.length && !titles.some(t => sc.taIds.has(t))) throw httpErr(403, 'That ad\'s titles are not this publisher\'s.');
    const ta = sc.taById.get(titles.find(t => sc.taIds.has(t))) || sc.tas[0];
    return { ad, cust: null, custRow: null, sc, titleSlug: String(fd(ta).slug || ''), titleName: String(fd(ta).name || '') };
  }
  if (!cust) throw httpErr(400, 'That ad has no customer.');
  const sc = await scope(run, publisherId);
  const ids = await customerIds(run, sc); if (!ids.has(cust)) throw httpErr(403, 'That ad\'s customer is not this publisher\'s.');
  const custRow = await run.getItem(C.customers, cust); if (!custRow) throw httpErr(404, 'The ad\'s customer was not found.');
  const custTitles = refIds(fd(custRow)[JOIN.customer.titles]).filter(t => sc.taIds.has(t));
  const ta = sc.taById.get(custTitles[0]) || sc.tas[0];
  return { ad, cust, custRow, sc, titleSlug: String(fd(ta).slug || ''), titleName: String(fd(ta).name || '') };
}
async function decide(run, adId, b, o) {                           // o (v1.3.9): { sentBy, data } from the email link; never from a request body
  const C = run.cfg.collections, A = JOIN.ad;
  const shape = String(b.shape || ''), action = String(b.action || ''), note = String(b.note || '').trim();
  if (!ADS_TAB.shapes[shape]) throw httpErr(400, 'Unknown shape.');
  if (!DECIDE[action]) throw httpErr(400, 'Unknown action.');
  if (action === 'send-back' && !note) throw httpErr(400, 'A send-back needs a note: say what to change.');
  const asInbxify = !o && b.as === 'inbxify' && !!(run.who && run.who.staff);   // v1.3.9: inbxify's own approval, not the publisher's
  const X = await adContext(run, adId, b.publisher), S = ADS_TAB.shapes[shape], f = fd(X.ad);
  const apMap = await run.optMap(C.ads, S.approval), cur = keyOf(apMap.get(f[S.approval]) || '');
  const isCurrent = refId(fd(X.custRow)[S.pointer]) === adId;
  const archivedRow = keyOf(await run.optLabel(C.ads, A.status, f[A.status])) === 'archived';
  const rl = parseData(f[ADS_TAB.runLog])[shape] || {}, ago = rl.to ? monthsAgo(dayOf(rl.to)) : null;
  const ranBefore = !!(rl.to || rl.from) || archivedRow || dayOf(X.ad.createdOn) < ADS_TAB.pointerCutoff;
  const stale = ranBefore && (ago === null || ago >= reviewCfg(run).staleMonths);
  if (isCurrent) throw httpErr(400, 'That version is live now. Make another version current first.');
  if ((action === 'make-current' || action === 'restore-hold') && cur !== keyOf(ADS_TAB.approval.approved)) throw httpErr(400, 'Only an approved version can be made current or held.');
  if ((action === 'make-current' || action === 'restore-hold') && stale) throw httpErr(400, 'That version last ran ' + (ago === null ? 'at an unknown date' : ago + ' months ago') + '. Use Restore for review so it gets a fresh OK first.');
  // 1 · approval, through Scenario G (approveAd)
  let unconfirmed = [];
  const want = action === 'send-back' ? ADS_TAB.approval.sentBack : action === 'restore-review' ? ADS_TAB.approval.pending
             : (action === 'approve-current' || action === 'approve-hold') ? ADS_TAB.approval.approved : null;
  if (want && cur !== keyOf(want)) {
    const optId = await run.optId(C.ads, S.approval, want), g = needHook(run, 'studio', 'Scenario G');
    const body = { action: 'approveAd', titleSlug: X.titleSlug, adItemId: adId };
    SHAPE_KEYS.forEach(k => { body[ADS_TAB.shapes[k].gKey] = k === shape ? optId : ''; });
    const j = await hook(run, g, body);
    if (refId((j.fieldData || {})[S.approval]) !== optId) unconfirmed.push(S.approval);
    run.writes++;
  }
  // 2 · an archived row coming back: Status → Active (ix-sales writes this one field; G has no status route — S8 handover note)
  if (archivedRow && (action === 'restore-hold' || action === 'restore-review' || action === 'make-current')) {
    const active = await run.optId(C.ads, A.status, 'Active');
    const w = await run.patch(C.ads, adId, { [A.status]: active }); unconfirmed = unconfirmed.concat(w.unconfirmed);
  }
  // 3 · the pointer, through Scenario 114 (which then calls /run-log here)
  if (action === 'approve-current' || action === 'make-current') {
    const h = needHook(run, 'updateCustomer', 'Scenario 114');
    const j = await hook(run, h, { customerId: X.cust, fieldData: { [S.k114]: adId }, publish: true });   // v1.3.2: inside fieldData
    if (refId((j.fieldData || {})[S.pointer]) !== adId) unconfirmed.push(S.pointer);
    run.writes++;
  }
  // 4 · the log row
  const log = await createReview(run, { action: DECIDE[action], status: RV_STATUS.done, publisher: X.sc.publisherId, customer: X.cust, customerName: String(fd(X.custRow).name || ''),
    sentBy: (o && o.sentBy) || (asInbxify ? APPROVAL_WORDS.byInbxify(run.actor()) : run.actor()), note: action === 'send-back' ? note : '',
    data: Object.assign({ at: iso(), items: [{ adId, shape, name: String(f.name || ''), from: apMap.get(f[S.approval]) || '', to: want || apMap.get(f[S.approval]) || '', madeCurrent: action === 'approve-current' || action === 'make-current' }] },
      asInbxify ? { by: 'inbxify', via: 'override' } : {}, (o && o.data) || {}) });
  // v1.3.23: every other open approval link for this ad and shape takes the same decision
  let linksClosed = [];
  if (action === 'approve-current' || action === 'approve-hold' || action === 'send-back')
    linksClosed = await closeOtherLinks(run, adId, shape, action, note, (o && o.data && o.data.linkId) || '').catch(e => { run.warn('The decision stands, but other approval links for it could not be closed: ' + e.message); return []; });
  // v1.3.58: the proof takes the verdict; the job ends only when every sent proof has one (Ad Job Model rule 1)
  const vWho = { by: (o && o.sentBy) || run.actor(), role: o ? 'publisher' : (run.who && run.who.staff ? 'inbxify' : 'publisher') };
  if (action === 'approve-current' || action === 'approve-hold' || action === 'make-current') await jobVerdict(run, [adId], Object.assign({ verdict: 'approved' }, vWho));
  else if (action === 'send-back') await jobVerdict(run, [adId], Object.assign({ changes: true, note }, vWho));
  return { ok: true, ad: adId, shape, action, logged: log.id, by: asInbxify ? 'inbxify' : '', linksClosed, unconfirmed: unconfirmed.concat(log.unconfirmed.map(k => 'log:' + k)) };
}
async function closeOtherLinks(run, adId, shape, action, note, exceptId) {
  const coll = (run.cfg.collections || {}).reviews; if (!/^[0-9a-f]{24}$/.test(coll || '')) return [];
  run.memo.delete('list:' + coll);   // read fresh: an earlier decision in this same request may have just changed a link
  const rows = (await reviewRows(run)).filter(r => r.id !== exceptId && r.action === RV_ACTION.sendApproval && r.status === RV_STATUS.open &&
    (r.data.items || []).some(it => it.adId === adId && it.shape === shape && !it.decision));
  if (!rows.length) return [];
  const doneId = await run.optId(coll, RV.status, RV_STATUS.done), out = [];
  for (const r of rows) {
    const items = (r.data.items || []).map(it => it.adId === adId && it.shape === shape && !it.decision
      ? Object.assign({}, it, { decision: action, note: action === 'send-back' ? note.slice(0, 4000) : '', decidedAt: iso(), decidedElsewhere: true }) : it);
    const all = items.every(it => it.decision);
    const data = Object.assign({}, r.data, { items, decidedAt: all ? iso() : (r.data.decidedAt || null) }), fields = { [RV.data]: JSON.stringify(data) };
    if (all) fields[RV.status] = doneId;
    await patchReview(run, r.id, fields); out.push(r.id);
  }
  return out;
}

// ── POST /ads/ask · one link for every ad the publisher marked for a customer ──
async function ask(run, b) {
  const C = run.cfg.collections, cfg = reviewCfg(run);
  const items = Array.isArray(b.items) ? b.items.filter(i => i && /^[0-9a-f]{24}$/.test(i.adId || '') && ADS_TAB.shapes[i.shape]) : [];
  if (!items.length) throw httpErr(400, 'Name at least one ad and shape.');
  const first = await adContext(run, items[0].adId, b.publisher);
  const A = JOIN.ad, named = [];
  for (const it of items) {
    const ad = it.adId === first.ad.id ? first.ad : await run.getItem(C.ads, it.adId);
    if (!ad || refId(fd(ad)[A.customer]) !== first.cust) throw httpErr(400, 'Every ad in one link must belong to the same customer.');
    named.push({ adId: it.adId, shape: it.shape, name: String(fd(ad).name || ''), answer: null, like: '', change: '', said: '', files: [] });
  }
  const token = randomToken(), expires = new Date(Date.now() + cfg.linkDays * 86400000);
  const link = cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + token;
  const pub = await run.getItem(C.publishers, first.sc.publisherId), pf = fd(pub || {});
  const personSlug = await slugByName(run, C.publishers, PUB_FIELDS.person).catch(() => null);
  const person = personSlug ? String(pf[personSlug] || '').trim() : '', company = String(pf.name || '').trim();
  const until = expires.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const row = await createReview(run, { action: RV_ACTION.ask, status: RV_STATUS.open, publisher: first.sc.publisherId, customer: first.cust, customerName: String(fd(first.custRow).name || ''),
    token, expires: expires.toISOString(), sentBy: run.actor(), data: { sentAt: iso(), openedAt: null, answeredAt: null, answeredBy: null, title: first.titleName, items: named } });
  return { ok: true, reviewId: row.id, token, link, until: expires.toISOString(), subject: REVIEW_WORDS.subject(first.titleName || company),
    message: REVIEW_WORDS.message({ count: named.length, customer: String(fd(first.custRow).name || ''), link, until, person: person || company, company }), unconfirmed: row.unconfirmed };
}

// ── POST /run-log (X-IX-Key) · Scenario 114 reports a customer's pointers before and after its write ──
async function runLog(run, b) {
  const C = run.cfg.collections, before = b.before || {}, after = b.after || {}, today = dayOf(iso()), changed = [];
  if (!/^[0-9a-f]{24}$/.test(b.customerId || '')) throw httpErr(400, 'Missing customerId.');
  const touch = {};                                                   // adId → { shape: {from,to} patch }
  SHAPE_KEYS.forEach(shape => { const S = ADS_TAB.shapes[shape], was = refId(before[S.k114] || before[S.pointer]), now = refId(after[S.k114] || after[S.pointer]);
    if (was === now) return; changed.push(shape);
    if (was) (touch[was] = touch[was] || {})[shape] = { to: today };
    if (now) (touch[now] = touch[now] || {})[shape] = { from: today, to: null }; });
  const results = [];
  for (const adId of Object.keys(touch)) {
    const ad = await run.getItem(C.ads, adId); if (!ad) { run.warn('Run Log: ADS ' + adId + ' was not found.'); continue; }
    const log = parseData(fd(ad)[ADS_TAB.runLog]);
    Object.keys(touch[adId]).forEach(shape => { const cur = log[shape] || {}, p = touch[adId][shape];
      log[shape] = p.from ? { from: p.from, to: null } : { from: cur.from || null, to: p.to }; });
    const w = await run.patch(C.ads, adId, { [ADS_TAB.runLog]: JSON.stringify(log) });
    results.push({ ad: adId, runLog: log, unconfirmed: w.unconfirmed });
  }
  return { ok: true, customer: b.customerId, changed, written: results };
}

// ── v1.3.5 · requests for new ads (PUBLISHER REVIEWS, Action "Request new ad") ──
function requestOut(r) {
  const d = r.data || {};
  return { id: r.id, customerId: r.customer, shape: d.shape || '', wantedBy: d.wantedBy || null, note: d.note || '', files: Array.isArray(d.files) ? d.files : [],
    askedAt: d.askedAt || r.createdOn, sentBy: r.sentBy, requestId: d.requestId || null };
}
function cleanFiles(list) {
  return (Array.isArray(list) ? list : []).filter(f => f && /^https:\/\//.test(f.url || '')).slice(0, REQUEST_LIMITS.files)
    .map(f => ({ name: String(f.name || 'file').slice(0, 200), url: String(f.url) }));
}
async function createRequests(run, b) {
  const C = run.cfg.collections;
  const sc = await scope(run, b.publisher);
  const customer = String(b.customer || '');
  if (!/^[0-9a-f]{24}$/.test(customer)) throw httpErr(400, 'Missing or malformed customer.');
  const ids = await customerIds(run, sc); if (!ids.has(customer)) throw httpErr(403, 'That customer is not this publisher\'s.');
  const shapes = [...new Set((Array.isArray(b.shapes) ? b.shapes : []).map(String))].filter(k => ADS_TAB.shapes[k]);
  if (!shapes.length) throw httpErr(400, 'Tick at least one ad.');
  const note = String(b.note || '').trim().slice(0, REQUEST_LIMITS.note);
  if (!note) throw httpErr(400, 'A note is needed: say what the new ads should say or show.');
  const wantedBy = /^\d{4}-\d{2}-\d{2}$/.test(String(b.wantedBy || '')) ? String(b.wantedBy) : null;
  const files = cleanFiles(b.files);
  const custRow = await run.getItem(C.customers, customer); if (!custRow) throw httpErr(404, 'Customer not found.');
  const requestId = randomToken().slice(0, 12), askedAt = iso(), out = [], unconfirmed = [];
  for (const shape of shapes) {
    const row = await createReview(run, { action: RV_ACTION.request, status: RV_STATUS.open, publisher: sc.publisherId, customer, customerName: String(fd(custRow).name || ''),
      sentBy: run.actor(), data: { kind: 'request', requestId, shape, wantedBy, note, files, askedAt } });
    out.push({ id: row.id, shape }); row.unconfirmed.forEach(k => unconfirmed.push(shape + ':' + k));
  }
  return { ok: true, requestId, requests: out, unconfirmed };
}
async function requestRow(run, id) {
  const r = (await reviewRows(run)).find(x => x.id === id);
  if (!r || r.action !== RV_ACTION.request) throw httpErr(404, 'Request not found.');
  return r;
}
async function withdrawRequest(run, id, b) {
  const r = await requestRow(run, id);
  run.allow(r.publisher);
  if (b && b.publisher && b.publisher !== r.publisher) throw httpErr(403, 'That request is not this publisher\'s.');
  if (r.status !== RV_STATUS.open) throw httpErr(409, 'That request is no longer open (' + (r.status || 'no status') + ').');
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const data = Object.assign({}, r.data, { withdrawnAt: iso(), withdrawnBy: run.actor() });
  const w = await patchReview(run, id, { [RV.status]: await run.optId(coll, RV.status, RV_STATUS.withdrawn), [RV.data]: JSON.stringify(data) });
  return { ok: true, id, status: RV_STATUS.withdrawn, unconfirmed: w.unconfirmed };
}
async function withdrawApproval(run, b) {                            // v1.3.17 · take back the approval email(s) for one ad, keep the ad
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff take back an approval email.');
  if (!/^[0-9a-f]{24}$/.test((b && b.adId) || '')) throw httpErr(400, 'Name the ad.');
  const ctx = await adContext(run, b.adId, b.publisher), now = Date.now();
  const pick = Array.isArray(b.reviewIds) ? b.reviewIds.filter(x => /^[0-9a-f]{24}$/.test(x)) : null;   // v1.3.24: only these, when named
  const open = (await reviewRows(run)).filter(r => r.action === RV_ACTION.sendApproval && r.status === RV_STATUS.open && r.publisher === ctx.sc.publisherId &&
    !(r.expires && new Date(r.expires).getTime() < now) && (Array.isArray(r.data.items) ? r.data.items : []).some(it => it.adId === b.adId) && (!pick || pick.includes(r.id)));
  if (pick && !pick.length) throw httpErr(400, 'Tick at least one email to take back.');
  if (!open.length) throw httpErr(409, 'No approval email for this ad is still open. Nothing was changed.');
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS'), wd = await run.optId(coll, RV.status, RV_STATUS.withdrawn);
  const otherAds = [], unconfirmed = [];
  for (const r of open) {
    const data = Object.assign({}, r.data, { withdrawnAt: iso(), withdrawnBy: run.actor() });
    const w = await patchReview(run, r.id, { [RV.status]: wd, [RV.data]: JSON.stringify(data) });
    (w.unconfirmed || []).forEach(x => unconfirmed.push(x));
    await closeKids(run, r.id, RV_STATUS.withdrawn).catch(e => run.warn('The email is taken back, but its client link could not be closed: ' + e.message));   // v1.3.28
    r.data.items.filter(it => it.adId !== b.adId).forEach(it => otherAds.push({ adId: it.adId, shape: it.shape, name: it.name || '' }));
  }
  await jobSyncAds(run, [b.adId].concat(otherAds.map(o => o.adId)), 'saved');   // v1.3.52
  return { ok: true, links: open.length, otherAds, unconfirmed };
}
async function doneRequest(run, id, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff close a request (Ad Maker does, on Save).');
  const r = await requestRow(run, id);
  if (r.status !== RV_STATUS.open) return { ok: true, id, status: r.status, note: 'Already ' + (r.status || 'closed') + '; nothing written.' };
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const adIds = (Array.isArray(b && b.adIds) ? b.adIds : []).filter(x => /^[0-9a-f]{24}$/.test(x)).slice(0, 20);
  const data = Object.assign({}, r.data, { doneAt: iso(), doneBy: run.actor(), adIds });
  const w = await patchReview(run, id, { [RV.status]: await run.optId(coll, RV.status, RV_STATUS.done), [RV.data]: JSON.stringify(data) });
  return { ok: true, id, status: RV_STATUS.done, unconfirmed: w.unconfirmed };
}
function reqOrder(a, b) { return String(a.wantedBy || '9999').localeCompare(String(b.wantedBy || '9999')) || String(a.askedAt).localeCompare(String(b.askedAt)); }
async function listRequests(run, url) {
  const C = run.cfg.collections;
  const sc = await scope(run, url.searchParams.get('publisher'));
  const [rows, custRows, pub] = await Promise.all([reviewRows(run), run.listAll(C.customers), publisherCard(run, sc.publisherId)]);
  const names = new Map(custRows.map(c => [c.id, String(fd(c).name || '')]));
  const list = rows.filter(r => r.publisher === sc.publisherId && r.action === RV_ACTION.request && r.status === RV_STATUS.open)
    .map(r => Object.assign(requestOut(r), { customer: names.get(r.customer) || '', askedBy: pub.person || pub.company }))
    .sort(reqOrder);
  const back = {};   // v1.3.6: the latest send-back note per ad and shape
  rows.filter(r => r.publisher === sc.publisherId && r.action === RV_ACTION.back).sort((a, b) => String(a.createdOn).localeCompare(String(b.createdOn)))
    .forEach(r => (Array.isArray(r.data.items) ? r.data.items : []).forEach(it => { if (it && it.adId) back[it.adId + '|' + it.shape] = { adId: it.adId, shape: it.shape, note: r.note, by: r.sentBy, at: r.createdOn }; }));
  return { ok: true, publisher: sc.publisherId, requests: list, sentBack: Object.values(back) };
}
async function requestCounts(run) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Staff only.');
  const C = run.cfg.collections;
  const rows = (await reviewRows(run)).filter(r => r.action === RV_ACTION.request && r.status === RV_STATUS.open && r.publisher);
  const out = {};
  if (!rows.length) return { ok: true, publishers: out };
  const [tas, custRows] = await Promise.all([run.listAll(C.titles), run.listAll(C.customers)]);
  const custById = new Map(custRows.map(c => [c.id, c]));
  const byPub = {}; rows.forEach(r => { (byPub[r.publisher] = byPub[r.publisher] || []).push(requestOut(r)); });
  Object.keys(byPub).forEach(pid => {
    const list = byPub[pid].sort(reqOrder), oldest = list[0];
    const mine = tas.filter(t => !t.isArchived && refId(fd(t)[JOIN.ta.publisher]) === pid).sort((a, b) => String(fd(a).name || '').localeCompare(String(fd(b).name || '')));
    const custTitles = refIds(fd(custById.get(oldest.customerId) || {})[JOIN.customer.titles]);
    const ta = mine.find(t => custTitles.includes(t.id)) || mine[0] || null;
    out[pid] = { open: list.length, oldest: { id: oldest.id, customerId: oldest.customerId }, titleSlug: ta ? String(fd(ta).slug || '') : '' };
  });
  return { ok: true, publishers: out };
}
async function requestFile(run, b) {
  await scope(run, b.publisher);
  const key = run.env.UPLOADCARE_PUB_KEY; if (!key) throw httpErr(500, 'UPLOADCARE_PUB_KEY is not set on this Worker.');
  const data = String(b.data || '').replace(/^data:[^,]*,/, '');
  if (!data) throw httpErr(400, 'No file was sent.');
  let bytes; try { const bin = atob(data); bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); }
  catch (e) { throw httpErr(400, 'The file could not be read.'); }
  if (bytes.length > REQUEST_LIMITS.fileBytes) throw httpErr(413, 'That file is too big (20 MB at most).');
  const name = String(b.name || 'file').slice(0, 200), type = String(b.type || 'application/octet-stream').slice(0, 100);
  const up = new FormData(); up.append('UPLOADCARE_PUB_KEY', key); up.append('UPLOADCARE_STORE', 'auto'); up.append('file', new Blob([bytes], { type }), name);
  const res = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: up });
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || !j.file) throw httpErr(502, 'The upload did not land (Uploadcare ' + res.status + ').');
  return { ok: true, name, url: 'https://ucarecdn.com/' + j.file + '/', size: bytes.length };
}

// ── the advertiser review page (no login; the token is the key) ──
async function reviewByToken(run, token) {
  if (!/^[0-9a-f]{32}$/.test(token || '')) throw httpErr(404, 'This link is not one we made.');
  const r = (await reviewRows(run)).find(x => x.token === token && (x.action === RV_ACTION.ask || x.action === RV_ACTION.sendApproval));
  if (!r) throw httpErr(404, 'This link is not one we made.');
  const expired = r.status === RV_STATUS.expired || (r.expires && new Date(r.expires).getTime() < Date.now());
  return { r, expired };
}
async function publisherCard(run, publisherId) {
  const C = run.cfg.collections, pub = await run.getItem(C.publishers, publisherId), pf = fd(pub || {});
  const slug = async n => await slugByName(run, C.publishers, n).catch(() => null);
  const [ps, es, ls] = await Promise.all([slug(PUB_FIELDS.person), slug(PUB_FIELDS.email), slug(PUB_FIELDS.logo)]);
  const logo = ls ? pf[ls] : null;
  return { id: publisherId, company: String(pf.name || '').trim(), person: ps ? String(pf[ps] || '').trim() : '', email: es ? String(pf[es] || '').trim() : '',
    logo: logo && typeof logo === 'object' ? (logo.url || null) : (typeof logo === 'string' ? logo : null) };
}
async function reviewGet(run, token) {
  const { r, expired } = await reviewByToken(run, token);
  if (r.action === RV_ACTION.sendApproval) return approvalGet(run, r, expired);   // v1.3.9
  const pub = await publisherCard(run, r.publisher);
  if (expired) return { ok: true, expired: true, publisher: pub, linkDays: reviewCfg(run).linkDays };
  const C = run.cfg.collections, cust = await run.getItem(C.customers, r.customer);
  const v = (await issueData(run, '/customer-ads?archived=1&customer=' + r.customer));
  const ads = await Promise.all((r.data.items || []).map(it => run.getItem(C.ads, it.adId).catch(() => null))), sizes = setSizes(r.data.items || []);   // v1.3.28: a row saved a moment ago has its picture here
  const items = (r.data.items || []).map((it, i) => { const row = (((v.versions || {})[it.shape]) || []).find(x => x.id === it.adId);
    return { adId: it.adId, shape: it.shape, label: (ADS_TAB.shapes[it.shape] || {}).label || it.shape, name: it.name || (row && row.name) || '', picture: adPicture(ads[i], it.shape) || (row ? row.picture : null),
      text: it.shape === 'text' ? adText(ads[i]) : null, proof: it.proof || '', setSize: sizes[it.shape] || 1,   // v1.3.28
      answer: it.answer || null, like: it.like || '', change: it.change || '', files: it.files || [] }; });
  if (r.data.closedAt || r.status === RV_STATUS.withdrawn) return { ok: true, kind: 'advertiser', closed: true, expired: false, publisher: pub, items: [] };   // v1.3.28: the publisher has decided
  if (!r.data.openedAt) { r.data.openedAt = iso(); await patchReview(run, r.id, { [RV.data]: JSON.stringify(r.data) }).catch(e => run.warn('Could not record the open: ' + e.message)); }
  return { ok: true, kind: 'advertiser', expired: false, publisher: pub, title: r.data.title || pub.company, customer: String(fd(cust || {}).name || ''), until: r.expires,
    answered: r.status === RV_STATUS.answered, answeredBy: r.data.answeredBy || null, items };
}
async function reviewAnswer(run, token, b) {
  const { r, expired } = await reviewByToken(run, token);
  if (r.action !== RV_ACTION.ask) throw httpErr(400, 'This link is for the publisher\'s decision, not an advertiser answer.');
  if (expired) throw httpErr(410, 'This link has expired.');
  const name = String(b.name || '').trim().slice(0, 120); if (!name) throw httpErr(400, 'Your name is needed.');
  const sent = Array.isArray(b.items) ? b.items : [], sz0 = setSizes(r.data.items || []);
  const items = (r.data.items || []).map(it => { const a = sent.find(x => x && x.adId === it.adId && x.shape === it.shape); if (!a) return it;
    const inSet = sz0[it.shape] > 1, answer = ['approve', 'change'].includes(a.answer) || (inSet && ['keep', 'delete'].includes(a.answer)) ? a.answer : null;   // v1.3.29: keep and delete on a proof
    return Object.assign({}, it, { answer, like: String(a.like || '').slice(0, 4000), change: String(a.change || '').slice(0, 4000), said: String(a.said || '').slice(0, 20000),
      files: (Array.isArray(a.files) ? a.files : []).filter(f => f && /^https:\/\//.test(f.url || '')).slice(0, 20).map(f => ({ name: String(f.name || '').slice(0, 200), url: f.url })) }); });
  if (!items.some(it => it.answer)) throw httpErr(400, 'Answer at least one ad.');
  const sizes = setSizes(items);                                       // v1.3.28: one proof of each set is picked
  Object.keys(sizes).filter(sh => sizes[sh] > 1).forEach(sh => { const lab = ((ADS_TAB.shapes[sh] || {}).label || sh).toLowerCase(), got = items.filter(it => it.shape === sh && it.answer), picks = got.filter(it => it.answer === 'approve' || it.answer === 'change');
    if (picks.length > 1) throw httpErr(400, 'Approve one ' + lab + ' to run, or ask for changes on one: not two.');
    if (got.length && !picks.length) throw httpErr(400, 'Choose the ' + lab + ' to run, or the one to use with changes.'); });   // v1.3.29
  if (r.data.closedAt || r.status === RV_STATUS.done || r.status === RV_STATUS.withdrawn) throw httpErr(409, 'The publisher has already decided on these ads, or the link was closed.');
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  const data = Object.assign({}, r.data, { items, answeredAt: iso(), answeredBy: name });
  const w = await patchReview(run, r.id, { [RV.data]: JSON.stringify(data), [RV.status]: await run.optId(coll, RV.status, RV_STATUS.answered) });
  let notify = null;
  if (r.data.parent) notify = await tellPublisher(run, r, items, name).catch(e => { run.warn('The answer is saved, but the publisher was not emailed: ' + ((e && e.message) || e)); return { sent: false, error: (e && e.message) || String(e) }; });
  await jobSyncAds(run, items.filter(i => i.answer).map(i => i.adId), 'answered');   // v1.3.52
  return { ok: true, answered: items.filter(i => i.answer).length, notify, unconfirmed: w.unconfirmed };
}
// v1.3.28 · the client answered on a link the publisher made from his approval link: email him his own link back
async function tellPublisher(run, kid, items, name) {
  const parent = (await reviewRows(run)).find(x => x.id === kid.data.parent);
  if (!parent || parent.status !== RV_STATUS.open || !parent.token) return { sent: false, error: 'The approval link is no longer open.' };
  const to = parent.data.sentTo || ''; if (!/@/.test(to)) return { sent: false, error: 'The approval link has no address.' };
  const cfg = reviewCfg(run), link = cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + parent.token;
  const cust = await run.getItem(run.cfg.collections.customers, kid.customer), customer = String(fd(cust || {}).name || 'the customer'), sizes = setSizes(items);
  const shapeWords = shapesPhrase(Object.keys(sizes).map(sh => ({ shape: sh }))) + (Object.keys(sizes).some(sh => sizes[sh] > 1) ? ' proofs' : items.length > 1 ? ' ads' : ' ad');
  const lines = Object.keys(sizes).map(sh => { const label = (ADS_TAB.shapes[sh] || {}).label || sh, got = items.filter(it => it.shape === sh && it.answer);
    if (!got.length) return CLIENT_WORDS.none(label);
    return got.map(it => (CLIENT_WORDS[it.answer] || CLIENT_WORDS.change)({ label, proof: it.proof }) + (it.answer === 'change' && (it.change || '').trim() ? '\n' + CLIENT_WORDS.changes + it.change.trim() : '')).join('\n'); });
  const subject = CLIENT_WORDS.subject({ who: name, shapeWords, customer }).slice(0, MAIL_SUBJECT_MAX);
  const text = lines.join('\n\n') + '\n\n' + CLIENT_WORDS.final + '\n\n' + CLIENT_WORDS.button + ': ' + link + '\n\n' + APPROVAL_WORDS.signoff;
  const html = mailShell(lines.map(x => '<p style="' + MAIL_P + 'white-space:pre-line;">' + escH(x) + '</p>').join('') + '<p style="' + MAIL_P + '">' + escH(CLIENT_WORDS.final) + '</p>' +
    '<p style="margin:8px 0 24px;"><a href="' + escH(link) + '" style="display:inline-block;padding:14px 24px;background:#22252B;color:#FFFFFF;border-radius:3px;font:600 16px/1 Helvetica,Arial,sans-serif;text-decoration:none;">' + escH(CLIENT_WORDS.button) + '</a></p>' +
    '<p style="' + MAIL_P + 'margin:0;">' + escH(APPROVAL_WORDS.signoff) + '</p>');
  const m = await sendMail(run, { to, subject, html, text }, false);
  return { sent: true, id: m.id, to };
}
async function reviewTranscribe(run, token, request) {
  const { expired } = await reviewByToken(run, token); if (expired) throw httpErr(410, 'This link has expired.');
  const cfg = reviewCfg(run);
  if (!run.env.AI || typeof run.env.AI.run !== 'function') throw httpErr(500, 'The AI binding (Workers AI) is not set on this Worker.');
  const buf = await request.arrayBuffer();
  if (!buf.byteLength) throw httpErr(400, 'No audio was sent.');
  if (buf.byteLength > cfg.maxAudioBytes) throw httpErr(413, 'That recording is too long. Keep it under a few minutes.');
  let b64 = ''; const bytes = new Uint8Array(buf); for (let i = 0; i < bytes.length; i += 0x8000) b64 += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); b64 = btoa(b64);
  let said = '';
  try { const r = await run.env.AI.run(cfg.transcribeModel, { audio: b64 }); said = String((r && (r.text || (r.result && r.result.text))) || '').trim(); }
  catch (e) { throw httpErr(502, 'Transcription failed: ' + ((e && e.message) || e)); }
  if (!said) return { ok: true, said: '', like: '', change: '', note: 'We could not hear anything. Try again, or type instead.' };
  return { ok: true, said, like: '', change: said };   // v1.3.4: the transcript is the message; no summary
}
async function reviewFile(run, token, request) {
  const { expired } = await reviewByToken(run, token); if (expired) throw httpErr(410, 'This link has expired.');
  const cfg = reviewCfg(run), key = run.env.UPLOADCARE_PUB_KEY;
  if (!key) throw httpErr(500, 'UPLOADCARE_PUB_KEY is not set on this Worker.');
  let form; try { form = await request.formData(); } catch (e) { throw httpErr(400, 'Send the file as multipart form data, field "file".'); }
  const file = form.get('file'); if (!file || typeof file === 'string') throw httpErr(400, 'No file was sent.');
  if (file.size > cfg.maxFileBytes) throw httpErr(413, 'That file is too big (20 MB at most).');
  const up = new FormData(); up.append('UPLOADCARE_PUB_KEY', key); up.append('UPLOADCARE_STORE', 'auto'); up.append('file', file, file.name || 'file');
  const res = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: up });
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || !j.file) throw httpErr(502, 'The upload did not land (Uploadcare ' + res.status + ').');
  return { ok: true, name: file.name || 'file', url: 'https://ucarecdn.com/' + j.file + '/', size: file.size };
}
// ── v1.3.9 · approval by email: POST /ads/send-approval, the link's page data, POST /review/<token>/decide ──
function escH(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
async function sha256Hex(s) { const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function sendMail(run, mail, useLogin) {                        // through ix-members (it holds the Resend key); TOAST-TRUTH: sent only with a message id
  if (!run.env.MEMBERS || typeof run.env.MEMBERS.fetch !== 'function') throw httpErr(500, 'The MEMBERS service binding (to ix-members) is not set on this Worker.');
  const headers = { 'Content-Type': 'application/json' };
  const auth = useLogin && run.request ? (run.request.headers.get('Authorization') || '') : '';
  if (auth) headers.Authorization = auth;
  else { const secret = run.env.MAIL_KEY || run.env.WEBFLOW_WRITE_TOKEN; if (!secret) throw httpErr(500, 'Neither MAIL_KEY nor WEBFLOW_WRITE_TOKEN is set, so ix-sales cannot prove itself to ix-members.'); headers['X-IX-Service'] = await sha256Hex(MAIL_PROOF + secret); }
  let res, j = null;
  try { res = await run.env.MEMBERS.fetch(new Request('https://ix-members/send', { method: 'POST', headers, body: JSON.stringify(mail) })); j = await res.json().catch(() => null); }
  catch (e) { throw httpErr(502, 'ix-members did not answer: ' + ((e && e.message) || e)); }
  if (!res.ok || !j || !j.ok || !j.id) throw httpErr(502, 'The email was not sent: ' + ((j && j.error) || ('ix-members HTTP ' + res.status)) + (res.status === 404 ? ' (ix-members needs v1.1.1 for POST /send)' : ''));
  return { id: j.id, to: j.to };
}
function mailFrame(inner) {                                           // v1.3.21: the ground and the card, without <html>/<body> (the pop-up draws this)
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6EE;"><tr><td align="center" style="padding:32px 16px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #D9D2C3;border-radius:3px;"><tr><td style="padding:32px;">' + inner + '</td></tr></table></td></tr></table>';
}
function mailShell(inner) {
  return '<!doctype html><html><body style="margin:0;padding:0;background:#FAF6EE;">' + mailFrame(inner) + '</body></html>';
}
// v1.3.21 · HC-P-AMS6-1 · the approval email's body, one place for the email that is sent and the pop-up's copy.
// o: { message, pics:[{ shape, label, name, picture }], link, until }. frame:true puts the pop-up's marks in.
const MAIL_SIDE = { w: 240, gap: 24, upright: ['sidebar', 'splash'] };   // HC-P-AMS6-1 · v1.3.22: the splash too
function approvalMailInner(o, frame) {
  const link = frame ? '#' : o.link;
  const words = frame ? '<div data-ix-mail="message" style="' + MAIL_P + '"></div>' : String(o.message || '').split(/\n{2,}/).map(par => '<p style="' + MAIL_P + '">' + escH(par).replace(/\n/g, '<br>') + '</p>').join('');
  const card = (p) => {   // v1.3.25: a text ad, as a small Find card
    const t = p.text || {};
    return '<p style="margin:0 0 6px;font:600 12px/1.2 Helvetica,Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#5A5E66;">' + escH(p.label) + '</p>' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border:1px solid #D9D2C3;"><tr><td style="padding:16px 18px;">' +
      '<p style="margin:0 0 4px;font:700 11px/1.2 Helvetica,Arial,sans-serif;letter-spacing:.8px;text-transform:uppercase;color:#5A5E66;">' + escH(p.business || p.name) + '</p>' +
      '<p style="margin:0 0 6px;font:700 18px/1.3 Georgia,serif;color:#22252B;">' + escH(t.title || '') + '</p>' +
      '<p style="margin:0 0 6px;font:15px/1.5 Helvetica,Arial,sans-serif;color:#3A3E46;">' + escH(t.body || '').replace(/\n/g, '<br>') + '</p>' +
      (t.meta ? '<p style="margin:0;font:13px/1.4 Helvetica,Arial,sans-serif;color:#5A5E66;">' + escH(t.meta) + '</p>' : '') + '</td></tr></table>';
  };
  const pic = (p, w) => {
    if (p.shape === 'text') return card(p);   // v1.3.25
    const mark = frame ? ' data-ix-mail="picture" data-shape="' + escH(p.shape || '') + '"' + (p.proof ? ' data-proof="' + escH(p.proof) + '"' : '') : '';   // v1.3.28: data-proof
    const img = '<img' + mark + ' src="' + escH(p.picture || '') + '" alt="' + escH(p.label + ': ' + p.name) + '" width="' + w + '" style="display:block;max-width:100%;height:auto;border:1px solid #D9D2C3;">';
    return '<p style="margin:0 0 6px;font:600 12px/1.2 Helvetica,Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#5A5E66;">' + escH(p.label) + '</p>' +
      (p.picture || frame ? '<p style="margin:0 0 20px;"><a href="' + escH(link) + '">' + img + '</a></p>' : '<p style="' + MAIL_P + '">' + escH(p.name) + '</p>');
  };
  const button = '<p style="margin:8px 0 24px;"><a href="' + escH(link) + '" style="display:inline-block;padding:14px 24px;background:#22252B;color:#FFFFFF;border-radius:3px;font:600 16px/1 Helvetica,Arial,sans-serif;text-decoration:none;">' + escH(APPROVAL_WORDS.button) + '</a></p>';
  const until = '<p style="margin:0 0 16px;font:14px/1.5 Helvetica,Arial,sans-serif;color:#5A5E66;">' + escH(APPROVAL_WORDS.until(o.until)) + '</p>';
  const signoff = '<p style="' + MAIL_P + 'margin:0;">' + escH(APPROVAL_WORDS.signoff) + '</p>';
  const pics = o.pics || [], side = pics.length && pics.every(p => MAIL_SIDE.upright.includes(p.shape));
  if (side) return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
    '<td valign="top" style="padding-right:' + MAIL_SIDE.gap + 'px;">' + words + button + until + signoff + '</td>' +
    '<td valign="top" width="' + MAIL_SIDE.w + '" style="width:' + MAIL_SIDE.w + 'px;">' + pics.map(p => pic(p, MAIL_SIDE.w)).join('') + '</td></tr></table>';
  return words + pics.map(p => pic(p, MAIL_SIDE.upright.includes(p.shape) ? MAIL_SIDE.w : 536)).join('') + button + until + signoff;
}
const MAIL_P = 'margin:0 0 16px;font:16px/1.55 Helvetica,Arial,sans-serif;color:#22252B;';
function shapesPhrase(items) { const n = items.map(i => ((ADS_TAB.shapes[i.shape] || {}).label || i.shape).toLowerCase()); return n.length <= 1 ? (n[0] || 'ad') : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]; }
const UC_API = { base: 'https://api.uploadcare.com', accept: 'application/vnd.uploadcare-v0.7+json' };   // HC-P-AMS3-11
const UC_FILE_ID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/ig;   // HC-P-AMS3-9 · an Uploadcare file id inside a link
async function linkMedia(run, b) {                                    // v1.3.30 · MEDIA ⇄ ADS, both ways
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff link ad pictures.');
  const C = run.cfg.collections, A = JOIN.ad, M = JOIN.media, dry = !!(b && b.dry);
  if (!/^[0-9a-f]{24}$/.test(C.media || '')) throw httpErr(500, 'IX_CONFIG.collections.media is not set on ix-sales.');
  const want = Array.isArray(b && b.adIds) ? b.adIds.filter(x => /^[0-9a-f]{24}$/.test(x || '')) : [];
  if (!(b && b.all) && !want.length) throw httpErr(400, 'Name the ads (adIds), or send all:true.');
  const [ads, media] = await Promise.all([run.listAll(C.ads), run.listAll(C.media)]);
  const adById = new Map(ads.map(x => [x.id, x])), mById = new Map(media.map(x => [x.id, x]));
  const pick = b.all ? ads : want.map(id => adById.get(id)).filter(Boolean);
  const out = { ok: true, dry, ads: pick.length, linked: 0, added: 0, already: 0, shared: [], missing: want.filter(id => !adById.has(id)).map(id => 'No ad ' + id + '.'), changes: [] };
  const holders = new Map();                                           // MEDIA id → the ads whose media-items hold it
  const hold = (mid, aid) => { if (!holders.has(mid)) holders.set(mid, new Set()); holders.get(mid).add(aid); };
  ads.forEach(x => refIds(fd(x)[A.media]).forEach(mid => hold(mid, x.id)));
  const sharedSeen = new Set();                                         // a shared row is reported once
  const blobs = new Map(media.map(m => [m.id, JSON.stringify(m.fieldData || {}).toLowerCase()]));
  const nameOf = (coll, id) => { const r = (coll === 'ad' ? adById : mById).get(id); return r ? String(fd(r).name || id) : id; };
  for (const ad of pick) {
    const f = fd(ad), items = refIds(f[A.media]);
    const files = [...new Set([A.img, A.banner, A.sidebar, A.splash].map(k => { const x = f[k]; return String((x && x.url) || x || ''); })
      .flatMap(u => u.match(UC_FILE_ID) || []).map(x => x.toLowerCase()))];
    const byFile = files.length ? media.filter(m => files.some(id => blobs.get(m.id).includes(id))).map(m => m.id) : [];
    const add = byFile.filter(id => !items.includes(id) && !(holders.get(id) && [...holders.get(id)].some(o => o !== ad.id)));
    if (add.length) {
      out.added += add.length; out.changes.push({ ad: nameOf('ad', ad.id), mediaItemsAdded: add.map(id => nameOf('media', id)) });
      if (!dry) await run.patch(C.ads, ad.id, { [A.media]: [...items, ...add] });
      add.forEach(id => hold(id, ad.id));
    }
    for (const mid of [...new Set([...items, ...add])]) {
      const m = mById.get(mid); if (!m) { out.missing.push(nameOf('ad', ad.id) + ' holds a MEDIA row that is gone (' + mid + ').'); continue; }
      const cur = refId(fd(m)[M.ad]);
      if (cur === ad.id) { out.already++; continue; }
      const others = [...(holders.get(mid) || [])].filter(o => o !== ad.id);
      if (others.length || (cur && adById.has(cur))) { if (sharedSeen.has(mid)) continue; sharedSeen.add(mid); out.shared.push({ media: nameOf('media', mid), ads: [ad.id, ...others, ...(cur && adById.has(cur) && !others.includes(cur) ? [cur] : [])].map(id => nameOf('ad', id)) }); continue; }
      out.linked++; out.changes.push({ ad: nameOf('ad', ad.id), media: nameOf('media', mid) });
      if (!dry) { const r = await run.patch(C.media, mid, { [M.ad]: ad.id }); if ((r.unconfirmed || []).length) throw httpErr(502, 'Webflow did not keep "ad" on MEDIA row ' + nameOf('media', mid) + '. Is the field slug "ad"?'); }
    }
  }
  return out;
}
// v1.3.54 · POST /ads/vacate · take a current ad off with nothing in its place; delete it too when asked
async function vacateAd(run, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff take a current ad off.');
  const shape = String(b.shape || ''), S = ADS_TAB.shapes[shape];
  if (!S) throw httpErr(400, 'Unknown shape.');
  if (!/^[0-9a-f]{24}$/.test(b.adId || '')) throw httpErr(400, 'Name the ad.');
  const C = run.cfg.collections, X = await adContext(run, b.adId, b.publisher), adId = X.ad.id;
  if (refId(fd(X.custRow)[S.pointer]) !== adId) throw httpErr(409, 'That ad is no longer the current ' + S.label.toLowerCase() + '. Reload to see what is current now.');
  const w = await run.patch(C.customers, X.cust, { [S.pointer]: null });
  const after = await run.getItem(C.customers, X.cust);
  if (refId(fd(after || {})[S.pointer]) === adId) throw httpErr(502, 'Webflow did not clear the current ' + S.label.toLowerCase() + '. Nothing else was changed.');
  let deleted = null, keptWhy = '';
  if (b.delete) { try { deleted = await deleteAdCore(run, { adId, publisher: b.publisher }); } catch (e) { keptWhy = (e && e.message) || String(e); } }
  if (!deleted) await runLog(run, { customerId: X.cust, before: { [S.pointer]: adId }, after: {} }).catch(e => run.warn('Taken off, but its Run Log end date was not written: ' + ((e && e.message) || e)));
  return { ok: true, ad: adId, shape, vacated: true, deleted, keptWhy, unconfirmed: w.unconfirmed.filter(k => k !== S.pointer) };
}
async function deleteAd(run, b) {                                     // v1.3.12 · a true delete; the page asks first
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff delete an ad.');
  return deleteAdCore(run, b);
}
async function deleteAdCore(run, b) {                                 // v1.3.29: also a publisher's confirmed "Not approved, delete it"
  if (!/^[0-9a-f]{24}$/.test(b.adId || '')) throw httpErr(400, 'Name the ad.');
  const C = run.cfg.collections, A = JOIN.ad, ctx = await adContext(run, b.adId, b.publisher, { orphanOk: true }), f = fd(ctx.ad), adId = ctx.ad.id;
  // 0 · the three refusals
  const cf = fd(ctx.custRow), live = Object.keys(ADS_TAB.shapes).filter(k => refId(cf[ADS_TAB.shapes[k].pointer]) === adId);
  if (live.length) throw httpErr(409, 'This is the customer\'s current ' + live.map(k => ADS_TAB.shapes[k].label.toLowerCase()).join(' and ') + '. Make another version current first.');
  const obs = (await run.listAll(C.obligations)).filter(o => !o.isArchived && refId(fd(o)[JOIN.ob.ad]) === adId);
  if (obs.length) throw httpErr(409, obs.length + ' obligation' + (obs.length === 1 ? ' points' : 's point') + ' at this ad (' + obs.slice(0, 3).map(o => String(fd(o).name || o.id)).join('; ') + '). An ad that was scheduled or ran is kept.');
  let ran;
  if (ctx.cust) {
    const v = (await versionsFor(run, new Set([ctx.cust])))[ctx.cust] || {};
    ran = Object.keys(v.versions || {}).some(k => (v.versions[k] || []).some(x => x.id === adId && x.runLog && (x.runLog.from || x.runLog.to)));
  } else {                                                             // v1.3.58: no customer, so the ADS row's own Run Log
    const rl = parseData(f[ADS_TAB.runLog]); ran = Object.keys(rl || {}).some(k => rl[k] && (rl[k].from || rl[k].to));
  }
  if (ran) throw httpErr(409, 'The Run Log shows this ad has run. An ad that ran is kept.');
  if (b.dry === true) return { ok: true, dry: true, name: String(f.name || '') };   // v1.3.58: the refusals only
  const pictures = [A.img, A.banner, A.sidebar, A.splash].map(k => { const x = f[k]; return String((x && x.url) || x || ''); }).filter(u => /^https?:/.test(u));
  const kept = [];
  // 1 · stop every link that is only about this ad
  let links = 0; const trim = [];
  if (C.reviews) {
    const coll = C.reviews, withdrawn = await run.optId(coll, RV.status, RV_STATUS.withdrawn);
    for (const r of (await reviewRows(run)).filter(r => r.status === RV_STATUS.open || r.status === RV_STATUS.answered)) {
      const items = Array.isArray(r.data.items) ? r.data.items : []; if (!items.some(it => it.adId === adId)) continue;
      if (items.every(it => it.adId === adId)) { await patchReview(run, r.id, { [RV.status]: withdrawn }); links++; }
      else trim.push(r);                                               // v1.3.32: taken off after the ADS row is gone
    }
  }
  // 2 · the MEDIA rows, worked out before anything is deleted (v1.3.31)
  let media = 0;
  const fileIds = [...new Set(pictures.flatMap(u => u.match(UC_FILE_ID) || []).map(x => x.toLowerCase()))];
  const doomed = [], pointing = [], useBlobs = [];                                     // rows to delete; rows whose "ad" names this ad
  const hasMedia = /^[0-9a-f]{24}$/.test(C.media || '');
  if (!hasMedia) kept.push('MEDIA rows were not looked for: IX_CONFIG.collections.media is not set on ix-sales.');
  else {
    const others = new Set(); (await run.listAll(C.ads)).forEach(x => { if (x.id !== adId) refIds(fd(x)[A.media]).forEach(id => others.add(id)); });
    const mine = new Set(refIds(f[A.media]));
    const useKeys = ['articles', 'events', 'realEstate'], unset = useKeys.filter(k => !/^[0-9a-f]{24}$/.test(C[k] || ''));   // v1.3.32
    if (unset.length) kept.push('No MEDIA row was deleted: articles, events and listings could not be checked (set IX_CONFIG.collections.' + unset.join(', .') + ' on ix-sales).');
    else for (const k of useKeys) for (const row of await run.listAll(C[k])) useBlobs.push(JSON.stringify(row.fieldData || {}).toLowerCase());
    for (const m of await run.listAll(C.media)) {
      const named = refId(fd(m)[JOIN.media.ad]) === adId; if (named) pointing.push(m);
      const linked = mine.has(m.id) || named;
      const byFile = fileIds.length && fileIds.some(id => JSON.stringify(m.fieldData || {}).toLowerCase().includes(id));
      if (!linked && !byFile) continue;
      if (others.has(m.id)) { kept.push('MEDIA row ' + String(fd(m).name || m.id) + ' is kept: another ad uses it too.'); continue; }
      if (unset.length) continue;
      const mFiles = (JSON.stringify(m.fieldData || {}).match(UC_FILE_ID) || []).map(x => x.toLowerCase());
      if (useBlobs.some(bl => bl.includes(m.id) || mFiles.some(id => bl.includes(id)))) { kept.push('MEDIA row ' + String(fd(m).name || m.id) + ' is kept: an article, event or listing uses it.'); continue; }
      doomed.push(m);
    }
  }
  // 2b · newsletter blocks that name the ad come off it first, through ix-content (v1.3.58)
  let blocks = 0;
  if (!(run.who && run.who.staff)) { /* a publisher's "Not approved, delete it": a proof never sits in a block; Webflow's 409 says so if one does */ }
  else if (!run.env.CONTENT || typeof run.env.CONTENT.fetch !== 'function') kept.push('Newsletter blocks were not checked: the CONTENT service binding (to ix-content) is not set on ix-sales.');
  else {
    let res, j = null;
    try { res = await run.env.CONTENT.fetch(new Request('https://ix-content/nl-blocks/unhook-ad', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: run.request.headers.get('Authorization') || '' }, body: JSON.stringify({ adId }) }));
      j = await res.json().catch(() => null); }
    catch (e) { throw httpErr(502, 'Not deleted: ix-content did not answer about newsletter blocks (' + ((e && e.message) || e) + ').'); }
    if (!res.ok || !j || !j.ok) {
      const bad = ((j && j.blocks) || []).filter(x => !x.ok).map(x => x.name + (x.error ? ' (' + x.error + ')' : ''));
      throw httpErr(409, 'Not deleted: ' + (bad.length ? 'these newsletter blocks still name this ad: ' + bad.join('; ') : ((j && j.error) || ('ix-content answered ' + (res ? res.status : '?')))) + '.');
    }
    blocks = (j.blocks || []).filter(x => x.ok).length;
    (j.archived || []).forEach(x => kept.push('Archived newsletter block ' + x.name + ' still names this ad.'));
  }
  // 3 · unhook, delete the ADS row, then its MEDIA rows
  for (const m of pointing) await run.patch(C.media, m.id, { [JOIN.media.ad]: null });
  try { await run.remove(C.ads, adId); }
  catch (e) {
    for (const m of pointing) await run.patch(C.media, m.id, { [JOIN.media.ad]: adId }).catch(() => {});
    const msg = String((e && e.message) || e), by = msg.match(/referenced by: ([^"]+)"/);
    if (/HTTP 409/.test(msg)) throw httpErr(409, 'Not deleted: Webflow says ' + (by ? '"' + by[1].trim() + '"' : 'another row') + ' still points at this ad.');
    throw e;
  }
  for (const r of trim) {                                               // v1.3.32: the ad comes off links that carry others
    r.data.items = (r.data.items || []).filter(it => it.adId !== adId);
    try { await patchReview(run, r.id, { [RV.data]: JSON.stringify(r.data) }); }
    catch (e) { kept.push('An open link still lists this ad (' + r.action + ', ' + dayOf(r.createdOn) + '): ' + e.message); }
  }
  for (const m of doomed) {
    try { await run.remove(C.media, m.id); media++; } catch (e) { kept.push('MEDIA row ' + String(fd(m).name || m.id) + ' could not be deleted: ' + e.message); }
  }
  // 4 · the picture files on Uploadcare (v1.3.13)
  let files = 0;
  const pub = run.env.UPLOADCARE_PUB_KEY, sec = run.env.UPLOADCARE_SECRET_KEY;
  if (fileIds.length && !(pub && sec)) kept.push('The picture file' + (fileIds.length === 1 ? ' is' : 's are') + ' still on Uploadcare: UPLOADCARE_SECRET_KEY is not set on ix-sales.');
  else if (fileIds.length) {
    run.memo.delete('list:' + C.ads); if (/^[0-9a-f]{24}$/.test(C.media || '')) run.memo.delete('list:' + C.media);   // read again, after the deletes
    const others = (await run.listAll(C.ads)).filter(a => a.id !== adId).concat(/^[0-9a-f]{24}$/.test(C.media || '') ? await run.listAll(C.media) : []).map(r => JSON.stringify(r.fieldData || {}).toLowerCase()).concat(useBlobs);   // v1.3.32: and articles, events, listings
    for (const id of fileIds) {
      if (others.some(blob => blob.includes(id))) { kept.push('Picture file ' + id + ' was kept on Uploadcare: another ad, MEDIA row, article, event or listing still uses it.'); continue; }
      try {
        const res = await fetch(UC_API.base + '/files/' + id + '/storage/', { method: 'DELETE', headers: { Accept: UC_API.accept, Authorization: 'Uploadcare.Simple ' + pub + ':' + sec } });
        if (res.ok || res.status === 404) files++; else kept.push('Picture file ' + id + ' is still on Uploadcare (Uploadcare answered ' + res.status + ').');
      } catch (e) { kept.push('Picture file ' + id + ' is still on Uploadcare (' + ((e && e.message) || e) + ').'); }
    }
  }
  return { ok: true, name: String(f.name || ''), deleted: { ad: true, media, links, files, blocks }, kept, pictures };
}
async function sendApproval(run, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff send an ad for approval.');
  const C = run.cfg.collections, cfg = reviewCfg(run), A = JOIN.ad, test = b.to === 'test';
  if (b.to !== 'publisher' && b.to !== 'test') throw httpErr(400, 'to must be "publisher" or "test".');
  const items = Array.isArray(b.items) ? b.items.filter(i => i && /^[0-9a-f]{24}$/.test(i.adId || '') && ADS_TAB.shapes[i.shape]).slice(0, 12) : [];
  if (b.preview === true && !items.length && /^[0-9a-f]{24}$/.test(b.customer || '') && ADS_TAB.shapes[b.shape]) return approvalDraft(run, b);   // v1.3.10: the words for an ad not saved yet (Ad Maker's Check)
  if (!items.length) throw httpErr(400, 'Name at least one ad and shape.');
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  if (![...(await run.optMap(coll, RV.action)).values()].some(l => keyOf(l) === keyOf(RV_ACTION.sendApproval)))
    throw httpErr(500, 'The PUBLISHER REVIEWS collection has no Action choice "' + RV_ACTION.sendApproval + '". Add that choice to the Action field in Webflow, then send again. Nothing was sent.');
  const first = await adContext(run, items[0].adId, b.publisher), custRow = fd(first.custRow), named = [];
  for (const it of items) {
    const ad = it.adId === first.ad.id ? first.ad : await run.getItem(C.ads, it.adId), S = ADS_TAB.shapes[it.shape];
    if (!ad || refId(fd(ad)[A.customer]) !== first.cust) throw httpErr(400, 'Every ad in one email must belong to the same customer.');
    const ap = keyOf(await run.optLabel(C.ads, S.approval, fd(ad)[S.approval]));
    if (refId(custRow[S.pointer]) === it.adId) throw httpErr(400, 'The ' + S.label.toLowerCase() + ' "' + String(fd(ad).name || '') + '" is live now, so there is nothing to approve.');
    if (ap === keyOf(ADS_TAB.approval.approved)) throw httpErr(400, 'The ' + S.label.toLowerCase() + ' "' + String(fd(ad).name || '') + '" is already approved.');
    named.push({ adId: it.adId, shape: it.shape, name: String(fd(ad).name || ''), decision: null, note: '', _pic: adPicture(ad, it.shape), _txt: it.shape === 'text' ? adText(ad) : null });   // v1.3.25: _txt
  }
  if (new Set(named.map(x => x.adId + '|' + x.shape)).size !== named.length) throw httpErr(400, 'The same ad is named twice.');   // v1.3.28
  const sets = letterProofs(named);                                    // v1.3.28: two or more of one shape are a proof set, A to D
  const pub = await publisherCard(run, first.sc.publisherId);
  const preview = b.preview === true, hasPub = !!(pub.email && pub.person);   // v1.3.10
  if (!preview && !test && !pub.email) throw httpErr(400, 'The PUBLISHERS record for ' + (pub.company || 'this publisher') + ' has no Business Email, so there is nowhere to send the approval. Add it in the PUBLISHERS collection.');
  if (!preview && !pub.person) throw httpErr(400, 'The PUBLISHERS record for ' + (pub.company || 'this publisher') + ' has no Contact Name. Add it in the PUBLISHERS collection.');
  const sentTo = test ? String(run.who.email || '') : pub.email;
  if (!preview && !sentTo) throw httpErr(400, 'Your login has no email address, so a test cannot be sent to you.');
  const v = named.every(it => it._pic || it._txt) ? {} : await issueData(run, '/customer-ads?archived=1&customer=' + first.cust).catch(() => ({}));
  const pics = named.map(it => { const row = (((v.versions || {})[it.shape]) || []).find(x => x.id === it.adId); return { shape: it.shape, label: ADS_TAB.shapes[it.shape].label + (it.proof ? ' \u00b7 Proof ' + it.proof : ''), proof: it.proof || '', name: it.name, picture: it._pic || (row && /^https?:\/\//.test(row.picture || '') ? row.picture : ''), text: it._txt || null, business: String(custRow.name || '') }; });
  named.forEach(it => { delete it._pic; delete it._txt; });
  const token = randomToken(), expires = new Date(Date.now() + cfg.linkDays * 86400000);
  const link = cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + token;
  const until = expires.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const customer = String(custRow.name || ''), firstName = pub.person.split(' ')[0];
  const reminder = b.reminder === true;   // v1.3.40
  const o = { count: named.length, customer, shapes: shapesPhrase(named), title: first.titleName, proofs: sets, what: whatPhrase(named), reminder };   // v1.3.28
  const stdSubject = APPROVAL_WORDS.subject(o), stdMessage = [APPROVAL_WORDS.hello(firstName), reminder ? APPROVAL_WORDS.remind(o) : APPROVAL_WORDS.lede(o), sets ? APPROVAL_WORDS.choicesSet : APPROVAL_WORDS.choices].join('\n\n');
  if (preview) return { ok: true, preview: true, subject: stdSubject, message: stdMessage, to: { publisher: hasPub ? { name: pub.person, email: pub.email } : null, test: String(run.who.email || '') },
    until: expires.toISOString(), linkDays: cfg.linkDays, added: [APPROVAL_WORDS.button, APPROVAL_WORDS.until(until)],
    frame: mailFrame(approvalMailInner({ pics, until }, true)) };   // v1.3.21
  const subject = String(b.subject || '').replace(/\s+/g, ' ').trim().slice(0, MAIL_SUBJECT_MAX) || stdSubject;
  const message = String(b.message || '').replace(/\r\n?/g, '\n').trim().slice(0, MAIL_MESSAGE_MAX) || stdMessage;
  const edited = subject !== stdSubject || message !== stdMessage;
  const row = await createReview(run, { action: RV_ACTION.sendApproval, status: RV_STATUS.open, publisher: first.sc.publisherId, customer: first.cust, customerName: customer,
    token, expires: expires.toISOString(), sentBy: run.actor(),
    data: { kind: 'approval', test, sentTo, sentToName: pub.person, sentAt: iso(), edited, reminder, openedAt: null, decidedAt: null, title: first.titleName, items: named } });
  // the email: the same words and pictures whoever it goes to (ruled 18 Nov: the test email is identical to the publisher's)
  const text = message + '\n\n' + APPROVAL_WORDS.button + ': ' + link + '\n\n' + APPROVAL_WORDS.until(until) + '\n\n' + APPROVAL_WORDS.signoff;
  const html = mailShell(approvalMailInner({ message, pics, link, until }, false));   // v1.3.21: the same body the pop-up showed
  let mail;
  try { mail = await sendMail(run, { to: sentTo, subject, html, text, replyTo: run.who.email || '' }, true); }
  catch (e) {                                                         // no email, no open link: close the row so the board never shows a link that was not sent
    await patchReview(run, row.id, { [RV.status]: await run.optId(coll, RV.status, RV_STATUS.expired) }).catch(x => run.warn('The unsent link row ' + row.id + ' could not be closed: ' + x.message));
    throw e;
  }
  if (!test) await jobSyncAds(run, items.map(i => i.adId), 'out');   // v1.3.52
  return { ok: true, reviewId: row.id, link, sentTo, sentToName: pub.person, test, until: expires.toISOString(), mailId: mail.id, subject, unconfirmed: row.unconfirmed };
}
async function approvalDraft(run, b) {                                // v1.3.10 · preview only: nothing is read from ADS, written or sent
  const C = run.cfg.collections, cfg = reviewCfg(run), sc = await scope(run, b.publisher);
  if (!(await customerIds(run, sc)).has(b.customer)) throw httpErr(403, 'That customer is not this publisher\'s.');
  const custRow = await run.getItem(C.customers, b.customer); if (!custRow) throw httpErr(404, 'The customer was not found.');
  const custTitles = refIds(fd(custRow)[JOIN.customer.titles]).filter(t => sc.taIds.has(t)), ta = sc.taById.get(custTitles[0]) || sc.tas[0];
  const pub = await publisherCard(run, sc.publisherId), expires = new Date(Date.now() + cfg.linkDays * 86400000);
  const n = Math.min(PROOF.max, Math.max(1, parseInt(b.proofs, 10) || 1)), S = ADS_TAB.shapes[b.shape];   // v1.3.28: n proofs of one shape
  const slots = Array.from({ length: n }, (_, i) => ({ shape: b.shape, proof: n > 1 ? PROOF.letters[i] : '' }));
  const o = { count: n, customer: String(fd(custRow).name || ''), shapes: shapesPhrase([{ shape: b.shape }]), title: String(fd(ta || {}).name || ''), proofs: n > 1, what: whatPhrase(slots) };
  const until = expires.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return { ok: true, preview: true, subject: APPROVAL_WORDS.subject(o), message: [APPROVAL_WORDS.hello(String(pub.person || '').split(' ')[0]), APPROVAL_WORDS.lede(o), n > 1 ? APPROVAL_WORDS.choicesSet : APPROVAL_WORDS.choices].join('\n\n'),
    to: { publisher: pub.email && pub.person ? { name: pub.person, email: pub.email } : null, test: String(run.who.email || '') }, until: expires.toISOString(), linkDays: cfg.linkDays,
    added: [APPROVAL_WORDS.button, APPROVAL_WORDS.until(until)],
    frame: mailFrame(approvalMailInner({ pics: slots.map(x => ({ shape: b.shape, label: S.label + (x.proof ? ' \u00b7 Proof ' + x.proof : ''), proof: x.proof, name: o.customer, picture: '', text: b.shape === 'text' ? cleanText(b.textAd) : null })), until }, true)) };   // v1.3.21: Check fills each picture with its Canva page
}
async function approvalGet(run, r, expired) {
  const pub = await publisherCard(run, r.publisher);
  if (expired) return { ok: true, kind: 'approval', expired: true, publisher: pub, linkDays: reviewCfg(run).linkDays, sentBy: /@/.test(r.sentBy) ? r.sentBy : '' };
  const closedAnswer = { ok: true, kind: 'approval', closed: true, expired: false, publisher: pub, sentBy: /@/.test(r.sentBy) ? r.sentBy : '' };   // v1.3.14
  if (r.status === RV_STATUS.withdrawn) return closedAnswer;
  const C = run.cfg.collections, cust = await run.getItem(C.customers, r.customer);
  const v = await issueData(run, '/customer-ads?archived=1&customer=' + r.customer);
  const rows = await Promise.all((r.data.items || []).map(it => run.getItem(C.ads, it.adId).catch(() => null)));   // the ADS rows themselves: a version saved a moment ago has its picture here
  if (r.status !== RV_STATUS.done && rows.length && rows.every(x => !x || x.isArchived)) return closedAnswer;   // v1.3.14: every ad on the link was deleted
  const sizes = setSizes(r.data.items || []);   // v1.3.28
  const kids = (await reviewRows(run)).filter(x => x.action === RV_ACTION.ask && x.data.parent === r.id).sort((a, b) => String(b.createdOn).localeCompare(String(a.createdOn)));   // v1.3.28: his client's links, newest first
  const answeredKid = kids.find(x => x.data.answeredAt), cfgR = reviewCfg(run);
  const items = (r.data.items || []).map((it, i) => { const list = ((v.versions || {})[it.shape]) || [], row = list.find(x => x.id === it.adId), curId = refId(fd(cust || {})[(ADS_TAB.shapes[it.shape] || {}).pointer]) || (v.current || {})[it.shape] || null, cur = curId && curId !== it.adId ? list.find(x => x.id === curId) : null;
    const ca = answeredKid ? (answeredKid.data.items || []).find(x => x.adId === it.adId && x.shape === it.shape && x.answer) : null;
    return { adId: it.adId, shape: it.shape, label: (ADS_TAB.shapes[it.shape] || {}).label || it.shape, name: it.name || (row && row.name) || '', picture: adPicture(rows[i], it.shape) || (row ? row.picture : null), text: it.shape === 'text' ? adText(rows[i]) : null,   // v1.3.25
      proof: it.proof || '', setSize: sizes[it.shape] || 1,   // v1.3.28
      client: ca ? { answer: ca.answer, change: ca.change || '', like: ca.like || '', files: ca.files || [], by: answeredKid.data.answeredBy || '', at: answeredKid.data.answeredAt } : null,
      current: cur ? { name: cur.name || '', picture: cur.picture || null } : null, decision: it.decision || null, note: it.note || '', decidedAt: it.decidedAt || null }; });
  const k0 = kids[0], asked = k0 ? { sentAt: k0.data.sentAt || k0.createdOn, answeredAt: k0.data.answeredAt || null, by: k0.data.answeredBy || '', open: k0.status === RV_STATUS.open,
    link: k0.token ? cfgR.pageUrl + (cfgR.pageUrl.includes('?') ? '&' : '?') + 't=' + k0.token : null } : null;
  if (!r.data.openedAt) { r.data.openedAt = iso(); await patchReview(run, r.id, { [RV.data]: JSON.stringify(r.data) }).catch(e => run.warn('Could not record the open: ' + e.message)); }
  return { ok: true, kind: 'approval', expired: false, publisher: pub, title: r.data.title || pub.company, customer: String(fd(cust || {}).name || ''), until: r.expires,
    decided: r.status === RV_STATUS.done, decidedAt: r.data.decidedAt || null, test: !!r.data.test, asked, items };
}
async function reviewDecide(run, token, b) {
  const { r, expired } = await reviewByToken(run, token);
  if (r.action !== RV_ACTION.sendApproval) throw httpErr(400, 'This link is for an advertiser\'s answer. The publisher decides in the portal.');
  if (expired) throw httpErr(410, 'This link has expired.');
  if (r.status !== RV_STATUS.open) throw httpErr(409, 'This link has already been used.');
  const OK = ['approve-current', 'approve-hold', 'send-back', 'not-approved', 'delete'];   // v1.3.29: the last two on a proof of a set only
  const want = (Array.isArray(b.items) ? b.items : []).filter(x => x && OK.includes(x.action));
  const all0 = r.data.items || [], sizes = setSizes(all0), wantOf = (it) => want.find(x => x.adId === it.adId && x.shape === it.shape);
  const todo = [];                                                    // { it, action, note, pick?, follower? } in the order they are written
  // v1.3.28: a proof set (two or more of one shape) is decided whole. One pick: made current, or sent back with a note.
  // With the pick made current, others may be approved for future use. Every other proof of the set becomes Not approved.
  [...new Set(all0.filter(it => sizes[it.shape] > 1 && !it.decision).map(it => it.shape))].forEach(sh => {
    const open = all0.filter(it => it.shape === sh && !it.decision), got = open.filter(it => wantOf(it));
    if (!got.length) return;                                          // this set is left for later
    const low = ((ADS_TAB.shapes[sh] || {}).label || sh).toLowerCase();
    const picks = got.filter(it => { const a = wantOf(it).action; return a === 'approve-current' || a === 'send-back'; });
    if (picks.length !== 1) throw httpErr(400, 'Choose one ' + low + ' proof: make it current, or ask for changes on it.');
    const pick = picks[0], pa = wantOf(pick);
    todo.push({ it: pick, action: pa.action, note: pa.note, pick: true });
    open.filter(it => it !== pick).forEach(it => { const a = wantOf(it);   // v1.3.29: delete, or else saved as Not approved
      todo.push({ it, action: a && a.action === 'delete' ? 'delete' : 'not-approved', note: '', follower: true }); });
  });
  all0.filter(it => !it.decision && !(sizes[it.shape] > 1)).forEach(it => { const a = wantOf(it); if (a && ['approve-current', 'approve-hold', 'send-back'].includes(a.action)) todo.push({ it, action: a.action, note: a.note }); });
  todo.sort((x, y) => (x.action === 'delete') - (y.action === 'delete'));   // v1.3.29: deletes last (a stable sort keeps the rest in order)
  if (!todo.length) throw httpErr(400, 'Choose what to do with at least one ad.');
  todo.forEach(x => { if (x.action === 'send-back' && !String(x.note || '').trim()) throw httpErr(400, 'A send-back needs a note: say what to change.'); });
  await needNotApproved(run, todo.filter(x => x.action === 'not-approved').map(x => x.it.shape));   // refuse before anything is written
  const sentBy = r.data.test ? APPROVAL_WORDS.byTest(r.data.sentTo) : APPROVAL_WORDS.byLink(r.data.sentToName);
  const results = [], failed = [], pickFailed = new Set();
  for (const x of todo) {                                             // one at a time: each is Scenario G, then 114, then the log row
    if (x.follower && pickFailed.has(x.it.shape)) { failed.push({ adId: x.it.adId, shape: x.it.shape, proof: x.it.proof || '', action: x.action, error: 'Not done: the picked proof did not save, so this one was left as it was.' }); continue; }
    try {
      const d = x.action === 'delete' ? await deleteAdCore(run, { adId: x.it.adId, publisher: r.publisher })   // v1.3.29
        : x.action === 'not-approved' ? await notApprove(run, x.it.adId, { publisher: r.publisher, shape: x.it.shape }, r.id)
        : await decide(run, x.it.adId, { publisher: r.publisher, shape: x.it.shape, action: x.action, note: String(x.note || '').slice(0, 4000) },
          { sentBy, data: { via: 'email', linkId: r.id, test: !!r.data.test, by: r.data.test ? 'inbxify' : '' } });
      x.it.decision = x.action; x.it.note = x.action === 'send-back' ? String(x.note || '').trim().slice(0, 4000) : ''; x.it.decidedAt = iso();
      results.push({ adId: x.it.adId, shape: x.it.shape, proof: x.it.proof || '', action: x.action, logged: d.logged || null, unconfirmed: d.unconfirmed });
    } catch (e) { if (x.pick) pickFailed.add(x.it.shape); failed.push({ adId: x.it.adId, shape: x.it.shape, proof: x.it.proof || '', action: x.action, error: (e && e.message) || String(e) }); }
  }
  const all = all0.every(it => it.decision), coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  if (results.length) {
    const data = Object.assign({}, r.data, { decidedAt: all ? iso() : (r.data.decidedAt || null) }), fields = { [RV.data]: JSON.stringify(data) };
    if (all) fields[RV.status] = await run.optId(coll, RV.status, RV_STATUS.done);
    await patchReview(run, r.id, fields).catch(e => run.warn('The decisions stand, but the link row could not be updated: ' + e.message));
    if (all) await closeKids(run, r.id, RV_STATUS.done).catch(e => run.warn('The decisions stand, but the client link could not be closed: ' + e.message));   // v1.3.28
  }
  // tell the staff login that sent the link (never the other way round: a failed notice does not undo a decision)
  let notify = { sent: false, error: '' };
  if (results.length && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.sentBy || '')) {
    try {
      const cust = await run.getItem(run.cfg.collections.customers, r.customer), customer = String(fd(cust || {}).name || 'the customer');
      const who = r.data.test ? 'You (test email)' : (r.data.sentToName || 'The publisher');
      const done = all0.filter(it => results.some(z => z.adId === it.adId && z.shape === it.shape));
      const main = done.filter(it => it.decision !== 'not-approved' && it.decision !== 'delete'), head = main.length ? main : done;
      const sameVerb = head.every(it => it.decision === head[0].decision) ? APPROVAL_WORDS.verb[head[0].decision] : 'decided on';
      const subject = APPROVAL_WORDS.noticeSubject({ who, verb: sameVerb, count: head.length, shapes: shapesPhrase(head), customer });
      const rows = done.map(it => ((ADS_TAB.shapes[it.shape] || {}).label || it.shape) + (it.proof ? ' \u00b7 Proof ' + it.proof : '') + ' \u00b7 ' + it.name + ': ' + APPROVAL_WORDS.verb[it.decision] + (it.note ? '\nNote: ' + it.note : ''));
      const text = subject + '.\n\n' + rows.join('\n\n') + (failed.length ? '\n\nNot saved: ' + failed.map(f => f.shape + (f.proof ? ' Proof ' + f.proof : '') + ' (' + f.error + ')').join('; ') : '');
      const html = mailShell('<p style="' + MAIL_P + '"><b>' + escH(subject) + '.</b></p>' + rows.map(x => '<p style="' + MAIL_P + 'white-space:pre-line;">' + escH(x) + '</p>').join('') +
        (failed.length ? '<p style="' + MAIL_P + 'color:#C2271A;">Not saved: ' + escH(failed.map(f => f.shape + (f.proof ? ' Proof ' + f.proof : '') + ' (' + f.error + ')').join('; ')) + '</p>' : ''));
      const m = await sendMail(run, { to: r.sentBy, subject, html, text }, false);
      notify = { sent: true, id: m.id, to: r.sentBy };
    } catch (e) { notify = { sent: false, error: (e && e.message) || String(e) }; run.warn('The decision stands, but inbxify was not emailed: ' + notify.error); }
  }
  if (!results.length) throw httpErr(502, 'Nothing was saved: ' + failed.map(f => f.error).join(' '));
  return { ok: true, decided: results, failed, closed: all, notify };
}
// v1.3.28 · a proof that was not picked: approval "Not approved" through Scenario G (approveAd), no log row
async function needNotApproved(run, shapes) {
  const C = run.cfg.collections;
  for (const sh of [...new Set(shapes)]) {
    const S = ADS_TAB.shapes[sh], labels = [...(await run.optMap(C.ads, S.approval)).values()];
    if (!labels.some(l => keyOf(l) === keyOf(ADS_TAB.approval.notApproved)))
      throw httpErr(500, 'The ADS field ' + S.approval + ' has no choice "' + ADS_TAB.approval.notApproved + '". Add it in Webflow (ADS collection), then submit again. Nothing was saved.');
  }
}
async function notApprove(run, adId, b, linkId) {
  const C = run.cfg.collections, S = ADS_TAB.shapes[b.shape];
  if (!S) throw httpErr(400, 'Unknown shape.');
  const X = await adContext(run, adId, b.publisher), f = fd(X.ad);
  if (refId(fd(X.custRow)[S.pointer]) === adId) throw httpErr(400, 'That version is live now, so it cannot be set to Not approved.');
  const optId = await run.optId(C.ads, S.approval, ADS_TAB.approval.notApproved), unconfirmed = [];
  if (f[S.approval] !== optId) {
    const g = needHook(run, 'studio', 'Scenario G'), body = { action: 'approveAd', titleSlug: X.titleSlug, adItemId: adId };
    SHAPE_KEYS.forEach(k => { body[ADS_TAB.shapes[k].gKey] = k === b.shape ? optId : ''; });
    const j = await hook(run, g, body);
    if (refId((j.fieldData || {})[S.approval]) !== optId) unconfirmed.push(S.approval);
    run.writes++;
  }
  const linksClosed = await closeOtherLinks(run, adId, b.shape, 'not-approved', '', linkId || '').catch(e => { run.warn('Not approved stands, but other links for it could not be closed: ' + e.message); return []; });
  if (linkId) await jobVerdict(run, [adId], { verdict: 'disapproved', by: run.actor() || 'the approval link', role: 'publisher' });   // v1.3.58 (jobVerdictPost records its own)
  return { ok: true, ad: adId, shape: b.shape, action: 'not-approved', logged: null, linksClosed, unconfirmed };
}
// v1.3.28 · the client links made from one approval link (Review Data parent): close the open ones
async function closeKids(run, parentId, status) {
  const coll = needCollection(run, 'reviews', 'PUBLISHER REVIEWS');
  run.memo.delete('list:' + coll);
  const kids = (await reviewRows(run)).filter(x => x.action === RV_ACTION.ask && x.data.parent === parentId && (x.status === RV_STATUS.open || x.status === RV_STATUS.answered));
  if (!kids.length) return [];
  const st = await run.optId(coll, RV.status, status);
  for (const k of kids) await patchReview(run, k.id, { [RV.status]: st, [RV.data]: JSON.stringify(Object.assign({}, k.data, { closedAt: iso(), closedBy: 'the approval link' })) });
  return kids.map(k => k.id);
}
// v1.3.28 · POST /review/<token>/ask · the publisher asks his client first. No login: his link's token is the key.
// One "Ask the advertiser" row for the ads still waiting, tied to his link; the words go to his own email program.
async function askClient(run, token) {
  const { r, expired } = await reviewByToken(run, token);
  if (r.action !== RV_ACTION.sendApproval) throw httpErr(400, 'Only an approval link can ask the client.');
  if (expired) throw httpErr(410, 'This link has expired.');
  if (r.status !== RV_STATUS.open) throw httpErr(409, 'This link has already been used.');
  const waiting = (r.data.items || []).filter(it => !it.decision);
  if (!waiting.length) throw httpErr(409, 'Every ad on this link has been decided.');
  const cfg = reviewCfg(run), C = run.cfg.collections, pub = await publisherCard(run, r.publisher), cust = await run.getItem(C.customers, r.customer);
  const customer = String(fd(cust || {}).name || ''), sizes = setSizes(waiting);
  const sameSet = (k) => (k.data.items || []).length === waiting.length && waiting.every(w => (k.data.items || []).some(x => x.adId === w.adId && x.shape === w.shape));
  let kid = (await reviewRows(run)).find(x => x.action === RV_ACTION.ask && x.data.parent === r.id && x.status === RV_STATUS.open && !x.data.answeredAt && sameSet(x) && !(x.expires && new Date(x.expires).getTime() < Date.now()));
  let tok = kid ? kid.token : '', until = kid ? kid.expires : r.expires;
  if (!kid) {
    tok = randomToken();
    const row = await createReview(run, { action: RV_ACTION.ask, status: RV_STATUS.open, publisher: r.publisher, customer: r.customer, customerName: customer,
      token: tok, expires: r.expires, sentBy: ((r.data.sentToName || pub.person || 'The publisher') + ' \u00b7 from the approval link').slice(0, 250),
      data: { sentAt: iso(), openedAt: null, answeredAt: null, answeredBy: null, title: r.data.title || pub.company, parent: r.id, test: !!r.data.test,
        items: waiting.map(it => ({ adId: it.adId, shape: it.shape, name: it.name || '', proof: sizes[it.shape] > 1 ? (it.proof || '') : '', answer: null, like: '', change: '', said: '', files: [] })) } });
    kid = { id: row.id };
  }
  const link = cfg.pageUrl + (cfg.pageUrl.includes('?') ? '&' : '?') + 't=' + tok;
  const untilWords = new Date(until).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const shapesSet = waiting.some(it => sizes[it.shape] > 1), shapeWords = shapesPhrase(Object.keys(sizes).map(sh => ({ shape: sh }))) + (waiting.length > 1 && !shapesSet ? ' ads' : shapesSet ? ' proofs' : ' ad');
  const o = { proofs: shapesSet, what: whatPhrase(waiting), count: waiting.length, customer, shapeWords, title: r.data.title || pub.company, link, until: untilWords, person: pub.person || pub.company, company: pub.company };
  return { ok: true, reviewId: kid.id, link, until, subject: FWD_WORDS.subject(o), message: FWD_WORDS.message(o) };
}
async function expireReviews(run) {                                   // part of the daily sweep
  const coll = (run.cfg.collections || {}).reviews; if (!/^[0-9a-f]{24}$/.test(coll || '')) return { skipped: 'no reviews collection' };
  const rows = await reviewRows(run), now = Date.now(), done = [];
  for (const r of rows) {
    if ((r.action !== RV_ACTION.ask && r.action !== RV_ACTION.sendApproval) || r.status !== RV_STATUS.open || !r.expires || new Date(r.expires).getTime() >= now) continue;
    await patchReview(run, r.id, { [RV.status]: await run.optId(coll, RV.status, RV_STATUS.expired) }); done.push(r.id);
  }
  return { expired: done };
}

// ── helpers ──────────────────────────────────────────────────
function fd(item) { return (item && item.fieldData) || {}; }
function refId(v) { if (!v) return null; if (typeof v === 'string') return v.trim() || null; if (typeof v === 'object' && v.id) return String(v.id); return null; }
function refIds(v) { if (!v) return []; if (Array.isArray(v)) return v.map(refId).filter(Boolean); const o = refId(v); return o ? [o] : []; }
function index(rows) { const m = new Map(); (rows || []).forEach(r => m.set(r.id, r)); return m; }
function keyOf(s) { return String(s || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
function ym(v) { const s = String(v || ''); return /^\d{4}-\d{2}/.test(s) ? s.slice(0, 7) : ''; }
function monthsBetween(a, b) { const [ay, am] = a.split('-').map(Number), [by, bm] = b.split('-').map(Number); return (by - ay) * 12 + (bm - am); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }
function json(obj, status) { return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }


// ── v1.3.37 · website finds, "to check" (Ad Maker S11b) ──────────────────────────────────────────────────────────
const FIND_REFUSED = [401, 403, 406, 429, 503];          // HC-P-AMS11B-11
const FIND_BACKFILL_MAX = 3, FIND_UPLOAD_MAX_BYTES = 5000000;
const FIND_UA = 'INBXIFY-ClientExtractor/1.2 (+https://inbxify.com)';   // v1.3.38: the name extract-client reads with
function findDb(run) {
  const db = run.env.IX_DB;
  if (!db || typeof db.prepare !== 'function') throw httpErr(500, 'The IX_DB binding (the ix-content D1 database) is not set on this Worker, so website finds cannot be kept.');
  return db;
}
async function findCustomer(run, b) {
  const sc = await scope(run, b && b.publisher);
  const cid = String((b && b.customerId) || '').trim();
  if (!/^[0-9a-f]{24}$/.test(cid)) throw httpErr(400, 'Missing or malformed customerId.');
  if (!(await customerIds(run, sc)).has(cid)) throw httpErr(403, 'That customer is not one of this publisher’s.');
  const c = await run.getItem(run.cfg.collections.customers, cid);
  if (!c) throw httpErr(404, 'No CUSTOMERS row ' + cid + '.');
  return { sc, c, cid };
}
function findRow(r) {
  return { id: r.id, status: r.status, kind: r.kind, label: r.label, person: r.person_name ? { name: r.person_name, job: r.person_job || '' } : null,
    url: r.uc_url, src: r.src_url, page: r.page_url, foundAt: r.found_at, checkedAt: r.checked_at || null, mediaId: r.media_id || null, personId: r.person_id || null,
    offerPersonId: r.offer_person_id || null, offerStatus: r.offer_status || null };   // v1.3.46
}
async function findsOf(run, cid) {
  const db = findDb(run);
  const read = await db.prepare('SELECT * FROM site_reads WHERE customer_id = ?').bind(cid).first();
  const rows = await db.prepare('SELECT * FROM site_finds WHERE customer_id = ? ORDER BY found_at DESC').bind(cid).all();
  return { read: read ? { status: read.status, error: read.error || '', site: read.site_url, at: read.read_at, pages: JSON.parse(read.pages_json || '[]'), found: read.found, added: read.added } : null,
    finds: (rows.results || []).map(findRow) };
}
async function findsReads(run, url) {   // v1.3.49: one line per customer read, for the Clients list
  const sc = await scope(run, url.searchParams.get('publisher')), db = findDb(run);
  const r = await db.prepare('SELECT customer_id, site_url, read_at, status, error, found FROM site_reads WHERE publisher_id = ?').bind(sc.publisherId).all();
  return { ok: true, reads: (r.results || []).map(x => ({ customerId: x.customer_id, site: x.site_url, at: x.read_at, status: x.status, error: x.error || '', found: x.found || 0 })) };
}
async function findsList(run, url) {
  const { cid } = await findCustomer(run, { publisher: url.searchParams.get('publisher'), customerId: url.searchParams.get('customer') });
  return Object.assign({ ok: true }, await findsOf(run, cid));
}
async function findsRead(run, b) {
  const { sc, c, cid } = await findCustomer(run, b);
  const read = await findReadOne(run, sc, c);
  return Object.assign({ ok: true }, await findsOf(run, cid), { read });
}
async function findReadOne(run, sc, c) {
  const db = findDb(run), now = new Date().toISOString(), cid = c.id, name = String(fd(c).name || '');
  const site = String(brandOf(fd(c)).website || '').trim();
  const keep = (status, error, pages, found, added) => db.prepare('INSERT INTO site_reads (customer_id, publisher_id, site_url, read_at, status, error, pages_json, found, added) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (customer_id) DO UPDATE SET publisher_id = excluded.publisher_id, site_url = excluded.site_url, read_at = excluded.read_at, status = excluded.status, error = excluded.error, pages_json = excluded.pages_json, found = excluded.found, added = excluded.added')
    .bind(cid, sc.publisherId, site, now, status, error || null, JSON.stringify(pages || []), found || 0, added || 0).run()
    .then(() => ({ status, error: error || '', site, at: now, pages: pages || [], found: found || 0, added: added || 0 }));
  if (!site) return keep('no-site', 'The customer record has no website.', [], 0, 0);
  if (!run.env.EXTRACT || typeof run.env.EXTRACT.fetch !== 'function') throw httpErr(500, 'The EXTRACT service binding (to extract-client) is not set on this Worker.');
  let j;
  try {
    const r = await run.env.EXTRACT.fetch('https://extract-client/site-pictures', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: site }) });
    j = await r.json().catch(() => null);
    if (!j) return keep('failed', 'extract-client answered HTTP ' + r.status + ' with no JSON.', [], 0, 0);
  } catch (e) { return keep('failed', 'extract-client could not be reached: ' + ((e && e.message) || e), [], 0, 0); }
  if (!j.ok) {
    const m = String(j.error || '').match(/HTTP (\d{3})/), code = m ? Number(m[1]) : 0;
    return keep(FIND_REFUSED.includes(code) ? 'refused' : 'failed', FIND_REFUSED.includes(code) ? 'Website refuses automated reads (HTTP ' + code + ').' : String(j.error || 'The website could not be read.'), [], 0, 0);
  }
  const pics = Array.isArray(j.pictures) ? j.pictures : [];
  const have = new Set(((await db.prepare('SELECT src_url FROM site_finds WHERE customer_id = ?').bind(cid).all()).results || []).map(x => x.src_url));
  const fresh = pics.filter(p => p && p.src && !have.has(p.src));
  const key = run.env.UPLOADCARE_PUB_KEY; if (fresh.length && !key) throw httpErr(500, 'UPLOADCARE_PUB_KEY is not set on this Worker.');
  let added = 0; const problems = [];
  for (let i = 0; i < fresh.length; i += 4) {
    await Promise.all(fresh.slice(i, i + 4).map(async p => {
      try {
        const r = await fetch(p.src, { headers: Object.assign({ 'Accept': 'image/*', 'User-Agent': FIND_UA }, p.page ? { 'Referer': p.page } : {}) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const buf = await r.arrayBuffer(); if (!buf.byteLength || buf.byteLength > FIND_UPLOAD_MAX_BYTES) throw new Error('size ' + buf.byteLength);
        const type = String(r.headers.get('content-type') || p.type || 'image/jpeg').split(';')[0];
        const nm = (name + ' - ' + (p.label || 'picture')).replace(/[^A-Za-z0-9._ -]+/g, '-').slice(0, 120) + '.' + (type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
        const up = new FormData(); up.append('UPLOADCARE_PUB_KEY', key); up.append('UPLOADCARE_STORE', 'auto'); up.append('file', new Blob([buf], { type }), nm);
        const ur = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: up });
        const uj = await ur.json().catch(() => null);
        if (!ur.ok || !uj || !uj.file) throw new Error('Uploadcare ' + ur.status);
        await db.prepare('INSERT OR IGNORE INTO site_finds (id, publisher_id, customer_id, customer_name, site_url, src_url, page_url, uc_url, kind, label, person_name, person_job, status, found_at, bytes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
          .bind(crypto.randomUUID(), sc.publisherId, cid, name, site, p.src, p.page || '', 'https://ucarecdn.com/' + uj.file + '/', String(p.kind || 'other'), String(p.label || 'Picture'),
            p.person && p.person.name ? String(p.person.name) : null, p.person && p.person.job ? String(p.person.job) : null, 'to-check', now, buf.byteLength).run();
        added++;
      } catch (e) { problems.push(String(p.src).slice(0, 80) + ': ' + ((e && e.message) || e)); }
    }));
  }
  if (problems.length) run.warn(problems.length + ' found picture(s) could not be copied: ' + problems.slice(0, 3).join(' · '));
  return keep('ok', problems.length ? problems.length + ' picture(s) could not be copied.' : '', j.pages || [], pics.length, added);
}
async function findsBackfill(run, b) {
  const sc = await scope(run, b && b.publisher), db = findDb(run);
  const max = Math.max(1, Math.min(FIND_BACKFILL_MAX, Number(b && b.max) || 2));
  const ids = await customerIds(run, sc);
  const custs = (await run.listAll(run.cfg.collections.customers)).filter(c => ids.has(c.id) && !c.isArchived && !c.isDraft && String(brandOf(fd(c)).website || '').trim());
  const done = new Set(((await db.prepare('SELECT customer_id FROM site_reads WHERE publisher_id = ?').bind(sc.publisherId).all()).results || []).map(x => x.customer_id));
  const todo = custs.filter(c => !done.has(c.id)).sort((a, c2) => String(fd(a).name || '').localeCompare(String(fd(c2).name || '')));
  const out = [];
  for (const c of todo.slice(0, max)) { const r = await findReadOne(run, sc, c); out.push({ customerId: c.id, name: String(fd(c).name || ''), status: r.status, added: r.added, error: r.error }); }
  return { ok: true, done: out, left: Math.max(0, todo.length - out.length) };
}
// ── v1.3.39 · keep, drop, people, and kept pieces (the Pieces tab) ──────────────────────────────────────────────
const MEDIA_SLUGS = { title: 'title-admin', customer: 'customer', role: 'component-role' };   // as Scenario B and ix-asset-list use them
const TRIM = '-/trim/';                                                                         // HC-P-AMS11D-8 · v1.3.46
function trimmed(u) { u = String(u || ''); if (!/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(u) || u.includes(TRIM)) return u; return u.replace(/\/?$/, '/') + TRIM; }
async function findsMark(run, b) {
  const sc = await scope(run, b && b.publisher), db = findDb(run);
  const id = String((b && b.findId) || ''), st = String((b && b.status) || '');
  if (!['kept', 'dropped', 'to-check'].includes(st)) throw httpErr(400, 'status must be kept, dropped or to-check.');
  const row = await db.prepare('SELECT * FROM site_finds WHERE id = ?').bind(id).first();
  if (!row) throw httpErr(404, 'No website find ' + id + '.');
  if (row.publisher_id !== sc.publisherId) throw httpErr(403, 'That find is not one of this publisher’s.');
  const who = (run.who && (run.who.email || run.who.memberId)) || null, now = new Date().toISOString();
  await db.prepare('UPDATE site_finds SET status = ?, media_id = COALESCE(?, media_id), person_id = COALESCE(?, person_id), checked_at = ?, checked_by = ? WHERE id = ?')
    .bind(st, b.mediaId || null, b.personId || null, st === 'to-check' ? null : now, st === 'to-check' ? null : who, id).run();
  if (st === 'kept' && /^[0-9a-f]{24}$/.test((b && b.offerPersonId) || '')) await db.prepare("UPDATE site_finds SET offer_person_id = ?, offer_status = 'open' WHERE id = ?").bind(b.offerPersonId, id).run();   // v1.3.46
  if (st === 'kept') {   // v1.3.48: who is in the kept picture
    const mid = b.mediaId || row.media_id; let pid = b.personId || b.offerPersonId || '';
    if (!pid && row.person_name && mid) { try { const { coll, P } = await peopleSchema(run); const hit = (await run.listAll(coll)).find(p => !p.isArchived && refIds(fd(p)[P.customer]).includes(row.customer_id) && keyOf(fd(p)[P.name]) === keyOf(row.person_name)); if (hit) pid = hit.id; } catch (e) { run.warn(e.message); } }
    if (pid && mid) await tagQuiet(run, mid, pid);
  }
  return { ok: true, id, status: st };
}
async function peopleSchema(run) {
  const C = run.cfg.collections;
  if (!/^[0-9a-f]{24}$/.test(C.people || '')) throw httpErr(500, 'IX_CONFIG.collections.people (the PEOPLE collection id) is not set on ix-sales.');
  const s = await run.schema(C.people), fs = (s && s.fields) || [];
  const by = re => { const f = fs.find(x => re.test(String(x.displayName || '').trim())); return f ? f.slug : ''; };
  const P = { name: by(/^name$/i) || 'name', job: by(/^job ?title$/i), head: by(/^head ?shot$/i), customer: by(/^customer$/i), publisher: by(/^publisher$/i), source: by(/^source$/i), email: by(/^e-?mail$/i), phone: by(/^phone$/i), bio: by(/^bio/i) };   // v1.3.48: email, phone, bio
  const miss = ['job', 'head', 'customer', 'publisher'].filter(k => !P[k]);
  if (miss.length) throw httpErr(500, 'PEOPLE has no field named ' + miss.map(k => ({ job: 'Job title', head: 'Headshot', customer: 'Customer', publisher: 'Publisher' })[k]).join(', ') + '.');
  return { coll: C.people, P };
}
// v1.3.48 · who is in a picture: MEDIA's "People" field (multi-reference to PEOPLE), found by name
async function mediaPeopleSlug(run) {
  const C = run.cfg.collections; if (!/^[0-9a-f]{24}$/.test(C.media || '')) return '';
  const s = await run.schema(C.media), f = ((s && s.fields) || []).find(x => /^people$/i.test(String(x.displayName || '').trim()));
  if (f && f.type && f.type !== 'MultiReference') throw httpErr(500, 'MEDIA\u2019s People field is a ' + f.type + ' field. It must be a Multi-reference to PEOPLE: delete it in Webflow and add it again as Multi-reference.');   // v1.3.50
  return f ? f.slug : '';
}
async function tagPerson(run, mediaId, personId, add) {   // returns false when MEDIA has no People field yet
  if (!/^[0-9a-f]{24}$/.test(mediaId || '') || !/^[0-9a-f]{24}$/.test(personId || '')) return false;
  const slug = await mediaPeopleSlug(run); if (!slug) return false;
  const it = await run.getItem(run.cfg.collections.media, mediaId); if (!it) return false;
  const now = refIds(fd(it)[slug]), has = now.includes(personId);
  if (add === has) return true;
  const next = add ? now.concat([personId]) : now.filter(x => x !== personId);
  const w = await run.patch(run.cfg.collections.media, mediaId, { [slug]: next });
  if ((w.unconfirmed || []).length) throw httpErr(502, 'Webflow did not keep who is in picture ' + mediaId + '.');
  return true;
}
async function tagQuiet(run, mediaId, personId) { try { if (!(await tagPerson(run, mediaId, personId, true))) run.warn('MEDIA has no People field, so picture ' + mediaId + ' was not tagged.'); } catch (e) { run.warn(e.message); } }
async function peopleFields(run) {
  const { P } = await peopleSchema(run), m = await mediaPeopleSlug(run);
  return { ok: true, people: { name: P.name, job: P.job, head: P.head, customer: P.customer, email: P.email || '', phone: P.phone || '', bio: P.bio || '' }, mediaPeople: m };
}
async function peoplePhoto(run, b) {
  const sc = await scope(run, b && b.publisher);
  const p = await pieceRow(run, sc, 'person', b && b.personId), m = await pieceRow(run, sc, 'media', b && b.mediaId);
  if (b.add === false && String(fd(p.it)[p.P.head] || '') === m.it.id) throw httpErr(409, 'That picture is their headshot. Choose another headshot first.');
  if (!(await tagPerson(run, m.it.id, p.it.id, b.add !== false))) throw httpErr(500, 'MEDIA has no field named People. Add it in Webflow (a Multi-reference to PEOPLE) first.');
  return { ok: true, personId: p.it.id, mediaId: m.it.id, tagged: b.add !== false };
}
async function peopleCreate(run, b) {
  const { sc, cid } = await findCustomer(run, b);
  const { coll, P } = await peopleSchema(run);
  const name = String((b && b.name) || '').trim().slice(0, 120); if (!name) throw httpErr(400, 'A person needs a name.');
  const same = (await run.listAll(coll)).find(p => !p.isArchived && refIds(fd(p)[P.customer]).includes(cid) && keyOf(fd(p)[P.name]) === keyOf(name));   // v1.3.46: one person per customer
  if (same) return { ok: true, personId: same.id, existed: true };
  const f = { [P.name]: name, [P.publisher]: sc.publisherId, [P.customer]: cid };
  if (P.job) f[P.job] = String((b && b.job) || '').trim().slice(0, 120);
  if (b && /^[0-9a-f]{24}$/.test(b.mediaId || '')) f[P.head] = b.mediaId;
  if (P.source && b && b.source) { try { f[P.source] = await run.optId(coll, P.source, String(b.source)); } catch (e) { run.warn(e.message); } }
  const r = await run.create(coll, f);
  if ((r.unconfirmed || []).length) run.warn('Webflow did not keep ' + r.unconfirmed.join(', ') + ' on the new PEOPLE row.');
  if (f[P.head]) await tagQuiet(run, f[P.head], r.id);   // v1.3.48
  if (P.email && b && b.email) { try { await run.patch(coll, r.id, { [P.email]: String(b.email).trim().slice(0, 200) }); } catch (e) { run.warn(e.message); } }
  return { ok: true, personId: r.id };
}
async function pieceRow(run, sc, kind, id) {
  const C = run.cfg.collections;
  if (!/^[0-9a-f]{24}$/.test(id || '')) throw httpErr(400, 'Missing or malformed id.');
  if (kind === 'person') {
    const { coll, P } = await peopleSchema(run);
    const it = await run.getItem(coll, id); if (!it) throw httpErr(404, 'No PEOPLE row ' + id + '.');
    if (!refIds(fd(it)[P.publisher]).includes(sc.publisherId)) throw httpErr(403, 'That person is not one of this publisher’s.');
    return { coll, it, P };
  }
  if (kind !== 'media') throw httpErr(400, 'kind must be media or person.');
  if (!/^[0-9a-f]{24}$/.test(C.media || '')) throw httpErr(500, 'IX_CONFIG.collections.media is not set on ix-sales.');
  const it = await run.getItem(C.media, id); if (!it) throw httpErr(404, 'No MEDIA row ' + id + '.');
  const f = fd(it), custs = await customerIds(run, sc);
  if (!refIds(f[MEDIA_SLUGS.title]).some(t => sc.taIds.has(t)) && !refIds(f[MEDIA_SLUGS.customer]).some(c => custs.has(c))) throw httpErr(403, 'That picture is not one of this publisher’s.');
  return { coll: C.media, it };
}
async function piecesUpdate(run, b) {
  const sc = await scope(run, b && b.publisher), kind = String((b && b.kind) || '');
  const { coll, it, P } = await pieceRow(run, sc, kind, b && b.id);
  const ch = {};
  if (b.name != null) { const n = String(b.name).trim().slice(0, 200); if (!n) throw httpErr(400, 'The name cannot be empty.'); ch[kind === 'person' ? P.name : 'name'] = n; }
  if (kind === 'person' && b.job != null && P.job) ch[P.job] = String(b.job).trim().slice(0, 120);
  if (kind === 'media' && b.role) ch[MEDIA_SLUGS.role] = await run.optId(coll, MEDIA_SLUGS.role, String(b.role));
  if (kind === 'media' && (b.trim === true || String(b.role || '') === 'Logo')) {   // v1.3.46: a logo is its trimmed copy
    const cur = String(fd(it)['image-url'] || (fd(it).image && fd(it).image.url) || ''), t = trimmed(cur);
    if (t && t !== cur) { ch['image-url'] = t; ch.image = { url: t }; }
  }
  if (kind === 'person' && b.head) { const m = await pieceRow(run, sc, 'media', String(b.head)); ch[P.head] = m.it.id; }   // v1.3.47
  if (kind === 'person') for (const [k, label, max] of [['email', 'Email', 200], ['phone', 'Phone', 60], ['bio', 'Bio', 2000]]) {   // v1.3.48
    if (b[k] == null) continue; if (!P[k]) throw httpErr(400, 'PEOPLE has no field named ' + label + '. Add it in Webflow first.');
    ch[P[k]] = String(b[k]).trim().slice(0, max);
  }
  if (b.takeOff) ch[kind === 'person' ? P.customer : MEDIA_SLUGS.customer] = null;
  if (!Object.keys(ch).length) throw httpErr(400, 'Nothing to change.');
  const r = await run.patch(coll, it.id, ch);
  const lost = (r.unconfirmed || []).filter(k => k !== 'image');   // v1.3.46: Webflow re-hosts an Image field, so its url never echoes; image-url is the check
  if (lost.length) throw httpErr(502, 'Webflow did not keep ' + lost.join(', ') + ' on ' + String(fd(it).name || it.id) + '.');
  if (kind === 'person' && ch[P.head]) await tagQuiet(run, ch[P.head], it.id);   // v1.3.48: a headshot is a photo of them
  return { ok: true, id: it.id, changed: Object.keys(ch) };
}
async function piecesDelete(run, b) {
  const sc = await scope(run, b && b.publisher), kind = String((b && b.kind) || '');
  const { coll, it } = await pieceRow(run, sc, kind, b && b.id);
  if (kind === 'media') {
    const C = run.cfg.collections, id = it.id, f = fd(it);
    const file = (String(f['image-url'] || (f.image && f.image.url) || '').match(UC_FILE_ID) || [])[0] || '';
    const held = (await run.listAll(C.ads)).filter(a => refIds(fd(a)[JOIN.ad.media]).includes(id)).map(a => String(fd(a).name || a.id));
    if (held.length) throw httpErr(409, 'Not deleted: ' + held.length + ' ad(s) use this picture (' + held.slice(0, 3).join(', ') + ').');
    const keys = ['articles', 'events', 'realEstate'].filter(k => /^[0-9a-f]{24}$/.test(C[k] || ''));
    if (/^[0-9a-f]{24}$/.test(C.people || '')) keys.push('people');
    for (const k of keys) for (const row of await run.listAll(C[k])) {
      const blob = JSON.stringify(row.fieldData || {}).toLowerCase();
      if (blob.includes(id) || (file && blob.includes(file.toLowerCase()))) throw httpErr(409, 'Not deleted: ' + ({ articles: 'an article', events: 'an event', realEstate: 'a listing', people: 'a person' })[k] + ' (' + String(fd(row).name || row.id) + ') uses this picture.');
    }
  }
  await run.remove(coll, it.id);
  return { ok: true, id: it.id, deleted: true };
}

// ── v1.3.44 · Send us your pictures (Ad Maker S11d) ─────────────────────────────────────────────────────────────
// One link per customer, no end date, made on the customer's Pieces tab. The customer's page (www.inbxify.com/review?p=<token>)
// adds files, says what each one is, and sends them. Each file lands on Uploadcare (the original), then a MEDIA row through
// Scenario B on the customer (Logo, Headshot, Other), and a person on PEOPLE (Source "Sent by the customer"). Nothing
// replaces anything: a person whose name the customer already has on PEOPLE keeps their headshot, and the sent one is
// offered on the Pieces tab ("Use the sent headshot instead").
const PICS = { maxFiles: 40, maxBytes: 20 * 1024 * 1024, maxPreview: 2000000, parallel: 3, noteMax: 4000, nameMax: 120,   // HC-P-AMS11D-2
  page: 'https://www.inbxify.com/pictures', param: 'p', channel: 'reformatter', source: 'Sent by the customer' };
const PICS_ROLE = { logo: { key: 'logo', label: 'Logo' }, person: { key: 'headshot', label: 'Headshot' }, picture: { key: 'other', label: 'Other' } };   // HC-P-AMS11D-3
const PICS_WORDS = {                                                                                                       // HC-P-AMS11D-4
  subject: (o) => 'Pictures for your ' + o.title + ' ads',
  message: (o) => 'Hi,\n\nTo make your ads, ' + o.first + ' at ' + o.company + ' would like your logo, photos of the people customers will meet, and pictures of your work or your place. Add them here, no login needed. You can use the same link again any time to send more.\n\nThanks,\n' + o.person + '\n' + o.company,
  button: 'Add your pictures',
  notice: (o) => o.customer + ' sent you ' + o.n + ' file' + (o.n === 1 ? '' : 's'),
  noticeLede: (o) => o.who + ' at ' + o.customer + ' sent ' + o.n + ' file' + (o.n === 1 ? '' : 's') + ' with your "Send us your pictures" link. They are kept on ' + o.customer + '’s Pieces tab, ready for Ad Maker.',
  noticeNote: 'Their note: ', noticeFail: (n) => n + ' file' + (n === 1 ? '' : 's') + ' did not arrive. They can send ' + (n === 1 ? 'it' : 'them') + ' again with the same link.',
  kinds: { logo: 'Logo', person: 'Person', picture: 'Picture' },
};
function picsCfg(run) { return Object.assign({}, PICS, (run.cfg.pictures && typeof run.cfg.pictures === 'object') ? run.cfg.pictures : {}); }
function picsUrl(run, token) { const c = picsCfg(run); return c.page + (c.page.includes('?') ? '&' : '?') + c.param + '=' + token; }
function ucBase(run) { const b = String(run.cfg.uploadcareBase || '').trim().replace(/\/+$/, ''); return /^https:\/\//.test(b) ? b : ''; }
function picsProblems(run) {
  const out = [];
  if (!ucBase(run)) out.push('IX_CONFIG.uploadcareBase is not set on ix-sales (the Uploadcare address the pictures are shown from, as TA_CONFIG.uploadcareBase).');
  if (!/^https:\/\/hook\./.test(String((run.cfg.webhooks || {}).conditioner || ''))) out.push('IX_CONFIG.webhooks.conditioner is not set on ix-sales (Scenario B, as TA_CONFIG.makeConditioner).');
  if (!/^[0-9a-f]{24}$/.test((run.cfg.collections || {}).people || '')) out.push('IX_CONFIG.collections.people is not set on ix-sales.');
  if (!/^[0-9a-f]{24}$/.test((run.cfg.collections || {}).media || '')) out.push('IX_CONFIG.collections.media is not set on ix-sales.');
  if (!run.env.UPLOADCARE_PUB_KEY) out.push('UPLOADCARE_PUB_KEY is not set on ix-sales.');
  try { findDb(run); } catch (e) { out.push(e.message); }
  return out;
}
function linkOut(run, r) {
  if (!r) return null;
  return { token: r.token, url: picsUrl(run, r.token), on: r.status === 'on', createdAt: r.created_at, createdBy: r.created_by || '', openedAt: r.opened_at || null, lastOpenedAt: r.last_opened_at || null,
    emailedAt: r.emailed_at || null, emailedTo: r.emailed_to || '', emailedBy: r.emailed_by || '', emails: r.emails || 0, offAt: r.off_at || null, offBy: r.off_by || '' };
}
async function picsContext(run, sc, c) {                              // the customer's title (for Scenario B and the email), the publisher's card
  const custTitles = refIds(fd(c)[JOIN.customer.titles]).filter(t => sc.taIds.has(t)), ta = sc.taById.get(custTitles[0]) || sc.tas[0];
  const pub = await publisherCard(run, sc.publisherId);
  return { ta, titleSlug: String(fd(ta).slug || ''), titleName: String(fd(ta).name || '') || pub.company, pub, first: String(pub.person || '').split(' ')[0] || pub.company };
}
async function picsLatest(run, cid) { return findDb(run).prepare('SELECT * FROM picture_links WHERE customer_id = ? ORDER BY created_at DESC LIMIT 1').bind(cid).first(); }
function fileOut(r) {
  return { id: r.id, status: r.status, kind: r.kind || null, label: r.label || '', person: r.person_name ? { name: r.person_name, job: r.person_job || '' } : null, name: r.file_name, mime: r.mime,
    uuid: r.uc_uuid, mediaId: r.media_id || null, personId: r.person_id || null, offerPersonId: r.offer_person_id || null, offerStatus: r.offer_status || null, sentAt: r.sent_at || null, sentBy: r.sent_by || '', error: r.error || '' };
}
// GET /pictures/link?publisher=&customer=  (staff) → the link, what was sent, the email draft
async function picsLinkGet(run, url) {
  const { sc, c, cid } = await findCustomer(run, { publisher: url.searchParams.get('publisher'), customerId: url.searchParams.get('customer') });
  const db = findDb(run), x = await picsContext(run, sc, c), r = await picsLatest(run, cid);
  const sends = ((await db.prepare('SELECT * FROM picture_sends WHERE customer_id = ? ORDER BY sent_at DESC LIMIT 5').bind(cid).all()).results || [])
    .map(s => ({ id: s.id, at: s.sent_at, by: s.sender_name || '', note: s.note || '', files: s.files || 0, failed: s.failed || 0 }));
  const kept = ((await db.prepare("SELECT * FROM picture_files WHERE customer_id = ? AND status = 'kept' ORDER BY sent_at DESC").bind(cid).all()).results || []).map(fileOut);
  const pub = x.pub, cust = String(fd(c).name || ''), o = { title: x.titleName, first: x.first, company: pub.company, person: pub.person || pub.company };
  return { ok: true, customer: { id: cid, name: cust, email: String(brandOf(fd(c)).email || '').trim() }, link: linkOut(run, r), sends, kept,
    draft: { to: String(brandOf(fd(c)).email || '').trim(), subject: PICS_WORDS.subject(o), message: PICS_WORDS.message(o), button: PICS_WORDS.button,
      fromName: pub.person ? pub.person + ' at ' + pub.company : pub.company, replyTo: pub.email || '' },
    publisher: { company: pub.company, person: pub.person, email: pub.email }, problems: picsProblems(run) };
}
// POST /pictures/link { publisher, customerId } (staff) → the customer's link: the one that is on, else a new one
async function picsLinkMake(run, b) {
  const { cid, c, sc } = await findCustomer(run, b);
  const probs = picsProblems(run); if (probs.length) throw httpErr(500, 'The link was not made: ' + probs.join(' '));
  const db = findDb(run), cur = await picsLatest(run, cid);
  if (cur && cur.status === 'on') return Object.assign(await picsLinkGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cid)), { made: false });
  const token = randomToken(), now = iso();
  await db.prepare('INSERT INTO picture_links (token, publisher_id, customer_id, customer_name, status, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(token, sc.publisherId, cid, String(fd(c).name || ''), 'on', now, run.actor() || null).run();
  return Object.assign(await picsLinkGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cid)), { made: true });
}
// POST /pictures/link/off { publisher, customerId } (staff)
async function picsLinkOff(run, b) {
  const { cid, sc } = await findCustomer(run, b);
  await findDb(run).prepare("UPDATE picture_links SET status = 'off', off_at = ?, off_by = ? WHERE customer_id = ? AND status = 'on'").bind(iso(), run.actor() || null, cid).run();
  return picsLinkGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cid));
}
// POST /pictures/link/email { publisher, customerId, to, subject, message } (staff) → sent in the publisher's name, replies to the publisher
async function picsLinkEmail(run, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff send this email.');
  const { cid, c, sc } = await findCustomer(run, b);
  const db = findDb(run), r = await picsLatest(run, cid);
  if (!r || r.status !== 'on') throw httpErr(409, 'This customer has no pictures link that is on. Make one first.');
  const to = String(b.to || '').trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) throw httpErr(400, 'Add the address to send to.');
  const x = await picsContext(run, sc, c), pub = x.pub, o = { title: x.titleName, first: x.first, company: pub.company, person: pub.person || pub.company };
  const subject = String(b.subject || '').replace(/\s+/g, ' ').trim().slice(0, MAIL_SUBJECT_MAX) || PICS_WORDS.subject(o);
  const message = String(b.message || '').replace(/\r\n?/g, '\n').trim().slice(0, MAIL_MESSAGE_MAX) || PICS_WORDS.message(o);
  const link = picsUrl(run, r.token);
  const text = message + '\n\n' + PICS_WORDS.button + ': ' + link;
  const html = mailShell(message.split(/\n{2,}/).map(par => '<p style="' + MAIL_P + '">' + escH(par).replace(/\n/g, '<br>') + '</p>').join('') +
    '<p style="margin:8px 0 12px;"><a href="' + escH(link) + '" style="display:inline-block;padding:14px 24px;background:#22252B;color:#FFFFFF;border-radius:3px;font:600 16px/1 Helvetica,Arial,sans-serif;text-decoration:none;">' + escH(PICS_WORDS.button) + '</a></p>' +
    '<p style="' + MAIL_P + 'font-size:13px;color:#5A5E66;margin:0;">' + escH(link) + '</p>');
  const mail = await sendMail(run, { to, subject, html, text, replyTo: pub.email || '', fromName: pub.person ? pub.person + ' at ' + pub.company : pub.company }, true);
  await db.prepare('UPDATE picture_links SET emailed_at = ?, emailed_to = ?, emailed_by = ?, emails = COALESCE(emails, 0) + 1 WHERE token = ?').bind(iso(), to, run.actor() || null, r.token).run();
  return Object.assign(await picsLinkGet(run, new URL('https://x/?publisher=' + sc.publisherId + '&customer=' + cid)), { mailId: mail.id, sentTo: to });
}
// POST /pictures/offer { publisher, fileId, use } (staff) → use the sent headshot on the person it was offered to, or keep theirs
async function picsOffer(run, b) {
  const sc = await scope(run, b && b.publisher), db = findDb(run);
  const row = await db.prepare('SELECT * FROM picture_files WHERE id = ?').bind(String((b && b.fileId) || '')).first();
  if (!row || row.publisher_id !== sc.publisherId) throw httpErr(404, 'No sent file ' + ((b && b.fileId) || '') + ' for this publisher.');
  if (!row.offer_person_id || row.offer_status !== 'open') throw httpErr(409, 'That headshot is no longer waiting for a choice.');
  if (b.use === true) {
    const { coll, P } = await peopleSchema(run), it = await run.getItem(coll, row.offer_person_id);   // the person the send matched by name on this customer
    if (!it || !(refIds(fd(it)[P.customer]).includes(row.customer_id) || refIds(fd(it)[P.publisher]).includes(sc.publisherId))) throw httpErr(404, 'The person this headshot was offered to is no longer on this customer.');
    const w = await run.patch(coll, it.id, { [P.head]: row.media_id });
    if ((w.unconfirmed || []).length) throw httpErr(502, 'Webflow did not keep the new headshot on ' + String(fd(it)[P.name] || it.id) + '.');
  }
  await db.prepare('UPDATE picture_files SET offer_status = ?, person_id = CASE WHEN ? THEN offer_person_id ELSE person_id END WHERE id = ?').bind(b.use === true ? 'used' : 'declined', b.use === true ? 1 : 0, row.id).run();
  return { ok: true, id: row.id, offerStatus: b.use === true ? 'used' : 'declined' };
}

// ── the customer's page: origin + the token, no login ──
async function picsByToken(run, token) {
  if (!/^[0-9a-f]{32}$/.test(token || '')) throw httpErr(404, 'This link is not one we made.');
  const r = await findDb(run).prepare('SELECT * FROM picture_links WHERE token = ?').bind(token).first();
  if (!r) throw httpErr(404, 'This link is not one we made.');
  return r;
}
async function picsPageGet(run, token) {
  const r = await picsByToken(run, token);
  const sc = await scope(run, r.publisher_id), c = await run.getItem(run.cfg.collections.customers, r.customer_id);
  const x = c ? await picsContext(run, sc, c) : { pub: await publisherCard(run, r.publisher_id), titleName: '' };
  const pub = x.pub, out = { ok: true, kind: 'pictures', on: r.status === 'on', publisher: { company: pub.company, person: pub.person, logo: pub.logo, email: r.status === 'on' ? '' : pub.email },
    title: x.titleName || pub.company, customer: c ? String(fd(c).name || '') : r.customer_name || '', limits: { files: picsCfg(run).maxFiles, bytes: picsCfg(run).maxBytes } };
  if (r.status === 'on') {
    const now = iso();
    await findDb(run).prepare('UPDATE picture_links SET opened_at = COALESCE(opened_at, ?), last_opened_at = ? WHERE token = ?').bind(now, now, token).run().catch(e => run.warn('Could not record the open: ' + e.message));
  }
  return out;
}
// POST /pictures/<token>/file  multipart: file (the original), preview (a small JPEG the page made, optional) → the file, and the guess
async function picsFile(run, token, request) {
  const r = await picsByToken(run, token); if (r.status !== 'on') throw httpErr(410, 'This link is turned off.');
  const cfg = picsCfg(run), key = run.env.UPLOADCARE_PUB_KEY; if (!key) throw httpErr(500, 'UPLOADCARE_PUB_KEY is not set on this Worker.');
  let form; try { form = await request.formData(); } catch (e) { throw httpErr(400, 'Send the file as multipart form data, field "file".'); }
  const file = form.get('file'); if (!file || typeof file === 'string') throw httpErr(400, 'No file was sent.');
  if (file.size > cfg.maxBytes) throw httpErr(413, 'That file is too big (' + Math.round(cfg.maxBytes / 1048576) + ' MB at most).');
  const db = findDb(run);
  const count = await db.prepare("SELECT COUNT(*) AS n FROM picture_files WHERE token = ? AND status = 'uploaded' AND created_at > ?").bind(token, new Date(Date.now() - 86400000).toISOString()).first();
  if (count && count.n >= cfg.maxFiles * 3) throw httpErr(429, 'Too many files waiting on this link today. Send the ones you have first.');
  const name = String(file.name || 'file').slice(0, 200), mime = String(file.type || 'application/octet-stream').slice(0, 100);
  const up = new FormData(); up.append('UPLOADCARE_PUB_KEY', key); up.append('UPLOADCARE_STORE', 'auto'); up.append('file', file, name);
  const res = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: up });
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || !j.file) throw httpErr(502, 'The file did not land (Uploadcare ' + res.status + ').');
  let guess = null;
  const prev = form.get('preview');
  if (prev && typeof prev !== 'string' && prev.size > 0 && prev.size <= cfg.maxPreview && run.env.EXTRACT && typeof run.env.EXTRACT.fetch === 'function') {
    try {
      const bytes = new Uint8Array(await prev.arrayBuffer()); let b64 = ''; for (let i = 0; i < bytes.length; i += 0x8000) b64 += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      const er = await run.env.EXTRACT.fetch('https://extract-client/sent-pictures', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business: r.customer_name || '', files: [{ i: 0, name, type: String(prev.type || 'image/jpeg'), b64: btoa(b64) }] }) });
      const ej = await er.json().catch(() => null);
      const p = ej && ej.ok && Array.isArray(ej.pictures) ? ej.pictures[0] : null;
      if (p) guess = { kind: p.kind, label: p.label || '', person: p.person || null };
      else run.warn('No guess for ' + name + ': ' + ((ej && ej.error) || ('extract-client HTTP ' + er.status)));
    } catch (e) { run.warn('No guess for ' + name + ': ' + ((e && e.message) || e)); }
  }
  const id = crypto.randomUUID();
  await db.prepare('INSERT INTO picture_files (id, token, publisher_id, customer_id, uc_uuid, file_name, mime, bytes, guess_json, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, token, r.publisher_id, r.customer_id, j.file, name, mime, file.size, guess ? JSON.stringify(guess) : null, 'uploaded', iso()).run();
  return { ok: true, file: { id, name, mime, size: file.size }, guess };
}
// POST /pictures/<token>/send { name, note, files: [{ id, kind, label, person: { name, job } }] } → MEDIA (and PEOPLE) for each file
async function picsSend(run, token, b) {
  const r = await picsByToken(run, token); if (r.status !== 'on') throw httpErr(410, 'This link is turned off.');
  const cfg = picsCfg(run), db = findDb(run), C = run.cfg.collections;
  const probs = picsProblems(run); if (probs.length) throw httpErr(500, 'Nothing was sent: ' + probs.join(' '));
  const who = String((b && b.name) || '').trim().slice(0, cfg.nameMax); if (!who) throw httpErr(400, 'Add your name, then send.');
  const note = String((b && b.note) || '').replace(/\r\n?/g, '\n').trim().slice(0, cfg.noteMax);
  const want = (Array.isArray(b && b.files) ? b.files : []).slice(0, cfg.maxFiles);
  if (!want.length) throw httpErr(400, 'Add at least one file.');
  const rows = [];
  for (const w of want) {
    const row = await db.prepare('SELECT * FROM picture_files WHERE id = ? AND token = ?').bind(String(w && w.id || ''), token).first();
    if (!row) throw httpErr(400, 'A file was not found on this link. Remove it and add it again.');
    if (row.status === 'kept') continue;                                           // already arrived (a second click)
    const kind = PICS_ROLE[w.kind] ? w.kind : null; if (!kind) throw httpErr(400, 'Say what ' + row.file_name + ' is: Our logo, A person or A picture.');
    const pn = kind === 'person' ? String((w.person && w.person.name) || '').trim().slice(0, 80) : '';
    if (kind === 'person' && !pn) throw httpErr(400, 'Add the name of the person in ' + row.file_name + '.');
    rows.push({ row, kind, label: String(w.label || '').trim().slice(0, 120), pn, pj: kind === 'person' ? String((w.person && w.person.job) || '').trim().slice(0, 80) : '' });
  }
  const sc = await scope(run, r.publisher_id), c = await run.getItem(C.customers, r.customer_id);
  if (!c) throw httpErr(404, 'The customer for this link was not found.');
  const x = await picsContext(run, sc, c), cust = String(fd(c).name || r.customer_name || ''), base = ucBase(run);
  const sendId = crypto.randomUUID(), now = iso();
  await db.prepare('INSERT INTO picture_sends (id, token, publisher_id, customer_id, sent_at, sender_name, note, files, failed) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0)').bind(sendId, token, r.publisher_id, r.customer_id, now, who, note || null).run();
  let people = null, P = null, pcoll = null;
  if (rows.some(x2 => x2.kind === 'person')) { const ps = await peopleSchema(run); P = ps.P; pcoll = ps.coll;
    people = (await run.listAll(pcoll)).filter(p => !p.isArchived && refIds(fd(p)[P.customer]).includes(r.customer_id)); }
  const roleIds = await run.optMap(C.media, MEDIA_SLUGS.role).catch(() => new Map());
  const done = [], failed = [];
  for (let i = 0; i < rows.length; i += cfg.parallel) {
    await Promise.all(rows.slice(i, i + cfg.parallel).map(async x2 => {
      const { row, kind } = x2, role = PICS_ROLE[kind];
      const label = kind === 'person' ? x2.pn : kind === 'logo' ? (x2.label || cust + ' logo') : (x2.label || 'Picture');
      try {
        const hook = needHook(run, 'conditioner', 'Scenario B');
        const hr = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'createMediaFromBrowserUpload', uploadcareUuid: row.uc_uuid,
          uploadcareUrl: kind === 'logo' ? trimmed(base + '/' + row.uc_uuid + '/') : base + '/' + row.uc_uuid + '/', originalFilename: label, mimeType: row.mime || 'image/jpeg', titleSlug: x.titleSlug, taItemId: x.ta.id, componentRole: role.key,
          customerId: r.customer_id, customerName: cust, autoAttach: false, sourceChannel: cfg.channel, source: 'ix-sales-v' + VERSION + ' sent-by-customer' }) });
        const hj = await hr.json().catch(() => null), mediaId = hj && hj.ok === true && (hj.mediaId || hj.mediaItemId);
        if (!mediaId) throw new Error('Scenario B did not confirm the MEDIA row' + (hr.ok ? '' : ' (HTTP ' + hr.status + ')'));
        const m = await run.getItem(C.media, mediaId);                                        // the kind must be right (TOAST-TRUTH)
        if (m && (roleIds.get(fd(m)[MEDIA_SLUGS.role]) || '') !== role.label) {
          const w = await run.patch(C.media, mediaId, { [MEDIA_SLUGS.role]: await run.optId(C.media, MEDIA_SLUGS.role, role.label) });
          if ((w.unconfirmed || []).length) run.warn(label + ': the MEDIA row was made but its kind did not save as ' + role.label + '.');
        }
        let personId = null, offer = null;
        if (kind === 'person') {
          const same = people.find(p => keyOf(fd(p)[P.name]) === keyOf(x2.pn));
          if (same) offer = same.id;                                                          // nothing replaces anything: offered on the Pieces tab
          else {
            const f = { [P.name]: x2.pn, [P.publisher]: r.publisher_id, [P.customer]: r.customer_id, [P.head]: mediaId };
            if (P.job) f[P.job] = x2.pj;
            if (P.source) { try { f[P.source] = await run.optId(pcoll, P.source, cfg.source); } catch (e) { run.warn(e.message + ' (add "' + cfg.source + '" to PEOPLE Source)'); } }
            const pr = await run.create(pcoll, f); personId = pr.id;
            people.push({ id: pr.id, fieldData: f });
            if ((pr.unconfirmed || []).length) run.warn('Webflow did not keep ' + pr.unconfirmed.join(', ') + ' on the new PEOPLE row for ' + x2.pn + '.');
          }
        }
        await db.prepare("UPDATE picture_files SET status = 'kept', send_id = ?, kind = ?, label = ?, person_name = ?, person_job = ?, media_id = ?, person_id = ?, offer_person_id = ?, offer_status = ?, sent_at = ?, sent_by = ?, error = NULL WHERE id = ?")
          .bind(sendId, kind, label, kind === 'person' ? x2.pn : null, kind === 'person' ? x2.pj : null, mediaId, personId, offer, offer ? 'open' : null, now, who, row.id).run();
        done.push({ id: row.id, kind, label, mediaId, personId, offered: !!offer });
      } catch (e) {
        const msg = String((e && e.message) || e).slice(0, 300);
        await db.prepare("UPDATE picture_files SET status = 'failed', send_id = ?, error = ? WHERE id = ?").bind(sendId, msg, row.id).run().catch(() => {});
        failed.push({ id: row.id, name: row.file_name, error: msg });
      }
    }));
  }
  await db.prepare('UPDATE picture_sends SET files = ?, failed = ? WHERE id = ?').bind(done.length, failed.length, sendId).run();
  if (!done.length && failed.length) throw httpErr(502, 'Your files did not arrive: ' + failed[0].error);
  let notify = null;
  const pub = x.pub;
  if (done.length && pub.email) {
    const o = { customer: cust, n: done.length, who };
    const lines = done.map(d => PICS_WORDS.kinds[d.kind] + ': ' + d.label);
    const parts = [PICS_WORDS.noticeLede(o)].concat(note ? [PICS_WORDS.noticeNote + note] : []).concat([lines.join('\n')]).concat(failed.length ? [PICS_WORDS.noticeFail(failed.length)] : []);
    notify = await sendMail(run, { to: pub.email, subject: PICS_WORDS.notice(o).slice(0, MAIL_SUBJECT_MAX), text: parts.join('\n\n'),
      html: mailShell(parts.map(p => '<p style="' + MAIL_P + 'white-space:pre-line;">' + escH(p) + '</p>').join('')) }, false)
      .then(m => ({ sent: true, id: m.id }), e => { run.warn('The files are kept, but the publisher was not emailed: ' + ((e && e.message) || e)); return { sent: false }; });
  }
  return { ok: true, sent: done.length, failed, notify: notify ? notify.sent : false };
}

// ── v1.3.46 · POST /finds/offer { publisher, findId, use } · a website headshot kept as a Picture, offered to a known person ──
async function findsOffer(run, b) {
  const sc = await scope(run, b && b.publisher), db = findDb(run);
  const row = await db.prepare('SELECT * FROM site_finds WHERE id = ?').bind(String((b && b.findId) || '')).first();
  if (!row || row.publisher_id !== sc.publisherId) throw httpErr(404, 'No website find ' + ((b && b.findId) || '') + ' for this publisher.');
  if (!row.offer_person_id || row.offer_status !== 'open' || !row.media_id) throw httpErr(409, 'That headshot is no longer waiting for a choice.');
  if (b.use === true) {
    const { coll, P } = await peopleSchema(run), it = await run.getItem(coll, row.offer_person_id);
    if (!it || !(refIds(fd(it)[P.customer]).includes(row.customer_id) || refIds(fd(it)[P.publisher]).includes(sc.publisherId))) throw httpErr(404, 'The person this headshot was offered to is no longer on this customer.');
    const w = await run.patch(coll, it.id, { [P.head]: row.media_id });
    if ((w.unconfirmed || []).length) throw httpErr(502, 'Webflow did not keep the new headshot on ' + String(fd(it)[P.name] || it.id) + '.');
  }
  await db.prepare('UPDATE site_finds SET offer_status = ? WHERE id = ?').bind(b.use === true ? 'used' : 'declined', row.id).run();
  return { ok: true, id: row.id, offerStatus: b.use === true ? 'used' : 'declined' };
}

// ══ v1.3.56 · MONTH PLAN SHARE (Month Plan S3, rulings of 11 Dec 2026, claude/Month-Plan-S3-Share-Scoping-v0_2.md) ══
// A shared month plan is a frozen picture (version n of one title and one month, HC-P-MP3-2) that TA Studio's Month Plan
// sends with Share. The Portal shows only those versions. Notes are numbered per title and month and keep their number
// for the month (HC-P-MP3-3 target keys). Tables: schema v1.14.0 (mp_versions, mp_views, mp_notes, mp_msgs, mp_agree).
const MP = {
  maxSnapshot: 400000,                         // HC-P-MP3-6 · a picture larger than this is refused (one month is ~20 KB)
  maxBody: 4000,                               // HC-P-MP3-6 · one message
  portalPath: '/publisher/',                   // HC-P-MP3-7 · as ix-members IX_CONFIG.portalPath; IX_CONFIG.portalPath wins
  tab: 'plan',                                 // HC-P-MP1/MP3-1 · the Portal tab key
  month: /^\d{4}-(0[1-9]|1[0-2])$/,
  target: /^(m|e:[0-9a-zA-Z-]{1,40}|b:[0-9a-zA-Z-]{1,40}:\d{1,2}|s:[0-9a-zA-Z-]{1,40}|sp:[0-9a-zA-Z-]{1,40}:[0-9a-f]{24}|a:\d{1,6}:[0-9a-zA-Z-]{1,40}|c:[0-9a-f]{24}:[a-z -]{1,30})$/,
};
const MP_WORDS = {                                                     // HC-P-MP3-4
  monthName: k => { const m = /^(\d{4})-(\d{2})$/.exec(k || ''); return m ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+m[2] - 1] + ' ' + m[1] : k; },
  noteSubject: o => o.who + ' left note ' + o.num + ' on the ' + o.month + ' plan for ' + o.title,
  replySubject: o => o.who + ' replied on note ' + o.num + ' · ' + o.month + ' plan for ' + o.title,
};
function mpDb(run) {
  const db = run.env.IX_DB;
  if (!db || typeof db.prepare !== 'function') throw httpErr(500, 'The IX_DB binding (the ix-content D1 database) is not set on this Worker, so month plans cannot be shared.');
  return db;
}
// the title, its publisher (login checked) and its name
async function mpTitle(run, titleId) {
  if (!/^[0-9a-f]{24}$/.test(titleId || '')) throw httpErr(400, 'Missing or malformed title (the TITLES-ADMIN item id).');
  const ta = await run.getItem(run.cfg.collections.titles, titleId); if (!ta || ta.isArchived) throw httpErr(404, 'TITLES-ADMIN row not found.');
  const publisherId = refId(fd(ta)[JOIN.ta.publisher]);
  run.allow(publisherId);
  return { id: ta.id, name: String(fd(ta).name || ''), slug: String(fd(ta).slug || ''), publisherId };
}
function mpMonth(k) { if (!MP.month.test(k || '')) throw httpErr(400, 'month must look like 2027-01.'); return k; }
// who is writing, as a person. ix-members /whoami gives no name, so the page sends the login's own first and last name
// (Memberstack custom fields) as `name`; it is display only, the login itself is what the check proves (HC-P-MP3-8).
function mpName(run, b) {
  const w = run.who || {}, given = String((b && b.name) || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 80);
  return given || String(w.email || w.memberId || 'Someone').slice(0, 120);
}
async function mpLatest(db, titleId, month) {
  return db.prepare('SELECT * FROM mp_versions WHERE title_admin_id = ? AND month = ? ORDER BY n DESC LIMIT 1').bind(titleId, month).first();
}
function mpVersionOut(r) { return r ? { n: r.n, sharedAt: r.shared_at, sharedBy: r.shared_by_name || r.shared_by_email || '', emailedAt: r.emailed_at || null, snapshot: jparse(r.snapshot, null) } : null; }

// POST /month-plan/share { title, month, snapshot, taPath? }  (staff) → { ok, version:{n, sharedAt}, contact, portalUrl }
async function mpShare(run, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff share a month plan.');
  b = b || {};
  const t = await mpTitle(run, String(b.title || '')), month = mpMonth(String(b.month || '')), db = mpDb(run);
  const snap = b.snapshot;
  if (!snap || typeof snap !== 'object' || !Array.isArray(snap.editions) || !snap.editions.length) throw httpErr(400, 'snapshot must hold the month\u2019s editions.');
  if (snap.month !== month) throw httpErr(400, 'The picture is of ' + snap.month + ', not ' + month + '.');
  const text = JSON.stringify(snap);
  if (text.length > MP.maxSnapshot) throw httpErr(413, 'The month plan picture is too large to share (' + text.length + ' characters).');
  const last = await mpLatest(db, t.id, month), n = (last ? last.n : 0) + 1, now = iso();
  const taPath = /^\/(?!\/)[^\s<>"]{0,300}$/.test(String(b.taPath || '')) ? String(b.taPath) : null;
  await db.prepare('INSERT INTO mp_versions (title_admin_id, month, n, publisher_id, snapshot, shared_by_member, shared_by_email, shared_by_name, shared_at, ta_path) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(t.id, month, n, t.publisherId, text, run.who.memberId || null, run.who.email || null, mpName(run, b), now, taPath).run();
  const back = await mpLatest(db, t.id, month);                         // TOAST-TRUTH: shared only when it reads back
  if (!back || back.n !== n) throw httpErr(502, 'The version was not stored. Nothing was shared.');
  const c = await mpContact(run, t.publisherId);
  return { ok: true, version: { n, sharedAt: now }, title: { id: t.id, name: t.name }, contact: c.contact, portalUrl: c.portalUrl };
}
// v1.3.57 · the publisher's contact and Portal address, for the email Jeff copies
async function mpContact(run, publisherId) {
  const pub = await publisherCard(run, publisherId), C = run.cfg.collections;
  const pi = await run.getItem(C.publishers, publisherId), slug = String(fd(pi || {}).slug || '');
  const base = String(run.cfg.portalPath || MP.portalPath).replace(/\/?$/, '/');
  return { contact: { person: pub.person, email: pub.email, company: pub.company }, portalUrl: slug && run.origin ? run.origin + base + slug + '#' + MP.tab : null };
}
// POST /month-plan/emailed { title, month, n?, msgIds? } (staff) · what Jeff's copied email told the publisher
async function mpEmailed(run, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff mark the publisher email as sent.');
  b = b || {};
  const t = await mpTitle(run, String(b.title || '')), month = mpMonth(String(b.month || '')), db = mpDb(run), now = iso();
  const n = Number(b.n) || 0, ids = (Array.isArray(b.msgIds) ? b.msgIds : []).map(String).filter(x => /^[0-9a-f]{24}$/.test(x)).slice(0, 200);
  if (!n && !ids.length) throw httpErr(400, 'Name the version (n) or the replies (msgIds) that were emailed.');
  if (n) await db.prepare('UPDATE mp_versions SET emailed_at = ? WHERE title_admin_id = ? AND month = ? AND n <= ? AND emailed_at IS NULL').bind(now, t.id, month, n).run();
  for (const id of ids) await db.prepare('UPDATE mp_msgs SET emailed_at = ? WHERE id = ? AND emailed_at IS NULL AND note_id IN (SELECT id FROM mp_notes WHERE title_admin_id = ? AND month = ?)').bind(now, id, t.id, month).run();
  const v = n ? await db.prepare('SELECT emailed_at FROM mp_versions WHERE title_admin_id = ? AND month = ? AND n = ?').bind(t.id, month, n).first() : null;   // TOAST-TRUTH
  if (n && !(v && v.emailed_at)) throw httpErr(502, 'Version ' + n + ' was not marked as emailed.');
  const notes = await mpNotes(db, t.id, month), left = ids.filter(id => !notes.some(x => x.msgs.some(m => m.id === id && m.emailedAt)));
  if (left.length) throw httpErr(502, left.length + ' repl' + (left.length === 1 ? 'y was' : 'ies were') + ' not marked as emailed.');
  return { ok: true, at: now, notes };
}

// GET /month-plan/index?publisher=   → every shared month of every title of the publisher, with what this login last opened
async function mpIndex(run, url) {
  const sc = await scope(run, url.searchParams.get('publisher')), db = mpDb(run);
  const rows = (await db.prepare('SELECT title_admin_id, month, MAX(n) AS n, MAX(shared_at) AS shared_at FROM mp_versions WHERE publisher_id = ? GROUP BY title_admin_id, month').bind(sc.publisherId).all()).results || [];
  const seen = run.who && run.who.memberId ? ((await db.prepare('SELECT title_admin_id, month, n FROM mp_views WHERE member_id = ?').bind(run.who.memberId).all()).results || []) : [];
  const open = (await db.prepare('SELECT title_admin_id, month, COUNT(*) AS c FROM mp_notes WHERE publisher_id = ? AND done_at IS NULL GROUP BY title_admin_id, month').bind(sc.publisherId).all()).results || [];
  const key = r => r.title_admin_id + '|' + r.month, seenBy = new Map(seen.map(r => [key(r), r.n])), openBy = new Map(open.map(r => [key(r), r.c]));
  const titles = sc.tas.map(t => ({ id: t.id, name: String(fd(t).name || ''),
    months: rows.filter(r => r.title_admin_id === t.id).sort((a, b) => a.month.localeCompare(b.month))
      .map(r => ({ month: r.month, n: r.n, sharedAt: r.shared_at, seen: seenBy.get(key(r)) || 0, openNotes: openBy.get(key(r)) || 0 })) }))
    .filter(t => t.months.length)
    .sort((a, b) => a.name.localeCompare(b.name));
  return { ok: true, publisher: sc.publisherId, titles };
}

// GET /month-plan?title=&month=   → the latest version, the one to compare with, the notes, who opened and agreed.
// A publisher member's read records the view (HC-P-MP3-5: a staff read never does).
async function mpGet(run, url) {
  const nameQ = { name: url.searchParams.get('name') }, t = await mpTitle(run, url.searchParams.get('title')), month = mpMonth(url.searchParams.get('month')), db = mpDb(run);
  const last = await mpLatest(db, t.id, month);
  const notes = await mpNotes(db, t.id, month);
  const staff = !!(run.who && run.who.staff);
  if (!last) return { ok: true, title: t, month, version: null, compare: null, notes, staff };
  let compareN = 0, firstOpen = false;
  if (!staff && run.who && run.who.memberId) {
    const v = await db.prepare('SELECT * FROM mp_views WHERE member_id = ? AND title_admin_id = ? AND month = ?').bind(run.who.memberId, t.id, month).first();
    const now = iso();
    if (!v) { firstOpen = true; await db.prepare('INSERT INTO mp_views (member_id, title_admin_id, month, n, prev_n, name, opened_at) VALUES (?, ?, ?, ?, NULL, ?, ?)').bind(run.who.memberId, t.id, month, last.n, mpName(run, nameQ), now).run(); }
    else if (v.n < last.n) { compareN = v.n; await db.prepare('UPDATE mp_views SET prev_n = ?, n = ?, name = ?, opened_at = ? WHERE member_id = ? AND title_admin_id = ? AND month = ?').bind(v.n, last.n, mpName(run, nameQ), now, run.who.memberId, t.id, month).run(); }
    else compareN = v.prev_n || 0;                                    // the same version again: keep showing what changed since the one before
  } else if (staff) compareN = 0;
  const cmp = compareN ? await db.prepare('SELECT * FROM mp_versions WHERE title_admin_id = ? AND month = ? AND n = ?').bind(t.id, month, compareN).first() : null;
  const views = (await db.prepare('SELECT member_id, n, prev_n, name, opened_at FROM mp_views WHERE title_admin_id = ? AND month = ? ORDER BY opened_at DESC').bind(t.id, month).all()).results || [];
  const agrees = (await db.prepare('SELECT n, member_id, name, at FROM mp_agree WHERE title_admin_id = ? AND month = ? ORDER BY at DESC').bind(t.id, month).all()).results || [];
  const mail = staff ? await mpContact(run, t.publisherId) : {};           // v1.3.57 the email Jeff copies
  return { ok: true, title: t, month, staff, firstOpen, version: mpVersionOut(last), compare: mpVersionOut(cmp), contact: mail.contact || null, portalUrl: mail.portalUrl || null,
    views: views.map(v => ({ memberId: v.member_id, n: v.n, name: v.name, openedAt: v.opened_at })),
    agreed: agrees.map(a => ({ n: a.n, memberId: a.member_id, name: a.name, at: a.at })), notes };
}
async function mpNotes(db, titleId, month) {
  const ns = (await db.prepare('SELECT * FROM mp_notes WHERE title_admin_id = ? AND month = ? ORDER BY num').bind(titleId, month).all()).results || [];
  if (!ns.length) return [];
  const ms = (await db.prepare('SELECT m.* FROM mp_msgs m JOIN mp_notes n ON n.id = m.note_id WHERE n.title_admin_id = ? AND n.month = ? ORDER BY m.at').bind(titleId, month).all()).results || [];
  return ns.map(n => ({ id: n.id, num: n.num, target: n.target, label: n.label, versionSeen: n.version_seen, createdAt: n.created_at,
    doneAt: n.done_at, doneBy: n.done_by,
    msgs: ms.filter(m => m.note_id === n.id).map(m => ({ id: m.id, kind: m.author_kind, name: m.author_name, body: m.body, at: m.at, emailedAt: m.emailed_at || null })) }));
}

// POST /month-plan/notes { title, month, target, label, body }  → a new numbered note with its first message
async function mpNoteAdd(run, b) {
  b = b || {};
  const t = await mpTitle(run, String(b.title || '')), month = mpMonth(String(b.month || '')), db = mpDb(run);
  const target = String(b.target || ''), label = String(b.label || '').trim().slice(0, 160), text = String(b.body || '').trim();
  if (!MP.target.test(target)) throw httpErr(400, 'target is not one the Month Plan knows.');
  if (!text) throw httpErr(400, 'Write the note first.');
  if (text.length > MP.maxBody) throw httpErr(400, 'A note is at most ' + MP.maxBody + ' characters.');
  const last = await mpLatest(db, t.id, month);
  if (!last) throw httpErr(409, 'This month has not been shared yet, so it takes no notes.');
  const staff = !!run.who.staff, now = iso(), id = jid(), mid = jid();
  let num = 0;
  for (let attempt = 0; attempt < 3 && !num; attempt++) {              // two notes at the same moment: the second takes the next number
    const top = await db.prepare('SELECT MAX(num) AS m FROM mp_notes WHERE title_admin_id = ? AND month = ?').bind(t.id, month).first();
    const want = ((top && top.m) || 0) + 1;
    try {
      await db.prepare('INSERT INTO mp_notes (id, publisher_id, title_admin_id, month, num, target, label, version_seen, created_by_member, created_by_kind, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(id, t.publisherId, t.id, month, want, target, label || (target === 'm' ? 'All of ' + MP_WORDS.monthName(month) : target), last.n, run.who.memberId || null, staff ? 'staff' : 'publisher', now).run();
      num = want;
    } catch (e) { if (!/UNIQUE/i.test(String(e && e.message))) throw e; }
  }
  if (!num) throw httpErr(409, 'Another note was being numbered at the same moment. Send it again.');
  await db.prepare('INSERT INTO mp_msgs (id, note_id, author_kind, author_member, author_email, author_name, body, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(mid, id, staff ? 'staff' : 'publisher', run.who.memberId || null, run.who.email || null, mpName(run, b), text, now).run();
  const back = (await mpNotes(db, t.id, month)).find(n => n.id === id);   // TOAST-TRUTH
  if (!back || !back.msgs.length) throw httpErr(502, 'The note was not stored.');
  const notify = staff ? null : await mpNotify(run, b, last, t, month, back, text, true);
  return { ok: true, note: back, notify };
}
// POST /month-plan/notes/<id>/reply { body }
async function mpNoteReply(run, noteId, b) {
  const db = mpDb(run), n = await db.prepare('SELECT * FROM mp_notes WHERE id = ?').bind(noteId).first();
  if (!n) throw httpErr(404, 'No such note.');
  const t = await mpTitle(run, n.title_admin_id), text = String((b && b.body) || '').trim();
  if (!text) throw httpErr(400, 'Write the reply first.');
  if (text.length > MP.maxBody) throw httpErr(400, 'A reply is at most ' + MP.maxBody + ' characters.');
  const staff = !!run.who.staff, now = iso(), mid = jid();
  await db.prepare('INSERT INTO mp_msgs (id, note_id, author_kind, author_member, author_email, author_name, body, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(mid, n.id, staff ? 'staff' : 'publisher', run.who.memberId || null, run.who.email || null, mpName(run, b), text, now).run();
  if (!staff && n.done_at) await db.prepare('UPDATE mp_notes SET done_at = NULL, done_by = NULL WHERE id = ?').bind(n.id).run();   // a publisher's reply opens a done note again
  const back = (await mpNotes(db, n.title_admin_id, n.month)).find(x => x.id === n.id);
  if (!back || !back.msgs.some(m => m.id === mid)) throw httpErr(502, 'The reply was not stored.');
  const last = await mpLatest(db, n.title_admin_id, n.month);
  const notify = staff ? null : await mpNotify(run, b, last, t, n.month, back, text, false);
  return { ok: true, note: back, notify };
}
// POST /month-plan/notes/<id>/done { done: true|false }  (staff)
async function mpNoteDone(run, noteId, b) {
  if (!run.who || !run.who.staff) throw httpErr(403, 'Only inbxify staff close a note.');
  const db = mpDb(run), n = await db.prepare('SELECT * FROM mp_notes WHERE id = ?').bind(noteId).first();
  if (!n) throw httpErr(404, 'No such note.');
  await mpTitle(run, n.title_admin_id);
  const done = !(b && b.done === false);
  await db.prepare('UPDATE mp_notes SET done_at = ?, done_by = ? WHERE id = ?').bind(done ? iso() : null, done ? mpName(run, b) : null, n.id).run();
  const back = (await mpNotes(db, n.title_admin_id, n.month)).find(x => x.id === n.id);
  if (!back || !!back.doneAt !== done) throw httpErr(502, 'The note did not change.');
  return { ok: true, note: back };
}
// POST /month-plan/agree { title, month, n }  (a publisher member; staff never agree for a publisher)
async function mpAgree(run, b) {
  b = b || {};
  if (run.who && run.who.staff) throw httpErr(403, 'Only the publisher agrees to a month plan. Use "see it as: the publisher" to view it; agreeing stays theirs.');
  const t = await mpTitle(run, String(b.title || '')), month = mpMonth(String(b.month || '')), db = mpDb(run);
  const last = await mpLatest(db, t.id, month);
  if (!last || Number(b.n) !== last.n) throw httpErr(409, 'A newer version of this month has been shared. Open it before agreeing.');
  const now = iso();
  await db.prepare('INSERT OR REPLACE INTO mp_agree (title_admin_id, month, n, member_id, name, at) VALUES (?, ?, ?, ?, ?, ?)').bind(t.id, month, last.n, run.who.memberId, mpName(run, b), now).run();
  const back = await db.prepare('SELECT * FROM mp_agree WHERE title_admin_id = ? AND month = ? AND n = ? AND member_id = ?').bind(t.id, month, last.n, run.who.memberId).first();
  if (!back) throw httpErr(502, 'The agreement was not stored.');
  const notify = await mpMail(run, last, t, month, mpName(run, b) + ' agreed to version ' + last.n + ' of the ' + MP_WORDS.monthName(month) + ' plan for ' + t.name, null, null).catch(e => ({ sent: false, error: (e && e.message) || String(e) }));
  return { ok: true, agreed: { n: back.n, name: back.name, at: back.at }, notify };
}
// the email to the staff login that shared the latest version (ruled 11 Dec: notes alert Jeff by email)
async function mpNotify(run, b, last, t, month, note, text, isNew) {
  const subject = (isNew ? MP_WORDS.noteSubject : MP_WORDS.replySubject)({ who: mpName(run, b), num: note.num, month: MP_WORDS.monthName(month), title: t.name });
  return mpMail(run, last, t, month, subject, note, text).catch(e => { run.warn('The note is saved, but inbxify was not emailed: ' + ((e && e.message) || e)); return { sent: false, error: (e && e.message) || String(e) }; });
}
async function mpMail(run, last, t, month, subject, note, text) {
  const to = last && last.shared_by_email;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to || '')) return { sent: false, error: 'The version has no staff email to tell.' };
  const link = run.origin && last.ta_path ? run.origin + last.ta_path : '';
  const lines = [subject + '.'];
  if (note) lines.push('Note ' + note.num + ' · ' + note.label, text);
  if (link) lines.push('Open the Month Plan: ' + link);
  const html = mailShell('<p style="' + MAIL_P + '"><b>' + escH(subject) + '.</b></p>' +
    (note ? '<p style="' + MAIL_P + '"><b>Note ' + note.num + ' \u00b7 ' + escH(note.label) + '</b></p><p style="' + MAIL_P + 'white-space:pre-line;">' + escH(text) + '</p>' : '') +
    (link ? '<p style="' + MAIL_P + '"><a href="' + escH(link) + '">Open the Month Plan</a></p>' : ''));
  const m = await sendMail(run, { to, subject: subject.slice(0, 180), html, text: lines.join('\n\n') }, false);
  return { sent: true, id: m.id, to };
}
