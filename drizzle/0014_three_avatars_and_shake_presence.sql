ALTER TABLE profiles ADD COLUMN photo2_blob_key TEXT;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN photo3_blob_key TEXT;
--> statement-breakpoint
CREATE TABLE shake_presence (
  profile_key TEXT PRIMARY KEY,
  shook_at INTEGER NOT NULL
);
