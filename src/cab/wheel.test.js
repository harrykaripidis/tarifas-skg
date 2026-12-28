// The wheel in the cab: it has some weight, comes back by itself when it is let go, and not like a machine. Somebody's own steering wheel has its own weight, and ours goes with it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Car } from './drive.js';

const cab = () => { const c = new Car({ H: () => 0, rocks: null, around: () => [] }, null); c.place(0, 0, 0); return c; };
/** From full lock at one speed: seconds until the wheel is nearly straight, and how far it swings past that, as a part of the lock. */
function back(kmh, steer, fps = 60) {
  const c = cab(), go = (steer) => ((c.v = kmh / 3.6), c.update(1 / fps, { gas: 0, brake: 0, steer }, 0, []));
  for (let t = 0; t < 2 * fps; t++) go(1);
  const lock = c.steer;
  let secs = 0, past = 0;
  for (let t = 1; t <= 3 * fps; t++) go(steer), !secs && c.steer < lock * 0.1 && (secs = t / fps), (past = Math.max(past, -c.steer / lock));
  return { secs, past, end: Math.abs(c.steer) / lock };
}

test('let go, it runs back by itself, faster at speed, and settles in the middle', () => {
  const [walk, town, road] = [6, 40, 80].map((v) => back(v, 0));
  assert.ok(walk.secs > town.secs * 1.4 && town.secs > road.secs, `${walk.secs}, ${town.secs}, ${road.secs} s`);
  for (const b of [walk, town, road]) assert.ok(b.past < 0.03 && b.end < 0.005, `${b.past} past the middle, ${b.end} left`);
});

test('and turned back by hand it is faster', () => assert.ok(back(40, -1).secs < back(40, 0).secs * 0.7));

test('at any frame rate', () => assert.ok(Math.abs(back(40, 0, 25).secs - back(40, 0, 120).secs) < 0.05));

test('a short press of a key only corrects the way, also at a walk', () => {
  const tap = (kmh, secs, before = 0) => {
    const c = cab(), go = (steer) => ((c.v = kmh / 3.6), c.update(1 / 60, { gas: 0, brake: 0, steer }, 0, []));
    for (let t = 0; t < before * 60; t++) go(1);
    for (let t = 0; t < 180; t++) go(0);
    const h = c.h;
    for (let t = 0; t < 180; t++) go(t < secs * 60 ? 1 : 0);
    return ((c.h - h) * 180) / Math.PI;
  };
  for (const v of [15, 25, 35, 50]) assert.ok(tap(v, 0.07) < 4 && tap(v, 0.12) < 7, `at ${v} km/h ${tap(v, 0.07).toFixed(1)} and ${tap(v, 0.12).toFixed(1)} degrees`);
  assert.ok(Math.abs(tap(35, 0.12, 2) - tap(35, 0.12)) < 0.3, 'and a long bend before it changes nothing');
});

test('a thumb and a steering wheel are followed at once, and theirs is not made to weigh twice', () => {
  /** Seconds until the cab turns two thirds as fast as it will, after a small turn at 40 km/h. */
  const secs = (by) => { const c = cab(), seen = []; for (let t = 0; t < 120; t++) (c.v = 40 / 3.6), c.update(1 / 60, { gas: 0, brake: 0, steer: 0.3, by }, 0, []), seen.push(c.yaw); return seen.findIndex((y) => y > seen.at(-1) * 0.66) / 60; };
  const [keys, thumb, wheel] = ['keys', 'thumb', 'wheel'].map(secs);
  assert.ok(wheel < 0.11 && thumb < 0.15 && keys < 0.21 && wheel < thumb && thumb < keys, `${wheel}, ${thumb}, ${keys} s`);
});
