// Τσιμισκή from Νικηφόρου Φωκά to Εθνικής Αμύνης, south side, measured on panoramas of 2026 (mapillary 26129978963348548, 966522959604007, 965384709195088 of Tuesday 5 May, 1507966614055124, 2041776490549755 of Saturday 23 May, 1024238587031387, 1291613119565459 of a Sunday in August).
import { BIG, CAFE, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [776, 460], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the flats with peach balconies and pale blue shutters, over the florist
const SAND = 0xe8d6c1, PEACH = 0xe3b983, SKY = '#8dbcdc', G1 = 4.7, F1 = 3.3, oak = entrance('S', 5.2, 6.9, 2.9, { wood: 0x5b3423, glass: 0.45, light: 0.4, jamb: 0xe0c49e });
/** The balconies that go round the corner. */
const turn = up(5, (k) => [G1 + F1 * k]);
const florist = {
  name: 'tsimiski-foka-amynis-s florist', at: AT, seed: 20421, levels: 7, gf: G1, fh: F1, back: 0, first: 1, paint: SAND, slab: [0.55, PEACH], flats: { rail: 'bars', iron: 0x9cc0d8, cloth: false },
  ring: [[-8.5, 19.1, 0], [2.7, 1.5, 1], [14.5, 10.7, 1], [3.2, 26.4, 0]], frames: { S: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[4.5, 'blind'], [7.3, 'flats', { tint: SAND }], [8.1, 'blind'], [13.8, 'flats', { tint: PEACH }], [14.96, 'blind']], 2: [[3, 'blind'], [6.5, 'flats', { tint: SAND }], [10.4, 'blind'], [13, 'flats', { tint: SAND }], [19.34, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, SAND], ['E', 0, null, -0.8, G1, 0, SAND]],
  panes: [
    ...oak.panes, ...turn.flatMap((y, k) => [['S', 0.9, 2.3, y, y + 2.45, 0.05, BIG, OFFICE, 2, k + 1], ['E', 16.7, 18.2, y, y + 2.45, 0.05, BIG, OFFICE, 2, k + 1]]), ['S', 0.7, 3.1, 0.1, 3.2, 0.05, BIG, SMALL, 2], ['E', 17, 18.7, 0.7, 2.7, 0.05, BIG, SMALL, 1], ['E', 14.2, 15.9, 0.1, 2.7, 0.05, BIG, SMALL, 1], ['S', 8.7, 10.4, 1.7, 3.6, 0.05, BIG, OFFICE, 1], ['S', 12, 13.6, 1.7, 3.6, 0.05, BIG, OFFICE, 2], ['E', 4, 6, 1.4, 2.9, 0.05, BIG, OFFICE, 2], ['E', 8.6, 10.6, 1.4, 2.9, 0.05, BIG, OFFICE, 2],
    ...up(6, (k) => [[1, 2.2], [7.6, 9.2]].map(([a, z]) => ['E', a, z, G1 + F1 * k + 0.9, G1 + F1 * k + 2.45, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [...oak.boxes, ...turn.flatMap((y) => [['S', 0, 3.4, y - 0.25, y + 0.45, 0, 1.3, PEACH], ['E', 15.6, 19.34, y - 0.25, y + 0.45, 0, 1.3, PEACH]]), ['S', 4.4, 7.7, 3.7, 3.95, 0, 0.7, 0xc9a97e], ['S', 4.4, 4.8, -0.8, 3.7, 0, 0.15, 0xdcbf97], ['S', 7.3, 7.7, -0.8, 3.7, 0, 0.15, 0xdcbf97], ['S', 7.4, 13.9, G1 + 5 * F1 - 0.5, G1 + 5 * F1 + 0.95, 0, 1.38, 0xeadfcf], ['S', 8, 14.9, -0.8, 0.1, 0, 0.1, 0xcdbda8]],
  rounds: turn.map((y) => ['S', 0, 0, 1.3, y - 0.25, y + 0.45, PEACH, -90, 0, undefined, 4]),
  rails: turn.flatMap((y) => [['S', 0, 3.4, y + 0.45, 0.45, 1.25, 'bars', 0x9cc0d8], ['E', 15.6, 19.34, y + 0.45, 0.45, 1.25, 'bars', 0x9cc0d8]]),
  sweeps: [{ path: [['E', 0], ['E'], ['S']], profile: [[0, G1 + 6 * F1 - 0.05], [1.2, G1 + 6 * F1 - 0.05], [1.2, G1 + 6 * F1 + 0.2], [0, G1 + 6 * F1 + 0.2]], col: 0x7a5748 }],
  cloths: [['E', 16.8, 18.9, 3.4, 1.1, 0.7, 0xeeeae0], ['E', 14, 16.1, 3.4, 1.1, 0.7, 0xeeeae0]],
  boards: [
    ['E', 16.6, 19, 3.5, 4.1, 0.06, 'name'], ['S', 8.55, 10.55, 1.6, 3.7, 0.08, 'salon', 0.3], ['S', 8, 14.8, 0, 1.6, 0.12, 'tag'], ['S', 4.85, 5.18, 1.2, 2.6, 0.06, 'plates'], ['S', 6.95, 7.28, 1.2, 2.6, 0.06, 'plates'],
    ...up(5, (k) => [[0.55, 1], [2.2, 2.65], [7.15, 7.6], [9.2, 9.65]].map(([a, z]) => ['E', a, z, G1 + F1 * k + 0.88, G1 + F1 * k + 2.47, 0.09, 'leaf'])),
  ],
  pictures: {
    name: [240, 60, (g, w, h) => { ground(g, w, h, '#e8d6c1'), says(g, 'Πανταζή', w / 2, h / 2, w * 0.86, 'brush', 48, '#6b5536'); }],
    salon: [160, 168, (g, w, h) => { ground(g, w, h, '#2b262b'), (g.fillStyle = '#e0508c'); for (const [x, y] of [[66, 40], [94, 40], [66, 62], [94, 62]]) g.beginPath(), g.arc(x, y, 14, 0, 7), g.fill(); (g.fillStyle = '#e6e0e2'); for (const y of [88, 100, 112]) g.fillRect(40, y, 80, 4); (g.fillStyle = '#a53268'), g.fillRect(0, 130, w, 38); }],
    tag: [480, 114, (g, w, h) => { ground(g, w, h, '#dccbb6'), (g.lineJoin = 'round'); for (const [x, y, r] of [[40, 58, 26], [84, 64, 24], [126, 56, 25], [168, 62, 24], [212, 56, 26], [254, 64, 22]]) (g.fillStyle = '#4e2234'), g.beginPath(), g.ellipse(x, y, r + 6, r + 13, 0.2, 0, 7), g.fill(), (g.fillStyle = '#d0648c'), g.beginPath(), g.ellipse(x, y, r, r + 6, 0.2, 0, 7), g.fill(), (g.fillStyle = '#4e2234'), g.fillRect(x - 5, y - 8, 9, 15); (g.strokeStyle = '#3d3638'), (g.lineWidth = 4), g.beginPath(), g.moveTo(290, 80); for (let k = 1; k < 9; k++) g.quadraticCurveTo(284 + k * 11, k % 2 ? 24 : 98, 290 + k * 11, 40 + ((k * 23) % 40)); g.stroke(), (g.strokeStyle = '#c25a5e'), g.beginPath(), g.moveTo(400, 90); for (let k = 1; k < 7; k++) g.quadraticCurveTo(394 + k * 11, k % 2 ? 12 : 104, 400 + k * 11, 34 + ((k * 31) % 50)); g.stroke(); }],
    plates: [30, 110, (g, w, h) => { ground(g, w, h, '#dcbf97'), (g.fillStyle = '#eceae4'); for (const y of [4, 34, 66]) g.fillRect(3, y, 24, 24); }], leaf: [20, 60, (g, w, h) => { ground(g, w, h, SKY), (g.fillStyle = '#6f9fc2'); for (let y = 5; y < h; y += 7) g.fillRect(3, y, 14, 3); }],
  },
  hedges: [['S', 0.3, 1.4, 0.8, 0.75], ['S', 2.8, 4, 0.8, 0.6], ['E', 17.6, 19, 0.7, 0.7]],
  glows: [['S', 1.9, 1.5, 3, 2.2, 1.9, 1.7], ['E', 17.8, 1.5, 2.6, 2.2, 1.9, 1.5]],
};

// ---- the grey flats over 4all and Medusa
const GREY = 0xc2beb6, CHALK = 0xe9e8e3, G2 = 4.6, F2 = 3.15, lobby = entrance('S', 10.9, 13, 2.9, { wood: 0x2c2d2f, glass: 0.06, light: 0.5, jamb: 0x9b978e });
const medusa = {
  name: 'tsimiski-foka-amynis-s medusa', at: AT, seed: 20422, levels: 8, gf: G2, fh: F2, back: 1, first: 1, paint: GREY, slab: [0.35, 0xdad7cf], flats: { rail: 'bars', iron: 0x4b4a48, cloth: 0xd9d2c0, stripes: false },
  ring: [[-8.5, 19.1, 2], [-25.2, 8.6, 0], [-12.8, -10.5, 1], [2.7, 1.5, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[0.9, 'blind', { tint: CHALK }], [18.8, 'flats', { tint: GREY }], [19.6, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0xb5b0a6]],
  panes: [...lobby.panes, ['S', 0.9, 2.9, 0.1, 2.8, 0.17, BIG, SMALL, 1], ['S', 3.7, 6.1, 0.1, 2.8, 0.17, BIG, CAFE, 1], ['S', 7.2, 9.9, 0.7, 2.9, 0.05, BIG, CAFE, 2], ['S', 14, 16.4, 0.1, 3, 0.05, BIG, CLOTHES, 1], ['S', 16.8, 19, 0.1, 3, 0.05, BIG, CLOTHES, 1]],
  boxes: [
    ...lobby.boxes, ['S', 0, 6.9, 2.85, 4.1, 0, 0.3, 0xf2f1ee], ...[[0, 0.85], [2.95, 3.65], [6.15, 6.9]].map(([a, z]) => ['S', a, z, -0.8, 2.85, 0, 0.3, 0xf2f1ee]), ['S', 6.95, 10.1, 3, 3.9, 0, 0.2, 0x4d3226], ['S', 6.95, 10.1, -0.8, 0.65, 0, 0.12, 0xd6d0c2],
    ['S', 10.1, 10.75, -0.8, 4.2, 0, 0.25, 0xa09c93], ['S', 13.2, 13.9, -0.8, 4.2, 0, 0.25, 0xa09c93], ['S', 13.9, 19.6, 3.1, 4, 0, 0.2, 0xb9b3a6], ['S', 16.45, 16.75, -0.8, 3.1, 0, 0.2, 0xb9b3a6], ['S', 19.1, 19.6, -0.8, 3.1, 0, 0.25, 0xa09c93],
  ],
  boards: [['S', 2.3, 4.7, 3, 3.95, 0.32, 'all', 0.7], ['S', 5.2, 6.1, 3, 3.9, 0.32, 'disc', 0.6], ['S', 0.9, 1.8, 3, 3.9, 0.32, 'disc', 0.6], ['S', 0.25, 0.65, 1.8, 2.2, 0.32, 'disc', 0.2], ['S', 6.3, 6.7, 1.8, 2.2, 0.32, 'disc', 0.2], ['S', 3.8, 6, 0.15, 0.65, 0.2, 'coffee', 0.4], ['S', 10.2, 10.65, 0.9, 2.9, 0.27, 'plates'], ['S', 14.8, 18.6, 3.2, 3.9, 0.22, 'medusa', 0.6], ['S', 14.3, 15.3, 0.4, 2.7, 0.08, 'lamps', 0.9]],
  pictures: {
    all: plate(220, 86, '#f2f1ee', [['4all', 0.5, 'round', 78, '#d8412c']]),
    disc: [70, 70, (g, w, h) => { ground(g, w, h, '#f2f1ee'), (g.fillStyle = '#c93530'), g.beginPath(), g.arc(35, 35, 33, 0, 7), g.fill(), says(g, '4all', 35, 36, 50, 'round', 25, '#ffffff'); }],
    coffee: plate(200, 46, '#26211f', [['4coffee', 0.5, 'round', 42, '#dd4a2a']]), plates: [40, 180, (g, w, h) => { ground(g, w, h, '#a09c93'), (g.fillStyle = '#ece9e2'); for (let y = 6; y < h; y += 22) g.fillRect(6, y, 28, 15); }],
    medusa: plate(350, 64, '#b9b3a6', [['MEDUSA', 0.53, 'wide', 40, '#3a3632']]),
    lamps: [70, 160, (g, w, h) => { ground(g, w, h, '#1d1c1b'), (g.strokeStyle = '#ffe9c0'), (g.lineWidth = 5); for (const [x, y] of [[16, 20], [30, 40], [44, 60]]) g.beginPath(), g.moveTo(x, h - 12), g.lineTo(x, y + 12), g.arc(x + 10, y + 12, 10, Math.PI, 0), g.stroke(); }],
  },
  glows: [['S', 1.9, 1.5, 3, 2.2, 1.9, 1.8], ['S', 4.9, 1.5, 3, 2.2, 1.9, 1.8], ['S', 8.5, 1.5, 3, 2.2, 1.9, 1.6], ['S', 16.6, 1.5, 4, 2.2, 1.9, 1.9]],
};
export const PORTRAITS = { '24_28': { 20421: florist, 20422: medusa } };
