// Λεωφόρος Αλεξάνδρας with Ζαχάρωφ. Measured on Mapillary 1556754371407812, 3422309944722012, 754497745798881 and 166865685890503 (July 2022), 1660600097609559, 367202805512698, 1207082770102370
// and 1450462872060287 (May 2022), 473321964261427 and 482795606631892 (November 2021). Positions of the 2021 photos lie some 5 m too near the wall: widths were scaled until the block filled its wall on the map.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2226, -1240];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, n, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.13)), (g.lineJoin = 'round'); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.75; g.beginPath(), g.moveTo(a, y + h * r()); for (let i = 0; i < 4; i++) g.lineTo(a + b * r(), y + h * r()); g.stroke(); } };

const BLUE = 0xa9bfd6, TRIM = 0xd9dcd8, IRON = 0x24282a;
const rows = Array.from({ length: 14 }, (_, k) => 2.85 + 3.35 * k);
const frame = ([f, u, y0, y1]) => [f, u - 0.95, u + 0.95, y0 - 0.2, y1 + 0.2, 0, 0.05, TRIM];
const holes = [...rows.map((u) => ['A', u, 7, 9.7]), ...rows.filter((_, k) => k !== 1).map((u) => ['A', u, 2.8, 5.1]), ...[2, 5.4].flatMap((u) => [['E', u, 7, 9.7], ['E', u, 2.8, 5.1]])];
const region = {
  name: 'alexandras-zacharof region', at: AT, seed: 2883, levels: 2, gf: 6.2, fh: 6.2, back: 0, first: 9, paint: BLUE, slab: [0.2, TRIM],
  ring: [[-56.7, 6.1, 1], [-9.9, 15.3, 1], [-11.4, 22.8, 2], [-37.5, 17.6, 2], [-41.1, 32.7, 0], [-61.1, 29.1, 0]],
  frames: { A: { wall: 0 }, E: { wall: 1 }, C: { wall: 0, from: [-19, 2.4], to: [-14.6, 8.9] } },
  storeys: { 0: [[47.66, 'blind']], 1: [[7.59, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.2, 0, BLUE], ['E', 0, null, -0.8, 6.2, 0, BLUE]],
  panes: [['A', 5.4, 7, 1.9, 5.1, 0.08, DOOR]],
  boxes: [
    ...holes.map(frame), ['A', 5.2, 7.2, 1.7, 5.3, 0, 0.05, TRIM],
    ['A', -0.3, 47.66, 12.15, 12.45, 0, 0.35, TRIM], ['E', 0, 7.59, 12.16, 12.44, 0, 0.3, TRIM],
    ['A', 4.6, 7.8, -0.5, 1.85, 0, 1.8, 0xcfd2cf], ['A', -0.6, 4.6, -0.5, 1.2, 0.6, 1.8, 0xcfd2cf],
    ['A', -14.6, 47, -0.5, 0.75, 9.1, 9.35, 0xc9c6bd], ['C', 0, 7.85, -0.5, 0.75, -0.25, 0, 0xc9c6bd],
  ],
  rails: [['A', -14.6, 47, 0.75, 1.75, 9.22, 'bars', IRON], ['C', 0, 7.85, 0.75, 1.75, -0.12, 'bars', IRON], ['A', -7, 3.4, -0.1, 1, 12.8, 'bars', 0x2c3a35]],
  boards: [...holes.map(([f, u, y0, y1]) => [f, u - 0.75, u + 0.75, y0, y1, 0.08, 'sash']), ['A', 2.1, 10.7, 5.45, 6.85, 0.07, 'attiki'], ['C', 0.3, 7.6, -0.05, 0.72, 0.03, 'scribble']],
  pictures: {
    attiki: plate(690, 112, '#b9c9dc', [['ΠΕΡΙΦΕΡΕΙΑ ΑΤΤΙΚΗΣ', 0.25, 'plain', 46, '#2d3a78'], ['ΠΕΡΙΦΕΡΕΙΑΚΗ ΕΝΟΤΗΤΑ ΚΕΝΤΡΙΚΟΥ ΤΟΜΕΑ ΑΘΗΝΩΝ', 0.59, 'plain', 24, '#2d3a78'], ['Δ/ΝΣΗ ΔΗΜΟΣΙΑΣ ΥΓΕΙΑΣ ΚΑΙ ΚΟΙΝΩΝΙΚΗΣ ΜΕΡΙΜΝΑΣ', 0.85, 'plain', 24, '#2d3a78']]),
    sash: [90, 160, (g, w, h) => { ground(g, w, h, '#dfe0da'); for (const [x, y, a, b] of [[7, 7, 76, 40], [7, 55, 34, 98], [49, 55, 34, 98]]) { const f = g.createLinearGradient(x, y, x + a, y + b); f.addColorStop(0, '#6d7c86'), f.addColorStop(1, '#2c343a'), (g.fillStyle = f), g.fillRect(x, y, a, b); } }],
    scribble: [580, 62, (g, w, h) => { ground(g, w, h, '#c9c6bd'), scrawl(g, 20, 8, w * 0.42, h * 0.75, '#2b2b2e', 7, 5), scrawl(g, w * 0.55, 12, w * 0.4, h * 0.5, '#4f8fb5', 9, 11); }],
  },
  street: [['clear', 'A', 6.6, 11.6, 2, 'tree'], ['clear', 'A', 25.6, 12.3, 2, 'tree'], ['mulberry', 'A', 0.5, 12.1, 0.7],
    ['mulberry', 'A', 14, 5, 1.1], ['mulberry', 'A', 22, 5.4, 1.2], ['plane', 'A', 30.5, 5.8, 1], ['mulberry', 'A', 38.5, 5.4, 1.1], ...[12, 17.5, 20, 26, 28, 34, 36].map((u) => ['thicket', 'A', u, 7.2, 0.7])],
};

const PALE = 0xcac2b3, SLAB = 0xe2e0da;
const up = [0, 1, 2, 3, 4].map((k) => 3.9 + 3.1 * k);
const flats = {
  name: 'alexandras-zacharof flats', at: AT, seed: 8717, levels: 6, gf: 3.9, fh: 3.1, back: 0, first: 1, sun: true, paint: PALE, slab: [0.3, SLAB],
  flats: { rail: 'glass', iron: 0xa6a7a3, cloth: 0xc98a35, stripes: false },
  ring: [[-21.9, -57.7, 2], [-18.1, -56.8, 2], [-18.6, -54.7, 2], [-1.6, -50.7, 2], [-0.3, -56.2, 0], [10.8, -53.5, 1], [4.8, -27.4, 1], [-27.3, -35, 0]],
  frames: { L: { wall: 6 }, Z: { wall: 5 } },
  storeys: { 6: [[0.6, 'blind'], [8.8, 'flats'], [17, 'flats'], [20.7, 'blind'], [27.3, 'flats'], [33.01, 'blind']], 5: [[1, 'blind'], [9, 'flats'], [17, 'flats'], [25, 'flats'], [26.82, 'blind']] },
  plain: [['L', 0, null, -0.8, 3.9, 0, 0xb9b2a5], ['Z', 0, null, -0.8, 3.9, 0, 0xb9b2a5]],
  panes: [
    ...up.flatMap((y, k) => [[17.3, 20.3], [27.5, 30.5]].map(([a, b]) => ['L', a, b, y + 0.02, y + 3.05, 0.04, WINDOW, 0, 1, k + 1])),
    ['L', 0.2, 2.2, 0, 2.5, 0.06, SHOP, SMALL], ['L', 2.7, 6, 0, 2.5, 0.06, SHOP, CAFE, 2], ['L', 6.7, 9.6, 0, 2.5, 0.06, BIG, SMALL, 2], ['L', 10.3, 12.5, 0, 2.5, 0.06, SHOP, SMALL],
    ['L', 13.2, 16.8, 0.3, 2.5, 0.06, BIG, SMALL, 2], ['L', 18.2, 20.8, 0, 2.8, 0.06, DOOR], ['L', 22.5, 30.5, 0, 2.6, 0.06, SHOP, CAFE, 4],
  ],
  boxes: [
    ['L', 2.35, 2.6, -0.8, 3.6, 0, 0.12, 0x2a2b2d], ['L', 6.2, 6.5, -0.8, 2.7, 0, 0.12, 0x1f2224], ['L', 9.7, 10.2, -0.8, 2.7, 0, 0.12, 0x8d9294], ['L', 12.6, 13, -0.8, 3.6, 0, 0.12, 0xc9c5bb],
    ['L', 30.8, 31.7, -0.6, 3.5, 0, 0.12, 0xe6e6e2], ['L', 0, 33, 19.15, 20.1, -0.3, 0.1, PALE], ['L', 0.6, 8.6, 21.6, 21.75, -4, -1, 0x6b6a66],
    ...[0.8, 4.6, 8.4].map((u) => ['L', u, u + 0.12, 19.3, 21.6, -1.2, -1.05, 0x6b6a66]),
  ],
  cloths: [['L', 2.7, 6.1, 2.65, 2.4, 0.5, 0x232a52], ['L', 0.1, 2.3, 2.6, 2, 0.5, 0x8c9093], ['L', 6.6, 12.5, 2.75, 0.7, 0.35, 0x2b3236]],
  boards: [['L', 0.02, 2.3, 2.7, 3.55, 0.1, 'red', 0.25], ['L', 2.65, 6.15, 2.7, 3.58, 0.1, 'coffee', 0.4], ['L', 6.55, 12.55, 2.8, 3.58, 0.1, 'barber', 0.3], ['L', 13.05, 17.1, 2.6, 3.55, 0.1, 'green', 0.3], ['L', 22.2, 30.7, 2.7, 3.55, 0.1, 'house', 0.7]],
  pictures: {
    red: [250, 93, (g, w, h) => { ground(g, w, h, '#4a4b4c'), (g.fillStyle = '#3a3b3c'); for (let y = 0; y < h; y += 12) g.fillRect(0, y, w, 4); scrawl(g, 40, 24, 175, 42, '#c4203c', 6, 3); }],
    coffee: [380, 96, (g, w, h) => { ground(g, w, h, '#1d1f22'), (g.fillStyle = '#4fb3dc'), g.beginPath(), g.moveTo(155, 6), g.lineTo(225, 6), g.lineTo(218, 40), g.lineTo(190, 54), g.lineTo(162, 40), g.fill(), (g.fillStyle = '#eef3f4'), g.beginPath(), g.arc(190, 28, 12, 0, 7), g.fill(), says(g, 'Coffee Lab', 190, 74, 220, 'brush', 34, '#f2f2ee'); }],
    barber: [600, 78, (g, w, h) => { ground(g, w, h, '#1f4452'); (g.fillStyle = '#e9ebe6'), g.beginPath(), g.arc(70, 38, 32, 0, 7), g.fill(), (g.strokeStyle = '#4a5a60'), (g.lineWidth = 3), g.beginPath(), g.moveTo(70, 18), g.lineTo(70, 40), g.lineTo(82, 46), g.stroke(); for (const x of [180, 300]) (g.strokeStyle = '#122a33'), (g.lineWidth = 6), g.beginPath(), g.arc(x, 38, 20, 0, 7), g.stroke(), g.beginPath(), g.arc(x, 38, 6, 0, 7), g.stroke(); says(g, 'BARBER SHOP', 470, 42, 220, 'slab', 28, '#e4e6df'); }],
    green: [400, 94, (g, w, h) => { ground(g, w, h, '#d9d8d1'), scrawl(g, 50, 10, 290, 28, '#1f9a6c', 7, 21), scrawl(g, 50, 46, 290, 16, '#1f9a6c', 9, 8), (g.fillStyle = '#7a4a30'), g.fillRect(40, 72, 320, 16); }],
    house: [690, 69, (g, w, h) => { ground(g, w, h, '#141416'), scrawl(g, 30, 22, 90, 24, '#e8e8e4', 5, 9), says(g, 'HOUSE', 180, 36, 110, 'plain', 30, '#f0f0ec'), scrawl(g, 265, 10, 210, 46, '#ff2a22', 6, 14), scrawl(g, 520, 24, 130, 20, '#e8e8e4', 7, 31); }],
  },
  glows: [['L', 8.2, 1.2, 2.8, 2.6, 1.7, 1], ['L', 26.4, 1.3, 3.4, 2.8, 1.8, 1]],
  street: [['clear', 'L', 32.8, 5.7, 1.5, 'tree'], ['mulberry', 'L', 3.5, 5.2, 0.6], ['mulberry', 'L', 10.5, 5.2, 0.6], ['mulberry', 'L', 16.5, 5.2, 1],
    ['cypress', 'L', 41.2, 18, 1.2], ['cypress', 'L', 42.1, 18.3, 1.1], ...[43.8, 45.6, 47.4, 49.2].map((u) => ['thicket', 'L', u, 18, 0.55]), ['bush', 'L', 28, 18, 1.4], ['bush', 'L', 30.5, 18, 1.4]],
};

const CREAM = 0xe4dfcf, NAVY = 0x25262f, WOOD = 0x7a5234;
const planks = (g, w, h) => { ground(g, w, h, '#5c3324'); (g.fillStyle = '#432317'); for (let y = 8; y < h; y += 12) g.fillRect(0, y, w, 2); };
const ahico = {
  name: 'alexandras-zacharof ahico', at: AT, seed: 5946, levels: 3, gf: 5.1, fh: 3.2, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.35, 0xe9e5d8],
  flats: { rail: 'ornate', iron: 0xe8e6de, cloth: false },
  ring: [[25.3, -27.3, 1], [16.5, -29.3, 1], [18.3, -37.4, 0], [27.1, -35.4, 0]],
  frames: { F: { wall: 0 }, Z: { wall: 1 } },
  storeys: { 0: [[0.5, 'blind'], [8.5, 'flats'], [9.02, 'blind']], 1: [[0.4, 'blind'], [7.8, 'flats'], [8.3, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.1, 0, NAVY], ['Z', 0, null, -0.8, 5.1, 0, 0x211f20]],
  panes: [['F', 3.2, 5.9, 0.9, 3.7, 0.06, BIG, CAFE, 2], ['Z', 0.3, 1.7, 0, 2.7, 0.06, DOOR], ['Z', 0.3, 1.7, 3.5, 4.4, 0.06, BIG, OFFICE], ['Z', 4.9, 6.5, 1.4, 3, 0.06, SHOP, CAFE], ['Z', 4.9, 6.5, 3.5, 4.5, 0.06, BIG, OFFICE]],
  boxes: [
    ['F', 0, 9, -0.5, 0.3, 0, 5.1, 0x4b4845], ['F', -0.1, 9, -0.5, 0.35, 5.15, 5.65, 0x2a2a2c], ['F', 0, 3.6, 0.35, 1.15, 5.15, 5.65, WOOD], ['F', 5.4, 9, 0.35, 1.15, 5.15, 5.65, WOOD], ['F', 3.6, 5.4, 0.35, 1.1, 5.35, 5.45, 0x1c1c1e],
    ['Z', 8.4, 13.9, -0.5, 0.35, -0.5, 0, 0x2a2a2c], ['Z', 8.4, 13.9, 0.35, 1.15, -0.5, 0, WOOD],
    ['Z', 0, 8.3, 4.7, 4.95, 0, 1.1, 0x4a2a20], ['F', 0, 9, 4.71, 4.94, 0, 0.9, 0x2a2a30],
  ],
  rounds: [['F', 2.6, 4.2, 0.17, 1.3, 3.6, 0xd8d0be], ['F', 6.6, 4.2, 0.17, 1.3, 3.6, 0xd8d0be]],
  hedges: [['F', 0.2, 3.5, 4.8, 1.7], ['F', 5.5, 8.8, 4.8, 1.7], ['Z', 8.8, 13.4, -0.8, 1.7]],
  boards: [['F', 6.4, 8.6, 3.75, 4.55, 0.06, 'ahico', 0.4], ['F', 0.2, 3, 0.35, 3.6, 0.06, 'planks'], ['F', 6.1, 8.8, 0.35, 3.4, 0.06, 'planks'], ['Z', 1.9, 4.6, 1.9, 4.65, 0.06, 'round', 0.15]],
  pictures: {
    ahico: plate(240, 87, '#25262f', [['AHICO', 0.5, 'plain', 54, '#eceae4']]), planks: [200, 220, planks],
    round: [270, 275, (g, w, h) => { planks(g, w, h), (g.fillStyle = '#1d1d1f'), g.beginPath(), g.arc(w / 2, h * 0.42, 55, 0, 7), g.fill(), (g.strokeStyle = '#d8d6d0'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w / 2, h * 0.36, 7, 11, 0, 0, 7), g.stroke(), says(g, 'AHICO', w / 2, h * 0.47, 92, 'plain', 24, '#eceae4'); }],
  },
  glows: [['F', 4.5, 1.5, 3.4, 3, 2, 0.9]],
  street: [['clear', 'Z', 4, 2.9, 1.5, 'tree'], ['clear', 'Z', 11.5, 3.5, 1.5, 'tree'], ['mulberry', 'F', 1.6, 9.7, 0.9], ['orange', 'Z', 12, 1.6, 1.3], ['basket', 'F', 9, 10]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_22': { 2883: region }, '26_21': { 8717: flats, 5946: ahico } };
