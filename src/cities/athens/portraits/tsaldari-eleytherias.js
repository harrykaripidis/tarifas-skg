// Παναγή Τσαλδάρη with Κολοκυνθούς and Πλατεία Ελευθερίας. Measured on Mapillary 1853022678418050, 263992389401341, 227934623263559, 1337028870233609 and 785844623110835 (January and February 2023), and on
// 511930647235939, 5291298907597687, 148436100890317, 131622506086203 (2022), 1161572557580874, 1320011241807103, 101984849092477 (November 2021) for what cars and trees hid later.
// The red block is the seat of a party: its band keeps its colours and carries no name. The map cuts the neoclassical house of the clothes shop in two, so its yellow wall goes on for 2.6 m on the ironmonger's.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1142, -644];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const upright = (col, dark, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let x = 3; x < w; x += step) g.fillRect(x, 0, step / 2, h); };
/** Loops and hooks as sprayed on shutters: no letters. */
const scrawl = (g, x, y, w, h, fill, line, n, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const X = x + (k + 0.5) * b, m = 7 + Math.floor(3 * r()), t = 6.28 * r(); g.beginPath();
    for (let q = 0; q <= m; q++) { const a = t + (6.283 * (q % m)) / m, far = q % m % 2 ? 0.3 + 0.1 * ((q % m) % 3) : 0.62, px = X + Math.cos(a) * b * far, py = y + h / 2 + Math.sin(a) * h * 0.85 * far; q ? g.quadraticCurveTo(X + Math.cos(a - 0.5) * b * 0.55, y + h / 2 + Math.sin(a - 0.5) * h * 0.5, px, py) : g.moveTo(px, py); }
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(2, h * 0.06)), g.stroke();
  }
};
const sprayed = (col, dark, fill, line, n, seed) => (g, w, h) => { slats(col, dark)(g, w, h), scrawl(g, w * 0.1, h * 0.38, w * 0.8, h * 0.4, fill, line, n, seed); };

function emporio(g, w, h) {
  ground(g, w, h, '#17171a'); says(g, 'EMPORIO', w * 0.27, h * 0.52, w * 0.4, 'slab', h * 0.56, '#f1f1ee'), says(g, 'GIORGIO', w * 0.75, h * 0.52, w * 0.38, 'slab', h * 0.56, '#f1f1ee');
  (g.strokeStyle = '#f1f1ee'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w * 0.515, h * 0.42, h * 0.17, 0.2, Math.PI - 0.2), g.moveTo(w * 0.515, h * 0.58), g.lineTo(w * 0.515, h * 0.74), g.stroke(), (g.fillStyle = '#f1f1ee'), g.beginPath(), g.arc(w * 0.515, h * 0.32, h * 0.07, 0, 7), g.fill();
}
const info = (g, w, h) => { ground(g, w, h, '#141416'), says(g, 'EMPORIO', w / 2, h * 0.12, w * 0.8, 'plain', h * 0.07, '#ececea'), says(g, 'ΚΑΛΩΣ ΗΡΘΑΤΕ', w / 2, h * 0.3, w * 0.8, 'plain', h * 0.06, '#ececea'), says(g, 'WELCOME', w / 2, h * 0.4, w * 0.7, 'plain', h * 0.06, '#ececea'); ['#48b05a', '#7a56a8', '#3f9a52'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.2 + 0.22 * k), h * 0.55, w * 0.15, w * 0.15))); };

function tools(g, w, h) {
  ground(g, w, h, '#d9d6cf'); const wide = w > 500, r = dice(9);
  for (let k = 0; k < (wide ? 9 : 5); k++) { const x = w * (0.2 + (0.62 * k) / (wide ? 8 : 4)); (g.fillStyle = ['#3b3532', '#5a4a3e'][k % 2]), g.fillRect(x, h * 0.45, h * 0.3, h * 0.14), g.fillRect(x + h * 0.06, h * 0.55, h * 0.1, h * 0.16); }
  for (const x of [0.02, 0.86]) (g.strokeStyle = '#6b625c'), (g.lineWidth = h * 0.12), g.beginPath(), g.moveTo(w * x, h * (0.2 + 0.2 * r())), g.lineTo(w * (x + 0.1), h * 0.7), g.stroke(), (g.fillStyle = '#5b4a8a'), g.fillRect(w * (x + 0.06), h * 0.8, h * 0.4, h * 0.2);
  says(g, 'ΠΛΑΣΤΙΚΑ ΠΕΛΜΑΤΑ', w * 0.36, h * 0.2, w * 0.24, 'plain', h * 0.24, '#37343c'), says(g, 'ergaleiadiko.gr', w * 0.65, h * 0.2, w * 0.24, 'plain', h * 0.28, '#37343c'), says(g, 'ΚΟΛΟΚΥΝΘΟΥΣ 1, ΑΘΗΝΑ', w * 0.42, h * 0.88, w * 0.3, 'plain', h * 0.18, '#37343c');
}
const tarp = (sag) => (g, w, h) => {
  ground(g, w, h, '#a28d74'); g.beginPath(), g.moveTo(0, h * 0.03);
  if (sag) g.lineTo(w * 0.36, h * 0.06), g.quadraticCurveTo(w * 0.52, h * 0.55, w * 0.62, h * 0.6), g.quadraticCurveTo(w * 0.7, h * 0.12, w * 0.76, h * 0.08);
  g.lineTo(w, h * 0.05), g.lineTo(w, h), g.lineTo(0, h), g.closePath(), (g.fillStyle = '#4c4d50'), g.fill(), g.save(), g.clip(); const r = dice(31);
  for (let k = 0; k < w / 14; k++) { const x = w * r(), a = 5 + 18 * r(), f = g.createLinearGradient(x, 0, x + a, 0); f.addColorStop(0, 'rgba(20,20,24,0)'), f.addColorStop(0.5, k % 3 ? 'rgba(20,20,24,.35)' : 'rgba(170,170,172,.28)'), f.addColorStop(1, 'rgba(20,20,24,0)'), (g.fillStyle = f), g.fillRect(x, 0, a, h); }
  g.restore();
};

const ORANGE = 0xb87a45, INK = 0x41424f, BLACK = 0x1d1c1f, YELLOW = 0xe0cf9f, CANOPY = 0x303236;
const iron = {
  name: 'tsaldari-eleytherias iron', at: AT, seed: 31984, levels: 2, gf: 5.2, fh: 4.1, back: 0, first: 9, paint: 0x9a8a76, slab: [0.2, 0x8a8378],
  ring: [[-18.2, -23, 1], [-8, -6.1, 1], [-15.3, -2.1, 0], [-25.3, -18.9, 0]],
  frames: { K: { wall: 0 }, T: { wall: 1 } },
  storeys: { 0: [[19.74, 'blind']], 1: [[2.6, 'blind', { tint: YELLOW }], [8.32, 'blind', { tint: 0xd8cbb0, worn: 0.4 }]] },
  plain: [['K', 0, 11.5, -0.8, 1.4, 0, INK], ['K', 0, 11.5, 1.4, 5.2, 0, ORANGE], ['K', 11.5, null, -0.8, 5.2, 0, BLACK], ['T', 0, 2.6, -0.8, 5.2, 0, YELLOW], ['T', 2.6, null, -0.8, 1.4, 0, INK], ['T', 2.6, null, 1.4, 5.2, 0, ORANGE]],
  panes: [['K', 1.75, 3.5, 0.85, 2.85, 0.05, SHOP, SMALL], ['K', 8, 9.9, 0.85, 2.85, 0.05, SHOP, SMALL], ['K', 12.2, 14.3, 0.3, 3.4, 0.05, SHOP, CLOTHES], ['K', 17.8, 19.5, 0.2, 3.4, 0.05, SHOP, CLOTHES],
    ['T', 0.3, 2.3, 0.1, 2.9, 0.05, SHOP, CLOTHES], ['T', 3.1, 4.6, 0, 2.7, 0.05, DOOR], ['T', 5.6, 7.5, 0.85, 2.85, 0.05, SHOP, SMALL], ['T', 0.7, 1.8, 6, 8.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['K', 0, 19.74, 5.28, 5.7, 0, 2, CANOPY], ['T', 2.6, 10.32, 5.28, 5.7, 0, 2, CANOPY], ['K', -0.3, 19.74, 9.22, 9.4, 0, 0.5, 0x80503f], ['T', 0, 8.6, 9.21, 9.39, 0, 0.48, 0x80503f],
    ['K', 11.5, 19.74, 3.55, 3.95, 0, 0.3, 0xd9d8d3], ['T', 0, 2.6, 3.3, 3.5, 0, 0.5, 0xcfc3a0]],
  cloths: [['K', 0.3, 10.2, 4.1, 1.7, 1, 0xbab3a4], ['T', 2.9, 5.5, 4.1, 1.7, 1, 0x8b7862], ['T', 5.65, 8.2, 4.1, 1.7, 1, 0x7f6c58]],
  boards: [['K', 0.02, 11.48, 4.25, 5.15, 0.1, 'tools'], ['T', 2.7, 8.3, 4.25, 5.15, 0.1, 'toolsT'], ['K', 4.85, 6.7, 0, 2.85, 0.06, 'bars'], ['K', 11.55, 19.7, 4.02, 5.17, 0.12, 'emporio', 0.25],
    ['K', 11.55, 12.1, 0, 3.5, 0.08, 'post'], ['K', 14.4, 14.95, 0, 3.5, 0.08, 'post'], ['K', 15, 16.1, 0, 3.4, 0.06, 'white'], ['K', 16.2, 17.7, 1.4, 3.45, 0.08, 'info', 0.1], ['K', 16.2, 17.7, 0, 1.35, 0.08, 'post'],
    ['K', 0, 19.72, 5.76, 9.2, 0.14, 'tarp'], ['T', 2.6, 4.5, 5.76, 9.2, 0.14, 'tarpT'], ['T', 4.95, 6, 6, 8.3, 0.06, 'brown'], ['T', 6.7, 7.75, 6, 8.3, 0.06, 'brown']],
  pictures: { tools: [690, 54, tools], toolsT: [336, 54, tools], bars: [110, 170, upright('#17181b', '#5a5b60', 14)], emporio: [690, 97, emporio], post: [40, 200, upright('#e4e3df', '#1c1c1f', 10)], white: [80, 220, slats('#d6d6d3', '#a9aaaa')], info: [130, 178, info], tarp: [690, 120, tarp(true)], tarpT: [76, 130, tarp(false)], brown: [70, 150, (g, w, h) => { slats('#80583c', '#5d3e2a', 6)(g, w, h), (g.fillStyle = '#c9bb9c'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, 0, w, 6), (g.fillStyle = '#3a271b'), g.fillRect(w / 2 - 1, 0, 3, h); }] },
  // the railing of the square across the road: it is listed here because a thing may stand no farther than 20 m from its house
  rails: [['T', -3.6, 7.4, 0, 0.95, 16.8, 'bars', 0x3a3836]],
  street: [['clear', 'T', -2.9, 1.9, 1.5, 'tree'], ['mulberry', 'T', 1.5, 1.9, 1], ['basket', 'T', 8, 1.9]],
  glows: [['K', 13.3, 1.2, 3, 2.4, 1.8, 1.1]],
};

// The game's letters have no Chinese ones and would show empty boxes, so the row is only strokes.
const glyphs = (g, x, y, a, step) => { const r = dice(53); (g.strokeStyle = '#5c4a4c'), (g.lineWidth = Math.max(1.5, a * 0.09)), g.beginPath(); for (let k = 0; k < 8; k++) { const X = x + k * step; for (let q = 0; q < 3; q++) { const Y = y + a * (0.12 + 0.36 * q); g.moveTo(X + a * 0.2 * r(), Y), g.lineTo(X + a * (0.75 + 0.2 * r()), Y); } g.moveTo(X + a * 0.5, y), g.lineTo(X + a * 0.5, y + a), g.moveTo(X + a * 0.4, y + a * 0.5), g.lineTo(X, y + a), g.moveTo(X + a * 0.6, y + a * 0.5), g.lineTo(X + a, y + a); } g.stroke(); };
const china = (g, w, h) => { ground(g, w, h, '#c9cccb'), glyphs(g, w * 0.24, h * 0.1, h * 0.4, w * 0.075), says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ & ΠΑΙΔΙΚΑ ΡΟΥΧΑ', w * 0.52, h * 0.74, w * 0.84, 'plain', h * 0.22, '#4a5560'); };
const trade = plate(170, 90, '#d2d4d2', [['ΠΩΛΗΣΗ', 0.22, 'plain', 18, '#5a6468'], ['ΧΟΝΔΡΙΚΗ', 0.5, 'plain', 18, '#5a6468'], ['ΛΙΑΝΙΚΗ', 0.78, 'plain', 18, '#5a6468']]);
const tag = (g, w, h) => { ground(g, w, h, '#a8a49b'); scrawl(g, w * 0.12, h * 0.2, w * 0.7, h * 0.13, '#a8a49b', '#2a2b30', 3, 5), scrawl(g, w * 0.1, h * 0.45, w * 0.75, h * 0.12, '#a8a49b', '#b4504a', 4, 8), scrawl(g, w * 0.15, h * 0.66, w * 0.6, h * 0.13, '#a8a49b', '#3a6f8a', 3, 12); };
const throwup = (g, w, h) => { ground(g, w, h, '#dcd8cf'), scrawl(g, w * 0.06, h * 0.18, w * 0.86, h * 0.64, '#efeeea', '#26262a', 6, 21); };
const tiles = upright('#77746c', '#605d56', 12);

const POLE = 0x4a5f50, DIRTY = 0xdedcd6, TEAL = 0x3b5557;
const shed = {
  name: 'tsaldari-eleytherias shed', at: AT, seed: 31283, levels: 1, gf: 4.1, fh: 3, back: 0, first: 9, paint: DIRTY, slab: [0.2, 0x8a8880],
  ring: [[-0.3, -41.3, 0], [13.2, -17.8, 1], [1, -11, 1], [-12.4, -34.4, 0]],
  frames: { T: { wall: 1 }, K: { wall: 2 } },
  storeys: {},
  plain: [['T', 0, 5.2, -0.8, 4.1, 0, DIRTY, 0.45], ['T', 5.2, null, -0.8, 4.1, 0, BLACK], ['K', 0, 8.5, -0.8, 4.1, 0, 0x8f8d86, 0.4], ['K', 8.5, 14, -0.8, 4.1, 0, BLACK], ['K', 14, null, -0.8, 4.1, 0, DIRTY, 0.45]],
  panes: [['T', 0.25, 1.85, 0.3, 2.65, 0.05, SHOP, CLOTHES], ['T', 2.75, 4.4, 0.1, 2.65, 0.05, SHOP, CLOTHES], ['T', 12.2, 13.8, 0.2, 3.2, 0.05, SHOP, SMALL], ['K', 23, 24.6, 0.3, 2.65, 0.05, SHOP, CLOTHES], ['K', 25.2, 26.7, 0.3, 2.65, 0.05, SHOP, CLOTHES], ['K', 4.6, 6.4, 0.2, 2.8, 0.05, SHOP, SMALL]],
  boxes: [['T', 0.1, 1.95, 2.68, 2.92, 0, 0.3, TEAL], ['T', 2.6, 4.6, 2.68, 2.92, 0, 0.3, TEAL], ['K', 16.6, 26.8, 2.68, 2.92, 0, 0.3, TEAL], ['T', 4.05, 4.75, 3.05, 3.75, 0, 0.35, 0xd4d5d2],
    ['T', 0.9, 2.9, 4.1, 4.4, -0.25, 0.02, 0x9c9a92], ['T', 1.9, 2.9, 4.4, 4.72, -0.25, 0.02, 0x9c9a92], ['T', 2.9, 5.2, 4.1, 5.05, -10.4, 0.02, 0x6d6a63],
    ['T', 5.2, 12.1, 4.1, 5.05, -0.4, 0.04, BLACK], ['T', 12.1, 13.9, 4.1, 4.8, -0.4, 0, 0x55534e], ['T', 5.4, 12, 3.62, 3.82, 0, 0.8, 0xdcdbd6], ['K', 0, 14, 4.1, 5.5, -0.4, 0, 0xcfc8ba], ['K', 0, 14, 4.02, 4.16, 0, 0.35, 0xa9603c]],
  boards: [['T', 0.02, 1.95, 2.95, 3.95, 0.08, 'trade'], ['T', 2, 4, 2.95, 3.95, 0.08, 'chinaT'], ['T', 1.95, 2.55, 0, 2.65, 0.06, 'tag'], ['T', 5.4, 12, 3.88, 5, 0.12, 'emporio', 0.25], ['T', 5.7, 11.9, 0, 3.6, 0.06, 'cyan'], ['T', 7.9, 9, 1.6, 3.4, 0.09, 'info', 0.1],
    ['K', 16.6, 24.4, 2.95, 3.95, 0.08, 'china'], ['K', 24.6, 26.8, 2.95, 3.95, 0.08, 'trade'], ['K', 16.7, 19.4, 0, 2.65, 0.06, 'green'], ['K', 19.7, 22.7, 0, 2.65, 0.06, 'green'], ['K', 24.65, 25.15, 0, 2.65, 0.06, 'tag'],
    ['K', 8.7, 13.9, 3, 3.95, 0.1, 'emporio', 0.25], ['K', 8.8, 13.8, 0, 2.95, 0.06, 'grey'], ['K', 14.3, 16.3, 0, 2.7, 0.06, 'grey'], ['K', 0.6, 4.2, 0, 2.8, 0.06, 'green'], ['K', 0.4, 8.2, 3, 3.7, 0.08, 'bottle'], ['K', 0.5, 8, 4.25, 5.45, 0.03, 'throwup'],
    ['K', 16.4, 26.95, 4.12, 5.05, 0.25, 'tiles', 0, 3.1]],
  pictures: { trade, chinaT: [200, 100, china], china: [560, 72, china], tag: [60, 260, tag], emporio: [690, 97, emporio], info: [130, 178, info], cyan: [434, 252, sprayed('#5f646a', '#4b4f55', '#3fa9b8', '#1d3a44', 5, 41)], green: [220, 200, sprayed('#7f8482', '#666b69', '#3f9a8a', '#1c2422', 4, 77)], grey: [200, 120, slats('#8b8d8e', '#717374')], bottle: plate(300, 28, '#38493d', []), throwup: [400, 64, throwup], tiles: [420, 40, tiles] },
  rails: [['T', 4.4, 13.9, 0, 0.95, 2.4, 'bars', 0x3a3836]],
  rounds: [['T', 4.9, 2.1, 0.13, -0.4, 8.5, POLE]],
  street: [['mulberry', 'T', 13.2, 2, 1], ['lamp', 'T', 11.4, 2], ['mulberry', 'K', 19.5, 1.6, 0.8]],
  glows: [['T', 1.2, 1.2, 2.6, 2.2, 1.6, 1]],
};

const PINK = 0xb48a7e;
const mural = {
  name: 'tsaldari-eleytherias mural', at: AT, seed: 31282, levels: 2, gf: 4.7, fh: 4.1, back: 0, first: 9, paint: PINK, slab: [0.2, 0x77736c], worn: { M: 0.4 },
  ring: [[-0.3, -41.3, 0], [12.1, -48.2, 2], [25.5, -24.7, 1], [13.2, -17.8, 2]],
  frames: { T: { wall: 2 }, M: { wall: 3 } },
  storeys: { 2: [[14.1, 'blind', { tint: 0xb9b09f, worn: 0.4 }]], 3: [[27.1, 'blind']] },
  plain: [['T', 0, null, -0.8, 4.7, 0, 0x4a4641], ['M', 0, null, -0.8, 4.7, 0, PINK]],
  panes: [['T', 0.6, 4.4, 0.1, 3, 0.05, SHOP, CLOTHES, 2], ['T', 5, 8.8, 0.1, 3, 0.05, SHOP, SMALL, 2], ['T', 9.4, 13.4, 0.1, 3, 0.05, SHOP, CLOTHES, 2], ...[1.2, 4.6, 8, 11.4].map((u) => ['T', u, u + 1.4, 5.6, 7.7, 0.04, WINDOW, 0, 1, 1])],
  boxes: [['T', -0.1, 14.1, 8.6, 8.85, 0, 0.45, 0x5d5953], ['M', 0, 27.1, 8.6, 8.84, 0, 0.12, 0x5d5953], ['T', 3.8, 10.2, 4.75, 4.93, 0, 1, 0x9b9487]],
  rails: [['T', 3.85, 10.15, 4.93, 0.95, 0.95, 'bars', 0x3b3936]],
  cloths: [['T', 0.4, 6.8, 4, 1.7, 0.9, 0x9a8468], ['T', 7, 13.7, 4, 1.7, 0.9, 0x8a765e]],
  boards: [['M', 17.5, 24.5, 6, 8.2, 0.05, 'letters']],
  pictures: { letters: [420, 132, (g, w, h) => { ground(g, w, h, '#b48a7e'), scrawl(g, w * 0.3, h * 0.12, w * 0.66, h * 0.62, '#d8d6d2', '#3a3436', 4, 63), (g.strokeStyle = '#ece8e2'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.14, h * 0.5, w * 0.07, h * 0.34, 0, 0, 7), g.stroke(); }] },
};

const body = (g, w, h) => {
  ground(g, w, h, '#bdbab2'); (g.shadowColor = 'rgba(0,0,0,.5)'), (g.shadowOffsetX = 2), (g.shadowOffsetY = 3);
  says(g, 'ΚΕΝΤΡΟ ΕΛΛΗΝΙΚΟΥ', w / 2, h * 0.17, w * 0.94, 'slab', h * 0.21, '#3d4c9c'), says(g, 'ΡΟΥΧΟΥ', w / 2, h * 0.48, w * 0.5, 'slab', h * 0.21, '#3d4c9c'), says(g, 'BODY MOVE', w / 2, h * 0.82, w * 0.92, 'plain', h * 0.25, '#b03a3c');
};
const neo = {
  name: 'tsaldari-eleytherias neo', at: AT, seed: 31985, levels: 2, gf: 4.9, fh: 4, back: 0, first: 9, paint: YELLOW, slab: [0.2, 0xcfc6ae],
  ring: [[-15.3, -2.1, 1], [-21.7, 1.4, 0], [-30.2, -13, 2], [-23.6, -15.9, 0]],
  frames: { T: { wall: 0 } },
  storeys: { 0: [[7.29, 'blind', { worn: 0.3 }]] },
  plain: [['T', 0, null, -0.8, 4.9, 0, YELLOW, 0.3]],
  panes: [['T', 3, 6.7, 0.1, 2.5, 0.05, SHOP, CLOTHES, 2]],
  boxes: [['T', 0, 7.29, 4.9, 5.05, 0, 0.15, 0xd8cda9], ['T', 2.8, 6.9, 4.96, 5.14, 0, 1, 0xd3c9ac], ['T', 3.3, 3.55, 4.55, 4.96, 0, 0.8, 0xc6bb9c], ['T', 6.15, 6.4, 4.55, 4.96, 0, 0.8, 0xc6bb9c], ['T', 0, 7.29, 8.55, 8.95, 0, 0.35, 0xd8cda9], ['T', 0.2, 1.1, 3.05, 3.6, 0, 0.35, 0xd4d5d2]],
  rails: [['T', 2.85, 6.85, 5.14, 0.95, 0.95, 'ornate', 0x33312f]],
  cloths: [['T', 2.4, 7, 2.95, 1.6, 0.75, 0xc8482f]],
  boards: [['T', 2.9, 6.8, 3, 4.52, 0.1, 'body', 0.1], ['T', 0.9, 2, 0, 2.8, 0.06, 'leaf'], ['T', 1.2, 2.2, 3.1, 4.3, 0.06, 'leaf'], ['T', 4.25, 5.45, 5.15, 7.9, 0.06, 'leaf'], ['T', 0.9, 2, 5.8, 7.9, 0.06, 'leaf']],
  pictures: { body: [430, 168, body], leaf: [70, 170, (g, w, h) => { slats('#35614c', '#24473a', 6)(g, w, h), (g.fillStyle = '#d9cfb0'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h), g.fillRect(0, 0, w, 5), (g.fillStyle = '#1b332a'), g.fillRect(w / 2 - 1, 0, 3, h); }] },
  street: [['clear', 'T', 4.4, 1.9, 1.5, 'tree'], ['mulberry', 'T', 1.2, 1.9, 1]],
  glows: [['T', 4.8, 1.2, 3, 2.6, 1.7, 1.1]],
};

const RED = 0xb8202e, BEIGE = 0xcfc4ae, PALE = 0xd9d0bc;
const band = (g, w, h) => { ground(g, w, h, '#9a9896'), (g.fillStyle = '#8e2430'), g.beginPath(), g.moveTo(w * 0.27, h), g.lineTo(w * 0.36, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill(); };
const red = {
  name: 'tsaldari-eleytherias red', at: AT, seed: 30334, levels: 7, gf: 5.5, fh: 2.95, back: 0, first: 1, sun: true, paint: BEIGE, slab: [0.36, RED], flats: { rail: 'bars', iron: 0x6f7173, cloth: 0xc6bfb0 },
  ring: [[14.6, -0.1, 1], [22.7, -4.5, 0], [28.3, 5.5, 2], [26.6, 6.4, 2], [29.4, 11.5, 2], [31.2, 10.5, 2], [33.7, 15, 0], [22, 21.5, 1], [15.7, 10.4, 2], [16.9, 9.8, 1], [14.2, 5, 1], [16.7, 3.6, 1]],
  frames: { N: { wall: 0 }, R: { wall: 10 }, P: { wall: 9 }, Q: { wall: 8 }, W: { wall: 7 }, A: { wall: 0, from: [0, -4.25], to: [9.21, -4.25] }, end: { wall: 0, from: [0, 0], to: [0, -4.25] } },
  storeys: { 0: [[9.21, 'flats']], 7: [[12.76, 'flats']], 8: [[1.34, 'blind', { tint: RED }]], 9: [[5.5, 'blind', { tint: RED }]], 10: [[2.87, 'flats']], 11: [[4.25, 'blind', { tint: RED }]] },
  plain: [['A', 0, null, -0.8, 5.5, 0, PALE], ['end', 0, null, -0.8, 5.5, 0, BEIGE], ['R', 0, null, -0.8, 5.5, 0, 0x7d1c28], ['P', 0, null, -0.8, 5.5, 0, PALE], ['Q', 0, null, -0.8, 5.5, 0, RED], ['W', 0, null, -0.8, 5.5, 0, PALE]],
  panes: [['A', 0.8, 2.5, 1.4, 2.7, 0.05, BIG, OFFICE], ['A', 3.8, 5.6, 1.4, 2.7, 0.05, BIG, OFFICE], ['A', 6.8, 8.8, 1.4, 2.7, 0.05, BIG, OFFICE], ['A', 0.8, 2.5, 3.5, 4.7, 0.05, BIG, OFFICE], ['A', 3.8, 5.6, 3.5, 4.7, 0.05, BIG, OFFICE], ['A', 6.8, 8.8, 3.5, 4.7, 0.05, BIG, OFFICE],
    ['P', 0.9, 2.7, 1.4, 2.7, 0.05, BIG, OFFICE], ['P', 3.2, 5.1, 1.4, 2.7, 0.05, BIG, OFFICE], ['P', 0.9, 5.1, 3.7, 5, 0.05, BIG, OFFICE, 2],
    ['W', 1.1, 3.4, 1.4, 2.8, 0.05, BIG, OFFICE], ['W', 4.1, 6.3, 0, 2.8, 0.05, DOOR], ['W', 7.1, 9.4, 1.4, 2.8, 0.05, BIG, OFFICE], ['W', 0.9, 3.5, 4.3, 5.4, 0.05, BIG, OFFICE], ['W', 4.1, 6.5, 4.3, 5.4, 0.05, BIG, OFFICE], ['W', 7.1, 9.5, 4.3, 5.4, 0.05, BIG, OFFICE], ['W', 10, 11.9, 4.3, 5.4, 0.05, BIG, OFFICE]],
  boxes: [['N', 0, 0.65, -0.8, 5.15, -0.65, 0, RED], ['N', 2.9, 3.5, -0.8, 5.15, -0.6, -0.02, BEIGE], ['N', 5.9, 6.5, -0.8, 5.15, -0.6, -0.02, BEIGE], ['N', 8.4, 9.2, -0.8, 5.15, -0.9, 0, RED], ['N', 0, 9.2, 5.15, 5.5, -0.5, 0.02, RED],
    ['W', 0, 0.7, -0.8, 5.5, 0, 0.35, RED], ['W', 12.06, 12.76, -0.8, 5.5, 0, 0.35, RED], ['W', 0.7, 12.06, 3.12, 4.18, 0, 0.3, 0x6f6c69], ['W', 10.3, 11.6, 0, 2.6, 0, 0.05, 0x9fa3a5],
    ['P', 0.05, 0.5, -0.8, 5.5, 0, 0.2, BEIGE],
    ['P', 2.5, 4.6, -0.3, 2.65, 1, 2.6, 0x8b9091], ['P', 2.4, 4.7, 2.65, 2.85, 0.9, 2.7, 0x6d7273], ['P', 2.7, 4.4, 1.2, 2.2, 2.6, 2.63, 0x23282b]],
  cloths: [...[0, 1, 2, 3, 4].flatMap((k) => [['W', 0.9, 4.4, 8.35 + 2.95 * k, 1.5, 1.1, 0xc6bfb0], ['W', 4.6, 8.2, 8.35 + 2.95 * k, 1.5, k % 2 ? 0.5 : 1.2, 0xbcb5a6], ['W', 8.4, 11.9, 8.35 + 2.95 * k, 1.5, 0.9, 0xcbc4b5]]), ...[0, 2, 3].map((k) => ['N', 4.8, 8.8, 8.35 + 2.95 * k, 1.5, 1.2, 0xc6bfb0])],
  floors: [['N', [[0, 0], [9.21, 0], [9.21, -4.3], [0, -4.3]], 5.48, false, 0xb7ab95]],
  boards: [['W', 0.72, 12.04, 3.14, 4.16, 0.33, 'band', 0.1]],
  pictures: { band: [560, 50, band] },
  rails: [['N', 0.2, 8.2, 0, 0.95, 2.4, 'bars', 0x3a3836]],
  rounds: [['P', -1, 2.8, 0.14, -0.4, 8.5, POLE], ['W', -0.3, 14.7, 0.13, -0.4, 8.5, POLE], ['W', -7.3, 14.2, 0.13, -0.4, 8.5, POLE], ['W', -8.5, 16.3, 0.13, -0.4, 8.5, POLE]],
  street: [['clear', 'P', -0.1, 5, 1.5, 'tree'], ['clear', 'W', 9.5, 3.4, 1.5, 'tree'], ['clear', 'R', 0, 6, 3, 'tree'], ['mulberry', 'P', 0.3, 2.2, 1.1], ['mulberry', 'N', 6.2, 1.6, 1], ['lamp', 'N', 2, 1.9],
    // the edge of the square across the road, measured from the front W
    ['clear', 'W', -5.7, 14.2, 2.2, 'tree'], ['mulberry', 'W', -2.1, 14.4, 1], ['mulberry', 'W', 1.4, 15.4, 1.1], ['mulberry', 'W', 7, 14.4, 1], ['mulberry', 'W', 13, 14.4, 1],
    ['pine', 'W', -7.4, 18.8, 0.9], ['pine', 'W', -4.6, 18.4, 0.8], ['pine', 'W', 4, 18.5, 0.9], ['bollard', 'W', 0.4, 13.7], ['bollard', 'W', -1.1, 13.7], ['bollard', 'W', -4.5, 13.7]],
  glows: [['W', 5.2, 1.4, 3, 3, 2, 1]],
};

const SOOT = 0x8f8a80, WALL = 0xb7a08a;
const block = {
  name: 'tsaldari-eleytherias block', at: AT, seed: 26586, levels: 7, gf: 5, fh: 3, back: 1, first: 1, sun: true, paint: WALL, slab: [0.24, 0xe2dfd8], flats: { rail: 'glass', iron: 0xb9bcb8, cloth: 0x2f6f57, stripes: false },
  ring: [[-46.2, -2.3, 2], [-40.2, -5.7, 2], [-42.1, -9, 2], [-34.4, -13.5, 2], [-33.2, -11.3, 2], [-30.2, -13, 0], [-21.7, 1.4, 1], [-38.7, 10.6, 0]],
  frames: { T: { wall: 6 }, A: { wall: 6, from: [0, -3.4], to: [19.33, -3.4] }, left: { wall: 6, from: [0, 0], to: [0, -3.4] }, right: { wall: 6, from: [19.33, -3.4], to: [19.33, 0] } },
  storeys: { 6: [[19.33, 'flats']] },
  plain: [['A', 0, null, -0.8, 5, 0, SOOT, 0.5], ['left', 0, null, -0.8, 5, 0, SOOT, 0.5], ['right', 0, null, -0.8, 5, 0, SOOT, 0.5]],
  panes: [['A', 7.8, 10.2, 0, 2.7, 0.05, DOOR]],
  boxes: [['T', 0, 0.6, -0.8, 4.65, -0.6, -0.02, SOOT], ['T', 6.4, 7.1, -0.8, 4.65, -0.7, -0.02, SOOT], ['T', 11.5, 12.2, -0.8, 4.65, -0.7, -0.02, SOOT], ['T', 18.73, 19.33, -0.8, 4.65, -0.6, -0.02, SOOT], ['T', 0, 19.33, 4.65, 5, -0.4, 0, 0xe2dfd8], ['A', 7.8, 10.2, 3, 4.3, 0, 0.06, 0xb5a88c]],
  floors: [['T', [[0, 0], [19.33, 0], [19.33, -3.45], [0, -3.45]], 4.98, false, 0x9b958a]],
  boards: [['A', 1.4, 7.2, 3.1, 4, 0.08, 'sign'], ['A', 1.4, 7.2, 0, 3, 0.06, 'long'], ['A', 12.6, 15.6, 0, 2.9, 0.06, 'short'], ['right', 0.2, 3.2, 0, 2.8, 0.05, 'wild'], ['A', 16, 18.9, 0, 2.6, 0.06, 'wild']],
  pictures: { sign: [360, 56, (g, w, h) => { ground(g, w, h, '#7d2028'), glyphs(g, w * 0.12, h * 0.25, h * 0.5, w * 0.1); }], long: [360, 186, sprayed('#a5a6a2', '#858783', '#5f9a86', '#1e2422', 6, 91)], short: [190, 184, sprayed('#9a9b97', '#7c7e7a', '#c9b23f', '#1e1e22', 3, 17)], wild: [190, 170, (g, w, h) => { ground(g, w, h, '#96918a'), scrawl(g, w * 0.08, h * 0.15, w * 0.84, h * 0.7, '#a9a59e', '#1f1f23', 4, 33); }] },
  rails: [['T', 1, 7, 0, 0.95, 2.3, 'bars', 0x3a3836], ['T', 11, 13.4, 0, 0.95, 2.3, 'bars', 0x3a3836], ['T', 14.6, 18, 0, 0.95, 2.3, 'bars', 0x3a3836]],
  street: [...[2, 6, 10, 14, 17].map((u) => ['clear', 'T', u, 2, 2.5, 'tree']), ['lamp', 'T', 0.3, 2]],
  glows: [['A', 9, 1.2, 3, 2.4, 1.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 31984: iron, 31283: shed, 31282: mural, 31985: neo, 26586: block, 30334: red } };
