CREATE TABLE "likes" (
	"update_id" text NOT NULL,
	"player_id" uuid NOT NULL,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "likes_update_id_player_id_pk" PRIMARY KEY("update_id","player_id")
);
--> statement-breakpoint
ALTER TABLE "likes" ADD CONSTRAINT "likes_update_id_updates_id_fk" FOREIGN KEY ("update_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "likes" ADD CONSTRAINT "likes_player_id_players_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."players"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "likes_player" ON "likes" USING btree ("player_id");