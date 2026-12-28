// Αγίου Κωνσταντίνου by the church: two hotels and the block between them and the square. Mapillary 122299213759885, 1021727992050430, 1802235630108375, 3177079199227781 and 406473297970002 (all April 2022).
// These photos lie about 1.7 m too far south and 1 m too far west against the map; the numbers here are corrected for it. The pavement of the game is wider than the real one: what stands at the kerb keeps its place at the kerb.
import { OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-906, -1029];
const IRON = 0x3d3a36;

const PINK = 0xe2977a, TRIM = 0xdcc08a, MARBLE = 0xcfcac0;
/** Louvred shutters in a frame, half open or shut. */
const shutters = (frame, leaf, gap) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.15, b = w * 0.7, top = h * 0.07; (g.fillStyle = '#191613'), g.fillRect(a, top, b, h - top);
  for (const x of [a, a + b * (0.5 + gap / 2)]) { (g.fillStyle = leaf), g.fillRect(x, top + 3, b * (0.5 - gap / 2) - 2, h - top - 3); (g.fillStyle = 'rgba(0,0,0,.38)'); for (let y = top + 9; y < h - 6; y += 7) g.fillRect(x + 4, y, b * (0.5 - gap / 2) - 10, 3); }
};
function portal(g, w, h) {
  ground(g, w, h, '#15130f'); (g.fillStyle = '#b98f45'), g.beginPath(), g.moveTo(w * 0.52, h * 0.1), g.lineTo(w * 0.95, h * 0.04), g.lineTo(w * 0.95, h), g.lineTo(w * 0.62, h), g.fill();
  (g.strokeStyle = '#3a2416'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.56, h * 0.78), g.lineTo(w * 0.95, h * 0.5), g.stroke();
  (g.fillStyle = '#20382b'), g.fillRect(w * 0.03, h * 0.03, w * 0.45, h * 0.97), (g.fillStyle = '#7f8b7c'), g.fillRect(w * 0.14, h * 0.1, w * 0.2, h * 0.42), (g.strokeStyle = '#20382b'), (g.lineWidth = 3);
  for (let k = -4; k < 8; k++) g.beginPath(), g.moveTo(w * 0.14, h * (0.1 + 0.06 * k)), g.lineTo(w * 0.34, h * (0.22 + 0.06 * k)), g.moveTo(w * 0.34, h * (0.1 + 0.06 * k)), g.lineTo(w * 0.14, h * (0.22 + 0.06 * k)), g.stroke();
  (g.fillStyle = '#20382b'), g.fillRect(w * 0.03, h * 0.52, w * 0.45, h * 0.48), (g.strokeStyle = '#11241a'), g.strokeRect(w * 0.12, h * 0.6, w * 0.25, h * 0.3), g.fillRect(0, 0, w, h * 0.03);
}
const scrawl = (g, x, y, w, h, col, n) => { (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.12)), g.beginPath(); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.moveTo(a, y + h * ((k * 0.37) % 0.4)), g.bezierCurveTo(a + b, y - h * 0.2, a - b * 0.3, y + h, a + b * 0.8, y + h * (0.5 + ((k * 0.29) % 0.5))); } g.stroke(); };
const kiosk = (g, w, h) => { ground(g, w, h, '#77756e'); (g.fillStyle = '#5b5953'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 2); (g.fillStyle = '#4b4a45'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); (g.fillStyle = '#d8d6ce'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.1 + 0.045 * k), h * 0.78, w * 0.03, h * 0.2); };
const valance = (g, w, h) => { ground(g, w, h, '#c3b9a6'), scrawl(g, w * 0.05, h * 0.2, w * 0.25, h * 0.6, '#4a4642', 7), scrawl(g, w * 0.38, h * 0.2, w * 0.3, h * 0.6, '#8a4540', 8), scrawl(g, w * 0.74, h * 0.2, w * 0.2, h * 0.6, '#4a4642', 5); };
const mansard = Array.from({ length: 15 }, (_, k) => ['N', 7.75 + 0.08 * k, 12.65 - 0.08 * k, 2.55 + 0.1 * k, 2.65 + 0.1 * k, 0.3 + 0.048 * k, 3.1 - 0.08 * k, 0xd6cfc0]);
const UP = [1.15, 2.85, 5.5, 8, 9.9];
const efesos = {
  name: 'ag-konstantinou-h1 pink', at: AT, seed: 21866, levels: 3, gf: 3.5, fh: 4.25, back: 0, first: 9, paint: PINK, slab: [0.2, TRIM], worn: { N: 0.3 },
  ring: [[-0.4, -6.5, 1], [-11.9, -8.8, 0], [-9.2, -21.9, 0], [2.3, -19.6, 0]],
  frames: { N: { wall: 0 }, KW: { wall: 0, from: [7.7, 0.3], to: [7.7, 3.12] } },
  storeys: { 0: [[11.71, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.5, 0, PINK, 0.4]],
  panes: [],
  boxes: [
    ['N', 0, 3.8, -0.8, 0.75, 0, 0.08, 0xb9654f], ['N', 6.65, 11.71, -0.8, 0.75, 0, 0.08, 0xb9654f],
    ['N', 0, 3.85, 3.4, 3.6, 0, 0.16, TRIM], ['N', 6.6, 11.71, 3.4, 3.6, 0, 0.16, TRIM], ['N', 0, 11.71, 7.62, 7.82, 0, 0.18, TRIM],
    ...[1, 2, 3, 4].map((k) => ['N', 3.45 + 0.1 * k, 7 - 0.1 * k, -0.8, 0.225 * k, 0, 1.5 - 0.3 * k, MARBLE]),
    ['N', 3.85, 4.4, 0.9, 4.3, 0, 0.32, MARBLE], ['N', 6.05, 6.6, 0.9, 4.3, 0, 0.32, MARBLE], ['N', 3.8, 6.65, 4.3, 4.75, 0, 0.34, MARBLE], ['N', 3.6, 6.85, 4.75, 4.98, 0, 0.6, 0xd9d3c4], ['N', 3.65, 3.85, 4.2, 4.75, 0, 0.4, TRIM], ['N', 6.6, 6.8, 4.2, 4.75, 0, 0.4, TRIM],
    ...UP.flatMap((u) => [['N', u - 0.85, u + 0.85, 10.78, 10.92, 0, 0.24, TRIM], ['N', u - 0.6, u + 0.6, 10.92, 11.05, 0, 0.18, TRIM], ['N', u - 0.3, u + 0.3, 11.05, 11.17, 0, 0.18, TRIM]]),
    ...[0, 1, 3, 4].map((k) => ['N', UP[k] - 0.8, UP[k] + 0.8, 6.3, 6.46, 0, 0.22, TRIM]),
    ['N', 3.5, 7.6, 7.82, 8, 0, 1.05, TRIM], ...[3.8, 4.9, 6, 7.1].map((u) => ['N', u, u + 0.25, 7.3, 7.82, 0, 0.75, TRIM]),
    ['N', 0, 11.71, 11.5, 11.7, 0, 0.2, TRIM], ['N', 0, 11.71, 11.7, 11.95, 0, 0.45, TRIM], ['N', 0, 11.71, 11.95, 12.12, 0, 0.65, 0xe4cda0], ['N', 0, 11.71, 12.12, 13, -0.25, 0.05, PINK], ['N', 0, 11.71, 13, 13.14, -0.3, 0.12, TRIM],
    ['N', 8.9, 11.7, -0.8, 2.4, 0.75, 2.3, 0x77756e], ['N', 7.7, 12.7, 2.28, 2.55, 0.25, 3.12, 0xc3b9a6], ...mansard, ['N', 7.95, 8.7, -0.8, 1.9, 1.5, 2.4, 0xa81f1c],
  ],
  rails: [['N', 3.55, 7.55, 8, 0.95, 1, 'ornate', IRON], ...[0, 1, 3, 4].map((k) => ['N', UP[k] - 0.62, UP[k] + 0.62, 3.6, 0.95, 0.3, 'ornate', IRON]), ['N', 0, 7.4, -0.1, 0.95, 8.4, 'bars', IRON], ['N', 8.6, 11.7, -0.1, 0.95, 8.4, 'bars', IRON]],
  boards: [
    ...UP.map((u) => ['N', u - 0.65, u + 0.65, 8.4, 10.78, 0.06, 'tall']), ...[0, 1, 3, 4].map((k) => ['N', UP[k] - 0.65, UP[k] + 0.65, 3.65, 6.3, 0.06, 'tall']),
    ['N', 0.4, 1.4, 0, 2.95, 0.1, 'low'], ['N', 2.2, 3.2, 0.2, 2.95, 0.1, 'low'], ['N', 7.25, 8.55, 0.1, 2.95, 0.1, 'grille'], ['N', 9.2, 10.3, 0.1, 2.95, 0.1, 'low'],
    ['N', 4.4, 6.05, 0.9, 4.3, 0.06, 'portal', 0.15], ['N', 4.1, 6.4, 5, 5.36, 0.12, 'letters'], ['N', 2.2, 2.85, 3.9, 4.5, 0.36, 'efesos'], ['N', 6.72, 7.2, 1.9, 2.3, 0.1, 'plaque'],
    ['N', 8.95, 11.65, 0, 2.28, 2.33, 'kiosk'], ['N', 7.72, 12.68, 2.29, 2.54, 3.15, 'valance'], ['KW', 0.02, 2.8, 2.29, 2.54, 0.03, 'valance'], ['N', 9.1, 11.1, 2.85, 3.3, 2.98, 'tag', 0, 0.36], ['N', 8, 8.65, 0.2, 1.8, 2.43, 'cooler', 0.3],
  ],
  pictures: {
    tall: [120, 230, shutters('#dcc08a', '#4a3a2c', 0.24)], low: [100, 280, shutters('#dcc08a', '#29241f', 0)], portal: [165, 340, portal], kiosk: [270, 228, kiosk], valance: [496, 28, valance],
    grille: [120, 270, (g, w, h) => { ground(g, w, h, '#dcc08a'), (g.fillStyle = '#33302c'), g.fillRect(w * 0.14, h * 0.07, w * 0.72, h), (g.fillStyle = '#6e6a60'); for (let y = h * 0.09; y < h * 0.6; y += 6) for (let x = w * 0.17; x < w * 0.83; x += 6) g.fillRect(x, y, 3, 3); }],
    letters: plate(276, 44, '#e2977a', [['ΞΕΝΟΔΟΧΕΙΟΝ', 0.54, 'plain', 36, '#5d5a58']]), efesos: plate(84, 76, '#ddd9d0', [['HOTEL', 0.32, 'plain', 20, '#8a3a34'], ['EFESOS', 0.68, 'plain', 20, '#8a3a34']]), plaque: plate(60, 50, '#26231f', [['HOTEL', 0.4, 'plain', 15, '#a89a78']]),
    tag: [200, 45, (g, w, h) => { ground(g, w, h, '#d6cfc0'), scrawl(g, w * 0.04, h * 0.1, w * 0.9, h * 0.75, '#4a4744', 6); }], cooler: plate(70, 170, '#b3221e', [['Coca-Cola', 0.86, 'brush', 17, '#f4efe9']]),
  },
  street: [['clear', 'N', 10.3, 8, 1.5, 'tree'], ['pine', 'N', 2.7, 7.8, 0.7], ['lamp', 'N', 4.2, 7.9]],
};

const WHITE = 0xf6f4ef, BEAM = 0xc9bfae, TURQ = 0x6fd6cd, RED = 0xc4213a;
const GF = 7.1, FH = 3.25, decks = [0, 1, 2, 3, 4, 5, 6].map((k) => GF + FH * k);
function lobby(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#23272a'), f.addColorStop(0.6, '#15181a'), f.addColorStop(1, '#2a1c17'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,205,210,.09)'), g.fillRect(w * 0.1, 0, w * 0.07, h), g.fillRect(w * 0.55, 0, w * 0.1, h), (g.fillStyle = '#4c5252');
  for (let k = 0; k <= 9; k++) g.fillRect((w * k) / 9 - 1.5, 0, 3, h); for (const y of [0.16, 0.36, 0.56, 0.76]) g.fillRect(0, h * y, w, 3);
  (g.fillStyle = '#c9c2a8'); for (const x of [0.2, 0.44, 0.7]) g.beginPath(), g.arc(w * x, h * 0.3, 5, Math.PI, 0), g.fill();
}
const PLANTS = [[0.9, 1.3], [3.7, 1.8], [6.3, 1.45], [7.4, 1.55], [10, 1], [11, 1]];
const block = {
  name: 'ag-konstantinou-h1 white', at: AT, seed: 21874, levels: 8, gf: GF, fh: FH, back: 0, first: 9, paint: WHITE, slab: [0.25, WHITE],
  ring: [[13.2, -25.2, 2], [11.9, -18.9, 2], [16.3, -18, 0], [13.4, -3.7, 1], [-0.4, -6.5, 0], [3.8, -27.1, 2]],
  frames: { R: { wall: 0 }, R1: { wall: 1 }, N: { wall: 3 }, R5: { wall: 5 }, A: { wall: 3, from: [0, -4], to: [14.06, -4] }, L: { wall: 3, from: [0, 0], to: [0, -4] }, M: { wall: 3, from: [14.06, -4], to: [14.06, 0] } },
  storeys: { 3: [[14.06, 'blind']] },
  plain: [['R', 0, null, -0.8, GF, 0, BEAM], ['R1', 0, null, -0.8, GF, 0, BEAM], ['R5', 0, null, -0.8, GF, 0, BEAM], ['A', 0, null, -0.8, GF, 0, 0x4a423b], ['L', 0, null, -0.8, GF, 0, 0x9a7f66], ['M', 0, null, -0.8, GF, 0, 0x8a7461]],
  panes: decks.map((y, k) => ['N', 0.5, 12.7, y + 0.35, y + 2.5, 0.04, WINDOW, OFFICE, 7, k + 1]),
  boxes: [
    ['N', 2.2, 3.05, -0.8, 6.3, -0.8, 0.05, WHITE], ['N', 8.5, 9.4, -0.8, 6.3, -0.8, 0.05, WHITE], ['N', 11.7, 14.04, -0.8, 6.3, -0.8, 0.05, WHITE], ['N', 0, 14.06, 6.3, GF, -0.8, 0.04, BEAM],
    ['N', 13.15, 14.06, GF, 33.2, 0, 0.5, WHITE],
    ...decks.flatMap((y) => [['N', 0.05, 13.1, y, y + 0.32, 0, 1.6, 0xf0eeea], ['N', 0.05, 0.09, y + 0.38, y + 1.3, 0.1, 1.5, TURQ]]), ['N', 0.05, 13.1, 29.85, 30.15, 0, 1.6, 0xf0eeea],
    ['A', 9.5, 11.7, 3.6, 4.5, 0, 0.5, 0xa39483],
    ...PLANTS.map(([u]) => ['N', u - 0.45, u + 0.45, -0.8, 0.5, 0.12, 0.6, 0xd3cec2]),
  ],
  floors: [['N', [[0, 0], [14.06, 0], [14.06, -4.05], [0, -4.05]], 6.35, false, 0x6d655c]],
  rails: [...decks.map((y) => ['N', 0.06, 13.1, y + 0.34, 0.98, 1.54, 'glass', TURQ]), ['N', 0, 5.2, -0.1, 0.95, 8.4, 'bars', IRON], ['N', 6.6, 14, -0.1, 0.95, 8.4, 'bars', IRON]],
  rounds: decks.slice(0, 6).flatMap((y) => [3.2, 7.2, 11.2].flatMap((u) => [['N', u, 1, 0.34, y + 1, y + 1.65, RED], ['N', u, 1, 0.16, y + 1.65, y + 2, RED]])),
  boards: [['A', 0.1, 9.3, 0, 6.2, 0.06, 'lobby', 0.12], ['A', 9.5, 11.7, 0, 3.6, 0.06, 'roller']],
  pictures: { lobby: [552, 372, lobby], roller: [120, 190, (g, w, h) => { ground(g, w, h, '#5d4d42'), (g.fillStyle = '#42362e'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); }] },
  street: [['clear', 'N', -1.4, 8, 1.5, 'tree'], ['clear', 'N', 8.1, 8.1, 1.5, 'tree'], ['clear', 'N', 2, 6.5, 3, 'stuff'], ['clear', 'N', 7, 6.5, 3, 'stuff'], ['pine', 'N', 10.1, 7.8, 0.9], ...PLANTS.map(([u, size]) => ['bush', 'N', u, 0.36, size])],
};

const YELLOW = 0xe3be62, BLOOD = 0x84202b, RUST = 0xcfcfca;
const H0 = 7.2, HF = 3.7, rows = [0, 1, 2, 3].map((k) => H0 + HF * k);
/** One bay of the hotel from the sill up: the window of the hall, a yellow band and the arched one over it. */
function bay(g, w, h) {
  ground(g, w, h, '#e3be62'); const Y = (y) => h - ((y - 2.2) / 4.9) * h, m = h / 4.9, a = w * 0.02, b = w * 0.96;
  const glass = (y0, y1) => { const f = g.createLinearGradient(0, Y(y1), w, Y(y0)); f.addColorStop(0, '#6d8296'), f.addColorStop(0.45, '#2a3336'), f.addColorStop(1, '#171b1b'), (g.fillStyle = f), g.fillRect(a, Y(y1), b, (y1 - y0) * m); (g.fillStyle = 'rgba(214,205,180,.28)'), g.fillRect(w * 0.12, Y(y1), w * 0.14, (y1 - y0) * m), g.fillRect(w * 0.6, Y(y1), w * 0.1, (y1 - y0) * m); };
  (g.fillStyle = '#24383a'); const bar = (x, y0, y1, t = 0.09) => ((g.fillStyle = '#24383a'), g.fillRect(x - (t * m) / 2, Y(y1), t * m, (y1 - y0) * m)), beam = (y, t = 0.09) => ((g.fillStyle = '#24383a'), g.fillRect(a, Y(y) - (t * m) / 2, b, t * m));
  glass(2.25, 4.45); for (const x of [0.04, 0.36, 0.7, 0.96]) bar(w * x, 2.25, 4.45, 0.12); for (const y of [2.3, 3.45, 3.95, 4.4]) beam(y, 0.1);
  g.save(), g.beginPath(), g.moveTo(a, Y(4.95)), g.lineTo(a, Y(6.1)), g.ellipse(w / 2, Y(6.1), b / 2, 0.75 * m, 0, Math.PI, 0), g.lineTo(a + b, Y(4.95)), g.clip();
  glass(4.95, 6.9); for (const x of [0.04, 0.33, 0.68, 0.96]) bar(w * x, 4.95, 6.9, 0.13); beam(5, 0.12), beam(5.5); (g.fillStyle = '#1d2526'); for (const y of [5.75, 5.95, 6.15]) g.fillRect(w * 0.33, Y(y), w * 0.35, 3); g.restore();
  g.beginPath(), g.moveTo(a, Y(4.95)), g.lineTo(a, Y(6.1)), g.ellipse(w / 2, Y(6.1), b / 2, 0.75 * m, 0, Math.PI, 0), g.lineTo(a + b, Y(4.95)), (g.strokeStyle = '#24383a'), (g.lineWidth = 0.14 * m), g.stroke();
}
const stone = (g, w, h) => { ground(g, w, h, '#cfcfca'); for (let y = 0; y < h; y += h / 16) (g.fillStyle = '#7d7f7e'), g.fillRect(0, y, w, 2.5), (g.fillStyle = '#e4e4df'), g.fillRect(0, y + 2.5, w, 2); };
const blade = (g, w, h) => { ground(g, w, h, '#22349a'), (g.strokeStyle = '#dfe3ee'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6); [...'DELPHI'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.16 * k), w * 0.8, 'plain', w * 0.72, '#f2f3f6', 800)); };
const DOORS = [1.1, 3.6, 6.1, 8.6];
const delphi = {
  name: 'ag-konstantinou-h1 delphi', at: AT, seed: 26468, levels: 5, gf: H0, fh: HF, back: 0, first: 9, paint: YELLOW, slab: [0.25, BLOOD],
  ring: [[-17.7, 29.2, 2], [-15.4, 18.9, 0], [-5, 21.2, 0], [-3.1, 12.9, 1], [7.1, 15.2, 1], [2.9, 33.8, 2]],
  frames: { R: { wall: 0 }, N: { wall: 3 }, E: { wall: 4 }, S: { wall: 5 }, B1: { wall: 3, from: [0.55, 1.75], to: [0.55, 0.25] }, B2: { wall: 3, from: [0.3, 0.25], to: [0.3, 1.75] } },
  storeys: { 0: [[10.56, 'blind']], 3: [[10.46, 'blind']], 4: [[19.14, 'blind']], 5: [[21.12, 'blind']] },
  plain: [['R', 0, null, -0.8, H0, 0, YELLOW], ['N', 0, null, -0.8, H0, 0, YELLOW, 0.3], ['E', 0, null, -0.8, H0, 0, YELLOW, 0.3], ['S', 0, null, -0.8, H0, 0, YELLOW]],
  panes: [...rows.flatMap((y, k) => DOORS.map((u) => ['N', u, u + 1.05, y + 0.3, y + 2.75, 0.07, WINDOW, 0, 1, k + 1])), ...rows.flatMap((y, k) => [3, 7.5, 12, 16].map((u) => ['E', u, u + 1.2, y + 0.9, y + 2.6, 0.05, WINDOW, 0, 1, k + 1]))],
  boxes: [
    ['N', 0, 1.5, -0.8, 6.35, 0, 0.22, RUST], ['N', 4.7, 5.8, -0.8, 6.35, 0, 0.22, RUST], ['N', 9, 10.1, -0.8, 6.35, 0, 0.22, RUST], ['E', 17.7, 19.36, -0.8, 6.35, 0, 0.18, RUST],
    ['N', 1.5, 4.7, 4.6, 4.88, 0, 0.16, 0xe9cb7c], ['N', 5.8, 9, 4.6, 4.88, 0, 0.16, 0xe9cb7c],
    ...rows.flatMap((y) => DOORS.map((u) => ['N', u - 0.14, u + 1.19, y + 0.26, y + 2.9, 0, 0.04, 0xe8e2d2])),
    ...rows.slice(0, 3).map((y) => ['N', 0.1, 10.4, y, y + 0.26, 0, 1.1, BLOOD]), ['N', 0, 10.46, rows[3] - 0.05, rows[3] + 0.26, 0, 1, BLOOD], ['N', 0, 10.46, 21.75, 22.05, 0, 0.7, BLOOD], ['N', 0, 10.46, 22.05, 22.5, -0.2, 0.3, 0xe9cb7c], ['E', 0, 19.14, 21.76, 22.04, 0, 0.3, BLOOD],
    ['N', 1.2, 5.4, -0.8, 0.5, 0.22, 0.95, YELLOW], ['N', 1.35, 5.25, 0.44, 0.53, 0.32, 0.85, 0x4b3a2a],
    ['N', 5.9, 7.1, 0.75, 2, 0, 0.12, 0xd0aa50], ['N', 5.85, 6.7, -0.8, 0.8, 0.25, 0.65, 0xb9b8b2], ['N', 7.7, 8.2, 0.7, 2.1, 0, 0.4, 0xc4c2ba], ['N', 6.8, 9, -0.8, 0.65, 0, 1, 0x77756f],
    ['N', 0.3, 0.55, 14.4, 19.3, 0.6, 1.4, 0x22349a], ['N', 0.3, 0.55, 19.3, 20.6, 0.25, 1.75, 0xdedfe0],
  ],
  rails: [...rows.slice(0, 3).map((y) => ['N', 0.15, 10.35, y + 0.26, 0.95, 1.05, 'ornate', 0xb9b6ac]), ['N', 6.8, 9, 0.65, 0.95, 0.97, 'bars', 0x5b5d5e], ['N', 0, 4.4, -0.1, 0.95, 2.95, 'bars', IRON], ['N', 5.6, 10.4, -0.1, 0.95, 2.95, 'bars', IRON]],
  boards: [
    ['N', 1.5, 4.7, 2.2, 7.1, 0.06, 'bay', 0.15], ['N', 5.8, 9, 2.2, 7.1, 0.06, 'bay', 0.15], ['N', 0, 1.5, 0, 6.35, 0.25, 'stone'], ['N', 4.7, 5.8, 0, 6.35, 0.25, 'stone'], ['N', 9, 10.1, 0, 6.35, 0.25, 'stone'], ['E', 17.72, 19.34, 0, 6.35, 0.21, 'stone'],
    ['N', 4.88, 5.58, 3.35, 4.15, 0.31, 'food'], ['N', 9.2, 9.9, 3.35, 4.15, 0.31, 'bar'],
    ['B1', 0.36, 1.14, 14.42, 19.28, 0.03, 'blade', 0.6], ['B2', 0.36, 1.14, 14.42, 19.28, 0.03, 'blade', 0.6], ['B1', 0.02, 1.48, 19.95, 20.58, 0.03, 'hotel', 0.4], ['B2', 0.02, 1.48, 19.95, 20.58, 0.03, 'hotel', 0.4],
  ],
  pictures: {
    bay: [330, 505, bay], stone: [60, 320, stone], blade: [70, 430, blade], hotel: plate(130, 56, '#e4e5e6', [['HOTEL', 0.54, 'slab', 36, '#2c3350']]),
    food: plate(91, 104, '#c6c6c1', [['DELPHI', 0.2, 'slab', 22, '#3c3c3a'], ['ART HOTEL', 0.42, 'slab', 13, '#3c3c3a'], ['FOOD', 0.62, 'slab', 20, '#3c3c3a'], ['POINT', 0.83, 'slab', 20, '#3c3c3a']]),
    bar: plate(91, 104, '#c6c6c1', [['DELPHI', 0.2, 'slab', 22, '#3c3c3a'], ['ART HOTEL', 0.42, 'slab', 13, '#3c3c3a'], ['ATHENS', 0.6, 'slab', 10, '#3c3c3a'], ['CAFE BAR', 0.83, 'slab', 15, '#3c3c3a']]),
  },
  street: [['pine', 'N', 0.3, 2.3, 1], ['pine', 'N', -3.4, 2.4, 1.1], ['bush', 'N', 3.2, 0.58, 0.7], ['lamp', 'N', 9.6, 2.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 21866: efesos, 21874: block, 26468: delphi } };
