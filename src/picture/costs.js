// What a slow phone spends its time on. None of them says how long its card takes, and a guess from the number of triangles was wrong: on the evening of 26 Dec 2026 they had a fifth fewer to draw and were no faster.
// So a phone tries it: for a dozen pictures it leaves one thing out that nobody misses for a second, or draws one thing once more where nobody sees it, then a dozen as always, and so on.
// The difference is what that thing costs there. It goes into the log (`costs`), and tells us what to take out of the picture.
import * as THREE from 'three';

/** Drawn once more, by themselves. none: a picture of the street with nothing in it, which has to be taken off all the others. rest: houses, shops, signs, hills and whatever is in none of them. */
export const APART = ['none', 'ground', 'trees', 'cars', 'people', 'rest'];
/** What nobody has told us about so far, and so comes first. small: all of the street in a picture so small that only its corners take time. calls: the same, with one triangle for each call. mips: the smaller copies of the street's picture. sent: as many numbers as all cars
    and people need in every picture, sent off for nothing (a card may still be drawing with those of the picture before, and then has to make room or wait). glow: only that of what comes after the cab. */
export const FIRST = ['small', 'calls', 'mips', 'sent', 'glow'];
/** Before all of them, and with nothing taken out or drawn twice. third: no picture begins while the card has three others to finish (ahead.js). In the night to 28 Dec 2026 phones tried it with two (ahead), and whether it helps to begin a picture without the screen asking for one (beat, soon.js). */
export const BEFORE = ['third'];
/** All that is drawn in a picture of its own. */
export const ALONE = [...APART, 'small', 'calls', 'sent'];
/** `shadows` and `mirror` are left out, the others are done twice: the cab, the haze and dark corners of the street, and all that comes after the cab. */
export const PARTS = [...BEFORE, ...FIRST, ...APART, 'cab', 'air', 'finish', 'shadows', 'mirror'];
const TURN = 12, LATE = 3; // pictures: until every shadow and the mirror have had their turn (view.js), and how far the card may be behind
const SIDES = [0, 1, 1, 0, 0, 1]; // as always, with it: so that a street which gets fuller, or a phone that gets warmer, counts as much for the one as for the other
const PAUSE = 9e3; // ms between two parts, and before the first
const LONG = 1000, AGAIN = 6; // ms: no phone that one can play on takes so long for a picture. And how many such pictures in a trial are too many
export const VISIT = 4; // parts at every visit: for a while of each it is slower than it need be

export const SLOW = 42; // ms: a phone that takes less for a picture has nothing to tell us
const STORE = 'tarifas-costs-2'; // the first ones were told on whatever level the phone was on its way down
/** The parts that this phone has told us about, with this one. */
export function told(part) {
  try {
    const all = [...(JSON.parse(localStorage.getItem(STORE)) ?? []), ...(part ? [part] : [])];
    if (part) localStorage.setItem(STORE, JSON.stringify(all));
    return all;
  } catch {
    return [];
  }
}

const shuffled = (all, chance) => all.map((v) => [chance(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

export class Costs {
  /** tell({ part, ms, page, calls, tris, late }): each as always and with it, tris in thousands, late only for `third`. begins(part): just before the first picture, ends: after the last, whatever came of it. known: parts that this phone has told us about before. */
  constructor({ tell, begins, ends, known = [], chance = Math.random, parts = [BEFORE, FIRST, PARTS.filter((p) => ![...BEFORE, ...FIRST].includes(p))].flatMap((all) => shuffled(all.filter((p) => !known.includes(p)), chance)).slice(0, VISIT) }) {
    Object.assign(this, { tell, begins, ends, parts, wait: PAUSE, now: null });
  }
  /** Something is being tried, so nothing of the time that it takes says how fast this phone is. */
  get on() {
    return !!this.now;
  }
  get over() {
    return !this.now && !this.parts.length;
  }
  /** What the next picture is without, or has twice. */
  get part() {
    return this.now && SIDES[this.now.side] ? this.now.part : null;
  }
  /** What is being tried, or comes next, is when a picture begins. That concerns whoever has much code of our own to run, however long a picture takes them. */
  get timing() {
    return BEFORE.includes(this.now?.part ?? this.parts[0]);
  }
  /** How late the card is with a picture is to be measured, with the trial and without. */
  get late() {
    return this.now?.part === 'third';
  }
  stop() {
    this.now = null;
    this.wait = PAUSE;
    this.ends?.();
  }
  /** ms: from the picture before the last to the last one, page: how many of them were ours, calls and tris: what it had to draw. fit: they drive, and the phone is slow. late: ms from the beginning of a picture until the card had finished it. */
  next(ms, page, calls, tris, fit = true, late = 0) {
    const { now } = this;
    if (!now) {
      if (!fit || !this.parts.length || (this.wait -= ms) > 0) return;
      this.now = { part: this.parts.shift(), side: 0, n: 0, again: 0, sum: [0, 0, 0, 0, 0], sums: [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]] };
      return this.begins?.(this.now.part);
    }
    const long = ms > LONG; // it was covered, or stood still for something else: this dozen does not count
    if (!fit || (long && ++now.again > AGAIN)) return this.stop(); // and this part is not known then
    if (++now.n > LATE) [ms, page, calls, tris, late].forEach((v, k) => (now.sum[k] += v));
    if (!long && now.n < LATE + TURN) return;
    if (!long) now.sum.forEach((v, k) => (now.sums[SIDES[now.side]][k] += v)), now.side++;
    now.n = 0;
    now.sum = [0, 0, 0, 0, 0];
    if (now.side < SIDES.length) return;
    const all = (TURN * SIDES.length) / 2, [m, p, c, t, l] = [0, 1, 2, 3, 4].map((k) => now.sums.map((s) => s[k] / all)), short = (l) => l.map((v) => Math.round(v * 10) / 10);
    this.stop();
    this.tell({ part: now.part, ms: short(m), page: short(p), calls: c.map(Math.round), tris: t.map((v) => Math.round(v / 1000)), ...(now.part === 'third' && { late: l.map(Math.round) }) });
  }
}

const LAYER = 10; // the first of the layers of three.js, one for each part of the street
/** The layer to look at for a part. */
export const layerOf = (part) => LAYER + APART.indexOf(part);
/** Puts whatever the camera sees in the street into the layer of its part, on top of those it is in. of: materials by part. always: what hides a part of the picture stays with each of them. */
export function sort(scene, camera, of, always = []) {
  const layer = new Map(Object.entries(of).flatMap(([part, all]) => all.map((m) => [m, layerOf(part)])));
  scene.traverse((o) => {
    if (o.isLight || always.includes(o)) APART.forEach((part) => o.layers.enable(layerOf(part))); // with other lights every shader would be another one
    else if (o.material && o.layers.test(camera.layers)) o.layers.enable(layer.get([o.material].flat()[0]) ?? layerOf('rest'));
  });
}

/** Until what it returns is called, everything is drawn with its first triangle alone, once. */
export function single(gl) {
  const { drawElements, drawArrays, drawElementsInstanced, drawArraysInstanced } = gl;
  gl.drawElements = (mode, n, type, at) => drawElements.call(gl, mode, Math.min(n, 3), type, at);
  gl.drawArrays = (mode, at, n) => drawArrays.call(gl, mode, at, Math.min(n, 3));
  gl.drawElementsInstanced = (mode, n, type, at) => drawElementsInstanced.call(gl, mode, Math.min(n, 3), type, at, 1);
  gl.drawArraysInstanced = (mode, at, n) => drawArraysInstanced.call(gl, mode, at, Math.min(n, 3), 1);
  const many = gl.getExtension('WEBGL_multi_draw'), all = many?.multiDrawElementsWEBGL; // that is one call as well, however many parts it has
  if (many) many.multiDrawElementsWEBGL = (mode, counts, from, type, starts, at, n) => all.call(many, mode, counts.slice(from, from + 1).fill(Math.min(counts[from], 3)), 0, type, starts, at, Math.min(n, 1));
  return () => (['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'].forEach((k) => delete gl[k]), many && delete many.multiDrawElementsWEBGL);
}

const ROWS = 200, SETS = 12, KINDS = 3; // about what eight kinds of cars and two of people come to: 36 lists, 3 KB each
/** Numbers for the card that change in every picture, and three calls that need them but draw nothing. */
export function sendings() {
  const names = Array.from({ length: SETS }, (_, k) => `n${k}`), all = new THREE.Group(), lists = [];
  const material = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    vertexShader: `attribute vec4 ${names.join()}; void main(){ gl_Position = vec4(3., 3., 3., 1.) + (${names.join(' + ')}) * 1e-6; }`, // outside of the picture
    fragmentShader: 'void main(){ gl_FragColor = vec4(0.); }',
  });
  for (let k = 0; k < KINDS; k++) {
    const geometry = new THREE.InstancedBufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
    geometry.instanceCount = ROWS;
    for (const n of names) geometry.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(ROWS * 4), 4).setUsage(THREE.DynamicDrawUsage)), lists.push(geometry.attributes[n]);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    all.add(mesh);
  }
  return { all, change: () => lists.forEach((l) => (l.needsUpdate = true)), dispose: () => (material.dispose(), all.children.forEach((m) => m.geometry.dispose())) };
}
