// Μεσογείων, the low orange house with the boards at Χολαργός. Mapillary 1368666206839309, 193507025967548, 988324755238699, 863231091205473 and 544982886660659 (11 September 2020), 1000628064007949 and 1635950919930246 (23 September 2020).
// The canopy of the tyre shop is 4.5 m deep in the photographs; the pavement of the map leaves room for 2.7.
// The cameras of the avenue stand further from the wall than their positions say: widths there are scaled to the 18.9 m of the map, heights by the same factor.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [4734, -2860];
const PLUM = '#4a2a36', SAND = 0xdcaa78, RIM = 0xc89a78, IRON = 0x4a2f2a, RED = 0xa3282f, BLUE = 0x294470;

const mark = (g, x, y, s, k) => { // the banners show dancers: here only their sweep
  g.save(), g.translate(x, y), g.scale(s, s), (g.fillStyle = '#cfc0c4'), g.beginPath();
  if (k % 3 === 0) g.moveTo(-0.7, 0.45), g.quadraticCurveTo(-0.1, 0.1, 0.1, -0.5), g.quadraticCurveTo(0.2, 0.1, 0.75, 0.2), g.quadraticCurveTo(0.1, 0.3, -0.7, 0.45);
  else if (k % 3 === 1) g.moveTo(-0.6, -0.4), g.quadraticCurveTo(-0.1, 0.5, 0.7, -0.1), g.quadraticCurveTo(0.3, 0.55, -0.1, 0.45), g.quadraticCurveTo(-0.5, 0.3, -0.6, -0.4);
  else g.moveTo(-0.7, 0.3), g.quadraticCurveTo(-0.2, -0.6, 0.5, -0.3), g.quadraticCurveTo(0, -0.2, 0.1, 0.45), g.quadraticCurveTo(-0.2, 0, -0.7, 0.3);
  g.fill(), g.restore();
};
const band = (back) => (g, w, h) => { ground(g, w, h, back); for (let k = 0; k < 7; k++) if (k !== 3) mark(g, w * (0.08 + 0.14 * k), h * 0.5, h * 0.55, k); says(g, 'Artemovimento', w * 0.5, h * 0.5, w * 0.17, 'brush', h * 0.32, '#e6dcdc'); };
function arte(g, w, h) {
  ground(g, w, h, PLUM), says(g, 'Arte', w * 0.34, h * 0.48, w * 0.2, 'brush', h * 0.72, '#efe6e4'), says(g, 'movimento', w * 0.58, h * 0.54, w * 0.32, 'plain', h * 0.36, '#efe6e4');
  ['CAPOEIRA', 'ACROBATICS', 'DANCE'].forEach((t, k) => says(g, t, w * 0.12, h * (0.3 + 0.2 * k), w * 0.16, 'plain', h * 0.13, '#d9c9cb')), ['PILATES', 'YOGA', 'GYROKINESIS'].forEach((t, k) => says(g, t, w * 0.88, h * (0.3 + 0.2 * k), w * 0.16, 'plain', h * 0.13, '#d9c9cb'));
}
function capoeira(g, w, h) {
  ground(g, w, h, '#e9e8e4');
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#2f3032', '#8d8d8b', '#5b5c5d', '#b9b8b4'][k % 4]), g.beginPath(), g.moveTo(w * (0.02 + 0.055 * (k % 7)), h * (0.1 + 0.2 * (k % 4))), g.lineTo(w * (0.07 + 0.055 * (k % 7)), h * (0.05 + 0.21 * (k % 4))), g.lineTo(w * (0.06 + 0.055 * (k % 7)), h * (0.3 + 0.21 * (k % 4))), g.fill();
  says(g, 'capoeira', w * 0.69, h * 0.5, w * 0.56, 'plain', h * 0.5, '#1f2022', 800);
}
const pilates = (g, w, h) => { ground(g, w, h, '#d9d6d2'), says(g, 'pilates', w * 0.36, h * 0.16, w * 0.6, 'plain', h * 0.17, '#4a4648', 400); (g.strokeStyle = '#8d8689'), (g.lineWidth = h * 0.09), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.15, h * 0.78), g.quadraticCurveTo(w * 0.5, h * 0.25, w * 0.85, h * 0.72), g.stroke(); };
function thai(g, w, h) { // the photograph on it shows a massage: only its colours are kept
  const f = g.createLinearGradient(0, h * 0.3, 0, h); f.addColorStop(0, '#dcc391'), f.addColorStop(1, '#c9b083'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#243a5e'), g.beginPath(), g.ellipse(w * 0.22, h * 0.72, w * 0.3, h * 0.17, 0.08, 0, 7), g.fill();
  (g.fillStyle = '#6d2236'), g.beginPath(), g.moveTo(w * 0.45, h * 0.9), g.quadraticCurveTo(w * 0.72, h * 0.8, w * 0.76, h * 0.46), g.quadraticCurveTo(w * 0.94, h * 0.5, w * 0.87, h * 0.9), g.fill();
  (g.fillStyle = '#1b2a40'), g.fillRect(0, 0, w, h * 0.35), g.fillRect(0, h * 0.89, w, h * 0.11);
  (g.fillStyle = '#b5281f'), g.fillRect(w * 0.03, h * 0.03, w * 0.11, h * 0.2), (g.fillStyle = '#e8b04a'), g.beginPath(), g.arc(w * 0.085, h * 0.11, w * 0.025, 0, 7), g.fill();
  says(g, 'THAI SPIRIT', w * 0.58, h * 0.1, w * 0.76, 'slab', h * 0.16, '#efd98a'), says(g, 'MASSAGE', w * 0.58, h * 0.22, w * 0.42, 'slab', h * 0.095, '#efd98a');
  for (const [t, x] of [['RELAX', 0.12], ['THERAPY', 0.46], ['SEMINARS', 0.84]]) says(g, t, w * x, h * 0.305, w * 0.27, 'plain', h * 0.055, '#efe9d6');
}
function electronics(g, w, h) {
  ground(g, w, h, '#1f3f78'), (g.strokeStyle = '#7fa6d8'), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(w * 0.07, h * 0.45, h * 0.27, 0, 7), g.stroke();
  says(g, 'ΗΛΕΚΤΡΟΝΙΚΑ', w * 0.55, h * 0.42, w * 0.8, 'slab', h * 0.62, '#d8343a'), says(g, 'ΕΜΠΟΡΙΟ · ΕΓΚΑΤΑΣΤΑΣΕΙΣ', w * 0.5, h * 0.85, w * 0.8, 'plain', h * 0.17, '#dfe6ee');
}
const tyres = (g, w, h) => { ground(g, w, h, '#b81f2c'), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.5, h * 0.5, w * 0.92, 'slab', h * 0.74, '#f4efe6', 800); };
const works = (g, w, h) => { ground(g, w, h, '#b81f2c'), ['ΑΝΑΡΤΗΣΕΙΣ', 'ΕΥΘΥΓΡΑΜΜΙΣΕΙΣ', 'ΕΛΑΣΤΙΚΑ - ΜΟΤΟ', 'ΖΑΝΤΕΣ', 'ΖΥΓΟΣΤΑΘΜΙΣΕΙΣ'].forEach((t, k) => says(g, t, w * 0.5, h * (0.12 + 0.19 * k), w * 0.92, 'plain', h * 0.17, '#f2cf3d')); };
const place = (g, w, h) => { ground(g, w, h, '#b81f2c'), says(g, 'ΜΕΣΟΓΕΙΩΝ', w * 0.5, h * 0.32, w * 0.86, 'plain', h * 0.26, '#f2cf3d'), says(g, 'ΧΟΛΑΡΓΟΣ', w * 0.5, h * 0.68, w * 0.86, 'plain', h * 0.26, '#f2cf3d'); };
const kleber = (g, w, h) => { ground(g, w, h, '#e4e4df'), says(g, 'Kleber', w * 0.5, h * 0.52, w * 0.8, 'plain', h * 0.7, '#20355f', 800); };
function garage(g, w, h) {
  ground(g, w, h, '#17171a'); for (let k = 0; k < 9; k++) (g.strokeStyle = k % 2 ? '#303135' : '#3c3d42'), (g.lineWidth = w * 0.045), g.beginPath(), g.arc(w * (0.14 + 0.09 * k), h * (k % 2 ? 0.66 : 0.86), w * 0.075, 0, 7), g.stroke();
  (g.fillStyle = '#a5252c'), g.fillRect(w * 0.68, h * 0.52, w * 0.2, h * 0.42), (g.fillStyle = '#d7dbdc'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.025);
}
const michelin = (g, w, h) => { ground(g, w, h, '#1f4f9c'), g.save(), g.translate(w * 0.5, h * 0.52), g.rotate(-Math.PI / 2), says(g, 'MICHELIN', 0, 0, h * 0.88, 'plain', w * 0.62, '#f3f3ee', 800), g.restore(); };
const grille = (g, w, h) => { ground(g, w, h, '#77736c'), (g.fillStyle = '#8f7a62'), g.fillRect(w * 0.35, h * 0.1, w * 0.35, h * 0.75); (g.strokeStyle = '#3f3d3b'), (g.lineWidth = 2), g.beginPath(); for (let y = 0; y < h; y += 9) g.moveTo(0, y), g.lineTo(w, y); for (let x = 0; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#a19c92'), g.fillRect(0, 0, w, h * 0.09); };
const milky = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#75837d'), f.addColorStop(0.5, '#586862'), f.addColorStop(1, '#6d7a74'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(235,240,236,.25)'), g.fillRect(0, h * 0.34, w, h * 0.05); (g.strokeStyle = '#8d8a84'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.stroke(); };
const salon = (g, w, h) => { ground(g, w, h, '#544a46'), says(g, 'hair & beauty salon', w * 0.5, h * 0.5, w * 0.94, 'plain', h * 0.62, '#b9aea6', 400); };

const T = 4.6, slab = (f, a, z, d) => ['' + f, a, z, T + d, 4.95 - d, 0, 1.3 - d, RIM];
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0, 0.35, 0xd9d8d2];
const house = {
  name: 'mesogion-h16 boards', at: AT, seed: 16733, levels: 2, gf: T, fh: 3.6, back: 0, first: 1, paint: SAND, slab: [0.3, RIM],
  ring: [[8.5, -4.5, 1], [11.4, -1.6, 1], [13.1, -2.7, 1], [18.1, 1.5, 2], [17, 3.6, 1], [20.1, 5.5, 1], [6.4, 22.9, 2], [-1.3, 16.7, 2], [-8.6, 3.6, 1]],
  frames: { C: { wall: 0 }, J: { wall: 1 }, P: { wall: 2 }, L: { wall: 3 }, K: { wall: 4 }, V: { wall: 5 }, N: { wall: 8 } },
  storeys: { 0: [[4.1, 'blind']], 1: [[2.02, 'blind']], 2: [[6.53, 'blind']], 3: [[2.37, 'blind']], 4: [[3.64, 'blind']], 5: [[22.14, 'blind']], 8: [[18.92, 'blind']] },
  flats: { rail: 'bars', iron: IRON, cloth: false },
  worn: { V: 0.4, P: 0.25 },
  plain: [['N', 0, 6.8, -0.8, T, 0, BLUE], ['N', 6.8, null, -0.8, T, 0, RED], ['C', 0, null, -0.8, T, 0, BLUE], ['J', 0, null, -0.8, T, 0, 0xcdb79f], ['P', 0, null, -0.8, T, 0, 0xcdb79f], ['L', 0, null, -0.8, T, 0, 0xcdb79f], ['K', 0, null, -0.8, T, 0, 0xcdb79f], ['V', 0, 11, -0.8, T, 0, 0xc9beb0, 0.5], ['V', 11, null, -0.8, T, 0, 0x93867e]],
  panes: [
    ['N', 0.7, 3.1, 0.3, 3.6, 0.05, BIG, SMALL], ['N', 3.6, 6.4, 0.1, 3.6, 0.05, BIG, SMALL], ['N', 7, 8.3, 0.3, 3.1, 0.05, SHOP, SMALL], ['N', 11.6, 14.2, 0.4, 3.1, 0.05, BIG, SMALL], ['N', 15, 17.6, 0.4, 2.5, 0.05, BIG, SMALL],
    ['N', 8.6, 9.9, 5.6, 7.4, 0.04, WINDOW, 0, 1, 1], ['C', 0.7, 3.4, 0.4, 3.6, 0.05, BIG, SMALL], ['C', 0.4, 1.4, 5.7, 7.3, 0.04, WINDOW, 0, 1, 1],
    ['P', 3.6, 4.9, 0, 2.7, 0.05, DOOR], ['P', 0.4, 2.6, 0.2, 2.9, 0.05, BIG, SMALL], ['P', 0.5, 2, 5.4, 7.3, 0.04, WINDOW, 0, 1, 1],
    ['V', 1, 2.8, 5, 7.4, 0.04, WINDOW, 0, 1, 1], ['V', 5.6, 7, 5.7, 7.3, 0.04, WINDOW, 0, 1, 1], ['V', 11.2, 12.7, 5, 7.3, 0.04, WINDOW, 0, 1, 1], ['V', 15.4, 16.9, 5, 7.3, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    slab('N', -0.91, 18.92, 0), slab('C', 0, 5, 0.006), slab('J', -0.95, 1.95, 0.012), slab('P', -0.9, 7.5, 0.018), slab('L', 0, 3.3, 0.024), slab('K', -0.9, 3.6, 0.03), slab('V', 0, 23, 0.036),
    ...[['N', -0.35, 18.92], ['C', 0, 4.45], ['J', -0.37, 1.95], ['P', -0.35, 6.9], ['L', 0, 2.7], ['K', -0.35, 3.6], ['V', 0, 22.5]].map(([f, a, z], k) => [f, a, z, 8.2, 8.5 - k * 0.006, 0, 0.5 - k * 0.006, RIM]),
    ['N', 0, 7.2, 4.95, 9.2, 1.12, 1.28, 0xc98a5c], ['N', 11.2, 18.3, 4.96, 9.9, 1.32, 1.42, 0x8d8a82], ['N', 11.5, 11.62, 4.95, 9.6, 0.4, 0.52, 0x77746d], ['N', 17.8, 17.92, 4.95, 9.6, 0.4, 0.52, 0x77746d],
    ['N', 0, 0.45, -0.8, T, 0, 0.12, 0xd9d3c6], ['N', 17.75, 18.15, -0.8, 3.2, 0, 0.1, 0xa39c90], ['N', 11.05, 11.4, -0.8, 3.2, 0, 0.12, RED], ['N', 14.35, 14.8, -0.8, 3.2, 0, 0.12, RED],
    ['N', 7.22, 7.36, -0.3, 3.62, 2.58, 2.7, RED], ['N', 15.75, 15.89, -0.3, 3.62, 2.58, 2.7, RED], ['N', 6.95, 18.85, 3.52, 3.62, 2.6, 2.68, 0x6f3432],
    ['N', 7.45, 8.15, 0.1, 2.7, 2.58, 2.66, 0x1f4f9c], cooler('N', 10.2, 6.5),
    ['P', 2.9, 3.25, -0.8, T, 0, 0.35, 0xe6ddcf], ['P', 5.9, 6.25, -0.8, T, 0, 0.35, 0xe6ddcf], ['P', 3.9, 6.5, -0.3, 0.8, 2.4, 2.6, 0xc7a48e], ['P', 1.8, 2.6, 8.5, 9.4, -1.6, -0.9, SAND],
    ['V', 3.5, 4.8, -0.8, T, 0, 0.12, 0xd2c8bb], ['V', 7.85, 8.3, -0.8, T, 0, 0.12, 0xd2c8bb], ['V', 16.75, 17.4, -0.8, 3.5, 0, 0.12, 0x857a73], ['V', 21.4, 22.14, -0.8, T, 0, 0.14, 0xb9a398], ['V', 10.7, 22.1, 4.95, 8.2, 0, 0.03, 0xdf8f3f],
    cooler('V', 0.6, 7.45), cooler('V', 3.6, 7.3), cooler('V', 9.2, 7.3), cooler('V', 4.1, 3.7),
  ],
  rails: [['N', 7.25, 11.15, 4.95, 0.95, 1.22, 'bars', IRON], ['V', 0.1, 17, 4.92, 0.95, 1.2, 'bars', IRON], ['P', 2.7, 3.85, 0, 1.1, 2.5, 'bars', 0x2f2d2b]],
  cloths: [['N', 6.9, 18.9, 4.58, 2.75, 0.95, 0x7d4440], ['N', 8.4, 10.1, 7.6, 0.7, 0.6, 0x8c5a48], ['P', 2.4, 6.2, 8.15, 1.3, 0.4, 0xb99a78]],
  boards: [
    ['N', 0, 7.2, 8, 9.2, 1.32, 'arte', 0.12], ['N', 0, 7.2, 6.1, 7.8, 1.32, 'capoeira', 0.12], ['N', -0.9, 7.2, 4.96, 6.05, 1.36, 'greyband'], ['N', 11.2, 18.3, 4.66, 9.9, 1.46, 'thai', 0.15],
    ['N', 0.05, 6.75, 3.65, 4.58, 0.16, 'electronics', 0.3], ['N', 6.85, 9.4, 3.2, 4.45, 0.16, 'works', 0.2], ['N', 9.4, 16, 3.2, 4.45, 0.16, 'tyres', 0.3], ['N', 16, 18.85, 3.2, 4.45, 0.16, 'place', 0.2],
    ['N', 8.45, 11, 0, 3.15, 0.06, 'garage', 0.1], ['N', 15, 17.6, 2.5, 3.15, 0.08, 'kleber', 0.15], ['N', 7.45, 8.15, 0.1, 2.7, 2.69, 'michelin'],
    ['C', 0.2, 3.95, 3.65, 4.55, 0.1, 'electronics', 0.2], ['C', 0, 5, 4.97, 6.05, 1.34, 'plumband'], ['C', 1.7, 4.9, 6.1, 8, 1.34, 'pilates', 0.08],
    ['J', -0.94, 0.6, 4.97, 6.05, 1.33, 'plumband'], ['P', -0.9, 2.2, 4.97, 6.0, 1.33, 'plumband'], ['P', 2.2, 7.5, 4.97, 6.0, 1.33, 'plumband'], ['P', 2.2, 6.4, 6.02, 7.4, 1.33, 'arte', 0.1],
    ['V', 0.2, 3.3, 0, 3.4, 0.06, 'grille'], ['V', 5, 7.7, 0, 3.4, 0.06, 'grille'], ['V', 8.4, 10.6, 0, 3.4, 0.06, 'grille'], ['V', 12, 16.6, 0.5, 3.3, 0.06, 'milky', 0.08], ['V', 17.5, 21.2, 0, 3.3, 0.06, 'milky', 0.08],
    ['V', 17, 20.8, 3.75, 4.25, 0.05, 'salon'], ['V', 17.1, 22.9, 4.95, 6.3, 1.32, 'arte'], ['K', -0.9, 2.3, 4.96, 6.05, 1.33, 'plumband'],
  ],
  pictures: {
    arte: [620, 104, arte], capoeira: [620, 146, capoeira], greyband: [560, 76, band('#75696c')], plumband: [420, 88, band(PLUM)], pilates: [230, 137, pilates], thai: [620, 458, thai],
    electronics: [640, 89, electronics], works: [255, 125, works], tyres: [650, 123, tyres], place: [280, 123, place], garage: [230, 284, garage], kleber: [230, 58, kleber], michelin: [70, 260, michelin],
    grille: [220, 240, grille], milky: [300, 200, milky], salon: [380, 50, salon],
  },
  glows: [['N', 3.5, 1.3, 3, 2.6, 2.2, 1.3], ['N', 12.5, 1.5, 3.4, 2.6, 1.7, 1.1]],
  street: [['clear', 'N', 13.2, 2, 1.5, 'tree'], ['clear', 'N', 21.7, 2.3, 1.5, 'tree'], ['clear', 'N', 4, 3, 4, 'stuff'], ['clear', 'N', 12, 3, 5, 'stuff'], ['orange', 'P', 1.6, 3.6, 1.3], ['pine', 'P', -0.8, 4.4, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '36_15': { 16733: house } };
