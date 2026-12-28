// Κηφισίας with Βάλτου in Αμπελόκηποι. Measured on Mapillary 1327041474471009, 354754293125205 and 161029069854595 (April 2022), 116227197899199, 470276878489796, 1823880854611500, 127944260003866, 414093494172023,
// 1478333642680556, 764264041346154 and 392808172882074 (August 2022).
// The rings are drawn in from those of the map: crossing the sight lines of two photos each puts the walls two to three metres behind it, and in between lie the front gardens that make this side of the avenue.
import { BIG, DOOR, SHOP, SMALL, ground, says } from './draw.js';

const AT = [2787, -1860];
const IRON = 0x8b8f8a, KERB = 0x2b2826, EARTH = 0x5d5a3c, PATH = 0xa9a59b, LOW = 0xb9b3a6;
const TEAL = 0x2f7468, BLUE = 0x2b4a86, AC = 0xd3d2cb;

const scribble = (cols) => (back) => (g, w, h) => {
  ground(g, w, h, back); g.lineCap = 'round';
  cols.forEach((col, i) => { const x = (w * (i + 0.12)) / cols.length, b = (w / cols.length) * 0.8; (g.strokeStyle = col), (g.lineWidth = h * 0.05); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(x + b * (0.14 + 0.23 * k), h * (0.5 + 0.08 * (k % 2)), b * 0.11, h * (0.3 - 0.05 * (k % 3)), 0.25 * k, 0.4 * k, 5.4 + 0.3 * k), g.stroke(); });
};
const street = (g, w, h) => { ground(g, w, h, '#24539b'); (g.strokeStyle = '#e8eef5'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6); };
const avenueName = (g, w, h) => { street(g, w, h), says(g, 'ΛΕΩΦ. ΚΗΦΙΣΙΑΣ', w / 2, h * 0.52, w * 0.86, 'plain', h * 0.34, '#f3f6fa'); };
const valtouName = (g, w, h) => { street(g, w, h), says(g, 'ΟΔΟΣ ΒΑΛΤΟΥ', w / 2, h * 0.52, w * 0.86, 'plain', h * 0.34, '#f3f6fa'); };

/** A window of these flats: marble frame, rolling shutter down or half down. */
const shutter = (g, w, h) => { ground(g, w, h, '#c9c3b5'), ground2(g, w * 0.1, h * 0.08, w * 0.8, h * 0.84, '#5b3a31'); (g.fillStyle = 'rgba(20,10,8,.45)'); for (let y = h * 0.1; y < h * 0.9; y += 6) g.fillRect(w * 0.1, y, w * 0.8, 2); };
const ground2 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const sash = (g, w, h) => { ground(g, w, h, '#d6d1c4'), ground2(g, w * 0.1, h * 0.08, w * 0.8, h * 0.84, '#2c3538'), ground2(g, w * 0.1, h * 0.08, w * 0.8, h * 0.24, '#8b8478'), ground2(g, w * 0.15, h * 0.34, w * 0.3, h * 0.55, '#7f8782'), ground2(g, w * 0.47, h * 0.32, w * 0.06, h * 0.6, '#e4e1d8'); };
/** One bay of windows up the house, no two neighbours alike. */
const bay = (front, u, wide, y0, fh, n, first = 0) => [...Array(n).keys()].map((k) => [front, u, u + wide, y0 + fh * k, y0 + fh * k + 1.4, 0.05, (k + first) % 2 ? 'kifisias-valtou shutter' : 'kifisias-valtou sash']);
const grille = (g, w, h) => { ground(g, w, h, '#b7b1a4'), ground2(g, w * 0.08, h * 0.1, w * 0.84, h * 0.82, '#1d1e1e'); (g.fillStyle = '#8d8a82'); for (let x = 0.16; x < 0.9; x += 0.12) g.fillRect(w * x, h * 0.1, 2, h * 0.82); };
const entrance = (g, w, h) => {
  ground(g, w, h, '#cdc8bc'), ground2(g, w * 0.13, h * 0.1, w * 0.74, h * 0.9, '#191a1b'); (g.strokeStyle = '#b5b6b0'), (g.lineWidth = 2), g.save(), g.beginPath(), g.rect(w * 0.16, h * 0.12, w * 0.42, h * 0.88), g.clip(), g.beginPath();
  for (let x = -h; x < w; x += 20) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), g.restore(), ground2(g, w * 0.58, h * 0.1, 5, h * 0.9, '#77766f');
};
const units = (front, list) => list.map(([u, y]) => [front, u, u + 0.85, y, y + 0.55, 0.05, 0.4, AC]);
const garden = (front, z, o, gate) => [
  [front, 0, z, -0.5, 0.06, 0, o, EARTH], [front, gate[0], gate[1], -0.45, 0.1, 0.05, o + 0.03, PATH],
  [front, 0, gate[0], -0.5, 0.42, o, o + 0.22, LOW], [front, gate[1], z, -0.5, 0.42, o, o + 0.22, LOW],
];
const fence = (front, z, o, gate) => [[front, 0, gate[0], 0.42, 1.05, o + 0.1, 'bars', IRON], [front, gate[1], z, 0.42, 1.05, o + 0.1, 'bars', IRON]];

const TAN = 0xc0a688;
const corner = {
  name: 'kifisias-valtou tan', at: AT, seed: 6393, levels: 6, gf: 4.1, fh: 3.05, back: 1, first: 1, sun: true, paint: TAN, slab: [0.2, 0xa89c8a], worn: 0.35,
  flats: { rail: 'bars', iron: 0xb5b1a6, cloth: TEAL, stripes: false },
  ring: [[26.28, 6.42, 1], [14.71, 2.02, 1], [20.4, -12.76, 0], [32.8, -8.05, 0]],
  frames: { V: { wall: 0 }, K: { wall: 1 }, G: { wall: 0, from: [-5.7, 0], to: [0, 0] } },
  storeys: { 0: [[6, 'flats'], [9.4, 'blind'], [12.37, 'flats']], 1: [[6.4, 'flats'], [9.6, 'blind'], [15.83, 'flats']] },
  plain: [['K', 0, 7.2, -0.8, 4.1, 0, 0xb9b0a2], ['K', 7.2, null, -0.8, 4.1, 0, 0xd0c3b0], ['V', 0, null, -0.8, 4.1, 0, 0xc1b9aa, 0]],
  boxes: [...garden('K', 15.83, 5.5, [4.3, 6.2]), ['G', 0, 5.7, -0.5, 0.42, -0.2, 0.02, LOW], ...units('V', [[3.5, 2.9], [6.2, 2.9], [9.1, 2.9], [1.6, 6.1], [3, 6.1]]), ...units('K', [[0.6, 2.9]]), ['V', 12.1, 12.24, -0.5, 16.2, 0, 0.12, 0xbdb6a6]],
  rails: [...fence('K', 15.83, 5.5, [4.3, 6.2]), ['G', 0, 5.7, 0.42, 1.05, -0.09, 'bars', IRON], ['K', 0, 3.5, -0.1, 0.95, 8.8, 'bars', KERB], ['K', 6.5, 14.6, -0.1, 0.95, 8.8, 'bars', KERB]],
  cloths: [['K', 0.5, 6.2, 10, 1.6, 0.9, TEAL], ['K', 0.5, 6.2, 13.05, 1.5, 0.6, 0x2a6a5c], ['K', 9.8, 15.6, 13.05, 1.6, 0.9, 0x35796a], ['V', 0.3, 5.8, 16.1, 1.5, 0.6, 0x3d6d60], ['K', 9.8, 15.6, 6.95, 1.4, 0.4, 0x2f7468]],
  boards: [...bay('K', 7.6, 1.2, 5.05, 3.05, 4), ...bay('V', 7.1, 1.2, 5.05, 3.05, 4), 
    ['K', 4.35, 6.1, 0.1, 3, 0.06, 'kifisias-valtou door'], ['K', 1.7, 2.9, 1.7, 3.1, 0.05, 'kifisias-valtou shutter'], ['K', 7.7, 8.8, 1.8, 3.1, 0.05, 'kifisias-valtou shutter'], ['K', 12.1, 13.2, 1.8, 3.1, 0.05, 'kifisias-valtou shutter'],
    ...[2, 4.7, 7.4, 10.4].map((u) => ['V', u, u + 1, 1.9, 3.2, 0.05, 'kifisias-valtou shutter']), ...[3.9, 9.8].map((u) => ['V', u, u + 0.9, 0.15, 0.75, 0.05, 'kifisias-valtou grille']),
    ['V', 1.2, 4.6, 0.85, 1.75, 0.03, 'kifisias-valtou tags'], ['V', 6.4, 9.6, 1.05, 1.75, 0.03, 'kifisias-valtou tags2'], ['V', 0.15, 0.95, 3.35, 3.75, 0.05, 'kifisias-valtou valtou'], ['K', 14.9, 15.7, 3.35, 3.75, 0.05, 'kifisias-valtou kifisias'],
  ],
  pictures: { 'kifisias-valtou sash': [90, 110, sash], 'kifisias-valtou door': [150, 250, entrance], 'kifisias-valtou shutter': [90, 110, shutter], 'kifisias-valtou grille': [80, 60, grille], 'kifisias-valtou tags': [330, 88, scribble(['#3aa0b4', '#34363a'])('#99927f')], 'kifisias-valtou tags2': [280, 62, scribble(['#2b2b2e', '#2b2b2e'])('#99927f')], 'kifisias-valtou valtou': [104, 52, valtouName], 'kifisias-valtou kifisias': [104, 52, avenueName] },
  hedges: [['K', 0.4, 3.9, 4.6, 0.9], ['K', 6.6, 9.4, 2.4, 0.9]],
  street: [
    ['clear', 'K', 0.2, 8.4, 2, 'tree'], ['clear', 'K', 9.8, 8.5, 2.5, 'tree'], ['mulberry', 'K', 0.3, 8.3, 1], ['mulberry', 'K', 8.4, 8.3, 1.1],
    ['palm', 'K', 12.4, 4.2, 0.32], ['bush', 'K', 14.3, 3.4, 0.9], ['bush', 'K', 10.8, 3.8, 0.8], ['bush', 'K', 3.4, 2.2, 0.9],
    ...[-6, 1, 8, 15, 22, 29].map((u) => ['clear', 'K', u, 23.6, 4.6, 'tree']), ['palm', 'K', 16.3, 24.5, 1.1], ['palm', 'K', -5, 23.6, 1],
    ...[-3, 0.5, 4, 7, 10.5, 13.5, 20.5, 24, 27.5].map((u, k) => ['bush', 'K', u, 23.6 + (k % 3) * 0.5 - 0.5, 1.1 + 0.2 * (k % 2)]), ['mulberry', 'K', 11.8, 24, 0.7],
    ...[1, 2.6, 4.2, 5.8].map((u) => ['bollard', 'V', u, 2.4]),
  ],
};

const BROWN = 0x8f7a66, GREY = 0xa29d92;
function fit(g, w, h) {
  ground(g, w, h, '#17181a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(120,120,125,.35)'), f.addColorStop(0.5, 'rgba(0,0,0,0)'), f.addColorStop(1, 'rgba(110,110,115,.3)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.save(), g.translate(w * 0.5, h * 0.25), g.rotate(Math.PI / 4), ground2(g, -h * 0.13, -h * 0.13, h * 0.26, h * 0.26, '#e8c51f'), g.restore(), says(g, '20', w * 0.5, h * 0.26, 60, 'plain', h * 0.17, '#17181a', 800);
  (g.fillStyle = '#eceae4'), g.beginPath(), g.ellipse(w * 0.38, h * 0.14, w * 0.055, h * 0.09, -0.2, 0, 7), g.fill();
  says(g, 'FIT STAR', w * 0.5, h * 0.6, w * 0.36, 'plain', h * 0.22, '#f1f0ec', 800), says(g, 'ΜΟΝΟ ΜΕ', w * 0.76, h * 0.1, w * 0.2, 'plain', h * 0.08, '#e8c51f'), says(g, "20' την εβδομάδα", w * 0.76, h * 0.2, w * 0.22, 'plain', h * 0.08, '#e8c51f');
  says(g, 'ΓΛΥΠΤΙΚΗ ΣΩΜΑΤΟΣ', w * 0.15, h * 0.5, w * 0.26, 'plain', h * 0.08, '#e8c51f'); for (let k = 0; k < 3; k++) ground2(g, w * 0.04, h * (0.59 + 0.07 * k), w * (0.2 - 0.03 * k), h * 0.025, '#c9c7c0');
  ground2(g, 0, h * 0.86, w, h * 0.14, '#e8c51f'), says(g, 'ΕΝΕΡΓΟΠΟΙΗΣΤΕ ΤΟ ΜΕΤΑΒΟΛΙΣΜΟ ΣΟΥ', w * 0.64, h * 0.935, w * 0.66, 'plain', h * 0.1, '#17181a');
}
function pilates(g, w, h) {
  ground(g, w, h, '#e9e7e0'), ground2(g, 0, 0, w, h * 0.14, '#17181a'), ground2(g, 0, h * 0.88, w, h * 0.12, '#17181a'), says(g, 'PILATES', w / 2, h * 0.075, w * 0.85, 'slab', h * 0.1, '#e8c51f');
  (g.strokeStyle = '#1b1b1d'), (g.lineWidth = 7), (g.lineCap = 'round'), g.strokeRect(w * 0.12, h * 0.2, w * 0.76, h * 0.62), g.beginPath(), g.moveTo(w * 0.2, h * 0.42), g.lineTo(w * 0.8, h * 0.42), g.moveTo(w * 0.5, h * 0.4), g.lineTo(w * 0.5, h * 0.58), g.lineTo(w * 0.24, h * 0.72), g.moveTo(w * 0.5, h * 0.58), g.lineTo(w * 0.76, h * 0.72), g.stroke(), (g.fillStyle = '#1b1b1d'), g.beginPath(), g.arc(w * 0.5, h * 0.32, 10, 0, 7), g.fill();
}
const training = (g, w, h) => { ground(g, w, h, '#2a2b2c'); says(g, 'PERSONAL TRAINING', w / 2, h * 0.2, w * 0.84, 'plain', h * 0.1, '#d9d7cf'); for (let k = 0; k < 4; k++) ground2(g, w * 0.14, h * (0.34 + 0.09 * k), w * (0.72 - 0.1 * (k % 2)), 3, '#a9a79f'); g.save(), g.translate(w * 0.5, h * 0.8), g.rotate(Math.PI / 4), ground2(g, -9, -9, 18, 18, '#e8c51f'), g.restore(); };
const doctor = (g, w, h) => { ground(g, w, h, '#2b7a68'), ground2(g, w * 0.08, h * 0.38, w * 0.1, h * 0.12, '#d8453b'), ground2(g, w * 0.115, h * 0.3, w * 0.03, h * 0.28, '#d8453b'), says(g, 'ΙΑΤΡΕΙΟ', w * 0.58, h * 0.45, w * 0.7, 'plain', h * 0.42, '#eef2ee'); };
const fitstar = {
  name: 'kifisias-valtou fit star', at: AT, seed: 5420, levels: 6, gf: 4.1, fh: 3.05, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.2, 0xa59a89], worn: 0.5,
  flats: { rail: 'bars', iron: 0xaaa79c, cloth: 0x2f7a68, stripes: false },
  ring: [[5.83, 24.25, 1], [11.33, 11.18, 1], [20.6, 14.6, 0], [15.7, 27.9, 0]],
  frames: { K: { wall: 0 }, V: { wall: 1 }, G: { wall: 1, from: [9.86, 0], to: [15.4, 0] } },
  storeys: { 0: [[2.8, 'blind'], [11.5, 'flats'], [14.18, 'blind']], 1: [[6.9, 'blind'], [9.88, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.1, 0, 0xb5ab95], ['V', 0, null, -0.8, 4.1, 0, GREY, 0.4]],
  boxes: [...garden('K', 14.18, 5.2, [6.9, 8.8]), ['G', 0, 5.5, -0.5, 0.42, -0.2, 0.02, LOW], ...units('V', [[0.1, 3.4], [2.4, 3.4]]), ...units('K', [[12.9, 3]]), ['V', 0, 9.88, 13.05, 13.25, 0, 0.12, 0xa59a89]],
  rails: [...fence('K', 14.18, 5.2, [6.9, 8.8]), ['G', 0, 5.5, 0.42, 1.05, -0.09, 'bars', IRON], ['K', 1.5, 13.8, -0.1, 0.95, 8.5, 'bars', KERB]],
  cloths: [['K', 7.2, 11.3, 7, 1.5, 0.9, 0x2f7a68], ['K', 7.2, 11.3, 10.05, 1.5, 0.8, 0x2f7a68], ['K', 7.2, 11.3, 13.1, 1.3, 0.5, 0x33705f]],
  boards: [...bay('K', 1.1, 1.3, 5.05, 3.05, 4, 1), ...bay('K', 12.2, 1.3, 5.05, 3.05, 4), ...bay('V', 0.6, 1.3, 5.05, 3.05, 4), ...bay('V', 3.8, 1.2, 5.05, 3.05, 4, 1), 
    ['K', 0.35, 6.6, 1.35, 3.8, 0.12, 'kifisias-valtou fit', 0.12], ['K', 7, 8.7, 0.1, 3.2, 0.06, 'kifisias-valtou door'], ['K', 9.2, 10.5, 1.3, 2.9, 0.06, 'kifisias-valtou training'], ['K', 10.65, 12.5, 1.1, 3.5, 0.08, 'kifisias-valtou pilates'],
    ['V', 0.6, 1.8, 1.9, 3.25, 0.05, 'kifisias-valtou shutter'], ['V', 3.8, 5, 1.9, 3.15, 0.05, 'kifisias-valtou shutter'], ['V', 7.1, 8.4, 1.75, 3.15, 0.05, 'kifisias-valtou grille'], ['V', 0.8, 1.7, 0.1, 0.7, 0.05, 'kifisias-valtou grille'],
    ['V', 8.95, 9.75, 3.4, 3.8, 0.05, 'kifisias-valtou valtou'], ['K', 8, 10.9, 10.45, 11.25, 1.5, 'kifisias-valtou doctor'],
  ],
  pictures: { 'kifisias-valtou sash': [90, 110, sash], 'kifisias-valtou fit': [625, 245, fit], 'kifisias-valtou door': [150, 250, entrance], 'kifisias-valtou shutter': [90, 110, shutter], 'kifisias-valtou grille': [80, 60, grille], 'kifisias-valtou training': [130, 160, training], 'kifisias-valtou pilates': [185, 240, pilates], 'kifisias-valtou doctor': [200, 55, doctor], 'kifisias-valtou valtou': [104, 52, valtouName] },
  street: [['clear', 'K', 7, 7, 7, 'tree'], ['palm', 'K', 4.6, 4.3, 1.1], ['mulberry', 'K', 1.6, 3.6, 0.7], ['palm', 'K', 12.6, 3.6, 0.38], ['bush', 'K', 10.4, 3.2, 0.7], ...[5.5, 7.1, 8.7].map((u) => ['bollard', 'V', u, 1.7])],
};

function kodak(g, w, h) {
  ground(g, w, h, '#e6b420'), ground2(g, 0, 0, w * 0.2, h, '#c23527'), says(g, 'Kodak', w * 0.1, h * 0.3, w * 0.17, 'plain', h * 0.38, '#f3d54a'), says(g, 'ΠΡΟΪΟΝΤΑ', w * 0.1, h * 0.72, w * 0.17, 'plain', h * 0.3, '#f6f0e4');
  says(g, 'FILM', w * 0.28, h * 0.35, w * 0.12, 'plain', h * 0.45, '#2a2420', 800), says(g, 'ΨΗΦΙΑΚΕΣ ΕΚΤΥΠΩΣΕΙΣ', w * 0.72, h * 0.5, w * 0.5, 'plain', h * 0.42, '#2a2420', 800);
}
const RAISED = 1.9;
const steps = {
  name: 'kifisias-valtou steps', at: AT, seed: 5419, levels: 6, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: true, paint: 0x97897b, slab: [0.22, 0xa89d8f], worn: 0.4,
  flats: { rail: 'bars', iron: 0xa3a19a, cloth: BLUE, stripes: false },
  ring: [[6.2, 24.4, 0], [15.7, 27.9, 2], [13.4, 32.7, 0], [8.1, 45, 1], [-0.55, 40.9, 1]],
  frames: { K: { wall: 4 }, S: { wall: 3 } },
  storeys: { 4: [[0.3, 'blind'], [6.2, 'flats'], [13.1, 'blind'], [17.82, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.9, 0, 0xb7b094], ['S', 0, null, -0.8, 4.9, 0, 0xaba48c]],
  panes: [['K', 11.6, 15, 0, 1.12, 0.05, SHOP, SMALL]],
  boxes: [
    ...garden('K', 17.82, 5.6, [6.4, 9.4]), ...[...Array(9).keys()].map((k) => ['K', 6.8, 9.1, -0.4, RAISED - 0.21 * k, k ? 0.6 + 0.3 * (k - 1) : 0, 0.6 + 0.3 * k, k % 2 ? 0xb7b2a8 : 0xc4bfb4]),
    ['K', 6.5, 6.8, -0.4, 1.3, 0, 3.1, 0xd2cec4], ['K', 9.1, 9.4, -0.4, 1.3, 0, 3.1, 0xd2cec4], ['K', 9.4, 17.3, 1.75, 1.95, 0, 1, 0xa89d8f], ['K', 6.75, 7.05, RAISED, 4.5, 0, 0.15, 0x9d9686], ['K', 8.95, 9.25, RAISED, 4.5, 0, 0.15, 0x9d9686], ['K', 6.75, 9.25, 4.25, 4.5, 0, 0.16, 0x9d9686],
    ['K', 0, 18.6, 17, 17.2, 0, 1.6, 0x9a9087], ...units('K', [[5.2, 1.3]]),
  ],
  rails: [...fence('K', 17.82, 5.6, [6.4, 9.4]), ['K', 9.4, 17.3, 1.95, 0.95, 0.96, 'bars', IRON], ['K', 0.5, 17, -0.1, 0.95, 8.8, 'bars', KERB]],
  cloths: [['K', 9.9, 17.4, 7.75, 1.5, 0.9, BLUE], ['K', 0.4, 6, 7.75, 1.4, 0.7, BLUE], ['K', 0.4, 6, 10.8, 1.5, 0.8, 0x2f55a0], ['K', 0.4, 6, 13.85, 1.4, 0.9, 0xc9c2b2]],
  boards: [...bay('K', 7.3, 1.4, 5.85, 3.05, 4), ...bay('K', 10.9, 1.4, 5.85, 3.05, 4, 1), ['K', 9.7, 11.1, 2.7, 4.2, 0.05, 'kifisias-valtou sash'], ['S', 2, 3.4, 2.7, 4.2, 0.05, 'kifisias-valtou shutter'], ['S', 5.6, 7, 2.7, 4.2, 0.05, 'kifisias-valtou shutter'], ['K', 7.05, 8.95, RAISED, 4.25, 0.06, 'kifisias-valtou door'], ['K', 13.4, 14.8, 2.1, 4.2, 0.05, 'kifisias-valtou roller'], ['K', 9.9, 15.2, 1.15, 1.72, 0.3, 'kifisias-valtou kodak', 0.15], ['K', 2, 3.4, 2.4, 4.2, 0.05, 'kifisias-valtou roller']],
  pictures: { 'kifisias-valtou sash': [90, 110, sash], 'kifisias-valtou shutter': [90, 110, shutter], 'kifisias-valtou door': [150, 250, entrance], 'kifisias-valtou roller': [100, 140, (g, w, h) => { ground(g, w, h, '#a7a69d'); (g.fillStyle = '#85847c'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); }], 'kifisias-valtou kodak': [560, 60, kodak] },
  street: [['clear', 'K', 9, 7, 8, 'tree'], ['mulberry', 'K', 1.2, 4.2, 1], ['bush', 'K', 12, 3.4, 1.1], ['bush', 'K', 15.4, 4, 1.7], ['bush', 'K', 16.6, 3.2, 1.6],
    ...[-1, 6, 13, 20].map((u) => ['clear', 'K', u, 23.3, 4.6, 'tree']), ['palm', 'K', 14.2, 23.3, 1.1], ...[-1, 3, 6.5, 10, 18].map((u) => ['bush', 'K', u, 23.3, 1.2])],
};

function bobo(g, w, h) {
  ground(g, w, h, '#33323a'), says(g, 'l. bobo', w * 0.5, h * 0.1, w * 0.6, 'plain', h * 0.085, '#e9e6df', 400), says(g, 'hair & nails', w * 0.5, h * 0.19, w * 0.74, 'slab', h * 0.065, '#e9e6df', 400);
  ground2(g, w * 0.16, h * 0.27, w * 0.7, h * 0.73, '#12151a'), ground2(g, w * 0.2, h * 0.3, w * 0.28, h * 0.68, '#3f4a4e'), ground2(g, w * 0.54, h * 0.3, w * 0.28, h * 0.68, '#39464a'), ground2(g, w * 0.56, h * 0.36, w * 0.22, h * 0.16, '#c9b9a6'), ground2(g, w * 0.24, h * 0.62, w * 0.5, h * 0.03, '#d9a93a');
}
function leonidas(g, w, h) {
  ground(g, w, h, '#2f6cab'), ground2(g, w * 0.05, h * 0.05, w * 0.9, h * 0.24, '#1f2a55'), says(g, 'Leonidas', w * 0.5, h * 0.17, w * 0.8, 'slab', h * 0.13, '#d9b45a'), ground2(g, w * 0.13, h * 0.35, w * 0.74, h * 0.65, '#1b1c20'), ground2(g, w * 0.46, h * 0.36, w * 0.4, h * 0.62, '#d9d6cd'); (g.fillStyle = '#b4b1a8'); for (let x = 0.5; x < 0.86; x += 0.07) g.fillRect(w * x, h * 0.36, 2, h * 0.62);
}
function chrysalis(g, w, h) {
  ground(g, w, h, '#d9d4c6'), ground2(g, w * 0.08, h * 0.12, w * 0.84, h * 0.76, '#dcbf63'); (g.fillStyle = '#b8642a'); for (const s of [-1, 1]) g.beginPath(), g.ellipse(w * 0.21 + s * 13, h * 0.45, 13, 20, s * 0.6, 0, 7), g.fill(); says(g, 'Χρυσαλλίς', w * 0.62, h * 0.5, w * 0.5, 'brush', h * 0.34, '#6f5524');
}
const shops = {
  name: 'kifisias-valtou shops', at: AT, seed: 6274, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xb7aca0, slab: [0.24, 0xc3bcb0], worn: 0.4,
  flats: { rail: 'bars', iron: 0xc6c4bc, cloth: BLUE, stripes: false },
  ring: [[24.55, -28, 0], [37.5, -22.2, 2], [32.8, -8.05, 0], [18.82, -13.36, 1]],
  frames: { K: { wall: 3 } },
  storeys: { 3: [[6.2, 'blind'], [15.72, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.6, 0, 0xbfb6a8]],
  panes: [['K', 6, 8.6, 0.5, 3.6, 0.05, BIG, SMALL], ['K', 9.1, 11.9, 0.1, 2.3, 0.05, SHOP, SMALL], ['K', 0.4, 1.8, 0, 2.6, 0.05, DOOR]],
  boxes: [['K', 5.4, 5.8, -0.8, 4.3, 0, 0.14, 0xa99f90], ['K', 8.65, 8.95, -0.8, 4.3, 0, 0.1, 0xd6d0c2], ['K', 0, 15.7, 20, 20.25, 0, 0.7, 0xc3bcb0]],
  cloths: [['K', 6.4, 9.6, 7.6, 1.5, 0.9, BLUE], ['K', 9.8, 15.5, 7.6, 1.5, 0.8, 0x4a5f80], ['K', 6.4, 12.4, 10.7, 1.5, 0.4, BLUE], ['K', 6.4, 12.4, 16.9, 1.5, 0.7, 0x2f55a0], ['K', 6.4, 13, 20, 1.5, 0.7, 0x2b4a86], ['K', 13.1, 15.6, 20, 1.5, 0.9, 0x4f8f92]],
  boards: [...bay('K', 3.6, 1.5, 5.55, 3.1, 5, 1), ['K', 2.3, 5.35, 0, 4.2, 0.06, 'kifisias-valtou bobo', 0.15], ['K', 9.1, 11.95, 2.45, 3.95, 0.08, 'kifisias-valtou chrysalis', 0.1], ['K', 12.2, 15.3, 0, 4.2, 0.08, 'kifisias-valtou leonidas', 0.15]],
  pictures: { 'kifisias-valtou sash': [90, 110, sash], 'kifisias-valtou shutter': [90, 110, shutter], 'kifisias-valtou bobo': [305, 420, bobo], 'kifisias-valtou chrysalis': [285, 150, chrysalis], 'kifisias-valtou leonidas': [310, 420, leonidas] },
  street: [['clear', 'K', 9.5, 4.6, 2.6], ['kiosk', 'K', 9.5, 4.7, 3.2], ['mulberry', 'K', 2, 5.4, 0.5], ['scooter', 'K', 4.4, 2, 90]],
};

const flatsBehind = {
  name: 'kifisias-valtou brown', at: AT, seed: 6278, levels: 6, gf: 4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0x8d7460, slab: [0.2, 0xa39786], worn: 0.4,
  flats: { rail: 'bars', iron: 0xb0ab9e, cloth: 0x2a7d76, stripes: false },
  ring: [[26.28, 6.42, 0], [30, -3.3, 2], [33.4, -1.9, 2], [37.1, -11.4, 0], [48.5, -7, 2], [39.6, 11.55, 1]],
  frames: { V: { wall: 5 } },
  storeys: { 5: [[0.9, 'blind'], [7.9, 'flats'], [10.7, 'blind'], [14.27, 'flats']] },
  plain: [['V', 0, null, -0.8, 4, 0, 0x7a6555, 0]],
  boxes: [['V', 0.05, 0.2, -0.5, 19, 0, 0.12, 0xb3a996], ['V', 6.2, 7.7, 1.95, 2.05, 0, 0.7, 0xa39786], ...units('V', [[0.9, 2.5], [10.5, 1.9]])],
  cloths: [['V', 1.1, 7.7, 6.85, 1.6, 1, 0x2a7d76], ['V', 1.1, 7.7, 9.9, 1.3, 0.3, 0x2c5f58], ['V', 10.9, 14, 12.95, 1.5, 1, 0x2b8a62], ['V', 1.1, 7.7, 19.1, 1.4, 0.4, 0x2c7f7a]],
  boards: [...bay('V', 8.7, 1.2, 4.95, 3.05, 5), ...[2.4, 5.3, 8.3, 11.2].map((u) => ['V', u, u + 1.15, 2.1, 3.25, 0.05, 'kifisias-valtou shutter']), ...[2.4, 5, 8.3, 11.3].map((u) => ['V', u, u + 1.1, 0.2, 1.1, 0.05, 'kifisias-valtou grille']), ['V', 6.5, 7.4, -0.1, 1.9, 0.05, 'kifisias-valtou door'], ['V', 2.2, 5, 1.2, 1.9, 0.03, 'kifisias-valtou tags3']],
  pictures: { 'kifisias-valtou sash': [90, 110, sash], 'kifisias-valtou shutter': [90, 110, shutter], 'kifisias-valtou grille': [80, 60, grille], 'kifisias-valtou door': [150, 250, entrance], 'kifisias-valtou tags3': [250, 62, scribble(['#2f2a28', '#2d5a40'])('#51423a')] },
  street: [['pine', 'V', 16.2, 0.4, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_19': { 6393: corner, 5420: fitstar, 5419: steps, 6274: shops, 6278: flatsBehind } };
