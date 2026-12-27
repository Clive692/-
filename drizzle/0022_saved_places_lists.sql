CREATE TABLE saved_places (
  profile_key TEXT NOT NULL,
  spot_key TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  en TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL DEFAULT '',
  borough TEXT NOT NULL DEFAULT '',
  lat REAL NOT NULL DEFAULT 0,
  lng REAL NOT NULL DEFAULT 0,
  pin_style TEXT NOT NULL DEFAULT '🔖',
  note TEXT NOT NULL DEFAULT '',
  lists TEXT NOT NULL DEFAULT '[]',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (profile_key, spot_key)
);
--> statement-breakpoint
CREATE TABLE saved_lists (
  profile_key TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (profile_key, name)
);
