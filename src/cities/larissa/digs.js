// The dig of the first ancient theatre, whose floor lies metres below Βενιζέλου: one of the `sites` in ground.js. It cuts the ground out; the rows of marble, the grass and what stops a car are in tools/cities/larissa-landmarks.mjs.
import { CHUNK, X0, Z0 } from '../../../tools/geo.mjs';
import { bound, lay, meets } from '../../world/grounds.js';
import { PIT, THEATRE } from './digs-plan.js';

const FROM = ['forest', 'grass', 'ped', 'ground'], Q = 1 / 50;
export const DIGS = { theatre: { deep: { pit: PIT }, rim: THEATRE, floors: [['pit', ...THEATRE.flat()]] } }; // one piece will do, as this edge is convex

const within = (ring, x, z) => ring.reduce((odd, a, i) => { const b = ring[(i + 1) % ring.length]; return a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0] ? !odd : odd; }, false);

export function tend(c, i, j) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
  for (const { deep, rim, floors } of Object.values(DIGS)) {
    if (!meets(bound(rim.flat()), ox, oz)) continue;
    c.sunk = deep;
    for (const [name, ...poly] of floors) lay(c, ox, oz, name, FROM, poly);
    for (const l of ['trees', 'stuff', 'lamps']) { // four numbers each, the place first
      const T = c.s[l];
      if (T) c.s[l] = T.filter((_, k) => { const n = k - (k % 4); return !within(rim, ox + T[n] * Q, oz + T[n + 1] * Q); });
    }
  }
}
export const walls = () => [];
export const build = () => ({ glows: [], spots: [] });
