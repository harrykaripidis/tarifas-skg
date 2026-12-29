// The sums behind the pictures that the game paints for itself (textures.js, grain.js): some ten million dots at every start. dots.worker.js does them while the page builds the cab,
// and the page does the same itself where there is no worker. So nothing in here may need a page, and each is written in steps (breathe.js).
export const N = 512, GRAIN = 256;

export function lattice(seed) {
  let s = seed * 9301 + 49297;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

/** Tileable fractal noise, values 0..1. */
function* fbm(seed, base, octaves) {
  const out = new Float32Array(N * N);
  let amp = 1, sum = 0;
  for (let o = 0; o < octaves; o++) {
    const p = base << o;
    if (p > N) break;
    const r = lattice(seed + o * 17);
    const g = Float32Array.from({ length: p * p }, r);
    for (let y = 0; y < N; y++) {
      const fy = (y / N) * p, j = Math.floor(fy), v = fy - j, sv = v * v * (3 - 2 * v);
      for (let x = 0; x < N; x++) {
        const fx = (x / N) * p, i = Math.floor(fx), u = fx - i, su = u * u * (3 - 2 * u);
        const i1 = (i + 1) % p, j1 = (j + 1) % p;
        const a = g[j * p + i], b = g[j * p + i1], c = g[j1 * p + i], d = g[j1 * p + i1];
        out[y * N + x] += amp * ((a + (b - a) * su) * (1 - sv) + (c + (d - c) * su) * sv);
      }
      yield;
    }
    sum += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}
let soft, mid, grit;

/** Called for some six million dots before the start, so nothing in here is made anew for each of them. */
function normalInto(hd, i, x, y, strength, out, o) {
  const E = N - 1, row = y * N; // N is a power of two: & E goes round at the edges
  const dx = (hd[(row + ((x + 1) & E)) * 4] - hd[(row + ((x - 1) & E)) * 4]) * strength;
  const dy = (hd[(((y + 1) & E) * N + x) * 4] - hd[(((y - 1) & E) * N + x) * 4]) * strength;
  const l = 127 / Math.sqrt(dx * dx + dy * dy + 255 * 255);
  out[o] = 128 - dx * l;
  out[o + 1] = 128 + dy * l;
}

/** The same picture at half the size. */
function halved(data) {
  const M = N / 2, out = new Uint8Array(M * M * 4);
  for (let y = 0, o = 0; y < M; y++)
    for (let x = 0; x < M; x++) {
      const i = (y * 2 * N + x * 2) * 4;
      for (let k = i; k < i + 4; k++) out[o++] = (data[k] + data[k + 4] + data[k + N * 4] + data[k + N * 4 + 4]) / 4;
    }
  return out;
}

/** Gives what is clear the colour of what is not, or everything would have a black edge from further away. */
function edged(dots) {
  let n = 0, r = 0, g = 0, b = 0;
  for (let i = 0; i < dots.length; i += 7) if (dots[i] >>> 24 > 200) n++, (r += dots[i] & 255), (g += (dots[i] >> 8) & 255), (b += (dots[i] >> 16) & 255);
  const mean = n ? Math.round(r / n) | (Math.round(g / n) << 8) | (Math.round(b / n) << 16) : 0;
  for (let i = 0; i < dots.length; i++) if (!(dots[i] >>> 24)) dots[i] = mean;
}

/** Ground surfaces: each entry returns [r, g, b, roughness, height]. cd: the dots of a picture of cracks. */
function surfacePainters(cd) {
  const slab = lattice(77);
  const slabs = Float32Array.from({ length: 64 }, slab);
  const bricks = Float32Array.from({ length: 256 }, slab);
  return [
    (x, y, k) => {
      const g = 104 + (grit[k] - 0.5) * 50 + (soft[k] - 0.5) * 20 - (cd[k * 4] / 255) * 34;
      return [g * 1.01, g, g * 0.985, 0.86 - (mid[k] - 0.5) * 0.18, 120 + (grit[k] - 0.5) * 130 - (cd[k * 4] / 255) * 60];
    },
    (x, y, k) => {
      const s = N / 8, i = Math.floor(x / s), j = Math.floor(y / s), u = x % s, v = y % s;
      const joint = u < 2 || v < 2;
      const g = 158 + (slabs[j * 8 + i] - 0.5) * 26 + (grit[k] - 0.5) * 20 - (soft[k] > 0.6 ? (soft[k] - 0.6) * 110 : 0) - (joint ? 48 : 0);
      return [g * 1.01, g * 0.985, g * 0.94, 0.88, joint ? 60 : 150 + (grit[k] - 0.5) * 24];
    },
    (x, y, k) => {
      const j = Math.floor(y / 32), xo = (x + (j % 2) * 32) % N, i = Math.floor(xo / 64), u = xo % 64, v = y % 32;
      const joint = u < 2 || v < 2;
      const g = 164 + (bricks[(j * 8 + i) % 256] - 0.5) * 44 + (grit[k] - 0.5) * 20 - (joint ? 50 : 0);
      return [g * 1.02, g * 0.96, g * 0.86, 0.8, joint ? 60 : 150];
    },
    (x, y, k) => {
      const t = mid[k] * 0.6 + soft[k] * 0.4, f = grit[k];
      return [70 + t * 88 + (f - 0.5) * 60, 82 + t * 62 + (f - 0.5) * 56, 40 + t * 40 + (f - 0.5) * 34, 0.98, 90 + f * 130];
    },
    (x, y, k) => {
      const t = mid[k], f = grit[k];
      return [96 + t * 46 + (f - 0.5) * 52, 80 + t * 36 + (f - 0.5) * 44, 56 + t * 26 + (f - 0.5) * 34, 0.98, 90 + f * 130];
    },
    (x, y, k) => [52 + grit[k] * 26, 96 + grit[k] * 34, 58 + grit[k] * 22, 0.92, 120 + grit[k] * 20],
    (x, y, k) => [44 + soft[k] * 22, 74 + soft[k] * 26, 74 + soft[k] * 24, 0.08, soft[k] * 255],
    (x, y, k) => {
      const g = 142 + (soft[k] - 0.5) * 100 + (mid[k] - 0.5) * 60 + (grit[k] - 0.5) * 22;
      return [g * 1.02, g * 0.98, g * 0.9, 0.95, soft[k] * 150 + mid[k] * 90];
    },
    (x, y, k) => {
      // cast concrete plates
      const s = N / 8, i = Math.floor(x / s), j = Math.floor(y / s), u = x % s, v = y % s, joint = u < 2 || v < 2;
      const g = 140 + (slabs[(j * 8 + i + 13) % 64] - 0.5) * 22 + (soft[k] - 0.5) * 34 + (grit[k] - 0.5) * 34 - (joint ? 46 : 0);
      return [g * 1.02, g * 0.985, g * 0.925, 0.93, joint ? 60 : 130 + grit[k] * 40];
    },
    (x, y, k) => {
      const g = 184 + (mid[k] - 0.5) * 38 + (grit[k] - 0.5) * 20 - (x < 3 ? 60 : 0);
      return [g, g * 0.985, g * 0.95, 0.8, x < 3 ? 60 : 150];
    },
  ];
}

/** Smooth noise that repeats after n cells. */
function noise(n, seed) {
  const v = new Float32Array(n * n);
  let s = seed * 7919 + 17;
  for (let i = 0; i < v.length; i++) (s = (s * 16807) % 2147483647), (v[i] = s / 2147483647);
  const f = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    x *= n, y *= n;
    const i = Math.floor(x), j = Math.floor(y), a = f(x - i), b = f(y - j), at = (p, q) => v[(((q % n) + n) % n) * n + (((p % n) + n) % n)];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
}
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function kinds() {
  const n6 = noise(6, 1), n16 = noise(16, 2), n40 = noise(40, 3), n90 = noise(90, 4), n128 = noise(128, 5), T = Math.PI * 2;
  // each gives [height, roughness], both 0..1
  return [
    (x, y) => { const pit = step(0.72, 0.86, n40(x, y)), h = 0.45 * n16(x, y) + 0.25 * n90(x, y) + 0.3 * n128(y, x) - 0.5 * pit; return [h, 0.45 + 0.35 * n16(y, x) + 0.3 * pit]; },
    (x, y) => { const u = Math.sin(x * T * 32), v = Math.sin(y * T * 32), over = Math.sin((x + y) * T * 16) > 0; return [0.5 + 0.3 * (over ? Math.abs(u) : Math.abs(v)) + 0.2 * n128(x, y), 0.55 + 0.3 * n16(x, y)]; },
    (x, y) => { const hair = n128(x * 1, y * 0.06 * 16.67), spot = step(0.6, 0.8, n16(x, y)); return [0.4 * hair + 0.3 * n40(x, y) + 0.2 * spot, 0.3 + 0.35 * n6(x, y) + 0.3 * spot + 0.15 * hair]; },
    (x, y) => { const w = n6(x, y) * 0.16, r = Math.abs(((x * 9 + w * 9 + 0.35 * n16(x, y)) % 1) * 2 - 1), cut = step(0.78, 0.9, n16(x * 1, y * 1)); return [r * 0.75 + 0.2 * n90(x, y) - 0.4 * cut, 0.75 + 0.2 * n40(x, y)]; },
    (x, y) => [0.7 * n40(x, y) + 0.3 * n90(x, y), 0.4 + 0.45 * n6(x, y) * n16(y, x) + 0.1 * n128(x, y)],
    (x, y) => { const vein = Math.abs(n6(x, y) + 0.25 * n16(x, y) - 0.62); return [0.4 * n16(x, y) + 0.35 * n40(y, x) + 0.25 * n128(x, y) - 0.5 * step(0.03, 0, vein), 0.45 + 0.4 * n16(y, x) + 0.2 * n90(x, y)]; },
  ];
}

/** By name. Each needs `noises` to have been there first, and gives a list of arrays. */
export const SUMS = {
  *noises() {
    soft = yield* fbm(3, 4, 6);
    mid = yield* fbm(11, 16, 5);
    grit = yield* fbm(23, 128, 3);
    return [soft, mid, grit];
  },
  /** One picture of a wall, from what was painted of it: colour, height and what it is made of. Gives its colours, and its relief with roughness and height. */
  *wall({ c, h, m, half }) {
    const col = new Uint8Array(N * N * 4), mat = new Uint8Array(N * N * 4);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        // canvas rows run downwards, texture rows upwards
        const i = (y * N + x) * 4, o = ((N - 1 - y) * N + x) * 4, k = y * N + x;
        const pl = m[i] > 200 ? 1 : 0;
        const g = 1 - pl * (0.12 * mid[k] + 0.1 * grit[k]);
        col[o] = c[i] * g;
        col[o + 1] = c[i + 1] * g;
        col[o + 2] = c[i + 2] * g;
        col[o + 3] = m[i];
        normalInto(h, i, x, y, 1.6, mat, o);
        if (pl) mat[o] += (grit[k] - 0.5) * 16;
        mat[o + 2] = m[i + 2];
        mat[o + 3] = h[i];
      }
      yield;
    }
    return half ? [halved(col), halved(mat)] : [col, mat];
  },
  /** A picture as it was painted, the right way up. edge: with colour also where it is clear. */
  *sheet({ c, half, edge }) {
    const from = new Uint32Array(c.buffer, c.byteOffset, N * N), out = new Uint32Array(N * N);
    for (let y = 0; y < N; y++) out.set(from.subarray((N - 1 - y) * N, (N - y) * N), y * N);
    yield;
    if (edge) edged(out);
    yield;
    const all = new Uint8Array(out.buffer);
    return [half ? halved(all) : all];
  },
  /** The ground, all of it. without: numbers of those that nobody will see. */
  *ground({ cracks, without }) {
    const painters = surfacePainters(cracks), L = painters.length, S = N * N * 4;
    const col = new Uint8ClampedArray(L * S), mat = new Uint8ClampedArray(L * S);
    const hd = new Uint8ClampedArray(S);
    for (const [l, paint] of painters.entries()) {
      if (without.includes(l)) continue;
      for (let y = 0, k = 0; y < N; y++) {
        for (let x = 0; x < N; x++, k++) {
          const o = l * S + k * 4;
          const v = paint(x, y, k);
          col[o] = v[0];
          col[o + 1] = v[1];
          col[o + 2] = v[2];
          col[o + 3] = 255;
          mat[o + 2] = v[3] * 255;
          mat[o + 3] = 255;
          hd[k * 4] = v[4];
        }
        yield;
      }
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) normalInto(hd, 0, x, y, 0.75, mat, l * S + (y * N + x) * 4);
        yield;
      }
    }
    return [new Uint8Array(col.buffer), new Uint8Array(mat.buffer)];
  },
  /** The relief of plain things, see grain.js. */
  *grain() {
    const n = GRAIN, list = kinds(), out = new Uint8Array(n * n * 4 * list.length), h = new Float32Array(n * n), clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    for (const [l, f] of list.entries()) {
      const o = l * n * n * 4;
      let sum = 0;
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const [a, r] = f(x / n, y / n), k = y * n + x;
          h[k] = a;
          out[o + k * 4 + 2] = clamp(r * 255);
          out[o + k * 4 + 3] = clamp(a * 255);
        }
        yield;
      }
      const slope = (x, y) => [h[y * n + ((x + 1) % n)] - h[y * n + ((x + n - 1) % n)], h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x]];
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) { const [a, b] = slope(x, y); sum += a * a + b * b; }
        yield;
      }
      const k = 0.33 / Math.sqrt(sum / (2 * n * n)); // all kinds equally steep, so that `bump` means the same for each
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) slope(x, y).forEach((v, q) => (out[o + (y * n + x) * 4 + q] = clamp((v * k * 0.5 + 0.5) * 255)));
        yield;
      }
    }
    return [out];
  },
};
