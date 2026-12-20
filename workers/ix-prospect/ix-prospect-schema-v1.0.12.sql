-- ix-prospect-schema-v1.0.12.sql
-- v1.0.12 (20 Dec 2026): adds prospect_issue_reads (each print-title issue read from its pages, for per-title assumptions).
-- v1.0.11 (20 Dec 2026): adds prospect_settings (Jeff's prospecting assumptions, one JSON value per key).
-- v1.0.10 (20 Dec 2026): adds prospect_profiles (details mined from a prospect publisher's website).
-- v1.0.9 (19 Dec 2026): adds prospect_title_coverage (the zips each print title covers today; a line may be in several).
-- v1.0.8 (19 Dec 2026): adds faqs (sales FAQs for decks).
-- v1.0.7 (19 Dec 2026): adds group_notes (a note on each saved group).
-- v1.0.6 (13 Dec 2026): adds prospect_title_sources (titles made from a scenario's newsletters).
-- v1.0.5 (12 Dec 2026): adds prospect_footprints (each prospect publisher's footprint group).
-- v1.0.4 (8 Dec 2026): adds scenarios (splitting a footprint group into newsletters).
-- v1.0.3 (8 Dec 2026): adds prospect_publishers and prospect_titles (the Prospects tab). Safe to run again on a
-- database that already has the v1.0.2 tables: every statement is IF NOT EXISTS / OR IGNORE.
-- v1.0.2 (8 Dec 2026): adds route_towns (a town Jeff set for a zip and carrier route).
-- v1.0.1 (8 Dec 2026): adds zip_towns (the town for each zip, filled in on import). Load its rows with
-- ix-prospect-zip-towns-v1.0.0-console.sql after this file.
-- INBXIFY — ix-prospect D1 tables (Quill Prospecting · Vendor lists, Zip groups). 8 Dec 2026, Quill Prospecting S1.
-- Run once on the D1 database ix-prospect. Safe to run again (IF NOT EXISTS, INSERT OR IGNORE).
-- The D1 console wants one statement per line: use ix-prospect-schema-v1.0.8-console.sql there.

-- The vendor names offered on upload. Jeff, 3 Dec: Stirista, Data Axle, Nexstar for now. A new vendor is a new row.
CREATE TABLE IF NOT EXISTS vendors (name TEXT PRIMARY KEY, sort INTEGER NOT NULL DEFAULT 100);
INSERT OR IGNORE INTO vendors (name, sort) VALUES ('Stirista', 1), ('Data Axle', 2), ('Nexstar', 3);

-- The audience names offered on upload. fixed = 1: the three Jeff named. A typed audience is added with fixed = 0.
CREATE TABLE IF NOT EXISTS audiences (name TEXT PRIMARY KEY, fixed INTEGER NOT NULL DEFAULT 0, sort INTEGER NOT NULL DEFAULT 100, added_at TEXT, added_by TEXT);
INSERT OR IGNORE INTO audiences (name, fixed, sort) VALUES ('Adults 18+', 1, 1), ('Ages 20 to 80', 1, 2), ('All households', 1, 3);

-- One row per uploaded vendor file. complete = 0 while its rows are still arriving.
CREATE TABLE IF NOT EXISTS vendor_lists (id TEXT PRIMARY KEY, vendor TEXT NOT NULL, audience TEXT NOT NULL, list_date TEXT NOT NULL, pre INTEGER NOT NULL DEFAULT 0, file TEXT, col_map TEXT, states TEXT, zips INTEGER NOT NULL DEFAULT 0, row_count INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL DEFAULT 0, complete INTEGER NOT NULL DEFAULT 0, uploaded_at TEXT NOT NULL, uploaded_by TEXT);

-- The file's rows. route = '' is a whole-zip row.
CREATE TABLE IF NOT EXISTS vendor_rows (list_id TEXT NOT NULL, zip TEXT NOT NULL, town TEXT, route TEXT, avails INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS vendor_rows_list_zip ON vendor_rows (list_id, zip);

-- A named set of ticked rows from one list, numbers kept as saved. picks is JSON [{z,t,r,a}].
CREATE TABLE IF NOT EXISTS zip_groups (id TEXT PRIMARY KEY, name TEXT NOT NULL, list_id TEXT, vendor TEXT, audience TEXT, list_date TEXT, pre INTEGER NOT NULL DEFAULT 0, picks TEXT NOT NULL, avails INTEGER NOT NULL DEFAULT 0, actual INTEGER NOT NULL DEFAULT 0, saved_at TEXT NOT NULL, saved_by TEXT);

-- v1.0.1: the town that goes with each zip (USPS city name). Rows come from ix-prospect-zip-towns-v1.0.0-console.sql.
CREATE TABLE IF NOT EXISTS zip_towns (zip TEXT PRIMARY KEY, town TEXT NOT NULL, state TEXT);

-- v1.0.2: a town Jeff set for a zip and carrier route (route '' = the whole-zip row). Shown in place of the list's town.
CREATE TABLE IF NOT EXISTS route_towns (zip TEXT NOT NULL, route TEXT NOT NULL DEFAULT '', town TEXT NOT NULL, set_at TEXT, set_by TEXT, PRIMARY KEY (zip, route));

-- v1.0.3: prospect publishers and their titles. A title's zips and avails come from its linked group (group_id).
CREATE TABLE IF NOT EXISTS prospect_publishers (id TEXT PRIMARY KEY, name TEXT NOT NULL, website TEXT, notes TEXT, created_at TEXT NOT NULL, created_by TEXT);
CREATE TABLE IF NOT EXISTS prospect_titles (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, name TEXT NOT NULL, group_id TEXT, notes TEXT, created_at TEXT NOT NULL, created_by TEXT);
CREATE INDEX IF NOT EXISTS prospect_titles_publisher ON prospect_titles (publisher_id);

-- v1.0.4: scenarios. data is JSON { newsletters: [{id, name}], assign: { "<zip>|<town>": "<newsletter id>" } }.
CREATE TABLE IF NOT EXISTS scenarios (id TEXT PRIMARY KEY, name TEXT NOT NULL, group_id TEXT NOT NULL, data TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, created_by TEXT);

-- v1.0.5: one footprint group per prospect publisher.
CREATE TABLE IF NOT EXISTS prospect_footprints (publisher_id TEXT PRIMARY KEY, group_id TEXT NOT NULL, updated_at TEXT NOT NULL);

-- v1.0.6: a title made from a scenario points at the scenario and the newsletter in it.
CREATE TABLE IF NOT EXISTS prospect_title_sources (title_id TEXT PRIMARY KEY, scenario_id TEXT NOT NULL, newsletter_id TEXT NOT NULL);

-- v1.0.7: one note per group.
CREATE TABLE IF NOT EXISTS group_notes (group_id TEXT PRIMARY KEY, note TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT);

-- v1.0.8: sales FAQs, in order.
CREATE TABLE IF NOT EXISTS faqs (id TEXT PRIMARY KEY, question TEXT NOT NULL, answer TEXT NOT NULL, position INTEGER NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT);

-- v1.0.9: print coverage. line_key is the footprint line '<zip>|<town>'.
CREATE TABLE IF NOT EXISTS prospect_title_coverage (title_id TEXT NOT NULL, line_key TEXT NOT NULL, PRIMARY KEY (title_id, line_key));

-- v1.0.10: details mined from the publisher's website (JSON: address, phone, emails, contacts, titles, back-issue links).
CREATE TABLE IF NOT EXISTS prospect_profiles (publisher_id TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT);

-- v1.0.11: prospecting assumptions and other settings.
CREATE TABLE IF NOT EXISTS prospect_settings (k TEXT PRIMARY KEY, v TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT);

-- v1.0.12 (20 Dec 2026): one row per print-title issue read from its pages (Quill Content tab).
CREATE TABLE IF NOT EXISTS prospect_issue_reads (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, title_id TEXT NOT NULL, month TEXT NOT NULL, covers TEXT NOT NULL, label TEXT, pages INTEGER NOT NULL DEFAULT 0, source TEXT, counts TEXT NOT NULL, items TEXT, created_at TEXT NOT NULL, created_by TEXT);
CREATE INDEX IF NOT EXISTS prospect_issue_reads_pub ON prospect_issue_reads (publisher_id, title_id, month);
