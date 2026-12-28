// The one from the kiosk at the window of a cab, without a picture.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const nothing = () => null, kept = {};
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: (k) => kept[k] ?? null, setItem: (k, v) => void (kept[k] = v), removeItem: (k) => void delete kept[k] }, document: { createElement: () => ({ getContext: () => new Proxy({}, { get: (_, k) => (k === 'measureText' ? () => ({ width: 9 }) : `${String(k)}`.startsWith('create') ? () => ({ addColorStop() {} }) : nothing), set: () => true }), style: {} }), body: { classList: { add() {} } }, addEventListener() {} } });
globalThis.location = { search: '?q=high', href: 'http://x/', protocol: 'http:', host: 'x' };
const { cigarbox, Kiosk } = await import('./kiosk.js'), { bought } = await import('../game/bought.js'), { Fares } = await import('../game/fares.js'), { Answers } = await import('../game/answers.js'), { SAY } = await import('../game/cigars.js');

/** A cab at the kerb, and a kiosk whose middle is u metres ahead of it and wide metres to its right, with its hatch towards the street. wall: how far to the right a house stands behind it. */
function street({ u = 1, wide = 5, wall = 99, red = 0, ...fares } = {}) {
  bought.clear();
  const car = { x: 100, z: 50, h: 0.7, v: 0, len: 4.6 }, c = Math.cos(car.h), n = Math.sin(car.h), at = (a, b) => [car.x + c * a - n * b, car.z + n * a + c * b], right = (x, z) => (z - car.z) * c - (x - car.x) * n;
  const notes = [], heard = [], seen = [], put = new Set(), actors = [], f = Object.create(Fares.prototype), mid = at(u, wide), piece = { detail: 'on', d: { kiosks: Float32Array.from([...mid, n, -c]) } }, treats = [];
  const clear = (x, z, r) => Math.hypot(x - mid[0], z - mid[1]) > 2.1 + r && right(x, z) < wall - r;
  const g = {
    car, clock: { now: 1e12, hour: 3 }, weather: { rain: 1 }, map: {}, cabin: { smoker: { treat: () => treats.push(bought.cigars) } }, city: { H: () => 0, around: () => [{ detail: 'far' }, piece] }, traffic: { cars: [] }, others: { solid: [] }, people: { actors, walkers: [] },
    nav: { shut: { on: [] }, nearest: nothing, offRoad: (x, z) => right(x, z) > 1.7 || right(x, z) < -5 }, record: { note: (...m) => m[0] !== 'reply' && notes.push(m) },
    hud: { busy: false, choices: (l) => seen.push(l), runs() {}, subtitle: (line, who) => heard.push(`${who}: ${line}`), toast() {}, stats() {} }, sound: { say() {}, preload() {} }, fares: f,
  };
  Object.assign(f, { g, money: 20, done: 3, state: 'free', hush: -5, queue: [], hail: [], talk: {}, stars: [], red: (secs = 0) => red > secs, stuck: () => red > 0, ride: null, answers: new Answers(f), ...fares });
  Object.defineProperty(f, 'turning', { value: false, configurable: true });
  const st = { t: 1e3, g, things: { put: (name) => { const t = { name }; return put.add(t), t; }, set() {}, drop: (t) => put.delete(t) }, places: { nav: g.nav, clear }, sounds: { once() {} }, folk: { hold: { who: new Set() } } }, him = (st.kiosk = new Kiosk(st)), path = [];
  const go = (secs, v = 0) => { for (let i = 0; i < secs * 20; i++) (car.v = v), (car.x += c * v * 0.05), (car.z += n * v * 0.05), (g.clock.now += 50), (st.t += 0.05), (f.hush -= 0.05), f.answers.update(0.05), him.update(0.05, true), him.who[0] && path.push([him.who[0].x, him.who[0].z]); };
  return { st, g, f, car, him, notes, heard, seen, put, treats, path, mid, go, where: (w) => [(w.x - car.x) * c + (w.z - car.z) * n, right(w.x, w.z)] };
}

test('he comes round his kiosk with an open box, at any hour, and a yes leaves three cigars in the cab', () => {
  const s = street();
  s.go(1.5), assert.equal(s.him.who.length, 0), s.go(2);
  assert.ok(s.where({ x: s.path[0][0], z: s.path[0][1] })[1] > 5, 'from behind it');
  s.go(12), assert.equal(s.him.step, 'ask');
  const [u, v] = s.where(s.him.who[0]), outside = s.path.slice(40).map(([x, z]) => Math.hypot(x - s.mid[0], z - s.mid[1]));
  assert.ok(u > 0.5 && u < 3 && v > 1 && v < 2.2, `${u.toFixed(2)} ahead, ${v.toFixed(2)} to the right`);
  assert.ok(Math.min(...outside) > 2.1, `never through it: ${Math.min(...outside).toFixed(2)}`);
  assert.deepEqual([s.heard, s.seen.at(-1), s.put.size], [[`Περιπτεράς: ${SAY.cigar[0]}`], ['Τα παίρνω, 8 €', 'Το έχω κόψει'], 1]);
  s.f.answers.give(0, 'key');
  assert.deepEqual([s.f.money, bought.cigars, s.treats, s.notes, s.put.size], [12, 3, [3], [['seller', { ware: 'cigar', yes: true, kiosk: true }]], 0]);
  s.go(25), assert.deepEqual([s.him.who, s.him.step, s.g.people.actors, s.heard.at(-1)], [[], null, [], `Περιπτεράς: ${SAY.cigar_sold[0]}`]);
  s.go(10, 6), s.go(10, -6), s.go(20), assert.equal(s.notes.length, 1, 'nobody buys more while there are some');
  while (bought.light());
  s.go(10, 6), s.go(10, -6), s.go(16), assert.equal(s.heard.at(-1), `Περιπτεράς: ${SAY.again[0]}`);
});
test('with a house right behind it he comes from the side, and at the hatch he holds them out of it', () => {
  const side = street({ wall: 6.5 });
  side.go(16), assert.equal(side.him.step, 'ask');
  assert.ok(side.path.every(([x, z]) => side.where({ x, z })[1] < 6.5));
  const near = street({ wide: 3.1, u: 0.5 });
  near.go(12), assert.equal(near.him.step, 'ask');
  assert.ok(near.where(near.him.who[0])[1] > 1.3), near.f.answers.give(0, 'key'), near.go(15);
  assert.deepEqual([bought.cigars, near.him.who, near.put.size], [3, [], 0]);
});
test('no, nothing and driving off cost nothing, and each has its own word', () => {
  const no = street();
  no.go(16), no.f.answers.give(1, 'key'), no.go(1);
  assert.deepEqual([no.f.money, bought.cigars, no.heard.at(-1), no.notes[0][1].yes, bought.refused(['seller'])], [20, 0, `Περιπτεράς: ${SAY.no[0]}`, false, 0]);
  no.go(60), assert.equal(no.notes.length, 1, 'nobody asks twice at the same stop');
  const late = street();
  late.go(40), assert.deepEqual([late.heard.at(-1), late.notes[0][1].late], [`Περιπτεράς: ${SAY.late[0]}`, true]);
  const left = street();
  left.go(16), left.go(2, 6), assert.equal(left.notes.at(-1)[1].left, true);
  left.go(60, 6), assert.deepEqual([left.him.who, left.g.people.actors, left.put.size], [[], [], 0]);
});
test('at a red light he comes once in twenty minutes, if there is time, also with a passenger', () => {
  const s = street({ red: 60 });
  s.go(16), assert.equal(s.him.step, 'ask');
  s.f.answers.give(1, 'key'), s.go(10), s.go(60, 6), s.go(60, -6), s.go(5 * 60), assert.equal(s.notes.length, 1);
  s.go(60, 6), s.go(60, -6), s.g.clock.now += 20 * 60e3, s.go(16), assert.equal(s.him.step, 'ask');
  const RIDE = { t: 60, p: { voice: 'chrysa' }, dest: { x: 900, z: 50, px: 900, pz: 50 } };
  for (const [more, why] of [[{ red: 5 }, 'green'], [{ red: 60, state: 'ride', ride: { ...RIDE, t: 3 } }, 'who has just got in'], [{ red: 60, state: 'ride', ride: { ...RIDE, repair: 'brakes' } }, 'on the way to the mechanic'], [{ red: 60, state: 'ride', ride: { ...RIDE, quits: {} } }, 'who wants to get out'], [{ stuck: () => true, state: 'ride', ride: RIDE }, 'behind others, and there is no light'], [{ money: 7 }, 'no money'], [{ u: 18 }, 'too far'], [{ wall: 2 }, 'no room']]) {
    const q = street(more);
    q.go(25), assert.equal(q.him.who.length + q.notes.length, 0, why);
  }
  const light = street({ red: 60, state: 'ride', ride: RIDE });
  light.go(18), assert.equal(light.him.step, 'ask', 'with a passenger');
  const talks = street({ red: 60, state: 'ride', ride: RIDE, hush: 14 });
  talks.go(13), assert.deepEqual([talks.him.step, talks.heard], ['come', []], 'he waits at the window until they are silent'), talks.go(4), assert.equal(talks.him.step, 'ask');
  const on = street({ state: 'ride', ride: RIDE });
  on.go(18), assert.equal(on.him.step, 'ask', 'and where the driver has stopped for it');
});
test('the box costs little to draw', () => assert.ok(cigarbox().index.count / 3 < 700, `${cigarbox().index.count / 3}`));
