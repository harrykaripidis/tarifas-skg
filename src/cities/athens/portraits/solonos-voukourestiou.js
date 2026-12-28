// Σόλωνος with Βουκουρεστίου. Measured on Mapillary 2033894226781583, 128542383100299, 747146873111240, 397057151979901, 660625558360094, 1042868786308345, 1459747114481370, 387826856525616, 384156830236043, 686528695900289 and 701885004485230 (April 2022).
// The cameras stand some 3 m off on the map: shops are placed by their order and their share of the front, from the real corner on, not by the metres of the straightened photos.
// Two of the houses hang over their ground floor. The map draws the upper storeys, so the shops stand on frames of their own further in.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [304, -343];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const scribble = (g, x, y, w, h, col, seed, wide = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };

function curtain(g, x, y, w, h) {
  shade(g, x, y, w, h, '#7e1022', '#48070f'); (g.fillStyle = 'rgba(40,0,8,.35)'); for (let k = 0; k < w; k += 11) g.fillRect(x + k, y, 4, h);
}
const bust = (g, x, y, s) => { (g.fillStyle = '#d9b79c'), g.beginPath(), g.ellipse(x, y, s * 0.3, s * 0.55, 0, 0, 7), g.fill(), (g.fillStyle = '#efe6dc'), g.fillRect(x - s * 0.3, y - s * 0.25, s * 0.6, s * 0.2), g.fillRect(x - s * 0.24, y + s * 0.25, s * 0.48, s * 0.2), (g.fillStyle = '#3a2b22'), g.fillRect(x - 1.5, y + s * 0.5, 3, s * 0.6); };
/** The lingerie shop: black frame edged with gold, two windows high, red curtains, a round gold sign. bays: [from, to] as shares of the width; seal: where the sign hangs */
const lingerie = (bays, seal) => (g, w, h) => {
  ground(g, w, h, '#1b1a1c'); const gold = '#a67a2c';
  for (const [a, z] of bays) for (const [t, b] of [[0.04, 0.38], [0.48, 0.96]]) curtain(g, w * a, h * t, w * (z - a), h * (b - t)), bust(g, w * (a + (z - a) * 0.55), h * (t + (b - t) * 0.5), h * 0.14), (g.strokeStyle = '#0d0d0e'), (g.lineWidth = 4), g.strokeRect(w * a, h * t, w * (z - a), h * (b - t));
  (g.fillStyle = gold), g.fillRect(0, h * 0.415, w, 6), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h);
  const r = h * 0.085, x = w * seal, y = h * 0.43; (g.fillStyle = '#c39a43'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), says(g, 'A FIL', x, y - r * 0.12, r * 1.7, 'brush', r * 0.8, '#1b1a1c'), says(g, 'Lingerie', x, y + r * 0.5, r * 1.1, 'plain', r * 0.28, '#1b1a1c');
};
function nomadic(g, w, h) {
  ground(g, w, h, '#17141a'), shade(g, w * 0.28, h * 0.1, w * 0.7, h * 0.27, '#34383c', '#15171a'), shade(g, w * 0.04, h * 0.47, w * 0.92, h * 0.5, '#2f3336', '#121315');
  (g.fillStyle = '#e8e6dc'); for (const [x, y] of [[0.4, 0.15], [0.7, 0.17], [0.3, 0.52], [0.55, 0.51], [0.8, 0.53], [0.45, 0.24]]) g.fillRect(w * x, h * y, 12, 3);
  (g.fillStyle = '#4b4e50'), g.fillRect(w * 0.33, h * 0.47, 4, h * 0.5), g.fillRect(w * 0.66, h * 0.47, 4, h * 0.5), g.fillRect(w * 0.1, h * 0.78, w * 0.2, h * 0.12);
  says(g, 'NOMADIC', w * 0.35, h * 0.425, w * 0.62, 'plain', h * 0.062, '#e9e9ea'), says(g, 'SALON', w * 0.83, h * 0.431, w * 0.28, 'plain', h * 0.04, '#e9e9ea');
}
function bazaar(g, w, h) {
  ground(g, w, h, '#8d8c88'), shade(g, w * 0.05, h * 0.05, w * 0.9, h * 0.92, '#5a4c3d', '#1f1b18'); const r = dice(9); (g.fillStyle = '#fff3d6'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.35 + 0.06 * k), h * (0.08 + 0.035 * k), 10, 3);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#c7a26c', '#7a5a45', '#d8cdb8', '#454c55'][k % 4]), g.fillRect(w * (0.55 + 0.35 * r()), h * (0.6 + 0.25 * r()), 8, 22);
  (g.fillStyle = '#80756a'), g.fillRect(w * 0.05, h * 0.42, w * 0.9, h * 0.08), (g.fillStyle = '#c2152c'), g.fillRect(w * 0.2, h * 0.55, w * 0.32, h * 0.075), says(g, 'BAZAAR', w * 0.36, h * 0.568, w * 0.28, 'plain', h * 0.022, '#fff'), says(g, '40%-60%', w * 0.36, h * 0.6, w * 0.3, 'plain', h * 0.036, '#fff');
}
function kiosk(g, w, h) {
  ground(g, w, h, '#8c4e1d'), shade(g, w * 0.06, h * 0.05, w * 0.88, h * 0.24, '#3a2415', '#1b110b'); const r = dice(31);
  (g.fillStyle = '#e0a020'), g.fillRect(w * 0.06, h * 0.33, w * 0.5, h * 0.3), scribble(g, w * 0.1, h * 0.38, w * 0.4, h * 0.14, '#b0231d', 5, 5);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 7; x++) (g.fillStyle = ['#d94a34', '#efe5cf', '#3f7fae', '#e9c33c', '#c65a8e', '#4a8f5a'][Math.floor(r() * 6)]), g.fillRect(w * (0.07 + 0.125 * x), h * (0.62 + 0.07 * y), w * 0.11, h * 0.06);
}
function terrace(g, w, h) {
  ground(g, w, h, '#3b3b3a'); for (let k = 0; k < 4; k++) shade(g, w * (0.02 + 0.245 * k), h * 0.08, w * 0.225, h * 0.86, '#59605f', '#20201f'); (g.fillStyle = '#a07c50'), g.fillRect(0, h * 0.62, w, 4);
}

const LEDGE = 0x9da3a4, BLUE = 0x6a7480, floors4 = [0, 1, 2, 3].map((k) => 5.3 + 3.1 * k);
/** White frames, and behind them now sky in the glass, now curtains, now a blind half down. */
const windows = (n, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, '#d5d7d5');
  for (let k = 0; k < n; k++) { shade(g, k * b + 3, 4, b - 6, h - 8, ['#8b9bab', '#66727f', '#aab2b6'][Math.floor(r() * 3)], '#39424d'); const c = r(); if (c < 0.35) (g.fillStyle = 'rgba(226,226,218,.6)'), g.fillRect(k * b + 3, 4, b - 6, h - 8); else if (c < 0.6) (g.fillStyle = '#b9b7ae'), g.fillRect(k * b + 3, 4, b - 6, h * 0.4); }
};
/** One wall of ribbon windows: a sill of blue panels, a row of windows, a ledge that stands out under each storey. */
const ribbon = (f, len, n, out) => ({
  boards: floors4.map((y, k) => [f, 0.1, len - 0.1, y + 0.95, y + 2.8, 0.04, n > 2 ? `ribbon ${k % 2}` : 'ribbon short', 0.06]),
  boxes: [...floors4, 17.7].map((y) => [f, 0, len, y - 0.25, y + 0.12, 0, out, LEDGE]),
});
const [rs, rn, rm, rv] = [ribbon('S', 16.25, 11, 0.7), ribbon('N', 3.6, 2, 0.45), ribbon('M', 2.78, 2, 0.47), ribbon('V', 18.6, 12, 0.72)];
const cooler = (f, u, y, o = 0.1) => [f, u, u + 0.85, y, y + 0.6, o, o + 0.38, 0xd9d8d2];
const blue = {
  name: 'solonos-voukourestiou blue', at: AT, seed: 17268, levels: 6, gf: 5.3, fh: 3.1, back: 1, first: 9, paint: BLUE, slab: [0.25, LEDGE],
  ring: [[14.6, 15.6, 1], [5.9, 1.9, 1], [8.9, -0.1, 1], [7.4, -2.4, 1], [23.2, -12.4, 0], [31.5, 0.7, 2], [24.9, 4.9, 2], [26.8, 7.9, 0]],
  frames: { S: { wall: 0 }, N: { wall: 1 }, M: { wall: 2 }, V: { wall: 3 }, A: { wall: 0, from: [0, -2], to: [16.25, -2] }, B: { wall: 3, from: [0, -2.8], to: [20.17, -2.8] }, endS: { wall: 0, from: [16.25, -2], to: [16.25, 0] }, endV: { wall: 3, from: [0, 0], to: [0, -2.8] }, X: { wall: 0, from: [14.6, 1.1], to: [14.6, 0.1] }, Y: { wall: 0, from: [14.45, 0.1], to: [14.45, 1.1] } },
  storeys: { 0: [[16.23, 'blind']], 1: [[3.61, 'blind']], 2: [[2.75, 'blind']], 3: [[18.7, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.3, 0, 0x2a2a2c], ['B', 0, null, -0.8, 5.3, 0, 0x3a3937], ['endS', 0, null, -0.8, 5.3, 0, 0xa8622f], ['endV', 0, null, -0.8, 5.3, 0, 0xb3aa9a]],
  panes: [['B', 7.8, 10.5, 0.1, 3, 0.05, BIG, CAFE, 2]],
  boxes: [...rs.boxes, ...rn.boxes, ...rm.boxes, ...rv.boxes,
    cooler('S', 2.5, 5.45), cooler('S', 4.3, 5.45), cooler('S', 6.9, 5.45), cooler('S', 11.2, 8.55), cooler('S', 8.6, 8.55), cooler('S', 3, 11.65), cooler('S', 0.9, 14.75), cooler('A', 6.5, 4.45, 0.12), cooler('A', 7.7, 4.45, 0.12),
    cooler('V', 1, 5.45), cooler('V', 4.4, 5.45), cooler('V', 6.6, 5.45), cooler('V', 13.4, 5.45), cooler('V', 14.5, 5.45), cooler('V', 5.2, 8.55), cooler('V', 12.2, 11.65),
    ...[0.2, 4.2, 8.2, 12.2, 15.9].map((u) => ['S', u, u + 0.25, 4.75, 5.05, -2, 0.1, 0x6d7275]), ...[0.2, 4.8, 9.4, 14, 18.2].map((u) => ['V', u, u + 0.25, 4.75, 5.05, -2.8, 0.1, 0x6d7275]),
    ['A', 12.75, 13.2, -0.8, 5.2, 0, 0.12, 0x6e6d6b], ['B', 11, 13.6, 3.3, 4.2, 0, 0.35, 0x8e1c26],
    ['S', 14.45, 14.6, 3.7, 4.7, 0.45, 0.75, 0x2c4a38], ['S', 14.46, 14.59, 4.05, 4.35, 0.1, 1.1, 0x2c4a38], ['S', 14.5, 14.55, 4.7, 5.06, 0.58, 0.62, 0x4a4f50], ['V', 1.9, 5.1, 2.3, 2.65, -2.2, 0.4, 0x4a4a4b]],
  rounds: [['V', 3.5, -0.9, 0.05, -0.8, 2.3, 0x8d8d8c]],
  floors: [['S', [[0, 0], [16.25, 0], [16.25, -2.05], [0, -2.05]], 5.05, false, 0x6f7678], ['V', [[0, 0], [18.6, 0], [18.6, -2.85], [0, -2.85]], 5.05, false, 0x7f8687]],
  boards: [...rs.boards, ...rn.boards, ...rm.boards, ...rv.boards, ['V', 1.9, 5.1, 2.32, 2.62, 0.43, 'monkey'], ...['X', 'Y'].flatMap((f) => [[f, 0.35, 0.65, 3.7, 4.7, 0.03, 'green', 1], [f, 0, 1, 4.05, 4.35, 0.05, 'green', 1]]),
    ['A', 0.04, 6.2, 0, 4.95, 0.06, 'afil', 0.25], ['B', 17.3, 20.12, 0, 4.95, 0.06, 'afil side', 0.25], ['A', 6.35, 9.55, 0, 4.4, 0.06, 'nomadic', 0.25], ['A', 9.75, 12.65, 0, 4.7, 0.06, 'bazaar', 0.3], ['A', 13.3, 16.1, 0, 4.9, 0.06, 'grey'],
    ['B', 14.5, 17.1, 0, 3.8, 0.06, 'kiosk', 0.2], ['B', 11.1, 13.5, 0, 3.3, 0.06, 'dark'], ['B', 4.1, 7.5, 0, 3.6, 0.06, 'dark'], ['B', 0.2, 3.9, 0, 3.2, 0.06, 'terrace', 0.12]],
  pictures: { 'ribbon 0': [560, 64, windows(12, 5)], 'ribbon 1': [560, 64, windows(12, 41)], 'ribbon short': [110, 64, windows(2, 7)], green: [16, 16, (g, w, h) => ground(g, w, h, '#25d877')], monkey: [300, 28, (g, w, h) => (ground(g, w, h, '#4a4a4b'), says(g, 'Blue Monkey', w * 0.2, h * 0.52, w * 0.34, 'plain', h * 0.72, '#e4e4e2'), says(g, 'Blue Monkey', w * 0.76, h * 0.52, w * 0.34, 'plain', h * 0.72, '#e4e4e2'))],
    afil: [460, 370, lingerie([[0.06, 0.46], [0.54, 0.95]], 0.5)], 'afil side': [210, 370, lingerie([[0.12, 0.9]], 0.5)], nomadic: [260, 357, nomadic], bazaar: [200, 324, bazaar], grey: [110, 190, roller('#77777a', '#5b5b5e')], dark: [120, 130, roller('#35353a', '#212125')], kiosk: [180, 263, kiosk], terrace: [180, 156, terrace] },
  glows: [['A', 3.1, 1.2, 3, 2.8, 1.7, 1], ['A', 11.2, 1.2, 2.4, 2.8, 2, 1.4]],
  street: [['mulberry', 'V', 3, 1.1, 0.8], ['mulberry', 'V', 9.3, 1.1, 1.1], ['mulberry', 'V', 13.2, 1.1, 1.2], ['orange', 'V', 17.2, 1.1, 1], ...[1.5, 4, 6.5, 9, 11.5, 14].map((u) => ['bollard', 'S', u, 0.9])],
};

const BROWN = 0x85776a, WINE = 0x7a333d, RED = 0xb01c33, up3 = [0, 1, 2].map((k) => 4.2 + 3.1 * k);
function vents(g, w, h) { ground(g, w, h, '#a02748'); (g.fillStyle = 'rgba(50,5,20,.4)'); for (let y = 3; y < h; y += 6) for (let x = 3; x < w; x += 6) g.fillRect(x, y, 2, 2); for (const x of [0.14, 0.49, 0.84]) (g.fillStyle = '#1a1719'), g.beginPath(), g.arc(w * x, h / 2, h * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#4a4346'), (g.lineWidth = 2), g.beginPath(), g.arc(w * x, h / 2, h * 0.22, 0, 7), g.stroke(); }
function entry(g, w, h) {
  ground(g, w, h, '#4d443c'), (g.fillStyle = '#a8987f'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#7b2a2c'), g.fillRect(0, h * 0.93, w, h * 0.07);
  shade(g, w * 0.05, h * 0.24, w * 0.44, h * 0.68, '#3c3a37', '#171614'), (g.fillStyle = '#b8a67f'); for (const x of [0.05, 0.25, 0.32, 0.48]) g.fillRect(w * x, h * 0.24, 4, h * 0.68);
  (g.fillStyle = '#93836d'), g.fillRect(w * 0.53, h * 0.24, w * 0.15, h * 0.68), (g.fillStyle = '#2a2420'); for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) g.fillRect(w * (0.55 + 0.042 * x), h * (0.29 + 0.075 * y), 5, 6); shade(g, w * 0.72, h * 0.2, w * 0.24, h * 0.72, '#4b4f4d', '#1f2020');
}
function rent(g, w, h) { ground(g, w, h, '#a39a8b'), shade(g, 5, h * 0.05, w - 10, h * 0.18, '#59605e', '#33383a'), shade(g, 5, h * 0.27, w - 10, h * 0.7, '#3f4a47', '#191d1e'), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.17, h * 0.29, w * 0.72, h * 0.15), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.53, h * 0.37, w * 0.66, 'slab', h * 0.1, '#a3202b'); }
function times(g, w, h) {
  ground(g, w, h, '#24191b'), shade(g, 5, 5, w - 10, h - 10, '#33272a', '#3f0d14'); const r = dice(12); for (let k = 0; k < 26; k++) (g.fillStyle = ['#571620', '#3a3335', '#5d4b44', '#3c1016'][k % 4]), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.5 + 0.35 * r()), 18, 14);
  says(g, 'ΤΙΜΕΣ', w * 0.27, h * 0.12, w * 0.3, 'plain', h * 0.12, '#dcdcd8'), says(g, 'ΕΥΚΑΙΡΕΙΑΣ', w * 0.27, h * 0.235, w * 0.3, 'plain', h * 0.1, '#dcdcd8'), says(g, 'ΤΙΜΕΣ ΕΚΠΛΗΞΗ!', w * 0.72, h * 0.14, w * 0.4, 'plain', h * 0.075, '#dcdcd8');
  g.save(), g.translate(w * 0.13, h * 0.6), g.rotate(-1), says(g, 'ΠΡΟΣΦΟΡΕΣ', 0, 0, h * 0.6, 'plain', h * 0.09, '#c21d2c'), g.restore(), says(g, '50%', w * 0.62, h * 0.42, w * 0.2, 'plain', h * 0.1, '#c21d2c'), says(g, '70%', w * 0.75, h * 0.6, w * 0.2, 'plain', h * 0.1, '#c21d2c');
}
function wayIn(g, w, h) { ground(g, w, h, '#1f1b1b'), shade(g, 5, 5, w - 10, h - 10, '#433838', '#191516'), (g.fillStyle = '#74202a'), g.fillRect(w * 0.35, h * 0.12, w * 0.35, h * 0.2), says(g, 'ΕΙΣΟΔΟΣ ΑΠΟ ΒΟΥΚΟΥΡΕΣΤΙΟΥ 27 ››', w / 2, h * 0.9, w * 0.94, 'plain', h * 0.085, '#e4e2dc'); }
function lowWall(g, w, h) { ground(g, w, h, '#83776b'), (g.fillStyle = '#94806a'), g.fillRect(w * 0.45, 0, w * 0.5, h * 0.5), scribble(g, w * 0.48, h * 0.05, w * 0.42, h * 0.38, '#b4482c', 3), scribble(g, w * 0.1, h * 0.08, w * 0.17, h * 0.35, '#1d1c1e', 8), scribble(g, w * 0.32, h * 0.05, w * 0.1, h * 0.4, '#26242a', 21), (g.fillStyle = '#2b2726'), g.fillRect(w * 0.46, h * 0.62, w * 0.17, h * 0.38), g.fillRect(w * 0.7, h * 0.65, w * 0.16, h * 0.35); }
const brown = {
  name: 'solonos-voukourestiou brown', at: AT, seed: 2424, levels: 5, gf: 4.2, fh: 3.1, back: 1, first: 1, paint: BROWN, slab: [0.24, 0x8b8379], worn: 0.35,
  flats: { rail: 'bars', iron: 0xb9b5ac, cloth: false },
  ring: [[7, -29.4, 0], [14.5, -17.7, 1], [-0.4, -8.2, 1], [-7.9, -19.8, 0]],
  frames: { V: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[4.1, 'flats', { tint: WINE }], [13.1, 'blind'], [17.67, 'flats', { tint: WINE }]], 2: [[2.5, 'flats', { tint: WINE }], [13.8, 'flats']] },
  plain: [['V', 0, 4.1, -0.8, 4.2, 0, 0x37363a], ['V', 4.1, null, -0.8, 4.2, 0, 0x9b8c78], ['S', 0, 10.8, -0.8, 4.2, 0, 0x8d8072, 0.6], ['S', 10.8, null, -0.8, 4.2, 0, 0x37363a]],
  panes: [['V', 0.4, 3.8, 0.7, 3, 0.05, BIG, CLOTHES, 2], ['S', 11.1, 13.5, 0.7, 3, 0.05, BIG, CLOTHES], ['V', 4.4, 7, 0.5, 2.95, 0.05, BIG, CLOTHES], ['V', 7.1, 8.5, 0, 2.95, 0.05, SHOP, CLOTHES],
    ...up3.flatMap((y, k) => [[5.3, 7.3], [9.6, 11.6]].map(([a, z]) => ['V', a, z, y + 0.7, y + 2.4, 0.74, WINDOW, 0, 1, k + 1]))],
  boxes: [['V', 4.1, 13.1, 4.15, 13.3, 0, 0.7, BROWN], ['V', 4.1, 13.1, 10.2, 10.35, 0.7, 0.85, 0x5f564e], ['V', 0, 4.1, 3.1, 3.95, 0, 0.3, RED], ['S', 10.8, 13.83, 3.1, 3.95, 0, 0.31, RED],
    ['V', 8.7, 9, -0.8, 4.15, 0, 0.4, 0xa8987f], ['V', 13.35, 13.65, -0.8, 4.15, 0, 0.4, 0xa8987f],
    ['V', 0, 17.7, 13.3, 13.6, 0, 1.4, 0xa39a8c], ['S', 0, 13.8, 13.31, 13.59, 0, 1.38, 0xa39a8c],
    ['S', 9.65, 10.75, 2.6, 3.7, 0.05, 0.65, 0xc9c5ba], ['S', 0.1, 0.25, -0.6, 4.1, 0, 0.14, 0x6d655c], ['S', 2.2, 2.7, 3.5, 3.8, 0.05, 0.5, 0x3a3836], ['S', 7.1, 7.6, 3.5, 3.8, 0.05, 0.5, 0x3a3836], cooler('V', 16.2, 3.3)],
  rails: [['V', 0, 17.7, 13.6, 0.95, 1.3, 'bars', 0xd2cfc6], ['S', 0, 13.8, 13.6, 0.95, 1.28, 'bars', 0xd2cfc6]],
  boards: [['V', 0.3, 3.8, 3.12, 3.93, 0.33, 'paradis', 0.35], ['S', 10.95, 13.7, 3.12, 3.93, 0.34, 'paradis', 0.35], ['V', 4.2, 8.6, 3.05, 4.1, 0.2, 'vents'], ['V', 9.02, 13.33, 0, 4.1, 0.05, 'entry'], ['V', 13.9, 17.3, 0.2, 3.2, 0.06, 'rent'],
    ['S', 5.2, 9.4, 0.95, 3.4, 0.06, 'times', 0.12], ['S', 1.2, 3.9, 0.95, 3.2, 0.06, 'way in', 0.1], ['S', 4.1, 5, 1.5, 2.75, 0.07, 'plaque'], ['S', 0.4, 10.6, -0.7, 0.9, 0.04, 'low wall']],
  pictures: { paradis: [320, 90, (g, w, h) => (ground(g, w, h, '#b01c33'), says(g, 'Paradis', w * 0.5, h * 0.5, w * 0.7, 'brush', h * 0.72, '#f4ece8'))], vents: [300, 72, vents], entry: [230, 219, entry], rent: [220, 194, rent], times: [380, 222, times], 'way in': [270, 225, wayIn], plaque: [80, 110, (g, w, h) => (ground(g, w, h, '#8c6440'), (g.strokeStyle = '#3b4a78'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.5, w * 0.24, Math.PI, 0), g.stroke(), scribble(g, w * 0.15, h * 0.68, w * 0.7, h * 0.14, '#4c3322', 4, 1.5))], 'low wall': [560, 88, lowWall] },
  glows: [['V', 2.2, 1.2, 3, 2.6, 1.8, 1.2]],
  street: [3, 5.5, 8, 10.5].map((u) => ['bollard', 'S', u, 0.9]),
};

const CREAM = 0xd3bfa4, TILE = 0xd6d3cb;
const scent = (warm) => (g, w, h) => {
  if (warm) ground(g, w, h, '#3b1a0c'), shade(g, 6, h * 0.2, w - 12, h * 0.78, '#a4501a', '#2c1208');
  else { ground(g, w, h, '#e9c83a'), shade(g, 6, h * 0.2, w - 12, h * 0.78, '#f7ecae', '#e2b52a'); const r = dice(6); for (let k = 0; k < 14; k++) (g.fillStyle = ['rgba(255,240,120,.8)', 'rgba(255,255,245,.6)'][k % 2]), g.beginPath(), g.arc(w * r(), h * (0.35 + 0.6 * r()), 8 + 14 * r(), 0, 7), g.fill(); }
  (g.fillStyle = '#2a2522'), g.fillRect(0, 0, w, h * 0.19), shade(g, 6, 5, w - 12, h * 0.15, '#4b4742', '#2c2927');
  (g.fillStyle = warm ? '#5a240d' : '#e39a1c'), g.beginPath(), g.ellipse(w / 2, h * 0.66, w * 0.24, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = warm ? '#c98a3a' : '#f6e2a0'), g.fillRect(w * 0.32, h * 0.55, w * 0.36, h * 0.05);
  if (!warm) says(g, 'NEW DIVINE CREAM', w / 2, h * 0.31, w * 0.7, 'plain', h * 0.035, '#5b4a1a'), says(g, 'TIME CAN WAIT', w / 2, h * 0.37, w * 0.8, 'plain', h * 0.055, '#5b4a1a');
  says(g, "L'OCCITANE", w / 2, h * 0.86, w * 0.7, 'slab', h * 0.06, warm ? '#f0dcb8' : '#6b4a14'), says(g, 'EN PROVENCE', w / 2, h * 0.91, w * 0.4, 'plain', h * 0.025, warm ? '#f0dcb8' : '#6b4a14');
};
function goldName(g, w, h) { ground(g, w, h, '#201b1a'), scribble(g, w * 0.3, h * 0.25, w * 0.4, h * 0.5, '#c9a44a', 14, 4); }
function greenShop(g, w, h) { ground(g, w, h, '#1e2624'), shade(g, w * 0.03, h * 0.24, w * 0.94, h * 0.72, '#51655a', '#1c2421'), (g.fillStyle = '#d6dcd6'); for (const [x, y, a] of [[0.24, 0.08, 0.52], [0.18, 0.15, 0.64], [0.3, 0.46, 0.4], [0.35, 0.53, 0.3]]) for (let k = 0; k < a * 20; k++) g.fillRect(w * (x + k / 20), h * y, w * 0.034, 5); (g.fillStyle = '#121615'), g.fillRect(w * 0.49, h * 0.24, 6, h * 0.72); }
const lOccitane = {
  name: 'solonos-voukourestiou cream', at: AT, seed: 31907, levels: 5, gf: 4.4, fh: 3.1, back: 1, first: 1, paint: CREAM, slab: [0.24, 0xcfc7b8], worn: 0.15,
  flats: { rail: 'bars', iron: 0xcfccc4, cloth: false },
  ring: [[-28.6, -6.5, 2], [-31.9, -11.4, 0], [-18.4, -20.1, 1], [-6.9, -2.4, 1], [-25.8, 9.8, 0], [-34.1, -2.9, 2]],
  frames: { S: { wall: 2 }, V: { wall: 3 } },
  storeys: { 2: [[4, 'blind'], [12.5, 'flats'], [21.11, 'flats']], 3: [[8.8, 'flats'], [14, 'blind'], [22.5, 'flats']] },
  plain: [['V', 0, 14.6, -0.8, 4.4, 0, 0x8f7c70, 0.4], ['V', 14.6, null, -0.8, 4.4, 0, TILE], ['S', 0, 4.7, -0.8, 4.4, 0, TILE], ['S', 4.7, null, -0.8, 4.4, 0, 0x4a4542]],
  panes: [['V', 3.6, 6, 1.4, 3.2, 0.05, WINDOW, 0, 1, 1], ['V', 7, 8.8, 0, 2.9, 0.05, DOOR], ['V', 10.2, 11.9, 1.4, 3.1, 0.05, WINDOW, 0, 1, 1], ['V', 12.4, 14.1, 1.4, 3.1, 0.05, WINDOW, 0, 1, 1], ['S', 1, 3.6, 0.1, 3.4, 0.05, BIG, SMALL], ['S', 4.9, 8.5, 0.1, 2.9, 0.05, BIG, CLOTHES, 2], ['S', 18.4, 20.8, 0.1, 2.9, 0.05, BIG, SMALL],
    ...[0, 1, 2].flatMap((k) => [['V', 9.3, 10.9, 5.2 + 3.1 * k, 6.8 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['V', 11.8, 13.6, 5.2 + 3.1 * k, 6.8 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 1.2, 2.8, 5.2 + 3.1 * k, 6.8 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['V', 0, 22.5, 13.7, 13.95, 0, 1.4, 0xd9d1c2], ['S', 0, 21.1, 13.71, 13.94, 0, 1.38, 0xd9d1c2], ['V', 8.8, 14, 4.2, 4.4, 0, 1.15, 0xcfc7b8], ['S', 0, 4, 4.2, 4.4, 0, 1.13, 0xcfc7b8],
    ...[1.1, 2, 2.9, 3.8].flatMap((y) => [['V', 14.6, 15.5, y, y + 0.03, 0, 0.015, 0x9b978e], ['V', 18.35, 18.95, y, y + 0.03, 0, 0.015, 0x9b978e], ['V', 21.75, 22.5, y, y + 0.03, 0, 0.015, 0x9b978e], ['S', 0, 0.95, y, y + 0.03, 0, 0.015, 0x9b978e], ['S', 3.65, 4.7, y, y + 0.03, 0, 0.015, 0x9b978e]]),
    ['S', 4.75, 12.7, 3.6, 4.15, 0, 0.18, 0x201b1a], cooler('S', 7.5, 3, 0.15), ['S', 18.3, 21, 3.05, 4.1, 0, 0.12, 0x1b1c1b]],
  rails: [['V', 0, 22.5, 13.95, 0.95, 1.3, 'bars', 0xd6d3cb], ['S', 0, 21.1, 13.95, 0.95, 1.28, 'bars', 0xd6d3cb], ['V', 8.8, 14, 4.4, 0.95, 1.1, 'bars', 0xcfccc4], ['S', 0, 4, 4.4, 0.95, 1.08, 'bars', 0xcfccc4]],
  boards: [['V', 15.6, 18.25, 0.25, 3.75, 0.06, 'amber', 0.3], ['V', 19.05, 21.7, 0.25, 3.75, 0.06, 'yellow', 0.4], ['S', 8.8, 12.6, 0, 3.6, 0.06, 'tan'], ['S', 8.9, 11.6, 3.62, 4.13, 0.21, 'gold name'], ['S', 12.9, 18.1, 0, 4.1, 0.06, 'green shop', 0.12], ['S', 18.9, 20.4, 3.25, 3.95, 0.15, 'oval', 0.1]],
  pictures: { amber: [200, 264, scent(true)], yellow: [200, 264, scent(false)], tan: [150, 142, roller('#a59274', '#7f6f58')], 'gold name': [220, 42, goldName], 'green shop': [300, 236, greenShop], oval: [130, 60, (g, w, h) => (ground(g, w, h, '#1b1c1b'), (g.strokeStyle = '#cfd3cc'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.4, 0, 0, 7), g.stroke(), scribble(g, w * 0.25, h * 0.35, w * 0.5, h * 0.3, '#cfd3cc', 6, 2.5))] },
  hedges: [['V', 1, 7.5, 5.3, 0.5], ['S', 5, 11, 5.3, 0.5]],
  glows: [['V', 18.6, 1.3, 3.2, 3.4, 2, 1.1], ['S', 6.7, 1.2, 2.6, 2.4, 1.9, 1.2]],
  street: [1.5, 4, 6.5, 9, 11.5, 14, 16.5].map((u) => ['bollard', 'S', u, 0.9]),
};

const PALE = 0xdccfb0, COLUMN = 0xd9c89c, OCHRE = '#b8842c';
const strip = (back, col, word, face = 'slab', under = 0) => (g, w, h) => { ground(g, w, h, back); if (word) says(g, word, w / 2, h * 0.45, w * 0.8, face, h * 0.55, col); if (under) scribble(g, w * 0.3, h * 0.72, w * 0.4, h * 0.2, col, under, 2); };
const arcade = {
  name: 'solonos-voukourestiou arcade', at: AT, seed: 3254, levels: 7, gf: 4.3, fh: 3.05, back: 1, first: 1, paint: PALE, slab: [0.24, 0xe0d8c6],
  flats: { rail: 'bars', iron: 0xdedbd2, cloth: false },
  ring: [[-20.3, 15.7, 1], [-6, 6.3, 1], [-4.5, 8.7, 1], [-1.4, 6.7, 1], [5.2, 16.8, 0], [-4.5, 23.1, 2], [-5.2, 21.9, 2], [-12.8, 26.9, 0]],
  frames: { P: { wall: 0 }, Q: { wall: 3 }, A: { wall: 0, from: [-0.83, -2.85], to: [17.1, -2.85] }, B: { wall: 3, from: [0, -2.8], to: [12.05, -2.8] }, endP: { wall: 0, from: [17.1, -2.85], to: [17.1, 0] }, endQ: { wall: 3, from: [0, 0], to: [0, -2.8] } },
  storeys: { 1: [[2.83, 'blind']], 2: [[3.69, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x8a7a63], ['B', 0, null, -0.8, 4.3, 0, 0x8a7a63], ['endP', 0, null, -0.8, 4.3, 0, 0xcfc6b3], ['endQ', 0, null, -0.8, 4.3, 0, 0xcfc6b3]],
  panes: [['A', 0.7, 5, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['A', 5.7, 7.6, 0, 2.7, 0.05, DOOR], ['A', 8.2, 10.4, 0.1, 2.9, 0.05, BIG, CLOTHES], ['A', 10.9, 12.3, 0, 2.7, 0.05, DOOR], ['A', 13, 17.4, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['B', 8.6, 11.5, 0.1, 2.9, 0.05, BIG, SMALL], ['B', 4.6, 8.2, 0.1, 2.9, 0.05, BIG, CLOTHES, 2], ['B', 0.6, 4.2, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [['A', -0.02, 0.6, -0.8, 4.2, 0, 0.1, 0x9a6a42], ['B', 11.55, 12.07, -0.8, 4.2, 0, 0.1, 0x9a6a42], ['P', -3.63, 0, 4.02, 4.3, -2.86, 0, 0xe0d8c6], ['P', -3.4, 17, 3.75, 4.02, -0.55, -0.05, PALE], ['Q', 0.1, 14.6, 3.75, 4.02, -0.54, -0.06, PALE]],
  rounds: [...[-3.3, 0.3, 3.6, 6.9, 10.2, 13.5].map((u) => ['P', u, -0.3, 0.27, -0.8, 3.76, COLUMN]), ...[1.2, 4, 6.8, 9.6, 12.2].map((u) => ['Q', u, -0.3, 0.27, -0.8, 3.76, COLUMN])],
  floors: [['P', [[0, 0], [17.1, 0], [17.1, -2.9], [0, -2.9]], 4.2, false, 0xc9bfa9], ['Q', [[0, 0], [12.05, 0], [12.05, -2.85], [0, -2.85]], 4.21, false, 0xc9bfa9]],
  rails: [['P', -3.6, 0, 4.3, 0.95, -0.06, 'bars', 0xdedbd2], ['Q', 12.05, 14.85, 4.3, 0.95, -0.06, 'bars', 0xdedbd2]],
  boards: [['A', 0.65, 5.1, 2.95, 3.72, 0.1, 'ochre', 0.2], ['A', 8.1, 10.5, 2.95, 3.5, 0.1, 'black', 0.1], ['A', 13, 17.4, 2.95, 3.6, 0.1, 'black', 0.1], ['B', 8.5, 11.5, 2.95, 3.72, 0.1, 'ochre', 0.2], ['B', 4.6, 8.2, 2.95, 3.72, 0.1, 'luxury', 0.25], ['B', 0.6, 4.2, 2.95, 3.72, 0.1, 'home', 0.25]],
  pictures: { ochre: [330, 58, strip(OCHRE, '#4a2f14', '', 'brush', 9)], black: [200, 40, strip('#1c1b1c', '#cfccc6', '', 'slab', 5)], luxury: [300, 64, strip('#a51f2e', '#f1e3dc', 'Luxury', 'brush', 3)], home: [300, 64, strip(OCHRE, '#5d2417', 'HOME', 'slab', 7)] },
  glows: [['A', 3, 1.2, 3, 2.4, 1.9, 1.1], ['B', 6.4, 1.2, 3, 2.4, 1.9, 1.1]],
  street: [['mulberry', 'P', 4.9, 0.9, 1.1], ['mulberry', 'P', 9.8, 0.9, 1.1], ['orange', 'P', 14.8, 0.9, 0.9]],
};

function speedex(g, w, h) { ground(g, w, h, '#b9b2a6'), says(g, 'SPEEDE', w * 0.42, h * 0.54, w * 0.76, 'plain', h * 0.95, '#3f8f3a', 800), says(g, 'X', w * 0.89, h * 0.54, w * 0.17, 'plain', h * 0.95, '#2c4a94', 800); }
function wood(g, w, h) { ground(g, w, h, '#8a3818'), shade(g, w * 0.17, h * 0.03, w * 0.75, h * 0.2, '#3a2520', '#1d1412'), shade(g, w * 0.17, h * 0.4, w * 0.4, h * 0.56, '#5b4038', '#251917'), shade(g, w * 0.67, h * 0.48, w * 0.24, h * 0.2, '#6d5148', '#2f211d'), shade(g, w * 0.67, h * 0.73, w * 0.24, h * 0.18, '#5b4038', '#251917'); }
function chaine(g, w, h) { ground(g, w, h, '#2b2620'), shade(g, w * 0.04, h * 0.02, w * 0.42, h * 0.94, '#57432b', '#1d1813'), shade(g, w * 0.5, h * 0.02, w * 0.47, h * 0.94, '#7a6f57', '#38332a'); (g.fillStyle = '#ffe9b8'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.55 + 0.07 * k), h * (0.12 - 0.012 * k), 4, 4); (g.fillStyle = '#e8e2d2'), g.fillRect(w * 0.64, h * 0.56, w * 0.18, h * 0.17), (g.fillStyle = '#2a2320'), g.fillRect(w * 0.7, h * 0.24, w * 0.12, h * 0.05), g.fillRect(w * 0.74, h * 0.38, w * 0.12, h * 0.06), (g.fillStyle = '#d8d4cb'), g.beginPath(), g.arc(w * 0.25, h * 0.65, w * 0.09, 0, 7), g.fill(), says(g, 'SALE', w * 0.25, h * 0.65, w * 0.15, 'plain', h * 0.035, '#3a332b'); }
const parcel = {
  name: 'solonos-voukourestiou parcels', at: AT, seed: 2422, levels: 5, gf: 4.8, fh: 3.1, back: 1, first: 9, paint: 0xa99d8f, slab: [0.24, 0xb5aca0], worn: 0.3,
  ring: [[-7.9, -19.8, 1], [-14.4, -29.9, 0], [-4.8, -36, 2], [1.7, -26, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[12.01, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, 0xb3aa9e]],
  panes: [0, 1, 2].map((k) => ['S', 0.4, 11.7, 5.85 + 3.1 * k, 7.5 + 3.1 * k, 0.04, BIG, OFFICE, 8, k + 1]),
  boxes: [...[0, 1, 2].map((k) => ['S', 0.1, 11.9, 4.9 + 3.1 * k, 5.8 + 3.1 * k, 0, 0.12, 0x9a7867]), ...[0, 1, 2, 3].map((k) => ['S', 0, 12, 4.55 + 3.1 * k, 4.9 + 3.1 * k, 0, 0.45, 0xb5aca0]), ['S', 0, 1, -0.8, 4.55, 0, 0.35, 0xb3aa9e], ['S', 11.6, 12, -0.8, 4.55, 0, 0.35, 0xc3bcb0], ['S', 8.5, 8.75, -0.8, 3.75, 0, 0.12, 0xb9a98c], cooler('S', 0.2, 11.9, 0.15)],
  boards: [['S', 1.9, 4.9, 0, 3.9, 0.06, 'wood'], ['S', 5, 8.45, 0, 3.75, 0.06, 'black roller'], ['S', 5, 8.6, 3.85, 4.45, 0.12, 'speedex', 0.15], ['S', 8.8, 11.55, 0, 4.4, 0.06, 'chaine', 0.3], ['S', 11.61, 11.99, 1.9, 2.1, 0.37, 'la chaine']],
  pictures: { wood: [140, 182, wood], 'black roller': [120, 130, roller('#28282b', '#17171a')], speedex: [360, 60, speedex], chaine: [170, 272, chaine], 'la chaine': plate(76, 40, '#c3bcb0', [['La Chaîne', 0.5, 'slab', 16, '#2a2826']]) },
  glows: [['S', 10.2, 1.2, 2.4, 2.4, 2, 1.3]],
  street: [1.5, 4, 9.5].map((u) => ['bollard', 'S', u, 0.9]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_25': { 17268: blue, 3254: arcade, 31907: lOccitane, 2424: brown, 2422: parcel } };
