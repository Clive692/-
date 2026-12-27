ALTER TABLE posts ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN visibility TEXT NOT NULL DEFAULT '公开';
