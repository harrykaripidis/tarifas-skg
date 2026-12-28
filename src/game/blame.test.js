// Whose fault it is when two players meet, on the real streets of Athens.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { blame } from './blame.js';
import { lightState, Nav } from './nav.js';

const read = (f) => JSON.parse(readFileSync(new URL(`../../public/map/${f}.json`, import.meta.url), 'utf8')), nav = new Nav().read(read('graph'), read('places'));
const NOW = 1_800_000_000_000, LONG = 4.6;
const straight = (e, k = 0.999) => { const [, , ax, az] = nav.at(e, 0), [, , bx, bz] = nav.at(e, e.len); return ax * bx + az * bz > k && e.pts.every((_, i) => !i || nav.at(e, e.cum[i] - 0.01)[2] * ax + nav.at(e, e.cum[i] - 0.01)[3] * az > k); };
const flat = (e) => !e.up && e.contra === null && !nav.decks.near(...nav.at(e, e.len / 2)) && !nav.shut.off(e);
const avenue = nav.edges.find((e) => e.one && e.cls <= 2 && e.fwd.length > 1 && e.len > 110 && straight(e) && flat(e) && !e.stop?.[1]), both = nav.edges.find((e) => !e.one && e.cls === 3 && e.len > 90 && straight(e) && flat(e) && !e.stop);

/** A trail of three seconds: where(t) says how far along a street and how far to the right of its middle, t seconds before the crash, up to 0. dir: which way it goes, back: in reverse. */
function trail(e, where, { dir = 1, back = false, now = NOW } = {}) {
  const at = (t) => { const [s, o] = where(t), [x, z, dx, dz] = nav.at(e, s, dir); return { x: x - dz * o, z: z + dx * o }; };
  return Array.from({ length: 31 }, (_, k) => {
    const t = (k - 30) / 10, p = at(t), q = at(t - 0.05), dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz), [, , ux, uz] = nav.at(e, where(t)[0], dir), h = d > 0.01 ? Math.atan2(dz, dx) : Math.atan2(uz, ux);
    return { t: now + t * 1000, ...p, h: back ? h + Math.PI : h, v: (d / 0.05) * (back ? -1 : 1) };
  });
}
/** What it says, also when the other page is the one that tells of it. */
function says(a, b) {
  const one = blame(nav, a, b), other = blame(nav, b, a);
  assert.deepEqual([other.share, other.why], [1 - one.share, one.why], 'both pages hear the same');
  return [one.share, one.why];
}
const lane = (s, v, o) => (t) => [s + v * t, o];
/** From one line to another in so many seconds, the last ones before the crash. */
const over = (s, v, from, to, secs) => (t) => [s + v * t, to + (from - to) * Math.min(1, Math.max(0, -t / secs))];

test('there are streets to try it on', () => assert.ok(avenue && both));
test('whoever runs into the back of another pays, also of one who brakes', () => {
  const [o] = avenue.fwd;
  assert.deepEqual(says(trail(avenue, lane(60, 14, o)), trail(avenue, lane(60 + LONG, 8, o))), [1, 'behind']);
  assert.deepEqual(says(trail(avenue, lane(60, 14, o)), trail(avenue, (t) => [60 + LONG + 3 * t - 4 * t * t, o])), [1, 'behind']);
});
test('whoever stands still pays nothing, unless they have just pulled in front of the other', () => {
  const [o, next] = avenue.fwd, us = trail(avenue, lane(60, 12, o));
  assert.deepEqual(says(us, trail(avenue, lane(60 + LONG, 0, o))), [1, 'stood']);
  const stops = (t) => [60 + LONG + (t < -0.3 ? 14 * (t + 0.3) : 0), t < -0.8 ? next + (o - next) * Math.max(0, (t + 1.8) / 1) : o];
  assert.deepEqual(says(us, trail(avenue, stops)), [0, 'cut']);
});
test('whoever cuts in pays, and not the one behind, but not for having done it long ago', () => {
  const [o, next] = avenue.fwd, us = trail(avenue, lane(60, 14, o));
  assert.deepEqual(says(us, trail(avenue, over(60 + LONG, 10, next, o, 1))), [0, 'cut']);
  assert.deepEqual(says(trail(avenue, over(60, 14, next, o, 1)), trail(avenue, lane(60 + LONG, 8, o))), [1, 'cut']); // from behind, into the back of somebody in the next lane
  assert.deepEqual(says(us, trail(avenue, (t) => [60 + LONG + 10 * t, t < -2.7 ? next : o])), [1, 'behind']);
});
test('side by side it is the one who comes over, and both if both do', () => {
  const [o, next] = avenue.fwd, mid = (o + next) / 2, keeps = trail(avenue, lane(60, 12, o));
  assert.deepEqual(says(keeps, trail(avenue, over(61, 12, o + 2.9, o + 1.8, 1)))[0], 0);
  assert.deepEqual(says(trail(avenue, over(60, 12, mid - 1.6, mid - 0.9, 1)), trail(avenue, over(61, 12, mid + 1.6, mid + 0.9, 1))), [0.5, 'both']);
});
test('head on it is whoever is on the wrong side, however hard the other one drives', () => {
  const us = trail(both, lane(45, 16, 1.6)), wrong = trail(both, lane(both.len - 45 - LONG, 5, -1.6), { dir: -1 });
  assert.deepEqual(says(us, wrong), [0, 'wrong']);
  assert.deepEqual(says(trail(avenue, lane(60, 16, avenue.fwd[0])), trail(avenue, lane(avenue.len - 60 - LONG, 9, -avenue.fwd[0]), { dir: -1 })), [0, 'wrong']);
});
test('whoever backs into somebody who comes along pays', () => {
  const [o] = avenue.fwd;
  assert.deepEqual(says(trail(avenue, lane(60, 6, o)), trail(avenue, lane(avenue.len - 60 - LONG, 3, -o), { dir: -1, back: true })), [0, 'back']);
});

/** Two streets that go straight on over a junction, one across the other: [the way in, its direction, the way on, its direction] of both. */
function crossings(ok) {
  const found = [];
  for (const N of nav.nodes) {
    if (N.deg !== 4 || N.hw > 9) continue;
    const ways = N.all.filter((e) => e.cls < 5 && e.len > 45 && straight(e, 0.995) && flat(e)).flatMap((e) => (e.one ? [e.b === nav.nodes.indexOf(N) ? 1 : 0] : [e.b === nav.nodes.indexOf(N) ? 1 : -1]).filter(Boolean).map((dir) => ({ e, dir, to: nav.at(e, e.len, dir) })));
    for (const a of ways) for (const b of ways) if (a.e !== b.e && Math.abs(a.to[2] * b.to[2] + a.to[3] * b.to[3]) < 0.3 && ok(a, b, N)) return [{ ...a, N }, { ...b, N }];
  }
  return found;
}
/** Straight on over the junction: short: how many metres before its middle it is at the crash. */
function through({ to: [, , dx, dz], N }, v, short, now = NOW) {
  return Array.from({ length: 41 }, (_, k) => ({ t: now + (k - 40) * 100, x: N.x - dx * (short - v * (k - 40) / 10), z: N.z - dz * (short - v * (k - 40) / 10), h: Math.atan2(dz, dx), v }));
}
test('at the lights it is whoever has passed the red one', () => {
  const [a, b] = crossings((a, b, N) => N.cl && a.e.stop?.[a.dir] && b.e.stop?.[b.dir] && !a.e.stop[a.dir].lights && !b.e.stop[b.dir].lights);
  assert.ok(a, 'a junction with lights');
  const [s, r] = [a, b].map(({ e, dir }) => e.stop[dir]), light = (q, t) => lightState(q.cl, q.ph, t);
  let now = NOW;
  while (![0, 1, 2, 3, 4].every((k) => light(s, now / 1000 - k) === 0 && light(r, now / 1000 - k) === 2)) if ((now += 1000) > NOW + 3e5) break;
  assert.deepEqual(says(through(a, 11, 3, now), through(b, 11, 1, now)), [0, 'red']);
});
test('without lights it is whoever comes out of a small street, and between two alike each has half', () => {
  const bare = (a, b, N) => !N.cl && !a.e.stop && !b.e.stop, [a, b] = crossings((a, b, N) => bare(a, b, N) && a.e.cls < 4 && b.e.cls === 4), [c, d] = crossings((a, b, N) => bare(a, b, N) && a.e.cls === 4 && b.e.cls === 4);
  assert.ok(a && c, 'junctions without lights');
  assert.deepEqual(says(through(a, 10, 3), through(b, 10, 1)), [0, 'yield']);
  assert.deepEqual(says(through(c, 10, 3), through(d, 10, 1)), [0.5, 'both']);
});
test('whoever turns across the way of somebody who goes straight on pays', () => {
  const us = trail(both, lane(45, 12, 1.6)), end = trail(both, lane(both.len - 47, 6, 0.4), { dir: -1 }), turns = end.map((p, k) => ({ ...p, h: p.h - Math.max(0, k - 22) * 0.12 }));
  assert.deepEqual(says(us, turns), [0, 'turn']);
});
test('somebody of whom hardly anything is known is judged by where they are', () => {
  const [o] = avenue.fwd;
  assert.deepEqual(says(trail(avenue, lane(60, 14, o)).slice(-1), trail(avenue, lane(60 + LONG, 8, o)).slice(-1)), [1, 'behind']);
});
