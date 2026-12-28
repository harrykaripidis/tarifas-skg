// The leaderboard: of those who are at the wheel in this city right now, the ten who have taken the most money since six in the morning, and the ten with the most stars. Of a driver only the number of the taxi goes out.
// What a ride has brought is said by the page it was driven on, and anybody can write themselves another page. When a ride began and when it ended we know from our own clock: nobody has taken more than a very good driver could have in that time.
const MINUTE = 60_000;
export const TEN = 10;
export const LAST = 30; // rides whose stars count, as on the page (`rating` in src/game/fares.js)
export const SURE = 5; // rides, and with fewer nobody has a place among the stars: one good ride would be the best driver of the city
const SHORT = 15_000; // milliseconds: nobody has driven anybody anywhere in less
const PURSE = 45, PACE = 2.5; // euros: at once, and more with every minute. On 26 Dec 2026 the best of 294 rides brought 29.70, and the best driver 1.60 a minute
const MORE = 0.3; // stars that a page may have on top of what the books say: the thanks of colleagues are not in there

/** A ride that was paid. from, to: when, by our clock. sum: all of it, in euros. today: it has ended since six in the morning. */
export type Ride = { from: number; to: number; sum: number; stars: number; today: boolean };
/** What a page says of its own stars: of how many rides, 30 at most, and what they come to. It knows more than the books: who was put out on the way, and what colleagues have given. */
export type Says = { n: number; mean: number };
/** One of the two lists. of: how many are on it, with those below the ten. me: the place and the value of whoever this goes to, if they are on it. */
export type Board = { list: [licence: number, value: number][]; of: number; me?: [place: number, value: number] };
export type Entry = { licence: number; value: number; rides: number };

const cents = (n: number) => Math.round(n * 100) / 100, real = (r: Ride) => r.to - r.from >= SHORT;

/** What somebody has taken today, in euros. rides: theirs, the first one first. */
export function taken(rides: Ride[]) {
  let sum = 0, purse = PURSE, last = 0;
  for (const r of rides) {
    if (!r.today || !real(r)) continue;
    if (last) purse = Math.min(PURSE, purse + ((r.to - last) / MINUTE) * PACE);
    const counts = Math.max(0, Math.min(r.sum, purse));
    (sum += counts), (purse -= counts), (last = r.to);
  }
  return cents(sum);
}
/** Their stars, or null while there are too few rides. */
export function stars(rides: Ride[], says?: Says | null) {
  const all = rides.filter(real).slice(-LAST), n = Math.min(all.length, says?.n ?? LAST);
  if (n < SURE) return null;
  const mean = all.slice(-n).reduce((a, r) => a + r.stars, 0) / n;
  return cents(Math.min(5, says ? Math.min(says.mean, mean + MORE) : mean));
}
/** The best first, and of two who have the same the one with more rides. Says what each of them gets to see. */
export function board(all: Entry[]) {
  const by = [...all].sort((a, b) => b.value - a.value || b.rides - a.rides || a.licence - b.licence), place = new Map(by.map((e, i) => [e.licence, i])), list = by.slice(0, TEN).map((e): [number, number] => [e.licence, e.value]);
  return (licence: number): Board => {
    const i = place.get(licence);
    return { list, of: by.length, ...(i !== undefined && { me: [i + 1, by[i].value] }) };
  };
}
/** What a page has said, if it can be. */
export const says = (n: unknown, mean: unknown): Says | null => (Number.isInteger(n) && (n as number) >= 0 && (n as number) <= LAST && Number.isFinite(mean) && (mean as number) >= 0 && (mean as number) <= 5 ? { n: n as number, mean: mean as number } : null);
