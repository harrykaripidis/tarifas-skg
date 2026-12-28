CREATE TABLE "takes" (
	"id" text PRIMARY KEY NOT NULL,
	"sound" "bytea" NOT NULL,
	"used_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "takes_used" ON "takes" USING btree ("used_at");
