// Αχαρνών, the pink house and the timber yard beside it. Mapillary 184062853960736, 662888268145341 and 143266854897522 (April 2022).
// The map has no house where the yard stands: its number 29271 is another building, 24 m behind on the side street. So the yard hangs on a frame
// that carries the front of the pink house on, and 29271 stays as it is.
import { BIG, DOOR, MARKET, ground, plate, says } from './draw.js';

const AT = [-694, -2119];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PINK = 0xb8276b, ORANGE = 0xd9701c, PLANK = 0x453f39; // PINK as in acharnon-filippidou, which has the left end of this house

/** Boards of a wall, each a little different, with gaps between them. */
const planks = (g, x, y, w, h, step, cols, seed, upright) => {
  const r = dice(seed), long = upright ? w : h;
  for (let k = 0; k < long; k += step) {
    (g.fillStyle = cols[Math.floor(r() * cols.length)]), upright ? g.fillRect(x + k, y, step, h) : g.fillRect(x, y + k, w, step);
    (g.fillStyle = 'rgba(15,12,10,.6)'), upright ? g.fillRect(x + k, y, 1.5, h) : g.fillRect(x, y + k, w, 1.5);
  }
};
const GREYS = ['#4b453f', '#3c3732', '#544d46', '#332f2b', '#463f3b'];
/** Graffiti nobody can read. */
const scrawl = (g, x, y, w, h, n, col, thick, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.1)) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let i = 0; i < 4; i++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * r(), y + h * r()); g.stroke(); }
};
/** Fat hollow letters that are none. */
const blocks = (g, x, y, w, h, n, col, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 5), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + (w * k) / n, b = (w / n) * 0.9, at = (u, v) => [a + b * (u + 0.14 * (r() - 0.5)), y + h * (v + 0.1 * (r() - 0.5))], cut = 0.25 + 0.35 * r(), foot = 0.35 + 0.3 * r();
    g.beginPath(), g.moveTo(...at(0.05, 0.05)); for (const [u, v] of [[0.95, 0.05], [0.95, cut], [0.7, cut + 0.1], [0.92, 0.95], [foot + 0.12, 0.95], [foot, cut + 0.25], [foot - 0.1, 0.95], [0.05, 0.95]]) g.lineTo(...at(u, v)); g.closePath(), g.stroke();
  }
};

function left(g, w, h) { // 7.6 m by 3.4
  const m = w / 7.6; planks(g, 0, 0, w, h, 17, GREYS, 5, true);
  (g.fillStyle = '#a19d91'), g.fillRect(0, h * 0.12, m * 0.95, h);
  planks(g, m * 1.2, h * 0.2, m * 1.75, h, 13, ['#4b302b', '#553731', '#432a27'], 7, true), scrawl(g, m * 1.3, h * 0.3, m * 1.55, h * 0.6, 4, '#cfc8bd', 3, 21), scrawl(g, m * 1.4, h * 0.35, m * 1.3, h * 0.5, 3, '#17120f', 3, 31);
  planks(g, m * 3, h * 0.12, m * 1.2, h, 22, ['#6f6654', '#625a4b', '#786e5b'], 9, true), scrawl(g, m * 3.15, h * 0.5, m * 0.9, h * 0.16, 4, '#2b2622', 2, 41);
  planks(g, m * 4.3, h * 0.18, m * 3.2, h, 20, ['#3a2321', '#442a27', '#331f1e'], 11, true), blocks(g, m * 4.45, h * 0.27, m * 2.9, h * 0.28, 5, '#dcdcd4', 51), blocks(g, m * 4.45, h * 0.6, m * 2.7, h * 0.25, 5, '#c9cbc3', 61);
  (g.fillStyle = '#2b2522'), g.fillRect(m * 1.1, h * 0.16, m * 1.95, 7), g.fillRect(m * 4.2, h * 0.14, m * 3.4, 8);
}
function right(g, w, h) { // 6.8 m by 3.4
  const m = w / 6.8; planks(g, 0, 0, w, h, 18, GREYS, 15, true);
  (g.fillStyle = '#b9b392'), g.fillRect(m * 0.5, h * 0.03, m * 2.3, h * 0.17), says(g, 'ΠΡΟΣΚΛΗΤΗΡΙΑ', m * 1.65, h * 0.075, m * 2.1, 'plain', m * 0.22, '#5d6148'), says(g, 'ΣΦΡΑΓΙΔΕΣ', m * 1.65, h * 0.15, m * 2.1, 'plain', m * 0.22, '#5d6148');
  (g.fillStyle = '#8d8a74'), g.fillRect(m * 0.6, h * 0.24, m * 2.1, h * 0.76), (g.fillStyle = 'rgba(40,36,30,.35)'); for (let y = h * 0.24; y < h; y += 8) g.fillRect(m * 0.6, y, m * 2.1, 2);
  (g.fillStyle = '#6fa58f'), g.beginPath(), g.ellipse(m * 1.7, h * 0.56, m * 0.95, h * 0.2, 0, 0, 7), g.fill(), blocks(g, m * 0.75, h * 0.38, m * 1.8, h * 0.36, 3, '#d8d6c4', 71), scrawl(g, m * 0.7, h * 0.26, m * 1.8, h * 0.1, 5, '#7a2f2a', 3, 81);
  (g.fillStyle = '#c9651f'), g.fillRect(m * 3.1, 0, m * 3.55, h), (g.fillStyle = '#d8cfb8'), g.fillRect(m * 3.5, h * 0.05, m * 2.6, h * 0.14), scrawl(g, m * 3.7, h * 0.09, m * 2.2, h * 0.06, 9, '#6d5a4a', 2, 91);
  (g.fillStyle = '#33283a'), g.fillRect(m * 3.2, h * 0.23, m * 3, h * 0.77), (g.fillStyle = 'rgba(0,0,0,.3)'); for (let y = h * 0.23; y < h; y += 8) g.fillRect(m * 3.2, y, m * 3, 2);
  scrawl(g, m * 3.3, h * 0.3, m * 2.8, h * 0.62, 5, '#8a70b4', 5, 101), scrawl(g, m * 3.3, h * 0.3, m * 2.8, h * 0.5, 4, '#b0962f', 3, 111);
  for (const [x, y, c] of [[4.3, 0.4, '#d5c98f'], [5, 0.42, '#cfcabb'], [4.4, 0.55, '#d8bd2c']]) (g.fillStyle = c), g.fillRect(m * x, h * y, m * 0.42, h * 0.12);
}
/** The painted cloth: red and blue waves, the pale field with the words in the middle left. The second line is a man's name, so only strokes stand there. */
function banner(g, w, h) {
  const wave = (y, t, c) => { (g.fillStyle = c), g.beginPath(), g.moveTo(0, y); for (let x = 0; x <= w; x += 10) g.lineTo(x, y + Math.sin(x / 62) * h * 0.07); for (let x = w; x >= 0; x -= 10) g.lineTo(x, y + t + Math.sin(x / 62) * h * 0.07); g.fill(); };
  ground(g, w, h, '#263a58'), wave(h * 0.2, h * 0.27, '#6d2e2c'), wave(h * 0.7, h * 0.28, '#682c2d');
  (g.fillStyle = '#85838b'), g.fillRect(w * 0.16, h * 0.2, w * 0.5, h * 0.76), says(g, 'ΞΥΛΕΜΠΟΡΙΚΟΝ', w * 0.41, h * 0.4, w * 0.44, 'plain', h * 0.3, '#83302f');
  (g.strokeStyle = '#2f4d86'), (g.lineWidth = 4); const r = dice(23); for (let k = 0; k < 17; k++) { const x = w * (0.175 + 0.0275 * k); g.beginPath(), g.moveTo(x, h * 0.88), g.lineTo(x + 12 * r(), h * 0.63), g.moveTo(x + 2, h * (0.63 + 0.25 * r())), g.lineTo(x + 13, h * (0.63 + 0.25 * r())), g.stroke(); }
  (g.fillStyle = '#3f7f6c'), g.beginPath(), g.moveTo(w * 0.08, h * 0.1), g.lineTo(w * 0.2, 0), g.lineTo(w * 0.22, h * 0.16), g.fill(), (g.fillStyle = 'rgba(30,25,25,.22)'); for (let k = 0; k < 70; k++) g.fillRect(w * r(), h * r(), 4 + 22 * r(), 2 + 5 * r());
}
function tarp(g, w, h) { ground(g, w, h, '#1f3a30'); const r = dice(29); for (let k = 0; k < 16; k++) { (g.fillStyle = k % 2 ? 'rgba(80,130,108,.35)' : 'rgba(10,22,18,.4)'), g.beginPath(), g.moveTo(w * r(), 0), g.lineTo(w * r(), h), g.lineTo(w * r(), h * r()), g.fill(); } }
function top(g, w, h) { // short boards nailed over one another, with holes
  planks(g, 0, 0, w, h, 11, GREYS, 3, false); const r = dice(37);
  for (let k = 0; k < 60; k++) (g.fillStyle = [...GREYS, '#6a6259', '#1d1a18'][Math.floor(r() * 7)]), g.fillRect(w * r(), 11 * Math.floor((h / 11) * r()) + 1, 20 + 70 * r(), 9);
}

const goods = (g, x, y, w, h, cols, size, seed) => { const r = dice(seed); for (let b = y; b < y + h - size * 0.5; b += size) for (let a = x; a < x + w - size * 0.5; a += size) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(a + 1, b + 1, size - 2, size - 2); };
function shop(g, w, h) { // window of the grocer
  ground(g, w, h, '#1c1e1d'), (g.fillStyle = '#9ba09c'), g.fillRect(0, 0, w, 9), (g.fillStyle = '#2f9a78'), g.fillRect(4, h * 0.1, w * 0.2, h * 0.86), goods(g, 9, h * 0.35, w * 0.16, h * 0.5, ['#d8d3bd', '#b04a3a', '#2f9a78'], 13, 7);
  for (let k = 0; k < 4; k++) goods(g, w * 0.24, h * (0.16 + 0.15 * k), w * 0.5, h * 0.12, ['#a5402f', '#c9b04a', '#dcd6c4', '#4c7a4a', '#7a4a2c', '#32383a'], 12, 11 + k), (g.fillStyle = '#6b6d68'), g.fillRect(w * 0.23, h * (0.29 + 0.15 * k), w * 0.52, 3);
  (g.fillStyle = '#a98259'), g.fillRect(w * 0.3, h * 0.76, w * 0.42, h * 0.24), (g.fillStyle = '#0f1010'), g.fillRect(w * 0.77, h * 0.08, w * 0.23, h * 0.92);
}
const offers = (g, w, h) => { ground(g, w, h, '#86b32c'), goods(g, 8, 8, w - 16, h - 14, ['#d8cf52', '#e3e0bb', '#b9c93e', '#c98a3a', '#7fa83a', '#dcd98a'], 17, 13); };
const strip = (g, w, h) => { ground(g, w, h, '#4fae8f'), (g.fillStyle = '#b3352c'), g.fillRect(3, h * 0.2, 16, h * 0.6); for (let k = 0; k < 5; k++) (g.fillStyle = '#e4dccb'), g.beginPath(), g.ellipse(w * (0.17 + 0.18 * k), h * 0.5, 11, h * 0.28, 0, 0, 7), g.fill(); scrawl(g, w * 0.2, h * 0.3, w * 0.7, h * 0.35, 12, '#1f5a49', 2, 17); };
const louvres = (g, w, h) => { ground(g, w, h, '#c4c0b5'); for (const x of [0.05, 0.53]) for (const y of [0.05, 0.52]) { (g.fillStyle = '#a29e93'), g.fillRect(w * x, h * y, w * 0.42, h * 0.42), (g.fillStyle = '#d3cfc4'); for (let k = 0; k < 9; k++) g.fillRect(w * x, h * (y + 0.046 * k), w * 0.42, h * 0.022); } (g.fillStyle = '#6d685f'), g.fillRect(w * 0.49, 0, 3, h); };
const cooler = (g, w, h) => { ground(g, w, h, '#d6d5cd'), (g.fillStyle = '#23272a'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#7c8182'), (g.lineWidth = 1.5); for (const a of [0.12, 0.22, 0.32]) g.beginPath(), g.arc(w * 0.4, h * 0.5, h * a, 0, 7), g.stroke(); };
function fruit(g, w, h) {
  ground(g, w, h, '#2a2724'); const rows = [['#c94a2c', '#d8a72e', '#7a8f3a'], ['#d97a22', '#de8a2a', '#c9661c'], ['#d6be2e', '#8fae4a', '#b23a2c']];
  rows.forEach((c, k) => { for (let i = 0; i < 4; i++) goods(g, w * (0.03 + 0.24 * i), h * (0.06 + 0.32 * k), w * 0.22, h * 0.17, c, 8, 3 + i + 5 * k), (g.fillStyle = ['#8d6b45', '#3b3f3d', '#c2b22e'][k]), g.fillRect(w * (0.03 + 0.24 * i), h * (0.23 + 0.32 * k), w * 0.22, h * 0.07); });
  (g.fillStyle = '#dcdcd6'); for (const x of [0, 0.49, 0.985]) g.fillRect(w * x, 0, 5, h); for (const y of [0.31, 0.63, 0.96]) g.fillRect(0, h * y, w, 5);
}

const pink = {
  name: 'acharnon-h6 pink', at: AT, seed: 29274, levels: 2, gf: 4.1, fh: 3.3, back: 0, first: 9, paint: PINK, slab: [0.2, 0xa8537c], worn: 0.2,
  ring: [[-1.6, 11.7, 2], [-1.5, 5.6, 2], [11.85, 5.6, 1], [11.8, 11.9, 0]],
  frames: { R: { wall: 1 }, N: { wall: 2 }, Y: { wall: 2, from: [6.3, 0], to: [20.7, 0] } },
  storeys: { 0: [[6.1, 'blind']], 1: [[13.35, 'blind']], 2: [[6.3, 'blind']] },
  plain: [['N', 0, 2, -0.8, 4.1, 0, 0x8d8577], ['N', 2, null, -0.8, 4.1, 0, ORANGE], ['R', 0, null, -0.8, 4.1, 0, PINK]],
  panes: [['N', 1.1, 1.95, 0, 2.6, 0.05, DOOR], ['N', 0.05, 1.05, 0.95, 2.6, 0.05, BIG, MARKET]],
  boxes: [
    ['N', -0.6, 6.2, 4.02, 4.2, 0, 1.15, 0xb5aca0], ['N', -0.6, 6.2, 4.2, 4.78, 1.03, 1.15, PINK], ['N', 6.08, 6.2, 4.2, 4.78, 0, 1.03, PINK], ['N', -0.6, -0.48, 4.2, 4.78, 0, 1.03, PINK],
    ['N', -0.6, 5.4, 6.98, 7.18, 0, 0.85, 0xb9a9a4], ['N', -0.02, 6.3, 7.4, 7.6, -12, 0.2, 0xa8537c],
    ['N', 1.95, 2.2, -0.8, 4, 0, 0.14, ORANGE], ['N', 5.35, 6.2, -0.8, 4, 0, 0.14, ORANGE],
    ...[[-0.45, 0.25], [2, 2.75], [5.1, 5.8]].map(([a, z]) => ['N', a, z, 6.05, 6.55, 0.03, 0.42, 0xd2d1c9]),
    ['Y', 0, 14.4, -0.8, 3.45, -10, 0, PLANK], ['Y', 0, 7.6, 3.45, 5.85, -10, -0.12, PLANK], ['Y', 7.6, 14.4, 3.45, 5.35, -10, -0.12, PLANK],
    ...[[0.2, 2.6, 0.16], [2.9, 4.1, 0.3], [4.3, 7, 0.1]].map(([a, z, up]) => ['Y', a, z, 5.85, 5.85 + up, -0.3, -0.14, PLANK]), ...[[7.8, 9.4, 0.25], [9.9, 12.2, 0.12], [12.9, 13.9, 0.2]].map(([a, z, up]) => ['Y', a, z, 5.35, 5.35 + up, -0.3, -0.14, PLANK]),
    ['Y', 0.9, 14.4, 3.4, 3.52, 0, 0.75, 0x54443a],
    ['Y', 0, 1.7, 0.25, 1.65, 0.25, 0.75, 0x2f2b28], ['Y', 1.85, 3.3, 0, 0.3, 0.3, 0.95, 0x3a5a3c], ['Y', 1.9, 2.5, 0.3, 0.45, 0.35, 0.9, 0xa9bd7c], ['Y', 2.6, 3.2, 0.3, 0.44, 0.35, 0.9, 0xb9c98c], ['Y', -0.75, -0.1, 0, 1.6, 0.25, 0.7, 0xa3262a],
  ],
  rails: [['N', -0.55, 6.15, 4.78, 0.3, 1.1, 'bars', 0x9a8f92]],
  cloths: [['N', -0.6, 2, 4, 1.9, 1.35, 0xa98a66]],
  boards: [
    ['N', 0.1, 1.15, 4.25, 6.4, 0.05, 'acharnon-h6 louvres'], ['N', 3.5, 4.55, 4.25, 6.4, 0.05, 'acharnon-h6 louvres'], ...[[-0.45, 0.25], [2, 2.75], [5.1, 5.8]].map(([a, z]) => ['N', a, z, 6.05, 6.55, 0.44, 'acharnon-h6 cooler']),
    ['N', 0.9, 1.95, 2.75, 3.6, 0.06, 'acharnon-h6 store'], ['N', 2.2, 5.35, 2.95, 4, 0.08, 'acharnon-h6 offers', 0.25], ['N', 2.1, 5.4, 2.6, 2.95, 0.2, 'acharnon-h6 strip', 0.2], ['N', 2.2, 5.35, 0, 2.6, 0.06, 'acharnon-h6 shop', 0.4],
    ['Y', 0, 7.6, 0, 3.4, 0.04, 'acharnon-h6 left'], ['Y', 7.6, 14.4, 0, 3.4, 0.04, 'acharnon-h6 right'], ['Y', 0, 7.6, 3.52, 5.85, -0.08, 'acharnon-h6 top'], ['Y', 7.6, 14.4, 3.52, 5.35, -0.08, 'acharnon-h6 top'],
    ['Y', 1.6, 11.6, 3.6, 5.1, 0.6, 'acharnon-h6 banner', 0, 0.45], ['Y', 11.2, 14.35, 3.55, 5.25, 0.68, 'acharnon-h6 tarp', 0, 0.5], ['Y', 0, 1.7, 0.25, 1.65, 0.77, 'acharnon-h6 fruit'],
  ],
  pictures: {
    'acharnon-h6 left': [700, 313, left], 'acharnon-h6 right': [640, 320, right], 'acharnon-h6 banner': [700, 105, banner], 'acharnon-h6 tarp': [160, 86, tarp], 'acharnon-h6 top': [500, 150, top],
    'acharnon-h6 shop': [315, 260, shop], 'acharnon-h6 offers': [315, 105, offers], 'acharnon-h6 strip': [330, 36, strip], 'acharnon-h6 louvres': [90, 184, louvres], 'acharnon-h6 cooler': [70, 50, cooler], 'acharnon-h6 fruit': [187, 154, fruit],
    // the start of the word is behind the awning in both photographs
    'acharnon-h6 store': plate(110, 90, '#a79f92', [['…ΩΛΕΙΟ', 0.4, 'plain', 26, '#8c3038']]),
  },
  glows: [['N', 3.8, 1.2, 3, 2.4, 1.8, 1.2]],
  street: [['clear', 'N', 7.8, 6.7, 1.5, 'tree'], ['mulberry', 'N', 5.6, 2, 0.9], ['mulberry', 'N', 17.3, 2, 0.9], ['bush', 'N', -0.3, 1.9, 0.8]],
};

export const PORTRAITS = { '15_18': { 29274: pink } };
