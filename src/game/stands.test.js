// Taxi ranks: whose turn it is, and whether each of them fits into its street. CITY_ID=thessaloniki for those of Thessaloniki.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { whole } from '../../tools/whole.mjs';
import { SPOTS } from './check.js';
import { Nav } from './nav.js';
import { kept } from './bays.js';
import { MANY, NEAR, STANDS, Stands, T, THERE, within } from './stands.js';

const HERE = STANDS.find((s) => s.places.length > 2);
/** A rank with a clock we turn by hand. lucky: what chance says each time, or a list of it. */
function rank(lucky = 0.99, list = [HERE]) {
  let t = 1e6;
  const cabs = new Map(), q = new Stands({ now: () => t, chance: () => (Array.isArray(lucky) ? lucky.shift() ?? 0.5 : lucky), list, closed: () => c.closed }), [s] = list;
  const c = {
    q, cabs, closed: false,
    /** A cab in the n-th place, or so many metres off. */
    put: (id, n, more = {}) => cabs.set(id, { id, ...(typeof n === 'number' ? s.places[n] : { x: s.x + 200, z: s.z, h: 0 }), v: 0, ride: false, ...more }),
    wait(secs) { for (let k = 0; k < secs * 2; k++) (t += 500), q.step([...cabs.values()]); return c.see; },
    get see() { const [, line, folk, given] = q.near(s.x, s.z)[0] || [0, [], [], []]; return { line, folk: folk.filter((f) => f[2] <= t).length, comes: folk.length, given: given.map((g) => g[0]) }; },
    /** Until somebody walks to a cab: which, and after how many seconds. */
    next(most = 120) { for (let k = 0; k < most * 2; k++) { c.wait(0.5); if (c.see.given.length) return [c.see.given[0], k / 2]; } return [null, most]; },
    get t() { return t; },
  };
  return c;
}

test('whoever was there first gets the next passenger, wherever they stand', () => {
  const c = rank();
  c.put('a', 2), c.wait(1), c.put('b', 0), c.wait(1), c.put('c', 1), c.wait(1); // b has driven to the front
  assert.deepEqual(c.see.line, ['a', 'b', 'c']);
  const order = [];
  for (let k = 0; k < 3; k++) { const [who] = c.next(); order.push(who), (c.cabs.get(who).ride = true), c.wait(0.5); }
  assert.deepEqual(order, ['a', 'b', 'c']);
});
test('whoever finds nobody there waits for about half a minute, and hardly longer than one; the third in line about two at the most', () => {
  for (const busy of [0, 1, 2]) {
    const s = STANDS.find((o) => o.busy === busy && o.places.length > 2), waits = [[], [], []];
    if (!s) continue;
    for (let k = 0; k < 150; k++) {
      const c = rank(0, [s]);
      c.q.chance = Math.random;
      c.put('far', null), c.wait(20), c.cabs.clear();
      for (const n of [0, 1, 2]) c.put(n, n);
      const from = c.t;
      for (let n = 0; n < 3; n++) { const [who] = c.next(200); waits[n].push((c.t - from) / 1000), (c.cabs.get(who).ride = true); }
    }
    const most = waits.map((w) => Math.max(...w)), mean = waits.map((w) => w.reduce((a, b) => a + b, 0) / w.length);
    assert.ok(most[0] < 86 && mean[0] > 17 && mean[0] < 50 && most[2] < 150 && mean[2] < 100, `busy ${busy}: at most ${most}, on average ${mean.map(Math.round)}`);
  }
});
test('now and then somebody stands there before the cab, and more often where much goes on', () => {
  const s = STANDS.filter((o) => o.places.length > 2), there = [0, 1, 2].map((busy) => { let n = 0; for (let k = 0; k < 600; k++) { const c = rank(0, [s.find((o) => o.busy === busy) || HERE]); c.q.chance = Math.random; c.put('far', null), c.wait(1); n += c.see.folk; } return n / 600; });
  there.forEach((n, busy) => s.some((o) => o.busy === busy) && assert.ok(Math.abs(n - THERE[busy]) < 0.08, `${busy}: ${n}`));
});
test('whoever waits in vain gives up, so that a rank in a busy neighbourhood is not always a sure thing, but nobody vanishes before the eyes of a driver', () => {
  let n = 0;
  for (let k = 0; k < 120; k++) { const c = rank(); c.q.chance = Math.random; c.put('far', null), c.wait(1200 + k * 15); n += c.see.folk; }
  assert.ok(n > 2 && n < 55, `${n} of 120`);
  const c = rank(0); // somebody is there
  c.put('by', null, { x: HERE.x + 80, v: 5 }), c.wait(400);
  assert.equal(c.see.folk, 1);
  c.put('by', null), c.wait(1);
  assert.equal(c.see.folk, 0);
});
test('now and then three or four turn up together, only where no cab waits, and one cab after the other gets them', () => {
  const c = rank(0.99); // nobody is there
  c.put('far', null), c.wait(1), (c.q.chance = () => 0);
  for (let k = 0; k < 1500 && !c.see.folk; k++) c.wait(1);
  c.wait(6);
  assert.equal(c.see.folk, MANY[1]);
  for (const n of [0, 1, 2]) c.put(n, n);
  for (const n of [0, 1, 2]) { const [who, secs] = c.next(); assert.equal(who, n), assert.ok(secs < 5, `${secs}`), (c.cabs.get(who).ride = true), c.wait(0.5); }
  let crowds = 0, times = 0;
  for (let k = 0; k < 60; k++) { const d = rank(); d.q.chance = Math.random; d.put('far', null); for (let was = 0, t = 0; t < 9000; t += 5) { const n = d.wait(5).folk; if (n > was && !was) times++; if (n >= MANY[1] && was < MANY[1]) crowds++; was = n; } }
  assert.ok(crowds / times > MANY[0] / 3 && crowds / times < MANY[0] * 2, `${crowds} of ${times}`);
  const e = rank();
  e.put('a', 0), e.wait(1), (e.q.chance = () => 0), e.wait(T.next[1] / 1000 + 1);
  assert.ok(e.see.comes + e.see.given.length <= 1, 'not for a cab that waits');
});
test('who drives off, or lets them wait too long, is out of line, and the next one gets them', () => {
  const c = rank(0); // somebody is there
  c.put('a', 0), c.put('b', 1), c.wait(2);
  assert.deepEqual([c.see.given, c.see.line], [['a'], ['b']]);
  c.put('a', 0, { v: 6 }), c.wait(0.5);
  assert.deepEqual([c.see.given, c.see.line], [['b'], []]);
  c.cabs.delete('a'), c.wait(T.board / 1000 + 1); // b's page is asleep
  assert.ok(!c.see.given.length || c.see.given[0] === 'b', 'and b may try again, as nobody else is there');
  const d = rank(0);
  d.put('a', 0), d.wait(2), d.cabs.get('a').ride = true, d.wait(1);
  assert.deepEqual([d.see.given, d.see.line], [[], []]);
});
test('rolling up keeps the place, driving through or leaving does not', () => {
  const c = rank();
  c.put('a', 2), c.put('b', 1), c.wait(1);
  c.put('a', 1, { v: 2 }), c.put('b', 0, { v: 2 }), c.wait(1);
  assert.deepEqual(c.see.line, ['b', 'a'], 'both came at the same moment, and b stood in front');
  c.put('d', 2, { v: 8 }), c.wait(1);
  assert.equal(c.see.line.length, 2);
  c.put('b', null), c.wait(1);
  assert.deepEqual(c.see.line, ['a']);
});
test('a line that has been cut keeps the place for a moment, and holds up nobody', () => {
  const c = rank(0);
  c.put('a', 0), c.put('b', 1), c.q.live.clear(), (c.q.chance = () => 0.99), c.wait(1), c.cabs.delete('a'), c.wait(T.lost / 1000 - 2);
  assert.deepEqual(c.see.line, ['a', 'b']);
  c.put('a', 0), c.wait(1);
  assert.deepEqual(c.see.line, ['a', 'b']);
  c.cabs.delete('a');
  assert.equal(c.next()[0], 'b');
  c.wait(T.lost / 1000 + 1);
  assert.ok(!c.see.line.includes('a'));
});
test('it goes on in the next city as it was', () => {
  const c = rank(), d = rank();
  c.put('a', 1), c.wait(1), c.put('b', 0), c.wait(12);
  d.q.load(JSON.parse(JSON.stringify(c.q.save()))), d.wait(3); // nobody is back yet
  assert.deepEqual(d.see.line, ['a', 'b']);
  d.put('a', 1), d.put('b', 0);
  assert.equal(d.next()[0], 'a');
});
test('nobody comes into a closed street', () => {
  const c = rank();
  c.closed = true, c.put('a', 0);
  assert.equal(c.next(200)[0], null);
});
test('a cab stands at a rank in its places, beside them and right behind them, not across the street and not the wrong way round', () => {
  const p = HERE.places[1], at = (u, v, h = 0) => ({ x: p.x + Math.cos(p.h) * u - Math.sin(p.h) * v, z: p.z + Math.sin(p.h) * u + Math.cos(p.h) * v, h: p.h + h });
  assert.deepEqual([at(0, 0), at(1, -1), at(0, -4.5), at(0, -8), at(0, 0, Math.PI), at(60, 0)].map((o) => within(HERE, o)), [true, true, true, false, false, false]);
  assert.ok(within(HERE, at(0, 0, Math.PI), true), 'though it is told so there');
});
test('who was first in the lane beside keeps the place when somebody drives into the rank', () => {
  const c = rank(), p = HERE.places[1];
  c.put('a', 1, { x: p.x + Math.sin(p.h) * 4.3, z: p.z - Math.cos(p.h) * 4.3 }), c.wait(1), c.put('b', 0), c.wait(1);
  assert.deepEqual(c.see.line, ['a', 'b']);
  assert.equal(c.next()[0], 'a');
});
test('whoever somebody has told of stays, also with no driver around', () => {
  const see = (hold) => {
    const c = rank([0, 0.5]), { key } = HERE, spare = [];
    c.put('a', 'by'), c.wait(1), spare.push(c.q.spare(key));
    if (hold) c.q.hold(key, c.t + 300_000);
    c.cabs.clear();
    for (const secs of [200, 90, 200]) c.wait(secs), spare.push(c.q.spare(key));
    return spare;
  };
  assert.deepEqual([see(true), see(false)], [[1, 1, 1, 0], [1, 0, 0, 0]]);
  const c = rank([0, 0.5]);
  c.put('a', 0), c.q.step([...c.cabs.values()]), assert.deepEqual([c.q.live.get(HERE.key).cabs.length, c.q.spare(HERE.key), c.q.spare('nowhere')], [1, 0, 0]); // a cab is there for them
});

// ---- the places themselves
const { graph, places, stops } = whole(), nav = new Nav().read(graph, places).serve(stops);
test('every rank has a kerb on its right, room for its cabs, and is in nobody’s way', () => {
  assert.ok(STANDS.length > 30, `${STANDS.length} ranks`);
  assert.equal(new Set(STANDS.map((s) => s.key)).size, STANDS.length);
  const wrong = [];
  for (const s of STANDS) {
    const say = (what) => wrong.push(`${s.key}: ${what}`);
    if (s.places.length < 3) say('few places');
    s.places.forEach(({ x, z, h }, i) => {
      const hit = nav.nearest(x, z, 20), c = Math.cos(h), n = Math.sin(h);
      if (!hit) return say('no street');
      const { e } = hit, [px, pz, dx, dz] = nav.at(e, hit.s, 1), dir = dx * c + dz * n > 0 ? 1 : -1, v = Math.abs((x - px) * -dz + (z - pz) * dx);
      if (dir < 0 && e.one) say('against the traffic');
      if (e.hw - v < 0.7 || e.hw - v > 1.6) say(`${(e.hw - v).toFixed(1)} m from the kerb`);
      if (nav.offRoad(x, z) || !nav.offRoad(x - n * 1.9, z + c * 1.9)) say('the kerb is not on the right');
      if ((nav.halts.get(dir > 0 ? e.i : -1 - e.i) || []).some((o) => Math.abs(o.s - (dir > 0 ? hit.s : e.len - hit.s)) < 10)) say('at a bus stop');
      const next = s.places[i + 1];
      if (next && !(Math.hypot(next.x - x, next.z - z) > 5.8 && (next.x - x) * c + (next.z - z) * n < 0)) say('no row');
    });
    if (SPOTS.some(([, x, z]) => Math.hypot(x - s.x, z - s.z) < 25)) say('at a police check');
    if (STANDS.some((o) => o !== s && Math.hypot(o.x - s.x, o.z - s.z) < 100)) say('next to another one');
  }
  assert.deepEqual(wrong, []);
});
test('nobody parks in a rank', () => {
  const [ox, oz] = [HERE.x - 100, HERE.z - 100], at = kept([[1, ...HERE.places.flatMap((p) => [p.x, p.z, p.h * 1000])]], ox, oz, 250);
  for (const { x, z } of HERE.places) assert.ok(at(x, z));
  assert.ok(!at(HERE.x + 40, HERE.z + 40));
});
test('a rank that nobody is near costs nothing', () => {
  const c = rank(0.5, STANDS);
  c.cabs.set('a', { id: 'a', x: HERE.x + NEAR / 2, z: HERE.z, h: 0, v: 9 }), c.wait(2);
  assert.ok(c.q.live.size > 0 && c.q.live.size < 12);
  c.cabs.clear(), c.wait(T.after / 1000 + 2);
  assert.equal(c.q.live.size, 0);
});
