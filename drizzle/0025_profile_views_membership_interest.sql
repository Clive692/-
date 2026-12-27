CREATE TABLE profile_views (
  viewer_key TEXT NOT NULL,
  target_key TEXT NOT NULL,
  viewed_at INTEGER NOT NULL,
  PRIMARY KEY (viewer_key, target_key)
);
--> statement-breakpoint
CREATE TABLE membership_interest (
  profile_key TEXT PRIMARY KEY,
  plan TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
