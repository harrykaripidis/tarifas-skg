// Μεγαλουπόλεως with Οιχαλίας. Measured on Mapillary 1203980060383639, 1912308385638539, 625778635538943, 5341813662571853, 3179662475627911 (April 2022), 114770890985610, 3172990472942971, 1562220114142001 and 129150386334651 (February 2022).
// The photos are placed up to 4 m off, so the fronts were fitted between the corners that can be seen, not read off by the metre.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1388, -2101];
const glass = (g, x, y, w, h, a = '#46524f', b = '#171c1e') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, h, col, wide, n) => { (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h); for (let k = 1; k <= n; k++) g.lineTo(x + (w * k) / n, y + (k % 2 ? h * 0.08 * (k % 3) : h * (0.75 + 0.12 * (k % 3)))); g.stroke(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const RED = 0xa8382f, BAND = '#7d1f24';
/** A bay of the funeral office: slats above, the band with words, dark glass with a curtain, a panel at the foot. */
const bay = (band, foot, slats) => (g, w, h) => {
  ground(g, w, h, '#c9a676'), glass(g, 8, h * 0.4, w - 16, h * 0.36, '#4b4a48', '#1b1819');
  if (slats) { (g.fillStyle = '#3a1c1a'), g.fillRect(8, 6, w - 16, h * 0.23), (g.fillStyle = '#b98d5c'); for (let x = 14; x < w - 12; x += 19) g.fillRect(x, 6, 7, h * 0.23); }
  else { (g.fillStyle = '#2d1517'), g.fillRect(8, h * 0.25, w - 16, h * 0.51), (g.fillStyle = '#47211f'); for (let x = 12; x < w - 14; x += 22) g.fillRect(x, h * 0.25, 9, h * 0.51); (g.fillStyle = '#a8382f'), g.fillRect(0, 0, w, h * 0.25); }
  (g.fillStyle = '#c9a676'), g.fillRect(w * 0.49, h * 0.4, 7, h * 0.36);
  (g.fillStyle = BAND), g.fillRect(0, h * (slats ? 0.25 : 0.06), w, h * 0.14), g.fillRect(0, h * 0.77, w, h * 0.17);
  band.forEach((t, k) => says(g, t, w / 2, h * ((slats ? 0.25 : 0.06) + 0.04 + 0.062 * k), w * 0.92, 'plain', h * 0.052, '#efe6df'));
  says(g, foot, w / 2, h * 0.856, w * 0.9, 'plain', h * 0.11, '#f5f0ea');
  if (slats) (g.fillStyle = '#a9c9a4'), g.fillRect(w * 0.68, h * 0.52, w * 0.15, h * 0.17);
};
function lifts(g, w, h) {
  ground(g, w, h, '#dcc68c'), (g.fillStyle = '#b9a266'); for (let x = 5; x < w; x += 11) g.fillRect(x, 0, 2, h);
  glass(g, w * 0.13, h * 0.32, w * 0.5, h * 0.66, '#7f9a92', '#2c3936'), glass(g, w * 0.65, h * 0.32, w * 0.2, h * 0.66, '#8a5a35', '#3a261a');
  (g.strokeStyle = '#e8e4da'), (g.lineWidth = 6), g.strokeRect(w * 0.13, h * 0.32, w * 0.72, h * 0.67), says(g, 'ΑΝΕΛΚΥΣΤΗΡΕΣ', w * 0.38, h * 0.55, w * 0.42, 'plain', h * 0.075, '#b8323a');
}
const PINK = 0xdba395, SLAB = 0xd8cfbf;
const office = {
  name: 'megaloupoleos-oichalias office', at: AT, seed: 6197, levels: 1, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: RED, slab: [0.2, 0x8c2a26],
  ring: [[1, -20.2, 1], [-2.5, -6.4, 1], [-16.8, -10, 0], [-13.3, -23.8, 0]],
  frames: { E: { wall: 0 }, N: { wall: 1 }, flagS: { wall: 0, from: [0.7, 0.15], to: [0.7, 1.25] }, flagN: { wall: 0, from: [0.86, 1.25], to: [0.86, 0.15] } },
  storeys: {},
  plain: [['E', 0, 6.8, -0.8, 5, 0, RED], ['E', 6.8, 13.2, -0.8, 3.9, 0, 0xdcc68c], ['E', 13.2, null, -0.8, 3.9, 0, 0x2f8a72], ['E', 6.8, null, 3.9, 5, 0, PINK], ['N', 0, null, -0.8, 5, 0, RED]],
  panes: [...[0, 1].flatMap((k) => [8, 11].map((u) => ['E', u, u + 1.6, 4.15 + 2.9 * k, 6.3 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1]))],
  boxes: [
    ['E', 7, 14.18, 5, 9.6, -14.7, 0, PINK], ['E', 7, 14.18, 9.6, 9.8, -14.7, 0.15, SLAB],
    ['N', 0, 14.77, 4.55, 5.1, 0, 1, 0xa3302b], ['E', -1, 6.9, 4.56, 5.09, 0, 1, 0xa3302b],
    ['N', 14.15, 14.77, -0.8, 4.55, 0, 0.18, 0xb2402f], ['N', 9.9, 10.6, -0.8, 4.55, 0, 0.18, 0xb2402f], ['N', 5.6, 6.2, -0.8, 4.55, 0, 0.18, 0xb2402f], ['E', 0, 0.6, -0.8, 4.55, 0, 0.18, 0xb2402f], ['E', 6.2, 6.8, -0.8, 4.55, 0, 0.18, 0xb2402f],
    ['E', 0.72, 0.84, 2.95, 3.85, 0.1, 1.27, 0xe6e2dc],
    ...[0, 1].map((k) => ['E', 7.3, 13.9, 3.9 + 2.9 * k, 4.12 + 2.9 * k, 0, 1.1, SLAB]),
  ],
  rails: [0, 1].map((k) => ['E', 7.35, 13.85, 4.12 + 2.9 * k, 0.9, 1.05, 'bars', 0xd9d4ca]),
  hedges: [['N', 7, 9.4, 0.6, 1.1]],
  boards: [['N', 10.65, 14.1, 0.1, 4.5, 0.06, 'bayB', 0.12], ['N', 6.25, 9.85, 0.1, 4.5, 0.06, 'bayA', 0.12], ['N', 1.2, 4.8, 0, 3.3, 0.06, 'roller'], ['E', 0.65, 6.15, 0.1, 4.5, 0.06, 'bayB', 0.12],
    ['E', 6.85, 13.15, 0, 3.85, 0.06, 'lifts', 0.12], ['E', 13.25, 14.1, 0, 3, 0.06, 'roller'], ['flagS', 0, 1.1, 2.97, 3.83, 0.03, 'hours', 0.4], ['flagN', 0, 1.1, 2.97, 3.83, 0.03, 'hours', 0.4]],
  pictures: {
    bayB: [345, 440, bay(['ΤΕΛΕΤΗ ΚΑΙ ΑΠΟΣΤΟΛΗ', 'ΣΕ ΟΛΗ ΤΗΝ ΕΛΛΑΔΑ'], 'ΤΕΛΕΤΗ 700€', true)], bayA: [360, 440, bay(['ΓΡΑΦΕΙΟ', 'ΤΕΛΕΤΩΝ'], 'ΤΕΛΕΤΑΙ ΑΠΟ 700€', false)],
    lifts: [504, 308, lifts], roller: [160, 160, roller('#7a4a40', '#54302a')], hours: plate(132, 104, '#8a2430', [['ΑΝΟΙΚΤΑ', 0.27, 'plain', 20, '#f2e9e6'], ['24', 0.55, 'plain', 38, '#ffffff'], ['ΩΡΕΣ', 0.82, 'plain', 22, '#f2e9e6']]),
  },
  glows: [['N', 12.4, 1.2, 2.6, 2.4, 1.9, 0.8]],
};

/** The panes of the pet shop: pale foil at the foot, a badge, a spotted dog. No name could be read. */
function pets(g, w, h) {
  ground(g, w, h, '#6e1720'), glass(g, 12, 14, w - 24, h - 26, '#5a6664', '#20282a'), (g.fillStyle = '#c9d0cd'), g.fillRect(12, h * 0.64, w - 24, h * 0.32);
  (g.fillStyle = '#e8eeeb'), g.beginPath(), g.arc(w * 0.22, h * 0.48, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#4f7f74'); for (const [x, y] of [[0.18, 0.44], [0.22, 0.42], [0.26, 0.44]]) g.beginPath(), g.arc(w * x, h * y, h * 0.022, 0, 7), g.fill(); g.beginPath(), g.ellipse(w * 0.22, h * 0.515, h * 0.045, h * 0.036, 0, 0, 7), g.fill();
  (g.fillStyle = '#e9ece8'), g.beginPath(), g.ellipse(w * 0.6, h * 0.72, w * 0.085, h * 0.2, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.57, h * 0.42, w * 0.075, h * 0.1, 0, 0, 7), g.fill();
  (g.fillStyle = '#1c1f20'), g.beginPath(), g.ellipse(w * 0.635, h * 0.43, w * 0.024, h * 0.11, -0.3, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.61, h * 0.7, h * 0.05, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.51, h * 0.42, h * 0.02, 0, 7), g.fill();
  (g.fillStyle = '#b3202c'), g.beginPath(), g.arc(w * 0.85, h * 0.4, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#f0dcdc'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.8, h * (0.33 + 0.045 * k), w * (0.1 - 0.015 * (k % 2)), 4);
}
const black = (g, w, h) => { ground(g, w, h, '#1b1c1f'), (g.fillStyle = '#2c2e32'); for (let x = 4; x < w; x += 12) g.fillRect(x, 0, 3, h); glass(g, w * 0.13, h * 0.2, w * 0.72, h * 0.76, '#6b7a7a', '#252c2f'), (g.fillStyle = 'rgba(205,214,212,.5)'), g.fillRect(w * 0.13, h * 0.5, w * 0.5, h * 0.05), g.fillRect(w * 0.13, h * 0.58, w * 0.5, h * 0.02), (g.fillStyle = '#d6dad8'), g.fillRect(w * 0.63, h * 0.2, 5, h * 0.76); };
const hatch = (g, w, h) => { ground(g, w, h, '#1b1c1f'), (g.fillStyle = '#2c2e32'); for (let y = 4; y < h; y += 12) g.fillRect(0, y, w, 3); glass(g, w * 0.1, h * 0.2, w * 0.62, h * 0.46, '#73807f', '#2a3032'), (g.strokeStyle = '#d3d5d1'), (g.lineWidth = 6), g.strokeRect(w * 0.1, h * 0.2, w * 0.62, h * 0.46), (g.fillStyle = '#d3d5d1'), g.fillRect(w * 0.1, h * 0.4, w * 0.62, 5); };
const old = (g, w, h) => { ground(g, w, h, '#a99f8b'), (g.fillStyle = '#8d8470'); for (let x = 3; x < w; x += 10) g.fillRect(x, 0, 2, h); glass(g, w * 0.05, h * 0.12, w * 0.9, h * 0.86, '#5c5c55', '#2b2c2a'), (g.fillStyle = '#a99f8b'); for (const x of [0.36, 0.67]) g.fillRect(w * x, h * 0.12, 7, h * 0.86); g.fillRect(w * 0.05, h * 0.32, w * 0.9, 6), scrawl(g, w * 0.4, h * 0.6, w * 0.22, h * 0.14, '#c9c8c2', 4, 9), scrawl(g, w * 0.73, h * 0.5, w * 0.12, h * 0.2, '#17181a', 5, 4); };
const PLASTER = 0xbdb5a2, WINE = 0x7a1c33, DARK = 0x1b1c1f, INSIDE = { tint: 0x8f2a30, rail: 'ornate', iron: 0xd8d2c6, cloth: 0x2f5a48 };
const upper = [0, 1, 2];
const pet = {
  name: 'megaloupoleos-oichalias pet', at: AT, seed: 5092, levels: 4, gf: 4.5, fh: 3.1, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.24, 0xcfc8b8],
  ring: [[-24.4, 8.1, 1], [-21.2, -3.6, 1], [-4.5, 0.9, 1], [-7.7, 12.6, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[6.6, 'flats', { ...INSIDE, tint: 0xd3ab55 }], [12.13, 'blind', { tint: 0xd3ab55 }]], 1: [[4.6, 'flats', INSIDE], [11.6, 'blind'], [17.3, 'flats', INSIDE]], 2: [[5, 'blind'], [12.13, 'flats', INSIDE]] },
  plain: [['N', 0, 4.6, -0.8, 4.5, 0, DARK], ['N', 4.6, 7.6, -0.8, 4.5, 0, 0xc9c4b8], ['N', 7.6, null, -0.8, 4.5, 0, 0x6e1720], ['W', 0, 6.4, -0.8, 4.5, 0, 0x6e1720], ['W', 6.4, null, -0.8, 4.5, 0, 0xc9a552], ['E', 0, 5, -0.8, 4.5, 0, 0xa99f8b], ['E', 5, null, -0.8, 4.5, 0, DARK]],
  panes: [['N', 5.75, 7.35, 0.1, 2.9, 0.05, DOOR], ['N', 12.1, 13.2, 0.1, 3, 0.05, DOOR], ['W', 8, 9.6, 1, 2.6, 0.04, WINDOW, 0, 1, 1],
    ...upper.flatMap((k) => [['N', 5.5, 7, 5.3 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 8.3, 9.8, 5.3 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 2, 3.4, 4.6 + 3.1 * k, 6.8 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['W', 8.4, 9.9, 5.3 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['N', 7.2, 17.3, 3.95, 4.4, 0, 1.25, WINE], ['W', 0, 6.4, 3.95, 4.4, 0, 1.25, WINE],
    ['N', 5.55, 5.75, -0.4, 3.1, 0, 0.12, 0x8e8d8b], ['N', 7.35, 7.55, -0.4, 3.1, 0, 0.12, 0x8e8d8b], ['N', 5.55, 7.55, 2.9, 3.2, 0, 0.13, 0x8e8d8b],
    ['E', 1.2, 4.6, 4.4, 4.6, 0, 1, 0xcfc8b8], ['E', 1.2, 4.6, 5.45, 5.55, 0.93, 1.01, 0x7a2f2c],
    ['N', 0, 17.3, 13.8, 14.15, 0, 0.12, 0xcfc8b8], ['E', 0, 12.13, 13.81, 14.14, 0, 0.12, 0xcfc8b8], ['W', 0, 12.13, 13.81, 14.14, 0, 0.12, 0xcfc8b8],
  ],
  rounds: [['N', 17.3, 0, 1.25, 3.95, 4.4, WINE, 0, 90]],
  rails: [['E', 1.25, 4.55, 4.6, 0.9, 0.95, 'bars', 0xded8cc]],
  boards: [['N', 0.1, 4.5, 0, 3.9, 0.06, 'black', 0.2], ['N', 7.8, 12, 0.1, 3.7, 0.06, 'pets', 0.25], ['N', 13.3, 17.1, 0.1, 3.7, 0.06, 'pets', 0.25], ['W', 0.3, 5, 0.1, 3.7, 0.06, 'pets', 0.25], ['E', 5.1, 12.05, 0, 4.1, 0.06, 'hatch', 0.05], ['E', 0.2, 4.8, 0, 3.8, 0.06, 'old'], ['N', 4.7, 5.45, 1.6, 2.1, 0.05, 'tag']],
  pictures: { black: [440, 390, black], pets: [420, 360, pets], hatch: [350, 205, hatch], old: [368, 304, old], tag: [75, 50, (g, w, h) => (ground(g, w, h, '#c9c4b8'), scrawl(g, 8, 10, w - 16, h - 20, '#1e1e20', 4, 6))] },
  glows: [['N', 10, 1.3, 3, 2.4, 1.9, 1], ['N', 2.3, 1.2, 2.6, 2.2, 1.9, 0.8]],
};

/** Rusty shutters of the empty corner shop with a row of dull panes, and the big black and white scrawl over them. */
const fat = (g, w, h) => { (g.lineCap = 'round'), (g.lineJoin = 'round'); for (const [col, wide] of [['#e9e8e4', 38], ['#121214', 27]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (const [x, ...q] of [[0.09, 0.1, 0, 0, 0.1, 0.02, 0.9, 0.11, 1], [0.27, 0, 1, 0.02, 0.05, 0.07, 0.6, 0.13, 0, 0.14, 1], [0.49, 0.02, 0.1, 0, 1], [0.58, 0, 0.95, 0.03, 0, 0.08, 0.7, 0.13, 0.1, 0.15, 0.9], [0.81, 0.1, 0.05, 0, 0.4, 0.1, 0.6, 0.01, 1]]) for (let k = 0; k < q.length; k += 2) g[k ? 'lineTo' : 'moveTo'](w * (x + q[k]), h * (0.5 + 0.27 * q[k + 1])); g.stroke(); } };
const rust = (spray) => (g, w, h) => {
  ground(g, w, h, '#6d4630'), (g.fillStyle = '#5b3826'); for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 2, h);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#77736c'), g.fillRect(w * (0.02 + 0.245 * k), h * 0.3, w * 0.225, h * 0.2);
  (g.fillStyle = '#4b2e20'); for (let k = 0; k <= 4; k++) g.fillRect((w - 6) * (k / 4), 0, 6, h);
  if (spray) (g.fillStyle = 'rgba(92,62,140,.8)'), g.beginPath(), g.ellipse(w * 0.9, h * 0.52, w * 0.09, h * 0.13, 0, 0, 7), g.fill(), fat(g, w, h), scrawl(g, w * 0.66, h * 0.33, w * 0.2, h * 0.08, '#e9e8e4', 4, 9);
  else { (g.fillStyle = '#cdbf9e'); for (let x = 5; x < w; x += 15) g.fillRect(x, h * 0.55, 5, h * 0.43); g.fillRect(0, h * 0.55, w, 7), g.fillRect(0, h * 0.75, w, 5); }
};
const CREAM = 0xcdb98a, ROSE = 0xd6b3a2;
const spray = {
  name: 'megaloupoleos-oichalias spray', at: AT, seed: 10807, levels: 4, gf: 4.3, fh: 3.1, back: 0, first: 1, sun: true, paint: 0x8f7462, slab: [0.3, ROSE], flats: { rail: 'bars', iron: 0x8e3b38, cloth: 0xdc9a3c, stripes: false },
  ring: [[17.4, -17.2, 2], [16.8, -14.9, 2], [22.6, -12.9, 0], [18.5, 1.3, 1], [3.2, -2.8, 1], [7.8, -19.8, 0]],
  frames: { N: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[15.84, 'flats']], 4: [[17.61, 'flats']] },
  plain: [['N', 0, 9.2, -0.8, 4.3, 0, CREAM], ['N', 9.2, null, -0.8, 4.3, 0, 0xd8cfb8], ['W', 0, 10.8, -0.8, 4.3, 0, 0xb9b8b2], ['W', 10.8, 13.4, -0.8, 4.3, 0, 0xdedbd2], ['W', 13.4, null, -0.8, 4.3, 0, CREAM, 0.4]],
  panes: [['W', 1, 4.4, 0.6, 3, 0.05, BIG, OFFICE, 2], ['W', 6, 9.6, 0.6, 3, 0.05, BIG, SMALL, 2], ['W', 11.9, 13, 0, 2.6, 0.05, DOOR], ['N', 10.2, 11.7, 1.1, 2.7, 0.04, WINDOW, 0, 1, 1], ['N', 13, 14.5, 1.1, 2.7, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['N', 0, 0.45, -0.8, 4.3, 0, 0.1, CREAM], ['W', 17.2, 17.61, -0.8, 4.3, 0, 0.1, CREAM], ['W', 13.4, 13.75, -0.8, 4.3, 0, 0.1, CREAM], ['N', 4.6, 5, -0.8, 4.3, 0, 0.1, CREAM], ['N', 8.9, 9.2, -0.8, 4.3, 0, 0.1, CREAM], ['W', 10.7, 10.95, -0.8, 4.3, 0, 0.3, 0xe4e1d8],
    ['N', 0, 15.84, 13.6, 13.85, 0, 1.1, ROSE], ['W', 0, 17.61, 13.61, 13.84, 0, 1.1, ROSE]],
  rails: [['N', 0, 15.8, 13.85, 0.85, 1.02, 'bars', 0x8e3b38], ['W', 0, 17.6, 13.85, 0.85, 1.02, 'bars', 0x8e3b38]],
  boards: [['W', 13.78, 17.18, 0.1, 3.8, 0.06, 'spray'], ['N', 0.5, 4.55, 0.1, 3.8, 0.06, 'grille'], ['N', 5.05, 8.85, 0.1, 3.8, 0.06, 'grille']],
  pictures: { spray: [374, 407, rust(true)], grille: [324, 296, rust(false)] },
};

const SOOT = 0x77685c, MUSTARD = 0xc9a566;
function print(g, w, h) { // its name could not be read, so there are only bars where the words are
  ground(g, w, h, '#d2491f'), glass(g, w * 0.08, h * 0.28, w * 0.6, h * 0.62, '#4c3a34', '#1d1716'), glass(g, w * 0.72, h * 0.22, w * 0.2, h * 0.76, '#55423a', '#1d1716');
  (g.fillStyle = '#2a1512'), g.fillRect(w * 0.2, h * 0.08, w * 0.4, h * 0.05), g.fillRect(w * 0.26, h * 0.16, w * 0.28, h * 0.03), (g.fillStyle = '#b9a08c'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.11 + 0.18 * (k % 3)), h * (0.36 + 0.16 * Math.floor(k / 3)), w * 0.13, h * 0.09);
}
const signs = (g, w, h) => { ground(g, w, h, '#1f58a8'), (g.strokeStyle = '#eef2f6'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#dfe7f0'), g.fillRect(w * 0.32, h * 0.22, w * 0.36, h * 0.12), g.fillRect(w * 0.12, h * 0.5, w * 0.76, h * 0.24); };
const high = [1.3, 4.6, 7.8, 10.8, 13.4], low = [1.2, 5.2, 8.4, 11.8];
const blue = {
  name: 'megaloupoleos-oichalias blue', at: AT, seed: 2459, style: 0, levels: 4, gf: 4.8, fh: 3, back: 0, first: 1, sun: true, paint: SOOT, slab: [0.34, 0xc4b9a8], flats: { rail: 'glass', iron: 0x9fb0ae, cloth: 0x2a5fb4, stripes: false },
  ring: [[-4, 25.1, 1], [1.7, 3.2, 1], [13.7, 6.5, 0], [11.6, 13, 0], [10.4, 18.4, 2], [18.6, 21.2, 0], [17.2, 25.9, 2], [6.6, 23.1, 2], [4.1, 27.2, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[22.63, 'flats']], 1: [[12.45, 'flats']] },
  plain: [['W', 0, 3.6, -0.8, 1.9, 0, MUSTARD], ['W', 3.6, null, -0.8, 1.9, 0, 0x8a7a68], ['W', 0, null, 1.9, 4.8, 0, SOOT, 0.3], ['N', 0, null, -0.8, 1.9, 0, MUSTARD], ['N', 0, null, 1.9, 4.8, 0, SOOT, 0.2]],
  panes: [...high.map((u) => ['W', u, u + 1.1, 2.3, 4, 0.04, WINDOW, 0, 1, 1]), ...low.map((u) => ['W', u, u + 1, 0.3, 1.5, 0.04, WINDOW, 0, 1, 1]), ...[2.2, 5.2, 9].map((u) => ['N', u, u + 1.3, 2.1, 4.2, 0.04, WINDOW, 0, 1, 1]), ['N', 9.1, 10.2, 0.2, 1.4, 0.04, WINDOW, 0, 1, 1], ['W', 15.6, 17.2, 0, 2.6, 0.05, DOOR]],
  boxes: [['W', 15.3, 15.58, -0.8, 2.9, 0, 0.12, 0xd8d3c6], ['W', 17.22, 17.5, -0.8, 2.9, 0, 0.12, 0xd8d3c6], ['W', 15.3, 17.5, 2.65, 2.95, 0, 0.13, 0xd8d3c6],
    ['N', 7.2, 8.1, 1.95, 2.6, 0, 0.35, 0xdcdcd6], ['W', 6.2, 7.1, 3, 3.6, 0, 0.35, 0xdcdcd6], ['W', 9.3, 10.2, 3.3, 3.9, 0, 0.35, 0xdcdcd6],
    ['N', 0, 12.45, 13.8, 14.1, 0, 1.1, 0xc4b9a8], ['W', 0, 22.63, 13.81, 14.09, 0, 1.1, 0xc4b9a8]],
  rails: [...[2.2, 5.2, 9].map((u) => ['N', u - 0.15, u + 1.45, 2.05, 0.85, 0.3, 'glass', 0xaeb8b4]), ...low.map((u) => ['W', u - 0.05, u + 1.05, 0.25, 1.3, 0.09, 'bars', 0xcfc8b8])],
  cloths: [['W', 0.5, 7.4, 7.6, 1.9, 1.5, 0x2a5fb4], ['W', 16.4, 22, 7.6, 1.9, 1.4, 0x3b8a6b], ['W', 0.5, 9, 10.6, 1.9, 1.3, 0x2a5fb4]],
  boards: [['W', 17.8, 21.8, 0, 3.6, 0.06, 'print', 0.15], ['N', 11.2, 12.1, 2.5, 2.95, 0.05, 'signs']],
  pictures: { print: [400, 360, print], signs: [117, 58, signs] },
};

function copies(g, w, h) {
  ground(g, w, h, '#b3a27c'), glass(g, 6, 10, w - 12, h - 18, '#3f4c49', '#14191b');
  says(g, 'Ψηφιακές', w * 0.23, h * 0.09, w * 0.36, 'plain', h * 0.075, '#e9b43a'), says(g, 'έγχρωμες', w * 0.6, h * 0.09, w * 0.3, 'plain', h * 0.075, '#d65aa0'), says(g, 'εκτυπώσεις', w * 0.85, h * 0.09, w * 0.24, 'plain', h * 0.06, '#e9b43a'), says(g, 'Φωτοτυπίες σχεδίων', w * 0.58, h * 0.2, w * 0.62, 'plain', h * 0.062, '#eceae4');
  (g.fillStyle = '#c42a2f'), g.beginPath(), g.roundRect(w * 0.05, h * 0.5, w * 0.6, h * 0.15, h * 0.07), g.fill(), says(g, 'φωτοτυπίες', w * 0.35, h * 0.575, w * 0.54, 'plain', h * 0.11, '#ffffff');
  (g.fillStyle = '#e9b43a'), g.beginPath(), g.ellipse(w * 0.83, h * 0.42, w * 0.13, h * 0.1, 0, 0, 7), g.fill(), says(g, 'FAX', w * 0.83, h * 0.41, w * 0.2, 'plain', h * 0.095, '#24489a', 800), (g.fillStyle = '#8f9a98'), g.fillRect(w * 0.1, h * 0.72, w * 0.8, h * 0.03);
}
const burst = (g, w, h) => { ground(g, w, h, '#b3a27c'), glass(g, 6, 8, w - 12, h - 14, '#4a5754', '#171c1e'), (g.fillStyle = '#f0e4bc'), g.beginPath(); for (let k = 0; k < 24; k++) { const r = h * (k % 2 ? 0.08 : 0.14), a = (k * Math.PI) / 12; g.lineTo(w * 0.62 + r * 1.3 * Math.cos(a), h * 0.48 + r * Math.sin(a)); } g.fill(), (g.fillStyle = '#c42a2f'), g.fillRect(w * 0.55, h * 0.45, w * 0.14, h * 0.05), says(g, 'Φωτοτυπίες', w * 0.27, h * 0.2, w * 0.38, 'plain', h * 0.09, '#c8434a'), (g.fillStyle = '#d9d6cc'); for (const [x, y] of [[0.1, 0.4], [0.2, 0.58], [0.12, 0.7], [0.34, 0.46]]) g.fillRect(w * x, h * y, 16, 21); g.fillStyle = '#8b8a80', g.fillRect(w * 0.49, 8, 5, h - 14); };
const dark = (g, w, h) => { ground(g, w, h, '#b5512a'), glass(g, 8, 8, w - 16, h - 14, '#2b2826', '#100f10'), (g.fillStyle = 'rgba(214,206,190,.5)'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.08 + ((k * k * 37 + 11 * k) % 84) / 100), h * (0.12 + ((k * k * 23 + 7 * k) % 72) / 100), 9, 6); };
const BRICK = 0x7f6350, SAND = 0xb3a27c;
const copy = {
  name: 'megaloupoleos-oichalias copy', at: AT, seed: 6199, style: 0, levels: 5, gf: 5.2, fh: 3, back: 0, first: 1, sun: true, paint: BRICK, slab: [0.3, 0x8d7565], flats: { rail: 'bars', iron: 0x8c8c86, cloth: 0xbca78c, stripes: false },
  ring: [[-15.5, -29.1, 2], [-16.6, -24.6, 2], [-13.3, -23.8, 0], [-16.8, -10, 1], [-33.8, -14.3, 1], [-29.2, -32.5, 0]],
  frames: { N: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[17.53, 'blind']], 4: [[18, 'flats'], [18.77, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.2, 0, SAND], ['N', 0, null, -0.8, 5.2, 0, 0x8a705c]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [3, 11].map((u) => ['N', u, u + 1.4, 6.1 + 3 * k, 7.7 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]))],
  boxes: [['W', 9.6, 10.3, -0.8, 5.2, 0, 0.12, SAND], ['W', 13.9, 14.4, -0.8, 5.2, 0, 0.12, SAND], ['W', 18.4, 18.77, -0.8, 5.2, 0, 0.12, SAND], ['W', 9.7, 10.6, 3.7, 4.4, 0.13, 0.5, 0xdcdcd6], ['W', 0, 18.77, 17.2, 17.45, 0, 1.1, 0x8d7565]],
  rails: [['W', 0.4, 9.4, 3.3, 0.7, 0.12, 'bars', 0x55524c]],
  boards: [['W', 9.7, 18.7, 3, 3.55, 0.2, 'long', 0.2], ['W', 10.4, 13.8, 0.1, 2.95, 0.06, 'burst', 0.15], ['W', 14.5, 18.3, 0.1, 2.95, 0.06, 'copies', 0.25], ['W', 5.2, 9.4, 0.1, 3.1, 0.06, 'dark'], ['W', 0.5, 4.8, 0.1, 3.1, 0.06, 'dark'], ['W', 10.6, 13.7, 3.65, 5, 0.05, 'upper'], ['W', 14.6, 18.2, 3.65, 5, 0.05, 'upper'], ['W', 0.6, 9.4, 3.4, 5.05, 0.05, 'upper']],
  pictures: { long: plate(700, 43, '#d8cdb4', [['ΦΩΤΟΑΝΤΙΓΡΑΦΙΚΑ · FAX · ΤΑΜΕΙΑΚΕΣ ΜΗΧΑΝΕΣ', 0.54, 'plain', 32, '#b03a48']]), burst: [340, 285, burst], copies: [380, 285, copies], dark: [252, 180, dark], upper: [240, 90, (g, w, h) => { ground(g, w, h, '#9c9684'), glass(g, 5, 5, w / 2 - 8, h - 10, '#4a4f4e', '#1c1f20'), glass(g, w / 2 + 3, 5, w / 2 - 8, h - 10, '#4a4f4e', '#1c1f20'); }] },
  glows: [['W', 16.4, 1.2, 2.6, 2.4, 1.8, 0.9]],
  rounds: [12.6, 16.6].map((u) => ['W', u, 1.5, 0.05, -0.3, 0.95, 0xb23a30]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_18': { 6197: office, 5092: pet, 10807: spray, 2459: blue, 6199: copy } };
