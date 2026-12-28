// Λεωφόρος Αλεξάνδρας, the ΤΥΠΕΤ clinic with its low house on the avenue, and the salmon office block beside it. Measured on Mapillary 993947792847909, 1350054532948116, 1023738052618676, 1215194086912088 and 1709293036335662 (May 2025),
// and on 1371900363231230, 1352933791870656 and 376336147431424 (February 2022) for what cars and leaves hid later.
// The map has the clinic (seven storeys, back streets) and the low house (three, on the avenue) as one house of one height. So the clinic keeps the number 19453 without its arm to the avenue,
// and the low house stands on frames of the salmon block, whose front is in one line with it.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [393, -1705];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Strokes that look like graffiti and say nothing. */
const scrawl = (g, x, y, w, h, col, seed, thick) => {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.7)), a = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const X = () => x + a * (k + 0.05 + 1.0 * r()), Y = () => y + h * r();
    g.beginPath(), g.moveTo(x + a * (k + 0.15), y + h * (0.75 + 0.25 * r())), g.bezierCurveTo(X(), y, X(), y + h * 0.1, X(), Y()), g.bezierCurveTo(X(), Y(), X(), y + h, x + a * (k + 1), y + h * (0.5 + 0.4 * r())), g.stroke();
  }
};
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 4; k < y + h; k += 8) g.fillRect(x, k, w, 2.5); };

const tiles = (g, w, h) => {
  ground(g, w, h, '#8f675b'); const r = dice(9);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) (g.fillStyle = `rgba(${r() < 0.5 ? '60,25,18' : '215,150,128'},${0.09 * r()})`), g.fillRect((x * w) / 6, (y * h) / 5, w / 6, h / 5);
  (g.fillStyle = 'rgba(70,38,30,.45)'); for (let y = 0; y < 5; y++) g.fillRect(0, (y * h) / 5, w, 1.5); for (let x = 1; x < 6; x++) g.fillRect((x * w) / 6, 0, 1.2, h);
};
const curtain = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#7fa9cf'), f.addColorStop(1, '#4b7fb4'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(31);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) (g.fillStyle = `rgba(${r() < 0.5 ? '18,45,85' : '205,226,240'},${0.2 * r()})`), g.fillRect((x * w) / 5, (y * h) / 3, w / 5, h / 3);
  (g.fillStyle = '#1e2a38'); for (let y = 0; y <= 3; y++) g.fillRect(0, (y * h) / 3 - 2, w, 4); for (let x = 0; x <= 5; x++) g.fillRect((x * w) / 5 - 2, 0, 4, h);
};
const left = (g, w, h) => {
  slats(g, 0, 0, w, h * 0.61, '#8b877f', '#625e58'), scrawl(g, w * 0.08, h * 0.22, w * 0.84, h * 0.24, '#6fc3ab', 5, 9), scrawl(g, w * 0.45, h * 0.1, w * 0.45, h * 0.09, '#b45a78', 8, 3);
  (g.fillStyle = '#2b2927'), g.fillRect(0, h * 0.61, w, h * 0.04), (g.fillStyle = '#a9aca2'), g.fillRect(0, h * 0.65, w, h * 0.35);
  scrawl(g, w * 0.03, h * 0.68, w * 0.5, h * 0.28, '#1d2422', 12, 10), scrawl(g, w * 0.4, h * 0.7, w * 0.55, h * 0.24, '#3d8f72', 21, 7), scrawl(g, w * 0.5, h * 0.72, w * 0.4, h * 0.2, '#a8453c', 33, 3);
};
const middle = (g, w, h) => {
  slats(g, 0, 0, w, h, '#8e8a81', '#66625b'), scrawl(g, w * 0.05, h * 0.6, w * 0.4, h * 0.3, '#3a3836', 41, 4), scrawl(g, w * 0.5, h * 0.55, w * 0.42, h * 0.36, '#4a4346', 57, 5);
  scrawl(g, w * 0.25, h * 0.62, w * 0.3, h * 0.2, '#a4574d', 63, 3), scrawl(g, w * 0.6, h * 0.42, w * 0.3, h * 0.1, '#7d5b8c', 77, 4);
};
const right = (g, w, h) => { slats(g, 0, 0, w, h, '#77737a', '#55515a'), scrawl(g, w * 0.05, h * 0.1, w * 0.6, h * 0.8, '#5f3f70', 15, 8), scrawl(g, w * 0.45, h * 0.15, w * 0.5, h * 0.7, '#4c345c', 19, 6); };
const garden = (g, w, h) => { ground(g, w, h, '#c9c7bf'); for (let k = 0; k < 5; k++) scrawl(g, w * (0.02 + 0.19 * k), h * 0.2, w * 0.17, h * 0.65, k % 3 ? '#22211f' : '#5d7d68', 91 + k * 7, 5); };
const stones = (g, w, h) => {
  ground(g, w, h, '#6f675a'); const r = dice(23);
  for (let y = 0; y < 5; y++) for (let x = -1; x < 15; x++) (g.fillStyle = ['#918573', '#7f7566', '#a09480', '#867a66'][Math.floor(4 * r())]), g.fillRect(((x + (y % 2) / 2 + 0.15 * r()) * w) / 14, (y * h) / 5 + 2, w / 14 - 4, h / 5 - 4);
};
const hung = (g, w, h) => { // the sign in the garden that the creeper climbs over
  ground(g, w, h, '#e6e4e0'), (g.fillStyle = '#b3272b'), g.fillRect(0, h * 0.82, w, h * 0.18);
  says(g, 'ΥΓΕΙΑΣ', w / 2, h * 0.16, w * 0.9, 'serif', h * 0.17, '#b3272b'), says(g, 'ΜΕΛΑΘΡΟΝ', w / 2, h * 0.35, w * 0.9, 'serif', h * 0.17, '#b3272b');
  says(g, 'Γενική Κλινική', w / 2, h * 0.53, w * 0.8, 'serif', h * 0.12, '#b3272b'), says(g, 'ΤΥΠΕΤ', w / 2, h * 0.69, w * 0.7, 'serif', h * 0.15, '#b3272b');
};
const typet = (g, w, h) => { ground(g, w, h, '#45423f'), says(g, 'ΤΥΠΕΤ', w / 2, h * 0.54, w * 0.96, 'plain', h * 0.98, '#e03a2c', 800); };

const storeys = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 6 + 3.3 * k);
const GREY = 0x7b7875, RED = 0xa8332a, IRON = 0x3a3836, BROWN = 0x82625a, SHEET = 0xb4b1aa;
/** Balcony or eaves of the low house: grey, with the red edge below that one knows it by. */
const ledge = (a, z, y, thick, out, inner = 0) => [['P', a, z, y, y + thick, inner, out, GREY], ['P', a - 0.03, z + 0.03, y - 0.1, y, 0.02, out + 0.03, RED]];
const salmon = {
  name: 'alexandras-h4 salmon', at: AT, seed: 29190, levels: 9, gf: 6, fh: 3.3, back: 0, first: 9, paint: 0xb3aca0, slab: [0.2, 0x8c5a4c],
  ring: [[0.7, -2, 0], [15.3, 0.6, 2], [11.8, 20.4, 1], [-3, 17.8, 0]],
  frames: {
    F: { wall: 1 }, S: { wall: 2 }, P: { wall: 2, from: [15.01, 0], to: [29.07, 0] }, L: { wall: 2, from: [19.21, -1.6], to: [24.41, -1.6] }, l: { wall: 2, from: [19.21, 0], to: [19.21, -1.6] }, r: { wall: 2, from: [24.41, -1.6], to: [24.41, 0] },
    E: { wall: 2, from: [29.07, 0], to: [29.07, -20] }, B: { wall: 2, from: [29.07, -20], to: [15.01, -20] }, G: { wall: 2, from: [15.25, 0.1], to: [15.9, 5] },
  },
  storeys: { 1: [[20.11, 'blind']], 2: [[15.01, 'blind']] },
  plain: [
    ['S', 0, null, -0.8, 6, 0, BROWN], ['F', 0, null, -0.8, 6, 0, 0xb3aca0],
    ['P', 0, 4.2, -0.8, 10.2, 0, GREY, 0.3], ['P', 9.4, null, -0.8, 10.2, 0, GREY, 0.3], ['P', 4.2, 9.4, -0.8, 3.4, 0, GREY, 0.3], ['P', 4.2, 9.4, 9.5, 10.2, 0, GREY],
    ['L', 0, null, 3.4, 9.5, 0, 0x65625f], ['l', 0, null, 3.4, 9.5, 0, GREY], ['r', 0, null, 3.4, 9.5, 0, GREY], ['E', 0, null, -0.8, 10.2, 0, GREY], ['B', 0, null, -0.8, 10.2, 0, GREY],
  ],
  panes: [
    ...storeys.flatMap((y, k) => [['S', 1.5, 2.75, y + 0.95, y + 2.4, 0.06, BIG, OFFICE, 1, k + 1], ['S', 12.2, 13.45, y + 0.95, y + 2.4, 0.06, BIG, OFFICE, 1, k + 1]]),
    ...[5, 6.9, 8.8].map((u) => ['S', u, u + 1, storeys[7] + 0.95, storeys[7] + 2.1, 0.06, BIG, OFFICE, 1, 8]), ['S', 11.6, 13.7, 0, 3.4, 0.05, BIG, OFFICE, 2],
    ...[3.4, 6.5].flatMap((y, k) => [['P', 1, 2.3, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['P', 10.7, 12, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['L', 0.5, 1.8, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['L', 3.2, 4.5, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1]]),
    ['P', 4.6, 6, 1.1, 2.5, 0.04, BIG, OFFICE], ['P', 7.4, 8.8, 1.1, 2.5, 0.04, BIG, OFFICE], ['P', 10.7, 12.1, 1.1, 2.5, 0.04, BIG, OFFICE],
  ],
  boxes: [
    ['S', 0.5, 3.7, 4.4, 4.8, 0, 0.25, SHEET], ['S', 11.25, 14.45, 4.4, 4.8, 0, 0.25, SHEET], ['F', 0, 20.1, 13.6, 14.3, 0, 0.03, 0xc6c0b5], ['F', 0, 20.1, 20.2, 20.9, 0, 0.03, 0xc6c0b5],
    ...[3.2, 6.3].flatMap((y) => [...ledge(0.7, 3.5, y, 0.2, 1), ...ledge(3.9, 9.9, y, 0.2, 1.2, -1.58), ...ledge(10.3, 13.6, y, 0.2, 1)]), ...ledge(0.7, 3.5, 9.6, 0.15, 1.1), ...ledge(3.9, 9.9, 9.6, 0.15, 1.4), ...ledge(10.3, 13.6, 9.6, 0.15, 1.1),
    ['P', 9.2, 9.9, 6.5, 7.3, 1.05, 1.18, GREY], ['P', 4.4, 9.4, 0.92, 1.02, 0, 0.08, RED],
    ['G', 0, 4.94, -0.8, 0.9, -0.25, 0, 0xb9b7af], ['P', 1, 1.9, -0.8, 1.8, 4.7, 5.4, 0xbdbab1], ['P', 3.3, 4.2, -0.8, 1.6, 4.7, 5.4, 0x8f8c86], ['P', 4.2, 10.6, -0.8, 0.7, 4.95, 5.25, 0x8d8270], ['P', 10.6, 11.1, -0.8, 1.2, 4.9, 5.3, 0xc4c1b8],
    ['P', 1.95, 3.55, 4.3, 5.9, 4.0, 4.06, 0xa9a6a0],
  ],
  floors: [['P', [[0, 0], [14.06, 0], [14.06, -20], [0, -20]], 9.85, true, 0x9a968e], ['P', [[4.2, 0], [9.4, 0], [9.4, -1.6], [4.2, -1.6]], 9.5, false, GREY]],
  rounds: [['S', 7.35, -5.85, 7.35, 5, 6.2, 0xb5ae9f, -37.3, 37.3], ['S', 4.05, 0.1, 0.36, -0.8, 5, 0x9c9c97], ['S', 10.75, 0.1, 0.42, -0.8, 5, 0x9c9c97], ['P', 3.7, 4.1, 0.13, -0.8, 7.6, 0x4b3a2d], ['P', 3.7, 4.1, 0.3, 0.6, 5.8, 0x42542c], ['P', 8.3, 1.8, 0.06, -0.8, 8, 0x9a9c9c], ['P', 11, 1.8, 0.06, -0.8, 8, 0x9a9c9c]],
  rails: [
    ...[3.4, 6.5].flatMap((y) => [['P', 0.7, 3.5, y, 0.9, 0.95, 'ornate', IRON], ['P', 3.9, y > 5 ? 9.2 : 9.9, y, 0.9, 1.15, 'ornate', IRON], ['P', 10.3, 13.6, y, 0.9, 0.95, 'ornate', IRON]]),
    ['P', 4.2, 10.6, 0.7, 0.95, 5.1, 'ornate', IRON], ['P', 11.1, 13.6, 0, 1.4, 5.1, 'bars', IRON],
  ],
  boards: [
    ['S', 4.55, 10.4, storeys[7], storeys[7] + 3.3, 0.02, 'alexandras-h4 tiles'], ...storeys.slice(0, 7).map((y) => ['S', 4.55, 10.4, y, y + 3.3, 0.03, 'alexandras-h4 curtain']),
    ...storeys.flatMap((y) => [['S', 0, 4.55, y, y + 3.3, 0.02, 'alexandras-h4 tiles'], ['S', 10.4, 15.01, y, y + 3.3, 0.02, 'alexandras-h4 tiles']]),
    ['S', 0.6, 3.65, 0, 4.4, 0.05, 'alexandras-h4 left'], ['S', 4.4, 10.35, 0, 4.98, 0.05, 'alexandras-h4 middle'], ['S', 11.3, 14.4, 3.4, 4.4, 0.08, 'alexandras-h4 right'],
    ['P', 7.1, 9.9, 6.65, 7.45, 1.25, 'alexandras-h4 typet', 0.4], ['P', 1.95, 3.55, 4.3, 5.9, 4.1, 'alexandras-h4 hung'], ['G', 0, 4.94, 0, 0.88, 0.03, 'alexandras-h4 garden'], ['P', 4.22, 10.58, 0, 0.68, 5.28, 'alexandras-h4 stones'],
  ],
  pictures: {
    'alexandras-h4 tiles': [180, 132, tiles], 'alexandras-h4 curtain': [300, 170, curtain], 'alexandras-h4 left': [274, 396, left], 'alexandras-h4 middle': [536, 448, middle], 'alexandras-h4 right': [280, 90, right],
    'alexandras-h4 typet': [308, 88, typet], 'alexandras-h4 hung': [192, 192, hung], 'alexandras-h4 garden': [500, 78, garden], 'alexandras-h4 stones': [560, 60, stones],
  },
  street: [
    ['clear', 'S', -0.7, 10.6, 1.5, 'tree'], ['bush', 'P', 1.2, 1.4, 0.6], ['thicket', 'P', 5.2, 3.6, 0.45], ['thicket', 'P', 7.4, 3.6, 0.5], ['thicket', 'P', 9.6, 3.6, 0.45], ['bush', 'P', 13.2, 1.8, 0.9],
  ],
};

const STEEL = 0x8f949c, DARK = 0x3a3835, BAND = 0x9c2a22, PALE = 0xc3c7cc;
const panel = (g, w, h) => { // metal sheets, with the joints that show from the street
  ground(g, w, h, '#969ba3'); const r = dice(3);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) (g.fillStyle = `rgba(${r() < 0.5 ? '50,55,65' : '225,230,236'},${0.13 * r()})`), g.fillRect((x * w) / 4, (y * h) / 3, w / 4, h / 3);
  (g.fillStyle = 'rgba(45,48,56,.6)'); for (let y = 0; y < 3; y++) g.fillRect(0, (y * h) / 3, w, 1.6); for (let x = 0; x < 4; x++) g.fillRect((x * w) / 4, 0, 1.6, h);
};
const words = (back, lines) => (g, w, h) => { ground(g, w, h, back); for (const [text, y, size] of lines) says(g, text, w / 2, h * y, w * 0.95, 'serif', h * size, '#b8242a'); };
const tower = (g, w, h) => { ground(g, w, h, '#969ba3'); [...'ΥΓΕΙΑΣ ΜΕΛΑΘΡΟΝ'].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.5)) / 15, w * 0.95, 'serif', h / 16.5, '#b8242a')); };
const cross = (g, w, h) => { ground(g, w, h, '#969ba3'), (g.fillStyle = '#eceae6'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#c8242a'), g.fillRect(w * 0.4, h * 0.18, w * 0.2, h * 0.64), g.fillRect(w * 0.18, h * 0.4, w * 0.64, h * 0.2); };

const up = [0, 1, 2, 3].map((k) => 5 + 3.3 * k), LONG = { A: 22.55, B: 11.04, C: 33.45 };
const bands = Object.entries(LONG).flatMap(([f, z]) => (f === 'C' ? [[0, 5.2], [9, z]] : [[0, z]]).flatMap(([a, b]) => [[f, a, b, 1.8, 2, 0, 0.04, BAND], [f, a, b, 4.3, 4.5, 0, 0.04, BAND]]));
const clinic = {
  name: 'alexandras-h4 clinic', at: AT, seed: 19453, levels: 5, gf: 5, fh: 3.3, back: 0, first: 9, paint: STEEL, slab: [0.2, STEEL],
  ring: [[-24.6, -13.9, 1], [-20.1, -36, 1], [-9.3, -33.7, 1], [18.7, -15.4, 0], [16, -1.5, 2], [15.3, 0.6, 0], [0.7, -2, 2], [2.1, -11.4, 2], [-5.7, -10.4, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 }, C: { wall: 2 }, c: { wall: 4 }, d: { wall: 6 }, e: { wall: 7 } },
  storeys: { 0: [[LONG.A, 'blind']], 1: [[LONG.B, 'blind']], 2: [[LONG.C, 'blind']], 4: [[2.22, 'blind']], 6: [[9.51, 'blind']], 7: [[7.87, 'blind']] },
  plain: [...'ABC'].map((f) => [f, 0, null, -0.8, 5, 0, DARK]).concat([...'cde'].map((f) => [f, 0, null, -0.8, 5, 0, STEEL])),
  panes: [
    ...up.flatMap((y, k) => [3, 6.2].map((u) => ['A', u, u + 1.2, y + 0.9, y + 2.4, 0.06, BIG, OFFICE, 1, k + 1])),
    ...up.flatMap((y, k) => (k === 2 ? [8.8] : [8.8, 11.4, 14, 16.6]).map((u) => ['A', u, u + 1.3, y + 0.9, y + 2.4, 0.66, BIG, OFFICE, 1, k + 1])),
    ...up.flatMap((y, k) => (k === 1 ? [1, 3] : [1, 3, 5.6, 7.6]).map((u) => ['B', u, u + 1.2, y + 0.9, y + 2.5, 0.06, BIG, OFFICE, 1, k + 1])),
    ...up.map((y, k) => ['C', 0.4, 33, y + 0.1, y + 2.7, 0.04, BIG, OFFICE, 12, k + 1]),
    ...[6.6, 11.3].map((u) => ['A', u, u + 1, 2.4, 3.9, 0.05, BIG, OFFICE, 1, 0]), ...[2.3, 4.2, 6.1, 7.9].map((u) => ['B', u, u + 0.9, 2.3, 3.9, 0.05, BIG, OFFICE, 1, 0]), ...[1.6, 11.4, 15.4, 19, 21.4, 24, 27].map((u) => ['C', u, u + 0.9, 2.4, 3.9, 0.05, BIG, OFFICE, 1, 0]),
    ['C', 5.5, 8.7, 0.45, 3.7, 0.05, BIG, OFFICE, 4],
  ],
  boxes: [
    ...bands, ['A', 8, 20.8, 5, 18.2, 0, 0.6, STEEL], ['A', 0, LONG.A, 18, 18.5, 0, 0.7, PALE], ['B', 0, LONG.B, 18, 18.5, 0, 0.2, PALE],
    ...[...up, 18.2].map((y) => ['C', 0, LONG.C, y - 0.2, y + 0.95, 0, 1.3, PALE]), ...[2.6, 8.1, 13.6, 19.1, 24.6, 30.1].map((u) => ['C', u, u + 0.3, 5, 19.4, 1.31, 1.6, BAND]),
    ['C', 5, 9.2, 0, 0.15, 0, 1.2, 0xc9c6bf], ['C', 5, 9.2, 0.15, 0.3, 0, 0.85, 0xc9c6bf], ['C', 5, 9.2, 0.3, 0.45, 0, 0.5, 0xc9c6bf], ['C', 5, 9.2, 3.85, 4.75, 0, 0.9, 0x77777a],
  ],
  boards: [
    ...up.flatMap((y) => [['A', 0, 4, y, y + 3.3, 0.02, 'alexandras-h4 panel'], ['A', 4, 8, y, y + 3.3, 0.02, 'alexandras-h4 panel'], ...[8, 12.2667, 16.5333].map((u) => ['A', u, u + 4.2667, y, y + 3.3, 0.62, 'alexandras-h4 panel']), ['B', 0, 4.8, y, y + 3.3, 0.02, 'alexandras-h4 panel'], ['B', 4.8, 9.6, y, y + 3.3, 0.02, 'alexandras-h4 panel']]),
    ['A', 11, 18.6, 12.5, 14.3, 0.7, 'alexandras-h4 name', 0.3], ['A', 19, 20.5, 12.6, 14.1, 0.7, 'alexandras-h4 cross', 0.3], ['B', 5, 9.3, 9, 11, 0.1, 'alexandras-h4 small', 0.3], ['B', 9.75, 10.65, 6.6, 17.9, 0.1, 'alexandras-h4 tower', 0.3], ['B', 9.6, 10.8, 5.2, 6.4, 0.1, 'alexandras-h4 cross', 0.3],
    ['C', 5.2, 9, 3.95, 4.65, 0.93, 'alexandras-h4 door', 0.4],
  ],
  pictures: {
    'alexandras-h4 panel': [160, 132, panel], 'alexandras-h4 name': [532, 126, words('#969ba3', [['ΥΓΕΙΑΣ ΜΕΛΑΘΡΟΝ', 0.28, 0.44], ['Γενική Κλινική ΤΥΠΕΤ', 0.75, 0.34]])], 'alexandras-h4 small': [300, 140, words('#969ba3', [['Γενική Κλινική', 0.28, 0.36], ['ΤΥΠΕΤ', 0.74, 0.4]])],
    'alexandras-h4 tower': [56, 700, tower], 'alexandras-h4 cross': [120, 120, cross], 'alexandras-h4 door': [380, 70, words('#8a8a8c', [['Γενική Κλινική ΤΥΠΕΤ', 0.53, 0.62]])],
  },
  glows: [['C', 7.1, 1.4, 3, 2.4, 2.4, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_20': { 29190: salmon, 19453: clinic } };
