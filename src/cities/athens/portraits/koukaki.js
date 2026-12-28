// Δημητρακοπούλου with Ζίννη in Κουκάκι. Measured on Mapillary 1213363193946363, 772452872468994, 3747307548904810 and 1326607329199923 (November 2025), and on 1308280322992735, 1604619033241717, 350551340224735
// and 517358593324305 (February 2022) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
// The four houses are cut out at the corner, and under each of them an arcade goes on in the line of the inner wall: that is why their ground floors stand on frames of their own.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1008, 1291];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const RED = '#a5141f';
/** The burger shop: red walls with windows that end round at the foot. what: [metres from the left, metres wide, 'window' or 'door'] */
const burgers = (wide, what, name) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y / 4.1) * h; ground(g, w, h, RED);
  const foot = (x, a, top, low) => { g.beginPath(), g.moveTo(x, Y(top)), g.lineTo(x + a, Y(top)), g.lineTo(x + a, Y(low) - a / 2), g.arc(x + a / 2, Y(low) - a / 2, a / 2, 0, Math.PI), g.closePath(); };
  for (const [u, a, kind] of what) {
    const x = u * m, b = a * m;
    if (kind === 'window') {
      foot(x, b, 3.5, 0.6), (g.fillStyle = '#8fc7cf'), g.fill(), foot(x + b * 0.2, b * 0.79, 3.45, 0.75), (g.fillStyle = '#191c20'), g.fill();
      (g.fillStyle = 'rgba(200,215,220,.22)'), g.fillRect(x + b * 0.45, Y(3.2), b * 0.14, m * 1.8), foot(x, b, 3.5, 0.6), (g.strokeStyle = '#f0eeea'), (g.lineWidth = m * 0.07), g.stroke();
    } else {
      (g.fillStyle = '#14161a'), g.beginPath(), g.moveTo(x, Y(0.1)), g.lineTo(x, Y(2.3)), g.arc(x + b / 2, Y(2.3), b / 2, Math.PI, 0), g.lineTo(x + b, Y(0.1)), g.fill();
      (g.strokeStyle = '#e2392f'), (g.lineWidth = m * 0.09), g.strokeRect(x + 3, Y(2.2), b / 2 - 4, 2.1 * m), g.strokeRect(x + b / 2 + 1, Y(2.2), b / 2 - 4, 2.1 * m), g.beginPath(), g.moveTo(x, Y(1.3)), g.lineTo(x + b, Y(1.3)), g.stroke();
      says(g, 'BURGERS', x + b / 2, Y(3.42), b, 'plain', m * 0.24, '#7d1219');
    }
    (g.fillStyle = '#2a1214'), g.fillRect(x - m * 0.28, Y(2.3), m * 0.1, m * 0.22);
  }
  if (name) says(g, 'Sam', name * m, Y(1.95), m, 'brush', m * 0.4, '#f6efe9'), says(g, 'BURGERS', name * m, Y(1.62), m * 0.7, 'plain', m * 0.13, '#f0a0a0');
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
function grocer(g, w, h) {
  ground(g, w, h, '#101a2c'), shade(g, 6, h * 0.2, w - 12, h * 0.72, '#1c2b40', '#0d1420'); const r = dice(4);
  for (let k = 0; k < 34; k++) (g.fillStyle = ['#8c3a2c', '#b98b3c', '#4f7a58', '#c9c3b4'][k % 4]), g.fillRect(w * (0.1 + 0.8 * r()), h * (0.6 + 0.1 * (k % 3)), 9, 8);
  (g.strokeStyle = 'rgba(150,165,180,.3)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, h * 0.2), g.lineTo(x + h * 0.8, h), g.moveTo(x + h * 0.8, h * 0.2), g.lineTo(x, h); g.stroke();
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.66, h * 0.42, w * 0.5, 'slab', h * 0.075, '#e6e3da'), (g.fillStyle = '#caa62c'), g.fillRect(0, h * 0.06, w, h * 0.09);
}

const CLAY = 0xa8987f, STONE = 0xbdb4a2, GREEN = 0x1c8a6c, WHITE = 0xd8d3c6;
const sam = {
  name: 'koukaki sam', at: AT, seed: 10369, levels: 6, gf: 4.1, fh: 3.05, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.2, 0xb9b1a2],
  ring: [[-31.5, -1.5, 2], [-30.4, -2.6, 2], [-34.9, -7.8, 0], [-26, -15.4, 1], [-14.2, -3, 1], [-17.4, 0, 1], [-15.1, 2.7, 1], [-23, 9.1, 0]],
  frames: { Z: { wall: 3 }, N: { wall: 4 }, M: { wall: 5 }, D: { wall: 6 }, A: { wall: 6, from: [0, -3.5], to: [10.15, -3.5] }, end: { wall: 6, from: [0, 0], to: [0, -3.5] } },
  storeys: { 3: [[0.4, 'blind'], [4.5, 'flats'], [7.1, 'blind'], [11.3, 'flats'], [13.4, 'blind'], [17.12, 'flats']], 4: [[4.39, 'blind']], 5: [[3.55, 'blind']], 6: [[0.5, 'blind'], [9.2, 'flats'], [10.17, 'blind']] },
  plain: [['Z', 0, 5.2, -0.8, 4.1, 0, 0x9c1420], ['Z', 5.2, null, -0.8, 4.1, 0, 0x8f8778], ['N', 0, null, -0.8, 4.1, 0, 0x9c1420], ['A', 0, 7, -0.8, 4.1, 0, WHITE], ['A', 7, null, -0.8, 4.1, 0, 0x9c1420], ['end', 0, null, -0.8, 4.1, 0, WHITE]],
  panes: [['Z', 5.6, 7.7, 0, 2.9, 0.05, DOOR], ['A', 2.6, 4.6, 0.3, 3, 0.05, BIG, OFFICE], ['A', 5, 6.6, 0, 2.7, 0.05, DOOR],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['N', 0.5, 3.5, 4.1 + 3.05 * k, 7.13 + 3.05 * k, 0.04, WINDOW, 0, 1, 1], ['Z', 4.55, 7.05, 4.1 + 3.05 * k, 7.13 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['Z', 11.35, 13.35, 4.1 + 3.05 * k, 7.13 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['Z', 0, 5.25, 3.72, 3.95, 0, 0.28, 0xb9402f], ['N', 0, 4.67, 3.72, 3.95, 0, 0.28, 0xb9402f],
    ...[[0.5, 1], [3.8, 4.4], [6.7, 7.2], [9.5, 10.15]].map(([a, z]) => ['D', a, z, -0.8, 4.1, -0.5, 0, STONE]), ['D', 0, 10.17, 3.75, 4.1, -0.3, 0, STONE],
    ['Z', 5.22, 5.55, -0.8, 4.1, 0, 0.12, STONE], ['Z', 7.75, 8.1, -0.8, 4.1, 0, 0.12, STONE], ['Z', 11.6, 12, -0.8, 4.1, 0, 0.12, STONE], ['Z', 16.7, 17.1, -0.8, 4.1, 0, 0.12, STONE],
    ['Z', -0.2, 17.12, 19.35, 19.6, 0, 0.6, 0xb9b1a2], ['N', 0, 4.6, 19.35, 19.6, 0, 0.6, 0xb9b1a2], ['M', 0, 3.55, 19.36, 19.59, 0, 0.55, 0xb9b1a2],
  ],
  floors: [['D', [[0, 0], [10.17, 0], [10.17, -3.55], [0, -3.55]], 4.08, false, 0x9b9488]],
  cloths: [['D', 0.7, 6.5, 6.98, 2.1, 1.5, GREEN], ['D', 6.7, 9.1, 6.98, 2.1, 1.5, 0x149a78], ['Z', 0.6, 4.4, 6.98, 2, 1.5, 0x149a78], ['Z', 7.3, 11.2, 6.98, 2, 1.4, 0x149a78], ['Z', 13.6, 16.9, 10, 1.5, 1, 0xc9c3b2], ['D', 0.7, 6.5, 13.1, 1.4, 0.5, 0x3d6b58]],
  hedges: [['A', 0.4, 2, 0.6, 1]],
  boards: [['N', 0.02, 4.37, 0.02, 3.72, 0.06, 'door'], ['Z', 0.02, 5.2, 0.02, 3.72, 0.06, 'side'], ['A', 7.05, 10.1, 0.02, 3.72, 0.06, 'bay'], ['Z', 8.15, 11.55, 0.1, 3.7, 0.06, 'grocer', 0.15], ['Z', 12.05, 16.65, 0, 3.5, 0.06, 'roller']],
  pictures: { door: [378, 334, burgers(4.35, [[0.1, 0.95, 'window'], [1.4, 1.2, 'door'], [2.95, 1.15, 'window']])], side: [440, 326, burgers(5.18, [[0.9, 1.1, 'window'], [3.4, 1.15, 'window']], 4)], bay: [202, 246, burgers(3.05, [[1.2, 0.9, 'window']])], grocer: [264, 273, grocer], roller: [230, 170, roller('#6f6a62', '#4c4843')] },
  glows: [['N', 2.2, 1.2, 3, 2.8, 1.8, 1.2], ['Z', 2.6, 1.2, 3, 2.8, 1.8, 1.2], ['Z', 9.8, 1.2, 2.4, 1.8, 1.9, 1.7]],
};

/** The empty shop on the corner: big dark panes with a shutter among them. */
const empty = (shut) => (g, w, h) => { ground(g, w, h, '#4b4d4b'); const n = 3, b = w / n; for (let k = 0; k < n; k++) shade(g, k * b + 5, h * 0.05, b - 10, h * 0.86, '#3a423f', '#181d20'), (g.fillStyle = 'rgba(210,220,215,.05)'), g.fillRect(k * b + b * 0.25, h * 0.05, b * 0.2, h * 0.86); if (shut) { (g.fillStyle = '#3d4038'), g.fillRect(b + 5, h * 0.2, b - 10, h * 0.76), (g.fillStyle = '#6f6a39'); for (let y = h * 0.23; y < h * 0.95; y += 8) g.fillRect(b + 9, y, b - 18, 3); } };
const vents = (g, w, h) => { ground(g, w, h, '#a89c86'); for (let y = 3; y < h - 8; y += 14) for (const x of [0.12, 0.56]) (g.fillStyle = '#5a5247'), g.fillRect(w * x, y, w * 0.32, 9); };
const navy = (g, w, h) => { ground(g, w, h, '#27324a'), shade(g, w * 0.08, h * 0.24, w * 0.84, h * 0.66, '#596878', '#232b37'), (g.fillStyle = '#d9b233'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.11); };

const TAN = 0xb3a68f, OCHRE = 0xa9782c, MARBLE = 0x64645f, CREAM = 0xc9bea6;
const tall = {
  name: 'koukaki ochre', at: AT, seed: 5672, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: TAN, slab: [0.22, 0xc0b7a6],
  ring: [[-1.3, -37.1, 2], [3.5, -32.2, 2], [10.3, -35.8, 0], [18.6, -23.2, 1], [7.2, -13.3, 1], [4.1, -16.8, 1], [-0.8, -12, 1], [-12.2, -27, 0]],
  frames: { E: { wall: 3 }, J: { wall: 4 }, K: { wall: 5 }, W: { wall: 6 }, A: { wall: 3, from: [0, -4.66], to: [15.1, -4.66] }, end: { wall: 3, from: [15.1, -4.66], to: [15.1, 0] } },
  storeys: { 3: [[0.3, 'blind'], [7.4, 'flats'], [14.8, 'flats'], [15.1, 'blind']], 4: [[4.68, 'blind']], 5: [[6.86, 'blind']], 6: [[0.6, 'blind'], [6.6, 'flats'], [12.6, 'flats'], [18.2, 'flats'], [18.84, 'blind']] },
  plain: [['W', 0, 5, -0.8, 4.3, 0, 0xcfc8b9], ['W', 5, null, -0.8, 4.3, 0, MARBLE], ['K', 0, null, -0.8, 4.3, 0, MARBLE], ['A', 0, null, -0.8, 4.3, 0, 0x8b8475], ['end', 0, null, -0.8, 4.3, 0, CREAM]],
  panes: [['W', 0.6, 2, 0, 2.4, 0.05, DOOR], ['W', 2.5, 4.2, 0.9, 2.6, 0.05, SHOP, CAFE], ['W', 8.7, 11.3, 0.1, 3, 0.05, BIG, SMALL], ['W', 11.8, 13.4, 0.1, 3, 0.05, SHOP, SMALL], ['A', 4.5, 6.8, 0.1, 2.9, 0.05, BIG, OFFICE], ['A', 7.5, 10.9, 0.1, 2.9, 0.05, BIG, PHARMACY, 2], ['A', 11.6, 14.3, 0.1, 2.9, 0.05, BIG, SMALL]],
  boxes: [
    ['W', 8.3, 18.9, 3.45, 3.95, 0, 0.3, OCHRE], ['K', -0.05, 6.1, 3.45, 3.95, 0, 0.3, OCHRE], ['W', 18.25, 18.86, -0.8, 3.45, 0, 0.1, 0x74746f], ['K', 0, 0.5, -0.8, 3.45, 0, 0.1, 0x74746f],
    ...[0.1, 3.6, 7.2, 10.8, 14.35].map((u) => ['E', u, u + 0.7, -0.8, 4.3, -0.65, 0, CREAM]), ['E', 0, 15.1, 3.9, 4.3, -0.3, 0, TAN], ['J', 0, 4.68, 3.95, 4.3, -0.25, 0, TAN],
    ['W', 0, 18.9, 19.55, 19.8, 0, 0.8, 0xc0b7a6], ['K', 0, 6.86, 19.56, 19.79, 0, 0.5, 0xc0b7a6], ['J', 0, 4.68, 19.55, 19.8, 0, 0.5, 0xc0b7a6], ['E', 0, 15.1, 19.55, 19.8, 0, 0.8, 0xc0b7a6],
  ],
  floors: [['E', [[0, 0], [15.1, 0], [15.1, -4.7], [0, -4.7]], 4.28, false, 0x8d8574]],
  rails: [['W', 0.4, 4.6, 0, 1.3, 2.1, 'bars', 0x2c958c]],
  cloths: [['W', 0.7, 6.4, 7.2, 2.2, 1.6, 0x2f6d58], ['W', 6.7, 12.4, 7.2, 2.2, 1.6, 0x2a6350], ['W', 12.8, 18, 7.2, 2.2, 1.6, 0x346f5b], ['W', 5.2, 11.6, 16.35, 1.5, 0.5, 0x1f4f9c], ['W', 12.8, 18, 13.3, 1.5, 0.3, 0xcac4b5], ['W', 9.6, 13.6, 3.9, 1.9, 1.2, 0xd2c6ac, 0.32], ['W', 0.3, 4.7, 3.2, 2.3, 0.5, 0x1b62ac], ['E', 7.6, 11.4, 10.2, 1.5, 1, 0x3f8f6e]],
  boards: [['W', 13.6, 18.2, 0.35, 3.4, 0.06, 'shut', 0.08], ['K', 0.55, 5.6, 0.35, 3.4, 0.06, 'open', 0.08], ['W', 5.2, 8.2, 0, 3.4, 0.06, 'navy', 0.1], ...[0, 1, 2, 3, 4].map((k) => ['K', 5.85, 6.5, 4.5 + 3.05 * k, 7.2 + 3.05 * k, 0.05, 'vents']),
    ['A', 0.9, 4, 0, 3.1, 0.06, 'roller'], ['A', 7.5, 10.9, 3, 3.6, 0.1, 'chemist', 0.8], ['A', 4.4, 6.9, 3, 3.5, 0.08, 'orange', 0.2]],
  pictures: { shut: [352, 233, empty(true)], open: [352, 211, empty(false)], navy: [202, 229, navy], vents: [40, 150, vents], roller: [160, 160, roller('#7c776d', '#57534b')], chemist: plate(300, 54, '#173a2a', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 38, '#4fe08a']]), orange: plate(200, 40, '#b4532e', [['ΣΙΔΕΡΩΤΗΡΙΟ', 0.54, 'plain', 24, '#f3e9dc']]) },
  glows: [['A', 9.2, 1.4, 3.4, 1.4, 2.8, 1.8], ['W', 10, 1.2, 2.8, 2.4, 1.8, 1.2]],
};

const HONEY = 0xe3cf9b, ORANGE = '#eda31f';
function laundry(g, w, h) { // the photographs on its wall show people at the machines: here there are only the machines
  ground(g, w, h, ORANGE); const p = [w * 0.03, h * 0.09, w * 0.83, h * 0.89]; shade(g, ...p, '#8f8d8a', '#55534f');
  (g.fillStyle = '#6e6b67'), g.fillRect(p[0], h * 0.42, p[2], 5); const drum = (x, y, r) => { (g.fillStyle = '#cfd0ce'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#26282b'), g.beginPath(), g.arc(x, y, r * 0.74, 0, 7), g.fill(), (g.fillStyle = 'rgba(170,195,205,.4)'), g.beginPath(), g.arc(x - r * 0.2, y - r * 0.2, r * 0.36, 0, 7), g.fill(); };
  for (let k = 0; k < 4; k++) drum(w * (0.3 + 0.16 * k), h * (0.25 + 0.012 * k), h * (0.085 + 0.008 * k)); for (let k = 0; k < 4; k++) drum(w * (0.14 + 0.2 * k), h * 0.6, h * 0.085), (g.fillStyle = '#d9d8d4'), g.fillRect(w * (0.07 + 0.2 * k), h * 0.46, w * 0.13, h * 0.025);
  (g.fillStyle = '#d3cfbe'), g.beginPath(), g.ellipse(w * 0.42, h * 0.84, w * 0.13, h * 0.06, 0, 0, 7), g.fill(), (g.fillStyle = '#3f9a93'), g.beginPath(), g.ellipse(w * 0.36, h * 0.8, w * 0.07, h * 0.045, 0.3, 0, 7), g.fill();
}
function wash(g, w, h) {
  ground(g, w, h, ORANGE), says(g, 'easywash', w * 0.5, h * 0.12, w * 0.8, 'plain', h * 0.13, '#1c4b86', 800), says(g, 'Self Service Laundry', w * 0.62, h * 0.215, w * 0.55, 'plain', h * 0.05, '#1c4b86');
  shade(g, w * 0.04, h * 0.3, w * 0.92, h * 0.62, '#5c5f60', '#2b2c2d'); for (let k = 0; k < 5; k++) (g.fillStyle = '#b9bbb9'), g.beginPath(), g.arc(w * (0.14 + 0.18 * k), h * 0.7, h * 0.075, 0, 7), g.fill(), (g.fillStyle = '#1e2022'), g.beginPath(), g.arc(w * (0.14 + 0.18 * k), h * 0.7, h * 0.055, 0, 7), g.fill();
  (g.fillStyle = '#d8d8d5'); for (let k = 0; k <= 3; k++) g.fillRect(w * (0.04 + 0.92 * (k / 3)) - 3, h * 0.3, 6, h * 0.3);
}
const inner = [0, 1, 2, 3, 4].map((k) => 4.8 + 3.1 * k);
const honey = {
  name: 'koukaki honey', at: AT, seed: 1183, levels: 6, gf: 4.8, fh: 3.1, back: 0, first: 1, sun: true, paint: HONEY, slab: [0.26, 0xdcd6c8],
  ring: [[40.8, 2.3, 0], [27.3, 12.9, 1], [13.2, -1.6, 1], [16.7, -4.4, 1], [14.3, -7, 1], [27.8, -17.3, 0], [39.4, -2.3, 2], [37.8, -1.1, 2]],
  frames: { V: { wall: 1 }, H: { wall: 2 }, I: { wall: 3 }, D: { wall: 4 }, A: { wall: 4, from: [0, -3.52], to: [17.2, -3.52] }, end: { wall: 4, from: [0, 0], to: [0, -3.52] } },
  storeys: { 1: [[0.9, 'blind'], [7.2, 'flats'], [13.4, 'flats'], [19.7, 'flats'], [20.23, 'blind']], 2: [[4.48, 'blind']], 3: [[3.54, 'blind']], 4: [[0.4, 'blind'], [8.6, 'flats'], [16.9, 'flats']] },
  plain: [['V', 0, null, -0.8, 4.8, 0, 0xd9c797], ['H', 0, null, -0.8, 4.8, 0, 0xe0ca92], ['A', 0, null, -0.8, 4.8, 0, 0xa79a7c], ['end', 0, null, -0.8, 4.8, 0, 0xcfc09a]],
  panes: [['V', 3.8, 7.6, 0.05, 2.5, 0.05, BIG, CAFE, 2], ['V', 14, 16.4, -0.2, 2.5, 0.04, WINDOW, 0, 1, 1], ['V', 16.6, 19, -0.2, 2.5, 0.04, WINDOW, 0, 1, 1], ...[3, 6.4, 9.8, 13.4].map((u) => ['V', u - 0.6, u + 2, 2.98, 4.78, 0.04, WINDOW, 0, 1, 2]), ['A', 1, 3.6, 0.1, 2.9, 0.05, BIG, SMALL], ['A', 7.6, 10.4, 0.1, 2.9, 0.05, BIG, OFFICE]],
  boxes: [
    ...[0.1, 4, 8.1, 12.2, 16.25].map((u) => ['D', u, u + 0.72, -0.8, 4.8, -0.65, 0, 0xcdbf9d]), ['D', 0, 16.98, 4.4, 4.8, -0.3, 0, HONEY], ['I', 0, 3.54, 4.45, 4.8, -0.25, 0, HONEY],
    ...inner.flatMap((y) => [['I', 0, 3.4, y - 0.02, y + 0.24, 0, 1.2, 0xdcd6c8], ['I', 0, 3.4, y + 0.3, y + 1, 1.12, 1.18, 0x9d9a8f]]),
    ['V', 2.2, 17.2, 2.74, 2.96, 0, 1, 0xdcd6c8], ['V', 9.4, 13.3, -0.6, 2.35, 0, 0.03, 0x2b2a28], ['V', 0.9, 3.3, -0.6, 2.5, 0, 0.05, 0x5b5f62], ['A', 12.4, 17.1, 3.95, 4.4, 0, 0.12, 0xeda31f],
    ['V', 0, 20.23, 20.3, 20.55, 0, 0.9, 0xdcd6c8], ['H', 0, 4.48, 20.31, 20.54, 0, 0.5, 0xdcd6c8], ['D', 0, 16.98, 20.3, 20.55, 0, 0.9, 0xdcd6c8], ['V', 0.02, 0.24, 4.8, 20.3, 0, 0.12, 0xcdbb8a],
  ],
  floors: [['D', [[0, 0], [17.1, 0], [17.1, -3.6], [0, -3.6]], 4.78, false, 0xb5a988]],
  rails: [['V', 2.25, 17.15, 2.96, 0.85, 0.96, 'bars', 0x76726a]],
  cloths: [['V', 0.9, 8.4, 2.7, 1.4, 0.35, 0xd9d6cc], ['V', 12.6, 17, 4.76, 1.4, 0.8, 0x4d6e60],
    ['V', 13.8, 19.4, 10.85, 1.6, 0.4, 0x17936f], ['V', 1.1, 3.4, 10.85, 1.6, 1, 0x129a76], ['V', 7.4, 13.2, 13.95, 1.6, 0.8, 0x18906d], ['V', 1.1, 7, 13.95, 1.5, 0.3, 0x159473], ['V', 1.1, 6.8, 17.05, 1.7, 1, 0x12997a], ['V', 7.4, 13.2, 17.05, 1.7, 0.9, 0x6fa88e], ['V', 13.8, 19.4, 17.05, 1.7, 1, 0x12957a], ['V', 1.1, 13.2, 20.15, 1.5, 0.4, 0x149a7c],
    ['D', 8.8, 16.7, 10.85, 1.6, 1, 0x0f9b7a], ['D', 0.6, 8.4, 10.85, 1.6, 0.6, 0x2a7f69], ['D', 8.8, 16.7, 17.05, 1.6, 0.9, 0x139272], ['D', 0.6, 8.4, 13.95, 1.5, 0.4, 0x3d7a66]],
  hedges: [['V', 4.2, 7.8, 2.2, 0.6]],
  boards: [['H', 0.04, 4.44, 0, 4.2, 0.06, 'machines', 0.08], ['A', 12.4, 17.1, 0, 3.95, 0.06, 'wash', 0.3], ['A', 4.4, 7, 0, 3.1, 0.06, 'roller'], ['H', 3.95, 4.42, 1.9, 2.8, 0.1, 'menu', 0.05]],
  pictures: { machines: [352, 334, laundry], wash: [370, 308, wash], roller: [160, 190, roller('#77736a', '#504d47')], menu: plate(110, 130, '#efece4', [['Δύο', 0.25, 'comic', 30, '#a2433c'], ['δεκάρες', 0.5, 'comic', 28, '#a2433c'], ['η οκά', 0.75, 'comic', 30, '#a2433c']]) },
  glows: [['A', 14.6, 1.6, 3.4, 3, 2.3, 1.3], ['V', 5.6, 1.4, 3, 2.8, 2, 1.2]],
};

function vintage(g, w, h) {
  ground(g, w, h, '#1d2326'); const r = dice(17); shade(g, 0, 0, w, h, '#5d6a68', '#2b3130');
  for (let k = 0; k < 7; k++) (g.strokeStyle = '#aebfba'), (g.lineWidth = 2), g.beginPath(), g.arc(w * (0.08 + 0.34 * r()), h * (0.42 + 0.3 * r()), 9 + 9 * r(), 0, 7), g.stroke();
  for (let k = 0; k < 34; k++) (g.fillStyle = ['#8f6a48', '#c7bda6', '#55695f', '#a5493a'][k % 4]), g.fillRect(w * r(), h * (0.55 + 0.33 * r()), 14 + 26 * r(), h * 0.14);
  (g.shadowColor = '#ff9d1e'), (g.shadowBlur = 12), says(g, 'VINTAGE', w * 0.66, h * 0.34, w * 0.32, 'plain', h * 0.085, '#ffb52e'), says(g, 'lovers', w * 0.68, h * 0.42, w * 0.26, 'brush', h * 0.1, '#ffb52e'), (g.shadowBlur = 0);
  (g.fillStyle = '#93a9bd'), g.fillRect(w * 0.47, 0, 7, h), g.fillRect(0, h * 0.95, w, h * 0.05), g.fillRect(0, 0, w, 6);
}
function gold(g, w, h) {
  ground(g, w, h, '#15120d'); shade(g, w * 0.02, h * 0.3, w * 0.44, h * 0.6, '#4b3a17', '#1d170c'); (g.fillStyle = '#c99a27'), g.fillRect(w * 0.485, 0, w * 0.03, h);
  says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w * 0.76, h * 0.17, w * 0.44, 'plain', h * 0.14, '#e8bf43'), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w * 0.24, h * 0.17, w * 0.44, 'plain', h * 0.1, '#e8bf43');
  for (let k = 0; k < 5; k++) (g.strokeStyle = '#d9ab36'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w * (0.6 + 0.08 * k), h * (0.62 + 0.05 * (k % 2)), 20, 13, 0.3 * k, 0, 7), g.stroke();
}
const ROSE = 0xe0b597, SKY = 0x9db3c8, BEIGE = 0xb9ae9c;
const rose = {
  name: 'koukaki rose', at: AT, seed: 11956, levels: 6, gf: 4.9, fh: 2.95, back: 0, first: 1, sun: true, paint: ROSE, slab: [0.24, 0xdca88e],
  ring: [[-10.5, 12, 1], [-6.5, 8.8, 1], [-4.7, 11, 1], [-0.9, 7.9, 1], [10.2, 21.4, 0], [2.3, 27.8, 0]],
  frames: { T: { wall: 0 }, X: { wall: 1 }, P: { wall: 2 }, Q: { wall: 3 }, A: { wall: 0, from: [0, -2.84], to: [5.12, -2.84] }, end: { wall: 0, from: [5.12, -2.84], to: [5.12, 0] } },
  storeys: { 0: [[5.12, 'flats']], 1: [[2.84, 'flats']], 2: [[4.9, 'flats']], 3: [[0.7, 'blind'], [9, 'flats'], [17.48, 'flats']] },
  plain: [['Q', 0, 9.8, -0.8, 4.9, 0, 0xd2a78b], ['Q', 9.8, null, -0.8, 4.9, 0, 0xa9bccd], ['P', 0, null, -0.8, 4.9, 0, SKY], ['A', 0, null, -0.8, 4.9, 0, 0x6d675e], ['end', 0, null, -0.8, 4.9, 0, BEIGE]],
  panes: [['Q', 7.4, 9.5, 0, 2.7, 0.05, DOOR], ['Q', 10.3, 13.9, 3, 4.6, 0.05, BIG, SMALL, 2], ['Q', 14.95, 16.9, 0.2, 4.5, 0.05, SHOP, SMALL], ['A', 0.4, 2.9, 0.1, 3.2, 0.05, BIG, SMALL], ['A', 3.3, 4.8, 0, 2.6, 0.05, DOOR], ['Q', 1.2, 2.7, 3, 4.6, 0.04, WINDOW, 0, 1, 1], ['Q', 4.2, 5.7, 3, 4.6, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['Q', 14.3, 14.9, -0.8, 4.85, 0, 0.25, SKY], ['Q', 16.95, 17.5, -0.8, 4.85, 0, 0.25, SKY], ['P', 0, 0.5, -0.8, 4.85, 0, 0.25, SKY], ['P', 4.35, 4.85, -0.8, 4.85, 0, 0.15, SKY], ['P', 0.5, 4.35, 3.9, 4.85, 0, 0.06, 0x8c9fb2],
    ['T', 0, 0.6, -0.8, 4.9, -0.6, 0, BEIGE], ['T', 4.5, 5.1, -0.8, 4.9, -0.6, 0, BEIGE], ['T', 0, 5.12, 4.55, 4.9, -0.3, 0, ROSE],
    ['Q', 0, 7, 2.7, 2.92, 0, 1, 0xdca88e], ['Q', 10.6, 11.5, 2.2, 2.8, 0, 0.35, 0xd6d6d0], ['Q', 12.2, 13.1, 2.2, 2.8, 0, 0.35, 0xd6d6d0],
  ],
  floors: [['T', [[0, 0], [5.12, 0], [5.12, -2.9], [0, -2.9]], 4.88, false, 0xb79a84]],
  rails: [['Q', 0.05, 6.95, 2.92, 0.9, 0.96, 'bars', 0xd8cfc6]],
  cloths: [['Q', 0.3, 7, 4.8, 1.5, 0.7, 0x2f6a53], ['Q', 1, 8.6, 10.65, 1.6, 0.8, 0x2c6d56], ['Q', 9.4, 17, 13.6, 1.5, 0.5, 0x39413d], ['Q', 1, 8.6, 16.5, 1.5, 0.4, 0x2f7a60]],
  boards: [['P', 0.52, 4.33, 0, 3.9, 0.07, 'vintage', 0.5], ['Q', 0.1, 6.9, 0, 2.6, 0.06, 'gold', 0.3]],
  pictures: { vintage: [340, 340, vintage], gold: [546, 207, gold] },
  glows: [['P', 2.4, 1.2, 3.2, 3, 2, 1], ['Q', 3.5, 1.3, 3, 2.8, 2.1, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_32': { 10369: sam, 5672: tall, 11956: rose }, '14_32': { 1183: honey } };
