// Θεόδωρου Δηληγιάννη with Νεοφύτου Μεταξά, across from the railway station. Measured on Mapillary 1439612109891157, 4689925984469482, 365325538643982, 165934412550401, 141971578327445, 169966855475640 and 110266734959974 (February 2022).
// See src/world/portrait.js for what the numbers are. Addresses, telephones and web pages on the signs are only strokes.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1248, -1721];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const MILK = 0xfaf3e6, PLASTER = 0xf3ece1, METAL = 0xa9a7a8;
/** Thin split stones in long rows, as they are round the windows of the hotel. */
const stones = (seed) => (g, w, h) => { ground(g, w, h, '#b7a898'); const r = dice(seed); for (let y = 0; y < h; y += 7) for (let x = -20 * r(); x < w; ) { const a = 18 + 46 * r(); (g.fillStyle = ['#d3c6b6', '#c2b19f', '#a4968a', '#dcd3c6', '#93867c'][Math.floor(5 * r())]), g.fillRect(x, y, a - 1, 6), (x += a); } };
const lobby = (words) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#4e5350', '#1c1e1d'), (g.fillStyle = '#d8cf9a'), g.fillRect(w * 0.06, 0, w * 0.1, h), (g.fillStyle = 'rgba(214,196,120,.5)'), g.fillRect(w * 0.82, 0, w * 0.12, h), (g.fillStyle = '#e9e7e0');
  for (const x of [0.25, 0.42, 0.62]) g.beginPath(), g.ellipse(w * x, h * 0.8, w * 0.06, h * 0.05, 0, 0, 7), g.fill(), g.fillRect(w * x - 1, h * 0.8, 2, h * 0.15);
  if (words) says(g, 'ariston hotel', w * 0.62, h * 0.42, w * 0.6, 'tight', h * 0.13, '#eceae4', 500), says(g, 'bar & café', w * 0.68, h * 0.56, w * 0.4, 'tight', h * 0.09, '#eceae4', 500);
  (g.fillStyle = '#6f6a62'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
const letters = (back, col) => (g, w, h) => { ground(g, w, h, back), says(g, 'ariston hotel', w / 2, h * 0.52, w * 0.94, 'tight', h * 0.86, col, 500); };
const tiers = [0, 1, 2, 3, 4].map((k) => 4.15 + 3.1 * k), bow = ['a', 'b', 'c', 'd'];
const ariston = {
  name: 'diligianni-metaxa ariston', at: AT, seed: 3903, levels: 6, gf: 4.15, fh: 3.1, back: 0, first: 9, paint: MILK, slab: [0.3, 0xefeae0],
  ring: [[2, 31.5, 1], [5.5, 20, 1], [5.96, 18.99, 1], [6.62, 18.33, 1], [7.5, 17.96, 1], [8.59, 17.9, 1], [17.9, 18.7, 0], [17.2, 33.9, 0]],
  frames: { W: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, c: { wall: 3 }, d: { wall: 4 }, N: { wall: 5 }, plate: { wall: 5, from: [1.5, 0.25], to: [2.2, 0.25] } },
  storeys: { 0: [[12.02, 'blind']], 1: [[1.11, 'blind']], 2: [[0.93, 'blind']], 3: [[0.95, 'blind']], 4: [[1.09, 'blind']], 5: [[9.34, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.15, 0, PLASTER], ['N', 0, null, -0.8, 4.15, 0, PLASTER], ...bow.map((f) => [f, 0, null, -0.8, 4.15, 0, 0xb7a898])],
  panes: [
    ...tiers.flatMap((y, k) => [...[...[3.4, 5.7, 8].map((u) => ['N', u]), ...[1.7, 4.6, 7.5, 10.4].map((u) => ['W', u])].filter((_, q) => !((q + k) % 3)).map(([f, u]) => [f, u - 1, u + 1, y, y + 3, 0.04, WINDOW, 0, 1, 1 + (k % 2)]), ['b', 0.02, 0.91, y + 0.1, y + 2.4, 0.04, SHOP, OFFICE, 1, k + 1], ['c', 0.02, 0.93, y + 0.1, y + 2.4, 0.04, SHOP, OFFICE, 1, k + 1]]),
    ['N', 4.7, 6.2, 0.35, 2.75, 0.05, DOOR], ['N', 6.9, 8.75, 0.3, 2.75, 0.05, SHOP, CAFE], ...bow.map((f) => [f, 0.03, 0.9, 0.45, 2.75, 0.05, SHOP, CAFE]), ['W', 4.3, 5.9, 0.35, 2.7, 0.05, SHOP, OFFICE], ['W', 7.15, 8.7, 0.6, 2.75, 0.05, SHOP, CAFE], ['W', 9.9, 11, 0, 2.7, 0.05, DOOR],
    ['W', 1.5, 11.5, 20.3, 22.2, -1.15, BIG, OFFICE, 4, 5],
  ],
  boxes: [
    ['N', 4, 4.65, -0.6, 3.75, 0, 0.14, 0xeee7de], ['N', 6.25, 6.85, -0.6, 3.75, 0, 0.14, 0xeee7de], ['N', 8.8, 9.34, -0.6, 3.75, 0, 0.14, 0xeee7de], ['N', 4.65, 6.25, 2.8, 3.75, 0, 0.12, 0xeee7de], ['N', 4.5, 6.4, -0.6, 0.18, 0, 0.7, 0x8b6f62], ['N', 4.6, 6.3, 0.18, 0.34, 0, 0.35, 0x8b6f62],
    ['W', 3, 4.25, -0.6, 3.75, 0, 0.12, 0xf0ebe2], ['W', 5.95, 7.1, -0.6, 3.75, 0, 0.12, 0xf0ebe2], ['W', 4.25, 5.95, 2.75, 3.75, 0, 0.1, 0xf0ebe2], ['W', 4.1, 6.1, -0.6, 0.18, 0, 0.7, 0x9b8a7c], ['W', 8.8, 9.85, -0.6, 3.75, 0, 0.12, 0xf0ebe2], ['W', 11.05, 12, -0.6, 3.75, 0, 0.12, 0xf0ebe2],
    ['W', 4.35, 5.1, 0.35, 2.05, 0.06, 0.2, 0xc7cbd0], ['W', 4.35, 5.1, 0.35, 0.85, 0.2, 0.23, 0x22407e], ['W', 3.95, 4.05, 2.35, 2.9, 0.12, 0.9, 0x23365f],
    // walls between one balcony and the next
    ...tiers.flatMap((y) => [...[4.55, 6.85].map((u) => ['N', u - 0.05, u + 0.05, y, y + 1.9, 0, 1, 0xf3eee3]), ...[3.15, 6.05, 8.95].map((u) => ['W', u - 0.05, u + 0.05, y, y + 1.9, 0, 1, 0xf3eee3])]),
    ['W', 1, 12, 19.8, 22.4, -6, -1.2, 0xe1e2de], ['W', 0.8, 12, 22.4, 22.65, -6.2, -0.9, 0xf0eee8],
  ],
  sweeps: [
    { path: [['N', 0.05], ['N'], ['d'], ['c'], ['b'], ['a'], ['W', 12.02]], col: METAL, profile: [[0, 3.72], [1.55, 3.78], [1.55, 4.17], [0, 4.2]] },
    ...tiers.slice(1).map((y) => ({ path: [['N', 2.3], ['N'], ['d'], ['c'], ['b'], ['a'], ['W', 11.8]], col: 0xfffaf0, profile: [[0, y - 0.3], [1, y - 0.22], [1.15, y - 0.05], [1.15, y + 0.42], [1.05, y + 0.42], [1.05, y + 0.02], [0, y + 0.02]] })),
    { path: [['N', 0], ['N'], ['d'], ['c'], ['b'], ['a'], ['W', 12.02]], col: 0xfffaf0, profile: [[0, 19.2], [0.9, 19.35], [0.95, 20.1], [0.8, 20.1], [0.8, 19.7], [0, 19.68]] },
  ],
  rails: [...tiers.flatMap((y, k) => { const [o, h] = k ? [1.1, 0.42] : [1.35, 0.05]; return [['N', 2.4, 9.34 + o * 0.03, y + h, k ? 0.5 : 0.9, o, 'ornate', 0x66605a], ...bow.map((f) => [f, -o * 0.2, { a: 1.11, b: 0.93, c: 0.95, d: 1.09 }[f] + o * 0.2, y + h, k ? 0.5 : 0.9, o, 'ornate', 0x66605a]), ['W', 0, 11.8, y + h, k ? 0.5 : 0.9, o, 'ornate', 0x66605a]]; }), ['W', 0, 12, 20.1, 0.7, 0.85, 'bars', 0x5a5c60], ['N', 0, 9.3, 20.1, 0.7, 0.85, 'bars', 0x5a5c60], ['W', 3, 12, -0.1, 0.95, 3.3, 'bars', 0x5c3a34]],
  boards: [...tiers.flatMap((y, k) => [...[3.4, 5.7, 8].map((u) => ['N', u]), ...[1.7, 4.6, 7.5, 10.4].map((u) => ['W', u])].filter((_, q) => (q + k) % 3).map(([f, u]) => [f, u - 0.65, u + 0.65, y + 0.02, y + 2.35, 0.05, 'door'])), ['N', 0.05, 3.98, 2.65, 3.72, 0.05, 'stone'], ['N', 0.05, 1, 0, 2.65, 0.05, 'narrow'], ['N', 1, 3.98, 0, 0.85, 0.05, 'stone'], ['N', 1, 3.98, 0.85, 2.65, 0.06, 'lobby', 0.2], ['N', 6.87, 8.78, 2.76, 3.72, 0.06, 'stone'],
    ...bow.flatMap((f) => { const e = { a: 1.11, b: 0.93, c: 0.95, d: 1.09 }[f]; return [[f, 0, e, 2.76, 3.72, 0.03, 'bit'], [f, 0, e, 0, 0.44, 0.03, 'bit']]; }),
    ['W', 0.02, 2.98, 2.65, 3.72, 0.05, 'stone'], ['W', 0.02, 2.98, 0, 0.6, 0.05, 'stone'], ['W', 0.02, 0.8, 0.6, 2.65, 0.05, 'narrow'], ['W', 0.8, 2.98, 0.6, 2.65, 0.06, 'cafe', 0.25], ['W', 7.12, 8.78, 2.78, 3.72, 0.05, 'stone'], ['W', 7.12, 8.78, 0, 0.58, 0.05, 'stone'],
    ['N', 4.68, 6.22, 2.95, 3.35, 0.14, 'name', 0.15], ['W', 4.2, 6, 2.95, 3.4, 0.14, 'name', 0.15], ['W', 4.32, 5.12, 2.35, 2.68, 0.14, 'atm', 0.6], ['plate', 0, 0.7, 5.6, 12, 0.03, 'down', 0.25], ['N', 3.4, 7.8, 19.45, 20, 1.02, 'top', 0.3]],
  pictures: { door: [84, 150, (g, w, h) => { ground(g, w, h, '#8b7f88'), fade(g, 9, 9, w - 18, h - 9, '#6f7a88', '#2b2f38'), (g.fillStyle = 'rgba(225,220,212,.5)'), g.fillRect(10, 10, w * 0.3, h), (g.fillStyle = '#7d727b'), g.fillRect(w / 2 - 2, 9, 4, h); }], stone: [330, 90, stones(5)], narrow: [90, 230, stones(8)], bit: [90, 84, stones(12)], lobby: [290, 175, lobby(false)], cafe: [220, 205, lobby(true)], name: [220, 58, letters('#eee7de', '#77706c')], top: [380, 48, letters('#efeae0', '#6d6a6c')],
    atm: plate(96, 40, '#24457f', [['ATM', 0.54, 'plain', 26, '#f2a531']]), down: [54, 500, (g, w, h) => { ground(g, w, h, '#d9d5da'), g.save(), g.translate(w / 2, h / 2), g.beginPath(); [...'ariston hotel'].forEach((c, k) => says(g, c, 0, -h * 0.455 + k * h * 0.076, w, 'tight', 42, '#77727f', 500)); g.restore(), (g.strokeStyle = '#a7a3aa'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4); }] },
  street: [['clear', 'N', 5, 3, 7, 'tree'], ['clear', 'W', 4, 10, 11, 'tree'], ['clear', 'W', 20, 10, 11, 'tree'], ['clear', 'W', -14, 12, 9, 'tree'], ['clear', 'W', -28, 12, 9, 'tree'], ['clear', 'W', 36, 11, 10, 'tree'],
    ['planter', 'N', 4.1, 1.1], ['planter', 'N', 6.75, 1.1], ...[1.2, 3, 7, 8.6].map((u) => ['bollard', 'N', u, 3.1]), ['bollard', 'W', 0.6, 3.3], ['bollard', 'W', 1.8, 3.3],
    ...[-36, -25, -14, -3, 8, 19, 30].map((u) => ['clear', 'W', u, 25, 8, 'tree']),
    // the dark conifers behind the wall of the railway: dense and pointed, which the pine of the game is not, so cypresses stand close together
    ...[[-38, 28.5, 1.2], [-36, 28, 1.6], [-34, 28.6, 1.3], [-15, 28.4, 1.2], [-13, 28, 1.4], [-11, 28.7, 1.3], [-8.5, 28.2, 1.2], [-3, 28.4, 1.3], [1, 28, 1.2], [5, 28.5, 1.3], [17.5, 28.3, 0.9]].map(([u, o, size]) => ['cypress', 'W', u, o, size]),
    ...[-39, -37, -35, -33, -16, -14, -12, -10, -7].map((u) => ['bush', 'W', u, 27, 1.5])],
  glows: [['N', 5.5, 1.2, 3, 2.4, 1.9, 1.2], ['c', 0.5, 1.2, 3, 2.4, 1.9, 1.2], ['W', 5, 1.2, 3, 2, 1.8, 1.4]],
};

const FAWN = 0xc9c0a6;
function slants(g, w, h) { // brands of tyres and oils, each on a slanting strip: here only their colours
  fade(g, 0, 0, w, h, '#41535c', '#1b2226'); const m = h * 0.26, r = dice(3);
  for (let k = 0; k < 9; k++) { const x = (k * w) / 8.2 - 10; (g.fillStyle = ['#a63232', '#c9cdd0', '#2e57a0', '#9c3a3a', '#d5d6d4', '#3b6d9c'][k % 6]), g.beginPath(), g.moveTo(x + m, 0), g.lineTo(x + m + w * 0.09, 0), g.lineTo(x + w * 0.09, m), g.lineTo(x, m), g.fill(), (g.strokeStyle = 'rgba(255,255,255,.7)'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x + 14 + 4 * r(), m * 0.8), g.lineTo(x + m * 0.85 + 6, m * 0.2), g.stroke(); }
  says(g, 'KESISOGLOU', w * 0.5, h * 0.6, w * 0.7, 'tech', h * 0.11, 'rgba(190,205,210,.4)'), (g.fillStyle = '#8d9496'); for (const x of [0, 0.33, 0.66, 0.99]) g.fillRect(w * x, m, 3, h);
}
const kesis = {
  name: 'diligianni-metaxa moto', at: AT, seed: 3901, levels: 7, gf: 4.9, fh: 2.95, back: 0, first: 9, paint: FAWN, slab: [0.3, 0xd8d0ba], worn: 0.25,
  ring: [[17.9, 18.7, 1], [30.7, 19.1, 0], [27.5, 38.5, 2], [17.3, 37.3, 2], [17.2, 33.9, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[12.81, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, 0xb9bbc0]],
  panes: [...[0, 1, 2, 3, 4].flatMap((k) => [[0.45, 3.4, 2], [3.95, 8.8, 3], [9.35, 12.4, 2]].map(([a, z, n]) => ['N', a, z, 4.9 + 2.95 * k + 0.75, 4.9 + 2.95 * k + 2.45, 0.05, BIG, OFFICE, n, k + 1])), ['N', 0.5, 12.3, 19.8, 22, 0.05, BIG, OFFICE, 4, 6], ['N', 2.25, 3.4, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...[1, 2, 3, 4].map((k) => ['N', 0, 12.8, 5.15 + 2.95 * k, 5.6 + 2.95 * k, 0, 0.12, 0xd8d0ba]), ...[0.05, 3.5, 8.95, 12.5].map((u) => ['N', u, u + 0.3, 4.95, 19.6, 0, 0.1, 0xcfc7b0]),
    // the last storey: a balcony that hangs far out over the street
    ['N', 0, 12.8, 19.35, 19.6, 0, 0.9, 0xddd5c0], ['N', -0.1, 12.8, 21.9, 23.2, 0, 1.7, 0xe2dbc8],
    ['N', 3.45, 4.05, -0.6, 3.8, 0, 0.14, 0xc3c6cc], ['N', 9.05, 9.45, -0.6, 3.8, 0, 0.14, 0xc3c6cc], ['N', 12.6, 12.8, -0.6, 3.8, 0, 0.1, 0xc3c6cc], ['N', 4.05, 9.05, -0.6, 0.55, 0, 0.12, 0xc7c5c6], ['N', 9.45, 12.6, 2.35, 2.55, 0, 0.12, 0xc3c6cc], ['N', 0, 12.7, 3.72, 3.84, 0.02, 0.24, 0xa32028],
    ['N', 11.95, 12.75, 2.7, 3.3, 0.1, 0.5, 0xd2d2cc],
  ],
  boards: [['N', 0.02, 12.7, 3.84, 5.15, 0.2, 'sign', 0.35], ['N', 4.07, 9.03, 0.56, 3.7, 0.06, 'slants', 0.15], ['N', 9.47, 12.58, 2.56, 3.7, 0.08, 'brake', 0.1], ['N', 9.47, 12.58, 0, 2.34, 0.05, 'garage'], ...[[0.45, 3.4], [3.95, 8.8], [9.35, 12.4]].map(([a, z]) => ['N', a, z, 5.6, 7.35, 0.07, 'blue', 0])],
  pictures: { slants: [400, 253, slants], blue: [200, 72, (g, w, h) => { fade(g, 0, 0, w, h, '#6d9fd0', '#34587f'), (g.strokeStyle = '#17181f'), (g.lineWidth = 6), g.strokeRect(2, 2, w - 4, h - 4), (g.fillStyle = '#17181f'); for (const x of [0.33, 0.66]) g.fillRect(w * x - 2, 0, 5, h); }],
    sign: [700, 72, (g, w, h) => { ground(g, w, h, '#1d1c26'), says(g, 'KESISOGLOU', w * 0.5, h * 0.62, w * 0.34, 'tech', h * 0.52, '#dcdce0'), says(g, 'MOTO Parts', w * 0.4, h * 0.2, w * 0.16, 'plain', h * 0.24, '#dcdce0', 500); (g.strokeStyle = '#d23236'), (g.lineWidth = 5), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.5, h * 0.27), g.quadraticCurveTo(w * 0.54, h * 0.3, w * 0.555, h * 0.12), g.quadraticCurveTo(w * 0.6, h * 0.04, w * 0.63, h * 0.28), g.stroke(); }],
    brake: [300, 110, (g, w, h) => { ground(g, w, h, '#a5434a'), (g.fillStyle = '#8c98a0'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.67, 0), g.lineTo(w * 0.36, h), g.fill(), g.save(), g.translate(w * 0.25, h * 0.4), g.rotate(-0.3), says(g, 'X-Brake', 0, 0, w * 0.42, 'tech', 30, '#c9ced2'), says(g, 'Formula', 8, 26, w * 0.4, 'tech', 20, '#c9ced2'), g.restore(), g.save(), g.translate(w * 0.75, h * 0.55), g.rotate(-0.3), says(g, 'XVX', 0, 0, w * 0.4, 'fat', 50, '#e2e4e6'), g.restore(); }],
    garage: [300, 225, (g, w, h) => { fade(g, 0, 0, w, h, '#2a4b96', '#1b3270'), (g.fillStyle = 'rgba(10,18,50,.6)'); for (const x of [0.33, 0.66]) g.fillRect(w * x, 0, 3, h); (g.fillStyle = '#d9dad8'), g.fillRect(w * 0.38, h * 0.08, w * 0.24, h * 0.36), says(g, 'ΓΚΑΡΑΖ', w * 0.5, h * 0.13, w * 0.22, 'plain', 15, '#23252a'), (g.strokeStyle = '#23252a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.5, h * 0.29, h * 0.1, 0, 7), g.moveTo(w * 0.45, h * 0.37), g.lineTo(w * 0.55, h * 0.21), g.stroke(), says(g, 'P', w * 0.5, h * 0.295, 40, 'plain', 26, '#23252a'); }] },
  street: [['clear', 'N', 6, 3, 6, 'tree']],
  glows: [['N', 6.5, 1.2, 2.8, 1.2, 1.4, 1.6]],
};

const CHALK = 0xb3b1a8;
const french = (g, w, h) => { ground(g, w, h, '#8f8d86'), (g.fillStyle = '#202124'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.95), (g.fillStyle = '#6c7a82'), g.fillRect(w * 0.12, h * 0.05, w * 0.27, h * 0.95), g.fillRect(w * 0.7, h * 0.05, w * 0.18, h * 0.95), (g.fillStyle = 'rgba(20,24,28,.45)'); for (let y = h * 0.09; y < h; y += 6) g.fillRect(w * 0.15, y, w * 0.21, 2), g.fillRect(w * 0.72, y, w * 0.14, 2); };
const oldhotel = {
  name: 'diligianni-metaxa old hotel', at: AT, seed: 3899, levels: 3, gf: 6.6, fh: 4.6, back: 0, first: 9, paint: CHALK, slab: [0.25, 0xa9a69c], worn: 0.9,
  ring: [[30.7, 19.1, 1], [41.1, 20.1, 0], [39.4, 41.5, 2], [29.9, 41, 2], [30.5, 35.2, 2], [28.3, 34.2, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[10.45, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.6, 0, 0xa7aab0]],
  panes: [['N', 8.2, 9.3, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['N', 0.3, 7.1, 3.55, 4.75, 0, 0.16, 0x5d4c55], ...[0.3, 2.4, 4.5, 6.6].map((u) => ['N', u, u + 0.5, -0.8, 3.55, 0, 0.12, 0xaeb3bc]), ['N', 0, 10.45, 5.75, 6, 0, 0.22, 0xb9b7ad], ['N', 7.8, 9.7, 2.9, 3.1, 0, 0.2, 0xb9bcc2],
    ...[6.6, 11.2].flatMap((y) => [['N', 0.5, 2.1, y - 0.2, y, 0, 0.8, 0x9b988f], ['N', 2.5, 6.3, y - 0.2, y, 0, 0.9, 0x9b988f], ['N', 7, 9.6, y - 0.2, y, 0, 0.8, 0x9b988f], ...[0.9, 3, 5, 8].map((u) => ['N', u - 0.3, u + 1.2, y + 3, y + 3.18, 0, 0.18, 0xb9b7ad])]),
    ['N', 0, 10.45, 15.2, 15.5, 0, 0.35, 0xb9b7ad], ['N', 0, 10.45, 15.5, 15.75, 0, 0.6, 0xaeaca2], ...[0, 10.1].map((u) => ['N', u, u + 0.35, 6.6, 15.2, 0, 0.1, 0xbfbdb4]),
  ],
  rails: [6.6, 11.2].flatMap((y) => [['N', 0.5, 2.1, y, 0.95, 0.76, 'ornate', 0x55534f], ['N', 2.5, 6.3, y, 0.95, 0.86, 'ornate', 0x55534f], ['N', 7, 9.6, y, 0.95, 0.76, 'ornate', 0x55534f]]),
  boards: [...[6.6, 11.2].flatMap((y) => [0.7, 2.9, 4.8, 7.8].map((u) => ['N', u, u + 1.2, y + 0.02, y + 2.95, 0.05, 'french'])), ...[0.82, 2.92, 5.02].map((u) => ['N', u, u + 1.56, 0, 3.5, 0.05, 'shed']), ['N', 8.1, 9.3, 4, 5.4, 0.05, 'cage'], ['N', 2.6, 7, 15.8, 16.75, 0.3, 'hotel']],
  pictures: { french: [84, 206, french], shed: [120, 270, (g, w, h) => { ground(g, w, h, '#59616f'), (g.fillStyle = '#23262b'), g.fillRect(6, 6, w - 12, h * 0.34), (g.fillStyle = '#7b8492'), g.fillRect(w * 0.48, 0, 5, h), g.fillRect(0, h * 0.38, w, 6), (g.fillStyle = 'rgba(25,28,34,.4)'); for (let y = h * 0.45; y < h; y += 16) g.fillRect(4, y, w - 8, 3); }],
    cage: [100, 116, (g, w, h) => { ground(g, w, h, '#8f8f8d'), (g.fillStyle = '#17181a'), g.beginPath(), g.moveTo(8, h), g.lineTo(8, h * 0.3), g.quadraticCurveTo(w / 2, 0, w - 8, h * 0.3), g.lineTo(w - 8, h), g.fill(), (g.fillStyle = '#77756f'); for (let x = 16; x < w - 8; x += 12) g.fillRect(x, h * 0.15, 3, h); }],
    hotel: [330, 72, (g, w, h) => { ground(g, w, h, '#8a8780'); [...'HOTEL'].forEach((c, k) => says(g, c, w * (0.12 + 0.19 * k), h * 0.54, 60, 'plain', 56, '#d5d3cc')); }] },
};

const SNOW = 0xf7f3e8;
const roundel = (g, x, y, r) => { (g.fillStyle = '#e7e9ea'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#7f8f9c'), (g.lineWidth = r * 0.1), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(), says(g, 'LINES', x, y - r * 0.2, r * 1.6, 'tech', r * 0.5, '#8d9ba6'), (g.fillStyle = '#e7e9ea'), g.fillRect(x - r * 2.2, y - r * 0.35, r * 1.35, r * 0.62), says(g, 'NEW', x - r * 1.5, y - r * 0.02, r * 1.5, 'plain', r * 0.6, '#c5302f', 800), says(g, 'TRAVEL', x + r * 0.45, y + r * 0.36, r * 2.2, 'plain', r * 0.6, '#c5302f', 800); };
const strokes = (g, x, y, w, col) => { (g.fillStyle = col), g.fillRect(x, y, w, 9), (g.fillStyle = 'rgba(255,255,255,.75)'), g.fillRect(x + 6, y + 3, w - 12, 2); };
const travel = {
  name: 'diligianni-metaxa travel', at: AT, seed: 3905, levels: 7, gf: 4, fh: 2.9, back: 0, first: 1, paint: SNOW, slab: [0.3, 0xe6e1d4], flats: { rail: 'wall', iron: 0xf0ece2, cloth: false },
  ring: [[13.4, 33.4, 2], [12.6, 38.2, 2], [17.5, 39, 2], [15.7, 50.1, 1], [0.7, 47.6, 1], [1.3, 44, 2], [0, 43.8, 1], [2, 31.5, 0]],
  frames: { W: { wall: 6 }, S: { wall: 3 }, e: { wall: 4 } },
  storeys: { 3: [[0.6, 'blind'], [14.6, 'flats'], [15.21, 'blind']], 4: [[3.65, 'blind']], 6: [[0.9, 'blind'], [12.1, 'flats', { deep: 1.7 }], [12.46, 'blind']] },
  plain: [['W', 0, null, -0.8, 4, 0, 0xc9bfb2], ['S', 0, null, -0.8, 4, 0, 0xc9bfb2], ['e', 0, null, -0.8, 4, 0, 0xc9bfb2]],
  panes: [['W', 6.2, 7.8, 0.1, 3, 0.05, SHOP, OFFICE], ['S', 2, 6, 0.3, 3, 0.05, BIG, SMALL], ['S', 9, 12.6, 0.3, 3, 0.05, BIG, OFFICE]],
  boxes: [['W', 1.55, 1.7, -0.6, 3.1, 0, 0.1, 0xb4a99c], ['W', 1.7, 5, -0.6, 0.18, 0, 0.12, 0xd6d0c4], ['W', 8, 12.2, -0.6, 0.18, 0, 0.12, 0xd6d0c4], ['W', 5.2, 6, 2.5, 3.1, 0.05, 0.42, 0xe2e1da], ...[1, 3, 5].flatMap((k) => [['W', 1.1, 3.6, 4.55 + 2.9 * k, 4.98 + 2.9 * k, 1.715, 1.745, 0x4d4743], ['W', 9.2, 11.8, 4.55 + 2.9 * k, 4.98 + 2.9 * k, 1.715, 1.745, 0x4d4743]]), ...[2, 4].map((k) => ['W', 4, 8.6, 4.55 + 2.9 * k, 4.98 + 2.9 * k, 1.715, 1.745, 0x4d4743])],
  cloths: [['W', 1.2, 6.4, 3.85, 1.9, 0.5, 0xe3cdb8], ['W', 6.5, 12.2, 3.85, 1.9, 0.5, 0xe3cdb8], ['W', 1.2, 12, 6.75, 1.9, 0.35, 0xe8dfca], ['W', 1.2, 12, 9.65, 1.8, 0.35, 0x8e2f2c], ['W', 1.5, 6, 12.55, 1.9, 0.6, 0xe6dcc0]],
  boards: [['W', 1.72, 4.98, 0.2, 3.1, 0.05, 'first', 0.2], ['W', 8.02, 12.18, 0.2, 3.1, 0.05, 'second', 0.2], ['W', 0.35, 1.5, 0, 2.8, 0.05, 'roller']],
  pictures: { first: [330, 293, (g, w, h) => { fade(g, 0, 0, w, h, '#93a3af', '#6f8291'), roundel(g, w * 0.6, h * 0.34, h * 0.13), strokes(g, w * 0.18, h * 0.58, w * 0.66, '#5a6a76'), strokes(g, w * 0.4, h * 0.66, w * 0.24, '#c5302f'), strokes(g, w * 0.18, h * 0.74, w * 0.3, '#c5302f'), strokes(g, w * 0.54, h * 0.74, w * 0.3, '#c5302f'); }],
    second: [420, 293, (g, w, h) => { fade(g, 0, 0, w, h, '#90a1ae', '#6b7f8f'), roundel(g, w * 0.66, h * 0.3, h * 0.13), says(g, '50', w * 0.12, h * 0.2, 60, 'plain', 22, '#e7e9ea'), (g.fillStyle = 'rgba(235,238,240,.8)'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.15, h * (0.4 + 0.05 * k), w * 0.07, 3);
      (g.fillStyle = '#4c6a8c'), g.fillRect(w * 0.36, h * 0.54, w * 0.52, h * 0.2), (g.fillStyle = '#22303e'), g.fillRect(w * 0.38, h * 0.56, w * 0.48, h * 0.08), (g.fillStyle = '#b9643f'), g.fillRect(w * 0.36, h * 0.67, w * 0.2, h * 0.05), (g.fillStyle = '#1b1f24'); for (const x of [0.46, 0.76]) g.beginPath(), g.arc(w * x, h * 0.745, h * 0.032, 0, 7), g.fill(); strokes(g, w * 0.48, h * 0.86, w * 0.3, '#c5302f'); }],
    roller: [100, 220, (g, w, h) => { ground(g, w, h, '#b5aea2'); (g.fillStyle = '#918a7e'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); }] },
  street: [['clear', 'W', 6, 8, 8, 'tree'], ['mulberry', 'W', 0.6, 2.6, 0.5], ['mulberry', 'W', 7.5, 2.6, 0.5]],
  glows: [['W', 7, 1.4, 3, 1.6, 1.8, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
// 12_20 has no house of ours, but the middle of the avenue lies on it, and `street` is only heard on pieces that are named here.
export const PORTRAITS = { '12_20': {}, '13_20': { 3903: ariston, 3901: kesis, 3899: oldhotel, 3905: travel } };
