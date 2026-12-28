// Καλλιρρόης with Βουλιαγμένης, Αθανάσιου Διάκου and Αρδηττού. Measured on Mapillary 196743199363824, 751749376093546, 630890621614572, 759167318637188, 191232503309971 and 596116945503941 (July 2022), 294311646203275 and 354057156682745 (March 2022).
// The glass office block stands one to two metres further back than the map has it: two photos of each edge cross there.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-123, 926];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A front from its left end a to its right end b: what is given in metres from AT comes back as u and o. */
const front = (a, b) => {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / long, z = (b[1] - a[1]) / long;
  return { a, x, z, long, at: (p) => [(p[0] - a[0]) * x + (p[1] - a[1]) * z, -(p[0] - a[0]) * z + (p[1] - a[1]) * x] };
};
/** Where two lines meet that run behind two fronts: the inner corner of an arcade. */
const meet = (f, o, g, q) => {
  const p = [f.a[0] - f.z * o, f.a[1] + f.x * o], r = [g.a[0] - g.z * q, g.a[1] + g.x * q];
  const t = ((r[0] - p[0]) * g.z - (r[1] - p[1]) * g.x) / (f.x * g.z - f.z * g.x);
  return [p[0] + f.x * t, p[1] + f.z * t];
};
const put = (f, name, kind, x, z, ...more) => { const [u, o] = f.at([x, z]); return [kind, name, u, o, ...more]; };

const scrawl = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke();
};
/** Dark glass in small squares over a base of marble. tags: big silver letters nobody can read. */
const dark = (wide, base, tags) => (g, w, h) => {
  const m = w / wide, foot = h - base * m, r = dice(23); ground(g, w, h, '#23282b');
  const f = g.createLinearGradient(0, 0, w, foot); f.addColorStop(0, '#39444a'), f.addColorStop(0.5, '#1d2225'), f.addColorStop(1, '#343b3d'), (g.fillStyle = f), g.fillRect(0, 0, w, foot);
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(170,185,185,.10)'), g.fillRect(w * r(), foot * r() * 0.8, m * (0.3 + r()), foot * 0.25);
  (g.fillStyle = '#121416'); for (let x = 0; x <= w; x += m * 0.62) g.fillRect(x, 0, 3, foot); for (let y = 0; y < foot; y += m * 0.85) g.fillRect(0, y, w, 4);
  (g.fillStyle = '#c4c1b8'), g.fillRect(0, foot, w, h - foot), (g.fillStyle = 'rgba(70,66,58,.35)'); for (let x = 0; x < w; x += m * 1.1) g.fillRect(x, foot, 1.5, h);
  for (let k = 0; k < 5; k++) scrawl(g, r, w * r() * 0.85, foot + 6, m * 0.6, (h - foot) * 0.6, '#4b4a4c', 2);
  if (tags) for (let k = 0; k < 4; k++) { const x = w * 0.04 + k * m * 0.95; (g.fillStyle = '#a9acab'), (g.strokeStyle = '#1b1e1d'), (g.lineWidth = 5), g.beginPath(), g.ellipse(x + m * 0.45, h - m * 0.72, m * 0.42, m * 0.62, 0.15 * (k % 2 ? 1 : -1), 0, 7), g.fill(), g.stroke(), g.beginPath(), g.moveTo(x + m * 0.4, h - m * 1.1), g.lineTo(x + m * 0.52, h - m * 0.4), g.stroke(); }
};

const CONCRETE = 0xc6c2b8, BAND = 0xd3d0c7;
const glassRing = [[-15.8, 17.7, 1], [-14.4, 31, 0], [-29.2, 25.3, 1], [-26.7, 19.1, 1]];
const gE = front(glassRing[1], glassRing[0]), gW = front(glassRing[3], glassRing[2]), gN = front(glassRing[0], glassRing[3]);
const inEN = meet(gE, -3.6, gN, -3.8), inNW = meet(gN, -3.8, gW, -1.3);
const five = [0, 1, 2, 3, 4].map((k) => 4.5 + 2.95 * k);
const longs = { E: gE.long, N: gN.long, W: gW.long };
const innerN = gN.at(inNW)[0] - gN.at(inEN)[0], innerE = gE.at(inEN)[0] - 1.84, innerW = gW.long - gW.at(inNW)[0];
const office = {
  name: 'kallirois-vouliagmenis office', at: AT, seed: 9785, levels: 6, gf: 4.5, fh: 2.95, back: 0, first: 9, paint: CONCRETE, slab: [0.2, BAND], worn: 0.4,
  ring: glassRing,
  frames: {
    E: { wall: 0 }, W: { wall: 2 }, N: { wall: 3 },
    IE: { wall: 0, from: [1.84, -3.6], to: gE.at(inEN) }, IN: { wall: 3, from: gN.at(inEN), to: gN.at(inNW) }, IW: { wall: 2, from: gW.at(inNW), to: [gW.long, -1.3] },
    endE: { wall: 0, from: [0, 0], to: [1.84, -3.6] }, endW: { wall: 2, from: [gW.long, -1.3], to: [gW.long, 0] },
  },
  storeys: { 0: [[gE.long, 'blind']], 2: [[gW.long, 'blind']], 3: [[gN.long, 'blind']] },
  plain: ['IE', 'IN', 'IW', 'endE', 'endW'].map((f) => [f, 0, null, -0.8, 4.5, 0, 0x8d8a82]),
  panes: Object.entries(longs).flatMap(([f, l]) => five.map((y, k) => [f, 0.45, l - 0.3, y + 0.5, y + 2.4, 0.04, BIG, 0, Math.round(l / 0.8), k + 1])),
  boxes: [
    ...Object.entries(longs).flatMap(([f, l]) => [
      [f, 0, l, 3.85, 4.72, -0.25, 0.4, BAND], ...five.slice(1).flatMap((y) => [[f, 0, l, y - 0.5, y - 0.12, 0, 0.3, BAND], [f, 0, l, y + 0.06, y + 0.44, 0, 0.42, BAND]]),
      [f, 0, l, 18.75, 19.2, 0, 0.3, BAND], [f, 0, l, 19.35, 20.35, 0, 0.42, BAND], [f, l * 0.36, l * 0.58, 19.2, 20.45, 0.42, 0.5, 0x9ea3a4],
    ]),
    ['IE', innerE - 2.3, innerE - 0.6, -0.8, 0.45, 0, 0.7, 0xbdb9ae],
  ],
  rounds: [['E', 1.2], ['E', 5], ['E', 8.8], ['E', 12.55], ['N', 5.3], ['N', 10]].map(([f, u]) => [f, u, -0.75, 0.52, -0.8, 3.9, 0xb9b5aa]),
  floors: [['E', glassRing.map((p) => gE.at(p)), 4.46, false, 0x8b877d]],
  boards: [
    ['IE', 0.05, innerE - 0.05, 0, 3.85, 0.05, 'glassE'], ['IN', 0.05, innerN - 0.05, 0, 3.85, 0.05, 'glassN'], ['IW', 0.05, innerW - 0.05, 0, 3.85, 0.05, 'glassW'],
    ['E', 4.62, 5.38, 1.1, 2.2, -0.2, 'tag'], ['N', 4.92, 5.68, 1, 2.1, -0.2, 'tag'],
  ],
  pictures: {
    glassE: [640, Math.round((640 * 3.85) / innerE), dark(innerE, 0.55)], glassN: [560, Math.round((560 * 3.85) / innerN), dark(innerN, 0.9, true)], glassW: [420, Math.round((420 * 3.85) / innerW), dark(innerW, 1.35)],
    tag: [80, 116, (g, w, h) => { const r = dice(7); ground(g, w, h, '#b9b5aa'), (g.fillStyle = '#d9d8d2'), g.fillRect(16, 60, 34, 44), scrawl(g, r, 6, 6, 66, 46, '#222326', 5), scrawl(g, r, 10, 60, 56, 34, '#4a7f86', 3); }],
  },
  street: [
    put(gE, 'E', 'clear', -9.98, 17.65, 2, 'tree'),
    ...[2.4, 4, 5.6, 7.2, 8.8].map((u) => ['bollard', 'E', u, 2.4]), ...[1.2, 3.2, 5.2].map((u) => ['bollard', 'W', u, 1.3]),
  ],
};

const NAVY = '#20242c';
const shield = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = s * 0.08), g.beginPath(), g.moveTo(x - s / 2, y - s * 0.45), g.lineTo(x + s / 2, y - s * 0.45), g.lineTo(x + s * 0.42, y), g.lineTo(x, y + s * 0.5), g.lineTo(x - s * 0.42, y), g.closePath(), g.stroke(), g.beginPath(), g.moveTo(x - s * 0.28, y - s * 0.2), g.lineTo(x + s * 0.28, y - s * 0.2), g.moveTo(x, y - s * 0.2), g.lineTo(x, y + s * 0.28), g.stroke(); };
const triumph = (g, w, h) => {
  ground(g, w, h, NAVY), says(g, 'TRIUMPH', w * 0.4, h * 0.42, w * 0.74, 'plain', h * 0.46, '#d9dbdd', 800);
  (g.strokeStyle = '#d9dbdd'), (g.lineWidth = h * 0.05), g.beginPath(), g.moveTo(w * 0.2, h * 0.66), g.quadraticCurveTo(w * 0.42, h * 1.02, w * 0.62, h * 0.66), g.stroke(), shield(g, w * 0.89, h * 0.42, h * 0.5, '#d9dbdd');
};
const spares = (g, w, h) => { ground(g, w, h, '#17191c'), shield(g, w * 0.5, h * 0.22, w * 0.3, '#b9bcbe'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.5, h * 0.48, w * 0.8, 'plain', h * 0.085, '#e4e5e5'), says(g, 'ΤΕΧΝΙΚΗ ΕΚΠΑΙΔΕΥΣΗ', w * 0.5, h * 0.59, w * 0.9, 'plain', h * 0.085, '#e4e5e5'); };
/** The showroom: lamps, motorcycles, and before them a grille of yellowish diamonds. */
const showroom = (bikes) => (g, w, h) => {
  ground(g, w, h, '#25282a'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4b4d48'), f.addColorStop(1, '#1e2123'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h - 24);
  for (let k = 0; k < 3; k++) (g.fillStyle = '#121314'), g.fillRect(w * (0.2 + 0.3 * k), 8, 2, h * 0.16), g.beginPath(), g.arc(w * (0.2 + 0.3 * k), h * 0.22, h * 0.045, Math.PI, 0), g.fill();
  for (let k = 0; k < bikes; k++) {
    const x = w * ((k + 0.5) / bikes), y = h * 0.86, s = h * 0.085; (g.strokeStyle = '#0c0d0e'), (g.lineWidth = s * 0.3);
    for (const d of [-1.5, 1.5]) g.beginPath(), g.arc(x + d * s, y, s * 0.85, 0, 7), g.stroke();
    (g.fillStyle = ['#2f5f9e', '#8d9194', '#a03a2c'][k % 3]), g.beginPath(), g.ellipse(x, y - s * 1.2, s * 1.2, s * 0.5, -0.15, 0, 7), g.fill(), (g.fillStyle = '#121314'), g.fillRect(x - s, y - s * 0.8, s * 1.9, s * 0.8), g.fillRect(x - s * 1.9, y - s * 1.6, s, s * 0.3), g.fillRect(x + s, y - s * 2.1, s * 0.25, s * 1.6);
  }
  (g.strokeStyle = 'rgba(200,180,110,.38)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 8), g.lineTo(x + h, h), g.moveTo(x + h, 8), g.lineTo(x, h); g.stroke();
  (g.fillStyle = '#141619'), g.fillRect(0, 0, w, 8), g.fillRect(0, 0, 8, h), g.fillRect(w - 8, 0, 8, h), g.fillRect(0, h - 16, w, 16);
};
const pierced = (g, w, h) => { ground(g, w, h, '#a49a8b'); (g.fillStyle = '#4a4038'); for (let y = 4; y < h; y += 13) for (let x = 4; x < w; x += 13) g.fillRect(x, y, 8, 8); };

const CREAM = 0xddd4c4, MARBLE = 0xb7b2a9, BLACK = 0x17191c;
const bikeRing = [[33.9, 24.8, 2], [30.5, 29.2, 0], [15.4, 23.8, 1], [18.6, 13.2, 1], [29.2, 11.5, 1]];
const bW = front(bikeRing[3], bikeRing[2]), bN = front(bikeRing[4], bikeRing[3]);
const inBike = meet(bN, -3.2, bW, -1.8), bIN = bN.at(inBike)[0], bIW = bW.at(inBike)[0], wide = bW.long - bIW;
const YELLOW = 0xd9b56a, AMBER = 0xd68f35;
const bikes = {
  name: 'kallirois-vouliagmenis bikes', at: AT, seed: 284, levels: 6, gf: 4.8, fh: 3.1, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xe2dbce],
  flats: { rail: 'bars', iron: 0x33302e, cloth: YELLOW, stripes: false },
  ring: bikeRing,
  frames: {
    W: { wall: 2 }, N: { wall: 3 }, S: { wall: 4 },
    IN: { wall: 3, from: [0, -3.2], to: bN.at(inBike) }, IW: { wall: 2, from: bW.at(inBike), to: [bW.long, -1.8] },
    endN: { wall: 3, from: [0, 0], to: [0, -3.2] }, endW: { wall: 2, from: [bW.long, -1.8], to: [bW.long, 0] },
  },
  storeys: { 2: [[0.2, 'blind'], [5.4, 'flats'], [10.6, 'flats'], [bW.long, 'blind']], 3: [[1.2, 'blind'], [5.9, 'flats'], [bN.long, 'flats']], 4: [[14.1, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, CREAM, 0.5], ['IN', 0, null, -0.8, 4.8, 0, BLACK], ['IW', 0, wide - 3.1, -0.8, 4.8, 0, BLACK], ['IW', wide - 3.1, null, -0.8, 4.8, 0, 0xa79d8f], ['endN', 0, null, -0.8, 4.8, 0, MARBLE], ['endW', 0, null, -0.8, 4.8, 0, 0xd8d3ca]],
  panes: [['IW', wide - 2.6, wide - 0.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['W', 0, 0.62, -0.8, 4.8, -0.6, 0, MARBLE], ['W', 7.65, 8.2, -0.8, 4.8, -0.6, 0, MARBLE], ['W', 10.3, bW.long, -0.8, 4.8, -0.6, 0, 0xdedad2],
    ['N', 0, 0.7, -0.8, 4.8, -0.6, 0, MARBLE], ['N', bN.long - 0.62, bN.long, -0.8, 4.8, -0.6, 0, MARBLE],
    ['W', 0.62, bW.long, 3.9, 4.8, -0.35, -0.02, 0xd8d3ca], ['N', 0.7, bN.long - 0.62, 3.9, 4.8, -0.35, -0.02, 0xd8d3ca],
    ['W', 0, 7.7, 3.8, 4.55, 0, 0.12, 0x20242c], ['N', 0, bN.long, 3.8, 4.55, 0, 0.12, 0x20242c],
    ['IW', wide - 2.75, wide - 0.65, 2.7, 2.85, 0, 0.12, 0x7a3026], ['IW', wide - 2.75, wide - 2.6, -0.4, 2.7, 0, 0.12, 0x7a3026], ['IW', wide - 0.8, wide - 0.65, -0.4, 2.7, 0, 0.12, 0x7a3026],
  ],
  floors: [['N', bikeRing.map((p) => bN.at(p)), 4.76, false, 0xcfc7b8]],
  cloths: [['W', 0.6, 5.2, 16.9, 1.5, 0.9, YELLOW], ['W', 5.6, 10.4, 16.9, 1.5, 0.9, YELLOW], ['W', 2.8, 5.3, 13.8, 1.5, 0.9, YELLOW], ['W', 5.6, 10.4, 13.8, 1.6, 1, AMBER], ['W', 5.6, 10.4, 10.7, 1.4, 0.8, 0xdba55a]],
  boards: [
    ['W', 2.3, 4.7, 3.83, 4.52, 0.14, 'triumph', 0.25], ['N', 5, 7.4, 3.83, 4.52, 0.14, 'triumph', 0.25],
    ['endN', 0.62, 3.15, 0, 3.75, 0.05, 'spares'],
    ['IW', 0.3, 3.9, 0.1, 3.75, 0.05, 'show', 0.12], ['IW', 4.2, wide - 3.3, 0.1, 3.75, 0.05, 'one', 0.12],
    ['IN', 0.3, 2.6, 0.1, 3.75, 0.05, 'one', 0.12], ['IN', 3, 6.6, 0.1, 3.75, 0.05, 'show', 0.12], ['IN', bIN - 2.3, bIN - 0.25, 0.1, 3.75, 0.05, 'one', 0.12],
    ['IW', wide - 2.6, wide - 0.8, 2.95, 3.8, 0.05, 'pierced'],
  ],
  pictures: { triumph: [312, 90, triumph], spares: [280, 415, spares], show: [400, 405, showroom(3)], one: [240, 380, showroom(1)], pierced: [120, 58, pierced] },
  glows: [['W', 4, -0.6, 3, 2.4, 1.8, 0.8], ['N', 5, -1.6, 3, 2.4, 1.8, 0.8]],
  street: [put(bN, 'N', 'clear', 30.78, 7.76, 2, 'tree'), ...[1.6, 3.7, 5.9].map((u) => ['bollard', 'W', u, 1.6])],
};

const newel = (g, w, h) => { ground(g, w, h, '#eeeeec'), (g.fillStyle = '#6e63a8'), g.fillRect(w * 0.58, 0, w * 0.32, h * 0.56), (g.fillStyle = '#5d6068'), g.beginPath(), g.arc(w * 0.44, h * 0.34, w * 0.2, Math.PI * 0.9, Math.PI * 2), g.fill(), g.fillRect(w * 0.2, h * 0.5, w * 0.7, h * 0.05), says(g, 'NEWEL', w * 0.5, h * 0.74, w * 0.9, 'plain', h * 0.19, '#3a3c44', 800), (g.fillStyle = '#6b6d74'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.26 + 0.08 * k), h * 0.91, w * 0.055, h * 0.045); };
const louvre = (g, w, h) => { ground(g, w, h, '#24262b'); (g.fillStyle = '#60636b'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 2.5); };
/** The ground floor behind its white frame: the round window, the long grey one, and below them a strip with a view of a town at dusk. */
function foyer(g, w, h) {
  const m = w / 8.1, Y = (y) => h - y * m; ground(g, w, h, '#2a2a2c');
  (g.fillStyle = '#6b6357'), g.fillRect(0, Y(4.9), m * 0.8, m * 1.4), (g.fillStyle = '#2d2925'); for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) g.fillRect(m * (0.06 + 0.19 * x), Y(4.84 - 0.23 * y), m * 0.12, m * 0.15);
  (g.fillStyle = '#d2cfc9'), g.fillRect(m * 1.6, Y(4.9), m * 1.7, m * 1.85), (g.fillStyle = '#17181a'), g.beginPath(), g.arc(m * 2.3, Y(3.95), m * 0.42, 0, 7), g.fill();
  (g.fillStyle = '#8b8a87'), g.fillRect(m * 3.3, Y(4.9), m * 4.8, m * 1.85); for (const [x, a] of [[3.4, 1.95], [5.5, 0.85], [6.4, 0.85], [7.45, 0.6]]) (g.fillStyle = '#3a4146'), g.fillRect(m * x, Y(4.75), m * a, m * 1.35), (g.fillStyle = 'rgba(190,205,210,.14)'), g.fillRect(m * (x + 0.1), Y(4.7), m * a * 0.4, m * 1.25);
  (g.fillStyle = '#17181a'), g.fillRect(m * 1.6, Y(3.05), m * 6.5, m * 0.35), (g.fillStyle = '#c9c5bd'), g.fillRect(m * 1.55, Y(2.6), m * 1.7, m * 2.6), (g.fillStyle = '#1c1e20'), g.fillRect(m * 1.75, Y(2.3), m * 0.7, m * 2.3);
  const f = g.createLinearGradient(0, Y(2.6), 0, Y(1.2)); f.addColorStop(0, '#e9cf9a'), f.addColorStop(0.55, '#e2ad74'), f.addColorStop(1, '#8f7d5c'), (g.fillStyle = f), g.fillRect(m * 3.35, Y(2.6), m * 4.7, m * 1.4);
  const r = dice(31); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d9cdb8', '#a88d6c', '#c2a583'][k % 3]), g.fillRect(m * (3.4 + 4.4 * r()), Y(1.95 - 0.5 * r()), m * 0.2, m * 0.12);
  (g.fillStyle = '#33363a'), g.fillRect(m * 3.35, Y(1.2), m * 4.7, m * 1.2);
}
const WHITE = 0xeeeeec;
const newelRing = [[30.5, 29.2, 1], [28, 38.7, 0], [12.4, 33.1, 1], [15.4, 23.8, 0]];
const nW = front(newelRing[3], newelRing[2]);
const white = {
  name: 'kallirois-vouliagmenis newel', at: AT, seed: 283, levels: 5, gf: 5.5, fh: 3.35, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: newelRing,
  frames: { W: { wall: 2 }, B: { wall: 0 } },
  storeys: { 0: [[9.82, 'blind']], 2: [[nW.long, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.5, 0, 0x3a3a3b], ['B', 0, null, -0.8, 5.5, 0, WHITE]],
  panes: [
    ...[6.55, 9.65, 12.85, 15.75].map((y, k) => ['W', 3.5, 9.4, y, y + 2, 0.05, BIG, OFFICE, 6, k + 1]),
    ...[0, 1, 2, 3].map((k) => ['B', 1.5, 8.3, 6.4 + 3.35 * k, 8.1 + 3.35 * k, 0.05, BIG, OFFICE, 5, k + 1]),
  ],
  boxes: [
    ['W', 0, 0.45, -0.8, 5.5, 0, 0.3, 0xcfccc6], ['W', 0.45, 1.3, -0.8, 5.5, 0, 0.5, WHITE], ['W', 9.45, nW.long, -0.8, 5.5, 0, 0.5, WHITE], ['W', 1.3, 9.45, 4.95, 5.5, 0, 0.5, WHITE], ['W', 1.25, 9.5, 4.85, 4.95, 0, 0.62, 0x85837f],
    ['W', 3.3, 9.6, 14.95, 15.65, 0, 0.12, WHITE], ['W', 3.2, 9.6, 15.2, 15.3, 0.12, 0.8, 0xa9a9a6],
    ...[5.4, 7.4].map((u) => ['W', u, u + 0.14, 6.45, 18, 0.06, 0.2, 0x2b2d32]), ['W', 0, nW.long, 18.95, 19.3, -0.3, 0.05, WHITE],
  ],
  boards: [
    ['W', 1.32, 9.43, 0, 4.85, 0.06, 'foyer', 0.06], ['W', 1.2, 2.9, 12.9, 15.4, 0.05, 'newel'],
    ['W', 3.3, 9.6, 8.6, 9.6, 0.22, 'louvre'], ['W', 3.3, 9.6, 11.7, 12.75, 0.22, 'louvre'], ['W', 3.3, 9.6, 17.85, 18.9, 0.22, 'louvre'],
  ],
  pictures: { foyer: [690, 413, foyer], newel: [170, 250, newel], louvre: [300, 54, louvre] },
  street: [['orange', 'W', 3.5, 3, 0.9], ['orange', 'W', 8.6, 3, 0.75]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_30': { 9785: office, 284: bikes, 283: white } };
