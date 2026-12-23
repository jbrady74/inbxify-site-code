CREATE TABLE IF NOT EXISTS prospect_files (id TEXT PRIMARY KEY, publisher_id TEXT NOT NULL, name TEXT NOT NULL, mime TEXT, size INTEGER NOT NULL DEFAULT 0, kind TEXT NOT NULL, text TEXT, r2_key TEXT, created_at TEXT NOT NULL, created_by TEXT);
CREATE INDEX IF NOT EXISTS prospect_files_pub ON prospect_files (publisher_id, created_at);
