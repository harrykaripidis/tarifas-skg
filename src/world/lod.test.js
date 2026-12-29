import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { Lod, pooled, seen, Sight } from './lod.js';

const near = new THREE.BoxGeometry(2, 3, 2), afar = new THREE.BoxGeometry(2, 3, 2), mat = new THREE.MeshBasicMaterial(), m = new THREE.Matrix4(), v = new THREE.Vector3();
/** Four chunks round a crossing, with things all over them, each of its own colour. */
function town(steps = [[near, 40, 60]], extras = { color: 3 }, coarse = false) {
  const scene = new THREE.Scene(), lod = new Lod(scene, steps, mat, extras, undefined, coarse), chunks = [], all = [];
  for (const [ox, oz] of [[0, 0], [-250, 0], [0, -250], [-250, -250]]) {
    const n = 90, mesh = new THREE.InstancedMesh(afar, mat, n), group = new THREE.Group();
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    for (let k = 0; k < n; k++) {
      const x = ((k * 97 + ox) % 250 + 250) % 250, z = (k * 61 + 13) % 250, id = all.length;
      mesh.setMatrixAt(k, m.makeScale(1 + (k % 3) / 4, 1, 1).setPosition(x, 1, z)), mesh.instanceColor.setXYZ(k, id, 0, 0);
      all.push({ id, x: x + ox, z: z + oz });
    }
    mesh.computeBoundingSphere();
    group.position.set(ox, 0, oz), group.add(mesh), scene.add(group);
    chunks.push({ mesh, ox, oz, drop: lod.add(mesh, ox, oz, extras.color ? { color: mesh.instanceColor.array } : {}) });
  }
  return { lod, chunks, all, sight: new Sight([lod]) };
}
const eye = (x, z, yaw, { pitch = 0, fov = 60, aspect = 0.5, far = 420 } = {}) => {
  const c = new THREE.PerspectiveCamera(fov, aspect, 0.1, far);
  c.position.set(x, 1.3, z), c.lookAt(x + Math.cos(yaw), 1.3 + Math.tan(pitch), z + Math.sin(yaw)), c.updateMatrixWorld();
  return c;
};
/** What the n first of a mesh are, as the card would draw them. */
const drawn = ({ lod, chunks }, n) => [...chunks.map((c) => [c.mesh, c.ox, c.oz]), ...lod.steps.map((s) => [s.mesh, 0, 0])].flatMap(([mesh, ox, oz]) =>
  Array.from({ length: mesh.visible ? n(mesh) : 0 }, (_, k) => ({ id: mesh.instanceColor.getX(k), x: mesh.instanceMatrix.array[k * 16 + 12] + ox, z: mesh.instanceMatrix.array[k * 16 + 14] + oz })));
const sees = (camera, { x, z }) => { v.set(x, 1, z).applyMatrix4(camera.matrixWorldInverse); const d = -v.z; v.applyMatrix4(camera.projectionMatrix); return d > 0 && d < camera.far && Math.abs(v.x) < 1; };
const street = (mesh) => (mesh.onBeforeRender(), mesh.count), shade = (mesh) => (mesh.onBeforeShadow(), mesh.count);

test('all that is in the picture is drawn, once and where it stands, and most of the rest is not', () => {
  const t = town(), mirror = { fov: 17, aspect: 3.3, far: 240 };
  let most = 0;
  for (let k = 0; k < 160; k++) {
    // round the crossing and up and down, with the cab now fast and now slow
    const x = Math.sin(k / 9) * 60, z = k * 1.3 - 100, yaw = k * 0.05 + Math.sin(k / 5), front = eye(x, z, yaw, { pitch: Math.sin(k) * 0.2, aspect: k % 40 > 30 ? 2 : 0.5 }), rear = eye(x, z, yaw + Math.PI, mirror);
    t.lod.update(x, z), t.sight.look(front, rear);
    const now = drawn(t, street), ids = new Set(now.map((o) => o.id));
    assert.equal(ids.size, now.length, 'one of them twice');
    for (const o of now) assert.ok(Math.abs(o.x - t.all[o.id].x) + Math.abs(o.z - t.all[o.id].z) < 1e-3, 'somebody else’s colour');
    for (const o of t.all) assert.ok(!sees(front, o) || ids.has(o.id), `${o.id} is missing at ${k}`);
    if (k % 40 < 30) most = Math.max(most, now.length);
    t.sight.mirror(true);
    const back = new Set(drawn(t, street).map((o) => o.id));
    for (const o of t.all) assert.ok(!sees(rear, o) || back.has(o.id), `${o.id} is missing in the mirror at ${k}`);
    t.sight.mirror(false), assert.equal(drawn(t, street).length, now.length);
    t.sight.shadows(), assert.equal(new Set(drawn(t, shade).map((o) => o.id)).size, t.all.length, 'everything throws its shadow');
  }
  assert.ok(most < t.all.length * 0.45, `${most} of ${t.all.length}`);
});
test('where shadows are short, only what stands near the picture throws one, and nobody misses those that would have been in it', () => {
  const t = town(), throws = 1.5, sight = new Sight([t.lod], () => throws), mirror = { fov: 17, aspect: 3.3, far: 240 };
  let most = 0;
  for (let k = 0; k < 160; k++) {
    const x = Math.sin(k / 9) * 60, z = k * 1.3 - 100, yaw = k * 0.05 + Math.sin(k / 5), front = eye(x, z, yaw), rear = eye(x, z, yaw + Math.PI, mirror);
    t.lod.update(x, z), sight.look(front, rear), sight.shadows();
    const now = drawn(t, shade), ids = new Set(now.map((o) => o.id));
    assert.equal(ids.size, now.length, 'one of them twice');
    for (const o of now) assert.ok(Math.abs(o.x - t.all[o.id].x) + Math.abs(o.z - t.all[o.id].z) < 1e-3, 'somebody else’s colour');
    // the sun can stand anywhere: a thing is three metres high, and the tip of its shadow that far away on any side
    for (const o of t.all) for (let a = 0; a < 6; a++) assert.ok(!sees(front, { x: o.x + Math.cos(a) * 3 * throws, z: o.z + Math.sin(a) * 3 * throws }) || ids.has(o.id), `the shadow of ${o.id} is missing at ${k}`);
    most = Math.max(most, now.length);
  }
  assert.ok(most < t.all.length * 0.75, `${most} of ${t.all.length}`);
});
test('with a pool for all chunks everything is still drawn once and where it stands, in one call for each model', () => {
  for (const [steps, coarse] of [[[[near, 40, 60], pooled(afar, 400, { rings: 7 })], false], [[pooled(afar, 400, { rings: 7 })], true]]) {
    const t = town(steps, { color: 3 }, coarse), mirror = { fov: 17, aspect: 3.3, far: 240 };
    for (let k = 0; k < 160; k++) {
      const x = Math.sin(k / 9) * 60, z = k * 2.6 - 200, yaw = k * 0.05 + Math.sin(k / 5), front = eye(x, z, yaw, { pitch: Math.sin(k) * 0.2 }), rear = eye(x, z, yaw + Math.PI, mirror);
      t.lod.update(x, z), t.sight.look(front, rear);
      for (const { mesh } of t.chunks) assert.ok(!mesh.visible, 'a chunk draws its own');
      const now = drawn(t, street), ids = new Set(now.map((o) => o.id));
      assert.equal(ids.size, now.length, 'one of them twice');
      for (const o of now) assert.ok(Math.abs(o.x - t.all[o.id].x) + Math.abs(o.z - t.all[o.id].z) < 1e-3, 'somebody else’s colour');
      for (const o of t.all) assert.ok(!sees(front, o) || ids.has(o.id), `${o.id} is missing at ${k}`);
      t.sight.mirror(true);
      const back = new Set(drawn(t, street).map((o) => o.id));
      for (const o of t.all) assert.ok(!sees(rear, o) || back.has(o.id), `${o.id} is missing in the mirror at ${k}`);
      t.sight.mirror(false), t.sight.shadows(), assert.equal(new Set(drawn(t, shade).map((o) => o.id)).size, t.all.length, 'everything throws its shadow');
    }
  }
});
test('a pool that is only for the driver leaves the mirror and the shadows to the chunks, and grows until all of them have room', () => {
  for (const steps of [[[near, 40, 60], seen(afar, 50)], [seen(afar, 50)]]) {
    const t = town(steps), mirror = { fov: 17, aspect: 3.3, far: 240 }, pool = t.lod.steps.at(-1).mesh;
    for (let k = 0; k < 160; k++) {
      const x = Math.sin(k / 9) * 60, z = k * 2.6 - 200, yaw = k * 0.05 + Math.sin(k / 5), front = eye(x, z, yaw, { pitch: Math.sin(k) * 0.2 }), rear = eye(x, z, yaw + Math.PI, mirror);
      t.lod.update(x, z), t.sight.look(front, rear);
      for (const { mesh } of t.chunks) assert.ok(!mesh.visible, 'a chunk is in the picture');
      const now = drawn(t, street), ids = new Set(now.map((o) => o.id));
      assert.equal(ids.size, now.length, 'one of them twice');
      for (const o of now) assert.ok(Math.abs(o.x - t.all[o.id].x) + Math.abs(o.z - t.all[o.id].z) < 1e-3, 'somebody else’s colour');
      for (const o of t.all) assert.ok(!sees(front, o) || ids.has(o.id), `${o.id} is missing at ${k}`);
      t.sight.mirror(true);
      assert.ok(!pool.visible, 'the pool is in the mirror');
      const back = new Set(drawn(t, street).map((o) => o.id));
      for (const o of t.all) assert.ok(!sees(rear, o) || back.has(o.id), `${o.id} is missing in the mirror at ${k}`);
      t.sight.shadows();
      assert.ok(!pool.visible, 'the pool throws a shadow');
      const shades = drawn(t, shade);
      assert.equal(shades.length, t.all.length), assert.equal(new Set(shades.map((o) => o.id)).size, t.all.length, 'everything throws its shadow');
    }
    for (const { mesh, geo, apart } of t.lod.steps) assert.equal(mesh.geometry === geo, !apart, 'only the pool has a copy for each of three pictures');
  }
});
test('what a pool has no room for is drawn by its chunk, and a chunk that is hidden is in no pool', () => {
  const t = town([pooled(afar, 200)]), look = (k) => (t.lod.update(k, 0), t.sight.look(eye(k, 0, 0, { pitch: 1.3, far: 1000 }), eye(k, 0, 3)), drawn(t, street).map((o) => o.id));
  assert.deepEqual(look(0).sort((a, b) => a - b), t.all.map((o) => o.id));
  assert.equal(t.chunks.filter((c) => c.mesh.visible).length, 2, 'two of them had room');
  t.chunks[0].mesh.away = t.lod.dirty = true;
  assert.deepEqual(look(1).sort((a, b) => a - b), t.all.map((o) => o.id).filter((id) => id >= 90));
  t.chunks[0].mesh.away = false, t.lod.dirty = true;
  assert.equal(look(2).length, t.all.length);
  t.chunks.splice(1, 1)[0].drop();
  assert.equal(look(3).length, 270);
});
test('nothing is sent to the card while the cab stands, and a chunk that goes takes its own away', () => {
  const t = town(), a = eye(0, 0, 0), b = eye(0, 0, Math.PI), sent = () => [...t.chunks.map((c) => c.mesh), t.lod.steps[0].mesh].reduce((n, q) => n + q.instanceMatrix.version, 0);
  t.lod.update(0, 0), t.sight.look(a, b);
  const was = sent();
  for (let k = 0; k < 9; k++) t.lod.update(k / 4, 0), t.sight.look(eye(k / 4, 0, k / 100), eye(k / 4, 0, Math.PI + k / 100));
  assert.equal(sent(), was);
  assert.ok(t.lod.steps[0].mesh.upTo[2] > 0);
  t.chunks.shift().drop(), t.lod.update(1, 0), t.sight.look(a, b);
  for (const o of drawn(t, street)) assert.ok(o.id >= 90);
});
test('without better models there is only the order, and whoever looks at the sky has everything in view', () => {
  const t = town([]);
  t.lod.update(0, 0), t.sight.look(eye(0, 0, 0, { far: 1000 }), eye(0, 0, 3));
  assert.ok(drawn(t, street).length < 200);
  t.sight.look(eye(0, 0, 0, { pitch: 1.3, far: 1000 }), eye(0, 0, 3));
  assert.equal(drawn(t, street).length, t.all.length);
});
test('who stands where is in userData.src, whatever order they are drawn in', () => {
  const t = town();
  let moved = 0;
  for (let k = 0; k < 6; k++) {
    t.lod.update(k * 8, 0), t.sight.look(eye(k * 8, 0, k), eye(k * 8, 0, k + Math.PI));
    t.chunks.forEach(({ mesh, ox, oz }, c) => {
      const S = mesh.userData.src, M = mesh.instanceMatrix.array;
      for (let i = 0; i < 90; i++) {
        const o = t.all[c * 90 + i];
        assert.ok(Math.abs(S[i * 16 + 12] + ox - o.x) + Math.abs(S[i * 16 + 14] + oz - o.z) < 1e-3);
        if (Math.abs(M[i * 16 + 12] - S[i * 16 + 12]) > 1e-3) moved++;
      }
    });
  }
  assert.ok(moved > 100, 'the order of drawing never changed');
});
test('a colour that only the light ones have goes with them', () => {
  const scene = new THREE.Scene(), lod = new Lod(scene, [[near, 40, 60]], mat, { paint: 1 }), n = 90, mesh = new THREE.InstancedMesh(afar, mat, n), sight = new Sight([lod]), paint = new Float32Array(n);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
  for (let k = 0; k < n; k++) mesh.setMatrixAt(k, m.makeTranslation((k * 97) % 250, 1, (k * 61) % 250)), mesh.instanceColor.setX(k, k), (paint[k] = k);
  mesh.computeBoundingSphere(), scene.add(mesh), lod.add(mesh, 0, 0, { paint });
  lod.update(60, 60), sight.look(eye(60, 60, 0), eye(60, 60, Math.PI));
  const [{ mesh: better }] = lod.steps, is = (o, k, id) => assert.ok(Math.abs(o.instanceMatrix.array[k * 16 + 12] - ((id * 97) % 250)) + Math.abs(o.instanceMatrix.array[k * 16 + 14] - ((id * 61) % 250)) < 1e-3);
  assert.ok(better.upTo[2] > 3 && !better.instanceColor && !afar.attributes.paint);
  for (let k = 0; k < better.upTo[2]; k++) is(better, k, better.geometry.attributes.paint.getX(k));
  for (let k = 0; k < n; k++) is(mesh, k, mesh.instanceColor.getX(k));
});
