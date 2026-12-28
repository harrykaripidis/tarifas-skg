// The dekko showroom at Κηφισίας 170. The avenue front from Mapillary 1783339376218511 (November 2026), the back on the side street from 319751583443778 and 2816801961954529 (December 2021).
// The avenue photo ends in the middle of the front: from about u 4.7 on, the glass is carried on by guess in the same grid.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [3207, -2669];
const DARK = 0x34383e, BAND = 0x3d4147, CREAM = 0xd2c1a4, TURQUOISE = 0x5fb3b9, STONE = 0xcfccc4;

/** The name in white with the green wedge that stands over the e in place of an accent. */
const dekko = (g, x, y, wide, size) => {
  says(g, 'dekko', x, y, wide, 'plain', size, '#e4e8ea', 800);
  const e = x - Math.min(wide, g.measureText('dekko').width) * 0.17;
  (g.fillStyle = '#5fae4c'), g.beginPath(), g.moveTo(e - size * 0.17, y - size * 0.46), g.lineTo(e + size * 0.17, y - size * 0.46), g.lineTo(e, y - size * 0.3), g.fill();
};
const big = (g, w, h) => {
  ground(g, w, h, '#1f2226'), dekko(g, w / 2, h * 0.42, w * 0.86, h * 0.42);
  says(g, 'OFFICE INTERIORS', w / 2, h * 0.6, w * 0.7, 'plain', h * 0.075, '#dfe3e5'), says(g, 'www.dekko.gr', w / 2, h * 0.87, w * 0.62, 'plain', h * 0.085, '#e4e8ea');
};
const name = (g, w, h) => (ground(g, w, h, '#3d4147'), dekko(g, w / 2, h * 0.56, w * 0.98, h * 1.2));
const number = (g, w, h) => (ground(g, w, h, '#34383e'), says(g, '170', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.8, '#e6dcc0'));
/** Panes that mirror the sky: rooms behind them would make the dark front pale by day. */
const sky = (across, up) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#3f66a0'), f.addColorStop(1, '#5f86b4'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < across * up; k++) (g.fillStyle = k % 3 ? 'rgba(20,35,65,.12)' : 'rgba(190,215,235,.1)'), g.fillRect((w * (k % across)) / across, (h * Math.floor(k / across)) / up, w / across, h / up);
  (g.fillStyle = '#1d2024'); for (let k = 0; k <= across; k++) g.fillRect((w * k) / across - 3, 0, 6, h); for (let k = 0; k <= up; k++) g.fillRect(0, (h * k) / up - 3, w, 6);
};
const leaves = (g, w, h) => {
  ground(g, w, h, '#15191b'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 420; k++) { const x = w * r(), low = 0.25 + 0.3 * Math.abs(Math.sin(x * 0.021)); (g.fillStyle = ['#2f4a26', '#46642f', '#5c7a3a', '#223a20'][k % 4]), g.beginPath(), g.ellipse(x, h * (low + (1 - low) * r()), 8, 4, 3 * r(), 0, 7), g.fill(); }
};

const house = {
  name: 'kifisias-h10 dekko', at: AT, seed: 19658, levels: 4, gf: 5.4, fh: 2.8, back: 0, first: 9, paint: CREAM, slab: [0.2, 0x3d4147],
  ring: [[17.5, 10.8, 1], [10.4, 17.6, 2], [-3.1, 3.4, 1], [4.1, -3.4, 2]],
  frames: { B: { wall: 0 }, N: { wall: 2 } },
  storeys: { 0: [[9.83, 'blind', { tint: TURQUOISE }]], 2: [[9.83, 'blind', { tint: DARK }]] },
  plain: [['N', 0, null, -0.8, 5.4, 0, DARK], ['B', 0, null, -0.8, 5.4, 0, TURQUOISE]],
  panes: [
    ['N', 2.45, 8.3, 0, 4.1, 0.05, BIG, OFFICE, 3], ['N', 1.4, 9.6, 5.5, 7.75, 0.04, BIG, OFFICE, 4, 1],
    ...[[4.5, 5.75, 1], [7, 8.35, 1], [9.7, 11, 2], [12.15, 13.4, 3]].map(([a, z, k]) => ['B', 1, 8.3, a, z, 0.04, BIG, OFFICE, 4, k]),
    ['B', 3.8, 4.9, 0, 2.05, 0.05, DOOR],
  ],
  boxes: [
    ['N', 0, 9.83, 4.2, 5.4, 0, 0.22, BAND], ['N', 0, 2.2, -0.8, 4.2, 0, 0.2, DARK], ['N', 8.5, 9.83, -0.8, 4.2, 0, 0.2, DARK], ['N', 2.2, 2.45, -0.8, 4.2, 0, 0.12, 0x8d979b],
    ['N', 0, 1.35, 5.4, 7.8, 0, 0.18, STONE], ['N', 0, 9.83, 7.8, 8.4, 0, 0.22, BAND], ['N', 0, 9.83, 13.74, 14.3, 0, 0.22, BAND],
    ['N', 0, 3.55, 8.2, 11.1, 0, 0.3, 0x1f2226], ['N', 0.6, 0.85, 3.65, 3.8, 0.2, 0.32, 0x8b9094],
    ['B', 0, 1, -0.8, 14.6, 0, 0.5, CREAM], ['B', 8.3, 9.83, -0.8, 14.6, 0, 0.5, CREAM], ['B', 1, 8.3, 13.4, 14.6, 0, 0.5, CREAM],
    ...[[5.75, 7], [8.35, 9.7], [11, 12.15]].map(([a, z]) => ['B', 1, 8.3, a, z, 0, 0.4, TURQUOISE]),
    ['B', 3.3, 4.1, 3.7, 4.25, 0, 0.35, 0xc9c8c0], ['B', 1.6, 6, 2.3, 2.4, 0, 1.5, 0x4a4e50], ...[1.8, 3.75, 5.8].map((u) => ['B', u, u + 0.1, -0.4, 2.3, 1.3, 1.4, 0x2b2d2f]),
  ],
  boards: [['N', 3.55, 9.75, 8.4, 11.1, 0.06, 'kifisias-h10 low sky'], ['N', 0.05, 9.75, 11.1, 13.74, 0.06, 'kifisias-h10 high sky'], ['N', 1.5, 4.5, 4.35, 5.25, 0.25, 'kifisias-h10 name', 0.35], ['N', 0.05, 3.5, 8.25, 11.05, 0.33, 'kifisias-h10 big', 0.25], ['N', 0.5, 0.95, 3.3, 3.5, 0.23, 'kifisias-h10 number'], ['N', 1.4, 9.6, 5.42, 6.35, 0.1, 'kifisias-h10 leaves']],
  pictures: { 'kifisias-h10 low sky': [372, 162, sky(4, 3)], 'kifisias-h10 high sky': [582, 158, sky(6, 3)], 'kifisias-h10 name': [360, 108, name], 'kifisias-h10 big': [380, 308, big], 'kifisias-h10 number': [60, 27, number], 'kifisias-h10 leaves': [600, 68, leaves] },
  glows: [['N', 5.4, 1.3, 3.4, 3, 2.2, 1.2]],
  street: [['clear', 'B', 2.1, 5.3, 1.5, 'tree'], ['clear', 'N', 3.5, 9.4, 1.8, 'tree'], ['orange', 'N', 9.4, 8.6, 0.65]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '30_16': { 19658: house } };
