CREATE TABLE IF NOT EXISTS prospect_title_live (title_id TEXT PRIMARY KEY, ta_id TEXT NOT NULL UNIQUE, ta_name TEXT NOT NULL, linked_at TEXT NOT NULL, linked_by TEXT);
