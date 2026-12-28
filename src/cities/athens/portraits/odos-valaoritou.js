// Βαλαωρίτου from Αμερικής to Κριεζώτου, on both sides of Βουκουρεστίου, measured on panoramas of March 2022 (Mapillary 106362851930457, 385943070244365, 1361289140960254, 1896057143936165, 271388768497673, 406481911288118,
// 389909765808944, 987596312132884, 1141518520020722, 294773529409488, 384541983509724, 659879458615601, 376321657649500) and photos of October 2023 (1040380643813301, 868542524775711). The jeweller's next to the marble hall stood behind a scaffold in 2023 and is shown as before the works.
// The lane is 6 to 7 m wide on the map and 8 to 9 m in the photos: awnings and planters come out less than they do there, or no car would get through.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [0, 0], TAVERNA = 4;
/** More layers of the wall shader: doors to a balcony, a band of office windows, a window deep in a concrete frame. */
const FRENCH = 3, BAND = 6, DEEP = 18;
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** A window, and doors to a balcony, by their opening: the picture of the layer has a piece of wall round it. Two of them that touch need an o of their own. */
const win = (f, a, z, y, t, o, storey) => { const w = (z - a) / 0.469, h = (t - y) / 0.434; return [f, a - 0.266 * w, a + 0.734 * w, y - 0.281 * h, y + 0.719 * h, o, WINDOW, 0, 1, storey]; };
const french = (f, a, z, y, t, o, storey) => { const w = (z - a) / 0.711, h = (t - y) / 0.805; return [f, a - 0.145 * w, a + 0.855 * w, y - 0.016 * h, y + 0.984 * h, o, FRENCH, 0, 1, storey]; };
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A picture without words: drawn as if it had w by h pixels, kept with fewer than half of them. */
const rough = (w, h, draw) => [Math.round(w * 0.62), Math.round(h * 0.62), (g) => { g.scale(0.62, 0.62), draw(g, w, h); }];

const stripes = (n, a, c) => (g, w, h) => { ground(g, w, h, a); (g.fillStyle = c); for (let k = 0; k < n; k++) g.fillRect(((k + 0.25) * w) / n, 0, w / n / 2, h); };
/** What one sees under an awning by day: tables with light cloths, chairs, a few lamps far behind. */
const tables = (seed, chair, cloth, lamp) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b211a'), f.addColorStop(0.6, '#1c1815'), f.addColorStop(1, '#3a342e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = 20; x < w; x += 46 + 30 * r()) (g.fillStyle = lamp), g.beginPath(), g.ellipse(x, h * (0.16 + 0.1 * r()), 9, 6, 0, 0, 7), g.fill();
  for (let x = 6; x < w; x += 58) (g.fillStyle = 'rgba(120,96,70,.4)'), g.fillRect(x, h * 0.34, 34, h * 0.24);
  for (let x = 8; x < w - 30; x += 52 + 8 * r()) {
    g.strokeStyle = chair, g.lineWidth = 4;
    for (const d of [-6, 40]) g.beginPath(), g.moveTo(x + d, h * 0.98), g.lineTo(x + d, h * 0.62), g.quadraticCurveTo(x + d + 8, h * 0.54, x + d + 16, h * 0.62), g.lineTo(x + d + 16, h * 0.98), g.moveTo(x + d, h * 0.78), g.lineTo(x + d + 16, h * 0.78), g.stroke();
    (g.fillStyle = cloth), g.fillRect(x + 4, h * 0.72, 38, 6), (g.fillStyle = '#4b4037'), g.fillRect(x + 21, h * 0.74, 4, h * 0.26);
  }
};
/** A jeweller's window: necks and trays under warm light. */
const jewels = (seed, back, neck) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, back), f.addColorStop(1, '#2c2018'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,240,205,.5)'), g.fillRect(0, 0, w, 5);
  for (const y of [0.62, 0.92]) {
    (g.fillStyle = '#d9cdb4'), g.fillRect(0, h * y, w, 4);
    for (let x = 6; x < w - 14; x += 17 + 13 * r()) { const q = 7 + 7 * r(); (g.fillStyle = neck), g.beginPath(), g.moveTo(x, h * y), g.lineTo(x + 3, h * y - q * 1.9), g.lineTo(x + 11, h * y - q * 1.9), g.lineTo(x + 14, h * y), g.fill(), (g.fillStyle = '#d8ac45'), g.fillRect(x + 4, h * y - q, 6, 2.5); }
  }
};
const roller = (col, line) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = line); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** The shafts of a concrete balustrade, dark between them. */
const shafts = (col, gap) => (g, w, h) => { ground(g, w, h, gap); (g.fillStyle = col), g.fillRect(0, 0, w, h * 0.17), g.fillRect(0, h * 0.87, w, h * 0.13); for (let x = 1; x < w; x += 9) g.fillRect(x, 0, 5.5, h); };

const BROWN = 0xb5a282;
const truman = {
  name: 'odos-valaoritou truman', at: AT, seed: 28989, levels: 5, gf: 5.9, fh: 3, back: 1, first: 9, paint: BROWN, worn: 0.45,
  ring: [[157.3, -305, 2], [164, -294.8, 0], [148.3, -284.7, 1], [141.7, -294.9, 0]],
  frames: { V: { wall: 2 } }, storeys: { 2: [[12.15, 'blind']] },
  plain: [['V', 0, null, -0.8, 5.9, 0, 0xa8977c, 0.2]],
  panes: [
    ...[1, 2, 3].flatMap((k) => { const y = 2.95 + 3 * k; return [french('V', 2, 4.1, y, y + 2.3, 0.04, k), french('V', 5.9, 8, y, y + 2.3, 0.04, k), win('V', 9.4, 10.9, y + 0.95, y + 2.2, 0.06, k)]; }),
    ['V', 5.65, 7.8, 2.05, 4.3, 0.05, BIG, CLOTHES, 1], ['V', 9.35, 11.5, 2.05, 4.3, 0.05, BIG, CLOTHES, 1],
  ],
  boxes: [
    ['V', 0.9, 11.4, 5.75, 6.05, 0, 1.3, 0xa39276], ['V', 0.9, 11.4, 6.05, 6.75, 1.2, 1.3, 0xbcab8c], ['V', 0.9, 1, 6.05, 6.75, 0, 1.2, 0xbcab8c], ['V', 11.3, 11.4, 6.05, 6.75, 0, 1.2, 0xbcab8c],
    ...[8.7, 11.7].flatMap((y) => [['V', 0.9, 11.4, y, y + 0.25, 0, 1.3, 0x8d7a5e], ['V', 0.9, 11.4, y + 0.25, y + 0.6, 1.2, 1.3, 0x7c674c]]), ['V', 0, 12.15, 14.65, 14.95, 0, 0.4, 0xc4b598],
    // the marble round the door, its step, the pipe
    ['V', 0.35, 1.3, -0.6, 3.85, 0, 0.1, 0xd0b98e], ['V', 2.9, 3.8, -0.6, 3.85, 0, 0.1, 0xd0b98e], ['V', 1.3, 2.9, 3, 3.85, 0, 0.1, 0xd0b98e], ['V', 0.7, 3.4, -0.8, 0.14, 0, 0.4, 0xc7b795], ['V', 0.1, 0.22, 0, 5.7, 0, 0.12, 0x9b958a],
    ['V', 5.45, 11.65, 1.88, 2.05, 0, 0.16, 0x4c4a45], ['V', 5.45, 11.65, 0.3, 1.88, 0, 0.06, 0xe3e6e2],
  ],
  rails: [['V', 0.95, 11.35, 6.75, 0.4, 1.25, 'ornate', 0x3a3530], ['V', 0.95, 11.35, 9.3, 0.6, 1.25, 'bars', 0x3a3530], ['V', 0.95, 11.35, 12.3, 0.6, 1.25, 'bars', 0x3a3530]],
  cloths: [['V', 5.35, 8, 4.6, 0.8, 0.45, 0x3d6cc4], ['V', 9.2, 11.8, 4.6, 0.8, 0.45, 0x3d6cc4]],
  boards: [
    ['V', 1.3, 2.9, 0.14, 3, 0.05, 'door'], ['V', 5.35, 8, 3.92, 4.15, 0.83, 'truman', 0.05], ['V', 9.2, 11.8, 3.92, 4.15, 0.83, 'truman', 0.05], ['V', 7.95, 9.2, 2.95, 3.3, 0.05, 'name'],
    ['V', 5.7, 7.75, 2.1, 3.75, 0.07, 'clothes', 0.25], ['V', 9.4, 11.45, 2.1, 3.75, 0.07, 'clothes', 0.25], ['V', 5.55, 7.5, 0.4, 1.4, 0.08, 'low', 0.15], ['V', 9.3, 11.55, 0.4, 1.4, 0.08, 'low', 0.15], ['V', 7.9, 8.9, 0.55, 1.5, 0.08, 'disc'],
    ['V', 3.85, 5.15, 0.05, 1.75, 0.62, 'painted'],
  ],
  pictures: {
    door: rough(170, 300, (g, w, h) => { ground(g, w, h, '#191715'), (g.strokeStyle = '#4b463d'), (g.lineWidth = 3); for (let y = 30; y < h; y += 26) for (let x = 12; x < w * 0.55; x += 26) g.strokeRect(x, y, 16, 14); (g.fillStyle = '#8c6b45'), g.fillRect(0, 0, w, 7), g.fillRect(0, 0, 7, h), g.fillRect(w - 7, 0, 7, h); }),
    truman: plate(265, 24, '#2b55a8', [['TRUMAN', 0.54, 'didot', 22, '#eef1f4']]), name: plate(125, 36, '#a8977c', [['TRUMAN', 0.54, 'didot', 27, '#3b372f']]),
    clothes: rough(200, 160, (g, w, h) => { ground(g, w, h, '#23211f'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#b9b2a4', '#4c5a6b', '#7a5a3e', '#d5cfc2'][k % 4]), g.fillRect(10 + k * 27, h * 0.2, 20, h * 0.42); (g.fillStyle = '#d8d3c8'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#8d9aa0'), g.fillRect(14, h * 0.86, w * 0.7, 4); }),
    low: rough(210, 95, (g, w, h) => { ground(g, w, h, '#2b2a28'), (g.fillStyle = '#17171a'); for (let k = 0; k < 4; k++) g.fillRect(20 + k * 48, h * 0.45, 30, h * 0.45); (g.fillStyle = '#d9d4c8'), g.fillRect(0, h * 0.9, w, h * 0.1); }),
    disc: [90, 86, (g, w, h) => { ground(g, w, h, '#e3e6e2'), (g.fillStyle = '#1d1e20'), g.beginPath(), g.arc(w / 2, h / 2, 40, 0, 7), g.fill(), says(g, 'EDC', w / 2, h * 0.52, 60, 'round', 26, '#e8eaec'); }],
    painted: rough(150, 195, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5cc2b8'), f.addColorStop(0.5, '#8fd6c4'), f.addColorStop(1, '#2f6fb0'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(33);
      g.lineWidth = 7; for (let k = 0; k < 14; k++) (g.strokeStyle = ['#2f8f4a', '#274f9a', '#e7d24a', '#c8e2da'][k % 4]), g.beginPath(), g.moveTo(w * r(), h * (0.35 + 0.2 * r())), g.lineTo(w * r(), h), g.stroke();
      for (const [x, y, c] of [[0.35, 0.36, '#e0603a'], [0.68, 0.27, '#cf2f4a'], [0.5, 0.42, '#ef9a3a']]) for (let k = 0; k < 6; k++) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x + 15 * Math.cos(k), h * y + 13 * Math.sin(k), 15, 8, k, 0, 7), g.fill();
      (g.fillStyle = '#3c3f3e'), g.fillRect(0, 0, w, 9), g.fillRect(0, h - 17, w, 17);
    }),
  },
  glows: [['V', 8.5, 1.2, 2.8, 2, 1.8, 1.3]], street: [['clear', 'V', 6, 1.8, 4, 'fence']],
};

const CREAM = 0xe4d9c2;
const achille = {
  name: 'odos-valaoritou achille', at: AT, seed: 28986, levels: 5, gf: 4.7, fh: 3.5, back: 1, first: 9, paint: CREAM,
  ring: [[142.5, -321.2, 2], [148.7, -311.7, 0], [136, -303.5, 1], [129.8, -313, 0]],
  frames: { V: { wall: 2 } }, storeys: { 2: [[11.34, 'blind']] }, worn: 0.35,
  plain: [['V', 0, null, -0.8, 4.7, 0, 0xddd2bc]],
  panes: [
    ...[4.75, 8.25, 11.75].flatMap((y, k) => [french('V', 1.4, 3.1, y, y + 2.45, 0.04, k + 1), french('V', 7.9, 9.6, y, y + 2.45, 0.04, k + 1), win('V', 4.67, 6.13, y + 0.95, y + 2.4, 0.17, k + 1)]),
    ['V', 1.35, 4.3, 0.1, 3, 0.04, BIG, SMALL], ['V', 5.6, 7, 0.15, 3.1, 0.04, DOOR], ['V', 7.7, 11, 0, 3.2, 0.04, BIG, TAVERNA],
  ],
  boxes: [
    // the middle comes out a little, up to the roof
    ['V', 3.85, 6.95, 5.75, 15.4, 0, 0.14, 0xe9dfca],
    ['V', 0.35, 10.95, 4.4, 4.75, 0, 1.15, 0xd8ccb4],
    ...[8.25, 11.75].flatMap((y) => [[0.45, 3.55], [7.35, 10.45]].flatMap(([a, z]) => [['V', a, z, y - 0.28, y, 0, 1.2, 0xcabda4], ['V', a, z, y, y + 0.75, 1.1, 1.2, CREAM], ['V', a, a + 0.1, y, y + 0.75, 0, 1.1, CREAM], ['V', z - 0.1, z, y, y + 0.75, 0, 1.1, CREAM]])),
    ['V', 0, 11.34, 15.05, 15.35, 0, 0.35, 0xd8ccb4],
    ['V', 5.3, 7.3, -0.8, 0.14, 0, 0.35, 0xcfc8ba], ['V', 5.35, 5.58, 0.14, 3.35, 0, 0.1, 0xcfc4ac], ['V', 7.02, 7.25, 0.14, 3.35, 0, 0.1, 0xcfc4ac],
  ],
  rails: [['V', 0.4, 10.9, 4.75, 0.85, 1.1, 'ornate', 0x3a3631], ...[8.25, 11.75].flatMap((y) => [['V', 0.45, 3.55, y + 0.75, 0.3, 1.15, 'bars', 0x3a3631], ['V', 7.35, 10.45, y + 0.75, 0.3, 1.15, 'bars', 0x3a3631]])],
  cloths: [['V', 0.05, 5.45, 4.2, 2, 1.25, 0xb9b3a9], ['V', 7.4, 11.3, 4.2, 2, 1.25, 0xd9ae4c]],
  boards: [['V', 0.35, 1.1, 0.5, 2.8, 0.05, 'brands', 0.05], ['V', 1.4, 4.25, 0.15, 2.9, 0.07, 'toys', 0.4], ['V', 7.75, 10.95, 0, 2.6, 0.07, 'bistro', 0.2], ['V', 7.4, 11.3, 2.2, 2.9, 2.05, 'achille'], ['V', 0.05, 5.45, 2.68, 2.92, 2.05, 'hem']],
  pictures: {
    brands: [75, 230, (g, w, h) => { ground(g, w, h, '#c9512f'); (g.fillStyle = '#efe9df'); for (let k = 1; k < 5; k++) g.fillRect(0, (k * h) / 5, w, 2); ['BOBUX', 'COSATTO'].forEach((t, k) => says(g, t, w / 2, h * (0.1 + 0.2 * k), w * 0.8, 'plain', 14, '#fff')); for (let k = 2; k < 5; k++) g.fillRect(w * 0.2, h * (0.09 + 0.2 * k), w * (0.4 + 0.08 * k), 4); }],
    toys: rough(260, 250, (g, w, h) => {
      ground(g, w, h, '#4d3620'); const f = g.createRadialGradient(w * 0.6, h * 0.3, 10, w * 0.6, h * 0.4, w * 0.7); f.addColorStop(0, '#f2c777'), f.addColorStop(1, '#5a3d20'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      for (let x = 0; x < w * 0.3; x += 16) (g.fillStyle = x % 32 ? '#d86f2c' : '#f0e2c4'), g.fillRect(x, 0, 16, h);
      const r = dice(21); for (const y of [0.4, 0.64, 0.95]) { (g.fillStyle = '#efe0bd'), g.fillRect(w * 0.33, h * y, w * 0.62, 3); for (let x = w * 0.35; x < w * 0.9; x += 20 + 8 * r()) (g.fillStyle = ['#d5533b', '#f3ead6', '#5f8f96', '#e5b64a', '#8a6a4a'][Math.floor(5 * r())]), g.beginPath(), g.ellipse(x + 7, h * y - 8, 7, 9, 0, 0, 7), g.fill(); }
    }),
    bistro: rough(320, 200, tables(8, '#8a4a22', '#b06a34', '#ffb95e')),
    achille: [400, 72, (g, w, h) => { ground(g, w, h, '#cf922f'); (g.fillStyle = '#2f5a45'), g.fillRect(0, 0, w, 11); (g.fillStyle = '#8d8a78'); for (let x = 0; x < w; x += 5) g.fillRect(x, h - 5, 3, 5); says(g, "D'ACHILLE", w / 2, h * 0.48, w * 0.6, 'plain', 32, '#33261a'), says(g, 'BISTRO & BAR', w / 2, h * 0.8, w * 0.4, 'plain', 11, '#33261a'); }],
    hem: [128, 6, (g, w, h) => ground(g, w, h, '#2f4a3e')],
  },
  glows: [['V', 2.8, 1.3, 2.8, 2.6, 1.9, 1.1], ['V', 9.3, 1.3, 2.8, 2.6, 1.6, 0.8]], street: [['clear', 'V', 5.6, 2, 5, 'tree'], ['planter', 'V', 5.1, 1.2]],
};

const PANEL = 0xc8b08c, WHITE = 0xe9e4d8;
const jimmys = {
  name: 'odos-valaoritou jimmys', at: AT, seed: 28973, levels: 5, gf: 5.7, fh: 3.05, back: 1, first: 9, paint: WHITE,
  ring: [[147.8, -311.1, 2], [153.4, -302.5, 0], [141.7, -294.9, 1], [136, -303.5, 0]],
  frames: { V: { wall: 2 } }, storeys: { 2: [[10.32, 'blind']] },
  plain: [['V', 0, null, -0.8, 5.7, 0, 0xcfc4b0]],
  panes: [...[1, 2, 3].map((k) => ['V', 0.5, 9.85, 3.75 + k * 3.05, 6 + k * 3.05, 0.04, BAND, OFFICE, 4, k]), ['V', 0.4, 9.9, 0, 3.6, 0.04, BIG, TAVERNA, 3]],
  boxes: [
    ...[1, 2, 3].flatMap((k) => { const y = 2.75 + k * 3.05; return [['V', 0.5, 9.85, y, y + 1, 0, 0.07, PANEL], ['V', 0.4, 9.95, y - 0.1, y, 0, 0.14, 0x4b4038], ...range(9).map((q) => ['V', 0.48 + q * 1.165, 0.54 + q * 1.165, y, y + 2.7, 0.03, q % 2 ? 0.09 : 0.16, 0x4b4038])]; }),
    ['V', 0, 10.32, 14.75, 15.1, 0, 1.45, 0xf0ece2],
  ],
  rails: [['V', 0.05, 10.27, 15.1, 0.9, 1.4, 'glass', 0xd9e2dd]],
  cloths: [['V', 0.25, 6.1, 5.2, 2.05, 2.25, 0x9c4d60], ['V', 6.15, 10.2, 5.25, 2.1, 2.3, 0xb02a48]],
  boards: [['V', 0.25, 6.1, 2.42, 2.95, 2.1, 'cuisine'], ['V', 6.15, 10.2, 2.42, 2.95, 2.16, 'plainred'], ['V', 0.45, 9.85, 0, 2.6, 0.07, 'tables', 0.2]],
  pictures: {
    cuisine: [580, 52, (g, w, h) => {
      ground(g, w, h, '#5d1626'), says(g, 'FRESH AND TASTY GREEK CUISINE 1981', w * 0.42, h * 0.52, w * 0.66, 'thin', 25, '#efe6dc'), says(g, 'Jimmy’s', w * 0.88, h * 0.5, w * 0.18, 'slab', 26, '#f3ece2');
      g.strokeStyle = '#d8b9b0', g.lineWidth = 2, g.beginPath(), g.ellipse(w * 0.88, h * 0.52, 30, 22, 0, 0, 7), g.stroke();
    }],
    plainred: [128, 16, (g, w, h) => { ground(g, w, h, '#8c1c35'), (g.fillStyle = '#d9d3cc'), g.fillRect(0, 0, w, 2); }],
    tables: rough(560, 155, tables(5, '#c02c2a', '#f1ece2', '#ffd796')),
  },
  glows: [['V', 2.6, 1.4, 3, 2.5, 1.6, 0.9], ['V', 7.8, 1.4, 3, 2.5, 1.6, 0.9]], street: [['clear', 'V', 5, 2, 5, 'tree'], ['orange', 'V', 2.2, 2.6, 0.85]],
};

const RAW = 0xa99a84;
const kouzina = {
  name: 'odos-valaoritou kouzina', at: AT, seed: 28996, levels: 4, gf: 4.1, fh: 3.3, back: 0, first: 1, paint: 0x8f806c, slab: [0.25, RAW], worn: 0.55,
  ring: [[124.5, -254, 2], [117.2, -264.9, 1], [142.5, -281.8, 1], [149.8, -271.1, 0], [139.5, -264.2, 2], [138.5, -265.8, 2], [135.4, -263.7, 2], [136.5, -262.1, 0]],
  frames: { V: { wall: 2 }, P: { wall: 1 } },
  storeys: { 2: [[12.95, 'blind', { tint: 0x6f6456 }]], 1: [[3, 'blind', { tint: 0xb7a88f }], [10, 'flats', { tint: 0xb7a88f }], [13, 'blind', { tint: 0xb7a88f }], [20, 'flats', { tint: 0xb7a88f }], [24, 'blind', { tint: 0xb7a88f }], [30.43, 'flats', { tint: 0xb7a88f }]] }, flats: { rail: 'bars', iron: 0x6f6a60, cloth: false },
  plain: [['V', 0, null, -0.8, 4.1, 0, 0x4a4038], ['P', 0, null, -0.8, 4.1, 0, 0x9c8d77]],
  panes: [...[1, 2, 3].map((k) => ['V', 0.19, 12.76, 0.8 + k * 3.3, 3.8 + k * 3.3, 0.04, FRENCH, 0, 4, k]), ['V', 0.3, 4.6, 0, 3.1, 0.04, BIG, CAFE, 1], ['V', 5, 8.7, 0, 3.1, 0.04, BIG, TAVERNA, 1], ['V', 9.2, 12.6, 0, 3.1, 0.04, BIG, TAVERNA, 1], ['P', 0.5, 6.5, 0, 2.9, 0.04, BIG, TAVERNA, 2], ['P', 9.5, 11, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ...[1, 2, 3].map((k) => ['V', 0, 12.95, 0.55 + k * 3.3, 0.85 + k * 3.3, 0, 1.45, RAW]), ['V', 0, 12.95, 13.95, 14.2, 0, 1.45, RAW],
    ...[0.85, 4.15, 7.45, 10.75].map((y) => ['V', 0, 12.95, y + 3.3, y + 4.25, 1.36, 1.44, 0x8f806b]),
    ...[[0, 0.18], [12.77, 12.95]].map(([a, z]) => ['V', a, z, 4.15, 14, 0, 1.4, 0xc3b49b]), ...[4.35, 8.6].map((u) => ['V', u, u + 0.14, 4.15, 14, 0, 1.15, 0x958772]),
    // tubs along the tables, and the wooden frame of the ouzeri
    ...[[0.4, 2.3], [2.7, 4.6]].map(([a, z]) => ['V', a, z, -0.5, 0.75, 1.55, 2, 0x45484b]),
    ...[9.2, 10.9, 12.6].map((u) => ['V', u, u + 0.08, -0.3, 1.5, 1.7, 1.78, 0x4b2f1e]), ['V', 9.2, 12.68, 0.1, 0.72, 1.72, 1.76, 0x4b2f1e], ['V', 9.2, 12.68, 1.42, 1.5, 1.7, 1.78, 0x4b2f1e],
  ],
  hedges: [['V', 0.8, 2.2, 1.78, 1.35], ['V', 3.1, 4.5, 1.78, 1.35]],
  cloths: [['V', 0.1, 4.9, 4, 2, 1.2, 0xc9c8c6], ['V', 4.95, 9, 4, 2, 1.2, 0xe0a93c], ['V', 9.05, 12.9, 4, 2, 1.2, 0x1565d8], ['P', 0.3, 7, 3.7, 1.9, 0.9, 0x1565d8]],
  boards: [
    ['V', 0.15, 4.85, 2.85, 3.95, 0, 'stripes', 0, 'cloth'], ['V', 5.1, 8.85, 2.85, 3.95, 0, 'house', 0, 'cloth'], ['V', 9.2, 12.75, 2.85, 3.95, 0, 'ouzeri', 0, 'cloth'],
    ['V', 0.1, 4.9, 2.52, 2.8, 2.05, 'fringe'], ['V', 4.95, 9, 2.52, 2.8, 2.05, 'daily'], ['V', 9.05, 12.9, 2.42, 2.8, 2.05, 'hem'], ['P', 0.3, 7, 2.42, 2.8, 1.95, 'hem'],
    ...[4.15, 7.45, 10.75, 14.05].map((y) => ['V', 0.02, 12.93, y + (y > 14 ? 0.1 : 0), y + 0.97, 1.47, 'shafts']),
    ['V', 0.5, 2.2, 0, 0.72, 2.03, 'fresh', 0.05], ['V', 2.8, 4.5, 0, 0.72, 2.03, 'fresh', 0.05], ['V', 0.35, 4.55, 0, 2.55, 0.07, 'cafe', 0.2], ['V', 5.05, 8.65, 0, 2.55, 0.07, 'tables', 0.2], ['V', 9.25, 12.55, 0, 2.55, 0.07, 'tables', 0.2],
    ['P', 0.7, 2.5, 4.9, 5.35, 0.05, 'street'],
  ],
  pictures: {
    stripes: rough(330, 60, stripes(22, '#dadada', '#8d8d92')), fringe: rough(330, 20, stripes(16, '#d8cfbd', '#77695a')),
    house: [380, 180, (g, w, h) => {
      ground(g, w, h, '#e0a93c'), (g.fillStyle = '#3a3c40'), g.beginPath(), g.moveTo(w * 0.24, h * 0.5), g.lineTo(w * 0.5, h * 0.2), g.lineTo(w * 0.76, h * 0.5), g.lineTo(w * 0.7, h * 0.5), g.lineTo(w * 0.7, h * 0.95), g.lineTo(w * 0.3, h * 0.95), g.lineTo(w * 0.3, h * 0.5), g.fill();
      for (const [x, y] of [[0.44, 0.12], [0.5, 0.06], [0.55, 0.13], [0.6, 0.05]]) g.beginPath(), g.ellipse(w * x, h * y, 6, 4, -0.5, 0, 7), g.fill();
      says(g, 'σπιτική', w * 0.5, h * 0.5, w * 0.34, 'brush', 38, '#e8b64c'), says(g, 'κουζίνα', w * 0.5, h * 0.7, w * 0.36, 'brush', 38, '#e8b64c'), says(g, 'extra taste', w * 0.5, h * 0.88, w * 0.3, 'brush', 17, '#e8b64c');
    }],
    daily: plate(400, 28, '#dc9b2c', [['σπιτικό μαγειρεμένο φαγητό κάθε μέρα!', 0.52, 'brush', 19, '#3a2a18']]),
    ouzeri: plate(360, 120, '#1565d8', [['ouzeri', 0.45, 'slab', 66, '#f2f5f8'], ['by Papaioannou', 0.82, 'plain', 18, '#f2f5f8']]), hem: [360, 36, (g, w, h) => { ground(g, w, h, '#0f4fb4'), (g.fillStyle = '#d7dbe0'), g.fillRect(0, 0, w, 3), says(g, 'ouzeri', w * 0.86, h * 0.56, 90, 'slab', 26, '#f2f5f8'); }],
    shafts: rough(900, 66, shafts('#b3a48d', '#5c5144')), fresh: [170, 72, (g, w, h) => { ground(g, w, h, '#45484b'), (g.fillStyle = '#d02468'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.42, 0, 0, 7), g.fill(), says(g, 'fresh', w / 2, h * 0.5, w * 0.6, 'plain', 34, '#f7e4ea'); }],
    cafe: rough(380, 165, tables(12, '#c9c2b4', '#e4dccb', '#ff9d7a')), tables: rough(330, 165, tables(15, '#8a5a30', '#c98a44', '#ffd08a')),
    street: plate(150, 38, '#1d4fa0', [['ΟΔΟΣ', 0.28, 'plain', 11, '#fff'], ['ΒΑΛΑΩΡΙΤΟΥ', 0.68, 'plain', 18, '#fff']]),
  },
  glows: [['V', 2.5, 1.3, 2.8, 2.6, 1.7, 1], ['V', 7, 1.3, 2.8, 2.6, 1.8, 1], ['V', 11, 1.3, 2.8, 2.2, 1.8, 1.4]],
};

const BUTTER = 0xe9dfc6, SAND = 0xbfab90;
/** A window of the cream house, with the hood of its shutter over it. */
const hooded = (f, u, y, o, k, wide = 1.5) => ({ pane: win(f, u - wide / 2, u + wide / 2, y + 0.92, y + 2.34, o + 0.04, k), hood: [f, u - wide / 2 - 0.2, u + wide / 2 + 0.2, y + 2.4, y + 2.75, o, o + 0.28, 0xd9cba9] });
const HOODS = [...[1, 2, 3].flatMap((k) => { const y = 1.2 + 3.3 * k; return [hooded('N', 5.3, y, 0.7, k), hooded('N', 14.1, y, 0.7, k), hooded('V', 5.3, y, 0.7, k, 1.8), hooded('V', 16.8, y, 0.7, k, 1.8)]; })];
const rolex = {
  name: 'odos-valaoritou rolex', at: AT, seed: 28995, levels: 5, gf: 4.5, fh: 3.3, back: 1, first: 9, paint: BUTTER, worn: 0.25,
  ring: [[136.5, -262.1, 2], [138.9, -258.5, 2], [142, -260.6, 2], [139.5, -264.2, 0], [149.8, -271.1, 1], [160.7, -254.9, 1], [139.5, -240.8, 0], [128.6, -256.8, 0]],
  frames: { N: { wall: 4 }, V: { wall: 5 } },
  storeys: { 4: [[19.52, 'blind']], 5: [[25.46, 'blind']] },
  plain: [['N', 0, 8.25, -0.8, 4.5, 0, SAND, 0], ['N', 8.25, null, -0.8, 4.5, 0, 0xece2ca, 0], ['V', 0, 8.3, -0.8, 4.5, 0, 0xe8e0cf, 0], ['V', 8.3, 13.1, -0.8, 4.5, 0, 0x4a443c, 0], ['V', 13.1, null, -0.8, 4.5, 0, SAND, 0]],
  panes: [
    ...HOODS.map((h) => h.pane), ...[1, 2, 3].flatMap((k) => { const y = 1.25 + 3.3 * k; return [french('N', 8.9, 10.5, y, y + 2.35, 0.04, k), french('N', 17.4, 18.7, y, y + 2.35, 0.04, k), french('V', 9.6, 12, y, y + 2.35, 0.04, k), ...(k > 1 ? [french('N', 1, 2.6, y, y + 2.35, 0.04, k), french('V', 21.6, 23.4, y, y + 2.35, 0.04, k), french('V', 0.8, 2, y, y + 2.35, 0.04, k)] : [])]; }),
    ['N', 2.2, 3.1, 0, 2.5, 0.04, DOOR], ['N', 8.7, 9.7, 0, 2.6, 0.04, SHOP, SMALL], ['N', 15.8, 16.85, 0, 2.6, 0.04, SHOP, SMALL], ['N', 17.7, 18.5, 0, 2.6, 0.04, DOOR],
    ['V', 1.4, 6, 0.25, 3.1, 0.04, BIG, CLOTHES, 1], ['V', 6.7, 7.5, 0.25, 3.1, 0.04, SHOP, CLOTHES], ['V', 9, 12.6, 0, 3, 0.04, BIG, SMALL, 1], ['V', 22.6, 23.5, 0, 2.6, 0.04, DOOR],
  ],
  boxes: [
    ...HOODS.map((h) => h.hood),
    ['N', 3.2, 7.4, 4.6, 14.4, 0, 0.7, BUTTER], ['N', 12, 16.2, 4.6, 14.4, 0, 0.7, BUTTER], ['V', 2.9, 7.7, 4.6, 14.4, 0, 0.7, BUTTER], ['V', 13.9, 19.7, 4.6, 14.4, 0, 0.7, BUTTER],
    // the first floor is closed up to the corner, and the balconies lie on it
    ['N', 0, 3.2, 4.6, 7.85, 0, 0.7, 0xe3d8bf], ['V', 19.7, 25.46, 4.6, 7.85, 0, 0.7, 0xe3d8bf], ['V', 0, 2.9, 4.6, 7.85, 0, 0.7, 0xe3d8bf],
    ['N', -0.9, 3.2, 10.9, 11.12, 0, 0.9, BUTTER], ['V', 19.7, 26.2, 10.9, 11.12, 0, 0.9, BUTTER], ['V', 0, 2.9, 10.9, 11.12, 0, 0.9, BUTTER],
    ...[1, 2, 3].flatMap((k) => { const y = 1.2 + 3.3 * k; return [['N', 7.4, 12, y - 0.1, y + 0.08, 0, 0.68, BUTTER], ['N', 16.2, 19.5, y - 0.1, y + 0.08, 0, 0.9, BUTTER], ['V', 7.7, 13.9, y - 0.1, y + 0.08, 0, 0.9, BUTTER]]; }),
    ['N', 3.55, 8.2, 0.75, 0.85, 0, 0.1, 0x6d5636], ['V', 13.3, 18.75, -0.4, 3.4, 0, 0.08, 0xb98a45], ['V', 8.3, 13.1, 3.1, 3.9, 0, 0.3, 0x1b1b1c], ['N', 12.75, 13.2, 2.75, 2.8, 0, 0.3, 0x8a6a2c],
  ],
  rails: [...[1, 2, 3].flatMap((k) => { const y = 1.28 + 3.3 * k; return [['N', 7.4, 12, y, 0.85, 0.66, 'bars', 0x24262a], ['N', 16.2, 19.5, y, 0.85, 0.88, 'bars', 0x24262a], ['V', 7.7, 13.9, y, 0.85, 0.88, 'bars', 0x24262a]]; }), ...[7.85, 11.12].flatMap((y, k) => [['N', -0.65, 3.2, y, 0.9, 0.65 + 0.2 * k, 'bars', 0x24262a], ['V', 19.7, 26.1, y, 0.9, 0.65 + 0.2 * k, 'bars', 0x24262a], ['V', 0, 2.9, y, 0.9, 0.65 + 0.2 * k, 'bars', 0x24262a]])],
  sweeps: [{ path: [['V', 0], ['V'], ['N', 19.5]], col: 0xe6e0d2, profile: [[0, 4.12], [1.4, 4.2], [1.4, 4.48], [0, 4.52]] }, { path: [['V', 0], ['V'], ['N', 19.5]], col: 0xe6dcc4, profile: [[0, 14.4], [1.35, 14.42], [1.35, 14.62], [0, 14.7]] }],
  boards: [
    ['N', 3.8, 5.8, 0.85, 2.4, 0.06, 'gold', 0.5], ['N', 6.15, 8, 0.85, 2.4, 0.06, 'gold', 0.5], ['N', 10.2, 12.6, 0.75, 2.6, 0.06, 'watches', 0.5], ['N', 13.45, 15.2, 0.1, 2.65, 0.06, 'niche', 0.5],
    ['N', 8.8, 12.3, 2.85, 3.45, 0.05, 'rolex'], ['N', 12.65, 13.3, 2.82, 3.47, 0.32, 'clock'], ['N', 13.9, 17.6, 3, 3.35, 0.05, 'sergakis'], ['N', 0.6, 1.9, 1.65, 1.95, 0.05, 'plaque'], ['N', 1.2, 2.5, 4.85, 5.2, 0.72, 'street'],
    ['V', 13.6, 18.5, 0.1, 3.2, 0.1, 'lit', 0.6], ['V', 19.1, 22, 0.75, 2.6, 0.06, 'gold', 0.5], ['V', 2, 5.4, 3.3, 3.8, 0.05, 'vuitton'], ['V', 8.9, 12.5, 3.25, 3.75, 0.32, 'vuittonlit', 0.4],
  ],
  pictures: {
    gold: rough(230, 180, jewels(4, '#8e7a55', '#efe6d2')), watches: rough(250, 190, jewels(6, '#1f5a41', '#e7dcc0')), lit: rough(440, 280, (g, w, h) => { jewels(31, '#8a6a3c', '#efe2c4')(g, w, h); (g.fillStyle = '#e9b765'); for (const x of [0, 0.32, 0.65, 0.985]) g.fillRect(w * x, 0, 7, h); (g.fillStyle = '#cfc5b0'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#6d6455'); for (let y = 4; y < h * 0.15; y += 7) g.fillRect(8, y, w - 16, 3); }),
    niche: rough(175, 250, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d99a3c'), f.addColorStop(0.55, '#7a4a1c'), f.addColorStop(1, '#3a2718'), (g.fillStyle = f), g.fillRect(0, 0, w, h); g.strokeStyle = '#f0c25e', g.lineWidth = 3; for (const x of [0.4, 0.5, 0.6]) g.beginPath(), g.moveTo(w * x, 0), g.quadraticCurveTo(w * x + 18, h * 0.2, w * 0.5, h * 0.42), g.stroke(); (g.fillStyle = '#eee6d8'), g.beginPath(), g.ellipse(w / 2, h * 0.5, w * 0.32, h * 0.1, 0, 0, Math.PI), g.fill(), g.fillRect(w * 0.44, h * 0.55, w * 0.12, h * 0.45), (g.fillStyle = '#d98a6a'); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.26 + 0.1 * k), h * 0.485, 7, 0, 7), g.fill(); }),
    rolex: [350, 60, (g, w, h) => {
      ground(g, w, h, '#ece2ca'), says(g, 'ROLEX', w / 2, h * 0.53, w * 0.56, 'didot', 52, '#1f6b4a');
      for (const x of [w * 0.09, w * 0.91]) { (g.fillStyle = '#c8952c'), g.beginPath(), g.moveTo(x - 12, h * 0.85); for (const [a, c] of [[-20, 0.36], [-10, 0.6], [-10, 0.22], [-3, 0.58], [0, 0.12], [3, 0.58], [10, 0.22], [10, 0.6], [20, 0.36], [12, 0.85]]) g.lineTo(x + a, h * c); g.fill(); }
    }],
    clock: [72, 72, (g, w, h) => { ground(g, w, h, '#ece2ca'), (g.fillStyle = '#b98d3a'), g.beginPath(), g.arc(w / 2, h / 2, 35, 0, 7), g.fill(), (g.fillStyle = '#f4f1e8'), g.beginPath(), g.arc(w / 2, h / 2, 28, 0, 7), g.fill(), (g.strokeStyle = '#26231e'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w / 2, h * 0.22), g.lineTo(w / 2, h / 2), g.lineTo(w * 0.68, h * 0.6), g.stroke(); }],
    sergakis: plate(400, 38, '#ece2ca', [['YANNIS  SERGAKIS', 0.54, 'didot', 27, '#2d2a26']]), plaque: plate(130, 30, '#d9c9ae', [['— — — — —', 0.5, 'thin', 14, '#6d5b42']]), street: plate(130, 35, '#1d4fa0', [['ΟΔΟΣ', 0.28, 'plain', 10, '#fff'], ['ΒΑΛΑΩΡΙΤΟΥ', 0.68, 'plain', 16, '#fff']]),
    vuitton: plate(330, 48, '#e8e0cf', [['LOUIS VUITTON', 0.54, 'plain', 34, '#1c1a18']]), vuittonlit: plate(330, 46, '#1b1b1c', [['LOUIS VUITTON', 0.54, 'plain', 26, '#f3efe6']]),
  },
  glows: [['N', 6, 1.2, 3, 2.6, 2, 1.2], ['N', 12.5, 1.2, 3.2, 2.6, 2.1, 1.3], ['V', 16, 1.3, 3.4, 2.8, 2, 1.1], ['V', 4, 1.2, 3, 2.4, 2, 1.4]], street: [['clear', 'N', 10, 1.5, 4, 'fence']],
};

const TAN = 0xb8a07c, BLACK = 0x17181a;
/** The windows of the tan house: white frames in the plain wall. */
const plainOnes = range(6).flatMap((k) => { const y = 6.35 + 3.1 * k; return [['W', 15.55, 17.2, y], ['V', 1, 2.7, y], ['V', 14.2, 16, y]]; });
const kandarakis = {
  name: 'odos-valaoritou kandarakis', at: AT, seed: 28998, levels: 7, gf: 5.4, fh: 3.1, back: 1, first: 1, paint: TAN, slab: [0.25, 0xcfc4ae], worn: 0.3,
  ring: [[168.8, -283, 2], [169.6, -281.7, 2], [175.2, -285.3, 2], [173.6, -287.6, 2], [177.9, -290.4, 0], [188.4, -274.2, 1], [165, -259, 1], [155.1, -274.2, 0]],
  frames: { W: { wall: 6 }, V: { wall: 5 } },
  storeys: { 6: [[0.6, 'blind'], [7.4, 'flats'], [14.2, 'flats'], [18.14, 'blind']], 5: [[3.8, 'blind'], [12.9, 'flats'], [17, 'blind'], [27.9, 'flats']] }, flats: { rail: 'ornate', iron: 0x2f3b33, cloth: false },
  plain: [['W', 0, 5.7, -0.8, 5.4, 0, 0xb9b1a4, 0], ['W', 5.7, 14.45, -0.8, 5.4, 0, 0xefece4, 0], ['W', 14.45, null, -0.8, 5.4, 0, 0xd8cdb9, 0], ['V', 0, 3.8, -0.8, 5.4, 0, 0xd8cdb9, 0], ['V', 3.8, 13.4, -0.8, 5.4, 0, BLACK, 0], ['V', 13.4, null, -0.8, 5.4, 0, 0xcabfab, 0]],
  panes: [
    ...plainOnes.map(([f, a, z, y], k) => win(f, a, z, y, y + 1.34, 0.05, 1 + Math.floor(k / 3))),
    ['W', 8.05, 9, 0.05, 2.85, 0.05, SHOP, SMALL], ['V', 4.5, 6, 0.1, 3, 0.05, SHOP, SMALL], ['V', 6.4, 9.2, 0.5, 3, 0.05, BIG, SMALL], ['V', 9.9, 11.3, 0.4, 3, 0.05, SHOP, SMALL], ['V', 11.6, 12.9, 0, 3, 0.05, SHOP, SMALL], ['V', 14.2, 16.4, 0, 3, 0.05, DOOR],
  ],
  boxes: [
    ...plainOnes.flatMap(([f, a, z, y]) => [[f, a - 0.12, z + 0.12, y - 0.14, y, 0, 0.14, 0xeeeade], [f, a - 0.1, a, y, y + 1.34, 0, 0.09, 0xeeeade], [f, z, z + 0.1, y, y + 1.34, 0, 0.09, 0xeeeade], [f, a - 0.1, z + 0.1, y + 1.34, y + 1.44, 0, 0.09, 0xeeeade]]),
    ['W', 0.15, 5.5, 3.5, 5.15, 0, 0.45, BLACK], ['W', 2.75, 3.3, -0.8, 3.5, 0, 0.3, 0x24463c], ['W', 14.45, 18.6, 5.1, 5.32, 0, 0.55, 0xd9d6cd], ['V', -0.5, 3.8, 5.1, 5.32, 0, 0.55, 0xd9d6cd],
    ['W', 6, 10.5, -0.4, 0.08, 0, 0.12, 0xe4dfd4], ['W', 10.62, 10.74, -0.4, 5.1, 0, 0.12, 0xcfc9bf], ['W', 6, 10.6, 5.05, 5.2, 0, 0.5, 0xa29a8c],
  ],
  cloths: [['V', 4, 9.4, 4.7, 1.2, 0.5, 0x1b2026]],
  boards: [
    ['W', 0.15, 5.5, 3.5, 5.15, 0.47, 'panels', 0.25], ['W', 0.2, 2.75, 0, 3.45, 0.05, 'left', 0.12], ['W', 3.3, 5.6, 0, 3.45, 0.05, 'right', 0.12], ['W', 2.9, 3.15, 0.9, 2.9, 0.32, 'down', 0.1],
    ['W', 6.1, 7.25, 0.75, 2.85, 0.05, 'case', 0.5], ['W', 9.02, 10.3, 0.2, 2.85, 0.05, 'case', 0.5], ['W', 7.65, 10.3, 3.1, 3.9, 0.08, 'name'], ['W', 7.5, 10.35, 4.2, 4.85, 0.05, 'dark'],
    ['W', 11.1, 13.7, 0.05, 3, 0.05, 'papered'], ['W', 11.2, 13.8, 3.9, 4.25, 0.05, 'grille'], ['W', 14.95, 17.7, 0, 3.5, 0.05, 'shutter'], ['W', 14.95, 17.7, 4, 4.7, 0.05, 'dark'], ['V', 0.6, 3.2, 0, 3.5, 0.05, 'shutter'], ['V', 0.6, 3.2, 4, 4.7, 0.05, 'dark'],
    ['V', 5.6, 8.4, 3.2, 3.75, 0.05, 'piguet', 0.2], ['V', 9.9, 13, 3.5, 4.2, 0.05, 'muller', 0.4],
  ],
  pictures: {
    panels: [540, 166, (g, w, h) => {
      ground(g, w, h, '#1a1a1c'); const c = w / 2, q = h / 4; (g.fillStyle = '#eeeeec'), g.fillRect(4, 4, c - 6, q - 4), g.fillRect(4, q + 3, c - 6, q - 5), g.fillRect(4, 2 * q + 1, c - 6, q - 5), g.fillRect(c + 2, q + 3, c - 6, q - 5), g.fillRect(c + 2, 2 * q + 1, c - 6, q - 5);
      says(g, 'ΚΑΦΕ - ΜΠΑΡ ΣΤΑΣΙΝΟΣ', c / 2, q * 0.55, c * 0.8, 'plain', 21, '#3a3a3c'), says(g, 'ΦΩΤΙΣΤΙΚΑ', c * 0.58, q * 1.5, c * 0.6, 'plain', 20, '#3a3a3c'), (g.fillStyle = '#e8d52e'), g.beginPath(), g.arc(c * 0.14, q * 1.5, 11, 0, 7), g.fill(), g.fillRect(c * 0.3, q * 1.8, c * 0.55, 5);
      for (const [x, y] of [[c * 0.14, q * 2.5], [c * 1.14, q * 1.5]]) { g.strokeStyle = '#c9a45a', g.lineWidth = 3; for (let k = 0; k < 9; k++) g.beginPath(), g.arc(x + 10 * Math.cos(k * 0.7), y + 10 * Math.sin(k * 0.7), 3, 0, 7), g.stroke(); says(g, 'KETSETZOGLOU', x + c * 0.45, y - 3, c * 0.6, 'thin', 19, '#b79a64'), says(g, 'EXCLUSIVE JEWELLERY', x + c * 0.45, y + 11, c * 0.5, 'plain', 8, '#b79a64'); }
      says(g, 'Menelaos', c * 1.55, q * 0.55, c * 0.6, 'brush', 30, '#e9e4d8'), says(g, 'ΣΤΕΦΑΝΑ ΓΑΜΟΥ', c * 1.6, q * 2.5, c * 0.6, 'plain', 20, '#4a4a4c', 400);
      g.strokeStyle = '#2a2a2c', g.lineWidth = 3; for (const x of [c * 1.12, c * 1.18]) g.beginPath(), g.moveTo(x, q * 2.75), g.bezierCurveTo(x - 22, q * 2.4, x - 10, q * 2.15, x, q * 2.4), g.bezierCurveTo(x + 10, q * 2.15, x + 22, q * 2.4, x, q * 2.75), g.stroke();
      for (const x of [c * 0.3, c * 1.1]) says(g, 'V²', x, q * 3.5, 60, 'didot', 34, '#d8b82e'), says(g, 'DEVELOPMENT', x + 88, q * 3.55, 110, 'thin', 14, '#e9e4d8');
    }],
    left: rough(190, 250, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#d8d4ca'), f.addColorStop(0.6, '#a8a399'), f.addColorStop(1, '#2a2826'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#6f6b62'), g.fillRect(0, h * 0.9, w, h * 0.1), (g.fillStyle = '#1d1d1f'), g.fillRect(w * 0.3, h * 0.25, w * 0.26, h * 0.42), (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.25, h * 0.36, w * 0.16, h * 0.28); }),
    right: rough(170, 250, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#191715'), f.addColorStop(0.45, '#4a443c'), f.addColorStop(1, '#d5d0c5'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) (g.fillStyle = '#ffdf9c'), g.beginPath(), g.arc(w * (0.12 + 0.07 * k), h * (0.12 + 0.05 * k), 4, 0, 7), g.fill(); (g.fillStyle = '#6a3b22'); for (const x of [0.62, 0.74, 0.86]) g.fillRect(w * x, h * 0.42, w * 0.08, h * 0.12); (g.fillStyle = '#2b2a28'), g.fillRect(w * 0.6, h * 0.62, w * 0.36, h * 0.12); }),
    down: [26, 200, (g, w, h) => { ground(g, w, h, '#17181a'), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'VALAORITOU', 0, 1, h * 0.8, 'thin', 17, '#e6e2d8'); }],
    case: rough(130, 230, (g, w, h) => { jewels(17, '#8a5328', '#f3f0ea')(g, w, h); (g.strokeStyle = '#8c4c22'), (g.lineWidth = 9), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#c9b08c'), g.fillRect(w * 0.3, h * 0.12, w * 0.42, 5); }),
    name: [270, 82, (g, w, h) => { ground(g, w, h, '#efece4'); for (const [d, col] of [[4, '#7d6a48'], [2, '#94773f'], [0, '#c89b4c']]) says(g, 'Kandarakis', w / 2 + d, h * 0.52 + d, w * 0.94, 'brush', 58, col); }],
    dark: [128, 32, (g, w, h) => { ground(g, w, h, '#26292b'), (g.fillStyle = 'rgba(170,185,190,.25)'), g.fillRect(0, h * 0.55, w, h * 0.25); }],
    papered: rough(180, 205, (g, w, h) => { ground(g, w, h, '#ccd8d0'); const r = dice(77); for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '150,165,158'},.25)`), g.fillRect(w * r(), h * r(), 6 + 40 * r(), 3 + 20 * r()); (g.fillStyle = '#5c6660'), g.fillRect(w * 0.62, 0, 2, h), g.fillRect(0, 0, w, 4); }),
    grille: rough(170, 24, roller('#dcd8cf', '#a5a198')), shutter: rough(180, 230, roller('#6d5d50', '#43372e')),
    piguet: plate(280, 54, '#17181a', [['AUDEMARS PIGUET', 0.54, 'didot', 28, '#b9b6ae']]), muller: plate(300, 68, '#17181a', [['FRANCK MULLER', 0.54, 'slab', 33, '#f0eee8']]),
  },
  glows: [['W', 8.3, 1.2, 3, 2.7, 2.1, 1.2], ['W', 4.4, 1, 2, 1.6, 1.3, 0.9], ['V', 8.5, 1.4, 3.2, 2.2, 1.8, 1.2]],
};

const CONCRETE = 0xcbbc94, LIGHT = 0xd8cba8, GLASSY = 0x24262a;
/** The two street sides of the bank: how long, and where its pillars and its groups of windows are. */
const SIDES = { W: { from: 3.4, to: 19.03, posts: [[3.5, 4.4], [10.9, 11.6], [18.1, 19.03]], bays: [[4.1, 10.8], [11.7, 18.9]] }, V: { from: 0, to: 19.19, posts: [[6.3, 7], [12.4, 13.1], [18.36, 19.19]], bays: [[0.15, 6.2], [6.8, 12.4], [12.9, 19.1]] } };
const sides = (f) => Object.entries(SIDES).flatMap(([s, d]) => f(s, d));
const eurobank = {
  name: 'odos-valaoritou eurobank', at: AT, seed: 24073, levels: 5, gf: 5.5, fh: 3.2, back: 0, first: 9, paint: CONCRETE,
  // the map leaves a notch at the crossing; the arcade goes on to its corner pillar
  ring: [[164.5, -224.3, 2], [158.5, -233.4, 2], [152.7, -229.6, 0], [148.3, -236.4, 1], [164.3, -247, 1], [174.8, -231.1, 0]],
  frames: { V: { wall: 3 }, W: { wall: 4 }, w: { wall: 4, from: [3.4, -3.5], to: [15.6, -3.5] }, side: { wall: 4, from: [3.4, 0], to: [3.4, -3.5] }, v: { wall: 3, from: [3.5, -3.5], to: [19.19, -3.5] }, end: { wall: 3, from: [19.19, -3.5], to: [19.19, 0] } },
  storeys: { 3: [[19.19, 'blind']], 4: [[19.05, 'blind']] },
  plain: [['W', 0, 3.4, -0.8, 5.5, 0, 0x55504a], ['w', 0, null, -0.5, 5.5, 0, CONCRETE], ['v', 0, null, -0.5, 5.5, 0, CONCRETE], ['side', 0, null, -0.5, 5.5, 0, 0x33312e], ['end', 0, null, -0.5, 5.5, 0, 0xbfb08a]],
  panes: [
    ...sides((s, d) => d.bays.flatMap(([a, z]) => [[s, a, z, 6.75, 9.2, 0.55, BAND, OFFICE, 2, 1], [s, a, z, 9.6, 11.8, 0.04, BAND, OFFICE, 2, 2], [s, a, z, 12.6, 14.6, 0.04, DEEP, OFFICE, 2, 3], [s, a, z, 15.8, 17.8, 0.04, DEEP, OFFICE, 2, 4]])),
    ['w', 0.9, 6.1, 3.6, 5.2, 0.04, BIG, OFFICE, 2], ['w', 6.8, 11.9, 3.6, 5.2, 0.04, BIG, OFFICE, 2], ['v', 0.3, 5.6, 3.6, 5.2, 0.04, BIG, OFFICE, 2], ['v', 6.3, 11.6, 3.6, 5.2, 0.04, BIG, OFFICE, 2],
    ['w', 1, 2.7, 0, 2.35, 0.04, DOOR], ['w', 3.1, 6.1, 0.4, 2.4, 0.04, BIG, OFFICE, 1], ['w', 6.8, 11.9, 0.4, 2.4, 0.04, BIG, OFFICE, 2], ['v', 0.3, 5.6, 0.4, 2.4, 0.04, BIG, OFFICE, 2], ['v', 6.3, 9.3, 0.4, 2.4, 0.04, BIG, OFFICE, 1], ['v', 9.8, 11.4, 0, 2.35, 0.04, DOOR], ['v', 12.6, 15.2, 0, 2.8, 0.04, SHOP, OFFICE],
    ['W', 1, 3.1, 0, 2.9, 0.04, SHOP, SMALL],
  ],
  boxes: [
    ...sides((s, d) => [
      ...d.posts.flatMap(([a, z]) => [[s, a, z, -0.8, 5.5, -0.75, 0.05, LIGHT], ...range(Math.round((z - a) / 0.22)).map((k) => [s, a + 0.06 + k * 0.22, a + 0.12 + k * 0.22, -0.4, 5.5, 0.05, 0.1, 0xa89a74])]),
      // a storey of windows that hangs over the arcade, a ledge with plants, and two rows of deep boxes
      ...d.bays.flatMap(([a, z]) => [[s, a - 0.1, z + 0.1, 5.5, 6.7, 0, 0.7, CONCRETE], [s, a - 0.05, z + 0.05, 6.7, 6.8, 0, 0.6, GLASSY], [s, a - 0.05, z + 0.05, 8.55, 8.68, 0, 0.6, GLASSY], [s, a - 0.1, a, 6.7, 8.7, 0, 0.7, CONCRETE], [s, z, z + 0.1, 6.7, 8.7, 0, 0.7, CONCRETE], ...[1, 2, 3].map((k) => [s, a + ((z - a) * k) / 4 - 0.05, a + ((z - a) * k) / 4 + 0.05, 6.8, 8.55, 0.5, 0.6, GLASSY]), [s, a - 0.1, z + 0.1, 8.68, 9.55, 0, 0.95, CONCRETE],
        ...[[11.45, 12.35], [14.75, 15.55], [17.95, 18.35]].map(([y, t]) => [s, a - 0.1, z + 0.1, y, t, 0, 1.15, CONCRETE]), ...[0, 0.5, 1].map((t) => [s, a + (z - a) * t - 0.12, a + (z - a) * t + 0.12, 12.35, 17.95, 0, 1.13, LIGHT])]),
      ...d.bays.slice(1).map(([a]) => [s, a - 0.55, a - 0.2, 5.5, 18.3, 0, 0.3, 0xa89a74]),
    ]),
    ['W', 3.2, 3.5, 5.5, 18.3, 0, 0.12, 0xa89a74], ['W', 3.4, 19.05, 5.2, 5.6, -0.35, 0.04, CONCRETE], ['V', 0, 19.19, 5.2, 5.6, -0.35, 0.04, CONCRETE],
    ['w', 0.6, 12.2, 2.5, 3.25, 0, 0.35, BLACK], ['v', 0, 11.9, 2.5, 3.25, 0, 0.35, BLACK], ['w', 0.6, 12.2, 2.44, 2.5, 0, 0.37, 0xc4202a], ['v', 0, 11.9, 2.44, 2.5, 0, 0.37, 0xc4202a],
    ['w', 6.15, 6.75, -0.5, 5.5, 0, 0.3, LIGHT], ['v', 5.65, 6.25, -0.5, 5.5, 0, 0.3, LIGHT], ['v', 11.65, 12.25, -0.5, 5.5, 0, 0.3, LIGHT],
    ...[4.6, 6.6, 8.6, 12.4, 14.4, 16.4].map((u) => ['W', u, u + 0.25, 5.2, 5.45, -3.4, -0.1, 0xb3a57f]), ...[4.4, 8.2, 10, 14, 16].map((u) => ['V', u, u + 0.25, 5.2, 5.45, -3.4, -0.1, 0xb3a57f]),
    ['W', 0, 3.4, 5.1, 5.5, 0, 0.15, 0xb3a57f],
  ],
  rounds: [['W', 0.55, 0.15, 0.32, -0.6, 5.1, 0xb09c84]],
  floors: [['W', [[3.4, 0], [19.05, 0], [19.05, -3.5], [3.4, -3.5]], 5.47, false, 0xc9c5b8], ['V', [[3.5, 0], [19.19, 0], [19.19, -3.5], [3.5, -3.5]], 5.46, false, 0xc9c5b8]],
  boards: [
    ['w', 8.6, 10.4, 2.65, 3.1, 0.38, 'eurobank', 0.9], ['v', 1.6, 3.4, 2.65, 3.1, 0.38, 'eurobank', 0.9], ['v', 9.6, 11.4, 2.65, 3.1, 0.38, 'eurobank', 0.9], ['v', 6.5, 7.1, 2.6, 3.2, 0.38, 'mark', 0.8], ['w', 11.4, 12, 2.6, 3.2, 0.38, 'mark', 0.8],
    ['w', 3.9, 4.9, 0.8, 1.9, 0.06, 'pane', 0.15], ['side', 0.5, 3.1, 0, 3, 0.05, 'black', 0.05], ['W', 18.25, 18.9, 2.85, 3.15, 0.12, 'street'], ['W', 1, 3.1, 3.1, 4.4, 0.05, 'black', 0],
  ],
  pictures: {
    eurobank: plate(190, 48, '#17181a', [['EUROBANK', 0.54, 'plain', 32, '#ffffff']]),
    mark: [64, 64, (g, w, h) => { ground(g, w, h, '#17181a'), (g.strokeStyle = '#e0252f'), (g.lineWidth = 8), g.beginPath(), g.moveTo(14, 48), g.lineTo(32, 14), g.lineTo(50, 48), g.moveTo(24, 48), g.lineTo(38, 40), g.stroke(); }],
    pane: rough(100, 110, (g, w, h) => { ground(g, w, h, '#4b4f50'), (g.strokeStyle = '#d8323a'), (g.lineWidth = 12), g.beginPath(), g.moveTo(16, 74), g.lineTo(44, 20), g.lineTo(74, 74), g.moveTo(36, 74), g.lineTo(60, 60), g.stroke(); }),
    black: rough(130, 150, (g, w, h) => { ground(g, w, h, '#1c1b1b'), (g.strokeStyle = '#8b8577'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w / 2, h * 0.3, w * 0.3, h * 0.1, 0, 0, 7), g.stroke(); }),
    street: plate(90, 40, '#1d4fa0', [['ΟΔΟΣ', 0.28, 'plain', 10, '#fff'], ['ΒΑΛΑΩΡΙΤΟΥ', 0.68, 'plain', 14, '#fff']]),
  },
  glows: [['w', 3.5, 1.5, 3.8, 2.6, 2.3, 1.7], ['w', 9.5, 1.5, 3.8, 2.6, 2.3, 1.7], ['v', 6, 1.5, 4, 2.6, 2.3, 1.7]],
  street: [['scooter', 'W', 6.4, 0.5, 70], ['scooter', 'W', 7.6, 0.55, 60], ['scooter', 'W', 9.3, 0.5, 80], ['scooter', 'W', 13.2, 0.5, 110], ['cabinet', 'W', 1.9, 0.9], ['bollard', 'W', 5, 1.4], ['bollard', 'W', 8, 1.4], ['bollard', 'W', 11, 1.4], ['bollard', 'W', 14, 1.4]],
};

const RENDER = 0xa1927c, JOINT = 0xb9ab93, COAL = 0x2a2c2f, MARBLE = 0xcfc2ac;
/** The windows of the old corner house in their white frames, by front: u of the middle, half as wide. */
const OLD = { W: [[3.4, 1], [7.4, 1], [13.6, 1.3], [17.6, 1.2]], V: [[2.6, 1.1], [7.6, 1.1], [12.2, 1.1]] };
const olds = Object.entries(OLD).flatMap(([f, l]) => l.flatMap(([u, h]) => range(5).map((k) => [f, u, h, 5.75 + 3.15 * k, k + 1])));
const iwc = {
  name: 'odos-valaoritou iwc', at: AT, seed: 1313, levels: 7, gf: 5, fh: 3.15, back: 1, first: 9, paint: RENDER, worn: 0.5,
  // the corner is round in truth: it is cut wider than on the map, and the balconies go round it
  ring: [[174.58, -254.49, 1], [187.6, -262.9, 0], [201.2, -242, 0], [184.2, -231.1, 1], [172.49, -249.22, 1]],
  frames: { V: { wall: 0 }, W: { wall: 3 }, C: { wall: 4 } },
  storeys: { 0: [[15.5, 'blind']], 3: [[21.57, 'blind']], 4: [[5.67, 'blind']] },
  plain: [['C', 0, null, -0.8, 5, 0, COAL, 0], ['W', 0, 9.75, -0.8, 5, 0, COAL, 0], ['W', 9.75, 17.6, -0.8, 5, 0, MARBLE, 0], ['W', 17.6, null, -0.8, 5, 0, BLACK, 0], ['V', 11.9, null, -0.8, 5, 0, COAL, 0], ['V', 6.4, 11.9, -0.8, 5, 0, 0xe2ddd2, 0], ['V', 0, 6.4, -0.8, 5, 0, 0x8c8780, 0]],
  panes: [
    ...olds.map(([f, u, h, y, k], n) => win(f, u - h, u + h, y, y + 1.36, 0.05 + 0.02 * (Math.floor(n / 5) % 2), k)), ...range(5).map((k) => french('C', 1.5, 4.17, 5.05 + 3.15 * k, 7.4 + 3.15 * k, 0.05, k + 1)),
    ['C', 2, 3.67, 0.05, 2.75, 0.1, DOOR], ['W', 11.65, 12.6, 0.1, 2.75, 0.05, DOOR], ['W', 18, 19.2, 0.05, 3, 0.05, SHOP, SMALL], ['V', 7.2, 11.2, 0.4, 3, 0.05, BIG, SMALL, 3], ['V', 0.8, 5.4, 0.3, 3, 0.05, BIG, CLOTHES, 2],
  ],
  boxes: [
    ...olds.flatMap(([f, u, h, y]) => [[f, u - h - 0.12, u + h + 0.12, y - 0.16, y, 0, 0.26, 0xe3ddcf], [f, u - h - 0.1, u - h, y, y + 1.36, 0, 0.14, 0xe3ddcf], [f, u + h, u + h + 0.1, y, y + 1.36, 0, 0.14, 0xe3ddcf], [f, u - h - 0.1, u + h + 0.1, y + 1.36, y + 1.46, 0, 0.14, 0xe3ddcf]]),
    // strips of ashlar between the windows
    ...[1.3, 5.4].map((u) => ['W', u, u + 0.85, 5, 20.7, 0, 0.05, JOINT]), ['V', 4.7, 5.5, 5, 20.7, 0, 0.05, JOINT], ['V', 9.6, 10.4, 5, 20.7, 0, 0.05, JOINT],
    ['C', 1.15, 4.52, -0.6, 3.95, 0, 0.06, 0xd9c6a8], ['C', 1.85, 3.82, 2.75, 2.85, 0, 0.14, BLACK], ['C', 1.85, 2, -0.4, 2.85, 0, 0.14, BLACK], ['C', 3.67, 3.82, -0.4, 2.85, 0, 0.14, BLACK],
    ['W', 9.7, 10, -0.6, 4.4, 0, 0.12, 0xd9d6cf], ['W', 9.75, 17.6, 3.75, 4.5, 0, 0.06, 0x6d5d50], ['W', 11.35, 11.65, -0.5, 3.1, 0, 0.12, 0xe0d5c0], ['W', 12.6, 12.9, -0.5, 3.1, 0, 0.12, 0xe0d5c0], ['W', 11.35, 12.9, 2.75, 3.1, 0, 0.12, 0xe0d5c0], ['W', 11.1, 13.1, -0.8, 0.1, 0, 0.35, 0xe6e2d9],
    ['W', 13.75, 17.35, 2.75, 3.25, 0, 0.4, 0xe9e5da], ['W', 19.5, 20.7, -0.5, 3.6, 0, 0.08, 0xb9201f],
    ['V', 6.6, 11.8, 3, 3.8, 0, 0.08, 0x5a2522], ...[7.05, 8.45, 9.8, 11.15].map((u) => ['V', u, u + 0.14, 0, 3, 0, 0.14, 0xeeeae0]), ['V', 7.05, 11.29, 2.25, 2.37, 0, 0.13, 0xeeeae0],
    ...[['W', 1.1], ['V', 13.9]].map(([f, u]) => [f, u, u + 0.12, 3.2, 3.75, 0.1, 1, BLACK]),
  ],
  // balconies like the segment of a drum
  rounds: range(5).flatMap((k) => { const y = 4.85 + 3.15 * k, more = k ? 0 : 0.02; return [['C', 2.83, -1.7, 3.25, y + more, y + 0.22, 0xd6cab2, -58, 58], ['C', 2.83, -1.7, 3.2, y + 0.22, y + 0.95, k > 2 ? RENDER : 0xc4b79d, -57, 57]]; }),
  sweeps: [{ path: [['V', 0], ['V'], ['C'], ['W', 21.57]], col: 0xe9e6dd, profile: [[0, 4.38], [1.2, 4.5], [1.35, 4.6], [1.35, 4.85], [0, 4.98]] }, { path: [['V', 0], ['V'], ['C'], ['W', 21.57]], col: 0xcbbfa8, profile: [[0, 20.5], [0.6, 20.55], [0.6, 20.8], [0, 20.85]] }],
  boards: [
    ['C', 1.75, 3.92, 3, 3.75, 0.08, 'portal', 0.5], ['C', 2.35, 3.3, 0.9, 2.1, 0.12, 'screen', 0.5], ['C', 0.2, 1, 0.7, 3.3, 0.05, 'shelf', 0.5], ['C', 4.67, 5.47, 0.7, 3.3, 0.05, 'shelf', 0.5],
    ['W', 0.35, 1.6, 0.7, 3.55, 0.05, 'shelf', 0.5], ['W', 2.3, 5.05, 0.7, 3.55, 0.05, 'watch', 0.4], ['W', 5.85, 8.65, 0.7, 3.55, 0.05, 'shelf', 0.5], ['W', 8.8, 9.6, 1.6, 2, 0.05, 'small', 0.6], ['V', 12.6, 14.9, 0.7, 3.4, 0.05, 'shelf', 0.5],
    ['W', 13.75, 17.35, 2.77, 3.23, 0.42, 'gold', 0.15], ['W', 13.95, 17.15, 0.3, 2.7, 0.05, 'jewels', 0.5], ['W', 17.8, 19.4, 3.15, 3.7, 0.06, 'dim', 0.1], ['W', 19.55, 20.65, 1, 3.3, 0.1, 'vent'],
  ],
  pictures: {
    portal: plate(210, 72, '#d9c6a8', [['IWC', 0.36, 'didot', 44, '#1d1c1a'], ['SCHAFFHAUSEN', 0.8, 'plain', 15, '#1d1c1a']]), small: plate(96, 48, '#2a2c2f', [['IWC', 0.38, 'didot', 30, '#f1ece0'], ['SCHAFFHAUSEN', 0.8, 'plain', 10, '#f1ece0']]),
    screen: [96, 120, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#dfe8ee'), f.addColorStop(1, '#7f97a8'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#26364a'), g.beginPath(), g.arc(w / 2, h / 2, 24, 0, 7), g.fill(), g.fillRect(w * 0.38, 12, w * 0.24, 30), g.fillRect(w * 0.38, h - 42, w * 0.24, 30), (g.strokeStyle = '#e9eef2'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h / 2, 18, 0, 7), g.stroke(); }],
    shelf: rough(230, 235, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a8652c'), f.addColorStop(0.35, '#5c3a20'), f.addColorStop(1, '#17120f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let y = 4; y < h * 0.3; y += 11) (g.fillStyle = '#d99a52'), g.fillRect(0, y, w, 5); (g.fillStyle = '#ffe2a8'), g.beginPath(), g.ellipse(w * 0.5, h * 0.38, w * 0.2, 9, 0, 0, 7), g.fill(), (g.fillStyle = '#c9b08a'); for (const x of [0.12, 0.42, 0.7]) g.fillRect(w * x, h * 0.72, w * 0.18, h * 0.05), g.fillRect(w * (x + 0.05), h * 0.62, w * 0.06, h * 0.1); }),
    watch: rough(280, 290, (g, w, h) => {
      ground(g, w, h, '#15171c'), (g.strokeStyle = '#7f8b93'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10), g.translate(w / 2, h * 0.52), g.rotate(-0.5);
      (g.fillStyle = '#23304f'), g.beginPath(), g.moveTo(-34, -120), g.lineTo(34, -120), g.lineTo(46, -50), g.lineTo(46, 50), g.lineTo(34, 120), g.lineTo(-34, 120), g.lineTo(-46, 50), g.lineTo(-46, -50), g.fill(), (g.fillStyle = '#aeb6bc'), g.fillRect(62, -12, 24, 24);
      for (const [r, col] of [[72, '#c3c9ce'], [64, '#5e676e'], [59, '#16213d']]) (g.fillStyle = col), g.beginPath(), g.arc(0, 0, r, 0, 7), g.fill();
      (g.strokeStyle = '#e8ebee'), (g.lineWidth = 3); for (let k = 0; k < 12; k++) g.beginPath(), g.moveTo(50 * Math.cos(k * 0.5236), 50 * Math.sin(k * 0.5236)), g.lineTo(56 * Math.cos(k * 0.5236), 56 * Math.sin(k * 0.5236)), g.stroke();
      g.lineWidth = 2; for (const [x, y] of [[0, -27], [27, 0], [0, 27], [-27, 0]]) g.beginPath(), g.arc(x, y, 14, 0, 7), g.stroke();
      (g.lineWidth = 4), g.beginPath(), g.moveTo(-34, -24), g.lineTo(0, 0), g.lineTo(14, -46), g.stroke();
    }),
    gold: rough(360, 46, (g, w, h) => { ground(g, w, h, '#e9e5da'), (g.fillStyle = '#a89c84'), g.fillRect(0, 8, w, 2), g.fillRect(0, h - 10, w, 2), says(g, 'ΛΕΡΜΙΤΖΑΚΗΣ', w * 0.55, h * 0.53, w * 0.5, 'didot', 29, '#a98238'); }),
    jewels: rough(310, 235, jewels(41, '#5a4c34', '#efe8d8')), dim: plate(150, 52, '#17181a', [['OROMERA', 0.62, 'thin', 20, '#a08a5c']]), vent: rough(100, 210, (g, w, h) => { ground(g, w, h, '#b9201f'), (g.fillStyle = '#3b3e40'), g.fillRect(12, 8, w - 24, h * 0.62), (g.fillStyle = '#777c7e'); for (let y = 14; y < h * 0.6; y += 9) g.fillRect(16, y, w - 32, 3); (g.fillStyle = '#e0302c'), g.beginPath(), g.moveTo(w * 0.3, h * 0.45), g.lineTo(w * 0.7, h * 0.45), g.lineTo(w * 0.5, h * 0.62), g.fill(); }),
  },
  glows: [['C', 2.8, 1.4, 3.4, 3, 2.4, 1.5], ['W', 7, 1.2, 3, 2.8, 2, 1.1], ['W', 15.5, 1.2, 2.8, 2.6, 2.3, 1.5], ['V', 13.7, 1.2, 2.6, 2.8, 2, 1.1]],
};

const papers = (seed) => (g, w, h) => { ground(g, w, h, '#4a453e'); const r = dice(seed); for (let y = 3; y < h - 20; y += 27) for (let x = 3; x < w - 14; x += 21) (g.fillStyle = ['#e8e4da', '#d9c9a0', '#c4d2da', '#e6c9c4', '#efece6'][Math.floor(5 * r())]), g.fillRect(x, y, 18, 24), (g.fillStyle = ['#8c2430', '#22324a', '#3b3b3b', '#b0782a'][Math.floor(4 * r())]), g.fillRect(x + 2, y + 2, 14, 4), (g.fillStyle = 'rgba(60,60,60,.35)'), g.fillRect(x + 2, y + 9, 14, 11); };
const kiosk = {
  name: 'odos-valaoritou kiosk', at: AT, seed: 22617, levels: 1, gf: 2.75, fh: 3, back: 0, first: 9, paint: 0xcfc8ba,
  ring: [[165.4, -258.5, 1], [167.2, -256, 1], [164.5, -254.1, 1], [162.7, -256.7, 1]],
  frames: { S: { wall: 1 }, E: { wall: 0 }, W: { wall: 2 }, N: { wall: 3 } }, storeys: { 0: [[3.08, 'blind']], 1: [[3.3, 'blind']], 2: [[3.16, 'blind']], 3: [[3.24, 'blind']] },
  plain: ['S', 'E', 'W', 'N'].map((f) => [f, 0, null, -0.8, 2.75, 0, 0xb9b0a0]), panes: [],
  sweeps: [{ path: [['E', 0], ['E'], ['N'], ['W'], ['S']], col: 0xd9d4c8, profile: [[0, 2.35], [0.75, 2.3], [0.75, 2.72], [0, 2.8]] }],
  boards: [['W', 0.15, 0.95, 0.1, 2.25, 0.04, 'papers', 0.15], ['W', 2.2, 3, 0.1, 2.25, 0.04, 'papers', 0.15], ['W', 1, 2.15, 0.9, 2.2, 0.04, 'hatch', 0.6], ['W', 1, 2.15, 0.1, 0.88, 0.05, 'papers', 0.1], ['N', 0.15, 3.05, 0.1, 2.25, 0.04, 'papers', 0.1], ['S', 0.15, 3.1, 0.1, 2.25, 0.04, 'papers', 0.1], ['E', 0.15, 2.9, 0.1, 2.25, 0.04, 'papers', 0.1], ...['W', 'N', 'S'].map((f) => [f, 0.1, 3, 2.36, 2.66, 0.78, 'press', 0.2])],
  pictures: { papers: rough(170, 190, papers(19)), hatch: [120, 135, (g, w, h) => { ground(g, w, h, '#e2a548'); const r = dice(5); for (let y = 8; y < h * 0.7; y += 16) for (let x = 4; x < w; x += 11) (g.fillStyle = ['#c43a2e', '#f0ead8', '#2f6d9a', '#3f8a4e', '#d9c12e'][Math.floor(5 * r())]), g.fillRect(x, y, 9, 13); (g.fillStyle = '#6a4a28'), g.fillRect(0, h * 0.75, w, h * 0.25); }], press: plate(300, 31, '#d5cfbf', [['εφημερίδες - journaux', 0.52, 'plain', 21, '#4a4640']]) },
  glows: [['W', 1.6, 0.9, 2.4, 2.6, 2.1, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 28989: truman, 28986: achille, 28973: jimmys, 28996: kouzina, 28995: rolex, 28998: kandarakis, 22617: kiosk }, '18_26': { 24073: eurobank, 1313: iwc } };
