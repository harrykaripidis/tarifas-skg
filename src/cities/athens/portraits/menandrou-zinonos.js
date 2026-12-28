// Μενάνδρου with Ζήνωνος, behind Ομόνοια. Measured on Mapillary 1064421544168661, 973279069999359, 729830581350003, 687501912364844, 727884881736659, 306075518337675, 510765850695159, 503260768145199 and 506704944258582 (April 2022).
// Their places on the map are 1 to 4 m off, each by its own amount: where two of them disagreed, the order and the widths of the shops count and not the metre.
// The trees there are evergreen and were dark and full in April; the mulberries of the game stand bare in winter, so big orange trees take their place.
// The arm to the east is for walkers only, that is why tables and trees stand in the middle of it.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-836, -907];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A picture in metres: how wide, how high, how fine. */
const pic = (a, b, fine, draw) => [Math.round(a * fine), Math.round(b * fine), draw];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const disc = (g, col, x, y, r, s = r) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, r, s, 0, 0, 7), g.fill());
/** Unreadable on purpose. */
const scrawl = (g, x, y, w, h, col, seed, thick) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < 7; k++) { const a = x + (w * k) / 7; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + (w / 5) * r(), y + h * r(), a + w / 7, y + h * r()), g.lineTo(a + (w / 9) * r(), y + h * r()); }
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 6) => { box(g, col, x, y, w, h); for (let k = y + 2; k < y + h; k += step) box(g, dark, x, k, w, 1.6); };
const RAGS = ['#26262c', '#8f2129', '#2b2f39', '#aaa69e', '#5f1d26', '#38425a', '#96803a', '#33333a', '#6f6b69', '#2b5748', '#2a2c33', '#7d4a5c'];
const DRESS = ['#ef9a6a', '#e9b3c4', '#efe6da', '#c4232f', '#e58fb0', '#d8cbb6', '#f0d9c8', '#a83248'];
/** A row of clothes on a rail. */
const rail = (g, x, y, w, h, cols, seed, wide = h * 0.42) => {
  const r = dice(seed); box(g, '#8d9094', x, y - 2, w, 2);
  for (let a = x; a < x + w - wide * 0.6; a += wide * (0.36 + 0.36 * r())) {
    const c = cols[Math.floor(r() * cols.length)], b = h * (0.7 + 0.3 * r()); g.fillStyle = c;
    g.beginPath(), g.moveTo(a + wide * 0.32, y), g.lineTo(a + wide * 0.68, y), g.lineTo(a + wide, y + b * 0.4), g.lineTo(a + wide * 0.82, y + b * 0.46), g.lineTo(a + wide * 0.86, y + b), g.lineTo(a + wide * 0.14, y + b), g.lineTo(a + wide * 0.18, y + b * 0.46), g.lineTo(a, y + b * 0.4), g.fill();
    box(g, 'rgba(0,0,0,.22)', a + wide * 0.7, y + b * 0.1, wide * 0.1, b * 0.88);
  }
};
const heaps = (g, x, y, w, h, cols, seed) => { const r = dice(seed); for (let k = 0; k < w / 9; k++) box(g, cols[Math.floor(r() * cols.length)], x + r() * (w - 20), y + r() * h * 0.7, 14 + 16 * r(), h * 0.28); };
const clothes = (g, w, h) => { ground(g, w, h, '#14131a'); rail(g, 0, h * 0.1, w, h * 0.38, RAGS, 5), rail(g, w * 0.03, h * 0.53, w * 0.94, h * 0.34, RAGS, 23); box(g, '#3a3633', 0, h * 0.94, w, h * 0.06); };
const phones = (g, x, y, w, h, n, m, seed) => { const r = dice(seed), a = w / n, b = h / m; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) box(g, ['#dfe6ea', '#27313d', '#7fb3c4', '#c9c2b4', '#3b6f8f', '#b2433c'][Math.floor(r() * 6)], x + a * (i + 0.14), y + b * (k + 0.16), a * 0.7, b * 0.68); };

const moneygram = (g, w, h) => {
  ground(g, w, h, '#b9b4ab'), box(g, '#e6e3dd', w * 0.05, h * 0.02, w * 0.9, h * 0.13), phones(g, w * 0.1, h * 0.03, w * 0.8, h * 0.1, 7, 1, 8), box(g, '#c81f2c', 0, h * 0.16, w, h * 0.14);
  says(g, 'MoneyGram', w * 0.57, h * 0.23, w * 0.68, 'plain', h * 0.08, '#fff'), disc(g, '#fff', w * 0.13, h * 0.23, h * 0.045);
  box(g, '#1c2225', w * 0.08, h * 0.32, w * 0.84, h * 0.66), phones(g, w * 0.1, h * 0.36, w * 0.28, h * 0.56, 3, 7, 3), phones(g, w * 0.66, h * 0.36, w * 0.24, h * 0.56, 3, 7, 4);
  for (const k of [0.08, 0.4, 0.64, 0.9]) box(g, '#c9ccca', w * k, h * 0.32, 3, h * 0.66);
};
const grille = (g, w, h) => { ground(g, w, h, '#17120f'), box(g, '#2b211b', 0, 0, w, h * 0.14), box(g, '#b8692c', w * 0.05, h * 0.16, w * 0.9, 3); (g.strokeStyle = 'rgba(185,150,105,.5)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, h * 0.2), g.lineTo(x + h * 0.8, h), g.moveTo(x + h * 0.8, h * 0.2), g.lineTo(x, h); g.stroke(); };
const redDoor = (g, w, h) => { ground(g, w, h, '#a3151d'), box(g, '#18191d', w * 0.2, h * 0.16, w * 0.34, h * 0.84), box(g, '#5a5f66', w * 0.58, h * 0.1, w * 0.34, h * 0.9), box(g, '#e8e3dc', w * 0.63, h * 0.35, w * 0.22, h * 0.14), disc(g, '#f3ece6', w * 0.37, h * 0.08, w * 0.1); };
const adverts = (g, w, h) => { ground(g, w, h, '#2b6b9e'); const r = dice(9); for (let k = 0; k < 4; k++) box(g, '#dfe8ee', w * 0.08, h * (0.05 + 0.24 * k), w * 0.84, h * 0.13), phones(g, w * 0.1, h * (0.06 + 0.24 * k), w * 0.8, h * 0.1, 4, 1, 3 + k), box(g, r() > 0.5 ? '#e7bf3a' : '#fff', w * 0.1, h * (0.2 + 0.24 * k), w * 0.6, 3); };
const redFlag = (g, w, h) => { ground(g, w, h, '#c9202c'), disc(g, '#fff', w / 2, h * 0.24, w * 0.34, h * 0.09), disc(g, '#c9202c', w / 2, h * 0.24, w * 0.14); for (const k of [0.05, 0.09, 0.4, 0.45, 0.66, 0.71]) box(g, '#f6e4e2', w * 0.14, h * k, w * 0.72, 4); disc(g, '#fff', w * 0.7, h * 0.57, w * 0.13), disc(g, '#fff', w * 0.35, h * 0.83, w * 0.15); };

/** Six bays of dull glass with blinds behind some of them. */
const ribbon = (g, w, h) => {
  ground(g, w, h, '#d8d3ca'); const r = dice(37), a = w / 12;
  for (let k = 0; k < 12; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fa3ad'), f.addColorStop(1, '#b9c4c6'), (g.fillStyle = f), g.fillRect(a * k + 4, h * 0.06, a - 6, h * 0.86); if (r() > 0.45) box(g, '#cfcbc0', a * k + 4, h * 0.06, a - 6, h * (0.2 + 0.5 * r())); else box(g, '#5f727d', a * k + 4, h * 0.5, a - 6, h * 0.42); }
};
const PALE = 0xcdc6bc, FRAME = 0xb8aea2, PARAPET = 0xcdb78c, DARK = 0x3b3835;
const up = (n) => 4.5 + 3 * n;
const office = {
  name: 'menandrou-zinonos office', at: AT, seed: 22242, levels: 6, gf: 4.5, fh: 3, back: 0, first: 1, paint: PALE, slab: [0.2, FRAME], worn: 0.3,
  ring: [[-21.8, -15.8, 2], [-14.8, -14.2, 2], [-11.8, -27.5, 0], [1.8, -24.3, 1], [-1.9, -8.3, 1], [-5.6, -9.1, 1], [-6.3, -6.1, 1], [-23.1, -10, 0]],
  frames: { M: { wall: 3 }, C: { wall: 4 }, K: { wall: 5 }, Z: { wall: 6 }, A: { wall: 3, from: [0, -2.4], to: [16.4, -2.4] }, end: { wall: 3, from: [16.4, -2.4], to: [16.4, 0] } },
  storeys: { 3: [[16.42, 'blind']], 4: [[3.79, 'blind']], 5: [[3.08, 'blind']], 6: [[17.25, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0x5a5048], ['end', 0, null, -0.8, 4.5, 0, 0x6d655c], ['C', 0, 1.42, -0.8, 4.5, 0, DARK], ['K', 0, null, -0.8, 4.5, 0, DARK], ['Z', 0, null, -0.8, 4.5, 0, DARK]],
  panes: [
    ...[1, 2, 3, 4].flatMap((n) => [['K', 2.3, 2.95, up(n) + 0.9, up(n) + 2.5, 0.04, WINDOW, 0, 1, n + 1]]),
    ['C', 0.3, 3.2, 5.3, 7.2, 0.04, BIG, OFFICE, 2, 1], ['K', 0.6, 2.8, 5.3, 7.2, 0.04, BIG, OFFICE, 1, 1],
    ['A', 0.6, 10.6, 2.75, 4.05, 0.05, WINDOW, 0, 6, 0], ['A', 12.9, 14.2, 0, 2.6, 0.05, DOOR], ['Z', 0.7, 5.6, 0.1, 3, 0.05, BIG, CLOTHES, 2], ['Z', 6.4, 11, 0.1, 3, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...[0, 2.7, 5.4, 8.1, 10.8, 13.5, 16.2].map((u) => ['M', u, u + 0.2, 7.5, 19.5, 0, 0.22, FRAME]), ...[0, 2.85, 5.7, 8.5, 11.35, 14.2, 17.03].map((u) => ['Z', u, u + 0.2, 7.5, 19.5, 0, 0.22, FRAME]),
    ...[1, 2, 3, 4, 5].flatMap((n) => [['M', 0, 16.4, up(n) - 0.12, up(n) + 0.1, 0, 0.26, FRAME], ['Z', 0, 17.24, up(n) - 0.12, up(n) + 0.1, 0, 0.26, FRAME], ['C', 0.05, 3.7, up(n) - 0.03, up(n) + 0.03, 0, 0.03, 0x8f877d]]),
    // The parapet of the first floor runs round the corner that is cut out, rough and yellow, with weeds on it
    ['M', -0.9, 16.4, 4.15, 5.1, 0, 0.9, PARAPET], ['Z', 0, 18.1, 4.15, 5.1, 0, 0.9, PARAPET], ['C', 0.9, 3.75, 4.16, 5.09, 0, 0.88, PARAPET], ['K', 0, 2.2, 4.16, 5.09, 0, 0.88, PARAPET],
    ...[[1, 2.2, 0.3], [4, 5.6, 0.22], [8.2, 9, 0.18], [11.6, 13.8, 0.4], [14.6, 15.6, 0.3]].map(([a, z, h]) => ['M', a, z, 5.1, 5.1 + h, 0.55, 0.85, 0x66753f]),
    ['C', 3.25, 3.79, -0.8, 4.5, -0.5, 0, 0x8d8377], ['M', 15.95, 16.42, -0.8, 4.5, -0.45, 0, 0xa79d8c], ['M', 0, 16.4, 4.1, 4.5, -0.3, 0, 0x8a7a60],
    ['Z', 16.65, 17.25, -0.8, 4.15, 0, 0.12, 0xd9d6cf], ['K', 0, 0.5, -0.8, 4.15, 0, 0.12, 0xd9d6cf], ['Z', 11.2, 11.7, -0.8, 4.15, 0, 0.12, 0xb9b2a6], ['Z', 5.8, 6.2, -0.8, 4.15, 0, 0.12, 0xb9b2a6],
    ['Z', 11.8, 16.5, 2.6, 4.1, 0.1, 0.16, 0xc99c78], ['M', 0.7, 3.2, 2.7, 4.1, -0.16, -0.1, 0xa8977c], ['A', 11.2, 11.8, 3.3, 3.8, 0, 0.35, 0xd0cec6], ['A', 10.85, 12.75, 0, 0.08, 0, 0.3, 0x9a948a],
  ],
  floors: [['M', [[0, 0], [16.4, 0], [16.4, -2.45], [0, -2.45]], 4.48, false, 0x7d6c52]],
  cloths: [['C', 0.2, 3.7, 4.1, 1.9, 1.1, 0xd9d4c8, 0.2]],
  boards: [...[0, 1, 2, 3, 4].flatMap((n) => [['M', 0.1, 16.3, up(n) + 0.85, up(n) + 2.75, 0.04, 'ribbon'], ['Z', 0.12, 17.13, up(n) + 0.85, up(n) + 2.75, 0.04, 'ribbon']]), ['A', 0.7, 6.8, 0.02, 2.65, 0.06, 'clothes', 0.18], ['A', 7, 8.6, 0, 2.6, 0.06, 'grille', 0.05], ['A', 8.8, 10.5, 0, 2.7, 0.06, 'redDoor', 0.15], ['A', 10.8, 12.8, 0.02, 3.2, 0.06, 'moneygram', 0.35], ['A', 14.4, 15.3, 0.3, 2.6, 0.06, 'adverts'], ['M', 15.98, 16.4, 0.5, 3.2, 0.03, 'redFlag'],
    ['Z', 11.8, 16.55, 0.02, 2.6, 0.06, 'clothes', 0.15], ['C', 0.04, 1.4, 0.02, 2.9, 0.06, 'clothes', 0.12], ['K', 0.6, 3, 0.02, 3, 0.06, 'clothes', 0.12]],
  pictures: { ribbon: pic(16.2, 1.9, 34, ribbon), clothes: pic(6.1, 2.6, 62, clothes), grille: pic(1.6, 2.6, 60, grille), redDoor: pic(1.7, 2.7, 60, redDoor), moneygram: pic(2, 3.2, 85, moneygram), adverts: pic(0.9, 2.3, 80, adverts), redFlag: pic(0.42, 2.7, 80, redFlag) },
  glows: [['A', 11.8, 1.2, 2.4, 2.2, 2, 1.2], ['A', 3.6, 1.2, 3, 3, 2, 0.9]],
  street: [['orange', 'Z', 15.2, 1.7, 0.9], ...[2.2, 4.1, 6, 8].map((u) => ['bollard', 'M', u, 2.1])],
};

const kebab = (g, x, y, r) => { disc(g, '#f0ede6', x, y, r), disc(g, '#8d3b22', x, y, r * 0.8, r * 0.55), disc(g, '#5f8f3c', x - r * 0.3, y + r * 0.2, r * 0.3), disc(g, '#d9a13a', x + r * 0.3, y - r * 0.15, r * 0.25); };
function raja(g, w, h) {
  ground(g, w, h, '#36a3b8'), disc(g, '#eef0ea', w * 0.42, h * 0.13, w * 0.33, h * 0.075), says(g, 'RAJA GEE', w * 0.42, h * 0.125, w * 0.56, 'slab', h * 0.05, '#3b4a4e');
  box(g, '#efeae0', w * 0.07, h * 0.235, w * 0.6, h * 0.31); for (const k of [0.09, 0.39]) box(g, '#94442a', w * k, h * 0.245, w * 0.26, h * 0.29), box(g, '#c46b3d', w * (k + 0.07), h * 0.26, w * 0.05, h * 0.25);
  for (let k = 0; k < 5; k++) kebab(g, w * 0.84, h * (0.24 + 0.135 * k), w * 0.12); for (let k = 0; k < 6; k++) kebab(g, w * (0.17 + 0.23 * (k % 3)), h * (0.64 + 0.11 * Math.floor(k / 3)), w * 0.1);
  box(g, '#1d6b8a', w * 0.03, h * 0.87, w * 0.94, h * 0.1), says(g, 'Ζήνωνος 11', w * 0.5, h * 0.92, w * 0.8, 'plain', h * 0.045, '#e9f4f5');
}
function brothers(g, w, h) {
  ground(g, w, h, '#d5d2cb'), disc(g, '#a83c2a', w * 0.6, h * 0.1, w * 0.38, h * 0.075), says(g, 'BROTHERS', w * 0.5, h * 0.1, w * 0.42, 'plain', h * 0.075, '#f3eee6', 800), says(g, 'ELECTRIC', w * 0.83, h * 0.075, w * 0.22, 'plain', h * 0.035, '#f3eee6'), says(g, 'STORE', w * 0.83, h * 0.125, w * 0.2, 'plain', h * 0.035, '#f3eee6');
  says(g, 'MOBILE SERVICE • ACCESSORIES • ELECTRICS', w / 2, h * 0.23, w * 0.94, 'plain', h * 0.05, '#2d2f33'), says(g, 'ΚΙΝΗΤΑ • ΑΞΕΣΟΥΑΡ • ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ', w / 2, h * 0.44, w * 0.9, 'plain', h * 0.05, '#2d2f33');
  const r = dice(31); for (let k = 0; k < 8; k++) box(g, ['#24262b', '#4b5563', '#6e7378'][k % 3], w * (0.05 + 0.12 * k), h * (0.29 + 0.03 * r()), w * (0.03 + 0.04 * r()), h * 0.07), (k < 6 ? disc : box)(g, ['#2a2b2f', '#a8455a', '#33363c'][k % 3], w * (0.06 + 0.12 * k), h * 0.55, w * 0.03, h * 0.05);
  box(g, '#c8552f', 0, h * 0.485, w, 2), box(g, '#a92a2c', w * 0.03, h * 0.7, w * 0.32, h * 0.26), box(g, '#3d927b', w * 0.36, h * 0.72, w * 0.26, h * 0.25), box(g, '#a92a2c', w * 0.63, h * 0.7, w * 0.35, h * 0.26);
  scrawl(g, w * 0.02, h * 0.65, w * 0.95, h * 0.3, '#1b191c', 12, 5), scrawl(g, w * 0.05, h * 0.7, w * 0.9, h * 0.22, '#e6d8d2', 77, 2);
}
function kmobile(g, w, h) {
  const PINK = '#a51f5c'; ground(g, w, h, PINK), says(g, 'K MOBILE', w * 0.52, h * 0.07, w * 0.5, 'plain', h * 0.085, '#f4eef0', 800), box(g, '#d8cfc4', w * 0.13, h * 0.13, w * 0.68, h * 0.13);
  says(g, 'MOBILES • MOBILE CASES • MOBILE SERVICE', w * 0.44, h * 0.17, w * 0.56, 'plain', h * 0.032, '#9b3a4a'), says(g, 'ELECTRICAL DEVICES • TRAVEL ACCESSORIES', w * 0.44, h * 0.21, w * 0.56, 'plain', h * 0.032, '#9b3a4a');
  for (const k of [0.065, 0.91]) says(g, 'K', w * k, h * 0.12, w * 0.1, 'plain', h * 0.1, '#f4eef0', 800), says(g, 'MOBILE', w * k, h * 0.21, w * 0.12, 'plain', h * 0.035, '#f4eef0');
  box(g, '#17191c', w * 0.16, h * 0.29, w * 0.69, h * 0.68), box(g, '#6d1340', w * 0.16, h * 0.29, w * 0.13, h * 0.68), box(g, '#2f3b3a', w * 0.3, h * 0.31, w * 0.17, h * 0.64), phones(g, w * 0.5, h * 0.31, w * 0.33, h * 0.62, 9, 9, 6), box(g, '#b9bcba', w * 0.47, h * 0.29, 4, h * 0.68);
  box(g, '#e2ddd6', w * 0.02, h * 0.29, w * 0.12, h * 0.68); for (let k = 0; k < 4; k++) box(g, ['#d9702b', '#4f8f5b'][k % 2], w * 0.035, h * (0.32 + 0.16 * k), w * 0.09, h * 0.11), box(g, '#e6c4d2', w * 0.88, h * (0.46 + 0.12 * k), w * 0.08, h * 0.05);
  disc(g, '#e3305f', w * 0.92, h * 0.36, w * 0.055), says(g, 'taza', w * 0.92, h * 0.36, w * 0.09, 'plain', h * 0.04, '#fff');
}
const shuttered = (g, w, h) => { ground(g, w, h, '#24211e'), box(g, '#15130f', w * 0.03, 0, w * 0.94, h * 0.24), slats(g, 0, h * 0.25, w, h * 0.12, '#4a4642', '#2a2725', 5); (g.strokeStyle = 'rgba(150,140,120,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, h * 0.38), g.lineTo(x + h * 0.62, h), g.moveTo(x + h * 0.62, h * 0.38), g.lineTo(x, h); g.stroke(); box(g, '#3a342c', w * 0.64, h * 0.4, w * 0.3, h * 0.6); };
const peeling = (g, w, h) => {
  ground(g, w, h, '#8a7d6a'); const r = dice(41); for (let y = h * 0.62; y < h; y += 8) for (let x = -8 * r(); x < w; x += 17) box(g, ['#8f6446', '#9b7150', '#7c5740'][Math.floor(r() * 3)], x, y, 15, 6.5);
  (g.fillStyle = '#a59a86'), g.beginPath(), g.moveTo(w * 0.3, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.55), g.lineTo(w * 0.7, h * 0.66), g.lineTo(w * 0.3, h * 0.72), g.fill(), box(g, '#2b2825', 0, 0, w * 0.26, h * 0.68), scrawl(g, w * 0.42, h * 0.4, w * 0.3, h * 0.14, '#b32f3c', 4, 2);
};
const dishes = (g, w, h) => { ground(g, w, h, '#3b9aac'); for (let k = 0; k < 4; k++) box(g, '#e9e4d8', w * 0.1, h * (0.03 + 0.245 * k), w * 0.8, h * 0.2), kebab(g, w / 2, h * (0.13 + 0.245 * k), w * 0.33); };
const eatery = (g, w, h) => { ground(g, w, h, '#1d1614'), box(g, '#59463a', w * 0.05, h * 0.08, w * 0.9, h * 0.4); for (const k of [0.2, 0.55]) box(g, '#c9bfae', w * k, h * 0.16, w * 0.13, h * 0.2); box(g, '#9fa6a4', w * 0.45, h * 0.52, w * 0.5, h * 0.34), dishesIn(g, w * 0.5, h * 0.6, w * 0.4), box(g, '#d8742c', w * 0.08, h * 0.7, w * 0.1, h * 0.28); };
const dishesIn = (g, x, y, w) => { for (let k = 0; k < 3; k++) kebab(g, x + w * (0.16 + 0.34 * k), y + w * 0.12, w * 0.14); };
const travel = (g, w, h) => { ground(g, w, h, '#e4ddd2'), says(g, 'R', w * 0.2, h * 0.09, w * 0.2, 'slab', h * 0.12, '#c23a2c'), says(g, 'travel', w * 0.62, h * 0.09, w * 0.6, 'plain', h * 0.09, '#55504b'), box(g, '#2c3434', w * 0.06, h * 0.2, w * 0.88, h * 0.76); for (let k = 0; k < 6; k++) box(g, ['#d8d2c4', '#6fa3bd', '#c9a24a'][k % 3], w * (0.1 + 0.29 * (k % 3)), h * (0.26 + 0.3 * Math.floor(k / 3)), w * 0.22, h * 0.2); box(g, '#c8c4bb', w * 0.5, h * 0.2, 4, h * 0.76); };

const TILE = 0x7d4a38, IRON = 0x3b3632, CHAIR = 0xe0641e;
const tables = [[6, 1.1], [8, 1.3], [10.2, 1.1]].flatMap(([u, o]) => [['N', u - 0.5, u + 0.5, 0.7, 0.76, o - 0.35, o + 0.35, 0xb98f6c], ['N', u - 0.05, u + 0.05, 0, 0.7, o - 0.05, o + 0.05, 0x3a3532],
  ...[-0.95, 0.6].flatMap((d) => [['N', u + d, u + d + 0.36, 0.4, 0.45, o - 0.2, o + 0.18, CHAIR], [ 'N', u + d + (d < 0 ? 0 : 0.32), u + d + (d < 0 ? 0.04 : 0.36), 0, 0.85, o - 0.18, o + 0.16, CHAIR]])]);
const old = {
  name: 'menandrou-zinonos raja', at: AT, seed: 31567, levels: 1, gf: 3.9, fh: 3, back: 0, first: 9, paint: 0x7d7363, slab: [0.2, 0x6d6558], worn: 0.8,
  ring: [[13.8, 11.2, 0], [10.6, 25.8, 0], [-0.7, 23.2, 1], [2.8, 8.7, 2]],
  frames: { M: { wall: 2 }, N: { wall: 3 } },
  storeys: {},
  plain: [['M', 0, null, -0.8, 3.9, 0, 0x7d7363, 0.8], ['N', 0, null, -0.8, 3.9, 0, 0x7a6250]],
  // The hipped roof in steps, for from the street only its edge is seen over the sheet iron
  boxes: [
    ['M', -0.05, 14.8, 4.5, 5.1, -11, 0.06, TILE], ['M', 0.8, 14, 5.1, 5.45, -10.4, -0.8, 0x744433], ['M', 1.7, 13.1, 5.45, 5.8, -9.5, -1.7, TILE], ['M', 2.6, 12.2, 5.8, 6.15, -8.6, -2.6, 0x744433], ['M', 3.5, 11.3, 6.15, 6.5, -7.7, -3.5, TILE],
    ['M', 0.04, 0.4, -0.8, 3.9, 0, 0.1, 0xcfcac2], ['N', 11, 11.28, -0.8, 3.9, 0, 0.1, 0xcfcac2], ['M', 13.95, 14.85, -0.8, 4.2, 0, 0.08, 0x9d8a5c], ['M', 13.6, 14.5, 0, 1.45, 0.3, 0.75, 0x2c4a3a],
    ['N', 6.4, 11.3, 2.75, 3.5, 1.72, 1.78, 0xd5551f], ['N', 2.8, 6.2, 2.9, 3.4, 1.72, 1.78, 0xa92c1f], ['M', -1.7, 0, 2.75, 3.5, 0.02, 0.08, 0xd5551f], ['N', 5.6, 10.8, 3, 3.5, 0, 0.1, 0x8f9da0], ...tables,
  ],
  cloths: [['M', -1.8, 13.4, 4.45, 2, 0.6, IRON, 0.12], ['N', 0, 13.1, 4.45, 1.9, 0.6, 0x4a4641, 0.12]],
  boards: [['M', 0.45, 2.15, 0.45, 3.8, 0.08, 'raja'], ['M', 2.15, 5.25, 0, 3.75, 0.06, 'brothers'], ['M', 5.25, 9.35, 0, 3.7, 0.06, 'kmobile', 0.35], ['M', 9.4, 10.95, 0, 3.8, 0.06, 'peeling'], ['M', 11, 13.9, 0, 3.9, 0.05, 'shuttered'],
    ['N', 10.1, 10.95, 0.8, 2.75, 0.06, 'dishes'], ['N', 7.2, 10, 0, 2.95, 0.05, 'eatery', 0.3], ['N', 6.1, 7.05, 0.6, 2.75, 0.06, 'dishes'], ['N', 0.2, 2.6, 0, 3.3, 0.06, 'travel', 0.3]],
  panes: [['N', 2.9, 5.9, 0.5, 2.8, 0.05, SHOP, SMALL]],
  pictures: { raja: pic(1.7, 3.35, 88, raja), brothers: pic(3.1, 3.75, 90, brothers), kmobile: pic(4.1, 3.7, 78, kmobile), peeling: pic(1.55, 3.8, 50, peeling), shuttered: pic(2.9, 3.9, 50, shuttered), dishes: pic(0.9, 2.05, 80, dishes), eatery: pic(2.8, 2.95, 55, eatery), travel: pic(2.4, 3.3, 60, travel) },
  glows: [['M', 7.4, 1.2, 2.6, 2.4, 2, 1.3], ['N', 8.6, 1.2, 2.8, 2.6, 2, 1.2]],
  street: [...[1.2, 3.2, 5.2, 7.2, 9.2, 11.2, 13.2].map((u) => ['bollard', 'M', u, 2.1]), ['orange', 'N', 5.6, 6.6, 2.4], ['orange', 'N', -1.5, 6.6, 2.1]],
};

function tami(g, w, h) {
  ground(g, w, h, '#e9e8e4'), box(g, '#6b6058', w * 0.01, h * 0.06, w * 0.07, h * 0.86), box(g, '#a88f72', w * 0.1, h * 0.06, w * 0.06, h * 0.86);
  box(g, '#8f3b22', w * 0.18, h * 0.34, w * 0.1, h * 0.22), box(g, '#caa04e', w * 0.2, h * 0.4, w * 0.06, h * 0.06), box(g, '#4b2c22', w * 0.21, h * 0.64, w * 0.1, h * 0.2);
  says(g, 'TAMI STORE', w * 0.57, h * 0.34, w * 0.5, 'plain', h * 0.48, '#c9242c', 800), rail(g, w * 0.34, h * 0.62, w * 0.46, h * 0.32, RAGS, 14, h * 0.17), rail(g, w * 0.85, h * 0.12, w * 0.1, h * 0.78, ['#22252b'], 2, h * 0.5);
}
const linens = (g, w, h) => { ground(g, w, h, '#d7d8d6'), box(g, '#7e93ad', w * 0.1, h * 0.04, w * 0.24, h * 0.24), box(g, '#7e93ad', w * 0.62, h * 0.04, w * 0.24, h * 0.24), box(g, '#b5451f', w * 0.12, h * 0.34, w * 0.7, h * 0.1), box(g, '#d9992f', w * 0.2, h * 0.43, w * 0.68, h * 0.08); for (let k = 0; k < 3; k++) disc(g, '#f1f0ec', w * 0.5, h * (0.58 + 0.04 * k), w * 0.38, h * 0.025); box(g, '#9a968d', 0, h * 0.71, w, h * 0.29), scrawl(g, w * 0.1, h * 0.75, w * 0.75, h * 0.2, '#1c1c1e', 21, 3); };
const tagged = (back, dark, ink) => (g, w, h) => { slats(g, 0, 0, w, h, back, dark), scrawl(g, w * 0.12, h * 0.34, w * 0.55, h * 0.26, ink, 51, 3), scrawl(g, w * 0.3, h * 0.64, w * 0.5, h * 0.18, '#2fa27c', 8, 4); };
function gadgets(g, w, h) {
  ground(g, w, h, '#1c1517'); for (let k = 0; k < 4; k++) box(g, '#2a2b30', w * 0.02, h * (0.06 + 0.23 * k), w * 0.2, h * 0.2), box(g, '#cfd2d4', w * 0.05, h * (0.1 + 0.23 * k), w * 0.09, 3), disc(g, '#8f9498', w * 0.18, h * (0.18 + 0.23 * k), 4);
  box(g, '#4a2a2a', w * 0.26, h * 0.04, w * 0.46, h * 0.92), phones(g, w * 0.27, h * 0.3, w * 0.12, h * 0.6, 3, 7, 9), box(g, '#6d1d22', w * 0.42, h * 0.1, w * 0.14, h * 0.86), phones(g, w * 0.6, h * 0.12, w * 0.12, h * 0.8, 3, 8, 19);
  box(g, '#26262b', w * 0.76, h * 0.03, w * 0.22, h * 0.94), says(g, 'SERVICE', w * 0.87, h * 0.1, w * 0.18, 'plain', h * 0.06, '#eceae6'), says(g, 'CENTRE', w * 0.87, h * 0.17, w * 0.18, 'plain', h * 0.06, '#eceae6'), phones(g, w * 0.78, h * 0.3, w * 0.18, h * 0.6, 3, 5, 6);
}
const frocks = (g, w, h) => { ground(g, w, h, '#1f1519'), rail(g, 0, h * 0.04, w, h * 0.46, DRESS, 7), rail(g, w * 0.3, h * 0.46, w * 0.66, h * 0.34, DRESS, 29), heaps(g, 0, h * 0.74, w, h * 0.3, ['#c4232f', '#e8e2d6', '#4a72a8', '#2a2226', '#d6b24a'], 15); };
const mehar = (g, w, h) => { ground(g, w, h, '#2c2f52'), says(g, 'MEHAR MOBILE', w * 0.36, h * 0.3, w * 0.62, 'plain', h * 0.32, '#e8e8ee', 800), says(g, 'Buy & Sale', w * 0.3, h * 0.66, w * 0.5, 'plain', h * 0.22, '#d9c04a'), box(g, '#e6e4e0', w * 0.4, h * 0.86, w * 0.58, h * 0.1); for (const k of [0.75, 0.9]) disc(g, '#8fa9c4', w * k, h * 0.42, h * 0.2), box(g, '#23262c', w * k - 5, h * 0.3, 10, h * 0.24); };
function green(g, w, h) {
  ground(g, w, h, '#5f9e2c'), phones(g, w * 0.08, h * 0.03, w * 0.84, h * 0.17, 7, 1, 3), box(g, '#b8261f', 0, h * 0.22, w, h * 0.07), says(g, 'ΖΗΝΩΝΟΣ 15', w / 2, h * 0.257, w * 0.7, 'plain', h * 0.05, '#f3e8df');
  box(g, '#16191a', w * 0.1, h * 0.31, w * 0.66, h * 0.67), phones(g, w * 0.46, h * 0.42, w * 0.28, h * 0.54, 5, 8, 11), box(g, '#2c3a30', w * 0.12, h * 0.4, w * 0.1, h * 0.58), says(g, 'WELCOME', w * 0.6, h * 0.38, w * 0.26, 'plain', h * 0.035, '#ff5a4a');
  for (let k = 0; k < 4; k++) box(g, '#23272b', w * 0.82, h * (0.4 + 0.14 * k), w * 0.12, h * 0.1), box(g, '#a9c2cf', w * 0.84, h * (0.41 + 0.14 * k), w * 0.08, h * 0.07); says(g, 'Service', w * 0.88, h * 0.34, w * 0.2, 'plain', h * 0.035, '#c22a20');
}
const OCHRE = 0xb39a68;
const shops = {
  name: 'menandrou-zinonos tami', at: AT, seed: 25080, levels: 1, gf: 4.2, fh: 3, back: 0, first: 9, paint: OCHRE, slab: [0.2, 0x8f8169], worn: 0.5,
  ring: [[-27.8, 6.1, 0], [-26.1, 0.1, 1], [-8, 4.4, 1], [-9.7, 11.2, 0]],
  frames: { Z: { wall: 1 }, E: { wall: 2 } },
  storeys: {},
  plain: [['Z', 0, null, -0.8, 4.2, 0, 0x5c5650], ['E', 0, null, -0.8, 4.2, 0, OCHRE, 0.6]],
  boxes: [
    ['E', 2.75, 7.05, 3.5, 4.75, 0, 0.3, 0xe2e1dc], ['Z', -0.05, 3.7, 3.5, 4.75, 0, 0.3, 0xe2e1dc], ['E', 3.7, 6.5, 3.05, 3.5, 0, 0.22, 0x8c8a84], ['Z', 0.55, 3.6, 3.05, 3.5, 0, 0.22, 0x8c8a84],
    ['E', 0, 1.05, -0.8, 1.25, 0, 0.08, 0xa09b90], ['E', 1.05, 2.75, 3.6, 3.95, 0, 0.12, 0x857d70], ['E', 0.15, 0.25, 0, 5, 0, 0.1, 0x6f7f8c], ['E', 0.45, 1.05, 3.35, 4.2, 0.1, 0.22, 0x155f9c], ['Z', 12.9, 16.1, 3.1, 3.6, 0, 0.3, 0xcfccc4],
  ],
  cloths: [['Z', 3.7, 8.5, 4.4, 1.7, 1, 0xcdbd9f, 0.25], ['Z', 8.6, 13, 4.4, 1.7, 1, 0xc7b697, 0.25]],
  boards: [['E', 2.8, 7, 3.55, 4.7, 0.33, 'tami', 0.15], ['Z', 0, 3.65, 3.55, 4.7, 0.33, 'tami', 0.15], ['E', 3.72, 6.45, 0, 3.05, 0.06, 'rags', 0.25], ['Z', 0.6, 3.6, 0, 3.05, 0.06, 'rags', 0.25], ['E', 2.8, 3.65, 0, 3.5, 0.08, 'linens'], ['E', 6.5, 6.97, 0, 3.5, 0.08, 'linens'], ['Z', 0.03, 0.55, 0, 3.5, 0.08, 'linens'],
    ['E', 1.1, 2.7, 0, 3.6, 0.05, 'steel'], ['Z', 3.8, 8.4, 0, 3, 0.06, 'gadgets', 0.25], ['Z', 8.7, 12.8, 0, 3, 0.06, 'frocks', 0.2], ['Z', 13, 16, 0, 3.1, 0.06, 'white'], ['Z', 12.9, 16.1, 3.65, 4.9, 0.12, 'mehar', 0.2], ['Z', 16.2, 18.55, 0, 4.2, 0.08, 'green', 0.35]],
  pictures: { tami: pic(4.2, 1.15, 100, tami), rags: pic(3, 3.05, 62, clothes), linens: pic(0.85, 3.5, 60, linens), steel: pic(1.6, 3.6, 55, tagged('#77736b', '#4c4943', '#2a272a')), white: pic(3, 3.1, 50, tagged('#cfcdc6', '#a5a39d', '#2a1c26')), gadgets: pic(4.6, 3, 58, gadgets), frocks: pic(4.1, 3, 60, frocks), mehar: pic(3.2, 1.25, 80, mehar), green: pic(2.35, 4.2, 75, green) },
  glows: [['E', 5.2, 1.2, 2.6, 2.6, 2, 1.1], ['Z', 6, 1.2, 2.8, 2.6, 2, 1], ['Z', 17.3, 1.2, 2, 1.8, 2, 1.1]],
  street: [['clear', 'Z', 1.7, 1.8, 1.5, 'tree'], ['clear', 'Z', 9.2, 1.7, 1.5, 'tree'], ...[0.6, 2.7, 4.8, 6.6].map((u) => ['bollard', 'E', u, 2])],
};

const hair = (g, w, h) => { ground(g, w, h, '#b7ab90'); (g.strokeStyle = 'rgba(80,70,50,.18)'), (g.lineWidth = 6), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(w * 0.15 * k, 0), g.lineTo(w * (0.15 * k + 0.06), h); g.stroke(); says(g, 'Hair Creation', w / 2, h * 0.25, w * 0.6, 'brush', h * 0.24, '#3a3128'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w / 2, h * 0.6, w * 0.76, 'plain', h * 0.2, '#3a3128'), says(g, 'ΒΑΦΕΣ ΜΑΛΛΙΩΝ', w / 2, h * 0.85, w * 0.66, 'plain', h * 0.13, '#3a3128'); };
const shoes = (g, w, h) => {
  ground(g, w, h, '#1b1613'), box(g, '#8d7f69', 0, 0, w, h * 0.2), says(g, 'ΥΠΟΔΗΜΑΤΑ', w * 0.4, h * 0.075, w * 0.6, 'plain', h * 0.1, '#96272a'), says(g, 'ΑΝΔΡΙΚΑ • ΓΥΝΑΙΚΕΙΑ • ΠΑΙΔΙΚΑ', w * 0.4, h * 0.155, w * 0.7, 'plain', h * 0.055, '#96272a');
  const r = dice(61); for (let y = 0.34; y < 0.95; y += 0.13) for (let x = 0.03; x < 0.95; x += 0.06) if (x < 0.4 || x > 0.56) disc(g, ['#e2ddd4', '#6a4a35', '#a33a3a', '#38424f'][Math.floor(r() * 4)], w * (x + 0.02), h * y, w * 0.022, h * 0.02), box(g, '#6f6a62', w * x, h * (y + 0.025), w * 0.06, 2);
  box(g, '#dcc01e', w * 0.66, h * 0.21, w * 0.34, h * 0.09), says(g, 'Βαφές Μαλλιών', w * 0.83, h * 0.255, w * 0.3, 'plain', h * 0.055, '#2a2718');
};
const PINK = '#b3246f';
function taza(g, w, h) {
  ground(g, w, h, '#c4beb4'), box(g, PINK, 0, 0, w, h * 0.2), says(g, 'tazamobile', w * 0.56, h * 0.095, w * 0.62, 'plain', h * 0.17, '#f4e9ef', 800), box(g, '#f0e2ea', w * 0.07, h * 0.03, w * 0.07, h * 0.13);
  box(g, '#23406e', w * 0.02, h * 0.3, w * 0.12, h * 0.62), box(g, '#e8b22a', w * 0.02, h * 0.27, w * 0.12, h * 0.08), says(g, 'ATM', w * 0.08, h * 0.41, w * 0.1, 'plain', h * 0.07, '#fff'), box(g, '#a9c0cf', w * 0.05, h * 0.5, w * 0.06, h * 0.12);
  box(g, '#2b3032', w * 0.17, h * 0.3, w * 0.18, h * 0.64), says(g, 'TazaTicket', w * 0.27, h * 0.25, w * 0.18, 'plain', h * 0.06, '#cf4a35'), box(g, '#262b2d', w * 0.47, h * 0.3, w * 0.4, h * 0.46), box(g, '#7fae3a', w * 0.47, h * 0.53, w * 0.3, h * 0.06), box(g, '#c42a48', w * 0.78, h * 0.34, w * 0.08, h * 0.4);
  for (const k of [0.47, 0.57, 0.67, 0.77, 0.865]) box(g, '#d9d7d2', w * k, h * 0.3, 3, h * 0.46); for (const k of [0.41, 0.93]) disc(g, '#d8402f', w * k, h * 0.42, w * 0.03);
}
const rico = (col, seed) => (g, w, h) => { ground(g, w, h, col), box(g, '#eee6ea', w * 0.08, h * 0.03, w * 0.84, h * 0.02); for (const y of [0.18, 0.86]) disc(g, '#ece8ea', w * 0.5, h * y, w * 0.42, h * 0.075), says(g, 'RICO', w * 0.45, h * (y - 0.02), w * 0.6, 'plain', h * 0.065, '#2b2230', 800), says(g, 'gram', w * 0.62, h * (y + 0.035), w * 0.4, 'plain', h * 0.045, '#2b2230'); box(g, '#f1ebee', w * 0.2, h * 0.33, w * 0.6, h * 0.08), scrawl(g, w * 0.14, h * 0.48, w * 0.7, h * 0.08, '#f1ebee', seed, 3), scrawl(g, w * 0.2, h * 0.64, w * 0.6, h * 0.07, '#f1ebee', seed + 9, 3); };
const pin = (g, w, h) => { ground(g, w, h, '#77766f'), disc(g, '#f2ece8', w / 2, h * 0.38, w * 0.48), (g.fillStyle = '#f2ece8'), g.beginPath(), g.moveTo(w * 0.1, h * 0.55), g.lineTo(w * 0.9, h * 0.55), g.lineTo(w / 2, h), g.fill(), disc(g, '#e0522f', w / 2, h * 0.38, w * 0.38), says(g, 'taza', w / 2, h * 0.38, w * 0.62, 'plain', h * 0.2, '#fff'); };

const PIER = 0x77766f, SALMON = 0xe3c5a3, PURPLE = 0x9b2580, RED = 0xb3232b;
const PIERS = [1.05, 4.45, 7.85, 11.25];
const corner = {
  name: 'menandrou-zinonos taza', at: AT, seed: 22137, levels: 8, gf: 5, fh: 3, back: 1, first: 1, paint: SALMON, slab: [0.22, 0xe4dccf],
  flats: { rail: 'bars', iron: 0xb9b1a6, cloth: 0x3f8c74, stripes: false },
  ring: [[28, 1.6, 2], [7.5, -2.8, 1], [8.1, -5.9, 1], [7, -6.2, 1], [10.4, -20.3, 0], [18.7, -18.6, 2], [18.2, -15.9, 2], [31.1, -13.1, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, K: { wall: 2 }, M: { wall: 3 }, A: { wall: 3, from: [0, -3.2], to: [14.5, -3.2] }, near: { wall: 3, from: [0, 0], to: [0, -3.2] }, far: { wall: 3, from: [14.5, -3.2], to: [14.5, 0] } },
  storeys: { 0: [[7, 'flats'], [14, 'flats'], [20.96, 'flats']], 1: [[3.15, 'blind']], 2: [[1.14, 'blind']], 3: [[5.5, 'flats'], [11.2, 'flats'], [14.5, 'blind']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0x5b554d], ['near', 0, null, -0.8, 5, 0, PIER], ['far', 0, null, -0.8, 5, 0, PIER], ['K', 0, null, -0.8, 5, 0, PIER], ['C', 0, null, -0.8, 5, 0, PIER], ['S', 0, null, -0.8, 5, 0, 0x8d877c]],
  panes: [['C', 0.4, 2.8, 0.1, 2.9, 0.05, SHOP, SMALL], ['S', 0.6, 5.4, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['S', 6.4, 8, 0, 2.6, 0.05, DOOR], ['S', 9, 14, 0.1, 2.9, 0.05, BIG, CLOTHES, 2], ['S', 15, 20, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['A', 0.4, 4.6, 3.6, 4.7, 0.05, WINDOW, 0, 3, 0], ...[1, 2, 3, 4, 5, 6].map((n) => ['M', 12.2, 13.6, 5.9 + 3 * (n - 1), 7.4 + 3 * (n - 1), 0.04, WINDOW, 0, 1, n])],
  boxes: [
    ...PIERS.map((u) => ['M', u, u + 0.55, -0.8, 5, -0.6, 0, PIER]), ['M', 13.95, 14.55, -0.8, 5, -0.6, 0, PIER], ['M', 0, 14.5, 4.6, 5, -0.35, 0, 0x8a857b],
    ...PIERS.slice(1).map((u, k) => ['M', u - 0.2, u + 0.75, 0, 2.2, -0.7, 0.2, k === 1 ? RED : PURPLE]),
    ['A', 5.6, 6.6, 3.75, 4.45, 0, 0.45, 0xd9d7cf], ['S', 0.3, 5.7, 3, 3.6, 0, 0.15, RED], ['C', 0.2, 3, 3, 3.6, 0, 0.15, RED], ['S', 8.8, 14.2, 3, 3.6, 0, 0.15, 0xc9b98f],
    ['M', 12.35, 12.95, 1, 2.05, 0.75, 1.15, 0xe5c417], ['M', 12.6, 12.7, 0, 1, 0.9, 1, 0xe5c417],
  ],
  floors: [['M', [[0, 0], [14.5, 0], [14.5, -3.25], [0, -3.25]], 4.98, false, 0xb0a797]],
  cloths: [['M', 8.45, 11.2, 4.75, 1.5, 1.5, 0xe6e2d8], ['C', 0.2, 3, 4.75, 1.6, 1.3, 0xd9d4c8], ['M', 0.5, 5, 10.7, 1.5, 0.9, 0xd8d3c6], ['M', 5.8, 11, 13.7, 1.5, 0.4, 0x3f8c74], ['M', 5.8, 11, 19.7, 1.5, 0.4, 0x3f8c74]],
  boards: [['M', 1.65, 4.4, 3.35, 4.6, 0.02, 'hair'], ['A', 0.2, 5, 0, 3.4, 0.06, 'shoes', 0.2], ['A', 5.2, 12.2, 0, 3.5, 0.06, 'taza', 0.35],
    ...PIERS.slice(1).flatMap((u, k) => [['M', u - 0.18, u + 0.73, 0.02, 2.18, 0.23, k === 1 ? 'ricoRed' : 'rico'], ['M', u, u + 0.55, 2.25, 3.05, 0.03, 'pin']])],
  pictures: { hair: pic(2.75, 1.25, 95, hair), shoes: pic(4.8, 3.4, 55, shoes), taza: pic(7, 3.5, 58, taza), rico: pic(0.9, 2.16, 90, rico('#9b2580', 5)), ricoRed: pic(0.9, 2.16, 90, rico('#b3232b', 17)), pin: pic(0.55, 0.8, 90, pin) },
  glows: [['A', 8.6, 1.4, 3.4, 3, 2.1, 1.4], ['A', 2.4, 1.3, 2.8, 2.4, 2, 1]],
  street: [['clear', 'M', 15.9, 1.6, 1.5, 'tree'], ['orange', 'M', 15.9, 1.6, 2.4], ...[1.5, 3.8, 6.2, 8.6, 10.6].map((u) => ['bollard', 'M', u, 2.1])],
};

const opap = (g, w, h) => { ground(g, w, h, '#1a2026'), box(g, '#1c4f8f', 0, 0, w, h * 0.17), says(g, 'ΟΠΑΠ', w * 0.52, h * 0.085, w * 0.3, 'plain', h * 0.11, '#dfe9f4'); for (const k of [0, 0.2, 0.42, 0.7, 0.985]) box(g, '#aeb4b6', w * k, h * 0.2, 4, h * 0.8); box(g, '#2f6db0', w * 0.46, h * 0.32, w * 0.5, h * 0.12), phones(g, w * 0.46, h * 0.48, w * 0.5, h * 0.16, 8, 1, 7), box(g, '#7c858a', 0, h * 0.2, w, 4); };
const grill = (g, w, h) => { ground(g, w, h, '#3a3733'), box(g, '#a92a20', 0, 0, w, h * 0.24); for (let k = 0; k < 4; k++) kebab(g, w * (0.14 + 0.24 * k), h * 0.1, w * 0.08); box(g, '#b8402a', 0, h * 0.29, w, h * 0.1), says(g, 'Bismillah', w * 0.4, h * 0.34, w * 0.6, 'plain', h * 0.085, '#f0dcae'), slats(g, w * 0.08, h * 0.41, w * 0.9, h * 0.59, '#5d6a4f', '#3d4636'), scrawl(g, w * 0.14, h * 0.5, w * 0.76, h * 0.4, '#d9d5cc', 91, 11), scrawl(g, w * 0.14, h * 0.5, w * 0.76, h * 0.4, '#17181a', 91, 7); };
const banner = (g, w, h) => { ground(g, w, h, '#28508a'), box(g, '#e2bf22', 0, h * 0.42, w, h * 0.3), box(g, '#28508a', 0, h * 0.72, w, h * 0.28); says(g, 'ΟΠΑΠ', w / 2, h * 0.3, w * 0.86, 'plain', h * 0.06, '#e8eef4'); for (const [x, y, c] of [[0.3, 0.12, '#d13a3a'], [0.65, 0.15, '#3fa35a'], [0.48, 0.2, '#e2bf22'], [0.3, 0.8, '#d9772a'], [0.7, 0.84, '#c23a5a'], [0.45, 0.92, '#e2bf22']]) disc(g, c, w * x, h * y, w * 0.15); for (const y of [0.49, 0.56, 0.63]) box(g, '#2a2f3a', w * 0.14, h * y, w * 0.7, 6); };

const sashes = (g, w, h) => { ground(g, w, h, '#dedbd4'); const a = w / 5; for (let k = 0; k < 5; k++) box(g, ['#7f93a6', '#5d6f83', '#b9b8b0', '#8a9bab', '#6a7a8b'][k], a * k + 4, h * 0.08, a - 7, h * 0.84), box(g, 'rgba(235,232,222,.45)', a * (k + 0.55), h * 0.08, a * 0.25, h * 0.84); };
const STONE = 0xb3aaa3, MARBLE = 0x74716d, WHITE = 0xd6d3cc;
const over = (n) => 5.2 + 3 * (n - 1);
const lottery = {
  name: 'menandrou-zinonos opap', at: AT, seed: 25083, levels: 7, gf: 5.2, fh: 3, back: 0, first: 9, paint: STONE, slab: [0.2, STONE], worn: 0.45,
  ring: [[-9.7, 11.2, 1], [-12.7, 22.3, 0], [-25.8, 18.5, 2], [-29.8, 17.5, 0], [-28.6, 12.8, 2], [-25.7, 13.6, 2], [-23.8, 7.2, 0]],
  frames: { E: { wall: 0 }, A: { wall: 0, from: [0, -3], to: [11.45, -3] }, near: { wall: 0, from: [0, 0], to: [0, -3] }, far: { wall: 0, from: [11.45, -3], to: [11.45, 0] } },
  storeys: { 0: [[11.49, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x4f4c49], ['near', 0, null, -0.8, 5.2, 0, MARBLE, 0.4], ['far', 0, null, -0.8, 5.2, 0, 0x5d6265, 0.4]],
  panes: [['A', 4.4, 6.2, 0, 2.9, 0.05, DOOR], ['A', 0.1, 1.2, 0, 2.7, 0.05, SHOP, CLOTHES]],
  boxes: [
    ...[0, 5.8, 10.95].map((u) => ['E', u, u + 0.54, -0.8, 4.4, -0.6, 0, MARBLE]), ['E', 0, 11.45, 4.35, 5.2, -0.4, 0.05, 0x9c948d],
    ...[0, 5.8, 10.95].map((u) => ['E', u, u + 0.54, 5.2, 23.2, 0, 0.35, STONE]),
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [['E', 0.54, 5.8, over(n) + 2.4, over(n) + 3, 0, 0.3, 0xa89d96], ['E', 6.34, 10.95, over(n) + 2.4, over(n) + 3, 0, 0.3, 0xa89d96], ['E', 0.54, 5.8, over(n) + 0.05, over(n) + 0.8, 0, 0.08, WHITE], ['E', 6.34, 10.95, over(n) + 0.05, over(n) + 0.8, 0, 0.08, WHITE]]),
    ...[[2.9, 5.1], [4.3, 5.1], [1.1, 11.5], [4.7, 11.5], [8.6, 11.5], [9.4, 14.6]].map(([u, y]) => ['E', u, u + 0.9, y, y + 0.7, 0.1, 0.6, 0xd2d0c8]),
    ['A', 0.1, 1.4, 2.8, 3.4, 0, 0.1, 0xd8cfae], ['E', 5.15, 5.2, 0, 4.2, 0.55, 0.6, 0x35383a],
  ],
  floors: [['E', [[0, 0], [11.45, 0], [11.45, -3.05], [0, -3.05]], 5.18, false, 0x77736d]],
  cloths: [['E', 6.45, 11.1, 4.35, 1, 0.45, 0x1f62b5, 0.25]],
  boards: [...[1, 2, 3, 4, 5, 6].flatMap((n) => [['E', 0.56, 5.78, over(n) + 0.82, over(n) + 2.38, 0.04, 'sashes'], ['E', 6.36, 10.93, over(n) + 0.82, over(n) + 2.38, 0.04, 'sashes']]), ['A', 6.4, 11.2, 0, 3.4, 0.06, 'opap', 0.35], ['A', 1.5, 4.2, 0, 3.6, 0.06, 'grill', 0.12], ['E', 5.2, 5.75, 1.6, 4.2, 0.57, 'banner']],
  pictures: { sashes: pic(5, 1.55, 44, sashes), opap: pic(4.8, 3.4, 55, opap), grill: pic(2.7, 3.6, 62, grill), banner: pic(0.55, 2.6, 80, banner) },
  glows: [['A', 8.8, 1.3, 3, 2.8, 2.1, 1.3]],
  street: [1, 3.4, 7.6, 9.8].map((u) => ['bollard', 'E', u, 2]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 22242: office, 31567: old, 25080: shops, 22137: corner, 25083: lottery } };
