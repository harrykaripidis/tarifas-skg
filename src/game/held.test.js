// A cab and one of the others that keep each other from driving on: the cab leans on it, and it waits for the cab. With the real physics of the cab, and what its page tells the city.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Car } from '../cab/drive.js';
import { BUS, Flow, LENS, LORRY, MOTO } from './flow.js';
import { Nav } from './nav.js';

/** One of them on an empty avenue that leads east, where it stands, and a cab `ahead` metres ahead of its middle and `aside` metres to its right that looks `h` radians to the right. gas: of its driver, at a second. ready: before every step.
    Gives back how far each of them has come after so many seconds. */
function meet(kind, { ahead, aside, h }, gas, secs, ready = () => {}) {
  const road = new Nav().read({ names: [['', '']], boundary: [], nodes: [[0, 0], [6000, 0]], edges: [[0, 1, 1, 0, 0, 74, 50, 1, 4, [0, 0, 6000, 0], 15, 0, 0]] }), flow = new Flow(road, 0), c = flow.make(flow.lane(road.edges[0], 1, 0), 150, { kind, think: 0 });
  const car = new Car({ H: () => 0, around: () => [] }, null), from = {};
  flow.plan(c), flow.add(c), (c.v = 0), car.place(c.x + ahead, c.z + aside, h), Object.assign(from, { x: c.x, cx: car.x, cz: car.z });
  for (let t = 0; t < secs; t += 0.1) {
    ready(c, t);
    const m = { x: c.x, z: c.z, h: c.h, v: c.v, len: c.len, hw: c.hw };
    for (let n = 0; n < 3; n++) car.update(1 / 30, { gas: gas(t), brake: 0, steer: 0 }, 0, [m]);
    if (m.struck) c.struck = m.struck; // as src/actors/traffic.js tells the city
    flow.cabs = [{ x: car.x, z: car.z, h: car.h, v: car.v, has: 0, want: 0 }];
    (flow.time += 0.1), flow.step(0.1, flow.cabs, 0);
  }
  return { others: c.x - from.x, cab: Math.hypot(car.x - from.cx, car.z - from.cz), car, c };
}
const always = () => 1, SIDE = Math.PI / 2;

test('whoever stands at a light drives on when it is green, also with a cab that pushes from behind all the time', () => {
  for (const kind of [0, LORRY, BUS, MOTO]) {
    const { others } = meet(kind, { ahead: -LENS[kind] / 2 - 4, aside: 0, h: 0 }, always, 30, (c, t) => { if (t < 15) (c.v = 0), (c.a = 0); });
    assert.ok(others > 40, `kind ${kind}: ${others.toFixed()} m in 15 s of green`);
  }
});
test('and still stops when somebody runs into it', () => {
  const { others } = meet(0, { ahead: -5, aside: 0, h: 0 }, (t) => (t < 0.8 ? 1 : 0), 2.4);
  assert.ok(others < 1, `${others.toFixed(1)} m`);
});
test('somebody with the nose of a cab in the side drives on, and the cab as well', () => {
  for (const kind of [0, LORRY, BUS, MOTO]) for (const h of [SIDE, -SIDE, 2, -2, 1.2, -1.2]) for (const back of [-0.6, 0, 0.6]) {
    const { others, cab } = meet(kind, { ahead: back, aside: -Math.sign(h) * 4.5, h }, always, 14);
    assert.ok(others > 15 && cab > 15, `kind ${kind}, a cab at ${h.toFixed(1)}, ${back} m ahead: ${others.toFixed(1)} and ${cab.toFixed(1)} m`);
  }
});
test('but nobody pushes a cab aside that stands across the way and does not lean on them: they wait, and go round it', () => {
  for (const kind of [0, BUS, MOTO]) for (const aside of [-1, 0, 1]) {
    const { cab, others } = meet(kind, { ahead: LENS[kind] / 2 + 5, aside, h: SIDE }, () => 0, 14);
    assert.ok(cab < 0.15 && others > 40, `kind ${kind}, ${aside} m aside: the cab ${cab.toFixed(1)} m, and that one ${others.toFixed(1)}`);
  }
});
test('a bus is as solid as it looks, from every side', () => {
  for (const [where, m] of [['side', { x: 30, z: 0, h: SIDE }], ['side, by its nose', { x: 30, z: -4.5, h: SIDE }], ['tail', { x: 36, z: 0, h: 0 }], ['nose', { x: 36, z: 0, h: Math.PI }]]) {
    const car = new Car({ H: () => 0, around: () => [] }, null), bus = { ...m, v: 0, len: LENS[BUS], hw: 1.27 };
    car.place(0, 0, 0), (car.v = 11);
    let worst = 0;
    for (let k = 0; k < 150; k++) car.update(1 / 30, { gas: 0.3, brake: 0, steer: 0 }, 0, [bus]), car.hits.forEach((h) => (worst = Math.max(worst, h.force)));
    assert.ok(worst > 8 && car.x < 28.5, `${where}: a blow of ${worst.toFixed(1)}, and the cab is at ${car.x.toFixed(1)}`);
  }
});
