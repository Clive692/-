DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER,
  gender TEXT NOT NULL DEFAULT '',
  home TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  languages TEXT NOT NULL DEFAULT '[]',
  interests TEXT NOT NULL DEFAULT '[]',
  bio TEXT NOT NULL DEFAULT '',
  emoji TEXT NOT NULL DEFAULT '🧳',
  color TEXT NOT NULL DEFAULT '#FF4D6D',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  host_key TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  city TEXT NOT NULL,
  place TEXT NOT NULL DEFAULT '',
  starts_at TEXT NOT NULL,
  max_people INTEGER NOT NULL DEFAULT 6,
  note TEXT NOT NULL DEFAULT '',
  women_only INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE activity_members (
  activity_id INTEGER NOT NULL,
  profile_key TEXT NOT NULL,
  joined_at INTEGER NOT NULL,
  PRIMARY KEY (activity_id, profile_key)
);
--> statement-breakpoint
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread_key TEXT NOT NULL,
  sender_key TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE trips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key TEXT NOT NULL,
  city TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE blocks (
  blocker_key TEXT NOT NULL,
  blocked_key TEXT NOT NULL,
  PRIMARY KEY (blocker_key, blocked_key)
);
--> statement-breakpoint
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_key TEXT NOT NULL,
  target_key TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL,
  from_key TEXT NOT NULL,
  to_key TEXT NOT NULL,
  stars INTEGER NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
