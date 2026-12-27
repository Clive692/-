ALTER TABLE activities ADD COLUMN spots TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN route_length TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN elevation TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN level TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN ratings TEXT NOT NULL DEFAULT '{}';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN equipment TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN radio_freq TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN carpool_fee TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN signup_rules TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN disclaimer TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activities ADD COLUMN disclaimer_url TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activity_members ADD COLUMN signup_name TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activity_members ADD COLUMN from_place TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activity_members ADD COLUMN transport TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE activity_members ADD COLUMN agreed_waiver INTEGER NOT NULL DEFAULT 0;
