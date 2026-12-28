// The cab of somebody new brakes before it runs into something, and only then.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Hash } from '../../tools/geo.mjs';
import { Aid } from './aid.js';
import { Car } from './drive.js';

const NONE = { gas: 0, brake: 0, steer: 0, hand: false };
/** An even place with walls [x, z, x, z], trees [x, z] and parked cars [x, z, heading]. */
const place = ({ walls = [], trees = [], parked = [] }) => {
  const all = new Hash(12);
  for (const [a, b, c, d] of walls) all.insert(Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d), [a, b, c, d, 12]);
  return { H: () => 0, rocks: null, around: () => [{ walls: all, solid: trees.flatMap((t) => [...t, 0.22]), d: { solid: parked.flat() } }] };
};
/** Drives east from x, z at so many km/h. input: what the driver does, or a function of the car that says it. */
function drive(what, kmh, { input = NONE, movers = [], secs = 5, fps = 30, wet = 0, aid = true, x = 0, z = 0, h = 0 } = {}) {
  const car = new Car(place(what), null), notes = [], hits = [], help = aid && new Aid(car, { note: (...n) => notes.push(n) });
  car.place(x, z, h), (car.v = kmh / 3.6);
  for (let k = 0; k < secs * fps; k++) {
    const wants = typeof input === 'function' ? input(car, k / fps) : input;
    for (const m of movers) (m.x += Math.cos(m.h) * m.v * (1 / fps)), (m.z += Math.sin(m.h) * m.v * (1 / fps));
    car.update(1 / fps, help ? help.drives(1 / fps, wants, wet, movers) : wants, wet, movers);
    hits.push(...car.hits.map((h) => ({ kind: h.kind, force: h.force })));
  }
  return { car, notes, hits, worst: Math.max(0, ...hits.map((h) => h.force)) };
}
const WALL = { walls: [[40, -20, 40, 20]] }, TREE = { trees: [[40, 0.6]] }, PARKED = { parked: [[40, 0.8, 0]] };
const ahead = (v) => [{ x: 40, z: 0, h: 0, v, len: 4.4 }];

test('it stops before a wall, a tree, a parked car and one that stands in the road, at any speed, on a wet road and with few pictures a second', () => {
  for (const [what, movers] of [[WALL], [TREE], [PARKED], [{}, () => ahead(0)]]) for (const kmh of [20, 35, 50, 80]) for (const wet of [0, 1]) for (const fps of [12, 30, 60]) {
    const said = `${JSON.stringify(what)} ${kmh} km/h, wet ${wet}, ${fps} fps`, from = { x: 30 - kmh * 0.6, wet, fps }, without = drive(what, kmh, { ...from, movers: movers?.(), aid: false }), { car, notes, worst } = drive(what, kmh, { ...from, movers: movers?.() });
    assert.ok(without.worst > 3.5, `${said}: without it ${without.worst}`);
    assert.ok(worst < 1.6, `${said}: ran into it at ${worst} m/s`);
    assert.equal(notes.length, 1, `${said}: ${JSON.stringify(notes)}`);
    assert.ok(car.x > 31.5 && notes[0][1].kmh <= 5, `${said}: and not long before it, ${car.x}`);
  }
});
test('also with the gas held down, and then the cab can still go up to it', () => {
  const { notes, worst, car } = drive(WALL, 30, { input: { ...NONE, gas: 1 }, secs: 8 });
  assert.ok(notes[0][1].gas && notes[0][1].for === 'wall' && notes[0][1].was > 30, JSON.stringify(notes));
  assert.ok(worst < 3.5 && car.x > 37.4, `${worst} ${car.x}`);
});
test('whoever brakes by themselves is left alone, and so is whoever turns away in time', () => {
  assert.deepEqual(drive(WALL, 40, { input: (car) => ({ ...NONE, brake: car.x > 20 ? 1 : 0 }) }).notes, []);
  const away = drive(TREE, 30, { input: (car) => ({ ...NONE, steer: car.x > 27 && car.x < 32 ? -1 : 0 }), secs: 4 });
  assert.deepEqual([away.notes, away.hits], [[], []]);
});
test('not for what stands beside the way, for a wall that one scrapes along, or for a car ahead that drives as well', () => {
  assert.deepEqual(drive({ trees: [[20, 1.6], [30, -1.6]], parked: [[40, 2.1, 0], [50, -2.1, 0]] }, 40, { secs: 6 }).notes, []);
  assert.deepEqual(drive({ walls: [[0, 3, 80, 3]] }, 40, { h: 0.08, secs: 6 }).notes, []);
  assert.deepEqual(drive({}, 40, { movers: ahead(10), secs: 4 }).notes, []);
});
test('a car that comes towards it, and one that crosses, are seen where they will be', () => {
  const towards = () => [{ x: 80, z: 0, h: Math.PI, v: 8, len: 4.4 }], crosses = () => [{ x: 40, z: -30, h: Math.PI / 2, v: 7.5, len: 4.4 }];
  assert.equal(drive({}, 30, { movers: towards(), secs: 6 }).notes[0][1].for, 'car');
  const met = drive({}, 36, { movers: crosses(), secs: 6 }), bare = drive({}, 36, { movers: crosses(), secs: 6, aid: false });
  assert.ok(met.worst < bare.worst, `${met.worst} and ${bare.worst}`);
});
test('looking ahead changes nothing for the others or for the cab', () => {
  const car = new Car(place(WALL), null), aid = new Aid(car, { note() {} }), m = { x: 34, z: 0, h: 0, v: 0, len: 4.4 };
  car.place(0, 0, 0), (car.v = 14);
  const { x, z, v, h, yaw, steer, gear } = car, was = JSON.stringify({ x, z, v, h, yaw, steer, gear, m });
  car.x = 20;
  aid.drives(0.03, NONE, 0, [m]);
  car.x = 0;
  assert.equal(JSON.stringify({ x: car.x, z: car.z, v: car.v, h: car.h, yaw: car.yaw, steer: car.steer, gear: car.gear, m }), was);
  assert.deepEqual(car.hits, []);
});
