CREATE TABLE "invited" (
	"player_id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	"how" text NOT NULL,
	"device" text,
	"counted_at" timestamp with time zone,
	"refused" text
);
--> statement-breakpoint
CREATE TABLE "invites" (
	"code" text PRIMARY KEY NOT NULL,
	"player_id" uuid NOT NULL,
	"key" text NOT NULL,
	"device" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"opened" integer DEFAULT 0 NOT NULL,
	"pass_id" text,
	"told_at" timestamp with time zone,
	CONSTRAINT "invites_player_id_unique" UNIQUE("player_id"),
	CONSTRAINT "invites_key_unique" UNIQUE("key"),
	CONSTRAINT "invites_pass_id_unique" UNIQUE("pass_id")
);
--> statement-breakpoint
ALTER TABLE "invited" ADD CONSTRAINT "invited_code_invites_code_fk" FOREIGN KEY ("code") REFERENCES "public"."invites"("code") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "invited_code" ON "invited" USING btree ("code");