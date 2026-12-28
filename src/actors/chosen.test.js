// Which of the other cars a weak phone draws, when it cannot draw them all (traffic.js).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';

Object.assign(globalThis, { location: { search: '?q=phone' }, matchMedia: () => ({ matches: false, addEventListener() {} }) });
const { Traffic, matters } = await import('./traffic.js'), { LEVELS } = await import('../level.js');

/** A jam: we stand in it, heading along x, with others in both lanes beside us and behind, and the road ahead is free but for one car. */
const at = (x, z) => ({ x, z, h: 0 }), jam = [], ahead = at(60, 0), follower = at(-9, 0);
for (let k = -7; k < 4; k++) for (const z of [-6.4, -3.2, 3.2, 6.4]) jam.push(at(k * 6, z));
for (let k = 3; k < 8; k++) jam.push(at(-6 * k, 0));
const eye = at(0, 0), cars = [...jam, follower, ahead];
/** What is drawn of them. turned: which way the driver looks, in degrees to the right. */
function drawn(most, turned = 0) {
  const camera = new THREE.PerspectiveCamera(50, 2.2);
  camera.position.set(0, 1.2, 0), camera.rotation.set(0, -Math.PI / 2 - (turned * Math.PI) / 180, 0), camera.updateMatrixWorld();
  return Traffic.prototype.choose.call({ camera, cars, most }, eye);
}

test('somebody ahead on our own road is there on the weakest phone, however many stand beside us and behind', () => {
  const r = drawn(LEVELS.bare.cars);
  assert.ok(cars.length > LEVELS.bare.cars && r.length === LEVELS.bare.cars && r.includes(ahead) && r.includes(follower));
});
test('whoever looks back sees who is there', () => {
  const back = drawn(16, 180).filter((c) => c.x < 0 && Math.abs(c.z) < 4).length, before = drawn(16).filter((c) => c.x < 0 && Math.abs(c.z) < 4).length;
  assert.ok(back > before, `${before} -> ${back}`);
});
test('with room for all of them nobody is left out', () => assert.equal(drawn(100).length, cars.filter((c) => Math.hypot(c.x, c.z) < 45 || c.x > 0).length));
test('nearer is more, ahead is more than behind, and our own lane more than the pavement', () => {
  assert.ok(matters(20, 0) < matters(40, 0) && matters(40, 0) < matters(-30, 0) && matters(30, 2) < matters(30, 20) && matters(-10, 0) < matters(-10, 8));
});
