-- What passengers kept back so far and what each coffee cost, out of the notes that are there: as found() in lib/events.ts does it from now on. Read before `events` is touched, so that nobody has to wait for that table meanwhile
CREATE TEMPORARY TABLE "told" AS
SELECT l."visit", least(greatest((n ->> 0)::numeric, 0), 1000000)::real AS "t", e."what", e."how", least((n #>> ARRAY['2', e."field"])::numeric, 100)::real AS "euros", min(l."created_at") AS "at"
FROM "logs" l, jsonb_array_elements(l."items") n, LATERAL (VALUES
	('paid', 'cut', 'cut', 'asked'),
	('paid', 'bumps', 'cut', 'crash'),
	('paid', 'half', 'cut', 'arrow'),
	('paid', 'swap', 'cut', 'swap'),
	('seller', 'euros', 'seller', 'coffee')
) e("note", "field", "what", "how")
WHERE n ->> 1 = e."note" AND jsonb_typeof(n -> 0) = 'number' AND jsonb_typeof(n #> ARRAY['2', e."field"]) = 'number' AND n #> ARRAY['2', e."field"] > '0'
	AND (e."what" = 'seller' OR jsonb_typeof(n #> '{2,fare}') = 'number')
GROUP BY 1, 2, 3, 4, 5;
--> statement-breakpoint
ALTER TABLE "events" ADD COLUMN "euros" real;
--> statement-breakpoint
UPDATE "events" e SET "euros" = p."euros" FROM (VALUES
	('kalanta', 'coin', 1), ('washer', 'paid', 1), ('gps', 'yes', 90), ('repair', 'brakes', 40), ('repair', 'tyres', 60),
	('seller', 'tree', 3), ('seller', 'magnet', 5), ('seller', 'dog', 10), ('seller', 'fringe', 12), ('seller', 'leopard', 15), ('seller', 'lights', 20), ('seller', 'doily', 30),
	('seller', 'nuts', 2), ('seller', 'souvlaki', 4), ('seller', 'coffee', 5), ('seller', 'cigar', 8)
) p("what", "how", "euros") WHERE e."what" = p."what" AND e."how" = p."how";
--> statement-breakpoint
UPDATE "events" e SET "euros" = t."euros" FROM "told" t WHERE t."what" = 'seller' AND e."what" = t."what" AND e."how" = t."how" AND e."visit" = t."visit" AND e."t" = t."t";
--> statement-breakpoint
INSERT INTO "events" ("visit", "t", "what", "how", "euros", "at") SELECT "visit", "t", "what", "how", "euros", "at" FROM "told" WHERE "what" = 'cut' ON CONFLICT DO NOTHING;
--> statement-breakpoint
DISCARD TEMP;
