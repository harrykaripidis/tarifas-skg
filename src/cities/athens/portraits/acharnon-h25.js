// Αχαρνών, the unfinished concrete frame. Measured on Mapillary 688641492447936, 2307080199459979 and 381986090446494 (April 2022).
// The ring stands 3 m behind the street line, so that the storeys are really open: slabs, bands and pillars stand free before it, in the frame F, which is the line of the map.
// In the photos the frame is 9.5 m wide and the map gives it 10.6: it is stretched to the map, or a gap would open beside the neighbours.
import { ground, says } from './draw.js';

const AT = [-684, -1794];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, r, x, y, w, h, n, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * (r() * 1.6 - 0.3), x + (w * k) / n, y + h * r());
  g.stroke();
};
const blocks = (g, w, h, r) => {
  ground(g, w, h, '#736d66'); const b = h / 14;
  for (let y = 0; y < 14; y++) for (let x = -(y % 2) * b; x < w; x += b * 2) (g.fillStyle = ['#847e76', '#89837b', '#7d776f', '#8c867c'][Math.floor(r() * 4)]), g.fillRect(x + 1, y * b + 1, b * 2 - 2, b - 2);
};
const weeds = (g, w, h, r, a, z) => { for (let k = 0; k < 60; k++) { const x = w * (a + (z - a) * r()); (g.strokeStyle = ['#5f7d35', '#7b9446', '#48632b'][k % 3]), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, h), g.lineTo(x + 14 * (r() - 0.5), h - 5 - 16 * r()), g.stroke(); } };

function painted(g, w, h) {
  const r = dice(23); ground(g, w, h, '#bdb8b0');
  for (let k = 0; k < 5; k++) (g.fillStyle = '#7d7a77'), g.fillRect(w * (0.05 + 0.19 * k), h * 0.03, w * 0.1, h * 0.1), scrawl(g, r, w * (0.05 + 0.19 * k), h * 0.04, w * 0.12, h * 0.07, 3, '#3c3a39', 2);
  for (let k = 0; k < 420; k++) { const x = w * r(), y = h * (0.22 + 0.78 * r()), s = h * (0.015 + 0.03 * r()); (g.fillStyle = ['#c9561f', '#dd7a26', '#b8421c', '#d99a3e', '#a8583a'][k % 5]), g.beginPath(), g.moveTo(x - s, y + s), g.lineTo(x + s * (r() - 0.5), y - s * 2.4), g.lineTo(x + s, y + s), g.fill(); }
  for (let k = 0; k < 130; k++) (g.fillStyle = ['#46589a', '#6474ae', '#5a4a86', '#3f7793', '#8a5a7c'][k % 5]), g.beginPath(), g.ellipse(w * (0.08 + 0.84 * r()), h * (0.36 + 0.5 * r()), w * 0.045, h * 0.022, 3 * r(), 0, 7), g.fill();
  for (let k = 0; k < 75; k++) { const x = w * (0.05 + 0.85 * r()), y = h * (0.32 + 0.55 * r()); (g.strokeStyle = ['#a9c0dc', '#d9d2e2', '#7596c8', '#cfc05c', '#39406e'][k % 5]), (g.lineWidth = 1.4), g.beginPath(), g.ellipse(x, y, w * (0.03 + 0.12 * r()), h * (0.02 + 0.07 * r()), 3 * r(), 0, 2 + 4 * r()), g.stroke(); }
  for (let k = 0; k < 7; k++) { const x = w * (0.12 + 0.76 * r()), y = h * (0.35 + 0.5 * r()); (g.strokeStyle = '#e0d878'), (g.lineWidth = 1.5), g.beginPath(); for (let a = 0; a < 8; a++) g.moveTo(x, y), g.lineTo(x + Math.cos(a * 0.785) * 15, y + Math.sin(a * 0.785) * 15); g.stroke(); }
  weeds(g, w, h, r, 0.05, 0.75);
}
function pier(g, w, h) { const r = dice(5); blocks(g, w, h, r), (g.strokeStyle = '#2b2927'), (g.lineWidth = 3), g.strokeRect(w * 0.36, h * 0.66, w * 0.44, h * 0.16), scrawl(g, r, w * 0.42, h * 0.69, w * 0.3, h * 0.09, 4, '#2b2927', 3); }
function wall(g, w, h) { const r = dice(11); blocks(g, w, h, r); for (let k = 0; k < 13; k++) scrawl(g, r, w * (0.02 + 0.15 * (k % 6) + 0.03 * r()), h * (0.58 + 0.13 * (k % 3)), w * 0.11, h * 0.09, 4, k % 5 === 3 ? '#5c5490' : '#34312f', 2.2); }
// The number is left as strokes: it belongs to somebody.
function banner(g, w, h) {
  ground(g, w, h, '#c8b29c'); const f = g.createLinearGradient(0, 0, w, 0); for (let k = 0; k <= 8; k++) f.addColorStop(k / 8, k % 2 ? 'rgba(90,60,45,.16)' : 'rgba(255,245,230,.12)'); (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'ΔΙΔΕΤΑΙ ΠΡΟΣ', w * 0.5, h * 0.2, w * 0.8, 'plain', h * 0.3, '#9a4640', 800), says(g, 'ΕΚΜΕΤΑΛΛΕΥΣΗ', w * 0.5, h * 0.51, w * 0.92, 'plain', h * 0.32, '#9a4640', 800);
  (g.fillStyle = '#3a3230'); for (let k = 0; k < 11; k++) if (k !== 3) g.fillRect(w * (0.12 + 0.07 * k), h * 0.73, w * 0.045, h * 0.17);
}
function mesh(g, w, h) {
  ground(g, w, h, '#100f0e'), (g.strokeStyle = 'rgba(130,122,110,.32)'), (g.lineWidth = 1), g.beginPath();
  for (let x = 0; x < w; x += 7) g.moveTo(x, h * 0.3), g.lineTo(x, h); for (let y = h * 0.3; y < h; y += 7) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  (g.fillStyle = '#5c4a3b'), g.fillRect(w * 0.48, 0, 4, h);
}

const RAW = 0x958f86, PALE = 0xa09a90, POST = 0x88827a, DARK = 0x14120f;
const slabs = [0, 1, 2, 3, 4, 5].map((k) => 5.6 + 3 * k);
const frame = {
  name: 'acharnon-h25 frame', at: AT, seed: 18517, levels: 6, gf: 5.6, fh: 3, back: 0, first: 1, paint: 0x8f8677, slab: [0.2, RAW],
  ring: [[24.9, -5.3, 2], [23.2, 5.4, 0], [3.06, 2.17, 1], [3.77, -8.46, 0]],
  frames: { N: { wall: 2 }, F: { wall: 2, from: [-0.24, 2.99], to: [10.38, 2.99] } },
  storeys: { 0: [[10.83, 'blind']], 2: [[10.65, 'blind']] },
  plain: [
    ['N', 0, null, -0.8, 20.55, 0.02, DARK],
    ...[[0, 0.6], [5.3, 5.85], [10.1, 10.62]].map(([a, z]) => ['F', a, z, -0.8, 5.1, -0.01, POST, 0.7]),
    ...slabs.flatMap((y) => [['F', 0, 10.62, y - 0.5, y - 0.03, 0, RAW, 0.7], ['F', 0, 10.62, y, y + 0.45, 0.03, PALE, 0.65]]),
  ],
  boxes: [
    ...slabs.flatMap((y) => [['F', 0, 10.62, y - 0.2, y - 0.02, -2.95, -0.25, 0x3b3732], ['F', 0, 10.62, y - 0.5, y - 0.03, -0.25, -0.02, RAW], ['F', 0, 10.62, y, y + 0.45, -0.2, 0.01, PALE]]),
    ['F', 0, 0.25, -0.8, 20.5, -2.95, -0.55, 0x2f2b27], ['F', 10.37, 10.62, -0.8, 20.5, -2.95, -0.55, 0x2f2b27],
    ...[[0, 0.6], [5.3, 5.85], [10.1, 10.62]].flatMap(([a, z]) => [['F', a, z, -0.8, 5.1, -0.55, -0.03, POST], ['F', a, z, 5.1, 20.2, -0.55, -0.26, POST]]),
    ['F', 5.35, 5.8, 5.6, 20.4, -2.9, -2.5, 0x37332e],
    ['F', 0.6, 5.3, -0.8, 2.9, -0.45, -0.25, 0x7d776f], ['F', 5.85, 10.1, -0.8, 2.9, -0.45, -0.25, 0x7d776f],
    ['F', 7.3, 7.75, 3.8, 4.15, -0.3, -0.26, 0xcfcac2],
  ],
  boards: [
    ['F', 0.62, 3.75, 0, 2.9, -0.2, 'acharnon-h25 painted'], ['F', 3.78, 5.28, 0, 2.88, -0.22, 'acharnon-h25 pier'], ['F', 5.87, 10.08, 0, 2.88, -0.22, 'acharnon-h25 wall'],
    ['F', 5.9, 10.05, 1.45, 2.45, -0.16, 'acharnon-h25 banner'],
    ['F', 0.6, 5.3, 2.9, 5.1, -0.35, 'acharnon-h25 mesh'], ['F', 5.85, 10.1, 2.9, 5.1, -0.35, 'acharnon-h25 mesh'],
  ],
  pictures: { 'acharnon-h25 painted': [376, 348, painted], 'acharnon-h25 pier': [165, 317, pier], 'acharnon-h25 wall': [463, 317, wall], 'acharnon-h25 banner': [540, 130, banner], 'acharnon-h25 mesh': [282, 132, mesh] },
  street: [['clear', 'F', 9.5, 3.6, 1.5, 'tree'], ['mulberry', 'F', 0.5, 2.9, 1], ['bollard', 'F', 3.6, 3.3], ['bollard', 'F', 8.2, 3.3], ['bollard', 'F', 9.6, 3.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 18517: frame } };
