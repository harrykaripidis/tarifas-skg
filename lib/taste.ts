// The first passenger of somebody new answers them without a pass. To talk to them is the best of the game, and until 28 December 2026 whoever tried it on their very first ride, as three in ten did, got a price. The owner's word of that day, as a trial for half of them: `taste` in src/game/talk.js draws who.
import { sql } from 'drizzle-orm';
import { rows } from './db';
import { TASTE, today } from './guard';
import { current } from './settings';

const NEW = 24; // hours after they came for the first time. What is counted for a player is dropped after two days (sweep in lib/guard.ts), and by then nobody asks for it

/** Whether a passenger has paid them, or they came for the first time more than a day ago: then they are not new any more. */
export const old = (player: string | null) => sql`(exists (select from rides where player_id = ${player}::uuid and outcome = 'paid') or exists (select from players where id = ${player}::uuid and created_at < now() - ${NEW}::int * interval '1 hour'))`;

/** For somebody without a pass who is new, until a passenger has paid them: how many answers they still get for nothing, and how many there are in a day for all together. Null for everybody else, and while an admin has it switched off. player: null has never been here. */
export async function taste(player: string | null): Promise<{ left: number; most: number } | null> {
  const most = (await current()).tastes;
  if (!most) return null;
  const [r] = await rows<{ all: number; had: number; old: boolean }>(sql`
    select coalesce((select n from usage where day = ${today} and key = 'all:taste-turn'), 0) as all,
      (select coalesce(sum(n), 0)::int from usage where day >= ${today} - 1 and key = ${`player:${player}:taste-turn`}) as had,
      ${old(player)} as old`);
  return r.old ? null : { left: Math.max(0, Math.min(TASTE.turn[0] - r.had, most - r.all)), most };
}
