// Λεωφόρος Αμαλίας between Φιλελλήνων and Σύνταγμα, the shop row at the tram platform. Mapillary 349109753866402, 305045138308182 and 107639885196062 (all April 2022).
// Heights are lower than the map's 28.9 m: the straightened photographs show five storeys over a ground floor with mezzanine, and nothing above the roof slab.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [35, 115];
const GF = 5.2, FH = 3.07, TOP = GF + 5 * FH;
const CREAM = 0xe6e2d6, SLAB = 0xefece2, STONE = 0xb9a48c, IRON = 0xc9cac6, SOFFIT = 0xb4ada0;
const floor = (k) => GF + FH * k;

const slats = (g, w, h, back, line, step) => { ground(g, w, h, back); (g.fillStyle = line); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, 2); };
function upper(g, w, h) {
  slats(g, w, h, '#17181b', '#2b2d31', 8);
  says(g, 'UPPER', w * 0.46, h * 0.36, w * 0.32, 'plain', h * 0.42, '#e9c98a'), says(g, 'BAR', w * 0.72, h * 0.66, w * 0.14, 'plain', h * 0.24, '#c93a35');
  (g.fillStyle = '#d6d3ca'), g.fillRect(w * 0.04, h * 0.26, w * 0.06, h * 0.24), g.fillRect(w * 0.7, h * 0.22, w * 0.07, h * 0.24);
}
function cup(g, w, h) {
  ground(g, w, h, '#3b3d40'), (g.fillStyle = '#e8e5dd'), g.beginPath(), g.arc(w * 0.76, h * 0.5, h * 0.36, 0, 7), g.fill();
  (g.strokeStyle = '#54402f'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.76, h * 0.54, h * 0.15, 0, Math.PI), g.closePath(), g.stroke(), g.beginPath(), g.moveTo(w * 0.76, h * 0.42), g.quadraticCurveTo(w * 0.73, h * 0.34, w * 0.77, h * 0.24), g.stroke();
}
const stripes = (g, w, h) => { ground(g, w, h, '#e9e6de'); (g.fillStyle = '#1d1e20'); for (let k = 0; k < 17; k++) g.fillRect((w * k) / 17, 0, w / 34, h); };
function gregorys(g, w, h) {
  slats(g, w, h, '#e4e6e2', '#aeb3af', 7), (g.fillStyle = '#c3c8c4'), g.fillRect(w * 0.31, 0, w * 0.21, h), (g.fillStyle = '#eceeea'), g.fillRect(w * 0.35, h * 0.16, w * 0.13, h * 0.82);
  (g.fillStyle = '#f3f4f1'); for (const x of [0, 0.3, 0.52, 0.74, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
  g.save(), g.translate(w * 0.77, h * 0.45), g.rotate(-0.06), says(g, 'Γρηγόρης', 0, 0, w * 0.43, 'brush', h * 0.42, '#3fa535'), g.restore();
}
function island(g, w, h) {
  slats(g, w, h, '#1c1a19', '#37322f', 9), (g.fillStyle = '#f2a81d');
  for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * 0.15 + Math.cos(k * 1.257) * h * 0.13, h * 0.58 + Math.sin(k * 1.257) * h * 0.13, h * 0.14, h * 0.08, k * 1.257, 0, 7), g.fill();
  says(g, 'COFFEE', w * 0.53, h * 0.33, w * 0.5, 'plain', h * 0.34, '#f4f1ea', 800), says(g, 'ISLAND', w * 0.68, h * 0.7, w * 0.5, 'plain', h * 0.34, '#f4f1ea', 800);
}
function bagels(g, w, h) {
  ground(g, w, h, '#5e2f18'), (g.fillStyle = '#42200f'); for (let y = h * 0.2; y < h; y += h * 0.2) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#e0b545'), g.beginPath(), g.ellipse(w * 0.5, h * 0.56, w * 0.21, h * 0.35, 0, 0, 7), g.fill(), (g.strokeStyle = '#2c1a10'), (g.lineWidth = 4), g.stroke();
  (g.fillStyle = '#f3ead6'), g.beginPath(), g.arc(w * 0.5, h * 0.2, h * 0.15, 0, 7), g.fill(), (g.fillStyle = '#2c1a10'), g.fillRect(w * 0.31, h * 0.44, w * 0.38, h * 0.28), says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', w * 0.5, h * 0.58, w * 0.35, 'plain', h * 0.2, '#f0cf6b', 800);
}
const vonpoll = (g, w, h) => { ground(g, w, h, '#1d3566'), (g.fillStyle = '#e6e8ec'), g.fillRect(w * 0.22, h * 0.32, h * 0.32, h * 0.38), says(g, 'VON POLL REAL ESTATE', w * 0.55, h * 0.52, w * 0.52, 'slab', h * 0.3, '#e9ebef'); };
const shutter = (g, w, h) => { ground(g, w, h, '#24386f'); (g.fillStyle = '#8b98bd'); for (let y = 6; y < h; y += 12) g.fillRect(0, y, w, 2); (g.fillStyle = '#1a2a55'); for (const x of [0, 0.495, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); };
const louvre = (g, w, h) => slats(g, w, h, '#17181a', '#34363a', 9);
function kep(g, w, h) {
  ground(g, w, h, '#1e3f86'), (g.strokeStyle = '#58b947'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.17, h * 0.34, h * 0.2, 0.6, 5.4), g.stroke(), g.beginPath(), g.arc(w * 0.17, h * 0.42, h * 0.08, 0, 7), g.stroke();
  says(g, 'ΚΕΠ', w * 0.18, h * 0.83, w * 0.2, 'plain', h * 0.27, '#f3f5f8', 800);
  ['ΚΕΝΤΡΟ', 'ΕΞΥΠΗΡΕΤΗΣΗΣ', 'ΠΟΛΙΤΩΝ'].forEach((t, k) => says(g, t, w * [0.86, 0.755, 0.835][k], h * (0.15 + 0.19 * k), w * 0.44, 'plain', h * 0.17, '#f3f5f8'));
  says(g, 'ΔΗΜΟΣ ΑΘΗΝΑΙΩΝ', w * 0.77, h * 0.87, w * 0.4, 'plain', h * 0.12, '#f3f5f8');
}
function office(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5d7f78'), f.addColorStop(0.45, '#6d918a'), f.addColorStop(0.55, '#a5bfb7'), f.addColorStop(1, '#94b0a7'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#eef0ec'); for (const [x, y] of [[0.27, 0.14], [0.27, 0.32], [0.53, 0.36], [0.63, 0.36], [0.83, 0.32]]) g.fillRect(w * x, h * y, w * 0.08, h * 0.13);
  (g.fillStyle = '#5c706b'), g.fillRect(0, h * 0.47, w, h * 0.07), (g.fillStyle = '#d5d7d3'), g.fillRect(0, 0, w * 0.02, h), g.fillRect(w * 0.97, 0, w * 0.03, h), g.fillRect(0, 0, w, 4);
}
function notices(g, w, h) { // announcements nobody can read from the road, so they carry no words
  ground(g, w, h, '#a3a3a1'); const c = ['#eeeeea', '#e2dfd2', '#f0f0ee', '#cfd8d8'];
  for (let k = 0; k < 15; k++) (g.fillStyle = c[k % 4]), g.fillRect(w * (0.03 + 0.185 * (k % 5)), h * (0.05 + 0.15 * Math.floor(k / 5) + 0.02 * (k % 2)), w * 0.16, h * 0.12);
  (g.fillStyle = '#e8b52f'), g.fillRect(w * 0.06, h * 0.55, w * 0.32, h * 0.2);
  (g.strokeStyle = '#4c4c50'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 8; k++) g.moveTo(w * (0.45 + 0.05 * k), h * 0.62), g.quadraticCurveTo(w * (0.5 + 0.05 * k), h * 0.9, w * (0.43 + 0.06 * k), h * 0.86); g.stroke();
}
function hair(g, w, h) {
  ground(g, w, h, '#15161a'), (g.fillStyle = '#33383d'), g.fillRect(w * 0.04, h * 0.05, w * 0.6, h * 0.9), g.fillRect(w * 0.7, h * 0.05, w * 0.26, h * 0.95);
  const c = ['#b7a48f', '#6f7f93', '#a5544b', '#d5d2c8', '#4d5a50']; for (let k = 0; k < 40; k++) (g.fillStyle = c[(k * 7) % 5]), g.fillRect(w * (0.06 + 0.057 * (k % 10)), h * (0.12 + 0.2 * Math.floor(k / 10)), w * 0.036, h * 0.13);
}
function poster(g, w, h) { ground(g, w, h, '#2c2f31'), (g.fillStyle = '#c2432f'), g.fillRect(w * 0.08, h * 0.04, w * 0.84, h * 0.88), (g.fillStyle = '#2f8d7c'), g.fillRect(w * 0.08, h * 0.6, w * 0.84, h * 0.32), (g.fillStyle = '#f0e6d8'); for (const [y, a] of [[0.14, 0.4], [0.24, 0.6], [0.31, 0.5]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * 0.045); }

// The wings are flush with the map's wall; the balconies between them hang in front of it.
const L = 8.8, R = 48.4, uppers = [0, 1, 2, 3, 4];
const block = {
  name: 'amalias-filellinon-h4 row', at: AT, seed: 18017, levels: 6, gf: GF, fh: FH, back: 0, first: 9, sun: true, paint: CREAM, slab: [0.2, SLAB],
  // The long front is one straight wall in three pieces: things on a house must lie within 20 m of a corner of its ring.
  ring: [[-12.8, -42.8, 1], [6.8, -39.4, 1], [3.467, -20.367, 1], [0.133, -1.333, 1], [-3.2, 17.7, 0], [-16, 15.5, 2], [-8.7, -25.8, 2], [-15.6, -26.7, 0]],
  frames: { B: { wall: 0 }, A: { wall: 3, from: [0, 0], to: [58.02, 0] }, ad: { wall: 3, from: [11.2, 3.9], to: [11.2, 5.1] } },
  storeys: { 0: [[19.93, 'blind']], 1: [[19.33, 'blind']], 2: [[19.33, 'blind']], 3: [[19.33, 'blind']] },
  worn: { A: 0.15 },
  plain: [['B', 0, null, -0.8, GF, 0, 0xc4beb0], ['A', 0, 0.4, -0.8, GF, 0, STONE], ['A', 0.4, 8.4, -0.8, GF, 0, 0x4a4c50], ['A', 8.4, 43.75, -0.8, GF, 0, STONE, 0.45], ['A', 43.75, null, -0.8, GF, 0, 0xa6a6a6]],
  panes: [
    ...uppers.flatMap((k) => [
      ['A', 2.6, 7.4, floor(k) + 0.95, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k + 1], ['A', 50, 55.2, floor(k) + 0.95, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k + 1],
      ['B', 2, 8.5, floor(k) + 0.95, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k + 1], ['B', 11.4, 17.9, floor(k) + 0.95, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k + 1],
    ]),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['A', 10 + 4.75 * k, 13.6 + 4.75 * k, GF + 0.85, GF + 2.3, 0.04, BIG, OFFICE, 3, 1]),
    ...[1, 2, 3, 4].flatMap((k) => [[9.8, 18.6, 5], [19.8, 26.8, 4], [27.8, 38.6, 6], [39.6, 47.4, 4]].map(([a, z, n]) => ['A', a, z, floor(k) + 0.08, floor(k) + 2.4, 0.04, BIG, OFFICE, n, k + 1])),
    ['A', 1, 2, 3.6, 4.75, 0.05, WINDOW, 0, 1, 1], ['A', 2.1, 8, 3.6, 4.75, 0.05, BIG, CAFE, 8],
    ['A', 9.25, 12.3, 3.55, 4.7, 0.05, BIG, CAFE, 2], ['A', 13.2, 15.7, 3.5, 4.7, 0.05, BIG, OFFICE, 2], ['A', 16.9, 19.4, 3.5, 4.7, 0.05, BIG, OFFICE, 2], ['A', 20.3, 25.2, 3.5, 4.7, 0.05, BIG, OFFICE, 3],
    ['A', 27.4, 31, 3.55, 4.7, 0.05, BIG, OFFICE, 2], ['A', 35.4, 39.2, 3.5, 4.7, 0.05, BIG, OFFICE, 2], ['A', 40.2, 42.9, 3.5, 4.7, 0.05, BIG, OFFICE, 2], ['A', 44, 47.1, 3.55, 4.5, 0.05, BIG, OFFICE, 2],
    ['A', 0.6, 4.6, 0, 2.4, 0.05, SHOP, CAFE, 2], ['A', 4.8, 8.3, 0, 2.4, 0.05, SHOP, CAFE, 2], ['A', 9.3, 15.6, 0, 2.3, 0.05, SHOP, BAKERY, 3],
    ['A', 18.2, 21.6, 0, 2.3, 0.05, SHOP, CAFE, 2], ['A', 21.8, 25.2, 0, 2.3, 0.05, SHOP, BAKERY, 2], ['A', 39.8, 41.7, 0, 2.5, 0.05, DOOR], ['A', 49.8, 53.8, 0, 2.6, 0.05, SHOP, SMALL, 2], ['A', 54.4, 57.4, 0, 2.6, 0.05, SHOP, SMALL, 2],
  ],
  boxes: [
    ['A', L + 0.9, R - 0.9, GF - 0.32, GF, 0, 2, SLAB], ['A', L, L + 0.9, GF - 0.31, GF - 0.01, 0, 1.1, SLAB], ['A', R - 0.9, R, GF - 0.31, GF - 0.01, 0, 1.1, SLAB], ['A', L + 1, R - 1, GF - 0.36, GF - 0.33, 0.05, 1.85, SOFFIT],
    ['A', 0, L, GF - 0.25, GF - 0.05, 0, 0.25, SLAB], ['A', R, 58.02, GF - 0.25, GF - 0.05, 0, 0.25, 0x3d5fa0],
    ...[1, 2, 3, 4].flatMap((k) => [['A', L, R, floor(k) - 0.2, floor(k), 0, 1.4, SLAB], ...[19.2, 27.3, 39.1].map((u) => ['A', u, u + 0.08, floor(k), floor(k + 1) - 0.22, 0, 1.3, 0xd6d3c8])]),
    ['A', L - 0.3, R + 0.3, TOP + 0.05, TOP + 0.35, -0.5, 1.7, SLAB], ['A', -0.2, L - 0.32, TOP - 0.2, TOP + 0.02, 0, 0.55, SLAB], ['A', R + 0.32, 58.2, TOP - 0.2, TOP + 0.02, 0, 0.55, SLAB], ['B', 0, 19.93, TOP - 0.2, TOP + 0.02, 0, 0.5, SLAB],
    ...uppers.flatMap((k) => [[2.4, 7.6], [49.8, 55.4]].flatMap(([a, z]) => [['A', a, z, floor(k) + 0.82, floor(k) + 0.94, 0, 0.18, SLAB], ['A', a, z, floor(k) + 2.32, floor(k) + 2.44, 0, 0.18, SLAB]])),
    ['A', 8.4, 9.15, -0.8, GF - 0.36, 0, 0.2, STONE], ['A', 12.35, 13.1, 3.4, GF - 0.36, 0, 0.12, STONE], ['A', 15.8, 16.7, -0.8, GF - 0.36, 0, 0.2, STONE], ['A', 25.4, 27.2, -0.8, GF - 0.36, 0, 0.12, STONE], ['A', 31.05, 31.4, -0.8, GF - 0.36, 0, 0.12, STONE], ['A', 39.3, 39.7, -0.8, GF - 0.36, 0, 0.12, STONE], ['A', 43.05, 43.75, -0.8, GF - 0.36, 0, 0.2, STONE],
    ['A', 13.1, 15.8, 2.7, 3.4, 0, 0.6, 0xab9a86], ['A', 39.7, 43.05, 2.65, 3.4, 0, 0.6, 0xab9a86],
    ['A', 9.2, 12.9, 2.3, 3.75, 0, 0.8, 0xdfe2de], ['A', 18.2, 25.25, 2.35, 3.35, 0, 0.3, 0x2c211b], ['A', 27.3, 31, 2.45, 3.35, 0, 0.2, 0x151518], ['A', 31.42, 39.28, 2.3, 3.4, 0, 0.3, 0x1d3566], ['A', 43.8, 48.1, 2.3, 3.42, 0, 0.12, 0x1e3f86],
    ['A', 0.35, 4.7, 2.5, 3.55, 0, 0.2, 0x3b3d40], ['A', 4.75, 8.38, 2.75, 3.5, 0, 0.25, 0x17181b], ['A', 50, 54, 4, 4.7, 0, 0.7, 0xdcdcd8],
    ['A', 10, 10.04, 3.85, 4.6, 0.9, 1.8, 0x43ae3c], ['A', 14.2, 14.24, 3.85, 4.6, 0.7, 1.6, 0x43ae3c],
    ['A', 11.1, 16, 2.5, 2.6, 3.7, 5.2, 0x4a4b4d], ['A', 11.22, 11.36, 0.15, 2.4, 3.9, 5.1, 0x2c2f31], ['A', 15.7, 15.8, 0, 2.5, 3.85, 3.95, 0x4a4b4d], ['A', 13.3, 13.4, 0, 2.5, 3.85, 3.95, 0x4a4b4d],
  ],
  rails: [...[1, 2, 3, 4].map((k) => ['A', L + 0.05, R - 0.05, floor(k), 0.95, 1.35, 'bars', IRON])],
  cloths: [
    ['A', 1.4, 4.65, 2.5, 1.5, 0.5, 0x55565a], ['A', 4.8, 8.4, 2.7, 1.9, 0.7, 0xdedbd2], ['A', 9.2, 15.75, 2.3, 2.2, 0.35, 0x1d6b48], ['A', 16.8, 25.3, 2.3, 1.8, 0.35, 0x33201c],
    ['A', 10, 18.9, floor(3) - 0.22, 1.3, 0.5, 0x8fa3b3], ['A', 19.5, 27, floor(3) - 0.22, 1.3, 0.5, 0x93a7b6], ['A', 27.6, 38.8, floor(3) - 0.22, 1.3, 0.5, 0x8a9fb0], ['A', 15, 26.8, floor(4) - 0.22, 1.3, 0.4, 0xd8d3c5], ['A', 39.5, 47.6, floor(4) - 0.22, 1.3, 0.5, 0x2c4a5e], ['A', 39.5, 47.6, TOP, 1.3, 0.5, 0x2b8ea6],
  ],
  boards: [
    ['A', 0.35, 4.7, 2.5, 3.55, 0.22, 'cup', 0.08], ['A', 4.75, 8.38, 2.75, 3.5, 0.27, 'upper', 0.4], ['A', 4.8, 8.4, 2.02, 2.68, 0, 'stripes', 0, 'cloth'],
    ['A', 9.2, 12.9, 2.3, 3.75, 0.82, 'gregorys', 0.2], ['A', 18.2, 21.7, 2.35, 3.35, 0.32, 'island', 0.4], ['A', 21.72, 25.25, 2.35, 3.35, 0.32, 'bagels', 0.4],
    ['A', 27.3, 31, 2.45, 3.35, 0.22, 'coiffures', 0.2], ['A', 27.4, 31, 0, 2.4, 0.06, 'hair', 0.15], ['A', 31.42, 39.28, 2.3, 3.4, 0.32, 'vonpoll', 0.2], ['A', 31.42, 39.28, 0, 2.3, 0.06, 'shutter'], ['A', 31.42, 35.2, 3.45, 4.75, 0.06, 'louvre'],
    ['A', 43.8, 48.1, 2.3, 3.42, 0.14, 'kep', 0.25], ['A', 43.85, 47, 0, 2.2, 0.06, 'office', 0.15], ['A', 47.2, 49.5, 0.3, 2.2, 0.06, 'notices'], ['ad', 0.05, 1.15, 0.2, 2.35, 0.02, 'poster', 0.5],
  ],
  pictures: {
    cup: [390, 94, cup], upper: [400, 83, upper], stripes: [272, 40, stripes], gregorys: [444, 174, gregorys], island: [420, 120, island], bagels: [424, 120, bagels],
    coiffures: plate(370, 90, '#151518', [['COIFFURES', 0.55, 'slab', 40, '#b9b3a8']]), hair: [300, 200, hair], vonpoll: [700, 98, vonpoll], shutter: [390, 115, shutter], louvre: [190, 65, louvre],
    kep: [516, 134, kep], office: [252, 176, office], notices: [230, 190, notices], poster: [110, 215, poster],
  },
  glows: [['A', 6.5, 1.4, 3, 2.8, 2, 1.2], ['A', 12.4, 1.4, 3.4, 2.8, 2, 1.4], ['A', 21.7, 1.4, 3.6, 3, 2, 1.3]],
  street: [['mulberry', 'A', 3.7, 4.3, 0.75], ['planter', 'A', 6.6, 3.6], ['bush', 'A', 6.6, 3.6, 0.7], ['planter', 'A', 9.4, 3.5], ['bush', 'A', 9.4, 3.5, 0.8], ['kiosk', 'A', 47.8, 3.8, 3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_27': { 18017: block } };
