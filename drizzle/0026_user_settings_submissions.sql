CREATE TABLE user_settings (
  profile_key TEXT PRIMARY KEY,
  message_from TEXT NOT NULL DEFAULT 'everyone',
  notify_profile_view INTEGER NOT NULL DEFAULT 1,
  notify_friend_request INTEGER NOT NULL DEFAULT 1,
  hide_distance INTEGER NOT NULL DEFAULT 0,
  hide_gender INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE settings_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key TEXT NOT NULL,
  kind TEXT NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  stars INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
