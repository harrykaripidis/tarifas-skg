// The red lamps at the back of the others: who has them lit, how many, and where. Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Hazards } from './hazard.js';
import { MOTO } from '../game/flow.js';

const eye = { x: 0, z: 0 };
/** What is lit after one of them has been asked, each as [x, y, z, how brightly]. */
function lit(c, lamp, far = 20) {
  const h = new Hazards(new THREE.Scene()), car = { x: 20, z: 0, h: 0, kind: 0, len: 4.2, hw: 0.9, ...c };
  h.tail(car, new THREE.Matrix4().makeRotationY(-car.h).setPosition(car.x, 0, car.z), lamp, eye, far);
  return Array.from({ length: h.n }, (_, i) => [h.at.getX(i), h.at.getY(i), h.at.getZ(i), h.at.getW(i)]);
}

test('at night everybody has a red light at the back, and by day whoever brakes', () => {
  assert.equal(lit({}).length, 0);
  assert.equal(lit({ lights: 1 }).length, 2);
  assert.equal(lit({ lights: 1, kind: MOTO, len: 2 }).length, 1);
  assert.equal(lit({ brake: 1 }).length, 2);
  const [dim, bright] = [lit({ lights: 1 }), lit({ lights: 1, brake: 1 })].map(([l]) => l[3]);
  assert.ok(dim > 2 && bright > dim + 0.5, `${dim} and ${bright}`); // over 2 is red for the shader
});
test('they are at the end that drives ahead, where the shape has them', () => {
  for (const [x, y] of lit({ lights: 1 })) assert.ok(x > 17.8 && x < 18.1 && y > 0.6 && y < 1.1, `${x} ${y}`);
  assert.deepEqual(lit({ lights: 1, kind: MOTO }, [-1, 0.8, 0]).map((l) => l.slice(0, 3).map((v) => Math.round(v * 10) / 10)), [[19, 0.8, 0]]);
});
test('whoever comes towards the eye shows none, nor whoever is far away', () => {
  assert.equal(lit({ lights: 1, h: Math.PI }).length, 0);
  assert.equal(lit({ lights: 1 }, null, 300).length, 0);
});
