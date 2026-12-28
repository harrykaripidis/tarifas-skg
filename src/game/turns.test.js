import test from 'node:test';
import assert from 'node:assert/strict';
import { ROADS } from '#here';
import { streets } from '../../server/traffic.ts';
import { Flow, USUAL } from './flow.js';
import { lightState } from './nav.js';
import { AHEAD, BUSES, exits, lanesOf, LEFT, ofKey, lightKey, OWN, RIGHT, walkOf } from './turns.js';

const nav = streets(), rows = ROADS.lanes || [], AGAIN = 'the streets have other numbers now: node tools/lanes.mjs, then avenues.mjs';

test('the lanes that somebody has looked at are still those before these lights', () => {
  assert.ok(rows.length);
  for (const [i, back, ways, [x, z]] of rows) {
    const e = nav.edges[i], dir = back ? -1 : 1, stop = e?.stop?.[dir];
    assert.ok(stop, AGAIN);
    const [u, v] = nav.at(e, stop.s, dir), n = (dir > 0 ? e.fwd : e.bwd).length - (dir > 0 && e.contra !== null ? 1 : 0), open = exits(nav, e, dir, stop.s).reduce((sum, o) => sum | o.way, 0);
    assert.ok(Math.hypot(u - x, v - z) < 3 && ways.length === n, AGAIN);
    for (const w of lanesOf(e, dir).ways) assert.ok((w & (LEFT | AHEAD | RIGHT)) === 0 || w & open, `${nav.names[e.name][0]}: an arrow to where no street leads`);
  }
});

test('a light of its own is green once in a round, then amber for three seconds, and never while it is green for those whose way it crosses', () => {
  for (const [cl, [first, second]] of ROADS.plans || []) {
    const mine = nav.stops.filter((s) => s.cl === cl && s.two < 2), lights = [...new Set(mine.flatMap((s) => s.lights || [s.ph]))], [round] = ROADS.greens[first - OWN];
    assert.ok(lights.every((l) => l >= OWN) && lights.includes(first) && lights.includes(second));
    for (const l of lights) {
      const [whole, from, to] = ROADS.greens[l - OWN], shows = Array.from({ length: whole * 10 }, (_, t) => lightState(cl, l, t / 10));
      assert.equal(whole, round, 'all of a junction go round together');
      assert.ok(whole <= 90 && to - from >= 8);
      assert.ok(Math.abs(shows.filter((v) => v === 0).length - (to - from) * 10) <= 1 && Math.abs(shows.filter((v) => v === 1).length - 30) <= 1);
      assert.deepEqual(ofKey(lightKey(cl, l)), [cl, l]);
    }
    // the way of one light over the junction, as the streets on it, and where two of them come into the same one from different sides
    const over = (s, l) => exits(nav, s.e, s.dir, s.s).filter((o) => o.way === AHEAD || (o.way === LEFT && s.lights?.some((v, k) => v === l && lanesOf(s.e, s.dir).ways[k] === LEFT))).filter((o) => (s.lights ? lanesOf(s.e, s.dir).ways.some((w, k) => s.lights[k] === l && w & o.way) : true));
    for (const s of mine) for (const o of mine) for (const a of new Set(s.lights || [s.ph])) for (const b of new Set(o.lights || [o.ph])) {
      if (s === o) continue;
      const into = new Set(over(s, a).map((x) => x.on.at(-1).e)), both = over(o, b).some((x) => into.has(x.on.at(-1).e));
      if (both) for (let t = 0; t < round; t += 0.5) assert.ok(lightState(cl, a, t) || lightState(cl, b, t), `${nav.names[s.e.name][0]} and ${nav.names[o.e.name][0]} go into the same street`);
    }
    for (const s of mine) assert.ok(walkOf(s.e, s.dir), 'and people on foot wait for all of them');
  }
});

test('the other cars go where the arrows in their lane point', () => {
  const [i, back] = rows.find(([, , , , lights]) => lights && new Set(lights).size > 1), e = nav.edges[i], dir = back ? -1 : 1, { ways } = lanesOf(e, dir), [x, z] = nav.at(e, e.stop[dir].s, dir), all = exits(nav, e, dir, e.stop[dir].s);
  let seed;
  const chance = Math.random;
  Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  try {
    const seen = { [LEFT]: 0, [AHEAD]: 0, [RIGHT]: 0 };
    // three times: nobody new comes to a cab that stands still, once the first queue has gone
    for (seed of [7, 77, 777]) {
      const flow = new Flow(nav, USUAL), me = { x: x + 15, z: z + 15, h: 0, v: 0, fresh: true }, from = new Map();
      for (let k = 1; k <= 1100; k++) {
        (flow.time = 1000 + k / 10), flow.fill([me], 9), flow.step(0.1, [me], 0);
        for (const c of flow.cars) {
          const P = c.route[c.i];
          if (P.lane && P.e === e && P.dir === dir) from.set(c.n, P.k);
          else if (P.lane && from.has(c.n)) {
            const out = all.find((o) => o.on.at(-1).e === P.e);
            if (!out) continue;
            assert.ok(ways[from.get(c.n)] & out.way, `lane ${from.get(c.n)} to ${nav.names[P.e.name][0]}`);
            seen[out.way]++, from.delete(c.n);
          }
        }
      }
    }
    assert.ok(seen[LEFT] > 2 && seen[AHEAD] > 2, JSON.stringify(seen));
  } finally { Math.random = chance; }
});

test('lanes that go the same way do not come together beyond the junction as long as it has enough of them', () => {
  const flow = new Flow(nav, 0);
  let seen = 0;
  for (const [i, back] of rows) {
    const e = nav.edges[i], dir = back ? -1 : 1, { ways } = lanesOf(e, dir);
    for (const { way, on } of exits(nav, e, dir, e.stop[dir].s)) {
      const own = flow.lanes(e, dir), lanes = [...ways.keys()].filter((k) => ways[k] & way && !(ways[k] & BUSES) && k >= own.lo && k <= own.hi), last = on.at(-1), { lo, hi } = flow.lanes(last.e, last.dir); // a lane of the buses does not count
      if (!way || lanes.length < 2 || hi - lo + 1 < lanes.length) continue;
      const into = lanes.map((k) => {
        const found = new Set();
        for (let n = 0; n < 60; n++) {
          const c = { kind: 0, route: [flow.lane(e, dir, k)] };
          for (const _ of on) { const next = flow.after(c.route.at(-1), c); if (next) c.route.push(null, next); }
          const end = c.route.at(-1);
          if (end?.e === last.e && c.route.length === 1 + 2 * on.length) found.add(end.k);
        }
        return found;
      }).filter((f) => f.size);
      if (into.length < 2) continue;
      seen++;
      assert.equal(new Set(into.flatMap((f) => [...f])).size, into.reduce((sum, f) => sum + f.size, 0), `${nav.names[e.name][0]} to ${nav.names[last.e.name][0]}: ${into.map((f) => [...f])}`);
    }
  }
  assert.ok(seen > 2, `${seen}`);
});

test('a lane that only buses may take is empty of others', () => {
  const row = rows.find(([, , ways]) => parseInt(ways[0], 16) & BUSES);
  if (row) assert.equal(new Flow(nav, USUAL).lanes(nav.edges[row[0]], row[1] ? -1 : 1).lo, 1);
});

test('an arrow leaves nobody without a way on, not where the map ends and not where a street is closed today', () => {
  const flow = new Flow(nav, 0), { shut } = nav, stuck = [];
  const drive = (e, dir, k) => {
    const c = { kind: 0, route: [flow.lane(e, dir, k)] };
    for (let i = 0; i < 4; i++) {
      const next = flow.after(c.route.at(-1), c);
      if (!next) return false;
      c.route.push(null, next);
    }
    return true;
  };
  for (const [i, back] of rows) {
    const e = nav.edges[i], dir = back ? -1 : 1, { lo, hi } = flow.lanes(e, dir);
    if (!flow.leads(e, dir)) continue; // nobody comes there at all
    for (let k = lo; k <= hi; k++) for (let n = 0; n < 6; n++) if (!drive(e, dir, k)) stuck.push(`${nav.names[e.name][0]} ${i}, lane ${k}`);
  }
  assert.deepEqual([...new Set(stuck)], []);
  // one that has a way straight on and one to the right: the first is closed
  const [i, back] = rows.find(([i, back, ways]) => ways === '26' && [AHEAD, RIGHT].every((way) => exits(nav, nav.edges[i], back ? -1 : 1).some((o) => o.way === way && o.on.length === 1 && flow.serves(o.on[0])))), e = nav.edges[i], dir = back ? -1 : 1;
  const ahead = exits(nav, e, dir).filter((o) => o.way === AHEAD).map((o) => o.on[0].e), { has } = shut;
  shut.has = (o, ...more) => ahead.includes(o) || has.call(shut, o, ...more);
  try {
    for (let n = 0; n < 20; n++) assert.ok(drive(e, dir, 0), 'its arrow points into a closed street, and it stands there for ever');
  } finally { delete shut.has; }
});

test('nobody has a lane that only turns left into those who come towards them on the same green, unless it has a green of its own', () => {
  for (const [i, back, , , lights] of rows) {
    const e = nav.edges[i], dir = back ? -1 : 1, stop = e.stop[dir], [, , u, v] = nav.at(e, stop.s, dir);
    if (lights || !lanesOf(e, dir).ways.some((w) => (w & 7) === LEFT)) continue;
    assert.ok(!nav.stops.some((s) => { const [, , p, q] = nav.at(s.e, s.s, s.dir); return s.cl === stop.cl && s.two === stop.two && u * p + v * q < -0.7; }), `${nav.names[e.name][0]} at ${rows.find((r) => r[0] === i)[3]}: the first of them would stand in everybody's way`);
  }
});
