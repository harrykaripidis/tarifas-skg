ALTER TABLE "events" ADD COLUMN "place" text;--> statement-breakpoint
-- The taxi ranks from their first evening on, out of the notes that are there: as found() in lib/events.ts does it from now on. The notes come from pages, so nothing in them may stop this
INSERT INTO "events" ("visit", "t", "what", "how", "secs", "at", "place")
SELECT l."visit", least(greatest((n ->> 0)::numeric, 0), 1000000)::real, 'stand', e."how",
	CASE WHEN e."how" = 'got' AND jsonb_typeof(n #> '{2,queue}') = 'number' THEN round(least(greatest((n #>> '{2,queue}')::numeric, 0), 3600))::integer END, l."created_at", n #>> '{2,at}'
FROM "logs" l, jsonb_array_elements(l."items") n, LATERAL (VALUES
	('stand', CASE WHEN n #> '{2,there}' > '0' THEN 'found' ELSE 'came' END),
	('board', 'got'),
	('rank', 'left')
) e("note", "how")
WHERE l."created_at" > '2026-12-26 15:00+00' AND n ->> 1 = e."note" AND n #>> '{2,at}' ~ '^-?[0-9]{1,5} -?[0-9]{1,5}$'
ON CONFLICT DO NOTHING;
