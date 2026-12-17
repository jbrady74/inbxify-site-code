CREATE TABLE IF NOT EXISTS factors (provider TEXT NOT NULL, factor REAL NOT NULL, from_day TEXT NOT NULL, set_by TEXT, set_at INTEGER, PRIMARY KEY (provider, from_day));
INSERT OR IGNORE INTO factors (provider, factor, from_day, set_by, set_at) VALUES ('stirista', 3.7, '2000-01-01', 'Jeff, ruling of 15 Dec 2026', 1797354000000);
INSERT OR IGNORE INTO factors (provider, factor, from_day, set_by, set_at) VALUES ('nexstar', 1.5, '2000-01-01', 'Jeff, ruling of 15 Dec 2026', 1797354000000);
ALTER TABLE provider_clicks ADD COLUMN link_pos INTEGER;
