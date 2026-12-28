// Καποδιστρίου with Κάνιγγος, measured on panoramas of 2022 and 2023 (Mapillary 276555994692314, 574581830703514, 568996534331992, 504566358072512, 1456305111438843, 821385369501506, 216416251223602, 805019154191697,
// 779726983860975, 268881965654774, 609255764514287) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. Telephones, addresses and the surname on the paint shop are left out, and the tags are made up.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-344, -1202];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
function scrawl(g, w, h, seed, inks, n, big = 1) {
  const r = dice(seed); (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) { let x = w * ((k + 0.2 + 0.5 * r()) / n), m = h * (0.25 + 0.5 * r()), y = m; (g.strokeStyle = inks[k % inks.length]), (g.lineWidth = (1.6 + 2 * r()) * big), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 7; q++) { const X = x + (3 + 8 * r()) * big, Y = m + 30 * (r() - 0.5) * big; g.quadraticCurveTo(x + 9 * r() * big, y + 26 * (r() - 0.5) * big, X, Y), (x = X), (y = Y); } g.stroke(); }
}
const slats = (g, w, h, step = 5) => { (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 1.5); };
/** Where a sign bears a surname: as many strokes as letters. */
const strokes = (g, x, y, w, h, col, n = 12) => { (g.fillStyle = col); for (let k = 0; k < n; k++) { const b = w / n, X = x + k * b; g.fillRect(X, y, b * 0.22, h), g.fillRect(X + b * 0.52, y, b * 0.22, h), g.fillRect(X, y + (k % 3) * h * 0.4, b * 0.74, h * 0.2); } };
/** A roller shutter with fat round letters that are none. */
const throwup = (seed, back, fill, edge, tags = ['#26262a', '#a8323a', '#3a7c78']) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), n = 3 + Math.round(2 * r()); (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const x = w * (0.08 + (k * 0.84) / n), b = (w * 0.98) / n, y = h * (0.42 + 0.1 * r()); g.beginPath(), g.moveTo(x, h * 0.9), g.bezierCurveTo(x - b * 0.2, y, x + b * 0.3, y - h * 0.12, x + b * 0.5, y + h * 0.06 * r()), g.bezierCurveTo(x + b * 1.15, y - h * 0.05, x + b, h * 0.75, x + b * 0.75, h * 0.72), g.bezierCurveTo(x + b * 1.1, h * 0.8, x + b * 0.8, h * 0.99, x + b * 0.4, h * 0.88), g.closePath(), (g.strokeStyle = edge), (g.lineWidth = 9), g.stroke(), (g.fillStyle = fill), g.fill(), (g.fillStyle = edge), g.beginPath(), g.ellipse(x + b * 0.42, h * 0.66, b * 0.09, h * 0.06, 0.4, 0, 7), g.fill(); }
  scrawl(g, w, h * 0.45, seed + 3, tags, 3), slats(g, w, h);
};

/* The old house on the corner, shut up long ago */
const OLD = 0xd9ccab, OLDTRIM = 0xc9bc9b, RUST = 0x4d4038, GF = 5.8, FH = 4.4, TOP = GF + 2 * FH;
const tall = (open) => (g, w, h) => {
  ground(g, w, h, '#cfc2a1'), (g.fillStyle = '#3a332c'), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.95);
  for (const k of [0, 1]) { const x = w * (0.17 + 0.34 * k); if (open && k) { (g.fillStyle = '#15130f'), g.fillRect(x, h * 0.08, w * 0.32, h * 0.92); continue; } (g.fillStyle = '#75675a'), g.fillRect(x, h * 0.08, w * 0.32, h * 0.92), (g.fillStyle = '#4b4138'); for (let y = h * 0.12; y < h * 0.96; y += 5) g.fillRect(x + 4, y, w * 0.32 - 8, 2); }
};
const transom = (g, w, h) => { ground(g, w, h, '#57524a'); (g.fillStyle = '#4a463f'); for (let x = 0; x < 6; x++) for (let y = 0; y < 3; y++) g.fillRect(w * (0.015 + x / 6), h * (0.04 + y / 3), w * 0.14, h * 0.27); };
const redshop = (g, w, h) => { ground(g, w, h, '#2a1c1e'), (g.fillStyle = '#8e2230'), g.beginPath(), g.moveTo(0, h * 0.1), g.lineTo(w * 0.35, h * 0.35), g.lineTo(w, h * 0.55), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.strokeStyle = '#e4dcd6'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.62, h * 0.52, h * 0.16, 0, 7), g.stroke(), scrawl(g, w, h, 55, ['#d9cfcb', '#c777a0'], 4); };
const olddoor = (g, w, h) => { ground(g, w, h, '#5b5348'), (g.fillStyle = '#23382c'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#31503f'); for (const x of [0.15, 0.53]) for (const [y, q] of [[0.1, 0.35], [0.5, 0.42]]) g.fillRect(w * x, h * y, w * 0.32, h * q); scrawl(g, w, h, 91, ['#c9c6bd', '#a4b0a4'], 3); };
/** Rusted lace: the canopies of iron over the shops, seen from the front. */
const lace = (g, w, h) => { ground(g, w, h, '#8f8368'), (g.strokeStyle = '#40342c'), (g.lineWidth = 3); for (let x = 0; x < w; x += h) g.strokeRect(x, 2, h, h - 4), g.beginPath(), g.arc(x + h / 2, h / 2, h * 0.3, 0, 7), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); };
const old = {
  name: 'kapodistriou-kaniggos old', at: AT, seed: 20383, levels: 3, gf: GF, fh: FH, back: 0, first: 9, paint: OLD, worn: 0.2,
  ring: [[17.1, -12.2, 2], [16.7, -10.2, 2], [21.5, -9.2, 0], [19.6, -0.4, 1], [4.8, -3.5, 1], [7.1, -14.3, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[15.12, 'blind']], 4: [[11.04, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, OLD, 0.25], ['W', 0, null, -0.8, GF, 0, OLD, 0.25]],
  panes: [],
  boxes: [
    ...each(9, (k) => [['W', 0, 11.04, 7.4 + 0.8 * k, 7.43 + 0.8 * k, 0, 0.02, 0x9c9072], ['S', 0, 15.12, 7.4 + 0.8 * k, 7.43 + 0.8 * k, 0, 0.02, 0x9c9072]]).filter(([, , , y]) => y < 9.9 || y > 10.7),
    // the canopies and their brackets
    ['W', 3.5, 10.8, 5.2, 5.28, 0, 1.3, RUST], ...[1.75, 5.9, 9.95].map((u) => ['S', u, u + 3.5, 5.2, 5.28, 0, 1.2, RUST]), ['W', -0.3, 3, 4.75, 4.95, 0, 1.1, 0x8d8271], ...[3.8, 7.3, 10.5].map((u) => ['W', u, u + 0.07, 4.95, 5.2, 0, 1, RUST]), ...[1.95, 4.95, 6.1, 9.1, 10.15, 13.15].map((u) => ['S', u, u + 0.07, 4.95, 5.2, 0, 1, RUST]),
    ['W', 0.4, 0.75, 0, 4.2, 0, 0.16, OLDTRIM], ['W', 2.8, 3.15, 0, 4.2, 0, 0.16, OLDTRIM], ['W', 0.5, 3, -0.6, 0.35, 0, 0.6, 0xaaa48f], ['W', 3.2, 11.1, -0.6, 0.3, 0, 0.08, 0x97907e], ['S', -0.05, 15.1, -0.6, 0.3, 0, 0.08, 0x97907e],
    // balconies: one on the first floor of each front hardly comes out, the upper ones do
    ['W', 5.3, 9.4, 5.95, 6.15, 0, 0.45, OLDTRIM], ['W', 5, 9.8, 10.3, 10.55, 0, 1.1, OLDTRIM], ['W', 5.4, 9.4, 10, 10.3, 0, 0.7, OLDTRIM], ['S', 6.7, 8.9, 5.95, 6.15, 0, 0.45, OLDTRIM], ['S', 6.3, 9.3, 10.3, 10.55, 0, 1, OLDTRIM],
    ...[2.5].flatMap((u) => [6.7, 11].map((y) => ['W', u - 0.75, u + 0.75, y - 0.15, y, 0, 0.18, OLDTRIM])), ...[3.4, 12.2].flatMap((u) => [6.7, 11].map((y) => ['S', u - 0.75, u + 0.75, y - 0.15, y, 0, 0.18, OLDTRIM])),
    ['W', 0, 11, TOP + 0.2, TOP + 0.9, -0.35, -0.05, OLD], ['S', 0, 15.1, TOP + 0.2, TOP + 0.9, -0.35, -0.05, OLD],
  ],
  rails: [['W', 5.35, 9.35, 6.15, 0.85, 0.43, 'ornate', RUST], ['W', 5.05, 9.75, 10.55, 0.95, 1.06, 'ornate', RUST], ['S', 6.75, 8.85, 6.15, 0.85, 0.43, 'ornate', RUST], ['S', 6.35, 9.25, 10.55, 0.95, 0.96, 'ornate', RUST]],
  street: [['clear', 'S', 0.7, 12.5, 2, 'tree'], ...[3.4, 4.9, 6.3, 7.7, 9.1, 10.5, 11.9, 13.3].map((u) => ['bollard', 'S', u, 1.6])],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: OLDTRIM, profile: [[0, 5.55], [0.14, 5.62], [0.18, 5.85], [0, 5.9]] }, { path: [['W', 0], ['W'], ['S', null]], col: OLDTRIM, profile: [[0, TOP - 0.45], [0.3, TOP - 0.3], [0.7, TOP], [0.75, TOP + 0.22], [0, TOP + 0.26]] }],
  boards: [
    ['W', 0.75, 2.8, 0.35, 4.2, 0.04, 'olddoor'], ['W', 4.7, 7.1, 0.15, 3.35, 0.04, 'redshop'], ['W', 4.7, 7.1, 3.35, 4.6, 0.04, 'transom'], ['W', 7.7, 10.1, 0.15, 3.35, 0.04, 'shutA'], ['W', 7.7, 10.1, 3.35, 4.6, 0.04, 'transom'],
    ...[2.1, 6.25, 10.3].flatMap((u, k) => [['S', u, u + 2.7, 0.15, 3.5, 0.04, ['shutB', 'shutD', 'shutC'][k]], ['S', u, u + 2.7, 3.5, 4.7, 0.04, 'transom']]),
    ['W', 3.5, 10.8, 5, 5.45, 1.32, 'lace'], ...[1.75, 5.9, 9.95].map((u) => ['S', u, u + 3.5, 5, 5.45, 1.22, 'laceS']), ['S', 0.25, 1, 3.6, 4.05, 0.05, 'street'],
    ...[6.7, 11].flatMap((y) => [['W', 1.85, 3.15, y, y + 2.1, 0.04, y > 7 ? 'ajar' : 'shut'], ...[3.4, 12.2].map((u) => ['S', u - 0.65, u + 0.65, y, y + 2.1, 0.04, u > 9 === y > 7 ? 'shut' : 'ajar'])]), ...[6.16, 10.56].flatMap((y) => [['W', 5.95, 7.25, y, y + 2.6, 0.04, 'shut'], ['W', 7.65, 8.95, y, y + 2.6, 0.04, y > 7 ? 'shut' : 'ajar'], ['S', 7.15, 8.45, y, y + 2.6, 0.04, 'shut']]),
  ],
  pictures: {
    olddoor: [150, 260, olddoor], redshop: [220, 290, redshop], transom: [180, 90, transom], lace: [560, 34, lace], laceS: [270, 34, lace], shut: [80, 150, tall(false)], ajar: [80, 150, tall(true)],
    shutA: [220, 290, throwup(5, '#938d82', '#9a4e2a', '#2f6f63')], shutB: [200, 240, throwup(13, '#958e82', '#74392d', '#1d1a1c')], shutD: [200, 240, throwup(41, '#91897d', '#72372c', '#1d1a1c')], shutC: [200, 240, throwup(28, '#728578', '#a3a8a0', '#25302b')],
    street: [75, 45, (g, w, h) => { ground(g, w, h, '#27519a'), says(g, 'ΚΑΝΙΓΓΟΣ', w / 2, h * 0.5, w * 0.88, 'plain', 14, '#fff'); }],
  },
};

/* Offices on pillars, a grid of concrete: the shop with the sunflower */
const FIN = 0xc9c4ba, EDGE = 0xa39d92, BROWN = 0x5d524a, PILLAR = 0x7c7a7b, SOFFIT = 0xc3bcae, G = 4.9, F = 3.05, HIGH = G + 6 * F, PS = 25.2 / 7;
/** Six or seven bays of one storey: windows over a dark brown spandrel, some with blinds or with an awning rolled up. */
const row = (bays, seed) => (g, w, h) => {
  ground(g, w, h, '#4e443d'); const r = dice(seed), b = w / bays;
  for (let k = 0; k < bays; k++) { const x = k * b + 5, n = 4; (g.fillStyle = '#8d7a6c'), g.fillRect(x, 0, b - 10, h * 0.2), (g.fillStyle = '#d8d5cc'), g.fillRect(x + 5, h * 0.22, b - 20, h * 0.46); for (let q = 0; q < n; q++) (g.fillStyle = ['#5f7180', '#3b464f', '#91a3af', '#d3d0c4', '#4a5862'][Math.floor(5 * r())]), g.fillRect(x + 7 + (q * (b - 23)) / n, h * 0.25, (b - 23) / n - 2, h * 0.4); (g.fillStyle = 'rgba(20,16,12,.35)'), g.fillRect(x, h * 0.68, b - 10, h * 0.05); }
};
const flower = (g, x, y, r) => { (g.fillStyle = '#f0b41c'); for (let k = 0; k < 14; k++) g.save(), g.translate(x, y), g.rotate((k * Math.PI) / 7), g.beginPath(), g.ellipse(0, -r * 0.72, r * 0.17, r * 0.36, 0, 0, 7), g.fill(), g.restore(); (g.fillStyle = '#4a2a12'), g.beginPath(), g.arc(x, y, r * 0.45, 0, 7), g.fill(); };
const printer = (g, w, h) => { ground(g, w, h, '#2e2d2f'); for (const x of [0.2, 0.62]) says(g, 'Printer', w * x, h * 0.4, w * 0.27, 'plain', h * 0.52, '#eceae4'), says(g, 'hellas', w * (x + 0.17), h * 0.6, w * 0.1, 'plain', h * 0.26, '#e6c23a'), (g.fillStyle = '#e6c23a'), g.beginPath(), g.arc(w * (x + 0.012), h * 0.13, h * 0.06, 0, 7), g.fill(), (g.fillStyle = '#a5a3a0'), g.fillRect(w * (x - 0.13), h * 0.82, w * 0.3, h * 0.05); flower(g, w * 0.955, h * 0.46, h * 0.52); };
const service = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3a4248'), f.addColorStop(1, '#8b979d'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#28282a'), g.fillRect(0, h * 0.62, w, h * 0.38), says(g, 'SERVICE CENTER', w * 0.7, h * 0.72, w * 0.5, 'plain', h * 0.075, '#f1efe9'), (g.fillStyle = '#e09a25'), g.fillRect(w * 0.06, h * 0.86, w * 0.88, h * 0.05), (g.fillStyle = '#c8c6c1'); for (const x of [0.1, 0.24, 0.38]) g.fillRect(w * x, h * 0.7, w * 0.1, h * 0.09); (g.fillStyle = '#c9ccce'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, 0, w, 5); };
const lessons = (g, w, h) => { ground(g, w, h, '#efede8'), g.strokeStyle = '#8b2a2a', (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΑ', w / 2, h * 0.14, w * 0.9, 'plain', 15, '#2a2a30'); (g.fillStyle = '#c3202a'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.3, h * (0.25 + k * 0.145), w * 0.4, 5), g.fillRect(w * (k % 2 ? 0.3 : 0.6), h * (0.25 + k * 0.145), 8, 15), g.fillRect(w * 0.3, h * (0.25 + k * 0.145) + 13, w * 0.4, 5); says(g, 'ΤΕΙ - ΑΕΙ', w / 2, h * 0.9, w * 0.8, 'plain', 15, '#2a2a30'); };
const paints = (g, w, h) => { ground(g, w, h, '#e9e7e0'), (g.fillStyle = '#2a3a52'), g.fillRect(0, h * 0.47, w, 4); says(g, 'Χρώματα', w * 0.17, h * 0.24, w * 0.28, 'plain', h * 0.26, '#33343a'); [['SIGMA', 0.42, 0.25, '#2f5f9a'], ['PPG', 0.62, 0.25, '#2a8ab0'], ['trilak', 0.82, 0.25, '#b03a34'], ['trilak', 0.13, 0.74, '#b03a34'], ['SIGMA', 0.42, 0.74, '#2f5f9a'], ['PPG', 0.68, 0.74, '#2a8ab0']].forEach(([t, x, y, c]) => says(g, t, w * x, h * y, w * 0.2, 'plain', h * 0.24, c)); };
const colours = (g, w, h, y, size) => [...'ΧΡΩΜΑΤΑ'].forEach((c, k) => says(g, c, w * (0.17 + k * 0.11), y, w * 0.12, 'plain', size, ['#2f63b5', '#d9822a', '#2f9a5a', '#c9342e', '#2f9ab5', '#d9b22a', '#7a3f9a'][k]));
const cafe = (g, w, h) => { ground(g, w, h, '#2a1d17'); const r = dice(71); (g.fillStyle = '#5a3a26'), g.fillRect(0, h * 0.55, w, h * 0.45); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c79a52', '#8f5a34', '#d8d1bf', '#a03a2c'][k % 4]), g.fillRect(w * r(), h * (0.2 + 0.32 * r()), 7, 14); (g.fillStyle = '#ffd98a'); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.1 + 0.16 * k), h * 0.14, 6, 0, 7), g.fill(); (g.fillStyle = '#17120f'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.12 + k * 0.23), h * 0.72, 30, 4), g.fillRect(w * (0.12 + k * 0.23) + 13, h * 0.72, 4, h * 0.28); };
const LE = 25.22, LS = 21.48;
const ES = [0, 3.6, 10.8, 18, 24.35], SS = [0.1, 7, 14.2];
const offices = {
  name: 'kapodistriou-kaniggos offices', at: AT, seed: 19153, levels: 7, gf: G, fh: F, back: 0, first: 9, paint: BROWN, worn: 0.2,
  ring: [[-22.7, -26.6, 2], [-16.6, -25.4, 2], [-14.7, -35, 0], [1.4, -31.8, 1], [-4.6, -7.3, 1], [-25.9, -10.1, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, inE: { wall: 3, from: [4.2, -3.6], to: [LE, -3.6] }, inS: { wall: 4, from: [0, -4.2], to: [LS - 3.6, -4.2] }, endE: { wall: 3, from: [LE, -3.6], to: [LE, 0] }, endS: { wall: 4, from: [0, 0], to: [0, -4.2] }, plateL: { wall: 3, from: [11.2, 0.1], to: [11.2, 1.3] }, plateR: { wall: 3, from: [11.35, 1.3], to: [11.35, 0.1] } },
  storeys: { 3: [[LE, 'blind']], 4: [[LS, 'blind']] },
  plain: [['E', 0, null, 4.45, G, 0, EDGE], ['S', 0, null, 4.45, G, 0, EDGE], ['inE', 0, null, -0.8, 4.45, 0, 0xa59f93], ['inS', 0, null, -0.8, 4.45, 0, 0xa59f93], ['endE', 0, null, -0.8, 4.45, 0, 0x9a9388], ['endS', 0, null, -0.8, 4.45, 0, 0x9a9388]],
  panes: [['inE', 7.2, 8.4, 0, 2.7, 0.05, DOOR], ['inS', 1, 2.3, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...each(8, (k) => { const u = Math.min(LE - 0.26, Math.max(0, k * PS - 0.13)); return [['E', u, u + 0.26, G - 0.1, HIGH, 0, 0.7, FIN]]; }), ...each(7, (k) => { const u = Math.min(LS - 0.26, Math.max(0, k * (LS / 6) - 0.13)); return [['S', u, u + 0.26, G - 0.1, HIGH, 0, 0.7, FIN]]; }),
    ...each(6, (k) => [['E', 0, LE, G - 0.12 + k * F, G + 0.12 + k * F, 0, 0.62, EDGE], ['S', 0, LS, G - 0.12 + k * F, G + 0.12 + k * F, 0, 0.62, EDGE]]),
    ['E', -1.2, LE, HIGH, HIGH + 0.25, -0.3, 1.7, EDGE], ['S', 0, LS + 1.2, HIGH + 0.02, HIGH + 0.27, -0.3, 1.68, EDGE],
    // the pillars
    ...ES.map((u) => ['E', u, u + 0.85, -0.8, 4.45, -0.85, 0, PILLAR]), ...SS.map((u) => ['S', u, u + 0.85, -0.8, 4.45, -0.85, 0, PILLAR]), ['E', 3.7, 4.2, -0.8, 4.45, -4.1, -3.6, 0x8d8a86],
    // boxes of the air conditioners, as they come
    ...[[0.5, 0], [4.6, 0], [8.3, 0], [19, 0], [20.4, 0], [22.6, 0], [1, 1], [2.4, 1], [6, 1], [9.6, 1], [16.4, 1], [19.7, 1], [23, 1], [2.5, 2], [4.9, 2], [8.6, 2], [15.8, 2], [19.2, 2], [22.9, 2], [2.9, 3], [8.4, 3], [22.5, 3], [5.9, 4], [8.5, 4], [16, 4], [13, 5]].map(([u, k]) => ['E', u, u + 0.85, G + 0.25 + k * F, G + 0.87 + k * F, 0.35, 0.95, k % 2 ? 0xd4d0c6 : 0xc4c0b6]),
    ...[[4.2, 0], [13.5, 0], [19.6, 0], [1, 1], [5, 1], [8.8, 1], [15.8, 1], [1.4, 2], [12.4, 2], [19, 2], [6.4, 3], [15.5, 3], [18.9, 3], [2.4, 4], [11.3, 4], [15.8, 4], [6, 5], [9.4, 5]].map(([u, k]) => ['S', u, u + 0.85, G + 0.25 + k * F, G + 0.87 + k * F, 0.35, 0.95, k % 2 ? 0xd4d0c6 : 0xc4c0b6]),
    // the yellow bin for old clothes at the corner
    ['S', 20.3, 21.1, 0, 1.55, 0.35, 1, 0xe0b41e],
    // the red umbrella of the café and its tables
    ['E', 12.2, 16.4, 2.35, 2.6, 0.2, 2.2, 0xb3222c], ['E', 14.25, 14.33, 0, 2.4, 1.15, 1.23, 0x4a2a22], ...[12.6, 15.2].flatMap((u) => [['E', u, u + 0.7, 0.7, 0.75, 0.6, 1.3, 0x2c2a2a], ['E', u + 0.3, u + 0.38, 0, 0.7, 0.9, 0.98, 0x2c2a2a]]),
    ...[5.2, 8.7].map((u) => ['inE', u, u + 0.9, 3.75, 4.3, 0, 0.35, 0xd0ccc2]),
  ],
  street: [['mulberry', 'S', -12, 1.7, 1]],
  cloths: [['E', 12, 17.6, 4.4, 1.7, 1.45, 0xa8977f]],
  floors: [['E', [[0, 0], [LE, 0], [LE, -3.6], [0, -3.6]], 4.45, false, SOFFIT], ['S', [[0, 0], [LS - 3.6, 0], [LS - 3.6, -4.2], [0, -4.2]], 4.45, false, SOFFIT]],
  boards: [
    ...each(6, (k) => [['E', 0, LE, G + 0.12 + k * F, G - 0.1 + (k + 1) * F, 0.04, k % 2 ? 'rowB' : 'rowA'], ['S', 0, LS, G + 0.12 + k * F, G - 0.1 + (k + 1) * F, 0.04, k % 2 ? 'rowC' : 'rowD']]),
    ['inE', 0.05, 6.4, 2.85, 3.8, 0.12, 'printer', 0.3], ['inE', 0.15, 3.1, 0, 2.8, 0.05, 'shutP'], ['inE', 3.3, 6.3, 0, 2.8, 0.05, 'service', 0.2], ['inE', 8.6, 12.9, 0, 3, 0.05, 'cafe', 0.45], ['inE', 14.6, 16.2, 0, 2.8, 0.05, 'chroma', 0.05], ['inE', 16.3, 20.9, 0, 2.7, 0.05, 'shutT'], ['inE', 14.4, 20.9, 3.1, 4.2, 0.12, 'paints', 0.25],
    ['inE', 0.12, 0.8, 0, 2.8, 0.08, 'posters', 0.1], ['S', 20.36, 21.04, 0.3, 1.1, 1.03, 'binside'],
    ['inS', LS - 3.6 - 3.7, LS - 3.65, 2.85, 3.8, 0.12, 'printer', 0.3], ['inS', LS - 3.6 - 3.5, LS - 3.8, 0, 2.8, 0.05, 'shutP'], ['inS', 10.2, 14, 0, 3, 0.05, 'shutQ'], ['inS', 6.2, 10, 0, 3, 0.05, 'shutR'], ['inS', 2.6, 6, 0, 3, 0.05, 'shutT'],
    ['plateL', 0, 1.2, 2.95, 4.35, 0.02, 'lessons', 0.3], ['plateR', 0, 1.2, 2.95, 4.35, 0.02, 'lessons', 0.3],
  ],
  pictures: {
    rowA: [620, 70, row(7, 3)], rowB: [620, 70, row(7, 8)], rowC: [530, 70, row(6, 21)], rowD: [530, 70, row(6, 34)], printer: [560, 84, printer], service: [260, 240, service], cafe: [300, 210, cafe], lessons: [110, 128, lessons], paints: [500, 84, paints],
    posters: [70, 280, (g, w, h) => { ground(g, w, h, '#232224'); for (let k = 0; k < 4; k++) (g.fillStyle = '#e6c23a'), g.fillRect(0, h * (0.04 + 0.15 * k), w, h * 0.025), (g.fillStyle = '#b9b6ae'), g.fillRect(w * 0.15, h * (0.085 + 0.15 * k), w * 0.6, h * 0.05); flower(g, w * 0.5, h * 0.8, w * 0.48); }],
    binside: [70, 80, (g, w, h) => { ground(g, w, h, '#33557f'), (g.fillStyle = '#e8e6df'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.6), (g.fillStyle = '#c3352c'), g.fillRect(w * 0.12, h * 0.74, w * 0.76, h * 0.16); }],
    chroma: [130, 228, (g, w, h) => { ground(g, w, h, '#d9d6cc'), slats(g, w, h), colours(g, w, h, h * 0.24, 17), (g.fillStyle = '#7a4a28'), g.beginPath(), g.ellipse(w / 2, h * 0.5, w * 0.2, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = '#2f9a5a'), g.fillRect(w * 0.42, h * 0.36, w * 0.16, h * 0.08), strokes(g, w * 0.1, h * 0.72, w * 0.8, 11, '#33343a'); }],
    shutP: [230, 220, throwup(44, '#cfcabd', '#8fae3a', '#26262a')], shutQ: [280, 220, throwup(61, '#8f857b', '#d5d3cd', '#6a3f72')], shutR: [280, 220, throwup(83, '#a39a8d', '#c8502f', '#3a1f1c')], shutT: [280, 180, throwup(97, '#6f6a64', '#b9bdc2', '#1d1d20')],
  },
  glows: [['inE', 5, 1.2, 3, 2, 2.1, 2.2], ['inE', 10.8, 1.2, 3.4, 2.6, 1.8, 1]],
};

/* Across from it: the narrow brown office house of the paint shop, and the orange flats that the map counts with it */
const TAN = 0x8f7e6e, BAND = 0xbda893, ORANGE = 0xb06a44, YOLK = 0xd6ae6a, RED = 0x96463a, LN = 17.65, LW = 25.11, T0 = 19.6;
const tanrow = (wins, seed) => (g, w, h) => {
  ground(g, w, h, '#8f7e6e'); const r = dice(seed); (g.fillStyle = 'rgba(60,46,36,.16)'); for (let k = 0; k < 26; k++) g.fillRect(w * r(), h * 0.6 * r(), 2 + 9 * r(), h);
  (g.fillStyle = '#bda893'), g.fillRect(0, h * 0.86, w, h * 0.14); for (const [a, z] of wins) { const x = w * a, b = w * (z - a); (g.fillStyle = '#6d6055'), g.fillRect(x - 3, 0, b + 6, h * 0.86), (g.fillStyle = r() > 0.6 ? '#a7b7c2' : '#7f8fa0'), g.fillRect(x, h * 0.04, b, h * 0.48), (g.fillStyle = '#4a5a68'), g.fillRect(x, h * 0.5, b, 2), (g.fillStyle = '#5b7f96'), g.fillRect(x, h * 0.55, b, h * 0.29); }
};
const NW = [[0.108, 0.228], [0.274, 0.371], [0.6, 0.708], [0.754, 0.862]];
const electric = (g, w, h) => { ground(g, w, h, '#e4dfd2'), (g.fillStyle = '#c2352c'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'ELECTRIC', w / 2, h * 0.45, w * 0.8, 'slab', h * 0.5, '#a8322c'); };
const paint = {
  name: 'kapodistriou-kaniggos paint', at: AT, seed: 4892, levels: 7, gf: G, fh: F, back: 0, first: 1, paint: TAN, slab: [0.35, RED], worn: 0.2,
  ring: [[-23.1, 0.2, 1], [-6, 4.6, 1], [-9.9, 29.4, 0], [-26.3, 26.1, 2], [-23.4, 11.7, 2], [-21.6, 12.1, 2], [-20.7, 7.8, 2], [-24.4, 7, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, inN: { wall: 0, from: [3.4, -3.2], to: [LN, -3.2] }, endN: { wall: 0, from: [LN, -3.2], to: [LN, 0] }, inE: { wall: 1, from: [T0, -3.4], to: [LW - 3.2, -3.4] }, sideE: { wall: 1, from: [T0 + 0.6, 0], to: [T0 + 0.6, -3.4] } },
  storeys: { 0: [[LN, 'blind']], 1: [[3.2, 'blind', { tint: ORANGE }], [15.2, 'flats', { deep: 1.6, rail: 'bars', iron: 0x2b2727, cloth: false, tint: YOLK }], [T0, 'blind', { tint: ORANGE }], [LW, 'blind']] },
  plain: [['N', 0, null, 4.45, G, 0, BAND], ['E', T0, null, 4.45, G, 0, BAND], ['E', 0, T0, -0.8, G, 0, 0xcfc0a0], ['inN', 0, null, -0.8, 4.45, 0, 0x8b857c], ['endN', 0, null, -0.8, 4.45, 0, 0x77726a], ['inE', 0, null, -0.8, 4.45, 0, 0x9a948a], ['sideE', 0, null, -0.8, 4.45, 0, 0x9a948a]],
  panes: [['inN', 4.1, 5.2, 0, 2.6, 0.05, DOOR], ['E', 11.6, 12.8, 0, 2.7, 0.04, DOOR], ['E', 3, 6.2, 0.1, 2.8, 0.04, SHOP, SMALL], ['inN', 10.4, 11.6, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0.05, 4.3, 8.4, 12.5, LN - 0.95].map((u) => ['N', u, u + 0.85, -0.8, 4.45, -0.8, 0, PILLAR]), ['E', LW - 5, LW - 4.5, -0.8, 4.45, -0.6, 0, 0x8b8379],
    ...each(5, (k) => { const u = [0.4, 6.4, 11, 16, 19][k]; return [['E', u, u + 0.75, -0.6, 4.3, 0, 0.35, 0xd9cdb0]]; }), ['E', 0, T0, 4.3, G - 0.05, 0, 0.5, RED],
    ...[0, 3.05, 15.2, T0 - 0.2].map((u) => ['E', u, u + 0.2, G, HIGH, 0, 0.14, 0xdccfb4]), ['E', 0, T0, HIGH, HIGH + 0.3, -0.3, 1.2, RED], ['E', T0, LW + 1, HIGH + 0.02, HIGH + 0.3, -0.3, 1, BAND], ['N', -1, LN, HIGH + 0.04, HIGH + 0.32, -0.3, 1, BAND],
    ...[[9.4, 0], [1, 1], [14.9, 3]].map(([u, k]) => ['N', u, u + 0.8, G + 1 + k * F, G + 1.6 + k * F, 0, 0.4, 0xd4d0c6]), ['E', 21.6, 22.4, G + 0.7, G + 1.3, 0, 0.4, 0xd4d0c6],
    ['N', 13.6, 15.3, 0, 1.25, 1.2, 2.2, 0x2f7a4c],
  ],
  street: [['clear', 'E', -0.1, 1, 2, 'tree'], ['clear', 'E', 7.7, 1, 2.5, 'tree'], ['clear', 'E', 15.2, 1, 2.5, 'tree'], ['clear', 'E', 22.7, 1, 2.5, 'tree']],
  cloths: [['E', 2.8, 6.3, 3.5, 1.1, 0.7, 0xb5705a]],
  floors: [['N', [[0, 0], [LN, 0], [LN, -3.2], [0, -3.2]], 4.45, false, SOFFIT], ['E', [[T0, 0], [LW - 3.2, 0], [LW - 3.2, -3.4], [T0, -3.4]], 4.44, false, SOFFIT]],
  boards: [
    ...each(6, (k) => [['N', 0, LN, G + k * F, G + (k + 1) * F, 0.04, k % 2 ? 'tanA' : 'tanB'], ['E', T0 + 0.02, LW, G + k * F, G + (k + 1) * F, 0.04, 'tanE'], ['E', 0.95, 2.45, G + 0.8 + k * F, G + 2.4 + k * F, 0.05, k % 2 ? 'blindA' : 'blindB'], ['E', 16.6, 18.6, G + 0.8 + k * F, G + 2.4 + k * F, 0.05, k % 2 ? 'blindB' : 'blindA']]),
    ['E', T0 + 0.05, LW + 0.9, 3.75, 4.75, 0.55, 'shop', 0.35], ['inN', 0.4, 3.6, 2.9, 4.1, 0.1, 'brands', 0.2], ['inN', 0.4, 3.8, 0, 2.7, 0.05, 'shutK'], ['inN', 5.6, 9.6, 0, 2.7, 0.05, 'shutL'], ['inN', 5.6, 9.6, 2.9, 3.5, 0.08, 'white'], ['inN', 11.9, 14, 0, 2.8, 0.05, 'shutK'],
    ['E', 7.4, 10.8, 0, 2.8, 0.05, 'green'], ['E', 12.9, 15.8, 0, 2.9, 0.05, 'shutL'], ['E', 11.9, 15.9, 3.1, 3.9, 0.12, 'electric', 0.2], ['E', 16.8, 18.9, 0, 3, 0.05, 'shutK'], ['inE', 0.6, 2.2, 0, 2.8, 0.05, 'shutK'], ['E', 11.02, 11.7, 0.1, 2.4, 0.37, 'bills'], ['E', 6.45, 7.1, 0.1, 2.4, 0.37, 'bills'],
  ],
  pictures: {
    tanA: [480, 84, tanrow(NW, 5)], tanB: [480, 84, tanrow(NW, 12)], tanE: [150, 84, tanrow([[0.08, 0.36]], 9)], shutK: [220, 180, throwup(103, '#7a766f', '#d0d2d4', '#1e1e22')], shutL: [260, 180, throwup(119, '#8a4a40', '#2b2b2e', '#c7c3b8')], green: [230, 190, (g, w, h) => { ground(g, w, h, '#3f8a45'), scrawl(g, w, h * 0.5, 66, ['#c9452c', '#e0c23a'], 5, 1.4), slats(g, w, h); }],
    blindA: [80, 84, (g, w, h) => { ground(g, w, h, '#e6dcc4'), (g.fillStyle = '#7a6152'), g.fillRect(6, 6, w - 12, h - 12), slats(g, w, h, 4); }], blindB: [80, 84, (g, w, h) => { ground(g, w, h, '#e6dcc4'), (g.fillStyle = '#4f5f6b'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#7a6152'), g.fillRect(6, 6, w - 12, h * 0.35), (g.fillStyle = '#e6dcc4'), g.fillRect(w / 2 - 2, 6, 4, h - 12); }],
    shop: [600, 94, (g, w, h) => { ground(g, w, h, '#e6e8ea'), colours(g, w, h, h * 0.27, 34), strokes(g, w * 0.04, h * 0.53, w * 0.94, 34, '#2a5fae'); }], brands: [300, 112, (g, w, h) => { ground(g, w, h, '#e9e8e4'), (g.fillStyle = '#2f5f9a'), g.fillRect(w * 0.06, h * 0.12, w * 0.13, h * 0.36), g.fillRect(w * 0.81, h * 0.12, w * 0.13, h * 0.36), says(g, 'MOORE', w / 2, h * 0.2, w * 0.5, 'plain', 26, '#b8322c'), says(g, 'PAINTS', w / 2, h * 0.43, w * 0.5, 'plain', 24, '#2a3f7a'), strokes(g, w * 0.08, h * 0.63, w * 0.84, 20, '#26262a'), (g.fillStyle = '#c2352c'), g.fillRect(0, h * 0.9, w, h * 0.1); }],
    electric: [380, 76, electric], white: [330, 50, (g, w, h) => { ground(g, w, h, '#dcd9d0'); for (const x of [0.08, 0.92]) (g.fillStyle = '#c4262c'), g.beginPath(), g.arc(w * x, h / 2, h * 0.4, 0, 7), g.fill(); says(g, 'ΤΥΡΟΠΙΤΕΣ', w / 2, h * 0.32, w * 0.66, 'plain', 20, '#a8322c'), strokes(g, w * 0.2, h * 0.62, w * 0.6, 11, '#a8322c', 18); }], bills: [60, 210, (g, w, h) => { ground(g, w, h, '#cfc3a6'); const r = dice(15); for (let k = 0; k < 16; k++) (g.fillStyle = ['#efece2', '#e9d24a', '#dfe6ea', '#c9b48f'][k % 4]), g.fillRect(w * 0.7 * r(), h * 0.9 * r(), 18, 24); }],
  },
  glows: [['E', 4.6, 1.3, 2.6, 2.2, 1.9, 1.5]],
};

/* The great grey block of offices that fills the fourth corner */
const STONE = 0x9b9184, COURSE = 0x8c8275, FOOT = 0x857562, B = 4.1, H = 3.35, L8 = B + 7 * H;
const windows = (n, seed) => (g, w, h) => {
  ground(g, w, h, '#9b9184'); const r = dice(seed), b = w / n;
  for (let k = 0; k < n; k++) { const x = k * b + b * 0.16, z = b * 0.68; (g.fillStyle = '#5c544b'), g.fillRect(x, 0, z, h), (g.fillStyle = '#37342f'), g.fillRect(x + 3, 5, z - 5, h - 5); const down = r(); (g.fillStyle = '#77695b'), g.fillRect(x + 4, 5, z - 7, h * (down > 0.5 ? 0.92 : down > 0.25 ? 0.5 : 0.2)); if (down < 0.5) (g.fillStyle = '#cbc7bd'), g.fillRect(x + z / 2 - 1, h * 0.5, 3, h * 0.5), g.fillRect(x + 4, h * 0.52, z - 7, 2); if (r() > 0.72) (g.fillStyle = '#d0ccc2'), g.fillRect(x + 3, h * 0.68, z * 0.62, h * 0.28), (g.fillStyle = '#6a675f'), g.beginPath(), g.arc(x + z * 0.36, h * 0.82, h * 0.09, 0, 7), g.fill(); }
};
const grilles = (seed, n) => (g, w, h) => { ground(g, w, h, '#6e6253'); const b = w / n; for (let k = 0; k < n; k++) { const x = k * b + b * 0.14; (g.fillStyle = '#1f1d1b'), g.fillRect(x, h * 0.05, b * 0.72, h * 0.68), (g.strokeStyle = '#5b544c'), (g.lineWidth = 1.4); for (let q = 0; q <= 5; q++) g.beginPath(), g.moveTo(x + (b * 0.72 * q) / 5, h * 0.05), g.lineTo(x + (b * 0.72 * (5 - q)) / 5, h * 0.73), g.stroke(); g.strokeRect(x, h * 0.05, b * 0.72, h * 0.68); } (g.fillStyle = 'rgba(205,200,190,.35)'), g.fillRect(0, h * 0.8, w, h * 0.2), scrawl(g, w, h, seed, ['#2a2a2d', '#6a4a86', '#d6d3cb', '#2a2a2d'], n * 2); };
const ROWS = { W1: [[0.8, 12.1, 'six'], [13.9, 15.3, 'one'], [16.9, 22.6, 'three']], W2: [[0.4, 6.1, 'three'], [8, 9.4, 'one'], [11, 22.3, 'six']], N1: [[7, 18.3, 'six'], [4.3, 5.7, 'one'], [1.3, 2.7, 'one']], N2: [[0.8, 12.1, 'six'], [13.9, 25.2, 'six']], N3: [[1, 12.3, 'six'], [13.3, 19, 'three']] };
const LONG = { W1: 22.93, W2: 22.93, N1: 19, N2: 26, N3: 19.33 };
const block = {
  name: 'kapodistriou-kaniggos block', at: AT, seed: 19459, levels: 8, gf: B, fh: H, back: 0, first: 9, paint: STONE, worn: 0.12,
  // both long fronts are cut in pieces, which lets the test see that nothing stands far from a corner of the house
  ring: [[5.4, 5.7, 1], [23.98, 9.69, 1], [49.4, 15.14, 1], [68.3, 19.2, 1], [60.2, 62.6, 2], [-2.9, 50.8, 1], [1.25, 28.25, 1]],
  frames: { N1: { wall: 0 }, N2: { wall: 1 }, N3: { wall: 2 }, W2: { wall: 5 }, W1: { wall: 6 } },
  storeys: { 0: [[19, 'blind']], 1: [[26, 'blind']], 2: [[19.33, 'blind']], 5: [[22.93, 'blind']], 6: [[22.93, 'blind']] },
  plain: Object.keys(LONG).flatMap((f) => [[f, 0, null, 3.2, B, 0, STONE], [f, 0, null, -0.8, 3.2, 0, FOOT, 0.2]]),
  panes: [['W1', 12.4, 15.6, 0, 2.9, 0.05, DOOR]],
  boxes: [
    ...Object.entries(LONG).flatMap(([f, l]) => [[f, 0, l, 3.2, 3.38, 0, 0.12, COURSE], [f, 0, l, B + H - 0.22, B + H + 0.08, 0, 0.18, COURSE], [f, 0, l, L8, L8 + 0.4, -0.3, 0.9, COURSE]]),
    ...Object.entries(ROWS).flatMap(([f, l]) => l.flatMap(([a, z]) => each(7, (k) => (k === 1 ? [] : [[f, a, z, B + 0.52 + k * H, B + 0.68 + k * H, 0, 0.2, COURSE]])))),
    ['W1', 15.9, 16.05, 0, L8, 0, 0.12, 0x7d7468], ['W2', 6.9, 7.05, 0, L8, 0, 0.12, 0x7d7468],
  ],
  boards: [
    ...Object.entries(ROWS).flatMap(([f, l]) => l.flatMap(([a, z, pic], q) => each(7, (k) => [[f, a, z, B + 0.68 + k * H, B + 2.75 + k * H, 0.04, pic === 'one' ? 'one' : `${pic}${(k + q) % 2 ? 'A' : 'B'}`]]))),
    ['W1', 0.8, 12.1, 0.05, 3.05, 0.04, 'footA'], ['W1', 16.9, 22.6, 0.05, 3.05, 0.04, 'footC'], ['W2', 11, 22.3, 0.05, 3.05, 0.04, 'footB'], ['N1', 7, 18.3, 0.05, 3.05, 0.04, 'footB'], ['N2', 0.8, 12.1, 0.05, 3.05, 0.04, 'footA'], ['N2', 13.9, 25.2, 0.05, 3.05, 0.04, 'footB'], ['N3', 1, 12.3, 0.05, 3.05, 0.04, 'footA'],
    ['W1', 0.1, 0.75, 3.4, 3.8, 0.05, 'street'],
  ],
  street: [3.6, 11.1, 18.6].map((u) => ['clear', 'W1', u, 1.7, 2, 'tree']),
  pictures: {
    sixA: [360, 66, windows(6, 4)], sixB: [360, 66, windows(6, 19)], threeA: [180, 66, windows(3, 7)], threeB: [180, 66, windows(3, 25)], one: [46, 66, windows(1, 3)], footA: [480, 126, grilles(37, 6)], footB: [480, 126, grilles(58, 6)], footC: [240, 126, grilles(72, 3)],
    street: [65, 40, (g, w, h) => { ground(g, w, h, '#27519a'), says(g, 'ΚΑΠΟΔΙΣΤΡΙΟΥ', w / 2, h * 0.5, w * 0.9, 'plain', 10, '#fff'); }],
  },
};

/* The narrow office house next to the old one */
const speakers = {
  name: 'kapodistriou-kaniggos speakers', at: AT, seed: 20379, levels: 7, gf: 3.4, fh: 3.1, back: 0, first: 9, paint: 0xa08c78, worn: 0.4,
  ring: [[23.3, -19.5, 0], [21.5, -11.3, 0], [9.3, -13.9, 1], [11.1, -22.1, 0]],
  frames: { W: { wall: 2 } },
  storeys: { 2: [[8.4, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.4, 0, 0xa79c8d, 0.6]],
  panes: [['W', 1.4, 3.1, 0, 2.7, 0.05, DOOR], ['W', 0.5, 2.6, 3.9, 5.9, 0.04, BIG, OFFICE, 1, 1]],
  boxes: [...each(6, (k) => [['W', 0, 8.4, 3.3 + k * 3.1, 3.5 + k * 3.1, 0, 0.35, 0x94826f]]), ['W', 0, 8.4, 21.9, 22.2, -0.3, 0.5, 0x7d6d5d], ...[[4.3, 4], [6.9, 4], [0.1, 3], [6.8, 3], [0.2, 2], [3, 2], [5, 5]].map(([u, k]) => ['W', u, u + 0.85, 3.9 + k * 3.1, 4.5 + k * 3.1, 0.1, 0.65, 0xcfcabf]), ...[1, 3, 5, 7].map((u) => ['W', u, u + 0.08, 22.2, 24, -0.4, -0.32, 0x5a5048]), ['W', 0.8, 7.6, 23.9, 24, -0.4, -0.32, 0x5a5048]],
  boards: [
    ...each(5, (k) => [['W', 0.5, 7.9, 7.45 + k * 3.1, 9.2 + k * 3.1, 0.04, k % 2 ? 'stripA' : 'stripB']]), ['W', 2.9, 8.3, 3.55, 6.1, 0.38, 'sign', 0.15], ['W', 3.4, 8.1, 0, 2.75, 0.05, 'shutter'],
  ],
  street: [['mulberry', 'W', 3.9, 2, 1], ['mulberry', 'W', 7.5, 2, 0.85]],
  pictures: {
    stripA: [300, 70, (g, w, h) => { ground(g, w, h, '#d6d1c5'); ['#6f8290', '#4c5862', '#8a9ba6', '#53626d', '#a7b2b8', '#46525b'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(4 + (k * (w - 6)) / 6, 4, (w - 6) / 6 - 4, h - 8))); }], stripB: [300, 70, (g, w, h) => { ground(g, w, h, '#cfc9bc'); for (let k = 0; k < 10; k++) (g.fillStyle = k % 3 ? '#5c6b75' : '#8e9ba3'), g.fillRect(4 + (k * (w - 6)) / 10, 4, (w - 6) / 10 - 4, h - 8); }],
    sign: [420, 198, (g, w, h) => { ground(g, w, h, '#232224'), (g.fillStyle = '#b9b7b2'); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (0.08 + 0.05 * (k % 3)), h * (0.18 + 0.11 * Math.floor(k / 3)), 6, 0, 7), g.fill(); says(g, 'Athens Speakers', w * 0.6, h * 0.17, w * 0.62, 'plain', 34, '#f0eee9'), says(g, 'Center', w * 0.44, h * 0.35, w * 0.3, 'plain', 34, '#f0eee9'), says(g, 'ΕΠΙΣΚΕΥΕΣ ΗΧΕΙΩΝ', w / 2, h * 0.6, w * 0.8, 'plain', 23, '#c9c7c1'), (g.fillStyle = '#7f7d79'), g.fillRect(w * 0.1, h * 0.76, w * 0.7, 5), g.fillRect(w * 0.1, h * 0.86, w * 0.55, 5); }],
    shutter: [330, 192, throwup(131, '#b8b0a2', '#d07a34', '#7a3a68')],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 20383: old, 19153: offices, 4892: paint, 19459: block, 20379: speakers } };
