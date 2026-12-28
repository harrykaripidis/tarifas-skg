// Αχαρνών with Μακεδονίας. Measured on Mapillary 2224064171085996, 1338168039991297, 285400133786330, 689064485573626, 410615774226968, 516805186742315, 956986285008018, 143470598196049, 1323006341540900, 525547575787412, 1407756019644892 and 322270256504450 (all April 2022).
// The map has the ruin with a cut corner and its neighbour's yard under the same roof; the photographs show a square corner and a low shed.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-704, -1595];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Paint from a can that nobody can read. */
const scrawl = (g, x, y, w, h, col, thick, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.bezierCurveTo(x + (w * (k - 0.9)) / 7, y + h * r(), x + (w * (k + 0.5)) / 7, y + h * r(), x + (w * k) / 7, y + h * (k % 2 ? 0.05 : 0.95)); g.stroke();
};
/** Small print that stands for lines not to be read. */
const strokes = (g, x, y, w, col, size) => { (g.fillStyle = col); for (let k = 0, a = x; a < x + w - size; k++) { const b = size * (1 + (k * 7) % 4); g.fillRect(a, y, Math.min(b, x + w - a), size), (a += b + size * 0.7); } };
const goods = (g, x, y, w, h, seed, cols, size = 12) => { const r = dice(seed); for (let b = y + size; b <= y + h; b += size + 3) for (let a = x; a < x + w - 4; a += size * 0.8) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(a, b - size * (0.6 + 0.4 * r()), size * 0.7, size * 0.8); };

function dolo(g, w, h) {
  ground(g, w, h, '#d3c5ae'); const m = h / 4.2;
  (g.fillStyle = '#b3202c'), g.fillRect(0, 0, w, m * 0.52), says(g, 'ΠΟΛΥΚΑΤΑΣΤΗΜΑ', w / 2, m * 0.27, w * 0.95, 'plain', m * 0.4, '#f4eeee');
  (g.fillStyle = '#1b1a1e'), g.fillRect(0, m * 0.52, w, m * 0.92), says(g, 'market', w * 0.42, m * 0.83, w * 0.34, 'plain', m * 0.32, '#f1f1f1', 500), says(g, 'DOLO', w * 0.76, m * 0.83, w * 0.32, 'plain', m * 0.36, '#d8303c');
  (g.fillStyle = '#d8303c'), g.fillRect(w * 0.1, m * 0.66, m * 0.32, m * 0.34), says(g, 'D', w * 0.1 + m * 0.16, m * 0.84, m * 0.3, 'plain', m * 0.3, '#fff'), says(g, 'www.doloshop.gr', w / 2, m * 1.22, w * 0.7, 'plain', m * 0.2, '#e4e4e4', 400);
  (g.fillStyle = '#d9d6d2'), g.fillRect(0, m * 1.44, w, m * 0.12), (g.fillStyle = '#7aa7c2'), g.fillRect(w * 0.2, m * 1.6, w * 0.8, m * 0.2);
  slats(g, w * 0.22, m * 1.8, w * 0.74, m * 2.3, '#8a9793', '#66736f'); for (const [y, s] of [[1.95, 5], [2.95, 23]]) scrawl(g, w * 0.27, m * y, w * 0.62, m * 0.75, '#2c2a44', 17, s), scrawl(g, w * 0.27, m * y, w * 0.62, m * 0.75, '#6d62a8', 9, s);
}
function wholesale(g, w, h) {
  const y = h * 0.54; ground(g, w, h, '#dfe6ea'), (g.fillStyle = '#c0232d'), g.fillRect(0, 0, w, y);
  says(g, 'ΠΡΑΤΗΡΙΟ ΕΡΓΟΣΤΑΣΙΩΝ', w / 2, y * 0.13, w * 0.95, 'plain', 34, '#fff'), says(g, 'ΤΑ ΠΑΝΤΑ ΓΙΑ ΤΟΝ ΕΠΑΓΓΕΛΜΑΤΙΑ', w / 2, y * 0.29, w * 0.8, 'plain', 16, '#f6dede'), says(g, 'ΤΡΟΦΟΔΟΣΙΕΣ', w / 2, y * 0.45, w * 0.62, 'plain', 32, '#f0c33a');
  strokes(g, w * 0.08, y * 0.59, w * 0.84, '#f6e6e6', 6), strokes(g, w * 0.14, y * 0.68, w * 0.72, '#f6e6e6', 6), (g.fillStyle = '#e4b93a'), g.fillRect(w * 0.05, y * 0.76, w * 0.9, y * 0.08), says(g, 'ΠΩΛΗΣΗ ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, y * 0.92, w * 0.85, 'plain', 17, '#f0c33a');
  for (const [x, t] of [[0, 'ΧΑΡΤΙΚΑ'], [0.5, 'ΑΠΟΡΡΥΠΑΝΤΙΚΑ']]) {
    (g.fillStyle = '#2f5f9e'), g.fillRect(w * x + 2, y + 3, w / 2 - 4, h * 0.09), says(g, t, w * (x + 0.25), y + h * 0.05, w * 0.42, 'plain', 19, '#fff'), (g.fillStyle = '#b9d8e6'), g.fillRect(w * x + 2, y + h * 0.1, w / 2 - 4, h * 0.36);
    goods(g, w * x + 14, y + h * 0.12, w / 2 - 28, h * 0.3, x ? 7 : 3, x ? ['#e8792f', '#3f7fc4', '#f2f2ee', '#d23a55', '#63a94f'] : ['#4fb3c4', '#f4f4f2', '#d4548e', '#e9e3f0'], 27);
  }
}
const stock = (g, w, h) => { ground(g, w, h, '#2b2422'), goods(g, 4, 2, w - 8, h - 8, 11, ['#6f5f4c', '#8f8474', '#5c4a3c', '#7d7468', '#453f3a'], 24); (g.fillStyle = '#7c3a30'); for (let k = 0; k < 4; k++) g.fillRect((k * w) / 3 - 2, 0, 4, h); g.fillRect(0, h * 0.48, w, 4); };

const CREAM = 0xd5c3ab, GREEN = 0x2b7f5e;
const block = {
  name: 'acharnon-makedonias dolo', at: AT, seed: 26993, levels: 7, gf: 5, fh: 3.05, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.25, 0xcfc6b6], flats: { rail: 'bars', iron: 0x8d8a84, cloth: GREEN, stripes: false },
  ring: [[13.3, 5, 1], [13.8, 0.7, 1], [28.5, 4.1, 0], [27, 16.9, 2], [20.9, 15.7, 2], [21.4, 19.9, 0], [7, 18.5, 1], [7.2, 4.1, 1]],
  frames: { D: { wall: 0 }, N: { wall: 1 }, W: { wall: 6 }, T: { wall: 7 }, A: { wall: 6, from: [0, -4], to: [14.4, -4] }, end: { wall: 6, from: [14.4, -4], to: [14.4, 0] }, lot: { wall: 1, from: [8, 5.84], to: [20.8, 5.76] }, lotW: { wall: 1, from: [20.8, 5.76], to: [22.5, 12.35] } },
  storeys: { 0: [[4.33, 'blind']], 1: [[0.4, 'blind'], [7.4, 'flats'], [14.5, 'flats'], [15.09, 'blind']], 6: [[0.3, 'blind'], [7.1, 'flats'], [14.1, 'flats'], [14.4, 'blind']], 7: [[6.17, 'blind']] },
  plain: [['D', 0, null, -0.8, 5, 0, CREAM], ['N', 0, null, -0.8, 5, 0, 0xcfc6b4], ['T', 0, 2.2, -0.8, 5, 0, CREAM], ['A', 0, null, -0.8, 5, 0, 0x9c8f7c], ['end', 0, null, -0.8, 5, 0, 0xd9cdb8]],
  panes: [['N', 1.4, 3.4, 0, 2.8, 0.05, DOOR], ['N', 4.6, 9.6, 0.9, 2.9, 0.05, SHOP, SMALL, 2]],
  boxes: [
    ...[[0, 0.95], [3.4, 4.3], [10, 11], [13.4, 14.38]].flatMap(([a, z]) => [['W', a, z, -0.8, 5, -0.75, 0, 0xd8cdb6], ['W', a - 0.01, z + 0.01, 1.6, 2.7, -0.76, 0.015, 0x77797a]]),
    ['W', 0, 14.4, 4.65, 5, -0.4, 0, CREAM], ['T', 2.2, 6.15, 4.65, 5, -0.4, 0, CREAM], ['A', 4.6, 5.1, 0, 4.9, 0, 0.12, 0xb8ab96], ['A', 9.3, 9.8, 0, 4.9, 0, 0.12, 0xb8ab96],
    ['N', 0.2, 15.05, 4.42, 4.86, 0, 0.35, 0xd9822c], ['N', 0.2, 15.05, 4.56, 4.7, 0, 0.37, 0xb5342a],
    ['N', 0, 15.1, 23.32, 23.55, 0, 1.2, 0xcfc6b6], ['W', 0, 14.4, 23.33, 23.56, 0, 1.2, 0xcfc6b6],
  ],
  floors: [['W', [[0, 0], [14.4, 0], [14.4, -4.05], [0, -4.05]], 4.98, false, 0xb9ad9a]],
  rails: [['W', 4.3, 10, 0, 1.5, -0.2, 'bars', 0x8a4a3c], ['lot', 0, 12.8, 0, 2, 0, 'bars', 0x6d919b], ['lotW', 0, 6.7, 0, 2, 0, 'bars', 0x6d919b], ['W', 2, 10.6, 0, 0.55, 3.75, 'bars', 0x3a3834]],
  cloths: [['W', 7.3, 14, 7.75, 1.6, 1.3, GREEN], ['W', 7.3, 14, 10.8, 1.6, 1.3, 0x328a67], ['W', 7.3, 14, 16.9, 1.6, 0.8, GREEN], ['W', 0.4, 7, 19.95, 1.6, 1.2, 0x25704f]],
  boards: [['D', 0.02, 4.31, 0, 4.2, 0.08, 'dolo', 0.12], ['N', 10.4, 15.05, 0.25, 4.4, 0.06, 'wholesale', 0.1], ['T', 2.25, 6.1, 3.3, 4.3, 0.05, 'banner', 0.05],
    ['A', 1, 4.5, 0.05, 3.9, 0.06, 'stock', 0.15], ['A', 5.2, 9.2, 0.05, 3.9, 0.06, 'stock', 0.15], ['A', 9.9, 13.2, 0.05, 3.9, 0.06, 'stock', 0.1], ['W', 3.5, 4.2, 2.1, 3.3, 0.04, 'offer']],
  pictures: { dolo: [360, 352, dolo], wholesale: [370, 330, wholesale], stock: [200, 200, stock],
    banner: [300, 78, (g, w, h) => { ground(g, w, h, '#d5dce2'), (g.fillStyle = '#b3202c'), g.fillRect(0, 0, w, 9), strokes(g, 16, 24, w - 32, '#2f5f9e', 12), strokes(g, 30, 52, w - 60, '#b3202c', 9); }],
    offer: [70, 120, (g, w, h) => { ground(g, w, h, '#e9ecdf'), (g.fillStyle = '#6fb0c0'), g.fillRect(0, 0, w, 22), goods(g, 6, 28, w - 12, 50, 5, ['#d9a93a', '#5a9a54', '#c04a3a'], 14), says(g, '10.99€', w / 2, 100, w * 0.9, 'plain', 22, '#c0232d'); }] },
  glows: [['A', 7, 1.4, 3, 4, 2.4, 0.8]],
  hedges: [['W', 2.2, 4.2, 3, 0.9], ['W', 5.3, 7.2, 3, 0.9], ['W', 8.5, 10.4, 3, 0.9]],
};

const BLACK = '#19191b';
const down = (g, w, h) => { ground(g, w, h, BLACK), slats(g, w * 0.17, h * 0.14, w * 0.8, h * 0.84, '#26262a', '#17171a'), says(g, 'ΑΚΡΑΙΟΝ · cafe · koulouri', w * 0.55, h * 0.06, w * 0.8, 'plain', 14, '#d8d5cc'), scrawl(g, w * 0.3, h * 0.34, w * 0.5, h * 0.14, '#a9a59c', 3, 8), scrawl(g, w * 0.3, h * 0.55, w * 0.55, h * 0.36, '#b59a76', 3, 31); };
const downSouth = (g, w, h) => { ground(g, w, h, BLACK), slats(g, w * 0.05, h * 0.16, w * 0.88, h * 0.82, '#3a3a3d', '#252528'), scrawl(g, w * 0.26, h * 0.56, w * 0.5, h * 0.24, '#d9cf2e', 7, 14); };
const upright = (text) => [44, 330, (g, w, h) => { ground(g, w, h, '#111113'), g.save(), g.translate(w / 2, h / 2), g.rotate(Math.PI / 2), says(g, text, 0, 0, h * 0.9, 'plain', 25, '#eceae4'), g.restore(); }];
function kiosk(g, w, h) {
  ground(g, w, h, '#b7b1a2'); const y = h * 0.16; (g.fillStyle = '#e8cf1f'), g.fillRect(0, y, w, h * 0.19), goods(g, 4, y, w * 0.24, h * 0.17, 6, ['#3f7a35', '#b5652a', '#8a2f2a', '#c9a13a'], 13), goods(g, w * 0.8, y, w * 0.19, h * 0.17, 9, ['#3f7a35', '#b5652a', '#8a2f2a'], 13);
  says(g, 'ΨΙΛΙΚΑ & ΤΣΙΓΑΡΑ', w * 0.52, y + h * 0.055, w * 0.52, 'plain', 23, '#a8202a'), says(g, 'মায়ের দোয়া', w * 0.52, y + h * 0.135, w * 0.48, 'plain', 25, '#1f5130');
  (g.fillStyle = '#221c1a'), g.fillRect(0, h * 0.36, w, h * 0.64), goods(g, 5, h * 0.37, w * 0.27, h * 0.58, 21, ['#c2423a', '#d8a93b', '#e4e0d6', '#4b7fae', '#7da14e'], 14), goods(g, w * 0.36, h * 0.42, w * 0.36, h * 0.26, 22, ['#8a7a60', '#a5473b', '#c9b98e', '#5b6f58'], 10), goods(g, w * 0.36, h * 0.74, w * 0.36, h * 0.2, 25, ['#3a5aa5', '#c23a34', '#4f8a4a', '#d9d5cc'], 17), goods(g, w * 0.76, h * 0.37, w * 0.22, h * 0.58, 23, ['#5e5148', '#a5473b', '#c9c2b4', '#8a6d42'], 13);
  (g.fillStyle = 'rgba(255,244,214,.6)'), g.fillRect(w * 0.42, h * 0.385, w * 0.24, 6);
}
function hair(g, w, h) {
  ground(g, w, h, '#d9d7d0'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a9c8d6'), f.addColorStop(1, '#e0b7c6'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.32);
  says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.11, w * 0.62, 'plain', 34, '#2b2a33'), says(g, 'বাংলাদেশী সেলুন', w * 0.5, h * 0.23, w * 0.52, 'plain', 23, '#a8303c');
  (g.fillStyle = '#4c423e'), g.fillRect(4, h * 0.34, w * 0.27, h * 0.64), (g.strokeStyle = '#8a7e74'), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < 12; k++) g.moveTo(4, h * (0.36 + k * 0.05)), g.lineTo(w * 0.28, h * (0.44 + k * 0.05)); g.stroke();
  (g.fillStyle = '#4b5557'), g.fillRect(w * 0.36, h * 0.35, w * 0.6, h * 0.52), (g.fillStyle = 'rgba(220,230,232,.18)'), g.fillRect(w * 0.5, h * 0.35, w * 0.12, h * 0.52), (g.fillStyle = '#e9e7e0'); for (const [x, y] of [[0.37, 0.42], [0.37, 0.58], [0.45, 0.4]]) g.fillRect(w * x, h * y, 22, 28);
  for (const x of [0.52, 0.66, 0.82]) (g.fillStyle = '#b05a8a'), g.beginPath(), g.arc(w * x, h * 0.78, 8, 0, 7), g.fill(), (g.fillStyle = '#e6e2da'), g.fillRect(w * x - 7, h * 0.81, 14, 15);
}
function saloon(g, w, h) {
  ground(g, w, h, '#5b6a66'); const y = h * 0.23; (g.fillStyle = '#3f8f82'), g.fillRect(0, 0, w, y), says(g, 'Saloon beauty Roya', w / 2, h * 0.075, w * 0.84, 'brush', 38, '#c3242e'), says(g, 'صالون زیبائی رویا', w / 2, h * 0.175, w * 0.46, 'plain', 24, '#f2efe6');
  for (const [x, t] of [[0.12, 'زنانه'], [0.88, 'مردانه']]) (g.fillStyle = '#1e2422'), g.beginPath(), g.ellipse(w * x, h * 0.18, w * 0.09, h * 0.035, 0, 0, 7), g.fill(), says(g, t, w * x, h * 0.18, w * 0.15, 'plain', 14, '#f2efe6');
  (g.fillStyle = '#22211f'), g.fillRect(0, y + 4, w, h * 0.06), strokes(g, w * 0.08, y + 12, w * 0.84, '#d8d3c4', 5), slats(g, 0, h * 0.3, w, h * 0.42, '#a9b0a8', '#878e87');
  scrawl(g, w * 0.08, h * 0.36, w * 0.8, h * 0.28, '#5fb58c', 30, 40), scrawl(g, w * 0.1, h * 0.35, w * 0.76, h * 0.27, '#2c2450', 25, 41), scrawl(g, w * 0.1, h * 0.35, w * 0.76, h * 0.27, '#5a43a0', 13, 41);
  (g.fillStyle = '#2b2526'), g.fillRect(0, h * 0.73, w, h * 0.27), (g.fillStyle = '#d99aa2'), g.fillRect(w * 0.42, h * 0.76, w * 0.2, h * 0.16), (g.fillStyle = '#5a1d2a'), g.fillRect(w * 0.68, h * 0.74, w * 0.28, h * 0.26);
}
const roller = (col, dark) => (g, w, h) => slats(g, 0, 0, w, h, col, dark);
const blinds = (g, w, h) => { ground(g, w, h, '#cfc3b0'), slats(g, 7, 7, w - 14, h * 0.55, '#7d6650', '#59483a', 6), (g.fillStyle = '#23272a'), g.fillRect(7, h * 0.6, w - 14, h * 0.36); };

const PINK = 0xd6baa0, GREY = 0x8f8b82, five = [0, 1, 2, 3, 4];
const akraion = {
  name: 'acharnon-makedonias akraion', at: AT, seed: 24493, levels: 6, gf: 4.6, fh: 3.25, back: 0, first: 1, sun: true, paint: PINK, slab: [0.24, 0xb9b3a6], worn: 0.3, flats: { rail: 'bars', iron: 0x6d706d, cloth: 0x4d6b5a, stripes: false },
  ring: [[-29.9, -15.7, 2], [-23.6, -15.6, 2], [-23.5, -19.6, 0], [-9, -19.3, 1], [-9.5, -1.6, 1], [-30.2, -0.2, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[0.4, 'blind'], [8.6, 'flats', { tint: GREY, cloth: false }], [16.9, 'flats', { tint: GREY, cloth: false }], [17.7, 'blind', { tint: 0xb9b3a6 }]], 4: [[0.4, 'blind'], [6.8, 'flats'], [13.4, 'flats'], [20.74, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, 0x8d877b], ['S', 0, 14.9, -0.8, 4.6, 0, 0xb3a591], ['S', 14.9, null, -0.8, 4.6, 0, 0x1c1c1e]],
  panes: [['S', 10.8, 12.7, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['E', 0, 17.7, 4.3, 4.62, 0, 0.9, 0xb9b3a6], ['E', 0, 3.6, 3.95, 4.15, 0, 0.8, 0x1c1c1e], ['S', 14.9, 20.7, 3.95, 4.15, 0, 0.7, 0x1c1c1e],
    ['E', 9, 9.9, 3.45, 4.1, 0, 0.35, 0xd5d3cb], ['E', 16, 16.9, 3.1, 3.75, 0, 0.35, 0xc9c7bf], ['S', 13.9, 14.7, 3.1, 3.7, 0, 0.35, 0xd5d3cb], ['E', 17.3, 17.48, -0.5, 20.8, 0, 0.16, 0xa9a398],
    ['S', 13.4, 13.75, 4.6, 20.85, 0, 0.5, 0xbfb2a0], ['S', 0, 20.74, 20.85, 21.1, 0, 0.5, 0xb9b3a6], ['E', 0, 17.7, 20.86, 21.11, 0, 1, 0xb9b3a6],
    ...five.map((k) => ['S', 19.4, 20.7, 4.75 + 3.25 * k, 5.7 + 3.25 * k, 0, 0.1, 0xd9d2c2]),
  ],
  boards: [['E', 0.7, 3.55, 0, 3.95, 0.06, 'down'], ['E', 0.05, 0.6, 0, 3.7, 0.12, 'koulouri', 0.05], ['E', 3.65, 7.7, 0, 3.7, 0.06, 'kiosk', 0.35], ['E', 7.8, 11.7, 0, 3.15, 0.06, 'hair', 0.2], ['E', 11.8, 15.7, 0, 4.05, 0.06, 'saloon', 0.1], ['E', 15.85, 17.1, 0.3, 2.9, 0.06, 'poster'],
    ['S', 15.1, 19.6, 0, 3.8, 0.06, 'downSouth'], ['S', 20.1, 20.65, 0, 3.7, 0.12, 'akraion', 0.05], ['S', 13.1, 14.7, 0, 2.8, 0.06, 'lead'], ['S', 1, 4, 0, 3.2, 0.06, 'sand'], ['S', 4.6, 7.4, 0, 3.2, 0.06, 'sand'], ['S', 7.9, 10.4, 0, 3.2, 0.06, 'sand'],
    ...five.flatMap((k) => [['S', 14.6, 15.8, 5.6 + 3.25 * k, 7.1 + 3.25 * k, 0.05, 'blinds'], ['S', 19.5, 20.6, 5.7 + 3.25 * k, 7.6 + 3.25 * k, 0.05, 'hollow']])],
  pictures: { down: [230, 300, down], downSouth: [280, 236, downSouth], koulouri: upright('cafe · koulouri ·'), akraion: upright('· ΑΚΡΑΙΟΝ · cafe ·'), kiosk: [370, 338, kiosk], hair: [350, 283, hair], saloon: [350, 363, saloon], lead: [80, 140, roller('#3d3a38', '#292726')], sand: [130, 140, roller('#a89c88', '#8a7f6d')], blinds: [60, 75, blinds],
    hollow: [40, 70, (g, w, h) => ground(g, w, h, '#2c2d2c')],
    poster: [90, 187, (g, w, h) => { ground(g, w, h, '#c98f92'); for (const y of [0.02, 0.35]) (g.fillStyle = '#7a3a3c'), g.fillRect(5, h * y, w - 10, h * 0.3), (g.fillStyle = '#e6bdb0'), g.beginPath(), g.ellipse(w * 0.45, h * (y + 0.17), w * 0.3, h * 0.07, -0.4, 0, 7), g.fill(); (g.fillStyle = '#efe6e0'), g.fillRect(5, h * 0.7, w - 10, h * 0.27), strokes(g, 12, h * 0.76, w - 24, '#a8303c', 6), strokes(g, 12, h * 0.86, w - 24, '#4a4a4a', 5); }] },
  hedges: [['E', 11.8, 13.6, 3.9, 0.7], ['E', 14.3, 16.4, 3.9, 0.7]],
  rails: [['E', 11.4, 16.8, 0, 0.55, 4.7, 'bars', 0x3a3834]],
  glows: [['E', 5.7, 1.2, 3, 2.8, 2, 1.1], ['E', 9.8, 1.2, 2.6, 2, 1.9, 0.7]],
  street: [['clear', 'E', 7.4, 5.3, 1.5, 'tree'], ['clear', 'E', 16.8, 5.6, 1.5, 'tree'], ['mulberry', 'E', 3.9, 4.2, 1], ['mulberry', 'E', 10.2, 4.2, 1.1], ['bollard', 'E', 1.6, 5.2]],
};

/** Shutters that hang open before a dark room: nobody lives in the ruin. */
const gone = (g, w, h) => { ground(g, w, h, '#8a7862'), (g.fillStyle = '#17150f'), g.fillRect(8, 8, w - 16, h - 14), slats(g, 8, 8, w * 0.24, h - 14, '#6e5b47', '#4a3c2f', 6), slats(g, w * 0.72, 8, w * 0.2, h - 14, '#6e5b47', '#4a3c2f', 6), (g.fillStyle = '#5c4b3b'), g.fillRect(w * 0.32, h * 0.32, w * 0.4, 5), g.fillRect(w * 0.5, 8, 4, h - 14); };
const shut = (g, w, h) => { ground(g, w, h, '#7a6a56'), slats(g, 9, 9, w / 2 - 11, h - 16, '#8b7a62', '#54473a', 6), slats(g, w / 2 + 2, 9, w / 2 - 11, h - 16, '#83725b', '#4f4336', 6); };
const portal = (g, w, h) => { ground(g, w, h, '#4a3d31'), (g.fillStyle = '#1b1a17'), g.fillRect(10, 10, w - 20, h * 0.2); for (const x of [10, w / 2 + 2]) (g.fillStyle = '#4e5548'), g.fillRect(x, h * 0.25, w / 2 - 12, h * 0.74), (g.fillStyle = '#23231f'), g.fillRect(x + 8, h * 0.29, w / 2 - 28, h * 0.32), (g.fillStyle = '#3c4238'), g.fillRect(x + 8, h * 0.68, w / 2 - 28, h * 0.24); };
const boarded = (g, w, h) => { ground(g, w, h, '#6c5a4a'), (g.fillStyle = '#1d1716'), g.fillRect(8, 8, w - 16, h * 0.3), (g.fillStyle = '#5f2a24'), g.fillRect(8, h * 0.32, w - 16, h * 0.68), scrawl(g, 14, h * 0.6, w - 28, h * 0.22, '#a89f98', 3, 12); };
const lattice = (g, w, h) => { ground(g, w, h, '#3a1816'), (g.strokeStyle = '#8a7768'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const tags = (g, w, h) => { ground(g, w, h, '#8d8780'), scrawl(g, w * 0.04, h * 0.2, w * 0.36, h * 0.6, '#26262e', 6, 51), scrawl(g, w * 0.46, h * 0.3, w * 0.22, h * 0.5, '#8a2a2e', 4, 52), scrawl(g, w * 0.72, h * 0.15, w * 0.24, h * 0.7, '#2f3560', 6, 53); };

const RUIN = 0xb3a083, STUCCO = 0x9c8a70;
const frame = (f, a, z, y0, y1) => [[f, a - 0.28, a, y0, y1, 0, 0.1, STUCCO], [f, z, z + 0.28, y0, y1, 0, 0.1, STUCCO], [f, a - 0.4, z + 0.4, y1, y1 + 0.3, 0, 0.28, 0x8a7a63], [f, a - 0.32, z + 0.32, y0 - 0.2, y0, 0, 0.2, STUCCO]];
const ruin = {
  name: 'acharnon-makedonias ruin', at: AT, seed: 23720, levels: 2, gf: 5.4, fh: 5.4, back: 0, first: 9, sun: false, paint: RUIN, slab: [0.2, STUCCO], worn: 0.85,
  ring: [[-25.5, 18.4, 2], [-25.5, 12.5, 2], [-27.5, 12.3, 0], [-27.8, 6.5, 1], [-11.3, 5.05, 1], [-11.55, 18.5, 2]],
  frames: { N: { wall: 3 }, E: { wall: 4 }, yard: { wall: 4, from: [-3.5, -0.3], to: [-3.5, -13] } },
  storeys: { 0: [[5.9, 'blind']], 3: [[16.56, 'blind']], 4: [[13.45, 'blind']], 5: [[13.95, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, 0xab987a, 0.85], ['E', 0, null, -0.8, 5.4, 0, 0xb0a28c, 0.85]],
  panes: [],
  boxes: [
    ['N', 0, 16.56, -0.8, 0.55, 0, 0.14, 0x7d6353], ['N', 0, 16.56, 1.75, 1.95, 0, 0.12, STUCCO], ['E', 0, 13.45, -0.8, 0.55, 0, 0.12, 0x84796c],
    ['N', 0, 16.56, 5.45, 5.7, 0, 0.2, STUCCO], ['E', 0, 13.45, 5.45, 5.7, 0, 0.2, STUCCO], ['N', 0, 0.6, 0.55, 9.9, 0, 0.09, 0xa8977c], ['E', 12.85, 13.45, 0.55, 9.9, 0, 0.09, 0xa8977c], ['E', 0, 0.6, 0.55, 9.9, 0, 0.09, 0xa8977c],
    ['N', -0.6, 16.56, 10.2, 10.75, 0, 0.6, 0x7f705c], ['E', 0, 14.05, 10.21, 10.74, 0, 0.58, 0x7f705c], ['N', -0.75, 16.6, 10.76, 10.98, -1.2, 0.78, 0x94654c], ['E', -0.1, 14.2, 10.77, 10.97, -1.2, 0.76, 0x94654c],
    ['N', 4.9, 5.6, 0, 4.4, 0, 0.3, 0x86745f], ['N', 8.2, 8.9, 0, 4.4, 0, 0.3, 0x86745f], ['N', 4.6, 9.2, 4.4, 4.75, 0, 0.55, 0x86745f], ['N', 5.3, 8.5, 4.75, 5.05, 0, 0.45, 0x86745f], ['N', 6.1, 7.7, 5.05, 5.35, 0, 0.4, 0x86745f], ['N', 5.2, 8.6, -0.5, 0.18, 0, 0.7, 0x9a9284],
    ...frame('N', 2, 3.2, 2.5, 4.7), ...frame('N', 11.1, 12.3, 2.5, 4.9), ...frame('N', 14.1, 15.3, 2.7, 4.7), ...[2, 11.1, 14.1].flatMap((u) => frame('N', u, u + 1.2, 6.6, 9.2)), ...frame('N', 6.3, 7.5, 6.6, 9.2),
    ...frame('E', 2.55, 3.75, 1.9, 4.5), ...[2.55, 6.15, 10].flatMap((u) => frame('E', u, u + 1.2, 6.3, 9.1)), ['E', 5.85, 6.15, 0, 4.5, 0, 0.12, STUCCO], ['E', 7.35, 7.65, 0, 4.5, 0, 0.12, STUCCO], ['E', 5.7, 7.8, 4.5, 4.8, 0, 0.28, 0x8a7a63],
    ['E', 4.5, 9, 5.72, 5.95, 0, 1, 0xa2937b], ['E', 4.5, 4.8, 5.95, 6.9, 0.7, 1, 0xa2937b], ['E', 8.7, 9, 5.95, 6.9, 0.7, 1, 0xa2937b], ['E', 7.7, 12.8, 1.4, 4.2, 0, 0.05, 0xb9b8b2], ['E', 9.9, 11.3, 4.4, 4.9, 0, 0.04, 0x8a4c3c],
    ['E', -3.55, 0, -0.8, 4.1, -9, -0.25, 0xa39c92], ['E', -3.55, 0.1, 4.1, 4.3, -9, 0, 0x8e877d],
  ],
  rails: [['E', 4.8, 8.7, 5.95, 0.9, 0.92, 'ornate', 0x2e2a27], ['E', -3.4, 3.4, -0.05, 0.6, 4.2, 'bars', 0x3a3834]],
  boards: [['N', 6.2, 7.7, 0.2, 4.2, 0.06, 'portal'], ['N', 2, 3.2, 2.5, 4.7, 0.05, 'shut'], ['N', 11.1, 12.3, 2.5, 4.9, 0.05, 'shut'], ['N', 14.1, 15.3, 2.7, 4.7, 0.05, 'shut'], ['N', 2, 3.2, 6.6, 9.2, 0.05, 'gone'], ['N', 6.3, 7.5, 6.6, 9.2, 0.05, 'gone'], ['N', 11.1, 12.3, 6.6, 9.2, 0.05, 'gone'], ['N', 14.1, 15.3, 6.6, 9.2, 0.05, 'shut'],
    ['N', 10.6, 12.8, 0.05, 1.7, 0.17, 'lattice'], ['N', 2, 3.3, 0.6, 1.5, 0.17, 'lattice'], ['N', 13.7, 15.6, 0.05, 1.7, 0.17, 'gate'], ['N', 0.1, 2.6, 2, 3, 0.35, 'rites'],
    ['E', 2.55, 3.75, 1.9, 4.5, 0.05, 'gone'], ['E', 6.15, 7.35, 0, 4.5, 0.05, 'boarded'], ['E', 2.55, 3.75, 6.3, 9.1, 0.05, 'gone'], ['E', 6.15, 7.35, 6, 9.1, 0.05, 'gone'], ['E', 10, 11.2, 6.3, 9.1, 0.05, 'gone'], ['E', 8.3, 12.7, 1.45, 2.3, 0.12, 'funeral', 0.05], ['E', 0.7, 5.5, 0.6, 1.75, 0.05, 'tags'], ['E', 9, 12.8, 0.56, 1.35, 0.05, 'tags'],
    ['E', -3.2, -1.3, 0, 3, -0.2, 'gate'], ['yard', 1.5, 8.5, 6, 8.2, 0.1, 'geco'], ['yard', 0.5, 8.5, 4.4, 5.9, 0.1, 'tags']],
  pictures: { portal: [110, 290, portal], shut: [90, 170, shut], gone: [90, 200, gone], boarded: [90, 330, boarded], lattice: [130, 98, lattice], gate: [120, 130, (g, w, h) => { ground(g, w, h, '#75695a'), (g.fillStyle = '#4c443a'); for (let x = 6; x < w; x += 19) g.fillRect(x, 5, 3, h - 10); }], tags: [300, 72, tags], geco: plate(230, 72, '#17171a', [['GECO', 0.54, 'plain', 66, '#ecebe6']]),
    funeral: [430, 83, (g, w, h) => { ground(g, w, h, '#33307c'), says(g, 'ΓΡΑΦΕΙΟ ΤΕΛΕΤΩΝ', w / 2, h * 0.32, w * 0.88, 'plain', 38, '#e6e4ee'), strokes(g, w * 0.12, h * 0.64, w * 0.76, '#c9c6dc', 13); }],
    rites: [220, 88, (g, w, h) => { ground(g, w, h, '#c9cac6'), says(g, 'ΓΡΑΦΕΙΑ ΤΕΛΕΤΩΝ', w / 2, h * 0.2, w * 0.92, 'plain', 22, '#3b3f46'), strokes(g, 20, h * 0.42, w - 40, '#33508f', 13), strokes(g, 34, h * 0.68, w - 68, '#33508f', 11), scrawl(g, w * 0.3, h * 0.6, w * 0.4, h * 0.3, '#1d1d20', 4, 77); }] },
  street: [['clear', 'E', 1.8, 4.6, 2, 'tree'], ['bollard', 'E', 12.6, 4.4], ['bollard', 'E', 9.6, 4.4]],
};

const MARBLE = 0x99948c, BAND = 0xc4c0b7;
function furniture(g, w, h) {
  ground(g, w, h, '#c9c7c1'); const y = h * 0.2; (g.fillStyle = '#4a1a20'), g.fillRect(0, 0, w, y), says(g, 'ΕΠΙΠΛΩΣΕΙΣ', w / 2, y * 0.54, w * 0.9, 'slab', 42, '#e0b53a');
  (g.fillStyle = '#2b2422'), g.fillRect(6, y + 5, w - 12, h - y - 14), goods(g, 14, y + 12, w - 28, h * 0.6, 61, ['#5a3a2c', '#7c5c40', '#3a2f2c', '#8a2f2a'], 24), (g.fillStyle = '#e3a92c'); for (const x of [0.42, 0.7]) g.fillRect(w * x, h * 0.36, w * 0.14, h * 0.05);
  (g.fillStyle = '#d9d8d3'); for (let k = 0; k <= 20; k++) g.fillRect(6 + ((w - 14) * k) / 20, h * 0.46, 3, h * 0.5); for (const k of [0.45, 0.93]) g.fillRect(4, h * k, w - 8, 6); g.fillRect(w * 0.33, y, 7, h - y);
}
const efka = {
  name: 'acharnon-makedonias offices', at: AT, seed: 24487, levels: 6, gf: 6, fh: 2.9, back: 0, first: 9, sun: true, paint: BAND, slab: [0.2, BAND], worn: 0.25,
  ring: [[-34.2, -19.9, 2], [-33.8, -35.8, 0], [-8.6, -35.2, 1], [-9, -19.3, 0]],
  frames: { E: { wall: 2 } },
  storeys: { 2: [[15.9, 'blind']] },
  plain: [['E', 0, 13.2, -0.8, 6, 0, MARBLE], ['E', 13.2, null, -0.8, 6, 0, 0x57534f]],
  panes: [...five.flatMap((k) => [['E', 0.5, 12.6, 6.95 + 2.9 * k, 8.55 + 2.9 * k, 0.04, BIG, OFFICE, 7, k + 1], ['E', 13.7, 15.8, 6.75 + 2.9 * k, 8.45 + 2.9 * k, 0.04, BIG, OFFICE, 3, k + 1]]),
    ['E', 1.4, 2.9, 0, 2.9, 0.05, DOOR], ['E', 3.3, 5.7, 0.3, 3.4, 0.05, BIG, OFFICE], ['E', 3.3, 5.7, 3.95, 4.85, 0.05, BIG, OFFICE], ['E', 6.2, 9, 3.95, 4.85, 0.05, BIG, OFFICE], ['E', 7, 8.4, 0, 2.6, 0.1, DOOR], ['E', 13.8, 15.7, 0, 4.4, 0.05, BIG, OFFICE]],
  boxes: [
    ['E', -0.3, 15.9, 5.75, 6.15, 0, 1.1, BAND], ['E', 6.2, 9.1, 0, 3.1, 0, 0.08, 0xaaa9a5], ['E', 13.1, 13.5, -0.8, 20.8, 0, 0.45, 0xb3aea4], ['E', 0, 0.35, 6.15, 20.8, 0, 0.4, 0xb3aea4],
    ...five.flatMap((k) => [['E', 0.35, 13.1, 6.15 + 2.9 * k, 6.9 + 2.9 * k, 0, 0.35, BAND], ['E', 0.35, 13.1, 8.6 + 2.9 * k, 8.75 + 2.9 * k, 0, 0.3, 0xa8a399]]),
    ...[14.2, 14.9, 15.6].map((u) => ['E', u, u + 0.12, 6.15, 20.6, 0, 0.3, 0xcac7bf]), ['E', 0, 15.9, 20.5, 20.95, 0, 0.5, BAND],
    ...[[0.5, 1], [4.2, 1], [6.8, 1], [11.4, 1], [4.1, 2], [7, 2], [11.7, 2], [4, 3], [7.4, 3], [11.7, 3], [5, 4], [8, 4], [11.8, 4], [6.4, 0]].map(([u, k]) => ['E', u, u + 0.85, 6.75 + 2.9 * k, 7.4 + 2.9 * k, 0.35, 0.7, 0xdcdad4]),
  ],
  cloths: [['E', 9.2, 12.9, 5.6, 1.6, 1.7, 0xc99a4a]],
  rails: [['E', 13.6, 15.85, 0, 2.2, 0.5, 'bars', 0x5c5a58], ['E', 6.4, 9, -0.05, 0.6, 4.7, 'bars', 0x2f9270], ['E', 10.4, 14.6, -0.05, 0.6, 4.7, 'bars', 0x2f9270]],
  boards: [['E', 0.9, 2.5, 3.1, 3.65, 0.08, 'efka', 0.15], ['E', 9.4, 12.6, 0, 3.6, 0.06, 'furniture', 0.2]],
  pictures: { efka: [150, 52, (g, w, h) => { ground(g, w, h, '#e6e7ea'); for (const [k, c] of ['#d8433a', '#e08a2f', '#3f7fc4', '#2b4a94', '#6b3f94', '#36a0b8'].entries()) (g.fillStyle = c), g.beginPath(), g.moveTo(28, h / 2), g.arc(28, h / 2, 18, (k * Math.PI) / 3, ((k + 1) * Math.PI) / 3), g.fill(); says(g, 'ΕΦΚΑ', w * 0.65, h * 0.54, w * 0.55, 'plain', 32, '#2d3a5c'); }], furniture: [290, 326, furniture] },
  glows: [['E', 11, 1.2, 2.8, 2.4, 1.9, 0.8]],
  street: [['clear', 'E', -0.9, 5.6, 1.5, 'tree'], ['mulberry', 'E', 7.7, 4.1, 0.55], ['mulberry', 'E', 12.8, 4.1, 0.55]],
  hedges: [['E', 0.3, 5.6, 4, 0.8]],
};

/** The bare side over the car park: the scars of the house that stood against it. */
function scars(g, w, h) {
  ground(g, w, h, '#cda592'); const r = dice(91);
  (g.fillStyle = '#2f2c2b'), g.fillRect(w * 0.47, h * 0.12, w * 0.022, h * 0.5); (g.fillStyle = '#a89f94'), g.beginPath(), g.moveTo(w * 0.42, h * 0.62), g.lineTo(w * 0.42, h * 0.42), g.lineTo(w * 0.6, h * 0.33), g.lineTo(w, h * 0.27), g.lineTo(w, h), g.lineTo(w * 0.42, h), g.fill();
  (g.fillStyle = '#a5735c'), g.fillRect(0, h * 0.45, w * 0.42, h * 0.55), (g.fillStyle = 'rgba(214,196,176,.55)'); for (let y = h * 0.45; y < h; y += 5) g.fillRect(0, y, w * 0.42, 1); for (let k = 0; k < 90; k++) (g.fillStyle = ['#8a5a47', '#b98a72', '#c2a18a'][k % 3]), g.fillRect(w * 0.4 * r(), h * (0.45 + 0.53 * r()), 9, 4);
  (g.fillStyle = '#d6bdb4'), g.fillRect(w * 0.58, h * 0.44, w * 0.34, h * 0.2), (g.fillStyle = '#c3cfd2'), g.fillRect(w * 0.42, h * 0.7, w * 0.55, h * 0.3), (g.fillStyle = '#d9d8d2'), g.fillRect(0, h * 0.86, w * 0.42, h * 0.14), (g.fillStyle = '#b08d5a'), g.fillRect(w * 0.7, h * 0.78, w * 0.26, h * 0.07);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['rgba(120,108,98,.35)', 'rgba(228,220,208,.4)'][k % 2]), g.beginPath(), g.ellipse(w * (0.42 + 0.56 * r()), h * (0.35 + 0.6 * r()), 4 + 14 * r(), 3 + 9 * r(), r(), 0, 7), g.fill(); scrawl(g, w * 0.05, h * 0.9, w * 0.3, h * 0.07, '#4a4a58', 3, 66);
}
const parking = {
  name: 'acharnon-makedonias parking', at: AT, seed: 1482, levels: 5, gf: 4, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xb5a994, slab: [0.22, 0xa9a194], worn: 0.4, flats: { rail: 'bars', iron: 0x45423f, cloth: 0x3d7f62, stripes: false },
  ring: [[27.5, -15.2, 0], [39, -12.5, 0], [36.2, 1.7, 1], [24.3, -0.8, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[0.4, 'blind'], [6, 'flats'], [11.8, 'flats'], [12.16, 'blind']], 3: [[14.75, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, 0xa99d89], ['W', 0, null, -0.8, 4, 0, 0xa89f94]],
  panes: [['S', 1.2, 2.6, 1, 2.6, 0.04, WINDOW, 0, 1, 1], ['S', 4.6, 6.2, 0, 2.7, 0.05, DOOR], ['S', 8, 9.4, 1, 2.6, 0.04, WINDOW, 0, 1, 1]],
  boards: [['W', 0.02, 14.72, 0, 16.4, 0.05, 'scars'], ['W', 9, 12.6, 3.9, 5.1, 0.12, 'parking', 0.05]],
  street: [['clear', 'W', 11.6, 20.8, 2.5, 'tree']],
  pictures: { scars: [300, 334, scars], parking: plate(250, 83, '#d9c9ae', [['PARKING', 0.54, 'plain', 56, '#a3262a']]) },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_20': { 26993: block, 24493: akraion, 23720: ruin, 24487: efka, 1482: parking } };
