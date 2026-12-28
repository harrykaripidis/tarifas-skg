// Πλατεία Πλαστήρα in Παγκράτι, where Ευτυχίδου, Προφήτη Ηλία and the streets of the bus stops meet, measured on panoramas of 2022 (Mapillary 1419365755501111, 465320285673963,
// 579055567022010, 804637947333663, 127207410190745, 2331482807006319, 1386474578497322, 757532868796010). See src/world/portrait.js for what the numbers are. The names of doctors are left out.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [817, 809];
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const shade = (g, w, h, a, b) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) box(g, dark, 0, y, w, 2); };
const wall = (ring, i) => { const A = ring[i], B = ring[(i + 1) % ring.length], len = Math.hypot(A[0] - B[0], A[1] - B[1]), r = [(A[0] - B[0]) / len, (A[1] - B[1]) / len]; return { len, r, n: [-r[1], r[0]] }; };
/** By how much a thing that stands out 1 m is longer than its wall where wall l meets wall r on its right; less than nothing in an inner corner. */
const turn = (ring, l, r) => { const a = wall(ring, l), b = wall(ring, r), c = a.n[0] * b.n[0] + a.n[1] * b.n[1]; return Math.sign(a.r[0] * b.n[0] + a.r[1] * b.n[1]) * Math.sqrt((1 - c) / (1 + c)); };
/** The same line, o out of the walls, that goes round the corners from one front to the next. parts: [name, wall] from left to right. */
const along = (ring, parts, from, to, o) => parts.map(([f, i], k) => [f, k ? -o * turn(ring, parts[k - 1][1], i) : from, k < parts.length - 1 ? wall(ring, i).len + o * turn(ring, i, parts[k + 1][1]) : to]);
const path = (parts, from, to) => [[parts[0][0], from], ...parts.slice(0, -1).map(([f]) => [f, null]), [parts.at(-1)[0], to]];
/** Balconies that go round corners, which those of the game cannot, on the storeys whose floors are at ys. */
function balcony(ring, parts, from, to, D, ys, col, slab, kind = 'bars', high = 0.95) {
  const key = `${parts[0][0]}${from}`, [l, r] = [`${key}l`, `${key}r`], o = D - 0.05;
  return {
    frames: { [l]: { wall: parts[0][1], from: [from, 0], to: [from, D] }, [r]: { wall: parts.at(-1)[1], from: [to, D], to: [to, 0] } },
    sweeps: ys.map((y) => ({ path: path(parts, from, to), col: slab, profile: [[0, y - 0.2], [D, y - 0.2], [D, y + 0.12], [0, y + 0.12]] })),
    rails: ys.flatMap((y) => [...along(ring, parts, from, to, o).map(([f, a, z]) => [f, a, z, y + 0.12, high, o, kind, col]), [l, 0, null, y + 0.12, high, -0.03, kind, col], [r, 0, null, y + 0.12, high, -0.03, kind, col]]),
  };
}
/** A portrait with what the pieces add to it. */
const joined = (p, ...more) => more.reduce((a, m) => ({ ...a, frames: { ...a.frames, ...m.frames }, sweeps: [...(a.sweeps || []), ...(m.sweeps || [])], rails: [...(a.rails || []), ...(m.rails || [])], boxes: [...(a.boxes || []), ...(m.boxes || [])] }), p);
/** Pictures that nobody reads need fewer pixels than they were drawn for: k of them each way. */
const coarser = (p, k, ...names) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([n, [w, h, draw]]) => (names.includes(n) ? [n, [Math.round(w * k), Math.round(h * k), (g, W, H) => { g.save(), g.scale(W / w, H / h), draw(g, w, h), g.restore(); }]] : [n, [w, h, draw]]))) });

/** A corner that was built round: the points from t metres before it to t metres after it, in n straight pieces. */
const round = (a, c, b, t, n) => { const to = (p) => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [(p[0] - c[0]) / l * t, (p[1] - c[1]) / l * t]; }, p = to(a), q = to(b); return row(n + 1, (k) => { const s = k / n; return [c[0] + (1 - s) ** 2 * p[0] + s * s * q[0], c[1] + (1 - s) ** 2 * p[1] + s * s * q[1], 1]; }); };
const FRENCH = 3;
const lens = (ring) => ring.map((_, i) => wall(ring, i).len);
const windowsAt = (f, us, ys, high, layer = WINDOW, wide = 2.6) => ys.flatMap((y) => us.map((u) => [f, u - wide / 2, u + wide / 2, y, y + high, 0.03, layer, 0, 1, 1]));
const cooler = (f, u, y, o = 0) => [f, u, u + 0.85, y, y + 0.6, o, o + 0.35, 0xc9c8c0];
/** Shutters of wood, leaves of them side by side, with the three small panes on top that the houses of the thirties have. */
const leaves = (n, col, dark, glass) => (g, w, h) => { ground(g, w, h, dark); for (let k = 0; k < n; k++) { const x = (w * k) / n + 3, l = w / n - 6; box(g, col, x, 3, l, h - 6), box(g, glass, x + l * 0.2, h * 0.08, l * 0.6, h * 0.2), box(g, col, x, h * 0.17, l, 4); for (let y = h * 0.36; y < h * 0.92; y += 7) box(g, dark, x + l * 0.16, y, l * 0.68, 2.5); } };
/** A roller blind nearly down in a white frame. */
const roller = (col, dark, gap = 0) => (g, w, h) => { ground(g, w, h, '#e3ddcc'), shade(g, w, h, '#76838a', '#3d454a'), box(g, '#e3ddcc', 0, 0, w, 5), box(g, '#e3ddcc', 0, 0, 5, h), box(g, '#e3ddcc', w - 5, 0, 5, h), box(g, col, 5, 5, w - 10, (h - 5) * (1 - gap)); for (let y = 9; y < h * (1 - gap); y += 6) box(g, dark, 5, y, w - 10, 1.5); };
const lines = (g, w, y, step, n, col, high, r = dice(5)) => { for (let k = 0; k < n; k++) { let x = w * (0.18 + 0.1 * r()); while (x < w * 0.78) { const l = w * (0.04 + 0.09 * r()); box(g, col, x, y + step * k, l, high), (x += l + w * 0.02); } } };
/** A tag of loops that spells nothing. */
const tag = (back, seed, col) => (g, w, h) => { const r = dice(seed); ground(g, w, h, back), (g.strokeStyle = col), (g.lineWidth = 3), (g.lineCap = 'round'), g.beginPath(); let x = w * 0.1; g.moveTo(x, h * 0.6); while (x < w * 0.8) { const s = w * (0.05 + 0.08 * r()); g.bezierCurveTo(x - s, h * 0.2 * r(), x + 2 * s, h * 0.3 * r(), x + s, h * 0.5), g.bezierCurveTo(x, h * (0.7 + 0.3 * r()), x + 2 * s, h * 0.9, (x += 1.7 * s), h * 0.45); } g.stroke(); };

// --- north-east: the yellow house of the thirties, round at the corner
const YELLOW = 0xc4b182, EDGE = 0xb19c80, YG = 4.7, YF = 3.3, IRON = 0x4b4a47, CREAM = 0xcfc6b0;
const YR = [[47.1, -11.9, 0], [43.7, 10.3, 1], ...round([43.7, 10.3], [30.7, 8.4], [33.9, -13.9], 3.6, 3), [33.9, -13.9, 0]], YP = [['W', 5], ['C', 4], ['D', 3], ['E', 2], ['S', 1]], yl = lens(YR);
const yellow = joined({
  name: 'plastira yellow', at: AT, seed: 20374, levels: 3, gf: YG, fh: YF, back: 0, first: 9, paint: YELLOW, sun: true, ring: YR,
  frames: Object.fromEntries(YP.map(([f, i]) => [f, { wall: i }])),
  storeys: Object.fromEntries(YP.map(([, i]) => [i, [[yl[i], 'blind']]])),
  plain: YP.map(([f]) => [f, 0, null, -0.8, YG, 0, YELLOW]),
  panes: [['W', 0.35, 1.65, 0, 2.9, 0.04, DOOR], ['W', 2.7, 5.2, 0.4, 2.7, 0.04, BIG, SMALL], ['W', 6.3, 9.1, 0.3, 3.9, 0.04, BIG, OFFICE], ['W', 11.6, 14.4, 0.5, 2.7, 0.04, SHOP, CAFE], ['S', 0.8, 4, 0.5, 2.7, 0.04, SHOP, CAFE], ['S', 5.7, 8.5, 0.1, 2.9, 0.04, BIG, OFFICE]],
  boxes: [
    ['W', 3.8, 8.8, YG - 0.2, 11.1, 0, 0.8, YELLOW], ['W', 3.4, 9.2, 11.02, 11.42, 0, 1.25, EDGE], ['W', 0.1, 1.95, 3.05, 3.25, 0, 0.9, EDGE], ['W', 0.15, 0.33, -0.8, 3, 0, 0.1, 0xb9b2a4], ['W', 1.67, 1.85, -0.8, 3, 0, 0.1, 0xb9b2a4],
    ...[0.6, 1.2, 1.8, 2.4, 3, 3.6, 4.2].flatMap((y) => [['W', 1.95, 2.65, y, y + 0.04, 0, 0.025, 0x8f7f58], ['W', 5.25, 6.2, y, y + 0.04, 0, 0.025, 0x8f7f58]]),
    ['D', -0.05, yl[3] + 0.05, 3.4, 3.52, 0, 0.35, EDGE], ['D', 0.05, yl[3] - 0.05, -0.8, 0.15, 0, 0.6, 0xa49c8d],
    cooler('W', 5.6, 3.1), cooler('W', 10.5, 3.2), cooler('C', 0.7, 3.3), cooler('E', 0.4, 3.3), cooler('W', 9.4, YG + 1.9), cooler('W', 13, YG + 2.1), cooler('W', 9.6, YG + YF + 1.9), cooler('S', 3.6, YG + YF + 1.9),
    ['C', 0.75, 1.3, 1.5, 1.95, 0, 0.05, 0x2f4a3c], ['E', 0.7, 1.3, 1.7, 2.1, 0, 0.05, 0x2f4a3c], ['W', 5.5, 6, 2.1, 2.4, 0, 0.05, 0x2f4a3c],
  ],
  sweeps: [{ path: path(YP, 0, yl[1]), col: EDGE, profile: [[0, 10.95], [0.5, 11.1], [0.5, 11.34], [0, 11.5]] }],
  cloths: [['W', 2.3, 5.55, 3.6, 1, 0.85, CREAM], ['W', 11.1, 14.9, 3.05, 1, 0.75, CREAM], ['D', 0.02, yl[3] - 0.02, 3.4, 0.7, 0.55, CREAM], ['S', 0.4, 4.4, 3.05, 1, 0.75, CREAM], ['W', 0.6, 3.3, YG + YF + 2.7, 0.8, 1.2, 0x9c9486], ['W', 13.9, 17.2, YG + YF + 2.7, 0.8, 1.2, CREAM], ['S', 1, 3.2, YG + YF + 2.7, 0.7, 1.4, CREAM], ['S', 5.6, 8, YG + YF + 2.7, 0.7, 1.4, CREAM]],
  hedges: [['C', 1.1, 1.9, 0.4, 1.7], ['E', 0.1, 1.9, 0.45, 1.2], ['S', 0.2, 4.3, 0.5, 0.7]],
  boards: [
    ...[0, 1].flatMap((k) => { const y = YG + YF * k; return [...[5.1, 7.5].map((u) => ['W', u - 0.95, u + 0.95, y + 0.75, y + 2.45, 0.84, k ? 'pink' : 'red', 0.02]), ['W', 1.2, 2.7, y + 0.7, y + 2.5, 0.05, k ? 'pink' : 'leaf', 0.02], ['W', 10.8, 12.1, y + 0.13, y + 2.5, 0.05, 'leaf', 0.02], ['W', 14.6, 16.5, y + 0.13, y + 2.5, 0.05, k ? 'pink' : 'leaf', 0.02], ['D', 0.02, yl[3] - 0.02, y + 0.75, y + 2.5, 0.05, 'four', 0.02], ['S', 1.4, 2.7, y + 0.13, y + 2.5, 0.05, 'leaf', 0.02], ['S', 6.1, 7.6, y + 0.13, y + 2.5, 0.05, k ? 'pink' : 'leaf', 0.02]]; }),
    ['W', 9.5, 10.25, 0.7, 3, 0.06, 'list'], ['W', 11.9, 14.1, 3.25, 4.45, 0.05, 'pink', 0.02], ['S', 0.9, 3.8, 3.25, 4.45, 0.05, 'grey', 0.02], ['D', 0.2, yl[3] - 0.2, 0.15, 3.3, 0.05, 'entry', 0.25], ['D', 0.2, yl[3] - 0.2, 3.55, 4.4, 0.05, 'arch'],
    ['S', 5.5, 8.7, 2.95, 3.6, 0.1, 'agent', 0.2], ['S', 5.9, 8.4, 3.65, 4.45, 0.05, 'grey', 0.02],
  ],
  pictures: {
    red: [150, 134, roller('#8f5a50', '#75463e')], pink: [150, 134, roller('#a48778', '#8a6f62', 0.12)], grey: [150, 90, roller('#807d78', '#696661')], leaf: [120, 200, leaves(2, '#c9c5b8', '#77736a', '#59636a')], four: [170, 170, leaves(4, '#c9c5b8', '#77736a', '#59636a')],
    list: [90, 276, (g, w, h) => { ground(g, w, h, '#1e1f21'), says(g, 'ΦΩΤΟΓΡΑΦΙΑ', w / 2, h * 0.07, w * 0.86, 'plain', h * 0.05, '#e6e4dc'); ['ΓΑΜΟΥ', 'ΒΑΠΤΙΣΗΣ', 'ΜΟΔΑΣ', 'ΠΡΟΪΟΝΤΩΝ', 'ΚΤΙΡΙΩΝ', 'ΔΙΑΒΑΤΗΡΙΩΝ', 'ΤΑΥΤΟΤΗΤΑΣ', 'ΠΟΡΤΡΑΙΤΑ'].forEach((t, k) => says(g, t, w / 2, h * (0.18 + 0.1 * k), w * 0.8, 'plain', h * 0.036, '#d6d4cc')); }],
    entry: [130, 300, (g, w, h) => { shade(g, w, h, '#17120e', '#2b2018'); for (let k = 0; k < 4; k++) box(g, ['#6d675c', '#5e584e', '#4f4a41', '#403b34'][k], w * 0.03 * k, h * (0.95 - 0.05 * k), w * (1 - 0.06 * k), h * 0.05); oval(g, '#e0a85a', w * 0.5, h * 0.24, 5, 7), box(g, '#5a3a24', w * 0.3, h * 0.45, w * 0.4, h * 0.3); const r = dice(9); for (let k = 0; k < 70; k++) oval(g, ['#3f5c33', '#54743f', '#6d8a4c'][k % 3], (r() < 0.5 ? 0.16 : 0.86) * w + w * 0.2 * (r() - 0.5), h * r(), 7, 5); }],
    arch: [130, 85, (g, w, h) => { ground(g, w, h, '#b5a274'), (g.fillStyle = '#26211d'), g.beginPath(), g.moveTo(8, h), g.lineTo(8, h * 0.3), g.quadraticCurveTo(w / 2, -h * 0.12, w - 8, h * 0.3), g.lineTo(w - 8, h), g.fill(); for (let k = 0; k < 6; k++) box(g, '#5c564d', w * (0.14 + 0.14 * k), h * 0.3, 2.5, h); }],
    agent: [350, 72, (g, w, h) => { ground(g, w, h, '#dedcd5'), box(g, '#c4412f', w * 0.03, h * 0.45, h * 0.5, h * 0.4), (g.fillStyle = '#c4412f'), g.beginPath(), g.moveTo(w * 0.015, h * 0.47), g.lineTo(w * 0.03 + h * 0.25, h * 0.1), g.lineTo(w * 0.045 + h * 0.5, h * 0.47), g.fill(), says(g, 'ΜΕΣΙΤΙΚΟ ΓΡΑΦΕΙΟ', w * 0.58, h * 0.52, w * 0.7, 'plain', h * 0.42, '#6b6a68'); }],
  },
  glows: [['W', 13, 1.2, 2.6, 2.4, 1.9, 1.2], ['S', 2.4, 1.2, 2.6, 2.4, 1.9, 1.2]],
}, balcony(YR, YP, 8.85, yl[1] - 0.6, 0.9, [YG, YG + YF], IRON, EDGE), balcony(YR, YP.slice(0, 1), 0.3, 3.7, 0.75, [YG, YG + YF], IRON, EDGE));

// --- east: the narrow end of the flats between the two streets, with the pastry shop
const BEIGE = 0xc6b599, GG = 4.4, GF = 3, gy = (k) => GG + GF * (k - 1), RAIL = 0x94582f, MARBLE = 0xb9b5ab, BLUE = 0x2b4d8c;
const GR = [[60.3, 30.6, 0], [58.7, 43.2, 2], [51.3, 42.4, 2], [55.1, 47, 0], [46.5, 53.9, 1], [29.3, 32.7, 1], [31.1, 26.9, 1]], GP = [['N', 6], ['W', 5], ['S', 4]], gl = lens(GR);
const script = (g, w, h) => { ground(g, w, h, '#cfccc4'), says(g, 'Αθηναϊκό', w * 0.5, h * 0.3, w * 0.3, 'brush', h * 0.34, '#6a6863'), says(g, 'Γαλακτομπούρεκο Τριανταφύλλου', w * 0.5, h * 0.7, w * 0.86, 'brush', h * 0.36, '#6a6863'); };
const prow = joined({
  name: 'plastira prow', at: AT, seed: 17593, levels: 7, gf: GG, fh: GF, back: 0, first: 9, paint: BEIGE, sun: true, ring: GR,
  frames: { N: { wall: 6 }, W: { wall: 5 }, S: { wall: 4 } },
  storeys: { 6: [[0.6, 'blind'], [11.4, 'flats'], [13, 'blind'], [23.6, 'flats'], [gl[6], 'blind']], 5: [[0.5, 'blind'], [gl[5], 'flats']], 4: [[22.8, 'flats'], [gl[4], 'blind']] },
  plain: [['N', 0, null, -0.8, GG, 0, MARBLE], ['W', 0, null, -0.8, GG, 0, MARBLE], ['S', 0, null, -0.8, GG, 0, MARBLE]],
  panes: [
    ['N', 0.6, 4.6, 0.1, 3.4, 0.04, BIG, CLOTHES, 1], ['N', 5.3, 9.2, 0.1, 3.4, 0.04, SHOP, MARKET, 1], ['N', 9.8, 11.2, 0, 3, 0.04, DOOR], ['N', 12, 15.6, 0.1, 3.4, 0.04, BIG, SMALL, 1], ['N', 16.4, 20.4, 0.1, 2.9, 0.04, SHOP, SMALL, 1], ['N', 21.4, 23.7, 0, 2.5, 0.04, BIG, SMALL, 1],
    ['W', 2.4, 3.6, 0, 2.7, 0.04, DOOR], ['S', 1, 4.4, 0.7, 3, 0.04, BIG, CAFE], ...[5.4, 9.6, 13.8].map((u) => ['S', u, u + 3.4, 0.1, 3.3, 0.04, SHOP, SMALL]), ['S', 18, 19.4, 0, 3, 0.04, DOOR], ['S', 20.4, 26, 0.1, 3.3, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    ...[[0, 0.55], [4.65, 5.2], [11.3, 11.9], [15.7, 16.3], [20.5, 21.3], [23.9, 24.7], [28.7, 29.44]].map(([a, z]) => ['N', a, z, -0.8, 4.15, 0, 0.14, 0xc4c1b8]), ['W', 0, 0.75, -0.8, 4.15, 0, 0.14, 0xc4c1b8], ['W', gl[5] - 0.75, gl[5], -0.8, 4.15, 0, 0.14, 0xc4c1b8], ...[0.3, 4.6, 8.95, 13.1, 17.3, 19.6].map((u) => ['S', u, u + 0.6, -0.8, 4.15, 0, 0.12, 0xc4c1b8]),
    ['N', 24.9, 28.5, 0.15, 0.6, 0, 0.05, 0x2f3236], ['W', 0.9, 2.2, 0.15, 0.6, 0, 0.05, 0x2f3236], ['W', 3.8, 5.2, 0.15, 0.6, 0, 0.05, 0x2f3236], ['N', 24.9, 28.5, 3.5, 4.1, 0, 0.05, 0x43464a], ['N', 16.4, 20.4, 3, 3.6, 0, 0.6, 0x8d8b85],
    // the sides of the awning of the pastry shop
    ['W', -0.3, -0.26, 2.7, 3.92, 0.05, 1.7, 0xbcae95], ['W', gl[5] + 0.26, gl[5] + 0.3, 2.7, 3.92, 0.05, 1.7, 0xbcae95], cooler('N', 25.4, gy(3) + 0.9), cooler('N', 25.4, gy(5) + 0.9),
  ],
  cloths: [['W', -0.3, gl[5] + 0.3, 4.12, 1.7, 0.2, 0xbcae95], ['N', 17, 20, gy(2) - 0.3, 1.2, 0.35, BLUE], ['N', 1, 6, gy(4) - 0.3, 1.3, 0.8, BLUE], ['N', 6.3, 11, gy(6) - 0.3, 1.3, 0.6, 0xb9ad96], ['S', 0.6, 8.4, gy(3) - 0.3, 1.4, 0.8, BLUE], ['S', 8.7, 16, gy(3) - 0.3, 1.4, 0.8, BLUE], ['S', 0.6, 7, gy(5) - 0.3, 1.4, 0.7, BLUE], ['S', 9, 17, gy(4) - 0.3, 1.4, 0.8, BLUE], ['S', 5, 14, gy(7) - 0.3, 1.4, 0.7, BLUE], ['S', 5, 16.8, 4.05, 1.3, 0.9, 0x8a6a4c]],
  boards: [
    ['W', -0.3, gl[5] + 0.3, 2.62, 3.92, 1.73, 'awning', 0.15], ['W', 0.5, gl[5] - 0.5, gy(1) + 1.05, gy(2) - 0.12, 1.14, 'dentist', 0.05], ['N', 20.2, 22.4, gy(1) + 1.05, gy(2) - 0.12, 1.14, 'dentist2', 0.05],
    ['W', 1, 5.1, 2.8, 3.6, 0.06, 'script', 0.2], ['N', 24.9, 28.5, 2.65, 3.45, 0.06, 'script', 0.2], ['N', 24.9, 28.5, 0.65, 2.6, 0.05, 'window', 0.45], ['W', 0.9, 2.2, 0.65, 2.7, 0.05, 'cakes', 0.45], ['W', 3.8, 5.2, 0.65, 2.7, 0.05, 'cakes', 0.45], ['N', 21.4, 23.8, 2.55, 4.1, 0.1, 'yellow', 0.2],
  ],
  pictures: {
    awning: [680, 132, (g, w, h) => { shade(g, w, h, '#c6b89d', '#b9ab90'), says(g, 'ΑΘΗΝΑΪΚΟ', w * 0.5, h * 0.24, w * 0.6, 'slab', h * 0.42, '#b0675a'), says(g, 'ΓΑΛΑΚΤΟΜΠΟΥΡΕΚΟ', w * 0.5, h * 0.52, w * 0.46, 'slab', h * 0.19, '#b47668'), says(g, 'ΤΡΙΑΝΤΑΦΥΛΛΟΥ', w * 0.5, h * 0.72, w * 0.46, 'slab', h * 0.19, '#b47668'), box(g, '#9c8e75', 0, h * 0.82, w, 2), says(g, '210 000 0000', w * 0.16, h * 0.91, w * 0.24, 'plain', h * 0.14, '#3c3934'); }],
    dentist: [420, 150, (g, w, h) => { shade(g, w, h, '#1f4a94', '#183b7a'), says(g, 'ΟΔΟΝΤΙΑΤΡΕΙΟ', w / 2, h * 0.24, w * 0.7, 'slab', h * 0.22, '#e8eaee'), says(g, 'DENTIST', w / 2, h * 0.52, w * 0.45, 'slab', h * 0.22, '#e8eaee'), lines(g, w, h * 0.72, h * 0.13, 2, '#c3cbdb', h * 0.05); }],
    dentist2: [200, 160, (g, w, h) => { shade(g, w, h, '#1f4a94', '#183b7a'), says(g, 'ΟΔΟΝΤΙΑΤΡΕΙΟ', w / 2, h * 0.3, w * 0.8, 'slab', h * 0.15, '#e8eaee'), says(g, 'DENTIST', w / 2, h * 0.52, w * 0.5, 'slab', h * 0.15, '#e8eaee'), lines(g, w, h * 0.7, h * 0.12, 2, '#c3cbdb', h * 0.04); }],
    script: [400, 86, script],
    window: [360, 195, (g, w, h) => { shade(g, w, h, '#efeae0', '#d8d2c4'), box(g, '#a3261f', 0, 0, w, h * 0.55); const r = dice(3); for (let k = 0; k < 60; k++) box(g, '#e9dcd4', w * r(), h * 0.53 * r(), 2, 2); for (let k = 0; k < 14; k++) { const x = (w * (k + 0.2)) / 14, u = h * (0.14 + 0.12 * r()); box(g, '#3a3836', x, h * 0.93 - u, w * 0.045, u), (g.fillStyle = '#3a3836'), g.beginPath(), g.moveTo(x - 3, h * 0.93 - u), g.lineTo(x + w * 0.022, h * 0.86 - u), g.lineTo(x + w * 0.045 + 3, h * 0.93 - u), g.fill(); } box(g, '#8f8c86', w * 0.49, 0, 5, h); }],
    cakes: [130, 200, (g, w, h) => { shade(g, w, h, '#5a4636', '#2d221a'); for (const y of [0.42, 0.62, 0.82]) { box(g, '#c9c2b4', 0, h * y, w, 4); for (let k = 0; k < 5; k++) oval(g, ['#d8a552', '#8a4f28', '#eadbb8'][k % 3], w * (0.12 + 0.19 * k), h * y - 6, 10, 7); } box(g, '#c23a30', w * 0.3, h * 0.08, w * 0.4, h * 0.16), box(g, '#e8e2d5', w * 0.34, h * 0.13, w * 0.32, 4); }],
    yellow: [240, 155, (g, w, h) => { shade(g, w, h, '#d9b92c', '#c7a71f'), says(g, 'ΗΛΕΚΤΡΟΛΟΓΙΚΑ', w / 2, h * 0.2, w * 0.7, 'plain', h * 0.12, '#33363c'), says(g, 'ΑΦΟΙ ΤΑΜΠΑΞΗ', w / 2, h * 0.45, w * 0.84, 'slab', h * 0.22, '#2c4f8c'), lines(g, w, h * 0.66, h * 0.11, 3, '#4a4a3c', h * 0.04); }],
  },
  glows: [['N', 26.7, 1.2, 2.8, 2.7, 2.1, 1.4], ['W', 3, 1.3, 3, 2.7, 2.1, 1.4]],
}, balcony(GR, GP, 0.6, 22.6, 1.1, [gy(1)], RAIL, 0xb3a68f), balcony(GR, GP.slice(0, 1), 0.7, 11.3, 1.1, row(5, (k) => gy(k + 2)), RAIL, 0xb3a68f), balcony(GR, GP.slice(0, 1), 13.1, 23.5, 1.1, row(5, (k) => gy(k + 2)), RAIL, 0xb3a68f), balcony(GR, GP.slice(1), 0.6, 22.5, 1.1, row(5, (k) => gy(k + 2)), RAIL, 0xb3a68f));

// --- south: the grey house with the round corner
const PLASTER = 0xb0b4b2, FOOT = 0x666e6b, LG = 4.1, LF = 3.2, L1 = LG, L2 = LG + LF, SHADOW = 0x868a87;
const LR = [[-21.4, 43.8, 1], ...round([-21.4, 43.8], [-20.7, 35.5], [-10.9, 36.5], 2, 3), [-10.9, 36.5, 0], [-11.1, 44.5, 0]], LP = [['N', 4], ['C', 3], ['D', 2], ['E', 1], ['W', 0]], ll = lens(LR);
const band = (y0, y1, o, col, o1 = o) => ({ path: path(LP, 0, ll[0]), col, profile: [[0, y0], [o, y0], [o1, y1], [0, y1]] });
const loveit = (g, w, h) => { ground(g, w, h, '#d3d4d0'); const c = '#26282a'; says(g, 'λove', w * 0.44, h * 0.42, w * 0.44, 'brush', h * 0.5, c), says(g, 'it', w * 0.42, h * 0.74, w * 0.16, 'brush', h * 0.4, c), says(g, 'athens', w * 0.62, h * 0.78, w * 0.18, 'plain', h * 0.09, c), (g.strokeStyle = c), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.34, h * 0.14), g.quadraticCurveTo(w * 0.48, h * 0.02, w * 0.6, h * 0.16), g.stroke(); };
const old = joined({
  name: 'plastira old', at: AT, seed: 17019, levels: 3, gf: LG, fh: LF, back: 0, first: 9, paint: PLASTER, sun: true, ring: LR,
  frames: Object.fromEntries(LP.map(([f, i]) => [f, { wall: i }])),
  storeys: Object.fromEntries(LP.map(([, i]) => [i, [[ll[i], 'blind']]])),
  plain: LP.map(([f]) => [f, 0, null, -0.8, LG, 0, PLASTER]),
  panes: [['N', 0.9, 2.7, 0, 2.7, 0.06, BIG, SMALL], ['N', 4.6, 7.2, 0.6, 2.75, 0.06, BIG, CLOTHES], ['W', 0.3, 2.1, 0.6, 2.75, 0.06, BIG, CLOTHES], ['W', 3.85, 4.85, 0, 2.6, 0.06, DOOR], ['W', 5.15, 6.15, 0, 2.6, 0.06, DOOR]],
  boxes: [['N', 0, 0.75, 0.95, 3.9, 0, 0.12, 0xb7b9b5], ['N', 2.85, 3.4, 0.95, 3.9, 0, 0.12, 0xb7b9b5], ['W', 3.75, ll[0] - 0.02, L2 - 0.1, 10.42, 0, 0.75, 0xb7b9b5], ['N', 0.1, 0.75, L2 + 0.12, 10.3, 0, 0.3, 0xb7b9b5], ['W', 2.35, 2.45, 0.9, 6.9, 0, 0.12, 0xc3c4c0], cooler('W', 3, 2.75), cooler('N', 3.6, L2 + 1.8), ['E', 0.2, 0.75, 3.3, 3.6, 0, 0.05, 0x2c4f94]],
  sweeps: [band(-0.8, 0.95, 0.07, FOOT), ...[1.5, 2.05, 2.6, 3.15, 3.65, 4.9, 5.45, 6, 6.55].map((y) => band(y, y + 0.045, 0.025, SHADOW)), band(3.9, 4.35, 0.12, 0xb9bbb7, 0.3), band(4.35, 4.5, 0.3, 0xb9bbb7), band(6.85, 7.1, 0.1, 0xb9bbb7, 0.3), { path: path(LP, 0, ll[0]), col: 0x9da09c, profile: [[0, 10.2], [1, 10.4], [1, 10.62], [0, 10.75]] }],
  cloths: [['N', 4.3, 7.5, 2.95, 0.95, 0.75, 0xc4c2ba], ['W', 0.05, 2.32, 2.95, 0.95, 0.75, 0xc4c2ba]],
  boards: [
    ...[1.7, 5.6].map((u) => ['N', u - 0.85, u + 0.85, L1 + 0.55, L1 + 2.35, 0.06, 'pane', 0.02]), ['W', 0.6, 2.1, L1 + 0.55, L1 + 2.35, 0.06, 'pane', 0.02], ['W', 3.3, 4.2, L1 + 0.55, L1 + 2.35, 0.06, 'slim', 0.02], ['W', 4.9, 5.8, L1 + 0.55, L1 + 2.35, 0.06, 'slim', 0.02],
    ['N', 1.2, 3, L2 + 0.13, L2 + 2.5, 0.05, 'louvre', 0.02], ['N', 5, 6.8, L2 + 0.13, L2 + 2.5, 0.05, 'louvre', 0.02], ['D', 0.08, ll[2] - 0.08, L2 + 0.13, L2 + 2.5, 0.05, 'slim', 0.02], ['W', 1, 2.8, L2 + 0.13, L2 + 2.5, 0.05, 'louvre', 0.02], ['W', 4.1, 5, L2 + 0.6, L2 + 2.5, 0.78, 'slim', 0.02], ['W', 5.2, 6.1, L2 + 0.6, L2 + 2.5, 0.78, 'slim', 0.02],
    ['N', 4.5, 7.3, 3, 3.86, 0.1, 'love', 0.15], ['W', 0.2, 2.25, 3, 3.86, 0.1, 'love', 0.15], ['N', 0.9, 2.75, 2.8, 3.6, 0.07, 'let'], ['D', 0.02, ll[2] - 0.02, 1.35, 2.6, 0.05, 'right'], ['C', 0.3, ll[3] - 0.05, 1.35, 2.1, 0.05, 'left'],
    ['W', 3.8, 6.2, 2.72, 3.5, 0.1, 'tsapas', 0.35], ['W', 2.6, 3.6, 1.1, 1.9, 0.05, 'tag'],
  ],
  pictures: {
    pane: [140, 150, (g, w, h) => { ground(g, w, h, '#83867f'), shade(g, w, h, '#4c5356', '#262a2c'); for (const x of [0, 0.32, 0.64, 0.955]) box(g, '#a3a69f', w * x, 0, w * 0.045, h); box(g, '#a3a69f', 0, 0, w, 6), box(g, '#a3a69f', 0, h * 0.3, w, 5), box(g, '#a3a69f', 0, h - 6, w, 6), box(g, 'rgba(210,214,212,.25)', w * 0.36, h * 0.34, w * 0.27, h * 0.6); }],
    slim: [80, 180, leaves(2, '#b6b9b3', '#5d615e', '#454c50')], louvre: [150, 200, leaves(3, '#c5c7c2', '#4c504f', '#454c50')], love: [280, 104, loveit],
    let: [190, 82, (g, w, h) => { ground(g, w, h, '#cfcfca'), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, h * 0.24, w * 0.84, 'plain', h * 0.24, '#a8483f'), lines(g, w, h * 0.46, h * 0.17, 3, '#a8746c', h * 0.06); }],
    right: [110, 142, (g, w, h) => { ground(g, w, h, '#9c9e9a'); ['WHEN', 'NOTHING', 'GOES', 'RIGHT'].forEach((t, k) => says(g, t, w / 2, h * (0.14 + 0.24 * k), w * 0.92, 'slab', h * 0.17, '#26282a')); }],
    left: [90, 92, (g, w, h) => { ground(g, w, h, '#9c9e9a'), says(g, 'GO', w * 0.5, h * 0.28, w * 0.7, 'slab', h * 0.32, '#26282a'), says(g, 'LEFT', w * 0.5, h * 0.7, w * 0.9, 'slab', h * 0.32, '#26282a'); }],
    tsapas: [270, 88, (g, w, h) => { shade(g, w, h, '#d9c22f', '#c9ae24'), box(g, '#b8392c', w * 0.03, h * 0.2, w * 0.15, h * 0.6), box(g, '#d9c22f', w * 0.08, h * 0.2, w * 0.05, h * 0.42), box(g, '#b8392c', w * 0.84, h * 0.2, w * 0.13, h * 0.6), says(g, 'ΤΣΑΠΑΣ', w * 0.51, h * 0.52, w * 0.56, 'slab', h * 0.5, '#2e5a34'); }],
    tag: [110, 88, tag('#9c9e9a', 21, '#6a4a72')],
  },
  glows: [['W', 5, 1.1, 2.2, 1.7, 1.4, 1.8]],
}, balcony(LR, LP, 0.8, 3.7, 0.95, [L2], 0xc6c8c4, 0xb4b7b3));

// --- south: the flats over the café with the snacks
const ROSE = 0xb7a08e, TG = 4.4, TF = 3, ty = (k) => TG + TF * (k - 1), TR = [[-10.9, 36.5, 1], [-3.3, 36.6, 0], [-3.6, 48.8, 2], [-11.1, 48.7, 0]], tl = lens(TR);
const snack = joined({
  name: 'plastira snack', at: AT, seed: 17018, levels: 6, gf: TG, fh: TF, back: 1, first: 9, paint: ROSE, sun: true, ring: TR,
  frames: { N: { wall: 0 } }, storeys: { 0: [[0.5, 'blind'], [6.6, 'flats'], [tl[0], 'blind']] },
  plain: [['N', 0, null, -0.8, TG, 0, 0xb1aea6]],
  panes: [['N', 1.1, 5.7, 0, 3, 0.04, BIG, CAFE, 2], ['N', 6.3, 7.3, 0, 2.7, 0.04, DOOR]],
  boxes: [['N', 1, 5.8, 3, 4.05, 0, 0.12, 0x222325], ['N', 3.3, 3.42, 0, 3, 0.03, 0.1, 0x222325], ['N', 1, 1.12, 0, 3, 0.03, 0.12, 0x222325], ['N', 5.68, 5.8, 0, 3, 0.03, 0.12, 0x222325], cooler('N', 5.4, ty(1) + 0.15, 0.1)],
  cloths: [['N', 0.8, 6.3, ty(3) - 0.3, 1.5, 0.8, 0x8d8b84], ['N', 0.8, 6.3, ty(5) - 0.3, 1.4, 0.6, 0x9d988c]],
  rails: [['N', 0.7, 6.4, ty(2) + 0.15, 0.85, 1.02, 'plain', 0xa08a62]],
  boards: [['N', 1.05, 5.75, 3.05, 4, 0.15, 'snack', 0.4], ['N', 3, 5, ty(1) + 0.25, ty(1) + 1.15, 1.13, 'doctor'], ['N', 0.1, 0.95, 0.6, 2, 0.05, 'tag']],
  pictures: { snack: [480, 97, (g, w, h) => { shade(g, w, h, '#26272a', '#1a1b1d'), oval(g, '#c98a2c', w * 0.5, h * 0.18, w * 0.09, h * 0.14), says(g, 'ΚΑΦΕ', w * 0.36, h * 0.68, w * 0.24, 'plain', h * 0.34, '#d9dad8'), says(g, 'SNACK', w * 0.76, h * 0.68, w * 0.28, 'plain', h * 0.34, '#d9dad8'); }], doctor: [220, 99, plate(220, 99, '#1d2a4c', [['ΟΥΡΟΛΟΓΙΚΟ', 0.24, 'plain', 20, '#dcdfe6'], ['ΑΝΔΡΟΛΟΓΙΚΟ', 0.5, 'plain', 20, '#dcdfe6'], ['ΙΑΤΡΕΙΟ', 0.76, 'plain', 20, '#dcdfe6']])[2]], tag: [85, 140, tag('#b1aea6', 77, '#8e3a34')] },
  glows: [['N', 3.4, 1.2, 3, 2.6, 2, 1.3]],
}, balcony(TR, [['N', 0]], 0.6, 6.5, 1.1, row(5, (k) => ty(k + 1)), 0xb9b4a8, 0xaca092));

// --- south: the supermarket
const SAND = 0xbca98c, KR = [[4.4, 77.2, 0], [-8.9, 77.9, 2], [-12.7, 77.9, 2], [-12.7, 54.2, 0], [-11.4, 54.3, 2], [-9.4, 54, 2], [-9.4, 52.2, 2], [-3.4, 51.6, 2], [-3.6, 48.8, 0], [-3.3, 36.6, 1], [4.6, 37.4, 1]], kl = lens(KR);
const sklavenitis = joined({
  name: 'plastira sklavenitis', at: AT, seed: 17025, levels: 5, gf: TG, fh: TF, back: 0, first: 9, paint: SAND, ring: KR,
  frames: { E: { wall: 10 }, N: { wall: 9 } }, storeys: { 10: [[1.5, 'blind'], [19, 'flats'], [21, 'blind'], [38.6, 'flats'], [kl[10], 'blind']], 9: [[0.6, 'blind'], [6.8, 'flats'], [kl[9], 'blind']] },
  plain: [['E', 0, null, -0.8, TG, 0, 0xb5ada0], ['N', 0, null, -0.8, TG, 0, 0x4a4b4d]],
  panes: [['N', 0.8, 3, 0, 2.9, 0.04, BIG, MARKET], ['N', 3.2, 7.1, 0, 2.9, 0.04, BIG, MARKET, 2], ['E', 1, 2.4, 0, 3, 0.04, DOOR], ...row(8, (k) => ['E', 4 + 4.4 * k, 7.6 + 4.4 * k, 0.9, 3.1, 0.04, BIG, MARKET])],
  boxes: [['N', 0, 0.65, -0.8, 3.1, 0, 0.3, 0xb5ada0], ['N', 7.25, kl[9], -0.8, 3.1, 0, 0.3, 0xb5ada0], ['N', 0, kl[9], 3.1, 4.2, 0, 0.25, 0x55575a]],
  boards: [['N', 0.1, 7.9, 3.14, 4.16, 0.28, 'sign', 0.45], ['N', 7.28, 7.92, 0.5, 2.1, 0.33, 'tag']],
  pictures: { sign: [680, 89, (g, w, h) => { shade(g, w, h, '#5c5e61', '#4c4e51'), oval(g, '#d2552b', h * 0.62, h * 0.5, h * 0.36, h * 0.36), (g.strokeStyle = '#eceae6'), (g.lineWidth = 6), g.beginPath(), g.arc(h * 0.62, h * 0.5, h * 0.16, 0.6, 5.6), g.stroke(), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.55, h * 0.53, w * 0.76, 'plain', h * 0.62, '#eceae6'); }], tag: [70, 175, tag('#b5ada0', 5, '#3d5a7c')] },
  glows: [['N', 4.5, 1.3, 3.6, 2.4, 2.3, 2]],
}, balcony(KR, [['N', 9]], 0.7, 6.7, 1.1, row(4, (k) => ty(k + 1)), 0x8f8474, 0xaca092), balcony(KR, [['E', 10]], 1.6, 18.9, 1.1, row(4, (k) => ty(k + 1)), 0x8f8474, 0xaca092), balcony(KR, [['E', 10]], 21.1, 38.5, 1.1, row(4, (k) => ty(k + 1)), 0x8f8474, 0xaca092));

// --- west: the yellow flats over the cafés
const HONEY = 0xc4a566, PG = 4.4, PF = 2.95, py = (k) => PG + PF * (k - 1), NAVY = 0x2b4584, WHITE = 0xd3d1ca, IN = 2.4;
const PR = [[-26.7, -0.3, 1], [-28, 16.3, 0], [-37, 14.9, 2], [-36.4, 11, 2], [-34.8, 11, 2], [-34.5, 2.1, 0], [-32.6, -1.2, 0]], pl = lens(PR)[0], PE = pl - 0.2;
const cafes = joined({
  name: 'plastira posto', at: AT, seed: 22328, levels: 5, gf: PG, fh: PF, back: 0, first: 9, paint: HONEY, sun: true, ring: PR,
  frames: { E: { wall: 0 }, in: { wall: 0, from: [1.3, -IN], to: [PE, -IN] }, south: { wall: 0, from: [1.3, 0], to: [1.3, -IN] }, north: { wall: 0, from: [PE, -IN], to: [PE, 0] } },
  storeys: { 0: [[pl, 'blind']] },
  plain: [['E', 0, 1.3, -0.8, 16.18, 0.03, 0xb39478], ['E', PE, null, -0.8, PG, 0, 0xa9a094], ['E', 1.3, PE, 3.75, PG, 0, HONEY], ['in', 0, null, -0.8, PG, 0, 0xa59a88], ['south', 0, null, -0.8, PG, 0, 0x9c907e], ['north', 0, null, -0.8, PG, 0, 0x9c907e], ['in', 3.5, 5, -0.8, 3, 0.03, 0xb0602c]],
  panes: [...windowsAt('E', [2.9, 7.7, 12.6], [py(1), py(3)], PF, FRENCH), ...windowsAt('E', [5.3, 10.1, 15], [py(2), py(4)], PF, FRENCH), ['in', 0.4, 3.3, 0, 3, 0.04, BIG, CAFE], ['in', 5.3, 6.4, 0, 2.7, 0.04, DOOR], ['in', 6.8, 9.6, 0.6, 2.8, 0.04, BIG, CAFE], ['in', 10, 14.7, 0, 3, 0.04, BIG, CAFE, 2]],
  boxes: [...[4.5, 7.25, 10.6, 13.5].map((u) => ['E', u, u + 0.45, -0.8, 3.75, -0.45, 0.02, 0xbdb5a5]), cooler('E', 1.6, 3.55), cooler('E', 9.2, py(2) + 1.6), cooler('E', 1.5, py(3) + 1.4)],
  floors: [['E', [[1.3, 0], [PE, 0], [PE, -IN], [1.3, -IN]], 3.76, false, 0xa39b8c]],
  cloths: [['E', 1.8, 4.45, 3.7, 0.55, 0.1, 0xb0413c], ['E', 1.4, 5.9, py(2) - 0.3, 1.6, 0.95, NAVY], ['E', 6.1, 10.2, py(2) - 0.3, 1.6, 0.95, NAVY], ['E', 10.4, 15.8, py(2) - 0.3, 1.6, 0.95, NAVY], ['E', 1.4, 6.4, py(3) - 0.3, 1.2, 0.15, NAVY], ['E', 1.4, 6.6, py(4) - 0.3, 1.6, 0.6, NAVY], ['E', 1.4, 7, py(5) - 0.25, 1.7, 0.4, NAVY], ['E', 7.2, 12, py(5) - 0.25, 1.7, 0.4, 0x3a4d6e], ['E', 12.2, 16.2, py(5) - 0.25, 1.7, 0.4, NAVY]],
  hedges: [['E', 5.1, 7, 0.45, 1.15], ['E', 8, 10.4, 0.45, 1.05]],
  boards: [
    ...[[1, 5.3], [1, 10.1], [1, 15], [3, 5.3], [3, 10.1], [3, 15], [2, 2.9], [2, 7.7], [2, 12.6], [4, 2.9], [4, 7.7], [4, 12.6]].map(([k, u]) => ['E', u - 0.7, u + 0.7, py(k) + 0.13, py(k) + 2.35, 0.05, 'wine', 0.02]),
    ['E', 1.8, 4.45, 2.1, 3.6, 0.57, 'granny', 0.15], ['E', 7.8, 10.5, 2.15, 3.72, 0.03, 'posto', 0.3], ['E', 7.28, 7.67, 0.4, 2.1, 0.05, 'tall', 0.2], ['E', 6.7, 8, 4.5, 5.45, 1.33, 'towel'],
  ],
  pictures: {
    wine: [100, 160, roller('#74383a', '#592a2c')],
    granny: [300, 170, (g, w, h) => { ground(g, w, h, '#ddd6cd'); for (let k = 0; k < 10; k++) box(g, '#b23a38', (w * (k + 0.5)) / 10, 0, w / 20, h); box(g, '#ddd6cd', w * 0.32, h * 0.06, w * 0.36, h * 0.84), oval(g, '#b23a38', w * 0.5, h * 0.32, h * 0.2, h * 0.2), oval(g, '#ddd6cd', w * 0.5, h * 0.35, h * 0.12, h * 0.13), says(g, 'GRANNY’S', w * 0.5, h * 0.68, w * 0.33, 'slab', h * 0.14, '#3f3833'), says(g, 'TOASTERY', w * 0.5, h * 0.8, w * 0.2, 'plain', h * 0.07, '#3f3833'); }],
    posto: [320, 186, (g, w, h) => { shade(g, w, h, '#cbc7ba', '#bdb9ab'), says(g, 'posto', w * 0.46, h * 0.2, w * 0.5, 'brush', h * 0.34, '#33302c'), says(g, 'cafe', w * 0.6, h * 0.42, w * 0.36, 'brush', h * 0.32, '#33302c'), oval(g, '#8a4f2c', w * 0.5, h * 0.6, 6, 8), says(g, 'CAFFÈ', w * 0.5, h * 0.72, w * 0.2, 'didot', h * 0.09, '#33302c'), says(g, 'LUIGI', w * 0.5, h * 0.85, w * 0.32, 'didot', h * 0.16, '#33302c'); }],
    tall: [50, 210, (g, w, h) => { ground(g, w, h, '#b5642d'); [...'POSTO'].forEach((t, k) => says(g, t, w / 2, h * (0.12 + 0.15 * k), w * 0.6, 'slab', h * 0.1, '#2c2622')), says(g, 'CAFE', w / 2, h * 0.9, w * 0.8, 'slab', h * 0.08, '#2c2622'); }],
    towel: [90, 66, (g, w, h) => { ground(g, w, h, '#c4b23e'); const r = dice(6); for (let k = 0; k < 26; k++) oval(g, ['#3f8f8a', '#6aa04a', '#d6cf7a'][k % 3], w * r(), h * r(), 7, 6); }],
  },
  glows: [['E', 3, 0.8, 2.8, 2.6, 1.9, 1.1], ['E', 6, 0.8, 2.6, 2.6, 1.6, 0.9], ['E', 12, 0.8, 3, 2.6, 2, 1.3]],
}, balcony(PR, [['E', 0]], 1.35, pl - 0.1, 1.3, row(4, (k) => py(k + 1)), WHITE, 0xbab3a4));

// --- west: the white balconies over the chemist's and the greengrocer's
const WHEAT = 0xc2ab80, RR = [[-28, 16.3, 1], [-28.2, 23.8, 1], [-55.9, 41.1, 0], [-59.9, 34.3, 2], [-57.4, 26.8, 2], [-54.6, 25.5, 2], [-43.9, 11.3, 2], [-41.4, 10.2, 2], [-38.7, 15.3, 2], [-37, 14.9, 0]], RP = [['S', 1], ['E', 0]], rl = lens(RR);
const chemist = joined({
  name: 'plastira chemist', at: AT, seed: 22327, levels: 7, gf: PG, fh: PF, back: 1, first: 9, paint: WHEAT, sun: true, ring: RR,
  frames: { S: { wall: 1 }, E: { wall: 0 }, crossS: { wall: 0, from: [6.7, 0.25], to: [6.7, 1.25] }, crossN: { wall: 0, from: [6.72, 1.25], to: [6.72, 0.25] } },
  storeys: { 1: [[13, 'blind'], [rl[1], 'flats']], 0: [[5.9, 'flats'], [rl[0], 'blind']] },
  plain: [['S', 0, null, -0.8, PG, 0, 0x8d877c], ['E', 0, null, -0.8, PG, 0, 0x8d877c]],
  panes: [...windowsAt('S', [2, 5.4, 8.8, 11.6], row(5, (k) => py(k + 1)), PF), ['S', 0.6, 3.8, 0.1, 3.2, 0.04, SHOP, SMALL], ['S', 4.6, 6, 0, 3, 0.04, DOOR], ['S', 7, 11.6, 0.1, 3.2, 0.04, BIG, OFFICE, 2], ['S', 12.6, 16.6, 0.1, 2.7, 0.04, BIG, MARKET], ['S', 19, 21.6, 0.1, 2.6, 0.04, SHOP, SMALL], ...[22.6, 25.8, 29].map((u) => ['S', u, u + 2.8, 0.1, 2.9, 0.04, BIG, PHARMACY]), ['E', 0.9, 3.7, 0.1, 2.9, 0.04, BIG, PHARMACY], ['E', 4.4, 6.2, 0.1, 2.9, 0.04, SHOP, PHARMACY]],
  boxes: [...[0, 12, 22, 25.2, 28.4, rl[1] - 0.7].map((u) => ['S', u, u + 0.6, -0.8, 4.15, 0, 0.18, 0xa39e92]), ['E', 0, 0.6, -0.8, 4.15, 0, 0.18, 0xa39e92], ['E', 3.75, 4.3, -0.8, 4.15, 0, 0.18, 0xa39e92], ['E', 6.62, 6.8, 3.55, 3.65, 0, 0.3, 0x55585a],
    ['S', 12.7, 16.5, -0.1, 0.55, 0.1, 0.8, 0x6d5236], ['S', 12.8, 14.6, 0.55, 0.7, 0.12, 0.76, 0xc4702a], ['S', 14.7, 16.4, 0.55, 0.7, 0.12, 0.76, 0xa83a2e], ['S', 17.1, 18.3, 0, 2, 0.05, 0.6, 0x26508a], cooler('E', 1.2, 3.4, 0.05), cooler('E', 2.2, 3.4, 0.05)],
  cloths: [['S', 12.3, 17, 4.12, 1, 0.3, 0xb8b2a2], ['S', 13.6, 17.6, py(3) - 0.3, 1.8, 0.9, NAVY], ['S', 17.9, 25, py(3) - 0.3, 1.8, 0.9, 0x35568f], ['S', 21, 27, py(2) - 0.3, 1.7, 0.5, 0xc2baa8], ['S', 14, 20, py(5) - 0.3, 1.8, 0.8, NAVY], ['S', 24, 31.5, py(5) - 0.3, 1.8, 0.8, NAVY], ['E', 0.4, 5.6, py(4) - 0.3, 1.6, 0.7, 0xb9b3a4], ['E', 0.4, 5.6, py(5) - 0.3, 1.6, 0.5, NAVY], ['E', 0.4, 5.6, py(6) - 0.3, 1.6, 0.6, 0xb9b3a4]],
  boards: [['S', 12.65, 16.7, 2.75, 3.75, 0.08, 'fruit', 0.3], ['S', 17, 18.6, 2.55, 3.3, 0.1, 'atm', 0.35], ['S', 18.8, 21.8, 2.7, 3.4, 0.08, 'signs', 0.25], ['S', 22.6, 31.8, 3.1, 3.9, 0.2, 'chemist', 0.35], ['E', 0.7, 6.2, 3, 3.38, 0.2, 'chemist', 0.35], ...['crossS', 'crossN'].map((f) => [f, 0, 1, 2.95, 3.95, 0, 'cross', 0.9]), ['S', 25.24, 25.76, 0.5, 2.3, 0.2, 'stuck'], ['S', 28.44, 28.96, 0.5, 2.3, 0.2, 'stuck']],
  pictures: {
    fruit: [420, 104, (g, w, h) => { ground(g, w, h, '#c9c7bf'); for (let x = 0; x < w; x += 11) box(g, '#b3b1a9', x, 0, 2, h); (g.strokeStyle = '#5c5a56'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.12, h * 0.5, w * 0.09, h * 0.3, -0.5, 0, 7), g.stroke(), says(g, 'ΦΡΟΥΤΑ', w * 0.12, h * 0.5, w * 0.13, 'plain', h * 0.16, '#5c5a56'), says(g, 'ΠΟΙΟΤΗΤΟΣ', w * 0.6 + 3, h * 0.53 + 3, w * 0.7, 'plain', h * 0.56, '#5f1d18'), says(g, 'ΠΟΙΟΤΗΤΟΣ', w * 0.6, h * 0.53, w * 0.7, 'plain', h * 0.56, '#b0392c'); }],
    atm: [150, 70, (g, w, h) => { ground(g, w, h, '#d8ab22'), says(g, 'ATM', w / 2, h * 0.36, w * 0.6, 'plain', h * 0.46, '#28438a'), box(g, '#28438a', w * 0.3, h * 0.74, w * 0.45, 5), (g.fillStyle = '#28438a'), g.beginPath(), g.moveTo(w * 0.2, h * 0.78), g.lineTo(w * 0.34, h * 0.64), g.lineTo(w * 0.34, h * 0.92), g.fill(); }],
    signs: [300, 70, (g, w, h) => { ground(g, w, h, '#2a221c'), says(g, 'ΕΠΙΓΡΑΦΕΣ', w / 2, h * 0.52, w * 0.8, 'slab', h * 0.56, '#d9a92c'); }],
    chemist: [560, 49, (g, w, h) => { shade(g, w, h, '#26332c', '#1b2520'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.53, w * 0.36, 'plain', h * 0.66, '#3fae62'); }],
    cross: [100, 100, (g, w, h) => { ground(g, w, h, '#15201a'); for (const [k, c] of [[0.02, '#2fbf5c'], [0.09, '#15201a'], [0.14, '#45e07a']]) box(g, c, w * (0.33 + k * 0.7), h * (0.04 + k), w * (0.34 - k * 1.4), h * (0.92 - 2 * k)), box(g, c, w * (0.04 + k), h * (0.33 + k * 0.7), w * (0.92 - 2 * k), h * (0.34 - k * 1.4)); }],
    stuck: [70, 220, (g, w, h) => { ground(g, w, h, '#a39e92'); const r = dice(8); for (let k = 0; k < 10; k++) box(g, ['#d8d6ce', '#b8b6ae', '#7d95a8', '#c4b86a', '#4a4a4c'][k % 5], w * 0.5 * r(), h * 0.86 * r(), w * 0.45, h * 0.13); }],
  },
  glows: [['S', 14.6, 1.4, 3, 2.7, 2.3, 1.6], ['E', 3, 1.3, 3, 1.6, 2.6, 1.9]],
}, balcony(RR, RP, 13.1, 5.8, 1.35, row(5, (k) => py(k + 1)), 0xdad8d0, 0xbab5a8));

// --- north-west: the dark green ground floor with the red line
const FOREST = 0x465240, CLAY = 0x9c8a77, RED = 0xa3222f, DG = 4.5, DR = [[-38.4, -28.5, 1], [-32.7, -20.2, 1], [-46.1, -9, 0], [-51, -14.6, 2], [-44.7, -20.4, 2], [-46.4, -22.6, 0]], DP = [['S', 1], ['E', 0]], dl = lens(DR);
/** Blocks as wide as they are high, in the colours of the piece on the wall; they spell nothing. */
function piece(g, w, h) {
  ground(g, w, h, '#3f4a39'); const r = dice(14);
  for (const [d, col] of [[5, '#1d211b'], [0, '#a59a55']]) { const q = dice(31); for (let k = 0; k < 5; k++) { const x = w * (0.03 + 0.19 * k) + d, y = h * (0.08 + 0.1 * q()) + d, l = w * 0.18, t = h * 0.8; const pts = [[[0, 0], [1, 0.05], [0.95, 0.3], [0.4, 0.34], [0.42, 0.45], [0.85, 0.48], [0.8, 0.68], [0.4, 0.7], [0.45, 1], [0, 0.95]], [[0.05, 0.1], [0.4, 0], [0.62, 0.5], [0.66, 0.02], [1, 0.06], [0.96, 1], [0.62, 0.96], [0.36, 0.52], [0.35, 1], [0, 0.94]], [[0, 0.04], [1, 0], [0.98, 0.26], [0.68, 0.28], [0.72, 1], [0.34, 0.97], [0.33, 0.3], [0.02, 0.32]]][(2 * k + 1) % 3]; g.fillStyle = col, g.beginPath(), pts.forEach(([a, b]) => g.lineTo(x + l * (a + 0.08 * q()), y + t * (b * 0.95 + 0.05 * q()))), g.fill(); } }
  for (let k = 0; k < 40; k++) box(g, k % 2 ? 'rgba(70,74,48,.5)' : 'rgba(205,196,130,.4)', w * r(), h * (0.15 + 0.7 * r()), 5 + 14 * r(), 3);
}
const green = joined({
  name: 'plastira green', at: AT, seed: 22335, levels: 2, gf: DG, fh: 3.5, back: 0, first: 9, paint: CLAY, sun: true, ring: DR,
  frames: { S: { wall: 1 }, E: { wall: 0 } }, storeys: { 1: [[dl[1], 'blind']], 0: [[dl[0], 'blind']] },
  plain: [['S', 0, null, -0.8, DG, 0, FOREST], ['E', 0, null, -0.8, DG, 0, FOREST]],
  panes: [],
  boxes: [['E', 0.02, 0.22, 2.85, 4.1, 0, 0.24, RED], ['E', 0.22, dl[0], 2.85, 3.05, 0, 0.24, RED], ['S', 5, 11, 3.86, 4.08, 0, 0.26, 0xb9b7b0], ['S', 7.6, 7.95, -0.8, 3.8, 0, 0.14, 0x2c3527], ['S', 0.4, 0.8, -0.8, 2.8, 0, 0.12, 0x2c3527], ['S', 9, 13.4, -0.8, 0.12, 0, 0.5, 0x6f6c64]],
  sweeps: [{ path: path(DP, 0, 0.22), col: RED, profile: [[0, 3.88], [0.24, 3.88], [0.24, 4.1], [0, 4.1]] }, { path: path(DP, 0, dl[0]), col: 0x7c7f86, profile: [[0, 7.7], [1.1, 7.85], [1.1, 8.05], [0, 8.2]] }],
  boards: [['S', 9, 13.4, 0.12, 3.5, 0.05, 'gate', 0.05], ['S', 1, 4.8, 2.85, 3.5, 0.08, 'paint'], ['S', 1, 4.8, 0, 2.8, 0.05, 'shut'], ['S', 6, 6.9, 1.3, 2.4, 0.05, 'paper'], ['E', 0.4, 4, 0.85, 2.7, 0.05, 'piece'], ['E', 5.2, 8, 1, 2.7, 0.05, 'bars', 0.05],
    ['S', 10.1, 11.6, DG + 0.8, DG + 2.6, 0.05, 'grid', 0.02], ['S', 12.4, 13.9, DG + 0.8, DG + 2.6, 0.05, 'grid', 0.02], ['E', 3.6, 5.1, DG + 0.8, DG + 2.6, 0.05, 'grid', 0.02], ['S', 2.2, 3.5, DG + 0.25, DG + 2.5, 0.05, 'grid', 0.02]],
  pictures: {
    gate: [320, 246, (g, w, h) => { shade(g, w, h, '#23291f', '#151914'); for (let x = 4; x < w; x += 12) box(g, '#8e9189', x, 0, 2.5, h); for (const y of [0.02, 0.3, 0.62, 0.97]) box(g, '#8e9189', 0, h * y, w, 4); for (let k = 0; k < 9; k++) box(g, '#b9bbb0', w * 0.52, h * (0.36 + 0.05 * k), w * (0.1 + 0.05 * (k % 3)), 3); oval(g, '#7d3b34', w * 0.72, h * 0.14, w * 0.09, h * 0.07), says(g, 'WELCOME', w * 0.87, h * 0.5, w * 0.16, 'plain', h * 0.05, '#cfd0c8'); }],
    paint: [350, 60, plate(350, 60, '#b9b8ae', [['ΧΡΩΜΑΤΑ  ΣΙΔΗΡΙΚΑ', 0.52, 'plain', 30, '#4a4c48']])[2]], shut: [150, 110, slats('#2f382b', '#222920', 6)], paper: [40, 48, (g, w, h) => { ground(g, w, h, '#b9b8b0'), lines(g, w, 8, 8, 4, '#77766f', 2); }], piece: [360, 190, piece],
    bars: [200, 136, (g, w, h) => { shade(g, w, h, '#3b423a', '#20251f'); for (let x = 3; x < w; x += 11) box(g, '#7f837b', x, 0, 2.5, h); box(g, '#7f837b', 0, h * 0.5, w, 3), box(g, '#8d9188', 0, 0, w, 5), box(g, '#8d9188', 0, h - 5, w, 5); }],
    grid: [130, 156, (g, w, h) => { shade(g, w, h, '#5c6669', '#33393b'), box(g, '#3d4a72', 0, 0, w, 6); for (let k = 0; k < 5; k++) box(g, '#bab9ae', (w * k) / 4 - (k ? 6 : 0), 4, 6, h); for (const y of [0.04, 0.28, 0.52, 0.76, 0.96]) box(g, '#bab9ae', 0, h * y, w, 5); }],
  },
}, balcony(DR, DP, 9, 7.6, 0.9, [DG + 0.1], 0x8c8a84, 0x89755f, 'bars', 0.8), balcony(DR, [['S', 1]], 1.2, 4.6, 0.9, [DG + 0.1], 0x8c8a84, 0x89755f, 'bars', 0.8));

export const PORTRAITS = { '21_30': { 20374: yellow, 17593: coarser(prow, 0.75, 'awning', 'dentist', 'dentist2', 'script', 'window', 'yellow'), 17019: old, 17018: snack, 17025: sklavenitis, 22328: cafes, 22327: chemist, 22335: coarser(green, 0.75, 'gate', 'piece', 'bars', 'paint') } };
