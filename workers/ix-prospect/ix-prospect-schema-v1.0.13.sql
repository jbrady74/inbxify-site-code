-- ix-prospect-schema-v1.0.13.sql
-- v1.0.13 (23 Dec 2026): adds prospect_files (attachments and pasted text on a prospect's note; files live in the R2
-- bucket bound as FILES, pasted text in the text column). Only the new table: the earlier tables are untouched.
-- Run once on the D1 database ix-prospect. Safe to run again (IF NOT EXISTS).
CREATE TABLE IF NOT EXISTS prospect_files (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, name TEXT NOT NULL, mime TEXT, size INTEGER NOT NULL DEFAULT 0, kind TEXT NOT NULL, text TEXT, r2_key TEXT, created_at TEXT NOT NULL, created_by TEXT);
CREATE INDEX IF NOT EXISTS prospect_files_pub ON prospect_files (publisher_id, created_at);
