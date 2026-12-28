// Πλατεία Κυψέλης with Καλογερά. Measured on Mapillary 734016861035055, 105222992246784, 151410150828579, 116656597797374, 617846156582490 and 1238963443589966 (July 2022),
// and on 425978085668175, 432149635416013, 478201767419072, 709249810399461, 822835012026218 and 163940459417708 (February 2022, trees bare).
// The fronts to the square stand up to 2 m further back in the photos than on the map, so widths there are shared out over the wall of the map.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, WINDOW, ground, says } from './draw.js';

const AT = [573, -2993];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const lines = (col, dark, step, thick) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, thick); };
/** Strokes where the photo shows writing that cannot be read. */
const scrawl = (g, x, y, w, size, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w - size * 0.5; a += size * 0.75) g.fillRect(a, y - size * 0.4 * (0.6 + 0.4 * r()), size * 0.5, size * (0.5 + 0.3 * r())); };

const POST = '#1f3f7f';
function post(g, w, h) {
  ground(g, w, h, POST), (g.fillStyle = '#2f6fb5'), g.fillRect(0, h * 0.9, w, h * 0.1);
  (g.fillStyle = '#e9c52f'), g.fillRect(w * 0.02, h * 0.18, h * 0.8, h * 0.62), (g.fillStyle = POST), g.beginPath(), g.moveTo(w * 0.02 + h * 0.1, h * 0.65), g.lineTo(w * 0.02 + h * 0.7, h * 0.3), g.lineTo(w * 0.02 + h * 0.45, h * 0.7), g.fill();
  says(g, 'Ελληνικά Ταχυδρομεία', w * 0.45, h * 0.48, w * 0.46, 'plain', h * 0.56, '#eef1f4'), says(g, 'Hellenic Post', w * 0.8, h * 0.52, w * 0.2, 'plain', h * 0.36, '#d9b64a');
}
function postPane(g, w, h) {
  ground(g, w, h, '#4b5a5e'), (g.fillStyle = '#29343a'), g.fillRect(0, 0, w, h * 0.72), (g.fillStyle = '#2f7fb4'), g.fillRect(0, h * 0.1, w, h * 0.06), g.fillRect(0, h * 0.72, w, h * 0.06), (g.fillStyle = '#c9b894'), g.fillRect(0, h * 0.78, w, h * 0.22);
  (g.fillStyle = '#7fc0dc'), g.fillRect(w * 0.06, h * 0.14, w * 0.3, h * 0.6), scrawl(g, w * 0.09, h * 0.25, w * 0.24, h * 0.07, '#f2f6f7', 5), (g.fillStyle = '#3b8fc0'), g.fillRect(w * 0.09, h * 0.45, w * 0.24, h * 0.18);
  (g.fillStyle = '#d5dadb'), g.fillRect(w * 0.62, h * 0.24, w * 0.14, h * 0.3), (g.fillStyle = 'rgba(210,225,230,.14)'), g.fillRect(w * 0.42, 0, w * 0.16, h);
}
/** Glass with film on its lower half and two stripes above it, as all along Καλογερά. */
function frosted(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6c6b'), f.addColorStop(1, '#2f3938'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#34465a'), g.fillRect(w * 0.12, h * 0.36, w * 0.4, h * 0.2);
  (g.fillStyle = '#93a7a2'), g.fillRect(0, h * 0.42, w, h * 0.06), g.fillRect(0, h * 0.52, w, h * 0.06), g.fillRect(0, h * 0.63, w, h * 0.37), (g.fillStyle = 'rgba(215,230,228,.12)'), g.fillRect(w * 0.2, 0, w * 0.2, h);
}
function snacks(g, w, h) {
  ground(g, w, h, '#1f1d1c'); const r = dice(9), bags = ['#8e3a30', '#a88436', '#3b5275', '#a39d8e', '#94552f', '#4a6a4c'];
  for (let y = 0; y < 5; y++) { (g.fillStyle = '#b9b6ae'), g.fillRect(0, h * (0.2 * y + 0.18), w, 4); for (let x = 0; x < 13; x++) (g.fillStyle = bags[Math.floor(r() * 6)]), g.fillRect((w * (x + 0.12)) / 13, h * (0.2 * y + 0.05), w / 17, h * 0.13); }
}
function snackBoard(g, w, h) { ground(g, w, h, '#d9741f'), (g.fillStyle = '#eda93a'), g.beginPath(), g.moveTo(w * 0.2, h * 0.3), g.lineTo(w * 0.5, h * 0.25), g.lineTo(w * 0.38, h * 0.75), g.fill(), says(g, 'SNACKS', w * 0.74, h * 0.42, w * 0.42, 'plain', h * 0.17, '#f6ecd6'), scrawl(g, w * 0.58, h * 0.64, w * 0.3, h * 0.14, '#f6ecd6', 3); }
function centre(g, w, h) {
  ground(g, w, h, '#25427e'), (g.fillStyle = '#e8ebee'), g.fillRect(w * 0.02, h * 0.08, h * 0.7, h * 0.84), (g.strokeStyle = '#25427e'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.02 + h * 0.35, h * 0.2), g.lineTo(w * 0.02 + h * 0.35, h * 0.82), g.moveTo(w * 0.02 + h * 0.18, h * 0.25), g.lineTo(w * 0.02 + h * 0.52, h * 0.25), g.stroke();
  says(g, 'ΚΕΝΤΡΟ', w * 0.38, h * 0.28, w * 0.34, 'plain', h * 0.38, '#f3f5f7'), (g.fillStyle = '#e7dfc8'), g.fillRect(w * 0.22, h * 0.5, w * 0.76, h * 0.18), scrawl(g, w * 0.24, h * 0.6, w * 0.7, h * 0.13, '#a2542a', 7), scrawl(g, w * 0.24, h * 0.84, w * 0.6, h * 0.14, '#dfe5ec', 8);
}
function culture(g, w, h) { ground(g, w, h, '#dcdcd8'), (g.fillStyle = '#2b3568'), g.fillRect(0, 0, w, h * 0.28), scrawl(g, w * 0.1, h * 0.4, w * 0.8, h * 0.07, '#2b3568', 4), says(g, 'ΠΟΛΙΤΙΣΤΙΚΟ', w / 2, h * 0.6, w * 0.86, 'plain', h * 0.11, '#a8433c'), says(g, 'ΚΕΝΤΡΟ', w / 2, h * 0.75, w * 0.7, 'plain', h * 0.11, '#a8433c'); }

const PALE = 0xd2c9b5, FRAME = 0x4c4541, WHITE = 0xdedbd2;
const bays = [0, 1, 2, 3, 4, 5, 6].map((k) => 0.1 + 2.8 * k);
const postHouse = {
  name: 'kypselis-kalogera post', at: AT, seed: 30430, levels: 6, gf: 5.6, fh: 3, back: 0, first: 1, sun: true, paint: PALE, slab: [0.42, WHITE],
  flats: { rail: 'glass', iron: 0x9aa5a6, cloth: false },
  ring: [[6.8, 14.8, 0], [-6.9, 30.4, 2], [-8.7, 29, 2], [-9.4, 29.6, 2], [-15.1, 24.7, 1], [-1.9, 6.7, 1]],
  frames: { P: { wall: 5 }, K: { wall: 4 }, C: { wall: 3 } },
  storeys: { 5: [[0.9, 'blind'], [11.9, 'flats']], 4: [[3, 'blind'], [12.6, 'flats'], [22.32, 'flats']], 3: [[7.52, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.6, 0, PALE], ['K', 0, null, -0.8, 5.6, 0, 0xb9b3a8], ['C', 0, null, -0.8, 5.6, 0, 0x8f8f92, 0.4]],
  panes: [['P', 6.7, 8.6, 0.05, 2.75, 0.05, DOOR], ['P', 3.6, 6.4, 3.45, 4.6, 0.05, BIG, OFFICE, 2], ['P', 6.6, 11.7, 3.45, 4.6, 0.05, BIG, OFFICE, 3], ['K', 0.1, 19.7, 4.5, 5.45, 0.05, BIG, OFFICE, 7], ['K', 20.2, 21.8, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[3.35, 6.42, 8.65, 11.62].map((u) => ['P', u, u + 0.27, -0.8, 4.65, 0, 0.14, 0xb5b1a6]), ['P', 3.35, 11.89, 4.6, 4.8, 0, 0.16, 0x8f9390], ['P', 3.35, 6.6, -0.8, 0.3, 0, 0.12, 0xa9a598], ['P', 8.7, 11.89, -0.8, 0.3, 0, 0.12, 0xa9a598],
    ...[...bays, 19.7].map((u) => ['K', u - 0.09, u + 0.09, -0.8, 5.5, 0, 0.18, FRAME]), ['K', 0, 19.8, 4.2, 4.5, 0, 0.12, FRAME], ['K', 0, 19.8, 5.42, 5.6, 0, 0.12, FRAME], ['K', 0, 19.8, -0.8, 0.35, 0, 0.22, 0x8d8880],
    ['P', 4.75, 5.25, 1, 2, 0.14, 0.5, 0xe6b91d], ['P', 5.35, 5.85, 1, 2, 0.14, 0.5, 0xe6b91d], ['P', 4.76, 5.84, 1.55, 1.68, 0.5, 0.52, 0x2a4b86],
    ['P', 0.1, 3.3, 3.75, 4.35, 0, 0.5, 0xbfc7c4], ['P', 3.2, 3.3, 0, 2.6, 0.1, 2.1, 0x8b2420],
    ['C', 0, 7.4, 4.35, 4.5, 0, 0.9, 0x9b9a96], ...[0.4, 2, 3.6, 5.2].map((u) => ['C', u, u + 1.1, 4.5, 5.5, 0.15, 0.7, 0xcfcdc4]),
  ],
  rails: [['C', 0.3, 7.2, 0, 1, 1.4, 'bars', 0x2b2d3c]],
  cloths: [['P', -0.2, 3.35, 3.75, 2.4, 1.2, 0xe6e5e0]],
  boards: [['P', 3.35, 11.88, 2.85, 3.42, 0.2, 'post', 0.35], ['P', 9, 11.6, 0.3, 2.8, 0.06, 'postPane', 0.12], ['P', 3.65, 6.4, 0.3, 2.8, 0.06, 'postPane', 0.12],
    ['P', 0.1, 3.15, 0, 2.6, 0.08, 'snacks', 0.3], ['P', 3.4, 4.6, 0.7, 2.1, 0.3, 'snackBoard'], ['P', 3.2, 6.6, 12, 12.9, 1.75, 'centre', 0.15],
    ...bays.map((u) => ['K', u + 0.1, u + 2.7, 0.35, 4.2, 0.06, 'frosted', 0.06]), ['C', 1, 2.3, 1.9, 3.5, 0.05, 'culture']],
  pictures: { post: [700, 56, post], postPane: [230, 220, postPane], snacks: [330, 280, snacks], snackBoard: [140, 160, snackBoard], centre: [306, 81, centre], frosted: [200, 296, frosted], culture: [110, 136, culture] },
  glows: [['P', 1.6, 1.3, 2.8, 2.4, 2, 1], ['P', 7.7, 1.2, 2.8, 1.8, 2, 0.7]],
  street: [['clear', 'P', 0.3, 3, 1.5, 'tree'], ['clear', 'P', 0.4, 10.2, 1.5, 'tree'], ['clear', 'P', 7.9, 10.1, 1.5, 'tree'], ['mulberry', 'P', 9.4, 3, 1.25], ['mulberry', 'P', 0.5, 10.3, 1], ['mulberry', 'P', 5.4, 10.3, 0.95], ['mulberry', 'P', 10.3, 10.3, 1]],
};

const sign = (text) => (g, w, h) => { ground(g, w, h, '#3b3d40'), says(g, text, w / 2, h * 0.54, w * 0.88, 'plain', h * 0.6, '#f1f2f0', 800); };
function photoYellow(g, w, h) { ground(g, w, h, '#d9b321'), (g.fillStyle = '#9c2430'), g.fillRect(0, 0, w, h * 0.26), says(g, 'ΕΜΦΑΝΙΣΕΙΣ', w / 2, h * 0.08, w * 0.9, 'plain', h * 0.11, '#e8c84a'), says(g, 'ΦΙΛΜΣ', w / 2, h * 0.19, w * 0.6, 'plain', h * 0.11, '#e8c84a'); ['KODAK', 'AGFA', 'FUJI'].forEach((t, k) => says(g, t, w / 2, h * (0.4 + 0.2 * k), w * 0.7, 'plain', h * 0.15, '#2a2620')); }
function photoBlue(g, w, h) { ground(g, w, h, '#22458c'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w / 2, h * 0.12, w * 0.84, 'plain', h * 0.11, '#eceff2'), says(g, 'ΦΩΤ. ΤΑΥΤΟΤΗΤΩΝ', w / 2, h * 0.68, w * 0.86, 'plain', h * 0.09, '#dfe5ee'), says(g, 'ΔΙΑΒΑΤΗΡΙΩΝ', w / 2, h * 0.82, w * 0.7, 'plain', h * 0.09, '#dfe5ee'); for (let k = 0; k < 6; k++) (g.fillStyle = '#dfe5ee'), g.beginPath(), g.arc(w * 0.06, h * (0.22 + 0.11 * k), 3, 0, 7), g.fill(); }
function fuji(g, w, h) { ground(g, w, h, '#1f9355'), (g.fillStyle = '#eceeea'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.5, 0), g.lineTo(0, h * 0.8), g.fill(), (g.fillStyle = '#c23230'), g.fillRect(w * 0.08, h * 0.12, w * 0.18, h * 0.3), says(g, 'FUJIFILM', w * 0.58, h * 0.72, w * 0.76, 'plain', h * 0.24, '#f2f4f0'); }
function paris(g, w, h) { ground(g, w, h, '#17171a'), (g.fillStyle = '#b98c86'), g.beginPath(), g.arc(w * 0.12, h * 0.3, h * 0.09, 0, 7), g.arc(w * 0.13, h * 0.62, h * 0.08, 0, 7), g.fill(), says(g, 'Parfums', w * 0.45, h * 0.28, w * 0.5, 'slab', h * 0.24, '#d8d3cd'), says(g, 'de PARIS', w * 0.6, h * 0.56, w * 0.66, 'slab', h * 0.26, '#d8d3cd'), scrawl(g, w * 0.08, h * 0.84, w * 0.84, h * 0.1, '#a9a49e', 6); }
function perfume(g, w, h) { ground(g, w, h, '#33302f'); const r = dice(21); for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) (g.fillStyle = ['#c9a9a0', '#d8d0c0', '#8e5b62', '#a8b4bb'][Math.floor(r() * 4)]), g.fillRect(w * (0.05 + 0.055 * x), h * (0.16 + 0.15 * y), w * 0.035, h * 0.08); (g.strokeStyle = '#d9d9d4'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), g.strokeRect(w * 0.58, h * 0.03, w * 0.39, h * 0.94), g.beginPath(), g.moveTo(w * 0.58, h * 0.55), g.lineTo(w * 0.97, h * 0.55), g.stroke(); }
function counter(g, w, h) { ground(g, w, h, '#1c1a19'), (g.fillStyle = '#c86a24'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#9fa9a8'), g.fillRect(w * 0.04, h * 0.5, w * 0.92, h * 0.27), (g.fillStyle = '#d8b06a'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.07 + 0.1 * k), h * 0.62, w * 0.07, h * 0.09); (g.fillStyle = '#fff3d2'); for (const x of [0.25, 0.4, 0.62]) g.beginPath(), g.arc(w * x, h * 0.22, 5, 0, 7), g.fill(); (g.fillStyle = '#d8d5cc'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h); }
function redShop(g, w, h) { ground(g, w, h, '#b01f22'), (g.fillStyle = '#2a1515'), g.fillRect(w * 0.08, h * 0.3, w * 0.36, h * 0.68), g.fillRect(w * 0.54, h * 0.3, w * 0.38, h * 0.36); for (let k = 0; k < 3; k++) scrawl(g, w * 0.56, h * (0.74 + 0.08 * k), w * 0.34, h * 0.05, '#d79a94', 11 + k); scrawl(g, w * 0.12, h * 0.15, w * 0.76, h * 0.12, '#d79a94', 15); }

const CREAM = 0xd8ceb0, BLACK = 0x26272a, LIME = 0x62d61e;
const cross = (f, u, y, r, o) => [[f, u - r * 0.27, u + r * 0.27, y - r, y + r, o, o + 0.14, LIME], [f, u - r, u + r, y - r * 0.27, y + r * 0.27, o + 0.02, o + 0.12, LIME]];
const pharmacy = {
  name: 'kypselis-kalogera pharmacy', at: AT, seed: 25548, levels: 7, gf: 4.9, fh: 3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.34, 0xe6e3da],
  flats: { rail: 'bars', iron: 0xd4d3ce, cloth: false },
  ring: [[-5.7, 3.7, 1], [-15.6, 16.7, 2], [-19.4, 13.7, 2], [-18.7, 13, 2], [-22.8, 9.7, 1], [-25.2, 12.4, 2], [-23.4, 14.1, 1], [-26.5, 17.7, 0], [-31.3, 13.5, 2], [-30.8, 12.7, 2], [-32.5, 11.2, 2], [-33.1, 11.9, 0], [-39.5, 6.4, 2], [-23.7, -12.5, 1]],
  frames: { K: { wall: 0 }, G: { wall: 1 }, H: { wall: 3 }, Y: { wall: 4 }, Z: { wall: 6 }, S: { wall: 13 } },
  storeys: { 0: [[8.2, 'flats'], [16.32, 'flats']], 13: [[8, 'flats'], [16.1, 'flats'], [24.22, 'flats']], 1: [[4.84, 'flats']] },
  plain: [['K', 0, 9.2, -0.8, 4.9, 0, 0xb3ab98], ['K', 9.2, null, -0.8, 4.9, 0, BLACK], ['S', 0, 7.4, -0.8, 4.9, 0, BLACK], ['S', 7.4, null, -0.8, 4.9, 0, 0xbdb7aa], ...['G', 'H', 'Y', 'Z'].map((f) => [f, 0, null, -0.8, 4.9, 0, 0xd5c9a4, 0.3])],
  panes: [['K', 6.6, 8.3, 0, 2.6, 0.05, DOOR], ['K', 4.2, 5.6, 2.9, 4.5, 0.04, WINDOW, 0, 1, 1], ['G', 0.1, 1.5, 2.9, 4.4, 0.04, WINDOW, 0, 1, 1], ['H', 0.4, 2, 3, 4.4, 0.04, WINDOW, 0, 1, 1],
    ['K', 11.5, 15.8, 0.2, 2.1, 0.05, BIG, PHARMACY, 3], ['S', 10.15, 12.05, 0, 2.8, 0.05, DOOR], ['S', 15.2, 19.4, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['S', 19.8, 23.9, 0.1, 2.9, 0.05, BIG, CAFE, 3]],
  boxes: [
    ['K', 9.3, 11.2, 3, 4.85, 0, 0.55, BLACK], ['K', 11.4, 16, 2.15, 2.95, 0, 0.45, 0x3b3d40], ['S', 0.75, 5, 2.15, 2.95, 0, 0.3, 0x3b3d40],
    ...cross('S', 0.45, 3.7, 1.15, 0.36), ['K', 10.2, 10.34, 0.95, 2.85, 0.45, 0.95, LIME], ['K', 10.21, 10.33, 1.65, 2.15, 0.08, 1.32, LIME], ...cross('S', 6.3, 4.2, 0.4, 2),
    ['S', 6.27, 6.33, 4.18, 4.24, 0, 2, BLACK], ['S', 5, 7.35, 2.7, 3.95, 0, 0.12, 0x17171a], ['S', 7.7, 9.8, 2.75, 2.95, 0, 0.5, 0xc9c6bd],
    ...[7.4, 9.85, 12.1, 14.85, 19.45, 23.94].map((u) => ['S', u, u + 0.27, -0.8, 4.85, 0, 0.12, 0xd5d1c6]), ['S', 8, 8.9, 3.9, 4.5, 0.1, 0.45, 0xd6d6d0],
    ['K', 0.5, 0.95, 3.55, 4.05, 0, 0.55, 0xe9e6df], ['K', 0.47, 0.98, 3.55, 3.7, 0, 0.58, 0xb3262b], ['G', 2.1, 2.22, -0.8, 3.7, 2, 2.12, 0x201f20], ['G', 2.1, 3.7, 3.6, 3.72, 2, 2.12, 0x201f20],
    ['G', 0.1, 1.5, 0.3, 1.7, 0, 0.04, 0x3b3b38], ['H', 3.4, 5, 0.3, 1.7, 0, 0.04, 0x3b3b38],
  ],
  rails: [['G', 0, 4.5, 0, 1.2, 2.3, 'bars', 0x222224]],
  boards: [['K', 11.45, 15.95, 2.2, 2.9, 0.47, 'pharmacyEn', 0.55], ['S', 0.8, 4.95, 2.2, 2.9, 0.32, 'pharmacyGr', 0.55], ['S', 5, 7.35, 2.72, 3.93, 0.15, 'paris', 0.25],
    ['S', 0.1, 5, 2.97, 4.88, 0.06, 'slats'], ['K', 11.25, 16.2, 2.97, 4.88, 0.06, 'slats'], ['K', 9.32, 11.18, 3.02, 4.83, 0.57, 'slats'], ['K', 9.25, 11.3, 0, 2.95, 0.06, 'slats'], ['S', 5, 7.35, 3.97, 4.88, 0.06, 'slats'], ['S', 10.2, 12, 3.1, 4.8, 0.06, 'slats'], ['S', 12.4, 14.8, 3.1, 4.8, 0.06, 'slats'],
    ['S', 0.9, 4.9, 0, 2.12, 0.06, 'shutter'], ['S', 5.05, 7.3, 0, 2.68, 0.06, 'perfume', 0.35], ['S', 7.7, 9.8, 0, 2.7, 0.06, 'counter', 0.4], ['S', 12.4, 14.8, 0, 2.95, 0.06, 'red', 0.3],
    ['K', 0.15, 1.75, 0.9, 2.6, 0.06, 'yellow'], ['K', 1.8, 3.7, 0.9, 2.6, 0.06, 'blue'], ['G', 2.35, 3.6, 2.75, 3.5, 2.08, 'fuji', 0.3]],
  pictures: { pharmacyEn: [450, 70, sign('PHARMACY')], pharmacyGr: [420, 70, sign('ΦΑΡΜΑΚΕΙΟ')], paris: [260, 134, paris], slats: [64, 180, lines('#34363a', '#131416', 12, 6)], shutter: [200, 106, lines('#5f6266', '#3f4246', 6, 2)], perfume: [230, 270, perfume], counter: [210, 260, counter], red: [230, 280, redShop], yellow: [180, 190, photoYellow], blue: [210, 190, photoBlue], fuji: [150, 90, fuji] },
  glows: [['S', 2.6, 1.3, 3.2, 3, 2.2, 1.1], ['K', 13.6, 1.2, 3, 3, 2, 1], ['S', 8.8, 1.2, 2.4, 1.8, 2, 1], ['S', 17.4, 1.3, 3, 2.6, 2, 1]],
  street: [['clear', 'S', 1.3, 10, 2.5, 'tree'], ['clear', 'S', 7.4, 10.5, 1.5, 'tree'], ...[2.5, 7.2, 12, 16.8, 21.6].map((u, k) => ['mulberry', 'S', u, 10.2, k % 2 ? 0.95 : 1.05]), ['clear', 'S', 22.5, 3.4, 1.5, 'tree'], ['mulberry', 'S', 5.9, 3, 1.25], ['mulberry', 'S', 10.6, 3, 1.1], ['mulberry', 'S', 14.6, 3, 1.3], ['mulberry', 'S', 19.6, 3, 1.3], ['bush', 'H', 1.2, 1.2, 1.1], ['bush', 'H', 3.4, 1.3, 0.9]],
};

function island(g, w, h) { ground(g, w, h, '#201f1f'), (g.fillStyle = '#e3a51d'); for (const [x, y, a] of [[0.05, 0.35, 0.5], [0.1, 0.3, -0.5], [0.075, 0.68, 0]]) g.beginPath(), g.ellipse(w * x, h * y, h * 0.27, h * 0.15, a, 0, 7), g.fill(); says(g, 'COFFEE ISLAND', w * 0.57, h * 0.52, w * 0.76, 'plain', h * 0.62, '#eeece6', 800); }
function epilekton(g, w, h) { ground(g, w, h, '#3f7d28'), (g.strokeStyle = '#7fb04e'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10), says(g, 'ΕΠΙΛΕΚΤΟΝ', w / 2, h * 0.45, w * 0.86, 'slab', h * 0.52, '#e8703f'), says(g, 'ΚΑΦΕ', w / 2, h * 0.8, w * 0.3, 'slab', h * 0.2, '#e8703f'); }
function inside(g, w, h) { ground(g, w, h, '#1b1918'), (g.fillStyle = '#3a322c'), g.fillRect(w * 0.04, h * 0.62, w * 0.5, h * 0.36), (g.fillStyle = '#b8341f'), g.fillRect(w * 0.56, h * 0.25, w * 0.1, h * 0.72), (g.fillStyle = '#2f5a35'), g.fillRect(w * 0.67, h * 0.25, w * 0.05, h * 0.72), (g.fillStyle = '#ffdf9c'); for (const x of [0.12, 0.27, 0.42, 0.82]) g.beginPath(), g.arc(w * x, h * 0.2, 5, 0, 7), g.fill(); (g.fillStyle = '#6d6a66'), g.fillRect(w * 0.76, h * 0.12, 5, h * 0.88); }
function neon(g, w, h) { ground(g, w, h, '#2a1c17'), scrawl(g, w * 0.08, h * 0.52, w * 0.84, h * 0.5, '#e0402f', 19); }
function notices(g, w, h) { ground(g, w, h, '#2b2a27'), (g.fillStyle = '#b9ab8e'); for (const x of [0, 0.32, 0.64, 0.96]) g.fillRect(w * x, 0, w * 0.04, h); g.fillRect(0, h * 0.94, w, h * 0.06); for (const [x, y, c] of [[0.09, 0.3, '#e9e6dc'], [0.2, 0.42, '#d8c04a'], [0.42, 0.34, '#e9e6dc'], [0.72, 0.3, '#d94f35'], [0.82, 0.5, '#e9e6dc'], [0.72, 0.55, '#dfe3e4']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.08, h * 0.14); }
function cafeDoor(g, w, h) { ground(g, w, h, '#191715'), (g.fillStyle = '#a7a39a'); for (let y = 0; y < h * 0.2; y += 6) g.fillRect(0, y, w, 4); (g.fillStyle = '#d9762c'), g.fillRect(0, h * 0.2, w * 0.13, h * 0.8), (g.fillStyle = '#cfd6a8'), g.fillRect(w * 0.02, h * 0.42, w * 0.09, h * 0.36), (g.fillStyle = '#7f8687'), g.fillRect(w * 0.5, h * 0.66, w * 0.34, h * 0.24), (g.fillStyle = '#ffe2a6'), g.fillRect(w * 0.3, h * 0.3, w * 0.4, 5); }
function stone(g, w, h) { ground(g, w, h, '#77736d'); const r = dice(31); for (let y = 0; y < h; y += 9) for (let x = (y % 2) * 8; x < w; x += 18) (g.fillStyle = ['#9d9993', '#8a857d', '#b0aca5', '#6d6962'][Math.floor(r() * 4)]), g.fillRect(x, y, 16, 7); }

const GREY = 0xd3d0c8;
const coffee = {
  name: 'kypselis-kalogera coffee', at: AT, seed: 30429, levels: 5, gf: 4.2, fh: 3, back: 0, first: 1, sun: true, paint: GREY, slab: [0.2, 0xcac6bb],
  flats: { rail: 'ornate', iron: 0xb9b8b2, cloth: false },
  ring: [[6.8, 14.8, 1], [17.7, 25, 0], [12.4, 30.6, 2], [11.6, 29.9, 2], [10, 31.5, 2], [10.8, 32.3, 0], [6.1, 37.1, 2], [1.3, 32.4, 2], [0.5, 33.4, 2], [-5, 28.3, 0], [-0.2, 22.8, 2], [0.6, 23.3, 2], [2.5, 21.3, 2], [1.8, 20.5, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[4.6, 'blind'], [10.8, 'flats'], [14.93, 'blind']] },
  plain: [['N', 0, 1.7, -0.8, 4.2, 0, 0x8a8781], ['N', 1.7, 7.2, -0.8, 4.2, 0, 0x2a2725], ['N', 7.2, 11.5, -0.8, 4.2, 0, 0xcdb994], ['N', 11.5, null, -0.8, 4.2, 0, GREY]],
  panes: [0, 1, 2, 3].flatMap((k) => [['N', 1.6, 3.6, 4.2 + 3 * k, 7.15 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 12, 14, 4.2 + 3 * k, 7.15 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['N', 5.1, 7.1, 3.1, 3.6, 0, 0.15, 0x4a2f22], ['N', 7.2, 7.7, -0.8, 4.1, 0, 0.12, 0xb8a585], ['N', 11, 11.45, -0.8, 4.1, 0, 0.12, 0xb8a585], ['N', 3.9, 4.8, 4.5, 5.1, 0, 0.35, 0xd8d8d2],
    ['N', 0, 14.93, 16.1, 16.35, 0, 0.5, 0xcac6bb],
  ],
  cloths: [['N', 1.9, 6.9, 3.05, 1.6, 0.55, 0xb5b0a6], ['N', 11.7, 14.8, 4.15, 0.9, 0.4, 0xc9bfa8]],
  boards: [['N', 1.8, 5.05, 3.1, 4, 0.08, 'island', 0.6], ['N', 1.8, 7.1, 0, 3, 0.06, 'inside', 0.35], ['N', 5.15, 7.05, 3.15, 3.55, 0.18, 'neon', 0.5], ['N', 7.75, 10.95, 0, 2.9, 0.06, 'notices', 0.15], ['N', 11.7, 14.7, 2.9, 3.65, 0.08, 'epilekton', 0.3], ['N', 11.6, 14.75, 0, 2.85, 0.06, 'cafe', 0.3], ['N', 0.1, 1.65, -0.1, 4.1, 0.05, 'stone']],
  pictures: { island: [370, 102, island], inside: [420, 240, inside], notices: [300, 270, notices], epilekton: [330, 82, epilekton], cafe: [300, 270, cafeDoor], neon: [190, 40, neon], stone: [100, 270, stone] },
  glows: [['N', 4, 1.3, 3.2, 3, 2, 1.2], ['N', 13.2, 1.2, 2.8, 2.4, 2, 1]],
  street: [['mulberry', 'N', 12.5, 3, 1.3], ['basket', 'N', 11.4, 2.8]],
};

/** By piece of the map, and there by the number the map has for the house. 20_14 has none of these houses, but it begins at z -3000 and trees of the street are cleared and planted beyond that line. */
export const PORTRAITS = { '20_15': { 30430: postHouse, 25548: pharmacy, 30429: coffee }, '20_14': {} };
