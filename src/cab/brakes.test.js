// The handbrake stays on, and with a steering wheel the brake only brakes.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Handbrake, Pedal } from './brakes.js';
import { Car } from './drive.js';

const DT = 1 / 60;
/** A cab on a road that climbs by `grade`. */
function cab(grade = 0) {
  const c = new Car({ H: (x) => x * grade, rocks: null, around: () => [] }, null);
  return c.place(0, 0, 0), c;
}
const drive = (c, secs, input) => { for (let t = 0; t < secs; t += DT) c.update(DT, { gas: 0, brake: 0, steer: 0, ...(typeof input === 'function' ? input() : input) }, 0, []); };

test('pulled while the cab stands or creeps it stays on, until it is pressed again or somebody gives gas', () => {
  const h = new Handbrake();
  assert.ok(h.press(0, 0)), h.update(0), assert.ok(h.on);
  assert.ok(!h.press(0, 0));
  assert.ok(h.press(-1.5, 0)), h.update(0.05), assert.ok(h.on, 'a worn pedal is no gas'), h.update(0.5), assert.ok(!h.on);
});
test('at speed, or with the gas down, it only holds while it is held, as before', () => {
  const h = new Handbrake();
  assert.ok(!h.press(8, 0) && !h.press(-5, 0) && !h.press(0, 1));
});
test('with it on the cab stays on a steep street, also with the brake pressed', () => {
  for (const grade of [0.15, -0.15]) for (const brake of [0, 1]) {
    const c = cab(grade);
    drive(c, 5, { hand: true, stay: true, brake }), assert.ok(Math.abs(c.x) < 0.01, `${grade}, ${brake}: ${c.x}`);
  }
});

/** With the pedal of a wheel, as main.js does it. foot(t): how far it is down. */
function wheel(c, secs, foot) {
  const p = new Pedal();
  let t = 0, least = 0, waited = false;
  drive(c, secs, () => (p.update(DT, foot((t += DT)), c.v), (least = Math.min(least, c.v)), (waited ||= p.waits), { brake: foot(t), stay: !p.back }));
  return { least, waited };
}
test('whoever brakes with a wheel stops and stands there, however long the foot stays down, and also when it comes down again', () => {
  const c = cab();
  c.v = 14;
  const { least, waited } = wheel(c, 14, (t) => +(t < 6 || (t > 8 && t < 12)));
  assert.ok(least > -0.01, `${least} m/s`), assert.ok(waited);
});
test('nor when they pump the pedal until it stands', () => {
  const c = cab();
  c.v = 8;
  assert.ok(wheel(c, 5, (t) => +(t % 0.5 < 0.35 && t < 1.4) || +(t > 1.5)).least > -0.01);
});
test('two quick presses go backwards for as long as the second one holds, and the next one brakes', () => {
  const c = cab(), { least } = wheel(c, 3, (t) => +((t > 0.1 && t < 0.25) || t > 0.4));
  assert.ok(least < -3, `${least} m/s`), assert.ok(c.v < -3);
  wheel(c, 2, (t) => +(t > 0.3)), assert.equal(Math.abs(c.v), 0);
});
