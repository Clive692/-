CREATE TABLE spot_reviews (
  spot_key TEXT NOT NULL,
  profile_key TEXT NOT NULL,
  profile_name TEXT NOT NULL DEFAULT '',
  stars INTEGER NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (spot_key, profile_key)
);
