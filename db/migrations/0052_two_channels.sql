ALTER TABLE "held_lines" ADD COLUMN "channel" smallint DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "talks" ADD COLUMN "channel" smallint DEFAULT 1 NOT NULL;