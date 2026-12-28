CREATE TABLE "held" (
	"id" text PRIMARY KEY NOT NULL,
	"city" text DEFAULT 'athens' NOT NULL,
	"since" timestamp with time zone NOT NULL,
	"till" timestamp with time zone NOT NULL,
	"why" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "held_lines" (
	"held_id" text NOT NULL,
	"talk_id" uuid NOT NULL,
	"player_id" uuid,
	"licence" integer,
	"at" timestamp with time zone NOT NULL,
	"secs" real NOT NULL,
	"text" text NOT NULL,
	"strike" text,
	"sound" "bytea",
	CONSTRAINT "held_lines_held_id_talk_id_pk" PRIMARY KEY("held_id","talk_id")
);
--> statement-breakpoint
CREATE TABLE "tapes" (
	"talk_id" uuid PRIMARY KEY NOT NULL,
	"at" timestamp with time zone NOT NULL,
	"agreed" smallint NOT NULL,
	"sound" "bytea" NOT NULL
);
--> statement-breakpoint
ALTER TABLE "held_lines" ADD CONSTRAINT "held_lines_held_id_held_id_fk" FOREIGN KEY ("held_id") REFERENCES "public"."held"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tapes" ADD CONSTRAINT "tapes_talk_id_talks_id_fk" FOREIGN KEY ("talk_id") REFERENCES "public"."talks"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "tapes_at" ON "tapes" USING btree ("at");--> statement-breakpoint
ALTER TABLE "tapes" ALTER COLUMN "sound" SET STORAGE EXTERNAL;--> statement-breakpoint
ALTER TABLE "held_lines" ALTER COLUMN "sound" SET STORAGE EXTERNAL;