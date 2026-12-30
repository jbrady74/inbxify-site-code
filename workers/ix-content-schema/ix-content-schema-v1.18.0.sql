-- ix-content-schema-v1.18.0.sql
-- INBXIFY · D1 database "ix-content" (Worker binding IX_DB, HC-P-CH1-1) · Content Home phases 1 to 4, ASF Rethink B1, Print ads inventory, ASF Rethink C1, ASF Rethink A6, Ad Maker S10 job numbers, Ad Maker S11b website finds, Ad Maker S11d Send us your pictures, Ad Maker S14 job record, Month Plan S3 shared month plans.
-- A NEW, EMPTY database: paste the whole file into the D1 Console and run it once. Every CREATE is IF NOT EXISTS.
-- The D1 Console flattens a paste to one line, so for a live database use the comment-free single lines below.
--
-- v1.18.0 (30 Dec 2026, Past Flipbooks S1; ix-content v1.7.16): print_edition_checks, who looked at every page of a print issue for ads,
--   and when. The live database (at v1.17.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS print_edition_checks (edition_id TEXT PRIMARY KEY, checked_at TEXT NOT NULL, checked_by TEXT);
--
-- v1.17.0 (30 Dec 2026, Print Front Page S1; ix-issue-data v1.0.270 reads and writes it): print_leads, the story chosen by hand
--   to lead the front page of a title with no newsletter, one row per print issue (issue_key: its name in small letters).
--   No row: the lead picks itself. The live database (at v1.16.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS print_leads (title_admin_id TEXT NOT NULL, issue_key TEXT NOT NULL, article_id TEXT NOT NULL, updated_at TEXT, updated_by TEXT, PRIMARY KEY (title_admin_id, issue_key));
--
-- v1.16.0 (30 Dec 2026, Past Flipbooks S1; ix-content v1.7.14 needs it FIRST): print_edition_ads, the ads found in a print
--   issue and checked by a person. The live database (at v1.15.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS print_edition_ads (id TEXT PRIMARY KEY, edition_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, page INTEGER NOT NULL, box_json TEXT NOT NULL, read_name TEXT, customer_id TEXT, website TEXT, saved INTEGER NOT NULL DEFAULT 0, link INTEGER NOT NULL DEFAULT 0, off INTEGER NOT NULL DEFAULT 0, todo INTEGER NOT NULL DEFAULT 0, updated_at TEXT, updated_by TEXT); CREATE INDEX IF NOT EXISTS print_edition_ads_ed ON print_edition_ads (edition_id);
--
-- v1.15.0 (29 Dec 2026, Past Flipbooks S1; ix-content v1.7.11 reads and writes these): print_editions, one row per print
--   issue of a title (name, issue_date as a calendar day or NULL, hidden, page pictures, our copy of the PDF);
--   print_edition_titles (shown on the site or not); print_edition_publishers (ad links on or off).
--   Other Workers may read print_editions through IX_DB: id, title_admin_id, name, issue_date, hidden.
--   The live database (at v1.14.1) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS print_editions (id TEXT PRIMARY KEY, title_admin_id TEXT NOT NULL, publisher_id TEXT NOT NULL, name TEXT NOT NULL, name_key TEXT NOT NULL, issue_date TEXT, page_count INTEGER, aspect REAL, pics_rev TEXT, pdf_key TEXT, source_url TEXT, source_ref TEXT, source TEXT, hidden INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, created_by TEXT, updated_at TEXT NOT NULL, updated_by TEXT, UNIQUE (title_admin_id, name_key)); CREATE TABLE IF NOT EXISTS print_edition_titles (title_admin_id TEXT PRIMARY KEY, on_site INTEGER NOT NULL DEFAULT 0, updated_at TEXT, updated_by TEXT); CREATE TABLE IF NOT EXISTS print_edition_publishers (publisher_id TEXT PRIMARY KEY, ad_links INTEGER NOT NULL DEFAULT 1, updated_at TEXT, updated_by TEXT);
--
-- v1.14.1 (11 Dec 2026, Month Plan S3; ix-sales v1.3.57): when Jeff's copied email told the publisher about a version or a
--   reply. The live database (at v1.14.0) takes it as one line in the D1 Console:
--   ALTER TABLE mp_versions ADD COLUMN emailed_at TEXT; ALTER TABLE mp_msgs ADD COLUMN emailed_at TEXT;
--   (The CREATE TABLE lines for mp_versions and mp_msgs below are the v1.14.0 shape; on a new database run them, then this line.)
--
-- v1.14.0 (11 Dec 2026, Month Plan S3 · Share with Publishers; ix-sales v1.3.56 reads and writes these through its IX_DB binding):
--   mp_versions: each shared picture of one title's month (version n, the JSON TA Studio sent, who shared it, from which page).
--   mp_views: per portal member, title and month, the version they last opened (n) and the one before it (prev_n).
--   mp_notes: numbered notes (1, 2, 3… per title and month) on an item (target) or the whole month; done_at when closed.
--   mp_msgs: the messages of each note. mp_agree: a publisher member agreeing to version n.
--   The live database (at v1.13.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS mp_versions (title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, publisher_id TEXT NOT NULL, snapshot TEXT NOT NULL, shared_by_member TEXT, shared_by_email TEXT, shared_by_name TEXT, shared_at TEXT NOT NULL, ta_path TEXT, PRIMARY KEY (title_admin_id, month, n)); CREATE INDEX IF NOT EXISTS mp_versions_pub ON mp_versions (publisher_id, title_admin_id, month); CREATE TABLE IF NOT EXISTS mp_views (member_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, prev_n INTEGER, name TEXT, opened_at TEXT NOT NULL, PRIMARY KEY (member_id, title_admin_id, month)); CREATE TABLE IF NOT EXISTS mp_notes (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, month TEXT NOT NULL, num INTEGER NOT NULL, target TEXT NOT NULL, label TEXT, version_seen INTEGER, created_by_member TEXT, created_by_kind TEXT NOT NULL, created_at TEXT NOT NULL, done_at TEXT, done_by TEXT); CREATE UNIQUE INDEX IF NOT EXISTS mp_notes_num ON mp_notes (title_admin_id, month, num); CREATE INDEX IF NOT EXISTS mp_notes_open ON mp_notes (publisher_id, done_at); CREATE TABLE IF NOT EXISTS mp_msgs (id TEXT PRIMARY KEY, note_id TEXT NOT NULL, author_kind TEXT NOT NULL, author_member TEXT, author_email TEXT, author_name TEXT, body TEXT NOT NULL, at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS mp_msgs_note ON mp_msgs (note_id, at); CREATE TABLE IF NOT EXISTS mp_agree (title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, member_id TEXT NOT NULL, name TEXT, at TEXT NOT NULL, PRIMARY KEY (title_admin_id, month, n, member_id));
--
-- v1.13.0 (7 Dec 2026, Ad Maker Build S14 · the job record; ix-sales v1.3.51 reads and writes these through its IX_DB binding):
--   ad_jobs (one row per job number), ad_job_links (what a job covers or came from), ad_sheets (each sheet version: the
--   client's History tab), ad_answers, client_kit (area line), client_click_targets, client_profile ("Tell us about your
--   business"), ad_ideas (client ideas and the seasonal library). Which ad ran in a send stays on OBLIGATIONS (its `ad`
--   field), so there is no table for it. The live database (at v1.12.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS ad_jobs (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_admin_id TEXT, customer_id TEXT NOT NULL, job_no TEXT NOT NULL, shape TEXT NOT NULL, kind TEXT NOT NULL, reason TEXT, status TEXT NOT NULL, closed_reason TEXT, source TEXT, source_ref TEXT, source_at TEXT, replaces_ad_id TEXT, designs TEXT, proofs TEXT, brief TEXT, cta TEXT, parts TEXT, layout_template TEXT, created_by TEXT, created_at TEXT NOT NULL, updated_by TEXT, updated_at TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1); CREATE INDEX IF NOT EXISTS ad_jobs_open ON ad_jobs (publisher_id, status, customer_id, shape); CREATE INDEX IF NOT EXISTS ad_jobs_no ON ad_jobs (publisher_id, job_no); CREATE TABLE IF NOT EXISTS ad_job_links (job_id TEXT NOT NULL, kind TEXT NOT NULL, ref_id TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (job_id, kind, ref_id)); CREATE INDEX IF NOT EXISTS ad_job_links_ref ON ad_job_links (kind, ref_id); CREATE TABLE IF NOT EXISTS ad_sheets (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, job_id TEXT, kind TEXT NOT NULL, version TEXT, period TEXT, replaced_by TEXT, pdf_url TEXT NOT NULL, thumb_url TEXT, sent_at TEXT, sent_to TEXT, answers TEXT, custom TEXT, created_by TEXT, created_at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS ad_sheets_customer ON ad_sheets (customer_id, sent_at); CREATE INDEX IF NOT EXISTS ad_sheets_job ON ad_sheets (job_id); CREATE TABLE IF NOT EXISTS ad_answers (id TEXT PRIMARY KEY, sheet_id TEXT NOT NULL, job_id TEXT, entered_by TEXT, entered_for TEXT, proofs TEXT, click TEXT, assumptions TEXT, ideas TEXT, received_at TEXT NOT NULL, authorized_by TEXT, authorized_at TEXT, changed_on_authorize TEXT); CREATE INDEX IF NOT EXISTS ad_answers_sheet ON ad_answers (sheet_id); CREATE TABLE IF NOT EXISTS client_kit (customer_id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, area_line TEXT, updated_by TEXT, updated_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS client_click_targets (id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, publisher_id TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, label TEXT, picture_url TEXT, confirmed_at TEXT, confirmed_by TEXT, source TEXT, created_at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS client_click_targets_customer ON client_click_targets (customer_id); CREATE TABLE IF NOT EXISTS client_profile (customer_id TEXT NOT NULL, question TEXT NOT NULL, answer TEXT, given_by TEXT, given_at TEXT, source TEXT, PRIMARY KEY (customer_id, question)); CREATE TABLE IF NOT EXISTS ad_ideas (id TEXT PRIMARY KEY, publisher_id TEXT, customer_id TEXT, category TEXT, month TEXT, theme TEXT, headline TEXT, line TEXT, offer TEXT, source TEXT, source_ref TEXT, status TEXT NOT NULL DEFAULT 'idea', job_id TEXT, results TEXT, reaction TEXT, created_by TEXT, created_at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS ad_ideas_customer ON ad_ideas (customer_id, month); CREATE INDEX IF NOT EXISTS ad_ideas_category ON ad_ideas (category, month);
--
-- v1.12.0 (6 Dec 2026, Ad Maker Build S11d · one person, one headshot; ix-sales v1.3.46): site_finds gains offer_person_id and
--   offer_status. A website headshot of a person already on PEOPLE is kept as a Picture and offered to that person (open),
--   then used or declined on the Pieces tab. The live database (at v1.11.0) takes it as one line in the D1 Console:
--   ALTER TABLE site_finds ADD COLUMN offer_person_id TEXT; ALTER TABLE site_finds ADD COLUMN offer_status TEXT;
--   (The CREATE TABLE for site_finds above is the v1.10.0 shape; on a new database run it, then this line.)
--
-- v1.11.0 (5 Dec 2026, Ad Maker Build S11d · Send us your pictures; ix-sales v1.3.44 reads and writes these through its IX_DB binding):
--   picture_links: one row per link made for a customer (one link per customer, no end date). status on | off; when it was
--   first and last opened; when and to whom it was last emailed. Turning a link off and making a new one adds a row.
--   picture_sends: one row per Send on the customer's page: who sent it, their note, how many files arrived and failed.
--   picture_files: one row per file the page added: the original on Uploadcare (uc_uuid) and the page's guess (guess_json).
--   On Send: status kept (with the MEDIA row, the PEOPLE row, and offer_person_id when a person of that name was already on
--   PEOPLE: offer_status open, then used or declined on the Pieces tab) or failed (error). status uploaded = added, not sent.
--   The live database (at v1.10.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS picture_links (token TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, customer_name TEXT, status TEXT NOT NULL DEFAULT 'on', created_at TEXT NOT NULL, created_by TEXT, opened_at TEXT, last_opened_at TEXT, emailed_at TEXT, emailed_to TEXT, emailed_by TEXT, emails INTEGER NOT NULL DEFAULT 0, off_at TEXT, off_by TEXT); CREATE INDEX IF NOT EXISTS picture_links_customer ON picture_links (customer_id, created_at); CREATE TABLE IF NOT EXISTS picture_sends (id TEXT PRIMARY KEY, token TEXT NOT NULL, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, sent_at TEXT NOT NULL, sender_name TEXT, note TEXT, files INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0); CREATE INDEX IF NOT EXISTS picture_sends_customer ON picture_sends (customer_id, sent_at); CREATE TABLE IF NOT EXISTS picture_files (id TEXT PRIMARY KEY, token TEXT NOT NULL, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, uc_uuid TEXT NOT NULL, file_name TEXT, mime TEXT, bytes INTEGER, guess_json TEXT, status TEXT NOT NULL DEFAULT 'uploaded', created_at TEXT NOT NULL, send_id TEXT, kind TEXT, label TEXT, person_name TEXT, person_job TEXT, media_id TEXT, person_id TEXT, offer_person_id TEXT, offer_status TEXT, sent_at TEXT, sent_by TEXT, error TEXT); CREATE INDEX IF NOT EXISTS picture_files_customer ON picture_files (customer_id, status, sent_at); CREATE INDEX IF NOT EXISTS picture_files_token ON picture_files (token, status, created_at);
--
-- v1.10.0 (5 Dec 2026, Ad Maker Build S11b · website finds; ix-sales v1.3.37 reads and writes these through its IX_DB binding):
--   site_reads: one row per customer whose website has been read: when, the outcome (ok, refused = the website turns
--   automated reads away, no-site, failed), the pages read, how many pictures were found and how many were new.
--   site_finds: one row per picture found on a customer's website, copied to Uploadcare (uc_url), with the model's kind and
--   label and a person's name and job title when the page's words gave them. status: to-check (waiting for inbxify staff),
--   kept (became MEDIA, and PEOPLE for a person: media_id, person_id) or dropped. One row per customer and picture address,
--   so a dropped picture is never offered again.
--   The live database (at v1.9.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS site_reads (customer_id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, site_url TEXT, read_at TEXT NOT NULL, status TEXT NOT NULL, error TEXT, pages_json TEXT, found INTEGER NOT NULL DEFAULT 0, added INTEGER NOT NULL DEFAULT 0); CREATE INDEX IF NOT EXISTS site_reads_publisher ON site_reads (publisher_id); CREATE TABLE IF NOT EXISTS site_finds (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, customer_name TEXT, site_url TEXT, src_url TEXT NOT NULL, page_url TEXT, uc_url TEXT NOT NULL, kind TEXT, label TEXT, person_name TEXT, person_job TEXT, status TEXT NOT NULL DEFAULT 'to-check', media_id TEXT, person_id TEXT, found_at TEXT NOT NULL, checked_at TEXT, checked_by TEXT, bytes INTEGER); CREATE UNIQUE INDEX IF NOT EXISTS site_finds_src ON site_finds (customer_id, src_url); CREATE INDEX IF NOT EXISTS site_finds_status ON site_finds (publisher_id, status, found_at);
--
-- v1.9.0 (3 Dec 2026, Ad Maker Build S10 · job numbers; ix-sales v1.3.35 reads and writes these through its IX_DB binding):
--   job_numbers: the last job number handed out, one row per publisher and shape code (BA, SB, SPL, TXA). ix-sales adds
--   one and reads the result back in one statement, so two jobs started together never get the same number.
--   job_number_seeds: one row per publisher once its existing ADS rows have been numbered and renamed (oldest first).
--   started_at alone (no done_at) = a rename is running; report_json = what was renamed, for checking in the D1 Console.
--   The live database (at v1.8.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS job_numbers (publisher_id TEXT NOT NULL, code TEXT NOT NULL, last INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL, PRIMARY KEY (publisher_id, code)); CREATE TABLE IF NOT EXISTS job_number_seeds (publisher_id TEXT PRIMARY KEY, started_at TEXT NOT NULL, done_at TEXT, renamed INTEGER NOT NULL DEFAULT 0, report_json TEXT);
--
-- v1.8.0 (3 Dec 2026, ASF Rethink A6 · how a section's print page is read; ix-content v1.7.3 reads and writes this):
--   section_reading: one row per SECTIONS item whose pages are read as one kind (Recipe Corner reads as recipe). No row =
--   "Let the reader decide". Keyed by publisher and SECTIONS id; section_name is kept so the drafting job can match a
--   print item's printed section name. kind = article | recipe | steps | qa | numbered.
--   The live database (at v1.7.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS section_reading (publisher_id TEXT NOT NULL, section_id TEXT NOT NULL, section_name TEXT NOT NULL, kind TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT, PRIMARY KEY (publisher_id, section_id));
--
-- v1.7.0 (3 Dec 2026, ASF Rethink C1 · drafts; ix-content v1.7.0 reads and writes this):
--   drafts: one row per unfinished article, event or real estate listing. It never goes to Webflow; when the asset is
--   finished the row is deleted (change_log keeps what it held). kind = article | event | listing; status = ok | needs |
--   waiting; needs_json = what needs you, in words; data_json = as much of the form as print can tell us.
--   alloc_id + item_key: the print item (ALLOCATIONS row) a drafting job made it from, and which item on that page (an
--   events page holds many events), so running the job again updates the same draft. plan_id once it is assigned.
--   The live database (at v1.6.0) takes it as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS drafts (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, kind TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'waiting', needs_json TEXT, name TEXT, alloc_id TEXT, item_key TEXT, print_issue TEXT, pages TEXT, plan_id TEXT, data_json TEXT NOT NULL DEFAULT '{}', version INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, created_by TEXT, updated_at TEXT NOT NULL, updated_by TEXT); CREATE INDEX IF NOT EXISTS drafts_title ON drafts (title_admin_id, kind, updated_at); CREATE INDEX IF NOT EXISTS drafts_issue ON drafts (title_admin_id, print_issue); CREATE UNIQUE INDEX IF NOT EXISTS drafts_item ON drafts (title_admin_id, alloc_id, item_key) WHERE alloc_id IS NOT NULL AND item_key IS NOT NULL; CREATE INDEX IF NOT EXISTS drafts_plan ON drafts (plan_id);
--
-- v1.6.0 (30 Nov 2026, Ad Maker Build S6 · print ads inventory; ix-content v1.5.0 reads and writes these):
--   print_ads: one row per distinct print ad of a customer (a tile on the client page's Print ads tab). fp is a picture
--   fingerprint of the boxed ad (64-bit dHash, 16 hex digits), used to find the same ad again. removed_at = taken off the
--   customer's tab (Remove); the row stays so the Allocator still knows what was decided.
--   print_ad_checks: one row per Allocator print-ad row once it is Submitted: the box drawn on the page, the customer,
--   whether it was kept (and on which tile, ad_id), and the task made. Every issue a tile ran in is a check with its ad_id.
--   Rows here never count against Webflow's item limit; clearing old ALLOCATIONS from Webflow later does not touch them.
--   The live database takes it as one line in the D1 Console (the ai_ lines are IF NOT EXISTS: harmless if v1.5.0 ran):
--   CREATE TABLE IF NOT EXISTS ai_standing (title_admin_id TEXT NOT NULL, asset_type TEXT NOT NULL, field TEXT NOT NULL, text TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT, PRIMARY KEY (title_admin_id, asset_type, field)); CREATE TABLE IF NOT EXISTS ai_marks (item_id TEXT NOT NULL, field TEXT NOT NULL, hash TEXT NOT NULL, title_admin_id TEXT, updated_at TEXT NOT NULL, PRIMARY KEY (item_id, field)); CREATE TABLE IF NOT EXISTS print_ads (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, customer_name TEXT, fp TEXT, created_at TEXT NOT NULL, created_by TEXT, updated_at TEXT NOT NULL, removed_at TEXT, removed_by TEXT); CREATE INDEX IF NOT EXISTS print_ads_customer ON print_ads (customer_id, removed_at); CREATE INDEX IF NOT EXISTS print_ads_publisher ON print_ads (publisher_id, removed_at); CREATE TABLE IF NOT EXISTS print_ad_checks (alloc_id TEXT PRIMARY KEY, title_admin_id TEXT NOT NULL, publisher_id TEXT, issue_key TEXT, issue_name TEXT, pdf_url TEXT, pdf_page INTEGER, page INTEGER, ad_size TEXT, read_name TEXT, box_json TEXT, customer_id TEXT, customer_name TEXT, ad_id TEXT, keep INTEGER NOT NULL DEFAULT 0, task_json TEXT, checked_at TEXT NOT NULL, checked_by TEXT); CREATE INDEX IF NOT EXISTS print_ad_checks_title ON print_ad_checks (title_admin_id); CREATE INDEX IF NOT EXISTS print_ad_checks_ad ON print_ad_checks (ad_id);
--
-- v1.5.0 (29 Nov 2026, ASF Rethink B1 · AI Studio; ix-content v1.4.0 reads and writes these):
--   ai_standing: a title's own standing AI instruction for one field of one asset type. No row = the platform default
--   in config/ai-studio.json. ai_marks: the saved fields whose words AI wrote, with a hash of those words.
--   The live database (at v1.4.0) takes both as one line in the D1 Console:
--   CREATE TABLE IF NOT EXISTS ai_standing (title_admin_id TEXT NOT NULL, asset_type TEXT NOT NULL, field TEXT NOT NULL, text TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT, PRIMARY KEY (title_admin_id, asset_type, field)); CREATE TABLE IF NOT EXISTS ai_marks (item_id TEXT NOT NULL, field TEXT NOT NULL, hash TEXT NOT NULL, title_admin_id TEXT, updated_at TEXT NOT NULL, PRIMARY KEY (item_id, field));
--
--
-- v1.4.0 (23 Nov 2026, Content Home S16 · phase 4b): D1 FIRST (ix-content v1.3.0 needs this before it is deployed).
--   nl_blocks.wf_id and allocations.wf_id: the row's Webflow item id. Every row today took Webflow's id, so wf_id = id;
--   a row made while its table is on "d1" has an id of its own and gets wf_id when the trailing copy reaches Webflow.
--   wf_outbox: one line per change to copy to Webflow; done_at is set when it got there.
--   save_guard: always empty. A save inserts 0 into it only when a row moved since its check, and the CHECK makes the
--   whole save roll back (HC-P-CH16-6).
--   The live database (at v1.3.0) takes all of it as one line in the D1 Console:
--   ALTER TABLE nl_blocks ADD COLUMN wf_id TEXT; ALTER TABLE allocations ADD COLUMN wf_id TEXT; UPDATE nl_blocks SET wf_id=id WHERE wf_id IS NULL; UPDATE allocations SET wf_id=id WHERE wf_id IS NULL; CREATE INDEX IF NOT EXISTS nl_blocks_wf ON nl_blocks (wf_id); CREATE INDEX IF NOT EXISTS allocations_wf ON allocations (wf_id); CREATE TABLE IF NOT EXISTS wf_outbox (seq INTEGER PRIMARY KEY AUTOINCREMENT, table_name TEXT NOT NULL, row_id TEXT NOT NULL, wf_id TEXT, queued_at TEXT NOT NULL, tries INTEGER NOT NULL DEFAULT 0, last_try_at TEXT, last_error TEXT, done_at TEXT); CREATE INDEX IF NOT EXISTS wf_outbox_waiting ON wf_outbox (done_at, seq); CREATE INDEX IF NOT EXISTS wf_outbox_row ON wf_outbox (table_name, row_id); CREATE TABLE IF NOT EXISTS save_guard (ok INTEGER NOT NULL CHECK (ok = 1));
--
-- v1.3.0 (22 Nov 2026, Content Home S14): copy_items gains live_off_at, the time ix-content heard that Webflow took the
-- item off the live site (collection_item_unpublished); a later publish clears it (ix-content v1.2.3). The live
-- database (at v1.2.0) takes it as one line:
--   ALTER TABLE copy_items ADD COLUMN live_off_at TEXT;
--
-- v1.2.0 (9 Nov 2026, Content Home S4): nl_blocks gains is_draft, is_archived, wf_updated, the same three allocations
-- got in v1.1.0, plus an index on (plan_id, is_archived). The live database (at v1.1.0) takes them as one line:
--   ALTER TABLE nl_blocks ADD COLUMN is_draft INTEGER NOT NULL DEFAULT 0; ALTER TABLE nl_blocks ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0; ALTER TABLE nl_blocks ADD COLUMN wf_updated TEXT; CREATE INDEX IF NOT EXISTS nl_blocks_plan_live ON nl_blocks (plan_id, is_archived);
--   nl_blocks rows are truly deleted on a Layout Remove (ruling 9 Nov 2026); is_archived only mirrors Webflow's flag.
--
-- v1.1.0 (9 Nov 2026, Content Home S3): allocations gains is_draft, is_archived, wf_updated. The live database
-- (built from v1.0.0) takes them as one line in the D1 Console:
--   ALTER TABLE allocations ADD COLUMN is_draft INTEGER NOT NULL DEFAULT 0; ALTER TABLE allocations ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0; ALTER TABLE allocations ADD COLUMN wf_updated TEXT; CREATE INDEX IF NOT EXISTS allocations_title_live ON allocations (title_admin_id, is_archived);
--   is_archived 1 = removed (Webflow's own Archived flag; ALLOCATIONS rows are never deleted, scoping ruling 4).
--   wf_updated = Webflow's lastUpdated when D1 last stored the row.
--
-- Three kinds of table (Content-Home-Scoping-v0_2 section 5a):
--   COPY   copy_items, copy_title_links  a full copy of each Webflow collection that stays in Webflow
--   HOME   nl_blocks, allocations, allocation_plans, change_log  created empty, filled in phase 2
--   WORK   collections, sync_runs, pending_items, webhook_log, site_facts  the copy's own bookkeeping

-- ── COPY ────────────────────────────────────────────────────────────────────────────────
-- One row per Webflow item. collection_id is the Webflow collection id.
-- Tenancy columns come from the collection's own Reference fields (found from its schema),
-- or are derived: title from the item's plan, publisher from its title (title_derived /
-- publisher_derived = 1 marks a derived value, which the Worker recomputes after each write).
CREATE TABLE IF NOT EXISTS copy_items (
  collection_id      TEXT NOT NULL,
  item_id            TEXT NOT NULL,
  publisher_id       TEXT,
  title_admin_id     TEXT,
  plan_id            TEXT,
  title_derived      INTEGER NOT NULL DEFAULT 0,
  publisher_derived  INTEGER NOT NULL DEFAULT 0,
  slug               TEXT,
  name               TEXT,
  is_draft           INTEGER NOT NULL DEFAULT 0,
  is_archived        INTEGER NOT NULL DEFAULT 0,
  created_on         TEXT,
  last_updated       TEXT,
  last_published     TEXT,
  field_data         TEXT NOT NULL,
  copied_at          TEXT NOT NULL,
  seen_run           TEXT,
  live_off_at        TEXT,
  PRIMARY KEY (collection_id, item_id)
);
CREATE INDEX IF NOT EXISTS copy_items_title     ON copy_items (collection_id, title_admin_id);
CREATE INDEX IF NOT EXISTS copy_items_publisher ON copy_items (collection_id, publisher_id);
CREATE INDEX IF NOT EXISTS copy_items_plan      ON copy_items (collection_id, plan_id);
CREATE INDEX IF NOT EXISTS copy_items_slug      ON copy_items (collection_id, slug);
CREATE INDEX IF NOT EXISTS copy_items_item      ON copy_items (item_id);
CREATE INDEX IF NOT EXISTS copy_items_seen      ON copy_items (collection_id, seen_run);

-- Items that name several TITLES-ADMIN (e.g. an ADS item shared by two titles): one row per title.
CREATE TABLE IF NOT EXISTS copy_title_links (
  collection_id   TEXT NOT NULL,
  item_id         TEXT NOT NULL,
  title_admin_id  TEXT NOT NULL,
  PRIMARY KEY (collection_id, item_id, title_admin_id)
);
CREATE INDEX IF NOT EXISTS copy_title_links_title ON copy_title_links (title_admin_id, collection_id);

-- ── HOME (phase 2) ──────────────────────────────────────────────────────────────────────
-- Real columns for what pages find rows by; everything else in fields (JSON), per the 8 Nov field rule.
-- Backfilled rows keep their Webflow ids; new rows get a 24-character hex id.
CREATE TABLE IF NOT EXISTS nl_blocks (
  id              TEXT PRIMARY KEY,
  publisher_id    TEXT NOT NULL,
  title_admin_id  TEXT NOT NULL,
  plan_id         TEXT NOT NULL,
  position        INTEGER,
  block_type      TEXT,
  version         INTEGER NOT NULL DEFAULT 1,
  fields          TEXT NOT NULL DEFAULT '{}',
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  updated_by      TEXT,
  is_draft        INTEGER NOT NULL DEFAULT 0,
  is_archived     INTEGER NOT NULL DEFAULT 0,
  wf_updated      TEXT,
  wf_id           TEXT
);
CREATE INDEX IF NOT EXISTS nl_blocks_wf        ON nl_blocks (wf_id);
CREATE INDEX IF NOT EXISTS nl_blocks_plan      ON nl_blocks (plan_id, position);
CREATE INDEX IF NOT EXISTS nl_blocks_plan_live ON nl_blocks (plan_id, is_archived);
CREATE INDEX IF NOT EXISTS nl_blocks_title     ON nl_blocks (title_admin_id);
CREATE INDEX IF NOT EXISTS nl_blocks_publisher ON nl_blocks (publisher_id);

CREATE TABLE IF NOT EXISTS allocations (
  id              TEXT PRIMARY KEY,
  publisher_id    TEXT NOT NULL,
  title_admin_id  TEXT NOT NULL,
  print_issue     TEXT,
  page            INTEGER,
  version         INTEGER NOT NULL DEFAULT 1,
  fields          TEXT NOT NULL DEFAULT '{}',
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  updated_by      TEXT,
  is_draft        INTEGER NOT NULL DEFAULT 0,
  is_archived     INTEGER NOT NULL DEFAULT 0,
  wf_updated      TEXT,
  wf_id           TEXT
);
CREATE INDEX IF NOT EXISTS allocations_wf        ON allocations (wf_id);
CREATE INDEX IF NOT EXISTS allocations_title_live ON allocations (title_admin_id, is_archived);
CREATE INDEX IF NOT EXISTS allocations_issue     ON allocations (title_admin_id, print_issue, page);
CREATE INDEX IF NOT EXISTS allocations_publisher ON allocations (publisher_id);

-- An allocation can serve several plans.
CREATE TABLE IF NOT EXISTS allocation_plans (
  allocation_id  TEXT NOT NULL,
  plan_id        TEXT NOT NULL,
  PRIMARY KEY (allocation_id, plan_id)
);
CREATE INDEX IF NOT EXISTS allocation_plans_plan ON allocation_plans (plan_id);

-- Every write to a home table: before and after, who and when (the undo history).
CREATE TABLE IF NOT EXISTS change_log (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  table_name   TEXT NOT NULL,
  row_id       TEXT NOT NULL,
  action       TEXT NOT NULL,
  before_json  TEXT,
  after_json   TEXT,
  by_member    TEXT,
  at           TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS change_log_row ON change_log (table_name, row_id, at);

-- ── WORK ────────────────────────────────────────────────────────────────────────────────
-- Every collection on the Webflow site; copied = 1 for the ones on the KV copy list.
CREATE TABLE IF NOT EXISTS collections (
  collection_id    TEXT PRIMARY KEY,
  display_name     TEXT,
  slug             TEXT,
  copied           INTEGER NOT NULL DEFAULT 0,
  webflow_total    INTEGER,
  tenancy_json     TEXT,
  last_full_check  TEXT,
  last_change      TEXT,
  updated_at       TEXT
);

-- Backfill and nightly runs. A run that stops at its time or call limit is resumed by the next call.
CREATE TABLE IF NOT EXISTS sync_runs (
  run_id       TEXT PRIMARY KEY,
  kind         TEXT NOT NULL,
  by_who       TEXT,
  started_at   TEXT NOT NULL,
  beat_at      TEXT,
  finished_at  TEXT,
  status       TEXT NOT NULL,
  state_json   TEXT,
  report_json  TEXT
);
CREATE INDEX IF NOT EXISTS sync_runs_kind ON sync_runs (kind, started_at);

-- Webhook hints that could not be re-read at once (Webflow busy); drained by later hints and the nightly check.
CREATE TABLE IF NOT EXISTS pending_items (
  collection_id  TEXT NOT NULL,
  item_id        TEXT NOT NULL,
  trigger_type   TEXT,
  queued_at      TEXT NOT NULL,
  tries          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (collection_id, item_id)
);

-- Every webhook call and what the Worker did with it (kept contentHome.settings.webhooks.logDays).
CREATE TABLE IF NOT EXISTS webhook_log (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  received_at    TEXT NOT NULL,
  trigger_type   TEXT,
  collection_id  TEXT,
  item_id        TEXT,
  signed         INTEGER NOT NULL DEFAULT 0,
  action         TEXT NOT NULL,
  detail         TEXT
);
CREATE INDEX IF NOT EXISTS webhook_log_at ON webhook_log (received_at);

-- Site-wide facts: item count, collection count, webhook registrations.
CREATE TABLE IF NOT EXISTS site_facts (
  k       TEXT PRIMARY KEY,
  v_json  TEXT NOT NULL,
  at      TEXT NOT NULL
);

-- ── D1 FIRST (v1.4.0) ───────────────────────────────────────────────────────────────────
-- The trailing copy to Webflow: one line per changed row, oldest first. Several lines for one row are sent as one.
CREATE TABLE IF NOT EXISTS wf_outbox (
  seq          INTEGER PRIMARY KEY AUTOINCREMENT,
  table_name   TEXT NOT NULL,
  row_id       TEXT NOT NULL,
  wf_id        TEXT,
  queued_at    TEXT NOT NULL,
  tries        INTEGER NOT NULL DEFAULT 0,
  last_try_at  TEXT,
  last_error   TEXT,
  done_at      TEXT
);
CREATE INDEX IF NOT EXISTS wf_outbox_waiting ON wf_outbox (done_at, seq);
CREATE INDEX IF NOT EXISTS wf_outbox_row     ON wf_outbox (table_name, row_id);

-- Always empty: a save that finds a row moved inserts 0 here, and the CHECK rolls the whole save back.
CREATE TABLE IF NOT EXISTS save_guard (
  ok  INTEGER NOT NULL CHECK (ok = 1)
);

-- v1.5.0 · ASF Rethink B1 · AI studio
CREATE TABLE IF NOT EXISTS ai_standing (
  title_admin_id TEXT NOT NULL,
  asset_type     TEXT NOT NULL,
  field          TEXT NOT NULL,
  text           TEXT NOT NULL,
  updated_at     TEXT NOT NULL,
  updated_by     TEXT,
  PRIMARY KEY (title_admin_id, asset_type, field)
);
CREATE TABLE IF NOT EXISTS ai_marks (
  item_id        TEXT NOT NULL,
  field          TEXT NOT NULL,
  hash           TEXT NOT NULL,
  title_admin_id TEXT,
  updated_at     TEXT NOT NULL,
  PRIMARY KEY (item_id, field)
);

-- v1.6.0 · Ad Maker Build S6 · print ads inventory
CREATE TABLE IF NOT EXISTS print_ads (
  id            TEXT PRIMARY KEY,
  publisher_id  TEXT NOT NULL,
  customer_id   TEXT NOT NULL,
  customer_name TEXT,
  fp            TEXT,
  created_at    TEXT NOT NULL,
  created_by    TEXT,
  updated_at    TEXT NOT NULL,
  removed_at    TEXT,
  removed_by    TEXT
);
CREATE INDEX IF NOT EXISTS print_ads_customer  ON print_ads (customer_id, removed_at);
CREATE INDEX IF NOT EXISTS print_ads_publisher ON print_ads (publisher_id, removed_at);
CREATE TABLE IF NOT EXISTS print_ad_checks (
  alloc_id       TEXT PRIMARY KEY,
  title_admin_id TEXT NOT NULL,
  publisher_id   TEXT,
  issue_key      TEXT,
  issue_name     TEXT,
  pdf_url        TEXT,
  pdf_page       INTEGER,
  page           INTEGER,
  ad_size        TEXT,
  read_name      TEXT,
  box_json       TEXT,
  customer_id    TEXT,
  customer_name  TEXT,
  ad_id          TEXT,
  keep           INTEGER NOT NULL DEFAULT 0,
  task_json      TEXT,
  checked_at     TEXT NOT NULL,
  checked_by     TEXT
);
CREATE INDEX IF NOT EXISTS print_ad_checks_title ON print_ad_checks (title_admin_id);
CREATE INDEX IF NOT EXISTS print_ad_checks_ad    ON print_ad_checks (ad_id);

-- ── v1.7.0 · DRAFTS (ASF Rethink C1) ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS drafts (
  id              TEXT PRIMARY KEY,
  publisher_id    TEXT NOT NULL,
  title_admin_id  TEXT NOT NULL,
  kind            TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'waiting',
  needs_json      TEXT,
  name            TEXT,
  alloc_id        TEXT,
  item_key        TEXT,
  print_issue     TEXT,
  pages           TEXT,
  plan_id         TEXT,
  data_json       TEXT NOT NULL DEFAULT '{}',
  version         INTEGER NOT NULL DEFAULT 1,
  created_at      TEXT NOT NULL,
  created_by      TEXT,
  updated_at      TEXT NOT NULL,
  updated_by      TEXT
);
CREATE INDEX IF NOT EXISTS drafts_title ON drafts (title_admin_id, kind, updated_at);
CREATE INDEX IF NOT EXISTS drafts_issue ON drafts (title_admin_id, print_issue);
CREATE UNIQUE INDEX IF NOT EXISTS drafts_item ON drafts (title_admin_id, alloc_id, item_key) WHERE alloc_id IS NOT NULL AND item_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS drafts_plan ON drafts (plan_id);

-- ── v1.8.0 · HOW A SECTION'S PAGE IS READ (ASF Rethink A6) ────────────────────────────
CREATE TABLE IF NOT EXISTS section_reading (
  publisher_id    TEXT NOT NULL,
  section_id      TEXT NOT NULL,
  section_name    TEXT NOT NULL,
  kind            TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  updated_by      TEXT,
  PRIMARY KEY (publisher_id, section_id)
);

CREATE TABLE IF NOT EXISTS job_numbers (
  publisher_id TEXT NOT NULL,
  code TEXT NOT NULL,
  last INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (publisher_id, code)
);
CREATE TABLE IF NOT EXISTS job_number_seeds (
  publisher_id TEXT PRIMARY KEY,
  started_at TEXT NOT NULL,
  done_at TEXT,
  renamed INTEGER NOT NULL DEFAULT 0,
  report_json TEXT
);

-- v1.10.0 · website finds (Ad Maker S11b)
CREATE TABLE IF NOT EXISTS site_reads (customer_id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, site_url TEXT, read_at TEXT NOT NULL, status TEXT NOT NULL, error TEXT, pages_json TEXT, found INTEGER NOT NULL DEFAULT 0, added INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS site_reads_publisher ON site_reads (publisher_id);
CREATE TABLE IF NOT EXISTS site_finds (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, customer_name TEXT, site_url TEXT, src_url TEXT NOT NULL, page_url TEXT, uc_url TEXT NOT NULL, kind TEXT, label TEXT, person_name TEXT, person_job TEXT, status TEXT NOT NULL DEFAULT 'to-check', media_id TEXT, person_id TEXT, found_at TEXT NOT NULL, checked_at TEXT, checked_by TEXT, bytes INTEGER);
CREATE UNIQUE INDEX IF NOT EXISTS site_finds_src ON site_finds (customer_id, src_url);
CREATE INDEX IF NOT EXISTS site_finds_status ON site_finds (publisher_id, status, found_at);
CREATE TABLE IF NOT EXISTS picture_links (token TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, customer_name TEXT, status TEXT NOT NULL DEFAULT 'on', created_at TEXT NOT NULL, created_by TEXT, opened_at TEXT, last_opened_at TEXT, emailed_at TEXT, emailed_to TEXT, emailed_by TEXT, emails INTEGER NOT NULL DEFAULT 0, off_at TEXT, off_by TEXT);
CREATE INDEX IF NOT EXISTS picture_links_customer ON picture_links (customer_id, created_at);
CREATE TABLE IF NOT EXISTS picture_sends (id TEXT PRIMARY KEY, token TEXT NOT NULL, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, sent_at TEXT NOT NULL, sender_name TEXT, note TEXT, files INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS picture_sends_customer ON picture_sends (customer_id, sent_at);
CREATE TABLE IF NOT EXISTS picture_files (id TEXT PRIMARY KEY, token TEXT NOT NULL, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, uc_uuid TEXT NOT NULL, file_name TEXT, mime TEXT, bytes INTEGER, guess_json TEXT, status TEXT NOT NULL DEFAULT 'uploaded', created_at TEXT NOT NULL, send_id TEXT, kind TEXT, label TEXT, person_name TEXT, person_job TEXT, media_id TEXT, person_id TEXT, offer_person_id TEXT, offer_status TEXT, sent_at TEXT, sent_by TEXT, error TEXT);
CREATE INDEX IF NOT EXISTS picture_files_customer ON picture_files (customer_id, status, sent_at);
CREATE INDEX IF NOT EXISTS picture_files_token ON picture_files (token, status, created_at);
ALTER TABLE site_finds ADD COLUMN offer_person_id TEXT;
ALTER TABLE site_finds ADD COLUMN offer_status TEXT;

-- v1.13.0 · the job record (Ad Maker S14)
CREATE TABLE IF NOT EXISTS ad_jobs (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_admin_id TEXT, customer_id TEXT NOT NULL, job_no TEXT NOT NULL, shape TEXT NOT NULL, kind TEXT NOT NULL, reason TEXT, status TEXT NOT NULL, closed_reason TEXT, source TEXT, source_ref TEXT, source_at TEXT, replaces_ad_id TEXT, designs TEXT, proofs TEXT, brief TEXT, cta TEXT, parts TEXT, layout_template TEXT, created_by TEXT, created_at TEXT NOT NULL, updated_by TEXT, updated_at TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1);
CREATE INDEX IF NOT EXISTS ad_jobs_open ON ad_jobs (publisher_id, status, customer_id, shape);
CREATE INDEX IF NOT EXISTS ad_jobs_no ON ad_jobs (publisher_id, job_no);
CREATE TABLE IF NOT EXISTS ad_job_links (job_id TEXT NOT NULL, kind TEXT NOT NULL, ref_id TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (job_id, kind, ref_id));
CREATE INDEX IF NOT EXISTS ad_job_links_ref ON ad_job_links (kind, ref_id);
CREATE TABLE IF NOT EXISTS ad_sheets (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, customer_id TEXT NOT NULL, job_id TEXT, kind TEXT NOT NULL, version TEXT, period TEXT, replaced_by TEXT, pdf_url TEXT NOT NULL, thumb_url TEXT, sent_at TEXT, sent_to TEXT, answers TEXT, custom TEXT, created_by TEXT, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS ad_sheets_customer ON ad_sheets (customer_id, sent_at);
CREATE INDEX IF NOT EXISTS ad_sheets_job ON ad_sheets (job_id);
CREATE TABLE IF NOT EXISTS ad_answers (id TEXT PRIMARY KEY, sheet_id TEXT NOT NULL, job_id TEXT, entered_by TEXT, entered_for TEXT, proofs TEXT, click TEXT, assumptions TEXT, ideas TEXT, received_at TEXT NOT NULL, authorized_by TEXT, authorized_at TEXT, changed_on_authorize TEXT);
CREATE INDEX IF NOT EXISTS ad_answers_sheet ON ad_answers (sheet_id);
CREATE TABLE IF NOT EXISTS client_kit (customer_id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, area_line TEXT, updated_by TEXT, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS client_click_targets (id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, publisher_id TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, label TEXT, picture_url TEXT, confirmed_at TEXT, confirmed_by TEXT, source TEXT, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS client_click_targets_customer ON client_click_targets (customer_id);
CREATE TABLE IF NOT EXISTS client_profile (customer_id TEXT NOT NULL, question TEXT NOT NULL, answer TEXT, given_by TEXT, given_at TEXT, source TEXT, PRIMARY KEY (customer_id, question));
CREATE TABLE IF NOT EXISTS ad_ideas (id TEXT PRIMARY KEY, publisher_id TEXT, customer_id TEXT, category TEXT, month TEXT, theme TEXT, headline TEXT, line TEXT, offer TEXT, source TEXT, source_ref TEXT, status TEXT NOT NULL DEFAULT 'idea', job_id TEXT, results TEXT, reaction TEXT, created_by TEXT, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS ad_ideas_customer ON ad_ideas (customer_id, month);
CREATE INDEX IF NOT EXISTS ad_ideas_category ON ad_ideas (category, month);

-- v1.14.0 · shared month plans (Month Plan S3)
CREATE TABLE IF NOT EXISTS mp_versions (title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, publisher_id TEXT NOT NULL, snapshot TEXT NOT NULL, shared_by_member TEXT, shared_by_email TEXT, shared_by_name TEXT, shared_at TEXT NOT NULL, ta_path TEXT, PRIMARY KEY (title_admin_id, month, n));
CREATE INDEX IF NOT EXISTS mp_versions_pub ON mp_versions (publisher_id, title_admin_id, month);
CREATE TABLE IF NOT EXISTS mp_views (member_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, prev_n INTEGER, name TEXT, opened_at TEXT NOT NULL, PRIMARY KEY (member_id, title_admin_id, month));
CREATE TABLE IF NOT EXISTS mp_notes (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, month TEXT NOT NULL, num INTEGER NOT NULL, target TEXT NOT NULL, label TEXT, version_seen INTEGER, created_by_member TEXT, created_by_kind TEXT NOT NULL, created_at TEXT NOT NULL, done_at TEXT, done_by TEXT);
CREATE UNIQUE INDEX IF NOT EXISTS mp_notes_num ON mp_notes (title_admin_id, month, num);
CREATE INDEX IF NOT EXISTS mp_notes_open ON mp_notes (publisher_id, done_at);
CREATE TABLE IF NOT EXISTS mp_msgs (id TEXT PRIMARY KEY, note_id TEXT NOT NULL, author_kind TEXT NOT NULL, author_member TEXT, author_email TEXT, author_name TEXT, body TEXT NOT NULL, at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS mp_msgs_note ON mp_msgs (note_id, at);
CREATE TABLE IF NOT EXISTS mp_agree (title_admin_id TEXT NOT NULL, month TEXT NOT NULL, n INTEGER NOT NULL, member_id TEXT NOT NULL, name TEXT, at TEXT NOT NULL, PRIMARY KEY (title_admin_id, month, n, member_id));
ALTER TABLE mp_versions ADD COLUMN emailed_at TEXT;
ALTER TABLE mp_msgs ADD COLUMN emailed_at TEXT;

-- v1.15.0 · Print editions
CREATE TABLE IF NOT EXISTS print_editions (id TEXT PRIMARY KEY, title_admin_id TEXT NOT NULL, publisher_id TEXT NOT NULL, name TEXT NOT NULL, name_key TEXT NOT NULL, issue_date TEXT, page_count INTEGER, aspect REAL, pics_rev TEXT, pdf_key TEXT, source_url TEXT, source_ref TEXT, source TEXT, hidden INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, created_by TEXT, updated_at TEXT NOT NULL, updated_by TEXT, UNIQUE (title_admin_id, name_key));
CREATE TABLE IF NOT EXISTS print_edition_titles (title_admin_id TEXT PRIMARY KEY, on_site INTEGER NOT NULL DEFAULT 0, updated_at TEXT, updated_by TEXT);
CREATE TABLE IF NOT EXISTS print_edition_publishers (publisher_id TEXT PRIMARY KEY, ad_links INTEGER NOT NULL DEFAULT 1, updated_at TEXT, updated_by TEXT);

-- v1.16.0 · The ads of a print edition
CREATE TABLE IF NOT EXISTS print_edition_ads (id TEXT PRIMARY KEY, edition_id TEXT NOT NULL, title_admin_id TEXT NOT NULL, page INTEGER NOT NULL, box_json TEXT NOT NULL, read_name TEXT, customer_id TEXT, website TEXT, saved INTEGER NOT NULL DEFAULT 0, link INTEGER NOT NULL DEFAULT 0, off INTEGER NOT NULL DEFAULT 0, todo INTEGER NOT NULL DEFAULT 0, updated_at TEXT, updated_by TEXT);
CREATE INDEX IF NOT EXISTS print_edition_ads_ed ON print_edition_ads (edition_id);

-- v1.17.0 · The front page lead chosen by hand
CREATE TABLE IF NOT EXISTS print_leads (title_admin_id TEXT NOT NULL, issue_key TEXT NOT NULL, article_id TEXT NOT NULL, updated_at TEXT, updated_by TEXT, PRIMARY KEY (title_admin_id, issue_key));

-- v1.18.0 · A print issue whose pages were checked for ads
CREATE TABLE IF NOT EXISTS print_edition_checks (edition_id TEXT PRIMARY KEY, checked_at TEXT NOT NULL, checked_by TEXT);
