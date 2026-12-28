// Ιωσήφ Μομφεράτου with Πολυζωίδου. Measured on Mapillary 1586217045112237 (June 2022), 316190640526876 and 1034610370478542 (May 2022), and on 523353756177612, 340742088094769, 3469880996572548, 5233640613351809, 149575094187029, 146640404484422 (February 2022).
// 316190640526876 was taken further from the wall than its place on the map says: heights of doors give the scale there, and by it the garage and the shop beside it are houses of their own.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1083, -1700];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#3b4648', b = '#14191b') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 14; k++) g.quadraticCurveTo(x + (w * (k - r())) / 14, y + h * r(), x + (w * k) / 14, y + h * r()); g.stroke(); };
const lines = (g, x, y, w, h, n, col) => { for (let k = 0; k < n; k++) box(g, col, x, y + (h * k) / n, w * (0.6 + 0.4 * ((k * 7) % 5) / 5), (h / n) * 0.45); };
const mesh = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2.5); };
const lattice = (back, wire, note) => (g, w, h) => { ground(g, w, h, '#9a9d9b'), glass(g, 5, 5, w - 10, h - 10, back, '#1d2224'); if (note) box(g, note, w * 0.12, h * 0.42, w * 0.76, h * 0.13); mesh(g, 5, 5, w - 10, h - 10, 12, wire), box(g, '#8b8f8e', w / 2 - 3, 0, 6, h); };

const ORANGE = '#e4571f';
const badges = (g, x, y, w, h, n, down) => { for (let k = 0; k < n; k++) { const a = down ? x + w / 2 : x + (w * (k + 0.5)) / n, b = down ? y + (h * (k + 0.5)) / n : y + h * 0.4, r = down ? w * 0.3 : h * 0.24; (g.strokeStyle = '#fbeee6'), (g.lineWidth = 2.5), g.beginPath(), g.arc(a, b, r, 0, 7), g.stroke(), box(g, '#fbeee6', a - r * 0.4, b - r * 0.4, r * 0.8, r * 0.8); if (!down) box(g, '#f6cdb8', a - r, y + h * 0.78, r * 2, 3); } };
const insurance = (g, w, h, top) => {
  box(g, ORANGE, 0, 0, w, top); says(g, 'NP', w * 0.16, top * 0.36, w * 0.26, 'plain', top * 0.52, '#ffffff', 800), says(g, 'Ασφαλιστική', w * 0.62, top * 0.42, w * 0.58, 'slab', top * 0.27, '#5c2a18');
  box(g, '#a9a6a2', 0, top * 0.64, w, top * 0.24), says(g, 'Συνεπής', w * 0.56, top * 0.76, w * 0.3, 'plain', top * 0.17, '#ffffff'), lines(g, w * 0.73, top * 0.72, w * 0.22, top * 0.14, 1, '#f1efec');
};
function npSide(g, w, h) { ground(g, w, h, '#e9e4dc'), g.save(), g.translate(5, 5), insurance(g, w - 10, h, h * 0.36), g.restore(), glass(g, 5, h * 0.4, w - 10, h * 0.31), box(g, '#cfd3d2', w * 0.62, h * 0.4, 4, h * 0.31), box(g, ORANGE, 5, h * 0.72, w - 10, h * 0.26), badges(g, 8, h * 0.74, w - 16, h * 0.22, 7); }
function npFront(g, w, h) { ground(g, w, h, '#1c1c1d'), insurance(g, w, h, h * 0.36), glass(g, 6, h * 0.37, w * 0.62, h * 0.61, '#4b4540', '#1a1614'), box(g, ORANGE, w * 0.64, h * 0.36, 7, h * 0.64), glass(g, w * 0.67, h * 0.37, w * 0.31, h * 0.61, '#3e4244', '#141617'), box(g, ORANGE, 0, h * 0.36, 7, h * 0.64), box(g, '#eef0ee', w * 0.75, h * 0.6, 16, 20); }
function npStrip(g, w, h) { ground(g, w, h, ORANGE), says(g, 'NP', w / 2, h * 0.05, w * 0.9, 'plain', w * 0.55, '#ffffff', 800), badges(g, 0, h * 0.1, w, h * 0.88, 7, true); }
function kiosk(g, w, h) {
  ground(g, w, h, '#17181a'); const r = dice(9); glass(g, 6, 6, w - 12, h - 10, '#3a2f28', '#0e0f10');
  for (let k = 0; k < 70; k++) box(g, ['#a8382c', '#d3a63a', '#5c8b56', '#d8d2c4', '#3d6a9a'][k % 5], w * (0.04 + 0.5 * r()), h * (0.34 + 0.1 * (k % 6)), 11, 13);
  box(g, '#0b0c0d', w * 0.6, h * 0.12, w * 0.34, h * 0.88), box(g, '#2a0d0d', w * 0.58, h * 0.13, w * 0.38, h * 0.1), lines(g, w * 0.61, h * 0.15, w * 0.32, h * 0.07, 2, '#ff3b2a');
}
function cafe(g, w, h) { ground(g, w, h, '#a5461f'); for (const x of [0.04, 0.52]) glass(g, w * x, h * 0.05, w * 0.44, h * 0.7, '#3d423c', '#15140f'); lines(g, w * 0.12, h * 0.22, w * 0.26, h * 0.3, 7, 'rgba(235,230,215,.6)'), box(g, '#7c3114', 0, h * 0.8, w, h * 0.03); }
const kioskSign = (g, w, h) => { ground(g, w, h, '#1a1b1d'), scrawl(g, w * 0.1, h * 0.12, w * 0.5, h * 0.36, '#e8e6e0', 5), says(g, 'kiosky', w * 0.24, h * 0.72, w * 0.32, 'plain', h * 0.3, '#e8e6e0'), lines(g, w * 0.44, h * 0.66, w * 0.24, h * 0.16, 1, '#bdbab2'); };
const stripes = (g, w, h) => { ground(g, w, h, '#e6e3dc'); for (let x = 0; x < w; x += 20) box(g, '#3a3b3f', x, 0, 10, h); };
const oldHouse = (g, w, h) => { // of what is written on this wall only the colours are kept
  ground(g, w, h, '#a5a197'); box(g, '#7d7a72', 0, h * 0.66, w, h * 0.34), box(g, '#8d8980', 0, h * 0.63, w, 7);
  for (const x of [0.08, 0.72]) box(g, '#5d5a54', w * x, h * 0.14, w * 0.15, h * 0.46), box(g, '#77736b', w * (x + 0.012), h * 0.17, w * 0.126, h * 0.42);
  scrawl(g, w * 0.28, h * 0.36, w * 0.18, h * 0.14, '#8a2f38', 7), scrawl(g, w * 0.48, h * 0.35, w * 0.2, h * 0.14, '#8a2f38', 23), scrawl(g, w * 0.3, h * 0.74, w * 0.4, h * 0.13, '#33333a', 41), scrawl(g, w * 0.4, h * 0.14, w * 0.09, h * 0.12, '#3a66a5', 3);
};
const tags = (g, w, h) => { ground(g, w, h, '#a39e92'), box(g, '#99948a', 0, h * 0.9, w, h * 0.1), scrawl(g, w * 0.05, h * 0.5, w * 0.4, h * 0.12, '#40403f', 8), scrawl(g, w * 0.5, h * 0.55, w * 0.4, h * 0.1, '#7a4660', 12), scrawl(g, w * 0.3, h * 0.7, w * 0.42, h * 0.12, '#dcdad4', 19); };
// The plates on the side walls cannot be read in any photo.
const streetName = [80, 44, (g, w, h) => { ground(g, w, h, '#24407c'), lines(g, w * 0.14, h * 0.18, w * 0.72, h * 0.72, 3, '#dfe5ee'); }];

const TAN = 0xb7a68c, BLACK = 0x202123;
const np = {
  name: 'momferatou-polyzoidou np', at: AT, seed: 22867, levels: 5, gf: 4.3, fh: 3.15, back: 1, first: 1, sun: true, paint: TAN, slab: [0.24, 0xcbbfa9],
  ring: [[3, -20.1, 2], [5.4, -19.5, 2], [6, -22, 2], [12.2, -20.6, 2], [12.7, -22.9, 0], [25.9, -20.1, 1], [21.5, -1, 1], [-0.1, -6.2, 0]],
  frames: { N: { wall: 5 }, M: { wall: 6 } }, flats: { rail: 'bars', iron: 0xa9a89f, cloth: 0x3c8468, stripes: false }, worn: 0.25,
  storeys: { 5: [[11, 'flats'], [19.6, 'blind', { tint: 0xd9d4c8, worn: 0.5 }]], 6: [[0.7, 'blind'], [6.2, 'flats'], [8.2, 'blind'], [12.3, 'flats'], [14.8, 'blind'], [22.21, 'flats']] },
  plain: [['N', 0, 11, -0.8, 4.3, 0, 0xa39e92], ['N', 11, null, -0.8, 4.3, 0, 0x9d998f], ['M', 0, 15.8, -0.8, 4.3, 0, 0xa79c88], ['M', 15.8, null, -0.8, 4.3, 0, BLACK]],
  panes: [['M', 0.4, 3.2, 0.1, 3, 0.05, SHOP, OFFICE], ['M', 11.5, 12.7, 0, 2.7, 0.05, DOOR],
    ...[0, 1, 2].flatMap((k) => [['M', 6.3, 8.1, 4.3 + 3.15 * k, 7.43 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['M', 12.6, 14.5, 4.3 + 3.15 * k, 7.43 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['N', 0, 0.68, -0.8, 4.25, 0, 0.06, BLACK], ['N', 5.9, 7, 1.7, 3.2, 0, 0.05, 0x7d3f33], ['M', 0, 0.3, -0.8, 4.25, 0, 0.12, 0x8d9194], ['M', 3.25, 3.6, -0.8, 4.25, 0, 0.1, 0x9b968b], ['M', 6.55, 7.1, -0.8, 4.25, 0, 0.1, 0x9b968b], ['M', 9.7, 11.3, -0.8, 4.25, 0, 0.08, 0xc3bbaa], ['M', 12.8, 13.25, -0.8, 4.25, 0, 0.1, 0xb9ae9a], ['M', 14.2, 15.2, 3.35, 4, 0, 0.35, 0xd6d6d0]],
  cloths: [['M', 11.2, 13.9, 3.3, 1.7, 1.4, 0xd8d3c6], ['M', 14, 17.4, 3.3, 1.7, 1.4, 0xd9d6cf], ['M', 15.2, 21.9, 7.3, 2.1, 1.5, 0x4c9a7a], ['M', 0.9, 6, 7.3, 2.1, 1.5, 0x3f8a6c], ['M', 8.6, 12, 10.4, 1.4, 0.8, 0x2f7f70], ['M', 15.2, 21.9, 10.4, 1.4, 0.7, 0x2c6d56], ['N', 0.6, 6, 10.4, 1.5, 1, 0x2f7a60]],
  boards: [['N', 0.75, 3.45, 0.75, 3.35, 0.07, 'npSide', 0.25], ['N', 0.85, 1.45, 3.5, 3.85, 0.05, 'street'], ['N', 3.5, 5.88, -0.1, 4.25, 0.04, 'tags'], ['N', 7.02, 11.08, -0.1, 4.25, 0.04, 'tags'], ['N', 11.1, 19.5, -0.1, 4.2, 0.04, 'old'],
    ['M', 18.85, 21.55, 0, 3.4, 0.07, 'npFront', 0.25], ['M', 21.62, 22.08, 0.5, 2.7, 0.07, 'strip', 0.15], ['M', 15.85, 18.75, 0, 2.95, 0.06, 'kiosk', 0.3], ['M', 15.9, 18.8, 3.4, 4.15, 0.07, 'sign', 0.3], ['M', 13.3, 15.75, 0, 2.95, 0.06, 'cafe', 0.25], ['M', 14, 17.4, 2.5, 3.2, 0, 'stripes', 0, 'cloth'],
    ['M', 3.7, 6.5, 0, 3.2, 0.05, 'mesh'], ['M', 7.2, 9.6, 0, 3.2, 0.05, 'yellow', 0.08]],
  pictures: { npSide: [324, 312, npSide], npFront: [300, 378, npFront], strip: [56, 264, npStrip], kiosk: [290, 295, kiosk], sign: [290, 75, kioskSign], cafe: [220, 266, cafe], stripes: [340, 40, stripes], old: [560, 287, oldHouse], tags: [260, 330, tags], street: streetName, mesh: [200, 230, lattice('#59605f', '#a9adab')], yellow: [200, 266, lattice('#4b5152', '#9da19f', '#c9a02c')] },
  glows: [['M', 17.2, 1.3, 3, 2.4, 2, 1.2], ['M', 14.5, 1.3, 2.6, 2, 1.9, 1]],
  street: [['orange', 'M', 3.4, 1.9, 1], ['orange', 'M', 8, 1.9, 1], ['orange', 'M', 12.4, 1.9, 1.1], ['orange', 'M', 18.7, 1.9, 0.7], ['bollard', 'N', 0.4, 1.3]],
};

/** The words of its board are a family's name: only the strokes are here. */
const script = (g, w, h) => { ground(g, w, h, '#cfc6b2'), scrawl(g, w * 0.04, h * 0.14, w * 0.52, h * 0.7, '#3a2c22', 31), lines(g, w * 0.62, h * 0.2, w * 0.33, h * 0.62, 3, '#6d6252'); };
const curtain = (g, w, h) => { ground(g, w, h, '#8b8474'); for (let x = 0; x < w; x += 9) box(g, x % 2 ? '#6f6859' : '#a39b89', x, 0, 4, h); box(g, '#4b463c', 0, 0, w, 7); };
const shopHouse = {
  name: 'momferatou-polyzoidou script', at: AT, seed: 22869, levels: 5, gf: 4.2, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd2c39c, slab: [0.24, 0xd9d2c0],
  ring: [[-4.6, -25.5, 2], [-2.4, -25, 2], [-1.7, -28.8, 2], [0, -28.5, 2], [0.4, -30.3, 2], [4.8, -29.5, 2], [3, -20.1, 0], [-0.1, -6.2, 1], [-8.1, -8.3, 0]],
  frames: { S: { wall: 7 } }, flats: { rail: 'bars', iron: 0xd9d8d0, cloth: 0x3f8a6c, stripes: false },
  storeys: { 7: [[7.7, 'flats'], [8.27, 'blind']] }, plain: [['S', 0, null, -0.8, 4.2, 0, 0x8f8878]],
  panes: [['S', 1.9, 3, 0, 2.6, 0.05, SHOP, SMALL], ['S', 6.5, 7.6, 0, 2.5, 0.05, DOOR]], boxes: [['S', 7.8, 8.25, -0.8, 4.15, 0, 0.1, 0xb9b3a4], ['S', 0, 0.4, -0.8, 4.15, 0, 0.08, 0xc9bf9f]],
  cloths: [['S', 3.4, 7.2, 7, 2, 1.5, 0x4c9a7a]],
  boards: [['S', 2.2, 5.2, 2.75, 3.4, 0.08, 'script'], ['S', 3.4, 6.1, 0, 2.6, 0.05, 'curtain']], pictures: { script: [330, 72, script], curtain: [200, 192, curtain] },
  street: [['orange', 'S', 0.6, 1.9, 1.1]],
};
const garageDoor = (g, w, h) => { ground(g, w, h, '#1b1a18'), glass(g, 0, 0, w, h, '#3d3a34', '#0f0f0e'), box(g, '#6d675b', w * 0.86, 0, w * 0.14, h), box(g, '#4d483f', 0, h * 0.86, w, h * 0.14); };
const terraces = {
  name: 'momferatou-polyzoidou garage', at: AT, seed: 22866, levels: 6, gf: 3.4, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xc9c2b2, slab: [0.45, 0xe2dfd6],
  ring: [[-11.8, -30.1, 2], [-13.2, -30.4, 2], [-12.4, -34.2, 2], [-2.9, -32.1, 2], [-4.6, -25.5, 0], [-8.1, -8.3, 1], [-16.3, -10.3, 0]],
  frames: { S: { wall: 5 } }, flats: { rail: 'wall', iron: 0x8d7458, cloth: false }, storeys: { 5: [[8.44, 'flats']] }, plain: [['S', 0, null, -0.8, 3.4, 0, 0xbdb6a6]],
  boards: [['S', 2.8, 7.2, 0, 2.7, 0.05, 'garage']], pictures: { garage: [240, 147, garageDoor] },
};

const boarded = (g, w, h) => { ground(g, w, h, '#6d6a60'), box(g, '#c9a62e', w * 0.12, 0, w * 0.76, h * 0.26), box(g, '#2d4a86', 0, h * 0.27, w, 9), box(g, '#8a7b60', 5, h * 0.32, w * 0.62, h * 0.68), box(g, '#2e86a6', w * 0.03, h * 0.58, w * 0.18, h * 0.36), box(g, '#e6eef0', w * 0.06, h * 0.7, w * 0.12, h * 0.08), box(g, '#b58a92', w * 0.32, h * 0.4, w * 0.2, h * 0.26), glass(g, w * 0.69, h * 0.32, w * 0.27, h * 0.68, '#4a4d4d', '#22252a'), scrawl(g, w * 0.3, h * 0.72, w * 0.36, h * 0.18, '#a33a3a', 14); };
const grille = (g, w, h) => { ground(g, w, h, '#5b5f5e'), box(g, '#c8c2b4', 0, 0, w, h * 0.2), lines(g, w * 0.08, h * 0.04, w * 0.8, h * 0.13, 2, '#b04a3a'), glass(g, 4, h * 0.24, w - 8, h * 0.74, '#4d4a42', '#1f1f1e'); for (let x = 6; x < w; x += 13) box(g, '#6f9fa3', x, h * 0.36, 4, h * 0.62); box(g, '#6f9fa3', 0, h * 0.36, w, 6), box(g, '#6f9fa3', 0, h * 0.94, w, 6); };
const club = (green) => (g, w, h) => {
  ground(g, w, h, '#d5d7d4'); for (const x of [0.03, 0.35, 0.67]) glass(g, w * x, h * 0.03, w * 0.3, h * 0.94, '#5d6b69', '#1d2424');
  if (green) for (const x of [0.03, 0.35, 0.67]) box(g, '#1f8a5a', w * x, h * 0.28, w * 0.3, h * 0.16), lines(g, w * (x + 0.04), h * 0.3, w * 0.2, h * 0.11, 3, '#dfeee4');
  if (green) box(g, '#eef0ec', w * 0.72, h * 0.58, w * 0.14, h * 0.08), box(g, '#eef0ec', w * 0.4, h * 0.6, w * 0.12, h * 0.08);
  for (let x = 4; x < w; x += 12) box(g, '#e4e5e1', x, h * (green ? 0.06 : 0.5), 4, h * (green ? 0.4 : 0.5)); box(g, '#e4e5e1', 0, h * (green ? 0.46 : 0.5), w, 6);
};
const coffeeSign = (g, w, h) => { ground(g, w, h, '#e0952c'), says(g, 'Σπιτικό', w * 0.4, h * 0.52, w * 0.56, 'slab', h * 0.72, '#8c1f1a'), says(g, 'ΚΑΦΕ', w * 0.82, h * 0.6, w * 0.24, 'plain', h * 0.36, '#4a2413'); };
const sognio = (g, w, h) => { ground(g, w, h, '#d8d6cf'), says(g, 'Sognio', w * 0.5, h * 0.44, w * 0.8, 'brush', h * 0.66, '#55565a'), box(g, '#9a9a98', w * 0.3, h * 0.84, w * 0.42, 3); };
const row = {
  name: 'momferatou-polyzoidou row', at: AT, seed: 2438, levels: 5, gf: 4.3, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xb9a88e, slab: [0.26, 0xd8cabb],
  ring: [[-26, 16.5, 2], [-21.9, 8.3, 2], [-27.6, 7.2, 0], [-24.7, -3.7, 1], [-5.2, 1.2, 1], [-14.9, 20.1, 0]],
  frames: { K: { wall: 3 }, L: { wall: 4 } }, flats: { rail: 'bars', iron: 0xd6d2c8, cloth: 0x3d5a52, stripes: false }, worn: { L: 0.5 },
  storeys: { 3: [[20.11, 'flats']], 4: [[7, 'flats'], [21.24, 'blind', { tint: 0x9f8c74 }]] },
  plain: [['K', 0, null, -0.8, 4.3, 0, 0xc6c3b8], ['L', 0, null, -0.8, 4.3, 0, 0x9f8c74, 0.5]],
  panes: [['K', 7, 9, 0.05, 2.75, 0.05, SHOP, CAFE], ['K', 9.7, 12, 0.05, 2.7, 0.05, BIG, CLOTHES], ['L', 8.8, 10.1, 0, 2.4, 0.05, DOOR]],
  boxes: [['K', 6.75, 6.98, -0.8, 3.85, 0, 0.12, 0x7c2a1e], ['K', 9.02, 9.25, -0.8, 3.85, 0, 0.12, 0x7c2a1e], ['K', 6.98, 9.02, 3.32, 3.85, 0, 0.05, 0x2c2320], ['K', 7.6, 8.4, 3.4, 3.95, 0.05, 0.4, 0xd6d6d0], ['K', 11.2, 12, 3.4, 3.95, 0, 0.35, 0xd6d6d0], ['K', 17.5, 17.9, -0.8, 4.25, 0, 0.12, 0x9ba4ad]],
  boards: [['K', 0.3, 3.1, 0, 3.6, 0.05, 'bay'], ['K', 3.8, 6.5, 0, 3.6, 0.05, 'green', 0.12], ['K', 6.9, 9.1, 2.8, 3.3, 0.14, 'coffee', 0.4], ['K', 9.8, 11.7, 2.75, 3.4, 0.14, 'sognio', 0.4], ['K', 12.5, 15.1, 0, 3.7, 0.05, 'boarded'], ['K', 15.2, 17.4, 0, 3.4, 0.05, 'grille'], ['K', 18, 20, 0, 3, 0.05, 'roller'], ['L', 20.2, 20.8, 3.2, 3.55, 0.05, 'street']],
  pictures: { bay: [250, 321, club(false)], green: [270, 360, club(true)], coffee: [264, 60, coffeeSign], sognio: [228, 78, sognio], boarded: [234, 333, boarded], grille: [220, 340, grille], roller: [160, 240, roller('#77797a', '#54575a')], street: streetName },
  glows: [['K', 8, 1.3, 2.4, 2, 2, 1.2], ['K', 10.9, 1.3, 2.6, 2, 2, 1.3]],
  street: [['orange', 'K', 2, 1.9, 1], ['orange', 'K', 13.6, 1.9, 1], ['orange', 'K', 19.9, 1.9, 1.1]],
};

const BLUE = 0x6f9cc4, UMBER = 0x9c8160, YELLOW = 0xd0bb8a;
const posters = (g, w, h) => { ground(g, w, h, '#9fb4bb'), glass(g, 6, 6, w - 12, h - 12, '#8fa3a5', '#4e5a5c'), box(g, '#b9c6c9', w / 2 - 3, 0, 6, h); ['#2f8a4a', '#1f1f24', '#7d2a55', '#24242b', '#8b3560', '#d8c983', '#e6e2d6'].forEach((c, k) => { const x = w * (0.04 + 0.13 * k + (k > 4 ? 0.04 : 0)); box(g, c, x, h * 0.24, w * 0.115, h * 0.2), lines(g, x + 4, h * 0.27, w * 0.08, h * 0.12, 4, k > 4 ? '#7d2a2a' : '#e9c95a'); }); };
const ironDoor = (g, w, h) => { ground(g, w, h, '#6b6252'), glass(g, 6, 6, w - 12, h - 6, '#3a342b', '#15120e'); for (let x = 10; x < w; x += 14) box(g, '#7d7058', x, 6, 4, h); for (const y of [0.25, 0.62]) box(g, '#7d7058', 6, h * y, w - 12, 5); box(g, '#8f8168', w / 2 - 4, 0, 8, h); };
const shutter = (g, w, h) => { ground(g, w, h, '#8f9491'), box(g, '#b3b7b3', 0, 0, w, h); for (let y = 3; y < h; y += 8) box(g, '#999d99', 0, y, w, 2); mesh(g, 0, 0, w, h, 14, 'rgba(70,74,72,.55)'); };
const block = {
  name: 'momferatou-polyzoidou umber', at: AT, seed: 2433, levels: 4, gf: 4.4, fh: 3.15, back: 0, first: 1, sun: true, paint: UMBER, slab: [0.26, 0xcfc9bb],
  ring: [[-2.5, 9.9, 1], [0.8, 2.8, 1], [20.6, 7.7, 1], [18.5, 18.6, 0]],
  frames: { P: { wall: 0 }, Q: { wall: 1 }, R: { wall: 2 } }, flats: { rail: 'bars', iron: 0xc9c6bb, cloth: false }, worn: 0.25,
  storeys: { 0: [[0.7, 'blind', { tint: YELLOW }], [6, 'flats', { tint: YELLOW }], [7.83, 'blind']], 1: [[5.1, 'flats'], [8, 'blind'], [12.6, 'flats'], [16.5, 'blind'], [20.4, 'flats']], 2: [[5.2, 'flats'], [11.1, 'blind']] },
  plain: [['P', 0, 6, -0.8, 4.4, 0, YELLOW], ['P', 6, null, -0.8, 4.4, 0, 0x6f5a46], ['Q', 0, 4.3, -0.8, 4.4, 0, YELLOW], ['Q', 4.3, 15.7, -0.8, 4.4, 0, 0xb5a78f], ['Q', 15.7, null, -0.8, 4.4, 0, YELLOW], ['R', 0, null, -0.8, 4.4, 0, 0x8d7a60, 0.5]],
  panes: [['P', 1.2, 3.2, 0.5, 2.7, 0.05, SHOP, CAFE], ['Q', 16, 19.4, 0.1, 2.9, 0.05, BIG, CAFE, 2],
    ...[0, 1, 2].flatMap((k) => [['Q', 5.6, 7.6, 4.4 + 3.15 * k, 7.53 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['Q', 13.5, 15.5, 4.4 + 3.15 * k, 7.53 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['P', 0, 0.75, -0.8, 4.35, 0, 0.1, BLUE], ['Q', 19.65, 20.4, -0.8, 4.35, 0, 0.1, BLUE], ['P', 1, 6, 3.05, 3.17, 0, 0.15, 0xd4cdbd], ['P', 5.7, 6.15, -0.8, 4.35, 0, 0.12, 0xd6d1c5], ['P', 1.2, 3.2, 0, 0.45, 0, 0.06, BLUE],
    ['Q', 4.15, 4.45, -0.8, 4.35, 0, 0.12, 0xc9c0ae], ['Q', 7.8, 8.4, -0.8, 4.35, 0, 0.12, 0xc9c0ae], ['Q', 15.5, 15.85, -0.8, 4.35, 0, 0.12, 0xc9c0ae], ['Q', 16.3, 17.1, 3.1, 3.7, 0, 0.35, 0xd6d6d0],
    ['Q', -0.5, 20.9, 13.6, 13.85, 0, 0.9, 0xd5cfc1], ['P', 0, 7.8, 13.61, 13.84, 0, 0.8, 0xd5cfc1], ['R', 0, 11.1, 13.61, 13.84, 0, 0.6, 0xd5cfc1]],
  cloths: [['Q', 0.3, 4.3, 3.6, 1.7, 1.3, 0x1f8f7a], ['P', 0.9, 5.8, 7.3, 2, 1.5, 0x1c8068]],
  boards: [['P', 3.3, 5.6, 0, 2.9, 0.05, 'shutter'], ['P', 1.2, 1.75, 3.45, 3.8, 0.05, 'street'], ['Q', 0.7, 4, 0, 2.9, 0.05, 'dark'], ['Q', 4.6, 7.6, 0, 3, 0.05, 'dark'], ['Q', 8.8, 11, 0, 3.2, 0.05, 'iron'], ['Q', 11.9, 15.3, 0, 2.8, 0.05, 'posters']],
  pictures: { shutter: [200, 252, shutter], street: streetName, dark: [220, 200, lattice('#4a4d4b', '#7d807c')], iron: [200, 290, ironDoor], posters: [340, 280, posters] },
  glows: [['Q', 17.7, 1.3, 3, 2, 2, 1]],
  street: [['orange', 'Q', 0.2, 1.9, 0.9], ['orange', 'Q', 6, 1.9, 1.1], ['orange', 'Q', 12.4, 1.9, 1], ['orange', 'Q', 19.3, 1.9, 1.1], ['bollard', 'P', 0.4, 1.4], ['bollard', 'P', 1.9, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_20': { 22867: np, 22869: shopHouse, 22866: terraces, 2438: row, 2433: block } };
