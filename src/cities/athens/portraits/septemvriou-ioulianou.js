// 3ης Σεπτεμβρίου with Ιουλιανού. Measured on Mapillary 1235118630699994, 733159465145869, 661443809337151, 816378249993631 and 2012101805802632 (July 2023), 1286406465637726, 175545095237423,
// 1625463921271028, 817494053342838 and 1820921938308581 (June 2023), and on 506884011437224, 1128238971100749, 376448764658134, 105403395552416 and 1615225572207224 (April 2022) for what trees and cars hid later.
// The map's outlines follow the balconies, so the walls stand a metre or so inside them. It also has the lot of the motor museum as a house of its own that swallows the drum: here that one keeps only its back part.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-436, -1778];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, step * 0.4); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = h * 0.09), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 7; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 6, y + h * (r() * 1.6 - 0.3), x + (w * k) / 6, y + h * r()); g.stroke(); };

// ---- the museum and the Capitol
const STEEL = '#898e96', DRUM = 0x8e939b, TILE = 0x77746f, PEACH = 0xb58a6c;
const DU = -5.04, DO = -10.12, DR = 8.1;
const around = (a) => [DU + 8.24 * Math.sin((a * Math.PI) / 180), DO + 8.24 * Math.cos((a * Math.PI) / 180)];
const pieces = [0, 1, 2, 3], STEP = 15.75, starts = { m: -35, n: -115 };
const chords = Object.fromEntries(Object.entries(starts).flatMap(([l, a]) => pieces.map((k) => [l + k, { wall: 18, from: around(a + STEP * k), to: around(a + STEP * (k + 1)) }])));
const name = (k) => (g, w, h) => { ground(g, w, h, STEEL); says(g, 'Hellenic Motor Museum', w * (2 - k) + 4, h * 0.54, w * 3.9, 'plain', h * 0.74, '#4b4f55', 800), says(g, 'Hellenic Motor Museum', w * (2 - k), h * 0.5, w * 3.9, 'plain', h * 0.74, '#f4f4f2', 800); };
function sitel(g, w, h) {
  slats('#201f20', '#5a5653', 6)(g, w, h);
  (g.strokeStyle = '#c0464a'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w * 0.16, h * 0.34, h * 0.12, 0.5, 5.6), g.stroke(), (g.fillStyle = '#c0464a'), g.fillRect(w * 0.16, h * 0.31, h * 0.13, h * 0.06);
  says(g, 'sitel', w * 0.37, h * 0.34, w * 0.32, 'plain', h * 0.34, '#eceae6', 800), says(g, 'group', w * 0.43, h * 0.6, w * 0.2, 'plain', h * 0.14, '#d8d6d2', 500);
}
function capitol(g, w, h) { slats('#4c4844', '#a8a49d', 8)(g, w, h), says(g, 'CAPITOL', w * 0.33, h * 0.53, w * 0.42, 'plain', h * 0.8, '#5c1f22', 800); }
function waves(g, w, h) {
  ground(g, w, h, '#9b9ea6'), (g.fillStyle = '#7d7f91'); for (let k = 0; k < 4; k++) { const x = w * (0.3 + 0.16 * k); g.beginPath(), g.moveTo(x + w * 0.09, 0), g.bezierCurveTo(x - w * 0.03, h * 0.3, x + w * 0.07, h * 0.7, x - w * 0.08, h), g.lineTo(x, h), g.bezierCurveTo(x + w * 0.16, h * 0.7, x + w * 0.06, h * 0.3, x + w * 0.18, 0), g.fill(); }
  (g.fillStyle = '#3a3c42'), g.fillRect(0, h * 0.5, w, h * 0.05);
}
const disc = (g, x, y, r) => { (g.fillStyle = '#ee7a22'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#2d3034'), (g.lineWidth = r * 0.28), g.beginPath(), g.arc(x + r * 0.1, y, r * 0.42, 0.6, 5), g.stroke(); };
function market(g, w, h) { ground(g, w, h, '#2d3034'), disc(g, w * 0.095, h * 0.5, h * 0.27), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.57, h * 0.52, w * 0.77, 'plain', h * 0.42, '#e9e7e3', 700); }
function lifts(g, w, h) {
  ground(g, w, h, '#827a71'), (g.fillStyle = '#9a9186'), g.fillRect(w * 0.01, h * 0.1, w * 0.26, h * 0.9), (g.fillStyle = '#5b544d'), g.fillRect(w * 0.137, h * 0.1, 3, h * 0.9), (g.fillStyle = '#d9d2c8'), g.fillRect(w * 0.01, 0, w * 0.27, h * 0.1), (g.fillStyle = '#c93f2c'), g.fillRect(w * 0.23, 0, w * 0.05, h * 0.1), disc(g, w * 0.14, h * 0.42, h * 0.05);
  (g.fillStyle = '#b9d3d4'), g.fillRect(w * 0.42, h * 0.08, w * 0.22, h * 0.86), (g.fillStyle = '#23292c'), g.fillRect(w * 0.45, h * 0.6, w * 0.17, h * 0.12), g.fillRect(w * 0.49, h * 0.5, w * 0.08, h * 0.12); for (const x of [0.47, 0.59]) g.beginPath(), g.arc(w * x, h * 0.74, h * 0.055, 0, 7), g.fill();
  (g.fillStyle = '#4d6f78'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.46, h * (0.16 + 0.06 * k), w * (0.13 - 0.02 * (k % 2)), h * 0.025);
  for (const x of [0.76, 0.92]) (g.fillStyle = '#3c4348'), g.beginPath(), g.arc(w * x, h * 0.36, h * 0.13, 0, 7), g.fill(), (g.strokeStyle = '#c8cccb'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x, h * 0.36, h * 0.09, 0, 7), g.stroke();
}
function parking(g, w, h) {
  ground(g, w, h, '#4b4845'), (g.fillStyle = '#85807a'), g.fillRect(w * 0.05, h * 0.22, w * 0.9, h * 0.32), (g.fillStyle = '#9b948a'), g.fillRect(w * 0.05, h * 0.61, w * 0.9, h * 0.39), (g.fillStyle = '#5b544d'), g.fillRect(w * 0.49, h * 0.61, 3, h * 0.39);
  (g.fillStyle = '#c2412d'), g.fillRect(w * 0.03, h * 0.54, w * 0.94, h * 0.07), says(g, 'ACROPOLE PARKING', w / 2, h * 0.577, w * 0.88, 'plain', h * 0.045, '#f1e7df'), (g.fillStyle = '#1f3f7e'), g.fillRect(w * 0.41, h * 0.67, w * 0.18, h * 0.1), says(g, 'P', w / 2, h * 0.722, w * 0.14, 'plain', h * 0.085, '#f4f4f4', 800);
}
const screen = (g, w, h) => { slats('#4d4a7c', '#cfcbf2', 9)(g, w, h); for (const y of [0.18, 0.5, 0.82]) (g.fillStyle = '#2c2a58'), g.fillRect(w * 0.2, h * y, w * 0.6, h * 0.035); };
const posters = (g, w, h) => { ground(g, w, h, '#77746f'); for (const [x, a, b] of [[0.02, '#b7622f', '#5b7f95'], [0.53, '#2f5d74', '#7fa0a8']]) (g.fillStyle = '#c9c6bf'), g.fillRect(w * x, 0, w * 0.45, h), (g.fillStyle = a), g.fillRect(w * (x + 0.03), h * 0.05, w * 0.39, h * 0.9), (g.fillStyle = b), g.fillRect(w * (x + 0.08), h * 0.3, w * 0.28, h * 0.35); };
function green(g, w, h) { ground(g, w, h, '#2f9a3f'), (g.fillStyle = '#24803a'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 2); (g.fillStyle = '#e8ece6'), g.beginPath(), g.arc(w * 0.4, h * 0.68, w * 0.16, 0, 7), g.fill(), says(g, 'sitel', w * 0.42, h * 0.68, w * 0.24, 'plain', h * 0.055, '#33363a', 800); }
function banner(g, w, h) { ground(g, w, h, '#8a9298'), disc(g, w / 2, h * 0.05, w * 0.3), g.save(), g.translate(w / 2, h * 0.36), g.rotate(-Math.PI / 2), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', 0, 0, h * 0.5, 'plain', w * 0.68, '#3a4148'), g.restore(); }

const blind = (n) => [[n, 'blind']];
const museum = {
  name: 'septemvriou-ioulianou museum', at: AT, seed: 20218, levels: 5, gf: 5.2, fh: 3.2, back: 0, first: 9, sun: false, paint: 0x9b9ea6, slab: [0.1, 0x8a8d94],
  ring: [[4.6, 21.5, 2], [10.8, 22.7, 2], [9.2, 18.5, 2], [10.04, 15.35, 2], [12.35, 13.04, 2], [15.5, 12.2, 2], [18.65, 13.04, 2], [20.96, 15.35, 2], [21.8, 18.5, 2], [22.6, 18.5, 2], [23.7, 11.9, 1], [62.9, 19.4, 0], [58, 44.3, 0], [56.6, 50.6, 0], [43.2, 47.9, 0], [42.4, 51.9, 0], [23.4, 48, 0], [24.2, 44.1, 0], [1.1, 39.4, 1]],
  frames: { N: { wall: 10 }, W: { wall: 18 }, F: { wall: 0 }, G: { wall: 9 }, ...chords },
  storeys: { ...Object.fromEntries([6.32, 4.49, 3.26, 3.27, 3.26, 3.26, 3.27, 3.26, 0.8, 6.69].map((n, k) => [k, blind(n)])), 10: blind(39.91), 18: [[15.6, 'blind'], [18.24, 'blind', { tint: PEACH }]] },
  plain: [['W', 0, 15.6, -0.8, 5.2, 0, TILE], ['W', 15.6, null, -0.8, 5.2, 0, 0x4a4541], ['N', 0, null, -0.8, 5.2, 0, TILE], ['F', 0, null, -0.8, 5.2, 0, 0x5d5b58], ['G', 0, null, -0.8, 5.2, 0, 0x5d5b58]],
  rounds: [
    ['W', DU, DO, 7.3, 3.1, 17.7, 0x25272a, -150, 38], ['W', DU, DO, 6.5, 0, 3.15, 0x0f1011, -150, 36], ...[-130, -85, -40, 5].map((a) => ['W', DU + 7.4 * Math.sin((a * Math.PI) / 180), DO + 7.4 * Math.cos((a * Math.PI) / 180), 0.22, -0.3, 3, 0x6d6a66]),
    ...[[2.95, 6.35], [6.8, 10], [10.4, 13.6], [14, 17.2], [17.6, 21]].map(([a, z]) => ['W', DU, DO, DR, a, z, DRUM, -150, 38]),
  ],
  panes: [['W', 1.4, 3.2, 11.4, 13.1, 0.06, BIG, OFFICE, 1, 2], ['W', 15.8, 18.2, 8.40, 11.58, 0.04, WINDOW, 0, 1, 2], ['W', 15.8, 18.2, 11.60, 14.78, 0.04, WINDOW, 0, 1, 3], ['W', 15.8, 18.2, 14.80, 17.98, 0.04, WINDOW, 0, 1, 4],
    ['N', 37.3, 39.3, 6.2, 7.8, 0.04, BIG, OFFICE, 1, 1], ['N', 37.3, 39.3, 9.4, 11, 0.04, BIG, OFFICE, 1, 2], ['N', 37.3, 39.3, 12.6, 14.2, 0.04, BIG, OFFICE, 1, 3], ['N', 12, 36, 12.6, 13.9, 0.04, BIG, OFFICE, 8, 3],
    ['N', 26, 36, 0.1, 3.2, 0.04, BIG, OFFICE, 4], ['N', 12, 24, 0.1, 3.2, 0.04, BIG, SMALL, 4]],
  boxes: [
    ['W', 0.8, 15.7, 4.75, 5, 0, 1.9, 0x5f5d5b], ['W', 0.5, 14.4, 6.3, 11.3, 0, 0.5, 0x232223], ['W', 1.8, 14.2, 5, 6.25, 0, 0.6, 0x4c4844], ['W', 0, 15.6, 17.4, 18.3, 0, 0.35, 0xa9acb2], ['W', 15.6, 15.75, 0, 18, 0, 0.12, 0x55565a],
    ...[3.05, 5.35, 7.75, 14].map((u) => ['W', u, u + 0.5, -0.8, 4.75, 0, 0.15, 0x827e78]), ['W', 15.8, 18.2, 4.4, 4.65, 0, 1.2, 0x8d7a68],
    ['N', 10, 37, 4.75, 5, 0, 1.6, 0x5f5d5b], ['N', 10, 36.8, 6.2, 11.6, 0, 0.5, 0x232223], ['N', 0, 39.9, 17.4, 18.3, 0, 0.35, 0xc3c5c9],
  ],
  boards: [
    ...Object.keys(chords).map((f) => [f, 0, 2.258, 4.1, 5.3, 0.02, 'name' + f[1]]),
    ['W', 0.52, 14.38, 6.32, 11.28, 0.53, 'sitel', 0.12], ['W', 1.82, 14.18, 5.02, 6.23, 0.63, 'capitol', 0.1], ['W', 4, 14.2, 11.5, 17.3, 0.04, 'waves'], ['W', 14.45, 15.5, 6.3, 17.3, 0.3, 'banner', 0.08],
    ['W', 1.35, 2.9, 1.1, 2, 0.06, 'posters'], ['W', 3.6, 5.3, 0.9, 4, 0.08, 'screen', 0.7], ['W', 5.9, 7.7, 0, 3.6, 0.06, 'parking', 0.1], ['W', 8.3, 13.95, 1.95, 3.1, 0.12, 'market', 0.5], ['W', 8.3, 13.95, 0, 1.93, 0.06, 'lifts', 0.12], ['W', 15.85, 18.15, 0, 3.7, 0.06, 'green'],
    ['N', 10.05, 36.75, 6.25, 11.55, 0.53, 'louvre'],
  ],
  pictures: {
    ...Object.fromEntries(pieces.map((k) => ['name' + k, [240, 127, name(k)]])), sitel: [610, 218, sitel], capitol: [560, 55, capitol], waves: [300, 170, waves], banner: [44, 440, banner], posters: [150, 88, posters], screen: [120, 219, screen], parking: [170, 340, parking],
    market: [590, 120, market], lifts: [510, 174, lifts], green: [190, 306, green], louvre: [32, 220, slats('#201f20', '#5a5653', 6)],
  },
  glows: [['W', 4.5, 1.6, 3, 2, 2.4, 1], ['W', 11, 1.4, 3.4, 2, 2.2, 1]],
  street: [['clear', 'W', 11.9, 4, 2, 'tree'], ['mulberry', 'W', 15.7, 3.6, 1], ['mulberry', 'N', 27, 2.2, 0.6], ['planter', 'N', 43, 1.3], ['bush', 'N', 41.3, 0.8, 0.8], ...[-9, -7, -5, -3, -1].map((u) => ['bollard', 'W', u, 1.8])],
};
const lot = {
  name: 'septemvriou-ioulianou lot', at: AT, seed: 20215, levels: 3, gf: 4, fh: 3.1, back: 0, first: 1, sun: false, paint: 0xb7b0a4, slab: [0.15, 0xa8a196],
  ring: [[20.3, 45.2, 0], [57, 52.2, 0], [58, 44.3, 0], [70.6, 46.7, 1], [68.6, 56.8, 0], [53.7, 53.9, 0], [51, 67.4, 2], [17.4, 60.9, 0]],
  frames: { E: { wall: 3 } }, storeys: { 3: [[10.3, 'flats']] }, plain: [['E', 0, null, -0.8, 4, 0, 0x9b948a]], panes: [['E', 1, 9, 0.1, 3, 0.05, BIG, SMALL, 3]], boxes: [], boards: [], pictures: {}, rails: [], cloths: [], glows: [],
};

// ---- Bono Buono
const PLASTER = 0xa8987f, FASCIA = '#d6d3cb';
const oval = (g, w, h) => { ground(g, w, h, FASCIA), (g.fillStyle = '#b9b5a6'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.49, 0, 0, 7), g.fill(), (g.fillStyle = '#171918'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.45, 0, 0, 7), g.fill(), says(g, 'BONO', w / 2, h * 0.34, w * 0.5, 'slab', h * 0.27, '#e6e2d4'), says(g, 'BUONO', w / 2, h * 0.63, w * 0.62, 'slab', h * 0.27, '#e6e2d4'); };
const snacks = (g, w, h) => { ground(g, w, h, '#17181a'); const n = Math.round(h / w / 0.62); for (let k = 0; k < n; k++) { const y = h * ((k + 0.5) / n); (g.fillStyle = '#d9d2c4'), g.beginPath(), g.ellipse(w / 2, y, w * 0.38, (h / n) * 0.33, 0, 0, 7), g.fill(), (g.fillStyle = ['#b9772f', '#c98f3d', '#9c4a2a'][k % 3]), g.beginPath(), g.ellipse(w / 2, y, w * 0.29, (h / n) * 0.18, -0.3, 0, 7), g.fill(); } };
function handmade(g, w, h) {
  ground(g, w, h, '#1b1d1e'), (g.fillStyle = '#343b3c'), g.fillRect(w * 0.04, h * 0.03, w * 0.92, h * 0.5), (g.fillStyle = 'rgba(210,220,215,.12)'), g.fillRect(w * 0.2, h * 0.03, w * 0.2, h * 0.5);
  [['ΦΡΕΣΚΑ ΧΕΙΡΟΠΟΙΗΤΑ', 0.61], ['ΠΡΟΪΟΝΤΑ ΟΛΑ ΠΑΡΑΓΩΓΗΣ ΜΑΣ', 0.73], ['ΠΙΤΣΕΣ • ΠΕΪΝΙΡΛΙ', 0.85]].forEach(([t, y]) => says(g, t, w / 2, h * y, w * 0.9, 'plain', h * 0.06, '#dcdad2'));
}
function kiosk(g, w, h) {
  ground(g, w, h, '#1d1a1c'); const r = dice(9); (g.fillStyle = '#5c1c40'), g.fillRect(0, 0, w, h * 0.15), says(g, 'ΨΙΛΙΚΑ - ΤΣΙΓΑΡΑ', w * 0.6, h * 0.075, w * 0.66, 'plain', h * 0.1, '#d9b7c6');
  (g.fillStyle = '#a02462'), g.fillRect(0, h * 0.16, w, h * 0.13), says(g, 'lazamobile', w * 0.25, h * 0.225, w * 0.36, 'plain', h * 0.09, '#f3e6ec', 800); for (let k = 0; k < 4; k++) (g.fillStyle = '#e8c6d5'), g.fillRect(w * (0.5 + 0.12 * k), h * 0.19, w * 0.09, h * 0.07);
  for (let y = 0; y < 5; y++) for (let k = 0; k < 24; k++) (g.fillStyle = ['#b5402f', '#d2a83a', '#4c8757', '#c9c4b6', '#3f6b9a', '#7a3a68'][Math.floor(r() * 6)]), g.fillRect(w * (0.04 + 0.039 * k), h * (0.36 + 0.115 * y), w * 0.03, h * 0.08);
  (g.fillStyle = '#121214'), g.fillRect(w * 0.68, h * 0.32, w * 0.2, h * 0.68);
}
const mesh = (g, w, h) => { ground(g, w, h, '#3b3835'), (g.strokeStyle = '#8d8780'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#6d6862'), g.fillRect(w * 0.48, 0, 5, h); };
const S24 = [[2.9, 'flats'], [5.1, 'blind'], [7.36, 'flats']];
const up = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);
const bono = {
  name: 'septemvriou-ioulianou bono', at: AT, seed: 24154, levels: 6, gf: 4, fh: 3.15, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.2, 0xc4beb1], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8f8c84, cloth: 0xc98f6b, stripes: false },
  ring: [[-13.05, -23.6, 0], [-5.5, -22.15, 1], [-8.37, -8.04, 1], [-15.6, -9.5, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[6.2, 'flats'], [10.4, 'blind'], [14.4, 'flats']], 2: S24 },
  plain: [['E', 0, null, -0.8, 4, 0, 0x8f8778], ['S', 0, null, -0.8, 4, 0, 0x807869]],
  panes: [...up(5, 4, 3.15).flatMap((y, k) => [['E', 6.85, 9.95, y, y + 3.13, 0.04, WINDOW, 0, 1, k + 1], ['S', 2.85, 5.15, y, y + 3.13, 0.04, WINDOW, 0, 1, k + 1]]), ['E', 2.5, 5.9, 0.05, 2.75, 0.05, SHOP, CAFE, 2], ['S', 0.4, 2.5, 0, 2.6, 0.05, DOOR], ['S', 3.1, 4.3, 0, 2.6, 0.05, SHOP, CAFE]],
  boxes: [
    ['E', -0.9, 14.35, 3.1, 3.85, 0, 1.9, 0xd6d3cb], ['S', 2.4, 7.38, 3.11, 3.84, 0, 1.6, 0xd6d3cb], ['E', -0.95, 14.36, 3.85, 3.95, 0, 1.98, 0x6b5648], ['S', 2.35, 7.4, 3.86, 3.94, 0, 1.68, 0x6b5648],
    ['E', 0, 0.35, -0.8, 3.1, 0, 0.12, 0x6d675f], ['E', 6, 6.35, -0.8, 3.1, 0, 0.12, 0x3a3835], ['E', 10.1, 10.6, -0.8, 3.1, 0, 0.12, 0x9b9284], ['S', 4.45, 7.36, -0.8, 0.35, 0, 0.1, 0x9a4a35], ['S', 2.65, 3.05, -0.8, 3.1, 0, 0.12, 0xb5afa3], ['S', 3.2, 4.1, 2.62, 3.08, 0, 0.35, 0xcfcdc6],
    ...up(5, 4, 3.15).flatMap((y) => [['E', 6.25, 10.35, y - 0.1, y + 0.08, 0, 0.08, 0xb9ab93]]),
  ],
  cloths: [['S', 0.1, 2.8, 9.95, 1.5, 1.2, 0x1fa588], ['S', 5.3, 7.3, 13.1, 1.4, 0.9, 0xc99a76], ['S', 5.3, 7.3, 9.95, 1.4, 0.9, 0xcdb08c], ['E', 0.2, 6, 13.1, 1.4, 0.9, 0xc58a68], ['E', 10.6, 14.2, 13.1, 1.4, 0.7, 0xc58a68]],
  boards: [['E', 3, 4.35, 3.12, 3.83, 1.94, 'oval', 0.2], ['S', 4.7, 6.05, 3.13, 3.82, 1.64, 'oval', 0.2], ['E', 11.9, 14.2, 3.15, 3.8, 1.94, 'lida', 0.05], ['E', 1.85, 2.4, 0.5, 2.9, 0.08, 'snacks', 0.15], ['S', 6.7, 7.3, 0.4, 2.9, 0.08, 'snacks', 0.1], ['S', 4.5, 6.6, 0.37, 2.95, 0.06, 'handmade', 0.12], ['E', 6.4, 10.05, 0, 3.05, 0.06, 'kiosk', 0.45], ['E', 10.7, 14.3, 0, 3, 0.06, 'mesh', 0]],
  pictures: { oval: [180, 95, oval], lida: plate(230, 65, '#b3b3b0', [['LIDA', 0.54, 'slab', 46, '#2b49a0']]), snacks: [64, 280, snacks], handmade: [230, 282, handmade], kiosk: [400, 334, kiosk], mesh: [216, 180, mesh] },
  glows: [['E', 4.2, 1.4, 3, 2.6, 2, 1.2], ['E', 8.2, 1.4, 3, 2.6, 2, 1.2], ['S', 5.6, 1.3, 2.6, 2, 2, 1]],
  street: [
    ['clear', 'E', -2.3, 1.6, 2, 'tree'], ['clear', 'E', 11.1, 5.4, 2, 'tree'], ['clear', 'S', 8.8, 2.3, 2, 'tree'],
    ['mulberry', 'E', 7, 4.7, 1.15], ['mulberry', 'E', 10.9, 4.7, 1.1], ['mulberry', 'E', 18.3, 4.7, 1.1], ['mulberry', 'E', 22.1, 4.7, 1.1], ['mulberry', 'E', 26.3, 4.7, 1.2], ['mulberry', 'S', 0.6, 3, 0.85],
    ['cabinet', 'E', 8.4, 4.3], ...[3, 5, 7].map((u) => ['bollard', 'S', u, 3.2]),
  ],
};

const LIME = 0xb3a78f;
function tags(g, w, h) { ground(g, w, h, '#a69c8a'), (g.fillStyle = '#8d8474'), g.fillRect(0, h * 0.8, w, h * 0.2), scrawl(g, w * 0.04, h * 0.2, w * 0.4, h * 0.45, '#5d463c', 5), scrawl(g, w * 0.5, h * 0.15, w * 0.44, h * 0.55, '#33363a', 11), scrawl(g, w * 0.1, h * 0.55, w * 0.3, h * 0.25, '#c9c6c0', 23); }
const old = {
  name: 'septemvriou-ioulianou old', at: AT, seed: 24155, levels: 3, gf: 4.6, fh: 4.1, back: 0, first: 9, sun: false, paint: LIME, slab: [0.25, 0xbcb19b], worn: 0.7,
  ring: [[-27.2, -26, 0], [-22.6, -25.1, 2], [-23, -23, 2], [-13.5, -21.1, 0], [-15.7, -8.5, 1], [-30.2, -11.3, 0]],
  frames: { S: { wall: 4 } }, storeys: { 4: blind(14.77) },
  plain: [['S', 0, null, -0.8, 4.6, 0, 0xa69c8a, 0.8]],
  panes: [['S', 6.7, 8.1, 0.3, 3.4, 0.05, DOOR], ...[1, 4.1, 9.6, 12.2].flatMap((u) => [5.3, 9.4].map((y, k) => ['S', u - 0.5, u + 1.8, y - 0.6, y + 3.1, 0.05, WINDOW, 0, 1, k + 1])), ...[5.3, 9.4].map((y, k) => ['S', 6.2, 8.6, y - 0.6, y + 3.1, 0.05, WINDOW, 0, 1, k + 1])],
  boxes: [['S', 0, 14.77, 4.45, 4.7, 0, 0.3, 0xc2b8a4], ['S', 0, 14.77, 12.5, 12.8, 0, 0.55, 0xc2b8a4], ['S', 5.9, 9, 4.7, 4.85, 0, 1, 0xc9c1b0], ['S', 6.4, 8.4, -0.8, 0.28, 0, 0.6, 0xc9c1b0], ['S', 6.2, 6.6, 0, 4.45, 0, 0.15, 0xc2b8a4], ['S', 8.2, 8.6, 0, 4.45, 0, 0.15, 0xc2b8a4]],
  rails: [['S', 5.95, 8.95, 4.85, 0.95, 0.95, 'ornate', 0x3a3632]],
  boards: [['S', 0.6, 5.9, 0.1, 2.9, 0.06, 'tags'], ['S', 9, 14.3, 0.1, 2.9, 0.06, 'tags']],
  pictures: { tags: [420, 222, tags] },
  street: [['mulberry', 'S', 11, 2.2, 0.6]],
};

// ---- abitare
const EARTH = 0x9f907b, GREY = 0x77777a;
const abitare = (n, left) => (g, w, h) => {
  ground(g, w, h, '#d9d7d0'), (g.fillStyle = '#e06a2b'), g.fillRect(left ? 0 : w * 0.94, 0, w * 0.06, h); const x = left ? 0.5 : 0.38;
  (g.fillStyle = '#c0533a'); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) g.fillRect(w * (x - 0.24) + a * h * 0.22, h * (0.24 + 0.27 * b), h * 0.19, h * 0.22);
  says(g, 'abitare', w * (x + 0.05), h * 0.52, w * 0.42, 'plain', h * 0.8, '#37373a', 700), says(g, n, w * (left ? 0.13 : 0.87), h * 0.6, w * 0.09, 'plain', h * 0.45, '#4a4a4c', 600);
};
const georgian = (g, w, h) => {
  ground(g, w, h, '#1f1a19'); const r = dice(31); for (let k = 0; k < 26; k++) (g.fillStyle = ['#d8a646', '#b8692e', '#e2cf9d', '#7d3a26'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.08 + 0.3 * r()), w * 0.045, h * 0.05, r() * 3, 0, 7), g.fill();
  (g.fillStyle = '#7a1c22'), g.fillRect(0, h * 0.48, w, h * 0.52), says(g, 'imerouli', w / 2, h * 0.7, w * 0.76, 'plain', h * 0.32, '#efe6d8', 800), (g.fillStyle = '#d6b9a8'), g.fillRect(w * 0.4, h * 0.9, w * 0.45, h * 0.025);
};
const counter = (g, w, h) => { ground(g, w, h, '#7a1c22'); (g.fillStyle = '#e0d9cc'), g.fillRect(w * 0.02, h * 0.06, w * 0.96, h * 0.36); for (let k = 0; k < 6; k++) (g.fillStyle = ['#c08a45', '#9c4d35', '#d9b36a'][k % 3]), g.beginPath(), g.ellipse(w * (0.1 + 0.16 * k), h * 0.25, w * 0.065, h * 0.12, 0, 0, 7), g.fill(); };
const mosaic = (g, w, h) => { ground(g, w, h, '#a59c94'); const r = dice(77), a = w / 4; for (let y = 0; y < h; y += a * 0.55) for (let k = 0; k < 4; k++) (g.fillStyle = ['#8a7f78', '#b9b0a7', '#9a8d88', '#c7c0b7', '#7b706c'][Math.floor(r() * 5)]), g.fillRect(k * a + 1, y + 1, a - 2, a * 0.55 - 2); };
const corner = {
  name: 'septemvriou-ioulianou abitare', at: AT, seed: 28231, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: EARTH, slab: [0.2, 0xb5ab9b], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8a857b, cloth: 0xc9c0ae, stripes: false },
  ring: [[-31.82, 0.49, 1], [-10.31, 4.38, 1], [-12.69, 19.29, 0], [-25.8, 17.5, 2], [-24.9, 10.4, 2], [-28.5, 9.9, 2], [-28.8, 12.6, 2], [-33.5, 12, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[8.3, 'blind'], [21.86, 'flats', { cloth: false }]], 1: [[2.8, 'blind', { tint: 0xcfccc4 }], [5.9, 'blind'], [14.7, 'flats', { cloth: false }], [15.1, 'blind']] },
  plain: [['E', 0, 2.8, -0.8, 4.3, 0, 0x57534e], ['E', 2.8, 8.7, -0.8, 4.3, 0, 0x34383b], ['E', 8.7, null, -0.8, 4.3, 0, GREY], ['N', 0, 8.6, -0.8, 4.3, 0, GREY], ['N', 8.6, null, -0.8, 4.3, 0, 0x7d756a]],
  panes: [
    ...up(5, 4.3, 3.05).flatMap((y, k) => [['E', 3.15, 5.45, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 0.15, 2.45, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 4.55, 7.15, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 8.95, 11.4, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['E', 11.8, 14, 0.1, 2.45, 0.05, BIG, SMALL, 2], ['E', 3.2, 5.4, 0, 2.05, 0.05, SHOP, CAFE, 2], ['E', 6.2, 8.3, 0.98, 2.05, 0.05, SHOP, CAFE, 2], ['E', 0.3, 2.5, 0.1, 2.7, 0.05, BIG, SMALL],
    ['N', 1.7, 5, 0.1, 2.45, 0.05, BIG, SMALL, 2], ['N', 5.8, 8.2, 0.1, 2.45, 0.05, BIG, SMALL, 2], ['N', 9.2, 11, 0, 2.7, 0.05, DOOR], ['N', 12.6, 15.6, 0.1, 2.9, 0.05, SHOP, SMALL, 2], ['N', 16.8, 20.8, 0.1, 2.9, 0.05, SHOP, SMALL, 3],
  ],
  boxes: [
    ['E', 2.8, 8.7, 3.35, 3.75, 0, 0.18, 0x2a2e31], ['E', 5.5, 6.05, -0.8, 3.35, 0, 0.12, 0x2a2e31], ['E', 2.8, 3.1, -0.8, 3.35, 0, 0.12, 0x2a2e31], ['E', 8.4, 8.7, -0.8, 3.35, 0, 0.12, 0x2a2e31],
    ...[11.6, 15.9, 21].map((u) => ['N', u, u + 0.6, -0.8, 4.2, 0, 0.15, 0xb3aa9b]), ['N', 0, 8.3, 4.2, 4.4, 0, 0.12, 0xa79a86],
    ['E', 8.4, 14.7, 7.45, 8.4, 1.28, 1.33, 0xa8743f], ['N', 8.5, 18, 7.45, 8.4, 1.28, 1.33, 0xa8743f],
  ],
  cloths: [['E', 8.4, 14.6, 4.15, 1.3, 0.6, 0xb98f78], ['E', 8.6, 14.6, 10.3, 1.4, 0.9, 0x1d63b5], ['N', 8.6, 17.8, 10.3, 1.4, 0.8, 0x1d56a5], ['E', 8.6, 14.6, 16.4, 1.4, 0.7, 0xc9c4b6]],
  boards: [['E', 11.4, 15.1, 2.5, 3.2, 0.16, 'east', 0.35], ['N', 0, 5.3, 2.5, 3.2, 0.16, 'north', 0.35], ['E', 14.2, 15.08, -0.4, 2.48, 0.08, 'mosaic'], ['N', 0.02, 0.9, -0.4, 2.48, 0.08, 'mosaic'], ['E', 3.12, 5.48, 2.1, 3.3, 0.08, 'georgian', 0.3], ['E', 6.07, 8.38, 2.1, 3.3, 0.08, 'georgian', 0.3], ['E', 6.07, 8.38, 0, 0.95, 0.08, 'counter', 0.1]],
  pictures: { east: [430, 82, abitare('73', false)], north: [580, 77, abitare('37', true)], mosaic: [80, 268, mosaic], georgian: [270, 137, georgian], counter: [230, 95, counter] },
  glows: [['E', 11.5, 1.4, 3, 3.2, 2, 1.2], ['E', 5.8, 1.2, 2.8, 2.4, 2, 1.1], ['N', 3.4, 1.3, 2.8, 2.6, 2, 1]],
  street: [['clear', 'E', -1.5, 4.6, 1.8, 'tree'], ['clear', 'E', 8, 4.8, 1.8, 'tree'], ['clear', 'N', 9, 1.8, 1.8, 'tree'], ['mulberry', 'E', 1.5, 4.4, 1.1], ['mulberry', 'N', 11.8, 2.8, 0.85], ['mulberry', 'N', 17.5, 2.8, 0.8], ...[1.5, 4, 6.5].map((u) => ['bollard', 'N', u, 2.9])],
};

// ---- ΗΡΩΝ
const DUST = 0xa89684, SLATE = 0x6d7178;
const heron = (g, w, h) => { ground(g, w, h, '#63676e'), (g.fillStyle = '#4a3a8c'), g.beginPath(), g.arc(w * 0.13, h * 0.5, h * 0.36, 0, 7), g.fill(), (g.fillStyle = '#c9c6dc'), g.fillRect(w * 0.095, h * 0.28, 4, h * 0.44), g.fillRect(w * 0.15, h * 0.28, 4, h * 0.44), g.fillRect(w * 0.095, h * 0.46, w * 0.065, 4), says(g, 'ΗΡΩΝ', w * 0.62, h * 0.53, w * 0.66, 'plain', h * 0.78, '#4a3a8c', 800); };
const offer = (g, w, h) => { ground(g, w, h, '#e4e2dd'), says(g, 'ΗΡΩΝ', w * 0.5, h * 0.3, w * 0.7, 'plain', h * 0.15, '#b3392f', 700), says(g, 'ΕΝΑ', w * 0.5, h * 0.56, w * 0.8, 'plain', h * 0.27, '#b3392f', 500), (g.fillStyle = '#a9a6a0'), g.fillRect(w * 0.15, h * 0.8, w * 0.6, h * 0.03); };
const tall = {
  name: 'septemvriou-ioulianou iron', at: AT, seed: 2605, levels: 6, gf: 4.5, fh: 3.4, back: 0, first: 1, sun: true, paint: DUST, slab: [0.2, 0xbdb3a4], worn: 0.25,
  flats: { rail: 'bars', iron: 0xa3a19b, cloth: 0x2f8a6c, stripes: false },
  ring: [[40.2, -15.8, 2], [29.6, -17.9, 2], [28.4, -11.9, 2], [38.8, -10, 2], [36.86, 0.25, 1], [11.34, -4.56, 1], [16.28, -30.2, 2], [42, -25.3, 2]],
  frames: { S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 4: [[5.6, 'flats', { tint: 0x8f979d }], [11.4, 'blind'], [16.8, 'flats'], [20.4, 'blind'], [25.97, 'flats']], 5: [[3.6, 'flats', { cloth: false }], [6.9, 'blind'], [16.6, 'flats', { cloth: 0xc3bdb0 }], [20.8, 'blind'], [26.11, 'flats', { tint: 0x8f979d }]] },
  plain: [['W', 0, 6.9, -0.8, 4.5, 0, 0x4b4d50], ['W', 6.9, 16.9, -0.8, 4.5, 0, 0xc9b27c], ['W', 16.9, null, -0.8, 4.5, 0, SLATE], ['S', 0, 8.6, -0.8, 4.5, 0, SLATE], ['S', 8.6, null, -0.8, 4.5, 0, 0xb09f88]],
  panes: [
    ...up(5, 4.5, 3.4).flatMap((y, k) => [['W', 4.05, 6.55, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1], ['W', 17.25, 20.15, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1], ['S', 6.05, 8.45, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1], ['S', 8.75, 11.15, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1], ['S', 17.35, 19.85, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1]]),
    ['W', 0.5, 3, 0.5, 2.9, 0.05, SHOP, CLOTHES, 1], ['W', 3.7, 6.3, 0, 2.9, 0.05, SHOP, CLOTHES, 2], ['W', 7.2, 9.5, 0.1, 2.5, 0.05, SHOP, CLOTHES], ['W', 10.5, 12.8, 0.1, 2.5, 0.05, SHOP, CLOTHES], ['W', 13.9, 16.4, 0.1, 2.5, 0.05, SHOP, CLOTHES],
    ['W', 17.6, 20.7, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['W', 21.8, 24.8, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['S', 9.4, 12, 0.1, 2.8, 0.05, SHOP, SMALL, 2], ['S', 13, 15.6, 0.1, 2.8, 0.05, SHOP, MARKET, 2], ['S', 16.6, 18.2, 0, 2.7, 0.05, DOOR], ['S', 19.2, 24.8, 0.1, 2.8, 0.05, SHOP, SMALL, 3],
  ],
  boxes: [
    ['W', -0.2, 27.3, 4.2, 4.48, 0, 1.3, 0xc6beb0], ['S', 0, 25.9, 4.21, 4.47, 0, 1.3, 0xc6beb0],
    ...[6.9, 9.7, 13, 16.5].map((u) => ['W', u, u + 0.4, -0.8, 3.1, 0, 0.12, 0xb9a68e]), ['W', 7.2, 8.1, 3.3, 3.95, 0, 0.4, 0xd2d0c9], ['W', 8.5, 9.4, 3.3, 3.95, 0, 0.4, 0xd2d0c9], ['S', 12.3, 12.7, -0.8, 4.2, 0, 0.15, 0xc2b196], ['S', 15.9, 16.3, -0.8, 4.2, 0, 0.15, 0xc2b196],
    ['S', 9.2, 15.8, 3.0, 3.6, 0, 0.12, 0x7a3a26],
  ],
  cloths: [['S', 0.2, 5.4, 14.55, 1.5, 1, 0x2a8f6e], ['S', 0.2, 5.4, 11.15, 1.6, 1.1, 0x2a8f6e], ['W', 21, 25.9, 11.15, 1.6, 1.1, 0x23785c], ['S', 11.6, 16.6, 11.15, 1.5, 1, 0x2a8f6e], ['W', 7.1, 16.4, 14.55, 1.5, 1.1, 0xc3bdb0]],
  boards: [['W', 1.2, 3.8, 3.3, 3.85, 0.06, 'tsar', 0.15], ['W', 7.3, 9.6, 2.55, 3.02, 0.14, 'galino'], ['W', 10.2, 12.9, 2.55, 3.02, 0.14, 'galino'], ['W', 13.5, 16.4, 2.55, 3.02, 0.14, 'galino'], ['W', 19.6, 22.6, 3.25, 3.95, 0.06, 'heron', 0.04], ['S', 0.5, 2.6, 3.3, 3.8, 0.06, 'heron', 0.04], ['S', 0.6, 2.4, 0, 2.9, 0.06, 'shutter'], ['S', 2.9, 4.7, 0, 2.9, 0.06, 'shutter'], ['S', 5.3, 8.1, 0, 3, 0.06, 'offer', 0.05]],
  pictures: { tsar: plate(270, 57, '#4b4d50', [['Tsardoulias', 0.52, 'brush', 48, '#d8d2c2']]), galino: plate(260, 50, '#d3c9b4', [['GALINO', 0.54, 'slab', 36, '#a2483a']]), heron: [330, 77, heron], shutter: [120, 194, slats('#d9d8d4', '#bdbcb8', 9)], offer: [250, 268, offer] },
  glows: [['W', 2.6, 1.3, 3, 2.6, 2, 1.1], ['W', 11.6, 1.3, 3, 3.6, 2, 1.1], ['W', 21.2, 1.3, 3, 3.2, 2, 1.1]],
  street: [['clear', 'W', 5.9, 5.8, 2, 'tree'], ['clear', 'W', 15.4, 5.9, 2, 'tree'], ['clear', 'W', 24.9, 6, 2, 'tree'], ['orange', 'W', 6.3, 4.4, 0.9], ['mulberry', 'W', 11.5, 4.6, 1.15], ['mulberry', 'W', 16.8, 4.6, 1.05], ['mulberry', 'S', 8.4, 4.4, 0.65], ['mulberry', 'S', 12, 4.4, 0.65], ['mulberry', 'S', 18, 4.4, 0.65], ...[1.5, 3.2, 4.9].map((u) => ['bollard', 'S', u, 4.4])],
};

export const PORTRAITS = { '16_19': { 24154: bono, 24155: old, 2605: tall, 28231: corner, 20218: museum }, '16_20': { 20215: lot } };
