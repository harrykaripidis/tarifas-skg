// Πανεπιστημίου with Ομήρου, measured on panoramas of April 2022 (Mapillary 840000216956292, 1096145327631040, 162517166147883, 361337829348959, 412158930284354, 512987313806449, 686621975719270,
// 1146237909283733, 682744669507091, 1598819503851837, 348445524017386, 4980441698690578, 390471552939866). The hoardings of the roadworks of that spring are left out. The Bank of Greece and the Catholic cathedral are models of their own:
// a portrait of the cathedral would stand inside its model, so there is only its garden here. What stands at the kerb is moved out to the kerb of the map, which has a wider pavement than the photographs.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-38, -354], BAND = 6, SHUTTER = 14;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
/** A strip of office windows whose glass reaches from y0 to y1: the picture of the shader has a lintel over it. */
const strip = (f, u0, u1, y0, y1, n, storey) => { const h = (y1 - y0) / 0.715, y = y0 - 0.035 * h; return [f, u0, u1, y, y + h, 0.03, BAND, 0, n, storey]; };
const slats = (back, line, step = 6) => (g, w, h) => { ground(g, w, h, back); for (let y = 0; y < h; y += step) (g.fillStyle = line), g.fillRect(0, y, w, step * 0.35); };
const scrawl = (g, pts, col, wide) => { g.strokeStyle = col, g.lineWidth = wide, g.lineCap = 'round', g.lineJoin = 'round', g.beginPath(), pts.forEach(([x, y], k) => (k ? g.quadraticCurveTo(pts[k - 1][0] + 6, y - 9, x, y) : g.moveTo(x, y))), g.stroke(); };

// --- Attica Bank: a grey block of the fifties, its balconies with balusters of concrete, an arcade along Ομήρου
const GREY = 0xb9aca0, SLAB = 0xa89a8d, BLUE = 0x27368c, NAVY = 0x232a63, G1 = 6.9, F1 = 2.97, y1 = (k) => G1 + F1 * k;
const PB = [[0.35, 3.05], [3.5, 6.35], [6.8, 9.65], [10.1, 12.95], [13.4, 15.6]], OB = row(9, (k) => [0.65 + 3.5 * k, 3.45 + 3.5 * k]), OUT = { P: [1, 2, 3], O: [1, 2, 5, 6] };
const ring1 = [[-1.2, 26.5, 0], [-25, 41.9, 2], [-23.3, 44.4, 2], [-26.5, 46.4, 0], [-36.9, 30.5, 1], [-10.4, 13.2, 1]];
const all = (f) => [['P', PB, 16.17], ['O', OB, 31.65]].flatMap(([s, bays, l]) => bays.flatMap(([a, z], i) => row(7, (k) => f(s, a, z, k, k === 0 || (k > 1 && k < 6 && OUT[s].includes(i)))).flat()));
const logo = (g, x, y, s) => {
  (g.fillStyle = '#e9e6da'), g.beginPath(), g.roundRect(x, y, s * 1.15, s, s * 0.12), g.fill();
  (g.fillStyle = '#27368c'), g.beginPath(), g.moveTo(x + s * 0.12, y + s * 0.9), g.lineTo(x + s * 0.62, y + s * 0.1), g.lineTo(x + s * 0.8, y + s * 0.1), g.lineTo(x + s * 0.32, y + s * 0.9), g.fill(), g.fillRect(x + s * 0.86, y + s * 0.1, s * 0.15, s * 0.8), g.fillRect(x + s * 0.4, y + s * 0.68, s * 0.5, s * 0.13);
};
const attica = {
  name: 'panepistimiou-omirou attica', at: AT, seed: 28318, levels: 8, gf: G1, fh: F1, back: 0, first: 9, style: 5, paint: GREY, ring: ring1,
  frames: { P: { wall: 5 }, O: { wall: 4 }, in: { wall: 4, from: [0, -2.75], to: [31.6, -2.75] }, end: { wall: 4, from: [31.55, -2.75], to: [31.55, 0] } },
  storeys: blind(ring1, 4, 5),
  plain: [['P', 0, 13.3, -0.8, G1, 0, GREY], ['P', 13.3, null, 5.9, G1, 0, GREY], ['O', 0, null, 5.9, G1, 0, GREY], ['in', 0, null, -0.8, 6, 0, 0x8d8278], ['end', 0, null, -0.8, 6, 0, 0x8d8278]],
  panes: [
    ...all((s, a, z, k, out) => [strip(s, a, z, y1(k) + (out ? 0.1 : 1.05), y1(k) + 2.45, 1, k + 1)]),
    ...PB.slice(0, 4).map(([a, z]) => ['P', a, z, 4.5, 6.3, 0.04, BIG, OFFICE]), ['P', 3.55, 5.1, 0, 2.95, 0.05, DOOR],
    ...OB.map(([a, z]) => ['in', a, z, 4.2, 5.85, 0.04, BIG, OFFICE]), ['in', 11.2, 13.9, 0, 3.1, 0.04, BIG, SMALL], ['in', 18.2, 20.9, 0, 3.1, 0.04, DOOR, 0, 2], ['in', 25.2, 27.9, 0, 3.1, 0.04, SHUTTER, 0, 1],
  ],
  boxes: [
    ...all((s, a, z, k, out) => (out
      ? [[s, a - 0.15, z + 0.15, y1(k) - 0.16, y1(k) + 0.04, 0, 1.02, SLAB], [s, a - 0.15, z + 0.15, y1(k) + 0.88, y1(k) + 1, 0.82, 1.02, SLAB], ...[a - 0.15, z].map((u) => [s, u, u + 0.15, y1(k), y1(k) + 0.9, 0.84, 1, SLAB])]
      : [[s, a, z, y1(k) + 0.05, y1(k) + 1, 0, 0.13, 0xae9f93], [s, a, z, y1(k) + 1, y1(k) + 1.08, 0, 0.2, SLAB]])),
    // the pillars, from the pavement to the roof
    ...[0.02, 3.05, 6.35, 9.65, 12.95, 15.6].map((u, k) => ['P', u, u + [0.33, 0.45, 0.45, 0.45, 0.45, 0.55][k], k === 5 ? 5.9 : -0.7, 27.7, 0, 0.22, 0xc4b6a9]), ...row(10, (k) => ['O', Math.max(0.02, 3.5 * k - 0.05), Math.min(31.6, 3.5 * k + 0.65), 5.9, 27.7, 0, 0.22, 0xb3a598]),
    ...row(10, (k) => ['O', Math.max(0.02, 3.5 * k - 0.05), Math.min(31.6, 3.5 * k + 0.65), -0.7, 5.95, -0.6, 0.02, k ? 0xa59a8f : 0xc9bdb0]),
    ['P', -0.05, 16.2, 27.3, 27.75, 0, 0.75, SLAB], ['O', -0.05, 31.6, 27.3, 27.75, 0, 0.75, SLAB],
    ['P', 0.1, 13.3, 3.35, 4.35, 0, 0.5, BLUE], ['P', 0.15, 13.25, 2.98, 3.3, 0, 0.72, NAVY], ['in', 0.2, 10.4, 3.35, 4.35, 0, 0.3, BLUE],
    ['P', 5.25, 6.3, 0, 2.95, 0, 0.12, BLUE], ['P', 9.55, 10.2, -0.7, 3, 0, 0.1, 0xb9ada1], ['in', 7.2, 7.9, -0.7, 3.35, 0, 0.1, 0xb9ada1],
  ],
  rails: [['P', 0, 10.5, 0, 0.95, 8.9, 'bars', 0x5d4c44], ...all((s, a, z, k, out) => (out ? [[s, a - 0.1, z + 0.1, y1(k) + 0.04, 0.86, 0.95, 'bars', 0xb7a99b], [s, a - 0.05, z + 0.15, y1(k) + 0.04, 0.86, 0.9, 'bars', 0x9c8f83]] : []))],
  floors: [['O', [[0, 0], [31.6, 0], [31.6, -2.75], [0, -2.75]], 5.92, false, 0x8b8076]],
  boards: [
    ['P', 0.3, 6.5, 3.4, 4.3, 0.52, 'attica', 0.5], ['P', 6.9, 13.1, 3.4, 4.3, 0.52, 'attica', 0.5], ['in', 0.4, 6.6, 3.4, 4.3, 0.32, 'attica', 0.4],
    ['P', 0.4, 3.05, 0, 2.95, 0.05, 'shutter'], ['P', 6.6, 9.6, 0, 2.95, 0.05, 'tagged'], ['P', 10.2, 13, 0, 2.95, 0.05, 'shutter'], ['P', 5.3, 6.25, 0.1, 2.9, 0.14, 'atm', 0.4],
    ['in', 0.4, 3.5, 0.3, 3.3, 0.05, 'shutter'], ['in', 3.6, 7.1, 0.3, 3.3, 0.05, 'shutter'], ['in', 7.9, 10.4, 0, 3.3, 0.05, 'shutter'], ['O', 0.08, 0.58, 0.6, 2.4, 0.04, 'column'], ['O', 10.52, 11.08, 0.5, 2.3, 0.04, 'column'],
  ],
  pictures: {
    attica: [560, 82, (g, w, h) => { ground(g, w, h, '#27368c'); logo(g, 12, 8, 66); g.font = '700 58px "Helvetica Neue", Arial, sans-serif', (g.fillStyle = '#f1f1ee'), (g.textAlign = 'left'), (g.textBaseline = 'middle'), g.fillText('attica', 112, 43, 160), (g.font = '400 58px "Helvetica Neue", Arial, sans-serif'), g.fillText('bank', 284, 43, 150); }],
    shutter: [150, 150, slats('#2c3482', '#1d2358', 7)],
    tagged: [170, 166, (g, w, h) => { slats('#2c3482', '#1d2358', 7)(g, w, h); scrawl(g, [[62, 120], [78, 56], [98, 118]], '#7e6fc0', 4), scrawl(g, [[60, 92], [104, 88]], '#7e6fc0', 4); }],
    atm: [90, 260, (g, w, h) => { ground(g, w, h, '#27368c'); logo(g, 8, 12, 16), says(g, 'attica bank', 60, 21, 54, 'plain', 11, '#f1f1ee'); (g.fillStyle = '#c9ccd0'), g.fillRect(12, 60, 66, 110), (g.fillStyle = '#17324a'), g.fillRect(22, 70, 46, 36), (g.fillStyle = '#6b7076'), g.fillRect(20, 118, 50, 14), g.fillRect(12, 150, 66, 8); }],
    column: [56, 190, (g, w, h) => { ground(g, w, h, '#b5a99d'); scrawl(g, [[14, 40], [36, 60], [18, 82], [40, 104], [22, 130], [38, 156]], '#2c2725', 6); }],
  },
  street: [['clear', 'P', 0.3, 8.4, 2, 'tree'], ['cabinet', 'P', 12, 0.7], ['orange', 'O', 6.6, 2, 1.4], ['orange', 'O', 12.5, 2, 1.5], ['orange', 'O', 26.1, 2, 1.3]],
  glows: [['P', 4.5, 1.2, 3.2, 1.3, 1.6, 2.6]],
};

// --- Aegean College: long bands of concrete, a canopy, an open hall with a wooden ceiling
const PINK = 0xc9beb6, G2 = 6.3, F2 = 3.05, ring2 = [[-1.2, 26.5, 1], [3.8, 34.1, 0], [-16.8, 47.4, 2], [-21.8, 39.8, 0]];
const college = {
  name: 'panepistimiou-omirou college', at: AT, seed: 28295, levels: 8, gf: G2, fh: F2, back: 0, first: 9, style: 5, paint: PINK, ring: ring2, frames: { P: { wall: 0 } }, storeys: blind(ring2, 0),
  plain: [['P', 0, null, -0.8, G2, 0, 0x8d8783]],
  panes: row(7, (k) => strip('P', 0.15, 8.95, G2 + F2 * k + 0.1, G2 + F2 * k + 1.75, 2, k + 1)),
  boxes: [
    ...row(7, (k) => [['P', 0.05, 9.05, G2 + F2 * k + 1.75, G2 + F2 * k + 2.2, 0, 0.55, 0xbdb2aa], ['P', 0, 9.09, G2 + F2 * k + 2.2, G2 + F2 * (k + 1), 0, 0.95, PINK], ['P', 6, 7.5, G2 + F2 * k + 2.25, G2 + F2 * (k + 1) - 0.02, 0.95, 0.99, k % 2 ? 0x6e7489 : 0x4e567c]]).flat(),
    ['P', -0.02, 9.1, 4.95, 6.2, 0, 2.2, 0xc3c2c8], ['P', -0.02, 9.1, 4.75, 4.95, 0, 2.2, 0x4a4b52], ['P', 1.45, 7.65, 4.2, 4.75, 0, 0.2, 0xb5a294],
    ...[[0, 1.45], [7.65, 9.07]].flatMap(([a, z]) => [['P', a, z, -0.7, 4.75, 0, 0.3, 0x928c89], ...[1.1, 2.25, 3.4].map((y) => ['P', a, z, y, y + 0.05, 0.3, 0.315, 0x5b5754])]), ...[1.45, 7.45].map((u) => ['P', u, u + 0.2, -0.7, 4.2, 0, 0.32, 0xb5a294]),
  ],
  boards: [['P', 3.4, 8.2, 5.1, 6.1, 2.22, 'aegean', 0.35], ['P', 1.65, 7.45, 0, 4.2, 0.05, 'hall', 0.35]],
  pictures: {
    aegean: [540, 112, (g, w, h) => {
      ground(g, w, h, '#c3c2c8'); g.textBaseline = 'middle', (g.textAlign = 'left');
      for (const [d, a, c] of [[4, '#7d7c88', '#7d7c88'], [0, '#2f3fa8', '#c5202f']]) says(g, 'Aegean', 130 + d, 44 + d, 230, 'soft', 70, a), says(g, 'College', 386 + d, 44 + d, 250, 'soft', 70, c);
      says(g, 'OMIROS EDUCATIONAL GROUP', 340, 96, 380, 'plain', 24, '#2f3fa8');
    }],
    hall: [406, 294, (g, w, h) => {
      ground(g, w, h, '#2a2422');
      (g.fillStyle = '#a4502a'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.83, h * 0.24), g.lineTo(w * 0.17, h * 0.24), g.fill(); g.strokeStyle = 'rgba(70,26,12,.5)', g.lineWidth = 1.5; for (let k = 1; k < 12; k++) g.beginPath(), g.moveTo((w * k) / 12, 0), g.lineTo(w * (0.17 + 0.055 * k), h * 0.24), g.stroke();
      (g.fillStyle = '#b8a99c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.17, h * 0.24), g.lineTo(w * 0.17, h * 0.84), g.lineTo(0, h), g.fill(), (g.fillStyle = '#a3968b'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w * 0.83, h * 0.24), g.lineTo(w * 0.83, h * 0.84), g.lineTo(w, h), g.fill();
      (g.fillStyle = '#6a5a52'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.17, h * 0.84), g.lineTo(w * 0.83, h * 0.84), g.lineTo(w, h), g.fill();
      (g.fillStyle = '#4c5552'), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.53); g.strokeStyle = '#7c2f22', g.lineWidth = 5, g.strokeRect(w * 0.42, h * 0.42, w * 0.18, h * 0.41); (g.fillStyle = '#1d2222'), g.fillRect(w * 0.44, h * 0.45, w * 0.14, h * 0.36), (g.fillStyle = '#1e9a63'), g.fillRect(w * 0.66, h * 0.42, w * 0.08, h * 0.26);
      for (const [x, y, r] of [[0.36, 0.42, 22], [0.44, 0.35, 17], [0.55, 0.43, 19]]) (g.fillStyle = '#ffd68a'), g.beginPath(), g.ellipse(w * x, h * y, r, 5, 0, 0, 7), g.fill();
      for (const x of [0.25, 0.42, 0.6, 0.76]) (g.fillStyle = '#fff1cc'), g.beginPath(), g.arc(w * x, h * 0.15, 3, 0, 7), g.fill();
      for (const x of [0.24, 0.3, 0.68, 0.75]) (g.fillStyle = '#5b2c20'), g.fillRect(w * x, h * 0.72, 16, 5), g.fillRect(w * x + 6, h * 0.73, 4, h * 0.1);
    }],
  },
  rails: [['P', 4.2, 9.05, 0, 0.95, 8.9, 'bars', 0x5d4c44]],
  hedges: [['P', 1.7, 3.9, 8, 0.8]],
  street: [['clear', 'P', 0.1, 8.5, 2, 'tree'], ['clear', 'P', 9.6, 8.4, 2, 'tree'], ['plane', 'P', 2.1, 8.3, 1.2], ['cabinet', 'P', 0.9, 8.2], ['cabinet', 'P', 8.2, 0.7]],
  glows: [['P', 4.5, 1.5, 3.8, 2.5, 1.9, 1.2]],
};

// --- ΙΕΚ ΟΜΗΡΟΣ over the Optima bank, in an ochre house
const EARTH = 0xc49c78, PLUM = 0x4b2b52, ring3 = [[-19.8, 49.3, 0], [3.8, 34.1, 1], [8.7, 41.7, 0], [-11.7, 54.9, 2], [-14.2, 51.2, 2], [-17.3, 53.2, 2]];
const omiros = {
  name: 'panepistimiou-omirou omiros', at: AT, seed: 28309, levels: 8, gf: 6.2, fh: 3.06, back: 0, first: 9, style: 5, paint: EARTH, ring: ring3, frames: { P: { wall: 1 } }, storeys: blind(ring3, 1), hedges: [['P', 2, 9, 8, 0.8]],
  plain: [['P', 0, null, -0.8, 6.2, 0, 0xd2ccc4]],
  panes: [...row(7, (k) => [strip('P', 1.1, 4.6, 7.2 + 3.06 * k, 8.65 + 3.06 * k, 1, k + 1), strip('P', 5.1, 8.3, 7.2 + 3.06 * k, 8.65 + 3.06 * k, 1, k + 1)]).flat(), ['P', 1, 2.7, 0, 2.7, 0.04, DOOR, 0, 1], ['P', 5.6, 8.6, 0, 2.7, 0.04, SHUTTER, 0, 1]],
  boxes: [
    ...row(7, (k) => ['P', 0.9, 8.5, 7 + 3.06 * k, 7.12 + 3.06 * k, 0, 0.2, 0xb08a68]), ...row(7, (k) => ['P', 0.9, 8.5, 8.75 + 3.06 * k, 8.9 + 3.06 * k, 0, 0.25, 0xb08a68]), ['P', 4.65, 5.05, 6.9, 28, 0, 0.12, EARTH], ['P', 0.15, 0.3, 6.2, 27.6, 0, 0.15, 0x8b7660],
    ['P', 0.3, 9, 4.45, 5.7, 0, 2, PLUM], ['P', 0.3, 9, 4.3, 4.45, 0, 1.95, 0xd8d5d0], ['P', 2.1, 8.9, 5.72, 7.15, 0, 0.7, 0xc9c8cc], ['P', 2.9, 8.95, 2.75, 3.45, 0, 0.3, PLUM], ['P', 1, 2.7, 2.75, 4.1, 0, 0.15, 0xc9c5be], ['P', 0.3, 0.95, -0.7, 4.3, 0, 0.4, 0xd8d3cb], ['P', 3, 4.4, -0.7, 2.75, 0, 0.1, PLUM],
  ],
  boards: [['P', 2.3, 8.7, 5.85, 7.05, 0.72, 'iek', 0.3], ['P', 4.2, 7.4, 4.6, 5.6, 2.02, 'optima', 0.45], ['P', 5, 7, 2.82, 3.4, 0.32, 'small', 0.45], ['P', 3.25, 4.2, 0.1, 2.5, 0.12, 'cash', 0.4]],
  pictures: {
    iek: [570, 106, (g, w, h) => { ground(g, w, h, '#c9c8cc'); for (const [d, a, c] of [[5, '#85848f', '#85848f'], [0, '#30409f', '#c4202c']]) says(g, 'ΙΕΚ', 90 + d, 53 + d, 130, 'fat', 78, a), says(g, 'ΟΜΗΡΟΣ', 368 + d, 53 + d, 380, 'slab', 82, c); }],
    optima: [300, 94, (g, w, h) => { ground(g, w, h, '#4b2b52'); says(g, 'Optima', 140, 40, 220, 'round', 60, '#ee8a35'), says(g, 'bank', 214, 78, 80, 'round', 26, '#ee8a35'); }],
    small: plate(190, 54, '#4b2b52', [['Optima', 0.54, 'round', 44, '#ee8a35']]),
    cash: [80, 200, (g, w, h) => { ground(g, w, h, '#4b2b52'); (g.fillStyle = '#ea7a26'), g.beginPath(), g.moveTo(6, 30), g.lineTo(40, 30), g.lineTo(28, h), g.lineTo(6, h), g.fill(), g.fillRect(6, 150, 68, 50); (g.fillStyle = '#c9ccd0'), g.fillRect(26, 70, 46, 74), (g.fillStyle = '#1b2f45'), g.fillRect(32, 78, 34, 26), (g.fillStyle = '#5f646a'), g.fillRect(32, 114, 34, 9); }],
  },
};

// --- the marble bank of the thirties, closed, its brown shutters down
const MARBLE = 0xd8d1c8, STONE = 0x9c9693, ring4 = [[25.2, 8.6, 1], [15.5, -6, 1], [40.9, -22.8, 0], [50.6, -8.2, 0]];
const PC = [3.3, 8.76, 14.2], OC = [4.1, 8.65, 13.2, 17.75, 22.3, 26.85], rows = [[6.1, 8], [9.7, 11.6], [13, 14.8], [16.5, 18]];
const each = (f) => [...PC.map((c, i) => f('P', c, i)), ...OC.map((c, i) => f('O', c, i))].flat(), tall = (s, i, r) => s === 'O' && i < 3 && (r === 1 || r === 2);
const frame = (s, a, z, y0, y1) => [[s, a - 0.22, a, y0 - 0.1, y1 + 0.22, 0, 0.16, 0xe6e0d7], [s, z, z + 0.22, y0 - 0.1, y1 + 0.22, 0, 0.16, 0xe6e0d7], [s, a, z, y1, y1 + 0.22, 0, 0.16, 0xe6e0d7], [s, a - 0.32, z + 0.32, y0 - 0.22, y0 - 0.04, 0, 0.26, 0xe6e0d7]];
const marble = {
  name: 'panepistimiou-omirou marble', at: AT, seed: 30379, levels: 5, gf: 5.4, fh: 3.7, back: 0, first: 9, style: 5, paint: MARBLE, ring: ring4, frames: { P: { wall: 0 }, O: { wall: 1 }, bank: { wall: 0, from: [-8.7, 32.4], to: [-83, 32.4] }, garden: { wall: 0, from: [-44.2, -8.8], to: [-13.4, -8.8] } }, storeys: blind(ring4, 0, 1),
  plain: [['P', 0, null, -0.8, 5.4, 0, STONE], ['O', 0, null, -0.8, 5.4, 0, STONE]],
  panes: OC.slice(0, 3).map((c) => ['O', c - 1.02, c + 1.02, 9.75, 14.85, 0.03, 12, 0, 1, 2]),
  boxes: [
    ...each((s, c, i) => rows.flatMap(([a, z], r) => (tall(s, i, r) ? (r === 1 ? frame(s, c - 0.9, c + 0.9, 9.7, 14.8) : []) : frame(s, c - 0.88, c + 0.88, a, z)))),
    ...each((s, c, i) => (s === 'P' && i === 1 ? [] : [[s, c - 0.9, c + 0.9, 8.95, 9.55, 0, 0.12, 0xe6e0d7]])),
    // pilasters over three storeys
    ...[['P', 0.02, 1.5], ['P', 5.4, 6.6], ['P', 10.9, 12.1], ['P', 16, 17.5], ...[0.02, 5.75, 10.3, 14.85, 19.4, 23.95, 29].map((u, k) => ['O', u, u + (k ? (k === 6 ? 1.43 : 1.2) : 1.5)])].flatMap(([s, a, z]) => [[s, a, z, 5.6, 18.4, 0, 0.32, 0xe0d9d0], [s, a - 0.02, z + 0.02, 18.4, 18.95, 0, 0.42, 0xb7afa5]]),
    ...[['P', 17.53], ['O', 30.45]].flatMap(([s, l]) => [[s, 0, l, 4.95, 5.6, 0, 0.42, MARBLE], [s, 0, l, 18.95, 19.7, 0, 0.45, MARBLE], [s, -0.02, l, 19.7, 20.05, 0, 1.3, 0xb7afa5], [s, -0.02, l, 20.05, 20.5, 0, 1.5, MARBLE], [s, 0, l, -0.7, 0.85, 0, 0.14, 0x89827f], ...[1.55, 2.3, 3.05, 3.8, 4.5].map((y) => [s, 0, l, y, y + 0.06, 0, 0.02, 0x6d6765])]),
    ...row(22, (k) => ['P', 0.15 + k * 0.8, 0.45 + k * 0.8, 19.5, 19.7, 0.45, 1.2, 0x99918a]), ...row(38, (k) => ['O', 0.15 + k * 0.8, 0.45 + k * 0.8, 19.5, 19.7, 0.45, 1.2, 0x99918a]),
    ...[3.3, 14.2].flatMap((c) => frame('P', c - 0.95, c + 0.95, 1.5, 3.9)), ...[1, 3, 4, 5].flatMap((i) => frame('O', OC[i] - 0.85, OC[i] + 0.85, 1.4, 3.7)),
    // the portal with its two columns, and the balcony over it
    ['P', 6.7, 10.85, -0.7, 0.2, 0, 1.3, 0xb7afa5], ...[6.7, 10.2].flatMap((u) => [['P', u - 0.1, u + 0.72, 3.9, 4.25, 0.25, 1.05, 0xddd6cc]]), ['P', 6.5, 11, 4.25, 4.95, 0, 1.05, MARBLE], ['P', 7, 10.55, 8.6, 8.9, 0, 1.25, MARBLE],
    ...[0, 2].flatMap((i) => [['O', OC[i] - 1.35, OC[i] - 1.05, -0.7, 4.3, 0, 0.25, 0xd8d1c8], ['O', OC[i] + 1.05, OC[i] + 1.35, -0.7, 4.3, 0, 0.25, 0xd8d1c8], ['O', OC[i] - 1.45, OC[i] + 1.45, 4.3, 4.6, 0, 0.4, 0xd8d1c8], ['O', OC[i] - 1.5, OC[i] + 1.5, -0.7, 0.15, 0, 0.8, 0xc3bbb1]]),
  ],
  boards: [
    ...each((s, c, i) => rows.flatMap(([a, z], r) => (tall(s, i, r) ? [] : [[s, c - 0.88, c + 0.88, a, z, 0.05, 'blinds']]))), ...each((s, c, i) => (s === 'P' && i === 1 ? [] : [[s, c - 0.88, c + 0.88, 8.97, 9.53, 0.14, 'lattice']])), ['P', 7, 10.55, 8.9, 9.7, 1.24, 'lattice'],
    ...[3.3, 14.2].map((c) => ['P', c - 0.95, c + 0.95, 1.5, 3.9, 0.05, 'blinds']), ...[1, 3, 4, 5].map((i) => ['O', OC[i] - 0.85, OC[i] + 0.85, 1.4, 3.7, 0.05, i === 4 ? 'sprayed' : 'blinds']), ...[0, 2].map((i) => ['O', OC[i] - 1.05, OC[i] + 1.05, 0.15, 4.3, 0.05, 'gate']), ['P', 7.35, 10.2, 0.2, 4.25, 0.05, 'dark'], ['O', 5.6, 7.5, 0.95, 1.9, 0.05, 'tag'], ['O', 29.3, 29.95, 2.65, 3, 0.05, 'odos'],
  ],
  rounds: [6.7, 10.2].map((u) => ['P', u + 0.31, 0.65, 0.31, 0.2, 3.9, 0xcfc7bd]),
  rails: [['P', 6.6, 10.95, -0.1, 3.1, 1.36, 'bars', 0xb4b5b3]],
  // the palms stand before the Bank of Greece, whose model has no street of its own
  street: [['clear', 'bank', 5.8, 9, 2.5, 'tree'], ['clear', 'bank', 34.3, 9.2, 2.5, 'tree'], ['plane', 'P', 8, 8.6, 1.2], ['bollard', 'P', 2.6, 9], ['palm', 'bank', 6.9, 7.5, 1.1], ['palm', 'bank', 22.4, 7.5, 1], ...row(8, (k) => ['bush', 'garden', 2 + 3.6 * k, 0.6, k % 3 ? 1 : 1.4])],

  pictures: {
    odos: plate(84, 46, '#1f56a8', [['ΟΔΟΣ', 0.3, 'plain', 13, '#f1f3f5'], ['ΟΜΗΡΟΥ', 0.68, 'plain', 17, '#f1f3f5']]),
    blinds: [88, 96, slats('#6d4a39', '#4b3025', 5)],
    sprayed: [88, 96, (g, w, h) => { slats('#6d4a39', '#4b3025', 5)(g, w, h); scrawl(g, [[12, 70], [26, 40], [36, 72], [52, 44], [60, 74], [78, 50]], '#c9bfb2', 4); }],
    lattice: [176, 56, (g, w, h) => { ground(g, w, h, '#6f675f'); g.strokeStyle = '#e6e0d7', g.lineWidth = 5; for (let x = 14; x < w; x += 37) g.beginPath(), g.arc(x + 5, h / 2, 20, 0, 7), g.moveTo(x - 12, 6), g.lineTo(x + 22, h - 6), g.moveTo(x + 22, 6), g.lineTo(x - 12, h - 6), g.stroke(); g.strokeRect(2, 2, w - 4, h - 4); }],
    gate: [140, 276, (g, w, h) => { ground(g, w, h, '#77797a'); g.strokeStyle = '#c9ccca', g.lineWidth = 3; for (let y = 14; y < h; y += 26) for (let x = 14; x < w; x += 28) g.beginPath(), g.arc(x, y, 7, 0, 7), g.moveTo(x - 14, y - 13), g.lineTo(x + 14, y + 13), g.moveTo(x + 14, y - 13), g.lineTo(x - 14, y + 13), g.stroke(); (g.fillStyle = '#d2d4d1'), g.fillRect(w / 2 - 4, 0, 8, h); }],
    dark: [120, 170, (g, w, h) => { ground(g, w, h, '#332c28'); (g.fillStyle = '#4d3428'), g.fillRect(18, 40, w - 36, h - 40), (g.fillStyle = '#241c18'), g.fillRect(w / 2 - 2, 40, 4, h - 40); }],
    tag: [160, 80, (g, w, h) => { ground(g, w, h, '#9c9693'); scrawl(g, [[10, 50], [30, 20], [44, 56], [66, 24], [70, 58], [96, 30], [104, 56], [140, 34]], '#3c3a3c', 5); }],
  },
};

// --- the white offices next to it on Πανεπιστημίου, over shops that stand empty but for the bakery that is coming
const PLASTER = 0xcfccc8, SOOT = 0x3a3533, G5 = 5.4, F5 = 3.1, ring5 = [[33, 20.2, 1], [25.2, 8.6, 0], [46.4, -5.4, 2], [54.2, 6.2, 0]], WIN = [[0.35, 3.1, 1], [3.75, 9.9, 2], [10.6, 13.6, 1]];
const offices = {
  name: 'panepistimiou-omirou offices', at: AT, seed: 30376, levels: 8, gf: G5, fh: F5, back: 0, first: 9, style: 5, paint: PLASTER, ring: ring5, frames: { P: { wall: 0 } }, storeys: blind(ring5, 0),
  plain: [['P', 0, null, -0.8, G5, 0, SOOT]],
  panes: [...row(6, (k) => WIN.map(([a, z, n]) => strip('P', a, z, G5 + F5 * k + 0.95, G5 + F5 * k + 2.75, n, k + 1))).flat(), ['P', 0.5, 3.2, 2.3, 3.6, 0.04, BIG, CAFE], ['P', 4, 6.8, 0.8, 3.7, 0.04, BIG, SMALL], ['P', 7.3, 10.2, 0, 3.7, 0.04, SHUTTER, 0, 1], ['P', 10.3, 13.3, 0, 3.7, 0.04, SHUTTER, 0, 1]],
  boxes: [
    ...row(8, (k) => ['P', 0, 13.95, G5 + F5 * k - 0.15, G5 + F5 * k + 0.2, 0, 0.18, PLASTER]), ...[0.02, 3.3, 10.05, 13.65].map((u) => ['P', u, u + 0.3, G5, 27.1, 0, 0.3, 0xdad7d2]),
    ...row(6, (k) => [['P', 3.7, 10, G5 + F5 * k + 0.72, G5 + F5 * k + 0.9, 0, 0.75, 0x5a3f38], ...[4.1, 5.6, 7.4, 8.9].filter((_, j) => (j + k) % 3).map((u) => ['P', u, u + 0.85, G5 + F5 * k + 0.2, G5 + F5 * k + 0.72, 0.1, 0.55, 0xcac6bd])]).flat(),
    ['P', 0.4, 13.6, G5 + F5 * 6 + 1, 26.9, 0, 0.04, 0x8d8a87], ['P', 0, 13.95, 27, 27.35, 0, 0.5, 0x4b443f],
    ['P', -0.05, 13.95, 4.95, 5.3, 0, 1.9, 0x6b6460], ['P', 0, 13.95, 4.85, 4.95, 0, 1.9, 0x3d3836], ['P', 0.2, 6.9, 3.75, 4.6, 0, 0.35, 0x6e6864], ['P', 7.1, 13.5, 3.75, 4.6, 0, 0.35, 0x827d78], ['P', 0.4, 3.4, -0.6, 2.2, 0, 0.5, 0xdadcd6], ['P', 3.9, 6.9, -0.6, 1.9, 0, 0.45, 0x9b98a3],
  ],
  street: [['clear', 'P', 9.2, 8.7, 2, 'tree'], ['plane', 'P', 5.3, 8.6, 1.1]],
  boards: [['P', 0.45, 3.35, 0.2, 2.1, 0.52, 'gregory']],
  pictures: { gregory: [310, 204, (g, w, h) => { ground(g, w, h, '#dadcd6'); (g.fillStyle = 'rgba(120,140,100,.25)'); for (let y = 8; y < h; y += 12) for (let x = 8 + (y % 24); x < w; x += 24) g.fillRect(x, y, 3, 3); g.save(), g.translate(w / 2, h * 0.52), g.rotate(-0.09), says(g, 'Γρηγόρης', 0, 0, 250, 'brush', 78, '#4f9c2e'), g.restore(); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 28318: attica, 28295: college, 28309: omiros, 30379: marble }, '18_25': { 30376: offices } };
