-- ix-prospect-schema-v1.0.15.sql
-- v1.0.15 (24 Dec 2026, Prospect Issue Review S1): five columns on prospect_issue_reads. pieces = the issue's tiles as
-- reviewed (JSON; empty until the first Save, the tiles then come from items); confirmed_at/by = the Confirm issue
-- stamp; updated_at/by = the last review or typed count. The read's own page detail (items) is never changed.
-- Nothing is deleted or rewritten. Run ONCE on the D1 database ix-prospect. A second run stops with "duplicate column
-- name", which means it is already done.
ALTER TABLE prospect_issue_reads ADD COLUMN pieces TEXT;
ALTER TABLE prospect_issue_reads ADD COLUMN confirmed_at TEXT;
ALTER TABLE prospect_issue_reads ADD COLUMN confirmed_by TEXT;
ALTER TABLE prospect_issue_reads ADD COLUMN updated_at TEXT;
ALTER TABLE prospect_issue_reads ADD COLUMN updated_by TEXT;
