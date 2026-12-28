// Πλατεία Ομονοίας with 3ης Σεπτεμβρίου: the department store on one corner, and on the other the two old houses with the iron roof over the pavement. Measured on panoramas of 2023 and December 2025
// (Mapillary 1155485150133067, 751932277943262, 1025279906465671, 1626864791169449, 307761688240863, 3507385609516586).
import { ground, plate, says } from './draw.js';

const AT = [-578, -989];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shine = (g, w, h, a, z) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, a), f.addColorStop(1, z), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

const PANEL = 0xe6ecf6, DARK = 0x55565e, STONE = 0xd6c9ae;
/** One of the round windows in the towers. */
const porthole = (g, w, h) => { ground(g, w, h, '#8f8775'); for (const [r, col] of [[0.5, '#7b7e79'], [0.42, '#275562'], [0.16, '#8fb4ba']]) (g.fillStyle = col), g.beginPath(), g.arc(w * (r < 0.2 ? 0.38 : 0.5), h * (r < 0.2 ? 0.34 : 0.5), w * r, 0, 7), g.fill(); };
/** The great cloth on the square. The real one changes with the season: this has the colours of that of 2025, and no wishes. */
function cloth(g, w, h) {
  const f = g.createLinearGradient(w, 0, w * 0.2, h); f.addColorStop(0, '#d9cdf0'), f.addColorStop(0.35, '#b9bbea'), f.addColorStop(0.62, '#f0c4d2'), f.addColorStop(1, '#f7e0d0'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(8); (g.fillStyle = 'rgba(255,255,255,.75)'); for (let k = 0; k < 90; k++) g.beginPath(), g.arc(w * r(), h * r(), 0.6 + 1.6 * r(), 0, 7), g.fill();
  says(g, 'Hondos Center', w * 0.5, h * 0.42, w * 0.8, 'didot', w * 0.13, '#a3242f');
}
const hondos = (size) => (g, w, h) => { ground(g, w, h, '#e9ebeb'), (g.fillStyle = '#cfd2d5'); for (let k = 1; k < 7; k++) g.fillRect((w * k) / 7, 0, 1.5, h); for (const [d, col] of [[2.5, '#8d8f94'], [0, '#a3242f']]) says(g, 'Hondos Center', w / 2 + d, h * 0.5 + d, w * 0.8, 'didot', h * size, col); };
/** The pictures over the pavement: rays from the middle and something red to buy. */
const gift = (sort) => (g, w, h) => {
  ground(g, w, h, '#a99f8c'), g.save(), g.beginPath(), g.rect(8, 8, w - 16, h - 16), g.clip(), ground(g, w, h, '#eef1f2');
  for (let k = 0; k < 26; k++) { const a = (k / 26) * 6.283; (g.fillStyle = ['#c9d9e4', '#e3a5a8', '#f1e3bd', '#b7bfd8'][k % 4]), g.beginPath(), g.moveTo(w / 2, h * 0.55), g.lineTo(w / 2 + w * Math.cos(a), h * 0.55 + w * Math.sin(a)), g.lineTo(w / 2 + w * Math.cos(a + 0.12), h * 0.55 + w * Math.sin(a + 0.12)), g.fill(); }
  (g.fillStyle = '#9c2632');
  if (sort) g.save(), g.translate(w / 2, h * 0.52), g.rotate(-0.15), g.fillRect(-w * 0.17, -h * 0.26, w * 0.34, h * 0.52), (g.fillStyle = '#f0d7d2'), g.fillRect(-w * 0.12, -h * 0.13, w * 0.24, h * 0.26), g.restore();
  else g.fillRect(w * 0.45, h * 0.36, w * 0.1, h * 0.34), g.fillRect(w * 0.455, h * 0.7, w * 0.035, h * 0.22), g.fillRect(w * 0.51, h * 0.7, w * 0.035, h * 0.22), g.fillRect(w * 0.4, h * 0.38, w * 0.2, h * 0.06), g.fillRect(w * 0.47, h * 0.1, w * 0.06, h * 0.14), (g.fillStyle = '#e6c9ae'), g.fillRect(w * 0.475, h * 0.24, w * 0.05, h * 0.11), (g.fillStyle = '#c9ab5e'), g.fillRect(w * 0.45, h * 0.56, w * 0.1, h * 0.04);
  g.restore(), (g.strokeStyle = '#c9ab5e'), (g.lineWidth = 2), g.strokeRect(14, 14, w - 28, h - 28);
};
const counter = (names, back) => (g, w, h) => {
  shine(g, w, h, back, '#0f1012'); const r = dice(names[0].length * 7 + 3);
  for (let k = 0; k < 14; k++) (g.fillStyle = '#fff3d6'), g.fillRect(w * r(), h * (0.12 + 0.08 * r()), 5, 2);
  for (const y of [0.5, 0.64, 0.78]) { (g.fillStyle = 'rgba(230,230,230,.5)'), g.fillRect(w * 0.04, h * y, w * 0.92, 2); for (let x = 0.05; x < 0.94; x += 0.035) (g.fillStyle = ['#934650', '#bfb0a3', '#5b5d64', '#93794f', '#c9c9c6'][Math.floor(5 * r())]), g.fillRect(w * x, h * y - 9 * r() - 5, w * 0.02, 14); }
  names.forEach((t, k) => says(g, t, (w * (k + 0.5)) / names.length, h * 0.3, (w / names.length) * 0.7, 'thin', h * 0.15, '#f4f4f2', 700));
  (g.fillStyle = '#c9ccce'); for (let k = 0; k <= names.length * 2; k++) g.fillRect((w * k) / names.length / 2 - 2, 0, 4, h);
};
function jeans(g, w, h) {
  const r = dice(21); shine(g, w, h, '#6b5a41', '#1b1916');
  for (let k = 0; k < 9; k++) { const x = w * (0.05 + 0.105 * k); (g.fillStyle = ['#2b2e34', '#bdb7aa', '#54393a', '#46525f'][k % 4]), g.beginPath(), g.moveTo(x + 4, h * 0.34), g.lineTo(x + w * 0.065 - 4, h * 0.34), g.lineTo(x + w * 0.075, h * 0.52), g.lineTo(x + w * 0.055, h * 0.6), g.lineTo(x + w * 0.01, h * 0.6), g.lineTo(x - w * 0.01, h * 0.52), g.fill(), (g.fillStyle = ['#3a4759', '#262d39', '#5a6778'][k % 3]), g.fillRect(x + w * 0.012, h * 0.6, w * 0.018, h * 0.27), g.fillRect(x + w * 0.034, h * 0.6, w * 0.018, h * 0.27), (g.fillStyle = '#d9cbb8'), g.beginPath(), g.arc(x + w * 0.032, h * 0.29, w * 0.016, 0, 7), g.fill(); }
  for (let x = 4; x < w; x += 16) (g.fillStyle = ['#7a4a2c', '#2b2522', '#c9c3b6'][Math.floor(3 * r())]), g.fillRect(x, h * 0.9, 12, h * 0.05);
  (g.fillStyle = '#cdd0d0'); for (const x of [0, 0.33, 0.66]) g.fillRect(w * x, 0, 3, h);
}
const G = 4.1, F = 2.85, HIGH = G + 10 * F, slots = Array.from({ length: 8 }, (_, k) => 9.9 + k * F);
const towers = [['S', 3.7, 8.8], ['S', 19.5, 24.7], ['E', 5.1, 11.1], ['E', 28.4, 34.6]];
/** A band of panels as far as the eighth storey, with the dark gallery under it. */
const bands = (f, a, z) => slots.map((y) => [f, a, z, y + 1.25, y + F, 0, 0.9, PANEL]);
const store = {
  name: 'omonoia-store', at: AT, seed: 22129, levels: 11, gf: G, fh: F, back: 0, first: 99, paint: DARK,
  ring: [[-17.5, -24.1, 1], [-46.5, -29.3, 1], [-38.8, -69.5, 1], [-34.1, -68.6, 2], [-33.7, -70.6, 1], [-14, -66.8, 2], [-14.4, -64.4, 1], [-9.6, -63.6, 1]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, E: { wall: 7 }, inS: { wall: 0, from: [0, -2.4], to: [27, -2.4] }, inE: { wall: 7, from: [2.4, -2.4], to: [40.28, -2.4] }, endS: { wall: 0, from: [0.02, 0], to: [0.02, -2.4] }, endE: { wall: 7, from: [40.26, -2.4], to: [40.26, 0] } },
  storeys: { 0: [[29.46, 'blind']], 1: [[20.5, 'blind'], [40.93, 'blind']], 7: [[20.1, 'blind'], [40.28, 'blind']] },
  plain: [['inS', 0, null, -0.8, G, 0, 0xddd6c8], ['inE', 0, null, -0.8, G, 0, STONE], ['endS', 0, null, -0.8, G, 0, STONE], ['endE', 0, null, -0.8, G, 0, STONE], ['W', 0, null, -0.8, G, 0, 0xb9b2a4]], panes: [],
  boxes: [
    ...towers.map(([f, a, z]) => [f, a, z, 7, HIGH + 0.6, 0, 1.05, STONE]), ...bands('S', 0, 3.7), ...bands('S', 24.7, 30.3), ...bands('E', 0, 5.1), ...bands('E', 11.1, 28.4), ...bands('E', 34.6, 40.28),
    // the joints of the stone
    ...towers.flatMap(([f, a, z]) => Array.from({ length: 26 }, (_, k) => [f, a, z, 7.9 + k, 7.95 + k, 1, 1.065, 0x9c917c])),
    ...slots.slice(6).map((y) => ['S', 8.8, 19.5, y + 1.25, y + F, 0, 0.9, PANEL]), ...slots.map((y) => ['W', 0, 40.9, y + 1.25, y + F, 0, 0.9, PANEL]), ['W', 0, 40.9, 4.1, 9.9, 0, 0.9, PANEL],
    // the broad fascia that carries the name, over the band of pictures
    ['S', 0, 7.4, 7.3, 9.9, 0, 1.35, PANEL], ['S', 7.4, 21.2, 7.3, 10.3, 0, 1.6, 0xf0f2f4], ['S', 24.7, 30.75, 7.3, 9.9, 0, 1.35, PANEL], ['E', 0, 5.1, 7.3, 9.9, 0, 1.35, PANEL], ['E', 11.1, 28.4, 7.3, 9.9, 0, 1.35, PANEL], ['E', 34.6, 40.28, 7.3, 9.9, 0, 1.35, PANEL],
    ['S', 0, 30.2, G - 0.05, 7.3, 0, 0.8, 0xa9afb6], ['E', 0, 40.28, G - 0.05, 7.3, 0, 0.8, 0xa9afb6], ['S', 0, 30.35, G - 0.1, G + 0.18, 0, 0.95, 0x8f959c], ['E', 0, 40.28, G - 0.1, G + 0.18, 0, 0.95, 0x8f959c],
    ...[0.1, 8.6, 17.4, 26.4].map((u) => ['S', u, u + 0.7, -0.8, G, -0.75, -0.05, 0xe4e0d8]), ...[2, 11, 20, 29, 38].map((u) => ['E', u, u + 0.7, -0.8, G, -0.75, -0.05, STONE]), ['S', 8.75, 19.55, 26.5, 27.2, 0, 0.9, PANEL],
  ],
  cloths: [['S', 17.2, 29.6, 4, 2, 1, 0xb7ab96, 0.98], ['E', 6, 13, 3.95, 1.8, 0.9, 0xc2b08d, 0.98], ['E', 15, 22, 3.95, 1.8, 0.9, 0xc2b08d, 0.98], ['E', 27, 34, 3.95, 1.8, 0.9, 0xb7ab96, 0.98]],
  floors: [['S', [[0, 0.8], [30.2, 0.8], [30.2, -2.4], [0, -2.4]], G - 0.12, false, 0xb9b5ad], ['E', [[2.4, 0.8], [40.28, 0.8], [40.28, -2.4], [2.4, -2.4]], G - 0.14, false, 0xb9b5ad]],
  boards: [
    ...towers.flatMap(([f, a, z]) => [11, 17.3, 23.6, 29.9].map((y) => [f, (a + z) / 2 - 0.62, (a + z) / 2 + 0.62, y, y + 1.24, 1.08, 'porthole'])), ['S', 9.9, 18.9, 10.4, 26.4, 0.35, 'cloth', 0.04], ['S', 7.42, 21.18, 7.32, 10.28, 1.62, 'hondos', 0.2], ['E', 0.02, 5.08, 7.32, 9.88, 1.37, 'hondosSmall', 0.2], ['S', 13, 15.8, 6.68, 7.22, 1.2, 'tax', 1.2], ['E', 1.4, 3.6, 6.72, 7.22, 1.2, 'tax', 1.2],
    ...[0.4, 6.2, 12, 17.8, 23.9].map((u, k) => ['S', u, u + 5.2, 4.5, 6.6, 0.82, k % 2 ? 'gift1' : 'gift0', 0.12]), ...[0.4, 5.4, 10.4, 15.4, 20.4, 25.4, 30.4, 35.3].map((u, k) => ['E', u, u + 4.4, 4.5, 6.6, 0.82, k % 2 ? 'gift1' : 'gift0', 0.12]),
    ['inS', 1, 5, 0.1, 3.3, 0.05, 'mac', 0.45], ['inS', 5.6, 10.2, 0, 3.3, 0.05, 'nyx', 0.45], ['inS', 10.6, 12, 0.3, 3.4, 0.05, 'floors', 0.2], ['inS', 12.4, 17, 0, 3.4, 0.05, 'mac', 0.45], ['inS', 17.8, 22, 0.1, 3.2, 0.05, 'jeans', 0.35], ['inS', 22.4, 26.6, 0.1, 3.2, 0.05, 'jeans', 0.35],
    ['inE', 1.3, 3.2, 0.3, 1.7, 0.05, 'papageorgiou', 0.2], ['inE', 0.1, 1, 2.3, 2.9, 0.05, 'street'], ...[3.4, 8, 13.4, 18, 24, 29].map((u) => ['inE', u, u + 4.1, 0.25, 3, 0.05, 'jeans', 0.35]), ['S', 19.6, 27.2, 2.79, 2.99, 3.01, 'valance'],
  ],
  pictures: {
    porthole: [70, 70, porthole], cloth: [270, 480, cloth], hondos: [640, 138, hondos(0.42)], hondosSmall: [270, 136, hondos(0.28)], tax: plate(200, 40, '#c3246a', [['TAX FREE', 0.54, 'plain', 31, '#fff']]), gift0: [260, 124, gift(0)], gift1: [260, 124, gift(1)],
    mac: [260, 208, counter(['MAC'], '#2a2b2e')], nyx: [300, 215, counter(['NYX', 'MAC'], '#33302f')], jeans: [300, 200, jeans], valance: plate(560, 15, '#a89c87', [['PAPAGEORGIOU', 0.55, 'plain', 14, '#4a3f35']]),
    floors: [90, 200, (g, w, h) => { ground(g, w, h, '#e9dcdc'); for (let k = 0; k < 11; k++) says(g, String(10 - k), w * 0.16, h * (0.08 + k * 0.08), 16, 'plain', 12, '#7a3b48'), (g.fillStyle = '#a99398'), g.fillRect(w * 0.32, h * (0.07 + k * 0.08), w * 0.55, 3); }],
    papageorgiou: plate(200, 147, '#2a2a2b', [['PAPAGEORGIOU', 0.34, 'plain', 23, '#fff'], ['J E A N S', 0.52, 'plain', 15, '#fff'], ['ONLINE SHOP', 0.78, 'plain', 18, '#fff']]), street: plate(100, 66, '#cdbb98', [['ΟΔΟΣ', 0.18, 'plain', 11, '#4a3a28'], ['3ης ΣΕΠΤΕΜΒΡΙΟΥ', 0.45, 'plain', 12, '#4a3a28'], ['ΑΠΟ 1 - 3', 0.8, 'plain', 12, '#1f4a92']]),
  },
  glows: [['inS', 3, 1.5, 3.4, 2.6, 2.4, 2.1], ['inS', 8, 1.5, 3.4, 2.6, 2.4, 2.1], ['inS', 14.5, 1.5, 3.4, 2.6, 2.4, 2.1], ['inS', 22, 1.5, 3.8, 2.8, 2.2, 1.5], ['inE', 6, 1.5, 3.4, 2.8, 2.2, 1.5], ['inE', 16, 1.5, 3.8, 2.8, 2.2, 1.5], ['inE', 28, 1.5, 3.8, 2.8, 2.2, 1.5]],
};

// The two old houses: arches below, an iron roof over the whole pavement, and rows of windows with small gables
const IRON = 0x232527, OLD = 5.9, UP = 5, EAVE = OLD + 2 * UP;
/** A window with its shutters, without the stone round it: that is made of boxes, since pictures shine a little at night. */
const opening = (leaf) => (g, w, h) => {
  shine(g, w, h, '#5f707f', '#23282c');
  (g.fillStyle = leaf), g.fillRect(0, 0, w * 0.26, h), g.fillRect(w * 0.74, 0, w * 0.26, h), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.2, w, 3); (g.fillStyle = 'rgba(0,0,0,.25)'); for (let q = 2; q < h; q += 5) g.fillRect(0, q, w * 0.26, 1.5), g.fillRect(w * 0.74, q, w * 0.26, 1.5);
};
const gable = (wall, trim) => (g, w, h) => { ground(g, w, h, wall), (g.fillStyle = trim), g.beginPath(), g.moveTo(0, h), g.lineTo(w / 2, 0), g.lineTo(w, h), g.fill(), (g.fillStyle = 'rgba(60,60,65,.4)'), g.beginPath(), g.moveTo(w * 0.17, h * 0.86), g.lineTo(w / 2, h * 0.22), g.lineTo(w * 0.83, h * 0.86), g.fill(); };
/** An arch of the ground floor and what the shop in it has made of it. */
const arch = (inside) => (g, w, h) => {
  ground(g, w, h, '#93a39e'); (g.fillStyle = '#6f7f7b'); for (let y = h * 0.1; y < h; y += h * 0.085) g.fillRect(0, y, w * 0.1, 3), g.fillRect(w * 0.9, y, w * 0.1, 3);
  const r = w * 0.36, y = h * 0.09 + r, shape = (e) => { g.beginPath(), g.arc(w / 2, y, r + e, Math.PI, 0), g.lineTo(w / 2 + r + e, h), g.lineTo(w / 2 - r - e, h), g.closePath(); };
  (g.fillStyle = '#bccac5'), shape(w * 0.055), g.fill(), g.save(), shape(0), g.clip(), inside(g, w, h, y), g.restore();
};
const goods = (back, sign, seed) => (g, w, h, y) => {
  const r = dice(seed); shine(g, w, h, back, '#131416'), (g.fillStyle = sign), g.fillRect(0, y, w, h * 0.09), (g.fillStyle = 'rgba(255,255,255,.75)'), g.fillRect(w * 0.3, y + h * 0.035, w * 0.4, h * 0.02);
  for (const q of [0.56, 0.68, 0.8, 0.92]) { (g.fillStyle = 'rgba(200,195,180,.45)'), g.fillRect(0, h * q, w, 2); for (let x = w * 0.14; x < w * 0.86; ) { const b = 5 + 9 * r(), t = 9 + 15 * r(); (g.fillStyle = ['#7d3f3a', '#b9b09c', '#4c6276', '#9a8050', '#4e6353', '#6d6e72', '#3a3532'][Math.floor(7 * r())]), g.fillRect(x, h * q - t, b, t), (x += b + 1 + 4 * r()); } }
  (g.fillStyle = '#26272a'), g.fillRect(w / 2 - 2, y, 4, h);
};
const pane = (g, w, h, y) => { shine(g, w, h, '#4c706b', '#1c2322'), (g.fillStyle = '#2c3231'), g.fillRect(0, y, w, 5), g.fillRect(w / 2 - 2, 0, 4, h); };
const dress = (g, w, h, y) => { goods('#3b3a3a', '#33353a', 12)(g, w, h, y), (g.fillStyle = '#e9ddd6'), g.fillRect(0, 0, w, y), (g.fillStyle = '#c4404a'), g.beginPath(), g.moveTo(w / 2, h * 0.14), g.lineTo(w * 0.64, y - 4), g.lineTo(w * 0.36, y - 4), g.fill(); };
const roof = (spans) => spans.flatMap(([f, pts]) => [[f, pts, 5.62, false, 0x33363a], [f, pts, 5.8, true, 0x4a4c4e]]);
const oldWindows = (f, us, doors) => us.flatMap((u) => [[f, u - 0.48, u + 0.48, OLD + 0.1, OLD + 2.75, 0.1, 'window'], [f, u - 0.92, u + 0.92, OLD + 3.16, OLD + 3.6, 0.05, 'gable'], [f, u - 0.45, u + 0.45, OLD + UP + (doors.includes(u) ? 0 : 0.35), OLD + UP + 2.55, 0.1, 'window']]);
const stone = (f, us, col) => us.flatMap((u) => [[f, u - 0.7, u + 0.7, OLD + 0.1, OLD + 2.95, 0, 0.07, col], [f, u - 0.92, u + 0.92, OLD + 2.98, OLD + 3.14, 0, 0.22, col], [f, u - 0.65, u + 0.65, OLD + UP, OLD + UP + 2.72, 0, 0.07, col], [f, u - 0.85, u + 0.85, OLD + UP + 2.76, OLD + UP + 2.92, 0, 0.22, col]]);
const balcony = (f, a, z, y, col) => [[f, a, z, y - 0.18, y, 0, 0.95, col], [f, a + 0.3, a + 0.6, y - 0.55, y - 0.18, 0, 0.7, col], [f, z - 0.6, z - 0.3, y - 0.55, y - 0.18, 0, 0.7, col]];
const teeth = (f, len, col) => Array.from({ length: Math.floor(len / 0.9) }, (_, k) => [f, 0.3 + k * 0.9, 0.5 + k * 0.9, EAVE - 0.75, EAVE - 0.3, 0.05, 0.55, col]);

const SNOW = 0xf6f6f4, sAxes = [3.4, 8.1, 11, 13.7, 16.5, 19.3, 23.9, 29.2], wAxes = [2.6, 8, 11.5, 14.9, 18.6], WHITE = roof([['S', [[0, 0], [31.54, 0], [31.54, 4.2], [0, 4.2]]], ['W', [[0, 0], [21.92, 0], [21.92, 3.6], [0, 3.6]]], ['S', [[-3.6, 0], [0, 0], [0, 4.2], [-1.6, 4.2]]]]);
const white = {
  name: 'omonoia-white', at: AT, seed: 8464, levels: 3, gf: OLD, fh: UP, back: 0, first: 9, paint: SNOW,
  ring: [[5.5, -43.2, 0], [11.1, -42.1, 2], [10.5, -38.8, 2], [35.9, -34, 2], [34.4, -26.7, 2], [30.4, -27.4, 2], [29.5, -22.9, 2], [33.6, -22.1, 0], [32.3, -15.7, 1], [1.3, -21.7, 1]],
  frames: { S: { wall: 8 }, W: { wall: 9 } }, storeys: { 8: [[31.58, 'blind']], 9: [[21.91, 'blind']] },
  plain: [['S', 0, null, -0.8, OLD, 0, 0xc3cfc6], ['W', 0, null, -0.8, OLD, 0, 0xc3cfc6]], panes: [],
  boxes: [
    ...[['S', 0, 0.9], ['S', 5.6, 6.3], ['S', 21.2, 21.9], ['S', 26.2, 26.9], ['S', 30.7, 31.54], ['W', 0, 0.8], ['W', 5, 5.7], ['W', 21, 21.92]].map(([f, a, z]) => [f, a, z, OLD, EAVE - 0.8, 0, 0.1, 0xe9e9e6]),
    ...teeth('S', 31.5, 0xe4e4e0), ...teeth('W', 21.9, 0xe4e4e0), ...balcony('S', 1.7, 5.1, OLD + UP, 0xd9d6ce), ...balcony('S', 22.3, 25.5, OLD + UP, 0xd9d6ce),
    ...stone('S', sAxes, 0xffffff), ...stone('W', wAxes, 0xffffff),
    // iron ribs under the roof, and the thin posts of the arches' piers
    ...Array.from({ length: 11 }, (_, k) => ['S', 0.2 + k * 3.1, 0.3 + k * 3.1, 5.42, 5.62, 0, 4.2, IRON]), ...Array.from({ length: 8 }, (_, k) => ['W', 0.2 + k * 3.05, 0.3 + k * 3.05, 5.42, 5.62, 0, 3.6, IRON]), ['S', -1.6, 31.54, 5.5, 5.95, 4.18, 4.28, IRON], ['W', 0, 24, 5.5, 5.95, 3.58, 3.68, IRON],
  ],
  floors: WHITE, cloths: [['S', 1.2, 5.6, 3.1, 1.8, 0.6, 0x9c4238], ['S', 9.6, 15, 3.1, 1.6, 0.5, 0x9c4238]],
  rails: [['S', -1.6, 31.54, 5.12, 0.42, 4.24, 'ornate', IRON], ['W', 0, 24, 5.12, 0.42, 3.64, 'ornate', IRON], ['S', 1.7, 5.1, OLD + UP, 0.95, 0.9, 'ornate', 0xb9b8b0], ['S', 22.3, 25.5, OLD + UP, 0.95, 0.9, 'ornate', 0xb9b8b0]],
  sweeps: [
    { path: [['W', 0], ['W'], ['S']], col: 0xeeeeea, profile: [[0, 10.45], [0.12, 10.5], [0.12, 10.68], [0, 10.72]] }, { path: [['W', 0], ['W'], ['S']], col: 0xeeeeea, profile: [[0, EAVE - 0.3], [0.8, EAVE - 0.22], [0.85, EAVE], [0, EAVE + 0.02]] },
    { path: [['W', 0], ['W'], ['S']], col: 0xb5623f, profile: [[0.92, EAVE + 0.02], [0.92, EAVE + 0.3], [0.7, EAVE + 0.32], [-1.5, EAVE + 0.75]] },
  ],
  boards: [
    ...oldWindows('S', sAxes, [3.4, 23.9]), ...oldWindows('W', wAxes, []),
    ...sAxes.map((u, k) => ['S', u - 1.35, u + 1.35, 0, 4.9, 0.05, ['shopA', 'glass', 'shopB', 'shopC', 'shopA', 'dress', 'dress', 'shopC'][k], 0.12]), ...[2.2, 6, 9.4, 12.8, 16.2, 19.7].map((u, k) => ['W', u - 1.35, u + 1.35, 0, 4.9, 0.05, ['shopC', 'glass', 'shopA', 'sprayed', 'shopB', 'glass'][k], 0.08]),
  ],
  pictures: {
    gable: [90, 22, gable('#dededb', '#f0f0ee')], window: [66, 170, opening('#7f8682')],
    shopA: [150, 272, arch(goods('#5a4a3a', '#a8332c', 5))], shopB: [150, 272, arch(goods('#35513d', '#3c9a4a', 9))], shopC: [150, 272, arch(goods('#3a3c44', '#1d1e22', 14))], dress: [150, 272, arch(dress)],
    glass: [150, 272, arch(pane)], sprayed: [150, 272, arch((g, w, h, y) => { pane(g, w, h, y); const r = dice(23); g.lineCap = g.lineJoin = 'round'; for (const [q, col] of [[0.72, '#54427a'], [0.82, '#3d8f85'], [0.9, '#26272a']]) { (g.strokeStyle = col), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.2, h * q); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.2 + 0.07 * k + 0.12 * (r() - 0.5)), h * (q + 0.16 * (r() - 0.5)), w * (0.2 + 0.07 * k), h * (q + 0.06 * (r() - 0.5))); g.stroke(); } })],
  },
  glows: [['S', 3.4, 1.4, 3, 2.8, 2.2, 1.4], ['S', 12, 1.4, 3.6, 2.4, 2.6, 1.8], ['S', 21, 1.4, 3.6, 2.8, 2.2, 1.6], ['W', 9.4, 1.4, 3, 2.6, 2.1, 1.4], ['W', 16.2, 1.4, 3, 2.2, 2.6, 1.6]],
};

const GOLD = 0xf6d48c, yAxes = [3, 6.2, 9.5, 12.7, 15.9], side = [4, 9, 14, 19, 24];
const yellow = {
  name: 'omonoia-yellow', at: AT, seed: 22125, levels: 3, gf: OLD, fh: UP, back: 0, first: 9, paint: GOLD,
  ring: [[32.3, -15.7, 0], [35.1, -30.1, 2], [40.8, -29, 2], [43.7, -44.2, 0], [56.5, -41.7, 2], [50.8, -12.2, 1]],
  frames: { S: { wall: 5 }, E: { wall: 4 } }, storeys: { 5: [[18.83, 'blind']], 4: [[30.05, 'blind']] },
  plain: [['S', 0, null, -0.8, OLD, 0, 0xcbb07a], ['E', 0, null, -0.8, OLD, 0, 0xcbb07a]], panes: [],
  boxes: [
    ...stone('S', yAxes, 0xf3ecda), ...stone('E', side, 0xf3ecda), ...teeth('S', 18.8, 0xe9e3d2), ...yAxes.flatMap((u) => balcony('S', u - 1.1, u + 1.1, OLD + UP, 0xe5dcc6)), ['S', 0, 18.86, EAVE, EAVE + 1.1, -0.3, -0.02, GOLD], ['E', 0, 30, EAVE, EAVE + 1.1, -0.3, -0.02, GOLD], ...[0, 3.5, 7, 10.8, 14.5, 18.2].map((u) => ['S', u, u + 0.6, EAVE, EAVE + 1.25, -0.32, 0.03, 0xeee6d4]),
    ...Array.from({ length: 7 }, (_, k) => ['S', 0.2 + k * 3.05, 0.3 + k * 3.05, 5.42, 5.62, 0, 4.2, IRON]), ['S', 0, 18.86, 5.5, 5.95, 4.18, 4.28, IRON],
  ],
  floors: roof([['S', [[0, 0], [18.86, 0], [18.86, 4.2], [0, 4.2]]]]), cloths: [['S', 4, 18.5, 3.6, 3.4, 0.9, 0xcfc2aa]],
  rails: [['S', 0, 18.86, 5.12, 0.42, 4.24, 'ornate', IRON], ...yAxes.map((u) => ['S', u - 1.1, u + 1.1, OLD + UP, 0.95, 0.9, 'ornate', 0x4a3a34])],
  sweeps: [{ path: [['S', 0], ['S'], ['E']], col: 0xe9e3d2, profile: [[0, EAVE - 0.3], [0.8, EAVE - 0.22], [0.85, EAVE], [0, EAVE + 0.02]] }],
  boards: [
    ...oldWindows('S', yAxes, yAxes), ...side.map((u) => ['E', u - 0.45, u + 0.45, OLD + UP + 0.35, OLD + UP + 2.55, 0.1, 'window']), ...side.map((u) => ['E', u - 0.48, u + 0.48, OLD + 0.35, OLD + 2.75, 0.1, 'window']),
    ['S', 1.9, 3.7, 0, 3.6, 0.05, 'door'], ['S', 4.6, 9, 0, 3.4, 0.05, 'cafe', 0.6], ['S', 9.4, 13.8, 0, 3.4, 0.05, 'cafe', 0.6], ['S', 14.2, 18.5, 0, 3.4, 0.05, 'cafe', 0.6], ['E', 3, 7.4, 0, 3.4, 0.05, 'cafe', 0.4], ['E', 12, 16.4, 0, 3.4, 0.05, 'cafe', 0.4],
  ],
  pictures: {
    gable: [90, 22, gable('#d9ba78', '#e6dfcd')], window: [66, 170, opening('#453c38')], door: [90, 170, (g, w, h) => { ground(g, w, h, '#d9c79c'), (g.fillStyle = '#5b4632'), g.fillRect(w * 0.18, h * 0.16, w * 0.64, h), (g.strokeStyle = '#3a2c1f'), (g.lineWidth = 2), g.strokeRect(w * 0.24, h * 0.3, w * 0.22, h * 0.6), g.strokeRect(w * 0.54, h * 0.3, w * 0.22, h * 0.6); }],
    cafe: [260, 200, (g, w, h) => { shine(g, w, h, '#6a5136', '#1d1712'); for (const x of [0.2, 0.5, 0.8]) (g.fillStyle = '#ffd99a'), g.beginPath(), g.arc(w * x, h * 0.25, 7, 0, 7), g.fill(); (g.fillStyle = '#c9bda6'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + k * 0.19), h * 0.72, w * 0.1, 4), g.fillRect(w * (0.125 + k * 0.19), h * 0.72, 3, h * 0.2); (g.fillStyle = '#2b2622'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); }],
  },
  glows: [['S', 7, 1.4, 3.4, 3, 2.2, 1.2], ['S', 14, 1.4, 3.6, 3, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 22129: store, 8464: white, 22125: yellow } };
