// Εγνατία between Μπακατσέλου and Πλάτωνος, north side, measured on panoramas of Tuesday 11 August 2026 (mapillary 1828753578106806, 889744463924284, 1693750811883855, 1105117221946329, 829590780149608, 894039596714296) and of 23 May (989887796912953, 2000320590854479).
import { BIG, CAFE, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });
/** A roller shutter, with scribbles nobody can read. */
const slats = (w, h, back, ink, seed = 1) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); (g.strokeStyle = ink), (g.lineWidth = 5), (g.lineJoin = 'round'); for (let k = 0; k < 5; k++) { const x = w * (0.1 + 0.17 * k), q = (n) => Math.sin(seed * 3.7 + k * 5.1 + n * 2.3), y = (n) => h * (0.62 + 0.17 * q(n)); g.beginPath(), g.moveTo(x, y(1)), g.bezierCurveTo(x + w * 0.05, y(2) - h * 0.12, x + w * 0.2, y(3), x + w * 0.08, y(4) + h * 0.08), g.lineTo(x + w * (0.12 + 0.04 * q(5)), y(6)), g.lineTo(x + w * 0.17, y(7) + h * 0.05), g.stroke(); } }];

// ---- the yellow house with the slanting shoulder: a portrait has one height, so the outline is that of the high part alone and the low one is made of boxes in steps
const YELLOW = 0xe6c268, SAND = 0xe4dac0, GREY = 0xc3b89c, IRON = 0x74403c, G1 = 3.5, F1 = 2.9, y1 = (k) => G1 + F1 * k;
/** A balcony: a trough of plaster, or an edge with an iron lattice in red. */
const trough = (a, z, k) => ['S', a, z, y1(k) - 0.25, y1(k) + 0.85, 0, 1.35, GREY], red = (a, z, k) => ['S', a, z, y1(k) - 0.25, y1(k) - 0.05, 0, 1.35, IRON];
const LEFT = [0, 1, 2], RIGHT = [3, 4, 7], hall = way('S', 11.7, 13.2, 2.4, 0x8b8a7c, 0xcdb27a);
const slope = {
  name: 'egnatia-bakatselou-platonos-n slope', at: [467, -275], seed: 1249, levels: 9, gf: G1, fh: F1, back: 0, first: 9, paint: YELLOW,
  ring: [[-4.1, -3.3, 1], [-11.51, -8.5, 2], [-3.91, -19.35, 2], [3.3, -14.6, 0]], frames: { S: { wall: 0, from: [-6.1, 0], to: [9.05, 0] }, W: { wall: 0, from: [-6.1, -13], to: [-6.1, 0] } }, storeys: { 0: [[1.3, 'blind', { tint: SAND }], [9.05, 'blind']] }, stops: [['S', 0, 6.1], ['W', 0, 13]],
  plain: [['S', 6.1, null, -0.8, G1, 0, 0xd8bd74]],
  panes: [...hall.panes, ...up(8, (k) => [...(k < 5 ? [['S', 1.6, 2.7, y1(k) + 0.1, y1(k) + 2.2, 0.05, BIG, OFFICE, 1, k + 1], ['S', 3.8, 4.9, y1(k) + 0.1, y1(k) + 2.2, 0.05, BIG, OFFICE, 1, k + 1]] : []), ['S', 8.8, 10, y1(k) + 0.1, y1(k) + 2.2, 0.05, BIG, OFFICE, 1, k + 1], ['S', 11.6, 12.8, y1(k) + 0.1, y1(k) + 2.2, 0.05, BIG, OFFICE, 1, k + 1]]), ...up(4, (k) => [['W', 2, 11.4, y1(k) + 0.3, y1(k) + 2.1, 0.05, BIG, OFFICE, 4, k + 1]])],
  boxes: [
    ...hall.boxes, ['S', 0, 6.1, -0.8, y1(4), -13, 0, YELLOW], ...[[1.3, 4], [2.9, 5], [4.5, 6]].map(([u, k]) => ['S', u, 6.1, y1(k), y1(k + 1), -12.5, 0, SAND]),
    ...up(8, (k) => [...(k < 5 ? [LEFT.includes(k) ? red(0.4, 5.6, k) : trough(1.6, 5.6, k)] : []), RIGHT.includes(k) ? red(8, 13.9, k) : trough(8, 14.1, k)]), ['S', 5.5, 5.6, y1(0), y1(2) + 0.9, 1.27, 1.35, IRON],
  ],
  rails: [...LEFT.map((k) => ['S', 0.4, 5.6, y1(k) - 0.05, 0.95, 1.34, 'bars', IRON]), ...RIGHT.map((k) => ['S', 8, 13.9, y1(k) - 0.05, 0.95, 1.34, 'bars', IRON])],
  boards: [['S', 1.5, 5.6, y1(4), y1(4) + 2.7, 0.02, 'yellow'], ['S', 0.2, 6.1, 0, 3, 0.06, 'mural'], ['S', 6.3, 10.6, 0, 3, 0.06, 'letter'], ['S', 13.6, 15, 0.1, 2.2, 0.06, 'bills'], ['W', 1, 5, 0, 2.6, 0.06, 'shut'], ['W', 7, 11, 0, 2.6, 0.06, 'shut']],
  pictures: {
    yellow: [120, 90, (g, w, h) => { ground(g, w, h, '#e6c268'), (g.fillStyle = '#b79648'); for (let y = 8; y < h; y += 11) g.fillRect(0, y, w, 1); }],
    // one long painting of sleeping figures over the shutters, letters on them and bills on the piers
    mural: [420, 200, (g, w, h) => {
      ground(g, w, h, '#cdb87a'), (g.fillStyle = '#6f7a70'), g.fillRect(118, 52, 172, h), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 56; y < h; y += 7) g.fillRect(118, y, 172, 2);
      (g.lineJoin = g.lineCap = 'round'); for (const [col, wide] of [['#7a3a34', 21], ['#a3aecb', 17], ['#c3cbe0', 6]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(10, 34); for (let k = 0; k < 6; k++) g.quadraticCurveTo(30 + k * 68, k % 2 ? 58 : 2, 58 + k * 68, k % 2 ? 22 : 36), g.lineTo(76 + k * 68, k % 2 ? 40 : 18); g.stroke(); }
      for (const [col, wide] of [['#2c3a32', 11], ['#e3e9e0', 5]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(134 + k * 38, 178), g.lineTo(146 + k * 38, 92), g.quadraticCurveTo(176 + k * 38, 104, 150 + k * 38, 138), g.lineTo(168 + k * 38, 180); g.stroke(); } (g.fillStyle = '#4f8a4a'), g.fillRect(128, 184, 150, 9);
      for (const [x0, n] of [[3, 8], [294, 9]]) for (let k = 0; k < n * 7; k++) (g.fillStyle = ['#ddd3c0', '#c9bfae', '#b86a68', '#d2c684', '#cfc6cf', '#b7ada0', '#cdaaa8'][(k * 5 + (k >> 3)) % 7]), g.fillRect(x0 + (k % n) * 14, 66 + Math.floor(k / n) * 19, 12 + (k % 3), 17);
    }],
    letter: [300, 210, (g, w, h) => { ground(g, w, h, '#8b8f8c'), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 40; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#c9cfc9'), g.fillRect(0, 0, w, 26), (g.fillStyle = '#f1f1ed'), (g.strokeStyle = '#1f2124'), (g.lineWidth = 3), g.beginPath(), g.moveTo(70, 85), g.lineTo(215, 76), g.lineTo(200, 170), g.lineTo(90, 160), g.closePath(), g.fill(), g.stroke(), g.beginPath(), g.moveTo(70, 85), g.lineTo(150, 125), g.lineTo(215, 76), g.stroke(), (g.strokeStyle = '#b24a86'), g.beginPath(), g.moveTo(0, 200), g.lineTo(80, 172), g.stroke(); }],
    bills: [110, 165, (g, w, h) => { ground(g, w, h, '#cdb87a'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c25a62', '#d9ca72', '#ddd6c8', '#a9c2c8', '#cfc6cf'][(k * 3 + (k >> 2)) % 5]), g.fillRect(3 + (k % 5) * 21, 4 + Math.floor(k / 5) * 20, 19, 18); }],
    shut: slats(130, 90, '#8c8e8a', '#4d5550', 3),
  },
  // young trees in place of the old ones of the avenue
  street: [['clear', 'S', 10.5, 4.9, 1.5, 'tree'], ['clear', 'S', 17.3, 4.9, 1.5, 'tree'], ['orange', 'S', 5.2, 4.2, 0.5], ['orange', 'S', 13.6, 4.2, 0.5]],
};
// ---- under the green net since years, all shut
const G2 = 4, H2 = 23.9;
const net = {
  name: 'egnatia-bakatselou-platonos-n net', at: [467, -275], seed: 11114, levels: 8, gf: G2, fh: 2.85, back: 0, first: 9, paint: 0xb7b2a6, worn: 0.6,
  ring: [[5.4, -17.7, 2], [14.2, -11.9, 0], [4.5, 2.6, 1], [-4.1, -3.3, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[10.43, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x8d857a, 0.6]],
  panes: [['S', 3.6, 6.9, 0, 2.6, 0.05, BIG, 0, 4]],
  boxes: [['S', -0.1, 10.5, 3.65, 3.95, 0, 1.5, 0xd3cec2], ['S', 0, 0.7, -0.8, 3.6, 0, 0.18, 0xcfc9bb], ['S', 3.1, 3.5, -0.8, 3.6, 0, 0.18, 0xc4beb1], ['S', 7, 7.35, -0.8, 3.6, 0, 0.18, 0xb98a62], ['S', 9.9, 10.43, -0.8, 3.6, 0, 0.18, 0xb98a62], ['S', 7.35, 9.9, 3.05, 3.5, 0, 0.35, 0xcdb98a], ['S', 0, 10.43, H2, H2 + 0.12, 0, 0.75, 0x4d6a5c]],
  rails: [['S', 3.6, 6.9, 0, 2.6, 0.12, 'bars', 0xa9aaa4]],
  boards: [['S', 0.12, 10.33, G2 + 0.05, H2 - 0.1, 0.7, 'green'], ['S', 0.8, 3.05, 0, 3, 0.06, 'lattice'], ['S', 7.4, 9.85, 0, 3.05, 0.06, 'shut'], ['S', 1.4, 10.2, G2 + 0.05, G2 + 1.5, 0.79, 'banner']],
  pictures: {
    green: [130, 300, (g, w, h) => { ground(g, w, h, '#50766a'); for (let k = 0; k < 60; k++) (g.fillStyle = k % 2 ? 'rgba(20,50,40,.18)' : 'rgba(200,225,205,.14)'), g.fillRect((k * 61) % w, (k * 97) % h, 4 + (k % 4) * 9, 60); (g.fillStyle = 'rgba(20,45,36,.4)'); for (let y = 54; y < h; y += 54) g.fillRect(0, y, w, 2); g.fillRect(118, 90, 5, 26), (g.fillStyle = '#aebdb0'), g.fillRect(30, 300, 12, 8), g.fillRect(150, 318, 14, 9); }],
    lattice: [170, 225, (g, w, h) => { ground(g, w, h, '#2a2824'), (g.strokeStyle = '#a59d8c'), (g.lineWidth = 2); for (let k = -h; k < w; k += 15) g.beginPath(), g.moveTo(k, 60), g.lineTo(k + h, 60 + h), g.moveTo(k + h, 60), g.lineTo(k, 60 + h), g.stroke(); (g.fillStyle = '#4a443c'), g.fillRect(0, 0, w, 12); }],
    shut: slats(185, 230, '#9a9b95', '#dfe2da', 5),
    banner: [440, 72, (g, w, h) => { ground(g, w, h, '#5d8c76'), (g.fillStyle = '#c4533c'), g.beginPath(), g.moveTo(w * 0.55, 46), g.quadraticCurveTo(w * 0.8, 20, w, 26), g.lineTo(w, 50), g.lineTo(w * 0.55, 54), g.fill(), (g.fillStyle = '#e4e2d8'), g.fillRect(0, 50, w, 22), says(g, 'Εργαστήριο Ελευθέρων Σπουδών', w * 0.54, 62, w * 0.7, 'plain', 19, '#3f4a44'); }],
  },
};
// ---- the white corner with the bar
const G3 = 5.3, F3 = 2.85, WHITE = 0xf0eee9;
const don = {
  name: 'egnatia-bakatselou-platonos-n don', at: [467, -275], seed: 11113, levels: 7, gf: G3, fh: F3, back: 1, first: 2, paint: WHITE, slab: [0.26, 0xe6e1d6], flats: { rail: 'bars', iron: 0x8f8d88, cloth: 0xe7e0d2 },
  ring: [[17.2, 11.5, 1], [4.5, 2.6, 0], [12, -8.6, 0], [16.6, -5.5, 0], [14.6, -2.7, 0], [23.1, 3.1, 1]], frames: { S: { wall: 0 }, E: { wall: 5 } }, storeys: { 0: [[0.5, 'blind'], [6.3, 'flats'], [9.6, 'blind'], [15.51, 'flats']], 5: [[2, 'blind'], [10.26, 'flats']] },
  plain: [['S', 0, 11, -0.8, G3, 0, 0xf2f0ea], ['S', 11, null, -0.8, 3.7, 0, 0xb08a68], ['S', 11, null, 3.7, G3, 0, 0xf2f0ea], ['E', 0, 4.6, -0.8, 3.7, 0, 0xb08a68], ['E', 0, 4.6, 3.7, G3, 0, 0xf2f0ea], ['E', 4.6, null, -0.8, G3, 0, 0xdcd8ce]],
  panes: [
    ['S', 1.2, 3.4, 0.05, 2.25, 0.05, BIG, SMALL, 2], ['S', 1.3, 3.3, 2.95, 3.7, 0.05, BIG, OFFICE, 2], ['S', 4.4, 6.9, 0.2, 2.25, 0.05, BIG, OFFICE, 2], ['S', 7.4, 9.9, 0, 2.25, 0.05, BIG, OFFICE, 2], ['S', 4.3, 6.7, 2.9, 3.65, 0.05, BIG, OFFICE, 3], ['S', 8.4, 9.9, 2.9, 3.65, 0.05, BIG, OFFICE, 2], ['S', 11.9, 13.9, 0, 2.35, 0.05, BIG, CAFE, 3], ['E', 1, 4, 0.5, 2.35, 0.05, BIG, CAFE, 2], ['E', 5.4, 9.2, 0.2, 2.6, 0.05, BIG, SMALL, 2],
    ...up(5, (k) => [['S', 7.1, 8.8, G3 + F3 * k + 0.75, G3 + F3 * k + 2.2, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [
    ['S', 0.2, 3.9, 2.35, 2.85, 0, 0.3, 0xe9e4d8], ['S', 0.2, 1.1, -0.8, 2.35, 0, 0.22, 0xf2ede2], ['S', 3.5, 3.9, -0.8, 2.35, 0, 0.22, 0xf2ede2], ['S', 3.95, 10.2, 2.35, 2.75, 0, 0.45, 0x7db4dc], ['S', 6.95, 7.35, -0.8, 2.35, 0, 0.12, 0xf6f5f1], ['S', 0.6, 15.51, 4.75, 5.5, 0, 0.95, 0xf3f2ee],
    ['S', 11.4, 11.8, -0.8, 2.6, 0, 0.12, 0x9a7354], ['S', 14.05, 14.2, -0.8, 2.6, 0, 0.12, 0xcdbb9a], ...up(3, (k) => [['S', 6.7, 9.2, G3 + F3 * (k + 2) + 0.1, G3 + F3 * (k + 2) + 0.6, 0, 0.35, 0xe9e5db]]), ['S', 0, 15.51, G3 + 5 * F3 - 0.15, G3 + 5 * F3 + 0.15, 0, 1.5, 0xddd7ca],
  ],
  cloths: [['S', 10.9, 15.6, 4.05, 1.1, 0.35, 0xb0673e], ['E', 0, 4.5, 4.05, 1.1, 0.35, 0xb0673e]],
  boards: [['S', 0.3, 3.8, 2.37, 2.83, 0.32, 'mon', 0.5], ['S', 3.7, 6.7, 4.85, 5.4, 0.97, 'physio', 0.8], ['S', 9.4, 13.2, 4.8, 5.45, 0.97, 'clinica', 0.8], ['S', 11.9, 14.1, 2.5, 3.5, 0.2, 'don', 0.7], ['S', 14.4, 15.1, 0.9, 1.75, 0.08, 'glasses', 0.2], ['S', 11.02, 11.35, 0.9, 1.8, 0.08, 'menu'], ['S', 0.9, 6.5, G3 + 0.75, G3 + 2.4, 0.06, 'row'], ['S', 9.9, 15.2, G3 + 0.75, G3 + 2.4, 0.06, 'row']],
  pictures: {
    mon: [320, 44, (g, w, h) => { ground(g, w, h, '#e6e0d3'), says(g, 'MON CARE', w * 0.42, h / 2, w * 0.56, 'thin', 34, '#4a4540'), says(g, 'NAILS', w * 0.82, h * 0.58, w * 0.17, 'plain', 15, '#6a645c', 400); }],
    physio: [290, 52, (g, w, h) => { ground(g, w, h, '#f1f0ec'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', w / 2, h / 2, w * 0.95, 'fat', 33, '#2f93d6'); }],
    clinica: [360, 62, (g, w, h) => { ground(g, w, h, '#f1f0ec'), says(g, 'Physioclinica', w / 2, 26, w * 0.94, 'round', 50, '#2684cc'), (g.fillStyle = '#5aa7dc'), g.fillRect(w * 0.3, 53, w * 0.62, 4); }],
    don: [220, 100, (g, w, h) => { ground(g, w, h, '#8e7c66'), (g.fillStyle = '#c0ae95'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 4); says(g, 'D', w * 0.3, 46, 90, 'lady', 96, '#2b2724'), says(g, 'on', w * 0.66, 60, 90, 'lady', 50, '#f3efe6'), says(g, 'D', w * 0.29, 44, 90, 'lady', 92, '#f3efe6'); }],
    glasses: [90, 105, (g, w, h) => { ground(g, w, h, '#23262c'), (g.fillStyle = '#dfe7ea'), g.fillRect(6, 6, 78, 93), (g.fillStyle = '#c8433a'), g.fillRect(16, 44, 20, 42), (g.fillStyle = '#7a3b2a'), g.fillRect(52, 40, 20, 46), (g.fillStyle = '#3d9ad0'), g.fillRect(6, 6, 78, 20); }],
    menu: [40, 105, (g, w, h) => { ground(g, w, h, '#5a4330'), (g.fillStyle = '#d9cfb8'), g.fillRect(5, 6, 30, 92); }],
    row: [280, 82, (g, w, h) => { ground(g, w, h, '#efede8'); for (let k = 0; k < 4; k++) (g.fillStyle = '#8b949a'), g.fillRect(12 + k * 68, 4, 46, 74), (g.fillStyle = '#c9ced0'), g.fillRect(16 + k * 68, 8, 17, 66), g.fillRect(37 + k * 68, 8, 17, 66); }],
  },
  street: [['clear', 'S', -1.5, 5, 1.5, 'tree'], ['clear', 'S', 5.3, 5, 1.5, 'tree'], ['orange', 'S', 3.6, 4.2, 0.5]],
  glows: [['S', 2.3, 1.3, 2.6, 2.3, 2.1, 1.8], ['S', 13, 1.4, 3, 2.3, 1.8, 1.2]],
};
export const PORTRAITS = { '22_25': { 1249: slope, 11114: net, 11113: don } };
