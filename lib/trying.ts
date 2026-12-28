// A link with which the owner sees the first ride of somebody new for themselves, as often as they like (the owner's word of 28 December 2026): always with the passenger who says how things are done (lib/tutorial.ts), whichever half they would be in. It is in /admin/players/first, and get_first_time has it for Claude.
// The page plays alone and keeps everything to itself (src/trying.js): no shift is written down, nobody is drawn, and what their own browser knows of them stays as it is. Only the talk comes here. It is under no player, is not kept, and has a daily number of its own, so a link that gets about costs little.
import { lock } from './admin';
import { seal, signed } from './guard';
import { SITE } from './site';

const DAYS = 7;
/** How many answers there are in a day, for all who try it together. */
export const TRIES = 200;
const lid = () => lock('try'); // with a new password for the panel the old links are over
/** Good for a week, for whoever has it. */
export const tryLink = (now = Date.now()) => `${SITE}/?try=${seal(String(now + DAYS * 86400e3), lid())}`;
/** What the page sends with every word: the pass from the link, and the number that it gave itself when it was opened. Undefined: it is a page like any other. Null: the link is over, or was never ours. */
export function trying(headers: Headers, now = Date.now()): { id: string } | null | undefined {
  const said = headers.get('x-try');
  if (said === null) return undefined;
  const [, pass, id] = /^(.{10,120})~([\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})$/.exec(said) || [], until = signed(pass, lid());
  return id && until && +until > now ? { id } : null;
}
