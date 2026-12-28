// Αρδηττού with Αριστόνικου in Μετς. Measured on Mapillary 807280950291905, 360119826168886, 1400308900481733, 635767914321821, 475372821129075, 631014864908214, 746734299775246 and 127800586630704 (March to July 2022), 366871485193125 and 314688434100618 (April 2022).
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-30, 914];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Tags as they are on the shutters here, on purpose not readable. */
const scrawl = (g, x, y, w, h, n, cols, seed, thick = 3) => {
  const r = dice(seed); (g.lineWidth = thick), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { (g.strokeStyle = cols[k % cols.length]), g.beginPath(); let a = x + w * r() * 0.8, b = y + h * r(); g.moveTo(a, b); for (let i = 0; i < 5; i++) g.quadraticCurveTo(a + w * 0.12 * (r() - 0.3), b + h * 0.5 * (r() - 0.5), (a += w * 0.06 * (r() + 0.2)), (b = y + h * r())); g.stroke(); }
};
const slats = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
/** Fat pale letters with a black rim, seen as shapes only. */
const blobs = (g, x, y, w, h, n) => { for (let k = 0; k < n; k++) { const a = w / n; (g.fillStyle = '#c4beb6'), (g.strokeStyle = '#201d1c'), (g.lineWidth = 6), g.beginPath(), g.ellipse(x + a * (k + 0.5), y + h * (0.5 + 0.05 * (k % 2)), a * 0.54, h * 0.44, 0.15 * (k % 3) - 0.1, 0, 7), g.fill(), g.stroke(), g.beginPath(), g.moveTo(x + a * (k + 0.4), y + h * 0.4), g.lineTo(x + a * (k + 0.55), y + h * 0.68), g.stroke(); } };

/** A bent tube before a shop, against parking. */
const hoop = (f, u, a, o, col, band, top = -0.25) => [[f, u, u + 0.09, -1, top, o, o + 0.09, col], [f, u + a - 0.09, u + a, -1, top, o, o + 0.09, col], [f, u, u + a, top, top + 0.1, o, o + 0.09, col], ...(band ? [0.25, 0.65].map((k) => [f, u + a * k, u + a * (k + 0.14), top - 0.02, top + 0.12, o - 0.02, o + 0.11, band]) : [])];

const MARBLE = 0xb39c8f, TEAL = 0x92c6d2, PALE = 0xd9d4ca;
const FLOORS = [0, 1, 2, 3].map((k) => 4.75 + 3 * k);
function cleaning(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#7fa9ad'), f.addColorStop(0.35, '#c5bb9f'), f.addColorStop(1, '#cdbf9f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.save(), g.translate(w * 0.175, h * 0.4), g.rotate(-0.08); ['ΟΛΟΚΛΗΡΩΜΕΝΑ', 'ΣΥΣΤΗΜΑΤΑ', 'ΚΑΘΑΡΙΣΜΟΥ'].forEach((t, k) => says(g, t, 0, (k - 1) * h * 0.2, w * 0.29, 'plain', h * 0.17, '#b8453c')), g.restore();
  says(g, 'www.glasscleaning.gr', w * 0.17, h * 0.88, w * 0.3, 'plain', h * 0.12, '#34466b');
  says(g, 'GLASS', w * 0.5, h * 0.33, w * 0.3, 'slab', h * 0.4, '#c22f2b', 900), says(g, 'CLEANING', w * 0.5, h * 0.7, w * 0.32, 'slab', h * 0.34, '#273a78', 900);
  g.save(), g.translate(w * 0.83, h * 0.42), g.rotate(-0.08); ['Τα πάντα', 'για την', 'καθαριότητα'].forEach((t, k) => says(g, t, 0, (k - 1) * h * 0.21, w * 0.29, 'plain', h * 0.19, '#273a78')), g.restore();
}
function vonkas(g, w, h) { ground(g, w, h, '#cfcbd0'), says(g, 'KOSTIS VON KAS', w * 0.52, h * 0.52, w * 0.62, 'plain', h * 0.27, '#35343a'); (g.fillStyle = '#b5b1b7'); for (const x of [0.33, 0.66]) g.fillRect(w * x, 0, 2, h); }
function buckets(g, w, h) {
  ground(g, w, h, '#2b3336'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4b5c5e'), f.addColorStop(1, '#1b2023'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#b9c4bf'), g.fillRect(0, 0, w * 0.18, h), (g.fillStyle = '#8f9c98'); for (let y = 6; y < h; y += 9) g.fillRect(w * 0.08, y, w * 0.09, 3);
  const r = dice(5); for (let k = 0; k < 26; k++) (g.fillStyle = ['#2d6fb5', '#c33a32', '#e0b62c', '#3a3d42', '#cfd6d8', '#4aa3c9'][k % 6]), g.fillRect(w * (0.36 + 0.55 * r()), h * (0.6 + 0.26 * r()), 15 + 12 * r(), h * 0.12);
  (g.fillStyle = '#c8cfcd'); for (const x of [0, 0.18, 0.35, 0.67, 0.99]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h - 7, w, 7);
}
function fashion(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b9a81c'), f.addColorStop(0.4, '#7c6f16'), f.addColorStop(1, '#a89a20'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3a350f'), g.fillRect(w * 0.12, h * 0.22, w * 0.76, h * 0.6), (g.fillStyle = '#d8c832'), g.fillRect(0, h * 0.86, w, h * 0.14);
  const r = dice(9); for (let k = 0; k < 18; k++) (g.fillStyle = ['#6d2730', '#c9793a', '#2b2d33', '#b9b2a3'][k % 4]), g.fillRect(w * (0.14 + 0.7 * r()), h * 0.4, 9, h * (0.18 + 0.12 * r()));
  (g.strokeStyle = 'rgba(245,245,235,.8)'), (g.lineWidth = 2); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * (0.2 + 0.12 * k), h * 0.08), g.lineTo(w * (0.27 + 0.12 * k), h * 0.16), g.stroke();
  (g.fillStyle = 'rgba(30,30,34,.35)'), g.beginPath(), g.arc(w * 0.56, h * 0.57, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#26272b'), (g.lineWidth = 6), g.stroke(), says(g, 'KOSTIS VON KAS', w * 0.56, h * 0.76, h * 0.55, 'plain', h * 0.065, '#f1efe8');
  (g.fillStyle = '#d8dad4'); for (const x of [0, 0.18, 0.99]) g.fillRect(w * x, 0, 5, h);
}
function tagged(g, w, h) { ground(g, w, h, '#8f8074'); (g.fillStyle = '#7f7166'); for (let y = 0; y < h; y += 24) g.fillRect(0, y, w, 1); (g.fillStyle = '#a8966f'), g.fillRect(w * 0.1, h * 0.12, w * 0.75, h * 0.3), scrawl(g, w * 0.15, h * 0.2, w * 0.7, h * 0.4, 6, ['#8a4458', '#4f7a70', '#33302f'], 21, 1.5); }
function bars(g, w, h) { ground(g, w, h, '#14171a'); (g.fillStyle = '#2c3a2c'), g.fillRect(0, h * 0.1, w, h * 0.45), (g.fillStyle = '#30343c'); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 3, h); for (const x of [0, 0.33, 0.66]) g.fillRect(w * x, 0, 8, h); g.fillRect(0, h * 0.5, w, 5), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6); }

/** Balcony doors between the lit windows: dark glass beside a rolled shutter. */
const door = (g, w, h) => { slats(g, w, h, '#a9a7a2', '#8b8985', 6), (g.fillStyle = '#2d3336'), g.fillRect(w * 0.5, 0, w * 0.5, h), (g.strokeStyle = '#d5d2ca'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };

const glass = {
  name: 'ardittou-aristonikou glass', at: AT, seed: 5586, levels: 5, gf: 4.75, fh: 3, back: 0, first: 1, sun: true, paint: 0xcfc8bd, slab: [0.25, PALE],
  ring: [[-11.8, 15.8, 1], [-0.8, 10.1, 1], [6.3, 24.2, 0], [-2.7, 28.7, 2], [-5.2, 23.7, 2], [-8.8, 25.6, 2], [-10.6, 22.1, 0], [-9.0, 21.3, 0]],
  frames: { N: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[12.39, 'blind']], 1: [[15.79, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.75, 0, MARBLE, 0.4], ['M', 0, null, -0.8, 4.75, 0, 0x94867b, 0.5]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['N', 0.8, 11.6, y + 0.05, y + 2.4, 0.04, WINDOW, 0, 5, k + 1], ['M', 1, 15, y + 0.05, y + 2.4, 0.04, WINDOW, 0, 7, k + 1]]),
    ['M', 1.9, 3.3, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...FLOORS.flatMap((y) => [['N', -1.25, 12.3, y - 0.25, y + 0.2, 0, 1.25, PALE], ['M', 0, 15.7, y - 0.25, y + 0.2, 0, 1.25, PALE], ['N', -1.2, 12.25, y - 0.29, y - 0.25, 0, 1.2, TEAL], ['M', 0, 15.65, y - 0.29, y - 0.25, 0, 1.2, TEAL]]),
    ['N', -1.4, 12.39, 16.6, 16.95, 0, 1.4, PALE], ['M', 0, 15.7, 16.6, 16.95, 0, 1.4, PALE], ['N', -1.3, 12.3, 16.55, 16.6, 0, 1.3, TEAL], ['M', 0, 15.65, 16.55, 16.6, 0, 1.3, TEAL],
    ['N', 5.75, 6.3, -0.8, 4.4, 0, 0.2, MARBLE], ['N', 11.5, 12.3, -0.8, 4.4, 0, 0.2, MARBLE], ['N', 0, 0.4, -0.8, 2.7, 0, 0.2, MARBLE], ['M', 9.1, 9.65, -0.8, 4.4, 0, 0.15, MARBLE],
    ['M', 10, 10.9, 3.4, 4, 0, 0.35, 0xc9c8c2], ['M', 14, 14.9, 3.4, 4, 0, 0.35, 0xc9c8c2], ['N', 8.6, 9.4, 8, 8.55, 0, 0.35, 0xd5d4ce], ['N', 10.4, 11.2, 8, 8.55, 0, 0.35, 0xd5d4ce],
    ...hoop('N', 0.5, 1.5, 1.7, 0xd9ad24, 0x1f1f1f), ...hoop('N', 3.5, 1.6, 1.7, 0xd9ad24, 0x1f1f1f), ...hoop('N', 7, 2.3, 1.7, 0xd9ad24, 0x1f1f1f),
  ],
  rails: FLOORS.flatMap((y) => [['N', -1.22, 12.3, y + 0.2, 0.85, 1.2, 'bars', 0xe2dfd8], ['M', 0, 16.95, y + 0.2, 0.85, 1.2, 'bars', 0xe2dfd8]]),
  boards: [...FLOORS.flatMap((y) => [...[1, 2, 3, 4].map((k) => ['N', 0.8 + 2.16 * k - 0.5, 0.8 + 2.16 * k + 0.5, y + 0.2, y + 2.35, 0.07, 'door']), ...[1, 3, 4, 6].map((k) => ['M', 1 + 2 * k - 0.5, 1.5 + 2 * k, y + 0.2, y + 2.35, 0.07, 'door'])]), ['N', -0.4, 5.72, 2.78, 4.42, 0.3, 'cleaning', 0.1], ['N', 6.32, 11.45, 3.15, 4.38, 0.26, 'vonkas', 0.12], ['N', 0.45, 5.7, 0.1, 2.76, 0.08, 'buckets', 0.12], ['N', 6.35, 11.4, 0.1, 3.12, 0.08, 'fashion', 0.35], ['M', 3.5, 6.9, 0, 2.9, 0.05, 'tagged'], ['M', 7, 9.05, 0.2, 2.8, 0.06, 'bars'], ['M', 9.7, 15.4, 0.5, 3.1, 0.06, 'bars']],
  pictures: { door: [100, 160, door], cleaning: [612, 164, cleaning], vonkas: [512, 124, vonkas], buckets: [480, 243, buckets], fashion: [480, 287, fashion], tagged: [240, 205, tagged], bars: [300, 200, bars] },
  glows: [['N', 8.8, 1.2, 3, 2.8, 1.8, 0.8]],
  street: [['clear', 'N', 7.4, 5.2, 2, 'tree']],
};

const WHITE = 0xf5f3ee, SAND = 0xe6d2b4, UP = [0, 1, 2, 3].map((k) => 6.2 + 3.07 * k);
function rolled(g, w, h) { slats(g, w, h, '#8b898a', '#6a686a'); (g.fillStyle = '#5b595b'), g.fillRect(0, 0, w, h * 0.06), blobs(g, w * 0.05, h * 0.5, w * 0.9, h * 0.22, 4), blobs(g, w * 0.08, h * 0.73, w * 0.82, h * 0.22, 3); }
function wooden(g, w, h) {
  ground(g, w, h, '#c9b698'); const leaf = (a, b) => { (g.fillStyle = '#a5692c'), g.fillRect(w * a, h * 0.1, w * (b - a), h * 0.9), (g.fillStyle = '#33302c'), g.fillRect(w * a + 9, h * 0.16, w * (b - a) - 18, h * 0.7); };
  (g.fillStyle = '#a5692c'), g.fillRect(0, h * 0.1, w * 0.17, h * 0.9), leaf(0.17, 0.3), leaf(0.58, 0.72), leaf(0.72, 0.86), leaf(0.86, 1);
  (g.fillStyle = '#22252a'), g.fillRect(w * 0.31, h * 0.1, w * 0.2, h * 0.9), (g.strokeStyle = '#dcdad4'), (g.lineWidth = 2); for (let k = 0; k < 8; k++) g.beginPath(), g.moveTo(w * 0.31, h * (0.1 + 0.11 * k)), g.lineTo(w * 0.51, h * (0.21 + 0.11 * k)), g.moveTo(w * 0.51, h * (0.1 + 0.11 * k)), g.lineTo(w * 0.31, h * (0.21 + 0.11 * k)), g.stroke();
}
function alley(g, w, h) { ground(g, w, h, '#d6d4ce'), scrawl(g, 0, h * 0.15, w * 0.6, h * 0.7, 9, ['#26252a', '#26252a', '#8d5aa0'], 33, 4), scrawl(g, w * 0.55, h * 0.1, w * 0.42, h * 0.6, 6, ['#2c2b30', '#b0555c'], 8, 3); }

const white = {
  name: 'ardittou-aristonikou white', at: AT, seed: 5591, levels: 5, gf: 6.2, fh: 3.07, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.3, WHITE],
  ring: [[13.7, -1.8, 1], [36.7, -22.6, 1], [54.8, -31.2, 2], [65.2, -10.2, 0], [57.9, -6.8, 2], [55.8, -10.2, 2], [49.6, -7.0, 2], [50.6, -4.7, 2], [39.6, 2.9, 2]],
  frames: { W: { wall: 0 }, X: { wall: 1 }, L: { wall: 8 } },
  storeys: { 0: [[31.01, 'blind']], 8: [[26.32, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.2, 0, SAND], ['X', 0, null, -0.8, 6.2, 0, SAND], ['L', 0, null, -0.8, 6.2, 0, 0xd6d4ce, 0.5]],
  panes: [
    ['W', 0.4, 8.2, 0.1, 2.9, 0.05, BIG, OFFICE, 4], ['W', 8.8, 12.7, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['W', 0.4, 8.2, 3.68, 4.9, 0.05, SHOP, OFFICE, 4], ['W', 8.8, 12.7, 3.68, 4.9, 0.05, SHOP, OFFICE, 2], ['W', 13.3, 30.2, 3.68, 4.9, 0.05, SHOP, OFFICE, 10], ['X', 1, 19, 3.68, 4.9, 0.05, SHOP, OFFICE, 9], ['X', 1, 19, 0.1, 2.9, 0.05, BIG, OFFICE, 7],
    ...UP.flatMap((y, k) => [['W', 0.6, 12.4, y + 0.05, y + 2.45, 0.04, WINDOW, 0, 5, k + 1], ['W', 13.2, 27.6, y + 0.05, y + 2.45, 0.04, WINDOW, 0, 6, k + 1], ['L', 1.4, 2.8, y + 0.9, y + 2.2, 0.04, WINDOW, 0, 1, k + 1], ['L', 12, 14.6, y + 0.9, y + 2.2, 0.04, WINDOW, 0, 2, k + 1]]),
  ],
  boxes: [
    ['W', -0.2, 31, 2.95, 3.66, 0, 0.3, WHITE], ['W', -0.2, 31, 4.92, 5.9, 0, 0.3, WHITE],
    ...UP.flatMap((y) => [['W', 0, 28.3, y - 0.3, y + 0.15, 0, 1.5, WHITE], ['W', 28.24, 28.3, y + 0.15, y + 1.1, 0, 1.5, WHITE], ['W', 12.6, 12.8, y + 0.15, y + 2.77, 0, 1.4, 0xd8d3c9]]),
    ['W', 0, 31, 18.2, 18.63, 0, 1.5, WHITE], ['W', 12.2, 28.4, 20.9, 21.05, -4, 0.6, 0xd8c9ae], ...[12.3, 17.6, 22.9, 28.2].map((u) => ['W', u, u + 0.12, 18.5, 20.9, 0.3, 0.42, WHITE]),
    ...[0, 8.25, 12.75, 23, 28.6, 30.35].map((u) => ['W', u, u + 0.4, -0.8, 2.95, 0, 0.2, SAND]), ['W', 26.3, 28.6, 2.7, 2.95, 0, 0.32, 0x77767a],
    ...[21, 24.2, 26, 27.6, 29.7].flatMap((u) => hoop('W', u - 0.5, 1, 1.2, 0x2b2d2f, 0, -0.35)),
    ['L', 14, 15.6, 1, 1.9, 0, 0.45, 0xc6c4bd], ['L', 22.4, 23.6, 3.9, 4.7, 0, 0.45, 0xc6c4bd],
  ],
  rails: [...UP.map((y) => ['W', 0, 28.28, y + 0.15, 0.9, 1.46, 'bars', 0xf0eee8]), ['W', 0, 31, 18.63, 0.9, 1.46, 'bars', 0xf0eee8]],
  cloths: [['W', 3.6, 12.4, 11.9, 1.4, 0.7, 0x8d8a84]],
  boards: [...UP.flatMap((y) => [1, 2, 3, 4, 6.2, 7.2, 8.2, 9.2, 10.2].map((k) => ['W', 0.1 + 2.36 * k + (k > 5 ? 0.82 : 0), 1.2 + 2.36 * k + (k > 5 ? 0.82 : 0), y + 0.15, y + 2.4, 0.07, 'door'])), ['W', 26.42, 28.55, 0, 2.7, 0.06, 'rolled'], ['W', 29.02, 30.33, 0, 2.7, 0.06, 'rolled'], ['W', 19, 22.95, 0, 2.5, 0.06, 'wooden'], ['L', 14.5, 26, -0.2, 2, 0.05, 'alley'], ...[[1, 5.4], [11.7, 14.8], [18.2, 20.6], [23.8, 25.6]].map(([a, z]) => ['L', a, z, 1.9, 3.8, 0.07, 'grid'])],
  pictures: { door: [100, 160, door], rolled: [200, 254, rolled], wooden: [400, 253, wooden], alley: [560, 107, alley], grid: [150, 115, (g, w, h) => { ground(g, w, h, '#24221f'); (g.fillStyle = '#6b665c'); for (let x = 4; x < w; x += 13) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.4, w, 4); }] },
  street: [['clear', 'W', 0.1, 2.4, 1.5, 'tree'], ['clear', 'W', 25.8, 1, 1.5, 'tree'], ['clear', 'L', -3.8, 2.2, 1.5, 'tree'], ['orange', 'W', 0, 2.2, 1.1], ['orange', 'W', 8.8, 2, 0.9], ['bush', 'W', 24, 0.6, 0.9], ['bush', 'W', 25.5, 0.6, 0.8]],
};

const SLATE = 0x7d8992, CREAM = 0xcfc4a6, LIGHT = 0xe0d8c0, BANDS = [5, 8.25, 11.5, 14.75];
const logo = (g, x, y, s) => { (g.fillStyle = '#27477f'), g.fillRect(x, y, s * 0.8, s), (g.strokeStyle = '#eceff2'), (g.lineWidth = s * 0.12), g.beginPath(), g.moveTo(x + s * 0.12, y + s * 0.85), g.lineTo(x + s * 0.45, y + s * 0.15), g.lineTo(x + s * 0.66, y + s * 0.85), g.moveTo(x + s * 0.2, y + s * 0.68), g.lineTo(x + s * 0.62, y + s * 0.5), g.stroke(); };
const atese = (back, text, more) => (g, w, h) => { ground(g, w, h, back), logo(g, h * 0.08, h * 0.08, h * (more ? 0.62 : 0.84)); says(g, text, w * 0.62, h * (more ? 0.38 : 0.53), w * 0.62, 'slab', h * (more ? 0.3 : 0.42), '#3a4c70', 500); if (more) says(g, more, w * 0.56, h * 0.86, w * 0.8, 'plain', h * 0.16, '#33415f'); };
/** The glass lies so deep behind the parapets that by day it is one dark band. */
const shade = (n) => (g, w, h) => { ground(g, w, h, '#2a2c2e'); (g.fillStyle = '#4a5558'); for (let k = 0; k < n; k++) g.fillRect((w * (k + 0.1)) / n, h * 0.25, (w * 0.35) / n, h * 0.75); (g.fillStyle = '#6d5a44'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, 0, w, h * 0.08); };
function redshop(g, w, h) { ground(g, w, h, '#17191c'); (g.fillStyle = '#3f4d50'), g.fillRect(w * 0.05, h * 0.1, w * 0.38, h * 0.5), (g.fillStyle = '#4f1d1b'); for (const x of [0, 0.47, 0.6, 0.94]) g.fillRect(w * x, 0, w * 0.055, h); g.fillRect(0, 0, w, h * 0.05), g.fillRect(w * 0.47, h * 0.72, w * 0.5, h * 0.26), g.fillRect(0, h * 0.95, w, h * 0.05); }
function gate(g, w, h) { ground(g, w, h, '#15181f'); (g.strokeStyle = '#4b505a'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#23262e'); for (const x of [0, 0.48, 0.96]) g.fillRect(w * x, 0, w * 0.05, h); }
/** Parapets of cast stone run round the whole house, storey by storey; the lift keeps two of them from lying in one plane where they cross. */
const belt = (f, a, z, lift) => BANDS.flatMap((y) => [[f, a, z, y - 0.3 + lift, y + lift, 0, 1.4, 0xb3a88c], [f, a, z, y + lift, y + 0.95 + lift, 1.28, 1.4, CREAM], [f, a, z, y + 0.85 + lift, y + 1 + lift, 1.22, 1.48, LIGHT], [f, a, z, y - 0.05 + lift, y + 0.1 + lift, 1.4, 1.48, LIGHT]]);

const office = {
  name: 'ardittou-aristonikou atese', at: AT, seed: 3690, levels: 4, gf: 5, fh: 3.25, back: 0, first: 1, sun: false, paint: 0x8d7a5c, slab: [0.25, CREAM],
  ring: [[26.3, 19.1, 2], [21.6, 18.6, 2], [29.8, 35.0, 0], [22.4, 41.9, 1], [9.3, 14.5, 1], [13.9, 9.5, 1], [26.0, 10.3, 0]],
  frames: { A: { wall: 3 }, C: { wall: 4 }, K: { wall: 5 } },
  storeys: { 3: [[30.38, 'blind']], 4: [[6.79, 'blind']], 5: [[12.13, 'blind']] },
  plain: [['A', 0, 10, -0.8, 5, 0, SLATE], ['A', 10, null, -0.8, 5, 0, 0x5b5148], ['C', 0, null, -0.8, 5, 0, SLATE], ['K', 0, null, -0.8, 5, 0, SLATE, 0.3]],
  panes: [
    ['A', 10.4, 19.6, 0.1, 3.6, 0.05, BIG, SMALL, 4], ['C', 1.1, 3.7, 3.95, 4.65, 0.05, SHOP, OFFICE], ['C', 4.35, 6.15, 3.3, 4.4, 0.16, SHOP, OFFICE],
  ],
  boxes: [
    ...belt('C', -0.6, 7.7, 0), ...belt('A', -0.8, 30.3, 0.02), ...belt('K', 0, 12.7, 0.02),
    ...[6.7, 11.8, 16.9, 22, 27.1].map((u) => ['A', u, u + 0.6, 5, 14.4, 0.6, 1.2, CREAM]),
    ['A', 0.1, 8.6, 2.35, 4.4, 0, 0.35, 0x8f979e], ['A', 8.6, 9.6, -0.8, 4.7, 0, 0.3, 0x7f878d], ['K', 0, 12.1, 2.35, 3.7, 0, 0.2, 0x959ca1], ['K', 7, 8.1, 2.8, 3.6, 0.2, 0.85, 0x2a2b2d], ['K', 5.3, 6, 3, 3.5, 0.2, 0.6, 0x3a3b3d],
    ['C', 0.55, 3.8, 2.35, 3.9, 0, 0.18, 0x8f979e], ['C', 3.8, 4.3, -0.8, 4.7, 0, 0.3, 0xc3c9cd], ['C', 6.2, 6.7, -0.8, 4.7, 0, 0.3, 0xc3c9cd], ['C', 4.3, 6.2, 4.4, 4.7, 0, 0.3, 0xd3d6d8], ['C', 4.3, 6.2, 2.45, 3.3, 0, 0.24, 0xd3d6d8], ['C', 1.25, 2.35, 2.95, 4.35, 0.18, 0.34, 0x252a3a],
  ],
  rounds: [['C', 0.6, 0, 0.45, -0.8, 4.7, 0x8d98a0]],
  boards: [...[5, 8.25, 11.5].flatMap((y) => [['A', 0.1, 15.1, y, y + 2.93, 0.06, 'shade'], ['A', 15.1, 30.2, y, y + 2.93, 0.06, 'shade'], ['C', 0.1, 6.7, y, y + 2.93, 0.06, 'shadeC'], ['K', 0.1, 12, y, y + 2.93, 0.06, 'shade']]), ['C', 1.2, 3.7, 0, 2.3, 0.06, 'redshop', 0.1], ['C', 4.32, 6.18, 0, 2.42, 0.06, 'gate'], ['C', 4.4, 6.1, 2.6, 3.15, 0.27, 'sign'], ['C', -0.5, 2.3, 5.1, 5.95, 1.52, 'banner'], ['A', 0.7, 2.9, 2.9, 3.9, 0.38, 'firm'], ['A', 0.1, 8.5, 0, 2.3, 0.06, 'gates'], ['K', 6.5, 12, 0, 2.3, 0.06, 'gates']],
  pictures: { shade: [420, 82, shade(6)], shadeC: [200, 88, shade(3)], redshop: [250, 230, redshop], gate: [186, 242, gate], sign: [204, 66, atese('#c9ced3', 'ATESE S.A.')], banner: [280, 85, atese('#e4e6e6', 'ATESE S.A.')], firm: [220, 100, atese('#8f979e', 'ΑΤΕΣΕ Α.Ε.', 'ΤΕΧΝΙΚΗ ΕΤΑΙΡΕΙΑ')], gates: [420, 115, bars] },
  street: [['mulberry', 'C', 2.5, 3.8, 0.5], ['orange', 'K', 2.2, 1.6, 1], ['orange', 'K', 4.2, 1.6, 1], ['bush', 'K', 6, 1.2, 1], ...[1.4, 2.5, 3.6].map((u) => ['bush', 'C', u, 8.6, 0.7])],
};

const STONE = 0xcbac88, BUTTER = 0xe3cd93, GREY = '#85868a';
const steel = (seed, cols) => (g, w, h) => { ground(g, w, h, GREY), (g.fillStyle = '#a3aeac'), g.fillRect(0, 0, w, h * 0.27), (g.fillStyle = '#6d6e72'), g.fillRect(w * 0.5, 0, 2, h), g.fillRect(0, h * 0.27, w, 2), scrawl(g, w * 0.04, h * 0.45, w * 0.9, h * 0.45, 12, cols, seed, 3); (g.strokeStyle = '#3f3d3c'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
const stone = {
  name: 'ardittou-aristonikou stone', at: AT, seed: 5585, levels: 4, gf: 4.3, fh: 2.75, back: 0, first: 1, sun: false, paint: STONE, slab: [0.25, STONE],
  ring: [[-9.0, 21.3, 2], [-12.2, 23.1, 2], [-10.7, 25.4, 0], [-22.7, 33.5, 1], [-25.6, 24.0, 1], [-11.8, 15.8, 0]],
  frames: { S: { wall: 4 }, E: { wall: 3 } },
  storeys: { 4: [[16.05, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, STONE, 0.3], ['E', 0, null, -0.8, 4.3, 0, STONE, 0.3]],
  panes: [
    ...[0, 1].flatMap((k) => { const y = 4.3 + 2.75 * k; return [['S', 1.4, 4.4, y + 0.1, y + 2.2, 0.05, BIG, OFFICE, 2], ['S', 8.9, 10.4, y + 0.6, y + 2.1, 0.06, SHOP, OFFICE], ['S', 11.7, 14.9, y + 0.7, y + 2.1, 0.05, SHOP, OFFICE, 3]]; }),
    ...[1.2, 2.4, 3.6, 4.9].map((u) => ['S', u, u + 0.7, 9.95, 11.1, 0.05, SHOP, OFFICE]), ['S', 12.2, 12.95, 10.4, 11.5, 0.05, SHOP, OFFICE], ['S', 13.6, 14.4, 10.4, 11.5, 0.05, SHOP, OFFICE],
  ],
  boxes: [
    ['S', 6.1, 10.9, 4.3, 12.55, 0, 0.03, BUTTER], ...[...Array(20)].map((_, k) => 0.35 + 0.6 * k).flatMap((y) => [['S', 0, y < 4.3 ? 1.8 : 6.1, y, y + 0.03, 0, 0.025, 0x9d8263], ['S', y < 4.3 ? 14.75 : 10.9, 16, y, y + 0.03, 0, 0.025, 0x9d8263]]),
    ...[4.15, 6.9].flatMap((y) => [['S', 0.5, 4.8, y - 0.3, y + 0.3, 0, 1.2, STONE], ['S', 11.6, 15.3, y - 0.2, y + 0.9, 0, 1.1, STONE], ['S', 8, 10.9, y + 0.1, y + 0.8, 0, 0.7, BUTTER]]),
    ...[[0, 1], [1.8, 2.3], [4.2, 4.8], [5.6, 6.3]].map(([a, z]) => ['S', a, z, 12.55, 13.7, -0.3, 0, STONE]), ['S', 0, 6.3, 13.7, 14.05, -0.3, 0, STONE], ['S', 10.7, 16, 12.55, 13.3, -0.3, 0, STONE],
    ['S', 1.4, 2.9, 0.1, 1.2, 3.1, 4.1, 0x24553a], ['S', 3.6, 5.0, 0.1, 1.2, 3.4, 4.4, 0x2b4a3c], ['S', 1.35, 2.95, 1.2, 1.32, 3.05, 4.15, 0x1c3f2c], ['S', 3.55, 5.05, 1.2, 1.32, 3.35, 4.45, 0x22332b],
  ],
  rounds: [['S', 8.5, 0, 2.3, 12.1, 15.6, BUTTER, -90, 90], ['S', 8.5, 0, 2.34, 13.6, 14.8, 0, -62, 62, SHOP, 4, OFFICE, 1]],
  rails: [['S', 0.5, 4.8, 4.45, 0.75, 1.17, 'glass', 0xb7c4c0], ['S', 0.5, 4.8, 7.2, 0.75, 1.17, 'glass', 0xb7c4c0], ['S', 10.9, 16, 13.3, 0.6, -0.1, 'bars', 0x8f9294]],
  boards: [['S', 1.85, 4.9, 0.2, 3.75, 0.07, 'steelA'], ['S', 7, 8.8, 0, 3.7, 0.07, 'steelB'], ['S', 9.2, 11.2, 0, 4, 0.07, 'steelB'], ['S', 11.7, 14.7, 0, 4.05, 0.07, 'steelC']],
  pictures: { steelA: [244, 284, steel(3, ['#6f6a9c', '#2f7d68', '#7b77a5'])], steelB: [170, 330, steel(12, ['#4a5a9a', '#c4643c', '#d7dade'])], steelC: [260, 340, steel(27, ['#d9dbdd', '#3a393c', '#d9dbdd'])] },
  street: [['clear', 'S', 9, 5.5, 2, 'tree'], ['orange', 'S', 5.5, 2.9, 1.9], ['orange', 'S', 0.4, 2.3, 0.7], ['orange', 'S', 11.9, 2.6, 0.7], ['bush', 'S', 6.2, 2.7, 0.5], ['bollard', 'S', 8.6, 3.2], ['bollard', 'S', 10.9, 3.2]],
};

const OCHRE = 0xa67b3a, BROWN = 0x5d5046;
function mural(g, w, h) { ground(g, w, h, '#a83a35'), blobs(g, w * 0.02, 0, w * 0.5, h, 4), (g.fillStyle = '#1f1c1c'), g.fillRect(w * 0.53, h * 0.1, w * 0.12, h * 0.85), blobs(g, w * 0.6, h * 0.02, w * 0.36, h * 0.96, 3); }
function shutter(g, w, h) { slats(g, w, h, '#6b3f33', '#4c2a22', 6), (g.strokeStyle = '#3d2a22'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }
const yellow = {
  name: 'ardittou-aristonikou yellow', at: AT, seed: 5582, levels: 2, gf: 4.15, fh: 3.05, back: 0, first: 1, sun: false, paint: OCHRE, slab: [0.2, 0xb9a983], worn: 0.6,
  ring: [[-2.7, 28.7, 0], [6.3, 24.2, 1], [11.7, 35.8, 1], [2.3, 39.9, 0]],
  frames: { Y: { wall: 1 } },
  storeys: { 1: [[12.8, 'blind']] },
  plain: [['Y', 0, 9.3, -0.8, 4.15, 0, OCHRE, 0.6], ['Y', 9.3, null, -0.8, 4.15, 0, 0x83786a, 0.5]],
  panes: [['Y', 6.7, 8.1, 0.6, 3.1, 0.05, DOOR]],
  boxes: [
    ['Y', 0, 0.35, -0.8, 4, 0, 0.12, BROWN], ['Y', 0.35, 6.2, 3.55, 4, 0, 0.06, BROWN], ['Y', 6.2, 6.5, -0.8, 4, 0, 0.12, BROWN], ['Y', 8.4, 9.3, -0.8, 4, 0, 0.12, BROWN], ['Y', 6.5, 8.4, 3.4, 4, 0, 0.12, BROWN],
    ['Y', 6.3, 8.6, -0.8, 0.2, 0, 0.9, 0xb3a68f], ['Y', 6.5, 8.4, 0.2, 0.4, 0, 0.6, 0xb3a68f], ['Y', 6.5, 8.4, 0.4, 0.6, 0, 0.3, 0xb3a68f],
    ['Y', -0.9, 9.3, 3.98, 4.35, 0, 1.15, 0xa89468], ['Y', -0.9, 9.3, 4.5, 4.62, 1.05, 1.13, 0xc9b27c], ['Y', -0.9, 9.3, 7.1, 7.35, 0, 1.25, 0x857660], ['Y', 9.3, 12.8, 4.15, 7.3, 0, 0.9, 0x9c9282],
  ],
  rails: [['Y', -0.88, 9.3, 4.62, 0.75, 1.1, 'bars', 0x4a4038]],
  boards: [['Y', 0.4, 6.15, 0.8, 1.9, 0.05, 'mural'], ['Y', 1.9, 3.3, 2.05, 3.5, 0.05, 'shutter'], ['Y', 5, 6.15, 2.05, 3.5, 0.05, 'shutter'], ['Y', 9.9, 11.1, 2.3, 3.6, 0.05, 'shutter'], ['Y', 1.6, 3.1, 4.4, 6.5, 0.05, 'shutter'], ['Y', 5, 6.5, 4.4, 6.5, 0.05, 'shutter'], ['Y', 10.2, 11.8, 5.2, 6.7, 0.94, 'shutter'], ['Y', 0.6, 2.9, 0, 0.75, 0.05, 'cellar'], ['Y', 3.4, 6.1, 0, 0.75, 0.05, 'cellar'], ['Y', 9.7, 11.3, 0, 1.4, 0.05, 'cellar']],
  pictures: { mural: [575, 110, mural], shutter: [130, 140, shutter], cellar: [180, 60, bars] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_30': { 5586: glass, 3690: office, 5585: stone, 5582: yellow }, '18_30': { 5591: white } };
