// Γύζη with Μομφεράτου in Γκύζη. Measured on Mapillary 1057540578502040, 1206359490174369, 3225605381046846, 480290393893051, 1144363369753801, 383485860399213, 824693762251995,
// 548065500363305 and 546754170312971 (all of February 2022). See src/world/portrait.js for what the numbers are.
// The two northern houses stand on pillars along Γύζη, and the map has their outline at the edge of the balconies: the inner walls of the arcades have frames of their own.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1182, -1677];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, tag) => (g, w, h) => {
  ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  if (tag) { (g.strokeStyle = tag), (g.lineWidth = 7), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * (0.16 + 0.14 * k), h * 0.62), g.bezierCurveTo(w * (0.1 + 0.14 * k), h * 0.3, w * (0.34 + 0.14 * k), h * 0.3, w * (0.24 + 0.14 * k), h * 0.64); g.stroke(); }
};
/** Lines nobody can read, where the photo has small print. */
const scrawl = (g, x, y, wide, rows, step, col) => { (g.fillStyle = col); const r = dice(7); for (let k = 0; k < rows; k++) g.fillRect(x, y + k * step, wide * (0.55 + 0.45 * r()), step * 0.45); };

// The key shop.
const YELLOW = '#f0aa1c', INK = '#33276f';
function keys(g, w, h) {
  ground(g, w, h, YELLOW), (g.fillStyle = INK), g.fillRect(0, h * 0.88, w, h * 0.05), g.fillRect(w * 0.05, h * 0.1, h * 0.76, h * 0.72);
  (g.strokeStyle = YELLOW), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.05 + h * 0.28, h * 0.35, h * 0.14, 0, 7), g.moveTo(w * 0.05 + h * 0.38, h * 0.45), g.lineTo(w * 0.05 + h * 0.64, h * 0.72), g.stroke();
  says(g, 'ΤΟ ΦΤΗΝΟ ΚΛΕΙΔΙ', w * 0.58, h * 0.48, w * 0.72, 'plain', h * 0.52, INK, 900);
}
const strip = (g, w, h) => { ground(g, w, h, YELLOW), scrawl(g, w * 0.1, h * 0.3, w * 0.8, 1, h * 0.8, INK); };
function west(g, w, h) {
  ground(g, w, h, '#b9b4b0'), (g.strokeStyle = '#7d7a78'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6);
  says(g, 'WEST', w * 0.5, h * 0.4, w * 0.8, 'plain', h * 0.52, '#8d1457', 900), says(g, 'club', w * 0.72, h * 0.78, w * 0.4, 'brush', h * 0.32, '#8d1457');
}
const daub = (g, w, h) => { ground(g, w, h, '#b7a58d'), (g.strokeStyle = '#b0392f'), (g.lineWidth = 4), g.beginPath(); const r = dice(5); for (let k = 0; k < 13; k++) { const x = w * (0.06 + 0.07 * k); g.moveTo(x, h * (0.3 + 0.1 * r())), g.lineTo(x + 9 * r(), h * 0.6), g.lineTo(x + 14, h * (0.3 + 0.2 * r())); } g.stroke(); };

const CREAM = 0xe4dcc2, POST = 0xd6d0c2, IRON = 0x3c3733;
const keyshop = {
  name: 'nikolaou-momferatou keys', at: AT, seed: 24159, levels: 4, gf: 5.2, fh: 3.05, back: 0, first: 1, paint: CREAM, slab: [0.24, 0xcfc6b2], worn: 0.25,
  ring: [[-20.9, -2.57, 1], [-4.8, 1.1, 1], [-6.6, 10.8, 0], [-17.8, 8.2, 2], [-17.1, 5.3, 2], [-22.5, 4, 0]],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  frames: { N: { wall: 0 }, G: { wall: 1 } },
  storeys: { 0: [[8.2, 'flats'], [16.51, 'flats']], 1: [[9.86, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, POST], ['G', 0, null, -0.8, 5.2, 0, POST]],
  panes: [
    ['N', 1.2, 3.8, 0.35, 3, 0.05, BIG, SMALL], ['N', 4.4, 7, 0.35, 3, 0.05, BIG, SMALL], ['N', 1.2, 3.8, 3.95, 4.95, 0.05, BIG, OFFICE], ['N', 4.4, 7, 3.95, 4.95, 0.05, BIG, OFFICE],
    ['N', 7.8, 9.5, 0, 3, 0.05, SHOP, SMALL], ['N', 10.5, 13, 0, 2.9, 0.05, SHOP, CLOTHES], ['N', 13.3, 14.6, 0.5, 2.9, 0.05, BIG, CLOTHES],
    ['G', 0.6, 2.4, 0, 2.7, 0.05, DOOR], ['G', 3.8, 5.6, 0.3, 3, 0.05, BIG, SMALL], ['G', 6.3, 8.8, 0.3, 3, 0.05, BIG, SMALL], ['G', 3.8, 5.6, 3.95, 4.95, 0.05, BIG, OFFICE], ['G', 6.3, 8.8, 3.95, 4.95, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ['N', -0.3, 7.3, 3.1, 3.9, 0, 0.5, 0xf0aa1c], ['G', 3.6, 10.1, 3.12, 3.88, 0, 0.48, 0xf0aa1c],
    ['G', 0.5, 3.2, 2.85, 3.3, 0, 0.25, 0x2f2624], ['G', 0.4, 3.3, 2.72, 2.82, 0, 0.7, 0xd9d6ce], ['G', 0.1, 0.9, 4.1, 4.75, 0, 0.4, 0xdedbd2],
    ['N', 7.8, 8.6, 4.3, 4.9, 0, 0.4, 0xd5d2ca], ['N', 8.75, 9.55, 4.3, 4.9, 0, 0.4, 0xd5d2ca], ['N', 9.7, 10.5, 4.3, 4.9, 0, 0.4, 0xd5d2ca], ['N', 9.7, 10.3, 0, 4.1, 0, 0.12, 0x7c5f50],
    ['N', 16.5, 18.9, -0.8, 1.9, -0.3, 0, 0xb7a58d],
    ['N', -1.3, 16.5, 14.35, 14.6, 0, 1.4, 0xb9ab93], ['G', 0, 9.86, 14.36, 14.59, 0, 1.38, 0xb9ab93],
  ],
  boards: [['N', -0.3, 7.3, 3.1, 3.9, 0.52, 'keys', 0.35], ['G', 3.6, 10.1, 3.12, 3.88, 0.5, 'keys', 0.35], ['N', 1.2, 7, 2.5, 2.7, 0.08, 'strip'], ['G', 3.8, 5.6, 2.5, 2.7, 0.08, 'strip'], ['G', 6.3, 8.8, 2.5, 2.7, 0.08, 'strip'],
    ['N', 10.4, 13.7, 3.05, 4.2, 0.2, 'west', 0.25], ['N', 14.8, 18.8, 1, 1.8, 0.04, 'daub'], ['G', 9.05, 9.6, 4.5, 4.85, 0.04, 'name']],
  pictures: { keys: [700, 80, keys], strip: [200, 14, strip], west: [330, 115, west], daub: [320, 64, daub], name: plate(66, 42, '#1f4796', [['ΟΔΟΣ', 0.28, 'plain', 11, '#fff'], ['ΓΥΖΗ Ν.', 0.68, 'plain', 14, '#fff']]) },
  glows: [['N', 4, 1.2, 3, 2.6, 1.8, 1.1], ['G', 6.6, 1.2, 3, 2.6, 1.8, 1.1]],
  street: [['clear', 'N', 4, 1.6, 4, 'stuff'], ['clear', 'N', 12, 1.6, 4, 'stuff'], ['clear', 'G', 5, 1.6, 5, 'stuff'],
    ['orange', 'N', 5.4, 0.8, 0.7], ['orange', 'N', 9.3, 0.8, 0.7], ['orange', 'N', 13.9, 0.8, 0.85], ['orange', 'N', 17.4, 0.8, 0.95], ['scooter', 'G', 1.4, 1.9, 60], ['scooter', 'G', 2.6, 1.9, 60], ['scooter', 'G', 3.8, 1.9, 60]],
};

// The optician.
function optics(g, w, h) {
  ground(g, w, h, '#8d8376'), (g.shadowColor = '#3a332c'), (g.shadowOffsetX = 3), (g.shadowOffsetY = 3), [...'Οπτικά'].forEach((c, k) => says(g, c, w * (0.3 + 0.08 * k), h * 0.5, w * 0.085, 'slab', h * 0.95, '#e6e1d8', 800)), (g.shadowColor = 'transparent');
}
const lens = (g, w, h) => {
  ground(g, w, h, '#2a2422'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a3a33'), f.addColorStop(1, '#1c1a1b'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  (g.strokeStyle = '#c9a44e'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.47, h * 0.32), g.lineTo(w * 0.55, h * 0.46), g.moveTo(w * 0.55, h * 0.32), g.lineTo(w * 0.47, h * 0.46), g.stroke();
  says(g, 'varilux', w * 0.3, h * 0.4, w * 0.3, 'brush', h * 0.09, '#eee8dc'), says(g, 'series', w * 0.7, h * 0.4, w * 0.24, 'plain', h * 0.06, '#eee8dc'), scrawl(g, w * 0.3, h * 0.53, w * 0.42, 2, h * 0.04, '#c9c1b2');
  (g.fillStyle = '#d8dcdc'); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * (0.05 + 0.035 * k), h * (0.24 - 0.03 * k), 6, 0, 7), g.fill();
};
const sales = (g, w, h) => {
  ground(g, w, h, '#3a3532'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f6460'), f.addColorStop(1, '#23211f'), (g.fillStyle = f), g.fillRect(5, 5, w * 0.64, h - 10), g.fillRect(w * 0.69, 5, w * 0.29, h - 10);
  says(g, 'WINTER', w * 0.3, h * 0.4, w * 0.2, 'plain', h * 0.035, '#fff'), says(g, 'SALES', w * 0.3, h * 0.47, w * 0.42, 'plain', h * 0.1, '#fff', 800), (g.fillStyle = '#fff'), g.fillRect(w * 0.1, h * 0.425, w * 0.4, 2), g.fillRect(w * 0.1, h * 0.525, w * 0.4, 2);
  (g.fillStyle = '#a9cfdc'), g.fillRect(w * 0.06, h * 0.78, w * 0.4, h * 0.18), (g.fillStyle = '#d8ded8'), g.fillRect(w * 0.71, h * 0.35, w * 0.08, h * 0.26);
};
const hair = (g, w, h) => {
  ground(g, w, h, '#4c423d'), (g.fillStyle = '#7c8f8c'), g.fillRect(w * 0.1, 0, w * 0.86, h * 0.68), (g.fillStyle = '#2f62ad'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(w * 0.1, h * 0.7, w * 0.86, h * 0.28);
  (g.fillStyle = '#d8583c'); for (const [x, y] of [[0.3, 0.48], [0.55, 0.5], [0.78, 0.46]]) g.beginPath(), g.arc(w * x, h * y, h * 0.045, 0, 7), g.fill();
  (g.fillStyle = '#e9c23a'), g.fillRect(w * 0.66, h * 0.8, w * 0.2, h * 0.16), (g.fillStyle = '#d3423c'), g.fillRect(w * 0.42, h * 0.8, w * 0.18, h * 0.16), (g.fillStyle = '#e8ebee'), g.fillRect(w * 0.17, h * 0.8, w * 0.18, h * 0.16);
};
const BROWN = 0x826c5a, STONE = 0xbfb3a2, TRIM = 0xe2ddd3;
const optician = {
  name: 'nikolaou-momferatou optician', at: AT, seed: 30473, levels: 5, gf: 4, fh: 3.1, back: 1, first: 1, paint: BROWN, slab: [0.24, 0x9d8b7a], worn: 0.3,
  ring: [[16.5, 17.3, 0], [1.8, 13.4, 1], [4.3, 3.5, 1], [19.2, 7.2, 0]],
  flats: { rail: 'ornate', iron: 0x37302c, cloth: 0xcfc9bb, stripes: true },
  frames: { G: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[5.6, 'flats'], [10.21, 'flats']], 2: [[8.4, 'blind'], [15.35, 'flats', { cloth: false }]] },
  plain: [['G', 0, null, -0.8, 4, 0, STONE], ['N', 0, 8.4, -0.8, 4, 0, 0x74614f, 0.4], ['N', 8.4, null, -0.8, 4, 0, STONE]],
  panes: [...[0, 1].flatMap((k) => [[0.9, 2.3], [3.3, 4.8], [5.8, 7.3]].map(([a, z]) => ['N', a, z, 4.9 + 3.1 * k, 6.5 + 3.1 * k, 0.05, WINDOW, 0, 1, k + 1])),
    ['N', 0.9, 2.5, 10.25, 12.6, 0.04, WINDOW, 0, 1, 3], ['N', 4.6, 6.2, 10.25, 12.6, 0.04, WINDOW, 0, 1, 3], ['N', 4.4, 5.8, 0, 2.6, 0.05, DOOR], ['N', 0.8, 2.6, 0.9, 2.5, 0.05, SHOP, SMALL], ['N', 7.3, 9.3, 0.4, 3, 0.05, BIG, SMALL], ['G', 3.85, 6.05, 0.3, 3.05, 0.05, BIG, SMALL]],
  boxes: [
    ...[0, 1].flatMap((k) => [[0.9, 2.3], [3.3, 4.8], [5.8, 7.3]].map(([a, z]) => ['N', a - 0.1, z + 0.1, 4.78 + 3.1 * k, 4.9 + 3.1 * k, 0, 0.12, TRIM])),
    ['N', 0, 8.4, 9.96, 10.2, 0, 1.2, 0x9d8b7a], ['N', 0, 8.4, 3.8, 4, 0, 0.18, 0x9d8b7a], ['N', 4.1, 4.4, 0, 2.9, 0, 0.12, TRIM], ['N', 5.8, 6.1, 0, 2.9, 0, 0.12, TRIM], ['N', 4.1, 6.1, 2.6, 2.9, 0, 0.14, TRIM], ['N', 6.3, 7.3, 3, 3.75, 0, 0.4, 0xd9d6ce],
    ['N', 14.45, 15.35, -0.8, 4, 0, 0.1, 0xcdc3b3], ['N', 9.4, 9.8, -0.8, 3.1, 0, 0.1, 0xcdc3b3], ['G', 0, 0.7, -0.8, 4, 0, 0.1, 0xcdc3b3], ['G', 3.45, 3.8, -0.8, 3.1, 0, 0.1, 0xcdc3b3], ['G', 6.1, 6.5, -0.8, 3.1, 0, 0.1, 0xcdc3b3], ['G', 8.9, 9.4, -0.8, 3.1, 0, 0.1, 0xcdc3b3],
  ],
  rails: [['N', 0.05, 8.4, 10.2, 0.95, 1.14, 'bars', 0xdad6cd]],
  cloths: [['G', 6.4, 9.6, 3.2, 0.9, 0.3, 0xdcd8ce]],
  boards: [['G', 0.8, 5.9, 3.15, 3.75, 0.12, 'optics', 0.2], ['N', 9.6, 14.4, 3.15, 3.75, 0.12, 'optics', 0.2], ['N', 9.9, 14.35, 0.25, 3.05, 0.06, 'lens', 0.12], ['G', 0.75, 3.4, 0.05, 3.05, 0.06, 'sales', 0.12], ['G', 6.55, 8.85, 0.1, 2.8, 0.06, 'hair', 0.12], ['G', 6.1, 8.9, 3.25, 3.85, 0.14, 'barber', 0.3], ['G', 9.45, 10.1, 0.7, 2.4, 0.04, 'bills']],
  pictures: { optics: [480, 60, optics], lens: [445, 280, lens], sales: [265, 300, sales], hair: [230, 270, hair], barber: plate(280, 60, '#26365e', [['ΚΟΜΜΩΤΗΡΙΟ', 0.54, 'plain', 32, '#d9b65a']]),
    bills: [65, 170, (g, w, h) => { ground(g, w, h, '#ded9cf'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#c5524a' : '#f3f0ea'), g.fillRect(4, 4 + k * 42, w - 8, 38), scrawl(g, 9, 10 + k * 42, w - 20, 4, 7, '#554c48'); }] },
  glows: [['G', 2.2, 1.2, 2.8, 2.4, 1.8, 1.1], ['N', 12, 1.2, 3, 2.6, 1.8, 1.1]],
  street: [['clear', 'G', 3, 1.5, 3, 'stuff'], ['clear', 'G', 8, 1.5, 3, 'stuff'], ['clear', 'N', 8, 1.5, 6, 'stuff'], ...[1.4, 3, 4.6, 6.2, 7.8, 9.4].map((u) => ['bollard', 'G', u, 1.7]), ['orange', 'N', 2.8, 0.8, 0.85], ['orange', 'N', 7.2, 0.8, 0.75]],
};

// The house on pillars with the bus stop.
const bills = (g, w, h) => { ground(g, w, h, '#6b6866'); const r = dice(23); for (let k = 0; k < 60; k++) (g.fillStyle = ['#7c7977', '#5a5756', '#8a8785'][k % 3]), g.fillRect(w * r(), h * r(), 14 * r(), 26 * r());
  for (const [y, a, c] of [[0.36, 0.17, '#e3d534'], [0.54, 0.12, '#cfd6da'], [0.67, 0.14, '#df7a35']]) (g.fillStyle = c), g.fillRect(w * 0.1, h * y, w * 0.8, h * a), scrawl(g, w * 0.18, h * (y + 0.02), w * 0.62, 4, h * a * 0.22, 'rgba(120,40,40,.7)'); };
function fashion(g, w, h) {
  ground(g, w, h, '#3d5f9f'), says(g, 'Φρόσω', w * 0.5, h * 0.13, w * 0.8, 'brush', h * 0.2, '#e8ecf2'), says(g, 'Γυναικεία Μόδα', w * 0.58, h * 0.25, w * 0.7, 'plain', h * 0.05, '#e8ecf2');
  (g.fillStyle = '#23282d'), g.fillRect(w * 0.1, h * 0.31, w * 0.8, h * 0.67), (g.fillStyle = '#4b555b'), g.fillRect(w * 0.13, h * 0.33, w * 0.5, h * 0.62), says(g, 'ΕΚΠΤΩΣΕΙΣ', w * 0.55, h * 0.58, w * 0.4, 'plain', h * 0.04, '#fff');
}
function linen(g, w, h) {
  ground(g, w, h, '#8f8b7c'); for (const x of [0.02, 0.52]) (g.fillStyle = '#a49f8e'), g.fillRect(w * x, h * 0.02, w * 0.46, h * 0.2), says(g, "d'oro", w * (x + 0.23), h * 0.125, w * 0.36, 'plain', h * 0.15, '#6a6558', 800), (g.fillStyle = '#2f2b2c'), g.fillRect(w * (x + 0.02), h * 0.26, w * 0.42, h * 0.7);
  const r = dice(9); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c6574c', '#e0d3bd', '#3b4fa6', '#c98f3a', '#d8a3b4'][k % 5]), g.fillRect(w * (0.05 + 0.86 * r()), h * (0.5 + 0.38 * r()), 22, 13);
}
function oikos(g, w, h) {
  ground(g, w, h, '#5d2429'), (g.fillStyle = '#b9aaa0'), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = '#d6bfb0'), g.fillRect(w * 0.55, 0, w * 0.4, h * 0.17), says(g, 'oikos', w * 0.3, h * 0.25, w * 0.4, 'plain', h * 0.12, '#cfc6c4', 400);
  (g.fillStyle = '#292627'), g.fillRect(w * 0.04, h * 0.34, w * 0.92, h * 0.62); const r = dice(3); for (let k = 0; k < 22; k++) (g.fillStyle = ['#8d8a86', '#b8b2a8', '#6a5a50'][k % 3]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.62 + 0.24 * r()), 24, 12);
}
const slats = (g, w, h) => { ground(g, w, h, '#c6bda6'), (g.fillStyle = '#8b8370'); for (let x = 0; x < w; x += 14) g.fillRect(x, 0, 2, h); };
const poster = (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#5b2a86'), f.addColorStop(0.5, '#2378b5'), f.addColorStop(1, '#58a83a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'PLAY', w * 0.5, h * 0.3, w * 0.8, 'plain', h * 0.17, '#f1e04a', 900), says(g, 'Days', w * 0.5, h * 0.44, w * 0.7, 'brush', h * 0.15, '#f5f2ee'), scrawl(g, w * 0.16, h * 0.58, w * 0.68, 3, h * 0.06, '#f5f2ee'); };
const cloth = (g, w, h) => { ground(g, w, h, '#e6d9cc'); const r = dice(31); for (let k = 0; k < 70; k++) (g.fillStyle = ['#c2527e', '#d98a2b', '#7d8f55'][k % 3]), g.beginPath(), g.arc(w * r(), h * r(), 4 + 4 * r(), 0, 7), g.fill(); (g.fillStyle = '#6f5b52'), g.fillRect(0, h * 0.48, w, 5); };

const MUD = 0xb5a392, PILLAR = 0x6d6967;
const pillars = {
  name: 'nikolaou-momferatou pillars', at: AT, seed: 23513, levels: 6, gf: 4.5, fh: 3.05, back: 0, first: 1, paint: MUD, slab: [0.24, 0xa39483], worn: 0.45,
  ring: [[-37, -15.5, 1], [-32.8, -32.6, 0], [-20.4, -30.2, 2], [-17, -29.2, 2], [-17.3, -27.8, 2], [-9.3, -25.8, 2], [-8.9, -27.9, 0], [2, -25.3, 1], [-2.1, -7.6, 1]],
  flats: { rail: 'bars', iron: 0xb9b2a8, cloth: 0x2d5b4c, stripes: false },
  frames: { W: { wall: 0 }, G: { wall: 7 }, M: { wall: 8 }, A: { wall: 7, from: [0, -3.9], to: [18.17, -3.9] }, end: { wall: 7, from: [18.17, -3.9], to: [18.17, 0] } },
  storeys: { 0: [[8.8, 'flats'], [17.61, 'flats']], 7: [[7.4, 'blind'], [18.17, 'flats']], 8: [[7, 'flats'], [14, 'flats'], [21, 'flats'], [28, 'flats'], [35.79, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x8f8375], ['M', 0, 31.85, -0.8, 4.5, 0, 0x8f8375], ['A', 0, null, -0.8, 4.5, 0, 0xa89d8c], ['end', 0, null, -0.8, 4.5, 0, 0x8b8379]],
  panes: [...[0, 1, 2, 3, 4].flatMap((k) => [['G', 3.8, 5.4, 5.3 + 3.05 * k, 6.95 + 3.05 * k, 0.05, WINDOW, 0, 1, k + 1], ['M', 32.3, 33.9, 5.3 + 3.05 * k, 6.95 + 3.05 * k, 0.05, WINDOW, 0, 1, k + 1]]),
    ...[1, 6, 11, 16, 21, 26].map((u) => ['M', u, u + 3.4, 0.2, 2.9, 0.05, BIG, SMALL])],
  boxes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [['G', 2, 3.7, 5.3 + 3.05 * k, 6.95 + 3.05 * k, 0, 0.07, 0xe0dcd2], ['M', 30.5, 32.2, 5.3 + 3.05 * k, 6.95 + 3.05 * k, 0, 0.07, 0xe0dcd2]]),
    ...[0.1, 5.5, 11.7, 17.3].map((u) => ['G', u, u + 0.8, -0.8, 4.5, -0.85, -0.05, PILLAR]), ['G', 0, 18.17, 4.1, 4.5, -0.4, 0, 0xa08d79], ['M', 31.85, 35.4, 4.1, 4.5, -0.4, 0, 0xa08d79],
    ['A', 14.9, 18.17, -0.8, 4.4, 0, 0.12, 0x3f3e40], ['G', 14, 15.7, -0.1, 2.5, 1.2, 1.4, 0xb9bcbd], ['G', 2.2, 4.4, -0.1, 1.05, 0, 0.55, 0x8b7a72],
  ],
  floors: [['G', [[0, 0], [18.17, 0], [18.17, -3.95], [0, -3.95]], 4.48, false, 0xb5aa9a]],
  rails: [['G', 6.9, 8, -0.1, 0.8, 1.3, 'bars', 0x26282a], ['G', 9.6, 10.7, -0.1, 0.8, 1.3, 'bars', 0x26282a]],
  cloths: [['A', 0.2, 5.4, 4.2, 0.9, 0.4, 0xa23a3a]],
  boards: [['A', 0.2, 5.4, 0, 3.6, 0.06, 'linen', 0.15], ['A', 5.8, 7.9, 0, 3.6, 0.06, 'fashion', 0.2], ['A', 8, 11.4, 2.6, 4.2, 0.05, 'slats'], ['A', 8.1, 8.9, 0, 2.6, 0.06, 'shut'], ['A', 9.2, 11.3, 0, 2.6, 0.06, 'tagged'], ['A', 11.5, 14.8, 0, 3.9, 0.06, 'oikos', 0.15],
    ...[5.5, 11.7].map((u) => ['G', u + 0.02, u + 0.78, 0, 3.4, -0.03, 'bills']), ['G', 14.08, 15.62, 0.3, 2.4, 1.42, 'poster', 0.5], ['G', 2.2, 4.4, 0, 1.05, 0.57, 'cloth']],
  pictures: { linen: [520, 360, linen], fashion: [210, 360, fashion], slats: [200, 94, slats], shut: [80, 200, roller('#5e5a57', '#3f3c3a')], tagged: [210, 260, roller('#4c4a49', '#333130', '#4f9a6a')], oikos: [330, 390, oikos], bills: [80, 340, bills], poster: [170, 232, poster], cloth: [220, 105, cloth] },
  glows: [['A', 2.8, 1.2, 3, 2.6, 2, 1], ['A', 13, 1.2, 2.8, 2, 2, 0.9]],
  street: [['clear', 'M', 32, 1.6, 4, 'stuff'], ['clear', 'M', 24, 1.6, 4, 'stuff'], ['clear', 'G', 5, 1.6, 5, 'stuff'], ['clear', 'G', 13, 1.6, 5, 'stuff'], ...[32.8, 28.6, 24.4, 20, 15.4, 10.8, 6].map((u, k) => ['orange', 'M', u, 1.5, 1.05 + 0.1 * (k % 3)])],
};

// The house on pillars with the butcher.
function steki(g, w, h) {
  ground(g, w, h, '#cfc3b4'), says(g, 'ΤΟ Στέκι του Ευρώ', w * 0.62, h * 0.11, w * 0.68, 'comic', h * 0.13, '#8c2430'), scrawl(g, w * 0.03, h * 0.05, w * 0.2, 3, h * 0.045, '#a4545a');
  (g.fillStyle = '#2b2623'), g.fillRect(0, h * 0.22, w, h * 0.78), (g.fillStyle = '#5b5140'), g.fillRect(w * 0.03, h * 0.25, w * 0.4, h * 0.7), g.fillRect(w * 0.5, h * 0.25, w * 0.46, h * 0.7);
  const r = dice(12); for (let k = 0; k < 46; k++) (g.fillStyle = ['#c24b3a', '#d8b64a', '#d9d4c8', '#4a7c62', '#4c5f94'][k % 5]), g.fillRect(w * (0.05 + 0.34 * r()), h * (0.5 + 0.4 * r()), 15, 11);
  (g.fillStyle = '#e2d22f'), g.fillRect(w * 0.42, h * 0.52, w * 0.07, h * 0.24), (g.fillStyle = '#d9d6cf'), g.fillRect(w * 0.54, h * 0.44, w * 0.17, h * 0.52), (g.fillStyle = '#3a3833'), g.fillRect(w * 0.56, h * 0.47, w * 0.13, h * 0.49);
}
const nails = (g, w, h) => { ground(g, w, h, '#ddd5c0'), says(g, 'BeautéNails', w * 0.5, h * 0.2, w * 0.8, 'brush', h * 0.13, '#8d7a4c'), (g.fillStyle = '#b9c4b2'), g.fillRect(w * 0.08, h * 0.34, w * 0.84, h * 0.62), (g.fillStyle = '#7f8d80'), g.fillRect(w * 0.48, h * 0.34, 5, h * 0.62), g.fillRect(w * 0.12, h * 0.7, w * 0.3, h * 0.2); };
function spice(g, w, h) {
  ground(g, w, h, '#cdc4b6'), says(g, 'η Μαγεία του', w * 0.5, h * 0.1, w * 0.7, 'brush', h * 0.11, '#8c2a36'), says(g, 'Αρώματος', w * 0.5, h * 0.23, w * 0.7, 'brush', h * 0.14, '#8c2a36');
  (g.fillStyle = '#33302a'), g.fillRect(w * 0.04, h * 0.34, w * 0.92, h * 0.63); const r = dice(8); for (let k = 0; k < 40; k++) (g.fillStyle = ['#8a6a3e', '#b99a5c', '#6e7a4c', '#c7bda8'][k % 4]), g.fillRect(w * (0.07 + 0.82 * r()), h * (0.6 + 0.09 * (k % 4)), 12, 14);
  for (const [x, a, b] of [[0.2, 'ΑΙΘΕΡΙΑ', 'ΕΛΑΙΑ'], [0.76, 'ΦΥΤΙΚΑ', 'ΕΛΑΙΑ']]) (g.fillStyle = '#b3202c'), g.fillRect(w * (x - 0.13), h * 0.46, w * 0.26, h * 0.11), says(g, a, w * x, h * 0.49, w * 0.22, 'plain', h * 0.045, '#fff'), says(g, b, w * x, h * 0.54, w * 0.22, 'plain', h * 0.045, '#fff');
}
const banner = (g, w, h) => { ground(g, w, h, '#e4e1db'); [...'ΑΡΩΜΑΤΟΠΩΛΕΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.05 + 0.05 * k), w * 0.6, 'comic', h * 0.045, '#4c4a50')); (g.fillStyle = '#b8323c'), g.fillRect(0, h * 0.74, w, h * 0.06), scrawl(g, w * 0.1, h * 0.83, w * 0.8, 5, h * 0.03, '#8b8580'); };
const meat = plate(520, 66, '#4a4e5c', [['ΚΡΕΟΠΩΛΕΙΟ', 0.54, 'plain', 62, '#d8323c']]);
function lilac(g, w, h) { ground(g, w, h, '#8a8092'); (g.fillStyle = '#7a2430'), g.fillRect(0, h * 0.94, w, h * 0.06); for (const x of [0.2, 0.55]) (g.fillStyle = '#e4e2e4'), g.beginPath(), g.arc(w * x, h * 0.48, h * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#7a2430'), (g.lineWidth = 3), g.stroke(); }

const PINK = 0xc6ab98, MARBLE = 0x77736f;
const butcher = {
  name: 'nikolaou-momferatou butcher', at: AT, seed: 53, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, paint: PINK, slab: [0.26, 0xdcd3c4], worn: 0.15,
  ring: [[38.1, -19.5, 2], [36.2, -12.2, 0], [33.1, -12.9, 0], [28.2, -13.7, 0], [27.7, -11.9, 0], [25.8, -12.4, 0], [25.4, -10.8, 0], [23.8, -10.2, 0], [21.1, -0.9, 1], [6.1, -5.5, 1], [10.7, -25.4, 0]],
  flats: { rail: 'bars', iron: 0xd8d3c9, cloth: 0xd9cfc2, stripes: false },
  frames: { M: { wall: 8 }, G: { wall: 9 }, A: { wall: 9, from: [0, -3.8], to: [20.42, -3.8] }, north: { wall: 9, from: [0, 0], to: [0, -3.8] }, end: { wall: 9, from: [20.42, -3.8], to: [20.42, 0] } },
  storeys: { 8: [[3.6, 'flats'], [8.4, 'blind'], [15.69, 'flats']], 9: [[7, 'flats'], [13.7, 'flats'], [20.42, 'flats']] },
  plain: [['M', 0, null, -0.8, 4.4, 0, 0x8c7d72], ['A', 0, null, -0.8, 4.4, 0, 0xcfc4b0], ['north', 0, null, -0.8, 4.4, 0, 0xcfc4b0], ['end', 0, null, -0.8, 4.4, 0, 0xcfc4b0]],
  panes: [...[0, 1, 2, 3].map((k) => ['M', 6.2, 7.8, 5.3 + 3.05 * k, 6.9 + 3.05 * k, 0.05, WINDOW, 0, 1, k + 1]),
    ['M', 0.9, 2, 0, 2.7, 0.05, SHOP, MARKET], ['M', 2.3, 5.4, 0.3, 2.7, 0.05, BIG, MARKET], ['M', 6.6, 9.4, 0.2, 2.6, 0.05, BIG, CAFE], ['M', 9.8, 12.6, 0.2, 2.6, 0.05, BIG, CAFE], ['M', 13, 15.2, 0.2, 2.6, 0.05, BIG, CAFE],
    ['A', 0.5, 5.4, 0.1, 3.1, 0.05, BIG, SMALL, 2], ['A', 10.5, 13, 0.1, 3.3, 0.05, BIG, SMALL]],
  boxes: [
    ...[0.1, 4.6, 10.1, 15.1].map((u) => ['G', u, u + 0.85, -0.8, 4.4, -0.9, -0.05, MARBLE]), ['G', 19.5, 20.35, -0.8, 4.4, -0.9, -0.05, 0xd6d2ca], ['G', 0, 20.42, 4.05, 4.4, -0.35, 0, 0xdcd3c4],
    ['A', 10.4, 10.5, 0, 3.4, 0, 0.12, 0x6b4a34], ['A', 13, 13.1, 0, 3.4, 0, 0.12, 0x6b4a34], ['A', 10.4, 13.1, 3.3, 3.45, 0, 0.12, 0x6b4a34], ['M', 5.6, 6.2, -0.8, 4.4, 0, 0.12, 0x9c1f2a], ['M', 0, 0.7, -0.8, 4.4, 0, 0.06, 0xd6d2ca],
  ],
  rounds: [['M', 3, 0, 1.5, 2.95, 3.12, 0xb03540, -90, 90]],
  floors: [['G', [[0, 0], [20.42, 0], [20.42, -3.85], [0, -3.85]], 4.38, false, 0xcdc2ae]],
  cloths: [['M', 6.4, 15.4, 3.05, 0.9, 0.45, 0x8a2430], ['G', 0.4, 6.8, 7.2, 1.7, 0.8, 0xe2d8cb], ['G', 7.2, 13.4, 7.2, 1.7, 0.8, 0xe2d8cb], ['G', 0.4, 13.4, 10.25, 1.5, 0.3, 0xa4514a]],
  boards: [['M', 0.8, 5.5, 3.14, 3.8, 0.6, 'meat', 0.5], ['M', 6.3, 15.5, 3.1, 4.05, 0.08, 'lilac'], ['A', 5.7, 10.2, 0, 3.8, 0.06, 'steki', 0.15], ['A', 13.3, 16, 0, 3.7, 0.06, 'nails', 0.25], ['A', 16.2, 20.2, 0, 3.8, 0.06, 'spice', 0.15],
    ['G', 19.52, 20.33, 0, 4, -0.03, 'banner'], ['M', 0.02, 0.68, 0, 4, 0.08, 'banner'], ...[4.6, 10.1, 15.1].map((u) => ['G', u + 0.02, u + 0.83, 0, 3.4, -0.03, 'bills'])],
  pictures: { steki: [450, 380, steki], nails: [240, 330, nails], spice: [400, 380, spice], banner: [80, 400, banner], meat, lilac: [460, 48, lilac], bills: [80, 340, bills] },
  glows: [['M', 3, 1, 3, 2.6, 1.8, 1.2], ['A', 14.6, 1.2, 2.6, 2.2, 1.9, 1.1], ['A', 8, 1.2, 2.8, 2.4, 1.9, 1]],
  street: [['clear', 'M', 3, 1.6, 4, 'stuff'], ['clear', 'M', 11, 1.6, 5, 'stuff'], ['clear', 'G', 5, 1.6, 5, 'stuff'], ['clear', 'G', 15, 1.6, 5, 'stuff'], ['orange', 'M', 4.8, 1.5, 1.05], ['orange', 'M', 9, 1.5, 1.15], ['orange', 'M', 13.2, 1.5, 1.1]],
};

// The shop for tills and photocopies.
function tills(g, w, h) {
  ground(g, w, h, '#dcd8cf'), (g.fillStyle = '#2f6290'), g.fillRect(0, h * 0.08, w * 0.7, h * 0.29), (g.fillStyle = '#c23a34'), g.beginPath(), g.moveTo(0, h * 0.4), g.lineTo(w * 0.69, h * 0.4), g.lineTo(w * 0.62, h * 0.8), g.lineTo(0, h * 0.8), g.fill();
  says(g, 'ΤΑΜΕΙΑΚΑ ΣΥΣΤΗΜΑΤΑ', w * 0.4, h * 0.23, w * 0.5, 'plain', h * 0.14, '#fff'), says(g, 'ΥΠΟΛΟΓΙΣΤΕΣ | ΣΥΝΑΓΕΡΜΟΙ', w * 0.34, h * 0.5, w * 0.58, 'plain', h * 0.13, '#fff'), says(g, 'ΤΗΛΕΟΡΑΣΗΣ', w * 0.38, h * 0.69, w * 0.4, 'plain', h * 0.13, '#fff');
  (g.fillStyle = '#8e9088'), g.fillRect(w * 0.73, h * 0.12, w * 0.12, h * 0.34), g.fillRect(w * 0.82, h * 0.4, w * 0.13, h * 0.2), g.fillRect(w * 0.84, h * 0.66, w * 0.13, h * 0.24), (g.fillStyle = '#4c7a52'), g.fillRect(w * 0.74, h * 0.16, w * 0.09, h * 0.2);
}
const papered = (g, w, h) => { ground(g, w, h, '#8f8a68'), (g.fillStyle = '#8d2530'); for (const x of [0, 0.38, 0.55, 0.985]) g.fillRect(w * x, 0, 6, h); g.fillRect(w * 0.39, h * 0.42, w * 0.16, 5), (g.fillStyle = '#e2d84a'), g.fillRect(w * 0.63, h * 0.35, 34, 14), g.fillRect(w * 0.8, h * 0.4, 30, 14), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(w * 0.1, 0, w * 0.12, h); };
const upright = (g, w, h) => { ground(g, w, h, '#a8202c'); [...'ΦΩΤΟΤΥΠΙΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.065 + 0.097 * k), w * 0.8, 'slab', h * 0.085, '#f0c83c')); };

const SAND = 0xd9c69f, GREY = 0x827e79, FRAME = 0xe6e4df;
const copies = {
  name: 'nikolaou-momferatou copies', at: AT, seed: 30490, levels: 5, gf: 5, fh: 3.05, back: 0, first: 1, paint: SAND, slab: [0.24, 0xcabb9b], worn: 0.25,
  ring: [[19.2, 7.2, 1], [33.5, 10.6, 1], [28, 34.4, 2], [17, 31.9, 2], [19.3, 21.9, 2], [15.5, 21, 0]],
  flats: { rail: 'bars', iron: 0x3b3a44, cloth: 0xd2bfae, stripes: false },
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[5.2, 'flats'], [10.4, 'flats'], [14.7, 'blind']], 1: [[8, 'flats'], [16, 'flats'], [24.43, 'flats']] },
  plain: [['N', 0, null, -0.8, 5, 0, 0xa1927a], ['E', 0, null, -0.8, 5, 0, 0xa1927a]],
  panes: [...[0, 1, 2, 3].map((k) => ['N', 11.6, 13.1, 5.95 + 3.05 * k, 7.5 + 3.05 * k, 0.05, WINDOW, 0, 1, k + 1]),
    ['N', 9.8, 11.2, 0.95, 2.75, 0.06, BIG, OFFICE], ['N', 9.8, 11.2, 3, 4.3, 0.06, BIG, OFFICE], ['N', 11.75, 14, 0.1, 2.7, 0.06, BIG, OFFICE, 3], ['N', 11.75, 14, 3.4, 4.5, 0.06, BIG, OFFICE], ['E', 3, 6, 0.2, 2.9, 0.05, BIG, SMALL], ['E', 10, 12, 0, 2.7, 0.05, DOOR]],
  boxes: [['N', 1.6, 7.7, 2.9, 4.75, 0, 0.45, 0xdcd8cf], ['N', 9.65, 9.8, 0.8, 4.4, 0, 0.1, FRAME], ['N', 11.2, 11.35, 0.8, 4.4, 0, 0.1, FRAME], ['N', 9.65, 11.35, 2.75, 3, 0, 0.1, FRAME], ['N', 11.38, 11.72, -0.8, 5, 0, 0.16, GREY], ['N', 14.05, 14.6, -0.8, 5, 0, 0.16, GREY], ['N', 11.72, 14.05, 2.75, 3.3, 0, 0.3, 0x9a9d9c], ['N', 7.95, 9.6, 2.45, 2.75, 0, 0.09, 0x8d2530]],
  boards: [['N', 1.6, 7.7, 2.9, 4.75, 0.47, 'tills', 0.12], ['N', 2.2, 7.5, 0.1, 2.75, 0.06, 'papered'], ['N', 7.45, 7.95, 0.7, 2.75, 0.5, 'upright', 0.1], ['N', 8, 9.6, 0.5, 2.45, 0.06, 'film'], ['N', 8, 9.6, 2.95, 4.4, 0.06, 'film']],
  pictures: { tills: [610, 185, tills], papered: [370, 185, papered], upright: [56, 230, upright], film: [120, 140, (g, w, h) => { ground(g, w, h, '#8d8767'), (g.fillStyle = 'rgba(60,50,40,.25)'), g.fillRect(0, h * 0.6, w, h * 0.4), (g.fillStyle = '#e2d84a'), g.fillRect(w * 0.5, h * 0.3, 20, 10); }] },
  glows: [['N', 12.8, 1.2, 2.4, 1.8, 1.8, 0.8]],
  street: [['clear', 'N', 4, 1.6, 4, 'stuff'], ['clear', 'N', 11, 1.6, 4, 'stuff'], ['orange', 'N', 2.4, 0.8, 0.85]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_20': { 24159: keyshop, 30473: optician, 23513: pillars, 53: butcher, 30490: copies } };
