// A green hill is hard to drive up, a street is not, and whoever is up there comes down again.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Car } from './drive.js';

/** A cab on a slope that rises to the east, so many metres from the nearest street, after some seconds. */
function on(slope, { aside = 16, secs = 12, v = 0, gas = 1, brake = 0, wet = 0, h = 0, manual = false, fps = 60 } = {}) {
  const car = new Car({ H: (x) => x * slope, rocks: null, around: () => [] }, { offRoad: () => aside > 0.25, aside: () => aside });
  car.manual = manual;
  car.place(0, 0, h);
  car.v = v;
  let top = 0, spin = 0;
  for (let k = 0; k < secs * fps; k++) car.update(1 / fps, { gas, brake, steer: 0 }, wet, []), (top = Math.max(top, car.x * slope)), (spin = Math.max(spin, car.spin));
  return { v: car.v * 3.6, top, spin, x: car.x };
}

test('a steep hillside cannot be driven up from standing, and a run-up only gets part of the way', () => {
  for (const manual of [false, true]) for (const wet of [0, 1]) for (const fps of [20, 60]) for (const slope of [0.25, 0.3, 0.4]) {
    const told = `${slope} ${wet ? 'wet' : 'dry'} ${manual ? 'by hand' : ''} ${fps}`, still = on(slope, { manual, wet, fps });
    assert.ok(still.top < 1 && still.spin > 0.2, `${told}: ${still.top} m up`);
    const ran = on(slope, { v: 14, manual, wet, fps });
    assert.ok(ran.top > 4 && ran.top < 20, `${told}: ${ran.top} m up with a run-up`);
  }
});
test('a gentle one can, but slower than a street', () => {
  const hill = on(0.15), street = on(0.15, { aside: 0 });
  assert.ok(hill.v > 25 && hill.v < street.v * 0.8, `${hill.v} and ${street.v} km/h`);
});
test('streets, the pavement beside them, and flat parks are as they were', () => {
  for (const slope of [0.1, 0.25]) assert.equal(on(slope, { aside: 2 }).x, on(slope, { aside: 0 }).x);
  assert.equal(on(0.05).x, on(0.05, { aside: 0 }).x);
});
test('everybody comes down: forwards, backwards, and slowly with the gas on', () => {
  for (const slope of [0.2, 0.3, 0.5]) for (const wet of [0, 1]) {
    assert.ok(on(slope, { h: Math.PI, wet, secs: 4 }).x < -15, 'nose down');
    assert.ok(on(slope, { gas: 0, brake: 1, wet, secs: 6 }).x < -10, 'in reverse');
    assert.ok(on(slope, { wet, secs: 20 }).v > -32, 'it slides, and does not fall');
  }
});
