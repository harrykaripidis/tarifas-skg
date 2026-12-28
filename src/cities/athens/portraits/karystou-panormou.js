// Καρύστου with Πανόρμου in Αμπελόκηποι. Measured on Mapillary 1807063129641482, 365854512232298, 647284206394824, 372504061725524, 1256645128491053, 765370558065461 (July 2022), 320285716705393 (April 2022) and
// 700543167617144, 631927311206687, 1102336867285930, 145735364582706 (January 2022). See src/world/portrait.js for what the numbers are.
// The cameras' places are some metres out, so widths are fitted to the walls of the map and heights to the storeys, not read straight off the photos.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [2399, -1922];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const TILE = 0xb4b8bc, PALE = 0xc9ccce, JOINT = '#8f9499', DARK = 0x2a2d32;

const tiles = (nx, ny) => (g, w, h) => {
  const r = dice(7); ground(g, w, h, '#b4b8bc');
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) (g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(40,50,60,.05)'), g.fillRect((x * w) / nx, (y * h) / ny, w / nx, h / ny);
  g.fillStyle = JOINT; for (let x = 0; x <= nx; x++) g.fillRect((x * w) / nx - 1, 0, 2, h); for (let y = 0; y <= ny; y++) g.fillRect(0, (y * h) / ny - 1, w, 2);
};
/** Two words side by side in one line, so that they meet whatever the face's width. */
const pair = (g, a, b, x, y, size, ca, cb) => {
  says(g, a, 0, -999, 9999, 'plain', size, ca, 800); const wa = g.measureText(a).width, wb = g.measureText(b).width, s = x - (wa + wb) / 2;
  (g.textAlign = 'left'), (g.lineWidth = size * 0.14), (g.lineJoin = 'round'), (g.strokeStyle = '#f2f3f4');
  g.strokeText(a, s, y), g.strokeText(b, s + wa, y), (g.fillStyle = ca), g.fillText(a, s, y), (g.fillStyle = cb), g.fillText(b, s + wa, y);
};
const RED = '#d0303a', BLUE = '#2b3a86';
const mark = (g, x, y, a) => { (g.fillStyle = RED), g.beginPath(), g.arc(x - a * 0.45, y - a * 0.35, a * 0.26, 0, 7), g.fill(); (g.strokeStyle = BLUE), (g.lineWidth = a * 0.3), g.beginPath(), g.moveTo(x - a * 0.5, y + a * 0.25), g.lineTo(x - a * 0.1, y + a * 0.4), g.lineTo(x + a * 0.5, y - a * 0.5), g.stroke(); };
function sport(g, w, h) { ground(g, w, h, '#6d6f72'), mark(g, w * 0.09, h * 0.5, h * 0.5), pair(g, 'INTER', 'SPORT', w * 0.56, h * 0.54, h * 0.6, RED, BLUE); }
function upright(g, w, h) { ground(g, w, h, '#e9eaec'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), mark(g, -h * 0.4, 0, w * 0.5), pair(g, 'INTER', 'SPORT', h * 0.07, 0, w * 0.62, RED, BLUE), g.restore(); }
function shoes(g, w, h) {
  const r = dice(5); ground(g, w, h, '#16181c');
  for (let y = 0; y < 7; y++) { (g.fillStyle = '#55595f'), g.fillRect(0, h * (0.13 + 0.13 * y), w, 2); for (let x = 0; x < 19; x++) (g.fillStyle = ['#8c9096', '#5a6472', '#b9babb', '#70474a', '#3f4a58'][Math.floor(r() * 5)]), g.beginPath(), g.ellipse(w * (0.03 + x / 19), h * (0.115 + 0.13 * y), w * 0.02, h * 0.018, -0.2, 0, 7), g.fill(); }
  (g.fillStyle = '#83888d'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
}
function sale(g, w, h) { ground(g, w, h, '#c4232e'); for (let k = 0; k < 6; k++) says(g, 'SALE', w / 2, h * (0.2 + 0.1 * k), w * 0.6, 'plain', h * 0.095, k % 2 ? '#e58d90' : '#f6e9e8', 800); }
function chemist(g, w, h) {
  const r = dice(3); ground(g, w, h, '#d5d82f'); (g.fillStyle = '#2c3a2c'), g.fillRect(w * 0.03, h * 0.16, w * 0.94, h * 0.46);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#e3e6dc', '#4fae4a', '#c94a48', '#e6c33c', '#4d90b8'][k % 5]), g.fillRect(w * (0.05 + 0.87 * r()), h * (0.24 + 0.17 * (k % 3)) - 9, 10, 13);
  for (let k = 0; k < 4; k++) (g.fillStyle = ['#3fb8a5', '#8a55a0', '#43a047', '#3fb8a5'][k]), g.fillRect(w * (0.05 + 0.235 * k), h * 0.68, w * 0.2, h * 0.24), (g.fillStyle = 'rgba(255,255,255,.75)'), g.fillRect(w * (0.08 + 0.235 * k), h * 0.76, w * 0.13, h * 0.03), g.fillRect(w * (0.08 + 0.235 * k), h * 0.82, w * 0.09, h * 0.03);
}
function cross(g, w, h) { ground(g, w, h, '#54585b'), (g.fillStyle = '#62d63c'), g.fillRect(w * 0.36, h * 0.06, w * 0.28, h * 0.88), g.fillRect(w * 0.06, h * 0.36, w * 0.88, h * 0.28); }
const posters = (g, w, h) => { ground(g, w, h, '#33373b'); for (const [x, c, d] of [[0.04, '#cfcac3', '#7d756e'], [0.52, '#c2977f', '#6b4636']]) (g.fillStyle = c), g.fillRect(w * x, h * 0.05, w * 0.44, h * 0.9), (g.fillStyle = d), g.fillRect(w * (x + 0.05), h * 0.12, w * 0.3, h * 0.07), g.beginPath(), g.ellipse(w * (x + 0.22), h * 0.62, w * 0.12, h * 0.24, 0.5, 0, 7), g.fill(); };

/** The offices' mirror glass is blue by day, which no room behind a window gives; every fourth pane stays a window, so that lights are on at night. */
const blue = (panes) => { const lit = (_, i) => i % 4 === 1; return { panes: panes.filter(lit), boards: panes.filter((p, i) => !lit(p, i)).map(([f, a, z, y0, y1, o]) => [f, a, z, y0, y1, o, 'blue']) }; };
const mirror = (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#5b7ba6'), f.addColorStop(0.5, '#2f4469'), f.addColorStop(1, '#1e2b45'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(190,210,235,.16)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.3, h), g.fill(); (g.fillStyle = '#1b2230'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); };

const F = (k) => 4 + 3.25 * (k - 1);
const sky = blue([
    ...[1, 2, 3, 4].flatMap((k) => [[0.4, 4, 2], [4.75, 7.2, 2], [8.45, 11, 2], [12.2, 16.2, 3]].map(([a, z, n]) => ['N', a, z, F(k) + 1.4, F(k) + 3.05, 0.04, BIG, OFFICE, n, k])),
    ['N', 2.6, 14.2, 17.45, 19.9, 0.04, BIG, OFFICE, 5, 5], ['N', 14.9, 16.4, 18.3, 19.8, 0.04, BIG, OFFICE, 1, 5], ['N', 3, 14.4, 20.7, 22, 0.04, BIG, OFFICE, 6, 6],
    ...[1, 2, 3].flatMap((k) => [[1.8, 5.5], [6.6, 10.1]].map(([a, z]) => ['L', a, z, F(k) + 1.4, F(k) + 3.1, 0.04, BIG, OFFICE, 3, k])),
]);
const sportHouse = {
  name: 'karystou-panormou intersport', at: AT, seed: 28648, levels: 6, gf: 4, fh: 3.25, back: 0, first: 9, sun: false, paint: TILE, slab: [0.2, PALE],
  // The wing on Καρύστου is two storeys lower, and a ring has one height only: the ring is the high part, the wing a box.
  ring: [[-18.3, 21.4, 1], [-2.4, 13.2, 2], [3.2, 22, 2], [1.5, 28.8, 2], [-5.1, 32.8, 2], [-1.3, 38.4, 0], [-4.9, 40.9, 2], [-8.1, 36.9, 0]],
  frames: { N: { wall: 0 }, R: { wall: 1 }, K: { wall: 1, from: [6.69, 4.02], to: [6.38, 0.03] }, L: { wall: 1, from: [-5.69, 5.03], to: [6.69, 4.02] } },
  storeys: { 0: [[17.83, 'blind']], 1: [[10.43, 'blind']], 2: [[7, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, TILE], ['R', 0, null, -0.8, 4, 0, TILE]],
  panes: [
    ['N', 0.25, 3.5, 0, 2.4, 0.05, BIG, CLOTHES, 2], ['N', 5.3, 6.55, 0, 2.4, 0.05, SHOP, CLOTHES], ['N', 10.9, 12.2, 0, 2.3, 0.05, DOOR], ['N', 12.5, 14.6, 0.2, 2.3, 0.05, SHOP, PHARMACY], ['N', 10.9, 15.5, 3.15, 3.78, 0.05, BIG, OFFICE, 3],
    ...sky.panes,
    ['L', -4.6, -1.6, 0, 2.6, -2.6, BIG, OFFICE, 2], ...[5.4, 8.7, 11.9].map((y, k) => ['L', -4.6, -0.6, y, y + 1.5, -2.61, BIG, OFFICE, 3, k + 1]),
  ],
  boxes: [
    ['L', 0, 12.41, -0.8, 13.8, -10, 0, TILE], ['L', -5.2, 0, -0.8, 13.7, -9.8, -2.66, 0x9da1a5], ['N', 2, 15.4, 20.25, 22.4, -11, 0, TILE],
    // The kiosk has a white tent for a roof, and a red cooler beside it.
    ...[0, 1, 2, 3].map((k) => ['N', -5.7 + 0.75 * k, 0.3 - 0.75 * k, 3.05 + 0.37 * k, 3.42 + 0.37 * k, -1 + 0.55 * k, 3.6 - 0.55 * k, 0xe6e6e2]), ['N', 0.45, 1.15, 0, 2.5, 1, 1.7, 0xc4202a],
    ['N', 0, 17.83, 3.8, 5.35, 0, 0.3, PALE], ['N', 0.25, 6.55, 2.42, 3.8, 0, 0.07, DARK], ['N', 3.5, 4, -0.8, 3.8, 0, 0.18, 0x8e9296], ['N', 6.6, 7.05, -0.8, 3.8, 0, 0.18, 0x8e9296], ['N', 0.5, 6.3, 2.5, 3.75, 0.07, 0.24, 0x6d6f72],
    ['N', 9.2, 15.7, 2.35, 3.12, 0, 0.25, 0x54585b],
    ...[2, 3, 4].flatMap((k) => [['N', 0.4, 4, F(k) - 0.1, F(k) + 1.35, 0, 0.35, PALE], ['N', 4.7, 7.25, F(k) - 0.1, F(k) + 1.35, 0, 0.7, PALE], ['N', 8.4, 11.05, F(k) - 0.1, F(k) + 1.35, 0, 0.7, PALE], ['N', 12, 15.2, F(k) - 0.1, F(k) + 1.35, 0, 0.9, PALE]]),
    ...[[4.1, 4.6], [7.35, 7.75], [7.95, 8.3], [11.15, 11.8]].map(([a, z]) => ['N', a, z, 5.35, 17, 0, 0.8, PALE]),
    ['N', 2.3, 14.4, 16.95, 17.45, 0, 0.9, PALE], ['N', 2, 15.4, 20, 20.45, 0, 0.9, PALE], ['N', 1.8, 15.6, 22.1, 22.6, -0.5, 0.9, PALE], ['N', 15.4, 17.83, 20.3, 20.6, -11, 0.2, PALE],
    ...[2.4, 4.7, 7, 9.35, 11.7, 14].map((u) => ['N', u, u + 0.35, 17.45, 20, 0, 0.7, PALE]),
    ['L', 0.8, 10.7, 4.1, 5.35, 0, 1.1, 0xa4a8ab], ['L', 1.7, 9.8, 2.75, 4.1, 0, 0.07, DARK], ['L', 5.3, 6.2, -0.8, 4.1, 0, 0.25, 0x9a9ea2], ['L', 0.8, 1.7, -0.8, 4.1, 0, 0.25, 0x9a9ea2], ['L', 2.7, 8.7, 2.78, 4.03, 0.25, 0.42, 0x6d6f72],
    ...[2, 3].flatMap((k) => [['L', 1.75, 5.55, F(k) - 0.1, F(k) + 1.35, 0, 0.6, PALE], ['L', 6.55, 10.15, F(k) - 0.1, F(k) + 1.35, 0, 0.6, PALE]]),
    ...[[0.9, 1.6], [5.7, 6.4], [10.25, 10.85]].map(([a, z]) => ['L', a, z, 5.35, 13.8, 0, 0.8, PALE]),
    ['L', 0, 12.6, 13.8, 14.4, -0.3, 0.9, PALE], ['K', -0.1, 4, 13.81, 14.39, -0.3, 0.3, PALE], ['K', 1.45, 2.45, 5.4, 10.6, 0.02, 0.14, 0xe9eaec],
    ['L', -5.2, -0.02, 2.9, 3.6, -2.66, -0.4, 0x9a9ea2],
  ],
  boards: [
    ...sky.boards, ['N', 0.5, 6.3, 2.5, 3.75, 0.27, 'sport', 0.45], ['L', 2.7, 8.7, 2.78, 4.03, 0.45, 'sport', 0.45], ['K', 1.5, 2.4, 5.45, 10.55, 0.17, 'upright', 0.12],
    ['N', 4.02, 5.25, 0, 2.4, 0.06, 'sale', 0.12], ['N', 7.1, 10.7, 0.2, 2.3, 0.06, 'chemist', 0.35], ['N', 7.15, 9.1, 2.45, 3.78, 0.06, 'posters', 0.1],
    ['N', 9.2, 10.4, 2.15, 3.35, 0.32, 'cross', 0.9], ['N', 10.45, 15.7, 2.37, 3.1, 0.28, 'pharmacy', 0.6], ['N', 4.6, 10.6, 4.35, 4.85, 0.33, 'ika'],
    ['L', 1.75, 5.28, 0.6, 2.72, 0.06, 'shoes', 0.22], ['L', 6.22, 9.75, 0.6, 2.72, 0.06, 'shoes', 0.22], ['L', -1.75, -0.15, 2.95, 3.55, -0.37, 'small'],
    ['K', 0, 4, 0, 5.3, 0.02, 'tiles'], ['R', 6.45, 10.43, 0, 5.3, 0.02, 'tiles'], ['L', 9.85, 12.43, 0, 4.05, 0.03, 'tiles'], ['L', 10.95, 12.43, 5.4, 13.7, 0.02, 'slim'], ['N', 15.75, 17.83, 0, 3.78, 0.03, 'tiles'], ['N', 16.3, 17.8, 5.4, 16.9, 0.02, 'slim'],
  ],
  pictures: {
    blue: [160, 90, mirror], sport: [600, 125, sport], upright: [80, 450, upright], sale: [100, 195, sale], chemist: [340, 198, chemist], posters: [160, 110, posters], cross: [96, 96, cross], shoes: [340, 204, shoes], tiles: [220, 290, tiles(4, 6)], slim: [70, 400, tiles(2, 13)],
    pharmacy: plate(520, 74, '#54585b', [['φαρμακείο', 0.48, 'plain', 62, '#7be04a']]), small: plate(150, 56, '#e4e6e8', [['ΙΚΑ', 0.54, 'plain', 42, '#33415c']]), ika: plate(560, 46, '#c9ccce', [['ΙΔΡΥΜΑ   ΚΟΙΝΩΝΙΚΩΝ   ΑΣΦΑΛΙΣΕΩΝ', 0.54, 'serif', 32, '#75797d']]),
  },
  glows: [['N', 3, 1.2, 3, 2.6, 1.8, 1.2], ['N', 11, 1.2, 3.4, 1.6, 2.4, 1.6], ['L', 5.5, 1.2, 3.4, 2.2, 1.9, 1.6]],
  rounds: [['N', 17.1, 1.5, 1.15, 0, 1.75, 0xd9d6cf, 0, 360], ['N', 17.1, 1.5, 0.75, 1.75, 2.1, 0xe0ddd6, 0, 360]],
  street: [['clear', 'N', 0.8, 1.4, 1.5, 'tree'], ['clear', 'N', 10.3, 1, 1.5, 'tree'], ['kiosk', 'N', -2.6, 1.3, 2.8]],
};

const easy = (col, back, text, sub) => (g, w, h) => { ground(g, w, h, back); if (sub) (g.fillStyle = col), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.62), says(g, sub, w / 2, h * 0.85, w * 0.9, 'plain', h * 0.17, '#e8eaf4'); says(g, text, w * (sub ? 0.5 : 0.6), h * (sub ? 0.38 : 0.52), w * 0.66, sub ? 'plain' : 'brush', h * (sub ? 0.5 : 0.8), sub ? '#f4f7ef' : '#23221c', 700); if (!sub) for (const x of [0.09, 0.18]) (g.fillStyle = '#23221c'), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.2, 0, 7), g.fill(), (g.fillStyle = '#f4f1e2'), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.12, 0, 7), g.fill(); };
const pillar = (text) => (g, w, h) => { ground(g, w, h, '#d9d8d3'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, text, 0, 0, h * 0.9, 'serif', w * 0.62, '#55565a'), g.restore(); };
function school(g, w, h) { // network of private schools: the mark, the name and a line under it
  ground(g, w, h, '#c01f33'), (g.fillStyle = '#c8c6c6'), g.fillRect(0, 0, w * 0.235, h), (g.fillStyle = '#a3182b'), g.beginPath(), g.ellipse(w * 0.115, h * 0.5, w * 0.08, h * 0.4, 0, 0, 7), g.fill();
  (g.fillStyle = '#efe9e8'), g.beginPath(), g.arc(w * 0.115, h * 0.36, h * 0.12, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.115, h * 0.68, h * 0.09, 0, 7), g.fill();
  says(g, 'ΑΡΕΙΜΑΝΙΟ', w * 0.61, h * 0.42, w * 0.68, 'plain', h * 0.44, '#f2e9ea', 500), says(g, 'ΔΙΚΤΥΟ ΦΡΟΝΤΙΣΤΗΡΙΩΝ', w * 0.58, h * 0.76, w * 0.6, 'plain', h * 0.13, '#eccfd2');
}
function stack(g, w, h) { // the poster below the signs shows a person: only its striped ground is kept
  ground(g, w, h, '#8f8b88'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#77736f'), g.fillRect(0, y, w, 2);
  (g.fillStyle = '#d6dc3a'), g.fillRect(w * 0.08, 0, w * 0.84, h * 0.19), says(g, 'So easy', w / 2, h * 0.1, w * 0.7, 'brush', h * 0.1, '#23221c'); (g.fillStyle = '#c01f33'), g.fillRect(w * 0.08, h * 0.2, w * 0.84, h * 0.15), says(g, 'ΑΡΕΙΜΑΝΙΟ', w / 2, h * 0.275, w * 0.7, 'plain', h * 0.05, '#f2e9ea', 500);
  (g.fillStyle = '#c9dc3c'), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.12), says(g, 'easy net', w / 2, h * 0.42, w * 0.7, 'plain', h * 0.065, '#3b4048');
}
const letters = (g, w, h) => { ground(g, w, h, '#c4c2bb'), says(g, 'ΕΠΩΝΥΜΑ', w * 0.17, h * 0.32, w * 0.2, 'serif', h * 0.3, '#77756f'), says(g, 'ΡΟΥΧΑ', w * 0.17, h * 0.7, w * 0.2, 'serif', h * 0.3, '#77756f'), says(g, 'ΓΥΝΑΙΚΕΙΑ', w * 0.8, h * 0.32, w * 0.24, 'serif', h * 0.32, '#4b4a48'), says(g, 'ΑΝΔΡΙΚΑ', w * 0.8, h * 0.7, w * 0.24, 'serif', h * 0.32, '#4b4a48'); };
const cave = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#0c0d0f'), f.addColorStop(1, '#2c2a2a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#3a3b3d'), g.fillRect(0, 0, w, h * 0.06); for (const x of [0.3, 0.62]) (g.fillStyle = '#1b1c1f'), g.fillRect(w * x, h * 0.1, w * 0.05, h * 0.75); (g.fillStyle = '#cfd6cf'), g.fillRect(w * 0.4, h * 0.16, w * 0.14, 3); };

const G = (k) => 5.9 + 3.15 * (k - 1), FIVE = [1, 2, 3, 4, 5];
/** A strip of office windows with a parapet that stands out, storey over storey. */
const strip = (f, a, z, n, from = 1) => ({ panes: FIVE.map((k) => [f, a, z, G(k) + 1.3, G(k) + 2.95, 0.04, BIG, OFFICE, n, k]), boxes: FIVE.filter((k) => k >= from).map((k) => [f, a - 0.1, z + 0.1, G(k) - 0.1, G(k) + 1.25, 0, 0.45, PALE]) });
const strips = [strip('P', 0.3, 2.7, 2, 2), strip('P', 20.7, 23.5, 2, 2), strip('E', 0.4, 4.2, 3, 2), strip('V', 0.4, 3.3, 2, 2), strip('Y', 0.4, 5.6, 3, 2)];
const air = blue([
  ...strips.flatMap((s) => s.panes),
    ...[1, 2, 3].flatMap((k) => [[3.3, 6.1, 3], [6.6, 9, 2], [9.3, 11.8, 2], [12.1, 14.6, 2], [14.9, 17.4, 2], [17.8, 20.3, 3]].map(([a, z, n]) => ['P', a, z, 3.8 + 3.15 * k, 6.9 + 3.15 * k, 0.04, BIG, OFFICE, n, k])),
    ['P', 3.2, 20.3, 17.2, 19.9, 0.04, BIG, OFFICE, 9, 4],
    ...[1, 2, 3].flatMap((k) => [['Y', 6.6, 10.4, 3.8 + 3.15 * k, 6.9 + 3.15 * k, 0.64, BIG, OFFICE, 3, k], ['Y', 12.3, 17, 3.8 + 3.15 * k, 6.9 + 3.15 * k, 0.04, BIG, OFFICE, 3, k]]), ['Y', 6.6, 17, 17.6, 20, 0.04, BIG, OFFICE, 5, 4],
]);
const wide = {
  name: 'karystou-panormou so easy', at: AT, seed: 2138, levels: 6, gf: 5.9, fh: 3.15, back: 0, first: 9, sun: false, paint: TILE, slab: [0.2, PALE],
  ring: [[58.2, 12, 2], [46.2, 18.4, 2], [44.4, 16.7, 2], [37.5, 20.6, 0], [26.5, 28.9, 1], [24, 25.4, 1], [27.6, 23.6, 1], [17.7, 9.7, 1], [20.8, 7.7, 1], [19, 5.1, 1], [23.2, 3.4, 2], [22.8, 2.3, 1], [44.9, -6.4, 2], [45.4, -5.2, 1], [49.1, -6.6, 0]],
  frames: { Y: { wall: 6 }, V: { wall: 7 }, M: { wall: 8 }, E: { wall: 9 }, Q: { wall: 10 }, P: { wall: 11 }, O: { wall: 13 } },
  storeys: { 6: [[17.11, 'blind']], 7: [[3.75, 'blind']], 8: [[3.21, 'blind']], 9: [[4.56, 'blind']], 10: [[1.22, 'blind']], 11: [[23.75, 'blind']], 12: [[1.27, 'blind']], 13: [[4.03, 'blind']] },
  plain: [...['Y', 'V', 'M', 'E', 'Q', 'P', 'O'].map((f) => [f, 0, null, -0.8, 5.9, 0, TILE])],
  panes: [
    ...air.panes,
    ['P', 1.4, 3.2, 0, 2.5, 0.05, DOOR], ['P', 4.95, 10.1, 0.5, 2.8, 0.05, BIG, CAFE, 3], ['P', 11.4, 13.4, 0, 2.7, 0.05, DOOR], ['P', 13.9, 16.5, 0.3, 2.7, 0.05, SHOP, SMALL], ['P', 17.75, 23, 0, 2.5, 0.05, BIG, CAFE, 3],
    ['P', 4.95, 10.1, 4.1, 5.6, 0.05, BIG, OFFICE, 4], ['P', 11.4, 16.5, 4.1, 5.6, 0.05, BIG, OFFICE, 4], ['P', 17.75, 23, 4.2, 5.6, 0.05, BIG, OFFICE, 4],
    ['O', 0.4, 3.6, 0.3, 2.8, 0.05, BIG, OFFICE, 2],
    ['E', 0.15, 1, 0, 2.5, 0.05, DOOR], ['E', 1.5, 4, 0.4, 2.7, 0.05, BIG, CLOTHES], ['E', 0.2, 4.3, 4.2, 5.6, 0.05, BIG, OFFICE, 3],
    ['Y', 0.75, 6, 0.6, 3.4, 0.05, BIG, CLOTHES, 2], ['Y', 7.1, 9, 1, 3.3, 0.05, SHOP, CLOTHES], ['Y', 6.9, 11.2, 4.5, 5.6, 0.05, BIG, OFFICE, 3], ['Y', 12.9, 17, 3.3, 5.3, 0.05, BIG, OFFICE, 3],
  ],
  boxes: [
    ...strips.flatMap((s) => s.boxes),
    ...[[0, 0.28], [4.45, 4.9], [10.2, 11.2], [16.65, 17.6], [23.1, 23.7]].map(([a, z]) => ['P', a, z, -0.8, 5.7, 0, 0.2, PALE]), ['P', 0, 23.75, 5.7, 6.85, 0, 0.4, PALE],
    ...[3, 6.2, 9.05, 11.85, 14.65, 17.45, 20.35].map((u) => ['P', u, u + 0.22, 6.85, 16.3, 0, 0.6, PALE]), ...[3.25, 17.7].flatMap((u) => [8.4, 9.95, 11.55, 13.1, 14.7].map((y) => ['P', u, u + 2.63, y, y + 0.14, 0.05, 0.2, PALE])),
    ['P', 2.9, 20.6, 16.3, 17.1, 0, 0.8, PALE], ['P', 2.9, 20.6, 20, 20.6, 0, 1, PALE], ...Array.from({ length: 9 }, (_, k) => ['P', 3.1 + 2.14 * k, 3.3 + 2.14 * k, 17.1, 20, 0, 0.8, PALE]),
    ['P', -0.05, 23.75, 21.7, 22.6, -0.5, 1, PALE], ['E', 0, 4.56, 21.71, 22.59, -0.5, 0.5, PALE], ['V', 0, 3.75, 21.71, 22.59, -0.5, 0.45, PALE], ['Y', 0, 17.11, 21.7, 22.6, -0.5, 0.9, PALE], ['Q', 0, 1.22, 21.72, 22.58, -0.5, 0, PALE],
    // A pergola of dark steel before the café.
    ...[5, 9, 13].flatMap((u) => [['P', u, u + 0.14, -0.4, 2.95, 1.9, 2.04, 0x33353a], ['P', u, u + 0.14, 2.8, 2.95, 0.2, 1.9, 0x33353a]]), ['P', 5, 13.14, 2.95, 3.08, 1.9, 2.04, 0x33353a],
    ['P', 18.6, 23, 3.05, 4.12, 0, 0.35, 0xc2b522], ['E', 1.45, 4.35, 3.05, 4.12, 0, 0.35, 0x26305f], ['E', 0, 4.56, 5.7, 6.84, 0, 0.35, PALE], ['V', 0, 3.75, 5.7, 6.84, 0, 0.3, PALE],
    ['Y', 0, 4.95, 4.4, 5.8, 0, 0.95, 0xb9b7b7], ['Y', 0, 11.2, 5.8, 6.85, 0, 0.5, PALE], ['Y', 0.1, 0.62, -0.8, 3.5, 0, 0.14, PALE], ['Y', 6.1, 6.65, -0.8, 3.5, 0, 0.14, PALE],
    ['Y', 9.3, 10.05, 2.3, 2.95, 0, 0.38, 0xd6d6d0], ['Y', 10.25, 11, 2.3, 2.95, 0, 0.38, 0xd6d6d0], ['Y', 11.4, 12.2, -0.8, 17.1, 0, 0.9, PALE], ['Y', 6.4, 10.6, 6.85, 16.3, 0, 0.6, TILE],
    ...[8.4, 9.95, 11.55, 13.1, 14.7].map((y) => ['Y', 6.5, 10.5, y, y + 0.12, 0.62, 0.72, PALE]), ['Y', 6.3, 17.11, 16.3, 17.5, 0, 1, PALE], ['Y', 6.3, 17.11, 20.1, 20.6, 0, 0.8, PALE], ...[6.4, 8.5, 10.6, 12.7, 14.8, 16.8].map((u) => ['Y', u, u + 0.3, 17.5, 20.1, 0, 0.7, PALE]),
  ],
  boards: [
    ...air.boards, ['P', 0.32, 4.4, 3.2, 4.25, 0.1, 'easy', 0.3], ['P', 18.6, 23, 3.05, 4.12, 0.38, 'easy', 0.3], ['P', 12.3, 15.7, 3.3, 4.05, 0.12, 'lessons', 0.12], ['P', 18.4, 22.4, 2.53, 3, 0.12, 'berry', 0.35],
    ['E', 1.45, 4.35, 3.05, 4.12, 0.38, 'net', 0.35], ['E', 1.08, 1.42, 0.2, 2.9, 0.06, 'boutique'], ['E', 4.1, 4.46, 0.2, 2.9, 0.06, 'fashion'], ['E', 1.95, 3.5, 1.15, 2.4, 0.09, 'offer', 0.1],
    ['Y', 0, 4.95, 4.4, 5.8, 0.98, 'school', 0.35], ['Y', 0.16, 0.56, 0, 3.4, 0.17, 'boutique'], ['Y', 6.18, 6.58, 0, 3.4, 0.17, 'fashion'], ['Y', 0.65, 6.08, 3.5, 4.35, 0.06, 'letters'], ['Y', 12.8, 17, 0, 2.3, 0.06, 'cave'], ['Y', 12.8, 17, 2.35, 3.1, 0.08, 'parking', 0.15],
    ['M', 0.2, 3, 0, 5.6, 0.05, 'stack', 0.05], ['V', 0, 3.75, 0, 5.6, 0.02, 'wall'],
  ],
  pictures: {
    blue: [160, 90, mirror], easy: [440, 107, easy('', '#e3d324', 'So easy')], net: [300, 110, easy('#4fae3c', '#26305f', 'easy net', 'ΚΕΝΤΡΑ ΔΙΑ ΒΙΟΥ ΜΑΘΗΣΗΣ')], lessons: plate(340, 75, '#2c2e33', [['ΦΡΟΝΤΙΣΤΗΡΙΑ', 0.52, 'plain', 42, '#e6e6e4']]), berry: plate(400, 47, '#e9e4da', [['coffee berry', 0.5, 'brush', 40, '#7a2a22']]),
    boutique: [40, 320, pillar('BOUTIQUE VINTAGE')], fashion: [40, 320, pillar('VINTAGE FASHION')], offer: plate(150, 120, '#33363a', [['Επώνυμα ρούχα', 0.2, 'plain', 19, '#e8e8e6'], ['ανδρικά γυναικεία', 0.4, 'plain', 15, '#e8e8e6'], ['2,99€', 0.72, 'plain', 42, '#f2f2f0']]),
    school: [590, 167, school], letters: [500, 78, letters], cave: [210, 115, cave], parking: plate(420, 75, '#c9b48c', [['PARKING', 0.32, 'plain', 40, '#b3202a'], ['ΠΛΥΝΤΗΡΙΟ - ΛΙΠΑΝΤΗΡΙΟ', 0.76, 'plain', 25, '#33353a']]), stack: [260, 520, stack], wall: [220, 290, tiles(4, 6)],
  },
  glows: [['P', 20.4, 1.2, 3.4, 2.6, 1.8, 1.1], ['E', 2.8, 1.2, 2.6, 1.8, 1.9, 1.6], ['Y', 3.4, 1.2, 3.2, 1.9, 2, 1.6]],
  street: [['clear', 'P', -3.8, 1.6, 1.8, 'tree'], ['clear', 'P', 24.7, 1.7, 2.5, 'tree'], ['clear', 'E', 0.9, 2.9, 2, 'tree'], ['clear', 'Y', 9.9, 5.9, 2, 'tree'], ['clear', 'Y', 18.4, 6.1, 2, 'tree'], ['plane', 'Y', 3.4, 4.4, 1.2], ['scooter', 'Y', 1.2, 1.3], ['scooter', 'Y', 4.4, 1.3], ['scooter', 'Y', 8, 1.2]],
};

function bakery(g, w, h) { ground(g, w, h, '#2b2320'); (g.fillStyle = '#c4532f'), g.beginPath(), g.arc(w * 0.2, h * 0.45, h * 0.2, 0, 7), g.fill(), (g.fillStyle = '#e9c08a'), g.beginPath(), g.ellipse(w * 0.2, h * 0.46, h * 0.07, h * 0.13, 0.4, 0, 7), g.fill(), says(g, 'BAKERY', w * 0.56, h * 0.46, w * 0.56, 'plain', h * 0.32, '#d9b87c', 800); }
function voda(g, w, h) { ground(g, w, h, '#d01c26'); (g.fillStyle = '#f5f1f0'), g.beginPath(), g.arc(w * 0.12, h * 0.42, h * 0.24, 0, 7), g.fill(), (g.fillStyle = '#d01c26'), g.beginPath(), g.arc(w * 0.123, h * 0.46, h * 0.11, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.105, h * 0.42), g.quadraticCurveTo(w * 0.11, h * 0.26, w * 0.145, h * 0.23), g.lineTo(w * 0.13, h * 0.4), g.fill(), says(g, 'vodafone', w * 0.52, h * 0.44, w * 0.6, 'plain', h * 0.38, '#f5f1f0'), says(g, 'Πανόρμου 66', w * 0.81, h * 0.8, w * 0.32, 'plain', h * 0.17, '#f5f1f0', 500); }
function scrawl(g, w, h) { const r = dice(9); ground(g, w, h, '#8d8d86'); (g.strokeStyle = '#26272a'), (g.lineWidth = 5), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(w * 0.1, h * 0.6); for (let k = 0; k < 15; k++) g.quadraticCurveTo(w * (0.1 + 0.055 * k), h * (0.15 + 0.5 * r()), w * (0.14 + 0.053 * k), h * (k % 2 ? 0.66 : 0.3)); g.stroke(), g.beginPath(), g.moveTo(w * 0.12, h * 0.8), g.quadraticCurveTo(w * 0.5, h * 0.7, w * 0.85, h * 0.82), g.stroke(); }
const flats = {
  name: 'karystou-panormou bakery', at: AT, seed: 28661, levels: 6, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xb7ada0, slab: [0.3, 0x87858a], flats: { rail: 'glass', iron: 0x8f98a4, cloth: 0xb8763a, stripes: false },
  ring: [[-30.9, 29.2, 1], [-18.3, 21.4, 0], [-8.1, 36.9, 2], [-13.9, 40.6, 2], [-12, 43.7, 2], [-18.5, 47.9, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[7.2, 'flats'], [14.3, 'flats'], [14.86, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.9, 0, 0x6d6a66]],
  panes: [['S', 0.3, 5.5, 0, 2.6, 0.05, BIG, BAKERY, 3], ['S', 5.95, 8.2, 0, 2.35, 0.05, DOOR], ['S', 8.7, 13.5, 0, 2.15, 0.05, BIG, SMALL, 3]],
  boxes: [['S', 5.65, 5.85, -0.8, 4.7, 0, 0.15, 0x4c4a48], ['S', 8.35, 8.6, -0.8, 4.7, 0, 0.15, 0x77756f], ['S', 13.75, 14.86, -0.8, 4.8, 0, 0.12, 0xa79e92], ['S', 8.6, 13.7, 2.2, 3.95, 0, 0.2, 0xb01820]],
  cloths: [['S', 0.1, 5.7, 3.3, 1.8, 0.75, 0x5b5b60]],
  boards: [['S', 0.05, 5.62, 3.32, 4.7, 0.1, 'bakery', 0.3], ['S', 5.88, 8.32, 2.45, 4.6, 0.06, 'scrawl'], ['S', 8.6, 13.7, 2.42, 3.95, 0.23, 'voda', 0.5], ['S', 8.6, 13.7, 2.2, 2.4, 0.23, 'strip', 0.2]],
  pictures: { bakery: [560, 139, bakery], scrawl: [240, 210, scrawl], voda: [540, 162, voda], strip: plate(500, 22, '#1d1d20', [['vodafone', 0.52, 'plain', 17, '#efecec']]) },
  glows: [['S', 3, 1.2, 3.2, 2.4, 1.9, 1.1], ['S', 11.1, 1.2, 3.2, 2.2, 1.9, 1.4]],
  street: [['clear', 'S', 11.3, 1.1, 1.5, 'tree'], ['planter', 'S', 1.2, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_19': { 28648: sportHouse, 2138: wide, 28661: flats } };
