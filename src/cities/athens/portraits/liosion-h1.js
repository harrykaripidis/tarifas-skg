// Λιοσίων by Τρεις Γέφυρες: the club's old one-storey house and the flats over the old Τόγελος shop. Mapillary 478929317337263, 700080331254101, 1425735164544297 and 383197406733281 (February 2022).
// The photographs lie some 4 m south of the map on the east side: the white ΑΣΤΕΡΑΣ block that seems to stand on the wall of 27310 is its neighbour 27309, which is not built here.
import { WINDOW, ground, says } from './draw.js';

const AT = [-1268, -4034];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, n = 9) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.09)), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * r(), x + (w * k) / n, y + h * r()); g.stroke(); };
const stains = (g, w, h, col, seed, n) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) g.beginPath(), g.ellipse(w * r(), h * r(), w * 0.05 * r() + 3, h * 0.12 * r() + 2, r() * 3, 0, 7), g.fill(); };

// ---- the club
const BRICK = 0xc9bba9, OCHRE = 0xb9774d, CAP = 0xa8998a, IRON = '#23262b';
function club(g, w, h) {
  ground(g, w, h, '#1f2a3c'), (g.strokeStyle = '#d9dbd8'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10);
  says(g, 'ΕΚΠΟΛΙΤΙΣΤΙΚΟΣ', w / 2, h * 0.25, w * 0.84, 'slab', h * 0.22, '#e8e8e2'), says(g, 'ΕΞΩΡΑΪΣΤΙΚΟΣ ΣΥΛΛΟΓΟΣ', w / 2, h * 0.51, w * 0.9, 'slab', h * 0.18, '#e8e8e2'), says(g, '“ΤΡΕΙΣ ΓΕΦΥΡΕΣ”', w / 2, h * 0.77, w * 0.86, 'slab', h * 0.22, '#e8e8e2');
}
function youth(g, w, h) { // its two lower lines cannot be read in any photograph
  ground(g, w, h, '#d0892b'), says(g, 'ΙΕΡΑ ΑΡΧΙΕΠΙΣΚΟΠΗ ΑΘΗΝΩΝ', w / 2, h * 0.17, w * 0.72, 'plain', h * 0.15, '#6b3d1c'), says(g, 'ΚΕΝΤΡΟΝ ΝΕΟΤΗΤΟΣ', w / 2, h * 0.42, w * 0.8, 'plain', h * 0.25, '#6b3d1c');
  g.fillStyle = '#7d4b22'; const r = dice(5); for (const y of [0.63, 0.82]) for (let x = w * 0.07; x < w * 0.92; x += 9) if (r() > 0.15) g.fillRect(x, h * y, 5, h * 0.09);
}
function barred(g, w, h) { // the arch over the window is walled up
  ground(g, w, h, '#c9bba9'), (g.fillStyle = '#b5a594'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.13), g.quadraticCurveTo(w / 2, -h * 0.06, w, h * 0.13), g.lineTo(w, h), g.fill(), stains(g, w, h * 0.35, 'rgba(120,100,85,.35)', 8, 12);
  (g.fillStyle = '#4a4540'), g.fillRect(w * 0.06, h * 0.37, w * 0.88, h * 0.63), (g.fillStyle = '#a79f92'), g.fillRect(w * 0.14, h * 0.4, w * 0.32, h * 0.57), g.fillRect(w * 0.54, h * 0.4, w * 0.32, h * 0.57), (g.fillStyle = '#5d6264'), g.fillRect(w * 0.19, h * 0.43, w * 0.22, h * 0.5), g.fillRect(w * 0.59, h * 0.43, w * 0.22, h * 0.5);
  g.fillStyle = IRON; for (let k = 0; k <= 8; k++) g.fillRect(w * (0.03 + 0.113 * k), h * 0.36, 4, h * 0.64); for (const y of [0.42, 0.7, 0.95]) g.fillRect(0, h * y, w, 4);
}
function gate(g, w, h) {
  ground(g, w, h, '#2b2d30'); for (const x of [0.06, 0.53]) {
    (g.fillStyle = '#8f8a7d'), g.fillRect(w * x, h * 0.05, w * 0.41, h * 0.66); g.save(), g.beginPath(), g.rect(w * x, h * 0.05, w * 0.41, h * 0.66), g.clip(), (g.strokeStyle = IRON), (g.lineWidth = 4), g.beginPath();
    for (let k = -8; k < 14; k++) g.moveTo(w * x + k * 21, h * 0.05), g.lineTo(w * x + k * 21 + h * 0.66, h * 0.71), g.moveTo(w * x + k * 21, h * 0.71), g.lineTo(w * x + k * 21 + h * 0.66, h * 0.05); g.stroke(), g.restore();
    (g.fillStyle = '#3b3e42'), g.fillRect(w * x + 5, h * 0.76, w * 0.41 - 10, h * 0.19);
  }
}
const flag = (g, w, h) => { for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#c9cdd4' : '#26407f'), g.fillRect((w * k) / 9, 0, w / 9 + 1, h); (g.fillStyle = '#26407f'), g.fillRect(0, 0, w * 0.56, h * 0.36), (g.fillStyle = '#c9cdd4'), g.fillRect(w * 0.22, 0, w * 0.11, h * 0.36), g.fillRect(0, h * 0.14, w * 0.56, h * 0.07); };
const tag = (col, seed) => (g, w, h) => { ground(g, w, h, '#b7a895'), stains(g, w, h, 'rgba(150,130,112,.3)', seed, 9), scrawl(g, w * 0.08, h * 0.15, w * 0.84, h * 0.7, col, seed); };

const old = {
  name: 'liosion-h1 club', at: AT, seed: 30307, levels: 1, gf: 4.1, fh: 3, back: 0, first: 9, paint: BRICK, slab: [0.15, CAP],
  ring: [[-25.4, 6.7, 1], [-14.5, 2.6, 1], [-10.5, 13, 2], [-17.6, 15.7, 2], [-19.7, 10.3, 2], [-23.5, 11.7, 2]],
  frames: { N: { wall: 0 }, L: { wall: 1 }, S: { wall: 2 }, B: { wall: 3 }, C: { wall: 4 }, D: { wall: 5 } },
  storeys: {},
  plain: [['L', 0, null, 1.15, 4.1, 0, BRICK, 0.7], ['L', 0, null, -0.8, 1.15, 0, OCHRE, 0.8], ...['N', 'S', 'B', 'C', 'D'].map((f) => [f, 0, null, -0.8, 4.1, 0, 0xbcab95, 0.8])],
  boxes: [
    ['L', -0.05, 11.2, 4.02, 4.2, -0.1, 0.16, CAP], ['L', 0, 11.15, 1.1, 1.18, 0, 0.05, 0xc58a62],
    ['L', 0, 4.75, 4.2, 5.2, -0.35, 0, BRICK], ['L', 4.75, 6.8, 4.2, 4.72, -0.35, 0, 0xb08f7c], ['L', 6.8, 9.4, 4.2, 5.02, -0.35, 0, BRICK], ['L', 9.4, 11.15, 4.2, 4.84, -0.35, 0, BRICK],
    ['L', -0.03, 4.8, 5.2, 5.28, -0.4, 0.05, CAP], ['L', 6.76, 9.45, 5.02, 5.1, -0.4, 0.05, CAP],
    ['L', 0.12, 0.24, 0, 4.02, 0.02, 0.14, 0xcfc9be], ['L', 10.55, 10.67, 0, 4.02, 0.02, 0.14, 0xcfc9be],
    ['L', 4.35, 6.4, -0.4, 0.17, 0, 0.95, 0x9a9184], ['L', 4.5, 6.25, 0.17, 0.34, 0, 0.62, 0x9a9184], ['L', 4.6, 6.15, 0.34, 0.5, 0, 0.3, 0x9a9184],
    ['L', 4.42, 4.66, 0.5, 4.02, 0, 0.07, BRICK], ['L', 6.1, 6.34, 0.5, 4.02, 0, 0.07, BRICK], ['L', 6.62, 7.12, 1.28, 1.62, 0, 0.14, 0xcbc7bd],
    ['L', 1.6, 2.95, 1.34, 1.45, 0, 0.12, CAP], ['L', 7.8, 9.2, 1.34, 1.45, 0, 0.12, CAP],
  ],
  boards: [
    ['L', 1.7, 2.85, 1.45, 3.75, 0.04, 'liosion-h1 barred'], ['L', 7.9, 9.1, 1.45, 3.75, 0.04, 'liosion-h1 barred'], ['L', 4.72, 6.04, 0.5, 2.85, 0.05, 'liosion-h1 gate'],
    ['L', 0.9, 3.55, 2.88, 3.56, 0.12, 'liosion-h1 youth'], ['L', 4.38, 6.4, 2.86, 3.62, 0.14, 'liosion-h1 club'],
    ['L', 6.75, 7.2, 1.75, 3.45, 0.55, 'liosion-h1 flag', 0, 0.25], ['L', 9.85, 10.32, 2.6, 2.98, 0.04, 'liosion-h1 blue'],
    ['L', 0.4, 1.25, 1.95, 2.35, 0.03, 'liosion-h1 tag1'], ['L', 3.25, 4.2, 1.95, 2.4, 0.03, 'liosion-h1 tag1'], ['L', 6.7, 7.6, 1.75, 2.2, 0.03, 'liosion-h1 tag2'], ['L', 9.45, 10.4, 1.3, 1.95, 0.03, 'liosion-h1 tag3'],
  ],
  pictures: {
    'liosion-h1 club': [250, 94, club], 'liosion-h1 youth': [320, 82, youth], 'liosion-h1 barred': [130, 260, barred], 'liosion-h1 gate': [150, 267, gate], 'liosion-h1 flag': [54, 180, flag],
    'liosion-h1 blue': [50, 40, (g, w, h) => { ground(g, w, h, '#2f55a0'), (g.fillStyle = '#c8d2e6'); for (const y of [0.25, 0.5, 0.72]) g.fillRect(w * 0.15, h * y, w * 0.7, 3); }],
    'liosion-h1 tag1': [90, 42, tag('#26262a', 11)], 'liosion-h1 tag2': [90, 45, tag('#6f93b8', 23)], 'liosion-h1 tag3': [95, 65, tag('#1d1d20', 37)],
  },
  street: [['clear', 'L', 13.6, 1.5, 1.5, 'tree'], ['mulberry', 'L', -0.9, 0.7, 0.9], ['pine', 'L', 14.3, -1.6, 1.25]],
};

// ---- the flats
const SAND = 0xcdbba0, EDGE = 0xb7a78f, RAIL = 0xc9c3b6;
function fascia(g, w, h) {
  ground(g, w, h, '#c9c0ae'), stains(g, w, h, 'rgba(135,118,98,.35)', 3, 26);
  says(g, 'ΤΟΓΕΛΟΣ', w * 0.52, h * 0.52, w * 0.62, 'plain', h * 0.74, '#b5473b', 800); // the old letters have half peeled off
  const r = dice(9); g.fillStyle = '#c9c0ae'; for (let k = 0; k < 46; k++) g.fillRect(w * (0.2 + 0.64 * r()), h * (0.12 + 0.75 * r()), 5 + 15 * r(), 2 + 6 * r());
  for (const x of [0.04, 0.91]) (g.fillStyle = '#4d5355'), g.beginPath(), g.ellipse(w * (x + 0.025), h * 0.5, w * 0.022, h * 0.27, 0, 0, 7), g.fill();
  (g.strokeStyle = '#8b7f6e'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h);
}
function honda(g, w, h) { ground(g, w, h, '#26345f'), (g.fillStyle = '#dcdcd8'), g.fillRect(6, 6, w - 12, h - 12), says(g, 'HONDA', w / 2, h * 0.54, w * 0.86, 'slab', h * 0.74, '#a3242b', 800); }
const grille = (seed) => (g, w, h) => {
  ground(g, w, h, '#3a2c28'); for (const [x, a] of [[0.03, 0.29], [0.355, 0.29], [0.68, 0.29]]) {
    const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#3d4243'), f.addColorStop(1, '#1b1c1e'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * a, h * 0.8);
    g.save(), g.beginPath(), g.rect(w * x, h * 0.05, w * a, h * 0.8), g.clip(), (g.strokeStyle = 'rgba(150,140,130,.45)'), (g.lineWidth = 1.5), g.beginPath(); for (let k = -h; k < w; k += 15) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(), g.restore();
  }
  const r = dice(seed); for (let k = 0; k < 7; k++) (g.fillStyle = ['#5a564d', '#55302c', '#434d53'][k % 3]), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.6 + 0.15 * r()), 9 + 12 * r(), 8 + 10 * r());
  stains(g, w, h, 'rgba(160,140,120,.14)', seed + 3, 14);
};
function white(g, w, h) { ground(g, w, h, '#e4e2dc'), (g.strokeStyle = '#b9b6ae'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 4), (g.fillStyle = '#2a2d30'), g.beginPath(), g.moveTo(w * 0.32, h * 0.44), g.lineTo(w * 0.32, h * 0.26), g.arc(w / 2, h * 0.26, w * 0.18, Math.PI, 0), g.lineTo(w * 0.68, h * 0.44), g.fill(), g.strokeRect(w * 0.24, h * 0.56, w * 0.52, h * 0.32), (g.fillStyle = '#8d8a80'), g.fillRect(w * 0.84, h * 0.52, 7, 16); }

/** Door to a balcony, its brown blind let down by so much. */
const door = (down) => (g, w, h) => {
  ground(g, w, h, '#dedad0'); for (const x of [0.08, 0.54]) (g.fillStyle = '#4a565c'), g.fillRect(w * x, h * 0.05, w * 0.38, h * 0.9), (g.fillStyle = '#b9bdb8'), g.fillRect(w * x, h * 0.05, w * 0.15, h * 0.9);
  (g.fillStyle = '#5e4337'), g.fillRect(w * 0.04, 0, w * 0.92, h * down), (g.fillStyle = '#49332a'); for (let y = 4; y < h * down; y += 8) g.fillRect(w * 0.04, y, w * 0.92, 2);
};

const GF = 4.4, FH = 3.3, up = [0, 1, 2, 3].map((k) => GF + FH * k), TOP = GF + 4 * FH;
const flats = {
  name: 'liosion-h1 flats', at: AT, seed: 27310, levels: 5, gf: GF, fh: FH, back: 0, first: 9, sun: true, paint: SAND, slab: [0.2, EDGE], worn: 0.5,
  ring: [[25.5, -11.9, 2], [24.4, -2.1, 0], [11.8, -3, 1], [12.7, -13.2, 0]],
  frames: { F: { wall: 2 }, R: { wall: 0 } },
  storeys: { 2: [[10.24, 'blind']] },
  plain: [['F', 0, null, -0.8, GF, 0, 0xc4b196, 0.6], ['R', 0, null, -0.8, GF, 0, SAND, 0.5]],
  panes: [
    ...up.slice(1).map((y, k) => ['F', 0.3, 2.6, y + 0.1, y + 3.1, 0.04, WINDOW, 0, 1, k + 2]),
  ],
  boxes: [
    ['F', 0.35, 8.95, up[0] - 0.2, up[0] + 0.04, 0, 1.25, EDGE], ...up.slice(1).map((y) => ['F', 2.7, 8.85, y - 0.2, y + 0.04, 0, 1.25, EDGE]),
    ['F', 2.65, 8.9, TOP - 0.15, TOP + 0.2, 0, 1.3, EDGE], ['F', 0, 10.24, TOP + 0.02, TOP + 0.4, -0.25, 0.03, SAND],
    ['F', 0, 0.35, -0.8, 4.18, 0, 0.12, SAND], ['F', 3.4, 3.98, -0.8, 3.1, 0, 0.12, SAND], ['F', 8.3, 8.6, -0.8, 4.18, 0, 0.1, SAND], ['F', 0.35, 8.3, -0.8, 0.35, 0, 0.09, 0x8a7a6c],
    ['F', 0.2, 9.4, 2.62, 2.68, 1.95, 2.01, 0x8f9090], ['F', 0.2, 0.26, -0.3, 2.62, 1.95, 2.01, 0x8f9090], ['F', 9.34, 9.4, -0.3, 2.62, 1.95, 2.01, 0x8f9090],
    ['F', 8.8, 9.95, -0.4, 0.2, 0, 0.35, 0xa59a8a], ['F', 7.04, 7.16, -0.4, 3.85, 6.14, 6.26, 0x1f2022], ['F', 7, 7.2, 3.85, 5.9, 5.65, 6.75, 0x1f2022],
    ['F', 8.95, 9.5, 3.25, 3.55, 0, 0.05, 0x77695a], ['F', 8.4, 8.8, up[2] + 1.8, up[2] + 2.3, 0, 0.3, 0xd2d0c8],
  ],
  rails: [['F', 0.4, 8.9, up[0] + 0.04, 0.95, 1.2, 'bars', RAIL], ...up.slice(1).map((y) => ['F', 2.75, 8.8, y + 0.04, 0.95, 1.2, 'bars', RAIL]), ['F', 0, 2.6, TOP + 0.4, 0.7, -0.1, 'bars', RAIL]],
  boards: [
    ...up.flatMap((y, k) => [['F', 4.2, 5.6, y + 0.05, y + 2.4, 0.04, k % 2 ? 'liosion-h1 half' : 'liosion-h1 glass'], ['F', 7, 8.3, y + 0.05, y + 2.4, 0.04, k % 2 ? 'liosion-h1 glass' : 'liosion-h1 half']]), ['F', 1, 2.3, up[0] + 0.05, up[0] + 2.4, 0.04, 'liosion-h1 brown'],
    ['F', 0.38, 8.28, 3.15, 4, 0.16, 'liosion-h1 fascia'], ['F', 2.85, 5.6, 2.4, 3.16, 0.3, 'liosion-h1 honda'], ['F', 0.38, 3.38, 0.35, 3.12, 0.05, 'liosion-h1 grille1'], ['F', 4, 8.28, 0.35, 3.12, 0.05, 'liosion-h1 grille2'],
    ['F', 8.9, 9.8, 0.2, 2.55, 0.05, 'liosion-h1 white'], ...[0.5, 3.6, 6.4].map((u) => ['F', u, u + 0.07, 2.68, 4.1, 1.96, 'liosion-h1 strut', 0, 1.8]),
  ],
  pictures: {
    'liosion-h1 glass': [110, 185, door(0.12)], 'liosion-h1 half': [110, 185, door(0.45)], 'liosion-h1 brown': [110, 185, door(1)],
    'liosion-h1 fascia': [700, 76, fascia], 'liosion-h1 honda': [300, 84, honda], 'liosion-h1 grille1': [270, 250, grille(13)], 'liosion-h1 grille2': [385, 250, grille(29)],
    'liosion-h1 white': [100, 260, white], 'liosion-h1 strut': [8, 60, (g, w, h) => ground(g, w, h, '#dcdad4')],
  },
  street: [['clear', 'F', 4.3, 7.3, 1.5, 'tree'], ['mulberry', 'F', 10.4, 7.3, 0.8], ['planter', 'F', 10.4, 2.4], ['scooter', 'F', 5.2, 3.4, 90], ['scooter', 'F', 3.2, 3.5, 90]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_10': { 27310: flats }, '12_10': { 30307: old } };
