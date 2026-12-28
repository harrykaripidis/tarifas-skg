// Μεσογείων with Δημοκρατίας: the block with the ribbon balconies. Mapillary 938317183379465, 162669305821846, 3018416085060820, 545140260188424 and 188075426533083 (all September 2020).
// The map's outline takes in the glazed café on Δημοκρατίας: the house itself begins 3.9 m further along the avenue and has four storeys over the shops, not five.
import { BIG, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [4632, -2811];
const GF = 4.4, FH = 3.05, LONG = 21.86, SIDE = 14.42, OUT = 1.6;
const DARK = 0x323133, EDGE = 0xdedcd8, SOFFIT = 0xb3a59a, WALL = 0xcfc1b5, RED = 0x7c2c32, STONE = 0xd3cdc2, BLACK = 0x17181b;
const GOLD = '#c9a568';
// where the two balcony fronts meet: the corner of the house has 100°, not 90°
const mitre = (o) => o * 0.839;
const floorsUp = [0, 1, 2, 3].map((k) => GF + FH * k), slabs = [...floorsUp, GF + FH * 4];

// first and last letter stand taller than the rest on the shop too
const amadeus = (g, w, h) => { ground(g, w, h, '#323133'), says(g, 'A', w * 0.1, h * 0.5, w * 0.2, 'slab', 66, '#e4e2de'), says(g, 'MADEU', w * 0.5, h * 0.55, w * 0.6, 'slab', 46, '#e4e2de'), says(g, 'S', w * 0.9, h * 0.5, w * 0.2, 'slab', 66, '#e4e2de'); };
function petSign(g, w, h) {
  ground(g, w, h, '#1b1a1c'), (g.strokeStyle = GOLD), (g.lineWidth = 2), g.strokeRect(8, 8, w - 16, h - 16);
  says(g, 'PET SHOP', w * 0.18, h * 0.52, w * 0.17, 'slab', h * 0.42, GOLD), says(g, 'The Creatures', w * 0.5, h * 0.52, w * 0.29, 'brush', h * 0.62, GOLD), says(g, 'PET SHOP', w * 0.82, h * 0.52, w * 0.17, 'slab', h * 0.42, GOLD);
  for (const x of [0.055, 0.31, 0.69, 0.945]) g.beginPath(), g.arc(w * x, h * 0.5, h * 0.1, 0, 7), g.stroke();
}
const trellis = (g, w, h) => {
  ground(g, w, h, '#2b2c30'), (g.strokeStyle = '#0d0e10'), (g.lineWidth = 3), g.beginPath();
  for (let x = -h; x < w + h; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h);
  g.stroke();
};
const arch = (word) => (g, w, h) => {
  trellis(g, w, h); const r = w * 0.41, c = h * 0.53;
  const bow = (a, low) => { g.beginPath(), g.moveTo(w / 2 - a, low), g.lineTo(w / 2 - a, c), g.ellipse(w / 2, c, a, a * 0.8, 0, Math.PI, 0), g.lineTo(w / 2 + a, low), g.closePath(); };
  (g.fillStyle = '#1d5fa6'), g.fillRect(w * 0.03, c, w * 0.94, h * 0.44), bow(r + 9, h * 0.97), g.fill(), bow(r, h * 0.94);
  const f = g.createLinearGradient(0, c - r, 0, h); f.addColorStop(0, '#a9b9be'), f.addColorStop(0.4, '#8b8f86'), f.addColorStop(0.55, '#3d4445'), f.addColorStop(1, '#16191b'), (g.fillStyle = f), g.fill(), (g.strokeStyle = GOLD), (g.lineWidth = 4), g.stroke();
  says(g, 'PET', w / 2, c - r * 0.3, w * 0.3, 'slab', h * 0.07, GOLD), says(g, word, w / 2, c - r * 0.02, w * 0.62, 'slab', h * 0.075, GOLD);
  (g.fillStyle = '#121316'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
};
function petDoor(g, w, h) {
  ground(g, w, h, '#16171a'), (g.fillStyle = '#1d5fa6'), g.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.26), (g.fillStyle = '#9db4c0'), g.beginPath(), g.arc(w / 2, h * 0.26, w * 0.2, 0, 7), g.fill();
  (g.strokeStyle = GOLD), (g.lineWidth = 3), g.stroke(), (g.fillStyle = '#08090a'), g.fillRect(w * 0.12, h * 0.42, w * 0.76, h * 0.58), (g.fillStyle = '#1d5fa6'), g.fillRect(w * 0.06, h * 0.4, w * 0.06, h * 0.6), g.fillRect(w * 0.88, h * 0.4, w * 0.06, h * 0.6);
}
function niche(g, w, h) {
  ground(g, w, h, '#d3cdc2'), (g.strokeStyle = '#aaa396'), (g.lineWidth = 2); for (let k = 1; k < 5; k++) g.beginPath(), g.moveTo(0, (h * k) / 5), g.lineTo(w, (h * k) / 5), g.stroke();
  const bow = (a, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(w / 2 - a, h), g.lineTo(w / 2 - a, h * 0.32), g.arc(w / 2, h * 0.32, a, Math.PI, 0), g.lineTo(w / 2 + a, h), g.fill(); };
  bow(w * 0.31, '#8f897e'), bow(w * 0.26, '#4a4c4d'), (g.fillStyle = '#15171a'), g.fillRect(w * 0.27, h * 0.36, w * 0.46, h * 0.64), (g.fillStyle = '#111'), g.fillRect(w * 0.04, h * 0.6, w * 0.13, h * 0.04);
}
function stoves(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d575b'), f.addColorStop(0.5, '#23282b'), f.addColorStop(1, '#121416'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#c9c6bf'), g.fillRect(w * 0.72, h * 0.18, w * 0.2, h * 0.7), (g.fillStyle = '#17181a'), g.fillRect(w * 0.77, h * 0.18, w * 0.05, h * 0.38), g.beginPath(), g.moveTo(w * 0.72, h * 0.75), g.lineTo(w * 0.795, h * 0.5), g.lineTo(w * 0.87, h * 0.75), g.fill();
  (g.strokeStyle = '#17181a'), (g.lineWidth = 7), g.strokeRect(w * 0.34, h * 0.24, w * 0.28, h * 0.78), g.beginPath(), g.moveTo(w * 0.32, h * 0.25), g.lineTo(w * 0.48, h * 0.1), g.lineTo(w * 0.64, h * 0.25), g.stroke();
  (g.fillStyle = '#1b1c1e'); for (const x of [0, 0.3, 0.665, 0.98]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, h * 0.95, w, h * 0.05);
}
/** The glazed café: dark glass with a hedge of leaves behind it. */
function cafe(g, w, h) {
  ground(g, w, h, '#14181a'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  (g.fillStyle = 'rgba(160,175,178,.3)'), g.fillRect(0, h * 0.06, w, h * 0.26), (g.fillStyle = 'rgba(205,196,178,.22)'), g.fillRect(0, h * 0.32, w, h * 0.14);
  for (let k = 0; k < 260; k++) (g.fillStyle = ['#22382f', '#35524a', '#567267', '#18271f'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.42 + 0.34 * Math.sqrt(r())), 8, 3, 3 * r(), 0, 7), g.fill();
  (g.fillStyle = '#1d1e20'), g.fillRect(0, h * 0.76, w, h * 0.24), (g.fillStyle = '#0c0d0e'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 4, 0, 8, h);
}
function project(g, w, h) {
  ground(g, w, h, '#3b4654'); const a = h * 0.17; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) (g.fillStyle = i && j && i < 3 && j < 3 ? '#2d9bdc' : '#e8eef2'), g.fillRect(w * 0.24 + i * a, h * 0.16 + j * a, a - 2, a - 2);
  says(g, 'PROJECT', w * 0.66, h * 0.58, w * 0.42, 'plain', h * 0.42, '#eef2f4');
}
const insurers = (g, w, h) => { ground(g, w, h, '#eceef0'), (g.fillStyle = '#27439a'), g.fillRect(0, h * 0.76, w, h * 0.16), says(g, 'ΟΜΙΛΟΣ ΑΣΦΑΛΙΣΤΙΚΩΝ ΕΤΑΙΡΙΩΝ', w * 0.53, h * 0.42, w * 0.82, 'plain', h * 0.4, '#27439a'); };
// names of people stand on these: strokes only
const surgery = (g, w, h) => { ground(g, w, h, '#e6e7e6'), (g.fillStyle = '#6e7f92'); [0.7, 0.55, 0.78, 0.5].forEach((a, k) => g.fillRect(w * (0.5 - a / 2), h * (0.16 + 0.2 * k), w * a, h * (k ? 0.07 : 0.11))); };

const house = {
  name: 'mesogion-h8 ribbons', at: AT, seed: 1354, levels: 5, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: WALL, slab: [0.3, EDGE],
  ring: [[8.2, -6.34, 1], [18.8, 3.44, 2], [9.1, 12.8, 2], [-0.2, 19.6, 2], [-9.2, 6.9, 1]],
  frames: { W: { wall: 0 }, M: { wall: 4 }, G: { wall: 0, from: [0.3, 3.7], to: [14.1, 3.7] }, R: { wall: 0, from: [14.1, 3.7], to: [14.1, 0] }, L: { wall: 0, from: [0.3, 0], to: [0.3, 3.7] } },
  storeys: { 0: [[SIDE, 'blind']], 4: [[LONG, 'blind']] },
  plain: [['M', 0, 8.4, -0.8, GF, 0, STONE], ['M', 8.4, 17.5, -0.8, GF, 0, BLACK], ['M', 17.5, null, -0.8, GF, 0, 0x2b2c2f], ['W', 0, null, -0.8, GF, 0, 0x4a4648], ['G', 0, null, -0.8, 2.75, 0, 0x1d1e20], ['R', 0, null, -0.8, 2.75, 0, 0x1d1e20], ['L', 0, null, -0.8, 2.75, 0, 0x1d1e20]],
  panes: [
    ['M', 0.5, 3.2, 0.4, 3.1, 0.05, BIG, SMALL], ['M', 5.05, 7.9, 0.4, 3.1, 0.05, BIG, SMALL],
    ...floorsUp.flatMap((y, k) => [...[1.2, 5, 9.2, 13.2, 17.4].map((u) => ['M', u, u + 2.6, y + 0.05, y + 2.35, 0.04, BIG, OFFICE, 2, k + 1]), ...[3.4, 6.7, 9.8].map((u) => ['W', u, u + 1.3, y + 0.05, y + 2.35, 0.04, BIG, OFFICE, 1, k + 1])]),
  ],
  boxes: [
    ...slabs.flatMap((y) => [['M', -mitre(OUT), LONG, y - 0.34, y, 0, OUT, EDGE], ['W', 0, SIDE + mitre(OUT), y - 0.33, y - 0.01, 0, OUT, EDGE]]),
    ...floorsUp.flatMap((y) => [...[4.75, 8.05, 11.15].map((u) => ['W', u, u + 1.4, y + 0.05, y + 2.35, 0, 0.07, RED]), ['M', LONG - 0.05, LONG, y, y + 0.95, 0, OUT - 0.05, 0x75776f], ['W', 0, 0.05, y, y + 0.95, 0, OUT - 0.05, 0xb3ae9f]]),
    ['M', -mitre(1.2), 8.45, 3.3, 4.06, 0, 1.2, DARK], ['W', 0, SIDE + mitre(1.2), 3.31, 4.05, 0, 1.2, DARK],
    ['M', 8.5, 17.6, 3.2, 4.3, 0, 1.66, BLACK], ['M', 17.65, LONG, 2.95, 4.2, 0, 1.68, 0x3a3b3e],
    ['M', 0, 0.42, -0.8, 3.3, 0, 0.12, STONE], ['M', 7.95, 8.4, -0.8, 3.3, 0, 0.12, STONE],
    ...[0, 4.55, 9.15, 13.65].map((u) => ['G', u, u + 0.15, -0.8, 2.85, 0.02, 0.14, 0x18191b]), ['G', -0.05, 13.85, 2.6, 2.8, 0.02, 0.16, 0x18191b], ['R', 0, 3.7, 2.6, 2.8, 0.02, 0.14, 0x18191b],
  ],
  floors: slabs.flatMap((y) => [['M', [[-mitre(OUT), OUT - 0.03], [LONG, OUT - 0.03], [LONG, 0], [0, 0]], y - 0.36, false, SOFFIT], ['W', [[0, OUT - 0.03], [SIDE + mitre(OUT), OUT - 0.03], [SIDE, 0], [0, 0]], y - 0.36, false, SOFFIT]]),
  rails: floorsUp.flatMap((y) => [['M', -mitre(OUT - 0.05), LONG, y, 0.95, OUT - 0.05, 'glass', 0x6a6d66], ['W', 0, SIDE + mitre(OUT - 0.05), y, 0.95, OUT - 0.05, 'glass', 0xb8b3a4]]),
  cloths: [['M', 5.5, 12, 16, 1.9, 0.45, 0xd6cfc3], ['M', 7.5, 13, 12.95, 1.9, 0.45, 0xcfc6b8], ['M', 13.2, 20.5, 12.95, 1.9, 0.6, 0xcfc6b8], ['W', 0.3, 14.1, 3.28, 3.85, 0.45, 0x8d8177]],
  rounds: [9.6, 11.6, 13.4, 15.2, 16.9].map((u) => ['M', u, 1.85, 0.12, 4.32, 4.54, 0xf1efe8]),
  boards: [
    ['M', 2.6, 5.3, 3.4, 3.98, 1.23, 'amadeus', 0.25], ['M', 3.3, 4.95, 0, 3.28, 0.06, 'niche'],
    ['M', 8.5, 17.6, 3.22, 4.28, 1.69, 'pet', 0.2], ['M', 8.5, 10.1, 0, 3.2, 0.06, 'petdoor'], ['M', 10.15, 12.55, 0, 3.2, 0.06, 'groom', 0.1], ['M', 12.6, 15, 0, 3.2, 0.06, 'groom', 0.1], ['M', 15.05, 17.45, 0, 3.2, 0.06, 'sit', 0.1],
    ['M', 17.67, LONG - 0.02, 2.97, 4.18, 1.71, 'fires', 0.25], ['M', 17.55, LONG - 0.02, 0, 2.95, 0.06, 'stoves', 0.12],
    ['G', 0.15, 4.55, 0, 2.6, 0.04, 'cafe', 0.06], ['G', 4.7, 9.15, 0, 2.6, 0.04, 'cafe', 0.06], ['G', 9.3, 13.65, 0, 2.6, 0.04, 'cafe', 0.06], ['R', 0.1, 3.6, 0, 2.6, 0.04, 'cafe', 0.06],
    ['M', 13, 17.4, 7.5, 8.5, 1.62, 'project'], ['M', 11.8, 18.4, 10.55, 11.35, 1.62, 'insurers'], ['M', 4.7, 6.2, 4.6, 5.5, 1.62, 'surgery'], ['M', 9, 10.6, 4.6, 5.5, 1.62, 'surgery'],
  ],
  pictures: {
    amadeus: [320, 69, amadeus], niche: [160, 318, niche], pet: [700, 82, petSign], petdoor: [130, 260, petDoor], groom: [240, 320, arch('GROOMING')], sit: [240, 320, arch('SITTING')],
    fires: plate(460, 133, '#3a3b3e', [['ΟΜΙΛΟΣ ΕΠΙΧΕΙΡΗΣΕΩΝ', 0.17, 'plain', 27, '#e9e9e7'], ['ΦΡΑΓΚΟΣ', 0.5, 'plain', 62, '#f1f1ef'], ['ΕΝΕΡΓΕΙΑΚΑ ΤΖΑΚΙΑ', 0.85, 'plain', 27, '#e9e9e7']]),
    stoves: [430, 295, stoves], cafe: [400, 236, cafe], project: [350, 80, project], insurers: [520, 63, insurers], surgery: [120, 72, surgery],
  },
  glows: [['M', 4.2, 1.6, 3.2, 3, 2, 1], ['M', 13, 2, 3.4, 3, 2, 1]],
  // the photographs show the median of the avenue bare here, and neither bins, bollards nor a pole before the shops
  street: [['clear', 'M', 5, 11, 1.5], ['clear', 'M', 6.5, 11.4, 1.5], ['clear', 'M', 13.5, 11.4, 1.5], ['clear', 'M', 16.9, 11.6, 1.5], ['clear', 'M', 20.5, 12.4, 1.5], ['clear', 'W', 11.3, 6.4, 1.5, 'tree'], ['clear', 'W', 11.7, 14.4, 1.5, 'tree'], ['clear', 'M', 16.2, 3.8, 3.4], ['clear', 'M', 3, 2.2, 4.2]],
};

export const PORTRAITS = { '36_15': { 1354: house } };
