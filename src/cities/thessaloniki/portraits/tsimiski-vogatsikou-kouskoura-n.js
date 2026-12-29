// The north side of Τσιμισκή between Βογατσικού and Κούσκουρα, measured on panoramas of Sunday 9 August 2026 (mapillary 1273423418097470, 1949382569351025, 1766624951141353).
// Shutters that are down there belong to the Sunday: the shops are open as on a working day.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [370, 110], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- Admiral, under long balconies with pale bars
const admiral = {
  name: 'tsimiski-vogatsikou-kouskoura-n admiral', at: AT, seed: 16061, levels: 9, gf: 4.6, fh: 3.05, back: 1, first: 1, paint: 0xcfccc4, worn: 0.25, flats: { rail: 'bars', iron: 0xbdbab1, cloth: false },
  ring: [[-10.04, -17.19, 1], [-17, -23.2, 0], [-7.6, -34.8, 2], [-3.2, -39.7, 2], [-0.9, -38.4, 2], [-0.2, -39.5, 2], [6.4, -34.3, 0]], frames: { T: { wall: 0 } }, storeys: { 0: [[8.5, 'flats'], [9.2, 'blind']] },
  plain: [['T', 0, null, -0.8, 4.6, 0, 0x6f6c66]],
  panes: [['T', 1.3, 2.5, 0.1, 2.6, 0.05, DOOR], ['T', 3.2, 7.9, 0.1, 3.4, 0.05, BIG, CLOTHES, 4]],
  boxes: [['T', 0.2, 1.2, -0.4, 3.1, 0, 0.12, 0xc9bda8], ['T', 0.2, 2.8, 2.7, 3.6, 0, 0.14, 0x8d877c], ['T', 2.8, 3.15, -0.4, 3.6, 0, 0.14, 0x4b4a48], ['T', 8, 9.2, -0.4, 4.2, 0, 0.16, 0x6b6963], ['T', 0, 9.2, 4.1, 4.45, 0, 1.5, 0xb9b5ab]],
  boards: [['T', 3.9, 5.3, 2.45, 3.45, 0.09, 'admiral', 0.9], ['T', 8.1, 8.75, 0.9, 3.4, 0.18, 'reds', 0.4]],
  pictures: {
    admiral: [150, 105, (g, w, h) => { ground(g, w, h, '#2b2c2d'), (g.strokeStyle = '#f5f5f3'), (g.lineWidth = 6), g.beginPath(), g.arc(w / 2, 24, 14, 0.2, 5.9), g.stroke(), (g.fillStyle = '#f5f5f3'); for (const [y, l] of [[44, 34], [56, 26], [66, 16]]) g.fillRect(w / 2 - l / 2, y, l, 5); says(g, 'Admiral', w / 2, 88, w * 0.9, 'round', 32, '#f5f5f3'); }],
    reds: [54, 200, (g, w, h) => { ground(g, w, h, '#6b6963'), (g.fillStyle = '#8f2027'); for (const y of [10, 78, 146]) g.fillRect(6, y, 42, 44); (g.fillStyle = '#efe9e4'); for (const y of [10, 78, 146]) g.beginPath(), g.moveTo(27, y + 8), g.lineTo(38, y + 32), g.lineTo(16, y + 32), g.fill(); }],
  },
  glows: [['T', 5.6, 1.4, 3, 3, 2, 1.7]],
};

// ---- Intervista, in a wall of dark grey under white frames with dark glass
const G2 = 6.2, SLATE = 0x5f5c57;
const intervista = {
  name: 'tsimiski-vogatsikou-kouskoura-n intervista', at: AT, seed: 16060, levels: 8, gf: G2, fh: 3.1, back: 1, first: 1, paint: 0xcfccc6, worn: 0.2, flats: { rail: 'glass', iron: 0x8a9698, cloth: false },
  ring: [[-1, -9.3, 1], [-10.04, -17.19, 0], [6.4, -34.3, 2], [15, -27.7, 0]], frames: { T: { wall: 0 } }, storeys: { 0: [[0.5, 'blind'], [12, 'flats']] },
  plain: [['T', 0, null, -0.8, G2, 0, SLATE]],
  panes: [['T', 0.3, 1.7, 0.1, 2.7, 0.05, DOOR], ['T', 2.5, 7.5, 0.15, 3.5, 0.05, BIG, CLOTHES, 3], ['T', 7.9, 11.2, 0.15, 3.5, 0.05, BIG, CLOTHES, 2]],
  boxes: [['T', 1.75, 2.4, -0.4, 4.7, 0, 0.18, SLATE], ['T', 11.3, 12, -0.4, 4.7, 0, 0.18, SLATE], ['T', 1.75, 12, 3.55, 5.4, 0, 0.18, SLATE], ['T', 0, 12, 5.75, 6.15, 0, 1.55, 0xdedbd4], ['T', 0.2, 1.72, 2.75, 3.15, 0, 0.1, 0xb8b5ad]],
  boards: [['T', 7.6, 11.3, 4, 4.75, 0.21, 'name', 0.75], ['T', 0.45, 1.5, 2.8, 3.1, 0.12, 'number']],
  pictures: { name: plate(400, 82, '#5f5c57', [['INTERVISTA', 0.54, 'plain', 56, '#efeeea']]), number: plate(110, 32, '#3b3a38', [['Τσιμισκή 71', 0.54, 'plain', 17, '#e9e6df']]) },
  glows: [['T', 5, 1.4, 3, 3, 2, 1.8], ['T', 9.5, 1.4, 3, 2.4, 2, 1.8]],
};

// ---- Γερμανός, and the passage beside it
const MILK = 0xefeeea;
const germanos = {
  name: 'tsimiski-vogatsikou-kouskoura-n germanos', at: AT, seed: 16059, levels: 9, gf: 5.1, fh: 3.05, back: 1, first: 1, paint: 0xcbc0b2, worn: 0.25, flats: { rail: 'bars', iron: 0xe6dfcd, cloth: false },
  ring: [[8.3, -1.3, 1], [-1, -9.3, 0], [15, -27.7, 2], [24.1, -20.5, 0]], frames: { T: { wall: 0 } }, storeys: { 0: [[11.3, 'flats'], [12.27, 'blind', { tint: 0x8f7a6c }]] },
  plain: [['T', 0, 9.4, -0.8, 5.1, 0, MILK], ['T', 9.4, null, -0.8, 5.1, 0, 0x2a2826]],
  panes: [['T', 1, 2.2, 0.2, 2.6, 0.05, BIG, SMALL, 1], ['T', 3.2, 5.7, 0.15, 2.6, 0.05, BIG, SMALL, 2], ['T', 6.3, 8.8, 0.15, 2.6, 0.05, BIG, SMALL, 2], ['T', 9.9, 11.9, 0.1, 2.7, 0.05, BIG, SMALL, 2]],
  boxes: [['T', 0.7, 9.3, 2.75, 3.55, 0, 0.22, MILK], ['T', 8.9, 9.4, -0.4, 3.6, 0, 0.22, MILK], ['T', 0, 12.27, 4, 5, 0, 1.4, MILK]],
  boards: [['T', 2.4, 8.8, 2.8, 3.5, 0.25, 'name', 0.8], ['T', 6, 7.2, 4.05, 5.25, 1.5, 'ring', 0.7], ['T', 9.6, 12.1, 2.85, 3.6, 0.07, 'dogs', 0.6]],
  pictures: {
    name: [540, 60, (g, w, h) => {
      ground(g, w, h, '#efeeea'), (g.fillStyle = '#c9c7c2'); for (let x = 6; x < w; x += 15) for (const y of [6, 53]) g.fillRect(x, y, 3, 3);
      says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.42, h * 0.52, 250, 'fat', 37, '#2b3270'), (g.lineWidth = 8), (g.strokeStyle = '#d42a2e'), g.beginPath(), g.arc(56, 30, 17, 0.5, 5.8), g.stroke(), (g.lineWidth = 4), g.beginPath(), g.arc(410, 30, 9, 0.5, 5.8), g.stroke(), says(g, 'service', 455, 31, 66, 'round', 20, '#4a4b52');
    }],
    ring: [110, 110, (g, w, h) => { ground(g, w, h, '#efeeea'), (g.strokeStyle = '#d42a2e'), (g.lineWidth = 19), g.beginPath(), g.arc(55, 55, 40, 0.45, 5.75), g.stroke(), (g.lineWidth = 12), g.beginPath(), g.moveTo(58, 58), g.lineTo(90, 58), g.stroke(); }],
    dogs: [230, 69, (g, w, h) => { ground(g, w, h, '#efe9dc'); for (const x of [45, 185]) (g.fillStyle = '#d89a45'), g.beginPath(), g.ellipse(x, 37, 36, 19, -0.15, 0, 7), g.fill(), (g.strokeStyle = '#a13a22'), (g.lineWidth = 11), g.beginPath(), g.moveTo(x - 27, 38), g.lineTo(x + 27, 31), g.stroke(), (g.strokeStyle = '#f0c92f'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x - 24, 36), g.lineTo(x, 38), g.lineTo(x + 24, 29), g.stroke(); says(g, 'HOT DOG', 115, 37, 58, 'tight', 20, '#b5322a'); }],
  },
  street: [['clear', 'T', 10.6, 3.4, 1.6, 'tree'], ['kiosk', 'T', 10.6, 3.4, 2.6]],
  glows: [['T', 4.5, 1.4, 3, 2, 2, 1.9], ['T', 7.6, 1.4, 3, 2, 2, 1.9]],
};

// ---- Sport Vision, under balconies of blue glass
const INK = 0x1d1e20;
const vision = {
  name: 'tsimiski-vogatsikou-kouskoura-n vision', at: AT, seed: 16058, levels: 8, gf: 4.8, fh: 3.05, back: 0, first: 1, paint: 0xdfe0de, flats: { rail: 'glass', iron: 0xa3c0d4, cloth: false },
  ring: [[16.6, 5.9, 1], [8.3, -1.3, 0], [24.1, -20.5, 2], [32.4, -13.8, 0]], frames: { T: { wall: 0 } }, storeys: { 0: [[1, 'blind'], [10.98, 'flats']] },
  plain: [['T', 0, 4.4, -0.8, 4.8, 0, 0x5c5752], ['T', 4.4, null, -0.8, 4.8, 0, INK]],
  panes: [['T', 0.2, 1.3, 0.1, 2.7, 0.05, BIG, SMALL, 1], ['T', 2.5, 3.8, 0.1, 2.6, 0.05, DOOR], ['T', 4.75, 6.6, 0.25, 3.1, 0.05, BIG, CLOTHES, 1], ['T', 6.75, 8.3, 0.05, 3.1, 0.05, BIG, CLOTHES, 2], ['T', 8.45, 10.6, 0.25, 3.1, 0.05, BIG, CLOTHES, 1]],
  boxes: [['T', 1.5, 2.4, -0.4, 3.2, 0, 0.12, 0xa8a49b], ['T', 2.4, 4.1, 2.7, 3.8, 0, 0.3, 0xd6d3cb], ['T', 4.35, 4.7, -0.4, 3.2, 0, 0.15, 0xd6d3cb], ['T', 4.4, 10.98, 3.15, 4.15, 0, 0.2, INK], ['T', 0, 10.98, 4.4, 4.75, 0, 1.4, 0xe9e9e6]],
  boards: [['T', 4.9, 10.8, 3.2, 4.1, 0.23, 'name', 0.8]],
  pictures: {
    name: [560, 86, (g, w, h) => { ground(g, w, h, '#1d1e20'), says(g, 'SPORT', w * 0.23, h * 0.52, 200, 'wide', 46, '#e8e8e6'), says(g, 'VISION', w * 0.77, h * 0.52, 215, 'wide', 46, '#e8e8e6'), (g.fillStyle = '#d5303a'), g.beginPath(), g.moveTo(w / 2 - 32, 8), g.lineTo(w / 2 + 32, 8), g.lineTo(w / 2 + 28, 52), g.lineTo(w / 2, 82), g.lineTo(w / 2 - 28, 52), g.fill(), (g.strokeStyle = '#f3d9d9'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w / 2 + 16, 20), g.quadraticCurveTo(w / 2 - 26, 28, w / 2, 40), g.quadraticCurveTo(w / 2 + 24, 50, w / 2 - 14, 60), g.stroke(); }],
  },
  glows: [['T', 5.8, 1.4, 3, 2, 2, 1.5], ['T', 9.4, 1.4, 3, 2, 2, 1.5]],
};

// ---- Κανελλόπουλος, with the marble woman over the red door
const WHITE = 0xf0f0ed, RED = 0x8c2b2d, y5 = (k) => 4.2 + 3.1 * k;
const kanell = {
  name: 'tsimiski-vogatsikou-kouskoura-n kanellopoulos', at: AT, seed: 16057, levels: 8, gf: 4.2, fh: 3.1, back: 0, first: 9, paint: WHITE,
  ring: [[24.6, 12.9, 1], [16.6, 5.9, 0], [31.3, -12.4, 2], [40.9, -5.6, 2], [33.4, 2, 0]], frames: { T: { wall: 0 } }, storeys: { 0: [[10.63, 'blind']] },
  plain: [['T', 0, 6.95, -0.8, 4.2, 0, WHITE], ['T', 6.95, null, -0.8, 4.2, 0, RED]],
  panes: [
    ['T', 1.4, 3.8, 0.05, 2.35, 0.05, BIG, SMALL, 3], ['T', 3.95, 6.85, 0.2, 2.35, 0.05, BIG, CLOTHES, 2], ['T', 8.7, 10.3, 0.05, 2.6, 0.05, DOOR], ['T', 1.1, 6.9, 3.5, 6.9, 0.05, BIG, SMALL, 4, 1], ['T', 9, 10.3, 4.6, 6.6, 0.05, BIG, OFFICE, 1, 1],
    ['T', 0.5, 10.2, y5(1) + 0.9, y5(1) + 2, 0.05, BIG, OFFICE, 8, 2], ...up(5, (k) => [['T', 0.3, 10.4, y5(k + 2) + 0.55, y5(k + 2) + 2.9, 0.05, BIG, OFFICE, 8, k + 3]]),
  ],
  boxes: [
    ['T', 0.75, 7, 2.4, 3.4, 0, 0.2, WHITE], ['T', 0, 1, 3.4, 7.2, 0, 0.2, WHITE], ['T', 8.5, 10.63, 2.7, 3.1, 0, 0.45, 0x6e2a28], ['T', 7, 8.95, 3.4, 7, 0, 0.12, RED],
    // the grid of white concrete stands well before the windows
    ...[0, 2.55, 5.1, 7.65, 10.33].map((u) => ['T', u, u + 0.3, y5(2), 25.9, 0, 0.75, WHITE]), ...up(6, (k) => [['T', 0, 10.63, y5(k + 2) - 0.2, y5(k + 2) + (k === 5 ? 0.25 : 0.5), 0, 0.75, WHITE]]),
  ],
  boards: [['T', 1.5, 6.6, 2.5, 3.3, 0.23, 'name', 0.9], ['T', 0.15, 0.85, 0.3, 2.9, 0.08, 'plates'], ['T', 7.25, 8.75, 3.1, 6.7, 0.15, 'woman'], ['T', 1.5, 6.5, 4.6, 5.8, 0.08, 'inside', 0.3]],
  pictures: {
    name: [500, 78, (g, w, h) => { ground(g, w, h, '#f0f0ed'), says(g, 'ΚΑΝΕΛΛΟΠΟΥΛΟΣ', w / 2 + 2, h * 0.5 + 2, w * 0.94, 'fat', 50, '#7c1b20'), says(g, 'ΚΑΝΕΛΛΟΠΟΥΛΟΣ', w / 2, h * 0.5, w * 0.94, 'fat', 50, '#d8323a'); }],
    plates: [50, 180, (g, w, h) => { ground(g, w, h, '#e4e6e6'), (g.fillStyle = '#8b9296'); for (let k = 0; k < 13; k++) g.fillRect(7, 8 + k * 13, 24 + ((k * 7) % 13), 4); }],
    inside: plate(320, 76, '#8f2b2e', [['ΚΑΝΕΛΛΟΠΟΥΛΟΣ', 0.45, 'fat', 34, '#d9b9b4']]),
    woman: [130, 312, (g, w, h) => {
      ground(g, w, h, '#8c2b2d'), (g.fillStyle = '#d8d0c2'), g.beginPath();
      for (const [x, y] of [[40, 6], [62, 0], [84, 10], [104, 34], [112, 62], [98, 70], [94, 100], [104, 150], [112, 210], [104, 262], [110, 306], [28, 306], [36, 262], [20, 210], [34, 150], [40, 110], [30, 78], [34, 40]]) g.lineTo(x, y); g.fill();
      (g.strokeStyle = '#a2998a'), (g.lineWidth = 5), (g.lineCap = 'round'); for (const [a, b, c, d] of [[46, 128, 34, 300], [60, 124, 58, 300], [74, 126, 82, 300], [88, 130, 100, 296], [40, 112, 96, 126], [46, 44, 52, 92], [80, 46, 78, 96], [36, 180, 70, 240]]) g.beginPath(), g.moveTo(a, b), g.quadraticCurveTo((a + c) / 2 + 9, (b + d) / 2, c, d), g.stroke();
      (g.strokeStyle = '#f1ebdf'), (g.lineWidth = 4); for (const [a, b, c, d] of [[53, 134, 44, 290], [68, 130, 71, 290], [95, 140, 104, 250], [58, 14, 62, 88]]) g.beginPath(), g.moveTo(a, b), g.quadraticCurveTo((a + c) / 2 + 7, (b + d) / 2, c, d), g.stroke();
    }],
  },
  glows: [['T', 2.7, 1.3, 3, 2, 2, 1.8], ['T', 5.4, 1.3, 3, 2, 2, 1.8]],
};
export const PORTRAITS = { '22_27': { 16061: admiral, 16060: intervista, 16059: germanos, 16058: vision, 16057: kanell } };
