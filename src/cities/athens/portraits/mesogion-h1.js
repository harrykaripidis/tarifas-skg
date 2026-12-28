// The yellow lighting shop on Μεσογείων, corner block. Measured on Mapillary 1233241310766458, 599649991806096, 479472290686173 and 472555060997301 (July 2022), and on 103050502352639 (April 2022) for the storeys above.
// The outline of the map is that of the balconies: two photographs put the shop front 2.8 m behind it. It stands only 1.4 m back here, because the neighbour, flush with it in the photographs, keeps to the line of the map. The logo that hung over the door in April was gone in July, only its traces are left.
import { WINDOW, ground, says } from './draw.js';

const AT = [3667, -2064];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const BLUE = '#3c3fa6';

/** Square tiles with a raised cross in each, a few of them pale. */
const tiles = (across, down, seed, more) => (g, w, h) => {
  ground(g, w, h, '#b48c00'); const r = dice(seed), a = w / across, b = h / down; for (let k = 0; k < 5; k++) r();
  for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) {
    const x = i * a + 1, y = j * b + 1, pale = r() < 0.15;
    (g.fillStyle = pale ? '#f6ec74' : ['#f6cf0c', '#f0c604', '#fad61c'][Math.floor(r() * 3)]), g.fillRect(x, y, a - 2, b - 2);
    (g.fillStyle = 'rgba(120,75,0,.13)'), g.beginPath(), g.moveTo(x, y + b - 2), g.lineTo(x + a / 2, y + b / 2), g.lineTo(x + a - 2, y + b - 2), g.fill();
    (g.fillStyle = 'rgba(255,245,170,.13)'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a / 2, y + b / 2), g.lineTo(x + a - 2, y), g.fill();
  }
  if (more) more(g, w, h);
};
const raised = (g, text, x, y, wide, size) => { says(g, text, x + 2, y + 2, wide, 'plain', size, '#7d5c08', 800), says(g, text, x, y, wide, 'plain', size, BLUE, 800); };
const lighting = (g, w, h) => {
  raised(g, 'bp', w * 0.33, h * 0.36, w * 0.2, h * 0.3); // what follows these two letters is behind leaves in every photograph
  raised(g, 'ΦΩΤΙΣΜΟΣ', w * 0.46, h * 0.64, w * 0.5, h * 0.2);
};
const electric = (g, w, h) => {
  (g.strokeStyle = 'rgba(130,90,0,.3)'), (g.lineWidth = 3);
  for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.42 + 0.085 * k), h * 0.42, h * 0.13, k, k + 4.6), g.stroke();
  raised(g, 'ΗΛΕΚΤΡΟΛΟΓΙΚΟ ΥΛΙΚΟ', w * 0.63, h * 0.83, w * 0.66, h * 0.25);
};
const pillar = (g, w, h) => {
  ground(g, w, h, '#f2c806'); for (let k = 0; k < 5; k++) (g.fillStyle = '#94690a'), g.fillRect(w * 0.12, (h * k) / 5 + 2, w * 0.76, h / 5 - 4), (g.fillStyle = k % 2 ? '#ecd552' : '#f0dc68'), g.fillRect(w * 0.15, (h * k) / 5 + 4, w * 0.7, h / 5 - 9);
};

const back = (g, w, h, seed) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b3134'), f.addColorStop(0.55, '#4b5557'), f.addColorStop(1, '#6d7472'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(seed); for (let k = 0; k < 5; k++) r();
  for (let j = 0; j < 3; j++) { (g.fillStyle = '#8b9290'), g.fillRect(0, h * (0.3 + 0.15 * j), w, 2); for (let x = 4; x < w; x += 13 + 9 * r()) (g.fillStyle = ['#9a9f9b', '#1f2426', '#a3987a', '#6d7a7f', '#77503f'][Math.floor(r() * 5)]), g.fillRect(x, h * (0.3 + 0.15 * j) - 5 - 14 * r(), 9, 14); }
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(255,250,225,.9)'), g.fillRect(w * r(), h * (0.05 + 0.09 * r()), 13, 3);
  return r;
};
const shine = (g, w, h) => { (g.fillStyle = 'rgba(38,46,50,.36)'), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(205,225,232,.13)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.26, h), g.fill(); };
/** Lamps on wires, standing lamps, and grey blocks with table lamps on them. */
const lamps = (seed, foot) => (g, w, h) => {
  const r = back(g, w, h, seed), low = h * (1 - foot);
  for (let k = 0; k < 8; k++) { const x = w * (0.06 + 0.12 * k), y = h * (0.12 + 0.26 * r()), s = 8 + 8 * r(); (g.strokeStyle = '#d5d6d0'), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(x, 0), g.lineTo(x, y), g.stroke(), (g.fillStyle = k % 3 ? '#f3efdf' : '#caa65a'), g.beginPath(); if (k % 2) g.arc(x, y + s, s, 0, 7); else g.moveTo(x - 4, y), g.lineTo(x + 4, y), g.lineTo(x + s, y + s * 1.4), g.lineTo(x - s, y + s * 1.4); g.fill(); }
  for (let k = 0; k < 5; k++) {
    const x = w * (0.1 + 0.19 * k), top = low - h * (0.1 + 0.12 * r()); (g.fillStyle = k % 2 ? '#8f9695' : '#a9aeab'), g.fillRect(x - 20, top, 42, low - top);
    (g.fillStyle = '#23282a'), g.fillRect(x - 1, top - 24, 3, 24), (g.fillStyle = '#f0ead3'), g.beginPath(), g.moveTo(x - 6, top - 38), g.lineTo(x + 7, top - 38), g.lineTo(x + 14, top - 20), g.lineTo(x - 13, top - 20), g.fill();
  }
  shine(g, w, h); (g.fillStyle = '#4b5665'), g.fillRect(0, low, w, h - low); (g.strokeStyle = '#a9aeae'), (g.lineWidth = 5), g.strokeRect(1, 1, w - 2, low);
};
const entry = (g, w, h) => {
  back(g, w, h, 77);
  for (const x of [0.09, 0.9]) { (g.strokeStyle = '#eef0ee'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x, h * 0.56, 17, 0, 7), g.stroke(), (g.fillStyle = '#d5d9d8'), g.fillRect(w * x - 2, h * 0.62, 4, h * 0.3), g.fillRect(w * x - 13, h * 0.91, 26, 6); }
  shine(g, w, h); (g.strokeStyle = '#f1f2ef'); (g.lineWidth = 6), g.strokeRect(2, 2, w - 4, h - 5);
  for (const [a, b] of [[0.24, 0.5], [0.5, 0.76]]) (g.lineWidth = 11), g.strokeRect(w * a, h * 0.05, w * (b - a), h * 0.93), (g.fillStyle = '#f1f2ef'), g.fillRect(w * a, h * 0.58, w * (b - a), 10);
};
/** The barred gate, the wall beside it and the open way to the stairs; 5.9 m by 3.3 m. */
const gate = (g, w, h) => {
  const m = w / 5.9, r = dice(9); ground(g, w, h, '#b39a72');
  for (let k = 0; k < 1500; k++) (g.fillStyle = k % 2 ? 'rgba(80,58,30,.22)' : 'rgba(240,220,175,.2)'), g.fillRect(w * r(), h * r(), 3, 2);
  (g.fillStyle = '#3d3f41'), g.fillRect(0.02 * m, h - 3.15 * m, 2.6 * m, 3.15 * m), (g.fillStyle = '#5c5449'), g.fillRect(0.16 * m, h - 3 * m, 2.3 * m, 3 * m), (g.fillStyle = '#6d6f6f'), g.fillRect(0.16 * m, h - 2.3 * m, 2.3 * m, 0.1 * m);
  (g.fillStyle = '#c3c1b8'); for (let x = 0.24; x < 2.42; x += 0.115) g.fillRect(x * m, h - 2.2 * m, 2, 2.15 * m); (g.fillStyle = '#3d3f41'), g.fillRect(1.27 * m, h - 3 * m, 0.09 * m, 3 * m);
  (g.fillStyle = '#4a4f55'), g.fillRect(2.72 * m, h - 2.45 * m, 0.32 * m, 0.28 * m);
  (g.strokeStyle = '#2b2620'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k < 13; k++) g.lineTo((2.72 + 0.045 * k) * m, h - (1.35 + 0.35 * r()) * m); g.stroke();
  (g.fillStyle = '#6d6a65'), g.fillRect(3.8 * m, h - 3 * m, 1.8 * m, 3 * m), (g.fillStyle = '#d9d2c0'), g.fillRect(3.98 * m, h - 2.8 * m, 1.45 * m, 2.8 * m);
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#4b4743' : '#7c766e'), g.fillRect(3.98 * m, h - (0.16 + 0.16 * k) * m, (1.25 - 0.17 * k) * m, 0.16 * m);
  (g.strokeStyle = '#2d2a28'), (g.lineWidth = 3), g.beginPath(), g.moveTo(4 * m, h - 1.6 * m), g.lineTo(5.4 * m, h - 0.85 * m), g.stroke();
};
const fan = (g, w, h) => { ground(g, w, h, '#d9d8d0'); (g.fillStyle = '#4d5050'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#8f9290'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.1, 0, 7), g.fill(); };

const YELLOW = 0xf0c604, SAND = 0xc9b791, SLAB = 0xc4c2ba, IRON = 0xb9bcbb;
const floors = [4.9, 7.95, 11], ROOF = 14.05;
const bright = {
  name: 'mesogion-h1 yellow', at: AT, seed: 11582, levels: 4, gf: 4.9, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, SLAB],
  ring: [[-3.5, 2.1, 2], [2.1, -2.4, 2], [0.9, -4, 0], [9.5, -10.4, 1], [16.38, -1.41, 1], [2.72, 9.61, 0]],
  frames: { S: { wall: 3 }, M: { wall: 4 }, left: { wall: 4, from: [2, 0], to: [2, 1.5] }, right: { wall: 3, from: [7.6, 1.5], to: [7.6, 0] } },
  storeys: { 3: [[11.32, 'blind']], 4: [[17.55, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.9, 0, YELLOW], ['S', 0, 5, -0.8, 4.9, 0, YELLOW], ['S', 5, null, -0.8, 4.9, 0, 0xb39a72]],
  // WINDOW is a piece of wall with its window in it, so each takes the whole storey
  panes: floors.flatMap((y, k) => [...[2.6, 6.2, 9.8, 13.6].map((u) => ['M', u, u + 3, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]), ...[1.4, 4.8, 8.2].map((u) => ['S', u, u + 2.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1])]),
  boxes: [
    ['M', 0, 17.55, 2.95, 4.88, 0, 0.14, YELLOW], ...[[0, 0.72], [4.15, 5], [7.75, 8.6], [12.05, 12.95], [16.5, 17.55]].map(([a, z]) => ['M', a, z, -0.8, 2.95, 0, 0.12, YELLOW]),
    ...floors.flatMap((y) => [['M', 2, 19.06, y - 0.02, y + 0.22, 0, 1.5, SLAB], ['S', 0, 7.6, y - 0.01, y + 0.21, 0, 1.5, SLAB]]),
    ['M', 1.2, 19.06, ROOF - 0.02, ROOF + 0.26, 0, 1.6, SLAB], ['S', 0, 8.4, ROOF - 0.01, ROOF + 0.25, 0, 1.5, SLAB],
    ['S', 0.15, 1.15, 4.12, 4.78, 0.08, 0.45, 0xd9d8d0],
  ],
  rails: floors.flatMap((y) => [['M', 2, 19.03, y + 0.22, 0.95, 1.46, 'bars', IRON], ['S', -1.46, 7.6, y + 0.22, 0.95, 1.46, 'bars', IRON], ['left', 0, 1.46, y + 0.22, 0.95, -0.04, 'bars', IRON], ['right', 0.04, 1.5, y + 0.22, 0.95, -0.04, 'bars', IRON]]),
  cloths: [['M', 2.3, 7, 7.88, 1.6, 1.3, 0xc9803c], ['M', 8.2, 17.2, 10.92, 1.7, 0.7, 0xc8a883], ['S', 0.2, 5.8, 10.92, 1.6, 1.3, 0xb7a68c]],
  boards: [
    ['M', 0, 5, 2.95, 4.88, 0.16, 'mesogion-h1 left', 0.08], ['M', 5, 13.6, 2.95, 4.88, 0.16, 'mesogion-h1 mid', 0.08], ['M', 13.6, 17.55, 2.95, 4.88, 0.16, 'mesogion-h1 end', 0.08],
    ...[[0, 0.72], [4.15, 5], [7.75, 8.6], [12.05, 12.95], [16.5, 17.55]].map(([a, z]) => ['M', a, z, 0, 2.94, 0.14, 'mesogion-h1 pillar']),
    ['M', 0.72, 4.15, 0, 2.93, 0.05, 'mesogion-h1 lamps', 0.5], ['M', 5, 7.75, 0, 2.93, 0.05, 'mesogion-h1 tables', 0.5], ['M', 8.6, 12.05, 0, 2.93, 0.05, 'mesogion-h1 entry', 0.5], ['M', 12.95, 16.5, 0, 2.93, 0.05, 'mesogion-h1 lamps', 0.5],
    ['S', 0, 5, 0, 4.88, 0.06, 'mesogion-h1 side'], ['S', 5.02, 10.92, 0, 3.3, 0.05, 'mesogion-h1 gate'], ['S', 0.17, 1.13, 4.14, 4.76, 0.47, 'mesogion-h1 fan'],
  ],
  pictures: {
    'mesogion-h1 left': [500, 193, tiles(9, 4, 5, lighting)], 'mesogion-h1 mid': [700, 157, tiles(16, 4, 31, electric)], 'mesogion-h1 end': [320, 156, tiles(7, 4, 12)],
    'mesogion-h1 pillar': [80, 270, pillar], 'mesogion-h1 lamps': [370, 316, lamps(7, 0.1)], 'mesogion-h1 tables': [300, 316, lamps(23, 0.02)], 'mesogion-h1 entry': [370, 316, entry],
    'mesogion-h1 side': [370, 361, tiles(9, 9, 44)], 'mesogion-h1 gate': [472, 264, gate], 'mesogion-h1 fan': [96, 62, fan],
  },
  glows: [['M', 2.4, 1.2, 3, 2.6, 2, 1.2], ['M', 10.3, 1.2, 3.2, 2.8, 2, 1.2], ['M', 14.7, 1.2, 3, 2.6, 2, 1.2]],
  street: [['mulberry', 'M', 4, 1.9, 1], ['mulberry', 'M', 15.3, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '32_18': { 11582: bright } };
