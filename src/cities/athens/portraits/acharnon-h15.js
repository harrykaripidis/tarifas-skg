// Αχαρνών opposite the petrol station: the office block in blue glass with the outlet and the club under it. Measured on Mapillary 1260807088083287 and 825891968416077 (both August 2022).
// The photographs show the short front only: the long side on Αχαρνών is kept plain, without signs, since nobody has seen it.
import { type } from '../../../world/letters.js';
import { BIG, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-571, -4334];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Blue mirror glass, 11.6 m high: cols and rows are the bars, in metres. */
const mirror = (cols, wide, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#4f6b90'), f.addColorStop(0.45, '#36507a'), f.addColorStop(1, '#1f3048'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const m = w / wide, r = dice(seed), rows = [0]; for (let k = 0; k < 4; k++) rows.push(k * 2.9 + 0.75, k * 2.9 + 2.9);
  const at = [0, ...cols, wide];
  for (let i = 0; i + 1 < at.length; i++) for (let j = 0; j + 1 < rows.length; j++) (g.fillStyle = r() > 0.5 ? `rgba(190,210,235,${0.13 * r()})` : `rgba(12,22,40,${0.2 * r()})`), g.fillRect(at[i] * m, rows[j] * m, (at[i + 1] - at[i]) * m, (rows[j + 1] - rows[j]) * m);
  // the block of flats across the road, as the lowest panes give it back
  for (let k = 0; k < 4; k++) (g.fillStyle = 'rgba(150,172,190,.16)'), g.fillRect(w * 0.42, h - m * (0.7 + 0.75 * k), w * 0.5, m * 0.16), (g.fillStyle = 'rgba(15,25,38,.22)'), g.fillRect(w * 0.46, h - m * (0.5 + 0.75 * k), w * 0.4, m * 0.34);
  (g.fillStyle = '#23282f'); for (const x of at) g.fillRect(x * m - 1.5, 0, 3, h); for (const y of rows) g.fillRect(0, y * m - 1.2, w, 2.4);
};

/** Letters drawn out to the full width, as the painter of this sign did. */
const broad = (g, text, x, y, wide, size, col) => { g.save(), (g.font = type('plain', size, 900)), g.translate(x, y), g.scale(wide / g.measureText(text).width, 1), says(g, text, 0, 0, 9999, 'plain', size, col, 900), g.restore(); };
const flag = (g, x, y, w, h) => ['#2f8a4c', '#f4f4f0', '#c23a35'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(x + (w * k) / 3, y, w / 3, h)));
function outlet(g, w, h) {
  ground(g, w, h, '#eceae4'), broad(g, 'OUTLET', w * 0.5, h * 0.36, w * 0.84, h * 0.72, '#1b1b1d'), broad(g, 'FASHION ITALY', w * 0.5, h * 0.82, w * 0.68, h * 0.32, '#1b1b1d');
  flag(g, w * 0.05, h * 0.66, w * 0.075, h * 0.3), flag(g, w * 0.875, h * 0.66, w * 0.075, h * 0.3);
}
function offer(g, w, h) {
  ground(g, w, h, '#e9e8e4'); const k = '#1d1d20';
  says(g, 'ΑΝΔΡΙΚΑ', w * 0.2, h * 0.14, w * 0.3, 'plain', h * 0.13, k), says(g, 'ΓΥΝΑΙΚΕΙΑ', w * 0.22, h * 0.3, w * 0.34, 'plain', h * 0.13, k);
  says(g, 'ΕΠΩΝΥΜΑ', w * 0.23, h * 0.58, w * 0.4, 'plain', h * 0.22, k, 900), says(g, 'ΡΟΥΧΑ', w * 0.18, h * 0.83, w * 0.3, 'plain', h * 0.22, k, 900), says(g, 'ΑΠΟ', w * 0.4, h * 0.88, w * 0.1, 'plain', h * 0.09, k);
  broad(g, '2', w * 0.57, h * 0.52, w * 0.2, h * 1.15, k), says(g, ',99€', w * 0.82, h * 0.7, w * 0.3, 'plain', h * 0.42, k, 900);
}
function clothes(g, w, h) {
  ground(g, w, h, '#1b1d20'); const r = dice(9), c = ['#a8423f', '#d8d4cb', '#46658c', '#2c2f38', '#b9a37c', '#5f8a78', '#c98a93'];
  for (const y of [0.06, 0.48]) { (g.fillStyle = '#8b8d8e'), g.fillRect(0, h * y, w, 3); for (let x = 4; x < w - 8; x += 7) (g.fillStyle = c[(r() * 7) | 0]), g.fillRect(x, h * y + 4, 6, h * (0.2 + 0.12 * r())); }
  (g.fillStyle = '#54585b'); for (const x of [0, 0.33, 0.66, 1]) g.fillRect(w * x - 3, 0, 6, h);
}
const prices = (head, list) => (g, w, h) => {
  ground(g, w, h, '#26272a'), says(g, head, w / 2, h * 0.045, w * 0.92, 'plain', h * 0.045, '#f2f1ec'); const s = 0.91 / list.length;
  list.forEach((p, k) => { const y = h * (0.09 + s * k); (g.fillStyle = '#efeee9'), g.fillRect(3, y, w - 6, h * s - 5), (g.fillStyle = '#55565a'), g.fillRect(w * 0.2, y + h * s * 0.12, w * 0.6, h * s * 0.13), says(g, p, w / 2, y + h * s * 0.56, w * 0.8, 'plain', h * s * 0.5, '#1c1c1f', 800); });
};
function club(g, w, h) {
  ground(g, w, h, '#16233f'); (g.fillStyle = '#0c1528'), g.fillRect(w * 0.49, 0, w * 0.02, h), g.fillRect(0, h * 0.95, w, h * 0.05);
  for (const x of [0.27, 0.73]) (g.fillStyle = '#8d9aa0'), g.beginPath(), g.arc(w * x, h * 0.4, w * 0.075, 0, 7), g.fill(), (g.fillStyle = '#c5d3cf'), g.beginPath(), g.arc(w * x, h * 0.4, w * 0.058, 0, 7), g.fill();
}
const nirvana = (g, w, h) => { ground(g, w, h, '#d9d4cf'), (g.fillStyle = '#c3142a'), g.fillRect(5, 5, w - 10, h - 10), says(g, 'NIRVANA', w / 2, h * 0.55, w * 0.74, 'serif', h * 0.42, '#f6efec'); };

const GREY = 0x5b5c60, CONCRETE = 0x8d8b86, RED = 0xa31d2c, L = 23.43;
const glass = {
  name: 'acharnon-h15 glass', at: AT, seed: 3277, levels: 5, gf: 5.2, fh: 3, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, GREY],
  // the map breaks the long side by a niche of 0.7 m that no photograph shows
  ring: [[-7, -11.1, 1], [0.6, -10.9, 1], [1.7, 12.5, 0], [-8.7, 11.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[7.6, 'blind']], 1: [[L, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, CONCRETE, 0.4], ['E', 0, null, -0.8, 5.2, 0, CONCRETE, 0.4], ['E', 0, null, 5.2, 17.2, 0, GREY]],
  panes: [
    ...[0, 1, 2, 3].map((k) => ['E', 1.5, 21.9, 6.2 + 3 * k, 7.9 + 3 * k, 0.04, BIG, OFFICE, 8, k + 1]),
    ['E', 2, 9, 0.3, 3, 0.05, BIG, SMALL, 3], ['E', 11, 12.4, 0, 2.6, 0.05, DOOR], ['E', 14, 21, 0.3, 3, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ['N', -0.25, 7.6, 4.7, 17.3, 0, 0.25, GREY], ['N', -0.27, 7.62, 4.68, 5.1, 0, 0.36, 0x4c4d51], ['N', 4.55, 4.95, 5.1, 17.3, 0.25, 0.33, 0x6c6d71], ['N', -0.27, 7.62, 17.1, 17.4, 0, 0.36, 0x6c6d71],
    ['N', 0.3, 4.95, -0.8, 0.3, 0, 0.3, 0xa39f96], ['N', 7.35, 7.6, -0.8, 4.68, 0, 0.12, GREY],
    ['N', 5, 5.14, -0.8, 2.75, 0, 1.4, RED], ['N', 7.36, 7.5, -0.8, 2.75, 0, 1.4, RED], ['N', 4.92, 7.58, 2.75, 2.9, 0, 1.6, RED], ['N', 5.4, 7.1, 2.9, 3.02, 0, 1.55, 0x8d1a27],
    ['N', 5.3, 5.5, 3.02, 3.4, 0.9, 1.1, 0xd9d8d2], ['N', 7, 7.2, 3.02, 3.4, 0.9, 1.1, 0xd9d8d2],
  ],
  boards: [
    ['N', 0.1, 4.5, 5.3, 16.9, 0.28, 'left'], ['N', 5, 7.35, 5.3, 16.9, 0.28, 'right'],
    ['N', 0, 4.6, 3.1, 3.95, 0.2, 'outlet', 0.15], ['N', 1.2, 4.05, 1.6, 3.1, 0.1, 'offer', 0.1], ['N', 1.2, 4.05, 0.3, 1.6, 0.06, 'clothes', 0.15],
    ['N', 0.35, 1.18, 0.32, 3.08, 0.1, 'his'], ['N', 4.07, 4.9, 0.32, 3.08, 0.1, 'hers'], ['N', 5.16, 7.34, 0, 2.73, 0.1, 'club'], ['N', 4.75, 7.4, 3.6, 4.65, 0.3, 'nirvana', 0.5],
  ],
  pictures: {
    left: [220, 580, mirror([0.7, 2, 3.4], 4.4, 5)], right: [118, 580, mirror([0.65, 1.75], 2.35, 23)],
    outlet: [506, 94, outlet], offer: [342, 180, offer], clothes: [285, 130, clothes],
    his: [92, 304, prices('ΑΝΔΡΙΚΑ', ['4,99€', '4,99€', '4,99€', '4,99€', '6,99€', '6,99€', '9,99€'])], hers: [92, 304, prices('ΓΥΝΑΙΚΕΙΑ', ['2,99€', '4,99€', '4,99€', '4,99€', '4,99€', '6,99€', '9,99€'])],
    club: [218, 273, club], nirvana: [292, 116, nirvana],
  },
  // the forecourt is bare in the photographs
  street: [['clear', 'N', 3.5, 5, 4, 'stuff']],
  glows: [['N', 2.6, 1.2, 2.8, 2.4, 1.8, 1.2]],
};

export const PORTRAITS = { '15_9': { 3277: glass } };
