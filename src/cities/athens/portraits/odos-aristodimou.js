// Αριστοδήμου in Κολωνάκι, from Σουηδίας up to Αριστίππου. Measured on Mapillary 679172153353014, 681877156399862, 799915064315631, 400904944881366, 672825870466154, 1013756949579867, 1241956313240061,
// 4938277676209831, 105087255517075, 308589407922185, 525435188970891, 724407521911120 and 519826866480334 (April 2022). See src/world/portrait.js for what the numbers are.
// The street climbs one metre in seven: `hill` gives the pavement along a front, so that doors and windows go up with it while the floors above stay level.
import { type } from '../../../world/letters.js';
import { BIG, CAFE, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [1052, -530];
const hill = (left, right, long) => (u, up = 0) => +(left + ((right - left) * u) / long + up).toFixed(2);
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const fill = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Tags that nobody can read. */
const tags = (g, w, h, seed, inks, thick) => { const r = dice(seed); (g.lineCap = 'round'), (g.lineJoin = 'round'); for (const ink of inks) { let x = w * (0.1 + 0.5 * r()), y = h * (0.35 + 0.4 * r()); (g.strokeStyle = ink), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 9; k++) (x += w * 0.05 * r()), g.quadraticCurveTo(x + w * 0.05 * (r() - 0.6), y + h * 0.4 * (r() - 0.5), x, y + h * 0.3 * (r() - 0.5)); g.stroke(); } };
const slats = (col, line, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += step) fill(g, line, 0, y, w, 2); };
const barred = (wall, glass, bar) => (g, w, h) => { ground(g, w, h, wall), shade(g, w * 0.06, h * 0.06, w * 0.88, h * 0.88, glass, '#1d1f20'); for (let k = 0; k <= 8; k++) fill(g, bar, w * (0.06 + 0.108 * k), h * 0.05, 3, h * 0.9); for (const y of [0.05, 0.5, 0.93]) fill(g, bar, w * 0.05, h * y, w * 0.9, 3); };

const STONE = 0xc6bdac, ROSE = 0xc6a592, IVORY = 0xd9cfb9, MOSS = 0x23704f;
const zebra = (g, w, h) => {
  ground(g, w, h, '#b9b0a1'), fill(g, '#e6e6e1', w * 0.02, h * 0.02, w * 0.33, h * 0.96), shade(g, w * 0.05, h * 0.06, w * 0.27, h * 0.86, '#9fb0a8', '#5f6d68');
  fill(g, '#dfe2da', w * 0.37, h * 0.02, w * 0.61, h * 0.96), shade(g, w * 0.4, h * 0.05, w * 0.55, h * 0.72, '#b9c4b4', '#94a192'); for (let y = 0.07; y < 0.77; y += 0.045) fill(g, 'rgba(70,85,75,.35)', w * 0.4, h * y, w * 0.55, 2);
  says(g, 'ZEBRA', w * 0.675, h * 0.32, w * 0.4, 'slab', h * 0.14, '#a5272b'), says(g, 'TATTOO', w * 0.675, h * 0.46, w * 0.36, 'slab', h * 0.085, '#a5272b'), fill(g, '#c9b45a', w * 0.4, h * 0.8, w * 0.55, h * 0.14);
};
const lattice = (g, w, h) => { ground(g, w, h, '#4c4a47'), (g.strokeStyle = '#d9d8d2'), (g.lineWidth = 2.5), g.beginPath(); for (let x = -h; x < w + h; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h); g.stroke(), fill(g, '#cfcabd', w * 0.47, 0, w * 0.07, h), fill(g, '#cfcabd', 0, 0, w, 5); };
const entry = (g, w, h) => {
  ground(g, w, h, '#7d817f'), shade(g, 0, 0, w, h, '#8f9290', '#626664'); for (const x of [0.2, 0.42, 0.8]) fill(g, 'rgba(50,54,54,.5)', w * x, 0, 2, h);
  fill(g, '#c9ccca', w * 0.47, h * 0.3, w * 0.24, h * 0.7), fill(g, '#8f9695', w * 0.49, h * 0.33, w * 0.2, h * 0.65), (g.fillStyle = '#2b3133'), g.beginPath(), g.ellipse(w * 0.59, h * 0.56, w * 0.035, h * 0.12, 0, 0, 7), g.fill();
  shade(g, w * 0.47, h * 0.06, w * 0.24, h * 0.2, '#4c5759', '#262c2e'), shade(g, w * 0.84, h * 0.08, w * 0.13, h * 0.8, '#434c4d', '#202526'), fill(g, '#c9b98f', w * 0.06, h * 0.42, w * 0.1, h * 0.07);
};
const gw = hill(1.68, -0.95, 19.67), gd = hill(0.91, 1.68, 17.08);
const shops = {
  name: 'aristodimou zebra', at: AT, seed: 22702, levels: 6, gf: 5.3, fh: 3.05, back: 0, first: 1, sun: true, paint: IVORY, slab: [0.24, 0xe2dccd], worn: 0.25,
  ring: [[8.9, 18.1, 1], [25.2, 13, 0], [31, 32.2, 1], [14.7, 36.9, 1]],
  frames: { D: { wall: 0 }, X: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[3, 'blind'], [10, 'flats'], [17.08, 'flats']], 2: [[1.2, 'blind'], [9, 'flats'], [16.96, 'flats']], 3: [[7.2, 'flats'], [14.3, 'flats'], [19.67, 'blind']] },
  flats: { rail: 'bars', iron: 0xd6d2c6, cloth: MOSS },
  plain: [['W', 0, 14.3, -1.95, 5.3, 0, STONE], ['W', 14.3, null, -1.95, 5.3, 0, ROSE], ['X', 0, 5.2, -1.95, 5.3, 0, ROSE], ['X', 5.2, null, -1.95, 5.3, 0, IVORY], ['D', 0, null, -1, 5.3, 0, 0xa98f70]],
  panes: [
    ['W', 16.3, 19.5, -0.45, 1.95, 0.04, BIG, CAFE, 2], ['W', 16.3, 19.5, 2.95, 4.8, 0.04, BIG, OFFICE, 2], ['X', 0.35, 4.7, -0.55, 1.9, 0.04, BIG, CAFE, 3], ['X', 0.35, 4.7, 2.95, 4.8, 0.04, BIG, OFFICE, 2],
    ...[0, 1, 2, 3, 4].map((k) => ['W', 15.9, 18.3, 5.3 + 3.05 * k, 8.33 + 3.05 * k, 0.04, WINDOW, 0, 1, 2]), ...[1, 4.2, 7.4].map((u) => ['D', u, u + 1.7, gd(u, 0.7), gd(u, 2.4), 0.04, WINDOW, 0, 1, 1]),
  ],
  boxes: [
    ['W', 16.2, 19.6, -1.9, -0.45, 0, 0.07, 0x1f6b47], ['X', 0.25, 4.8, -1.95, -0.55, 0, 0.07, 0x1f6b47], ['W', 0.9, 4.5, 3.95, 4.7, 0, 0.16, 0x17181a], ['W', 4.62, 7.3, 3.85, 5, 0, 0.26, 0xb9bcba], ['W', 7.5, 8.1, 3.4, 4.3, 0, 0.3, 0xd9a72a],
    ['W', 6.95, 8, -1, 5.05, 0, 0.12, 0xc4b9a6], ['W', 14, 14.45, -1.5, 5.05, 0, 0.12, 0xc4b9a6], ['W', 0, 0.45, -0.5, 5.05, 0, 0.12, 0xc4b9a6], ['W', 8, 14, -1.5, gw(11, 0.12), 0, 0.5, 0xc9c2b4],
    ['W', 0, 14.3, 20.3, 20.55, 0, 1, 0xe2dccd], ['W', 14.3, 19.67, 20.3, 20.55, 0, 0.35, 0xe2dccd],
  ],
  rounds: [['W', 9.5, 0.36, 0.2, -1.5, 5.06, 0xd6d0c4], ['W', 12.9, 0.36, 0.2, -1.5, 5.06, 0xd6d0c4]],
  cloths: [['W', 0.4, 7, 8.2, 1.6, 1.1, MOSS], ['W', 7.4, 14, 8.2, 1.6, 0.7, 0x2c7a58], ['W', 7.4, 14, 14.3, 1.4, 0.5, 0x2f7657], ['X', 0.3, 5, 2.75, 1.9, 0.6, 0xcdbd9c], ['D', 10.4, 16.6, 8.2, 1.6, 0.9, 0x27624c]],
  boards: [
    ['W', 0.95, 4.45, 3.98, 4.67, 0.18, 'sign', 0.35], ['W', 4.65, 7.27, 3.88, 4.97, 0.28, 'battery', 0.15], ['W', 7.52, 8.08, 3.43, 4.27, 0.32, 'film', 0.2], ['W', 0.55, 4.6, gw(2.6, 0.05), 3.9, 0.05, 'zebra', 0.1],
    ['W', 4.75, 6.85, gw(5.8, 0.1), 3.75, 0.05, 'lattice'], ['W', 8.05, 13.95, gw(11, 0.12), 4.95, 0.04, 'entry'], ['D', 10.8, 12.8, gd(12, 0.8), gd(12, 2.4), 0.05, 'grille'], ['D', 14.1, 16.1, gd(15, 0.8), gd(15, 2.4), 0.05, 'grille'],
  ],
  pictures: {
    sign: plate(360, 72, '#17181a', [['ZEBRA', 0.54, 'slab', 62, '#b3262c']]), zebra: [364, 256, zebra], lattice: [190, 258, lattice], entry: [300, 239, entry], grille: [150, 120, barred('#a98f70', '#5c5348', '#2c2a28')],
    battery: plate(290, 122, '#c2c6c4', [['BATTERY CENTER', 0.24, 'plain', 33, '#3b3f42'], ['KONTEOΣ', 0.56, 'plain', 38, '#a22a2a'], ['Records cassette audio video', 0.85, 'plain', 19, '#3b3f42']]),
    film: [60, 90, (g, w, h) => { ground(g, w, h, '#dba92c'), fill(g, '#b9322a', w * 0.2, h * 0.2, w * 0.6, h * 0.42), (g.fillStyle = '#e6bb3a'), g.beginPath(), g.moveTo(w * 0.32, h * 0.41), g.lineTo(w * 0.72, h * 0.25), g.lineTo(w * 0.72, h * 0.57), g.fill(); }],
  },
  glows: [['W', 2.8, 1.2, 2.4, 1.6, 1.8, 1.5], ['X', 2.4, 1.3, 2.8, 2.4, 1.8, 1.2]],
};

const CLAY = 0xb29474, DARK = 0x8d6e50, BASE = 0xd6cbb6, RUST = '#7c3f1f';
/** A window in its frame with the shutters folded back on both sides. */
const open = (wall) => (g, w, h) => { ground(g, w, h, wall), fill(g, '#e9e4d8', w * 0.24, 0, w * 0.52, h); for (const x of [0.28, 0.51]) shade(g, w * x, h * 0.04, w * 0.21, h * 0.92, '#6c7a7c', '#262b2c'), fill(g, 'rgba(235,232,222,.5)', w * x, h * 0.04, w * 0.1, h * 0.92); for (const x of [0.01, 0.78]) { fill(g, RUST, w * x, 0, w * 0.21, h); for (let y = 6; y < h - 4; y += 7) fill(g, '#522710', w * (x + 0.03), y, w * 0.15, 2.5); } };
const closed = (g, w, h) => { ground(g, w, h, RUST); for (let y = 6; y < h - 4; y += 8) for (let x = 6 + (y % 16 ? 0 : 5); x < w - 8; x += 11) fill(g, '#40200f', x, y, 6, 3); fill(g, '#5a2b13', w * 0.49, 0, 4, h), fill(g, '#5a2b13', 0, 0, w, 4); };
const tailor = (g, w, h) => { ground(g, w, h, '#2c2a28'), shade(g, w * 0.04, h * 0.06, w * 0.92, h * 0.88, '#39423f', '#15191a'); [['ΕΠΙΔΙΟΡΘΩΣΕΙΣ', '#c0392e'], ['ΑΝΔΡΙΚΩΝ', '#3f79b9'], ['ΓΥΝΑΙΚΕΙΩΝ', '#c0392e'], ['ΕΝΔΥΜΑΤΩΝ', '#3f79b9']].forEach(([t, c], k) => says(g, t, w * 0.6, h * (0.2 + 0.2 * k), w * 0.62, 'plain', h * 0.17, c)); };
const gt = hill(1.1, -0.34, 8.74), ge = hill(-0.34, -1.41, 16.84);
const tan = {
  name: 'aristodimou tan', at: AT, seed: 22706, levels: 4, gf: 3.2, fh: 3.3, back: 0, first: 9, paint: CLAY, slab: [0.2, DARK], worn: { W: 0.3, D: 0.3 },
  ring: [[16.2, -2.5, 2], [17.3, -0.3, 2], [20.2, -1.4, 0], [23.2, 7.4, 1], [7, 12, 1], [4.6, 3.6, 0]],
  frames: { D: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[16.84, 'blind']], 4: [[8.74, 'blind']] },
  plain: [['W', 0, null, -1.6, 3.2, 0, BASE], ['D', 0, null, -1.95, 3.2, 0, BASE]],
  panes: [...[6.5, 9.8].flatMap((y) => [['W', 4, 8.4, y + 0.02, y + 3.2, 0.04, WINDOW, 0, 1, 2], ['D', 0.3, 5.6, y + 0.02, y + 3.2, 0.04, WINDOW, 0, 2, 2]])],
  boxes: [
    ['W', 0, 8.74, 3.1, 3.3, 0, 0.12, 0xc9b799], ['D', 0, 16.84, 3.1, 3.3, 0, 0.12, 0xc9b799], ...[0.9, 1.6, 2.35].flatMap((y) => [['W', 0, 8.74, y, y + 0.03, 0, 0.02, 0x8b7a62], ['D', 0, 16.84, y, y + 0.03, 0, 0.02, 0x8b7a62]]),
    ...[6.5, 9.8].flatMap((y) => [['W', 3.4, 7.84, y - 0.16, y + 0.95, 0, 1.1, CLAY], ['D', 0.9, 6, y - 0.16, y + 0.95, 0, 1.1, CLAY]]), ['W', 3.4, 7.84, 13.02, 13.24, 0, 1.1, DARK], ['D', 0.9, 6, 13.02, 13.24, 0, 1.1, DARK],
    ['D', 11.3, 16.8, 6.4, 13.1, 0, 0.95, 0x9c7a5a], ['W', 1.8, 2.8, 2.5, 3.05, 0, 0.4, 0xcfcdc4],
  ],
  rounds: [...[6.5, 9.8].map((y) => ['D', 0.9, -0.9, 2, y - 0.16, y + 0.95, CLAY, -90, 0]), ['D', 0.9, -0.9, 2, 13.02, 13.24, DARK, -90, 0]],
  boards: [
    ['W', 5.5, 7.5, gt(6.5, 0.65), gt(6.5, 2), 0.05, 'tailor', 0.12], ['W', 1.2, 2.7, gt(2, 0.4), gt(2, 1.15), 0.05, 'cellar'], ['W', 1.1, 2.5, 4, 5.9, 0.05, 'closed'], ['W', 5, 7.6, 4, 5.9, 0.05, 'open'], ...[6.5, 9.8].map((y) => ['W', 0.6, 2.8, y + 0.9, y + 2.5, 0.05, 'open']),
    ['D', 1.4, 3.9, 4, 5.9, 0.05, 'open'], ['D', 4.9, 6.5, 4, 5.9, 0.05, 'closed'], ['D', 7.6, 9.8, 4.1, 5.7, 0.05, 'open'], ['D', 12.4, 14.8, 4, 5.8, 0.05, 'open'], ...[6.5, 9.8].flatMap((y) => [['D', 7.4, 9.8, y + 0.8, y + 2.4, 0.05, 'open'], ['D', 12.6, 15.2, y + 0.8, y + 2.5, 0.99, 'open']]),
    ['D', 1.5, 3.9, ge(2.7, 0.05), 2.3, 0.05, 'garage'], ['D', 4.8, 6, ge(5.4, 0.1), 2, 0.05, 'garage'], ['D', 7.8, 10, ge(9, 0.05), 2.2, 0.05, 'gate'], ['D', 11.8, 13.2, ge(12.5, 1), 1.6, 0.05, 'cellar'],
  ],
  pictures: { tailor: [220, 148, tailor], cellar: [150, 75, barred('#cbbea6', '#4a4640', '#3a3631')], closed: [140, 190, closed], open: [230, 180, open('#b29474')], garage: [160, 180, slats('#2b231d', '#1c1612')], gate: [130, 182, barred('#3a332d', '#2a2826', '#17181a')] },
  street: [['orange', 'D', 5.4, 1.7, 0.9], ['orange', 'D', 10.8, 1.7, 1]],
};

const gg = hill(1.42, -0.15, 9.53);
const garages = {
  name: 'aristodimou garages', at: AT, seed: 22711, levels: 6, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xd8cbb4, slab: [0.24, 0xe4ddce], worn: 0.2,
  ring: [[15.3, -10, 2], [16.8, -10.8, 0], [18.8, -5.5, 2], [15.7, -4.6, 2], [16.2, -2.5, 0], [4.6, 3.6, 1], [2.1, -5.6, 0]],
  frames: { W: { wall: 5 } }, storeys: { 5: [[0.5, 'blind'], [9.53, 'flats']] }, flats: { rail: 'wall', iron: 0xc3c3d6, cloth: false },
  plain: [['W', 0, null, -1.6, 4.9, 0, 0xbfae92]],
  panes: [],
  boxes: [['W', 3.3, 9.3, 1.95, 2.1, 0, 0.75, 0xcfc4ae], ['W', 2.75, 3, 0, 4.6, 0, 0.08, 0x8c4a34]],
  rails: [['W', 3.3, 9.3, 2.1, 0.9, 0.72, 'glass', 0x9b9a8e]],
  boards: [['W', 0.8, 2.75, gg(1.8, 0.05), 3.7, 0.05, 'door'], ['W', 3.7, 5.8, 2.1, 4.3, 0.05, 'french', 0.05], ['W', 6.6, 8.8, 2.1, 4.3, 0.05, 'french', 0.05], ['W', 3.7, 5.9, gg(4.8, 0), 1.85, 0.05, 'garage'], ['W', 6.4, 9, gg(7.7, 0), 1.85, 0.05, 'garage']],
  pictures: {
    door: [200, 260, (g, w, h) => { ground(g, w, h, '#a99b84'), shade(g, w * 0.05, h * 0.04, w * 0.72, h * 0.94, '#5a5148', '#1f1d1b'); for (const x of [0.05, 0.38, 0.73]) fill(g, '#d8d6cf', w * x, h * 0.04, 6, h * 0.94); fill(g, '#d8d6cf', w * 0.05, h * 0.26, w * 0.71, 6), shade(g, w * 0.8, h * 0.02, w * 0.2, h * 0.96, '#66301f', '#472016'); }],
    french: [210, 220, (g, w, h) => { ground(g, w, h, '#e6e3da'); for (const x of [0.05, 0.52]) shade(g, w * x, h * 0.04, w * 0.43, h * 0.94, '#8f866f', '#3f3a31'), fill(g, 'rgba(222,212,184,.4)', w * (x + 0.05), h * 0.04, w * 0.16, h * 0.94); }],
    garage: [200, 150, slats('#3c1f19', '#281411', 9)],
  },
  street: [['bollard', 'W', 1.5, 2.2], ['bollard', 'W', 5, 2.2]],
};

const CREAM = 0xdccfad, GREY = 0x9c968a;
const manon = (g, w, h) => {
  ground(g, w, h, '#8d8f88'), shade(g, w * 0.03, h * 0.02, w * 0.94, h * 0.95, '#a9bdb2', '#5f736b'), shade(g, w * 0.05, h * 0.5, w * 0.4, h * 0.42, '#55665f', '#36433e'), fill(g, '#d9dfda', w * 0.42, h * 0.3, 5, h * 0.66), fill(g, '#2f8a5c', w * 0.1, h * 0.47, w * 0.14, h * 0.13), fill(g, '#b9322f', w * 0.35, h * 0.44, w * 0.04, h * 0.12);
  fill(g, '#e9ebe6', w * 0.03, h * 0.61, w * 0.94, h * 0.035), fill(g, '#dfe4df', w * 0.6, h * 0.7, w * 0.25, h * 0.22);
  g.save(), g.translate(w * 0.5, h * 0.19), g.rotate(-0.07), (g.lineJoin = 'round'); for (const [col, line] of [['#f4efec', 11], [null, 0]]) { (g.font = type('brush', h * 0.2)), (g.textAlign = 'center'), (g.textBaseline = 'middle'); if (line) (g.strokeStyle = col), (g.lineWidth = line), g.strokeText('MANON', 0, 0, w * 0.86); (g.fillStyle = '#b3173f'), g.fillText('MANON', 0, 0, w * 0.86); }
  (g.fillStyle = '#b3173f'), g.beginPath(), g.moveTo(w * 0.1, -h * 0.095), g.lineTo(w * 0.08, -h * 0.16), g.lineTo(w * 0.125, -h * 0.125), g.lineTo(w * 0.15, -h * 0.175), g.lineTo(w * 0.175, -h * 0.125), g.lineTo(w * 0.22, -h * 0.16), g.lineTo(w * 0.2, -h * 0.095), g.fill(), g.restore();
};
const gm = hill(2.64, -0.39, 15.94), gk = hill(1.21, 2.64, 15.22);
const shopMid = {
  name: 'aristodimou manon', at: AT, seed: 22705, levels: 5, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xd6cbb2], worn: { W: 0.2, K: 0.35 },
  ring: [[11, -25.8, 0], [17.8, -15.4, 2], [13.6, -13.8, 2], [15.3, -10, 0], [2.1, -5.6, 1], [-3.3, -20.6, 1]],
  frames: { W: { wall: 4 }, K: { wall: 5 } },
  storeys: { 4: [[8.6, 'flats', { cloth: false }], [15.4, 'flats'], [15.94, 'blind']], 5: [[3.4, 'blind'], [8.4, 'blind'], [15.22, 'flats', { cloth: false }]] },
  flats: { rail: 'wall', iron: 0xcfc3a6, cloth: 0x27344a },
  plain: [['W', 0, null, -1.8, 4.9, 0, CREAM], ['K', 0, null, 0, 4.9, 0, CREAM]],
  panes: [...[0, 1, 2].flatMap((k) => [0.9, 4.8].map((u) => ['K', u, u + 2.3, 4.9 + 3.05 * k, 7.9 + 3.05 * k, 0.04, WINDOW, 0, 1, 1])), ['K', 7.2, 9.2, 2.5, 4.8, 0.04, WINDOW, 0, 1, 1]],
  boxes: [...[[3.35, 3.6], [6.1, 6.35], [8.95, 9.25], [12.15, 12.5], [15.1, 15.35]].map(([a, z]) => ['W', a, z, gm(z, -0.6), 4.3, 0, 0.1, GREY]), ['W', 3.35, 9.25, 4.2, 4.45, 0, 0.3, 0xe0d8c4], ['W', 15.5, 15.62, -0.6, 14, 0, 0.12, 0xa99c7d], ['W', 11.45, 12.35, 3.45, 3.95, 0.1, 0.4, 0x2c2a2a]],
  boards: [
    ['W', 1.3, 2.5, 3.1, 4.05, 0.05, 'grille'], ['W', 3.62, 6.08, gm(4.85, 0), 4.15, 0.05, 'shut'], ['W', 6.37, 8.93, gm(7.65, 0), 4.15, 0.05, 'vacant'], ['W', 9.27, 12.13, gm(10.7, 0), 4.1, 0.05, 'door'], ['W', 12.52, 15.08, gm(13.8, 0), 4.15, 0.05, 'manon', 0.25], ['W', 11.47, 12.33, 3.48, 3.92, 0.42, 'small', 0.35],
    ['K', 2.6, 3.9, gk(3.2, 0.7), gk(3.2, 1.9), 0.05, 'grille'], ['K', 11.2, 12.6, gk(12, 0.5), gk(12, 1.6), 0.05, 'grille'],
  ],
  pictures: {
    manon: [260, 416, manon], small: plate(130, 66, '#e8dfe0', [['MANON', 0.54, 'comic', 34, '#a8173c']]), grille: [130, 105, barred('#dccfad', '#55503f', '#cfc9b6')],
    shut: [190, 182, (g, w, h) => { slats('#a7a9a5', '#8f918d', 12)(g, w, h), tags(g, w, h, 11, ['#b3292f', '#5f86ad', '#b3292f'], 4); }],
    vacant: [180, 194, (g, w, h) => { ground(g, w, h, '#d9d6cc'), shade(g, w * 0.03, h * 0.05, w * 0.94, h * 0.92, '#7f9185', '#3b4740'), fill(g, '#dfe0da', w * 0.06, h * 0.78, w * 0.6, h * 0.19), fill(g, '#c9cfca', w * 0.7, h * 0.05, 5, h * 0.92), fill(g, 'rgba(225,235,228,.18)', w * 0.2, h * 0.05, w * 0.2, h * 0.72); }],
    door: [200, 236, (g, w, h) => { ground(g, w, h, '#c4b497'), shade(g, 0, 0, w * 0.17, h, '#b3a285', '#94856b'), shade(g, w * 0.86, 0, w * 0.14, h, '#d9ccb2', '#b9aa8c'), fill(g, '#5e2c15', w * 0.17, h * 0.13, w * 0.69, h * 0.8), fill(g, '#733a1d', w * 0.2, h * 0.28, w * 0.33, h * 0.64), shade(g, w * 0.56, h * 0.28, w * 0.27, h * 0.36, '#3f4a4b', '#1b2021'), shade(g, w * 0.56, h * 0.67, w * 0.27, h * 0.24, '#3f4a4b', '#1b2021'), shade(g, w * 0.2, h * 0.16, w * 0.63, h * 0.09, '#3f4a4b', '#23292a'), fill(g, '#d3c7ae', 0, h * 0.93, w, h * 0.07), (g.fillStyle = '#d8b25a'), g.beginPath(), g.arc(w * 0.5, h * 0.6, 5, 0, 7), g.fill(); }],
  },
  street: [['bollard', 'W', 5, 2.2], ['bollard', 'W', 9, 2.2], ['bollard', 'W', 13, 2.2], ['orange', 'K', 5, 1.6, 0.9], ['orange', 'K', 10.5, 1.6, 0.8]],
  glows: [['W', 13.8, 1.2, 2.4, 2, 1.9, 1.7]],
};

const art = (g, w, h) => {
  ground(g, w, h, '#6b5540'); for (const [x, y, a, b] of [[0.015, 0.02, 0.475, 0.28], [0.51, 0.02, 0.475, 0.28], [0.015, 0.32, 0.475, 0.665], [0.51, 0.32, 0.475, 0.665]]) shade(g, w * x, h * y, w * a, h * b, '#55565a', '#3c3d41');
  ['the', 'art', 'shop'].forEach((t, k) => says(g, t, w * (0.67 + 0.045 * k), h * (0.43 + 0.115 * k), w * 0.4, 'didot', h * 0.145, '#e3e1da', 400)); fill(g, '#d6c22e', w * 0.55, h * 0.53, w * 0.05, 5), fill(g, '#d6c22e', w * 0.57, h * 0.8, w * 0.3, 3);
};
const WHITE = 0xcdc7ba, ga = hill(-2.26, -0.28, 11.07);
const artshop = {
  name: 'aristodimou art', at: AT, seed: 23492, levels: 5, gf: 3.6, fh: 3.15, back: 0, first: 1, sun: true, paint: 0xd5d0c4, slab: [0.24, 0xe3dfd5], worn: { E: 0.35, S: 0.3 },
  ring: [[-20.4, 20.6, 0], [-23.6, 9.3, 2], [-15.2, 7.6, 0], [-3.7, 4.2, 1], [-0.5, 14.8, 1]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[9.4, 'flats'], [11.07, 'blind']], 4: [[1, 'blind'], [10.8, 'flats'], [20.73, 'flats']] },
  flats: { rail: 'wall', iron: 0xd9d5ca, cloth: 0x54707a },
  plain: [['E', 0, null, -1.95, 3.6, 0, 0xbfb298], ['S', 0, null, -1.95, 3.6, 0, WHITE]],
  panes: [],
  boxes: [['E', 9.5, 11, -1.2, 3.3, 0, 0.1, WHITE]],
  boards: [['E', 1.5, 7.1, ga(4, 0.35), 2.95, 0.05, 'art', 0.12], ['E', 7.6, 9.1, ga(8.4, 0.1), 1.6, 0.05, 'metal']],
  pictures: { art: [420, 308, art], metal: [130, 190, (g, w, h) => { ground(g, w, h, '#8f9698'), shade(g, 5, 5, w - 10, h - 5, '#a4abad', '#878e90'), fill(g, '#5d6466', w * 0.49, 5, 3, h), fill(g, '#3a3f41', w * 0.4, h * 0.45, 5, 22); }] },
};

const LOAM = 0xb8a58a, gl = hill(3.23, -0.6, 18.15), gn = hill(-0.6, -2.28, 13.73);
const low = {
  name: 'aristodimou low', at: AT, seed: 22708, levels: 3, gf: 5.5, fh: 3.1, back: 0, first: 1, sun: true, paint: LOAM, slab: [0.2, 0xb9a27e], worn: 0.5,
  ring: [[1.1, -49.3, 2], [10.2, -35, 2], [8.7, -32.3, 1], [-4.4, -28.2, 1], [-9.9, -45.5, 0]],
  frames: { K: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[13.73, 'blind']], 3: [[5.4, 'blind'], [15, 'flats'], [18.15, 'blind']] },
  flats: { rail: 'ornate', iron: 0xbdb9ae, cloth: false },
  plain: [['W', 0, null, -1.95, 5.5, 0, 0xb19d80], ['K', 0, null, -1.95, 5.5, 0, 0xb19d80]],
  panes: [...[0, 1].flatMap((k) => [['W', 2.4, 4.6, 5.5 + 3.1 * k, 8.55 + 3.1 * k, 0.04, WINDOW, 0, 1, 1], ['W', 15.5, 17.6, 5.5 + 3.1 * k, 8.55 + 3.1 * k, 0.04, WINDOW, 0, 1, 1], ...[1.5, 5.6, 9.8].map((u) => ['K', u, u + 2.3, 5.5 + 3.1 * k, 8.55 + 3.1 * k, 0.04, WINDOW, 0, 1, 1])])],
  boxes: [['W', 5.3, 5.42, 1, 11.6, 0, 0.12, 0x8f8770], ['W', 0, 18.15, 11.55, 11.75, 0, 0.3, 0xb9a27e], ['K', 0, 13.73, 11.55, 11.75, 0, 0.3, 0xb9a27e]],
  cloths: [['W', 5.8, 14.6, 8.45, 1.5, 0.6, 0x149062], ['W', 5.6, 14.8, 11.5, 1.8, 0.35, 0x1b5b45]],
  boards: [
    ['W', 0.7, 1.7, 3.75, 5, 0.05, 'grille'], ['W', 3, 4.5, 3.6, 5, 0.05, 'grille'], ['W', 6.6, 8.2, 3.5, 4.9, 0.05, 'half'], ['W', 9.5, 10.4, 3.5, 4.9, 0.05, 'half'], ['W', 11.8, 13.4, 3.5, 4.9, 0.05, 'half'], ['W', 15.6, 16.9, 3.5, 4.9, 0.05, 'half'],
    ['W', 12.2, 13.6, gl(12.9, 0), gl(12.9, 1.7), 0.05, 'hatch'], ['W', 15.9, 17.2, gl(16.5, 0.45), gl(16.5, 1.8), 0.05, 'grille'], ['W', 13.75, 15.7, 1.6, 2.8, 0.04, 'tag'], ['K', 2.2, 3.8, 3.4, 4.9, 0.05, 'half'], ['K', 6.4, 8, 3.4, 4.9, 0.05, 'half'], ['K', 2.2, 3.6, gn(3, 0.6), gn(3, 1.9), 0.05, 'grille'],
  ],
  pictures: {
    grille: [130, 130, barred('#b19d80', '#4a3d30', '#2d2520')], hatch: [120, 150, (g, w, h) => { ground(g, w, h, '#cfc6b2'), (g.strokeStyle = '#a99f8a'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10); }],
    half: [140, 130, (g, w, h) => { ground(g, w, h, '#e4ddcc'), shade(g, w * 0.07, h * 0.07, w * 0.86, h * 0.86, '#3c4344', '#191d1e'), fill(g, '#784222', w * 0.07, h * 0.07, w * 0.86, h * 0.5); for (let y = 0.1; y < 0.56; y += 0.065) fill(g, '#57301a', w * 0.07, h * y, w * 0.86, 2); fill(g, '#e4ddcc', w * 0.48, h * 0.57, 6, h * 0.36); }],
    tag: [190, 118, (g, w, h) => { ground(g, w, h, '#a8947a'), tags(g, w, h, 5, ['#2f2b27', '#2f2b27', '#9c4a6a'], 4); }],
  },
  street: [['bollard', 'W', 4, 2.4], ['bollard', 'W', 8, 2.4], ['bollard', 'W', 12, 2.4]],
};

const SHELL = 0xeadcd0, PURE = 0xefece5, gu = hill(1.89, -0.63, 13);
const white = {
  name: 'aristodimou white', at: AT, seed: 22701, levels: 5, gf: 4.6, fh: 3.05, back: 0, first: 9, paint: SHELL, slab: [0.24, PURE], worn: 0.1,
  ring: [[-6, -60.6, 2], [1.1, -49.3, 0], [-9.9, -45.5, 1], [-14.1, -57.8, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[13, 'blind']], 3: [[8.57, 'blind']] },
  plain: [['W', 0, null, -1.9, 4.6, 0, 0xcfb19f], ['N', 0, null, -0.6, 4.6, 0, 0xcfb19f]],
  panes: [['W', 4, 8.8, 7.7, 10.4, 0.04, WINDOW, 0, 2, 2], ...[10.7, 13.75].flatMap((y) => [['W', 0.8, 8.8, y + 0.05, y + 2.7, 0.04, WINDOW, 0, 3, 2], ['N', 1, 7.8, y + 0.05, y + 2.7, 0.04, WINDOW, 0, 2, 2]])],
  boxes: [
    ['W', -0.2, 13, 4.25, 4.75, 0, 1.6, PURE], ['N', 0, 8.57, 4.25, 4.75, 0, 0.6, PURE], ['W', 3.6, 9, 7.45, 8.6, 0, 1.4, PURE], ['W', 0, 9.6, 10.5, 11.65, 0, 1.8, PURE], ['N', 0.4, 8.57, 10.5, 11.65, 0, 1.2, PURE], ['W', 0, 11, 13.55, 14.7, 0, 1.5, PURE], ['N', 0.4, 8.57, 13.55, 14.7, 0, 1.2, PURE], ['W', 0, 11, 16.75, 17.05, 0, 1.5, PURE], ['N', 0, 8.57, 16.75, 17.05, 0, 1.2, PURE],
    ['W', 7.8, 9.3, -1.5, 4.25, 0, 0.35, 0xd9d1c2], ['W', 0, 0.5, 0.5, 4.25, 0, 0.35, PURE], ['W', 12.6, 13, -1.8, 4.25, 0, 0.3, SHELL],
  ],
  rounds: [['W', 4.7, 0.9, 0.2, 0, 4.26, 0xb9b3a8]],
  rails: [['W', 0.1, 10.9, 17.05, 0.9, 1.4, 'bars', 0xe4e0d7]],
  boards: [['W', 0.55, 4.3, gu(2.4, 0.05), 4.2, 0.05, 'under'], ['W', 5.5, 7.7, gu(6.6, 0.1), 4, 0.05, 'door', 0.05], ['W', 9.6, 12.4, gu(11, 0), 2.6, 0.05, 'garage'], ...[1.2, 4.6, 6.4, 10.6].map((u) => ['W', u, u + 0.6, 5.8, 7, 0.05, 'slit']), ...[8.8, 11.8, 14.9].map((y) => ['W', 11.6, 12.2, y, y + 1.2, 0.05, 'slit'])],
  pictures: {
    under: [210, 161, (g, w, h) => { shade(g, 0, 0, w, h, '#8f7466', '#a88b79'), shade(g, w * 0.12, h * 0.2, w * 0.4, h * 0.45, '#8fa06d', '#56683f'), fill(g, '#cfc6ba', w * 0.12, h * 0.6, w * 0.4, h * 0.05), fill(g, '#79614f', w * 0.6, 0, 4, h); }],
    door: [160, 232, (g, w, h) => { ground(g, w, h, '#54585a'), shade(g, w * 0.04, h * 0.03, w * 0.56, h * 0.95, '#6e777a', '#2c3234'); for (let y = 0.12; y < 1; y += 0.11) fill(g, '#3b4042', w * 0.04, h * y, w * 0.56, 3); fill(g, '#8b8f90', w * 0.64, h * 0.03, w * 0.33, h * 0.95), fill(g, '#2f3436', w * 0.68, h * 0.5, 5, 50); }],
    garage: [150, 156, slats('#3a3c3e', '#27292b', 12)], slit: [60, 110, (g, w, h) => { ground(g, w, h, '#eee9df'), shade(g, 6, 6, w - 12, h - 12, '#647176', '#262c2f'); }],
  },
};

const NIGHT = 0x3f4241, BAND = 0xcfcbc1, gs = hill(-1.83, 1.01, 25.05);
const decks = [5, 8.05, 11.1, 14.15];
const marble = {
  name: 'aristodimou marble', at: AT, seed: 22368, levels: 5, gf: 5, fh: 3.05, back: 0, first: 9, paint: 0x4e5150, slab: [0.3, BAND], worn: { E: 0.3, S: 0.2 },
  ring: [[0.7, 82.2, 2], [5.5, 80.7, 2], [2.7, 72.1, 0], [14.4, 68.3, 1], [22.2, 92.1, 1], [5.6, 97.4, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[25.05, 'blind']], 4: [[17.43, 'blind']] },
  plain: [['E', 0, null, -1.95, 5, 0, NIGHT], ['S', 0, null, -1.95, 5, 0, 0x4a4c4a]],
  panes: [
    ['E', 3.2, 12, 3.3, 4.65, 0.04, BIG, OFFICE, 4], ['E', 13.2, 24.4, 3.3, 4.65, 0.04, BIG, OFFICE, 5], ['S', 0.5, 15.8, 3.3, 4.65, 0.04, BIG, OFFICE, 6], ['S', 0.5, 15.8, -1.3, 1.9, 0.04, BIG, OFFICE, 6],
    ...decks.flatMap((y) => [['E', 2.5, 12, y, y + 2.7, 0.04, WINDOW, 0, 3, 2], ['E', 14, 23.5, y, y + 2.7, 0.04, WINDOW, 0, 3, 2], ['S', 1, 14.5, y, y + 2.7, 0.04, WINDOW, 0, 4, 2]]),
  ],
  boxes: [
    ['E', 2.4, 24.8, 2.2, 3.25, 0, 0.25, BAND], ['S', 0, 16.2, 2.05, 3.2, 0, 0.6, BAND], ['E', 0, 0.9, -1.95, 4.7, 0, 0.3, 0x4b4e4c], ['S', 16.3, 17.43, -1.95, 4.7, 0, 0.3, 0x4b4e4c], ...[8, 12.3, 18.4, 24.4].map((u) => ['E', u, u + 0.6, -1.95, 4.7, 0, 0.3, 0x555755]),
    ...decks.flatMap((y) => [['E', -1.5, 25, y - 0.3, y + 0.4, 0, 1.5, BAND], ['S', 0, 17.43, y - 0.29, y + 0.39, 0, 1.5, BAND]]),
    ['E', -0.9, 24.8, 17.75, 17.9, 0.75, 0.9, 0x4a3a30], ['S', 0, 17.4, 17.76, 17.89, 0.75, 0.9, 0x4a3a30], ...[0, 4, 8, 12, 16, 20, 24].map((u) => ['E', u, u + 0.12, 17.6, 17.74, -1.5, 1.2, 0x4a3a30]), ...[1, 5, 9, 13].map((u) => ['S', u, u + 0.12, 17.6, 17.74, -1.5, 1.2, 0x4a3a30]),
  ],
  rails: decks.flatMap((y) => [['E', -1.46, 25, y + 0.4, 0.6, 1.46, 'glass', 0x4a5665], ['S', 0, 18.89, y + 0.4, 0.6, 1.46, 'glass', 0x4a5665]]),
  boards: [['E', 3, 5.6, gs(4.2, 0.5), 2, 0.05, 'pane'], ['E', 13.1, 17.8, gs(15.5, 0), 2.15, 0.05, 'pane'], ['E', 19.2, 24, gs(21.6, 0.1), 2.15, 0.05, 'pane']],
  pictures: { pane: [200, 120, (g, w, h) => { ground(g, w, h, '#1d1f20'), shade(g, 5, 5, w * 0.48, h - 10, '#3a4142', '#17191a'), shade(g, w * 0.52, 5, w * 0.46, h - 10, '#313738', '#141617'); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_24': { 22702: shops, 22706: tan, 22711: garages, 22705: shopMid, 23492: artshop, 22708: low, 22701: white }, '22_25': { 22368: marble } };
