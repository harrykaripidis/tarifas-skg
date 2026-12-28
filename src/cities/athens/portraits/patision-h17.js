// Πατησίων with the side street south of number 19: the hotel with the pi. Mapillary 1984853688724502, 797745853275827 and 2344944042613943 (December 2025), 1185469875464550 (June 2023).
// The computed places of these photos lie inside the houses, so widths come from angles between the ends of the front and not from the straightened sheets.
// The other photos of the folder (Hotel Parnon and round it) show a different crossing.
import { BIG, CAFE, DOOR, SMALL, ground, says } from './draw.js';

const AT = [-464, -1123];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const DARK = 0x323337, WHITE = 0xf0f0ed, PIER = 0x2b2c30, INK = '#141518';

const goods = (g, x, y, w, h, r) => {
  (g.fillStyle = '#2f2a24'), g.fillRect(x, y, w, h);
  for (let row = 0; row < 8; row++) {
    const foot = y + (h * (row + 0.9)) / 8; (g.fillStyle = '#8d8574'), g.fillRect(x, foot, w, 1.5);
    for (let u = x + 4; u < x + w - 10; u += 6 + 8 * r()) { const a = 4 + 6 * r(), b = (h / 8) * (0.3 + 0.45 * r()); (g.fillStyle = ['#0f1012', '#17181a', '#24262a', '#3a3c40', '#8f897b', '#b8b1a0', '#8a7433', '#6b2d28'][(8 * r()) | 0]), g.fillRect(u, foot - b, a, b); }
  }
  (g.fillStyle = '#b9bab6'), g.fillRect(x, y, 3, h), g.fillRect(x + w - 3, y, 3, h);
};
const camera = (g, x, y, s) => { (g.fillStyle = '#101113'), g.fillRect(x - s, y - s * 0.5, s * 2, s * 1.1), g.fillRect(x - s * 0.4, y - s * 0.8, s * 0.8, s * 0.35), g.beginPath(), g.arc(x, y + s * 0.05, s * 0.52, 0, 7), (g.fillStyle = '#26282c'), g.fill(), (g.strokeStyle = '#777b80'), (g.lineWidth = 2), g.stroke(); };
/** The shop of cameras: 8.8 m wide, 4.5 m high. */
function photo(g, w, h) {
  const m = w / 8.8, Y = (y) => h - y * m, r = dice(23); ground(g, w, h, '#26272a');
  (g.fillStyle = '#8f2a20'), g.fillRect(0, Y(4.45), w, m * 0.08), (g.fillStyle = '#1d2240'), g.fillRect(0, Y(4.35), w, m * 0.3);
  says(g, 'LUMIX', m * 5.6, Y(4.2), m, 'plain', m * 0.22, '#e8e8ea');
  (g.fillStyle = '#77746e'), g.fillRect(m * 0.4, Y(4), m * 2.9, m * 1.35), camera(g, m * 1.85, Y(3.25), m * 0.5);
  (g.fillStyle = '#0f1317'), g.fillRect(m * 3.5, Y(4), m * 2.6, m * 1.35), says(g, 'BORN', m * 5.3, Y(3.25), m, 'plain', m * 0.16, '#cfd2d4'), says(g, 'CINEMATIC', m * 5.2, Y(3.05), m * 1.4, 'plain', m * 0.17, '#e6e8ea');
  (g.fillStyle = '#a9aaa8'), g.fillRect(0, Y(2.65), w, m * 0.55);
  (g.fillStyle = '#f2d21c'), g.fillRect(m * 0.1, Y(2.66), m * 3.1, m * 0.56), says(g, 'Nikon', m * 1.6, Y(2.37), m * 2.4, 'plain', m * 0.52, '#17150c', 800);
  (g.fillStyle = '#2b2527'), g.fillRect(m * 3.5, Y(2.7), m * 2.4, m * 0.7), (g.fillStyle = '#d9482f'), g.beginPath(), g.arc(m * 4.7, Y(2.55), m * 0.12, 0, 7), g.fill();
  says(g, 'aa-digitalphoto', m * 4.7, Y(2.28), m * 2.1, 'plain', m * 0.24, '#e9dcd8');
  says(g, 'FUJIFILM', m * 6.55, Y(2.37), m * 0.95, 'plain', m * 0.2, '#22252a');
  goods(g, m * 0.1, Y(2.05), m * 3.1, m * 2, r), goods(g, m * 3.4, Y(1.95), m * 2.6, m * 1.9, r);
  (g.fillStyle = '#17181c'), g.fillRect(m * 6.1, Y(2.05), m * 0.9, m * 2.05), (g.fillStyle = '#7fa9c4'), g.fillRect(m * 6.3, Y(1.7), m * 0.5, m * 0.9);
  (g.fillStyle = '#17181a'), g.fillRect(m * 7.1, Y(4), m * 1.6, m * 1.35), says(g, 'MASTER', m * 7.9, Y(3.4), m * 1.2, 'plain', m * 0.19, '#c8c9c9'), says(g, 'THE MOMENT', m * 7.9, Y(3.18), m * 1.3, 'plain', m * 0.17, '#c8c9c9');
  (g.fillStyle = '#1a1414'), g.fillRect(m * 7.1, Y(2.65), m * 1.6, m * 0.55), says(g, 'Canon', m * 7.9, Y(2.37), m * 1.2, 'slab', m * 0.32, '#c42a22'), goods(g, m * 7.1, Y(2.05), m * 1.6, m * 2, r);
}
/** Strings of small lights hang over the dark panes of the café. */
function lights(g, w, h) {
  ground(g, w, h, INK); const r = dice(7);
  for (let k = 0; k < 190; k++) (g.fillStyle = ['#ffb561', '#ff8a5c', '#ffd9a0'][k % 3]), g.fillRect(w * r(), h * r(), 2.4, 2.4);
}
function cafe(g, w, h) {
  ground(g, w, h, INK), (g.strokeStyle = '#e6e6e2'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.4, h * 0.31, 0, 7), g.stroke();
  says(g, 'CAFÉ', w / 2, h * 0.33, h * 0.42, 'plain', h * 0.12, '#e6e6e2', 500), says(g, 'Polis Life', w / 2, h * 0.47, h * 0.52, 'brush', h * 0.15, '#e6e6e2'), says(g, 'Polis Grand Hotel', w / 2, h * 0.87, w * 0.8, 'slab', h * 0.12, '#d8d8d4', 500);
}
function pi(g, w, h) {
  ground(g, w, h, '#f0f0ed'), (g.fillStyle = '#e07a2c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.46, 0, 0, 7), g.fill();
  (g.strokeStyle = '#f7f3ea'), (g.lineWidth = h * 0.09), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.27, h * 0.4), g.quadraticCurveTo(w * 0.33, h * 0.3, w * 0.45, h * 0.31), g.lineTo(w * 0.74, h * 0.31);
  g.moveTo(w * 0.43, h * 0.32), g.quadraticCurveTo(w * 0.43, h * 0.6, w * 0.35, h * 0.72), g.moveTo(w * 0.6, h * 0.32), g.quadraticCurveTo(w * 0.57, h * 0.74, w * 0.7, h * 0.7), g.stroke();
}
function nikon(g, w, h) {
  ground(g, w, h, '#f0cf1c'), camera(g, w / 2, h * 0.2, w * 0.3), camera(g, w / 2, h * 0.42, w * 0.24);
  (g.fillStyle = '#17181a'), g.fillRect(0, h * 0.56, w, h * 0.44), says(g, 'SONY', w / 2, h * 0.64, w * 0.8, 'slab', w * 0.24, '#ececec');
}

const hotel = {
  name: 'patision-h17 hotel', at: AT, seed: 10461, levels: 8, gf: 4.6, fh: 3.03, back: 0, first: 1, paint: DARK, slab: [0.42, WHITE],
  ring: [[14.5, -8.6, 1], [10.3, 15.5, 1], [4.3, 14.1, 1], [3.6, 19, 1], [-6.6, 17.1, 0], [-3.9, -0.2, 2], [-0.3, -0.3, 2], [1.2, -7.3, 2], [3.4, -6.9, 2], [4.1, -10.4, 0]],
  frames: {
    N: { wall: 0 }, F: { wall: 1 }, G: { wall: 2 }, V: { wall: 3 },
    A: { wall: 0, from: [2.5, -4], to: [24.45, -4] }, B: { wall: 1, from: [0, -2.27], to: [2.02, -2.27] },
    end: { wall: 0, from: [24.45, -4], to: [24.45, 0] }, west: { wall: 1, from: [0, 0], to: [0, -2.27] },
  },
  flats: { rail: 'glass', iron: 0xe2e9e7, cloth: false },
  storeys: { 0: [[21.6, 'flats'], [24.45, 'blind']], 1: [[6.16, 'blind', { tint: WHITE }]], 2: [[4.95, 'blind']], 3: [[1.6, 'blind'], [10.37, 'flats']] },
  plain: [['G', 0, null, -0.8, 4.6, 0, PIER], ['V', 0, null, -0.8, 4.6, 0, PIER], ['A', 0, null, -0.8, 4.6, 0, 0x1d1e21], ['B', 0, null, -0.8, 4.6, 0, 0x1d1e21], ['end', 0, null, -0.8, 4.6, 0, PIER], ['west', 0, null, -0.8, 4.6, 0, PIER]],
  panes: [['A', 9.6, 15.2, 0.05, 2.6, 0.05, BIG, CAFE, 3], ['A', 15.7, 19.2, 0.05, 2.6, 0.05, BIG, CAFE, 2], ['V', 4.2, 6.2, 0, 2.7, 0.05, DOOR], ['V', 6.8, 9.6, 0.4, 3.2, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['N', 0, 1.3, -0.8, 4.6, -1, 0, PIER], ['N', 7.4, 8.8, -0.8, 4.6, -1, 0, PIER], ['N', 15.2, 15.8, -0.8, 4.6, -0.6, 0, PIER], ['N', 21.6, 24.45, -0.8, 4.6, -0.6, 0, PIER],
    ['F', 0, 0.8, -0.8, 4.6, -0.8, 0, PIER],
    ['N', 0.35, 0.95, 3.05, 3.2, 0, 0.03, 0xd9d9d5], ['N', 7.8, 8.4, 3.05, 3.2, 0, 0.03, 0xd9d9d5],
    ['N', 11, 21.6, 3, 4.55, -0.12, -0.02, 0x141518], ['N', 7.0, 7.38, 3.4, 4.2, -0.9, -0.1, 0xc9c9c3],
  ],
  floors: [['N', [[0, 0], [24.45, 0], [24.45, -4], [2.5, -4], [2.62, -6.03], [0.35, -6.16]], 4.58, false, 0x2a2b2e]],
  hedges: [['N', 9.2, 14.8, 0.5, 1.25], ['N', 16.2, 21.2, 0.5, 1.25]],
  street: [['clear', 'N', 19.2, 6.8, 1.5, 'tree'], ['mulberry', 'N', 6.3, 6.8, 0.8], ['mulberry', 'N', 15, 6.8, 1], ['bush', 'V', 1, 1.1, 1], ['bush', 'V', 2.7, 1.1, 0.9], ['planter', 'V', 7.4, 1], ['planter', 'V', 9.2, 1]],
  rails: [['N', 2, 24, -0.1, 0.95, 7.4, 'bars', 0x2c2d2c]],
  boards: [
    ['A', 0.05, 8.85, 0, 4.5, 0.06, 'patision-h17 photo', 0.35], ['A', 9.4, 21.6, 2.65, 3.7, 0.06, 'patision-h17 lights', 0.5],
    ...[13.1, 17.6, 20.1].map((u) => ['N', u - 1.15, u + 1.15, 3.03, 4.52, 0.02, 'patision-h17 cafe', 0.35]),
    ['F', 1.9, 3.7, 6.9, 8.2, 0.04, 'patision-h17 pi', 0.1], ['B', 0.95, 1.95, 0, 4.3, 0.06, 'patision-h17 nikon', 0.2],
  ],
  pictures: { 'patision-h17 photo': [690, 353, photo], 'patision-h17 lights': [488, 42, lights], 'patision-h17 cafe': [253, 164, cafe], 'patision-h17 pi': [180, 130, pi], 'patision-h17 nikon': [100, 430, nikon] },
  glows: [['A', 4.4, 1.4, 4, 2.6, 2.2, 1.2], ['A', 14, 1.4, 4, 2, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 10461: hotel } };
