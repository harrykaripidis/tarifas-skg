// Μάρνη with Χαλκοκονδύλη and Φαβιέρου. Measured on Mapillary 2029016550976926, 1375281847736870, 910875808415261 and 1149535093875738 (August 2025), and on 135682892543791, 189312233505111 (August 2022), 303159955326196, 393510192427393,
// 506383061023858 and 687860412425849 (April 2022) for what trees and buses hid later. See src/world/portrait.js for what the numbers are.
// The round house was the car park of Athens until 2022 and hung with nets; now it is the museum of Greece in miniature. The posters show their temples here, without the visitors and the small print.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-799, -1229];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const rows = (n, first, high) => Array.from({ length: n }, (_, k) => first + high * k);

const PEBBLE = 0xdcd9cf, BLUE = '#3f76bd', CELLS = '#dcd9cf';
function temple(g, x, y, w, h, col) { // pillars, a beam and a gable
  (g.fillStyle = col), g.fillRect(x, y + h * 0.9, w, h * 0.1), g.fillRect(x + w * 0.03, y + h * 0.28, w * 0.94, h * 0.1), g.beginPath(), g.moveTo(x, y + h * 0.27), g.lineTo(x + w / 2, y), g.lineTo(x + w, y + h * 0.27), g.fill();
  for (let k = 0; k < 7; k++) g.fillRect(x + w * (0.05 + 0.137 * k), y + h * 0.38, w * 0.075, h * 0.52);
}
const poster = (seed, back, low, stone) => (g, w, h) => {
  fade(g, 0, 0, w, h, back, low); const r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#7c8f55', '#b98d58', '#a9683f', '#95a067'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.72 + 0.25 * r()), w * 0.09, h * 0.09, 0, 0, 7), g.fill();
  temple(g, w * (0.34 + 0.1 * r()), h * 0.14, w * 0.46, h * 0.56, stone), temple(g, w * 0.06, h * 0.45, w * 0.2, h * 0.3, stone);
  (g.fillStyle = 'rgba(250,248,240,.85)'), g.fillRect(w * 0.03, h * 0.06, w * 0.19, h * 0.32), g.fillRect(w * 0.3, h * 0.8, w * 0.45, h * 0.13), (g.fillStyle = '#53647a'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.045, h * (0.1 + 0.065 * k), w * 0.15, 2); g.fillRect(w * 0.33, h * 0.86, w * 0.38, 2);
};
/** Words that go on from one side of the round house to the next: what falls to this side of it. */
const band = (list, size) => (g, w, h) => { ground(g, w, h, CELLS); for (const [c, x] of list) says(g, c, x * w, h * 0.54, w, 'plain', h * size, BLUE, 800); };
const gate = (bars, back) => (g, w, h) => { fade(g, 0, 0, w, h, back, '#1b1a19'), (g.fillStyle = 'rgba(190,180,165,.25)'), g.fillRect(0, h * 0.72, w, h * 0.12), (g.fillStyle = '#2a2422'); for (let x = 0; x < w; x += w / bars) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.93, w, 5); };
const mesh = (word) => (g, w, h) => { ground(g, w, h, '#171717'), (g.fillStyle = '#292827'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); g.fillRect(0, h * 0.93, w, 5); if (word) says(g, word, w * 0.5, h * 0.32, w * 0.96, 'plain', h * 0.32, '#f2f0ea', 800); };
const upright = (word, back, col, from = 0) => (g, w, h) => { ground(g, w, h, back); const a = h / word.length; [...word].forEach((c, k) => says(g, c, w / 2, (k + 0.5 + from) * a, w * 0.94, 'plain', Math.min(a * 0.86, w * 0.92), col, 800)); };
const glass = rows(8, 4.55, 2.3), bend = [['d', 3.6], ['c', 2.84], ['b', 2.33], ['a', 2.05]];
const museum = {
  name: 'marni-chalkokondyli museum', at: AT, seed: 8181, levels: 9, gf: 4.55, fh: 2.3, back: 0, first: 99, paint: PEBBLE, slab: [0.2, 0xe4e1d8],
  ring: [[-18.5, -22.5, 2], [-16.6, -32.1, 2], [-11.5, -31.2, 2], [-10.7, -34.3, 2], [-4.3, -33.4, 2], [-4.9, -30, 2], [-0.2, -28.8, 2], [-4.1, -17.4, 0], [0, -7.9, 1], [-1.5, -6.5, 1], [-3.6, -5.5, 1], [-6.4, -5, 1], [-10, -5.1, 1], [-21.1, -7.6, 0]],
  frames: { next: { wall: 8, from: [2.05, 0], to: [27, 3.09] }, a: { wall: 8 }, b: { wall: 9 }, c: { wall: 10 }, d: { wall: 11 }, W: { wall: 12 }, flag: { wall: 8, from: [1.6, 0.2], to: [1.6, 1.05] }, back: { wall: 8, from: [1.66, 1.05], to: [1.66, 0.2] } },
  storeys: { 8: [[2.05, 'blind']], 9: [[2.33, 'blind']], 10: [[2.84, 'blind']], 11: [[3.6, 'blind']], 12: [[11.38, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.55, 0, 0x3a3734], ...bend.map(([f]) => [f, 0, null, -0.8, 4.55, 0, 0x2a2827])],
  panes: [...glass.flatMap((y, k) => [['W', 0.35, 9.95, y + 0.05, y + 1.25, 0.05, BIG, OFFICE, 5, k + 1], ...bend.map(([f, l]) => [f, 0, l, y + 0.05, y + 1.25, 0.05, BIG, OFFICE, f === 'd' ? 2 : 1, k + 1])])],
  boxes: [
    ['W', 10, 11.1, -0.8, 23.1, 0, 0.26, PEBBLE], ['W', 0, 0.35, -0.8, 23.1, 0, 0.2, PEBBLE], ['a', 1.7, 2.1, -0.8, 23.1, 0, 0.24, PEBBLE], ['a', 1.58, 1.68, 6.4, 12.6, 0, 0.2, 0x4a5568],
    ...glass.flatMap((y) => rows(8, 1.42, 1.07).map((u) => ['W', u, u + 0.08, y + 0.05, y + 1.25, 0.05, 0.1, 0x5d3a2c])), ...glass.flatMap((y) => [['c', 0, 0.07, y, y + 1.25, 0.05, 0.12, 0xc6cac7], ['b', 0, 0.07, y, y + 1.25, 0.05, 0.12, 0xc6cac7], ['a', 0, 0.07, y, y + 1.25, 0.05, 0.12, 0xc6cac7], ['d', 1.8, 1.87, y, y + 1.25, 0.05, 0.12, 0xc6cac7]]),
  ],
  sweeps: [...glass.map((y) => ({ path: [['W', 0], ['W'], ['d'], ['c'], ['b'], ['a', 2.05]], col: PEBBLE, profile: [[0, y + 1.25], [0.18, y + 1.25], [0.18, y + 2.32], [0, y + 2.32]] })), { path: [['W', 0], ['W'], ['d'], ['c'], ['b'], ['a', 2.05]], col: PEBBLE, profile: [[0, 3.55], [0.18, 3.55], [0.18, 4.58], [0, 4.58]] }],
  boards: [
    ['W', 2, 10, 3.66, 4.5, 0.21, 'greek'], ['W', 10.02, 11.08, 3.66, 4.5, 0.29, 'rho'], ['d', 0.2, 3.5, 3.66, 4.5, 0.21, 'mid'], ['c', 0.1, 2.7, 3.66, 4.5, 0.21, 'end'],
    ['W', 0.36, 3.5, 2.05, 3.54, 0.12, 'p1'], ['W', 3.52, 6.8, 2.05, 3.54, 0.12, 'p2'], ['W', 6.82, 9.98, 2.05, 3.54, 0.12, 'p3'], ['d', 0.02, 3.58, 2.05, 3.54, 0.12, 'p2'], ['c', 0.02, 2.82, 2.05, 3.54, 0.12, 'p1'], ['b', 0.02, 2.31, 2.05, 3.54, 0.12, 'p3'], ['a', 0.02, 1.68, 2.05, 3.54, 0.12, 'p1'],
    ['W', 0.36, 5.2, 0, 2.03, 0.08, 'gate'], ['W', 5.2, 9.98, 0, 2.03, 0.05, 'cave'], ['d', 0.02, 3.58, 0, 2.03, 0.1, 'mesh'], ['c', 0.02, 2.82, 0, 2.03, 0.1, 'mini', 0.2], ['b', 0.02, 2.31, 0, 2.03, 0.1, 'greece', 0.2], ['a', 0.02, 1.68, 0, 2.03, 0.1, 'mesh'],
    ['W', 10.2, 10.92, 5.9, 21.9, 0.29, 'museum'], ['W', 3.4, 7.2, 5.9, 6.75, 0.21, 'es'], ['W', 1.2, 6, 8.2, 9.05, 0.21, 'de'], ['c', 0.05, 2.79, 5.95, 6.75, 0.21, 'fr'], ['d', 0.3, 3.5, 8.25, 9.05, 0.21, 'es'], ['flag', 0, 0.85, 6.4, 12.6, 0.02, 'flag', 0.3], ['back', 0, 0.85, 6.4, 12.6, 0.02, 'flag', 0.3],
  ],
  pictures: { greek: [700, 74, band([...'ΕΛΛΑΔΑ ΣΕ ΜΙΚ'].map((c, k) => [c, 0.045 + 0.0765 * k]), 0.92)], rho: [92, 74, band([['Ρ', 0.5]], 0.92)], mid: [288, 74, band([['Ο', 0.13], ['Γ', 0.38], ['Ρ', 0.61], ['Α', 0.86]], 0.92)], end: [226, 74, band([['Φ', 0.18], ['Ι', 0.45], ['Α', 0.72]], 0.92)],
    p1: [220, 106, poster(3, '#9dbcd6', '#8f9468', '#d8c09a')], p2: [240, 106, poster(8, '#b7cbd6', '#6f7f5a', '#e3d8bf')], p3: [220, 106, poster(14, '#7fb0d8', '#a89c78', '#ead6b0')], gate: [330, 140, gate(30, '#5a544c')], cave: [240, 100, (g, w, h) => { fade(g, 0, 0, w, h, '#4a4641', '#1a1817'), (g.fillStyle = '#7f95a5'), g.fillRect(w * 0.42, h * 0.1, w * 0.14, h * 0.45), g.fillRect(w * 0.62, h * 0.1, w * 0.1, h * 0.45), (g.fillStyle = '#6f675c'), g.fillRect(0, h * 0.8, w, h * 0.2); }],
    mesh: [180, 110, mesh('')], mini: [240, 170, mesh('MINI')], greece: [230, 200, mesh('GREECE')], museum: [44, 690, upright('MUSEUM MINIGREECE', CELLS, BLUE)], flag: [60, 430, upright('MINIGREECE', '#dfe0dd', '#2f4f86')],
    es: plate(300, 66, CELLS, [['Museo "Mini Grecia"', 0.52, 'plain', 28, BLUE]]), de: plate(350, 62, CELLS, [['Museum "Mini-Griechenland"', 0.52, 'plain', 24, BLUE]]), fr: plate(250, 72, CELLS, [['Musée "Mini Grèce"', 0.52, 'plain', 25, BLUE]]) },
  street: [['clear', 'W', 6, 3, 8, 'tree'], ['clear', 'b', 1, 4, 5, 'tree'], ['mulberry', 'W', -1.4, 2.5, 1.1],
    // before the leather house: that house is in the piece 14_21, but its pavement in this one
    ['mulberry', 'next', 6.4, 2.1, 1], ['mulberry', 'next', 12, 2.1, 1.05], ['mulberry', 'next', 17.6, 2.1, 0.95]],
  glows: [['W', 5, 1, 3.4, 1.4, 1.3, 1.1], ['c', 1.4, 1, 3, 1.4, 1.3, 1.1]],
};

const MAUVE = 0x86776d, BEIGE = 0xb7aa92;
const leather = {
  name: 'marni-chalkokondyli leather', at: AT, seed: 8180, levels: 7, gf: 5.1, fh: 2.72, back: 0, first: 1, paint: MAUVE, slab: [0.2, 0x978b7e], flats: { rail: 'ornate', iron: 0x33312f, cloth: false }, worn: 0.7,
  ring: [[-4.1, -17.4, 2], [0.4, -22, 2], [-0.7, -23.2, 2], [1.4, -27.1, 2], [5.3, -30.3, 0], [20.4, -22.7, 1], [0, -7.9, 0]],
  frames: { N: { wall: 5 } }, storeys: { 5: [[19.5, 'blind'], [20.4, 'blind', { tint: BEIGE, worn: 0.3 }], [25.21, 'flats', { tint: BEIGE, worn: 0.3 }]] },
  plain: [['N', 0, 19.5, -0.8, 5.1, 0, 0x5e5752], ['N', 19.5, null, -0.8, 5.1, 0, 0x8c857a]],
  panes: [...rows(6, 5.1, 2.72).map((y, k) => ['N', 0.7, 19.3, y, y + 2.7, 0.04, WINDOW, 0, 7, 1 + ((k * 2) % 5)]), ['N', 0.6, 2.7, 0, 3.1, 0.05, BIG, OFFICE], ['N', 3.2, 5.4, 0, 3.1, 0.05, BIG, OFFICE], ['N', 8.7, 10.6, 0.5, 2.9, 0.05, BIG, CAFE], ['N', 11.3, 13.2, 0, 2.9, 0.05, SHOP, CAFE], ['N', 13.9, 16, 0.6, 2.9, 0.05, BIG, SMALL], ['N', 16.8, 18.2, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.5], [2.75, 3.15], [5.5, 5.95], [8.2, 8.65], [10.7, 11.2], [13.3, 13.8], [16.1, 16.7], [18.8, 19.5]].map(([a, z]) => ['N', a, z, -0.8, 4.7, 0, 0.3, 0xa39c92]), ...[[0, 0.5], [2.75, 3.15], [5.5, 5.95], [8.2, 8.65], [10.7, 11.2]].map(([a, z]) => ['N', a - 0.01, z + 0.01, -0.8, 1.3, 0, 0.315, 0x6d7178]),
    ['N', 2.8, 19.4, 4.86, 5.08, 0, 1, 0x8f857a], ['N', 0, 19.5, 21.15, 21.5, 0, 0.35, 0x978b80], ['N', 19.36, 19.52, 5.1, 21.4, 0, 0.12, 0xb8b0a2], ['N', 19.5, 25.2, 4.7, 5.05, 0, 1.1, 0xb9b09f],
    ...[[3.6, 18.2], [6.2, 12.7], [11.3, 10], [16.6, 15.4], [17, 18.2], [8.8, 18.3]].map(([u, y]) => ['N', u, u + 0.8, y, y + 0.55, 0.05, 0.4, 0xd5d3cb]),
  ],
  rails: [['N', 2.8, 19.4, 5.1, 0.95, 0.95, 'bars', 0x6d6963], ['N', 0, 19.5, 21.5, 0.8, 0.2, 'bars', 0x5c5751], ['N', 19.6, 25.2, 21.5, 0.9, 0.2, 'ornate', 0x33312f], ['N', 1.8, 5.7, -0.1, 0.95, 2.4, 'bars', 0x2e2c2a]],
  boards: [['N', 0.3, 6.05, 3.2, 4.2, 0.33, 'hair', 0.3], ['N', 5.2, 17, 10.2, 11.35, 0.45, 'fashion'], ['N', 11.25, 13.25, 3, 4.1, 0.33, 'grill', 0.15], ['N', 5.98, 8.18, 0, 3.6, 0.05, 'dark'], ['N', 19.7, 25.1, 0.1, 3.3, 0.05, 'paint'], ['N', 8.24, 8.6, 0.7, 2.9, 0.32, 'menu']],
  pictures: { hair: [560, 98, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b04a6a'), f.addColorStop(0.62, '#c0506a'), f.addColorStop(1, '#d78a3a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#dcc6d3'), g.fillRect(w * 0.02, h * 0.1, w * 0.13, h * 0.8), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.54, h * 0.27, w * 0.4, 'slab', h * 0.3, '#f3e3e0'), says(g, '“KAROLINA STYLE”', w * 0.52, h * 0.68, w * 0.66, 'slab', h * 0.42, '#f7ece8'); }],
    fashion: [560, 56, (g, w, h) => { ground(g, w, h, '#a5a29b'), says(g, 'LEATHER’S FASHION', w * 0.44, h * 0.36, w * 0.62, 'didot', h * 0.6, '#50636f'), (g.fillStyle = '#8a7f7c'), g.fillRect(w * 0.08, h * 0.74, w * 0.72, 4), says(g, 'ΧΟΝΔΡΙΚΗ', w * 0.92, h * 0.36, w * 0.12, 'plain', h * 0.2, '#6d6a66'), says(g, 'ΛΙΑΝΙΚΗ', w * 0.92, h * 0.64, w * 0.12, 'plain', h * 0.2, '#6d6a66'), (g.fillStyle = 'rgba(80,70,60,.18)'); const r = dice(6); for (let k = 0; k < 16; k++) g.fillRect(w * r(), 0, 5, h * r()); }],
    grill: plate(200, 110, '#bcb7ad', [['RESTAURANT', 0.2, 'slab', 20, '#4a4340'], ['Το Στέκι', 0.52, 'didot', 34, '#4f7f98'], ['GRILL', 0.84, 'slab', 18, '#a8443a']]), dark: [120, 196, (g, w, h) => { fade(g, 0, 0, w, h, '#4d4744', '#171515'), (g.fillStyle = '#2d2a29'), g.fillRect(w * 0.55, h * 0.1, w * 0.3, h * 0.9); }],
    menu: [36, 200, (g, w, h) => { ground(g, w, h, '#26262a'), (g.fillStyle = '#a7a59d'); for (let k = 0; k < 13; k++) g.fillRect(6, 12 + k * 14, 14 + ((k * 7) % 11), 4); }],
    paint: [320, 190, (g, w, h) => { fade(g, 0, 0, w, h, '#b5ad9e', '#8f8779'); const r = dice(31); (g.lineJoin = 'round'); for (let k = 0; k < 7; k++) { const x = w * (0.05 + 0.13 * k), a = w * 0.1, y = h * (0.3 + 0.12 * r()), b = h * 0.38; g.beginPath(), g.moveTo(x, y), g.lineTo(x + a * r(), y + b * 0.4), g.lineTo(x + a * 0.2, y + b), g.lineTo(x + a, y + b * (0.7 + 0.3 * r())), g.lineTo(x + a * 0.7, y + b * 0.3), g.lineTo(x + a, y - b * 0.1), g.closePath(), (g.strokeStyle = '#2a2a2e'), (g.lineWidth = 9), g.stroke(), (g.fillStyle = k < 3 ? '#7fb0b8' : '#cf8f92'), g.fill(); } }] },
  glows: [['N', 3, 1.2, 3, 2.2, 1.6, 1.4], ['N', 11, 1.2, 3, 2, 1.5, 1.1]],
};

const CLOUD = 0xf0ebe0, TRAVERTINE = 0xc7ad92, up = rows(7, 4.5, 2.95);
const zigzag = (g, w, h) => { ground(g, w, h, '#e3ddd0'), (g.strokeStyle = '#2c2b2a'), (g.lineWidth = 4); for (let y = 6; y < h; y += 11) { g.beginPath(); for (let k = 0; k <= 8; k++) g[k ? 'lineTo' : 'moveTo']((w * k) / 8, y + (k % 2) * 5); g.stroke(); } };
const golden = {
  name: 'marni-chalkokondyli golden', at: AT, seed: 30667, levels: 8, gf: 4.5, fh: 2.95, back: 0, first: 1, paint: CLOUD, slab: [0.24, 0xe9e4d8], flats: { rail: 'bars', iron: 0x2b2c33, cloth: false },
  ring: [[-49.7, 23.5, 2], [-46.5, 10.4, 2], [-44.3, 11.1, 2], [-39.4, 6.7, 2], [-45.2, 5.3, 0], [-42.8, -2.5, 1], [-21.7, 1.9, 1], [-21.4, 7.5, 1], [-44.5, 24.7, 0]],
  frames: { N: { wall: 5 }, E: { wall: 6 }, M: { wall: 7 }, toE: { wall: 7, from: [21.3, 2.5], to: [21.3, 1.7] }, toW: { wall: 7, from: [21.24, 1.7], to: [21.24, 2.5] } },
  storeys: { 5: [[8.1, 'blind'], [17.6, 'flats'], [21.55, 'blind']], 6: [[5.61, 'blind']], 7: [[2.6, 'blind'], [20.6, 'flats'], [28.8, 'blind']] },
  plain: ['N', 'E', 'M'].map((f) => [f, 0, null, -0.8, 4.5, 0, TRAVERTINE]),
  panes: [...up.flatMap((y, k) => [['E', 1.3, 2.7, y + 0.02, y + 2.25, 0.05, SHOP, OFFICE, 1, k + 1], ['E', 2.95, 4.35, y + 0.02, y + 2.25, 0.05, SHOP, OFFICE, 1, k + 1], ['N', 18.4, 20.4, y, y + 2.9, 0.04, WINDOW, 0, 1, 1 + (k % 3)], ['M', 0.4, 2.3, y, y + 2.9, 0.04, WINDOW, 0, 1, 1 + (k % 3)]]),
    ['E', 1.25, 4.4, 0.1, 2.6, 0.05, BIG, CAFE], ['N', 0.8, 3.5, 0.2, 2.6, 0.05, BIG, CAFE], ['N', 4.2, 6.8, 0.2, 2.6, 0.05, BIG, CAFE], ['N', 18, 19.4, 0, 2.5, 0.05, DOOR], ['M', 24.1, 27, 0.3, 2.6, 0.05, BIG, CAFE], ['M', 21.1, 23.4, 0.3, 2.6, 0.05, BIG, CAFE], ['M', 16.4, 18, 0, 2.6, 0.05, DOOR], ['M', 9, 12.4, 0.2, 2.6, 0.05, BIG, SMALL], ['M', 4.6, 7.4, 0.2, 2.6, 0.05, BIG, SMALL], ['M', 0.6, 3.6, 0.2, 2.6, 0.05, BIG, OFFICE]],
  boxes: [
    ...up.flatMap((y, k) => (k ? [['E', 1.05, 4.6, y - 0.22, y, 0, 0.75, 0xeae5da]] : [])), ['E', 0.7, 0.95, 4.5, 24.9, 0, 0.12, 0xe6dfd1], ['E', 4.7, 4.95, 4.5, 24.9, 0, 0.12, 0xe6dfd1],
    ...[['E', 0.55, 1.2], ['E', 4.45, 5.1], ['N', 0.05, 0.6], ['N', 3.6, 4.1], ['N', 7, 7.6], ['M', 28.1, 28.7], ['M', 27.1, 27.7], ['M', 23.5, 24], ['M', 20.3, 21], ['M', 15.6, 16.2], ['M', 13, 13.6], ['M', 7.6, 8.4]].map(([f, a, z]) => [f, a, z, -0.8, 4, 0, 0.28, 0xb8987d]),
    ...[2.4, 4, 5.6].map((u) => ['N', 7.9 - u, 9.2 - u, 4.6, 6.1, 0.3, 1.1, 0xcfccc4]),
    ['M', 21.2, 21.34, 7.4, 22.4, 1.62, 1.72, 0x8d918f], ...rows(6, 7.6, 2.95).map((y) => ['M', 21.2, 21.34, y, y + 0.1, 0, 2.5, 0x8d918f]), ['E', 0.9, 4.6, 25.9, 28, -4, -0.6, 0xd2ccbe],
  ],
  sweeps: [{ path: [['M', 0], ['M'], ['E'], ['N', 21.55]], col: 0xe6dccd, profile: [[0, 3.95], [1.7, 4.12], [1.7, 4.44], [0, 4.52]] }, { path: [['M', 0], ['M'], ['E'], ['N', 21.55]], col: 0xe4dfd3, profile: [[0, 25], [1.2, 25.2], [1.2, 25.45], [0, 25.6]] }],
  rails: up.map((y) => ['E', 1.05, 4.6, y, 0.95, 0.72, 'bars', 0x2b2c33]),
  boards: [['E', 1.3, 4.35, 2.75, 3.4, 0.08, 'cafe', 0.35], ['N', 0.8, 5.4, 2.75, 3.4, 0.08, 'cafe', 0.35], ['M', 15.9, 18.6, 2.8, 3.4, 0.08, 'golden', 0.4], ['M', 9, 12, 2.75, 3.25, 0.1, 'amber', 0.3], ['M', 4.7, 7.4, 2.75, 3.25, 0.1, 'amber', 0.3], ['toE', 0, 0.8, 7.4, 22.4, 0.03, 'long', 0.5], ['toW', 0, 0.8, 7.4, 22.4, 0.03, 'long', 0.5],
    ...up.flatMap((y) => [5.4, 6.9].map((u) => ['N', u, u + 0.65, y + 1.5, y + 2.4, 0.04, 'vent'])), ...up.slice(1).map((y) => ['M', 22.2, 22.8, y + 1.3, y + 2, 0.04, 'vent'])],
  pictures: { cafe: [330, 70, (g, w, h) => { ground(g, w, h, '#cdb399'), says(g, 'CAFETERIA-BAR', w / 2 + 2, h * 0.56 + 2, w * 0.94, 'slab', h * 0.6, '#8d765f'), says(g, 'CAFETERIA-BAR', w / 2, h * 0.54, w * 0.94, 'slab', h * 0.6, '#5b5652'); }], golden: plate(270, 60, '#c9b08f', [['Golden City', 0.54, 'brush', 42, '#4d3b28']]), amber: plate(200, 34, '#d3922f', []), long: [36, 690, upright('GOLDEN CITY HOTEL', '#e8eae6', '#1b5e52')], vent: [56, 74, zigzag] },
  glows: [['E', 2.8, 1.2, 3.2, 2.5, 1.9, 1.2], ['M', 17, 1.3, 3, 2.3, 1.8, 1.2]],
};

const HONEY = 0xd9ad63, POST = 0xc2bcaf;
const mart = (g, w, h) => { // the grocers under the arcade: a red band with the trade, crates and bottles
  fade(g, 0, 0, w, h, '#3b3733', '#191716'); const r = dice(12); (g.fillStyle = '#d8d3c8'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#bd2a2c'), g.fillRect(0, h * 0.13, w, h * 0.13), says(g, 'MINI MARKET', w * 0.34, h * 0.198, w * 0.5, 'plain', h * 0.09, '#f3efe8', 800), says(g, 'ΜΑΝΑΒΙΚΗ', w * 0.76, h * 0.198, w * 0.34, 'plain', h * 0.08, '#f3efe8');
  for (const y of [0.42, 0.55]) for (let x = 0.04; x < 0.55; x += 0.035) (g.fillStyle = ['#c23a35', '#e0b13d', '#3f7f58', '#d9d9d4', '#3a62a0'][Math.floor(5 * r())]), g.fillRect(w * x, h * y, w * 0.025, h * 0.09);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#d9792c', '#c9372f', '#8aa83b', '#e5c04a'][k % 4]), g.beginPath(), g.arc(w * (0.05 + 0.6 * r()), h * (0.74 + 0.12 * r()), 5, 0, 7), g.fill();
  (g.fillStyle = '#26508f'), g.fillRect(w * 0.7, h * 0.36, w * 0.13, h * 0.6), (g.fillStyle = '#c12c30'), g.fillRect(w * 0.86, h * 0.36, w * 0.12, h * 0.6), (g.fillStyle = 'rgba(220,235,240,.4)'), g.fillRect(w * 0.715, h * 0.42, w * 0.1, h * 0.44), g.fillRect(w * 0.875, h * 0.42, w * 0.09, h * 0.44);
};
const flank = (g, w, h) => { fade(g, 0, 0, w, h, '#2f2b2a', '#141313'), (g.fillStyle = '#201d1d'), g.fillRect(w * 0.08, 0, w * 0.84, h * 0.24), (g.strokeStyle = '#5b5653'), (g.lineWidth = 3), g.strokeRect(w * 0.34, h * 0.3, w * 0.36, h * 0.68), (g.fillStyle = '#3a1b20'), g.fillRect(w * 0.12, h * 0.3, w * 0.18, h * 0.7); };
const yellow = {
  name: 'marni-chalkokondyli yellow', at: AT, seed: 7130, levels: 8, gf: 4.6, fh: 2.85, back: 1, first: 1, paint: HONEY, slab: [0.25, 0xd4aa66], flats: { rail: 'bars', iron: 0x3f3d3b, cloth: false }, sun: true, worn: 0.2,
  ring: [[-2.7, 15.1, 1], [6.9, 7, 1], [8.3, 6.6, 1], [16.7, 8.6, 0], [13.6, 24.4, 2], [11.6, 24.7, 2], [9.3, 22.3, 2], [6.1, 25.5, 0]],
  frames: { M: { wall: 0 }, C: { wall: 1 }, K: { wall: 2 }, A: { wall: 0, from: [0.84, -3.3], to: [12.56, -3.3] }, B: { wall: 2, from: [0, -3.3], to: [7.8, -3.3] }, last: { wall: 0, from: [12.56, -3.3], to: [12.56, 0] }, side: { wall: 2, from: [0, 0], to: [0, -3.3] } },
  storeys: { 0: [[12.56, 'flats', { deep: 1.4 }]], 1: [[1.46, 'flats', { deep: 1.4 }]], 2: [[3.4, 'blind'], [8.63, 'flats', { deep: 1.4 }]] },
  plain: ['A', 'B', 'last', 'side'].map((f) => [f, 0, null, -0.8, 4.6, 0, 0x8d877c]),
  panes: [...rows(7, 4.6, 2.85).map((y, k) => ['K', 0.7, 2.7, y, y + 2.8, 0.04, WINDOW, 0, 1, 1 + (k % 3)]), ['A', 8.5, 11.4, 0.1, 2.7, 0.05, BIG, MARKET], ['B', 0.6, 3.2, 0.1, 2.7, 0.05, BIG, SMALL]],
  boxes: [
    ...[[0, 0.5], [2.7, 3.2], [5.2, 5.75], [8.3, 8.85], [11.9, 12.5]].map(([a, z]) => ['M', a, z, -0.8, 4.4, -0.55, 0, POST]), ...[[0.1, 0.7], [3.2, 3.7], [5.8, 6.3], [8.1, 8.6]].map(([a, z]) => ['K', a, z, -0.8, 4.4, -0.55, 0, POST]),
    ['M', 0, 12.56, 4.35, 4.6, -0.3, 0, 0xcfa662], ['K', 0, 8.63, 4.35, 4.6, -0.3, 0, 0xcfa662], ['C', 0, 1.46, 4.36, 4.59, -0.3, 0, 0xcfa662], ['K', 5, 5.5, 0, 1.9, 0.5, 0.9, 0xdcb52c], ['K', 3.6, 8.3, 4.75, 5.6, 1.44, 1.62, 0x3f5a35],
  ],
  floors: [['M', [[-0.6, 0], [12.56, 0], [12.56, -3.35], [0.8, -3.35]], 4.58, false, 0xcfc6b4], ['K', [[0, 0], [9.2, 0], [7.8, -3.35], [0, -3.35]], 4.575, false, 0xcfc6b4]],
  cloths: [['K', 3.8, 8.4, 9.95, 1.5, 0.9, 0x2f7f6b]],
  boards: [['A', 0.1, 3.9, 0, 3.4, 0.05, 'mart', 0.35], ['A', 4.2, 7.3, 0, 3.6, 0.05, 'flank'], ['A', 8.5, 11.4, 2.75, 3.7, 0.1, 'super', 0.35], ['B', 3.5, 5.3, 3.45, 4.2, 0.05, 'pantry'], ['B', 3.5, 7.6, 0, 3.4, 0.05, 'mart', 0.35], ['K', 5.85, 6.25, 0.6, 2.6, 0.02, 'post'], ['M', 2.75, 3.15, 0.6, 2.6, 0.02, 'post']],
  rails: [['M', 0.6, 5.6, -0.1, 0.95, 3.6, 'bars', 0x2e2c2a], ['M', 6.6, 12.2, -0.1, 0.95, 3.6, 'bars', 0x2e2c2a]],
  pictures: { pantry: plate(190, 78, '#6b655d', [['ΠΑΝΤΟΠΩΛΕΙΟ', 0.6, 'plain', 25, '#d8cdbb']]), mart: [360, 310, mart], flank: [230, 267, flank], super: [280, 95, (g, w, h) => { ground(g, w, h, '#e9e6df'), (g.fillStyle = '#b8242a'), g.fillRect(0, 0, w * 0.2, h), g.fillRect(w * 0.8, 0, w * 0.2, h), says(g, 'SUPER', w / 2, h * 0.3, w * 0.5, 'plain', h * 0.38, '#26262a', 800), says(g, 'MARKET', w / 2, h * 0.7, w * 0.54, 'plain', h * 0.38, '#26262a', 800); }],
    post: [44, 210, (g, w, h) => { ground(g, w, h, '#ddd9ce'), (g.fillStyle = '#c6312f'); for (const y of [0.05, 0.38, 0.7]) g.fillRect(4, h * y, w - 8, h * 0.13); (g.fillStyle = '#3f8a5a'), g.beginPath(), g.arc(w / 2, h * 0.28, 12, 0, 7), g.arc(w / 2, h * 0.6, 12, 0, 7), g.fill(); }] },
  street: [['mulberry', 'M', 3.7, 3, 1.1], ['mulberry', 'M', 8.9, 2.8, 1.25], ['mulberry', 'M', 13.4, 3, 1.25], ['mulberry', 'M', 18.6, 3, 1.05], ['mulberry', 'M', 24.2, 3, 1.05]],
  glows: [['A', 2, 1.3, 3.4, 2.2, 1.7, 1.3], ['A', 10, 1.3, 3, 2.2, 1.7, 1.3], ['B', 5.6, 1.3, 3, 2.2, 1.7, 1.3]],
};

const SLATE = 0x9a9a9c, SILVER = 0xa8a6a2;
const taxi = {
  name: 'marni-chalkokondyli taxi', at: AT, seed: 7129, levels: 9, gf: 4.5, fh: 2.55, back: 0, first: 99, paint: SILVER, slab: [0.2, 0xb5b3ae], worn: 0.5,
  ring: [[16.7, 8.6, 1], [22.9, 9.8, 1], [22.2, 13.4, 1], [24.3, 14, 1], [22, 26.1, 2], [13.6, 24.4, 0]],
  frames: { K: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, F: { wall: 3 }, I: { wall: 0, from: [0, -3.4], to: [6.32, -3.4] }, r: { wall: 0, from: [6.3, -3.4], to: [6.3, 0] } },
  storeys: { 0: [[6.32, 'blind']], 1: [[3.67, 'blind']], 2: [[2.18, 'blind']], 3: [[12.32, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.5, 0, 0x77736c], ['r', 0, null, -0.8, 4.5, 0, 0x8a867e], ['S', 0, null, -0.8, 4.5, 0, SILVER], ['F', 0, null, -0.8, 4.5, 0, 0x8a867e]],
  panes: [...rows(8, 4.5, 2.55).flatMap((y, k) => [['K', 0.7, 5.6, y + 0.85, y + 2.05, 0.05, BIG, OFFICE, 2, k + 1], ['F', 0.6, 11.7, y, y + 2.5, 0.04, WINDOW, 0, 4, 1 + (k % 4)], ['E', 0.8, 2.9, y, y + 2.5, 0.04, WINDOW, 0, 1, 1 + (k % 3)]]), ['I', 3.4, 5.6, 0, 2.6, 0.05, BIG, SMALL], ['F', 1, 4.4, 0.2, 2.9, 0.05, BIG, SMALL], ['F', 6, 7.4, 0, 2.7, 0.05, DOOR], ['F', 8.4, 11.6, 0.2, 2.9, 0.05, BIG, SMALL]],
  boxes: [
    ...rows(8, 4.5, 2.55).flatMap((y) => [['K', 0.2, 6.15, y - 0.12, y + 0.12, 0, 0.2, 0xbbb8b1], ['K', 0.6, 5.7, y + 0.2, y + 0.8, 0, 0.07, SLATE], ...[0.7, 1.92, 3.14, 4.36, 5.53].map((u) => ['K', u, u + 0.09, y + 0.85, y + 2.05, 0.05, 0.12, 0xe6e6e1])]),
    ['K', 0, 0.45, -0.8, 24.9, -0.5, 0.12, 0xb5b3ad], ['K', 5.9, 6.32, -0.8, 24.9, -0.5, 0.12, 0xb5b3ad], ['E', 3.2, 3.67, -0.8, 4.4, -0.4, 0.05, 0xb5b3ad], ['E', 0, 0.5, -0.8, 4.4, -0.4, 0.05, 0xb5b3ad], ['K', 0, 6.32, 24.75, 25, 0, 0.3, 0xbbb8b1], ['K', 4.4, 5.1, 14.5, 15, 0.1, 0.5, 0xd6d4cd],
  ],
  floors: [['K', [[0, 0], [6.32, 0], [6.32, -3.45], [0, -3.45]], 4.47, false, 0xa09c93]],
  boards: [['K', 0.05, 6.28, 3.45, 4.4, 0.15, 'taxi', 0.15], ['K', 0.02, 0.43, 0, 2, 0.14, 'mint'], ['K', 5.92, 6.3, 0, 2, 0.14, 'mint'], ['I', 0.3, 3.1, 0, 2.9, 0.05, 'shut']],
  pictures: { taxi: [620, 96, (g, w, h) => { ground(g, w, h, '#b9a097'), says(g, 'TAXI', w * 0.17, h * 0.36, w * 0.3, 'fat', h * 0.62, '#42457c'), says(g, 'από το 1958', w * 0.9, h * 0.28, w * 0.16, 'slab', h * 0.2, '#42457c'), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ - ΑΝΤΑΛΛΑΓΕΣ', w * 0.27, h * 0.83, w * 0.5, 'plain', h * 0.2, '#42457c'), (g.fillStyle = '#6a6b92'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.36 + 0.055 * k), h * 0.26, w * 0.04, h * 0.2); g.fillRect(w * 0.58, h * 0.8, w * 0.38, 4), (g.strokeStyle = '#7d6a66'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); }],
    mint: [40, 180, (g, w, h) => { ground(g, w, h, '#9fc2ae'), (g.fillStyle = '#c94f3d'), g.beginPath(), g.ellipse(w / 2, h * 0.45, 12, 32, 0, 0, 7), g.fill(), (g.fillStyle = '#6d8f7f'), g.fillRect(0, h * 0.86, w, h * 0.14); }], shut: [190, 197, (g, w, h) => { ground(g, w, h, '#7d7a75'); (g.fillStyle = '#5d5a56'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); const r = dice(19); (g.strokeStyle = 'rgba(70,110,150,.8)'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.6); for (let k = 0; k < 9; k++) g.lineTo(w * (0.15 + 0.09 * k), h * (0.4 + 0.35 * r())); g.stroke(); }] },
  glows: [['F', 3, 1.2, 2.6, 1.8, 1.6, 1.3]],
};

const TILE = 0xeeefea, PIER = 0x2f7d68, BRICK = 0xa8623f, high = rows(7, 5.2, 2.65);
const agency = {
  name: 'marni-chalkokondyli agency', at: AT, seed: 11484, levels: 8, gf: 5.2, fh: 2.65, back: 0, first: 99, paint: TILE, slab: [0.2, 0xe2e3dd], worn: 0.15,
  ring: [[48.2, 3.1, 1], [40.8, 1.9, 1], [41.7, -2.5, 1], [37.6, -2.8, 1], [39.9, -16.6, 1], [46.5, -21.4, 0], [49.4, -17.2, 2], [46.3, -15.3, 2], [45.3, -10.3, 2], [50.9, -9.3, 0]],
  frames: { S: { wall: 0 }, V: { wall: 1 }, T: { wall: 2 }, W: { wall: 3 }, M: { wall: 4 }, A: { wall: 3, from: [0, -3], to: [13.99, -3] }, e1: { wall: 3, from: [0, 0], to: [0, -3] }, e2: { wall: 3, from: [13.95, -3], to: [13.95, 0] } },
  storeys: { 0: [[7.5, 'flats']], 1: [[4.49, 'blind']], 2: [[4.11, 'blind']], 3: [[13.99, 'blind']], 4: [[8.16, 'blind']] },
  plain: [...['S', 'V', 'T', 'M'].map((f) => [f, 0, null, -0.8, 5.2, 0, 0xcfd0ca]), ['A', 0, null, -0.8, 5.2, 0, 0x55514d], ['e1', 0, null, -0.8, 5.2, 0, 0xb9b8b1], ['e2', 0, null, -0.8, 5.2, 0, 0xcfd0ca]],
  panes: [...high.flatMap((y, k) => [['W', 0.2, 12.1, y + 0.95, y + 2.05, 0.04, BIG, OFFICE, 4, k + 1], ['M', 2.6, 7.9, y + 0.95, y + 2.05, 0.04, BIG, OFFICE, 2, k + 1]]), ['A', 0.5, 3.4, 0, 3, 0.05, BIG, SMALL], ['A', 9.2, 12.6, 0.1, 2.9, 0.05, BIG, SMALL], ['M', 1, 7, 0.2, 3, 0.05, BIG, SMALL, 2], ['S', 1, 6, 0.2, 3, 0.05, BIG, OFFICE, 2], ['V', 0.6, 3.8, 5.9, 7.5, 0.04, BIG, OFFICE, 1, 1], ['T', 0.5, 3.5, 5.9, 7.5, 0.04, BIG, OFFICE, 1, 1]],
  boxes: [
    ...high.flatMap((y) => [['W', 0, 12.1, y - 0.5, y + 0.85, 0, 0.35, TILE], ['M', 2.5, 8.16, y - 0.5, y + 0.85, 0, 0.35, TILE]]), ['W', 0, 12.1, 23.25, 23.9, 0, 0.35, TILE], ['M', 2.5, 8.16, 23.25, 23.9, 0, 0.35, TILE],
    ...[0.35, 5.8, 11.6].map((u) => ['W', u, u + 0.6, 4.75, 24.1, 0, 0.5, PIER]), ['M', 5.2, 5.6, 4.75, 24.1, 0, 0.5, PIER], ['M', 0, 2.5, 5.2, 24.1, 0, 0.42, BRICK],
    ...[[0, 0.5], [3.1, 4.6], [7.5, 9.1], [12.9, 13.95]].map(([a, z]) => ['W', a, z, -0.8, 4.7, -0.6, 0, 0xcdd0d2]),
  ],
  floors: [['W', [[0, 0], [13.99, 0], [13.99, -3.05], [0, -3.05]], 5.17, false, 0xb9b8b1]],
  boards: [['W', 7.4, 12.95, 3.2, 4.72, 0.04, 'travel', 0.35], ['A', 9.2, 12.6, 2.95, 4, 0.08, 'barber', 0.2], ['A', 3.9, 8.6, 0, 2.8, 0.05, 'bags', 0.15]],
  pictures: { travel: [470, 128, (g, w, h) => { ground(g, w, h, '#4a1f2b'), says(g, 'BONUS', w * 0.17, h * 0.2, w * 0.28, 'plain', h * 0.28, '#dcd9d4', 500), says(g, 'AOSTA TRAVEL', w * 0.76, h * 0.18, w * 0.4, 'plain', h * 0.17, '#dcd9d4'), says(g, 'ΑΕΡΟΠΟΡΙΚΑ ΚΑΙ ΑΚΤΟΠΛΟΪΚΑ ΕΙΣΙΤΗΡΙΑ', w / 2, h * 0.5, w * 0.94, 'plain', h * 0.16, '#f1efea'), says(g, 'ΚΡΑΤΗΣΕΙΣ ΞΕΝΟΔΟΧΕΙΩΝ - CHARTER', w / 2, h * 0.68, w * 0.9, 'plain', h * 0.15, '#f1efea'), (g.fillStyle = '#b5232f'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#e9dcd8'), g.fillRect(w * 0.08, h * 0.88, w * 0.3, 5), g.fillRect(w * 0.62, h * 0.88, w * 0.3, 5); }],
    barber: plate(300, 92, '#232c47', [['The Barber', 0.36, 'lady', 42, '#b8574a'], ['AND WOMANS SHOP', 0.78, 'plain', 20, '#d9d6cf']]), bags: [330, 196, (g, w, h) => { fade(g, 0, 0, w, h, '#2e2a28', '#141211'); const r = dice(27); for (const y of [0.45, 0.68, 0.96]) for (let x = 0.01; x < 0.93; x += 0.085) { const b = h * (0.14 + 0.06 * r()), X = w * x, a = w * 0.07; (g.fillStyle = ['#a02c34', '#2d3036', '#6b4a35', '#3a5f87', '#7a5b8a', '#1f8b8f'][Math.floor(6 * r())]), g.fillRect(X, h * y - b, a, b), (g.strokeStyle = 'rgba(220,215,205,.5)'), (g.lineWidth = 2), g.strokeRect(X + a * 0.3, h * y - b - 6, a * 0.4, 6); } }] },
  glows: [['A', 11, 1.3, 3, 1.8, 1.6, 1.4], ['A', 6, 1.3, 3, 2, 1.7, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_21': { 8180: leather }, '14_22': { 8181: museum, 30667: golden, 7130: yellow, 7129: taxi, 11484: agency } };
