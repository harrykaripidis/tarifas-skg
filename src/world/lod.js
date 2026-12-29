// Detailed models only where they can be seen: instances near the player move from their chunk's light mesh
// into shared pools of better models, and back again as the player drives on.
// And of all of them only those are drawn that are in the picture: a phone held upright shows a sixth of what stands round the cab, and its card worked on every corner of the rest.
// The light models of all chunks are in one pool as well: every call costs more than what it draws. On a phone with their shadows (`pooled`), elsewhere without (`seen`).
import * as THREE from 'three';
import { together } from '../actors/together.js';
import { casts, CLOSE, MIDDLE } from './rings.js';

/** The last step of a Lod on a phone (SMALL in level.js): the light model itself, with no end to how far it reaches. Then the meshes of the chunks draw nothing, unless there are more than cap. rings: into which it throws shadows. */
export const pooled = (geo, cap, { rings = 0, receive = true, ...of } = {}) => [geo, Infinity, cap, , { rings, receive, ...of }];
/** The same where there is time for finer shadows: the pool is only for what the driver sees. Shadows and the mirror are for the chunks, or each ring of shadows would draw what stands in all the others too, and the mirror all that lies ahead. cap: to begin with, it grows with what the chunks bring. */
export const seen = (geo, cap, of) => pooled(geo, cap, { ...of, rings: 0, apart: true });
/** Whether one step draws all of a chunk, and all of it in the same pictures. */
const whole = (g) => g.same > 0 && g.all >= 0;

/** So many metres the player drives before we look again who is near. */
export const STRIDE = 4;
const TURN = 0.14; // and so far, in radians, the eyes turn before we look again who is in the picture

const v = new THREE.Vector3(), round = (a) => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
/** What a camera has in view, seen from above: where it is, where it looks, and how far to each side. Somewhat more than that, so that it stays true until it has gone STRIDE metres or turned by TURN. */
export function view({ position, quaternion, projectionMatrix: { elements: e }, far }) {
  v.set(0, 0, -1).applyQuaternion(quaternion);
  const yaw = Math.atan2(v.z, v.x);
  let half = 0;
  for (const i of [-1, 1]) for (const j of [-1, 1]) v.set(i / e[0], j / e[5], -1).applyQuaternion(quaternion), (half = Math.max(half, round(Math.atan2(v.z, v.x) - yaw)));
  const wide = half + TURN > 1.5; // nearly half of the world or more, or it looks at the sky or its feet: then all of it counts
  return { x: position.x, z: position.z, yaw, half, far: wide ? 1e9 : far / Math.cos(half), fx: Math.cos(yaw), fz: Math.sin(yaw), sin: wide ? 0 : Math.sin(half + TURN), cos: wide ? 0 : Math.cos(half + TURN) };
}
/** Whether `was` is still true for that camera. */
const holds = (was, now) => Math.hypot(was.x - now.x, was.z - now.z) + Math.max(0, now.far - was.far) < STRIDE && round(was.yaw - now.yaw) + Math.max(0, now.half - was.half) < TURN;
/** Metres from the nearer edge of what it has in view, inwards. All that is above -(how wide a thing is + STRIDE) may be in the picture. */
export function inside(o, x, z) {
  const u = x - o.x, w = z - o.z, ahead = u * o.fx + w * o.fz;
  return Math.min(ahead * o.sin - Math.abs(w * o.fx - u * o.fz) * o.cos, o.far - Math.hypot(u, w));
}

// In what order the instances of a mesh lie: those in the picture, then those in the mirror, then those that only throw a shadow into it, then those too far off even for that, and last those that
// a better model stands in for. So each of these pictures needs only as many of them, from the first one on.
const FRONT = 0, REST = 2, AWAY = 3, OUT = 4;
export const REAR = 1;
let picture = FRONT;
function drawn() { this.count = this.upTo[picture]; }
function shaded() { this.count = this.upTo[REST]; }
function lies(mesh) {
  mesh.upTo = [mesh.count, mesh.count, mesh.count];
  mesh.onBeforeRender = drawn;
  mesh.onBeforeShadow = shaded;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
}
/** How far the corners of a shape are from its middle. */
const wide = (g) => (g.boundingSphere || g.computeBoundingSphere(), g.boundingSphere.radius + g.boundingSphere.center.length());

/** Whether the steps have anything to draw for this chunk. */
const counts = (g) => g.hid && g.all !== AWAY && !g.mesh.away;

/** All the Lods of the city, as the pictures of one moment want them. */
export class Sight {
  /** throws: how many metres of shadow a metre of height throws, asked before each picture. Without it everything out there throws one that may be seen. */
  constructor(lods, throws = () => Infinity) {
    Object.assign(this, { lods, throws, was: [] });
  }
  /** Before each picture. front, rear: the cameras of the driver and of the mirror. */
  look(front, rear) {
    const now = [view(front), view(rear)], moved = !this.was.length || now.some((o, k) => !holds(this.was[k], o));
    if (moved) this.was = now;
    for (const l of this.lods) l.sort?.(this.was, moved, this.throws());
    this.show(FRONT);
  }
  /** Which picture is next. An empty mesh would cost a call. */
  show(which) {
    picture = which;
    for (const l of this.lods) l.show?.(which);
  }
  mirror(on) { this.show(on ? REAR : FRONT); }
  /** The shadows of a picture are drawn once it is clear what will be in it. */
  shadows() { for (const l of this.lods) l.show?.(REST); }
}

export class Lod {
  /** steps: [model, how far it reaches, how many at most, for which of them], the best one first. The last is asked with a number for each, and is not needed when a model is for all.
      A step can have a number and a material of its own, [..., { of, mat }]: then add() is told for every instance which of the numbers it is, and only those steps are for it. Their models are not copied: somebody may still give them a finer shape. wears: which of the extras its material knows, if not all.
      None at all: there is only what each chunk has. One that reaches Infinity (`pooled`) takes in all whose light mesh is of its material and that no other step stands in for.
      extras: per-instance attributes and their sizes; `color` means the mesh's own instance colour. shade: what draws their shadows, if not the usual.
      coarse: a chunk is in a picture as a whole or not at all, for shapes so simple that asking for each of them costs more. */
  constructor(scene, steps, mat, extras = {}, shade, coarse = false) {
    const best = Math.min(...steps.map((s) => s[1])), ends = steps.map((s) => s[1]).filter((r) => r < Infinity);
    Object.assign(this, { coarse, reach: Math.max(...ends), extras: Object.entries(extras), groups: new Set(), dirty: true, stale: true, x: 1e9, z: 1e9 });
    this.steps = steps.map(([geo, radius, cap, fits, { of = 0, mat: own = mat, apart = false, rings = radius > best ? MIDDLE : CLOSE | MIDDLE, receive = true, wears = Object.keys(extras) } = {}]) => {
      const g = own === mat ? geo.clone() : geo, mesh = new THREE.InstancedMesh(g, own, cap), lists = { instanceMatrix: mesh.instanceMatrix };
      const more = this.extras.map(([name, size]) => {
        const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * size), size).setUsage(THREE.DynamicDrawUsage);
        if (!wears.includes(name)) return { name, size, a };
        if (name === 'color') lists.instanceColor = mesh.instanceColor = a;
        else g.setAttribute(name, (lists[name] = a));
        return { name, size, a };
      });
      mesh.count = 0;
      lies(mesh);
      mesh.frustumCulled = false;
      casts(mesh, rings).receiveShadow = receive;
      mesh.customDepthMaterial = shade;
      mesh.visible = false;
      scene.add(mesh);
      return { mesh, geo: g, more, cap, fits, of, apart, lists, R2: radius * radius, last: apart ? FRONT : rings ? REST : REAR, n: 0, at: [0, 0, 0, 0], send: together(mesh, lists, apart || steps.some((s) => s[1] === Infinity && !s[4]?.apart)) }; // last: who throws no shadow needs only those in the two pictures
    });
    this.wide = Math.max(0, ...this.steps.map((s) => wide(s.mesh.geometry)));
    this.sorts = [];
    this.pools = this.steps.filter((s) => s.R2 === Infinity);
    for (const s of this.steps) if (s.R2 < Infinity) (this.sorts[s.of] ??= []).push(s);
    this.near = this.steps.filter((s) => s.R2 < Infinity);
  }

  /** mesh: light version standing in a chunk whose corner is (ox, oz); data: its values for each extra. From now on its instances lie in whatever order is best: where they are is in `src`, which stays as it was and which the mesh takes along in its userData. */
  add(mesh, ox, oz, data = {}, which = null) {
    const src = mesh.instanceMatrix.array.slice(), n = src.length / 16;
    let most = 0;
    for (let k = 0; k < src.length; k += 16) most = Math.max(most, Math.hypot(src[k], src[k + 1], src[k + 2]), Math.hypot(src[k + 4], src[k + 5], src[k + 6]));
    // to: which step stands in for it, from 1 on. in: in which of the pictures it is. left: how many no step stands in for. same: the step that stands in for all of them, -1 if they differ
    const g = { mesh, ox, oz, which, src, hid: false, stale: true, left: n, same: 0, pool: this.pools.find((s) => s.mesh.material === mesh.material), to: new Uint8Array(n), in: new Uint8Array(n), all: -1, r: Math.max(this.wide, wide(mesh.geometry)) * most + STRIDE, ball: mesh.boundingSphere,
      more: this.extras.map(([name, size]) => ({ name, size, src: data[name].slice(), a: name === 'color' ? mesh.instanceColor : mesh.geometry.attributes[name] })) };
    g.own = g.more.filter((m) => m.a); // what of it the light ones show as well
    if (mesh.instanceColor && !g.more.some((m) => m.name === 'color')) g.own.push({ size: 3, src: mesh.instanceColor.array.slice(), a: mesh.instanceColor }); // and a colour that the better ones have no use for
    mesh.userData.src = src;
    lies(mesh);
    for (const { a } of g.own) a.setUsage(THREE.DynamicDrawUsage);
    this.groups.add(g);
    this.dirty = true;
    return () => (this.groups.delete(g), (this.dirty = true));
  }

  /** Who gets a better model, from where the cab is now. */
  update(x, z) {
    if (!this.dirty && Math.hypot(x - this.x, z - this.z) < STRIDE) return;
    Object.assign(this, { dirty: false, stale: true, x, z });
    const R = this.reach, far = (g) => Math.hypot(g.ox + 125 - x, g.oz + 125 - z);
    for (const s of this.steps) s.n = 0;
    for (const s of this.pools) if (s.apart) this.grow(s);
    if (this.pools.length) this.groups = new Set([...this.groups].map((g) => [far(g), g]).sort((a, b) => a[0] - b[0]).map(([, g]) => g)); // what is near is drawn first: then the card need not work on what it hides
    for (const g of this.groups) {
      const u = x - g.ox, w = z - g.oz, S = g.src, n = g.to.length, { pool } = g;
      if (!(u > -R && w > -R && u < 250 + R && w < 250 + R)) {
        const all = pool && pool.n + n <= pool.cap ? this.steps.indexOf(pool) + 1 : 0;
        if (all) pool.n += n;
        if (all !== g.same) g.to.fill(all), Object.assign(g, { same: all, hid: all > 0, left: all ? 0 : n, stale: true });
        continue;
      }
      Object.assign(g, { hid: false, stale: true, left: 0, same: -1 });
      for (let k = 0, i = 0; k < n; k++, i += 16) {
        const d2 = (S[i + 12] - u) ** 2 + (S[i + 14] - w) ** 2, to = (g.which ? this.sorts[g.which[k]] : this.near).find((s) => d2 < s.R2 && s.n < s.cap && (!s.fits || s.fits(k + Math.floor(S[i + 12])))) ?? (pool?.n < pool?.cap ? pool : null);
        g.to[k] = to ? this.steps.indexOf(to) + 1 : 0;
        if (to) to.n++, (g.hid = true);
        else g.left++;
      }
    }
  }

  /** Room for all that its chunks have. */
  grow(s) {
    let all = 0;
    for (const g of this.groups) if (g.pool === s) all += g.to.length;
    if (all <= s.cap) return;
    s.cap = Math.ceil(all * 1.3);
    s.send(-1);
    s.mesh.dispose(); // the lists that the card has of it, not its shape
    for (const [name, was] of Object.entries(s.lists)) {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(s.cap * was.itemSize), was.itemSize).setUsage(THREE.DynamicDrawUsage);
      s.lists[name] = a;
      if (name in s.mesh) s.mesh[name] = a;
      else s.geo.setAttribute(name, a);
      for (const m of s.more) if (m.a === was) m.a = a;
    }
    for (const m of s.more) if (m.a.count < s.cap) m.a = new THREE.InstancedBufferAttribute(new Float32Array(s.cap * m.size), m.size); // one that its material does not know
    s.send = together(s.mesh, s.lists, true);
  }

  /** Puts them in order for what the driver and the mirror have in view. moved: they see something else than the last time. throws: see Sight. */
  sort(eyes, moved, throws = Infinity) {
    if (!moved && !this.stale) return;
    this.stale = false;
    for (const s of this.steps) s.at.fill(0);
    const some = (sure) => (this.coarse ? sure : -1);
    for (const g of this.groups) {
      const { src: S, in: where, ball, r } = g, n = where.length, shade = r * (1 + throws); // as if it were as high as it is wide
      let all = -1, news = g.stale;
      if (moved || news) {
        if (ball) { // mostly the whole chunk is in a picture, or none of it
          const [a, b] = eyes.map((o) => inside(o, ball.center.x + g.ox, ball.center.z + g.oz));
          all = a > ball.radius ? FRONT : a > -ball.radius - r ? some(FRONT) : b > ball.radius ? REAR : b > -ball.radius - r ? some(REAR) : throws === Infinity ? REST : Math.max(a, b) > -ball.radius - shade ? some(REST) : AWAY;
        }
        if (all < 0) for (let k = 0; k < n; k++) {
          const x = S[k * 16 + 12] + g.ox, z = S[k * 16 + 14] + g.oz, a = inside(eyes[0], x, z), b = a > -r ? 0 : inside(eyes[1], x, z), to = a > -r ? FRONT : b > -r ? REAR : Math.max(a, b) > -shade ? REST : AWAY;
          if (to !== where[k]) (where[k] = to), (news = true);
        }
        else if (all !== g.all) where.fill(all), (news = true);
        g.all = all;
      }
      if (counts(g) && whole(g)) this.steps[g.same - 1].at[g.all] += n;
      else if (counts(g)) for (let k = 0; k < n; k++) if (g.to[k]) this.steps[g.to[k] - 1].at[where[k]]++;
      if (g.pool?.apart ? g.stale : news) this.lay(g); // what a chunk has for the others is the same wherever one looks
    }
    for (const { mesh, at, apart } of this.steps) {
      const [a, b, c] = at;
      mesh.upTo = apart ? [a, 0, 0] : [a, a + b, a + b + c];
      (at[0] = 0), (at[1] = a), (at[2] = a + b), (at[3] = a + b + c); // where the next one of each goes
    }
    for (const g of this.groups) if (counts(g) && whole(g)) {
      const { mesh, more, at, last } = this.steps[g.same - 1], n = at[g.all], out = mesh.instanceMatrix.array, end = (at[g.all] += g.to.length) * 16;
      if (g.all > last) continue;
      out.set(g.src, n * 16);
      for (let i = n * 16; i < end; i += 16) (out[i + 12] += g.ox), (out[i + 14] += g.oz);
      for (const [j, { size, a }] of more.entries()) a.array.set(g.more[j].src, n * size);
    } else if (counts(g)) for (let k = 0; k < g.to.length; k++) if (g.to[k]) {
      const { mesh, more, at, last } = this.steps[g.to[k] - 1];
      if (g.in[k] > last) continue;
      const n = at[g.in[k]]++, out = mesh.instanceMatrix.array, i = k * 16;
      for (let q = 0; q < 16; q++) out[n * 16 + q] = g.src[i + q];
      (out[n * 16 + 12] += g.ox), (out[n * 16 + 14] += g.oz);
      for (const [j, { size, a }] of more.entries()) for (let q = 0; q < size; q++) a.array[n * size + q] = g.more[j].src[k * size + q];
    }
    for (const { mesh, last, send } of this.steps) if (mesh.upTo[last]) send(mesh.upTo[last]);
  }
  /** The instances of one chunk, those of each picture together. */
  lay(g) {
    const { mesh, src, own, to, in: where, pool } = g, out = mesh.instanceMatrix.array, at = [0, 0, 0, 0, 0], apart = pool?.apart ? this.steps.indexOf(pool) + 1 : -1;
    const of = (k) => (to[k] === apart ? REAR : to[k] ? OUT : where[k]);
    g.stale = false;
    if (!g.left && apart < 0) return void (mesh.upTo = [0, 0, 0]); // nobody asks for it, so it need not go to the card at all
    for (let k = 0; k < to.length; k++) at[of(k)]++;
    for (let n = 0, q = 0; q < at.length; q++) [at[q], n] = [n, n + at[q]];
    mesh.upTo = [at[REAR], at[REST], at[AWAY]];
    for (let k = 0; k < to.length; k++) {
      const n = at[of(k)]++;
      for (let q = 0; q < 16; q++) out[n * 16 + q] = src[k * 16 + q];
      for (const { size, src: from, a } of own) for (let q = 0; q < size; q++) a.array[n * size + q] = from[k * size + q];
    }
    for (const a of [mesh.instanceMatrix, ...own.map((m) => m.a)]) a.needsUpdate = true;
  }

  show(which) {
    for (const { mesh } of this.steps) mesh.visible = mesh.upTo[which] > 0;
    for (const { mesh } of this.groups) mesh.visible = mesh.upTo[which] > 0 && !mesh.away;
  }
}
