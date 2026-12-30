// ix-prospect-v1.0.30.js
// v1.0.30 (29 Dec 2026): A PRINT TITLE IS LINKED TO ITS LIVE TITLE (📚 PAST FLIPBOOKS · S1). Needs ix-prospect-schema-v1.0.16 FIRST.
//   Jeff, 29 Dec: "We will need to link a prospect's title to its live title ... we cannot allow PDFS to be deleted."
//   · POST /vl/prospects/titles/<id>/live { taId, taName } -> { title }; taId '' takes the link off. One live title, one print title.
//   · Every title now says liveTaId and liveName.
//   · Once linked, these are refused (409, with the reason): deleting one of its issues, the title, or its prospect.
//     A prospect with no linked title can still be cleared out as before.
// v1.0.29 (24 Dec 2026): A PUBLISHER'S PDF OF ANY REAL SIZE (🪶 QUILL - Prospect Issue Review S1, Print revenue). No schema change.
//   · GET /vl/fetch-pdf?url=   the PDF itself, streamed, up to 95 MB. http(s) only, no private addresses, 30 s to answer.
//     /vl/fetch-file (8 MB, base64) stays for the media kits.
//   · A prospect's details may be up to 200 kB (was 40): the rate card and the joined advertisers are kept with them.
// v1.0.28 (24 Dec 2026): EACH ISSUE KEEPS ITS PDF (🪶 QUILL - Prospect Issue Review S1). Jeff, 24 Dec: "we should see the pdf viewer
//   without having to press another button". No schema change; uses the FILES R2 bucket (v1.0.24).
//   · POST /vl/prospects/publishers/<id>/reads/<rid>/pdf   raw body = the PDF, up to 95 MB, streamed to R2 -> { pdf: true }
//   · GET  /vl/prospects/publishers/<id>/reads/<rid>/pdf   the PDF
//   · Kept by print title and month (prospects/<publisher>/issues/<title>/<month>.pdf), so reading an issue again keeps it.
//   · The list of reads says pdf: true or false. Deleting a read, or the prospect, deletes its PDFs.
// v1.0.27 (24 Dec 2026): REVIEW AND CONFIRM AN ISSUE (🪶 QUILL - Prospect Issue Review S1). Needs ix-prospect-schema-v1.0.15.
//   · POST /vl/prospects/publishers/<id>/reads/<rid>/save { counts?, pieces?, confirm?, updatedAt? } -> { read }
//     changes that row in place. pieces = the tiles as Jeff left them (up to 400 kB). confirm true stamps who and when,
//     false takes the stamp off, absent leaves it. updatedAt = the value last read; a newer save answers 409.
//   · Reads now carry confirmedAt/By, updatedAt/By, reviewed (tiles were saved) and detail (page detail is there); one
//     read also carries pieces. No back-fill runs here: Quill makes the tiles from items the first time an issue is opened.
//   · FIXED: POST …/reads with counts but no items replaced the row and lost its page detail (every typed count saved on
//     the Content tab did this). Without items the row's facts now change in place and its detail stays.
//   · Reading a confirmed issue again answers 409 unless { replace: true }.
//   · Before the schema is run the list still answers (nothing confirmed); save says which schema to run.
// v1.0.26 follows.
// v1.0.26 (23 Dec 2026): DECK FILES. Jeff, 23 Dec: decks are kept in Quill, for the templates and for every prospect.
//   · POST /vl/prospects/publishers/<id>/files?kind=deck&name=  stores a PowerPoint for that prospect. It is kept out of
//     the note's attachments: GET …/files leaves decks out, GET …/files?kind=deck answers only them.
//   · <id> may be @templates: the deck templates, which belong to no prospect. Decks only.
//   · Deleting a prospect also deletes its deck list (settings key decks-<id>); its files already went.
//   · No schema change (kind is a text column). Needs the FILES R2 bucket, as v1.0.24.
// v1.0.25 (23 Dec 2026): ADD-ON FOOTPRINTS. Jeff, 23 Dec (via Quill Controller C1): "a publisher has one main
//   footprint plus any number of add-on footprints. Each add-on is its own group from its own vendor list". The
//   case: Bergen Neighbors' main footprint is the main Stirista NJ list; "Wyckoff - Breakout - Carrier Routes NJ" is
//   an add-on whose routes replace whole zips in a newsletter.
//   · Schema v1.0.14 adds prospect_footprint_addons (publisher_id, group_id, position, added_at, added_by). The main
//     footprint stays in prospect_footprints, unchanged.
//   · Every publisher row now carries addOns: [groupId, …] (in the order attached).
//   · POST /vl/prospects/publishers/<id>/addons { groupId, remove? } attaches a saved group as an add-on, or with
//     remove:true takes it off. The main footprint cannot also be an add-on. -> { publisher }
//   · Deleting a prospect drops its add-on rows (the groups themselves stay).
//   Older schema (no table yet): addOns comes back [] and attaching answers 500 "run schema v1.0.14".
// v1.0.24 (23 Dec 2026): ATTACHMENTS ON A PROSPECT'S NOTE. Jeff, 23 Dec (voice): "on the note, I want to be able to
//   either add an attachment or paste something in for saving", and chose Cloudflare R2 storage.
//   · Needs an R2 bucket bound to this Worker as FILES (Jeff makes it once; /health shows files:true). Schema v1.0.13
//     adds prospect_files. Files up to 25 MB live in R2 under prospects/<publisherId>/<fileId>; pasted text lives in
//     D1 (up to 200,000 characters).
//   · GET  /vl/prospects/publishers/<id>/files                 { files: [{ id, name, mime, size, kind, text?, at, by }] }
//   · POST /vl/prospects/publishers/<id>/files?name=&kind=file  raw body = the file's bytes, Content-Type = its type
//   · POST /vl/prospects/publishers/<id>/files?kind=text&name=  raw body = the pasted text (text/plain)
//   · GET  /vl/files/<fileId>/raw                              the file itself (staff login, same origins)
//   · POST /vl/files/<fileId>/delete                           removes it from R2 and D1
//   · Deleting a prospect deletes its attachments too.
// v1.0.23 (22 Dec 2026): LIST THE PUBLISHERS RECORDS. Jeff, 22 Dec: Bergen and Connection "both have publisher records,
//   and it's still showing red." Quill's Publisher Record dot only knew records Quill itself made or linked.
//   · GET /vl/cms/publishers (staff) -> { publishers: [{ id, name, slug, website }] }, every PUBLISHERS row (live or
//     staged, 100 at a time up to 2,000). Quill matches prospects to them by name or website. Read only.
//   · Needs WEBFLOW_TOKEN, as v1.0.21. Without it the route answers 500 and Quill falls back to its own records.
// v1.0.22 (22 Dec 2026): DELETE PROSPECT ALSO DELETES THE CMS RECORD QUILL MADE. Jeff, 22 Dec: "if we're going to delete a
//   prospect, we need to remove those records. Any CMS records we created."
//   · POST /vl/prospects/publishers/<id>/delete: when the prospect's profile has cms.publisherId and Quill created it
//     (not linked), the PUBLISHERS row is deleted from Webflow (live and staged) before the prospect goes. A row that
//     was only linked to an existing publisher stays.
//   · Refused (409, nothing deleted) when the row is in use: a TITLES-ADMIN row points at it, or it has portal members
//     (Portal Member IDs or (Self) Memberstack ID filled). A row already gone from Webflow is not an error.
//   · Answers { deleted, cms: 'deleted' | 'kept-linked' | 'already-gone' | null }.
//   · TITLES-ADMIN collection id: IX_CONFIG.collections.titlesAdmin, else 64e905038caaa2edd76842bb (HC-P-QPR5-1).
// v1.0.21 (22 Dec 2026): CREATE PUBLISHER RECORD. Jeff, 22 Dec: "let's build it now" — the prospect's publisher fields go
//   into the PUBLISHERS collection. Rulings: publisher only (no titles for now); the record goes LIVE at once.
//   · POST /vl/cms/publisher { prospectId, fields, linkTo? }  staff.
//       fields: name, contactName, phone, email, relationEmail, website, scheduler, logo, instagram, facebook, linkedin,
//       x, youtube, tiktok (the PUBLISHERS fields Quill's publisher tile mirrors). Business phone, business email and the
//       inbxify relationship email are required by the collection, so they are required here.
//       Before writing it reads every PUBLISHERS row: one whose name or slug matches answers 409 { existing: [...] } and
//       writes nothing. Sending linkTo: <item id> links the prospect to that existing row instead (nothing written to
//       Webflow). Otherwise it creates the row live, then writes the row's own id into "(PUBLISHER) This Item ID".
//       The prospect's profile gains cms: { publisherId, slug, name, at, by, linked? }.
//   · Needs a secret WEBFLOW_TOKEN on ix-prospect (CMS read and write). /health shows webflow: true once it is set.
//   · The PUBLISHERS collection id comes from IX_CONFIG.collections.publishers, else 64e905038caaa2edd76842ba (HC-P-QPR5-1).
// v1.0.20 (21 Dec 2026): the version label only. v1.0.19 still answered "1.0.18" on /health, so a deploy could not be confirmed. No other change; needs schema v1.0.12.
// v1.0.19 (20 Dec 2026): ISSUE READS FOR PER-TITLE ASSUMPTIONS. Needs ix-prospect-schema-v1.0.12. Jeff, 20 Dec: "Prospecting
//   Assumptions need to be for EACH title and informed by our one-time 12 month PDF miner so we have both calendar month
//   views into content loading by type and number; and averages." Quill reads each issue's pages; this stores the result.
//   · New table prospect_issue_reads: one row per issue read (title, month, months it covers, pages, source, counts JSON,
//     items JSON with what was seen on each page).
//   · GET  /vl/prospects/publishers/<id>/reads                -> { reads: [...] }   (items left out; ask for one read)
//   · GET  /vl/prospects/publishers/<id>/reads/<rid>          -> { read }           (with items)
//   · POST /vl/prospects/publishers/<id>/reads  { read }      -> { read }   title must be this publisher's; month YYYY-MM;
//     covers up to 12 months; counts up to 20 kB; items up to 200 kB. A second read of the same title and month replaces it.
//   · POST /vl/prospects/publishers/<id>/reads/<rid>/delete   -> { deleted }
//   · Deleting a publisher deletes its reads.
//
// v1.0.18 (20 Dec 2026): PROSPECTING ASSUMPTIONS. Needs ix-prospect-schema-v1.0.11. Jeff, 20 Dec: one set of analysis
//   rules, kept in Quill where he can see and edit them, applied the same way to every prospect.
//   · New table prospect_settings (k, v JSON).
//   · GET  /vl/settings/<key>            -> { key, value, updatedAt } (value null when never saved)
//   · POST /vl/settings/<key> { value }  -> { key, value, updatedAt }   key: letters, digits, - and _ (up to 40); value up
//     to 60 kB of JSON. Quill uses key "assumptions".
//
// v1.0.17 (20 Dec 2026): READ A PUBLISHER'S PDF (media kits, flyers). Jeff, 20 Dec: the towns each title serves should be
//   found for every title, consistently. Media kits list coverage, so Quill now reads them too.
//   · POST /vl/fetch-file  { url } -> { url, type, base64, bytes }   PDF only, http(s), no private addresses, 15 s,
//     up to 8 MB. Nothing is stored. No schema change.
//
// v1.0.16 (20 Dec 2026, Quill Prospecting S3): PUBLISHER MINER. Needs ix-prospect-schema-v1.0.11.
//   Jeff, 20 Dec: give the publisher's website and fill the prospect record (name, address, phone, emails, titles), and
//   find where the back issues live (Issuu, flipbooks) for the PDF analysis. Ruled order: miner, issue list, analysis tab;
//   PDFs live in a Google Drive folder per prospect.
//   · /vl/fetch-page now also answers links: [{ href, text }] (absolute, http(s), up to 400, first of each address).
//   · New table prospect_profiles (publisher_id, data JSON). Every publisher read carries profile: {...} or null.
//   · POST /vl/prospects/publishers/<id>/profile  { profile } -> { profile }   stores the mined details (up to 40 kB of
//     JSON); { profile: null } clears them.
//
// v1.0.15 (19 Dec 2026, Quill Prospecting S2): PRINT COVERAGE ON EACH PRINT TITLE. Needs ix-prospect-schema-v1.0.11.
//   Jeff, 19 Dec: the footprint narrows a vendor list to the zips this publisher needs; first we record which zips each of
//   the publisher's print magazines covers (a fact; a zip may be in several, settled by routes later); then scenarios are
//   the sales options for newsletters. Ruled "go with your proposal": coverage lives on each print title.
//   New table prospect_title_coverage (title_id, line_key '<zip>|<town>'). Every title read carries coverage: [keys].
//   · POST /vl/prospects/publishers/<id>/coverage  { items: [{ titleId? , name?, keys: [...] }] } -> { titles }
//     replaces each listed title's coverage; an item with a name and no titleId makes that print title first. Up to
//     60 items, 2,000 keys each. Answer: every print title of the publisher.
//   Removing a title or a publisher removes its coverage.
//
// v1.0.14 (19 Dec 2026, Quill Prospecting S2): A PRINT TITLE TAKES ITS ZIPS FROM A SCENARIO NEWSLETTER.
//   Jeff, 19 Dec: "Why is assigning this important, when I just went through the assignor table". Print titles typed in by
//   hand were not linked to the scenario, so they asked for a group again.
//   · from-scenario now LINKS a hand-made print title whose name matches a newsletter (case and spaces ignored) instead
//     of making a second one. Answer gains linked: [titles].
//   · POST /vl/prospects/titles/<id>/source   { scenarioId, newsletterId } -> { title }   links any print title to a
//     scenario newsletter (its group link is cleared); { scenarioId: '' } unlinks. No schema change.
//
// v1.0.13 (19 Dec 2026, Quill Prospecting S2): SHARED LINES AND READING A COVERAGE PAGE.
//   Jeff, 19 Dec: "We have to allow multi assign with future adjudication manually using Routes. Inside Livingston mag and
//   another both serve Livingston for Vicinity Media." A scenario line may now sit in more than one newsletter:
//   assign values are a newsletter id (one) or an array of ids (shared, up to 40). Old single values read as before.
//   Jeff, 19 Dec: "provide you with a URL or a pasted pic, and have you create Titles and mine the page". Quill reads the
//   page through this Worker (a browser cannot fetch another site):
//   · POST /vl/fetch-page   { url } -> { url, title, text }   http(s) only, no private addresses, 15 s, first 3 MB read,
//     tags stripped, text up to 60,000 characters. Nothing is stored. No schema change.
//
// v1.0.12 (19 Dec 2026, Quill Prospecting S2): SALES FAQs.
//   Jeff, 19 Dec (voice): a third tab, FAQs — questions and answers to copy into sales decks. New table faqs
//   (ix-prospect-schema-v1.0.11.sql). Platform-wide (inbxify's own selling words, not a publisher's).
//   · GET  /vl/faqs                       { faqs: [{ id, question, answer, position, updated, updatedBy }] }
//   · POST /vl/faqs                       { question, answer } -> { faq }   (goes to the end)
//   · POST /vl/faqs/<id>/update           { question?, answer? } -> { faq }
//   · POST /vl/faqs/<id>/move             { dir: 'up' | 'down' } -> { faqs }
//   · POST /vl/faqs/<id>/delete
//   Question up to 300 characters, answer up to 4,000; line breaks kept.
//
// v1.0.11 (19 Dec 2026, Quill Prospecting S2): A NOTE ON EACH GROUP.
//   Jeff, 19 Dec: "add the ability to add a Note to the Email Grouping". New table group_notes
//   (ix-prospect-schema-v1.0.7.sql); every group read carries note, noteAt and noteBy.
//   · POST /vl/groups/<id>/note   { note }  (up to 2,000 characters; '' removes it) -> { group }
//   Deleting a group removes its note.
//
// v1.0.10 (13 Dec 2026, Quill Prospecting S2): TITLES FROM A SCENARIO.
//   On a prospect's page, step 3 makes the titles from a saved scenario: one title per newsletter, named after it.
//   Such a title takes its zips and numbers from the scenario (no new group is made), so it follows the scenario
//   when the scenario changes. New table prospect_title_sources (ix-prospect-schema-v1.0.6.sql).
//   · POST /vl/prospects/publishers/<id>/from-scenario   { scenarioId } -> { titles: [new], skipped }
//     A newsletter that already has a title under this publisher from the same scenario is skipped.
//   · Titles carry scenarioId and newsletterId ('' for a title linked to a group).
//   Removing a title or a publisher removes their source rows. Deleting a scenario leaves its titles (Quill shows
//   "scenario deleted").
//
// v1.0.9 (12 Dec 2026, Quill Prospecting S2): A PROSPECT'S FOOTPRINT.
//   Jeff, 12 Dec: Prospects is the starting point — open Bergen Neighbors Media and work inside it: its footprint, its
//   scenarios, its titles. Each publisher now remembers one footprint group. New table prospect_footprints
//   (ix-prospect-schema-v1.0.5.sql); the publisher list carries footprintId.
//   · POST /vl/prospects/publishers/<id>/footprint   { groupId }  ('' clears) -> { publisher }
//   Deleting a publisher also drops its footprint row. Its group and scenarios stay.
//
// ============================================================
// INBXIFY — ix-prospect: Quill Prospecting's store (Vendor lists, Zip groups, Scenarios, Prospects).
//
// v1.0.8 (8 Dec 2026, Quill Prospecting S1): SCENARIOS — SPLITTING A FOOTPRINT INTO NEWSLETTERS.
//   Jeff, 8 Dec: a first group is the footprint (it discards most of a vendor list); the title groups come out of
//   the analysis. In between, a canvas: the footprint's town and zip lines down the side, newsletters 1 to N across,
//   a tick puts a line in a newsletter, totals underneath; several scenarios per footprint (his, Doug's), duplicated
//   and compared. New table scenarios (ix-prospect-schema-v1.0.4.sql). The tick layout is kept as JSON (data):
//   { newsletters: [{ id, name }], assign: { "<zip>|<town>": "<newsletter id>" } }. The numbers are worked out in
//   Quill from the footprint group, so a scenario follows the group when the group changes.
//   · GET  /vl/scenarios                    { scenarios: [{ id, name, groupId, data, created, updated }] }
//   · POST /vl/scenarios                    { name, groupId, data? } -> { scenario } (duplicate = create with data)
//   · POST /vl/scenarios/<id>/update        { name?, data? } -> { scenario }
//   · POST /vl/scenarios/<id>/delete
//
// v1.0.7 header follows.
// v1.0.7 (8 Dec 2026, Quill Prospecting S1): PROSPECTS — PUBLISHERS AND THEIR TITLES.
//   Jeff, 8 Dec: build the Prospects tab, first slice: publishers, their titles, and each title's Zip Code Email
//   Avails. A title's avails come from a linked saved group (Jeff's ruling: link a group, never type zips twice).
//   New tables (ix-prospect-schema-v1.0.3.sql): prospect_publishers, prospect_titles. Prospects are not Webflow
//   PUBLISHERS / TITLES: they become those only at onboarding.
//   · GET  /vl/prospects                          { publishers: [{ id, name, website, notes, created, titles: [{ id, name, groupId, notes }] }] }
//   · POST /vl/prospects/publishers               { name, website? } -> { publisher }
//   · POST /vl/prospects/publishers/<id>/update   { name?, website?, notes? } -> { publisher }
//   · POST /vl/prospects/publishers/<id>/delete   removes the publisher and its titles; groups are untouched
//   · POST /vl/prospects/titles                   { publisherId, name, groupId? } -> { title }
//   · POST /vl/prospects/titles/<id>/update       { name?, groupId? ('' unlinks), notes? } -> { title }
//   · POST /vl/prospects/titles/<id>/delete       removes the title; its group is untouched
//   A groupId must name a saved group. Deleting a group leaves titles pointing nowhere; Quill shows "group deleted".
//
// v1.0.6 header follows.
// v1.0.6 (8 Dec 2026, Quill Prospecting S1): REMOVE ROWS FROM A GROUP.
//   POST /vl/groups/<id>/update also takes remove: [{ z, r }]: those rows leave the group and its avails and actual
//   available are worked out again (preCut). Jeff, 8 Dec: "I see something I don't like" in an opened group.
//
// v1.0.5 header follows.
// v1.0.5 (8 Dec 2026, Quill Prospecting S1): RENAME A GROUP; CHANGE TOWNS INSIDE A GROUP.
//   · POST /vl/groups/<id>/update { name?, towns?: [{ z, r, t }] } renames the group and/or sets the town on the
//     group's rows with that zip and route. Each town set is also kept in route_towns (as POST /vl/route-towns), so
//     Find zips and later uploads show it. Answers the group as stored.
//
// v1.0.4 header follows.
// v1.0.4 (8 Dec 2026, Quill Prospecting S1): A LIST'S ROWS COME BACK IN ONE FIXED ORDER.
//   GET /vl/lists/<id>/rows orders by zip, route and then the row's storage order (rowid), so two rows with the same
//   zip and route always come back in the same place. Quill keeps a list's ticks by place (quill-prospecting v1.0.5).
//
// v1.0.3 header follows.
// v1.0.3 (8 Dec 2026, Quill Prospecting S1): ADD TO A SAVED GROUP.
//   Jeff, 8 Dec: "If I save something as a group, can I add to it later?" — yes.
//   · POST /vl/groups/<id>/add { picks: [{z, t, r, a}] } adds rows to the group. A zip and route already in the group
//     is not added twice. Totals are worked out again here. Answers the group as stored, with added and skipped.
//   · The rows must come from the group's own list (the page only offers groups saved from the list being searched);
//     this Worker does not check rows against the list.
//   No table change: zip_groups gains nothing (updated time is not kept).
//
// v1.0.2 header follows.
// v1.0.2 (8 Dec 2026, Quill Prospecting S1): A TOWN JEFF SETS FOR A ZIP AND ROUTE.
//   Jeff, 8 Dec: 07675 is Westwood by its Postal Service name, but its routes are in River Vale or Old Tappan. Let me
//   change the town on a row. New table route_towns (zip, route, town): the town Jeff set for a zip and carrier route
//   (route '' = the whole-zip row). Quill shows it in place of the list's town, in every list, and a group keeps the
//   town it showed when saved.
//   · GET  /vl/route-towns          { map: { "07675|C013": "River Vale", … } }
//   · POST /vl/route-towns          { zip, route, town }; a blank town removes the setting. Answers the stored row.
//
// v1.0.1 header follows.
// v1.0.1 (8 Dec 2026, Quill Prospecting S1): THE TOWN IS FILLED IN FROM THE ZIP ON IMPORT.
//   Jeff, 8 Dec: when a vendor list is imported, fill in the town that goes with each zip. New table zip_towns
//   (zip, town, state), loaded from ix-prospect-zip-towns-v1.0.0-console.sql: 5,689 zips for NJ, PA, NY, CT and DE,
//   the USPS city name, from the open "zipcodes" data set (npm zipcodes, MIT). It is data in D1, not code; another
//   state is more rows.
//   · POST /vl/lists/<id>/done now fills every row with no town from zip_towns before counting, and answers
//     townsFilled (rows filled) and townsMissing (rows still without a town: a zip not in zip_towns).
//   · A town the file itself gives is kept as the file gives it.
//   · GET /vl/towns?zips=07624,07627 answers { towns: { zip: town } } (at most 500 zips), so the upload preview can
//     show the towns before saving.
//   · /health also answers zipTowns, the number of zips loaded (0 means the towns file has not been run).
//   HARDCODING (provisional): HC-P-QPR1-8 the five states loaded (a data choice, in the SQL file, not in code).
//
// v1.0.0 header follows.
// v1.0.0 (8 Dec 2026, Quill Prospecting S1): FIRST BUILD.
//   Jeff, 3 and 8 Dec: upload each list vendor's zip file (Stirista, Data Axle, Nexstar) with an audience, a list
//   date and pre/post hygiene; search it; tick zips and carrier routes; save them as a named group for a prospect and
//   see the sum of avails. Build it into Quill now. Replaces the stop-gap artifact page "Quill · Vendor Lists".
//
//   STORE: Cloudflare D1, binding DB (database ix-prospect). Tables in ix-prospect-schema-v1.0.2.sql (zip_towns rows: ix-prospect-zip-towns-v1.0.0-console.sql):
//     vendors        the vendor names offered on upload (seeded: Stirista, Data Axle, Nexstar). Not in code.
//     audiences      the audience names offered on upload. Seeded with the three Jeff named (fixed = 1). An audience
//                    typed on upload is added here, so it is offered from then on (Jeff, 3 Dec).
//     vendor_lists   one row per uploaded file: vendor, audience, list date, hygiene, file, column match, states,
//                    zips, rows, total avails, complete (0 while rows are still arriving).
//     vendor_rows    the file's rows: zip, town, carrier route ('' = whole zip), avails.
//     zip_groups     a named set of ticked rows from one list, with the numbers as they were when saved.
//
//   ROUTES (every /vl route needs a Memberstack staff login, checked by ix-members /whoami through the MEMBERS
//   service binding, from an allowed origin):
//     GET  /health                         version, no login
//     GET  /vl/cms/publishers              { publishers[{id,name,slug,website}] } (v1.0.23, read only)
//     GET  /vl/meta                        { vendors[], audiences[{name,fixed}], preCut }
//     GET  /vl/lists                       { lists[] } newest list date first
//     POST /vl/lists                       { vendor, audience, date, pre, file, map, states[] } -> { id }
//                                          The vendor must be in vendors. A new audience is added to audiences.
//     POST /vl/lists/<id>/rows             { rows: [[zip, town, route, avails], …] } at most 2,000 per call
//     POST /vl/lists/<id>/done             fills missing towns from zip_towns (v1.0.1); counts zips, rows, avails; complete = 1
//     POST /vl/lists/<id>/delete           the list and its rows. Groups keep their saved numbers.
//     GET  /vl/lists/<id>/rows             { rows: [[zip, town, route, avails], …] } zip order
//     GET  /vl/groups                      { groups[] } newest first
//     POST /vl/groups                      { name, listId, picks: [{z, t, r, a}] } -> totals worked out here
//     POST /vl/groups/<id>/update          { name?, towns?:[{z,r,t}], remove?:[{z,r}] } rename; set towns; remove rows (v1.0.5, v1.0.6)
//     POST /vl/groups/<id>/add             { picks } adds rows; a zip and route already in it is skipped (v1.0.3)
//     POST /vl/groups/<id>/delete
//   Numbers count only when D1 says they were written (TOAST-TRUTH): each write answers what was stored.
//
//   CONFIG (Worker variable IX_CONFIG, JSON, never committed). Every key optional:
//     { "allowedOrigins": ["https://www.inbxify.com"],   default HC-P-QPR1-1
//       "preCut": 0.25 }                                 pre-hygiene reduction, default HC-P-QPR1-2
//
//   DEPLOY: see workers/ix-prospect/README in the PR. Bindings: DB (D1 ix-prospect), MEMBERS (service: ix-members).
//   HARDCODING (provisional): HC-P-QPR1-1 the allowed origin default; HC-P-QPR1-2 the 25% pre-hygiene cut default;
//   HC-P-QPR1-3 the 2,000-rows-per-call and 20-rows-per-statement limits (D1's 100 bound values per statement).

const VERSION = '1.0.30';
const MAX_ROWS_PER_CALL = 2000;   // HC-P-QPR1-3
const ROWS_PER_STMT = 20;         // HC-P-QPR1-3 (4 values a row; D1 allows 100 per statement)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cfg = config(env);
    const origin = request.headers.get('Origin') || '';
    const okO = !!origin && cfg.allowedOrigins.includes(origin);
    const cors = okO ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Max-Age': '600', 'Vary': 'Origin' } : { 'Vary': 'Origin' };
    const out = (body, status) => new Response(JSON.stringify(body), { status: status || 200,
      headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors) });

    if (request.method === 'OPTIONS') return new Response(null, { status: okO ? 204 : 403, headers: cors });
    if (url.pathname === '/health') {                                                     // v1.0.1: zipTowns
      let zipTowns = null;
      try { const z = env.DB ? await env.DB.prepare('SELECT COUNT(*) AS n FROM zip_towns').first() : null; zipTowns = z ? z.n : null; } catch (e) { zipTowns = 'zip_towns table missing'; }
      return out({ ok: true, worker: 'ix-prospect', version: VERSION, db: !!env.DB, members: !!env.MEMBERS, webflow: !!env.WEBFLOW_TOKEN, files: !!env.FILES, zipTowns });
    }
    if (!url.pathname.startsWith('/vl/')) return out({ ok: false, error: 'Unknown route.' }, 404);
    if (!okO) return out({ ok: false, error: 'This origin may not call ix-prospect.' }, 403);

    try {
      if (!env.DB) throw httpErr(500, 'The DB binding (D1 ix-prospect) is not set on ix-prospect.');
      const me = await needStaff(request, env);
      const who = String(me.email || me.memberId || 'staff');
      const db = env.DB;
      const p = url.pathname.split('/').filter(Boolean);   // ['vl', …]
      const M = request.method;

      if (p[1] === 'meta' && M === 'GET') return out(await meta(db, cfg));
      if (p[1] === 'route-towns' && M === 'GET') return out(await routeTowns(db));                       // v1.0.2
      if (p[1] === 'route-towns' && M === 'POST') return out(await setRouteTown(db, await body(request), who));   // v1.0.2
      if (p[1] === 'towns' && M === 'GET') return out(await towns(db, url.searchParams.get('zips') || ''));   // v1.0.1
      if (p[1] === 'lists') {
        if (p.length === 2 && M === 'GET') return out(await lists(db));
        if (p.length === 2 && M === 'POST') return out(await createList(db, await body(request), who));
        const id = p[2];
        if (!/^L[0-9a-z]{4,40}$/.test(id || '')) throw httpErr(400, 'That is not a list id.');
        if (p[3] === 'rows' && M === 'GET') return out(await listRows(db, id));
        if (p[3] === 'rows' && M === 'POST') return out(await addRows(db, id, await body(request)));
        if (p[3] === 'done' && M === 'POST') return out(await finishList(db, id));
        if (p[3] === 'delete' && M === 'POST') return out(await deleteList(db, id));
      }
      if (p[1] === 'prospects' && p[2] === 'publishers' && p[4] === 'files') return out(await noteFiles(db, env, M, p[3], url, request, who));   // v1.0.24
      if (p[1] === 'files' && p[3] === 'raw' && M === 'GET') {                                         // v1.0.24: stream the file
        const f = await fileRow(db, p[2]); if (!env.FILES) throw httpErr(500, 'Bind an R2 bucket to ix-prospect as FILES first.');
        const obj = f.r2_key ? await env.FILES.get(f.r2_key) : null; if (!obj) throw httpErr(404, 'That file is gone.');
        return new Response(obj.body, { headers: Object.assign({ 'Content-Type': f.mime || 'application/octet-stream', 'Content-Disposition': 'inline; filename="' + String(f.name || 'file').replace(/["\r\n]/g, '') + '"', 'Cache-Control': 'private, no-store' }, cors) });
      }
      if (p[1] === 'files' && p[3] === 'delete' && M === 'POST') return out(await deleteFile(db, env, p[2]));   // v1.0.24
      if (p[1] === 'prospects') {                                                                       // v1.0.7
        const a = await prospects(db, M, p, request, who, env, cfg);
        return a && a.stream ? new Response(a.stream, { headers: Object.assign({ 'Content-Type': a.mime, 'Cache-Control': 'private, no-store' }, cors) }) : out(a);   // v1.0.28: a PDF
      }
      if (p[1] === 'scenarios') return out(await scenarios(db, M, p, request, who));   // v1.0.8
      if (p[1] === 'faqs') return out(await faqs(db, M, p, request, who));   // v1.0.12
      if (p[1] === 'settings') return out(await settings(db, M, p, request, who));   // v1.0.18
      if (p[1] === 'cms' && p[2] === 'publishers' && M === 'GET') return out(await cmsPublishersList(env, cfg));   // v1.0.23
      if (p[1] === 'cms' && p[2] === 'publisher' && M === 'POST') return out(await cmsPublisher(db, env, cfg, await body(request), who));   // v1.0.21
      if (p[1] === 'fetch-page' && M === 'POST') return out(await fetchPage(await body(request)));   // v1.0.13
      if (p[1] === 'fetch-file' && M === 'POST') return out(await fetchFile(await body(request)));   // v1.0.17
      if (p[1] === 'fetch-pdf' && M === 'GET') { const f = await fetchPdf(url.searchParams.get('url')); return new Response(f, { headers: Object.assign({ 'Content-Type': 'application/pdf', 'Cache-Control': 'private, no-store' }, cors) }); }   // v1.0.29
      if (p[1] === 'groups') {
        if (p.length === 2 && M === 'GET') return out(await groups(db));
        if (p.length === 2 && M === 'POST') return out(await createGroup(db, await body(request), who, cfg));
        if (p[3] === 'delete' && M === 'POST') return out(await deleteGroup(db, p[2]));
        if (p[3] === 'update' && M === 'POST') return out(await updateGroup(db, p[2], await body(request), who, cfg));   // v1.0.5
        if (p[3] === 'add' && M === 'POST') return out(await addToGroup(db, p[2], await body(request), cfg));   // v1.0.3
        if (p[3] === 'note' && M === 'POST') return out(await setGroupNote(db, p[2], await body(request), who));   // v1.0.11
      }
      return out({ ok: false, error: 'Unknown route.' }, 404);
    } catch (e) {
      return out(Object.assign({ ok: false, error: (e && e.message) || String(e) }, e && e.existing ? { existing: e.existing } : {}), (e && e.status) || 500);
    }
  }
};

// ---- vendors and audiences ---------------------------------------------------------------------------------------

async function meta(db, cfg) {
  const v = await db.prepare('SELECT name FROM vendors ORDER BY sort, name').all();
  const a = await db.prepare('SELECT name, fixed FROM audiences ORDER BY fixed DESC, sort, name').all();
  return { ok: true, vendors: (v.results || []).map(r => r.name), audiences: (a.results || []).map(r => ({ name: r.name, fixed: !!r.fixed })), preCut: cfg.preCut };
}

// ---- lists -------------------------------------------------------------------------------------------------------

const LIST_COLS = 'id, vendor, audience, list_date, pre, file, col_map, states, zips, row_count, total, complete, uploaded_at, uploaded_by';
function listOut(r) {
  return { id: r.id, vendor: r.vendor, audience: r.audience, date: r.list_date, pre: !!r.pre, file: r.file || '', map: r.col_map || '',
    states: r.states ? r.states.split(',') : [], zips: r.zips || 0, rows: r.row_count || 0, total: r.total || 0, complete: !!r.complete,
    uploaded: r.uploaded_at, uploadedBy: r.uploaded_by || '' };
}

async function lists(db) {
  const r = await db.prepare('SELECT ' + LIST_COLS + ' FROM vendor_lists ORDER BY list_date DESC, uploaded_at DESC').all();
  return { ok: true, lists: (r.results || []).map(listOut) };
}

async function createList(db, b, who) {
  const vendor = str(b.vendor, 60), audience = str(b.audience, 80), date = str(b.date, 10);
  if (!vendor) throw httpErr(400, 'Choose a vendor.');
  if (!audience) throw httpErr(400, 'Choose or type an audience.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw httpErr(400, 'The list date must be a date.');
  const v = await db.prepare('SELECT name FROM vendors WHERE name = ?').bind(vendor).first();
  if (!v) throw httpErr(400, '"' + vendor + '" is not a vendor on the vendors list.');
  const states = (Array.isArray(b.states) ? b.states : []).map(s => str(s, 8)).filter(Boolean).slice(0, 20).join(',');
  const id = 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const now = new Date().toISOString();
  const stmts = [
    db.prepare('INSERT OR IGNORE INTO audiences (name, fixed, sort, added_at, added_by) VALUES (?, 0, 100, ?, ?)').bind(audience, now, who),
    db.prepare('INSERT INTO vendor_lists (id, vendor, audience, list_date, pre, file, col_map, states, zips, row_count, total, complete, uploaded_at, uploaded_by) ' +
      'VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 0, 0, ?, ?)').bind(id, vendor, audience, date, b.pre ? 1 : 0, str(b.file, 200), str(b.map, 600), states, now, who)
  ];
  await db.batch(stmts);
  const row = await db.prepare('SELECT ' + LIST_COLS + ' FROM vendor_lists WHERE id = ?').bind(id).first();
  if (!row) throw httpErr(500, 'The list was not stored.');
  const added = await db.prepare('SELECT added_at FROM audiences WHERE name = ?').bind(audience).first();
  return { ok: true, id, list: listOut(row), audienceAdded: !!(added && added.added_at === now) };
}

async function addRows(db, id, b) {
  const L = await db.prepare('SELECT id, complete FROM vendor_lists WHERE id = ?').bind(id).first();
  if (!L) throw httpErr(404, 'No such list.');
  if (L.complete) throw httpErr(409, 'This list is finished; upload a new list instead.');
  const rows = Array.isArray(b.rows) ? b.rows : [];
  if (!rows.length) throw httpErr(400, 'No rows were sent.');
  if (rows.length > MAX_ROWS_PER_CALL) throw httpErr(400, 'Send at most ' + MAX_ROWS_PER_CALL + ' rows per call.');
  const clean = [];
  rows.forEach(r => {
    if (!Array.isArray(r)) return;
    const zip = String(r[0] == null ? '' : r[0]).replace(/\D/g, '');
    const av = Math.round(Number(r[3]));
    if (zip.length !== 5 || !isFinite(av) || av < 0) return;
    clean.push([zip, str(r[1], 80), str(r[2], 12).toUpperCase(), av]);
  });
  const stmts = [];
  for (let i = 0; i < clean.length; i += ROWS_PER_STMT) {
    const part = clean.slice(i, i + ROWS_PER_STMT);
    const vals = [];
    part.forEach(r => vals.push(id, r[0], r[1], r[2], r[3]));
    stmts.push(db.prepare('INSERT INTO vendor_rows (list_id, zip, town, route, avails) VALUES ' + part.map(() => '(?, ?, ?, ?, ?)').join(', ')).bind(...vals));
  }
  if (stmts.length) await db.batch(stmts);
  const n = await db.prepare('SELECT COUNT(*) AS n FROM vendor_rows WHERE list_id = ?').bind(id).first();
  return { ok: true, stored: clean.length, skipped: rows.length - clean.length, rowsNow: (n && n.n) || 0 };
}

async function finishList(db, id) {
  // v1.0.1: fill the town from the zip where the file gave none.
  const fill = await db.prepare("UPDATE vendor_rows SET town = (SELECT t.town FROM zip_towns t WHERE t.zip = vendor_rows.zip) " +
    "WHERE list_id = ? AND (town IS NULL OR town = '') AND zip IN (SELECT zip FROM zip_towns)").bind(id).run();
  const miss = await db.prepare("SELECT COUNT(*) AS n FROM vendor_rows WHERE list_id = ? AND (town IS NULL OR town = '')").bind(id).first();
  const c = await db.prepare('SELECT COUNT(*) AS rows, COUNT(DISTINCT zip) AS zips, COALESCE(SUM(avails), 0) AS total FROM vendor_rows WHERE list_id = ?').bind(id).first();
  if (!c || !c.rows) throw httpErr(400, 'The list has no rows yet.');
  await db.prepare('UPDATE vendor_lists SET zips = ?, row_count = ?, total = ?, complete = 1 WHERE id = ?').bind(c.zips, c.rows, c.total, id).run();
  const row = await db.prepare('SELECT ' + LIST_COLS + ' FROM vendor_lists WHERE id = ?').bind(id).first();
  if (!row || !row.complete) throw httpErr(500, 'The list could not be marked finished.');
  return { ok: true, list: listOut(row), townsFilled: (fill && fill.meta && fill.meta.changes) || 0, townsMissing: (miss && miss.n) || 0 };
}

async function deleteList(db, id) {
  await db.batch([db.prepare('DELETE FROM vendor_rows WHERE list_id = ?').bind(id), db.prepare('DELETE FROM vendor_lists WHERE id = ?').bind(id)]);
  const still = await db.prepare('SELECT id FROM vendor_lists WHERE id = ?').bind(id).first();
  if (still) throw httpErr(500, 'The list is still there.');
  return { ok: true, deleted: id };
}

async function listRows(db, id) {
  const L = await db.prepare('SELECT id FROM vendor_lists WHERE id = ?').bind(id).first();
  if (!L) throw httpErr(404, 'No such list.');
  const r = await db.prepare('SELECT zip, town, route, avails FROM vendor_rows WHERE list_id = ? ORDER BY zip, route, rowid').bind(id).raw();   // v1.0.4: rowid
  return { ok: true, rows: r || [] };
}

// v1.0.1: towns for the upload preview.
async function towns(db, zipsParam) {
  const zips = Array.from(new Set(String(zipsParam).split(',').map(z => z.replace(/\D/g, '')).filter(z => z.length === 5))).slice(0, 500);
  const towns = {};
  for (let i = 0; i < zips.length; i += 90) {
    const part = zips.slice(i, i + 90);
    const r = await db.prepare('SELECT zip, town FROM zip_towns WHERE zip IN (' + part.map(() => '?').join(', ') + ')').bind(...part).all();
    (r.results || []).forEach(x => { towns[x.zip] = x.town; });
  }
  return { ok: true, towns };
}

// v1.0.2: towns Jeff set by zip and route.
async function routeTowns(db) {
  const r = await db.prepare('SELECT zip, route, town FROM route_towns').all();
  const map = {}; (r.results || []).forEach(x => { map[x.zip + '|' + (x.route || '')] = x.town; });
  return { ok: true, map };
}
async function setRouteTown(db, b, who) {
  const zip = String(b.zip || '').replace(/\D/g, ''), route = str(b.route, 12).toUpperCase(), town = str(b.town, 80);
  if (zip.length !== 5) throw httpErr(400, 'That is not a zip.');
  if (!town) {
    await db.prepare('DELETE FROM route_towns WHERE zip = ? AND route = ?').bind(zip, route).run();
    return { ok: true, zip, route, town: '' };
  }
  await db.prepare('INSERT INTO route_towns (zip, route, town, set_at, set_by) VALUES (?, ?, ?, ?, ?) ' +
    'ON CONFLICT (zip, route) DO UPDATE SET town = excluded.town, set_at = excluded.set_at, set_by = excluded.set_by')
    .bind(zip, route, town, new Date().toISOString(), who).run();
  const row = await db.prepare('SELECT town FROM route_towns WHERE zip = ? AND route = ?').bind(zip, route).first();
  if (!row || row.town !== town) throw httpErr(500, 'The town was not stored.');
  return { ok: true, zip, route, town: row.town };
}

// ---- groups ------------------------------------------------------------------------------------------------------

function groupOut(r) {
  let picks = [];
  try { picks = JSON.parse(r.picks || '[]'); } catch (e) { picks = []; }
  return { id: r.id, name: r.name, listId: r.list_id, vendor: r.vendor, audience: r.audience, listDate: r.list_date, pre: !!r.pre,
    picks, avails: r.avails || 0, actual: r.actual || 0, saved: r.saved_at, savedBy: r.saved_by || '',
    note: r.note || '', noteAt: r.note_at || '', noteBy: r.note_by || '' };                                    // v1.0.11
}
const GROUP_SQL = 'SELECT g.*, n.note AS note, n.updated_at AS note_at, n.updated_by AS note_by FROM zip_groups g LEFT JOIN group_notes n ON n.group_id = g.id';   // v1.0.11
async function setGroupNote(db, id, b, who) {                                                                   // v1.0.11
  if (!/^G[0-9a-z]{4,40}$/.test(id || '')) throw httpErr(400, 'That is not a group id.');
  if (!(await db.prepare('SELECT id FROM zip_groups WHERE id = ?').bind(id).first())) throw httpErr(404, 'No such group.');
  const note = String(b.note == null ? '' : b.note).replace(/\r\n?/g, '\n').trim();
  if (note.length > 2000) throw httpErr(400, 'Keep the note under 2,000 characters.');
  const now = new Date().toISOString();
  if (note) await db.prepare('INSERT INTO group_notes (group_id, note, updated_at, updated_by) VALUES (?, ?, ?, ?) ON CONFLICT(group_id) DO UPDATE SET note = excluded.note, updated_at = excluded.updated_at, updated_by = excluded.updated_by').bind(id, note, now, who).run();
  else await db.prepare('DELETE FROM group_notes WHERE group_id = ?').bind(id).run();
  const row = await db.prepare(GROUP_SQL + ' WHERE g.id = ?').bind(id).first();
  if ((row.note || '') !== note) throw httpErr(500, 'The note was not saved.');
  return { ok: true, group: groupOut(row) };
}

async function groups(db) {
  const r = await db.prepare(GROUP_SQL + ' ORDER BY g.saved_at DESC').all();
  return { ok: true, groups: (r.results || []).map(groupOut) };
}

async function createGroup(db, b, who, cfg) {
  const name = str(b.name, 120);
  if (!name) throw httpErr(400, 'Name the group.');
  const L = await db.prepare('SELECT id, vendor, audience, list_date, pre FROM vendor_lists WHERE id = ?').bind(str(b.listId, 60)).first();
  if (!L) throw httpErr(404, 'The list for this group is not there.');
  const picks = (Array.isArray(b.picks) ? b.picks : []).slice(0, 5000).map(p => ({
    z: String(p && p.z || '').replace(/\D/g, '').slice(0, 5), t: str(p && p.t, 80), r: str(p && p.r, 12), a: Math.max(0, Math.round(Number(p && p.a) || 0)) }))
    .filter(p => p.z.length === 5);
  if (!picks.length) throw httpErr(400, 'Tick at least one zip.');
  const avails = picks.reduce((s, p) => s + p.a, 0);
  const actual = picks.reduce((s, p) => s + (L.pre ? Math.round(p.a * (1 - cfg.preCut)) : p.a), 0);
  const id = 'G' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await db.prepare('INSERT INTO zip_groups (id, name, list_id, vendor, audience, list_date, pre, picks, avails, actual, saved_at, saved_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, name, L.id, L.vendor, L.audience, L.list_date, L.pre ? 1 : 0, JSON.stringify(picks), avails, actual, new Date().toISOString(), who).run();
  const row = await db.prepare(GROUP_SQL + ' WHERE g.id = ?').bind(id).first();
  if (!row) throw httpErr(500, 'The group was not stored.');
  return { ok: true, group: groupOut(row) };
}

// v1.0.3: add rows to a saved group.
async function addToGroup(db, id, b, cfg) {
  if (!/^G[0-9a-z]{4,40}$/.test(id || '')) throw httpErr(400, 'That is not a group id.');
  const G = await db.prepare('SELECT * FROM zip_groups WHERE id = ?').bind(id).first();
  if (!G) throw httpErr(404, 'No such group.');
  let picks = [];
  try { picks = JSON.parse(G.picks || '[]'); } catch (e) { picks = []; }
  const have = new Set(picks.map(p => p.z + '|' + (p.r || '')));
  const incoming = (Array.isArray(b.picks) ? b.picks : []).slice(0, 5000).map(p => ({
    z: String(p && p.z || '').replace(/\D/g, '').slice(0, 5), t: str(p && p.t, 80), r: str(p && p.r, 12), a: Math.max(0, Math.round(Number(p && p.a) || 0)) }))
    .filter(p => p.z.length === 5);
  const add = incoming.filter(p => { const k = p.z + '|' + p.r; if (have.has(k)) return false; have.add(k); return true; });
  if (add.length) {
    picks = picks.concat(add).sort((x, y) => (x.t + x.z + x.r).localeCompare(y.t + y.z + y.r));
    const avails = picks.reduce((s, p) => s + p.a, 0);
    const actual = picks.reduce((s, p) => s + (G.pre ? Math.round(p.a * (1 - cfg.preCut)) : p.a), 0);
    await db.prepare('UPDATE zip_groups SET picks = ?, avails = ?, actual = ? WHERE id = ?').bind(JSON.stringify(picks), avails, actual, id).run();
  }
  const row = await db.prepare(GROUP_SQL + ' WHERE g.id = ?').bind(id).first();
  return { ok: true, group: groupOut(row), added: add.length, skipped: incoming.length - add.length };
}

// v1.0.5: rename, and set towns on rows of a group.
async function updateGroup(db, id, b, who, cfg) {
  if (!/^G[0-9a-z]{4,40}$/.test(id || '')) throw httpErr(400, 'That is not a group id.');
  const G = await db.prepare('SELECT * FROM zip_groups WHERE id = ?').bind(id).first();
  if (!G) throw httpErr(404, 'No such group.');
  const name = b.name == null ? G.name : str(b.name, 120);
  if (!name) throw httpErr(400, 'Name the group.');
  let picks = [];
  try { picks = JSON.parse(G.picks || '[]'); } catch (e) { picks = []; }
  const towns = (Array.isArray(b.towns) ? b.towns : []).slice(0, 5000).map(x => ({ z: String(x && x.z || '').replace(/\D/g, ''), r: str(x && x.r, 12).toUpperCase(), t: str(x && x.t, 80) }))
    .filter(x => x.z.length === 5 && x.t);
  const want = {}; towns.forEach(x => { want[x.z + '|' + x.r] = x.t; });
  picks = picks.map(p => { const k = p.z + '|' + (p.r || ''); return want[k] ? Object.assign({}, p, { t: want[k] }) : p; })
    .sort((x, y) => (x.t + x.z + x.r).localeCompare(y.t + y.z + y.r));
  const drop = new Set((Array.isArray(b.remove) ? b.remove : []).map(x => String(x && x.z || '').replace(/\D/g, '') + '|' + str(x && x.r, 12).toUpperCase()));   // v1.0.6
  if (drop.size) picks = picks.filter(p => !drop.has(p.z + '|' + (p.r || '').toUpperCase()));
  const avails = picks.reduce((s2, p) => s2 + p.a, 0);
  const actual = picks.reduce((s2, p) => s2 + (G.pre ? Math.round(p.a * (1 - cfg.preCut)) : p.a), 0);
  const now = new Date().toISOString();
  const stmts = [db.prepare('UPDATE zip_groups SET name = ?, picks = ?, avails = ?, actual = ? WHERE id = ?').bind(name, JSON.stringify(picks), avails, actual, id)];
  towns.forEach(x => stmts.push(db.prepare('INSERT INTO route_towns (zip, route, town, set_at, set_by) VALUES (?, ?, ?, ?, ?) ' +
    'ON CONFLICT (zip, route) DO UPDATE SET town = excluded.town, set_at = excluded.set_at, set_by = excluded.set_by').bind(x.z, x.r, x.t, now, who)));
  await db.batch(stmts);
  const row = await db.prepare(GROUP_SQL + ' WHERE g.id = ?').bind(id).first();
  return { ok: true, group: groupOut(row), townsSet: towns.length, removed: drop.size };
}

async function deleteGroup(db, id) {
  if (!/^G[0-9a-z]{4,40}$/.test(id || '')) throw httpErr(400, 'That is not a group id.');
  await db.batch([db.prepare('DELETE FROM group_notes WHERE group_id = ?').bind(id), db.prepare('DELETE FROM zip_groups WHERE id = ?').bind(id)]);
  return { ok: true, deleted: id };
}

// ---- prospects (v1.0.7) ------------------------------------------------------------------------------------------

function newId(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function pubOut(r) { let pf = null; if (r.profile_data) { try { pf = JSON.parse(r.profile_data); } catch (e) { pf = null; } }   // v1.0.16: profile
  return { id: r.id, name: r.name, website: r.website || '', notes: r.notes || '', footprintId: r.footprint_id || '', addOns: [], created: r.created_at, profile: pf, profileAt: r.profile_at || '', titles: [] }; }
async function addOnsOf(db, ids) {                                                                    // v1.0.25: { publisherId: [groupId, …] }
  const out = {}; if (!ids.length) return out;
  try { ((await db.prepare('SELECT publisher_id, group_id FROM prospect_footprint_addons ORDER BY position, added_at').all()).results || []).forEach(r => { (out[r.publisher_id] = out[r.publisher_id] || []).push(r.group_id); }); }
  catch (e) { /* schema v1.0.14 not run yet */ }
  return out;
}
async function pubWithAddOns(db, r) { const o = pubOut(r); o.addOns = (await addOnsOf(db, [o.id]))[o.id] || []; return o; }
function titleOut(r, cov) { return { id: r.id, publisherId: r.publisher_id, name: r.name, groupId: r.group_id || '', scenarioId: r.scenario_id || '', newsletterId: r.newsletter_id || '', notes: r.notes || '', liveTaId: r.live_ta_id || '', liveName: r.live_ta_name || '', created: r.created_at, coverage: (cov && cov[r.id]) || [] }; }
async function coverageOf(db, ids) {                                                                  // v1.0.15
  const out = {}; if (!ids.length) return out;
  for (let i = 0; i < ids.length; i += 80) {
    const part = ids.slice(i, i + 80);
    ((await db.prepare('SELECT title_id, line_key FROM prospect_title_coverage WHERE title_id IN (' + part.map(() => '?').join(',') + ')').bind(...part).all()).results || [])
      .forEach(r => { (out[r.title_id] = out[r.title_id] || []).push(r.line_key); });
  }
  return out;
}
const TITLE_SQL = 'SELECT t.*, s.scenario_id, s.newsletter_id, l.ta_id AS live_ta_id, l.ta_name AS live_ta_name FROM prospect_titles t LEFT JOIN prospect_title_sources s ON s.title_id = t.id LEFT JOIN prospect_title_live l ON l.title_id = t.id';
// v1.0.30: a linked title's issues are kept. what = the plain words for the thing being deleted.
async function refuseIfLive(db, where, id, what) {
  const r = await db.prepare('SELECT t.name, l.ta_name FROM prospect_title_live l JOIN prospect_titles t ON t.id = l.title_id WHERE ' + where + ' = ? LIMIT 1').bind(id).first();
  if (r) throw httpErr(409, 'Not deleted: ' + r.name + ' is linked to the live title ' + r.ta_name + ', so ' + what + ' must be kept.');
}   // v1.0.10

async function prospects(db, M, p, request, who, env, cfg) {
  const kind = p[2], id = p[3], verb = p[4];
  if (!kind && M === 'GET') {
    const pubs = (await db.prepare('SELECT p.*, f.group_id AS footprint_id, pp.data AS profile_data, pp.updated_at AS profile_at FROM prospect_publishers p LEFT JOIN prospect_footprints f ON f.publisher_id = p.id LEFT JOIN prospect_profiles pp ON pp.publisher_id = p.id ORDER BY p.name COLLATE NOCASE').all()).results || [];
    const titles = (await db.prepare(TITLE_SQL + ' ORDER BY t.name COLLATE NOCASE').all()).results || [];
    const by = {}; const list = pubs.map(r => (by[r.id] = pubOut(r)));
    const cov = await coverageOf(db, titles.map(t => t.id));                                         // v1.0.15
    const aos = await addOnsOf(db, list.map(x => x.id)); list.forEach(x => { x.addOns = aos[x.id] || []; });   // v1.0.25
    titles.forEach(t => { if (by[t.publisher_id]) by[t.publisher_id].titles.push(titleOut(t, cov)); });
    return { ok: true, publishers: list };
  }
  if (kind === 'publishers' && verb === 'reads') return await issueReads(db, M, id, p[5], p[6], request, who, env);   // v1.0.19
  if (M !== 'POST') throw httpErr(404, 'Unknown route.');
  const b = await body(request), now = new Date().toISOString();
  if (kind === 'publishers') {
    if (!id) {
      const name = str(b.name, 120); if (!name) throw httpErr(400, 'Name the publisher.');
      const nid = newId('P');
      await db.prepare('INSERT INTO prospect_publishers (id, name, website, notes, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(nid, name, str(b.website, 300), str(b.notes, 2000), now, who).run();
      const r = await db.prepare('SELECT * FROM prospect_publishers WHERE id = ?').bind(nid).first();
      if (!r) throw httpErr(500, 'The publisher was not stored.');
      return { ok: true, publisher: pubOut(r) };
    }
    if (!/^P[0-9a-z]{4,40}$/.test(id)) throw httpErr(400, 'That is not a publisher id.');
    const cur = await db.prepare('SELECT * FROM prospect_publishers WHERE id = ?').bind(id).first();
    if (!cur) throw httpErr(404, 'No such publisher.');
    if (verb === 'update') {
      const name = b.name == null ? cur.name : str(b.name, 120); if (!name) throw httpErr(400, 'Name the publisher.');
      await db.prepare('UPDATE prospect_publishers SET name = ?, website = ?, notes = ? WHERE id = ?')
        .bind(name, b.website == null ? cur.website : str(b.website, 300), b.notes == null ? cur.notes : str(b.notes, 2000), id).run();
      return { ok: true, publisher: pubOut(await db.prepare('SELECT p.*, f.group_id AS footprint_id FROM prospect_publishers p LEFT JOIN prospect_footprints f ON f.publisher_id = p.id WHERE p.id = ?').bind(id).first()) };
    }
    if (verb === 'profile') {                                                                          // v1.0.16
      if (!(await db.prepare('SELECT id FROM prospect_publishers WHERE id = ?').bind(id).first())) throw httpErr(404, 'That prospect is not there.');
      if (b.profile === null) { await db.prepare('DELETE FROM prospect_profiles WHERE publisher_id = ?').bind(id).run(); return { ok: true, profile: null }; }
      if (!b.profile || typeof b.profile !== 'object' || Array.isArray(b.profile)) throw httpErr(400, 'Send the details as an object.');
      const js = JSON.stringify(b.profile); if (js.length > 200000) throw httpErr(400, 'The details are too long (over 200 kB).');   // v1.0.29: was 40 kB; the rate card and joined advertisers live here
      await db.prepare('INSERT INTO prospect_profiles (publisher_id, data, updated_at, updated_by) VALUES (?, ?, ?, ?) ON CONFLICT(publisher_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by').bind(id, js, now, who).run();
      return { ok: true, profile: b.profile, profileAt: now };
    }
    if (verb === 'coverage') {                                                                         // v1.0.15
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 60); if (!items.length) throw httpErr(400, 'Nothing to save.');
      const mine = new Set(((await db.prepare('SELECT id FROM prospect_titles WHERE publisher_id = ?').bind(id).all()).results || []).map(r => r.id));
      const stmts = [];
      for (const it of items) {
        let tid = str(it && it.titleId, 60);
        if (tid) { if (!mine.has(tid)) throw httpErr(400, 'A print title is not this publisher\'s.'); }
        else {
          const name = str(it && it.name, 120); if (!name) throw httpErr(400, 'Name every new print title.');
          tid = newId('T'); mine.add(tid);
          stmts.push(db.prepare('INSERT INTO prospect_titles (id, publisher_id, name, group_id, notes, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(tid, id, name, '', '', now, who));
        }
        const keys = [...new Set((Array.isArray(it.keys) ? it.keys : []).slice(0, 2000).map(k => str(k, 120)).filter(Boolean))];
        stmts.push(db.prepare('DELETE FROM prospect_title_coverage WHERE title_id = ?').bind(tid));
        keys.forEach(k => stmts.push(db.prepare('INSERT OR IGNORE INTO prospect_title_coverage (title_id, line_key) VALUES (?, ?)').bind(tid, k)));
      }
      for (let i = 0; i < stmts.length; i += 400) await db.batch(stmts.slice(i, i + 400));
      const rows = (await db.prepare(TITLE_SQL + ' WHERE t.publisher_id = ? ORDER BY t.name COLLATE NOCASE').bind(id).all()).results || [];
      const cov = await coverageOf(db, rows.map(r => r.id));
      return { ok: true, titles: rows.map(r => titleOut(r, cov)) };
    }
    if (verb === 'from-scenario') {                                                                    // v1.0.10
      const sc = await db.prepare('SELECT * FROM scenarios WHERE id = ?').bind(str(b.scenarioId, 60)).first();
      if (!sc) throw httpErr(400, 'That scenario is not there.');
      let data = {}; try { data = JSON.parse(sc.data || '{}'); } catch (e) { data = {}; }
      const nls = Array.isArray(data.newsletters) ? data.newsletters : [];
      if (!nls.length) throw httpErr(400, 'That scenario has no newsletters.');
      const have = new Set(((await db.prepare('SELECT s.newsletter_id FROM prospect_title_sources s JOIN prospect_titles t ON t.id = s.title_id WHERE t.publisher_id = ? AND s.scenario_id = ?').bind(id, sc.id).all()).results || []).map(r => r.newsletter_id));
      const made = [], stmts = [], linked = [];
      const loose = x => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim();                   // v1.0.14: link hand-made titles by name
      const free = ((await db.prepare('SELECT t.id, t.name FROM prospect_titles t LEFT JOIN prospect_title_sources s ON s.title_id = t.id WHERE t.publisher_id = ? AND s.title_id IS NULL').bind(id).all()).results || []);
      const byName = {}; free.forEach(r => { if (!byName[loose(r.name)]) byName[loose(r.name)] = r.id; });
      nls.forEach(n => {
        if (have.has(n.id)) return;
        const hit = byName[loose(n.name)];
        if (hit) { delete byName[loose(n.name)]; linked.push(hit);
          stmts.push(db.prepare('INSERT INTO prospect_title_sources (title_id, scenario_id, newsletter_id) VALUES (?, ?, ?)').bind(hit, sc.id, str(n.id, 20)));
          stmts.push(db.prepare("UPDATE prospect_titles SET group_id = '' WHERE id = ?").bind(hit)); return; }
        const tid = newId('T'); made.push(tid);
        stmts.push(db.prepare('INSERT INTO prospect_titles (id, publisher_id, name, group_id, notes, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(tid, id, str(n.name, 120) || 'Untitled', '', '', now, who));
        stmts.push(db.prepare('INSERT INTO prospect_title_sources (title_id, scenario_id, newsletter_id) VALUES (?, ?, ?)').bind(tid, sc.id, str(n.id, 20)));
      });
      if (stmts.length) await db.batch(stmts);
      const rows = made.length ? ((await db.prepare(TITLE_SQL + ' WHERE t.id IN (' + made.map(() => '?').join(',') + ')').bind(...made).all()).results || []) : [];
      if (rows.length !== made.length) throw httpErr(500, 'Some titles were not stored.');
      const lrows = linked.length ? ((await db.prepare(TITLE_SQL + ' WHERE t.id IN (' + linked.map(() => '?').join(',') + ')').bind(...linked).all()).results || []) : [];
      return { ok: true, titles: rows.map(titleOut), linked: lrows.map(titleOut), skipped: nls.length - made.length - linked.length };
    }
    if (verb === 'footprint') {                                                                        // v1.0.9
      const g = str(b.groupId, 60);
      if (g) {
        if (!(await db.prepare('SELECT id FROM zip_groups WHERE id = ?').bind(g).first())) throw httpErr(400, 'That group is not there.');
        await db.prepare('INSERT INTO prospect_footprints (publisher_id, group_id, updated_at) VALUES (?, ?, ?) ON CONFLICT(publisher_id) DO UPDATE SET group_id = excluded.group_id, updated_at = excluded.updated_at').bind(id, g, now).run();
      } else await db.prepare('DELETE FROM prospect_footprints WHERE publisher_id = ?').bind(id).run();
      const r = await db.prepare('SELECT p.*, f.group_id AS footprint_id FROM prospect_publishers p LEFT JOIN prospect_footprints f ON f.publisher_id = p.id WHERE p.id = ?').bind(id).first();
      if ((r.footprint_id || '') !== g) throw httpErr(500, 'The footprint was not saved.');
      if (g) { try { await db.prepare('DELETE FROM prospect_footprint_addons WHERE publisher_id = ? AND group_id = ?').bind(id, g).run(); } catch (e) {} }   // v1.0.25: a main is never also an add-on
      return { ok: true, publisher: await pubWithAddOns(db, r) };
    }
    if (verb === 'addons') {                                                                           // v1.0.25
      const g = str(b.groupId, 60); if (!g) throw httpErr(400, 'Choose the group.');
      if (!(await db.prepare('SELECT id FROM prospect_publishers WHERE id = ?').bind(id).first())) throw httpErr(404, 'No such publisher.');
      try {
        if (b.remove) await db.prepare('DELETE FROM prospect_footprint_addons WHERE publisher_id = ? AND group_id = ?').bind(id, g).run();
        else {
          if (!(await db.prepare('SELECT id FROM zip_groups WHERE id = ?').bind(g).first())) throw httpErr(400, 'That group is not there.');
          const main = await db.prepare('SELECT group_id FROM prospect_footprints WHERE publisher_id = ?').bind(id).first();
          if (main && main.group_id === g) throw httpErr(400, 'That group is the main footprint.');
          const pos = await db.prepare('SELECT COALESCE(MAX(position), 0) + 1 AS n FROM prospect_footprint_addons WHERE publisher_id = ?').bind(id).first();
          await db.prepare('INSERT INTO prospect_footprint_addons (publisher_id, group_id, position, added_at, added_by) VALUES (?, ?, ?, ?, ?) ON CONFLICT(publisher_id, group_id) DO NOTHING').bind(id, g, (pos && pos.n) || 1, now, who).run();
        }
      } catch (e) { if (e.status) throw e; throw httpErr(500, 'Run ix-prospect schema v1.0.14 first (' + e.message + ').'); }
      const r = await db.prepare('SELECT p.*, f.group_id AS footprint_id FROM prospect_publishers p LEFT JOIN prospect_footprints f ON f.publisher_id = p.id WHERE p.id = ?').bind(id).first();
      const o = await pubWithAddOns(db, r);
      if (!b.remove && o.addOns.indexOf(g) < 0) throw httpErr(500, 'The add-on was not saved.');
      return { ok: true, publisher: o };
    }
    if (verb === 'delete') {
      await refuseIfLive(db, 't.publisher_id', id, 'this prospect and its print issues');            // v1.0.30: before anything goes
      const cmsDone = await cmsDeleteFor(db, env, cfg, id);                                         // v1.0.22: before any local delete
      await deleteFilesFor(db, env, id);                                                              // v1.0.24
      try { await db.prepare('DELETE FROM prospect_footprint_addons WHERE publisher_id = ?').bind(id).run(); } catch (e) {}   // v1.0.25
      await db.prepare('DELETE FROM prospect_issue_reads WHERE publisher_id = ?').bind(id).run();   // v1.0.19
      await db.batch([db.prepare('DELETE FROM prospect_title_sources WHERE title_id IN (SELECT id FROM prospect_titles WHERE publisher_id = ?)').bind(id), db.prepare('DELETE FROM prospect_title_coverage WHERE title_id IN (SELECT id FROM prospect_titles WHERE publisher_id = ?)').bind(id), db.prepare('DELETE FROM prospect_titles WHERE publisher_id = ?').bind(id), db.prepare('DELETE FROM prospect_footprints WHERE publisher_id = ?').bind(id), db.prepare('DELETE FROM prospect_publishers WHERE id = ?').bind(id)]);
      return { ok: true, deleted: id, cms: cmsDone };
    }
  }
  if (kind === 'titles') {
    const checkGroup = async g => { if (g && !(await db.prepare('SELECT id FROM zip_groups WHERE id = ?').bind(g).first())) throw httpErr(400, 'That group is not there.'); };
    if (!id) {
      const pub = await db.prepare('SELECT id FROM prospect_publishers WHERE id = ?').bind(str(b.publisherId, 60)).first();
      if (!pub) throw httpErr(404, 'No such publisher.');
      const name = str(b.name, 120); if (!name) throw httpErr(400, 'Name the title.');
      const g = str(b.groupId, 60); await checkGroup(g);
      const nid = newId('T');
      await db.prepare('INSERT INTO prospect_titles (id, publisher_id, name, group_id, notes, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(nid, pub.id, name, g, str(b.notes, 2000), now, who).run();
      const r = await db.prepare('SELECT * FROM prospect_titles WHERE id = ?').bind(nid).first();
      if (!r) throw httpErr(500, 'The title was not stored.');
      return { ok: true, title: titleOut(r) };
    }
    if (!/^T[0-9a-z]{4,40}$/.test(id)) throw httpErr(400, 'That is not a title id.');
    const cur = await db.prepare('SELECT * FROM prospect_titles WHERE id = ?').bind(id).first();
    if (!cur) throw httpErr(404, 'No such title.');
    if (verb === 'update') {
      const name = b.name == null ? cur.name : str(b.name, 120); if (!name) throw httpErr(400, 'Name the title.');
      const g = b.groupId == null ? (cur.group_id || '') : str(b.groupId, 60); await checkGroup(g);
      await db.prepare('UPDATE prospect_titles SET name = ?, group_id = ?, notes = ? WHERE id = ?')
        .bind(name, g, b.notes == null ? cur.notes : str(b.notes, 2000), id).run();
      return { ok: true, title: titleOut(await db.prepare(TITLE_SQL + ' WHERE t.id = ?').bind(id).first()) };
    }
    if (verb === 'source') {                                                                           // v1.0.14
      const scid = str(b.scenarioId, 60), nid = str(b.newsletterId, 20), stmts = [db.prepare('DELETE FROM prospect_title_sources WHERE title_id = ?').bind(id)];
      if (scid) {
        const sc = await db.prepare('SELECT * FROM scenarios WHERE id = ?').bind(scid).first(); if (!sc) throw httpErr(400, 'That scenario is not there.');
        let data = {}; try { data = JSON.parse(sc.data || '{}'); } catch (e) { data = {}; }
        if (!(Array.isArray(data.newsletters) ? data.newsletters : []).some(n => n && n.id === nid)) throw httpErr(400, 'That newsletter is not in the scenario. Save the scenario first.');
        stmts.push(db.prepare('INSERT INTO prospect_title_sources (title_id, scenario_id, newsletter_id) VALUES (?, ?, ?)').bind(id, scid, nid));
        stmts.push(db.prepare("UPDATE prospect_titles SET group_id = '' WHERE id = ?").bind(id));
      }
      await db.batch(stmts);
      return { ok: true, title: titleOut(await db.prepare(TITLE_SQL + ' WHERE t.id = ?').bind(id).first()) };
    }
    if (verb === 'live') {                                                                             // v1.0.30
      const ta = str(b.taId, 24), nm = str(b.taName, 120);
      if (!ta) await db.prepare('DELETE FROM prospect_title_live WHERE title_id = ?').bind(id).run();
      else {
        if (!/^[0-9a-f]{24}$/.test(ta) || !nm) throw httpErr(400, 'Choose the live title from the list.');
        const o = await db.prepare('SELECT t.name FROM prospect_title_live l JOIN prospect_titles t ON t.id = l.title_id WHERE l.ta_id = ? AND l.title_id <> ?').bind(ta, id).first();
        if (o) throw httpErr(409, nm + ' is already linked to the print title ' + o.name + '.');
        await db.prepare('INSERT INTO prospect_title_live (title_id, ta_id, ta_name, linked_at, linked_by) VALUES (?, ?, ?, ?, ?) ON CONFLICT(title_id) DO UPDATE SET ta_id = excluded.ta_id, ta_name = excluded.ta_name, linked_at = excluded.linked_at, linked_by = excluded.linked_by').bind(id, ta, nm, now, who).run();
      }
      const t = await db.prepare(TITLE_SQL + ' WHERE t.id = ?').bind(id).first();
      if ((t.live_ta_id || '') !== ta) throw httpErr(500, 'The link was not stored.');
      return { ok: true, title: titleOut(t, await coverageOf(db, [id])) };
    }
    if (verb === 'delete') { await refuseIfLive(db, 't.id', id, 'the print title and its issues'); await db.batch([db.prepare('DELETE FROM prospect_title_live WHERE title_id = ?').bind(id), db.prepare('DELETE FROM prospect_title_sources WHERE title_id = ?').bind(id), db.prepare('DELETE FROM prospect_title_coverage WHERE title_id = ?').bind(id), db.prepare('DELETE FROM prospect_titles WHERE id = ?').bind(id)]); return { ok: true, deleted: id }; }
  }
  throw httpErr(404, 'Unknown route.');
}

// ---- FAQs (v1.0.12) ----------------------------------------------------------------------------------------------

function faqOut(r) { return { id: r.id, question: r.question, answer: r.answer, position: r.position, updated: r.updated_at, updatedBy: r.updated_by || '' }; }
function faqText(v, max) { return String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').trim().slice(0, max); }
async function faqList(db) { return ((await db.prepare('SELECT * FROM faqs ORDER BY position, created_at').all()).results || []).map(faqOut); }
// ---- issue reads (v1.0.19; reviewed and confirmed since v1.0.27) ---------------------------------------------------
const READ_COLS = 'id, title_id, month, covers, label, pages, source, counts, created_at, created_by';
const READ_COLS_27 = READ_COLS + ', confirmed_at, confirmed_by, updated_at, updated_by, LENGTH(items) AS items_len, (pieces IS NOT NULL) AS reviewed';
const noColumn = e => /no such column|has no column/i.test(String((e && e.message) || e));
function readOut(r, full) {
  const j = (v, d) => { try { return JSON.parse(v); } catch (e) { return d; } };
  const o = { id: r.id, titleId: r.title_id, month: r.month, covers: j(r.covers, [r.month]), label: r.label || '', pages: r.pages, source: r.source || '', counts: j(r.counts, {}), at: r.created_at, by: r.created_by || '',
    confirmedAt: r.confirmed_at || '', confirmedBy: r.confirmed_by || '', updatedAt: r.updated_at || '', updatedBy: r.updated_by || '',
    detail: (r.items_len != null ? r.items_len : String(r.items || '').length) > 2, reviewed: r.reviewed != null ? !!r.reviewed : !!r.pieces };
  if (full) { o.items = j(r.items, []); o.pieces = r.pieces ? j(r.pieces, null) : null; }
  return o;
}
function readCounts(v) {
  const c = JSON.stringify(v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  if (c.length > 20000) throw httpErr(400, 'The counts are too long.');
  return c;
}
const PDF_MAX = 95 * 1024 * 1024;
const issueDir = pid => 'prospects/' + pid + '/issues/';
const issueKey = r => issueDir(r.publisher_id) + r.title_id + '/' + r.month + '.pdf';
async function issuePdfs(env, pid) {                                                                  // v1.0.28: the keys kept for one prospect
  const keys = []; if (!env.FILES) return keys;
  for (let cursor; ;) { const l = await env.FILES.list({ prefix: issueDir(pid), cursor }); l.objects.forEach(o => keys.push(o.key)); if (!l.truncated) return keys; cursor = l.cursor; }
}
async function issueReads(db, M, pid, rid, act, request, who, env) {
  if (!/^P[0-9a-z]{4,40}$/.test(pid || '')) throw httpErr(400, 'That is not a publisher id.');
  if (!(await db.prepare('SELECT id FROM prospect_publishers WHERE id = ?').bind(pid).first())) throw httpErr(404, 'That prospect is not there.');
  const one = id => db.prepare('SELECT * FROM prospect_issue_reads WHERE id = ? AND publisher_id = ?').bind(id, pid).first();
  if (M === 'GET' && !rid) {
    const q = cols => db.prepare('SELECT ' + cols + ' FROM prospect_issue_reads WHERE publisher_id = ? ORDER BY title_id, month').bind(pid).all();
    let res; try { res = await q(READ_COLS_27); } catch (e) { if (!noColumn(e)) throw e; res = await q(READ_COLS + ', LENGTH(items) AS items_len'); }   // before schema v1.0.15
    const kept = new Set(await issuePdfs(env, pid));
    return { ok: true, reads: (res.results || []).map(r => Object.assign(readOut(r, false), { pdf: kept.has(issueDir(pid) + r.title_id + '/' + r.month + '.pdf') })) };
  }
  if (rid && act === 'pdf') {                                                                        // v1.0.28
    const r = await one(rid); if (!r) throw httpErr(404, 'That read is not there.');
    if (!env.FILES) throw httpErr(500, 'Bind an R2 bucket to ix-prospect as FILES first.');
    if (M === 'GET') { const o = await env.FILES.get(issueKey(r)); if (!o) throw httpErr(404, 'No PDF is kept for this issue.'); return { stream: o.body, size: o.size, mime: 'application/pdf' }; }
    if (M !== 'POST') throw httpErr(405, 'Use GET or POST.');
    const size = Number(request.headers.get('Content-Length')) || 0; if (size > PDF_MAX) throw httpErr(413, 'A PDF can be up to 95 MB.');
    if (!/^application\/pdf/.test(request.headers.get('Content-Type') || '') || !request.body) throw httpErr(400, 'Send the PDF itself.');
    await env.FILES.put(issueKey(r), request.body, { httpMetadata: { contentType: 'application/pdf' } });
    return { ok: true, pdf: true };
  }
  if (M === 'GET') { const r = await one(rid); if (!r) throw httpErr(404, 'That read is not there.'); return { ok: true, read: readOut(r, true) }; }
  if (M !== 'POST') throw httpErr(405, 'Use GET or POST.');
  if (rid && act === 'delete') { const r = await one(rid); if (r) await refuseIfLive(db, 't.id', r.title_id, 'its print issues and their PDFs'); if (r && env.FILES) await env.FILES.delete(issueKey(r)); await db.prepare('DELETE FROM prospect_issue_reads WHERE id = ? AND publisher_id = ?').bind(rid, pid).run(); return { ok: true, deleted: rid }; }
  const b = await body(request), now = new Date().toISOString();
  if (rid && act === 'save') {                                                                       // v1.0.27
    const r = await one(rid); if (!r) throw httpErr(404, 'That read is not there. It may have been read again or deleted.');
    if (!('updated_at' in r)) throw httpErr(409, 'The database needs ix-prospect-schema-v1.0.15 first.');
    const was = r.updated_at || '';
    if (b.updatedAt !== undefined && String(b.updatedAt || '') !== was) throw httpErr(409, 'This issue was saved in another window after you opened it. Reload the page to see it.');
    const set = ['updated_at = ?', 'updated_by = ?'], v = [now, who];
    if (b.counts !== undefined) { set.push('counts = ?'); v.push(readCounts(b.counts)); }
    if (b.pieces !== undefined) {
      if (!Array.isArray(b.pieces) || b.pieces.some(x => !x || typeof x !== 'object' || !x.id || !x.k || !Array.isArray(x.parts))) throw httpErr(400, 'The pieces are not a list of tiles.');
      const pc = JSON.stringify(b.pieces); if (pc.length > 400000) throw httpErr(400, 'The tiles are too long (over 400 kB).');
      set.push('pieces = ?'); v.push(pc);
    }
    if (b.confirm === true) { set.push('confirmed_at = ?', 'confirmed_by = ?'); v.push(now, who); }
    if (b.confirm === false) set.push('confirmed_at = NULL', 'confirmed_by = NULL');
    const w = await db.prepare('UPDATE prospect_issue_reads SET ' + set.join(', ') + " WHERE id = ? AND publisher_id = ? AND COALESCE(updated_at, '') = ?").bind(...v, rid, pid, was).run();
    if (w.meta && w.meta.changes === 0) throw httpErr(409, 'This issue was saved in another window at the same moment. Reload the page to see it.');
    return { ok: true, read: readOut(await one(rid), true) };
  }
  if (rid) throw httpErr(404, 'Unknown route.');
  const r = b.read || {};
  const tid = str(r.titleId, 60), month = str(r.month, 7);
  if (!(await db.prepare('SELECT id FROM prospect_titles WHERE id = ? AND publisher_id = ?').bind(tid, pid).first())) throw httpErr(400, 'That print title is not this publisher\'s.');
  if (!/^\d{4}-\d{2}$/.test(month)) throw httpErr(400, 'Give the issue month as YYYY-MM.');
  const covers = [...new Set([month].concat(Array.isArray(r.covers) ? r.covers : []).map(m => str(m, 7)).filter(m => /^\d{4}-\d{2}$/.test(m)))].sort().slice(0, 12);
  const counts = readCounts(r.counts), pages = Math.max(0, Math.min(999, parseInt(r.pages, 10) || 0));
  const old = await db.prepare('SELECT * FROM prospect_issue_reads WHERE publisher_id = ? AND title_id = ? AND month = ?').bind(pid, tid, month).first();
  if (old && !Array.isArray(r.items)) {                                                              // v1.0.27: counts alone never cost the page detail
    await db.prepare('UPDATE prospect_issue_reads SET covers = ?, label = ?, pages = ?, source = ?, counts = ? WHERE id = ?').bind(JSON.stringify(covers), str(r.label, 60), pages, str(r.source, 200), counts, old.id).run();
    return { ok: true, read: readOut(await one(old.id), false) };
  }
  if (old && old.confirmed_at && b.replace !== true) throw httpErr(409, 'That issue is here already and confirmed. Reading it again would replace the confirmed tiles.');
  const items = JSON.stringify(Array.isArray(r.items) ? r.items : []);
  if (items.length > 200000) throw httpErr(400, 'The page detail is too long (over 200 kB).');
  const nid = newId('R');
  await db.batch([db.prepare('DELETE FROM prospect_issue_reads WHERE publisher_id = ? AND title_id = ? AND month = ?').bind(pid, tid, month),
    db.prepare('INSERT INTO prospect_issue_reads (id, publisher_id, title_id, month, covers, label, pages, source, counts, items, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(nid, pid, tid, month, JSON.stringify(covers), str(r.label, 60), pages, str(r.source, 200), counts, items, now, who)]);
  return { ok: true, read: readOut(await one(nid), false) };
}

// ---- create publisher record (v1.0.21) ----------------------------------------------------------------------------
const WF = 'https://api.webflow.com/v2';
async function wf(env, method, path, payload) {
  const r = await fetch(WF + path, { method, headers: { Authorization: 'Bearer ' + env.WEBFLOW_TOKEN, 'Content-Type': 'application/json', accept: 'application/json' }, body: payload ? JSON.stringify(payload) : undefined });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
  if (!r.ok) throw httpErr(r.status === 429 ? 503 : 502, 'Webflow said ' + r.status + ': ' + ((j && (j.message || (j.details && JSON.stringify(j.details)))) || t.slice(0, 200)));
  return j || {};
}
function slugify(v) { return String(v || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80); }
function normName(v) { return String(v || '').toLowerCase().replace(/&/g, 'and').replace(/\b(inc|llc|co|corp|company|the)\b/g, '').replace(/[^a-z0-9]+/g, ''); }
function asUrl(v, host) {
  v = String(v || '').trim(); if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v.slice(0, 500);
  if (host && /^@?[A-Za-z0-9_.]+$/.test(v) && !/\./.test(v.replace(/^@/, ''))) return 'https://' + host + '/' + v.replace(/^@/, '');
  return ('https://' + v.replace(/^\/+/, '')).slice(0, 500);
}
const FILE_MAX = 25 * 1024 * 1024, TEXT_MAX = 200000;                                             // v1.0.24
async function fileRow(db, fid) {
  if (!/^F[0-9a-z]{6,40}$/.test(fid || '')) throw httpErr(400, 'That is not a file id.');
  const f = await db.prepare('SELECT * FROM prospect_files WHERE id = ?').bind(fid).first(); if (!f) throw httpErr(404, 'That file is gone.'); return f;
}
function fileOut(r) { return { id: r.id, name: r.name, mime: r.mime || '', size: r.size || 0, kind: r.kind, text: r.kind === 'text' ? (r.text || '') : undefined, at: r.created_at, by: r.created_by || '' }; }
async function noteFiles(db, env, M, pid, url, request, who) {
  const wantDeck = url.searchParams.get('kind') === 'deck', tpl = decodeURIComponent(pid || '') === '@templates';     // v1.0.26
  if (tpl) { pid = '@templates'; if (!wantDeck) throw httpErr(400, 'Only decks are kept there.'); }
  const pub = tpl || await db.prepare('SELECT id FROM prospect_publishers WHERE id = ?').bind(pid || '').first(); if (!pub) throw httpErr(404, 'That prospect is gone.');
  if (M === 'GET') return { ok: true, files: ((await db.prepare('SELECT * FROM prospect_files WHERE publisher_id = ? AND kind ' + (wantDeck ? '=' : '<>') + " 'deck' ORDER BY created_at DESC").bind(pid).all()).results || []).map(fileOut) };
  if (M !== 'POST') throw httpErr(404, 'Unknown route.');
  const kind = url.searchParams.get('kind') === 'text' ? 'text' : 'file', now = new Date().toISOString(), fid = 'F' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  let name = str(url.searchParams.get('name'), 200);
  if (kind === 'text') {
    const text = (await request.text()).slice(0, TEXT_MAX); if (!text.trim()) throw httpErr(400, 'Nothing was pasted.');
    if (!name) name = text.trim().split('\n')[0].slice(0, 80);
    await db.prepare('INSERT INTO prospect_files (id, publisher_id, name, mime, size, kind, text, r2_key, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(fid, pid, name, 'text/plain', text.length, 'text', text, '', now, who).run();
  } else {
    if (!env.FILES) throw httpErr(500, 'Bind an R2 bucket to ix-prospect as FILES first (Cloudflare: Worker, Settings, Bindings).');
    const buf = await request.arrayBuffer(); if (!buf.byteLength) throw httpErr(400, 'The file is empty.'); if (buf.byteLength > FILE_MAX) throw httpErr(413, 'Files can be up to 25 MB.');
    const mime = str(request.headers.get('Content-Type') || 'application/octet-stream', 120), key = 'prospects/' + pid.replace('@', '_') + '/' + fid;
    await env.FILES.put(key, buf, { httpMetadata: { contentType: mime } });
    await db.prepare('INSERT INTO prospect_files (id, publisher_id, name, mime, size, kind, text, r2_key, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(fid, pid, name || 'Attachment', mime, buf.byteLength, wantDeck ? 'deck' : 'file', '', key, now, who).run();
  }
  return { ok: true, file: fileOut(await db.prepare('SELECT * FROM prospect_files WHERE id = ?').bind(fid).first()) };
}
async function deleteFile(db, env, fid) {
  const f = await fileRow(db, fid);
  if (f.r2_key && env.FILES) await env.FILES.delete(f.r2_key);
  await db.prepare('DELETE FROM prospect_files WHERE id = ?').bind(fid).run();
  return { ok: true, deleted: fid };
}
async function deleteFilesFor(db, env, pid) {                                                        // v1.0.24: with the prospect
  let rows = []; try { rows = (await db.prepare('SELECT id, r2_key FROM prospect_files WHERE publisher_id = ?').bind(pid).all()).results || []; } catch (e) { return; }
  if (env.FILES) { const keys = rows.map(r => r.r2_key).filter(Boolean).concat(await issuePdfs(env, pid)); for (let i = 0; i < keys.length; i += 500) await env.FILES.delete(keys.slice(i, i + 500)); }
  await db.prepare('DELETE FROM prospect_files WHERE publisher_id = ?').bind(pid).run();
  await db.prepare('DELETE FROM prospect_settings WHERE k = ?').bind('decks-' + pid).run();                         // v1.0.26
}
async function cmsDeleteFor(db, env, cfg, pid) {                                                    // v1.0.22
  const row = await db.prepare('SELECT data FROM prospect_profiles WHERE publisher_id = ?').bind(pid).first();
  let prof = {}; try { prof = row && row.data ? JSON.parse(row.data) : {}; } catch (e) { prof = {}; }
  const cms = prof.cms; if (!cms || !cms.publisherId) return null;
  if (cms.linked) return 'kept-linked';
  if (!env.WEBFLOW_TOKEN) throw httpErr(500, 'This prospect has a PUBLISHERS record Quill made (' + cms.name + '); set WEBFLOW_TOKEN on ix-prospect so it can be deleted too.');
  const col = cfg.publishersCollection, wid = cms.publisherId;
  let item = null;
  try { item = await wf(env, 'GET', '/collections/' + col + '/items/' + wid); } catch (e) { if (/ 404/.test(e.message)) return 'already-gone'; throw e; }
  const d = (item && item.fieldData) || {};
  if (String(d['portal-member-ids'] || '').trim() || String(d['self-memberstack-id'] || '').trim()) throw httpErr(409, cms.name + ' has portal members in PUBLISHERS; take them off first. Nothing was deleted.');
  for (let off = 0; off < 2000; off += 100) { const j = await wf(env, 'GET', '/collections/' + cfg.titlesAdminCollection + '/items?limit=100&offset=' + off);
    const used = (j.items || []).filter(x => (x.fieldData || {})['associated-client'] === wid);
    if (used.length) throw httpErr(409, cms.name + ' is used by ' + used.length + ' title(s) in TITLES-ADMIN (' + used.map(x => (x.fieldData || {}).name).join(', ') + '). Nothing was deleted.');
    if (!j.items || j.items.length < 100) break; }
  try { await wf(env, 'DELETE', '/collections/' + col + '/items/' + wid + '/live'); } catch (e) { if (!/ 404/.test(e.message)) throw e; }
  try { await wf(env, 'DELETE', '/collections/' + col + '/items/' + wid); } catch (e) { if (!/ 404/.test(e.message)) throw e; }
  return 'deleted';
}
async function cmsPublishersList(env, cfg) {                                                  // v1.0.23
  if (!env.WEBFLOW_TOKEN) throw httpErr(500, 'Set the WEBFLOW_TOKEN secret on ix-prospect first.');
  const out = []; for (let off = 0; off < 2000; off += 100) { const j = await wf(env, 'GET', '/collections/' + cfg.publishersCollection + '/items?limit=100&offset=' + off);
    (j.items || []).forEach(it => { const d = it.fieldData || {}; out.push({ id: it.id, name: d.name || '', slug: d.slug || '', website: d['member-s-website'] || '' }); }); if (!j.items || j.items.length < 100) break; }
  return { ok: true, publishers: out };
}
async function cmsPublisher(db, env, cfg, b, who) {
  if (!env.WEBFLOW_TOKEN) throw httpErr(500, 'Set the WEBFLOW_TOKEN secret on ix-prospect first (a Webflow token with CMS read and write).');
  const pid = str(b.prospectId, 60);
  const row = await db.prepare('SELECT p.id, p.name, pp.data FROM prospect_publishers p LEFT JOIN prospect_profiles pp ON pp.publisher_id = p.id WHERE p.id = ?').bind(pid).first();
  if (!row) throw httpErr(404, 'That prospect is not there.');
  let prof = {}; try { prof = row.data ? JSON.parse(row.data) : {}; } catch (e) { prof = {}; }
  if (prof.cms && prof.cms.publisherId) throw httpErr(409, 'This prospect already has a publisher record (' + prof.cms.name + ').');
  const col = cfg.publishersCollection, f = b.fields || {};
  const all = []; for (let off = 0; off < 2000; off += 100) { const j = await wf(env, 'GET', '/collections/' + col + '/items?limit=100&offset=' + off); (j.items || []).forEach(it => all.push(it)); if (!j.items || j.items.length < 100) break; }
  const save = async cms => { prof.cms = cms; const now = new Date().toISOString();
    await db.prepare('INSERT INTO prospect_profiles (publisher_id, data, updated_at, updated_by) VALUES (?, ?, ?, ?) ON CONFLICT(publisher_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by').bind(pid, JSON.stringify(prof), now, who).run();
    return prof; };
  if (b.linkTo) {
    const it = all.filter(x => x.id === String(b.linkTo))[0]; if (!it) throw httpErr(404, 'That publisher record is not in PUBLISHERS.');
    const p2 = await save({ publisherId: it.id, slug: (it.fieldData || {}).slug, name: (it.fieldData || {}).name, at: new Date().toISOString(), by: who, linked: true });
    return { ok: true, linked: true, item: { id: it.id, name: (it.fieldData || {}).name, slug: (it.fieldData || {}).slug }, profile: p2 };
  }
  const name = str(f.name, 256), slug = slugify(f.slug || name);
  if (!name || !slug) throw httpErr(400, 'The publisher needs a name.');
  const phone = str(f.phone, 60), email = str(f.email, 200), rel = str(f.relationEmail, 200), mail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const miss = []; if (!phone) miss.push('business phone'); if (!mail.test(email)) miss.push('business email'); if (!mail.test(rel)) miss.push('inbxify relationship email');
  if (miss.length) throw httpErr(400, 'PUBLISHERS needs: ' + miss.join(', ') + '.');
  const same = all.filter(x => { const d = x.fieldData || {}; return d.slug === slug || normName(d.name) === normName(name); }).map(x => ({ id: x.id, name: (x.fieldData || {}).name, slug: (x.fieldData || {}).slug }));
  if (same.length) { const e = httpErr(409, 'PUBLISHERS already has ' + same.map(x => x.name).join(', ') + '. Link to it, or change the name.'); e.existing = same; throw e; }
  const fd = { name, slug, 'contact-name': str(f.contactName, 200), 'business-phone': phone, 'business-email': email, 'inbxify-relationship-email': rel,
    'member-s-website': asUrl(f.website), 'online-scheduler': asUrl(f.scheduler), 'publisher-logo-ulc-link': asUrl(f.logo),
    instagram: asUrl(f.instagram, 'instagram.com'), facebook: asUrl(f.facebook, 'facebook.com'), linkedin: asUrl(f.linkedin, 'linkedin.com/company'), 'x-twitter': asUrl(f.x, 'x.com'), 'you-tube': asUrl(f.youtube, 'youtube.com'), tiktok: asUrl(f.tiktok, 'tiktok.com') };
  Object.keys(fd).forEach(k => { if (fd[k] === '') delete fd[k]; });
  const made = await wf(env, 'POST', '/collections/' + col + '/items/live', { isArchived: false, isDraft: false, fieldData: fd });
  const id = made.id || (made.items && made.items[0] && made.items[0].id);
  if (!id) throw httpErr(502, 'Webflow made the record but gave no id; check PUBLISHERS for ' + name + '.');
  let selfOk = true; try { await wf(env, 'PATCH', '/collections/' + col + '/items/' + id + '/live', { fieldData: { 'self-this-member-dashboard-item-id': id } }); } catch (e) { selfOk = false; }
  const p2 = await save({ publisherId: id, slug, name, at: new Date().toISOString(), by: who });
  return { ok: true, item: { id, name, slug }, selfId: selfOk, profile: p2 };
}

async function settings(db, M, p, request, who) {                                                      // v1.0.18
  const key = String(p[2] || ''); if (!/^[A-Za-z0-9_-]{1,40}$/.test(key)) throw httpErr(400, 'Name the setting.');
  if (M === 'GET') {
    const r = await db.prepare('SELECT v, updated_at FROM prospect_settings WHERE k = ?').bind(key).first();
    let v = null; if (r) { try { v = JSON.parse(r.v); } catch (e) { v = null; } }
    return { ok: true, key, value: v, updatedAt: r ? r.updated_at : '' };
  }
  if (M !== 'POST') throw httpErr(405, 'Use GET or POST.');
  const b = await body(request), js = JSON.stringify(b.value === undefined ? null : b.value);
  if (js.length > 60000) throw httpErr(400, 'The setting is too long (over 60 kB).');
  const now = new Date().toISOString();
  await db.prepare('INSERT INTO prospect_settings (k, v, updated_at, updated_by) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, updated_at = excluded.updated_at, updated_by = excluded.updated_by').bind(key, js, now, who).run();
  return { ok: true, key, value: b.value, updatedAt: now };
}

async function faqs(db, M, p, request, who) {
  const id = p[2], verb = p[3];
  if (!id && M === 'GET') return { ok: true, faqs: await faqList(db) };
  if (M !== 'POST') throw httpErr(404, 'Unknown route.');
  const b = await body(request), now = new Date().toISOString();
  if (!id) {
    const q = faqText(b.question, 300), a = faqText(b.answer, 4000);
    if (!q) throw httpErr(400, 'Write the question.');
    const last = await db.prepare('SELECT MAX(position) AS m FROM faqs').first();
    const nid = newId('Q');
    await db.prepare('INSERT INTO faqs (id, question, answer, position, created_at, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(nid, q, a, ((last && last.m) || 0) + 1, now, now, who).run();
    const r = await db.prepare('SELECT * FROM faqs WHERE id = ?').bind(nid).first();
    if (!r) throw httpErr(500, 'The FAQ was not stored.');
    return { ok: true, faq: faqOut(r) };
  }
  if (!/^Q[0-9a-z]{4,40}$/.test(id)) throw httpErr(400, 'That is not an FAQ id.');
  const cur = await db.prepare('SELECT * FROM faqs WHERE id = ?').bind(id).first();
  if (!cur) throw httpErr(404, 'No such FAQ.');
  if (verb === 'update') {
    const q = b.question == null ? cur.question : faqText(b.question, 300), a = b.answer == null ? cur.answer : faqText(b.answer, 4000);
    if (!q) throw httpErr(400, 'Write the question.');
    await db.prepare('UPDATE faqs SET question = ?, answer = ?, updated_at = ?, updated_by = ? WHERE id = ?').bind(q, a, now, who, id).run();
    const r = await db.prepare('SELECT * FROM faqs WHERE id = ?').bind(id).first();
    if (!r || r.updated_at !== now) throw httpErr(500, 'The FAQ was not saved.');
    return { ok: true, faq: faqOut(r) };
  }
  if (verb === 'move') {
    const list = await faqList(db), i = list.findIndex(f => f.id === id), j = b.dir === 'up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return { ok: true, faqs: list };
    const t = list[i]; list[i] = list[j]; list[j] = t;
    await db.batch(list.map((f, k) => db.prepare('UPDATE faqs SET position = ? WHERE id = ?').bind(k + 1, f.id)));
    return { ok: true, faqs: await faqList(db) };
  }
  if (verb === 'delete') { await db.prepare('DELETE FROM faqs WHERE id = ?').bind(id).run(); return { ok: true, deleted: id }; }
  throw httpErr(404, 'Unknown route.');
}

// ---- scenarios (v1.0.8) ------------------------------------------------------------------------------------------

function scenOut(r) {
  let data = {};
  try { data = JSON.parse(r.data || '{}'); } catch (e) { data = {}; }
  return { id: r.id, name: r.name, groupId: r.group_id, data, created: r.created_at, updated: r.updated_at };
}
function cleanScenData(d) {
  d = d && typeof d === 'object' ? d : {};
  const nls = (Array.isArray(d.newsletters) ? d.newsletters : []).slice(0, 60)
    .map(n => ({ id: str(n && n.id, 20), name: str(n && n.name, 80) })).filter(n => /^[A-Za-z0-9_-]{1,20}$/.test(n.id));
  const ids = new Set(nls.map(n => n.id)), assign = {};
  Object.keys(d.assign && typeof d.assign === 'object' ? d.assign : {}).slice(0, 5000).forEach(k => {
    if (k.length > 120) return;                                                                    // v1.0.13: one id or several
    const raw = Array.isArray(d.assign[k]) ? d.assign[k] : [d.assign[k]], seen = new Set();
    raw.slice(0, 40).forEach(x => { const v = String(x || ''); if (ids.has(v)) seen.add(v); });
    const vs = [...seen]; if (vs.length === 1) assign[k] = vs[0]; else if (vs.length > 1) assign[k] = vs;
  });
  const out = JSON.stringify({ newsletters: nls, assign });
  if (out.length > 200000) throw httpErr(400, 'That scenario is too large to store.');
  return out;
}
async function scenarios(db, M, p, request, who) {
  const id = p[2], verb = p[3];
  if (!id && M === 'GET') {
    const r = (await db.prepare('SELECT * FROM scenarios ORDER BY created_at').all()).results || [];
    return { ok: true, scenarios: r.map(scenOut) };
  }
  if (M !== 'POST') throw httpErr(404, 'Unknown route.');
  const b = await body(request), now = new Date().toISOString();
  if (!id) {
    const name = str(b.name, 120); if (!name) throw httpErr(400, 'Name the scenario.');
    const g = await db.prepare('SELECT id FROM zip_groups WHERE id = ?').bind(str(b.groupId, 60)).first();
    if (!g) throw httpErr(400, 'Choose the footprint group first.');
    const nid = newId('S');
    await db.prepare('INSERT INTO scenarios (id, name, group_id, data, created_at, updated_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(nid, name, g.id, cleanScenData(b.data), now, now, who).run();
    const r = await db.prepare('SELECT * FROM scenarios WHERE id = ?').bind(nid).first();
    if (!r) throw httpErr(500, 'The scenario was not stored.');
    return { ok: true, scenario: scenOut(r) };
  }
  if (!/^S[0-9a-z]{4,40}$/.test(id)) throw httpErr(400, 'That is not a scenario id.');
  const cur = await db.prepare('SELECT * FROM scenarios WHERE id = ?').bind(id).first();
  if (!cur) throw httpErr(404, 'No such scenario.');
  if (verb === 'update') {
    const name = b.name == null ? cur.name : str(b.name, 120); if (!name) throw httpErr(400, 'Name the scenario.');
    const data = b.data == null ? cur.data : cleanScenData(b.data);
    await db.prepare('UPDATE scenarios SET name = ?, data = ?, updated_at = ? WHERE id = ?').bind(name, data, now, id).run();
    const r = await db.prepare('SELECT * FROM scenarios WHERE id = ?').bind(id).first();
    if (!r || r.updated_at !== now) throw httpErr(500, 'The scenario was not saved.');
    return { ok: true, scenario: scenOut(r) };
  }
  if (verb === 'delete') { await db.prepare('DELETE FROM scenarios WHERE id = ?').bind(id).run(); return { ok: true, deleted: id }; }
  throw httpErr(404, 'Unknown route.');
}

// ---- login, config, helpers --------------------------------------------------------------------------------------

async function needStaff(request, env) {
  const auth = request.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/i.test(auth)) throw httpErr(401, 'Not logged in: no Memberstack token was sent.');
  if (!(env.MEMBERS && env.MEMBERS.fetch)) throw httpErr(500, 'The MEMBERS service binding (ix-members) is not set on ix-prospect.');
  const r = await env.MEMBERS.fetch(new Request('https://ix-members/whoami', { headers: { Authorization: auth, Accept: 'application/json' } }));
  let me = null;
  try { me = await r.json(); } catch (e) { me = null; }
  if (!r.ok || !me) throw httpErr(r.status === 401 ? 401 : 502, (me && me.error) || 'The login could not be checked (ix-members ' + r.status + ').');
  if (me.staff !== true) throw httpErr(403, 'Only inbxify staff can use Prospecting.');
  return me;
}

function config(env) {
  let c = {};
  try { c = env.IX_CONFIG ? (typeof env.IX_CONFIG === 'string' ? JSON.parse(env.IX_CONFIG) : env.IX_CONFIG) : {}; } catch (e) { c = {}; }
  const allowedOrigins = Array.isArray(c.allowedOrigins) && c.allowedOrigins.length ? c.allowedOrigins.map(String) : ['https://www.inbxify.com'];   // HC-P-QPR1-1
  const pc = Number(c.preCut);
  const preCut = pc >= 0 && pc < 1 ? pc : 0.25;   // HC-P-QPR1-2
  const col = (c.collections && c.collections.publishers) || '64e905038caaa2edd76842ba';   // HC-P-QPR5-1
  const tcol = (c.collections && c.collections.titlesAdmin) || '64e905038caaa2edd76842bb';   // HC-P-QPR5-1
  return { allowedOrigins, preCut, publishersCollection: String(col), titlesAdminCollection: String(tcol) };
}

// v1.0.13: read a public web page for Quill's coverage import. Nothing is stored.
async function fetchPdf(address) {                                                                    // v1.0.29
  let u; try { u = new URL(str(address, 2000)); } catch (e) { throw httpErr(400, 'That is not a web address.'); }
  const h = u.hostname.toLowerCase();
  if (!/^https?:$/.test(u.protocol) || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || /^(10|127|0)\./.test(h) || /^192\.168\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /^169\.254\./.test(h) || h.includes(':')) throw httpErr(400, 'That address cannot be read.');
  const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 30000);
  let res; try { res = await fetch(u.toString(), { redirect: 'follow', signal: ac.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; inbxify-quill/1.0)', Accept: 'application/pdf,*/*;q=0.5' } }); }
  catch (e) { throw httpErr(502, 'The file did not come (' + (e.name === 'AbortError' ? 'over 30 seconds' : e.message) + ').'); } finally { clearTimeout(tm); }
  if (!res.ok) throw httpErr(502, 'The file answered HTTP ' + res.status + '.');
  if (/text\/html/i.test(res.headers.get('Content-Type') || '')) throw httpErr(415, 'That is a web page, not a PDF.');
  if (Number(res.headers.get('Content-Length')) > PDF_MAX) throw httpErr(413, 'The file is larger than 95 MB.');
  return res.body;
}
async function fetchFile(b) {                                                                          // v1.0.17
  let u; try { u = new URL(str(b && b.url, 2000)); } catch (e) { throw httpErr(400, 'That is not a web address.'); }
  if (!/^https?:$/.test(u.protocol)) throw httpErr(400, 'Only http and https addresses can be read.');
  const h = u.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || /^(10|127|0)\./.test(h) || /^192\.168\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /^169\.254\./.test(h) || h.includes(':')) throw httpErr(400, 'That address cannot be read.');
  const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 15000);
  let res; try { res = await fetch(u.toString(), { redirect: 'follow', signal: ac.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; inbxify-quill/1.0)', Accept: 'application/pdf,*/*;q=0.5' } }); }
  catch (e) { clearTimeout(tm); throw httpErr(502, 'The file did not come (' + (e.name === 'AbortError' ? 'over 15 seconds' : e.message) + ').'); }
  if (!res.ok) { clearTimeout(tm); throw httpErr(502, 'The file answered HTTP ' + res.status + '.'); }
  const reader = res.body.getReader(), parts = []; let size = 0;
  while (true) { const { done, value } = await reader.read(); if (done) break; parts.push(value); size += value.length; if (size > 8e6) { try { reader.cancel(); } catch (e) {} clearTimeout(tm); throw httpErr(413, 'The file is larger than 8 MB.'); } }
  clearTimeout(tm);
  const buf = new Uint8Array(size); let o = 0; parts.forEach(x => { buf.set(x, o); o += x.length; });
  if (!(buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46)) throw httpErr(415, 'That is not a PDF.');
  let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { url: res.url || u.toString(), type: 'application/pdf', bytes: size, base64: btoa(bin) };
}

async function fetchPage(b) {
  let u; try { u = new URL(str(b && b.url, 2000)); } catch (e) { throw httpErr(400, 'That is not a web address.'); }
  if (!/^https?:$/.test(u.protocol)) throw httpErr(400, 'Only http and https addresses can be read.');
  const h = u.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || /^(10|127|0)\./.test(h) || /^192\.168\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /^169\.254\./.test(h) || h.includes(':')) throw httpErr(400, 'That address cannot be read.');
  const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 15000);
  let res; try {
    res = await fetch(u.toString(), { redirect: 'follow', signal: ac.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; inbxify-quill/1.0)', Accept: 'text/html,text/plain;q=0.9,*/*;q=0.5' } });
  } catch (e) { clearTimeout(tm); throw httpErr(502, 'The page did not answer (' + (e.name === 'AbortError' ? 'it took longer than 15 seconds' : e.message) + ').'); }
  if (!res.ok) { clearTimeout(tm); throw httpErr(502, 'The page answered HTTP ' + res.status + '.'); }
  const reader = res.body.getReader(), parts = []; let size = 0;
  while (size < 3e6) { const { done, value } = await reader.read(); if (done) break; parts.push(value); size += value.length; }
  try { reader.cancel(); } catch (e) {}
  clearTimeout(tm);
  const buf = new Uint8Array(size); let o = 0; parts.forEach(x => { buf.set(x.subarray(0, Math.min(x.length, size - o)), o); o += x.length; });
  const raw = new TextDecoder('utf-8', { fatal: false }).decode(buf);
  const ct = res.headers.get('content-type') || '';
  const title = ((raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  let text = raw;
  if (/html/i.test(ct) || /<html|<body/i.test(raw.slice(0, 2000))) {
    text = raw.replace(/<(script|style|noscript|svg|head)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/td|\/th)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
  }
  text = text.replace(/[ \t\f\v]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 60000);
  const links = [], seenL = new Set(), base = res.url || u.toString();                                 // v1.0.16
  for (const m of raw.matchAll(/<a\b[^>]*?href\s*=\s*["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let href; try { href = new URL(m[1].replace(/&amp;/g, '&'), base).toString(); } catch (e) { continue; }
    if (!/^https?:/i.test(href) || seenL.has(href)) continue; seenL.add(href);
    links.push({ href: href.slice(0, 500), text: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) });
    if (links.length >= 400) break;
  }
  for (const m of raw.matchAll(/<iframe\b[^>]*?src\s*=\s*["']([^"']+)["']/gi)) {                 // embedded flipbooks
    let href; try { href = new URL(m[1], base).toString(); } catch (e) { continue; }
    if (/^https?:/i.test(href) && !seenL.has(href)) { seenL.add(href); links.push({ href: href.slice(0, 500), text: '(embedded)' }); }
  }
  if (!text && !links.length) throw httpErr(422, 'The page has no readable words (it may be built only from pictures or scripts). Paste a screenshot instead.');
  return { url: res.url || u.toString(), title, text, links };
}

async function body(request) {
  try { return await request.json(); } catch (e) { throw httpErr(400, 'The request body is not JSON.'); }
}
function str(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }
function httpErr(status, message) { const e = new Error(message); e.status = status; return e; }
