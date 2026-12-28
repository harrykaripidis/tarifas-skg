// Αχαρνών with Φολεγάνδρου. Measured on Mapillary 1163746004375195, 289665996695125, 154641720375788, 157650563393373, 1300020653826612, 164992739279738, 1102671230292114, 533459354819722, 755486328946189,
// 3103740136544344, 324758886260538, 540084337634235 (April 2022) and 1200281174132064. See src/world/portrait.js for what the numbers are.
// The photographs stand one to two metres beside the map, so shops are placed by their share of the front and not by the metre of the photograph.
// The banner and the red letters on the office block are political and are left out on purpose; so is the telephone number on the grill's sign.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-462, -3489];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (back, line, step, top) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = line); for (let y = 4; y < h; y += step) g.fillRect(0, y, w, step * 0.4); if (top) (g.fillStyle = top), g.fillRect(0, 0, w, h * 0.07); };

const RAINBOW = ['#e4572e', '#f08a24', '#f4b62c', '#b9c935', '#5fae45', '#2f9a72', '#2c86b8', '#2d5da6', '#3c4a92', '#c23a3f'];
const swirl = (g, x, y, r) => { (g.lineCap = 'round'); RAINBOW.forEach((c, k) => { const a = (k / 10) * Math.PI * 2 - 1.2; (g.strokeStyle = c), (g.lineWidth = r * 0.17), g.beginPath(), g.moveTo(x + Math.cos(a) * r * 0.34, y + Math.sin(a) * r * 0.34), g.quadraticCurveTo(x + Math.cos(a + 0.15) * r * 0.85, y + Math.sin(a + 0.15) * r * 0.85, x + Math.cos(a + 0.85) * r * 0.95, y + Math.sin(a + 0.85) * r * 0.95), g.stroke(); }); };
const BLUE = '#1f6fb4';
const milk = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#d3dfd8'), f.addColorStop(1, '#b4c6bc'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#8d9590'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };
const big = (g, w, h) => { milk(g, w, h), swirl(g, w * 0.5, h * 0.5, w * 0.37); };
const play = (g, w, h) => { milk(g, w, h), says(g, 'play', w * 0.4, h * 0.42, w * 0.56, 'plain', h * 0.23, BLUE, 800), says(g, 'οπαπ', w * 0.46, h * 0.56, w * 0.2, 'plain', h * 0.07, '#55606a'), swirl(g, w * 0.8, h * 0.29, w * 0.14); };
const sign = (g, w, h) => { ground(g, w, h, '#d5d8d8'), says(g, 'play', w * 0.36, h * 0.44, w * 0.5, 'plain', h * 0.78, BLUE, 800), says(g, 'οπαπ', w * 0.46, h * 0.87, w * 0.2, 'plain', h * 0.2, '#55606a'), swirl(g, w * 0.8, h * 0.5, h * 0.44); };
const badge = (g, w, h) => { ground(g, w, h, '#dfe2e0'), swirl(g, w / 2, h / 2, w * 0.45); };
function playDoor(g, w, h) {
  ground(g, w, h, '#d9dcda'); (g.fillStyle = '#20262b'); g.fillRect(8, h * 0.14, w * 0.43, h * 0.82), g.fillRect(w * 0.5, h * 0.14, w * 0.46, h * 0.82), g.fillRect(8, 5, w * 0.43, h * 0.09), g.fillRect(w * 0.5, 5, w * 0.46, h * 0.09);
  (g.fillStyle = '#4b2d6b'), g.fillRect(w * 0.55, h * 0.3, w * 0.3, h * 0.3), (g.fillStyle = '#cfe3ee'), g.fillRect(w * 0.09, h * 0.2, w * 0.12, h * 0.14), (g.fillStyle = BLUE), g.fillRect(w * 0.09, h * 0.2, w * 0.12, h * 0.05), (g.fillStyle = '#c9cfd0'), g.fillRect(w * 0.42, h * 0.42, 4, h * 0.25);
}
function market(g, w, h) {
  ground(g, w, h, '#2a2725'); (g.fillStyle = '#8f9290'), g.fillRect(w * 0.12, 0, w * 0.88, h * 0.32);
  says(g, 'MINI MARKET', w * 0.55, h * 0.09, w * 0.78, 'plain', h * 0.1, '#e9e9e4'), says(g, 'CIRTA', w * 0.58, h * 0.2, w * 0.5, 'plain', h * 0.1, '#e9e9e4');
  const r = dice(7); for (let k = 0; k < 150; k++) (g.fillStyle = ['#b8322c', '#d9b23a', '#3f7a4a', '#d8d5cc', '#3a5f96', '#c9692c'][k % 6]), g.fillRect(k % 2 ? w * 0.34 * r() : w * (0.66 + 0.3 * r()), h * (0.42 + 0.075 * Math.floor(7 * r())), 9, 13);
  (g.fillStyle = '#c9ccc4'), g.fillRect(w * 0.42, h * 0.38, w * 0.2, 5);
}
function hall(g, w, h) { ground(g, w, h, '#a58c6c'), (g.fillStyle = '#3c2c1d'), g.fillRect(w * 0.12, h * 0.1, w * 0.78, h * 0.9), (g.fillStyle = '#a8803f'); for (const x of [0.12, 0.36, 0.62, 0.87]) g.fillRect(w * x, h * 0.1, 6, h * 0.9); g.fillRect(w * 0.12, h * 0.3, w * 0.78, 5), (g.fillStyle = '#d7b870'), g.fillRect(w * 0.4, h * 0.55, w * 0.2, 5); }

const corner = {
  name: 'acharnon-folegandrou play', at: AT, seed: 379, levels: 5, gf: 4.8, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xcfc6b4, slab: [0.26, 0xcac6bb],
  ring: [[31.3, 14.7, 2], [27.7, 14, 2], [28.1, 12.7, 2], [25.8, 12.3, 2], [24.7, 16.8, 0], [10.5, 13.3, 1], [13.6, 0.7, 1], [32.8, 4.1, 0]],
  frames: { P: { wall: 5 }, F: { wall: 6 } },
  flats: { rail: 'bars', iron: 0x8d9190, cloth: false },
  storeys: { 5: [[0.2, 'blind'], [5.6, 'flats'], [11, 'flats'], [13.04, 'blind']], 6: [[0.4, 'blind'], [6.8, 'flats'], [13, 'flats'], [19.2, 'flats'], [19.51, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.8, 0, 0xd2d3cf], ['F', 0, 10.6, -0.8, 4.8, 0, 0xa8927a], ['F', 10.6, null, -0.8, 4.8, 0, 0xcdc6b8]],
  boxes: [
    ['P', 0.75, 12.85, 2.32, 2.95, 0, 0.35, 0xd5d8d8], ...[[2.68, 3.2], [5.3, 6], [8.55, 9.25]].map(([a, z]) => ['P', a, z, -0.8, 2.32, 0, 0.1, 0x77716f]), ['P', 0, 0.8, -0.8, 4.4, 0, 0.12, 0xdcddd9], ['P', 11.95, 13.04, -0.8, 4.4, 0, 0.12, 0xdcddd9],
    ['F', 18.45, 19.5, -0.8, 4.4, 0, 0.12, 0xdcddd9], ['F', 11.3, 13.8, 2.65, 3.15, 0, 0.35, 0xb9bab6], ['F', 14, 18.35, 2.65, 3.15, 0, 0.35, 0xb9bab6], ['F', 13.7, 14.05, -0.8, 2.65, 0, 0.1, 0x7a5a48],
    ['P', 0, 13.04, 16.75, 17.1, 0, 1, 0xcac6bb], ['F', 0, 19.51, 16.77, 17.08, 0, 1, 0xcac6bb],
  ],
  cloths: [['P', 0.4, 6.4, 10.62, 2, 1.4, 0x14875c], ['P', 6.6, 10.8, 10.62, 1.8, 0.4, 0x1f7f5c], ['P', 1.4, 5.8, 7.55, 1.6, 0.9, 0xb7b7b0], ['P', 0.5, 5.4, 13.66, 1.6, 0.6, 0xcfcabd], ['P', 0.4, 5.6, 16.72, 1.8, 0.9, 0xcdb793], ['P', 5.8, 10.9, 16.72, 1.8, 0.9, 0xcfa878], ['F', 8, 12.8, 13.66, 1.5, 0.4, 0x4c6a60]],
  boards: [['P', 5.7, 8.7, 2.36, 2.91, 0.38, 'sign', 0.5], ['P', 0.12, 0.72, 2.3, 2.95, 0.16, 'badge', 0.4], ['P', 0.9, 2.65, 0.05, 2.3, 0.05, 'big', 0.3], ['P', 3.25, 5.25, 0.05, 2.3, 0.05, 'play', 0.3], ['P', 6.05, 8.5, 0, 2.3, 0.05, 'door', 0.3], ['P', 9.3, 11.85, 0.05, 2.3, 0.05, 'play', 0.3],
    ['P', 0.9, 5.9, 2.98, 3.6, 0.05, 'louvre'], ['P', 6, 11.85, 2.98, 3.6, 0.05, 'louvre'], ['F', 11.3, 14.6, 3.2, 3.95, 0.05, 'louvre'], ['F', 14.8, 18.35, 3.2, 3.95, 0.05, 'louvre'],
    ['F', 11.6, 13.6, 0.2, 2.64, 0.05, 'big', 0.25], ['F', 14.2, 18.2, 0.2, 2.64, 0.05, 'wide', 0.25], ['F', 0.8, 4.1, 0, 3.7, 0.06, 'market', 0.3], ['F', 4.4, 7.2, 0, 3.4, 0.05, 'hall', 0.12], ['F', 7.5, 10.4, 0, 3.4, 0.05, 'grey']],
  pictures: { sign: [330, 61, sign], badge: [66, 72, badge], big: [175, 225, big], play: [210, 230, play], wide: [320, 195, play], door: [230, 216, playDoor], louvre: [180, 56, slats('#6d6863', '#3b3835', 7)], market: [300, 336, market], hall: [150, 180, hall], grey: [130, 150, slats('#77736e', '#4a4743', 8)] },
  glows: [['P', 7.3, 1.2, 3.4, 4, 2, 1.1], ['F', 2.5, 1.2, 2.8, 2.2, 1.9, 1]],
  rails: [['P', 7, 9.1, -0.1, 0.9, 6.9, 'bars', 0x33322f]],
  street: [['clear', 'P', 9.6, 6.4, 1.5, 'tree'], ['mulberry', 'P', 9.6, 6.3, 1.6], ['clear', 'F', 15, 2.3, 2.2, 'stuff'], ['mulberry', 'F', 15, 2.3, 0.45], ['mulberry', 'F', 0.4, 2.3, 0.55]],
};

const OFF = [0, 1, 2, 3].map((k) => 5.3 + 3.2 * k), SAND = 0xbfb192;
const band = (f, a, z, n) => OFF.flatMap((y) => [[f, a, z, y + 1.6 + n, y + 3.2 - n, 0, 0.5, SAND]]);
const LF = [0, 3.5, 6.8, 10, 13.1, 16.4, 19.9], LA = Array.from({ length: 10 }, (_, k) => 0.1 + 3.52 * k), LC = [0.1, 4, 7.9, 11.8, 15.7];
const louvres = (f, list, floors) => floors.flatMap((k) => list.map((u) => [f, u, u + 1.3, OFF[k] + 0.02, OFF[k] + 1.58, 0.2, 'slat']));
const office = {
  name: 'acharnon-folegandrou office', at: AT, seed: 1435, levels: 5, gf: 5.3, fh: 3.2, back: 0, first: 1, sun: false, paint: 0x5a5046, slab: [0.2, SAND],
  ring: [[-34.8, -1.4, 1], [-13.6, 1.3, 1], [-22.4, 33.2, 1], [-39.4, 30.6, 0], [-38.1, 20.5, 2], [-33.4, 21.6, 2], [-30.3, 9.6, 2], [-36.3, 8.1, 0]],
  frames: { K: { wall: 0 }, A: { wall: 1 }, C: { wall: 2 } },
  storeys: { 0: [[21.37, 'blind']], 1: [[33.09, 'blind']], 2: [[17.19, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.3, 0, 0xa1967f], ['A', 0, null, -0.8, 5.3, 0, 0xa1967f], ['C', 0, null, -0.8, 5.3, 0, 0xa1967f]],
  panes: OFF.flatMap((y) => [['K', 0.1, 21.2, y + 0.02, y + 1.58, 0.05, BIG, OFFICE, 12], ['A', 0.1, 33, y + 0.02, y + 1.58, 0.05, BIG, OFFICE, 18], ['C', 0.1, 17.1, y + 0.02, y + 1.58, 0.05, BIG, OFFICE, 10]]),
  boxes: [
    ...band('K', -0.48, 21.37, 0), ...band('A', -0.48, 33.55, 0.02), ...band('C', 0, 17.19, 0.04),
    ['K', -0.38, 21.37, 4.1, 5.3, 0, 0.4, 0xaea289], ['A', -0.38, 33.45, 4.12, 5.28, 0, 0.4, 0xaea289], ['C', 0, 17.19, 4.14, 5.26, 0, 0.4, 0xaea289],
    ['K', -0.1, 21.37, -0.8, 0.55, 0, 0.12, 0xc9c6bd], ['A', -0.1, 15.1, -0.8, 0.33, 0, 0.11, 0xc9c6bd], ['A', 18.4, 33.2, -0.8, 0.33, 0, 0.11, 0xc9c6bd],
    ['K', 0, 21.37, 18.1, 18.7, 0, 0.5, SAND], ['A', -0.48, 33.55, 18.06, 18.68, 0, 0.5, SAND], ['C', 0, 17.19, 18.04, 18.66, 0, 0.5, SAND],
  ],
  boards: [
    ...louvres('K', LF, [0, 1]), ...louvres('A', LA, [0, 1, 2, 3]), ...louvres('C', LC, [0, 1]),
    ['K', 1.8, 5.1, 0.7, 3.9, 0.06, 'shutter'], ['K', 6.3, 8.85, 0.7, 3.9, 0.06, 'shutter'], ...[[10.8, 13], [14.05, 16.6], [17.7, 20.1]].flatMap(([a, z]) => [['K', a, z, 2.35, 3.9, 0.06, 'shutter'], ['K', a, z, 0.6, 1.5, 0.06, 'shutter']]),
    ...[[0.9, 3.3], [4.2, 6.7], [9.8, 12.9], [22, 24.5], [30, 32.6]].map(([a, z]) => ['A', a, z, 0.36, 3.4, 0.06, 'shutter']), ['A', 8.5, 9.6, 0.36, 3.4, 0.06, 'pale'], ['A', 25.4, 28.1, 0.36, 3.2, 0.06, 'pale'], ['A', 15.15, 18.35, 0, 3.3, 0.06, 'entry', 0.15],
  ],
  pictures: {
    slat: [70, 84, slats('#4b4038', '#1d1916', 8)], shutter: [150, 160, slats('#a39d93', '#817b72', 6, '#d2cec4')], pale: plate(60, 80, '#c8c5b6', []),
    entry: [260, 268, (g, w, h) => { ground(g, w, h, '#8f8468'), (g.fillStyle = '#2a2a28'), g.fillRect(w * 0.06, h * 0.1, w * 0.66, h * 0.9), (g.fillStyle = '#cfd0c8'); for (const x of [0.18, 0.4, 0.62]) g.fillRect(w * x, h * 0.16, 7, h * 0.84); g.fillRect(w * 0.18, h * 0.16, w * 0.46, 7), (g.fillStyle = '#5a5c56'), g.fillRect(w * 0.21, h * 0.2, w * 0.18, h * 0.76), g.fillRect(w * 0.43, h * 0.2, w * 0.18, h * 0.76); }],
  },
  rounds: [['A', 21, 4.1, 0.42, -0.4, 1.6, 0xc9c8c0]],
  rails: [['A', 1.2, 7.8, 0.4, 0.9, 4.8, 'bars', 0x33322f], ['A', 11.9, 14.8, 0.4, 0.9, 4.8, 'bars', 0x33322f], ['A', 20.9, 31.5, 0.4, 0.9, 4.8, 'bars', 0x33322f]],
  street: [['clear', 'A', 11.1, 8.2, 2, 'tree'], ['mulberry', 'A', 21, 4.1, 1.75], ['mulberry', 'A', 0.6, 4.1, 1.6]],
};

const GRILL = '#5a2f1c';
const food = (g, x, y, r, c) => { (g.fillStyle = '#e8ddc6'), g.beginPath(), g.ellipse(x, y, r * 1.15, r * 0.82, 0, 0, 7), g.fill(); const d = dice(Math.round(x) + 3); for (let k = 0; k < 22; k++) (g.fillStyle = c[k % c.length]), g.beginPath(), g.ellipse(x + (d() - 0.5) * r * 1.6, y + (d() - 0.5) * r, r * 0.24, r * 0.15, d() * 3, 0, 7), g.fill(); };
const MEAT = ['#a8441f', '#d98a35', '#7c2d16', '#d6b04a'];
function grillo(g, w, h) {
  ground(g, w, h, GRILL); food(g, w * 0.08, h * 0.22, h * 0.2, MEAT), food(g, w * 0.08, h * 0.7, h * 0.25, MEAT);
  says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w * 0.31, h * 0.13, w * 0.2, 'plain', h * 0.13, '#e9cf6a'), says(g, 'grillo S', w * 0.29, h * 0.42, w * 0.25, 'plain', h * 0.42, '#e2572b', 800);
  (g.fillStyle = '#d9b77e'), g.fillRect(w * 0.21, h * 0.75, w * 0.18, 3), g.fillRect(w * 0.23, h * 0.85, w * 0.14, 3);
  [[0.49, MEAT], [0.63, ['#b5341f', '#d9793a']], [0.77, ['#e5c558', '#d8a93a']], [0.91, MEAT]].forEach(([x, c]) => food(g, w * x, h * 0.36, h * 0.27, c)); for (let k = 0; k < 9; k++) food(g, w * (0.45 + 0.062 * k), h * 0.83, h * 0.1, MEAT);
}
const side = (g, w, h) => { ground(g, w, h, GRILL), says(g, 'grillo S', w * 0.5, h * 0.36, w * 0.86, 'plain', h * 0.42, '#e2572b', 800), food(g, w * 0.3, h * 0.78, h * 0.17, MEAT), food(g, w * 0.7, h * 0.78, h * 0.17, MEAT); };
function diner(g, w, h) { // the red window with the lit menu behind it
  ground(g, w, h, '#25282a'); (g.fillStyle = '#77705f'), g.fillRect(0, 0, w, h * 0.14), (g.fillStyle = '#f3efe0'); for (const x of [0.12, 0.33, 0.7]) g.fillRect(w * x, h * 0.07, 16, 5);
  (g.fillStyle = '#a8925c'), g.fillRect(w * 0.42, h * 0.22, w * 0.5, h * 0.2); for (let k = 0; k < 5; k++) food(g, w * (0.48 + 0.095 * k), h * 0.31, h * 0.045, MEAT);
  (g.fillStyle = '#8d8a80'), g.fillRect(w * 0.06, h * 0.44, w * 0.2, h * 0.2), (g.fillStyle = '#6d4424'), g.fillRect(w * 0.6, h * 0.5, w * 0.3, h * 0.1);
  (g.fillStyle = '#64101b'); g.fillRect(0, 0, w, 9), g.fillRect(0, h - 10, w, 10), g.fillRect(0, h * 0.68, w, 13), g.fillRect(0, 0, 9, h), g.fillRect(w - 9, 0, 9, h), g.fillRect(w * 0.48, 0, 11, h);
}
function open(g, w, h) {
  ground(g, w, h, '#1b1816'); (g.fillStyle = '#d2a63f'), g.fillRect(w * 0.3, h * 0.03, w * 0.32, h * 0.13), (g.fillStyle = '#c8b893'), g.fillRect(w * 0.42, h * 0.5, w * 0.5, h * 0.16), (g.fillStyle = '#e39a44'), g.fillRect(w * 0.46, h * 0.36, w * 0.42, h * 0.1);
  (g.fillStyle = '#7f7c74'), g.fillRect(w * 0.42, h * 0.66, w * 0.5, h * 0.3), (g.fillStyle = '#6e2a1c'), g.fillRect(0, 0, w * 0.13, h * 0.62); for (let k = 0; k < 5; k++) food(g, w * 0.065, h * (0.08 + 0.11 * k), w * 0.045, MEAT);
}
function ironDoor(g, w, h) { ground(g, w, h, '#b3a78f'), (g.fillStyle = '#4b4a46'), g.beginPath(), g.arc(w * 0.5, h * 0.13, w * 0.3, 0, 7), g.fill(), (g.strokeStyle = '#d6d1c4'), (g.lineWidth = 4), g.stroke(), (g.fillStyle = '#5d5b55'), g.fillRect(w * 0.12, h * 0.38, w * 0.76, h * 0.62); g.beginPath(); for (let k = 0; k <= 6; k++) g.moveTo(w * (0.12 + 0.1267 * k), h * 0.38), g.lineTo(w * (0.12 + 0.1267 * k), h); for (const y of [0.38, 0.5, 0.75, 0.99]) g.moveTo(w * 0.12, h * y), g.lineTo(w * 0.88, h * y); g.stroke(); }
const coke = (g, w, h) => { ground(g, w, h, '#b81428'), g.save(), g.translate(w / 2, h * 0.24), g.rotate(-0.12), says(g, 'Coca-Cola', 0, 0, w * 0.86, 'brush', w * 0.32, '#f4eeee'), g.restore(), (g.fillStyle = '#4a120f'), g.fillRect(w * 0.38, h * 0.5, w * 0.24, h * 0.28), g.fillRect(w * 0.44, h * 0.42, w * 0.12, h * 0.1); };

const ROUGH = 0xbca67c, PINK = 0xd9ab98, CLAD = 0x6b6a67;
const grill = {
  name: 'acharnon-folegandrou grill', at: AT, seed: 19849, levels: 2, gf: 5.6, fh: 3.3, back: 0, first: 1, sun: true, paint: 0xc4b491, slab: [0.2, 0xb9ab8c], worn: 0.35,
  ring: [[-7.9, -18.4, 1], [-10.9, -7.5, 1], [-23.8, -9.9, 2], [-22.1, -16, 2], [-18.1, -14.8, 2], [-17.6, -15.9, 2], [-18.9, -16.3, 2], [-17.6, -21.1, 0]],
  frames: { G: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[11.33, 'blind']], 1: [[13.07, 'blind']] },
  plain: [['G', 0, null, -0.8, 5.6, 0, 0xb3a78f], ['S', 0, null, -0.8, 4.25, 0, CLAD], ['S', 0, null, 4.25, 5.6, 0, PINK]],
  panes: [['S', 1.3, 4.6, 5.8, 8, 0.05, DOOR], ['S', 7.1, 9, 6.3, 8.4, 0.05, BIG, OFFICE], ['S', 10.4, 12.1, 5.8, 8, 0.05, BIG, OFFICE]],
  boxes: [
    ['G', 0, 9.8, 4.3, 4.58, 0, 1.9, 0xcfcabc], ['S', 10.6, 14.9, 4.31, 4.57, 0, 0.5, 0xcfcabc], ['G', 0.05, 5.6, 4.58, 5.78, 1.7, 1.84, 0x3a2a22],
    ...[[0.5, 4.5], [5.4, 8.8], [9.6, 12.7]].flatMap(([a, z]) => [['S', a, z, 3.65, 4.15, 0, 0.6, 0x74756f]]), ['S', 0, 13.07, 1.18, 1.24, 0, 0.03, 0x5c5954],
    ['S', 0.2, 5.9, 5.35, 6.2, 0, 1.1, ROUGH], ['S', 5.9, 10, 5.35, 6.1, 0, 0.3, ROUGH], ['S', 10, 13, 5.4, 6, 0, 1, ROUGH], ['G', 2, 5.6, 5.8, 6, 0, 1, ROUGH], ['G', 8.8, 11.2, 5.8, 6, 0, 1, ROUGH],
    ['G', 0, 11.33, 8.75, 9.05, 0, 0.6, 0xb9ab8c], ['S', 0, 13.07, 8.76, 9.04, 0, 0.6, 0xb9ab8c], ['G', 4.4, 4.92, 0.4, 3.6, 3.42, 3.46, 0x7e1020],
  ],
  rounds: [['G', 4.3, 3.44, 0.03, -0.3, 3.7, 0x2a2a2a], ['G', 5.9, 4, 0.4, -0.4, 1.5, 0xc9c8c0]],
  rails: [['S', 0.25, 5.85, 6.2, 0.55, 1.05, 'ornate', 0xd2cdc0], ['S', 10.05, 12.95, 6, 0.75, 0.95, 'ornate', 0xd2cdc0], ['G', 2.05, 5.55, 6, 0.85, 0.95, 'ornate', 0xc9c4b7], ['G', 8.85, 11.15, 6, 0.85, 0.95, 'ornate', 0xc9c4b7], ['G', 5, 9, 0.35, 0.85, 4.5, 'bars', 0x33322f]],
  cloths: [['G', 0.05, 9.8, 4.28, 2.9, 1.25, 0x77756f]],
  boards: [
    ['G', 0.05, 5.6, 4.58, 5.78, 1.87, 'grillo', 0.35], ['S', 13.1, 14.75, 4.6, 5.76, 0.03, 'side', 0.35],
    ['S', 0.6, 4.4, 1.4, 3.62, 0.05, 'diner', 0.4], ['S', 5.5, 8.7, 1.4, 3.62, 0.05, 'diner', 0.4], ['S', 9.7, 12.6, 1.4, 3.62, 0.05, 'diner', 0.4],
    ['G', 0.9, 5.2, 0, 3.1, 0.05, 'open', 0.45], ['G', 5.5, 9.6, 0.4, 3, 0.05, 'dim', 0.12], ['G', 9.95, 11.2, 0, 4.2, 0.05, 'iron'], ['G', 4.4, 4.92, 0.4, 3.6, 3.49, 'coke'],
    ['G', 2.9, 4.4, 6, 8, 0.05, 'red'], ['G', 6.6, 8.2, 6.2, 8, 0.05, 'red'], ['G', 9.2, 10.5, 6, 8, 0.05, 'red'],
  ],
  pictures: { grillo: [666, 144, grillo], side: [180, 126, side], diner: [320, 200, diner], open: [340, 245, open], dim: plate(100, 60, '#2b2723', []), iron: [110, 370, ironDoor], coke: [66, 400, coke], red: [90, 120, slats('#824740', '#66352f', 6, '#cfc6b2')] },
  glows: [['G', 3, 1.4, 3.6, 4.4, 2.3, 1.6], ['S', 7, 1, 2.8, 8, 2.4, 1]],
  street: [['clear', 'G', 5.9, 4, 1.5, 'tree'], ['mulberry', 'G', 5.9, 4, 1.65], ['planter', 'G', 6.9, 3.3], ['planter', 'G', 8.3, 3.3], ['bush', 'G', 7.6, 3.2, 0.9], ['bush', 'G', 9.1, 3.2, 0.9]],
};

const scrawl = (g, x, y, a, b, col, n, thick, r) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b / 2); for (let k = 1; k <= n; k++) g.lineTo(x + (a * k) / n, y + b * r()); g.stroke(); };
function graffiti(g, w, h) {
  const m = w / 10.34, Y = (y) => h - y * m, R = (u, z, a, b, c) => ((g.fillStyle = c), g.fillRect(u * m, Y(b), (z - u) * m, (b - a) * m)), r = dice(23);
  ground(g, w, h, '#aea48f'); R(0, 10.34, 0, 0.22, '#8d877b'); g.fillStyle = 'rgba(70,64,54,.16)'; for (let k = 0; k < 26; k++) g.fillRect(w * r(), h * r() * 0.5, 3, h * 0.4 * r());
  const wild = (u, z, fill, edge) => { (g.fillStyle = fill), g.beginPath(), g.moveTo(u * m, Y(0.15)); for (let k = 0; k <= 10; k++) g.lineTo((u + ((z - u) * k) / 10) * m, Y(1 + 0.3 * r())); g.lineTo(z * m, Y(0.15)), g.fill(); for (let k = 0; k < 4; k++) scrawl(g, (u + ((z - u) * k) / 4 + 0.08) * m, Y(1), ((z - u) / 4 - 0.12) * m, 0.8 * m, edge, 6, 5, r); };
  wild(0.4, 3.7, '#2f9a72', '#1c2f55'), wild(6.2, 9.4, '#a7a5b0', '#33303f');
  scrawl(g, 0.25 * m, Y(1.95), 1 * m, 0.45 * m, '#26262b', 9, 4, r), scrawl(g, 2.8 * m, Y(1.95), 0.95 * m, 0.4 * m, '#26262b', 9, 4, r), scrawl(g, 6 * m, Y(2.15), 1 * m, 0.35 * m, '#26262b', 9, 4, r), scrawl(g, 6.2 * m, Y(1.7), 0.6 * m, 0.4 * m, '#4d8a5a', 5, 3, r), scrawl(g, 8.8 * m, Y(2), 1 * m, 0.7 * m, '#26262b', 12, 3, r);
  R(1.25, 2.8, 1.2, 2.6, '#d3cdbe'), R(1.35, 2.7, 1.3, 2.52, '#37332f'), R(7, 8.6, 1.15, 2.7, '#d8d3c6'), R(7.12, 8.48, 1.27, 2.58, '#191a1c'), R(7.75, 8.42, 1.3, 2.1, '#8f938f');
  R(3.85, 6.05, 0, 2.95, '#c2b8a1'), R(4.05, 5.85, 0.2, 2.75, '#4a443b'), R(4.2, 5.6, 0.35, 2.4, '#6f171b'), R(4.32, 4.86, 1.1, 2.28, '#3b2f2b'), R(4.96, 5.48, 1.1, 2.28, '#3b2f2b'), R(3.9, 6, 0, 0.18, '#d0cabd'), R(3.95, 5.95, 0.18, 0.34, '#b9b3a6');
}
const flats = {
  name: 'acharnon-folegandrou graffiti', at: AT, seed: 376, levels: 5, gf: 3.7, fh: 3.3, back: 0, first: 1, sun: false, paint: 0xbdb29b, slab: [0.24, 0xb5ab97], worn: 0.3,
  ring: [[24.7, 16.8, 2], [27.1, 17.6, 2], [26.2, 21.3, 2], [27.5, 21.7, 2], [24.8, 28.6, 0], [17.8, 26.6, 2], [18.4, 25.6, 2], [16.6, 24.9, 2], [16.2, 25.8, 0], [7.7, 23.3, 1], [10.5, 13.3, 0]],
  frames: { Q: { wall: 9 } },
  flats: { rail: 'bars', iron: 0x5f625e, cloth: false },
  storeys: { 9: [[0.8, 'blind'], [5.2, 'flats'], [9.7, 'flats'], [10.34, 'blind']] },
  plain: [['Q', 0, null, -0.8, 3.7, 0, 0xaea48f]],
  boxes: [['Q', 0.9, 1.65, 2.85, 3.35, 0, 0.35, 0xd3d2cb], ['Q', 6.35, 7, 2.75, 3.2, 0, 0.35, 0xcfcec6], ['Q', 0, 10.34, 16.7, 17, 0, 0.7, 0xb5ab97]],
  cloths: [['Q', 0.9, 3.4, 16.65, 1.4, 0.8, 0x1b8d68], ['Q', 3.6, 9.6, 16.65, 1.5, 0.9, 0x1b8d68], ['Q', 0.9, 3.4, 13.3, 1.2, 2, 0x178763]],
  boards: [['Q', 0.02, 10.32, 0, 3.4, 0.05, 'wall']],
  pictures: { wall: [700, 231, graffiti] },
  rails: [['Q', 5, 8.4, -0.1, 0.9, 6.9, 'bars', 0x33322f]],
  street: [['clear', 'Q', 4.1, 6.4, 1.5, 'tree'], ['clear', 'Q', 9.3, 6.3, 1.5, 'tree'], ['mulberry', 'Q', 4.1, 6.3, 1.65], ['mulberry', 'Q', 9.3, 6.3, 1.7]],
};

function chemist(g, w, h) {
  ground(g, w, h, '#ddd9cc'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.5, h * 0.09, w * 0.86, 'plain', h * 0.13, '#22312b', 800); (g.fillStyle = '#25302e'), g.fillRect(w * 0.03, h * 0.19, w * 0.94, h * 0.78);
  (g.fillStyle = '#e8f3ec'), g.fillRect(w * 0.1, h * 0.22, w * 0.7, 5); const r = dice(11); for (let k = 0; k < 110; k++) (g.fillStyle = ['#bcd9cd', '#e6ebe6', '#7fb6a2', '#4f8a80'][k % 4]), g.fillRect(w * (0.06 + 0.56 * r()), h * (0.42 + 0.085 * Math.floor(5 * r())), 12, 10);
  (g.fillStyle = '#c9cdc8'), g.fillRect(w * 0.66, h * 0.19, 6, h * 0.78), g.fillRect(w * 0.03, h * 0.86, w * 0.63, 6), (g.fillStyle = '#dfe6e2'), g.fillRect(w * 0.7, h * 0.3, w * 0.09, h * 0.14), g.fillRect(w * 0.7, h * 0.5, w * 0.09, h * 0.12);
}
const cross = (g, w, h) => { ground(g, w, h, '#0c1a14'), (g.fillStyle = '#22d877'), g.fillRect(w * 0.36, h * 0.06, w * 0.28, h * 0.88), g.fillRect(w * 0.06, h * 0.36, w * 0.88, h * 0.28), (g.fillStyle = '#0c1a14'), g.fillRect(w * 0.44, h * 0.14, w * 0.12, h * 0.72), g.fillRect(w * 0.14, h * 0.45, w * 0.72, h * 0.1); };
function mobile(g, w, h) {
  slats('#b9b8b2', '#8f8e89', 8)(g, w, h); (g.fillStyle = '#23262d'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#c9a93c'), g.fillRect(w * 0.02, 0, w * 0.96, h * 0.1), says(g, 'NAHAR MOBILE & GIFT CORNER', w * 0.5, h * 0.053, w * 0.9, 'plain', h * 0.062, '#3a2417');
  (g.strokeStyle = '#2fae7d'), (g.lineWidth = 10), g.strokeRect(5, h * 0.22, w - 10, h * 0.76), (g.fillStyle = '#25262a'); for (const [x, y, a, b] of [[0.1, 0.28, 0.07, 0.6], [0.17, 0.52, 0.12, 0.1], [0.29, 0.28, 0.07, 0.6], [0.42, 0.28, 0.07, 0.6], [0.42, 0.28, 0.17, 0.08], [0.42, 0.8, 0.17, 0.08], [0.65, 0.28, 0.07, 0.6], [0.83, 0.28, 0.07, 0.6]]) g.fillRect(w * x, h * y, w * a, h * b);
}
const redDoor = (g, w, h) => { ground(g, w, h, '#5a4c3f'), (g.fillStyle = '#571119'), g.fillRect(w * 0.12, h * 0.14, w * 0.76, h * 0.86), (g.fillStyle = '#2d1416'), g.fillRect(w * 0.2, h * 0.24, w * 0.25, h * 0.45), g.fillRect(w * 0.55, h * 0.24, w * 0.25, h * 0.45), (g.fillStyle = '#c7b27a'), g.fillRect(w * 0.48, h * 0.55, 4, h * 0.15); };

const BLOCK = 0xc3b9a4;
const chemistHouse = {
  name: 'acharnon-folegandrou chemist', at: AT, seed: 19850, levels: 5, gf: 3.5, fh: 3, back: 0, first: 1, sun: false, paint: BLOCK, slab: [0.24, 0xb8ae9b], worn: 0.3,
  ring: [[-25.4, -36, 2], [-17.1, -33.3, 2], [-17.5, -32, 2], [-14.2, -30.9, 2], [-13.8, -32.2, 1], [-4.9, -29.3, 1], [-7.9, -18.4, 0], [-16.8, -20.9, 2], [-16.4, -22.1, 2], [-18.5, -22.7, 2], [-19, -21.4, 2], [-23.6, -22.8, 2], [-23.2, -23.5, 2], [-24.6, -24, 2], [-23.7, -26.4, 2], [-24.7, -27, 2], [-23.5, -30.3, 2], [-25.9, -31.3, 0]],
  frames: { L: { wall: 4 }, B: { wall: 5 } },
  flats: { rail: 'ornate', iron: 0x5a5751, cloth: false },
  storeys: { 4: [[9.4, 'blind']], 5: [[0.8, 'blind'], [4, 'flats'], [7.3, 'blind'], [10.5, 'flats'], [11.28, 'blind']] },
  plain: [['B', 0, null, -0.8, 3.5, 0, 0xbfb196], ['L', 0, null, -0.8, 6.4, 0.03, 0x5f7185], ['L', 0, null, 6.4, 15.5, 0.03, 0xc3c9cd], ['B', 4.15, 7.15, 3.5, 15.4, 0.03, 0xa58f79]],
  panes: [0, 1, 2, 3].map((k) => ['B', 4.95, 6.35, 3.5 + 3 * k, 6.45 + 3 * k, 0.07, WINDOW, 0, 1, k + 1]),
  boxes: [['B', 0, 11.28, 3.2, 3.5, 0, 0.9, 0xb3a994], ['B', 0, 11.28, 15.3, 15.6, 0, 0.8, 0xb8ae9b], ['B', 5.9, 6.6, 3.55, 4.05, 0.05, 0.4, 0xd3d2cb], ['B', 11.7, 15.3, 2.45, 3.05, -0.06, 0, 0xa81f24], ['B', 12.1, 15.2, 1.35, 2.3, -0.06, 0, 0xa81f24], ...[11.65, 15.3].map((u) => ['B', u, u + 0.07, -0.5, 3.2, -0.14, -0.07, 0x4a4a48])],
  rounds: [['B', 3.3, 3.8, 0.4, -0.4, 1.5, 0xc9c8c0], ['B', 9.3, 3.8, 0.4, -0.4, 1.5, 0xc9c8c0]],
  rails: [['B', 11.7, 15.3, 0, 1.3, -0.1, 'bars', 0x6a6b68], ['B', 4.4, 8.6, 0.4, 0.9, 4.5, 'bars', 0x33322f]],
  cloths: [['B', 0.6, 3.9, 3.15, 1, 0.35, 0xcfc8b6]],
  boards: [['B', 0.6, 3.9, 0, 3.1, 0.05, 'chemist', 0.5], ['B', 4.05, 4.75, 2.5, 3.15, 0.85, 'cross', 0.9], ['B', 5.1, 6.6, 0, 2.7, 0.05, 'door'], ['B', 7.4, 10.9, 0, 3.1, 0.05, 'mobile', 0.03], ['B', 11.7, 15.3, 2.45, 3.05, 0.03, 'wash', 0], ['B', 12.1, 15.2, 1.35, 2.3, 0.03, 'clean', 0]],
  pictures: {
    chemist: [350, 329, chemist], cross: [84, 78, cross], door: [110, 198, redDoor], mobile: [370, 328, mobile],
    wash: plate(360, 60, '#b92228', [['CAR WASH', 0.54, 'plain', 48, '#f2ece8']]), clean: plate(310, 95, '#b92228', [['ΒΙΟΛΟΓΙΚΟΣ ΚΑΘΑΡΙΣΜΟΣ', 0.3, 'plain', 32, '#f2ece8'], ['ΑΠΟΛΥΜΑΝΣΗ', 0.72, 'plain', 32, '#f2ece8']]),
  },
  glows: [['B', 2.3, 1.2, 3, 2.8, 2, 1.3]],
  street: [['clear', 'B', 3.3, 3.8, 1.5, 'tree'], ['clear', 'B', 9.3, 3.8, 1.5, 'tree'], ['mulberry', 'B', 3.3, 3.8, 1.65], ['mulberry', 'B', 9.3, 3.8, 1.65]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_12': { 19849: grill, 19850: chemistHouse }, '16_13': { 379: corner, 1435: office, 376: flats } };
