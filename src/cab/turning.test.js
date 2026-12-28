// What the driver sees of a turn: with a key, which puts the wheel all the way over at once, the street goes past hardly faster than the cab turns.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Car } from './drive.js';
import { Turning } from './turning.js';

const deg = 180 / Math.PI;
/** Holds a key for so many seconds at v km/h and lets go. The most that the cab and the view turn, in degrees a second, how fast the view swings back afterwards, and how far the head goes. */
function turn(v, held, fps = 60, steer = 1) {
  const car = new Car({ H: () => 0, rocks: null, around: () => [] }, { offRoad: () => false }), head = new Turning(), at = (yaw) => (car.h - yaw) * deg;
  car.place(0, 0, 0);
  const seen = { cab: 0, view: 0, back: 0, head: 0 };
  let was = 0, h = 0;
  for (let k = 0; k < (held + 3) * fps; k++) {
    const down = k < held * fps;
    car.v = v / 3.6;
    car.update(1 / fps, { gas: 0, brake: 0, steer: down ? steer : 0 }, 0, []);
    const yaw = head.update(1 / fps, car), now = at(yaw), by = (now - was) * fps * steer;
    seen.cab = Math.max(seen.cab, (car.h - h) * fps * deg * steer), seen.view = Math.max(seen.view, by), seen.head = Math.max(seen.head, Math.abs(yaw) * deg);
    if (k > (held + 0.3) * fps) seen.back = Math.max(seen.back, -by);
    (was = now), (h = car.h);
  }
  return { ...seen, rest: Math.abs(head.update(1 / fps, { steer: 0, yaw: 0 })) * deg };
}

test('at a corner the view turns with the cab, and does not swing back when the key comes up', () => {
  for (const fps of [20, 60]) for (const steer of [1, -1]) for (const [v, held] of [[8, 2], [20, 2], [30, 1.5], [50, 0.5]]) {
    const s = turn(v, held, fps, steer), told = `${v} km/h, ${fps} pictures: ${JSON.stringify(s)}`;
    assert.ok(s.view < s.cab + 8 && s.view > s.cab * 0.7, told);
    assert.ok(s.back < 8 && s.head < 11 && s.rest < 0.5, told);
  }
});

test('in a cab that stands still the head follows the wheel slowly, and still looks into the turn', () => {
  const s = turn(0, 1.5);
  assert.ok(s.view < 9 && s.back < 9, JSON.stringify(s));
  assert.ok(s.head > 6 && s.head < 10, JSON.stringify(s));
});

test('a short press to put the way right does not throw the view about', () => {
  const s = turn(50, 0.12);
  assert.ok(s.view < s.cab && s.back < 1, JSON.stringify(s));
});
