// The crossing of Μεσογείων and Μιχαλακοπούλου, measured on panoramas of 2021 and 2022 (Mapillary 315290127304740, 438700538329305, 632975244673448, 2023088497887130, 1130843687813511, 647105436568077,
// 1921098084740041, 521454326008401, 972204990078941) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. What is sprayed on the empty shops can be read nowhere, and is not meant to.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2850, -1404], FRENCH = 3, SHUTTERS = 4, LEAVES = 7; // two more layers of the wall shader (balcony doors with curtains, and with shutters), and the leaves among the pictures of the props
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const ring = (path, a, z, out, col, back = 0) => ({ path, col, profile: [[back, a], [out, a], [out, z], [back, z]] });

/* ---------- the red one, with offices over empty shops ---------- */
const RUST = 0xa55b50, GLASS = 0x84888b, PALE = 0xe2ddd2, SHADE = 0x4a4441, POST = 0xb3a99c, R0 = 4.8, RF = 3.05, rows = range(5).map((k) => R0 + RF * k);
const tag = (seed, fill, line) => (g, w, h) => {
  const r = dice(seed); r(), r(); ground(g, w, h, '#6b6864');
  (g.fillStyle = 'rgba(255,255,255,.08)'), g.fillRect(0, 0, w * 0.4, h * 0.45); (g.fillStyle = '#4d4a47'), g.fillRect(w * 0.49, 0, 5, h);
  g.lineJoin = 'round';
  for (let k = 0; k < 5; k++) { const x = w * (0.06 + 0.18 * k), y = h * (0.52 + 0.08 * r()), a = w * 0.17, b = h * (0.3 + 0.08 * r()); g.beginPath(), g.moveTo(x, y + b), g.bezierCurveTo(x - 12, y + b * 0.3, x + a * r(), y - b * 0.3, x + a, y), g.bezierCurveTo(x + a * 1.2, y + b * 0.5, x + a * 0.4, y + b * 0.4, x + a, y + b), g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = 5), g.stroke(); }
};
function iop(g, w, h) { ground(g, w, h, '#25365e'), (g.fillStyle = '#5f7fb5'); for (const [x, y] of [[0.14, 0.36], [0.18, 0.52], [0.1, 0.52]]) g.beginPath(), g.arc(w * x, h * y, h * 0.13, 0, 7), g.fill(); (g.fillStyle = '#7f90b5'), g.fillRect(w * 0.42, h * 0.3, w * 0.4, h * 0.26), g.fillRect(w * 0.42, h * 0.66, w * 0.3, h * 0.08); }
const north = [['E1', 0], ['E1'], ['N', 21.6]], east = [['X', 0.05], ['X'], ['S'], ['E2']];
const red = {
  name: 'mesogion-michalakopoulou red', at: AT, seed: 8235, levels: 6, gf: R0, fh: RF, back: 0, first: 9, style: 1, paint: PALE, // an old house, since the shader faces some of the others with stone
  ring: [[-16.3, 31.9, 2], [-23.2, 37.3, 2], [-25.4, 34, 0], [-32.8, 25, 1], [-15.6, 11.8, 1], [-12.2, 16.6, 1], [-8.3, 13.6, 1], [-3.6, 20.3, 1], [-3.7, 40.6, 1], [-11.4, 49.6, 0]],
  frames: { N: { wall: 3 }, E1: { wall: 4 }, B: { wall: 5 }, E2: { wall: 6 }, S: { wall: 7 }, X: { wall: 8 }, in: { wall: 3, from: [5.6, -3], to: [21.68, -3] }, turn: { wall: 3, from: [5.6, 0], to: [5.6, -3] }, end: { wall: 3, from: [21.6, -3], to: [21.6, 0] } },
  storeys: { 3: [[21.68, 'blind']], 4: [[5.88, 'blind']], 5: [[4.92, 'blind']], 6: [[8.18, 'blind']], 7: [[20.3, 'blind']], 8: [[11.84, 'blind']] },
  plain: [['N', 0, 5.6, -0.8, R0, 0, SHADE], ['N', 5.6, null, R0 - 0.5, R0, 0, SHADE], ...['in', 'turn', 'end'].map((f) => [f, 0, null, -0.6, R0 - 0.4, 0, 0x5d5550]), ...['E1', 'B', 'E2', 'S', 'X'].map((f) => [f, 0, null, -0.8, R0, 0, SHADE])],
  panes: [...rows.flatMap((y, k) => [['N', 0.6, 21, y + 0.3, y + 2.85, 0.03, WINDOW, 0, 8, k + 1], ['E1', 0.3, 5.6, y + 0.3, y + 2.85, 0.03, WINDOW, 0, 2, k + 1], ['E2', 0.4, 7.8, y + 0.3, y + 2.85, 0.03, WINDOW, 0, 3, k + 1], ['S', 0.5, 19.8, y + 0.3, y + 2.85, 0.03, WINDOW, 0, 7, k + 1], ['X', 0.5, 11.4, y + 0.3, y + 2.85, 0.03, WINDOW, 0, 4, k + 1]]),
    ['in', 1, 3.6, 0, 3.2, 0.04, DOOR], ...[1.2, 6.2, 11.2, 15.4].map((u) => ['S', u, u + 3.8, 0.2, 3.1, 0.04, BIG, OFFICE, 2]), ['X', 1, 10.8, 0.2, 3.1, 0.04, BIG, OFFICE, 4]],
  boxes: [
    ...[0.1, 2.75].map((u) => ['N', u, u + 0.28, -0.6, 3.4, 0, 0.1, POST]), ...[5.55, 11, 16.2, 21].map((u) => ['N', u, Math.min(u + 0.6, 21.6), -0.8, R0 - 0.45, -0.6, 0.1, POST]),
    ...[0, 2.8, 5.6].map((u) => ['E1', u, u + 0.26, -0.6, 3.4, 0, 0.1, POST]), ...[0, 2.35, 4.65].map((u) => ['B', u, u + 0.26, -0.6, 3.4, 0, 0.1, POST]), ...[0, 2.7, 5.3, 7.9].map((u) => ['E2', u, u + 0.26, -0.6, 3.4, 0, 0.1, POST]), ...[0.1, 5.4, 10.4, 15, 19.7].map((u) => ['S', u, u + 0.5, -0.8, R0 - 0.5, 0, 0.5, POST]),
    ...[...rows, R0 + 5 * RF].map((y) => ['B', 0.02, 4.9, y - 0.45, y + 0.45, 0, 0.07, RUST]),
  ],
  floors: [['N', [[5.6, 0], [21.6, 0], [21.6, -3], [5.6, -3]], R0 - 0.45, false, 0x57403c]],
  sweeps: [north, east].flatMap((path) => [...rows.flatMap((y) => [ring(path, y - 0.45, y + 0.42, 1.45, RUST), ring(path, y + 0.42, y + 0.92, 1.4, GLASS, 1.34), ring(path, y + 0.92, y + 0.99, 1.42, 0xd5d8da, 1.32)]), ring(path, R0 + 5 * RF - 0.55, R0 + 5 * RF + 0.45, 1.45, RUST)]),
  boards: [
    ['N', 0.4, 2.73, 0, 3.05, 0.04, 'one'], ['N', 3.05, 5.52, 0, 3.05, 0.04, 'two'], ['E1', 0.28, 2.78, 0, 3.05, 0.04, 'two'], ['E1', 3.08, 5.58, 0, 3.05, 0.04, 'one'], ['B', 0.28, 2.33, 0, 3.05, 0.04, 'three'], ['B', 2.63, 4.63, 0, 3.05, 0.04, 'one'], ['E2', 0.28, 2.68, 0, 3.05, 0.04, 'one'], ['E2', 2.98, 5.28, 0, 3.05, 0.04, 'three'], ['E2', 5.58, 7.88, 0, 3.05, 0.04, 'two'],
    ['in', 5.9, 10.2, 3, 4.1, 0.08, 'iop'], ['in', 5.9, 10.2, 0.2, 2.95, 0.05, 'dark'], ['in', 11, 15.4, 0.2, 2.95, 0.05, 'dark'], ['in', 3.9, 5.2, 0.2, 3, 0.05, 'three'],
  ],
  pictures: { one: [200, 240, tag(77, '#c9cbd6', '#2f3b86')], two: [200, 240, tag(4242, '#d6d4cf', '#53514f')], three: [170, 240, tag(991, '#b8c4bb', '#2c2b2b')], iop: [300, 76, iop], dark: [280, 180, (g, w, h) => { ground(g, w, h, '#34393b'), (g.fillStyle = 'rgba(200,215,215,.13)'), g.fillRect(w * 0.06, 0, w * 0.3, h), (g.fillStyle = '#a79c8d'), g.fillRect(w * 0.48, 0, 10, h), g.fillRect(0, h - 6, w, 6); }] },
  glows: [['S', 8, 1.5, 3, 1.4, 1.5, 1.7]],
};

/* ---------- Ατλαντική Ένωσις, two houses that go on as one ---------- */
const STONE = 0x8d968b, FIN = 0x9aa297, BROWN = 0x4b3b3a, A0 = 5.9, AF = 3.5, storeys = range(5).map((k) => A0 + AF * k), AT_TOP = A0 + 5 * AF;
const anchor = (g, x, y, q) => { g.strokeStyle = '#efeeea', g.lineWidth = q * 0.09, g.strokeRect(x - q / 2, y - q / 2, q, q), g.beginPath(), g.moveTo(x, y - q * 0.3), g.lineTo(x, y + q * 0.28), g.moveTo(x - q * 0.26, y - q * 0.1), g.lineTo(x - q * 0.26, y + q * 0.26), g.lineTo(x + q * 0.26, y + q * 0.26), g.lineTo(x + q * 0.26, y - q * 0.1), g.stroke(); };
const letters = (big, small, face) => (g, w, h) => {
  ground(g, w, h, '#4b3b3a'), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 1.5, h);
  anchor(g, h * 0.7, h / 2, h * 0.6);
  for (const [d, col] of [[2.5, '#1f1716'], [0, '#f1efea']]) g.save(), g.scale(1.55, 1), says(g, big, (w * 0.38 + d) / 1.55, h * 0.54 + d, w, face, h * 0.92, col), says(g, small, (w * 0.83 + d) / 1.55, h * 0.57 + d, w, face, h * 0.64, col), g.restore();
};
const down = (text) => (g, w, h) => { ground(g, w, h, '#8d968b'); const q = (h - w * 1.3) / text.length; [...text].forEach((c, k) => { says(g, c, w / 2 + 2, q * (k + 0.55) + 2, w, 'slab', q * 0.95, '#565d56'), says(g, c, w / 2, q * (k + 0.55), w, 'slab', q * 0.95, '#f2f1ec'); }); (g.fillStyle = '#4b3b3a'), g.fillRect(w * 0.1, h - w * 0.95, w * 0.8, w * 0.8), anchor(g, w / 2, h - w * 0.55, w * 0.6); };
function roller(g, w, h) { ground(g, w, h, '#d9d8d2'), (g.fillStyle = '#b5b3ac'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#7e867d'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); }
function oak(g, w, h) { ground(g, w, h, '#5b5a52'); const r = dice(8); (g.fillStyle = '#b9b19c'); for (let y = 4; y < h * 0.3; y += 9) for (let x = 4; x < w; x += 9) r() < 0.7 && g.fillRect(x, y, 6, 6); (g.fillStyle = '#a8702f'), g.fillRect(w * 0.06, h * 0.34, w * 0.88, h * 0.66), (g.fillStyle = '#6f451b'); for (let x = 0.1; x < 0.94; x += 0.07) g.fillRect(w * x, h * 0.36, 2, h * 0.64); g.fillRect(w * 0.49, h * 0.34, 5, h); }
/** The slabs of a front with troughs of green along their edge, and the fins between its windows. thick: where a fin is double. */
const facade = (f, a, z, fins, thick = []) => [
  ...[...storeys, AT_TOP].flatMap((y) => [[f, a, z, y - 0.4, y + 0.02, 0, 1.35, STONE], [f, a, z, y + 0.02, y + 0.6, 1.1, 1.35, STONE]]),
  ...fins.flatMap((u) => [[f, u - 0.1, u + 0.1, A0, AT_TOP - 0.4, 0, 0.75, FIN], ...storeys.map((y) => [f, u - 0.1, u + 0.1, y, y + 1, 0.75, 1.1, FIN])]), ...thick.map((u) => [f, u - 0.28, u + 0.28, A0 - 0.4, AT_TOP + 0.75, 1.3, 1.46, FIN]),
];
/** Green that hangs over the edge, here and there. */
const greens = (f, a, z, seed) => { const r = dice(seed), out = []; r(); for (const y of [...storeys, AT_TOP]) for (let u = a + 0.3; u < z - 1.4; u += 2.6) if (r() < 0.75) out.push([f, u, Math.min(u + 1.6 + 0.8 * r(), z - 0.1), y + 0.5, y + 0.85 + 0.25 * r(), 1.02, 1.42, 0xffffff, LEAVES]); return out; };
const finsA = range(8).map((k) => 0.3 + k * 2.55), finsB = range(8).map((k) => 0.2 + k * 2.3);
const atlantic = {
  name: 'mesogion-michalakopoulou atlantic', at: AT, seed: 11556, levels: 6, gf: A0, fh: AF, back: 0, first: 9, style: 1, paint: STONE,
  ring: [[-16.6, -19, 1], [-32.1, -9, 0], [-41.5, -22.8, 2], [-27.7, -32, 2], [-24.6, -30.7, 0]],
  frames: { A: { wall: 0 } },
  storeys: { 0: [[18.45, 'blind']] },
  plain: [['A', 0, null, -0.8, A0, 0, 0x7c847a]],
  panes: [...storeys.map((y, k) => ['A', 0.4, 18.1, y + 0.35, y + 2.95, 0.04, BIG, OFFICE, 7, k + 1])],
  boxes: [...facade('A', 0, 18.45, finsA, [5.4, 13]), ...greens('A', 0, 18.4, 31), ['A', 0, 18.45, 4.45, A0 - 0.4, 0, 1.25, BROWN], ...[0.2, 5.1, 10.8, 17].map((u) => ['A', u, u + 0.55, -0.8, 4.45, 0.75, 1.25, FIN]), ...[4.6, 9.6].map((u) => ['A', u, u + 0.35, -0.6, 4.45, 0, 0.14, 0x59534c])],
  boards: [['A', 0.1, 18.4, 4.47, 5.48, 1.27, 'name', 0.35], ['A', 0.4, 4.5, 0, 3.3, 0.05, 'roller'], ['A', 10.1, 13.6, 0, 3.3, 0.05, 'roller'], ['A', 14, 17.9, 0, 3.3, 0.05, 'roller'], ['A', 5.3, 9.3, 0, 3.5, 0.05, 'oak']],
  pictures: { name: [700, 39, letters('ATLANTIC', 'UNION SA', 'slab')], roller: [190, 160, roller], oak: [220, 190, oak] },
  glows: [['A', 7.4, 1.6, 3, 2, 1.8, 1.4]],
};
/** Dark windows with the corners cut off. */
const eight = (g, w, h) => { ground(g, w, h, '#8d968b'), (g.fillStyle = '#2f2b30'), g.beginPath(), [[0.16, 0.03], [0.84, 0.03], [0.98, 0.22], [0.98, 0.78], [0.84, 0.97], [0.16, 0.97], [0.02, 0.78], [0.02, 0.22]].forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.fill(), (g.fillStyle = '#575f69'), g.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68); };
const enosi = {
  name: 'mesogion-michalakopoulou enosi', at: AT, seed: 11564, levels: 6, gf: A0, fh: AF, back: 0, first: 9, style: 1, paint: STONE,
  ring: [[-17, -47.9, 1], [-3.2, -34.8, 1], [-5.7, -32.5, 1], [-2.8, -28.1, 1], [-16.6, -19, 0], [-24.6, -30.7, 2], [-19.8, -33.3, 2], [-23, -38, 0]],
  frames: { D: { wall: 0 }, T: { wall: 1 }, V: { wall: 2 }, B: { wall: 3 } },
  storeys: { 0: [[19.03, 'blind']], 1: [[3.4, 'blind']], 2: [[5.27, 'blind']], 3: [[16.53, 'blind']] },
  plain: ['D', 'T', 'V', 'B'].map((f) => [f, 0, null, -0.8, A0, 0, 0x7c847a]),
  panes: [...storeys.flatMap((y, k) => [['B', 0.4, 16.1, y + 0.35, y + 2.95, 0.04, BIG, OFFICE, 7, k + 1], ['D', 0.8, 18.6, y + 0.35, y + 2.95, 0.04, BIG, OFFICE, 7, k + 1]]), ['V', 0.6, 4.8, 0.1, 3.4, 0.05, BIG, OFFICE, 2], ['D', 1.2, 4.4, 0.1, 3.3, 0.05, SHOP, OFFICE, 2], ['D', 5, 8.2, 0.1, 3.3, 0.05, SHOP, OFFICE, 2]],
  boxes: [
    ...facade('B', 0, 16.53, finsB, [4.8, 9.4]), ...greens('B', 0, 16.4, 57), ...facade('D', 0.4, 19, range(8).map((k) => 0.7 + k * 2.58), [5.86, 11]), ...greens('D', 0.4, 18.9, 73),
    ['B', 0, 16.53, 4.45, A0 - 0.4, 0, 1.25, BROWN], ...[0.6, 5, 9.7, 15.9].map((u) => ['B', u, u + 0.6, -0.8, 4.45, 0.7, 1.25, FIN]), ['D', 0.4, 19, 4.6, A0 - 0.4, 0, 0.9, STONE], ...[0.4, 4.5, 8.4, 12.6].map((u) => ['D', u, u + 0.55, -0.8, 4.6, 0.5, 0.9, FIN]),
    ...[AT_TOP - 0.1].flatMap((y) => [['V', 0, 5.27, y, y + 0.7, 0, 0.1, STONE], ['T', 0, 3.4, y, y + 0.7, 0, 0.1, STONE]]), ['D', 1.2, 8.2, 3.35, 3.8, 0.05, 0.3, 0x24408f],
  ],
  boards: [
    ['B', 0.1, 16.5, 4.47, 5.48, 1.27, 'name', 0.35], ...[1.3, 5.7, 10.4].map((u, k) => ['B', u, u + [3.6, 3.9, 5.2][k], 0, 3.3, 0.05, 'roller']), ['V', 0.35, 1.35, 7.2, 21.6, 0.05, 'greek', 0.15], ['T', 1.75, 2.75, 7.2, 21.6, 0.05, 'latin', 0.15],
    ...storeys.flatMap((y) => [['V', 3, 5.1, y + 0.7, y + 3, 0.05, 'eight', 0.05], ['T', 0.1, 1.35, y + 0.7, y + 3, 0.05, 'eight', 0.05]]), ['D', 9, 12.4, 0, 3.3, 0.05, 'roller'],
  ],
  pictures: { name: [700, 43, letters('ΑΤΛΑΝΤΙΚΗ', 'ΕΝΩΣΗ', 'slab')], roller: [190, 160, roller], greek: [44, 634, down('ΑΤΛΑΝΤΙΚΗ ΕΝΩΣΗ')], latin: [44, 634, down('ATLANTIC UNION SA')], eight: [80, 90, eight] },
  glows: [['V', 2.7, 1.6, 3, 1.8, 1.9, 2]],
};

/* ---------- the grill on the corner of Ζαγοράς ---------- */
const K0 = 4.5, KF = 3.05, kUp = range(4).map((k) => K0 + KF * k), kTop = K0 + 4 * KF, walk = [['F', 0.7], ['F'], ['C'], ['G', 16.5]], CLOTH = 0xa8a59f;
function tailor(g, w, h) {
  ground(g, w, h, '#c9c6cf'), says(g, 'Επιδιορθώσεις - Μεταποιήσεις', w / 2, h * 0.17, w * 0.92, 'lady', h * 0.17, '#a03a5c'), says(g, 'ΕΝΔΥΜΑΤΩΝ', w * 0.5, h * 0.5, w * 0.64, 'slab', h * 0.28, '#a03a5c'), says(g, 'ΠΑΝΤΟΣ ΤΥΠΟΥ', w * 0.48, h * 0.82, w * 0.5, 'plain', h * 0.18, '#2c86b8');
  g.strokeStyle = '#2c86b8', g.lineWidth = 3; for (const s of [-1, 1]) g.beginPath(), g.moveTo(w * 0.8, h * (0.72 - s * 0.06)), g.lineTo(w * 0.93, h * (0.72 + s * 0.11)), g.stroke(), g.beginPath(), g.arc(w * 0.95, h * (0.72 + s * 0.14), 5, 0, 7), g.stroke();
}
const badge = (g, x, y, r) => { g.strokeStyle = '#8aa0a8', g.lineWidth = r * 0.2, (g.fillStyle = '#3b3f43'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), g.stroke(), says(g, 'SVL', x, y + 1, r * 1.4, 'tight', r * 0.85, '#dfe3e3'); };
const planks = (g, w, h) => { ground(g, w, h, '#9a6a3c'), (g.fillStyle = 'rgba(60,32,10,.35)'); for (let y = 0; y < h; y += h / 5) g.fillRect(0, y, w, 2); };
function sofoklis(g, w, h) { planks(g, w, h); for (const [d, col] of [[2, '#3a2410'], [0, '#f6e7c9']]) says(g, 'SOFOKLIS', w / 2 + d, h * 0.36 + d, w * 0.72, 'tight', h * 0.42, col); g.fillStyle = '#f6e7c9', g.fillRect(w * 0.04, h * 0.34, w * 0.09, 3), g.fillRect(w * 0.87, h * 0.34, w * 0.09, 3); says(g, 'STREET COOKING', w / 2, h * 0.75, w * 0.7, 'plain', h * 0.2, '#2a1a0d'); }
function kitchen(g, w, h) {
  const r = dice(12), f = g.createLinearGradient(0, 0, 0, h); r(), f.addColorStop(0, '#2a2523'), f.addColorStop(0.45, '#5d4a39'), f.addColorStop(1, '#1d1a19'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#dfe3dc'), g.fillRect(w * 0.08, h * 0.14, w * 0.8, h * 0.13), (g.fillStyle = '#ff7a35'), g.fillRect(w * 0.58, h * 0.36, w * 0.1, h * 0.07), (g.fillStyle = '#a8713d'), g.fillRect(0, h * 0.52, w, h * 0.05);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#c9bfa9', '#7d2f2b', '#5c6a55'][k % 3]), g.fillRect(w * r(), h * (0.42 + 0.06 * r()), 9, h * 0.07);
  says(g, 'SOFOKLIS', w * 0.6, h * 0.7, w * 0.6, 'tight', h * 0.13, '#b9b3aa'), (g.fillStyle = '#151515'); for (const x of [0, 0.33, 0.66, 1]) g.fillRect(w * x - 2, 0, 4, h);
}
const grill = {
  name: 'mesogion-michalakopoulou grill', at: AT, seed: 7745, levels: 5, gf: K0, fh: KF, back: 0, first: 9, paint: 0xcfc0a6,
  ring: [[33.7, 22.7, 2], [40.5, 27, 2], [38, 28.9, 0], [28.3, 39.9, 1], [14.8, 29.1, 1], [15.4, 24.2, 1], [24.5, 14.1, 0]],
  frames: { F: { wall: 5 }, C: { wall: 4 }, G: { wall: 3 } },
  storeys: { 3: [[17.29, 'blind']], 4: [[4.94, 'blind']], 5: [[13.6, 'blind']] },
  plain: [['F', 0, 6.6, -0.8, K0, 0, 0x55555a], ['F', 6.6, null, -0.8, K0, 0, 0x2c2a2a], ['C', 0, null, -0.8, K0, 0, 0x2c2a2a], ['G', 0, null, -0.8, K0, 0, 0x8d877f]],
  panes: [...kUp.flatMap((y, k) => [['F', 0.9, 13.2, y, y + 2.65, 0.03, k % 2 ? SHUTTERS : FRENCH, 0, 4, k + 1], ['C', 0.4, 4.5, y, y + 2.65, 0.03, SHUTTERS, 0, 1, k + 1], ['G', 0.6, 16.2, y, y + 2.65, 0.03, k % 2 ? FRENCH : SHUTTERS, 0, 5, k + 1]]),
    ['F', 1.05, 3.6, 0.1, 2.5, 0.05, SHOP, SMALL], ['F', 4.4, 6.2, 0, 2.75, 0.05, DOOR], ['G', 1, 4.4, 0.2, 2.9, 0.05, BIG, CAFE, 2], ['G', 5.4, 8.8, 0.2, 2.9, 0.05, SHOP, MARKET, 2], ['G', 10, 11.6, 0, 2.7, 0.05, DOOR], ['G', 12.4, 16.2, 0.2, 2.9, 0.05, SHOP, OFFICE, 2]],
  boxes: [
    ['F', 0.45, 3.75, 2.5, 2.98, 0, 0.12, 0x2391c4], ['F', 0.5, 0.95, 0, 2.5, 0, 0.1, 0xb02a7c], ['F', 4.05, 5.2, 3.05, 4.25, 0.05, 0.5, 0xcfcfc9], ['F', 4.35, 6.25, 0, 2.8, 0.06, 0.1, 0x19191b], ['F', 0.4, 3.8, 3, 4.15, 0, 0.14, 0xbab8c0],
    ['F', 6.7, 8, -0.6, 2.85, 0, 0.14, 0x96323d], ['F', 11.9, 13.5, -0.6, 2.85, 0, 0.14, 0x96323d], ['C', 0, 0.7, -0.6, 2.85, 0, 0.14, 0x96323d], ['C', 4.2, 4.94, -0.6, 2.85, 0, 0.14, 0x96323d], ['C', 0.7, 4.2, -0.6, 1, 0, 0.16, 0x9a6a3c], ['F', 6.7, 13.6, 2.85, 3.1, 0, 0.2, 0x1d1b1b], ['C', 0, 4.94, 2.85, 3.1, 0, 0.2, 0x1d1b1b],
    ['G', 0.6, 16.4, 3.1, 3.8, 0, 0.16, 0x6b6a6c],
  ],
  cloths: [
    ...kUp.flatMap((y, k) => [[1, 6.9], [7.1, 13.3]].filter((_, i) => (k + i) % 4 !== 0).map(([a, z], i) => ['F', a, z, y + 2.85, 0.45, k % 2 || i ? 1.35 : 0.5, CLOTH, 0.95])), ...kUp.map((y, k) => ['C', 0.3, 4.6, y + 2.85, 0.45, k === 3 ? 0.4 : 1.3, CLOTH, 0.95]), ...kUp.flatMap((y, k) => [[0.4, 5.2], [5.6, 10.6], [11, 16]].filter((_, i) => (k * 2 + i) % 3).map(([a, z]) => ['G', a, z, y + 2.85, 0.45, 1.2, CLOTH, 0.95])),
    ['C', 0.5, 4.5, 3.15, 0.9, 0.45, 0x7c5a3a],
  ], sun: true,
  sweeps: [...kUp.map((y) => ring(walk, y - 0.22, y + 0.06, 1.25, 0xd9d3c6)), ring(walk, kTop - 0.22, kTop + 0.12, 1.25, 0xd9d3c6), ...kUp.flatMap((y) => [ring(walk, y + 0.98, y + 1.04, 1.24, 0xd9dad8, 1.16)])],
  rails: [...kUp, kTop].flatMap((y) => [['F', 0.7, 14, y + 0.06, 0.95, 1.2, 'bars', 0xcfd0cd], ['C', -0.35, 5.35, y + 0.06, 0.95, 1.2, 'bars', 0xcfd0cd], ['G', -0.4, 16.5, y + 0.06, 0.95, 1.2, 'bars', 0xcfd0cd]]),
  boards: [['F', 0.42, 3.78, 3.02, 4.13, 0.16, 'tailor', 0.2], ['F', 8.05, 11.85, 0.1, 2.83, 0.06, 'kitchen', 0.5], ['F', 6.7, 13.58, 3.1, 4.25, 0.14, 'badge', 0.2], ['C', 0.05, 4.9, 3.1, 4.25, 0.14, 'sofoklis', 0.5], ['C', 0.72, 4.18, 1, 2.8, 0.06, 'kitchen', 0.5]],
  pictures: { tailor: [340, 112, tailor], kitchen: [330, 236, kitchen], badge: [560, 94, (g, w, h) => (planks(g, w, h), badge(g, w * 0.48, h / 2, h * 0.4))], sofoklis: [430, 102, sofoklis] },
  glows: [['F', 10, 1.5, 3.4, 3, 2, 1.1], ['C', 2.5, 1.5, 3, 3, 2, 1.1], ['F', 2, 1.4, 2.4, 2, 2, 2]],
};

/* ---------- the market next to it ---------- */
const M0 = 6.6, MF = 3, mUp = range(5).map((k) => M0 + MF * k), GREEN = 0x138a55, along = [['T', 0.1], ['T'], ['F', 16.6]], columns = [0, 3.45, 6.9, 10.35, 13.8, 16.72];
function market(g, w, h) {
  ground(g, w, h, '#cf4a2c'); const n = 4, q = w / n;
  for (let k = 0; k < n; k++) {
    says(g, 'any time...markets', q * (k + 0.68), h * 0.52, q * 0.5, 'plain', h * 0.34, '#f3ddd0');
    const x = q * (k + 0.2), a = h * 0.42; (g.fillStyle = '#f3f0e4'), g.beginPath(), g.ellipse(x, h * 0.5, a * 1.55, a * 1.12, 0, 0, 7), g.fill(), (g.fillStyle = '#f0c417'), g.beginPath(), g.arc(x - a * 0.5, h * 0.48, a * 0.78, 0, 7), g.fill();
    says(g, 'OK!', x + a * 0.15, h * 0.5, a * 2.4, 'fat', h * 0.52, '#2c7a3f'), says(g, 'OK!', x + a * 0.1, h * 0.47, a * 2.4, 'fat', h * 0.52, '#f0c417');
  }
}
const dots = (g, w, h) => { ground(g, w, h, '#138a55'), (g.fillStyle = '#d3e3d6'); for (let y = 8; y < h - 10; y += 22) g.fillRect(w * 0.3, y, w * 0.4, 11); };
const frosted = (mark) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7f8f8c'), f.addColorStop(1, '#5f6d6c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#cfd4d0'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); if (mark) says(g, 'OK!', w / 2, h * 0.5, w * 0.3, 'fat', h * 0.13, '#d9a429'); };
const okay = {
  name: 'mesogion-michalakopoulou market', at: AT, seed: 7738, levels: 6, gf: M0, fh: MF, back: 0, first: 9, paint: 0xd8c9ab,
  ring: [[42.3, 25.6, 2], [36.3, 20, 2], [33.7, 22.7, 0], [24.5, 14.1, 1], [36.2, 1.6, 1], [51.5, 15.8, 0]],
  frames: { F: { wall: 3 }, T: { wall: 4 } },
  storeys: { 3: [[17.12, 'blind']], 4: [[20.87, 'blind']] },
  plain: [['F', 0, null, -0.8, M0, 0, 0xc9c5ba], ['T', 0, null, -0.8, M0, 0, 0xc9c5ba]],
  panes: [...mUp.flatMap((y, k) => [['F', 0.4, 16.2, y, y + 2.6, 0.03, k % 2 ? SHUTTERS : FRENCH, 0, 5, k + 1], ['T', 0.6, 20.4, y, y + 2.6, 0.03, k % 2 ? FRENCH : SHUTTERS, 0, 6, k + 1]]), ['F', 0.5, 3.35, 0, 3.6, 0.05, BIG, MARKET, 2], ...[1.5, 6.6, 11.7].map((u) => ['T', u, u + 4, 0.2, 3.4, 0.05, BIG, MARKET, 2])],
  boxes: [
    ...columns.slice(0, 5).map((u) => ['F', u, u + 0.4, -0.6, 6.2, 0, 0.14, GREEN]), ['F', 16.72, 17.1, -0.6, 6.2, 0, 0.14, GREEN], ['F', 0, 17.12, 3.62, 3.9, 0, 0.12, GREEN], ['F', -0.1, 17.1, 3.9, 4.85, 0, 0.24, 0xcf4a2c], ['T', 13, 20.87, 3.9, 4.85, 0, 0.24, 0xcf4a2c],
    ['F', 10.9, 12.1, 5, 5.9, 0.05, 0.5, 0xcfcfc9], ['F', 15.35, 16.65, 0, 3, 0.05, 0.1, 0xe4e4e0],
  ],
  cloths: [['F', 1.5, 9, mUp[3] - 0.25, 0.45, 1.05, 0xb5483a, 0.95], ['F', 9.2, 16.4, mUp[3] - 0.25, 0.45, 1.05, 0xb06a5c, 0.95], ['F', 7, 16.2, mUp[2] - 0.25, 0.45, 1, 0xb9b6ae, 0.95], ['F', 0.5, 16.2, mUp[4] + 2.7, 0.45, 0.5, 0xcac6bc, 0.95]], sun: true,
  sweeps: [...[...mUp, M0 + 5 * MF].flatMap((y) => [ring(along, y - 0.35, y + 0.28, 1.35, 0xe4e0d6), ring(along, y + 0.3, y + 0.95, 1.3, 0x59626e, 1.22)])],
  boards: [['F', 0, 17.08, 3.92, 4.83, 0.26, 'market', 0.45], ...columns.slice(0, 5).map((u) => ['F', u + 0.02, u + 0.38, 0, 6.1, 0.16, 'dots']), ['F', 16.74, 17.08, 0, 6.1, 0.16, 'dots'], ...[1, 2, 3].map((k) => ['F', columns[k] + 0.42, columns[k + 1] - 0.02, 0.1, 3.6, 0.05, 'marked', 0.2]), ['F', 14.22, 15.3, 0.1, 3.6, 0.05, 'plain', 0.2], ...[0, 1, 2, 3].map((k) => ['F', columns[k] + 0.42, columns[k + 1] - 0.02, 4.9, 6.15, 0.04, 'plain', 0.1])],
  pictures: { market: [700, 38, market], dots: [30, 300, dots], marked: [200, 220, frosted(true)], plain: [150, 80, frosted(false)] },
  glows: [['F', 2, 1.5, 3.4, 2, 2.6, 2], ['F', 9, 1.5, 3.4, 1.8, 2.2, 1.9]],
};

/* ---------- the pale offices with the green stripe ---------- */
const W0 = 4.7, WF = 3.35, SLAB = 0xe0dcd6, TEAL = 0x1f9c86, wRows = range(5).map((k) => W0 + WF * k);
const small = (g, w, h) => { ground(g, w, h, '#c6c1ba'), (g.fillStyle = '#e3e3e0'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9), (g.fillStyle = '#3f4f66'), g.fillRect(w * 0.17, h * 0.09, w * 0.68, h * 0.82), (g.fillStyle = 'rgba(255,255,255,.2)'), g.fillRect(w * 0.2, h * 0.1, w * 0.2, h * 0.5); };
const uM = [1.4, 3.5, 5.6, 7.7, 9.6], uS = [1.3, 3.4, 5.5, 10.7, 12.1];
const offices = {
  name: 'mesogion-michalakopoulou offices', at: AT, seed: 12815, levels: 6, gf: W0, fh: WF, back: 0, first: 9, style: 1, paint: SLAB,
  ring: [[5.9, -50.9, 2], [11.2, -46, 2], [13.6, -48.6, 0], [20.4, -43.2, 1], [11, -37.6, 1], [1.7, -46.9, 0]],
  frames: { M: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[10.94, 'blind']], 4: [[7.4, 'blind'], [9.4, 'blind', { tint: TEAL }], [13.15, 'blind']] },
  plain: [['M', 0, null, -0.8, W0, 0, 0x3a3735], ['S', 0, null, -0.8, W0, 0, 0x4a4746]],
  panes: [['M', 1, 4.8, 0.1, 3.2, 0.05, BIG, CAFE, 2], ['M', 5.8, 10, 0.1, 3.2, 0.05, BIG, CAFE, 2], ['S', 10, 12.4, 0.1, 3, 0.05, BIG, CAFE]],
  boxes: [
    ['S', 7.4, 9.4, W0, W0 + 5 * WF + 0.5, 0, 0.12, TEAL], ...wRows.flatMap((y) => [['M', 0, 10.94, y + 1, y + 1.05, 0, 0.03, 0x8f8a84], ['S', 0, 7.4, y + 1, y + 1.05, 0, 0.03, 0x8f8a84], ['S', 9.4, 13.15, y + 1, y + 1.05, 0, 0.03, 0x8f8a84]]),
    ...[0.05, 5.1, 10.3].map((u) => ['M', u, u + 0.6, -0.8, W0, 0, 0.5, 0xd9c9b6]), ['S', 12.5, 13.15, -0.8, W0, 0, 0.5, 0xd9c9b6], ['S', 4, 6.8, 0, 2.9, 0, 0.06, 0x7a3b33], ['M', 0, 10.94, W0 - 0.35, W0 + 0.02, 0, 0.5, SLAB],
  ],
  cloths: [['M', 0.8, 5, 3.6, 1.2, 0.8, 0x9b9a98], ['M', 5.8, 10.2, 3.6, 1.2, 0.8, 0x9b9a98], ['S', 9.6, 12.5, 3.6, 1.4, 0.9, 0x9b9a98]],
  boards: [...wRows.flatMap((y) => [...uM.map((u) => ['M', u - 0.5, u + 0.5, y + 1.1, y + 2.6, 0.04, 'small']), ...uS.map((u) => ['S', u - 0.5, u + 0.5, y + 1.1, y + 2.6, 0.04, 'small'])])],
  pictures: { small: [50, 76, small] },
  glows: [['M', 5, 1.5, 3.4, 2.4, 2, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_21': { 8235: red, 11556: atlantic, 11564: enosi, 7745: grill, 7738: okay, 12815: offices } };
