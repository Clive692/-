CREATE TABLE person_ratings (
  rater_key TEXT NOT NULL,
  target_key TEXT NOT NULL,
  stars INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (rater_key, target_key)
);
