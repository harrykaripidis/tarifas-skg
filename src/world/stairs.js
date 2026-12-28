// Streets that are stairs. The map has them as strips of paving that run up the hill like a ramp; here they get their steps, a low wall on each side and a handrail. Like yards.js: laid over the pieces of the map as those come
// in, in the props and the ground of the piece, with no material, no picture and no draw call of its own. Where they are and how wide: tools/stairs.mjs. Bollards keep cars off them: tools/bollards.mjs.
import { CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { inside, lay } from './grounds.js';
import { GROUND } from '#ground';

const Q = 1 / 50, KERB = 0.14, hyp = Math.hypot;
export const LEAST = 0.6, STEEP = 0.1; // metres that stairs climb at least, and how steep they are: with less of it the ground of the game is too flat for them there
const PLAIN = 0, PED = 2, UNDER = [3, 4, 8, 'site', 'earth', 'wood']; // a picture of the props, and the layers of the ground that make room
export const CHEEK = 0.2; // metres: how wide the walls beside them are
const OVER = 0.16, LONG = 7; // metres: how far those stand above the steps, and how long a stretch is at most, for the ground bends
const TREAD = [0.27, 1.15]; // the shortest and the longest step. On a slope gentler than that the paving stays as it is
const LOOKS = [[0xb7b0a2, 0xd8d1c2, 0xc2bbac, 0x99917f], [0xc4bcab, 0xe6dfcf, 0xd8d2c4, 0xa89f8b], [0xa9a59b, 0xcdc8bc, 0xb5b0a5, 0x8c877a]], IRON = [0x3c4448, 0x5b6a72, 0x2f5a45], POST = 0x2f3436, BAND = 0xe9e4d6;

/** The stairs whose middle is in a piece: { half, rail, line: [[x, z], ...] from the foot to the top, seed }, in world metres. */
export function stairs(i, j) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
  return (GROUND.stairs?.[`${i}_${j}`] || []).map(([half, rail, ...p]) => ({ half: half / 10, rail: rail > 0, seed: Math.abs(p[0] * 7 + p[1]), line: p.flatMap((v, k) => (k % 2 ? [] : [[ox + v / 10, oz + p[k + 1] / 10]])) }));
}

/** The bollards of a piece that keep cars off its stairs, in world metres (tools/bollards.mjs). */
export const bollards = (i, j) => { const p = GROUND.bollards?.[`${i}_${j}`] || []; return p.flatMap((v, k) => (k % 2 ? [] : [[X0 + i * CHUNK + v / 10, Z0 + j * CHUNK + p[k + 1] / 10]])); };
/** Where the stairs themselves stop a cab: at their first and last step and all the way between, for there may be open ground beside them. So close together that no cab gets through, also round a bend. */
export function solid(i, j) {
  const out = [];
  for (const { half, line } of stairs(i, j)) {
    const w = half + CHEEK / 2, turn = line.slice(1).map((b, k) => Math.atan2(b[1] - line[k][1], b[0] - line[k][0])), across = ([x, z], h, t = 0) => { for (const o of [-w, -w / 3, w / 3, w]) out.push([x + Math.cos(h) * t - Math.sin(h) * o, z + Math.sin(h) * t + Math.cos(h) * o]); };
    across(line[0], turn[0], 0.15), across(line.at(-1), turn.at(-1), -0.15);
    turn.forEach((h, k) => {
      const [a, b] = [line[k], line[k + 1]], n = Math.ceil(hyp(b[0] - a[0], b[1] - a[1]) / 1.4);
      for (let q = k ? 0 : 1; q < n + (k < turn.length - 1 ? 1 : 0); q++) across([a[0] + ((b[0] - a[0]) * q) / n, a[1] + ((b[1] - a[1]) * q) / n], h);
      if (k) across(a, turn[k - 1] + Math.atan2(Math.sin(h - turn[k - 1]), Math.cos(h - turn[k - 1])) / 2);
    });
  }
  return out;
}
/** What stops a cab there, as x, z and how wide, one after the other: the bollards, and the stairs where they are in nobody's way on a street. */
export const stops = (i, j) => { const free = GROUND.free?.[`${i}_${j}`] || []; return [...bollards(i, j), ...solid(i, j).filter((_, k) => !free.includes(k))].flatMap(([x, z]) => [x, z, 0.15]); };

/** Changes a piece of the map as it comes in: as wide as they are the ground is paved, and nothing stands there. */
export function tend(c, i, j) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, all = [];
  for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (const { half, line } of stairs(i + u, j + v)) for (let k = 1; k < line.length; k++) {
    const [a, b] = [line[k - 1], line[k]], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, w = half + CHEEK, n = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w];
    all.push([a[0] + n[0], a[1] + n[1], b[0] + n[0], b[1] + n[1], b[0] - n[0], b[1] - n[1], a[0] - n[0], a[1] - n[1]]);
  }
  const own = all.filter((p) => Math.max(p[0], p[2], p[4], p[6]) > ox && Math.min(p[0], p[2], p[4], p[6]) < ox + CHUNK && Math.max(p[1], p[3], p[5], p[7]) > oz && Math.min(p[1], p[3], p[5], p[7]) < oz + CHUNK);
  if (!own.length) return;
  for (const p of own) lay(c, ox, oz, PED, UNDER, p);
  for (const name of ['trees', 'stuff', 'lamps']) if (c.s[name]) c.s[name] = c.s[name].filter((_, k, S) => { const o = k - (k % 4); return !own.some((p) => inside(p, ox + S[o] * Q, oz + S[o + 1] * Q)); });
}

/** Stretches of a line that are short enough for the ground under them to be straight. */
function stretches(line, long) {
  const out = [];
  for (let k = 1; k < line.length; k++) {
    const [a, b] = [line[k - 1], line[k]], n = Math.ceil(hyp(b[0] - a[0], b[1] - a[1]) / long), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    for (let q = 0; q < n; q++) out.push([q ? at(q / n) : a, at((q + 1) / n)]);
  }
  return out;
}
const railed = ({ half, rail, line }) => rail && half > 1.5 && line.length > 1;

/** Everything that is built, as `build` in grounds.js. */
export function build(P, i, j, H, fine) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, rise = fine ? 0.165 : 0.24;
  /** A flat piece, its corners counter-clockwise from the front. */
  const face = (a, b, c, d, col) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hyp(...n) || 1;
    P.quad(a, b, c, d, [n[0] / l, n[1] / l, n[2] / l], PLAIN, col);
  };
  for (const s of stairs(i, j)) {
    const { half, line, seed } = s, [top, front, wall, dark] = LOOKS[seed % LOOKS.length], iron = IRON[seed % IRON.length];
    for (let [a, b] of stretches(line, fine ? LONG : 2 * LONG)) {
      // where the hill leans to one side they lie on the higher one
      const w = (half + CHEEK) / hyp(b[0] - a[0], b[1] - a[1]), across = [-(b[1] - a[1]) * w, (b[0] - a[0]) * w], ground = (p, o) => H(p[0] + across[0] * o, p[1] + across[1] * o) + KERB, over = (p) => Math.max(ground(p, -1), ground(p, 0), ground(p, 1)) + 0.02;
      const first = a;
      let ya = over(a), yb = over(b);
      if (yb < ya) [a, b, ya, yb] = [b, a, yb, ya];
      const down = [a, b].map((p) => over(p) - Math.min(ground(p, -1), ground(p, 1))); // how much lower the ground is there at most
      const l = hyp(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = Math.min(Math.max(1, Math.round((yb - ya) / rise)), Math.floor(l / TREAD[0]) || 1), long = l / n, up = (yb - ya) / n;
      const at = (t, o, y) => [a[0] + d[0] * t - d[1] * o - ox, y, a[1] + d[1] * t + d[0] * o - oz], steps = long < TREAD[1], slope = (t) => ya + ((yb - ya) * t) / l;
      for (let k = 0; steps && k < n; k++) {
        const y = ya + up * (k + 1), t = k * long;
        // the edge is worn pale and the corner under it dark, or from below one would not see where one ends and the next begins. On phones one step is darker than the next
        const foot = y - up - 0.04 - (k ? 0 : down[0]), edge = fine ? y - 0.045 : y;
        face(at(t, -half, foot), at(t, half, foot), at(t, half, edge), at(t, -half, edge), fine || k % 2 ? dark : front);
        if (fine) face(at(t, -half, edge), at(t, half, edge), at(t, half, y), at(t, -half, y), front);
        face(at(t, -half, y), at(t, half, y), at(t + long, half, y), at(t + long, -half, y), top);
      }
      const rim = OVER + (steps ? up : 0);
      for (const o of [half, -half - CHEEK]) {
        const [p, q] = [o, o + CHEEK], u = slope(0) + rim, w = slope(l) + rim, u0 = slope(0) - down[0] - 0.05, w0 = slope(l) - down[1] - 0.05;
        face(at(0, p, u), at(0, q, u), at(l, q, w), at(l, p, w), wall);
        if (fine || o > 0) face(at(l, p, w0), at(0, p, u0), at(0, p, u), at(l, p, w), front); // on phones only the side that looks at the steps
        if (fine || o < 0) face(at(0, q, u0), at(l, q, w0), at(l, q, w), at(0, q, u), front);
        if (first === line[0]) face(at(0, p, u0), at(0, q, u0), at(0, q, u), at(0, p, u), front);
      }
      if (!railed(s)) continue;
      const m = Math.max(1, Math.round(l / (fine ? 2.4 : 5))), r = 0.022, r0 = 0.88 + up;
      for (let k = 0; k < m; k++) { const t = ((k + 0.5) / m) * l, y = slope(t); P.box(at(t, 0, y), d, [-d[1], d[0]], r, r, r0, PLAIN, iron); }
      const lo = slope(0) + r0, hi = slope(l) + r0;
      face(at(0, r, lo - 0.05), at(l, r, hi - 0.05), at(l, r, hi), at(0, r, lo), iron), face(at(l, -r, hi - 0.05), at(0, -r, lo - 0.05), at(0, -r, lo), at(l, -r, hi), iron);
      if (fine) face(at(0, -r, lo), at(0, r, lo), at(l, r, hi), at(l, -r, hi), iron);
    }
  }
  for (const [x, z] of bollards(i, j)) {
    const y = H(x, z) + KERB, o = [x - ox, y - 0.1, z - oz];
    P.box(o, [1, 0], [0, 1], 0.07, 0.07, 0.85, PLAIN, POST);
    if (fine) P.box([o[0], y + 0.6, o[2]], [1, 0], [0, 1], 0.075, 0.075, 0.1, PLAIN, BAND);
  }
  return { glows: [], spots: stops(i, j) };
}
