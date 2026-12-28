// Λεωφόρος Μεσογείων, the glass office block over the ΑΒ supermarket. Measured on Mapillary 453490169841904, 1156032055136031 (December 2021), 373254901305241 and 376586757623849 (January 2022).
// The ground floor counts up to the underside of the glass block: everything below it steps in and out, so it stands on frames of its own.
import { BIG, DOOR, MARKET, OFFICE, ground, says } from './draw.js';

const AT = [3281, -1801];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const BAND = 0x8b8780, PALE = 0xbfbbb4, GREY = 0x6c6b69, DARK = 0x34373a, STEP = 0x55565c, SOFFIT = 0x9b9488;

/** Mirror glass: each pane hangs a little differently, so each has its own piece of sky. */
const curtain = (cols, rows, seed) => (g, w, h) => {
  const r = dice(seed), a = w / cols, b = h / rows;
  for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) {
    const t = r() * 14 - 7 + (1 - k / rows) * 14, f = g.createLinearGradient(0, k * b, 0, (k + 1) * b);
    f.addColorStop(0, `rgb(${62 + t},${116 + t},${166 + t})`), f.addColorStop(1, `rgb(${50 + t},${100 + t},${150 + t})`), (g.fillStyle = f), g.fillRect(i * a, k * b, a + 1, b + 1);
  }
  g.fillStyle = '#1f2f45'; for (let i = 0; i <= cols; i++) g.fillRect(i * a - 1.5, 0, 3, h); for (let k = 0; k <= rows; k++) g.fillRect(0, k * b - 1.5, w, 3);
};
function star(g, w, h) {
  ground(g, w, h, '#98948d'); const x = w / 2, y = h * 0.52, R = h * 0.42;
  const at = (k, s) => [x + Math.sin((k * Math.PI) / 5) * R * s, y - Math.cos((k * Math.PI) / 5) * R * s];
  for (let k = 0; k < 10; k++) (g.fillStyle = k % 2 ? '#7c786f' : '#bdb8ae'), g.beginPath(), g.moveTo(x, y), g.lineTo(...at(k, k % 2 ? 0.42 : 1)), g.lineTo(...at(k + 1, k % 2 ? 1 : 0.42)), g.fill();
  (g.fillStyle = '#6f6b64'), g.fillRect(0, 0, 2, h), g.fillRect(0, h * 0.16, w, 1.5), g.fillRect(0, h * 0.88, w, 1.5);
}
/** The shop glass: by day one sees the pines across the avenue in it, and only a little of the shop. */
function glass(g, w, h) {
  const r = dice(21), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a4a54'), f.addColorStop(0.35, '#1d2527'), f.addColorStop(1, '#0d1112'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 420; k++) { const y = r() * r(); (g.fillStyle = ['rgba(14,22,18,.55)', 'rgba(26,36,28,.5)', 'rgba(38,48,38,.4)', 'rgba(112,138,155,.22)'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * 0.62 * y, 3 + 9 * r(), 2 + 4 * r(), r() * 3, 0, 7), g.fill(); }
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(12,16,14,.7)'), g.fillRect(w * r(), h * 0.08, 2 + 2 * r(), h * 0.6);
  for (let k = 0; k < 5; k++) (g.fillStyle = 'rgba(225,228,215,.28)'), g.fillRect(w * (0.12 + 0.19 * k), h * (0.5 + 0.02 * (k % 2)), w * 0.025, 2);
  g.fillStyle = '#07090a'; for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); g.fillRect(0, h * 0.425, w, 4), g.fillRect(0, h - 5, w, 5);
}
const logo = (g, x, y, a, b) => { (g.fillStyle = '#2465ad'), g.fillRect(x, y, a, b), (g.fillStyle = '#f3f5f7'), g.fillRect(x + a * 0.12, y + b * 0.52, a * 0.76, b * 0.41); says(g, 'Α', x + a / 2, y + b * 0.29, a, 'plain', b * 0.46, '#f3f5f7', 800), says(g, 'Β', x + a / 2, y + b * 0.745, a, 'plain', b * 0.42, '#2465ad', 800); };
function sign(g, w, h) {
  ground(g, w, h, '#1c2524'), logo(g, w * 0.01, h * 0.1, h * 0.66, h * 0.8);
  says(g, 'Βασιλόπουλος', w * 0.59, h * 0.38, w * 0.78, 'slab', h * 0.56, '#e0202f', 800), says(g, '...και του πουλιού το γάλα!', w * 0.59, h * 0.8, w * 0.76, 'plain', h * 0.25, '#4668d6');
}
function stickers(g, w, h) {
  ground(g, w, h, '#1b2221'); const a = w / 3, r = dice(9);
  [['Εξαιρετικές τιμές', 'Προσφορές', ['#b99a72', '#8d6f4b']], ['Φρεσκάδα', 'Ποικιλία', ['#b8433a', '#6d9a4a']], ['Ποιότητα', 'Εξυπηρέτηση', ['#c04a44', '#d9d2c6']]].forEach(([up, low, cols], k) => {
    const x = a * (k + 0.36);
    (g.fillStyle = '#234a86'), g.fillRect(x - a * 0.3, h * 0.02, a * 0.6, h * 0.2), g.fillRect(x - a * 0.3, h * 0.78, a * 0.6, h * 0.2), (g.fillStyle = '#c9c3b6'), g.fillRect(x - a * 0.22, h * 0.26, a * 0.44, h * 0.48);
    for (let n = 0; n < 16; n++) (g.fillStyle = cols[n % 2]), g.beginPath(), g.arc(x + a * 0.36 * (r() - 0.5), h * (0.36 + 0.28 * r()), h * 0.07, 0, 7), g.fill();
    says(g, up, x, h * 0.12, a * 0.58, 'slab', h * 0.15, '#f1f2f2'), says(g, low, x, h * 0.88, a * 0.58, 'slab', h * 0.15, '#f1f2f2');
    if (k < 2) (g.strokeStyle = '#eef0ef'), (g.lineWidth = 4), g.beginPath(), g.arc(a * (k + 0.86), h * 0.5, h * 0.24, 0, 7), g.stroke(), (g.lineWidth = 3), g.beginPath(), k ? (g.rect(a * 1.86 - h * 0.12, h * 0.46, h * 0.24, h * 0.15), g.moveTo(a * 1.86 - h * 0.07, h * 0.46), g.lineTo(a * 1.86, h * 0.35), g.lineTo(a * 1.86 + h * 0.07, h * 0.46)) : (g.ellipse(a * 0.86 - h * 0.055, h * 0.5, h * 0.05, h * 0.12, -0.45, 0, 7), g.moveTo(a * 0.86 + h * 0.1, h * 0.55), g.ellipse(a * 0.86 + h * 0.055, h * 0.5, h * 0.05, h * 0.12, 0.45, 0, 7)), g.stroke();
  });
}
const poster = (back, bar, text) => (g, w, h) => { ground(g, w, h, '#e9ebea'), (g.fillStyle = back), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = bar); for (let y = h * 0.14; y < h * 0.55; y += 13) g.fillRect(w * 0.16, y, w * 0.68, 5); if (text) (g.fillStyle = '#d3202c'), g.fillRect(5, h * 0.58, w - 10, h * 0.34), says(g, text, w / 2, h * 0.76, w * 0.8, 'plain', h * 0.24, '#fff', 800); };
const garage = (g, w, h) => { ground(g, w, h, '#2f3032'), (g.fillStyle = '#212224'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 2, h); (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.47, h * 0.42, 11, 13), (g.fillStyle = '#b8352c'), g.fillRect(w * 0.47 + 2, h * 0.42 + 3, 7, 6); };

const block = {
  name: 'mesogion-h13 glass', at: AT, seed: 22210, levels: 3, gf: 11.7, fh: 3.25, back: 0, first: 9, paint: GREY, slab: [0.2, GREY],
  ring: [[-7.1, 4.7, 2], [0.1, -0.2, 2], [-3.5, -6.1, 0], [3.5, -11.1, 1], [19.1, 12, 1], [4.6, 21, 0]],
  frames: {
    B: { wall: 0 }, C: { wall: 1 }, S: { wall: 3 }, M: { wall: 4 },
    turn: { wall: 4, from: [11, 0], to: [11, -4.3] }, entry: { wall: 4, from: [11, -4.3], to: [15.6, -4.3] }, side: { wall: 3, from: [4.3, -1.4], to: [16.5, -1.4] },
    cheek: { wall: 3, from: [16.5, -1.4], to: [16.5, -5] }, hall: { wall: 3, from: [16.5, -5], to: [23.7, -5] }, gate: { wall: 3, from: [23.7, -2], to: [27.87, -2] }, jamb: { wall: 3, from: [27.87, -2], to: [27.87, 0] },
    stripM: { wall: 4, from: [2.5, -0.6], to: [14.2, -0.6] }, stripS: { wall: 3, from: [2.2, -1.27], to: [23.7, -1.27] },
    loftM: { wall: 4, from: [4.77, -3], to: [14, -3] }, loftS: { wall: 3, from: [3, -3.5], to: [22.08, -3.5] }, loftL: { wall: 4, from: [4.77, 0], to: [4.77, -3] }, loftR: { wall: 3, from: [22.08, -3.5], to: [22.08, 0] },
  },
  storeys: { 0: [[8.709, 'blind']], 1: [[6.912, 'blind']], 3: [[27.874, 'blind']], 4: [[17.066, 'blind']] },
  plain: [
    ['B', 0, null, -0.8, 11.7, 0, GREY], ['C', 0, null, -0.8, 11.7, 0, GREY],
    ['M', 0, 11, -0.8, 4.9, 0, DARK], ['M', 0, 2.5, 4.9, 11.7, 0, GREY], ['M', 2.5, 4.77, 10.1, 11.7, 0, GREY],
    ...['turn', 'entry', 'side'].map((f) => [f, 0, null, -0.8, 4.9, 0, DARK]), ...['cheek', 'hall'].map((f) => [f, 0, null, -0.8, 4.9, 0, 0x4b4a48]),
    ['gate', 0, null, -0.8, 4, 0, GREY], ['jamb', 0, null, -0.8, 4, 0, GREY], ['S', 23.7, null, 4, 11.7, 0, GREY], ['S', 22.08, 23.7, 9, 11.7, 0, GREY],
    ['stripM', 0, null, 6.9, 8.5, 0, DARK], ['stripS', 0, null, 6.9, 8.5, 0, DARK], ...['loftM', 'loftS', 'loftL', 'loftR'].map((f) => [f, 0, null, 10.1, 11.7, 0, 0x7d7a74]),
  ],
  panes: [
    ['entry', 0.1, 4.5, 0.05, 2.78, 0.04, DOOR, MARKET, 2], ['entry', 0.1, 4.5, 2.84, 4.88, 0.04, BIG, MARKET, 2],
    ['hall', 1.6, 4.6, 1.65, 4.3, 0.04, DOOR, OFFICE, 2], ['S', 23.9, 27.6, 5, 7, 0.04, BIG, OFFICE, 3],
    ['stripM', 0.1, 11.7, 7, 8.5, 0.04, BIG, OFFICE, 8], ['stripS', 0.1, 21.4, 7, 8.5, 0.04, BIG, OFFICE, 14], ['loftM', 0.3, 9, 10.2, 11.6, 0.04, BIG, OFFICE, 5], ['loftS', 0.5, 18.5, 10.2, 11.6, 0.04, BIG, OFFICE, 9],
  ],
  boxes: [
    ['M', 2.5, 14.27, 4.9, 6.9, -4.6, 0.5, BAND], ['S', 2, 22.4, 4.88, 6.88, -5.2, -0.3, BAND], ['M', 2.52, 14.2, 8.5, 10.1, -4, 0, PALE], ['S', 2.2, 23.7, 8.48, 10.08, -5, -0.67, PALE],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['S', 16.52, 22.3, -0.8, 0.18 * (k + 1), -5, 0.4 - 0.32 * k, STEP]), ['S', 22.3, 22.6, -0.8, 1.9, -5, 0.4, GREY],
    ['S', 16.56, 27.87, 18.2, 19.6, -9, 0, GREY], ['S', 23.72, 27.85, 4.02, 4.95, 0, 0.08, 0x5c5c5d], ['S', 26.8, 27.6, 4.98, 5.55, 0.06, 0.4, 0xd8d7d2],
    ...[4.5, 7, 9.5, 12, 14.5, 17, 19.5].map((u) => ['S', u, u + 0.03, 4.9, 6.86, -0.3, -0.28, 0x6f6b64]),
    ['S', 23.5, 23.74, -0.8, 8.98, -5, -0.03, GREY], // seen from both sides: from the stairs and from the ramp
    ...[24.1, 25.5].map((u) => ['S', u, u + 0.06, -0.3, 0.95, 0.5, 0.56, 0xc99a22]), ['S', 24.1, 25.56, 0.89, 0.95, 0.5, 0.56, 0xc99a22], ['S', 24.1, 25.56, 0.45, 0.5, 0.51, 0.55, 0xc99a22],
    ['S', 9.7, 10.45, 0, 1.25, 1, 1.55, 0xd9971f],
  ],
  rounds: [
    ['M', 14.27, -2, 2.5, 4.9, 6.9, BAND, 0, 90], ['M', 14.2, -2.2, 1.6, 6.9, 8.5, 0, 0, 90, BIG, 3, OFFICE, 1], ['M', 14.2, -2.2, 2.2, 8.5, 10.1, PALE, 0, 90],
    ['M', 12.6, -1.4, 0.45, 10.1, 11.7, PALE], ['S', 7.5, -1.8, 0.45, 10.1, 11.7, PALE], ['S', 13, -1.8, 0.45, 10.1, 11.7, PALE], ['S', 18.5, -1.8, 0.45, 10.1, 11.7, PALE], ['S', 23.05, -0.85, 0.82, -0.8, 8.48, 0x85837f],
  ],
  floors: [
    ['M', [[0, 0], [17.07, 0], [16.76, -8], [0, -8]], 11.68, false, SOFFIT], ['S', [[7.9, 0], [27.87, 0], [27.87, -6], [7.9, -6]], 11.66, false, SOFFIT],
    ['S', [[22.08, 0], [23.7, 0], [23.7, -3.5], [22.08, -3.5]], 9, false, SOFFIT], ['S', [[23.7, 0], [27.87, 0], [27.87, -2], [23.7, -2]], 4, false, SOFFIT],
  ],
  rails: [['S', 0.3, 3.2, 0, 0.95, -0.3, 'bars', 0x9c2f2f], ['S', 16.6, 16.7, 0.9, 0.9, 0.2, 'bars', 0x2f2f30]],
  boards: [
    ...[0, 1, 2].map((k) => ['M', 0.3 + 5.59 * k, 5.89 + 5.59 * k, 11.7, 18.2, 0.04, k % 2 ? 'skyB' : 'skyA']), ...[0, 1, 2, 3, 4].map((k) => ['S', 0.02 + 5.52 * k, 5.54 + 5.52 * k, 11.7, 18.2, 0.04, k % 2 ? 'skyA' : 'skyB']),
    ['S', 16.58, 22.1, 18.2, 19.6, 0.04, 'row'], ['S', 22.1, 27.62, 18.2, 19.6, 0.04, 'row'], ['S', 22.1, 27.62, 10.35, 11.7, 0.04, 'row'], ['S', 22.1, 27.62, 9, 10.35, 0.04, 'row'],
    ['M', 0.3, 4.77, 10.4, 11.7, 0.04, 'row4'], ['M', 0.3, 2.5, 4.9, 10.4, 0.04, 'strip'],
    ...[0, 1, 2, 3].map((k) => ['M', 3.1 + 2.55 * k, 5.65 + 2.55 * k, 4.92, 6.88, 0.53, 'star']),
    ['M', 0.5, 10.98, 0.02, 4.88, 0.04, 'glass', 0.12], ['side', 0.02, 12.18, 0.02, 4.86, 0.04, 'glass', 0.12], ['turn', 0.02, 4.28, 0.02, 4.88, 0.04, 'glass', 0.12],
    ['M', 4.4, 8.7, 3.35, 4.35, 0.08, 'sign', 0.7], ['M', 4.55, 10.7, 0.35, 1.8, 0.08, 'stickers', 0.15], ['side', 6, 12.05, 0.35, 1.8, 0.08, 'stickers', 0.15],
    ['M', 0.95, 1.65, 0.7, 1.75, 0.08, 'blue', 0.1], ['M', 2.75, 3.5, 0.7, 1.75, 0.08, 'white', 0.1], ['turn', 0.6, 1.4, 0.8, 1.95, 0.08, 'offer', 0.15], ['side', 0.4, 1.1, 0.8, 1.8, 0.08, 'offer', 0.15], ['entry', 2, 2.55, 3.3, 3.98, 0.1, 'logo', 0.7],
    ['gate', 0.25, 3.9, 0, 3.6, 0.05, 'garage'],
  ],
  pictures: {
    glass: [560, 260, glass],
    skyA: [330, 384, curtain(5, 5, 7)], skyB: [330, 384, curtain(5, 5, 31)], row: [330, 83, curtain(5, 1, 5)], row4: [264, 78, curtain(4, 1, 12)], strip: [132, 325, curtain(2, 4, 3)], star: [255, 196, star],
    sign: [473, 110, sign], stickers: [620, 146, stickers], blue: [70, 105, poster('#7fb3cf', '#e9eef0')], white: [75, 105, poster('#e4e4df', '#a9aaa6')], offer: [80, 115, poster('#f0efec', '#b9b5ae', '-25%')], logo: [56, 70, (g, w, h) => logo(g, 0, 0, w, h)], garage: [220, 216, garage],
  },
  glows: [['M', 5.5, 1.4, 5, 2.8, 2.2, 1.2], ['side', 5, 1.2, 5, 2.4, 2, 1]],
  street: [['clear', 'S', 25.5, 1.6, 2, 'stuff'], ['clear', 'S', 20, 1.8, 2.5, 'stuff'], ['clear', 'S', 2.6, 2.9, 1.5, 'tree'], ['clear', 'S', 25, 2.1, 1.5, 'tree'], ['clear', 'M', 2.9, 11.7, 0.8, 'tree'], ['cabinet', 'S', 11.9, 1.3], ['cabinet', 'S', 14.8, 1.3]],
};

export const PORTRAITS = { '31_19': { 22210: block } };
