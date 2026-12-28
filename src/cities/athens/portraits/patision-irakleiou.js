// Πατησίων with Ηπείρου and Βασιλέως Ηρακλείου, measured on panoramas of 2022 and 2023 (Mapillary 601778402129743, 1959621161057624, 291117200067782, 1386418035267490, 519263849823115, 605168388124999, 3591861491094404,
// 225677653210543, 208208205142366, 1229907871013428, 793995998252797) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-346, -1604];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };

const sash = (frame, shut, bars = 1, slat = '#c9c5ba') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.06, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6a78'), f.addColorStop(0.5, '#29313a'), f.addColorStop(1, '#46535f');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = frame); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(50,46,40,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
/** A sprayed piece of fat letters that say nothing. */
function piece(g, x, y, wide, high, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), d = wide / n, forms = [[[0.1, 1], [0.35, 0], [0.55, 0.55], [0.95, 0.05]], [[0.85, 0.1], [0.2, 0.05], [0.12, 0.95], [0.9, 0.9], [0.8, 0.5]], [[0.15, 0], [0.2, 1], [0.85, 0.6], [0.35, 0.42]], [[0.05, 0.12], [0.95, 0], [0.5, 0.1], [0.45, 1]], [[0.9, 0.05], [0.25, 0.3], [0.85, 0.68], [0.1, 1]]];
  const cut = Array.from({ length: n }, () => [forms[Math.floor(r() * 5)], 0.2 * r() - 0.1, 0.24 * r() - 0.05, 0.9 + 0.35 * r()]); g.lineJoin = g.lineCap = 'round';
  const all = (dx, dy) => cut.forEach(([f, a, s, m], k) => { g.beginPath(); f.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + d * (k + 0.1 + (u * 0.8 + s * (1 - v)) * m) + dx, y + high * (0.12 + a + v * 0.74) + dy)); g.stroke(); });
  (g.strokeStyle = line), (g.lineWidth = high * 0.38), all(0, 0), (g.strokeStyle = fill), (g.lineWidth = high * 0.27), all(0, 0), (g.strokeStyle = line), (g.lineWidth = high * 0.03), all(high * 0.03, high * 0.02);
}
/** Thin tags. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = (w * (k + 0.2 * r())) / n, y = h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.2 + 0.6 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
/** A roller shutter, sprayed or not. */
const roller = (back, fill, line, seed) => (g, w, h) => {
  ground(g, w, h, back); if (fill) piece(g, w * 0.04, h * 0.3, w * 0.92, h * 0.52, fill, line, seed), tags(g, w, h * 0.3, ['#4b3f78', '#2c2b2d'], seed + 5, 3, 2);
  (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
};

/* North west: the mansion of 1908, with its round corner */
const WALL = 0xcfc5b1, STONE = 0xc3b9a5, BASE = 0xa89f8c, IRON = 0x2a2826, FLOOR = 6.75, TOP = 11.45;
const P = [-14.5, -11.3], S1 = [-0.985, -0.172], N1 = [0.173, -0.985], IN = 1.9, R = 2.2, LOW_S = 14.3, LOW_E = 17.3;
const from = (s, n) => [P[0] + S1[0] * s + N1[0] * n, P[1] + S1[1] * s + N1[1] * n];
const T = Math.acos(IN / R), arc = (k) => { const t = -T + ((Math.PI / 2 + 2 * T) * k) / 5; return from(IN - R * Math.cos(t), IN - R * Math.sin(t)); }; // five fronts round a point inside the corner
const mansionRing = [[...from(0, LOW_E), 1], [...arc(0), 1], [...arc(1), 1], [...arc(2), 1], [...arc(3), 1], [...arc(4), 1], [...arc(5), 1], [...from(LOW_S, 0), 2], [...from(LOW_S, LOW_E), 2]];
const TURRET = ['T4', 'T3', 'T2', 'T1', 'T0'], t = long(mansionRing, 1), LE = long(mansionRing, 0), LS = long(mansionRing, 6);
const AXE = [2.96, 6.98, 11.1], AXS = [3.3, 6.2, 9.1];
/** What a part of the round corner shows of the great arch and of the three windows above it; k from -1 to 1. */
const curve = (k) => (g, w, h) => {
  ground(g, w, h, '#cfc5b1'); const m = h / 9.1, y = (v) => h - (v - 1.95) * m, mid = w * (0.5 - k * 1.01);
  // the arch
  (g.fillStyle = '#b9ae98'), g.beginPath(), g.arc(mid, y(4.75), 1.42 * m, Math.PI, 0), g.lineTo(mid + 1.42 * m, h), g.lineTo(mid - 1.42 * m, h), g.fill(), (g.fillStyle = '#9d927d'), g.beginPath(), g.arc(mid, y(4.75), 1.18 * m, Math.PI, 0), g.lineTo(mid + 1.18 * m, h), g.lineTo(mid - 1.18 * m, h), g.fill();
  (g.fillStyle = '#ddd6c6'); for (const s of [-1, 1]) g.fillRect(mid + s * 0.66 * m - 0.1 * m, y(4.6), 0.2 * m, 2.7 * m); g.fillRect(mid - 0.95 * m, y(4.75), 1.9 * m, 0.16 * m);
  (g.fillStyle = '#2b3136'), g.fillRect(mid - 0.52 * m, y(4.5), 1.04 * m, 2.6 * m), (g.fillStyle = '#e5e0d3'); for (const s of [-0.5, -0.03, 0.44]) g.fillRect(mid + s * m, y(4.5), 0.07 * m, 2.6 * m); for (const v of [4.5, 3.7]) g.fillRect(mid - 0.52 * m, y(v), 1.04 * m, 0.06 * m);
  (g.fillStyle = 'rgba(225,222,210,.5)'), g.fillRect(mid - 0.42 * m, y(3.6), 0.35 * m, 1.6 * m);
  // the window
  (g.fillStyle = '#b5aa95'), g.fillRect(0, y(9.75), w, 0.1 * m), (g.fillStyle = '#2b3136'), g.fillRect(w * 0.2, y(9.5), w * 0.6, 2.6 * m), (g.fillStyle = '#c9beaa'); for (const s of [0.2, 0.48, 0.76]) g.fillRect(w * s, y(9.5), w * 0.045, 2.6 * m); g.fillRect(w * 0.2, y(8.8), w * 0.6, 0.07 * m);
  (g.fillStyle = '#ded6c5'), g.fillRect(0, y(9.7), w * 0.09, 2.8 * m), g.fillRect(w * 0.91, y(9.7), w * 0.09, 2.8 * m), (g.fillStyle = '#a69b86'), g.fillRect(w * 0.085, y(9.7), 2, 2.8 * m), g.fillRect(w * 0.9, y(9.7), 2, 2.8 * m);
};
const arched = (g, w, h) => {
  ground(g, w, h, '#d3c9b5'); const m = w / 2, r = 0.72 * m, x = w / 2, y = h * 0.3;
  for (const [q, c] of [[r * 1.3, '#beb39d'], [r, '#a59a85']]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, q, Math.PI, 0), g.lineTo(x + q, h), g.lineTo(x - q, h), g.fill();
  const a = 0.5 * m; (g.fillStyle = '#33383a'), g.beginPath(), g.arc(x, y, a, Math.PI, 0), g.lineTo(x + a, h), g.lineTo(x - a, h), g.fill();
  (g.fillStyle = '#dcd8cc'); for (const s of [-1, 1]) g.fillRect(s < 0 ? x - a : x + 3, y, a - 3, h); (g.fillStyle = '#7d7a70'); for (const s of [-1, 1]) for (let v = y + 9; v < h - 8; v += 15) for (const d of [0.28, 0.62]) g.fillRect(x + s * a * d - 4, v, 8, 7);
  (g.fillStyle = '#dcd8cc'), g.fillRect(x - 1.5, y - a, 3, a);
};
const upper = (g, w, h) => {
  ground(g, w, h, '#cfc5b1'); const x = w / 2; (g.fillStyle = '#b8ad97'), g.fillRect(w * 0.12, h * 0.13, w * 0.76, h), (g.fillStyle = '#dcd4c3'), g.fillRect(w * 0.15, h * 0.15, w * 0.7, h);
  (g.fillStyle = '#2c3135'), g.fillRect(w * 0.24, h * 0.2, w * 0.52, h * 0.8), (g.fillStyle = '#d9d3c5'); for (const s of [0.24, 0.47, 0.71]) g.fillRect(w * s, h * 0.2, w * 0.05, h * 0.8); g.fillRect(w * 0.24, h * 0.36, w * 0.52, 3), (g.fillStyle = 'rgba(214,208,194,.75)'), g.fillRect(w * 0.55, h * 0.38, w * 0.16, h * 0.62);
  // the head over it, between two scrolls
  (g.fillStyle = '#a89d87'), g.beginPath(), g.ellipse(x, h * 0.09, w * 0.13, h * 0.085, 0, 0, 7), g.fill(), (g.fillStyle = '#ded6c5'), g.beginPath(), g.ellipse(x - 1, h * 0.08, w * 0.09, h * 0.065, 0, 0, 7), g.fill(), (g.strokeStyle = '#a3987f'), (g.lineWidth = 4); for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * w * 0.2, h * 0.12, w * 0.055, 0, 7), g.stroke();
};
const oval = (g, w, h) => { ground(g, w, h, '#cfc5b1'); for (const [q, c] of [[0.47, '#a2977f'], [0.38, '#ddd5c4'], [0.24, '#b5aa94']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * q, h * q * 0.95, 0, 0, 7), g.fill(); (g.fillStyle = '#a2977f'), g.fillRect(w * 0.3, h * 0.88, w * 0.4, h * 0.1); };
/** The stone base with its cellar windows, dirty and sprayed over. */
const base = (seed, holes, fills) => (g, w, h) => {
  ground(g, w, h, '#a89f8c'); (g.fillStyle = '#c8bfac'); for (const y of [0.02, 0.24, 0.46, 0.68]) g.fillRect(0, h * y, w, h * 0.16); (g.fillStyle = '#6d6558'); for (const y of [0.19, 0.41, 0.63, 0.85]) g.fillRect(0, h * y, w, h * 0.045);
  for (const x of holes) (g.fillStyle = '#bdb39f'), g.fillRect(x - 36, h * 0.2, 72, h * 0.62), (g.fillStyle = '#1c1b1a'), g.fillRect(x - 29, h * 0.27, 58, h * 0.48), (g.fillStyle = '#4a443c'); for (const x of holes) { g.fillStyle = '#4d473f'; for (let k = -24; k < 28; k += 9) g.fillRect(x + k, h * 0.27, 2, h * 0.48); }
  fills.forEach(([x, wide, fill, line], k) => piece(g, x, h * 0.24, wide, h * 0.55, fill, line, seed + 7 * k)); tags(g, w, h * 0.8, ['#39352f', '#7c3a34', '#2f3b57'], seed, Math.round(w / 95), 2.5);
  const f = g.createLinearGradient(0, h * 0.5, 0, h); f.addColorStop(0, 'rgba(60,52,42,0)'), f.addColorStop(1, 'rgba(60,52,42,.45)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
};
const teeth = (g, w, h) => { ground(g, w, h, '#b3a893'); for (let x = 0; x < w; x += 32) (g.fillStyle = '#ded6c6'), g.fillRect(x + 4, 0, 15, h * 0.8), (g.fillStyle = '#7f7564'), g.fillRect(x + 19, 0, 5, h * 0.85); (g.fillStyle = '#8d8371'), g.fillRect(0, h * 0.88, w, h * 0.12); };
const portal = (g, w, h) => {
  ground(g, w, h, '#c6b99f'); const x = w / 2, r = w * 0.44, y = r + 6; (g.fillStyle = '#a4967b'), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.lineTo(x + r, h), g.lineTo(x - r, h), g.fill();
  (g.fillStyle = '#23262a'), g.beginPath(), g.arc(x, y, r * 0.72, Math.PI, 0), g.lineTo(x + r * 0.72, h * 0.4), g.lineTo(x - r * 0.72, h * 0.4), g.fill(), (g.strokeStyle = '#8d8a80'), (g.lineWidth = 3); for (const a of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(x, y + 14), g.lineTo(x - Math.cos(a * Math.PI) * r * 0.7, y - Math.sin(a * Math.PI) * r * 0.7), g.stroke();
  (g.fillStyle = '#ddd3bf'), g.fillRect(x - r * 0.8, h * 0.39, r * 1.6, h * 0.045);
  for (const s of [0, 1]) { const a = x - r * 0.6 + s * r * 0.61, b = r * 0.59; (g.fillStyle = '#8a5428'), g.fillRect(a, h * 0.435, b, h * 0.565), (g.fillStyle = '#6a3d1b'); for (const [v, q] of [[0.46, 0.22], [0.7, 0.1], [0.82, 0.14]]) g.fillRect(a + b * 0.18, h * v, b * 0.64, h * q); (g.fillStyle = '#a56a36'); for (const [v, q] of [[0.48, 0.18], [0.72, 0.06], [0.84, 0.1]]) g.fillRect(a + b * 0.3, h * v, b * 0.4, h * q); }
};
const round = [['S', 0], ['S'], ...TURRET.map((f) => [f]), ['E', null]];
const mansion = {
  name: 'patision-irakleiou mansion', at: AT, seed: 25882, levels: 2, gf: FLOOR, fh: TOP - FLOOR, back: 0, first: 9, paint: WALL, ring: mansionRing,
  frames: { E: { wall: 0 }, T0: { wall: 1 }, T1: { wall: 2 }, T2: { wall: 3 }, T3: { wall: 4 }, T4: { wall: 5 }, S: { wall: 6 }, W: { wall: 7 }, N: { wall: 8 } },
  storeys: Object.fromEntries(mansionRing.map((_, i) => [i, [[long(mansionRing, i), 'blind']]])),
  plain: ['E', ...TURRET, 'S', 'W', 'N'].flatMap((f) => [[f, 0, null, 1.9, FLOOR, 0, WALL], [f, 0, null, -0.8, 1.9, 0, BASE]]),
  panes: [],
  boxes: [
    // the long balconies and what carries them
    ['S', 1.9, 10.5, 6.62, 6.84, 0, 1.15, STONE], ['E', 1.5, 12.6, 6.62, 6.84, 0, 1.15, STONE], ...[2.05, 4.75, 7.65, 10.1].flatMap((u) => [['S', u, u + 0.25, 5.6, 6.62, 0, 0.35, STONE], ['S', u, u + 0.25, 6.2, 6.62, 0.35, 1, STONE]]), ...[1.7, 4.9, 9, 12.2].flatMap((u) => [['E', u, u + 0.25, 5.6, 6.62, 0, 0.35, STONE], ['E', u, u + 0.25, 6.2, 6.62, 0.35, 1, STONE]]),
    // the small ones under them
    ...AXE.map((u) => ['E', u - 0.95, u + 0.95, 1.86, 2.02, 0, 0.42, STONE]), ...[AXS[0], AXS[2]].map((u) => ['S', u - 0.95, u + 0.95, 1.86, 2.02, 0, 0.42, STONE]),
    // the parapet with its piers
    ['E', 0, LE, 11.9, 12.2, -0.4, -0.05, WALL], ['S', 0, LS, 11.9, 12.2, -0.4, -0.05, WALL], ...[[1.6, 3.4], [5.9, 7.6], [10, 11.6], [12.9, 14.25]].map(([a, z]) => ['E', a, z, 12.2, 12.75, -0.5, 0.02, STONE]), ...[[0.05, 1.7], [4.2, 5.2], [7.2, 8.2], [9.6, 11.2]].map(([a, z]) => ['S', a, z, 12.2, 12.75, -0.5, 0.02, STONE]),
    ...TURRET.flatMap((f) => [[f, -0.02, t + 0.02, 11.9, 13.05, -0.5, -0.03, WALL], [f, -0.05, t + 0.05, 13.05, 13.22, -0.55, 0.06, STONE]]),
    ['S', 6.2 - 1, 6.2 + 1, 0, 0.35, 0, 0.55, 0xd5cfc2],
    // the gate of the garden
    ['S', -0.75, -0.3, -0.6, 2.7, -0.5, -0.05, STONE], ['S', -5.4, -4.95, -0.6, 2.7, -0.5, -0.05, STONE], ['S', -0.85, -0.2, 2.7, 2.85, -0.6, 0.05, WALL], ['S', -5.5, -4.85, 2.7, 2.85, -0.6, 0.05, WALL],
  ],
  rails: [['S', 1.95, 10.45, 6.84, 0.95, 1.1, 'ornate', IRON], ['E', 1.55, 12.55, 6.84, 0.95, 1.1, 'ornate', IRON], ...TURRET.slice(1, 4).map((f) => [f, -0.28, t + 0.28, 6.84, 0.95, 1, 'ornate', IRON]), ...TURRET.slice(1, 4).map((f) => [f, -0.08, t + 0.08, 2.05, 0.85, 0.34, 'ornate', IRON]),
    ...AXE.map((u) => ['E', u - 0.95, u + 0.95, 2.02, 0.85, 0.4, 'ornate', IRON]), ...[AXS[0], AXS[2]].map((u) => ['S', u - 0.95, u + 0.95, 2.02, 0.85, 0.4, 'ornate', IRON]), ['E', 0.1, LE, 12.2, 0.42, -0.2, 'bars', IRON], ['S', 0, LS, 12.2, 0.42, -0.2, 'bars', IRON],
    ['S', -4.95, -0.75, 0, 2.5, -0.25, 'bars', IRON]],
  sweeps: [
    { path: round, col: STONE, profile: [[0, 1.86], [0.1, 1.9], [0.12, 2.04], [0, 2.1]] }, { path: round, col: STONE, profile: [[0, 10.75], [0.3, 10.8], [0.34, 11.05], [0.9, 11.2], [0.95, 11.5], [1.05, 11.72], [1.05, 11.85], [-0.1, 11.95]] },
    { path: [['T3', 0], ['T3'], ['T2'], ['T1']], col: STONE, profile: [[0, 6.1], [0.5, 6.35], [1.05, 6.62], [1.05, 6.84], [0, 6.86]] },
  ],
  hedges: [['S', -4.7, -0.9, -1.4, 1.7]],
  boards: [['S', 0, LS, 0, 1.86, 0.03, 'baseS'], ['E', 0, LE, 0, 1.86, 0.03, 'baseE'], ...TURRET.map((f) => [f, 0, t, 0, 1.86, 0.03, 'baseT']), ...[['T3', -1], ['T2', 0], ['T1', 1]].map(([f, k]) => [f, 0, t, 2.1, 10.7, 0.03, `turn${k}`]),
    ...AXE.flatMap((u) => [['E', u - 1, u + 1, 2.1, 5.5, 0.03, 'arched'], ['E', u - 0.95, u + 0.95, 6.9, 10.6, 0.03, 'upper', 0.08]]), ...AXS.map((u) => ['S', u - 0.95, u + 0.95, 6.9, 10.6, 0.03, 'upper', 0.08]), ...[AXS[0], AXS[2]].map((u) => ['S', u - 1, u + 1, 2.1, 5.5, 0.03, 'arched']), ['S', 6.2 - 1.15, 6.2 + 1.15, 0.05, 5.95, 0.05, 'portal'],
    ['E', 0.1, 0.8, 9, 10.4, 0.04, 'oval'], ['S', LS - 0.8, LS - 0.1, 9, 10.4, 0.04, 'oval'], ...[['E', LE], ['S', LS]].map(([f, l]) => [f, 0, l, 10.36, 10.74, 0.05, 'teeth']), ...TURRET.map((f) => [f, 0, t, 10.72, 11.04, 0.36, 'teethT']),
    ...[4, 9].flatMap((u) => [['W', u, u + 1.9, 6.9, 10.6, 0.03, 'upper'], ['N', u, u + 1.9, 6.9, 10.6, 0.03, 'upper'], ['W', u, u + 1.9, 2.1, 5.5, 0.03, 'arched'], ['N', u, u + 1.9, 2.1, 5.5, 0.03, 'arched']]), ['E', 0.3, 1.7, 2.3, 3.5, 0.035, 'tag']],
  pictures: { baseS: [680, 112, base(41, [205, 550], [[250, 60, '#c4c0b4', '#3b3833']])], baseE: [700, 91, base(77, [145, 342, 543], [[215, 90, '#c23a2e', '#7e1f19'], [600, 80, '#dedbd2', '#26231f'], [18, 80, '#8f8b7e', '#2c2925']])], baseT: [76, 124, base(19, [], [])],
    'turn-1': [78, 585, curve(-1)], turn0: [78, 585, curve(0)], turn1: [78, 585, curve(1)], arched: [104, 176, arched], upper: [90, 176, upper], oval: [52, 104, oval], portal: [130, 333, portal], teeth: [640, 18, teeth], teethT: [64, 18, teeth], tag: [98, 84, (g, w, h) => { ground(g, w, h, '#cfc5b1'), tags(g, w, h, ['#5d574c'], 91, 2, 3); }] },
  glows: [['S', 6.2, 1.2, 2.6, 1.4, 1.1, 0.7]],
};

/* South west: the flats over the outlet, Lama and ΟΠΑΠ */
const PALE = 0xcfc8bc, MARBLE = 0x8b8c8b, SAGE = 0x9aa39a, GF = 5.1, FH = 2.93, Y = (k) => GF + FH * k;
const outletSign = (g, w, h) => {
  ground(g, w, h, '#efeeea'); const n = Math.round(w / h / 4.1), price = h * 1.05; (g.fillStyle = '#c93434'), g.fillRect(0, 0, price, h), g.fillRect(w - price, 0, price, h); for (const x of [price / 2, w - price / 2]) says(g, '2,99€', x, h * 0.56, price * 0.86, 'plain', h * 0.42, '#fff'), says(g, 'ΡΟΥΧΑ', x, h * 0.2, price * 0.7, 'plain', h * 0.17, '#fff');
  const d = (w - 2 * price) / n; for (let k = 0; k < n; k++) { const x = price + d * (k + 0.5); says(g, 'ITALY', x - d * 0.2, h * 0.38, d * 0.32, 'plain', h * 0.46, '#2f8a4f'), says(g, 'OUTLET', x + d * 0.17, h * 0.38, d * 0.4, 'plain', h * 0.46, '#c93434'), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ · ΑΝΔΡΙΚΑ · ΓΥΝΑΙΚΕΙΑ', x, h * 0.8, d * 0.74, 'plain', h * 0.17, '#4b4b4b'), (g.strokeStyle = '#4c9a63'), (g.lineWidth = 3); for (const s of [-0.43, 0.43]) g.beginPath(), g.ellipse(x + d * s, h * 0.42, h * 0.1, h * 0.17, 0, 0, 7), g.stroke(); }
};
const outletBand = (g, w, h) => { ground(g, w, h, '#efeeea'), says(g, 'ITALY', w * 0.4, h * 0.42, w * 0.2, 'plain', h * 0.6, '#2f8a4f'), says(g, 'OUTLET', w * 0.62, h * 0.42, w * 0.24, 'plain', h * 0.6, '#c93434'), says(g, 'ΑΝΔΡΙΚΑ · ΓΥΝΑΙΚΕΙΑ', w * 0.5, h * 0.84, w * 0.5, 'plain', h * 0.2, '#555'); for (const x of [0.1, 0.84]) ['#2f8a4f', '#f7f7f4', '#c93434'].forEach((c, k) => { (g.fillStyle = c), g.fillRect(w * x + k * 7, h * 0.22, 7, h * 0.56); }); (g.strokeStyle = '#3a3a3a'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2); };
/** Clothes on dummies, the prices in white on the glass. */
const outletWindow = (seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#565c5e'), f.addColorStop(1, '#262a2c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(240,244,244,.8)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.05 + 0.25 * k), h * 0.07, w * 0.14, 3);
  const inks = ['#b9302e', '#d8c24a', '#2f4f7d', '#e4e1da', '#d5792f', '#7a2f58', '#3e7a58', '#26282c']; for (let x = w * 0.03; x < w * 0.97; x += 9) (g.fillStyle = inks[Math.floor(8 * r())]), g.fillRect(x, h * (0.38 + 0.03 * r()), 7, h * (0.2 + 0.1 * r()));
  for (const x of [0.14, 0.34, 0.72, 0.9]) { const c = inks[Math.floor(7 * r())], X = w * x, u = h * 0.06; (g.fillStyle = '#cfccc6'), g.beginPath(), g.ellipse(X, h * 0.3, u * 0.42, u * 0.55, 0, 0, 7), g.fill(), (g.fillStyle = c), g.beginPath(), g.moveTo(X - u * 1.1, h * 0.37), g.lineTo(X + u * 1.1, h * 0.37), g.lineTo(X + u * 0.8, h * 0.6), g.lineTo(X + u * 1.2, h * 0.84), g.lineTo(X - u * 1.2, h * 0.84), g.lineTo(X - u * 0.8, h * 0.6), g.fill(); }
  says(g, 'NEW COLLECTION', w * 0.52, h * 0.2, w * 0.4, 'plain', h * 0.06, '#f4f4f1'), says(g, '2', w * 0.48, h * 0.4, w * 0.2, 'plain', h * 0.28, '#f4f4f1'), says(g, ',99€', w * 0.6, h * 0.45, w * 0.2, 'plain', h * 0.12, '#f4f4f1');
  (g.fillStyle = '#e8e8e4'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 8, w, 8), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.5, 0, 4, h);
};
const lama = (g, w, h) => { ground(g, w, h, '#a5aba2'), (g.fillStyle = '#dcdcd2'), g.beginPath(), g.roundRect(3, 3, w - 6, h - 6, [26]), g.fill(), (g.fillStyle = '#39473c'), g.beginPath(), g.roundRect(11, 11, w - 22, h - 22, [20]), g.fill(); [...'LAMA'].forEach((c, k) => says(g, c, w * (0.24 + 0.175 * k), h * 0.4, 40, 'didot', h * 0.28, '#e6e6de')), says(g, 'haut de gamme', w * 0.6, h * 0.68, w * 0.5, 'lady', h * 0.18, '#c89b3c'); };
const offers = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#aebcac'), f.addColorStop(1, '#8b9b8c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#6d7a6f'); for (const x of [0, 0.34, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5); for (const x of [0.17, 0.83]) says(g, 'ΠΡΟΣΦΟΡΕΣ', w * x, h * 0.34, w * 0.25, 'plain', h * 0.055, '#eef2ec'); (g.fillStyle = '#e4e7e2'), g.fillRect(w * 0.47, h * 0.5, 4, h * 0.2), g.fillRect(w * 0.53, h * 0.5, 4, h * 0.2); };
function star(g, x, y, s) { g.lineCap = 'round', (g.lineWidth = s * 0.3); [['#1f9a9a', -0.62, -0.75], ['#e58a2a', 0.62, -0.75], ['#d23a2c', -0.6, 0.75], ['#d23a2c', 0.6, 0.75], ['#24356e', 0, -0.8]].forEach(([c, dx, dy]) => { g.strokeStyle = c, g.beginPath(), g.moveTo(x, y), g.lineTo(x + dx * s, y + dy * s), g.stroke(); }); }
const opap = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0), r = dice(9); f.addColorStop(0, '#1f74d6'), f.addColorStop(0.5, '#1b62c0'), f.addColorStop(1, '#2f8be0'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 90; k++) (g.fillStyle = `rgba(130,205,250,${0.1 + 0.2 * r()})`), g.fillRect(w * (k % 2 ? 0.2 * r() : 0.8 + 0.2 * r()), h * r(), 9 + 9 * r(), 6 + 6 * r()); star(g, w * 0.42, h * 0.48, h * 0.36), says(g, 'οπαπ', w * 0.52, h * 0.45, w * 0.18, 'round', h * 0.7, '#ffffff'); };
const games = (g, w, h) => { ground(g, w, h, '#2f7cc8'); [['ΠΡΟΤΟ', '#e06a2c'], ['ΣΤΟΙΧΗΜΑ', '#1d4f96'], ['ΚΙΝΟ', '#e4b62c'], ['ΤΖΟΚΕΡ', '#7c3f8f'], ['ΣΚΡΑΤΣ', '#c8352f'], ['ΛΟΤΤΟ', '#3d9a50']].forEach(([word, c], k) => { (g.fillStyle = c), g.fillRect(w * (0.02 + 0.165 * k), h * 0.14, w * 0.13, h * 0.72), says(g, word, w * (0.085 + 0.165 * k), h * 0.52, w * 0.12, 'fat', h * 0.42, '#fff'); }); };
/** The flat arches over the betting shop, cut into the plaster. */
const arches = (g, w, h) => { ground(g, w, h, '#a3a7a2'); (g.strokeStyle = '#747a75'), (g.lineWidth = 4); for (const y of [0.3, 0.62]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * y), g.stroke(); for (const x of [0.25, 0.75]) (g.fillStyle = '#a3a7a2'), g.beginPath(), g.ellipse(w * x, h, w * 0.2, h * 0.82, 0, Math.PI, 0), g.fill(), g.stroke(); };
const banadir = (g, w, h) => { ground(g, w, h, '#1b1816'); (g.strokeStyle = '#a8792e'), (g.lineWidth = 2.5); for (const x of [0.03, 0.29, 0.5, 0.55, 0.97]) for (let a = 0; a < 6; a++) g.beginPath(), g.ellipse(w * x, h / 2, h * 0.36, h * 0.12, (a * Math.PI) / 6, 0, 7), g.stroke(); says(g, 'Banadir', w * 0.76, h * 0.42, w * 0.2, 'didot', h * 0.52, '#d8b46a'), says(g, 'λιανική - χονδρική', w * 0.76, h * 0.8, w * 0.2, 'plain', h * 0.18, '#b9a27a'); };
const lattice = (g, w, h) => { ground(g, w, h, '#1c1a19'); (g.strokeStyle = 'rgba(190,186,178,.5)'), (g.lineWidth = 1.5), g.beginPath(); for (let k = -h; k < w; k += 13) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); [0.2, 0.5, 0.8].forEach((x, k) => { (g.fillStyle = ['#b98d4b', '#8d4a34', '#a7a08d'][k]), g.beginPath(), g.arc(w * x, h * 0.78, h * 0.075, 0, 7), g.fill(), (g.fillStyle = '#3b2a1b'), g.beginPath(), g.arc(w * x, h * 0.78, h * 0.03, 0, 7), g.fill(); }); (g.fillStyle = '#3a3633'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h); };
const flatsRing = [[-18.1, 0.9, 1], [-22.4, 22.4, 1], [-36.5, 19.6, 2], [-35.2, 13.2, 2], [-46.9, 10.8, 0], [-43.9, -4.2, 1]], FE = long(flatsRing, 0), FN = long(flatsRing, 5), FS = long(flatsRing, 1);
const outlet = {
  name: 'patision-irakleiou outlet', at: AT, seed: 4981, levels: 7, gf: GF, fh: FH, back: 0, first: 1, paint: PALE, slab: [0.3, 0xd8d2c6],
  ring: flatsRing, frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 5 } },
  storeys: { 0: [[4.6, 'blind'], [17, 'flats'], [FE, 'blind']], 5: [[3.7, 'blind'], [21.8, 'flats', { deep: 1.35 }], [FN, 'blind']], 1: [[2.2, 'blind'], [12.2, 'flats'], [FS, 'blind']] },
  plain: [['E', 0, 8.7, -0.8, GF, 0, 0x7f8681], ['E', 8.7, 13.1, -0.8, GF, 0, SAGE], ['E', 13.1, null, -0.8, GF, 0, 0xa3a69d], ['N', 0, 11.45, -0.8, GF, 0, 0xa9aca2], ['N', 11.45, 15.2, -0.8, GF, 0, 0xc9bfab], ['N', 15.2, null, -0.8, GF, 0, 0x8f8f8b], ['S', 0, null, -0.8, GF, 0, 0xa3a69d]],
  panes: [['E', 0.5, 4.1, 0.3, 2.6, 0.04, BIG, OFFICE, 2], ['E', 4.5, 8.2, 0.1, 2.6, 0.04, SHOP, OFFICE, 2], ['N', 15.5, 18, 0.05, 2.7, 0.04, SHOP, SMALL], ['N', 15.5, 18, 3.55, 4.45, 0.04, BIG, SMALL], ['N', 18.6, 21.3, 3.55, 4.4, 0.04, BIG, OFFICE], ['N', 21.9, 25.2, 3.55, 4.4, 0.04, BIG, OFFICE], ['N', 12.6, 14.7, 0.1, 2.85, 0.04, DOOR]],
  boxes: [
    ['E', 0.1, 8.45, 3.38, 4.12, 0, 0.18, 0x1b62c0], ['E', 8.5, 8.72, 3.6, 4.9, 0, 0.75, 0xdad9d4], ['E', 8.72, 8.95, -0.6, 5, 0, 0.12, 0x838d84], ['E', 12.85, 13.1, -0.6, 5, 0, 0.12, 0x838d84], ['E', 9, 12.8, 2.95, 3.05, 0, 0.12, 0xc5cbc2],
    ['E', 21, FE, -0.6, 3.25, 0, 0.08, MARBLE], ['E', 16.75, 17.35, -0.6, 3.25, 0, 0.08, MARBLE], ['E', 13.1, 13.35, -0.6, 3.25, 0, 0.08, MARBLE], ['N', 0, 0.75, -0.6, 3.25, 0, 0.08, MARBLE], ['N', 4.4, 4.95, -0.6, 3.25, 0, 0.08, MARBLE], ['N', 8, 8.45, -0.6, 3.25, 0, 0.08, MARBLE],
    ['E', 13.15, FE, 3.25, 4.2, 0, 0.1, 0xefeeea], ['N', 0, 8.1, 3.25, 4.2, 0, 0.1, 0xefeeea], ...[8.4, 9.75].map((u) => ['N', u, u + (u < 9 ? 1.2 : 0.85), 3.4, 4.1, 0.05, 0.5, 0xd6d5cf]), ['N', 16.4, 17.2, 4.55, 5, 0.05, 0.4, 0xd6d5cf],
    ['N', 11.45, 12.2, -0.6, 4.2, 0, 0.14, 0xd8cdb8], ['N', 14.85, 15.2, -0.6, 4.2, 0, 0.14, 0xd8cdb8], ['N', 11.45, 15.2, 3.3, 4.2, 0, 0.14, 0xcdc2ac], ['N', 15.25, 18.3, 2.85, 3.3, 0, 0.2, 0xe5e3dc], ...[[18.2, 18.55], [21.35, 21.85], [25.3, FN]].map(([a, z]) => ['N', a, z, -0.6, 4.7, 0, 0.08, 0x6f6f6d]),
    ['E', 0, FE, GF - 0.18, GF + 0.02, 0, 0.12, 0xc4bdb0], ['N', 0, FN, GF - 0.18, GF + 0.02, 0, 0.12, 0xc4bdb0],
  ],
  sun: true,
  cloths: [['E', 0.1, 4.2, 3.36, 1.7, 0.85, 0x2f74b8, 0.18], ['E', 4.2, 8.45, 3.36, 1.7, 0.85, 0x2f74b8, 0.18], ['E', 4.8, 10.8, Y(4) + FH - 0.25, 1.3, 1.25, 0x2b4c86], ['E', 10.9, 16.8, Y(4) + FH - 0.25, 1.3, 1.25, 0x2b4c86], ['E', 4.8, 8.8, Y(2) + FH - 0.25, 1.2, 0.7, 0x2f568f], ['E', 9.6, 16.8, Y(5) + FH - 0.25, 0.9, 0.35, 0x2f568f], ['E', 9.6, 16.8, Y(3) + FH - 0.25, 0.7, 0.25, 0x2f568f], ['E', 4.8, 9.4, Y(1) + FH - 0.25, 0.7, 0.25, 0x2f568f]],
  rails: [['E', 0, FE, GF + FH * 6, 0.9, -0.3, 'ornate', 0xb9bcba], ['N', 0, FN, GF + FH * 6, 0.9, -0.3, 'ornate', 0xb9bcba]],
  boards: [['E', 0.05, 8.45, 4.14, GF - 0.2, 0.03, 'arches'], ['E', 0.12, 8.43, 3.4, 4.1, 0.2, 'opap', 0.45], ['E', 0.1, 8.45, 2.05, 2.46, 1.9, 'games', 0.15], ['E', 9.4, 12.5, 3.45, 4.75, 0.05, 'lama', 0.15], ['E', 9, 12.8, 0.05, 2.95, 0.05, 'offers', 0.15],
    ['E', 13.2, FE - 0.03, 3.28, 4.17, 0.12, 'outletSign', 0.25], ['N', 0.03, 8.07, 3.28, 4.17, 0.12, 'outletSign', 0.25], ...[['E', 13.3, 16.95], ['E', 17.2, 20.95], ['N', 0.6, 4.55], ['N', 4.8, 8.1], ['N', 8.45, 11.4]].map(([f, a, z]) => [f, a, z, 2.72, 3.12, 0.16, 'band', 0.2]),
    ...[['E', 13.4, 16.7, 'windowA'], ['E', 17.4, 20.9, 'windowB'], ['N', 0.8, 4.35, 'windowB'], ['N', 5, 7.95, 'windowA'], ['N', 8.5, 11.3, 'windowB']].map(([f, a, z, p]) => [f, a, z, 0.1, 2.7, 0.05, p, 0.35]),
    ['N', 18.3, 25.4, 2.9, 3.42, 0.1, 'banadir', 0.12], ['N', 18.6, 21.3, 0.05, 2.88, 0.05, 'lattice'], ['N', 21.9, 25.2, 0.05, 2.88, 0.05, 'lattice'],
    ...times(6, (k) => [['E', 2.2], ['E', 19.4], ['N', 2.2], ['N', 23.9], ['S', 1.15], ['S', 13.2]].map(([f, u], n) => [f, u - 0.75, u + 0.75, Y(k) + 0.95, Y(k) + 2.3, 0.04, (n * 2 + k) % 3 ? 'shut' : 'win', (n + k) % 5 ? 0 : 0.45]))],
  pictures: { arches: [420, 38, arches], opap: [540, 45, opap], games: [560, 28, games], lama: [270, 113, lama], offers: [200, 153, offers], outletSign: [700, 74, outletSign], band: [330, 36, outletBand], windowA: [205, 160, outletWindow(12)], windowB: [205, 160, outletWindow(57)], banadir: [600, 44, banadir], lattice: [140, 132, lattice], win: [96, 86, sash('#e2ded3', 0.12, 1)], shut: [96, 86, sash('#e2ded3', 0.95, 1, '#d3cec2')] },
  glows: [['E', 4, 1.6, 3.4, 1.5, 1.8, 2.4], ['E', 17.4, 1.4, 3.6, 2.3, 2.3, 2.2], ['N', 5, 1.4, 3.6, 2.3, 2.3, 2.2], ['N', 16.8, 1.2, 2.2, 2, 1.8, 1.4]],
};

/* North east: the great block of flats with the loggia on its roof, over F.M.S. */
const CREAM = 0xdccfb4, WHITE = 0xe6e0d2, G2 = 5.4, H2 = 3.2, Y2 = (k) => G2 + H2 * k, ATTIC = Y2(5);
const blockRing = [[42.1, -34, 2], [39.5, -20.2, 2], [42.4, -19.7, 2], [41.6, -15.4, 2], [43.3, -15.1, 0], [41.1, -3.5, 1], [15.3, -8.3, 1], [21, -38, 0]], BS = long(blockRing, 5), BW = long(blockRing, 6);
const down = (g, w, h) => { ground(g, w, h, '#1b1b1d'); [...'OUTLET'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.16 * k), w * 0.8, 'plain', h * 0.15, '#f3f2ee')); };
const flag = (g, x, y, s) => { ['#3d9a50', '#f7f7f4', '#cf3a34'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.ellipse(x + (k - 1) * s * 0.5, y, s * 0.2, s * 0.5, 0.4, 0, 7), g.fill(); }); };
const fms = (g, w, h) => { ground(g, w, h, '#e6e6e4'), flag(g, w * 0.17, h * 0.2, h * 0.3), says(g, 'F.M.S', w * 0.3, h * 0.36, w * 0.24, 'plain', h * 0.44, '#2b2b2d'), says(g, 'BRANDS', w * 0.3, h * 0.72, w * 0.26, 'plain', h * 0.28, '#2b2b2d'), says(g, 'ΑΝΔΡΙΚΑ · ΓΥΝΑΙΚΕΙΑ', w * 0.76, h * 0.44, w * 0.4, 'plain', h * 0.2, '#2b2b2d'), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w * 0.76, h * 0.69, w * 0.38, 'plain', h * 0.2, '#3f3f42', 400), flag(g, w * 0.76, h * 0.17, h * 0.26); };
const famous = (g, w, h) => { ground(g, w, h, '#e6e6e4'), flag(g, w * 0.5, h * 0.18, h * 0.28), says(g, 'MEN-WOMEN', w * 0.5, h * 0.5, w * 0.84, 'plain', h * 0.2, '#3a3a3c'), says(g, 'FAMOUS BRANDS', w * 0.5, h * 0.75, w * 0.88, 'plain', h * 0.2, '#3a3a3c'); };
const rack = (seed) => (g, w, h) => { outletWindow(seed)(g, w, h), (g.fillStyle = '#f1f0ec'), g.fillRect(w * 0.36, h * 0.1, w * 0.3, h * 0.46), says(g, 'ΟΛΑ', w * 0.51, h * 0.17, w * 0.2, 'plain', h * 0.09, '#222'), says(g, '4€', w * 0.51, h * 0.38, w * 0.24, 'plain', h * 0.28, '#222'); };
const pierFms = (g, w, h) => { ground(g, w, h, '#d9d9d7'), says(g, 'FMS', w / 2, h * 0.06, w * 0.7, 'plain', h * 0.045, '#2b2b2d'); (g.fillStyle = 'rgba(70,70,74,.6)'); for (let k = 0; k < 15; k++) g.fillRect(w * (0.2 + 0.05 * (k % 3)), h * (0.13 + k * 0.05), w * (0.6 - 0.1 * (k % 3)), 3); };
const halfHour = (g, w, h) => { ground(g, w, h, '#cfd6cf'), (g.fillStyle = '#3c4440'), g.fillRect(0, h * 0.94, w, h * 0.06), says(g, 'Ημίωρο', w * 0.52 + 3, h * 0.5 + 3, w * 0.7, 'brush', h * 0.62, '#8f958f'), says(g, 'Ημίωρο', w * 0.52, h * 0.5, w * 0.7, 'brush', h * 0.62, '#4b443c'); };
const gate = (g, w, h) => { ground(g, w, h, '#8d8877'), (g.fillStyle = '#4b473d'), g.fillRect(6, 6, w - 12, h - 6), (g.strokeStyle = '#c9c3b2'), (g.lineWidth = 3); for (let y = 6; y < h; y += 26) for (let x = 6; x < w - 8; x += 24) g.strokeRect(x, y, 24, 26), g.beginPath(), g.moveTo(x, y + 13), g.lineTo(x + 12, y), g.lineTo(x + 24, y + 13), g.lineTo(x + 12, y + 26), g.lineTo(x, y + 13), g.stroke(); (g.fillStyle = '#a49e8b'), g.fillRect(w * 0.48, 0, 9, h); };
/** Underwear on cards along the shutters, as garments without anybody in them. */
const cards = (seed, blue) => (g, w, h) => {
  ground(g, w, h, '#cfc7b5'); const r = dice(seed), n = Math.round(w / 58), d = w / n; for (let k = 0; k < n; k++) {
    if (blue && k >= blue[0] && k < blue[1]) continue; const x = d * k; (g.fillStyle = ['#e9e4dc', '#dfe3e6', '#ece2da'][k % 3]), g.fillRect(x + 4, h * 0.05, d - 8, h * 0.9); const c = ['#a93a34', '#2a2a30', '#e06a4a', '#f7f5f0', '#7b8ea6'][Math.floor(5 * r())], m = x + d / 2, high = h * (0.3 + 0.1 * r());
    (g.fillStyle = c), (g.strokeStyle = c), (g.lineWidth = 2); if (k % 2) g.beginPath(), g.moveTo(m - 11, high), g.lineTo(m + 11, high), g.lineTo(m + 9, high + 24), g.lineTo(m + 11, high + 40), g.lineTo(m - 11, high + 40), g.lineTo(m - 9, high + 24), g.fill(), g.fillRect(m - 9, high - 10, 3, 10), g.fillRect(m + 6, high - 10, 3, 10); else g.beginPath(), g.arc(m - 6, high, 7, 0, 7), g.arc(m + 6, high, 7, 0, 7), g.fill(), g.beginPath(), g.moveTo(m - 12, high + 24), g.lineTo(m + 12, high + 24), g.lineTo(m, high + 40), g.fill();
  }
  if (blue) { const x = d * blue[0], b = d * (blue[1] - blue[0]); (g.fillStyle = '#5e7ea6'), g.fillRect(x, 0, b, h); [['ΒΙΟΜΗΧΑΝΙΑ ΠΛΕΚΤΩΝ', 0.17], ['ΠΡΑΤΗΡΙΟ', 0.5], ['ΕΣΩΡΟΥΧΩΝ - ΡΟΥΧΩΝ', 0.82]].forEach(([s, y]) => says(g, s, x + b / 2, h * y, b * 0.9, 'plain', h * 0.21, '#eef2f5')); }
};
const pub = (g, w, h) => { ground(g, w, h, '#25443a'), (g.strokeStyle = '#6f8f80'), (g.lineWidth = 4), g.strokeRect(6, 6, w - 12, h - 12), says(g, 'HOLLYWOOD', w * 0.55, h * 0.34, w * 0.7, 'slab', h * 0.36, '#d9b98f'); for (const x of [0.4, 0.7]) (g.fillStyle = '#d3cdb4'), g.beginPath(), g.arc(w * x, h * 0.74, h * 0.09, 0, 7), g.fill(); };
const booth = (g, w, h) => { ground(g, w, h, '#1c2521'); const r = dice(8); for (let k = 0; k < 5; k++) (g.fillStyle = '#2f4a40'), g.fillRect((w * k) / 5, 0, 8, h), (g.fillStyle = '#3f2d1f'), g.fillRect((w * k) / 5 + 14, h * 0.62, w / 5 - 20, h * 0.3); (g.fillStyle = '#e2b765'); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * r(), h * (0.15 + 0.25 * r()), 5, 0, 7), g.fill(); (g.fillStyle = '#2f7d4c'), g.fillRect(w * 0.62, h * 0.56, w * 0.14, h * 0.16); };
const block = {
  name: 'patision-irakleiou block', at: AT, seed: 3023, levels: 6, gf: G2, fh: H2, back: 0, first: 1, paint: CREAM, slab: [0.28, WHITE],
  ring: blockRing, frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[3.9, 'blind', { tint: WHITE }], [21.3, 'flats', { deep: 1.35 }], [BS, 'blind']], 6: [[3.7, 'blind'], [12.4, 'flats', { deep: 1.35 }], [25, 'flats', { deep: 1.35 }], [BW, 'blind', { tint: WHITE }]] },
  plain: [['W', 0, 12.7, -0.8, G2, 0, 0xd3d2ce], ['W', 12.7, null, -0.8, G2, 0, WHITE], ['S', 0, 14.2, -0.8, G2, 0, 0xddd4bd], ['S', 14.2, null, -0.8, G2, 0, 0x33463d]],
  panes: [['S', 3.95, 7.1, 3.55, 4.8, 0.04, BIG, OFFICE], ['S', 7.65, 10.4, 3.55, 4.8, 0.04, BIG, OFFICE], ['S', 10.9, 13.6, 3.55, 4.8, 0.04, BIG, OFFICE]],
  boxes: [
    // the storey that stands back behind its pillars
    ['W', 0, BW - 2.4, ATTIC, ATTIC + 2.9, -20, -2.4, WHITE], ['W', 0, BW + 0.35, ATTIC + 2.9, ATTIC + 3.45, -21, 0.35, WHITE], ...times(8, (k) => [['W', 0.05 + k * 4.26, 0.45 + k * 4.26, ATTIC, ATTIC + 2.9, -0.42, 0, WHITE]]), ...[4.3, 8.5, 12.7, 16.9, 20.6].map((u) => ['S', u, u + 0.4, ATTIC, ATTIC + 2.9, -0.42, 0, WHITE]),
    ['W', 0, BW, ATTIC - 0.1, ATTIC + 0.12, 0, 0.25, WHITE], ['S', 0, BS, ATTIC - 0.1, ATTIC + 0.12, 0, 0.25, WHITE], ['W', 0, BW, G2 - 0.12, G2 + 0.04, 0, 0.16, WHITE], ['S', 0, 14.2, G2 - 0.12, G2 + 0.04, 0, 0.16, WHITE],
    ...[[0, 0.35], [4.2, 4.9], [8.3, 9], [12.1, 12.7]].map(([a, z]) => ['W', a, z, -0.6, 3.05, 0, 0.14, 0xd9d9d7]), ['W', 0, 12.7, 3.05, 5.2, 0, 0.16, 0xe6e6e4],
    ['W', 13.1, 13.6, -0.6, 4.6, 0, 0.14, WHITE], ['W', 17, 17.5, -0.6, 4.6, 0, 0.14, WHITE], ['W', 17.5, 21.3, 2.95, 3.95, 0, 0.5, 0xcfd6cf], ['W', 17.7, 18.9, 4.15, 4.85, 0.05, 0.55, 0xd5d3cc], ['W', 19.6, 20.8, 4.15, 4.85, 0.05, 0.55, 0xd5d3cc],
    ...[21.35, 25.35, 29.7].map((u) => ['W', u, u + 0.5, -0.6, 4.9, 0, 0.12, WHITE]), ...[0, 3.45, 7.1, 10.4, 13.7].map((u) => ['S', u, u + 0.5, -0.6, 5.1, 0, 0.12, 0xe4dbc4]), ['S', 13.5, 15, 3.3, 3.45, 0, 1.3, WHITE],
    ['S', 14.3, 25.8, 2.75, 3, 1.6, 1.75, 0x5d6b64], ['S', 17, 17.12, 0, 2.8, 1.6, 1.72, 0x2f4a40], ['S', 21.3, 21.42, 0, 2.8, 1.6, 1.72, 0x2f4a40], ['S', 25.6, 25.72, 0, 2.8, 1.6, 1.72, 0x2f4a40],
  ],
  sun: true,
  cloths: [['S', 14.3, 25.8, 3.5, 1.75, 0.55, 0x67756e], ['W', 3.9, 12.2, Y2(5) - 0.3, 1.45, 0.8, 0x2f7fc4], ['W', 12.6, 24.9, Y2(5) - 0.3, 1.45, 0.8, 0x2f7fc4], ['W', 3.9, 12.2, Y2(4) - 0.3, 1.4, 0.75, 0x5a9ccc], ['W', 12.6, 24.9, Y2(4) - 0.3, 0.6, 0.2, 0x4b86b8], ['W', 3.9, 12.2, Y2(3) - 0.3, 1.45, 0.85, 0x5a9ccc], ['W', 12.6, 24.9, Y2(2) - 0.3, 1.45, 0.8, 0x4f91c8],
    ...[2, 3, 4].map((k) => ['W', 1.1, 2.9, Y2(k) + 2.55, 0.65, 0.5, 0x7fa3c0]), ['S', 4.1, 16, Y2(5) - 0.3, 1.4, 0.6, 0x2c66c0], ['S', 9.5, 14.5, Y2(4) - 0.3, 1.3, 1, 0x2c66c0], ['S', 8, 15, Y2(3) - 0.3, 0.9, 0.35, 0x3f7fc4]],
  rails: [['W', 0, BW, ATTIC + 0.12, 0.85, 0.15, 'ornate', 0xd9d8d2], ['S', 0, BS, ATTIC + 0.12, 0.85, 0.15, 'ornate', 0xd9d8d2], ['W', 0, BW, ATTIC + 3.45, 0.7, 0, 'bars', 0xc9c8c2]],
  boards: [['W', 0.05, 4.1, 3.08, 5.18, 0.18, 'famous', 0.1], ['W', 4.75, 12.1, 3.08, 5.18, 0.18, 'fms', 0.1], ...[4.12, 8.35, 12.12].map((u) => ['W', u, u + 0.55, 3.08, 5.18, 0.2, 'down', 0.1]), ...[4.22, 8.32].map((u) => ['W', u, u + 0.66, 0, 3, 0.16, 'pier']), ['W', 0.4, 4.15, 0.05, 3, 0.05, 'rackA', 0.35], ['W', 4.95, 8.25, 0.05, 3, 0.05, 'rackB', 0.35], ['W', 9.05, 12.05, 0.05, 3, 0.05, 'rackA', 0.35],
    ['W', 13.65, 16.95, 0, 3, 0.05, 'gate'], ['W', 17.5, 21.3, 2.98, 3.93, 0.52, 'halfHour', 0.1], ['W', 17.7, 21.2, 0, 2.9, 0.04, 'rollerA'], ['W', 21.95, 25.25, 0, 3.05, 0.04, 'rollerB'], ['W', 25.95, 29.6, 0, 3.05, 0.04, 'rollerC'], ['W', 21.4, 30.15, 3.2, 4.45, 0.15, 'cardsW'], ['S', 0.05, 13.6, 2.98, 3.5, 0.15, 'cardsS'],
    ['S', 0.55, 3.4, 0, 2.95, 0.04, 'rollerR'], ['S', 4, 7.05, 0, 2.95, 0.04, 'rollerC'], ['S', 7.65, 10.35, 0, 2.95, 0.04, 'rollerB'], ['S', 10.95, 13.65, 0, 2.95, 0.04, 'rollerO'], ['S', 15.5, 23.5, 3.75, 5.2, 0.06, 'pub', 0.3], ['S', 14.4, 25.7, 0, 2.7, 0.05, 'booth', 0.35],
    ...times(5, (k) => [['W', 1.95], ['W', 27.6], ['S', 1.95], ['S', 23.8]].map(([f, u], n) => [f, u - 0.75, u + 0.75, Y2(k) + 0.95, Y2(k) + 2.45, 0.04, (n + 2 * k) % 3 ? 'brown' : 'win', (n + k) % 4 ? 0 : 0.45]))],
  pictures: { famous: [240, 125, famous], fms: [440, 126, fms], down: [46, 175, down], pier: [60, 270, pierFms], rackA: [195, 155, rack(23)], rackB: [180, 160, rack(88)], gate: [128, 116, gate], halfHour: [260, 66, halfHour], rollerA: [200, 166, roller('#2c7868', '#b7babb', '#26282a', 17)], rollerB: [190, 175, roller('#8b8982', '#6f6c69', '#c9c6be', 63)], rollerC: [200, 178, roller('#7d7b76', '#8f8c88', '#232325', 29)], rollerR: [170, 175, roller('#8b8982', '#a92f2c', '#e2ddd4', 47)], rollerO: [165, 177, roller('#6c5f58', '#d8642c', '#8f3b1b', 71)],
    cardsW: [500, 72, cards(5, [4, 7])], cardsS: [560, 32, (g, w, h) => { g.save(), g.scale(0.5, 0.5), cards(9, [2, 5])(g, w * 2, h * 2), g.restore(); }], pub: [360, 65, pub], booth: [380, 91, booth], brown: [96, 96, sash('#ddd3bd', 0.96, 1, '#8c6448')], win: [96, 96, sash('#e8e2d4', 0.1, 1)] },
  glows: [['W', 6, 1.4, 4, 2.3, 2.3, 2.2], ['S', 20, 1.8, 3.6, 2.2, 1.7, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_20': { 25882: mansion, 4981: outlet, 3023: block } };
