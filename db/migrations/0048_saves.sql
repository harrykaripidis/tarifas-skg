CREATE TABLE "saves" (
	"player_id" uuid PRIMARY KEY NOT NULL,
	"v" uuid NOT NULL,
	"items" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"streets" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"moved" boolean DEFAULT false NOT NULL,
	"before" jsonb,
	"before_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"saved_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "saves" ADD CONSTRAINT "saves_player_id_players_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."players"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
CREATE INDEX "saves_v" ON "saves" USING btree ("v");