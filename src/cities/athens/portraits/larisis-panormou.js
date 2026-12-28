// Λαρίσης with Πανόρμου. Measured on Mapillary 450798753425602, 126236686610351, 740545593722020, 416598977203408, 2115204708687843, 811721763321791, 480121393446863 and 735971874141624 (July 2022),
// and on 706706030685400 and 243071247983487 (March and April 2022) for the house with the grill room.
// The office house of glass stands some metres further back in the photos than on the map: its widths are fitted to the wall of the map. Of the block of flats only the corner is left, the rest of its plot is a building site behind sheet metal.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [2471, -1950];
const long = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blob = (g, col, pts) => { (g.fillStyle = col), g.beginPath(), g.moveTo(pts[0], pts[1]); for (let k = 2; k < pts.length; k += 4) g.quadraticCurveTo(pts[k], pts[k + 1], pts[k + 2], pts[k + 3]); g.closePath(), g.fill(); };

const curtain = (cols, rows, top, foot) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h), r = dice(cols * 31 + rows); f.addColorStop(0, top), f.addColorStop(1, foot), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) (g.fillStyle = r() < 0.5 ? `rgba(190,215,250,${0.16 * r()})` : `rgba(8,14,40,${0.3 * r()})`), g.fillRect((x * w) / cols, (y * h) / rows, w / cols, h / rows);
  (g.fillStyle = '#1b2440'); for (let x = 0; x <= cols; x++) g.fillRect((x * w) / cols - 1.5, 0, 3, h); for (let y = 0; y <= rows; y++) g.fillRect(0, (y * h) / rows - 1.5, w, 3);
};
function grigoris(g, w, h) {
  ground(g, w, h, '#77736c'); (g.fillStyle = '#c9c5ba'); for (let y = 3; y < h; y += 9) g.fillRect(4, y, w - 8, 5);
  g.save(), g.translate(w / 2, h / 2), g.rotate(-0.06), (g.lineJoin = 'round'), (g.strokeStyle = '#3f6a1c'), (g.lineWidth = 9);
  says(g, 'Γρηγόρης', 0, 0, w * 0.86, 'brush', h * 0.6, '#a6d84a'), g.strokeText('Γρηγόρης', 0, 0, w * 0.86), g.fillText('Γρηγόρης', 0, 0, w * 0.86), g.restore();
}
function lab(g, w, h) {
  ground(g, w, h, '#2b2426'), says(g, 'Coffee Lab', w * 0.5, h * 0.66, w * 0.86, 'slab', h * 0.42, '#efece6');
  (g.fillStyle = '#3f86b5'), g.beginPath(), g.ellipse(w * 0.5, h * 0.24, h * 0.17, h * 0.2, 0, 0, 7), g.fill(), (g.fillStyle = '#eef2f2'), g.beginPath(), g.ellipse(w * 0.51, h * 0.27, h * 0.08, h * 0.1, 0, 0, 7), g.fill();
}
function wind(g, w, h) {
  ground(g, w, h, '#b3b2b4'), says(g, 'WIND', w * 0.66, h * 0.66, w * 0.5, 'plain', h * 0.46, '#5b78ae');
  (g.strokeStyle = '#c96a3c'), (g.lineWidth = h * 0.06), g.beginPath(), g.moveTo(w * 0.52, h * 0.16), g.quadraticCurveTo(w * 0.6, h * 0.5, w * 0.66, h * 0.2), g.quadraticCurveTo(w * 0.72, h * 0.5, w * 0.8, h * 0.16), g.stroke();
}
function pets(g, w, h) {
  ground(g, w, h, '#e4e1da'), says(g, 'pet', w * 0.4, h * 0.42, w * 0.3, 'plain', h * 0.42, '#d9713c'), says(g, 'panic', w * 0.72, h * 0.42, w * 0.4, 'plain', h * 0.42, '#55565a');
  (g.fillStyle = '#55565a'); for (const [x, y, a] of [[0.1, 0.84, 0.05], [0.17, 0.7, 0.07], [0.25, 0.58, 0.05]]) g.beginPath(), g.ellipse(w * x, h * y, w * a * 0.6, h * a * 1.5, 0.6, 0, 7), g.fill();
  (g.fillStyle = '#d9713c'), g.fillRect(w * 0.66, h * 0.7, w * 0.2, h * 0.04);
}

const CREAM = 0xd6d2c6, NAVY = 0x2b3040, GLASS = 0x2c437c;
const prcRing = [[-9.6, 34.3, 2], [-12.9, 29.9, 2], [-17.3, 32.6, 0], [-22.9, 21.4, 1], [-2.7, 13.4, 1], [4.3, 25.2, 0]];
const prc = {
  name: 'larisis-panormou glass', at: AT, seed: 23089, levels: 7, gf: 5.9, fh: 3.3, back: 0, first: 9, paint: CREAM, slab: [0.2, CREAM], ring: prcRing,
  frames: { N: { wall: 3 }, L: { wall: 4 }, P: { wall: 3, from: [7.85, 0.02], to: [12.9, 1.5] }, Q: { wall: 3, from: [12.9, 1.5], to: [18.05, 0.02] } },
  storeys: { 0: [[long(prcRing, 0), 'blind']], 1: [[long(prcRing, 1), 'blind']], 3: [[long(prcRing, 3), 'blind']], 4: [[long(prcRing, 4), 'blind']] },
  plain: [['N', 0, null, -0.8, 5.9, 0, 0xc4c0b5], ['L', 0, null, -0.8, 5.9, 0, 0xc9c5ba],
    ...['P', 'Q'].flatMap((f) => [[f, 0, null, 9, 17.6, 0, GLASS], [f, 0, null, 19.6, 24, 0, GLASS]])],
  panes: [['N', 3.4, 7, 0.1, 3.7, 0.05, BIG, CAFE, 2], ['N', 7.5, 11.9, 0.1, 2.9, 0.05, BIG, CAFE, 2], ['N', 12.6, 17, 0.1, 3.2, 0.05, BIG, SMALL, 2], ['N', 18.9, 21.2, 0, 2.9, 0.05, DOOR], ['L', 5.4, 12.2, 0.1, 3.7, 0.05, BIG, CAFE, 3], ['L', 0.6, 4.6, 0.1, 3.3, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['N', -0.6, 18.3, 5.9, 8.1, 0, 0.85, NAVY], ['L', 0.4, 14.3, 5.92, 8.08, 0, 0.83, NAVY],
    ['N', 0, 1.5, -0.8, 5.88, 0, 0.12, CREAM], ['N', 1.8, 2.05, 8.1, 26.4, 0, 0.45, CREAM], ['N', 2.5, 2.75, 8.1, 26.4, 0, 0.45, CREAM], ['N', 1.5, 1.8, 8.1, 25.6, 0, 0.05, NAVY], ['N', 2.05, 2.5, 8.1, 25.6, 0, 0.05, NAVY],
    ['N', 2.75, 7.35, 8.1, 26.2, 0, 0.25, NAVY], ['N', 7.35, 7.8, 8.1, 27.9, 0, 1.75, CREAM], ['N', 18.1, 18.7, 8.1, 27.9, 0, 1.75, CREAM], ['N', 7.8, 18.1, 24.3, 27, -0.3, 1.7, CREAM],
    ['N', 17.2, 17.7, -0.8, 5.88, 0, 0.2, CREAM], ['N', 17.7, 21.7, 3.1, 3.7, 0, 1, NAVY], ['N', 12.05, 12.35, -0.8, 5.88, 0, 0.15, 0x8d8a84],
    ['L', 11.9, 12.3, 8.1, 26.4, 0, 0.35, CREAM], ['L', 0.3, 0.7, 8.1, 26.4, 0, 0.35, CREAM],
    ...[0.2, 3.7, 7.1].map((u) => ['N', u, u + 0.1, -0.2, 3.3, 2.6, 2.7, 0x3a3835]), ...[5.6, 9.6, 13.6].map((u) => ['L', u, u + 0.1, -0.2, 3.3, 2.6, 2.7, 0x3a3835]),
    ['N', 0.2, 3.6, -0.2, 0.9, 2.58, 2.66, 0x4a4038], ['L', 5.6, 13.6, -0.2, 0.9, 2.58, 2.66, 0x4a4038],
  ],
  rounds: [['N', 12.9, 0.7, 0.32, 17.6, 19.6, CREAM], ['N', 12.9, 0.4, 0.32, 8.1, 9, CREAM]],
  floors: [9, 19.6].map((y) => ['N', [[7.85, 0], [12.9, 1.5], [18.05, 0], [12.9, 0]], y, false, 0x3a4256]).concat([17.6].map((y) => ['N', [[7.85, 0], [12.9, 1.5], [18.05, 0], [12.9, 0]], y, true, 0x59607a])),
  rails: [['N', 7.9, 18, 27, 0.8, 1.5, 'bars', 0xc9ccd0]],
  cloths: [['N', -0.2, 7.3, 4, 2.8, 0.6, 0xd8d3c5], ['L', 5.4, 14, 4, 2.8, 0.6, 0xd8d3c5]],
  boards: [
    ['N', 3.6, 7.1, 4.15, 5.8, 0.1, 'grigoris', 0.45], ['L', 6.2, 9.7, 4.15, 5.8, 0.1, 'grigoris', 0.45], ['N', 7.35, 12, 4.15, 5.85, 0.14, 'lab', 0.45], ['N', 7.4, 12, 3, 4, 0.5, 'labLow', 0.35],
    ['N', 12.4, 17.15, 4.3, 5.85, 1, 'wind', 0.15, 0.85], ['N', 12.4, 17.1, 3.3, 4.2, 0.1, 'windLow', 0.35], ['L', 0.3, 5.2, 3.8, 5.8, 0.1, 'pets', 0.3], ['N', 4.6, 5.8, 3.42, 3.72, 2.75, 'open', 0.9],
    ['N', 3.5, 6.7, 12.3, 14, 0.29, 'prc', 0.25],
    ...['P', 'Q'].flatMap((f) => [[f, 0.03, 5.2, 9, 17.6, 0.03, 'glass'], [f, 0.03, 5.2, 19.6, 24, 0.03, 'top']]),
    ['N', 18.72, 21.6, 3.75, 25.4, 0.05, 'strip'], ['N', 7.85, 18.05, 17.65, 19.55, 0.05, 'top'], ['L', 0.75, 11.85, 8.15, 25.5, 0.05, 'wide'],
  ],
  pictures: {
    grigoris: [350, 165, grigoris], lab: [460, 170, lab], labLow: plate(420, 90, '#231d1f', [['Coffee Lab', 0.54, 'slab', 58, '#efece6']]), wind: [475, 155, wind], windLow: plate(400, 76, '#4a4f86', [['WIND', 0.54, 'plain', 46, '#e8e8f0']]), pets: [440, 180, pets],
    open: plate(130, 34, '#0c1410', [['OPEN 24', 0.55, 'plain', 24, '#3df08a']]), prc: plate(240, 128, '#2b3040', [['PRC', 0.4, 'slab', 84, '#c9d3e6'], ['G R O U P', 0.85, 'plain', 22, '#c9d3e6']]),
    glass: [170, 280, curtain(4, 7, '#35559c', '#22386f')], top: [170, 100, curtain(4, 2, '#3a4f86', '#253666')], strip: [90, 420, curtain(3, 16, '#3d62ac', '#22386f')], wide: [300, 420, curtain(8, 14, '#3f64a0', '#1f3462')],
  },
  glows: [['N', 5.2, 1.4, 3.4, 3, 2.4, 1.3], ['N', 9.8, 1.4, 3, 2.6, 2, 1.2], ['L', 9.4, 1.4, 3.4, 3.4, 2.4, 1.2]],
  street: [['clear', 'N', 21.9, 2.9, 2, 'tree'], ['orange', 'N', 1.6, 3.4, 0.42], ['orange', 'N', 6.6, 3.4, 0.42]],
};

function island(g, w, h) {
  const m = w / 5; ground(g, w, h, '#1d1a19'); const f = g.createLinearGradient(0, h * 0.2, 0, h); f.addColorStop(0, '#4a3526'), f.addColorStop(1, '#171413'), (g.fillStyle = f), g.fillRect(m * 0.25, h * 0.22, w - m * 0.5, h * 0.76);
  const r = dice(7); for (let k = 0; k < 26; k++) (g.fillStyle = ['#8a5a2e', '#c58b45', '#4a4a48', '#b8b0a2'][k % 4]), g.fillRect(m * (1.5 + 2 * r()), h * (0.42 + 0.22 * r()), 14, 9);
  (g.fillStyle = '#c4602a'), g.fillRect(m * 0.8, h * 0.235, m * 3, h * 0.05); for (const x of [1, 1.9, 2.8, 3.8]) (g.fillStyle = '#ffd890'), g.beginPath(), g.arc(x * m, h * 0.36, 5, 0, 7), g.fill();
  (g.fillStyle = '#2b2725'); for (const x of [0.2, 1.65, 3.2, 4.7]) g.fillRect(x * m, h * 0.2, m * 0.1, h * 0.8);
  for (const x of [0.3, 3.3]) (g.fillStyle = '#55504c'), g.fillRect(x * m, h * 0.68, m * 1.35, h * 0.32), blob(g, '#e39a2b', [x * m, h, x * m, h * 0.86, (x + 0.6) * m, h * 0.92, (x + 1) * m, h * 0.96, (x + 1.35) * m, h]), (g.fillStyle = '#e8e6e0'), g.fillRect((x + 0.5) * m, h * 0.72, m * 0.26, h * 0.09);
}
const sheets = (g, w, h) => {
  ground(g, w, h, '#c3c4c2'); for (let y = 0; y < h; y += 8) (g.fillStyle = 'rgba(70,75,80,.32)'), g.fillRect(0, y, w, 3); const r = dice(23);
  for (let k = 0; k < 5; k++) { (g.strokeStyle = ['#38383a', '#b0655c', '#55555a'][k % 3]), (g.lineWidth = 4); for (let j = 0; j < 4; j++) g.beginPath(), g.ellipse(w * (0.05 + 0.2 * k) + 17 * j, h * (0.5 + 0.12 * r()), 8 + 7 * r(), 16 + 14 * r(), 0.5 * r(), 6 * r(), 4 + 8 * r()), g.stroke(); }
  (g.fillStyle = 'rgba(120,95,70,.35)'), g.fillRect(0, h * 0.93, w, h); for (const x of [0.33, 0.67]) (g.fillStyle = '#83868a'), g.fillRect(w * x, 0, 4, h);
};
const strokes = (back, head, col, dot) => (g, w, h) => { ground(g, w, h, back); if (head) says(g, head, w * 0.58, h * 0.25, w * 0.74, 'plain', h * 0.24, col); (g.fillStyle = dot), g.beginPath(), g.arc(w * 0.11, h * 0.45, h * 0.27, 0, 7), g.fill(); (g.fillStyle = col); for (let y = head ? 0.48 : 0.25; y < 0.9; y += 0.16) for (let x = 0.26; x < 0.9; x += 0.13) g.fillRect(w * x, h * y, w * 0.1, h * 0.06); };
const roast = (g, w, h) => { ground(g, w, h, '#1b1817'); (g.fillStyle = '#f0a722'); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w / 2 + Math.cos(k * 1.257) * w * 0.2, h / 2 + Math.sin(k * 1.257) * w * 0.2, w * 0.17, w * 0.08, k * 1.257, 0, 7), g.fill(); };

const SALMON = 0xd9a56c, SLATE = 0x7d93a6;
const flatRing = [[-4.4, -34.9, 2], [6.95, -17.1, 1], [-1.7, -14, 1], [-11.8, -29.8, 0]];
const orange = {
  name: 'larisis-panormou orange', at: AT, seed: 18251, levels: 5, gf: 4.1, fh: 3.1, back: 0, first: 1, sun: true, paint: SALMON, slab: [0.24, 0xd9d4c8], ring: flatRing,
  flats: { rail: 'bars', iron: SLATE, cloth: false },
  frames: { S: { wall: 0 }, N: { wall: 1 }, L: { wall: 2 }, F: { wall: 1, from: [9.25, 0], to: [23.1, 0] } },
  storeys: { 0: [[long(flatRing, 0), 'blind', { tint: 0xd8c9b0 }]], 1: [[7.2, 'flats'], [long(flatRing, 1), 'blind', { tint: 0xd98f5e }]], 2: [[2.3, 'blind', { tint: 0xcfcbc0 }], [7.6, 'flats'], [13.2, 'flats'], [long(flatRing, 2), 'flats']] },
  plain: [['S', 0, null, -0.8, 4.1, 0, 0xcbb99c], ['N', 0, null, -0.8, 4.1, 0, 0x6d665f], ['L', 0, 2.3, -0.8, 4.1, 0, 0xbdb8ac], ['L', 2.3, 5.4, -0.8, 4.1, 0, 0x7a4a39], ['L', 5.4, null, -0.8, 4.1, 0, 0x8d8c90]],
  panes: [['L', 5.6, 10, 0.1, 3.4, 0.05, BIG, SMALL, 2], ['L', 10.7, 12.3, 0, 2.9, 0.05, DOOR], ['L', 12.9, 14.3, 0.2, 2.9, 0.05, SHOP, SMALL], ['L', 15.3, 17.9, 0.4, 2.9, 0.05, BIG, SMALL], ['N', 0.5, 4, 0.3, 2.9, 0.05, BIG, CAFE, 2]],
  boxes: [
    ['L', 5.4, 10.15, 3.45, 3.85, 0, 0.12, 0x1f1e20], ['L', 10.2, 10.6, -0.8, 3.85, 0, 0.18, 0x6e7690], ['L', 12.4, 12.8, -0.8, 3.85, 0, 0.18, 0x6e7690],
    ['N', 4.35, 9.2, 3.45, 3.95, 0, 2, 0x2b2624], ['N', 4.35, 4.55, -0.8, 3.45, 0, 1.96, 0x2b2624], ['N', 9, 9.2, -0.8, 3.45, 0, 1.96, 0x2b2624], ['N', 4.55, 9, -0.8, 3.44, 0, 1.88, 0x1d1a19],
    ['F', 0, 13.8, -0.8, 2.2, -0.1, -0.02, 0xb4b5b3], ['F', 7.9, 9.7, 1.3, 2.45, 0, 0.05, 0x9c8a1c],
  ],
  cloths: [['N', 0.1, 4.2, 3.75, 2, 1, 0xdad5c8], ['L', 12.7, 18.6, 3.75, 1.9, 1, 0xc9c5bb], ['L', 2.6, 7.4, 13.2, 1.5, 1, 0xc4beb0]],
  boards: [
    ['N', 4.56, 8.98, -0.05, 3.42, 1.91, 'island', 0.35], ['N', 4.7, 8.2, 3.35, 4, 2.06, 'name', 0.8], ['N', 8.35, 9, 3.35, 4.05, 2.06, 'roast', 0.7],
    ['F', 0.02, 6.9, -0.1, 2.2, 0.01, 'sheets'], ['F', 6.92, 13.78, -0.1, 2.2, 0.01, 'sheets'], ['F', 7.92, 9.68, 1.32, 2.43, 0.07, 'site'], ['F', 5.2, 6.3, 1.35, 2.1, 0.05, 'digger'],
    ['L', 15.6, 18.4, 4.45, 5.25, 1.5, 'diet'], ['N', 0.4, 3.2, 4.45, 5.25, 1.5, 'diet'], ['L', 9.4, 12.4, 7.55, 8.35, 1.5, 'violet'], ['L', 14.4, 15.1, 0.8, 2.6, 0.08, 'poster'],
  ],
  pictures: {
    island: [440, 346, island], name: plate(350, 65, '#2b2624', [['COFFEE ISLAND', 0.54, 'plain', 42, '#f3f0ea']]), roast: [70, 76, roast], sheets: [600, 200, sheets], site: plate(200, 126, '#eed81f', [['ΕΡΓΟΤΑΞΙΟ', 0.22, 'plain', 28, '#1d1c18'], ['ΑΠΑΓΟΡΕΥΕΤΑΙ', 0.52, 'plain', 24, '#1d1c18'], ['Η ΕΙΣΟΔΟΣ', 0.8, 'plain', 26, '#1d1c18']]),
    digger: [120, 82, strokes('#dfe2dc', '', '#5f8068', '#4f8f6a')], diet: [300, 86, strokes('#d5dcd6', 'ΔΙΑΙΤΟΛΟΓΟΣ', '#3f8a72', '#6a5a9a')], violet: [280, 76, strokes('#cfc6d8', '', '#6a3f86', '#6a3f86')], poster: [60, 150, (g, w, h) => { ground(g, w, h, '#a7a49f'); const r = dice(5); (g.strokeStyle = '#333336'), (g.lineWidth = 3), g.beginPath(), g.moveTo(8, 30); for (let k = 0; k < 9; k++) g.lineTo(6 + 46 * r(), 14 + 74 * r()); g.stroke(), (g.fillStyle = '#d8d5cc'), g.fillRect(12, 100, 36, 34); }],
  },
  glows: [['N', 6.8, 2.6, 3, 2.6, 2, 1.3], ['L', 16.4, 1.2, 2.8, 2, 1.8, 0.9]],
  street: [['mulberry', 'L', 1.6, 3, 0.9], ['planter', 'L', 12.8, 2.6]],
};

const STONE = 0xb9b7b0;
const frontRing = [[14.2, 39.3, 2], [1.4, 48.7, 0], [-9.6, 34.3, 0], [4.3, 25.2, 1]];
const signed = (w, h, size) => plate(w, h, '#16161a', [['Πιάτσα Τυλιχτό', 0.54, 'brush', size, '#e9e6dd']]);
const terrace = (g, w, h) => {
  ground(g, w, h, '#14161a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c3432'), f.addColorStop(1, '#171b1c'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.78); const r = dice(11);
  for (let k = 0; k < 16; k++) (g.fillStyle = '#ffc860'), g.beginPath(), g.arc(w * r(), h * (0.1 + 0.16 * r()), 3, 0, 7), g.fill();
  (g.fillStyle = '#8b9490'); for (const x of [0.25, 0.5, 0.75]) g.fillRect(w * x, 0, 2, h * 0.75); (g.fillStyle = '#101114'), g.fillRect(0, 0, w * 0.03, h), g.fillRect(w * 0.97, 0, w * 0.03, h);
};
const steel = {
  name: 'larisis-panormou stone', at: AT, seed: 23094, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: STONE, slab: [0.2, STONE], ring: frontRing,
  frames: { E: { wall: 3 } }, storeys: { 0: [[long(frontRing, 0), 'blind']], 3: [[long(frontRing, 3), 'blind']] },
  plain: [['E', 0, null, -0.8, 4.4, 0, 0x35322f]],
  panes: [['E', 1, 5.2, 5.15, 6.25, 0.05, BIG, OFFICE, 3, 1], ['E', 7.4, 11.7, 5.15, 6.25, 0.05, BIG, OFFICE, 3, 1]],
  boxes: [
    ['E', 0.9, 13.1, 6.4, 8.2, 0, 0.9, STONE], ['E', 0.9, 13.1, 17.9, 20.1, -0.4, 0.9, STONE], ['E', 0.8, 13.2, 20.1, 20.35, -0.4, 1.05, 0xc9c7c0], ['E', 0.9, 1.35, 8.2, 17.9, 0, 0.9, STONE], ['E', 12.65, 13.1, 8.2, 17.9, 0, 0.9, STONE],
    ['E', 1.35, 12.65, 8.2, 17.9, 0, 0.04, 0x4c5157], ['E', 6, 6.9, 8.2, 17.9, 0, 0.6, 0xa88476], ['E', 1, 5.3, 4.85, 5.1, 0, 0.25, 0xd9692b], ['E', 7.4, 11.8, 4.85, 5.1, 0, 0.25, 0xd9692b],
    ...[14.5, 15.9].map((u) => ['E', u, u + 0.04, 4.4, 19.5, 0, 0.012, 0x8b8983]), ...[7.4, 10.4, 13.4, 16.4].map((y) => ['E', 13.1, 17.2, y, y + 0.04, 0, 0.015, 0x8b8983]),
    ['E', 0.3, 16.4, -0.8, 0.8, 0, 2.95, 0x1b1b1e], ['E', 0.3, 16.4, 0.8, 3.4, 0, 2.7, 0x17191b], ['E', 0.3, 16.4, 3.4, 3.62, 0, 2.9, 0x141417],
  ],
  cloths: [['E', 0.1, 16.6, 4.35, 3, 0.65, 0x3c3d40]],
  hedges: [['E', 0.6, 16.2, 3.15, 1.3]],
  boards: [
    ...[0, 1, 2, 3].map((k) => ['E', 0.32 + 4.02 * k, 4.32 + 4.02 * k, 0.8, 3.4, 2.73, 'terrace', 0.3]), ...[0.6, 4.6, 8.6, 12.6].map((u) => ['E', u, u + 2.6, 3.32, 3.68, 3.04, 'valance', 0.25]), ['E', 2.2, 3.9, 4.42, 4.82, 0.3, 'valance', 0.35],
    ['E', 5.4, 7.3, 4.62, 5.95, 0.3, 'axia', 0.4], ['E', 2.1, 5.4, 8.25, 17.2, 0.4, 'sky'], ['E', 7.5, 11.2, 8.25, 17.2, 0.4, 'sky'],
  ],
  pictures: { terrace: [360, 234, terrace], valance: signed(260, 40, 30), axia: [210, 146, (g, w, h) => { ground(g, w, h, '#2a4fa5'), says(g, 'αξία', w * 0.64, h * 0.48, w * 0.56, 'plain', h * 0.44, '#eef1f6'); (g.strokeStyle = '#d8573a'), (g.lineWidth = 8), g.beginPath(), g.moveTo(w * 0.2, h * 0.75), g.lineTo(w * 0.2, h * 0.45), g.lineTo(w * 0.11, h * 0.26), g.moveTo(w * 0.2, h * 0.45), g.lineTo(w * 0.29, h * 0.26), g.stroke(), (g.fillStyle = '#c9d3e8'), g.fillRect(w * 0.12, h * 0.84, w * 0.76, 5); }], sky: [160, 330, curtain(3, 6, '#7fa9d8', '#5f8fc6')] },
  glows: [['E', 4.4, 3.6, 3, 3.4, 2, 1.1], ['E', 12, 3.6, 3, 3.4, 2, 1.1]],
  street: [['clear', 'E', 12.3, 5.6, 2, 'tree'], ['mulberry', 'E', -0.3, 3.8, 0.75]],
};

function mural(g, w, h) { // the words painted on the yellow strip are a slogan: here they are only strokes
  ground(g, w, h, '#b9dcdc'), (g.fillStyle = '#efe79a'), g.fillRect(w * 0.1, 0, w * 0.18, h);
  blob(g, '#3d5488', [0, h * 0.2, w * 0.1, h * 0.1, w * 0.11, h * 0.6, w * 0.1, h, 0, h]), blob(g, '#3d5488', [w * 0.28, h * 0.2, w * 0.42, h * 0.16, w * 0.46, h * 0.5, w * 0.6, h * 0.8, w * 0.62, h, w * 0.3, h, w * 0.28, h]);
  blob(g, '#8ea99b', [w * 0.62, h * 0.55, w * 0.68, h * 0.05, w * 0.88, 0, w, 0, w * 0.94, h * 0.45]), (g.fillStyle = '#3d5488'), g.fillRect(w * 0.95, 0, w * 0.05, h * 0.5);
  blob(g, '#e8629a', [w * 0.34, h * 0.62, w * 0.6, h * 0.5, w * 0.95, h * 0.36, w * 0.98, h * 0.6, w * 0.93, h * 0.68, w * 0.7, h * 1.02, w * 0.42, h * 0.86]);
  (g.lineCap = 'round'), (g.strokeStyle = '#e8b592'), (g.lineWidth = w * 0.022), g.beginPath(), g.moveTo(w * 0.78, h * 0.62), g.lineTo(w * 0.79, h * 0.26), g.moveTo(w * 0.05, h * 0.55), g.lineTo(w * 0.25, h * 0.28), g.moveTo(w * 0.8, h * 0.72), g.lineTo(w * 0.8, h * 0.92), g.stroke();
  (g.fillStyle = '#f3ead0'), g.beginPath(), g.arc(w * 0.795, h * 0.2, w * 0.022, 0, 7), g.fill(); blob(g, '#2c2c40', [w * 0.7, h * 0.52, w * 0.77, h * 0.46, w * 0.82, h * 0.66, w * 0.78, h * 0.78, w * 0.71, h * 0.68]); blob(g, '#d8412f', [0, h * 0.5, w * 0.08, h * 0.44, w * 0.1, h * 0.6, w * 0.06, h * 0.74, 0, h * 0.72]);
  (g.fillStyle = '#4a4a40'); for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) g.fillRect(w * (0.19 + 0.02 * j), h * (0.36 + 0.055 * k), w * 0.013, h * 0.032);
  (g.fillStyle = 'rgba(60,70,80,.4)'), g.fillRect(0, h * 0.2, w, 2), g.fillRect(0, h * 0.66, w, 2);
}
const WHITE = 0xe2dfd6;
const schoolRing = [[-23.9, -16.1, 1], [-33.2, -9.4, 2], [-46.2, -27, 1], [-78.2, -3.6, 1], [-84.8, -12.5, 2], [-78.8, -16.9, 1], [-80.9, -19.8, 2], [-75, -24.1, 2], [-72.9, -21.3, 2], [-66.9, -25.6, 2], [-69, -28.4, 2], [-57.5, -36.8, 2], [-55.5, -34, 2], [-49.7, -38.3, 2], [-56.4, -47.4, 1], [-47.4, -54, 1], [-33.5, -35.2, 1], [-36.4, -33.1, 1]];
const rows = (f, k) => { const n = Math.max(1, Math.floor((long(schoolRing, k) - 0.8) / 2.4)), end = long(schoolRing, k) - 0.4; return [0, 1, 2].map((s) => [f, 0.4, end, 1.3 + 3.8 * s, 3.4 + 3.8 * s, 0.04, BIG, OFFICE, n, s]); };
const seen = { Y: 17, B: 2, C: 14, G: 15, I: 1 };
const school = {
  name: 'larisis-panormou school', at: AT, seed: 31921, levels: 3, gf: 3.9, fh: 3.8, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE], ring: schoolRing,
  frames: { M: { wall: 0 }, ...Object.fromEntries(Object.entries(seen).map(([f, wall]) => [f, { wall }])) },
  storeys: Object.fromEntries(schoolRing.map((_, k) => [k, [[long(schoolRing, k), 'blind']]])),
  plain: [['M', 0, null, -0.8, 3.9, 0, 0xc98a52], ...Object.keys(seen).map((f) => [f, 0, null, -0.8, 3.9, 0, WHITE])],
  panes: Object.entries(seen).flatMap(([f, k]) => rows(f, k)),
  boxes: [...[3.75, 7.55].map((y) => ['Y', 0, 21, y, y + 0.25, 0, 0.18, 0xcfcbc0]), ['Y', 0, 21, 11.3, 11.6, 0, 0.3, 0xcfcbc0], ...[0, 4.1, 8.2, 12.3, 16.4, 20.6].map((u) => ['Y', u, u + 0.3, -0.8, 11.3, 0, 0.14, WHITE]), ['M', 0, 11.4, -0.8, 0.9, 0, 0.04, 0x3f7a58]],
  boards: [['M', 0.02, 11.4, 3.9, 11.45, 0.05, 'mural']], pictures: { mural: [640, 424, mural] },
  street: [['clear', 'M', 4.4, 12.7, 2, 'tree'], ['mulberry', 'M', 2, 8, 1], ['mulberry', 'M', 8, 8, 1], ...[0.8, 3.6, 6.6, 9.6].map((u) => ['bush', 'M', u, 2.6, 1.3]), ...[2, 6, 10, 14, 18].map((u) => ['bush', 'Y', u, 3, 1.2])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_19': { 23089: prc, 18251: orange, 23094: steel, 31921: school } };
