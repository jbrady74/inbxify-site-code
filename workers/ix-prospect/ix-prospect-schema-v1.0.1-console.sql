CREATE TABLE IF NOT EXISTS vendors (name TEXT PRIMARY KEY, sort INTEGER NOT NULL DEFAULT 100);
INSERT OR IGNORE INTO vendors (name, sort) VALUES ('Stirista', 1), ('Data Axle', 2), ('Nexstar', 3);
CREATE TABLE IF NOT EXISTS audiences (name TEXT PRIMARY KEY, fixed INTEGER NOT NULL DEFAULT 0, sort INTEGER NOT NULL DEFAULT 100, added_at TEXT, added_by TEXT);
INSERT OR IGNORE INTO audiences (name, fixed, sort) VALUES ('Adults 18+', 1, 1), ('Ages 20 to 80', 1, 2), ('All households', 1, 3);
CREATE TABLE IF NOT EXISTS vendor_lists (id TEXT PRIMARY KEY, vendor TEXT NOT NULL, audience TEXT NOT NULL, list_date TEXT NOT NULL, pre INTEGER NOT NULL DEFAULT 0, file TEXT, col_map TEXT, states TEXT, zips INTEGER NOT NULL DEFAULT 0, row_count INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL DEFAULT 0, complete INTEGER NOT NULL DEFAULT 0, uploaded_at TEXT NOT NULL, uploaded_by TEXT);
CREATE TABLE IF NOT EXISTS vendor_rows (list_id TEXT NOT NULL, zip TEXT NOT NULL, town TEXT, route TEXT, avails INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS vendor_rows_list_zip ON vendor_rows (list_id, zip);
CREATE TABLE IF NOT EXISTS zip_groups (id TEXT PRIMARY KEY, name TEXT NOT NULL, list_id TEXT, vendor TEXT, audience TEXT, list_date TEXT, pre INTEGER NOT NULL DEFAULT 0, picks TEXT NOT NULL, avails INTEGER NOT NULL DEFAULT 0, actual INTEGER NOT NULL DEFAULT 0, saved_at TEXT NOT NULL, saved_by TEXT);
CREATE TABLE IF NOT EXISTS zip_towns (zip TEXT PRIMARY KEY, town TEXT NOT NULL, state TEXT);
