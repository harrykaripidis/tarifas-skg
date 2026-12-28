// Αλεξάνδρας with Ασκληπιού. Measured on Mapillary 626448142356884, 966469214709059, 152733800927156 and 793293592009416 (January 2023), 1085081198802045, 2191669797674153 and 1194213118088968 (July 2022),
// 726798665169447 and 1667123263636975 (April 2022) and 335194811979810 (February 2022). All of them lie four to nine metres north-east of where they were taken: the walls were measured after moving them. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';
import { forced } from '../../../world/portrait.js';

const AT = [1220, -1483];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const five = [0, 1, 2, 3, 4];
/** Balconies made by hand, where the dice of the game would give them glass or iron of another colour: [front, from, to, how deep] at the heights ys. */
const terraces = (list, ys, slab, iron, long = 0) => ({
  frames: Object.fromEntries(list.flatMap(([f, u, v, d, wall], k) => [[`${f}l${k}`, { wall, from: [u, 0], to: [u, d - 0.05] }], [`${f}r${k}`, { wall, from: [v, d - 0.05], to: [v, 0] }]])),
  boxes: list.flatMap(([f, u, v, d]) => ys.flatMap((y, j) => [[f, u, v, y - 0.2, y + 0.14, 0, d, slab], ...(long ? [[0.05, 0.3], [0.62, 0.85]].flatMap(([a, z]) => [0.3, 0.55, 0.8].map((h) => [f, u + (v - u) * (a + 0.04 * (j % 2)), u + (v - u) * (z + 0.04 * (j % 2)), y + 0.14 + h, y + 0.22 + h, d - 0.03, d + 0.02, long])) : [])])),
  rails: list.flatMap(([f, u, v, d], k) => ys.flatMap((y) => [[f, u, v, y + 0.14, 0.92, d - 0.05, 'bars', iron], [`${f}l${k}`, 0, null, y + 0.14, 0.92, 0, 'bars', iron], [`${f}r${k}`, 0, null, y + 0.14, 0.92, 0, 'bars', iron]])),
});
// Doors of a balcony, told to the wall: one that is told is rendered and painted, where chance would face this house with brick
const OPEN = { door: forced(3) }, SHUT = { door: forced(4) };
/** Shop windows and shutters are seen from further off than they are drawn for: all that is no sign is kept smaller. */
const lean = (all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => { const s = h > 120 ? 0.65 : 1; return [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.scale(s, s), draw(g, w, h), g.restore(); }]]; }));
/** A shutter with scribbles on it that nobody can read. */
const shutter = (col, dark, seed = 0, inks = ['#23242a']) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = dark); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5);
  if (!seed) return;
  const r = dice(seed); g.lineCap = 'round', g.lineJoin = 'round';
  for (const [k, ink] of inks.entries()) { g.strokeStyle = ink, g.lineWidth = 4; let x = w * (0.08 + 0.1 * r()); const y = h * (0.45 + 0.22 * k); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 9; q++) { const n = x + w * (0.05 + 0.06 * r()); g.quadraticCurveTo(x + w * 0.08 * (r() - 0.3), y + h * 0.34 * (r() - 0.5), n, y + h * 0.16 * (r() - 0.5)), (x = n); } g.stroke(); }
};
const scrawl = (g, x, y, w, col, seed) => { const r = dice(seed); g.strokeStyle = col, g.lineWidth = 2.5; for (let q = x; q < x + w; q += 9) g.beginPath(), g.moveTo(q, y + 3 * r()), g.lineTo(q + 6, y + 2 * r()), g.stroke(); };

const PALE = 0xe9e0cd, BP = '#0b8a4c';
function petpanic(g, w, h) {
  ground(g, w, h, '#f6f5f1'), (g.fillStyle = '#e9e41c'), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (const x of [0.085, 0.915]) {
    (g.fillStyle = '#d7d6d2'), g.fillRect(w * (x - 0.062), h * 0.2, w * 0.124, h * 0.56), (g.fillStyle = '#e9e8e4'), g.fillRect(w * (x - 0.06), h * 0.18, w * 0.12, h * 0.55), says(g, 'ROYAL CANIN', w * x, h * 0.61, w * 0.1, 'plain', h * 0.17, '#5c5c5e', 500);
    (g.fillStyle = '#5c5c5e'); for (let k = -2; k <= 2; k++) g.beginPath(), g.arc(w * x + k * 6, h * (0.3 + 0.03 * Math.abs(k)), 2, 0, 7), g.fill(); g.fillRect(w * x - 13, h * 0.42, 26, 2);
  }
  const x = w * 0.49, y = h * 0.44; says(g, 'pet', x - h * 0.6, y, h * 1.4, 'comic', h * 0.66, '#e8a51c'), says(g, 'panic', x + h * 0.72, y, h * 1.6, 'comic', h * 0.62, '#15906c'), says(g, 'petshop', x + h * 0.86, h * 0.74, h, 'plain', h * 0.17, '#e8761c');
  for (const [q, c] of [[x - h * 1.1, '#e8a51c'], [x + h * 0.72, '#15906c']]) (g.fillStyle = c), g.beginPath(), g.arc(q, h * 0.17, h * 0.08, 0, 7), g.fill(), g.beginPath(), g.arc(q - h * 0.07, h * 0.1, h * 0.035, 0, 7), g.arc(q + h * 0.07, h * 0.1, h * 0.035, 0, 7), g.fill();
}
const orange = (g, w, h) => { ground(g, w, h, '#e89a1c'), (g.fillStyle = '#d4521b'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = 'rgba(60,30,0,.22)'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#c7441a'), g.beginPath(), g.moveTo(w, h * 0.42), g.lineTo(w * 0.72, h), g.lineTo(w, h), g.fill(); };
const door = (g, w, h) => { ground(g, w, h, '#0f8a4a'), (g.fillStyle = 'rgba(0,30,10,.25)'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#d4521b'), g.fillRect(w * 0.24, h * 0.42, w * 0.56, h * 0.58), (g.fillStyle = 'rgba(60,20,0,.3)'); for (let y = h * 0.42; y < h; y += 7) g.fillRect(w * 0.24, y, w * 0.56, 2); };
const green = (word, at, wide) => (g, w, h) => {
  ground(g, w, h, BP), (g.fillStyle = '#7ec242'), g.beginPath(), g.ellipse(w * at, h * 0.5, w * wide, h * 0.42, 0, 0, 7), g.fill(), (g.fillStyle = BP), g.beginPath(), g.ellipse(w * at + 5, h * 0.55, w * wide, h * 0.42, 0, 0, 7), g.fill();
  says(g, word, w * at + w * 0.03, h * 0.52, w * 0.5, 'plain', h * 0.5, '#fff');
};
function flower(g, x, y, r) { for (const [k, c] of [[1, '#0b8a4c'], [0.82, '#8cc63f'], [0.58, '#ffe000'], [0.3, '#fffbe0']]) { (g.fillStyle = c), g.beginPath(); for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18, q = r * k * (i % 2 ? 0.8 : 1); g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill(); } }
function pylon(g, w, h) {
  ground(g, w, h, '#f1f3f1'), flower(g, w * 0.5, h * 0.27, w * 0.32), (g.fillStyle = '#0a7a45'), g.fillRect(0, h * 0.52, w, h * 0.48), (g.fillStyle = '#c9dc3a'), g.fillRect(w * 0.13, h * 0.56, w * 0.8, h * 0.25);
  says(g, 'ultimate', w * 0.52, h * 0.645, w * 0.68, 'plain', h * 0.095, '#20362a'), says(g, 'ACTIVE', w * 0.7, h * 0.755, w * 0.4, 'plain', h * 0.05, '#0a7a45'), says(g, 'Πλυντήριο', w * 0.52, h * 0.905, w * 0.7, 'plain', h * 0.085, '#fff');
}
const cars = (g, w, h) => { ground(g, w, h, '#dfe1e0'), (g.strokeStyle = '#8b9196'), (g.lineWidth = 4), g.beginPath(), g.arc(h * 0.8, h * 0.5, h * 0.34, 0, 7), g.stroke(), (g.lineWidth = 3), g.beginPath(), g.moveTo(h * 0.62, h * 0.26), g.lineTo(h * 0.72, h * 0.46), g.lineTo(h * 0.8, h * 0.3), g.lineTo(h * 0.88, h * 0.46), g.lineTo(h * 0.98, h * 0.26), g.moveTo(h * 0.54, h * 0.42), g.lineTo(h * 0.68, h * 0.76), g.lineTo(h * 0.8, h * 0.52), g.lineTo(h * 0.92, h * 0.76), g.lineTo(h * 1.06, h * 0.42), g.stroke(), scrawl(g, w * 0.32, h * 0.38, w * 0.56, '#5b5e62', 5), scrawl(g, w * 0.32, h * 0.56, w * 0.56, '#5b5e62', 9); };
const tunnel = (g, w, h) => { ground(g, w, h, '#16191a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3a4142'), f.addColorStop(0.6, '#15181a'), f.addColorStop(1, '#0c0d0e'), (g.fillStyle = f), g.fillRect(0, h * 0.08, w, h); (g.fillStyle = '#4f8e6a'), g.fillRect(w * 0.12, h * 0.66, w * 0.1, h * 0.26), (g.fillStyle = '#c8cfca'), g.fillRect(w * 0.7, h * 0.5, w * 0.06, h * 0.4), g.fillRect(w * 0.1, h * 0.14, w * 0.8, 3); };
const greys = terraces([['S', 0.15, 5.2, 1.2, 2], ['S', 6.8, 21.8, 1.25, 2], ['S', 24, 29.4, 1.2, 2], ['E', 6.3, 17.3, 1.6, 1]], five.map((k) => 4.3 + 3.1 * k), 0xd2c9c0, 0xd9d8d3);
const petrol = {
  name: 'alexandras-asklipiou petrol', at: AT, seed: 24242, levels: 6, gf: 4.3, fh: 3.1, back: 0, first: 9, sun: true, paint: PALE, slab: [0.24, 0xcbbfb4],
  ring: [[-2.2, -48.5, 1], [1.4, -47.2, 1], [-4.3, -24.6, 1], [-34.3, -31.8, 1], [-32.4, -40.7, 2]],
  frames: { ...greys.frames, E: { wall: 1 }, S: { wall: 2 }, T: { wall: 2, from: [4.1, 8.1], to: [5, 5.4] }, U: { wall: 2, from: [5, 5.4], to: [4.1, 8.1] } },
  storeys: { 1: [[6.2, 'blind'], [17.4, 'flats', { tint: 0xf3ead6, ...OPEN }], [23.3, 'blind']], 2: [[5.3, 'flats', { tint: 0xf3ead6, ...OPEN }], [6.7, 'blind'], [14.3, 'flats', { tint: 0xf3ead6, ...SHUT }], [21.9, 'flats', { tint: 0xf3ead6, ...OPEN }], [23.9, 'blind'], [29.5, 'flats', { tint: 0xf3ead6, ...SHUT }], [30.85, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, 0xc9c5bf], ['E', 0, null, -1.2, 4.3, 0, 0xc3b7a6]],
  panes: [['S', 0.4, 2.6, 0.2, 3.1, 0.04, BIG, OFFICE], ['S', 3, 6.1, 0.2, 3.1, 0.04, BIG, OFFICE], ['S', 11.7, 16.7, 0.1, 3.05, 0.04, BIG, SMALL, 2],
    ...[0.8, 6.1, 11.3, 16.5].map((u) => ['E', u, u + 4.6, 1.25, 3.55, 0.04, BIG, 0]),
    ...five.flatMap((k) => [['E', 1.6, 4.4, 4.3 + 3.1 * k, 7.35 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['E', 18.6, 21.6, 4.3 + 3.1 * k, 7.35 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1]])],
  boxes: [...greys.boxes,
    ['S', -0.7, 31.4, 4.16, 4.38, 0, 1.15, 0xd8d2ca], ['E', -1.15, 6, 4.17, 4.37, 0, 1.1, 0xd8d2ca], ['S', -0.6, 31.4, 19.75, 19.95, 0, 0.9, 0xd9dcd2], ['E', -0.9, 23.3, 19.76, 19.94, 0, 0.8, 0xd9dcd2],
    ...[[0, 0.3], [6.25, 6.85], [11, 11.6], [16.8, 17.25]].map(([a, z]) => ['S', a, z, -0.8, 4.16, 0, 0.16, 0xdedcd6]), ['S', 29.6, 30.8, -0.8, 4.16, 0, 0.14, 0xcfc6b8],
    // the cellar's windows under the great ones, and the wall that lies between
    ...[0.8, 6.1, 11.3, 16.5].map((u) => ['E', u, u + 4.6, -0.5, 0.75, 0, 0.03, 0x2b2c2a]), ...[0.8, 6.1, 11.3, 16.5].flatMap((u) => [1.1, 2.2, 3.3].map((d) => ['E', u + d, u + d + 0.12, -0.5, 0.75, 0, 0.06, 0x8c887c])), ['E', 0.3, 23, 1.12, 1.24, 0, 0.14, 0xd2c8b8],
    ['S', 6.9, 11, 3.3, 4.05, 0, 0.2, 0x0b8a4c], ['S', 11.6, 16.8, 3.1, 4.0, 0, 0.35, 0x0b8a4c], ['S', -0.6, 5.2, 3.2, 4.1, 0, 0.35, 0xdfe1e0], ['S', 17.2, 31.1, 4.4, 5.75, 0.95, 1.2, 0xf1f0ec],
    ['T', 0, 2.85, 1.9, 6.7, -0.4, 0, 0xf1f3f1], ['T', 1.05, 1.8, -0.8, 1.9, -0.38, -0.02, 0xe9ebe9],
    // the pumps
    ...[2.2, 10.9].flatMap((u) => [['S', u, u + 0.7, -0.5, 1.7, 2.1, 2.6, 0xe4e8e4], ['S', u + 0.06, u + 0.64, 0.95, 1.5, 2.6, 2.63, 0x2b2f31], ['S', u, u + 0.7, 0.2, 0.75, 2.6, 2.62, 0x0b8a4c], ['S', u - 0.5, u + 1.2, 2.5, 2.95, 1.9, 2.8, 0x4fae3a], ['S', u + 0.2, u + 0.5, 1.7, 2.5, 2.25, 2.45, 0xd9ddd9]]),
  ],
  rails: greys.rails,
  cloths: [['S', 7.6, 14.2, 19.6, 1.5, 0.35, 0x3f6f5c], ['S', 14.4, 21.6, 16.4, 1.5, 0.5, 0x35443f], ['S', 0.2, 5, 16.4, 1.5, 0.5, 0x4a4a45], ['S', 11.6, 14.2, 7.2, 1.5, 0.8, 0x7d9184], ['S', 24.2, 29.2, 19.6, 1.4, 0.35, 0x3f6f5c], ['E', 6.6, 13, 16.4, 1.6, 0.6, 0x35584a]],
  boards: [['S', -0.58, 5.18, 3.22, 4.08, 0.37, 'cars', 0.25], ['S', 6.92, 10.98, 3.32, 4.03, 0.22, 'wash', 0.6], ['S', 11.62, 16.78, 3.12, 3.98, 0.37, 'shop', 0.7], ['S', 7, 10.9, 0, 3.2, 0.05, 'tunnel', 0.12],
    ['S', 17.2, 31.1, 4.4, 5.75, 1.23, 'pet', 0.6], ['S', 17.3, 21.2, 0, 4, 0.05, 'orange'], ['S', 21.2, 25.4, 0, 4, 0.05, 'door'], ['S', 25.4, 29.6, 0, 4, 0.05, 'orange'], ['T', 0.02, 2.83, 1.92, 6.68, 0.02, 'pylon', 0.7], ['U', 0.02, 2.83, 1.92, 6.68, 0.42, 'pylon', 0.7],
    ['E', 1.3, 5, 1.3, 2.4, 0.07, 'red']],
  pictures: lean({ cars: [430, 64, cars], wash: [330, 58, green('Πλυντήριο', 0.42, 0.06)], shop: [420, 70, green('shop', 0.45, 0.17)], tunnel: [240, 196, tunnel], pet: [700, 68, petpanic], orange: [250, 250, orange], door: [260, 250, door], pylon: [200, 340, pylon],
    red: [220, 66, (g, w, h) => { const r = dice(8); g.lineCap = 'round', g.strokeStyle = '#c0392b', g.lineWidth = 5, ground(g, w, h, '#3c4038'); let x = 10; g.beginPath(), g.moveTo(x, h * 0.6); for (let k = 0; k < 12; k++) g.quadraticCurveTo(x + 14 * r(), h * r(), (x += 16), h * (0.3 + 0.5 * r())); g.stroke(); }] }),
  glows: [['S', 3, 1.4, 3, 2.2, 2.3, 2.3], ['S', 14.2, 1.4, 3.4, 1.6, 2.5, 1.9], ['S', 9, 1.4, 2.6, 1.8, 2.3, 2]],
};

const ORANGE = 0xd9a263, CREAM = 0xf5e3b0, TILE = 0xdedbd3, ROSE = '#9c4657';
function gate(g, x, y, r) { (g.fillStyle = '#e9e4da'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = ROSE), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r * 0.9, 0, 7), g.stroke(), (g.strokeStyle = '#4b3a35'), (g.lineWidth = r * 0.09), g.strokeRect(x - r * 0.34, y - r * 0.5, r * 0.68, r), g.beginPath(), g.moveTo(x - r * 0.34, y - r * 0.5), g.lineTo(x + r * 0.12, y - r * 0.32), g.lineTo(x + r * 0.12, y + r * 0.64), g.lineTo(x - r * 0.34, y + r * 0.5), g.stroke(); }
const doors = (text) => (g, w, h) => { ground(g, w, h, ROSE), says(g, text, w * 0.5, h * 0.54, w * 0.95, 'plain', h * 0.68, '#f7f3ee', 800); };
const offer = (g, w, h) => { ground(g, w, h, '#ddd6c6'), (g.fillStyle = '#b3202c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.52, 0), g.lineTo(0, h * 0.62), g.fill(), g.fillRect(0, h * 0.86, w, h * 0.14), scrawl(g, w * 0.42, h * 0.36, w * 0.5, '#4d4740', 3), scrawl(g, w * 0.3, h * 0.58, w * 0.6, '#4d4740', 6); };
const bronze = (g, w, h) => { ground(g, w, h, '#6d5a34'); (g.fillStyle = '#17181a'); for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) if (y < 2 || x < 1 || x > 7) g.fillRect(w * (x / 9) + 3, h * (y / 8) + 3, w / 9 - 6, h / 8 - 6); (g.fillStyle = '#1d1e20'), g.fillRect(w * 0.13, h * 0.27, w * 0.74, h * 0.73), (g.fillStyle = '#6b665c'); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if (Math.abs(x - 2.5) > 0.6) g.beginPath(), g.arc(w * (0.2 + 0.12 * x), h * (0.33 + 0.11 * y), 2.4, 0, 7), g.fill(); g.fillRect(w * 0.495, h * 0.27, 3, h * 0.73); };
const nuts = (g, w, h) => { shutter('#8d8b88', '#6b6967', 31, ['#a8243c', '#e8efe9'])(g, w, h), (g.fillStyle = '#e4ddd2'), g.fillRect(0, 0, w, h * 0.16), says(g, 'ΞΗΡΟΙ ΚΑΡΠΟΙ - ΠΟΤΑ - ΖΑΧΑΡΩΔΗ', w / 2, h * 0.085, w * 0.94, 'didot', h * 0.09, '#b03a35'), (g.fillStyle = '#2c6a56'), g.fillRect(0, h * 0.9, w, h * 0.1); };
const bars = (g, w, h) => { ground(g, w, h, '#44423e'); (g.strokeStyle = '#6f6b63'), (g.lineWidth = 1.4), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#7c7a72'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); (g.fillStyle = '#c9c4b8'); for (let k = 0; k < 8; k++) g.fillRect(w * 0.45, h * (0.3 + 0.07 * k), 13, 9); };
const whites = terraces([['S', 3.75, 10.8, 1.25, 0], ['S', 11, 22.1, 1.3, 0], ['W', 0.5, 7.9, 1.1, 1], ['W', 15, 19.2, 1.1, 1]], five.map((k) => 4.1 + 3.1 * k), 0xe3d6bd, 0xe2e1dc);
const orangehouse = {
  name: 'alexandras-asklipiou orange', at: AT, seed: 29938, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 9, sun: true, paint: ORANGE, slab: [0.2, 0xd9cdb8],
  ring: [[34, -15.4, 1], [7.7, -21.3, 1], [12.4, -40.4, 0], [29.7, -36.6, 2], [28.8, -33.1, 2], [34, -31.8, 0]],
  frames: { ...whites.frames, S: { wall: 0 }, W: { wall: 1 }, O: { wall: 0, from: [-1.5, 0.35], to: [-0.35, 1.5] } },
  storeys: { 0: [[3.7, 'blind'], [10.9, 'flats', { tint: CREAM, ...SHUT }], [16.2, 'flats', { tint: 0xf5e8c0, ...SHUT }], [22.2, 'flats', { tint: 0xf5e8c0, ...OPEN }], [26.95, 'blind']], 1: [[0.4, 'blind', { tint: 0xf0d590 }], [8, 'flats', { tint: 0xf0d590, ...SHUT }], [14.9, 'blind', { tint: 0xf0d590 }], [19.3, 'flats', { tint: 0xf0d590, ...OPEN }], [19.67, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.1, 0, TILE], ['W', 0, null, -0.8, 4.1, 0, 0xd3cfc4]],
  panes: [...[2.4, 8, 13.6, 19.2].map((u) => ['S', u, u + 4.4, 19.7, 22.4, -1.66, WINDOW, 0, 2, 6]), ['S', 0.3, 1.7, 0.2, 2.75, 0.04, SHOP, OFFICE], ['S', 2.2, 3.2, 0, 2.7, 0.04, DOOR], ['S', 3.9, 6.6, 0.15, 2.1, 0.04, BIG, OFFICE], ['S', 7.7, 10, 0.15, 2.1, 0.04, BIG, OFFICE], ['S', 14.2, 16.9, 0.3, 3.1, 0.04, BIG, 0], ['S', 17.4, 20.7, 0.2, 3, 0.04, BIG, OFFICE, 2],
    ['W', 10.6, 12.8, 1.1, 2.5, 0.04, WINDOW, 0], ['W', 15.2, 18.5, 0.7, 3.1, 0.04, BIG, OFFICE],
    ...five.flatMap((k) => [['S', 0.35, 3.35, 4.1 + 3.1 * k, 7.15 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['S', 22.8, 25.8, 4.1 + 3.1 * k, 7.15 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1]])],
  boxes: [...whites.boxes,
    // the flat on the roof
    ['S', 1.6, 25, 19.65, 22.5, -8, -1.7, 0xb87c62], ['S', 1.2, 25.4, 22.5, 22.65, -8, -0.9, 0xd9cdb8],
    ['S', -0.8, 26.95, 3.95, 4.14, 0, 1.0, 0xd9d3c8], ['W', 8.4, 20.4, 3.96, 4.13, 0, 0.9, 0xd9d3c8], ['S', -0.7, 10.3, 3.22, 3.95, 0, 0.9, 0x9c4657], ['W', 9.2, 20.1, 3.22, 3.95, 0, 0.8, 0x9c4657],
    // courses of ashlar at both sides of the bronze door
    ...[10.2, 13.2].flatMap((u) => five.map((k) => ['S', u, u + 0.9, -0.2 + 0.8 * k, 0.55 + 0.8 * k, 0, 0.12, k % 2 ? 0xd3c3a9 : 0xc9b799])),
    ...[[-0.05, 0.25], [1.75, 2.15], [3.3, 3.8], [6.7, 7.05]].map(([a, z]) => ['S', a, z, -0.8, 3.22, 0, 0.12, TILE]), ['S', 20.8, 21.25, -0.8, 3.95, 0, 0.12, 0x6b2f2b], ['S', 25, 25.5, -0.8, 3.95, 0, 0.12, 0x6b2f2b], ['S', 13.95, 14.2, -0.8, 3.95, 0, 0.1, 0xd8c79a], ['S', 16.95, 17.35, -0.8, 3.95, 0, 0.1, 0xd8c79a],
    ['S', 17.35, 20.8, 3.1, 3.8, 0, 0.14, 0xa9b27a], ['S', 20.9, 21.7, 1.9, 2.5, 0.12, 0.5, 0xd8d8d3], ['W', 8.4, 9.3, 1.9, 2.5, 0, 0.4, 0xd5d5cf], ['W', 8.4, 9.3, 2.8, 3.4, 0, 0.4, 0xd5d5cf], ['W', 10.4, 13, 0.95, 1.08, 0, 0.1, 0x4a4a48], ['W', 15, 18.7, 0.5, 0.68, 0, 0.16, 0xd9d5ca],
    ['S', -0.2, 26.95, 19.45, 19.65, 0, 1.2, 0xe2d5c0], ['W', 0, 20.2, 19.46, 19.64, 0, 1.1, 0xe2d5c0],
  ],
  cloths: [['S', 10.8, 22, 9.95, 1.7, 1.2, 0xe9e0d0], ['S', 10.8, 22, 16.2, 1.7, 0.5, 0xd99a3a], ['S', 3.9, 10.6, 16.2, 1.6, 0.4, 0x2f3f58], ['S', 3.9, 10.6, 19.3, 1.5, 0.5, 0x8c5a4a], ['W', 15, 19.2, 16.2, 1.3, 0.4, 0x3b4a44]],
  rails: [...whites.rails, ['S', 0, 26.95, 19.65, 1, 1.1, 'bars', 0xe6e2da], ['W', 0, 19.8, 19.65, 1, 1, 'bars', 0xe6e2da]],
  boards: [['S', -0.35, 10.28, 3.24, 3.93, 0.92, 'long', 0.5], ['W', 9.22, 18.9, 3.24, 3.93, 0.82, 'short', 0.5], ['O', 0.15, 1.5, 2.95, 4.25, 0.04, 'round', 0.5], ['S', 3.9, 6.6, 2.05, 3.05, 0.13, 'offer', 0.2], ['S', 7.1, 7.65, 0.2, 3, 0.06, 'strip', 0.15], ['S', 7.7, 10, 2.05, 2.8, 0.13, 'offer', 0.2], ['S', 7.7, 10.1, 2.8, 3.2, 0.13, 'yellow', 0.3],
    ['S', 11.15, 13.15, -0.1, 3.6, 0.05, 'bronze'], ['S', 17.4, 20.75, 3.15, 3.75, 0.16, 'print', 0.3], ['S', 21.3, 24.95, -0.1, 3.75, 0.06, 'nuts'], ['W', 0.4, 8, 0, 3.4, 0.05, 'bars'], ['S', 5.6, 8.2, 8.6, 9.5, 1.62, 'dark']],
  pictures: lean({ long: [700, 46, doors('ΘΩΡΑΚΙΣΜΕΝΕΣ ΠΟΡΤΕΣ ΑΣΦΑΛΕΙΑΣ')], short: [560, 40, doors('ΠΟΡΤΕΣ ΑΣΦΑΛΕΙΑΣ')], round: [150, 144, (g, w, h) => { ground(g, w, h, ROSE), gate(g, w / 2, h / 2, h * 0.46); }], offer: [270, 100, offer], strip: [40, 200, (g, w, h) => (ground(g, w, h, '#a5202b'), (g.fillStyle = '#e8ded2'), g.fillRect(8, h * 0.3, 24, h * 0.2))], yellow: plate(240, 40, '#e6b21e', [['ΑΛΟΥΜΙΝΙΑ', 0.55, 'plain', 26, '#2b2b28']]), bronze: [200, 350, bronze],
    print: [330, 60, (g, w, h) => { ground(g, w, h, '#aab283'), (g.fillStyle = '#6fa03a'), g.fillRect(w * 0.55, 0, w * 0.22, h), says(g, 'PRINT', w * 0.3, h * 0.42, w * 0.42, 'plain', h * 0.55, '#2a2c2a'), scrawl(g, w * 0.1, h * 0.84, w * 0.7, '#3b3d36', 4); }], nuts: [360, 380, nuts], bars: [330, 148, bars], dark: [200, 70, (g, w, h) => (ground(g, w, h, '#c3cbd0'), (g.fillStyle = '#4a5f7c'), g.beginPath(), g.moveTo(w * 0.5, h * 0.12), g.lineTo(w * 0.57, h * 0.2), g.lineTo(w * 0.5, h * 0.42), g.lineTo(w * 0.43, h * 0.2), g.fill(), scrawl(g, w * 0.2, h * 0.6, w * 0.6, '#3a4f6c', 2), scrawl(g, w * 0.25, h * 0.8, w * 0.5, '#3a4f6c', 5))] }),
  glows: [['S', 5.2, 1.4, 3.4, 2.3, 2.1, 1.7], ['S', 19, 1.4, 2.8, 2, 2.1, 1.9], ['W', 17, 1.3, 2.6, 2.2, 2, 1.7]],
};

const SHELL = 0xb0a18a, NAVY = 0x241f36;
const bank = (g, w, h) => { ground(g, w, h, '#241f36'), (g.fillStyle = '#a0202c'), g.fillRect(0, h * 0.93, w, h * 0.07), says(g, 'EUROBANK', w * 0.5, h * 0.5, w * 0.9, 'plain', h * 0.52, '#eceaf0'); };
const cash = (g, w, h) => { ground(g, w, h, '#3a1420'), says(g, 'EUROBANK', w / 2, h * 0.07, w * 0.8, 'plain', h * 0.06, '#f0eaea'), (g.fillStyle = '#c9cbcc'), g.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.6), (g.fillStyle = '#4d86b8'), g.fillRect(w * 0.26, h * 0.22, w * 0.38, h * 0.16), (g.fillStyle = '#26282a'), g.fillRect(w * 0.26, h * 0.46, w * 0.42, h * 0.1), g.fillRect(w * 0.26, h * 0.63, w * 0.48, h * 0.06); };
const mirror = (g, w, h) => { ground(g, w, h, '#4b6b63'); const r = dice(17); for (let k = 0; k < 5; k++) (g.fillStyle = ['#8a9a8a', '#758a80'][k % 2]), g.fillRect(w * (k / 5) + 4, h * (0.1 + 0.14 * r()), w * 0.18, h * 0.66); (g.fillStyle = '#3c5a55'); for (let y = 0.2; y < 0.75; y += 0.16) for (let x = 0.03; x < 0.97; x += 0.07) g.fillRect(w * x, h * y, w * 0.035, h * 0.08); (g.fillStyle = 'rgba(215,235,225,.16)'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#d5d8d2'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); };
const sunset = (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#9a8c73'), f.addColorStop(0.5, '#6d6f70'), f.addColorStop(1, '#8f7d5c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#1c1a1b'); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.27, h * 0.24, 3, h * 0.5), g.fillRect(w * 0.73, h * 0.24, 3, h * 0.5), g.fillRect(w * 0.27, h * 0.24, w * 0.46, 4), g.fillRect(w * 0.27, h * 0.5, w * 0.46, 4), g.fillRect(w * 0.27, h * 0.74, w * 0.46, 4); };
/** The storey that was never closed: beams, and the steel that carries nothing. */
const lattice = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a3d31'), f.addColorStop(1, '#1a1613'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.strokeStyle = '#6b5a49'), (g.lineWidth = 5), g.beginPath(); for (let x = -h; x < w; x += 44) g.moveTo(x, 0), g.lineTo(x + h * 0.9, h * 0.42), g.moveTo(x + h * 0.9, 0), g.lineTo(x, h * 0.42); g.stroke(), (g.strokeStyle = '#8c8377'), (g.lineWidth = 3), g.beginPath(); for (let x = 0; x < w; x += 38) g.moveTo(x, h * 0.9), g.lineTo(x + 19, h * 0.45), g.lineTo(x + 38, h * 0.9); g.moveTo(0, h * 0.45), g.lineTo(w, h * 0.45), g.moveTo(0, h * 0.9), g.lineTo(w, h * 0.9), g.stroke(); };
const bankhouse = {
  name: 'alexandras-asklipiou bank', at: AT, seed: 31769, levels: 4, gf: 4.3, fh: 3.5, back: 0, first: 9, paint: SHELL,
  ring: [[-38, 22.8, 0], [-31.8, 21.9, 0], [-30.2, 14.2, 1], [-18.4, 17.2, 1], [-19.3, 20.5, 2], [-18.4, 22.8, 1], [-32.7, 33.9, 0]],
  frames: { N: { wall: 2 }, C: { wall: 3 }, E: { wall: 5 }, L: { wall: 4 } },
  storeys: { 2: [[12.18, 'blind']], 3: [[3.42, 'blind']], 4: [[2.47, 'blind']], 5: [[18.1, 'blind', { tint: 0x6e665a }]] },
  plain: [['N', 0, null, -0.8, 4.3, 0, SHELL], ['C', 0, null, -0.8, 4.3, 0, 0x8d8474], ['L', 0, null, -0.8, 4.3, 0, 0x4a443c], ['E', 0, null, -0.8, 7.1, 0.02, 0x38342f]],
  panes: [['E', 2.2, 5.4, 0.8, 3, 0.05, BIG, OFFICE], ['E', 13.2, 16.6, 0.8, 3, 0.05, BIG, OFFICE]],
  boxes: [
    ...[[0, 1.35], [6.75, 7.25], [11.75, 12.18]].map(([a, z]) => ['N', a, z, -0.8, 7.35, 0, 0.12, SHELL]), ['N', 1.1, 6.85, 3.5, 4.25, 0, 0.6, NAVY], ['N', 7.15, 11.95, 3.5, 4.25, 0, 0.6, NAVY],
    ['N', -0.35, 12.4, 7.4, 8.3, 0, 0.45, NAVY], ['C', -0.4, 3.42, 7.41, 8.29, 0, 0.4, NAVY], ['L', 0, 2.47, 7.41, 8.29, 0, 0.35, NAVY], ['E', 0, 18.5, 7.4, 8.3, 0, 0.45, NAVY], ['E', 0, 18.5, 7.33, 7.4, 0, 0.47, 0xa0202c],
    // fins between the windows
    ...[0.05, 3, 6, 9, 11.95].map((u) => ['N', u, u + 0.18, 8.3, 11.25, 0, 0.4, 0x8f8169]), ...[0.4, 2.6, 4.8, 7, 9.2, 11.4, 13.6, 15.8, 17.7].map((u) => ['E', u, u + 0.2, 8.3, 11.25, 0, 0.55, 0x8b8272]),
    ...[0.6, 6.3, 12, 17.3].map((u) => ['E', u, u + 0.8, -0.8, 7.35, 0, 0.6, 0xa79a85]),
    // storeys of bare concrete, and the one of open air on top of them
    ['N', -0.4, 12.5, 11.25, 11.45, 0, 0.7, 0x4b4137], ['N', -0.5, 12.6, 14.5, 14.85, -0.3, 1, 0xa8a196], ['C', -0.9, 3.42, 14.51, 14.84, -0.3, 0.9, 0xa8a196], ['E', 0, 19, 14.5, 14.85, -0.3, 1.4, 0xa8a196],
    ...[0.15, 5.9, 11.6].map((u) => ['N', u, u + 0.55, 11.4, 17.9, -0.15, 0.4, 0x8a8172]), ...[0.3, 8.6, 17.2].map((u) => ['E', u, u + 0.6, 11.4, 17.9, -0.2, 0.4, 0x8a8172]), ['N', -0.7, 12.7, 17.9, 18.35, 0.3, 1, 0xb3aca0], ['E', 0, 19.3, 17.9, 18.35, 0.6, 1.4, 0xb3aca0], ['C', -1, 3.42, 17.91, 18.34, 0, 0.9, 0xb3aca0],
    ...[[3.6, 0.05], [11, 0.05]].map(([u, d]) => ['E', u, u + 0.06, 18.35, 19.2, 0.9, 0.9 + d, 0x6f675c]),
    ['N', -2.4, 6.4, -0.6, 0.75, 2.1, 2.5, 0x9b8f7c], ['N', 7, 11.9, -0.8, 0.12, 0, 0.3, 0x77736a],
  ],
  floors: [['N', [[-0.5, 0.6], [12.5, 0.6], [9.6, -19.6], [-0.3, -4.5]], 17.95, false, 0x6a5c4c], ['N', [[-0.5, 0.6], [12.5, 0.6], [9.6, -19.6], [-0.3, -4.5]], 18.3, true, 0x9a948a]],
  // a net of steel hangs out under the bare storey
  rails: [['N', -1, 13, 11.5, 2.6, 1.3, 'bars', 0x5b5047], ['E', 0, 19, 11.5, 2.4, 1.7, 'bars', 0x5b5047]],
  hedges: [['N', -2, 1.2, 1.7, 1.5], ['N', 4.4, 6.2, 1.7, 1.7]],
  boards: [['N', 1.12, 6.83, 3.52, 4.23, 0.62, 'bank', 0.7], ['N', 3.4, 8.9, 7.42, 8.28, 0.47, 'bank', 0.7], ['E', 6.4, 11.6, 7.42, 8.28, 0.47, 'bank', 0.7], ['N', 1.55, 2.95, 0, 2.7, 0.14, 'cash', 0.6], ['N', 3.2, 6.65, 0, 3.45, 0.05, 'roll'], ['N', 7.35, 11.65, 0.1, 3.45, 0.05, 'roll'],
    ['N', 1.45, 6.65, 4.4, 7.1, 0.06, 'mirror', 0.12], ['N', 7.35, 11.65, 4.4, 7.1, 0.06, 'mirror', 0.12], ...[0.3, 3.25, 6.25, 9.25].map((u) => ['N', u, u + 2.65, 8.4, 11.2, 0.06, 'sunset', 0.15]), ...[0.7, 2.9, 5.1, 7.3, 9.5, 11.7, 13.9].map((u) => ['E', u, u + 1.85, 8.4, 11.2, 0.06, 'sunset', 0.12]), ['C', 0.2, 3.2, 8.4, 11.2, 0.06, 'sunset', 0.12],
    ['N', 0, 12.18, 11.5, 14.5, 0.05, 'lattice'], ['E', 0, 9, 11.5, 14.5, 0.05, 'lattice'], ['E', 9, 18.1, 11.5, 14.5, 0.05, 'lattice'], ['C', 0, 3.4, 11.5, 14.5, 0.05, 'lattice'], ['C', 0.9, 2.5, 1.4, 3, 0.05, 'eye']],
  pictures: lean({ bank: [420, 60, bank], cash: [120, 230, cash], roll: [300, 260, shutter('#8d8373', '#6d6457')], mirror: [360, 190, mirror], sunset: [190, 200, sunset], lattice: [480, 120, lattice], eye: [130, 130, (g, w, h) => (ground(g, w, h, '#8d8474'), (g.fillStyle = '#eceae4'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.47, 0, 7), g.fill(), (g.fillStyle = '#2b3134'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.fill())] }),
  glows: [['N', 2.4, 1.2, 2.6, 2, 2, 2.3]],
};

const SAND = 0xc9b594, PIPE = 0x8fa3ae;
const chemist = (g, w, h) => { ground(g, w, h, '#174a38'), (g.save(), g.transform(1, 0, -0.18, 1, h * 0.1, 0), says(g, 'φαρμακειο', w * 0.52, h * 0.5, w * 0.9, 'didot', h * 0.8, '#e6e6de'), g.restore()); };
const cures = (net) => (g, w, h) => {
  ground(g, w, h, '#46524b'); const r = dice(net ? 5 : 21); for (let y = 0.1; y < 0.86; y += 0.11) { (g.fillStyle = 'rgba(225,235,225,.5)'), g.fillRect(0, h * y, w, 2); for (let x = 6; x < w - 12; x += 12) (g.fillStyle = ['#e9e7de', '#c9d6cf', '#7fa58c', '#d8c9a4', '#8d9aa6'][Math.floor(5 * r())]), g.fillRect(x, h * y - 13 * r() - 5, 8, 13 * r() + 5); }
  (g.fillStyle = '#157a4a'), g.fillRect(w * 0.42, h * 0.56, w * 0.05, h * 0.12), g.fillRect(w * 0.36, h * 0.6, w * 0.17, h * 0.04);
  if (net) { (g.strokeStyle = 'rgba(205,205,200,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); } else (g.fillStyle = '#b8ac7a'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.5, h * 0.93, w * 0.8, 'plain', h * 0.08, '#1d5c40');
  (g.strokeStyle = '#1c5440'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6);
};
const opap = (g, w, h) => { ground(g, w, h, '#1d9fd6'), says(g, 'οπαπ', w * 0.72, h * 0.48, w * 0.2, 'plain', h * 0.62, '#fff'), g.fillStyle = '#e8f4fa', g.fillRect(w * 0.63, h * 0.84, w * 0.18, 3); (g.fillStyle = '#1579b5'), g.fillRect(w * 0.4, 0, w * 0.16, h); for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5 - 1.57; (g.strokeStyle = ['#fff', '#f0c22e', '#e2476a', '#fff', '#9fd46a'][k]), (g.lineWidth = 7), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.48, h * 0.5), g.lineTo(w * 0.48 + h * 0.36 * Math.cos(a), h * 0.5 + h * 0.36 * Math.sin(a)), g.stroke(); } };
const taste = (g, w, h) => { ground(g, w, h, '#b9d3cf'), says(g, 'ΛΕΩΦΟΡΟΣ', w * 0.42, h * 0.24, w * 0.34, 'plain', h * 0.2, '#4a5f63'), says(g, 'ΓΕΥΣΗΣ', w * 0.42, h * 0.58, w * 0.52, 'plain', h * 0.44, '#5d7478', 800), (g.fillStyle = '#4b5c8c'); for (const y of [0.12, 0.36, 0.6]) g.fillRect(w * 0.77, h * y, w * 0.17, h * 0.15); };
const lobby = (g, w, h) => { ground(g, w, h, '#71858c'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a8c0d0'), f.addColorStop(0.42, '#6f7e78'), f.addColorStop(1, '#4b4438'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12); (g.fillStyle = '#b9ab8c'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.12 + 0.13 * k), h * (0.16 + 0.05 * (k % 3)), w * 0.1, h * 0.5); (g.fillStyle = 'rgba(60,66,64,.7)'); for (let y = 0.24; y < 0.6; y += 0.09) for (let x = 0.13; x < 0.85; x += 0.05) g.fillRect(w * x, h * y, w * 0.022, h * 0.045); (g.fillStyle = '#7f9aa8'); for (const x of [0.02, 0.26, 0.42, 0.58, 0.74, 0.97]) g.fillRect(w * x - 4, x > 0.3 && x < 0.7 ? h * 0.34 : 0, 8, h); g.fillRect(0, h * 0.34, w, 9), says(g, '120', w * 0.5, h * 0.2, w * 0.2, 'plain', h * 0.09, '#fff'); for (const x of [0.13, 0.87]) (g.fillStyle = '#e4e2da'), g.fillRect(w * x - 11, h * 0.84, 22, h * 0.1), (g.fillStyle = '#2f5a35'), g.beginPath(), g.ellipse(w * x, h * 0.73, 24, h * 0.13, 0, 0, 7), g.fill(); };
const hair = (g, w, h) => { ground(g, w, h, '#17171b'), says(g, 'SxM', w * 0.24, h * 0.52, w * 0.3, 'didot', h * 0.62, '#eceae6'), (g.fillStyle = '#eceae6'), g.fillRect(0, h * 0.56, w * 0.1, 3), g.fillRect(w * 0.38, h * 0.56, w * 0.62, 3), says(g, 'κομμωτήρια', w * 0.78, h * 0.78, w * 0.34, 'plain', h * 0.14, '#eceae6', 500); };
const curve = [['F', 19.4], ['F'], ['R'], ['Q'], ['P', 0.7]];
const round = {
  name: 'alexandras-asklipiou round', at: AT, seed: 17876, levels: 6, gf: 4.5, fh: 3.02, back: 0, first: 1, sun: true, paint: SAND, slab: [0.22, 0xb9a88c], flats: { rail: 'bars', iron: PIPE, cloth: false },
  ring: [[-8.9, 25.8, 1], [-1.1, 21.2, 1], [1.7, 21, 1], [5.2, 21.7, 1], [23.9, 27.1, 0], [19.4, 43.5, 2], [14.4, 42.1, 2], [13.6, 44.4, 2], [7.6, 43.6, 2], [7.6, 40.6, 2], [5.1, 39.9, 2], [2.8, 42, 2], [1.6, 40.7, 2], [-1.3, 42.8, 2], [-2.4, 39.9, 0]],
  frames: { P: { wall: 0 }, Q: { wall: 1 }, R: { wall: 2 }, F: { wall: 3 } },
  storeys: { 0: [[9.06, 'blind']], 1: [[2.81, 'blind']], 2: [[3.57, 'blind']], 3: [[3.7, 'blind'], [16, 'flats', { tint: 0xd6c08f }], [19.46, 'blind']] },
  plain: [['F', 0, 7.2, -0.8, 4.5, 0, 0x4f463d], ['F', 7.2, null, -0.8, 4.5, 0, 0xc9bca4], ['R', 0, null, -0.8, 4.5, 0, 0xcdbf9f], ['Q', 0, null, -0.8, 4.5, 0, 0xcdbf9f], ['P', 0, null, -0.8, 4.5, 0, 0xcdbf9f]],
  panes: [['F', 0.5, 3.8, 0.1, 2.9, 0.04, BIG, CAFE], ['F', 4, 7, 0.1, 2.8, 0.04, BIG, CAFE], ['F', 7.5, 9.7, 0.1, 2.7, 0.04, BIG, SMALL], ['F', 10.1, 12.5, 0.1, 2.7, 0.04, BIG, SMALL],
    ...five.flatMap((k) => [['F', 0.7, 3.6, 4.5 + 3.02 * k, 7.5 + 3.02 * k, 0.03, WINDOW, 0, 1, k + 1], ['F', 16.3, 19.2, 4.5 + 3.02 * k, 7.5 + 3.02 * k, 0.03, WINDOW, 0, 1, k + 1], ['P', 1.4, 4.4, 4.5 + 3.02 * k, 7.5 + 3.02 * k, 0.03, WINDOW, 0, 1, k + 1], ['P', 6, 8.9, 4.5 + 3.02 * k, 7.5 + 3.02 * k, 0.03, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['F', 7.2, 12.65, 2.8, 3.45, 0, 0.4, 0x1d9fd6], ['F', 4.1, 7.15, 2.95, 3.95, 0, 0.3, 0xb9d3cf], ['F', 13.4, 19.3, 3.6, 4.4, 0, 0.22, 0x174a38],
    ...[[12.7, 13.3], [15.7, 16.05], [18.95, 19.46]].map(([a, z]) => ['F', a, z, -0.8, 3.6, 0, 0.16, 0xd8d0bf]), ['F', 9.75, 10.05, -0.8, 2.8, 0, 0.12, 0x5d7486], ['F', 0.2, 1.4, 3.1, 3.9, 0, 0.03, 0x33302d],
    ...[[7.8, 8.7], [9.1, 10], [12.7, 13.3]].map(([a, z]) => ['F', a, z, 3.55, 4.25, 0.02, 0.4, 0xd9d5c8]), ['F', 13.05, 13.2, 3.1, 4, 0.3, 1.1, 0x2c5a4a],
    // the steps before the door
    ['R', -0.1, 3.7, -0.8, 0.12, 0, 1.3, 0xc6bca8], ['Q', -0.1, 2.9, -0.8, 0.11, 0, 1.3, 0xc6bca8], ['R', 0.1, 3.6, 0.12, 0.3, 0, 0.8, 0xd1c8b4], ['Q', 0, 2.7, 0.11, 0.29, 0, 0.8, 0xd1c8b4],
    ['P', 0.45, 0.95, -0.8, 4.2, 0, 0.14, 0x17171b], ['P', 4.45, 4.75, -0.8, 3.2, 0, 0.12, 0x26262a], ['P', 7.7, 8.5, -0.8, 4.2, 0, 0.14, 0x17171b], ['P', 0.7, 8.5, 3.1, 4.3, 0, 0.5, 0x17171b],
    ['P', 6.1, 8.8, 4.42, 4.6, 0, 0.8, 0xb9a88c], ...five.slice(1).map((k) => ['P', 6.1, 8.8, 4.42 + 3.02 * k, 4.6 + 3.02 * k, 0, 0.8, 0xb9a88c]),
    // the corners of the blue tent
    ...[[-1.2, 3.6], [6.6, 3.6]].map(([u, o]) => ['F', u, u + 0.08, -0.5, 2.5, o, o + 0.08, 0x1b1c22]), ['F', -1.2, 0.2, 0.1, 1.1, 3.5, 3.56, 0x1e2f86],
  ],
  // one long canvas over the tables, bent, and the parasols of the betting shop
  sweeps: [{ path: [['F', -1.2], ['F', 6.7]], col: 0x1e2f86, profile: [[0.4, 2.95], [1.2, 3.15], [2, 3.2], [2.8, 3.05], [3.4, 2.75], [3.7, 2.35], [3.7, 2.05]] },
    ...five.map((k) => ({ path: curve, col: 0xbfae90, profile: [[0, 4.42 + 3.02 * k], [1.25, 4.44 + 3.02 * k], [1.25, 4.62 + 3.02 * k], [0, 4.64 + 3.02 * k]] })),
    { path: [['F', 0], ['F'], ['R'], ['Q'], ['P', 9.06]], col: 0xc4b698, profile: [[0, 19.45], [1.1, 19.5], [1.1, 19.72], [0, 19.75]] }],
  cloths: [['F', 7.5, 11, 2.75, 2.6, 0.6, 0x1c86c4], ['F', 3.9, 8.2, 19.4, 1.6, 1.1, 0xc9c6bd]],
  rails: [...five.flatMap((k) => [['R', -0.12, 3.68, 4.64 + 3.02 * k, 0.95, 1.18, 'bars', PIPE], ['Q', -0.13, 3.1, 4.64 + 3.02 * k, 0.95, 1.18, 'bars', PIPE], ['P', 6.1, 8.8, 4.6 + 3.02 * k, 0.95, 0.76, 'bars', PIPE]]), ['F', 0, 19.4, 19.75, 0.9, 1, 'bars', 0xa9a59a], ['R', 0, 3.57, 19.75, 0.9, 1, 'bars', 0xa9a59a]],
  hedges: [['F', -0.8, 6.4, 3.9, 0.9]],
  boards: [['F', 7.22, 12.63, 2.82, 3.43, 0.42, 'opap', 0.8], ['F', 4.12, 7.13, 2.97, 3.93, 0.32, 'taste', 0.4], ['F', 13.42, 19.28, 3.62, 4.38, 0.24, 'chemist', 0.6], ['F', 13.35, 15.65, 0, 3.55, 0.05, 'netted', 0.35], ['F', 16.1, 18.9, 0, 3.55, 0.05, 'cures', 0.45],
    ['R', 0.3, 3.55, 0.3, 4, 0.06, 'half', 0.3], ['Q', 0.02, 2.6, 0.3, 4, 0.06, 'half2', 0.3], ['P', 0.72, 8.48, 3.12, 4.28, 0.52, 'hair', 0.3], ['P', 1, 4.4, -0.2, 3.1, 0.06, 'roll'], ['P', 4.8, 7.65, -0.2, 3.1, 0.06, 'roll'],
    ...five.flatMap((k) => [['R', 1.5, 3.55, 4.75 + 3.02 * k, 7.1 + 3.02 * k, 0.04, 'bay', 0.15], ['Q', 0.02, 1.9, 4.75 + 3.02 * k, 7.1 + 3.02 * k, 0.04, 'bay', 0.15]]), ['F', 9.6, 11.4, 13.8, 14.7, 1.62, 'tooth']],
  pictures: lean({ opap: [470, 54, opap], taste: [290, 96, taste], chemist: [500, 66, chemist], netted: [200, 310, cures(true)], cures: [250, 316, cures(false)], half: [290, 330, (g, w, h) => { g.save(), lobby(g, w * 1.8, h), g.restore(); }], half2: [230, 330, (g, w, h) => { g.save(), g.translate(-290, 0), lobby(g, 522, h), g.restore(); }],
    hair: [620, 92, hair], roll: [280, 270, shutter('#55555a', '#3f3f44')], bay: [150, 170, (g, w, h) => { ground(g, w, h, '#6f7f88'), (g.fillStyle = '#8b9aa2'); for (let y = 4; y < h * 0.4; y += 7) g.fillRect(4, y, w - 8, 3); (g.fillStyle = '#2c3338'), g.fillRect(6, h * 0.4, w - 12, h * 0.6), (g.fillStyle = '#cfd0ca'), g.fillRect(12, h * 0.4, w * 0.22, h * 0.6), g.fillRect(w * 0.62, h * 0.4, w * 0.22, h * 0.6), (g.fillStyle = '#7f949f'); for (const x of [0, 0.32, 0.62, 0.95]) g.fillRect(w * x, 0, 6, h); }],
    tooth: [190, 90, (g, w, h) => { ground(g, w, h, '#2f8fc0'), scrawl(g, w * 0.08, h * 0.3, w * 0.5, '#fff', 3), scrawl(g, w * 0.08, h * 0.72, w * 0.5, '#fff', 8), (g.fillStyle = '#fff'), g.beginPath(), g.ellipse(w * 0.8, h * 0.36, 17, 15, 0, 0, 7), g.fill(), g.fillRect(w * 0.8 - 14, h * 0.4, 10, h * 0.38), g.fillRect(w * 0.8 + 4, h * 0.4, 10, h * 0.38); }] }),
  glows: [['F', 14.5, 1.3, 3.2, 1.6, 2.6, 1.9], ['F', 10, 1.4, 2.8, 1.5, 2.2, 2.6], ['F', 3.6, 1.6, 3.4, 2.5, 2, 1.3], ['R', 2.8, 1.2, 2.6, 2.4, 2.1, 1.6]],
};

const MILK = 0xe8e4da;
const chef = (g, w, h) => { ground(g, w, h, '#1f1d1c'), (g.strokeStyle = '#d9d5cc'), (g.lineWidth = 5), g.beginPath(), g.arc(h * 0.62, h * 0.5, h * 0.3, 0, 7), g.stroke(), (g.fillStyle = '#d9d5cc'), g.fillRect(h * 0.5, h * 0.38, h * 0.24, h * 0.1), g.fillRect(h * 0.54, h * 0.46, h * 0.16, h * 0.16), says(g, 'the Master Chef', w * 0.32, h * 0.52, w * 0.36, 'brush', h * 0.5, '#efece4'); for (const y of [0.24, 0.48, 0.72]) scrawl(g, w * 0.56, h * y, w * 0.3, '#a8a49b', 3 + 10 * y); };
const wood = (g, w, h) => { ground(g, w, h, '#6d3a22'), (g.fillStyle = '#4a2414'), g.fillRect(w * 0.02, 0, w * 0.03, h), g.fillRect(w * 0.48, 0, w * 0.03, h), (g.fillStyle = '#c4c0b4'), g.fillRect(w * 0.1, h * 0.5, w * 0.1, h * 0.28), (g.fillStyle = '#2d241c'), g.fillRect(w * 0.56, h * 0.12, w * 0.36, h * 0.8); };
const kitchen = {
  name: 'alexandras-asklipiou chef', at: AT, seed: 31768, levels: 7, gf: 4.1, fh: 3.05, back: 1, first: 1, sun: true, paint: MILK, slab: [0.24, 0xdcd8ce], flats: { rail: 'bars', iron: 0xc3c6c3, cloth: false },
  ring: [[-43.3, 11, 1], [-30.2, 14.2, 0], [-31.8, 21.9, 0], [-38, 22.8, 2], [-44.2, 21.4, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[1.5, 'blind'], [5.2, 'flats'], [13.49, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, 0xb5aa98]],
  panes: [['N', 1.1, 3.1, 0.6, 3, 0.04, SHOP, OFFICE], ['N', 6.8, 9.8, 0.1, 2.9, 0.04, BIG, CAFE, 2], ['N', 10.2, 13.2, 0.1, 2.9, 0.04, BIG, CAFE, 2]],
  boxes: [['N', 0.9, 13.49, 3.92, 4.14, 0, 1.3, 0xcfccc2], ['N', 6.5, 13.4, 3, 3.85, 0, 0.2, 0x1f1d1c], ...[[6.2, 6.6], [9.85, 10.15], [0.4, 1]].map(([a, z]) => ['N', a, z, -0.8, 3.9, 0, 0.16, 0xc3b8a4]), ['N', 0.1, 0.9, 1.9, 2.6, 0, 0.4, 0xd5d3cb], ...[6.8, 9.9, 13].map((u) => ['N', u, u + 0.1, -0.6, 2.2, 2.9, 3, 0xdedbd2]), ['N', 0, 13.49, 19.3, 19.5, 0, 1.2, 0xcfccc2]],
  cloths: [['N', 6.5, 13.4, 2.95, 3, 0.65, 0xb9b3a5]],
  rails: [['N', 0.2, 13.4, 19.5, 1, 1.1, 'bars', 0xdad7cf], ['N', 6.8, 13.4, -0.2, 1, 2.95, 'bars', 0x4a4038]],
  hedges: [['N', 0.8, 6, 2.6, 0.9], ['N', 7, 13, 2.6, 0.8], ['N', 1.8, 4.6, 1.2, 5.6]],
  boards: [['N', 6.52, 13.38, 3.02, 3.83, 0.22, 'chef', 0.5], ['N', 3.6, 6.1, 0, 3, 0.05, 'wood', 0.1], ['N', 1.3, 2.9, 1, 1.5, 0.07, 'note', 0]],
  pictures: lean({ chef: [640, 76, chef], wood: [200, 240, wood], note: [140, 44, (g, w, h) => (ground(g, w, h, '#e9e7e0'), scrawl(g, w * 0.1, h * 0.35, w * 0.8, '#33343a', 4), scrawl(g, w * 0.1, h * 0.7, w * 0.8, '#33343a', 7))] }),
  street: [['clear', 'N', 7.4, 6.6, 2.4], ['kiosk', 'N', 7.4, 6.6, 2.8]],
  glows: [['N', 9.8, 1.8, 3.6, 2.6, 2, 1.2]],
};

const COCOA = 0x8d6a55, ASH = 0xc3b5a1, RAIL = 0x4d3b3c;
const ledges = five.map((k) => [4.6 + 3 * k, k ? 11.3 : 14.1]);
const electric = {
  name: 'alexandras-asklipiou electric', at: AT, seed: 17880, levels: 6, gf: 4.6, fh: 3, back: 0, first: 9, sun: true, paint: ASH, slab: [0.24, 0xcfc8bb],
  ring: [[-20.9, 34.1, 1], [-8.9, 25.8, 0], [-2.4, 39.9, 2], [-14.6, 45.9, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.7, 'blind'], [6, 'flats', { tint: COCOA, ...SHUT }], [11.2, 'flats', { tint: COCOA, ...OPEN }], [14.59, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0x4a3b34]],
  panes: [['N', 6.5, 8.7, 0, 2.7, 0.04, DOOR], ...five.map((k) => ['N', 11.4, 14.4, 4.6 + 3 * k, 7.55 + 3 * k, 0.03, WINDOW, 0, 1, k + 1])],
  // a white kerb with a dark band over it is what the balconies of this house look like from below
  boxes: [...ledges.flatMap(([y, to]) => [['N', 0.35, to, y - 0.22, y + 0.02, 0, 1.3, 0xb3aa9c], ['N', 0.35, to, y + 0.02, y + 0.5, 1.18, 1.3, 0xdcd6ca], ['N', 0.55, to - 0.2, y + 0.5, y + 0.95, 1.21, 1.27, RAIL], ...[0.35, to - 0.14].map((u) => ['N', u, u + 0.14, y + 0.02, y + 0.98, 0, 1.16, 0xdcd6ca])]),
    ['N', 0.1, 13.9, 3.45, 4.36, 0, 0.35, 0x5a4a41], ...[[0, 0.5], [5, 6], [13.4, 14.5]].map(([a, z]) => ['N', a, z, -0.8, 4.36, 0, 0.5, 0x9c8d7d]), ['N', 4.98, 6.02, -0.8, 1.2, 0, 0.53, 0xa8673a],
    ['N', 0, 14.59, 19.6, 19.85, 0, 0.9, 0xcfc8bb], ['N', 6.4, 8.6, -0.5, 0.35, 0.9, 1.4, 0xbdb7aa]],
  rails: [['N', 0.2, 14.4, 19.85, 0.95, 0.8, 'bars', 0x8d877c]],
  hedges: [['N', 6.5, 8.5, 1.15, 0.9]],
  boards: [['N', 6.3, 12.9, 3.5, 4.32, 0.37, 'letters', 0.4], ['N', 0.6, 4.9, 0, 3.4, 0.05, 'roll'], ['N', 9.1, 12.6, 2.35, 3.4, 0.08, 'yellow', 0.4], ['N', 9.1, 12.6, 0, 2.3, 0.05, 'grille', 0.25]],
  pictures: lean({ letters: plate(560, 70, '#4a3d37', [['ΗΛΕΚΤΡΙΚΑ', 0.55, 'plain', 62, '#e2cf2a']]), roll: [300, 238, shutter('#6a4c40', '#54392f', 41, ['#7d3b34'])],
    yellow: [300, 90, (g, w, h) => { ground(g, w, h, '#e2a21f'), (g.lineCap = 'butt'); for (const [y, seed] of [[0.18, 3], [0.46, 7]]) { const r = dice(seed); (g.fillStyle = '#23356e'); for (let x = 16; x < w - 26; x += 24) g.fillRect(x, h * y, 5, 20), g.fillRect(x, h * y + 14 * Math.round(r()), 17, 5), g.fillRect(x + 12, h * y + 8 * r(), 5, 12); } (g.fillStyle = '#c22f2a'), g.fillRect(0, h * 0.78, w, h * 0.22), says(g, 'PHILIPS - SIEMENS - BOSCH', w / 2, h * 0.9, w * 0.9, 'plain', 14, '#f2e9dc'); }],
    grille: [260, 170, (g, w, h) => { ground(g, w, h, '#2b2826'), (g.fillStyle = '#6d6252'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.05 + 0.105 * k), h * (0.3 + 0.12 * (k % 3)), w * 0.07, h * 0.2); (g.fillStyle = '#d2ccc0'); for (let k = 0; k <= 16; k++) g.fillRect((w * k) / 16 - 1, h * 0.08, 3, h * 0.92); for (const y of [0.08, 0.5, 0.95]) g.fillRect(0, h * y, w, 4); }] }),
  glows: [['N', 10.8, 1.3, 2.6, 1.9, 2, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_20': { 24242: petrol, 29938: orangehouse }, '22_21': { 31769: bankhouse, 17876: round, 31768: kitchen, 17880: electric } };
