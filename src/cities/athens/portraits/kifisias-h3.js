// Κηφισίας, the office block with the wavy planted slabs (map 29_18/27646). Measured on Mapillary 718684569252031, 1409746929544959, 691533001931328, 738495803952530, 721006485787493 and 354103360139280 (June 2022) and 320769920158910 (April 2022).
// The outline of the map is that of the slabs: the glass stands up to 3.8 m behind it, as two photos of each of the two eastern corners show. So ring and slabs are two separate lines here.
import { BIG, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [2808, -2017], GF = 6.8, FH = 3.2, TOPS = [0, 1, 2, 3, 4];
const WHITE = 0xf0efec, SOFFIT = 0xd5d2ca, DARK = 0x22282b, CONCRETE = 0x9d9a92, STEEL = 0x8f9191;

const minus = (a, b) => [a[0] - b[0], a[1] - b[1]], len = (v) => Math.hypot(...v), unit = (v) => v.map((n) => n / len(v));
const along = (a, b, s) => { const d = unit(minus(b, a)); return [a[0] + d[0] * s, a[1] + d[1] * s]; };
const bend = (a, p, b, r, n = 3) => { const s = along(p, a, r), e = along(p, b, r); return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, q = 1 - t; return [0, 1].map((k) => q * q * s[k] + 2 * q * t * p[k] + t * t * e[k]); }); };

const TIP = [4.8, -2.2], IN = [0.8, -20.4], BACK2 = [-22.9, -30.3], BACK1 = [-20.2, -39], NOSE = [13.86, -26.7], NTIP = [23, -35.3];
// The long walls have points on the way: nothing may hang more than 20 m from a corner of the ring.
const W0 = [-87, -36.3], NMID = [-21.5, -56.2], STREET = [24.5, 49, 73.5].map((s) => along(TIP, W0, s));
const line = [W0, [-73.4, -51.6], [-52.2, -43.6], [-50, -49.8], [-57.7, -52.5], [-57.9, -67.2], [-46, -65.5], NMID, [3, -46.9], [9, -42], NTIP,
  ...bend(NTIP, NOSE, BACK1, 3, 4), ...bend(NOSE, BACK1, BACK2, 2.2, 2), ...bend(BACK1, BACK2, IN, 2.2, 2), ...bend(BACK2, IN, TIP, 4, 4), TIP, ...STREET];
const HIDDEN = 5, END = line.indexOf(NTIP), COURT = END + 5, SOUTH = line.indexOf(TIP), EAST = SOUTH - 1;
const wall = (i) => [line[i], line[(i + 1) % line.length]], long = (i) => len(minus(...wall(i)));
const name = (i) => `w${i}`, all = line.map((_, i) => i), seen = all.filter((i) => i > HIDDEN);

// Every other line is told in the numbers of the east wall: from its left end, and out of it.
const [e1, e0] = wall(EAST), right = unit(minus(e1, e0)), out = [-right[1], right[0]];
const uo = (p) => { const v = minus(p, e0); return [v[0] * right[0] + v[1] * right[1], v[0] * out[0] + v[1] * out[1]]; };

const s0 = [8.6, 2.8], sw = [-88.4, -33.6], inward = [0.352, -0.936];
const south = (s, d = 0) => { const p = along(s0, sw, s); return [p[0] + inward[0] * d, p[1] + inward[1] * d]; };
const N1 = [27.2, -37.6], C1 = [14.8, -25.1], C2 = [-19.6, -37.5], C3 = [-21.6, -31.1], C4 = [3.3, -20.65];
const edge = [[-45.9, -67.3], [2.4, -49], [9.1, -45.3], N1, ...bend(N1, C1, C2, 5, 8), ...bend(C1, C2, C3, 2.8, 5), ...bend(C2, C3, C4, 2.8, 5), ...bend(C3, C4, s0, 6, 8), s0,
  // the balconies of the street side break off here and begin again
  south(14.6), south(15.6, 0.5), south(16.2, 2.2), south(20.4, 2.2), south(21, 0.5), south(22, 0), south(55), sw];
const sides = edge.slice(1).map((b, i) => [edge[i], b]);
const inner = edge.map((p, i) => {
  const d = [edge[i - 1] && unit(minus(p, edge[i - 1])), edge[i + 1] && unit(minus(edge[i + 1], p))].filter(Boolean), n = d.map(([x, z]) => [-z, x]);
  if (n.length < 2) return [p[0] + n[0][0] * 3.6, p[1] + n[0][1] * 3.6];
  const m = [n[0][0] + n[1][0], n[0][1] + n[1][1]], k = (2 * 3.6) / (m[0] ** 2 + m[1] ** 2); return [p[0] + m[0] * k, p[1] + m[1] * k];
});
const local = (i, p) => { const [a, b] = sides[i], r = unit(minus(a, b)), v = minus(p, b); return [v[0] * r[0] + v[1] * r[1], -v[0] * r[1] + v[1] * r[0]]; };
const slab = (i) => `s${i}`, planted = sides.map((_, i) => i).filter((i) => i < sides.length - 1);

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grass = (seed, blond) => (g, w, h) => {
  g.clearRect(0, 0, w, h); const r = dice(seed);
  for (let k = 0; k < w * 1.6; k++) { const x = w * r(), top = h * (0.12 + 0.6 * r() + 0.2 * Math.sin(x / 37)); (g.strokeStyle = blond && r() < 0.45 ? ['#a8957c', '#b7a58d', '#8d7d63'][k % 3] : ['#4f6b34', '#3a5429', '#6d8445', '#2f4524'][k % 4]), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, h), g.lineTo(x + 10 * (r() - 0.5), top), g.stroke(); }
};
function frosted(g, w, h) {
  const n = 4, b = w / n; ground(g, w, h, '#1e2628');
  for (let k = 0; k < n; k++) {
    const f = g.createLinearGradient(k * b, 0, k * b + b, h); f.addColorStop(0, '#a9c4bd'), f.addColorStop(1, '#86a39d'), (g.fillStyle = f), g.fillRect(k * b + 3, 4, b - 6, h - 8);
    if (k % 2) { const x = (k + 0.5) * b, m = b * 0.2; (g.strokeStyle = '#4b5b59'), (g.lineWidth = b * 0.05), g.beginPath(), g.moveTo(x - m * 0.5, h * 0.36), g.lineTo(x, h * 0.28), g.lineTo(x + m * 0.5, h * 0.36), g.moveTo(x - m, h * 0.52), g.lineTo(x - m * 0.5, h * 0.42), g.lineTo(x, h * 0.5), g.lineTo(x + m * 0.5, h * 0.42), g.lineTo(x + m, h * 0.52), g.stroke(), (g.fillStyle = '#5c6d6a'), g.fillRect(x - m * 0.5, h * 0.62, m, 3); }
  }
}
/** The glass mirrors the sky; the rooms of the game behind clear panes made another house of it. */
const mirror = (top, low, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed), n = 8, b = w / n; f.addColorStop(0, top), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < n; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '10,20,35' : '215,232,245'},${0.05 + 0.13 * r()})`), g.fillRect(k * b, 0, b, h), (g.fillStyle = 'rgba(255,240,205,.8)'), r() < 0.5 && g.fillRect((k + 0.2 + 0.5 * r()) * b, h * (0.12 + 0.2 * r()), 5, 2);
  (g.fillStyle = '#1b2024'); for (let k = 0; k <= n; k++) g.fillRect(k * b - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h * 0.74, w, 3), g.fillRect(0, h - 4, w, 4);
};
function mesh(g, w, h) {
  ground(g, w, h, '#4a453f'); const r = dice(23); (g.strokeStyle = '#6d675f'), (g.lineWidth = 1), g.beginPath();
  for (let x = -h; x < w; x += 7) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  (g.fillStyle = '#77716a'); for (let k = 0; k < 5; k++) g.fillRect((w * k) / 4 - 3, 0, 5, h);
  for (let k = 0; k < 1500; k++) { const x = w * r(), y = h * (1 - r() * (0.55 + 0.4 * Math.sin(x / 45))); (g.fillStyle = ['#3f6a2a', '#2c4c20', '#5c8a37', '#23401b'][k % 4]), g.beginPath(), g.ellipse(x, y, 5, 3.5, r() * 3, 0, 7), g.fill(); }
}
function flame(g, w, h) {
  ground(g, w, h, '#c3202c'), (g.fillStyle = '#f2efec'), g.beginPath(), g.moveTo(w * 0.5, h * 0.2);
  g.bezierCurveTo(w * 0.42, h * 0.42, w * 0.1, h * 0.5, w * 0.12, h * 0.66), g.bezierCurveTo(w * 0.14, h * 0.86, w * 0.88, h * 0.86, w * 0.9, h * 0.64), g.bezierCurveTo(w * 0.9, h * 0.56, w * 0.84, h * 0.52, w * 0.8, h * 0.47), g.bezierCurveTo(w * 0.76, h * 0.56, w * 0.66, h * 0.58, w * 0.62, h * 0.52), g.bezierCurveTo(w * 0.56, h * 0.42, w * 0.64, h * 0.32, w * 0.5, h * 0.2), g.fill();
}
function poster(g, w, h) {
  g.clearRect(0, 0, w, h), (g.fillStyle = '#d32a25'), g.beginPath(), g.arc(w / 2, h / 2, w / 2 - 1, 0, 7), g.fill(), (g.fillStyle = '#f3d9cf');
  for (const [y, a] of [[0.24, 0.25], [0.46, 0.6], [0.56, 0.5], [0.66, 0.56]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * 0.05);
}
const counter = (g, w, h) => { ground(g, w, h, '#c22a3a'), (g.fillStyle = '#f0dcd8'); for (let k = 0; k < 11; k++) g.fillRect(w * (0.04 + 0.087 * k), h * 0.42, w * 0.04, h * 0.18); };
const word = (text, col, face) => (g, w, h) => { g.clearRect(0, 0, w, h), says(g, text, w / 2, h * 0.54, w * 0.96, face, h * 0.8, col, 800); };

const L = long(SOUTH), K = (k) => GF + FH * k;
const row = (i, y0, y1, storey, room = OFFICE, a = 0.05, z = long(i) - 0.05) => [name(i), a, z, y0, y1, 0.04, BIG, room, Math.max(1, Math.round((z - a) / 1.55)), storey];
const glass = (i, y0, y1, a = 0) => { const l = long(i) - a, n = Math.max(1, Math.round(l / 12)); return Array.from({ length: n }, (_, j) => [name(i), a + (l * j) / n, a + (l * (j + 1)) / n, y0, y1, 0.05, i >= SOUTH || i < END ? 'shade' : 'sky', 0.05]); };
const tree = (kind, x, z, size) => [kind, name(EAST), ...uo([x, z]), size];
const hoops = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 1 + 2.7 * k);

const wavy = {
  name: 'kifisias-h3 wavy', at: AT, seed: 27646, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: DARK, slab: [0.2, WHITE],
  ring: line.map(([x, z], i) => [x, z, i < 5 ? 2 : 1]),
  frames: {
    ...Object.fromEntries(all.map((i) => [name(i), { wall: i }])),
    ...Object.fromEntries(sides.map(([a, b], i) => [slab(i), { wall: EAST, from: uo(b), to: uo(a) }])),
    kerb: { wall: EAST, from: uo(south(24, -1.5)), to: uo(south(-3, -1.5)) },
  },
  storeys: Object.fromEntries(all.map((i) => [i, [[long(i), 'blind']]])),
  plain: all.map((i) => [name(i), 0, null, -1.9, GF, 0, DARK]),
  panes: [
    ...all.filter((i) => i >= END && i < EAST).map((i) => row(i, 0.1, 3.9, 0, i === END ? SMALL : OFFICE)), row(EAST, 0.5, 3.9, 0, OFFICE, 13.1), row(6, 0.5, 3.9, 0),
    ...[SOUTH + 2, SOUTH + 3].map((i) => row(i, 0.6, 3.9, 0)),
  ],
  boxes: [
    ...seen.flatMap((i) => TOPS.map((k) => [name(i), 0, long(i), K(k) + 2.72, K(k) + 3.02, 0, 0.12, SOFFIT])),
    ...seen.filter((i) => i >= END && i < SOUTH).map((i) => [name(i), 0, long(i), 3.93, 4.09, 0, 0.7, WHITE]), [name(SOUTH), L - 14.4, L + 0.6, 3.93, 4.09, 0, 0.7, WHITE],
    ...sides.flatMap(([a, b], i) => [...TOPS, 5].map((k) => [slab(i), 0, len(minus(a, b)), K(k) - 0.2, K(k) + 0.25, -0.3, 0, WHITE])),
    ...[0, 1, 2, 3].map((k) => [name(SOUTH + k), 0, long(SOUTH + k), -1.9, 0.55, 0, 0.1, CONCRETE]), [name(EAST), 0, 13, -1.9, 0.45, 0, 0.1, CONCRETE],
    // the ground falls about a metre from the house to the avenue
    ...[0, 1, 2, 3, 4].map((k) => [name(EAST), 0.4 + 0.4 * k, 4.4, -1.9, -0.7 + 0.17 * k, 0.1, 1.9, 0xa8a59d]),
    ...[[4.6, 14.6, 0.5, 4.4, -0.4], [4.6, 14.6, 4.4, 8.2, -0.8], [0.4, 4.4, 2.3, 6.8, -0.75]].flatMap(([a, z, o, q, y]) => [[name(EAST), a, z, -1.9, y, o, q, CONCRETE], [name(EAST), a + 0.2, z - 0.2, -1.8, y + 0.07, o + 0.2, q - 0.2, 0x56633c]]),
    [name(END), 3.2, 9.3, -1.9, -0.3, 1.5, 4.6, CONCRETE], [name(END), 3.4, 9.1, -1.8, -0.23, 1.7, 4.4, 0x56633c],
    ...hoops.flatMap((u) => { const y = -0.9 + 0.035 * (27 - u); return [[u, u + 0.06, y - 0.4, y + 0.9], [u + 1.34, u + 1.4, y - 0.4, y + 0.9], [u, u + 1.4, y + 0.9, y + 0.96]].map((q) => ['kerb', ...q, -0.03, 0.03, STEEL]); }),
  ],
  floors: sides.flatMap(([a, b], i) => [...TOPS, 5].map((k) => [slab(i), [[0, 0], [len(minus(a, b)), 0], local(i, inner[i]), local(i, inner[i + 1])], K(k) - 0.19, false, SOFFIT])),
  boards: [
    ...seen.flatMap((i) => TOPS.flatMap((k) => glass(i, K(k) + 0.1, K(k) + 2.72))), ...seen.filter((i) => i >= END && i < SOUTH).flatMap((i) => glass(i, 4.1, 6.6)), ...glass(SOUTH, 4.1, 6.6, L - 14.4), ...[6, SOUTH + 2, SOUTH + 3].flatMap((i) => glass(i, 4.1, 6.6)),
    ...planted.flatMap((i) => { const l = len(minus(...sides[i])), n = Math.max(1, Math.round(l / 7)); return TOPS.flatMap((k) => Array.from({ length: n }, (_, j) => [slab(i), (l * j) / n, (l * (j + 1)) / n, K(k) + 0.2, K(k) + 0.85, -0.4, (i + j + k) % 3 ? 'grass' : 'blond'])); }),
    ...[0, 1].map((k) => [name(SOUTH), L - 14.4 + 7.2 * k, L - 7.2 + 7.2 * k, 0.55, 3.9, 0.06, 'frosted', 0.04]), ...[0, 1].map((k) => [name(EAST), 0.05 + 6.5 * k, 6.5 + 6.5 * k, 0.45, 3.9, 0.06, 'frosted', 0.04]),
    [name(SOUTH), 0, L - 14.4, 0.55, 6.6, 0.06, 'mesh'],
    ...[SOUTH + 1, 7].flatMap((i) => [0, 1, 2].map((k) => [name(i), (long(i) * k) / 3, (long(i) * (k + 1)) / 3, 0.55, 6.6, 0.06, 'mesh'])), ...[8, 9].map((i) => [name(i), 0, long(i), 0, 6.6, 0.06, 'mesh']),
    [name(END), 0.05, 1.3, 2.6, 3.1, 0.12, 'zenith', 0.6], [name(END), 0.05, 1.4, 1, 1.4, 0.08, 'counter', 0.1],
    [name(END), 4.85, 6.05, 0.02, 2.7, 0.08, 'flame', 0.15], [name(END), 1.8, 2.9, 0.2, 1.3, 0.09, 'poster', 0.1], [name(END), 3.1, 4.1, 1.3, 2.3, 0.09, 'poster', 0.1],
    [name(COURT), 14, 17.4, 2.5, 3.15, 0.12, 'eurolife', 0.7],
  ],
  pictures: {
    sky: [640, 136, mirror('#3f7fc4', '#9dbfd8', 3)], shade: [640, 136, mirror('#33475a', '#71828c', 8)],
    'grass': [420, 40, grass(5, false)], 'blond': [420, 40, grass(9, true)], 'frosted': [640, 300, frosted], 'mesh': [560, 385, mesh], 'flame': [120, 268, flame], 'poster': [128, 128, poster],
    'counter': [264, 48, counter], 'zenith': [168, 66, word('Zeniθ', '#d8202e', 'round')], 'eurolife': [272, 52, word('EUROLIFE', '#e8c81e', 'plain')],
  },
  street: [
    ['clear', name(EAST), ...uo([17.8, -4.7]), 1.5, 'tree'], ['clear', name(EAST), ...uo([27.5, -28.5]), 1.5, 'tree'],
    tree('orange', 9.6, -4.6, 1.3), tree('orange', 5.6, -16.1, 1.2), tree('orange', 17.1, -21, 1.3),
    tree('cypress', 7.8, -2.4, 0.4), tree('cypress', 10.4, -2.9, 0.4), tree('cypress', 12, -10.1, 0.42), tree('cypress', 7.8, -11.9, 0.4),
    ['cypress', name(END), 4.4, 3.3, 0.4], ['cypress', name(END), 6.9, 2.2, 0.4],
    ...[[8.2, -6.5], [10.6, -7.4], [8.6, -9], [11, -12.4], [9.2, -14], [6.4, -13.5], [8.6, -17]].map(([x, z]) => tree('bush', x, z, 0.7)),
    ...[[3.8, 2.6], [5.6, 3.8], [7.6, 3.6], [8.8, 2.6]].map(([u, o]) => ['bush', name(END), u, o, 0.7]),
  ],
  glows: [[name(END), 3.5, 1.4, 3.2, 3, 2, 1.2], [name(COURT), 15.5, 1.4, 3, 2, 2, 1.4]],
};

export const PORTRAITS = { '29_18': { 27646: wavy } };
