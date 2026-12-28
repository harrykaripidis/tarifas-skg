// Θεσσαλονίκης with Δρυόπων, opposite the station of Πετράλωνα. Measured on Mapillary 1255114508597726, 201099029018590, 479517504210035, 461638849363641, 1296413487766302 (August 2022)
// and 163551169369911, 721672472216940 (February 2022).
// The photos stand some metres off their places on the map, so sizes are taken in proportion to the walls of the map, not from the metres of the straightened pictures.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2267, 838];
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

const louvre = (g, w, h) => {
  ground(g, w, h, '#8f8f8a');
  for (const x of [0.05, 0.52]) { box(g, w * x, h * 0.03, w * 0.43, h * 0.95, '#d5d5d0'); for (let y = h * 0.08; y < h * 0.93; y += 6) box(g, w * (x + 0.05), y, w * 0.33, 2, '#8d8e8b'); }
};
const loggia = (doors) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d6c69'), f.addColorStop(0.45, '#a5a39e'), f.addColorStop(1, '#b9b7b1'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, 0, 0, w * 0.06, h, 'rgba(50,50,50,.45)');
  for (const x of doors) { box(g, w * x, h * 0.24, w * 0.24, h * 0.76, '#777672'); for (const k of [0.01, 0.125]) { box(g, w * (x + k), h * 0.26, w * 0.105, h * 0.74, '#cdccc6'); for (let y = h * 0.3; y < h * 0.95; y += 6) box(g, w * (x + k + 0.015), y, w * 0.075, 2, '#85857f'); } }
};
const cup = (g, x, y, s) => {
  (g.fillStyle = '#b5452c'), g.beginPath(), g.ellipse(x + s * 0.5, y - s * 0.25, s * 0.3, s * 0.62, 0.4, 0, 7), g.fill();
  (g.fillStyle = '#f1efea'), g.beginPath(), g.moveTo(x - s * 0.5, y - s * 0.2), g.lineTo(x + s * 0.5, y - s * 0.2), g.quadraticCurveTo(x + s * 0.4, y + s * 0.5, x, y + s * 0.5), g.quadraticCurveTo(x - s * 0.4, y + s * 0.5, x - s * 0.5, y - s * 0.2), g.fill();
  (g.strokeStyle = '#f1efea'), (g.lineWidth = s * 0.1), g.beginPath(), g.arc(x + s * 0.52, y + s * 0.05, s * 0.18, -1.6, 1.6), g.stroke(), g.beginPath(), g.moveTo(x - s * 0.15, y - s * 0.35), g.quadraticCurveTo(x + s * 0.2, y - s * 0.6, x - s * 0.05, y - s * 0.95), g.stroke();
};
const logo = (back) => (g, w, h) => { ground(g, w, h, back), cup(g, w * 0.62, h * 0.48, h * 0.42), says(g, 'coffee', w * 0.27, h * 0.5, w * 0.46, 'plain', h * 0.26, '#f1efea'), says(g, 'SNACKS & COFFEE', w * 0.5, h * 0.86, w * 0.8, 'plain', h * 0.14, '#f1efea'); };
const station = (g, w, h) => { ground(g, w, h, '#25262b'), g.save(), g.transform(1, 0, -0.18, 1, h * 0.09, 0), says(g, 'COFFEE STATION', w / 2 + 3, h * 0.55, w * 0.9, 'plain', h * 0.72, '#77787a', 800), says(g, 'COFFEE STATION', w / 2, h * 0.52, w * 0.9, 'plain', h * 0.72, '#f3f2ee', 800), g.restore(); };
const cafe = (g, w, h) => { // glass above, brown stone below
  ground(g, w, h, '#1a1b1e'), box(g, 0, h * 0.58, w, h * 0.42, '#5b524c'), box(g, 0, h * 0.575, w, 4, '#38332f');
  for (let k = 1; k < 4; k++) box(g, (w * k) / 4, h * 0.6, 1, h * 0.4, '#4a423d');
  cup(g, w * 0.66, h * 0.33, h * 0.1), says(g, 'coffee', w * 0.4, h * 0.33, w * 0.36, 'plain', h * 0.08, '#c9c6c0'), says(g, 'SNACKS & COFFEE', w * 0.52, h * 0.45, w * 0.6, 'plain', h * 0.045, '#c9c6c0');
};
const germanos = (g, w, h) => {
  ground(g, w, h, '#e6e8ec'); const f = g.createLinearGradient(0, h * 0.2, 0, h); f.addColorStop(0, '#d5dcea'), f.addColorStop(1, '#5877b4'), (g.fillStyle = f), g.fillRect(0, h * 0.2, w, h * 0.8);
  (g.strokeStyle = '#c0203a'), (g.lineWidth = h * 0.13), g.beginPath(), g.arc(w * 0.34, h * 0.57, h * 0.22, 0.1, 5.4), g.stroke(), box(g, w * 0.34, h * 0.52, h * 0.27, h * 0.11, '#c0203a');
  says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.57, h * 0.6, w * 0.34, 'plain', h * 0.38, '#46506b');
};
const grille = (g, w, h) => {
  ground(g, w, h, '#23272b'), box(g, w * 0.1, h * 0.12, w * 0.3, h * 0.13, '#41608e'); for (let k = 0; k < 6; k++) box(g, w * (0.12 + 0.13 * k), h * (0.58 + 0.07 * (k % 2)), w * 0.09, h * 0.08, ['#7f9aa8', '#c2c4bd', '#4a7680'][k % 3]);
  (g.strokeStyle = 'rgba(165,168,168,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
const irondoor = (g, w, h) => { ground(g, w, h, '#4b4a45'); (g.strokeStyle = '#c9c5b8'), (g.lineWidth = 3); for (let y = 0; y < 6; y++) for (let x = 0; x < 2; x++) g.beginPath(), g.arc(w * (0.27 + 0.46 * x), h * (0.1 + 0.16 * y), w * 0.2, 0, 7), g.stroke(); g.strokeRect(2, 2, w - 4, h - 4), g.strokeRect(w / 2 - 1, 0, 2, h); };

const WHITE = 0xdcdad3, BLACK = 0x26272b, IRON = 0x4b4a48;
const coffee = {
  name: 'thessalonikis-dryopon coffee', at: AT, seed: 22982, levels: 2, gf: 4.5, fh: 3.3, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xd0cec7],
  ring: [[11.9, -14.8, 0], [20.9, -10.6, 2], [20.5, -2.8, 0], [17, 4.7, 1], [5.3, -0.6, 1]],
  frames: { D: { wall: 3 }, T: { wall: 4 } },
  storeys: { 3: [[12.84, 'blind']], 4: [[15.66, 'blind']] },
  plain: [['T', 0, 8.1, -0.8, 4.5, 0, 0xc9ccd1], ['T', 8.1, null, -0.8, 4.5, 0, 0x2b2a2c], ['D', 0, 11.35, -0.8, 4.5, 0, 0x2b2a2c], ['D', 11.35, null, -0.8, 4.5, 0, 0xc3c0b8]],
  panes: [['T', 8.35, 9.35, 0, 2.7, 0.05, SHOP, CAFE], ['T', 11.75, 13.2, 0, 2.7, 0.05, SHOP, CAFE], ['D', 4.9, 6.4, 0, 2.7, 0.05, SHOP, CAFE]],
  boxes: [
    ['T', 8.15, 15.75, 3.35, 4.45, 0, 0.25, BLACK], ['D', -0.1, 9.35, 3.36, 4.44, 0, 0.25, BLACK], ['T', 6.85, 8.1, -0.8, 3.4, 0, 0.12, 0xd9dade], ['T', 3, 4.2, -0.8, 3.4, 0, 0.1, 0xd9dade],
    ['T', 0.3, 3.9, 3.1, 3.45, 0, 0.35, 0xc3c6ca], ['T', 4.3, 7.6, 3.1, 3.45, 0, 0.35, 0xc3c6ca],
    ['T', 8.6, 13.1, 4.5, 4.8, 0, 1.1, WHITE], ['T', 4.8, 8.1, 4.62, 4.8, 0, 0.12, WHITE], ['T', 8.6, 8.66, 4.8, 5.65, 0, 1.05, IRON], ['T', 13.04, 13.1, 4.8, 5.65, 0, 1.05, IRON],
    ['D', 0.45, 4.8, 4.5, 4.78, 0, 0.6, WHITE], ['D', 9, 12.5, 4.5, 4.78, 0, 0.6, WHITE],
    ['T', 0, 15.9, 7.75, 7.95, 0, 0.3, 0xe4e2dc], ['D', -0.28, 12.84, 7.76, 7.94, 0, 0.3, 0xe4e2dc], ['T', 4.8, 8.2, 7.3, 7.42, 0, 0.35, WHITE], ['D', 11.3, 12.8, 2.75, 2.9, 0, 0.7, 0xcfccc4],
    ['D', 9.5, 11.15, -0.8, 2.75, 0, 0.04, 0x171618], ['D', 10.3, 10.36, 0, 2.75, 0.04, 0.08, 0x5b1a20], ['D', 9.3, 9.5, -0.8, 3.3, 0, 0.1, 0xa3202a], ['D', 11.15, 11.35, -0.8, 3.3, 0, 0.1, 0xa3202a],
  ],
  rails: [['T', 4.9, 8.05, 4.8, 0.85, 0.1, 'ornate', IRON], ['T', 8.62, 13.08, 4.8, 0.85, 1.05, 'ornate', IRON], ['T', 14.1, 15.55, 4.7, 0.85, 0.1, 'ornate', IRON], ['D', 0.5, 4.75, 4.78, 0.85, 0.56, 'ornate', IRON], ['D', 9.05, 12.45, 4.78, 0.85, 0.56, 'ornate', IRON]],
  cloths: [['T', 0, 8, 3.1, 1.4, 0.7, 0xb9b0a2], ['T', 8.3, 15.5, 3.34, 1.7, 0.85, 0x2c2d32], ['D', 0.1, 4.2, 3.34, 0.8, 0.75, 0x2c2d32], ['D', 4.3, 9.2, 3.34, 0.8, 0.75, 0x2c2d32], ['D', 9.4, 11.3, 3.4, 0.7, 0.6, 0xa81f2a]],
  boards: [
    ['T', 0, 8.1, 3.45, 4.6, 0.38, 'germanos', 0.35], ['T', 0.15, 2.95, 0.1, 3.05, 0.06, 'grille', 0.12], ['T', 4.25, 6.8, 0.1, 3.05, 0.06, 'grille', 0.12],
    ['T', 10.7, 15.3, 3.5, 4.35, 0.28, 'station', 0.4], ['D', 0.35, 4.5, 3.5, 4.35, 0.28, 'station', 0.4], ['D', 5.9, 7.6, 3.45, 4.35, 0.28, 'logo', 0.2],
    ['T', 12, 14.6, 2.55, 3.25, 0, 'awning', 0, 'cloth'], ['D', 1.7, 3.9, 2.65, 3.25, 0, 'awning', 0, 'cloth'],
    ['T', 9.45, 11.65, 0, 2.75, 0.06, 'cafe', 0.12], ['T', 13.3, 15.6, 0, 2.75, 0.06, 'cafe', 0.12], ['D', 0.1, 2.4, 0, 2.75, 0.06, 'cafe', 0.12], ['D', 2.5, 4.8, 0, 2.75, 0.06, 'cafe', 0.12], ['D', 6.5, 9.2, 0, 2.75, 0.06, 'cafe', 0.12],
    ['D', 11.55, 12.45, 0, 2.65, 0.06, 'irondoor'],
    ['T', 1.1, 2.6, 5.3, 6.95, 0.05, 'louvre'], ['T', 4.9, 8.1, 4.8, 7.3, 0.04, 'one'], ['T', 9.1, 10.4, 4.8, 7, 0.05, 'louvre'], ['T', 11.6, 12.8, 4.8, 7, 0.05, 'louvre'], ['T', 14.1, 15.55, 4.7, 7.45, 0.04, 'bay'],
    ['D', 0.3, 4.6, 4.78, 7.4, 0.04, 'one'], ['D', 5.8, 7.1, 5.2, 7, 0.05, 'louvre'], ['D', 9.3, 12.3, 4.78, 7.4, 0.04, 'two'],
  ],
  pictures: { germanos: [700, 100, germanos], grille: [230, 240, grille], station: [460, 86, station], logo: [170, 90, logo('#25262b')], awning: [260, 90, logo('#1b1c20')], cafe: [220, 264, cafe], irondoor: [90, 240, irondoor], louvre: [80, 120, louvre], one: [210, 170, loggia([0.3])], two: [200, 170, loggia([0.12, 0.6])], bay: [70, 130, loggia([])] },
  glows: [['T', 12.5, 1.2, 3, 2.4, 1.8, 1], ['T', 3.8, 1.2, 3, 2.4, 1.8, 0.8], ['D', 4, 1.1, 3, 2.2, 1.8, 0.9]],
  street: [['bollard', 'T', 9, 1.7], ['bollard', 'T', 12.9, 1.7], ['bollard', 'D', 2.8, 1.2]],
};

const stripes = (a, b, text) => (g, w, h) => { ground(g, w, h, a); for (let x = 4; x < w; x += 26) box(g, x, 0, 9, h, b), box(g, x + 13, 0, 2, h, b); if (text) box(g, 0, h * 0.84, w, h * 0.16, a), says(g, text, w / 2, h * 0.92, w * 0.9, 'plain', h * 0.11, '#36512c'); };
const darlas = (g, w, h) => { ground(g, w, h, '#e3d5b4'), says(g, 'Ντάρλας', w * 0.42, h * 0.38, w * 0.56, 'brush', h * 0.56, '#b59f80'), says(g, 'Ντάρλας', w * 0.415, h * 0.36, w * 0.56, 'brush', h * 0.56, '#7b2b2b'), says(g, 'ΑΡΤΟΠΟΙΙΑ ΖΑΧΑΡΟΠΛΑΣΤΙΚΗ', w * 0.45, h * 0.86, w * 0.86, 'slab', h * 0.17, '#6e5f4c'); };
const chef = (g, w, h) => {
  ground(g, w, h, '#17171a'); const gold = '#c9a24a';
  for (const [col, k] of [[gold, 1], ['#1c1a18', 0.93], [gold, 0.87]]) (g.fillStyle = col), g.beginPath(), g.ellipse(w / 2, h * 0.62, w * 0.42 * k, h * 0.35 * k, 0, 0, 7), g.ellipse(w / 2, h * 0.62, w * 0.48 * k, h * 0.2 * k, 0, 0, 7), g.fill();
  (g.fillStyle = '#e4dfd2'), g.beginPath(), g.arc(w * 0.5, h * 0.24, h * 0.09, 0, 7), g.arc(w * 0.44, h * 0.1, h * 0.06, 0, 7), g.arc(w * 0.55, h * 0.1, h * 0.06, 0, 7), g.fill(), box(g, w * 0.36, h * 0.3, w * 0.28, h * 0.13, '#e4dfd2');
  says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', w / 2, h * 0.6, w * 0.78, 'comic', h * 0.14, '#1f1a14'), box(g, w * 0.26, h * 0.72, w * 0.48, 3, '#3a2f1e'), box(g, w * 0.36, h * 0.78, w * 0.28, 3, '#3a2f1e');
};
const chalk = (g, w, h) => { ground(g, w, h, '#1b1c1e'), says(g, 'CRÈME ROYALE', w * 0.42, h * 0.08, w * 0.7, 'slab', h * 0.07, '#d8d6cf'); (g.strokeStyle = '#a9a8a2'), (g.lineWidth = 2); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * (0.12 + 0.4 * (k % 2)), h * (0.2 + 0.08 * k)), g.lineTo(w * (0.4 + 0.42 * (k % 2)), h * (0.19 + 0.08 * k)), g.stroke(); g.beginPath(), g.ellipse(w * 0.75, h * 0.45, w * 0.13, h * 0.06, 0, 0, 7), g.stroke(), g.strokeRect(w * 0.14, h * 0.55, w * 0.2, h * 0.09); };
const kfront = (g, w, h) => { ground(g, w, h, '#141416'), box(g, 0, 0, w, 6, '#b5b3ae'); for (let k = 0; k < 9; k++) { const x = w * (0.06 + 0.11 * k); (g.strokeStyle = '#d9d6cd'), (g.lineWidth = 2), g.beginPath(), g.arc(x, h * 0.55, h * 0.27, 0, 7), g.stroke(), says(g, 'K', x, h * 0.57, h * 0.4, 'plain', h * 0.36, '#d9d6cd'); } };
const scrawl = (g, w, h) => {
  ground(g, w, h, '#b9ab98'); (g.fillStyle = '#978a79'); for (let k = 0; k < 40; k++) g.fillRect((k * 53) % w, (k * 97) % h, 9, 5);
  (g.fillStyle = '#2f8f4a'); for (const [x, y] of [[0.36, 0.42], [0.64, 0.42], [0.5, 0.33]]) g.beginPath(), g.arc(w * x, h * y, w * 0.15, 0, 7), g.fill(); box(g, w * 0.48, h * 0.42, 5, h * 0.12, '#2f8f4a');
  (g.strokeStyle = '#2a2a2c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.2, h * 0.62); for (let k = 0; k < 9; k++) g.lineTo(w * (0.26 + 0.07 * k), h * (0.6 + 0.09 * (k % 2) + 0.012 * k)); g.stroke();
};
const signs = (g, w, h) => {
  ground(g, w, h, '#cfa74a'), box(g, w * 0.03, h * 0.04, w * 0.56, h * 0.24, '#2a211e'), box(g, w * 0.61, h * 0.04, w * 0.34, h * 0.24, '#c2402a'), (g.fillStyle = '#e07b2c'), g.beginPath(), g.arc(w * 0.12, h * 0.14, h * 0.07, 0, 7), g.fill();
  says(g, 'apple', w * 0.33, h * 0.12, w * 0.3, 'plain', h * 0.12, '#f0ece4'), says(g, 'nail studios', w * 0.36, h * 0.22, w * 0.34, 'plain', h * 0.06, '#f0ece4'); for (let k = 0; k < 3; k++) box(g, w * 0.66, h * (0.09 + 0.06 * k), w * 0.22, 4, '#f3d9cf');
  box(g, w * 0.12, h * 0.32, w * 0.8, h * 0.28, '#dcdcd6'), says(g, 'Μ.Ε.Τ.Ε.Κ.', w * 0.5, h * 0.4, w * 0.6, 'plain', h * 0.11, '#3a4048'); for (let k = 0; k < 3; k++) box(g, w * 0.2, h * (0.48 + 0.035 * k), w * 0.62, 3, '#6b7178');
};

const TAN = 0xb9a688, PALE = 0xd8cdb9, BAR = 0xb7ab9a;
const bakery = {
  name: 'thessalonikis-dryopon bakery', at: AT, seed: 7657, levels: 5, gf: 4.1, fh: 3.1, back: 0, first: 1, paint: TAN, slab: [0.2, 0xbdb09a], worn: { T: 0.3, S: 0.55 },
  flats: { rail: 'bars', iron: BAR, cloth: false },
  ring: [[9.7, 22.8, 2], [-3, 17.4, 1], [2, 6.2, 1], [4.4, 5.4, 1], [14.9, 9.8, 0]],
  frames: { S: { wall: 0 }, T: { wall: 1 }, K: { wall: 2 }, D: { wall: 3 } },
  storeys: { 0: [[13.8, 'blind', { tint: 0xc5a896 }]], 1: [[11.6, 'flats'], [12.27, 'blind']], 2: [[2.53, 'flats']], 3: [[0.4, 'blind', { tint: PALE }], [8.2, 'flats', { tint: PALE }], [11.38, 'flats']] },
  plain: [['S', 0, 2.2, -0.8, 4.1, 0, 0xb3a692], ['S', 2.2, null, -0.8, 4.1, 0, 0xc0a583], ['T', 0, 4.7, -0.8, 4.1, 0, 0x6b5a4c], ['T', 4.7, null, -0.8, 4.1, 0, 0xc4b9a5], ['K', 0, null, -0.8, 4.1, 0, 0x6b5a4c], ['D', 0, 6.7, -0.8, 4.1, 0, 0x1d1d20], ['D', 6.7, null, -0.8, 4.1, 0, 0x5a4a3e]],
  panes: [
    ['T', 0.2, 2.4, 0.1, 2.9, 0.05, BIG, BAKERY], ['T', 2.95, 4.65, 0.3, 2.9, 0.05, SHOP, BAKERY], ['T', 4.85, 6.95, 0.1, 2.9, 0.05, BIG, BAKERY], ['T', 7.6, 9.7, 0.3, 2.9, 0.05, BIG, BAKERY], ['T', 10.2, 11, 0, 2.5, 0.05, DOOR],
    ['K', 0.3, 2.25, 0.1, 2.9, 0.05, BIG, BAKERY], ['D', 7, 10.9, 0.1, 2.8, 0.05, BIG, BAKERY, 2], ['D', 0.4, 2.3, 0, 2.5, 0.05, SHOP, BAKERY], ['D', 3.3, 5, 0, 2.5, 0.05, SHOP, BAKERY],
  ],
  boxes: [
    ['T', 9.75, 10.1, -0.8, 2.95, 0, 0.12, 0xb5b0a6], ['T', 11.05, 11.65, -0.8, 4.05, 0, 0.12, 0xb9ad99], ['T', 10.1, 12, 2.95, 3.12, 0, 0.6, 0xc4b9a5], ['T', 10.95, 11.9, 3.2, 3.85, 0.13, 0.5, 0xd2d0c8],
    ['D', 5.2, 6.1, 3.1, 3.75, 0.02, 0.4, 0xd5d5d0], ['D', 6.0, 6.65, 2.5, 3.05, 0.02, 0.4, 0xc9c9c4], ['D', 2.45, 3.15, -0.8, 2.6, 0, 0.08, 0xa39d92],
    ['T', -0.3, 12.2, 16.5, 16.72, 0, 1.1, 0xc7bba5], ['K', -0.3, 2.8, 16.51, 16.71, 0, 1.1, 0xc7bba5], ['D', 0, 11.7, 16.5, 16.72, 0, 1.1, 0xc7bba5],
  ],
  cloths: [['T', 0, 4.65, 3.95, 1.5, 1.15, 0x7fae5a], ['K', 0, 2.5, 3.95, 1.3, 1.15, 0x7fae5a], ['D', 6.8, 11.2, 3.95, 1, 1.1, 0x7fae5a], ['T', 4.8, 10.1, 2.98, 1, 0.4, 0xd9c6ab]],
  boards: [
    ['T', 0, 4.65, 2.82, 3.94, 0, 'green', 0, 'cloth'], ['K', 0, 2.5, 2.82, 3.94, 0, 'greenplain', 0, 'cloth'], ['D', 6.8, 11.2, 2.87, 3.94, 0, 'green', 0, 'cloth'], ['T', 4.8, 10.1, 2.6, 2.97, 0, 'brown', 0, 'cloth'],
    ['T', 4.72, 10.9, 2.98, 3.88, 0.08, 'darlas', 0.3], ['T', 11.7, 12.25, 0, 2.6, 0.04, 'scrawl'],
    ['D', 0.9, 2.7, 2.75, 4.05, 0.32, 'chef', 0.4], ['D', 0.1, 5, 2.5, 2.8, 0.5, 'kfront', 0.1], ['D', 5.25, 6.65, 0.4, 2.4, 0.06, 'chalk', 0.06],
    ['S', 2.25, 5, 0.6, 3.3, 0.05, 'signs'],
  ],
  pictures: { green: [440, 120, stripes('#7fae5a', '#dfe6cf', 'CRÈME ROYALE FAMILY')], greenplain: [240, 110, stripes('#7fae5a', '#dfe6cf')], brown: [420, 40, stripes('#dccbb0', '#a5684c')], darlas: [620, 90, darlas], scrawl: [70, 260, scrawl], chef: [230, 166, chef], kfront: [490, 34, kfront], chalk: [168, 240, chalk], signs: [275, 270, signs] },
  // both stand on the pavement across the street, before the café and the snack bar, but on this side of the edge between two pieces of the map
  street: [['mulberry', 'D', 5.31, 4.66, 1.1], ['mulberry', 'D', 0, 4.5, 1.1]],
  glows: [['T', 3, 1.2, 3, 2.8, 1.9, 1.1], ['T', 7.5, 1.2, 3, 2.6, 1.9, 1.1], ['D', 8.8, 1.1, 3, 2.4, 1.9, 1], ['D', 2.6, 1.1, 2.6, 2, 1.9, 0.8]],
};

const tag = (g, w, h) => { ground(g, w, h, '#78808d'); (g.strokeStyle = '#26272b'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.15), g.lineTo(w * 0.14, h * 0.42), g.lineTo(w * 0.32, h * 0.38), g.lineTo(w * 0.32, h * 0.12), g.moveTo(w * 0.45, h * 0.45), g.lineTo(w * 0.46, h * 0.12), g.lineTo(w * 0.62, h * 0.25), g.lineTo(w * 0.47, h * 0.3), g.moveTo(w * 0.9, h * 0.16), g.lineTo(w * 0.72, h * 0.3), g.lineTo(w * 0.92, h * 0.44), g.moveTo(w * 0.3, h * 0.6), g.lineTo(w * 0.32, h * 0.9), g.moveTo(w * 0.5, h * 0.62), g.lineTo(w * 0.7, h * 0.66), g.lineTo(w * 0.55, h * 0.75), g.lineTo(w * 0.7, h * 0.86), g.lineTo(w * 0.48, h * 0.92), g.stroke(); };
const SLATE = 0x8a93a1, COAL = 0x34353d;
const slate = {
  name: 'thessalonikis-dryopon slate', at: AT, seed: 22981, levels: 2, gf: 3.9, fh: 3.5, back: 0, first: 9, paint: SLATE, slab: [0.2, COAL],
  ring: [[11.9, -14.8, 1], [16.4, -24.6, 0], [25.5, -20.4, 2], [20.9, -10.6, 0]],
  frames: { B: { wall: 0 } }, storeys: { 0: [[10.78, 'blind']] },
  plain: [['B', 0, null, -0.8, 3.9, 0, SLATE]],
  panes: [['B', 0.85, 2.6, 0.35, 2.75, 0.05, SHOP, SMALL], ['B', 5.4, 7.2, 0.35, 2.75, 0.05, SHOP, SMALL], ['B', 0.5, 8.3, 4.2, 6.7, 0.04, WINDOW, 0, 3, 1]],
  boxes: [
    ['B', 3.55, 4.7, 0.35, 2.65, 0, 0.04, 0x4a4b54], ['B', 3.1, 4.95, -0.8, 0.12, 0, 0.75, 0x9a6650], ['B', 3.3, 4.85, 0.1, 0.24, 0, 0.5, 0x9a6650], ['B', 3.5, 4.75, 0.22, 0.37, 0, 0.28, 0x9a6650],
    ['B', 8.95, 9.85, -0.8, 2.6, 0, 0.04, 0x25262b], ['B', 0.8, 2.65, 0.25, 0.35, 0, 0.12, 0xd4d5d6], ['B', 5.35, 7.25, 0.25, 0.35, 0, 0.12, 0xd4d5d6],
    ['B', 0, 8.8, 3.55, 4.15, 0, 1.15, COAL], ['B', 0, 8.8, 7.3, 7.95, 0, 1.15, COAL], ['B', 9.05, 10.15, 4.7, 6.4, 0, 0.05, 0x3b3d45],
    ...[0.35, 3.1, 4.9, 7.75].map((u) => ['B', u, u + 0.25, 2.2, 2.3, 0, 0.15, 0x222327]),
  ],
  rails: [['B', 0.03, 8.77, 4.15, 0.85, 1.1, 'glass', 0xa9bcc2], ['B', 0.03, 8.77, 7.95, 0.8, 1.1, 'glass', 0xb7cace]],
  cloths: [['B', 0.05, 4.35, 7.25, 1.5, 1.35, 0xc6c7ca], ['B', 4.45, 8.75, 7.25, 1.5, 1.35, 0xc6c7ca]],
  boards: [['B', 7.5, 8.4, 0.7, 1.75, 0.03, 'tag']],
  pictures: { tag: [100, 116, tag] },
};

const ivy = (g, w, h) => { ground(g, w, h, '#2c3527'); for (let k = 0; k < 520; k++) box(g, (k * 71) % w, (k * 37 + ((k * k) % 13)) % h, 7, 4, ['#46543a', '#232a1f', '#5d6b4b', '#39452f'][k % 4]); };
const express = (g, w, h) => { ground(g, w, h, '#1f261c'), (g.fillStyle = '#d9d2c2'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#6b1f27'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.42, 0, 0.45, Math.PI - 0.45), g.fill(), says(g, 'EXPRESS', w / 2, h * 0.47, w * 0.74, 'slab', h * 0.19, '#3a2a26'); };
const flag = (g, w, h) => { ground(g, w, h, '#ded9d4'), box(g, 0, h * 0.8, w, h * 0.2, '#8a1f2c'), g.save(), g.translate(w * 0.5, h * 0.42), g.rotate(-Math.PI / 2), says(g, 'EXPRESS', 0, 0, h * 0.62, 'slab', w * 0.62, '#4a2329'), g.restore(); };
const snack = {
  name: 'thessalonikis-dryopon express', at: AT, seed: 22973, levels: 1, gf: 4.4, fh: 3, back: 0, first: 9, paint: 0xcfc6b4, slab: [0.2, 0xbdb5a5],
  ring: [[22.1, 7.1, 1], [17, 4.7, 0], [20.5, -2.8, 2], [25.5, -0.4, 0]],
  frames: { E: { wall: 0 } }, storeys: {},
  plain: [['E', 0, null, -0.8, 4.4, 0, 0xc9c1b0]],
  panes: [['E', 0.6, 2.7, 0, 2.6, 0.05, SHOP, CAFE], ['E', 3, 5.1, 0.6, 2.6, 0.05, SHOP, SMALL]],
  boxes: [['E', 0.05, 5.6, 3.3, 4.35, 0, 0.7, 0x2c3527], ['E', 0.4, 5.3, 2.65, 3.25, 0, 0.1, 0x4a2026]],
  boards: [['E', 0.05, 5.6, 3.3, 4.35, 0.73, 'ivy'], ['E', 0.9, 2.5, 3.15, 4.5, 0.8, 'express', 0.35], ['E', 4.6, 5.2, 0.3, 2.7, 0.6, 'flag']],
  pictures: { ivy: [440, 84, ivy], express: [170, 144, express], flag: [66, 264, flag] },
  glows: [['E', 2, 1.1, 2.6, 2, 1.9, 0.9]],
  street: [['planter', 'E', 2.85, 0.5], ['planter', 'E', 5.45, 0.5]],
};

const toysign = (g, w, h) => { ground(g, w, h, '#2f7f89'); (g.strokeStyle = '#2478a5'), (g.lineWidth = 7), g.beginPath(), g.ellipse(w * 0.46, h * 0.48, w * 0.14, h * 0.34, 0, 0, 7), g.stroke(); (g.lineWidth = 3), (g.strokeStyle = '#8fd0d8'), g.beginPath(), g.moveTo(w * 0.38, h * 0.5); for (let k = 0; k < 7; k++) g.lineTo(w * (0.4 + 0.02 * k), h * (k % 2 ? 0.36 : 0.6)); g.stroke(); };
const nails = (g, w, h) => { ground(g, w, h, '#5b3f86'), box(g, 0, 0, w, h * 0.55, '#d9b9d6'), says(g, 'Nails & more', w * 0.58, h * 0.29, w * 0.72, 'brush', h * 0.36, '#47306e'); for (const [x, y] of [[0.08, 0.3], [0.14, 0.55], [0.07, 0.75]]) (g.fillStyle = '#c75fa5'), g.beginPath(), g.arc(w * x, h * y, h * 0.12, 0, 7), g.fill(); for (let k = 0; k < 2; k++) box(g, w * 0.36, h * (0.66 + 0.15 * k), w * 0.5, 3, '#e8def0'); };
const PINK = 0xc096b0, CREAM = 0xd3cdc2, SAND = 0xa89684;
const toys = {
  name: 'thessalonikis-dryopon toys', at: AT, seed: 22974, levels: 2, gf: 4.6, fh: 3.7, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xc9c3b8],
  ring: [[38.5, 0.7, 1], [33.1, 12.2, 1], [22.1, 7.1, 0], [26.3, -2, 2], [28.5, -1, 2], [29.7, -3.4, 0]],
  frames: { C: { wall: 0 }, N: { wall: 1 } }, storeys: { 0: [[12.7, 'blind']], 1: [[12.12, 'blind']] },
  plain: [['N', 0, 7.3, -0.8, 4.6, 0, 0xc8c4bb], ['N', 7.3, 11.4, -0.8, 4.6, 0, PINK], ['N', 11.4, null, -0.8, 4.6, 0, 0xb9b4ab], ['C', 0, 3, -0.8, 4.6, 0, PINK], ['C', 3, null, -0.8, 4.6, 0, 0xc8c4bb]],
  panes: [['N', 2.35, 3.8, 0.2, 2.5, 0.05, SHOP, CLOTHES], ['N', 4.4, 7.1, 0.2, 2.5, 0.05, BIG, CLOTHES], ['N', 7.75, 10.85, 0.15, 2.9, 0.05, BIG, SMALL], ['C', 0.5, 2.5, 0.2, 2.9, 0.05, BIG, SMALL], ['N', 0.8, 5.6, 4.9, 7.2, 0.04, WINDOW, 0, 2, 1], ['N', 6.8, 11.4, 4.9, 7.2, 0.04, WINDOW, 0, 2, 1], ['C', 1, 11, 4.9, 7.2, 0.04, WINDOW, 0, 4, 1]],
  boxes: [
    ['N', 0, 12.12, 4.55, 4.85, 0, 1.1, CREAM], ['N', 0, 6.3, 4.85, 5.85, 0.98, 1.1, CREAM], ['C', -1.1, 12.7, 4.56, 4.84, 0, 1.1, CREAM],
    ['N', 6.3, 12.12, 8.3, 9.8, 0, 1.1, 0xdedbd4], ['C', -1.1, 5, 8.31, 9.79, 0, 1.1, 0xdedbd4], ['N', 1.4, 7.2, 2.5, 2.7, 0, 0.25, 0xdedbd4],
  ],
  rails: [['N', 6.3, 12.1, 4.85, 0.95, 1.05, 'bars', 0x8d8a85], ['C', 0, 12.7, 4.85, 0.95, 1.05, 'bars', 0x8d8a85]],
  cloths: [['N', 6.3, 12.1, 8.2, 1.7, 2, SAND], ['N', 0, 6.2, 7.6, 1.9, 0.9, SAND], ['C', 0.3, 5, 8.2, 1.7, 2, SAND]],
  boards: [['N', 1.45, 7.25, 2.72, 4.4, 0.08, 'toysign', 0.12], ['N', 8.1, 10.2, 3, 3.95, 0.08, 'nails', 0.35], ['N', 6.7, 7.35, 2.15, 2.7, 0.3, 'red', 0.3]],
  pictures: { toysign: [500, 145, toysign], nails: [230, 104, nails], red: plate(72, 60, '#c3202c', [['~~~', 0.5, 'brush', 30, '#f4e9e4']]) },
  glows: [['N', 4.8, 1.1, 3, 2.6, 1.9, 1], ['N', 9.3, 1.1, 2.8, 2.4, 1.9, 1]],
  street: [['orange', 'N', 8.6, 1.4, 0.55]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_30': { 22982: coffee, 22981: slate, 22973: snack, 22974: toys }, '8_30': { 7657: bakery } };
