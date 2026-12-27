CREATE TABLE route_guide_photos_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  guide_key TEXT NOT NULL,
  image_blob_key TEXT NOT NULL,
  updated_by TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
INSERT INTO route_guide_photos_new (guide_key, image_blob_key, updated_by, updated_at)
  SELECT guide_key, image_blob_key, updated_by, updated_at FROM route_guide_photos;
--> statement-breakpoint
DROP TABLE route_guide_photos;
--> statement-breakpoint
ALTER TABLE route_guide_photos_new RENAME TO route_guide_photos;
