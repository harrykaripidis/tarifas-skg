// The north side of Τσιμισκή between Κούσκουρα and Χρυσοστόμου Σμύρνης, measured on panoramas of Saturday 23 May and 9 August 2026 (mapillary 1638289770719741, 1504744258091266).
// Its shops are shut and empty on the Saturday in May as on photos of Thursday 7 June 2018.
import { BIG, DOOR, OFFICE, ground } from './draw.js';

const AT = [520, 235], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const ROSE = 0xddd3ca, STONE = 0xa79c90, PALE = 0xe6ddd2, GREEN = 0x33483f, IRON = 0x33363a, y = (k) => 5.3 + 3.55 * k;
const bow = {
  name: 'tsimiski-kouskoura-smyrnis-n bow', at: AT, seed: 24226, levels: 5, gf: 5.3, fh: 3.55, back: 0, first: 9, paint: ROSE, worn: 0.3,
  ring: [[-4.1, -6.4, 0], [2.8, -14.5, 2], [13.2, -16.2, 2], [19.7, -11.3, 0], [7.1, 2.9, 1]], frames: { T: { wall: 4 } }, storeys: { 4: [[14.53, 'blind']] },
  plain: [['T', 0, null, -0.8, 5.3, 0, STONE, 0.5]],
  panes: [['T', 6.7, 8.4, 0.1, 2.8, 0.05, DOOR], ...up(4, (k) => [['T', 1.6, 2.7, y(k) + 0.1, y(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 1], ['T', 5.3, 6.6, y(k) + 0.1, y(k) + 2.6, 0.74, BIG, OFFICE, 2, k + 1], ['T', 11, 12.2, y(k) + 0.1, y(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ...[[0, 1], [4.7, 5.9], [9, 9.7], [12.8, 14.53]].map(([a, z]) => ['T', a, z, -0.4, 4.7, 0, 0.3, STONE]),
    ['T', 3.8, 8, 4.9, y(4), 0, 0.7, ROSE], ['T', 0, 3.8, 5, 6.15, 0, 1, PALE], ['T', 3.5, 8.3, 4.8, 6.15, 0, 1.6, PALE], ['T', 8.3, 14.53, 5, 6.15, 0, 1, PALE],
    ...up(3, (k) => [['T', 0.5, 3.5, y(k + 1) - 0.25, y(k + 1), 0, 1, PALE], ['T', 9.9, 13.1, y(k + 1) - 0.25, y(k + 1), 0, 1, PALE]]), ...up(4, (k) => [['T', 7.35, 8, y(k) + 0.3, y(k) + 2.5, 0.7, 0.76, GREEN]]),
    // the cornice swings up over the bow
    ['T', 0, 3.4, 19.2, 19.75, 0, 1.3, PALE], ['T', 3.4, 8.4, 19.75, 20.5, 0, 1.7, PALE], ['T', 8.4, 14.53, 19.2, 19.75, 0, 1.3, PALE],
  ],
  rounds: up(3, (k) => [['T', 5.9, 0.35, 1.5, y(k + 1) - 0.3, y(k + 1), PALE, -76, 76, undefined, 5]]),
  rails: up(3, (k) => [['T', 0.5, 3.5, y(k + 1), 0.9, 0.98, 'ornate', IRON], ['T', 9.9, 13.1, y(k + 1), 0.9, 0.98, 'ornate', IRON], ['T', 4.7, 7.1, y(k + 1), 0.9, 1.75, 'ornate', IRON]]),
  boards: [['T', 1, 4.7, 0.1, 4.4, 0.07, 'empty'], ['T', 5.9, 9, 2.9, 4.45, 0.07, 'grille'], ['T', 9.7, 12.8, 0.1, 4.4, 0.07, 'empty'], ['T', 0.05, 0.95, 0.1, 1.2, 0.32, 'paint'], ['T', 13, 14, 0.2, 1.5, 0.32, 'tags']],
  pictures: {
    empty: [200, 230, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#46534f'), f.addColorStop(1, '#5e6c67'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#a9b8b1'), g.fillRect(0, h * 0.44, w, h * 0.15), (g.fillStyle = '#c4cbc6'), g.fillRect(w * 0.12, h * 0.7, w * 0.28, h * 0.14);
      (g.fillStyle = '#2b2d2d'); for (const x of [0, w * 0.48, w - 6]) g.fillRect(x, 0, 6, h); g.fillRect(0, h * 0.42, w, 5), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8);
    }],
    grille: [170, 85, (g, w, h) => { ground(g, w, h, '#4b4846'), (g.fillStyle = '#3a3836'); for (let q = 0; q < h; q += 7) g.fillRect(0, q, w, 3); (g.strokeStyle = '#8b8883'), (g.lineWidth = 3); for (const [x, q, s] of [[14, 30, 1], [70, 34, 0.8], [115, 28, 1.1]]) { g.beginPath(); for (let k = 0; k < 8; k++) g.lineTo(x + k * 6 * s, q + 16 * s * Math.sin(k * 2.2 + x)); g.stroke(); } }],
    paint: [60, 74, (g, w, h) => { ground(g, w, h, '#a79c90'); for (const [c, x, q, r] of [['#b7575f', 24, 40, 18], ['#6f9a72', 40, 52, 13], ['#c98f8d', 34, 28, 10]]) (g.strokeStyle = c), (g.lineWidth = 5), g.beginPath(), g.arc(x, q, r, 0.4, 5), g.stroke(); }],
    tags: [70, 90, (g, w, h) => { ground(g, w, h, '#a79c90'), (g.strokeStyle = '#dcd8d2'), (g.lineWidth = 3); for (const q of [24, 60]) { g.beginPath(); for (let k = 0; k < 7; k++) g.lineTo(9 + k * 8, q + 10 * Math.sin(k * 2.5 + q)); g.stroke(); } }],
  },
};
export const PORTRAITS = { '23_27': { 24226: bow } };
