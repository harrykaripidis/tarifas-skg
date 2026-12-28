// Who of the people that hold something up is drawn.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';

const nothing = () => null;
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: nothing, setItem() {} }, document: { createElement: () => ({ getContext: nothing }) } });
globalThis.location = { search: '?q=high', href: 'http://x/', protocol: 'http:', host: 'x' };
const { Folk } = await import('./folk.js'), { look } = await import('../actors/people.js'), { near } = await import('../actors/body.js'), { Caller } = await import('./caller.js');

const folk = () => new Folk(new THREE.Scene(), { pool: { geo: near(), mesh: { material: new THREE.Material() } }, actors: [] }, 1), drawn = (f) => (f.update(1, 0, 0, 1), f.hold.p.mesh.count);
test('whoever holds something up is drawn, also on the way back to where they came from, and only who has left their place is not', () => {
  // on 27 December 2026 a cap and a machine hung in the air at the window: `off` was who is out of the way of a cab, and who is not there
  const f = folk(), man = f.add('hold', 3, 0, 0, 0);
  assert.equal(drawn(f), 1);
  man.off = true, assert.equal(drawn(f), 1);
  man.away = true, assert.equal(drawn(f), 0);
});
test('somebody who has been at the window with their hands full does not vanish when they turn round', () => {
  const f = folk(), k = { x: 1, y: 0, z: 1, h: 0, look: look(() => 0.4), phase: 0, stride: 0, wave: 0, home: [[3, 1], [5, 1]], way: [] };
  const c = Object.assign(Object.create(Caller.prototype), { st: { folk: f, t: 1, g: { people: f.people } }, g: { fares: { answers: { drop() {} } } }, who: [k], along: () => true });
  f.people.actors.push(k), c.hold(k, true), assert.equal(drawn(f), 1);
  c.leave(), assert.equal(drawn(f) + f.people.actors.length, 1);
});
