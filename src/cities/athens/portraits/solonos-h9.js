// Σόλωνος 121, the beige block over a deep arcade with the T-shirt shop. Measured on Mapillary 728396691499605, 1313908319086147, 298496535622654 and 1349561818863723 (April 2022).
// The louvred office block with printflair is the next house to the left, 17_22/11401: cameras, heights and widths all agree on that, so there are no louvres here.
import { WINDOW, ground, says } from './draw.js';

const AT = [-159, -1055];
const BEIGE = 0x99866f, PALE = 0xaca08f, SOFFIT = 0x756c61, METAL = 0xd9d8d2;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, s, thick = 3) => {
  const r = dice(s); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  const n = Math.max(4, Math.round(w / h * 5)); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + w * (k - 1 + r()) / n, y + h * r(), x + (w * k) / n, y + h * r()); g.stroke();
};

function arcade(g, w, h) {
  const m = w / 8.5, Y = (y) => h - y * m; ground(g, w, h, '#6d655b');
  const box = (a, b, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (b - a) * m, (hi - lo) * m));
  box(0, 5, 0, 4.1, '#17191a'), box(0.15, 1.5, 0.1, 3.9, '#3b3930'), box(1.65, 2.95, 0.1, 3.9, '#2b2a28'), box(3.1, 4.85, 0.1, 3.9, '#3d3a32');
  for (const [x, y, c] of [[0.3, 1.7, '#22262c'], [0.9, 1.6, '#4a2523'], [0.35, 0.9, '#6b6a62'], [0.95, 0.8, '#8a4b2a'], [3.3, 1.7, '#1f2226'], [3.8, 1.75, '#d0622b'], [4.3, 1.6, '#3a4450'], [3.4, 0.8, '#77725f'], [4.1, 0.75, '#1d1f22']]) box(x + 0.1, x + 0.4, y - 0.3, y + 0.25, c), box(x, x + 0.5, y + 0.08, y + 0.25, c);
  box(1.85, 2.75, 0.3, 1.9, '#8e2028'), box(2.1, 2.5, 0.9, 1.5, '#e6e0d6'), box(4.1, 4.75, 1.05, 1.4, '#d9b52c');
  for (const x of [0.8, 1.4, 3.5, 4.4]) (g.fillStyle = '#fff1c4'), g.beginPath(), g.moveTo(x * m, Y(2.75)), g.lineTo((x + 0.16) * m, Y(2.55)), g.lineTo((x - 0.16) * m, Y(2.55)), g.fill();
  (g.strokeStyle = '#d8d4ca'), (g.lineWidth = 3), g.beginPath(), g.arc(2.3 * m, Y(2.85), 0.45 * m, 0, 7), g.stroke(), g.beginPath(), g.arc(2.3 * m, Y(2.85), 0.24 * m, 0, 7), g.stroke();
  says(g, 'T-SHIRT', 2.3 * m, Y(2.95), 0.8 * m, 'plain', 0.17 * m, '#e4e0d6'), says(g, 'FACTORY', 2.3 * m, Y(2.75), 0.8 * m, 'plain', 0.17 * m, '#e4e0d6');
  box(5.2, 8.5, 4, 4.2, '#1b1a19'), box(5.5, 7.8, 2.85, 3.95, '#141516'), box(5.2, 8.1, 2.65, 2.78, '#9a8a75');
  says(g, '121', 6.9 * m, Y(2.52), m, 'plain', 0.2 * m, '#2a2623');
  box(5.7, 8, 0, 2.35, '#b9b09b'), box(5.8, 6.35, 0.15, 2.25, '#2c3032'), box(6.45, 7.35, 2.08, 2.28, '#33383a'), box(7.45, 7.9, 0.9, 2.28, '#33383a'), box(6.45, 7.35, 0.02, 2, '#d3caaf');
  for (const y of [0.8, 1.4, 1.9]) box(5.8, 6.35, y, y + 0.05, '#b9b09b');
  box(6.62, 6.82, 1.35, 1.65, '#3b3f3c'), box(6.98, 7.18, 1.35, 1.65, '#3b3f3c'), scrawl(g, 6.55 * m, Y(1.1), 0.7 * m, 0.5 * m, '#3f4a47', 7);
}
function right(g, w, h) {
  const m = w / 3.5, Y = (y) => h - y * m; ground(g, w, h, '#7a746b');
  (g.fillStyle = '#a39d90'), g.fillRect(1.3 * m, Y(3.7), 1.5 * m, 0.75 * m), (g.fillStyle = '#26282a'), g.fillRect(1.4 * m, Y(3.6), 0.8 * m, 0.55 * m);
  scrawl(g, 0.2 * m, Y(2.45), 1.2 * m, 0.35 * m, '#161616', 3, 4), scrawl(g, 1.7 * m, Y(2.45), 0.9 * m, 0.25 * m, '#161616', 5);
  (g.fillStyle = '#17161a'), g.beginPath(), g.ellipse(1.75 * m, Y(1.6), 1.6 * m, 0.42 * m, 0, 0, 7), g.fill();
  scrawl(g, 0.4 * m, Y(1.95), 2.7 * m, 0.65 * m, '#8d8a96', 11, 3), scrawl(g, 0.3 * m, Y(1.05), 2.9 * m, 0.5 * m, '#d3cfc6', 23, 5), scrawl(g, 0.3 * m, Y(1.05), 2.9 * m, 0.5 * m, '#1d1c1c', 23, 2);
  (g.fillStyle = '#7b4331'), g.fillRect(0, Y(0.35), w * 0.6, 0.12 * m);
}
function left(g, w, h) {
  const m = w / 3.5; ground(g, w, h, '#8a8378'), (g.fillStyle = '#1b1c1d'), g.fillRect(2.5 * m, 0.7 * m, 0.9 * m, h);
  g.save(), g.translate(1.6 * m, h - 2 * m), g.rotate(-Math.PI / 2), says(g, 't-shirt factory', 0, 0, 2.4 * m, 'plain', 0.36 * m, '#2b2826'), g.restore(), says(g, '121', 1.6 * m, h - 3.55 * m, m, 'plain', 0.28 * m, '#8e2d28');
}
const pillar = (posters) => (g, w, h) => {
  ground(g, w, h, '#a69b8b'); (g.fillStyle = 'rgba(90,78,64,.35)'); for (let y = 0; y < h; y += 95) g.fillRect(0, y, w, 2);
  if (posters) for (const [x, y, a, b, c] of [[0.1, 0.52, 0.6, 0.08, '#d9d6d0'], [0.15, 0.62, 0.7, 0.13, '#cbb9b4'], [0.12, 0.77, 0.5, 0.09, '#d5dade']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b), (g.fillStyle = 'rgba(60,50,50,.45)'), [0.2, 0.4, 0.6, 0.8].forEach((k) => g.fillRect(w * (x + 0.06), h * (y + b * k), w * (a - 0.15), 2));
  if (posters) scrawl(g, w * 0.5, h * 0.88, w * 0.4, 30, '#a5343c', 9), scrawl(g, w * 0.6, h * 0.47, w * 0.35, 18, '#2f8a8c', 13);
  else for (let k = 0; k < 12; k++) scrawl(g, w * (0.06 + 0.12 * (k % 3)), h * (0.33 + 0.05 * k), w * (0.5 + 0.09 * (k % 4)), 24, k < 6 ? '#24211f' : ['#8f4347', '#4b464a'][k % 2], 31 + k * 7, k < 6 ? 2.5 : 1.8), scrawl(g, w * 0.1, h * (0.335 + 0.05 * k), w * 0.6, 18, k < 6 ? '#24211f' : '#8f4347', 90 + k * 5, 2);
};
function mezzanine(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7d756b'), f.addColorStop(1, '#a29a8e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,222,214,.35)'), g.fillRect(w * 0.23, h * 0.35, w * 0.12, h * 0.65); (g.strokeStyle = 'rgba(225,220,210,.25)'), (g.lineWidth = 2), g.beginPath();
  for (let x = w * 0.6; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x, h); g.stroke();
  for (let k = 0; k <= 9; k++) (g.fillStyle = k > 3 && k < 7 ? '#5b4332' : '#6a5f50'), g.fillRect((w - 7) * k / 9, 0, 7, h); (g.fillStyle = '#4b4238'), g.fillRect(0, 0, w, 6);
  (g.fillStyle = '#e8e4da'), g.fillRect(w * 0.8, h * 0.3, w * 0.075, h * 0.4), says(g, 'ΠΩΛΕΙΤΑΙ', w * 0.8375, h * 0.5, w * 0.068, 'plain', 14, '#a5343c');
}
function parapet(g, w, h) { ground(g, w, h, '#c6baa9'); scrawl(g, w * 0.44, h * 0.25, w * 0.46, h * 0.5, 'rgba(190,95,90,.3)', 17, 5); }
function shutters(g, w, h) { ground(g, w, h, '#4a3e34'); (g.fillStyle = 'rgba(20,16,14,.5)'), g.fillRect(0, 0, w, h * 0.35); }

const aircon = (u, y, o) => [['F', u, u + 0.9, y, y + 0.68, o, o + 0.38, 0xc9c5ba], ['F', u + 0.12, u + 0.66, y + 0.08, y + 0.6, o + 0.38, o + 0.4, 0x4c4d4b]];
const flats = {
  name: 'solonos-h9 beige', at: AT, seed: 11412, levels: 4, gf: 5.6, fh: 3.35, back: 0, first: 9, paint: BEIGE, slab: [0.2, BEIGE], worn: 0.75,
  ring: [[-5.7, 8.9, 0], [-8.2, 4.7, 2], [-17.2, 1.4, 2], [-12.9, -5, 0], [-7.5, -1.1, 0], [-2.4, -4.9, 1], [3, 4.1, 0]],
  frames: { F: { wall: 5 }, A: { wall: 5, from: [1, -3.5], to: [9.5, -3.5] }, L: { wall: 5, from: [1, 0], to: [1, -3.5] }, R: { wall: 5, from: [9.5, -3.5], to: [9.5, 0] } },
  storeys: { 5: [[10.54, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.75, 0, 0x6d655b], ['L', 0, null, -0.8, 4.75, 0, 0x8a8378], ['R', 0, null, -0.8, 4.75, 0, 0x7a746b]],
  panes: [
    ['F', 1.7, 3.9, 9.15, 11.4, 0.04, WINDOW, 0, 2, 2], ['F', 1.7, 3.9, 12.55, 14.8, 0.04, WINDOW, 0, 2, 3],
    ['F', 5.5, 8.9, 10, 11.4, 0.94, WINDOW, 0, 4, 2], ['F', 5.5, 8.9, 13.4, 14.6, 0.94, WINDOW, 0, 3, 3],
  ],
  boxes: [
    ['F', 0, 1, -0.8, 4.7, -3.45, 0, PALE], ['F', 9.5, 10.52, -0.8, 4.7, -3.45, 0, PALE], ['F', 0, 10.54, 4.7, 5.6, -0.35, 0.02, PALE],
    ['F', 1.1, 9.3, 5.62, 5.72, 0, 0.1, SOFFIT], ['F', 0, 10.54, 8.25, 8.4, 0, 0.12, 0x8f7e6a],
    ['F', 4.2, 9.3, 8.85, 15.55, 0, 0.9, BEIGE], ['F', 5.4, 9.3, 9.88, 9.98, 0.9, 1.02, PALE], ['F', 5.4, 9.3, 13.28, 13.38, 0.9, 1.02, PALE],
    ['F', 1, 4.2, 8.85, 9.3, 0, 1.7, BEIGE], ['F', 1, 4.2, 12.2, 12.65, 0, 1.7, BEIGE],
    ...[9.3, 12.65].flatMap((y) => [['F', 1, 4.2, y + 0.82, y + 0.9, 1.62, 1.7, METAL], ['F', 1, 1.06, y + 0.82, y + 0.9, 0, 1.62, METAL], ['F', 1, 1.05, y, y + 0.82, 0, 1.62, y < 10 ? 0x3d3d42 : 0xa9adb0], ...[1, 2.57, 4.12].map((u) => ['F', u, u + 0.08, y, y + 0.82, 1.63, 1.7, METAL])]),
    ['F', 0.7, 9.6, 15.55, 15.85, 0, 1.25, 0x8a8474], ['F', 0.12, 0.24, 0.3, 15.5, 0.02, 0.14, 0xcfcac0], ['F', 10.3, 10.42, 0.3, 15.5, 0.02, 0.14, 0xcfcac0],
    ...aircon(5.6, 9.5, 1.02), ...aircon(5.9, 13, 1.02), ...aircon(9.2, 5.05, 0.02),
  ],
  floors: [['F', [[0, 0], [10.54, 0], [10.54, -3.55], [0, -3.55]], 4.68, false, SOFFIT]],
  rails: [['F', 1.08, 4.12, 9.3, 0.82, 1.65, 'glass', 0x45454b], ['F', 1.08, 4.12, 12.65, 0.82, 1.65, 'glass', 0xb4babd]],
  boards: [
    ['A', 0, 8.5, 0, 4.66, 0.04, 'solonos-h9 arcade', 0.3], ['R', 0, 3.5, 0, 4.66, 0.04, 'solonos-h9 right'], ['L', 0, 3.5, 0, 4.66, 0.04, 'solonos-h9 left'],
    ['F', 0.26, 0.98, 0, 4.68, 0.03, 'solonos-h9 posters'], ['F', 9.52, 10.28, 0, 4.68, 0.03, 'solonos-h9 tags'],
    ['F', 1.2, 9.2, 6.4, 8.15, 0.04, 'solonos-h9 mezzanine'], ['F', 1.1, 9.2, 5.74, 6.38, 0.08, 'solonos-h9 parapet'],
    ['F', 5.5, 8.9, 11.42, 12.05, 0.93, 'solonos-h9 shutters'], ['F', 5.5, 8.9, 14.62, 15.3, 0.93, 'solonos-h9 shutters'],
  ],
  pictures: {
    'solonos-h9 arcade': [700, 384, arcade], 'solonos-h9 right': [330, 440, right], 'solonos-h9 left': [250, 333, left], 'solonos-h9 posters': [80, 520, pillar(true)], 'solonos-h9 tags': [84, 520, pillar(false)],
    'solonos-h9 mezzanine': [680, 149, mezzanine], 'solonos-h9 parapet': [480, 38, parapet], 'solonos-h9 shutters': [64, 12, shutters],
  },
  glows: [['A', 2.5, 1.2, 3, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 11412: flats } };
