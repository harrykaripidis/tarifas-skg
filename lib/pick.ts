// The passes in the queue as a choice with one button under it, in place of three buttons (src/ui/pick.js): a trial (lib/trials.ts) since the owner's word of 28 December 2026, with a switch in change_settings (lib/mcp.ts).
import { current } from './settings';
import { type Arm, apart, enrol, says, till } from './trials';

/** Somebody without a pass stands in the queue and is about to see what one costs: whether as a choice. Null: they are in neither half. */
export async function picks(player: string): Promise<Arm | null> {
  const { pick } = await current();
  return pick === 'trial' ? enrol('pick', player, 100) : pick === 'all' ? 'on' : null;
}

/** How it goes: what each half has bought since, in the queue or anywhere else, and what that says. */
export async function picked() {
  const { on, off } = await till('pick'), part = (h: typeof on) => ({ n: h.buyers, of: h.people });
  return { on, off, apart: apart(part(on), part(off)), says: says('pick', part(on), part(off)) };
}
