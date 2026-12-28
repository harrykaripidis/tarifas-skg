// Yellow flats at the corner of Φιλονόης in Παπάγου. Mapillary 555252326526051, 199032459315927 and 3283152288575251 (all 12 December 2022).
// These photographs stand about 8 m off along the avenue against the map: widths were taken from the ends of the house, not from the red lines.
import { BIG, DOOR, PHARMACY, SHOP, SMALL, ground, says } from './draw.js';

const AT = [3625, -102];
const YELLOW = 0xe8cf80, SLAB = 0xe3cb82, GREY = 0x808288, DARK = 0x55565a, GREEN = 0x1c8f70, WHITE = 0xd9d6cc;
// Without a tint the game paints the backs of the balconies in the brick red of the map.
const PLASTER = { tint: 0xe2c87a };
const up = (k) => 3.9 + 3 * k;

const scribble = (g, x, y, a, b, col, s) => {
  (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + b / 2);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (a * (k - 0.6)) / 8, y + b * ((k * s) % 1), x + (a * k) / 8, y + b * ((k * s * 1.7) % 1));
  g.stroke();
};
function bar(g, w, h) {
  const m = w / 5.2; ground(g, w, h, '#4e5054');
  const glass = (u, a, y0, y1) => { const f = g.createLinearGradient(u * m, 0, (u + a) * m, h); f.addColorStop(0, '#46504e'), f.addColorStop(1, '#1b2021'), (g.fillStyle = '#8fb5a5'), g.fillRect(u * m, h - y1 * m, a * m, (y1 - y0) * m), (g.fillStyle = f), g.fillRect(u * m + 6, h - y1 * m + 6, a * m - 12, (y1 - y0) * m - 12); };
  for (const u of [0.35, 0.8, 1.25]) glass(u, 0.45, 0.95, 2.4);
  glass(1.75, 0.65, 0.05, 2.4), glass(2.4, 0.6, 0.05, 2.4);
  (g.fillStyle = '#17191a'), g.fillRect(3 * m, 0, 1.15 * m, h), (g.strokeStyle = '#3a3e3e'), (g.lineWidth = 4), g.strokeRect(3.08 * m, 14, 0.48 * m, h - 20), g.strokeRect(3.58 * m, 14, 0.48 * m, h - 20);
  (g.fillStyle = '#7fa797'), g.fillRect(4.15 * m, 0, 0.12 * m, h), (g.fillStyle = '#5f8f80'), g.fillRect(4.27 * m, 0, 0.7 * m, h), (g.fillStyle = '#a5cbb9'), g.fillRect(4.97 * m, 0, 0.23 * m, h);
}
function emblem(g, w, h) {
  ground(g, w, h, '#5b5c60'); const x = w * 0.69, a = h * 0.4; g.fillStyle = '#1b1b1d';
  g.beginPath(), g.moveTo(x, h * 0.04), g.lineTo(x + a, h * 0.45), g.lineTo(x + a * 0.3, h * 0.78), g.lineTo(x - a * 0.3, h * 0.78), g.lineTo(x - a, h * 0.45), g.fill(), g.fillRect(x - h * 0.6, h * 0.84, h * 1.2, h * 0.16);
}
function closed(g, w, h) {
  ground(g, w, h, '#26292b'); const n = 4;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, w / n, h); f.addColorStop(0, '#4a5254'), f.addColorStop(1, '#191c1e'), (g.fillStyle = f), g.fillRect((w * k) / n + 5, 6, w / n - 10, h * 0.66); }
  (g.fillStyle = '#8d8069'), g.fillRect(0, h * 0.72, w, h * 0.28), scribble(g, w * 0.08, h * 0.76, w * 0.3, h * 0.19, '#2d3036', 0.37), scribble(g, w * 0.55, h * 0.76, w * 0.26, h * 0.18, '#3f5f8c', 0.61);
}
const shutter = (g, w, h) => { ground(g, w, h, '#c9c4b4'), (g.fillStyle = '#e2e0d8'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#b3b0a6'); for (let y = 12; y < h - 8; y += 7) g.fillRect(6, y, w - 12, 2); };
const chemist = (g, w, h) => { ground(g, w, h, '#dcdedb'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.5, h * 0.54, w * 0.66, 'plain', h * 0.68, '#1f8a5c', 800); };
const fan = (g, w, h) => { ground(g, w, h, '#d8d8d2'), (g.fillStyle = '#6d7072'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#c4c6c2'), (g.lineWidth = 2); for (const r of [0.12, 0.22, 0.31]) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * r, 0, 7), g.stroke(); };

const flats = {
  name: 'papagou-h2 yellow', at: AT, seed: 15502, levels: 6, gf: 3.9, fh: 3, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.24, SLAB],
  flats: { rail: 'bars', iron: 0xb5b2a8, cloth: GREEN, stripes: false },
  ring: [[22.4, -11.1, 2], [17.9, -7.4, 2], [18.5, -5.9, 2], [25, -4.1, 0], [21.7, 5.7, 1], [0.3, -0.5, 1], [-1.1, -5.5, 1], [15.7, -19.3, 2]],
  frames: { S: { wall: 4 }, W: { wall: 5 }, N: { wall: 6 } },
  storeys: { 4: [[4, 'blind'], [8.7, 'flats', PLASTER], [14, 'flats', PLASTER], [18.6, 'flats', PLASTER], [22.32, 'blind']], 5: [[0.4, 'blind'], [4.5, 'flats', PLASTER], [5.24, 'blind']], 6: [[6.4, 'flats', PLASTER], [12.7, 'flats', PLASTER], [19, 'flats', PLASTER], [21.73, 'blind']] },
  plain: [['S', 0, 11, -0.8, 3.9, 0, GREY], ['S', 11, null, -0.8, 3.9, 0, 0xcfc4a4], ['W', 0, null, -0.8, 3.9, 0, GREY], ['N', 0, null, -0.8, 3.9, 0, GREY]],
  panes: [
    ['S', 5.8, 10.5, 0.05, 2.5, 0.05, SHOP, SMALL], ['S', 11.9, 13.5, 0, 2.5, 0.05, DOOR], ['S', 11.9, 13.5, 2.6, 3.3, 0.05, BIG, SMALL],
    ['S', 15.1, 21.7, 0.1, 2.7, 0.05, BIG, PHARMACY, 4],
  ],
  boxes: [
    ['W', 0, 5.22, -0.8, 2.45, 0, 0.8, DARK], ['W', -0.1, 5.3, 2.45, 3.25, 0, 0.95, 0x5b5c60], ['W', 0.7, 1.6, 3.28, 3.86, 0.1, 0.55, WHITE],
    ['S', 0.9, 5.5, 2.5, 2.62, 0, 1.3, 0x3b3c3e], ['S', 0.9, 2.6, 2.8, 3.4, 0, 0.05, 0x9fb3b6], ['S', 2.9, 4.6, 2.8, 3.4, 0, 0.05, 0x9fb3b6],
    ...[5.5, 8.1, 10.7].map((u) => ['S', u, u + 0.12, -0.8, 2.35, 2.55, 2.67, WHITE]), ['S', 5.5, 10.82, 2.25, 2.42, 2.52, 2.7, WHITE], ['S', 5.5, 5.62, 2.25, 2.4, 0, 2.52, WHITE], ['S', 10.7, 10.82, 2.25, 2.4, 0, 2.52, WHITE],
    ['S', 7.9, 8.8, 3.2, 3.85, 0.1, 0.45, WHITE], ['S', 9.3, 10.2, 3.2, 3.85, 0.1, 0.45, WHITE],
    ['S', 11.4, 11.8, -0.8, 3.6, 0, 0.12, 0xb9b2a2], ['S', 13.6, 14, -0.8, 3.6, 0, 0.12, 0xb9b2a2],
    ['S', 14.8, 22, 2.85, 3.6, 0, 0.2, 0xdcdedb], ['S', 22.05, 22.15, 3.65, 4.45, 0.55, 0.8, 0x23a066], ['S', 22.05, 22.15, 3.92, 4.18, 0.28, 1.07, 0x23a066],
  ],
  cloths: [
    ['S', 5.4, 10.9, 3.1, 2.75, 0.7, 0xd3cdbd],
    ['S', 4.2, 8.6, 6.65, 0.9, 0.3, GREEN], ['S', 8.8, 13.9, 6.65, 0.9, 0.3, GREEN], ['S', 14.1, 18.5, 6.65, 0.9, 0.3, GREEN],
    ['S', 4.2, 8.6, 9.65, 1.3, 2, GREEN], ['S', 8.8, 13.9, 9.65, 1.5, 1.1, GREEN], ['S', 14.1, 18.5, 9.65, 1.3, 0.7, 0x5c9a6c],
    ['S', 4.2, 8.6, 12.65, 1.5, 1.1, GREEN], ['S', 8.8, 13.9, 12.65, 1.4, 1.7, GREEN], ['S', 14.1, 18.5, 12.65, 0.8, 0.3, GREEN],
    ['S', 8.8, 13.9, 15.65, 1.5, 1.3, GREEN], ['S', 14.1, 18.5, 15.65, 1.5, 1, GREEN],
    ['W', 0.5, 4.4, 6.65, 0.8, 0.3, GREEN], ['W', 0.5, 4.4, 9.65, 1.3, 1.6, GREEN], ['W', 0.5, 4.4, 12.65, 0.9, 0.4, GREEN], ['W', 0.5, 4.4, 15.65, 0.8, 0.3, GREEN],
  ],
  boards: [...[0, 1, 2, 3].flatMap((k) => [['S', 1.4, 2.85, up(k) + 0.95, up(k) + 2.3, 0.05, 'shutter'], ['S', 19.6, 21.05, up(k) + 0.95, up(k) + 2.3, 0.05, 'shutter'], ['N', 19.8, 20.8, up(k) + 0.95, up(k) + 2.2, 0.05, 'shutter']]),
    ['W', 0, 5.2, 0, 2.45, 0.83, 'bar'], ['W', -0.05, 5.25, 2.45, 3.25, 0.98, 'emblem'], ['S', 0.95, 5.4, 0, 2.48, 0.05, 'closed'], ['S', 14.9, 21.9, 2.9, 3.55, 0.23, 'chemist', 0.3], ['S', 7.92, 8.78, 3.22, 3.83, 0.48, 'fan'], ['S', 9.32, 10.18, 3.22, 3.83, 0.48, 'fan'], ['W', 0.72, 1.58, 3.3, 3.84, 0.58, 'fan']],
  pictures: { shutter: [110, 100, shutter], bar: [572, 270, bar], emblem: [530, 80, emblem], closed: [450, 250, closed], chemist: [700, 65, chemist], fan: [86, 61, fan] },
  glows: [['S', 18.4, 1.3, 4, 2.4, 2, 1.1]],
  // Both rows of green lie where the sight lines of two photographs cross; the tree in Φιλονόης is seen from one place only.
  street: [['clear', 'S', 10, 10.4, 2, 'tree'], ['orange', 'S', 3.6, 8, 1.1], ['orange', 'S', 14.3, 8, 1], ['bush', 'S', 8.8, 5, 1], ['bush', 'S', 11.8, 5.3, 1], ['orange', 'N', 18.3, 1.6, 0.8], ['cabinet', 'S', 0.6, 2.2], ['cabinet', 'S', 2.2, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '32_26': { 15502: flats } };
