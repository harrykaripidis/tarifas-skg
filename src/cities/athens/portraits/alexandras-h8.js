// The KYMCO corner on Λεωφόρος Αλεξάνδρας. Measured on Mapillary 188742584098190 and 2780484725422319 (January 2023), 570292011366965 and 602987404628579 (February 2022), and 1261493201451893, 537126611337774, 338923274854042.
// The photographs stand about a metre and a half off the map: the places along both fronts are what two cameras agree on, moved to fit the ring.
// The pavement before the shop is a platform and the side street lies lower; the game is level there, so the white board runs at a height between the two.
import { BIG, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1015, -1556];
const PALE = 0xf6eac6, WHITE = 0xf7f5ef, STONE = 0xcbc5ba, EDGE = 0xe6dcc0, IRON = 0xd9d6cc, DARK = 0x3b3d3e, GREEN = 0x1f8a66, PINK = 0xd8c3a2;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, size, col, s) => { const r = dice(s); g.fillStyle = col; for (let at = x; at < x + w - size; at += size * 0.8) g.fillRect(at, y - size * (0.3 + 0.2 * r()), size * (0.3 + 0.3 * r()), size * (0.5 + 0.4 * r())); };

const kymco = (mark, more) => (g, w, h) => {
  ground(g, w, h, '#efeeea'), (g.fillStyle = '#c9c7c1'), g.fillRect(0, h - 4, w, 4);
  const x = w * mark, y = h * 0.5, r = h * 0.26;
  (g.fillStyle = '#8d9195'), g.beginPath(), g.ellipse(x, y, r * 1.45, r, 0, 0, 7), g.fill();
  (g.fillStyle = '#efeeea'), g.beginPath(), g.ellipse(x + r * 0.12, y, r * 1.05, r * 0.72, 0, 0, 7), g.fill();
  says(g, 'K', x + r * 0.1, y + 2, r * 2, 'plain', r * 1.5, '#8d9195', 800), says(g, 'KYMCO', x + h * 1.42, y + 2, h * 1.9, 'plain', h * 0.48, '#b3202f', 800);
  if (more) strokes(g, w * 0.79, y, w * 0.14, h * 0.2, '#8b8b8b', 5);
};
const label = (w, h, text, col) => [w, h, (g) => { ground(g, w, h, '#f1f0ec'), (g.strokeStyle = '#c4c2bc'), (g.lineWidth = 2), g.strokeRect(1, 1, w - 2, h - 2), says(g, text, w / 2, h * 0.54, w * 0.92, 'plain', h * 0.74, col, 800); }];
function grille(g, w, h) {
  ground(g, w, h, '#17191a'), (g.strokeStyle = '#b9b5ab'), (g.lineWidth = 1.6), g.beginPath();
  for (let x = -h; x < w + h; x += 19) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h);
  g.stroke(), (g.fillStyle = '#e2dfd8'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w / 2 - 5, 0, 10, h), g.fillRect(0, 0, w, 6);
}
function carpets(g, w, h) {
  ground(g, w, h, '#efe04a'), says(g, 'BAZAAR', w * 0.22, h * 0.16, w * 0.3, 'plain', h * 0.24, '#8a6a1c', 800), strokes(g, w * 0.4, h * 0.16, w * 0.3, h * 0.2, '#8a6a1c', 3);
  says(g, '2 ΧΑΛΙΑ 50€', w * 0.27, h * 0.56, w * 0.5, 'plain', h * 0.46, '#7d6420', 800);
  for (let k = 0; k < 3; k++) strokes(g, w * 0.57, h * (0.42 + 0.17 * k), w * 0.4, h * 0.13, '#94792a', 7 + k);
  strokes(g, w * 0.12, h * 0.91, w * 0.75, h * 0.1, '#94792a', 12);
}
function tall(g, w, h) {
  ground(g, w, h, '#f0e23f');
  ['ΠΗΓΗ ΧΑΛΙΩΝ', '2 ΧΑΛΙΑ 50€', 'ΜΟΚΕΤΕΣ', 'ΠΑΙΔΙΚΑ ΧΑΛΙΑ', 'ΠΑΤΑΚΙΑ', 'ΜΟΝΤΕΡΝΑ ΧΑΛΙΑ', 'BAZAAR'].forEach((t, k) => says(g, t, w / 2, h * (0.07 + 0.12 * k), w * 0.92, 'plain', k === 1 ? 24 : 17, k === 6 ? '#5a5a78' : '#86701f', 800));
  strokes(g, w * 0.08, h * 0.9, w * 0.84, 13, '#86701f', 21);
}
function rugs(g, w, h) {
  ground(g, w, h, '#1c1d1d'), (g.fillStyle = '#313638'), g.fillRect(8, h * 0.05, w - 16, h * 0.24), (g.fillStyle = '#3a3f40'), g.fillRect(8, h * 0.34, w - 16, h * 0.36);
  const r = dice(9); for (let k = 0; k < 9; k++) (g.fillStyle = ['#8e8372', '#5f5a52', '#a59a86'][k % 3]), g.fillRect(w * (0.05 + 0.1 * k), h * (0.48 + 0.1 * r()), w * 0.08, h * 0.2);
  (g.fillStyle = '#c9c3b6'), g.fillRect(0, h * 0.72, w, h * 0.28); for (let k = 0; k < 90; k++) (g.fillStyle = k % 2 ? '#a39b8c' : '#dfdace'), g.fillRect(w * r(), h * (0.73 + 0.26 * r()), 9, 5);
  (g.fillStyle = '#a8aaa8'), g.fillRect(0, h * 0.3, w, 5), g.fillRect(w - 7, 0, 7, h);
}
function doors(g, w, h) {
  ground(g, w, h, '#26282a'), (g.fillStyle = '#4b5152'), g.fillRect(6, 6, w - 12, h * 0.2);
  for (const x of [0.05, 0.53]) { (g.fillStyle = '#707675'), g.fillRect(w * x, h * 0.27, w * 0.42, h * 0.73), (g.fillStyle = '#c3c6bf'); for (let y = 0.31; y < 0.94; y += 0.07) g.fillRect(w * (x + 0.07), h * y, w * 0.28, h * 0.045); }
}
function fan(g, w, h) { ground(g, w, h, '#d9d7cf'), (g.fillStyle = '#55564f'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#a9a79f'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.12, 0, 7), g.fill(); }
function pediment(g, w, h) {
  ground(g, w, h, '#cbc5ba'), (g.fillStyle = '#8c7a68'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.2), g.lineTo(w / 2, 0), g.lineTo(w, h * 0.2), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#2f302e'), g.beginPath(), g.moveTo(w * 0.17, h * 0.2), g.lineTo(w / 2, h * 0.07), g.lineTo(w * 0.83, h * 0.2), g.fill();
  (g.fillStyle = '#a39c90'), g.fillRect(w * 0.08, h * 0.21, w * 0.84, h * 0.07), (g.fillStyle = '#272a2b'), g.fillRect(w * 0.12, h * 0.3, w * 0.76, h * 0.5);
  (g.fillStyle = '#3f4546'); for (let y = 0.4; y < 0.78; y += 0.03) g.fillRect(w * 0.14, h * y, w * 0.72, 3);
  (g.fillStyle = '#d5d2ca'), g.fillRect(w * 0.12, h * 0.37, w * 0.76, 5), g.fillRect(w * 0.44, h * 0.31, w * 0.12, h * 0.05), (g.fillStyle = '#b6afa3'), g.fillRect(w * 0.08, h * 0.8, w * 0.84, h * 0.2), (g.fillStyle = '#3d3a36'), g.fillRect(w * 0.14, h * 0.88, w * 0.72, h * 0.07);
}
const pier = (scrawl) => (g, w, h) => {
  ground(g, w, h, '#cdc8be'), (g.fillStyle = '#9b958a'); for (let y = 30; y < h; y += 33) g.fillRect(0, y, w, 3);
  (g.fillStyle = 'rgba(90,80,66,.22)'), g.fillRect(0, h * 0.86, w, h * 0.14); const r = dice(scrawl); g.lineWidth = 3;
  for (let k = 0; k < 4; k++) { g.strokeStyle = ['#4a4c50', '#4fa394'][(k + scrawl) % 2]; const y = h * (0.42 + 0.13 * k); g.beginPath(), g.moveTo(w * 0.2, y); for (let n = 1; n < 7; n++) g.quadraticCurveTo(w * (0.2 + 0.09 * n), y - 22 * r(), w * (0.2 + 0.09 * n), y + 12 * r()); g.stroke(); }
};
function portal(g, w, h) {
  ground(g, w, h, '#d6d0c4'), (g.fillStyle = '#3a3c3b'), g.fillRect(w * 0.16, h * 0.13, w * 0.68, h * 0.87), (g.strokeStyle = '#a9aba5'), (g.lineWidth = 2), g.save(), g.beginPath(), g.rect(w * 0.16, h * 0.13, w * 0.68, h * 0.87), g.clip(), g.beginPath();
  for (let x = -h; x < w + h; x += 17) g.moveTo(x, 0), g.lineTo(x + h * 0.7, h), g.moveTo(x, 0), g.lineTo(x - h * 0.7, h);
  g.stroke(), g.restore(), (g.fillStyle = '#8b8d88'), g.fillRect(w * 0.49, h * 0.13, 5, h * 0.87), g.strokeRect(w * 0.16, h * 0.13, w * 0.68, h * 0.87);
}
function triple(g, w, h) { ground(g, w, h, '#b7a68a'); for (let k = 0; k < 3; k++) { (g.fillStyle = '#4a3d31'), g.fillRect(w * (0.04 + 0.32 * k), h * 0.05, w * 0.28, h * 0.9), (g.fillStyle = '#6b5a48'); for (let y = 0.1; y < 0.92; y += 0.07) g.fillRect(w * (0.06 + 0.32 * k), h * y, w * 0.24, 4); } }
function shutter(g, w, h) { ground(g, w, h, '#efe8d3'), (g.fillStyle = '#74543f'), g.fillRect(6, 6, w - 12, h - 6), (g.fillStyle = '#5a4030'); for (let y = 11; y < h; y += 8) g.fillRect(6, y, w - 12, 2.5); }

const up = [4.9, 8, 11.1];
const FRONT = [[1.7, 3, 'shut'], [4.6, 5.9, 'shut'], [7.3, 8.5, 'low'], [10.2, 11.5, 'shut'], [12.8, 14.1, 'shut']];
const SIDE = [[5.8, 7.1], [8.8, 10], [11.6, 12.8]];
// What stands open in the photographs of 2022 and 2023: storey, then window from the left.
const OPEN = new Set(['N0:3', 'N1:0', 'N1:1', 'S0:1', 'S1:0', 'S2:2']);
const holes = up.flatMap((y, k) => [...FRONT.map(([a, b, kind], n) => ['N', a, b, kind === 'low' && k ? y + 1.05 : y + 0.1, y + 2.45, k, n]), ...SIDE.map(([a, b], n) => ['S', a, b, y + 0.1, y + 2.45, k, n])]);
const open = ([f, , , , , k, n]) => OPEN.has(`${f}${k}:${n}`);
const shelf = (f, a, b, y, d) => [f, a, b, y - 0.18, y + 0.28, 0, d, EDGE];
const shelves = [8, 11.1].flatMap((y) => [['N', 1.2, 6, y, 0.95, 'a', 'b'], ['N', 9.9, 13.8, y, 0.95, 'c', 'd'], ['S', 5.3, 13.7, y, 1.1, 'e', 'f']]);
const across = (wall, u, d) => ({ wall, from: [u, 0], to: [u, d] });

const kymcoHouse = {
  name: 'alexandras-h8 kymco', at: AT, seed: 24228, levels: 5, gf: 4.9, fh: 3.1, back: 1, first: 1, sun: true, paint: PALE, slab: [0.2, EDGE], worn: { S: 0.3 },
  ring: [[11.7, -12.5, 0], [8.3, 2, 1], [-7.3, -1.6, 1], [-3.9, -16.1, 0]],
  frames: { N: { wall: 1 }, S: { wall: 2 }, a: across(1, 1.2, 0.93), b: across(1, 6, 0.93), c: across(1, 9.9, 0.93), d: across(1, 13.8, 0.93), e: across(2, 5.3, 1.08), f: across(2, 13.7, 1.08), g: across(1, 15.2, 1.08), h: across(2, 5, 1.08),
    k: { wall: 1, from: [-1.07, 0], to: [-0.76, 0.76] }, l: { wall: 1, from: [-0.76, 0.76], to: [0, 1.07] }, r: { wall: 1, from: [-0.7, 0.6], to: [-0.7, 5.6] } },
  storeys: { 1: [[16.01, 'blind']], 2: [[14.89, 'blind']] },
  plain: [['N', 0, 9.2, -0.8, 4.9, 0, WHITE], ['N', 9.2, null, -0.8, 4.9, 0, 0xefebe0], ['S', 0, 4.5, -0.8, 4.9, 0, PINK, 0.5], ['S', 4.5, null, -0.8, 4.9, 0, STONE, 0.4]],
  panes: [
    ['N', 0.95, 3.2, 0.2, 2.1, 0.05, BIG, SMALL], ['N', 7.05, 8.85, 0.45, 2.1, 0.05, BIG, SMALL], ['S', 8.65, 9.8, 0.75, 2.75, 0.05, BIG, SMALL], ['S', 11.15, 12.95, 0.65, 2.65, 0.05, BIG, SMALL],
    ...holes.filter(open).map(([f, a, b, y0, y1, k]) => [f, a, b, y0, y1, 0.04, WINDOW, 0, 1, k + 1]),
    ...up.map((y, k) => ['S', 1.6, 3.4, y + 0.9, y + 2.3, 0.1, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['N', -0.25, 9.05, 3.1, 4.25, 0, 0.25, 0xefeeea], ['S', 8.25, 14.89, 3.11, 4.24, 0, 0.25, 0xefeeea],
    ['N', 0, 15.2, 4.7, 5.3, 0, 1.1, EDGE], ['S', 5, 14.89, 4.7, 5.3, 0, 1.1, EDGE],
    ...[1.5, 4.5, 7.5, 10.6, 13.7].map((u) => ['N', u, u + 0.32, 4.32, 4.7, 0, 0.85, EDGE]), ...[5.6, 8.6, 11.4, 13.9].map((u) => ['S', u, u + 0.32, 4.32, 4.7, 0, 0.85, EDGE]),
    ...shelves.map(([f, a, b, y, d]) => shelf(f, a, b, y, d)),
    ['N', -0.12, 16, 14.05, 14.4, -0.2, 0.14, EDGE], ['S', 0, 14.87, 14.06, 14.39, -0.2, 0.12, EDGE],
    ['S', 0, 4.4, 4.9, 14.05, 0, 0.06, PINK], ['S', 1.2, 3.8, -0.8, 0.15, 0, 0.75, 0xc9c4b8], ['S', 1.35, 3.65, 0.15, 0.3, 0, 0.42, 0xc9c4b8],
    ['S', 8.7, 9.75, 0.05, 0.35, 0, 0.03, 0x3d3a36], ['S', 11.25, 12.85, 0.05, 0.35, 0, 0.03, 0x3d3a36], ['S', 7.35, 8.2, 3.3, 4, 0.05, 0.42, 0xd9d7cf],
    ['N', 12.02, 12.5, -0.1, 3.2, 0, 0.16, 0xb52a3c], ['N', 9.4, 14.75, 3.2, 4.25, 0, 0.14, 0xe5d641], ['N', 14.85, 15.8, 0.35, 1.05, 0, 0.4, 0xd9d7cf], ['N', 14.85, 15.8, 1.1, 1.8, 0, 0.4, 0xd9d7cf],
    ['N', 6.2, 6.9, 9.7, 10.2, 0, 0.32, 0xd9d7cf], ['N', 9.1, 9.7, 9.1, 9.6, 0, 0.32, 0xd9d7cf], ['S', 10.4, 11.2, 13, 13.5, 0, 0.32, 0xd9d7cf],
  ],
  rounds: [['N', 0, 0, 1.1, 4.7, 5.3, EDGE, -90, 0]],
  rails: [
    ['N', 0, 15.2, 5.3, 0.5, 1.07, 'bars', IRON], ['S', 5, 14.89, 5.3, 0.5, 1.07, 'bars', IRON], ['k', 0, 0.82, 5.3, 0.5, 0, 'bars', IRON], ['l', 0, 0.82, 5.3, 0.5, 0, 'bars', IRON], ['g', 0, 1.08, 5.3, 0.5, 0, 'bars', IRON], ['h', 0, 1.08, 5.3, 0.5, 0, 'bars', IRON],
    ...shelves.flatMap(([f, a, b, y, d, l, r]) => [[f, a, b, y + 0.28, 0.62, d - 0.03, 'bars', IRON], [l, 0, d - 0.02, y + 0.28, 0.62, 0, 'bars', IRON], [r, 0, d - 0.02, y + 0.28, 0.62, 0, 'bars', IRON]]),
    ['N', 0, 16, 14.4, 0.7, -0.05, 'bars', IRON], ['S', 0, 14.87, 14.4, 0.7, -0.05, 'bars', IRON],
    ['r', 0, 5, -0.05, 0.95, 0, 'bars', DARK], ['N', 9.3, 12.2, -0.05, 0.95, 2, 'bars', 0x77787a],
  ],
  cloths: [
    ['N', 0.55, 6.6, 2.42, 0.9, 0.32, 0x2f9a78], ['N', 6.68, 8.95, 2.42, 0.9, 0.32, 0x2f9a78],
    ['N', 1, 7.1, 7.75, 1.4, 0.6, GREEN], ['N', 7.3, 11.9, 7.75, 0.8, 0.3, 0x8fa394], ['N', 9.9, 13.7, 10.85, 1.3, 0.75, 0x9dbb9e], ['N', 7.1, 8.7, 10.7, 0.7, 0.55, 0x5fae86], ['N', 1.4, 5.9, 13.8, 0.4, 0.15, 0x8a6a50],
    ['S', 5.4, 13.6, 7.75, 1.05, 0.6, GREEN], ['S', 9.4, 13.5, 13.85, 1, 0.45, 0x2b7a5e],
  ],
  boards: [
    ['N', -0.25, 9.05, 3.12, 4.23, 0.27, 'alexandras-h8 front', 0.12], ['S', 8.25, 15.13, 3.12, 4.23, 0.27, 'alexandras-h8 side', 0.12],
    ['N', 0.8, 3.1, 2.62, 3, 0.06, 'alexandras-h8 parts'], ['N', 7.1, 8.7, 2.62, 3, 0.06, 'alexandras-h8 service'], ['S', 11.1, 13, 2.7, 3.06, 0.08, 'alexandras-h8 spares'],
    ['N', 4, 6, 0, 2.1, 0.06, 'alexandras-h8 grille'],
    ['N', 9.4, 14.75, 3.2, 4.25, 0.16, 'alexandras-h8 carpets', 0.1], ['N', 14.77, 15.98, 2, 4.68, 0.2, 'alexandras-h8 tall', 0.1], ['N', 9.6, 12, 0, 3.18, 0.05, 'alexandras-h8 rugs'], ['N', 12.55, 14.3, 0, 3.18, 0.05, 'alexandras-h8 doors'],
    ['N', 14.87, 15.78, 0.37, 1.03, 0.42, 'alexandras-h8 fan'], ['N', 14.87, 15.78, 1.12, 1.78, 0.42, 'alexandras-h8 fan'], ['S', 7.37, 8.18, 3.32, 3.98, 0.44, 'alexandras-h8 fan'],
    ['S', 5.05, 7.3, 0, 4.3, 0.05, 'alexandras-h8 pediment'], ['S', 13.05, 14.87, 0, 3.1, 0.04, 'alexandras-h8 pier'], ['S', 7.35, 8.6, 0, 3.1, 0.04, 'alexandras-h8 pier2'], ['S', 9.85, 11.1, 0, 3.1, 0.04, 'alexandras-h8 pier2'],
    ['S', 1.5, 3.5, 0.3, 2.95, 0.05, 'alexandras-h8 portal'], ['S', 1.4, 3.6, 3.2, 4.7, 0.05, 'alexandras-h8 triple'],
    ...holes.filter((q) => !open(q)).map(([f, a, b, y0, y1]) => [f, a, b, y0, y1, 0.04, 'alexandras-h8 shutter']),
  ],
  pictures: {
    'alexandras-h8 front': [700, 84, kymco(0.07, true)], 'alexandras-h8 side': [660, 107, kymco(0.52, false)], 'alexandras-h8 parts': label(230, 38, 'ΑΝΤΑΛΛΑΓΕΣ', '#b3202f'), 'alexandras-h8 service': label(160, 38, 'SERVICE', '#b3202f'), 'alexandras-h8 spares': label(200, 38, 'ΑΝΤΑΛΛΑΓΑΙ', '#2f5fa0'),
    'alexandras-h8 grille': [200, 210, grille], 'alexandras-h8 carpets': [535, 105, carpets], 'alexandras-h8 tall': [125, 277, tall], 'alexandras-h8 rugs': [190, 252, rugs], 'alexandras-h8 doors': [150, 273, doors], 'alexandras-h8 fan': [72, 52, fan],
    'alexandras-h8 pediment': [200, 382, pediment], 'alexandras-h8 pier': [180, 307, pier(8)], 'alexandras-h8 pier2': [125, 310, pier(5)], 'alexandras-h8 portal': [160, 212, portal], 'alexandras-h8 triple': [160, 109, triple], 'alexandras-h8 shutter': [78, 141, shutter],
  },
  street: [['clear', 'S', 10, 1.7, 5, 'stuff'], ['clear', 'S', 10, 1.7, 5, 'fence'], ['clear', 'S', 17, 2.5, 4.5, 'stuff'], ['clear', 'S', 17, 2.5, 4.5, 'fence'], ['clear', 'N', 8, 3, 7, 'stuff'], ...[0.4, 1.4, 2.4, 3.4, 6.4, 7.4, 8.4].map((u, k) => ['scooter', 'N', u, 3.5 + 0.2 * (k % 2), 10])],
  glows: [['N', 4.5, 1.3, 3, 3, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_20': { 24228: kymcoHouse } };
