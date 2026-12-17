-- ix-perf-schema-v1.0.5.sql
-- v1.0.5 (17 Dec 2026, Performance Report S6): THE OPENS FACTORS AND THE ORDER OF A PROVIDER'S LINKS.
--   13 · factors  one row per provider and the day its factor starts (Jeff, 15 Dec: Stirista opens x 3.7, Nexstar x 1.5).
--        A factor scales the provider's reported opens for email views. A change saved in Quill starts that day and applies
--        to editions sent from that day on. Seeded from 2000-01-01 so every past edition uses the ruled factor.
--   provider_clicks.link_pos  the link's place in the provider's report (the Nexstar history import, ix-perf v1.2.7).
--   On a database already on v1.0.4 run ix-perf-schema-v1.0.5-console.sql (four lines) instead of this file.
-- ix-perf-schema-v1.0.4.sql
-- v1.0.4 (1 Dec 2026, Performance Report S5): page_views.host. On a database already on v1.0.3 run
-- ix-perf-schema-v1.0.4-console.sql (one ALTER TABLE line) instead of this file.
-- ix-perf-schema-v1.0.3.sql
-- v1.0.3 (17 Nov 2026, Performance Report S5): THREE TABLES FOR TYPED AND UPLOADED SOURCE NUMBERS.
--   Quill Performance > Editions (ix-perf v1.2.0 GET /edition, POST /typed). Jeff's rulings of 17 Nov: "other source"
--   numbers are typed in per edition and feed the totals (1.7); every typed number carries its source, who entered it
--   and when (3.3); Stirista and Mailchimp numbers are typed or uploaded the same way until their intakes exist.
--   10 · edition_sources  one row per edition and source: sends, opens, clicks, as typed or uploaded.
--   11 · edition_lines    one row per edition, source and link line: clicks.
--   12 · edition_log      one row per number entered, kept for good (who, when, typed or upload, the value).
--   Tables 5 (sends) and 9 (provider_clicks) stay as they are, for the provider intakes (S6): they hold a provider's
--   own report per campaign. The Editions screen reads tables 10 and 11.
--   No existing table changes. Every statement uses IF NOT EXISTS, so it is safe to run on top of v1.0.2 and safe to
--   run twice. Run the console copy (ix-perf-schema-v1.0.3-console.sql), which has no comments.
-- v1.0.2 (16 Nov 2026, Performance Report S3): THREE DAY INDEXES FOR THE QUILL READS.
--   Quill's Raw counts and Sources read by date range (ix-perf v1.1.0 GET /raw and GET /sources). The tables had
--   indexes that start with title, ad or advertiser, so a read across every title by day had to scan whole tables.
--   Three new indexes: pv_day, av_day, ck_day. No table changes. Safe to run on top of v1.0.1: every statement uses
--   IF NOT EXISTS. Run the console copy (ix-perf-schema-v1.0.2-console.sql), which has no comments.
-- v1.0.1 (16 Nov 2026, Performance Report S2): MORE THAN ONE EMAIL PROVIDER, AND CLICKS PER LINK FROM EACH.
--   Jeff (16 Nov): we may send through Stirista, Nexstar and Data Axle at the same time, or each for different
--   campaigns, so every provider number is kept per issue, per provider and per campaign (one provider may deploy
--   one issue more than once). sends gains campaign (in its key). New table 9, provider_clicks: the click totals per
--   link that a provider reports (Stirista's per-URL rows, Mailchimp, the Nexstar history), with the advertiser, ad,
--   spot and link type read from the link's UTM codes. Provider names are open text: stirista, nexstar, data-axle,
--   mailchimp, and any later one. Nothing else changed.
--   IF v1.0.0 WAS ALREADY RUN: its sends table has the old key. It holds no rows yet (no intake is built), so run
--   DROP TABLE sends; once, then run this whole file.
-- INBXIFY · D1 database ix-perf · the performance store (Performance Report S2, 16 Nov 2026)
-- Run once in the Cloudflare dashboard: D1 > ix-perf > Console, paste this whole file, Execute.
-- Every statement uses IF NOT EXISTS, so running it again changes nothing.
--
-- Every row carries publisher, title, issue, surface (kind), spot (slot), advertiser and ad where they apply,
-- so Quill can filter and roll up on any of them. Times are milliseconds since 1970 (UTC); day is the calendar
-- day in the platform zone (ix-perf PERF_TZ, default America/New_York), kept for fast daily grouping.
--
-- Rulings this store follows: S1 1-10 and 16 Nov 11-17 (seed v0.3). The reader code lasts across visits (16).
-- The collector keeps how long each ad stayed on screen (13). Staff and bot visits are counted like everyone else
-- (16 Nov, Needs-you 6: no). Email-scanner clicks and Apple automatic opens are flagged, not dropped (S1 4 and 5).

-- 1 · page_views: one row per page opened on any title site page.
CREATE TABLE IF NOT EXISTS page_views (
  id            TEXT PRIMARY KEY,          -- made by the page (random), so the leave message can find its row
  at            INTEGER NOT NULL,          -- page opened
  day           TEXT NOT NULL,
  reader        TEXT NOT NULL,             -- the lasting reader code (browser storage)
  visit         TEXT NOT NULL,             -- the visit code (30-minute rule, made by the page)
  visit_first   INTEGER NOT NULL DEFAULT 0,-- 1 = the first page of its visit
  reader_new    INTEGER NOT NULL DEFAULT 0,-- 1 = the reader code was made on this page (first visit seen)
  publisher     TEXT,                      -- PUBLISHERS slug
  title         TEXT,                      -- TITLES slug
  title_admin   TEXT,                      -- TITLES-ADMIN item id
  kind          TEXT,                      -- issue | article | archives | directory | franchise | home | other
  path          TEXT,
  issue_id      TEXT,                      -- NEWSLETTER item id (issue pages)
  issue_code    TEXT,                      -- e.g. WLN-123A (from utm_campaign when the visit came from an email link)
  ref_kind      TEXT,                      -- email | internal | search | social | direct | other
  ref_host      TEXT,
  utm_source    TEXT, utm_medium TEXT, utm_content TEXT,
  device        TEXT,                      -- phone | tablet | desktop (by window width)
  engaged_ms    INTEGER NOT NULL DEFAULT 0,-- engaged time on this page (raised by each leave message, never lowered)
  last_at       INTEGER,                   -- last message from this page
  script        TEXT,                      -- ix-perf-site version
  host          TEXT                       -- v1.0.4: the web address the page was served on (checks only; never splits a report)
);
CREATE INDEX IF NOT EXISTS pv_title_day  ON page_views (title, day);
CREATE INDEX IF NOT EXISTS pv_reader     ON page_views (reader, at);
CREATE INDEX IF NOT EXISTS pv_visit      ON page_views (visit);
CREATE INDEX IF NOT EXISTS pv_issue      ON page_views (issue_code);
CREATE INDEX IF NOT EXISTS pv_day        ON page_views (day);   -- v1.0.2

-- 2 · ad_views: one row per ad shown on a page view (an ad that never reached the screen still gets a row with 0 ms).
CREATE TABLE IF NOT EXISTS ad_views (
  id            TEXT PRIMARY KEY,          -- <page view id>:<n>
  page_view_id  TEXT NOT NULL,
  at            INTEGER NOT NULL,
  day           TEXT NOT NULL,
  reader        TEXT, visit TEXT,
  publisher     TEXT, title TEXT, kind TEXT, issue_id TEXT, issue_code TEXT,
  ad_id         TEXT,                      -- ADS item id ('' on pages compiled before the markers)
  advertiser_id TEXT,                      -- CUSTOMERS id
  slot          TEXT,                      -- BA-b3, HA-b12, TXA-b8, SP-b24, PA-b5, top, rail-1, inline-2, list-3, past-1 ...
  shape         TEXT,                      -- banner | sidebar | house | text | sponsor | paid
  href_host     TEXT,                      -- where the ad links (identity of last resort on unmarked pages)
  max_ms        INTEGER NOT NULL DEFAULT 0,-- longest unbroken time with the share in ratio of the ad on screen
  total_ms      INTEGER NOT NULL DEFAULT 0,-- all such time on this page view added up
  ratio         REAL,                      -- the share of the ad that counted as on screen when measured
  seen_ms       INTEGER,                   -- the "seen" time in force when written
  seen          INTEGER NOT NULL DEFAULT 0 -- 1 = max_ms reached seen_ms
);
CREATE INDEX IF NOT EXISTS av_ad_day     ON ad_views (ad_id, day);
CREATE INDEX IF NOT EXISTS av_adv_day    ON ad_views (advertiser_id, day);
CREATE INDEX IF NOT EXISTS av_title_day  ON ad_views (title, day);
CREATE INDEX IF NOT EXISTS av_pv         ON ad_views (page_view_id);
CREATE INDEX IF NOT EXISTS av_day        ON ad_views (day);     -- v1.0.2

-- 3 · clicks: one row per click we see ourselves (on the site now; through localtap.link from build step 3).
CREATE TABLE IF NOT EXISTS clicks (
  id            TEXT PRIMARY KEY,
  at            INTEGER NOT NULL,
  day           TEXT NOT NULL,
  source        TEXT NOT NULL,             -- site | localtap
  page_view_id  TEXT,
  reader        TEXT, visit TEXT,
  publisher     TEXT, title TEXT, kind TEXT, issue_id TEXT, issue_code TEXT,
  ad_id         TEXT, advertiser_id TEXT, slot TEXT, shape TEXT,
  link_type     TEXT,                      -- CALL | TEXT | EMAIL | SOCIAL | WEB | NO LINK
  dest          TEXT,
  dest_host     TEXT,
  internal      INTEGER NOT NULL DEFAULT 0,-- 1 = a link to another page of our own site
  label         TEXT,                      -- the link's words, cut to 80 characters
  link_code     TEXT,                      -- localtap.link code (step 3)
  scanner       INTEGER NOT NULL DEFAULT 0 -- 1 = an email security scanner (step 3)
);
CREATE INDEX IF NOT EXISTS ck_title_day  ON clicks (title, day);
CREATE INDEX IF NOT EXISTS ck_adv_day    ON clicks (advertiser_id, day);
CREATE INDEX IF NOT EXISTS ck_issue      ON clicks (issue_code);
CREATE INDEX IF NOT EXISTS ck_day        ON clicks (day);       -- v1.0.2

-- 4 · email_opens: one row per load of our open picture (build step 3).
CREATE TABLE IF NOT EXISTS email_opens (
  id            TEXT PRIMARY KEY,
  at            INTEGER NOT NULL,
  day           TEXT NOT NULL,
  issue_id      TEXT, issue_code TEXT, publisher TEXT, title TEXT,
  list          TEXT,                      -- mailchimp | stirista
  recipient     TEXT,                      -- the provider's reader code, when the provider fills one in
  apple         INTEGER NOT NULL DEFAULT 0,-- 1 = an Apple automatic open
  first_open    INTEGER NOT NULL DEFAULT 0,-- 1 = the first open seen for this recipient and issue
  ua_class      TEXT
);
CREATE INDEX IF NOT EXISTS eo_issue      ON email_opens (issue_code, list);

-- 5 · sends: one row per issue, provider and campaign, as the provider reports it.
CREATE TABLE IF NOT EXISTS sends (
  issue_id      TEXT NOT NULL,
  provider      TEXT NOT NULL,             -- stirista | nexstar | data-axle | mailchimp | any later provider
  campaign      TEXT NOT NULL DEFAULT '',  -- the provider's own id for this deployment (file name, PO, campaign id)
  issue_code    TEXT, publisher TEXT, title TEXT,
  sent_at       INTEGER,
  ordered       INTEGER, delivered INTEGER,
  opens_unique  INTEGER, opens_total INTEGER,
  clicks_unique INTEGER, clicks_total INTEGER,
  bounces       INTEGER, unsubscribes INTEGER,
  measured_at   INTEGER,                   -- when the provider took the numbers (asked of Stirista, 16 Nov)
  fetched_at    INTEGER,
  raw           TEXT,                      -- the provider's numbers as received (JSON)
  PRIMARY KEY (issue_id, provider, campaign)
);

-- 9 · provider_clicks: one row per issue, provider, campaign and link: the click totals a provider reports per link.
--   Kept apart from clicks (one row per click we see ourselves), so nothing is counted twice.
CREATE TABLE IF NOT EXISTS provider_clicks (
  issue_id      TEXT NOT NULL,
  provider      TEXT NOT NULL,
  campaign      TEXT NOT NULL DEFAULT '',
  url           TEXT NOT NULL,             -- the link as the provider reports it
  clicks_total  INTEGER,
  clicks_unique INTEGER,
  issue_code    TEXT, publisher TEXT, title TEXT,
  advertiser_id TEXT,                      -- utm_term
  ad_id         TEXT,
  slot          TEXT,                      -- utm_content (BA-b3, FA-b24, RE-b30 ...)
  link_type     TEXT,
  dest_host     TEXT,
  measured_at   INTEGER, fetched_at INTEGER,
  link_pos      INTEGER,                   -- v1.0.5: the link's place in the provider's report
  PRIMARY KEY (issue_id, provider, campaign, url)
);
CREATE INDEX IF NOT EXISTS pc_adv        ON provider_clicks (advertiser_id);
-- v1.0.5: link_pos INTEGER is added by ALTER TABLE on existing databases; a new database gets it here.
CREATE INDEX IF NOT EXISTS pc_issue      ON provider_clicks (issue_code, provider);

-- 6 · links: one row per localtap.link short code (build step 3).
CREATE TABLE IF NOT EXISTS links (
  code          TEXT PRIMARY KEY,
  dest          TEXT NOT NULL,
  issue_id      TEXT, issue_code TEXT, publisher TEXT, title TEXT,
  advertiser_id TEXT, ad_id TEXT, slot TEXT, link_type TEXT,
  created_at    INTEGER
);

-- 7 · ga4_daily: GA4's numbers for the Check sub-tab, one row per title, day and metric.
CREATE TABLE IF NOT EXISTS ga4_daily (
  title         TEXT NOT NULL,
  day           TEXT NOT NULL,
  metric        TEXT NOT NULL,
  value         REAL,
  fetched_at    INTEGER,
  PRIMARY KEY (title, day, metric)
);

-- 8 · source_status: one row per input, for the Sources sub-tab and the status line.
CREATE TABLE IF NOT EXISTS source_status (
  source        TEXT PRIMARY KEY,          -- site | localtap | opens | mailchimp | stirista | ga4 | nexstar
  last_ok_at    INTEGER,
  last_error_at INTEGER,
  last_error    TEXT,
  last_count    INTEGER,                   -- rows written since the status was last stamped
  note          TEXT
);

-- 10 · edition_sources: the three top numbers per edition and source, typed or uploaded (v1.0.3).
CREATE TABLE IF NOT EXISTS edition_sources (
  issue_id      TEXT NOT NULL,             -- NEWSLETTER item id
  source        TEXT NOT NULL,             -- stirista | mailchimp | nexstar | data-axle | any typed name, as a slug
  label         TEXT,                      -- the name as shown (Constant Contact)
  sends         INTEGER,                   -- delivered
  opens         INTEGER,
  clicks        INTEGER,
  origin        TEXT,                      -- typed | upload (the last entry)
  file_name     TEXT,                      -- the uploaded report's file name
  entered_by    TEXT,                      -- Memberstack member id of the staff login
  entered_at    INTEGER,
  PRIMARY KEY (issue_id, source)
);

-- 11 · edition_lines: clicks per link line, per edition and source (v1.0.3).
CREATE TABLE IF NOT EXISTS edition_lines (
  issue_id      TEXT NOT NULL,
  source        TEXT NOT NULL,
  line          TEXT NOT NULL,             -- the line's key: its spot, a space, its address without utm codes
  clicks        INTEGER,
  origin        TEXT,
  entered_by    TEXT,
  entered_at    INTEGER,
  PRIMARY KEY (issue_id, source, line)
);

-- 12 · edition_log: every number entered, never changed (v1.0.3).
CREATE TABLE IF NOT EXISTS edition_log (
  id            TEXT PRIMARY KEY,
  at            INTEGER NOT NULL,
  entered_by    TEXT,
  issue_id      TEXT NOT NULL,
  source        TEXT NOT NULL,
  line          TEXT NOT NULL DEFAULT '',  -- '' for a top number
  field         TEXT NOT NULL,             -- sends | opens | clicks | removed
  value         INTEGER,                   -- NULL = cleared
  origin        TEXT
);
CREATE INDEX IF NOT EXISTS el_issue      ON edition_log (issue_id, at);

-- 13 · factors (v1.0.5): the opens factor per provider, by the day it starts.
CREATE TABLE IF NOT EXISTS factors (
  provider      TEXT NOT NULL,             -- stirista | nexstar | any later provider (the source key)
  factor        REAL NOT NULL,             -- 0.1 to 20
  from_day      TEXT NOT NULL,             -- applies to editions sent on or after this day (platform zone)
  set_by        TEXT,                      -- Memberstack id of who saved it, or the ruling it came from
  set_at        INTEGER,
  PRIMARY KEY (provider, from_day)
);
INSERT OR IGNORE INTO factors (provider, factor, from_day, set_by, set_at) VALUES ('stirista', 3.7, '2000-01-01', 'Jeff, ruling of 15 Dec 2026', 1797354000000);
INSERT OR IGNORE INTO factors (provider, factor, from_day, set_by, set_at) VALUES ('nexstar', 1.5, '2000-01-01', 'Jeff, ruling of 15 Dec 2026', 1797354000000);
