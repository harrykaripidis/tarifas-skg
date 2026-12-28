import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

Object.assign(globalThis, { location: { search: '?q=phone' }, matchMedia: () => ({ matches: false, addEventListener() {} }) });
const { bring, mend } = await import('./warm.js');

/** A graphics card that refuses what `refuses(name, n)` says, asked for the n-th time. It has three.js's way with programs: those with one name share one, for as long as somebody holds it. */
function card(refuses) {
  const programs = [], own = new Map(), asked = {}, busy = { now: 0, most: 0 };
  const properties = { get: (m) => own.get(m) ?? own.set(m, {}).get(m) };
  const compile = (list) => list.traverse(({ material: m }) => {
    const name = m.customProgramCacheKey(), mine = properties.get(m);
    if (mine.programs) return;
    let p = programs.find((q) => q.cacheKey === name);
    if (!p) {
      const well = !refuses(name, (asked[name] = (asked[name] ?? 0) + 1));
      programs.push((p = { cacheKey: name, users: 0, getUniforms() { p.diagnostics = { runnable: well }; } }));
    }
    p.users++;
    mine.programs = new Map([[name, p]]), (mine.currentProgram = p);
    m.addEventListener('dispose', function gone() {
      m.removeEventListener('dispose', gone), own.delete(m);
      if (!--p.users) programs.splice(programs.indexOf(p), 1);
    });
  });
  const compileAsync = async (list) => (compile(list), (busy.most = Math.max(busy.most, ++busy.now)), await new Promise((go) => setTimeout(go, 20)), busy.now--);
  return { programs, asked, busy, renderer: { properties, compile, compileAsync, info: { programs }, extensions: { has: () => true }, getRenderTarget: () => null, setRenderTarget() {}, initTexture() {}, getContext: () => ({ isContextLost: () => false }) } };
}
function street(...names) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(), all = names.map((name) => {
    const m = new THREE.MeshStandardMaterial();
    m.customProgramCacheKey = () => name;
    scene.add(new THREE.Mesh(new THREE.BufferGeometry(), m));
    return m;
  });
  return { all, worlds: () => [[null, scene, camera]] };
}
const breathe = (ms) => new Promise((go) => setTimeout(go, ms));
const hide = (all) => new Set(all.map((m) => ((m.visible = false), m)));

test('three at a time, and one at a time as soon as one has been refused. None of them is left out for that', async () => {
  const { programs, asked, busy, renderer } = card((name, n) => name === 'a' && n === 1), { all, worlds } = street(...'abcdefghijkl');
  let well, turn = 0;
  const rest = bring(renderer, worlds, hide(all), async () => {
    if (++turn === 7) well = mend(renderer, worlds, programs.find((p) => p.cacheKey === 'a'), null, rest), setTimeout(() => (busy.most = 0), 200);
  });
  await breathe(60);
  assert.equal(busy.most, 3);
  await rest;
  assert.equal(busy.most, 1);
  assert.equal(await well, true);
  assert.ok(all.every((m) => m.visible));
  assert.deepEqual(Object.values(asked), [2, ...Array(11).fill(1)]);
});

test('a refused shader is made anew for everything that wears it, and nothing else is touched', async () => {
  const { programs, asked, renderer } = card((name, n) => name === 'car' && n === 1), { all, worlds } = street('car', 'road', 'car', 'tree', 'house', 'lamp');
  await bring(renderer, worlds, hide(all));
  const [car, road, other] = all, was = programs.find((p) => p.cacheKey === 'car');
  let waits = 0;
  const well = mend(renderer, worlds, was, async () => void waits++, null);
  await null, await null;
  assert.deepEqual(all.map((m) => m.visible), [false, true, false, true, true, true]); // until it is there: nothing of it can be drawn
  assert.equal(await well, true);
  assert.ok(all.every((m) => m.visible));
  assert.notEqual(renderer.properties.get(car).currentProgram, was);
  assert.equal(renderer.properties.get(car).currentProgram, renderer.properties.get(other).currentProgram);
  assert.deepEqual([asked.car, asked.road, waits], [2, 1, 2]);
  assert.ok(road.visible);
});

test('a card that will not have it says so', async () => {
  const { programs, renderer } = card(() => true), { all, worlds } = street('car');
  await bring(renderer, worlds, hide(all));
  assert.equal(await mend(renderer, worlds, programs[0]), false);
});
