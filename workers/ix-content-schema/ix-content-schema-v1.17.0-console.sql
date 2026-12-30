CREATE TABLE IF NOT EXISTS print_leads (title_admin_id TEXT NOT NULL, issue_key TEXT NOT NULL, article_id TEXT NOT NULL, updated_at TEXT, updated_by TEXT, PRIMARY KEY (title_admin_id, issue_key));
