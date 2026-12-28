// Παπαδιαμαντοπούλου with Θηβών and Σπηλιωτόπουλου. Measured on Mapillary 616758669983448, 1208727839856034, 483008000385766, 615842690198881, 131820572698313, 384934640361147, 1211535986243803, 3247917392135113 (August 2022)
// and on 503454558066766, 685562212470581, 1113296855900427, 114392927700559, 147917180972827 (December 2021) for what trees and buses hide in the later ones.
// Two houses stand on arcades: the ground floor of their fronts is left open and the shops hang on frames of their own, 3.5 m further in.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2979, -889];
const glass = (g, x, y, w, h, a = '#39424a', b = '#14181b') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Lines that look like small print and say nothing. */
const print = (g, x, y, w, n, step, col) => { (g.fillStyle = col); for (let k = 0; k < n; k++) for (let a = 0; a < w * (0.7 + 0.3 * ((k * 7) % 3) / 2); a += 13) g.fillRect(x + a, y + k * step, 9, step * 0.35); };

const GREEN = 0x175a4a, GREEN2 = 0x1d6652, NIGHT = 0x34363f;

function galaxy(g, w, h) {
  ground(g, w, h, '#34363f'); (g.fillStyle = '#e9e9ea');
  g.beginPath(), g.ellipse(w * 0.5, h * 0.17, h * 0.13, h * 0.14, 0, 0, 7), g.fill(), (g.strokeStyle = '#34363f'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.5, h * 0.16, h * 0.06, 0.5, 5.6), g.stroke();
  says(g, 'Galaxy', w * 0.5, h * 0.48, w * 0.6, 'slab', h * 0.36, '#f0f0f0', 500), says(g, 'Grill & Authentic Greek Cuisine', w * 0.5, h * 0.75, w * 0.8, 'plain', h * 0.1, '#d8d8da', 400);
}
const eteka = (g, w, h) => {
  ground(g, w, h, '#4d5158'), (g.fillStyle = '#e6df1f'), g.fillRect(0, h * 0.84, w, h * 0.09);
  g.beginPath(), g.arc(w * 0.09, h * 0.42, h * 0.36, 0, 7), g.fill(), (g.fillStyle = '#1d2a6b'), g.beginPath(), g.moveTo(w * 0.07, h * 0.2), g.lineTo(w * 0.115, h * 0.4), g.lineTo(w * 0.1, h * 0.72), g.lineTo(w * 0.065, h * 0.55), g.fill();
  says(g, 'ETEKA', w * 0.29, h * 0.42, w * 0.2, 'plain', h * 0.5, '#f0e926', 800);
};
const garage = (g, w, h) => {
  ground(g, w, h, '#6d7075'), glass(g, w * 0.05, h * 0.3, w * 0.9, h * 0.7, '#22262b', '#0b0d0f'), (g.fillStyle = '#33363c'), g.fillRect(0, h * 0.1, w, h * 0.19);
  says(g, 'Parking', w * 0.3, h * 0.05 + 8, w * 0.4, 'plain', h * 0.085, '#f0e926'), says(g, 'ΕΙΣΟΔΟΣ - ΕΞΟΔΟΣ', w * 0.5, h * 0.2, w * 0.7, 'plain', h * 0.075, '#f0e926');
  for (const x of [0, w * 0.95]) for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e8e4dc' : '#b9382c'), g.fillRect(x, h * (0.7 + 0.06 * k), w * 0.05, h * 0.06);
};
function uniforms(g, w, h) {
  ground(g, w, h, '#2b2d31'); (g.fillStyle = '#1f3557'), g.fillRect(w * 0.02, h * 0.02, w * 0.96, h * 0.3), glass(g, w * 0.03, h * 0.36, w * 0.94, h * 0.62, '#3d4650', '#1a1e22');
  says(g, 'ΙΑΤΡΙΚΕΣ ΜΠΛΟΥΖΕΣ', w * 0.5, h * 0.1, w * 0.86, 'plain', h * 0.11, '#eef1f3'), says(g, '& ΟΛΩΝ ΤΩΝ ΕΠΑΓΓΕΛΜΑΤΩΝ', w * 0.5, h * 0.23, w * 0.86, 'plain', h * 0.075, '#eef1f3');
  ['#d9632f', '#2e8fb5', '#e9ecee', '#e9ecee', '#5aa7c4', '#23487c', '#e9ecee'].forEach((c, k) => { const x = w * (0.08 + 0.125 * k); (g.fillStyle = c), g.fillRect(x, h * 0.48, w * 0.075, h * 0.3), g.fillRect(x - w * 0.014, h * 0.48, w * 0.103, h * 0.1); });
  (g.fillStyle = '#9aa0a5'); for (const x of [0.03, 0.34, 0.66, 0.96]) g.fillRect(w * x, h * 0.35, 5, h * 0.65);
}
/** The door of the flats: gilt frames in dark marble. */
const gilt = (g, w, h) => {
  ground(g, w, h, '#33302e'); (g.fillStyle = 'rgba(255,255,255,.07)'); for (let y = h / 6; y < h; y += h / 6) g.fillRect(0, y, w, 2);
  glass(g, w * 0.28, h * 0.04, w * 0.58, h * 0.94, '#8a6f22', '#3a2f12'), (g.fillStyle = '#c79d33'); for (const x of [0.28, 0.47, 0.66, 0.85]) g.fillRect(w * x, h * 0.04, 7, h * 0.96); for (const y of [0.04, 0.27, 0.6]) g.fillRect(w * 0.28, h * y, w * 0.58, 6);
};

const PINK = 0xcdb6a0;
const F = 3.05, G = 4;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const grill = {
  name: 'papadiamantopoul-thivon galaxy', at: AT, seed: 3944, levels: 6, gf: G, fh: F, back: 1, first: 1, sun: true, paint: PINK, slab: [0.22, 0xc3b8aa],
  ring: [[12.3, -1, 1], [41.3, -19, 0], [50, -3.3, 2], [41.5, 4.6, 2], [39.6, 1.9, 2], [35.7, 4.3, 2], [42.3, 15.8, 2], [30.2, 23.5, 1]],
  frames: { P: { wall: 0 }, T: { wall: 7 } },
  flats: { rail: 'bars', iron: 0xb9b8b2, cloth: GREEN, stripes: false },
  storeys: { 0: [[8, 'flats'], [13.8, 'blind'], [19.8, 'flats'], [22.6, 'blind'], [33.2, 'flats', { deep: 1.3 }], [34.13, 'blind']], 7: [[0.5, 'blind'], [3.9, 'flats'], [6.5, 'blind'], [12.4, 'flats'], [18.4, 'flats'], [21.4, 'blind'], [27, 'flats'], [30.34, 'blind']] },
  plain: [['P', 0, 16, -0.8, G, 0, 0xb99b74], ['P', 16, 20.8, -0.8, G, 0, 0x3a3634], ['P', 20.8, 24, -0.8, G, 0, 0xd4d2cb], ['P', 24, null, -0.8, G, 0, 0x8d867c], ['T', 0, 7, -0.8, G, 0, 0x8d867c], ['T', 7, 9.8, -0.8, G, 0, 0x5b2c2b], ['T', 9.8, 16.2, -0.8, G, 0, 0x55534f], ['T', 16.2, 28, -0.8, G, 0, 0x73767b], ['T', 28, null, -0.8, G, 0, 0xb5aa9b]],
  panes: [
    ['P', 24.5, 33.4, 0.05, 2.9, 0.05, BIG, CAFE, 4], ['T', 0.8, 6.6, 0.05, 2.9, 0.05, BIG, CAFE, 3], ['T', 7.6, 9.2, 0, 2.6, 0.05, DOOR], ['T', 20.2, 22, 0, 2.8, 0.05, SHOP, OFFICE],
    ...[1.2, 4.6, 8.4, 11.6].map((u) => ['P', u, u + 2, 0.7, 3.6, 0.04, WINDOW, 0, 1, 1]),
    ...each(4, (k) => [[8.4, 10.5], [11.2, 13.3], [20.2, 22.2]].map(([a, z]) => ['P', a, z, G + F * k, G + F * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1])),
    ...each(4, (k) => [[4.2, 6.3], [18.9, 20.9]].map(([a, z]) => ['T', a, z, G + F * k, G + F * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ['P', 33.55, 34.1, -0.8, 3.95, 0, 0.1, 0xd8d3c8], ['P', 28.8, 29.2, -0.8, 3.95, 0, 0.12, 0xd8d3c8], ['T', 0.05, 0.6, -0.8, 3.95, 0, 0.1, 0xd8d3c8],
    ['P', 21.6, 22.8, 2.4, 3.4, 0, 0.05, 0x2c2a28], ['T', 21.55, 21.8, 2.9, 4.9, 0.3, 1.2, 0x3d4148],
    ['P', 0, 34.13, 19.15 - F, 19.4 - F, 0, 0.35, 0xc3b8aa], ['T', 0, 30.34, 19.15 - F, 19.4 - F, 0, 0.35, 0xc3b8aa],
  ],
  cloths: [
    ['P', 23.9, 34.1, 3.8, 1.5, 1.5, NIGHT], ['T', 0, 6.9, 3.8, 1.5, 1.5, NIGHT],
    ...each(4, (k) => [['P', 22.9, 33, G + F * (k + 1) - 0.3, 1.5, [2.1, 2.2, 1.7, 2][k], k % 2 ? GREEN2 : GREEN], ['T', 0.6, 3.8, G + F * (k + 1) - 0.3, 1.5, [2, 1.9, 1.8, 1.2][k], GREEN], ['T', 6.7, 12.2, G + F * (k + 1) - 0.3, 1.5, [2, 1.6, 1.7, 1.4][k], k % 2 ? GREEN2 : GREEN]]),
    ['T', 12.6, 18.2, G + 2 * F - 0.3, 1.5, 1.1, GREEN2], ['T', 12.6, 18.2, G + 4 * F - 0.3, 1.5, 1, GREEN], ['P', 4.3, 7.8, G + F - 0.3, 1.6, 1.7, GREEN2], ['P', 14, 19.6, G + 2 * F - 0.3, 1.5, 1.4, GREEN], ['P', 0.2, 7.8, G + 2 * F - 0.3, 1.5, 0.8, GREEN],
    ...each(3, (k) => [['T', 4.4, 6.1, G + F * (k + 1) - 0.35, 0.8, 0.6, GREEN2]]),
  ],
  boards: [
    ['P', 28.4, 33.6, 2.42, 3.68, 0, 'papadiamantopoul-galaxy', 0.35, 'cloth'], ['T', 1, 6, 2.42, 3.68, 0, 'papadiamantopoul-galaxy', 0.35, 'cloth'],
    ['T', 16.2, 28, 2.95, 3.9, 0.1, 'papadiamantopoul-eteka', 0.6], ['T', 22.4, 27.4, 0, 2.9, 0.07, 'papadiamantopoul-garage', 0.25], ['T', 10, 15.9, 0.05, 3.3, 0.07, 'papadiamantopoul-uniforms', 0.15], ['P', 16.1, 20.7, 0, 3.8, 0.06, 'papadiamantopoul-gilt'],
  ],
  pictures: { 'papadiamantopoul-galaxy': [520, 180, galaxy], 'papadiamantopoul-eteka': [700, 56, eteka], 'papadiamantopoul-garage': [400, 232, garage], 'papadiamantopoul-uniforms': [472, 260, uniforms], 'papadiamantopoul-gilt': [276, 228, gilt] },
  glows: [['P', 29, 1.4, 3.6, 3, 2, 1.1], ['T', 3.5, 1.4, 3, 2.8, 2, 1.1], ['T', 13, 1.2, 2.8, 2, 2, 0.9]],
  street: [
    ['clear', 'T', 10.5, 3.5, 1.5, 'tree'], ['clear', 'T', 10.5, 10.5, 2, 'tree'], ['bush', 'T', 10.5, 10.5, 0.5], ['clear', 'T', 19, 3.5, 1.5, 'tree'],
    ['orange', 'P', 6.1, 1.6, 1.15], ['orange', 'P', 9.9, 1.6, 1.15], ['orange', 'P', 14.6, 1.6, 1.15], ['orange', 'P', 21.5, 1.6, 1], ['orange', 'P', 24.9, 2.9, 0.8],
    ['orange', 'T', 4.2, 2.9, 0.9], ['orange', 'T', 8, 2.9, 1.1],
    ['clear', 'P', 38.5, 17.5, 3.5, 'stuff'], ['kiosk', 'P', 37.2, 17.3, 2.6, 180], ['pine', 'P', 28, 23, 1.3], ['pine', 'P', 33, 25, 1.2],
  ],
};

const school = (g, w, h) => {
  ground(g, w, h, '#dedfe0'), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w * 0.5, h * 0.12, w * 0.88, 'plain', h * 0.11, '#3b4468', 800), print(g, w * 0.12, h * 0.26, w * 0.45, 4, h * 0.09, '#8d6a72');
  (g.fillStyle = '#b9bdc8'), g.beginPath(), g.arc(w * 0.62, h * 0.68, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#dedfe0'), g.beginPath(), g.arc(w * 0.62, h * 0.68, h * 0.08, 0, 7), g.fill(), (g.fillStyle = '#b9bdc8'), g.fillRect(w * 0.6, h * 0.56, w * 0.04, h * 0.24);
};
function koulour(g, w, h) {
  ground(g, w, h, '#1c1b1c');
  (g.shadowColor = '#f0a92c'), (g.shadowBlur = 9), says(g, 'KoulouR', w * 0.36, h * 0.1, w * 0.4, 'plain', h * 0.095, '#e8bd62', 800), says(g, 'KoulouR', w * 0.5, h * 0.185, w * 0.4, 'plain', h * 0.095, '#e8bd62', 800), (g.shadowBlur = 0);
  for (let k = 0; k < 4; k++) { const x = w * (0.08 + 0.21 * k), b = w * 0.2; glass(g, x, h * 0.32, b, h * 0.44, '#4a4238', '#17171a'); (g.fillStyle = '#5a3f28'), g.fillRect(x, h * 0.77, b, h * 0.2), (g.strokeStyle = '#2b1d12'), (g.lineWidth = 4); for (const q of [0.12, 0.2]) g.strokeRect(x + b * q, h * (0.77 + 0.2 * q), b * (1 - 2 * q), h * 0.2 * (1 - 2 * q)); }
}
/** The pastry shop: red-brown wall, blue frames, gold letters which the orange tree hides on every photograph. */
function pastry(g, w, h) {
  ground(g, w, h, '#4d2522'); const m = w / 7;
  for (const [a, z] of [[0.3, 3], [3.5, 6.4]]) { (g.fillStyle = '#24407f'), g.fillRect(a * m, h * 0.3, (z - a) * m, h * 0.7), glass(g, (a + 0.12) * m, h * 0.33, (z - a - 0.24) * m, h * 0.62, '#6a5a44', '#262320'); }
  (g.fillStyle = '#b9682d'), g.beginPath(), g.arc(m * 0.95, h * 0.62, m * 0.3, 0, 7), g.fill(), (g.fillStyle = '#24407f'), g.fillRect(m * 1.5, h * 0.3, m * 0.16, h * 0.7), g.fillRect(m * 4.6, h * 0.3, m * 0.09, h * 0.7);
  (g.fillStyle = '#e9d9a4'); for (let k = 0; k < 3; k++) g.fillRect(m * 3.9, h * (0.58 + 0.1 * k), m * 2.2, 3); for (const y of [0.62, 0.72, 0.82]) for (let k = 0; k < 9; k++) (g.fillStyle = ['#c98f4a', '#e8ddc8', '#8a4a2c'][k % 3]), g.fillRect(m * (3.9 + 0.25 * k), h * y, m * 0.16, h * 0.04);
  print(g, m * 1.2, h * 0.17, m * 1.2, 2, h * 0.055, '#b08a3a'), (g.strokeStyle = '#c79a3a'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(m * (3.8 + 0.42 * k), h * 0.2), g.quadraticCurveTo(m * (4.1 + 0.42 * k), h * 0.04, m * (4.05 + 0.42 * k), h * 0.2); g.stroke();
}
const gifts = (g, w, h) => {
  ground(g, w, h, '#d5d4d0'), (g.fillStyle = '#1b1b1d'), g.beginPath(), g.arc(w * 0.5, h * 0.15, h * 0.12, 0, 7), g.fill(), (g.strokeStyle = '#dcdcda'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.4, h * 0.17), g.bezierCurveTo(w * 0.45, h * 0.08, w * 0.5, h * 0.24, w * 0.6, h * 0.14), g.stroke();
  glass(g, w * 0.1, h * 0.4, w * 0.82, h * 0.56, '#7a6a58', '#2a2624'); for (let k = 0; k < 24; k++) (g.fillStyle = ['#e6e2d8', '#b8483c', '#c9a45c', '#8794a0'][k % 4]), g.fillRect(w * (0.13 + 0.095 * (k % 8)), h * (0.58 + 0.12 * ((k / 8) | 0)), w * 0.055, h * 0.07); (g.fillStyle = '#e8e8e6'), g.fillRect(w * 0.58, h * 0.4, 6, h * 0.56);
};
/** White battens over the panes; of the name the tree leaves only the end to be read. */
function battens(g, w, h) {
  ground(g, w, h, '#2c2b30'); (g.fillStyle = '#e4e4de'); for (let x = w * 0.045; x < w * 0.95; x += w * 0.03) g.fillRect(x, h * 0.02, w * 0.014, h * 0.17); g.fillRect(0, 0, w * 0.035, h), g.fillRect(w * 0.965, 0, w * 0.035, h);
  (g.fillStyle = '#3c1c1e'), g.fillRect(w * 0.05, h * 0.21, w * 0.9, h * 0.14); glass(g, w * 0.06, h * 0.35, w * 0.4, h * 0.6, '#4b3336', '#1b181a'), glass(g, w * 0.55, h * 0.35, w * 0.39, h * 0.6, '#4a4549', '#1b181a');
  says(g, 'ΝΑΚΙ', w * 0.86, h * 0.28, w * 0.17, 'plain', h * 0.12, '#f4f4f2', 800), (g.fillStyle = '#f4f4f2'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.1 + 0.05 * k), h * 0.24, w * 0.032, h * 0.08);
  (g.fillStyle = '#dfe6ee'); for (const x of [0.18, 0.3, 0.6, 0.67]) for (let y = 0.42; y < 0.92; y += 0.035) g.fillRect(w * x, h * y, 3, 3); (g.fillStyle = '#a8252b'), g.fillRect(w * 0.07, h * 0.9, w * 0.38, h * 0.06), g.fillRect(w * 0.9, h * 0.6, w * 0.035, h * 0.3); (g.fillStyle = '#eef0f0'); for (const [x, y] of [[0.67, 0.56], [0.71, 0.55], [0.78, 0.55], [0.71, 0.64]]) g.fillRect(w * x, h * y, w * 0.026, h * 0.05);
}

const PLASTER = 0xb8aa9a, POST = 0xc4b9a8, MAUVE = 0x5d5860, g1 = 4.5;
const arcade = {
  name: 'papadiamantopoul-thivon arcade', at: AT, seed: 30651, levels: 6, gf: g1, fh: F, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.24, 0xcbc2b3],
  ring: [[-15.7, 16.1, 1], [-6.9, 10.8, 1], [-4.8, 13.7, 1], [-1.9, 11.8, 1], [12.7, 30.2, 0], [2.7, 37, 2], [-0.2, 33.5, 2], [-1.8, 34.5, 0]],
  frames: { P: { wall: 0 }, L: { wall: 1 }, C: { wall: 2 }, T: { wall: 3 }, A: { wall: 0, from: [-0.3, -3.55], to: [10.27, -3.55] } },
  flats: { rail: 'bars', iron: 0xd2d1cb, cloth: GREEN, stripes: false },
  storeys: { 0: [[0.3, 'blind'], [9.6, 'flats'], [10.27, 'blind']], 1: [[3.5, 'blind']], 2: [[0.5, 'blind'], [3.3, 'flats'], [3.38, 'blind']], 3: [[0.4, 'blind'], [6, 'flats', { deep: 1.4 }], [14.7, 'flats', { deep: 1.4, cloth: false }], [22.6, 'flats', { deep: 1.4, cloth: false }], [23.48, 'blind']] },
  plain: [['A', 0, null, -0.8, g1, 0, 0x4a474b], ['C', 0, null, -0.8, g1, 0, MAUVE], ['T', 0, 7.5, -0.8, g1, 0, 0x4d2522], ['T', 7.5, 10.4, -0.8, g1, 0, 0xc9c8c3], ['T', 10.4, 13.8, -0.8, g1, 0, 0x8d877f], ['T', 13.8, null, -0.8, g1, 0, MAUVE]],
  panes: [['T', 11, 13.3, 0, 2.6, 0.05, DOOR], ['A', 4, 5.3, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.55], [4.75, 5.35], [9.65, 10.2]].map(([a, z]) => ['P', a, z, -0.8, g1, -0.55, 0, POST]), ['P', 0, 10.27, 4.05, g1, -0.3, 0, POST], ['L', 0.35, 3.45, 4.06, g1 - 0.01, -0.28, 0, POST],
    ['P', 5.5, 9.5, 0.95, 1.05, -0.4, 0, 0x2a2422], ['P', 5.6, 5.7, -0.8, 0.95, -0.25, -0.15, 0x2a2422], ['P', 9.3, 9.4, -0.8, 0.95, -0.25, -0.15, 0x2a2422],
    ['T', 10.6, 13.6, 2.85, 4.1, 0, 0.45, 0x74665a], ['T', 12.3, 13.2, 3.1, 3.8, 0.45, 0.6, 0xb9b7b1],
    ['P', -0.3, 10.27, 19.75, 20, 0, 0.7, 0xcbc2b3], ['T', 0, 23.7, 19.75, 20, 0, 0.7, 0xcbc2b3], ['C', 0, 3.38, 19.76, 19.99, 0, 0.5, 0xcbc2b3],
  ],
  floors: [['P', [[0, 0], [10.27, 0], [10.27, -3.6], [-0.3, -3.6]], g1 - 0.03, false, 0xa99f91]],
  cloths: [['P', 0.5, 9.4, g1 + 2 * F - 0.3, 1.6, 1.7, GREEN2], ['P', 0.5, 9.4, g1 + 3 * F - 0.3, 1.7, 0.8, GREEN], ['P', 0.5, 9.4, g1 + 5 * F - 0.3, 1.6, 0.7, GREEN], ['T', 0.6, 5.8, g1 + F - 0.3, 1.6, 1.3, GREEN], ['T', 0.6, 5.8, g1 + 3 * F - 0.3, 1.6, 1.9, GREEN2]],
  boards: [
    ['A', 1.2, 3.7, 0.5, 3.1, 0.06, 'papadiamantopoul-school'], ['A', 5.7, 10.2, 0, 4, 0.06, 'papadiamantopoul-koulour', 0.3],
    ['T', 0.5, 7.5, 0, 4.2, 0.06, 'papadiamantopoul-pastry', 0.25], ['T', 7.6, 10.3, 0, 4.2, 0.06, 'papadiamantopoul-gifts', 0.2], ['T', 14, 20.1, 0, 4.1, 0.06, 'papadiamantopoul-battens', 0.3], ['T', 20.6, 23, 0.4, 2.9, 0.06, 'papadiamantopoul-school'], ['C', 0.5, 2.9, 0.5, 3, 0.06, 'papadiamantopoul-school'],
  ],
  pictures: { 'papadiamantopoul-school': [260, 260, school], 'papadiamantopoul-koulour': [440, 390, koulour], 'papadiamantopoul-pastry': [560, 336, pastry], 'papadiamantopoul-gifts': [240, 372, gifts], 'papadiamantopoul-battens': [560, 376, battens] },
  hedges: [['P', 0.6, 9.3, g1 + 3 * F + 0.95, 0.9]],
  glows: [['A', 8, 1.4, 3.2, 2.6, 2.4, 1.1], ['T', 5, 1.4, 3, 2.6, 2, 1.1], ['T', 17, 1.4, 3, 3, 2, 1.1]],
  street: [
    ['clear', 'P', 8.5, 2.7, 1.5, 'tree'], ['clear', 'T', 6.4, 0.9, 1.5, 'tree'], ['clear', 'T', 15, 1.2, 1.5, 'tree'], ['clear', 'T', 23.5, 1.6, 1.5, 'tree'],
    ['orange', 'P', 0.2, 1.6, 1], ['orange', 'P', 5, 1.6, 1.1], ['mulberry', 'P', 10, 1.8, 0.7],
    ['mulberry', 'T', 3.4, 2, 0.9], ['orange', 'T', 9.2, 1.7, 0.85], ['orange', 'T', 14.6, 1.7, 0.85], ['orange', 'T', 18, 1.7, 0.8], ['orange', 'T', 22, 1.7, 0.75], ['bush', 'T', 24.6, 2.1, 0.5], ['bush', 'T', 25.8, 2.1, 0.5], ['bush', 'T', 27, 2.1, 0.5], ['bollard', 'T', 20.4, 2.4], ['bollard', 'T', 23.4, 2.4], ['bollard', 'P', 1.6, 2.4],
  ],
};

const tents = (g, w, h) => {
  ground(g, w, h, '#8f887d'), (g.fillStyle = '#e4e1da'), g.fillRect(0, 0, w, h * 0.36), says(g, 'ΤΕΝΤΕΣ', w * 0.5, h * 0.08, w * 0.9, 'slab', h * 0.12, '#b8322f', 800), says(g, 'ΜΟΚΕΤΕΣ', w * 0.5, h * 0.185, w * 0.7, 'plain', h * 0.07, '#4a4a52'), says(g, 'ΣΤΟΡΙΑ', w * 0.5, h * 0.28, w * 0.7, 'plain', h * 0.07, '#4a4a52');
  (g.fillStyle = '#a3242c'), g.fillRect(0, h * 0.4, w, h * 0.6), glass(g, w * 0.06, h * 0.43, w * 0.88, h * 0.53, '#3a4244', '#15181a'), says(g, 'ΤΕΝΤΕΣ', w * 0.45, h * 0.5, w * 0.7, 'slab', h * 0.09, '#e9e9e4'), says(g, 'ΜΟΚΕΤΕΣ-ΣΤΟΡΙΑ', w * 0.47, h * 0.58, w * 0.7, 'plain', h * 0.05, '#dadad4');
};
const racks = (g, w, h) => {
  ground(g, w, h, '#3a3532'), (g.fillStyle = '#c9c4b8'), g.fillRect(0, 0, w, h * 0.24), glass(g, w * 0.03, h * 0.26, w * 0.94, h * 0.7, '#5a5148', '#1d1a19');
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#5c3f6e', '#23232c', '#8a3550', '#d8d2c8', '#3b4a6a'][(k * 3) % 5]), g.fillRect(w * (0.05 + 0.035 * k), h * (0.62 + 0.02 * (k % 3)), w * 0.031, h * 0.26); (g.fillStyle = '#b9bcbd'), g.fillRect(w * 0.04, h * 0.6, w * 0.92, 4);
};
const cash = (g, w, h) => { ground(g, w, h, '#b9bcbe'), (g.fillStyle = '#2a4a86'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ATM', w * 0.5, h * 0.11, w * 0.8, 'plain', h * 0.12, '#eef1f5'), (g.fillStyle = '#6fa3d8'), g.fillRect(w * 0.2, h * 0.27, w * 0.6, h * 0.22), (g.fillStyle = '#4b4f54'), g.fillRect(w * 0.2, h * 0.55, w * 0.6, h * 0.12); };

const EARTH = 0xc39a78, LEDGE = 0xcfc3ae, BRICK = 0xb39a6c, g2 = 4.5;
const brick = {
  name: 'papadiamantopoul-thivon tents', at: AT, seed: 30655, levels: 6, gf: g2, fh: F, back: 0, first: 1, sun: true, paint: EARTH, slab: [0.45, LEDGE],
  ring: [[-9.7, 43.9, 2], [-11.8, 44.9, 2], [-10.8, 46.9, 2], [-13.8, 48.3, 2], [-21, 35.3, 0], [-27.7, 22.2, 1], [-15.7, 16.1, 0], [-7, 27.6, 2], [-14.7, 31, 2], [-10.5, 38.4, 2], [-6.1, 36, 2], [2.9, 50.6, 2], [6.2, 48.7, 2], [7, 49.8, 0], [19.9, 41.8, 1], [29.9, 53.8, 1], [20.8, 60, 2], [14, 51.6, 0], [4.5, 57, 0], [2.2, 53.8, 0], [-2.3, 56.4, 2]],
  frames: { P: { wall: 5 }, S: { wall: 14 }, R: { wall: 15 }, A: { wall: 5, from: [0, -3.55], to: [13.46, -3.55] }, end: { wall: 5, from: [13.46, -3.55], to: [13.46, 0] } },
  flats: { rail: 'bars', iron: 0x4a4744, cloth: 0xb5673a, stripes: false },
  storeys: { 5: [[0.6, 'blind'], [9, 'flats', { deep: 1.4 }], [13.46, 'flats', { deep: 1.4 }]], 14: [[15.62, 'flats']], 15: [[11.02, 'flats']] },
  plain: [['A', 0, null, -0.8, g2, 0, 0x7f776c], ['end', 0, null, -0.8, g2, 0, 0xa89d8d], ['S', 0, null, -0.8, g2, 0, 0xa89d8d], ['R', 0, null, -0.8, g2, 0, 0xa89d8d]],
  panes: [['A', 6.6, 7.6, 0, 2.4, 0.05, DOOR], ['S', 1, 14.5, 0.1, 3, 0.05, BIG, SMALL, 4], ['R', 1, 10, 0.1, 3, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['P', 0, 0.5, -0.8, g2, -0.6, 0, BRICK], ['P', 7.1, 7.85, -0.8, g2, -0.6, 0, 0x9a8b79], ['P', 7.06, 7.89, -0.8, 1.7, -0.64, 0.04, 0xcfcfcf], ['P', 10.7, 11.4, -0.8, g2, -0.6, 0, 0x9a8b79], ['P', 10.66, 11.44, -0.8, 1.7, -0.64, 0.04, 0xcfcfcf], ['P', 0, 13.46, 4.05, g2, -0.3, 0, 0x9a8b79],
    ['P', 0.02, 0.55, g2, 19.7, 0, 0.1, BRICK], ...[0.7, 4.6, 9, 13.3].map((u) => ['P', u, u + 0.08, g2, 19.7, 1.46, 1.54, 0x77736c]),
  ],
  floors: [['P', [[0, 0], [13.46, 0], [13.46, -3.6], [0, -3.6]], g2 - 0.03, false, 0x9d9080]],
  cloths: [['P', 0.8, 8.8, g2 + F - 0.45, 1.7, 0.9, 0xc08a52], ['P', 0.8, 8.8, g2 + 2 * F - 0.45, 1.6, 0.5, 0x9c4a40], ['P', 9.2, 13.2, g2 + 3 * F - 0.45, 1.6, 0.5, 0xc4753c], ['P', 9.2, 13.2, g2 + 4 * F - 0.45, 1.6, 0.6, 0xb0603c]],
  hedges: [['P', 0.8, 8.6, g2 + 0.95, 0.5]],
  boards: [['A', 0.2, 3.5, 0, 3.6, 0.06, 'papadiamantopoul-racks', 0.15], ['A', 3.8, 6.3, 0, 3.9, 0.06, 'papadiamantopoul-tents', 0.15], ['A', 9.1, 10, 0.5, 2.2, 0.1, 'papadiamantopoul-cash', 0.4], ['A', 10.4, 13.3, 0, 3.2, 0.06, 'papadiamantopoul-roller']],
  pictures: { 'papadiamantopoul-racks': [330, 360, racks], 'papadiamantopoul-tents': [275, 429, tents], 'papadiamantopoul-cash': [90, 170, cash], 'papadiamantopoul-roller': [160, 176, roller('#6d6a65', '#494641')] },
  glows: [['A', 1.8, 1.4, 3, 2, 2, 1]],
  street: [['clear', 'P', 6.9, 2.5, 1.5, 'tree'], ['mulberry', 'P', 3, 1.7, 0.75], ['mulberry', 'P', 7.4, 1.7, 0.8], ['mulberry', 'P', 11.6, 1.7, 0.85], ['bollard', 'P', 8.8, 2.5], ['bollard', 'P', 13, 2.5]],
};

const polis = plate(300, 60, '#1f4b94', [['POLIS PARK', 0.52, 'plain', 38, '#e8d13a']]);
const booth = {
  name: 'papadiamantopoul-thivon parking', at: AT, seed: 8608, levels: 1, gf: 3.1, fh: 3, back: 0, first: 9, paint: 0x1f4b94, slab: [0.1, 0x1f4b94],
  storeys: { 1: [[7.94, 'blind']], 2: [[8.43, 'blind']], 3: [[7.94, 'blind']] },
  ring: [[-40.6, -7, 2], [-34.2, -12.5, 1], [-29, -6.5, 1], [-35.4, -1, 1]],
  frames: { B: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 } },
  plain: ['B', 'E', 'S', 'W'].map((f) => [f, 0, null, -0.8, 3.1, 0, 0x1f4b94]),
  boxes: [['E', 2.4, 3.6, 0, 2.3, 0, 0.06, 0xe0b92a], ['E', 2.6, 3.4, 0.9, 2.1, 0.06, 0.09, 0x2a2d30], ...each(9, (k) => [['E', 7.1, 7.9, 0.2 + 0.31 * k, 0.38 + 0.31 * k, 0, 0.18, 0xd9c232]])],
  panes: [['E', 3.8, 4.8, 0, 2.3, 0.05, SHOP, OFFICE]],
  boards: [['E', 5.1, 7, 2.3, 2.7, 0.06, 'papadiamantopoul-polis', 0.2], ['S', 4.6, 7.4, 2.2, 2.8, 0.06, 'papadiamantopoul-polis', 0.2]],
  pictures: { 'papadiamantopoul-polis': polis },
  street: [['clear', 'E', 6.2, 6.1, 1.5, 'tree'], ['clear', 'E', 3.3, 4.9, 1.5, 'tree'], ['mulberry', 'E', 1.5, 4.5, 1], ['mulberry', 'E', 6.4, 5, 0.9], ['mulberry', 'S', 1.6, 3.5, 1], ['mulberry', 'S', 5.2, 4.5, 1.1], ['pine', 'S', 9.6, 3, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_23': { 30651: arcade, 30655: brick, 8608: booth }, '30_23': { 3944: grill } };
