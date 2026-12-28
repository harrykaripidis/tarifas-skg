// Προπυλαίων with Ροβέρτου Γκάλλι and Καλλισπέρη. Measured on Mapillary 1142308461435437, 878385671192202, 1258644772756257, 2001617357065044, 726297596480229, 1487620412295137 (November 2025),
// 25660290223564568 and 1924682261735025 (December 2025), and 110400794862796 (February 2022) for the flats beside the restaurant.
// The map puts the walls of the restaurant and of the low house one to two metres too far into the street: two photos of each corner cross behind them, so their rings are set back.
import { BIG, DOOR, SMALL, ground, says } from './draw.js';

const AT = [-900, 701];
const shutters = (leaf, dark, frame) => (g, w, h) => {
  ground(g, w, h, frame); const e = w * 0.06, b = (w - 2 * e) / 2;
  for (const x of [e, e + b]) { (g.fillStyle = leaf), g.fillRect(x + 1, e, b - 2, h - 2 * e), (g.fillStyle = dark); for (let y = e * 2; y < h - e * 2; y += 6) g.fillRect(x + b * 0.14, y, b * 0.72, 2.5); }
};
const roller = (g, w, h) => { ground(g, w, h, '#d9d3c4'); (g.fillStyle = '#a89f8d'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); (g.strokeStyle = '#8d8475'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

const LILAC = 0xc2c5d0, SLATE = 0x69717a, IRON = 0x25272a;
const sign = (word, size) => (g, w, h) => { ground(g, w, h, '#2f2b27'), (g.fillStyle = '#cdb58a'), g.fillRect(6, 6, w - 12, h - 12); says(g, word, w / 2, h * 0.45, w * 0.7, 'slab', h * size, '#1f1b18', 800); (g.fillStyle = '#5e4d36'), g.fillRect(w * 0.36, h * 0.8, w * 0.28, 3); };
function cash(g, w, h) {
  ground(g, w, h, '#1b3f8f'); (g.fillStyle = '#f0bd22'), g.fillRect(w * 0.12, h * 0.03, w * 0.76, h * 0.13), says(g, 'ATM', w * 0.66, h * 0.1, w * 0.4, 'plain', h * 0.07, '#1d2a4a');
  (g.fillStyle = '#d5d8da'), g.fillRect(w * 0.14, h * 0.2, w * 0.72, h * 0.52), says(g, 'ATM', w * 0.5, h * 0.27, w * 0.6, 'plain', h * 0.1, '#1b3f8f', 800);
  (g.fillStyle = '#4c5257'), g.fillRect(w * 0.22, h * 0.34, w * 0.56, h * 0.34), (g.fillStyle = '#9fb4bd'), g.fillRect(w * 0.32, h * 0.38, w * 0.32, h * 0.12), (g.fillStyle = '#1c1e20'), g.fillRect(w * 0.3, h * 0.56, w * 0.4, h * 0.05);
  (g.fillStyle = '#d8ae4a'), g.fillRect(w * 0.26, h * 0.76, w * 0.48, h * 0.1), says(g, 'ATM', w * 0.5, h * 0.81, w * 0.4, 'plain', h * 0.07, '#4a3a18'), (g.fillStyle = '#e8edf2'), g.beginPath(), g.arc(w * 0.5, h * 0.92, h * 0.035, 0, 7), g.fill();
}
function street(g, w, h) { ground(g, w, h, '#e6e9ee'), (g.fillStyle = '#1f3f86'), g.fillRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.2, w * 0.8, 'plain', h * 0.16, '#fff'), says(g, 'ΡΟΒΕΡΤΟΥ ΓΚΑΛΛΙ', w / 2, h * 0.48, w * 0.88, 'plain', h * 0.2, '#fff'), says(g, 'ROVERTOU GALLI', w / 2, h * 0.78, w * 0.8, 'plain', h * 0.14, '#fff'); }
function terrace(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#8fa5a6'), f.addColorStop(1, '#4d6462'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,235,235,.16)'); for (const x of [0.06, 0.45, 0.72]) g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * (x + 0.08), 0), g.lineTo(w * (x + 0.15), 0), g.lineTo(w * (x + 0.07), h), g.fill();
  (g.fillStyle = '#2c3335'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h); g.fillRect(0, 0, w, 10), g.fillRect(0, h - 8, w, 8);
}
function door(g, w, h) { ground(g, w, h, '#4c5359'), (g.fillStyle = '#23282b'), g.fillRect(w * 0.34, h * 0.05, w * 0.6, h * 0.9), (g.fillStyle = 'rgba(190,200,200,.14)'), g.fillRect(w * 0.42, h * 0.1, w * 0.2, h * 0.8), (g.fillStyle = '#e9e2b8'), g.fillRect(w * 0.6, h * 0.34, w * 0.14, h * 0.09), (g.fillStyle = '#b9bec0'), g.fillRect(w * 0.08, h * 0.38, w * 0.17, h * 0.13), (g.fillStyle = '#4c5359'), g.fillRect(w * 0.63, h * 0.05, 5, h * 0.9); }
const pane = (g, w, h) => { ground(g, w, h, '#59616a'); for (const x of [0.07, 0.37, 0.67]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#b6c3c9'), f.addColorStop(1, '#4a565c'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.26, h * 0.9); } };
const pot = (f, u, o, col) => [[f, u, o, 0.27, -0.3, 0.5, col], [f, u, o, 0.04, 0.5, 1.1, 0x4f4032]];

// A rail cannot be curved: three short fronts follow the edge of the round balcony.
const edge = (deg) => [8.3 + 3.25 * Math.sin((deg * Math.PI) / 180), -2.2 + 3.25 * Math.cos((deg * Math.PI) / 180)];
const bend = Object.fromEntries([0, 19, 38].map((a, k) => [`G${k}`, { wall: 2, from: edge(a), to: edge(a + 19) }]));
const strofi = {
  name: 'propylaion-gkalli strofi', at: AT, seed: 12428, levels: 3, gf: 5, fh: 3.55, back: 0, first: 1, paint: LILAC, slab: [0.2, 0xb4b8c2],
  ring: [[-11.2, 0.6, 1], [-5.6, 4.25, 1], [-4.6, 6.1, 1], [-4.4, 14.4, 2], [-11.1, 13.2, 0], [-15.2, 9.4, 0]],
  frames: { P: { wall: 0 }, C: { wall: 1 }, K: { wall: 2 }, ...bend }, panes: [],
  storeys: { 0: [[6.68, 'blind']], 1: [[2.1, 'blind']], 2: [[8.3, 'blind']], 3: [[6.81, 'blind']] },
  plain: [['P', 0, null, -0.8, 5, 0, LILAC], ['C', 0, null, -0.8, 5, 0, LILAC], ['K', 0, null, -0.8, 5, 0, LILAC]],
  rounds: [
    ['K', 8.3, -2.2, 2.2, -0.8, 9, LILAC, 0, 57, null], ['K', 8.3, -2.2, 2.24, -0.8, 1.1, SLATE, 0, 57], ['K', 8.3, -2.2, 2.25, 1.35, 3.4, 0x4f565b, 7, 43], ['K', 8.3, -2.2, 2.28, 1.45, 3.3, 0x7d8587, 10, 24], ['K', 8.3, -2.2, 2.28, 1.45, 3.3, 0x7d8587, 26, 40], ['K', 8.3, -2.2, 2.2, 9, 12.9, 0x647a79, 0, 57],
    ['K', 8.3, -2.2, 3.3, 4.55, 5.25, 0x8d939d, 0, 57],
    ...pot('K', 6, 0.6, 0x4f565b), ...pot('K', 8.9, 0.5, 0x4f565b), ...pot('P', 1, 0.7, 0xa0573a), ...pot('P', 2.45, 0.7, 0xa0573a), ...pot('P', 6.45, 0.7, 0xa0573a),
  ],
  boxes: [
    ['P', 0, 2.5, -0.8, 1.1, 0, 0.04, SLATE], ['K', 0, 8.3, -0.8, 1.1, 0, 0.04, SLATE], ['P', 2.5, 6.6, -0.8, 3.3, 0, 0.05, 0x565e66], ['P', 3, 6.5, -0.6, 0.16, 0.05, 0.75, 0xcfcac0], ['P', 2.2, 6.6, 3.3, 3.45, 0, 0.95, 0x4a5058],
    ['P', 0, 2.5, 4.55, 5.25, 0, 1.1, 0x8d939d], ['K', 7.4, 8.3, 4.55, 5.25, 0, 1.1, 0x8d939d], ['K', 3.8, 7.4, 4.6, 9, 0, 0.7, LILAC], ['K', 1.1, 3.1, 4.75, 4.95, 0, 0.75, 0xb4b8c2],
    ['P', 0, 6.68, 8.95, 9.15, 0, 0.15, 0x3a4143], ['K', 0, 8.3, 8.95, 9.15, 0, 0.15, 0x3a4143], ['P', 0, 6.68, 12.85, 13.05, 0, 0.2, 0x3a4143], ['K', 0, 8.3, 12.85, 13.05, 0, 0.2, 0x3a4143],
  ],
  rails: [...Object.keys(bend).map((k) => [k, 0, 1.07, 5.25, 0.75, 0, 'bars', IRON]), ['P', 0, 2.5, 5.25, 0.75, 1.08, 'bars', IRON], ['K', 7.4, 8.3, 5.25, 0.75, 1.08, 'bars', IRON], ['K', 1.1, 3.1, 4.95, 0.95, 0.72, 'bars', IRON]],
  boards: [
    ['P', 0.2, 1.8, 1.35, 3.2, 0.06, 'leaf'], ['K', 1.2, 2.5, 1.6, 3.4, 0.06, 'leaf'], ['K', 4.5, 6, 1.5, 3.3, 0.06, 'leaf'], ['K', 1.2, 1.95, -0.1, 1.05, 0.07, 'leaf'], ['K', 4.7, 5.5, 0.35, 0.8, 0.07, 'leaf'],
    ['P', 1.9, 2.45, 2.75, 3.2, 0.07, 'street'], ['P', 3.1, 4.25, 0.16, 2.95, 0.09, 'cash', 0.35], ['P', 4.25, 6.4, 0.16, 2.95, 0.09, 'door', 0.12], ['P', 3.5, 5.3, 3.85, 4.7, 0.12, 'strofi', 0.3], ['P', 0, 2.3, 8, 8.8, 0.12, 'greek', 0.3],
    ['P', 0.1, 1.5, 5.25, 7.6, 0.05, 'pane', 0.12], ['P', 3.7, 5.5, 5.8, 7.5, 0.05, 'pane', 0.12], ['K', 4.9, 6.4, 5.7, 7.5, 0.75, 'pane', 0.12], ['K', 1.4, 2.4, 4.95, 7.3, 0.05, 'pane'],
    ['P', 0, 6.68, 9.15, 12.85, 0.06, 'terrace', 0.08], ['K', 0, 8.3, 9.15, 12.85, 0.06, 'terrace', 0.08],
  ],
  pictures: { leaf: [150, 180, shutters('#8f9698', '#666d70', '#565d62')], street: [130, 100, street], cash: [130, 300, cash], door: [230, 300, door], strofi: [230, 110, sign('strofi', 0.46)], greek: [250, 90, sign('στροφή', 0.46)], pane: [140, 170, pane], terrace: [480, 220, terrace] },
  street: [['clear', 'P', 3, 1.5, 3, 'stuff'], ['clear', 'K', 3, 2, 3.5, 'stuff'], ['clear', 'K', 7.5, 3, 3.5, 'stuff'], ['clear', 'K', 5.5, 4, 3.2], ['orange', 'K', 6, 0.6, 0.4], ['orange', 'K', 8.9, 0.5, 0.4], ['orange', 'P', 1, 0.7, 0.4], ['orange', 'P', 2.45, 0.7, 0.4], ['orange', 'P', 6.45, 0.7, 0.35], ['palm', 'K', 0.3, 0.6, 0.3]],
  glows: [['P', 4.6, 1, 3.1, 2, 2, 1]],
};

const PINK = 0xe2b49c, GREY = 0xb4b9bd, FOOT = 0x91969b, TILE = 0xa85a3c;
function grille(g, w, h) {
  ground(g, w, h, '#e6e4dd'), (g.fillStyle = '#3a2a22'), g.fillRect(w * 0.15, h * 0.08, w * 0.7, h * 0.84), (g.fillStyle = '#54402f'); for (let y = h * 0.12; y < h * 0.88; y += 8) g.fillRect(w * 0.18, y, w * 0.28, 3), g.fillRect(w * 0.54, y, w * 0.28, 3);
  (g.strokeStyle = '#bdb9ae'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k <= 5; k++) g.moveTo(w * (0.17 + 0.132 * k), h * 0.07), g.lineTo(w * (0.17 + 0.132 * k), h * 0.93); for (const y of [0.22, 0.5, 0.78]) g.moveTo(w * 0.15, h * y), g.lineTo(w * 0.85, h * y); g.stroke();
}
function entry(g, w, h) { ground(g, w, h, '#3b231a'); (g.fillStyle = '#5a382a'), g.fillRect(w * 0.1, h * 0.18, w * 0.36, h * 0.78), g.fillRect(w * 0.54, h * 0.18, w * 0.36, h * 0.78), (g.fillStyle = '#17120f'), g.fillRect(w * 0.16, h * 0.24, w * 0.24, h * 0.36), g.fillRect(w * 0.6, h * 0.24, w * 0.24, h * 0.36); }
const tiles = (g, w, h) => { ground(g, w, h, '#a4553a'); for (let x = 0; x < w; x += 10) (g.fillStyle = '#c87f5c'), g.fillRect(x + 2, 0, 4, h), (g.fillStyle = '#6d3424'), g.fillRect(x + 8, 0, 2, h); (g.fillStyle = 'rgba(60,25,15,.5)'), g.fillRect(0, h - 4, w, 4); };
// A hipped roof out of strips, each shorter than the one below it: a board can lean but not be cut aslant.
const hip = [0, 1, 2, 3, 4].flatMap((k) => { const y = 4.2 + 0.22 * k, o = 0.4 - 0.6 * k; return [['S', o * -1, 8.9, y, y + 0.22, o, 'tiles', 0, 0.6], ['W', 5.1, 10.2 + o, y, y + 0.22, o, 'tiles', 0, 0.6]]; });
const low = {
  name: 'propylaion-gkalli low', at: AT, seed: 7199, levels: 1, gf: 3.25, fh: 3, back: 0, first: 1, paint: GREY, slab: [0.2, 0xd8d6cf], // 0.95 m of parapet, which the game sets on top, brings the wall up to the eaves at 4.2
  ring: [[14.8, -17.8, 0], [15, -7.7, 1], [6.1, -7.6, 1], [4.8, -17.7, 2]],
  frames: { S: { wall: 1 }, W: { wall: 2 } }, storeys: {}, panes: [],
  plain: [['S', 0, null, -0.8, 3.25, 0, GREY, 0.35], ['W', 0, 5.05, -0.8, 3.25, 0, PINK], ['W', 5.05, null, -0.8, 3.25, 0, GREY, 0.3]],
  boxes: [
    ['S', 0, 8.9, -0.8, 1.2, 0, 0.03, FOOT], ['W', 5.05, 10.18, -0.8, 1.2, 0, 0.03, FOOT], ['S', -0.3, 8.9, 4, 4.2, 0, 0.3, 0xdad8d2], ['W', 5.05, 10.45, 4, 4.19, 0, 0.3, 0xdad8d2],
    ['W', 0, 5.05, 3.24, 5, -8, 0.03, PINK], ['W', 0, 5.05, 5, 5.08, -8, 0.05, 0xc99c86], ['S', 2.6, 8.9, 4.2, 5.28, -7, -2.62, TILE],
    ['S', -0.8, 0.5, 0.15, 1.1, 2.9, 3.8, 0x2456a0], ['S', -0.82, 0.52, 1.1, 1.22, 2.88, 3.82, 0x1c478a], ...[0.65, 2.05].flatMap((u) => [['S', u, u + 1.25, 0.15, 1.1, 2.9, 3.8, 0x24292a], ['S', u - 0.02, u + 1.27, 1.1, 1.22, 2.88, 3.82, 0x1f6b43]]),
  ],
  boards: [['S', 1.5, 2.9, 1.15, 3.4, 0.06, 'grille'], ['S', 4.5, 5.9, 1.15, 3.4, 0.06, 'grille'], ['S', 7.3, 8.7, 1.15, 3.4, 0.06, 'grille'], ['W', 6.9, 8.3, 1.15, 3.4, 0.06, 'grille'], ['W', 0.1, 1.2, 1.3, 3.1, 0.05, 'grille'], ['W', 2.55, 3.45, 0, 3, 0.05, 'entry'], ...hip],
  pictures: { grille: [130, 208, grille], entry: [90, 260, entry], tiles: [480, 40, tiles] },
  street: [['clear', 'S', 11, 4, 2.5, 'tree'], ['mulberry', 'S', 3.8, 2.5, 1.15]],
};

const IVORY = 0xd9d3bd, TRIM = 0xe6e2d4;
function leaves(g, w, h) { ground(g, w, h, '#e9e5d8'), (g.fillStyle = '#b9b39f'), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.92); (g.fillStyle = '#8b8573'); for (let y = h * 0.09; y < h * 0.93; y += 7) g.fillRect(w * 0.18, y, w * 0.29, 3), g.fillRect(w * 0.53, y, w * 0.29, 3); (g.fillStyle = '#4c483d'), g.fillRect(w * 0.49, h * 0.05, w * 0.02, h * 0.92); }
function portal(g, w, h) { ground(g, w, h, '#c3bfae'), (g.fillStyle = '#5b6260'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.22); for (const x of [0.1, 0.52]) (g.fillStyle = '#aaa694'), g.fillRect(w * x, h * 0.3, w * 0.38, h * 0.68), (g.fillStyle = '#3f4543'), g.fillRect(w * (x + 0.08), h * 0.36, w * 0.22, h * 0.34); }
const old = {
  name: 'propylaion-gkalli old', at: AT, seed: 7206, levels: 2, gf: 5, fh: 4, back: 0, first: 1, paint: IVORY, slab: [0.2, TRIM],
  ring: [[14.8, -17.8, 2], [20.3, -17.8, 2], [20.4, -13.6, 2], [26, -13.7, 0], [26.2, -7.8, 1], [15, -7.7, 0]],
  frames: { V: { wall: 4 } }, panes: [], storeys: { 0: [[5.5, 'blind']], 1: [[4.2, 'blind']], 2: [[5.6, 'blind']], 4: [[11.2, 'blind']] },
  plain: [['V', 0, null, -0.8, 5, 0, IVORY]],
  boxes: [
    ['V', 0, 4.6, -0.8, 1.5, 0, 0.06, 0xd2ccb7], ['V', 6.6, 11.2, -0.8, 1.5, 0, 0.06, 0xd2ccb7], ['V', 0, 4.6, 1.5, 1.65, 0, 0.14, TRIM], ['V', 6.6, 11.2, 1.5, 1.65, 0, 0.14, TRIM],
    ['V', 0, 11.2, 9.05, 9.25, 0, 0.3, TRIM], ['V', 0, 11.2, 9.25, 9.45, 0, 0.5, TRIM], ...[0, 5.2, 10.6].map((u) => ['V', u, u + 0.6, 9.9, 10.4, -0.5, 0.05, TRIM]),
    ...[1.6, 8.2].flatMap((u) => [['V', u - 0.1, u + 1.5, 4.55, 4.7, 0, 0.22, TRIM], ['V', u - 0.1, u + 1.5, 5.45, 5.6, 0, 0.22, TRIM], ['V', u - 0.1, u + 1.5, 8.2, 8.35, 0, 0.22, TRIM]]),
    ['V', 4.7, 4.95, -0.8, 3.9, 0, 0.16, TRIM], ['V', 6.25, 6.5, -0.8, 3.9, 0, 0.16, TRIM], ['V', 4.6, 6.6, 3.9, 4.15, 0, 0.28, TRIM], ['V', 4.1, 7.1, 4.95, 5.15, 0, 1, 0xcfc9b8], ['V', 4.4, 4.7, 4.5, 4.95, 0, 0.8, TRIM], ['V', 6.5, 6.8, 4.5, 4.95, 0, 0.8, TRIM],
    ['V', 0.4, 1.2, 1.75, 2.35, 0, 0.35, 0xdcdad2], ['V', 2.3, 3.1, 1.75, 2.35, 0.08, 0.4, 0xdcdad2],
  ],
  rails: [['V', 4.1, 7.1, 5.15, 0.95, 0.96, 'ornate', 0x2a2a28]],
  boards: [...[1.6, 8.2].flatMap((u) => [['V', u, u + 1.4, 2.4, 4.55, 0.06, 'leaves'], ['V', u, u + 1.4, 5.6, 8.2, 0.06, 'leaves']]), ['V', 4.95, 6.25, 5.15, 8.1, 0.06, 'leaves'], ['V', 4.95, 6.25, 0, 3.9, 0.06, 'portal']],
  pictures: { leaves: [130, 220, leaves], portal: [130, 390, portal] },
  street: [['clear', 'V', 2, 3.5, 3, 'tree'], ['mulberry', 'V', 9.4, 2.7, 1.1]],
};

const CREAM = 0xd6d2c9, SAND = 0xb7ab98;
function goods(g, w, h) { // what hangs before the shop is known only by its colours: the tree hides the rest
  ground(g, w, h, '#e9e7e1'); (g.fillStyle = '#b9b4a8'), g.fillRect(w * 0.03, h * 0.25, w * 0.26, h * 0.3), (g.fillStyle = '#23231f'), g.fillRect(w * 0.32, h * 0.26, w * 0.27, h * 0.7); const c = ['#6f8f5a', '#c9b27a', '#9c5a40', '#d8d4c4'];
  for (let k = 0; k < 24; k++) (g.fillStyle = c[(k * 7) % 4]), g.fillRect(w * (0.34 + 0.06 * (k % 4)), h * (0.31 + 0.105 * ((k / 4) | 0)), w * 0.045, h * 0.07);
  for (let k = 0; k < 18; k++) (g.fillStyle = ['#8fb0c4', '#d9d4c8', '#c98f6a'][k % 3]), g.fillRect(w * (0.62 + 0.05 * (k % 3)), h * (0.3 + 0.11 * ((k / 3) | 0)), w * 0.04, h * 0.09);
  ['#b8323a', '#b8323a', '#274f9c'].forEach((q, k) => ((g.fillStyle = q), g.fillRect(w * (0.26 + 0.2 * k), h * 0.06, w * 0.1, h * 0.13)));
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#eef2f6' : '#2c62ad'), g.fillRect(w * 0.82, h * (0.2 + 0.07 * k), w * 0.14, h * 0.07);
}
const cream = {
  name: 'propylaion-gkalli cream', at: AT, seed: 12429, levels: 3, gf: 4.5, fh: 3.1, back: 0, first: 1, paint: CREAM, slab: [0.24, 0xdedad0],
  ring: [[-24.1, -5.6, 1], [-11, 0.2, 0], [-15.2, 9.4, 0], [-28.6, 3.6, 1]],
  frames: { N: { wall: 0 }, L: { wall: 3 } }, flats: { rail: 'bars', iron: 0xd9d8d2, cloth: false },
  storeys: { 0: [[1.2, 'blind'], [7.4, 'flats'], [13.1, 'flats'], [14.33, 'blind']], 3: [[1.3, 'blind'], [5.8, 'flats'], [10.24, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.5, 0, CREAM, 0.3], ['L', 0, 1.3, -0.8, 4.5, 0, CREAM, 0.3], ['L', 1.3, null, -0.8, 4.5, 0, SAND, 0.3]],
  panes: [['N', 1.4, 3.1, 0.2, 2.9, 0.05, BIG, SMALL], ['N', 7, 8.6, 0.3, 3, 0.05, DOOR]],
  boxes: [['N', 6.8, 8.8, -0.6, 0.15, 0, 0.7, 0xcfcac0], ['N', 6.8, 8.8, 0.15, 0.3, 0, 0.35, 0xcfcac0], ['L', 7, 7.9, 3.3, 3.95, 0, 0.35, 0xd8d8d3], ['L', -0.1, 0.7, 1.9, 2.4, 0.05, 0.15, 0x26282a]],
  boards: [['N', 3.3, 6.7, 0, 2.7, 0.07, 'goods', 0.1], ['N', 9.8, 11.2, 1.4, 3.3, 0.05, 'roller'], ['L', 1.8, 3.2, 1.7, 3.5, 0.05, 'roller'], ['L', 5.1, 6.4, 1.7, 3.5, 0.05, 'roller'], ['L', 8.2, 9.5, 1.7, 3.5, 0.05, 'roller']],
  pictures: { goods: [374, 297, goods], roller: [140, 180, roller] },
  street: [['orange', 'N', 2.3, 7.1, 2.1]],
};

const BUFF = 0xd2ac86, YELLOW = 0xdccb8c;
const lattice = (g, w, h) => { ground(g, w, h, '#e8e4d8'); (g.fillStyle = '#33322e'); for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) g.fillRect(w * (0.08 + 0.22 * k), h * (0.05 + 0.13 * j), w * 0.16, h * 0.09); };
const flats = {
  name: 'propylaion-gkalli flats', at: AT, seed: 18193, levels: 3, gf: 4.1, fh: 3.05, back: 0, first: 1, paint: BUFF, slab: [0.24, 0xe4dfd3],
  ring: [[-13.7, 19.9, 2], [-12, 19.7, 2], [-11.4, 15, 2], [-2.8, 14.4, 1], [-2.5, 19.5, 1], [-2.7, 24, 0], [-14.7, 24.9, 2]],
  frames: { R: { wall: 3 }, Q: { wall: 4 } }, panes: [], flats: { rail: 'bars', iron: 0xe9e6de, cloth: 0xd9d0ba },
  storeys: { 3: [[5.11, 'flats']], 4: [[4.5, 'flats']] },
  plain: [['R', 0, null, -0.8, 4.1, 0, BUFF], ['Q', 0, null, -0.8, 4.1, 0, BUFF]],
  boxes: [['R', 0.9, 5.1, -0.8, 2.2, 0, 0.04, YELLOW], ['Q', 0, 2.6, -0.8, 2.2, 0, 0.04, YELLOW], ['Q', 2.8, 4.5, 2.75, 3, 0, 0.5, 0xd8d4c9], ['Q', 2.8, 3.05, -0.8, 2.75, 0, 0.3, 0xd8d4c9], ['Q', 4.25, 4.5, -0.8, 2.75, 0, 0.3, 0xd8d4c9]],
  boards: [['R', 2, 4.1, 2.3, 3.6, 0.06, 'roller'], ['Q', 0.4, 2.3, 2.3, 3.6, 0.06, 'roller'], ['Q', 3.05, 4.25, 0, 2.75, 0.06, 'lattice']],
  rails: [['R', 0.9, 4.7, 0, 1.1, 0.4, 'bars', 0xb9c0b6]],
  pictures: { roller: [160, 110, roller], lattice: [110, 250, lattice] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_29': { 12428: strofi, 7199: low, 7206: old, 12429: cream, 18193: flats } };
