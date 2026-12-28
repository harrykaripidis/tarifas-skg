// The health centre at the west end of papagou-h3. From Mapillary 766512525101117 (March 2023), 156932773686905 and 146814254399589 (August 2022).
// The photographs, laid on the wall of the map, come out about a fifth too large (an air conditioner 1 m wide, a facade of 33 m on a wall of 27): all is measured by the wall between its drainpipes.
import { ground, says } from './draw.js';

const AT = [2331, -510];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xf0dcbc, TRIM = 0xf2e7d0, SLATE = 0x5c5e60, PIPE = 0xcfc4b0;

const shutter = (g, w, h) => { ground(g, w, h, '#b98a7c'); (g.fillStyle = '#9a6d62'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = '#e6dcc8'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
// Painted, because the window of the shader keeps a wide margin of wall and these fill their row from band to band.
const glass = (n) => (g, w, h) => {
  ground(g, w, h, '#eeebe3'); const b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h); f.addColorStop(0, '#6d8dab'), f.addColorStop(0.55, '#3b5268'), f.addColorStop(1, '#232e39'), (g.fillStyle = f), g.fillRect(k * b + 6, 7, b - 12, h - 14); }
};
/** Rust-red shutters sprayed over: strokes only, no words. */
const sprayed = (seed) => (g, w, h) => {
  ground(g, w, h, '#6e2f28'); (g.fillStyle = '#57231e'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2);
  const r = dice(seed); (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (let k = 0; k < 7; k++) {
    const x = w * (0.09 + 0.12 * k), y = h * (0.22 + 0.08 * r()); g.beginPath(), g.moveTo(x, y), g.lineTo(x + w * 0.02 * r(), h * (0.78 + 0.1 * r()));
    if (k % 3) g.moveTo(x, y), g.quadraticCurveTo(x + w * 0.13, h * (0.3 + 0.2 * r()), x + w * 0.02, h * 0.55), g.lineTo(x + w * 0.1, h * 0.82);
    else g.lineTo(x + w * 0.09, h * (0.72 + 0.1 * r())), g.lineTo(x + w * 0.08, h * 0.3);
    (g.strokeStyle = '#1d1b1b'), (g.lineWidth = 21), g.stroke(), (g.strokeStyle = '#c9c7c1'), (g.lineWidth = 12), g.stroke();
  }
};
const posters = (seed) => (g, w, h) => {
  ground(g, w, h, '#5c5e60'); const r = dice(seed), c = ['#d9d6cc', '#c8b48e', '#b9c3c8', '#d8cf9a', '#b5614a', '#e4e2dc'];
  for (let k = 0; k < 16; k++) { const x = w * 0.6 * r(), y = h * 0.82 * r(), a = w * (0.3 + 0.2 * r()), b = a * 1.3; (g.fillStyle = c[k % 6]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(40,40,45,.45)'); for (let n = 1; n < 5; n++) g.fillRect(x + 3, y + (b * n) / 5, a * (0.4 + 0.4 * r()), 2); }
};
const unit = (g, w, h) => { ground(g, w, h, '#dedcd4'); (g.fillStyle = '#34373a'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.4, 0, 7), g.fill(); (g.strokeStyle = '#8d8f8e'), (g.lineWidth = 2); for (let k = 1; k < 5; k++) g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.09 * k, 0, 7), g.stroke(); };
function health(g, w, h) {
  ground(g, w, h, '#eeecea'), (g.strokeStyle = '#b9b7b4'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h);
  (g.strokeStyle = '#b23a6c'), (g.lineWidth = 9), g.beginPath(), g.arc(w * 0.16, h * 0.4, h * 0.15, 0.2, 5.2), g.stroke(), (g.fillStyle = '#b23a6c'), g.beginPath(), g.arc(w * 0.16, h * 0.32, h * 0.07, 0, 7), g.fill();
  says(g, 'ΚΕΝΤΡΟ', w * 0.52, h * 0.28, w * 0.5, 'plain', h * 0.2, '#b23a6c'), says(g, 'ΥΓΕΙΑΣ', w * 0.5, h * 0.5, w * 0.46, 'plain', h * 0.2, '#b23a6c');
  (g.fillStyle = '#b4889b'), g.fillRect(w * 0.08, h * 0.74, w * 0.62, 5), (g.fillStyle = '#4b5d86'), g.fillRect(w * 0.83, h * 0.66, w * 0.09, h * 0.16);
}
function efka(g, w, h) {
  ground(g, w, h, '#f1f1ef'); const x = w * 0.2, y = h * 0.5, r = h * 0.33;
  ['#d8432f', '#e98a2c', '#3c9a5f', '#2f7fc0', '#3a4f9a', '#8a3f86'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.moveTo(x, y); for (const n of [k, k + 1]) g.lineTo(x + r * Math.sin((n * Math.PI) / 3), y - r * Math.cos((n * Math.PI) / 3)); g.fill(); });
  says(g, 'ΕΦΚΑ', w * 0.63, h * 0.52, w * 0.55, 'plain', h * 0.44, '#3b4a63');
}
function gate(g, w, h) {
  ground(g, w, h, '#1c1d1f'); (g.fillStyle = '#4a4742'); for (let x = 4; x < w; x += 15) g.fillRect(x, 0, 3, h); for (const y of [0, 0.24, 0.62, 0.97]) g.fillRect(0, h * y, w, 7); g.fillRect(w * 0.48, 0, 10, h);
  (g.fillStyle = '#dedcd5'), g.fillRect(w * 0.52, h * 0.36, w * 0.13, h * 0.14), g.fillRect(w * 0.54, h * 0.53, w * 0.09, h * 0.12);
  (g.strokeStyle = '#b9b53a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.42, h * 0.88); for (let k = 1; k < 12; k++) g.lineTo(w * (0.42 + 0.045 * k), h * (k % 2 ? 0.78 : 0.92)); g.stroke();
}
function cabin(g, w, h) {
  ground(g, w, h, '#dfe0dc'); (g.fillStyle = '#bfc1bd'); for (let x = 0; x < w; x += 24) g.fillRect(x, 0, 2, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8);
  const [x, y, a, b] = [w * 0.42, h * 0.2, w * 0.32, h * 0.36]; (g.fillStyle = '#34383a'), g.fillRect(x, y, a, b), g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(), (g.strokeStyle = '#eceae4'), (g.lineWidth = 3), g.beginPath();
  for (let k = -b; k < a; k += 14) g.moveTo(x + k, y), g.lineTo(x + k + b, y + b), g.moveTo(x + k + b, y), g.lineTo(x + k, y + b); g.stroke(), g.restore(), g.strokeRect(x, y, a, b);
}

const L = 26.79, IN = -4, GF = 3.8;
const BAYS = [0, 8.7, 17.4], ROW = [[0.5, 1.2], [1.6, 3.15], [3.6, 4.3], [4.7, 5.45], [5.9, 7.45], [7.9, 8.6]];
const holes = BAYS.flatMap((b) => ROW.map(([a, z]) => [b + a, b + z]));
// Which shutters are up is as in the newest photograph.
const UP = new Set([1, 3, 4, 6, 7, 9, 10, 11, 12, 13]);
const PILLARS = [0.02, 3.95, 8.1, 12.4, 16.75, 21.05, 25.5];
const UNITS = [1.45, 5.75, 8.95, 14.8, 17.65, 25.1];
const health31393 = {
  name: 'papagou-h3 health', at: AT, seed: 31393, levels: 3, gf: GF, fh: 3.8, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, TRIM], worn: { N: 0.12 },
  ring: [[13.3, 42.3, 0], [13.4, 56.9, 1], [-14.6, 60.9, 0], [-14.3, 45.9, 2], [0, 43.9, 2], [-0.1, 41.4, 2], [-5.8, 41.9, 2], [-5.7, 22.2, 2], [-0.1, 22.1, 2], [0, 17.3, 2], [-13.9, 17.4, 0], [-13.7, -0.3, 1], [13.1, 0.4, 0], [13.2, 17.6, 2], [6.7, 17.4, 2], [6.8, 42.9, 2]],
  frames: { N: { wall: 11 }, B: { wall: 1 }, A: { wall: 11, from: [0, IN], to: [L, IN] }, left: { wall: 11, from: [0, 0], to: [0, IN] }, right: { wall: 11, from: [L, IN], to: [L, 0] } },
  storeys: { 11: [[L, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0xb5a685, 0.4], ['left', 0, null, -0.8, GF, 0, 0xb5a685, 0.4], ['right', 0, null, -0.8, GF, 0, 0xb5a685, 0.4], ['B', 0, null, -0.8, GF, 0, CREAM]],
  boxes: [
    ...PILLARS.map((u) => ['N', u, u + 0.6, -0.8, 3.4, -0.9, -0.02, SLATE]), ['N', 0, L, 3.35, GF, -0.35, 0, CREAM],
    ...[4.6, 6.12, 8.4, 9.82].map((y) => ['N', 0.2, L - 0.2, y, y + 0.08, 0, 0.09, TRIM]), ['N', 0, L, 11.2, 11.5, 0, 0.4, TRIM],
    ...[0.03, 8.72, 17.42].map((u) => ['N', u, u + 0.12, -0.1, 11.2, 0, 0.13, PIPE]),
    ...UNITS.map((u) => ['N', u, u + 0.85, 3.95, 4.55, 0.1, 0.45, 0xd5d3ca]), ['A', 13.9, 14.7, 2.9, 3.4, 0, 0.35, 0xd5d3ca],
    ['N', 10.5, 12.5, 6.55, 7.75, 0, 0.18, 0xd9d6d0], ['A', 0, 21.7, -0.8, 1, 0, 0.03, 0x54443a], ['N', 16.95, 19.6, -0.2, 2.35, -3.2, -1.2, 0xdfe0dc],
  ],
  floors: [['N', [[0, 0], [L, 0], [L, IN], [0, IN]], 3.6, false, 0x857b69]],
  rails: [['N', 0.05, L - 0.05, 11.5, 0.9, 0.2, 'bars', 0xd9d0bd]],
  boards: [
    ...holes.map(([a, z]) => ['N', a, z, 8.48, 9.82, 0.05, z - a > 1 ? 'pair' : 'single']), ...holes.filter((_, k) => UP.has(k)).map(([a, z]) => ['N', a, z, 4.68, 6.12, 0.05, z - a > 1 ? 'pair' : 'single']),
    ...holes.filter((_, k) => !UP.has(k)).map(([a, z]) => ['N', a, z, 4.7, 6.1, 0.05, 'shutter']),
    ...[[0.8, 3.8, 'one'], [4.6, 7.9, 'two'], [8.45, 11.4, 'one'], [12.2, 15.4, 'two'], [16.6, 19.8, 'one']].map(([a, z, p]) => ['A', a, z, 1.1, 2.85, 0.05, p]), ['A', 21.9, 24.9, 0, 2.95, 0.06, 'gate'],
    ['N', 10.53, 12.47, 6.58, 7.72, 0.2, 'health'], ['N', 22.8, 24.05, 3.6, 4.1, 0.08, 'efka'], ['N', 17, 19.55, 0, 2.3, -1.17, 'cabin'],
    ...UNITS.map((u) => ['N', u + 0.02, u + 0.83, 3.97, 4.53, 0.47, 'unit']),
    ...PILLARS.map((u, k) => ['N', u + 0.03, u + 0.57, 0.7, 2.4, 0.01, k % 2 ? 'bills' : 'notes']),
  ],
  pictures: { pair: [150, 130, glass(2)], single: [70, 130, glass(1)], shutter: [120, 110, shutter], one: [330, 180, sprayed(7)], two: [330, 180, sprayed(23)], gate: [300, 295, gate], health: [230, 135, health], efka: [150, 60, efka], cabin: [255, 230, cabin], unit: [90, 62, unit], bills: [70, 220, posters(5)], notes: [70, 220, posters(31)] },
  street: [['scooter', 'N', 18.6, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_25': { 31393: health31393 } };
