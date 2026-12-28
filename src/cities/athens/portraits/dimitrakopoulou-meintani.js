// Ν. Π. Δημητρακοπούλου with Μεϊντάνη in Κουκάκι. Measured on Mapillary 1389006056272686, 1339659680988271 and 1978750556030818 (November 2025), and on 413372133991318, 498449385306438, 941462999871997, 1159696231461998,
// 1349964082148667, 1334290203734908, 522671366083783, 1652990521722120 and 362537905808508 (February 2022) for what trees and cars hid later.
// Along Δημητρακοπούλου the houses stand on arcades, and the inner wall runs on in the line of the shops that are set back at the crossing: hence the frames A.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1185, 1424];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Letters of spray that say nothing. */
const spray = (g, x, y, wide, high, col, seed) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  (g.strokeStyle = col), (g.lineWidth = Math.max(2, high * 0.13)), (g.lineJoin = 'round'), g.beginPath();
  g.moveTo(x, y + high * 0.6);
  for (let u = 0; u < wide; u += high * 0.4) g.bezierCurveTo(x + u - high * 0.3 * r(), y - high * 0.2 * r(), x + u + high * 0.9 * r(), y + high * (0.9 + 0.4 * r()), x + u + high * 0.4, y + high * (0.15 + 0.7 * r()));
  g.stroke();
};

// ---- the pharmacy
const LIME = 0x74ad1f, LIME_ = '#74ad1f', CROSS = 0x0f5a3c;
const grooves = (g, w, h, m) => { ground(g, w, h, LIME_), (g.fillStyle = 'rgba(30,60,5,.45)'); for (let y = h - 0.55 * m; y > 0; y -= 0.55 * m) g.fillRect(0, y, w, 2); };
function limeWall(g, w, h) {
  const m = w / 3.9; grooves(g, w, h, m);
  spray(g, 0.3 * m, h - 2.6 * m, 1.3 * m, 0.55 * m, '#15180f', 5), spray(g, 2.4 * m, h - 2.5 * m, 1.3 * m, 0.45 * m, '#15180f', 11), spray(g, 2.3 * m, h - 1.75 * m, 1 * m, 0.4 * m, '#6b5f7c', 23);
  spray(g, 0.1 * m, h - 1.6 * m, 0.6 * m, 0.4 * m, '#1c2a14', 31), spray(g, 0.9 * m, h - 1.5 * m, 0.8 * m, 0.25 * m, '#15180f', 47), spray(g, 0.3 * m, h - 0.95 * m, 2.6 * m, 0.3 * m, '#a3271c', 59);
}
const chemist = (from) => (g, w, h) => { ground(g, w, h, LIME_), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * (1 - from), h * 0.52, w * 1.86, 'plain', h * 0.92, '#123c25', 800); };
function drugs(g, w, h) {
  shade(g, 0, 0, w, h, '#47514d', '#1c211f'); (g.fillStyle = '#aab2ad');
  for (let r = 0; r < 4; r++) { g.fillRect(w * 0.1, h * (0.42 + 0.13 * r), w * 0.8, 3); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d8dcd8', '#5c9a83', '#b9c7cf', '#c98d6a'][(k + r) % 4]), g.fillRect(w * (0.12 + 0.085 * k), h * (0.35 + 0.13 * r), w * 0.05, h * 0.07); }
  (g.fillStyle = 'rgba(220,235,230,.13)'), g.fillRect(w * 0.55, 0, w * 0.2, h), (g.strokeStyle = '#a9aeab'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
}
const EARTH = 0xb39c86, PALE = 0xcfc8bc;
const lime = {
  name: 'dimitrakopoulou-meintani lime', at: AT, seed: 17265, levels: 6, gf: 4.5, fh: 3.05, back: 1, first: 1, sun: true, paint: EARTH, slab: [0.22, PALE], worn: 0.3,
  flats: { rail: 'ornate', iron: 0x8c8a82, cloth: 0x2c6d58, stripes: false },
  ring: [[-24, -7.1, 2], [-21.9, -8.8, 2], [-25.3, -13.1, 0], [-17.7, -19, 1], [-7.4, -5.8, 1], [-9.3, -4.3, 1], [-6.6, -0.8, 1], [-14.4, 5.3, 0]],
  frames: { G: { wall: 3 }, F: { wall: 4 }, S: { wall: 5 }, D: { wall: 6 }, A: { wall: 6, from: [0, -4.42], to: [9.84, -4.42] }, end: { wall: 6, from: [0, 0], to: [0, -4.42] } },
  storeys: { 3: [[4.2, 'flats'], [7.4, 'blind'], [12, 'flats'], [16.67, 'flats']], 4: [[2.41, 'blind']], 5: [[4.42, 'flats']], 6: [[9.84, 'flats']] },
  plain: [['G', 0, 6.4, -0.8, 4.5, 0, LIME], ['G', 6.4, null, -0.8, 4.5, 0, 0x8f8577], ['F', 0, null, -0.8, 4.5, 0, LIME], ['A', 0, 5.4, -0.8, 4.5, 0, 0xa79c8b], ['A', 5.4, null, -0.8, 4.5, 0, LIME], ['end', 0, null, -0.8, 4.5, 0, 0xa79c8b]],
  panes: [
    ['A', 0.6, 2.7, 0.1, 3, 0.05, BIG, SMALL], ['A', 3.3, 4.9, 0, 2.9, 0.05, DOOR], ['G', 7.2, 9, 1.2, 2.9, 0.04, WINDOW, 0, 1, 1], ['G', 10, 11.5, 0, 2.7, 0.05, DOOR], ['G', 12.6, 15.6, 1.2, 2.9, 0.04, WINDOW, 0, 2, 1],
    ...[0, 1, 2, 3].flatMap((k) => [['G', 5, 6.4, 5.4 + 3.05 * k, 6.9 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['F', 0.8, 1.8, 5.4 + 3.05 * k, 6.9 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...[0.05, 3, 6.1, 9.2].map((u) => ['D', u, u + 0.6, -0.8, 4.5, -0.6, -0.02, 0xcfcac0]), ['D', 0, 9.82, 4.15, 4.5, -0.3, -0.03, PALE], ['S', 0.05, 4.4, 4.2, 4.5, -0.3, -0.03, PALE],
    ['G', 4.1, 4.6, -0.8, 4.45, 0, 0.18, 0x8cc63a],
    ['G', 1.85, 2.2, 2.75, 3.95, 0.08, 0.3, CROSS], ['G', 1.45, 2.6, 3.15, 3.55, 0.08, 0.28, CROSS],
    ['S', -0.75, -0.4, 2.95, 3.95, -0.5, -0.3, 0x24302b], ['S', -1.08, -0.07, 3.27, 3.63, -0.48, -0.32, 0x24302b],
    ['S', -1, -0.1, 3.55, 4, -6.6, -6.53, 0xe4e2dc], ['S', -1, -0.1, 2.95, 3.4, -6.6, -6.53, 0xe4e2dc],
  ],
  floors: [['D', [[0, 0], [9.84, 0], [9.84, -4.45], [0, -4.45]], 4.48, false, 0xc2bcb0]],
  cloths: [['G', 0.3, 4, 13.3, 1.5, 0.9, 0x2c6d58], ['G', 7.8, 11.8, 10.2, 1.5, 1, 0x2a7560], ['D', 0.4, 5, 10.2, 1.6, 1, 0x2c6d58], ['D', 5.2, 9.6, 13.3, 1.5, 0.8, 0x2f7761], ['S', 0.3, 4.1, 13.3, 1.4, 0.8, 0x2f7761]],
  boards: [
    ['G', 0.06, 3.96, 0, 4.2, 0.05, 'lime'], ['A', 7.55, 9.82, 3.45, 4.25, 0.06, 'phL'], ['F', 0.02, 2.29, 3.45, 4.25, 0.06, 'phR'], ['A', 7.2, 9.3, 0.4, 3.3, 0.06, 'drugs', 0.25], ['F', 0.35, 1.95, 0.05, 3.3, 0.06, 'drugs', 0.25],
    ['S', -0.68, -0.47, 3.02, 3.88, -0.27, 'led', 0.7], ['S', -0.98, -0.17, 3.35, 3.55, -0.28, 'led', 0.7], ['G', 1.93, 2.12, 2.9, 3.8, 0.33, 'led', 0.35], ['G', 1.6, 2.45, 3.27, 3.43, 0.34, 'led', 0.35],
    ['S', -1, -0.1, 3.55, 4, -6.5, 'waste'], ['S', -1, -0.1, 2.95, 3.4, -6.5, 'hemp'],
  ],
  pictures: {
    lime: [390, 420, limeWall], phL: [227, 80, chemist(0)], phR: [227, 80, chemist(1)], drugs: [200, 280, drugs], led: [16, 16, (g, w, h) => ground(g, w, h, '#1f9a62')],
    waste: plate(108, 54, '#ece9e2', [['WASTE FREE', 0.5, 'plain', 17, '#3a3d3a']]), hemp: plate(108, 54, '#ece9e2', [['HEMPERY', 0.5, 'plain', 19, '#3a3d3a']]),
  },
  glows: [['A', 8.2, 1.2, 3, 2.4, 2, 1.2]],
  street: [['orange', 'G', 7.4, 1.7, 1.25], ['orange', 'G', 12.6, 1.7, 1.2]],
};

// ---- the supermarket
const RED = '#b3262b';
const badge = (g, x, y, r) => { (g.fillStyle = '#fff'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = RED), (g.lineWidth = r * 0.22), g.stroke(), says(g, 'M', x, y, r * 1.3, 'plain', r * 1.1, RED, 800); };
function marketSign(g, w, h) { ground(g, w, h, '#d8d4cb'), badge(g, w * 0.13, h * 0.5, h * 0.4), says(g, 'MARKET IN', w * 0.6, h * 0.46, w * 0.66, 'plain', h * 0.55, RED, 800), (g.fillStyle = RED), g.fillRect(w * 0.27, h * 0.78, w * 0.66, 4); }
function chainSign(g, w, h) {
  ground(g, w, h, '#1b6f8f'), (g.fillStyle = '#d9e4ea'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.012, h * (0.14 + 0.2 * k), w * 0.12, h * 0.09);
  (g.fillStyle = '#2b62a8'), g.fillRect(w * 0.012, h * 0.14, w * 0.045, h * 0.4), (g.fillStyle = '#e6eef2'), g.fillRect(w * 0.031, h * 0.14, 5, h * 0.4), g.fillRect(w * 0.012, h * 0.3, w * 0.045, 5);
  says(g, 'Η Ελληνική Δυναμική αλυσίδα Super Markets', w * 0.57, h * 0.52, w * 0.82, 'plain', h * 0.44, '#e8eef0');
}
function juice(g, w, h) {
  shade(g, 0, 0, w, h, '#b9a48c', '#8d5a34'); (g.fillStyle = '#d9843a'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.42, h * 0.35), g.lineTo(w * 0.75, h * 0.42), g.lineTo(w * 0.9, h), g.fill();
  for (const [x, y, r] of [[0.5, 0.2, 0.13], [0.62, 0.42, 0.11], [0.36, 0.45, 0.09]]) (g.fillStyle = '#e8922b'), g.beginPath(), g.arc(w * x, h * y, w * r, 0, 7), g.fill(), (g.fillStyle = 'rgba(255,225,150,.6)'), g.beginPath(), g.arc(w * (x - 0.03), h * (y - 0.03), w * r * 0.5, 0, 7), g.fill();
}
function offers(g, w, h) {
  ground(g, w, h, '#cfcabd'); badge(g, w * 0.2, h * 0.14, w * 0.07), says(g, 'MARKET IN', w * 0.6, h * 0.14, w * 0.6, 'plain', h * 0.08, RED, 800); (g.fillStyle = '#5b5a55'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.05, h * (0.1 + 0.09 * k), 6, 6);
  g.fillRect(w * 0.2, h * 0.27, w * 0.66, 5); (g.strokeStyle = '#8b887f'), (g.lineWidth = 3), g.strokeRect(w * 0.42, h * 0.45, w * 0.4, h * 0.22), g.beginPath(); for (let k = 1; k < 5; k++) g.moveTo(w * (0.42 + 0.08 * k), h * 0.45), g.lineTo(w * (0.42 + 0.08 * k), h * 0.67); g.stroke(), (g.fillStyle = RED), g.fillRect(w * 0.15, h * 0.55, w * 0.16, h * 0.05);
}
function apple(g, w, h) { shade(g, 0, 0, w, h, '#55554f', '#24241f'); for (let k = 0; k < 14; k++) (g.fillStyle = k % 2 ? '#6d6c63' : '#4a4a43'), g.beginPath(), g.arc(w * ((k * 0.37) % 1), h * (0.55 + 0.03 * k), w * 0.13, 0, 7), g.fill(); (g.fillStyle = '#b8231c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.42, w * 0.3, h * 0.17, 0, 0, 7), g.fill(), (g.fillStyle = '#e2694a'), g.beginPath(), g.ellipse(w * 0.4, h * 0.37, w * 0.1, h * 0.05, 0, 0, 7), g.fill(); }
/** The closed side of the shop on Μεϊντάνη, 10 m by 4.7 m. */
function backSide(g, w, h) {
  const m = w / 10, Y = (y) => h - y * m, bars = (x, a, y0, y1, col) => { (g.fillStyle = col); for (let u = x; u < x + a; u += 0.13 * m) g.fillRect(u, Y(y1), 2.5, (y1 - y0) * m); };
  ground(g, w, h, '#6d6c69');
  shade(g, 0.1 * m, Y(4.3), 1 * m, 4.3 * m, '#4a4b4a', '#33302e'), bars(0.1 * m, 1 * m, 0.1, 4.2, '#6a6a66');
  shade(g, 1.25 * m, Y(4.4), 1.2 * m, 4.4 * m, '#6f7072', '#57585a'), spray(g, 1.35 * m, Y(2.1), 0.9 * m, 0.5 * m, '#b5352f', 7), spray(g, 1.4 * m, Y(1.4), 0.9 * m, 0.45 * m, '#2a2a2c', 13), spray(g, 1.3 * m, Y(0.75), 1 * m, 0.45 * m, '#c03a40', 19);
  (g.fillStyle = '#aaa7a0'), g.fillRect(2.5 * m, 0, 0.6 * m, h), spray(g, 2.6 * m, Y(2.3), 0.4 * m, 0.3 * m, '#33343a', 3);
  for (const [x, a] of [[3.2, 1.35], [4.6, 1.25], [6.15, 1.9], [8.1, 1.85]]) shade(g, x * m, Y(4.5), a * m, 2 * m, '#77787a', '#5a5b5d'), (g.fillStyle = '#3b3c3e'), g.fillRect(x * m, Y(3), a * m, 5), shade(g, x * m, Y(2.45), a * m, 2.1 * m, '#38393a', '#262728'), bars(x * m, a * m, 0.35, 2.45, '#5d5e5d');
  (g.fillStyle = '#98968f'), g.fillRect(5.87 * m, 0, 0.24 * m, h), (g.fillStyle = '#8f8c85'), g.fillRect(2.5 * m, Y(0.35), 7.5 * m, 0.35 * m);
}
const TAUPE = 0xa89a86;
const market = {
  name: 'dimitrakopoulou-meintani market', at: AT, seed: 14237, levels: 5, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: TAUPE, slab: [0.26, 0xc9c4ba], worn: 0.3,
  flats: { rail: 'bars', iron: 0xbcb0a4, cloth: 0x2c6a5e, stripes: false },
  ring: [[-2.3, 25.8, 2], [-4.1, 23.8, 2], [-11.2, 30.4, 0], [-20, 18.4, 1], [-3, 5.9, 1], [-0.4, 9.4, 1], [2.3, 6.8, 1], [8.9, 17.4, 0]],
  frames: { D: { wall: 3 }, E: { wall: 4 }, M: { wall: 5 }, T: { wall: 6 }, A: { wall: 3, from: [0, -4.36], to: [21.12, -4.36] }, end: { wall: 3, from: [21.12, -4.36], to: [21.12, 0] } },
  storeys: { 3: [[7, 'flats'], [14, 'flats'], [21.12, 'flats']], 4: [[4.36, 'blind']], 5: [[3.75, 'blind']], 6: [[3.9, 'blind', { tint: 0xc9bda6 }], [12.48, 'flats']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0x6f675d], ['M', 0, null, -0.8, 5, 0, 0x8d8579], ['T', 0, null, -0.8, 5, 0, 0xb5b1a8], ['end', 0, null, -0.8, 5, 0, 0x8d8579]],
  panes: [
    ['A', 5.6, 8.6, 0, 3.5, 0.05, BIG, OFFICE, 2], ['M', 0.3, 3.5, 0.2, 3, 0.05, BIG, SMALL, 2], ['A', 12, 14.6, 0, 3.3, 0.05, SHOP, SMALL, 2],
    ...[0, 1, 2, 3].map((k) => ['E', 2.4, 3.3, 5.7 + 3.1 * k, 7.4 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ...[0.05, 4.8, 10.2, 15, 20.4].map((u) => ['D', u, u + 0.65, -0.8, 5, -0.65, -0.02, 0xa08d76]), ['D', 0, 21.1, 4.6, 5, -0.35, -0.03, 0xbdb6aa], ['E', 0.02, 4.3, 4.65, 5, -0.3, -0.03, 0xbdb6aa],
    ['T', 0.4, 1.9, -0.8, 4.98, 0, 0.12, 0xcbc8c0], ['T', 4.95, 6.15, 3.45, 4.2, 0.3, 0.75, 0xb9b8b2], ['T', 4.95, 6.15, 4.24, 4.95, 0.3, 0.75, 0xb0afa9], ['T', 4.9, 6.2, 3.36, 3.42, 0.06, 0.8, 0x4a4844],
    ['A', 9, 17.7, 3.42, 4.32, 0, 0.12, 0x1b5f7c], ['D', 0, 21.12, 17.4, 17.62, 0, 1.2, 0xc9c4ba],
  ],
  floors: [['D', [[0, 0], [21.12, 0], [21.12, -4.4], [0, -4.4]], 4.98, false, 0xaaa294]],
  cloths: [['M', 0.2, 3.5, 3.25, 1.2, 0.5, 0xc4c0b2], ['T', 4.3, 12.2, 7.95, 1.5, 0.9, 0x2c6a5e], ['T', 4.3, 12.2, 11.05, 1.5, 1, 0x2a7265], ['T', 4.3, 12.2, 17.2, 1.5, 0.5, 0x246054], ['D', 0.4, 6.6, 11.05, 1.5, 1, 0x2f5f58], ['D', 1.2, 6.6, 7.95, 1.5, 1.1, 0x335f59], ['D', 0.4, 13.5, 17.2, 1.5, 0.4, 0x2c6a5e], ['D', 7.4, 13.6, 14.1, 1.4, 0.4, 0x37504a]],
  boards: [
    ['M', 0.05, 3.73, 3.4, 4.35, 0.07, 'market', 0.25], ['A', 0.05, 1.9, 3.55, 4.2, 0.07, 'tag'], ['A', 0.1, 4, 0.3, 3.45, 0.06, 'juice', 0.08], ['A', 9.1, 17.6, 3.48, 4.26, 0.15, 'chain', 0.3], ['A', 9.2, 11.8, 0.3, 3.35, 0.06, 'offers', 0.08],
    ['A', 15, 17.4, 0.4, 3.3, 0.06, 'apple', 0.08], ['A', 17.9, 20.6, 0, 3.4, 0.06, 'roller'], ['T', 2.35, 12.35, 0, 4.7, 0.05, 'back'],
    ['D', 5, 5.3, 1, 1.7, 0.0, 'bill'], ['D', 10.3, 10.75, 1.2, 1.8, 0.0, 'bill'], ['D', 15.1, 15.55, 0.9, 1.7, 0.0, 'bill'],
  ],
  pictures: {
    market: [440, 114, marketSign], tag: plate(148, 52, '#33302d', [['▬▬▬▬▬', 0.5, 'plain', 14, '#b9b4aa']]), juice: [270, 218, juice], chain: [700, 64, chainSign], offers: [234, 274, offers], apple: [168, 203, apple], roller: [150, 160, roller('#57534d', '#3c3935')], back: [700, 329, backSide],
    bill: [44, 60, (g, w, h) => { ground(g, w, h, '#4a2f7c'), (g.fillStyle = '#d5cfe0'); for (let y = 8; y < h - 6; y += 9) g.fillRect(6, y, w - 12 - (y % 11), 4); }],
  },
  glows: [['A', 13.3, 1.3, 3, 2.6, 2.4, 1.6], ['M', 1.9, 1.2, 3, 2.4, 2, 1.1]],
  street: [['orange', 'T', 12.3, 1.7, 1.2]],
};

// ---- KU.KU.
const bulbs = { K: ['101', '101', '110', '101', '101'], U: ['101', '101', '101', '101', '111'], '.': ['0', '0', '0', '0', '1'] };
function kuku(g, w, h) {
  shade(g, 0, 0, w, h, '#2a2c2c', '#131515'); (g.fillStyle = '#3d3a33'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.08 + 0.15 * k), h * 0.62, w * 0.07, h * 0.28);
  (g.fillStyle = '#b8b0a0'), g.fillRect(w * 0.62, h * 0.55, w * 0.2, h * 0.17), (g.fillStyle = '#7f4a3a'), g.fillRect(w * 0.65, h * 0.57, w * 0.13, h * 0.12);
  let x = w * 0.2; const d = w * 0.032; g.shadowColor = '#ff9d2e', g.shadowBlur = 7;
  for (const c of 'KU.KU.') { bulbs[c].forEach((row, y) => [...row].forEach((b, k) => { if (b === '1') (g.fillStyle = '#ffe2a6'), g.beginPath(), g.arc(x + k * d * 1.15, h * 0.25 + y * d * 1.15, d * 0.42, 0, 7), g.fill(); })); x += (c === '.' ? 2 : 4) * d * 1.05; }
  g.shadowBlur = 0; (g.fillStyle = '#4c4d4b'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 8, w, 8), g.fillRect(0, 0, w, 6);
}
const ASH = 0xb7b1a6;
const corner = {
  name: 'dimitrakopoulou-meintani kuku', at: AT, seed: 12893, levels: 6, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: true, paint: ASH, slab: [0.24, 0xc9c5bb], worn: 0.25,
  flats: { rail: 'bars', iron: 0xd6d3ca, cloth: 0xa4573d, stripes: false },
  ring: [[26.3, 1.9, 2], [25, 2.8, 2], [26.1, 4.4, 0], [14.4, 12.8, 1], [7.3, 2.3, 1], [11.6, -0.8, 1], [9.6, -3.6, 1], [18.1, -9.6, 0]],
  frames: { K: { wall: 3 }, N: { wall: 4 }, V: { wall: 5 }, D: { wall: 6 }, A: { wall: 6, from: [0, -3.42], to: [10.4, -3.42] }, end: { wall: 6, from: [0, 0], to: [0, -3.42] } },
  storeys: { 3: [[0.3, 'blind'], [6.4, 'flats'], [12.67, 'flats']], 4: [[5.3, 'flats']], 5: [[3.44, 'blind']], 6: [[0.4, 'blind'], [8.9, 'flats'], [10.4, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.9, 0, 0x9a958b], ['N', 0, null, -0.8, 4.9, 0, 0x6d6c68], ['A', 0, 5, -0.8, 4.9, 0, 0x5f5951], ['A', 5, null, -0.8, 4.9, 0, 0x8d8375], ['end', 0, null, -0.8, 4.9, 0, 0x8d877b]],
  panes: [['K', 0.75, 3.7, 0.3, 4.2, 0.05, BIG, CLOTHES], ['K', 4.6, 7, 0.2, 3.2, 0.05, BIG, OFFICE], ['K', 7.8, 9.3, 0, 2.8, 0.05, DOOR], ['K', 10, 12, 1, 2.9, 0.04, WINDOW, 0, 1, 1], ['A', 0.6, 2.9, 0.1, 3.2, 0.05, BIG, CAFE], ['A', 3.4, 4.9, 0, 2.8, 0.05, DOOR], ['A', 5.7, 9.2, 0.1, 3.4, 0.05, BIG, CLOTHES, 2], ['N', 0.1, 0.75, 0.1, 2.7, 0.05, DOOR]],
  boxes: [
    ...[0.05, 5.1, 9.75].map((u) => ['D', u, u + 0.62, -0.8, 4.9, -0.62, -0.02, 0xbab5ab]), ['D', 0, 10.38, 4.5, 4.9, -0.35, -0.03, 0xa29b8f], ['V', 0.04, 3.4, 4.55, 4.9, -0.3, -0.03, 0xa29b8f],
    ['N', 4.68, 5.28, -0.8, 4.88, 0, 0.12, 0xc4c1b9], ['N', 0.85, 1.45, -0.8, 4.88, 0, 0.12, 0xc4c1b9], ['K', -0.1, 0.65, -0.8, 4.87, 0, 0.12, 0xc4c1b9], ['K', 3.8, 4.4, -0.8, 4.87, 0, 0.12, 0xc4c1b9],
    ['N', 0.05, 0.8, 3, 3.6, 0.02, 0.35, 0xd0cec7],
  ],
  floors: [['D', [[0, 0], [10.4, 0], [10.4, -3.5], [0, -3.5]], 4.88, false, 0x9c9588]],
  cloths: [['D', 0.6, 8.7, 10.85, 1.6, 1, 0xa4573d], ['D', 0.6, 8.7, 13.9, 1.5, 0.4, 0x98503a], ['D', 0.6, 8.7, 17, 1.4, 0.3, 0xa8604a], ['N', 0.3, 5, 10.85, 1.2, 0.4, 0xc9c1ae], ['N', 0.3, 5, 17, 1.2, 0.4, 0xa85a4c]],
  boards: [['N', 1.5, 4.65, 0.1, 4.3, 0.06, 'kuku', 0.6]],
  pictures: { kuku: [330, 440, kuku] },
  glows: [['N', 3, 1.2, 3, 2.4, 2.4, 1.3], ['A', 7.4, 1.2, 3, 2.6, 2.2, 1.5]],
  street: [['orange', 'K', 3.6, 1.7, 1.2], ['orange', 'K', 8, 1.7, 1.25], ['orange', 'K', 12, 1.7, 1.15]],
};

// ---- the detergents, and the shop with the pink pillars
function depot(g, w, h) {
  ground(g, w, h, '#b9a994'); says(g, 'ΑΠΟΘΗΚΗ', w * 0.6, h * 0.12, w * 0.5, 'plain', h * 0.11, '#a8322c', 800); (g.fillStyle = '#9b2f2b'), g.fillRect(w * 0.02, h * 0.2, w * 0.26, h * 0.075);
  says(g, 'ΑΠΟΡΡΥΠΑΝΤΙΚΑ', w * 0.64, h * 0.24, w * 0.66, 'plain', h * 0.085, '#3a3a48', 800), says(g, 'ΚΑΛΛΥΝΤΙΚΑ', w * 0.64, h * 0.33, w * 0.5, 'plain', h * 0.08, '#3a3a48', 800);
  (g.fillStyle = '#8f8a83'), g.fillRect(w * 0.03, h * 0.42, w * 0.94, h * 0.58), (g.fillStyle = '#5f5b56'); for (let x = w * 0.03; x < w * 0.97; x += 8) g.fillRect(x, h * 0.42, 3, h * 0.58);
  (g.fillStyle = '#6f6a64'); for (const x of [0.34, 0.66]) g.fillRect(w * x, h * 0.42, 9, h * 0.58);
}
function gate(g, w, h) { shade(g, 0, 0, w, h, '#23211f', '#121110'), (g.fillStyle = '#6f6860'), g.fillRect(0, h * 0.62, w, h * 0.38), spray(g, w * 0.05, h * 0.66, w * 0.8, h * 0.11, '#1a1a1c', 29), spray(g, w * 0.4, h * 0.82, w * 0.4, h * 0.08, '#a8322c', 37); }
const PINK = 0xb98f86, SAND = 0xd6c7b4, DUST = 0x8d8178;
const pink = {
  name: 'dimitrakopoulou-meintani pink', at: AT, seed: 1166, levels: 6, gf: 4.8, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xc4b5a4], worn: 0.15,
  flats: { rail: 'bars', iron: 0xc3bfb6, cloth: 0xcdc3b0, stripes: false },
  ring: [[-3.1, -23.8, 2], [-2.6, -23.1, 2], [0, -25.2, 0], [9.1, -12.6, 1], [3.72, -8.43, 1], [2.13, -10.48, 1], [-1.65, -7.53, 1], [-9.8, -18.4, 0]],
  frames: { R: { wall: 3 }, V: { wall: 4 }, C: { wall: 5 }, M: { wall: 6 }, A: { wall: 3, from: [0, -2.58], to: [6.8, -2.58] }, end: { wall: 3, from: [6.8, -2.58], to: [6.8, 0] } },
  storeys: { 3: [[0.5, 'blind', { tint: 0xe6e0d4 }], [6.81, 'flats']], 4: [[2.59, 'blind', { tint: 0xe6e0d4 }]], 5: [[4.79, 'flats']], 6: [[4.9, 'blind', { tint: 0xc4c2c4 }], [13.59, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.8, 0, 0xc2b29c], ['C', 0, null, -0.8, 4.8, 0, DUST], ['M', 0, 4.9, -0.8, 4.8, 0, 0xbab8ba], ['M', 4.9, null, -0.8, 4.8, 0, DUST], ['end', 0, null, -0.8, 4.8, 0, 0xc2b29c]],
  panes: [
    ['C', 0.55, 4.2, 0.1, 3.8, 0.05, BIG, SMALL, 2], ['M', 10.3, 13, 0.1, 3.8, 0.05, BIG, SMALL, 2], ['M', 5.7, 7.6, 0, 2.7, 0.05, DOOR], ['M', 1, 2, 1, 2.8, 0.04, WINDOW, 0, 1, 1], ['M', 2.9, 3.9, 1, 2.8, 0.04, WINDOW, 0, 1, 1],
    ...[0, 1, 2, 3, 4].flatMap((k) => [1, 2.9].map((u) => ['M', u, u + 1, 5.3 + 3.05 * k, 7.2 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ['R', 0.03, 0.55, -0.8, 4.8, -0.5, -0.02, 0xd9cec0], ['R', 6.2, 6.78, -0.8, 4.8, -0.5, -0.02, 0xd0cabf], ['R', 0, 6.8, 4.45, 4.8, -0.3, -0.03, SAND],
    ['C', -0.1, 0.5, -0.8, 3.95, 0, 0.1, PINK], ['C', 4.25, 4.75, -0.8, 3.95, 0, 0.1, PINK], ['M', 13.05, 13.6, -0.8, 3.95, 0, 0.1, PINK], ['M', 7.9, 8.4, -0.8, 3.95, 0, 0.1, PINK],
    ...[0.3, 1.1, 1.9, 2.7, 3.5].flatMap((y) => [['C', -0.1, 0.5, y, y + 0.04, 0.1, 0.115, 0xd8c4bc], ['C', 4.25, 4.75, y, y + 0.04, 0.1, 0.115, 0xd8c4bc], ['M', 13.05, 13.6, y, y + 0.04, 0.1, 0.115, 0xd8c4bc]]),
    ['C', -0.1, 4.79, 3.98, 4.6, 0, 0.18, 0x9c8d82], ['M', 8, 13.6, 3.98, 4.6, 0, 0.18, 0x9c8d82], ['M', 5.2, 7.9, 3, 3.12, 0, 1.1, 0x4a4744],
    ['A', 2.6, 3.4, 3.7, 4.3, 0.02, 0.35, 0xcfccc4], ['R', -0.1, 0.02, 2.9, 3.6, 0, 0.8, 0xece9e3],
    ['C', 0, 4.79, 20.05, 20.25, 0, 0.9, 0xc4b5a4], ['R', 0, 6.81, 20.06, 20.26, 0, 0.9, 0xc4b5a4], ['M', 4.9, 13.59, 20.05, 20.25, 0, 0.9, 0xc4b5a4],
  ],
  floors: [['R', [[0, 0], [6.81, 0], [6.81, -2.62], [0, -2.62]], 4.78, false, 0xc9bca9]],
  cloths: [['C', 0.1, 4.7, 4.1, 1.3, 0.7, 0xcfc5b3], ['M', 9.2, 13.3, 4.1, 1.6, 1.1, 0xc6bcaa], ['C', 0.4, 4.4, 16.95, 1.3, 0.3, 0xcdc3b0], ['R', 0.8, 6.5, 16.95, 1.3, 0.3, 0xd2c9b8]],
  boards: [['A', 0.1, 3.8, 0, 3.65, 0.06, 'depot'], ['A', 4.1, 6.4, 0, 3.8, 0.06, 'gate'], ['M', 8.5, 10.2, 0.2, 3.8, 0.06, 'grey', 0.06]],
  pictures: { depot: [370, 365, depot], gate: [160, 264, gate], grey: [150, 300, (g, w, h) => { shade(g, 0, 0, w, h, '#7c8482', '#59605f'), (g.fillStyle = '#4a4e4d'), g.fillRect(0, h * 0.4, w, 8), (g.strokeStyle = '#929a97'), (g.lineWidth = 3); for (const r of [0.2, 0.3, 0.4]) g.beginPath(), g.arc(w * 0.5, h * 0.72, w * r, 0, 7), g.stroke(); }] },
  glows: [['C', 2.4, 1.2, 3, 2.6, 2.2, 1.4], ['M', 11.6, 1.2, 3, 2.6, 2.2, 1.3]],
};

// ---- the long house on Μεϊντάνη, with flats half a storey above the street
function face(g, w, h) { ground(g, w, h, '#b9b8b4'); (g.strokeStyle = '#1c1c1e'), (g.lineWidth = 5), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(w * 0.1, h * 0.2); for (let k = 1; k < 12; k++) g.lineTo(w * (0.1 + 0.07 * k), h * (k % 2 ? 0.08 : 0.24)); g.stroke(); for (const x of [0.14, 0.62]) g.strokeRect(w * x, h * 0.36, w * 0.17, h * 0.22); spray(g, w * 0.36, h * 0.34, w * 0.2, h * 0.24, '#1c1c1e', 41), g.fillStyle = '#1c1c1e', g.fillRect(w * 0.45, h * 0.84, w * 0.1, h * 0.13), g.fillRect(w * 0.3, h * 0.7, w * 0.4, 4); }
const bricks = (g, w, h) => { ground(g, w, h, '#b7b4ac'), (g.fillStyle = '#4b4945'); for (let r = 0; r < 4; r++) for (let x = (r % 2) * 9; x < w; x += 19) g.fillRect(x, 3 + (r * h) / 4, 12, h / 4 - 6); };
const grille = (g, w, h) => { ground(g, w, h, '#4b4a47'), (g.fillStyle = '#bdbbb4'); for (let x = 3; x < w; x += 12) g.fillRect(x, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };
const WHITE = 0xbfbdb7;
const bays = [[0.5, 3.6], [4, 7.3], [7.7, 11.1], [15.3, 18.2], [18.6, 21.6]];
const long = {
  name: 'dimitrakopoulou-meintani long', at: AT, seed: 14225, levels: 4, gf: 5.5, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xaaa499, slab: [0.24, 0xc7c4bc], worn: 0.3,
  flats: { rail: 'bars', iron: 0xc9c6be, cloth: 0x2b6f60, stripes: false },
  ring: [[9, 44.8, 2], [7, 42.1, 2], [3.5, 44.7, 2], [-3.1, 36, 2], [-0.6, 34.1, 2], [-2.7, 31.3, 2], [0.2, 29.1, 2], [-2.3, 25.8, 0], [8.9, 17.4, 1], [22.2, 34.9, 0]],
  frames: { L: { wall: 8 } },
  storeys: { 8: [[0.6, 'blind'], [7.4, 'flats'], [14.8, 'flats'], [21.6, 'flats'], [21.98, 'blind']] },
  plain: [['L', 0, null, -0.8, 2.2, 0, WHITE], ['L', 0, null, 2.2, 5.5, 0, 0x7f7a74]],
  panes: [['L', 11.95, 14.45, 0.1, 4, 0.05, DOOR], ...bays.map(([a, z]) => ['L', (a + z) / 2 - 0.7, (a + z) / 2 + 0.7, 2.5, 4.9, 0.04, WINDOW, 0, 1, 1])],
  boxes: [
    ['L', 0, 11.3, 2.2, 2.42, 0, 0.35, 0xc9c7c0], ['L', 15.1, 21.98, 2.2, 2.42, 0, 0.35, 0xc9c7c0], ...[3.6, 7.3, 18.2].map((u) => ['L', u, u + 0.4, 2.42, 5.5, 0, 0.2, 0x8f8b85]),
    ['L', 11.35, 11.9, -0.8, 5.2, 0, 0.4, 0xcdccc7], ['L', 14.5, 15.05, -0.8, 5.2, 0, 0.4, 0xcdccc7], ['L', 11.9, 14.5, 4.05, 4.3, 0, 0.36, 0xcdccc7], ['L', 2.3, 3.7, 0.3, 1.1, 0.02, 0.12, 0x2b6f9c],
  ],
  rails: bays.map(([a, z]) => ['L', a, Math.min(z, 21.6), 2.42, 0.8, 0.3, 'bars', 0xcfccc5]),
  cloths: [['L', 1, 4.4, 8.5, 1.5, 1, 0x2b6f60], ['L', 4, 11, 11.6, 1.5, 0.5, 0x35806c], ['L', 1, 14.4, 14.7, 1.5, 0.4, 0x275f57]],
  boards: [['L', 7.8, 9.8, 0.2, 2.15, 0.05, 'face'], ['L', 11.9, 14.5, 4.35, 5.15, 0.3, 'bricks'], ...[[0.7, 2.2], [4.9, 6.7]].map(([a, z]) => ['L', a, z, 0.1, 2.1, 0.05, 'grille']), ...[[10, 11.2], [15.6, 18], [18.7, 21.3]].map(([a, z]) => ['L', a, z, 0, 2, 0.05, 'garage'])],
  pictures: { face: [220, 215, face], bricks: [240, 74, bricks], grille: [150, 190, grille], garage: [160, 130, roller('#7d7972', '#5f5c56')] },
  street: [['orange', 'L', 1.2, 1.7, 1.15], ['orange', 'L', 9.4, 1.7, 1.25], ['orange', 'L', 18.6, 1.7, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_32': { 1166: pink, 17265: lime, 14237: market, 12893: corner, 14225: long } };
