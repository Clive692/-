CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_key TEXT NOT NULL,
  text TEXT NOT NULL,
  place TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '爬山',
  image_blob_key TEXT,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE post_likes (
  post_id INTEGER NOT NULL,
  profile_key TEXT NOT NULL,
  PRIMARY KEY (post_id, profile_key)
);
