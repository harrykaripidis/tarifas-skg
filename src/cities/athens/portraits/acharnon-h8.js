// Αχαρνών, the office block with Alpha Bank, Plus café and ERGALEIOnet. Measured on Mapillary 586748023181994, 1492797911185771 and 1539117726542461 (August 2022), 1676106169402519, 993936844653526, 810734626595609,
// 449349570351624 and 555305076312793 (February 2022).
// The south front (S, C) is in none of the photos: it only repeats the bands of the others.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [-561, -4616];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PALE = 0xa3a4a2, LEDGE = 0xb4b4b0, DARK = 0x55524d, STEEL = 0xbfc0be;
const GF = 4, FH = 3.2, TOP = GF + 4 * FH;

const roller = (g, w, h) => { ground(g, w, h, '#8e9099'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#6d6f79'), g.fillRect(0, y, w, 2), (g.fillStyle = '#a0a2aa'), g.fillRect(0, y + 3, w, 1.5); (g.fillStyle = '#77787c'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); };
const louvre = (g, w, h) => { ground(g, w, h, '#3d3a38'); (g.fillStyle = '#6a6561'); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 4); (g.fillStyle = '#4b4744'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); };
const logo = (g, w, h) => {
  ground(g, w, h, '#1f4673'), (g.strokeStyle = g.fillStyle = '#f1f3f4'), (g.lineWidth = w * 0.06), g.beginPath(), g.arc(w / 2, h / 2, w * 0.35, 0, 7), g.stroke();
  (g.lineWidth = w * 0.085), g.beginPath(), g.moveTo(w * 0.5, h * 0.24), g.lineTo(w * 0.5, h * 0.76), g.moveTo(w * 0.28, h * 0.42), g.lineTo(w * 0.72, h * 0.42), g.moveTo(w * 0.5, h * 0.46), g.lineTo(w * 0.34, h * 0.7), g.moveTo(w * 0.5, h * 0.46), g.lineTo(w * 0.66, h * 0.7), g.stroke();
};
const station = (g, w, h) => {
  ground(g, w, h, '#4b4a68'); const red = '#d0404a';
  says(g, 'ΣΤΑΘΜΟΣ', w * 0.5, h * 0.1, w * 0.86, 'plain', h * 0.14, red, 800), says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.5, h * 0.25, w * 0.9, 'plain', h * 0.14, red, 800);
  says(g, '24', w * 0.66, h * 0.45, w * 0.5, 'plain', h * 0.24, red, 800), says(g, 'ΩΡΕΣ', w * 0.66, h * 0.66, w * 0.5, 'plain', h * 0.17, red, 800);
  (g.strokeStyle = red), (g.lineWidth = w * 0.045), g.beginPath(), g.moveTo(w * 0.9, h * 0.78), g.lineTo(w * 0.3, h * 0.78), g.arc(w * 0.3, h * 0.62, h * 0.16, Math.PI / 2, Math.PI * 1.5), g.lineTo(w * 0.34, h * 0.46), g.stroke();
  (g.fillStyle = red), g.beginPath(), g.moveTo(w * 0.33, h * 0.38), g.lineTo(w * 0.47, h * 0.46), g.lineTo(w * 0.33, h * 0.54), g.fill(), (g.fillStyle = '#b8a889'), g.fillRect(w * 0.1, h * 0.88, w * 0.8, h * 0.05);
};
const cafe = (g, w, h) => {
  ground(g, w, h, '#1d1a1b'), (g.strokeStyle = '#b3222f'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.05, h * 0.42), g.lineTo(w * 0.4, h * 0.42), g.moveTo(w * 0.6, h * 0.66), g.lineTo(w * 0.95, h * 0.66), g.stroke();
  g.beginPath(), g.arc(w / 2, h * 0.5, h * 0.4, 0, 7), g.stroke();
  says(g, 'plus', w / 2, h * 0.44, h * 0.8, 'comic', h * 0.36, '#d8303d'), says(g, 'café', w / 2, h * 0.7, h * 0.6, 'plain', h * 0.22, '#f2ece2');
  says(g, 'pies   sandwiches   snacks', w * 0.22, h * 0.28, w * 0.33, 'plain', h * 0.12, '#e6cf9a', 400), says(g, 'coffee   juices   soft drinks', w * 0.78, h * 0.52, w * 0.33, 'plain', h * 0.12, '#e6cf9a', 400);
};
/** The glass of the café terrace: black below, frosted stripes, dark behind. */
const terrace = (bays) => (g, w, h) => {
  ground(g, w, h, '#17181a'); const r = dice(9);
  for (let k = 0; k < bays * 5; k++) (g.fillStyle = ['#4d6b34', '#6f8b45', '#39502c'][k % 3]), g.beginPath(), g.arc(w * r(), h * (0.5 + 0.12 * r()), 7 + 8 * r(), 0, 7), g.fill();
  (g.fillStyle = 'rgba(200,210,206,.55)'), g.fillRect(0, h * 0.34, w, h * 0.32), (g.fillStyle = 'rgba(40,46,46,.5)'); for (let y = 0.37; y < 0.52; y += 0.035) g.fillRect(0, h * y, w, 2);
  (g.fillStyle = '#121213'), g.fillRect(0, h * 0.66, w, h * 0.34); for (let k = 0; k <= bays; k++) g.fillRect((w * k) / bays - 5, 0, 10, h);
};
/** Tools behind glass. ladders: where they stand, as a share of the width; door: the same for the open door. */
const tools = (bars, seed, door, ladders, poster) => (g, w, h) => {
  ground(g, w, h, '#2a2c2d'); const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4c5254'), f.addColorStop(1, '#232425'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(235,240,235,.5)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.08 + 0.24 * k), h * 0.09, w * 0.1, 3);
  for (const y of [0.42, 0.6, 0.78]) {
    (g.fillStyle = '#585c5d'), g.fillRect(0, h * y, w, 3);
    for (let x = 4; x < w; x += 9 + 12 * r()) { const t = h * (0.05 + 0.09 * r()), b = 5 + 9 * r(); (g.fillStyle = ['#a34d28', '#84322b', '#8d8d89', '#3b4043', '#4a5a62', '#74706a', '#2f3335'][Math.floor(7 * r())]), g.fillRect(x, h * y - t, b, t); }
  }
  for (let k = 0; k < bars * 2; k++) { const x = w * (0.04 + 0.92 * r()), y = h * 0.9; (g.fillStyle = k % 3 ? '#c4552a' : '#a8322b'), g.fillRect(x, y - h * 0.09, 24, h * 0.08), (g.fillStyle = '#141414'), g.beginPath(), g.arc(x + 5, y, 6, 0, 7), g.arc(x + 21, y, 6, 0, 7), g.fill(), (g.strokeStyle = '#7d8182'), (g.lineWidth = 2), g.beginPath(), g.moveTo(x + 22, y - h * 0.08), g.lineTo(x + 36, y - h * 0.27), g.stroke(); }
  (g.fillStyle = '#151617'), g.fillRect(w * door[0], h * 0.12, w * (door[1] - door[0]), h * 0.88);
  if (poster) (g.fillStyle = '#d5e2cf'), g.fillRect(w * 0.8, h * 0.06, w * 0.19, h * 0.36), (g.fillStyle = '#7fa564'), g.fillRect(w * 0.8, h * 0.28, w * 0.19, h * 0.1), (g.fillStyle = '#e0662a'), g.fillRect(w * 0.83, h * 0.12, w * 0.06, h * 0.12);
  if (poster) (g.fillStyle = '#e8dd55'), g.fillRect(w * 0.27, h * 0.07, w * 0.14, h * 0.08), says(g, 'KÄRCHER', w * 0.34, h * 0.11, w * 0.12, 'plain', h * 0.055, '#1b1b1b', 800);
  for (const x of ladders) { (g.strokeStyle = '#d9dbda'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * x + 7, h * 0.2), g.lineTo(w * x + 25, h * 0.2), g.lineTo(w * x + 34, h); for (let y = 0.28; y < 1; y += 0.09) g.moveTo(w * x + 4, h * y), g.lineTo(w * x + 30, h * y); g.stroke(); }
  (g.fillStyle = '#a9adad'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h); g.fillRect(0, h - 7, w, 7);
};
const stihl = (g, x, y, w, h) => { (g.fillStyle = '#e8641f'), g.fillRect(x, y, w, h), says(g, 'STIHL', x + w / 2, y + h * 0.54, w * 0.8, 'plain', h * 0.6, '#fff', 800); };
const electro = (g, w, h) => {
  ground(g, w, h, '#77787a'), (g.fillStyle = '#d9d6cf'), g.fillRect(0, 0, w, h * 0.34), says(g, 'ΗΛΕΚΤΡΟΣΕΡΒΙΣ Ε.Π.Ε.', w * 0.4, h * 0.18, w * 0.7, 'plain', h * 0.2, '#c0563f');
  says(g, 'Γεωργικά Μηχανήματα - Ηλεκτρικά Εργαλεία', w * 0.28, h * 0.52, w * 0.52, 'plain', h * 0.12, '#24262a'), says(g, 'Γνήσια Ανταλλακτικά', w * 0.28, h * 0.72, w * 0.4, 'plain', h * 0.12, '#24262a'), stihl(g, w * 0.57, h * 0.36, w * 0.43, h * 0.64);
};
const service = (g, w, h) => {
  ground(g, w, h, '#a5432a'), says(g, 'SERVICE CENTER', w * 0.44, h * 0.54, w * 0.72, 'plain', h * 0.8, '#17110f', 800);
  (g.fillStyle = '#1d1b1b'), g.fillRect(w * 0.83, h * 0.3, w * 0.07, h * 0.45), g.fillRect(w * 0.91, h * 0.3, w * 0.07, h * 0.45), says(g, 'AEG', w * 0.945, h * 0.53, w * 0.06, 'plain', h * 0.3, '#e8e4dc', 800);
};
const ergaleio = (g, w, h) => {
  ground(g, w, h, '#e4e4e0'), stihl(g, 0, 0, w * 0.19, h), (g.fillStyle = '#3a9aa0'), g.beginPath(), g.arc(w * 0.33, h * 0.5, h * 0.26, 0, 7), g.fill(), (g.fillStyle = '#e4e4e0'), g.beginPath(), g.arc(w * 0.335, h * 0.45, h * 0.12, 0, 7), g.fill();
  says(g, 'ERGALEIOnet.gr', w * 0.6, h * 0.54, w * 0.44, 'plain', h * 0.55, '#2b3036', 800), stihl(g, w * 0.88, 0, w * 0.12, h);
};
const garage = (g, w, h) => {
  ground(g, w, h, '#1b1c1e'); (g.fillStyle = '#34373a'); for (let y = 0.2; y < 0.9; y += 0.14) g.fillRect(0, h * y, w, 3);
  (g.fillStyle = '#8e8f8d'), g.fillRect(w * 0.48, 0, w * 0.035, h), g.fillRect(0, 0, w, h * 0.12);
};
const bay = (g, w, h) => { ground(g, w, h, '#121315'), (g.fillStyle = '#3b3f42'), g.fillRect(w * 0.5, h * 0.2, w * 0.2, h * 0.4), (g.fillStyle = '#23262a'), g.fillRect(0, h * 0.82, w, h * 0.18); };

const ring = [[40.2, 1.9, 2], [21.6, -2.2, 2], [19.3, 8.3, 2], [32.2, 11.4, 2], [38.6, 13.6, 0], [35.9, 27.4, 1], [7, 18.4, 1], [1.5, 16.8, 1], [-1.4, -16.4, 1], [1.9, -19.6, 1], [42.7, -10.6, 0]];
const long = ring.map(([x, z], i) => { const [a, b] = ring[(i + 1) % ring.length]; return Math.hypot(a - x, b - z); });
const L = long[7], T = long[8], R = long[9], S = long[5], C = long[6];

const row = (f, a, z, s, lo = 0.75, hi = 2.4) => ['' + f, a, z, GF + FH * (s - 1) + lo, GF + FH * (s - 1) + hi, 0.04, BIG, OFFICE, Math.round((z - a) / 1.47), s];
const posts = ([f, a, z, y0, y1, , , , n]) => Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a) * k) / n; return [f, u - 0.05, u + 0.05, y0, y1, 0, 0.1, STEEL]; });
const seen = [...[2, 3, 4].flatMap((s) => [row('L', 0.9, L - 0.3, s), row('R', 0.6, R - 0.9, s)]), row('L', 15.3, L - 0.3, 1, 0.85, 2.5), row('R', 4.4, 13.2, 1, 0.85, 1.5)];
const unseen = [1, 2, 3, 4].flatMap((s) => [row('S', 0.4, S - 0.4, s), row('C', 0.4, C - 0.4, s)]);
const shutters = { L: [[2.6, 5.6], [6.7, 9.7], [11, 13.9]], R: [[15, 18.4], [19.8, 23], [23.9, 27.4], [28.2, 31.6], [32.4, 35.4], [35.9, 39.3]] };

const block = {
  name: 'acharnon-h8 offices', at: AT, seed: 12993, levels: 5, gf: GF, fh: FH, back: 0, first: 9, sun: false, paint: PALE, slab: [0.2, LEDGE], worn: 0.4,
  ring,
  frames: { S: { wall: 5 }, C: { wall: 6 }, L: { wall: 7 }, T: { wall: 8 }, R: { wall: 9 }, east: { wall: 7, from: [21.2, 2.5], to: [21.2, 0] }, west: { wall: 7, from: [15.8, 0], to: [15.8, 2.5] } },
  storeys: Object.fromEntries(long.map((m, i) => [i, [[m, 'blind']]])),
  plain: ['S', 'C', 'L', 'T', 'R'].map((f) => [f, 0, null, -0.8, GF, 0, PALE]),
  panes: [...seen, ...unseen, ['L', 14.2, 15.6, 0, 2.7, 0.05, BIG, OFFICE]],
  boxes: [
    ...seen.flatMap(posts),
    ...[['L', L], ['R', R], ['S', S], ['C', C]].flatMap(([f, m]) => [...[2, 3, 4].map((s) => [f, 0, m, GF + FH * (s - 1) + 0.05, GF + FH * (s - 1) + 0.65, 0, 0.45, LEDGE]), [f, 0, m, TOP - 0.4, TOP + 0.9, 0, 0.45, LEDGE], [f, 0, m, 3.9, 4.75, 0, 1, LEDGE]]),
    ['T', 0, T, GF, TOP + 1.2, 0, 0.12, 0xc3bcb0], ['T', 0, T, -0.8, GF, 0, 0.12, 0xb4b5b3],
    ['T', 1.9, 3.7, 4.9, 6.7, 0.12, 0.4, 0x1f4673], ['L', 0.5, 0.62, 11.6, 14, 0.45, 1.45, 0x2a4c86],
    ['L', 21.6, 23.1, 4.85, 6.5, 0.05, 0.12, 0xc08a35],
    ['L', 15.8, 21.2, -0.6, 3.75, 0, 2.5, 0xaeaba3], ['L', 15.9, 21.5, 4, 5.55, 0, 1.15, 0x1d1a1b],
    ['L', 25.75, 26.05, -0.8, 3.9, 0, 0.35, STEEL], ['R', 13.2, 13.7, -0.8, 7, 0, 0.3, LEDGE], ['R', 9.75, 10.2, -0.8, 3.9, 0, 0.2, LEDGE], ['R', 4.4, 13.2, 3.1, 3.85, 0, 0.3, 0xa81f2b],
  ],
  hedges: [['R', 13.4, 17.6, 2.8, 1.1]],
  rails: [['L', 8.8, 11.9, -0.1, 0.95, 7.4, 'bars', 0x35463a], ['L', 19.1, 22.7, -0.1, 0.95, 7.4, 'bars', 0x35463a], ['L', 25, 28.5, -0.1, 0.95, 7.4, 'bars', 0x35463a]],
  cloths: [['L', 26.1, L - 0.1, 3.88, 1.4, 0.3, 0xdc8a2c]],
  boards: [
    ...Object.entries(shutters).flatMap(([f, all]) => all.map(([a, z]) => [f, a, z, 0, 3.4, 0.05, 'roller'])),
    ['L', 0.9, 8, 4.8, 6.6, 0.05, 'louvre'], ['L', 8, 15.1, 4.8, 6.6, 0.05, 'louvre'], ...[0, 1, 2, 3].map((k) => ['R', 13.8 + 6.75 * k, 20.55 + 6.75 * k, 4.8, 6.6, 0.05, 'louvre']),
    ['L', 6.6, 10.2, 3.45, 3.85, 0.07, 'bank'], ['R', 18.5, 21.5, 3.45, 3.85, 0.07, 'bank'], ['T', 1.9, 3.7, 4.9, 6.7, 0.43, 'logo', 0.4], ['T', 1, 3.6, 8.6, 11.6, 0.16, 'station'],
    ['L', 15.9, 21.5, 4, 5.55, 1.18, 'cafe', 0.3], ['L', 15.85, 21.15, 0, 2.75, 2.53, 'terrace', 0.1], ['east', 0.05, 2.45, 0, 2.75, 0.03, 'side', 0.1], ['west', 0.05, 2.45, 0, 2.75, 0.03, 'side', 0.1],
    ['L', 21.4, 25.7, 0, 3, 0.06, 'shop', 0.3], ['L', 21.4, 25.7, 3, 3.88, 0.3, 'electro', 0.2], ['L', 26.1, L - 0.05, 0, 2.95, 0.06, 'store', 0.3], ['L', 26.1, L - 0.05, 2.85, 3.6, 0.35, 'service', 0.2], ['L', 27.7, L, 4.02, 4.68, 1.04, 'ergaleio', 0.4],
    ['R', 5.2, 9.7, 0, 3.1, 0.05, 'garage'], ['R', 10.25, 13.15, 0, 3.1, 0.05, 'bay'], ['R', 4.4, 9.75, 3.12, 3.83, 0.33, 'parking', 0.2], ['R', 9.75, 13.15, 3.12, 3.83, 0.33, 'wash', 0.2],
  ],
  pictures: {
    roller: [240, 260, roller], louvre: [420, 110, louvre], logo: [180, 180, logo], station: [234, 270, station], cafe: [616, 170, cafe], terrace: [530, 275, terrace(4)], side: [220, 250, terrace(2)],
    shop: [430, 300, tools(3, 21, [0.36, 0.64], [0.84])], store: [700, 286, tools(4, 5, [0.27, 0.48], [0.58, 0.65, 0.72], true)], electro: [430, 88, electro], service: [700, 73, service], ergaleio: [620, 73, ergaleio],
    garage: [360, 248, garage], bay: [200, 214, bay],
    bank: plate(300, 34, '#b9b8b3', [['ALPHA BANK', 0.54, 'plain', 26, '#5c6470']]), parking: plate(480, 64, '#b3202c', [['Parking', 0.54, 'plain', 42, '#efe6e2']]), wash: plate(320, 66, '#b3202c', [['Πλύσιμο - Λίπανση', 0.54, 'plain', 38, '#efe6e2']]),
  },
  glows: [['L', 23.5, 1.3, 3, 2.6, 2, 1], ['L', 29.6, 1.5, 4, 2.8, 2, 1.1]],
  street: [
    ['clear', 'L', 11, 6.4, 1.5, 'tree'], ['clear', 'L', 29.9, 7.2, 1.5, 'tree'], ['clear', 'R', 24.3, 2.1, 1.5, 'tree'], ['clear', 'R', 31.8, 1.9, 1.5, 'tree'], ['clear', 'R', 39.3, 1.7, 1.5, 'tree'],
    ['plane', 'L', 12.9, 5.85, 1], ['mulberry', 'R', 24, 2.8, 0.8], ['mulberry', 'R', 19.5, 2.4, 0.6],
    ['mulberry', 'R', 35.6, 2.6, 0.6], ['mulberry', 'R', 39.3, 2.6, 0.7], ['bush', 'R', 27, 2.6, 0.8], ['bush', 'R', 37.2, 1.9, 0.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_8': { 12993: block } };
