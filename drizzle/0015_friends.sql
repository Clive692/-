CREATE TABLE friends (
  requester_key TEXT NOT NULL,
  target_key TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (requester_key, target_key)
);
