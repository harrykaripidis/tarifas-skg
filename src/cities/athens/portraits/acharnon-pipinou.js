// Αχαρνών with Πιπίνου. Measured on Mapillary 384215686766890, 680794112997204, 696759488108669, 1614818715568844, 523577782565860, 5150261558374577, 566622177982176 (April 2022)
// and 1145260913053173, 210616954627526, 193179709763158, 1872307426434999 (August 2022).
// Seen from two places, the fronts of the two northern corner houses lie 1.3 to 1.5 m behind the map's: their rings are drawn back by that much.
import { BAKERY, BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-636, -2430];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A picture given in metres, so that what is on it can be placed as measured. */
const pic = (w, h, ppm, draw) => [Math.round(w * ppm), Math.round(h * ppm), (g) => draw(g, w * ppm, h * ppm, ppm)];
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#46504f', b = '#15191b') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const goods = (g, x, y, w, h, rows, cols, seed) => { const r = dice(seed), d = h / rows; for (let k = 0; k < rows; k++) { for (let a = 0; a < w; ) { const b = d * (0.25 + 0.4 * r()), c = d * (0.4 + 0.45 * r()); box(g, x + a, y + d * (k + 0.93) - c, Math.min(b, w - a), c, cols[Math.floor(r() * cols.length)]), (a += b * 1.12); } box(g, x, y + d * (k + 0.93), w, d * 0.07, '#8d8d86'); } };
const grille = (g, x, y, w, h, d, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.1), g.beginPath(); for (let a = -h; a < w; a += d) g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a + h, y), g.lineTo(x + a, y + h); g.stroke(), g.restore(); };
const scribble = (g, x, y, w, h, col, seed, thick) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= 6; k++) g.quadraticCurveTo(x + w * r(), y + h * r(), x + (w * k) / 6, y + h * r()); g.stroke(); };
const roller = (col, dark, mark) => (g, w, h) => { ground(g, w, h, col); for (let y = 2; y < h; y += 6) box(g, 0, y, w, 2, dark); if (mark) scribble(g, w * 0.1, h * 0.35, w * 0.8, h * 0.45, mark, 5, 4), scribble(g, w * 0.15, h * 0.45, w * 0.6, h * 0.3, mark, 11, 3); };

const CREAM = 0xc9bda5, IRON = 0x3a3733, CLOTH = 0x2f6b55;
const clothes = (g, w, h, m) => {
  ground(g, w, h, '#17161a'); const r = dice(8), cols = ['#4a5876', '#8e8f94', '#2c3040', '#c9a13a', '#9d8064', '#5d6b86', '#77383a'];
  for (let k = 0; k < 9; k++) { const x = w * (0.04 + 0.103 * k), c = cols[k % 7]; box(g, x, m * 0.15, w * 0.085, m * (0.65 + 0.2 * r()), c), box(g, x - 3, m * 0.18, w * 0.1, m * 0.22, c); }
  goods(g, w * 0.05, h * 0.45, w * 0.4, h * 0.4, 4, ['#8a4b35', '#c7c2b8', '#3a4866', '#79624c'], 3);
  for (let k = 0; k < 5; k++) box(g, w * (0.52 + 0.085 * k), h * 0.52, w * 0.06, h * 0.4, k % 2 ? '#2f3d59' : '#4b5f85');
  for (let k = 0; k < 14; k++) box(g, w * (k / 14), h * 0.93, w / 28, h * 0.07, '#cfccc4');
};
const stickers = (g, x, y, w, h, seed) => { box(g, x, y, w, h, '#ece9e2'); const r = dice(seed); for (let k = 0; k < w / 9; k++) g.save(), g.translate(x + w * r(), y + h * (0.12 + 0.76 * r())), g.rotate(r() - 0.5), box(g, -5, -7, 9, 14, ['#23262b', '#b8413f', '#3b6d9e', '#4a4d52', '#8a2f45'][k % 5]), g.restore(); };
const phones = (g, w, h, m) => { ground(g, w, h, '#cfc6b2'), glass(g, 5, 4, w - 10, h, '#58605e'), goods(g, 8, 6, w - 16, h * 0.46, 5, ['#7e95ad', '#a9aeb2', '#3a4150', '#5d4a4a', '#4f6a7c'], 6), stickers(g, 5, h * 0.55, w - 10, h * 0.45, 21); };
const planet = (g, w, h) => {
  ground(g, w, h, '#1f2a27'), box(g, 0, 0, w, h * 0.11, '#dfe3dc'), says(g, 'SERVICE LAPTOP AND MOBILES', w / 2, h * 0.055, w * 0.9, 'plain', h * 0.05, '#33443c');
  box(g, w * 0.3, h * 0.12, w * 0.7, h * 0.5, '#2fa65f'), says(g, 'PLANETEYES', w * 0.65, h * 0.24, w * 0.64, 'plain', h * 0.11, '#1c4a30'), says(g, 'MOBILE SERVICE', w * 0.65, h * 0.36, w * 0.6, 'plain', h * 0.06, '#1c4a30');
  for (let k = 0; k < 3; k++) box(g, w * 0.4, h * (0.43 + 0.05 * k), w * 0.5, 3, '#226b41');
  stickers(g, 0, h * 0.62, w, h * 0.3, 33), box(g, 0, h * 0.91, w, h * 0.09, '#2fa65f'), says(g, 'MOBILE SERVICE', w / 2, h * 0.957, w * 0.6, 'plain', h * 0.045, '#eef4ee');
};
const electric = (g, w, h) => {
  ground(g, w, h, '#2b2c2f'), says(g, 'ΤΟ Ηλεκτρολογείο', w * 0.22, h * 0.55, w * 0.36, 'slab', h * 0.46, '#ddd8cb', 500);
  (g.fillStyle = '#c8602c'), g.beginPath(), g.ellipse(w * 0.44, h * 0.45, h * 0.24, h * 0.16, -0.4, 0, 7), g.fill();
  for (let k = 0; k < 2; k++) box(g, w * 0.56, h * (0.3 + 0.28 * k), w * (0.2 - 0.05 * k), h * 0.1, '#8c8a83');
};
const lamps = (g, w, h) => { ground(g, w, h, '#d8d3c6'); for (const x of [0.02, 0.51]) glass(g, w * x, h * 0.03, w * 0.47, h * 0.93, '#7d8a88', '#23292b'), box(g, w * x, h * 0.2, w * 0.47, 3, '#d8d3c6'), goods(g, w * (x + 0.02), h * 0.3, w * 0.43, h * 0.62, 4, ['#d9d2bf', '#9a3b32', '#b8c2c4', '#caa65a', '#4b5a60'], x > 0.3 ? 9 : 4); };
const gate = (g, w, h) => { ground(g, w, h, '#16181a'); (g.strokeStyle = '#6c6a63'), (g.lineWidth = 2); for (let k = 0; k <= 8; k++) g.beginPath(), g.moveTo((w * k) / 8, 0), g.lineTo((w * k) / 8, h), g.stroke(); for (const y of [0.18, 0.5, 0.8]) box(g, 0, h * y, w, 3, '#6c6a63'); for (const x of [0.25, 0.75]) g.beginPath(), g.arc(w * x, h * 0.36, w * 0.13, 0, 7), g.stroke(); };
const louvre = (g, w, h) => { ground(g, w, h, '#4e4b46'); for (let y = 0; y < h * 0.6; y += h * 0.12) box(g, 0, y, w, h * 0.065, '#d8d2c4'); box(g, 0, h * 0.62, w, h * 0.38, '#9c9d98'), box(g, 0, h * 0.62, w, 2, '#5b5b57'); };
const up = [0, 1, 2, 3, 4];
const grey = {
  name: 'acharnon grey', at: AT, seed: 21973, levels: 6, gf: 4.6, fh: 3.15, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.22, 0xcfc8b9], worn: 0.35,
  ring: [[18.6, -16.8, 2], [18.5, -15.2, 2], [29.3, -14.5, 2], [29.1, -13, 2], [32.2, -12.8, 0], [31.1, -2.2, 1], [7.1, -5.9, 1], [7.8, -17.6, 0]],
  frames: { P: { wall: 5 }, H: { wall: 6 } },
  flats: { rail: 'ornate', iron: IRON, cloth: CLOTH, stripes: false },
  storeys: { 5: [[0.5, 'blind'], [3.9, 'flats'], [6.8, 'blind'], [16, 'flats'], [24.28, 'flats']], 6: [[0.2, 'blind'], [4, 'flats'], [7.8, 'blind'], [11.4, 'flats'], [11.72, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.6, 0, 0xd3cab6, 0.3], ['H', 0, 7.7, -0.8, 4.6, 0, 0x5f5a54], ['H', 7.7, null, -0.8, 4.6, 0, 0xd3cab6, 0.3]],
  panes: up.flatMap((k) => [['H', 4.7, 7.1, 4.6 + 3.15 * k, 7.73 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 4.2, 6.6, 4.6 + 3.15 * k, 7.73 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]]).concat([['P', 13, 15.4, 0.1, 3, 0.05, BIG, SMALL], ['P', 16.2, 18.4, 0, 2.9, 0.05, SHOP, SMALL]]),
  boxes: [
    ['P', 0, 24.28, 20.35, 20.6, 0, 0.8, 0xcfc8b9], ['H', 0, 11.72, 20.36, 20.59, 0, 0.8, 0xcfc8b9], ['H', 4.35, 4.75, -0.6, 3.7, 0, 0.08, 0xb5562f],
    ['P', 6.85, 7.15, -0.6, 3.6, 0, 0.12, 0xd9d1bf], ['P', 8.85, 9.3, -0.6, 3.6, 0, 0.12, 0xd9d1bf], ['P', 9.1, 9.9, 3.5, 4.1, 0.05, 0.4, 0xbfb9aa], ['P', 3.9, 4.6, 3.75, 4.25, 0.1, 0.42, 0xe2dfd6], ['P', 18.7, 19.2, -0.6, 4.3, 0, 0.12, 0xd9d1bf], ['P', 22.7, 23, -0.6, 4.3, 0, 0.12, 0xd9d1bf],
  ],
  cloths: [['H', 0.3, 4.2, 4.05, 1.7, 0.8, 0x8f2f29], ['H', 7.9, 11.7, 3.3, 1.5, 0.8, 0xe3cfae], ['P', 0.05, 3.7, 3.3, 1.5, 0.8, 0xd9c0a0], ['H', 0.4, 3.9, 20.2, 1.3, 2.2, 0x3f8f6e], ['H', 8, 11.3, 17.05, 1.3, 2, 0x4a9c79], ['P', 7, 11.4, 14, 1.4, 1, 0x3b8a69]],
  boards: [
    ['H', 0.85, 4.2, 0, 3.15, 0.06, 'clothes', 0.12], ['H', 0.08, 0.7, 1.7, 2.8, 0.05, 'redsign'], ['H', 0.08, 0.7, 0.1, 1.6, 0.05, 'tealsign'], ['H', 4.85, 7.6, 3.7, 4.45, 0.12, 'seeyou', 0.35], ['H', 4.85, 7.6, 0, 3.1, 0.06, 'shutter'],
    ['H', 7.9, 11.6, 3.2, 4.4, 0.05, 'louvre'], ['P', 0.1, 6.7, 3.2, 4.4, 0.05, 'louvre'], ['H', 8.4, 11.5, 0, 2.7, 0.06, 'phones', 0.2], ['P', 0.15, 3.6, 0, 2.7, 0.06, 'phones', 0.2], ['P', 4.35, 6.65, 0, 3.05, 0.06, 'planet', 0.2],
    ['P', 7.2, 8.8, 0, 2.95, 0.05, 'gate'], ['P', 9.9, 15.6, 3.15, 3.95, 0.14, 'electric', 0.3], ['P', 10, 12.4, 0, 3, 0.06, 'lamps', 0.3], ['P', 19.3, 22.6, 3.2, 4.1, 0.14, 'meat', 0.35], ['P', 19.3, 22.6, 0, 3.1, 0.06, 'shutter2'],
  ],
  pictures: {
    clothes: pic(3.35, 3.15, 62, clothes), redsign: pic(0.6, 1.1, 50, (g, w, h) => { ground(g, w, h, '#a3262c'); for (let k = 1; k < 5; k++) box(g, 4, (h * k) / 5, w - 8, 2, '#e6c9c4'); }), tealsign: pic(0.6, 1.5, 50, (g, w, h) => { ground(g, w, h, '#3f7f78'); for (let k = 1; k < 7; k++) box(g, 4, (h * k) / 7, w - 10, 2, '#cfe0d8'); }),
    seeyou: pic(2.75, 0.75, 110, (g, w, h) => { ground(g, w, h, '#e6e0dc'), box(g, 4, 4, w - 8, h - 8, '#c0202b'), says(g, 'see you!', w * 0.68, h * 0.47, w * 0.56, 'plain', h * 0.6, '#f6efec'), (g.strokeStyle = '#e8a5a2'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.2, h * 0.5, h * 0.28, 0.5, 5.4), g.stroke(); }),
    shutter: pic(2.75, 3.1, 60, roller('#57504a', '#38332f', '#3f9c86')), shutter2: pic(3.3, 3.1, 40, roller('#bdb7aa', '#8e897e')), louvre: pic(3.7, 1.2, 50, louvre), phones: pic(3.45, 2.7, 62, phones), planet: pic(2.3, 3.05, 85, planet), gate: pic(1.6, 2.95, 60, gate),
    electric: pic(5.7, 0.8, 90, electric), lamps: pic(2.4, 3, 70, lamps), meat: pic(3.3, 0.9, 100, (g, w, h) => { ground(g, w, h, '#c22a2c'), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w / 2, h * 0.42, w * 0.9, 'plain', h * 0.52, '#f4ece6'), box(g, w * 0.12, h * 0.8, w * 0.76, 3, '#ecc4bd'); }),
  },
  street: [
    ['clear', 'P', 14.7, 2.6, 2.6, 'tree'], ['clear', 'P', 22.2, 2.6, 2.6, 'tree'], ['clear', 'H', 0, 3.1, 1.8, 'tree'], ['mulberry', 'P', 12.6, 2.6, 0.7], ['mulberry', 'P', 16.6, 2.6, 0.7], ['mulberry', 'P', 21.6, 2.6, 0.8], ['mulberry', 'H', 4.6, 2.2, 1.05],
    ['bollard', 'H', 11.4, 3.3], ['bollard', 'H', 12.7, 3.1],
  ],
  glows: [['H', 2.4, 1.2, 2.6, 2, 1.8, 1], ['P', 11.2, 1.2, 2.8, 2, 1.8, 1], ['P', 5.4, 1.2, 2.4, 2, 1.8, 0.8]],
};

const YELLOW = 0xd9bd84, TRIM = 0xdccfae;
const pharmacy = (g, w, h, m) => {
  ground(g, w, h, '#4a474f'); for (const [x, a, k] of [[0.35, 3.3, 1], [4.3, 3.1, 2]]) {
    glass(g, x * m, h * 0.16, a * m, h * 0.8, '#3a3940', '#131318'); const r = dice(k * 7);
    box(g, (x + 0.1) * m, h * 0.5, m * 0.9, h * 0.42, k === 1 ? '#b4452c' : '#d5d5d3'), box(g, (x + 1.2) * m, h * (0.4 + 0.1 * r()), m * 0.5, h * 0.35, '#c9ced1'), box(g, (x + 1.9) * m, h * 0.42, m * 0.9, h * 0.44, k === 1 ? '#6d5148' : '#9fb6bd');
    grille(g, x * m, h * 0.16, a * m, h * 0.8, m * 0.14, 'rgba(190,190,195,.35)');
  }
  says(g, 'ΦΑΡΜΑΚΕΙΟ', m * 2, h * 0.23, m * 3, 'plain', h * 0.13, '#3f9a62'), box(g, m * 3.85, h * 0.12, m * 0.2, h * 0.5, '#2e6b4a');
};
const shutters = (g, w, h) => { ground(g, w, h, '#d9ceb0'), box(g, w * 0.14, h * 0.09, w * 0.72, h * 0.91, '#5f6164'); for (const x of [0.17, 0.52]) { box(g, w * x, h * 0.12, w * 0.31, h * 0.86, '#b9bab6'); for (let y = 0.15; y < 0.94; y += 0.035) box(g, w * (x + 0.03), h * y, w * 0.25, 2, '#83857f'); } };
const old = {
  name: 'acharnon neoclassical', at: AT, seed: 21974, levels: 3, gf: 5.4, fh: 4.3, back: 0, first: 3, paint: YELLOW, slab: [0.2, TRIM], worn: 0.3,
  ring: [[26.4, -26.9, 2], [25.7, -16.4, 0], [7.8, -17.6, 1], [8.5, -28.1, 0]],
  frames: { H: { wall: 2 } },
  storeys: { 2: [[10.52, 'blind']] },
  panes: [],
  plain: [['H', 0, 8.3, -0.8, 5.4, 0, 0x4a474f], ['H', 8.3, null, -0.8, 5.4, 0, 0xb9b2a5]],
  boxes: [
    ['H', 0, 8.6, 4.55, 5, 0, 1.3, 0x8b8c92], ['H', 1.2, 8, 5.4, 5.65, 0, 1, TRIM], ['H', 1.2, 8, 9.7, 9.95, 0, 1, TRIM], ['H', 3.9, 7.9, 9.66, 9.98, 0.9, 1.2, TRIM],
    ...[1.6, 3.8, 5.2, 7.3].map((u) => ['H', u, u + 0.28, 9.1, 9.7, 0, 0.7, TRIM]), ['H', 0, 10.52, 13.2, 13.45, 0, 0.2, TRIM], ['H', 0, 10.52, 13.9, 14.3, 0, 0.95, TRIM], ['H', 0, 10.52, 14.3, 15.1, -0.3, 0.3, 0xe0d5b8],
    ...Array.from({ length: 15 }, (_, k) => ['H', 0.15 + 0.72 * k, 0.4 + 0.72 * k, 13.5, 13.9, 0, 0.75, 0xc9a96c]), ['H', 0, 0.35, 5.4, 13.2, 0, 0.1, TRIM], ['H', 8.15, 8.45, 5.4, 13.2, 0, 0.1, TRIM], ['H', 10.15, 10.5, 5.4, 13.2, 0, 0.1, TRIM],
    ['H', 8.3, 8.7, -0.6, 4.4, 0, 0.12, 0xb9b2a5], ['H', 10.1, 10.5, -0.6, 4.4, 0, 0.12, 0xb9b2a5], ['H', 8.8, 10.1, 9.75, 10.1, 0, 0.18, TRIM], ['H', 7.2, 8.1, 5.7, 6.4, 0.2, 0.55, 0xd6d6d0], ['H', 8, 8.25, 5.1, 6.3, 0.4, 1.6, 0x1f7a4b], ['H', 8.02, 8.23, 5.45, 5.95, 0.15, 1.85, 0x1f7a4b],
  ],
  rails: [['H', 1.2, 8, 5.65, 1, 0.95, 'ornate', 0x2b2927], ['H', 1.2, 8, 9.95, 1, 0.95, 'ornate', 0x2b2927]],
  cloths: [['H', 0.9, 8.3, 4.5, 1.7, 0.7, 0x8f8f98]],
  boards: [
    ['H', 0.3, 8.2, 0, 3.7, 0.06, 'pharmacy', 0.25], ['H', 8.75, 10.05, 0, 3.4, 0.06, 'gate'], ['H', 2.4, 6.9, 3.95, 4.4, 0, 'awning', 0, 'cloth'],
    ...[5.65, 9.95].flatMap((y) => [1.8, 5.3].map((u) => ['H', u, u + 1.6, y, y + 2.95, 0.06, 'shutters'])), ...[6.1, 10.2].map((y) => ['H', 8.7, 10.1, y, y + 2.6, 0.06, 'shutters']),
  ],
  pictures: { pharmacy: pic(7.9, 3.7, 56, pharmacy), gate: pic(1.3, 3.4, 60, gate), shutters: pic(1.6, 2.95, 50, shutters), awning: plate(330, 40, '#8f8f98', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 38, '#d9dade']]) },
  street: [['clear', 'H', 10.5, 3.1, 1.8, 'tree'], ['orange', 'H', 6.4, 2.6, 0.55], ['orange', 'H', 0.3, 2.6, 0.45]],
  glows: [['H', 4, 1.3, 2.8, 3, 1.9, 0.9]],
};

const PINK = 0xae998c, WOOD = 0xb39b78;
const flora = (g, w, h) => { ground(g, w, h, '#a5a56c'); for (let y = 0; y < h; y += 5) box(g, 0, y, w, 1.5, '#8b8b58'); for (const y of [0.3, 0.72]) box(g, 0, h * y, w, h * 0.08, '#b4552f'); says(g, 'ΑΝΘΟ-ΦΥΤΑ', w * 0.5, h * 0.17, w * 0.62, 'slab', h * 0.24, '#d8d4b4'), box(g, w * 0.32, h * 0.52, w * 0.36, h * 0.05, '#cfcba9'); };
const posters = (g, w, h) => {
  ground(g, w, h, '#a58a62'), glass(g, w * 0.08, 0, w * 0.84, h * 0.92, '#8d918c', '#3f4442'); const p = [['#a93a35', 0.12, 0.3], ['#ded9d0', 0.33, 0.16], ['#3f7fb0', 0.52, 0.2], ['#d9d4ca', 0.68, 0.28]];
  for (const [c, x, y] of p) { box(g, w * x, h * y, w * 0.12, h * 0.42, c); for (let k = 1; k < 6; k++) box(g, w * (x + 0.012), h * (y + 0.065 * k), w * 0.09, 2, c === '#ded9d0' ? '#b03a33' : 'rgba(30,30,40,.45)'); }
  for (const x of [0.29, 0.5, 0.7]) box(g, w * x, 0, 4, h * 0.92, '#8b7350'); scribble(g, w * 0.72, h * 0.15, w * 0.18, h * 0.6, '#2a2724', 14, 4), scribble(g, 1, h * 0.1, w * 0.07, h * 0.7, '#2a2724', 18, 3);
};
const dark = (g, w, h, m) => { ground(g, w, h, '#6b5d50'), glass(g, 4, 4, w - 8, h * 0.94, '#2c2723', '#0f0e0e'), goods(g, 10, h * 0.4, w - 20, h * 0.45, 3, ['#4a3a2f', '#6d5a48', '#2f2a28', '#8a5a34'], 12), grille(g, 4, 4, w - 8, h * 0.94, m * 0.16, 'rgba(180,170,160,.4)'), box(g, w * 0.36, 0, 5, h, '#8d8478'); };
const keys = (g, w, h, m) => { ground(g, w, h, '#1a1817'); for (let k = 0; k < 8; k++) scribble(g, w * 0.45, h * (0.14 + 0.055 * k), w * 0.42, h * 0.03, '#c2622c', 40 + k, 1.6); goods(g, w * 0.05, h * 0.2, w * 0.27, h * 0.65, 6, ['#7a7a78', '#a23a35', '#c8c5bc', '#3c3c40'], 15), grille(g, 0, 0, w, h, m * 0.16, 'rgba(170,165,160,.3)'), box(g, w * 0.35, 0, 7, h, '#a9a397'); };
const green = (g, w, h) => { ground(g, w, h, '#20302b'), goods(g, w * 0.05, h * 0.06, w * 0.66, h * 0.88, 7, ['#5fc79a', '#cfe9dc', '#3f8f74', '#8fc6d0', '#d9d9c9'], 19), box(g, w * 0.72, 0, 5, h, '#b8b8b0'), glass(g, w * 0.75, 0, w * 0.25, h, '#3c4643'); };
const white = (g, w, h) => { ground(g, w, h, '#b8b4aa'); for (let y = 0; y < h; y += 9) box(g, 0, y, w, 1.5, '#86827a'); scribble(g, w * 0.1, h * 0.4, w * 0.8, h * 0.45, '#33302e', 23, 3); };
const planks = (g, w, h) => { ground(g, w, h, '#b9a47f'); for (let x = 3; x < w; x += 9) box(g, x, 0, 3, h, '#75593c'); box(g, 0, h * 0.94, w, h * 0.06, '#96492f'); };
const empty = (g, w, h, m) => { ground(g, w, h, '#5d4a38'), glass(g, 5, 5, w - 10, h * 0.9, '#5c5a55', '#24211f'), box(g, w * 0.25, h * 0.35, w * 0.5, h * 0.25, '#77736b'), box(g, 5, h * 0.76, w - 10, h * 0.15, '#c2b295'), grille(g, 5, 5, w - 10, h * 0.9, m * 0.15, 'rgba(215,210,200,.6)'), box(g, 0, h * 0.92, w, h * 0.08, '#96492f'); };
const pay = (g, w, h) => {
  ground(g, w, h, '#2f7a63'); for (const x of [0.02, 0.76]) { box(g, w * x, h * 0.1, w * 0.22, h * 0.72, '#e6e8e2'), says(g, 'Εδώ', w * (x + 0.11), h * 0.17, w * 0.18, 'plain', h * 0.05, '#2b5f8c'); for (let k = 0; k < 7; k++) box(g, w * (x + 0.035), h * (0.24 + 0.075 * k), w * 0.15, 2.5, '#6b7f86'); for (const a of [0.03, 0.09, 0.15]) box(g, w * (x + a), h * 0.84, w * 0.025, h * 0.16, '#c6b93a'); }
  box(g, w * 0.02, h * 0.3, w * 0.22, h * 0.09, '#d9762c'), says(g, '-30%', w * 0.13, h * 0.347, w * 0.2, 'plain', h * 0.07, '#f3efe6'), box(g, w * 0.26, 0, w * 0.48, h, '#1f4f8f'); for (let y = 0; y < h; y += 6) box(g, w * 0.26, y, w * 0.48, 2, '#17396a');
};
const insurance = (g, w, h) => { ground(g, w, h, '#1f5a45'), says(g, 'INSURANCE HELP', w / 2, h * 0.3, w * 0.86, 'comic', h * 0.32, '#cfc56a'), says(g, 'ΑΣΦΑΛΕΙΕΣ', w / 2, h * 0.7, w * 0.55, 'plain', h * 0.25, '#cfc56a'); };
const pink = {
  name: 'acharnon pink', at: AT, seed: 23744, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: PINK, slab: [0.24, 0xc4a994], worn: 0.4,
  ring: [[-25.8, -22.1, 2], [-23.9, -22.1, 2], [-24.6, -26.4, 0], [-10.7, -26.8, 1], [-10.7, -7.75, 1], [-27.1, -9.6, 0]],
  frames: { H: { wall: 3 }, P: { wall: 4 } },
  flats: { rail: 'ornate', iron: 0xb9b3a8, cloth: 0x2c5f4d, stripes: false },
  storeys: { 3: [[8, 'flats'], [13.4, 'blind'], [18.4, 'flats'], [19.05, 'blind']], 4: [[1.6, 'blind'], [6.8, 'flats'], [10.6, 'blind'], [16.5, 'flats']] },
  plain: [['H', 0, null, -0.8, 4.4, 0, 0x75655a, 0.4], ['P', 0, 9.6, -0.8, 4.4, 0, 0xd2c6b4], ['P', 9.6, null, -0.8, 4.4, 0, WOOD]],
  panes: [0, 1, 2, 3].flatMap((k) => [['H', 8.5, 10.9, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['H', 11, 13.3, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 7.5, 9.9, 4.4 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]).concat([['P', 4.9, 6.1, 0, 2.7, 0.05, DOOR]]),
  boxes: [['P', 7.7, 9.5, 3.35, 4.1, 0.02, 0.85, 0xe2e4de], ['P', 11.6, 12.4, -0.1, 1.5, 0.3, 0.8, 0x34473d], ['H', 6.4, 6.6, -0.6, 3.4, 0, 0.1, WOOD], ['H', 9.65, 9.8, -0.6, 3.4, 0, 0.12, 0x9d9080], ['H', 16.6, 17.2, -0.6, 4.2, 0, 0.12, 0x8d8072], ['H', 0, 1, 3.5, 4.1, 0.05, 0.45, 0xd6d6d0], ['H', 13.7, 17.7, 7.05, 7.2, 0, 1.1, 0x2c5f4d]],
  cloths: [['P', 9.6, 16.4, 4.15, 1.8, 0.75, 0xd2643c], ['H', 6.6, 9.7, 3.95, 1.5, 0.85, 0x7d6858], ['H', 13.3, 17.8, 4.1, 1.5, 0.8, 0x756a60], ['H', 1.6, 7, 7.2, 1.7, 1.7, 0x1f5a45], ['P', 10.9, 16.2, 7.2, 1.7, 1.7, 0x1f5a45], ['H', 0.6, 7.6, 13.3, 1.6, 0.9, 0x2f7560], ['H', 9, 10.4, 6.9, 0.7, 0.7, 0x23523f], ['P', 8, 9.4, 13, 0.7, 0.7, 0x23523f], ['P', 2, 6.5, 7.2, 1.5, 0.9, 0x2a5f4c]],
  boards: [
    ['H', 1, 6.4, 2.85, 4.2, 0.35, 'flora'], ['H', 0.1, 6.4, 0, 2.85, 0.06, 'posters', 0.05], ['H', 6.7, 9.6, 0, 3.2, 0.06, 'dark', 0.12], ['H', 9.8, 12.7, 3, 3.55, 0.25, 'locks', 0.4], ['H', 9.85, 12.7, 0, 2.95, 0.06, 'keys', 0.15], ['H', 12.8, 13.6, 0, 3.4, 0.08, 'white'], ['H', 13.7, 16.5, 0, 3.1, 0.06, 'green', 0.55], ['H', 17.3, 19, 0, 3.2, 0.05, 'dark', 0.05],
    ['P', 0.05, 3.6, 0, 3.4, 0.06, 'teal'], ['P', 6.8, 7.6, 1.1, 3.1, 0.06, 'board'], ['P', 7.65, 9.55, 0, 3.3, 0.07, 'pay', 0.1], ['P', 7.75, 9.45, 3.4, 4.05, 0.88, 'edo', 0.35], ['P', 9.7, 11.6, 0, 3.3, 0.06, 'empty'], ['P', 12.5, 15.6, 0, 3.3, 0.06, 'empty'], ['P', 11.6, 12.5, 0, 3.4, 0.05, 'planks'], ['P', 15.6, 16.45, 0, 3.4, 0.05, 'planks'],
    ['H', 1.8, 6.8, 5.6, 7.1, 0, 'insurance', 0, 'cloth'], ['P', 11.1, 16, 5.6, 7.1, 0, 'insurance', 0, 'cloth'],
  ],
  pictures: {
    flora: pic(5.4, 1.35, 80, flora), posters: pic(6.3, 2.85, 55, posters), dark: pic(2.9, 3.2, 52, dark), locks: pic(2.9, 0.55, 110, (g, w, h) => { ground(g, w, h, '#b8232b'), says(g, 'ΚΛΕΙΔΑΡΑΣ', w * 0.36, h * 0.54, w * 0.62, 'plain', h * 0.66, '#f4eeea'), box(g, w * 0.74, h * 0.3, w * 0.2, 4, '#e9c6c0'), box(g, w * 0.74, h * 0.6, w * 0.2, 4, '#e9c6c0'); }), keys: pic(2.85, 2.95, 62, keys), white: pic(0.8, 3.4, 50, white), green: pic(2.8, 3.1, 60, green),
    teal: pic(3.55, 3.4, 40, roller('#2f4f50', '#1f3738')), board: pic(0.8, 2, 80, (g, w, h) => { ground(g, w, h, '#b7a784'), box(g, w * 0.1, h * 0.03, w * 0.8, h * 0.25, '#5b3a2a'), says(g, 'Εδώ', w * 0.4, h * 0.42, w * 0.7, 'plain', h * 0.09, '#d08a34'); for (let k = 0; k < 4; k++) box(g, w * 0.12, h * (0.52 + 0.07 * k), w * 0.7, 4, k < 2 ? '#e8e0cc' : '#d8c23c'); }),
    pay: pic(1.9, 3.3, 80, pay), edo: plate(170, 65, '#e6e8e2', [['Εδώ', 0.32, 'plain', 30, '#2f6f62'], ['πληρώνετε', 0.72, 'plain', 22, '#2f6f62']]), empty: pic(2.5, 3.3, 55, empty), planks: pic(0.85, 3.4, 50, planks), insurance: pic(5, 1.6, 62, insurance),
  },
  street: [['clear', 'P', 12.3, 2.3, 2.4, 'tree'], ['clear', 'P', 19.7, 2.4, 2.4, 'tree'], ['clear', 'P', 19.6, 9.6, 2.5, 'tree'], ['clear', 'H', -2.6, 2.7, 2, 'tree'], ['mulberry', 'P', 4.4, 2.3, 0.75], ['bollard', 'H', 11.6, 4], ['bollard', 'H', 13.4, 4]],
  glows: [['H', 15, 1.2, 2.8, 2.2, 1.8, 1.2], ['H', 11.2, 1.2, 2.6, 2, 1.8, 0.8]],
};

const travel = (g, w, h) => { ground(g, w, h, '#e4e2dc'); (g.fillStyle = '#b5623a'), g.beginPath(), g.moveTo(w * 0.3, h * 0.12), g.quadraticCurveTo(w * 0.29, h * 0.6, w * 0.12, h * 0.85), g.lineTo(w * 0.22, h * 0.85), g.quadraticCurveTo(w * 0.3, h * 0.62, w * 0.38, h * 0.85), g.lineTo(w * 0.48, h * 0.85), g.quadraticCurveTo(w * 0.31, h * 0.6, w * 0.3, h * 0.12), g.fill(); box(g, w * 0.16, h * 0.58, w * 0.28, 4, '#b5623a'), box(g, w * 0.6, h * 0.25, w * 0.25, h * 0.12, '#8a99a8'), box(g, w * 0.6, h * 0.5, w * 0.3, 3, '#8a99a8'), box(g, 0, h * 0.92, w, h * 0.08, '#b06a48'); };
const sky = (g, w, h) => { ground(g, w, h, '#2b3560'), says(g, 'SkyAir', w * 0.42, h * 0.1, w * 0.6, 'plain', h * 0.09, '#eef0f4'), box(g, 0, h * 0.2, w, h * 0.03, '#d5d6da'), says(g, 'SkyAir', w * 0.38, h * 0.32, w * 0.6, 'plain', h * 0.1, '#dfe4ee'), says(g, 'Travel', w * 0.38, h * 0.42, w * 0.5, 'plain', h * 0.08, '#dfe4ee'); for (let k = 0; k < 6; k++) box(g, w * 0.12, h * (0.54 + 0.055 * k), w * (0.5 - 0.04 * (k % 3)), 3, '#8d9cc4'); box(g, w * 0.72, h * 0.24, w * 0.28, h * 0.76, '#1d2138'); };
const market = (g, w, h) => { ground(g, w, h, '#26332f'), box(g, 0, 0, w, h * 0.14, '#cfe6dc'); ['#3f9a58', '#e0c12f', '#c8402f', '#3a62a5'].forEach((c, k) => box(g, 0, h * (0.14 + 0.215 * k), w * 0.14, h * 0.22, c)); goods(g, w * 0.18, h * 0.17, w * 0.8, h * 0.8, 7, ['#cfd9c9', '#c25a3a', '#5fae8b', '#d8b84a', '#4e6f9a', '#e6e2d8'], 27); };
const brown = {
  name: 'acharnon brown', at: AT, seed: 23743, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0x94816f, slab: [0.2, 0xa99a88], worn: 0.45,
  ring: [[-24.6, -26.4, 2], [-24.9, -40.4, 0], [-10.9, -40.8, 1], [-10.7, -26.8, 0]],
  frames: { H: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x55504a, cloth: 0xb9b6ae, stripes: false },
  storeys: { 2: [[0.5, 'blind'], [6.2, 'flats'], [11.4, 'flats', { cloth: false }], [14, 'blind']] },
  plain: [['H', 0, 5, -0.8, 4.4, 0, 0x2b2927], ['H', 5, 7.1, -0.8, 4.4, 0, 0x8f877b], ['H', 7.1, null, -0.8, 4.4, 0, 0x6d6157]],
  panes: [['H', 3.1, 4.8, 0, 2.9, 0.05, SHOP, SMALL], ['H', 11.2, 13.4, 0.1, 2.9, 0.05, SHOP, SMALL]],
  cloths: [['H', 0.1, 5, 4.15, 1.6, 0.6, 0xc9c6bd], ['H', 0.8, 6, 7.2, 1.4, 0.4, 0xc4c1b8], ['H', 0.8, 6, 10.2, 1.6, 1.6, 0xbdbab2]],
  boards: [['H', 0.7, 2.8, 0.3, 2.5, 0.06, 'travel', 0.08], ['H', 5.4, 6.8, 0, 2.9, 0.05, 'gate'], ['H', 7.2, 9.2, 0, 3.6, 0.06, 'sky', 0.15], ['H', 9.35, 11, 0, 3.3, 0.06, 'market', 0.5]],
  pictures: { travel: pic(2.1, 2.2, 60, travel), gate: pic(1.4, 2.9, 60, gate), sky: pic(2, 3.6, 80, sky), market: pic(1.65, 3.3, 75, market) },
  street: [['clear', 'H', 13, 3, 2.5, 'tree'], ['kiosk', 'H', 13.4, 3.1, 2.8], ['mulberry', 'H', 9.9, 3.2, 1.25], ['bollard', 'H', 2.2, 4], ['bollard', 'H', 4.2, 4]],
  glows: [['H', 10.2, 1.2, 2.8, 2, 1.8, 1.2]],
};

const SAND = 0xab9a8d, PALE = 0xcbc2b2, GOLD = '#c79a4a';
const salon = (g, w, h) => { ground(g, w, h, '#17130f'), says(g, 'ΚΟΜΜΩΤΗΡΙΑ', w / 2, h * 0.24, w * 0.8, 'plain', h * 0.24, GOLD), says(g, 'Amoon', w / 2, h * 0.65, w * 0.56, 'brush', h * 0.5, '#d8b36a'); for (const x of [0.11, 0.89]) (g.fillStyle = '#a8752f'), g.beginPath(), g.ellipse(w * x, h * 0.65, w * 0.05, h * 0.2, x > 0.5 ? -0.4 : 0.4, 0, 7), g.fill(); };
const hair = (g, w, h) => { // the photographs in this window show people: here there is only their colour
  ground(g, w, h, '#15110f'), glass(g, 5, h * 0.36, w - 10, h * 0.62, '#4b4742', '#1a1614'); for (let k = 0; k < 3; k++) box(g, w * (0.06 + 0.32 * k), h * 0.05, w * 0.27, h * 0.13, ['#6d6a68', '#8a8580', '#54484a'][k]);
  box(g, 0, h * 0.22, w, h * 0.1, '#1b1512'), says(g, 'ΚΟΥΡΕΜΑ', w * 0.74, h * 0.27, w * 0.4, 'plain', h * 0.055, '#d8cdb8'); for (let k = 0; k < 5; k++) box(g, w * (0.03 + 0.09 * k), h * 0.23, w * 0.075, h * 0.08, ['#a77c64', '#5d3f35'][k % 2]);
  (g.fillStyle = '#caa04a'), g.beginPath(), g.arc(w * 0.48, h * 0.46, w * 0.08, 0, 7), g.fill(), says(g, '5', w * 0.48, h * 0.463, w * 0.1, 'plain', h * 0.07, '#201812'); box(g, 5, h * 0.76, w - 10, h * 0.22, '#7c4f3c'), (g.fillStyle = '#c8953a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.86, w * 0.26, h * 0.06, 0, 0, 7), g.fill(), says(g, 'Amoon', w * 0.5, h * 0.86, w * 0.4, 'brush', h * 0.085, '#f0e2bf');
};
const panel = (g, w, h) => { ground(g, w, h, '#15120f'), box(g, w * 0.1, h * 0.03, w * 0.8, h * 0.6, '#b98f3c'), box(g, w * 0.2, h * 0.08, w * 0.6, h * 0.5, '#3f8f8c'), box(g, w * 0.36, h * 0.14, w * 0.28, h * 0.44, '#e0d3b4'), box(g, w * 0.3, h * 0.12, w * 0.4, h * 0.1, '#2a201a'), says(g, 'Amoon', w / 2, h * 0.75, w * 0.8, 'brush', h * 0.11, '#d8b36a'); };
const bread = (g, w, h) => { ground(g, w, h, '#4a2c1e'); for (let y = 6; y < h; y += 12) box(g, 0, y, w, 2, '#38201a'); says(g, 'BAKERY', w * 0.52, h * 0.5, w * 0.48, 'plain', h * 0.56, '#efe6d8', 800); for (const x of [0.17, 0.86]) (g.fillStyle = '#c8562c'), g.beginPath(), g.ellipse(w * x, h * 0.52, h * 0.2, h * 0.3, 0.3, 0, 7), g.fill(), (g.fillStyle = '#e2a53c'), g.beginPath(), g.ellipse(w * x, h * 0.6, h * 0.1, h * 0.2, 0.3, 0, 7), g.fill(); };
const driving = (g, w, h) => { ground(g, w, h, '#e8c62e'), box(g, 0, 0, w * 0.2, h, '#c5302b'), box(g, w * 0.06, h * 0.12, w * 0.07, h * 0.62, '#f3efe8'), box(g, w * 0.06, h * 0.6, w * 0.12, h * 0.16, '#f3efe8'), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w * 0.6, h * 0.17, w * 0.72, 'plain', h * 0.17, '#a4272a'), box(g, w * 0.24, h * 0.3, w * 0.73, h * 0.42, '#f1ead8'), says(g, 'ΤΣΑΠΑΣ', w * 0.6, h * 0.52, w * 0.68, 'plain', h * 0.4, '#23356b', 800), box(g, w * 0.3, h * 0.83, w * 0.6, 4, '#7c6a22'); };
const school = (g, w, h, m) => { ground(g, w, h, '#74777a'), glass(g, 5, 5, w - 10, h * 0.94, '#454a4e', '#17191b'), grille(g, 5, 5, w - 10, h * 0.94, m * 0.17, 'rgba(190,195,200,.4)'), scribble(g, w * 0.3, h * 0.2, w * 0.5, h * 0.08, '#c23a35', 31, 3); };
const mobiles = (g, w, h) => { ground(g, w, h, '#1c1e1f'), box(g, w * 0.05, h * 0.04, w * 0.9, h * 0.26, '#c5cb34'); for (let k = 0; k < 4; k++) box(g, w * (0.12 + 0.2 * k), h * 0.08, w * 0.09, h * 0.18, ['#2a2b30', '#b23a58', '#3a5da0', '#e9e9e4'][k]); for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) box(g, w * (0.06 + 0.3 * k), h * (0.35 + 0.1 * j), w * 0.27, h * 0.085, j ? '#8fb83a' : '#a9c944'); goods(g, w * 0.06, h * 0.58, w * 0.88, h * 0.38, 3, ['#9aa3a8', '#3d4650', '#d8d8d2', '#5a86a8'], 37); };
const tzimas = (g, w, h) => { ground(g, w, h, '#cdc3b1'), says(g, 'ΤΖΗΜΑΣ', w / 2, h * 0.4, w * 0.6, 'slab', h * 0.34, '#a02b33'), says(g, 'ΟΙΚΙΑΚΟΣ ΕΞΟΠΛΙΣΜΟΣ', w / 2, h * 0.72, w * 0.66, 'slab', h * 0.13, '#a02b33'); };
const blind = (shut) => (g, w, h) => { ground(g, w, h, '#cfc8bc'), glass(g, 4, 4, w - 8, h - 8, '#59625f', '#20262a'), box(g, w / 2 - 2, 4, 4, h - 8, '#d5d0c6'); for (let y = 4; y < (h - 6) * shut; y += 4) box(g, 4, y, w - 8, 4, y % 8 ? '#7a5a49' : '#694c3e'); };
const six = [0, 1, 2, 3, 4, 5];
const tower = {
  name: 'acharnon tower', at: AT, seed: 5987, levels: 7, gf: 5.3, fh: 3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xd0c8ba], worn: 0.25,
  ring: [[12.9, 10.7, 1], [13.5, 7.2, 1], [27.5, 9.5, 0], [25.8, 19.1, 2], [25.6, 21.7, 0], [24.8, 25.9, 2], [20.8, 25.2, 2], [20, 30.2, 0], [4.7, 27.8, 1], [7.5, 9.9, 1]],
  frames: { C: { wall: 0 }, P: { wall: 1 }, H: { wall: 8 }, N: { wall: 9 }, A: { wall: 8, from: [0, -3.2], to: [18.1, -3.2] }, end: { wall: 8, from: [18.1, -3.2], to: [18.1, 0] } },
  flats: { rail: 'glass', iron: 0x8a909c, cloth: 0x2f6e58, stripes: false },
  storeys: { 0: [[3.55, 'blind']], 1: [[10.6, 'flats', { rail: 'bars', iron: 0x5a5650 }], [14.19, 'blind']], 8: [[5.8, 'blind'], [18.12, 'flats']], 9: [[5.46, 'blind']] },
  plain: [['C', 0, null, -0.8, 5.3, 0, 0x1a1613], ['P', 0, 12.3, -0.8, 5.3, 0, 0x5a4c42], ['P', 12.3, null, -0.8, 5.3, 0, 0x1a1613], ['N', 0, 2.26, -0.8, 5.3, 0, 0x1a1613], ['A', 0, null, -0.8, 5.3, 0, 0x8c8478], ['end', 0, null, -0.8, 5.3, 0, PALE]],
  panes: [
    ['P', 2.3, 9.3, 0.1, 3.4, 0.05, BIG, BAKERY, 3], ['P', 0.3, 1.5, 0, 2.7, 0.05, DOOR], ['A', 9.6, 11.4, 0, 2.7, 0.05, DOOR], ['A', 1.2, 4.6, 0.3, 3.2, 0.05, BIG, SMALL], ['A', 13, 17.6, 0.2, 3.4, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['P', 1.8, 9.8, 3.6, 4.75, 0, 0.8, 0x4a2c1e], ['H', 0, 18.12, 4.2, 5.3, -0.35, 0, PALE], ['N', 2.26, 5.1, 4.2, 5.3, -0.35, 0, PALE], ...[0, 4.4, 8.9, 13.2, 17.3].map((u) => ['H', u, u + 0.8, -0.8, 4.2, -0.7, 0, PALE]),
    ['P', 9.9, 10.15, -0.6, 4.4, 0, 0.12, 0x8a8a88], ['P', 12.2, 12.35, -0.6, 5, 0, 0.12, 0x8a8a88], ['P', 9.95, 10.75, 4.55, 5.1, 0.05, 0.4, 0xd6d6d0], ['P', 12.4, 13.1, 5.45, 6, 0.05, 0.4, 0xd6d6d0],
    ['H', 0.1, 1.1, -0.1, 1.5, 0.35, 0.8, 0xaaa89f], ['H', 0, 18.12, 23.05, 23.3, 0, 0.35, 0xd0c8ba], ['N', 0, 5.46, 23.06, 23.29, 0, 0.35, 0xd0c8ba], ['P', 0, 14.19, 23.05, 23.3, 0, 0.35, 0xd0c8ba],
  ],
  floors: [['H', [[0, 0], [18.1, 0], [18.1, -3.25], [0, -3.25]], 5.28, false, 0xb3aa9b]],
  cloths: [['C', 0.3, 3.4, 4.1, 2.1, 1.5, 0x7b756a], ['H', 0.9, 4.35, 4.2, 0.5, 0.75, 0xc9bfad], ['H', 13.9, 17.4, 5.2, 1.3, 1.5, 0xcdc3b1], ['H', 9.7, 13.1, 4.9, 0.25, 0.8, 0xbdb3a2], ['H', 6.2, 17.6, 8.1, 1.5, 0.7, 0x2f6e58], ['H', 6.2, 12, 11.1, 1.5, 0.6, 0x357a62], ['H', 6.2, 17.6, 17.1, 1.5, 0.6, 0x2f6e58]],
  boards: [
    ...six.flatMap((k) => [['P', 11.7], ['N', 2.1], ['H', 2.3]].map(([f, u], n) => [f, u, u + 1.7, 6.1 + 3 * k, 7.9 + 3 * k, 0.05, (k + n) % 3 ? 'blind' : 'ajar'])),
    ['P', 1.8, 9.8, 3.62, 4.73, 0.83, 'bakery', 0.6], ['P', 10.15, 12.2, 3.55, 4.45, 0.2, 'driving', 0.5], ['P', 10.2, 12.15, 0, 3.45, 0.06, 'school', 0.08],
    ['P', 12.4, 14.1, 3.7, 5.1, 0.08, 'salon', 0.3], ['P', 12.4, 14.1, 0, 3.65, 0.06, 'hair', 0.25], ['C', 0.1, 3.45, 4.2, 5.2, 0.08, 'salon', 0.3], ['C', 0.8, 3.3, 0, 3.65, 0.06, 'hair', 0.25], ['C', 0.05, 0.75, 1, 3.7, 0.09, 'panel', 0.15],
    ['N', 0.7, 2.2, 0, 3.65, 0.06, 'hair', 0.25], ['N', 0.05, 0.65, 1, 3.7, 0.09, 'panel', 0.15], ['N', 2.3, 5.35, 4.25, 5.15, 0.06, 'salon', 0.35], ['H', 0.85, 4.4, 4.22, 5.28, 0.06, 'salon', 0.35], ['A', 5, 8.8, 0, 4, 0.07, 'mobiles', 0.4], ['H', 14.1, 17.2, 3.8, 5.1, 0, 'tzimas', 0, 'cloth'],
  ],
  pictures: { blind: pic(1.7, 1.8, 45, blind(1)), ajar: pic(1.7, 1.8, 45, blind(0.55)), bakery: pic(8, 1.1, 75, bread), driving: pic(2.05, 0.9, 110, driving), school: pic(1.95, 3.45, 50, school), salon: pic(3, 1.15, 100, salon), hair: pic(1.7, 3.65, 75, hair), panel: pic(0.7, 2.7, 80, panel), mobiles: pic(3.8, 4, 60, mobiles), tzimas: pic(3.1, 1.35, 90, tzimas) },
  street: [['clear', 'P', 15, 2, 2, 'tree'], ['clear', 'P', 0, 2.4, 2, 'tree'], ['mulberry', 'P', 3.2, 2.2, 0.95], ['bollard', 'N', 0.6, 5.6], ['bollard', 'N', 2.6, 4.4]],
  glows: [['P', 5.8, 1.3, 3, 3, 2.2, 1.6], ['C', 1.8, 1.2, 2.8, 2, 1.8, 0.8], ['A', 6.9, 1.2, 3, 2.4, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_17': { 21973: grey, 21974: old, 23744: pink, 23743: brown, 5987: tower } };
