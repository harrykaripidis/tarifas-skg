// What we know of a driver's time at the wheel, for «Η καριέρα σας» in the menu (src/ui/career.js). The rest of that page is in their browser anyway: the rides, the rank, whom they have met, what is in the cab.
import { sql } from 'drizzle-orm';
import { z } from 'zod';
import { rows } from './db';

/** done: how many rides their game counts. deeds: they want to know what they have done on the road as well, which they ask once (src/game/deeds.js). */
export const Career = z.object({ done: z.number().int().min(0).max(1e6), deeds: z.boolean().default(false) });
type Best = { euros: number; to: string };
/** earned: euros that rides brought, tips of these, and what stories brought. best: the dearest ride. far: the longest. often: where they went most, and how many times. tale: the title of their best story, which an insult is not. did: by «kind how», as in lib/events.ts. top: they are among the 5 % with the most hours. */
export type Is = { km: number; earned: number; tips: number; stories: number; best: Best | null; far: { km: number; to: string } | null; often: { to: string; n: number } | null; tale: string | null; did?: Record<string, number>; top: boolean };

const FEW = 100, FRESH = 600_000; // players, fewer of whom have no top, and milliseconds
export const TOP = 0.05;
let line: { at: number; is: Promise<number> } | null = null;
/** For how many seconds one has to have driven to be among the first 5 %, of all who have ever driven. It hardly changes, and is counted every ten minutes. */
async function first() {
  if (!line || Date.now() - line.at > FRESH) {
    const now = (line = { at: Date.now(), is: rows<{ n: number; secs: number | null }>(sql`
      select count(*)::int as n, (percentile_disc(${1 - TOP}::float8) within group (order by secs))::float8 as secs from (select sum(seconds) as secs from sessions group by player_id having sum(seconds) > 0) p`).then(([r]) => (r.n < FEW ? Infinity : r.secs!)) });
    now.is.catch(() => line === now && (line = null));
  }
  return line.is;
}
export const again = () => void (line = null); // for tests

/** Of the game that they are in now. Our books go on when somebody begins a new one, and nobody wrote down when that was: but their game knows how many rides it has. So it began after the ride before the last so many, in a shift of its own. */
export async function career(player: string, { done, deeds }: z.infer<typeof Career>): Promise<Is> {
  const game = sql`
    r as (select session_id, destination as "to", coalesce(km, 0) as km, greatest(coalesce(fare, 0) + coalesce(tip, 0) + coalesce(story, 0) - coalesce(cut, 0), 0) as euros, coalesce(tip, 0) as tip, coalesce(story, 0) as story, score, case when mean then '' else title end as title, row_number() over (order by started_at desc, id) as back
      from rides where player_id = ${player} and outcome = 'paid'),
    s as (select seconds, km, visit from sessions where player_id = ${player} and started_at > coalesce((select o.started_at from r join sessions o on o.id = r.session_id where r.back = ${done}::int + 1), '-infinity'))`;
  const mine = sql`from r where back <= ${done}::int`;
  const [[all], [ever], from, did] = await Promise.all([
    rows<Omit<Is, 'did' | 'top'>>(sql`with ${game}
      select (select coalesce(sum(km), 0)::float8 from s) as km, (select coalesce(sum(euros), 0)::float8 ${mine}) as earned, (select coalesce(sum(tip), 0)::float8 ${mine}) as tips, (select coalesce(sum(story), 0)::float8 ${mine}) as stories,
        (select jsonb_build_object('euros', euros, 'to', "to") ${mine} and euros > 0 order by euros desc, back limit 1) as best, (select jsonb_build_object('km', km, 'to', "to") ${mine} and km > 0 order by km desc, back limit 1) as far,
        (select jsonb_build_object('to', "to", 'n', count(*)) ${mine} and "to" <> '' group by "to" having count(*) > 1 order by count(*) desc, min(back) limit 1) as often, (select title ${mine} and title <> '' and score > 0 order by score desc, back limit 1) as tale`),
    rows<{ secs: number }>(sql`select coalesce(sum(seconds), 0)::float8 as secs from sessions where player_id = ${player}`),
    first(),
    deeds ? rows<{ id: string; n: number }>(sql`with ${game} select what || ' ' || how as id, count(*)::int as n from events where visit in (select visit from s) and what not in ('cut', 'host') group by 1`) : null,
  ]);
  return { ...all, ...(did && { did: Object.fromEntries(did.map(({ id, n }) => [id, n])) }), top: ever.secs >= from };
}
