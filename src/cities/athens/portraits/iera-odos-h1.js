// Ιερά Οδός, the office block of New Business Group. Measured on Mapillary 1693667290965776, 2237329176416760, 5694404680576588 and 712188160154194 (20 February 2022), all at dusk: the colours are read from brightened copies.
// The two cameras disagree by about a metre along the front, so the bays are spread evenly over the wall of the map.
import { BIG, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-2092, -644];
const CREAM = 0xd6c693, GREY = 0x8f8d92, WHITE = 0xdedcd6, BLACK = 0x1d1b22, NAVY = '#27306f', BROWN = '#8a7352';

/** Strokes in place of names, telephone numbers and addresses. */
const strokes = (g, x, y, wide, high, col) => { g.fillStyle = col; for (let a = 0, k = 0; a < wide - high; k++) { const b = high * (0.45 + 0.25 * ((k * 7) % 3)); if (k % 8 !== 7) g.fillRect(x + a, y - high / 2, b * 0.75, high * (k % 3 ? 0.9 : 0.7)); a += b; } };
const globe = (g, x, y, r) => { (g.fillStyle = '#b39a5c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#e4dcc0'), g.beginPath(), g.ellipse(x, y - r * 0.35, r * 0.75, r * 0.4, 0, 0, 7), g.fill(), (g.fillStyle = '#6f6243'), g.fillRect(x - r, y, r * 2, r * 0.22); };

function shelves(g, w, h) {
  ground(g, w, h, '#dcdbdc'), strokes(g, w * 0.07, h * 0.15, w * 0.7, h * 0.15, BROWN);
  says(g, 'ΜΕΤΑΛΛΙΚΑ ΡΑΦΙΑ', w * 0.42, h * 0.43, w * 0.76, 'plain', h * 0.32, NAVY);
  says(g, 'ΧΟΝΔΡΙΚΗ ΛΙΑΝΙΚΗ - ΠΡΑΤΗΡΙΟ ΕΡΓΟΣΤΑΣΙΟΥ', w * 0.45, h * 0.68, w * 0.84, 'plain', h * 0.14, BROWN);
  says(g, 'ΣΧΗΜΑΤΑΡΙ', w * 0.2, h * 0.88, w * 0.2, 'plain', h * 0.13, NAVY), strokes(g, w * 0.33, h * 0.88, w * 0.4, h * 0.09, NAVY), globe(g, w * 0.9, h * 0.28, h * 0.19);
}
function pallets(g, w, h) {
  ground(g, w, h, '#dcdbdc');
  for (const x of [0.07, 0.23]) {
    (g.fillStyle = '#77666a'), g.fillRect(w * x, h * 0.12, w * 0.125, h * 0.55), (g.strokeStyle = '#3e3438'), (g.lineWidth = 3);
    g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(w * x, h * (0.2 + 0.12 * k)), g.lineTo(w * (x + 0.125), h * (0.28 + 0.08 * k)), g.moveTo(w * (x + 0.03 * k + 0.015), h * 0.12), g.lineTo(w * (x + 0.03 * k + 0.015), h * 0.67); g.stroke();
  }
  says(g, 'ΘΕΣΣΑΛΟΝΙΚΗ', w * 0.12, h * 0.86, w * 0.19, 'plain', h * 0.13, NAVY), strokes(g, w * 0.235, h * 0.86, w * 0.13, h * 0.09, NAVY);
  says(g, '· ΡΑΦΙΑ ΓΙΑ ΠΑΛΕΤΕΣ', w * 0.69, h * 0.2, w * 0.54, 'plain', h * 0.27, NAVY), says(g, '· ΡΑΦΙΑ SUPER MARKET', w * 0.68, h * 0.54, w * 0.58, 'plain', h * 0.27, NAVY), strokes(g, w * 0.4, h * 0.86, w * 0.5, h * 0.1, NAVY);
}
function group(g, w, h) {
  ground(g, w, h, '#241f29'), says(g, 'New', w * 0.25, h * 0.42, w * 0.15, 'plain', h * 0.44, '#a08c7c', 900), says(g, 'Business Group', w * 0.6, h * 0.42, w * 0.52, 'plain', h * 0.44, '#dddbe0', 900);
  says(g, 'Σχεδιασμός, Ανάπτυξη & Υποστήριξη Καταστημάτων', w * 0.51, h * 0.76, w * 0.68, 'plain', h * 0.14, '#cfccd4');
}
function horeca(g, w, h) {
  ground(g, w, h, '#1f1b25'); const slant = (x, y, a, b, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x + b * 0.3, y), g.lineTo(x + b * 0.3 + a, y), g.lineTo(x + a, y + b), g.lineTo(x, y + b), g.fill(); };
  slant(w * 0.16, h * 0.12, w * 0.07, h * 0.6, '#55525e'), slant(w * 0.26, h * 0.12, w * 0.07, h * 0.6, '#d9dcdc'), slant(w * 0.34, h * 0.12, w * 0.11, h * 0.15, '#d9dcdc'), slant(w * 0.28, h * 0.56, w * 0.12, h * 0.16, '#9fc0b4');
  says(g, 'INTERCARE', w * 0.26, h * 0.86, w * 0.34, 'plain', h * 0.14, '#a9a6b0', 400);
  [['ΕΞΟΠΛΙΣΜΟΣ', 0.3], ['ΤΡΟΦΟΔΟΣΙΑ', 0.46], ['HORECA', 0.66]].forEach(([t, y], k) => says(g, t, w * 0.73, h * y, w * 0.38, 'plain', h * (k > 1 ? 0.19 : 0.14), '#dcdae2', 400));
}
function intercare(g, w, h) {
  ground(g, w, h, '#29242f'), says(g, 'INTER', w * 0.27, h * 0.52, w * 0.4, 'plain', h * 0.42, '#8f8b98', 400), says(g, 'CARE', w * 0.71, h * 0.52, w * 0.34, 'plain', h * 0.42, '#8f8b98', 400), (g.fillStyle = '#c9c7cc'), g.fillRect(w * 0.495, 0, w * 0.012, h);
}
function tag(g, w, h) { ground(g, w, h, '#3b3f8c'); [...'ΙΕΡΑ'].forEach((c, k) => says(g, c, w * 0.28, h * (0.12 + 0.18 * k), w * 0.4, 'plain', h * 0.15, '#dfe0ee')), [...'ΟΔΟΣ'].forEach((c, k) => says(g, c, w * 0.72, h * (0.12 + 0.18 * k), w * 0.4, 'plain', h * 0.15, '#dfe0ee')), says(g, '54', w * 0.5, h * 0.87, w * 0.8, 'plain', h * 0.17, '#dfe0ee'); }
function lattice(g, w, h) { ground(g, w, h, '#c9b994'); g.fillStyle = '#54492f'; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) g.fillRect(w * (0.06 + 0.23 * i), h * (0.05 + 0.13 * j), w * 0.18, h * 0.1); }

const bays = [[0.7, 4.85], [5.3, 9.7], [10.15, 14.35]], rows = [[10.1, 11.5, 2], [13.2, 14.6, 3]];
const block = {
  name: 'iera-odos-h1 business', at: AT, seed: 10578, levels: 4, gf: 5.4, fh: 3.1, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, 0xcfc4a0],
  ring: [[4.9, -17.3, 2], [17.5, -10.5, 0], [11.8, 1, 1], [9.5, 5.2, 1], [-3.8, -1.9, 2]],
  frames: { E: { wall: 2 }, F: { wall: 3 }, W: { wall: 4 }, A: { wall: 3, from: [0, -2], to: [15.08, -2] }, end: { wall: 3, from: [0, 0], to: [0, -2] } },
  storeys: { 0: [[14.32, 'blind']], 2: [[4.79, 'blind']], 3: [[15.08, 'blind']], 4: [[17.69, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x77726c], ['end', 0, null, -0.8, 5.4, 0, 0xb5ab8c], ['E', 2, null, -0.8, 5.4, 0, 0xb9b2a2], ['W', 0, null, -0.8, 5.4, 0, CREAM]],
  panes: [
    ...rows.flatMap(([a, z, s]) => bays.map(([l, r]) => ['F', l, r, a, z, 0.04, BIG, OFFICE, 2, s])), ...[[7, 8.45, 1], ...rows].map(([a, z, s]) => ['W', 13, 17, a, z, 0.04, BIG, OFFICE, 2, s]),
    ['A', 0.9, 4.6, 0.3, 3.9, 0.05, BIG, SMALL, 2], ['A', 5.4, 7.3, 0.3, 3.9, 0.05, BIG, SMALL], ['A', 10.2, 13.4, 0.5, 2.3, 0.05, BIG, SMALL, 2], ['A', 10.2, 13.4, 2.4, 4, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...[[0, 0.7], [4.85, 5.3], [9.7, 10.15], [14.35, 15.08]].flatMap(([l, r]) => [['F', l, r, 5.4, 14.7, 0, 0.2, GREY], ['F', l, r, -0.8, 4.5, -0.5, 0, 0xa9a7a8], ['F', l + 0.05, r - 0.05, 16.8, 17.1, -0.25, 0.08, GREY]]),
    ...bays.flatMap(([l, r]) => [[7, 8.45], ...rows].flatMap(([a, z]) => [['F', l, r, a - 0.12, a, 0, 0.14, WHITE], ['F', l, r, z, z + 0.08, 0, 0.1, WHITE]])),
    ['F', 0, 15.08, 14.7, 16.8, -0.3, 0.1, BLACK], ['F', 0, 15.08, 4.4, 6.1, -0.02, 0.3, WHITE], ['E', 0, 2, 4.4, 5.4, -0.3, 0, 0xc9bd97], ['F', 0, 15.08, -0.8, 0.15, -2, 0.5, 0x99958e],
    ['W', 12.3, 12.95, 5.4, 14.7, 0, 0.15, GREY], ['W', 17.1, 17.69, 5.4, 14.7, 0, 0.15, GREY], ['A', 12.6, 13.4, 2.45, 3, 0.06, 0.4, 0xcfcfca],
    ...[0.6, 3.2, 5.7, 8.6, 11.1, 13.8].flatMap((u) => [['F', u, u + 0.05, 16.8, 18.2, 0.12, 0.17, 0x2c2c30], ['F', u - 0.12, u + 0.17, 18.2, 18.32, 0.1, 0.5, 0x2c2c30]]),
    ['F', 8.2, 8.45, 17.4, 19.5, -2.7, -2.55, 0xc9c9cc], ['F', 8.75, 9, 17.4, 19.5, -2.95, -2.8, 0xc9c9cc],
    ...[[0.3, 8.6], [12.8, 15]].flatMap(([l, r]) => [['F', l, r, -0.3, 0.1, 2.6, 6, 0xa8a49c], ['F', l + 0.15, r - 0.15, -0.3, 0.14, 2.75, 5.85, 0x4d5532]]),
  ],
  // The game's test allows nothing more than 5 m above the roof: the real antenna is a little taller.
  rounds: [['F', 8.6, -2.75, 0.06, 14.7, 19.6, 0x55555a]],
  floors: [['F', [[0, 0], [15.08, 0], [15.08, -2], [0, -2]], 4.5, false, 0x8c877c]],
  boards: [
    ['F', 0, 6.2, 4.42, 6.08, 0.33, 'iera-odos-h1 shelves', 0.12], ['F', 6.2, 15.08, 4.42, 6.08, 0.33, 'iera-odos-h1 pallets', 0.12], ['F', 0.02, 15.06, 14.72, 16.78, 0.13, 'iera-odos-h1 group', 0.15],
    ['F', 0.7, 4.85, 7, 8.45, 0.05, 'iera-odos-h1 horeca'], ['F', 5.3, 9.7, 7, 8.45, 0.05, 'iera-odos-h1 intercare'], ['F', 10.15, 14.35, 7, 8.45, 0.05, 'iera-odos-h1 horeca'],
    ['F', 4.86, 5.29, 3.1, 4.35, 0.03, 'iera-odos-h1 tag'], ['F', 9.71, 10.14, 3.1, 4.35, 0.03, 'iera-odos-h1 tag'], ['F', 14.5, 14.93, 3.1, 4.35, 0.03, 'iera-odos-h1 tag'], ['A', 7.7, 9.3, 0.15, 2.7, 0.06, 'iera-odos-h1 lattice', 0.4],
  ],
  pictures: { 'iera-odos-h1 shelves': [680, 182, shelves], 'iera-odos-h1 pallets': [700, 131, pallets], 'iera-odos-h1 group': [700, 96, group], 'iera-odos-h1 horeca': [332, 116, horeca], 'iera-odos-h1 intercare': [352, 116, intercare], 'iera-odos-h1 tag': [52, 150, tag], 'iera-odos-h1 lattice': [128, 204, lattice] },
  glows: [['A', 8.5, 1.2, 2.4, 2, 2, 1]],
  street: [['clear', 'F', 0.7, 10.1, 1.5, 'tree'], ['clear', 'F', 9.2, 9.9, 1.5, 'tree'], ['clear', 'F', 17.7, 9.8, 1.5, 'tree'],
    ['orange', 'F', 7.1, 4.8, 1.5], ['orange', 'F', 1.2, 4, 1.2], ['bush', 'F', 4.4, 3.4, 1.1], ['bush', 'F', 2.6, 3.4, 1], ['bush', 'F', 14, 4, 1.7]],
};

export const PORTRAITS = { '9_24': { 10578: block } };
