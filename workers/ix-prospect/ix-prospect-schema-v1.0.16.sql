-- ix-prospect-schema-v1.0.16.sql
-- v1.0.16 (29 Dec 2026, Past Flipbooks S1; ix-prospect v1.0.30 needs it FIRST): which live title (TITLES-ADMIN id) a print title became.
-- Adds one table; changes nothing that is there. In the D1 Console paste the -console.sql twin (one line).
CREATE TABLE IF NOT EXISTS prospect_title_live (title_id TEXT PRIMARY KEY, ta_id TEXT NOT NULL UNIQUE, ta_name TEXT NOT NULL, linked_at TEXT NOT NULL, linked_by TEXT);
