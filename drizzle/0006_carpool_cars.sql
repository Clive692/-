CREATE TABLE carpool_cars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL,
  label TEXT NOT NULL DEFAULT '',
  driver_name TEXT NOT NULL DEFAULT '',
  passengers TEXT NOT NULL DEFAULT '',
  pickup_area TEXT NOT NULL DEFAULT '',
  pickup_place TEXT NOT NULL DEFAULT '',
  pickup_time TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
