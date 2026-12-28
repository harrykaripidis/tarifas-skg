// Phones and weak computers get the same models with fewer triangles: worked out by a worker (thin.js) while the rest is loading.
// If there is none, or it says nothing, the models stay as they are.
import * as THREE from 'three';
import { free } from './free.js';

let worker, last = 0, leaves;
const asked = new Map();
/** Nobody has asked it anything for so long: it goes, and the next who asks gets a new one. What meshoptimizer once took for its largest model, up to 190 MB, it does not give back as long as it lives. */
const REST = 3000;
function rest() {
  if (!asked.size) leaves = setTimeout(() => (worker?.terminate(), (worker = null)), REST);
}
/** out: the corners that are left for each of the errors (metres). apart: and in left, only what those corners need. Or null. */
function ask(g, errors, near, apart) {
  const all = {};
  for (const [k, { array, itemSize, normalized, isInstancedBufferAttribute: each }] of Object.entries(g.attributes)) if (!each) all[k] = { array, itemSize, normalized };
  return new Promise((ok) => {
    const id = ++last, end = setTimeout(() => done({ id }), 20e3);
    const done = (said) => (clearTimeout(end), asked.delete(id), clearTimeout(leaves), rest(), ok(said.out ? said : null));
    asked.set(id, done), clearTimeout(leaves);
    try {
      if (!worker) {
        worker = new Worker(new URL('./thin.worker.js', import.meta.url), { type: 'module' });
        worker.onmessage = ({ data }) => (data.error && console.warn('[thin]', data.error), asked.get(data.id)?.(data));
        worker.onerror = () => [...asked].forEach(([id, f]) => f({ id }));
      }
      worker.postMessage({ id, all, index: g.index?.array ?? null, errors, near, apart });
    } catch (e) {
      console.warn('[thin]', e.message);
      done({ id });
    }
  });
}
const attr = (index, g) => new THREE.BufferAttribute(g.attributes.position.count < 65536 ? new Uint16Array(index) : index, 1);
/** Nobody reads it again: once the card has it, our own copy can go. */
export function once(g) {
  for (const a of [...Object.values(g.attributes), g.index]) a?.onUpload(function () { this.array = null; });
}
/** Without the corners that no triangle needs any more. A card like the Mali of cheap phones works on four that lie side by side whenever one of them is needed, and after `ask` hardly two of those that are left do.
    The others stay in their order, so whoever knows a run of them (`runs`, cab/pack.js) finds it again. */
export function dense(g) {
  const { index: { array }, attributes, userData } = g, n = attributes.position.count, before = new Uint32Array(n + 1);
  for (const i of array) before[i + 1] = 1;
  for (let i = 0; i < n; i++) before[i + 1] += before[i];
  const left = before[n];
  if (left > n * 0.9) return g;
  g.dispose(); // the card has the old ones, if it has been drawn
  for (const [k, { array: was, itemSize: s, normalized }] of Object.entries(attributes)) {
    const now = new was.constructor(left * s);
    for (let i = 0; i < n; i++) if (before[i + 1] > before[i]) for (let c = 0; c < s; c++) now[before[i] * s + c] = was[i * s + c];
    g.setAttribute(k, new THREE.BufferAttribute(now, s, normalized));
  }
  g.setIndex(attr(Uint32Array.from(array, (i) => before[i]), g));
  for (const run of userData.runs ?? []) (run[2] = before[run[1] + run[2]] - before[run[1]]), (run[1] = before[run[1]]);
  return g;
}
const size = (g) => (g.index ?? g.attributes.position).count / 3;
const plain = (g) => !g.groups.length && g.drawRange.count === Infinity && Object.values(g.attributes).every((a) => a.array && !a.isInterleavedBufferAttribute && (a.isInstancedBufferAttribute || a.usage === THREE.StaticDrawUsage));

/** All that is in there, each model by itself. Nothing moves by more than `error` metres: what is smaller than that would be gone, unless it says that it is `whole`. */
export async function lighter(root, error) {
  const all = new Set(), shape = (g) => g.userData.shape ?? g; // of a thing with two sides (`lined` in cab/kit.js) one is enough
  root.traverse((o) => o.isMesh && !o.material.isShaderMaterial && !o.geometry.userData.whole && size(shape(o.geometry)) > 300 && plain(o.geometry) && all.add(o.geometry));
  await Promise.all([...all].map(async (g) => {
    const index = (await ask(shape(g), [error]))?.out[0];
    if (!index?.length) return;
    const { both, lined, shape: one = g } = g.userData;
    if (!one.userData.runs) return void g.setIndex(attr(both?.(index) ?? index, g)); // somebody bends it, and counts on every corner
    one.setIndex(attr(index, one));
    dense(one);
    if (one === g) return;
    const two = lined(one);
    g.dispose();
    for (const [k, a] of Object.entries(two.attributes)) g.setAttribute(k, a);
    g.setIndex(two.index).userData = Object.assign(g.userData, two.userData);
  }));
}

/** Many models in one mesh (street/kit.js). ids: which is which there. */
export async function lighterBatch(mesh, models, ids, error) {
  await Promise.all(Object.entries(models).map(async ([k, g]) => {
    if (size(g) < 200 || !g.index || !plain(g)) return;
    const index = (await ask(g, [error]))?.out[0];
    if (index?.length) mesh.setGeometryAt(ids[k], g.clone().setIndex(attr(index, g)));
  }));
}

const STEPS = [[0, 0.03], [110, 0.15], [430, 0.6], [1300, 2]]; // from so many metres on, so many metres of error: about a pixel of a phone
const LOOSE = { normal: 4, color: 1, wall: 4 };
/** A building that is seen from afar: the further away, the fewer. Nobody may read its corners afterwards. */
export async function ladder(m) {
  const g = m.geometry, { out, left } = (size(g) >= 800 && (await ask(g, STEPS.map(([, e]) => e), LOOSE, true))) || {};
  if (!out) return;
  const index = new Uint32Array(out.reduce((n, a) => n + a.length, 0)), from = [];
  let n = 0;
  for (const a of out) index.set(a, n), from.push([n, a.length]), (n += a.length);
  g.dispose(); // if it has been drawn already, the card lets go of the old corners
  free(...Object.values(g.attributes).map((a) => a.array));
  for (const [k, a] of Object.entries(left)) g.setAttribute(k, new THREE.BufferAttribute(a.array, a.itemSize, a.normalized));
  g.setIndex(attr(index, g));
  once(g);
  const at = g.boundingSphere.center.clone().add(m.position), r = g.boundingSphere.radius;
  const pick = (camera) => {
    const d = at.distanceTo(camera.position) - r;
    let k = STEPS.length - 1;
    while (k && d < STEPS[k][0]) k--;
    g.setDrawRange(...from[k]);
  };
  m.onBeforeRender = (r, scene, camera) => pick(camera);
  m.onBeforeShadow = (r, o, camera) => pick(camera);
  pick({ position: at });
}
