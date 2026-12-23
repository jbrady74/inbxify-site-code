-- ix-prospect-schema-v1.0.14.sql
-- v1.0.14 (23 Dec 2026): adds prospect_footprint_addons (a publisher's add-on footprint groups; the main footprint
-- stays in prospect_footprints). Only the new table. Run once on the D1 database ix-prospect. Safe to run again.
CREATE TABLE IF NOT EXISTS prospect_footprint_addons (publisher_id TEXT NOT NULL, group_id TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 1, added_at TEXT NOT NULL, added_by TEXT, PRIMARY KEY (publisher_id, group_id));
