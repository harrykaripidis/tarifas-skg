// Λεωφόρος Αλεξάνδρας with Πανόρμου, Δημητρίου Σούτσου and Χρήστου Βουρνάζου, measured on panoramas of 2022 (Mapillary 606863074381031, 5359309084158120, 464847331897214, 3367088216857534, 3446715378986533,
// 453911399959476, 3375779522645666, 368672988790018, 5089559491164002) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are 2 to 6 m off: they were found again from the corners of the houses.
import { BIG, BAKERY, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [2014, -1297];
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A window or the door of a balcony in its frame; how far the roller shutter is down, and its colour. */
const sash = (frame, shut, bars = 1, slat = '#6f5650') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.06, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#55626d'), f.addColorStop(0.5, '#2a3138'), f.addColorStop(1, '#3d4750');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = '#dcdcd6'); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(30,20,18,.35)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
/** Fat forms of a spray can that look like letters from afar and are none: a pale edge, a dark body. */
const sprayed = (seed, n, body, rim, back) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), step = (w * 0.9) / n, marks = Array.from({ length: n }, (_, k) => { const x = w * 0.05 + step * (k + 0.5), a = step * 0.3, b = h * 0.24; return [[x - a, h / 2 - b * (0.7 + 0.3 * r())], [x + a * (r() < 0.5 ? 1 : -0.6), h / 2 - b], [x + a * (r() - 0.5), h / 2 + b * (r() - 0.5)], [x + a, h / 2 + b * (0.4 + 0.5 * r())], [x - a * (r() < 0.5 ? 1 : -0.3), h / 2 + b]]; });
  g.lineJoin = g.lineCap = 'round'; for (const [col, wide] of [['#22222a', 0.74], [rim, 0.68], [body, 0.5]]) for (const m of marks) (g.strokeStyle = col), (g.lineWidth = step * wide), g.beginPath(), m.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.stroke();
};
const dark = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c2f33'), f.addColorStop(1, '#141517'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
/** Slab, and the rail at its edge and its sides. */
const slab = (f, a, z, y, out, thick, col) => [f, a, z, y - 0.1, y - 0.1 + thick, 0, out, col];

/* The pink flats over the café, at the corner of Πανόρμου */
const PINK = 0xe3c0ab, ORANGE = 0xc9803f, GREEN = 0x46534f, EDGE = 0xe4e0d6, G1 = 4.4, H1 = 3.25;
const five = (f) => up(5, (k) => f(G1 + k * H1, k));
function takes(g, w, h) {
  ground(g, w, h, '#17171a'), says(g, 'Τιέτης', w * 0.36, h * 0.36, w * 0.5, 'brush', h * 0.5, '#f0b42c'), (g.strokeStyle = '#f0b42c'), (g.lineWidth = 6), g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.18, h * 0.6), g.quadraticCurveTo(w * 0.36, h * 0.76, w * 0.54, h * 0.56), g.stroke(), says(g, '1972', w * 0.35, h * 0.58, 60, 'plain', h * 0.1, '#f0b42c');
  says(g, 'Καρβέλι Ζυμωτό', w * 0.8, h * 0.3, w * 0.32, 'lady', h * 0.15, '#d9a640'), says(g, 'με Προζύμι', w * 0.8, h * 0.47, w * 0.26, 'lady', h * 0.15, '#d9a640'); for (const [x, t] of [[0.2, 'Ψωμί'], [0.52, 'Καφές'], [0.84, 'Τυρόπιτα']]) (g.fillStyle = '#e9e7e2'), g.beginPath(), g.arc(w * (x - 0.07), h * 0.85, h * 0.06, 0, 7), g.fill(), says(g, t, w * (x + 0.02), h * 0.86, w * 0.14, 'plain', h * 0.09, '#e9e7e2');
}
const pink = {
  name: 'alexandras-panormou pink', at: AT, seed: 2314, levels: 6, gf: G1, fh: H1, back: 0, first: 9, paint: PINK,
  ring: [[-18.4, -48, 2], [-18.3, -45.1, 2], [-12.1, -44.6, 0], [-3.2, -38.2, 1], [-7, -23.5, 1], [-35.7, -30.4, 2], [-30.6, -51, 2]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[15.18, 'blind']], 4: [[0.2, 'blind'], [7.7, 'blind', { tint: 0xe6d0ba }], [11, 'blind'], [22.2, 'blind', { tint: 0xe6d0ba }], [26, 'blind'], [29.52, 'blind', { tint: 0xe6d0ba }]] },
  plain: [['S', 0, 11, -0.8, G1, 0, 0x4a2f2c], ['S', 11, 18.8, -0.8, G1, 0, 0x2b2a2c], ['S', 18.8, null, -0.8, G1, 0, ORANGE], ['E', 0, 12, -0.8, G1, 0, ORANGE], ['E', 12, null, -0.8, G1, 0, 0xcfa287]],
  panes: [['S', 0.6, 5.2, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['S', 5.6, 10.6, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['S', 12.2, 14.4, 0.7, 3.2, 0.05, DOOR], ['S', 15.3, 18.6, 0.1, 2.2, 0.05, BIG, BAKERY], ['S', 19.4, 23.6, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['S', 24.5, 28.9, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['E', 0.6, 4.7, 0, 2.3, 0.05, BIG, CAFE, 2], ['E', 10.4, 11.5, 0, 2.2, 0.05, DOOR]],
  boxes: [
    ...five((y) => [slab('S', 0.2, 7.7, y, 1.15, 0.26, EDGE), slab('S', 11, 22.2, y, 1.15, 0.26, EDGE), slab('S', 26, 30.65, y, 1.15, 0.26, EDGE), slab('E', -0.02, 4.5, y, 1.15, 0.26, EDGE), slab('E', 7.8, 13, y, 1.1, 0.26, EDGE), ['S', 14.95, 15.05, y + 0.1, y + 1.9, 0, 1, 0xa9b0ab], ...[8.65, 23.15].map((u) => ['S', u, u + 1.9, y + 0.84, y + 0.93, 0, 0.1, EDGE])]),
    ...[[1, 2.55, 0], [4.4, 2.5, 4], [19.4, 2.4, 1], [26.4, 0.35, 0], [26.4, 0.35, 3]].map(([u, h, k]) => ['S', u, u + 0.85, G1 + k * H1 + h, G1 + k * H1 + h + 0.6, 0.02, 0.34, 0xd9d8d2]), ...[2.75, 3.45].map((y) => ['E', 11, 12.2, y, y + 0.62, 0, 0.4, 0xd9d8d2]),
    // the orange pillars of the café, and the windows over its doors
    ...[[0, 0.55], [4.75, 5.4], [7.4, 8.1], [9.4, 10.1]].map(([a, z]) => ['E', a, z, -0.6, 4.1, 0, 0.12, 0xd48c4b]), ...[[18.8, 19.35], [23.7, 24.4], [28.95, 29.52]].map(([a, z]) => ['S', a, z, -0.6, 4.1, 0, 0.12, 0xd48c4b]), ['S', 18.6, 29.66, 4.1, 4.28, 0, 0.7, 0x55524e], ['E', -0.1, 11.8, 4.1, 4.28, 0, 0.7, 0x55524e],
    // the glazed terrace before it
    ['S', 19, 30.4, 2.55, 3.05, 0.14, 3.6, 0x4e5052], ['S', 19, 30.4, -0.5, 0.42, 3.4, 3.6, 0x7a5238], ['S', 30.2, 30.4, -0.5, 0.42, 0.8, 3.6, 0x7a5238], ...[19, 21.8, 24.6, 27.4, 30.25].map((u) => ['S', u, u + 0.15, 0.4, 2.55, 3.42, 3.58, 0x3c3e40]),
    ['S', 11.6, 15, -0.6, 0.22, 0, 1.6, 0xbdb7ab], ['S', 11.6, 15, 0.22, 0.44, 0, 1.2, 0xc6c0b4], ['S', 11.6, 15, 0.44, 0.66, 0, 0.8, 0xbdb7ab], ['S', 15.2, 18.7, 2.25, 3.4, 0, 0.16, 0x17171a],
  ],
  rails: [...five((y) => [['S', 0.2, 7.7, y + 0.16, 0.9, 1.1, 'bars', GREEN], ['S', 11, 22.2, y + 0.16, 0.9, 1.1, 'bars', GREEN], ['S', 26, 30.62, y + 0.16, 0.9, 1.1, 'bars', GREEN], ['E', -1.1, 4.5, y + 0.16, 0.9, 1.1, 'bars', GREEN], ['E', 7.8, 13, y + 0.16, 0.9, 1.05, 'bars', GREEN]]), ['S', 0.2, 29.5, 20.95, 0.9, 0.3, 'bars', 0xc9c9c4], ['E', 0, 15, 20.95, 0.9, 0.3, 'bars', 0xc9c9c4], ['S', 19.1, 30.3, 0.42, 0.75, 3.5, 'bars', 0x5c4031]],
  cloths: [['S', 14.9, 22.1, G1 + H1 - 0.12, 1.15, 1.35, 0x46709c], ['S', 11.1, 18.5, G1 + 2 * H1 - 0.12, 1.15, 1.3, 0x3a7fb0], ['S', 18.6, 22.1, G1 + 3 * H1 - 0.12, 1.15, 1.35, 0x74837f], ['S', 26.1, 30.4, G1 + 4 * H1 - 0.12, 1.15, 1.35, 0x5e7f8b], ['E', 0, 4.4, G1 + 4 * H1 - 0.12, 1.15, 1.2, 0x2f4672], ['E', 7.9, 12.9, G1 + 4 * H1 - 0.12, 1.1, 1, 0x2f4672], ['S', 11.1, 22.1, G1 + 5 * H1 - 0.12, 1.1, 0.3, 0x3d5876], ['S', 0.3, 7.6, G1 + 4 * H1 - 0.12, 1.1, 0.25, 0x56686c], ['S', 0.4, 10.8, 3.3, 1.5, 0.7, 0x6b2f2f]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: 0xe9e5dc, profile: [[0, 20.5], [1.1, 20.56], [1.1, 20.86], [0, 20.95]] }],
  // the pergolas of the roof: white to the west, of blue steel to the east
  floors: [['S', [[0.6, -0.6], [13, -0.6], [13, -4], [0.6, -4]], 23.2, false, 0xdedcd4], ['S', [[0.6, -0.6], [13, -0.6], [13, -4], [0.6, -4]], 23.24, true, 0xe9e7e0]],
  boards: [...five((y, k) => [...[2.6, 6.2, 13.4, 17, 20.6, 27.9].map((u) => ['S', u]), ['E', 3.1], ['E', 9.8]].map(([f, u], n) => [f, u - 0.75, u + 0.75, y + 0.16, y + 2.4, 0.04, (n * 3 + k * 2) % 5 < 3 ? 'shut' : 'door', (n + 2 * k) % 5 ? 0 : 0.5])), ...five((y, k) => [9.6, 24.1].map((u, n) => ['S', u - 0.85, u + 0.85, y + 0.93, y + 2.4, 0.04, (n ? k > 1 : k === 1) ? 'win' : 'roll', k === 2 ? 0.5 : 0])),
    ['S', 15.25, 18.65, 2.28, 3.38, 0.18, 'takes', 0.45], ['S', 18.95, 19.35, 0.3, 1.9, 0.16, 'stand', 0.2], ['E', 0.65, 4.65, 2.95, 3.95, 0.05, 'dark', 0.1], ...[5.9, 8.4].flatMap((u) => [['E', u, u + 0.8, 0.1, 1.7, 0.05, 'dark', 0.1], ['E', u, u + 0.8, 2.4, 3.8, 0.05, 'dark', 0.1]]), ['S', 19.5, 23.6, 3.2, 3.95, 0.05, 'dark', 0.1], ['S', 24.5, 28.9, 3.2, 3.95, 0.05, 'dark', 0.1], ['S', 9.4, 10.6, 3.35, 4.25, 0.2, 'round', 0.2], ['S', 24.8, 27.3, 0.9, 2.5, 3.6, 'blind'], ['S', 15.5, 18.5, 3.5, 4.1, 0.05, 'dark']],
  pictures: { shut: [84, 116, sash('#e2ddd2', 0.86)], door: [84, 116, sash('#e2ddd2', 0.12)], win: [92, 80, sash('#e6e2d8', 0, 2)], roll: [92, 80, sash('#d9cfc2', 0.8)], dark: [100, 40, dark], takes: [400, 130, takes], stand: [44, 170, (g, w, h) => { ground(g, w, h, '#2a1c17'); for (const y of [0.25, 0.72]) (g.fillStyle = '#eadfcd'), g.beginPath(), g.ellipse(w / 2, h * y, w * 0.42, h * 0.12, 0, 0, 7), g.fill(), (g.fillStyle = '#b8752f'), g.beginPath(), g.ellipse(w / 2, h * (y - 0.09), w * 0.36, h * 0.05, 0, 0, 7), g.fill(); }],
    round: [100, 76, (g, w, h) => { ground(g, w, h, '#5a4a45'), (g.fillStyle = '#eceae4'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.46, 0, 7), g.fill(), (g.strokeStyle = '#2f2a28'), (g.lineWidth = 3), g.stroke(), (g.fillStyle = '#2f2a28'), g.beginPath(), g.ellipse(w / 2, h * 0.5, h * 0.15, h * 0.22, 0, 0, 7), g.fill(); }], blind: [60, 40, (g, w, h) => ground(g, w, h, '#b9b6a6')] },
  hedges: [['S', 18, 18.7, 2.6, 1.3]],
  glows: [['S', 21.5, 1.8, 3.4, 2.8, 1.9, 1], ['S', 27, 1.8, 3.4, 2.8, 1.9, 1], ['S', 17, 1.3, 2.8, 2.6, 2.1, 1.3], ['E', 2.6, 1.3, 2.8, 2.8, 1.9, 1]],
};
for (let u = 13.6; u < 29.6; u += 0.8) pink.boxes.push(['S', u, u + 0.08, 23, 23.12, -3.6, 0.9, 0x353f5e]);
for (const u of [13.6, 18.8, 24, 29.3]) pink.boxes.push(['S', u, u + 0.12, 20.9, 23, 0.1, 0.22, 0x353f5e]);
for (const u of [0.6, 4.6, 8.8, 12.9]) pink.boxes.push(['S', u, u + 0.14, 20.9, 23.2, -0.75, -0.6, 0xe9e7e0]);

/* The white house in its garden */
const CREAM = 0xe9e6dc, LATTICE = 0x9cb0a4, G2 = 3.7, H2 = 3.35, TOP2 = G2 + 3 * H2;
const three = (f) => up(3, (k) => f(G2 + k * H2, k));
const tags = (seed, cols, back) => (g, w, h) => { ground(g, w, h, back), (g.lineCap = 'round'); const r = dice(seed); for (let k = 0; k < 9; k++) { let x = w * (0.05 + 0.65 * r()), y = h * (0.15 + 0.7 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = k < 2 ? 5 : 2.2), g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 4; j++) g.bezierCurveTo(x + 16 * r(), y - 22 * r(), x + 4, y + 24 * r(), (x += 5 + 12 * r()), (y += 10 * (r() - 0.5))); g.stroke(); } };
const garden = {
  name: 'alexandras-panormou garden', at: AT, seed: 9395, levels: 6, gf: G2, fh: H2, back: 2, first: 9, paint: CREAM,
  ring: [[22.8, -36.6, 0], [37.9, -32.9, 0], [33.75, -15.75, 1], [18.7, -19.3, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[15.46, 'blind']], 3: [[17.78, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, CREAM], ['W', 0, null, -0.8, G2, 0, 0xd3cec0]],
  panes: [['W', 8.8, 10.8, 0.7, 2.1, 0.05, BIG, SMALL], ['W', 12.9, 14.4, 0, 2.4, 0.05, DOOR]],
  boxes: [
    ...three((y, k) => [slab('S', 4.2, 14.2, y, 1.2, 0.55, CREAM), slab('S', -1.2, 1, y, 1.2, 0.55, CREAM), slab('W', 11.5, 17.8, y, 1.2, 0.55, CREAM), slab('W', 0.1, 3.4, y, 1.1, 0.4, CREAM), ['S', 1.7, 3.6, y + 0.8, y + 0.88, 0, 0.1, 0xefece3], ...[5.5, 8.7].map((u) => ['W', u - 0.95, u + 0.95, y + 0.8, y + 0.88, 0, 0.1, 0xefece3]), ...(k ? [['S', 7.4, 8.25, y + 2.3, y + 2.85, 0, 0.34, 0xe3e2dc], ['W', 10.3, 11.1, y + 1.7, y + 2.3, 0, 0.34, 0xe3e2dc]] : [])]),
    ['S', 5, 11, 0.4, 0.45, -0.02, 0.02, CREAM],
    // the wall of the garden
    ['S', -1.6, 14.6, -0.6, 0.55, 2.4, 2.6, 0xdedbd0], ['S', 11.6, 14.6, 0.55, 1.5, 2.42, 2.58, 0xe9e7df], ['S', -1.6, -1.45, -0.6, 0.55, 0, 2.6, 0xdedbd0],
  ],
  rails: [...three((y) => [['S', 4.25, 14.15, y + 0.42, 0.62, 1.15, 'ornate', LATTICE], ['S', -1.15, 1, y + 0.42, 0.62, 1.15, 'ornate', LATTICE], ['W', 11.5, 18.93, y + 0.42, 0.62, 1.15, 'ornate', LATTICE], ['W', 0.15, 3.35, y + 0.28, 0.7, 1.05, 'ornate', LATTICE]]), ['S', -1.2, 15.4, TOP2 + 0.6, 0.7, 1.2, 'ornate', LATTICE], ['W', 0, 18.9, TOP2 + 0.6, 0.7, 1.2, 'ornate', LATTICE], ['S', -1.5, 11.6, 0.55, 0.95, 2.5, 'bars', 0x9fc4ae]],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: CREAM, profile: [[0, TOP2 - 0.12], [1.3, TOP2], [1.3, TOP2 + 0.6], [1.15, TOP2 + 0.6], [0, TOP2 + 0.62]] }],
  cloths: [['S', 4.4, 9.2, G2 + 2 * H2 - 0.12, 1.2, 1.1, 0x246a4c], ['S', 9.3, 14.1, G2 + 2 * H2 - 0.12, 1.2, 1.1, 0x246a4c], ['W', 11.7, 17.7, G2 + H2 - 0.12, 1.2, 0.35, 0x2a7a63], ['S', -1, 0.95, G2 + H2 - 0.12, 1.2, 1, 0x246a4c], ['S', 1.8, 3.5, G2 + H2 + 2.35, 0.7, 0.8, 0xa67560], ['S', -0.6, 5.5, TOP2 + 2.75, 0.6, 0.3, 0x3a4a44], ['W', 0.6, 16, TOP2 + 2.75, 0.6, 0.3, 0x3c6a60]],
  boards: [...three((y, k) => [...[6.1, 9.6, 13].map((u) => ['S', u]), ['W', 2.3], ['W', 12.8], ['W', 16.4]].map(([f, u], n) => [f, u - 0.68, u + 0.68, y + 0.4, y + 2.45, 0.04, (n < 3 ? k === 0 : k === 1) ? 'door' : 'shut', (n + k) % 4 ? 0 : 0.5])), ...three((y, k) => [['S', 2.65], ['W', 5.5], ['W', 8.7]].map(([f, u], n) => [f, u - 0.85, u + 0.85, y + 0.9, y + 2.4, 0.04, n && k === 1 ? 'win' : 'roll', (n + k) % 4 ? 0 : 0.5])), ['S', 0.02, 0.9, G2 + 2 * H2 + 0.45, G2 + 2 * H2 + 2.3, 0.04, 'win'], ['S', 0.02, 0.9, G2 + H2 + 0.45, G2 + H2 + 2.3, 0.04, 'win', 0.4], ['S', 0.02, 0.9, G2 + 0.45, G2 + 2.3, 0.04, 'roll'],
    ['S', 2, 3.4, 1.2, 2.7, 0.05, 'salon', 0.1], ['S', 9, 10.3, 1.2, 2.8, 0.05, 'dark'], ['S', 12.4, 13.7, 1.2, 2.8, 0.05, 'dark'], ['S', 0.05, 1.1, 1.2, 2.7, 0.05, 'salon', 0.1], ['W', 16.4, 17.7, 1, 2.5, 0.05, 'lady', 0.1], ['W', 5.9, 7.6, 0.7, 2.1, 0.05, 'posters'], ['W', 8.7, 10.9, 2.15, 2.6, 0.06, 'hair', 0.2], ['W', 2.6, 5.6, 0.1, 2.2, 0.03, 'fup'], ['W', 14.5, 16.3, 0.6, 2.3, 0.03, 'more'], ['W', 11, 12.8, 0.6, 2.3, 0.03, 'blue'], ['W', 14.7, 15.6, 2.5, 3.1, 0.06, 'street']],
  pictures: { door: [80, 120, sash('#efece3', 0.1)], shut: [80, 120, sash('#efece3', 0.88)], win: [92, 84, sash('#efece3', 0, 2)], roll: [92, 84, sash('#efece3', 0.86)], dark: [80, 96, sash('#efece3', 0.95, 1, '#3a3435')], salon: plate(130, 130, '#7a5148', [['ΚΟΜΜΩΤΗΡΙΟ', 0.5, 'plain', 17, '#e6d7c4']]), hair: plate(220, 44, '#5a4640', [['ΚΟΜΜΩΤΗΡΙΟ', 0.54, 'plain', 27, '#d9cfc2']]),
    lady: [104, 120, (g, w, h) => { ground(g, w, h, '#b98f6a'), (g.fillStyle = '#d9b89c'), g.fillRect(7, 7, w - 14, h - 14), (g.fillStyle = '#6a3f2c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.52, w * 0.26, h * 0.34, 0, 0, 7), g.fill(), (g.fillStyle = '#e6c4aa'), g.beginPath(), g.ellipse(w * 0.5, h * 0.44, w * 0.13, h * 0.17, 0, 0, 7), g.fill(); }], posters: [120, 98, (g, w, h) => { ground(g, w, h, '#cfc2b4'); const r = dice(4); for (let k = 0; k < 16; k++) (g.fillStyle = ['#d8786a', '#e9ddd0', '#b9b0a8', '#c04c44'][k % 4]), g.fillRect(w * 0.9 * r(), h * 0.85 * r(), 24, 17); }],
    fup: [190, 132, tags(8, ['#3b3a44', '#5a5964'], '#d3cec0')], more: [116, 110, tags(23, ['#33333c'], '#d3cec0')], blue: [116, 110, tags(41, ['#3f8fc0', '#3b3a44'], '#d3cec0')], street: plate(80, 52, '#2a55a0', [['ΟΔΟΣ', 0.25, 'plain', 11, '#fff'], ['ΠΑΝΟΡΜΟΥ', 0.6, 'plain', 14, '#fff']]) },
  hedges: [['S', 0, 11.4, 1.9, 1.3], ['S', 4.6, 7.2, 1.2, 2.1], ['S', 4.4, 14, 1, 4.6]].slice(0, 2),
  glows: [['W', 9.8, 1.2, 2.3, 1.8, 1.6, 1.2], ['S', 3, 1.2, 2.4, 1.4, 1.2, 1]],
};

/* The narrow flats over the pizza shop */
const ROSE = 0xdac7ba, SMOKE = 0x5d6063, G3 = 4.2, H3 = 3.28;
const pizzaFloors = (f) => up(6, (k) => f(G3 + k * H3, k));
const pizza = {
  name: 'alexandras-panormou pizza', at: AT, seed: 9406, levels: 7, gf: G3, fh: H3, back: 1, first: 9, paint: ROSE,
  ring: [[45.1, -11.5, 1], [33.4, -14.3, 0], [37.9, -32.9, 0], [41.7, -32, 2], [41.1, -29.4, 2], [44.9, -28.5, 2], [45.5, -31.4, 2], [49.6, -30.4, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[1.1, 'blind'], [11, 'blind', { tint: 0xc9c2b8 }], [12.03, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x37353a]],
  panes: [['S', 0.5, 5.8, 0.1, 2.4, 0.05, BIG, CAFE, 2], ['S', 6.4, 9.8, 0.1, 2.4, 0.05, BIG, CAFE, 2], ['S', 10.2, 11.6, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ...pizzaFloors((y) => [slab('S', 1.1, 11, y, 1.3, 0.42, 0xe6e3db), ['S', 1.12, 10.98, y + 0.36, y + 1, 1.2, 1.25, SMOKE], ['S', 1.1, 11, y + 1.03, y + 1.08, 1.18, 1.27, 0xb9bcbd]]), ...[1, 2, 3, 4].map((k) => ['S', 0, 1.1, G3 + k * H3, G3 + k * H3 + 0.12, 0, 0.03, 0xe9dccf]),
    ...[[3, 1], [6.4, 4], [3.2, 4], [8.6, 4], [4.4, 3], [8.6, 2]].map(([u, k]) => ['S', u, u + 0.85, G3 + k * H3 + 2, G3 + k * H3 + 2.6, 0, 0.34, 0xdad9d3]), ['S', 0, 12.03, 3.85, 4.1, 0, 0.12, 0xcfc8bd], ['S', 2.3, 6.7, 2.62, 3.75, 0, 0.25, 0xb01e22],
  ],
  cloths: [['S', 0.4, 6.4, 2.6, 2, 0.6, 0x6f6e70], ['S', 6.6, 11.8, 2.6, 2, 0.6, 0x6f6e70], ['S', 6.2, 10.9, G3 + 3 * H3 - 0.12, 1.2, 0.45, 0xc4bcae], ['S', 1.2, 10.9, G3 + 5 * H3 - 0.12, 1.2, 0.22, 0x8d8a83], ['S', 1.2, 10.9, G3 + 4 * H3 - 0.12, 1.2, 0.2, 0x8d8a83]],
  rails: [['S', 0.4, 11.6, G3 + 6 * H3 + 0.02, 0.9, -1.6, 'bars', 0xd6d6d1]],
  boards: [...pizzaFloors((y, k) => (k > 4 ? [] : [2.9, 6.1, 9.3].map((u, n) => ['S', u - 1, u + 1, y + 0.3, y + 2.4, 0.04, (n + k) % 3 === 0 ? 'open' : 'pale', (n + 2 * k) % 5 ? 0 : 0.5]))), ['S', 2.32, 6.68, 2.65, 3.72, 0.27, 'roma', 0.6]],
  pictures: { open: [110, 112, sash('#e6e3db', 0.3, 3, '#9b8f84')], pale: [110, 112, sash('#d9d6cd', 0.9, 1, '#b9b4aa')], roma: [420, 104, (g, w, h) => { ground(g, w, h, '#b9191e'), says(g, 'Roma', w * 0.24, h * 0.52, w * 0.36, 'slab', 62, '#f3ece4'), says(g, 'Pizza', w * 0.77, h * 0.52, w * 0.36, 'slab', 62, '#f3ece4'), (g.fillStyle = '#26406f'), g.beginPath(), g.arc(w * 0.5, h * 0.5, 34, 0, 7), g.fill(), (g.strokeStyle = '#f3ece4'), (g.lineWidth = 4), g.stroke(), says(g, 'RP', w * 0.5, h * 0.53, 50, 'slab', 32, '#f3ece4'); }] },
  hedges: [['S', 7.6, 11.6, 2.6, 0.9]],
  glows: [['S', 3, 1.5, 3.2, 2.8, 1.8, 1], ['S', 8.4, 1.5, 3.2, 2.4, 1.7, 1.1]],
};

/* BCA College, all of glass behind a grid of blue steel */
const STEEL = 0x36476c, G4 = 3.8, H4 = 3.35, BAYS = [0.35, 3.98, 7.61, 11.24, 14.87, 18.5, 22.1];
const reflection = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); ['#6d83a5', '#4a628a', '#2c3e66'].forEach((c, k) => f.addColorStop(k / 2, c)), (g.fillStyle = f), g.fillRect(0, 0, w, h);
};
const arrow = (g, x, y, r) => { (g.fillStyle = '#f4f3ee'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#23242a'), (g.lineWidth = r * 0.16), g.beginPath(), g.moveTo(x, y + r * 0.5), g.lineTo(x, y - r * 0.45), g.moveTo(x - r * 0.35, y - r * 0.05), g.lineTo(x, y - r * 0.48), g.lineTo(x + r * 0.35, y - r * 0.05), g.stroke(); };
const banner = (last, high) => (g, w, h) => { ground(g, w, h, '#f2d92c'); const y = high ? 0.42 : 0.38; says(g, '50', w / 2, h * y, w * 0.84, 'round', w * 0.52, '#23242a'), says(g, 'YEARS', w / 2, h * (y + 0.18), w * 0.7, 'round', w * 0.17, '#23242a'), says(g, last, w / 2, h * (y + 0.28), w * 0.84, 'round', w * 0.17, '#23242a'), arrow(g, w / 2, h * (high ? 0.14 : 0.86), w * 0.15); };
const shield = (g, w, h) => {
  ground(g, w, h, '#a3a7ab'), (g.fillStyle = 'rgba(80,84,90,.25)'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2);
  const x = w / 2, path = (s) => { g.beginPath(), g.moveTo(x, h * 0.42 - 0.36 * h * s), g.lineTo(x + 0.3 * w * s, h * 0.42 - 0.24 * h * s), g.lineTo(x + 0.3 * w * s, h * 0.42 + 0.16 * h * s), g.lineTo(x, h * 0.42 + 0.36 * h * s), g.lineTo(x - 0.3 * w * s, h * 0.42 + 0.16 * h * s), g.lineTo(x - 0.3 * w * s, h * 0.42 - 0.24 * h * s), g.closePath(), g.fill(); };
  (g.fillStyle = '#25262b'), path(1), (g.fillStyle = '#eceae6'), path(0.88), (g.fillStyle = '#e39a4c'), g.fillRect(x - w * 0.16, h * 0.23, w * 0.15, h * 0.16), (g.fillStyle = '#25262b'), g.fillRect(x + w * 0.01, h * 0.23, w * 0.15, h * 0.16), says(g, 'BCA', x, h * 0.51, w * 0.44, 'plain', h * 0.17, '#25262b'), says(g, 'COLLEGE', x, h * 0.88, w * 0.66, 'plain', h * 0.13, '#4c4f55');
};
const college = {
  name: 'alexandras-panormou college', at: AT, seed: 9403, levels: 8, gf: G4, fh: H4, back: 0, first: 9, paint: 0x26345a,
  ring: [[71.9, -27.8, 0], [67, -6.4, 1], [45.1, -11.5, 0], [50.1, -32.8, 2], [56, -35.6, 2], [57.8, -30.5, 2]],
  frames: { S: { wall: 1 } },
  storeys: { 1: [[22.49, 'blind']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0x2a3860]],
  panes: [['S', 0.5, 5.4, 0.2, 3.5, 0.05, BIG, OFFICE, 3], ['S', 9.4, 22, 0.2, 3.5, 0.05, BIG, CAFE, 7], ['S', 6.4, 8.2, 1, 3.4, 0.05, DOOR], ...up(7, (k) => [['S', 0.35, 22.1, G4 + k * H4 + 0.06, G4 + (k + 1) * H4 - 0.04, 0.05, BIG, OFFICE, 12, k + 1]])],
  boxes: [
    ...up(7, (k) => [1.15, 2.2].map((y) => ['S', 0.35, 22.1, G4 + k * H4 + y, G4 + k * H4 + y + 0.06, 0.4, 0.46, STEEL])), ...BAYS.slice(0, 6).flatMap((u) => [1.21, 2.42].map((d) => ['S', u + d - 0.03, u + d + 0.03, G4, G4 + 7 * H4, 0.34, 0.4, STEEL])), ...BAYS.map((u) => ['S', u - 0.09, u + 0.09, -0.4, 29.4, 0.7, 0.88, STEEL]), ...up(8, (k) => [['S', 0.3, 22.2, G4 + k * H4 - 0.1, G4 + k * H4 + 0.1, 0.62, 0.8, STEEL], ['S', 0.3, 22.2, G4 + k * H4 - 0.02, G4 + k * H4 + 0.04, 0.05, 0.62, 0x2b3a5e]]), ['S', 0.3, 22.2, 29.3, 29.45, 0.68, 0.9, STEEL], ...BAYS.map((u) => ['S', u - 0.05, u + 0.05, 29.32, 29.42, -4, 0.7, STEEL]),
    ['S', 0, 0.28, -0.6, 28.6, 0, 1.1, 0x4c5b7a], ['S', 22.22, 22.49, -0.6, 28.6, 0, 1.1, 0x4c5b7a], ['S', 9.65, 13.45, 10.4, 14, 0.9, 1.05, 0x8d9297],
    ...[0, 1, 2, 3, 4].map((k) => ['S', 5.4, 9, k ? 0.2 * k : -0.6, 0.2 * (k + 1), 0.1, 3.4 - 0.45 * k, k % 2 ? 0xc9c7c0 : 0xd6d4cd]), ['S', 5.1, 5.4, -0.6, 1.5, 0.9, 3.5, 0xc4c2bb], ['S', 9, 9.3, -0.6, 1.5, 0.9, 3.5, 0xc4c2bb],
    ...up(6, (k) => [['S', 10.4 + 1.9 * k, 10.95 + 1.9 * k, 0.42, 0.5, 1.5, 2.05, [0xe2932c, 0xe6cf3a][k % 2]], ['S', 10.4 + 1.9 * k, 10.95 + 1.9 * k, 0.5, 0.95, 1.5, 1.56, [0xe2932c, 0xe6cf3a][k % 2]], ['S', 10.64 + 1.9 * k, 10.72 + 1.9 * k, 0, 0.42, 1.74, 1.82, 0x8d9094]]),
  ],
  rails: [['S', 9.4, 22.2, 0, 1.1, 2.9, 'bars', 0xb9c7c0]],
  boards: [...[[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1]].map(([k, b]) => ['S', BAYS[b] + 0.08, BAYS[b + 1] - 0.08, G4 + k * H4 + 0.06, G4 + (k + 1) * H4 - 0.04, 0.09, 'sky', 0.03]),
    ['S', 4.2, 8.1, 7, 14, 0.95, 'history', 0.12], ['S', 15.2, 19.2, 7.2, 14.2, 0.95, 'next', 0.12], ['S', 9.65, 13.45, 10.4, 14, 1.08, 'shield', 0.2]],
  pictures: { sky: [60, 56, reflection], history: [176, 316, banner('HISTORY', false)], next: [176, 316, banner('NEXT', true)], shield: [210, 200, shield] },
  hedges: [['S', 1, 4.6, 2.4, 1.5]],
  glows: [['S', 14, 1.8, 4, 1.8, 1.9, 2], ['S', 4, 1.6, 3, 1.6, 1.7, 1.9]],
};

/* ΑΤΤΙΚΑ ΑΡΤΟΠΟΙΕΙΑ and Coffee Island, between Αλεξάνδρας and Σούτσου */
const LIME = 0xe4e2db, YOLK = 0xefe3bf, INK = 0x1c1a1b, G5 = 4.65, H5 = 3.4, BLUE = 0x2456a0;
const again = (f) => up(5, (k) => f(G5 + k * H5, k));
function curl(g, x, y, r) { (g.strokeStyle = '#d8353a'), (g.lineWidth = r * 0.24), g.lineCap = 'round', g.beginPath(); for (let t = 0; t < 9; t += 0.3) g[t ? 'lineTo' : 'moveTo'](x - r * 0.25 + Math.cos(t) * r * 0.09 * t, y + Math.sin(t) * r * 0.09 * t); g.stroke(); for (const d of [-0.55, 0, 0.55]) g.beginPath(), g.ellipse(x + r * 0.95, y + d * r, r * 0.3, r * 0.13, -0.3, 0, 7), (g.fillStyle = '#d8353a'), g.fill(); }
const attika = (g, w, h) => { ground(g, w, h, '#2a2324'), (g.fillStyle = '#6a5a55'), g.fillRect(0, 0, w, h * 0.52), says(g, 'ΑΤΤΙΚΑ', w / 2, h * 0.28, w * 0.9, 'didot', h * 0.44, '#c33a35'), curl(g, w * 0.15, h * 0.76, h * 0.17), says(g, 'ΑΡΤΟΠΟΙΕΙΑ', w * 0.63, h * 0.77, w * 0.66, 'plain', h * 0.24, '#e9e4dc'); };
const tiles = (g, w, h) => { ground(g, w, h, '#e6ddd6'); const s = w / 2; for (let y = 0; y < h; y += s) for (let k = 0; k < 2; k++) { const x = k * s + s / 2, m = y + s / 2; (g.fillStyle = '#a8433f'), g.beginPath(), g.arc(x, m, s * 0.4, 0, 7), g.fill(), (g.fillStyle = '#e6ddd6'); for (let a = 0; a < 6.2; a += Math.PI / 3) g.beginPath(), g.arc(x + Math.cos(a) * s * 0.23, m + Math.sin(a) * s * 0.23, s * 0.09, 0, 7), g.fill(); (g.fillStyle = '#25252b'), g.beginPath(), g.arc(x + s / 2, m + s / 2, s * 0.15, 0, 7), g.fill(), g.beginPath(), g.arc(x - s / 2, m + s / 2, s * 0.15, 0, 7), g.fill(); } };
const flower = (g, x, y, r) => { (g.fillStyle = '#eba32f'); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.3; g.beginPath(), g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.2, a, 0, 7), g.fill(); } (g.fillStyle = '#1f1d1e'), g.beginPath(), g.arc(x, y, r * 0.14, 0, 7), g.fill(); };
const island = (g, w, h) => { ground(g, w, h, '#242223'), flower(g, w * 0.16, h * 0.36, h * 0.27), says(g, 'COFFEE', w * 0.56, h * 0.36, w * 0.44, 'plain', h * 0.25, '#f1efea'), says(g, 'ISLAND', w * 0.56, h * 0.62, w * 0.44, 'plain', h * 0.25, '#f1efea'), flower(g, w * 0.94, h * 0.66, h * 0.13); };
const travel = (g, w, h) => {
  ground(g, w, h, '#cfcdd6'), (g.fillStyle = '#d5412f'), g.fillRect(0, h * 0.8, w, h * 0.2), says(g, 'ΤΑΞΙΔΙΑ - ΤΟΥΡΙΣΜΟΣ', w / 2, h * 0.9, w * 0.92, 'plain', h * 0.14, '#fff'), says(g, 'ΞΥΛΟΥΡΗΣ', w * 0.62, h * 0.23, w * 0.7, 'plain', h * 0.32, '#43307e'), says(g, 'TRAVEL', w * 0.62, h * 0.58, w * 0.66, 'plain', h * 0.32, '#43307e');
  (g.fillStyle = '#d5412f'), g.beginPath(), g.arc(w * 0.14, h * 0.42, h * 0.2, 0, 7), g.fill(), (g.strokeStyle = '#f0ece8'), (g.lineWidth = 2.5); for (const d of [0.35, 0.7]) g.beginPath(), g.ellipse(w * 0.14, h * 0.42, h * 0.2 * d, h * 0.2, 0, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.14 - h * 0.19, h * (0.28 + d * 0.27)), g.lineTo(w * 0.14 + h * 0.19, h * (0.28 + d * 0.27)), g.stroke();
};
const TILED = [[0.3, 0.66], [3.3, 3.62], [6.1, 6.5], [8.6, 9], [11.75, 12.2], [14.95, 15.3]];
const bakery = {
  name: 'alexandras-panormou bakery', at: AT, seed: 23195, levels: 6, gf: G5, fh: H5, back: 0, first: 9, paint: LIME,
  ring: [[11.9, 39, 2], [8.8, 38.2, 2], [6.4, 47.1, 2], [9.3, 47.9, 2], [6.8, 57.2, 0], [-6.6, 53.7, 1], [2, 21.7, 1], [15.6, 25.3, 0]],
  frames: { W: { wall: 5 }, N: { wall: 6 } },
  storeys: { 5: [[6, 'blind'], [26.6, 'blind', { tint: YOLK }], [29.7, 'blind'], [33.14, 'blind', { tint: YOLK }]], 6: [[4, 'blind', { tint: YOLK }], [6.9, 'blind'], [13.9, 'blind', { tint: YOLK }], [14.07, 'blind']] },
  plain: [['W', 0, 15.3, -0.8, G5, 0, INK], ['W', 15.3, null, -0.8, G5, 0, 0xb9b5ab], ['N', 0, null, -0.8, G5, 0, INK]],
  panes: [...[[0.85, 3.2], [3.75, 6], [6.65, 8.5], [9.15, 11.6], [12.35, 14.85]].map(([a, z]) => ['W', a, z, 0.55, 3.6, 0.05, BIG, BAKERY]), ['W', 16, 17.9, 0, 2.05, 0.05, BIG, OFFICE], ['W', 19.3, 22.2, 0.65, 3.4, 0.05, DOOR], ['W', 23.6, 29.6, -0.3, 1.5, 0.05, BIG, CLOTHES, 3], ['N', 0.4, 4, 0.1, 2.7, 0.05, BIG, CAFE, 2], ['N', 5.1, 7.7, 0.1, 3.5, 0.05, BIG, BAKERY], ['N', 8.3, 10.2, 0, 3.4, 0.05, BIG, BAKERY], ['N', 10.8, 13.5, 0.1, 3.5, 0.05, BIG, BAKERY]],
  boxes: [
    ...again((y) => [slab('W', 6, 26.6, y, 1.25, 0.3, LIME), slab('W', 29.7, 33.1, y, 1.1, 0.3, LIME), slab('N', 0.05, 4, y, 1.1, 0.3, LIME), slab('N', 6.9, 13.9, y, 1.25, 0.3, LIME), ['W', 16.1, 16.2, y + 0.2, y + 2, 0, 1.1, 0xb4b9b6], ...[4.65, 27.85].map((u) => ['W', u - 1, u + 1, y + 0.84, y + 0.93, 0, 0.1, 0xf0eee7]), ['N', 5, 6.6, y + 0.84, y + 0.93, 0, 0.1, 0xf0eee7]]),
    ...[[9.4, 2], [13, 2], [16.4, 0], [20, 1], [23, 1], [19.6, 3]].map(([u, k]) => ['W', u, u + 0.85, G5 + k * H5 + 2.1, G5 + k * H5 + 2.7, 0, 0.34, 0xdedcd6]), ['N', 1, 1.85, G5 + 2.2, G5 + 2.8, 0, 0.34, 0xdedcd6], ['N', 2.3, 3.15, G5 + 2.2, G5 + 2.8, 0, 0.34, 0xdedcd6],
    ['W', 0.3, 15.3, -0.6, 0.12, 0, 0.7, 0x57504d], ['N', 0.1, 4.25, 2.95, 4.5, 0, 0.3, 0x242223], ['W', 15.4, 18.7, 2.15, 3.75, 0, 0.18, 0xcfcdd6], ['W', 15.4, 15.95, -0.6, 2.15, 0, 0.1, 0x3b62ae], ['W', 17.95, 18.6, -0.6, 2.15, 0, 0.1, 0xd9d8d2],
    ...[0, 1, 2, 3].map((k) => ['W', 19, 22.6, k ? 0.16 * k : -0.6, 0.16 * (k + 1), 0, 2 - 0.4 * k, k % 2 ? 0xd2cec3 : 0xddd9ce]), ['W', 18.9, 22.8, 3.5, 3.75, 0, 0.8, 0xcac6bb], ['W', 23.2, 30, 1.6, 1.85, 0, 0.7, 0x4a4a4c], ['W', 26.8, 29.8, 1.85, 2.3, 0, 0.12, 0x3a3a3d],
    // the terrace of tables on the avenue
    ...[4.6, 7.6, 10.8, 13.9].map((u) => ['N', u, u + 0.12, 0, 1.25, 2.7, 2.82, 0x2a2523]), ['N', 4.6, 14, 0.5, 0.56, 2.72, 2.8, 0x2a2523], ['N', 4.6, 14, 1, 1.05, 2.72, 2.8, 0x2a2523], ...[[0.75, 3.3], [3.62, 6.1], [6.5, 8.6], [9, 11.75], [12.2, 14.95]].flatMap(([a, z]) => [['W', a, z, 0.12, 0.62, 0.02, 0.14, INK], ['W', a, z, 2.55, 2.68, 0.06, 0.14, INK], ['W', (a + z) / 2 - 0.07, (a + z) / 2 + 0.07, 0.62, 2.55, 0.06, 0.14, INK]]), ...[[4.95, 7.85], [8.2, 10.35], [10.7, 13.65]].flatMap(([a, z]) => [['N', a, z, 2.55, 2.68, 0.06, 0.14, INK], ['N', (a + z) / 2 - 0.07, (a + z) / 2 + 0.07, 0.1, 2.55, 0.06, 0.14, INK]]), ...[5.4, 8.6, 11.8].flatMap((u) => [['N', u, u + 1.1, 0.72, 0.77, 1.3, 2, 0xc08a4c], ['N', u + 0.5, u + 0.6, 0, 0.72, 1.6, 1.7, 0x2a2523]]),
  ],
  rails: again((y) => [['W', 6, 26.6, y + 0.2, 0.85, 1.2, 'bars', 0x6d6f6d], ['W', 29.7, 33.1, y + 0.2, 0.85, 1.05, 'bars', 0x6d6f6d], ['N', 0.05, 4, y + 0.2, 0.85, 1.05, 'bars', 0x6d6f6d], ['N', 6.9, 13.9, y + 0.2, 0.85, 1.2, 'bars', 0x6d6f6d]]).concat([['W', 6, 26.6, G5 + 5 * H5 + 0.35, 0.85, 1.35, 'bars', 0xa9aaa6], ['W', 0, 6, G5 + 5 * H5 + 0.1, 0.85, -0.1, 'bars', 0xa9aaa6], ['N', 6.9, 13.9, G5 + 5 * H5 + 0.35, 0.85, 1.35, 'bars', 0xa9aaa6]]),
  cloths: [['W', 6.4, 9.6, G5 + 2 * H5 - 0.12, 1.2, 1.4, BLUE], ['W', 9.8, 16, G5 + 2 * H5 - 0.12, 1.1, 0.25, BLUE], ['W', 16.3, 21.4, G5 + 3 * H5 - 0.12, 1.25, 0.6, BLUE], ['W', 21.5, 26.5, G5 + 3 * H5 - 0.12, 1.25, 0.6, BLUE], ['W', 6.1, 9.4, G5 + 4 * H5 - 0.12, 1.25, 1.35, BLUE], ['W', 9.6, 16, G5 + 4 * H5 - 0.12, 1.2, 0.5, BLUE], ['W', 6.4, 12.8, G5 + 5 * H5 - 0.12, 1.2, 0.35, BLUE], ['W', 19.6, 26.4, G5 + 5 * H5 - 0.12, 1.2, 0.35, BLUE], ['W', 3.2, 6, G5 + 3 * H5 + 2.75, 0.7, 0.5, BLUE], ['W', 3.3, 6, G5 + 2 * H5 + 2.75, 0.5, 0.35, BLUE], ['W', 30.4, 33, G5 + 2 * H5 - 0.12, 1.2, 1.5, BLUE],
    ['N', 0.1, 4.2, 2.95, 1.7, 0.6, 0x232224], ['W', 15.6, 18.5, 4.3, 0.6, 0.3, 0x5f84ae]],
  sweeps: [{ path: [['N', 4.3], ['N'], ['W', 15.3]], col: 0x201d1e, profile: [[0, 4.42], [1.4, 4.42], [1.4, 4.54], [0, 4.6]] }, { path: [['W', 6], ['W', 26.6]], col: LIME, profile: [[0, 21.4], [1.4, 21.5], [1.4, 22], [0, 22.02]] }, { path: [['N', 6.9], ['N', 13.9]], col: LIME, profile: [[0, 21.4], [1.4, 21.5], [1.4, 22], [0, 22.02]] }],
  boards: [...again((y, k) => [...[7.5, 11.1, 14.5, 17.8, 21.1, 24.5, 31.5].map((u) => ['W', u]), ['N', 2.9], ['N', 9.2], ['N', 12.2]].map(([f, u], n) => [f, u - 0.72, u + 0.72, y + 0.2, y + 2.45, 0.04, (n + k) % 3 === 0 ? 'shut' : 'door', (n + 2 * k) % 5 ? 0 : 0.5])), ...again((y, k) => [['W', 4.65, 0.95], ['W', 27.85, 0.85], ['N', 5.8, 0.75]].map(([f, u, b], n) => [f, u - b, u + b, y + 0.93, y + 2.45, 0.04, n || k > 1 ? 'win' : 'roll', (n + k) % 4 ? 0 : 0.5])),
    ...TILED.map(([a, z]) => ['W', a, z, 0.12, 3.75, 0.08, 'tiles']), ...[[4.55, 4.9], [7.85, 8.2], [10.35, 10.7], [13.65, 14.03]].map(([a, z]) => ['N', a, z, 0, 3.6, 0.08, 'tiles']),
    ['W', 1.2, 2.75, 3.75, 4.38, 0.1, 'attika', 0.5], ['W', 13, 14.5, 3.75, 4.38, 0.1, 'attika', 0.5], ['W', 7.1, 8.2, 3.72, 4.38, 0.08, 'curl', 0.8], ['N', 8.4, 10, 3.65, 4.35, 0.1, 'attika', 0.5], ['N', 5.8, 6.9, 3.65, 4.35, 0.08, 'curl', 0.8], ['N', 11.8, 12.9, 3.65, 4.35, 0.08, 'curl', 0.8],
    ['N', 0.12, 4.23, 2.98, 4.48, 0.32, 'island', 0.5], ['W', 15.42, 18.68, 2.17, 3.73, 0.2, 'travel', 0.35], ['W', 23.4, 24.8, 2.3, 3.8, 0.05, 'roll'], ['N', 5.4, 7, 0.62, 0.9, 2.84, 'word'], ['N', 11.6, 13.2, 0.62, 0.9, 2.84, 'word'], ['N', 7.4, 9, G5 + 2 * H5 + 0.3, G5 + 2 * H5 + 0.95, 1.28, 'teeth'], ['W', 7.6, 9.4, G5 + 2 * H5 + 0.3, G5 + 2 * H5 + 0.95, 1.28, 'teeth']],
  pictures: { door: [84, 130, sash('#e9e6dd', 0.08)], shut: [84, 130, sash('#e9e6dd', 0.9, 1, '#6a4a40')], win: [96, 80, sash('#e9e6dd', 0.1, 2)], roll: [96, 80, sash('#cfcbc0', 0.9, 1, '#6f6660')], tiles: [36, 370, tiles], attika: [190, 78, attika], curl: [100, 62, (g, w, h) => { ground(g, w, h, '#1c1a1b'), curl(g, w * 0.4, h * 0.5, h * 0.42); }], island: [390, 142, island], travel: [330, 158, travel],
    word: plate(280, 48, '#4b4846', [['bakery     coffee', 0.52, 'slab', 30, '#d9d5cd']]), teeth: plate(150, 60, '#e6e8ec', [['ΟΡΘΟΔΟΝΤΙΚΟΣ', 0.5, 'plain', 18, '#2b4b8c']]) },
  hedges: [['N', 4.7, 6.2, 3.2, 1.5], ['N', 9.4, 10.8, 3.2, 1.5], ['N', 13, 14, 3.2, 1.5]],
  glows: [['N', 7, 1.6, 3.2, 3, 1.9, 1], ['N', 12, 1.6, 3.2, 3, 1.9, 1], ['N', 2, 1.4, 2.8, 2.8, 2, 1.1], ['W', 4.5, 1.5, 3.2, 3, 1.9, 1], ['W', 11, 1.5, 3.2, 3, 1.9, 1], ['W', 17, 1.2, 2.4, 1.8, 1.9, 2.1]],
};

/* The flats with the painted blind wall, and the restaurant ΑΓΟΡΑ */
const BUTTER = 0xe0dac8, G6 = 4.2, H6 = 3.25;
const BARE = '#c6bfae', beast = (g, w, h) => { ground(g, w, h, '#25262c'); const r = dice(12); for (let k = 0; k < 60; k++) (g.strokeStyle = ['#6f7480', '#a9adb6', '#454955'][k % 3]), (g.lineWidth = 1.5 + 2 * r()), g.beginPath(), g.arc(w * (0.5 + 0.7 * (r() - 0.5)), h * (0.45 + 0.7 * (r() - 0.5)), 4 + 16 * r(), 6 * r(), 3 + 6 * r()), g.stroke(); (g.fillStyle = '#d3d6dc'); for (const x of [0.36, 0.64]) g.beginPath(), g.arc(w * x, h * 0.42, 6, 0, 7), g.fill(); };
/** One picture for the whole wall between its pipes: at night a picture is a little lighter than plaster, and small ones would show as cards. */
const wallOf = (wide, high, parts) => (g, w, h) => { ground(g, w, h, BARE); for (const [a, z, y0, y1, draw] of parts) { const W = ((z - a) * w) / wide, T = ((y1 - y0) * h) / high; g.save(), g.translate((a * w) / wide, h - (y1 * h) / high), g.beginPath(), g.rect(0, 0, W, T), g.clip(), draw(g, W, T), g.restore(); } };
const agora = {
  name: 'alexandras-panormou agora', at: AT, seed: 32481, levels: 6, gf: G6, fh: H6, back: 1, first: 1, paint: BUTTER, slab: [0.35, 0xe9e2cc],
  ring: [[-27, 34.9, 1], [-47, 64, 2], [-75.6, 40, 2], [-64.5, 28.8, 2], [-52.2, 40, 2], [-42.8, 27.9, 1], [-34.7, 29.1, 1]],
  frames: { E: { wall: 0 }, N2: { wall: 5 }, N: { wall: 6 } },
  storeys: { 0: [[0.6, 'blind'], [11, 'flats', { deep: 1.6 }], [12.6, 'blind'], [22.4, 'flats', { deep: 1.6 }], [24.2, 'blind'], [33.9, 'flats', { deep: 1.6 }], [35.31, 'blind']], 5: [[8.19, 'blind']], 6: [[9.64, 'blind']] },
  plain: [['E', 0, null, -0.8, G6, 0, 0xcfc8b6], ['N', 0, null, -0.8, G6, 0, 0xd6cfbd], ['N2', 0, null, -0.8, G6, 0, 0xd0cab9]],
  panes: [['E', 23.4, 35, 0.3, 2.55, 2.02, BIG, CAFE, 5], ['E', 2, 6, 0.2, 2.7, 0.05, BIG, SMALL, 2], ['E', 8, 9.6, 0, 2.7, 0.05, DOOR], ['E', 11, 21, 0.2, 2.7, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['E', 23.2, 35.2, -0.6, 0.3, 0, 2, 0x5b5850], ['E', 23.2, 35.25, 2.55, 3.2, 0, 2.05, 0xb9bfc4], ['E', 23.2, 35.28, 3.2, 4.1, 0, 2.1, 0xb48a3a], ['E', 23.2, 23.4, 0.3, 2.55, 0, 2, 0xd8d5cc], ['E', 35, 35.2, 0.3, 2.55, 0, 2, 0xd8d5cc],
    // the pipes that held a great poster
    ['N', 0.3, 0.38, 5.9, 16.1, 0.1, 0.18, 0x8a867c], ['N', 9.5, 9.58, 5.9, 16.1, 0.1, 0.18, 0x8a867c], ['N', 0.3, 9.58, 16, 16.08, 0.1, 0.18, 0x8a867c], ['N', 0.3, 9.58, 5.9, 5.98, 0.1, 0.18, 0x8a867c], ['N2', 0.1, 0.5, 0, 17.6, 0, 0.35, 0x9aa0a2],
  ],
  boards: [['N', 0.4, 9.48, 6, 8.6, 0.05, 'above'], ['N', 0.02, 9.62, 0, 5.88, 0.05, 'below'], ['E', 27.6, 35.2, 3.25, 4.08, 2.13, 'agora', 0.35]],
  pictures: { above: [500, 143, wallOf(9.08, 2.6, [[0.3, 7.1, 0.3, 2.25, sprayed(5, 7, '#23243a', '#eceae2', BARE)]])],
    below: [560, 343, wallOf(9.6, 5.88, [[0.9, 7.2, 1.9, 3.7, sprayed(77, 5, '#3f9a5c', '#cfe0cf', BARE)], [2.7, 6.8, 4.1, 5.7, tags(64, ['#a8645c'], BARE)], [7.3, 9.3, 3.8, 5.7, sprayed(301, 2, BARE, '#2b2b30', BARE)], [7.35, 9.35, 1.8, 3.5, tags(131, ['#3a3a44', '#4a7f9a'], BARE)], [0.45, 2.1, 3.75, 5.75, beast]])], agora: [520, 57, (g, w, h) => { ground(g, w, h, '#b48a3a'), says(g, 'ΑΓΟΡΑ', w * 0.6, h * 0.42, w * 0.34, 'didot', 42, '#5a2f1c'), says(g, 'RESTAURANT - BAR', w * 0.6, h * 0.86, w * 0.3, 'didot', 11, '#5a2f1c'); }] },
  hedges: [['E', 23.6, 35, 2.7, 1], ['N', 0.6, 9, 1, 1.7]],
  glows: [['E', 29, 3, 4, 2.8, 1.9, 1.1]],
};

// all pictures share one canvas, so a brush that goes over the edge would paint on somebody else's wall
for (const { pictures } of [pink, garden, pizza, college, bakery, agora]) for (const p of Object.values(pictures)) { const draw = p[2]; p[2] = (g, w, h) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }; }
/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_21': { 2314: pink, 32481: agora }, '26_21': { 9395: garden, 9406: pizza, 9403: college, 23195: bakery } };
