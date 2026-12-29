// What is for sale: the plain pass, for as long as one chooses, and the finer one (src/game/fine.js). Prices and hours stand in these two places and nowhere else. How much talking a pass is good for is the same for all of them: PAYING in lib/guard.ts.
import * as FINE from '../src/game/fine.js';

export type Pass = { hours: number; cents: number; fine?: boolean; was?: number }; // was: the price for everybody else
export const PLAIN: readonly Pass[] = [{ hours: 168, cents: 690 }, { hours: 720, cents: 1490 }]; // the owner's choice, like the other prices. What is left of one after VAT and Stripe says kept() in lib/money.ts
export const DEAR: Pass = { hours: FINE.HOURS, cents: FINE.CENTS, fine: true };
/** The month for less, once, for whoever has driven for so many seconds and has no pass (soon() in lib/pay.ts). That it is two hours they read on a receipt (src/ui/hud.js). */
export const DEAL: Pass = { ...PLAIN[1], cents: 1190, was: PLAIN[1].cents }, DRIVEN = 2 * 3600;
/** That one at every price it has had: whoever took it at one of them has had it, so none may be taken out. Only pages that were opened before GONE still get the earlier ones. */
export const DEALS: readonly Pass[] = [DEAL, { ...DEAL, cents: 690, was: 890 }, { ...DEAL, cents: 550, was: 690 }, { ...DEAL, cents: 450, was: 550 }, { ...DEAL, cents: 350, was: 430 }];
/** Twice it took the price that the month had had for everybody. Until then whoever paid that has not had this one. */
const ROSE: Record<number, number> = { 550: Date.parse('2026-12-27T08:00:00+02:00'), 690: Date.parse('2026-12-28T10:10:00+02:00') };
/** From when on that price for a month was the one for less. */
export const since = (cents: number) => ROSE[cents] || 0;
/** What there is for them: that one, and of the others what costs less still. */
export const REDUCED: readonly Pass[] = [...PLAIN.filter((p) => p.cents < DEAL.cents), DEAL];

/** What was for sale until the night after 28 December 2026, until that morning, until the one before, and until the evening before that, only for pages that were opened by then and still show it. */
const LAST: readonly Pass[] = [{ hours: 168, cents: 490 }, { hours: 720, cents: 890 }, { ...DEAR, cents: 990 }, { hours: 168, cents: 390 }, { hours: 720, cents: 690 }, { hours: 720, cents: 550 }, { ...DEAR, cents: 790 }, { hours: 168, cents: 290 }, { hours: 720, cents: 430 }, { ...DEAR, cents: 690 }];
/** The same from before there was a week and a month. Until noon of 25 December 2026, with the short one as it was until the day before, then until that evening, and then until those. */
const BEFORE: readonly Pass[] = [{ hours: 4, cents: 120 }, { hours: 48, cents: 270 }, { hours: 8, cents: 120 }, { hours: 4, cents: 180 }, { hours: 48, cents: 350 }, { hours: 4, cents: 190 }, { hours: 48, cents: 320 }];
const GONE = Date.parse('2026-12-31T00:00:00+02:00'); // from then on nobody gets them any more, and they can be taken out here
/** The finer one as it was until the early morning of 26 December 2026. A page that was opened before then says no price for it, and showed this one. */
const WAS: Pass = { ...DEAR, cents: 550 };

export type Asked = { fine?: boolean; hours?: number; cents?: number };
/** What a page asked for, or null if that is not for sale. It says what it shows, hours and price. One from before noon of 25 December 2026 says no price, and one from before one could choose no hours either: that showed the price of the longer one. For the finer one a page says the price since 26 December 2026. */
export function wanted({ fine = false, hours, cents }: Asked, now = Date.now()): Pass | null {
  const open = now < GONE;
  if (cents === undefined) return fine ? (open ? WAS : DEAR) : (open && BEFORE.find((p) => p.hours === (hours ?? 48))) || null;
  return [...PLAIN, DEAR, ...(open ? [...LAST, ...BEFORE] : [])].find((p) => !!p.fine === fine && (fine || p.hours === hours) && p.cents === cents) || null;
}
/** The one for less, as the page shows it, if that is what it asked for. Not everybody gets it. */
export const reduced = ({ fine, hours, cents }: Asked, now = Date.now()) => (!fine && (now < GONE ? DEALS : [DEAL]).find((p) => p.hours === hours && p.cents === cents)) || null;

/** Payments that were begun before one could choose say nothing about the hours: they were for a day, or two with the finer cab. */
export const OLD = { plain: 24, fine: 48 };
