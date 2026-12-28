CREATE TABLE "trials" (
	"name" text NOT NULL,
	"player_id" uuid NOT NULL,
	"arm" text NOT NULL,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "trials_name_player_id_pk" PRIMARY KEY("name","player_id")
);
--> statement-breakpoint
CREATE INDEX "trials_at" ON "trials" USING btree ("name","at");--> statement-breakpoint
CREATE INDEX "trials_player" ON "trials" USING btree ("player_id");
