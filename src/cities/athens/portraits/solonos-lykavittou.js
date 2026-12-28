// Σόλωνος with Λυκαβηττού. Measured on Mapillary 570000734197712, 312777460815277, 1705872533087420, 661580888237389, 2144669692375524, 168197565594331, 461480612441896, 1060967591485553 (April 2022),
// 217901123895414, 155883717074424, 3381757728774314 (August 2022) and 1115461705932627 (November 2021).
// The cameras stand up to 2 m off, so places along a wall are fitted between the corner and the end of the house, not read off directly.
import { BIG, CAFE, CLOTHES, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [241, -441];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const louvre = (g, w, h) => { ground(g, w, h, '#d9d2c4'); for (const x of [0.07, 0.53]) { (g.fillStyle = '#8d8a83'), g.fillRect(w * x, h * 0.04, w * 0.4, h * 0.92), (g.fillStyle = '#c3beb2'); for (let y = h * 0.06; y < h * 0.94; y += 6) g.fillRect(w * (x + 0.04), y, w * 0.32, 3); } };
const lattice = (back, bar, step) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = bar), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w + h; x += step) g.moveTo(x, 0), g.lineTo(x + h * 0.5, h), g.moveTo(x, 0), g.lineTo(x - h * 0.5, h); g.stroke(), (g.lineWidth = 9), g.strokeRect(0, 0, w, h), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.stroke(); };
const cooler = (g, w, h) => { ground(g, w, h, '#d6d4cc'); (g.fillStyle = '#4b4c4b'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#8f908c'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.12, 0, 7), g.fill(); };
/** An outdoor unit with its fan. */
const unit = (f, u, y, o = 0) => [[f, u, u + 0.85, y, y + 0.6, o, o + 0.36, 0xd6d4cc]];
const fan = (f, u, y, o = 0) => [f, u + 0.02, u + 0.83, y + 0.02, y + 0.58, o + 0.385, 'solonos cooler'];

/** A bay with slanting sides, on frames of its own. */
const bay = (id, wall, u0, u1, y0, y1, deep, col, under) => {
  const cut = deep * 0.9, f = { [id + 'a']: { wall, from: [u0, 0], to: [u0 + cut, deep] }, [id]: { wall, from: [u0 + cut, deep], to: [u1 - cut, deep] }, [id + 'b']: { wall, from: [u1 - cut, deep], to: [u1, 0] } };
  return { frames: f, plain: Object.keys(f).map((k) => [k, 0, null, y0, y1, 0, col]), floor: (front) => [front, [[u0, 0], [u0 + cut, deep], [u1 - cut, deep], [u1, 0]], y0 + 0.01, false, under] };
};

const PEACH = 0xdcc3ab, PALE = 0xdcd0bb, BLACK = 0x1f2022;
const G = 5.2, F = 4.1, TOP = G + 2 * F;
const peachBays = { S1: bay('S1', 0, 2.4, 6.4, G, TOP, 0.8, PEACH, 0xcfbba7), S2: bay('S2', 0, 11.8, 15.6, G, TOP, 0.8, PEACH, 0xcfbba7), L1: bay('L1', 7, 5.9, 10.1, G, TOP, 0.8, PEACH, 0xcfbba7), L2: bay('L2', 7, 14.2, 19.6, G, TOP, 0.8, PEACH, 0xcfbba7) };
const flat = [['S', 8.9], ['S', 17.4], ['L', 2.6], ['L', 11.2], ['L', 20.3]];
const peach = {
  name: 'solonos-lykavittou domogroup', at: AT, seed: 2766, levels: 3, gf: G, fh: F, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.2, PALE], worn: 0.25,
  ring: [[-2.4, 6.6, 1], [8.6, 23.5, 0], [-5.1, 33.9, 2], [-7, 34.2, 2], [-10.1, 29.6, 2], [-12.8, 31.4, 2], [-15.8, 27.3, 0], [-21.1, 18.9, 1]],
  frames: { S: { wall: 0 }, L: { wall: 7 }, ...Object.assign({}, ...Object.values(peachBays).map((b) => b.frames)) },
  storeys: { 0: [[20.18, 'blind']], 7: [[22.31, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, PEACH], ['L', 0, null, -0.8, G, 0, PEACH], ...Object.values(peachBays).flatMap((b) => b.plain)],
  floors: Object.entries(peachBays).map(([k, b]) => b.floor(k[0])),
  panes: [['S', 0.9, 3.9, 0.3, 3, 0.05, BIG, SMALL], ['S', 4.4, 7.8, 0.3, 3, 0.05, BIG, SMALL], ['S', 14, 15.2, 0.1, 3, 0.15, SHOP, OFFICE], ['S', 15.8, 19.5, 0.35, 3, 0.15, BIG, OFFICE, 2], ['L', 1, 5.6, 0.45, 3.1, 0.15, BIG, OFFICE, 2]],
  boxes: [
    ['S', 12.95, 20.3, 3.05, 4.15, 0, 0.22, BLACK], ['L', -0.12, 6.35, 3.15, 4.15, 0, 0.22, BLACK], ['S', 12.95, 20.29, -0.8, 3.05, 0, 0.11, BLACK], ['L', -0.1, 6.35, -0.8, 3.15, 0, 0.11, BLACK],
    ['S', 0.4, 8.5, 3.1, 3.9, 0, 0.12, PALE], ['S', 8.7, 8.95, -0.8, 2.85, 0, 0.1, 0xd9bd97], ['S', 12.6, 12.9, -0.8, 2.85, 0, 0.1, 0xd9bd97],
    ['L', 6.4, 7, -0.8, 4.75, 0, 0.2, 0xd6cebf], ['L', 8.65, 9.25, -0.8, 4.75, 0, 0.2, 0xd6cebf], ['L', 7, 8.65, 4.05, 4.75, 0, 0.2, 0xd6cebf], ['L', 6.3, 9.35, 4.75, 4.95, 0, 0.32, 0xd6cebf],
    ['L', 9.3, 22.3, -0.8, 1.45, 0, 0.1, 0xd8cdb9], ['L', 9.3, 22.3, 1.45, 1.6, 0, 0.16, 0xd8cdb9],
    ...[['S', 20.2], ['L', 22.3]].flatMap(([f, z]) => [[f, 0, z, G - 0.2, G + 0.02, 0, 0.12, PALE], [f, -0.02, z + 0.02, TOP - 0.05, TOP + 0.25, 0, 1.15, PALE], [f, 0, z, TOP - 0.45, TOP - 0.05, 0, 0.1, PALE]]),
    ...flat.filter(([, u]) => u !== 20.3).flatMap(([f, u]) => [[f, u - 0.4, u + 1.7, G + F + 0.35, G + F + 0.5, 0, 0.7, PALE], [f, u - 0.4, u + 1.7, G + F + 0.5, G + F + 1.25, 0.58, 0.68, PALE]]),
    ...unit('L', 14, 1.65), ...unit('L', 18.3, 1.65), ...unit('L', 4.4, 4.35),
  ],
  rails: [['L', 11.2, 13.3, 1.65, 0.85, 0.45, 'bars', 0x2c2b2a], ['L', 15.6, 17.6, 1.65, 0.85, 0.45, 'bars', 0x2c2b2a], ['L', 19.8, 21.6, 1.65, 0.85, 0.45, 'bars', 0x2c2b2a]],
  cloths: [['S', 0.6, 8.3, 4.5, 1.1, 0.4, 0x24282a], ['S', 8.8, 12.7, 4.55, 0.6, 0.3, 0x4a443c]],
  boards: [
    ['S', 16.9, 19.9, 3.2, 4.05, 0.25, 'solonos domo', 0.4], ['L', 0.1, 3.1, 3.25, 4.1, 0.25, 'solonos domo', 0.4], ['S', 8.72, 12.88, 2.85, 3.85, 0.14, 'solonos alibi', 0.2], ['S', 8.97, 12.58, 0.1, 2.85, 0.06, 'solonos papered'],
    ['L', 7, 8.65, 0.1, 4.05, 0.07, 'solonos portal'], ['L', 10, 12.6, 0.1, 1.35, 0.13, 'solonos posters'], ['L', 14, 14.9, 0, 1.4, 0.13, 'solonos brown'], ['L', 15.8, 17.5, 0, 1.4, 0.13, 'solonos lattice'], ['L', 18.9, 20.8, 0, 1.4, 0.13, 'solonos lattice'],
    ...[11.6, 16, 20].map((u) => ['L', u, u + 1.35, 1.65, 4.3, 0.04, 'solonos tall']),
    ...[0, 1].flatMap((k) => [...flat.map(([f, u]) => [f, u, u + 1.3, G + 0.95 + k * (F - 0.4), G + 3.2 + k * F, 0.04, 'solonos louvre']), ...Object.keys(peachBays).map((f) => { const m = { S1: 1.28, S2: 1.18, L1: 1.38, L2: 1.98 }[f]; return [f, m - 0.65, m + 0.65, G + 0.95 + k * F, G + 3.2 + k * F, 0.04, 'solonos louvre']; })]),
    fan('L', 14, 1.65), fan('L', 18.3, 1.65), fan('L', 4.4, 4.35),
  ],
  pictures: {
    'solonos domo': [360, 102, (g, w, h) => { ground(g, w, h, '#1f2022'); for (const [x, y] of [[0.1, 0.22], [0.16, 0.12], [0.2, 0.26]]) (g.fillStyle = '#e4702a'), g.fillRect(w * x, h * y, 17, 14); says(g, 'DOMO', w * 0.27, h * 0.58, w * 0.36, 'plain', 42, '#f4f3f0', 800), says(g, 'GROUP', w * 0.66, h * 0.58, w * 0.42, 'plain', 42, '#f4f3f0', 400), says(g, 'made of wood', w * 0.7, h * 0.88, w * 0.4, 'plain', 17, '#e8e6e0'); }],
    'solonos alibi': plate(420, 100, '#dfc6a2', [['alibi', 0.52, 'plain', 66, '#26211d']]),
    'solonos papered': [300, 220, (g, w, h) => { ground(g, w, h, '#a99c49'); for (let k = 0; k < 40; k++) (g.fillStyle = k % 3 ? 'rgba(80,84,40,.35)' : 'rgba(225,214,140,.4)'), g.fillRect((k * 67) % w, (k * 41) % h, 34, 12); (g.fillStyle = '#ece9df'), g.fillRect(w * 0.55, h * 0.45, 26, 32), (g.strokeStyle = '#2b2925'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); }],
    'solonos portal': [150, 350, (g, w, h) => { ground(g, w, h, '#b9b0a1'), (g.fillStyle = '#1b1a1a'), g.fillRect(8, h * 0.03, w - 16, h * 0.23), g.fillRect(8, h * 0.31, w - 16, h * 0.69); (g.strokeStyle = '#55524d'), (g.lineWidth = 3); for (let x = 20; x < w - 12; x += 14) g.beginPath(), g.moveTo(x, h * 0.04), g.lineTo(x, h * 0.25), g.moveTo(x, h * 0.35), g.lineTo(x, h * 0.72), g.stroke(); g.beginPath(), g.moveTo(w / 2, h * 0.31), g.lineTo(w / 2, h), g.stroke(); (g.fillStyle = '#e9e6dd'), g.fillRect(w * 0.6, h * 0.5, 30, 22), g.fillRect(w * 0.2, h * 0.53, 20, 28); }],
    'solonos posters': [260, 125, (g, w, h) => { ground(g, w, h, '#6d7257'); for (let k = 0; k < 9; k++) (g.fillStyle = ['#7c2440', '#2c2633', '#b0466a', '#c9b27a'][k % 4]), g.fillRect(6 + (k % 5) * 50, 5 + Math.floor(k / 5) * 40, 46, 37), (g.fillStyle = 'rgba(240,225,215,.6)'), g.fillRect(12 + (k % 5) * 50, 14 + Math.floor(k / 5) * 40, 28, 4); (g.strokeStyle = '#a3b14e'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.5, h * 0.9), g.bezierCurveTo(w * 0.6, h * 0.4, w * 0.7, h, w * 0.92, h * 0.6), g.stroke(); }],
    'solonos brown': [50, 70, slats('#6a5140', '#4c392d', 9)], 'solonos lattice': [170, 140, lattice('#6f5f4c', '#e2d8c4', 14)], 'solonos louvre': [100, 170, louvre],
    'solonos tall': [120, 230, (g, w, h) => { ground(g, w, h, '#4b443e'), (g.fillStyle = '#15171a'), g.fillRect(w * 0.27, h * 0.03, w * 0.46, h * 0.97); for (const x of [0.03, 0.75]) { (g.fillStyle = '#857b70'); for (let y = 6; y < h; y += 7) g.fillRect(w * x, y, w * 0.22, 3); } }],
    'solonos cooler': [80, 56, cooler],
  },
  street: [['clear', 'S', 5, 1.7, 4, 'stuff'], ['clear', 'S', 14, 1.7, 5, 'stuff'], ['clear', 'L', 5, 1.7, 5, 'stuff'], ['clear', 'L', 15, 1.7, 5, 'stuff'], ...[4, 8, 12, 15.5].map((u) => ['bollard', 'S', u, 1.9]), ...[7, 10.5, 12.5, 15].map((u) => ['bollard', 'L', u, 1.9])],
  glows: [['S', 17.6, 1.2, 3, 2.8, 1.8, 1.2]],
};

const CLAY = 0xcfb5a5, SMOKE = 0x53565a;
const g2 = 5.1, f2 = 3.4, up = [0, 1, 2].map((k) => g2 + f2 * k);
const clayS = bay('B', 2, 2.6, 8.9, g2, g2 + 3 * f2 + 0.9, 0.85, CLAY, 0xb39a8b), clayL = bay('E', 1, 7.7, 13.9, g2, g2 + 3 * f2, 0.85, CLAY, 0xb39a8b);
const antiques = {
  name: 'solonos-lykavittou antiques', at: AT, seed: 9427, levels: 4, gf: g2, fh: f2, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.2, 0xbfa595], worn: 0.3,
  ring: [[4.9, -26, 0], [12.5, -14.3, 1], [0.9, -6.4, 1], [-6.8, -18.3, 0]],
  frames: { S: { wall: 2 }, L: { wall: 1 }, ...clayS.frames, ...clayL.frames },
  storeys: { 1: [[14.07, 'blind']], 2: [[14.18, 'blind']] },
  plain: [['S', 0, null, -0.8, 2.7, 0, SMOKE], ['S', 0, null, 2.7, g2, 0, CLAY], ['L', 0, null, -0.8, 0.95, 0, 0xb5b0a5, 0.6], ['L', 0, null, 0.95, g2, 0, CLAY], ...clayS.plain, ...clayL.plain],
  floors: [clayS.floor('S'), clayL.floor('L')],
  panes: up.flatMap((y, k) => [['S', 0.05, 2.55, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 1, k + 1], ['S', 10.6, 14.1, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 1, k + 1], ['B', 0.05, 4.7, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 2, k + 1], ['L', 0.05, 2.9, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 1, k + 1], ['L', 3, 7.6, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 2, k + 1], ['E', 0.05, 4.6, y + 0.02, y + f2 - 0.08, 0.04, WINDOW, 0, 2, k + 1]]),
  boxes: [
    ['L', 8.1, 12.5, 3.35, 3.55, 0, 0.9, 0xb9a590], ['L', 8.2, 12.3, -0.3, 0.14, 0, 0.9, 0xb7b2a8], ['L', 8.2, 8.95, 0.14, 3.35, 0, 0.12, 0x5a5854], ['L', 11.2, 12.3, 0.14, 3.35, 0, 0.12, 0x5a5854],
    ['S', 4.85, 9.15, 0.35, 0.5, 0, 0.12, 0x1f4a3c], ...[2.9, 3.6, 4.3].flatMap((y) => unit('S', 9.4, y)), ...up.flatMap((y) => unit('S', 0.4, y + 0.25)), ...up.slice(1).flatMap((y) => unit('B', 0.6, y + 0.25)),
    ...up.flatMap((y) => [['S', 11.2, 13.5, y + 0.85, y + 0.95, 0, 0.1, 0xbfa595], ['B', 0.3, 4.5, y + 0.85, y + 0.95, 0, 0.1, 0xbfa595]]), ['S', 0, 14.18, g2 + 3 * f2 - 0.05, g2 + 3 * f2 + 0.2, 0, 0.2, 0xbfa595], ['L', 0, 14.07, g2 + 3 * f2 - 0.04, g2 + 3 * f2 + 0.19, 0, 0.2, 0xbfa595],
  ],
  rails: [['S', 9, 14.1, g2 + 3 * f2 + 0.2, 0.9, 0.05, 'bars', 0x5b4a42], ['L', 0.1, 14, g2 + 3 * f2 + 0.2, 0.9, 0.05, 'bars', 0x5b4a42], ['B', 0, 4.7, g2 + 3 * f2 + 0.9, 0.9, -0.05, 'bars', 0x5b4a42]],
  boards: [
    ['S', 7.5, 12.6, 1.95, 2.68, 0.05, 'solonos antiques', 0.12], ['S', 9.25, 11.4, 0.35, 1.9, 0.05, 'solonos buys', 0.05], ['S', 5, 9.1, 0.5, 1.9, 0.05, 'solonos cage', 0.1], ['S', 11.55, 13.8, 0.5, 1.9, 0.05, 'solonos cage', 0.1],
    ['S', 2.05, 3.05, 0, 1.95, 0.04, 'solonos dark'], ['S', 3.5, 4.4, 0, 1.95, 0.04, 'solonos lattice'], ['S', 3.35, 4.85, 2.1, 2.5, 0.08, 'solonos oval'], ['S', 3.25, 4.05, 2.95, 3.75, 0.3, 'solonos lantern', 0.2],
    ['S', 1.2, 2.95, 2.9, 4.4, 0.04, 'solonos blind'], ['S', 5, 8.9, 2.85, 4.5, 0.04, 'solonos blind'], ['S', 11.5, 13.5, 2.85, 4.4, 0.04, 'solonos blind'],
    ['L', 0.4, 1.8, 2.1, 3.9, 0.04, 'solonos blind'], ['L', 2.4, 5, 2.05, 3.9, 0.04, 'solonos blind'], ['L', 5.4, 7.4, 1.95, 3.85, 0.04, 'solonos blind'], ['L', 0.5, 1.7, 0.3, 1.8, 0.05, 'solonos buys'],
    ['L', 8.95, 11.2, 0.14, 3.35, 0.06, 'solonos gate', 0.08], ['L', 12.5, 13.6, 1.2, 2.3, 0.04, 'solonos porthole'],
    ...[2.9, 3.6, 4.3].map((y) => fan('S', 9.4, y)), ...up.map((y) => fan('S', 0.4, y + 0.25)), ...up.slice(1).map((y) => fan('B', 0.6, y + 0.25)),
  ],
  pictures: {
    'solonos antiques': [600, 86, (g, w, h) => { ground(g, w, h, '#26282a'); says(g, 'ANTIQUES', w * 0.46, h * 0.46, w * 0.5, 'slab', 58, '#94756c'), (g.strokeStyle = '#a98a80'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.24, h * 0.9), g.bezierCurveTo(w * 0.35, h * 0.72, w * 0.55, h, w * 0.68, h * 0.84), g.stroke(); }],
    'solonos buys': [240, 172, (g, w, h) => { ground(g, w, h, '#232527'), (g.fillStyle = '#c9a99a'), g.fillRect(0, 0, w * 0.13, h), (g.fillStyle = '#8c2f2c'), g.fillRect(w * 0.03, h * 0.05, w * 0.07, h * 0.12), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ', w * 0.57, h * 0.11, w * 0.8, 'plain', 19, '#b99a91'), says(g, 'A', w * 0.26, h * 0.56, w * 0.24, 'slab', 108, '#b99a91'); ['Αντίκες', 'Διακοσμητικά', 'Συλλογές', 'Στρατιωτικά είδη'].forEach((t, k) => says(g, t, w * 0.68, h * (0.29 + 0.18 * k), w * 0.55, 'plain', 17, '#ece8e2')); }],
    'solonos cage': [360, 125, (g, w, h) => { lattice('#101314', '#10291f', 18)(g, w, h); (g.fillStyle = 'rgba(240,190,90,.55)'), g.fillRect(w * 0.66, h * 0.25, 20, 14); }],
    'solonos dark': [60, 110, slats('#25272a', '#1c1d20', 40)], 'solonos lattice': [170, 140, lattice('#6f5f4c', '#e2d8c4', 14)],
    'solonos oval': [150, 40, (g, w, h) => { ground(g, w, h, '#53565a'), (g.fillStyle = '#2c2119'), g.beginPath(), g.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 7), g.fill(), (g.fillStyle = '#c9b083'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.37, 0, 0, 7), g.fill(), says(g, 'Παλαιοπωλείο', w / 2, h / 2, w * 0.76, 'slab', 17, '#33241a'); }],
    'solonos lantern': [80, 80, (g, w, h) => { ground(g, w, h, '#cfb5a5'), (g.fillStyle = '#2a2b2c'), g.beginPath(), g.moveTo(w * 0.5, 0), g.lineTo(w, h * 0.3), g.lineTo(w * 0.8, h), g.lineTo(w * 0.2, h), g.lineTo(0, h * 0.3), g.fill(), (g.fillStyle = '#c3cdca'), g.beginPath(), g.moveTo(w * 0.12, h * 0.36), g.lineTo(w * 0.88, h * 0.36), g.lineTo(w * 0.73, h * 0.92), g.lineTo(w * 0.27, h * 0.92), g.fill(), says(g, 'ΑΝΤΙΚΕΣ', w / 2, h * 0.6, w * 0.56, 'slab', 13, '#2b3436'); }],
    'solonos blind': [200, 130, slats('#2a201d', '#181210', 6)],
    'solonos gate': [230, 325, (g, w, h) => { ground(g, w, h, '#5a5854'), (g.fillStyle = '#131415'), g.fillRect(4, h * 0.1, w - 8, h * 0.9), (g.fillStyle = 'rgba(150,160,160,.2)'), g.fillRect(w * 0.55, h * 0.2, w * 0.3, h * 0.5), (g.strokeStyle = '#3b3c3d'), (g.lineWidth = 5), g.beginPath(); for (const x of [0.03, 0.26, 0.5, 0.74, 0.97]) g.moveTo(w * x, h * 0.1), g.lineTo(w * x, h); for (const y of [0.12, 0.3, 0.86]) g.moveTo(0, h * y), g.lineTo(w, h * y); g.stroke(), (g.fillStyle = '#d9d6cc'), g.fillRect(w * 0.55, h * 0.5, 20, 14); }],
    'solonos porthole': [120, 120, (g, w, h) => { ground(g, w, h, '#cfb5a5'), (g.fillStyle = '#a98a70'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#1e1f21'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.4, 0, 7), g.fill(); }],
    'solonos cooler': [80, 56, cooler],
  },
  street: [['clear', 'S', 4, 1.7, 4, 'stuff'], ['clear', 'S', 11, 1.7, 4, 'stuff'], ['clear', 'L', 4, 1.7, 4, 'stuff'], ['clear', 'L', 11, 1.7, 4, 'stuff'], ['orange', 'L', 2, 1.6, 0.95], ['orange', 'L', 6.4, 1.6, 0.95], ['cabinet', 'L', 0.3, 0.5], ...[3.8, 7.3, 11, 13.6].map((u) => ['bollard', 'S', u, 1.8]), ...[4.2, 9.5, 12].map((u) => ['bollard', 'L', u, 1.8])],
  glows: [['S', 7, 1.2, 2.4, 2, 1.6, 1]],
};

const SAND = 0xcdc2a4, CREAM = 0xdcd6c8;
const g3 = 4.9, f3 = 3.3, five = [0, 1, 2, 3, 4].map((k) => g3 + f3 * k);
const olive = {
  name: 'solonos-lykavittou round balconies', at: AT, seed: 1508, levels: 7, gf: g3, fh: f3, back: 1, first: 1, sun: true, paint: SAND, slab: [0.2, CREAM], worn: 0.3,
  ring: [[-32.2, -2.4, 0], [-14.7, -13.4, 1], [-7.3, -1.6, 1], [-24.6, 9.3, 2]],
  frames: { S: { wall: 1 }, L: { wall: 2 } },
  storeys: { 1: [[13.98, 'blind']], 2: [[20.48, 'blind']] },
  plain: [['S', 0, null, -0.8, g3, 0, 0xaea384], ['L', 0, null, -0.8, g3, 0, SAND]],
  panes: [
    ['L', 16.6, 20.45, 2.33, 4.85, 0.05, WINDOW, 0, 2, 1], ['L', 6, 9.6, 2.33, 4.85, 0.04, WINDOW, 0, 1, 1],
    ...five.flatMap((y, k) => [['L', 0.6, 4.6, 0.04, 1], ['L', 6.2, 10, 0.04, 1], ['L', 10.6, 14.4, 0.04, 1], ['L', 17.05, 20.8, 0.39, 2], ['S', 0.02, 1.78, 0.39, 1], ['S', 3.4, 7, 0.04, 1], ['S', 7.4, 13.4, 0.04, 2]].map(([f, a, z, o, n]) => [f, a, z, y + 0.02, y + f3 - 0.08, o, WINDOW, 0, n, k + 1])),
  ],
  boxes: [
    ['L', 0, 20.52, 2.2, 2.32, 0, 0.06, CREAM], ['S', 0, 13.98, 2.2, 2.31, 0, 0.06, 0xaea384], ['L', 17, 20.83, g3, g3 + 5 * f3 + 0.3, 0, 0.35, CREAM], ['S', 0, 1.8, g3, g3 + 5 * f3 + 0.29, 0, 0.35, CREAM],
    ['L', 6.5, 9.1, 2.35, 2.55, 0, 0.35, 0x6a5a45], ['L', 11.9, 13.8, 2.4, 2.52, 0, 0.2, CREAM],
    ...five.flatMap((y) => [['L', 6, 14.2, y - 0.05, y + 0.15, 0, 1.2, CREAM], ['L', 6, 14.2, y + 0.15, y + 0.95, 1.08, 1.2, CREAM], ['L', 6, 6.12, y + 0.15, y + 0.95, 0, 1.08, CREAM], ['S', 3.6, 13.9, y - 0.05, y + 0.15, 0, 1.2, SAND], ['S', 3.6, 13.9, y + 0.15, y + 0.95, 1.08, 1.2, SAND]]),
  ],
  rounds: five.flatMap((y) => [['L', 14.2, 0, 1.2, y - 0.05, y + 0.95, CREAM, 0, 90], ['S', 3.6, 0, 1.2, y - 0.05, y + 0.95, SAND, -90, 0]]),
  boards: [
    ['L', 12, 13.7, 2.55, 4.4, 0.05, 'solonos red'], ['L', 2, 3.7, 2.55, 4.4, 0.05, 'solonos red'], ['S', 0.3, 1.5, 2.6, 4.2, 0.05, 'solonos red'], ...[3.6, 6, 8.4, 11].map((u) => ['S', u, u + 1.25, 2.5, 4.15, 0.05, 'solonos red']),
    ...[[17, 19.6], [11.6, 13.6], [6.4, 9.4], [1.8, 3.7]].map(([a, z]) => ['L', a, z, 0.2, 1.45, 0.04, 'solonos cellar']), ...[3.6, 6.3, 8.7, 11.4].map((u) => ['S', u, u + 1.3, 0.25, 1.2, 0.04, 'solonos cellar']),
  ],
  pictures: { 'solonos red': [120, 160, slats('#571613', '#380d0c', 6)], 'solonos cellar': [180, 100, (g, w, h) => { ground(g, w, h, '#3d3b37'); (g.fillStyle = '#201f1d'); for (let x = 6; x < w; x += 9) g.fillRect(x, 5, 4, h - 10); g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h * 0.5, w, 3); }] },
  street: [['clear', 'S', 4, 1.7, 4, 'stuff'], ['clear', 'S', 11, 1.7, 4, 'stuff'], ['clear', 'L', 4, 1.7, 4, 'stuff'], ['clear', 'L', 11, 1.7, 4, 'stuff'], ['clear', 'L', 17, 1.7, 3, 'stuff'], ['orange', 'L', 5, 1.7, 1], ['cabinet', 'L', 15.2, 0.6], ...[2, 5, 8, 11, 13].map((u) => ['bollard', 'S', u, 1.8]), ...[8, 11.5, 14.5].map((u) => ['bollard', 'L', u, 1.8])],
};

const GREY = 0xb5b2ab, CONCRETE = 0x8b8a87, INNER = 0x77746f;
const g4 = 5.1, f4 = 3.2, four = [0, 1, 2, 3].map((k) => g4 + f4 * k), bars = { rail: 'bars', iron: 0xd3d2cb, cloth: false };
const samba = {
  name: 'solonos-lykavittou samba', at: AT, seed: 22167, levels: 6, gf: g4, fh: f4, back: 1, first: 1, sun: true, paint: GREY, slab: [0.2, 0xaaa79f], worn: 0.2,
  ring: [[18.4, 21, 1], [7.1, 3.8, 1], [9.4, 2.2, 1], [7.6, -0.6, 1], [17, -6.8, 0], [26.3, 7.3, 2], [24.1, 8.8, 2], [28, 14.7, 0]],
  frames: { S: { wall: 0 }, N: { wall: 1 }, M: { wall: 2 }, L: { wall: 3 }, A: { wall: 0, from: [0, -2.8], to: [20.55, -2.8] }, end: { wall: 0, from: [20.55, -2.8], to: [20.55, 0] } },
  storeys: { 0: [[3.8, 'flats', bars], [12.5, 'blind'], [20.6, 'flats', bars]], 1: [[2.85, 'blind']], 2: [[3.39, 'blind']], 3: [[5.6, 'flats', bars], [11.29, 'flats', bars]] },
  plain: [['A', 0, null, -0.8, g4, 0, INNER], ['end', 0, null, -0.8, g4, 0, INNER], ['M', 0, null, -0.8, g4, 0, 0xc9c4b8], ['L', 0, null, -0.8, g4, 0, GREY]],
  floors: [['S', [[0, 0], [20.6, 0], [20.6, -2.85], [0, -2.85]], g4 - 0.02, false, 0x9b9892]],
  panes: [
    ['A', 0.3, 2.7, 0.1, 3.3, 0.05, SHOP, CAFE], ['A', 3.1, 8.1, 0.2, 3.2, 0.05, BIG, CLOTHES, 2], ['A', 14.9, 17.5, 0.1, 3.5, 0.05, BIG, SMALL, 2], ['A', 17.7, 20.4, 0.1, 3.5, 0.05, BIG, SMALL, 2], ['M', 0.4, 3, 0.2, 3.2, 0.05, BIG, CAFE], ['L', 6.4, 10.6, 0.3, 3.2, 0.05, BIG, CAFE, 2],
    ...four.flatMap((y, k) => [['S', 4.3, 7.7, y + 0.02, y + f4 - 0.08, 0.04, WINDOW, 0, 1, k + 1], ['S', 8.5, 11.9, y + 0.02, y + f4 - 0.08, 0.04, WINDOW, 0, 1, k + 1], ['M', 0.1, 3.2, y + 0.02, y + f4 - 0.08, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...[0, 4.1, 8.3, 12.5, 16.6].map((u) => ['S', u, u + 0.65, -0.8, g4, -0.7, 0, CONCRETE]), ['S', 0, 20.6, 4.75, g4, -0.3, 0, CONCRETE],
    ['S', 0.7, 4.05, 1.08, 1.16, -0.45, 0.1, 0xb98246], ['S', 0.8, 0.88, -0.2, 1.08, -0.2, -0.12, 0x2b2a29], ['S', 3.8, 3.88, -0.2, 1.08, -0.2, -0.12, 0x2b2a29],
    ['S', 10.7, 12.4, 1.05, 1.13, -0.6, -0.1, 0xd9d6cd], ['S', 10.75, 10.83, -0.2, 1.05, -0.4, -0.32, 0xd9d6cd], ['A', 3, 8.2, 3.2, 4, 0, 0.15, 0x3a2a24], ['A', 9.6, 10.4, 4.1, 4.7, 0, 0.3, 0xc9c7c0],
  ],
  cloths: [['S', 13.2, 16.55, 4.55, 0.9, 0.7, 0x55544f]],
  boards: [
    ['S', 0.72, 4.05, 2.05, 4.75, -0.1, 'solonos samba', 0.15], ['S', 3.45, 4.35, 3.05, 3.95, 0.12, 'solonos round', 0.3], ['A', 0.1, 2.9, 3.4, 4.3, 0.05, 'solonos roasters', 0.25], ['A', 3.4, 7.8, 3.25, 3.95, 0.18, 'solonos zineve', 0.3],
    ['A', 8.7, 13.2, 0, 3.3, 0.05, 'solonos graffiti'], ['S', 10.6, 12.4, 2.4, 4.3, -0.2, 'solonos screen'], ['S', 13.25, 16.5, 3.7, 4.0, 0.78, 'cloth-frangipani', 0.15], ['S', 12.55, 13.1, 2.4, 3.6, 0.05, 'solonos flower', 0.2], ['A', 13.6, 14.6, 0, 2.3, 0.05, 'solonos steel'],
  ],
  pictures: {
    'solonos samba': [400, 324, (g, w, h) => { ground(g, w, h, '#ebe6db'); (g.fillStyle = '#23272a'), g.beginPath(), g.arc(w * 0.52, h * 0.5, 7, 0, 7), g.fill(); says(g, 'SAMBA', w * 0.52, h * 0.63, w * 0.5, 'plain', 50, '#23272a', 600), says(g, 'COFFEE', w * 0.52, h * 0.735, w * 0.4, 'plain', 18, '#c8524d'), says(g, 'ROASTERS', w * 0.52, h * 0.79, w * 0.4, 'plain', 18, '#c8524d'), (g.fillStyle = '#23272a'); for (let x = 22; x < w - 20; x += 15) g.fillRect(x, h * 0.86, 8, 5); says(g, 'The Shop', w * 0.52, h * 0.93, w * 0.3, 'plain', 14, '#4a4d4f', 400); }],
    'solonos round': [120, 120, (g, w, h) => { ground(g, w, h, '#8b8a87'); for (const [r, c] of [[0.5, '#1d2225'], [0.43, '#e9e5dc']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, h / 2, w * r, 0, 7), g.fill(); says(g, 'SAMBA', w / 2, h * 0.52, w * 0.7, 'plain', 25, '#23272a'); }],
    'solonos roasters': [280, 90, (g, w, h) => { ground(g, w, h, '#ddd8cd'), says(g, 'SAMBA', w * 0.3, h / 2, w * 0.5, 'plain', 42, '#23272a'), says(g, 'COFFEE', w * 0.77, h * 0.38, w * 0.4, 'plain', 20, '#c8524d'), says(g, 'ROASTERS', w * 0.77, h * 0.64, w * 0.4, 'plain', 20, '#c8524d'); }],
    'solonos zineve': plate(440, 70, '#3a2a24', [['Zineve', 0.52, 'slab', 48, '#c9b8a0']]),
    'solonos graffiti': [450, 330, (g, w, h) => { slats('#96646c', '#74494f', 9)(g, w, h); g.lineJoin = 'round'; for (const [c, lw] of [['#20242a', 44], ['#dba02c', 28]]) { (g.strokeStyle = c), (g.lineWidth = lw), g.beginPath(), g.moveTo(w * 0.14, h * 0.86), g.lineTo(w * 0.14, h * 0.4), g.bezierCurveTo(w * 0.38, h * 0.3, w * 0.36, h * 0.62, w * 0.17, h * 0.62), g.lineTo(w * 0.34, h * 0.86), g.moveTo(w * 0.62, h * 0.6), g.ellipse(w * 0.52, h * 0.6, w * 0.1, h * 0.22, 0, 0, 6.3), g.moveTo(w * 0.74, h * 0.38), g.lineTo(w * 0.76, h * 0.86), g.moveTo(w * 0.92, h * 0.38), g.lineTo(w * 0.78, h * 0.6), g.lineTo(w * 0.92, h * 0.86), g.stroke(); } }],
    'solonos screen': [150, 160, (g, w, h) => { ground(g, w, h, '#d9d7d0'), (g.fillStyle = '#8e8a84'), g.fillRect(9, 9, w - 18, h - 18); }],
    'cloth-frangipani': plate(360, 34, '#7d7c79', [['Frangipani coffee', 0.52, 'plain', 27, '#e58fae']]),
    'solonos flower': [66, 144, (g, w, h) => { ground(g, w, h, '#222326'); for (let k = 0; k < 5; k++) (g.fillStyle = '#c987a4'), g.beginPath(), g.ellipse(w / 2 + 11 * Math.sin(k * 1.257), h * 0.38 - 11 * Math.cos(k * 1.257), 6, 11, k * 1.257, 0, 7), g.fill(); (g.fillStyle = '#4fae94'), g.beginPath(), g.arc(w / 2, h * 0.74, 9, 0, 7), g.fill(); }],
    'solonos steel': [70, 150, slats('#5f5d58', '#474540', 12)],
  },
  street: [['clear', 'S', 5, 1.5, 5, 'stuff'], ['clear', 'S', 14, 1.5, 5, 'stuff'], ['clear', 'L', 5, 1.7, 6, 'stuff'], ['orange', 'L', 6.4, 1.6, 0.95], ['orange', 'L', 9.2, 1.6, 0.95], ...[6.3, 10.6, 14.6, 18.3].map((u) => ['bollard', 'S', u, 1.8])],
  glows: [['A', 1.6, 1.4, 3, 2.4, 2, 1.2], ['A', 5.6, 1.4, 3, 2.8, 2, 1.2]],
};

const OCHRE = 0xcda362, FRAME = 0x67686b;
const g5 = 4.2, f5 = 3.1;
const pi = {
  name: 'solonos-lykavittou pi', at: AT, seed: 9435, levels: 7, gf: g5, fh: f5, back: 1, first: 1, sun: true, paint: 0xbfb6a6, slab: [0.24, 0xb3aa9a], worn: 0.3,
  ring: [[4.9, -26, 2], [9.4, -28.9, 2], [10, -28, 2], [12.4, -29.6, 2], [11.3, -31.4, 0], [15.1, -33.8, 0], [23, -21.3, 1], [12.5, -14.3, 0]],
  frames: { L: { wall: 6 } },
  storeys: { 6: [[7.4, 'flats', { rail: 'ornate', iron: 0xd6d2c6, cloth: false }], [12.57, 'blind']] },
  plain: [['L', 0, null, -0.8, 0.8, 0, 0xc9c4b8, 0.4], ['L', 0, null, 0.8, g5, 0, OCHRE]],
  panes: [['L', 1.35, 3.05, 1.05, 3.05, 0.13, SHOP, SMALL], ['L', 4.15, 5.85, 1.05, 3.05, 0.13, SHOP, SMALL], ...[0, 1, 2, 3, 4].map((k) => ['L', 7.9, 12.1, g5 + 0.02 + f5 * k, g5 + f5 - 0.08 + f5 * k, 0.54, WINDOW, 0, 1, k + 1])],
  boxes: [['L', 1.15, 3.25, 0.85, 3.25, 0, 0.1, FRAME], ['L', 3.95, 6.05, 0.85, 3.25, 0, 0.1, FRAME], ['L', 7.45, 12.5, g5, g5 + 5 * f5, 0, 0.5, 0xb8b0a1], ['L', 7.2, 7.45, -0.8, 3.35, 0, 0.14, 0xd3cdc0], ['L', 10.2, 10.45, -0.8, 3.35, 0, 0.14, 0xd3cdc0], ['L', 7.2, 10.45, 3.35, 3.5, 0, 0.2, 0xd3cdc0], ['L', 7.2, 10.45, -0.3, 0.15, 0, 0.3, 0xc9c5ba]],
  boards: [['L', 3.32, 3.88, 2.4, 3.05, 0.05, 'solonos pi'], ['L', 7.45, 10.2, 0.15, 3.35, 0.05, 'solonos hall', 0.08], ['L', 1.2, 2.9, 0.1, 0.65, 0.04, 'solonos vent'], ['L', 4, 5, 0.15, 0.6, 0.04, 'solonos vent']],
  pictures: {
    'solonos pi': [70, 82, (g, w, h) => { ground(g, w, h, '#cda362'), says(g, 'π', w / 2, h * 0.5, w, 'slab', 84, '#2a2725'); }],
    'solonos hall': [275, 320, (g, w, h) => { ground(g, w, h, '#a9a59b'), (g.fillStyle = '#17191a'), g.fillRect(w * 0.03, h * 0.17, w * 0.27, h * 0.77), g.fillRect(w * 0.42, h * 0.17, w * 0.5, h * 0.79), (g.fillStyle = '#3a3b3a'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.45 + 0.07 * k), h * 0.18, 4, h * 0.77); (g.fillStyle = '#d0ccc2'), g.fillRect(0, h * 0.96, w, h * 0.04); }],
    'solonos vent': [120, 40, slats('#40413e', '#262725', 8)],
  },
  street: [['clear', 'L', 3, 1.7, 4, 'stuff'], ['clear', 'L', 9, 1.7, 4, 'stuff'], ['orange', 'L', 3.7, 1.6, 0.95], ['orange', 'L', 8.4, 1.6, 0.95]],
  glows: [['L', 3.6, 1.2, 2.6, 2, 1.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 2766: peach, 9427: antiques, 1508: olive }, '19_25': { 22167: samba, 9435: pi } };
