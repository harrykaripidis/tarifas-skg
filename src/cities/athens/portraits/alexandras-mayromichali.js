// Αλεξάνδρας with Μαυρομιχάλη. Measured on Mapillary 515708900039948, 533477761634873, 1659386531084042 (April 2022), 640416427218629 (July 2022), 783777250031059, 769311694597000 (January 2023),
// 2421626401341830 and 1665152597238813.
// The map lets the theatre stand in line with the flats and only two storeys high: its wall is moved back by 1.4 m, so that the grey band over the supermarket ends flush with the flats, as it does in the photographs.
import { DOOR, WINDOW, ground, plate, says } from './draw.js';

const AT = [1053, -1515];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, step * 0.4); };

const doodles = (g, w, h, seed) => { const r = dice(seed); (g.strokeStyle = 'rgba(225,225,225,.55)'), (g.lineWidth = 1.5); for (let x = 6; x < w; x += 15) g.beginPath(), g.arc(x, h * (0.1 + 0.12 * r()), 2 + 3 * r(), 0, 3 + 3 * r()), g.stroke(); };
function mikel(g, w, h) {
  ground(g, w, h, '#17161a'), doodles(g, w, h, 5);
  (g.textBaseline = 'middle'), says(g, 'mikel', w * 0.5, h * 0.6, w * 0.24, 'brush', h * 0.62, '#e8962e'), says(g, 'coffee', w * 0.79, h * 0.6, w * 0.34, 'slab', h * 0.5, '#f1efea');
}
const fringe = (g, w, h) => { ground(g, w, h, '#17161a'), doodles(g, w, h, 11); };
function badge(g, w, h) {
  const c = w / 2, disc = (r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(c, c, c * r, 0, 7), g.fill());
  ground(g, w, h, '#17161a'), disc(0.98, '#e9e4dc'), disc(0.93, '#7c1f26'), disc(0.64, '#ece8e0');
  (g.strokeStyle = '#e9e4dc'), (g.lineWidth = c * 0.1), g.setLineDash([3, 3]), g.beginPath(), g.arc(c, c, c * 0.78, 0, 7), g.stroke(), g.setLineDash([]);
  (g.fillStyle = '#2a2526'), g.fillRect(c * 0.66, c * 0.74, c * 0.26, c * 0.14), g.fillRect(c * 1.08, c * 0.74, c * 0.26, c * 0.14), g.fillRect(c * 0.72, c * 1.12, c * 0.56, c * 0.12), g.fillRect(c * 0.62, c * 0.5, c * 0.76, c * 0.1);
}
function cafe(g, w, h) {
  ground(g, w, h, '#1b181b'), (g.fillStyle = '#3a1a1a'), g.fillRect(w * 0.04, h * 0.3, w * 0.52, h * 0.7);
  (g.fillStyle = '#6d4a2c'), g.fillRect(w * 0.08, h * 0.66, w * 0.44, h * 0.3), (g.fillStyle = '#54301f'), g.fillRect(w * 0.08, h * 0.4, w * 0.44, h * 0.02), g.fillRect(w * 0.08, h * 0.52, w * 0.44, h * 0.02); for (let k = 0; k < 18; k++) (g.fillStyle = ['#a8794a', '#8d3a2c', '#cbb894'][k % 3]), g.fillRect(w * (0.09 + 0.047 * (k % 9)), h * (k < 9 ? 0.35 : 0.47), w * 0.018, h * 0.05);
  (g.fillStyle = '#5b6664'), g.fillRect(w * 0.64, h * 0.28, w * 0.29, h * 0.64), (g.fillStyle = '#2c2723'), g.fillRect(w * 0.655, h * 0.3, w * 0.26, h * 0.6);
  (g.fillStyle = '#a7602f'), g.fillRect(w * 0.68, h * 0.35, w * 0.1, h * 0.07), (g.fillStyle = '#cfd03c'), g.fillRect(w * 0.69, h * 0.52, w * 0.07, h * 0.09);
}
/** The shop with lamps and small furniture on the corner. */
const lamps = (sale) => (g, w, h) => {
  ground(g, w, h, '#a59c8a'), (g.fillStyle = '#35332f'), g.fillRect(5, 6, w - 10, h - 14), (g.fillStyle = 'rgba(190,200,200,.2)'), g.fillRect(5, 6, w - 10, h * 0.4); const r = dice(sale ? 7 : 23);
  for (let k = 0; k < w / 7; k++) { const x = 12 + (w - 34) * r(), y = h * (0.52 + 0.33 * r()); (g.fillStyle = ['#8a4a3c', '#a9a496', '#476080', '#6d573e', '#94805a'][k % 5]), g.beginPath(), g.moveTo(x, y), g.lineTo(x + 12, y), g.lineTo(x + 17, y + 13), g.lineTo(x - 5, y + 13), g.fill(), g.fillRect(x + 4, y + 13, 4, 15); }
  if (sale) says(g, 'ΜΙΣΗ', w * 0.45, h * 0.3, w * 0.6, 'slab', h * 0.085, '#c23a38'), says(g, 'ΤΙΜΗ', w * 0.58, h * 0.39, w * 0.6, 'slab', h * 0.085, '#c23a38');
};
const grille = (back, wire, glow) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = glow), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.3), (g.fillStyle = '#b9b5a8'), g.fillRect(w * 0.1, h * 0.55, w * 0.14, h * 0.24), g.fillRect(w * 0.76, h * 0.55, w * 0.14, h * 0.24);
  (g.strokeStyle = wire), (g.lineWidth = 1.2), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
function pale(g, w, h) { ground(g, w, h, '#d9ddd4'), (g.fillStyle = '#b8322f'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.16, 0), g.lineTo(0, h), g.fill(); const r = dice(3); for (const [y, col] of [[0.28, '#3e6b5a'], [0.6, '#b04a48']]) (g.fillStyle = col), [...Array(16)].forEach((_, k) => g.fillRect(w * (0.2 + 0.047 * k), h * y, w * (0.02 + 0.02 * r()), h * 0.14)); }
function brown(g, w, h) { ground(g, w, h, '#4a2a1e'), (g.strokeStyle = '#c99a4a'), (g.lineWidth = 4); for (const a of [0.12, 0.22]) g.beginPath(), g.moveTo(w * (0.5 - a), h * 0.55), g.lineTo(w * 0.5, h * (0.5 - a * 1.5)), g.lineTo(w * (0.5 + a), h * 0.55), g.stroke(); (g.fillStyle = '#c99a4a'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.24 + 0.09 * k), h * 0.7, w * 0.05, h * 0.11); }
function pole(g, w, h) { ground(g, w, h, '#eceae6'); for (let k = -1; k < 6; k++) (g.strokeStyle = k % 2 ? '#b8332f' : '#2f4f94'), (g.lineWidth = 6), g.beginPath(), g.moveTo(0, k * 15 + 14), g.lineTo(w, k * 15), g.stroke(); }

const STONE = 0x9c988e, YELLOW = 0xd6b87f, DRAB = 0xb5a48c, up = (k) => 4.6 + 3.2 * k;
const flats = {
  name: 'alexandras-mayromichali flats', at: AT, seed: 14752, levels: 6, gf: 4.6, fh: 3.2, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.22, 0xb9ad98], worn: { M: 0.55, L: 0.25 },
  flats: { rail: 'bars', iron: 0x77756e, cloth: false },
  ring: [[-27.7, 25.1, 1], [-9.7, 12.5, 1], [0.6, 14.7, 2], [0.28, 16.3, 0], [-2.7, 31, 2], [-6.2, 32.2, 2], [-5.9, 33.9, 2], [-11.1, 36.9, 2], [-15, 31.5, 2], [-19.1, 35.1, 2], [-21.8, 33, 0]],
  frames: { M: { wall: 0 }, L: { wall: 1 }, S: { wall: 2 }, side: { wall: 1, from: [4.4, 5.3], to: [4.4, 0] } },
  cloths: [],
  storeys: {
    0: [[2.7, 'flats', { tint: DRAB }], [5.3, 'blind', { tint: DRAB }], [8.8, 'flats', { tint: DRAB }], [11.5, 'blind', { tint: DRAB }], [21.97, 'flats', { tint: DRAB }]],
    1: [[5.2, 'flats'], [10.53, 'flats']],
    2: [[1.63, 'blind', { tint: YELLOW }]],
  },
  plain: [['M', 0, 19.7, -0.8, 4.6, 0, 0xcdb48a], ['M', 19.7, null, -0.8, 4.6, 0, 0x8fb39a], ['L', 0, 6.6, -0.8, 4.6, 0, 0x1b181b], ['L', 6.6, null, -0.8, 4.6, 0, 0xcdb48a], ['S', 0, null, -0.8, 4.6, 0, 0xcdb48a]],
  panes: [['M', 6.1, 8, 0, 2.9, 0.05, DOOR], ...[0, 1, 2, 3].flatMap((k) => [['M', 3.2, 4.8, up(k), up(k) + 3.1, 0.04, WINDOW, 0, 1, k + 1], ['M', 9.4, 11, up(k), up(k) + 3.1, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['M', 0, 21.9, 4.22, 4.5, 0, 1.35, 0xa89c88], ['L', 6.65, 10.5, 4.22, 4.5, 0, 1.3, 0xa89c88],
    ...[[0.05, 0.95], [2.4, 2.7], [5.2, 6], [8.1, 9], [11, 11.6], [14.4, 15.4], [18.6, 19.5]].map(([a, z]) => ['M', a, z, -0.8, 3.4, 0, 0.14, STONE]),
    ['L', 8.45, 9.15, -0.8, 3.4, 0, 0.14, STONE], ['L', 10, 10.5, -0.8, 3.4, 0, 0.14, STONE],
    ['M', 14.7, 15.6, 3.5, 4.12, 0, 0.4, 0xd3d1c9], ['M', 5.35, 5.95, 0.6, 1.5, 0.14, 0.4, 0xa9aaa6],
    ['L', 0.05, 4.4, 3.2, 4.05, 0, 5.3, 0x1b1a1d], ['L', 0.1, 0.3, -0.4, 3.2, 5, 5.2, 0x1b1a1d], ['L', 4.18, 4.32, -0.4, 3.2, 5.08, 5.22, 0xdedcd6], ['L', 4.4, 6.6, 3.45, 4.1, 0, 0.7, 0x1b1a1d],
  ],
  rails: [['M', 2.7, 5.3, 4.5, 0.95, 1.3, 'bars', 0x77756e], ['M', 8.8, 11.5, 4.5, 0.95, 1.3, 'bars', 0x77756e], ['L', 0.5, 7, -0.1, 0.95, 8.4, 'bars', 0x3d3a36]],
  boards: [
    ['L', 0.05, 6.55, 0, 3.4, 0.05, 'cafe', 0.2], ['L', 0.1, 4.38, 3.22, 4.03, 5.34, 'mikel', 0.5], ['L', 0.15, 1.25, 2.95, 4.05, 5.4, 'badge', 0.4], ['side', 0.02, 5.25, 3.22, 4.03, 0.04, 'fringe'], ['L', 4.45, 6.58, 3.47, 4.08, 0.74, 'fringe'],
    ['L', 6.7, 8.4, 0, 3.4, 0.05, 'sale', 0.15], ['L', 9.2, 9.95, 0, 3.4, 0.05, 'lamps', 0.12], ['M', 1, 2.35, 0, 3.4, 0.05, 'lamps', 0.12], ['M', 2.75, 5.15, 0, 3.4, 0.05, 'lamps', 0.12],
    ['M', 9.05, 10.95, 0, 3.3, 0.05, 'mesh'], ['M', 11.65, 14.35, 0, 3.2, 0.05, 'barber', 0.08], ['M', 15.45, 18.55, 0, 3.3, 0.05, 'shut'], ['M', 9, 11.2, 3.45, 4.05, 0.2, 'pale'], ['M', 12.6, 13.6, 3.35, 4.1, 0.16, 'brown'], ['M', 11.2, 11.4, 2.1, 2.8, 0.3, 'pole', 0.3],
  ],
  pictures: { cafe: [520, 272, cafe], mikel: [470, 90, mikel], badge: [130, 130, badge], fringe: [300, 48, fringe], sale: [190, 370, lamps(true)], lamps: [200, 280, lamps(false)], mesh: [170, 290, grille('#2c302e', '#7d7f78', '#4c5653')], barber: [240, 285, grille('#4a3626', '#a07a52', '#7b6248')], shut: [160, 170, slats('#55564f', '#43443f', 8)], pale: [240, 66, pale], brown: [110, 82, brown], pole: [22, 76, pole] },
  street: [['planter', 'L', 1, 6], ['planter', 'L', 3.4, 6], ['bush', 'L', 5.3, 5.6, 0.5], ...[1.5, 5.5, 9.5, 13.5].map((u) => ['bollard', 'M', u, 2.6])],
  glows: [['L', 2.4, 2.4, 3.4, 3, 2, 1], ['L', 7.6, 1.2, 2.2, 1.6, 1.8, 1]],
};

const WALL = 0x66686a;
function sklavenitis(g, w, h) {
  slats('#5b5752', '#46433f', 5)(g, w, h);
  (g.fillStyle = '#e8792b'), g.beginPath(), g.arc(h * 0.62, h * 0.5, h * 0.4, 0, 7), g.fill(), g.fillRect(h * 0.62, h * 0.06, h * 0.46, h * 0.3), g.fillRect(h * 0.14, h * 0.66, h * 0.46, h * 0.28);
  (g.fillStyle = '#b8352a'), g.beginPath(), g.arc(h * 0.62, h * 0.5, h * 0.2, 0, 7), g.fill(), (g.strokeStyle = '#e8792b'), (g.lineWidth = 3), g.beginPath(), g.arc(h * 0.62, h * 0.62, h * 0.18, 3.6, 5.8), g.stroke();
  says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.58, h * 0.54, w * 0.78, 'plain', h * 0.74, '#eeeeec');
}
function poster(g, w, h) { // the actors in the photograph are left out: only the title, the colours and the hair-dryer
  ground(g, w, h, '#e9e8e8'); const r = dice(9); (g.strokeStyle = '#77757a'), (g.lineWidth = 1.5); for (let k = 0; k < 22; k++) { const x = w * r(), y = h * 0.16 * r() + 6; g.beginPath(), g.arc(x, y, 3 + 4 * r(), 0, 5), g.lineTo(x + 14 * r(), y + 7), g.stroke(); }
  says(g, 'ΣΕΣΟΥΑΡ', w * 0.17, h * 0.36, w * 0.3, 'plain', h * 0.24, '#26242a', 800), says(g, 'για ΔΟΛΟΦΟΝΟΥΣ', w * 0.17, h * 0.55, w * 0.3, 'plain', h * 0.14, '#4a474e', 400), (g.fillStyle = '#26242a'), g.fillRect(w * 0.02, h * 0.8, w * 0.2, h * 0.12);
  const hues = ['#c23b7d', '#4fa579', '#aebac6', '#2b2a33', '#8d2b4c', '#2f3b52']; for (let k = 0; k < 150; k++) { const x = r(), n = Math.min(5, Math.floor(x * 6)); (g.globalAlpha = 0.75), (g.fillStyle = hues[n]), g.beginPath(), g.ellipse(w * (0.38 + 0.56 * x), h * (0.42 + 0.56 * Math.sqrt(r())), 5 + 9 * r(), 4 + 8 * r(), 3 * r(), 0, 7), g.fill(); } g.globalAlpha = 1;
  (g.fillStyle = '#3f62a8'), g.beginPath(), g.arc(w * 0.62, h * 0.42, h * 0.09, 0, 7), g.fill(), g.fillRect(w * 0.62, h * 0.36, w * 0.06, h * 0.09), g.fillRect(w * 0.615, h * 0.45, w * 0.014, h * 0.2);
}
function pierced(g, w, h) { ground(g, w, h, '#77787a'), (g.fillStyle = '#2b2c2f'); const a = w / 14; for (let y = a * 0.3; y < h; y += a) for (let k = 0; k < 14; k++) g.fillRect(k * a + a * 0.2, y, a * 0.62, a * 0.62); }
function bricks(g, w, h) { ground(g, w, h, '#b07a5e'), (g.fillStyle = '#c29a80'); for (let y = 0, k = 0; y < h; y += 7, k++) { g.fillRect(0, y, w, 1.5); for (let x = (k % 2) * 9; x < w; x += 18) g.fillRect(x, y, 1.5, 7); } }
function market(g, w, h) { bricks(g, w, h), says(g, 'Supermarket', w * 0.5, h * 0.2, w * 0.6, 'slab', h * 0.1, '#b3261f'); }
function doors(g, w, h) { ground(g, w, h, '#a87d2c'); for (let k = 0; k < 4; k++) (g.fillStyle = '#2d2718'), g.fillRect(w * (0.03 + 0.245 * k), h * 0.06, w * 0.2, h * 0.16), g.fillRect(w * (0.03 + 0.245 * k), h * 0.27, w * 0.2, h * 0.66), (g.fillStyle = '#d8b557'), g.fillRect(w * (0.03 + 0.245 * k), h * 0.58, w * 0.2, h * 0.03); }

const theatre = {
  name: 'alexandras-mayromichali theatre', at: AT, seed: 14754, levels: 5, gf: 7.4, fh: 2.6, back: 0, first: 9, paint: WALL, slab: [0.2, 0x5c5e60],
  ring: [[0.32, 16.07, 1], [25.99, 22.16, 0], [20.8, 44.9, 2], [-5.8, 39.3, 2], [-2.7, 31, 0]],
  frames: { T: { wall: 0 } },
  panes: [], cloths: [],
  storeys: { 0: [[26.38, 'blind']] },
  plain: [['T', 0, null, -0.8, 7.4, 0, 0xcfc8b6]],
  boxes: [
    ['T', 0, 26.3, 4.6, 7.3, 0, 1.4, 0x65676b], ['T', 0.02, 0.45, 7.4, 17.8, 0, 0.45, 0x707274],
    ...[17.7, 19.85, 22, 24.2].map((u) => ['T', u, u + 0.45, 7.4, 18, 0, 0.45, 0x707274]),
    ['T', 12.35, 13.15, -0.6, 3.9, 0, 0.2, 0x8f9aa3], ['T', 25.6, 26.25, -0.6, 3.5, 0, 4.2, 0xd9d5ca], ['T', 19.2, 25.6, -0.6, 0.45, 0.1, 2.6, 0x8d8a83], ['T', 19.2, 25.6, -0.6, 0.2, 2.6, 3.1, 0x99968e],
    ['T', 14.6, 24.2, 17.8, 19.5, -0.6, -0.4, 0xb9b39f],
    ...[...Array(11)].map((_, k) => ['T', 1.4 + 1.5 * k, 1.65 + 1.5 * k, 16.1, 16.8, 0, 0.04, 0x3c3e41]),
  ],
  rails: [['T', 2, 14.6, 17.8, 1.7, -0.4, 'net', 0xd9dcda], ['T', 19.3, 25.5, 0.45, 0.95, 2.5, 'bars', 0x3d3a36], ['T', 2, 14.5, -0.1, 0.95, 12.1, 'bars', 0x3d3a36]],
  boards: [
    ['T', 5.2, 22.4, 4.75, 7.2, 1.44, 'sklavenitis', 0.5], ['T', 0.8, 17.2, 8.2, 13, 0.12, 'poster', 0.15], ['T', 6, 13, 13.4, 15.6, 0.06, 'lampeti'], ['T', 18.1, 24.25, 7.45, 17.7, 0.05, 'pierced'], ['T', 2, 10.5, 17.85, 18.7, 0.1, 'summer'],
    ['T', 0.2, 2.5, 0, 3.3, 0.06, 'doors', 0.25], ['T', 7.5, 12.3, 0, 3.7, 0.06, 'shut'], ['T', 13.2, 19.6, 0, 3.7, 0.06, 'shut'], ['T', 19.65, 23.9, 0, 3.7, 0.06, 'market'], ['T', 24.1, 25.4, 0.45, 3, 0.06, 'dark'],
  ],
  pictures: {
    sklavenitis: [690, 98, sklavenitis], poster: [640, 187, poster], lampeti: plate(330, 104, '#66686a', [['ΘΕΑΤΡΟ', 0.24, 'slab', 34, '#d23a30'], ['ΛΑΜΠΕΤΗ', 0.7, 'slab', 58, '#d23a30']]), summer: plate(400, 40, '#5d6366', [['θερινή σκηνή', 0.54, 'brush', 32, '#c8322c']]),
    pierced: [252, 420, pierced], doors: [180, 258, doors], shut: [200, 185, slats('#4c4b48', '#383735', 6)], market: [340, 296, market], dark: plate(40, 80, '#23302b', []),
  },
  street: [['clear', 'T', 11.3, 9.8, 2.5, 'tree'], ['kiosk', 'T', 9.5, 7.4, 3]],
  glows: [['T', 1.4, 1.4, 2.6, 2.4, 1.8, 1]],
};

// No house of this corner stands on 22_20, but the pavement of Αλεξάνδρας before it does: without the empty entry that piece never asks for this file, and the kiosk, planters and bollards are missing.
export const PORTRAITS = { '22_21': { 14752: flats, 14754: theatre }, '22_20': {} };
