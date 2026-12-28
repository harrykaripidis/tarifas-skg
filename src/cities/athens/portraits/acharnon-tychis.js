// Αχαρνών with Τύχης. Measured on Mapillary 713755133158004, 399078581592409, 307293124869721, 229607032696222, 3138140409786338, 167179525720962, 946377622703962, 401969971268213, 3140802336138325, 958364684880366, 544217577019302 and 520692422996720 (February to April 2022).
// The map draws the flower-shop house and the kebab house out to the edge of their balconies: their walls stand further in here, or the shops would come out under the first floor.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-448, -3585];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const roller = (col, dark, paint) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); if (paint) scrawl(g, w * 0.12, h * 0.25, w * 0.7, h * 0.55, paint, 7, w * 0.05), scrawl(g, w * 0.2, h * 0.4, w * 0.65, h * 0.4, '#26282a', 31, w * 0.018); };
const mesh = (g, w, h) => { (g.strokeStyle = 'rgba(205,208,205,.55)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };

function patakis(g, w, h) {
  ground(g, w, h, '#dfe5ec'), (g.fillStyle = '#b9c6d6'), g.fillRect(0, h * 0.94, w, h * 0.06);
  says(g, 'PATAKIS', w * 0.24, h * 0.36, w * 0.4, 'slab', h * 0.32, '#22304c'), says(g, 'travel', w * 0.3, h * 0.7, w * 0.24, 'brush', h * 0.32, '#2f7fb8');
  (g.strokeStyle = '#3d9ad0'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.05, h * 0.66), g.quadraticCurveTo(w * 0.12, h * 0.52, w * 0.19, h * 0.72), g.stroke();
  says(g, 'ΓΡΑΦΕΙΟ ΓΕΝΙΚΟΥ', w * 0.74, h * 0.25, w * 0.46, 'plain', h * 0.17, '#33507e'), says(g, 'ΤΟΥΡΙΣΜΟΥ', w * 0.74, h * 0.47, w * 0.46, 'plain', h * 0.17, '#33507e');
  (g.fillStyle = '#8d9bb0'), g.fillRect(w * 0.6, h * 0.7, w * 0.2, 3), g.fillRect(w * 0.6, h * 0.79, w * 0.16, 3), (g.fillStyle = '#4a5b78'), g.fillRect(w * 0.87, h * 0.7, w * 0.07, h * 0.12);
}
function flowers(g, w, h) {
  ground(g, w, h, '#191713'); const r = dice(23);
  for (let k = 0; k < 9; k++) (g.fillStyle = '#d8b878'), g.beginPath(), g.arc(w * (0.06 + 0.11 * k), h * 0.1, 4, 0, 7), g.fill();
  for (let row = 0; row < 4; row++) {
    const y0 = h * (0.36 + 0.17 * row);
    for (let x = 6; x < w; x += 19) {
      const y = y0 - 14 + 24 * r();
      (g.fillStyle = ['#2f5a34', '#47743c', '#27462c'][(r() * 3) | 0]), g.beginPath(), g.arc(x, y + 3, 10 + 9 * r(), 0, 7), g.fill();
      (g.fillStyle = ['#c23a4a', '#e2b53a', '#d983ab', '#efe9e0', '#d9682e', '#8a5fae'][(r() * 6) | 0]); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(x - 7 + 14 * r(), y - 6 + 11 * r(), 2.8, 0, 7), g.fill();
      (g.fillStyle = r() < 0.5 ? '#9a5436' : '#b8b4aa'), row > 1 && g.fillRect(x - 6, y + h * 0.06, 12, h * 0.05);
    }
  }
  (g.fillStyle = '#5d5a52'), g.fillRect(w * 0.49, 0, w * 0.02, h);
}
function mint(g, w, h) { ground(g, w, h, '#a9cbc0'), (g.fillStyle = '#8fb0a6'), g.fillRect(0, h * 0.02, w, 3), scrawl(g, w * 0.6, h * 0.42, w * 0.28, h * 0.12, '#2a3432', 5, 2.5), scrawl(g, w * 0.25, h * 0.45, w * 0.14, h * 0.06, '#59706a', 9, 2); }
const star = (g, w, h) => { ground(g, w, h, '#1e8fd0'), (g.fillStyle = '#123a6b'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, q = k % 2 ? 0.17 : 0.38; g.lineTo(w / 2 + w * q * Math.cos(a), h / 2 + h * q * Math.sin(a)); } g.fill(); };

const LIME = 0xe6e3da; // the trunks in Αχαρνών are whitewashed to the height of a man's hip
const STONE = 0xc4bba9, CREAM = 0xe6dfd0, IRON = 0x33322f, GREY = 0x8b95a0, PALE = 0xc9c3b6;
const W1 = 4.7, F = 3.05, bays = [[3.9, 7.4], [11, 14.7], [18.5, 22.1], [25.6, 29.7]];
const flower = {
  name: 'acharnon-tychis flowers', at: AT, seed: 4066, levels: 5, gf: W1, fh: F, back: 0, first: 2, paint: CREAM, slab: [0.2, PALE], worn: 0.35, flats: { rail: 'bars', iron: 0x6d6a63, cloth: 0x3d7f74 },
  ring: [[30.2, -26.7, 2], [29, -26.7, 2], [28.9, -25.5, 2], [24.1, -25.6, 2], [24.3, -20, 2], [22.1, -20, 2], [22.1, -15.3, 2], [29.3, -14.8, 0], [29.3, -4.3, 1], [12.9, -4.3, 1], [11.5, -36.4, 1], [30.1, -36.6, 0]],
  frames: { S: { wall: 8 }, W: { wall: 9 }, N: { wall: 10 }, C: { wall: 9, from: [32.13, 1.3], to: [33.43, 0] } },
  storeys: { 8: [[0.8, 'blind'], [6, 'flats'], [11, 'flats'], [16.4, 'blind']], 9: [...bays.flatMap(([a, z]) => [[a, 'blind'], [z, 'flats']]), [32.13, 'blind']], 10: [[1, 'blind'], [6.5, 'flats'], [12, 'flats'], [18.6, 'flats']] },
  plain: [['W', 0, 11.2, -0.8, W1, 0, GREY], ['W', 11.2, null, -0.8, W1, 0, 0x8f897d], ['S', 0, 8.2, -0.8, W1, 0, 0xb9b2a5], ['S', 8.2, null, -0.8, W1, 0, 0x9d8f78, 0.7], ['N', 0, null, -0.8, W1, 0, 0xa49b8a, 0.5]],
  panes: [
    ['W', 1.2, 4.1, 0.5, 2.9, 0.05, SHOP, OFFICE], ['W', 4.9, 7.5, 0, 2.9, 0.05, DOOR], ['W', 8.1, 10.8, 0.5, 2.9, 0.05, SHOP, OFFICE], ['W', 11.5, 13, 0, 2.8, 0.05, DOOR],
    ['W', 29, 31.5, 0.2, 3, 0.05, SHOP, OFFICE], ['S', 0.7, 4.4, 0.3, 3, 0.05, SHOP, OFFICE], ['S', 5, 7.8, 3.15, 4.3, 0.05, BIG, OFFICE, 2], ['S', 8.4, 9.3, 0, 2.6, 0.05, DOOR],
    ['S', 9.7, 11, 1.9, 4, 0.04, WINDOW, 0, 1, 1], ['S', 14, 15.3, 1.9, 4, 0.04, WINDOW, 0, 1, 1], ['N', 2, 5, 0.3, 3, 0.05, BIG, SMALL], ['N', 8, 9.6, 0, 2.7, 0.05, DOOR],
    ...[0, 1, 2, 3].flatMap((k) => { const y = W1 + F * k; return [['W', 0.9, 3, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 8.1, 10.2, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 22.7, 24.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 12.5, 14.9, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]; }),
    ...bays.map(([a, z]) => ['W', a + 0.3, z - 0.3, W1, W1 + 3.03, 0.04, WINDOW, 0, 2, 1]), ['S', 1.2, 5.6, W1, W1 + 3.03, 0.04, WINDOW, 0, 2, 1], ['S', 6.6, 10.6, W1, W1 + 3.03, 0.04, WINDOW, 0, 2, 1],
  ],
  boxes: [
    ['W', 0, 32.13, W1 - 0.2, W1 + 0.06, 0, 1.36, PALE], ['S', 0, 11.6, W1 - 0.2, W1 + 0.06, 0, 1.36, PALE], ['W', 0.4, 11, 3.1, 3.6, 0, 0.14, 0x2ba3cf],
    ...[13.1, 16.9, 20.5, 28.3].map((u) => ['W', u, u + 0.32, -0.8, W1 - 0.2, 0, 0.12, STONE]), ['W', 31.6, 32.13, -0.8, 3.1, 0, 0.1, 0xcfc0bb], ['S', 0, 0.6, -0.8, 3.1, 0, 0.1, 0xcfc0bb], ['S', 4.45, 4.75, -0.8, W1 - 0.2, 0, 0.12, STONE], ['S', 7.95, 8.25, -0.8, W1 - 0.2, 0, 0.16, STONE],
    ['S', 9.6, 11.1, 1.65, 1.8, 0, 0.45, PALE], ['S', 13.9, 15.4, 1.65, 1.8, 0, 0.45, PALE], ['S', 9.8, 10.9, 0.2, 1.2, 0, 0.04, 0x3b3833], ['S', 14.1, 15.2, 0.2, 1.2, 0, 0.04, 0x3b3833], ['S', 15.5, 16.2, 3.5, 4.1, 0, 0.35, 0xd6d6d0], ['S', 3.6, 4.4, 4, 4.45, 0, 0.35, 0xd6d6d0],
    ['W', 0, 32.13, 16.75, 17.1, 0, 0.35, PALE], ['S', 0, 16.4, 16.76, 17.09, 0, 0.35, PALE],
  ],
  rounds: [['W', 32.13, 0, 1.36, W1 - 0.2, W1 + 0.06, PALE, 0, 90], ...[5.8, 12.3, 19.3, 25.7].map((u) => ['W', u, 7.2, 0.24, -0.3, 1.1, LIME])],
  rails: [
    ['W', 0.05, 32.1, W1 + 0.06, 0.95, 1.28, 'bars', IRON], ['C', 0, 1.83, W1 + 0.06, 0.95, 0, 'bars', IRON], ['S', 0.05, 11.5, W1 + 0.06, 0.95, 1.28, 'bars', IRON], ['S', 9.6, 11.1, 1.8, 0.9, 0.42, 'ornate', 0xc9c5ba], ['S', 13.9, 15.4, 1.8, 0.9, 0.42, 'ornate', 0xc9c5ba],
    ['W', 0.2, 31.9, 17.1, 1, -0.3, 'bars', 0xe4e4de], ['W', 0.5, 11, 0, 0.95, 8, 'bars', 0x35332f], ['W', 21.5, 32, 0, 0.95, 8, 'bars', 0x35332f],
  ],
  cloths: [['W', 20.7, 24.4, 4.35, 2.6, 1.4, 0x34394d], ['W', 24.5, 28.5, 4.35, 2.6, 1.4, 0x6e655b], ['W', 23, 29.4, W1 + 2.7, 1.5, 0.9, 0x4d86a0], ['W', 4, 13.5, W1 + 2.7, 1.4, 0.5, 0x4f6a80], ['W', 25.7, 29.6, W1 + 4 * F - 0.3, 1.3, 0.6, 0x2f8f80], ['W', 17.2, 20.3, 4.2, 1.1, 0.5, 0x4f7a68]],
  boards: [['W', 5.8, 6.7, 2.95, 3.85, 0.2, 'star', 0.3], ['W', 13.5, 16.8, 0, 3.3, 0.06, 'shut'], ['W', 17.3, 20.4, 0, 2.9, 0.06, 'shut'], ['W', 17.3, 20.4, 3, 3.6, 0.1, 'maxim', 0.1], ['W', 20.9, 28.2, 0, 3, 0.07, 'flowers', 0.35], ['W', 28.4, 32.33, 3.1, 4.1, 0.25, 'patakis', 0.2], ['S', -0.2, 3.6, 3.1, 4.1, 0.25, 'patakis', 0.2], ['S', 4.8, 7.9, 0, 3.05, 0.06, 'mint'], ['S', 11.2, 13.8, 0.7, 1.7, 0.05, 'tag']],
  pictures: { star: [90, 90, star], shut: [160, 160, roller('#7b7d79', '#555753')], maxim: plate(310, 60, '#26231f', [['MAXIM', 0.54, 'slab', 40, '#c9a13c']]), flowers: [540, 222, flowers], patakis: [410, 104, patakis], mint: [230, 226, mint], tag: [200, 77, (g, w, h) => { ground(g, w, h, '#9d8f78'), scrawl(g, 8, 10, w - 16, h - 20, '#4c7da8', 12, 4), scrawl(g, 30, 20, w * 0.5, h * 0.4, '#2d2b28', 3, 3); }] },
  glows: [['W', 24.5, 1.4, 2.6, 3.4, 2, 1.4], ['W', 6, 1.2, 2.8, 3, 1.8, 1.1]],
  street: [['kiosk', 'W', 15.8, 5, 2.8], ...[5.8, 12.3, 19.3, 25.7].map((u) => ['mulberry', 'W', u, 7.2, 1.3]), ['mulberry', 'S', 7.4, 2.8, 0.7], ['mulberry', 'S', 13.4, 2.8, 0.65]],
};

const BLACK = '#1d1716', RED = '#d8322f';
const banner = (text) => (g, w, h) => { ground(g, w, h, BLACK), says(g, text, w / 2, h * 0.53, w * 0.96, 'slab', h * 0.56, RED); };
function dishes(g, w, h) { ground(g, w, h, '#6d1c1c'), (g.fillStyle = '#9c3a2c'); for (let x = 0; x < w; x += 12) g.beginPath(), g.arc(x + 6, h * 0.12, 6, 0, 7), g.fill(); says(g, 'ΠΑΝΣΕΤΑΚΙΑ - ΜΠΙΦΤΕΚΙΑ - ΚΑΛΑΜΑΚΙΑ - ΟΛΑ ΧΕΙΡΟΠΟΙΗΤΑ - ΚΕΜΠΑΠ ΠΟΛΙΤΙΚΟ', w / 2, h * 0.62, w * 0.97, 'plain', h * 0.42, '#f0b9a0'); }
function tavern(g, w, h) {
  ground(g, w, h, '#17251f'); const top = h * 0.08, low = h * 0.64, f = g.createLinearGradient(0, top, w, low); f.addColorStop(0, '#6b6852'), f.addColorStop(0.5, '#2a2c28'), f.addColorStop(1, '#58573f'), (g.fillStyle = f), g.fillRect(6, top, w - 12, low - top);
  (g.fillStyle = 'rgba(255,214,140,.75)'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.12 + 0.19 * k), h * 0.2, 5, 0, 7), g.fill();
  (g.fillStyle = '#1e3b30'); for (let k = 0; k <= 12; k++) g.fillRect((w * k) / 12 - 2, top, k % 4 ? 3 : 8, low - top); for (const y of [0.22, 0.42]) g.fillRect(0, h * y, w, 4);
  (g.fillStyle = '#641a20'), g.fillRect(0, low, w, h - low), (g.fillStyle = '#541319'); for (let x = 0; x < w; x += 22) g.fillRect(x, low + 6, 3, h);
  (g.fillStyle = '#7d2429'), g.fillRect(0, low, w, 7);
}
function menu(g, w, h) { ground(g, w, h, '#201614'); for (let k = 0; k < 4; k++) (g.fillStyle = '#e6dfd0'), g.beginPath(), g.ellipse(w / 2, h * (0.14 + 0.23 * k), w * 0.36, h * 0.08, 0, 0, 7), g.fill(), (g.fillStyle = ['#b5652e', '#8a3b22', '#c79a45', '#6f8a3c'][k]), g.beginPath(), g.ellipse(w / 2, h * (0.14 + 0.23 * k), w * 0.24, h * 0.05, 0, 0, 7), g.fill(); }
function club(g, w, h) {
  ground(g, w, h, '#e9ece6'), (g.fillStyle = '#20402f'), g.fillRect(0, h * 0.5, w, h * 0.5), says(g, 'PANATHINAIKOS', w * 0.56, h * 0.27, w * 0.74, 'plain', h * 0.44, '#1f3a2c', 800), says(g, 'PATISSIA  13', w * 0.56, h * 0.77, w * 0.6, 'plain', h * 0.42, '#eef0ea', 800);
  (g.fillStyle = '#2b8a4e'); for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w * 0.08 + h * 0.2 * Math.sin(k * 2.094), h * 0.42 - h * 0.2 * Math.cos(k * 2.094), h * 0.18, 0, 7), g.fill(); g.fillRect(w * 0.08 - 2, h * 0.45, 5, h * 0.4);
}
const LIGHT = 0xf0e6cc, K1 = 4.3;
const kioupi = {
  name: 'acharnon-tychis kioupi', at: AT, seed: 6701, levels: 3, gf: K1, fh: F, back: 0, first: 1, paint: LIGHT, slab: [0.2, 0xddd6c6], worn: 0.2,
  ring: [[-13.6, -5.2, 1], [-12.9, 7.4, 1], [-19.2, 7.4, 2], [-19, 6.1, 2], [-21.6, 6.2, 0], [-22.8, -4.6, 2], [-23.1, -5.4, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, B: { wall: 2 }, D: { wall: 3 } },
  storeys: { 0: [[12.62, 'blind']], 1: [[6.3, 'blind']], 2: [[1.31, 'blind']], 3: [[2.6, 'blind']] },
  plain: [['E', 0, null, -0.8, K1, 0, 0x5a1a1e], ['S', 0, null, -0.8, K1, 0, 0x5a1a1e], ['B', 0, null, -0.8, K1, 0, LIGHT], ['D', 0, null, -0.8, K1, 0, LIGHT]],
  panes: [
    ['E', 6.75, 7.75, 0, 2.6, 0.06, DOOR], ['D', 0.8, 1.8, 0, 2.3, 0.05, DOOR],
    ...[0, 1].flatMap((k) => { const y = K1 + F * k; return [['E', 1.4, 4, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 8.2, 10.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 3.6, 5.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]; }),
  ],
  boxes: [
    ...[0, 1].flatMap((k) => { const y = K1 + F * k; return [['E', -1.1, 4.3, y - 0.12, y + 0.08, 0, 1.1, 0xddd6c6], ['S', 1.6, 6.3, y - 0.11, y + 0.07, 0, 1.1, 0xddd6c6], ['E', 7.6, 12.5, y - 0.12, y + 0.08, 0, 1.1, 0xddd6c6]]; }),
    ['E', 5, 6.5, K1 + 0.9, K1 + 2.3, 0, 0.05, 0xf0efea], ['E', 5, 6.5, K1 + F + 0.8, K1 + F + 2.3, 0, 0.05, 0x3f9a5c], ['S', 2.2, 3.5, K1 + F + 0.8, K1 + F + 2.3, 0, 0.05, 0x3f9a5c], ['S', 0.5, 1.4, K1 + F + 0.9, K1 + F + 2.2, 0, 0.05, 0x7d4030], ['S', 0.6, 1.4, K1 + 0.3, K1 + 0.9, 0, 0.35, 0xd6d6d0], ['E', 6.7, 7.4, K1 + 0.5, K1 + 1, 0, 0.35, 0xd6d6d0],
    ['E', -0.9, 12.62, 10.3, 10.5, 0, 0.9, 0xddd6c6], ['S', 0, 6.3, 10.31, 10.49, 0, 0.9, 0xddd6c6],
    ['E', -0.3, 12.6, 2.95, 3.1, 0, 0.75, 0x7d2a25], ['S', 0.5, 6.4, 2.96, 3.09, 0, 0.75, 0x7d2a25],
    // The two big umbrellas over the tables in Τύχης: a pyramid is not to be had, so each is two flat steps.
    ...[-2.6, 1.7].flatMap((u) => [['S', u - 1.8, u + 1.8, 2.65, 2.85, 2.2, 5.8, 0x6b6a66], ['S', u - 1, u + 1, 2.85, 3.1, 3, 5, 0x74736e], ['S', u - 0.05, u + 0.05, -0.2, 2.65, 3.95, 4.05, 0x3a3a38]]),
  ],
  rails: [...[0, 1].flatMap((k) => { const y = K1 + F * k + 0.08; return [['E', -1.05, 4.25, y, 0.9, 1.05, 'bars', 0x4b5a50], ['S', 1.65, 7.35, y, 0.9, 1.05, 'bars', 0x3d6b52], ['E', 7.65, 12.45, y, 0.9, 1.05, 'bars', 0x4b5a50]]; }), ['E', 0.1, 12.5, 10.5, 0.8, 0.4, 'bars', 0x8d8a82], ['E', -1, 5, 0, 0.95, 9.1, 'bars', 0x35332f]],
  boards: [
    ['E', -0.2, 5.4, 3.12, 4.1, 0.3, 'name', 0.5], ['E', 5.4, 6.75, 3.12, 4.1, 0.32, 'jar', 0.5], ['E', 6.75, 12.55, 3.12, 4.1, 0.3, 'since', 0.5], ['S', 0.7, 6.5, 3.12, 4.1, 0.3, 'name', 0.5],
    ['E', -0.2, 6.1, 2.62, 2.96, 0.72, 'dishes', 0.1], ['E', 6.1, 12.4, 2.62, 2.96, 0.72, 'dishes', 0.1], ['S', 0.6, 6.4, 2.62, 2.96, 0.72, 'dishes', 0.1],
    ['E', 0.1, 5.3, 0, 2.9, 0.06, 'tavern', 0.3], ['E', 8.5, 12.5, 0, 2.9, 0.06, 'tavern', 0.3], ['S', 0.3, 6.2, 0, 2.9, 0.06, 'tavern', 0.3], ['E', 5.5, 6.3, 0.9, 2.7, 0.08, 'menu', 0.3], ['E', 7.8, 8.45, 0.9, 2.7, 0.08, 'menu', 0.3], ['E', -1.1, 4.3, K1 + F + 0.05, K1 + F + 1.0, 1.14, 'club'],
  ],
  pictures: { name: [600, 104, banner('ΠΑΡΑΔΟΣΙΑΚΟ ΨΗΤΟΠΩΛΕΙΟ - ΚΑΦΕ «ΤΟ ΚΙΟΥΠΙ»')], since: [420, 72, (g, w, h) => { ground(g, w, h, BLACK), says(g, 'ΠΑΡΑΔΟΣΗ ΑΠΟ ΤΟ', w * 0.42, h * 0.53, w * 0.76, 'slab', h * 0.56, RED), scrawl(g, w * 0.83, h * 0.3, w * 0.13, h * 0.4, RED, 4, 4); }], jar: plate(140, 102, '#e6b32c', [['ΤΟ ΚΙΟΥΠΙ', 0.74, 'slab', 25, '#a3241f'], ['●', 0.34, 'plain', 44, '#a5482a']]), dishes: [560, 32, dishes], tavern: [400, 224, tavern], menu: [70, 158, menu], club: [490, 86, club] },
  glows: [['E', 3, 1.4, 2.8, 3.2, 2, 1.4], ['E', 10, 1.4, 2.8, 3.2, 2, 1.4]],
  rounds: [['E', 9.3, 8.5, 0.2, -0.3, 1.1, LIME]],
  street: [['clear', 'E', -1.7, 9.2, 2.5, 'tree'], ['clear', 'S', 2.1, 9.3, 2.5, 'tree'], ['mulberry', 'E', 9.3, 8.5, 0.95], ['planter', 'E', 8.2, 1.3], ['planter', 'S', 5.6, 1.4], ['orange', 'S', -0.6, 1.8, 0.8]],
};

function pobbys(g, w, h) { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#d79ab0'), f.addColorStop(1, '#d9cfc8'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'Pobby’s', w * 0.32, h * 0.52, w * 0.56, 'slab', h * 0.66, '#4a2338'), says(g, 'Hair & Nails', w * 0.79, h * 0.6, w * 0.32, 'brush', h * 0.36, '#b03a5e'); }
function salon(g, w, h) {
  ground(g, w, h, '#58525c'), (g.fillStyle = '#1f2024'), g.fillRect(w * 0.2, h * 0.06, w * 0.3, h * 0.86), (g.fillStyle = '#cfd3d2'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.23, h * (0.2 + 0.14 * k), w * 0.12, 3);
  (g.fillStyle = '#e8e4e0'), g.fillRect(w * 0.36, h * 0.62, w * 0.12, h * 0.24), (g.fillStyle = '#2a2a30'), g.fillRect(w * 0.55, h * 0.06, w * 0.26, h * 0.9), g.save(), g.beginPath(), g.rect(w * 0.55, h * 0.06, w * 0.26, h * 0.9), g.clip(), mesh(g, w, h), g.restore();
  (g.fillStyle = '#b9b5b8'), g.fillRect(w * 0.04, h * 0.1, w * 0.12, h * 0.55), (g.fillStyle = '#e58fb4'), g.fillRect(w * 0.85, h * 0.08, w * 0.12, h * 0.72), (g.fillStyle = '#7d2f50'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.87, h * (0.13 + 0.07 * k), w * 0.08, 3);
}
function digital(g, w, h) {
  ground(g, w, h, '#efece6'), says(g, 'DIGITAL SAT', w / 2, h * 0.16, w * 0.9, 'plain', h * 0.27, '#c2272d', 800), says(g, 'ΔΟΡΥΦΟΡΙΚΑ ΣΥΣΤΗΜΑΤΑ - ΤΟΠΟΘΕΤΗΣΕΙΣ - ΕΠΙΣΚΕΥΕΣ', w / 2, h * 0.36, w * 0.94, 'plain', h * 0.09, '#2c3550');
  g.save(), g.translate(w / 2, h * 0.68), g.rotate(-0.16); for (const [t, x, y, c] of [['NOKIA', -0.22, -0.12, '#27407c'], ['ON', 0.08, -0.17, '#c2272d'], ['HOTBIRD', -0.33, 0.1, '#c2272d'], ['HUMAX', 0.02, 0.05, '#27407c'], ['ARAB SAT', 0.27, 0.05, '#c2272d'], ['HELLAS SAT', 0.24, 0.24, '#27407c']]) says(g, t, w * x, h * y, w * 0.26, 'plain', h * 0.15, c); g.restore();
}
const nepal = (g, w, h) => { ground(g, w, h, '#d9d6cd'), says(g, 'NEPAL', w * 0.62, h * 0.13, w * 0.35, 'comic', h * 0.15, '#2b2b2b'), (g.strokeStyle = '#2b2b2b'), (g.lineWidth = 3), g.strokeRect(w * 0.32, h * 0.26, w * 0.26, h * 0.24), g.strokeRect(w * 0.42, h * 0.58, w * 0.24, h * 0.2), scrawl(g, w * 0.35, h * 0.3, w * 0.2, h * 0.15, '#2b2b2b', 8, 2), scrawl(g, w * 0.45, h * 0.62, w * 0.18, h * 0.12, '#2b2b2b', 6, 2), (g.fillStyle = '#8a4a36'), g.beginPath(), g.ellipse(w * 0.16, h * 0.7, w * 0.12, h * 0.32, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.83, h * 0.72, w * 0.12, h * 0.34, 0, 0, 7), g.fill(); };
const MAUVE = 0x857f8c, MILK = 0xe9e2d3;
const pobby = {
  name: 'acharnon-tychis pobby', at: AT, seed: 6702, levels: 3, gf: K1, fh: F, back: 0, first: 1, paint: MILK, slab: [0.2, 0xd2cbbd], worn: 0.35,
  ring: [[-24.6, -18, 1], [-14.1, -17.3, 1], [-13.5, -5.2, 0], [-23.1, -5.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[3.6, 'blind'], [10.52, 'flats']], 1: [[12.11, 'blind']] },
  flats: { rail: 'bars', iron: IRON, cloth: false },
  plain: [['E', 0, 3.6, -0.8, K1, 0, 0x6d6672], ['E', 3.6, 6.9, -0.8, K1, 0, MAUVE], ['E', 6.9, null, -0.8, K1, 0, 0xa19a92], ['N', 0, null, -0.8, K1, 0, 0xa39c90, 0.5]],
  panes: [
    ['E', 4.05, 6.3, 0, 2.6, 0.05, BIG, SMALL, 2], ['E', 7.3, 10.6, 0.1, 2.9, 0.05, SHOP, SMALL], ['E', 11, 11.9, 0, 2.6, 0.05, DOOR], ['N', 6.8, 9.8, 0.3, 3, 0.05, BIG, SMALL],
    ...[0, 1].flatMap((k) => [2, 5.2, 9].map((u) => ['E', u - 0.5, u + 1.7, K1 + F * k, K1 + F * k + 3.03, 0.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ...[0, 1].flatMap((k) => [['E', 0.3, 12.1, K1 + F * k - 0.12, K1 + F * k + 0.08, 0, 1.15, 0xd2cbbd], ...[2, 5.2, 9].flatMap((u) => [['E', u - 0.5, u, K1 + F * k + 0.1, K1 + F * k + 2.4, 0, 0.08, 0xeceae2], ['E', u + 1.2, u + 1.7, K1 + F * k + 0.1, K1 + F * k + 2.4, 0, 0.08, 0xeceae2]])]),
    ['E', 0, 12.11, 10.3, 10.5, 0, 1.1, 0xd2cbbd], ['E', 3.9, 6.5, 2.65, 2.95, 0, 0.2, 0xc9c6c4], ['E', 3.7, 6.7, 3, 3.9, 0, 0.12, 0x928b9b], ['E', 0.2, 3.5, 2.85, 3, 0, 0.5, 0x5c4a56],
    ['E', 7.4, 9.4, -0.2, 1.75, 6, 6.35, 0xb9b6ad],
  ],
  rails: [...[0, 1].map((k) => ['E', 0.35, 12.05, K1 + F * k + 0.08, 0.95, 1.1, 'bars', IRON]), ['E', 0.2, 12, 10.5, 0.8, 0.9, 'bars', 0x8d8a82], ['E', 1, 11.5, 0, 0.95, 9, 'bars', 0x35332f]],
  boards: [['E', 0.25, 3.5, 3.05, 3.85, 0.16, 'pobbys', 0.3], ['E', 0.25, 3.5, 0, 2.8, 0.06, 'salon', 0.1], ['E', 7.4, 10.5, 3, 4.05, 0.14, 'digital', 0.2], ['E', 7.42, 9.38, 0.1, 1.7, 6.38, 'nepal'], ['N', 1, 4.4, 0, 3, 0.06, 'grey']],
  pictures: { pobbys: [340, 84, pobbys], salon: [300, 258, salon], digital: [330, 112, digital], nepal: [200, 163, nepal], grey: [140, 124, roller('#8a8b88', '#62645f')] },
  rounds: [3.6, 10.9].map((u) => ['E', u, 8.5, 0.2, -0.3, 1.1, LIME]),
  street: [['clear', 'E', 8.2, 8.8, 3, 'tree'], ['mulberry', 'E', 3.6, 8.5, 0.95], ['mulberry', 'E', 10.9, 8.5, 1]],
};

function kebab(g, w, h) { ground(g, w, h, '#25362f'), says(g, 'AVATAR', w * 0.29, h * 0.27, w * 0.36, 'plain', h * 0.33, '#d0402f', 800), says(g, 'KEBAB HOUSE', w * 0.68, h * 0.27, w * 0.4, 'plain', h * 0.3, '#e9e4d8', 800), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w * 0.55, h * 0.58, w * 0.6, 'plain', h * 0.22, '#d0402f', 800), says(g, 'με ανατολίτικες γεύσεις', w * 0.55, h * 0.81, w * 0.6, 'plain', h * 0.15, '#e9e4d8'), (g.fillStyle = '#b0532e'), g.beginPath(), g.ellipse(w * 0.94, h * 0.32, w * 0.05, h * 0.2, 0, 0, 7), g.fill(); }
function fruit(g, w, h) { ground(g, w, h, '#1c2019'); const r = dice(41); for (let row = 0; row < 4; row++) for (let k = 0; k < 6; k++) { const x = (w * k) / 6, y = h * (0.3 + 0.17 * row); (g.fillStyle = '#6d573a'), g.fillRect(x + 2, y, w / 6 - 4, h * 0.14), (g.fillStyle = ['#c8402f', '#e08a2a', '#d9c23c', '#5f8f3a', '#7a3b52', '#e5dcc2'][(r() * 6) | 0]); for (let n = 0; n < 14; n++) g.beginPath(), g.arc(x + 7 + (w / 6 - 14) * r(), y + 2 + h * 0.09 * r(), 4, 0, 7), g.fill(); } }
const YELLOW = 0xf0e0b2, WHITE = 0xe9e3d2, G1 = 4.7, BROWN = 0x5d4030;
const doors = [2.6, 5.5, 8.5, 11.7];
const kebabs = {
  name: 'acharnon-tychis kebab', at: AT, seed: 6428, levels: 4, gf: G1, fh: 3, back: 0, first: 1, paint: YELLOW, slab: [0.2, WHITE], worn: 0.25, flats: { rail: 'bars', iron: 0x8d8a80, cloth: 0x2f7d5a },
  ring: [[33.9, 15, 2], [30.6, 15, 2], [30.5, 20, 0], [12.8, 19.8, 1], [12.9, 6.2, 1], [34, 6.4, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[13.6, 'blind']], 4: [[0.8, 'blind'], [7, 'flats'], [14, 'flats'], [20.3, 'flats'], [21.1, 'blind']] },
  plain: [['W', 0, null, -0.8, G1, 0, 0xd8cfb8, 0.4], ['N', 0, null, -0.8, G1, 0, 0xcbbf9f, 0.5]],
  panes: [
    ...[0, 1, 2].flatMap((k) => doors.map((u) => ['W', u - 0.5, u + 1.65, G1 + 3 * k, G1 + 3 * k + 2.98, 0.04, WINDOW, 0, 1, k + 1])), ['W', 4.3, 7.8, 13.8, 16.1, -1.44, WINDOW, 0, 2, 4], ['W', 9, 12.6, 13.8, 16.1, -1.44, WINDOW, 0, 2, 4],
    ['W', 7.3, 8.8, 0, 2.7, 0.05, DOOR], ['N', 3, 4.6, 0, 2.7, 0.05, DOOR], ['N', 7, 9, 1.2, 2.8, 0.05, WINDOW, 0, 1, 1], ['N', 12, 14, 1.2, 2.8, 0.05, WINDOW, 0, 1, 1], ['N', 17.5, 20.3, 0.3, 3, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...doors.flatMap((u) => [['W', u - 0.32, u, G1 + 0.1, G1 + 2.4, 0, 0.07, BROWN], ['W', u + 1.15, u + 1.47, G1 + 0.1, G1 + 2.4, 0, 0.07, BROWN]]), ...doors.slice(2).flatMap((u) => [['W', u - 0.32, u, G1 + 3.1, G1 + 5.4, 0, 0.07, BROWN], ['W', u + 1.15, u + 1.47, G1 + 3.1, G1 + 5.4, 0, 0.07, BROWN]]),
    ['W', 0, 13.6, G1 - 0.15, G1 + 0.08, 0, 0.45, WHITE], ['W', 0.6, 7.2, G1 + 2.88, G1 + 3.08, 0, 1.1, WHITE], ['W', 0.3, 13.6, G1 + 5.88, G1 + 6.08, 0, 1.2, WHITE], ['W', 0, 13.6, 13.6, 13.8, 0, 1.2, WHITE],
    ['W', 3.2, 13.6, 13.8, 16.5, -8, -1.5, YELLOW], ['W', 3, 13.6, 16.5, 16.7, -8.1, -0.3, WHITE],
    ['W', 6.6, 10.5, 2.45, 2.6, 3.4, 4.9, 0x7f8587], ['W', 6.6, 6.75, -0.2, 2.45, 3.45, 4.7, 0x9aa09f], ['W', 8.4, 8.48, -0.2, 2.45, 3.5, 3.58, 0x6d7272], ['W', 10.4, 10.48, -0.2, 2.45, 3.5, 3.58, 0x6d7272], ['W', 7.7, 9.6, 0.42, 0.5, 3.7, 4.1, 0x7f8280], ['W', 8.6, 8.68, -0.2, 0.42, 3.85, 3.93, 0x7f8280],
    ['W', 12.2, 13.4, 0, 1.7, 0, 0.09, 0xcf7a35], ['W', 9.7, 10.4, G1 + 3.6, G1 + 4.1, 0, 0.35, 0xd6d6d0],
  ],
  rails: [...doors.map((u) => ['W', u - 0.35, u + 1.5, G1 + 0.08, 0.95, 0.42, 'ornate', IRON]), ['W', 0.65, 7.15, G1 + 3.08, 0.9, 1.05, 'bars', 0x55534d], ['W', 0.35, 13.5, G1 + 6.08, 0.9, 1.15, 'bars', 0xe2dfd4], ['W', 0.1, 13.5, 13.8, 0.9, 1.15, 'bars', 0xe2dfd4], ['W', 0.2, 13.4, 0, 0.95, 8.1, 'bars', 0x35332f]],
  cloths: [['W', 0.05, 3.7, 4.5, 2.2, 1.9, 0x2a9a69], ['W', 3.8, 7.1, 4.5, 1.9, 1.7, 0xe6e0d0], ['W', 0.8, 7, G1 + 5.8, 1.4, 0.5, 0x2f8a62], ['W', 6.8, 13.4, G1 + 5.8, 1.3, 0.3, 0x2f8a62], ['W', 1, 13.2, 13.5, 1.4, 0.5, 0x35906a]],
  boards: [['W', 9.2, 13.4, 3.4, 4.5, 0.4, 'kebab', 0.4], ['W', 0.1, 3.6, 0, 2.5, 0.6, 'fruit', 0.25], ['W', 3.9, 7, 0, 2.9, 0.06, 'spray'], ['W', 9.3, 12, 0, 3, 0.06, 'spray']],
  pictures: { kebab: [440, 115, kebab], fruit: [330, 236, fruit], spray: [260, 243, roller('#cfccc2', '#a5a298', '#f4f2ec')] },
  glows: [['W', 1.9, 1.5, 2.6, 2.4, 2, 1.2], ['W', 11, 1.3, 3, 2.6, 2, 1.1]],
  rounds: [['W', 5.4, 7.4, 0.24, -0.3, 1.1, LIME], ['W', 11.9, 7.5, 0.25, -0.3, 1.1, LIME]],
  street: [['clear', 'W', 2.2, 7.9, 2, 'tree'], ['clear', 'W', 11.9, 7.8, 2, 'tree'], ['clear', 'W', 5.4, 7.4, 1.6, 'stuff'], ['mulberry', 'W', 5.4, 7.4, 1.3], ['mulberry', 'W', 11.9, 7.5, 1.35]],
};

function books(g, w, h) { ground(g, w, h, '#eceff0'), (g.fillStyle = '#2b478f'), g.fillRect(0, h * 0.06, w, h * 0.5), says(g, 'ΛΟΓΙΣΤΙΚΟ - ΦΟΡΟΤΕΧΝΙΚΟ', w / 2, h * 0.2, w * 0.92, 'slab', h * 0.17, '#f1f3f5'), says(g, 'ΓΡΑΦΕΙΟ', w / 2, h * 0.42, w * 0.5, 'slab', h * 0.17, '#f1f3f5'), (g.fillStyle = '#7f8798'), g.fillRect(w * 0.2, h * 0.7, w * 0.6, 3), g.fillRect(w * 0.12, h * 0.84, w * 0.76, 3); }
function grille(g, w, h) { ground(g, w, h, '#8f9493'), (g.fillStyle = '#5d6464'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); (g.fillStyle = '#e4e6e2'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.3 + 0.17 * k), h * (0.45 + 0.05 * (k % 2)), w * 0.1, h * 0.13); mesh(g, w, h); }
function wood(g, w, h) { ground(g, w, h, '#5b3420'); for (let k = 0; k < 4; k++) (g.fillStyle = '#1d1c1a'), g.fillRect((w * k) / 4 + 6, h * 0.08, w / 4 - 12, h * 0.66), (g.fillStyle = 'rgba(190,200,205,.2)'), g.fillRect((w * k) / 4 + 12, h * 0.12, w / 14, h * 0.5), (g.fillStyle = '#7a4a2e'), g.fillRect((w * k) / 4 + 6, h * 0.36, w / 4 - 12, 4); }
const SAND = 0xd3bfa4, BLUE = 0x1d5fa8, TRIM = 0xe4e2dc;
const cafe = {
  name: 'acharnon-tychis cafe', at: AT, seed: 6705, levels: 5, gf: K1, fh: 3.05, back: 0, first: 2, paint: SAND, slab: [0.22, TRIM], flats: { rail: 'bars', iron: 0xe6e4de, cloth: 0x2f6f5c },
  ring: [[-22.8, -4.6, 0], [-21.6, 6.2, 2], [-21.6, 6.9, 2], [-26.6, 6.6, 2], [-26.6, 5.8, 2], [-38.3, 4.9, 2], [-38.3, 5.7, 2], [-52.7, 4.6, 2], [-51.4, -6.9, 2]],
  frames: { A: { wall: 2 }, B: { wall: 4 }, C: { wall: 6 }, D: { wall: 7 }, R: { wall: 8 } },
  storeys: { 2: [[5.01, 'blind']], 4: [[4.7, 'blind'], [11.73, 'flats']], 6: [[4.8, 'flats'], [9.6, 'flats'], [14.44, 'flats']] },
  plain: [['A', 0, null, -0.8, K1, 0, BLUE], ['B', 0, 5.4, -0.8, K1, 0, 0xd6d3cb], ['B', 5.4, null, -0.8, K1, 0, BLUE], ['C', 0, null, -0.8, K1, 0, 0xcabda8], ['D', 0, null, -0.8, K1, 0, SAND], ['R', 0, null, -0.8, K1, 0, SAND]],
  panes: [['B', 8.7, 10.5, 0, 2.7, 0.05, DOOR], ['C', 12.2, 13.9, 0, 2.9, 0.05, DOOR], ['C', 1, 5, 0.3, 3, 0.05, BIG, SMALL, 2], ['C', 6.5, 10.5, 0.3, 3, 0.05, BIG, SMALL, 2], ['A', 0.6, 4.4, K1, K1 + 3.03, 0.04, WINDOW, 0, 2, 1], ['B', 0.8, 4.4, K1, K1 + 3.03, 0.04, WINDOW, 0, 2, 1], ['B', 5.6, 11.2, K1, K1 + 3.03, 0.04, WINDOW, 0, 3, 1],
    ...[1, 2, 3].flatMap((k) => [['A', 1.4, 2.7, K1 + F * k + 1.1, K1 + F * k + 2.2, 0.05, BIG, OFFICE], ['B', 1.2, 3, K1 + F * k + 1.1, K1 + F * k + 2.2, 0.05, BIG, OFFICE]])],
  boxes: [['A', 0, 4.6, K1 - 0.2, K1 + 0.08, 0, 1.1, TRIM], ['B', 0, 11.73, K1 - 0.19, K1 + 0.07, 0, 1.9, TRIM], ['B', 5.1, 5.5, -0.8, K1 - 0.2, 0, 0.12, 0x2f86d6], ['A', 4.7, 5.01, -0.8, K1, 0, 0.1, 0x2f86d6], ['B', 8.5, 10.7, 2.7, 2.95, 0, 0.12, 0xb8692c]],
  rails: [['A', 0.02, 4.55, K1 + 0.08, 0.95, 1.05, 'bars', 0xe9e7e1], ['B', 0.05, 11.7, K1 + 0.07, 0.95, 1.85, 'bars', 0xe9e7e1]],
  cloths: [['A', 0, 4.95, 4.05, 2.2, 0.9, 0x4f8fd6], ['B', 5.6, 11.7, 4.05, 3, 0.9, 0x4f8fd6]],
  hedges: [['B', 5, 6.4, 2.4, 0.9]],
  boards: [['B', 0.4, 5, 3, 4, 0.35, 'books', 0.1], ['B', 0.5, 4.9, 0, 2.95, 0.06, 'grille'], ['B', 6, 8.2, 0, 2.8, 0.06, 'wood', 0.15], ['A', 0.5, 4.5, 0, 2.8, 0.06, 'wood', 0.15], ['B', 8.4, 10.8, 2.98, 3.6, 0.25, 'due', 0.3]],
  pictures: { books: [380, 83, books], grille: [220, 148, grille], wood: [260, 182, wood], due: plate(240, 62, '#c4722f', [['due K. cafe', 0.52, 'brush', 40, '#24324f']]) },
  glows: [['A', 2.5, 1.3, 2.6, 2.6, 1.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_12': { 4066: flower, 6701: kioupi, 6702: pobby, 6428: kebabs, 6705: cafe } };
