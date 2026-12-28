// Ιωσήφ Μομφεράτου with Κυρίλλου Λουκάρεως, by the Court of Appeal. Measured on Mapillary 625500752546214, 1086314355585768, 566035395131332, 145139241535311, 177559471320707 and 155521497028374 (May 2022),
// and on 388591906538170, 3175152519390264 and 764464344900537 (February 2022) for what the leaves hid later.
// The map's outlines are wrong here: the bakery fills only half of its plot (the rest is the way into a car park), the office block reaches 5 m further north and the block with the cafés stands 4 m back from Μομφεράτου.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [1531, -1595];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const CONCRETE = 0x6e665d, BLACK = 0x29282a;
function balis(g, w, h) {
  ground(g, w, h, '#262527'); (g.strokeStyle = '#dedcd8'), (g.lineWidth = h * 0.13), (g.lineJoin = 'miter');
  g.beginPath(), g.moveTo(w * 0.08, h * 0.78), g.lineTo(w * 0.08, h * 0.28), g.lineTo(w * 0.155, h * 0.56), g.lineTo(w * 0.23, h * 0.28), g.lineTo(w * 0.23, h * 0.78), g.stroke();
  says(g, 'ΜΠΑΛΗΣ', w * 0.62, h * 0.3, w * 0.62, 'slab', h * 0.3, '#dedcd8', 400), says(g, 'BAKERY & PASTRY', w * 0.62, h * 0.52, w * 0.56, 'slab', h * 0.1, '#bdbab4', 400), says(g, 'το κουλουράκι', w * 0.62, h * 0.74, w * 0.62, 'plain', h * 0.21, '#dedcd8', 400);
}
function counter(g, w, h) {
  ground(g, w, h, '#1b1816'); const r = dice(9);
  (g.fillStyle = '#4a3a2c'), g.fillRect(w * 0.04, h * 0.1, w * 0.92, h * 0.5); for (const y of [0.2, 0.34, 0.48]) { (g.fillStyle = '#241d18'), g.fillRect(w * 0.04, h * y, w * 0.92, 5); for (let k = 0; k < 16; k++) (g.fillStyle = ['#b98548', '#8d5a2c', '#d9c39a', '#5d4a3a'][Math.floor(r() * 4)]), g.fillRect(w * (0.06 + 0.056 * k), h * (y - 0.07), w * 0.04, h * 0.065); }
  (g.fillStyle = 'rgba(205,220,225,.16)'), g.fillRect(w * 0.04, h * 0.42, w * 0.92, h * 0.16), (g.fillStyle = '#9a6238'), g.fillRect(0, h * 0.61, w, h * 0.23), (g.fillStyle = '#75706a'), g.fillRect(0, h * 0.84, w, h * 0.16);
  (g.fillStyle = '#141314'); for (const x of [0, 0.5, 0.98]) g.fillRect(w * x, 0, w * 0.02, h * 0.61);
}
function leaves(g, w, h) {
  ground(g, w, h, '#1d1c1e'); const r = dice(23); (g.strokeStyle = '#d5d6d3'), (g.fillStyle = '#d5d6d3'), (g.lineWidth = 2);
  for (let k = 0; k < 13; k++) {
    const x = w * (k / 12), a = (r() - 0.5) * 0.9, l = h * (0.6 + 0.35 * r());
    g.save(), g.translate(x, h), g.rotate(a), g.beginPath(), g.moveTo(0, 0), g.lineTo(0, -l), g.stroke();
    for (let y = 0.2; y < 1; y += 0.14) for (const s of [-1, 1]) g.beginPath(), g.ellipse(s * 9, -l * y - 5, 10, 3, -s * 0.75, 0, 7), g.fill();
    g.restore();
  }
}
const slats = (col, dark, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, step * 0.4); g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(0, 0, w, h); g.fillStyle = col; g.fillRect(w / 2 - 4, 0, 8, h); };
const bakery = {
  name: 'momferatou-loukareos bakery', at: AT, seed: 10907, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, paint: CONCRETE, slab: [0.2, BLACK],
  ring: [[-17, 2.7, 2], [-16.2, -1.3, 1], [-7.8, 0.75, 1], [-8.6, 4.75, 2]],
  frames: { M: { wall: 1 }, L: { wall: 2 }, back: { wall: 3 }, west: { wall: 0 } },
  storeys: {},
  plain: [['M', 0, 4.6, -0.8, 5.5, 0, CONCRETE], ['M', 4.6, null, -0.8, 5.5, 0, BLACK], ['L', 0, null, -0.8, 5.5, 0, CONCRETE], ['back', 0, null, -0.8, 5.5, 0, 0xc3beb2], ['west', 0, null, -0.8, 5.5, 0, 0x3a3838]],
  panes: [['M', 1.1, 4.1, 1.6, 2.95, 0.04, BIG, CAFE, 2], ['M', 5, 7.5, 1.6, 2.95, 0.04, BIG, CAFE, 2], ['M', 4.9, 8.1, 4.4, 5.2, 0.04, BIG, OFFICE, 4]],
  boxes: [['M', -0.7, 8.6, 5.5, 5.78, -0.4, 0.75, BLACK], ['L', 0, 4.75, 5.51, 5.77, -0.4, 0.75, BLACK], ['M', 0, 4.6, 3.05, 3.4, 0, 0.1, 0x787067], ['M', 0, 0.9, -0.8, 5.5, 0, 0.1, 0x787067], ['L', 3.45, 4.1, -0.8, 5.5, 0, 0.1, 0x787067], ['L', 0, 0.45, -0.8, 5.5, 0, 0.1, 0x787067],
    ['L', 0.3, 1.9, 1, 1.06, 1.5, 1.95, 0xa8814f], ['L', 0.36, 0.44, -0.1, 1, 1.68, 1.76, 0x2a2928], ['L', 1.76, 1.84, -0.1, 1, 1.68, 1.76, 0x2a2928]],
  cloths: [['L', -0.1, 4.05, 3.6, 1.4, 0.75, 0x242326]],
  boards: [['L', 0.47, 3.43, 3.65, 4.95, 0.12, 'balis', 0.25], ['L', 0.47, 3.43, 0, 2.95, 0.06, 'counter', 0.3], ['L', 0.08, 0.4, 4, 4.7, 0.13, 'vent'], ['M', 1.1, 4.1, 3.5, 4.95, 0.06, 'louvre'], ['M', 1.1, 4.1, 0.1, 1.6, 0.06, 'leaves'], ['M', 5, 7.5, 0.1, 1.6, 0.06, 'leaves'], ['M', 7.85, 8.4, 3.45, 3.8, 0.06, 'plate']],
  pictures: {
    balis: [380, 166, balis], counter: [330, 330, counter], leaves: [330, 160, leaves], louvre: [300, 145, slats('#b57a3c', '#6d4420', 11)], vent: [40, 80, slats('#2b2a2b', '#111111', 8)],
    plate: [110, 70, (g, w, h) => { ground(g, w, h, '#1f4f8f'), says(g, 'ΟΔΟΣ', w / 2, h * 0.27, w * 0.5, 'plain', 17, '#eef2f6'), says(g, 'ΜΟΜΦΕΡΑΤΟΥ', w / 2, h * 0.65, w * 0.9, 'plain', 20, '#eef2f6'); }],
  },
  street: [['mulberry', 'L', 1.6, 2.4, 1], ['orange', 'M', 4.9, 1.3, 1], ['bush', 'M', 3.4, 1.2, 1], ['bush', 'M', 6.2, 1.2, 1.1], ['bush', 'M', 7.6, 1.2, 1]],
  glows: [['L', 2, 1.2, 2.6, 1.8, 1.9, 1.3]],
};

const PANEL = 0xa7abaf, SMOKE = 0x4b4c56;
const bays = [[1.35, 5.3], [5.8, 8.8], [9.3, 12.3], [13, 17.2]], floors = [0, 1, 2, 3];
function presse(g, w, h) {
  ground(g, w, h, '#d9d9d6'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#56697a'), f.addColorStop(1, '#1e262c'), (g.fillStyle = f), g.fillRect(w * 0.06, h * 0.24, w * 0.86, h * 0.36);
  says(g, 'CAFE', w * 0.33, h * 0.75, w * 0.22, 'plain', h * 0.13, '#2c2c2c'), says(g, 'PRESSE', w * 0.66, h * 0.75, w * 0.3, 'plain', h * 0.13, '#2c2c2c'); (g.fillStyle = '#3a3a3a'), g.fillRect(w * 0.46, h * 0.71, w * 0.035, 3), g.fillRect(w * 0.46, h * 0.76, w * 0.035, 3);
}
const office = {
  name: 'momferatou-loukareos office', at: AT, seed: 20816, levels: 6, gf: 5.2, fh: 2.75, back: 1, first: 9, paint: PANEL, slab: [0.2, 0x9a9da0],
  ring: [[-26.2, 23.6, 2], [-22.6, 5.9, 2], [-9.45, 8.7, 1], [-13.2, 26.2, 0]],
  frames: { L: { wall: 2 }, P: { wall: 1 }, gap: { wall: 2, from: [17.9, 0.05], to: [21.85, 0.05] } },
  storeys: { 1: [[13.44, 'blind', { tint: 0xf2f0ea }]], 2: [[17.9, 'blind']] },
  plain: [['L', 0, 11.2, -0.8, 5.2, 0, PANEL], ['L', 11.2, 16.8, -0.8, 5.2, 0, SMOKE], ['L', 16.8, null, -0.8, 5.2, 0, PANEL], ['P', 0, null, -0.8, 5.2, 0, 0xcfd0cd]],
  panes: [...floors.flatMap((k) => bays.map(([a, z]) => ['L', a, z, 5.95 + 2.75 * k, 7.2 + 2.75 * k, 0.04, BIG, OFFICE, 4, k + 1])),
    ['L', 0.6, 4.9, 0, 2.3, 0.05, BIG, CAFE, 3], ['L', 5.2, 8.2, 0, 2.3, 0.05, BIG, CAFE, 2], ['L', 8.7, 10.8, 0, 2.6, 0.05, DOOR], ['L', 11.7, 16.4, 0, 2.5, 0.05, BIG, CAFE, 3], ['L', 11.8, 16.3, 3.2, 4.4, 0.04, BIG, OFFICE, 3], ['L', 16.95, 17.6, 0, 2.5, 0.05, DOOR], ['L', 5.4, 8.2, 2.95, 4.1, 0.09, BIG, OFFICE, 2]],
  boxes: [...floors.map((k) => ['L', 0, 17.9, 5.16 + 2.75 * k, 5.24 + 2.75 * k, 0, 0.05, 0x85898d]), ['L', 5.15, 8.4, 2.5, 4.3, 0, 0.07, 0xd8d1bd], ['L', 0, 17.9, 16.1, 16.9, -0.15, 0.03, 0x8f9397], ['L', 0.6, 17.6, 18.75, 18.9, -2.6, -0.1, 0x74483d],
    ['L', 16.8, 17.7, 3, 4.2, 0, 0.45, 0xd6d6d1], ...[[3.6, 5.35], [9.4, 5.35], [2, 10.85], [7.6, 13.6], [10.2, 13.6], [14.2, 13.6], [13.6, 8.1], [9.9, 16.2]].map(([u, y]) => ['L', u, u + 0.85, y, y + 0.58, 0.05, 0.36, 0xd3d3cd]),
    ['L', 0.2, 2.3, 0.35, 2, 2, 2.04, 0xc9cbca], ['L', 2.9, 4.8, 0.35, 2, 2, 2.04, 0xc9cbca], ['L', 5.05, 8.1, 0.35, 2, 2, 2.04, 0xd8cdb4], ['L', 12.2, 16, 0.35, 2, 2, 2.04, 0x646b78]],
  cloths: [['L', 0.1, 4.9, 2.45, 2, 0.4, 0xbfc2c2], ['L', 5, 8.3, 2.47, 2, 0.42, 0xd9ceb6], ['L', 11.4, 16.5, 2.7, 2, 0.65, 0x565b66]],
  rails: [['P', 0.4, 3.2, 0, 2.6, 0.12, 'net', 0x85857f], ['L', 0.4, 1.8, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a], ['L', 3, 4.4, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a], ['L', 5.8, 7.2, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a]],
  boards: [['L', 0.6, 5, 2.5, 4.25, 0.08, 'presse', 0.12], ['L', 5.3, 8.3, 2.53, 2.93, 0.1, 'lords', 0.12], ['gap', 0, 3.95, 3.05, 3.65, 0, 'parking', 0.1]],
  pictures: { presse: [480, 191, presse], lords: [330, 44, (g, w, h) => { ground(g, w, h, '#ddd6c3'), says(g, "Lord's", w * 0.55, h * 0.52, w * 0.5, 'brush', h * 0.85, '#4a453d'); }], parking: [500, 76, (g, w, h) => { ground(g, w, h, '#e6e3de'), says(g, 'PARKING', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.98, '#a3242c', 800); }] },
  street: [['clear', 'L', 8.4, 12, 1.5, 'tree'], ['mulberry', 'L', 8.6, 1.7, 1], ['mulberry', 'L', -0.9, 1.6, 0.9], ['mulberry', 'L', 15.9, 2.3, 0.6], ['mulberry', 'L', 3, 12.6, 1], ['mulberry', 'L', 9, 12.6, 1], ['mulberry', 'L', 15, 12.6, 0.9]],
  glows: [['L', 3, 1.2, 2.2, 2.6, 1.8, 1.2], ['L', 14, 1.2, 2.2, 2.6, 1.8, 1.2]],
};

const BRICK = 0xb78a66, YELLOW = 0xc8932f, RAIL = 0xcac7c1, GREEN = 0x2f7a5e;
function iris(g, w, h) {
  ground(g, w, h, '#1f1f20'); const C = '#d8c9a6'; (g.strokeStyle = C), (g.fillStyle = C), (g.lineWidth = 5);
  g.beginPath(), g.arc(w * 0.27, h * 0.52, h * 0.15, 0, Math.PI), g.fill(), g.beginPath(), g.arc(w * 0.305, h * 0.57, h * 0.07, -1.4, 1.4), g.stroke(), g.beginPath(), g.ellipse(w * 0.27, h * 0.74, h * 0.24, h * 0.035, 0, 0, 7), g.fill();
  for (const x of [0.255, 0.28]) g.beginPath(), g.moveTo(w * x, h * 0.46), g.bezierCurveTo(w * (x - 0.02), h * 0.36, w * (x + 0.02), h * 0.3, w * x, h * 0.2), g.stroke();
  says(g, 'Ίρις', w * 0.55, h * 0.5, w * 0.3, 'plain', h * 0.52, C), says(g, 'cafe', w * 0.79, h * 0.6, w * 0.18, 'slab', h * 0.27, C, 400);
}
const cafes = {
  name: 'momferatou-loukareos cafes', at: AT, seed: 20809, levels: 6, gf: 4.8, fh: 2.9, back: 1, first: 1, sun: true, paint: BRICK, slab: [0.24, 0xc2bfb9], flats: { rail: 'wall', iron: RAIL, cloth: GREEN, stripes: false },
  ring: [[-12.2, -27.5, 0], [-1.7, -25.2, 1], [-5.1, -11.6, 1], [-11.7, -13, 1], [-11.2, -14.9, 1], [-16, -16, 0]],
  frames: { L: { wall: 1 }, M: { wall: 2 }, step: { wall: 3 }, white: { wall: 4 } },
  storeys: { 1: [[11.3, 'flats'], [14.02, 'blind']], 2: [[0.9, 'blind', { tint: YELLOW }], [6.75, 'flats']], 3: [[1.96, 'blind', { tint: YELLOW }]], 4: [[4.92, 'blind', { tint: 0xdedcd6 }]] },
  plain: [['L', 0, null, -0.8, 4.8, 0, YELLOW], ['M', 0, null, -0.8, 4.8, 0, YELLOW], ['step', 0, null, -0.8, 4.8, 0, YELLOW], ['white', 0, null, -0.8, 4.8, 0, 0xdedcd6]],
  panes: [['L', 0.5, 6, 0, 2.7, 0.05, BIG, CAFE, 4], ['L', 6.6, 13.5, 0, 2.7, 0.05, BIG, CAFE, 5], ['M', 0.6, 5.6, 0, 2.6, 0.05, BIG, CAFE, 3], ['white', 1.6, 2.9, 0, 2.3, 0.05, DOOR], ...[1, 2, 3, 4].flatMap((k) => [0.7, 2.9].map((u) => ['white', u, u + 1.3, 2.75 + 2.9 * k, 4.05 + 2.9 * k, 0.04, BIG, OFFICE, 2, k]))],
  boxes: [...[1, 2, 3, 4].map((k) => ['L', 11.35, 14, 4.62 + 2.9 * k, 4.8 + 2.9 * k, 0, 0.05, 0x9a958d]), ['L', 11.4, 13.95, 16.4, 19.3, -2.6, -0.03, BRICK], ['L', 9.2, 14.4, 19.35, 19.6, -3, 0.6, 0x8d8a86],
    ['M', 1.2, 2.7, 3.2, 4.4, 0, 0.05, 0xd9c79a], ['M', 4.1, 4.7, 3.75, 4.3, 0, 0.12, 0x3b3b3a], ['M', 4.1, 4.7, 3.1, 3.65, 0, 0.12, 0x3b3b3a], ['M', 6.05, 6.55, 0.8, 2.2, 0, 0.05, 0x232323], ['L', 8, 12.3, 0.7, 2.1, 2.2, 2.24, 0xc9c6bf]],
  cloths: [['L', 0.05, 3, 3, 2.2, 0.85, 0x232325], ['L', 3.1, 6.1, 3, 2.2, 0.85, 0x232325], ['L', 6.7, 12.4, 2.95, 2.2, 0.8, 0xd8ccb2], ['M', 0.2, 6.6, 3, 1.9, 0.9, 0x232428], ['L', 4.6, 11.1, 7.5, 1.5, 0.7, GREEN], ['L', 0.3, 7, 13.3, 1.5, 0.5, 0x2f8a68], ['L', 0.3, 11, 16.2, 1.4, 0.3, 0x27604c]],
  rails: [['L', 1.4, 2.8, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a], ['L', 7.8, 9.2, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a], ['L', 10, 11.4, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a], ['L', 12.6, 13.8, -0.1, 0.85, 2.5, 'bars', 0x1f6b4a]],
  boards: [['L', 7.5, 13.95, 3, 4.55, 0.08, 'iris', 0.3], ['L', 0.05, 3, 1.88, 2.16, 2.23, 'pablo', 0.1], ['L', 3.1, 6.1, 1.88, 2.16, 2.23, 'pablo', 0.1]],
  pictures: { iris: [650, 156, iris], pablo: [340, 32, (g, w, h) => { ground(g, w, h, '#232325'), says(g, "Pablo's cafe", w * 0.5, h * 0.52, w * 0.6, 'plain', h * 0.8, '#e4e4e2'); }] },
  street: [['clear', 'L', -1, 1.3, 1.5, 'tree'], ['clear', 'L', 7.5, 1.2, 1.5, 'tree'], ['mulberry', 'L', 0.1, 2.1, 1], ['mulberry', 'L', 6.4, 2, 1.1], ['orange', 'M', 0.8, 3.8, 1], ['orange', 'M', 3.2, 3.8, 0.8], ['mulberry', 'L', 3, 14.2, 1], ['mulberry', 'L', 9.5, 14.2, 1]],
  hedges: [['M', 0.8, 5.4, 3, 1]],
  glows: [['L', 3, 1.2, 2.2, 2.8, 1.8, 1.2], ['L', 10, 1.2, 2.2, 2.8, 1.8, 1.2]],
};

const SKY = 0xbfd6d6, TRIM = 0xd0dedc;
const shutter = (g, w, h) => { ground(g, w, h, '#8f8a80'); for (const x of [0.06, 0.29, 0.52, 0.75]) { (g.fillStyle = '#aaa599'), g.fillRect(w * x, h * 0.04, w * 0.2, h * 0.92), (g.fillStyle = '#6a665e'); for (let y = 0.08; y < 0.92; y += 0.055) g.fillRect(w * (x + 0.03), h * y, w * 0.14, h * 0.025); } };
const grille = (g, w, h) => { ground(g, w, h, '#4c5151'); (g.fillStyle = '#c9cbc5'); for (let k = 0; k <= 9; k++) g.fillRect((w - 5) * (k / 9), 0, 5, h); g.fillRect(0, h * 0.12, w, 5), g.fillRect(0, h * 0.84, w, 5); };
const sash = (g, w, h) => { ground(g, w, h, '#a3a096'), (g.fillStyle = '#e4e4de'), g.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.94); for (const x of [0.14, 0.53]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6a74'), f.addColorStop(1, '#20272c'), (g.fillStyle = f), g.fillRect(w * x, h * 0.11, w * 0.33, h * 0.83); } };
const oldDoor = (g, w, h) => { ground(g, w, h, '#b9b5a6'); for (const x of [0.08, 0.54]) (g.fillStyle = '#2f3436'), g.fillRect(w * x, h * 0.06, w * 0.38, h * 0.46), (g.strokeStyle = '#8b887c'), (g.lineWidth = 3), g.strokeRect(w * x, h * 0.58, w * 0.38, h * 0.34), g.beginPath(), g.moveTo(w * x, h * 0.06), g.lineTo(w * (x + 0.38), h * 0.52), g.moveTo(w * (x + 0.38), h * 0.06), g.lineTo(w * x, h * 0.52), g.stroke(); (g.fillStyle = '#77746a'), g.fillRect(w * 0.49, 0, 3, h); };
const blue = {
  name: 'momferatou-loukareos blue', at: AT, seed: 20812, levels: 2, gf: 4.7, fh: 4.1, back: 0, first: 9, paint: SKY, slab: [0.2, TRIM],
  ring: [[-16.9, -30.2, 2], [-14.3, -40.8, 0], [1.3, -37.7, 1], [-1.7, -25.2, 0], [-12.2, -27.5, 0], [-11.8, -29.1, 0]],
  frames: { L: { wall: 2 } },
  storeys: { 0: [[10.91, 'blind']], 2: [[12.85, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.7, 0, SKY]],
  panes: [],
  boxes: [['L', 0.3, 3.5, 4.5, 4.78, 0, 0.9, TRIM], ['L', 10.7, 12.8, 4.5, 4.78, 0, 0.9, TRIM], ['L', 0.3, 3.7, 7.95, 8.15, 0, 0.95, TRIM], ['L', 10.5, 12.8, 7.95, 8.15, 0, 0.95, TRIM], ['L', 3.5, 10.7, 4.5, 4.66, 0, 0.08, TRIM], ['L', 0, 12.85, 8.8, 9.15, -0.2, 0.1, TRIM],
    ['L', 6.2, 8.1, 2.62, 2.76, 0, 0.7, 0xd9d8cf], ['L', 6.3, 8.1, -0.3, 0.14, 0, 0.7, 0xd5d2c8], ['L', 6.5, 7.9, 0.14, 0.3, 0, 0.35, 0xd5d2c8], ['L', 3.45, 4.2, 3.1, 3.7, 0.02, 0.35, 0xdadad4], ['L', 3.5, 4.3, 4.95, 5.55, 0.02, 0.35, 0xdadad4],
    ...[[1.7, 3.15], [4.45, 5.85], [8.45, 9.85], [10.85, 12.35]].map(([a, z]) => ['L', a, z, 2.03, 2.13, 0, 0.12, 0xb9b7ad])],
  rails: [['L', 0.35, 3.45, 4.78, 0.85, 0.85, 'ornate', 0xe0e2de], ['L', 10.75, 12.75, 4.78, 0.85, 0.85, 'ornate', 0xe0e2de], ['L', 1.4, 2.8, -0.1, 0.85, 2.4, 'bars', 0x1f6b4a], ['L', 4.4, 5.8, -0.1, 0.85, 2.4, 'bars', 0x1f6b4a], ['L', 9.6, 11, -0.1, 0.85, 2.4, 'bars', 0x1f6b4a]],
  boards: [['L', 4.5, 5.8, 2.15, 3.7, 0.05, 'shutter'], ['L', 8.5, 9.8, 2.15, 3.7, 0.05, 'shutter'], ...[1.6, 4.45, 8.4, 10.95].map((u) => ['L', u, u + 1.3, 0.05, 1, 0.05, 'grille']), ['L', 6.75, 7.65, 0.3, 2.45, 0.05, 'door'], ['L', 6.8, 7.6, 2.9, 3.5, 0.05, 'grille'], ['L', 0.5, 1.15, 0, 1.3, 0.05, 'hatch'],
    ['L', 1.75, 3.1, 2.15, 3.7, 0.05, 'sash'], ['L', 10.9, 12.3, 2.15, 3.7, 0.05, 'sash'], ['L', 4.6, 6, 5.5, 7, 0.05, 'sash'], ['L', 8.3, 9.7, 5.5, 7, 0.05, 'sash'], ['L', 2.2, 3.1, 4.8, 7, 0.05, 'sash'], ['L', 11.3, 12.2, 4.8, 7, 0.05, 'sash']],
  pictures: { shutter: [140, 166, shutter], sash: [140, 166, sash], grille: [130, 95, grille], door: [110, 260, oldDoor], hatch: [70, 140, (g, w, h) => { ground(g, w, h, '#8f9a98'), (g.fillStyle = '#2f3434'), g.fillRect(w * 0.2, h * 0.15, w * 0.6, h * 0.25); }] },
  street: [['mulberry', 'L', 2, 1.9, 1], ['mulberry', 'L', 8.9, 1.9, 1]],
};

const CHALK = 0xd6d3ca;
const guard = {
  name: 'momferatou-loukareos guard', at: AT, seed: 31335, levels: 1, gf: 4.2, fh: 3, back: 0, first: 9, paint: CHALK, slab: [0.12, CHALK],
  ring: [[25.1, -7.4, 1], [26.4, -12.6, 2], [32.7, -11, 2], [31.4, -5.8, 2]],
  frames: { W: { wall: 0 }, n: { wall: 1 }, e: { wall: 2 }, s: { wall: 3 } },
  storeys: {},
  plain: ['W', 'n', 'e', 's'].map((f) => [f, 0, null, -0.8, 4.2, 0, CHALK]),
  panes: [['W', 0.8, 1.85, 0.2, 2.4, 0.05, BIG, OFFICE], ['W', 2.95, 3.9, 0, 2.4, 0.05, DOOR], ['W', 2.05, 2.7, 0.2, 2.4, 0.05, BIG, SMALL]],
  boxes: [...[1, 2, 3].flatMap((y) => [['W', 4, 5.36, y, y + 0.03, 0, 0.012, 0xaaa79d], ['s', 0, 6.4, y, y + 0.03, 0, 0.012, 0xaaa79d]]), ['W', 1.1, 3.95, 2.95, 3.02, 0, 0.9, 0x8a7a5c]],
  boards: [], pictures: {},
  street: [['mulberry', 'W', -0.6, 3, 1], ['bush', 'W', 0, 1.4, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_20': { 10907: bakery, 20816: office, 20809: cafes, 20812: blue, 31335: guard } };
