// How the statues, monuments and footbridges of marks.js are put together, each in a frame of its own.
import { limb } from './statues.js';

export const PLAIN = 0, BARS = 1, GLASS = 8, LIT = 14; // pictures of the props: LIT is a lamp, which shines warm and four times as bright as its colour
export const MARBLE = 0xe9e5da, STONE = 0xb8b0a0, BRONZE = 0x3b3d33, GREEN = 0x4a6355, STEEL = 0xaab0b3, WHITE = 0xeef0ee, DARK = 0x2b2e30, WATER = 0x5f8b90, PALE = 0xe4ddcd, KHAKI = 0x44463c;

/** Lays faces in the frame of one mark: u is forward, v to its right, w up from the ground, in metres. ground(x, z): how high it is there. */
export function frame(P, x, y, z, h, ground = () => y) {
  const f = [Math.cos(h), Math.sin(h)], r = [-f[1], f[0]];
  const at = ([u, v, w]) => [x + f[0] * u + r[0] * v, y + w, z + f[1] * u + r[1] * v];
  /** Four corners in turn. out: roughly where the face looks; it says which way round they go. */
  const face = (four, out, col, layer = PLAIN) => {
    const p = four.map(at), [a, b] = [[0, 2], [1, 3]].map(([i, j]) => p[i].map((_, k) => p[j][k] - p[i][k])), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n);
    if (l < 1e-6) return;
    const to = [f[0] * out[0] + r[0] * out[1], out[2], f[1] * out[0] + r[1] * out[1]], s = Math.sign(n[0] * to[0] + n[1] * to[1] + n[2] * to[2]) || 1;
    P.quad(...(s < 0 ? [p[3], p[2], p[1], p[0]] : p), n.map((v) => (v * s) / l), layer, col);
  };
  /** A convex body between two outlines with as many corners each. under: one sees it from below too. */
  const solid = (low, high, col, layer, under) => {
    const n = low.length, mid = [0, 1, 2].map((k) => [...low, ...high].reduce((s, p) => s + p[k], 0) / 2 / n);
    low.forEach((a, k) => { const b = low[(k + 1) % n], c = high[(k + 1) % n], d = high[k]; face([a, b, c, d], [0, 1, 2].map((e) => (a[e] + b[e] + c[e] + d[e]) / 4 - mid[e]), col, layer); });
    const lid = (ring, s) => { for (let k = 1; k + 1 < n; k += 2) face([ring[0], ring[k], ring[k + 1], ring[(k + 2) % n]], ring[0].map((v, e) => s * (high[0][e] + high[n >> 1][e] - low[0][e] - low[n >> 1][e])), col, layer); };
    lid(high, 1);
    if (under) lid(low, -1);
  };
  /** A block that may grow narrower: half as deep and wide below, the same above, from w to w. */
  const four = ([u, v], [a, b], w) => [[a, b], [a, -b], [-a, -b], [-a, b]].map(([p, q]) => [u + p, v + q, w]);
  const block = (c, below, above, w0, w1, col, layer, under) => solid(four(c, below, w0), four(c, above, w1), col, layer, under);
  /** The same with n sides. */
  const drum = ([u, v], [a, b], [c, d], w0, w1, n, col, layer) => { const ring = (p, q, w) => Array.from({ length: n }, (_, k) => { const t = ((k + 0.5) / n) * 2 * Math.PI; return [u + p * Math.cos(t), v + q * Math.sin(t), w]; }); solid(ring(a, b, w0), ring(c, d, w1), col, layer); };
  const rod = (p, q, a, b, n, col, layer) => limb(P, at(p), at(q), a, b, n, col, layer);
  /** A hoop round c in the plane of two directions. */
  const hoop = (c, a, b, R, thick, n, col, layer, sides = 3) => {
    const on = (k) => { const t = (k / n) * 2 * Math.PI; return [0, 1, 2].map((e) => c[e] + R * (a[e] * Math.cos(t) + b[e] * Math.sin(t))); };
    for (let k = 0; k < n; k++) rod(on(k), on(k + 1), thick, thick, sides, col, layer);
  };
  const ball = ([u, v, w], R, n, col) => {
    const ring = (k) => { const t = (k / n) * Math.PI, s = Math.max(0.02, Math.sin(t)) * R; return Array.from({ length: 2 * n }, (_, e) => [u + s * Math.cos((e / n) * Math.PI), v + s * Math.sin((e / n) * Math.PI), w - R * Math.cos(t)]); };
    for (let k = 0; k < n; k++) { const a = ring(k), b = ring(k + 1); a.forEach((p, e) => { const q = (e + 1) % (2 * n); face([p, a[q], b[q], b[e]], [(p[0] + b[q][0]) / 2 - u, (p[1] + b[q][1]) / 2 - v, (p[2] + b[q][2]) / 2 - w], col); }); }
  };
  /** Limbs as in statues.js, so many times as large, standing at c and turned. */
  const body = (limbs, c, size, n, col, turn = 0) => {
    const s = Math.sin(turn), k = Math.cos(turn), put = ([u, v, w]) => [c[0] + size * (u * k - v * s), c[1] + size * (u * s + v * k), c[2] + size * w];
    for (const [p, q, a, b, own] of limbs) rod(put(p), put(q), a * size, b * size, n, own ?? col);
  };
  return { at, face, solid, block, drum, rod, hoop, ball, body, ground: (u, v) => { const p = at([u, v, 0]); return ground(p[0], p[2]) - y; } };
}
/** A pedestal, step by step from below: [half as deep, half as wide, height, colour, the same two above if it grows narrower]. Says how high it is. */
export const pedestal = (F, steps) => steps.reduce((w, [a, b, high, col, c = a, d = b], k) => (F.block([0, 0], [a, b], [c, d], k ? w : -0.6, w + high, col), w + high), 0);
