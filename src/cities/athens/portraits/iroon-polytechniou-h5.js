// Ηρώων Πολυτεχνείου in Piraeus, the yellow pawnbrokers' corner. Measured on Mapillary 690081389131177, 126692230026238, 563363372218048 and 1234378060479342 (all October 2022).
// The photos stand some 3 m off along the avenue against the map: the metres here are fitted to the ends of the map's walls, which the whole row of shops fills exactly.
import { type } from '../../../world/letters.js';
import { ground, says } from './draw.js';

const AT = [-7584, 3407];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const YELLOW = '#dfa014', BLUE = '#2583ab', NAVY = '#23365c';
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
const ribs = (g, w, h, step, col) => { g.fillStyle = col; for (let x = step / 2; x < w; x += step) g.fillRect(x, 0, 2, h); };
/** Metres from the left and from the pavement, for a picture `wide` by `high` metres. */
const metres = (g, w, h, wide, high) => {
  const m = w / wide, n = h / high;
  return { m, h, box: (a, b, y0, y1, col) => ((g.fillStyle = col), g.fillRect(a * m, h - y1 * n, (b - a) * m, (y1 - y0) * n)), slat: (a, b, y0, y1, col, dark) => slats(g, a * m, h - y1 * n, (b - a) * m, (y1 - y0) * n, col, dark), text: (t, u, y, a, size, col, face = 'plain', weight = 700) => says(g, t, u * m, h - y * n, a * m, face, size * n, col, weight) };
};
const logo = (g, x, y, w, h) => {
  (g.fillStyle = '#e9ebe8'), g.beginPath(), g.roundRect(x, y, w, h, h * 0.2), g.fill(), (g.fillStyle = NAVY), g.beginPath(), g.roundRect(x + h * 0.08, y + h * 0.08, w - h * 0.16, h * 0.84, h * 0.16), g.fill();
  g.font = type('plain', h * 0.62, 800); const a = g.measureText('Gold').width, b = g.measureText('Buyers').width, k = Math.min(1, (w * 0.88) / (a + b)), left = x + (w - (a + b) * k) / 2;
  says(g, 'Gold', left + (a * k) / 2, y + h * 0.53, a * k, 'plain', h * 0.62, '#efae24', 800), says(g, 'Buyers', left + (a + b / 2) * k, y + h * 0.53, b * k, 'plain', h * 0.62, '#f2f2ee', 800);
};
const sign = (g, w, h) => logo(g, 0, 0, w, h);
const cladding = (g, w, h) => { ground(g, w, h, YELLOW), ribs(g, w, h, 12, '#c48a10'); };
const poster = (g, q, a, b) => {
  const { m, h, box, text } = q, r = dice(7), n = h / 3.8, mid = (a + b) / 2, wide = b - a;
  box(a, b, 0.7, 2.7, '#e9e2d2'), box(a, b, 2.7, 3.15, '#4a4468'), text('Εξασφαλίστε μετρητά', mid, 3.02, wide * 0.9, 0.15, '#eee'), text('άμεσα...', mid, 2.83, wide * 0.5, 0.15, '#eee'), text('Η αξία τους; Κέρδος σας!', mid, 2.57, wide * 0.9, 0.13, '#5c4a35');
  for (let k = 0; k < 42; k++) (g.strokeStyle = ['#b8742c', '#8d4f1f', '#dda451'][k % 3]), (g.lineWidth = 2), g.beginPath(), g.ellipse((mid + (r() - 0.5) * wide * 0.6) * m, h - (1.75 + (r() - 0.5) * 0.75) * n, (0.1 + 0.12 * r()) * m, (0.04 + 0.06 * r()) * n, r() * 3, 0, 7), g.stroke();
  box(a, b, 0.7, 0.95, '#dfa93c'), logo(g, (mid - wide * 0.4) * m, h - 1.22 * n, wide * 0.8 * m, 0.24 * n);
};
const badge = (g, q, u, y) => { const { h } = q, n = h / 3.8; (g.fillStyle = '#eceae2'), g.beginPath(), g.arc(u * q.m, h - y * n, 0.17 * n, 0, 7), g.fill(), (g.fillStyle = '#33343a'); for (const [x, z] of [[-0.06, 0.03], [0.06, 0.03], [0, -0.07]]) g.beginPath(), g.arc((u + x) * q.m, h - (y + z) * n, 0.045 * n, 0, 7), g.fill(); };
function front(g, w, h) {
  ground(g, w, h, YELLOW); const q = metres(g, w, h, 5.7, 3.8), { box, slat, text } = q;
  box(4.7, 5.7, 0, 3.1, BLUE), poster(g, q, 0.6, 2), slat(2.4, 4.7, 0.2, 2.7, '#2a78a6', '#1d5c84'), box(2.4, 4.7, 0.2, 0.28, '#1a4d70');
  box(2.05, 5.2, 2.68, 3.22, '#c99a4a'), text('Ελάτε να ενεχυριάσετε τα', 3.62, 3.08, 3, 0.22, '#3d3020'), text('πολύτιμα αντικείμενά σας!!!', 3.62, 2.82, 3, 0.22, '#3d3020');
  logo(g, 2.2 * q.m, h - 3.68 * (h / 3.8), 1.6 * q.m, 0.38 * (h / 3.8)), badge(g, q, 0.5, 3.45), badge(g, q, 5.25, 3.45);
}
function flank(g, w, h) {
  ground(g, w, h, YELLOW); const q = metres(g, w, h, 8.9, 3.8), { box, slat, text } = q;
  box(0, 4.75, 0, 3, BLUE), box(1.4, 4.5, 2.3, 2.8, '#c99a4a'), text('Ελάτε να ενεχυριάσετε τα', 2.95, 2.66, 2.9, 0.2, '#3d3020'), text('πολύτιμα αντικείμενά σας', 2.95, 2.43, 2.9, 0.2, '#3d3020');
  for (let k = 0; k < 4; k++) { const a = 1.35 + 0.82 * k; box(a, a + 0.68, 1.1, 2.15, '#e0cfa4'), box(a + 0.06, a + 0.62, 1.8, 2.08, '#4a4468'), box(a + 0.1, a + 0.58, 1.35, 1.7, '#a8703a'), box(a, a + 0.68, 1.1, 1.24, '#d99b1f'); }
  slat(4.8, 7, 0.1, 2.75, '#2a78a6', '#1d5c84'), poster(g, q, 7.2, 8.6), text('THE PAWNBROKERS', 4.6, 3.42, 1.9, 0.2, '#4a3a16');
  logo(g, 6.1 * q.m, h - 3.65 * (h / 3.8), 1.7 * q.m, 0.38 * (h / 3.8)), badge(g, q, 2.9, 3.42), badge(g, q, 8.6, 3.42);
}
function posters(g, w, h) { // the closed shop next door: a shutter and a pane full of bills
  ground(g, w, h, '#cdbfa6'); const { box, slat } = metres(g, w, h, 5.5, 3.4), r = dice(5);
  slat(0.5, 2.1, 0, 3, '#2b2a2b', '#151516'), box(2.6, 5, 0.1, 3, '#8b8780'), box(2.68, 4.92, 0.16, 2.95, '#22252a');
  for (let k = 0; k < 24; k++) { const a = 2.75 + 0.35 * (k % 6), y = 1.05 + 0.42 * Math.floor(k / 6) + 0.08 * r(); if (r() > 0.14) box(a, a + 0.27, y, y + 0.37, ['#a83a48', '#d8d4ca', '#8c4a72', '#4f6f86', '#c9b9a0', '#6d2530'][Math.floor(r() * 6)]); }
  box(3.76, 3.82, 0.1, 3, '#9a968e'), box(0, 5.5, 0, 0.1, '#6b655a');
}
function clothes(g, w, h) {
  ground(g, w, h, '#2a2a2c'); const { box, slat, m } = metres(g, w, h, 5.2, 4.2), n = h / 4.2, r = dice(9);
  slat(0, 5.2, 3.3, 4.2, '#4a4c50', '#37393c'), box(0.15, 1.5, 0.1, 2.7, '#17191d'), slat(0.15, 1.5, 0.1, 1, '#8b8d8c', '#6b6d6d'), box(1.6, 3.1, 0.1, 2.7, '#3b4148'), box(3.3, 5.1, 0.45, 2.8, '#20242a');
  for (let k = 0; k < 9; k++) box(1.72 + 0.15 * k, 1.8 + 0.15 * k, 0.6, 1.5 + 0.5 * r(), ['#6e6a72', '#8b8f96', '#3d4b66'][k % 3]);
  for (const u of [3.75, 4.55]) box(u - 0.16, u + 0.16, 1.2, 1.95, u < 4 ? '#94343c' : '#c9c4b8'), box(u - 0.12, u + 0.12, 0.55, 1.2, '#2f3a52');
  (g.strokeStyle = 'rgba(160,165,165,.5)'), (g.lineWidth = 1), g.beginPath(); for (let u = 0.15; u < 1.5; u += 0.12) g.moveTo(u * m, h - 2.7 * n), g.lineTo(u * m, h - n); g.stroke();
}
const magenta = (g, w, h) => { // the last letter cannot be told for certain, so it is only a stroke
  ground(g, w, h, '#a3125c'), says(g, 'Man', w * 0.42, h * 0.5, w * 0.6, 'brush', h * 0.72, '#f0dfe6'); (g.strokeStyle = '#f0dfe6'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.7, h * 0.4), g.quadraticCurveTo(w * 0.72, h * 0.66, w * 0.8, h * 0.42), g.quadraticCurveTo(w * 0.8, h * 0.95, w * 0.68, h * 0.84), g.stroke();
};
function sheds(g, w, h) {
  ground(g, w, h, '#77756f'); const { box, slat } = metres(g, w, h, 9, 4.3);
  box(0.4, 5.1, 0, 3.6, '#b3aa78'), slat(1.6, 3.7, 0, 3, '#b9b4a6', '#98948a'), box(0.5, 3.4, 3.65, 4.2, '#34302f'), box(0.8, 3, 3.85, 4, '#7c7672'), box(5.1, 7.3, 0, 3.6, '#1d1c1d'), box(5.3, 6.1, 0, 2.6, '#33363a'), box(6.25, 7.1, 0.5, 2.6, '#2b3036'), box(7.4, 8.9, 0, 4.3, '#85827b');
}
function zigzag(g, w, h) {
  ground(g, w, h, '#1b191a'); const { box, m } = metres(g, w, h, 4, 4.3), n = h / 4.3;
  for (const [a, b, way] of [[0, 1, 1], [3, 4, 1]]) {
    g.save(), g.beginPath(), g.rect(a * m, h - 3.6 * n, (b - a) * m, 3.6 * n), g.clip(), (g.fillStyle = '#b99a90');
    for (let y = -1; y < 4.6; y += 0.8) g.beginPath(), g.moveTo(a * m, h - (y + way) * n), g.lineTo(b * m, h - y * n), g.lineTo(b * m, h - (y + 0.4) * n), g.lineTo(a * m, h - (y + 0.4 + way) * n), g.fill();
    g.restore();
  }
  box(1.1, 2.9, 0.1, 2.9, '#2c3035'), box(1.95, 2.02, 0.1, 2.9, '#6a6560'), box(0.6, 2.8, 3.8, 4.25, '#2e2523'), (g.strokeStyle = '#b8a596'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo((0.95 + 0.27 * k) * m, h - 3.92 * n), g.lineTo((1.05 + 0.27 * k) * m, h - 4.12 * n), g.lineTo((1.14 + 0.27 * k) * m, h - 3.94 * n); g.stroke();
}
const tin = (rust, scrawl) => (g, w, h) => {
  ground(g, w, h, '#aaa69c'), ribs(g, w, h, 11, '#89857c'); const r = dice(rust);
  for (let k = 0; k < 30; k++) { const x = w * r(), y = r() < 0.6 ? 0 : h * r() * 0.6, d = h * (0.15 + 0.6 * r()), f = g.createLinearGradient(0, y, 0, y + d); f.addColorStop(0, 'rgba(122,78,48,.5)'), f.addColorStop(1, 'rgba(122,78,48,0)'), (g.fillStyle = f), g.fillRect(x, y, 3 + 9 * r(), d); }
  if (scrawl) { (g.fillStyle = '#c9c8c4'), g.fillRect(0, h * 0.12, w * 0.45, h * 0.88), (g.strokeStyle = '#4b4c50'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.08, h * 0.8); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * 0.42 * r(), h * (0.2 + 0.7 * r()), w * (0.05 + 0.36 * r()), h * (0.25 + 0.6 * r())); g.stroke(); }
};
const wood = (g, w, h) => { ground(g, w, h, '#40302a'), (g.fillStyle = '#2a1f1c'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); };
const shield = (g, w, h) => { ground(g, w, h, '#57504e'), (g.strokeStyle = '#8f979c'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.17, h * 0.3, 0, 0, 7), g.stroke(), (g.fillStyle = '#7f898f'), g.beginPath(), g.ellipse(w / 2, h * 0.47, w * 0.1, h * 0.18, 0.5, 0, 7), g.fill(); };
const fans = (g, w, h) => { ground(g, w, h, '#bdbab0'); for (const x of [0.27, 0.75]) (g.fillStyle = '#4a4a48'), g.beginPath(), g.arc(w * x, h / 2, h * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#8d8c86'), (g.lineWidth = 2), g.beginPath(), g.arc(w * x, h / 2, h * 0.2, 0, 7), g.stroke(); (g.fillStyle = '#77756e'), g.fillRect(w * 0.495, 0, 3, h); };

const GOLD = 0xdfa014, STRIPE = 0x2583ab, TIN = 0xaaa69c, WOOD = 0x40302a, DARK = 0x232325, RAIL = 0x34463a;
const gold = {
  name: 'iroon-polytechniou-h5 gold', at: AT, seed: 20150, levels: 2, gf: 4.3, fh: 3.9, back: 0, first: 9, paint: TIN, slab: [0.1, TIN],
  ring: [[-20.4, -8.8, 0], [-11.1, -22.2, 0], [7.1, -9.8, 1], [-2.3, 3.7, 1]],
  frames: { N: { wall: 2 }, V: { wall: 3 } },
  storeys: { 2: [[16.42, 'blind']], 3: [[21.92, 'blind']] },
  plain: [['N', 0, 5.7, -0.8, 4.3, 0, GOLD], ['N', 5.7, 11.2, -0.8, 4.3, 0, 0xcdbf9f], ['N', 11.2, null, -0.8, 4.3, 0, 0x4a4c50], ['V', 0, 9, -0.8, 4.3, 0, 0x77756f], ['V', 9, 13, -0.8, 4.3, 0, DARK], ['V', 13, null, -0.8, 4.3, 0, GOLD]],
  boxes: [
    ['N', -0.1, 5.7, 3.86, 9, -0.4, 0.1, GOLD], ['V', 16.3, 21.98, 3.87, 8.99, -0.4, 0.1, GOLD],
    ['N', -0.16, 5.72, 3.76, 3.9, 0, 0.2, STRIPE], ['V', 13, 22.08, 3.77, 3.89, 0, 0.2, STRIPE], ['N', -0.14, 5.72, 6.55, 6.72, 0, 0.18, STRIPE], ['V', 16.3, 22.06, 6.56, 6.71, 0, 0.18, STRIPE],
    ...[1.5, 3.9].map((u) => ['N', u, u + 0.45, 3.92, 4.06, 0.1, 0.55, 0x2c2c2e]), ...[17.4, 20.2].map((u) => ['V', u, u + 0.45, 3.92, 4.06, 0.1, 0.55, 0x2c2c2e]),
    ['N', 5.7, 11.2, 4.2, 8.75, -0.4, 0.05, WOOD], ['N', 7.4, 11.3, 6.8, 8.85, 0, 1.1, WOOD], ['N', 5.75, 11.2, 3.4, 4.2, 0, 0.45, 0x96483c],
    ['V', 9.1, 12.4, 8.1, 9, -0.4, 0.05, TIN], ['V', 12.4, 16.2, 7, 9.35, -0.4, 1, TIN],
    ['V', 2.7, 7.3, 3.65, 4.35, 0, 0.7, DARK], ['V', 14.1, 16.1, 4.45, 5.05, 0, 0.4, 0xbdbab0],
  ],
  cloths: [['N', 5.9, 11.1, 3.4, 1.3, 0.9, 0x1e2024], ['N', 11.3, 14.4, 3.3, 1.2, 0.7, 0xc4beb2], ['N', 14.5, 16.3, 3.4, 1.2, 0.8, 0x222327], ['V', 7.4, 10.9, 3.7, 1.3, 0.8, 0x222428]],
  rails: [['N', 0.1, 1.4, -0.1, 0.95, 3.3, 'bars', RAIL], ['N', 4, 6.6, -0.1, 0.95, 3.3, 'bars', RAIL], ['V', 18.6, 21.6, -0.1, 0.95, 2, 'bars', RAIL]],
  boards: [
    ['N', 0.01, 5.7, 0, 3.76, 0.04, 'front'], ['V', 13, 21.91, 0, 3.76, 0.04, 'flank'], ['N', -0.1, 5.7, 3.9, 9, 0.13, 'cladding'], ['V', 16.3, 22, 3.9, 8.99, 0.13, 'cladding'],
    ['N', 1.5, 4.7, 4.95, 5.7, 0.24, 'sign', 0.15], ['V', 17.9, 21.1, 4.95, 5.7, 0.24, 'sign', 0.15], ['N', 2.1, 4.1, 4.55, 4.8, 0.16, 'under'], ['V', 18.5, 20.5, 4.55, 4.8, 0.16, 'under'],
    ['N', 5.7, 11.2, 0, 3.4, 0.05, 'posters'], ['N', 11.2, 16.4, 0, 4.2, 0.05, 'clothes', 0.05], ['N', 11.9, 13.9, 3.45, 4.2, 0.2, 'magenta', 0.15],
    ['N', 5.7, 11.2, 4.22, 8.75, 0.08, 'wood'], ['N', 7.4, 11.3, 6.8, 8.85, 1.13, 'wood2'], ['N', 11.2, 16.4, 4.22, 8.15, 0.04, 'scrawl'],
    ['V', 0, 9, 0, 4.3, 0.04, 'sheds'], ['V', 9, 13, 0, 4.3, 0.04, 'zigzag'], ['V', 0, 9.1, 4.32, 8.15, 0.04, 'tin'], ['V', 9.1, 12.4, 4.32, 9, 0.08, 'tin2'], ['V', 12.4, 16.2, 7, 9.35, 1.03, 'tin2'], ['V', 12.4, 16.3, 4.32, 7, 0.04, 'tin2'],
    ['V', 0.6, 3.5, 4.5, 6.5, 0.08, 'shield'], ['V', 4.7, 7.1, 4.4, 6.1, 0.07, 'dark'], ['V', 10.5, 12.1, 4.5, 6.7, 0.11, 'dark'], ['V', 14.3, 15.8, 5.1, 6.9, 0.07, 'dark'], ['V', 14.1, 16.1, 4.45, 5.05, 0.43, 'fans'],
  ],
  pictures: {
    front: [600, 396, front], flank: [660, 282, flank], cladding: [240, 200, cladding], sign: [360, 84, sign], under: [200, 25, (g, w, h) => { ground(g, w, h, YELLOW), says(g, 'THE PAWNBROKERS', w / 2, h * 0.55, w * 0.96, 'plain', h * 0.8, '#4a3a16'); }],
    posters: [440, 272, posters], clothes: [364, 294, clothes], magenta: [220, 82, magenta], wood: [64, 200, wood], wood2: [64, 90, wood], scrawl: [220, 166, tin(11, true)],
    sheds: [405, 194, sheds], zigzag: [240, 258, zigzag], tin: [364, 154, tin(3)], tin2: [140, 180, tin(23)], shield: [116, 80, shield], fans: [120, 36, fans],
    dark: [60, 70, (g, w, h) => { ground(g, w, h, '#2b2927'), (g.fillStyle = '#4a4d4f'), g.fillRect(w * 0.2, h * 0.12, w * 0.7, h * 0.8), (g.fillStyle = '#2b2927'), g.fillRect(w * 0.53, 0, 3, h); }],
  },
  street: [['clear', 'V', 7, 2, 5, 'tree'], ['clear', 'V', 15, 2, 5, 'tree'], ['mulberry', 'N', 11.4, 2.6, 1], ['lamp', 'N', 2.7, 2.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-13_40': { 20150: gold } };
