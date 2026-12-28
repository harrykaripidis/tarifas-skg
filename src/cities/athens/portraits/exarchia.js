// Στουρνάρη and Σπύρου Τρικούπη, at the top of Πλατεία Εξαρχείων, measured on panoramas of 2021 and 2022 (Mapillary 538029917886941, 3172106106387244, 328498849192002, 377631203697704, 560988531936030, 1399181857263168, 423331602923741, 1011120709483532, 306054984921035, 7233765966663485, 139778828524103).
import { BAKERY, BIG, CAFE, DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-15, -1264];
/** A bay with a door to the balcony, in the wall shader. */
const BALCONY = 3;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The same pictures with fewer pixels. They all lie on one sheet, so none may paint over its edge. */
const less = (s, all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.beginPath(), g.rect(0, 0, Math.round(w * s), Math.round(h * s)), g.clip(), g.scale(s, s), draw(g, w, h), g.restore(); }]]));

function ribs(g, w, h, back) {
  ground(g, w, h, back);
  for (let y = 0; y < h; y += 7) (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, y, w, 2), (g.fillStyle = 'rgba(255,255,255,.08)'), g.fillRect(0, y + 3, w, 2);
}
function scrawl(g, w, h, seed, cols, many = w / 24) {
  const r = dice(seed);
  g.lineCap = 'round', g.lineJoin = 'round';
  for (let k = 0; k < many; k++) {
    let x = w * r(), y = h * (0.1 + 0.85 * r());
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 2 * r()), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) g.quadraticCurveTo(x + 22 * (r() - 0.3), y + 34 * (r() - 0.5), (x += 12 * r()), (y += 16 * (r() - 0.5)));
    g.stroke();
  }
}
/** Letters as they are sprayed: swollen, each at its own angle and half over the next. */
function fatly(g, text, x, y, wide, size, fill, line) {
  const n = text.length, step = Math.min(wide / n, size * 0.86);
  g.lineJoin = 'round';
  for (const pass of [0, 1]) [...text].forEach((c, k) => {
    g.save(), g.translate(x + (k - (n - 1) / 2) * step, y + (k % 2 ? -1 : 1) * size * 0.08), g.rotate(((k * 7) % 5 - 2) * 0.09), g.scale(1.12, 1.3 + 0.12 * (k % 3));
    if (!pass) says(g, c, 0, 0, step * 1.3, 'fat', size, line), (g.strokeStyle = line), (g.lineWidth = size * 0.26), g.strokeText(c, 0, 0, step * 1.3);
    else (g.strokeStyle = fill), (g.lineWidth = size * 0.07), says(g, c, 0, 0, step * 1.3, 'fat', size, fill), g.strokeText(c, 0, 0, step * 1.3), (g.fillStyle = 'rgba(255,255,255,.28)'), g.fillRect(-step * 0.3, -size * 0.3, step * 0.16, size * 0.07);
    g.restore();
  });
}
/** Bills for concerts and meetings, in a row. */
function bills(g, x0, x1, y, tall, seed) {
  const r = dice(seed), wide = tall * 0.72;
  for (let x = x0; x < x1 - wide; x += wide * (0.98 + 0.12 * r())) {
    const c = ['#e9e8e4', '#33363c', '#f1efe9', '#47597e', '#e9e8e4', '#7fb58c', '#e3dfe9', '#5c4a86', '#d96f86', '#efece2'][Math.floor(10 * r())], Y = y + 6 * (r() - 0.5);
    (g.fillStyle = c), g.fillRect(x, Y, wide, tall), (g.fillStyle = c[1] < '8' ? 'rgba(255,255,255,.7)' : 'rgba(20,20,26,.65)');
    g.fillRect(x + wide * 0.14, Y + tall * 0.12, wide * 0.7, tall * 0.13); for (let q = 0; q < 5; q++) g.fillRect(x + wide * 0.14, Y + tall * (0.36 + 0.11 * q), wide * (0.4 + 0.32 * r()), 1.6);
  }
}

// ---- the yellow block with Γρηγόρης
const OCHRE = 0xe8cb8c, YOLK = 0xf0ca58, BROWN = 0x6a5b4d, BEIGE = 0xcdbc9c;
const YY = [1, 2, 3, 4, 5, 6].map((k) => 4.4 + 3.15 * (k - 1));
const yellow = {
  name: 'exarchia yellow', at: AT, seed: 3186, levels: 7, gf: 4.4, fh: 3.15, back: 0, first: 1, paint: OCHRE, slab: [0.2, 0xcbbfa9],
  ring: [[-17.3, 21.3, 2], [-17, 19.8, 2], [-27, 18, 0], [-22.3, 5.5, 1], [-8.9, 7.9, 1], [-9.5, 11.1, 1], [-6.4, 11.7, 1], [-8.4, 22.9, 0]],
  frames: { S: { wall: 3 }, V: { wall: 4 }, U: { wall: 5 }, Q: { wall: 6 }, in: { wall: 6, from: [0, -3.16], to: [11.37, -3.16] }, end: { wall: 6, from: [0.03, 0], to: [0.03, -3.16] } },
  storeys: { 3: [[4.2, 'blind', { tint: YOLK }], [6.9, 'blind'], [13.2, 'flats', { deep: 1.25, tint: YOLK }], [13.61, 'blind']], 4: [[3.26, 'blind', { tint: YOLK }]], 5: [[3.16, 'blind']], 6: [[1.4, 'blind'], [5, 'flats', { deep: 1.25, tint: YOLK }], [7.4, 'blind'], [10.9, 'flats', { deep: 1.25, tint: YOLK }], [11.38, 'blind']] },
  plain: [['S', 0, 5.7, -0.8, 4.4, 0, BROWN], ['S', 5.7, null, -0.8, 4.4, 0, 0xcfa85c], ['V', 0, null, -0.8, 4.4, 0, BROWN], ['in', 0, null, -0.4, 4, 0, 0x5f574e], ['end', 0, null, -0.4, 4, 0, 0x8a8074], ['U', 0, null, 3.9, 4.4, 0, 0xc2a273], ['Q', 0, null, 3.9, 4.4, 0, 0xc2a273]],
  panes: [
    ...YY.flatMap((y, k) => [['S', 0.4, 3.9, y, y + 3.15, 0.03, BALCONY, 0, 1, 1 + k], ['S', 4.6, 6.5, y, y + 3.15, 0.03, WINDOW, 0, 1, 1 + k], ['U', 0.7, 2.6, y, y + 3.15, 0.03, WINDOW, 0, 1, 1 + k], ['Q', 5.25, 7.15, y, y + 3.15, 0.03, WINDOW, 0, 1, 1 + k], ['V', 0.4, 2.9, y, y + 3.15, 0.03, WINDOW, 0, 1, 1 + k]]),
    ['S', 0.7, 2.75, 0.1, 2.75, 0.05, BIG, CAFE], ['in', 8.3, 11, 0.6, 2.7, 0.05, BIG, CAFE, 1], ['V', 0.5, 2.9, 0.1, 2.7, 0.05, BIG, CAFE],
  ],
  boxes: [
    ['S', 0.55, 2.9, 2.75, 2.86, 0, 0.12, 0x2f2a26], ['S', 0, 5.7, 3.12, 3.2, 0, 0.06, 0x51463c],
    // air conditioning, and the louvre
    ['S', 2.55, 3.45, 2.85, 4.1, 0.03, 0.5, 0xc9c6bb], ['S', 4.85, 5.65, 2.95, 3.9, 0, 0.06, 0x4c443c],
    // the pillars on the square
    ...[[0, 0.5], [2.3, 2.9], [4.8, 5.25], [7.6, 8.1], [10.75, 11.38]].map(([a, z]) => ['Q', a, z, -0.8, 3.92, -0.55, 0, 0x81776b]),
    // concrete rails on the first floor
    ['S', -1.3, 4.2, 5.27, 5.4, 1.14, 1.32, BEIGE], ['V', 0, 4.55, 5.27, 5.4, 1.14, 1.32, BEIGE], ['S', -1.3, 4.2, 4.4, 4.52, 1.14, 1.32, BEIGE], ['V', 0, 4.55, 4.4, 4.52, 1.14, 1.32, BEIGE],
    // the end of the balcony at the corner
    ...YY.map((y) => ['S', 4.16, 4.2, y, y + 0.95, 0, 1.26, 0x9a8b74]),
    ['Q', 2.95, 4.75, 3.02, 3.6, -0.02, 0.1, 0xb52a2e],
  ],
  floors: [['Q', [[0, 0], [11.38, 0], [11.38, -3.16], [0, -3.16]], 3.92, false, 0xa39a8c]],
  cloths: [['S', 0, 0.5, 3.1, 1.6, 0.9, 0x2a3530], ['V', 0.1, 3.1, 3.1, 1.6, 0.9, 0x2a3530], ['Q', 8, 11, 3.6, 1.1, 0.75, 0x2c4a48]],
  rails: YY.flatMap((y, k) => [['S', -1.25, 4.2, y, 0.95, 1.25, 'bars', k ? 0x6d5745 : BEIGE], ['V', 0, 4.5, y, 0.95, 1.25, 'bars', k ? 0x6d5745 : BEIGE]]),
  sweeps: [
    ...YY.map((y) => ({ path: [['V', 0], ['V'], ['S', 4.2]], col: 0xcbbfa9, profile: [[0, y - 0.2], [1.3, y - 0.2], [1.3, y + 0.02], [0, y + 0.02]] })),
    { path: [['Q', 0], ['Q'], ['U']], col: 0xb9a68a, profile: [[0, 23.2], [1.1, 23.35], [1.12, 23.55], [0, 23.6]] }, { path: [['V', 0], ['V'], ['S', null]], col: 0xb9a68a, profile: [[0, 23.2], [1.4, 23.35], [1.42, 23.55], [0, 23.6]] },
  ],
  hedges: [['Q', 10.6, 11.4, 0.8, 0.9]],
  boards: [['S', 0.65, 2.5, 3.24, 4.05, 0.05, 'greg', 0.7], ['S', 3.15, 5.65, 0, 2.9, 0.05, 'wall'], ['S', 5.85, 8.65, 0, 3.05, 0.05, 'gate'], ['S', 5.75, 9.4, 3.1, 4.0, 0.05, 'zoek'], ['S', 8.95, 10.6, 0, 3, 0.05, 'white'], ['S', 11.1, 13.3, 0, 3, 0.05, 'pink'],
    ['Q', 2.97, 4.73, 3.05, 3.57, 0.12, 'beer', 0.5], ['in', 5.4, 6.8, 3, 3.6, 0.06, 'beer', 0.3], ['in', 2.7, 4.7, 0, 2.7, 0.05, 'white'], ['in', 5.4, 8, 0, 2.7, 0.05, 'pink']],
  pictures: less(0.76, {
    greg: [260, 114, (g, w, h) => { ground(g, w, h, '#6a5b4d'); g.save(), g.transform(1, -0.08, 0, 1, 0, 10), says(g, 'Γρηγόρης', w / 2, h * 0.5, w * 0.94, 'brush', 62, '#1f3a1c'), says(g, 'Γρηγόρης', w / 2 - 2, h * 0.47, w * 0.94, 'brush', 62, '#7dc14b'), g.restore(); }],
    wall: [300, 348, (g, w, h) => { ground(g, w, h, '#6a5b4d'), (g.fillStyle = '#e4e2dd'), g.fillRect(24, 88, 156, 172), (g.fillStyle = '#2c2d31'); for (const y of [100, 112, 124]) g.fillRect(36, y, 130, 5); for (const [x, y] of [[62, 170], [118, 166], [150, 176]]) g.beginPath(), g.ellipse(x, y, 15, 24, 0, 0, 7), g.fill(); (g.fillStyle = '#e6cf3e'), g.fillRect(56, 206, 40, 44); bills(g, 26, 190, 262, 46, 5), scrawl(g, w, h * 0.24, 7, ['#b7b83a']), says(g, 'ORGIS', w * 0.42, h * 0.94, w * 0.6, 'comic', 30, '#a59d93'), scrawl(g, w, h, 3, ['rgba(20,20,20,.5)', 'rgba(230,230,220,.4)'], 8); }],
    gate: [320, 350, (g, w, h) => { ground(g, w, h, '#a39379'), (g.fillStyle = '#41211d'), g.fillRect(16, 20, w - 32, h), (g.fillStyle = '#251412'), g.fillRect(20, 26, w - 40, 62), says(g, 'CUANU', w * 0.36, 58, 110, 'comic', 30, '#cfcac2'); (g.strokeStyle = '#5c332c'), (g.lineWidth = 4); for (const x of [0.07, 0.29, 0.52, 0.74]) for (const y of [96, 210]) g.strokeRect(w * x, y, w * 0.19, 104); (g.fillStyle = '#c9a23c'), g.fillRect(w * 0.42, 150, 26, 34); fatly(g, 'SOU', w * 0.2, h * 0.92, 90, 40, '#4aa3a0', '#22403f'), fatly(g, 'ΕR', w * 0.85, h * 0.92, 70, 42, '#4aa3a0', '#22403f'); }],
    zoek: [400, 98, (g, w, h) => { ground(g, w, h, '#cfa85c'); says(g, 'ZOEK1', w * 0.52, h * 0.5, w * 0.62, 'comic', 62, '#2b2620'), (g.fillStyle = '#26395e'), g.fillRect(12, 18, 60, 42), (g.fillStyle = '#dfe3ea'), g.fillRect(20, 28, 44, 4), g.fillRect(20, 38, 44, 4); }],
    white: [240, 300, (g, w, h) => { ribs(g, w, h, '#a5a49c'), fatly(g, 'APE', w / 2, h * 0.58, w * 0.9, 84, '#d6d5cf', '#34363a'), scrawl(g, w, h, 11, ['rgba(40,90,60,.7)', 'rgba(20,20,24,.7)', 'rgba(170,60,60,.6)']); }],
    pink: [280, 290, (g, w, h) => { ribs(g, w, h, '#3f3a3a'), fatly(g, 'GRDN', w / 2, h * 0.3, w * 0.9, 64, '#4c4347', '#b9b3b4'), fatly(g, 'ΟΡΣ', w / 2, h * 0.68, w * 0.9, 86, '#5a2a38', '#c98a98'); }],
    beer: [230, 68, (g, w, h) => { ground(g, w, h, '#b9262d'), says(g, 'το', w * 0.13, h * 0.36, 30, 'round', 22, '#fff'), says(g, 'μπυράδικο', w * 0.57, h * 0.54, w * 0.76, 'round', 40, '#fff'); }],
  }),
  glows: [['S', 1.7, 1.2, 2.8, 2.6, 2.1, 1.2], ['Q', 9.4, -1, 3, 2.2, 1.7, 1]],
};

// ---- Talking Breads, on the corner opposite
const DUST = 0xa89a8b, CEMENT = 0xa79d90;
/** The mural of the city at night that covers the shop, its shutters and all. */
function city(g, w, h, seed, moon) {
  const r = dice(seed), k = h / 4.4;
  ground(g, w, h, '#a91f28');
  (g.fillStyle = '#8c1822'), g.beginPath(), g.moveTo(0, h * 0.2); for (let x = 0; x <= w; x += k * 0.7) g.quadraticCurveTo(x + k * 0.35, h * (0.08 + 0.1 * r()), x + k * 0.7, h * 0.2); g.lineTo(w, h * 0.36), g.lineTo(0, h * 0.36), g.fill();
  if (moon) (g.fillStyle = '#b9b8b2'), g.beginPath(), g.arc(w * moon, h * 0.15, k * 0.38, 0, 7), g.fill(), (g.fillStyle = 'rgba(120,120,116,.4)'), g.beginPath(), g.arc(w * moon + 5, h * 0.13, k * 0.12, 0, 7), g.fill();
  (g.fillStyle = '#4a1a20'); for (let x = 0; x < w; x += k * 0.34) { const t = k * (0.2 + 0.45 * r()); g.fillRect(x, h * 0.37 - t, k * 0.3, t); }
  (g.fillStyle = '#d8352a'), g.fillRect(0, h * 0.37, w, h * 0.2);
  // blocks seen from their corners: a pale side, a dark one and a roof
  for (let row = 0; row < 5; row++) for (let x = -k * 0.4 + (row % 2) * k * 0.4; x < w; x += k * 0.8) {
    const t = k * (0.75 + 0.5 * r()), y = h * (0.52 + 0.115 * row) + k * 0.2 * r(), q = k * 0.4, c = ['#e8e8e4', '#9fcabb', '#e8e8e4', '#cfd4d2'][Math.floor(4 * r())];
    (g.fillStyle = c), g.beginPath(), g.moveTo(x, y), g.lineTo(x + q, y + q * 0.45), g.lineTo(x + q, y + t + q * 0.45), g.lineTo(x, y + t), g.fill();
    (g.fillStyle = '#25272a'), g.beginPath(), g.moveTo(x + q, y + q * 0.45), g.lineTo(x + 2 * q, y), g.lineTo(x + 2 * q, y + t), g.lineTo(x + q, y + t + q * 0.45), g.fill();
    (g.fillStyle = '#f4f4f1'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + q, y - q * 0.45), g.lineTo(x + 2 * q, y), g.lineTo(x + q, y + q * 0.45), g.fill();
    for (let m = 0; m < 3; m++) (g.fillStyle = '#25272a'), g.fillRect(x + q * 0.2, y + q * 0.45 + m * t * 0.28, q * 0.55, t * 0.13), (g.fillStyle = '#e8e8e4'), g.fillRect(x + q * 1.25, y + q * 0.45 + m * t * 0.28, q * 0.5, t * 0.13);
  }
  (g.fillStyle = '#1e1f21'), g.fillRect(0, h * 0.945, w, h);
}
const NN = [1, 2, 3, 4, 5, 6].map((k) => 4.6 + 3.1 * (k - 1));
const breads = {
  name: 'exarchia breads', at: AT, seed: 17005, levels: 7, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: DUST, slab: [0.24, CEMENT],
  ring: [[1.1, -25.9, 1], [-1.7, -10.6, 1], [-5.1, -11.2, 1], [-5.5, -8.6, 1], [-11.6, -9.7, 0], [-9.3, -23, 2], [-8.6, -22.9, 2], [-7.7, -27.5, 0]],
  frames: { T: { wall: 0 }, U: { wall: 1 }, V: { wall: 2 }, S: { wall: 3 }, in: { wall: 0, from: [0, -3.45], to: [15.55, -3.45] }, end: { wall: 0, from: [15.5, -3.45], to: [15.5, 0] }, hang: { wall: 0, from: [5.3, -0.95], to: [5.3, 0.55] }, back: { wall: 0, from: [5.38, 0.55], to: [5.38, -0.95] } },
  storeys: { 0: [[0.7, 'blind'], [5.3, 'flats', { deep: 1.2 }], [9.1, 'blind'], [15, 'flats', { deep: 1.2 }], [15.55, 'blind']], 1: [[3.45, 'blind']], 2: [[2.63, 'blind']], 3: [[5.5, 'flats', { deep: 1.2 }], [6.2, 'blind']] },
  plain: [['in', 0, null, -0.4, 4.3, 0, 0x6f675e], ['end', 0, null, -0.4, 4.3, 0, 0x7b7268], ['S', 0, null, -0.8, 4.6, 0, 0x8c1822], ['V', 0, null, -0.8, 4.6, 0, 0x8c1822], ['T', 0, null, 4.2, 4.6, 0, CEMENT], ['U', 0, null, 4.2, 4.6, 0, CEMENT]],
  panes: [...NN.flatMap((y, k) => [['T', 5.5, 8.9, y, y + 3.1, 0.03, WINDOW, 0, 2, 1 + k], ['U', 0.9, 2.7, y, y + 3.1, 0.03, WINDOW, 0, 1, 1 + k], ['V', 0.5, 2.2, y, y + 3.1, 0.03, WINDOW, 0, 1, 1 + k]])],
  boxes: [
    // the edge of the arcade comes out as far as the balconies
    ['T', 0, 14.9, 4.34, 4.62, 0.01, 1.25, CEMENT],
    ['T', 0, 0.95, -0.8, 4.22, -0.95, 0, 0xb5aea4], ...[[5, 5.45], [8.2, 8.65], [11.7, 12.7]].map(([a, z]) => ['T', a, z, -0.8, 4.22, -0.6, 0, 0xb0a698]), ['T', 15, 15.55, -0.8, 4.22, -0.6, 0, 0x7d746a],
    ['S', 5.6, 6.2, 4.6, 23.2, 0, 0.1, 0xcfc5b8],
    // the step before the shutters
    ['S', 0, 5.4, -0.8, 0.2, 0, 0.35, 0x2c2d2f], ['in', 0.2, 4, -0.8, 0.2, 0, 0.3, 0x2c2d2f],
    ['hang', 0, 1.5, 3.3, 4.05, -0.06, -0.02, 0x232323],
    ['in', 8.2, 8.6, 0, 3.8, 0, 0.1, 0x57504a], ['in', 11.4, 11.7, 0, 3.8, 0, 0.1, 0x57504a],
  ],
  floors: [['T', [[0, 0], [15.55, 0], [15.55, -3.45], [0, -3.45]], 4.24, false, 0xb9b3a8]],
  sweeps: [{ path: [['T', 0], ['T']], col: 0x9a9083, profile: [[0, 23.1], [1.2, 23.2], [1.2, 23.45], [0, 23.5]] }, { path: [['S', 0], ['S']], col: 0x9a9083, profile: [[0, 23.1], [1.2, 23.2], [1.2, 23.45], [0, 23.5]] }],
  boards: [['S', 0.02, 6.18, 0.15, 4.55, 0.05, 'city', 0.05], ['V', 0.02, 2.6, 0.15, 4.55, 0.05, 'side', 0.05], ['in', 0.1, 4.2, 0.15, 4.2, 0.05, 'side', 0.05], ['S', 2.5, 4.15, 3.1, 4.0, 0.12, 'name', 0.3], ['hang', 0.03, 1.47, 3.33, 4.02, 0.02, 'name', 0.4], ['back', 0.03, 1.47, 3.33, 4.02, 0.02, 'name', 0.4],
    ['in', 5.4, 7.1, 2.15, 3.75, 0.08, 'menu', 0.1], ['in', 5.4, 7.1, 0, 2.1, 0.05, 'dark'], ['in', 7.4, 9.3, 0, 3.8, 0.05, 'door'], ['in', 9.7, 12.3, 0, 2.6, 0.05, 'silver'], ['in', 9.7, 12.3, 2.65, 3.5, 0.1, 'elear', 0.1], ['in', 12.5, 15.2, 0, 3.4, 0.05, 'fire'],
    ['T', 11.75, 12.65, 1, 2.6, 0.03, 'bills'], ['T', 5.02, 5.43, 0.6, 2.5, 0.03, 'bills']],
  pictures: less(0.71, {
    city: [560, 400, (g, w, h) => city(g, w, h, 6, 0.78)], side: [340, 400, (g, w, h) => city(g, w, h, 15, 0)],
    name: [210, 115, (g, w, h) => { ground(g, w, h, '#2a2628'), says(g, 'TALKING', w / 2, h * 0.3, w * 0.86, 'tight', 46, '#e9e6e1'), (g.fillStyle = '#e9e6e1'), g.fillRect(12, h * 0.54, w - 24, h * 0.36), says(g, 'BREADS', w / 2, h * 0.73, w * 0.8, 'tight', 42, '#a91f28'); }],
    menu: [210, 198, (g, w, h) => { ground(g, w, h, '#d9572b'); (g.fillStyle = '#27242a'), g.fillRect(0, h * 0.28, w * 0.62, h * 0.46), (g.strokeStyle = '#e8d9c3'), (g.lineWidth = 2); for (let y = 0; y < 5; y++) g.beginPath(), g.moveTo(w * 0.4, 8 + 11 * y), g.lineTo(w, 8 + 11 * y), g.stroke(); (g.fillStyle = '#e7a83e'); for (const [x, y, q] of [[0.62, 0.56, 26], [0.3, 0.9, 40], [0.85, 0.8, 30]]) g.beginPath(), g.ellipse(w * x, h * y, q, q * 0.6, 0, 0, 7), g.fill(); (g.fillStyle = '#f0e8dc'), g.beginPath(), g.arc(w * 0.28, h * 0.5, 20, 0, 7), g.fill(), (g.fillStyle = '#b5362b'), g.fillRect(w * 0.06, h * 0.62, w * 0.44, 9); }],
    dark: [150, 180, (g, w, h) => { ground(g, w, h, '#2b2c2e'), (g.fillStyle = '#47494b'), g.fillRect(4, 4, w * 0.45, h), (g.fillStyle = '#3a3c3e'), g.fillRect(w * 0.52, 4, w * 0.45, h); }],
    door: [200, 390, (g, w, h) => { ground(g, w, h, '#7a7166'), (g.fillStyle = '#5a5047'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.15), (g.fillStyle = '#201f1f'), g.fillRect(w * 0.12, h * 0.26, w * 0.76, h * 0.7); (g.fillStyle = '#b09c84'); for (let x = 0.16; x < 0.86; x += 0.075) g.fillRect(w * x, h * 0.36, 5, h * 0.56); g.fillRect(w * 0.12, h * 0.35, w * 0.76, 7), g.fillRect(w * 0.47, h * 0.35, 9, h * 0.6), g.fillRect(w * 0.12, h * 0.9, w * 0.76, 7); }],
    silver: [250, 250, (g, w, h) => { ribs(g, w, h, '#56575a'), fatly(g, 'ΟΡΕ', w / 2, h * 0.42, w * 0.9, 96, '#47494d', '#c9cac8'), fatly(g, 'ΜΟΟ', w / 2, h * 0.82, w * 0.9, 58, '#b9bab8', '#2a2b2e'); }],
    elear: [300, 98, (g, w, h) => { ground(g, w, h, '#dfa733'), says(g, 'ΕΛΕΑΡ', w / 2, h * 0.24, w * 0.86, 'slab', 40, '#1c1a16'), says(g, 'ΚΑΛΣΟΝ  ΚΑΛΤΣΕΣ', w / 2, h * 0.56, w * 0.9, 'slab', 25, '#1c1a16'), says(g, 'ΑΝΔΡΙΚΑ  ΕΣΩΡΟΥΧΑ', w / 2, h * 0.82, w * 0.9, 'slab', 25, '#1c1a16'); }],
    fire: [280, 350, (g, w, h) => { ribs(g, w, h, '#393534'), fatly(g, 'ΣΟΦΗ', w / 2, h * 0.7, w * 0.96, 100, '#e08a25', '#7e1f18'), fatly(g, 'ΣΟΦΗ', w / 2 + 3, h * 0.72, w * 0.9, 90, '#e9b13a', '#c04a20'), scrawl(g, w, h * 0.5, 5, ['rgba(150,150,140,.5)', 'rgba(170,120,50,.5)']); }],
    bills: [90, 160, (g, w, h) => { ground(g, w, h, '#8f857a'), bills(g, 2, w + 30, 4, 74, 9), bills(g, -10, w + 30, 82, 72, 31); }],
  }),
  glows: [['T', 2.5, -1.6, 3.5, 1.4, 1.1, 0.8]],
};

// ---- the white block with the striped awnings and Memos House
const WHITE = 0xeeeae0, SHINE = 0xfaf9f4;
const MM = [1, 2, 3, 4, 5, 6].map((k) => 4.8 + 3 * (k - 1));
/** A balcony with a wall round it, along several fronts. */
const round = (path, y, deep, high, col = SHINE) => ({ path, col, profile: [[0, y - 0.22], [deep, y - 0.22], [deep, y + high], [deep - 0.1, y + high], [deep - 0.1, y], [0, y]] });
const memos = {
  name: 'exarchia memos', at: AT, seed: 21138, levels: 7, gf: 4.8, fh: 3, back: 0, first: 9, paint: WHITE,
  ring: [[20.4, -21.7, 2], [19.1, -15, 2], [21.4, -14.6, 0], [19.3, -2.8, 1], [11.2, -4.3, 1], [11.8, -7.5, 1], [7.3, -8.3, 1], [9.3, -19.8, 2], [10, -19.6, 1], [10.7, -23.5, 0]],
  frames: { M: { wall: 3 }, V: { wall: 4 }, U: { wall: 5 }, T: { wall: 6 }, G: { wall: 8 }, in: { wall: 6, from: [0, -2.5], to: [9.17, -2.5] }, on: { wall: 5, from: [2.5, -2.5], to: [4.57, -2.5] }, side: { wall: 5, from: [4.55, -2.5], to: [4.55, 0] }, end: { wall: 6, from: [0.03, 0], to: [0.03, -2.5] } },
  storeys: { 3: [[8.24, 'blind']], 4: [[3.26, 'blind']], 5: [[4.57, 'blind']], 6: [[11.67, 'blind']], 8: [[3.96, 'blind', { tint: 0xa99b8b }]] },
  plain: [['M', 0, null, -0.8, 4.8, 0, 0x8d8f99], ['V', 0, null, -0.8, 4.8, 0, 0x8d8f99], ['in', 0, null, -0.4, 4.5, 0, 0x9c9a8a], ['on', 0, null, -0.4, 4.5, 0, 0x9c9a8a], ['side', 0, null, -0.4, 4.5, 0, 0x8d8f99], ['end', 0, null, -0.4, 4.5, 0, 0xb9b2a4], ['T', 0, null, 4.4, 4.8, 0, WHITE], ['U', 0, null, 4.4, 4.8, 0, WHITE], ['G', 0, null, -0.8, 4.8, 0, 0xc4b69d]],
  panes: [
    ...MM.flatMap((y, k) => [['T', 0.5, 11.2, y, y + 3, 0.03, BALCONY, 0, 4, 1 + k], ['U', 0.7, 3.9, y, y + 3, 0.03, BALCONY, 0, 1, 1 + k], ['M', 0.4, 7.9, y, y + 3, 0.03, BALCONY, 0, 3, 1 + k], ['G', 0.9, 2.9, y, y + 3, 0.03, WINDOW, 0, 1, 1 + k]]),
    ['M', 0.55, 3.55, 0.1, 3.1, 0.05, BIG, BAKERY, 1], ['M', 4.25, 7.55, 0.45, 3.1, 0.05, BIG, CAFE, 1], ['V', 0.4, 2.8, 0.45, 3.1, 0.05, BIG, CAFE],
    ['in', 0.4, 4.4, 0.3, 2.9, 0.05, BIG, CAFE, 1], ['in', 4.8, 8.9, 0.3, 2.9, 0.05, BIG, CAFE, 1], ['on', 0.2, 1.9, 0.1, 2.9, 0.05, BIG, CAFE],
  ],
  boxes: [
    ...[[0, 0.5], [3.55, 4.2], [7.6, 8.2]].map(([a, z]) => ['M', a, z, -0.8, 4.8, 0, 0.16, 0x9a9ca8]), ['V', 2.85, 3.26, -0.8, 4.8, 0, 0.12, 0x9a9ca8],
    ...[[0.05, 0.75], [3.8, 4.5], [7.7, 8.4], [11, 11.67]].map(([a, z]) => ['T', a, z, -0.8, 4.42, -0.6, 0, 0xe9e6dd]), ['U', 4, 4.55, -0.8, 4.42, -0.5, 0, 0xe9e6dd],
    ['M', 4.25, 7.55, -0.4, 0.45, 0, 0.12, 0x46474c], ['M', 4.6, 7.2, 0, 0.32, 0.5, 0.95, 0xb9ad9e],
    // the boxes that the awnings come out of
    ['T', 0.1, 11.6, 4.75, 4.9, 0, 0.16, 0xd8d5cc], ['G', 0, 0.35, -0.8, 4.8, 0, 0.12, 0xd9d1c1], ['G', 3.3, 3.9, -0.8, 4.8, 0, 0.12, 0xd9d1c1],
  ],
  floors: [['T', [[0, 0], [11.67, 0], [11.67, -2.5], [0, -2.5]], 4.45, false, 0xd8d3c8], ['U', [[0, 0], [4.57, 0], [4.57, -2.5], [0, -2.5]], 4.44, false, 0xd8d3c8]],
  sweeps: [...MM.map((y) => round([['T', 0], ['T'], ['U'], ['V'], ['M']], y, 1.4, 0.72)), { path: [['T', 0], ['T'], ['U'], ['V'], ['M']], col: 0x7f8482, profile: [[0, 22.7], [1.3, 22.8], [1.3, 23.3], [0, 23.35]] }],
  rails: MM.flatMap((y) => [['T', 0, 13, y + 0.7, 0.3, 1.36, 'bars', 0xe4e2dc], ['M', -1.3, 8.2, y + 0.7, 0.3, 1.36, 'bars', 0xe4e2dc]]),
  cloths: [['M', 0.45, 4, 3.45, 1.15, 0.45, 0x8f9199], ['M', 4.15, 7.7, 3.45, 0.6, 0.3, 0x8f9199], ['U', 0.6, 4.4, 4.2, 2.6, 1.3, 0x5e5c55], ['T', 3, 7, 10.2, 1.5, 1, 0x7d766c]],
  hedges: [['T', 0.6, 3.6, 1.1, 0.8], ['T', 4.8, 7.4, 1.2, 0.7], ['T', 8.7, 11.4, 1.1, 0.85], ['M', 4.8, 7.1, 0.75, 0.75]],
  boards: [['M', 0.55, 3.55, 3.45, 4.72, 0.05, 'memos', 0.4], ['M', 4.25, 7.55, 3.45, 4.72, 0.05, 'red', 0.1], ['V', 0.4, 2.8, 3.45, 4.72, 0.05, 'red', 0.1], ['M', 0.45, 4, 2.77, 3.01, 1.19, 'stripes'], ['M', 4.15, 7.7, 2.92, 3.16, 0.64, 'stripes'], ['T', 0.15, 3.95, 2.75, 4.75, 0.42, 'stripes'], ['T', 4.02, 7.75, 2.75, 4.75, 0.42, 'stripes'], ['T', 7.82, 11.6, 2.75, 4.75, 0.42, 'stripes'], ['G', 0.55, 3.15, 0, 4, 0.05, 'gate']],
  pictures: less(0.9, {
    memos: [360, 152, (g, w, h) => { ground(g, w, h, '#9b1f2e'), says(g, 'MEMOS     HOUSE', w * 0.5, h * 0.42, w * 0.94, 'tech', 44, '#e4e6e4'), says(g, "'S", w * 0.5, h * 0.36, 26, 'tech', 20, '#e4e6e4'), (g.fillStyle = '#c32230'), g.fillRect(0, h * 0.62, w, h * 0.38), says(g, 'BAKERY · COFFEE · SNACK', w / 2, h * 0.8, w * 0.88, 'plain', 26, '#f3f1ee'); }],
    red: [60, 26, (g, w, h) => ground(g, w, h, '#a92032')],
    stripes: [260, 140, (g, w, h) => { ground(g, w, h, '#d3cfc6'), (g.fillStyle = '#66645f'); for (let x = 0; x < w; x += 20) g.fillRect(x, 0, 10, h); (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(0, h - 15, w, 3); }],
    gate: [234, 360, (g, w, h) => { ground(g, w, h, '#b9ac93'), scrawl(g, w, h * 0.3, 7, ['#2b2a2a']), (g.fillStyle = '#23211f'), g.fillRect(w * 0.06, h * 0.33, w * 0.88, h * 0.64), (g.fillStyle = '#c9bda6'); for (let x = 0.08; x < 0.94; x += 0.055) g.fillRect(w * x, h * 0.33, 3.5, h * 0.62); for (const y of [0.33, 0.42, 0.64, 0.93]) g.fillRect(w * 0.06, h * y, w * 0.88, 6); g.fillRect(w * 0.6, h * 0.33, 8, h * 0.62); }],
  }),
  glows: [['M', 2, 1.3, 3, 3, 2.1, 1.3], ['M', 5.9, 1.3, 3, 3, 2.1, 1.3], ['T', 5.8, -0.8, 4, 2.2, 1.8, 1.1]],
};

// ---- its neighbour on the square, shut and covered with bills
const RUST = 0x8a5a3c, PP = [1, 2, 3, 4, 5, 6].map((k) => 4.7 + 3.1 * (k - 1));
const shut = {
  name: 'exarchia shut', at: AT, seed: 21149, levels: 7, gf: 4.7, fh: 3.1, back: 0, first: 9, paint: 0xddd5c7,
  ring: [[21.8, -16.6, 2], [27.2, -15.6, 2], [28, -19.6, 0], [37.4, -17.9, 2], [34.2, -0.2, 1], [19.3, -2.8, 0]],
  frames: { S: { wall: 4 } },
  storeys: { 4: [[15.12, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, 0x5b4a40]],
  panes: PP.map((y, k) => ['S', 0.5, 14.6, y, y + 3.1, 0.03, BALCONY, 0, 5, 1 + k]),
  boxes: [
    ['S', 0, 0.35, -0.8, 4.4, 0, 0.2, 0x7a2430], ['S', 6.75, 7.1, -0.8, 4.4, 0, 0.2, 0x7a2430], ['S', 0, 7.1, 3.35, 3.6, 0, 0.22, RUST], ['S', 0.35, 6.75, 3.6, 4.5, 0, 0.1, 0x3d2a24], ['S', 0, 7, -0.8, 0.25, 0, 0.16, 0x4b3f3c],
    ['S', 7.1, 7.55, -0.8, 4.4, 0, 0.14, RUST], ['S', 14.2, 15.12, -0.8, 4.4, 0, 0.14, RUST], ['S', 7.4, 14.6, 3.55, 4, 0, 0.35, 0x8b8578],
  ],
  cloths: [['S', 7.5, 14.7, 3.6, 1.4, 0.55, 0xb39a7e]],
  sweeps: PP.flatMap((y) => [round([['S', 0.1], ['S', 7.6]], y, 1.5, 0.55), round([['S', 7.65], ['S', 15]], y - 0.02, 1.35, 0.55)]),
  rails: PP.slice(1).flatMap((y) => [['S', 0.1, 7.6, y + 0.53, 0.5, 1.46, 'bars', 0xe9e6df], ['S', 7.65, 15, y + 0.53, 0.5, 1.31, 'bars', 0xe9e6df]]),
  hedges: [],
  boards: [['S', 0.4, 6.7, 0.25, 3.33, 0.06, 'oneup'], ['S', 7.6, 14.15, 0.05, 3.3, 0.06, 'second'], ['S', 14.3, 15, 0.5, 2.3, 0.16, 'bills']],
  pictures: less(0.76, {
    oneup: [630, 308, (g, w, h) => { ribs(g, w, h, '#5b3b36'), fatly(g, 'ONEUP', w * 0.52, h * 0.24, w * 0.88, 100, '#b5564f', '#dcb9b0'), bills(g, 6, w - 20, h * 0.48, 62, 3), scrawl(g, w, h * 0.2, 9, ['#c0504a', '#8f8f8a'], 10), says(g, 'ΦΕΣΤΙΒΑΛ', w * 0.86, h * 0.42, 100, 'slab', 20, '#dfe8e2'), says(g, 'AGK', w * 0.82, h * 0.93, 60, 'comic', 24, '#d8d4cd'); }],
    second: [655, 325, (g, w, h) => { ribs(g, w, h, '#3d4a48'); const r = dice(12); for (let k = 0; k < 16; k++) (g.fillStyle = ['#3f7f7c', '#7a3038', '#8ba23e', '#2f5550', '#b98f3c'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * (0.2 + 0.7 * r()), 30 + 40 * r(), 16 + 24 * r(), r() * 3, 0, 7), g.fill(); (g.fillStyle = '#cbbf3a'), g.beginPath(), g.arc(w * 0.28, h * 0.27, 17, 0, 7), g.fill(), g.fillRect(w * 0.26, h * 0.28, 26, 36);
      fatly(g, 'ΛΕRΖΑ', w * 0.72, h * 0.36, w * 0.46, 58, '#c33a3f', '#e8dfd8'), bills(g, 4, w * 0.5, h * 0.46, 60, 14), bills(g, 20, w * 0.3, h * 0.7, 60, 22), bills(g, w * 0.55, w * 0.97, h * 0.56, 50, 41); }],
    bills: [80, 190, (g, w, h) => { ground(g, w, h, '#8a5a3c'), bills(g, 4, w + 60, 8, 88, 71), bills(g, 6, w + 60, 100, 82, 5); }],
  }),
};

// ---- the narrow white block next to Talking Breads
const SNOW = 0xdedcd3;
const LL = [1, 2, 3, 4, 5].map((k) => 4.9 + 3.05 * (k - 1));
const narrow = {
  name: 'exarchia narrow', at: AT, seed: 17001, levels: 6, gf: 4.9, fh: 3.05, back: 0, first: 1, paint: SNOW, slab: [0.2, 0xe6e4dc],
  ring: [[-11.6, -9.7, 1], [-23.8, -11.8, 0], [-21.1, -26.9, 2], [-16.4, -26.1, 2], [-16.7, -24.3, 2], [-9.3, -23, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[0.7, 'blind'], [4.2, 'flats', { deep: 1.2 }], [7.9, 'blind'], [11.7, 'flats', { deep: 1.2 }], [12.38, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.9, 0, 0xcbc8bd]],
  panes: [...LL.map((y, k) => ['S', 4.5, 7.6, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k]), ['S', 0.1, 1, 0, 2.7, 0.05, DOOR]],
  boxes: [...LL.flatMap((y) => [['S', 4.2, 7.9, y + 0.75, y + 0.83, 0, 0.09, 0x8d8b84], ['S', 4.2, 7.9, y + 2.6, y + 2.68, 0, 0.09, 0x8d8b84]]), ['S', 0, 12, 3.2, 3.4, 0, 0.7, 0xeceae3], ['S', 0.1, 0.9, 3.55, 4.2, 0.02, 0.45, 0xd0cec5], ['S', 1.15, 1.4, -0.8, 3.2, 0, 0.12, 0xb9b6ab], ['S', 11.6, 12.38, -0.8, 4.9, 0, 0.1, 0xb9b6ab]],
  cloths: [['S', 1.2, 7.2, 3.18, 0.72, 0.12, 0x3f6f96]],
  boards: [['S', 1.2, 7.2, 3.5, 4.75, 0.05, 'louvre'], ['S', 7.5, 11.5, 3.5, 4.75, 0.05, 'louvre'], ['S', 1.45, 2.3, 0, 3, 0.05, 'tag'], ['S', 2.45, 7, 0, 3, 0.05, 'aris'], ['S', 7.2, 11.5, 0, 3, 0.05, 'mike']],
  pictures: less(0.71, {
    louvre: [300, 62, (g, w, h) => { ground(g, w, h, '#4e4d49'), (g.fillStyle = '#aaa79d'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 4.5); (g.fillStyle = '#8d8a81'); for (let x = 0; x <= w; x += w / 3) g.fillRect(x - 2, 0, 5, h); }],
    tag: [85, 300, (g, w, h) => { ribs(g, w, h, '#a9a89f'), scrawl(g, w, h, 33, ['rgba(26,26,30,.85)'], 22); }],
    aris: [455, 300, (g, w, h) => { ribs(g, w, h, '#a4a49d'), fatly(g, 'APISO', w / 2, h * 0.42, w * 0.94, 150, '#d9d8d2', '#1f2023'), (g.fillStyle = 'rgba(218,184,58,.8)'), g.beginPath(), g.ellipse(w * 0.76, h * 0.68, 50, 14, 0.2, 0, 7), g.fill(), scrawl(g, w, h, 17, ['rgba(26,26,30,.8)', 'rgba(220,186,60,.7)'], 12); }],
    mike: [430, 300, (g, w, h) => { ribs(g, w, h, '#a4a49d'), fatly(g, 'MIKE', w / 2, h * 0.3, w * 0.94, 118, '#cfe0e6', '#1f2023'), fatly(g, 'ΤΑΣΕ', w / 2, h * 0.72, w * 0.94, 118, '#dcdbd6', '#1f2023'), scrawl(g, w, h, 27, ['rgba(80,170,200,.8)', 'rgba(26,26,30,.8)'], 12); }],
  }),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_21': { 17005: breads, 21138: memos, 17001: narrow }, '17_22': { 3186: yellow }, '18_21': { 21149: shut } };
