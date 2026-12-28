// 3ης Σεπτεμβρίου with Καποδιστρίου: the supermarket block and the Red Cross station. Measured on Mapillary 1083439199300714, 227522120196648, 602747195334382 and 1001146257750236 (July 2023), 283934507505909 (June 2023),
// and on 875067913892826, 1416713505456591, 496344385610044, 560043471999212 and 913970582699282 (April 2022) for what trees and cars hid later.
import { ground, says } from './draw.js';

const AT = [-543, -1233];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const NAVY = '#1b2358', SIGN = '#f1eee9', YELLOW = '#f2d21c';

/** The name of the shop: blue letters in a thick yellow glow. */
const galaxy = (g, x, y, wide, size) => {
  says(g, 'Γαλαξίας', x, y, wide, 'comic', size, YELLOW, 800);
  (g.strokeStyle = YELLOW), (g.lineWidth = size * 0.36), (g.lineJoin = 'round'), g.strokeText('Γαλαξίας', x, y, wide), (g.fillStyle = '#1c50a4'), g.fillText('Γαλαξίας', x, y, wide), (g.strokeStyle = '#1c50a4'), (g.lineWidth = size * 0.05), g.strokeText('Γαλαξίας', x, y, wide);
};
const discount = (g, x, y, wide, size) => {
  says(g, 'Discount', x, y - size * 0.45, wide, 'plain', size, '#b3202e', 800), says(g, 'MARKET', x + wide * 0.16, y + size * 0.62, wide * 0.6, 'plain', size * 0.55, '#b3202e', 800);
  (g.strokeStyle = '#2b62ab'), (g.lineWidth = size * 0.1), g.beginPath(), g.moveTo(x - wide * 0.48, y + size * 0.35), g.quadraticCurveTo(x, y - size * 0.05, x + wide * 0.48, y + size * 0.12), g.stroke();
};
function fruit(g, x, y, w, h, s) {
  (g.fillStyle = '#40602c'), g.fillRect(x, y, w, h); const r = dice(s);
  for (let k = 0; k < 46; k++) (g.fillStyle = ['#c8372b', '#e0a02a', '#6fa338', '#d9cf4a', '#8c2f4a', '#e6e0cc'][k % 6]), g.beginPath(), g.arc(x + w * (0.08 + 0.84 * r()), y + h * (0.1 + 0.82 * r()), Math.min(w, h) * (0.05 + 0.05 * r()), 0, 7), g.fill();
}
function bread(g, x, y, w, h, s, back = '#4a2f22') {
  (g.fillStyle = back), g.fillRect(x, y, w, h); const r = dice(s);
  for (let k = 0; k < 15; k++) (g.fillStyle = ['#c98a45', '#dba964', '#a9652f', '#e8c991'][k % 4]), g.beginPath(), g.ellipse(x + w * (0.18 + 0.64 * r()), y + h * (0.42 + 0.42 * r()), w * 0.15, h * 0.075, r() * 2 - 1, 0, 7), g.fill();
}
function offer(g, x, y, w, h) {
  (g.fillStyle = '#2168b4'), g.fillRect(x, y, w, h), says(g, 'Έτοιμα γεύματα', x + w / 2, y + h * 0.12, w * 0.85, 'plain', h * 0.1, '#f3f3ee');
  for (let k = 0; k < 4; k++) { const a = x + w * (0.07 + 0.45 * (k % 2)), b = y + h * (0.23 + 0.38 * (k >> 1)); (g.fillStyle = '#ece4d2'), g.fillRect(a, b, w * 0.41, h * 0.33), (g.fillStyle = k % 2 ? '#c46f35' : '#b5502c'), g.beginPath(), g.ellipse(a + w * 0.2, b + h * 0.17, w * 0.15, h * 0.1, 0, 0, 7), g.fill(); }
}
const teeth = (g, x, y, w, h, n) => { (g.fillStyle = '#24489a'), g.fillRect(x, y, w, h), (g.fillStyle = YELLOW); for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(x + (w * k) / n, y), g.lineTo(x + (w * (k + 1)) / n, y), g.lineTo(x + (w * (k + 0.5)) / n, y + h * 0.9), g.fill(); };
const scrawl = (g, x, y, w, h, col, s, n = 5, thick = 3) => {
  const r = dice(s); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let i = 0; i < 3; i++) g.quadraticCurveTo(a + b * r() * 1.2, y + h * r(), a + b * r(), y + h * r()); g.stroke(); }
};

function shopW(g, w, h) {
  ground(g, w, h, NAVY); const m = w / 10.6, Y = (y) => h - (y / 3) * h;
  for (const [a, b] of [[0.6, 2.9], [3.15, 6], [6.25, 9.4]]) (g.fillStyle = '#2c3a40'), g.fillRect(a * m, Y(2.75), (b - a) * m, 2.4 * m), (g.fillStyle = 'rgba(205,220,222,.18)'), g.fillRect((a + 0.2) * m, Y(2.7), (b - a) * m * 0.35, 2.3 * m);
  fruit(g, 0.65 * m, Y(1.6), 2.2 * m, 1.2 * m, 5), offer(g, 3.3 * m, Y(1.75), 1.3 * m, 1.3 * m), bread(g, 4.65 * m, Y(1.3), 1.3 * m, 0.9 * m, 8), bread(g, 6.3 * m, Y(2.1), 3.05 * m, 1.7 * m, 12, '#8d6b46');
  (g.fillStyle = '#dfe6ea'), g.fillRect(3.4 * m, Y(2.6), 1 * m, 0.5 * m), g.fillRect(1.1 * m, Y(2.5), 0.9 * m, 0.5 * m);
  (g.fillStyle = '#6d6a66'), g.fillRect(0, 0, w, h * 0.05); for (let x = 0.6 * m; x < 9.4 * m; x += m * 0.16) g.fillRect(x, 0, 2, h * 0.13);
  scrawl(g, 9.65 * m, Y(2.3), 0.8 * m, 1 * m, '#aeb3c4', 9, 3, 2);
}
function shopN(g, w, h) {
  ground(g, w, h, NAVY); const m = w / 7.38, Y = (y) => h - (y / 3) * h;
  bread(g, 0.2 * m, Y(2.75), 1.5 * m, 2 * m, 3, '#3a2520'), bread(g, 1.75 * m, Y(2.75), 1.4 * m, 2 * m, 7, '#51332a'), fruit(g, 3.2 * m, Y(2.75), 1.7 * m, 2 * m, 11), offer(g, 4.95 * m, Y(2.75), 1.45 * m, 2 * m);
  says(g, 'Φρεσκοψημένα', 0.95 * m, Y(2.45), 1.3 * m, 'plain', 0.2 * m, '#f3ead8'), says(g, 'κάθε μέρα', 2.45 * m, Y(2.45), 1.2 * m, 'plain', 0.2 * m, '#f3ead8');
  teeth(g, 0.2 * m, Y(0.75), 6.2 * m, 0.65 * m, 9), (g.fillStyle = 'rgba(190,190,195,.55)'); for (let x = 0.2 * m; x < 6.4 * m; x += 0.15 * m) g.fillRect(x, Y(1.95), 1.5, 1.2 * m);
  scrawl(g, 6.6 * m, Y(2.1), 0.6 * m, 1.2 * m, '#7d2337', 4, 2, 3);
}
/** The hatch of the bakery under the canopy, with the dark door beside it. */
function hatch(g, w, h) {
  ground(g, w, h, NAVY); const m = w / 4.6, Y = (y) => h - (y / 3) * h;
  (g.fillStyle = '#12141c'), g.fillRect(0.15 * m, Y(2.6), 1.1 * m, 2.6 * m), (g.strokeStyle = '#3a3f55'), (g.lineWidth = 4), g.strokeRect(0.2 * m, Y(2.55), 1 * m, 2.5 * m);
  (g.fillStyle = '#2b2623'), g.fillRect(1.45 * m, Y(2.6), 2.6 * m, 1.6 * m), (g.fillStyle = '#d9d6cd'), g.fillRect(1.45 * m, Y(2.3), 2.6 * m, 0.28 * m);
  for (let k = 0; k < 7; k++) (g.fillStyle = ['#c98a45', '#a9652f', '#e0b877'][k % 3]), g.fillRect((1.55 + 0.35 * k) * m, Y(1.4), 0.28 * m, 0.24 * m);
  (g.fillStyle = '#8a8c90'); for (let x = 1.45 * m; x < 4.05 * m; x += 0.13 * m) g.fillRect(x, Y(2.75), 2, 0.4 * m);
  teeth(g, 1.45 * m, Y(1), 2.6 * m, 0.9 * m, 3);
}
const slats = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (tag) scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.45, tag, 21, 5, 6), scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.45, '#24303c', 22, 5, 2); };

const glass = (n) => (g, w, h) => {
  ground(g, w, h, '#c9cbcb'); const r = dice(91), b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b * 0.5, h), dim = r() < 0.4; f.addColorStop(0, dim ? '#3a4a55' : '#5f7f98'), f.addColorStop(1, '#1f2a33'), (g.fillStyle = f), g.fillRect(k * b + 2, 4, b - 4, h - 8); if (r() < 0.3) (g.fillStyle = 'rgba(214,214,206,.4)'), g.fillRect(k * b + 2, 4, b - 4, h * 0.3); }
};
const WHITE = 0xece8e4, MAUVE = 0xbdb3b4;
const row = (k) => [5.75 + 2.85 * k, 7.2 + 2.85 * k];
const market = {
  name: 'septemvriou-h4 market', at: AT, seed: 16846, levels: 7, gf: 4.6, fh: 2.85, back: 0, first: 9, paint: WHITE, slab: [0.1, WHITE],
  ring: [[6.8, 13.2, 1], [9, 1.4, 1], [13.6, 2.3, 1], [14, -0.6, 1], [27.1, 2, 0], [25, 13.3, 2], [21.9, 12.7, 2], [21.2, 16, 0]],
  frames: { W: { wall: 0 }, R: { wall: 1 }, T: { wall: 2 }, N: { wall: 3 } },
  storeys: { 0: [[10.6, 'blind'], [12, 'blind', { tint: 0xb9b6b1 }]], 1: [[4.69, 'blind', { tint: MAUVE }]], 2: [[2.93, 'blind', { tint: MAUVE }]], 3: [[13.36, 'blind', { tint: MAUVE }]] },
  plain: [['W', 0, 10.6, -0.8, 4.6, 0, 0x1b2358], ['W', 10.6, null, -0.8, 4.6, 0, 0x8d867d, 0.6], ['R', 0, null, -0.8, 4.6, 0, 0x1b2358], ['T', 0, null, -0.8, 4.6, 0, 0x1b2358], ['N', 0, 6, -0.8, 4.6, 0, 0xb5a893, 0.5], ['N', 6, null, -0.8, 4.6, 0, 0x1b2358]],
  boxes: [
    ['N', 0, 13.38, 4.6, 7.75, 0, 0.2, MAUVE], ['N', 12.65, 13.38, 7.75, 22.5, 0, 0.12, 0xd6cccc],
    ['W', 0, 10.6, 21.7, 22.5, -0.3, 0, WHITE], ['R', 0, 4.6, 21.7, 22.49, -0.3, 0, MAUVE], ['T', 0, 2.9, 21.7, 22.48, -0.3, 0, MAUVE], ['N', 0, 13.38, 21.7, 22.5, -0.3, 0, MAUVE],
    ['W', 10.6, 10.85, -0.8, 4.6, 0, 0.12, 0xc9c5be], ['W', 11.5, 11.98, -0.8, 4.6, 0, 0.1, 0x7d4a38],
    ['R', 0, 4.6, 2.98, 3.13, 0.06, 1.6, 0xb9c3c6], ['R', 0.05, 0.12, -0.2, 3.02, 1.45, 1.52, 0x2a3566], ['R', 4.45, 4.52, -0.2, 3.02, 1.45, 1.52, 0x2a3566],
    ['N', 0, 2.2, 3.1, 4.55, 0, 0.12, 0xd3cbbb], ['N', 2.9, 5.3, 2.75, 3.1, 0, 0.22, 0xe2ded5],
    ['N', 6.9, 8.2, 0.15, 1.25, 2.4, 3.4, 0x3f7a45], ['N', 6.85, 8.25, 1.25, 1.36, 2.35, 3.45, 0x356a3b], ['N', 8.5, 9.8, 0.15, 1.25, 2.4, 3.4, 0x2459a6], ['N', 8.45, 9.85, 1.25, 1.36, 2.35, 3.45, 0x1f4d92],
  ],
  boards: [
    ['W', 0, 10.6, 3, 4.55, 0.16, 'signW', 0.5], ['W', 0, 10.6, 0, 3, 0.05, 'shopW', 0.35], ['W', 10.9, 11.45, 0, 2.9, 0.05, 'dark'],
    ['N', 6, 13.38, 3, 4.55, 0.16, 'signN', 0.5], ['N', 6, 13.38, 0, 3, 0.05, 'shopN', 0.25], ['N', 0.05, 2.15, 0, 3.05, 0.05, 'dark'], ['N', 2.95, 5.25, 0, 2.75, 0.05, 'tagged'],
    ['R', 0, 4.6, 3.15, 4.55, 0.1, 'signR', 0.5], ['R', 0, 4.6, 0, 3, 0.05, 'hatch', 0.35], ['T', 0, 2.9, 3, 4.55, 0.1, 'signT', 0.5], ['T', 0.4, 2.6, 0.3, 2.7, 0.05, 'loaf', 0.2],
    ...[0, 1, 2, 3, 4, 5].flatMap((k) => [['W', 0.5, 10.2, ...row(k), 0.04, 'ribbon'], ['N', 0.4, 12.5, ...row(k), k ? 0.04 : 0.24, 'ribbon'], ...(k ? [['R', 0.1, 3.8, ...row(k), 0.04, 'three'], ['T', 0.5, 2.85, ...row(k), 0.04, 'three']] : [])]),
  ],
  pictures: {
    signW: [700, 102, (g, w, h) => { ground(g, w, h, SIGN), discount(g, w * 0.15, h * 0.5, w * 0.24, h * 0.42), galaxy(g, w * 0.65, h * 0.52, w * 0.6, h * 0.82); }],
    signN: [560, 118, (g, w, h) => { ground(g, w, h, SIGN), galaxy(g, w * 0.5, h * 0.52, w * 0.72, h * 0.74); }],
    signR: [420, 128, (g, w, h) => { ground(g, w, h, SIGN), galaxy(g, w * 0.5, h * 0.52, w * 0.86, h * 0.68); }],
    signT: [260, 139, (g, w, h) => { ground(g, w, h, SIGN), discount(g, w * 0.5, h * 0.5, w * 0.86, h * 0.36); }],
    shopW: [700, 198, shopW], shopN: [600, 244, shopN], hatch: [400, 261, hatch],
    loaf: [170, 186, (g, w, h) => { bread(g, 0, 0, w, h, 15), says(g, 'Φρέσκο ψωμί', w / 2, h * 0.16, w * 0.9, 'plain', h * 0.12, '#f3ead8'); }],
    ribbon: [560, 84, glass(9)], three: [210, 84, glass(3)],
    dark: [120, 160, slats('#4c4640', '#2d2925')], tagged: [220, 263, slats('#8f9594', '#666c6c', '#d6dbe2')],
  },
  street: [['mulberry', 'W', 5.9, 3.4, 0.7], ['mulberry', 'W', 10.4, 3.4, 0.9], ['mulberry', 'N', 5.6, 2.4, 0.9], ['bollard', 'W', 3.6, 3.7], ['bollard', 'W', 8.2, 3.7]],
  glows: [['W', 5, 1.4, 4, 3, 2.4, 1.2], ['R', 2.6, 1.3, 2.6, 2.4, 2, 1.2]],
};

const OCHRE = 0xb5a382, WALL = '#b5a382', BELT = 0xc2ab82, STONE = 0xd9d3c8;
/** Fat letters run into each other until nobody can read them, as on the wall. */
function bubbles(g, x, y, w, h, n, fill, edge, s) {
  const r = dice(s), b = w / n, lines = [];
  for (let k = 0; k < n; k++) { const at = (i) => [x + b * (k + 0.12 + (i % 2) * 0.68 + 0.16 * r()), y + h * (0.16 + 0.68 * ((i >> 1) / 2) + 0.06 * r())], order = [[0, 4, 1, 5], [1, 0, 2, 3, 5, 4], [0, 4, 5, 1], [0, 1, 3, 2, 4, 5], [4, 0, 3, 1, 5]][Math.floor(r() * 5)]; lines.push(order.map(at)); }
  (g.lineJoin = 'round'), (g.lineCap = 'round');
  const all = (wide, col, dx = 0) => { (g.strokeStyle = col), (g.lineWidth = wide); for (const l of lines) g.beginPath(), l.forEach(([a, c], i) => (i ? g.lineTo(a + dx, c + dx) : g.moveTo(a + dx, c + dx))), g.stroke(); };
  const fat = Math.min(b * 0.34, h * 0.24); all(fat * 1.55, edge, fat * 0.15); for (const l of [...lines]) { const one = lines.splice(0, lines.length, l); all(fat * 1.3, edge), all(fat, fill), all(fat * 0.16, 'rgba(255,255,255,.45)', -fat * 0.2), lines.splice(0, 1, ...one); }
}
function diamond(g, w, h) {
  ground(g, w, h, WALL), (g.fillStyle = '#c5505a'), g.beginPath(), g.moveTo(0, h * 0.12), g.lineTo(w * 0.84, h * 0.08), g.lineTo(w * 0.98, h * 0.5), g.lineTo(w * 0.84, h * 0.97), g.lineTo(0, h * 0.95), g.fill();
  (g.fillStyle = '#d3b23c'), g.fillRect(0, h * 0.05, w * 0.8, h * 0.06), bubbles(g, w * 0.04, h * 0.14, w * 0.78, h * 0.78, 6, '#2f9fb4', '#14232c', 31); (g.fillStyle = 'rgba(40,90,180,.45)'), g.fillRect(w * 0.04, h * 0.55, w * 0.76, h * 0.14);
}
/** Above the grated windows, the length of the front: silver letters with red, then blue ones with green. */
function frieze(g, w, h) {
  ground(g, w, h, '#4fa593'); const r = dice(6); for (let k = 0; k < 26; k++) (g.fillStyle = ['#3c8f80', WALL, '#6db7a4'][k % 3]), g.fillRect(w * r(), h * r() * 0.8, w * 0.05, h * 0.25);
  bubbles(g, w * 0.04, h * 0.1, w * 0.5, h * 0.8, 9, '#c9c6c2', '#5d2027', 41), bubbles(g, w * 0.69, h * 0.08, w * 0.3, h * 0.84, 5, '#2f3f86', '#69b06a', 43), scrawl(g, w * 0.55, h * 0.2, w * 0.13, h * 0.6, '#23282a', 44, 4, 3);
}
function gate(g, w, h) {
  ground(g, w, h, '#d9d3c8'); const m = w / 4.4, Y = (y) => h - (y / 4.5) * h;
  (g.strokeStyle = 'rgba(120,112,102,.45)'), (g.lineWidth = 1.5); for (let y = 0.7; y < 4.4; y += 0.75) g.beginPath(), g.moveTo(0, Y(y)), g.lineTo(w, Y(y)), g.stroke();
  (g.fillStyle = '#24382f'), g.fillRect(0.6 * m, Y(3.5), 3.2 * m, 3.5 * m), (g.fillStyle = '#1a2a23'); for (let y = Y(3.45); y < h; y += 8) g.fillRect(0.6 * m, y, 3.2 * m, 2);
  scrawl(g, 0.8 * m, Y(2.9), 2.8 * m, 0.8 * m, '#c9d0c8', 51, 6, 4), scrawl(g, 0.8 * m, Y(1.9), 2.8 * m, 0.9 * m, '#dfe3dc', 52, 5, 6), scrawl(g, 1.7 * m, Y(2.2), 0.9 * m, 0.3 * m, '#2f5fb0', 53, 3, 3);
  says(g, 'ΕΛΛΗΝΙΚΟΣ ΕΡΥΘΡΟΣ ΣΤΑΥΡΟΣ', w / 2, Y(4.12), 2.9 * m, 'plain', 0.2 * m, '#5b554d'), says(g, 'ΣΤΑΘΜΟΣ ΠΡΩΤΩΝ ΒΟΗΘΕΙΩΝ', w / 2, Y(3.82), 2.9 * m, 'plain', 0.2 * m, '#5b554d');
  (g.fillStyle = '#c0262d'); for (const x of [0.4, 4]) g.fillRect((x - 0.14) * m, Y(4.01), 0.28 * m, 0.09 * m), g.fillRect((x - 0.045) * m, Y(4.105), 0.09 * m, 0.28 * m);
}
const cross = (back) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = '#efece6'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#c0262d'), g.fillRect(w * 0.2, h * 0.41, w * 0.6, h * 0.18), g.fillRect(w * 0.41, h * 0.2, w * 0.18, h * 0.6); };
const panes = (cols, rows, iron) => (g, w, h) => {
  ground(g, w, h, '#4b4238'); const r = dice(61), a = w / cols, b = h / rows;
  for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) (g.fillStyle = ['#7b6b5b', '#6f6153', '#857565', '#76685c'][Math.floor(r() * 4)]), g.fillRect(i * a + 2, k * b + 2, a - 4, b - 4);
  if (iron) { (g.fillStyle = 'rgba(30,32,32,.55)'), g.fillRect(0, 0, w, h), (g.fillStyle = '#23292a'); for (let y = 4; y < h; y += h / 9) g.fillRect(0, y, w, 4); for (let x = 2; x < w; x += w / 6) g.fillRect(x, 0, 3, h); }
};
const sash = (g, w, h) => { ground(g, w, h, '#e3dfd6'); for (const x of [0.08, 0.53]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6d8dab'), f.addColorStop(1, '#262e35'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.39, h * 0.2), g.fillRect(w * x, h * 0.29, w * 0.39, h * 0.66); } };
const grate = (g, w, h) => { ground(g, w, h, '#2a2723'), (g.fillStyle = '#4e5550'); for (let k = 0; k < 7; k++) g.fillRect((w * (k + 0.4)) / 7, 0, 4, h); for (let k = 0; k < 4; k++) g.fillRect(0, (h * (k + 0.4)) / 4, w, 4); };
function silver(g, w, h) { ground(g, w, h, WALL), (g.fillStyle = '#6d8a3a'), g.fillRect(w * 0.5, h * 0.15, w * 0.48, h * 0.75), (g.fillStyle = '#7a4a66'), g.fillRect(w * 0.7, h * 0.3, w * 0.2, h * 0.4), bubbles(g, w * 0.04, h * 0.1, w * 0.86, h * 0.8, 6, '#d5d3cd', '#26262a', 71); }
const tags = (g, w, h) => { ground(g, w, h, WALL), scrawl(g, w * 0.04, h * 0.08, w * 0.9, h * 0.34, '#1f1f22', 81, 7, 5), scrawl(g, w * 0.08, h * 0.5, w * 0.5, h * 0.35, '#1f1f22', 82, 5, 3), scrawl(g, w * 0.6, h * 0.55, w * 0.34, h * 0.3, '#6a4a94', 83, 4, 3); };

const small = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => 4.85 + 1.17 * k), tallW = [1.5, 4.1, 6.7, 9.3, 11.9, 14.3], tallN = [1.7, 5];
const wing = [16.8, 20.7, 24.6, 28.4, 32.3, 36.3], LOW = 11.2, TOP = 15.3;
const pane = (f, u, y0, y1, a = 0.62) => [f, u - a, u + a, y0, y1, 0.045, 'win'];
const cooler = (f, u, y) => [f, u - 0.42, u + 0.42, y, y + 0.6, 0.02, 0.36, 0xd2cec4];
const redcross = {
  name: 'septemvriou-h4 redcross', at: AT, seed: 10911, levels: 3, gf: 4.6, fh: 3.3, back: 0, first: 9, paint: OCHRE, slab: [0.1, OCHRE], worn: 0.5,
  ring: [[-47.2, -13.5, 1], [-8.8, -5.4, 1], [-11.9, 9.8, 0], [-27, 6.5, 2], [-33.2, 4.9, 2], [-31.8, -1.5, 2], [-34.6, -2, 2], [-35.9, 4.3, 0], [-41, 3.2, 2], [-43.9, 2.4, 2], [-43.3, -0.7, 2], [-49.7, -2, 0]],
  // the block at the corner is a storey higher than the wing behind it: the ring ends at the roof of the wing, and the storey above has walls of its own
  frames: { N: { wall: 0 }, W: { wall: 1 }, side: { wall: 0, from: [14.3, 0], to: [14.3, -15.4] }, rear: { wall: 0, from: [14.3, -15.4], to: [0, -15.4] }, S: { wall: 1, from: [7.3, 0.95], to: [7.3, 0.15] }, Z: { wall: 1, from: [7.22, 0.15], to: [7.22, 0.95] } },
  storeys: { 0: [[39.24, 'blind']], 1: [[15.51, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, OCHRE, 0.6], ['W', 0, null, -0.8, 4.6, 0, OCHRE, 0.5], ['N', 0, 14.3, LOW, TOP, 0, OCHRE, 0.5], ['W', 0, null, LOW, TOP, 0, OCHRE, 0.5], ['side', 0, null, LOW, TOP, 0, OCHRE, 0.6], ['rear', 0, null, LOW, TOP, 0, OCHRE, 0.6]],
  floors: [['N', [[0, 0], [14.3, 0], [14.3, -15.4], [0, -15.4]], TOP, true, 0x9b9488]],
  boxes: [
    ['W', 4.4, 15.6, 4.25, 4.5, 0, 0.12, BELT], ['N', -0.1, 39.2, 4.25, 4.5, 0, 0.12, BELT], ['W', 0, 15.6, TOP - 0.35, TOP + 0.1, -0.2, 0.3, BELT], ['N', -0.28, 14.45, TOP - 0.34, TOP + 0.09, -0.2, 0.3, BELT], ['N', 14.45, 39.2, LOW - 0.3, LOW + 0.3, -0.2, 0.25, BELT],
    ['N', 7.3, 7.5, 4.5, 13.8, 0, 0.14, BELT], ['N', 8.75, 9.05, 4.5, 13.8, 0, 0.14, BELT], ['N', 10.3, 10.6, 4.5, 13.8, 0, 0.14, BELT], ['N', 11.85, 12.05, 4.5, 13.8, 0, 0.14, BELT],
    ['N', 14.1, 14.24, 0, 14.9, 0, 0.14, 0xa98f5e], ['N', 29.8, 29.94, 0, 10.9, 0, 0.14, 0xa98f5e],
    ['W', 0, 0.55, -0.8, 4.5, 0, 0.18, STONE], ['W', 3.85, 4.4, -0.8, 4.5, 0, 0.18, STONE], ['W', 0, 4.4, 3.55, 4.5, 0, 0.17, STONE],
    ...[[6.7, 5.3], [9.3, 5.3], [11.9, 9.5], [14.3, 5.3], [9.3, 9.5]].map(([u, y]) => cooler('W', u, y)), ...[[1.7, 5.3], [5, 5.3], [5, 9.5], [2.3, 1.8], [20.7, 7.5], [24.6, 7.5], [28.4, 7.5], [25.4, 4.35], [35.4, 4.35]].map(([u, y]) => cooler('N', u, y)),
    ['W', 7.23, 7.29, 3.9, 4.7, 0, 0.95, 0xdedbd3],
    // the two yellow telephones at the kerb
    ...[9, 10.2].flatMap((u) => [['W', u, u + 0.6, 2.05, 2.15, 2.9, 3.4, 0xe3b71c], ['W', u, u + 0.07, 1.1, 2.05, 2.9, 3.4, 0xe3b71c], ['W', u + 0.53, u + 0.6, 1.1, 2.05, 2.9, 3.4, 0xe3b71c], ['W', u + 0.07, u + 0.53, 1.1, 2.05, 2.92, 3, 0x2c5b9c], ['W', u + 0.24, u + 0.36, -0.2, 1.1, 2.95, 3.07, 0xd0a81c]]),
  ],
  boards: [
    ...small.map((u) => pane('W', u, 2.45, 3.95, 0.42)), ...tallW.flatMap((u) => [pane('W', u, 6, 8.1), pane('W', u, 10.2, 12.8)]),
    ...[0.8, 2.3, 4.1, 5.6].map((u) => pane('N', u, 2.45, 3.95, 0.45)), ...tallN.flatMap((u) => [pane('N', u, 6, 8.1), pane('N', u, 10.2, 12.8)]),
    ...wing.map((u) => pane('N', u, 8.2, 10)), ...[17, 21].map((u) => pane('N', u, 5.2, 6.9)), ...[25.3, 26.6, 27.9, 35.2, 36.5, 37.8].map((u) => pane('N', u, 5, 7, 0.65)),
    ['W', 0, 4.4, 0, 4.5, 0.2, 'gate'], ['W', 4.42, 15.5, 1.42, 2.4, 0.04, 'frieze'], ...small.map((u) => ['W', u - 0.45, u + 0.45, 0.2, 1.35, 0.05, 'grate']), ['W', 8.6, 9.7, 13.3, 14.4, 0.04, 'cross'],
    ['S', 0, 0.8, 3.9, 4.7, 0.02, 'round', 0.3], ['Z', 0, 0.8, 3.9, 4.7, 0.02, 'round', 0.3],
    ['N', 0.02, 6.9, 0, 2.35, 0.04, 'diamond'], ...[7.5, 9.05, 10.6].flatMap((u) => [['N', u, u + 1.25, 4.6, 13.6, 0.05, 'stair'], ['N', u, u + 1.25, 0.4, 4.1, 0.05, 'barred']]),
    ['N', 14.4, 16.6, 1.2, 4.1, 0.04, 'tags'], ['N', 21.4, 23.4, 1.6, 4.1, 0.04, 'tags'], ['N', 17, 18.5, 0.9, 2.7, 0.05, 'grate'], ['N', 19.6, 21, 0.9, 2.7, 0.05, 'grate'], ['N', 24, 28.2, 0.9, 3, 0.05, 'grate'],
    ['N', 30.1, 34.6, 0.2, 3.1, 0.04, 'silver'], ['N', 34.9, 39, 0, 3.3, 0.05, 'shed'], ['N', 0.1, 1.2, 4.55, 5.1, 0.05, 'corner'],
  ],
  pictures: {
    win: [110, 200, sash],
    gate: [390, 399, gate], frieze: [700, 62, frieze], grate: [100, 120, grate], cross: [100, 100, cross(WALL)], round: [90, 90, cross('#c9c5bc')], diamond: [500, 170, diamond], stair: [60, 420, panes(2, 14)], barred: [100, 290, panes(2, 5, true)],
    tags: [200, 250, tags], silver: [360, 232, silver], shed: [240, 190, slats('#8d8c88', '#73726e')], corner: [130, 65, (g, w, h) => { ground(g, w, h, '#24509c'), says(g, 'ΚΑΠΟΔΙΣΤΡΙΟΥ', w / 2, h * 0.38, w * 0.9, 'plain', h * 0.3, '#f2f2ee'), says(g, 'Kapodistriou', w / 2, h * 0.74, w * 0.7, 'plain', h * 0.22, '#f2f2ee'); }],
  },
  street: [['clear', 'W', 16.1, 0.6, 1.5, 'tree'], ['clear', 'W', -0.9, 4.6, 1.5, 'tree'], ['plane', 'W', 4.6, 3.4, 0.85], ['bollard', 'W', 6.4, 3.7], ['bollard', 'W', 8, 3.7], ['bollard', 'W', 11.8, 3.7], ['bollard', 'W', 13.4, 3.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 16846: market, 10911: redcross } };
