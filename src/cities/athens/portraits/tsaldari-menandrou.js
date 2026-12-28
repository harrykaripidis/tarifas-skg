// Παναγή Τσαλδάρη with Μενάνδρου and Αναξαγόρα, measured on panoramas of 2022 and 2023 (Mapillary 1035759453736059, 442679940953428, 1360156351130008, 380459197152035, 820025249036563, 1172929860184893, 1809037489448464,
// 481462640440570, 107532461876411, 732001555372575, 1189998831616545, 788654342617164, 1051409452189762, 726392728375952). In March 2023 the shoe shop had its shutters down before opening time: its windows are those of 2022.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-863, -800], BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Tags that nobody can read, over whatever is painted already. */
const spray = (g, w, h, inks, seed, n = 5) => {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + 4 * r(); let x = w * ((k + 0.2 * r()) / n), y = h * (0.35 + 0.45 * r()); g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) { const X = x + (w / n) * (0.32 * r() - 0.04), Y = y + h * 0.36 * (r() - 0.5); g.bezierCurveTo(x + 8, y - h * 0.16, X - 10, Y + h * 0.16, X, Y), (x = X), (y = Y); } g.stroke();
  }
};
const slats = (g, w, h, col, dark, step = 8) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2.5); };
/** Two leaves of glass between wooden shutters that stand open. */
const casement = (frame, shut, sill) => (g, w, h) => {
  ground(g, w, h, sill), (g.fillStyle = shut), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.95);
  (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = h * 0.09; y < h; y += 6) g.fillRect(w * 0.1, y, w * 0.13, 2), g.fillRect(w * 0.77, y, w * 0.13, 2);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59656d'), f.addColorStop(1, '#20262b'), (g.fillStyle = f), g.fillRect(w * 0.26, h * 0.08, w * 0.48, h * 0.92);
  (g.fillStyle = frame); for (const x of [0.26, 0.48, 0.7]) g.fillRect(w * x, h * 0.08, w * 0.04, h * 0.92); g.fillRect(w * 0.26, h * 0.36, w * 0.48, 4), g.fillRect(w * 0.26, h * 0.07, w * 0.48, 4);
};
/** A balcony with a wall round it and three black bars on top. */
const balcony = (f, a, z, y, o, col) => [[f, a, z, y - 0.28, y, 0, o, col], [f, a, z, y, y + 0.66, o - 0.1, o, col], [f, a, a + 0.1, y, y + 0.66, 0, o - 0.1, col], [f, z - 0.1, z, y, y + 0.66, 0, o - 0.1, col]];
const bracket = (f, u, y, col) => [[f, u - 0.16, u + 0.16, y - 0.75, y - 0.28, 0, 0.45, col], [f, u - 0.16, u + 0.16, y - 0.52, y - 0.28, 0.45, 0.85, col]];

/* The white house of the thirties with the shoe shop */
const CREAM = 0xf3eee0, STONE = 0xe9e2cf, METAL = 0x5d5751, IRON = 0x232323;
const FLOORS = [6.2, 9.8, 13.4], N1 = [2.2, 5.4, 8.6, 13, 16.2], W1 = [2.7, 6, 9.3], S1 = [2.4, 6, 9.6, 13.2, 15.8];
const shoes = (open) => (g, w, h) => {
  const r = dice(open ? 5 : 9), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2723'), f.addColorStop(0.5, '#4b4036'), f.addColorStop(1, '#241e1a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const y of [0.42, 0.56, 0.7, 0.84]) {
    (g.fillStyle = '#c9c4b8'), g.fillRect(w * 0.04, h * y, w * 0.92, 3);
    for (let x = w * 0.06; x < w * 0.9; x += 21) { (g.fillStyle = ['#17171a', '#8c2f28', '#c9a06a', '#e9e4da', '#4a3024', '#c0703a'][Math.floor(6 * r())]), g.beginPath(), g.moveTo(x, h * y), g.lineTo(x, h * y - 9), g.quadraticCurveTo(x + 5, h * y - 3, x + 15, h * y - 3), g.lineTo(x + 16, h * y), g.fill(); }
  }
  says(g, 'Brina Dora', w / 2, h * 0.1, w * 0.86, 'didot', w * 0.15, '#efece4'), says(g, 'Dimitriou', w / 2, h * 0.24, w * 0.86, 'slab', w * 0.17, '#f6f4ee'), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.95, w * 0.84, 'plain', w * 0.07, '#efece4');
};
const dim = {
  name: 'tsaldari-menandrou shoes', at: AT, seed: 18500, levels: 4, gf: 6.2, fh: 3.6, back: 0, first: 9, paint: CREAM, worn: 0.08,
  ring: [[18.7, -1.3, 0], [23.8, 7.7, 2], [17.3, 13.9, 0], [15.5, 23.6, 1], [-1.3, 20.1, 1], [1.3, 8.4, 1]],
  frames: { N: { wall: 5 }, W: { wall: 4 }, S: { wall: 3 }, blade: { wall: 5, from: [0.5, 1.25], to: [0.5, 0.25] }, back: { wall: 5, from: [0.42, 0.25], to: [0.42, 1.25] } },
  storeys: { 5: [[19.92, 'blind']], 4: [[11.99, 'blind']], 3: [[17.16, 'blind']] },
  plain: ['N', 'W', 'S'].map((f) => [f, 0, null, -0.8, 6.2, 0, STONE]),
  panes: [
    ['N', 3.15, 5, 0, 2.7, 0.05, DOOR], ['N', 5.5, 7.9, 3.7, 4.5, 0.05, SHOP, CLOTHES], ['N', 8.5, 10.7, 0.05, 3, 0.05, SHOP, CLOTHES], ['N', 8.5, 10.7, 3.75, 4.5, 0.05, SHOP, CLOTHES], ['N', 3.15, 5, 3.4, 4.5, 0.05, SHOP, SMALL], ['N', 15, 16.6, 0, 2.7, 0.05, DOOR],
    ['W', 5.2, 6.9, 0, 3.2, 0.05, SHOP, CLOTHES], ['S', 10.3, 11.6, 0, 2.8, 0.05, DOOR],
  ],
  boxes: [
    ...[['N', 19.92], ['W', 11.99], ['S', 17.16]].flatMap(([f, l]) => [[f, 0, l, 5.35, 5.55, 0, 0.16, CREAM], [f, 0, l, 5.95, 6.2, 0, 0.22, CREAM], [f, 0, l, 17, 18.1, -0.3, 0.04, CREAM], [f, 0, l, 18.1, 18.25, -0.34, 0.1, CREAM]]),
    // the stone piers of the ground floor
    ...[['N', 1.75, 2.95], ['N', 11, 12.35], ['N', 19, 19.92], ['W', 0, 1.75], ['W', 10.2, 11.99], ['S', 0, 1.2], ['S', 9, 10.1], ['S', 16.6, 17.16]].flatMap(([f, a, z]) => range(8).map((k) => [f, a, z, 0.55 + k * 0.6, 1.11 + k * 0.6, 0, 0.1, STONE])),
    // the metal round its windows
    ...[['N', 2.95, 3.15], ['N', 5, 5.5], ['N', 7.9, 8.5], ['N', 10.7, 10.98], ['N', 12.36, 12.6], ['N', 14.5, 15], ['N', 16.6, 17.05], ['N', 18.85, 18.99], ['W', 1.8, 2.15], ['W', 4.3, 5.2], ['W', 6.9, 7.6], ['W', 9.8, 10.15], ['S', 1.25, 1.6], ['S', 3.6, 4.2], ['S', 6.2, 6.8], ['S', 8.65, 8.95]].map(([f, a, z]) => [f, a, z, -0.6, 5.2, 0, 0.14, METAL]),
    ['N', 2.95, 10.98, 4.55, 5.2, 0, 0.2, METAL], ['N', 12.36, 18.99, 4.55, 5.2, 0, 0.2, METAL], ['W', 1.8, 10.15, 4.55, 5.2, 0, 0.2, METAL], ['S', 1.25, 8.95, 4.55, 5.2, 0, 0.2, METAL],
    ['N', 2.95, 5.2, 2.75, 3.38, 0, 0.4, 0x4a4540], ['N', 5.35, 8.05, 2.9, 3.62, 0, 0.5, 0x26231f], ['N', 8.35, 10.95, 3.02, 3.72, 0, 0.5, 0x26231f],
    ...balcony('N', 1, 11.6, 6.45, 1, CREAM), ...[1.9, 4, 6.2, 8.4, 10.6].flatMap((u) => bracket('N', u, 6.45, 0xc9bda3)), ...balcony('N', 14.7, 17.8, 6.45, 1, CREAM), ...[15.2, 17.3].flatMap((u) => bracket('N', u, 6.45, 0xc9bda3)),
    ...balcony('W', 4.6, 7.4, 6.45, 0.95, CREAM), ...[5.1, 6.9].flatMap((u) => bracket('W', u, 6.45, 0xc9bda3)), ...balcony('S', 4.6, 7.4, 6.45, 0.9, CREAM), ...[5.1, 6.9].flatMap((u) => bracket('S', u, 6.45, 0xc9bda3)),
    ...[9.95, 13.55].flatMap((y) => [...balcony('N', 1, 7.4, y, 1.15, CREAM), ...balcony('N', 11.8, 15.4, y, 1.15, CREAM), ...balcony('S', 8.2, 14.4, y, 1.1, CREAM)]),
    ['N', 0.42, 0.5, 10.3, 16.1, 0.2, 1.3, 0x2a3040],
  ],
  sweeps: [9.95, 13.55].map((y) => ({ path: [['N', 17.9], ['N'], ['W'], ['S', 3.6]], col: CREAM, profile: [[0, y - 0.32], [1.2, y - 0.26], [1.25, y + 0.66], [1.14, y + 0.66], [1.12, y], [0, y]] })),
  rails: [['N', 2.2, 5.2, -0.1, 0.95, 3.4, 'bars', 0x2b2b2b], ['N', 8.6, 17, -0.1, 0.95, 3.4, 'bars', 0x2b2b2b], ['N', 1, 11.6, 7.11, 0.28, 0.95, 'bars', IRON], ['N', 14.7, 17.8, 7.11, 0.28, 0.95, 'bars', IRON], ['W', 4.6, 7.4, 7.11, 0.28, 0.9, 'bars', IRON],
    ...[10.61, 14.21].flatMap((y) => [['N', 1, 7.4, y, 0.28, 1.1, 'bars', IRON], ['N', 11.8, 15.4, y, 0.28, 1.1, 'bars', IRON], ['N', 17.9, 20.4, y, 0.28, 1.19, 'bars', IRON], ['W', -0.5, 12.8, y, 0.28, 1.19, 'bars', IRON], ['S', -0.8, 3.6, y, 0.28, 1.19, 'bars', IRON]])],
  boards: [
    ...FLOORS.flatMap((y, k) => [...(k ? [2.4, 5.6, 9.7, 13.6, 16.8] : N1).map((u) => ['N', u, y]), ...W1.map((u) => ['W', u, y]), ...S1.map((u) => ['S', u, y])]).map(([f, u, y]) => [f, u - 0.75, u + 0.75, y + 0.6, y + 2.75, 0.04, 'casement']),
    ['N', 0.25, 1.6, 0, 4.4, 0.05, 'frost'], ['N', 2.97, 5.18, 2.77, 3.36, 0.42, 'chic', 0.3], ['N', 5.37, 8.03, 2.92, 3.6, 0.52, 'brina', 0.35], ['N', 8.37, 10.93, 3.04, 3.7, 0.52, 'mark', 0.35],
    ['N', 5.5, 7.9, 0.1, 2.9, 0.06, 'lit', 0.4], ['N', 12.6, 14.5, 0.1, 4.5, 0.06, 'shoes', 0.4], ['N', 17.05, 18.85, 0.1, 4.5, 0.06, 'shoes', 0.4], ['N', 15, 16.6, 2.72, 4.5, 0.06, 'grate'],
    ['W', 2.15, 4.3, 0.1, 4.5, 0.06, 'shoes', 0.4], ['W', 7.6, 9.8, 0.1, 4.5, 0.06, 'shoes', 0.4], ['W', 5.2, 6.9, 3.22, 4.5, 0.06, 'grate'],
    ['S', 1.6, 3.6, 0, 4.5, 0.06, 'down'], ['S', 4.2, 6.2, 0, 4.5, 0.06, 'tagged'], ['S', 6.8, 8.65, 0, 4.5, 0.06, 'down'], ['S', 12.4, 14.2, 0, 3.4, 0.06, 'tagged'], ['S', 14.7, 16.4, 0, 3.4, 0.06, 'down'],
    ['W', 10.25, 11.95, 0.1, 2.9, 0.12, 'pier'], ['S', 0.05, 1.15, 0.1, 2.9, 0.12, 'pier'],
    ['blade', 0, 1, 13.4, 16, 0.02, 'hotel', 0.35], ['blade', 0, 1, 10.4, 12.9, 0.02, 'chicDown', 0.35], ['back', 0, 1, 13.4, 16, 0.02, 'hotel', 0.35], ['back', 0, 1, 10.4, 12.9, 0.02, 'chicDown', 0.35],
  ],
  pictures: {
    casement: [90, 130, casement('#8b8378', '#8b8378', '#cfc8b6')], shoes: [180, 360, shoes(true)], lit: [240, 280, shoes(false)],
    frost: [90, 280, (g, w, h) => { ground(g, w, h, '#77716a'), (g.fillStyle = '#8b857d'), g.fillRect(6, 6, w - 12, h * 0.68), g.fillRect(6, h * 0.72, w - 12, h * 0.26), (g.strokeStyle = '#b98a55'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.4, 11, 0.6, 5.6), g.stroke(), says(g, 'CHIC', w / 2, h * 0.49, w, 'plain', 20, '#c8c2b8', 400); }],
    chic: [260, 70, (g, w, h) => { ground(g, w, h, '#4a4540'), (g.strokeStyle = '#c08a50'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.17, h * 0.5, 15, 0.6, 5.6), g.stroke(), says(g, 'CHIC', w * 0.58, h * 0.34, w * 0.6, 'plain', 34, '#e9e5dc', 400), says(g, 'Hotel', w * 0.58, h * 0.76, w * 0.6, 'plain', 25, '#e9e5dc', 400); }],
    brina: plate(310, 80, '#26231f', [['Brina Dora', 0.52, 'didot', 56, '#f1eee6']]),
    mark: [290, 80, (g, w, h) => { ground(g, w, h, '#26231f'), says(g, 'BD', w / 2, h * 0.5, 80, 'didot', 44, '#e9e6de'), (g.strokeStyle = '#d8d4ca'), (g.lineWidth = 2); for (const s of [-1, 1]) for (const d of [0, 8]) g.beginPath(), g.arc(w / 2 + s * (46 + d), h * 0.5, 10 - d / 2, 0, 5), g.stroke(); }],
    grate: [130, 120, (g, w, h) => { ground(g, w, h, '#6b4f49'), (g.strokeStyle = '#3e332f'), (g.lineWidth = 2); for (let x = -h; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); }],
    down: [120, 240, (g, w, h) => { slats(g, w, h, '#8d8780', '#6b655f'), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.4, h * 0.5, 22, 14), spray(g, w, h, ['#2a2a2c'], 31, 2); }],
    tagged: [120, 240, (g, w, h) => { slats(g, w, h, '#8d8780', '#6b655f'), (g.fillStyle = '#3fb7ae'), g.beginPath(), g.ellipse(w * 0.45, h * 0.62, w * 0.36, h * 0.12, -0.2, 0, 7), g.fill(), spray(g, w, h, ['#183c42', '#ece9e2'], 77, 3); }],
    pier: [120, 200, (g, w, h) => { ground(g, w, h, '#e9e2cf'), (g.fillStyle = '#c3bba8'); for (let y = 0; y < h; y += 43) g.fillRect(0, y, w, 3); (g.lineJoin = g.lineCap = 'round');
      const zigzag = (y, tall, wide, col, points) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), points.forEach((p, k) => g.lineTo(w * (0.1 + (0.8 * k) / (points.length - 1)), h * (y + tall * p))), g.stroke(); };
      const wild = [0.9, 0, 0.6, 0.1, 1, 0.3, 0.8, 0]; zigzag(0.1, 0.24, 17, '#1c5a66', wild), zigzag(0.1, 0.24, 11, '#35b3b5', wild), zigzag(0.42, 0.1, 6, '#c72f55', [1, 0, 1, 0.3, 1, 0, 0.7, 0, 1, 0.2]), zigzag(0.64, 0.12, 6, '#17181a', [0, 0.1, 1, 0.9, 0, 0.2, 1]), zigzag(0.82, 0.12, 6, '#17181a', [1, 0, 0.8, 0.1, 1, 1, 0]);
    }],
    hotel: [84, 220, (g, w, h) => { ground(g, w, h, '#2a3040'), [...'HOTEL'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + k * 0.19), w, 'plain', 38, '#eeeae0', 500)); }],
    chicDown: [84, 210, (g, w, h) => { ground(g, w, h, '#2a3040'), [...'CHIC'].forEach((c, k) => says(g, c, w / 2, h * (0.15 + k * 0.235), w, 'plain', 38, '#eeeae0', 500)); }],
  },
  street: [['mulberry', 'N', 15.3, 2.8, 1.5]],
  glows: [['N', 7, 1.3, 3.6, 2.2, 1.9, 1.4], ['N', 15.6, 1.3, 3.2, 2.2, 1.9, 1.4], ['W', 6, 1.3, 3.4, 2.2, 1.9, 1.4]],
};

/* The office house of white bands and black glass, on pillars */
const WHITE = 0xf5f4f0, GREY = 0xc6c3bb, BLACK = 0x23272b, IN = -3, TURN = 1.33;
const UP = range(7).map((k) => 9.1 + k * 2.93); // the feet of its storeys over the glass
const phones = (g, w, h) => {
  ground(g, w, h, '#efedec'), (g.strokeStyle = '#d3222a'), (g.lineWidth = 11), g.beginPath(), g.arc(w * 0.1, h * 0.36, 24, 0.1, 5.4), g.stroke(), g.beginPath(), g.moveTo(w * 0.1, h * 0.36), g.lineTo(w * 0.1 + 26, h * 0.36), g.stroke();
  says(g, 'Mobile & Electronics', w * 0.36, h * 0.36, w * 0.4, 'plain', 32, '#c2242b'), (g.fillStyle = '#c2242b'), g.fillRect(w * 0.7, h * 0.08, w * 0.28, h * 0.84), says(g, 'ΕΠΙΣΚΕΥΕΣ', w * 0.84, h * 0.34, w * 0.25, 'plain', 34, '#fff'), says(g, 'SERVICE', w * 0.84, h * 0.68, w * 0.25, 'plain', 34, '#fff');
  (g.fillStyle = '#8d9296'); for (const x of [0.18, 0.24, 0.3, 0.36, 0.42, 0.48]) g.fillRect(w * x, h * 0.62, 22, h * 0.28);
};
const glass = {
  name: 'tsaldari-menandrou glass', at: AT, seed: 25095, levels: 9, gf: 5.3, fh: 3.05, back: 0, first: 9, paint: WHITE,
  ring: [[-11.6, -24.6, 2], [-9.8, -21.3, 2], [-8.6, -29.7, 0], [-0.3, -27.5, 1], [-4.9, -7.9, 1], [-11.9, -4, 1], [-15.4, -10.4, 1], [-18.6, -8.6, 1], [-24.4, -18.4, 2]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, side: { wall: 5 }, low: { wall: 6 }, W: { wall: 7 }, inE: { wall: 3, from: [TURN, IN], to: [20.13, IN] }, inS: { wall: 4, from: [0, IN], to: [8.01 - TURN, IN] }, endE: { wall: 3, from: [20.13, IN], to: [20.13, 0] }, endS: { wall: 4, from: [0, 0], to: [0, IN] } },
  storeys: { 3: [[20.13, 'blind']], 4: [[8.01, 'blind']], 5: [[7.29, 'blind']], 6: [[3.67, 'blind']], 7: [[11.39, 'blind']] },
  plain: [['inE', 0, null, -0.8, 5.3, 0, 0xd9d3c6], ['inS', 0, null, -0.8, 5.3, 0, 0xd9d3c6], ['endE', 0, null, -0.8, 5.3, 0, 0xcfcac0], ['endS', 0, null, -0.8, 5.3, 0, 0xcfcac0], ['side', 0, null, -0.8, 5.3, 0, WHITE], ['low', 0, null, -0.8, 5.3, 0, WHITE], ['W', 0, null, -0.8, 5.3, 0, WHITE]],
  panes: [
    ...UP.flatMap((y, k) => [['E', 0.35, 19.85, y + 0.95, y + 2.35, 0.04, BAND, 0, 7, k + 2], ['S', 0.45, 7.75, y + 0.95, y + 2.35, 0.04, BAND, 0, 3, k + 2]]),
    ...[[5.7, 7.2], [7.3, 8.85]].flatMap(([a, z]) => [['E', 0.25, 19.9, a, z, 0.05, BIG, OFFICE, 7, 1], ['S', 0.3, 7.8, a, z, 0.05, BIG, OFFICE, 3, 1]]),
    ['inE', 0.3, 4.4, 0, 2.6, 0.04, BIG, SMALL, 2], ['inE', 6.8, 11.2, 0, 3, 0.04, BIG, CAFE, 2], ['inE', 13.2, 17.3, 0, 3.2, 0.04, BIG, SMALL, 2], ['inS', 3.4, 6.5, 0, 2.6, 0.04, BIG, SMALL],
  ],
  boxes: [
    ...[['E', 20.13], ['S', 8.01]].flatMap(([f, l]) => [[f, -0.05, l, 4.65, 5.62, 0, 0.16, 0xdcd9d1], [f, -0.05, l, 8.88, 9.15, 0, 0.14, WHITE], ...UP.map((y) => [f, 0.2, l - 0.15, y + 0.5, y + 0.92, 0, 0.05, 0x8f979c]), [f, 0, l, 29.7, 30.6, -0.3, 0.1, WHITE]]),
    // black mullions
    ...range(15).map((k) => ['E', 0.2 + k * 1.405, 0.27 + k * 1.405, 5.62, 8.88, 0.05, 0.12, BLACK]), ...range(6).map((k) => ['S', 0.25 + k * 1.5, 0.32 + k * 1.5, 5.62, 8.88, 0.05, 0.12, BLACK]), ['E', 0.2, 19.95, 7.2, 7.3, 0.05, 0.11, BLACK], ['S', 0.25, 7.82, 7.2, 7.3, 0.05, 0.11, BLACK],
    // white posts between the windows
    ...range(8).map((k) => ['E', 0.2 + k * 2.79, 0.34 + k * 2.79, 9.15, 29.7, 0, 0.07, WHITE]), ...range(4).map((k) => ['S', 0.3 + k * 2.44, 0.44 + k * 2.44, 9.15, 29.7, 0, 0.07, WHITE]),
    // the pillars
    ...[[0.4, 1], [3.9, 4.55], [9.4, 10], [14.55, 15.1], [19.5, 20.05]].map(([a, z]) => ['E', a, z, -0.8, 5.05, -0.6, 0, GREY]), ...[[0.1, 0.6], [3.9, 4.4], [7.35, 7.85]].map(([a, z]) => ['S', a, z, -0.8, 5.05, -0.6, 0, GREY]),
  ],
  floors: [['E', [[0, 0], [20.13, 0], [20.13, IN], [TURN, IN]], 5.02, false, 0xd6d3ca], ['S', [[0, 0], [8.01, 0], [8.01 - TURN, IN], [0, IN]], 5.02, false, 0xd6d3ca]],
  boards: [
    ['inE', 0.2, 5.6, 2.8, 4.5, 0.06, 'phones', 0.4], ['inE', 4.6, 5.8, 0, 2.6, 0.06, 'menu', 0.2],
    ['inS', 0.2, 3.2, 0, 2.9, 0.06, 'shut'], ['inS', 0.2, 3.2, 3, 4.6, 0.06, 'lime', 0.35], ['inS', 3.4, 6.5, 2.8, 4.4, 0.06, 'white', 0.3],
    ...[3.95, 9.43, 14.57].map((u) => ['E', u, u + 0.5, 0.9, 2.4, 0.02, 'menu']), ['E', 19.52, 20.03, 0.2, 2.2, 0.02, 'tags'],
    // the blinds hang almost straight down between the pillars
    ['E', 7.2, 9.35, 2.6, 4.6, 0.45, 'orange', 0, 0.4], ['E', 10.05, 10.68, 2.8, 4.6, 0.4, 'orange', 0, 0.35], ['E', 10.72, 14.5, 2.5, 4.6, 0.45, 'presto', 0.06, 0.4], ['E', 15.15, 16.4, 2.5, 4.6, 0.45, 'pizza', 0.06, 0.4], ['E', 16.5, 19.4, 4.1, 4.6, 0.45, 'orange', 0, 0.4],
    ['E', 7.75, 14.7, 5.75, 7.15, 0.13, 'tonis', 0.3],
  ],
  pictures: {
    phones: [560, 176, phones],
    orange: plate(40, 40, '#d2513a', []),
    presto: [420, 230, (g, w, h) => {
      ground(g, w, h, '#ddd0ac'), (g.fillStyle = '#c4302a'), g.beginPath(), g.moveTo(w / 2, h * 0.1), g.lineTo(w * 0.65, h * 0.38), g.lineTo(w / 2, h * 0.7), g.lineTo(w * 0.35, h * 0.38), g.fill(), says(g, 'PRESTO', w / 2, h * 0.36, w * 0.24, 'plain', 32, '#f6ecd2', 800);
      (g.strokeStyle = '#8d7440'), (g.lineWidth = 3), g.strokeRect(9, 9, w - 18, h - 34), (g.fillStyle = '#8d7440'); for (let x = 8; x < w; x += 16) g.fillRect(x, h * 0.93, 8, 8);
      spray(g, w * 0.3, h, ['#b8483a'], 11, 1);
    }],
    pizza: [130, 220, (g, w, h) => { ground(g, w, h, '#ddd0ac'); for (const [a, c] of [[46, '#8d7440'], [38, '#d9a13a'], [26, '#b8483a']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, h * 0.36, a, 0, 7), g.fill(); (g.fillStyle = '#8d7440'); for (let x = 6; x < w; x += 16) g.fillRect(x, h * 0.93, 8, 8); }],
    tonis: [560, 113, (g, w, h) => {
      ground(g, w, h, '#26343a'), says(g, 'Tonis', w * 0.69, h * 0.54, w * 0.42, 'plain', 98, '#e4f4ea', 800), (g.fillStyle = '#d5ecc9');
      // aeroplane, sun, temple and food, one beside the other
      g.beginPath(), g.moveTo(8, 66), g.lineTo(58, 40), g.lineTo(62, 48), g.lineTo(42, 62), g.lineTo(46, 88), g.lineTo(38, 88), g.lineTo(30, 68), g.lineTo(12, 76), g.fill();
      g.beginPath(), g.arc(96, 64, 13, 0, 7), g.fill(); for (let k = 0; k < 8; k++) g.fillRect(93 + 21 * Math.cos(k * 0.785), 61 + 21 * Math.sin(k * 0.785), 6, 6);
      g.beginPath(), g.moveTo(134, 52), g.lineTo(161, 36), g.lineTo(188, 52), g.fill(); for (const x of [138, 152, 166, 180]) g.fillRect(x, 55, 6, 26); g.fillRect(134, 83, 54, 6);
      g.beginPath(), g.arc(224, 60, 20, Math.PI, 0), g.fill(), g.fillRect(203, 65, 42, 7), g.fillRect(205, 77, 38, 9);
    }],
    menu: [60, 160, (g, w, h) => { ground(g, w, h, '#1f2023'); const r = dice(3); for (let y = 8; y < h - 20; y += 26) (g.fillStyle = ['#c98a4a', '#8c3b2a', '#d9c08a'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(17, y + 10, 10, 7, 0, 0, 7), g.fill(), (g.fillStyle = '#d8d5cc'), g.fillRect(33, y + 6, 20, 2), g.fillRect(33, y + 12, 15, 2); }],
    shut: [210, 200, (g, w, h) => { slats(g, w, h, '#a9a8a2', '#7d7c77'), (g.lineWidth = 9), (g.strokeStyle = '#17181a'), (g.lineJoin = 'round'); for (const [x, y, s] of [[0.2, 0.5, 1], [0.45, 0.46, 1.1], [0.72, 0.5, 1]]) (g.fillStyle = '#d8d7d2'), g.beginPath(), g.ellipse(w * x, h * y, 28 * s, 46 * s, 0.2, 0, 7), g.fill(), g.stroke(); spray(g, w, h, ['#2a2b2e'], 19, 3); }],
    lime: [300, 160, (g, w, h) => { ground(g, w, h, '#b5c832'), (g.fillStyle = '#8fa51e'), g.fillRect(0, h * 0.8, w, h * 0.2), says(g, 'PRESTIGE', w * 0.62, h * 0.3, w * 0.66, 'plain', 38, '#26300c'), says(g, 'MOBILE', w * 0.62, h * 0.6, w * 0.66, 'plain', 38, '#26300c'), (g.fillStyle = '#26300c'), g.fillRect(w * 0.08, h * 0.2, 34, 62), (g.fillStyle = '#dfe9a0'), g.fillRect(w * 0.08 + 4, h * 0.26, 26, 42); }],
    white: [300, 150, (g, w, h) => { ground(g, w, h, '#ece9e4'), (g.strokeStyle = '#d3222a'), (g.lineWidth = 10), g.beginPath(), g.arc(w * 0.16, h * 0.42, 20, 0.1, 5.4), g.stroke(), says(g, 'SERVICE', w * 0.6, h * 0.42, w * 0.6, 'plain', 34, '#c2242b'), (g.fillStyle = '#c2242b'), g.fillRect(0, h * 0.86, w, h * 0.14); }],
    tags: [70, 200, (g, w, h) => { ground(g, w, h, '#c6c3bb'), spray(g, w, h * 0.6, ['#3d6f9c', '#26272a'], 41, 2); }],
  },
  street: [['clear', 'E', 17.1, 2.4, 1.5, 'tree']],
  glows: [['inE', 2.4, 1.3, 3.4, 2.4, 2.2, 1.9], ['inE', 9, 1.3, 3.4, 2.4, 1.9, 1.3], ['inS', 5, 1.2, 2.8, 2.2, 2.2, 1.9]],
};

/* The yellowish office tower across the avenue */
const YELLOW = 0xdccfa6, PALE = 0xd8d5c8, FRAME = 0x9db0a6, ROWS = range(8).map((k) => 4.8 + k * 3.1);
const tower = {
  name: 'tsaldari-menandrou tower', at: AT, seed: 28933, levels: 9, gf: 4.8, fh: 3.1, back: 0, first: 9, paint: PALE, worn: { E: 0.35 },
  ring: [[-43.2, -10.8, 2], [-38.1, -13.5, 2], [-39.7, -16.4, 0], [-35.8, -18.5, 1], [-27.3, -2.8, 1], [-29.2, -1.8, 1], [-26, 3.9, 1], [-33, 7.8, 2]],
  frames: { E: { wall: 3 }, nook: { wall: 4 }, F: { wall: 5 }, S: { wall: 6 } },
  storeys: { 3: [[17.85, 'blind']], 4: [[2.15, 'blind', { tint: YELLOW }]], 5: [[6.54, 'blind', { tint: YELLOW }]], 6: [[8.01, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.8, 0, 0xb3ada0], ['nook', 0, null, -0.8, 4.8, 0, YELLOW], ['F', 0, null, -0.8, 4.8, 0, 0xb3ada0], ['S', 0, null, -0.8, 4.8, 0, 0xb3ada0]],
  panes: [...ROWS.flatMap((y, k) => [['E', 0.5, 17.4, y + 0.95, y + 2.6, 0.04, BAND, 0, 7, k + 1], ['S', 0.5, 7.5, y + 0.95, y + 2.6, 0.04, BAND, 0, 3, k + 1]]), ['F', 0.5, 5.9, 0, 2.7, 0.04, BIG, OFFICE, 2], ['S', 0.6, 3.7, 0, 2.7, 0.04, BIG, SMALL], ['S', 4.5, 7.3, 0, 2.7, 0.04, BIG, SMALL], ['E', 6.4, 11, 0, 2.7, 0.04, BIG, SMALL, 2], ['E', 12, 17, 0, 2.7, 0.04, BIG, SMALL, 2]],
  boxes: [
    ...range(14).map((k) => ['E', 0.42 + k * 1.303, 0.52 + k * 1.303, 4.8, 29.6, 0, 0.1, FRAME]), ...range(6).map((k) => ['S', 0.42 + k * 1.41, 0.52 + k * 1.41, 4.8, 29.6, 0, 0.1, FRAME]),
    // the machines under its windows
    ...ROWS.flatMap((y, r) => range(5).filter((k) => (k * 3 + r * 5) % 7 !== 0).map((k) => ['E', 1.1 + k * 3.35, 1.95 + k * 3.35, y + 0.25, y + 0.85, 0.05, 0.42, 0xd9d8d2])), ...ROWS.flatMap((y, r) => (r % 3 ? [['S', 1.1 + (r % 2) * 3.4, 1.95 + (r % 2) * 3.4, y + 0.25, y + 0.85, 0.05, 0.42, 0xd9d8d2]] : [])),
    // panes of glass bricks up the staircase
    ...ROWS.map((y) => ['F', 2.9, 3.6, y + 0.5, y + 2.6, 0, 0.04, 0xa39c7c]),
    ['E', 0, 17.85, 4.5, 4.85, 0, 0.3, PALE], ['F', 0, 6.54, 4.5, 4.85, 0, 0.3, PALE], ['S', 0, 8.01, 4.5, 4.85, 0, 0.3, PALE], ['E', 0, 17.85, 29.4, 30.3, -0.3, 0.14, PALE], ['S', 0, 8.01, 29.4, 30.3, -0.3, 0.14, PALE],
    ...[[0.05, 0.5], [5.7, 6.3], [11.1, 11.8], [17.2, 17.8]].map(([a, z]) => ['E', a, z, -0.8, 4.5, 0, 0.3, 0xcdc7b9]), ...[[0, 0.5], [3.8, 4.4], [7.4, 8]].map(([a, z]) => ['S', a, z, -0.8, 4.5, 0, 0.3, 0xcdc7b9]),
  ],
  boards: [['F', 0.2, 6.3, 2.85, 3.85, 0.05, 'copies', 0.35], ['E', 0.55, 5.65, 2.85, 3.85, 0.05, 'copies', 0.35], ['E', 0.55, 5.65, 0, 2.7, 0.05, 'shutter'], ['S', 0.6, 3.7, 2.85, 3.7, 0.05, 'copies', 0.35]],
  pictures: {
    copies: [560, 90, (g, w, h) => { ground(g, w, h, '#eeece6'), (g.fillStyle = '#2f6d9e'), g.fillRect(0, h * 0.84, w, h * 0.16); for (const x of [0.06, 0.94]) (g.fillStyle = '#c93a30'), g.beginPath(), g.arc(w * x, h * 0.2, 9, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * x - 16, h * 0.76), g.lineTo(w * x - 4, h * 0.34), g.lineTo(w * x + 14, h * 0.46), g.lineTo(w * x + 4, h * 0.52), g.lineTo(w * x + 14, h * 0.76), g.fill(); says(g, 'ΠΡΩΤΟΠΟΡΟΣ', w / 2, h * 0.44, w * 0.76, 'slab', 54, '#a8282a'); }],
    shutter: [250, 135, (g, w, h) => { slats(g, w, h, '#98968f', '#706e69'), spray(g, w, h, ['#3a5f8c', '#1f2022', '#8c3a5c'], 53, 4); }],
  },
  glows: [['F', 3.2, 1.3, 3, 1.8, 2, 2.1]],
};

/* The old house with the green shutters */
const PEACH = 0xf8e6c6, ROSE = 0xecd5bd, TRIM = 0xeee7da, GREEN = 0x1c4636;
const green = (g, w, h) => {
  ground(g, w, h, '#eee7da'), (g.fillStyle = '#d5ccbc'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#1c4636'), g.fillRect(w * 0.17, h * 0.09, w * 0.66, h * 0.91);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8f9a98'), f.addColorStop(1, '#2d3638'), (g.fillStyle = f); for (const x of [0.23, 0.53]) for (const y of [0.13, 0.36, 0.58, 0.8]) g.fillRect(w * x, h * y, w * 0.24, h * 0.17);
};
/** Rusticated stone with what the sprays have left on it. */
const stone = (seed) => (g, w, h) => {
  ground(g, w, h, '#ecd5bd'), (g.fillStyle = '#cbb299'); for (let k = 1; k < 8; k++) g.fillRect(0, (h * k) / 8, w, 2.5); for (let k = 0; k < 8; k++) for (let x = k % 2 ? 40 : 75; x < w; x += 72) g.fillRect(x, (h * k) / 8, 2, h / 8);
  spray(g, w, h, ['#a83228', '#2d2c2e', '#b0455c', '#3c5a78'], seed, 5);
};
const NEO = { N: [1.35, 4.1, 6.85], W: [1.3, 3.75, 6.3, 8.75], E: [0.95, 2.65, 4.35, 6.05, 7.75, 9.45] };
const neo = {
  name: 'tsaldari-menandrou old', at: AT, seed: 5016, levels: 3, gf: 5.3, fh: 4.15, back: 0, first: 9, paint: PEACH,
  ring: [[-21.3, 22.3, 1], [-13.4, 24.4, 1], [-15.93, 34.56, 2], [-27.83, 31.6, 0], [-30.5, 26.3, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 4 } },
  storeys: { 0: [[8.17, 'blind']], 1: [[10.47, 'blind']], 4: [[10.03, 'blind']], 2: [[12.26, 'blind']] },
  plain: [...['N', 'E', 'W'].flatMap((f) => [[f, 0, null, -0.8, 5.3, 0, ROSE]])],
  panes: [],
  boxes: [
    ...[['N', 8.17], ['E', 10.47], ['W', 10.03]].flatMap(([f, l]) => [[f, 0, l, -0.8, 0.75, 0, 0.1, 0x8f979d], [f, 0, l, 4.95, 5.2, 0, 0.14, TRIM], [f, 0, l, 9.3, 9.5, 0, 0.1, TRIM], [f, 0, l, 13.2, 13.45, 0, 0.18, TRIM], [f, 0, l, 13.45, 13.7, 0, 0.5, TRIM], [f, 0, l, 13.7, 14.2, -0.3, 0.08, PEACH], ...range(3).map((k) => [f, (k * l) / 2 - (k ? (k === 2 ? 0.8 : 0.4) : 0), (k * l) / 2 + (k === 2 ? 0 : k ? 0.4 : 0.8), 14.2, 14.85, -0.35, 0.12, PEACH])]),
    ...Object.entries(NEO).flatMap(([f, l]) => l.map((u) => [f, u - 0.68, u + 0.68, 3.2, 3.62, 0, 0.3, GREEN])),
    ['N', 2.95, 5.25, 5.35, 5.6, 0, 0.95, TRIM], ['W', 2.5, 5, 5.35, 5.6, 0, 0.95, TRIM], ...[['N', 3.15], ['N', 4.85], ['W', 2.7], ['W', 4.6]].flatMap(([f, u]) => [[f, u, u + 0.2, 4.7, 5.35, 0, 0.55, TRIM]]),
  ],
  rails: [...[['N', 2.95, 5.25], ['W', 2.5, 5]].map(([f, a, z]) => [f, a, z, 5.6, 1, 0.92, 'ornate', 0x2b2c2d]), ['E', -8.3, -0.05, 0, 2, -0.3, 'bars', 0x222426]],
  boards: [
    ...Object.entries(NEO).flatMap(([f, l]) => [[f, 0, { N: 8.17, E: 10.47, W: 10.03 }[f], 0.75, 4.95, 0.03, f === 'E' ? 'stoneB' : 'stoneA'], ...l.flatMap((u, k) => [[f, u - 0.62, u + 0.62, 0.3, 3.2, 0.12, 'slats'], [f, u - 0.75, u + 0.75, (f === 'N' && k === 1) || (f === 'W' && k === 1) ? 5.65 : 6.2, 8.75, 0.04, 'green'], [f, u - 0.75, u + 0.75, 10.35, 12.9, 0.04, 'green']])]),
    ['N', 3.05, 5.15, 5.75, 6.5, 0.96, 'let'],
  ],
  pictures: {
    green: [100, 170, green], stoneA: [430, 181, stone(23)], stoneB: [430, 181, stone(67)],
    slats: [80, 180, (g, w, h) => { slats(g, w, h, '#1f4a39', '#12301f', 7), (g.strokeStyle = '#0e2219'), (g.lineWidth = 2); for (let x = 5; x < w; x += 9) g.beginPath(), g.moveTo(x, h * 0.66), g.lineTo(x, h), g.stroke(); g.strokeRect(0, h * 0.66, w, h * 0.33); }],
    let: [230, 80, (g, w, h) => { ground(g, w, h, '#eec63c'), (g.fillStyle = '#d6438a'), g.fillRect(0, 0, w * 0.32, h), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.66, h * 0.34, w * 0.62, 'plain', 25, '#b3264e'), (g.fillStyle = '#b3264e'), g.fillRect(w * 0.42, h * 0.62, w * 0.48, 4), g.fillRect(w * 0.42, h * 0.78, w * 0.4, 4); }],
  },
};

/* The white block on pillars, on the other side of Αναξαγόρα */
const CHALK = 0xeeece5;
const goods = (g, w, h) => {
  const r = dice(17); ground(g, w, h, '#211d1b');
  for (const y of [0.08, 0.36]) for (let x = 6; x < w - 20; x += 27) { const c = ['#d9d6ce', '#3f8f57', '#c33a35', '#e2b63c', '#2f4f8c', '#17181b', '#7f8a6a'][Math.floor(7 * r())]; (g.fillStyle = c), g.fillRect(x + 4, h * y, 16, h * 0.2), g.fillRect(x, h * y, 24, h * 0.07); }
  for (let x = 14; x < w; x += 34) (g.fillStyle = '#e9e2d4'), g.beginPath(), g.arc(x, h * 0.72, 7, 0, 7), g.fill(), (g.fillStyle = ['#c9a06a', '#4a3024', '#e9e4da'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(x, h * 0.69, 13, 4, 0, 0, 7), g.fill(), (g.fillStyle = ['#ece9e2', '#b03a34', '#31547c'][Math.floor(3 * r())]), g.fillRect(x - 9, h * 0.76, 18, h * 0.24);
};
const block = {
  name: 'tsaldari-menandrou block', at: AT, seed: 3513, levels: 7, gf: 4.5, fh: 2.95, back: 0, first: 9, paint: CHALK, worn: 0.3,
  ring: [[3.9, 44.5, 0], [-7.5, 42.1, 1], [-4, 26.42, 1], [7.5, 29, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[16.07, 'blind']], 2: [[11.79, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x5e5953], ['N', 0, null, -0.8, 4.5, 0, 0x5e5953]],
  panes: range(6).flatMap((k) => [['W', 0.6, 15.5, 5.35 + k * 2.95, 6.9 + k * 2.95, 0.04, BAND, 0, 6, k + 1]]),
  boxes: [
    ...range(6).flatMap((k) => [...range(5).map((q) => ['W', 2.2 + q * 2.95 - (k % 2) * 0.7, 2.75 + q * 2.95 - (k % 2) * 0.7, 5.3 + k * 2.95, 6.95 + k * 2.95, 0.04, 0.09, q % 2 ? 0x4b3a38 : 0x6d7577]), ['N', 5.4, 6.15, 5.1 + k * 2.95, 6.7 + k * 2.95, 0, 0.05, 0x3a3f42], ['W', 1.6 + ((k * 5) % 12), 2.4 + ((k * 5) % 12), 4.75 + k * 2.95, 5.3 + k * 2.95, 0.02, 0.38, 0xd6d4cc]]),
    // the two thick slabs of its narrow side, and the edge over the pillars
    ['N', 0.2, 5.2, 4.8, 22.4, 0, 0.35, CHALK], ['N', 6.4, 11.6, 4.8, 22.4, 0, 0.35, CHALK], ['N', 0, 11.79, 4.25, 4.8, 0, 0.45, 0xd3cfc4], ['W', 0, 16.07, 4.25, 4.8, 0, 0.45, 0xd3cfc4],
    ...[[0.05, 0.6], [5.5, 6.1], [11.2, 11.75]].map(([a, z]) => ['N', a, z, -0.8, 4.25, 0, 0.4, 0xc4bfb4]), ...[[0.05, 0.6], [5.1, 5.7], [10.2, 10.8], [15.5, 16.05]].map(([a, z]) => ['W', a, z, -0.8, 4.25, 0, 0.4, 0xc4bfb4]),
  ],
  boards: [
    ['N', 0.6, 5.5, 0, 3.4, 0.05, 'goods', 0.35], ['N', 6.1, 11.2, 0, 3.4, 0.05, 'goods', 0.35], ['W', 10.8, 15.5, 0, 3.4, 0.05, 'goods', 0.35], ['W', 5.7, 10.2, 0, 3.4, 0.05, 'closed'], ['W', 0.6, 5.1, 0, 3.4, 0.05, 'closed'],
    ['N', 6.9, 9.5, 3.42, 4.2, 0.12, 'maragkos', 0.3], ['W', 12, 14.6, 3.42, 4.2, 0.12, 'maragkos', 0.3], ...[['N', 5.52, 6.08], ['W', 10.22, 10.78], ['W', 5.12, 5.68]].map(([f, a, z]) => [f, a, z, 0.3, 2.3, 0.42, 'pillar']),
  ],
  pictures: {
    goods: [360, 243, goods], closed: [240, 176, (g, w, h) => { slats(g, w, h, '#7a756e', '#57534e'), spray(g, w, h, ['#c8b04a', '#20201f', '#8c4c7a', '#d9d6ce'], 91, 5); }],
    maragkos: plate(260, 78, '#e9e6dd', [['Μαράγκος', 0.5, 'comic', 46, '#2c3f63']]), pillar: [60, 210, (g, w, h) => { ground(g, w, h, '#c4bfb4'), spray(g, w, h, ['#1f2022', '#7d2f35'], 37, 1), spray(g, w, h * 0.6, ['#26272a'], 58, 2); }],
  },
  glows: [['N', 8.6, 1.4, 3, 2.3, 2, 1.5], ['W', 13, 1.4, 3, 2.3, 2, 1.5]],
};

/* The narrow block of balconies beside the shoe shop, with slanting white posts round its entrance */
const BUFF = 0xe9dfc4, LIME = 0xf0ede4, UPPER = range(7).map((k) => 4 + k * 3.1);
const narrow = {
  name: 'tsaldari-menandrou narrow', at: AT, seed: 18497, levels: 8, gf: 4, fh: 3.1, back: 0, first: 9, paint: BUFF,
  ring: [[18.7, -1.3, 1], [29.6, -7.6, 0], [34.9, 2.2, 2], [23.8, 7.7, 0]],
  frames: { F: { wall: 0 } },
  storeys: { 0: [[12.59, 'blind']] },
  plain: [['F', 0, null, -0.8, 4, 0, BUFF]],
  panes: [
    ...UPPER.flatMap((y, k) => [[1.1, 3.2], [5.2, 7.3], [9, 11]].map(([a, z]) => ['F', a, z, y + 0.1, y + 2.35, 0.04, WINDOW, 0, 1, k + 1])),
    ['F', 4.5, 7.1, 0, 2.5, 0.05, DOOR], ['F', 5.2, 7.3, 3.05, 3.7, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...UPPER.flatMap((y) => [['F', 0.5, 11.9, y - 0.2, y, 0, 1.2, LIME], ['F', 0.5, 11.9, y - 0.24, y + 0.3, 1.2, 1.27, LIME]]),
    ...[0.5, 4.25, 8, 11.7].map((u) => ['F', u, u + 0.2, 4.3, 25.7, 1, 1.18, LIME]), ['F', 0.5, 11.9, 25.5, 25.7, 0, 1.25, LIME],
    ...UPPER.filter((_, k) => k % 3 !== 1).map((y) => ['F', 0.72, 1.05, y + 1.5, y + 2.1, 0.02, 0.6, 0xd9d8d2]),
    ['F', 4.15, 4.4, -0.6, 3, 0, 0.35, LIME], ['F', 7.2, 7.6, -0.6, 3, 0, 0.35, LIME], ['F', 10.3, 10.7, -0.6, 3, 0, 0.35, LIME], ['F', 4.15, 7.6, 2.75, 3, 0, 0.4, LIME],
    ['F', 0.4, 4, -0.6, 0.4, 0.05, 0.75, 0xcfc8b8],
  ],
  rails: [...UPPER.map((y) => ['F', 0.5, 11.9, y + 0.3, 0.7, 1.23, 'bars', 0x2a2a2a]), ['F', 0.1, 2.2, -0.1, 0.95, 3.4, 'bars', 0x2b2b2b]],
  cloths: [['F', 0.9, 4, 2.9, 0.9, 0.7, 0xcfd2d6]],
  hedges: [['F', 0.5, 1.4, 0.4, 1.4], ['F', 2.4, 3.9, 0.4, 0.8]],
  boards: [['F', 1.1, 4, 0.4, 2.7, 0.04, 'curtain', 0.1], ['F', 7.65, 10.25, 0, 3, 0.05, 'mesh']],
  pictures: {
    curtain: [230, 182, (g, w, h) => { ground(g, w, h, '#cfc7ae'), (g.fillStyle = '#a99f86'); for (let x = 5; x < w; x += 13) g.fillRect(x, 0, 4, h); (g.fillStyle = '#2b2624'); for (const x of [0, 0.4, 0.97]) g.fillRect(w * x, 0, 8, h); g.fillRect(0, 0, w, 6); }],
    mesh: [210, 242, (g, w, h) => { ground(g, w, h, '#4b3b38'), (g.strokeStyle = '#7d6a64'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#2f2725'), g.fillRect(w * 0.48, 0, 7, h); }],
  },
  street: [['mulberry', 'F', 5.8, 2.8, 1.5], ...[3.7, 7.2, 8.7, 10.2].map((u) => ['bollard', 'F', u, 3.4])],
  glows: [['F', 5.8, 1.2, 2, 1.8, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 18500: dim, 18497: narrow, 25095: glass, 28933: tower, 5016: neo, 3513: block } };
