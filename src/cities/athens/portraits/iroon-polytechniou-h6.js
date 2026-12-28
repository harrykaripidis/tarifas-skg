// Ηρώων Πολυτεχνείου in Piraeus: the grey one-storey house beside the painted lion. Mapillary 1120147102031137, 514504453738029, 1557125221382341 and 1234378060479342 (October 2022).
// The map draws house and passage as one block; the passage with the café is cut out of the ring, or the lion on the gable beyond it could not be seen down to its feet.
import { ground, says } from './draw.js';

const AT = [-7546, 3392];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const DARK = 0x3d3f44, PLINTH = 0x5a5c60, TRIM = 0x8d8e8e, BACK = '#3d3f44';

const windowOf = (cols, rows) => (g, w, h) => {
  ground(g, w, h, '#1f1d1d'); const b = w / cols, r = h / rows;
  for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) { const f = g.createLinearGradient(0, k * r, 0, k * r + r); f.addColorStop(0, '#6d6a66'), f.addColorStop(1, '#3a3b3d'), (g.fillStyle = f), g.fillRect(i * b + 5, k * r + 4, b - 10, r - 8); }
  (g.fillStyle = '#191717'), g.fillRect(w / 2 - 4, 0, 8, h);
};
function sign(g, w, h) {
  ground(g, w, h, BACK);
  (g.fillStyle = '#ece9e6'), g.beginPath(), g.ellipse(w * 0.09, h * 0.42, w * 0.08, h * 0.36, 0.35, 0, 7), g.fill();
  (g.strokeStyle = '#c3262e'), (g.lineWidth = h * 0.17), g.beginPath(), g.moveTo(w * 0.055, h * 0.2), g.bezierCurveTo(w * 0.17, h * 0.25, w * 0.02, h * 0.55, w * 0.13, h * 0.66), g.stroke();
  says(g, 'Battle', w * 0.335, h * 0.42, w * 0.27, 'plain', h * 0.52, '#f1efec', 500), says(g, 'net', w * 0.545, h * 0.42, w * 0.14, 'plain', h * 0.52, '#c3262e', 500), says(g, 'ARENA', w * 0.805, h * 0.43, w * 0.36, 'plain', h * 0.46, '#f1efec', 800);
  says(g, 'ESPORTS CAFE', w * 0.33, h * 0.86, w * 0.24, 'plain', h * 0.18, '#dedbd8');
}
function central(g, w, h) {
  ground(g, w, h, '#1b4c50'); const m = h / 3.9;
  (g.fillStyle = '#15201f'), g.fillRect(w * 0.2, m * 1.25, w * 0.6, h); (g.fillStyle = '#2b7a7c'), g.fillRect(w * 0.17, m * 1.2, w * 0.05, h), g.fillRect(w * 0.78, m * 1.2, w * 0.05, h), g.fillRect(w * 0.17, m * 1.2, w * 0.66, 8);
  const r = dice(9); for (let k = 0; k < 16; k++) (g.fillStyle = ['#8a5a30', '#d8b46a', '#2f6d6b', '#55453a'][k % 4]), g.fillRect(w * (0.25 + 0.46 * r()), m * (1.6 + 1.5 * r()), 12, 9);
  (g.fillStyle = '#111414'), g.fillRect(w * 0.02, m * 1.15, w * 0.12, m * 1.5), g.fillRect(w * 0.86, m * 1.15, w * 0.12, m * 1.5);
  for (const x of [0.08, 0.92]) [...'COFFEE'].forEach((c, k) => says(g, c, w * x, m * (1.32 + 0.23 * k), w * 0.1, 'plain', m * 0.19, '#e9e6dc'));
  (g.fillStyle = '#e6d6b6'), g.fillRect(0, 0, w, m * 1.08), (g.fillStyle = '#b06c26'), g.fillRect(w * 0.06, m * 0.14, w * 0.88, m * 0.8), says(g, 'CENTRAL', w / 2, m * 0.55, w * 0.76, 'plain', m * 0.42, '#6d3f14', 500);
}
/** The lion of Piraeus, sitting, its face to the street, which is on the right. */
function lion(g, w, h) {
  const f = g.createLinearGradient(w * 0.3, 0, w * 0.15, h); f.addColorStop(0, '#e9a640'), f.addColorStop(0.3, '#dc7a3b'), f.addColorStop(0.62, '#c64a40'), f.addColorStop(1, '#ad2f3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(31), path = (p) => { g.beginPath(), g.moveTo(p[0][0] * w, p[0][1] * h); for (let k = 1; k < p.length; k++) { const [a, b] = [p[k], p[(k + 1) % p.length]]; g.quadraticCurveTo(a[0] * w, a[1] * h, ((a[0] + b[0]) / 2) * w, ((a[1] + b[1]) / 2) * h); } g.closePath(); };
  const body = [[0.6, 0.05], [0.7, 0.03], [0.79, 0.07], [0.83, 0.14], [0.87, 0.21], [0.88, 0.25], [0.84, 0.27], [0.85, 0.31], [0.79, 0.34], [0.77, 0.42], [0.79, 0.55], [0.77, 0.7], [0.79, 0.84], [0.9, 0.9], [0.97, 0.95], [0.96, 1.02], [0.7, 1.02], [0.66, 0.9], [0.62, 0.76], [0.56, 0.74], [0.54, 0.86], [0.6, 0.94], [0.6, 1.02], [0.2, 1.02], [0.17, 0.86], [0.2, 0.68], [0.29, 0.54], [0.38, 0.42], [0.43, 0.29], [0.47, 0.16], [0.53, 0.08]];
  path(body), (g.lineJoin = 'round'), (g.strokeStyle = '#3a2524'), (g.lineWidth = 3), g.setLineDash([26, 7]), g.save(), g.translate(w * 0.012, -h * 0.008), g.stroke(), g.restore(), g.setLineDash([]);
  path(body), (g.fillStyle = '#dcd9d5'), g.fill(), (g.strokeStyle = '#2f2b2e'), (g.lineWidth = 5), g.stroke(), g.save(), g.clip();
  const s = g.createLinearGradient(w * 0.2, 0, w * 0.8, 0); s.addColorStop(0, 'rgba(70,70,80,.5)'), s.addColorStop(0.6, 'rgba(110,110,118,.12)'), s.addColorStop(1, 'rgba(255,255,255,.2)'), (g.fillStyle = s), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(96,94,102,.55)'), g.beginPath(), g.ellipse(w * 0.6, h * 0.25, w * 0.14, h * 0.2, 0.25, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.44, h * 0.62, w * 0.08, h * 0.2, 0.5, 0, 7), g.fill();
  for (let k = 0; k < 190; k++) { const x = w * (0.42 + 0.31 * r()), y = h * (0.03 + 0.43 * r()), a = 8 + 11 * r(); (g.strokeStyle = k % 3 ? 'rgba(48,46,52,.9)' : 'rgba(250,250,248,.9)'), (g.lineWidth = 2.6 + 1.6 * r()), g.beginPath(), g.arc(x, y, a, 0.4 + r(), 2.6 + r()), g.stroke(); }
  for (let k = 0; k < 90; k++) { const x = w * (0.18 + 0.6 * r()), y = h * (0.46 + 0.52 * r()); (g.strokeStyle = 'rgba(60,58,66,.75)'), (g.lineWidth = 2.4), g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + 9, y + 12, x + 4 * r(), y + 20 + 16 * r()), g.stroke(); }
  (g.strokeStyle = '#2f2b2e'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.36, h * 0.8, w * 0.15, 3.5, 6.1), g.stroke(); g.restore();
  (g.fillStyle = '#2b2829'), g.beginPath(), g.ellipse(w * 0.79, h * 0.175, w * 0.024, h * 0.012, 0.3, 0, 7), g.fill(), g.fillRect(w * 0.845, h * 0.222, w * 0.022, h * 0.016), (g.strokeStyle = '#2b2829'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.85, h * 0.275), g.quadraticCurveTo(w * 0.81, h * 0.285, w * 0.785, h * 0.265), g.stroke();
  (g.strokeStyle = 'rgba(245,215,190,.5)'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) { g.beginPath(); for (let i = 0; i < 12; i++) g.lineTo(w * (0.06 + 0.026 * i), h * (0.33 + 0.045 * k - 0.006 * i) + 9 * (r() - 0.5)); g.stroke(); }
}
function road(g, w, h) {
  ground(g, w, h, '#e8eef2'), (g.fillStyle = '#1d6fae'), g.fillRect(4, 4, w - 8, h - 8);
  says(g, '←', w * 0.13, h * 0.5, w * 0.18, 'plain', h * 0.5, '#fff'), says(g, 'Μικρολίμανο', w * 0.6, h * 0.32, w * 0.7, 'plain', h * 0.28, '#fff'), says(g, 'Mikrolimano', w * 0.6, h * 0.69, w * 0.7, 'plain', h * 0.28, '#fff');
}

const wins = [1.05, 2.95, 4.8, 6.65], TOP = 13.4;
const house = {
  name: 'iroon-polytechniou-h6 lion', at: AT, seed: 16003, levels: 1, gf: 4.4, fh: 3, back: 0, first: 9, paint: DARK, slab: [0.2, 0x4a4c50],
  ring: [[13.9, -0.6, 0], [9.15, 6.16, 2], [0.02, -0.16, 1], [4.7, -6.9, 0]],
  frames: { N: { wall: 2 }, S: { wall: 1 }, M: { wall: 2, from: [10.6, -10], to: [10.6, 0] }, R: { wall: 2, from: [3, 3.2], to: [3.8, 3.75] } },
  storeys: {},
  plain: [['N', 0, null, -0.8, 1.4, 0, PLINTH], ['N', 0, null, 1.4, 4.4, 0, DARK], ['S', 0, null, -0.8, 4.4, 0, DARK]],
  boxes: [
    ['N', -0.02, 8.24, 1.36, 1.46, 0, 0.1, TRIM], ...[0.32, 0.62, 0.92, 1.18].map((y) => ['N', 0.02, 8.18, y, y + 0.035, 0, 0.025, 0x2c2d30]),
    ...wins.flatMap((u) => [['N', u - 0.58, u - 0.4, 1.46, 3.62, 0, 0.08, TRIM], ['N', u + 0.4, u + 0.58, 1.46, 3.62, 0, 0.08, TRIM], ['N', u - 0.68, u + 0.68, 3.5, 3.84, 0, 0.1, TRIM], ['N', u - 0.46, u + 0.46, 1.78, 1.9, 0, 0.12, TRIM], ['N', u - 0.42, u + 0.42, 0.4, 1.12, 0, 0.05, TRIM]]),
    ...[2, 3.88, 5.73].map((u) => ['N', u - 0.06, u + 0.06, 2.6, 2.9, 0, 0.14, 0x222326]),
    ['N', -0.05, 8.35, 4.14, 4.36, -0.02, 0.28, 0x494b50], ['N', 0, 8.22, 4.36, 5.1, -0.3, 0.05, DARK], ['N', -0.02, 8.27, 5.04, 5.14, -0.32, 0.1, 0x494b50], ['N', 0, 0.4, 5.1, 5.3, -0.3, 0.06, DARK], ['N', 7.8, 8.2, 5.1, 5.3, -0.3, 0.06, DARK],
    ['S', 0, 11, 4.36, 4.8, -0.25, 0.02, DARK],
    // the round gable, laid up in steps too low to be seen from the road
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => { const half = 1.95 * Math.sqrt(1 - ((k + 0.3) / 7) ** 2); return ['N', 4.1 - half, 4.1 + half, 5.1 + 0.09 * k, 5.19 + 0.09 * k, -0.28, 0.05, DARK]; }),
    ['N', 8.3, 10.55, -0.8, 3.9, -7, -0.35, 0x4b4a47], ['N', 8.3, 10.55, 3.86, 3.96, -0.35, 0.1, 0xe6d6b6],
    ['N', 10.6, 10.85, 3.9, TOP, -10, -0.03, 0xcbbd9c], // plain at the back: the map leaves a gap before the next house, and one sees behind the wall
    ['N', 3.36, 3.42, -0.3, 2.9, 3.38, 3.44, 0x85888a], ['R', 0, 0.95, 2.2, 2.75, -0.06, -0.02, 0x8b8e90],
  ],
  boards: [
    ...wins.flatMap((u) => [['N', u - 0.4, u + 0.4, 1.9, 3.5, 0.05, 'tall', 0.06], ['N', u - 0.34, u + 0.34, 0.47, 1.05, 0.08, 'low']]),
    ['N', 2.75, 5.45, 4.6, 5.02, 0.13, 'sign', 0.5], ['N', 8.32, 10.53, 0, 3.85, -0.3, 'central', 0.3], ['M', 0, 9.95, 3.9, TOP, 0.04, 'lion'], ['R', 0, 0.95, 2.2, 2.75, 0, 'road'],
  ],
  pictures: { tall: [90, 180, windowOf(2, 3)], low: [70, 60, windowOf(2, 1)], sign: [350, 56, sign], central: [250, 436, central], lion: [520, 560, lion], road: [150, 87, road] },
  rails: [['N', 0.6, 5.4, -0.1, 0.95, 3.7, 'bars', 0x3d3a36], ['N', 7.9, 10.7, -0.1, 0.95, 3.7, 'bars', 0x3d3a36]],
  street: [['clear', 'N', 1.5, 3, 2.6, 'tree'], ['clear', 'N', 5.5, 3, 2.6, 'tree'], ['clear', 'N', 9.5, 3, 2.6, 'tree'], ['orange', 'N', 4.4, 3.1, 0.8], ['orange', 'N', 9.6, 3.1, 0.8], ['lamp', 'N', 7.4, 3.2], ['planter', 'N', 8.45, 0.35]],
  glows: [['N', 9.4, 1.2, 2.6, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-13_40': { 16003: house } };
