// Παναγή Τσαλδάρη with Δεληγιώργη. Measured on Mapillary 634338474790938, 993358595024277, 771068421422483, 2076767506048237 (March 2023), 3408854236097251 (January 2023), 467085178810797, 441623631429193, 1029453651081268,
// 3216312695301316 (August 2022), 112282908131125, 731238971367653, 410258677155980, 732830127728292 and 516234333327388 (April 2022). See src/world/portrait.js for what the numbers are.
// The map gives the municipal centre seven storeys and the glass offices three; the photographs show two and six.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-948, -753];
const scrawl = (g, x, y, s, col, n = 5) => { (g.strokeStyle = col), (g.lineWidth = s * 0.12), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < n; k++) g.bezierCurveTo(x + s * (k * 0.6 + 0.1), y - s, x + s * (k * 0.6 + 0.7), y - s * 0.7, x + s * (k * 0.6 + 0.45), y + s * (k % 2 ? 0.3 : -0.1)); g.stroke(); };
const slats = (g, x, y, w, h, col, dark) => { ground2(g, x, y, w, h, col), (g.fillStyle = dark); for (let k = y + 5; k < y + h - 4; k += 5) g.fillRect(x + 4, k, w - 8, 2); };
const ground2 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

/** Four leaves of blue shutter, one pair standing open. */
const shutters = (g, w, h) => { ground(g, w, h, '#cfc9bf'); const x = w * 0.05, b = w * 0.225; ground2(g, x, 5, w * 0.9, h - 12, '#2a3034'); for (const [k, a] of [[0, 1], [1, 1], [2, 0.4], [3, 1]]) slats(g, x + k * b, 5, b * a - 2, h - 12, '#7f9fa5', '#587278'); ground2(g, 0, h - 7, w, 7, '#b5aea3'); };
/** The mansion's windows: stone frame, shutters folded into the reveal. */
const tallWindow = (g, w, h) => { ground(g, w, h, '#c3b49a'); ground2(g, w * 0.12, h * 0.05, w * 0.76, h * 0.95, '#1f2523'); slats(g, w * 0.12, h * 0.05, w * 0.17, h * 0.95, '#76897f', '#52635b'), slats(g, w * 0.71, h * 0.05, w * 0.17, h * 0.95, '#76897f', '#52635b'); (g.fillStyle = '#a9b3a8'); g.fillRect(w * 0.29, h * 0.3, w * 0.42, 4), g.fillRect(w * 0.48, h * 0.05, 4, h * 0.95), g.fillRect(w * 0.29, h * 0.62, w * 0.42, 3); };
const barred = (g, w, h) => { ground(g, w, h, '#b9a795'); ground2(g, w * 0.14, h * 0.06, w * 0.72, h * 0.9, '#3a4240'); (g.fillStyle = '#8d9690'); for (let k = 1; k < 5; k++) g.fillRect(w * (0.14 + 0.144 * k), h * 0.06, 2, h * 0.9); };

const seal = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#e9e4d2'), g.beginPath(), g.arc(x, y, r * 0.62, 0, 7), g.fill(), (g.fillStyle = col), g.beginPath(), g.arc(x, y, r * 0.3, 0, 7), g.fill(); };
const centreWide = (g, w, h) => { ground(g, w, h, '#6fa9cf'), (g.strokeStyle = '#39597a'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4); seal(g, w * 0.1, h * 0.5, h * 0.26, '#33425e'), seal(g, w * 0.27, h * 0.5, h * 0.24, '#d9dcd8'); ['ΚΕΝΤΡΟ ΥΠΟΔΟΧΗΣ', '& ΑΛΛΗΛΕΓΓΥΗΣ', 'ΔΗΜΟΥ ΑΘΗΝΑΙΩΝ'].forEach((t, k) => says(g, t, w * 0.67, h * (0.23 + 0.27 * k), w * 0.58, 'plain', h * 0.2, '#ffffff')); };
const centreSmall = (g, w, h) => { ground(g, w, h, '#6fa9cf'); seal(g, w * 0.32, h * 0.29, h * 0.19, '#33425e'), seal(g, w * 0.68, h * 0.29, h * 0.18, '#d9dcd8'); ['ΚΕΝΤΡΟ', 'ΥΠΟΔΟΧΗΣ & ΑΛΛΗΛΕΓΓΥΗΣ', 'ΔΗΜΟΥ ΑΘΗΝΑΙΩΝ'].forEach((t, k) => says(g, t, w / 2, h * (0.58 + 0.15 * k), w * 0.92, 'plain', h * 0.13, '#ffffff')); };
const tealDoor = (g, w, h) => { ground(g, w, h, '#5fa3ab'); ground2(g, w * 0.5, h * 0.08, w * 0.42, h * 0.92, '#15181a'); ground2(g, w * 0.05, h * 0.08, w * 0.4, h * 0.4, '#6fb1b8'), ground2(g, w * 0.05, h * 0.52, w * 0.4, h * 0.44, '#6fb1b8'); scrawl(g, w * 0.08, h * 0.5, w * 0.17, '#14181a', 4), scrawl(g, w * 0.1, h * 0.75, w * 0.15, '#14181a', 4); };

const WHITEWASH = 0xd6cfc4, PEACH = 0xd8c3ab;
const up = [36.7, 39.3, 41.9], down = [54, 57, 60];
const centre = {
  name: 'tsaldari-deligiorgi centre', at: AT, seed: 5031, levels: 2, gf: 4.2, fh: 5.2, back: 0, first: 9, paint: WHITEWASH, slab: [0.1, WHITEWASH],
  ring: [[-53.6, 41.6, 1], [3, 9.7, 2], [8.9, 20, 2], [-47.7, 52, 2], [-48.6, 50.5, 1], [-51.7, 52.3, 1], [-55.4, 45.7, 1], [-52.3, 43.9, 2]],
  frames: { K: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[35.4, 'blind'], [64.97, 'blind', { tint: PEACH }]], 1: [[11.93, 'blind']] },
  plain: [['K', 0, 35.4, -0.8, 4.2, 0, WHITEWASH, 0.25], ['K', 35.4, null, -0.8, 4.2, 0, PEACH, 0.35], ['L', 0, null, -0.8, 4.2, 0, WHITEWASH, 0.25]],
  panes: [],
  boxes: [
    ['K', -0.4, 35.4, 9.15, 9.4, 0, 0.95, 0x8f6552], ['K', -0.1, 35.4, 8.95, 9.15, 0, 0.7, 0x6a5a4c], ['L', 0, 11.9, 9.15, 9.4, 0, 0.5, 0x8f6552], ['K', 0, 35.4, -0.8, 0.45, 0, 0.05, 0x9a9389],
    ['K', 35.4, 64.9, 9.1, 9.75, 0, 0.45, 0xcdb89f], ['K', 35.4, 64.9, 4.35, 4.62, 0, 0.3, 0xc9b69e], ['K', 35.4, 36, -0.8, 9.1, 0, 0.1, 0xb39a88], ['K', 44, 52.3, 4.62, 4.8, 0, 1.05, 0xb8a894],
  ],
  rails: [['K', 44, 52.3, 4.8, 1, 1, 'ornate', 0x4a4a48]],
  boards: [
    ...[1.3, 15.9, 22.4, 28.8].flatMap((u) => [['K', u, u + 2.5, 0.75, 3.1, 0.06, 'shut'], ['K', u, u + 2.5, 5, 7.65, 0.06, 'shut']]), ['K', 8, 10.4, 5, 7.65, 0.06, 'shut'],
    ['K', 8, 10.1, 0, 3.15, 0.06, 'door'], ['K', 7.8, 10.4, 3.4, 4.95, 0.12, 'small', 0.12], ['K', 17.3, 23.6, 3.3, 4.95, 0.12, 'wide', 0.12],
    ...up.flatMap((u) => [['K', u, u + 1.6, 0.6, 3.1, 0.06, 'bars'], ['K', u, u + 1.6, 5.4, 8.2, 0.06, 'tall']]), ...[44.6, 47.4, 50.2].map((u) => ['K', u, u + 1.6, 4.85, 8.2, 0.06, 'tall']), ['K', 46.4, 48.2, 0, 3.3, 0.06, 'tall'],
    ...down.flatMap((u) => [['K', u, u + 1.6, 0.6, 3.1, 0.06, 'bars'], ['K', u, u + 1.6, 5.4, 8.2, 0.06, 'tall']]),
  ],
  pictures: { shut: [200, 200, shutters], tall: [110, 200, tallWindow], bars: [110, 170, barred], door: [180, 270, tealDoor], small: [290, 172, centreSmall], wide: [640, 168, centreWide] },
  street: [['mulberry', 'K', 12.5, 3.8, 0.9], ['mulberry', 'K', 28.7, 3.8, 0.9]],
};

const STUCCO = 0xd9c6a5, TRIM = 0xd6ccb8, PLINTH = 0x8f8b82;
const bays = [2.9, 6.85, 10.8];
const tags = (g, w, h) => {
  ground(g, w, h, '#d5c19f'); let r = 7; const dice = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (const [x, n, size, col, thick] of [[0.02, 5, 0.75, '#5a5651', 2], [0.17, 3, 0.9, '#a8323a', 6], [0.36, 7, 0.6, '#33302e', 4], [0.6, 4, 0.5, '#a8323a', 3], [0.7, 9, 0.7, '#33302e', 4]])
    for (let k = 0; k < n; k++) { const a = w * x + k * h * 0.44, b = h * size, y = h * 0.9; (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(a + h * 0.3 * dice(), y - b * dice()); for (let q = 0; q < 3; q++) g.quadraticCurveTo(a + h * 0.6 * dice(), y - b * 1.2 * dice(), a + h * 0.5 * dice(), y - b * dice()); g.stroke(); }
};
const mansion = {
  name: 'tsaldari-deligiorgi mansion', at: AT, seed: 5022, levels: 2, gf: 6.9, fh: 6.6, back: 0, first: 9, paint: STUCCO, slab: [0.1, TRIM],
  ring: [[3.9, 7.4, 1], [15.9, 0.9, 1], [24.5, 16.5, 2], [19.5, 19.2, 2], [21.6, 23.1, 2], [14.6, 26.9, 2]],
  frames: { F: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[13.65, 'blind']], 1: [[17.81, 'blind']], 5: [[22.25, 'blind']] },
  plain: [['F', 0, null, -0.8, 6.9, 0, STUCCO, 0.3], ['S', 0, null, -0.8, 6.9, 0, STUCCO, 0.4]],
  panes: [],
  boxes: [
    ['F', -0.05, 13.65, -0.8, 1.75, 0, 0.12, PLINTH], ['F', -0.05, 13.65, 1.75, 1.95, 0, 0.18, TRIM], ['S', 0, 17.8, -0.8, 1.75, 0, 0.1, PLINTH],
    ...[0, 12.6].flatMap((u) => [...Array(9)].map((_, k) => ['F', u + (k % 2 ? 0.12 : 0), u + (k % 2 ? 0.93 : 1.05), 2 + 0.52 * k, 2.46 + 0.52 * k, 0, 0.1, TRIM])),
    ...[0, 4.55, 8.45, 12.7].map((u) => ['F', u, u + 0.9, 7.1, 12.2, 0, 0.12, TRIM]),
    ['F', -0.1, 13.7, 6.65, 7.05, 0, 0.3, TRIM], ['S', 0, 17.85, 6.66, 7.04, 0, 0.2, TRIM],
    ...bays.flatMap((u) => [['F', u - 0.95, u + 0.95, 5.05, 5.3, 0, 0.25, TRIM], ['F', u - 1.05, u + 1.05, 10.65, 10.95, 0, 0.32, TRIM], ['F', u - 1.55, u + 1.55, 7.05, 7.22, 0, 1.05, 0xb9ad9a]]),
    ['F', -0.1, 13.7, 12.2, 12.5, 0, 0.2, TRIM], ['F', -0.1, 13.7, 12.5, 13.1, 0, 0.1, 0xa68f78], ['F', -0.4, 13.9, 13.1, 13.6, 0, 0.7, TRIM], ['S', 0, 17.85, 13.11, 13.59, 0, 0.5, TRIM],
    ...[0, 4.4, 8.8, 13.1].map((u) => ['F', u, u + 0.5, 13.6, 14.5, 0.05, 0.4, TRIM]),
    ['F', -1, -0.15, -0.8, 3.1, -0.4, 0.4, 0xd5d0c8], ['F', -1.1, -0.05, 3.1, 3.35, -0.5, 0.5, 0xd5d0c8], ['F', -4.7, -3.85, -0.8, 3.1, -0.4, 0.4, 0xd5d0c8], ['F', -4.8, -3.75, 3.1, 3.35, -0.5, 0.5, 0xd5d0c8],
  ],
  rails: [...bays.map((u) => ['F', u - 1.5, u + 1.5, 7.22, 1, 1, 'ornate', 0x2b2a29]), ['F', 0.5, 13.1, 13.6, 0.75, 0.2, 'bars', 0xd6ccb8], ['F', -3.85, -1, 0, 2.7, 0, 'bars', 0x232322], ['F', 13.75, 15.2, 0, 2.5, 0, 'bars', 0x232322]],
  boards: [
    ...bays.flatMap((u) => [['F', u - 0.75, u + 0.75, 2.4, 5.05, 0.06, 'tall'], ['F', u - 0.75, u + 0.75, 7.22, 10.6, 0.06, 'tall']]),
    ...[2.6, 6.6, 10.6, 14.6].flatMap((u) => [['S', u, u + 1.4, 2.5, 5, 0.06, 'tall'], ['S', u, u + 1.4, 7.7, 10.5, 0.06, 'tall']]), ['F', 1.2, 9.6, 1.97, 2.9, 0.03, 'tags'],
  ],
  pictures: { tall: [120, 230, tallWindow], tags: [620, 69, tags] },
  street: [['mulberry', 'F', 6.4, 3.9, 1], ['cabinet', 'F', 11.2, 0.6]],
};

const BROWN = 0x4b403f, CONCRETE = 0xcfcac0;
const flame = (g, x, y, r) => { (g.fillStyle = '#d2452f'), g.beginPath(), g.moveTo(x, y - r), g.quadraticCurveTo(x + r, y, x + r * 0.5, y + r * 0.6), g.lineTo(x - r * 0.5, y + r * 0.6), g.quadraticCurveTo(x - r, y, x, y - r), g.fill(), (g.fillStyle = '#2b4a86'), g.beginPath(), g.arc(x, y + r * 0.35, r * 0.5, 0, 7), g.fill(); };
const fireSign = (g, w, h) => { ground(g, w, h, '#e4e2dc'); flame(g, w * 0.1, h * 0.5, h * 0.34), says(g, 'ΠΥΡΟΣΒΕΣΤΙΚΟ ΣΩΜΑ', w * 0.6, h * 0.25, w * 0.74, 'plain', h * 0.3, '#b3322e'), says(g, 'ΠΕΡΙΦΕΡΕΙΑΚΗ ΔΙΟΙΚΗΣΗ', w * 0.6, h * 0.55, w * 0.6, 'plain', h * 0.19, '#2a3f73'), says(g, 'ΠΥΡΟΣΒΕΣΤΙΚΩΝ ΥΠΗΡΕΣΙΩΝ ΑΤΤΙΚΗΣ', w * 0.6, h * 0.81, w * 0.76, 'plain', h * 0.18, '#2a3f73'); };
const blueGlass = (g, w, h) => { ground(g, w, h, '#2c3658'); for (let k = 0; k < 3; k++) ground2(g, (w * k) / 3 + 3, 4, w / 3 - 6, h * 0.62, k % 2 ? '#3a4a78' : '#33416b'), ground2(g, (w * k) / 3 + 3, h * 0.72, w / 3 - 6, h * 0.24, '#27304f'); };
const posts = [0, 3.3, 6.6, 9.9, 13.2];
const fire = {
  name: 'tsaldari-deligiorgi fire', at: AT, seed: 5024, levels: 7, gf: 5, fh: 3.05, back: 0, first: 9, paint: BROWN, slab: [0.1, BROWN],
  ring: [[20.8, -1.7, 1], [33, -8.2, 1], [40.9, 6.4, 2], [35.5, 9.3, 2], [37, 12.1, 2], [30.1, 15.8, 2]],
  frames: { F: { wall: 0 }, S: { wall: 1 }, A: { wall: 0, from: [0, -5], to: [13.82, -5] }, e1: { wall: 0, from: [0, 0], to: [0, -5] }, e2: { wall: 0, from: [13.82, -5], to: [13.82, 0] } },
  storeys: { 0: [[13.82, 'blind']], 1: [[16.6, 'blind', { tint: 0xd6cfbf }]], 5: [[19.82, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0xcfc8b8, 0.5], ['A', 0, null, -0.8, 5, 0, 0x3a3533], ['e1', 0, null, -0.8, 5, 0, 0x8d877d], ['e2', 0, null, -0.8, 5, 0, 0x6f6a62]],
  panes: [...[[1, 0], [2, 2], [4, 1]].map(([k, n]) => ['F', posts[n] + 0.62, posts[n] + 3.28, 6.3 + 3.05 * k, 7.75 + 3.05 * k, 0.04, BIG, OFFICE, 3, k + 1]), ['A', 1, 4, 2.6, 4.2, 0.05, BIG, OFFICE, 2], ['A', 8, 11, 2.6, 4.2, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...posts.flatMap((u) => [['F', u, u + 0.6, 2.4, 24.6, -0.6, 0.3, CONCRETE], ['F', u, u + 0.6, -0.8, 2.4, -0.6, 0.3, 0xa89a88]]),
    ['F', 0, 13.8, 4.55, 5, -0.5, 0.2, CONCRETE], ['F', 0, 13.8, 23.3, 24.5, -0.3, 0.05, BROWN],
  ],
  floors: [['F', [[0, 0], [13.82, 0], [13.82, -5], [0, -5]], 4.5, false, 0x5a5450]],
  rails: [['F', 0.6, 9.8, 0, 1.9, -3.6, 'bars', 0x9a9893]],
  boards: [...[0, 1, 2, 3, 4, 5].flatMap((k) => posts.slice(0, 4).flatMap((u, n) => (['1,0', '2,2', '4,1'].includes(`${k},${n}`) ? [] : [['F', u + 0.62, u + 3.28, 6.3 + 3.05 * k, 7.75 + 3.05 * k, 0.05, 'blue']]))), ['F', 5.2, 9.2, 4.75, 5.85, 0.4, 'fire', 0.15], ['A', 4.4, 7.6, 2.7, 3.4, 0.08, 'plaque']],
  pictures: { blue: [160, 87, blueGlass], fire: [480, 132, fireSign], plaque: plate(300, 66, '#d8d2c2', [['ΠΥΡΟΣΒΕΣΤΙΚΟ ΣΩΜΑ ΕΛΛΑΔΟΣ', 0.52, 'plain', 22, '#6b5a40']]) },
  street: [['cabinet', 'F', 0.6, 2.2]],
};

const PINK = 0xd8c0aa, DARK = 0x3a3231, PALE = 0xc9c2b8, AWNING = 0x3d2622, BEAM = 0xa89684;
const koulouri = (g, w, h) => { (g.fillStyle = '#4a4038'), g.fillRect(0, 0, w, h); (g.fillStyle = '#d9b545'); for (const [x, y, a, b] of [[0.5, 0.6, 0.46, 0.27], [0.5, 0.36, 0.26, 0.26], [0.5, 0.8, 0.28, 0.16]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill(); (g.fillStyle = '#efe0ac'), g.beginPath(), g.arc(w * 0.5, h * 0.27, h * 0.12, 0, 7), g.fill(); says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', w / 2, h * 0.6, w * 0.84, 'slab', h * 0.17, '#3a231c'); (g.fillStyle = '#6b4a30'), g.fillRect(w * 0.3, h * 0.73, w * 0.4, 3), g.fillRect(w * 0.36, h * 0.79, w * 0.28, 2); };
const atom = (g, w, h) => {
  ground(g, w, h, '#a9a29b'); const s = h * 0.36; ground2(g, w * 0.06, s, w * 0.88, h - s, '#8a837c'), ground2(g, w * 0.09, s + 6, w * 0.24, h - s - 12, '#3a3c3c'), ground2(g, w * 0.38, s + 6, w * 0.53, h - s - 12, '#4a2a2c');
  (g.strokeStyle = 'rgba(205,205,200,.55)'), (g.lineWidth = 1), g.beginPath(); for (let x = w * 0.09 - h; x < w * 0.91; x += 9) for (const d of [1, -1]) g.moveTo(x + (d > 0 ? 0 : h), s + 6), g.lineTo(x + (d > 0 ? h : 0), h); g.stroke();
  ground2(g, 0, 0, w, s, '#aaa39c'), ground2(g, w * 0.33, s, w * 0.05, h - s, '#9a938c'), ground2(g, 0, s, w * 0.06, h - s, '#4b4644'), ground2(g, w * 0.94, s, w * 0.06, h - s, '#4b4644'), ground2(g, w * 0.17, h * 0.56, w * 0.08, h * 0.12, '#e9e7df');
  (g.strokeStyle = '#c03a34'), (g.lineWidth = 3); for (let k = 0; k < 3; k++) g.beginPath(), g.ellipse(w * 0.13, s * 0.48, s * 0.4, s * 0.14, (k * Math.PI) / 3, 0, 7), g.stroke();
  says(g, 'atom', w * 0.31, s * 0.7, w * 0.18, 'plain', s * 0.34, '#c03a34', 800), says(g, 'ΣΥΣΤΗΜΑΤΑ', w * 0.69, s * 0.3, w * 0.4, 'plain', s * 0.33, '#c03a34'), says(g, 'ΠΥΡΟΠΡΟΣΤΑΣΙΑΣ', w * 0.69, s * 0.7, w * 0.54, 'plain', s * 0.33, '#c03a34');
};
const travel = (g, w, h) => { const s = h * 0.24; ground(g, w, h, '#4b4039'), ground2(g, 0, 0, w, s, '#e6e4de'), says(g, 'VOLGA TRAVEL', w / 2, s * 0.34, w * 0.9, 'slab', s * 0.56, '#23262c'), says(g, 'ΓΡΑΦΕΙΟ ΤΟΥΡΙΣΜΟΥ', w / 2, s * 0.77, w * 0.8, 'plain', s * 0.3, '#23262c'); ground2(g, w * 0.02, s, w * 0.2, h - s, '#1d1c1d'), ground2(g, w * 0.24, s, w * 0.6, h - s, '#5f9db6'), ground2(g, w * 0.24, h * 0.72, w * 0.6, h * 0.28, '#49788c'); (g.fillStyle = '#e8edf0'), g.beginPath(), g.ellipse(w * 0.66, h * 0.4, w * 0.14, h * 0.025, -0.3, 0, 7), g.fill(), says(g, 'Волга Травел', w * 0.54, h * 0.56, w * 0.5, 'plain', h * 0.1, '#b9343a'); };
const copies = (g, w, h) => { ground(g, w, h, '#b27a3f'); ground2(g, w * 0.08, h * 0.02, w * 0.86, h * 0.36, '#4a4d4c'), (g.fillStyle = '#d8d6cf'); for (let x = w * 0.1; x < w * 0.92; x += 9) g.fillRect(x, h * 0.03, 2, h * 0.33); ground2(g, w * 0.08, h * 0.38, w * 0.86, h * 0.09, '#dedbd2'), ground2(g, w * 0.08, h * 0.47, w * 0.86, h * 0.53, '#6d6a62'); for (let k = 0; k < 24; k++) ground2(g, w * (0.12 + 0.1 * (k % 4)), h * (0.52 + 0.07 * ((k / 4) | 0)), w * 0.08, h * 0.05, ['#b8322c', '#d9b03a', '#c9c5ba'][k % 3]); ground2(g, w * 0.58, h * 0.5, w * 0.32, h * 0.46, '#a7aca8'); };
const vertical = (g, w, h) => { ground(g, w, h, '#c5beb4'); [...'ΦΩΤΟΤΥΠΙΕΣ'].forEach((t, k) => says(g, t, w / 2, h * (0.06 + 0.098 * k), w * 0.8, 'plain', h * 0.075, '#f3f0ea')); };
const dirty = (g, w, h) => { ground(g, w, h, '#c9c2b8'); for (let k = 0; k < 5; k++) scrawl(g, w * 0.08, h * (0.2 + 0.18 * k), w * 0.28, ['#3a3836', '#5b4a7a'][k % 2], 4); };
const shutterTag = (g, w, h) => { roller('#45413f', '#2c2927')(g, w, h), scrawl(g, w * 0.3, h * 0.62, h * 0.2, '#8f8d89', 3); };
const arcade = {
  name: 'tsaldari-deligiorgi arcade', at: AT, seed: 25655, levels: 8, gf: 5.6, fh: 2.95, back: 0, first: 1, sun: true, paint: PINK, slab: [0.24, 0xcbb8a6], flats: { rail: 'glass', iron: 0xb4c4c6, cloth: 0x1f6b52, stripes: false },
  ring: [[-25.9, -17.3, 2], [-24.5, -18.1, 2], [-27.2, -22.8, 2], [-32.6, -19.8, 2], [-34.8, -23.6, 2], [-32.4, -25, 2], [-33.4, -26.8, 2], [-31, -28, 0], [-21.6, -33.8, 1], [-9.7, -13, 1], [-11.1, -12.2, 1], [-9.1, -8.7, 1], [-18, -3.7, 0]],
  frames: { D: { wall: 8 }, G: { wall: 9 }, C: { wall: 10 }, T: { wall: 11 }, A: { wall: 11, from: [0, -2.6], to: [9.15, -2.6] }, B: { wall: 8, from: [-1.4, -2.6], to: [23.9, -2.6] }, e1: { wall: 11, from: [0, 0], to: [0, -2.6] }, e2: { wall: 8, from: [23.9, -2.6], to: [23.9, 0] } },
  storeys: { 8: [[0.6, 'blind'], [8.2, 'flats'], [15.8, 'flats'], [23.4, 'flats'], [23.96, 'blind']], 9: [[1.61, 'blind']], 10: [[4.03, 'blind']], 11: [[1, 'blind'], [9.2, 'flats'], [10.21, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0x57504b], ['B', 0, 7.4, -0.8, 5.6, 0, 0x635a50], ['B', 7.4, null, -0.8, 5.6, 0, 0x8b837a, 0.4], ['e1', 0, null, -0.8, 5.6, 0, PALE, 0.5], ['e2', 0, null, -0.8, 5.6, 0, PALE, 0.5]],
  panes: [['B', 11.4, 14.9, 3.7, 5, 0.05, BIG, OFFICE, 2], ['B', 15.4, 17.5, 0, 2.6, 0.05, DOOR], ['B', 22.9, 25, 0.2, 2.8, 0.05, SHOP, SMALL], ['A', 0.4, 2.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['T', 0, 10.21, 5.15, 5.6, -0.4, 0, BEAM], ['C', 0, 4.03, 5.15, 5.59, -0.4, 0, BEAM], ['D', 0, 23.96, 5.15, 5.6, -0.4, 0, BEAM],
    ...[[0, 0.6, PALE], [3.2, 3.8, PALE], [5.7, 6.2, DARK], [9.6, 10.2, DARK]].map(([a, z, c]) => ['T', a, z, -0.8, 5.15, -0.6, 0, c]),
    ...[[0, 0.8, DARK], [5.5, 6.2, DARK], [9.3, 9.8, PALE], [13.2, 13.8, PALE], [16.4, 17.1, PALE], [19.7, 20.5, PALE], [23, 23.9, PALE]].map(([a, z, c]) => ['D', a, z, -0.8, 5.15, -0.65, 0, c]),
    ['B', 15.2, 16.1, 3.3, 4, 0, 0.35, 0xc9c7c0], ['B', 16.6, 17.5, 3.3, 4, 0, 0.35, 0xc9c7c0], ['B', 18.1, 22.4, 3.75, 4.9, 0, 0.25, 0xb9b6ae],
  ],
  floors: [['T', [[0, 0], [10.21, 0], [10.21, -2.65], [0, -2.65]], 5.12, false, 0x9b9186], ['D', [[0, 0], [23.93, 0], [23.93, -2.65], [-1.4, -2.65], [-1.4, -1.57], [0, -1.57]], 5.12, false, 0x9b9186]],
  cloths: [['A', 3.4, 9.1, 3.7, 1.4, 0.5, AWNING], ['B', 0.1, 6.6, 3.7, 1.4, 0.5, AWNING]],
  boards: [
    ['A', 6.5, 8.6, 3.75, 5.05, 0.08, 'koulouri', 0.25], ['B', 2.2, 4.4, 3.75, 5.05, 0.08, 'koulouri', 0.25], ['A', 3.5, 5.6, 0, 2.7, 0.06, 'grey'], ['A', 6, 8.8, 0, 2.7, 0.06, 'tagged'], ['B', 1, 3.9, 0, 2.8, 0.06, 'grey'], ['B', 4.1, 6.9, 0, 2.8, 0.06, 'grey'],
    ['B', 7.6, 10.7, 0, 4.9, 0.06, 'copies', 0.12], ['B', 11.3, 15, 0, 3.6, 0.06, 'atom', 0.08], ['B', 18.1, 22.4, 0, 3.7, 0.06, 'travel', 0.1], ['D', 9.32, 9.78, 1.8, 4.9, 0.03, 'letters'], ['T', 3.22, 3.78, 0.2, 2.6, 0.03, 'dirty'], ['D', 23.05, 23.85, 0.2, 2.6, 0.03, 'dirty'],
  ],
  pictures: { koulouri: [230, 142, koulouri], grey: [150, 140, roller('#45413f', '#2c2927')], tagged: [260, 250, shutterTag], copies: [250, 395, copies], atom: [400, 389, atom], travel: [430, 370, travel], letters: [46, 310, vertical], dirty: [60, 200, dirty] },
  glows: [['B', 9.2, 1.2, 2.6, 2, 1.8, 1.2]],
  rails: [['T', -1.4, 4.5, 0, 0.95, 4.3, 'bars', 0x4a504c]],
  street: [['mulberry', 'T', 1, 3.5, 0.9], ['cabinet', 'T', 8.4, 3.4]],
};

const GLASS = 0x8fb0b4, STEEL = 0x5d686c, RUST = 0xb8703a;
const orange = (g, w, h) => { ground(g, w, h, '#c98a35'); (g.fillStyle = 'rgba(70,40,10,.3)'), g.fillRect(w * 0.5, 0, 2, h), g.fillRect(0, h * 0.5, w, 2); (g.fillStyle = '#3b2a1c'), g.beginPath(), g.moveTo(w * 0.07, h * 0.36), g.lineTo(w * 0.13, h * 0.3), g.lineTo(w * 0.19, h * 0.36), g.lineTo(w * 0.19, h * 0.5), g.lineTo(w * 0.13, h * 0.56), g.lineTo(w * 0.07, h * 0.5), g.fill(); for (let k = 0; k < 7; k++) g.fillRect(w * (0.23 + 0.04 * k), h * 0.34, w * 0.025, h * 0.07), g.fillRect(w * (0.23 + 0.04 * k), h * 0.45, w * 0.025, h * 0.07); };
const skyGlass = (g, w, h) => { ground(g, w, h, '#56707c'); ['#6d8a99', '#7f9ba8', '#5f7b8d', '#7490a0'].forEach((c, k) => { ground2(g, (w * k) / 4 + 2, 2, w / 4 - 4, h * 0.56, c), ground2(g, (w * k) / 4 + 2, h * 0.62, w / 4 - 4, h * 0.36, '#46606e'); }); };
const lift = (k) => 3.1 + 3.1 * k;
const glass = {
  name: 'tsaldari-deligiorgi glass', at: AT, seed: 25656, levels: 5, gf: 3.1, fh: 3.1, back: 0, first: 9, paint: 0x8b979a, slab: [0.1, STEEL],
  ring: [[-35, -3.1, 2], [-31.5, -5.4, 2], [-33.9, -9.6, 2], [-37.9, -7.2, 0], [-39.4, -9.8, 2], [-44.7, -15.7, 2], [-38.6, -19.4, 2], [-41, -23.2, 2], [-46.7, -20.4, 2], [-47.9, -21.7, 1], [-44.8, -27.9, 1], [-40.7, -30.1, 2], [-38.1, -25.2, 2], [-39.1, -24.4, 2], [-36.4, -20.2, 2], [-34.1, -21.4, 0], [-31.8, -18.1, 2], [-27.9, -20.4, 2], [-24.3, -14.6, 2], [-32.2, -10.3, 2], [-29.8, -6.7, 2], [-22.2, -11.1, 0], [-18, -3.7, 1], [-31.2, 3.5, 0]],
  frames: { G: { wall: 22 } },
  storeys: { 22: [[15.04, 'blind']] },
  plain: [['G', 0, null, -0.8, 3.1, 0, 0x56504b]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [k % 2 ? ['G', 0.3, 6.9, lift(k) + 1, lift(k) + 3, 0.04, BIG, OFFICE, 4, k + 1] : ['G', 10.2, 14.8, lift(k) + 1, lift(k) + 3, 0.04, BIG, OFFICE, 3, k + 1], ['G', 7, 10.1, lift(k) + 1.7, lift(k) + 3, 0.04, BIG, OFFICE, 2, k + 1]]), ['G', 3.6, 6.4, 0.1, 2.5, 0.05, BIG, OFFICE, 2], ['G', 12, 14.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0, 1, 2, 3].flatMap((k) => [['G', 0.2, 14.9, lift(k), lift(k) + 0.95, 0, 0.12, GLASS], ['G', 7, 10.1, lift(k) + 1, lift(k) + 1.65, 0, 0.1, RUST], k % 2 ? ['G', 0, 10.1, lift(k) + 0.5, lift(k) + 1.15, 0.5, 0.58, STEEL] : ['G', 9.9, 15, lift(k) + 0.6, lift(k) + 1.2, 0.5, 0.58, STEEL], ['G', 0, 15, lift(k) - 0.06, lift(k) + 0.06, 0, 0.6, STEEL]]),
    ['G', 0, 15, 15.5, 16.3, -0.1, 0.12, GLASS], ['G', 0, 0.35, 16.3, 18.3, -0.35, 0, 0xc9cbc8], ['G', 14.65, 15, 16.3, 18.3, -0.35, 0, 0xc9cbc8], ['G', 7.3, 7.5, 16.3, 18.3, -0.35, 0, 0xc9cbc8], ['G', 0, 15, 17.7, 18.4, -0.35, 0.12, GLASS],
  ],
  boards: [['G', 7, 11.4, 0, 2.85, 0.07, 'orange'], ...[0, 1, 2, 3].map((k) => (k % 2 ? ['G', 10.2, 14.8, lift(k) + 1, lift(k) + 3, 0.05, 'sky'] : ['G', 0.3, 6.9, lift(k) + 1, lift(k) + 3, 0.05, 'sky']))],
  pictures: { sky: [300, 100, skyGlass], orange: [400, 259, orange] },
  street: [['mulberry', 'G', 1.5, 3.5, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_24': { 5031: centre, 5022: mansion, 5024: fire }, '14_23': { 25655: arcade, 25656: glass } };
