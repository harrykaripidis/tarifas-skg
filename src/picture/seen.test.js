import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { onlySeen } from './seen.js';

const street = () => { const s = new THREE.Scene(); s.matrixAutoUpdate = false; onlySeen(s); return s; }, at = (o) => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).toArray();

test('what is hidden is where it was put, and where it is once it is shown again', () => {
  const scene = street(), o = new THREE.Group(), leaf = new THREE.Object3D();
  o.position.set(1, 2, 3), leaf.position.set(1, 0, 0), o.add(leaf), scene.add(o);
  o.visible = false;
  scene.updateMatrixWorld();
  assert.deepEqual([at(o), at(leaf)], [[1, 2, 3], [2, 2, 3]]);
  o.position.set(5, 0, 0);
  scene.updateMatrixWorld();
  assert.deepEqual(at(leaf), [2, 2, 3], 'nobody asked for it');
  o.visible = true;
  scene.updateMatrixWorld();
  assert.deepEqual([at(o), at(leaf)], [[5, 0, 0], [6, 0, 0]]);
});

test('if the whole street moves, all of it does', () => {
  const scene = street(), o = new THREE.Object3D();
  o.visible = false, scene.add(o), scene.updateMatrixWorld();
  scene.position.set(7, 0, 0), scene.updateMatrix(), (scene.matrixWorldNeedsUpdate = true), scene.updateMatrixWorld();
  assert.deepEqual(at(o), [7, 0, 0]);
});
