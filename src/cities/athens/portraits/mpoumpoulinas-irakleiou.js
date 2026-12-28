// Μπουμπουλίνας with Βασιλέως Ηρακλείου and Δεληγιάννη in Εξάρχεια. Measured on Mapillary 1329423487559900, 402870788328017, 511496923852490, 659610431806438, 1353152311866472, 988436432035021, 496223805477912, 1160807797997889
// and 1076533872932186 (April 2022), and on 244877967836447, 1003195016943140, 369820344984885 and 343810744421035 (November 2021) for what cars hid later.
// The photographs place the south corner some three metres further south than the map: its fronts are moved along by that much, so that shops and doors keep their order and size.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-102, -1553];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const scrawl = (g, x, y, w, h, col, seed, thick = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * (k % 2 ? -0.1 : 1.1), x + (w * k) / 9, y + h * r());
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let v = y + 2; v < y + h - 1; v += step) g.fillRect(x, v, w, 2); };
const bars = (g, x, y, w, h, col, step = 10) => { g.fillStyle = col; for (let u = x; u <= x + w; u += step) g.fillRect(u, y, 3, h); g.fillRect(x, y, w, 4), g.fillRect(x, y + h - 4, w, 4); };

const blind = (col, dark, down) => (g, w, h) => {
  ground(g, w, h, '#e9e4d8'), (g.fillStyle = '#2a3034'), g.fillRect(6, 6, w - 12, h - 14), (g.fillStyle = '#e9e4d8'), g.fillRect(w * 0.33, 6, 4, h - 14), g.fillRect(w * 0.66, 6, 4, h - 14);
  slats(g, 6, 6, w - 12, (h - 14) * down, col, dark);
};
const grille = (g, w, h) => { ground(g, w, h, '#d5cfc2'), (g.fillStyle = '#23211f'), g.fillRect(6, 6, w - 12, h - 12), bars(g, 8, 8, w - 18, h - 16, '#6d665d', 12), (g.fillStyle = '#6d665d'), g.fillRect(6, h / 2, w - 12, 3); };

function oldDoor(g, w, h) {
  ground(g, w, h, '#a99d8a'), (g.fillStyle = '#8b8072'), g.fillRect(0, h * 0.26, w, h * 0.08), (g.fillStyle = '#322b27'), g.fillRect(w * 0.2, h * 0.36, w * 0.6, h * 0.64), g.fillRect(w * 0.28, h * 0.04, w * 0.44, h * 0.2);
  (g.fillStyle = '#50463e'), g.fillRect(w * 0.26, h * 0.42, w * 0.2, h * 0.5), g.fillRect(w * 0.54, h * 0.42, w * 0.2, h * 0.5);
}
function cellar(g, w, h) {
  ground(g, w, h, '#c4c4c1'), (g.fillStyle = '#8d9092'), g.fillRect(0, 0, w, h * 0.09), g.fillRect(w * 0.16, h * 0.09, w * 0.68, h * 0.06), (g.fillStyle = '#1d1f20'), g.fillRect(w * 0.22, h * 0.2, w * 0.56, h * 0.8);
  bars(g, w * 0.24, h * 0.23, w * 0.51, h * 0.76, '#5c6162', 11), (g.fillStyle = '#b23a35'), g.fillRect(w * 0.05, h * 0.4, w * 0.09, h * 0.16);
}
function submarine(g, w, h) {
  ground(g, w, h, '#17181a'); says(g, 'υποβρύχιο', w * 0.6, h * 0.5, w * 0.7, 'plain', h * 0.42, '#eceae4');
  (g.strokeStyle = '#eceae4'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.17, h * 0.8), g.lineTo(w * 0.17, h * 0.3), g.lineTo(w * 0.08, h * 0.3), g.stroke();
}
function poster(g, w, h) {
  ground(g, w, h, '#b8232a'), (g.fillStyle = '#f0e9df'); for (let k = 0; k < 2; k++) g.fillRect(w * 0.1, h * (0.04 + 0.07 * k), w * (0.8 - 0.2 * k), h * 0.04);
  g.beginPath(), g.ellipse(w * 0.27, h * 0.28, w * 0.16, h * 0.08, 0, 0, 7), g.fill(), (g.fillStyle = '#e6b52f'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.08, h * (0.42 + 0.065 * k), w * (0.3 + 0.08 * (k % 2)), h * 0.025);
  (g.fillStyle = '#e9e4ea'), g.fillRect(w * 0.55, h * 0.2, w * 0.38, h * 0.6), (g.fillStyle = '#57407f'), g.fillRect(w * 0.62, h * 0.38, w * 0.26, h * 0.2), (g.fillStyle = '#d9a37e'), g.beginPath(), g.arc(w * 0.74, h * 0.32, w * 0.09, 0, 7), g.fill();
  (g.fillStyle = '#8d8794'), g.fillRect(w * 0.65, h * 0.58, w * 0.07, h * 0.18), g.fillRect(w * 0.77, h * 0.58, w * 0.07, h * 0.18), says(g, 'ΥΠΟΒΡΥΧΙΟ', w / 2, h * 0.92, w * 0.86, 'plain', h * 0.08, '#f4efe6');
}

const PINK = 0xdcc3b3, SHELL = 0xf0e4c8, VEIN = 0x9d9fa0;
const pinkRing = [[3.1, -1.4, 1], [6.6, -17, 0], [25.4, -13, 2], [25.1, -10.5, 2], [28.5, -9.7, 2], [27.7, -7.4, 0], [25.6, 3.9, 1]];
const PW = long(pinkRing, 0), PS = long(pinkRing, 6), pinkFloors = [0, 1, 2].map((k) => 4.4 + 3.4 * k);
const pink = {
  name: 'mpoumpoulinas-irakleiou pink', at: AT, seed: 12695, levels: 4, gf: 4.4, fh: 3.4, back: 0, first: 1, sun: true, paint: PINK, slab: [0.24, 0xe2d3c4], flats: { rail: 'bars', iron: 0xcfc8bc, cloth: false },
  ring: pinkRing, frames: { W: { wall: 0 }, S: { wall: 6 } },
  storeys: { 0: [[5, 'flats'], [11, 'blind'], [PW, 'flats']], 6: [[6, 'flats'], [10.4, 'blind'], [17.4, 'flats'], [PS, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, SHELL, 0.2], ['S', 0, null, -0.8, 4.4, 0, SHELL, 0.2]],
  panes: pinkFloors.map((y, k) => ['S', 18.6, 21.6, y, y + 3.38, 0.04, WINDOW, 0, 1, k + 1]),
  boxes: [
    ['W', 2.9, PW, -0.8, 1.4, 0, 0.05, VEIN], ['S', 0, 9.9, -0.8, 1.4, 0, 0.05, VEIN], ['S', 12.3, PS, -0.8, 1.4, 0, 0.05, VEIN],
    ['W', 5, 11, 4.3, 14.6, 0, 0.9, PINK], ['S', 6, 10.4, 4.3, 14.6, 0, 0.9, PINK],
    ...pinkFloors.slice(1).flatMap((y) => [['W', 5, 11, y, y + 0.14, 0.9, 0.95, 0xcfb4a4], ['S', 6, 10.4, y, y + 0.14, 0.9, 0.95, 0xcfb4a4]]),
    ['W', 0, PW, 14.6, 14.9, 0, 1.2, 0xe2d3c4], ['S', 0, 17.4, 14.61, 14.89, 0, 1.2, 0xe2d3c4],
    ['W', 8.4, 9.2, 2.75, 3.35, 0, 0.35, 0xdedcd5], ['W', 12, 12.7, 2.6, 3.15, 0, 0.35, 0xdedcd5], ['S', 8.6, 9.4, 2.4, 2.95, 0, 0.35, 0xdedcd5],
    ['S', 3.4, 5, 0, 1.75, 0.7, 1.3, 0x2c6a45],
  ],
  rails: [['W', 0.3, PW, 14.9, 0.9, 0.9, 'bars', 0x4c3b30], ['S', 0, 12, 14.9, 0.9, 0.9, 'bars', 0x4c3b30]],
  cloths: [['W', 11.3, 15.8, 14.4, 1.5, 1.5, 0x1f8f6d], ['S', 0.4, 5.8, 14.4, 1.5, 1.5, 0x1f8f6d]],
  boards: [
    ['W', 1, 2.8, 0, 3.5, 0.06, 'oldDoor'], ...[[3.6, 4.6], [7.2, 8.4], [9.9, 11.1], [14, 15.5]].map(([a, z]) => ['W', a, z, 2.35, 4, 0.06, 'dark']),
    ...[[3.4, 4.4], [7.1, 8.3], [13.8, 15]].map(([a, z]) => ['W', a, z, 0.2, 1.3, 0.08, 'grille']),
    ['W', 9.7, 11.3, 0, 2, 0.09, 'cellar'], ['W', 9.6, 11.2, 2, 2.6, 0.12, 'submarine', 0.15], ['W', 12.85, 13.75, 2.1, 3.6, 0.07, 'poster'],
    ...[[1.3, 2.9], [5.2, 6.3], [7.3, 8.3], [14, 15], [15.9, 16.8], [19, 20.2]].map(([a, z]) => ['S', a, z, 2.35, 4, 0.06, 'dark']),
    ...[[1.8, 2.9], [5.2, 6.3], [7.3, 8.3], [14, 15]].map(([a, z]) => ['S', a, z, 0.2, 1.3, 0.08, 'grille']), ['S', 10, 12.2, 0, 3.4, 0.06, 'oldDoor'],
    ...pinkFloors.flatMap((y, k) => [['W', 7.2, 8.8, y + 1, y + 2.6, 0.96, k === 2 ? 'half' : 'clear'], ['S', 7.4, 9, y + 1, y + 2.6, 0.96, k === 2 ? 'half' : 'clear']]),
  ],
  pictures: { oldDoor: [130, 250, oldDoor], dark: [110, 130, blind('#4a413a', '#2f2925', 1)], grille: [110, 100, grille], cellar: [160, 200, cellar], submarine: [200, 75, submarine], poster: [110, 183, poster], half: [110, 110, blind('#a77a66', '#80584a', 0.75)], clear: [110, 110, blind('#cfc6b8', '#aaa193', 0.12)] },
  street: [...[4.4, 6.2, 8, 12.4, 14.2].map((u) => ['bollard', 'W', u, 2]), ['planter', 'W', 6.2, 0.7]],
};

function dairy(g, w, h) { ground(g, w, h, '#dcdad2'), (g.fillStyle = 'rgba(90,90,85,.25)'); for (let x = 0; x < w; x += 26) g.fillRect(x, 0, 2, h); scrawl(g, w * 0.16, h * 0.42, w * 0.34, h * 0.14, '#58d66a', 5, 4), scrawl(g, w * 0.5, h * 0.55, w * 0.42, h * 0.24, 'rgba(190,190,90,.6)', 8, 3); }
function tags(g, w, h) { ground(g, w, h, '#cfc9bb'); scrawl(g, w * 0.03, h * 0.25, w * 0.42, h * 0.6, '#3a3a38', 11, 3), scrawl(g, w * 0.5, h * 0.2, w * 0.46, h * 0.65, '#4a4a47', 23, 3), scrawl(g, w * 0.2, h * 0.35, w * 0.6, h * 0.4, 'rgba(70,70,68,.6)', 31, 2); }
function oval(g, w, h) { ground(g, w, h, '#5a3d33'), (g.fillStyle = '#8a6a55'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.47, h * 0.45, 0, 0, 7), g.fill(), (g.fillStyle = '#4a2f28'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.43, h * 0.38, 0, 0, 7), g.fill(), says(g, 'mimis', w / 2, h * 0.5, w * 0.7, 'slab', h * 0.44, '#e4d9c6'); }
function greenShop(g, w, h) {
  ground(g, w, h, '#1f4a3a'), (g.fillStyle = '#4b5f63'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.34), (g.fillStyle = 'rgba(210,225,225,.18)'), g.fillRect(w * 0.12, h * 0.03, w * 0.3, h * 0.34);
  (g.fillStyle = '#26332f'), g.fillRect(w * 0.05, h * 0.47, w * 0.9, h * 0.5), (g.fillStyle = '#b08a54'), g.fillRect(w * 0.05, h * 0.56, w * 0.55, h * 0.38), (g.fillStyle = '#8f6d40'); for (let x = 0.08; x < 0.6; x += 0.06) g.fillRect(w * x, h * 0.56, 2, h * 0.38);
  slats(g, w * 0.63, h * 0.47, w * 0.32, h * 0.2, '#8f9a94', '#5d6a64', 9), bars(g, w * 0.04, h * 0.62, w * 0.9, h * 0.37, '#16211c', 14);
}
function copies(g, w, h) {
  slats(g, 0, 0, w, h, '#8a8884', '#64625f', 6), scrawl(g, w * 0.08, h * 0.52, w * 0.36, h * 0.07, '#a5353a', 41, 4), scrawl(g, w * 0.4, h * 0.56, w * 0.5, h * 0.12, '#3b3b3a', 43, 3);
  const y = h * 0.34, b = h * 0.115; (g.fillStyle = '#6a7384'), g.fillRect(0, y, w, b), (g.fillStyle = '#e3dfdc'), g.fillRect(3, y + 3, w * 0.2, b - 6), (g.fillStyle = '#b0343a'), g.fillRect(8, y + b * 0.35, w * 0.16, b * 0.3);
  says(g, 'SCANNING', w * 0.4, y + b * 0.3, w * 0.34, 'plain', b * 0.42, '#f0eeea'), says(g, 'PLOTTING', w * 0.77, y + b * 0.3, w * 0.36, 'plain', b * 0.42, '#d8474a'), says(g, 'επεξεργασία κειμένου', w * 0.42, y + b * 0.74, w * 0.4, 'plain', b * 0.3, '#e4e2de'), says(g, 'ΒΙΒΛΙΟΔΕΣΙΑ', w * 0.79, y + b * 0.74, w * 0.34, 'plain', b * 0.3, '#f0eeea');
  scrawl(g, w * 0.06, h * 0.74, w * 0.88, h * 0.18, '#e8f3ee', 52, 20), scrawl(g, w * 0.06, h * 0.74, w * 0.88, h * 0.18, '#1fa584', 52, 13);
}
const vents = (g, w, h) => { ground(g, w, h, '#a5a19b'), (g.fillStyle = '#5c5955'); for (let y = 4; y < h - 5; y += 9) for (let x = 4; x < w - 6; x += 11) g.fillRect(x, y, 7, 5); };

// The game's own kiosk is open and full of goods; the one on this corner is shut and scribbled over, so it is built here.
function closedKiosk(g, w, h) {
  ground(g, w, h, '#1d1b1b'), (g.fillStyle = '#2b2828'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#0f0e0e'), g.fillRect(w * 0.08, h * 0.19, w * 0.84, h * 0.34);
  (g.fillStyle = '#353131'), g.fillRect(w * 0.48, h * 0.19, 5, h * 0.34), g.fillRect(0, h * 0.56, w, 5), scrawl(g, w * 0.1, h * 0.03, w * 0.8, h * 0.07, '#a08a3c', 81, 3);
  scrawl(g, w * 0.06, h * 0.62, w * 0.86, h * 0.13, '#d9d6d2', 83, 5), scrawl(g, w * 0.1, h * 0.81, w * 0.78, h * 0.13, '#b9b6b3', 89, 4);
}
const GREY = 0xb5b2ae, PALE = 0xe2e0da;
const greyRing = [[3.4, 3.4, 1], [16.3, 6, 0], [14, 17.6, 0], [1.1, 15, 1]];
const GN = long(greyRing, 0), GW = long(greyRing, 3), greyFloors = [0, 1, 2, 3, 4].map((k) => 4.9 + 3.1 * k);
const grey = {
  name: 'mpoumpoulinas-irakleiou grey', at: AT, seed: 13032, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 1, sun: true, paint: GREY, slab: [0.28, PALE], flats: { rail: 'bars', iron: 0x24262a, cloth: false },
  ring: greyRing, frames: {
    N: { wall: 0 }, W: { wall: 3 },
    kioskN: { wall: 3, from: [-3.8, 12.2], to: [-3.8, 14.2] }, kioskW: { wall: 3, from: [-3.8, 14.2], to: [-1.8, 14.2] }, kioskS: { wall: 3, from: [-1.8, 14.2], to: [-1.8, 12.2] }, kioskE: { wall: 3, from: [-1.8, 12.2], to: [-3.8, 12.2] },
  },
  storeys: { 0: [[4, 'blind'], [11, 'flats', { tint: GREY }], [GN, 'blind']], 3: [[0.6, 'blind'], [GW, 'flats', { tint: GREY }]] },
  plain: [['N', 0, 4, -0.8, 4.9, 0, 0xa9a49c, 0.3], ['N', 4, null, -0.8, 4.9, 0, 0xb3a99a, 0.3], ['W', 0, null, -0.8, 4.9, 0, 0xb0ada8, 0.4]],
  panes: [['N', 1.2, 3.4, 0, 2.7, 0.05, DOOR], ['N', 9, 12.4, 2.7, 4.2, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['N', 0.6, 4, 2.9, 3.1, 0, 0.9, 0xc9c5bd], ['N', 4.6, 8.6, 2.7, 4.2, 0, 0.04, 0xd8d0bd], ['N', 4.4, 12.9, 2.3, 2.6, 0, 0.12, 0x5a3d33],
    ['W', 0, 0.5, -0.8, 4.9, 0, 0.12, 0xa29f9b], ['W', 3.85, 4.2, -0.8, 4.9, 0, 0.12, 0xc9c6c0], ['W', 6.9, 7.3, -0.8, 4.9, 0, 0.12, PALE], ['W', 10.9, 11.3, -0.8, 4.9, 0, 0.12, PALE], ['W', 7.3, 10.9, 4.4, 4.9, 0, 0.35, 0x8f8f8f],
    ['W', -3.8, -1.8, -0.3, 2.2, 12.2, 14.2, 0x1d1b1b], ['W', -4, -1.6, 2.2, 2.4, 12, 14.4, 0x292626],
    ['N', 0, GN, 20.4, 20.7, 0, 0.5, PALE], ['W', 0, GW, 20.41, 20.69, 0, 1.2, PALE],
  ],
  cloths: [['W', 0.55, 5.1, 4.55, 1.6, 1.7, 0xb8a49a], ['N', 4.3, 10.6, 20.1, 1.4, 0.6, 0xd6d2ca], ['W', 1, 6.5, 20.1, 1.5, 0.5, 0xd6d2ca]],
  boards: [
    ['N', 4.4, 12.9, 0, 2.28, 0.05, 'tags'], ['N', 11.3, 12.6, 2.1, 2.8, 0.16, 'oval'],
    ['W', 0.7, 3.8, 0, 2.6, 0.06, 'dairy'], ['W', 0.7, 3.8, 2.62, 2.95, 0.08, 'goods'], ['W', 0.75, 1.75, 2.35, 2.9, 0.14, 'oval'], ['W', 4.25, 6.85, 0, 4.5, 0.06, 'greenShop', 0.06], ['W', 7.32, 10.88, 0, 4.38, 0.06, 'copies'],
    ...['kioskN', 'kioskW', 'kioskS', 'kioskE'].map((side) => [side, 0.02, 1.98, 0, 2.18, 0.04, 'kiosk']),
    ...greyFloors.flatMap((y) => [['N', 1.4, 2.8, y + 1.1, y + 1.75, 0.05, 'vents']]),
  ],
  pictures: { kiosk: [220, 240, closedKiosk], tags: [600, 161, tags], oval: [130, 70, oval], dairy: [270, 226, dairy], goods: plate(330, 36, '#5a3d33', [['παραδοσιακά προϊόντα', 0.52, 'slab', 22, '#e4d9c6']]), greenShop: [210, 363, greenShop], copies: [340, 418, copies], vents: [80, 38, vents] },
  street: [
    ['mulberry', 'W', 3.4, 1.9, 0.8], ['mulberry', 'W', 9.7, 1.9, 0.75], ['bollard', 'W', 1, 2.1], ['bollard', 'W', 6, 2.1],
    ['mulberry', 'W', -0.8, 10.7, 0.8], ['mulberry', 'W', 5.4, 6.9, 0.7], ['bush', 'W', 5.4, 7.3, 0.5],
  ],
  rails: [['W', 3.6, GW, 0, 1.1, 9.3, 'bars', 0x56332c]],
};

function portal(g, w, h) { // the grey stone frame leans inwards on both sides, wider at the top
  ground(g, w, h, '#94897c'); const quad = (col, ...p) => { (g.fillStyle = col), g.beginPath(), p.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.fill(); };
  quad('#70757a', [0, 0.04], [1, 0], [0.92, 1], [0.08, 1]), quad('#4b4843', [0.07, 0.11], [0.93, 0.08], [0.86, 1], [0.12, 1]), quad('#d3d0c9', [0.09, 0.12], [0.24, 0.17], [0.24, 0.94], [0.13, 1]), quad('#d3d0c9', [0.66, 0.16], [0.9, 0.1], [0.84, 1], [0.66, 0.94]);
  (g.fillStyle = '#7d7a74'); for (let k = 1; k < 7; k++) g.fillRect(w * 0.11, h * (0.13 + 0.13 * k), w * 0.13, 2), g.fillRect(w * 0.66, h * (0.13 + 0.13 * k), w * 0.2, 2);
  (g.fillStyle = '#59635f'), g.fillRect(w * 0.27, h * 0.18, w * 0.36, h * 0.77), bars(g, w * 0.28, h * 0.36, w * 0.34, h * 0.58, '#c9c8c2', 11), (g.fillStyle = '#c9c8c2'), g.fillRect(w * 0.44, h * 0.18, 6, h * 0.77);
  scrawl(g, w * 0.11, h * 0.7, w * 0.12, h * 0.14, '#c33b44', 61, 3), scrawl(g, w * 0.69, h * 0.6, w * 0.14, h * 0.1, '#2d2d33', 67, 3);
}
function flatWindow(g, w, h) {
  ground(g, w, h, '#94897c'), slats(g, w * 0.12, 4, w * 0.76, h * 0.56, '#55483f', '#392f29', 6), bars(g, w * 0.04, h * 0.37, w * 0.92, h * 0.19, '#c4c0b8', 11);
  (g.fillStyle = '#7f8488'), g.fillRect(0, h * 0.61, w, h * 0.39), (g.fillStyle = '#25221f'), g.fillRect(w * 0.13, h * 0.71, w * 0.74, h * 0.28), bars(g, w * 0.13, h * 0.71, w * 0.72, h * 0.28, '#8f8c86', 12), scrawl(g, w * 0.1, h * 0.63, w * 0.7, h * 0.05, '#a94248', 71, 3);
}
const DUN = 0xa3978a;
const dunRing = [[20.2, 18.8, 2], [17.5, 32.4, 0], [-1.6, 28.6, 1], [1.1, 15, 0]];
const DW = long(dunRing, 2);
const dun = {
  name: 'mpoumpoulinas-irakleiou dun', at: AT, seed: 13036, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: DUN, slab: [0.3, 0xbdb7ac], flats: { rail: 'ornate', iron: 0xbab6ae, cloth: false },
  ring: dunRing, frames: { W: { wall: 2 } }, storeys: { 2: [[0.5, 'blind'], [DW, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0x94897c, 0.5]],
  panes: [],
  boxes: [['W', 0, 0.4, -0.8, 19.6, 0, 0.12, 0xcac5bb], ['W', 0.4, DW, -0.8, 1.3, 0, 0.04, 0x7f8488], ['W', 2.7, 3.5, 2.9, 3.4, 0, 0.35, 0xdedcd5]],
  boards: [['W', 0.8, 2.6, 0, 3.4, 0.07, 'flatWindow'], ['W', 3.9, 8.7, 0, 3.75, 0.08, 'portal', 0.05], ['W', 8.95, 10.55, 0, 3.4, 0.07, 'flatWindow'], ['W', 10.9, 12.5, 0, 3.4, 0.07, 'flatWindow']],
  pictures: { portal: [440, 344, portal], flatWindow: [140, 265, flatWindow] },
  street: [['mulberry', 'W', 3.3, 1.9, 1], ['mulberry', 'W', 11.8, 1.9, 0.9], ...[1.4, 5.8, 8.6].map((u) => ['bollard', 'W', u, 2.1]), ['mulberry', 'W', -0.6, 6.9, 0.75], ['mulberry', 'W', 5.9, 7.4, 1], ['bush', 'W', -0.6, 7.4, 0.6], ['bush', 'W', 6.4, 7.6, 0.6]],
  rails: [['W', 0, DW, 0, 1.1, 9.3, 'bars', 0x56332c]],
};

function hall(g, w, h) {
  const m = w / 10.2; ground(g, w, h, '#d3b167'), (g.fillStyle = '#b08f4b'); for (let y = h - 1.7 * m; y > 0; y -= 0.42 * m) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#4b5a3c'), g.fillRect(0, h - 1.7 * m, w, 1.7 * m), (g.fillStyle = '#20211f'), g.fillRect(2.3 * m, h - 0.75 * m, 1 * m, 0.5 * m);
  for (const u of [2.75, 8.05]) (g.fillStyle = '#c9a75d'), g.fillRect((u - 0.65) * m, h - 5.1 * m, 1.3 * m, 3.4 * m), (g.fillStyle = '#8c2425'), g.fillRect((u - 0.45) * m, h - 5 * m, 0.9 * m, 0.85 * m), (g.fillStyle = '#2b2a2c'), g.fillRect((u - 0.42) * m, h - 4.1 * m, 0.84 * m, 2.4 * m), (g.fillStyle = '#7d3a37'), g.fillRect((u - 0.25) * m, h - 3.7 * m, 0.5 * m, 1.5 * m);
  (g.fillStyle = '#8c2425'), g.fillRect(4.7 * m, h - 5 * m, 1.3 * m, 1.3 * m), (g.fillStyle = '#8a4a26'), g.fillRect(4.7 * m, h - 3.75 * m, 1.3 * m, 3.45 * m), (g.fillStyle = '#5e3018'), g.fillRect(5.33 * m, h - 3.7 * m, 3, 3.4 * m); for (const u of [4.82, 5.45]) for (const y of [3.4, 1.8]) g.strokeStyle = '#5e3018', g.strokeRect(u * m, h - y * m, 0.42 * m, 1.2 * m);
  (g.fillStyle = '#c9c4b8'), g.fillRect(4.5 * m, h - 0.3 * m, 1.7 * m, 0.3 * m), (g.fillStyle = '#d8b04a'), g.beginPath(), g.arc(5.35 * m, h - 4.4 * m, 0.28 * m, 0, 7), g.fill();
}
const sash = (g, w, h) => { ground(g, w, h, '#ddd3bb'), (g.fillStyle = '#e9e6de'), g.fillRect(w * 0.17, h * 0.09, w * 0.66, h * 0.91), (g.fillStyle = '#3b444a'); for (const x of [0.22, 0.53]) for (const [y, a] of [[0.12, 0.2], [0.35, 0.6]]) g.fillRect(w * x, h * y, w * 0.25, h * a); };
const hallRing = [[16.3, 6, 1], [28, 8.3, 0], [25.6, 19.9, 0], [14, 17.6, 0]];
const HN = long(hallRing, 0);
const theatre = {
  name: 'mpoumpoulinas-irakleiou theatre', at: AT, seed: 13038, levels: 2, gf: 6.3, fh: 4.6, back: 0, first: 1, sun: false, paint: 0xd9b96f, slab: [0.2, 0xd8ccb0],
  ring: hallRing, frames: { N: { wall: 0 } }, storeys: { 0: [[HN, 'blind']] }, plain: [['N', 0, 1.65, -0.8, 6.3, 0, 0x7a2329], ['N', 1.65, null, -0.8, 6.3, 0, 0xd3b167]],
  boxes: [['N', 0, 1.65, 6.3, 9.6, 0, 0.06, 0x7a2329], ['N', 1.65, HN, 6.3, 6.5, 0, 0.35, 0xdcd0b2], ['N', 1.65, HN, 10.5, 10.9, 0, 0.45, 0xdcd0b2], ['N', 1.65, HN, 10.9, 11.5, 0, 0.2, 0xd6c79f], ['N', 5.6, 8.4, 6.95, 7.15, 0, 0.9, 0xcfc6b2]],
  rails: [['N', 5.65, 8.35, 7.15, 1, 0.84, 'ornate', 0x25272a]],
  panes: [['N', 0.35, 1.45, 0, 2.4, 0.05, DOOR]],
  boards: [['N', 1.68, HN - 0.03, 0, 5.3, 0.06, 'hall'], ['N', 1.68, HN - 0.03, 5.3, 6.28, 0.14, 'name', 0.25], ['N', 0.08, 1.58, 6.5, 8, 0.09, 'school'], ['N', 0.1, 1.6, 2.9, 5.2, 0.3, 'bill'], ...[[3.75, 5.05], [6.35, 7.65], [9.1, 10.4]].map(([a, z]) => ['N', a, z, 7.2, 9.4, 0.06, 'sash'])],
  pictures: {
    hall: [540, 281, hall], sash: [90, 152, sash], name: plate(690, 67, '#8c2425', [['ΘΕΑΤΡΟ "ΕΝΑΣΤΡΟΝ"', 0.53, 'slab', 48, '#d9bd7a']]), school: plate(130, 130, '#7a2329', [['ΣΧΟΛΗ', 0.36, 'plain', 28, '#ece4dc'], ['ΘΕΑΤΡΟΥ', 0.64, 'plain', 28, '#ece4dc']]),
    bill: [120, 184, (g, w, h) => { ground(g, w, h, '#4a2b3a'), (g.fillStyle = '#cdbfc4'), g.fillRect(w * 0.08, h * 0.2, w * 0.84, h * 0.3), (g.fillStyle = '#5b4a52'), g.beginPath(), g.arc(w * 0.35, h * 0.36, 16, 0, 7), g.arc(w * 0.68, h * 0.36, 16, 0, 7), g.fill(), (g.fillStyle = '#d8ced2'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.12, h * (0.58 + 0.06 * k), w * (0.72 - 0.12 * (k % 3)), 4); g.fillRect(w * 0.12, h * 0.08, w * 0.7, 8); }],
  },
};

function entrance(g, w, h) {
  ground(g, w, h, '#b9b4a6'), (g.fillStyle = '#8e9290'), g.fillRect(0, 0, w, h * 0.05), g.fillRect(w * 0.12, 0, w * 0.13, h * 0.9), g.fillRect(w * 0.6, 0, w * 0.1, h * 0.9), (g.fillStyle = '#1f1d1b'), g.fillRect(w * 0.25, h * 0.05, w * 0.35, h * 0.83), (g.fillStyle = '#8a4c25'), g.fillRect(w * 0.28, h * 0.08, w * 0.24, h * 0.8);
  (g.fillStyle = '#6b3818'), g.fillRect(w * 0.39, h * 0.08, 3, h * 0.8), (g.fillStyle = '#d88a2e'), g.fillRect(w * 0.13, h * 0.26, w * 0.09, h * 0.07), (g.fillStyle = '#7f7565'), g.fillRect(w * 0.78, h * 0.18, w * 0.09, h * 0.15), (g.fillStyle = '#dcd8cd'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = '#a9a59b'), g.fillRect(0, h * 0.94, w, 3);
}
const mesh = (g, w, h) => { slats(g, 0, 0, w, h, '#b3a686', '#857a60', 9), (g.fillStyle = '#2c2624'), g.fillRect(0, 0, w, h * 0.09); };
const pair = (g, w, h) => { ground(g, w, h, '#8a7d69'), slats(g, 8, 8, w / 2 - 14, h - 16, '#a08e74', '#7c6c55'), slats(g, w / 2 + 6, 8, w / 2 - 14, h - 16, '#a08e74', '#7c6c55'); };

const CREAM = 0xe8d9b4, STONE = 0x5d6360, LATH = 0x5f2c24;
const creamRing = [[1.3, -27.3, 1], [-1.5, -12.7, 1], [-22.1, -16.7, 0], [-19.7, -28.9, 2], [-16.4, -28.3, 2], [-16, -30.7, 0]];
const CE = long(creamRing, 0), CS = long(creamRing, 1), creamFloors = [0, 1, 2, 3].map((k) => 4.4 + 3.2 * k);
const cream = {
  name: 'mpoumpoulinas-irakleiou cream', at: AT, seed: 23234, levels: 6, gf: 4.4, fh: 3.2, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.28, 0xeadfc4], flats: { rail: 'ornate', iron: 0xd2ccbe, cloth: false },
  ring: creamRing, frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[3.6, 'flats'], [10.3, 'blind'], [13.8, 'flats'], [CE, 'blind']], 1: [[2.8, 'flats'], [6.8, 'blind'], [12.8, 'flats'], [17.4, 'blind'], [CS, 'flats']] },
  plain: [['S', 0, 10.8, -0.8, 4.4, 0, 0xe6d6ae], ['S', 10.8, null, -0.8, 4.4, 0, STONE], ['E', 0, 7.2, -0.8, 4.4, 0, STONE], ['E', 7.2, null, -0.8, 4.4, 0, 0xb9a27a, 0.3]],
  panes: [['S', 11.2, 15.4, 0.1, 3.5, 0.05, SHOP, CAFE, 2], ['S', 16.2, 20.1, 0.1, 3.5, 0.05, SHOP, CAFE, 2], ['E', 0.7, 3.5, 0.1, 3.5, 0.05, SHOP, CAFE], ['E', 10.8, 11.8, 0, 2.5, 0.05, DOOR], ['E', 12.1, 13.6, 0.6, 2.6, 0.05, SHOP, SMALL]],
  boxes: [
    ['S', 0, 7, -0.8, 1, 0, 0.05, 0xc9ccca], ['S', 2.8, 6.8, 4.3, 17.2, 0, 0.9, CREAM], ['S', 12.8, 17.4, 4.35, 17.2, 0, 0.9, CREAM], ['E', 3.6, 10.3, 4.3, 17.2, 0, 0.9, CREAM],
    ['S', 10.8, CS, 3.6, 4.3, 0, 0.97, 0xb3b1ac], ['S', 0, CS, 17.2, 17.45, 0, 1.2, 0xeadfc4], ['E', 0, 13.8, 17.21, 17.44, 0, 1.2, 0xeadfc4],
    ['S', 7.1, 10.2, -0.8, 0.12, 0, 0.7, 0xd2cec3],
  ],
  rails: [['S', 11.2, 15.4, 0.1, 2.9, 0.14, 'bars', LATH], ['S', 16.2, 20.1, 0.1, 2.9, 0.14, 'bars', LATH], ['E', 0.7, 3.5, 0.1, 2.9, 0.14, 'bars', LATH]],
  cloths: [['S', 7.2, 12.4, 10.6, 1.4, 0.7, 0xd9b9a6], ['S', 7.2, 12.4, 17, 1.4, 1, 0xd8c0ae], ['S', 7.2, 12.4, 7.4, 1.4, 0.5, 0xd9b9a6]],
  boards: [
    ['S', 11.6, 20.6, 3.62, 4.28, 0.99, 'sign', 0.12], ['S', 4, 6, 1.7, 3.4, 0.06, 'brown'], ['S', 0.1, 1.6, 1.7, 3.4, 0.06, 'brown'], ['S', 7.1, 10.2, 0, 3.7, 0.06, 'entrance', 0.05],
    ['E', 4.2, 6.8, 0, 3.2, 0.06, 'mesh'], ['E', 7.7, 9.9, 1.1, 2.6, 0.06, 'pair'],
    ...creamFloors.flatMap((y, k) => [['S', 3.6, 5.9, y + 0.95, y + 2.7, 0.94, k % 2 ? 'brown' : 'open'], ['S', 14.5, 16.7, y + 0.95, y + 2.7, 0.94, 'brown'], ['E', 4.3, 6.2, y + 0.95, y + 2.7, 0.94, k < 3 ? 'brown' : 'open'], ['E', 7.7, 9.5, y + 0.95, y + 2.7, 0.94, k % 2 ? 'brown' : 'open']]),
  ],
  pictures: { sign: plate(690, 51, '#b3b1ac', [['ΠΟΡΤΡΑΙΤΟ CAFE', 0.54, 'slab', 36, '#3d3a38']]), brown: [120, 100, blind('#99584a', '#743d32', 0.72)], open: [120, 100, blind('#99584a', '#743d32', 0.08)], entrance: [280, 334, entrance], mesh: [180, 220, mesh], pair: [150, 102, pair] },
  street: [['clear', 'S', 3.5, 4.5, 1.5, 'tree'], ['mulberry', 'S', 1.4, 4.3, 0.9], ['mulberry', 'S', 10.6, 4.3, 0.9], ['mulberry', 'S', 16, 4.5, 1.1], ['bush', 'S', 11.6, 4.3, 0.4], ...[2.5, 4.1, 5.7, 7.3, 8.9, 10.5, 12.1].map((u) => ['bollard', 'E', u, 2.1])],
  glows: [['S', 13.3, 1.3, 3.2, 3.4, 2, 1], ['S', 18, 1.3, 3.2, 3.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_20': { 12695: pink, 13032: grey, 13036: dun, 13038: theatre, 23234: cream } };
