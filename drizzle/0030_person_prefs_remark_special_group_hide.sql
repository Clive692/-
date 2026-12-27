CREATE TABLE person_prefs (
  owner_key TEXT NOT NULL,
  target_key TEXT NOT NULL,
  remark TEXT NOT NULL DEFAULT '',
  special INTEGER NOT NULL DEFAULT 0,
  group_name TEXT NOT NULL DEFAULT '',
  hide_from INTEGER NOT NULL DEFAULT 0,
  hide_them INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (owner_key, target_key)
);
