CREATE TABLE guide_likes (
  guide_key TEXT NOT NULL,
  profile_key TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (guide_key, profile_key)
);
--> statement-breakpoint
CREATE TABLE content_favorites (
  target_key TEXT NOT NULL,
  profile_key TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (target_key, profile_key)
);
--> statement-breakpoint
CREATE TABLE content_shares (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target_key TEXT NOT NULL,
  profile_key TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
