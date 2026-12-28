// What a driver would call one shift. Each time the page loads, a new row begins in `sessions`: also after a new version, another level of the picture (`restart` in src/level.js), or a phone that has closed the page.
// Whoever is back at the wheel within a few minutes goes on with the same shift, and here the rows are put together. read_log and what is known about one player have them one by one, as they are.
import { sql, type SQL } from 'drizzle-orm';

export const PAUSE = 7; // minutes between two of them. Whoever stays away for longer than that begins another one

/** The rows of `sessions` under `where`, each with the first one of its shift. A row that goes on from one outside of them begins a shift of its own. */
export const parts = (where: SQL) => sql`
  select id, player_id, started_at, seconds, touch, first_value(id) over (partition by player_id, nth order by started_at, id) as shift
  from (select *, count(*) filter (where away is null or away > interval '${sql.raw(String(PAUSE))} minutes') over (partition by player_id order by started_at, id) as nth
        from (select id, player_id, started_at, seconds, touch, started_at - max(seen_at) over (partition by player_id order by started_at, id rows between unbounded preceding and 1 preceding) as away from sessions where ${where}) a) b`;

/** The shifts themselves. seconds: driven in all of its parts. touch: how it began. */
export const shifts = (where: SQL) => sql`
  select shift as id, player_id, min(started_at) as started_at, sum(seconds)::int as seconds, (array_agg(touch order by started_at, id))[1] as touch from (${parts(where)}) p group by shift, player_id`;
