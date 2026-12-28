// The one who comes out with a bougatsa to a cab that has stopped before his shop, without a picture.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const nothing = () => null, kept = {};
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: (k) => kept[k] ?? null, setItem: (k, v) => void (kept[k] = v), removeItem: (k) => void delete kept[k] }, document: { createElement: () => ({ getContext: () => new Proxy({}, { get: (_, k) => (k === 'measureText' ? () => ({ width: 9 }) : `${String(k)}`.startsWith('create') ? () => ({ addColorStop() {} }) : nothing), set: () => true }), style: {} }), body: { classList: { add() {} } }, addEventListener() {} } });
globalThis.location = { search: '?q=high', href: 'http://x/', protocol: 'http:', host: 'x' };
const { Bougatsa, bougatsaModels } = await import('./bougatsa.js'), { Souvlaki } = await import('./souvlaki.js'), { bought, SLICES } = await import('../game/bought.js'), { Fares } = await import('../game/fares.js'), { Answers } = await import('../game/answers.js'), { NEAR, REFUSE, SAY, TAKE, THEN } = await import('../game/bougatsa.js');

/** A cab in the right lane, and the door of a shop so many metres ahead of it and to its right. grill: the shop next door sells souvlaki. */
function street({ door = 1, wall = 6, hour = 14, rain = 0, room = () => true, grill, ...fares } = {}) {
  bought.clear();
  const car = { x: 100, z: 50, h: 0.7, v: 0, len: 4.6 }, c = Math.cos(car.h), n = Math.sin(car.h), at = (a, b) => [car.x + c * a - n * b, car.z + n * a + c * b], right = (x, z) => (z - car.z) * c - (x - car.x) * n;
  const notes = [], heard = [], seen = [], toasts = [], put = new Set(), actors = [], f = Object.create(Fares.prototype), shop = (u) => Float32Array.from([...at(u, wall), n, -c]), piece = { detail: 'on', d: { pies: shop(door), ...(grill !== undefined && { hatches: shop(grill) }) } };
  const g = {
    car, clock: { now: 1e12, hour }, weather: { rain }, map: {}, cabin: {}, city: { H: () => 0, around: () => [{ detail: 'far' }, piece] }, traffic: { cars: [] }, others: { solid: [] }, people: { actors, walkers: [] },
    nav: { shut: { on: [] }, nearest: () => null, offRoad: (x, z) => right(x, z) > Math.min(2, wall - 4) || right(x, z) < -5 }, record: { note: (...m) => m[0] !== 'reply' && notes.push(m) },
    hud: { choices: (l) => seen.push(l), runs() {}, subtitle: (line, who) => heard.push(`${who}: ${line}`), toast: (t) => toasts.push(t), stats() {} }, sound: { say() {}, preload() {} }, fares: f,
  };
  Object.assign(f, { g, money: 20, done: 3, state: 'free', hush: -5, queue: [], hail: [], talk: {}, stars: [], red: () => false, stuck: () => false, ride: null, answers: new Answers(f), ...fares });
  Object.defineProperty(f, 'turning', { value: false, configurable: true });
  const st = { t: 1e3, k: 1, g, grills: { all: [] }, things: { put: (name) => { const t = { name, id: put.size }; return put.add(t), t; }, set() {}, drop: (t) => put.delete(t) }, places: { nav: g.nav, clear: room, paved: () => true, y: () => 0, spot() {} }, sounds: { once() {}, keep() {} }, folk: { hold: { who: new Set() } } };
  const him = (st.bougatsa = new Bougatsa(st)), other = (st.souvlaki = new Souvlaki(st));
  const go = (secs, v = 0) => { for (let i = 0; i < secs * 20; i++) (car.v = v), (car.x += c * v * 0.05), (car.z += n * v * 0.05), (g.clock.now += 50), (st.t += 0.05), (f.hush -= 0.05), f.answers.update(0.05), him.update(0.05, true), other.update(0.05, true); };
  return { st, g, f, him, other, notes, heard, seen, toasts, put, go, names: () => [...put].map((t) => t.name).sort(), where: (w) => [(w.x - car.x) * c + (w.z - car.z) * n, right(w.x, w.z)] };
}

test('whoever stops before such a shop has him at the window, at any hour, in the rain and at a red light, and he goes back in', () => {
  for (const more of [{}, { hour: 4 }, { rain: 0.9 }, { red: () => true }]) {
    const s = street(more);
    s.go(12);
    assert.equal(s.him.step, 'ask');
    const [u, v] = s.where(s.him.who[0]);
    assert.ok(u > 0.5 && u < 3 && v > 1 && v < 2.2, `${u.toFixed(2)} ahead, ${v.toFixed(2)} to the right`);
    assert.deepEqual([s.heard, s.seen.at(-1), s.names()], [[`Μπουγατσατζής: ${SAY.bougatsa[0]}`], [`${TAKE}, 3 €`, REFUSE], ['bib', 'parcel']]);
    assert.equal(s.f.answers.give(0, 'key'), true);
    assert.deepEqual([s.heard.at(-1), s.seen.at(-1), s.f.money, s.names()], [`Μπουγατσατζής: ${SAY.taste[0]}`, THEN.taste[0], 20, ['bib', 'parcel']], 'nothing is paid before it is known which');
    assert.equal(s.f.answers.give(0, 'key'), true);
    assert.deepEqual([s.f.money, bought.slices, bought.inside, s.toasts, s.notes, s.names()], [17, SLICES, 'cream', ['Μπουγάτσα: −3 €'], [['seller', { ware: 'bougatsa', yes: true, of: 'cream' }]], ['bib']]);
    s.go(20);
    assert.deepEqual([s.him.who, s.him.step, s.g.people.actors, s.put.size, s.heard.at(-1)], [[], null, [], 0, `Μπουγατσατζής: ${SAY.cream[0]}`]);
    bought.slice(Infinity), s.go(400), assert.equal(s.notes.length, 1, 'nobody asks twice at the same stop');
    assert.equal(s.him.offer, 'again', 'but the next one knows');
  }
});
test('he comes from as far as one sees his sign, and stays in when that is too far or there is no money', () => {
  const far = street({ door: 20, wall: 7 });
  far.go(14), assert.equal(far.him.step, 'ask');
  for (const more of [{ door: NEAR + 1 }, { money: 2 }, { room: () => false }]) { const s = street(more); s.go(25), assert.equal(s.him.who.length + s.notes.length, 0, JSON.stringify(more)); }
});
test('the one with cheese and the one with mince are one question further, and whoever names one is not asked for it', () => {
  for (const [given, inside, asked] of [[[0, 1, 0], 'cheese', 3], [[0, 1, 1], 'mince', 3], [['μία με κιμά'], 'mince', 1], [['ναι', 'με τυρί'], 'cheese', 2], [['ναι', 'αλμυρή', 'κιμά'], 'mince', 3], [['μια γλυκιά'], 'cream', 1], [['μία αλμυρή', 0], 'cheese', 2]]) {
    const s = street();
    s.go(12);
    for (const a of given) assert.ok(typeof a === 'number' ? s.f.answers.give(a, 'button') : s.f.answers.hears(a), `${given}: ${a}`), s.go(0.2);
    s.go(2);
    assert.deepEqual([bought.inside, bought.slices, s.f.money, s.notes, s.heard.at(-1), s.heard.length], [inside, SLICES, 17, [['seller', { ware: 'bougatsa', yes: true, of: inside }]], `Μπουγατσατζής: ${SAY[inside][0]}`, asked + 1], `${given}`);
  }
});
test('he comes again at the next stop, whatever was said at the one before', () => {
  for (const given of [[1], [0, 0], [0, 1, 1], [0], []]) {
    const s = street(), { car } = s.g, [x, z] = [car.x, car.z];
    s.go(12);
    for (const a of given) s.f.answers.give(a, 'key');
    s.go(40), assert.deepEqual([s.him.who.length, s.him.step], [0, null], `${given}: he is in`);
    const first = s.notes.length;
    bought.slice(Infinity), (bought.called = {}), (car.x += 60), s.go(3), Object.assign(car, { x, z }), s.go(14);
    assert.deepEqual([s.him.step, s.f.answers.now?.says[1]], ['ask', REFUSE], `${given}: nobody comes`);
    s.f.answers.give(0, 'key'), s.f.answers.give(0, 'key'), s.go(1);
    assert.deepEqual([bought.slices, s.notes.length], [SLICES, first + 1], `${given}`);
  }
});
test('nothing that one of these keeps has the name of something that they can do', () => {
  const s = street({ grill: 3 });
  for (let i = 0; i < 60; i++) { s.go(1); if (s.f.answers.now) s.f.answers.give(i % 2, 'key'); }
  for (const who of [s.him, s.other]) for (let of = Object.getPrototypeOf(who); of !== Object.prototype; of = Object.getPrototypeOf(of)) for (const [k, { value }] of Object.entries(Object.getOwnPropertyDescriptors(of))) assert.ok(typeof value !== 'function' || !Object.hasOwn(who, k) || k === 'constructor', `${who.constructor.name}: ${k}`);
});
test('whoever has said yes and then nothing gets the first of the two, and a no is a no even then', () => {
  const s = street();
  s.go(12), s.f.answers.give(0, 'key'), s.go(30);
  assert.deepEqual([bought.inside, bought.slices, s.f.money], ['cream', SLICES, 17]);
  const salty = street();
  salty.go(12), salty.f.answers.give(0, 'key'), salty.f.answers.give(1, 'key'), salty.go(30);
  assert.deepEqual([bought.inside, bought.slices, salty.f.money], ['cheese', SLICES, 17]);
  const no = street();
  no.go(12), no.f.answers.give(0, 'key'), no.go(0.5), no.f.answers.hears('όχι, άστο'), no.go(2);
  assert.deepEqual([bought.slices, no.f.money, no.notes[0][1].yes, no.heard.at(-1)], [0, 20, false, `Μπουγατσατζής: ${SAY.no[0]}`]);
  const left = street();
  left.go(12), left.f.answers.give(0, 'key'), left.go(2, 6);
  assert.deepEqual([bought.slices, left.f.money, left.f.answers.now, left.heard.at(-1)], [0, 20, undefined, `Μπουγατσατζής: ${SAY.left[0]}`]);
});
test('a no, no answer and driving off cost nothing, and each has its own word', () => {
  const no = street();
  no.go(12), no.f.answers.give(1, 'key'), no.go(1);
  assert.deepEqual([no.f.money, no.heard.at(-1), no.notes, bought.nos], [20, `Μπουγατσατζής: ${SAY.no[0]}`, [['seller', { ware: 'bougatsa', yes: false }]], { bougatsa: 1 }]);
  const late = street();
  late.go(30), assert.deepEqual([late.f.money, late.heard.at(-1), late.notes[0][1].late], [20, `Μπουγατσατζής: ${SAY.late[0]}`, true]);
  const left = street();
  left.go(12), left.go(2, 6), assert.deepEqual([left.f.money, left.heard.at(-1), left.notes.at(-1)], [20, `Μπουγατσατζής: ${SAY.left[0]}`, ['seller', { ware: 'bougatsa', left: true }]]);
  left.go(60, 6), assert.deepEqual([left.him.who, left.g.people.actors, left.put.size], [[], [], 0]);
});
test('when the cab stands right at the glass he hands it out of the window', () => {
  const s = street({ door: -0.5, wall: 1.4, room: (x, z) => s.where({ x, z })[1] < 1.1 });
  s.go(8), assert.equal(s.him.step, 'ask');
  s.f.answers.give(0, 'key'), s.f.answers.give(0, 'key'), s.go(12);
  assert.deepEqual([s.f.money, s.him.who, s.put.size], [17, [], 0]);
});
test('beside a grill he comes first, and the other one after him, not both at once', () => {
  const s = street({ grill: 3 });
  for (let i = 0; i < 40 && s.notes.length < 2; i++) { s.go(1), assert.ok(!s.him.step || !s.other.step, 'one at a time'); if (s.f.answers.now) s.f.answers.give(0, 'key'); }
  assert.deepEqual(s.notes.map((n) => n[1].ware), ['bougatsa', 'souvlaki']);
});
test('a passenger sees a shop ahead, and none that is behind, far off or across a square', () => {
  assert.deepEqual([{ door: 20 }, { door: 2 }, { door: 45 }, { door: 20, wall: 20 }].map((more) => !!street(more).him.ahead), [true, false, false, false]);
});
test('what he brings costs little to draw', () => {
  const m = bougatsaModels(), n = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3;
  for (const [name, most] of [['parcel', 900], ['bib', 400]]) assert.ok(n(m[name].geometry ?? m[name]) < most, `${name}: ${n(m[name].geometry ?? m[name])}`);
});
