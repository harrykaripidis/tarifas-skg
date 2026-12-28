CREATE TABLE "moves" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"hash" text NOT NULL,
	"from_id" uuid NOT NULL,
	"to_id" uuid,
	"gone_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"until" timestamp with time zone NOT NULL,
	"used_at" timestamp with time zone,
	CONSTRAINT "moves_hash_unique" UNIQUE("hash")
);
--> statement-breakpoint
CREATE INDEX "moves_from" ON "moves" USING btree ("from_id");
--> statement-breakpoint
CREATE INDEX "moves_to" ON "moves" USING btree ("to_id");
--> statement-breakpoint
CREATE INDEX "moves_gone" ON "moves" USING btree ("gone_id");