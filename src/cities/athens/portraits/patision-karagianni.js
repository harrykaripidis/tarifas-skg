// Πατησίων with Λέλας Καραγιάννη. Measured on Mapillary 594677262368242, 148759131103279, 806976440469537, 1507836579665771, 568383698322136, 155558577068764 and 114465528031292 (July 2022),
// 515423993385277 and 930195167654669 (April 2022), 491998049252741, 498313115215768 and 3073632232857921 (February 2022).
// Three of the four corners have an arcade towards Πατησίων; the shop beside it goes on in the line of the inner wall, hence the frames A.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, says } from './draw.js';

const AT = [-43, -3095];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A picture drawn in centimetres of the wall, so that its size in pixels can change alone. */
const cm = (wide, high, ppm, draw) => [Math.round(wide * ppm), Math.round(high * ppm), (g, w, h) => { g.save(), g.scale(w / wide / 100, h / high / 100), draw(g, wide * 100, high * 100), g.restore(); }];
const r = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (g, x, y, w, h, col, dark) => { r(g, x, y, w, h, col); for (let k = y + 4; k < y + h; k += 11) r(g, x, k, w, 3, dark); };
const lattice = (g, x, y, w, h, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w; k += 13) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const goods = (g, x, y, w, h, seed, cols) => { const d = dice(seed); r(g, x, y, w, h, '#17171a'); for (let b = y + 24; b < y + h; b += 29) { r(g, x, b, w, 1.5, '#55524d'); for (let a = x + 3; a < x + w - 10; ) { const s = 4 + 13 * d(), t = 5 + 14 * d(); if (d() > 0.25) r(g, a, b - t, s, t, cols[Math.floor(d() * cols.length)]); a += s + 1 + 4 * d(); } } r(g, x, y, w, h, 'rgba(18,18,22,.38)'); };
/** Graffiti: strokes that look like letters and spell nothing. */
const STROKES = [[0, 1, 0.1, 0, 0.9, 0.1, 0.2, 0.5, 1, 0.9], [0.9, 0.1, 0.1, 0.2, 0.2, 0.9, 0.9, 0.8, 0.6, 0.5], [0, 0.1, 0.5, 1, 0.6, 0.3, 1, 0], [0.5, 0, 0, 0.5, 0.5, 1, 1, 0.5, 0.5, 0], [0, 0, 0.9, 0.05, 0.1, 0.95, 1, 1], [0.1, 1, 0.1, 0.1, 0.9, 0.9, 0.9, 0]];
const scrawl = (g, x, y, w, h, col, seed, thick = 6) => {
  const d = dice(seed * 7919 + 13), n = Math.max(3, Math.round(w / h / 0.75)), s = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const q = STROKES[Math.floor(d() * 6)], up = h * 0.2 * d(), X = (i) => x + s * (k + 0.05 + 0.9 * q[i]), Y = (i) => y + up + h * 0.8 * q[i + 1]; g.beginPath(), g.moveTo(X(0), Y(0));
    for (let i = 2; i < q.length - 2; i += 2) g.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 2)) / 2, (Y(i) + Y(i + 2)) / 2);
    g.lineTo(X(q.length - 2), Y(q.length - 2)), g.stroke();
  }
};
const MIX = ['#c9c4b8', '#b0483a', '#d0a640', '#4d7c94', '#5f8a5a', '#e6e2d8'];
/** A window cell of every storey, where the wall between the balconies has its small windows. */
const cells = (front, spots, gf, fh, n) => spots.flatMap(([a, z]) => Array.from({ length: n }, (_, k) => [front, a, z, gf + fh * k, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1]));

const strip = (g, w, h) => { r(g, 0, 0, w, h, '#17171a'); const d = dice(5); for (let y = 12; y < h - 8; y += 15) r(g, w * 0.3, y, w * (0.25 + 0.2 * d()), 8, '#d9d6cf'); };
const salonFront = (g, w, h) => { r(g, 0, 0, w, h, '#25252a'), r(g, 10, 8, w - 20, h - 40, '#3a3d42'), r(g, 24, 60, 60, 110, '#6d6862'), r(g, 120, 80, 70, 100, '#77716c'), lattice(g, 10, 8, w - 20, h - 40, '#7f7d78'); for (const x of [6, w / 2 - 3, w - 12]) r(g, x, 4, 6, h - 34, '#cfccc4'); r(g, 0, h - 30, w, 30, '#a29a8e'); };
const salonSide = (g, w, h) => { r(g, 0, 0, w, h, '#1f2023'); for (let k = 0; k < 3; k++) r(g, (w * k) / 3 + 6, 8, w / 3 - 12, h - 52, '#2f3134'), r(g, (w * (k + 0.3)) / 3, 60, w * 0.12, 90, '#75706b'); lattice(g, 4, 6, w - 8, h - 50, '#7f7d78'); for (let k = 0; k <= 3; k++) r(g, (w - 7) * (k / 3), 0, 7, h - 44, '#d3d0c8'); r(g, 0, h - 44, w, 44, '#c9c3b7'), scrawl(g, 30, h - 40, w - 70, 34, '#1d1c1e', 12, 5); };
const salonRoller = (g, w, h) => { slats(g, 0, 0, w, h, '#a9a59d', '#827e77'), scrawl(g, 20, 40, w - 40, h - 80, '#2a2c86', 31, 26), scrawl(g, 20, 40, w - 40, h - 80, '#4d55b8', 31, 11); };
const entrance = (g, w, h) => { r(g, 0, 0, w, h, '#b99c8a'), r(g, 26, 40, 196, h - 40, '#e5e1d8'); for (const x of [32, 182]) { r(g, x, 48, 34, h - 60, '#7d8b8c'); for (let y = 48; y < h - 20; y += 34) r(g, x, y, 34, 4, '#e5e1d8'); } for (let j = 0; j < 5; j++) for (let k = 0; k < 2; k++) r(g, 92 + 46 * k, 70 + 34 * j, 13, 13, '#51474a'); r(g, 123, 48, 2, h - 48, '#a5a098'); };
const phones = (g, w, h) => { goods(g, 0, 0, w, h, 77, MIX), r(g, 0, h - 60, w, 60, '#8d9296'), lattice(g, 0, h - 60, w, 60, '#c6c8c8'), r(g, 0, 0, 7, h, '#d8d4cc'), r(g, w - 7, 0, 7, h, '#d8d4cc'), r(g, 0, 0, w, 12, '#8f8d88'); };
const wood = (g, w, h) => { r(g, 0, 0, w, h, '#a4481d'); for (const y of [12, h / 2 + 4]) r(g, 12, y, w - 24, h / 2 - 16, '#1b1b1f'), (g.fillStyle = '#77716e'), g.beginPath(), g.ellipse(w * 0.38, y + h * 0.2, 19, 25, 0, 0, 7), g.fill(), r(g, w * 0.6, y + 14, w * 0.25, 9, '#a5a19c'); };
const grille = (g, w, h) => { r(g, 0, 0, w, h, '#2c2927'); for (let x = 3; x < w; x += 11) r(g, x, 0, 3, h, '#77706a'); r(g, 0, h * 0.45, w, 4, '#77706a'), r(g, 0, 0, w, 4, '#77706a'); };

const TAN = 0xa58d70, BROWN = 0x83705f, YELLOW = 0xcdb88c, MAUVE = 0x92857d;
const salon = {
  name: 'patision-karagianni salon', at: AT, seed: 10320, levels: 6, gf: 4, fh: 3.1, back: 1, first: 1, sun: true, paint: TAN, slab: [0.22, 0x9b8d7d], worn: 0.45,
  flats: { rail: 'bars', iron: 0x4a4540, cloth: 0xc4beb1, stripes: false },
  ring: [[-15.9, -24.6, 2], [-13.8, -24.1, 2], [-13.4, -25.7, 2], [-12.3, -25.5, 0], [-4.5, -23.3, 1], [-8.6, -6.8, 1], [-19.7, -9.5, 0]],
  frames: { N: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[3.2, 'flats', { tint: BROWN }], [5.6, 'blind', { tint: BROWN }], [9.4, 'flats', { tint: YELLOW }], [12.3, 'blind', { tint: YELLOW }], [15.4, 'flats', { tint: YELLOW }], [17.02, 'blind', { tint: YELLOW }]], 5: [[3.3, 'flats'], [7.4, 'blind'], [11.43, 'flats']] },
  plain: [['N', 0, 5.65, -0.8, 4, 0, 0x5d524b], ['N', 5.65, 8.6, -0.8, 4, 0, 0xb39a88], ['N', 8.6, 14.8, -0.8, 4, 0, 0xc0aa86], ['N', 14.8, null, -0.8, 4, 0, 0xcfc4ae, 0.4], ['S', 0, null, -0.8, 4, 0, MAUVE, 0.5]],
  panes: [...cells('N', [[3.25, 5.55], [9.6, 12.1]], 4, 3.1, 4), ...cells('S', [[4.1, 6.6]], 4, 3.1, 4)],
  boxes: [['N', 0, 17.02, 16.3, 16.55, 0, 0.7, 0x9b8d7d], ['S', 0, 11.43, 16.31, 16.54, 0, 0.7, 0x9b8d7d], ['S', 2.75, 3.55, 2.05, 2.65, 0, 0.32, 0xd2cfc6], ['S', 6, 6.7, 2.7, 3.2, 0, 0.32, 0xd2cfc6], ['N', 5.75, 6.4, 3.25, 3.75, 0, 0.32, 0xcfcbc2], ['N', 14.9, 15.5, 3.3, 3.8, 0, 0.32, 0xd2cfc6], ['N', 8.7, 14.75, 3.55, 3.68, 0, 0.35, 0x5f2229]],
  cloths: [['N', 0, 5.6, 3.8, 0.9, 0.45, 0x2b2e3b], ['S', 6.2, 11.4, 3.85, 1.4, 0.95, 0xb5b1a6]],
  boards: [
    ['N', 0.3, 5.4, 2.66, 3.12, 0.08, 'styles', 0.1], ['N', 0.12, 2.5, 0, 2.6, 0.06, 'salonFront', 0.06], ['N', 2.8, 5.5, 0, 2.6, 0.06, 'salonRoller'], ['N', 5.75, 8.5, 0, 2.95, 0.06, 'entrance'],
    ['N', 8.75, 14.7, 3.12, 3.52, 0.1, 'mobile', 0.35], ['N', 8.8, 11.55, 0, 3.08, 0.06, 'phones', 0.3], ['N', 11.9, 14.65, 0, 3.08, 0.06, 'phones', 0.3], ['N', 15.1, 16.9, 0.7, 2.6, 0.05, 'tags'],
    ['S', 0.3, 1.65, 1.75, 3.4, 0.06, 'wood'], ['S', 4, 5.45, 1.75, 3.4, 0.06, 'wood'], ['S', 0.6, 2.05, -0.1, 0.7, 0.06, 'grille'], ['S', 3.95, 5.4, -0.1, 0.7, 0.06, 'grille'], ['S', 1.75, 2.5, 1.35, 2.85, 0.05, 'poster'],
    ['S', 3.8, 6.2, 0.75, 1.65, 0.05, 'loops'], ['S', 0.5, 2.6, 0.75, 1.33, 0.05, 'loops'], ['S', 6.45, 6.98, 0.3, 2.85, 0.07, 'strip'], ['S', 7, 10.65, 0, 2.9, 0.06, 'salonSide', 0.06], ['S', 10.85, 11.38, 0.3, 2.85, 0.07, 'strip'],
  ],
  pictures: {
    styles: cm(5.1, 0.46, 90, (g, w, h) => (r(g, 0, 0, w, h, '#1c1c20'), says(g, 'Κομμωτικές  Προτάσεις', w / 2, h * 0.52, w * 0.94, 'slab', 38, '#e2dfd8'))),
    salonFront: cm(2.38, 2.6, 65, salonFront), salonRoller: cm(2.7, 2.6, 60, salonRoller), entrance: cm(2.75, 2.95, 65, entrance), phones: cm(2.75, 3.08, 70, phones),
    mobile: cm(5.95, 0.4, 100, (g, w, h) => (r(g, 0, 0, w, h, '#6d2830'), says(g, 'MOBILE • SHOP SALES • SERVICE • ΜΠΑΤΑΡΙΕΣ', w / 2, h * 0.52, w * 0.95, 'plain', 21, '#ece6dc'))),
    tags: cm(1.8, 1.9, 50, (g, w, h) => (r(g, 0, 0, w, h, '#cbc0aa'), r(g, 60, 70, 90, 34, '#7fb0c4'), scrawl(g, 12, 14, 140, 42, '#2b2a2c', 8, 5), scrawl(g, 20, 120, 130, 36, '#35343a', 19, 4))),
    wood: cm(1.4, 1.65, 80, wood), grille: cm(1.45, 0.8, 60, grille), poster: cm(0.75, 1.5, 60, (g, w, h) => (r(g, 0, 0, w, h, '#19191c'), (g.fillStyle = '#4c494b'), g.beginPath(), g.ellipse(w / 2, 50, 17, 26, 0, 0, 7), g.fill(), r(g, 14, 98, 46, 7, '#b9b5ae'))),
    loops: cm(2.4, 0.9, 65, (g, w, h) => (r(g, 0, 0, w, h, '#92857d'), scrawl(g, 14, 12, w - 28, h - 26, '#1f1d22', 45, 24), scrawl(g, 14, 12, w - 28, h - 26, '#a9a5bd', 45, 12))),
    strip: cm(0.53, 2.55, 60, strip), salonSide: cm(3.65, 2.9, 70, salonSide),
  },
  glows: [['N', 11.7, 1.2, 3, 3, 2, 1.2]],
  street: [['clear', 'N', 9.1, 2.6, 2.5, 'tree'], ['mulberry', 'N', 2.4, 1.8, 1], ['mulberry', 'N', 6.7, 1.8, 1.1], ['mulberry', 'N', 12.7, 1.8, 1.2], ['bush', 'N', 3, 2, 0.5], ['bush', 'N', 7.3, 2, 0.5], ...[0.4, 4.6, 9.4, 14.6].map((u) => ['bollard', 'N', u, 2.7])],
};

const plates = (g, w, h) => {
  const d = dice(9), dish = (x, y, s) => { (g.fillStyle = '#ece8df'), g.beginPath(), g.ellipse(x, y, s * 1.1, s, 0, 0, 7), g.fill(), (g.fillStyle = ['#a8632c', '#7d8c3b', '#b8862f', '#8c3b26'][Math.floor(d() * 4)]), g.beginPath(), g.ellipse(x, y, s * 0.72, s * 0.62, 0, 0, 7), g.fill(); };
  r(g, 0, 0, w, h, '#4b1f63'); for (let j = 0; j < 2; j++) for (let k = 0; k < 6; k++) if (j || k < 4) dish(30 + 62 * k, 32 + 54 * j, 21);
  says(g, 'Kashmir', w - 72, 34, 120, 'brush', 38, '#f0e6d4'); r(g, 16, 122, 290, h - 122, '#1d1b20'), r(g, 26, 132, 130, 150, '#3b3a40'), r(g, 166, 132, 130, 150, '#34333a'); for (const x of [14, 158, 302]) r(g, x, 120, 7, h - 120, '#8a8680');
  r(g, 26, 292, 130, 70, '#4b1f63'), says(g, 'Kashmir', 91, 326, 110, 'brush', 28, '#f0e6d4'); for (let k = 0; k < 4; k++) dish(344, 150 + 56 * k, 20);
};
const mini = (g, w, h) => { r(g, 0, 0, w, h, '#2a2623'), r(g, 6, 4, w - 60, 92, '#17150f'), says(g, 'MINI MARKET', w / 2 - 24, 34, w - 90, 'plain', 38, '#e0b63a'), r(g, 40, 62, w - 130, 5, '#b3472f'), r(g, 60, 76, w - 170, 5, '#b9b2a0'), r(g, w - 50, 8, 44, 60, '#c9c6bd'), goods(g, 130, 110, w - 136, h - 118, 23, ['#b32e2a', '#d3543a', '#d9a53a', '#e0dccf', '#6a8f4d']), r(g, 10, 112, 112, h - 112, '#43474a'), r(g, 18, 122, 96, h - 150, '#22262a'), r(g, 118, 108, 8, h - 108, '#b9b5ac'); };
const cloth = (g, w, h) => { r(g, 0, 0, w, h, '#4b2266'), r(g, 40, 6, w - 80, 128, '#d8d1dc'), says(g, 'Kashmir Cloth House', w / 2, 24, w - 96, 'slab', 26, '#b52a35'); for (let k = 0; k < 14; k++) r(g, 52 + 29 * (k % 7), 44 + 44 * Math.floor(k / 7), 20, 36, ['#7a3a55', '#3f5a80', '#a4803d', '#39393f'][k % 4]); r(g, 20, 144, w - 40, h - 144, '#1a181d'), lattice(g, 20, 144, w - 40, h - 144, '#6f6a72'); };
const mughal = (g, w, h) => { r(g, 0, 0, w, h, '#6f9a9e'), r(g, 8, 10, w - 16, 84, '#a8433f'), says(g, 'MUGHAL', w / 2, 42, w - 60, 'plain', 38, '#efe0d2'), r(g, 40, 72, w - 80, 6, '#e6cdbf'), slats(g, 20, 118, w - 40, 60, '#5e8f95', '#47757b'), goods(g, 20, 178, w - 40, h - 178, 41, MIX), r(g, 14, 116, 7, h - 116, '#d5d5d0'), r(g, w - 21, 116, 7, h - 116, '#d5d5d0'); };
const callCentre = (g, w, h) => { r(g, 0, 0, w, h, '#93b2b4'), r(g, 20, 30, w - 200, 92, '#a8433f'), says(g, 'CALL CENTER', (w - 160) / 2, 66, w - 240, 'plain', 44, '#efe0d2'), r(g, 70, 98, w - 300, 6, '#e6cdbf'); for (const x of [50, 180]) r(g, x, 160, 112, h - 160, '#d9dcd8'), r(g, x + 9, 170, 94, h - 180, '#2f86b5'), r(g, x + 52, 170, 8, h - 180, '#d9dcd8'); for (let k = 0; k < 6; k++) r(g, 330 + 50 * (k % 2), 170 + 70 * Math.floor(k / 2), 40, 54, ['#e2dfd4', '#4c93bb', '#cfd8d8'][k % 3]); r(g, w - 90, 0, 90, h, '#cfc6b6'); };
const alif = (g, w, h) => { r(g, 0, 0, w, h, '#eeece4'), says(g, 'ALIF MOBILE', w / 2, 24, w * 0.9, 'plain', 32, '#c0302c'), says(g, '& ELECTRONICS', w / 2, 50, w * 0.7, 'plain', 20, '#c0302c'); const d = dice(66); for (let k = 0; k < 18; k++) r(g, 16 + 29 * (k % 9), 68 + 32 * Math.floor(k / 9), 12 + 10 * d(), 22, ['#2b2b30', '#55708c', '#8fae5a', '#b34a44'][k % 4]); };

const PALE = 0xd6d0c2, BLUE = 0x2b4474, PEACH = 0xd5b18a;
const arcade = {
  name: 'patision-karagianni arcade', at: AT, seed: 15439, levels: 1, gf: 4.6, fh: 3, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, PALE], worn: 0.4,
  ring: [[11.5, 11.7, 1], [12.1, 8.7, 1], [16.4, 9.6, 2], [16.3, 10, 1], [29.5, 12.6, 0], [26.4, 28.1, 2], [19.8, 26.8, 2], [18.3, 34.6, 2], [12.9, 34, 0], [1.9, 31.3, 1], [5.7, 10.5, 1]],
  frames: { L: { wall: 0 }, K: { wall: 1 }, J: { wall: 2 }, R: { wall: 3 }, N: { wall: 9 }, E: { wall: 10 }, A: { wall: 9, from: [0, -5.9], to: [18.4, -5.9] }, G: { wall: 9, from: [18.4, -14], to: [18.4, 0] } },
  // a wall without parts is made by the game down to the pavement, and would shut the arcade
  storeys: { 0: [[3, 'blind']], 1: [[4.34, 'blind']], 2: [[0.42, 'blind']], 3: [[13.43, 'blind']], 9: [[21.09, 'blind']], 10: [[5.91, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.6, 0, BLUE], ['K', 0, null, -0.8, 4.6, 0, BLUE], ['J', 0, null, -0.8, 4.6, 0, BLUE], ['R', 0, null, -0.8, 4.6, 0, 0xa8a196, 0.6], ['A', 0, null, -0.8, 4.6, 0, 0x7d8a8c], ['G', 8.1, null, -0.8, 4.6, 0, 0xcfc6b6], ['N', 18.4, null, -0.8, 4.6, 0, 0xd8cdb9]],
  panes: [['N', 19.1, 20.5, 5.4, 7.6, 0.04, BIG, OFFICE]],
  boxes: [
    ...[0.4, 4.05, 7.55, 11, 14.4].map((u) => ['N', u, u + 0.6, -0.8, 4.3, -0.65, -0.05, 0xe2ddd1]), ...[0.4, 4.05, 7.55, 11, 14.4].map((u) => ['N', u - 0.02, u + 0.62, -0.8, 0.5, -0.67, -0.03, 0x8f8a80]),
    ['N', -0.4, 18.38, 4.28, 4.66, -5.88, 0.7, 0xcfc8b8],
    ['N', 18.4, 21.09, 4.62, 15.2, -14, 0, PEACH], ['N', 18.8, 21.05, 9, 18.4, -13.9, -3, 0xe4e3de], ['N', 18.4, 21.09, 4.3, 4.75, 0, 0.3, 0xb98478], ['N', 18.5, 21.09, 8.35, 8.55, 0, 0.9, 0xdccdb4],
    ...[0.9, 1.6, 2.3, 3, 3.7].map((y) => ['N', 18.45, 20.4, y, y + 0.62, 0, 0.06, 0xe0d8c8]),
    ['K', 0, 4.34, 4.3, 4.72, 0, 0.12, 0xd9d2c2], ['L', 0, 3, 4.31, 4.71, 0, 0.12, 0xd9d2c2],
  ],
  floors: [['N', [[0, 0], [18.4, 0], [18.4, -5.9], [0, -5.9]], 4.26, false, 0xc9c3b6]],
  rails: [['N', 18.6, 21, 8.55, 0.9, 0.85, 'bars', 0x55514b]],
  cloths: [['L', 0.2, 2.9, 2.95, 1.3, 0.45, 0xaeb9c4]],
  boards: [
    ['L', 0.05, 2.95, 2.98, 4.28, 0.1, 'alif', 0.4], ['L', 0.15, 2.85, 0, 2.6, 0.06, 'gadgets', 0.25], ['K', 0.25, 2.6, 0, 2.9, 0.06, 'roller'], ['K', 2.9, 4.15, 0.6, 2.7, 0.06, 'notes'],
    ['A', 1.2, 5, 0, 4.1, 0.06, 'plates', 0.25], ['A', 5.02, 8.82, 0, 4.1, 0.06, 'plates', 0.25], ['A', 8.95, 12.15, 0, 4.1, 0.06, 'mini', 0.35], ['A', 12.3, 15.2, 0, 4.1, 0.06, 'cloth', 0.12], ['A', 15.6, 18.3, 0, 4.1, 0.06, 'mughal', 0.2],
    ['G', 8.15, 13.95, 0, 4.2, 0.06, 'callCentre', 0.12], ['G', 7.4, 12.6, 6.1, 10.3, 0.05, 'wallTag'], ['R', 0.6, 4.2, 0, 3.2, 0.06, 'shut'], ['R', 4.8, 8.4, 0, 3.2, 0.06, 'shut'], ['R', 9.2, 12.8, 0, 3.2, 0.06, 'shut'],
  ],
  pictures: {
    roller: cm(2.35, 2.9, 40, (g, w, h) => (slats(g, 0, 0, w, h, '#4a5a78', '#33415c'), scrawl(g, 30, 120, w - 60, 90, '#c9ccd2', 58, 6))), notes: cm(1.25, 2.1, 60, (g, w, h) => { r(g, 0, 0, w, h, '#2b4474'); for (let k = 0; k < 8; k++) r(g, 8 + 58 * (k % 2), 8 + 51 * Math.floor(k / 2), 48, 42, ['#dcdad2', '#cdbf45', '#b9c9d6', '#b4584a'][k % 4]), r(g, 14 + 58 * (k % 2), 18 + 51 * Math.floor(k / 2), 34, 5, '#3b4660'); }),
    alif: cm(2.9, 1.3, 100, alif), gadgets: cm(2.7, 2.6, 60, (g, w, h) => goods(g, 0, 0, w, h, 90, ['#d7d4ca', '#3e6ea6', '#c9b23a', '#a83c34', '#6f7276'])), plates: cm(3.8, 4.1, 75, plates), mini: cm(3.2, 4.1, 65, mini), cloth: cm(2.9, 4.1, 65, cloth), mughal: cm(2.7, 4.1, 60, mughal), callCentre: cm(5.8, 4.2, 55, callCentre),
    wallTag: cm(5.2, 4.2, 38, (g, w, h) => (r(g, 0, 0, w, h, '#d5b18a'), scrawl(g, 30, 40, w - 90, 150, '#4c4a80', 14, 20), scrawl(g, 50, 225, w - 90, 160, '#4c4a80', 27, 22))),
    shut: cm(3.6, 3.2, 40, (g, w, h) => (slats(g, 0, 0, w, h, '#77736c', '#57534d'), scrawl(g, 30, 110, w - 60, 120, '#26252a', 52, 8))),
  },
  glows: [['A', 3, 1.4, 3.2, 4, 2.4, 1.2], ['A', 10.5, 1.4, 3.2, 3, 2.4, 1.3], ['L', 1.5, 1.2, 2.6, 2.4, 1.8, 1.1]],
  street: [['clear', 'K', 2, 2, 3, 'tree'], ...[[11.2, 0.95], [6.4, 0.9], [1.6, 0.9]].map(([u, s]) => ['mulberry', 'R', u, 1.9, s]), ...[2.5, 5.6, 9.2, 12.8, 16.2, 19].map((u) => ['bollard', 'N', u, 1.5])],
};

const energy = (sign) => (g, w, h) => { slats(g, 0, 0, w, h, '#8d8b88', '#6f6d6a'), scrawl(g, 60, h - 150, w - 130, 80, '#3a2a55', 61, 16), scrawl(g, 60, h - 150, w - 130, 80, '#8a6fa8', 61, 6); if (sign) r(g, 0, 0, w, 62, '#c8372d'), says(g, 'WATT+VOLT', w * 0.55, 32, w * 0.7, 'plain', 38, '#f3ece6'); };
const phoneShop = (g, w, h) => { r(g, 0, 0, w, h, '#3a3432'), r(g, 0, 0, w, 96, '#c9a83a'), r(g, 14, 12, 100, 6, '#4a3a22'), r(g, 14, 30, w - 28, 5, '#6a552c'); for (let k = 0; k < 8; k++) r(g, 16 + 38 * k, 46, 26, 38, ['#2c2c33', '#7a3b34', '#e6dfcc'][k % 3]); r(g, 8, 110, w - 16, h - 110, '#22242a'); for (let j = 0; j < 7; j++) r(g, 18, 122 + 26 * j, w * 0.42, 17, '#bdb7ab'); r(g, w * 0.55, 122, w * 0.38, h - 122, '#33363c'), r(g, w * 0.51, 106, 7, h - 106, '#8d8980'); };
const redShop = (g, w, h) => { r(g, 0, 0, w, h, '#2f2726'), r(g, 0, 0, w, 78, '#8f2d2b'), r(g, 40, 26, w - 80, 10, '#d9c5b0'), r(g, 90, 50, w - 180, 6, '#d9c5b0'), goods(g, 10, 90, w - 20, h - 90, 101, ['#8c3a35', '#b9a88c', '#54636c', '#c7bfb0']), r(g, w / 2 - 4, 84, 8, h - 84, '#77716a'); };
const house = (g, w, h) => { r(g, 0, 0, w, h, '#9b8f80'), r(g, 20, 10, w - 40, 40, '#7d7265'); for (let k = 0; k < 6; k++) r(g, 60 + 26 * k, 24, 14, 10, '#cfc6b6'); r(g, 44, 66, w - 88, h - 66, '#4c1e1f'); for (const x of [56, w / 2 + 6]) r(g, x, 78, w / 2 - 62, h - 96, '#6b2624'), r(g, x + 10, 92, w / 2 - 82, 120, '#2b2526'); };

const SAND = 0xb7a898, CREAM = 0xcdc3b0;
const long = {
  name: 'patision-karagianni long', at: AT, seed: 11022, levels: 7, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xb3aa9b], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8f8a82, cloth: 0x2f7566, stripes: false },
  ring: [[-27, 29.8, 2], [-26.6, 28.4, 2], [-30.8, 27.3, 2], [-31.3, 29.2, 2], [-34.2, 28.3, 2], [-33.8, 26.4, 2], [-35.2, 26, 2], [-34.1, 21.4, 2], [-32.5, 21.8, 2], [-30, 10.4, 2], [-33.4, 9.5, 2], [-30.2, -3.2, 1], [-15.2, 0.4, 1], [-16.1, 3.8, 1], [-11.1, 4.7, 1], [-19, 31.8, 0]],
  frames: { S: { wall: 11 }, W: { wall: 12 }, E: { wall: 13 }, N: { wall: 14 }, A: { wall: 14, from: [0, -5.06], to: [27.7, -5.06] }, end: { wall: 14, from: [0, 0], to: [0, -5.06] } },
  storeys: { 11: [[3, 'blind'], [8, 'flats'], [10.4, 'blind'], [15.44, 'flats']], 12: [[3.49, 'blind']], 13: [[5.09, 'blind', { tint: CREAM }]], 14: [[2.8, 'blind'], [13.4, 'flats'], [24, 'flats'], [28.21, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0x9d9487, 0.5], ['W', 0, null, -0.8, 5, 0, 0x8b857c], ['A', 0, null, -0.8, 5, 0, 0x8a8074], ['end', 0, null, -0.8, 5, 0, 0x9d9487]],
  panes: [...cells('N', [[0.2, 2.7], [24.8, 27.4]], 5, 3, 6), ...cells('W', [[0.5, 3]], 5, 3, 6), ...cells('S', [[0.3, 2.8], [8.1, 10.3]], 5, 3, 6), ['A', 4.4, 7.3, 0.1, 3.4, 0.05, BIG, SMALL], ['A', 13.6, 16.6, 0.1, 3.4, 0.05, BIG, OFFICE, 2], ['S', 9.4, 11.2, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[0.05, 7.4, 14.1, 20.8, 27.4].map((u) => ['N', u, u + 0.75, -0.8, 5, -0.75, -0.02, 0xb5ada0]), ['N', 0, 28.2, 4.5, 5, -0.35, 0, 0xa89e90], ['E', 0, 5.09, 4.5, 4.99, -0.3, 0, CREAM],
    ['N', -0.2, 28.9, 23, 23.28, 0, 1.1, 0x9c958a], ['E', 0, 5.09, 23.01, 23.27, 0, 0.8, 0x9c958a], ['W', 0, 3.49, 23, 23.27, 0, 0.5, 0x9c958a], ['S', 0, 15.44, 23.01, 23.28, 0, 0.6, 0x9c958a],
  ],
  floors: [['N', [[0, 0], [28.2, 0], [27.7, -5.06], [0, -5.06]], 4.97, false, 0xa69e92]],
  cloths: [['N', 14, 23.6, 10.8, 1.5, 0.9, 0x2f7566], ['N', 14, 23.6, 13.8, 1.5, 0.9, 0x357c6b]],
  boards: [
    ['A', 0.6, 3.9, 0, 3.5, 0.06, 'redShop', 0.12], ['A', 8, 11.2, 0, 3.6, 0.06, 'phoneShop', 0.15], ['A', 17.4, 20.2, 0, 3.4, 0.06, 'house'], ['A', 22.4, 25.9, 0, 3.7, 0.06, 'energy', 0.05], ['A', 26, 27.6, 0, 3.1, 0.06, 'roller'], ['W', 0.1, 3.4, 0, 3.1, 0.06, 'roller'],
    ['S', 1, 4.3, 0, 3.1, 0.06, 'roller'], ['S', 5, 8.3, 0, 3.1, 0.06, 'roller'], ['S', 11.9, 15.2, 0, 3.1, 0.06, 'roller'], ['N', 27.43, 28.12, 0.5, 2.7, 0.02, 'bills'],
  ],
  pictures: {
    redShop: cm(3.3, 3.5, 45, redShop), phoneShop: cm(3.2, 3.6, 55, phoneShop), house: cm(2.8, 3.4, 50, house), energy: cm(3.5, 3.7, 60, energy(true)), roller: cm(3.3, 3.1, 40, (g, w, h) => (slats(g, 0, 0, w, h, '#7b7873', '#5b5854'), scrawl(g, 50, 110, w - 150, 80, '#22262a', 71, 8), scrawl(g, 80, 215, w - 160, 50, '#4a9a78', 83, 4))),
    bills: cm(0.69, 2.2, 60, (g, w, h) => { r(g, 0, 0, w, h, '#b5ada0'), scrawl(g, 8, 6, 50, 24, '#232326', 3, 3); for (let k = 0; k < 5; k++) r(g, 8 + 6 * (k % 2), 44 + 27 * k, 44, 22, ['#e4e0d6', '#4c4a4b', '#cfc7b4'][k % 3]); scrawl(g, 10, 186, 48, 24, '#232326', 11, 4); }),
  },
  glows: [['A', 9.6, 1.4, 3, 3, 2.4, 0.8]],
  street: [['mulberry', 'N', 5.5, 2, 1.35], ['mulberry', 'N', 12.6, 2, 1.35], ...[15.5, 17.6, 19.7, 21.8, 23.9, 26].map((u) => ['bollard', 'N', u, 2.5])],
};

const pin = (g, x, y, s) => { (g.fillStyle = '#c23a3c'), g.beginPath(), g.arc(x, y, s, Math.PI, 0), g.lineTo(x, y + s * 1.9), g.fill(), (g.fillStyle = '#f1efea'), g.beginPath(), g.arc(x, y, s * 0.45, 0, 7), g.fill(); };
const travel = (g, w, h) => { r(g, 0, 0, w, h, '#efede7'), pin(g, 50, 44, 25), r(g, 74, 28, 64, 4, '#7d8288'), says(g, 'TRAVEL', w * 0.42, h * 0.62, w * 0.36, 'plain', 34, '#3c4048'), says(g, 'BEAT', w * 0.74, h * 0.62, w * 0.24, 'plain', 34, '#c23a3c'), r(g, w * 0.25, h * 0.84, w * 0.6, 4, '#9a9da0'); };
const folk = (g, x, y, w, h) => { r(g, x, y, w, h, '#ecebe6'); for (let k = 0; k * 46 < w - 30; k++) (g.fillStyle = ['#3b2f63', '#c4442f', '#e2963a', '#4a8fae'][k % 4]), g.beginPath(), g.moveTo(x + 46 * k + 6, y + h - 5), g.lineTo(x + 46 * k + 28, y + 6), g.lineTo(x + 46 * k + 44, y + h - 5), g.fill(); };
const travelShut = (g, w, h) => { r(g, 0, 0, w, h, '#8d8b86'), slats(g, 8, 12, w - 16, h - 72, '#b8ab8d', '#94886d'), scrawl(g, 30, 34, w - 70, h - 130, '#41603f', 37, 9), folk(g, 8, h - 58, w - 16, 52); };
const travelPane = (g, w, h) => { r(g, 0, 0, w, h, '#deddd8'), r(g, 12, 10, w - 24, h - 24, '#56636a'), r(g, 24, 24, w * 0.3, h * 0.35, '#7e8d93'), folk(g, 12, h - 100, w - 24, 84); };
const books = (g, w, h) => { goods(g, 0, 0, w, h, 55, ['#d98a2c', '#c9c2ae', '#4a7a52', '#a33b30', '#e0c04a']), r(g, 0, 0, 34, h, '#8a4a22'), r(g, 6, 12, 22, h - 60, '#d9902c'), r(g, w - 32, 0, 32, h, '#d4602a'); for (let k = 0; k < 7; k++) r(g, w - 25, 14 + 27 * k, 18, 16, '#7a2119'); says(g, 'FAX', w * 0.6, 40, 60, 'plain', 28, '#ecd046'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w * 0.56, 66, w * 0.55, 'plain', 22, '#ecd046'); };
const psilika = (g, w, h) => { r(g, 0, 0, w, h, '#a3262a'), r(g, 20, 14, w - 40, 46, '#7d1a1f'), says(g, 'ΨΙΛΙΚΑ', w / 2, 38, w * 0.7, 'plain', 40, '#e8c648'), goods(g, 26, 84, w - 52, h - 84, 47, MIX), r(g, w / 2 - 4, 84, 8, h - 84, '#8a2226'); };
const battery = (g, w, h) => { r(g, 0, 0, w, h, '#e4e0d2'), r(g, 0, 0, w * 0.2, h * 0.6, '#dcc63a'), says(g, 'Κέντρο', w * 0.45, h * 0.3, w * 0.55, 'plain', 34, '#33353a'), says(g, 'Μπαταρίας', w * 0.5, h * 0.72, w * 0.86, 'plain', 34, '#33353a'); };
const tour = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b93427'), f.addColorStop(1, '#e39a35'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'TRAVEL & TOURISM', w * 0.52, h * 0.24, w * 0.8, 'slab', 27, '#f2e7cf'), (g.fillStyle = '#eceae4'), g.beginPath(), g.moveTo(60, 62), g.lineTo(230, 48), g.lineTo(246, 58), g.lineTo(150, 74), g.lineTo(110, 92), g.lineTo(122, 73), g.fill(), r(g, 0, h - 18, w, 18, '#2f4f8c'), r(g, 30, h - 11, w - 60, 4, '#e6e2d6'); };
const net = (g, w, h) => { r(g, 0, 0, w, h, '#4b4845'), lattice(g, 0, 0, w, h, '#c1beb6'), r(g, 0, 0, w, 8, '#9d9a93'); };

const WHITE = 0xf1f0ea, TURQUOISE = 0x3fa9b8;
const white = {
  name: 'patision-karagianni white', at: AT, seed: 15425, levels: 7, gf: 4.7, fh: 3.15, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.22, 0xa8c8bb], worn: 0.2,
  flats: { rail: 'bars', iron: 0x5b625f, cloth: 0xbfc4c0, stripes: false },
  ring: [[23.2, -21.5, 2], [31.3, -19.8, 2], [29.7, -14.9, 2], [34.9, -13.7, 2], [33.9, -10.6, 0], [30.6, 3.8, 1], [14.1, 0.5, 1], [15.1, -4.6, 1], [11.4, -5.5, 1], [16.1, -23.3, 0]],
  frames: { S: { wall: 5 }, C: { wall: 6 }, E: { wall: 7 }, N: { wall: 8 }, A: { wall: 8, from: [0, -3.8], to: [18.34, -3.8] }, end: { wall: 8, from: [0, 0], to: [0, -3.8] } },
  storeys: { 5: [[3.3, 'flats'], [4.6, 'blind'], [9.6, 'flats'], [12.9, 'blind'], [16.3, 'flats'], [16.88, 'blind']], 6: [[5.22, 'blind']], 7: [[3.81, 'blind']], 8: [[3.9, 'blind'], [7.6, 'flats'], [11.6, 'blind'], [15.3, 'flats'], [18.41, 'blind']] },
  plain: [['S', 0, 13, -0.8, 4.7, 0, WHITE], ['S', 13, null, -0.8, 4.7, 0, 0xb5a698], ['C', 0, null, -0.8, 4.7, 0, WHITE], ['A', 0, null, -0.8, 4.7, 0, 0x8d8680], ['end', 0, null, -0.8, 4.7, 0, 0xa19b92]],
  panes: [...cells('N', [[1.1, 3.6], [8.4, 10.9], [15.5, 18]], 4.7, 3.15, 5), ...cells('C', [[1.4, 3.9]], 4.7, 3.15, 5), ...cells('S', [[10, 12.4]], 4.7, 3.15, 5), ['A', 0.1, 1.2, 0, 2.6, 0.05, DOOR], ['A', 8.3, 11.3, 0.1, 3.2, 0.05, BIG, OFFICE, 2], ['A', 12.5, 14.7, 0.1, 2.8, 0.05, SHOP, MARKET], ['A', 15.5, 18, 0.1, 2.5, 0.05, BIG, SMALL]],
  boxes: [
    ...[0.15, 4.05, 7.8, 11.5, 15.2].map((u) => ['N', u, u + 0.6, -0.8, 4.7, -0.6, -0.02, 0xaeb0ac]), ['N', 17.75, 18.4, -0.8, 3.3, -0.65, 0.01, TURQUOISE], ['N', 17.77, 18.38, 3.3, 4.7, -0.63, -0.01, 0xc4c5c0],
    ['N', 0, 18.4, 4.3, 4.7, -0.3, 0, WHITE], ['E', 0, 3.81, 4.3, 4.69, -0.3, 0, WHITE], ['A', 7.75, 8.1, -0.8, 3.7, 0, 0.12, 0xa3262a], ['A', 15.4, 18.1, 2.6, 4, 0, 0.1, 0x8b7770],
    ['S', 8.1, 9, 3.7, 4.3, 0, 0.35, 0xc9c6bd], ['N', 0, 18.41, 20.45, 20.7, 0, 0.35, 0xd5d5cf], ['C', 0, 5.22, 20.45, 20.69, 0, 0.2, 0xd5d5cf],
  ],
  floors: [['N', [[0, 0], [18.41, 0], [18.34, -3.8], [0, -3.8]], 4.67, false, 0xb8bab4]],
  cloths: [['S', 0.4, 8.6, 3.35, 1.5, 0.55, 0xb5a28c], ['S', 9.4, 12.9, 3.3, 1.5, 0.6, 0xd9592a, 0.3], ['N', 11.8, 15.1, 13.8, 1.4, 1, 0x39424e], ['N', 4.1, 7.4, 13.8, 1.4, 0.9, 0xd8d5cb], ['S', 4.8, 9.4, 13.8, 1.4, 1, 0xc9ccc8]],
  boards: [
    ['C', 0.5, 5.15, 3.3, 4.5, 0.08, 'travel', 0.25], ['C', 0.4, 4.3, 0, 3.05, 0.06, 'travelShut', 0.05], ['C', 4.4, 5.05, 0.1, 3.1, 0.06, 'logos'], ['S', 0.9, 5.3, 3.45, 4.5, 0.08, 'travel', 0.25], ['S', 0.5, 3.6, 0, 2.75, 0.06, 'travelPane', 0.2], ['S', 3.8, 6.9, 0, 2.75, 0.06, 'travelPane', 0.2],
    ['S', 5.8, 7.3, 3.36, 4.42, 0.3, 'paper', 0.2], ['S', 7.2, 10.2, 0, 2.8, 0.06, 'books', 0.3], ['S', 10.3, 12.8, 0, 2.7, 0.06, 'net'], ['S', 9.7, 12.8, 3.35, 4.55, 0.35, 'tour', 0.35], ['S', 13.6, 15.4, 0, 2.6, 0.06, 'net'],
    ['A', 1.4, 4.3, 0, 3.7, 0.06, 'psilika', 0.3], ['A', 4.6, 7.4, 0, 3.4, 0.06, 'shutter'], ['A', 12.3, 14.9, 2.95, 4.05, 0.1, 'battery', 0.25],
  ],
  pictures: {
    travel: cm(4.4, 1.1, 80, travel), travelShut: cm(3.9, 3.05, 60, travelShut), logos: cm(0.65, 3, 50, (g, w, h) => { r(g, 0, 0, w, h, '#efede7'); for (let k = 0; k < 13; k++) r(g, 12, 16 + 22 * k, 40, 8, ['#3d5f96', '#b34a42', '#5c6066', '#cf9a3c'][k % 4]); }), travelPane: cm(3.1, 2.75, 55, travelPane),
    paper: cm(1.5, 1.1, 90, (g, w, h) => { r(g, 0, 0, w, h, '#d99a27'); ['Βιβλία', 'Χαρτικά', 'Σχολικά', 'Δώρα'].forEach((t, k) => says(g, t, w / 2, 17 + 25 * k, w * 0.85, 'slab', 23, '#7a2a1c')); }),
    books: cm(3, 2.8, 65, books), net: cm(2.5, 2.7, 45, net), tour: cm(3.1, 1.2, 90, tour), psilika: cm(2.9, 3.7, 60, psilika), battery: cm(2.6, 1.1, 90, battery), shutter: cm(2.8, 3.4, 35, (g, w, h) => (slats(g, 0, 0, w, h, '#a29d94', '#827d75'), r(g, w - 110, 20, 90, 46, '#e0ddd3'))),
  },
  glows: [['S', 8.7, 1.2, 2.8, 3, 2, 1.2], ['A', 2.8, 1.2, 3, 2.8, 2, 1.1], ['A', 13.6, 1.2, 3, 2.6, 2, 1]],
  street: [['bollard', 'C', 1.6, 3], ['bollard', 'C', 3.4, 3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_14': { 10320: salon, 15439: arcade, 11022: long, 15425: white } };
