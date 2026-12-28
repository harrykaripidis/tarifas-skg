// Εργοτίμου from Σπύρου Μερκούρη to Ιοφώντος: eight of its houses, measured on panoramas of 2021 and 2022 (Mapillary 542525483550372, 3268114090136025, 1670107573388498, 546178080407938, 543802413995802,
// 401721881681297, 1887677951441916, 154974930522601, 1403803586772250, 1380524349125738, 5003434299755740, 578142680279839, 1899386000266007, 119845930726001, 750326456131195, 1050498075856366).
// Those of the street were moved until each sign stood at one place in all of them: 2.4 m to the north before Πρατίνου. The fronts are stretched a little to the length that the map gives them.
import { BIG, CAFE, DOOR, MARKET, OFFICE, WINDOW, film, ground, plate, says } from './draw.js';

/** The same picture on a smaller canvas: for what has no letters. All signs of a piece of the map share one. */
const less = ([w, h, draw], k = 0.62) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Glass behind bars or lattice, with a few pale things in the dark. */
const grille = (seed, bar, step, from = 0, to = 1, back = '#23282a') => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#59646a'), f.addColorStop(0.5, back), f.addColorStop(1, '#1a1c1d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#8d8a7e', '#6e5b48', '#a59a86', '#4d5b60'][k % 4]), g.globalAlpha = 0.25, g.fillRect(w * r(), h * (0.55 + 0.35 * r()), 10 + 22 * r(), 6 + 14 * r());
  g.globalAlpha = 1, (g.fillStyle = bar);
  for (let x = step / 2; x < w; x += step) g.fillRect(x, h * from, 3, h * (to - from));
  for (const y of [from, to]) g.fillRect(0, Math.min(h - 6, h * y), w, 6);
  g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w / 2 - 3, 0, 6, h);
};
/** Slats of a roller shutter. */
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); };
/** Scribbles that nobody can read, on the colour of the wall under them. */
const tags = (seed, back, stains) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let k = 0; k < stains; k++) { const x = w * r(), y = h * r(), q = 14 + 40 * r(), f = g.createRadialGradient(x, y, 0, x, y, q); f.addColorStop(0, k % 3 ? 'rgba(96,78,58,.28)' : 'rgba(232,214,188,.35)'), f.addColorStop(1, 'rgba(120,100,80,0)'), (g.fillStyle = f), g.fillRect(x - q, y - q, 2 * q, 2 * q); }
  g.lineCap = g.lineJoin = 'round';
  ['#23262b', '#1f8f86', '#c0508c', '#3c9a4a', '#23262b', '#2f6fa8', '#b9475f'].forEach((col, k) => {
    g.strokeStyle = col, g.lineWidth = 2 + 2 * r(); let x = (w * (k + 0.15 + 0.3 * r())) / 7, y = h * (0.35 + 0.35 * r()); g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 7; q++) { const a = x + 4 + 9 * r(), c = h * (0.25 + 0.5 * r()); g.quadraticCurveTo(x + 14 * r(), c - 12 * r(), a, c), (x = a), (y = c); }
    g.stroke();
  });
};

const AT = [1128, 396], TAUPE = 0xb9ab93, PALE = '#a3967f', IRON = 0x54575b, WOOD = 0xc98f55;
function abMark(g, w, h) {
  ground(g, w, h, PALE), (g.fillStyle = '#eef2f2'), g.beginPath(), g.roundRect(2, 2, w - 4, h - 4, w * 0.16), g.fill();
  (g.fillStyle = '#1f8fa3'), g.beginPath(), g.roundRect(5, 5, w - 10, h - 10, w * 0.14), g.fill();
  (g.fillStyle = '#eef2f2'), g.beginPath(), g.roundRect(w * 0.14, h * 0.5, w * 0.72, h * 0.42, w * 0.1), g.fill();
  says(g, 'A', w / 2, h * 0.29, w * 0.8, 'slab', h * 0.44, '#eef2f2'), says(g, 'B', w / 2, h * 0.72, w * 0.8, 'slab', h * 0.42, '#1f8fa3');
}
function abName(g, w, h) {
  ground(g, w, h, PALE);
  for (const [d, a, c] of [[3, '#6d1c20', '#1a5f6c'], [0, '#d5232c', '#1f97a6']]) says(g, 'Βασιλόπουλος', w / 2 + d, h * 0.36 + d, w * 0.96, 'round', h * 0.6, a), says(g, '...και του πουλιού το γάλα!', w * 0.52 + d / 2, h * 0.82 + d / 2, w * 0.9, 'round', h * 0.25, c);
}
/** The blind first floor: panels between grey bars. */
const panels = (n) => (g, w, h) => { ground(g, w, h, '#a49a86'), (g.fillStyle = '#5b5e60'), g.fillRect(0, 0, w, 7), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 2, 0, 5, h); };
/** The steel gate for the goods, folded in lozenges. */
function gate(g, w, h) {
  ground(g, w, h, '#3b3a3a');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = (i * w) / 6, y = (j * h) / 6, a = w / 6, c = h / 6; (g.fillStyle = (i + j) % 2 ? '#454443' : '#302f30'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a, y), g.lineTo(x + ((i + j) % 2 ? 0 : a), y + c), g.fill(); }
  (g.fillStyle = '#c9c6be'), g.fillRect(w * 0.28, h * 0.06, w * 0.18, h * 0.13), g.fillRect(w * 0.53, h * 0.06, w * 0.12, h * 0.12);
  (g.fillStyle = '#3b3a3a'); for (let y = 0.075; y < 0.18; y += 0.022) g.fillRect(w * 0.28, h * y, w * 0.38, 2);
  (g.fillStyle = '#1f97a6'), g.fillRect(w * 0.36, h * 0.28, w * 0.27, h * 0.075), says(g, 'ΠΑΡΑΛΑΒΗ', w * 0.495, h * 0.305, w * 0.24, 'plain', 11, '#fff'), says(g, 'εμπορευμάτων', w * 0.495, h * 0.337, w * 0.24, 'plain', 8, '#fff');
}
const flower = (g, w, h) => { ground(g, w, h, PALE); for (const [q, c] of [[1, '#2c3f78'], [0.82, '#f3f3ef']]) { (g.fillStyle = c); for (const [x, y] of [[0.5, 0.25], [0.5, 0.75], [0.25, 0.5], [0.75, 0.5], [0.5, 0.5]]) g.beginPath(), g.arc(w * x, h * y, w * 0.24 * q, 0, 7), g.fill(); } };
const N7 = [0, 1, 2, 3, 4, 5, 6], W6 = [0, 1, 2, 3, 4, 5];
const ab = {
  name: 'odos-ergotimou-ab', at: AT, seed: 28339, levels: 4, gf: 5.35, fh: 3.05, back: 0, first: 9, paint: TAUPE,
  ring: [[9.1, 4.2, 1], [37.5, 7.5, 0], [35.1, 28, 2], [26, 26.9, 2], [25, 35.5, 0], [5.8, 33.3, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 }, bladeN: { wall: 5, from: [0.1, 0.2], to: [0.1, 1.8] }, bladeS: { wall: 5, from: [0.16, 1.8], to: [0.16, 0.2] } },
  storeys: { 0: [[28.59, 'blind']], 5: [[29.29, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.35, 0, 0x9b917d], ['W', 0, 13.4, -0.8, 5.35, 0, 0xb3a68f], ['W', 13.4, null, -0.8, 5.35, 0, 0xcbb489]],
  panes: [
    ...[[8.2, 9.7], [11.1, 12.6]].flatMap(([a, z], k) => [['N', 0.8, 7.8, a, z, 0.04, BIG, OFFICE, 4, k + 2], ['N', 8.6, 21.1, a, z, 0.04, BIG, OFFICE, 7, k + 2], ['N', 21.8, 28.2, a, z, 0.04, BIG, OFFICE, 4, k + 2], ['W', 0.4, 11.6, a, z, 0.04, BIG, OFFICE, 6, k + 2], ['W', 12.2, 25.3, a, z, 0.04, BIG, OFFICE, 7, k + 2]]),
    ['W', 12.2, 25.4, 5.6, 6.9, 0.04, BIG, OFFICE, 7, 1], ['W', 8.2, 11.1, 0, 2.05, 0.05, BIG, MARKET, 2], ['W', 14.6, 19.4, 0, 2.95, 0.05, BIG, MARKET, 3], ['W', 26.2, 28.9, 0, 3, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['N', -0.2, 28.6, 4.72, 5.3, 0, 1.5, 0x8b8a86], ['W', -1.5, 16, 4.72, 5.3, 0, 1.5, 0x8b8a86],
    // the wooden box that hangs under the canopy, round the corner
    ['N', 14.8, 28.6, 2, 4.72, 0, 0.55, WOOD], ['W', -0.55, 13, 2, 4.72, 0, 0.55, WOOD],
    ...[2.68, 3.36, 4.04].flatMap((y) => [['N', 14.8, 28.6, y, y + 0.025, 0.55, 0.57, 0x8a6238], ['W', -0.55, 13, y, y + 0.025, 0.55, 0.57, 0x8a6238]]),
    ...N7.map((k) => ['N', 16.4 + 1.8 * k, 17.6 + 1.8 * k, 2.75, 3.95, 0.55, 0.62, 0x4a4d52]), ...W6.map((k) => ['W', 1.4 + 1.8 * k, 2.6 + 1.8 * k, 2.75, 3.95, 0.55, 0.62, 0x4a4d52]),
    ...[0.7, 1.4, 2.1, 2.8, 3.5, 4.2].map((y) => ['N', 5.7, 14.8, y, y + 0.03, 0, 0.02, 0x5f594e]), ...[0.7, 1.4].flatMap((y) => [['N', 14.8, 28.5, y, y + 0.03, 0, 0.02, 0x5f594e], ['W', 0.1, 8, y, y + 0.03, 0, 0.02, 0x5f594e]]),
    ['N', 0.1, 0.5, -0.6, 4.5, 0, 0.14, IRON], ['N', 5.35, 5.7, -0.6, 4.5, 0, 0.14, IRON], ['N', 0.5, 5.35, 4.2, 4.5, 0, 0.14, IRON], ['N', 8, 8.22, -0.4, 13.6, 0, 0.2, 0x8a857a], ['N', 21.4, 21.55, 5.3, 8, 0, 0.12, 0x8a857a],
    // the way in, the one to the garage, and three bare poles for flags
    ['W', 13.7, 14.6, -0.6, 3.95, 0, 0.35, 0xd9c69c], ['W', 19.4, 20.3, -0.6, 3.95, 0, 0.35, 0xd9c69c], ['W', 14.6, 19.4, 3, 3.95, 0, 0.35, 0xd9c69c], ['W', 14.2, 20.4, 2.75, 2.87, 0.35, 1.9, 0x3f4245], ['W', 21.5, 25.6, -0.4, 2.75, 0, 0.04, 0x2a2928],
    ...[4.6, 7.6, 10.7].map((u) => ['W', u, u + 0.07, 5.3, 9.3, 1.3, 1.37, 0xd6d6d2]),
  ],
  boards: [
    ['N', 0.5, 5.35, -0.1, 4.2, 0.06, 'gate'], ['N', 0.8, 7.8, 5.55, 6.95, 0.04, 'panels'], ['N', 8.6, 14.8, 5.55, 6.95, 0.04, 'panels'], ['N', 14.8, 21.1, 5.55, 6.95, 0.04, 'panels'], ['N', 21.8, 28.2, 5.55, 6.95, 0.04, 'panels'], ['W', 0.4, 5.9, 5.55, 6.7, 0.04, 'panels'], ['W', 5.9, 11.6, 5.55, 6.7, 0.04, 'panels'],
    ...N7.map((k) => ['N', 16.55 + 1.8 * k, 17.45 + 1.8 * k, 2.9, 3.8, 0.64, 'barred']), ...W6.map((k) => ['W', 1.55 + 1.8 * k, 2.45 + 1.8 * k, 2.9, 3.8, 0.64, 'barred']),
    ['W', 1.75, 3.45, 6.74, 8.44, 0.14, 'mark', 0.25], ['W', 3.8, 10.6, 6.76, 8.12, 0.12, 'word', 0.2], ['W', 16.55, 17.45, 3.02, 3.92, 0.38, 'mark', 0.6], ['W', 8.3, 11, 1.15, 1.37, 0.08, 'teal', 0.3], ['W', 21.5, 25.6, 2.8, 3.4, 0.06, 'parking', 0.2],
    ['W', 20.9, 25.1, 12.72, 13.6, 0.08, 'iasys', 0.3], ['W', 25.7, 28.2, 10.7, 13.2, 0.08, 'flower', 0.3], ['bladeN', 0, 1.6, 11.4, 13, 0, 'blade', 0.3], ['bladeS', 0, 1.6, 11.4, 13, 0, 'blade', 0.3],
  ],
  pictures: {
    gate: less([260, 230, gate]), panels: less([300, 66, panels(6)]), mark: [150, 150, abMark], word: [620, 124, abName], teal: plate(200, 20, '#1f97a6', []), flower: less([130, 130, flower]),
    barred: less([80, 80, (g, w, h) => { ground(g, w, h, '#cbbf9f'), (g.fillStyle = '#a5997c'); for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 3, h); (g.fillStyle = '#34373a'); for (let x = 4; x < w; x += 18) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 5); }]),
    parking: plate(240, 36, '#d8c9a2', [['PARKING', 0.54, 'plain', 26, '#6f675a']]), iasys: plate(300, 62, PALE, [['IASYS', 0.54, 'plain', 56, '#b3303a']]),
    blade: [110, 110, (g, w, h) => { ground(g, w, h, '#2c3f78'), (g.fillStyle = '#f1f2f0'), g.fillRect(w * 0.38, h * 0.1, w * 0.24, h * 0.8), g.fillRect(w * 0.1, h * 0.38, w * 0.8, h * 0.24); }],
  },
  glows: [['W', 9.6, 1.5, 3, 2.2, 2.3, 2], ['W', 17, 1.6, 3.6, 2.4, 2.4, 2.1]],
  street: [3, 9, 15, 21, 27].map((u) => ['clear', 'W', u, 3, 3.4, 'tree']),
};

const BROWN = 0x54402f, STONE = 0xb5a796;
const cafe = {
  name: 'odos-ergotimou-cafe', at: AT, seed: 15612, levels: 8, gf: 4.85, fh: 2.95, back: 1, first: 1, paint: 0xf1e4c6, slab: [0.38, 0xe6d9c4], flats: { rail: 'ornate', iron: 0xe9e6de, cloth: 0xe5dbc4, stripes: false },
  ring: [[28.3, -4.3, 1], [10.4, -6.3, 1], [12, -20.2, 0], [21.4, -19.2, 2], [21, -16, 2], [29.5, -15, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[3.7, 'flats'], [6.8, 'blind'], [16.9, 'flats'], [18.01, 'blind']], 1: [[6.4, 'flats'], [8.6, 'blind'], [13.99, 'flats']] },
  plain: [['S', 0, 7.6, -0.8, 4.85, 0, STONE], ['S', 7.6, null, -0.8, 4.85, 0, 0xa39e98], ['W', 0, 6.4, -0.8, 4.85, 0, 0x9d968c], ['W', 6.4, null, -0.8, 4.85, 0, STONE]],
  panes: [['S', 1.8, 5.75, 0.3, 3.4, 0.05, BIG, CAFE, 2], ['W', 7.2, 9.6, 0, 3.05, 0.05, BIG, CAFE, 2], ['W', 10.3, 13, 0, 3.05, 0.05, BIG, CAFE, 2], ['W', 2.2, 4, 0, 2.6, 0.05, DOOR], ...[0, 1, 2, 3, 4, 5].map((k) => ['S', 4.4, 6.2, 5.9 + 2.95 * k, 7.4 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['S', 0, 7.5, 3.45, 4.6, 0, 0.1, BROWN], ['W', 6.5, 13.99, 3.1, 4.6, 0, 0.1, BROWN], ['S', 0.05, 1.7, -0.6, 3.45, 0, 0.12, 0xe6ddd0], ['W', 13.1, 13.95, -0.6, 3.1, 0, 0.12, 0xe6ddd0], ['W', 9.65, 10.25, -0.6, 3.1, 0, 0.1, 0xcfc2af], ['W', 6.5, 7.1, -0.6, 3.1, 0, 0.1, 0xcfc2af],
    ['S', 1.8, 5.75, 0.95, 1.08, 0.06, 0.12, 0xb98d4e], ['S', 3.6, 3.95, 0.3, 3.4, 0.05, 0.1, 0xb9a77f], ...[7.2, 8.35, 9.5, 10.3, 11.6, 12.9].map((u) => ['W', u, u + 0.1, 0, 3.05, 0.05, 0.12, 0xaebfb6]),
    ['S', 9.75, 13.3, 2.98, 3.02, 0, 0.12, 0x5f5a57], ['S', 9.75, 9.95, -0.4, 2.98, 0, 0.08, 0xa09a96], ['S', 11, 11.35, -0.4, 2.98, 0, 0.08, 0xa09a96], ['S', 13.1, 13.35, -0.4, 2.98, 0, 0.08, 0xa09a96],
    ['S', 13.35, 15.2, 3.42, 3.52, 0, 0.55, 0xdad6ce], ['S', 13.7, 14.6, 3.52, 4.1, 0.05, 0.42, 0xd9d6cc], ['S', 17.1, 17.8, 3.55, 4.15, 0.05, 0.42, 0xd9d6cc], ['S', 17.35, 17.45, -0.4, 4.8, 0, 0.1, 0xcfcac0],
  ],
  cloths: [['S', 0.1, 6.5, 4.72, 1.25, 1.15, 0xeee3cc], ['W', 6.6, 13.9, 4.74, 0.7, 0.35, 0xe5dbc4], ['S', 9.7, 14.3, 2.96, 1.25, 0.55, 0xb8b1ad]],
  boards: [
    ['S', 7.75, 9.25, -0.1, 3.75, 0.05, 'louvre'], ['S', 9.75, 13.25, 3.05, 3.85, 0.14, 'gold', 0.12], ['S', 9.95, 11, 0, 2.7, 0.05, 'dark', 0.06], ['S', 11.35, 13.1, 0.45, 2.7, 0.05, 'dark', 0.06], ['S', 13.55, 14.35, 0, 3.35, 0.05, 'lace'], ['S', 15.6, 16.95, 2.55, 3.95, 0.05, 'blind'],
    ['S', 2.4, 5.2, 2.55, 3.05, 0.12, 'glass40', 0.2], ['W', 9.6, 12.9, 3.3, 3.95, 0.13, 'cafe40', 0.7],
  ],
  pictures: {
    dark: less([120, 130, film(1, '#3f444b')]), louvre: less([120, 300, slats('#5b5858', '#3f3d3d')]), blind: less([110, 114, slats('#5d534b', '#453d37')]), cafe40: plate(330, 65, '#54402f', [['CAFE 40', 0.54, 'tech', 52, '#e8743a']]), glass40: plate(280, 50, '#4a5048', [['CAFE 40', 0.54, 'tech', 42, '#e4e6e0']]),
    gold: [420, 96, (g, w, h) => { ground(g, w, h, '#b4b3b8'), says(g, 'ΕΡΓΑΣΤΗΡΙΟ ΧΡΥΣΟΧΟΪΑΣ', w / 2, h * 0.32, w * 0.94, 'didot', 34, '#3d3c42'); g.strokeStyle = '#4a4a58', g.lineWidth = 2.5, g.beginPath(), g.moveTo(w * 0.25, h * 0.75); for (let k = 0; k < 15; k++) g.quadraticCurveTo(w * (0.26 + k * 0.034), h * (k % 5 ? 0.58 : 0.45), w * (0.28 + k * 0.034), h * 0.76); g.stroke(); }],
    lace: less([70, 260, (g, w, h) => { ground(g, w, h, '#1d1e20'), (g.strokeStyle = '#c9c7c0'), (g.lineWidth = 2); for (let y = 12; y < h; y += 23) for (let x = 12; x < w; x += 23) { g.beginPath(), g.arc(x, y, 9, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - 11, y - 11), g.lineTo(x + 11, y + 11), g.moveTo(x + 11, y - 11), g.lineTo(x - 11, y + 11), g.stroke(); } g.strokeRect(1, 1, w - 2, h - 2); }]),
  },
  glows: [['S', 3.6, 1.4, 3, 2.6, 2, 1.2], ['W', 10.2, 1.4, 3.4, 2.6, 2, 1.2]],
  street: [['clear', 'W', 9, 3, 4, 'tree'], ['orange', 'W', 1.2, 2.2, 1.05], ['orange', 'W', 5, 2.2, 1]],
};

const kerannymi = {
  name: 'odos-ergotimou-kerannymi', at: AT, seed: 15610, levels: 6, gf: 5.05, fh: 3, back: 1, first: 1, paint: 0xe9dcc3, slab: [0.4, 0xddd3c4], flats: { rail: 'wall', iron: 0x3f4660, cloth: 0x4f7f62, stripes: false },
  ring: [[38.2, -3.1, 1], [28.3, -4.3, 0], [29.6, -16.2, 2], [39.6, -15.1, 0]], frames: { S: { wall: 0 } },
  storeys: { 0: [[0.7, 'blind'], [9, 'flats'], [9.97, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.05, 0, 0xd9c8b2]],
  panes: [['S', 0.45, 2.35, 3.6, 4.6, 0.03, WINDOW], ['S', 1.35, 2.3, 0, 2.7, 0.05, DOOR], ['S', 3.05, 5.35, 0.25, 2.75, 0.05, BIG, MARKET, 2], ['S', 6.15, 8.75, 0.25, 2.75, 0.05, BIG, MARKET, 2]],
  boxes: [
    ['S', 0.4, 1.35, -0.3, 2.7, 0, 0.08, 0xb79a88], ['S', 0.2, 2.6, 3.2, 3.5, 0, 0.6, 0xd8cfc2], ['S', 2.45, 2.9, -0.6, 4.75, 0, 0.12, 0xd4ccc2], ['S', 5.4, 6.1, -0.6, 3.05, 0, 0.12, 0xd4ccc2], ['S', 8.85, 9.35, -0.6, 4.75, 0, 0.12, 0xd4ccc2],
    ...[3.02, 4.2, 5.25, 6.12, 7.35, 8.68].map((u) => ['S', u, u + 0.11, 0, 2.8, 0.05, 0.12, 0x93a84f]), ['S', 0.4, 2.4, -0.3, 0.08, 0, 0.5, 0xcdc6ba], ['S', 9.5, 9.62, -0.4, 5, 0, 0.1, 0xd9d2c4],
  ],
  cloths: [['S', 2.9, 5.95, 3.1, 1.2, 0.5, 0x9a989c], ['S', 6.02, 9.3, 3.1, 1.2, 0.5, 0x9a989c]],
  boards: [['S', 2.9, 8.95, 3.14, 4.72, 0.14, 'sign', 0.35], ['S', 3.13, 4.2, 0.35, 2.6, 0.08, 'leaflets', 0.2]],
  pictures: {
    sign: [640, 166, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a9c46a'), f.addColorStop(0.5, '#d6e39c'), f.addColorStop(1, '#b4cc74'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      const x = w * 0.505, y = h * 0.5, badge = (q, c) => { (g.fillStyle = c), g.beginPath(), g.roundRect(x - 76 * q, y - 46 * q, 152 * q, 92 * q, 22), g.fill(), g.beginPath(), g.roundRect(x - 52 * q, y - 64 * q, 104 * q, 128 * q, 24), g.fill(); };
      badge(1.04, '#6e2f2b'), badge(0.97, '#f3efe4'), badge(0.92, '#6e2f2b'), badge(0.89, '#ece7da');
      (g.fillStyle = '#4c5a2c'), g.beginPath(), g.ellipse(x + 4, y - 36, 13, 9, 0.3, 0, 7), g.ellipse(x + 20, y - 46, 14, 5, -0.5, 0, 7), g.fill();
      says(g, 'κεράννυμι', x, y - 2, 134, 'soft', 36, '#3a2a26'), says(g, 'Επιλεγμένα Παραδοσιακά Προϊόντα', x, y + 23, 122, 'plain', 9, '#4a3a34'), says(g, 'της Ελληνικής Γης', x, y + 35, 100, 'plain', 9, '#4a3a34');
    }],
    leaflets: less([110, 230, (g, w, h) => { const r = dice(9); ground(g, w, h, '#39423c'); for (let y = 6; y < h - 30; y += 36) for (let x = 5; x < w - 20; x += 27) (g.fillStyle = ['#e9e6da', '#d0662f', '#cfd8c4', '#8fae9b', '#e5d9a8', '#f0eee6'][Math.floor(6 * r())]), g.fillRect(x, y + 5 * r(), 23, 30); }]),
  },
  glows: [['S', 5.8, 1.4, 3.2, 2.3, 2.1, 1.5]],
};

const PINK = 0xf0d6b8, OCHRE = '#d9bd9c';
const shutter = (g, w, h) => { ground(g, w, h, '#8a7a66'); for (const x of [0.05, 0.52]) { (g.fillStyle = '#e4dfd2'), g.fillRect(w * x, h * 0.03, w * 0.43, h * 0.94); (g.fillStyle = '#8f8878'); for (const [a, z] of [[0.08, 0.34], [0.4, 0.64], [0.7, 0.92]]) for (let y = a; y < z; y += 0.032) g.fillRect(w * (x + 0.06), h * y, w * 0.31, 2); } };
const old = {
  name: 'odos-ergotimou-old', at: [1198, 404], seed: 28332, levels: 3, gf: 5.9, fh: 3.6, back: 0, first: 1, paint: PINK, slab: [0.26, 0x9c9084], worn: 0.3, flats: { rail: 'bars', iron: 0xb9b5aa, cloth: false },
  ring: [[-14.42, 1.56, 1], [-4.6, 2.7, 1], [-6.1, 15.9, 0], [-15.9, 14.8, 2]], frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[4.8, 'flats'], [8.3, 'flats'], [9.89, 'blind']], 1: [[5.6, 'blind'], [13.28, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.9, 0, PINK], ['E', 0, null, -0.8, 5.9, 0, PINK]],
  panes: [['N', 6.55, 7.65, 0, 1.95, 0.05, DOOR], ...[7.1, 10.7].map((y, k) => ['E', 2, 3.2, y, y + 1.8, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    // the low part at its side, without windows above
    ['N', 9.89, 14.82, -0.8, 7.45, -6.6, 0, 0xe6c4a4], ['N', 9.8, 14.9, 7.45, 7.62, -6.6, 0.12, 0xb09c86],
    ['N', 0, 9.89, 5.92, 6.02, 0, 0.1, 0xb5977c], ['N', 0, 9.95, 12.95, 13.15, -0.3, 0.3, 0xa2917f], ['E', 0, 13.28, 12.95, 13.15, -0.3, 0.3, 0xa2917f], ['N', 5.7, 8.2, 2.5, 2.64, 0, 0.45, 0xb8a48c],
    ['N', 9.45, 9.57, -0.3, 12.9, 0, 0.11, 0xc3b19b], ['N', 14.3, 14.42, -0.3, 7.4, 0, 0.11, 0xc3b19b], ['N', 0.5, 0.6, -0.3, 5.9, 0, 0.1, 0xb39a82], ...[2, 6.45, 12.1].map((u) => ['N', u, u + 1.3, 3.05, 3.18, 0, 0.12, 0xb8a48c]),
  ],
  boards: [
    ['N', 2.05, 3.2, 3.18, 5.35, 0.06, 'shutter'], ['N', 6.5, 7.7, 3.18, 5.35, 0.06, 'shutter'], ['N', 12.15, 13.35, 3.18, 5.35, 0.06, 'shutter'], ['E', 9.6, 10.8, 3.18, 5.35, 0.06, 'shutter'], ['E', 4.6, 5.8, 3.18, 5.35, 0.06, 'shutter'],
    ['N', 0.65, 5.6, 0.75, 2.35, 0.03, 'tagsA'], ['N', 9.95, 14.25, 0.75, 2.35, 0.03, 'tagsB'], ['E', 6.8, 13, 0.75, 2.35, 0.03, 'tagsC'], ['N', 1.9, 3.1, -0.05, 0.7, 0.05, 'vent'], ['N', 12.1, 13.3, -0.05, 0.72, 0.05, 'vent'], ['E', 9.7, 10.8, -0.05, 0.7, 0.05, 'vent'],
  ],
  pictures: { shutter: less([110, 200, shutter]), tagsA: less([440, 142, tags(3, '#cbab8a', 26)]), tagsB: less([390, 145, tags(17, OCHRE, 24)]), tagsC: less([480, 124, tags(41, '#cbab8a', 26)]), vent: less([90, 56, slats('#a9a08e', '#6b6457')]) },
};

const markellaPlate = (g, w, h) => { ground(g, w, h, '#d9d596'); says(g, 'Markella', w / 2, h * 0.55, w * 0.8, 'lady', h * 0.52, '#5e5a2e'), says(g, 'Hair Style Beauty', w / 2, h * 0.86, w * 0.6, 'plain', h * 0.13, '#5e5a2e', 500); (g.fillStyle = '#c2a63f'), g.beginPath(), g.moveTo(w * 0.42, h * 0.24), [[0.4, 0.06], [0.46, 0.15], [0.5, 0.02], [0.54, 0.15], [0.6, 0.06], [0.58, 0.24]].forEach(([x, y]) => g.lineTo(w * x, h * y)), g.fill(); };
const GOLD = '#a8924e';
const markella = {
  name: 'odos-ergotimou-markella', at: [1198, 404], seed: 28334, levels: 8, gf: 4.9, fh: 2.95, back: 2, first: 1, paint: 0xf0e8cb, slab: [0.42, 0xe4ddd2], flats: { rail: 'glass', iron: 0xbfaacb, cloth: 0xd9a63c, stripes: false },
  ring: [[2.9, 4, 1], [20.2, 5.9, 0], [19, 17.5, 2], [12.8, 16.8, 2], [12.2, 22.3, 0], [1, 21.1, 1]], frames: { N: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[1.2, 'blind'], [17.4, 'flats', { cloth: false }]], 5: [[17.2, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, 0xd6c9b2], ['W', 0, null, -0.8, 4.9, 0, 0xd6c9b2]],
  panes: [['W', 10.2, 12, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['N', 0.9, 3.55, 2.95, 3.35, 0, 0.28, 0xd8d3a2], ['N', 4.05, 6.95, 2.95, 3.35, 0, 0.28, 0xd8d3a2], ...[[0.05, 0.9], [3.55, 4.1], [6.95, 7.4], [10.05, 10.45], [13.55, 13.95], [16.8, 17.38]].map(([a, z]) => ['N', a, z, -0.6, 4.85, 0, 0.14, 0xe0d5c2]),
    ...[[0.05, 0.7], [3.8, 4.3], [7.2, 7.7], [9.5, 10]].map(([a, z]) => ['W', a, z, -0.6, 4.85, 0, 0.14, 0xe0d5c2]), ['W', 10, 12.4, 2.75, 2.9, 0, 0.8, 0xded6c8], ['N', 6.1, 6.95, 4.25, 4.8, 0.1, 0.45, 0xd9d6cc], ['N', 10.4, 13.7, 2.62, 2.7, 0.1, 0.65, 0x4c4a3e],
  ],
  boards: [
    ['N', 2.35, 5.25, 3.4, 4.32, 0.3, 'sign', 0.3], ['N', 1.25, 3.5, 0, 2.95, 0.05, 'salon', 0.12], ['N', 4.15, 6.9, 0.2, 2.95, 0.05, 'salon', 0.12], ['N', 1.2, 2.3, 3.4, 4.3, 0.04, 'salon', 0.06], ['N', 5.3, 6.9, 3.4, 4.3, 0.04, 'salon', 0.06], ['N', 2.5, 3.4, 0.45, 2.1, 0.08, 'list', 0.15], ['N', 7.45, 10, 0, 4.5, 0.05, 'cloths', 0.06], ['N', 10.5, 13.5, 0, 4.5, 0.05, 'bars', 0.06], ['N', 14, 16.75, 0, 4.5, 0.05, 'cane', 0.06], ['W', 0.75, 3.75, 0.5, 4.5, 0.05, 'bars', 0.06], ['W', 4.35, 7.15, 0.5, 4.5, 0.05, 'cane', 0.06], ['W', 13, 16.4, 0, 2.7, 0.05, 'garage'],
  ],
  pictures: {
    salon: less([170, 160, (g, w, h) => { film(1, '#5a5f5e')(g, w, h), (g.fillStyle = 'rgba(150,156,154,.55)'), g.fillRect(4, h * 0.55, w - 8, h * 0.42), (g.fillStyle = '#fff1cf'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.2 + 0.07 * k), h * (0.12 + 0.03 * (k % 3)), 4, 4); }]),
    sign: [330, 105, markellaPlate], garage: less([200, 160, slats('#c9c0ac', '#a89f8c')]), bars: less([220, 330, grille(23, GOLD, 13, 0.02, 0.38)]), cane: less([210, 340, grille(61, GOLD, 12, 0.02, 0.38, '#3a4140')]),
    cloths: less([200, 350, (g, w, h) => { grille(37, GOLD, 13, 0.02, 0.38)(g, w, h), says(g, 'ΤΑΠΕΤΣΑΡΙΕΣ', w / 2, h * 0.47, w * 0.86, 'didot', 24, '#cfc6ae'), says(g, 'ΕΠΙΠΛΩΝ', w / 2, h * 0.55, w * 0.6, 'didot', 24, '#cfc6ae'); }], 0.85),
    list: [90, 165, (g, w, h) => { ground(g, w, h, '#1c1d1f'), says(g, 'Markella', w / 2, h * 0.1, w * 0.9, 'lady', 20, '#e9e7df'), (g.strokeStyle = '#dcd9d0'), (g.lineWidth = 3), g.strokeRect(14, h * 0.2, w - 28, h * 0.72), (g.fillStyle = '#dcd9d0'); for (let y = 0.27; y < 0.88; y += 0.055) g.fillRect(24, h * y, w - 48 - ((y * 100) % 13), 3); }],
  },
  glows: [['N', 4, 1.4, 3, 2.3, 2.1, 1.8]],
  street: [['clear', 'N', 7.2, 2, 2.4, 'tree']],
};

const SLATE = 0x3a3a3e, MARBLE = 0x7f8288;
const round = (g, x, y, r) => { (g.fillStyle = '#c4242c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), says(g, 'JA', x, y + 1, r * 1.5, 'slab', r * 1.1, '#1d1c1e'); };
const rites = (g, w, h) => { ground(g, w, h, '#3a3a3e'), says(g, 'ΤΕΛΕΤΑΙ ΑΛΕΞΙΟΥ', w / 2, h * 0.42, w * 0.92, 'comic', h * 0.5, '#e4e0d2'), (g.fillStyle = '#b9b6ab'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.27 + 0.05 * k + (k > 4 ? 0.02 : 0)), h * 0.8, w * 0.035, 3); };
const alexiou = {
  name: 'odos-ergotimou-alexiou', at: [1198, 404], seed: 15481, levels: 7, gf: 4.85, fh: 2.95, back: 1, first: 1, paint: 0xcdb39c, slab: [0.42, 0xb8ada0], flats: { rail: 'glass', iron: 0xa9aeb0, cloth: 0x3f7a5c, stripes: false }, worn: 0.3,
  ring: [[13.9, -17.9, 2], [13.6, -15.3, 2], [20.9, -14.4, 0], [19.9, -5.8, 1], [4.5, -7.6, 1], [5.8, -18.8, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, bladeW: { wall: 3, from: [4.8, 0.2], to: [4.8, 1.5] }, bladeE: { wall: 3, from: [4.9, 1.5], to: [4.9, 0.2] } },
  storeys: { 3: [[15.5, 'flats', { cloth: false }]], 4: [[11.28, 'flats']] },
  plain: [['S', 0, 4.7, -0.8, 4.85, 0, SLATE], ['S', 4.7, 8.7, -0.8, 4.85, 0, MARBLE], ['S', 8.7, 12.1, -0.8, 4.85, 0, 0x2f2d33], ['S', 12.1, null, -0.8, 4.85, 0, 0xb5ab9d], ['W', 0, 6.4, -0.8, 4.85, 0, 0xb5ab9d], ['W', 6.4, null, -0.8, 4.85, 0, SLATE]],
  panes: [['W', 3.6, 5, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0.68, 1.95, 3.2, 4.42].map((u) => ['S', u, u + 0.12, 0, 3.6, 0.05, 0.13, 0xe9e8e4]), ...[6.75, 8, 9.2, 10.42].map((u) => ['W', u, u + 0.12, 0, 3.6, 0.05, 0.13, 0xe9e8e4]), ['S', 0.68, 4.54, 2.3, 2.42, 0.05, 0.12, 0xe9e8e4], ['W', 6.75, 10.54, 2.3, 2.42, 0.05, 0.12, 0xe9e8e4],
    ['S', 4.85, 5.95, -0.6, 4.2, 0, 0.35, MARBLE], ['S', 8.15, 8.7, -0.6, 4.2, 0, 0.35, MARBLE], ['S', 4.7, 8.7, 4.2, 4.85, 0, 0.5, 0xc5b9a8], ...[6.02, 6.7, 7.4, 8.02].map((u) => ['S', u, u + 0.08, 0, 3.1, 0.04, 0.12, 0xcfc9bb]), ['S', 6.05, 8.1, 3.02, 3.12, 0.04, 0.12, 0xcfc9bb], ['S', 6.05, 8.1, 1.25, 1.33, 0.04, 0.12, 0xcfc9bb],
    ['S', 8.95, 11.7, 0.55, 0.64, 0.05, 0.12, 0xdedcd6], ['S', 10.35, 10.45, 0.1, 2.75, 0.05, 0.12, 0xdedcd6],
  ],
  boards: [
    ['S', 0.02, 4.68, 3.62, 4.66, 0.14, 'rites', 0.3], ['W', 6.45, 11.26, 3.62, 4.66, 0.14, 'rites', 0.3], ['S', 8.72, 12.08, 2.85, 4.02, 0.14, 'office', 0.25], ['bladeW', 0, 1.3, 3.4, 4.35, 0, 'blade', 0.25], ['bladeE', 0, 1.3, 3.4, 4.35, 0, 'blade', 0.25],
    ['S', 0.75, 4.5, 0.1, 3.55, 0.05, 'milky', 0.15], ['W', 6.8, 10.5, 0.1, 3.55, 0.05, 'milky', 0.15], ['S', 6.05, 8.1, 0, 3.9, 0.04, 'hall', 0.05], ['S', 8.95, 11.7, 0.1, 2.75, 0.05, 'hall', 0.05],
    ['S', 12.4, 14.3, 0.1, 3.9, 0.05, 'white', 0.05], ['S', 9.35, 10.05, 1.35, 2.05, 0.08, 'ja', 0.2], ['W', 0.6, 3.1, 0.6, 2.9, 0.05, 'white', 0.05],
  ],
  pictures: {
    milky: less([190, 180, film(1, '#c4ccc8')]), hall: less([130, 160, film(1, '#43484a')]), rites: [500, 110, rites], white: less([150, 300, grille(77, '#d6d1c6', 11, 0.02, 0.3, '#5d605e')]), ja: [74, 74, (g, w, h) => (ground(g, w, h, '#1b1c1f'), round(g, w / 2, h / 2, 34))],
    office: [370, 128, (g, w, h) => { ground(g, w, h, '#1d1c20'), round(g, 34, 36, 25), says(g, 'ΓΡΑΦΕΙΑ', w * 0.57, h * 0.27, w * 0.66, 'plain', 40, '#dcdad4'), says(g, 'ΑΛΕΞΙΟΥ', w * 0.57, h * 0.62, w * 0.66, 'plain', 42, '#dcdad4'), (g.fillStyle = '#a9a7a2'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.07 + 0.074 * k), h * 0.88, w * 0.055, 3); }],
    blade: plate(160, 116, '#1d1c20', [['ΤΕΛΕΤΑΙ', 0.26, 'plain', 34, '#dcdad4'], ['ΑΛΕΞΙΟΥ', 0.56, 'plain', 34, '#dcdad4'], ['ΔΙΑΝΥΚΤΕΡΕΥΕΙ', 0.83, 'plain', 15, '#c9c7c0']]),
  },
  glows: [['S', 2.6, 1.4, 3, 1.8, 1.9, 1.9]],
  street: [['palm', 'S', 5.4, 1.5, 0.32], ['palm', 'S', 12.4, 1.4, 0.36]],
};

const LILAC = 0xcac7d0, DOORWOOD = '#b0732c';
const wooden = (g, w, h) => {
  ground(g, w, h, '#2b2e30'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d686a'), f.addColorStop(1, '#26292a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = DOORWOOD); for (const x of [0, 0.29, 0.59, 0.96]) g.fillRect(w * x, 0, w * 0.045, h); for (const y of [0, 0.29, 0.97]) g.fillRect(0, h * y, w, h * 0.03);
  g.fillRect(w * 0.3, h * 0.31, w * 0.3, h * 0.69), g.fillRect(w * 0.62, h * 0.7, w * 0.36, h * 0.3);
  (g.strokeStyle = '#7d4d1a'), (g.lineWidth = 3); for (const [x, y, a, c] of [[0.34, 0.36, 0.09, 0.32], [0.47, 0.36, 0.09, 0.32], [0.34, 0.75, 0.22, 0.18], [0.67, 0.75, 0.24, 0.18]]) g.strokeRect(w * x, h * y, w * a, h * c);
};
const lilac = {
  name: 'odos-ergotimou-lilac', at: [1263, 412], seed: 13326, levels: 7, gf: 4.4, fh: 2.95, back: 1, first: 1, paint: 0xe3e4da, slab: [0.36, 0xdcc6b4], flats: { rail: 'bars', iron: 0xc9cdd0, cloth: 0xd8c4b0, stripes: false },
  ring: [[0.1, 20.8, 1], [1.5, 9.2, 1], [19.9, 11.4, 0], [18.5, 23.1, 0]], frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[2.2, 'blind'], [11.68, 'flats']], 1: [[8, 'flats'], [18.53, 'flats', { cloth: false }]] },
  plain: [['N', 0, null, -0.8, 4.4, 0, LILAC], ['W', 0, null, -0.8, 4.4, 0, LILAC]],
  panes: [['N', 5.6, 6.85, 1.75, 3.2, 0.05, WINDOW], ['W', 0.8, 2.6, 1.7, 3.2, 0.05, WINDOW]],
  boxes: [
    // the frame of the way in, and slate at its western side
    ['N', 7.75, 7.93, -0.4, 3.45, 0, 0.12, 0xc9ab86], ['N', 11.35, 11.53, -0.4, 3.45, 0, 0.12, 0xc9ab86], ['N', 7.75, 11.53, 3.3, 3.48, 0, 0.12, 0xc9ab86], ['N', 10.62, 11.35, -0.4, 3.3, 0, 0.06, 0x55504f],
    ...[[2.4, 3.65], [5.55, 6.9], [12.4, 13.8], [15.6, 17.05]].map(([a, z]) => ['N', a - 0.06, z + 0.06, 1.62, 1.72, 0, 0.1, 0xdad6d0]), ['W', 0.7, 2.7, 1.58, 1.68, 0, 0.1, 0xdad6d0], ['N', 3.35, 4.15, 3.1, 3.65, 0, 0.4, 0xcfcabb], ['N', 4.2, 5, 3.1, 3.65, 0, 0.4, 0xcfcabb], ['W', 5.9, 6.7, 2.6, 3.15, 0, 0.4, 0xcfcabb], ['N', 7.55, 7.6, -0.3, 3.8, 0, 0.05, 0x8b8c90],
  ],
  boards: [
    ['N', 7.93, 10.62, -0.05, 3.3, 0.05, 'door', 0.08], ['N', 2.4, 3.65, 1.72, 3.2, 0.05, 'blind'], ['N', 12.4, 13.8, 1.72, 3.2, 0.05, 'blind'], ['N', 15.6, 17.05, 1.72, 3.2, 0.05, 'blind'], ['W', 7.2, 8.4, 1.7, 3.1, 0.05, 'blind'], ['W', 9.9, 10.9, 1.7, 3.1, 0.05, 'blind'],
    ['N', 12.5, 13.8, -0.05, 0.5, 0.05, 'low'], ['N', 15.7, 17, -0.05, 0.5, 0.05, 'low'], ['W', 7.2, 8.4, -0.05, 0.55, 0.05, 'low'], ['W', 0.6, 5.2, 0.5, 1.4, 0.03, 'tag'], ['N', 11.85, 12.1, 1.95, 2.1, 0.03, 'number'],
  ],
  pictures: { door: less([300, 370, wooden]), blind: less([130, 140, slats('#e6dfcb', '#bfb7a3')]), low: less([130, 54, slats('#d9d3c0', '#9a9484')]), tag: less([420, 82, tags(29, '#cac7d0', 5)]), number: plate(50, 30, '#20407c', [['18', 0.54, 'plain', 22, '#fff']]) },
};

const TEAL = 0x13877c, TEALS = '#13877c', CREAM = 0xe9dcc0, GREY = 0xcfc8bd;
const europtical = (sells) => (g, w, h) => {
  ground(g, w, h, TEALS), says(g, 'EUR   PTICAL', w / 2, h * 0.36, w * 0.8, 'slab', h * 0.46, '#eef1ea');
  // the first O is an eye
  const x = w * 0.42, y = h * 0.35; (g.fillStyle = '#eef1ea'), g.beginPath(), g.ellipse(x, y, h * 0.2, h * 0.17, 0, 0, 7), g.fill(), (g.fillStyle = '#c8333a'), g.beginPath(), g.arc(x, y, h * 0.1, 0, 7), g.fill();
  (g.fillStyle = '#8f7f92'), g.fillRect(0, h * 0.63, w, h * 0.24), says(g, sells, w / 2, h * 0.755, w * 0.88, 'plain', h * 0.14, '#f3f0ea');
};
const optics = (seed) => (g, w, h) => {
  const r = dice(seed); grille(seed, TEALS, 15, 0, 0.48, '#20282b')(g, w, h);
  for (let y = 0.6; y < 0.95; y += 0.1) for (let x = 12; x < w - 20; x += 20) if (r() > 0.35) { g.strokeStyle = ['#d9dedb', '#3b6fd0', '#c9a37a'][Math.floor(3 * r())], g.lineWidth = 2; for (const d of [0, 8]) g.beginPath(), g.arc(x + d, h * y, 3.3, 0, 7), g.stroke(); }
};
const shopBay = (f, a, z, sign) => [[f, a, z, 0, 3.85, 0.05, 'optics', 0.25], [f, a, z, 3.9, 5.1, 0.14, sign, 0.35]];
const black = (g, w, h) => { grille(83, '#202224', 13, 0.68, 1, '#565a55')(g, w, h), (g.fillStyle = '#c9cdb4'), g.fillRect(w * 0.05, h * 0.05, w * 0.55, h * 0.6), (g.fillStyle = '#202224'), g.fillRect(0, h * 0.24, w, 7), g.fillRect(w * 0.62, 0, 7, h); };
const eye = {
  name: 'odos-ergotimou-eye', at: [1330, 420], seed: 15467, levels: 5, gf: 6.2, fh: 3, back: 1, first: 1, paint: 0xefe0bd, slab: [0.4, 0xe3dacb], flats: { rail: 'bars', iron: 0xd9d8d2, cloth: 0xdccbb0, stripes: false },
  ring: [[-36.7, 3.8, 1], [-4.7, 7.7, 1], [-6.6, 22.9, 1], [-19.2, 21.3, 2], [-18.7, 17.4, 2], [-38.2, 16.4, 0]], frames: { N: { wall: 0 }, E: { wall: 1 }, bladeE: { wall: 0, from: [6.3, 1.2], to: [6.3, 0.2] }, bladeW: { wall: 0, from: [6.42, 0.2], to: [6.42, 1.2] } },
  storeys: { 0: [[7.6, 'flats'], [19.4, 'flats'], [31.2, 'flats'], [32.24, 'blind']], 1: [[14.6, 'flats'], [15.32, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.2, 0, CREAM], ['E', 0, null, -0.8, 6.2, 0, CREAM]],
  panes: [
    ['N', 9.7, 11.1, 3.45, 5.1, 0.05, WINDOW], ['N', 13.2, 14.7, 3.9, 5.4, 0.72, WINDOW], ['N', 17.6, 19, 3.9, 5.4, 0.72, WINDOW], ['N', 21.4, 23, 3.75, 5.75, 0.05, WINDOW], ['N', 24.6, 26.2, 3.75, 5.75, 0.05, WINDOW], ['N', 28.4, 30, 3.75, 5.75, 0.05, WINDOW], ['N', 17.7, 19.6, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['N', 0, 0.6, -0.6, 6.1, 0, 0.16, GREY], ['N', 5.75, 6.25, -0.6, 6.1, 0, 0.16, GREY], ['N', 6.25, 7.9, -0.6, 2.75, 0, 0.12, TEAL], ['N', 7.9, 11.9, 2.45, 2.8, 0, 0.12, TEAL], ['N', 11.9, 12.3, -0.6, 2.8, 0, 0.12, TEAL],
    // the first floor stands out over the pavement here, then comes a balcony
    ['N', 12.4, 19.4, 3.1, 6.2, 0, 0.68, CREAM], ['N', 14.75, 17.55, 3.9, 5.4, 0.68, 0.71, 0xdcab5c], ['N', 19.4, 32.2, 3.35, 3.72, 0, 1.25, 0xe3dacb], ['N', 9.6, 11.2, 5.12, 6, 0, 0.03, 0xdcab5c],
    ...[[12.45, 12.75], [15.6, 17.4], [19.75, 20.4], [24, 24.5], [27.7, 28.25], [31.7, 32.2]].map(([a, z]) => ['N', a, z, -0.6, 3.1, 0, 0.15, GREY]), ['N', 15.9, 16.7, 4.5, 5.1, 0.71, 1.1, 0xd9d6cc], ['N', 2.9, 3.7, 5.35, 5.95, 0.05, 0.45, 0xd9d6cc], ['N', 4.4, 5.2, 5.3, 5.9, 0.05, 0.45, 0xd9d6cc],
    ...[[14.7, 15.3], [9.7, 10.3], [4.9, 5.5], [0.1, 0.7]].map(([a, z]) => ['E', a, z, -0.6, 6.1, 0, 0.16, GREY]), ['E', 0.7, 4.9, -0.6, 0.8, 0, 0.09, TEAL], ['E', 5.5, 9.7, -0.6, 0.8, 0, 0.09, TEAL], ['E', 10.3, 14.7, -0.6, 0.8, 0, 0.09, TEAL],
  ],
  rails: [['N', 19.4, 32.2, 3.72, 0.95, 1.2, 'bars', 0xd9d8d2]],
  boards: [
    ...shopBay('N', 0.62, 5.72, 'europtical'), ...shopBay('E', 10.35, 14.65, 'trade'), ...shopBay('E', 5.55, 9.65, 'trade'), ['E', 0.75, 4.85, 0.8, 3.85, 0.05, 'optics', 0.2], ['E', 0.75, 4.85, 3.9, 5.1, 0.14, 'unread', 0.25],
    ['N', 7.92, 11.88, 2.47, 2.78, 0.14, 'glasses', 0.25], ['N', 7.92, 11.88, 0, 2.44, 0.06, 'optics', 0.2], ['bladeE', 0, 0.95, 2.9, 5.5, 0, 'down', 0.5], ['bladeW', 0, 0.95, 2.9, 5.5, 0, 'down', 0.5],
    ['N', 12.8, 15.5, 0, 2.95, 0.05, 'mesh'], ['N', 20.45, 23.95, 0, 3, 0.05, 'black', 0.05], ['N', 24.55, 27.65, 0, 3, 0.05, 'black', 0.05], ['N', 28.3, 31.65, 0, 3, 0.05, 'btg', 0.08],
  ],
  pictures: {
    europtical: [520, 124, europtical('ΟΦΘΑΛΜΟΛΟΓΙΚΑ - ΟΠΤΙΚΑ ΕΙΔΗ - ΦΑΚΟΙ ΕΠΑΦΗΣ')], trade: [360, 86, europtical('ΑΝΤΙΠΡΟΣΩΠΕΙΕΣ - ΕΙΣΑΓΩΓΕΣ - ΕΞΑΓΩΓΕΣ')], optics: less([330, 250, optics(47)]), glasses: plate(420, 34, TEALS, [['ΓΥΑΛΙΑ ΗΛΙΟΥ - ΓΥΑΛΙΑ ΟΡΑΣΕΩΣ - ΦΑΚΟΙ ΕΠΑΦΗΣ', 0.55, 'plain', 18, '#eef1ea']]), unread: [150, 44, (g, w, h) => { ground(g, w, h, TEALS), (g.fillStyle = '#dfe8e2'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.12 + 0.085 * k), h * 0.36, w * 0.055, h * 0.07), g.fillRect(w * (0.12 + 0.085 * k), h * 0.36, 2, h * 0.3); }], black: less([260, 230, black]),
    down: [84, 230, (g, w, h) => { ground(g, w, h, '#eceee9'), (g.fillStyle = '#1f6cb4'), g.fillRect(7, 7, w - 14, h - 14); [...'ΟΠΤΙΚΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + k * 0.152), w, 'slab', 32, '#f4f6f4')); }],
    mesh: less([220, 240, (g, w, h) => { ground(g, w, h, '#3d3f3c'), (g.fillStyle = '#74756b'), g.fillRect(w * 0.08, h * 0.3, w * 0.84, h * 0.7), (g.strokeStyle = '#26272a'), (g.lineWidth = 2); for (let x = -h; x < w; x += 13) g.beginPath(), g.moveTo(x, h * 0.2), g.lineTo(x + h, h * 1.2), g.moveTo(x + h, h * 0.2), g.lineTo(x, h * 1.2), g.stroke(); }]),
    btg: [300, 270, (g, w, h) => { grille(91, '#3a3b3e', 12, 0, 0.4, '#1b1b1d')(g, w, h), (g.fillStyle = '#17171a'), g.fillRect(6, h * 0.42, w - 12, h * 0.58), says(g, 'BTG', w * 0.32, h * 0.58, w * 0.52, 'plain', 68, '#e9e8e4'), says(g, 'DESIGN', w * 0.32, h * 0.76, w * 0.5, 'plain', 32, '#e9e8e4'), says(g, 'JEWELRY', w * 0.32, h * 0.87, w * 0.38, 'plain', 17, '#e9e8e4'), (g.fillStyle = '#e9e8e4'), g.fillRect(w * 0.08, h * 0.685, w * 0.48, 3); }],
  },
  glows: [['N', 3, 1.5, 3.4, 1.8, 2.3, 2.2], ['E', 10, 1.5, 4, 1.8, 2.3, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_28': { 28339: ab, 15612: cafe, 15610: kerannymi, 28332: old, 28334: markella, 15481: alexiou }, '23_28': { 13326: lilac, 15467: eye } };
