CREATE TABLE route_guide_photos (
  guide_key TEXT PRIMARY KEY,
  image_blob_key TEXT NOT NULL,
  updated_by TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);
