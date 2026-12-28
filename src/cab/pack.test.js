import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
globalThis.matchMedia ??= () => ({ matches: false });
globalThis.location ??= { search: '?q=light' };
globalThis.document ??= { body: { classList: { add() {} } }, createElement: () => ({ getContext: () => null, style: {} }), addEventListener() {} };
const { again, pack } = await import('./pack.js'), { lined, plain, sheer, sown, stuff, textured } = await import('./kit.js');

const facing = (g) => { // where each triangle looks, by the order of its corners
  const P = g.attributes.position, at = g.index.array, [a, b, c] = [0, 1, 2].map(() => new THREE.Vector3()), all = [];
  for (let i = 0; i < at.length; i += 3) a.fromBufferAttribute(P, at[i]), b.fromBufferAttribute(P, at[i + 1]), c.fromBufferAttribute(P, at[i + 2]), all.push(b.sub(a).cross(c.sub(a)).normalize().z);
  return all.map(Math.round);
};

test('a sheer part has a second side, and each looks where its light comes from', () => {
  const g = lined(new THREE.PlaneGeometry(1, 1)), N = g.attributes.normal;
  assert.deepEqual(facing(g), [1, 1, -1, -1]);
  for (const [i, z] of facing(g).entries()) for (const k of [0, 1, 2]) assert.equal(N.getZ(g.index.array[i * 3 + k]), z);
  assert.deepEqual(facing(lined(new THREE.PlaneGeometry(1, 1).toNonIndexed())), [1, 1, -1, -1]);
});

test('packing gives it to sheer parts alone', () => {
  const root = new THREE.Group();
  root.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sheer({ roughness: 1 })), new THREE.Mesh(new THREE.PlaneGeometry(1, 1), stuff({ roughness: 1 })));
  pack([root]);
  assert.deepEqual(root.children.map((m) => m.geometry.index.count / 3), [4, 2]);
});

test('stitches lie where they were sown', () => {
  const g = sown(new THREE.PlaneGeometry(1, 1), [1, 5].map((x) => new THREE.Matrix4().makeTranslation(x, 0, 0)));
  g.computeBoundingBox();
  assert.deepEqual([g.boundingBox.min.x, g.boundingBox.max.x, g.index.count], [0.5, 5.5, 12]);
});

test('parts of many materials become one, and each keeps its colour, its gloss, its grain and its dust; those with lacquer are another one', () => {
  const box = new THREE.BoxGeometry(1, 1, 1), root = new THREE.Group();
  const made = (color, roughness, metalness, tx) => textured(new THREE.MeshStandardMaterial({ color, roughness, metalness }), { grain: 'hide', joins: true, ...tx });
  const dark = made(0x050505, 1, 0, { size: 0.02, amount: 0.1, smudge: 0.2 }), metal = made(0x9a9da0, 0.4, 1, { size: 0.05 }), roof = made(0xaea89d, 1, 0, { joins: false }), cloth = made(0x5a564f, 1, 0, { grain: 'weave', dust: 0.4 }), lamp = plain({ color: 0xe06a10, roughness: 0.2, clearcoat: 0.6 }), seam = plain({ color: 0x9b9488, roughness: 0.9 });
  root.add(...[dark, metal, dark, roof, cloth, lamp, seam].map((m) => new THREE.Mesh(box, m)));
  pack([root]);
  assert.equal(root.children.length, 3);
  const [{ geometry: g, material }, , { geometry: { attributes: shiny }, material: lacquered }] = root.children, { aTone, aFeel, aMore } = g.attributes, at = (a, i) => [a.getX(i), a.getY(i), a.getZ(i), a.getW(i)];
  const near = (a, b, by) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < by, `${a} is not ${b}`));
  assert.equal(g.attributes.position.count, 120);
  assert.deepEqual([material.isMeshPhysicalMaterial, lacquered.clearcoat], [undefined, 1]);
  assert.deepEqual([0, 72, 96].map((i) => at(aMore, i).map((v, k) => (k ? +v.toFixed(2) : Math.round(v * 255)))), [[0, 0, 0, 0], [1, 0.4, 0, 0], [2, 0, 0, 0]]);
  near(at(shiny.aMore, 0), [2 / 255, 0, 0, 0.6], 1 / 255), near(at(shiny.aTone, 0), [...lamp.color.toArray(), 0.2], 1e-5), near(at(aFeel, 96), [0.9, 0, 0, 0], 1 / 255);
  assert.ok(![dark, metal].includes(material) && root.children[1].material === roof);
  for (const i of [0, 23, 48, 71]) near(at(aTone, i), [...dark.color.toArray(), 0.5], 1e-5), near(at(aFeel, i), [1, 0, 0.1, 0.2], 1 / 255);
  for (const i of [24, 47]) near(at(aTone, i), [...metal.color.toArray(), 0.2], 1e-5), near(at(aFeel, i), [0.4, 1, 0.4, 0.25], 1 / 255);
  // the finer cab dyes some of them, and the others stay as they are
  metal.color.set(0xbfa06c), (metal.roughness = 0.3), again(metal), again(roof);
  near(at(aTone, 47), [...metal.color.toArray(), 0.2], 1e-5), near(at(aFeel, 24), [0.3, 1, 0.4, 0.25], 1 / 255);
  for (const i of [23, 48]) near(at(aTone, i), [...dark.color.toArray(), 0.5], 1e-5);
});

test('corners that no triangle needs any more are left out, and the parts keep their places and still take a new colour', async () => {
  const { dense } = await import('../world/lean.js');
  const root = new THREE.Group(), made = (color) => textured(new THREE.MeshStandardMaterial({ color, roughness: 1 }), { joins: true, size: 0.02 });
  const [red, green, blue] = [0xff0000, 0x00ff00, 0x0000ff].map(made);
  root.add(...[red, green, blue, green].map((m, k) => new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1).translate(k * 5, 0, 0), m)));
  pack([root]);
  const [{ geometry: g }] = root.children, seen = () => Array.from(g.index.array, (i) => ['position', 'normal', 'aTone', 'aFeel'].flatMap((k) => Array.from({ length: g.attributes[k].itemSize }, (_, c) => g.attributes[k].getComponent(i, c))));
  g.setIndex([...g.index.array].filter((_, k) => Math.floor(k / 6) % 3 === 0)); // two sides of each box stay
  const before = seen();
  dense(g);
  assert.equal(g.attributes.position.count, 32);
  assert.ok(g.attributes.aTone.normalized && g.attributes.aTone.array instanceof Uint16Array);
  assert.deepEqual(seen(), before);
  green.color.set(0xffffff), again(green);
  for (let i = 0; i < 32; i++) {
    const box = Math.round(g.attributes.position.getX(i) / 5), to = [[1, 0, 0], [1, 1, 1], [0, 0, 1], [1, 1, 1]][box];
    assert.deepEqual([g.attributes.aTone.getX(i), g.attributes.aTone.getY(i), g.attributes.aTone.getZ(i)], to);
  }
  dense(g), assert.equal(g.attributes.position.count, 32);
});

test('a part that somebody bends stays by itself, but wears what the others do and takes a new colour too', () => {
  const root = new THREE.Group(), made = (color) => textured(new THREE.MeshStandardMaterial({ color }), { joins: true }), dash = made(0x222222), sleeve = made(0x5e6670), bent = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), sleeve), other = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), stuff({}));
  bent.userData.loose = other.userData.loose = true;
  root.add(bent, other, new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), dash));
  pack([root]);
  assert.deepEqual([root.children.length, bent.parent, bent.material === root.children[2].material, other.geometry.attributes.aTone], [3, root, true, undefined]);
  sleeve.color.set(0xff0000), again(sleeve);
  assert.deepEqual([bent.geometry.attributes.aTone.getX(5), bent.geometry.attributes.aTone.getY(5)], [1, 0]);
});
