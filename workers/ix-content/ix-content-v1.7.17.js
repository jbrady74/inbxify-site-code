// ix-content-v1.7.17.js
//
// v1.7.17 (30 Dec 2026, Allocator Check Ads S1) A PAST ISSUE CAN BE TAKEN OUT OF THE ARCHIVE. No schema change.
//   POST /editions/<id>/delete { taId }: its record, its found and checked ads, our PDF copy and its page pictures. Only an issue
//   moved in from Quill, and only while Quill still holds that PDF, so it can always be moved again. A print import is refused.
//   GET /editions says canDelete per issue, and names the publisher; GET /editions/titles also sends each title's slug.
// v1.7.16 (30 Dec 2026, Past Flipbooks S1, Jeff: checking the pages "needs to be mandatory") — NO AD LINKS ARE SAVED FOR AN ISSUE UNTIL A
//   PERSON SAYS EVERY PAGE WAS LOOKED AT. NEEDS schema v1.18.0 FIRST (print_edition_checks). POST /editions/<id>/ads/save wants
//   checked:true once per issue; GET /editions and GET /editions/<id>/ads say checked.
// v1.7.15 (30 Dec 2026, Past Flipbooks S1, Jeff: "it doesn't remember going from one month to the next") GET /editions/<id>/ads also
//   sends known: what was settled about an advertiser in the publisher's other issues, newest first. No schema change.
// v1.7.14 (30 Dec 2026, Past Flipbooks S1, "Find the ads", approved by Jeff) — THE ADS OF ANY PRINT ISSUE, FOUND, CHECKED AND LINKED.
//   NEEDS schema v1.16.0 FIRST (print_edition_ads: one row per ad a person checked, or that was found and waits to be checked).
//   Staff: GET /editions/<id>/ads (its ads and the publisher's customers), POST /editions/<id>/ads/found (keeps what the
//     finder found; no link goes live), POST /editions/<id>/ads/save (the checked set; ticked ads become links).
//   An ad opens the website set on it, else its customer's website. An advertiser who is not a customer can link too, to the
//     website printed on the ad (Jeff, 30 Dec). The Allocator's boxes still count, unless a checked ad covers the same place.
//   GET /editions?taId= also says found (waiting to be checked) and todo for each issue.
//   HARDCODING (provisional): HC-P-PF1-18 the limits (400 ads an issue) and the overlap that means the same ad (0.3).
//
// ix-content-v1.7.13.js
//
// v1.7.13 (30 Dec 2026, Past Flipbooks S1, Jeff) — A PRINT ISSUE WITH NO DATE GETS THE 1ST OF ITS MONTH.
//   "December 2026" is dated 2026-12-01 unless a day is typed: monthlies have no publication day, or it does not matter.
//   Applied when an issue joins the list, when the list is opened (issues already there with no date), and when a date is
//   cleared. "May/June 2026" takes May. A name with no month and year ("Holiday Guide") still needs its date typed.
//   A typed date is never changed. HARDCODING (provisional): HC-P-PF1-15 the English month names.
//
// ix-content-v1.7.12.js
//
// v1.7.12 (29 Dec 2026, Past Flipbooks S1, found by Jeff on the first live test) — CUSTOMERS IS FOUND BY ITS REAL NAME.
//   Webflow's name for it is "🛡️ CUSTOMERS", and customersCid looked for exactly "customers", so GET /editions?taId= stopped
//   with "not in ix-content's collections list". It now compares the letters only. The customer headshot routes (v1.5.1) use
//   the same lookup. A title's print editions also list when its ad links cannot be read (the count then says 0 linked).
//   GET /health lists the FILES binding.
//
// ix-content-v1.7.11.js
//
// v1.7.11 (29 Dec 2026, Past Flipbooks S1) — PRINT EDITIONS: a title's past print issues, readable on its Past Issues page.
//   One row per print issue (print_editions, schema v1.15.0): name, issue date, pages, our own copy of the PDF, page
//   pictures. NEEDS schema v1.15.0 and an R2 binding named FILES (the same bucket ix-prospect uses).
//   Public (any origin, because titles have their own domains): GET /editions/public?ta=<TITLES-ADMIN id>,
//     GET /editions/public/<id> (with its ad links), GET /editions/<id>/<rev>/p|t/<n> (a page picture, its small copy).
//     Each request checks again that the title is turned on, the issue is not hidden, has its pictures, and its date has
//     come in the title's time zone. Anything else answers 404, the same as an issue that does not exist.
//   Staff: GET /editions?taId=, /editions/titles, /editions/<id>/pdf; POST /editions/save, /join, /move, /<id>/pic, /<id>/pics.
//   A new print import joins by itself: GET /editions?taId= adds every ALLOCATIONS issue that has its PDF.
//   Ad links: the Allocator's saved boxes (print_ad_checks) with the customer's website, switched per publisher (on at first).
//   HARDCODING (provisional): HC-P-PF1-1 the FILES binding and the "editions/" folder; HC-P-PF1-2 size limits;
//   HC-P-PF1-3 the PDF hosts; HC-P-PF1-4 title-timezone and its default; HC-P-PF1-5 contact-website; HC-P-PF1-6 the two ALLOCATIONS fields.
//
// ix-content-v1.7.10.js
//
// v1.7.10 (29 Dec 2026, found on the WLN January issue) — A PRINT ITEM HAS ONE ID ON EVERY PAGE.
//   Since ALLOCATIONS went D1 first (23 Nov), a new print item has its own D1 id, and its Webflow copy's self-id field
//   (self-slate-item-id) held the Webflow id instead. The Allocator reads that field, so on an issue made since then it
//   asked for rows by an id D1 does not use: Draft found "nothing on this issue to draft", drafts made after Intake
//   Review did not show on their rows, and a save could find no version. Items made before 23 Nov have one id for both.
//   1 · The Webflow copy's ALLOCATIONS self-id field now holds the D1 id. NL-BLOCKS is unchanged.
//   2 · The nightly check (and POST /admin/backfill-home?table=allocations) sees the old values as different and queues
//       those rows to be copied again, so existing issues repair themselves.
//   3 · The same check moves print-ad checks and drafts saved under a Webflow id to the D1 id (reIdAllocRefs), so an ad
//       already checked stays checked. A row that already has one under the D1 id is left alone.
//   HARDCODING (provisional): HC-P-AID-1 the one table whose self-id is the D1 id (SELF_ID_IS_D1).
//
// ix-content-v1.7.9.js
//
// v1.7.9 (28 Dec 2026, Month Plan S3 · found on the WLN January import) — NO TWO PLANS ON ONE DATE AND EDITION.
//   Found by Jeff (28 Dec): WLN-127A/127B (3 and 10 Jan) were made, then WLN-128A/128B were made on the same two
//   dates. Ruled (Jeff, voice): "we can't have things like this just errantly create shit."
//   · POST /nl-blocks/hydrate and /nl-blocks/clone now refuse (409, nothing made) a plan whose title already has a plan,
//     not archived, with the same publication date AND the same edition letter. Every way of making a plan goes
//     through here (Pub Plans + Add PubPlan, Month Plan Make, Print Issues Read the PDF), so this covers all of them.
//     The answer names the plan that holds the date: { ok:false, error, sameDate:{ id, name } }.
//     Read from the D1 copy of PUBLICATION PLANS (copy_items), which hydrate itself keeps current.
//   HARDCODING: none new (field slugs come from hydrateCfg planFields).
//
// ix-content-v1.7.8.js
//
// v1.7.8 (15 Dec 2026, From the Archives S2 · Build, step 4) — THE TWO WRITES THE ARCHIVES SHELF NEEDS. Scoping v0.2 R15,
//   R20, R21. Both staff only (permission archives.write), both write Webflow, publish, and read back (TOAST-TRUTH).
//     POST /titles-admin/archive-stamp { taId, file, fp }   { ok, taId, stamp: { file, fp, at, by }, published }
//          The title's From the Archives stamp picture, drawn in the browser by the Editorial Picker in the title's own
//          fonts, uploaded to Uploadcare, then recorded here in TITLES-ADMIN design-json under "archiveStamp" with the
//          fingerprint ix-issue-data /archive-facts handed out. Every other design-json key is kept as it was.
//          file must be an Uploadcare link (ucarecd.net or ucarecdn.com); fp is 8 hex characters.
//     POST /articles/reuse { articleId, notForReuse: true | false }   { ok, articleId, notForReuse, published }
//          The Archives shelf's take-off and put-back (R20): the ARTICLES Switch "Not for reuse". The story stays on the
//          site and in the archives; only the newsletter's Archives shelf leaves it out.
//          The ARTICLES collection is found among the site's collections by its slug (FTA_ARTICLES_SLUGS); exactly one
//          must match, or nothing is written and the answer names what was found.
//   HARDCODING (provisional, From the Archives S2): HC-P-FTA-7 the slugs not-for-reuse (ARTICLES) and design-json /
//   archiveStamp (TITLES-ADMIN); HC-P-FTA-8 the ARTICLES collection slugs looked for; HC-P-FTA-9 permission archives.write.
//
// ix-content-v1.7.7.js
//
// v1.7.7 (12 Dec 2026, Newsletter Manager S1) — AN AD COMES OFF EVERY NEWSLETTER BLOCK BEFORE IT IS DELETED. Found by Jeff
//   (12 Dec): Webflow would not delete an ADS row because NL-BLOCKS WLN-910B-b1.7 still pointed at it. Ruled (Jeff, 12 Dec):
//   delete clears the ad from every block, sent issue or not. The sent email is not changed, and past issues on the site
//   already show this week's ads in place of their own; in a plan not yet sent the slot is simply left empty.
//   · NEW POST /nl-blocks/unhook-ad { adId, dryRun? } (staff, nl_blocks.hydrate, as delete-plan). Finds every NL-BLOCKS
//     row in D1 whose Reference or MultiReference field holds this id (any such field: Webflow ids are unique across
//     collections, so no field slug or ADS collection id is typed here), and clears it there. The writes go through the
//     same code as POST /nl-blocks/batch (version checks, Webflow or D1 first by savePath, publish, change_log), one
//     batch per title, with ONE difference: the release lock is not applied, because the ruling covers sent plans.
//     Archived rows are not changed and are named in the answer.
//     Answers { ok, adId, dryRun, blocks:[{ id, name, planId, taId, fields:[slug], ok, error }], archived:[...] }.
//   · Caller: ix-sales v1.3.58 POST /ads/delete, through its CONTENT service binding, with the person's own login.
//   · homeBatchRoute takes an optional fifth argument (body, who, skipRelease) for this inner use; a page's call is unchanged.
//   HARDCODING: none new.
// v1.7.6 (11 Dec 2026, Month Plan S2) — SEND AREA, A FORM, NOT A TEXT BOX. Ruled (Jeff, 11 Dec): a title's zips and
//   zip+carrier routes (one list for every edition, and a list per edition letter when editions go to different places)
//   are written only by a form (T-A Pub Plans day to day, Quill Onboarding at setup), checked here, stored as JSON.
//     GET  /titles-admin/send-audience[?taId=]   { ok, title | titles[] }   audience.read (staff)
//          each: { taId, name, editionsPerIssue, audience, legacyText, fromLegacy, hasField }
//     POST /titles-admin/send-audience { taId, audience: { all: [...], editions: { A: [...] } } }   audience.write (staff)
//          every entry 07481 or 07481-C012; letters A..Z within the title's Editions per Issue; up to 400 per list;
//          a zip in two editions is saved with a warning. Writes TITLES-ADMIN send-audience-json
//          { v:1, all, editions, updatedAt, by }, publishes, reads back. Refuses (400) with every reason, nothing saved.
//   fromLegacy is the old send-zip-codes text read the ipp-publish v2.90 way, offered to the form for the first fill.
//   HARDCODING: HC-P-MP2-10 the slugs send-audience-json and send-zip-codes; HC-P-MP2-11 the entry pattern, 400 per list.
//
// ix-content-v1.7.5.js
//
// v1.7.5 (11 Dec 2026, Month Plan S2) — FILL AN EDITION FROM ITS FIRST EDITION.
//   Ruled (Jeff, 11 Dec; claude/Month-Plan-S2-Clone-Scoping-v0_2.md): a print import makes every edition of an issue as
//   a shell; the Month Plan places banners in it; then Pub Plans fills it from the issue's first edition, once.
//     POST /nl-blocks/fill { taId, sourcePubplanId, targetPubplanId, sendZipCodes?, dryRun? }   nl_blocks.hydrate (staff)
//   The merge (what is copied, what of the edition is kept, what goes) is ix-issue-data v1.0.243 /clone-rows&fill=1.
//   This route writes it in ONE D1 transaction: A's rows created, the edition's kept rows (its banners, articles and
//   their sponsors) moved to their new places, its other rows deleted, each touched row guarded by its version. The
//   edition keeps its PUBLICATION PLAN and its NEWSLETTER, so the Month Plan's sends stay recorded against it. Then the
//   NEWSLETTER fields (words, send time, splash unless the edition had its own, what to confirm, zip codes) and the
//   plan's design-json (stamped filledFrom) go to Webflow. dryRun answers the report only. Answers 207 with the reason
//   when the rows went in but a Webflow write did not. Refused (409) on the "webflow" save path for NL-BLOCKS.
//   HARDCODING: none new here (the rules are ix-issue-data's HC-P-MP2-3, -4, -6).
//
// ix-content-v1.7.4.js
//
// v1.7.4 (5 Dec 2026, IPP Words Redesign S1) — THE NEWSLETTER WORDS GET STANDING INSTRUCTIONS.
//   The IPP Words tab now writes through the AI studio, which keeps one standing instruction per title, asset type and
//   field (/ai/standing). The asset type "newsletter" joins AI_TYPES (fields subject, preview, title, supershort,
//   paragraph, closing). Nothing else changed: no D1 line, no schema change.
//
// v1.7.3 (3 Dec 2026, ASF Rethink A6) — HOW EACH SECTION'S PRINT PAGE IS READ ("Read as").
//   Ruled (Jeff, 3 Dec): one rule, no guessing: a section can say how its pages are read (Recipe Corner reads as a
//   recipe), kept here in our own store, not in Webflow. Most sections have no row and read as "Let the reader decide".
//   NEEDS the section_reading table first: ix-content-schema-v1.8.0.sql, its one v1.8.0 line in the D1 Console.
//     GET  /sections/reading?publisherId=        { ok, publisherId, rows: [ { sectionId, sectionName, kind, updatedAt, by } ] }   sections.read
//     POST /sections/reading { publisherId, sectionId, sectionName, kind }   { ok, publisherId, sectionId, row | null }         sections.write
//   kind is one of the Transcriber's reading kinds (ix-transcribe CHOICES): auto, article, recipe, steps, qa, numbered.
//   "auto" deletes the row (back to Let the reader decide). Sections are per publisher (SECTIONS ruling), so a row is
//   keyed by publisher and SECTIONS item id; the section's name is kept beside it, because the drafting job only knows
//   a print item's printed section name and matches on it. The answer is read back from D1 (TOAST-TRUTH).
//   HARDCODING: HC-P-A6-1 the table name section_reading and the six kinds (the Transcriber's own list); HC-P-A6-2 the
//   permissions sections.read and sections.write (staff), section names at most 120 characters.
//
// v1.7.2 (3 Dec 2026, ASF Rethink C1) — TAKE BLANK PRINT ISSUES OFF A TITLE'S SCHEDULE.
//   Jeff (3 Dec): "we should just delete everything that's blank from October back to January 2026". Print Issues
//   (v3.10.2) lets you tick blank issues and remove them in one go:
//     POST /titles-admin/print-plan/remove { taId, names: [ ... ] }   { ok, taId, removed, plan, published }   printplan.write
//   Reads the TITLES-ADMIN item, takes the named issues off print-issue-plan-json, writes, publishes and reads it back
//   (TOAST-TRUTH: ok only when none of the names reads back). A name not on the schedule is refused (409) and nothing
//   is written. Only the schedule changes: no PDF, review, allocation or newsletter plan is touched. The page offers
//   it only on issues with no PDF and no Intake Review. HARDCODING: none new (HC-P-C1-6, HC-P-C1-7 as v1.7.1; up to
//   60 names per call).
//
// v1.7.1 (3 Dec 2026, ASF Rethink C1) — ADD THE NEXT PRINT ISSUE; A PLAIN SENTENCE FOR A TITLE WITH NO TITLES LINK.
//   Ruled (Jeff, 3 Dec): "we should just always have the ability to add the next Print Issue whenever I want". A title's
//   print schedule is TITLES-ADMIN print-issue-plan-json (Print Issues reads it); until now nothing wrote it but a
//   person in Webflow, so 2027 could not be added from TA Studio.
//     POST /titles-admin/print-plan { taId, name, y, m }   { ok, taId, plan: [ ... ], added, published }   printplan.write
//   Reads the TITLES-ADMIN item, adds { name, y, m } to its schedule (kept in year and month order), writes it to the
//   staged item, publishes it, and reads it back (TOAST-TRUTH: ok only when the stored schedule holds the new issue).
//   A name already on the schedule is refused (409) and nothing is written. Nothing else in the item changes.
//   Also: Add PubPlan / Clone on a title whose TITLES-ADMIN item has no link to its TITLES item now refuse with that
//   sentence (400) before anything is made, instead of Webflow's "newsletter: title: not an item id" (Jeff, 3 Dec,
//   found on Test Living Now).
//   HARDCODING: HC-P-C1-6 the field slug print-issue-plan-json (Print Issues reads the same name) and the route and
//   permission printplan.write (staff); HC-P-C1-7 names up to 60 characters, years 2020–2100.
//
// v1.7.0 (3 Dec 2026, ASF Rethink C1) — DRAFTS: UNFINISHED ARTICLES, EVENTS AND LISTINGS WAIT HERE, NEVER IN WEBFLOW.
//   Ruled (Jeff, 28 Nov and 3 Dec): a new asset goes into Webflow only when it is finished; until then it is a draft in
//   this database. Drafts come from the drafting job after Intake Review (articles; new events and new listings) and,
//   in C2, from the form's Save draft. A draft holds as much of the form as print can tell us (data), its status
//   (ok / needs you / waiting) and what needs you, and the print item and plan it belongs to. When it is finished the
//   row is deleted (Jeff: "I see no reason to keep it"); change_log keeps what it held. A failed Finish leaves it.
//   NEEDS the drafts table first: ix-content-schema-v1.7.0.sql, its one v1.7.0 line in the D1 Console.
//     GET  /drafts?taId=&kind=&issue=&allocIds=a,b&full=1    { ok, rows }                                  drafts.read
//     GET  /drafts/one?id=                                    { ok, draft (with data) }                     drafts.read
//     POST /drafts/save { taId, publisherId, rows: [ { id?, version?, kind, allocId?, itemKey?, printIssue?, pages?,
//                         planId?, name, status, needs, data } ] }   { ok, results: [ { i, ok, id, version, made } ] }
//                         drafts.write · id = update that draft (version = only if unchanged since); allocId + itemKey =
//                         the job's own draft for that print item, updated when the job runs again; else a new draft
//     POST /drafts/delete { taId, ids, why: finished | discarded, itemId? }   { ok, results }                drafts.write
//   Every write adds a change_log line (table "drafts"; data left out). Nothing here calls Webflow or Make.
//   HARDCODING (provisional): HC-P-C1-1 the kinds (article, event, listing) and statuses (ok, needs, waiting);
//   HC-P-C1-2 at most 50 rows a save, 100 ids a delete, 400,000 characters of data a draft; HC-P-C1-3 the routes and
//   permissions drafts.read / drafts.write (staff). Nothing else changed.
//
// v1.6.0 (1 Dec 2026, Make Credits · Worker Moves S2) — THE NEWSLETTER WRITE MOVES OFF SCENARIO 124 (no Make credits).
//   Ruled (Jeff, 1 Dec, Path A): the NEWSLETTER write moves to a route in ix-content; Words, Revenue and Compile call it
//   instead of Make; Scenario 124 is switched off afterwards. 124 cost about 9 credits a run. Only two of its ops were
//   still called (main, 1 Dec): nlmeta (Words saveNl, Revenue nlStage and the Done ticks, Compile patchNewsletter) and
//   splash (Revenue stage). Layout, the Picker, Content Library Assign and Pub Plans already write through this Worker.
//     POST /newsletter/write { taId?, op: "nlmeta" | "splash", batchId?, ops: [ { id: <NEWSLETTER id>,
//                              body: { fieldData: { <slug>: value, ... } } (object, or the JSON string 124 took),
//                              fImage?: <slug> } ] }                                          staff (newsletter.write)
//   In this order, as 124 v2.27 did, with what 124 lacked added:
//   1 · RELEASE LOCK. ix-issue-data POST /release-check { op, batch } once per NEWSLETTER the call names (124 asked
//       once, for the first op only). Its 409 refuses with its own sentence ("This issue is released. Unlock it in the
//       IPP first.", the sent-issue sentence, or the word-range sentence) and nothing is written. Its stamp rule is
//       kept: a batch that writes only the IPP's own stamps (publish-step-state, publishing-status,
//       final-send-authorized-at) passes on a released issue, so release and Unlock keep working. 503 or
//       checked:false lets the write through and is named in meta (as 124 and /nl-blocks/batch do); 401 or 500 is a
//       set-up fault and refuses.
//   2 · WRITE. PATCH the staged NEWSLETTER item through the Pacer in burst mode (the Webflow write queue every
//       ix-content save uses: a 429 waits Retry-After and tries again; a write is never resent after a 5xx).
//       nlmeta then publishes the items it wrote (publishItems, with its retries); splash does not publish (as 124).
//       null clears a field, so the clone-pending answers (the field set to the keys still owed, or null) pass as sent.
//   3 · READ-BACK (TOAST-TRUTH). Each item is read again from Webflow. A result is ok only when every field it sent reads
//       back as sent (blank = null, "" or missing; dates by instant; lists as sets; a picture by its url). A field that
//       did not stick is named in the result's error. A field a later op of the same call writes again on the same item
//       is not expected to read back as the earlier value; it is listed in that result's superseded.
//   REPLY, 124's shape so the pages change little: { batchId, op, ok, taId, results: [ { i (from 1), ok, id,
//   fieldData: { <each slug sent>: value read back, asset?: <the fImage field's value> }, published?, warning?,
//   error?, err? } ], meta }. 200 when every op is ok, 207 when any is not, 409 refused by the lock (results empty,
//   with released, hold, issueSent, words as ix-issue-data said), 400 a bad call (nothing sent).
//   A publish that fails after the write read back leaves the result ok with published:false and a warning: the saved
//   item holds the change (what /plan-board reads); only the live copy is behind until the next publish.
//   The NEWSLETTER collection is KV contentHome.home.nl_blocks.hydrate.newsletterCollectionId (already used by Add and
//   Clone). Nothing else changed: no other route, permission, KV key, table or reply shape.
//   HARDCODING (provisional): HC-P-MC2-1 the route name /newsletter/write and permission newsletter.write; HC-P-MC2-2
//   the two ops (nlmeta, splash) and which publishes; HC-P-MC2-3 at most 20 ops a call (NL_WRITE_MAX); HC-P-MC2-4 the
//   read-back's sameness rules (nlSame).
//
// v1.5.1 (1 Dec 2026, Ad Maker Build S6) — A CUSTOMER'S HEADSHOT, READ AND WRITTEN HERE (no Make credits).
//   Ruled (Jeff, 1 Dec): "headshots go on the customer in Webflow"; the headshot line on the Allocator ("build").
//   Jeff added CUSTOMERS · Headshot (Link, slug headshot) on 1 Dec.
//     GET  /customers/headshot?id=<CUSTOMERS id>        { ok, customerId, headshot: '<url>' | '' }        printads.read
//     POST /customers/headshot { customerId, url }       { ok, customerId, headshot }                      printads.write
//   The write sets fieldData.headshot on the live item (PATCH …/items/<id>/live), or on the staged item when the
//   customer has never been published, then reads the item back: ok only when Webflow holds the new link.
//   The link must be an https Uploadcare (ucarecdn) address. The CUSTOMERS collection is found by its slug in the
//   collections table (HC-P-AMS6-24: slug "customers"; field slug "headshot").
//
// v1.5.0 (30 Nov 2026, Ad Maker Build S6) — THE PRINT ADS INVENTORY.
//   Ruled (Jeff, 30 Nov, mockup "Print ads into inventory" v0.1): on the Allocator each print ad is checked once: a box
//   round the ad on its page, the customer (or a new one), whether it is an ad already on file, keep it on the
//   customer's Print ads tab, make a task. The inventory lives here in D1, never in Webflow (Webflow's item limit; old
//   ALLOCATIONS rows may be cleared from Webflow later without losing it). One tile per distinct ad; when the same ad
//   runs again, its issue is added to the tile. Remove takes a tile off the customer only; the checks stay.
//   1 · NEW TABLES print_ads and print_ad_checks (schema v1.6.0).
//   2 · NEW ROUTES, staff only (printads.read / printads.write):
//         GET  /print-ads/checks?taId=                 { ok, taId, rows: [ check ] } every Submitted print-ad row of the title
//         GET  /print-ads?customerId=  | ?publisherId=  { ok, tiles: [ { id, customerId, customerName, fp, createdAt,
//                                                        runs: [ { allocId, taId, issueKey, issueName, pdfUrl, pdfPage,
//                                                        page, size, box, checkedAt } ] } ] } newest run first; removed
//                                                        tiles left out
//         POST /print-ads/submit { taId, publisherId, allocId, issue:{ key, name, pdfUrl }, pdfPage, page, size, readName,
//                                  box:{ x, y, w, h } (fractions of the page), customerId, customerName, keep, sameAs,
//                                  fp, task:{ shapes, requestIds } }
//              One check per allocId (a second Submit replaces it). keep with sameAs adds the run to that tile; keep
//              without sameAs makes a new tile. A tile that only this check had made goes when the check moves away.
//         POST /print-ads/remove { ids: [ tileId ] }   takes tiles off their customer (removed_at); 50 at most.
//   Nothing else changed: no other route, permission, KV key or reply shape. /health names the two tables until the
//   schema v1.6.0 line has been run in the D1 Console.
//   HARDCODING (provisional): HC-P-AMS6-15 the table names print_ads and print_ad_checks; HC-P-AMS6-16 the limits (50
//   tiles per Remove, 120 characters for an Allocator row id, 16 hex digits for a fingerprint, 200 characters for names).
//
// v1.4.0 (29 Nov 2026, ASF Rethink B1 · AI Studio) — STANDING AI INSTRUCTIONS PER TITLE, AND WHICH SAVED WORDS AI WROTE.
//   Ruled (Settled 26 Nov, 3): a title's standing AI instructions live in our own D1, with platform defaults. Ruled 29 Nov
//   (Jeff): one standing instruction per field per title; a saved field AI wrote keeps a small purple badge until someone
//   edits it by hand.
//   1 · NEW TABLE ai_standing (schema v1.5.0): one row per title, asset type and field. No row = the platform default in
//       config/ai-studio.json (the page reads that file; this Worker never sees it).
//         GET  /ai/standing?taId=&type=article        staff (ai.read).  { ok, taId, type, rows: [ { field, text, updatedAt, by } ] }
//         POST /ai/standing { taId, type, field, text } staff (ai.write). Empty text deletes the row (back to the default).
//   2 · NEW TABLE ai_marks (schema v1.5.0): one row per item and field whose SAVED words AI wrote, with a short hash of
//       those words. The form shows the badge only while the field still holds words with that hash, so an edit by hand
//       ends the badge without anyone clearing it.
//         GET  /ai/marks?itemId=                      staff (ai.read).  { ok, itemId, rows: [ { field, hash } ] }
//         POST /ai/marks { itemId, taId, set: [ { field, hash } ], clear: [ field ] }  staff (ai.write).
//   Nothing else changed: no other route, permission, KV key or reply shape. /health names the two tables until the
//   schema v1.5.0 line has been run in the D1 Console.
//   HARDCODING (provisional): HC-P-B1-5 the table names ai_standing and ai_marks; HC-P-B1-6 the limits on a standing
//   instruction (2,000 characters), a field name and a hash; HC-P-B1-7 the asset types accepted (article, ad, event,
//   realestate).
//
// v1.3.2 (24 Nov 2026, Content Home S16) — A COPY THAT LANDS FOR A ROW DELETED MEANWHILE IS TAKEN BACK.
//   Found in Test 7: a plan deleted while some of its new blocks were still waiting to be copied. If the trailing copy
//   creates a block in Webflow at the moment the row is deleted in D1, the Webflow item had no D1 row (and its plan
//   could then only be archived, not deleted). Now the drain checks that the row is still in D1 right after Webflow
//   makes the item; if it is gone, the item is deleted from Webflow at once (live, then staged). Reported as
//   "takenBack". Nothing else changed.
// INBXIFY · Cloudflare Worker · ix-content
//
// v1.3.1 (23 Nov 2026, Content Home S16) — DELETE A PLAN INSIDE THE SYSTEM, AND THE PUB PLANS PAGE MOVES OFF SCENARIO 126.
//   Found this session: the Pub Plans page still made plans through Make Scenario 126 (a writer of NL-BLOCKS outside
//   ix-content), so NL-BLOCKS cannot go D1 first until the page calls /nl-blocks/hydrate and /nl-blocks/clone
//   (issues-tab v1.0.63). Ruled (Jeff, 23 Nov): a "Delete plan" item in the ⋯ menu of a Pub Plans tile, staff only,
//   only on plans that are not released and not sent, with a window naming what goes; test plans never need the
//   Webflow editor.
//   1 · NEW POST /nl-blocks/delete-plan { taId, pubplanId, dryRun? } (staff, nl_blocks.hydrate). dryRun answers what
//       would go (the plan, its NEWSLETTER(s), its blocks, the print items that list it) and whether it is refused,
//       changing nothing. Otherwise, in this order: the blocks (on "d1" one D1 transaction with their outbox lines; on
//       "webflow" each one in Webflow, then D1); the plan taken off every print item that lists it (ALLOCATIONS, on
//       its own save path); the outbox sent at once, so nothing in Webflow still points at the plan; then each
//       NEWSLETTER, then the PUBLICATION PLAN. Webflow refuses to delete an item another item still points at (for
//       example an article's latest-newsletter, S14 finding 7): such an item is archived and taken off the site
//       instead, and the reply says so. Refused, with nothing changed, when /release-check refuses the plan (released,
//       sent or held). A run cut short is safe to repeat: each step finds only what is left.
//   2 · ADD AND CLONE TAKE WHAT THE COLLECTIONS HAVE. A plan or NEWSLETTER field named in KV contentHome.home.nl_blocks
//       .hydrate that the collection no longer has (Legacy Sunset S2 deleted t-a-three-digit-id; 126 v2.15 stopped
//       writing it) is skipped and named in the reply (fieldsSkipped) instead of stopping the Add. planFields
//       .taThreeDigitId and taFields.threeDigit are no longer required.
//   No other route, permission or reply shape changed.
//
// v1.3.0 (23 Nov 2026, Content Home S16 · phase 4b) — D1 FIRST. THE SAVE PATH CAN WRITE D1 FIRST AND COPY TO WEBFLOW AFTER.
//   Scoping v0.4 §4 step 4b. Rulings this session (Jeff, 23 Nov): the system is the only writer of NL-BLOCKS and
//   ALLOCATIONS; once a table is on D1 first, D1 always wins and any change made outside ix-content is named, never taken
//   in. No "restore" op (no page can remove an ALLOCATIONS row today; a Remove button will come with a Restore button).
//   1 · THE SWITCH. KV contentHome.settings.savePath = { "allocations": "webflow" | "d1", "nl_blocks": "webflow" | "d1" }.
//       Anything left out is "webflow" (HC-P-CH16-1), so deploying this version changes nothing until a table is flipped.
//   2 · D1 FIRST ("d1"). /<table>/batch checks each op against D1 only (no Webflow re-read), then writes the whole batch
//       in ONE D1 transaction: all ops land or none do. A row that changed after its check makes the whole transaction
//       roll back (save_guard, HC-P-CH16-6) and the reply names it as stale. New rows get a 24-character id made here
//       (HC-P-CH16-4); their slug and self-id field are that id (HC-P-CH16-5). The reply keeps its v1.2.x shape: results[]
//       with ok, sent (true = in D1), id, row; published.done counts what is in D1, published.trailing says "queued".
//       Hydrate (Add), Clone and Refresh: the PUBLICATION PLAN and NEWSLETTER are still made in Webflow (they stay there);
//       the rows go to D1 in one transaction. Refresh writes the new rows and deletes the old ones in that same transaction.
//   3 · THE TRAILING COPY. Every change also puts one line in wf_outbox, in the same transaction. After the reply, the
//       Worker sends the outbox to Webflow (create, field update, archive, delete, then one publish per collection). A
//       Cron Trigger (contentHome.settings.outboxCron, default "*/5 * * * *", HC-P-CH16-3) and the nightly check send what
//       is left. A row's Webflow id is kept in its new wf_id column. One drain at a time (a lease in site_facts). A create
//       that may have landed is never made twice: a retry looks the item up by its slug first. Links between the two home
//       tables are written to Webflow as the Webflow ids.
//   4 · OUTSIDE CHANGES. On "d1", a Webflow webhook for these collections never writes D1. Hints that follow ix-content's
//       own copies are logged as "echo". Anything else is compared with D1: a difference is logged as "outside" (shown on
//       /status) and the row is queued to be copied again, so D1 wins. The nightly check does the same for every row.
//   5 · ROLLBACK. Set a table back to "webflow": the old path uses wf_id for every Webflow call, so rows made on "d1" still
//       save. Wait until /status shows the outbox empty first. A row not yet copied to Webflow is refused on "webflow".
//   Schema v1.4.0 first (wf_id on both home tables, wf_outbox, save_guard): this version needs it on either setting.
//   New staff route POST /admin/outbox/drain sends the outbox now. /status gains savePath, outbox and outside.
//   On "webflow" a row is found by its Webflow id (wf_id) as well as its D1 id, and a reply's results[].id is the D1 id.
//   Known on "webflow" (S16 query): a long Add or Clone stores its rows after the webhooks' 20 s wait, so those rows are
//   logged as "follow · webhook"; data and versions are right. "d1" removes the race (rows are in D1 before Webflow).
//   HARDCODING (provisional): HC-P-CH16-1 savePath values and the "webflow" default; HC-P-CH16-2 outbox drain sizes and
//   budgets (DEFAULTS.outbox); HC-P-CH16-3 outboxCron default; HC-P-CH16-4 new id shape (8 hex of seconds + 16 random
//   hex); HC-P-CH16-5 slug of a D1-made row = its id; HC-P-CH16-6 save_guard and its CHECK (ok = 1); HC-P-CH16-7 the
//   outbox lease key outbox:lock and the echo window (DEFAULTS.outbox.echoMs).
//
// v1.2.4 (23 Nov 2026, Content Home S14) — DELETE A WEBHOOK THAT IS NOT OURS.
//   Webflow's Site settings do not list webhooks made through the API, so the old collection_item_published webhook to
//   ix-issue-data /changed (replaced by v1.2.3's page rebuild) could not be deleted by hand.
//   1 · /admin/register's otherWebhooksOnSite now carries each webhook's id.
//   2 · New staff route POST /admin/webhooks/delete?id=<webhook id>. It deletes that webhook through this Worker's
//       Webflow token, then answers as /admin/register does. It refuses an id that is not on the site, and refuses any
//       webhook pointing at this Worker's own /webhook (those are managed by /admin/register).
//   Nothing else changed.
//
// v1.2.3 (22 Nov 2026, Content Home S14) — THE PUBLIC PAGES REBUILD FROM THIS COPY, AND THE COPY KNOWS WHAT IS OFF THE SITE.
//   Rulings (Jeff, 22 Nov): public pages read the D1 copy (ix-issue-data v1.0.195, "site" on the read switch); the page
//   rebuild after a publish is started here, once the copy holds the new version, instead of by Webflow's own webhook to
//   ix-issue-data /changed (that webhook is deleted in Webflow).
//   1 · TWO TRIGGERS ARE ALWAYS REGISTERED: collection_item_published and collection_item_unpublished are added to the
//       list in KV contentHome.events if it leaves them out (REQUIRED_EVENTS). /admin/register and the nightly check's
//       auto-register create them.
//   2 · OFF THE SITE. New column copy_items.live_off_at (schema v1.3.0, one line in the D1 Console). An unpublished hint
//       sets it to the time the hint arrived; a published hint clears it. Webflow's item does not say it was taken off
//       the site, so without this a page reading the copy could not tell. ix-issue-data treats an item as off the site
//       when live_off_at is newer than its last publish, so a later publish brings it back even if a hint was missed.
//       Until the column exists, nothing is written to it and /health names it as missing.
//   3 · PAGES. After a published or unpublished hint has been stored (or drained from pending), this Worker calls
//       POST ix-issue-data /changed through the ISSUE_DATA binding with X-IX-Key, naming the item, its collection, its
//       slug and its TITLES-ADMIN id. ix-issue-data decides which pages that is (ARTICLES and NEWSLETTERS today) and
//       rebuilds them in the background. A queued rebuild is logged in webhook_log with action "pages".
//       contentHome.settings.webhooks.notifyPages false turns this off without a deploy (default true).
//   No route, permission or reply shape changed.
//   HARDCODING (provisional): HC-P-CH14-4 REQUIRED_EVENTS (code: the rebuild and the off-the-site rule depend on them);
//   HC-P-CH14-5 the column name live_off_at; HC-P-CH14-6 the default notifyPages true (DEFAULTS.webhooks).
//
// v1.2.2 (13 Nov 2026, Content Home S8, Test 2) — A PUBLISH WEBFLOW DID NOT ANSWER IS TRIED AGAIN.
//   Found live on WLN-910A (Revenue Picker v1.9.0): a Lead banner change was written to Webflow and stored in D1, but
//   Webflow answered 504 to POST /collections/<NL-BLOCKS>/items/publish, so the reply said "saved in Webflow but not
//   published" and the page showed the change as not saved. The Pacer never resends a write after a 5xx, because a
//   create or update may have landed. A publish is different: sending it again only makes the live copy match the
//   saved one. Now every publish (batch, hydrate, refresh, clone) goes through publishItems(): a 5xx, a 429 or no
//   answer is tried again, up to 3 tries, 3 s then 8 s apart. Only when all 3 fail does the reply say "not
//   published", naming "(tried 3 times)". A refusal Webflow read (a 4xx) is not tried again. Nothing else changed:
//   no route, schema, KV key, permission or reply shape. HARDCODING: HC-P-CH8-1 the 3 tries and the 3 s / 8 s waits.
//
// v1.2.1 (10 Nov 2026, Content Home S5, Test 1) — A SENT ISSUE IS NAMED AS SENT IN THE REPLY.
//   Found live: a batch on sent WLN-123A was refused correctly (409, "WLN-123A has been sent. It cannot be changed.",
//   ix-issue-data v1.0.171+), but the reply said released:false, hold:false and carried no flag for "sent", because the
//   release gate copied only released and hold from ix-issue-data's 409. A page reading the flags could not tell a sent
//   issue from any other refusal. Now the gate also copies ix-issue-data's sent:true, and every reply that carries
//   released and hold also carries issueSent (top level, and on each result of a refused batch).
//   Why issueSent and not sent: results[].sent already means "this op went to Webflow", and a refused op has sent:false.
//   Two meanings under one name would mislead the page.
//   Routes touched: POST /nl-blocks/batch and POST /nl-blocks/hydrate (refresh). Nothing else changed: no route, schema,
//   KV or binding change.
//   HARDCODING (provisional): HC-P-CH5-1 the reply field name issueSent.
//
// v1.2.0 header follows.
//
// INBXIFY · Cloudflare Worker · ix-content
// The home of working data (D1) and the keeper of a full, current copy of every Webflow collection
// that stays in Webflow. Content Home phase 1, phase 2 (ALLOCATIONS, v1.1.x) and phase 2 (NL-BLOCKS, v1.2.0).
//
// v1.2.0 (9 Nov 2026, Content Home S4 · NL-BLOCKS home, Worker side) — NL-BLOCKS BECOMES A HOME TABLE.
//   Same rules as ALLOCATIONS (v1.1.0/v1.1.1): make before break, Webflow is the master, the Worker writes Webflow
//   first, publishes, and stores what Webflow answered in D1; a new row takes Webflow's id; every row carries a
//   version; a save against an older version is refused; the save route re-reads Webflow before every update or
//   delete, so a write made through Make (124, 122, 127, 126, still live until the pages move) is always caught.
//   Rulings this session (Jeff, 9 Nov): (1) a Layout Remove TRULY DELETES the NL-BLOCKS row (live, then staged), as
//   124's delete op does; change_log keeps the whole row. (2) /nl-blocks/hydrate and /nl-blocks/clone take over the
//   WHOLE of Scenario 126: the PUBLICATION PLAN, the NEWSLETTER and the rows, in one call; what a call made is
//   deleted again if a later step fails, so the result is all or nothing in effect.
//
//   WHAT MOVES HERE (from the live blueprints, read 9 Nov)
//   · 124 create                                  → POST /nl-blocks/batch  op create
//   · 124 update, reorder, fill, clear, layout, flag → POST /nl-blocks/batch  op update (field writes)
//   · 124 delete (Layout Remove)                  → POST /nl-blocks/batch  op delete
//   · 124 clone, 126 Add / Clone / Refresh        → POST /nl-blocks/hydrate (add, refresh), POST /nl-blocks/clone
//   · 122 block-save (greeting row)               → create or update
//   · 127 level block (design-json)               → update
//   Stay where they are: 124 nlmeta and splash (NEWSLETTERS), 124 article-section (ARTICLES), 127 title, franchise,
//   issue and theme-save. 124's typed option ids (Sponsored true/false, stage Planning) and 122's (greeting block
//   type, stage) are gone: options are written by name, read from the NL-BLOCKS schema.
//
//   TENANCY THROUGH THE PLAN. NL-BLOCKS has no title field: its publication-plan (found from the schema as the one
//   Reference to PUBLICATION PLANS) gives the title through the plan's row in the copy, and the title gives the
//   publisher. A row whose plan is not on the page's title is refused. The plan may be set on create and never changed.
//
//   THE RELEASE LOCK STAYS IN ONE PLACE. Before anything is sent, each plan a batch touches is checked with
//   ix-issue-data POST /release-check (the same call 124 makes), once per op kind the batch holds (create, fill,
//   clear, other), so the released-plan lock and the Reserved Tiles hold refusals keep one rule set. A 409 refuses
//   the whole batch and names the reason; a 503 (Webflow busy, checked:false) lets the batch through, as 124 does,
//   and the reply's meta says so. ix-issue-data is reached through the ISSUE_DATA service binding (else
//   settings.issueDataUrl) with the X-IX-Key header from the ISSUE_DATA_KEY secret (ix-issue-data v1.0.170 accepts
//   it as its service key).
//
//   NEW ROUTES (staff; see the route list below for bodies)
//   GET  /nl-blocks?taId=&planId=     this plan's rows with versions, position order. &archived=1 includes archived rows.
//   POST /nl-blocks/batch             { taId, ops:[ create | update | delete ] }, at most BATCH_MAX ops.
//   POST /nl-blocks/hydrate           Add (plan + NEWSLETTER + Default Layout rows) or Refresh (op:"refresh": the plan's
//                                     rows replaced by the Default Layout; new rows first, old rows deleted after).
//   POST /nl-blocks/clone             Plan + NEWSLETTER + the source issue's rows from ix-issue-data /clone-rows.
//   POST /admin/backfill-home?table=nl_blocks
//
//   KV contentHome.home.nl_blocks (new): { collectionId, selfIdField, positionField, blockTypeField, createDefaults,
//   hydrate: { newsletterCollectionId, nlBaseUrl, planStatusOnCreate, nlStatusOnCreate, planFields{...}, nlFields{...},
//   taFields{...} } }. Field slugs live there, not in code. See the KV KEYS section.
//
//   SCHEMA v1.2.0: nl_blocks gains is_draft, is_archived, wf_updated (one line in the D1 Console; see the schema file).
//
//   HARDCODING (provisional, for the tracker): HC-P-CH4-1 the nl_blocks column list and op names (HOME_COLS, code);
//   HC-P-CH4-2 delete order live then staged; HC-P-CH4-3 the release-check op kinds (create, fill, clear, other) and
//   fail-open on 503; HC-P-CH4-4 the NEWSLETTER slug pattern YY-MMDD<issueLabel>-<title slug> (as 126 v2.14 built it);
//   HC-P-CH4-5 the hydrate body field names, kept the same as 126's webhook so the Pub Plans page swaps 1:1;
//   HC-P-CH4-6 ISSUE_DATA binding name and ISSUE_DATA_KEY secret name.
//
// v1.1.1 header follows.
//
// The home of working data (D1) and the keeper of a full, current copy of every Webflow collection
// that stays in Webflow. Content Home phase 1 (Content-Home-Scoping-v0_2, rulings 1 to 9) and phase 2, first part.
//
// v1.1.1 (9 Nov 2026, Content Home S3, test 2) — A SAVE AND ITS OWN WEBHOOK NO LONGER RACE.
//   Found live: Webflow fires a webhook for a row within a second of this Worker's own PATCH. The webhook's re-read and
//   the save both stored the row, whichever came first. Entry 152: the save stored first and the webhook logged a
//   second copy at the same version. Entry 154: the webhook stored first, so Jeff's unhide was logged as
//   "follow · webhook" and the save then found nothing to log. Data and versions were right; the change log's who was
//   wrong. Two fixes, both needed:
//   · SETTLE. A webhook hint for a home table waits contentHome.settings.webhooks.homeSettleMs (default 20 s) before
//     its re-read, so the save that caused it has stored the row first and the re-read finds no change. Changes made
//     elsewhere (Make, the Webflow editor) are still caught, 20 s later.
//   · ONE WRITER WINS, CLEANLY. Storing a changed row is now conditional on the version it started from; its plans and
//     its change_log entry are written only if that store won. A store that lost re-reads D1 and tries again (3 times),
//     so two stores at once can never both write the same version or both log.
//   No route, schema or KV change. HC-P-CH3-4: homeSettleMs default 20000 (DEFAULTS.webhooks; KV overrides).
//
// v1.1.0 header follows.
//
// v1.1.0 (9 Nov 2026, Content Home S3 · ALLOCATIONS home) — ALLOCATIONS MOVE OFF SCENARIO 103B.
//   Rulings this session (Jeff, 9 Nov): MAKE BEFORE BREAK. Until the last Make writer of a collection is gone, WEBFLOW
//   STAYS THE MASTER: the Worker writes Webflow first, publishes, and stores what Webflow answered in D1. A new row
//   takes Webflow's id. One batch save route per table. No true delete of an ALLOCATIONS row: Remove sets Webflow's
//   own Archived flag and takes the row off the live site; the row stays in Webflow and D1. Pages get each row's
//   version from this Worker, and a save against an older version is refused.
//   What follows from Webflow being the master (told to Jeff, not a choice): a batch cannot be undone halfway, so
//   every op is checked before anything is sent, and if Webflow refuses a write partway the reply names which ops
//   landed and which were not sent. True all-or-nothing arrives at the cutover, when D1 becomes first.
//
//   8 · HOME TABLES (new). KV contentHome.home names each moved collection (today: allocations) and the few field
//       slugs that become real D1 columns. Title and plans are found from the collection's schema, the same way the
//       copy finds tenancy. The publisher comes from the title's row in the copy. Option fields are written by name
//       (e.g. disposition "undecided"): the Worker reads the option ids from Webflow's schema, never typed (103B had
//       the four disposition ids typed in; that hardcode is gone).
//   9 · VERSION. A row's version goes up only when its content changes (fields, plans, draft, archived), whoever
//       changed it: this Worker, Make through Webflow, or someone in the Webflow editor. A publish that changes nothing
//       else does not move it, so a page's own save never makes its version stale.
//  10 · FOLLOWING WEBFLOW. Webhook hints for a home collection re-read the row and store it (a 404 removes it, logged
//       in change_log). The nightly check and POST /admin/backfill-home list the whole collection and repair D1.
//       Before every update or remove, the save route re-reads the row from Webflow itself: if Webflow differs from
//       D1, D1 is brought up to date, the version moves, and that op is refused as stale. So a write made through
//       103B (the Editorial Picker's link) is always caught, whether or not Make's writes fire webhooks.
//  11 · WRITES ARE NEVER RESENT. A Webflow write that fails with a 5xx or no answer is not retried (it may have landed);
//       the reply says so and names it. A 429 is retried after Retry-After, because Webflow refused it unread.
//       Page saves run in burst mode (no spacing), on ix-content's own token, so they never spend the IPP's budget.
//
//   WHAT IT DOES (phase 1, unchanged)
//   1 · COPY. Each collection on the KV copy list is listed from Webflow (100 items a request, every page) and
//       written to copy_items: one row per item, with its full fieldData, draft and archived flags, dates, and
//       tenancy columns (publisher_id, title_admin_id, plan_id).
//   2 · TENANCY, FOUND NOT TYPED. The Worker reads each collection's schema and takes the Reference field that
//       points at TITLES-ADMIN, PUBLISHERS or PUBLICATION PLANS (their ids are in contentHome.settings.tenancy).
//       A MultiReference to TITLES-ADMIN fills copy_title_links (one row per title). No direct title: taken from
//       the item's plan. No direct publisher: taken from its title (or its titles, when they share one publisher).
//       Two fields pointing at the same target is not guessed: the status names them, and a "tenancy" entry on
//       that collection in contentHome.copy picks one (the manual override).
//   3 · WEBHOOKS ARE HINTS. POST /webhook takes Webflow's item created, changed, deleted, unpublished and
//       published calls. It never stores the payload: it re-reads that one item from Webflow by id and stores what
//       Webflow holds (a 404 removes the row). A forged call can only cause a re-read. Repeat hints for one item
//       inside contentHome.settings.webhooks.dedupeMs are folded into one trailing re-read, so the last change is
//       never missed. A re-read Webflow refuses (429 / 5xx) is queued in pending_items, drained by later hints and
//       by the nightly check. Every call is logged (webhook_log), with whether it carried x-webflow-signature.
//   4 · NIGHTLY CHECK (Cron Trigger, and POST /admin/nightly). Registers any missing webhooks (when
//       settings.webhooks.autoRegister), lists every copied collection once, repairs drift (added, changed,
//       removed), then every home table (v1.1.0), recomputes derived tenancy, counts every collection's items
//       against the caps, prunes the log. It reports what it fixed. On an empty database the first nightly run IS
//       the backfill.
//   5 · BACKFILL (POST /admin/backfill). The same list pass without the webhook step. Resumable: a run stops at its
//       time or call limit, saves where it was, and the next call carries on (?fresh=1 starts over).
//   6 · PACER. Every Webflow call goes through class Pacer: spaced to settings.pace.perMinute, honours Retry-After
//       on a 429 (capped), retries 5xx on reads only, slows when X-RateLimit-Remaining runs low.
//   7 · STATUS (GET /status, open). Copy age per collection, D1 rows against Webflow's total, rows with no title
//       or publisher, last nightly and backfill results, webhook registrations and the latest webhook calls,
//       Webflow items in use against the item cap, collections against the collection cap, and (v1.1.0) each home
//       table's rows. Reads D1 only; it never calls Webflow, so opening it costs nothing.
//
//   ONE SHARED PERMISSION CHECK. permit(env, request, action, row) asks ix-members (service binding MEMBERS,
//   GET /whoami) who is calling and answers through RULES. Every action is staff-only today. Publisher rules go in
//   RULES later (a member's publishers against the row's publisher_id), never by adding publishers to the staff list.
//
//   ROUTES
//   GET  /health                 open. Version, bindings, schema present (with v1.1.0 columns), KV keys present.
//   GET  /status                 open. See 7.
//   POST /webhook                open. Webflow hints. See 3 and 10.
//   POST /admin/backfill         staff. ?fresh=1 starts a new run instead of resuming.
//   POST /admin/nightly          staff. Runs the nightly check now. ?fresh=1 as above.
//   POST /admin/register         staff. Lists the site's webhooks and creates the missing ones.
//   POST /admin/webhooks/delete?id=  staff. Deletes one webhook that does not point at this Worker (v1.2.4).
//   POST /nl-blocks/delete-plan  staff. A plan, its NEWSLETTER and its blocks (v1.3.1).
//   POST /admin/backfill-home    staff. ?table=allocations. Lists that collection from Webflow and repairs D1.
//   GET  /allocations?taId=      staff (allocations.read). This title's rows with versions, page order.
//                                &printIssue=<name> narrows to one print issue; &archived=1 includes removed rows.
//   POST /allocations/batch      staff (allocations.create / .update / .remove). JSON body:
//        { "taId": "<TITLES-ADMIN id>", "ops": [
//            { "op": "create", "fields": { "<slug>": value, ... } },
//            { "op": "update", "id": "<row id>", "version": 3, "fields": { "<slug>": value, ... } },
//            { "op": "remove", "id": "<row id>", "version": 3 } ] }
//        Fields are Webflow slugs. An Option field takes the option's name (any case, spaces or hyphens) or its id.
//        A Reference takes an id, or "" / null to clear it. A MultiReference takes the full list of ids.
//        Each plan named must belong to taId. The title field is set to taId on create and may not be changed.
//        The self-id field (contentHome.home.allocations.selfIdField) is written by the Worker, never by a page.
//        Reply: { ok, taId, results: [ { i, op, ok, id, row?, error?, stale?, sent } ], published, meta }.
//        ok is true only when every op landed and was published. row is the row as stored in D1 after the write.
//        Nothing is sent when any op fails its check; the reply names each failing op.
//   Staff calls: from a page on an allowed origin, signed in to Memberstack as staff:
//     const t = await window.$memberstackDom.getMemberCookie();
//     fetch('https://ix-content.jeff-2cd.workers.dev/admin/backfill-home?table=allocations', { method:'POST', headers:{ Authorization:'Bearer '+t } })
//
//   BINDINGS (Cloudflare dashboard, never in the repo)
//   IX_DB          D1 database "ix-content" (HC-P-CH1-1). Schema: ix-content-schema-v1.1.0.sql.
//   IX_KV          KV namespace "ix-config" (shared with ix-issue-data; this Worker reads only contentHome.* keys).
//   MEMBERS        Service binding to ix-members.
//   WEBFLOW_TOKEN  Secret. ix-content's own site token. v1.1.0 needs CMS read AND WRITE, Sites read and write.
//   Cron Trigger   The nightly check's time (HC-P-CH1-4), set in Settings > Triggers.
//
//   KV KEYS (namespace ix-config)
//   contentHome.copy      [ { id?, name?, tenancy?: { titleAdmin?, publisher?, plan? } } ]  (HC-P-CH1-2)
//   contentHome.events    [ "collection_item_created", ... ]  webhook trigger types (HC-P-CH1-3)
//   contentHome.reads     { route: "webflow" | "d1" }  read switch, used from phase 3 (HC-P-CH1-5)
//   contentHome.settings  siteId, selfUrl, allowedOrigins, tenancy ids, caps (HC-P-CH1-6), pace and run
//                         limits (HC-P-CH1-4), webhook options. Defaults below fill anything left out.
//   contentHome.home      (v1.1.0) { "allocations": { "collectionId", "selfIdField", "pageField", "printIssueField",
//                         "createDefaults": { "<slug>": "<option name or value>" }, "tenancy"?: { titleAdmin?, plan? } } }
//
//   HARDCODING (provisional ids, for the tracker): HC-P-CH1-7 binding names and KV key names (KV_KEYS);
//   HC-P-CH1-8 Webflow API base and page size 100; HC-P-CH1-9 the staff-only RULES; HC-P-CH1-10 DEFAULTS;
//   HC-P-CH1-11 tenancy target ids in contentHome.settings.tenancy. New in v1.1.0: HC-P-CH3-1 the home table names
//   (HOME_TABLES, code: a table name is how code reaches D1); HC-P-CH3-2 batch size cap 50 ops (BATCH_MAX);
//   HC-P-CH3-3 burst 429 wait cap 20 s (DEFAULTS.burst). Field slugs and create defaults live in KV, not code.

const VERSION = '1.7.17';
const WF = 'https://api.webflow.com/v2';                         // HC-P-CH1-8
const PAGE = 100;                                                // HC-P-CH1-8 · Webflow lists at most 100 a request
const KV_KEYS = {                                                // HC-P-CH1-7
  copy: 'contentHome.copy',
  events: 'contentHome.events',
  reads: 'contentHome.reads',
  settings: 'contentHome.settings',
  home: 'contentHome.home',                                      // v1.1.0
};
const SELF_ID_IS_D1 = 'allocations';                              // HC-P-AID-1 (v1.7.10)
const HOME_TABLES = ['allocations', 'nl_blocks'];                // HC-P-CH3-1, HC-P-CH4-1
const BATCH_MAX = 50;                                            // HC-P-CH3-2
const DEFAULTS = {                                               // HC-P-CH1-10 · only where settings leave a value out
  allowedOrigins: ['https://www.inbxify.com', 'https://inbxify.com'],
  caps: { items: 20000, collections: 40 },
  pace: { perMinute: 100, maxRetries: 4, retryAfterCapMs: 65000, lowWater: 5, lowWaterPauseMs: 3000 },
  runs: { maxCalls: 800, maxQueries: 800, adminBudgetMs: 90000, cronBudgetMs: 600000, resumeWithinHours: 24, busyIfBeatWithinMs: 120000 },
  webhooks: { autoRegister: true, dedupeMs: 5000, logDays: 30, drainPerHint: 3, maxHintsPerCall: 50, homeSettleMs: 20000, notifyPages: true },   // homeSettleMs v1.1.1, HC-P-CH3-4; notifyPages v1.2.3, HC-P-CH14-6
  burst: { retryAfterCapMs: 20000, maxRetries: 2 },              // HC-P-CH3-3 · page saves
  savePath: { allocations: 'webflow', nl_blocks: 'webflow' },    // v1.3.0, HC-P-CH16-1
  outbox: { perDrain: 40, saveBudgetMs: 20000, cronBudgetMs: 50000, echoMs: 120000 },   // v1.3.0, HC-P-CH16-2 / -7
  outboxCron: '*/5 * * * *',                                     // v1.3.0, HC-P-CH16-3
};
const SCHEMA_TABLES = ['copy_items', 'copy_title_links', 'nl_blocks', 'allocations', 'allocation_plans', 'change_log',
  'collections', 'sync_runs', 'pending_items', 'webhook_log', 'site_facts', 'wf_outbox', 'save_guard',   // v1.4.0
  'ai_standing', 'ai_marks',
  'print_editions', 'print_edition_titles', 'print_edition_publishers',   // schema v1.15.0
  'print_edition_ads',                                                    // schema v1.16.0
  'print_edition_checks',                                                 // schema v1.18.0
  'print_ads', 'print_ad_checks'];                                                                    // schema v1.6.0 (ix-content v1.5.0)                                                                         // schema v1.5.0 (ix-content v1.4.0)
const SCHEMA_COLUMNS = { allocations: ['is_draft', 'is_archived', 'wf_updated', 'wf_id'], nl_blocks: ['is_draft', 'is_archived', 'wf_updated', 'wf_id'],
  copy_items: ['live_off_at'] };   // schema v1.1.0, v1.2.0; copy_items v1.3.0 (HC-P-CH14-5); wf_id v1.4.0
const REQUIRED_EVENTS = ['collection_item_published', 'collection_item_unpublished'];   // v1.2.3, HC-P-CH14-4
const LIVE_TRIGGERS = { collection_item_published: 'on', collection_item_unpublished: 'off' };   // v1.2.3
const ID24 = /^[0-9a-f]{24}$/i;

// v1.3.0 · which save path a home table is on (HC-P-CH16-1). Anything but "d1" is "webflow".
function savePathOf(cfg, table) { return cfg && cfg.s && cfg.s.savePath && cfg.s.savePath[table] === 'd1' ? 'd1' : 'webflow'; }

// ─────────────────────────────────────────────────────────────────────────────────────────
// ENTRY
// ─────────────────────────────────────────────────────────────────────────────────────────
export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    let allowed = DEFAULTS.allowedOrigins;
    try { const s = env.IX_KV ? await env.IX_KV.get(KV_KEYS.settings, 'json') : null; if (s && Array.isArray(s.allowedOrigins)) allowed = s.allowedOrigins; } catch (_) {}
    const cors = corsHeaders(origin, allowed);
    try {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      const url = new URL(request.url);
      const p = url.pathname.replace(/\/+$/, '') || '/';
      const m = request.method;
      if (p === '/health' && m === 'GET') return json(await health(env), 200, cors);
      if (p === '/status' && m === 'GET') return json(await status(env), 200, cors);
      if (p === '/webhook' && m === 'POST') return webhookRoute(request, env, ctx);
      if (p === '/allocations' && m === 'GET') return json(await homeListRoute(request, env, url, 'allocations'), 200, cors);
      if (p === '/ai/standing' && m === 'GET') return json(await aiStandingGet(request, env, url), 200, cors);     // v1.4.0
      if (p === '/ai/standing' && m === 'POST') return json(await aiStandingPost(request, env), 200, cors);        // v1.4.0
      if (p === '/ai/marks' && m === 'GET') return json(await aiMarksGet(request, env, url), 200, cors);           // v1.4.0
      if (p === '/ai/marks' && m === 'POST') return json(await aiMarksPost(request, env), 200, cors);              // v1.4.0
      if (p === '/titles-admin/print-plan' && m === 'POST') return json(await printPlanAdd(request, env), 200, cors);   // v1.7.1
      if (p === '/titles-admin/send-audience' && m === 'GET') return json(await audienceGet(request, env, url), 200, cors);   // v1.7.6
      if (p === '/titles-admin/send-audience' && m === 'POST') return json(await audiencePost(request, env), 200, cors);      // v1.7.6
      if (p === '/titles-admin/print-plan/remove' && m === 'POST') return json(await printPlanRemove(request, env), 200, cors);   // v1.7.2
      if (p === '/titles-admin/archive-stamp' && m === 'POST') return json(await archiveStampPost(request, env), 200, cors);   // v1.7.8
      if (p === '/articles/reuse' && m === 'POST') return json(await articleReusePost(request, env), 200, cors);              // v1.7.8
      if (p === '/drafts' && m === 'GET') return json(await draftsGet(request, env, url), 200, cors);                  // v1.7.0
      if (p === '/drafts/one' && m === 'GET') return json(await draftOneGet(request, env, url), 200, cors);            // v1.7.0
      if (p === '/drafts/save' && m === 'POST') { const o = await draftsSave(request, env); return json(o, o.ok ? 200 : 207, cors); }   // v1.7.0
      if (p === '/sections/reading' && m === 'GET') return json(await sectionReadingGet(request, env, url), 200, cors);   // v1.7.3
      if (p === '/sections/reading' && m === 'POST') return json(await sectionReadingPost(request, env), 200, cors);      // v1.7.3
      if (p === '/drafts/delete' && m === 'POST') { const o = await draftsDelete(request, env); return json(o, o.ok ? 200 : 207, cors); }   // v1.7.0
      if (p === '/editions' || p.startsWith('/editions/')) return await editionsRoute(request, env, url, p, m, cors);   // v1.7.11
      if (p === '/print-ads/checks' && m === 'GET') return json(await paChecksGet(request, env, url), 200, cors);   // v1.5.0
      if (p === '/print-ads' && m === 'GET') return json(await paTilesGet(request, env, url), 200, cors);           // v1.5.0
      if (p === '/print-ads/submit' && m === 'POST') return json(await paSubmit(request, env), 200, cors);         // v1.5.0
      if (p === '/print-ads/remove' && m === 'POST') return json(await paRemove(request, env), 200, cors);         // v1.5.0
      if (p === '/customers/headshot' && m === 'GET') return json(await headshotGet(request, env, url), 200, cors);   // v1.5.1
      if (p === '/customers/headshot' && m === 'POST') return json(await headshotPost(request, env), 200, cors);     // v1.5.1
      if (p === '/nl-blocks' && m === 'GET') return json(await homeListRoute(request, env, url, 'nl_blocks'), 200, cors);   // v1.2.0
      if ((p === '/allocations/batch' || p === '/nl-blocks/batch') && m === 'POST') {
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await homeBatchRoute(request, env, ctx, p === '/nl-blocks/batch' ? 'nl_blocks' : 'allocations');
        return json(out.body, out.status, cors);
      }
      if (p === '/newsletter/write' && m === 'POST') {                                     // v1.6.0 (Scenario 124's nlmeta and splash)
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await newsletterWriteRoute(request, env);
        return json(out.body, out.status, cors);
      }
      if (p === '/nl-blocks/delete-plan' && m === 'POST') {                                // v1.3.1
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await deletePlanRoute(request, env, ctx);
        return json(out.body, out.status, cors);
      }
      if (p === '/nl-blocks/unhook-ad' && m === 'POST') {                                  // v1.7.7
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await unhookAdRoute(request, env, ctx);
        return json(out.body, out.status, cors);
      }
      if (p === '/nl-blocks/fill' && m === 'POST') {                                       // v1.7.5
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await fillRoute(request, env, ctx);
        return json(out.body, out.status, cors);
      }
      if ((p === '/nl-blocks/hydrate' || p === '/nl-blocks/clone') && m === 'POST') {                          // v1.2.0
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const out = await hydrateRoute(request, env, ctx, p === '/nl-blocks/clone' ? 'clone' : 'hydrate');
        return json(out.body, out.status, cors);
      }
      if (p.startsWith('/admin/')) {
        if (m !== 'POST') return json({ ok: false, error: 'Admin routes take POST.' }, 405, cors);
        if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'This origin may not call ix-content.' }, 403, cors);
        const gate = await permit(env, request, 'content.admin', null);
        if (!gate.ok) return json({ ok: false, error: gate.why }, gate.status, cors);
        const by = gate.who.email || gate.who.memberId;
        const fresh = url.searchParams.get('fresh') === '1';
        if (p === '/admin/backfill') return json(await runCheck(env, { kind: 'backfill', by, fresh, budget: 'admin' }), 200, cors);
        if (p === '/admin/nightly') return json(await runCheck(env, { kind: 'nightly', by, fresh, budget: 'admin' }), 200, cors);
        if (p === '/admin/backfill-home') {
          const table = url.searchParams.get('table') || '';
          if (!HOME_TABLES.includes(table)) return json({ ok: false, error: 'table must be one of: ' + HOME_TABLES.join(', ') + '.' }, 400, cors);
          const cfg = await loadConfig(env);
          const pacer = new Pacer(env, cfg.s, { maxCalls: cfg.s.runs.maxCalls });
          if (savePathOf(cfg, table) === 'd1') return json(await checkHome(env, cfg, pacer, table, by), 200, cors);   // v1.3.0: D1 wins
          return json(await syncHome(env, cfg, pacer, table, by), 200, cors);
        }
        if (p === '/admin/outbox/drain') {                                       // v1.3.0
          const cfg = await loadConfig(env);
          return json(await drainOutbox(env, cfg, { by, budgetMs: cfg.s.outbox.cronBudgetMs }), 200, cors);
        }
        if (p === '/admin/webhooks/delete') {                                    // v1.2.4
          const cfg = await loadConfig(env);
          const pacer = new Pacer(env, cfg.s, { maxCalls: 20 });
          const id = String(url.searchParams.get('id') || '').trim();
          if (!/^[0-9a-f]{24}$/.test(id)) return json({ ok: false, error: 'id must be a Webflow webhook id (24 characters).' }, 400, cors);
          if (!cfg.s.selfUrl || !cfg.s.siteId) return json({ ok: false, error: 'contentHome.settings needs selfUrl and siteId.' }, 500, cors);
          const target = String(cfg.s.selfUrl).replace(/\/+$/, '') + '/webhook';
          const r = await pacer.call('/sites/' + cfg.s.siteId + '/webhooks');
          const w = ((r.data && r.data.webhooks) || []).find(x => x.id === id);
          if (!w) return json({ ok: false, error: 'No webhook with that id on this site.' }, 404, cors);
          if (w.url === target) return json({ ok: false, error: 'That webhook belongs to ix-content; /admin/register manages it.' }, 409, cors);
          const d = await pacer.call('/webhooks/' + id, { method: 'DELETE' });
          const deleted = { id, triggerType: w.triggerType, url: String(w.url || '').split('?')[0], webflowStatus: d.status || 200 };
          return json({ ok: true, by, deleted, webhooks: await ensureWebhooks(needDb(env), pacer, cfg), meta: pacer.meta() }, 200, cors);
        }
        if (p === '/admin/register') {
          const cfg = await loadConfig(env);
          const pacer = new Pacer(env, cfg.s, { maxCalls: 20 });
          return json({ ok: true, by, webhooks: await ensureWebhooks(needDb(env), pacer, cfg), meta: pacer.meta() }, 200, cors);
        }
      }
      return json({ ok: false, error: 'Unknown route. See the v1.2.0 and v1.3.0 headers.' }, 404, cors);
    } catch (e) {
      return json({ ok: false, error: (e && e.message) || String(e), detail: (e && e.detail) || undefined }, (e && e.status) || 500, cors);
    }
  },

  async scheduled(event, env, ctx) {
    const cron = String(event.cron || '');
    let outboxCron = DEFAULTS.outboxCron;                                        // v1.3.0: the outbox's own trigger
    try { const s = env.IX_KV ? await env.IX_KV.get(KV_KEYS.settings, 'json') : null; if (s && s.outboxCron) outboxCron = String(s.outboxCron); } catch (_) {}
    if (cron && cron === outboxCron) {
      try { const cfg = await loadConfig(env); await drainOutbox(env, cfg, { by: 'cron ' + cron, budgetMs: cfg.s.outbox.cronBudgetMs }); }
      catch (e) { console.log('ix-content outbox drain failed: ' + ((e && e.message) || e)); }
      return;
    }
    try { await runCheck(env, { kind: 'nightly', by: 'cron ' + cron, fresh: false, budget: 'cron' }); }
    catch (e) { console.log('ix-content nightly failed: ' + ((e && e.message) || e)); }
  },
};

// ─────────────────────────────────────────────────────────────────────────────────────────
// ONE SHARED PERMISSION CHECK (seed section 7) — "may this member do this action on this row?"
// ─────────────────────────────────────────────────────────────────────────────────────────
const RULES = {                                                  // HC-P-CH1-9 · publisher rules join here later
  'content.admin': (who /*, row */) => who.staff,
  'allocations.read': (who /*, row */) => who.staff,             // v1.1.0
  'allocations.create': (who /*, row */) => who.staff,
  'allocations.update': (who /*, row */) => who.staff,
  'allocations.remove': (who /*, row */) => who.staff,
  'nl_blocks.read': (who /*, row */) => who.staff,               // v1.2.0
  'nl_blocks.create': (who /*, row */) => who.staff,
  'nl_blocks.update': (who /*, row */) => who.staff,
  'nl_blocks.delete': (who /*, row */) => who.staff,
  'nl_blocks.hydrate': (who /*, row */) => who.staff,            // Add, Refresh, Clone: writes PUBLICATION PLANS and NEWSLETTERS too
  'ai.read': (who /*, row */) => who.staff,                      // v1.4.0 standing instructions and AI marks
  'ai.write': (who /*, row */) => who.staff,
  'printads.read': (who /*, row */) => who.staff,                // v1.5.0 print ads inventory
  'printads.write': (who /*, row */) => who.staff,
  'editions.read': (who /*, row */) => who.staff,                // v1.7.11 print editions
  'editions.write': (who /*, row */) => who.staff,
  'newsletter.write': (who /*, row */) => who.staff,             // v1.6.0 NEWSLETTER nlmeta and splash (HC-P-MC2-1)
  'printplan.write': (who /*, row */) => who.staff,              // v1.7.1 a title's print schedule (HC-P-C1-6)
  'audience.read': (who /*, row */) => who.staff,                // v1.7.6 a title's send area
  'audience.write': (who /*, row */) => who.staff,
  'drafts.read': (who /*, row */) => who.staff,                  // v1.7.0 drafts (HC-P-C1-3)
  'drafts.write': (who /*, row */) => who.staff,
  'sections.read': (who /*, row */) => who.staff,                // v1.7.3 how a section's page is read (HC-P-A6-2)
  'sections.write': (who /*, row */) => who.staff,
  'archives.write': (who /*, row */) => who.staff,               // v1.7.8 From the Archives stamp and take-off (HC-P-FTA-9)
};

// Who is calling (one ix-members call), then each action is judged by allowed() without asking again.
async function permit(env, request, action, row) {
  const rule = RULES[action];
  if (!rule) return { ok: false, status: 500, why: 'No permission rule for action "' + action + '".' };
  const id = await identify(env, request);
  if (!id.ok) return id;
  if (!rule(id.who, row)) return { ok: false, status: 403, who: id.who, why: 'This login may not do that (' + action + ').' };
  return { ok: true, who: id.who };
}

function allowed(who, action, row) {
  const rule = RULES[action];
  return !!(rule && rule(who, row));
}

async function identify(env, request) {
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/i.test(auth)) return { ok: false, status: 401, why: 'Not signed in: no Memberstack token was sent.' };
  if (!env.MEMBERS || typeof env.MEMBERS.fetch !== 'function') return { ok: false, status: 500, why: 'The MEMBERS service binding (to ix-members) is not set on this Worker.' };
  let res, j = null;
  try { res = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth } })); j = await res.json().catch(() => null); }
  catch (e) { return { ok: false, status: 502, why: 'ix-members did not answer: ' + ((e && e.message) || e) }; }
  if (!res.ok || !j || !j.ok) return { ok: false, status: res && res.status === 401 ? 401 : 403, why: (j && j.error) || 'The login check failed.' };
  const who = { memberId: j.memberId, email: j.email || null, staff: !!j.staff, publishers: (j.publishers || []).map(p => p.id) };
  return { ok: true, who };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// CONFIG (KV only; nothing here is typed per publisher or title)
// ─────────────────────────────────────────────────────────────────────────────────────────
async function loadConfig(env) {
  if (!env.IX_KV) throw httpErr(500, 'The IX_KV binding (KV namespace ix-config) is not set on this Worker.');
  const [copy, events, reads, settings, home] = await Promise.all([
    env.IX_KV.get(KV_KEYS.copy, 'json'), env.IX_KV.get(KV_KEYS.events, 'json'),
    env.IX_KV.get(KV_KEYS.reads, 'json'), env.IX_KV.get(KV_KEYS.settings, 'json'),
    env.IX_KV.get(KV_KEYS.home, 'json'),
  ]);
  if (!settings) throw httpErr(500, 'KV key ' + KV_KEYS.settings + ' is missing in ix-config.');
  if (!Array.isArray(copy)) throw httpErr(500, 'KV key ' + KV_KEYS.copy + ' is missing or not a list.');
  if (!Array.isArray(events)) throw httpErr(500, 'KV key ' + KV_KEYS.events + ' is missing or not a list.');
  const s = {
    ...DEFAULTS, ...settings,
    caps: { ...DEFAULTS.caps, ...(settings.caps || {}) },
    pace: { ...DEFAULTS.pace, ...(settings.pace || {}) },
    runs: { ...DEFAULTS.runs, ...(settings.runs || {}) },
    webhooks: { ...DEFAULTS.webhooks, ...(settings.webhooks || {}) },
    burst: { ...DEFAULTS.burst, ...(settings.burst || {}) },
    savePath: { ...DEFAULTS.savePath, ...(settings.savePath || {}) },          // v1.3.0
    outbox: { ...DEFAULTS.outbox, ...(settings.outbox || {}) },                // v1.3.0
  };
  if (!ID24.test(s.siteId || '')) throw httpErr(500, KV_KEYS.settings + '.siteId is missing.');
  const t = s.tenancy || {};
  for (const k of ['titlesAdmin', 'publishers', 'plans']) if (!ID24.test(t[k] || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.' + k + ' is missing.');
  const allEvents = [...new Set([...events, ...REQUIRED_EVENTS])];                // v1.2.3
  return { copy, events: allEvents, reads: reads || {}, s, home: home && typeof home === 'object' ? home : {} };
}

// The home config for one table, checked. Throws a plain message when KV is incomplete.
function homeCfg(cfg, table) {
  const h = cfg.home[table];
  if (!h || typeof h !== 'object') throw httpErr(500, KV_KEYS.home + '.' + table + ' is missing.');
  if (!ID24.test(h.collectionId || '')) throw httpErr(500, KV_KEYS.home + '.' + table + '.collectionId is missing.');
  for (const k of HOME_COLS[table].cfgKeys) if (!h[k]) throw httpErr(500, KV_KEYS.home + '.' + table + '.' + k + ' is missing.');   // v1.2.0: per table
  return h;
}

// Which home table a Webflow collection id belongs to, or null.
function homeTableOf(cfg, cid) {
  for (const t of HOME_TABLES) { const h = cfg.home[t]; if (h && h.collectionId === cid) return t; }
  return null;
}

function needDb(env) {
  if (!env.IX_DB || typeof env.IX_DB.prepare !== 'function') throw httpErr(500, 'The IX_DB binding (D1 database ix-content) is not set on this Worker.');
  return env.IX_DB;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// PACER — every Webflow call goes through here
// ─────────────────────────────────────────────────────────────────────────────────────────
class Pacer {
  // opts.burst (v1.1.0, page saves): no spacing; a 429 waits Retry-After (capped by settings.burst) and tries again.
  // A write (anything but GET) is never resent after a 5xx or no answer: it may have landed. The error says so (unsure).
  constructor(env, s, opts) {
    if (!env.WEBFLOW_TOKEN) throw httpErr(500, 'The WEBFLOW_TOKEN secret is not set on this Worker.');
    this.token = env.WEBFLOW_TOKEN;
    this.p = s.pace;
    this.b = s.burst || DEFAULTS.burst;
    this.gap = Math.ceil(60000 / Math.max(1, Number(this.p.perMinute) || 100));
    this.maxCalls = (opts && opts.maxCalls) || s.runs.maxCalls;
    this.noWait = !!(opts && opts.noWait);
    this.burst = !!(opts && opts.burst);
    this.last = 0; this.calls = 0; this.waitedMs = 0; this.r429 = 0; this.retries = 0;
  }
  meta() { return { webflowCalls: this.calls, waitedMs: this.waitedMs, got429: this.r429, retries: this.retries }; }
  budgetLeft() { return this.maxCalls - this.calls; }
  async call(path, opts) {
    const method = (opts && opts.method) || 'GET';
    const body = opts && opts.body;
    const isWrite = method !== 'GET';
    const maxRetries = this.burst ? this.b.maxRetries : this.p.maxRetries;
    for (let attempt = 0; ; attempt++) {
      if (this.calls >= this.maxCalls) { const e = httpErr(503, 'This run has used its Webflow call budget.'); e.budget = true; throw e; }
      const wait = this.last + this.gap - Date.now();
      if (wait > 0 && !this.noWait && !this.burst) await sleep(wait);
      this.last = Date.now(); this.calls++;
      let res;
      try {
        res = await fetch(WF + path, {
          method,
          headers: { Authorization: 'Bearer ' + this.token, accept: 'application/json', ...(body ? { 'content-type': 'application/json' } : {}) },
          body: body ? JSON.stringify(body) : undefined,
        });
      } catch (e) {
        if (!isWrite && !this.noWait && attempt < maxRetries) { this.retries++; await this.nap(2000 * (attempt + 1)); continue; }
        const x = httpErr(502, 'Webflow did not answer (' + method + ' ' + path + '): ' + ((e && e.message) || e)); x.busy = true; x.unsure = isWrite; throw x;
      }
      if (res.status === 429 || res.status >= 500) {
        if (res.status === 429) this.r429++;
        const canRetry = res.status === 429 ? (this.burst || !this.noWait) : (!isWrite && !this.noWait && !this.burst);
        if (!canRetry || attempt >= maxRetries) {
          const x = httpErr(res.status === 429 ? 503 : 502, 'Webflow answered ' + res.status + ' on ' + method + ' ' + path +
            (res.status === 429 ? ' (rate limit)' : '') + '.'); x.busy = true; x.unsure = isWrite && res.status !== 429; throw x;
        }
        const ra = Number(res.headers.get('Retry-After'));
        const cap = this.burst ? this.b.retryAfterCapMs : this.p.retryAfterCapMs;
        this.retries++;
        await this.nap(Math.min(cap, Number.isFinite(ra) && ra > 0 ? ra * 1000 : 2000 * (attempt + 1)));
        continue;
      }
      const remaining = Number(res.headers.get('X-RateLimit-Remaining'));
      if (!this.noWait && !this.burst && Number.isFinite(remaining) && remaining <= this.p.lowWater) await this.nap(this.p.lowWaterPauseMs);
      if (res.status === 404) return { status: 404, data: null };
      const text = await res.text();
      let data = null; try { data = text ? JSON.parse(text) : null; } catch (_) {}
      if (!res.ok) {
        const x = httpErr(502, 'Webflow refused ' + method + ' ' + path + ' (' + res.status + '): ' +
          ((data && (data.message || data.msg || data.code)) || text.slice(0, 200)));
        x.wfStatus = res.status; x.detail = data; throw x;
      }
      return { status: res.status, data };
    }
  }
  async nap(ms) { this.waitedMs += ms; await sleep(ms); }
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// COLLECTIONS AND TENANCY
// ─────────────────────────────────────────────────────────────────────────────────────────
async function siteCollections(pacer, siteId) {
  const r = await pacer.call('/sites/' + siteId + '/collections');
  return ((r.data && r.data.collections) || []).map(c => ({ id: c.id, name: c.displayName || c.singularName || c.slug, slug: c.slug || '', singular: c.singularName || '' }));
}

// The KV copy list against the site's collections. Never guesses: an entry that matches none or several is a problem.
function resolveCopy(copyList, siteCols) {
  const resolved = [], problems = [], taken = new Set();
  for (const entry of copyList) {
    if (!entry || typeof entry !== 'object') { problems.push({ entry, why: 'Not an object.' }); continue; }
    let hits;
    if (entry.id) hits = siteCols.filter(c => c.id === entry.id);
    else {
      const n = String(entry.name || '').trim().toLowerCase();
      hits = n ? siteCols.filter(c => [c.name, c.slug, c.singular].some(v => String(v || '').toLowerCase() === n)) : [];
    }
    if (hits.length !== 1) {
      problems.push({ entry, why: hits.length ? 'Matches more than one collection; give its id.' : (entry.id ? 'No collection with this id on the site.' : 'No collection with this name or slug on the site.'),
        candidates: hits.map(c => ({ id: c.id, name: c.name, slug: c.slug })) });
      continue;
    }
    if (taken.has(hits[0].id)) { problems.push({ entry, why: 'Listed twice.' }); continue; }
    taken.add(hits[0].id);
    resolved.push({ id: hits[0].id, name: hits[0].name, slug: hits[0].slug, override: entry.tenancy || null });
  }
  return { resolved, problems };
}

const TEN_KEYS = { titleAdmin: 'titlesAdmin', publisher: 'publishers', plan: 'plans' };

// From a collection's schema: which field gives each tenancy column. override (KV) wins; "" means none.
function tenancyOf(colId, schema, T, override) {
  const out = { self: null, titleAdmin: null, publisher: null, plan: null, notes: [] };
  for (const [k, tk] of Object.entries(TEN_KEYS)) if (colId === T[tk]) out.self = k;
  const fields = (schema && schema.fields) || [];
  for (const [k, tk] of Object.entries(TEN_KEYS)) {
    if (out.self === k) continue;
    if (override && Object.prototype.hasOwnProperty.call(override, k)) {
      const slug = override[k];
      if (!slug) { out.notes.push(k + ': none (set in KV)'); continue; }
      const f = fields.find(x => x.slug === slug);
      if (!f) { out.notes.push(k + ': KV names field "' + slug + '", which this collection does not have'); continue; }
      out[k] = { slug, multi: f.type === 'MultiReference' };
      out.notes.push(k + ': ' + slug + ' (set in KV)');
      continue;
    }
    const refs = fields.filter(f => (f.type === 'Reference' || f.type === 'MultiReference') && f.validations && f.validations.collectionId === T[tk]);
    if (refs.length === 1) out[k] = { slug: refs[0].slug, multi: refs[0].type === 'MultiReference' };
    else if (refs.length > 1) out.notes.push(k + ': ' + refs.length + ' fields point at it (' + refs.map(f => f.slug).join(', ') + '); pick one with a tenancy entry in ' + KV_KEYS.copy);
  }
  return out;
}

function refValues(v) {
  if (Array.isArray(v)) return v.filter(x => typeof x === 'string' && ID24.test(x));
  return typeof v === 'string' && ID24.test(v) ? [v] : [];
}

function rowOf(item, ten) {
  const fd = item.fieldData || {};
  const pick = k => {
    if (ten.self === k) return [item.id];
    return ten[k] ? refValues(fd[ten[k].slug]) : [];
  };
  const titles = pick('titleAdmin'), pubs = pick('publisher'), plans = pick('plan');
  const title = titles.length === 1 ? titles[0] : null;
  const publisher = pubs.length === 1 ? pubs[0] : null;
  const plan = plans.length === 1 ? plans[0] : null;
  const titleDerived = !titles.length && !!plan ? 1 : 0;
  const publisherDerived = !pubs.length && (titles.length || titleDerived) ? 1 : 0;
  return { title, titles, publisher, plan, titleDerived, publisherDerived };
}

function upsertStmts(db, colId, item, ten, runId, now, isNew) {
  const r = rowOf(item, ten);
  const fd = item.fieldData || {};
  const out = [db.prepare(
    'INSERT INTO copy_items (collection_id,item_id,publisher_id,title_admin_id,plan_id,title_derived,publisher_derived,slug,name,' +
    'is_draft,is_archived,created_on,last_updated,last_published,field_data,copied_at,seen_run) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ' +
    'ON CONFLICT(collection_id,item_id) DO UPDATE SET publisher_id=excluded.publisher_id,title_admin_id=excluded.title_admin_id,' +
    'plan_id=excluded.plan_id,title_derived=excluded.title_derived,publisher_derived=excluded.publisher_derived,slug=excluded.slug,' +
    'name=excluded.name,is_draft=excluded.is_draft,is_archived=excluded.is_archived,created_on=excluded.created_on,' +
    'last_updated=excluded.last_updated,last_published=excluded.last_published,field_data=excluded.field_data,' +
    'copied_at=excluded.copied_at,seen_run=COALESCE(excluded.seen_run,copy_items.seen_run)'
  ).bind(colId, item.id, r.publisher, r.title, r.plan, r.titleDerived, r.publisherDerived,
    nn(fd.slug), nn(fd.name), item.isDraft ? 1 : 0, item.isArchived ? 1 : 0, nn(item.createdOn), nn(item.lastUpdated),
    nn(item.lastPublished), JSON.stringify(fd), now, runId || null)];
  if (!isNew) out.push(db.prepare('DELETE FROM copy_title_links WHERE collection_id=? AND item_id=?').bind(colId, item.id));
  if (r.titles.length) out.push(db.prepare('INSERT OR IGNORE INTO copy_title_links (collection_id,item_id,title_admin_id) SELECT ?,?,value FROM json_each(?)')
    .bind(colId, item.id, JSON.stringify(r.titles)));
  return out;
}

// Derived tenancy: title from the plan, then publisher from the title (or titles sharing one publisher).
async function derivePass(db, T, itemId) {
  const one = itemId ? ' AND item_id=?3' : '';
  const b = (sql) => itemId ? db.prepare(sql).bind(T.plans, T.titlesAdmin, itemId) : db.prepare(sql).bind(T.plans, T.titlesAdmin);
  await db.batch([
    b('UPDATE copy_items SET title_admin_id=(SELECT p.title_admin_id FROM copy_items p WHERE p.collection_id=?1 AND p.item_id=copy_items.plan_id) ' +
      'WHERE title_derived=1 AND ?2 IS NOT NULL' + one),
    b('UPDATE copy_items SET publisher_id=COALESCE(' +
      '(SELECT t.publisher_id FROM copy_items t WHERE t.collection_id=?2 AND t.item_id=copy_items.title_admin_id),' +
      '(SELECT CASE WHEN COUNT(DISTINCT t.publisher_id)=1 THEN MAX(t.publisher_id) END FROM copy_title_links l ' +
      'JOIN copy_items t ON t.collection_id=?2 AND t.item_id=l.title_admin_id ' +
      'WHERE l.collection_id=copy_items.collection_id AND l.item_id=copy_items.item_id)) ' +
      'WHERE publisher_derived=1 AND ?1 IS NOT NULL' + one),
  ]);
}

async function saveCollections(db, siteCols, resolved, now) {
  const copied = new Set(resolved.map(c => c.id));
  const stmts = siteCols.map(c => db.prepare(
    'INSERT INTO collections (collection_id,display_name,slug,copied,updated_at) VALUES (?,?,?,?,?) ' +
    'ON CONFLICT(collection_id) DO UPDATE SET display_name=excluded.display_name,slug=excluded.slug,copied=excluded.copied,updated_at=excluded.updated_at'
  ).bind(c.id, c.name, c.slug, copied.has(c.id) ? 1 : 0, now));
  const ids = siteCols.map(c => c.id);
  if (ids.length) stmts.push(db.prepare('DELETE FROM collections WHERE collection_id NOT IN (' + ids.map(() => '?').join(',') + ')').bind(...ids));
  for (const part of chunk(stmts, 50)) await db.batch(part);
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// BACKFILL AND NIGHTLY CHECK — one resumable run
// ─────────────────────────────────────────────────────────────────────────────────────────
async function runCheck(env, opts) {
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const T = cfg.s.tenancy;
  const budgetMs = opts.budget === 'cron' ? cfg.s.runs.cronBudgetMs : cfg.s.runs.adminBudgetMs;
  const deadline = Date.now() + budgetMs;
  const pacer = new Pacer(env, cfg.s, { maxCalls: cfg.s.runs.maxCalls });
  const now = iso();
  const q = { n: 0, max: cfg.s.runs.maxQueries };       // D1 queries this invocation (Workers Paid allows 1,000)

  // Another run still beating? Refuse rather than run twice.
  const busy = await db.prepare("SELECT run_id,kind,beat_at FROM sync_runs WHERE status='running' ORDER BY started_at DESC LIMIT 1").first();
  if (busy && busy.beat_at && Date.now() - Date.parse(busy.beat_at) < cfg.s.runs.busyIfBeatWithinMs)
    throw httpErr(409, 'A ' + busy.kind + ' run (' + busy.run_id + ') is already working. Wait a minute and look at /status.');

  let run = null, state, report;
  if (opts.fresh) {
    await db.prepare("UPDATE sync_runs SET status='abandoned',finished_at=? WHERE kind=? AND status IN ('running','stopped','failed')").bind(now, opts.kind).run();
  } else {
    run = await db.prepare("SELECT * FROM sync_runs WHERE kind=? AND status IN ('running','stopped','failed') ORDER BY started_at DESC LIMIT 1").bind(opts.kind).first();
    if (run && Date.now() - Date.parse(run.started_at) > cfg.s.runs.resumeWithinHours * 3600e3) {
      await db.prepare("UPDATE sync_runs SET status='abandoned',finished_at=? WHERE run_id=?").bind(now, run.run_id).run();
      run = null;
    }
  }
  if (run) {
    state = JSON.parse(run.state_json); report = JSON.parse(run.report_json);
    report.resumed = (report.resumed || 0) + 1; report.resumedBy = opts.by;
  } else {
    const siteCols = await siteCollections(pacer, cfg.s.siteId);
    const { resolved, problems } = resolveCopy(cfg.copy, siteCols);
    await saveCollections(db, siteCols, resolved, now);
    state = { phase: opts.kind === 'nightly' ? 'webhooks' : 'copy', cols: resolved.map(c => c.id), names: Object.fromEntries(resolved.map(c => [c.id, c.name])),
      over: Object.fromEntries(resolved.map(c => [c.id, c.override])), ten: {}, i: 0, offset: 0, problems: problems.length };
    report = { kind: opts.kind, by: opts.by, problems, perCollection: {}, errors: [], webhooks: null, counts: null, pruned: null, resumed: 0 };
    run = { run_id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), started_at: now };
    await db.prepare("INSERT INTO sync_runs (run_id,kind,by_who,started_at,beat_at,status,state_json,report_json) VALUES (?,?,?,?,?,'running',?,?)")
      .bind(run.run_id, opts.kind, opts.by, now, now, JSON.stringify(state), JSON.stringify(report)).run();
  }
  const metaBase = report.meta || {};                     // totals from earlier invocations of this run
  const save = async (status) => {
    q.n++;
    report.meta = mergeMeta(metaBase, pacer.meta());
    await db.prepare('UPDATE sync_runs SET status=?,beat_at=?,finished_at=?,state_json=?,report_json=? WHERE run_id=?')
      .bind(status, iso(), status === 'done' ? iso() : null, JSON.stringify(state), JSON.stringify(report), run.run_id).run();
  };
  await save('running');
  const outOfTime = (more) => Date.now() > deadline - 3000 || pacer.budgetLeft() < 3 || q.n + (more || 0) > q.max - 25;

  try {
    if (state.phase === 'webhooks') {
      if (cfg.s.webhooks.autoRegister) {
        try { report.webhooks = await ensureWebhooks(db, pacer, cfg); }
        catch (e) { report.errors.push('Webhook registration: ' + e.message); }
      }
      state.phase = 'copy'; await save('running');
    }
    if (state.phase === 'copy') {
      while (state.i < state.cols.length) {
        if (outOfTime()) { await save('stopped'); return summary(run, report, state, false); }
        const done = await syncOne(db, pacer, cfg, state.cols[state.i], run, state, report, outOfTime, save, q);
        if (!done) { await save('stopped'); return summary(run, report, state, false); }
        state.i++; state.offset = 0; await save('running');
      }
      state.phase = 'home';
    }
    if (state.phase === 'home') {                          // v1.1.0 · each home table, whole list, D1 repaired
      report.home = report.home || {};
      for (const t of HOME_TABLES) {
        if (!cfg.home[t] || report.home[t]) continue;
        if (outOfTime(20)) { await save('stopped'); return summary(run, report, state, false); }
        try { report.home[t] = savePathOf(cfg, t) === 'd1' ? await checkHome(env, cfg, pacer, t, opts.by) : await syncHome(env, cfg, pacer, t, opts.by); }   // v1.3.0
        catch (e) { if (e && e.budget) throw e; report.home[t] = { ok: false, error: e.message }; report.errors.push(t + ': ' + e.message); }
        await save('running');
      }
      state.phase = 'derive';
    }
    if (state.phase === 'derive') {
      await derivePass(db, T, null);
      if (opts.kind === 'nightly') await drainPending(db, pacer, cfg, 50, report, null, env);
      if (opts.kind === 'nightly') {                                             // v1.3.0: what the trailing copy left
        try { report.outbox = await drainOutbox(env, cfg, { by: 'nightly', budgetMs: cfg.s.outbox.cronBudgetMs }); }
        catch (e) { report.errors.push('Outbox: ' + ((e && e.message) || e)); }
      }
      state.phase = 'counts'; await save('running');
    }
    if (state.phase === 'counts') {
      if (outOfTime()) { await save('stopped'); return summary(run, report, state, false); }
      report.counts = await countSite(db, pacer, cfg, report);
      state.phase = 'prune'; await save('running');
    }
    if (state.phase === 'prune') {
      report.pruned = await prune(db, cfg, state);
      state.phase = 'done';
    }
    await save('done');
    return summary(run, report, state, true);
  } catch (e) {
    if (e && e.budget) { await save('stopped'); return summary(run, report, state, false); }
    report.errors.push((e && e.message) || String(e));
    await save('failed');
    const x = httpErr((e && e.status) || 500, 'The ' + opts.kind + ' run stopped with an error: ' + ((e && e.message) || e) + ' Run it again to carry on.');
    x.detail = summary(run, report, state, false);
    throw x;
  }
}

// One collection: list every page, write what differs, then remove rows Webflow no longer has. False = stopped partway.
async function syncOne(db, pacer, cfg, colId, run, state, report, outOfTime, save, q) {
  const T = cfg.s.tenancy;
  const name = state.names[colId] || colId;
  const pc = report.perCollection[colId] || (report.perCollection[colId] = { name, added: 0, changed: 0, unchanged: 0, removed: 0, webflowTotal: null, notes: [] });
  if (!state.ten[colId]) {
    const sc = await pacer.call('/collections/' + colId);
    state.ten[colId] = tenancyOf(colId, sc.data, T, state.over[colId]);
    pc.notes = state.ten[colId].notes.slice();
  }
  const ten = state.ten[colId];
  const prev = await db.prepare('SELECT tenancy_json FROM collections WHERE collection_id=?').bind(colId).first();
  const force = !prev || prev.tenancy_json !== JSON.stringify(ten);       // tenancy mapping changed: rewrite every row
  const have = new Map();
  const ex = await db.prepare('SELECT item_id,last_updated,is_draft,is_archived FROM copy_items WHERE collection_id=?').bind(colId).all();
  q.n += 2;
  for (const r of ex.results || []) have.set(r.item_id, r);

  let total = pc.webflowTotal;
  for (;;) {
    if (outOfTime()) return false;
    const r = await pacer.call('/collections/' + colId + '/items?limit=' + PAGE + '&offset=' + state.offset);
    const items = (r.data && r.data.items) || [];
    total = r.data && r.data.pagination ? r.data.pagination.total : null;
    pc.webflowTotal = total;
    const now = iso(), stmts = [], same = [];
    let nAdded = 0, nChanged = 0;
    for (const it of items) {
      const h = have.get(it.id);
      if (!force && h && h.last_updated === nn(it.lastUpdated) && h.is_draft === (it.isDraft ? 1 : 0) && h.is_archived === (it.isArchived ? 1 : 0)) same.push(it.id);
      else { stmts.push(...upsertStmts(db, colId, it, ten, run.run_id, now, !h)); if (h) nChanged++; else nAdded++; }
    }
    for (const ids of chunk(same, 90))
      stmts.push(db.prepare('UPDATE copy_items SET seen_run=? WHERE collection_id=? AND item_id IN (' + ids.map(() => '?').join(',') + ')').bind(run.run_id, colId, ...ids));
    if (outOfTime(stmts.length + 1)) return false;          // stop before writing; this page is read again on resume
    pc.unchanged += same.length; pc.added += nAdded; pc.changed += nChanged;
    for (const part of chunk(stmts, 200)) await db.batch(part);
    q.n += stmts.length;
    state.offset += items.length;
    await save('running');
    if (items.length < PAGE || (total != null && state.offset >= total)) break;
  }

  // Remove rows Webflow no longer holds, only when this run saw the whole list. Rows a webhook wrote after the
  // run started are kept (their copied_at is newer).
  q.n += 4;
  const seen = await db.prepare('SELECT COUNT(*) AS n FROM copy_items WHERE collection_id=? AND seen_run=?').bind(colId, run.run_id).first();
  if (total != null && seen && seen.n >= total) {
    const del = await db.prepare('DELETE FROM copy_items WHERE collection_id=? AND (seen_run IS NULL OR seen_run<>?) AND copied_at<?')
      .bind(colId, run.run_id, run.started_at).run();
    pc.removed += (del.meta && del.meta.changes) || 0;
    await db.prepare('DELETE FROM copy_title_links WHERE collection_id=? AND item_id NOT IN (SELECT item_id FROM copy_items WHERE collection_id=?)').bind(colId, colId).run();
  } else {
    pc.notes.push('The list changed during the check (' + (seen ? seen.n : 0) + ' of ' + total + ' seen), so nothing was removed this time.');
  }
  await db.prepare('UPDATE collections SET webflow_total=?,tenancy_json=?,last_full_check=? WHERE collection_id=?')
    .bind(total, JSON.stringify(ten), iso(), colId).run();
  return true;
}

// Every collection's item count against the caps. Copied collections reuse this run's totals; the rest ask for 1 item.
async function countSite(db, pacer, cfg, report) {
  const siteCols = await siteCollections(pacer, cfg.s.siteId);
  const per = [];
  let sum = 0;
  for (const c of siteCols) {
    let n = report.perCollection[c.id] ? report.perCollection[c.id].webflowTotal : null;
    if (n == null) { const r = await pacer.call('/collections/' + c.id + '/items?limit=1'); n = r.data && r.data.pagination ? r.data.pagination.total : 0; }
    per.push({ id: c.id, name: c.name, items: n });
    sum += n || 0;
  }
  per.sort((a, b) => (b.items || 0) - (a.items || 0));
  const at = iso();
  const items = { inUse: sum, cap: cfg.s.caps.items, left: cfg.s.caps.items - sum, perCollection: per };
  const collections = { inUse: siteCols.length, cap: cfg.s.caps.collections, left: cfg.s.caps.collections - siteCols.length };
  await db.batch([
    db.prepare('INSERT OR REPLACE INTO site_facts (k,v_json,at) VALUES (?,?,?)').bind('items', JSON.stringify(items), at),
    db.prepare('INSERT OR REPLACE INTO site_facts (k,v_json,at) VALUES (?,?,?)').bind('collections', JSON.stringify(collections), at),
  ]);
  return { items: { inUse: sum, cap: items.cap, left: items.left }, collections };
}

async function prune(db, cfg, state) {
  const cut = new Date(Date.now() - cfg.s.webhooks.logDays * 86400e3).toISOString();
  const runCut = new Date(Date.now() - 90 * 86400e3).toISOString();
  const out = {};
  const a = await db.prepare('DELETE FROM webhook_log WHERE received_at<?').bind(cut).run();
  out.webhookLog = (a.meta && a.meta.changes) || 0;
  const b = await db.prepare("DELETE FROM sync_runs WHERE started_at<? AND status<>'running'").bind(runCut).run();
  out.oldRuns = (b.meta && b.meta.changes) || 0;
  // A collection taken off the copy list loses its rows, but only when every list entry resolved (a typo never wipes).
  if (!state.problems) {
    const c = await db.prepare('DELETE FROM copy_items WHERE collection_id NOT IN (SELECT collection_id FROM collections WHERE copied=1)').run();
    out.offListRows = (c.meta && c.meta.changes) || 0;
    await db.prepare('DELETE FROM copy_title_links WHERE collection_id NOT IN (SELECT collection_id FROM collections WHERE copied=1)').run();
  } else out.offListRows = 'skipped: the copy list has entries that did not resolve';
  return out;
}

function summary(run, report, state, done) {
  const drift = { added: 0, changed: 0, removed: 0 };
  for (const pc of Object.values(report.perCollection)) { drift.added += pc.added; drift.changed += pc.changed; drift.removed += pc.removed; }
  return {
    ok: true, done, runId: run.run_id, kind: report.kind, by: report.by,
    next: done ? null : 'Stopped at its time or call limit at ' + (state.names[state.cols[state.i]] || state.phase) + '. Run the same call again to carry on.',
    drift, problems: report.problems, errors: report.errors, webhooks: report.webhooks, counts: report.counts, pruned: report.pruned,
    home: report.home || null, outbox: report.outbox || null,
    perCollection: Object.entries(report.perCollection).map(([id, pc]) => ({ id, ...pc })).sort((a, b) => a.name.localeCompare(b.name)),
    meta: { version: VERSION, ...(report.meta || {}), resumed: report.resumed || 0 },
  };
}

function mergeMeta(a, b) {
  a = a || {}; const out = { ...a };
  for (const k of Object.keys(b)) out[k] = (a[k] || 0) + b[k];
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// WEBHOOKS — registration
// ─────────────────────────────────────────────────────────────────────────────────────────
async function ensureWebhooks(db, pacer, cfg) {
  if (!cfg.s.selfUrl) throw httpErr(500, KV_KEYS.settings + '.selfUrl is missing (this Worker\'s own address).');
  const target = String(cfg.s.selfUrl).replace(/\/+$/, '') + '/webhook';
  const r = await pacer.call('/sites/' + cfg.s.siteId + '/webhooks');
  const list = (r.data && r.data.webhooks) || [];
  const events = [];
  for (const ev of cfg.events) {
    const have = list.find(w => w.triggerType === ev && w.url === target);
    if (have) { events.push({ triggerType: ev, status: 'already', id: have.id }); continue; }
    try {
      const c = await pacer.call('/sites/' + cfg.s.siteId + '/webhooks', { method: 'POST', body: { triggerType: ev, url: target } });
      events.push({ triggerType: ev, status: 'created', id: c.data && c.data.id });
    } catch (e) {
      events.push({ triggerType: ev, status: 'refused', error: e.message, wfStatus: e.wfStatus || null });
    }
  }
  const others = list.filter(w => w.url !== target).map(w => ({ id: w.id, triggerType: w.triggerType, url: String(w.url || '').split('?')[0] }));   // id v1.2.4
  const out = { at: iso(), target, events, otherWebhooksOnSite: others };
  await db.prepare('INSERT OR REPLACE INTO site_facts (k,v_json,at) VALUES (?,?,?)').bind('webhooks', JSON.stringify(out), out.at).run();
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// WEBHOOKS — receiving (hints only)
// ─────────────────────────────────────────────────────────────────────────────────────────
const RECENT = new Map();   // per instance: "cid:iid" -> { at, trailing }

async function webhookRoute(request, env, ctx) {
  const body = await request.json().catch(() => null);
  const trigger = String((body && body.triggerType) || 'unknown').slice(0, 60);
  const sigHeaders = [...request.headers.keys()].filter(k => k.startsWith('x-webflow'));
  const signed = request.headers.has('x-webflow-signature');
  let maxHints = DEFAULTS.webhooks.maxHintsPerCall;
  try { const s = await env.IX_KV.get(KV_KEYS.settings, 'json'); if (s && s.webhooks && s.webhooks.maxHintsPerCall) maxHints = s.webhooks.maxHintsPerCall; } catch (_) {}
  const hints = hintsOf(body).slice(0, maxHints);
  ctx.waitUntil(handleHints(env, trigger, hints, signed, sigHeaders).catch(e => console.log('ix-content webhook: ' + ((e && e.message) || e))));
  return new Response(JSON.stringify({ ok: true, hints: hints.length }), { status: 200, headers: { 'Content-Type': 'application/json' } });
}

// Read Webflow's payload loosely: payload.items[], payload, items[], or the item itself.
function hintsOf(body) {
  const out = [], seen = new Set();
  const p = body && typeof body === 'object' ? (body.payload || body) : null;
  const fallbackCid = p && typeof p.collectionId === 'string' && ID24.test(p.collectionId) ? p.collectionId : null;
  const add = (o) => {
    if (!o || typeof o !== 'object') return;
    const id = o.id || o._id || o.itemId;
    const cid = o.collectionId || o._cid || null;
    if (typeof id !== 'string' || !ID24.test(id) || seen.has(id)) return;
    seen.add(id);
    out.push({ itemId: id, collectionId: typeof cid === 'string' && ID24.test(cid) ? cid : fallbackCid });
  };
  if (p && Array.isArray(p.items)) p.items.forEach(add); else add(p);
  return out;
}

async function handleHints(env, trigger, hints, signed, sigHeaders) {
  const db = needDb(env);
  const at = iso();
  const log = (cid, iid, action, detail) => db.prepare('INSERT INTO webhook_log (received_at,trigger_type,collection_id,item_id,signed,action,detail) VALUES (?,?,?,?,?,?,?)')
    .bind(at, trigger, cid || null, iid || null, signed ? 1 : 0, action, detail ? String(detail).slice(0, 500) : null).run();
  let cfg;
  try { cfg = await loadConfig(env); } catch (e) { await log(null, null, 'error', e.message); return; }
  if (!hints.length) { await log(null, null, 'no-item', 'headers: ' + (sigHeaders.join(', ') || 'none')); return; }
  const copied = await copiedMap(db);
  const pacer = new Pacer(env, cfg.s, { noWait: true, maxCalls: hints.length * 2 + cfg.s.webhooks.drainPerHint + 4 });
  const work = [];
  for (const h of hints) {
    let cid = h.collectionId;
    if (!cid) { const row = await db.prepare('SELECT collection_id FROM copy_items WHERE item_id=? LIMIT 1').bind(h.itemId).first(); cid = row && row.collection_id; }
    if (!cid) cid = await homeCidOfItem(db, cfg, h.itemId);                       // v1.1.0
    const homeT = cid ? homeTableOf(cfg, cid) : null;                              // v1.1.0
    if (homeT) {
      // v1.1.1 · settle first: the save that caused this hint stores the row before the re-read looks.
      const settle = Math.max(0, Number(cfg.s.webhooks.homeSettleMs) || 0);
      const d1first = savePathOf(cfg, homeT) === 'd1';                            // v1.3.0: D1 wins; the hint is only watched
      work.push(sleep(settle).then(() => coalesced(cfg, cid, h.itemId, () => d1first ? watchHomeOne(env, db, pacer, cfg, homeT, h.itemId, trigger, log)
        : refreshHomeOne(env, db, pacer, cfg, homeT, h.itemId, trigger, log, 'webhook')))
        .then(a => a === 'folded' ? log(cid, h.itemId, 'folded', 'a re-read for this item is already queued') : null));
      continue;
    }
    if (!cid || !copied.has(cid)) { await log(cid, h.itemId, 'ignored', 'not a copied collection'); continue; }
    work.push(coalesced(cfg, cid, h.itemId, () => refreshOne(db, pacer, cfg, copied.get(cid), cid, h.itemId, trigger, log)
      .then(a => afterRefresh(env, db, cfg, trigger, cid, h.itemId, a, log).then(() => a)))                 // v1.2.3
      .then(a => a === 'folded' ? log(cid, h.itemId, 'folded', 'a re-read for this item is already queued') : null));
  }
  await Promise.all(work);
  await drainPending(db, pacer, cfg, cfg.s.webhooks.drainPerHint, null, log, env);   // env v1.2.3
}

// v1.2.3 — after a copied item's re-read: mark it on or off the site (published / unpublished hints), then ask
// ix-issue-data to rebuild the pages it is on. Never throws: a failure is logged and the copy stands.
let LIVE_COL = null;                                                             // per instance: does live_off_at exist?
async function liveColumn(db) {
  if (LIVE_COL === true) return true;
  try {
    const c = await db.prepare("SELECT name FROM pragma_table_info('copy_items')").all();
    LIVE_COL = (c.results || []).some(x => x.name === 'live_off_at');
  } catch (_) { LIVE_COL = false; }
  return LIVE_COL;
}
async function afterRefresh(env, db, cfg, trigger, cid, iid, result, log) {
  const live = LIVE_TRIGGERS[trigger];
  if (!live || result === 'folded') return;
  try {
    if (await liveColumn(db)) {
      await db.prepare('UPDATE copy_items SET live_off_at=? WHERE collection_id=? AND item_id=?')
        .bind(live === 'off' ? iso() : null, cid, iid).run();
    }
  } catch (e) { await log(cid, iid, 'error', 'live_off_at not written: ' + ((e && e.message) || e)).catch(() => {}); }
  if (!env || result !== 'stored' || cfg.s.webhooks.notifyPages === false) return;
  try {
    const row = await db.prepare('SELECT slug,title_admin_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(cid, iid).first();
    const item = { id: iid, collectionId: cid, fieldData: { slug: (row && row.slug) || '' }, titleAdminId: (row && row.title_admin_id) || '' };
    const r = await issueData(env, cfg, '/changed', { method: 'POST', body: { from: 'ix-content', trigger, payload: { items: [item] } }, timeoutMs: 10000 });
    const queued = (r.data && Array.isArray(r.data.queued)) ? r.data.queued : [];
    if (r.status >= 300) await log(cid, iid, 'pages-error', 'ix-issue-data /changed answered ' + r.status + ': ' + String(r.text || '').slice(0, 200));
    else if (queued.length) await log(cid, iid, 'pages', 'rebuild queued: ' + queued.join(', '));
  } catch (e) { await log(cid, iid, 'pages-error', (e && e.message) || String(e)).catch(() => {}); }
}

// One re-read per item per dedupe window, plus one trailing re-read for hints that arrive inside it.
async function coalesced(cfg, cid, iid, fn) {
  const key = cid + ':' + iid, w = cfg.s.webhooks.dedupeMs, r = RECENT.get(key);
  if (r && r.trailing) return 'folded';
  if (r && Date.now() - r.at < w) {
    r.trailing = true;
    await sleep(w - (Date.now() - r.at));
    r.trailing = false; r.at = Date.now();
    return fn();
  }
  RECENT.set(key, { at: Date.now(), trailing: false });
  if (RECENT.size > 2000) for (const k of RECENT.keys()) { RECENT.delete(k); if (RECENT.size < 1000) break; }
  return fn();
}

async function copiedMap(db) {
  const r = await db.prepare('SELECT collection_id,tenancy_json FROM collections WHERE copied=1').all();
  return new Map((r.results || []).map(x => [x.collection_id, x.tenancy_json ? JSON.parse(x.tenancy_json) : null]));
}

async function tenancyFor(db, pacer, cfg, cid, ten) {
  if (ten) return ten;
  const sc = await pacer.call('/collections/' + cid);
  const entry = cfg.copy.find(e => e && e.id === cid);
  const t = tenancyOf(cid, sc.data, cfg.s.tenancy, entry && entry.tenancy);
  await db.prepare('UPDATE collections SET tenancy_json=? WHERE collection_id=?').bind(JSON.stringify(t), cid).run();
  return t;
}

async function refreshOne(db, pacer, cfg, ten, cid, iid, trigger, log) {
  const now = iso();
  try {
    const r = await pacer.call('/collections/' + cid + '/items/' + iid);
    if (r.status === 404) {
      const d = await db.prepare('DELETE FROM copy_items WHERE collection_id=? AND item_id=?').bind(cid, iid).run();
      await db.batch([
        db.prepare('DELETE FROM copy_title_links WHERE collection_id=? AND item_id=?').bind(cid, iid),
        db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid),
        db.prepare('UPDATE collections SET last_change=? WHERE collection_id=?').bind(now, cid),
      ]);
      if (log) await log(cid, iid, 'removed', (d.meta && d.meta.changes) ? 'not in Webflow; row removed' : 'not in Webflow; no row held');
      return 'removed';
    }
    const t = await tenancyFor(db, pacer, cfg, cid, ten);
    const item = r.data && r.data.id ? r.data : null;
    if (!item) { if (log) await log(cid, iid, 'error', 'Webflow answered without an item'); return 'error'; }
    await db.batch([
      ...upsertStmts(db, cid, item, t, null, now, false),
      db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid),
      db.prepare('UPDATE collections SET last_change=? WHERE collection_id=?').bind(now, cid),
    ]);
    const T = cfg.s.tenancy;
    await derivePass(db, T, (cid === T.plans || cid === T.titlesAdmin) ? null : iid);
    if (log) await log(cid, iid, 'stored', 'lastUpdated ' + (item.lastUpdated || '?') + (item.isDraft ? ', draft' : '') + (item.isArchived ? ', archived' : ''));
    return 'stored';
  } catch (e) {
    if (e && (e.busy || e.budget)) {
      await db.prepare('INSERT INTO pending_items (collection_id,item_id,trigger_type,queued_at,tries) VALUES (?,?,?,?,1) ' +
        'ON CONFLICT(collection_id,item_id) DO UPDATE SET tries=pending_items.tries+1').bind(cid, iid, trigger, now).run();
      if (log) await log(cid, iid, 'deferred', e.message);
      return 'deferred';
    }
    if (log) await log(cid, iid, 'error', (e && e.message) || String(e));
    return 'error';
  }
}

async function drainPending(db, pacer, cfg, n, report, log, env) {   // env v1.2.3 (from a webhook only)
  if (!n) return;
  const rows = await db.prepare('SELECT collection_id,item_id,trigger_type FROM pending_items ORDER BY queued_at LIMIT ?').bind(n).all();
  const list = rows.results || [];
  if (!list.length) return;
  const copied = await copiedMap(db);
  let done = 0;
  for (const p of list) {
    const homeT = homeTableOf(cfg, p.collection_id);                                 // v1.1.0
    if (homeT) {
      const a = savePathOf(cfg, homeT) === 'd1' ? await watchHomeOne(env || null, db, pacer, cfg, homeT, p.item_id, p.trigger_type, log, true)   // v1.3.0
        : await refreshHomeOne(null, db, pacer, cfg, homeT, p.item_id, p.trigger_type, log, 'pending');
      if (a === 'deferred') break;
      done++; continue;
    }
    if (!copied.has(p.collection_id)) { await db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(p.collection_id, p.item_id).run(); continue; }
    const a = await refreshOne(db, pacer, cfg, copied.get(p.collection_id), p.collection_id, p.item_id, p.trigger_type, log);
    await afterRefresh(env || null, db, cfg, p.trigger_type, p.collection_id, p.item_id, a, log || (async () => {}));   // v1.2.3
    if (a === 'deferred') break;
    done++;
  }
  if (report) report.pendingDrained = done;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// HOME TABLES (v1.1.0) — rows whose home moves to D1. While Webflow is the master (make before break), every row
// here is exactly what Webflow last answered for that item, plus a version that moves when the content changes.
// ─────────────────────────────────────────────────────────────────────────────────────────

// The one place a home table's own columns are named (HC-P-CH3-1, HC-P-CH4-1).
//   cfgKeys   the KV keys contentHome.home.<table> must hold (field slugs that become real columns)
//   cols      the table's own real columns beyond the shared ones (id, publisher_id, title_admin_id, version, fields, ...)
//   tenancy   'title' = the row names its title directly; 'plan' = the row names a plan, and the plan gives the title
//   ops       the batch ops the table takes; removeOp = the op that takes a row off (archive for allocations, true delete for nl_blocks)
//   plansTable/plansKey  the link table of a MultiReference to plans (allocations only)
const HOME_COLS = {
  allocations: { cfgKeys: ['selfIdField', 'pageField', 'printIssueField'], cols: ['print_issue', 'page'], tenancy: 'title',
    ops: ['create', 'update', 'remove'], removeOp: 'remove', plansTable: 'allocation_plans', plansKey: 'allocation_id',
    order: 't.print_issue, t.page, t.created_at' },
  nl_blocks: { cfgKeys: ['selfIdField', 'positionField', 'blockTypeField'], cols: ['plan_id', 'position', 'block_type'], tenancy: 'plan',
    ops: ['create', 'update', 'delete'], removeOp: 'delete', plansTable: null, plansKey: null,
    order: 't.position, t.created_at' },
};

const SCHEMA_TTL_MS = 120000;
const SCHEMA_MEMO = new Map();   // per instance: collectionId -> { at, sch }

// The collection's schema, shaped for writing: every field by slug with its type and options; the title and plans
// fields found the way the copy finds tenancy (KV contentHome.home.<table>.tenancy overrides).
async function homeSchema(pacer, cfg, table, fresh) {
  const h = homeCfg(cfg, table);
  const memo = SCHEMA_MEMO.get(h.collectionId);
  if (!fresh && memo && Date.now() - memo.at < SCHEMA_TTL_MS) return memo.sch;
  const r = await pacer.call('/collections/' + h.collectionId);
  if (!r.data || !Array.isArray(r.data.fields)) throw httpErr(502, 'Webflow did not answer the ' + table + ' schema.');
  const fields = {};
  for (const f of r.data.fields) fields[f.slug] = { type: f.type, required: !!f.isRequired, editable: f.isEditable !== false,
    options: f.validations && Array.isArray(f.validations.options) ? f.validations.options.map(o => ({ id: o.id, name: o.name })) : null,
    ref: f.validations && f.validations.collectionId ? f.validations.collectionId : null };          // v1.3.0: links to a home table
  const ten = tenancyOf(h.collectionId, r.data, cfg.s.tenancy, h.tenancy || null);
  const hc = HOME_COLS[table];
  if (hc.tenancy === 'title' && !ten.titleAdmin) throw httpErr(500, table + ': no single field points at TITLES-ADMIN (' + ten.notes.join('; ') + '). Name it in ' + KV_KEYS.home + '.' + table + '.tenancy.titleAdmin.');
  if (hc.tenancy === 'plan' && !(ten.plan && !ten.plan.multi)) throw httpErr(500, table + ': no single Reference field points at PUBLICATION PLANS (' + ten.notes.join('; ') + '). Name it in ' + KV_KEYS.home + '.' + table + '.tenancy.plan.');
  for (const k of hc.cfgKeys)
    if (!fields[h[k]]) throw httpErr(500, KV_KEYS.home + '.' + table + '.' + k + ' names "' + h[k] + '", which ' + table + ' does not have.');
  const sch = { table, collectionId: h.collectionId, fields, titleSlug: ten.titleAdmin ? ten.titleAdmin.slug : null,
    planSlug: ten.plan && !ten.plan.multi ? ten.plan.slug : null,                      // v1.2.0: single Reference to a plan (nl_blocks)
    plansSlug: ten.plan && ten.plan.multi ? ten.plan.slug : null, notes: ten.notes, h, hc };
  SCHEMA_MEMO.set(h.collectionId, { at: Date.now(), sch });
  return sch;
}

// Option labels kept in D1 so the read route answers names without calling Webflow.
function schemaFactStmt(db, sch) {
  const labels = {};
  for (const [slug, f] of Object.entries(sch.fields)) if (f.options) labels[slug] = Object.fromEntries(f.options.map(o => [o.id, o.name]));
  return db.prepare('INSERT OR REPLACE INTO site_facts (k,v_json,at) VALUES (?,?,?)')
    .bind('schema:' + sch.table, JSON.stringify({ titleSlug: sch.titleSlug, planSlug: sch.planSlug, plansSlug: sch.plansSlug, labels }), iso());
}

async function homeCidOfItem(db, cfg, itemId) {
  for (const t of HOME_TABLES) {
    if (!cfg.home[t]) continue;
    const r = await db.prepare('SELECT 1 AS y FROM ' + t + ' WHERE id=? OR wf_id=?').bind(itemId, itemId).first();   // v1.3.0 wf_id
    if (r) return cfg.home[t].collectionId;
  }
  return null;
}

async function publisherOfTitle(db, cfg, titleId) {
  if (!titleId) return '';
  const r = await db.prepare('SELECT publisher_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(cfg.s.tenancy.titlesAdmin, titleId).first();
  return (r && r.publisher_id) || '';
}

// v1.2.0 · The title a plan belongs to, from the copy of PUBLICATION PLANS.
async function titleOfPlan(db, cfg, planId) {
  if (!planId) return '';
  const r = await db.prepare('SELECT title_admin_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(cfg.s.tenancy.plans, planId).first();
  return (r && r.title_admin_id) || '';
}

// v1.2.0 · { title, publisher } for one Webflow item of a home table: the title named on the row (allocations), or the
// title of the plan named on the row (nl_blocks); the publisher from the title's row in the copy.
async function tenancyOfItem(db, cfg, sch, item) {
  const fd = (item && item.fieldData) || {};
  let title = '';
  if (sch.hc.tenancy === 'title') title = refValues(fd[sch.titleSlug])[0] || '';
  else title = await titleOfPlan(db, cfg, refValues(fd[sch.planSlug])[0] || '');
  return { title, publisher: await publisherOfTitle(db, cfg, title) };
}

// Sorted-key JSON, so two reads of the same item compare equal whatever order Webflow lists the fields in.
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
function contentKey(fields, draft, archived) { return canon(fields || {}) + '|' + (draft ? 1 : 0) + '|' + (archived ? 1 : 0); }

// A Webflow item as a home row (no version yet). ten = { title, publisher } from tenancyOfItem (v1.2.0).
function homeRowOf(item, sch, ten) {
  const fd = item.fieldData || {}, h = sch.h;
  const row = {
    id: item.id, wf_id: item.id, publisher_id: (ten && ten.publisher) || '', title_admin_id: (ten && ten.title) || '',   // wf_id v1.3.0
    is_draft: item.isDraft ? 1 : 0, is_archived: item.isArchived ? 1 : 0, wf_updated: nn(item.lastUpdated),
    created_at: item.createdOn || iso(), fields: fd, plans: sch.plansSlug ? refValues(fd[sch.plansSlug]) : [],
  };
  if (sch.table === 'allocations') {
    const pageN = Number(fd[h.pageField]);
    row.print_issue = nn(fd[h.printIssueField]);
    row.page = Number.isFinite(pageN) && fd[h.pageField] !== '' && fd[h.pageField] != null ? Math.trunc(pageN) : null;
  } else if (sch.table === 'nl_blocks') {                                              // v1.2.0
    const posN = Number(fd[h.positionField]);
    row.plan_id = refValues(fd[sch.planSlug])[0] || '';
    row.position = Number.isFinite(posN) && fd[h.positionField] !== '' && fd[h.positionField] != null ? Math.trunc(posN) : null;
    row.block_type = nn(fd[h.blockTypeField]);
  }
  return row;
}
// The table's own columns as a list of values, in HOME_COLS[table].cols order (v1.2.0).
function extraVals(table, row) { return HOME_COLS[table].cols.map(c => row[c] === undefined ? null : row[c]); }

function parseRow(r) {
  if (!r) return null;
  return { ...r, fields: r.fields ? JSON.parse(r.fields) : {}, plans: r.plans ? String(r.plans).split(',').filter(Boolean) : [] };
}

async function readHomeRows(db, table, where, binds) {
  const c = HOME_COLS[table];
  const plansSel = c.plansTable ? '(SELECT GROUP_CONCAT(plan_id) FROM ' + c.plansTable + ' p WHERE p.' + c.plansKey + '=t.id)' : 'NULL';   // v1.2.0
  const sql = 'SELECT t.*, ' + plansSel + ' AS plans FROM ' + table + ' t ' + where;
  const r = await db.prepare(sql).bind(...binds).all();
  return (r.results || []).map(parseRow);
}

// The statements that store one row: new content moves the version; same content only refreshes wf_updated.
// before is the D1 row as read (or null). Returns { stmts, row, changed, stamp }.
// v1.1.1 · CONDITIONAL. A changed row is written only if D1 still holds the version it started from (or, for a new row,
// no row yet). Its plans and its change_log entry are written only if that write won, found by its stamp
// (version + updated_at + updated_by). storeHomeItem checks the stamp afterwards and tries again if it lost.
function storeHomeStmts(db, table, row, before, by, action, now) {
  const c = HOME_COLS[table];
  const same = before && contentKey(before.fields, before.is_draft, before.is_archived) === contentKey(row.fields, row.is_draft, row.is_archived) &&
    before.title_admin_id === row.title_admin_id && before.publisher_id === row.publisher_id &&
    canon(extraVals(table, before)) === canon(extraVals(table, row));                   // v1.2.0: the table's own columns too
  if (same) {
    const wfId = row.wf_id || before.wf_id || null;                                     // v1.3.0
    const stmts = before.wf_updated === row.wf_updated && before.wf_id === wfId ? [] :
      [db.prepare('UPDATE ' + table + ' SET wf_updated=?,wf_id=? WHERE id=?').bind(row.wf_updated, wfId, row.id)];
    return { stmts, row: { ...before, wf_updated: row.wf_updated, wf_id: wfId }, changed: false, stamp: null };
  }
  const version = before ? before.version + 1 : 1;
  const stored = { ...row, version, updated_at: now, updated_by: by };
  const won = 'EXISTS (SELECT 1 FROM ' + table + ' WHERE id=? AND version=? AND updated_at=? AND updated_by IS ?)';
  const wonB = [row.id, version, now, by];
  const stmts = [];
  const cols = c.cols, ex = extraVals(table, row);                                      // v1.2.0: columns from HOME_COLS
  if (before) {
    stmts.push(db.prepare('UPDATE ' + table + ' SET publisher_id=?,title_admin_id=?,' + cols.map(k => k + '=?').join(',') + ',version=?,fields=?,updated_at=?,updated_by=?,' +
      'is_draft=?,is_archived=?,wf_updated=?,wf_id=COALESCE(?,wf_id) WHERE id=? AND version=?')                // wf_id v1.3.0
      .bind(row.publisher_id, row.title_admin_id, ...ex, version, JSON.stringify(row.fields), now, by,
        row.is_draft, row.is_archived, row.wf_updated, row.wf_id || null, row.id, before.version));
  } else {
    stmts.push(db.prepare('INSERT INTO ' + table + ' (id,publisher_id,title_admin_id,' + cols.join(',') + ',version,fields,created_at,updated_at,updated_by,is_draft,is_archived,wf_updated,wf_id) ' +
      'VALUES (?,?,?,' + cols.map(() => '?').join(',') + ',?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING')
      .bind(row.id, row.publisher_id, row.title_admin_id, ...ex, version, JSON.stringify(row.fields), row.created_at, now, by,
        row.is_draft, row.is_archived, row.wf_updated, row.wf_id || null));
  }
  if (c.plansTable) {
    stmts.push(db.prepare('DELETE FROM ' + c.plansTable + ' WHERE ' + c.plansKey + '=? AND ' + won).bind(row.id, ...wonB));
    if (row.plans.length) stmts.push(db.prepare('INSERT OR IGNORE INTO ' + c.plansTable + ' (' + c.plansKey + ',plan_id) SELECT ?,value FROM json_each(?) WHERE ' + won)
      .bind(row.id, JSON.stringify(row.plans), ...wonB));
  }
  stmts.push(changeLogStmt(db, table, row.id, action, before, stored, by, now, { won, wonB }));
  return { stmts, row: stored, changed: true, stamp: { version, now, by } };
}

function changeLogStmt(db, table, id, action, before, after, by, now, guard) {
  const slim = r => {
    if (!r) return null;
    const o = { version: r.version, title_admin_id: r.title_admin_id, publisher_id: r.publisher_id, is_draft: r.is_draft, is_archived: r.is_archived, plans: r.plans, fields: r.fields };
    for (const k of HOME_COLS[table].cols) o[k] = r[k] === undefined ? null : r[k];      // v1.2.0: the table's own columns
    return JSON.stringify(o);
  };
  if (guard) return db.prepare('INSERT INTO change_log (table_name,row_id,action,before_json,after_json,by_member,at) SELECT ?,?,?,?,?,?,? WHERE ' + guard.won)
    .bind(table, id, action, slim(before), slim(after), by || null, now, ...guard.wonB);
  return db.prepare('INSERT INTO change_log (table_name,row_id,action,before_json,after_json,by_member,at) VALUES (?,?,?,?,?,?,?)')
    .bind(table, id, action, slim(before), slim(after), by || null, now);
}

// v1.1.1 · did this store win? (the row carries its stamp)
async function storeWon(db, table, id, stamp) {
  const r = await db.prepare('SELECT version,updated_at,updated_by FROM ' + table + ' WHERE id=?').bind(id).first();
  return !!r && r.version === stamp.version && r.updated_at === stamp.now && r.updated_by === stamp.by;
}

function homeDeleteStmts(db, table, before, by, action, now) {
  const c = HOME_COLS[table];
  const out = [db.prepare('DELETE FROM ' + table + ' WHERE id=?').bind(before.id)];
  if (c.plansTable) out.push(db.prepare('DELETE FROM ' + c.plansTable + ' WHERE ' + c.plansKey + '=?').bind(before.id));
  out.push(changeLogStmt(db, table, before.id, action, before, null, by, now));
  return out;
}

// Store one Webflow item (already read) into its home table. Returns the stored row.
// v1.1.1 · a store that lost to another store at the same moment re-reads D1 and tries again.
// v1.3.0 · item is a Webflow item: its D1 row is found by wf_id (or by id, for rows that took Webflow's id), and the
// D1 row keeps its own id and its own self-id value (a row made on "d1" has an id of its own).
async function storeHomeItem(db, cfg, sch, item, by, action) {
  const ten = await tenancyOfItem(db, cfg, sch, item);                                 // v1.2.0
  const base = homeRowOf(item, sch, ten);
  const asD1 = (before) => {
    if (!before || before.id === item.id) return base;
    return { ...base, id: before.id, fields: { ...base.fields, [sch.h.selfIdField]: before.id } };
  };
  const find = async () => (await readHomeRows(db, sch.table, 'WHERE t.wf_id=? OR t.id=? ORDER BY (t.wf_id=?) DESC LIMIT 1', [item.id, item.id, item.id]))[0] || null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const now = iso();
    const before = await find();
    const row = asD1(before);
    const s = storeHomeStmts(db, sch.table, row, before, by, action, now);
    if (s.stmts.length) await db.batch(s.stmts);
    if (!s.changed || await storeWon(db, sch.table, row.id, s.stamp)) return { row: s.row, changed: s.changed, before };
  }
  const now = await find();
  return { row: now || base, changed: false, before: now, lostRace: true };
}

// One item, re-read from Webflow (webhook hint, pending drain).
async function refreshHomeOne(env, db, pacer, cfg, table, iid, trigger, log, by) {
  const h = cfg.home[table], cid = h.collectionId, now = iso();
  try {
    const sch = await homeSchema(pacer, cfg, table, false);
    const r = await pacer.call('/collections/' + cid + '/items/' + iid);
    if (r.status === 404) {
      const before = (await readHomeRows(db, table, 'WHERE t.wf_id=? OR t.id=?', [iid, iid]))[0] || null;   // v1.3.0 wf_id
      const stmts = [db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid)];
      if (before) stmts.push(...homeDeleteStmts(db, table, before, by, 'deleted-in-webflow', now));
      await db.batch(stmts);
      if (log) await log(cid, iid, 'removed', before ? table + ': not in Webflow; row removed (change_log keeps it)' : table + ': not in Webflow; no row held');
      return 'removed';
    }
    const item = r.data && r.data.id ? r.data : null;
    if (!item) { if (log) await log(cid, iid, 'error', 'Webflow answered without an item'); return 'error'; }
    const s = await storeHomeItem(db, cfg, sch, item, by, 'follow');
    await db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid).run();
    if (log) await log(cid, iid, 'stored', table + (s.changed ? ': version ' + s.row.version : ': no change'));
    return 'stored';
  } catch (e) {
    if (e && (e.busy || e.budget)) {
      await db.prepare('INSERT INTO pending_items (collection_id,item_id,trigger_type,queued_at,tries) VALUES (?,?,?,?,1) ' +
        'ON CONFLICT(collection_id,item_id) DO UPDATE SET tries=pending_items.tries+1').bind(cid, iid, trigger, now).run();
      if (log) await log(cid, iid, 'deferred', e.message);
      return 'deferred';
    }
    if (log) await log(cid, iid, 'error', (e && e.message) || String(e));
    return 'error';
  }
}

// The whole collection from Webflow into its home table (backfill-home, nightly). Rows Webflow no longer holds are
// removed only when the whole list was read; change_log keeps what they held.
async function syncHome(env, cfg, pacer, table, by) {
  const db = needDb(env);
  const sch = await homeSchema(pacer, cfg, table, true);
  const cid = sch.collectionId, now = iso(), tag = 'sync' + (by ? ' · ' + by : '');
  const items = [];
  let total = null;
  for (let offset = 0; ; offset += PAGE) {
    const r = await pacer.call('/collections/' + cid + '/items?limit=' + PAGE + '&offset=' + offset);
    const got = (r.data && r.data.items) || [];
    total = r.data && r.data.pagination ? r.data.pagination.total : null;
    items.push(...got);
    if (got.length < PAGE || (total != null && items.length >= total)) break;
  }
  const allRows = await readHomeRows(db, table, '', []);
  const have = new Map(allRows.filter(x => x.wf_id || x.id).map(x => [x.wf_id || x.id, x]));   // v1.3.0: keyed by the Webflow id
  const notInWebflowYet = allRows.filter(x => !x.wf_id && x.id).length;                       // v1.3.0: made on "d1", not yet copied
  const pubR = await db.prepare('SELECT item_id,publisher_id FROM copy_items WHERE collection_id=?').bind(cfg.s.tenancy.titlesAdmin).all();
  const pubOf = new Map((pubR.results || []).map(x => [x.item_id, x.publisher_id || '']));
  const planR = sch.hc.tenancy === 'plan' ? await db.prepare('SELECT item_id,title_admin_id FROM copy_items WHERE collection_id=?').bind(cfg.s.tenancy.plans).all() : { results: [] };
  const titleOfPlanMap = new Map((planR.results || []).map(x => [x.item_id, x.title_admin_id || '']));   // v1.2.0
  const rep = { ok: true, table, webflowTotal: total, added: 0, changed: 0, unchanged: 0, removed: 0, rowsWithoutTitle: 0, rowsWithoutPublisher: 0,
    notes: sch.notes.slice(), titleField: sch.titleSlug, planField: sch.planSlug, plansField: sch.plansSlug };
  const stmts = [schemaFactStmt(db, sch)], seen = new Set();
  for (const it of items) {
    seen.add(it.id);
    const fdi = it.fieldData || {};
    const title = sch.hc.tenancy === 'title' ? (refValues(fdi[sch.titleSlug])[0] || '') : (titleOfPlanMap.get(refValues(fdi[sch.planSlug])[0] || '') || '');
    let row = homeRowOf(it, sch, { title, publisher: pubOf.get(title) || '' });     // v1.2.0
    if (!row.title_admin_id) rep.rowsWithoutTitle++;
    else if (!row.publisher_id) rep.rowsWithoutPublisher++;
    const before = have.get(it.id) || null;
    if (before && before.id !== it.id) row = { ...row, id: before.id, fields: { ...row.fields, [sch.h.selfIdField]: before.id } };   // v1.3.0
    const s = storeHomeStmts(db, table, row, before, tag, 'follow', now);
    if (!before) rep.added++; else if (s.changed) rep.changed++; else rep.unchanged++;
    stmts.push(...s.stmts);
  }
  if (notInWebflowYet) rep.notes.push(notInWebflowYet + ' row(s) made on "d1" are not in Webflow yet; they were kept. Send the outbox (POST /admin/outbox/drain) before relying on "webflow".');
  if (total != null && seen.size >= total) {
    for (const [id, before] of have) if (!seen.has(id) && before.wf_id !== null) { stmts.push(...homeDeleteStmts(db, table, before, tag, 'deleted-in-webflow', now)); rep.removed++; }
  } else rep.notes.push('The list changed while it was read (' + seen.size + ' of ' + total + '), so nothing was removed this time.');
  for (const part of chunk(stmts, 100)) await db.batch(part);
  rep.d1Rows = (await db.prepare('SELECT COUNT(*) AS n FROM ' + table).first()).n;
  rep.matches = total == null ? null : rep.d1Rows === total;
  rep.meta = pacer.meta();
  return rep;
}

// A row as pages see it: real columns named plainly, every field by slug, and each Option field's name.
function shapeHome(r, labels) {
  const names = {};
  for (const [slug, map] of Object.entries(labels || {})) { const v = r.fields[slug]; if (v != null && map[v]) names[slug] = map[v]; }
  const out = { id: r.id, version: r.version, titleAdminId: r.title_admin_id, publisherId: r.publisher_id,
    removed: !!r.is_archived, draft: !!r.is_draft, plans: r.plans, fields: r.fields, labels: names, updatedAt: r.updated_at, updatedBy: r.updated_by };
  if (r.print_issue !== undefined) out.printIssue = r.print_issue;                        // allocations
  if (r.page !== undefined) out.page = r.page;
  if (r.plan_id !== undefined) { out.planId = r.plan_id; out.position = r.position; out.blockType = r.block_type; }   // v1.2.0 nl_blocks
  return out;
}

async function labelsOf(db, table) {
  const f = await db.prepare('SELECT v_json FROM site_facts WHERE k=?').bind('schema:' + table).first();
  return f ? (JSON.parse(f.v_json).labels || {}) : {};
}

// GET /<table>?taId= — this title's rows with versions. D1 only.
async function homeListRoute(request, env, url, table) {
  const gate = await permit(env, request, table + '.read', null);
  if (!gate.ok) { const e = httpErr(gate.status, gate.why); throw e; }
  const taId = url.searchParams.get('taId') || '';
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  const db = needDb(env);
  const binds = [taId];
  let where = 'WHERE t.title_admin_id=?';
  const pi = url.searchParams.get('printIssue');
  if (table === 'allocations' && pi) { where += ' AND t.print_issue=?'; binds.push(pi); }
  const planId = url.searchParams.get('planId') || '';                                   // v1.2.0 nl_blocks
  if (table === 'nl_blocks') {
    if (planId && !ID24.test(planId)) throw httpErr(400, 'planId must be a PUBLICATION PLANS id.');
    if (planId) { where += ' AND t.plan_id=?'; binds.push(planId); }
  }
  if (url.searchParams.get('archived') !== '1') where += ' AND t.is_archived=0';
  const rows = await readHomeRows(db, table, where + ' ORDER BY ' + HOME_COLS[table].order, binds);
  const labels = await labelsOf(db, table);
  return { ok: true, table, taId, planId: planId || undefined, count: rows.length, rows: rows.map(r => shapeHome(r, labels)), meta: { version: VERSION, source: 'd1' } };
}

// A value for one field, checked against its type. Returns { v } or { err }.
function fieldValue(slug, f, raw) {
  const t = f.type;
  if (t === 'Option') {
    if (raw === '' || raw == null) return { v: null };
    const s = String(raw), norm = x => String(x).trim().toLowerCase().replace(/[\s_]+/g, '-');
    const hit = (f.options || []).find(o => o.id === s || norm(o.name) === norm(s));
    return hit ? { v: hit.id } : { err: slug + ': "' + s + '" is not one of its options (' + (f.options || []).map(o => o.name).join(', ') + ')' };
  }
  if (t === 'Reference') {
    if (raw === '' || raw == null) return { v: null };
    return ID24.test(String(raw)) ? { v: String(raw) } : { err: slug + ': not an item id' };
  }
  if (t === 'MultiReference') {
    if (raw == null || raw === '') return { v: [] };
    if (!Array.isArray(raw) || raw.some(x => !ID24.test(String(x)))) return { err: slug + ': must be a list of item ids' };
    return { v: [...new Set(raw.map(String))] };
  }
  if (t === 'Number') {
    if (raw === '' || raw == null) return { v: null };
    const n = Number(raw); return Number.isFinite(n) ? { v: n } : { err: slug + ': not a number' };
  }
  if (t === 'Switch') return typeof raw === 'boolean' ? { v: raw } : (raw === 'true' || raw === 'false' ? { v: raw === 'true' } : { err: slug + ': must be true or false' });
  if (t === 'Image' || t === 'File') {
    if (raw === '' || raw == null) return { v: null };
    if (typeof raw === 'string') return { v: { url: raw } };
    return raw && typeof raw === 'object' && raw.url ? { v: raw } : { err: slug + ': must be a URL' };
  }
  if (raw == null) return { v: null };
  if (typeof raw === 'object') return { err: slug + ': must be text' };
  return { v: String(raw) };
}

// One op's fields, checked. Plans must belong to the title. The self id is the Worker's; the title is taId.
// v1.2.0 · lockPlan (nl_blocks update): the row's plan may not change. A single plan Reference must be a plan of taId.
async function checkFields(db, cfg, sch, taId, fields, planOk, lockPlan) {
  const out = {}, errs = [];
  if (fields == null) return { fd: out, errs };
  if (typeof fields !== 'object' || Array.isArray(fields)) return { fd: out, errs: ['fields must be an object of slug: value'] };
  for (const [slug, raw] of Object.entries(fields)) {
    const f = sch.fields[slug];
    if (!f) { errs.push(slug + ': ' + sch.table + ' has no such field'); continue; }
    if (slug === sch.h.selfIdField) { errs.push(slug + ': written by the Worker, not by a page'); continue; }
    if (sch.titleSlug && slug === sch.titleSlug) { if (raw !== taId) errs.push(slug + ': must be this title (' + taId + ')'); continue; }
    const r = fieldValue(slug, f, raw);
    if (r.err) { errs.push(r.err); continue; }
    if (sch.planSlug && slug === sch.planSlug) {
      if (lockPlan) { if (r.v !== lockPlan) errs.push(slug + ': the plan of a row cannot be changed'); continue; }
      if (!r.v) { errs.push(slug + ': a plan is required'); continue; }
      if (!(await planOk(r.v))) { errs.push(slug + ': not a plan of this title: ' + r.v); continue; }
    }
    if (slug === sch.plansSlug) {
      const bad = [];
      for (const pid of r.v) if (!(await planOk(pid))) bad.push(pid);
      if (bad.length) { errs.push(slug + ': not a plan of this title: ' + bad.join(', ')); continue; }
    }
    out[slug] = r.v;
  }
  return { fd: out, errs };
}

// POST /<table>/batch. Every op is checked before anything is written.
//   "webflow" (v1.1.0 to v1.2.x): ops go to Webflow in order; the first Webflow refusal stops the rest (named "not sent").
//     Written items are published together, then stored in D1. v1.3.0: every Webflow call uses the row's wf_id.
//   "d1" (v1.3.0): checked against D1 only, then the whole batch is one D1 transaction with its outbox lines; the trailing
//     copy goes to Webflow after the reply (drainOutbox through ctx.waitUntil).
async function homeBatchRoute(request, env, ctx, table, inner) {   // v1.7.7: inner = { body, who, skipRelease } (unhook-ad)
  const body = inner ? inner.body : await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'The body must be JSON.' } };
  const taId = String(body.taId || '');
  const ops = Array.isArray(body.ops) ? body.ops : null;
  if (!ID24.test(taId)) return { status: 400, body: { ok: false, error: 'taId (a TITLES-ADMIN id) is required.' } };
  if (!ops || !ops.length) return { status: 400, body: { ok: false, error: 'ops must be a list with at least one op.' } };
  if (ops.length > BATCH_MAX) return { status: 400, body: { ok: false, error: 'At most ' + BATCH_MAX + ' ops in one batch; this one has ' + ops.length + '.' } };

  const id = inner ? { ok: true, who: inner.who } : await identify(env, request);
  if (!id.ok) return { status: id.status, body: { ok: false, error: id.why } };
  const who = id.who, by = who.email || who.memberId;
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const h = homeCfg(cfg, table);
  const hc = HOME_COLS[table];
  const d1first = savePathOf(cfg, table) === 'd1';                                     // v1.3.0
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: ops.length * 4 + 10 });
  const sch = await homeSchema(pacer, cfg, table, !d1first);                           // v1.3.0: "d1" uses the 2-minute memo
  const cid = sch.collectionId;

  const pub = await publisherOfTitle(db, cfg, taId);
  if (!pub) return { status: 400, body: { ok: false, error: 'taId is not a TITLES-ADMIN item with a publisher in the copy. Nothing was sent.' } };
  const planMemo = new Map();
  const planOk = async (pid) => {
    if (!planMemo.has(pid)) {
      const r = await db.prepare('SELECT title_admin_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(cfg.s.tenancy.plans, pid).first();
      planMemo.set(pid, !!r && r.title_admin_id === taId);
    }
    return planMemo.get(pid);
  };

  // 1 · CHECK EVERY OP. Nothing is written unless all pass.
  const results = ops.map((o, i) => ({ i, op: o && o.op, ok: false, id: (o && o.id) || null, sent: false }));
  const plan = [];
  const seenIds = new Set();
  for (let i = 0; i < ops.length; i++) {
    const o = ops[i] || {}, res = results[i], errs = [];
    if (!hc.ops.includes(o.op)) { res.error = 'op must be ' + hc.ops.join(', '); continue; }
    if (!allowed(who, table + '.' + o.op, null)) { res.error = 'This login may not do that (' + table + '.' + o.op + ').'; continue; }
    if (o.op === 'create') {
      const def = await checkFields(db, cfg, sch, taId, h.createDefaults || {}, planOk);
      if (def.errs.length) { res.error = 'contentHome.home.' + table + '.createDefaults: ' + def.errs.join('; '); continue; }
      const c = await checkFields(db, cfg, sch, taId, o.fields, planOk);
      if (c.errs.length) { res.error = c.errs.join('; '); continue; }
      const fd = { ...def.fd, ...c.fd };
      if (sch.titleSlug) fd[sch.titleSlug] = taId;
      if (sch.planSlug && !fd[sch.planSlug]) errs.push(sch.planSlug + ' is required (the plan this row belongs to)');   // v1.2.0
      for (const [slug, f] of Object.entries(sch.fields))
        if (f.required && f.editable && slug !== 'slug' && slug !== sch.h.selfIdField && (fd[slug] == null || fd[slug] === '')) errs.push(slug + ' is required');
      if (errs.length) { res.error = errs.join('; '); continue; }
      plan.push({ i, op: 'create', fd, planId: sch.planSlug ? fd[sch.planSlug] : null });
      continue;
    }
    if (!ID24.test(String(o.id || ''))) { res.error = 'id is required'; continue; }
    if (seenIds.has(o.id)) { res.error = 'this row is named twice in one batch'; continue; }
    seenIds.add(o.id);
    if (!Number.isInteger(o.version)) { res.error = 'version is required (the version this page read)'; continue; }
    let before = (await readHomeRows(db, table, 'WHERE t.id=?', [o.id]))[0] || null;
    if (!before) { res.error = 'not in ' + table + ' (reload the page)'; continue; }
    if (before.title_admin_id !== taId) { res.error = 'this row belongs to another title'; continue; }
    if (before.version !== o.version) { res.error = 'changed since this page read it (now version ' + before.version + '); reload it'; res.stale = true; res.row = shapeHome(before, await labelsOf(db, table)); continue; }
    if (!d1first) {
      // "webflow": Webflow is the master, so re-read it; a change made through Make or the Webflow editor is caught here.
      const wfId = before.wf_id || null;                                                 // v1.3.0
      if (!wfId) { res.error = 'this row is not in Webflow yet (made while ' + table + ' was on "d1"); send the outbox, then try again'; continue; }
      const wf = await pacer.call('/collections/' + cid + '/items/' + wfId);
      if (wf.status === 404) {
        await db.batch(homeDeleteStmts(db, table, before, 'check · ' + by, 'deleted-in-webflow', iso()));
        res.error = 'no longer in Webflow; it was removed from D1 too'; res.stale = true; continue;
      }
      const fresh = homeRowOf(wf.data, sch, await tenancyOfItem(db, cfg, sch, wf.data));   // v1.2.0
      const freshFields = before.id !== wfId ? { ...fresh.fields, [sch.h.selfIdField]: before.id } : fresh.fields;   // v1.3.0
      if (contentKey(freshFields, fresh.is_draft, fresh.is_archived) !== contentKey(before.fields, before.is_draft, before.is_archived)) {
        const s = await storeHomeItem(db, cfg, sch, wf.data, 'check · ' + by, 'follow');   // v1.1.1: conditional store
        res.error = 'changed in Webflow since this page read it (now version ' + s.row.version + '); reload it'; res.stale = true;
        res.row = shapeHome(s.row, await labelsOf(db, table)); continue;
      }
    }
    if (before.is_archived && o.op !== 'delete') { res.error = 'this row is removed (archived), so it cannot be changed'; continue; }
    if (o.op === 'remove') { plan.push({ i, op: 'remove', id: o.id, before }); continue; }
    if (o.op === 'delete') { plan.push({ i, op: 'delete', id: o.id, before, planId: before.plan_id || null }); continue; }   // v1.2.0: true delete
    const c = await checkFields(db, cfg, sch, taId, o.fields, planOk, sch.planSlug ? (before.plan_id || null) : null);
    if (c.errs.length) { res.error = c.errs.join('; '); continue; }
    if (!Object.keys(c.fd).length) { res.error = 'no fields to change'; continue; }
    plan.push({ i, op: 'update', id: o.id, fd: c.fd, before, planId: before.plan_id || null });
  }
  if (results.some(r => r.error)) {
    return { status: 409, body: { ok: false, taId, error: 'Nothing was sent: ' + results.filter(r => r.error).length + ' of ' + ops.length + ' ops failed their check.',
      results, meta: { version: VERSION, savePath: d1first ? 'd1' : 'webflow', ...pacer.meta() } } };
  }

  // 1b · THE RELEASE LOCK (v1.2.0, nl_blocks): each plan the batch touches is checked with ix-issue-data before anything is sent.
  let releaseMeta = null;
  if (table === 'nl_blocks' && !(inner && inner.skipRelease)) {           // v1.7.7: not for unhook-ad (ruled 12 Dec)
    const gate = await releaseGateForPlan(env, cfg, sch, plan);
    releaseMeta = gate.meta;
    if (!gate.ok) {
      results.forEach(r => { r.error = gate.error; if (gate.released) r.released = true; if (gate.hold) r.hold = true; if (gate.issueSent) r.issueSent = true; });   // v1.2.1 issueSent
      return { status: gate.status || 409, body: { ok: false, taId, error: gate.error, released: !!gate.released, hold: !!gate.hold, issueSent: !!gate.issueSent, results,
        meta: { version: VERSION, releaseCheck: releaseMeta, ...pacer.meta() } } };
    }
  }

  if (d1first) return commitBatchD1(env, ctx, db, cfg, sch, table, taId, pub, plan, results, by, releaseMeta, pacer);   // v1.3.0

  // 2 · SEND, in order. The first Webflow refusal stops the rest. (v1.3.0: Webflow calls use wf_id.)
  const written = [];
  let stopped = null;
  for (const p of plan) {
    const res = results[p.i];
    const wfId = p.before ? (p.before.wf_id || p.id) : null;
    if (stopped) { res.error = 'not sent: an earlier op failed (' + stopped + ')'; continue; }
    try {
      if (p.op === 'create') {
        res.sent = true;
        const c = await pacer.call('/collections/' + cid + '/items', { method: 'POST', body: { isDraft: false, isArchived: false, fieldData: p.fd } });
        const newId = c.data && c.data.id;
        if (!newId) throw httpErr(502, 'Webflow created nothing (no id came back).');
        res.id = newId;
        const s = await pacer.call('/collections/' + cid + '/items/' + newId, { method: 'PATCH', body: { fieldData: { [sch.h.selfIdField]: newId } } });
        written.push({ p, item: s.data && s.data.id ? s.data : c.data, publish: true });
      } else if (p.op === 'update') {
        res.sent = true;
        const u = await pacer.call('/collections/' + cid + '/items/' + wfId, { method: 'PATCH', body: { fieldData: p.fd } });
        written.push({ p, item: u.data, publish: true });
      } else if (p.op === 'delete') {                                                   // v1.2.0 · true delete: live, then staged (HC-P-CH4-2)
        res.sent = true;
        await deleteItemBoth(pacer, cid, wfId);
        written.push({ p, item: { id: p.id }, publish: false, deleted: true });
      } else {
        res.sent = true;
        const u = await pacer.call('/collections/' + cid + '/items/' + wfId, { method: 'PATCH', body: { isArchived: true } });
        let offLive = true;
        try { await pacer.call('/collections/' + cid + '/items/' + wfId + '/live', { method: 'DELETE' }); }
        catch (e) { offLive = false; res.note = 'Archived, but Webflow did not take it off the live site: ' + e.message; }
        written.push({ p, item: u.data, publish: false, offLive });
      }
    } catch (e) {
      res.error = (e && e.unsure) ? 'Webflow gave no clear answer; this op may or may not have landed. Reload before trying again. (' + e.message + ')' : e.message;
      stopped = 'op ' + p.i;
    }
  }

  // 3 · PUBLISH what was created or changed, in one call.
  const toPublish = written.filter(w => w.publish && w.item && w.item.id).map(w => w.item.id);
  let published = { asked: toPublish.length, done: 0, error: null };
  if (toPublish.length) {
    try {
      const r = await publishItems(pacer, cid, toPublish);
      const ids = (r.data && r.data.publishedItemIds) || [];
      published.done = ids.length;
      const errs = (r.data && r.data.errors) || [];
      if (errs.length) published.error = JSON.stringify(errs).slice(0, 300);
      written.forEach(w => { if (w.publish && w.item && w.item.id && !ids.includes(w.item.id)) w.unpublished = true; });
    } catch (e) {
      published.error = e.message;
      written.forEach(w => { if (w.publish) w.unpublished = true; });
    }
  }

  // 4 · STORE what Webflow answered, and answer with the rows as stored (v1.3.0: results[].id is the D1 id).
  const labelsFresh = labelsOfSchema(sch);
  await db.batch([schemaFactStmt(db, sch)]);
  for (const w of written) {
    const res = results[w.p.i];
    if (!w.item || !w.item.id) { res.error = 'Webflow answered without the item'; continue; }
    if (w.deleted) {                                                                     // v1.2.0: the row is gone; change_log keeps it
      const before = (await readHomeRows(db, table, 'WHERE t.id=?', [w.p.id]))[0] || w.p.before;
      if (before) await db.batch(homeDeleteStmts(db, table, before, by, 'delete', iso()));
      res.ok = true; res.deleted = true; res.id = w.p.id;
      continue;
    }
    const s = await storeHomeItem(db, cfg, sch, w.item, by, w.p.op);
    res.row = shapeHome(s.row, labelsFresh);
    res.id = s.row.id;
    if (w.unpublished) res.error = 'saved in Webflow but not published' + (published.error ? ' (' + published.error + ')' : '');
    else if (w.p.op === 'remove' && !w.offLive) res.error = res.note;
    else res.ok = true;
  }
  const allOk = results.every(r => r.ok);
  return { status: allOk ? 200 : 207, body: { ok: allOk, taId, results, published,
    meta: { version: VERSION, by, source: 'webflow, then d1', savePath: 'webflow', ...(releaseMeta ? { releaseCheck: releaseMeta } : {}), ...pacer.meta() } } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// D1 FIRST (v1.3.0) — one transaction per save, an outbox line per changed row, the trailing copy after the reply.
// ─────────────────────────────────────────────────────────────────────────────────────────
function labelsOfSchema(sch) {
  const labels = {};
  for (const [slug, f] of Object.entries(sch.fields)) if (f.options) labels[slug] = Object.fromEntries(f.options.map(o => [o.id, o.name]));
  return labels;
}

// A new row id: 24 hex characters, the shape Webflow's ids have (8 hex of seconds, then 16 random). HC-P-CH16-4.
function newRowId() {
  const t = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0').slice(-8);
  const b = new Uint8Array(8); crypto.getRandomValues(b);
  return t + [...b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// The whole transaction rolls back when this row is no longer at that version (HC-P-CH16-6).
function guardStmt(db, table, id, version) {
  return db.prepare('INSERT INTO save_guard (ok) SELECT 0 WHERE NOT EXISTS (SELECT 1 FROM ' + table + ' WHERE id=? AND version=?)').bind(id, version);
}
function outboxStmt(db, table, rowId, wfId, now) {
  return db.prepare('INSERT INTO wf_outbox (table_name,row_id,wf_id,queued_at) VALUES (?,?,?,?)').bind(table, rowId, wfId || null, now);
}
function isGuardTrip(e) { return /CHECK constraint failed/i.test(String((e && e.message) || e)); }

// A D1 row built from fields, the same way a Webflow item becomes a row (homeRowOf), without a Webflow id.
function d1Row(sch, id, fields, ten, flags, createdAt) {
  const row = homeRowOf({ id, fieldData: fields, isDraft: !!(flags && flags.draft), isArchived: !!(flags && flags.archived), createdOn: createdAt || iso(), lastUpdated: null }, sch, ten);
  row.wf_id = null; row.wf_updated = (flags && flags.wfUpdated) || null;
  return row;
}

// The fields of a new D1-made row: its slug and self-id are its own id (HC-P-CH16-5).
function newRowFields(sch, id, fd) {
  const out = { ...fd, [sch.h.selfIdField]: id };
  out.slug = id;
  return out;
}

async function commitBatchD1(env, ctx, db, cfg, sch, table, taId, pub, plan, results, by, releaseMeta, pacer) {
  const now = iso();
  const labels = labelsOfSchema(sch);
  const guards = [], writes = [], done = [];
  for (const p of plan) if (p.op !== 'create') guards.push(guardStmt(db, table, p.id, p.before.version));
  for (const p of plan) {
    if (p.op === 'create') {
      const id = newRowId();
      const row = d1Row(sch, id, newRowFields(sch, id, p.fd), { title: taId, publisher: pub }, null, now);
      const s = storeHomeStmts(db, table, row, null, by, 'create', now);
      writes.push(...s.stmts, outboxStmt(db, table, id, null, now));
      done.push({ p, row: s.row });
    } else if (p.op === 'delete') {
      writes.push(...homeDeleteStmts(db, table, p.before, by, 'delete', now), outboxStmt(db, table, p.id, p.before.wf_id || null, now));
      done.push({ p, deleted: true });
    } else {
      const b = p.before;
      const fields = p.op === 'update' ? { ...b.fields, ...p.fd } : b.fields;
      const row = d1Row(sch, b.id, fields, { title: b.title_admin_id, publisher: b.publisher_id },
        { draft: b.is_draft, archived: p.op === 'remove' ? true : b.is_archived, wfUpdated: b.wf_updated }, b.created_at);
      row.wf_id = b.wf_id || null;
      const s = storeHomeStmts(db, table, row, b, by, p.op, now);
      if (s.changed) writes.push(...s.stmts, outboxStmt(db, table, b.id, b.wf_id || null, now));
      done.push({ p, row: s.row });
    }
  }
  try {
    await db.batch([schemaFactStmt(db, sch), ...guards, ...writes]);
  } catch (e) {
    if (!isGuardTrip(e)) throw e;
    // A row moved between the check and the write. Nothing was written; name the rows that moved.
    for (const p of plan) {
      const res = results[p.i];
      if (p.op === 'create') { res.error = 'not written: another row in this save changed meanwhile'; continue; }
      const now2 = (await readHomeRows(db, table, 'WHERE t.id=?', [p.id]))[0] || null;
      if (!now2) { res.error = 'deleted since this page read it; reload it'; res.stale = true; continue; }
      if (now2.version !== p.before.version) { res.error = 'changed since this page read it (now version ' + now2.version + '); reload it'; res.stale = true; res.row = shapeHome(now2, labels); continue; }
      res.error = 'not written: another row in this save changed meanwhile';
    }
    return { status: 409, body: { ok: false, taId, error: 'Nothing was saved: a row changed while this save was being checked. Reload and try again.', results,
      meta: { version: VERSION, by, savePath: 'd1', ...(releaseMeta ? { releaseCheck: releaseMeta } : {}), ...pacer.meta() } } };
  }
  for (const d of done) {
    const res = results[d.p.i];
    res.sent = true; res.ok = true;
    if (d.deleted) { res.deleted = true; res.id = d.p.id; continue; }
    res.id = d.row.id; res.row = shapeHome(d.row, labels);
  }
  const n = done.filter(d => !d.deleted).length;
  queueDrain(env, ctx, cfg, 'save · ' + by);
  return { status: 200, body: { ok: true, taId, results, published: { asked: n, done: n, error: null, trailing: 'queued' },
    meta: { version: VERSION, by, source: 'd1, then webflow (trailing copy)', savePath: 'd1', ...(releaseMeta ? { releaseCheck: releaseMeta } : {}), ...pacer.meta() } } };
}

// Send the outbox after the reply. Never throws into the save.
function queueDrain(env, ctx, cfg, by) {
  const p = drainOutbox(env, cfg, { by, budgetMs: cfg.s.outbox.saveBudgetMs }).catch(e => console.log('ix-content outbox: ' + ((e && e.message) || e)));
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(p);
}

// ── What Webflow should hold for a D1 row ──
// Only editable fields the schema knows. The self-id is the Webflow id. A link to a home table is written as that row's
// Webflow id (wfMap: D1 id → Webflow id). Pictures are sent as url (and alt). Returns { fd, waits[] }.
async function homeWfMap(db) {
  const m = new Map();
  for (const t of HOME_TABLES) {
    const r = await db.prepare('SELECT id,wf_id FROM ' + t).all();
    (r.results || []).forEach(x => m.set(x.id, x.wf_id || null));
  }
  return m;
}
function homeCollectionIds(cfg) { return new Set(HOME_TABLES.map(t => cfg.home[t] && cfg.home[t].collectionId).filter(Boolean)); }
function picOut(v) {
  if (!v || typeof v !== 'object' || !v.url) return null;
  return v.alt ? { url: v.url, alt: v.alt } : { url: v.url };
}
function wfFields(cfg, sch, row, wfId, wfMap) {
  const homeCols = homeCollectionIds(cfg);
  const fd = {}, waits = [];
  const tr = (x) => { if (!wfMap.has(x)) return x; const w = wfMap.get(x); if (!w) waits.push(x); return w || null; };
  for (const [slug, v] of Object.entries(row.fields || {})) {
    const f = sch.fields[slug];
    if (!f || !f.editable) continue;
    if (slug === sch.h.selfIdField) { if (sch.table === SELF_ID_IS_D1) fd[slug] = row.id; else if (wfId) fd[slug] = wfId; continue; }   // v1.7.10
    if (f.type === 'Image' || f.type === 'File') { fd[slug] = picOut(v); continue; }
    if (f.type === 'MultiImage') { fd[slug] = Array.isArray(v) ? v.map(picOut).filter(Boolean) : []; continue; }
    if (f.ref && homeCols.has(f.ref)) {
      if (f.type === 'Reference') fd[slug] = v ? tr(v) : null;
      else if (f.type === 'MultiReference') fd[slug] = (Array.isArray(v) ? v : []).map(tr).filter(Boolean);
      continue;
    }
    fd[slug] = v === undefined ? null : v;
  }
  return { fd, waits };
}

// Which fields differ between what Webflow should hold and what it holds. Empty, null, false and [] count as the same;
// pictures compare by url. The slug is left out (Webflow may own it on old rows).
function isBlank(v) { return v == null || v === '' || v === false || (Array.isArray(v) && !v.length); }
function sameVal(a, b) {
  if (isBlank(a) && isBlank(b)) return true;
  if (a && typeof a === 'object' && !Array.isArray(a) && a.url !== undefined) return !!b && typeof b === 'object' && b.url === a.url;
  if (Array.isArray(a) && a.length && a[0] && typeof a[0] === 'object' && a[0].url !== undefined)
    return Array.isArray(b) && b.length === a.length && a.every((x, i) => b[i] && b[i].url === x.url);
  if (typeof a === 'number' || typeof b === 'number') return Number(a) === Number(b);
  const DAY = /^\d{4}-\d{2}-\d{2}(T[\d:.]+Z?)?$/;                                 // a date sent as a day comes back as a timestamp
  if (typeof a === 'string' && typeof b === 'string' && DAY.test(a) && DAY.test(b)) return Date.parse(a) === Date.parse(b);
  return canon(a) === canon(b);
}
function wfDiff(expected, archived, item) {
  const fd = (item && item.fieldData) || {}, keys = [];
  for (const [k, v] of Object.entries(expected)) { if (k === 'slug') continue; if (!sameVal(v, fd[k])) keys.push(k); }
  if (!!archived !== !!(item && item.isArchived)) keys.push('(archived)');
  return keys;
}

// ── The drain ──
// One at a time: a lease in site_facts (HC-P-CH16-7). Returns false when another drain holds it.
async function takeLease(db, ms) {
  const now = iso(), until = new Date(Date.now() + ms).toISOString(), tag = Math.random().toString(36).slice(2, 10);
  const r = await db.prepare("INSERT INTO site_facts (k,v_json,at) VALUES ('outbox:lock',?,?) ON CONFLICT(k) DO UPDATE SET v_json=excluded.v_json,at=excluded.at WHERE site_facts.at<?")
    .bind(JSON.stringify({ tag }), until, now).run();
  return (r.meta && r.meta.changes) ? tag : null;
}
async function dropLease(db, tag) {
  await db.prepare("UPDATE site_facts SET at=? WHERE k='outbox:lock' AND v_json=?").bind('1970-01-01T00:00:00.000Z', JSON.stringify({ tag })).run();
}

// Send waiting outbox lines to Webflow, oldest first; several lines for one row are one send (the row as D1 holds it now).
async function drainOutbox(env, cfg, opts) {
  const db = needDb(env);
  const o = cfg.s.outbox;
  const budgetMs = (opts && opts.budgetMs) || o.saveBudgetMs;
  const deadline = Date.now() + budgetMs;
  const rep = { ok: true, by: (opts && opts.by) || null, at: iso(), rows: 0, created: 0, updated: 0, removed: 0, deleted: 0, adopted: 0, failed: 0,
    waiting: null, published: {}, errors: [], busy: false };
  const tag = await takeLease(db, budgetMs + 15000);
  if (!tag) { rep.busy = true; rep.note = 'Another drain is running.'; return rep; }
  try {
    const lines = (await db.prepare('SELECT * FROM wf_outbox WHERE done_at IS NULL ORDER BY seq LIMIT ?').bind(o.perDrain * 4).all()).results || [];
    const groups = new Map();
    for (const l of lines) { const k = l.table_name + ':' + l.row_id; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(l); }
    if (groups.size) {
      const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: Math.min(groups.size, o.perDrain) * 4 + 12 });
      const schemas = {};
      const wfMap = await homeWfMap(db);
      const pub = {};
      let n = 0;
      for (const [, ls] of groups) {
        if (n >= o.perDrain || Date.now() > deadline - 3000 || pacer.budgetLeft() < 6) break;
        n++;
        const table = ls[0].table_name, rowId = ls[0].row_id, seqs = ls.map(l => l.seq);
        const mark = async (err) => {
          if (err) await db.prepare('UPDATE wf_outbox SET tries=tries+1,last_try_at=?,last_error=? WHERE seq IN (' + seqs.map(() => '?').join(',') + ')').bind(iso(), String(err).slice(0, 300), ...seqs).run();
          else await db.prepare('UPDATE wf_outbox SET done_at=?,last_try_at=? WHERE seq IN (' + seqs.map(() => '?').join(',') + ')').bind(iso(), iso(), ...seqs).run();
        };
        try {
          if (!HOME_TABLES.includes(table) || !cfg.home[table]) { await mark(null); continue; }
          const sch = schemas[table] || (schemas[table] = await homeSchema(pacer, cfg, table, false));
          const cid = sch.collectionId;
          const row = (await readHomeRows(db, table, 'WHERE t.id=?', [rowId]))[0] || null;
          rep.rows++;
          if (!row) {                                                                    // deleted in D1: delete the Webflow copy
            const wfId = (ls.map(l => l.wf_id).filter(Boolean).pop()) || wfMap.get(rowId) || null;
            if (wfId) await deleteItemBoth(pacer, cid, wfId);
            rep.deleted++; await mark(null); continue;
          }
          let wfId = row.wf_id || null;
          const tried = ls.some(l => l.tries > 0);
          if (!wfId && tried) {                                                          // a create that may have landed: find it by slug
            const f = await pacer.call('/collections/' + cid + '/items?slug=' + encodeURIComponent(String((row.fields || {}).slug || row.id)));
            const hit = ((f.data && f.data.items) || []).find(it => String((it.fieldData || {}).slug || '') === String((row.fields || {}).slug || row.id));
            if (hit) { wfId = hit.id; rep.adopted++; }
          }
          let item = null;
          if (wfId) {
            const { fd, waits } = wfFields(cfg, sch, row, wfId, wfMap);
            if (waits.length) throw new Error('waits for ' + waits.join(', ') + ' to reach Webflow first');
            const u = await pacer.call('/collections/' + cid + '/items/' + wfId, { method: 'PATCH', body: { isArchived: !!row.is_archived, isDraft: false, fieldData: fd } });
            if (u.status === 404) wfId = null; else { item = u.data; rep.updated++; }
          }
          if (!wfId) {
            const { fd, waits } = wfFields(cfg, sch, row, null, wfMap);
            if (waits.length) throw new Error('waits for ' + waits.join(', ') + ' to reach Webflow first');
            if (!fd.slug) fd.slug = String((row.fields || {}).slug || row.id);
            const c = await pacer.call('/collections/' + cid + '/items', { method: 'POST', body: { isArchived: !!row.is_archived, isDraft: false, fieldData: fd } });
            wfId = c.data && c.data.id;
            if (!wfId) throw new Error('Webflow created nothing (no id came back)');
            const kept = await db.prepare('UPDATE ' + table + ' SET wf_id=? WHERE id=?').bind(wfId, row.id).run();   // at once: a retry never makes it twice
            if (!(kept.meta && kept.meta.changes)) {                                   // v1.3.2: the row was deleted meanwhile
              await deleteItemBoth(pacer, cid, wfId);
              rep.takenBack = (rep.takenBack || 0) + 1;
              await mark(null); continue;
            }
            wfMap.set(row.id, wfId);
            const selfId = table === SELF_ID_IS_D1 ? row.id : wfId;                       // v1.7.10
            const s = await pacer.call('/collections/' + cid + '/items/' + wfId, { method: 'PATCH', body: { fieldData: { [sch.h.selfIdField]: selfId } } });
            item = s.data && s.data.id ? s.data : c.data;
            rep.created++;
          }
          await db.prepare('UPDATE ' + table + ' SET wf_id=?,wf_updated=? WHERE id=?').bind(wfId, nn(item && item.lastUpdated), row.id).run();
          if (row.is_archived) {
            try { await pacer.call('/collections/' + cid + '/items/' + wfId + '/live', { method: 'DELETE' }); } catch (e) { if (e && (e.unsure || e.busy)) throw e; }
            rep.removed++;
          } else (pub[cid] || (pub[cid] = [])).push(wfId);
          await mark(null);
        } catch (e) {
          rep.failed++;
          rep.errors.push(table + ' ' + rowId + ': ' + ((e && e.message) || e));
          await mark((e && e.message) || String(e));
          if (e && e.budget) break;
        }
      }
      for (const [cid, ids] of Object.entries(pub)) {
        for (const part of chunk(ids, 100)) {
          try {
            const r = await publishItems(pacer, cid, part);
            rep.published[cid] = (rep.published[cid] || 0) + (((r.data && r.data.publishedItemIds) || []).length);
          } catch (e) { rep.errors.push('publish ' + cid + ': ' + e.message); }
        }
      }
      rep.meta = pacer.meta();
    }
    const w = await db.prepare('SELECT COUNT(*) AS n, MIN(queued_at) AS oldest FROM wf_outbox WHERE done_at IS NULL').first();
    rep.waiting = w ? w.n : null; rep.oldest = w ? w.oldest : null;
    rep.ok = !rep.failed && !rep.errors.length;
    await db.prepare('INSERT OR REPLACE INTO site_facts (k,v_json,at) VALUES (?,?,?)').bind('outbox:last', JSON.stringify(rep), rep.at).run();
    await db.prepare('DELETE FROM wf_outbox WHERE done_at IS NOT NULL AND done_at<?').bind(new Date(Date.now() - cfg.s.webhooks.logDays * 86400e3).toISOString()).run();
    return rep;
  } finally {
    await dropLease(db, tag).catch(() => {});
  }
}

// ── "d1": a Webflow hint for a home item is watched, never stored ──
// Our own copies (an outbox line for the row still waiting or done within echoMs) are "echo". Otherwise Webflow is
// compared with D1: a difference is "outside" and the row is queued to be copied again (D1 wins).
async function watchHomeOne(env, db, pacer, cfg, table, iid, trigger, log, fromPending) {
  const h = cfg.home[table], cid = h.collectionId, now = iso();
  const L = log || (async () => {});
  const recent = new Date(Date.now() - cfg.s.outbox.echoMs).toISOString();
  try {
    const row = (await readHomeRows(db, table, 'WHERE t.wf_id=? OR t.id=? ORDER BY (t.wf_id=?) DESC LIMIT 1', [iid, iid, iid]))[0] || null;
    const echo = await db.prepare('SELECT 1 AS y FROM wf_outbox WHERE table_name=? AND (row_id=? OR wf_id=?) AND (done_at IS NULL OR done_at>?) LIMIT 1')
      .bind(table, row ? row.id : iid, iid, recent).first();
    if (echo) { await db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid).run(); await L(cid, iid, 'echo', table + ': ix-content\'s own copy'); return 'echo'; }
    const sch = await homeSchema(pacer, cfg, table, false);
    const r = await pacer.call('/collections/' + cid + '/items/' + iid);
    await db.prepare('DELETE FROM pending_items WHERE collection_id=? AND item_id=?').bind(cid, iid).run();
    if (r.status === 404) {
      if (row) { await db.batch([outboxStmt(db, table, row.id, row.wf_id, now)]); await L(cid, iid, 'outside', table + ': deleted in Webflow outside ix-content; queued to be copied again (D1 wins)'); return 'outside'; }
      await L(cid, iid, 'gone', table + ': not in Webflow and not in D1'); return 'gone';
    }
    const item = r.data && r.data.id ? r.data : null;
    if (!item) { await L(cid, iid, 'error', 'Webflow answered without an item'); return 'error'; }
    if (!row) { await L(cid, iid, 'outside', table + ': Webflow holds an item ix-content does not (made outside ix-content); D1 does not take it in'); return 'outside'; }
    const { fd } = wfFields(cfg, sch, row, row.wf_id || iid, await homeWfMap(db));
    const diff = wfDiff(fd, row.is_archived, item);
    if (!diff.length) { await L(cid, iid, 'same', table + ': Webflow matches D1'); return 'same'; }
    await db.batch([outboxStmt(db, table, row.id, row.wf_id, now)]);
    await L(cid, iid, 'outside', table + ': changed outside ix-content (' + diff.slice(0, 12).join(', ') + '); queued to be copied again (D1 wins)');
    if (env && !fromPending) queueDrain(env, null, cfg, 'outside');
    return 'outside';
  } catch (e) {
    if (e && (e.busy || e.budget)) {
      await db.prepare('INSERT INTO pending_items (collection_id,item_id,trigger_type,queued_at,tries) VALUES (?,?,?,?,1) ' +
        'ON CONFLICT(collection_id,item_id) DO UPDATE SET tries=pending_items.tries+1').bind(cid, iid, trigger, now).run();
      await L(cid, iid, 'deferred', e.message);
      return 'deferred';
    }
    await L(cid, iid, 'error', (e && e.message) || String(e));
    return 'error';
  }
}

// ── "d1": the nightly check and /admin/backfill-home compare every row with Webflow and queue what differs ──
async function checkHome(env, cfg, pacer, table, by) {
  const db = needDb(env);
  const sch = await homeSchema(pacer, cfg, table, true);
  const cid = sch.collectionId, now = iso();
  const items = [];
  let total = null;
  for (let offset = 0; ; offset += PAGE) {
    const r = await pacer.call('/collections/' + cid + '/items?limit=' + PAGE + '&offset=' + offset);
    const got = (r.data && r.data.items) || [];
    total = r.data && r.data.pagination ? r.data.pagination.total : null;
    items.push(...got);
    if (got.length < PAGE || (total != null && items.length >= total)) break;
  }
  const byWf = new Map(items.map(it => [it.id, it]));
  const rows = await readHomeRows(db, table, '', []);
  const waiting = new Set(((await db.prepare('SELECT row_id FROM wf_outbox WHERE table_name=? AND done_at IS NULL').bind(table).all()).results || []).map(x => x.row_id));
  const wfMap = await homeWfMap(db);
  const rep = { ok: true, table, savePath: 'd1', by, webflowTotal: total, d1Rows: rows.length, same: 0, alreadyWaiting: 0, notInWebflow: 0, differ: 0,
    differing: [], onlyInWebflow: [], queued: 0, notes: [] };
  const stmts = [schemaFactStmt(db, sch)], mine = new Set();
  for (const row of rows) {
    if (row.wf_id) mine.add(row.wf_id);
    if (waiting.has(row.id)) { rep.alreadyWaiting++; continue; }
    const item = row.wf_id ? byWf.get(row.wf_id) : null;
    if (!item) { rep.notInWebflow++; stmts.push(outboxStmt(db, table, row.id, row.wf_id, now)); rep.queued++; continue; }
    const { fd } = wfFields(cfg, sch, row, row.wf_id, wfMap);
    const diff = wfDiff(fd, row.is_archived, item);
    if (!diff.length) { rep.same++; continue; }
    rep.differ++; if (rep.differing.length < 20) rep.differing.push({ id: row.id, fields: diff.slice(0, 8) });
    stmts.push(outboxStmt(db, table, row.id, row.wf_id, now)); rep.queued++;
  }
  for (const it of items) if (!mine.has(it.id)) rep.onlyInWebflow.push({ id: it.id, name: String((it.fieldData || {}).name || '') });
  if (rep.onlyInWebflow.length) rep.notes.push(rep.onlyInWebflow.length + ' Webflow item(s) are not in D1 (made outside ix-content, or a delete that did not reach Webflow). Nothing was changed for them.');
  rep.onlyInWebflow = rep.onlyInWebflow.slice(0, 20);
  for (const part of chunk(stmts, 100)) await db.batch(part);
  if (table === SELF_ID_IS_D1) rep.reIded = await reIdAllocRefs(db);                     // v1.7.10
  rep.meta = pacer.meta();
  return rep;
}
// v1.7.10 · print-ad checks and drafts saved under a print item's Webflow id move to its D1 id. OR IGNORE: one already
// saved under the D1 id is kept, and the other is left where it was.
async function reIdAllocRefs(db) {
  const out = {};
  for (const t of ['print_ad_checks', 'drafts']) {
    const r = await db.prepare('UPDATE OR IGNORE ' + t + ' SET alloc_id=(SELECT a.id FROM allocations a WHERE a.wf_id=' + t + '.alloc_id AND a.id<>a.wf_id) ' +
      'WHERE alloc_id IN (SELECT wf_id FROM allocations WHERE wf_id IS NOT NULL AND id<>wf_id)').run();
    out[t] = (r.meta && r.meta.changes) || 0;
  }
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// IX-ISSUE-DATA (v1.2.0) — the release lock, the Default Layout catalog and the clone batch stay in ix-issue-data.
// Reached through the ISSUE_DATA service binding, else contentHome.settings.issueDataUrl, always with X-IX-Key from
// the ISSUE_DATA_KEY secret (ix-issue-data v1.0.170 takes it as its service key). HC-P-CH4-6.
// ─────────────────────────────────────────────────────────────────────────────────────────
async function issueData(env, cfg, path, opts) {
  if (!env.ISSUE_DATA_KEY) throw httpErr(500, 'The ISSUE_DATA_KEY secret is not set on this Worker (the key ix-issue-data accepts in X-IX-Key).');
  const method = (opts && opts.method) || 'GET';
  const headers = { 'X-IX-Key': env.ISSUE_DATA_KEY, accept: 'application/json', ...(opts && opts.body ? { 'content-type': 'application/json' } : {}) };
  const init = { method, headers, body: opts && opts.body ? JSON.stringify(opts.body) : undefined, signal: AbortSignal.timeout((opts && opts.timeoutMs) || 30000) };
  let res;
  try {
    if (env.ISSUE_DATA && typeof env.ISSUE_DATA.fetch === 'function') res = await env.ISSUE_DATA.fetch(new Request('https://ix-issue-data' + path, init));
    else if (cfg.s.issueDataUrl) res = await fetch(String(cfg.s.issueDataUrl).replace(/\/+$/, '') + path, init);
    else throw httpErr(500, 'ix-issue-data is not reachable: set the ISSUE_DATA service binding or ' + KV_KEYS.settings + '.issueDataUrl.');
  } catch (e) {
    if (e && e.status) throw e;
    const x = httpErr(502, 'ix-issue-data did not answer (' + method + ' ' + path.split('?')[0] + '): ' + ((e && e.message) || e)); x.busy = true; throw x;
  }
  const text = await res.text();
  let data = null; try { data = text ? JSON.parse(text) : null; } catch (_) {}
  return { status: res.status, data, text };
}

// The release lock and the Reserved Tiles holds, for every plan a batch touches (HC-P-CH4-3).
// plan = the checked ops (homeBatchRoute's plan list). Each nl_blocks op names its planId.
// One call per plan and op kind the batch holds: create, fill (a field set), clear (a field emptied), other (the lock alone).
// 409 refuses; 503 / checked:false lets the batch through (as 124 v2.27 does) and is named in meta; 401 / 500 is a set-up fault and refuses.
async function releaseGateForPlan(env, cfg, sch, plan) {
  const byPlan = new Map();
  for (const p of plan) {
    const pid = p.planId;
    if (!pid) continue;
    const g = byPlan.get(pid) || byPlan.set(pid, { create: [], fill: [], clear: [], other: [] }).get(pid);
    if (p.op === 'create') { for (const [slug, v] of Object.entries(p.fd)) if (slug !== sch.planSlug && v != null && v !== '' && !(Array.isArray(v) && !v.length)) g.create.push({ field: slug }); if (!g.create.length) g.other.push({ id: null }); }
    else if (p.op === 'update') { for (const [slug, v] of Object.entries(p.fd)) { const empty = v == null || v === '' || (Array.isArray(v) && !v.length); (empty ? g.clear : g.fill).push({ id: p.id, field: slug }); } }
    else g.other.push({ id: p.id });
  }
  const meta = { plans: byPlan.size, calls: 0, notChecked: 0 };
  for (const [pid, g] of byPlan) {
    const kinds = [['create', g.create], ['fill', g.fill], ['clear', g.clear]].filter(([, ops]) => ops.length);
    if (!kinds.length) kinds.push(['update', g.other.length ? g.other : [{ id: null }]]);
    for (const [kind, ops] of kinds) {
      meta.calls++;
      let r;
      try { r = await issueData(env, cfg, '/release-check?planId=' + pid, { method: 'POST', body: { op: kind, batch: { ops } }, timeoutMs: 25000 }); }
      catch (e) { meta.notChecked++; meta.note = 'ix-issue-data did not answer; the lock was not checked (' + e.message + ')'; continue; }
      const d = r.data || {};
      if (r.status === 401 || r.status === 500) return { ok: false, status: 500, error: 'The release check could not run: ix-issue-data answered ' + r.status + ' (' + (d.error || r.text.slice(0, 120)) + '). Check ISSUE_DATA_KEY on ix-content and IX_SERVICE_KEY on ix-issue-data.', meta };
      if (r.status === 409) return { ok: false, status: 409, error: d.error || 'This plan is released.', released: !!d.released, hold: !!d.hold, issueSent: !!d.sent, meta };   // v1.2.1 issueSent from ix-issue-data's sent
      if (r.status === 503 || d.checked === false) { meta.notChecked++; meta.note = 'Webflow was busy; the lock was not checked'; continue; }
      if (r.status !== 200) return { ok: false, status: 502, error: 'The release check failed: ix-issue-data answered ' + r.status + '.', meta };
    }
  }
  return { ok: true, meta };
}

// Delete one Webflow item: the live copy first (ignored when there is none), then the staged item (HC-P-CH4-2).
async function deleteItemBoth(pacer, cid, id) {
  try { await pacer.call('/collections/' + cid + '/items/' + id + '/live', { method: 'DELETE' }); }
  catch (e) { if (e && (e.unsure || e.busy)) throw e; /* 4xx: not live */ }
  await pacer.call('/collections/' + cid + '/items/' + id, { method: 'DELETE' });
}

// Store one item of a copied collection into copy_items at once (hydrate: the new plan and NEWSLETTER must be in the
// copy before any row names them, and before the Pub Plans list is read). The webhook that follows finds no change.
async function copyStoreItem(db, pacer, cfg, cid, item) {
  const copied = await copiedMap(db);
  if (!copied.has(cid)) return false;
  const ten = await tenancyFor(db, pacer, cfg, cid, copied.get(cid));
  const now = iso();
  await db.batch([...upsertStmts(db, cid, item, ten, null, now, false), db.prepare('UPDATE collections SET last_change=? WHERE collection_id=?').bind(now, cid)]);
  await derivePass(db, cfg.s.tenancy, (cid === cfg.s.tenancy.plans || cid === cfg.s.tenancy.titlesAdmin) ? null : item.id);
  return true;
}
async function copyDropItem(db, cid, id) {
  await db.batch([db.prepare('DELETE FROM copy_items WHERE collection_id=? AND item_id=?').bind(cid, id),
    db.prepare('DELETE FROM copy_title_links WHERE collection_id=? AND item_id=?').bind(cid, id)]);
}

// A collection's schema as fields-by-slug (plans and NEWSLETTERS for hydrate). Memoised per instance.
async function collectionSchema(pacer, cid) {
  const memo = SCHEMA_MEMO.get('col:' + cid);
  if (memo && Date.now() - memo.at < SCHEMA_TTL_MS) return memo.sch;
  const r = await pacer.call('/collections/' + cid);
  if (!r.data || !Array.isArray(r.data.fields)) throw httpErr(502, 'Webflow did not answer the schema of collection ' + cid + '.');
  const fields = {};
  for (const f of r.data.fields) fields[f.slug] = { type: f.type, required: !!f.isRequired, editable: f.isEditable !== false,
    options: f.validations && Array.isArray(f.validations.options) ? f.validations.options.map(o => ({ id: o.id, name: o.name })) : null };
  const sch = { collectionId: cid, fields, name: r.data.displayName || cid };
  SCHEMA_MEMO.set('col:' + cid, { at: Date.now(), sch });
  return sch;
}

// Values for a collection, from { slug: raw }, each checked against the schema (options by name). Throws on the first fault.
function fieldsFor(sch, raw, where, skipped) {                                  // skipped v1.3.1: a list → unknown fields are named, not fatal
  const fd = {};
  for (const [slug, v] of Object.entries(raw)) {
    if (v === undefined || slug === 'undefined' || !slug) continue;
    const f = sch.fields[slug];
    if (!f && Array.isArray(skipped)) { skipped.push(where + '.' + slug); continue; }
    if (!f) throw httpErr(500, where + ': ' + sch.name + ' has no field "' + slug + '". Fix the slug in ' + KV_KEYS.home + '.nl_blocks.hydrate.');
    const r = fieldValue(slug, f, v);
    if (r.err) throw httpErr(400, where + ': ' + r.err);
    if (r.v !== null && r.v !== undefined) fd[slug] = r.v;
  }
  return fd;
}

function slugify(s) { return String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'plan'; }
function dayOf(v) { const s = String(v || '').trim(); const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[0] : ''; }

// The hydrate config, checked once. Field slugs live in KV, never in code (HC-P-CH4-4 names only the slug pattern).
function hydrateCfg(h) {
  const y = h.hydrate;
  if (!y || typeof y !== 'object') throw httpErr(500, KV_KEYS.home + '.nl_blocks.hydrate is missing.');
  if (!ID24.test(y.newsletterCollectionId || '')) throw httpErr(500, KV_KEYS.home + '.nl_blocks.hydrate.newsletterCollectionId is missing.');
  const need = (o, keys, name) => { for (const k of keys) if (!o || !o[k]) throw httpErr(500, KV_KEYS.home + '.nl_blocks.hydrate.' + name + '.' + k + ' is missing.'); };
  need(y.planFields, ['name', 'slug', 'titleAdmin', 'issueNumber', 'issueNumberDisplay', 'publicationDate', 'planningStatus', 'editionLetter', 'selfId', 'newsletterItemId', 'newsletterLink', 'designJson'], 'planFields');
  need(y.nlFields, ['name', 'slug', 'title', 'sector', 'issueNo', 'publishDate', 'plan', 'sendZipCodes', 'status', 'selfId'], 'nlFields');
  need(y.taFields, ['title'], 'taFields');                                         // v1.3.1: threeDigit optional
  need(y.rowFields, ['name', 'slotKey', 'planningNote', 'assetType', 'endGroup', 'design', 'designId'], 'rowFields');
  if (!y.planStatusOnCreate || !y.nlStatusOnCreate) throw httpErr(500, KV_KEYS.home + '.nl_blocks.hydrate.planStatusOnCreate and nlStatusOnCreate are required (option names).');
  if (!y.nlBaseUrl) throw httpErr(500, KV_KEYS.home + '.nl_blocks.hydrate.nlBaseUrl is missing.');
  return y;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// HYDRATE, REFRESH, CLONE (v1.2.0) — the whole of Scenario 126 in one Worker call (Jeff, 9 Nov).
//   POST /nl-blocks/hydrate  { taId, issueName, issueNumber, issueLabel, publicationDate, editionLetter, edition?, sendZipCodes? }
//                            → Add: the PUBLICATION PLAN, its NEWSLETTER, and one NL-BLOCKS row per Default Layout row.
//   POST /nl-blocks/hydrate  { taId, op:"refresh", pubplanId, rowIds:[...] }
//                            → Refresh: the plan's rows replaced by the Default Layout. New rows first; the old rows are
//                              deleted only once every new row landed.
//   POST /nl-blocks/clone    { taId, sourcePubplanId, issueName, issueNumber, issueLabel, publicationDate, editionLetter, edition? }
//                            → Clone: the plan and NEWSLETTER, then the source issue's rows from ix-issue-data /clone-rows.
//   The body's field names are 126's webhook names (HC-P-CH4-5), so the Pub Plans page swaps its address 1:1.
//   What a call made is deleted again if a later step fails: the reply says what was undone. Webflow is the master,
//   so the undo is a best effort named in the reply, never assumed.
// ─────────────────────────────────────────────────────────────────────────────────────────
async function hydrateRoute(request, env, ctx, mode) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'The body must be JSON.' } };
  const taId = String(body.taId || '');
  if (!ID24.test(taId)) return { status: 400, body: { ok: false, error: 'taId (a TITLES-ADMIN id) is required.' } };
  const gate = await permit(env, request, 'nl_blocks.hydrate', null);
  if (!gate.ok) return { status: gate.status, body: { ok: false, error: gate.why } };
  const by = gate.who.email || gate.who.memberId;
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const h = homeCfg(cfg, 'nl_blocks');
  const y = hydrateCfg(h);
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 400 });
  const sch = await homeSchema(pacer, cfg, 'nl_blocks', true);
  const cid = sch.collectionId;
  const pub = await publisherOfTitle(db, cfg, taId);
  if (!pub) return { status: 400, body: { ok: false, error: 'taId is not a TITLES-ADMIN item with a publisher in the copy. Nothing was created.' } };
  const T = cfg.s.tenancy;
  const tag = mode;
  const op = String(body.op || '').trim();
  const hx = { ctx, d1first: savePathOf(cfg, 'nl_blocks') === 'd1', taId, pub };          // v1.3.0
  try {
    let out;
    if (op === 'refresh') out = await refreshPlan(db, env, cfg, pacer, sch, y, taId, body, by, hx);
    else if (mode === 'clone' && !ID24.test(String(body.sourcePubplanId || ''))) return { status: 400, body: { ok: false, error: 'sourcePubplanId (the plan to copy) is required.' } };
    else if (mode === 'hydrate' && body.sourcePubplanId) return { status: 400, body: { ok: false, error: 'A clone goes to /nl-blocks/clone.' } };
    else out = await addOrClone(db, env, cfg, pacer, sch, y, taId, body, by, mode === 'clone' ? 'clone' : 'add', hx);
    if (hx.d1first) { queueDrain(env, ctx, cfg, tag + ' · ' + by); if (out && out.body && out.body.meta) out.body.meta.savePath = 'd1'; }
    return out;
  } catch (e) {
    return { status: (e && e.status) || 500, body: { ok: false, error: (e && e.message) || String(e), detail: (e && e.detail) || undefined, meta: { version: VERSION, by, tag, ...pacer.meta() } } };
  }
}

// One NL-BLOCKS row from a Default Layout row (ix-issue-data /catalog layout.rows), the way 124 create built it.
function rowFromLayout(sch, y, planId, planName, lr) {
  const rf = y.rowFields, h = sch.h;
  const pos = Number(lr.position);
  const raw = {
    [rf.name]: String(planName) + '-b' + pos,
    [h.blockTypeField]: lr.blockTypeHash || null,
    [rf.slotKey]: 'slot-' + pos,
    [h.positionField]: pos,
    [rf.planningNote]: '',
    [sch.planSlug]: planId,
    [rf.assetType]: lr.assetTypeHash || null,
    [rf.endGroup]: !!lr.endGroup,
  };
  if (lr.designId) { raw[rf.design] = lr.designId; raw[rf.designId] = lr.designId; }
  if (lr.assetField && lr.assetId && sch.fields[lr.assetField]) raw[lr.assetField] = lr.assetId;
  return raw;
}

// Create rows in Webflow (create, self-id), publish them together, store them in D1. Returns { items, results }.
// Throws after undoing every row it made when a create fails.
// v1.3.0 · on "d1" (hx.d1first): every row in ONE D1 transaction with its outbox lines, plus extraStmts (Refresh's deletes).
async function createRows(db, cfg, pacer, sch, rawRows, by, action, undo, hx, extraStmts) {
  if (hx && hx.d1first) return createRowsD1(db, cfg, sch, rawRows, by, action, undo, hx, extraStmts || []);
  const cid = sch.collectionId, items = [], results = [];
  for (let i = 0; i < rawRows.length; i++) {
    const fd = fieldsFor(sch, rawRows[i], 'row ' + (i + 1));
    for (const [slug, f] of Object.entries(sch.fields))
      if (f.required && f.editable && slug !== 'slug' && slug !== sch.h.selfIdField && (fd[slug] == null || fd[slug] === '')) throw httpErr(400, 'row ' + (i + 1) + ': ' + slug + ' is required');
    const c = await pacer.call('/collections/' + cid + '/items', { method: 'POST', body: { isDraft: false, isArchived: false, fieldData: fd } });
    const newId = c.data && c.data.id;
    if (!newId) throw httpErr(502, 'Webflow created nothing for row ' + (i + 1) + ' (no id came back).');
    undo.rows.push(newId);
    const s = await pacer.call('/collections/' + cid + '/items/' + newId, { method: 'PATCH', body: { fieldData: { [sch.h.selfIdField]: newId } } });
    items.push(s.data && s.data.id ? s.data : c.data);
  }
  let published = { asked: items.length, done: 0, error: null };
  if (items.length) {
    try {
      const r = await publishItems(pacer, cid, items.map(x => x.id));
      published.done = ((r.data && r.data.publishedItemIds) || []).length;
      const errs = (r.data && r.data.errors) || []; if (errs.length) published.error = JSON.stringify(errs).slice(0, 300);
    } catch (e) { published.error = e.message; }
  }
  const labels = {};
  for (const [slug, f] of Object.entries(sch.fields)) if (f.options) labels[slug] = Object.fromEntries(f.options.map(o => [o.id, o.name]));
  await db.batch([schemaFactStmt(db, sch)]);
  for (const it of items) {
    const s = await storeHomeItem(db, cfg, sch, it, by, action);
    results.push({ ok: true, id: s.row.id, row: shapeHome(s.row, labels) });
  }
  return { items, results, published };
}

async function createRowsD1(db, cfg, sch, rawRows, by, action, undo, hx, extraStmts) {
  const now = iso(), stmts = [schemaFactStmt(db, sch)], rows = [], ids = [];
  for (let i = 0; i < rawRows.length; i++) {
    const fd = fieldsFor(sch, rawRows[i], 'row ' + (i + 1));
    for (const [slug, f] of Object.entries(sch.fields))
      if (f.required && f.editable && slug !== 'slug' && slug !== sch.h.selfIdField && (fd[slug] == null || fd[slug] === '')) throw httpErr(400, 'row ' + (i + 1) + ': ' + slug + ' is required');
    const id = newRowId();
    const row = d1Row(sch, id, newRowFields(sch, id, fd), { title: hx.taId, publisher: hx.pub }, null, now);
    const s = storeHomeStmts(db, 'nl_blocks', row, null, by, action, now);
    stmts.push(...s.stmts, outboxStmt(db, 'nl_blocks', id, null, now));
    rows.push(s.row); ids.push(id);
  }
  stmts.push(...extraStmts);
  await db.batch(stmts);                                                     // all rows, or none
  undo.rows.push(...ids);
  const labels = labelsOfSchema(sch);
  return { items: rows, results: rows.map(r => ({ ok: true, id: r.id, row: shapeHome(r, labels) })),
    published: { asked: rows.length, done: rows.length, error: null, trailing: 'queued' } };
}

// Undo what a hydrate or clone made, in reverse order: rows, NEWSLETTER, plan. Best effort; every miss is named.
async function undoCreated(db, cfg, pacer, sch, y, undo) {
  const out = { rows: 0, newsletter: false, plan: false, errors: [] };
  const un = new Pacer({ WEBFLOW_TOKEN: pacer.token }, cfg.s, { burst: true, maxCalls: undo.rows.length * 2 + 8 });
  for (const id of undo.rows) {                                               // v1.3.0: a Webflow id ("webflow") or a D1 id ("d1")
    let before = null;
    try { before = (await readHomeRows(db, 'nl_blocks', 'WHERE t.id=? OR t.wf_id=?', [id, id]))[0] || null; } catch (_) {}
    const wfId = before ? (before.wf_id || null) : id;
    try { if (wfId) await deleteItemBoth(un, sch.collectionId, wfId); out.rows++; } catch (e) { out.errors.push('row ' + id + ': ' + e.message); }
    try { if (before) await db.batch([...homeDeleteStmts(db, 'nl_blocks', before, 'undo', 'undo', iso()),
      db.prepare('UPDATE wf_outbox SET done_at=? WHERE table_name=? AND row_id=? AND done_at IS NULL').bind(iso(), 'nl_blocks', before.id)]); } catch (_) {}
  }
  if (undo.nlId) {
    try { await deleteItemBoth(un, y.newsletterCollectionId, undo.nlId); out.newsletter = true; } catch (e) { out.errors.push('NEWSLETTER ' + undo.nlId + ': ' + e.message); }
    try { await copyDropItem(db, y.newsletterCollectionId, undo.nlId); } catch (_) {}
  }
  if (undo.planId) {
    try { await deleteItemBoth(un, cfg.s.tenancy.plans, undo.planId); out.plan = true; } catch (e) { out.errors.push('PUBLICATION PLAN ' + undo.planId + ': ' + e.message); }
    try { await copyDropItem(db, cfg.s.tenancy.plans, undo.planId); } catch (_) {}
  }
  return out;
}

async function catalogRows(env, cfg, taId) {
  const r = await issueData(env, cfg, '/catalog?taId=' + taId, { timeoutMs: 60000 });
  const d = r.data || {};
  if (r.status !== 200 || !d.ok) throw httpErr(502, 'ix-issue-data /catalog refused (' + r.status + '): ' + (d.error || r.text.slice(0, 200)));
  const rows = d.layout && Array.isArray(d.layout.rows) ? d.layout.rows : [];
  if (!rows.length) throw httpErr(409, 'This title has no Default Layout rows, so there is nothing to put on the plan. Set the Default Layout first.');
  return rows;
}

// Add (Default Layout rows) or Clone (the source issue's rows): plan, NEWSLETTER, rows.
async function addOrClone(db, env, cfg, pacer, sch, y, taId, body, by, mode, hx) {
  const T = cfg.s.tenancy, planCid = T.plans, nlCid = y.newsletterCollectionId;
  const issueName = String(body.issueName || '').trim();
  const day = dayOf(body.publicationDate);
  const issueNumber = Number(body.issueNumber);
  const issueLabel = String(body.issueLabel == null ? '' : body.issueLabel).trim();
  const editionLetter = String(body.editionLetter == null ? '' : body.editionLetter).trim();
  const edition = body.edition == null ? '' : String(body.edition);
  if (!issueName) throw httpErr(400, 'issueName is required.');
  if (!day) throw httpErr(400, 'publicationDate must be a date (YYYY-MM-DD).');
  if (!Number.isInteger(issueNumber)) throw httpErr(400, 'issueNumber must be a whole number.');
  const ta = await db.prepare('SELECT field_data FROM copy_items WHERE collection_id=? AND item_id=?').bind(T.titlesAdmin, taId).first();
  if (!ta) throw httpErr(400, 'taId is not in the copy of TITLES-ADMIN.');
  const taFd = JSON.parse(ta.field_data || '{}');
  if (!ID24.test(String(taFd[y.taFields.title] || ''))) throw httpErr(400, 'This title\'s TITLES-ADMIN item has no link to its TITLES item (field ' + y.taFields.title + '), so its newsletter cannot be made. Fill that field in Webflow, then try again. Nothing was made.');   // v1.7.1
  const taTitle = String(taFd[y.taFields.title] || taFd.name || ''), taSlug = String(taFd.slug || ''), taThree = String(taFd[y.taFields.threeDigit] || '');

  // Clone: is there anything to copy? (ix-issue-data refuses a source that is not the first, compiled edition.)
  let pre = null;
  if (mode === 'clone') {
    const r = await issueData(env, cfg, '/clone-rows?sourcePlanId=' + body.sourcePubplanId + '&newName=' + encodeURIComponent(issueName) + '&newDate=' + day + (edition ? '&edition=' + encodeURIComponent(edition) : ''), { timeoutMs: 60000 });
    pre = r.data || {};
    if (r.status === 409) throw Object.assign(httpErr(409, pre.error || 'The source issue cannot be cloned.'), { detail: pre });
    if (r.status !== 200 || !pre.ok) throw httpErr(502, 'ix-issue-data /clone-rows refused (' + r.status + '): ' + (pre.error || r.text.slice(0, 200)));
    if (!Number(pre.rowCount)) throw Object.assign(httpErr(422, 'Nothing was cloned and nothing was created: the source issue has no slots to copy, or the copy could not be read.'), { detail: { workerError: pre.error || null } });
  }

  // The name must be new (Webflow is the master for plans).
  const dup = await pacer.call('/collections/' + planCid + '/items?name=' + encodeURIComponent(issueName));
  const dupItems = (dup.data && dup.data.items) || [];
  const exists = dupItems.find(it => String((it.fieldData || {}).name || '').trim().toLowerCase() === issueName.toLowerCase());
  if (exists) return { status: 409, body: { ok: false, error: 'A plan with this name already exists. Nothing was created.', name: issueName, existingId: exists.id } };

  // v1.7.9 · No second plan on the same title, date and edition letter (Jeff, 28 Dec).
  {
    const pfx = y.planFields;
    const same = await db.prepare('SELECT item_id,name,field_data FROM copy_items WHERE collection_id=? AND title_admin_id=? AND (is_archived IS NULL OR is_archived=0)').bind(planCid, taId).all();
    const L = editionLetter.toUpperCase();
    const twin = (same.results || []).find(r => {
      let fd = {}; try { fd = JSON.parse(r.field_data || '{}'); } catch (_) {}
      return dayOf(fd[pfx.publicationDate]) === day && String(fd[pfx.editionLetter] || '').trim().toUpperCase() === L;
    });
    if (twin) return { status: 409, body: { ok: false, error: (twin.name || twin.item_id) + ' already has ' + day + (L ? ' for edition ' + L : '') + '. Nothing was created. Change that plan\'s date, or pick another date.', name: issueName, sameDate: { id: twin.item_id, name: twin.name || '' } } };
  }

  const planSch = await collectionSchema(pacer, planCid), nlSch = await collectionSchema(pacer, nlCid);
  const pf = y.planFields, nf = y.nlFields;
  const undo = { rows: [], nlId: null, planId: null };
  const skipped = [];                                                             // v1.3.1
  try {
    // 1 · PUBLICATION PLAN
    const planFd = fieldsFor(planSch, {
      [pf.name]: issueName, [pf.slug]: slugify(issueName), [pf.titleAdmin]: taId, [pf.issueNumber]: issueNumber, [pf.issueNumberDisplay]: issueLabel,
      [pf.publicationDate]: day, [pf.planningStatus]: y.planStatusOnCreate, [pf.editionLetter]: editionLetter,
      ...(pf.taThreeDigitId ? { [pf.taThreeDigitId]: taThree || undefined } : {}),
    }, 'plan', skipped);
    const pc = await pacer.call('/collections/' + planCid + '/items', { method: 'POST', body: { isArchived: false, isDraft: false, fieldData: planFd } });
    const planId = pc.data && pc.data.id;
    if (!planId) throw httpErr(502, 'Plan not created: Webflow answered without an id.');
    undo.planId = planId;
    const planName = String((pc.data.fieldData || {}).name || issueName), planSlug = String((pc.data.fieldData || {}).slug || '');

    // 2 · NEWSLETTER (slug YY-MMDD<label>-<title slug>, as 126 built it: HC-P-CH4-4)
    const nlSlug = day.slice(2, 4) + '-' + day.slice(5, 7) + day.slice(8, 10) + issueLabel + '-' + taSlug;
    const nlFd = fieldsFor(nlSch, {
      [nf.name]: planName, [nf.slug]: slugify(nlSlug), [nf.title]: taTitle, [nf.sector]: taId, [nf.issueNo]: nlSch.fields[nf.issueNo] && nlSch.fields[nf.issueNo].type === 'Number' ? issueNumber : String(issueNumber),
      [nf.publishDate]: day, [nf.plan]: planId, [nf.sendZipCodes]: body.sendZipCodes == null ? undefined : String(body.sendZipCodes), [nf.status]: y.nlStatusOnCreate,
    }, 'newsletter', skipped);
    const nc = await pacer.call('/collections/' + nlCid + '/items', { method: 'POST', body: { isArchived: false, isDraft: false, fieldData: nlFd } });
    const nlId = nc.data && nc.data.id;
    if (!nlId) throw httpErr(502, 'NEWSLETTER not created: Webflow answered without an id.');
    undo.nlId = nlId;
    const nlSlugFinal = String((nc.data.fieldData || {}).slug || slugify(nlSlug));
    const n2 = await pacer.call('/collections/' + nlCid + '/items/' + nlId, { method: 'PATCH', body: { fieldData: { [nf.selfId]: nlId } } });
    const p2 = await pacer.call('/collections/' + planCid + '/items/' + planId, { method: 'PATCH', body: { fieldData: {
      [pf.selfId]: planId, [pf.newsletterItemId]: nlId, [pf.newsletterLink]: String(y.nlBaseUrl).replace(/\/+$/, '') + '/' + nlSlugFinal } } });
    await publishItems(pacer, planCid, [planId]);
    await publishItems(pacer, nlCid, [nlId]);
    // Into the copy now, so the rows find their title through the plan and the Pub Plans list sees the new plan.
    await copyStoreItem(db, pacer, cfg, planCid, p2.data && p2.data.id ? p2.data : pc.data);
    await copyStoreItem(db, pacer, cfg, nlCid, n2.data && n2.data.id ? n2.data : nc.data);

    // 3 · ROWS
    let made, extra = {};
    if (mode === 'add') {
      const layout = await catalogRows(env, cfg, taId);
      made = await createRows(db, cfg, pacer, sch, layout.map(lr => rowFromLayout(sch, y, planId, planName, lr)), by, 'hydrate', undo, hx);
      extra = { blockCount: layout.length, designLookup: true };
    } else {
      const r = await issueData(env, cfg, '/clone-rows?sourcePlanId=' + body.sourcePubplanId + '&newName=' + encodeURIComponent(issueName) + '&newDate=' + day +
        '&newPlanId=' + planId + '&newNlId=' + nlId + (edition ? '&edition=' + encodeURIComponent(edition) : ''), { timeoutMs: 60000 });
      const cl = r.data || {};
      if (r.status !== 200 || !cl.ok) throw httpErr(502, 'ix-issue-data /clone-rows refused (' + r.status + '): ' + (cl.error || r.text.slice(0, 200)));
      let batch;
      try { batch = JSON.parse(JSON.parse('"' + cl.batchLiteral + '"')); } catch (e) { throw httpErr(502, 'The clone batch from ix-issue-data could not be read.'); }
      const rawRows = (batch.ops || []).map(o => { const b = typeof o.body === 'string' ? JSON.parse(o.body) : (o.body || {}); return b.fieldData || {}; });
      if (!rawRows.length) throw httpErr(422, 'The source issue has no rows to copy.');
      made = await createRows(db, cfg, pacer, sch, rawRows, by, 'clone', undo, hx);
      if (cl.planDesignJson) await pacer.call('/collections/' + planCid + '/items/' + planId, { method: 'PATCH', body: { fieldData: { [pf.designJson]: String(cl.planDesignJson) } } });
      let nlCarried = [];
      try {
        const nlFields = cl.nlFieldDataJson ? JSON.parse(cl.nlFieldDataJson) : null;
        if (nlFields && Object.keys(nlFields).length) {
          const n3 = await pacer.call('/collections/' + nlCid + '/items/' + nlId, { method: 'PATCH', body: { fieldData: nlFields } });
          await publishItems(pacer, nlCid, [nlId]);
          if (n3.data && n3.data.id) await copyStoreItem(db, pacer, cfg, nlCid, n3.data);
        }
        nlCarried = cl.nlCarriedJson ? JSON.parse(cl.nlCarriedJson) : (cl.nlCarried || []);
      } catch (e) { extra.nlWarning = 'The NEWSLETTER fields were not all carried: ' + e.message; }
      if (cl.planDesignJson) { await publishItems(pacer, planCid, [planId]); }
      extra = { ...extra, source: pre.sourcePlan || null, blockCount: Number(pre.rowCount) || rawRows.length, ackCount: pre.ackCount || 0, pendingCount: cl.pendingCount || 0,
        nlCarried, dropped: pre.dropped || [], undated: pre.undated || [] };
    }
    return { status: 200, body: { ok: true, mode, pubplanId: planId, pubplanSlug: planSlug, name: planName,
      fieldData: { name: planName, 'issue-number': issueNumber, 'issue-number-display': issueLabel },
      newsletterId: nlId, newsletterSlug: nlSlugFinal, rows: made.results, published: made.published, ...extra,
      ...(skipped.length ? { fieldsSkipped: skipped } : {}),                         // v1.3.1
      meta: { version: VERSION, by, source: hx && hx.d1first ? 'plan and NEWSLETTER in webflow; rows in d1, then webflow (trailing copy)' : 'webflow, then d1', ...pacer.meta() } } };
  } catch (e) {
    const undone = await undoCreated(db, cfg, pacer, sch, y, undo);
    return { status: (e && e.status) || 502, body: { ok: false, mode, error: (e && e.message) || String(e), detail: (e && e.detail) || undefined,
      undone, nothingKept: !undone.errors.length, meta: { version: VERSION, by, ...pacer.meta() } } };
  }
}

// Refresh: the plan's rows replaced by the Default Layout. New rows first, old rows deleted after; a failed create undoes the new rows.
async function refreshPlan(db, env, cfg, pacer, sch, y, taId, body, by, hx) {
  const planId = String(body.pubplanId || '');
  if (!ID24.test(planId)) throw httpErr(400, 'pubplanId is required for a refresh.');
  if ((await titleOfPlan(db, cfg, planId)) !== taId) throw httpErr(403, 'This plan is not on this title.');
  const sent = Array.isArray(body.rowIds) ? body.rowIds.map(String) : String(body.rowIds || '').split(',').map(s => s.trim()).filter(Boolean);
  const have = await readHomeRows(db, 'nl_blocks', 'WHERE t.plan_id=? AND t.is_archived=0', [planId]);
  const haveIds = new Set(have.map(r => r.id)), sentIds = new Set(sent);
  const whole = haveIds.size === sentIds.size && [...haveIds].every(id => sentIds.has(id));
  if (!whole) return { status: 400, body: { ok: false, error: 'The list of blocks did not arrive whole, so nothing was changed. Reload the tab and try again.',
    expected: haveIds.size, got: sentIds.size } };
  const gate = await releaseGateForPlan(env, cfg, sch, [{ op: 'delete', id: planId, planId }]);
  if (!gate.ok) return { status: gate.status || 409, body: { ok: false, error: gate.error, released: !!gate.released, hold: !!gate.hold, issueSent: !!gate.issueSent, meta: gate.meta } };   // v1.2.1
  const planRow = await db.prepare('SELECT field_data FROM copy_items WHERE collection_id=? AND item_id=?').bind(cfg.s.tenancy.plans, planId).first();
  const planName = String((planRow ? JSON.parse(planRow.field_data || '{}') : {}).name || body.planName || planId);
  const layout = await catalogRows(env, cfg, taId);
  const undo = { rows: [], nlId: null, planId: null };
  let made;
  if (hx && hx.d1first) {                                                    // v1.3.0: new rows in, old rows out, one transaction
    const now = iso(), dels = [];
    for (const r of have) dels.push(guardStmt(db, 'nl_blocks', r.id, r.version), ...homeDeleteStmts(db, 'nl_blocks', r, by, 'refresh-delete', now), outboxStmt(db, 'nl_blocks', r.id, r.wf_id, now));
    try { made = await createRows(db, cfg, pacer, sch, layout.map(lr => rowFromLayout(sch, y, planId, planName, lr)), by, 'refresh', undo, hx, dels); }
    catch (e) {
      return { status: isGuardTrip(e) ? 409 : ((e && e.status) || 502), body: { ok: false, op: 'refresh', pubplanId: planId,
        error: isGuardTrip(e) ? 'A block on this plan changed while the Default Layout was going down; nothing was changed. Reload the tab and try again.'
          : 'The Default Layout did not go down; nothing was changed. ' + ((e && e.message) || e), meta: { version: VERSION, by, savePath: 'd1', ...pacer.meta() } } };
    }
    return { status: 200, body: { ok: true, op: 'refresh', pubplanId: planId, created: made.results.length, deleted: have.length, rows: made.results, published: made.published,
      meta: { version: VERSION, by, source: 'd1, then webflow (trailing copy)', releaseCheck: gate.meta, ...pacer.meta() } } };
  }
  try { made = await createRows(db, cfg, pacer, sch, layout.map(lr => rowFromLayout(sch, y, planId, planName, lr)), by, 'refresh', undo); }
  catch (e) {
    const undone = await undoCreated(db, cfg, pacer, sch, y, undo);
    return { status: (e && e.status) || 502, body: { ok: false, op: 'refresh', pubplanId: planId, error: 'The Default Layout did not go down fully; the old blocks were kept. ' + ((e && e.message) || e),
      undone, meta: { version: VERSION, by, ...pacer.meta() } } };
  }
  // The old rows, now that every new row stands.
  const deleted = [], kept = [];
  for (const r of have) {
    try { await deleteItemBoth(pacer, sch.collectionId, r.wf_id || r.id); await db.batch(homeDeleteStmts(db, 'nl_blocks', r, by, 'refresh-delete', iso())); deleted.push(r.id); }
    catch (e) { kept.push({ id: r.id, error: e.message }); }
  }
  const ok = !kept.length;
  return { status: ok ? 200 : 207, body: { ok, op: 'refresh', pubplanId: planId, created: made.results.length, deleted: deleted.length, rows: made.results, published: made.published,
    ...(kept.length ? { error: 'The new blocks are in place, but ' + kept.length + ' old block(s) could not be deleted. Open the plan and check its slots.', kept } : {}),
    meta: { version: VERSION, by, source: 'webflow, then d1', releaseCheck: gate.meta, ...pacer.meta() } } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// FILL AN EDITION FROM ITS FIRST EDITION (v1.7.5, Month Plan S2) — POST /nl-blocks/fill
//   { taId, sourcePubplanId (A), targetPubplanId (B), sendZipCodes?, dryRun? }
//   B is a shell (made at print import or by Make on the Month Plan). The merge comes from ix-issue-data
//   /clone-rows&fill=1; this route writes it. B keeps its PUBLICATION PLAN and its NEWSLETTER (the Month Plan's sends in
//   ix-sales are recorded against that NEWSLETTER). One D1 transaction: A's rows made, B's kept rows moved, B's other
//   rows deleted, every touched B row guarded by its version. Then B's NEWSLETTER fields (and zip codes) and the plan's
//   design-json (stamped filledFrom) go to Webflow. dryRun: the report only, nothing written.
// ─────────────────────────────────────────────────────────────────────────────────────────
async function fillRoute(request, env, ctx) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'The body must be JSON.' } };
  const taId = String(body.taId || ''), A = String(body.sourcePubplanId || ''), Bp = String(body.targetPubplanId || '');
  if (!ID24.test(taId)) return { status: 400, body: { ok: false, error: 'taId (a TITLES-ADMIN id) is required.' } };
  if (!ID24.test(A)) return { status: 400, body: { ok: false, error: 'sourcePubplanId (the first edition) is required.' } };
  if (!ID24.test(Bp)) return { status: 400, body: { ok: false, error: 'targetPubplanId (the edition to fill) is required.' } };
  const dryRun = body.dryRun === true;
  const gate = await permit(env, request, 'nl_blocks.hydrate', null);
  if (!gate.ok) return { status: gate.status, body: { ok: false, error: gate.why } };
  const by = gate.who.email || gate.who.memberId;
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const y = hydrateCfg(homeCfg(cfg, 'nl_blocks'));
  const T = cfg.s.tenancy, planCid = T.plans, nlCid = y.newsletterCollectionId, pf = y.planFields, nf = y.nlFields, rf = y.rowFields;
  const meta = extra => ({ version: VERSION, by, ...(extra || {}) });
  if (savePathOf(cfg, 'nl_blocks') !== 'd1') return { status: 409, body: { ok: false, error: 'Fill writes NL-BLOCKS through D1, and NL-BLOCKS is on the "webflow" save path. Nothing was filled.', meta: meta() } };
  if ((await titleOfPlan(db, cfg, Bp)) !== taId || (await titleOfPlan(db, cfg, A)) !== taId)
    return { status: 403, body: { ok: false, error: 'Both plans must belong to this title. Nothing was filled.', meta: meta() } };
  const prow = await db.prepare('SELECT field_data FROM copy_items WHERE collection_id=? AND item_id=?').bind(planCid, Bp).first();
  const pfd = prow ? JSON.parse(prow.field_data || '{}') : {};
  const name = String(pfd[pf.name] || pfd.name || '').trim(), day = dayOf(pfd[pf.publicationDate]);
  const nlId = String(pfd[pf.newsletterItemId] || '').trim();
  if (!name || !day) return { status: 409, body: { ok: false, error: 'The edition to fill has no name or no publication date in the copy. Nothing was filled.', meta: meta() } };
  if (!ID24.test(nlId)) return { status: 409, body: { ok: false, error: name + ' has no NEWSLETTER (PUBLICATION PLAN ' + pf.newsletterItemId + ' is empty). Nothing was filled.', meta: meta() } };

  const r = await issueData(env, cfg, '/clone-rows?sourcePlanId=' + A + '&newName=' + encodeURIComponent(name) + '&newDate=' + day +
    '&newPlanId=' + Bp + '&newNlId=' + nlId + '&edition=1&fill=1', { timeoutMs: 60000 });
  const fo = r.data || {};
  if (r.status === 409 || r.status === 404 || r.status === 400) return { status: r.status, body: { ok: false, error: fo.error || 'ix-issue-data refused the fill.', meta: meta() } };
  if (r.status !== 200 || !fo.ok) return { status: 502, body: { ok: false, error: 'ix-issue-data /clone-rows refused (' + r.status + '): ' + (fo.error || r.text.slice(0, 200)) + ' Nothing was filled.', meta: meta() } };
  const summary = { source: fo.sourcePlan || null, target: fo.target || null, createCount: fo.createCount || 0, keepCount: (fo.keep || []).length,
    deleteCount: (fo.del || []).length, pendingCount: fo.pendingCount || 0, report: fo.report || null, dropped: fo.dropped || [], undated: fo.undated || [],
    nlCarried: fo.nlCarried || [], nlPending: fo.nlPending || [] };
  if (dryRun) return { status: 200, body: { ok: true, mode: 'fill', dryRun: true, ...summary, meta: meta() } };

  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 60 });
  const sch = await homeSchema(pacer, cfg, 'nl_blocks', true);
  const pub = await publisherOfTitle(db, cfg, taId);
  let batch;
  try { batch = JSON.parse(JSON.parse('"' + fo.batchLiteral + '"')); } catch (e) { return { status: 502, body: { ok: false, error: 'The fill batch from ix-issue-data could not be read. Nothing was filled.', meta: meta() } }; }
  const rawRows = (batch.ops || []).map(o => { const b = typeof o.body === 'string' ? JSON.parse(o.body) : (o.body || {}); return b.fieldData || {}; });

  // B as D1 holds it now. Every B row must be either kept or deleted by the merge: anything else means B changed.
  const have = await readHomeRows(db, 'nl_blocks', 'WHERE t.plan_id=? AND t.is_archived=0', [Bp]);
  const find = id => have.find(x => x.id === id || (x.wf_id && x.wf_id === id)) || null;
  const keepRows = [], delRows = [], seen = new Set();
  for (const k of (fo.keep || [])) {
    const b = find(String(k.id)); if (!b) return { status: 409, body: { ok: false, error: name + ' changed while the fill was worked out (a kept row is gone). Reload Pub Plans and try again. Nothing was filled.', meta: meta() } };
    keepRows.push({ b, k }); seen.add(b.id);
  }
  for (const id of (fo.del || [])) {
    const b = find(String(id)); if (!b) continue;                       // already gone: nothing to delete
    delRows.push(b); seen.add(b.id);
  }
  const unknown = have.filter(x => !seen.has(x.id));
  if (unknown.length) return { status: 409, body: { ok: false, error: name + ' changed while the fill was worked out (' + unknown.length + ' row(s) not accounted for). Reload Pub Plans and try again. Nothing was filled.', meta: meta() } };

  const now = iso(), extra = [];
  for (const { b, k } of keepRows) {
    const fields = { ...b.fields, [sch.h.positionField]: Number(k.position), [rf.name]: String(k.name), [rf.slotKey]: String(k.slotKey) };
    const row = d1Row(sch, b.id, fields, { title: b.title_admin_id, publisher: b.publisher_id }, { draft: b.is_draft, archived: b.is_archived, wfUpdated: b.wf_updated }, b.created_at);
    row.wf_id = b.wf_id || null;
    const s = storeHomeStmts(db, 'nl_blocks', row, b, by, 'fill-keep', now);
    extra.push(guardStmt(db, 'nl_blocks', b.id, b.version));
    if (s.changed) extra.push(...s.stmts, outboxStmt(db, 'nl_blocks', b.id, b.wf_id || null, now));
  }
  for (const b of delRows) extra.push(guardStmt(db, 'nl_blocks', b.id, b.version), ...homeDeleteStmts(db, 'nl_blocks', b, by, 'fill-delete', now), outboxStmt(db, 'nl_blocks', b.id, b.wf_id || null, now));
  const undo = { rows: [], nlId: null, planId: null };
  const hx = { ctx, d1first: true, taId, pub };
  try { await createRowsD1(db, cfg, sch, rawRows, by, 'fill', undo, hx, extra); }
  catch (e) {
    return { status: isGuardTrip(e) ? 409 : ((e && e.status) || 502), body: { ok: false, mode: 'fill',
      error: isGuardTrip(e) ? name + ' changed while it was being filled. Nothing was filled. Reload Pub Plans and try again.' : 'Nothing was filled: ' + ((e && e.message) || e), meta: meta({ savePath: 'd1' }) } };
  }
  queueDrain(env, ctx, cfg, 'fill · ' + by);

  // The NEWSLETTER and the plan, in Webflow (the master for both). The rows are already in.
  const problems = [];
  try {
    const nlFields = fo.nlFieldDataJson ? JSON.parse(fo.nlFieldDataJson) : {};
    if (body.sendZipCodes != null && nf.sendZipCodes) nlFields[nf.sendZipCodes] = String(body.sendZipCodes);
    if (Object.keys(nlFields).length) {
      const n3 = await pacer.call('/collections/' + nlCid + '/items/' + nlId, { method: 'PATCH', body: { fieldData: nlFields } });
      await publishItems(pacer, nlCid, [nlId]);
      if (n3.data && n3.data.id) await copyStoreItem(db, pacer, cfg, nlCid, n3.data);
    }
  } catch (e) { problems.push('The rows are in, but ' + name + '\'s NEWSLETTER fields (words, send time, splash, zip codes and what to confirm) were not written: ' + e.message + '. Fill them on the IPP Words and Send Setup tabs.'); }
  try {
    if (fo.planDesignJson) {
      const p3 = await pacer.call('/collections/' + planCid + '/items/' + Bp, { method: 'PATCH', body: { fieldData: { [pf.designJson]: String(fo.planDesignJson) } } });
      await publishItems(pacer, planCid, [Bp]);
      if (p3.data && p3.data.id) await copyStoreItem(db, pacer, cfg, planCid, p3.data);
    }
  } catch (e) { problems.push('The plan\'s design-json (with its filled stamp) was not written: ' + e.message + '. Pub Plans may still show ' + name + ' as a shell; do not fill it again.'); }

  // TOAST-TRUTH: what D1 holds for B now.
  const after = await readHomeRows(db, 'nl_blocks', 'WHERE t.plan_id=? AND t.is_archived=0', [Bp]);
  const want = (fo.createCount || 0) + keepRows.length;
  if (after.length !== want) problems.push(name + ' holds ' + after.length + ' rows; the fill meant ' + want + '. Open its Layout tab and check.');
  const labels = labelsOfSchema(sch);
  return { status: problems.length ? 207 : 200, body: { ok: !problems.length, mode: 'fill', pubplanId: Bp, name,
    fieldData: { name, 'issue-number': pfd[pf.issueNumber], 'issue-number-display': pfd[pf.issueNumberDisplay] },
    newsletterId: nlId, rows: after.map(x => ({ ok: true, id: x.id, row: shapeHome(x, labels) })),
    blockCount: after.length, ackCount: 0, ...summary, error: problems.length ? problems.join(' ') : undefined,
    meta: meta({ savePath: 'd1', source: 'd1, then webflow (trailing copy)', ...pacer.meta() }) } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// TAKE AN AD OFF EVERY BLOCK (v1.7.7) — POST /nl-blocks/unhook-ad { adId, dryRun? }. See the v1.7.7 header.
async function unhookAdRoute(request, env, ctx) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'The body must be JSON.' } };
  const adId = String(body.adId || ''), dry = body.dryRun === true;
  if (!ID24.test(adId)) return { status: 400, body: { ok: false, error: 'adId (an ADS id) is required.' } };
  const gate = await permit(env, request, 'nl_blocks.hydrate', null);
  if (!gate.ok) return { status: gate.status, body: { ok: false, error: gate.why } };
  if (!gate.who.staff) return { status: 403, body: { ok: false, error: 'Only inbxify staff take an ad off newsletter blocks.' } };
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 20 });
  const sch = await homeSchema(pacer, cfg, 'nl_blocks', false);
  const refSlugs = Object.entries(sch.fields).filter(([slug, f]) => (f.type === 'Reference' || f.type === 'MultiReference') && f.editable
    && slug !== sch.planSlug && slug !== sch.titleSlug && slug !== sch.h.selfIdField).map(([slug]) => slug);
  const rows = await readHomeRows(db, 'nl_blocks', 'WHERE t.fields LIKE ?', ['%' + adId + '%']);
  const blocks = [], archived = [];
  for (const r of rows) {
    const fields = {};
    for (const slug of refSlugs) {
      const v = r.fields[slug];
      if (sch.fields[slug].type === 'Reference') { if (String(v || '') === adId) fields[slug] = null; }
      else if (Array.isArray(v) && v.map(String).includes(adId)) fields[slug] = v.map(String).filter(x => x !== adId);
    }
    if (!Object.keys(fields).length) continue;                         // the id sat in some other field (text); not a link
    const one = { id: r.id, name: String(r.fields.name || r.id), planId: r.plan_id || null, taId: r.title_admin_id || null, fields: Object.keys(fields), ok: false };
    if (r.is_archived) { archived.push(one); continue; }
    blocks.push(Object.assign(one, { _version: r.version, _fd: fields }));
  }
  const out = (ok, extra) => ({ ok, adId, dryRun: dry, blocks: blocks.map(b => { const o = Object.assign({}, b); delete o._version; delete o._fd; return o; }), archived, ...(extra || {}), meta: { version: VERSION } });
  if (dry || !blocks.length) { blocks.forEach(b => { b.ok = !dry; }); return { status: 200, body: out(true) }; }
  const byTitle = new Map();
  blocks.forEach(b => { const k = b.taId || ''; if (!byTitle.has(k)) byTitle.set(k, []); byTitle.get(k).push(b); });
  for (const [taId, list] of byTitle) {
    if (!ID24.test(taId)) { list.forEach(b => { b.error = 'this block has no title in the copy'; }); continue; }
    for (let i = 0; i < list.length; i += BATCH_MAX) {
      const part = list.slice(i, i + BATCH_MAX);
      const ops = part.map(b => ({ op: 'update', id: b.id, version: b._version, fields: b._fd }));
      const res = await homeBatchRoute(request, env, ctx, 'nl_blocks', { body: { taId, ops }, who: gate.who, skipRelease: true });
      const rs = (res.body && res.body.results) || [];
      part.forEach((b, j) => { const x = rs[j] || {}; b.ok = !!x.ok; if (!x.ok) b.error = x.error || (res.body && res.body.error) || ('HTTP ' + res.status); });
    }
  }
  const allOk = blocks.every(b => b.ok);
  return { status: allOk ? 200 : 207, body: out(allOk, allOk ? null : { error: blocks.filter(b => !b.ok).length + ' of ' + blocks.length + ' block(s) still name this ad.' }) };
}

// DELETE A PLAN (v1.3.1) — POST /nl-blocks/delete-plan { taId, pubplanId, dryRun? }. See the v1.3.1 header.
// ─────────────────────────────────────────────────────────────────────────────────────────
async function deletePlanRoute(request, env, ctx) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'The body must be JSON.' } };
  const taId = String(body.taId || ''), planId = String(body.pubplanId || '');
  if (!ID24.test(taId)) return { status: 400, body: { ok: false, error: 'taId (a TITLES-ADMIN id) is required.' } };
  if (!ID24.test(planId)) return { status: 400, body: { ok: false, error: 'pubplanId (a PUBLICATION PLANS id) is required.' } };
  const gate = await permit(env, request, 'nl_blocks.hydrate', null);
  if (!gate.ok) return { status: gate.status, body: { ok: false, error: gate.why } };
  const by = gate.who.email || gate.who.memberId;
  const db = needDb(env);
  const cfg = await loadConfig(env);
  const y = hydrateCfg(homeCfg(cfg, 'nl_blocks'));
  const T = cfg.s.tenancy, planCid = T.plans, nlCid = y.newsletterCollectionId;
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 300 });
  const sch = await homeSchema(pacer, cfg, 'nl_blocks', false);
  const meta = () => ({ version: VERSION, by, ...pacer.meta() });

  // What is there
  const planRow = await db.prepare('SELECT field_data,title_admin_id FROM copy_items WHERE collection_id=? AND item_id=?').bind(planCid, planId).first();
  if (!planRow) return { status: 404, body: { ok: false, error: 'This plan is not in the copy of PUBLICATION PLANS (already deleted, or not made yet).', meta: meta() } };
  if (planRow.title_admin_id !== taId) return { status: 403, body: { ok: false, error: 'This plan is not on this title.', meta: meta() } };
  const pfd = JSON.parse(planRow.field_data || '{}');
  const planName = String(pfd.name || planId);
  const nlIds = new Set();
  const nlR = await db.prepare('SELECT item_id,name FROM copy_items WHERE collection_id=? AND plan_id=?').bind(nlCid, planId).all();
  const nlNames = {};
  (nlR.results || []).forEach(x => { nlIds.add(x.item_id); nlNames[x.item_id] = x.name || x.item_id; });
  const linked = String(pfd[y.planFields.newsletterItemId] || '').trim();
  if (ID24.test(linked)) { nlIds.add(linked); if (!nlNames[linked]) nlNames[linked] = linked; }
  const rows = await readHomeRows(db, 'nl_blocks', 'WHERE t.plan_id=?', [planId]);
  const allocIds = ((await db.prepare('SELECT allocation_id FROM allocation_plans WHERE plan_id=?').bind(planId).all()).results || []).map(x => x.allocation_id);

  // Refused when released, sent or held (the same rule set every save goes through)
  const rg = await releaseGateForPlan(env, cfg, sch, [{ op: 'delete', id: planId, planId }]);
  const what = { plan: { id: planId, name: planName }, newsletters: [...nlIds].map(id => ({ id, name: nlNames[id] })), blocks: rows.length, printItems: allocIds.length };
  if (body.dryRun) return { status: 200, body: { ok: true, dryRun: true, ...what, refused: rg.ok ? null : rg.error, meta: meta() } };
  if (!rg.ok) return { status: rg.status || 409, body: { ok: false, error: rg.error, released: !!rg.released, hold: !!rg.hold, issueSent: !!rg.issueSent, ...what, meta: meta() } };

  const now = iso();
  const report = { blocks: 0, printItemsUnticked: 0, newsletters: [], plan: null, notes: [] };
  // 1 · The blocks
  if (rows.length) {
    if (savePathOf(cfg, 'nl_blocks') === 'd1') {
      const stmts = [];
      for (const r of rows) stmts.push(...homeDeleteStmts(db, 'nl_blocks', r, by, 'delete-plan', now), outboxStmt(db, 'nl_blocks', r.id, r.wf_id, now));
      for (const part of chunk(stmts, 200)) await db.batch(part);   // one plan is at most a few dozen rows: one batch
      report.blocks = rows.length;
    } else {
      for (const r of rows) {
        await deleteItemBoth(pacer, sch.collectionId, r.wf_id || r.id);
        await db.batch(homeDeleteStmts(db, 'nl_blocks', r, by, 'delete-plan', iso()));
        report.blocks++;
      }
    }
  }
  // 2 · The plan off every print item that lists it
  if (allocIds.length) {
    const asch = await homeSchema(pacer, cfg, 'allocations', false);
    const d1a = savePathOf(cfg, 'allocations') === 'd1';
    for (const aid of allocIds) {
      const b = (await readHomeRows(db, 'allocations', 'WHERE t.id=?', [aid]))[0];
      if (!b || !asch.plansSlug) continue;
      const plans = refValues(b.fields[asch.plansSlug]).filter(x => x !== planId);
      if (d1a) {
        const row = d1Row(asch, b.id, { ...b.fields, [asch.plansSlug]: plans }, { title: b.title_admin_id, publisher: b.publisher_id },
          { draft: b.is_draft, archived: b.is_archived, wfUpdated: b.wf_updated }, b.created_at);
        row.wf_id = b.wf_id || null;
        const s = storeHomeStmts(db, 'allocations', row, b, by, 'delete-plan', iso());
        if (s.changed) await db.batch([...s.stmts, outboxStmt(db, 'allocations', b.id, b.wf_id, iso())]);
      } else {
        const u = await pacer.call('/collections/' + asch.collectionId + '/items/' + (b.wf_id || b.id), { method: 'PATCH', body: { fieldData: { [asch.plansSlug]: plans } } });
        if (u.data && u.data.id) { await storeHomeItem(db, cfg, asch, u.data, by, 'delete-plan'); try { await publishItems(pacer, asch.collectionId, [u.data.id]); } catch (_) {} }
      }
      report.printItemsUnticked++;
    }
  }
  // 3 · Send the outbox now, so nothing in Webflow still points at the plan
  const waitingFor = async () => (await db.prepare("SELECT COUNT(*) AS n FROM wf_outbox WHERE done_at IS NULL AND ((table_name='nl_blocks' AND row_id IN (SELECT value FROM json_each(?))) OR (table_name='allocations' AND row_id IN (SELECT value FROM json_each(?))))")
    .bind(JSON.stringify(rows.map(r => r.id)), JSON.stringify(allocIds)).first()).n;
  if (await waitingFor()) {
    let left = 1;
    for (let i = 0; i < 3 && left; i++) { const d = await drainOutbox(env, cfg, { by: 'delete-plan · ' + by, budgetMs: cfg.s.outbox.cronBudgetMs }); left = await waitingFor(); if (left && d.busy) await sleep(4000); }
    if (left) return { status: 207, body: { ok: false, error: 'The blocks are gone from D1, but ' + left + ' of their Webflow copies are still waiting to be removed, so the plan and its NEWSLETTER were kept. Press Delete plan again in a few minutes.', ...what, done: report, meta: meta() } };
  }
  // 4 · Each NEWSLETTER, then the PUBLICATION PLAN: deleted, or archived when something still points at it
  const goOrArchive = async (cid, id) => {
    try { await deleteItemBoth(pacer, cid, id); await copyDropItem(db, cid, id); return 'deleted'; }
    catch (e) {
      if (e && (e.busy || e.unsure || e.budget)) throw e;
      if (e && e.wfStatus === 404) { await copyDropItem(db, cid, id); return 'already gone'; }
      await pacer.call('/collections/' + cid + '/items/' + id, { method: 'PATCH', body: { isArchived: true } });
      try { await pacer.call('/collections/' + cid + '/items/' + id + '/live', { method: 'DELETE' }); } catch (_) {}
      await db.prepare('UPDATE copy_items SET is_archived=1 WHERE collection_id=? AND item_id=?').bind(cid, id).run();
      return 'archived (another item still points at it: ' + String(e.message || '').slice(0, 140) + ')';
    }
  };
  try {
    for (const id of nlIds) report.newsletters.push({ id, name: nlNames[id], how: await goOrArchive(nlCid, id) });
    report.plan = { id: planId, name: planName, how: await goOrArchive(planCid, planId) };
  } catch (e) {
    return { status: 502, body: { ok: false, error: 'Webflow did not answer while deleting the NEWSLETTER or the plan (' + e.message + '). The blocks are already gone. Press Delete plan again to finish.', ...what, done: report, meta: meta() } };
  }
  const archived = [...report.newsletters, report.plan].filter(x => x && /^archived/.test(x.how));
  if (archived.length) report.notes.push(archived.map(x => x.name).join(', ') + ' could not be deleted because another item still points at it, so it was archived and taken off the site.');
  return { status: 200, body: { ok: true, ...what, done: report, meta: { ...meta(), savePath: savePathOf(cfg, 'nl_blocks') } } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// STATUS AND HEALTH (open; D1 and KV only, never Webflow)
// ─────────────────────────────────────────────────────────────────────────────────────────
async function status(env) {
  const db = needDb(env);
  let reads = null, problems = [];
  try { reads = env.IX_KV ? await env.IX_KV.get(KV_KEYS.reads, 'json') : null; } catch (_) {}
  const now = Date.now();
  const [cols, rows, facts, nightly, backfill, running, pending, hooks, signed] = await Promise.all([
    db.prepare('SELECT * FROM collections WHERE copied=1').all(),
    db.prepare('SELECT collection_id, COUNT(*) AS n, SUM(title_admin_id IS NULL AND item_id NOT IN (SELECT item_id FROM copy_title_links l WHERE l.collection_id=copy_items.collection_id)) AS noTitle, ' +
      'SUM(publisher_id IS NULL) AS noPublisher, SUM(is_draft) AS drafts, SUM(is_archived) AS archived FROM copy_items GROUP BY collection_id').all(),
    db.prepare('SELECT k,v_json,at FROM site_facts').all(),
    db.prepare("SELECT * FROM sync_runs WHERE kind='nightly' AND status='done' ORDER BY started_at DESC LIMIT 1").first(),
    db.prepare("SELECT * FROM sync_runs WHERE kind='backfill' ORDER BY started_at DESC LIMIT 1").first(),
    db.prepare("SELECT run_id,kind,status,started_at,beat_at FROM sync_runs WHERE status IN ('running','stopped','failed') ORDER BY started_at DESC LIMIT 3").all(),
    db.prepare('SELECT COUNT(*) AS n FROM pending_items').first(),
    db.prepare('SELECT received_at,trigger_type,collection_id,item_id,signed,action,detail FROM webhook_log ORDER BY id DESC LIMIT 20').all(),
    db.prepare('SELECT MAX(received_at) AS last, SUM(signed) AS signedN, COUNT(*) AS n FROM webhook_log').first(),
  ]);
  const byCol = new Map((rows.results || []).map(r => [r.collection_id, r]));
  const fact = Object.fromEntries((facts.results || []).map(f => [f.k, { ...JSON.parse(f.v_json), at: f.at }]));
  const names = new Map((cols.results || []).map(c => [c.collection_id, c.display_name]));
  const lastRun = (r) => {
    if (!r) return null;
    const rep = r.report_json ? JSON.parse(r.report_json) : {};
    if (rep.problems && rep.problems.length) problems = rep.problems;
    const drift = { added: 0, changed: 0, removed: 0 };
    for (const pc of Object.values(rep.perCollection || {})) { drift.added += pc.added; drift.changed += pc.changed; drift.removed += pc.removed; }
    return { runId: r.run_id, status: r.status, by: r.by_who, started: r.started_at, finished: r.finished_at, drift, errors: rep.errors || [], meta: rep.meta || null };
  };
  const home = {};                                                                     // v1.1.0
  for (const t of HOME_TABLES) {
    try {
      const r = await db.prepare("SELECT COUNT(*) AS n, SUM(is_archived) AS removed, SUM(publisher_id='') AS noPublisher, SUM(title_admin_id='') AS noTitle, " +
        'MAX(updated_at) AS lastChange FROM ' + t).first();
      const c = await db.prepare('SELECT COUNT(*) AS n, MAX(at) AS last FROM change_log WHERE table_name=?').bind(t).first();
      home[t] = { rows: r.n, removed: r.removed || 0, rowsWithoutTitle: r.noTitle || 0, rowsWithoutPublisher: r.noPublisher || 0,
        lastChange: r.lastChange, changeLog: { entries: c.n, last: c.last } };
    } catch (e) { home[t] = { error: e.message }; }
  }
  // v1.3.0 · the save path, the trailing copy and changes made outside ix-content
  let settingsKv = null;
  try { settingsKv = env.IX_KV ? await env.IX_KV.get(KV_KEYS.settings, 'json') : null; } catch (_) {}
  const savePath = {};
  for (const t of HOME_TABLES) savePath[t] = settingsKv && settingsKv.savePath && settingsKv.savePath[t] === 'd1' ? 'd1' : 'webflow';
  let outbox = null, outside = null;
  try {
    const w = await db.prepare('SELECT COUNT(*) AS n, MIN(queued_at) AS oldest FROM wf_outbox WHERE done_at IS NULL').first();
    const f = await db.prepare('SELECT table_name,row_id,tries,last_error,last_try_at FROM wf_outbox WHERE done_at IS NULL AND tries>0 ORDER BY tries DESC, seq LIMIT 10').all();
    outbox = { waiting: w ? w.n : 0, oldestWaiting: w ? w.oldest : null, failing: f.results || [],
      lastDrain: fact['outbox:last'] ? { at: fact['outbox:last'].at, by: fact['outbox:last'].by, ok: fact['outbox:last'].ok, rows: fact['outbox:last'].rows,
        created: fact['outbox:last'].created, updated: fact['outbox:last'].updated, deleted: fact['outbox:last'].deleted, failed: fact['outbox:last'].failed,
        errors: (fact['outbox:last'].errors || []).slice(0, 5) } : null };
    const since = new Date(now - 7 * 86400e3).toISOString();
    const c = await db.prepare("SELECT COUNT(*) AS n FROM webhook_log WHERE action='outside' AND received_at>=?").bind(since).first();
    const r = await db.prepare("SELECT received_at,collection_id,item_id,detail FROM webhook_log WHERE action='outside' ORDER BY id DESC LIMIT 10").all();
    outside = { last7Days: c ? c.n : 0, recent: (r.results || []).map(x => ({ ...x, collection: names.get(x.collection_id) || x.collection_id })) };
  } catch (e) { outbox = { error: 'schema v1.4.0 not applied? ' + e.message }; }
  delete fact['outbox:lock'];
  const out = {
    ok: true, version: VERSION, at: iso(),
    savePath, outbox, outside,
    home,
    site: {
      items: fact.items ? { inUse: fact.items.inUse, cap: fact.items.cap, left: fact.items.left, countedAt: fact.items.at } : 'not counted yet (first nightly or backfill run)',
      collections: fact.collections ? { inUse: fact.collections.inUse, cap: fact.collections.cap, left: fact.collections.left, countedAt: fact.collections.at } : 'not counted yet',
    },
    lastNightly: lastRun(nightly),
    lastBackfill: lastRun(backfill),
    unfinishedRuns: (running.results || []),
    webhooks: {
      registered: fact.webhooks || 'not registered yet',
      lastReceivedAt: signed && signed.last || null,
      callsLogged: signed ? signed.n : 0,
      signatureSeen: signed && signed.n ? (signed.signedN > 0) : null,
      pendingReReads: pending ? pending.n : 0,
      recent: (hooks.results || []).map(h => ({ ...h, collection: names.get(h.collection_id) || h.collection_id, signed: !!h.signed })),
    },
    collections: (cols.results || []).map(c => {
      const r = byCol.get(c.collection_id) || { n: 0, noTitle: 0, noPublisher: 0, drafts: 0, archived: 0 };
      const ten = c.tenancy_json ? JSON.parse(c.tenancy_json) : null;
      return {
        name: c.display_name, id: c.collection_id,
        d1Rows: r.n, webflowTotal: c.webflow_total, matches: c.webflow_total == null ? null : r.n === c.webflow_total,
        lastFullCheck: c.last_full_check, copyAgeMinutes: c.last_full_check ? Math.round((now - Date.parse(c.last_full_check)) / 60000) : null,
        lastWebhookChange: c.last_change,
        drafts: r.drafts || 0, archived: r.archived || 0,
        // null = this collection has no title (or publisher) link at all, so there is nothing to miss
        rowsWithoutTitle: ten && (ten.self === 'titleAdmin' || ten.titleAdmin || ten.plan || ten.self === 'plan') ? (r.noTitle || 0) : null,
        rowsWithoutPublisher: ten && (ten.self === 'publisher' || ten.publisher || ten.titleAdmin || ten.plan || ten.self === 'titleAdmin' || ten.self === 'plan') ? (r.noPublisher || 0) : null,
        tenancy: ten ? { self: ten.self, titleAdmin: ten.titleAdmin && ten.titleAdmin.slug, publisher: ten.publisher && ten.publisher.slug, plan: ten.plan && ten.plan.slug, notes: ten.notes } : null,
      };
    }).sort((a, b) => String(a.name).localeCompare(String(b.name))),
    copyListProblems: problems,
    readSwitch: reads,
  };
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.4.0 · AI STUDIO: standing instructions per title and field, and which saved words AI wrote
// ─────────────────────────────────────────────────────────────────────────────────────────
const AI_TYPES = ['article', 'ad', 'event', 'realestate', 'newsletter'];   // HC-P-B1-7; v1.7.4 newsletter (IPP Words)
const AI_FIELD = /^[A-Za-z][A-Za-z0-9_]{0,40}$/;                 // HC-P-B1-6
const AI_HASH = /^[0-9a-f]{6,16}$/;                              // HC-P-B1-6
const AI_TEXT_MAX = 2000;                                        // HC-P-B1-6
async function aiGate(request, env, action) {
  const gate = await permit(env, request, action, null);
  if (!gate.ok) throw httpErr(gate.status, gate.why);
  return gate.who;
}
async function aiStandingGet(request, env, url) {
  await aiGate(request, env, 'ai.read');
  const taId = url.searchParams.get('taId') || '', type = url.searchParams.get('type') || 'article';
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (AI_TYPES.indexOf(type) < 0) throw httpErr(400, 'type must be one of ' + AI_TYPES.join(', ') + '.');
  const r = await needDb(env).prepare('SELECT field, text, updated_at, updated_by FROM ai_standing WHERE title_admin_id=? AND asset_type=? ORDER BY field').bind(taId, type).all();
  return { ok: true, taId, type, rows: (r.results || []).map(x => ({ field: x.field, text: x.text, updatedAt: x.updated_at, by: x.updated_by })), meta: { version: VERSION } };
}
async function aiStandingPost(request, env) {
  const who = await aiGate(request, env, 'ai.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, type, field, text }.');
  const taId = String(b.taId || ''), type = String(b.type || 'article'), field = String(b.field || ''), text = String(b.text == null ? '' : b.text).trim();
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (AI_TYPES.indexOf(type) < 0) throw httpErr(400, 'type must be one of ' + AI_TYPES.join(', ') + '.');
  if (!AI_FIELD.test(field)) throw httpErr(400, 'field must be a form field name, such as name or teaser.');
  if (text.length > AI_TEXT_MAX) throw httpErr(400, 'A standing instruction may be at most ' + AI_TEXT_MAX + ' characters; this one is ' + text.length + '.');
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  if (!text) {
    await db.prepare('DELETE FROM ai_standing WHERE title_admin_id=? AND asset_type=? AND field=?').bind(taId, type, field).run();
    return { ok: true, taId, type, field, row: null, meta: { version: VERSION } };
  }
  await db.prepare('INSERT INTO ai_standing (title_admin_id, asset_type, field, text, updated_at, updated_by) VALUES (?,?,?,?,?,?) ' +
    'ON CONFLICT (title_admin_id, asset_type, field) DO UPDATE SET text=excluded.text, updated_at=excluded.updated_at, updated_by=excluded.updated_by')
    .bind(taId, type, field, text, at, by).run();
  return { ok: true, taId, type, field, row: { field, text, updatedAt: at, by }, meta: { version: VERSION } };
}
async function aiMarksGet(request, env, url) {
  await aiGate(request, env, 'ai.read');
  const itemId = url.searchParams.get('itemId') || '';
  if (!ID24.test(itemId)) throw httpErr(400, 'itemId (a Webflow item id) is required.');
  const r = await needDb(env).prepare('SELECT field, hash FROM ai_marks WHERE item_id=? ORDER BY field').bind(itemId).all();
  return { ok: true, itemId, rows: (r.results || []).map(x => ({ field: x.field, hash: x.hash })), meta: { version: VERSION } };
}
async function aiMarksPost(request, env) {
  await aiGate(request, env, 'ai.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { itemId, taId, set: [ { field, hash } ], clear: [ field ] }.');
  const itemId = String(b.itemId || ''), taId = String(b.taId || '');
  if (!ID24.test(itemId)) throw httpErr(400, 'itemId (a Webflow item id) is required.');
  if (taId && !ID24.test(taId)) throw httpErr(400, 'taId must be a TITLES-ADMIN id.');
  const set = Array.isArray(b.set) ? b.set : [], clear = Array.isArray(b.clear) ? b.clear : [];
  const db = needDb(env), at = new Date().toISOString(), stmts = [];
  for (const x of set) {
    const field = String((x && x.field) || ''), hash = String((x && x.hash) || '').toLowerCase();
    if (!AI_FIELD.test(field) || !AI_HASH.test(hash)) throw httpErr(400, 'Each set entry needs a field name and a hash: ' + JSON.stringify(x));
    stmts.push(db.prepare('INSERT INTO ai_marks (item_id, field, hash, title_admin_id, updated_at) VALUES (?,?,?,?,?) ' +
      'ON CONFLICT (item_id, field) DO UPDATE SET hash=excluded.hash, title_admin_id=excluded.title_admin_id, updated_at=excluded.updated_at').bind(itemId, field, hash, taId || null, at));
  }
  for (const f of clear) {
    const field = String(f || '');
    if (!AI_FIELD.test(field)) throw httpErr(400, 'Each clear entry is a field name: ' + JSON.stringify(f));
    stmts.push(db.prepare('DELETE FROM ai_marks WHERE item_id=? AND field=?').bind(itemId, field));
  }
  if (stmts.length) await db.batch(stmts);
  return { ok: true, itemId, set: set.length, cleared: clear.length, meta: { version: VERSION } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.5.0 · PRINT ADS INVENTORY (Ad Maker Build S6): tiles per customer, one check per Allocator print-ad row
// ─────────────────────────────────────────────────────────────────────────────────────────
const PA_ALLOC = /^[A-Za-z0-9:_.-]{1,120}$/;                     // HC-P-AMS6-16 · an ALLOCATIONS id, or the page's slug: fallback
const PA_FP = /^[0-9a-f]{16}$/;                                  // HC-P-AMS6-16
const PA_REMOVE_MAX = 50;                                        // HC-P-AMS6-16
const PA_NAME_MAX = 200;                                         // HC-P-AMS6-16
function paStr(v, max) { return String(v == null ? '' : v).trim().slice(0, max || PA_NAME_MAX); }
function paBox(b) {
  if (!b || typeof b !== 'object') return null;
  const n = k => Number(b[k]);
  const x = n('x'), y = n('y'), w = n('w'), h = n('h');
  if (![x, y, w, h].every(Number.isFinite)) return null;
  if (x < 0 || y < 0 || w <= 0.005 || h <= 0.005 || x + w > 1.0001 || y + h > 1.0001) return null;
  const r = v => Math.round(v * 10000) / 10000;
  return { x: r(x), y: r(y), w: r(w), h: r(h) };
}
function paId() { const a = new Uint8Array(12); crypto.getRandomValues(a); return Array.from(a, b => b.toString(16).padStart(2, '0')).join(''); }
function paCheckOut(c) {
  let box = null, task = null;
  try { box = c.box_json ? JSON.parse(c.box_json) : null; } catch (_) {}
  try { task = c.task_json ? JSON.parse(c.task_json) : null; } catch (_) {}
  return { allocId: c.alloc_id, taId: c.title_admin_id, publisherId: c.publisher_id, issueKey: c.issue_key, issueName: c.issue_name, pdfUrl: c.pdf_url,
    pdfPage: c.pdf_page, page: c.page, size: c.ad_size, readName: c.read_name, box, customerId: c.customer_id, customerName: c.customer_name,
    adId: c.ad_id, keep: !!c.keep, task, checkedAt: c.checked_at, by: c.checked_by };
}
async function paChecksGet(request, env, url) {
  await aiGate(request, env, 'printads.read');
  const taId = url.searchParams.get('taId') || '';
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  const r = await needDb(env).prepare('SELECT * FROM print_ad_checks WHERE title_admin_id=? ORDER BY page, alloc_id').bind(taId).all();
  return { ok: true, taId, rows: (r.results || []).map(paCheckOut), meta: { version: VERSION } };
}
async function paTiles(db, where, bind) {
  const ads = ((await db.prepare('SELECT * FROM print_ads WHERE ' + where + ' AND removed_at IS NULL').bind(...bind).all()).results) || [];
  if (!ads.length) return [];
  const byId = new Map(ads.map(a => [a.id, { id: a.id, customerId: a.customer_id, customerName: a.customer_name, fp: a.fp || null, createdAt: a.created_at, runs: [] }]));
  for (const part of chunk([...byId.keys()], 80)) {
    const q = 'SELECT * FROM print_ad_checks WHERE ad_id IN (' + part.map(() => '?').join(',') + ')';
    const rs = ((await db.prepare(q).bind(...part).all()).results) || [];
    for (const c of rs) {
      const t = byId.get(c.ad_id); if (!t) continue;
      const o = paCheckOut(c);
      t.runs.push({ allocId: o.allocId, taId: o.taId, issueKey: o.issueKey, issueName: o.issueName, pdfUrl: o.pdfUrl, pdfPage: o.pdfPage, page: o.page, size: o.size, box: o.box, checkedAt: o.checkedAt });
    }
  }
  const key = r => String(r.issueKey || '') + '|' + String(r.checkedAt || '');
  const tiles = [...byId.values()];
  tiles.forEach(t => t.runs.sort((a, b) => key(b).localeCompare(key(a))));
  tiles.sort((a, b) => key(b.runs[0] || { checkedAt: b.createdAt }).localeCompare(key(a.runs[0] || { checkedAt: a.createdAt })));
  return tiles;
}
// ── v1.5.1 · a customer's headshot ─────────────────────────────
const HEADSHOT_FIELD = 'headshot', CUSTOMERS_SLUG = 'customers';   // HC-P-AMS6-24
async function customersCid(db) {
  const all = (await db.prepare('SELECT collection_id, slug, display_name FROM collections ORDER BY copied DESC').all()).results || [];
  const letters = v => String(v || '').toLowerCase().replace(/[^a-z]/g, '');                // v1.7.12: "🛡️ CUSTOMERS"
  const r = all.find(c => letters(c.slug) === CUSTOMERS_SLUG) || all.find(c => letters(c.display_name) === CUSTOMERS_SLUG);
  if (!r || !r.collection_id) throw httpErr(500, 'The CUSTOMERS collection is not in ix-content\'s collections list yet. Run a sync, then try again.');
  return r.collection_id;
}
function linkOf(v) { return v && typeof v === 'object' ? String(v.url || '') : String(v || ''); }
async function headshotGet(request, env, url) {
  await aiGate(request, env, 'printads.read');
  const id = url.searchParams.get('id') || '';
  if (!ID24.test(id)) throw httpErr(400, 'id (a CUSTOMERS id) is required.');
  const cfg = await loadConfig(env), db = needDb(env), cid = await customersCid(db);
  const pacer = new Pacer(env, cfg.s, { maxCalls: 3 });
  const r = await pacer.call('/collections/' + cid + '/items/' + id);
  if (!r.data) throw httpErr(404, 'No CUSTOMERS item ' + id + '.');
  return { ok: true, customerId: id, headshot: linkOf((r.data.fieldData || {})[HEADSHOT_FIELD]), meta: { version: VERSION } };
}
async function headshotPost(request, env) {
  await aiGate(request, env, 'printads.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { customerId, url }.');
  const id = String(b.customerId || ''), link = String(b.url || '');
  if (!ID24.test(id)) throw httpErr(400, 'customerId (a CUSTOMERS id) is required.');
  if (!/^https:\/\/([a-z0-9-]+\.)*ucarecdn\.com\/[^\s]+$/i.test(link)) throw httpErr(400, 'url must be an https Uploadcare (ucarecdn.com) link.');
  const cfg = await loadConfig(env), db = needDb(env), cid = await customersCid(db);
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 6 });
  const body = { fieldData: { [HEADSHOT_FIELD]: link } };
  let where = 'live';
  try { const lv = await pacer.call('/collections/' + cid + '/items/' + id + '/live', { method: 'PATCH', body }); if (lv.status === 404) where = 'staged'; }
  catch (e) { if (!e || !(e.wfStatus === 409 || e.wfStatus === 400)) throw e; where = 'staged'; }   // never published: write the staged item
  if (where === 'staged') await pacer.call('/collections/' + cid + '/items/' + id, { method: 'PATCH', body });
  const back = await pacer.call('/collections/' + cid + '/items/' + id + (where === 'live' ? '/live' : ''));
  const got = back.data ? linkOf((back.data.fieldData || {})[HEADSHOT_FIELD]) : '';
  if (got !== link) throw httpErr(502, 'Webflow did not keep the headshot on CUSTOMERS ' + id + ' (it reads back ' + (got || 'empty') + '). Check the CUSTOMERS field slug is "headshot".');
  return { ok: true, customerId: id, headshot: got, where, meta: { version: VERSION, webflow: pacer.meta() } };
}
async function paTilesGet(request, env, url) {
  await aiGate(request, env, 'printads.read');
  const customerId = url.searchParams.get('customerId') || '', publisherId = url.searchParams.get('publisherId') || '';
  const db = needDb(env);
  if (ID24.test(customerId)) return { ok: true, customerId, tiles: await paTiles(db, 'customer_id=?', [customerId]), meta: { version: VERSION } };
  if (ID24.test(publisherId)) return { ok: true, publisherId, tiles: await paTiles(db, 'publisher_id=?', [publisherId]), meta: { version: VERSION } };
  throw httpErr(400, 'customerId or publisherId (a Webflow id) is required.');
}
async function paSubmit(request, env) {
  const who = await aiGate(request, env, 'printads.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, publisherId, allocId, issue, pdfPage, page, size, box, customerId, customerName, keep, sameAs, fp, task }.');
  const taId = String(b.taId || ''), publisherId = String(b.publisherId || ''), allocId = String(b.allocId || '');
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (!PA_ALLOC.test(allocId)) throw httpErr(400, 'allocId (the Allocator row) is required.');
  if (publisherId && !ID24.test(publisherId)) throw httpErr(400, 'publisherId must be a PUBLISHERS id.');
  const customerId = String(b.customerId || '');
  if (customerId && !ID24.test(customerId)) throw httpErr(400, 'customerId must be a CUSTOMERS id, or empty for "not a customer".');
  const keep = !!b.keep && !!customerId;
  if (b.keep && !customerId) throw httpErr(400, 'Pick or create the customer before keeping the ad on their Print ads tab.');
  if (keep && !publisherId) throw httpErr(400, 'publisherId is required to keep an ad.');
  const box = paBox(b.box);
  if (b.box && !box) throw httpErr(400, 'The box must be x, y, w, h as fractions of the page, inside the page.');
  if (keep && !box) throw httpErr(400, 'Draw the box round the ad before keeping it.');
  const fp = PA_FP.test(String(b.fp || '').toLowerCase()) ? String(b.fp).toLowerCase() : null;
  const issue = b.issue || {}, task = b.task && typeof b.task === 'object' ? b.task : null;
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  const prev = await db.prepare('SELECT * FROM print_ad_checks WHERE alloc_id=?').bind(allocId).first();
  let adId = null, made = false;
  if (keep) {
    const sameAs = String(b.sameAs || '');
    if (sameAs) {
      if (!ID24.test(sameAs)) throw httpErr(400, 'sameAs must be a print ad tile id.');
      const t = await db.prepare('SELECT * FROM print_ads WHERE id=?').bind(sameAs).first();
      if (!t || t.removed_at) throw httpErr(409, 'That tile is no longer on the customer\'s Print ads tab. Pick another, or A new ad.');
      if (t.customer_id !== customerId) throw httpErr(409, 'That tile belongs to another customer.');
      adId = sameAs;
    } else if (prev && prev.ad_id && prev.customer_id === customerId) {
      const n = await db.prepare('SELECT COUNT(*) AS n FROM print_ad_checks WHERE ad_id=? AND alloc_id<>?').bind(prev.ad_id, allocId).first();
      const t = await db.prepare('SELECT removed_at FROM print_ads WHERE id=?').bind(prev.ad_id).first();
      if (t && !t.removed_at && !(n && n.n)) adId = prev.ad_id;   // this row's own tile, made by an earlier Submit: keep using it
    }
    if (!adId) { adId = paId(); made = true; }
  }
  const stmts = [];
  if (made) stmts.push(db.prepare('INSERT INTO print_ads (id, publisher_id, customer_id, customer_name, fp, created_at, created_by, updated_at) VALUES (?,?,?,?,?,?,?,?)')
    .bind(adId, publisherId, customerId, paStr(b.customerName), fp, at, by, at));
  else if (adId) stmts.push(db.prepare('UPDATE print_ads SET customer_name=COALESCE(?, customer_name), fp=COALESCE(fp, ?), updated_at=? WHERE id=?')
    .bind(paStr(b.customerName) || null, fp, at, adId));
  stmts.push(db.prepare('INSERT INTO print_ad_checks (alloc_id, title_admin_id, publisher_id, issue_key, issue_name, pdf_url, pdf_page, page, ad_size, read_name, box_json, customer_id, customer_name, ad_id, keep, task_json, checked_at, checked_by) ' +
    'VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT (alloc_id) DO UPDATE SET title_admin_id=excluded.title_admin_id, publisher_id=excluded.publisher_id, issue_key=excluded.issue_key, ' +
    'issue_name=excluded.issue_name, pdf_url=excluded.pdf_url, pdf_page=excluded.pdf_page, page=excluded.page, ad_size=excluded.ad_size, read_name=excluded.read_name, box_json=excluded.box_json, ' +
    'customer_id=excluded.customer_id, customer_name=excluded.customer_name, ad_id=excluded.ad_id, keep=excluded.keep, task_json=excluded.task_json, checked_at=excluded.checked_at, checked_by=excluded.checked_by')
    .bind(allocId, taId, publisherId || null, paStr(issue.key, 300) || null, paStr(issue.name) || null, paStr(issue.pdfUrl, 600) || null,
      Number.isInteger(b.pdfPage) ? b.pdfPage : null, Number.isInteger(b.page) ? b.page : null, paStr(b.size, 40) || null, paStr(b.readName) || null,
      box ? JSON.stringify(box) : null, customerId || null, paStr(b.customerName) || null, adId, keep ? 1 : 0, task ? JSON.stringify(task).slice(0, 2000) : null, at, by));
  // A tile only this row had made goes when the row moves away from it (a changed answer, not a Remove).
  if (prev && prev.ad_id && prev.ad_id !== adId) {
    stmts.push(db.prepare('DELETE FROM print_ads WHERE id=? AND removed_at IS NULL AND NOT EXISTS (SELECT 1 FROM print_ad_checks WHERE ad_id=? AND alloc_id<>?)')
      .bind(prev.ad_id, prev.ad_id, allocId));
  }
  await db.batch(stmts);
  const c = await db.prepare('SELECT * FROM print_ad_checks WHERE alloc_id=?').bind(allocId).first();
  return { ok: true, check: paCheckOut(c), tileId: adId, madeTile: made, meta: { version: VERSION } };
}
async function paRemove(request, env) {
  const who = await aiGate(request, env, 'printads.write');
  const b = await request.json().catch(() => null);
  const ids = [...new Set((b && Array.isArray(b.ids) ? b.ids : []).map(String))];
  if (!ids.length) throw httpErr(400, 'Send JSON: { ids: [ tileId ] }.');
  if (ids.length > PA_REMOVE_MAX) throw httpErr(400, 'At most ' + PA_REMOVE_MAX + ' tiles at a time.');
  if (!ids.every(x => ID24.test(x))) throw httpErr(400, 'Each id must be a print ad tile id.');
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  await db.batch(ids.map(id => db.prepare('UPDATE print_ads SET removed_at=?, removed_by=?, updated_at=? WHERE id=? AND removed_at IS NULL').bind(at, by, at, id)));
  return { ok: true, removed: ids, meta: { version: VERSION } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// NEWSLETTER WRITE (v1.6.0) — Scenario 124's nlmeta and splash, without Make. See the v1.6.0 header.
// ─────────────────────────────────────────────────────────────────────────────────────────
const NL_WRITE_OPS = { nlmeta: { publish: true }, splash: { publish: false } };   // HC-P-MC2-2
const NL_WRITE_MAX = 20;                                                          // HC-P-MC2-3
const NL_SLUG = /^[a-z0-9][a-z0-9-]{0,99}$/;

async function newsletterWriteRoute(request, env) {
  const gate = await permit(env, request, 'newsletter.write', null);
  if (!gate.ok) return { status: gate.status, body: { ok: false, error: gate.why } };
  const by = gate.who.email || gate.who.memberId;
  const b = await request.json().catch(() => null);
  if (!b || typeof b !== 'object') return { status: 400, body: { ok: false, error: 'Send JSON: { op, ops: [ { id, body: { fieldData } } ] }. Nothing was sent.' } };
  const op = String(b.op || '').trim();
  const batchId = String(b.batchId || '').slice(0, 80);
  const taId = ID24.test(String(b.taId || '')) ? String(b.taId) : null;
  const base = { batchId, op, taId };
  const bad = why => ({ status: 400, body: { ...base, ok: false, error: why + ' Nothing was sent.', results: [], meta: { version: VERSION } } });
  if (!NL_WRITE_OPS[op]) return bad('op must be one of: ' + Object.keys(NL_WRITE_OPS).join(', ') + '.');
  const raw = Array.isArray(b.ops) ? b.ops : (b.batch && Array.isArray(b.batch.ops) ? b.batch.ops : null);
  if (!raw || !raw.length) return bad('ops is empty.');
  if (raw.length > NL_WRITE_MAX) return bad('At most ' + NL_WRITE_MAX + ' ops a call; this one has ' + raw.length + '.');
  const ops = [];
  for (let k = 0; k < raw.length; k++) {
    const o = raw[k] || {}, n = k + 1;
    const id = String(o.id || '').trim();
    if (!ID24.test(id)) return bad('Op ' + n + ' has no NEWSLETTER id.');
    let body = o.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { return bad('Op ' + n + ': body is not JSON.'); } }
    const fd = body && typeof body === 'object' ? body.fieldData : null;
    if (!fd || typeof fd !== 'object' || Array.isArray(fd) || !Object.keys(fd).length) return bad('Op ' + n + ' carries no fieldData.');
    const slugs = Object.keys(fd), badSlug = slugs.find(s => !NL_SLUG.test(s));
    if (badSlug) return bad('Op ' + n + ': "' + badSlug.slice(0, 60) + '" is not a field slug.');
    const fImage = o.fImage == null || o.fImage === '' ? '' : String(o.fImage);
    if (fImage && !NL_SLUG.test(fImage)) return bad('Op ' + n + ': fImage is not a field slug.');
    ops.push({ i: n, id, fd, fImage });
  }
  const cfg = await loadConfig(env);
  const y = cfg.home && cfg.home.nl_blocks && cfg.home.nl_blocks.hydrate;
  const cid = y && y.newsletterCollectionId;
  if (!ID24.test(cid || '')) return { status: 500, body: { ...base, ok: false, error: KV_KEYS.home + '.nl_blocks.hydrate.newsletterCollectionId is missing. Nothing was sent.', results: [], meta: { version: VERSION } } };

  // 1 · the release lock, once per NEWSLETTER
  const lock = await newsletterGate(env, cfg, op, ops);
  if (!lock.ok) {
    return { status: lock.status, body: { ...base, ok: false, error: lock.error, released: !!lock.released, hold: !!lock.hold, issueSent: !!lock.issueSent,
      ...(lock.words ? { words: lock.words } : {}), results: [], meta: { version: VERSION, by, releaseCheck: lock.meta } } };
  }

  // 2 · write, staged item by item
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: ops.length * 3 + 6 });
  const results = [];
  for (const o of ops) {
    const r = { i: o.i, ok: false, id: o.id };
    try {
      await pacer.call('/collections/' + cid + '/items/' + o.id, { method: 'PATCH', body: { fieldData: o.fd } });
      r.sent = true;
    } catch (e) {
      r.sent = e && e.unsure ? 'unsure' : false;
      r.error = (e && e.unsure ? 'Webflow gave no clear answer, so the change may have landed: ' : 'Webflow refused the write: ') + ((e && e.message) || e);
    }
    results.push(r);
  }
  // nlmeta publishes what it wrote (one call); splash stays staged (as 124)
  const wrote = results.filter(r => r.sent === true).map(r => r.id);
  let publish = null;
  if (NL_WRITE_OPS[op].publish && wrote.length) {
    try { const pr = await publishItems(pacer, cid, [...new Set(wrote)]); publish = { ok: true, tries: pr.publishTries || 1 }; }
    catch (e) { publish = { ok: false, error: (e && e.message) || String(e) }; }
  }

  // 3 · read back (TOAST-TRUTH). When two ops of one call write the same field of the same item, the later one wins in
  // Webflow, so the earlier op's value for that field is not expected to read back (it is named in superseded).
  const lastWriter = new Map();
  for (const r of results) { if (r.sent === false) continue; const o = ops[r.i - 1]; for (const slug of Object.keys(o.fd)) lastWriter.set(o.id + '|' + slug, o.i); }
  const items = new Map();
  for (const r of results) {
    if (r.sent === false) continue;                                       // refused: nothing to read
    const o = ops[r.i - 1];
    let item = items.get(o.id);
    if (item === undefined) {
      try { const g = await pacer.call('/collections/' + cid + '/items/' + o.id); item = g.status === 404 ? null : (g.data || null); }
      catch (e) { item = { readFail: (e && e.message) || String(e) }; }
      items.set(o.id, item);
    }
    if (!item) { r.error = (r.error ? r.error + ' ' : '') + 'The NEWSLETTER ' + o.id + ' was not found when read back.'; continue; }
    if (item.readFail) { r.error = (r.error ? r.error + ' ' : '') + 'It could not be read back: ' + item.readFail; continue; }
    const got = item.fieldData || {};
    r.fieldData = {};
    const missed = [], superseded = [];
    for (const [slug, v] of Object.entries(o.fd)) {
      r.fieldData[slug] = got[slug] === undefined ? null : got[slug];
      const last = lastWriter.get(o.id + '|' + slug);
      if (last !== o.i) { superseded.push(slug + ' (op ' + last + ')'); continue; }
      if (!nlSame(v, got[slug])) missed.push(slug);
    }
    if (superseded.length) r.superseded = superseded;
    if (o.fImage) r.fieldData.asset = picOf(got[o.fImage]);
    if (missed.length) { r.error = (r.sent === 'unsure' ? r.error + ' ' : '') + 'The NEWSLETTER did not keep ' + missed.join(', ') + '.'; continue; }
    r.ok = true; r.sent = true; delete r.error;                           // an unsure write that reads back is a write
    if (publish) {
      r.published = !!publish.ok;
      if (!publish.ok) r.warning = 'Saved, but Webflow did not publish it: ' + publish.error;
    }
  }
  results.forEach(r => { if (r.error) r.err = r.error; });                // 124's pages read err
  const allOk = results.every(r => r.ok);
  return { status: allOk ? 200 : 207, body: { ...base, ok: allOk, results,
    meta: { version: VERSION, by, collection: 'NEWSLETTER', published: publish, releaseCheck: lock.meta, webflow: pacer.meta() } } };
}

// The release lock for a NEWSLETTER write: ix-issue-data POST /release-check { op, batch } (the form 124 used), one call
// per NEWSLETTER id so every issue the call touches is checked. 409 refuses; 503 / checked:false lets the write through
// and is named in meta; 401 / 500 is a set-up fault and refuses.
async function newsletterGate(env, cfg, op, ops) {
  const byNl = new Map();
  for (const o of ops) { if (!byNl.has(o.id)) byNl.set(o.id, []); byNl.get(o.id).push({ id: o.id, body: { fieldData: o.fd } }); }
  const meta = { calls: 0, notChecked: 0 };
  for (const [nlId, list] of byNl) {
    meta.calls++;
    let r;
    try { r = await issueData(env, cfg, '/release-check', { method: 'POST', body: { op, batch: { ops: list } }, timeoutMs: 25000 }); }
    catch (e) {
      if (e && e.status === 500) return { ok: false, status: 500, error: e.message + ' Nothing was sent.', meta };
      meta.notChecked++; meta.note = 'ix-issue-data did not answer; the lock was not checked for ' + nlId + ' (' + ((e && e.message) || e) + ')'; continue;
    }
    const d = r.data || {};
    if (r.status === 401 || r.status === 500) return { ok: false, status: 500, error: 'The release check could not run: ix-issue-data answered ' + r.status + ' (' + (d.error || r.text.slice(0, 120)) + '). Check ISSUE_DATA_KEY on ix-content and IX_SERVICE_KEY on ix-issue-data. Nothing was sent.', meta };
    if (r.status === 409) return { ok: false, status: 409, error: d.error || 'This issue is released.', released: !!d.released, hold: !!d.hold, issueSent: !!d.sent, words: Array.isArray(d.words) ? d.words : null, meta };
    if (r.status === 503 || d.checked === false) { meta.notChecked++; meta.note = 'Webflow was busy; the lock was not checked for ' + nlId; continue; }
    if (r.status !== 200) return { ok: false, status: 502, error: 'The release check failed: ix-issue-data answered ' + r.status + '. Nothing was sent.', meta };
    if (d.stampsOnly) meta.stampsOnly = true;
  }
  return { ok: true, meta };
}

// Does the value Webflow holds match the value sent? (HC-P-MC2-4)
function picOf(v) { return v && typeof v === 'object' && !Array.isArray(v) ? (v.url || v.id || '') : (v == null ? '' : v); }
function nlSame(sent, got) {
  const blank = v => v == null || v === '' || (Array.isArray(v) && !v.length);
  if (blank(sent) || blank(got)) return blank(sent) && blank(got);
  const one = v => (v && typeof v === 'object') ? String(v.url || v.id || JSON.stringify(v)) : String(v);
  if (Array.isArray(sent) || Array.isArray(got)) {
    const a = [].concat(sent).map(one).sort(), g = [].concat(got).map(one).sort();
    return a.length === g.length && a.every((x, k) => x === g[k]);
  }
  if (typeof sent === 'boolean' || typeof got === 'boolean') return String(sent) === String(got);
  if (typeof sent === 'number' || typeof got === 'number') return Number(sent) === Number(got);
  const s = one(sent).trim(), g = one(got).trim();
  if (s === g) return true;
  const ISO = /^\d{4}-\d{2}-\d{2}T/;
  if (ISO.test(s) && ISO.test(g)) return Date.parse(s) === Date.parse(g);
  return s.replace(/\s+/g, ' ') === g.replace(/\s+/g, ' ');
}

async function health(env) {
  const out = { ok: true, version: VERSION, bindings: {
    IX_DB: !!(env.IX_DB && env.IX_DB.prepare), IX_KV: !!env.IX_KV, MEMBERS: !!(env.MEMBERS && env.MEMBERS.fetch), WEBFLOW_TOKEN: !!env.WEBFLOW_TOKEN,
    ISSUE_DATA: !!(env.ISSUE_DATA && env.ISSUE_DATA.fetch), ISSUE_DATA_KEY: !!env.ISSUE_DATA_KEY, FILES: !!(env.FILES && env.FILES.get),          // v1.2.0 (HC-P-CH4-6)
  } };
  // ISSUE_DATA may be replaced by contentHome.settings.issueDataUrl; the key is always needed.
  let issueDataUrl = null;
  try { const s = env.IX_KV ? await env.IX_KV.get(KV_KEYS.settings, 'json') : null; issueDataUrl = s && s.issueDataUrl ? String(s.issueDataUrl) : null; } catch (_) {}
  out.issueData = out.bindings.ISSUE_DATA ? 'service binding' : (issueDataUrl ? 'url ' + issueDataUrl : 'missing: set the ISSUE_DATA binding or contentHome.settings.issueDataUrl');
  if (out.bindings.IX_DB) {
    try {
      const r = await env.IX_DB.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
      const have = new Set((r.results || []).map(x => x.name));
      const missing = SCHEMA_TABLES.filter(t => !have.has(t));
      const missingColumns = [];                                                     // v1.1.0
      for (const [t, cols] of Object.entries(SCHEMA_COLUMNS)) {
        if (!have.has(t)) continue;
        const c = await env.IX_DB.prepare('SELECT name FROM pragma_table_info(?)').bind(t).all();
        const hc = new Set((c.results || []).map(x => x.name));
        cols.forEach(k => { if (!hc.has(k)) missingColumns.push(t + '.' + k); });
      }
      out.schema = missing.length || missingColumns.length ? { ok: false, missing, missingColumns } : { ok: true, tables: SCHEMA_TABLES.length };
    } catch (e) { out.schema = { ok: false, error: e.message }; }
  }
  if (out.bindings.IX_KV) {
    out.kv = {};
    for (const [k, key] of Object.entries(KV_KEYS)) {
      try { const v = await env.IX_KV.get(key, 'json'); out.kv[key] = v == null ? 'missing' : (Array.isArray(v) ? v.length + ' entries' : 'present'); }
      catch (e) { out.kv[key] = 'not valid JSON'; }
    }
  }
  try {                                                                              // v1.3.0
    const s = env.IX_KV ? await env.IX_KV.get(KV_KEYS.settings, 'json') : null;
    out.savePath = {}; for (const t of HOME_TABLES) out.savePath[t] = s && s.savePath && s.savePath[t] === 'd1' ? 'd1' : 'webflow';
    out.outboxCron = (s && s.outboxCron) || DEFAULTS.outboxCron;
  } catch (_) {}
  const need = ['IX_DB', 'IX_KV', 'MEMBERS', 'WEBFLOW_TOKEN', 'ISSUE_DATA_KEY'];
  out.ok = need.every(k => out.bindings[k]) && !out.issueData.startsWith('missing') && !!(out.schema && out.schema.ok) && !!out.kv && !Object.values(out.kv).some(v => v === 'missing' || v === 'not valid JSON');
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// SMALL HELPERS
// ─────────────────────────────────────────────────────────────────────────────────────────
function corsHeaders(origin, allowed) {
  const h = { 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '600' };
  if (origin && allowed.includes(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}
// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.1 · A TITLE'S PRINT SCHEDULE: add the next print issue (TITLES-ADMIN print-issue-plan-json)
// ─────────────────────────────────────────────────────────────────────────────────────────
const PRINT_PLAN_FIELD = 'print-issue-plan-json';                // HC-P-C1-6 · the field Print Issues reads (data-issue-plan)
function ppParse(raw) {
  if (raw == null || String(raw).trim() === '') return [];
  let a; try { a = JSON.parse(String(raw)); } catch (_) { throw httpErr(409, 'This title\'s print schedule (' + PRINT_PLAN_FIELD + ') is not valid JSON, so nothing was added. Fix it in Webflow first.'); }
  if (!Array.isArray(a)) throw httpErr(409, 'This title\'s print schedule (' + PRINT_PLAN_FIELD + ') is not a list, so nothing was added. Fix it in Webflow first.');
  return a;
}
async function printPlanAdd(request, env) {
  await aiGate(request, env, 'printplan.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, name, y, m }.');
  const taId = String(b.taId || ''), name = String(b.name || '').trim(), y = Number(b.y), m = Number(b.m);
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (!name || name.length > 60) throw httpErr(400, 'name is the print issue\'s name, 1 to 60 characters (e.g. January 2027).');   // HC-P-C1-7
  if (!Number.isInteger(y) || y < 2020 || y > 2100) throw httpErr(400, 'y must be a year from 2020 to 2100.');
  if (!Number.isInteger(m) || m < 1 || m > 12) throw httpErr(400, 'm must be a month, 1 to 12.');
  const cfg = await loadConfig(env), cid = cfg.s && cfg.s.tenancy && cfg.s.tenancy.titlesAdmin;
  if (!ID24.test(cid || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.titlesAdmin is missing.');
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 8 });
  const cur = await pacer.call('/collections/' + cid + '/items/' + taId);
  if (!cur.data) throw httpErr(404, 'No TITLES-ADMIN item ' + taId + '.');
  const plan = ppParse((cur.data.fieldData || {})[PRINT_PLAN_FIELD]);
  const key = x => String(x || '').trim().toLowerCase();
  if (plan.some(e => e && key(e.name) === key(name))) throw httpErr(409, '"' + name + '" is already on this title\'s print schedule. Nothing was added.');
  const next = plan.concat([{ name, y, m }]).sort((a, c) => ((Number(a.y) || 0) - (Number(c.y) || 0)) || ((Number(a.m) || 0) - (Number(c.m) || 0)));
  const text = JSON.stringify(next);
  await pacer.call('/collections/' + cid + '/items/' + taId, { method: 'PATCH', body: { fieldData: { [PRINT_PLAN_FIELD]: text } } });
  let published = true, warning;
  try { await publishItems(pacer, cid, [taId]); } catch (e) { published = false; warning = 'Saved, but Webflow did not publish it yet (' + ((e && e.message) || e) + '). It shows on Print Issues after the next publish.'; }
  const back = await pacer.call('/collections/' + cid + '/items/' + taId);
  const got = ppParse(((back.data || {}).fieldData || {})[PRINT_PLAN_FIELD]);
  if (!got.some(e => e && key(e.name) === key(name) && Number(e.y) === y && Number(e.m) === m))
    throw httpErr(502, 'Webflow did not keep "' + name + '" on the print schedule (it reads back without it). Check ' + PRINT_PLAN_FIELD + ' on TITLES-ADMIN.');
  return { ok: true, taId, added: { name, y, m }, plan: got, published, warning, meta: { version: VERSION, webflow: pacer.meta() } };
}


// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.6 · SEND AREA (Month Plan S2): the title's zips and zip+carrier routes, per edition when needed. Written only by
// the Send area form (T-A Pub Plans and Quill Onboarding), checked here, stored as JSON on TITLES-ADMIN.
const AUD_FIELD = 'send-audience-json';                           // HC-P-MP2-10 · the field the form writes
const AUD_LEGACY = 'send-zip-codes';                              // HC-P-MP2-10 · the old hand-typed text (read for the first fill)
const AUD_EPI = 'editions-per-issue';                             // HC-P-MP2-5 (ix-issue-data's slug)
const AUD_ENTRY = /^\d{5}(-[A-Z]\d{3})?$/;                         // HC-P-MP2-11 · 07481 or 07481-C012
const AUD_MAX = 400;                                               // HC-P-MP2-11 · entries per list
function audParse(v) {
  if (!v || typeof v !== 'string') return null;
  try { const o = JSON.parse(v); return o && typeof o === 'object' ? { all: Array.isArray(o.all) ? o.all : [], editions: (o.editions && typeof o.editions === 'object') ? o.editions : {}, updatedAt: o.updatedAt || null, by: o.by || null } : null; } catch (e) { return null; }
}
function audFromLegacy(txt) {                                      // the same reading as ipp-publish v2.90
  const out = { all: [], editions: {} }; let cur = '';
  String(txt || '').replace(/([A-Za-z])\s*:/g, ' $1: ').split(/[\s,;|]+/).forEach(tk => {
    if (!tk) return; const m = /^([A-Za-z]):$/.exec(tk);
    if (m) { cur = m[1].toUpperCase(); out.editions[cur] = out.editions[cur] || []; return; }
    (cur ? out.editions[cur] : out.all).push(tk.toUpperCase());
  });
  return (out.all.length || Object.keys(out.editions).length) ? out : null;
}
function audEpi(fd) { const n = Number(fd[AUD_EPI]); return Number.isInteger(n) && n > 0 && n <= 26 ? n : null; }
function audRow(item) {
  const fd = item.fieldData || {};
  return { taId: item.id, name: String(fd.name || ''), editionsPerIssue: audEpi(fd), audience: audParse(fd[AUD_FIELD]),
           legacyText: String(fd[AUD_LEGACY] || '').trim() || null, fromLegacy: audFromLegacy(fd[AUD_LEGACY]), hasField: AUD_FIELD in fd };
}
async function audienceGet(request, env, url) {
  await aiGate(request, env, 'audience.read');
  const cfg = await loadConfig(env), cid = cfg.s && cfg.s.tenancy && cfg.s.tenancy.titlesAdmin;
  if (!ID24.test(cid || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.titlesAdmin is missing.');
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 20 });
  const taId = url.searchParams.get('taId') || '';
  if (taId) {
    if (!ID24.test(taId)) throw httpErr(400, 'taId must be a TITLES-ADMIN id.');
    const cur = await pacer.call('/collections/' + cid + '/items/' + taId);
    if (!cur.data) throw httpErr(404, 'No TITLES-ADMIN item ' + taId + '.');
    return { ok: true, title: audRow(cur.data), field: AUD_FIELD, meta: { version: VERSION, webflow: pacer.meta() } };
  }
  const rows = []; let offset = 0;
  for (let i = 0; i < 20; i++) {
    const r = await pacer.call('/collections/' + cid + '/items?limit=100&offset=' + offset);
    const items = (r.data && r.data.items) || [];
    items.forEach(it => { if (!it.isArchived) rows.push(audRow(it)); });
    offset += items.length;
    if (!items.length || offset >= ((r.data && r.data.pagination && r.data.pagination.total) || 0)) break;
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  return { ok: true, titles: rows, field: AUD_FIELD, meta: { version: VERSION, webflow: pacer.meta() } };
}
async function audiencePost(request, env) {
  const who = await aiGate(request, env, 'audience.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, audience: { all: [...], editions: { A: [...] } } }.');
  const taId = String(b.taId || ''), a = b.audience || {};
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  const cfg = await loadConfig(env), cid = cfg.s && cfg.s.tenancy && cfg.s.tenancy.titlesAdmin;
  if (!ID24.test(cid || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.titlesAdmin is missing.');
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 8 });
  const cur = await pacer.call('/collections/' + cid + '/items/' + taId);
  if (!cur.data) throw httpErr(404, 'No TITLES-ADMIN item ' + taId + '.');
  const epi = audEpi(cur.data.fieldData || {});
  const bad = [];
  const clean = (list, where) => {
    if (!Array.isArray(list)) { bad.push(where + ' is not a list'); return []; }
    if (list.length > AUD_MAX) bad.push(where + ' has more than ' + AUD_MAX + ' entries');
    const seen = new Set(), out = [];
    list.forEach(x => { const v = String(x || '').trim().toUpperCase(); if (!v) return;
      if (!AUD_ENTRY.test(v)) bad.push(where + ': "' + v + '" is not a zip (07481) or a zip and carrier route (07481-C012)');
      else if (!seen.has(v)) { seen.add(v); out.push(v); } });
    return out;
  };
  const all = clean(a.all || [], 'Every edition');
  const editions = {};
  Object.keys(a.editions || {}).forEach(k => {
    const L = String(k).trim().toUpperCase();
    if (!/^[A-Z]$/.test(L)) { bad.push('"' + k + '" is not an edition letter'); return; }
    if (epi && L.charCodeAt(0) - 65 >= epi) { bad.push('Edition ' + L + ' is past this title\'s ' + epi + ' edition' + (epi === 1 ? '' : 's') + ' per issue'); return; }
    const list = clean(a.editions[k], 'Edition ' + L);
    if (list.length) editions[L] = list;
  });
  if (!all.length && !Object.keys(editions).length) bad.push('There are no zips at all');
  if (bad.length) throw httpErr(400, 'Not saved: ' + bad.join('; ') + '.');
  const warnings = [], owner = {};
  Object.keys(editions).forEach(L => editions[L].forEach(v => { if (owner[v] && owner[v] !== L) warnings.push(v + ' is in editions ' + owner[v] + ' and ' + L); else owner[v] = L; }));
  const doc = { v: 1, all, editions, updatedAt: new Date().toISOString(), by: (who && who.email) || null };
  await pacer.call('/collections/' + cid + '/items/' + taId, { method: 'PATCH', body: { fieldData: { [AUD_FIELD]: JSON.stringify(doc) } } });
  let published = true;
  try { await publishItems(pacer, cid, [taId]); } catch (e) { published = false; warnings.push('Saved, but Webflow did not publish it yet (' + ((e && e.message) || e) + ')'); }
  const back = await pacer.call('/collections/' + cid + '/items/' + taId);
  const got = audParse(((back.data || {}).fieldData || {})[AUD_FIELD]);
  const same = got && JSON.stringify(got.all) === JSON.stringify(all) && JSON.stringify(got.editions) === JSON.stringify(editions);
  if (!same) throw httpErr(502, 'Webflow did not keep the send area (it reads back different). Check that TITLES-ADMIN has the Plain text field ' + AUD_FIELD + '.');
  return { ok: true, taId, audience: got, published, warnings, meta: { version: VERSION, webflow: pacer.meta() } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.8 · FROM THE ARCHIVES: the title's stamp picture and the shelf's take-off (scoping v0.2 R15, R20, R21)
// ─────────────────────────────────────────────────────────────────────────────────────────
const FTA_TA_DJ = 'design-json', FTA_STAMP_KEY = 'archiveStamp';          // HC-P-FTA-7
const FTA_NOT_FOR_REUSE = 'not-for-reuse';                                  // HC-P-FTA-7
const FTA_ARTICLES_SLUGS = ['articles', 'articles-blog-posts'];             // HC-P-FTA-8
const FTA_UC = /^https:\/\/([a-z0-9-]+\.)?(ucarecd\.net|ucarecdn\.com)\/[0-9a-f-]{36}\/?$/i;
function ftaDJ(raw) {
  if (raw && typeof raw === 'object') return raw;
  const s = String(raw == null ? '' : raw).trim(); if (!s) return {};
  try { const o = JSON.parse(s); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (_) { return null; }
}
async function archiveStampPost(request, env) {
  const who = await aiGate(request, env, 'archives.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, file, fp }.');
  const taId = String(b.taId || ''), file = String(b.file || '').trim(), fp = String(b.fp || '').trim().toLowerCase();
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (!FTA_UC.test(file)) throw httpErr(400, 'file must be the stamp picture\'s Uploadcare link (https://<host>.ucarecd.net/<uuid>/).');
  if (!/^[0-9a-f]{8}$/.test(fp)) throw httpErr(400, 'fp must be the 8-character fingerprint from ix-issue-data /archive-facts.');
  const cfg = await loadConfig(env), cid = cfg.s && cfg.s.tenancy && cfg.s.tenancy.titlesAdmin;
  if (!ID24.test(cid || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.titlesAdmin is missing.');
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 8 });
  const cur = await pacer.call('/collections/' + cid + '/items/' + taId);
  if (!cur.data) throw httpErr(404, 'No TITLES-ADMIN item ' + taId + '.');
  const dj = ftaDJ((cur.data.fieldData || {})[FTA_TA_DJ]);
  if (!dj) throw httpErr(409, 'This title\'s design-json is not valid JSON, so nothing was written. Fix it on TITLES-ADMIN first.');
  const stamp = { file: file.replace(/\/?$/, '/'), fp, at: new Date().toISOString(), by: (who && who.email) || null };
  dj[FTA_STAMP_KEY] = stamp;
  await pacer.call('/collections/' + cid + '/items/' + taId, { method: 'PATCH', body: { fieldData: { [FTA_TA_DJ]: JSON.stringify(dj) } } });
  let published = true, warning;
  try { await publishItems(pacer, cid, [taId]); } catch (e) { published = false; warning = 'Saved, but Webflow did not publish it yet (' + ((e && e.message) || e) + ').'; }
  const back = await pacer.call('/collections/' + cid + '/items/' + taId);
  const got = (ftaDJ(((back.data || {}).fieldData || {})[FTA_TA_DJ]) || {})[FTA_STAMP_KEY] || {};
  if (got.file !== stamp.file || got.fp !== fp) throw httpErr(502, 'Webflow did not keep the archive stamp (it reads back different). Check TITLES-ADMIN ' + FTA_TA_DJ + '.');
  return { ok: true, taId, stamp: got, published, warning, meta: { version: VERSION, webflow: pacer.meta() } };
}
async function articleReusePost(request, env) {
  await aiGate(request, env, 'archives.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { articleId, notForReuse: true | false }.');
  const articleId = String(b.articleId || '');
  if (!ID24.test(articleId)) throw httpErr(400, 'articleId (an ARTICLES id) is required.');
  if (typeof b.notForReuse !== 'boolean') throw httpErr(400, 'notForReuse must be true (take it off the Archives shelf) or false (put it back).');
  const cfg = await loadConfig(env);
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 8 });
  const cols = (await siteCollections(pacer, cfg.s.siteId)).filter(c => FTA_ARTICLES_SLUGS.includes(String(c.slug || '').toLowerCase()));
  if (cols.length !== 1) throw httpErr(500, 'Could not tell which collection is ARTICLES: ' + (cols.length ? cols.map(c => c.slug).join(', ') + ' all match' : 'none of ' + FTA_ARTICLES_SLUGS.join(', ') + ' is a collection slug on this site') + '. Nothing was written.');
  const cid = cols[0].id;
  const cur = await pacer.call('/collections/' + cid + '/items/' + articleId);
  if (!cur.data) throw httpErr(404, 'No ARTICLES item ' + articleId + '.');
  if (!(FTA_NOT_FOR_REUSE in (cur.data.fieldData || {})) && b.notForReuse === false) {
    return { ok: true, articleId, notForReuse: false, published: true, unchanged: true, meta: { version: VERSION, webflow: pacer.meta() } };
  }
  await pacer.call('/collections/' + cid + '/items/' + articleId, { method: 'PATCH', body: { fieldData: { [FTA_NOT_FOR_REUSE]: b.notForReuse } } });
  let published = true, warning;
  if (!cur.data.isDraft) {
    try { await publishItems(pacer, cid, [articleId]); } catch (e) { published = false; warning = 'Saved, but Webflow did not publish it yet (' + ((e && e.message) || e) + ').'; }
  }
  const back = await pacer.call('/collections/' + cid + '/items/' + articleId);
  const got = !!(((back.data || {}).fieldData || {})[FTA_NOT_FOR_REUSE]);
  if (got !== b.notForReuse) throw httpErr(502, 'Webflow did not keep "Not for reuse" (it reads back ' + (got ? 'on' : 'off') + '). Check that ARTICLES has the Switch field ' + FTA_NOT_FOR_REUSE + '.');
  return { ok: true, articleId, notForReuse: got, published, warning, meta: { version: VERSION, webflow: pacer.meta() } };
}

// v1.7.2 · take issues off the schedule (Print Issues offers it only on blank ones)
async function printPlanRemove(request, env) {
  await aiGate(request, env, 'printplan.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { taId, names: [ ... ] }.');
  const taId = String(b.taId || '');
  const names = Array.isArray(b.names) ? b.names.map(x => String(x || '').trim()).filter(Boolean) : [];
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (!names.length || names.length > 60) throw httpErr(400, 'names is a list of 1 to 60 print issue names to take off the schedule.');
  const cfg = await loadConfig(env), cid = cfg.s && cfg.s.tenancy && cfg.s.tenancy.titlesAdmin;
  if (!ID24.test(cid || '')) throw httpErr(500, KV_KEYS.settings + '.tenancy.titlesAdmin is missing.');
  const pacer = new Pacer(env, cfg.s, { burst: true, maxCalls: 8 });
  const cur = await pacer.call('/collections/' + cid + '/items/' + taId);
  if (!cur.data) throw httpErr(404, 'No TITLES-ADMIN item ' + taId + '.');
  const plan = ppParse((cur.data.fieldData || {})[PRINT_PLAN_FIELD]);
  const key = x => String(x || '').trim().toLowerCase();
  const want = new Set(names.map(key));
  const missing = names.filter(n => !plan.some(e => e && key(e.name) === key(n)));
  if (missing.length) throw httpErr(409, 'Not on this title\'s print schedule: ' + missing.join(', ') + '. Nothing was removed.');
  const next = plan.filter(e => !(e && want.has(key(e.name))));
  await pacer.call('/collections/' + cid + '/items/' + taId, { method: 'PATCH', body: { fieldData: { [PRINT_PLAN_FIELD]: JSON.stringify(next) } } });
  let published = true, warning;
  try { await publishItems(pacer, cid, [taId]); } catch (e) { published = false; warning = 'Saved, but Webflow did not publish it yet (' + ((e && e.message) || e) + '). Print Issues shows the change after the next publish.'; }
  const back = await pacer.call('/collections/' + cid + '/items/' + taId);
  const got = ppParse(((back.data || {}).fieldData || {})[PRINT_PLAN_FIELD]);
  const still = got.filter(e => e && want.has(key(e.name))).map(e => e.name);
  if (still.length) throw httpErr(502, 'Webflow still holds ' + still.join(', ') + ' on the print schedule (it reads back with them). Check ' + PRINT_PLAN_FIELD + ' on TITLES-ADMIN.');
  return { ok: true, taId, removed: names, plan: got, published, warning, meta: { version: VERSION, webflow: pacer.meta() } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.0 · DRAFTS (ASF Rethink C1): unfinished articles, events and listings wait here, never in Webflow
// ─────────────────────────────────────────────────────────────────────────────────────────
const DRAFT_KINDS = ['article', 'event', 'listing'];              // HC-P-C1-1
const DRAFT_STATUS = ['ok', 'needs', 'waiting'];                  // HC-P-C1-1 · ok / needs you / waiting
const DRAFT_SAVE_MAX = 50, DRAFT_DELETE_MAX = 100;                // HC-P-C1-2
const DRAFT_DATA_MAX = 400000;                                    // HC-P-C1-2 · characters of data_json in one draft
const DRAFT_KEY = /^[A-Za-z0-9:_.\-]{1,160}$/;                   // an allocation id or an item key
const DRAFT_ID = /^[0-9a-f]{24}$/;
function draftNoTable(e) {
  return e && /no such table: drafts/i.test(String(e.message || e)) ? httpErr(503, 'The drafts table is not in the ix-content database yet. Run the v1.7.0 line of ix-content-schema-v1.7.0.sql in the D1 Console, then try again.') : e;
}
function draftOut(r, full) {
  let needs = [], data;
  try { needs = r.needs_json ? JSON.parse(r.needs_json) : []; } catch (_) {}
  const o = { id: r.id, taId: r.title_admin_id, publisherId: r.publisher_id, kind: r.kind, status: r.status, needs, name: r.name || '',
    allocId: r.alloc_id || null, itemKey: r.item_key || null, printIssue: r.print_issue || null, pages: r.pages || null, planId: r.plan_id || null,
    version: r.version, createdAt: r.created_at, createdBy: r.created_by, updatedAt: r.updated_at, updatedBy: r.updated_by };
  if (full) { try { data = JSON.parse(r.data_json || '{}'); } catch (_) { data = {}; } o.data = data; }
  return o;
}
function draftLog(db, id, action, before, after, by, at) {
  const slim = r => (r ? JSON.stringify(r) : null);
  return db.prepare('INSERT INTO change_log (table_name,row_id,action,before_json,after_json,by_member,at) VALUES (?,?,?,?,?,?,?)')
    .bind('drafts', id, action, slim(before), slim(after), by || null, at);
}
// GET /drafts?taId=&kind=&issue=&allocIds=a,b&full=1     staff (drafts.read)
async function draftsGet(request, env, url) {
  await aiGate(request, env, 'drafts.read');
  const taId = url.searchParams.get('taId') || '';
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  const kind = url.searchParams.get('kind') || '', issue = url.searchParams.get('issue') || '', full = url.searchParams.get('full') === '1';
  const allocIds = (url.searchParams.get('allocIds') || '').split(',').map(s => s.trim()).filter(Boolean);
  if (kind && DRAFT_KINDS.indexOf(kind) < 0) throw httpErr(400, 'kind must be one of ' + DRAFT_KINDS.join(', ') + '.');
  if (allocIds.some(a => !DRAFT_KEY.test(a)) || allocIds.length > 200) throw httpErr(400, 'allocIds must be up to 200 ALLOCATIONS ids, comma-separated.');
  let q = 'SELECT * FROM drafts WHERE title_admin_id=?'; const b = [taId];
  if (kind) { q += ' AND kind=?'; b.push(kind); }
  if (issue) { q += ' AND print_issue=?'; b.push(issue); }
  if (allocIds.length) { q += ' AND alloc_id IN (' + allocIds.map(() => '?').join(',') + ')'; b.push(...allocIds); }
  q += ' ORDER BY updated_at DESC';
  let r;
  try { r = await needDb(env).prepare(q).bind(...b).all(); } catch (e) { throw draftNoTable(e); }
  return { ok: true, taId, rows: (r.results || []).map(x => draftOut(x, full)), meta: { version: VERSION } };
}
// GET /drafts/one?id=     staff (drafts.read) · the whole draft, with its data (what Finish fills the form from)
async function draftOneGet(request, env, url) {
  await aiGate(request, env, 'drafts.read');
  const id = url.searchParams.get('id') || '';
  if (!DRAFT_ID.test(id)) throw httpErr(400, 'id (a draft id) is required.');
  let r;
  try { r = await needDb(env).prepare('SELECT * FROM drafts WHERE id=?').bind(id).first(); } catch (e) { throw draftNoTable(e); }
  if (!r) throw httpErr(404, 'No draft ' + id + '. It may have been finished or discarded.');
  return { ok: true, draft: draftOut(r, true), meta: { version: VERSION } };
}
/* POST /drafts/save { taId, publisherId, rows: [ { id?, version?, kind, allocId?, itemKey?, printIssue?, pages?, planId?,
     name, status, needs: [text], data: {} } ] }     staff (drafts.write)
   A row with id updates that draft; with version too, only if nobody saved it since (else that row is refused, 409 in
   its result). A row without id but with allocId + itemKey updates the draft already made for that print item (the
   drafting job run again), or makes one. Otherwise a new draft. One result per row, in order: { i, ok, id, version,
   made } or { i, ok:false, error }. Nothing here touches Webflow. */
async function draftsSave(request, env) {
  const who = await aiGate(request, env, 'drafts.write');
  const b = await request.json().catch(() => null);
  if (!b || !Array.isArray(b.rows)) throw httpErr(400, 'Send JSON: { taId, publisherId, rows: [ { kind, name, status, needs, data, ... } ] }.');
  const taId = String(b.taId || ''), publisherId = String(b.publisherId || '');
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (!ID24.test(publisherId)) throw httpErr(400, 'publisherId (a PUBLISHERS id) is required.');
  if (!b.rows.length || b.rows.length > DRAFT_SAVE_MAX) throw httpErr(400, 'Send 1 to ' + DRAFT_SAVE_MAX + ' rows.');
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  const results = [];
  for (let i = 0; i < b.rows.length; i++) {
    const x = b.rows[i] || {}, n = i + 1;
    try {
      const kind = String(x.kind || '');
      if (DRAFT_KINDS.indexOf(kind) < 0) throw httpErr(400, 'kind must be one of ' + DRAFT_KINDS.join(', ') + '.');
      const status = String(x.status || 'waiting');
      if (DRAFT_STATUS.indexOf(status) < 0) throw httpErr(400, 'status must be one of ' + DRAFT_STATUS.join(', ') + '.');
      const allocId = x.allocId ? String(x.allocId) : null, itemKey = x.itemKey ? String(x.itemKey) : null;
      if (allocId && !DRAFT_KEY.test(allocId)) throw httpErr(400, 'allocId is not an ALLOCATIONS id.');
      if (itemKey && !DRAFT_KEY.test(itemKey)) throw httpErr(400, 'itemKey may hold letters, digits and : _ . - only (up to 160).');
      const planId = x.planId ? String(x.planId) : null;
      if (planId && !ID24.test(planId)) throw httpErr(400, 'planId must be a PUBLICATION PLANS id.');
      const needs = Array.isArray(x.needs) ? x.needs.map(s => String(s).slice(0, 300)).slice(0, 30) : [];
      const data = JSON.stringify(x.data && typeof x.data === 'object' ? x.data : {});
      if (data.length > DRAFT_DATA_MAX) throw httpErr(413, 'This draft is too large to keep (' + data.length + ' characters; at most ' + DRAFT_DATA_MAX + '). Pictures belong in Uploadcare, with only their links here.');
      const name = String(x.name || '').trim().slice(0, 300);
      const printIssue = x.printIssue ? String(x.printIssue).slice(0, 120) : null, pages = x.pages ? String(x.pages).slice(0, 60) : null;
      let before = null;
      if (x.id) {
        if (!DRAFT_ID.test(String(x.id))) throw httpErr(400, 'id is not a draft id.');
        before = await db.prepare('SELECT * FROM drafts WHERE id=?').bind(String(x.id)).first();
        if (!before) throw httpErr(404, 'No draft ' + x.id + '. It may have been finished or discarded.');
      } else if (allocId && itemKey) {
        before = await db.prepare('SELECT * FROM drafts WHERE title_admin_id=? AND alloc_id=? AND item_key=?').bind(taId, allocId, itemKey).first();
      }
      if (before && before.title_admin_id !== taId) throw httpErr(403, 'That draft belongs to another title.');
      if (before && x.version != null && Number(x.version) !== before.version) throw httpErr(409, 'Someone saved this draft since you opened it (now version ' + before.version + '). Open it again.');
      if (before) {
        const v = before.version + 1;
        const after = { ...before, kind, status, needs_json: JSON.stringify(needs), name, alloc_id: allocId, item_key: itemKey, print_issue: printIssue, pages, plan_id: planId, data_json: data, version: v, updated_at: at, updated_by: by };
        const run = await db.batch([
          db.prepare('UPDATE drafts SET kind=?, status=?, needs_json=?, name=?, alloc_id=?, item_key=?, print_issue=?, pages=?, plan_id=?, data_json=?, version=?, updated_at=?, updated_by=? WHERE id=? AND version=?')
            .bind(kind, status, after.needs_json, name, allocId, itemKey, printIssue, pages, planId, data, v, at, by, before.id, before.version),
          draftLog(db, before.id, 'update', { ...before, data_json: undefined }, { ...after, data_json: undefined }, by, at)
        ]);
        if (!run[0].meta || !run[0].meta.changes) throw httpErr(409, 'Someone saved this draft at the same moment. Open it again.');
        results.push({ i: n, ok: true, id: before.id, version: v, made: false });
      } else {
        const id = paId();
        const row = { id, publisher_id: publisherId, title_admin_id: taId, kind, status, needs_json: JSON.stringify(needs), name, alloc_id: allocId, item_key: itemKey,
          print_issue: printIssue, pages, plan_id: planId, data_json: data, version: 1, created_at: at, created_by: by, updated_at: at, updated_by: by };
        await db.batch([
          db.prepare('INSERT INTO drafts (id, publisher_id, title_admin_id, kind, status, needs_json, name, alloc_id, item_key, print_issue, pages, plan_id, data_json, version, created_at, created_by, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
            .bind(id, publisherId, taId, kind, status, row.needs_json, name, allocId, itemKey, printIssue, pages, planId, data, 1, at, by, at, by),
          draftLog(db, id, 'create', null, { ...row, data_json: undefined }, by, at)
        ]);
        results.push({ i: n, ok: true, id, version: 1, made: true });
      }
    } catch (e) {
      const ee = draftNoTable(e);
      if (ee !== e) throw ee;
      results.push({ i: n, ok: false, status: e.status || 500, error: (e && e.message) || String(e) });
    }
  }
  return { ok: results.every(r => r.ok), taId, results, meta: { version: VERSION } };
}
/* POST /drafts/delete { taId, ids: [draft ids], why: "finished" | "discarded", itemId? }     staff (drafts.write)
   Finished (the Webflow item exists, itemId) or discarded. The row goes; change_log keeps what it held (data left out).
   Uploadcare files only a discarded draft used are C2's Discard (not here). */
async function draftsDelete(request, env) {
  const who = await aiGate(request, env, 'drafts.write');
  const b = await request.json().catch(() => null);
  if (!b || !Array.isArray(b.ids)) throw httpErr(400, 'Send JSON: { taId, ids: [ ... ], why: "finished" or "discarded", itemId? }.');
  const taId = String(b.taId || ''), why = String(b.why || '');
  if (!ID24.test(taId)) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  if (why !== 'finished' && why !== 'discarded') throw httpErr(400, 'why must be "finished" or "discarded".');
  if (!b.ids.length || b.ids.length > DRAFT_DELETE_MAX || b.ids.some(id => !DRAFT_ID.test(String(id)))) throw httpErr(400, 'ids must be 1 to ' + DRAFT_DELETE_MAX + ' draft ids.');
  const itemId = b.itemId ? String(b.itemId) : null;
  if (why === 'finished' && (!itemId || !ID24.test(itemId))) throw httpErr(400, 'A finished draft names the Webflow item it became (itemId).');
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  const results = [];
  for (const id of b.ids) {
    let r;
    try { r = await db.prepare('SELECT * FROM drafts WHERE id=?').bind(String(id)).first(); } catch (e) { throw draftNoTable(e); }
    if (!r) { results.push({ id, ok: true, gone: true }); continue; }
    if (r.title_admin_id !== taId) { results.push({ id, ok: false, error: 'That draft belongs to another title.' }); continue; }
    await db.batch([
      db.prepare('DELETE FROM drafts WHERE id=?').bind(r.id),
      draftLog(db, r.id, why === 'finished' ? 'finish' : 'discard', { ...r, data_json: undefined }, itemId ? { item_id: itemId } : null, by, at)
    ]);
    results.push({ id, ok: true });
  }
  return { ok: results.every(r => r.ok), taId, results, meta: { version: VERSION } };
}

function json(obj, status, extra) {
  return new Response(JSON.stringify(obj, null, 2), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...(extra || {}) } });
}
function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }
// v1.2.2 — publish with retries. Publishing the same items again is safe (it only makes the live copy match the
// saved one), so a 5xx, a 429 or no answer on POST /items/publish is tried again: up to PUBLISH_TRIES in all,
// PUBLISH_WAITS_MS apart (HC-P-CH8-1). Every other write keeps the Pacer's rule: never resent after a 5xx.
const PUBLISH_TRIES = 3, PUBLISH_WAITS_MS = [3000, 8000];
async function publishItems(pacer, cid, itemIds) {
  let last = null;
  for (let t = 0; t < PUBLISH_TRIES; t++) {
    if (t) await sleep(PUBLISH_WAITS_MS[Math.min(t - 1, PUBLISH_WAITS_MS.length - 1)]);
    try {
      const r = await pacer.call('/collections/' + cid + '/items/publish', { method: 'POST', body: { itemIds } });
      if (t) r.publishTries = t + 1;
      return r;
    } catch (e) {
      last = e;
      if (!(e && (e.busy || e.unsure)) || (e && e.budget)) throw e;     // a refusal Webflow read: trying again will not help
    }
  }
  if (last) last.message = last.message + ' (tried ' + PUBLISH_TRIES + ' times)';
  throw last;
}

function sleep(ms) { return new Promise(r => setTimeout(r, Math.max(0, ms))); }
function iso() { return new Date().toISOString(); }
function nn(v) { return v === undefined || v === null || v === '' ? null : v; }
function chunk(a, n) { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.3 · SECTIONS: how a section's print page is read (ASF Rethink A6)
// ─────────────────────────────────────────────────────────────────────────────────────────
const READ_KINDS = ['auto', 'article', 'recipe', 'steps', 'qa', 'numbered'];   // HC-P-A6-1 (ix-transcribe CHOICES)
const SECTION_NAME_MAX = 120;                                                    // HC-P-A6-2
function readingRow(x) { return { sectionId: x.section_id, sectionName: x.section_name || '', kind: x.kind, updatedAt: x.updated_at, by: x.updated_by }; }
async function sectionReadingGet(request, env, url) {
  await aiGate(request, env, 'sections.read');
  const pub = url.searchParams.get('publisherId') || '';
  if (!ID24.test(pub)) throw httpErr(400, 'publisherId (a PUBLISHERS id) is required.');
  const r = await needDb(env).prepare('SELECT section_id, section_name, kind, updated_at, updated_by FROM section_reading WHERE publisher_id=? ORDER BY section_name').bind(pub).all();
  return { ok: true, publisherId: pub, rows: (r.results || []).map(readingRow), meta: { version: VERSION } };
}
async function sectionReadingPost(request, env) {
  const who = await aiGate(request, env, 'sections.write');
  const b = await request.json().catch(() => null);
  if (!b) throw httpErr(400, 'Send JSON: { publisherId, sectionId, sectionName, kind }.');
  const pub = String(b.publisherId || ''), sid = String(b.sectionId || ''), kind = String(b.kind || '');
  const name = String(b.sectionName == null ? '' : b.sectionName).trim();
  if (!ID24.test(pub)) throw httpErr(400, 'publisherId (a PUBLISHERS id) is required.');
  if (!ID24.test(sid)) throw httpErr(400, 'sectionId (a SECTIONS id) is required.');
  if (READ_KINDS.indexOf(kind) < 0) throw httpErr(400, 'kind must be one of ' + READ_KINDS.join(', ') + '.');
  if (name.length > SECTION_NAME_MAX) throw httpErr(400, 'A section name may be at most ' + SECTION_NAME_MAX + ' characters.');
  const db = needDb(env), at = new Date().toISOString(), by = who.email || who.memberId || '';
  if (kind === 'auto') {
    await db.prepare('DELETE FROM section_reading WHERE publisher_id=? AND section_id=?').bind(pub, sid).run();
  } else {
    if (!name) throw httpErr(400, 'sectionName is required: the drafting job matches a print item\'s printed section on it.');
    await db.prepare('INSERT INTO section_reading (publisher_id, section_id, section_name, kind, updated_at, updated_by) VALUES (?,?,?,?,?,?) ' +
      'ON CONFLICT (publisher_id, section_id) DO UPDATE SET section_name=excluded.section_name, kind=excluded.kind, updated_at=excluded.updated_at, updated_by=excluded.updated_by')
      .bind(pub, sid, name, kind, at, by).run();
  }
  const back = await db.prepare('SELECT section_id, section_name, kind, updated_at, updated_by FROM section_reading WHERE publisher_id=? AND section_id=?').bind(pub, sid).first();   // TOAST-TRUTH
  if (kind === 'auto' ? !!back : !(back && back.kind === kind)) throw httpErr(500, 'The section\'s reading did not read back as saved. Nothing to trust: try again.');
  return { ok: true, publisherId: pub, sectionId: sid, row: back ? readingRow(back) : null, meta: { version: VERSION } };
}

// ─────────────────────────────────────────────────────────────────────────────────────────
// v1.7.11 · PRINT EDITIONS (Past Flipbooks S1): one record per print issue, its page pictures, and who may see them
// ─────────────────────────────────────────────────────────────────────────────────────────
const PE_ID = /^[0-9a-f]{24}$/, PE_REV = /^[0-9a-z]{6,12}$/, PE_DATE = /^\d{4}-\d{2}-\d{2}$/;
const PE_PAGES_MAX = 400, PE_PIC_MAX = 4 * 1024 * 1024, PE_PDF_MAX = 95 * 1024 * 1024;   // HC-P-PF1-2
const PE_PDF_HOSTS = /(^|\.)(ucarecdn\.com|ucarecd\.net)$/i;     // HC-P-PF1-3 · where a print import keeps its PDF
const PE_PIC_TYPES = ['image/webp', 'image/jpeg'];
const PE_TZ_FIELD = 'title-timezone', PE_TZ_DEFAULT = 'America/New_York';                // HC-P-PF1-4 (the default ix-issue-data uses)
const PE_SITE_FIELD = 'contact-website';                         // HC-P-PF1-5 · CUSTOMERS website
const PE_F = { pdf: 'print-pdf-url', pages: 'print-issue-pages' };   // HC-P-PF1-6 · ALLOCATIONS fields
const peKey = n => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
const peJson = v => { try { return JSON.parse(v) || {}; } catch (_) { return {}; } };
function peFiles(env) {
  if (!env.FILES || typeof env.FILES.get !== 'function') throw httpErr(500, 'The FILES binding (the same R2 bucket ix-prospect uses) is not set on ix-content.');
  return env.FILES;
}
function peDate(v) {
  const s = String(v == null ? '' : v).trim(); if (!s) return null;
  const d = new Date(s + 'T00:00:00Z');
  if (!PE_DATE.test(s) || isNaN(d) || d.toISOString().slice(0, 10) !== s) throw httpErr(400, '"' + s + '" is not a date (year-month-day).');
  return s;
}
function peToday(tz) {
  const f = z => new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  try { return f(tz || PE_TZ_DEFAULT); } catch (_) { return f(PE_TZ_DEFAULT); }
}
const PE_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];              // HC-P-PF1-15 (v1.7.13)
function peFirst(name) {   // "December 2026" -> 2026-12-01; '' when the name has no month or no year
  const t = String(name || '').toLowerCase(), y = /\b(20\d{2})\b/.exec(t);
  const m = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/.exec(t);
  return y && m ? y[1] + '-' + String(PE_MONTHS.indexOf(m[1].slice(0, 3)) + 1).padStart(2, '0') + '-01' : '';
}
async function peTitle(env, db, taId) {
  if (!ID24.test(taId || '')) throw httpErr(400, 'taId (a TITLES-ADMIN id) is required.');
  const cfg = await loadConfig(env);
  const r = await db.prepare('SELECT item_id, name, publisher_id, field_data FROM copy_items WHERE collection_id=? AND item_id=?').bind(cfg.s.tenancy.titlesAdmin, taId).first();
  if (!r) throw httpErr(404, 'That title is not in the copy of TITLES-ADMIN.');
  return { taId, name: r.name, publisherId: r.publisher_id || '', tz: String(peJson(r.field_data)[PE_TZ_FIELD] || '').trim(), cfg };
}
async function peSwitches(db, t) {
  const a = await db.prepare('SELECT on_site FROM print_edition_titles WHERE title_admin_id=?').bind(t.taId).first();
  const b = await db.prepare('SELECT ad_links FROM print_edition_publishers WHERE publisher_id=?').bind(t.publisherId).first();
  return { onSite: !!(a && a.on_site), adLinks: b ? !!b.ad_links : true };   // hidden until turned on; ad links on until turned off (Jeff, 29 Dec)
}
const peShown = (r, sw, today) => !!(sw.onSite && !r.hidden && r.pics_rev && r.issue_date && r.issue_date <= today);
function peOut(r) {
  return { id: r.id, taId: r.title_admin_id, name: r.name, date: r.issue_date || '', pages: r.page_count || 0, rev: r.pics_rev || '', aspect: r.aspect || null,
    hidden: !!r.hidden, source: r.source, hasPdf: !!(r.pdf_key || r.source_url), kept: !!r.pdf_key, from: r.source_ref || '', updatedAt: r.updated_at, by: r.updated_by || '' };
}
const peRow = (db, id) => db.prepare('SELECT * FROM print_editions WHERE id=?').bind(id).first();
async function peNeed(db, id) { if (!PE_ID.test(id || '')) throw httpErr(400, 'That is not a print edition id.'); const r = await peRow(db, id); if (!r) throw httpErr(404, 'That print edition is not on the list.'); return r; }
// Add an issue, or fill in what the row does not have yet. The name (per title) is the key, so doing it twice adds nothing twice.
async function peUpsert(db, t, o, by) {
  const name = String(o.name || '').trim().slice(0, 60), key = peKey(name); if (!name) throw httpErr(400, 'Name the print issue (e.g. December 2026).');
  const at = new Date().toISOString();
  await db.prepare('INSERT INTO print_editions (id, title_admin_id, publisher_id, name, name_key, issue_date, page_count, source, source_url, created_at, created_by, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT (title_admin_id, name_key) DO NOTHING')
    .bind(paId(), t.taId, t.publisherId, name, key, o.date || peFirst(name) || null, o.pages || null, o.source, o.url || null, at, by, at, by).run();
  let r = await db.prepare('SELECT * FROM print_editions WHERE title_admin_id=? AND name_key=?').bind(t.taId, key).first();
  if (!r) throw httpErr(500, 'The print edition was not stored.');
  const set = [], v = [];
  if (o.date && o.date !== r.issue_date && (o.overDate || !r.issue_date)) { set.push('issue_date=?'); v.push(o.date); }
  if (o.url && !r.source_url && !r.pdf_key) { set.push('source_url=?'); v.push(o.url); }
  if (set.length) { await db.prepare('UPDATE print_editions SET ' + set.join(', ') + ', updated_at=?, updated_by=? WHERE id=?').bind(...v, at, by, r.id).run(); r = await peRow(db, r.id); }
  return r;
}
// Every print import joins by itself: any issue in ALLOCATIONS that carries its stored PDF.
async function peSync(db, t, by) {
  const rows = ((await db.prepare("SELECT print_issue AS name, json_extract(fields, '$.\"" + PE_F.pdf + "\"') AS url, MAX(CAST(json_extract(fields, '$.\"" + PE_F.pages + "\"') AS INTEGER)) AS pages FROM allocations WHERE title_admin_id=? AND is_archived=0 AND print_issue IS NOT NULL AND print_issue<>'' AND url IS NOT NULL AND url<>'' GROUP BY print_issue ORDER BY print_issue").bind(t.taId).all()).results) || [];
  const have = new Set((((await db.prepare('SELECT name_key FROM print_editions WHERE title_admin_id=? AND (source_url IS NOT NULL OR pdf_key IS NOT NULL)').bind(t.taId).all()).results) || []).map(r => r.name_key));
  let added = 0;
  for (const r of rows) { if (have.has(peKey(r.name))) continue; await peUpsert(db, t, { name: r.name, url: String(r.url), pages: r.pages || null, source: 'print import' }, by); added++; }
  const bare = ((await db.prepare('SELECT id, name FROM print_editions WHERE title_admin_id=? AND issue_date IS NULL').bind(t.taId).all()).results) || [];   // v1.7.13
  for (const r of bare) { const d = peFirst(r.name); if (d) await db.prepare('UPDATE print_editions SET issue_date=?, updated_at=?, updated_by=? WHERE id=? AND issue_date IS NULL').bind(d, new Date().toISOString(), by, r.id).run(); }
  return added;
}
const peWeb = u => { let s = String(u || '').trim(); if (!s) return ''; if (!/^[a-z]+:/i.test(s)) s = 'https://' + s; try { const x = new URL(s); return /^https?:$/.test(x.protocol) && /\./.test(x.hostname) ? x.href : ''; } catch (_) { return ''; } };
// The ads of one issue (v1.7.14): the checked ones, then the Allocator's saved boxes that no checked ad covers.
const PE_ADS_MAX = 400, PE_SAME = 0.3;                                                       // HC-P-PF1-18
function peOver(a, b) { const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), i = w > 0 && h > 0 ? w * h : 0; return i / (a.w * a.h + b.w * b.h - i); }
const peSame = (a, b) => a.page === b.page && peOver(a.box, b.box) > PE_SAME;
async function peSites(db, ids) {   // customer id -> { name, href }
  const web = new Map(); if (!ids.length) return web;
  const cid = await customersCid(db).catch(e => { console.log('ix-content edition ads: ' + e.message); return null; }); if (!cid) return web;   // v1.7.12
  for (const part of chunk(ids, 80)) (((await db.prepare('SELECT item_id, name, field_data FROM copy_items WHERE collection_id=? AND item_id IN (' + part.map(() => '?').join(',') + ')').bind(cid, ...part).all()).results) || [])
    .forEach(x => web.set(x.item_id, { name: x.name, href: peWeb(linkOf(peJson(x.field_data)[PE_SITE_FIELD])) }));
  return web;
}
async function peAdRows(db, r) {   // every ad we know of on the issue: { id, page, box, name, customerId, website, from, saved, link, off, todo, href }
  const own = (((await db.prepare('SELECT * FROM print_edition_ads WHERE edition_id=? ORDER BY page, id').bind(r.id).all()).results) || [])
    .map(x => ({ id: x.id, page: x.page, box: peJson(x.box_json), name: x.read_name || '', customerId: x.customer_id || '', website: x.website || '', from: 'found', saved: !!x.saved, link: !!x.link, off: !!x.off, todo: !!x.todo }));
  const firm = own.filter(a => a.saved);
  const alloc = (((await db.prepare('SELECT * FROM print_ad_checks WHERE title_admin_id=? AND box_json IS NOT NULL').bind(r.title_admin_id).all()).results) || [])
    .filter(c => (c.pdf_url && c.pdf_url === r.source_url) || peKey(c.issue_name) === r.name_key).map(paCheckOut).filter(c => c.box && (c.pdfPage || c.page))
    .map(c => ({ id: '', page: c.pdfPage || c.page, box: c.box, name: c.readName || c.customerName || '', customerId: c.customerId || '', website: '', from: 'allocator', saved: true, link: true, off: false, todo: false }))
    .filter(a => !firm.some(f => peSame(f, a)));
  const all = firm.concat(alloc, own.filter(a => !a.saved && !firm.some(f => peSame(f, a)) && !alloc.some(f => peSame(f, a))));
  const web = await peSites(db, [...new Set(all.map(a => a.customerId).filter(Boolean))]);
  return all.map(a => { const w = web.get(a.customerId) || {}; return { ...a, customer: w.name || '', href: peWeb(a.website) || w.href || '' }; });
}
async function peAds(db, r) {   // the ones in use, for readers and for the count
  return (await peAdRows(db, r)).filter(a => a.saved && !a.off).map(a => ({ page: a.page, box: a.box, customerId: a.customerId, name: a.customer || a.name, href: a.link ? a.href : '' }));
}
// ── staff: the ads screen ──
async function peKnown(db, r) {   // v1.7.15: settled ads only, never a guess still to check
  const a = ((await db.prepare('SELECT a.read_name, a.customer_id, a.website, a.link, e.name AS issue FROM print_edition_ads a JOIN print_editions e ON e.id=a.edition_id WHERE e.publisher_id=? AND a.edition_id<>? AND a.saved=1 AND a.todo=0 AND a.off=0 ORDER BY a.updated_at DESC LIMIT 3000').bind(r.publisher_id, r.id).all()).results) || [];
  const c = ((await db.prepare("SELECT * FROM print_ad_checks WHERE publisher_id=? AND customer_id IS NOT NULL AND customer_id<>'' LIMIT 3000").bind(r.publisher_id).all()).results) || [];
  return a.map(x => ({ name: x.read_name || '', customerId: x.customer_id || '', website: x.website || '', link: !!x.link, issue: x.issue }))
    .concat(c.map(paCheckOut).map(x => ({ name: x.readName || '', customerId: x.customerId, website: '', link: true, issue: x.issueName || 'the Allocator' }))).filter(x => x.name && (x.customerId || x.website));
}
async function peChecked(db, ids) {   // v1.7.16: the issues whose pages were looked at
  const out = new Set(); for (const part of chunk(ids, 80)) (((await db.prepare('SELECT edition_id FROM print_edition_checks WHERE edition_id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all().catch(e => { console.log('ix-content edition checks: ' + e.message); return {}; })).results) || []).forEach(x => out.add(x.edition_id)); return out;
}
async function peAdsGet(request, env, id) {
  await aiGate(request, env, 'editions.read');
  const db = needDb(env), r = await peNeed(db, id), cid = await customersCid(db);
  const cs = ((await db.prepare('SELECT item_id, name, field_data FROM copy_items WHERE collection_id=? AND publisher_id=? AND is_archived=0 ORDER BY name').bind(cid, r.publisher_id).all()).results) || [];
  return { ok: true, edition: peOut(r), checked: (await peChecked(db, [r.id])).has(r.id), ads: await peAdRows(db, r), known: await peKnown(db, r), customers: cs.map(c => ({ id: c.item_id, name: c.name, website: peWeb(linkOf(peJson(c.field_data)[PE_SITE_FIELD])) })), meta: { version: VERSION } };
}
function peAdIn(a, r) {   // one ad from the page -> its checked values
  const page = Number(a && a.page), b = (a && a.box) || {}, v = [b.x, b.y, b.w, b.h].map(Number);
  if (!Number.isInteger(page) || page < 1 || page > (r.page_count || PE_PAGES_MAX)) throw httpErr(400, 'An ad has no page. Nothing was saved.');
  if (!v.every(isFinite) || v[0] < 0 || v[1] < 0 || v[2] < 0.01 || v[3] < 0.01 || v[0] + v[2] > 1.01 || v[1] + v[3] > 1.01) throw httpErr(400, 'The box of an ad on page ' + page + ' is not on the page. Nothing was saved.');
  const web = String(a.website || '').trim(); if (web && !peWeb(web)) throw httpErr(400, '"' + web.slice(0, 80) + '" on page ' + page + ' is not a website. Nothing was saved.');
  const cust = String(a.customerId || ''); if (cust && !ID24.test(cust)) throw httpErr(400, 'That is not a customer id. Nothing was saved.');
  return { page, box: JSON.stringify({ x: v[0], y: v[1], w: v[2], h: v[3] }), name: String(a.name || '').trim().slice(0, 120), customerId: cust, website: web.slice(0, 300), link: a.link ? 1 : 0, off: a.off ? 1 : 0, todo: a.todo ? 1 : 0 };
}
async function peAdsPost(request, env, id, verb) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => null), found = verb === 'found';
  if (!b || !Array.isArray(b.ads)) throw httpErr(400, 'Send JSON: { ads: [...] }.'); if (b.ads.length > PE_ADS_MAX) throw httpErr(400, 'That is more than ' + PE_ADS_MAX + ' ads.');
  const db = needDb(env), r = await peNeed(db, id), at = new Date().toISOString(), by = who.email || who.memberId || '', ads = b.ads.map(a => peAdIn(a, r));
  if (!found && b.checked !== true && !(await peChecked(db, [id])).has(id)) throw httpErr(409, 'Check the pages of this issue first. Refresh the page if you do not see that step. Nothing was saved.');
  const ids = [...new Set(ads.map(a => a.customerId).filter(Boolean))];
  if (ids.length) {   // a customer of another publisher never lands on this one's pages
    const cid = await customersCid(db), ok = new Set(); for (const part of chunk(ids, 80)) (((await db.prepare('SELECT item_id FROM copy_items WHERE collection_id=? AND publisher_id=? AND item_id IN (' + part.map(() => '?').join(',') + ')').bind(cid, r.publisher_id, ...part).all()).results) || []).forEach(x => ok.add(x.item_id));
    if (ids.some(x => !ok.has(x))) throw httpErr(409, 'One of the customers belongs to another publisher. Nothing was saved.');
  }
  const st = [db.prepare('DELETE FROM print_edition_ads WHERE edition_id=?' + (found ? ' AND saved=0' : '')).bind(id)];
  for (const a of ads) st.push(db.prepare('INSERT INTO print_edition_ads (id, edition_id, title_admin_id, page, box_json, read_name, customer_id, website, saved, link, off, todo, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(paId(), id, r.title_admin_id, a.page, a.box, a.name, a.customerId || null, a.website || null, found ? 0 : 1, found ? 0 : a.link, found ? 0 : a.off, found ? 0 : a.todo, at, by));
  if (!found && b.checked === true) st.push(db.prepare('INSERT INTO print_edition_checks (edition_id, checked_at, checked_by) VALUES (?,?,?) ON CONFLICT(edition_id) DO UPDATE SET checked_at=excluded.checked_at, checked_by=excluded.checked_by').bind(id, at, by));
  await db.batch(st);
  return { ok: true, kept: ads.length, linked: (await peAds(db, r)).filter(a => a.href).length, meta: { version: VERSION } };
}
// ── public (any title's website): only what readers may see ──
const PE_PUBLIC = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=60' };
async function pePublicList(env, url) {
  const db = needDb(env), t = await peTitle(env, db, url.searchParams.get('ta') || ''), sw = await peSwitches(db, t);
  if (!sw.onSite) return { ok: true, editions: [] };
  const today = peToday(t.tz), rows = ((await db.prepare('SELECT * FROM print_editions WHERE title_admin_id=? ORDER BY issue_date DESC, name').bind(t.taId).all()).results) || [];
  return { ok: true, editions: rows.filter(r => peShown(r, sw, today)).map(r => ({ id: r.id, name: r.name, date: r.issue_date, pages: r.page_count, rev: r.pics_rev, aspect: r.aspect })) };
}
async function peOpen(env, db, id) {   // the row, when a reader may open it; else the same 404 a missing one gets
  const r = PE_ID.test(id || '') ? await peRow(db, id) : null;
  if (r) { const t = await peTitle(env, db, r.title_admin_id), sw = await peSwitches(db, t); if (peShown(r, sw, peToday(t.tz))) return { r, sw, t }; }
  throw httpErr(404, 'That print edition is not online.');
}
async function pePublicOne(env, id) {
  const db = needDb(env), { r, sw } = await peOpen(env, db, id);
  return { ok: true, edition: { id: r.id, name: r.name, date: r.issue_date, pages: r.page_count, rev: r.pics_rev, aspect: r.aspect }, ads: sw.adLinks ? (await peAds(db, r).catch(e => { console.log("ix-content edition ads: " + e.message); return []; })).filter(a => a.href) : [] };   // the issue still opens without its links
}
async function pePic(request, env, id, rev, kind, n) {
  const db = needDb(env); let r;
  if (request.headers.get('Authorization')) { await aiGate(request, env, 'editions.read'); r = await peNeed(db, id); }   // staff see hidden ones too
  else r = (await peOpen(env, db, id)).r;
  if (r.pics_rev !== rev) throw httpErr(404, 'That picture is not there.');
  const o = await peFiles(env).get('editions/' + id + '/' + rev + '/' + kind + n);
  if (!o) throw httpErr(404, 'That picture is not there.');
  return new Response(o.body, { status: 200, headers: { 'Content-Type': (o.httpMetadata && o.httpMetadata.contentType) || 'image/webp', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff' } });
}
// ── staff ──
async function peTitlesGet(request, env) {
  await aiGate(request, env, 'editions.read');
  const db = needDb(env), cfg = await loadConfig(env), T = cfg.s.tenancy;
  const ts = ((await db.prepare('SELECT item_id, name, slug, publisher_id FROM copy_items WHERE collection_id=? AND is_archived=0 ORDER BY name').bind(T.titlesAdmin).all()).results) || [];
  const ps = new Map((((await db.prepare('SELECT item_id, name FROM copy_items WHERE collection_id=?').bind(T.publishers).all()).results) || []).map(p => [p.item_id, p.name]));
  const on = new Map((((await db.prepare('SELECT title_admin_id, on_site FROM print_edition_titles').all()).results) || []).map(x => [x.title_admin_id, !!x.on_site]));
  const n = new Map((((await db.prepare('SELECT title_admin_id, COUNT(*) AS n FROM print_editions GROUP BY title_admin_id').all()).results) || []).map(x => [x.title_admin_id, x.n]));
  return { ok: true, titles: ts.map(t => ({ taId: t.item_id, name: t.name, slug: t.slug || '', publisherId: t.publisher_id || '', publisher: ps.get(t.publisher_id) || '', onSite: !!on.get(t.item_id), issues: n.get(t.item_id) || 0 })), files: !!env.FILES, meta: { version: VERSION } };
}
async function peListGet(request, env, url) {
  const who = await aiGate(request, env, 'editions.read'), db = needDb(env), t = await peTitle(env, db, url.searchParams.get('taId') || '');
  const added = await peSync(db, t, 'print import'), sw = await peSwitches(db, t), today = peToday(t.tz);
  const rows = ((await db.prepare('SELECT * FROM print_editions WHERE title_admin_id=? ORDER BY COALESCE(issue_date, \'9999\') DESC, name').bind(t.taId).all()).results) || [];
  const seen = await peChecked(db, rows.map(r => r.id));
  const out = []; for (const r of rows) { const all = await peAdRows(db, r), ads = all.filter(a => a.saved && !a.off); out.push({ ...peOut(r), canDelete: peMoved(r), shown: peShown(r, sw, today), waiting: !!(r.issue_date && r.issue_date > today), ads: ads.length, linked: ads.filter(a => a.link && a.href).length, checked: seen.has(r.id), found: all.filter(a => !a.saved).length, todo: ads.filter(a => a.todo).length }); }
  const pub = await db.prepare('SELECT name FROM copy_items WHERE collection_id=? AND item_id=?').bind(t.cfg.s.tenancy.publishers, t.publisherId).first();   // v1.7.17
  return { ok: true, title: { taId: t.taId, name: t.name, publisherId: t.publisherId, publisher: (pub && pub.name) || '' }, onSite: sw.onSite, adLinks: sw.adLinks, today, added, editions: out, files: !!env.FILES, meta: { version: VERSION, by: who.email || '' } };
}
async function peSave(request, env) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => null); if (!b) throw httpErr(400, 'Send JSON: { taId, rows, onSite, adLinks }.');
  const db = needDb(env), t = await peTitle(env, db, String(b.taId || '')), at = new Date().toISOString(), by = who.email || who.memberId || '', st = [];
  for (const x of Array.isArray(b.rows) ? b.rows.slice(0, 200) : []) {
    const r = await peNeed(db, String(x.id || '')); if (r.title_admin_id !== t.taId) throw httpErr(409, 'That print edition belongs to another title. Nothing was saved.');
    const name = x.name == null ? r.name : String(x.name).trim().slice(0, 60); if (!name) throw httpErr(400, 'A print edition needs its name. Nothing was saved.');
    if (peKey(name) !== r.name_key) { const o = await db.prepare('SELECT id FROM print_editions WHERE title_admin_id=? AND name_key=? AND id<>?').bind(t.taId, peKey(name), r.id).first(); if (o) throw httpErr(409, '"' + name + '" is already on this title\'s list. Nothing was saved.'); }
    st.push(db.prepare('UPDATE print_editions SET name=?, name_key=?, issue_date=?, hidden=?, updated_at=?, updated_by=? WHERE id=?')
      .bind(name, peKey(name), x.date == null ? r.issue_date : peDate(x.date) || peFirst(name) || null, x.hidden == null ? r.hidden : x.hidden ? 1 : 0, at, by, r.id));
  }
  if (b.onSite != null) st.push(db.prepare('INSERT INTO print_edition_titles (title_admin_id, on_site, updated_at, updated_by) VALUES (?,?,?,?) ON CONFLICT (title_admin_id) DO UPDATE SET on_site=excluded.on_site, updated_at=excluded.updated_at, updated_by=excluded.updated_by').bind(t.taId, b.onSite ? 1 : 0, at, by));
  if (b.adLinks != null) { if (!t.publisherId) throw httpErr(409, 'This title has no publisher, so its ad links cannot be switched.');
    st.push(db.prepare('INSERT INTO print_edition_publishers (publisher_id, ad_links, updated_at, updated_by) VALUES (?,?,?,?) ON CONFLICT (publisher_id) DO UPDATE SET ad_links=excluded.ad_links, updated_at=excluded.updated_at, updated_by=excluded.updated_by').bind(t.publisherId, b.adLinks ? 1 : 0, at, by)); }
  if (!st.length) throw httpErr(400, 'Nothing to save.');
  await db.batch(st); return { ok: true, saved: st.length, meta: { version: VERSION } };
}
// POST /editions/join { taId, name, date?, url?, pages? }: a print import's date and PDF (Print Issues, Intake Review)
async function peJoin(request, env) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => null); if (!b) throw httpErr(400, 'Send JSON: { taId, name, date, url }.');
  const db = needDb(env), t = await peTitle(env, db, String(b.taId || ''));
  if (b.url) pePdfUrl(b.url);
  return { ok: true, edition: peOut(await peUpsert(db, t, { name: b.name, date: peDate(b.date), overDate: true, url: b.url || null, pages: Number(b.pages) || null, source: 'print import' }, who.email || who.memberId || '')), meta: { version: VERSION } };
}
// POST /editions/move { taId, name, date, from: { publisherId, titleId, month } }: one past issue from Quill, its PDF COPIED
async function peMove(request, env) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => null), f = (b && b.from) || {}; if (!b) throw httpErr(400, 'Send JSON: { taId, name, date, from }.');
  if (!/^P[0-9a-z]{4,40}$/.test(f.publisherId || '') || !/^T[0-9a-z]{4,40}$/.test(f.titleId || '') || !/^\d{4}-\d{2}$/.test(f.month || '')) throw httpErr(400, 'from must name the prospect, its print title and the month.');
  const date = peDate(b.date); if (!date) throw httpErr(400, 'Give the issue its date first.');
  const db = needDb(env), files = peFiles(env), t = await peTitle(env, db, String(b.taId || '')), by = who.email || who.memberId || '';
  const src = 'prospects/' + f.publisherId + '/issues/' + f.titleId + '/' + f.month + '.pdf';
  const old = await db.prepare('SELECT * FROM print_editions WHERE title_admin_id=? AND (name_key=? OR source_ref=?) ORDER BY source_ref=? DESC LIMIT 1').bind(t.taId, peKey(b.name), src, src).first();   // a renamed issue is still the same issue
  if (old && old.pdf_key) return { ok: true, already: true, edition: peOut(old), meta: { version: VERSION } };
  const o = await files.get(src);
  if (!o) throw httpErr(404, 'Quill holds no PDF for that issue. Add it to the prospect first.');
  const r = await peUpsert(db, t, { name: b.name, date, overDate: true, source: 'Quill' }, by), key = 'editions/' + r.id + '/issue.pdf';
  await files.put(key, o.body, { httpMetadata: { contentType: 'application/pdf' } });
  const got = await files.head(key); if (!got || got.size !== o.size) throw httpErr(502, 'The PDF copy did not arrive whole. Move this issue again.');
  await db.prepare('UPDATE print_editions SET pdf_key=?, source_ref=?, updated_at=?, updated_by=? WHERE id=?').bind(key, src, new Date().toISOString(), by, r.id).run();
  return { ok: true, edition: peOut(await peRow(db, r.id)), meta: { version: VERSION } };
}
// POST /editions/<id>/delete { taId } (v1.7.17): undoes a move from Quill
const PE_QUILL_PDF = /^prospects\/[^/]+\/issues\/[^/]+\/\d{4}-\d{2}\.pdf$/;
const peMoved = r => !r.source_url && PE_QUILL_PDF.test(r.source_ref || '');
async function peDelete(request, env, id) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => null), db = needDb(env), files = peFiles(env), r = await peNeed(db, id);
  if (!b || r.title_admin_id !== b.taId) throw httpErr(409, 'That print issue belongs to another title. Nothing was deleted.');
  if (!peMoved(r)) throw httpErr(409, 'Only a past issue moved in from Quill can be deleted here. Nothing was deleted.');
  if (!(await files.head(r.source_ref))) throw httpErr(409, 'Quill no longer holds the PDF of ' + r.name + ', so this is the only copy. Nothing was deleted.');
  await db.batch(['print_edition_ads', 'print_edition_checks'].map(t => db.prepare('DELETE FROM ' + t + ' WHERE edition_id=?').bind(id)).concat(db.prepare('DELETE FROM print_editions WHERE id=?').bind(id)));
  if (await peRow(db, id)) throw httpErr(500, r.name + ' is still in the archive. Try again.');                       // TOAST-TRUTH
  let left = 0; try { const ks = await peListKeys(files, 'editions/' + id + '/'); for (let i = 0; i < ks.length; i += 500) await files.delete(ks.slice(i, i + 500)); }
  catch (e) { left = 1; console.log('ix-content edition delete: files of ' + id + ' left behind: ' + e.message); }   // nothing points at them any more
  console.log('ix-content edition ' + id + ' (' + r.name + ') deleted by ' + (who.email || who.memberId || ''));
  return { ok: true, id, name: r.name, filesLeft: !!left, meta: { version: VERSION } };
}
function pePdfUrl(u) { let x; try { x = new URL(String(u)); } catch (_) { x = null; } if (!x || x.protocol !== 'https:' || !PE_PDF_HOSTS.test(x.hostname)) throw httpErr(400, 'The PDF must be an https Uploadcare link.'); return x.href; }
// GET /editions/<id>/pdf (staff): our own copy; an import's PDF is copied in from Uploadcare the first time
async function pePdf(request, env, id, cors) {
  await aiGate(request, env, 'editions.read');
  const db = needDb(env), files = peFiles(env), r = await peNeed(db, id); let key = r.pdf_key;
  if (!key) {
    if (!r.source_url) throw httpErr(404, 'This issue has no PDF.');
    const res = await fetch(pePdfUrl(r.source_url), { redirect: 'follow' }), size = Number(res.headers.get('Content-Length')) || 0;
    if (!res.ok) throw httpErr(502, 'The stored PDF answered HTTP ' + res.status + '.'); if (size > PE_PDF_MAX) throw httpErr(413, 'That PDF is over 95 MB.');
    key = 'editions/' + r.id + '/issue.pdf'; await files.put(key, size ? res.body : await res.arrayBuffer(), { httpMetadata: { contentType: 'application/pdf' } });
    await db.prepare('UPDATE print_editions SET pdf_key=? WHERE id=?').bind(key, r.id).run();
  }
  const o = await files.get(key); if (!o) throw httpErr(404, 'The PDF is not in storage.');
  return new Response(o.body, { status: 200, headers: { ...cors, 'Content-Type': 'application/pdf', 'Content-Length': String(o.size), 'Cache-Control': 'no-store' } });
}
// POST /editions/<id>/pic?rev=&k=p|t&n= (the picture itself), then POST /editions/<id>/pics { rev, pages, aspect }.
// A set goes live only when every picture of it is in storage, so a half-made set is never shown.
async function pePicPut(request, env, id, url) {
  await aiGate(request, env, 'editions.write');
  const db = needDb(env), files = peFiles(env), q = url.searchParams, rev = q.get('rev') || '', k = q.get('k') || '', n = Number(q.get('n')), type = (request.headers.get('Content-Type') || '').split(';')[0].trim();
  if (!PE_REV.test(rev) || !['p', 't'].includes(k) || !Number.isInteger(n) || n < 1 || n > PE_PAGES_MAX) throw httpErr(400, 'rev, k (p or t) and n (the page) are required.');
  if (!PE_PIC_TYPES.includes(type)) throw httpErr(400, 'Send a WebP or JPEG picture.');
  await peNeed(db, id); const buf = await request.arrayBuffer(); if (buf.byteLength < 200 || buf.byteLength > PE_PIC_MAX) throw httpErr(413, 'A page picture must be under 4 MB, and not empty.');
  await files.put('editions/' + id + '/' + rev + '/' + k + n, buf, { httpMetadata: { contentType: type } });
  return { ok: true, n, size: buf.byteLength };
}
async function peListKeys(files, prefix) { const out = []; for (let cursor; ;) { const l = await files.list({ prefix, cursor }); l.objects.forEach(o => out.push(o.key)); if (!l.truncated) return out; cursor = l.cursor; } }
async function pePicsDone(request, env, id) {
  const who = await aiGate(request, env, 'editions.write'), b = await request.json().catch(() => ({})), db = needDb(env), files = peFiles(env), r = await peNeed(db, id);
  const rev = String(b.rev || ''), pages = Number(b.pages), aspect = Number(b.aspect);
  if (!PE_REV.test(rev) || !Number.isInteger(pages) || pages < 1 || pages > PE_PAGES_MAX || !(aspect > 0.2 && aspect < 5)) throw httpErr(400, 'Send { rev, pages, aspect }.');
  const have = new Set(await peListKeys(files, 'editions/' + id + '/' + rev + '/')), miss = [];
  for (let n = 1; n <= pages; n++) for (const k of ['p', 't']) if (!have.has('editions/' + id + '/' + rev + '/' + k + n)) miss.push(k + n);
  if (miss.length) throw httpErr(409, miss.length + ' page pictures are missing (' + miss.slice(0, 6).join(', ') + '). Make the pictures again.');
  await db.prepare('UPDATE print_editions SET pics_rev=?, page_count=?, aspect=?, updated_at=?, updated_by=? WHERE id=?').bind(rev, pages, aspect, new Date().toISOString(), who.email || who.memberId || '', id).run();
  if (r.pics_rev && r.pics_rev !== rev) { const olds = await peListKeys(files, 'editions/' + id + '/' + r.pics_rev + '/'); for (let i = 0; i < olds.length; i += 500) await files.delete(olds.slice(i, i + 500)); }
  return { ok: true, edition: peOut(await peRow(db, id)), meta: { version: VERSION } };
}
async function editionsRoute(request, env, url, p, m, cors) {   // null = not an editions address
  const s = p.split('/').slice(2);
  if (m === 'GET') {
    if (s[0] === 'public') return s.length === 1 ? json(await pePublicList(env, url), 200, PE_PUBLIC) : json(await pePublicOne(env, s[1]), 200, PE_PUBLIC);
    if (s.length === 0) return json(await peListGet(request, env, url), 200, cors);
    if (s[0] === 'titles') return json(await peTitlesGet(request, env), 200, cors);
    if (s.length === 2 && s[1] === 'ads') return json(await peAdsGet(request, env, s[0]), 200, cors);   // v1.7.14
    if (s.length === 2 && s[1] === 'pdf') return pePdf(request, env, s[0], cors);
    if (s.length === 4 && PE_REV.test(s[1]) && /^[pt]$/.test(s[2]) && /^\d{1,3}$/.test(s[3])) return pePic(request, env, s[0], s[1], s[2], Number(s[3]));
  }
  if (m === 'POST') {
    if (s.length === 1 && s[0] === 'save') return json(await peSave(request, env), 200, cors);
    if (s.length === 1 && s[0] === 'join') return json(await peJoin(request, env), 200, cors);
    if (s.length === 1 && s[0] === 'move') return json(await peMove(request, env), 200, cors);
    if (s.length === 3 && s[1] === 'ads' && (s[2] === 'found' || s[2] === 'save')) return json(await peAdsPost(request, env, s[0], s[2]), 200, cors);   // v1.7.14
    if (s.length === 2 && s[1] === 'pic') return json(await pePicPut(request, env, s[0], url), 200, cors);
    if (s.length === 2 && s[1] === 'delete') return json(await peDelete(request, env, s[0]), 200, cors);   // v1.7.17
    if (s.length === 2 && s[1] === 'pics') return json(await pePicsDone(request, env, s[0]), 200, cors);
  }
  throw httpErr(404, 'No such print editions address.');
}
