// Πατησίων with Αγαθουπόλεως. Measured on Mapillary 967722051093955, 752916243287911, 1293996307898257, 3357442497918418 and 949618976287384 (June 2023), 736799334174644 and 1642021962857869 (July 2022), 1097026014566297, 561039992407697 and 606389464424639 (April 2022), 675467273606930 and 1106028323529690 (February 2022).
// The photos of one drive lie two or three metres south of the map, and their walls come out narrower: the metres here are stretched to the corners of the map.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-109, -2820];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];
const scrawl = (g, r, x, y, a, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 7; k++) g.quadraticCurveTo(x + (a * (k - 0.5)) / 6, y + a * (r() - 0.5), x + (a * k) / 6, y + a * 0.5 * (r() - 0.5)); g.stroke(); };

function jewels(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#20241f'), f.addColorStop(0.5, '#33372a'), f.addColorStop(1, '#7d7348'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(5);
  for (const y of [0.62, 0.8, 0.97]) { (g.fillStyle = '#d9d3bd'), g.fillRect(0, h * y, w, 4); for (let x = 8; x < w - 14; x += 9 + 13 * r()) { const a = 7 + 13 * r(); (g.fillStyle = r() < 0.7 ? '#d8d2c0' : '#a8843a'), g.fillRect(x, h * y - a, 6, a), (g.fillStyle = '#8f7a34'), g.fillRect(x + 1, h * y - a * 0.6, 4, 2); }; }
  (g.fillStyle = '#fff3c4'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.1 + 0.19 * k), h * 0.06, 7, 5);
  (g.strokeStyle = '#1b1c1b'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
}
function hair(g, w, h) {
  ground(g, w, h, '#1d1a19'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.13, w * 0.86, 'plain', h * 0.115, '#d8d2c6'); const r = dice(9); scrawl(g, r, w * 0.36, h * 0.235, w * 0.28, '#b9b2a6', 2);
  (g.fillStyle = '#3a3532'), g.fillRect(w * 0.05, h * 0.32, w * 0.9, h * 0.66), (g.fillStyle = '#6d6358'), g.fillRect(w * 0.1, h * 0.36, w * 0.34, h * 0.3), g.fillRect(w * 0.64, h * 0.36, w * 0.28, h * 0.36), (g.fillStyle = '#15171a'), g.fillRect(w * 0.47, h * 0.34, w * 0.14, h * 0.64);
}
const gate = (g, w, h) => { ground(g, w, h, '#17120f'); (g.fillStyle = '#4b372c'); for (let x = 0; x < w; x += 14) g.fillRect(x, 0, 4, h); for (const y of [0, 0.3, 0.98]) g.fillRect(0, h * y, w, 7); g.fillRect(w * 0.48, 0, 12, h); };
/** An unreadable sign over a small window. */
const corner = (g, w, h) => { ground(g, w, h, '#cfc8bd'), (g.fillStyle = '#f0ece4'), g.fillRect(0, h * 0.05, w, h * 0.17); const r = dice(3); for (let k = 0; k < 9; k++) (g.fillStyle = '#b92d2a'), g.fillRect(w * (0.06 + 0.1 * k), h * 0.09, 5 + 4 * r(), h * 0.09); (g.fillStyle = '#3b4040'), g.fillRect(w * 0.1, h * 0.3, w * 0.8, h * 0.42); (g.fillStyle = '#d9d8cf'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.14 + 0.13 * k), h * (0.42 + 0.2 * r()), 9, 12); };
const fan = (g, w, h) => { ground(g, w, h, '#c6c7c2'), (g.fillStyle = '#3c3f3f'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#a4a6a2'), (g.lineWidth = 2); for (const a of [0.12, 0.22, 0.32]) g.beginPath(), g.arc(w * 0.38, h * 0.5, h * a, 0, 7), g.stroke(); (g.fillStyle = '#8f918d'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.76, h * (0.18 + 0.11 * k), w * 0.18, 3); };
const slats = (g, w, h) => { ground(g, w, h, '#201f1d'); (g.fillStyle = '#383632'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 3); };

function posters(g, w, h) {
  ground(g, w, h, '#b9b1a1'); const r = dice(23);
  for (let k = 0; k < 13; k++) { const x = w * 0.6 * r(), y = h * (0.28 + 0.55 * r()); (g.fillStyle = ['#e6e2d8', '#d8d3c6', '#b8463c', '#8a7fa0', '#e9e6df'][k % 5]), g.fillRect(x, y, w * 0.42, h * 0.1), (g.fillStyle = '#4a4744'); for (let j = 1; j < 4; j++) g.fillRect(x + 4, y + h * 0.025 * j, w * 0.3, 2); }
  scrawl(g, r, w * 0.1, h * 0.88, w * 0.8, '#2a2a30', 3), scrawl(g, r, w * 0.1, h * 0.2, w * 0.7, '#3d6f94', 3);
}
function graffiti(g, w, h) {
  ground(g, w, h, '#8f8272'); const r = dice(41);
  for (let k = 0; k < 11; k++) (g.fillStyle = ['#c9c2b4', '#9b4338', '#d7d2c6', '#5c6f86', '#c7a24a'][k % 5]), g.fillRect(w * r(), h * (0.25 + 0.5 * r()), 22 + 30 * r(), 24 + 16 * r());
  for (let k = 0; k < 16; k++) scrawl(g, r, w * 0.9 * r(), h * (0.2 + 0.7 * r()), 50 + 60 * r(), ['#1e1d20', '#1e1d20', '#c9d2d6', '#8c2f3c', '#35557e'][k % 5], 2 + 5 * r());
}
/** Dark bays behind an arcade, with a sign that cannot be read. */
const dark = (col) => (g, w, h) => { film(3, '#22282a')(g, w, h), (g.fillStyle = 'rgba(12,13,14,.55)'), g.fillRect(0, 0, w, h), (g.fillStyle = col), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.17); const r = dice(7); for (let k = 0; k < 8; k++) (g.fillStyle = 'rgba(25,20,18,.75)'), g.fillRect(w * (0.2 + 0.075 * k), h * 0.14, 5 + 7 * r(), h * 0.085); };
const upright = (g, w, h) => { ground(g, w, h, '#17171a'), g.save(), g.translate(w / 2, h * 0.42), g.rotate(-Math.PI / 2), says(g, 'NOVA', 0, 0, h * 0.5, 'plain', w * 0.72, '#eceae6', 800), g.restore(); };
const nova = (g, w, h) => { ground(g, w, h, '#121317'), (g.fillStyle = '#24282e'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9), says(g, 'NOVA', w * 0.5, h * 0.42, w * 0.7, 'plain', h * 0.13, '#dfe3e6', 800); (g.fillStyle = '#3b6da4'), g.fillRect(w * 0.18, h * 0.6, w * 0.2, h * 0.16), g.fillRect(w * 0.62, h * 0.56, w * 0.16, h * 0.2); (g.fillStyle = '#f2efe4'), g.fillRect(w * 0.25, h * 0.1, 7, 5), g.fillRect(w * 0.7, h * 0.12, 7, 5), (g.fillStyle = '#55595c'), g.fillRect(w * 0.49, h * 0.5, 5, h * 0.5); };

// the café had another name in the photos of 2022; this is the sign of June 2023
function angolo(g, w, h) {
  ground(g, w, h, '#e9e5dd'), says(g, "L' ANGOLO DEL", w * 0.5, h * 0.38, w * 0.84, 'plain', h * 0.4, '#2b2928', 600), says(g, 'caffè', w * 0.5, h * 0.76, w * 0.3, 'plain', h * 0.25, '#2b2928', 500);
  (g.fillStyle = '#2b2928'), g.fillRect(w * 0.14, h * 0.76, w * 0.2, 2), g.fillRect(w * 0.66, h * 0.76, w * 0.2, 2);
}
const stripes = (n) => (g, w, h) => { ground(g, w, h, '#e4e0d8'); (g.fillStyle = '#565352'); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); };
function curtains(g, w, h) {
  ground(g, w, h, '#4a1d17'), (g.fillStyle = '#2b110e'), g.fillRect(w * 0.04, h * 0.06, w * 0.92, h * 0.2); const r = dice(12); scrawl(g, r, w * 0.2, h * 0.16, w * 0.5, '#7a3a2f', 4);
  (g.fillStyle = '#1b1312'), g.fillRect(w * 0.05, h * 0.31, w * 0.9, h * 0.65), (g.strokeStyle = '#b8a89a'), (g.lineWidth = 5);
  for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.16 + 0.17 * k), h * 0.34, w * 0.075, 0, Math.PI), g.stroke();
  (g.fillStyle = '#5b2820'); for (const x of [0.04, 0.34, 0.64, 0.93]) g.fillRect(w * x, h * 0.28, 9, h * 0.7);
}
const notices = (g, w, h) => { film(2, '#3b4344')(g, w, h); for (const x of [0.12, 0.54]) for (const [k, col] of ['#e8e5df', '#b5382f', '#e8e5df'].entries()) (g.fillStyle = col), g.fillRect(w * x, h * (0.34 + 0.05 * k), w * 0.32, h * 0.04); };

/** Blue panes of a curtain wall; the sky in them runs over the whole sheet. */
const glass = (nx, ny) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#87a9c6'), f.addColorStop(0.45, '#4e708f'), f.addColorStop(1, '#2c4257'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(77); for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) (g.fillStyle = `rgba(${r() < 0.5 ? '15,30,50' : '190,215,235'},${0.16 * r()})`), g.fillRect((w * x) / nx, (h * y) / ny, w / nx, h / ny); (g.fillStyle = '#28333f'); for (let x = 0; x <= nx; x++) g.fillRect((w * x) / nx - 1.5, 0, 3, h); for (let y = 0; y <= ny; y++) g.fillRect(0, (h * y) / ny - 1.5, w, 3); };
const lattice = (g, w, h) => { ground(g, w, h, '#6d6a66'); (g.strokeStyle = '#e4e0d7'), (g.lineWidth = 5); for (let k = 0; k < 3; k++) { const x = (w * (k + 0.5)) / 3, a = w / 6; g.beginPath(); for (let j = 0; j < 4; j++) { const t = (j * Math.PI) / 4; g.moveTo(x - 1.3 * a * Math.cos(t), h / 2 - 1.3 * a * Math.sin(t)), g.lineTo(x + 1.3 * a * Math.cos(t), h / 2 + 1.3 * a * Math.sin(t)); } g.stroke(), g.strokeRect(x - a, 3, 2 * a, h - 6); } };
const arch = (g, w, h) => { ground(g, w, h, '#dcd8ce'), (g.fillStyle = '#c4beb1'), g.beginPath(), g.arc(w / 2, w * 0.46, w * 0.44, Math.PI, 0), g.lineTo(w * 0.94, h), g.lineTo(w * 0.06, h), g.fill(), (g.fillStyle = '#3f5a74'), g.beginPath(), g.arc(w / 2, w * 0.46, w * 0.34, Math.PI, 0), g.lineTo(w * 0.84, h), g.lineTo(w * 0.16, h), g.fill(), (g.fillStyle = '#dcd8ce'), g.fillRect(w * 0.36, w * 0.12, 5, h), g.fillRect(w * 0.62, w * 0.12, 5, h); };

const PINK = 0xb59a8b, MARBLE = 0xcfcac0, IRON = 0x33302e, LEAF = 0x3c5a30;
const bollards = (front, from, to, o) => range(Math.floor((to - from) / 2.1) + 1).map((k) => ['bollard', front, from + 2.1 * k, o]);
const pink = {
  name: 'patision-agathoupoleos pink', at: AT, seed: 16244, levels: 5, gf: 4.5, fh: 3.2, back: 0, first: 1, paint: PINK, slab: [0.2, 0xb7a79a], worn: 0.25,
  flats: { rail: 'bars', iron: IRON, cloth: 0x2f7a5c, stripes: false },
  ring: [[-25.3, -1.1, 1], [-8.7, 2.3, 1], [-13.2, 23.6, 0], [-29.7, 20.2, 2], [-28.6, 13.9, 2], [-27.4, 14.2, 2], [-26.3, 8.4, 2], [-27.2, 8.2, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[1, 'blind'], [6, 'flats'], [8.8, 'blind'], [16.4, 'flats'], [16.99, 'blind']], 1: [[0.4, 'blind'], [5.2, 'flats'], [8.1, 'blind'], [14.2, 'flats'], [16.8, 'blind'], [20.3, 'flats'], [21.73, 'blind']] },
  plain: [['E', 0, 8.9, -0.8, 4.5, 0, 0x8f7d70], ['E', 8.9, null, -0.8, 4.5, 0, MARBLE], ['N', 0, 5, -0.8, 4.5, 0, MARBLE], ['N', 5, null, -0.8, 4.5, 0, 0xa3968a]],
  panes: [...range(4).flatMap((k) => [['E', 5.7, 7.8, 4.5 + 3.2 * k, 7.66 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 14.5, 16.5, 4.5 + 3.2 * k, 7.66 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 6.3, 8.4, 4.5 + 3.2 * k, 7.66 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 14.4, 15.5, 0, 2.8, 0.05, SHOP, SMALL], ['N', 6.6, 7.9, 0, 2.6, 0.05, DOOR], ['N', 8.7, 11.6, 0.2, 2.8, 0.05, SHOP, SMALL], ['N', 12.2, 16.3, 0.2, 2.8, 0.05, SHOP, SMALL, 2]],
  boxes: [['E', 9.1, 21.8, 2.95, 3.4, 0, 0.16, 0xc9c4ba], ['N', -0.1, 4.9, 2.95, 3.4, 0, 0.16, 0xc9c4ba], ['E', 0, 21.73, 17.1, 17.32, 0, 0.75, 0xa99a8e], ['N', 0, 16.99, 17.09, 17.31, 0, 0.75, 0xa99a8e], ['N', 5.15, 5.9, 2.95, 3.45, 0, 0.26, 0x9a9c99], ['N', 5.15, 5.9, 2.2, 2.7, 0, 0.26, 0x9a9c99]],
  rails: [['E', 0, 21.7, 17.32, 0.9, 0.6, 'bars', IRON], ['N', 0, 16.9, 17.32, 0.9, 0.6, 'bars', IRON]],
  rounds: [[13.5, 0.6, 1.1], [15.2, 0.8, 1.7], [16.5, 0.7, 1.3], [18.2, 0.9, 1.8], [19.9, 0.7, 2.3], [20.8, 0.6, 1.5]].map(([u, a, h]) => ['E', u, -1, a, 17.3, 17.3 + h, LEAF]),
  cloths: [['E', 16.9, 20.2, 10.5, 1.4, 1.5, 0x3a8a6c], ['E', 8.3, 14, 16.9, 1.3, 0.8, 0x2f7a68], ['N', 8.6, 11.8, 3.6, 1.2, 0.6, 0x8c3a30], ['N', 12, 16.5, 3.6, 1.2, 0.5, 0xd5d0c6]],
  boards: [['E', 9.1, 21.7, 3.42, 4.45, 0.06, 'slats'], ['N', 0.02, 4.9, 3.42, 4.45, 0.06, 'slats'], ['E', 13.1, 17.1, 3, 3.36, 0.2, 'name', 0.1], ['N', 0.9, 4.6, 3, 3.36, 0.2, 'name', 0.1],
    ['E', 9.5, 11.4, 0.3, 2.9, 0.05, 'jewels', 0.25], ['E', 11.9, 13.9, 0.3, 2.9, 0.05, 'jewels', 0.25], ['E', 15.9, 19.3, 0.3, 2.9, 0.05, 'jewels', 0.25], ['E', 19.8, 21.4, 0.3, 2.9, 0.05, 'jewels', 0.25], ['N', 0.9, 4.4, 0.3, 2.9, 0.05, 'jewels', 0.25],
    ['N', 5.16, 5.89, 2.96, 3.44, 0.29, 'fan'], ['N', 5.16, 5.89, 2.21, 2.69, 0.29, 'fan'], ['E', 1.5, 5.1, 0, 3.9, 0.05, 'hair', 0.08], ['E', 5.5, 8.2, 0, 3.1, 0.05, 'gate'], ['E', 0.05, 1.3, 0, 3.6, 0.05, 'corner', 0.08]],
  pictures: { slats: [256, 64, slats], name: plate(440, 40, '#c9c4ba', [['PETROS TASOULIS', 0.54, 'plain', 31, '#26241f']]), jewels: [240, 260, jewels], hair: [340, 368, hair], gate: [180, 200, gate], corner: [130, 330, corner], fan: [96, 64, fan] },
  glows: [['E', 17.5, 1.3, 3.6, 2.8, 2, 1.3], ['N', 2.6, 1.3, 3, 2.4, 2, 1.2]],
  street: [['clear', 'E', 5.1, 1.2, 1.5, 'tree'], ['mulberry', 'E', 12.3, 2.1, 1], ['mulberry', 'E', 16.8, 2.1, 0.75], ...bollards('E', 7.5, 11.8, 2.1), ...bollards('E', 18, 20.5, 2.1)],
};

const WHITE = 0xdcdddd, BONE = 0xb8b0a0, TILE = 0xd5d4cf, SIX = range(6).map((k) => 4.9 + 3.1 * k);
const white = {
  name: 'patision-agathoupoleos white', at: AT, seed: 19411, levels: 7, gf: 4.9, fh: 3.1, back: 0, first: 1, paint: WHITE, slab: [0.24, 0xd6d5d1],
  flats: { rail: 'bars', iron: 0x4a4a48, cloth: 0x2f6b56, stripes: false },
  ring: [[1.9, 34.2, 1], [7.4, 8.7, 1], [12.7, 9.7, 1], [13.1, 7.1, 1], [28.7, 10, 0], [25.8, 25, 2], [20.5, 24.1, 2], [19.2, 29.2, 2], [20.1, 29.3, 2], [19.3, 37, 2], [18.6, 36.7, 0]],
  frames: { W: { wall: 0 }, R: { wall: 1 }, S: { wall: 2 }, N: { wall: 3 }, A: { wall: 0, from: [0, -3.2], to: [26.08, -3.2] }, end: { wall: 0, from: [26.08, -3.2], to: [26.08, 0] } },
  storeys: { 0: [[4.4, 'blind'], [25.8, 'flats', { deep: 1.4 }], [26.08, 'blind']], 1: [[5.4, 'blind']], 2: [[2.67, 'blind']], 3: [[0.3, 'blind'], [14.8, 'flats', { deep: 1.4 }], [15.88, 'blind']] },
  plain: [['A', 0, 4.2, -0.8, 4.9, 0, TILE], ['A', 4.2, null, -0.8, 4.9, 0, 0x4b4742], ['end', 0, null, -0.8, 4.9, 0, 0x8b8478], ['R', 0, 2.2, -0.8, 4.9, 0, TILE], ['S', 0, null, -0.8, 4.9, 0, TILE], ['N', 0, null, -0.8, 4.9, 0, 0xb9b6ae]],
  panes: [...SIX.flatMap((y, k) => [['W', 1.1, 3.5, y, y + 3.06, 0.04, WINDOW, 0, 1, k + 1], ['R', 0.7, 2.9, y, y + 3.06, 0.04, WINDOW, 0, 1, k + 1]]),
    ['A', 0.7, 3, 0.1, 3.6, 0.05, SHOP, CLOTHES], ['R', 0.3, 1.8, 0.1, 3.6, 0.05, SHOP, CLOTHES], ['S', 0.5, 2.2, 0.1, 3.6, 0.05, SHOP, CLOTHES], ['N', 11.4, 15.2, 0.1, 3.6, 0.05, SHOP, CLOTHES, 2], ['N', 8.6, 10.2, 0, 2.6, 0.05, DOOR], ['N', 1, 7.6, 0.2, 3.2, 0.05, BIG, SMALL, 3]],
  boxes: [
    ...[[0, 1], [12, 12.8], [15.7, 16.7], [19.1, 20.1], [23.6, 24.6]].map(([a, z]) => ['W', a, z, -0.8, 4.9, -0.8, 0, BONE]), ['W', 0, 26.08, 4.45, 4.9, -0.3, 0, WHITE],
    ['W', 4.5, 5.3, -0.8, 4.4, -1.4, 0.05, 0x17171a], ['W', 8.5, 9.3, -0.8, 4.4, -1.4, 0.05, 0x17171a], ['W', 5.3, 8.5, 3.6, 4.4, -1.4, 0.05, 0x17171a],
    ['S', -0.1, 2.67, 3.8, 4.6, 0, 0.35, 0x1d1d1f], ['R', 0, 2.2, 3.8, 4.6, 0, 0.35, 0x1d1d1f], ['N', 10.8, 15.98, 3.8, 4.6, 0, 0.35, 0x1d1d1f],
    ...SIX.flatMap((y) => [...[7.4, 12.6, 18.2].map((u) => ['W', u, u + 2.9, y + 0.05, y + 0.95, 1.43, 1.55, 0xd9d8d4]), ['N', 2.6, 5.4, y + 0.05, y + 0.95, 1.43, 1.55, 0xd9d8d4], ['N', 9, 12, y + 0.05, y + 0.95, 1.43, 1.55, 0xd9d8d4], ['W', 0, 4.4, y - 0.06, y + 0.06, 0, 0.05, 0xdcdbd7], ['R', 0, 5.4, y - 0.06, y + 0.06, 0, 0.05, 0xdcdbd7]]),
    // the pergola over the top balconies
    ...range(12).map((k) => ['W', 4.8 + 1.8 * k, 4.95 + 1.8 * k, 23.3, 23.5, 0, 1.6, 0xdcdbd7]), ['W', 4.5, 25.8, 23.28, 23.52, 1.6, 1.75, 0xdcdbd7],
  ],
  floors: [['W', [[0, 0], [26.08, 0], [26.08, -3.25], [0, -3.25]], 4.88, false, 0xa7a196]],
  cloths: [['W', 4.8, 12.4, 17.1, 1.5, 0.6, 0x2f6f58], ['W', 12.6, 20, 17.1, 1.5, 0.7, 0x376f5c], ['W', 7, 17, 23.1, 1.4, 0.6, 0x2b6b55]],
  boards: [['W', 5.35, 8.45, 3.68, 4.32, 0.08, 'novas', 0.6], ['W', 4.53, 5.27, 0.9, 4.3, 0.08, 'upright', 0.4], ['W', 8.53, 9.27, 0.9, 4.3, 0.08, 'upright', 0.4], ['A', 3.4, 9.6, 0, 3.7, 0.06, 'nova', 0.2],
    ['A', 9.9, 13.7, 0, 3.9, 0.06, 'orange', 0.06], ['A', 14.2, 18.2, 0, 3.9, 0.06, 'red', 0.06], ['A', 18.6, 21.8, 0, 3.9, 0.06, 'grey', 0.06], ['A', 22.2, 25.8, 0, 3.9, 0.06, 'red', 0.06],
    ...[[0, 1], [12, 12.8], [15.7, 16.7], [19.1, 20.1], [23.6, 24.6]].map(([a, z]) => ['W', a + 0.02, z - 0.02, 0, 3.2, 0.03, 'posters'])],
  pictures: { novas: plate(320, 66, '#17171a', [['NOVA', 0.54, 'plain', 58, '#f0eeea']]), upright: [74, 340, upright], nova: [420, 250, nova], orange: [260, 266, dark('#b8752a')], red: [260, 254, dark('#7e2b27')], grey: [200, 244, dark('#77746c')], posters: [110, 352, posters] },
  glows: [['A', 7, 1.3, 3.4, 2.8, 2, 1.2]],
  street: [['mulberry', 'W', 20.6, 2.2, 0.9], ['mulberry', 'N', 9.4, 1.7, 0.8], ['bollard', 'W', 1.2, 2.2], ...bollards('W', 5.6, 24, 2.2)],
};

const TAN = 0x9f988e, CREAM = 0xe4dfd5;
const rows = range(6).map((k) => 4.6 + 3.1 * k);
const cafe = {
  name: 'patision-agathoupoleos cafe', at: AT, seed: 19392, levels: 7, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: TAN, slab: [0.22, 0xa39486], worn: 0.35,
  flats: { rail: 'bars', iron: 0xb3aea4, cloth: 0x2f6b56, stripes: false },
  ring: [[30.3, 2.3, 1], [14.8, -0.5, 1], [15.3, -5.2, 1], [10, -6, 1], [12.4, -18.3, 0], [19.3, -17.3, 2], [19, -16.2, 2], [21.8, -15.6, 2], [22, -16.9, 2], [26.9, -15, 2], [26.1, -11, 2], [28.7, -10.5, 2], [29.2, -12.4, 2], [33.2, -11.8, 0], [32, -5.7, 2], [31.7, -4.7, 0]],
  frames: { S: { wall: 0 }, Q: { wall: 1 }, P: { wall: 2 }, W: { wall: 3 }, A: { wall: 3, from: [0, -3.1], to: [12.49, -3.1] }, end: { wall: 3, from: [0, 0], to: [0, -3.1] } },
  storeys: { 0: [[0.2, 'blind'], [4.3, 'flats'], [7.4, 'blind'], [15.6, 'flats'], [15.78, 'blind']], 1: [[4.74, 'blind']], 2: [[5.42, 'blind', { tint: 0xc4b6a6 }]], 3: [[0.2, 'blind'], [9.8, 'flats'], [12.49, 'blind']] },
  plain: [['S', 0, 7, -0.8, 4.6, 0, CREAM], ['S', 7, null, -0.8, 4.6, 0, 0x8d857a], ['Q', 0, null, -0.8, 4.6, 0, CREAM], ['P', 3.1, null, -0.8, 4.6, 0, CREAM], ['A', 0, null, -0.8, 4.6, 0, 0x5d5148], ['end', 0, null, -0.8, 4.6, 0, 0x8a7f73]],
  panes: [...rows.flatMap((y, k) => [['S', 4.9, 7.1, y, y + 3.06, 0.04, WINDOW, 0, 1, k + 1], ['Q', 1.9, 4, y, y + 3.06, 0.04, WINDOW, 0, 1, k + 1], ['P', 1.7, 3.6, y, y + 3.06, 0.04, WINDOW, 0, 1, k + 1]]),
    ['S', 0.2, 3.4, 0.1, 2.8, 0.05, SHOP, CAFE, 2], ['S', 4.4, 6.4, 0.1, 2.8, 0.05, SHOP, CAFE], ['Q', 0.8, 4.2, 0, 2.8, 0.05, SHOP, CAFE, 2], ['P', 4.2, 5.2, 0.1, 2.8, 0.05, SHOP, CAFE], ['A', 0.6, 3.8, 0.1, 3, 0.05, BIG, SMALL], ['A', 4.9, 7.3, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.6], [4, 4.6], [7.9, 8.5], [11.8, 12.49]].map(([a, z]) => ['W', a, z, -0.8, 4.6, -0.6, 0, 0xcfc8bb]), ['W', 0, 12.49, 4.2, 4.6, -0.3, 0, 0x9d8d7f],
    ['S', 7.1, 8.3, -0.8, 3.4, 0, 0.12, 0xb9b3a8], ['S', 8.5, 10.7, -0.1, 3, 0, 0.03, 0x2c2523], ['S', 9.1, 10.1, 0, 2.4, 0.03, 0.09, 0x8f3a25], ['S', 7, 15.78, 3.5, 3.75, 0, 0.12, 0x5f564d],
  ],
  floors: [['W', [[0, 0], [12.49, 0], [12.49, -3.15], [0, -3.15]], 4.58, false, 0x9d9184]],
  cloths: [['S', 0.1, 6.9, 3.65, 1.5, 1.1, 0xd9d5cd], ['Q', 0.3, 4.6, 3.65, 1.4, 1.1, 0xd9d5cd], ['S', 11.9, 15.4, 3.5, 1.1, 0.5, 0xb9b4a9], ['W', 0.4, 5, 10.6, 1.4, 0.8, 0x2f6f58], ['W', 0.4, 9.6, 19.9, 1.4, 0.7, 0x2d6a55], ['S', 7.6, 15.4, 19.9, 1.4, 0.7, 0x33705c]],
  boards: [['S', 1.7, 4.7, 3.68, 4.55, 0.05, 'angolo', 0.15], ['Q', 1.3, 4.3, 3.68, 4.55, 0.05, 'angolo', 0.15], ['S', 0.1, 6.9, 2.6, 3.62, 0, 'wide', 0, 'cloth'], ['Q', 0.3, 4.6, 2.6, 3.62, 0, 'short', 0, 'cloth'],
    ['A', 8, 12.4, 0, 3.7, 0.06, 'curtains', 0.1], ['S', 11.9, 14.6, 0, 2.9, 0.05, 'notices'], ['W', 11.82, 12.47, 0.1, 2.6, 0.03, 'tag'], ['W', 7.92, 8.48, 0.1, 2.6, 0.03, 'tag']],
  pictures: { angolo: [330, 96, angolo], wide: [544, 40, stripes(17)], short: [344, 40, stripes(11)], curtains: [396, 333, curtains], notices: [240, 258, notices], tag: [70, 260, (g, w, h) => { ground(g, w, h, '#cfc8bb'); const r = dice(31); for (let k = 0; k < 4; k++) scrawl(g, r, w * 0.12, h * (0.4 + 0.14 * k), w * 0.75, '#1f1d2c', 4); }] },
  glows: [['S', 2.6, 1.2, 3.4, 2.6, 2, 1.3], ['Q', 2.4, 1.2, 3, 2.4, 2, 1.3]],
  street: [['mulberry', 'W', 3.8, 2.2, 1.1], ['mulberry', 'W', 11, 2.2, 1.2], ['mulberry', 'W', 15.2, 2, 0.9], ['orange', 'S', 10.8, 1.8, 1.1], ...[1, 2.7, 5.2, 12.6].map((u) => ['bollard', 'W', u, 2.1]), ['planter', 'P', 4.6, 1], ['planter', 'S', 3.9, 0.7]],
};

const SAND = 0xd6cbb6, PALE = 0xd8d4ca, BRICK = 0x7c4337, BLUE = 0x4a6883;
const PIERS = [0, 6.8, 13.6, 20.4, 27.2], BAYS = PIERS.slice(0, 4).map((p) => p + 3.85);
const punched = (front, middles) => middles.flatMap((m) => [10.8, 14.1, 17.4].flatMap((y) => [[front, m - 1.4, m - 0.45, y, y + 1.15, 0.05, BIG, OFFICE], [front, m + 0.45, m + 1.4, y, y + 1.15, 0.05, BIG, OFFICE]]));
const balcony = (front, m, y) => [front, m - 1.15, m + 1.15, y, y + 1.05, 0.03, 0.7, PALE];
const office = {
  name: 'patision-agathoupoleos office', at: AT, seed: 10470, levels: 6, gf: 4.7, fh: 3.5, back: 0, first: 9, paint: SAND, slab: [0.2, PALE],
  ring: [[-28.4, -40.2, 2], [-29.4, -41.9, 2], [-30.6, -45.5, 2], [-28.9, -53.5, 2], [0.6, -48.2, 1], [-6.8, -11.2, 1], [-10.8, -12.1, 1], [-11.3, -10, 1], [-20.3, -11.1, 1], [-29.7, -14, 2], [-29.2, -16.1, 1], [-33.5, -17, 0]],
  frames: { E: { wall: 4 }, C: { wall: 5 }, K: { wall: 6 }, S: { wall: 7 }, T: { wall: 8 }, V: { wall: 10 }, A: { wall: 4, from: [0, -4.07], to: [37.71, -4.07] }, end: { wall: 4, from: [37.71, -4.07], to: [37.71, 0] } },
  storeys: { 4: [[37.71, 'blind']], 5: [[4.07, 'blind']], 6: [[2.15, 'blind']], 7: [[9.08, 'blind']], 8: [[9.83, 'blind']], 10: [[4.42, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.7, 0, 0x8f7f6a], ['end', 0, null, -0.8, 4.7, 0, 0xa39c8f], ['K', 0, null, -0.8, 4.7, 0, 0xb5a78f], ['V', 0, null, -0.8, 4.7, 0, SAND],
    ...['S', 'T'].flatMap((f) => [[f, 0, null, -0.8, 4.7, 0, BRICK], [f, 0, null, 4.7, 8.8, 0.02, BRICK]]), ...PIERS.slice(0, 4).map((p) => ['E', p + 0.9, p + 6.8, 4.7, 8.9, 0.02, BRICK])],
  panes: [...punched('E', BAYS), ...punched('S', [2.4, 6.6]), ...punched('T', [2.6, 7.2]), ...BAYS.map((m) => ['E', m - 1, m + 1, 5.9, 7.9, 0.05, BIG, OFFICE]),
    ...['S', 'T'].flatMap((f) => [1.7, 4.6, 7.5].flatMap((m) => [[f, m - 0.8, m + 0.8, 5.7, 7.9, 0.05, BIG, OFFICE], [f, m - 0.8, m + 0.8, 2.5, 4.1, 0.05, BIG, SMALL]])), ['A', 14.6, 19.6, 0.1, 3, 0.05, BIG, SMALL, 2], ['A', 21.8, 24.4, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...PIERS.flatMap((p) => [['E', p, p + 0.9, -0.8, 4.7, -0.9, 0.3, 0xb9b6ae], ['E', p, p + 0.9, 4.7, 21.3, 0, 0.3, PALE]]), ['E', 33, 33.9, -0.8, 4.7, -0.9, 0.3, 0xb9b6ae], ['E', 36.9, 37.7, -0.8, 4.7, -0.9, 0.3, 0xb9b6ae], ['E', 33, 33.9, 4.7, 19, 0, 0.3, PALE],
    ['E', 0, 37.71, 4.2, 4.85, -0.9, 0.26, PALE], ['C', 0, 4.07, 4.25, 4.8, -0.4, 0.1, PALE],
    ...PIERS.slice(0, 4).flatMap((p) => [['E', p + 0.9, p + 6.8, 8.8, 9.1, 0, 0.65, PALE], ['E', p + 0.9, p + 6.8, 20.3, 21.28, 0, 0.26, PALE], balcony('E', p + 3.85, 4.9)]),
    // the two bays in the middle stand higher than the rest, with a cornice; the glass house rises behind them
    ['E', 6.8, 21.3, 21.3, 24.4, -3, 0.3, PALE], ['E', 6.4, 21.7, 24.4, 25.1, -3, 1, PALE], ['E', 1.5, 34, 22.1, 25.2, -14, -4.1, BLUE], ['E', 5, 26, 25.2, 27.1, -13, -4.6, BLUE],
    ['S', 0, 9.08, 8.7, 9, 0, 0.6, PALE], ['T', 0, 9.83, 8.71, 8.99, 0, 0.6, PALE], ['S', 0, 9.08, 21.6, 22.4, 0, 0.5, PALE], ['T', 0, 9.83, 21.61, 22.39, 0, 0.5, PALE], ...['S', 'T'].flatMap((f) => [1.7, 4.6, 7.5].map((m) => balcony(f, m, 4.8))),
  ],
  floors: [['E', [[0, 0], [37.71, 0], [37.71, -4.1], [0, -4.1]], 4.66, false, 0xa69f91]],
  rails: [['E', 2, 37.2, -0.1, 0.95, 2.4, 'bars', 0x23282a], ['C', 0.2, 3.4, -0.1, 0.95, 3.4, 'bars', 0x23282a]],
  boards: [
    ['C', 0, 4.07, 4.85, 22.2, 0.05, 'glass'], ['K', 0, 2.15, 4.75, 22.2, 0.05, 'glass'], ['E', 28.1, 33, 4.9, 22.2, 0.05, 'glass'], ['E', 33.9, 37.7, 4.9, 22.2, 0.05, 'glass'],
    ['E', 1.5, 12.3, 22.2, 25.2, -4.05, 'sheet'], ['E', 12.3, 23.1, 22.2, 25.2, -4.05, 'sheet'], ['E', 23.1, 33.9, 22.2, 25.2, -4.05, 'sheet'], ['E', 5, 15.5, 25.2, 27.1, -4.55, 'sheet'], ['E', 15.5, 26, 25.2, 27.1, -4.55, 'sheet'],
    ...PIERS.slice(0, 4).flatMap((p) => [['E', p + 0.95, p + 1.65, 9.1, 20.3, 0.05, 'strip'], ['E', p + 6.05, p + 6.75, 9.1, 20.3, 0.05, 'strip'], ['E', p + 2.72, p + 4.98, 4.92, 5.93, 0.73, 'lattice']]),
    ...[10.65, 17.45].flatMap((m) => [['E', m - 1.7, m + 1.7, 21.3, 24.3, 0.33, 'arch'], ['E', m - 1.13, m + 1.13, 21.3, 22.2, 0.6, 'lattice']]),
    ...['S', 'T'].flatMap((f) => [1.7, 4.6, 7.5].map((m) => [f, m - 1.13, m + 1.13, 4.82, 5.83, 0.73, 'lattice'])),
    ['S', 0, 9.08, -0.1, 2.4, 0.05, 'graffiti'], ['T', 0, 9.83, -0.1, 2.4, 0.05, 'graffiti'], ['K', 0, 2.15, 0, 3, 0.05, 'posters'], ['A', 0.4, 7, 0, 3, 0.05, 'graffiti'], ['A', 7.4, 14, 0, 3, 0.05, 'graffiti'], ['A', 25, 32, 0, 3, 0.05, 'graffiti'],
    ...[...PIERS, 33].map((p) => ['E', p + 0.03, p + 0.87, 0, 2.7, 0.33, 'posters']),
  ],
  pictures: { glass: [240, 500, glass(3, 10)], sheet: [360, 190, glass(8, 4)], strip: [40, 320, glass(1, 8)], lattice: [180, 80, lattice], arch: [200, 200, arch], graffiti: [480, 180, graffiti], posters: [110, 352, posters] },
  street: [['clear', 'E', 18.2, 1.7, 1.5, 'tree'], ['orange', 'C', 3.9, 2, 1.35], ['orange', 'C', 1.2, 2.2, 1.2], ['orange', 'E', 14, 1.5, 1], ['bush', 'E', 19.5, 1.4, 0.8], ['orange', 'E', 30, 1.6, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_15': { 16244: pink, 19411: white, 19392: cafe, 10470: office } };
