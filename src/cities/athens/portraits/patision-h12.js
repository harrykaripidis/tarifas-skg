// Πατησίων, the neoclassical corner house. Measured on Mapillary 1239687473528390, 183562924148778, 130543532808889, 154600880563792, 639180694021687 and 748620866414708 (all July 2022).
// The map gives the pier of its left wing to the house next door, so the main front begins here with the shutter of that wing.
import { ground, says } from './draw.js';

const AT = [-42, -3058];
const PEACH = 0xd9b89e, WHITE = 0xeeebe4, RED = 0xb27a6c, PINK = 0xc98a78, SOFFIT = 0xc6cabb, IRON = 0x8b867f, STUCCO = 0xa59c8e;

const pier = (g, w, h) => {
  ground(g, w, h, '#d8d2c7'); const y = (m) => h - (m / 4.25) * h;
  (g.fillStyle = '#a39a90'), g.fillRect(0, y(1.75), w, y(0.8) - y(1.75)), (g.fillStyle = '#8b827a');
  for (let k = 0; k < 260; k++) g.fillRect((k * 37) % w, y(1.75) + ((k * 53) % (y(0.8) - y(1.75))), 2, 2);
  (g.fillStyle = '#5d554f'); for (const m of [1.77, 2.27, 2.77, 3.27, 3.77]) g.fillRect(0, y(m), w, 4);
  (g.fillStyle = 'rgba(90,75,60,.18)'), g.fillRect(0, y(0.25), w, h);
};
const shutter = (scrawl) => (g, w, h) => {
  ground(g, w, h, '#6a5c52'), (g.fillStyle = '#54483f'); for (let y = h * 0.13; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  (g.fillStyle = '#5b4d45'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#3c332d'), g.fillRect(0, h * 0.13, w, 3), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
  if (!scrawl) return;
  (g.lineWidth = 3), (g.lineJoin = 'round');
  for (const [y, tall, col] of [[0.47, 0.05, '#b9aeb0'], [0.6, 0.09, '#a583a6']]) { (g.strokeStyle = col), g.beginPath(); for (let k = 0; k < 9; k++) { const x = w * (0.1 + 0.09 * k), t = h * tall * (0.7 + 0.3 * Math.sin(k * 5)); g.moveTo(x, h * y - t), g.quadraticCurveTo(x - w * 0.07, h * y + t, x + w * 0.04, h * y + t * 0.8), g.quadraticCurveTo(x + w * 0.1, h * y, x + w * 0.02, h * y - t * 0.2); } g.stroke(); }
};
const panel = (back, line) => (g, w, h) => {
  ground(g, w, h, '#d9c8a6'), (g.fillStyle = back), g.fillRect(6, 6, w - 12, h - 12), (g.strokeStyle = line), (g.lineWidth = 2), g.strokeRect(13, 13, w - 26, h - 26);
  (g.fillStyle = line); for (const x of [17, w - 17]) for (const y of [17, h - 17]) g.beginPath(), g.arc(x, y, 6, 0, 7), g.fill();
};
const parapet = (bays) => (g, w, h) => {
  ground(g, w, h, '#c98a78'), (g.fillStyle = '#dcb99c'), g.fillRect(0, 0, w, h * 0.15), g.fillRect(0, h * 0.88, w, h * 0.12);
  const b = w / bays;
  for (let k = 0; k < bays; k++) {
    const x = b * (k + 0.2), a = b * 0.6; (g.fillStyle = '#e0c3a8'), g.fillRect(x - 4, h * 0.22, a + 8, h * 0.6), (g.fillStyle = '#6d5c52'), g.fillRect(x, h * 0.3, a, h * 0.44);
    (g.strokeStyle = '#d8d0c4'), (g.lineWidth = 2.5); for (let i = 0; i < 5; i++) g.beginPath(), g.arc(x + a * (0.1 + 0.2 * i), h * 0.52, h * 0.17, 0, 7), g.stroke();
  }
};
// The layer of the game for flats brings its own wall and shutters along, and these windows have neither.
const casement = (g, w, h) => {
  ground(g, w, h, '#5a5650'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6c78'), f.addColorStop(1, '#20272d');
  for (const x of [0.09, 0.54]) for (const [y, t] of [[0.05, 0.2], [0.3, 0.64]]) (g.fillStyle = f), g.fillRect(w * x, h * y, w * 0.37, h * t);
};
const lintel = (g, w, h) => { ground(g, w, h, '#d5cdbf'), says(g, 'Βιοιατρική', w / 2 + 2, h * 0.54, w * 0.86, 'slab', h * 0.74, '#a89f92'), says(g, 'Βιοιατρική', w / 2, h * 0.5, w * 0.86, 'slab', h * 0.74, '#4c4a46'); };
const upright = (g, w, h) => { ground(g, w, h, '#d9b89e'); [...'Βιοιατρική'].forEach((c, k) => says(g, c, w / 2, h * (0.055 + 0.099 * k), w, 'slab', h * 0.115, '#35322f')); };
const entrance = (g, w, h) => {
  ground(g, w, h, '#5f564e'); for (const x of [0.06, 0.53]) { (g.fillStyle = '#23282a'), g.fillRect(w * (x + 0.08), h * 0.24, w * 0.25, h * 0.4), (g.strokeStyle = '#3f3832'), (g.lineWidth = 3), g.strokeRect(w * x, h * 0.2, w * 0.41, h * 0.77), g.strokeRect(w * (x + 0.08), h * 0.7, w * 0.25, h * 0.2); }
  (g.fillStyle = '#2b2f30'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.13), (g.fillStyle = '#e4e2dc'), g.fillRect(w * 0.17, h * 0.36, w * 0.14, h * 0.09), (g.fillStyle = '#b9b2a4'), g.fillRect(w * 0.45, h * 0.45, 4, h * 0.2), g.fillRect(w * 0.55, h * 0.45, 4, h * 0.2);
};
const sideDoor = (g, w, h) => { ground(g, w, h, '#9a8f80'), (g.strokeStyle = '#6f665b'), (g.lineWidth = 3); for (const x of [0.06, 0.54]) for (const [y, t] of [[0.04, 0.12], [0.2, 0.36], [0.6, 0.12], [0.76, 0.19]]) g.strokeRect(w * x, h * y, w * 0.4, h * t); g.fillRect(w * 0.495, 0, 3, h); };

/** The part between the wings, alike on both streets: pilasters at `cols`, and between them windows over balcony doors. */
const middle = (f, a, z, cols) => {
  const bays = cols.slice(1).map((c, k) => (c + cols[k]) / 2);
  return {
    windows: bays.flatMap((c) => [[f, c - 0.58, c + 0.58, 5.55, 8.1, 0.09, 'h12 casement'], [f, c - 0.58, c + 0.58, 10.5, 12.45, 0.09, 'h12 casement']]),
    boxes: [
      [f, a, z, 5.5, 12.7, 0, 0.06, WHITE], [f, a, z, 12.7, 13.5, 0, 0.08, RED],
      ...bays.flatMap((c) => [[f, c - 0.62, c + 0.62, 8.65, 9.95, 0.06, 0.1, PEACH], [f, c - 0.66, c + 0.66, 10.32, 10.48, 0.06, 0.2, WHITE]]),
      ...cols.flatMap((c) => [[f, c - 0.36, c + 0.36, 5.5, 12.5, 0.06, 0.34, WHITE], [f, c - 0.42, c + 0.42, 12.5, 13.05, 0.06, 0.46, STUCCO],
        ...[-0.22, 0.22].flatMap((d) => [[f, c + d - 0.1, c + d + 0.1, 13.05, 13.5, 0.08, 0.95, STUCCO], [f, c + d - 0.09, c + d + 0.09, 4.98, 5.27, 0.08, 1.05, 0xcdb592], [f, c + d - 0.09, c + d + 0.09, 4.68, 4.98, 0.08, 0.5, 0xcdb592]])]),
      [f, a, z, 5.27, 5.5, 0, 1.35, SOFFIT], [f, a, z, 5.5, 6.45, 1.15, 1.3, PINK], [f, a, a + 0.15, 5.5, 6.44, 0.02, 1.15, PINK], [f, z - 0.15, z, 5.5, 6.44, 0.02, 1.15, PINK],
    ],
    boards: [[f, a, z, 5.5, 6.45, 1.32, `h12 parapet ${bays.length}`], ...bays.filter((c) => f !== 'W' || Math.abs(c - 8.1) > 1).map((c) => [f, c - 0.55, c + 0.55, 4.4, 5.05, 0.11, 'h12 ochre'])],
  };
};
const main = middle('W', 2.55, 13.65, [3, 5.04, 7.08, 9.12, 11.16, 13.2]);
const side = middle('S', 1.65, 9.3, [2.05, 4.27, 6.5, 8.72]);

const piers = [['W', 2.45, 3.45], ['W', 4.6, 5.48], ['W', 6.62, 6.92], ['W', 9.28, 9.58], ['W', 10.72, 11.6], ['W', 12.75, 13.8], ['W', 15.95, 16.81], ['C', 0, 1.54], ['S', 0, 0.2], ['S', 1.4, 2.6], ['S', 3.75, 4.85], ['S', 6, 7.05], ['S', 8.2, 9.75], ['S', 11.15, 13.06]];
const shutters = [['W', 0.05, 2.45], ['W', 3.45, 4.6], ['W', 5.48, 6.62], ['W', 9.58, 10.72], ['W', 11.6, 12.75], ['S', 0.2, 1.4], ['S', 2.6, 3.75], ['S', 4.85, 6], ['S', 7.05, 8.2]];
const wing = (f, c, half) => [[f, c - half - 0.12, c + half + 0.12, 6.3, 8.75, 0, 0.05, 0xcfa98d], [f, c - half - 0.2, c + half + 0.2, 6.2, 6.34, 0, 0.18, 0xcfa98d]];
const house = {
  name: 'patision-h12 neoclassical', at: AT, seed: 15434, levels: 3, gf: 5.5, fh: 4, back: 0, first: 9, paint: PEACH, slab: [0.2, SOFFIT],
  ring: [[11.9, -3, 2], [13.7, 0.5, 0], [11, 14.5, 1], [-1.82, 12.01, 1], [-2.667, 10.725, 1], [0.9, -5.7, 0]],
  frames: { S: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 }, T: { wall: 4, from: [14.3, -2], to: [14.3, -9] } },
  storeys: { 0: [[3.94, 'blind']], 2: [[13.07, 'blind']], 3: [[1.54, 'blind']], 4: [[16.81, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.5, 0, RED], ['C', 0, null, -0.8, 5.5, 0, RED], ['S', 0, null, -0.8, 5.5, 0, RED]],
  boxes: [
    ...main.boxes, ...side.boxes, ...wing('W', 15.2, 0.6), ...wing('S', 0.78, 0.48), ...wing('S', 11.1, 0.6),
    ...piers.map(([f, a, z]) => [f, a, z, -0.8, 4.25, 0, 0.18, WHITE]),
    ...[...shutters, ['W', 13.8, 15.95], ['S', 9.75, 11.15]].map(([f, a, z]) => [f, a, z, -0.8, 0.04, 0, 0.1, 0xb5ada1]),
    ...piers.map(([f, a, z]) => [f, a, z, -0.8, 0.28, 0.18, 0.25, 0xcfc6b8]),
    ['W', 6.95, 7.4, -0.8, 3.75, 0, 0.55, WHITE], ['W', 8.8, 9.25, -0.8, 3.75, 0, 0.55, WHITE], ['W', 6.92, 9.28, 3.75, 4.35, 0, 0.55, 0xd5cdbf], ['W', 6.75, 9.45, 4.35, 4.52, 0, 0.72, WHITE], ['W', 6.7, 9.5, -0.8, 0.12, 0, 0.9, 0xd9d6ce],
    ['W', 0, 2.55, 5.3, 5.5, 0, 0.16, PEACH], ['W', 13.65, 16.87, 5.3, 5.5, 0, 0.16, PEACH], ['C', -0.06, 1.6, 5.31, 5.49, 0, 0.16, PEACH], ['S', -0.06, 1.65, 5.3, 5.5, 0, 0.16, PEACH], ['S', 9.3, 13.06, 5.3, 5.5, 0, 0.16, PEACH],
    ['W', 0, 2.55, 12.9, 13.5, 0, 0.05, RED], ['W', 13.65, 16.83, 12.9, 13.5, 0, 0.05, RED], ['C', 0, 1.54, 12.9, 13.5, 0, 0.05, RED], ['S', 0, 1.65, 12.9, 13.5, 0, 0.05, RED], ['S', 9.3, 13.06, 12.9, 13.5, 0, 0.05, RED],
    ['W', 0, 17.55, 13.5, 13.8, -0.3, 1.5, SOFFIT], ['C', -0.7, 2.24, 13.51, 13.79, -0.3, 1.5, SOFFIT], ['S', -0.75, 13.06, 13.49, 13.81, -0.3, 1.5, SOFFIT],
    ['W', 13.95, 17.3, 9.25, 9.5, 0, 1.1, SOFFIT], ['C', -0.5, 2.04, 9.26, 9.49, 0, 1.1, SOFFIT], ['S', -0.5, 1.55, 9.24, 9.51, 0, 1.1, SOFFIT], ['S', 9.8, 12.5, 9.25, 9.5, 0, 1.1, SOFFIT],
    ['W', 2.3, 14.3, 13.5, 16.7, -9, -2, 0xe4e3df], ['W', 2.2, 14.4, 16.7, 16.9, -9.1, -1.85, 0xe4e3df], ['W', 2.3, 4.2, 16.9, 17.45, -2.2, -2, 0xe4e3df], ['W', 12.6, 14.3, 16.9, 17.45, -2.2, -2, 0xe4e3df], ['W', 4.2, 12.6, 17.35, 17.47, -2.2, -2, 0xe4e3df],
    ['W', 2.42, 2.52, -0.2, 5.27, 0.18, 0.28, 0xcbb9a8], ['W', 13.7, 13.8, -0.2, 5.27, 0.18, 0.28, 0xcbb9a8], ['S', 1.48, 1.58, -0.2, 5.27, 0.18, 0.28, 0xcbb9a8], ['S', 9.42, 9.52, -0.2, 5.27, 0.18, 0.28, 0xcbb9a8],
  ],
  rounds: [7.08, 9.12].flatMap((u) => [['W', u, 1.22, 0.12, 6.45, 6.65, 0xb5ab9b], ['W', u, 1.22, 0.25, 6.65, 7.1, 0xb5ab9b], ['W', u, 1.22, 0.18, 7.1, 7.28, 0xb5ab9b]]),
  rails: [
    ['W', 14, 17.3, 9.5, 0.95, 1.05, 'bars', IRON], ['C', -0.48, 2.02, 9.5, 0.95, 1.05, 'bars', IRON], ['S', -0.48, 1.5, 9.5, 0.95, 1.05, 'bars', IRON], ['S', 9.85, 12.45, 9.5, 0.95, 1.05, 'bars', IRON],
    ['W', 4.2, 12.6, 16.9, 0.45, -2.1, 'bars', 0xe4e3df],
  ],
  boards: [
    ...main.windows, ...side.windows,
    ['W', 14.6, 15.8, 6.4, 8.6, 0.08, 'h12 casement'], ['W', 14.65, 15.75, 9.55, 12, 0.08, 'h12 casement'],
    ['S', 0.3, 1.25, 6.4, 8.6, 0.08, 'h12 casement'], ['S', 0.3, 1.25, 9.55, 12, 0.08, 'h12 casement'],
    ['S', 10.5, 11.7, 6.4, 8.6, 0.08, 'h12 casement'], ['S', 10.55, 11.65, 9.55, 12, 0.08, 'h12 casement'],
    ...[3.2, 5.2, 7.2, 9.2, 11.2, 13.1].map((c) => ['W', c - 0.55, c + 0.55, 14.9, 16, -1.95, 'h12 casement']), ...[1.5, 3.5, 5.5].map((c) => ['T', c - 0.5, c + 0.5, 14.9, 16, 0.05, 'h12 casement']),
    ...main.boards, ...side.boards, ...piers.map(([f, a, z]) => [f, a, z, 0, 4.25, 0.2, 'h12 pier']), ...shutters.map(([f, a, z]) => [f, a, z, 0, 4.25, 0.04, 'h12 shutter']), ['W', 13.8, 15.95, 0, 4.25, 0.04, 'h12 scrawl'],
    ['W', 0.6, 1.9, 4.45, 5.05, 0.06, 'h12 cream'], ['W', 14.2, 15.5, 4.45, 5.05, 0.06, 'h12 cream'], ['S', 0.25, 1.35, 4.45, 5.05, 0.06, 'h12 cream'], ['S', 9.9, 11.1, 4.45, 5.05, 0.06, 'h12 cream'],
    ['W', 7.4, 8.8, 0.12, 3.75, 0.05, 'h12 entrance'], ['W', 6.98, 9.22, 3.8, 4.3, 0.57, 'h12 lintel'], ['S', 9.75, 11.15, 0, 4.25, 0.05, 'h12 side door'], ['C', 0.1, 0.7, 5.75, 9.2, 0.05, 'h12 upright'],
  ],
  pictures: {
    'h12 casement': [90, 170, casement],
    'h12 pier': [90, 380, pier], 'h12 shutter': [140, 400, shutter(false)], 'h12 scrawl': [220, 400, shutter(true)], 'h12 ochre': [132, 78, panel('#c9a263', '#9a7440')], 'h12 cream': [132, 62, panel('#dcc6a6', '#c4a988')],
    'h12 parapet 5': [690, 60, parapet(5)], 'h12 parapet 3': [470, 60, parapet(3)], 'h12 lintel': [260, 58, lintel], 'h12 upright': [58, 330, upright], 'h12 entrance': [150, 380, entrance], 'h12 side door': [140, 400, sideDoor],
  },
  worn: { S: 0.25, W: 0.3 },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_14': { 15434: house } };
