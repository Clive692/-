ALTER TABLE profiles ADD COLUMN hear_from TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN home_country TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN instagram TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN traveler_types TEXT NOT NULL DEFAULT '[]';
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN destination TEXT NOT NULL DEFAULT '';
