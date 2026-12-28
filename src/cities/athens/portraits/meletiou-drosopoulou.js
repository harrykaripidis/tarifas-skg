// Αγίου Μελετίου with Ιωάννου Δροσοπούλου. Measured on Mapillary 1645575732606235, 274831525054601, 560248916320887 (June 2023), 2266071953559451, 473752920915149, 1277140046157806 (July 2022), 173449981843155 and 754345982447198 (April 2022).
// Upper floors stand over open arcades at three of the corners; the map has only their outline, so the ground floors there have frames of their own.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-15, -2718];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const slats = (col, dark, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = step - 2; y < h; y += step) g.fillRect(0, y, w, 2); };
const glass = (g, x, y, w, h) => {
  const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, '#2c3435'), f.addColorStop(0.45, '#15191b'), f.addColorStop(1, '#22282a'), (g.fillStyle = f), g.fillRect(x, y, w, h);
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = 'rgba(190,210,212,.13)');
  for (const [a, b] of [[0.1, 0.14], [0.3, 0.05], [0.66, 0.2]]) g.beginPath(), g.moveTo(x + w * a, y), g.lineTo(x + w * (a + b), y), g.lineTo(x + w * (a + b) - h * 0.3, y + h), g.lineTo(x + w * a - h * 0.3, y + h), g.fill();
  g.restore();
};

function tentacles(g, w, h) {
  ground(g, w, h, '#141615'); const r = dice(23); g.lineCap = 'round';
  for (let k = 0; k < 46; k++) {
    let x = w * (0.12 + 0.12 * r()), y = h * (0.3 + 0.5 * r()), a = (r() - 0.5) * 1.6; const long = 26 + 26 * r(), bend = 0.16 + 0.14 * r(), wave = 7 * r(), thick = 5 + 5 * r(); g.strokeStyle = ['#2f8f43', '#247236', '#46a957'][k % 3];
    for (let i = 0; i < long; i++) { const c = x + 7 * Math.cos(a), d = Math.min(h * 0.94, Math.max(h * 0.06, y + 7 * Math.sin(a))); (g.lineWidth = thick * (1 - i / long) + 0.8), g.beginPath(), g.moveTo(x, y), g.lineTo(c, d), g.stroke(), (x = c), (y = d), (a = a * 0.96 + bend * Math.sin(i * 0.33 + wave)); }
  }
  (g.fillStyle = '#2f8f43'), g.beginPath(), g.ellipse(w * 0.14, h * 0.5, w * 0.1, h * 0.32, 0.2, 0, 7), g.fill();
}
/** Letters that nobody can read, as on the wall: fat, leaning into each other, pale with a dark blue edge. */
const tag = (turn) => (g, w, h) => {
  ground(g, w, h, '#1c1b1c'); const r = dice(8), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a5401b'), f.addColorStop(0.5, '#d2742a'), f.addColorStop(1, '#7c3317'), (g.fillStyle = f), g.beginPath(), g.moveTo(0, h * 0.12);
  for (let k = 0; k <= 12; k++) g.lineTo((w * 0.86 * k) / 12, h * (0.05 + 0.13 * r())); g.lineTo(w * 0.83, h * 0.92), g.lineTo(0, h * 0.95), g.fill();
  for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(226,150,52,.7)' : 'rgba(110,40,20,.6)'), g.beginPath(), g.arc(w * 0.84 * r(), h * (0.1 + 0.8 * r()), 3 + 9 * r(), 0, 7), g.fill();
  const all = [[[0.2, 1], [0, 0.3], [0.6, 0], [0.45, 0.6], [1.1, 0.35], [0.9, 1]], [[1, 0], [0.1, 0.35], [0.8, 0.55], [0.3, 1], [1.2, 0.85]], [[0, 0.15], [0.7, 0.5], [0.1, 0.9], [1, 0.75], [0.6, 0], [1.2, 0.2]], [[0.9, 1], [0.95, 0.1], [0.3, 0.5], [0, 0.05], [0.15, 0.95]], [[0, 0.6], [0.5, 0], [1, 0.55], [0.5, 1], [0.35, 0.5], [1.2, 0.95]]], forms = [0, 1, 2, 3].map((k) => all[(k * (turn + 1) + turn) % 5]);
  (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (const [col, wide] of [['#1f3a94', 30], ['#aeb8bd', 19], ['#d5dadb', 6]]) forms.forEach((form, k) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (const [x, y] of form) g.lineTo(w * (0.055 + 0.195 * k + 0.15 * x) + (0.5 - y) * 14, h * (0.24 + 0.05 * (k % 2) + 0.52 * y)); g.stroke(); });
  (g.strokeStyle = '#d9d9d5'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(w * 0.89, h * 0.3); for (let k = 0; k < 6; k++) g.quadraticCurveTo(w * (0.88 + 0.1 * r()), h * (0.15 + 0.6 * r()), w * (0.88 + 0.1 * r()), h * (0.15 + 0.6 * r())); g.stroke();
};
const fan = (g, w, h) => { ground(g, w, h, '#d2cfc6'), (g.fillStyle = '#4c4e4e'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#a8a69e'), (g.lineWidth = 2); for (const a of [0.12, 0.22, 0.32]) g.beginPath(), g.arc(w * 0.4, h * 0.5, h * a, 0, 7), g.stroke(); };
const casement = (g, w, h) => { ground(g, w, h, '#ddd9cf'); glass(g, w * 0.09, h * 0.08, w * 0.37, h * 0.84), glass(g, w * 0.54, h * 0.08, w * 0.37, h * 0.84); };
const street = (name) => plate(130, 84, '#1d4a9a', [['ΟΔΟΣ', 0.22, 'plain', 15, '#f1f3f5'], [name[0], 0.5, 'plain', 19, '#f1f3f5'], [name[1], 0.78, 'plain', 19, '#f1f3f5']]);

const BROWN = 0x9a826b;
const brown = {
  name: 'meletiou-drosopoulou brown', at: AT, seed: 2796, levels: 5, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.18, 0xa39079], worn: 0.45,
  flats: { rail: 'ornate', iron: 0xb5afa3, cloth: false },
  ring: [[-18.9, 1.9, 1], [-5, 4.1, 1], [-7.8, 21.7, 0], [-17.9, 20, 2], [-17.3, 16, 2], [-18.8, 15.8, 2], [-18.2, 11.9, 2], [-20.5, 11.5, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[0.5, 'blind'], [4.6, 'flats'], [7.6, 'blind'], [11.8, 'flats'], [14.07, 'blind']], 1: [[6.1, 'blind'], [9.4, 'flats'], [13, 'blind'], [16.6, 'flats'], [17.82, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, BROWN, 0.6], ['E', 0, null, -0.8, 4.6, 0, BROWN, 0.6]],
  panes: [...each(3, (k) => [['E', 9.8, 12.3, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 2.6, 5.1, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 4.9, 7.4, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['N', 7.4, 8.9, 0, 2.5, 0.05, DOOR]],
  boxes: [['E', 0, 17.82, 13.6, 13.8, 0, 0.35, 0xa39079], ['N', 0, 14.07, 13.61, 13.79, 0, 0.35, 0xa39079], ['E', 8.6, 9.5, 3.1, 3.7, 0, 0.35, 0xd2cfc6]],
  boards: [
    ['E', 4.6, 10.6, -0.05, 2.35, 0.05, 'tentacles'], ['E', 10.6, 17.8, -0.05, 2.5, 0.05, 'tag'], ['N', 0.02, 5.6, -0.05, 2.45, 0.05, 'tag2'],
    ['E', 10.9, 12.2, 2.7, 3.95, 0.06, 'casement'], ['E', 14.2, 15.6, 2.7, 3.95, 0.06, 'casement'], ['N', 2.1, 3.7, 2.6, 4, 0.06, 'casement'],
    ['E', 1.2, 4.2, 0, 3.4, 0.05, 'dark'], ['N', 9.3, 11.3, 0, 2.5, 0.05, 'green'], ['N', 11.7, 13.7, 0, 2.5, 0.05, 'green'], ['N', 5.8, 7.1, 0, 2.5, 0.05, 'green'],
    ['E', 8.62, 9.48, 3.12, 3.68, 0.37, 'fan'], ['N', 0.5, 1.4, 2.95, 3.53, 0.07, 'meletiou'], ['E', 16.6, 17.5, 2.95, 3.53, 0.07, 'drosopoulou'],
  ],
  pictures: { tentacles: [480, 190, tentacles], tag: [470, 167, tag(0)], tag2: [380, 170, tag(1)], fan: [90, 60, fan], casement: [100, 100, casement], dark: [60, 70, slats('#1b1c1c', '#0f1010', 9)], green: [80, 100, slats('#64756c', '#48564f', 8)], meletiou: street(['ΑΓΙΟΥ', 'ΜΕΛΕΤΙΟΥ']), drosopoulou: street(['ΙΩΑΝΝΟΥ', 'ΔΡΟΣΟΠΟΥΛΟΥ']) },
  street: [['bollard', 'E', 11, 1.6], ['bollard', 'E', 13, 1.6], ['bollard', 'E', 15, 1.6]],
};

/** Sheets with holes in pale frames, some of them missing. */
const mesh = (n) => (g, w, h) => {
  ground(g, w, h, '#6d7376'); (g.fillStyle = 'rgba(30,36,40,.4)'); for (let y = 2; y < h; y += 4) for (let x = (y % 8) / 4; x < w; x += 4) g.fillRect(x, y, 2, 2);
  if (n > 1) (g.fillStyle = '#1a1e21'), g.fillRect((w / n) * 2, h * 0.52, w / n, h * 0.48);
  (g.fillStyle = '#a3a9aa'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3), g.fillRect(0, h * 0.5, w, 2);
};
const CONCRETE = 0xb9b7ae, FRAME = 0x969c9e;
const sheets = [['S', 10.34, 'mesh4', 4], ['E', 10.52, 'mesh4', 4], ['T', 3.72, 'mesh1', 1], ['F', 2.73, 'mesh1', 1]];
const office = {
  name: 'meletiou-drosopoulou office', at: AT, seed: 2780, levels: 6, gf: 4.6, fh: 3.2, back: 0, first: 9, sun: true, paint: 0x74797b, slab: [0.2, FRAME],
  ring: [[-14.8, -17.3, 2], [-11.4, -16.8, 2], [-10.9, -19.9, 0], [0.2, -17.8, 1], [-1.4, -7.4, 1], [-5.1, -7.8, 1], [-5.5, -5.1, 1], [-15.7, -6.8, 0]],
  frames: { E: { wall: 3 }, T: { wall: 4 }, F: { wall: 5 }, S: { wall: 6 }, A: { wall: 3, from: [0, -3.72], to: [10.52, -3.72] }, end: { wall: 3, from: [10.52, -3.72], to: [10.52, 0] } },
  storeys: { 3: [[10.52, 'blind']], 4: [[3.72, 'blind']], 5: [[2.73, 'blind']], 6: [[10.34, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, 0x2a2d2e], ['F', 0, null, -0.8, 4.6, 0, 0x2a2d2e], ['A', 0, null, -0.8, 4.6, 0, 0x3a3936], ['end', 0, null, -0.8, 4.6, 0, 0xa9a59b]],
  panes: [
    ...sheets.flatMap(([f, long, , n]) => each(5, (k) => [[f, 0.05, long - 0.05, 6.65 + 3.2 * k, 7.72 + 3.2 * k, 0.04, BIG, OFFICE, n, k + 1]])),
    ['S', 0.6, 4.7, 0.05, 3.8, 0.05, BIG, 0, 2], ['S', 5.6, 9.7, 0.05, 3.8, 0.05, BIG, 0, 2], ['F', 0.4, 2.65, 0.05, 3.8, 0.05, BIG, 0], ['A', 0.2, 5, 0.05, 3.6, 0.05, BIG, 0, 2], ['A', 7.6, 9.9, 0, 3, 0.05, DOOR],
  ],
  boxes: [
    ['S', 4.8, 5.5, -0.8, 4.6, 0, 0.2, CONCRETE], ['S', 9.75, 10.34, -0.8, 4.6, 0, 0.12, CONCRETE], ['S', 0, 0.5, -0.8, 4.6, 0, 0.12, CONCRETE],
    ...[0.05, 4.7, 9.85].map((u) => ['E', u, u + 0.62, -0.8, 4.6, -0.62, 0, CONCRETE]), ['E', 0, 10.52, 4.25, 4.6, -0.3, 0, 0x8d8b84],
    ['A', 5.1, 7.4, 0, 3.4, 0, 0.06, 0x7d6e5f],
    ...sheets.flatMap(([f, long, , n]) => each(n + 1, (k) => [[f, Math.max(0, (long * k) / n - 0.06), Math.min(long, (long * k) / n + 0.06), 4.6, 20.6, 0, 0.2, FRAME]])),
  ],
  floors: [['E', [[0, 0], [10.52, 0], [10.52, -3.75], [0, -3.75]], 4.58, false, 0xa7a396]],
  boards: [...sheets.flatMap(([f, long, name]) => each(5, (k) => [[f, 0.02, long - 0.02, 4.62 + 3.2 * k, 6.62 + 3.2 * k, 0.14, name]])), ['T', 0.05, 3.67, 4.15, 5.35, 0.26, 'architects', 0.12], ['T', 0.15, 1.05, 2.75, 3.85, -0.4, 'number', 0.1]],
  pictures: { mesh4: [512, 100, mesh(4)], mesh1: [140, 100, mesh(1)], architects: plate(440, 146, '#1f2638', [['A&M ARCHITECTS', 0.55, 'plain', 50, '#eef0f2']]), number: plate(90, 110, '#141516', [['61', 0.5, 'plain', 56, '#e4e5e4']]) },
  // Evergreen street trees: the game's mulberry stands bare in winter, so a big orange tree comes nearer.
  street: [['orange', 'E', 3, 0.8, 1.66], ['orange', 'E', 7.6, 0.8, 1.75]],
};

const BLUE = '#1b7cc4';
const figure = (g, x, y, r) => { g.lineCap = 'round'; for (const [a, col] of [[0.8, '#e0402f'], [2.35, '#efb52c'], [3.95, '#4bab4c'], [5.5, '#7b3f98']]) (g.strokeStyle = col), (g.lineWidth = r * 0.36), g.beginPath(), g.moveTo(x, y), g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)), g.stroke(); (g.fillStyle = '#23356e'), g.beginPath(), g.arc(x, y, r * 0.28, 0, 7), g.fill(); };
const opap = (right) => (g, w, h) => { ground(g, w, h, BLUE); (g.fillStyle = '#e9eef0'), g.fillRect(0, h * 0.9, w, h * 0.05); const x = right ? w - h * 0.6 : h * 0.6; (g.fillStyle = '#1595c9'), g.fillRect(x - h * 0.6, 0, h * 1.2, h), figure(g, x, h * 0.48, h * 0.36), says(g, 'οπαπ', right ? w * 0.4 : w * 0.8, h * 0.45, w * 0.3, 'plain', h * 0.6, '#f4f7f8', 800); };
function video(g, w, h) {
  ground(g, w, h, '#23282a'), glass(g, 4, 0, w - 8, h * 0.93); const r = dice(5);
  for (let k = 0; k < 7; k++) { const x = w * (0.02 + 0.138 * k); (g.fillStyle = ['#3d6c7d', '#93b8b4', '#2b3a63', '#4f97a3', '#2e5560', '#8d2f28', '#c08a2f'][k]), g.fillRect(x, h * 0.6, w * 0.125, h * 0.32); for (let j = 0; j < 5; j++) (g.fillStyle = ['#e0b23c', '#1d242c', '#d9d4c4'][j % 3]), g.fillRect(x + w * 0.1 * r(), h * (0.63 + 0.22 * r()), 9, 13); }
  for (const [x, b] of [[0.01, 0.55], [0.65, 0.34]]) (g.fillStyle = '#d99a26'), g.fillRect(w * x, h * 0.03, w * b, h * 0.13), says(g, 'VIDEORAMA', w * (x + b * 0.36), h * 0.097, w * b * 0.55, 'plain', h * 0.095, '#1b1a18', 800), says(g, 'VIDEO CLUB', w * (x + b * 0.81), h * 0.097, w * b * 0.32, 'plain', h * 0.07, '#1b1a18', 800);
  (g.fillStyle = '#c9cdca'), g.fillRect(w * 0.48, h * 0.16, 4, h * 0.77), g.fillRect(w * 0.7, h * 0.16, 4, h * 0.77), (g.fillStyle = '#b3201f'), g.fillRect(0, h * 0.93, w, h * 0.07);
}
const blade = (g, w, h) => { ground(g, w, h, '#e6e3dc'); says(g, 'VIDEO', w / 2, h * 0.14, w * 0.8, 'plain', 26, '#b3352a'), says(g, 'CLUB', w / 2, h * 0.3, w * 0.8, 'plain', 26, '#b3352a'), says(g, 'VIDEORAMA', w / 2, h * 0.46, w * 0.86, 'plain', 19, '#2b2a2a'); (g.fillStyle = '#a92b22'), g.beginPath(), g.moveTo(w * 0.35, h * 0.58), g.lineTo(w * 0.65, h * 0.58), g.lineTo(w * 0.65, h * 0.72), g.lineTo(w * 0.85, h * 0.72), g.lineTo(w * 0.5, h * 0.95), g.lineTo(w * 0.15, h * 0.72), g.lineTo(w * 0.35, h * 0.72), g.fill(); };
const brick = (g, w, h) => { ground(g, w, h, '#a99a8c'); for (let j = 0; j * 8 < h; j++) for (let x = j % 2 ? -10 : 0; x < w; x += 20) (g.fillStyle = (j + x) % 3 ? '#8d3f35' : '#7a342c'), g.fillRect(x, j * 8, 18, 6.5); (g.strokeStyle = '#4b8d8a'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(w * (0.1 + 0.09 * k), h * (0.45 + 0.06 * (k % 2))); g.stroke(); };
const next = (g, w, h) => { ground(g, w, h, '#2b2b2b'), glass(g, 6, 6, w - 12, h - 10), (g.fillStyle = '#d99a26'), g.beginPath(), g.ellipse(w * 0.62, h * 0.12, w * 0.22, h * 0.075, 0, 0, 7), g.fill(), says(g, '47', w * 0.62, h * 0.125, w * 0.3, 'plain', h * 0.11, '#1b1a18', 800), (g.fillStyle = '#c6cf3a'), g.fillRect(w * 0.6, h * 0.45, w * 0.16, h * 0.4), (g.fillStyle = '#7d3a35'), g.fillRect(w * 0.1, h * 0.6, w * 0.4, h * 0.3); };
const garage = (g, w, h) => { slats('#a79c90', '#5b544d', 9)(g, w, h); (g.fillStyle = '#4b4743'); for (let k = 0; k < 4; k++) g.fillRect(0, h * (0.04 + 0.07 * k), w, h * 0.035); };
const scrawl = (g, w, h) => { ground(g, w, h, '#b7a698'); const r = dice(31); for (const [col, y] of [['#c0605c', 0.3], ['#2b2927', 0.75]]) { (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 12; k++) g.lineTo(w * (0.1 + 0.07 * k), h * (y + 0.2 * (r() - 0.5))); g.stroke(); } };

const CREAM = 0xd6cbbd, PALE = 0xded8cd, STEEL = 0x8b8f90;
const betting = {
  name: 'meletiou-drosopoulou betting', at: AT, seed: 2790, levels: 6, gf: 5.1, fh: 3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.42, PALE],
  flats: { rail: 'glass', iron: 0x7d8584, cloth: false },
  ring: [[1.8, 17.2, 1], [3, 8.4, 1], [5.6, 8.9, 1], [6.3, 5.3, 1], [26.6, 8.5, 0], [27.5, 23.8, 2], [25.8, 23.6, 2], [25.9, 27.4, 2], [22.2, 27, 2], [22.1, 24, 2], [19.7, 23.7, 2], [19.6, 21.2, 2], [17.5, 21.1, 2], [17.5, 19.8, 2], [16.2, 19.5, 0]],
  frames: { W: { wall: 0 }, M: { wall: 1 }, C: { wall: 2 }, N: { wall: 3 }, A: { wall: 0, from: [0, -2.65], to: [8.88, -2.65] }, end: { wall: 0, from: [8.88, -2.65], to: [8.88, 0] } },
  storeys: { 0: [[0.4, 'blind'], [8.88, 'flats']], 1: [[2.65, 'blind']], 2: [[3.67, 'flats']], 3: [[6.6, 'flats'], [13.2, 'flats'], [19.9, 'flats'], [20.55, 'blind']] },
  plain: [['C', 0, null, -0.8, 5.1, 0, 0x9a9d9c], ['N', 0, 9.5, -0.8, 5.1, 0, 0x5f6163], ['N', 9.5, 13.2, -0.8, 5.1, 0, 0x8c6f5c], ['N', 13.2, null, -0.8, 5.1, 0, 0x6d7274], ['A', 0, null, -0.8, 5.1, 0, 0xb7a698], ['end', 0, null, -0.8, 5.1, 0, 0xb7a698]],
  panes: [
    ['C', 0.15, 3.5, 0.1, 2.55, 0.05, SHOP, SMALL, 2], ['C', 0.15, 3.5, 3.75, 4.95, 0.05, BIG, OFFICE, 2], ['N', 15.6, 20.4, 0.1, 2.55, 0.05, SHOP, SMALL, 3], ['N', 15.6, 20.4, 3.75, 4.95, 0.05, BIG, OFFICE, 3],
    ['N', 10.1, 12.5, 0, 2.7, 0.05, DOOR], ['N', 13.5, 15.2, 0.1, 2.6, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['W', 0, 0.7, -0.8, 5.1, -0.7, 0, PALE], ['W', 8.2, 8.88, -0.8, 5.1, -0.7, 0, PALE],
    ['C', -0.25, 3.67, 2.6, 3.4, 0, 0.25, 0x1b7cc4], ['N', 15.5, 20.8, 2.61, 3.39, 0, 0.25, 0x1b7cc4], ['C', 0.1, 3.6, 3.4, 3.7, 0, 0.05, 0x7b2838], ['N', 15.5, 20.5, 3.4, 3.7, 0, 0.05, 0x7b2838],
    ['C', 0, 0.12, -0.8, 5.1, 0, 0.12, STEEL], ['C', 3.55, 3.67, -0.8, 5.1, 0, 0.12, STEEL], ['N', 15.42, 15.55, -0.8, 5.1, 0, 0.12, STEEL], ['N', 20.43, 20.55, -0.8, 5.1, 0, 0.12, STEEL],
    ['N', 9.5, 10, -0.8, 5.1, 0, 0.2, 0xa38a76], ['N', 12.7, 13.2, -0.8, 5.1, 0, 0.2, 0xa38a76], ['N', 10, 12.7, 3, 5, 0, 0.15, 0xc9b9a4], ['A', 0.7, 1.2, 3, 3.5, 0, 0.2, 0xd3bd8d],
  ],
  floors: [['W', [[0, 0], [8.88, 0], [8.88, -2.7], [0, -2.7]], 5.08, false, 0xd8bfa8]],
  cloths: [['C', 0.3, 3.4, 13.9, 1.2, 0.5, 0xc79b73], ['W', 0.6, 4.4, 16.9, 1.2, 0.4, 0xc79b73]],
  boards: [
    ['C', -0.22, 3.64, 2.62, 3.38, 0.27, 'opapW', 0.7], ['N', 15.55, 20.78, 2.63, 3.37, 0.27, 'opapN', 0.7],
    ['N', 0, 9.5, 3.05, 5.05, 0.06, 'slats'], ['N', 3.9, 9.45, 0, 3, 0.07, 'video', 0.35], ['N', 2.5, 3.85, 0, 3, 0.07, 'brick'], ['N', 0.05, 2.45, 0, 3, 0.07, 'next', 0.2], ['N', 2.6, 3.7, 3.4, 4.9, 0.9, 'blade', 0.3],
    ['A', 2.4, 8.7, 0, 2.7, 0.05, 'garage'], ['A', 0.1, 2.2, 0.2, 2.4, 0.05, 'scrawl'], ['A', 2.2, 8.7, 3.3, 4.9, 0.05, 'mesh'],
  ],
  pictures: { opapW: [430, 86, opap(false)], opapN: [456, 65, opap(true)], slats: [200, 100, slats('#6d6f72', '#3d3f42', 12)], video: [456, 246, video], blade: [110, 150, blade], brick: [100, 216, brick], next: [180, 225, next], garage: [280, 120, garage], scrawl: [150, 150, scrawl], mesh: [120, 40, slats('#9c9080', '#7b7061', 4)] },
  glows: [['C', 1.8, 1.2, 2.6, 2.4, 1.9, 1.1], ['N', 18, 1.2, 2.8, 2.4, 1.9, 1.1], ['N', 6.6, 1.2, 2.8, 2.4, 1.9, 1.2]],
  street: [['orange', 'N', 12.9, 1.8, 1.75], ['orange', 'N', 18.2, 1.8, 1.56], ['orange', 'N', 2, 1.8, 1.75], ['bollard', 'W', 1.5, 1.2], ['bollard', 'W', 4, 1.2], ['bollard', 'W', 6.5, 1.2]],
};

function shutter(g, w, h) { // the writing on it is somebody's: only its colours and its eye are kept
  slats('#686c6e', '#45494b', 8)(g, w, h); (g.lineWidth = 6), (g.lineCap = 'round'), (g.strokeStyle = '#d9c63a'); const r = dice(12);
  g.strokeRect(w * 0.06, h * 0.1, w * 0.22, h * 0.76); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w * (0.52 + 0.09 * k), h * (0.1 + 0.2 * r())), g.lineTo(w * (0.5 + 0.09 * k), h * (0.6 + 0.3 * r())), g.lineTo(w * (0.57 + 0.09 * k), h * (0.4 + 0.3 * r())), g.stroke();
  (g.fillStyle = '#2a7fa8'), g.fillRect(w * 0.08, h * 0.12, w * 0.17, h * 0.2); for (const [a, col] of [[0.2, '#e6e6e0'], [0.1, '#2a7fa8'], [0.05, '#15181a']]) (g.fillStyle = col), g.beginPath(), g.arc(w * 0.41, h * 0.5, h * a, 0, 7), g.fill();
}
function clocks(g, w, h) {
  ground(g, w, h, '#ece7da'); says(g, 'ΧΡΟΝ', w * 0.17, h * 0.33, w * 0.26, 'plain', h * 0.36, '#27305f'), says(g, 'SERVICE', w * 0.53, h * 0.36, w * 0.28, 'plain', h * 0.26, '#27305f');
  for (const [x, y, r] of [[0.345, 0.34, 0.15], [0.86, 0.2, 0.15]]) (g.strokeStyle = '#3a3634'), (g.lineWidth = 4), g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.moveTo(w * x, h * (y - 0.1)), g.lineTo(w * x, h * y), g.lineTo(w * x + h * 0.08, h * y), g.stroke();
  says(g, 'SERVICE', w * 0.86, h * 0.5, w * 0.22, 'plain', h * 0.18, '#27305f'); (g.fillStyle = '#c4492d'), g.fillRect(0, h * 0.66, w * 0.71, h * 0.34), (g.fillStyle = '#8e2a26'), g.fillRect(w * 0.73, h * 0.62, w * 0.27, h * 0.38);
  says(g, 'ΩΡΟΛΟΓΙΑ', w * 0.3, h * 0.84, w * 0.5, 'plain', h * 0.25, '#f4efe4'), says(g, 'ΛΟΥΡΑΚΙΑ', w * 0.865, h * 0.73, w * 0.24, 'plain', h * 0.16, '#f4efe4'), says(g, 'ΜΠΑΤΑΡΙΕΣ', w * 0.865, h * 0.9, w * 0.24, 'plain', h * 0.16, '#f4efe4');
}
const watches = (g, w, h) => { ground(g, w, h, '#c9c6bd'); glass(g, 8, 6, w * 0.64, h - 14), glass(g, w * 0.7, 6, w * 0.27, h - 14); says(g, 'ΜΠΑΤΑΡΙΕΣ - ΛΟΥΡΑΚΙΑ', w * 0.34, h * 0.14, w * 0.56, 'plain', h * 0.11, '#b8382f'); const r = dice(9); for (let k = 0; k < 40; k++) (g.fillStyle = ['#cfc9b6', '#8a7a58', '#5a6a70'][k % 3]), g.fillRect(w * (0.05 + 0.55 * r()), h * (0.62 + 0.24 * r()), 7, 9); };
const upright = (g, w, h) => { ground(g, w, h, '#e8e2d4'); [...'ΕΠΙΣΚΕΥΗ'].forEach((c, k) => says(g, c, w * 0.28, h * (0.07 + 0.105 * k), w * 0.4, 'plain', 25, '#a5342c')), [...'ΩΡΟΛΟΓΙΩΝ'].forEach((c, k) => says(g, c, w * 0.73, h * (0.1 + 0.1 * k), w * 0.4, 'plain', 25, '#a5342c')); };
const nail = (g, w, h) => { ground(g, w, h, '#33383a'), glass(g, 6, 6, w - 12, h - 12), (g.fillStyle = 'rgba(150,175,165,.4)'), g.fillRect(w * 0.36, h * 0.05, w * 0.6, h * 0.36); (g.fillStyle = '#111314'), g.fillRect(w * 0.03, h * 0.42, w * 0.3, h * 0.3), says(g, 'NAIL', w * 0.18, h * 0.51, w * 0.26, 'plain', h * 0.1, '#eceeed'); (g.strokeStyle = '#d5d9d8'), (g.lineWidth = 2.5), g.beginPath(), g.arc(w * 0.55, h * 0.58, h * 0.1, 0, 7), g.stroke(); for (let k = 0; k < 4; k++) (g.fillStyle = '#d5d9d8'), g.fillRect(w * 0.48, h * (0.53 + 0.03 * k), w * 0.14, 2.5); };
const toLet = (g, w, h) => { ground(g, w, h, '#4a4f50'), glass(g, 6, 5, w / 2 - 9, h - 10), glass(g, w / 2 + 3, 5, w / 2 - 9, h - 10), (g.fillStyle = '#e8e5de'), g.fillRect(w * 0.1, h * 0.42, w * 0.32, h * 0.18), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.26, h * 0.475, w * 0.28, 'plain', h * 0.06, '#b3312a'), (g.fillStyle = '#77736c'), g.fillRect(w * 0.13, h * 0.54, w * 0.26, 3); };
const posters = (g, w, h) => { ground(g, w, h, '#96928a'); const r = dice(14); for (let k = 0; k < 12; k++) (g.fillStyle = ['#c43a6b', '#e2cf3f', '#c23127', '#e7e3da', '#4a3f7a'][k % 5]), g.fillRect(w * 0.55 * r(), h * 0.85 * r(), w * 0.45, h * 0.14); };

const WALL = 0xd9cfc0, RED = 0x8f3a30, MARBLE = 0x77736c;
const red = {
  name: 'meletiou-drosopoulou red', at: AT, seed: 4226, levels: 6, gf: 4.6, fh: 3.05, back: 0, first: 1, sun: true, paint: WALL, slab: [0.3, 0xe2dcd0],
  flats: { rail: 'bars', iron: RED, cloth: false },
  ring: [[10.1, -13.8, 1], [9.9, -16.9, 1], [23.7, -19, 0], [24.3, -11.3, 2], [20.7, -11.2, 2], [20.6, -8.2, 2], [24.8, -7.8, 0], [24.1, -0.9, 1], [8.1, -2.4, 1], [8.5, -6.1, 1], [6.1, -6.3, 1], [7, -14.1, 1]],
  frames: { H: { wall: 0 }, B: { wall: 1 }, S: { wall: 7 }, V: { wall: 8 }, J: { wall: 9 }, W: { wall: 10 }, K: { wall: 11 }, A: { wall: 10, from: [0, -3.12], to: [7.85, -2.38] } },
  storeys: { 0: [[3.11, 'blind']], 1: [[6.8, 'flats'], [13.4, 'flats'], [13.96, 'blind']], 7: [[0.8, 'blind'], [8.2, 'flats'], [15.4, 'flats'], [16.07, 'blind']], 8: [[3.72, 'flats']], 9: [[2.41, 'blind']], 10: [[0.3, 'blind'], [7.6, 'flats'], [7.85, 'blind']], 11: [[3.11, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x55534f], ['H', 0, null, -0.8, 4.6, 0, 0x5b5e5e], ['V', 0, null, -0.8, 4.6, 0, 0x5b5852], ['B', 0, 6, -0.8, 4.6, 0, 0xb9ab98], ['B', 6, null, -0.8, 4.6, 0, 0x5b5e5e], ['S', 0, 6.9, -0.8, 4.6, 0, 0x4d4b48], ['S', 6.9, null, -0.8, 4.6, 0, WALL]],
  panes: [
    ['A', 5, 5.9, 0, 3.6, 0.05, DOOR], ['V', 0.3, 3.4, 0.9, 3.7, 0.05, BIG, SMALL, 2], ['S', 0.5, 6.4, 3.05, 4.2, 0.05, BIG, 0, 3], ['S', 12.7, 15.5, 0, 3.3, 0.05, BIG, OFFICE, 2],
    ['B', 6.3, 8.1, 0, 2.7, 0.05, DOOR], ['B', 8.6, 10.4, 0.2, 3.5, 0.05, BIG, 0], ['B', 0.8, 3, 1, 4, 0.04, WINDOW, 0, 1, 1], ['B', 3.4, 5.6, 1, 4, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ...[0, 3.5, 7.2].map((u) => ['W', u, u + 0.62, -0.8, 4.6, -0.62, 0, MARBLE]), ['W', 0, 7.85, 4.3, 4.6, -0.3, 0, 0xcfc6b8], ['B', 6, 8.5, 2.85, 3, 0, 1, 0xcfc9bd],
    ['S', 5, 6.1, 3.25, 4.35, 0.1, 0.55, 0xd2cfc6], ['S', 12.1, 12.6, -0.8, 4.6, 0, 0.1, 0xe4ded2],
    ['S', 0, 16.07, 19.85, 20.05, 0, 0.7, 0xe2dcd0], ['W', 0, 7.85, 19.86, 20.04, 0, 0.7, 0xe2dcd0],
  ],
  floors: [['W', [[0, 0], [7.85, 0], [7.85, -2.4], [0, -3.12]], 4.58, false, 0xcdbfa9]],
  cloths: [['V', 0.3, 3.5, 16.6, 1.3, 0.9, 0x2559a8], ['V', 0.3, 3.5, 10.5, 1.3, 1.1, 0x6d7074], ['W', 4, 7.4, 13.5, 1.3, 1, 0x2a5c9f], ['W', 0.6, 3.8, 16.6, 1.3, 0.8, 0x2559a8], ['S', 1, 8, 10.5, 1.4, 0.7, 0x8f9294], ['S', 8.5, 15.2, 7.4, 1.2, 0.4, 0xd8d4ca]],
  boards: [
    ['A', 6, 7.75, 0.05, 3.6, 0.06, 'nail', 0.15], ['A', 0.2, 2.4, 0.05, 3.6, 0.06, 'toLet'], ['A', 2.7, 4.8, 0.05, 3.6, 0.06, 'toLet'], ['H', 0.15, 2.95, 0.05, 3.6, 0.06, 'toLet'], ['B', 10.8, 13.8, 0.05, 3.6, 0.06, 'toLet'],
    ['W', 3.52, 4.1, 0.6, 2.6, 0.02, 'posters'], ['W', 7.22, 7.8, 0.8, 2.8, 0.02, 'posters'],
    ['S', 0.4, 6.2, 0, 3, 0.06, 'shutter'], ['S', 6.25, 6.95, 0.1, 3, 0.08, 'upright'], ['S', 7, 12.05, 0, 2.55, 0.06, 'watches', 0.2], ['S', 7, 12.05, 2.6, 3.95, 0.2, 'clocks', 0.35],
  ],
  pictures: { nail: [180, 340, nail], toLet: [220, 270, toLet], posters: [60, 180, posters], shutter: [480, 240, shutter], upright: [80, 320, upright], watches: [420, 210, watches], clocks: [516, 138, clocks] },
  glows: [['S', 9.5, 1.2, 2.8, 2.4, 1.9, 1.1]],
  street: [['orange', 'W', 5.2, 0.8, 1.56], ['orange', 'V', 3.3, 1.6, 1.4], ['orange', 'S', 9.4, 1.8, 1.75], ['orange', 'S', 14.6, 1.8, 1.75], ['bollard', 'W', 1.5, 0.7], ['bollard', 'S', 12, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_16': { 2796: brown, 2780: office }, '18_16': { 2790: betting, 4226: red } };
