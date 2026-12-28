// Which way each lane before a junction leads, where somebody has looked at the real one, and lights that have a direction. ROADS.lanes says where (tools/lanes.mjs), for everybody: the cars, the arrows on the road, the lights.
// A city may leave it out: then every lane is what flow.js makes of it.
import { ROADS } from '#here';

export const LEFT = 1, AHEAD = 2, RIGHT = 4; // as in the arrows on the road, see src/world/avenues.js
export const BUSES = 8; // with those: only buses may go there, so nobody else takes that lane
export const SHORT = 26; // metres: a shorter street between two junctions belongs to them, as between the two sides of an avenue
export const OWN = 3; // from this number on a light is not one of the usual two of its junction, or one for people only, but one of ROADS.greens

/** All ways out of a junction for whoever comes to the end of a street: { way: LEFT, AHEAD, RIGHT or 0 for back, on: the streets up to there, as in `out` of a node }. s: metres along it from where on one waits. */
export function exits(nav, e, dir, s = e.len) {
  const [, , dx, dz] = nav.at(e, s, dir), found = [], first = dir > 0 ? e.b : e.a, { cl } = nav.nodes[first];
  const within = (o) => o.e.len < SHORT && nav.nodes[o.to].deg > 2 && (!cl || nav.nodes[o.to].cl === cl); // lights belong together, and what comes after them is another junction
  const go = (node, from, on, seen) => {
    if (seen.includes(node) || seen.length > 6) return;
    for (const o of nav.nodes[node].out) {
      if (o.e === from || o.e.cls > 5) continue;
      const way = [...on, o];
      if (within(o)) { go(o.to, o.e, way, [...seen, node]); continue; }
      const [, , x, z] = nav.at(o.e, Math.min(o.e.len / 2, 12), o.dir), a = (Math.atan2(dx * z - dz * x, dx * x + dz * z) * 180) / Math.PI;
      found.push({ way: Math.abs(a) <= 45 ? AHEAD : Math.abs(a) >= 150 ? 0 : a > 0 ? RIGHT : LEFT, on: way });
    }
  };
  go(first, e, [], []);
  return found;
}

const known = new Map(), greens = ROADS.greens || [], plans = new Map(ROADS.plans), feet = new Map(), key = (i, back) => (back ? -1 - i : i);
for (const [i, back, ways, , lights] of ROADS.lanes || []) known.set(key(i, back), { ways: [...ways].map((w) => parseInt(w, 16)), lights });
for (const [i, back, lights] of ROADS.walks || []) feet.set(key(i, back), lights);
/** What is known of the lanes of a street: { ways: for each lane, from the left, LEFT + AHEAD + RIGHT, or 0 for a lane of which nobody knows, lights: which of ROADS.greens each of them has, if they have not all the usual one }, or undefined. */
export const lanesOf = (e, dir) => (e.real ? known.get(key(e.i, dir < 0)) : undefined);
/** Which light stands for one of the usual two, at a junction that has more than those. */
export const lightOf = (cl, ph) => (ph < 2 && plans.get(cl)?.[ph]) || ph;
/** The lights that have to be red before somebody walks over the end of a street there, or undefined. */
export const walkOf = (e, dir) => (e.real ? feet.get(key(e.i, dir < 0)) : undefined);
/** Seconds of its whole round, and when it is green: from and to. */
export const greenOf = (light) => greens[light - OWN];
/** A light and its junction as one number, and back. */
export const lightKey = (cl, light) => cl * 1024 + light;
export const ofKey = (key) => [Math.floor(key / 1024), key % 1024];
