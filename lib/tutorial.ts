// The first passenger of somebody new, who says how things are done (the owner's word of 28 December 2026): that the arrow shows the way, that they are an AI and answer, that the others answer only with a pass, and that there is more to find. What they say and when is src/game/host.js, what they know lib/talk/roles.ts.
// It is a trial (lib/trials.ts), with a switch, a share and a daily number of answers in /admin/players/first. Whoever has this passenger is answered out of those, and not out of what the trial `taste` gives (lib/taste.ts), so neither of the two blurs the other.
import { sql } from 'drizzle-orm';
import { rows } from './db';
import { everywhere } from './city';
import { HOSTED, closed, today } from './guard';
import { current } from './settings';
import { old, taste } from './taste';
import { type Arm, BEFORE, FIRST, type Trial, arm, enrol } from './trials';

/** The half they are in, if they are: of the trial of now, or of one before it, for whoever was drawn just before it ended. */
async function half(player: string): Promise<Arm | null> {
  for (const name of [FIRST, ...BEFORE] as Trial[]) {
    const is = await arm(name, player);
    if (is) return is;
  }
  return null;
}

/** As a shift begins: whether their first passenger is that one. Null: they are neither in the one half nor in the other. Nobody is drawn on a day without answers, or while an account of ours is empty: what would be tried then is another passenger than this. fresh: the page says that no passenger has paid them. */
export async function hosted(player: string, fresh: boolean | undefined): Promise<Arm | null> {
  const { tutorial, tutorialShare, tutorialAnswers } = await current();
  if (tutorial === 'off' || !fresh) return null;
  const [r] = await rows<{ old: boolean; had: number }>(sql`select ${old(player)} as old, coalesce((select n from usage where day = ${today} and key = 'all:tutorial-turn'), 0) as had`);
  if (r.old) return null;
  const was = tutorial === 'trial' ? await half(player) : null; // whoever closed the page and came back is still who they were
  if (was) return was;
  if (r.had >= tutorialAnswers || (await closed(null)) === 'dry') return null;
  return tutorial === 'all' ? 'on' : enrol(FIRST, player, tutorialShare);
}

/** How many drive at this moment, in all cities. 0: the cities do not say. Nobody waits long for it: the passenger can do without a number. */
export async function driving(): Promise<number> {
  const late = new Promise<null>((ok) => void setTimeout(ok, 800, null).unref()), all = await Promise.race([everywhere(), late]).catch(() => null);
  return (all || []).reduce((n, { now }) => n + now.drivers.length, 0);
}
/** Why somebody without a pass is answered: how many answers they still get, how many there are in a day for all, and from which of the two passengers, the one here or one like any other (lib/taste.ts). Null: they are not new, or there is nothing for them. */
export async function free(player: string | null): Promise<{ left: number; most: number; as: 'taste' | 'tutorial' } | null> {
  const { tutorial, tutorialAnswers: most } = await current();
  if (player && (tutorial === 'all' || (tutorial === 'trial' && (await half(player)) === 'on'))) {
    const [r] = await rows<{ all: number; had: number; old: boolean }>(sql`
      select coalesce((select n from usage where day = ${today} and key = 'all:tutorial-turn'), 0) as all,
        (select coalesce(sum(n), 0)::int from usage where day >= ${today} - 1 and key = ${`player:${player}:tutorial-turn`}) as had, ${old(player)} as old`);
    if (r.old) return null;
    if (tutorial === 'trial' || r.had || r.all < most) return { left: Math.max(0, Math.min(HOSTED.turn[0] - r.had, most - r.all)), most, as: 'tutorial' };
    // for everybody, but the day has no more of it: whoever comes now has a passenger like any other, and with them what that one gives
  }
  const some = await taste(player);
  return some && { ...some, as: 'taste' };
}
