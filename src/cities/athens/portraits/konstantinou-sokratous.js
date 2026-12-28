// Αγίου Κωνσταντίνου with Σωκράτους: the coffee shop under the blue awning, the office block on its arcade, the old optician's and the marble house. Measured on panoramas of 2022 to December 2025
// (Mapillary 1032285049073636, 1213215540139942, 1435787954600349, 1634814674058176, 3551051355142408, 6542341112477084, 467549878767827, 624004375840367, 702896237719767);
// the closed cinema and the trees on 159906636493378, 683464926240314 (April 2022) and 2073907700069176 (December 2025).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-700, -980], BAND = 6, FRENCH = 3;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col = '#77787a', dark = '#55565a', step = 7) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) (g.fillStyle = dark), g.fillRect(0, y, w, 2); };
/** Bones of made-up letters: sprayed fat they are a piece, sprayed thin a tag; no word comes out of them. */
const BONES = [[[[0.05, 1], [0.35, 0], [0.6, 0.05], [1, 1]], [[0.2, 0.62], [0.85, 0.7]]], [[[0.05, 1], [0, 0.05], [0.85, 0], [0.9, 0.42], [0.2, 0.5], [1, 1]]], [[[0.95, 0.12], [0.3, -0.03], [0.02, 0.3], [0.95, 0.6], [0.8, 1.02], [0, 0.9]]], [[[0.1, 0], [0.02, 1]], [[0.95, 0], [0.15, 0.55], [1, 1.05]]], [[[0.55, 0], [0, 0.15], [0.02, 0.9], [0.55, 1], [1, 0.8], [0.95, 0.15], [0.45, 0]]], [[[0, 1], [0.12, 0], [0.85, 1], [1, -0.05]]], [[[1, 0.05], [0.1, 0], [0, 1], [1, 0.92]], [[0.08, 0.48], [0.75, 0.42]]], [[[0, 0.02], [1, 0]], [[0.52, 0], [0.42, 1.08]]]];
function sprayed(g, x, y, w, h, seed, n, coats, lean = 0.12) {
  const r = dice(seed * 7919 + 13), s = w / n; for (let k = 0; k < 5; k++) r(); g.lineCap = g.lineJoin = 'round';
  const all = range(n).flatMap((k) => { const bone = BONES[Math.floor(r() * 8)], mirror = r() < 0.55, upside = r() < 0.35, sx = s * (0.72 + 0.3 * r()), sy = h * (0.75 + 0.25 * r()), dx = x + k * s + s * 0.1, dy = y + (h - sy) * r(), tilt = 0.24 * (r() - 0.5); return bone.map((l) => l.map(([a, b]) => { const u = (mirror ? 1 - a : a) * sx * 1.12, v = (upside ? 1 - b : b) * sy; return [dx + u - tilt * v - lean * (v - h / 2) + s * 0.2 * (r() - 0.5), dy + v + tilt * u * 0.6 + h * 0.13 * (r() - 0.5)]; })); });
  for (const [col, thick, ox = 0, oy = 0] of coats) for (const l of all) { g.strokeStyle = col, g.lineWidth = thick, g.beginPath(), g.moveTo(l[0][0] + ox, l[0][1] + oy); for (let k = 1; k < l.length - 1; k++) g.quadraticCurveTo(l[k][0] + ox, l[k][1] + oy, (l[k][0] + l[k + 1][0]) / 2 + ox, (l[k][1] + l[k + 1][1]) / 2 + oy); const e = l.at(-1); g.lineTo(e[0] + ox, e[1] + oy), g.stroke(); }
}
const piece = (g, w, h, seed, fill, line, n = 5, top = 0.35) => { const t = Math.min((w / n) * 0.34, h * (1 - top) * 0.26); sprayed(g, w * 0.07, h * top + t * 0.8, w * 0.84, h * (0.95 - top) - t * 1.4, seed, n, [[line, t + 9, 4, 3], [line, t + 7], [fill, t], ['rgba(255,255,255,.16)', t * 0.16, -t * 0.22, -t * 0.22]]); };
function tag(g, x, y, w, h, seed, col, thick = 3) { sprayed(g, x, y, w, h * 0.8, seed, Math.max(3, Math.min(6, Math.round(w / h) + 2)), [[col, thick * 0.75]], 0.3); g.beginPath(), g.moveTo(x - w * 0.02, y + h * 0.98), g.quadraticCurveTo(x + w * 0.6, y + h * 0.84, x + w, y + h * (0.9 + 0.02 * (seed % 5))), g.stroke(); }
const shut = (w, h, more, col, dark) => [w, h, (g) => { slats(g, w, h, col, dark); more?.(g, w, h); }];
/** Units of air conditioners, on whichever of the windows the dice say. */
const coolers = (seed, front, list, y0, fh, floors, share) => { const r = dice(seed); return range(floors).flatMap((f) => list.flatMap((u) => { const at = u + r() * 1.3; return r() < share ? [[front, at, at + 0.82, y0 + f * fh, y0 + f * fh + 0.58, 0.05, 0.42, 0xd9d7cf]] : []; })); };

/** A window as large as its opening: the picture that the game has for one leaves a broad margin of wall. */
const glazed = (w, h, lights, { frame = '#dcdcd8', glass = '#26323a', blind = 0, cloth = '#d8d5cb', bar = 0 } = {}) => [w, h, (g) => {
  ground(g, w, h, frame); const t = Math.max(3, w * 0.045), s = (w - t) / lights;
  for (let k = 0; k < lights; k++) { const x = t + k * s, f = g.createLinearGradient(x, 0, x + s, h), b = Array.isArray(blind) ? blind[k % blind.length] : blind; f.addColorStop(0, glass), f.addColorStop(0.55, '#5d6f7a'), f.addColorStop(1, glass), (g.fillStyle = f), g.fillRect(x, t, s - t, h - 2 * t), (g.fillStyle = cloth), g.fillRect(x, t, s - t, (h - 2 * t) * b), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(x, t, s - t, t), g.fillRect(x, t, 2, h - 2 * t), bar && ((g.fillStyle = frame), g.fillRect(x, h * bar, s, t)); }
}];
/** All corners share the room for pictures: what is read from the street stays sharper than shutters and scribbles. */
const fit = (sharp, pictures) => Object.fromEntries(Object.entries(pictures).map(([n, [w, h, draw]]) => { const k = sharp.split(' ').includes(n) ? 0.78 : 0.54; return [n, [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]; }));

/* The coffee shop's dog, looking out of its round badge of fur. */
function dog(g, x, y, s) {
  g.save(), g.translate(x, y), g.scale(s, s), (g.lineJoin = 'round');
  const head = () => { g.beginPath(), g.moveTo(-26, -34), g.quadraticCurveTo(-40, -40, -40, -18), g.quadraticCurveTo(-30, -20, -28, -8), g.quadraticCurveTo(-34, 14, -20, 30), g.quadraticCurveTo(0, 44, 22, 28), g.quadraticCurveTo(34, 10, 28, -10), g.quadraticCurveTo(34, -20, 42, -22), g.quadraticCurveTo(38, -42, 22, -36), g.quadraticCurveTo(0, -44, -26, -34), g.closePath(); };
  head(), (g.strokeStyle = '#f4f3ee'), (g.lineWidth = 9), g.stroke(), (g.fillStyle = '#3fa0dc'), g.fill();
  (g.fillStyle = '#17181c'), g.beginPath(), g.ellipse(-2, 18, 24, 19, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(-14, -10, 10, 11, 0, 0, 7), g.fill();
  (g.fillStyle = '#f4f3ee'), g.beginPath(), g.ellipse(14, -10, 11, 12, 0, 0, 7), g.fill(), (g.fillStyle = '#17181c'), g.beginPath(), g.arc(13, -9, 4, 0, 7), g.fill(), (g.fillStyle = '#f4f3ee'), g.beginPath(), g.arc(-13, -10, 3, 0, 7), g.fill();
  (g.strokeStyle = '#8fd0f2'), (g.lineWidth = 5), g.beginPath(), g.moveTo(-9, 5), g.lineTo(6, 5), g.moveTo(-1, 5), g.lineTo(-1, 22), g.stroke(), g.restore();
}
const lab = (g, x, y, wide, size, col = '#f4f3ee') => says(g, 'Coffee Lab', x, y, wide, 'brush', size, col);
const NAVY = '#2c2e55', DEEPBLUE = '#1d2159';
const arrows = (g, x, y0, y1, s) => { g.strokeStyle = '#c9d0ee', g.lineWidth = 2; for (let y = y0, k = 0; y < y1; y += s * 1.5, k++) { const d = k % 2 ? 1 : -1; g.beginPath(), g.moveTo(x - s / 2, y - (d * s) / 2), g.lineTo(x + s / 2, y - (d * s) / 2), g.lineTo(x + (k % 2 ? -s / 2 : s / 2), y + (d * s) / 2), g.closePath(), g.stroke(); } };

const CREAM = 0xe4dac4, CREAM2 = 0xd8cab4, SBAYS = range(6).map((k) => 0.85 + 3.6 * k), WBAYS = range(6).map((k) => 0.5 + 3.6 * k), FA = 4.75, HA = 3.05;
const coffee = {
  name: 'konstantinou-sokratous coffee', at: AT, seed: 3241, levels: 7, gf: FA, fh: HA, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[32.3, -33, 2], [31.5, -29.1, 2], [28.2, -29.8, 2], [26, -19.1, 2], [30.4, -18.2, 0], [28.3, -7.4, 1], [6.6, -11.8, 1], [11.7, -37.1, 0]],
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  street: [['clear', 'S', 11, 4, 12, 'tree'], ['pine', 'S', 24.2, 3.4, 0.8]],
  storeys: { 5: [[22.14, 'blind']], 6: [[25.81, 'blind']] },
  plain: [['S', 0, null, -0.8, FA, 0, 0x3b3c40], ['W', 0, null, -0.8, FA, 0, 0x4a4a4b]],
  panes: [
    ...range(5).flatMap((f) => [...SBAYS.map((u) => ['S', u, u + 3.2, FA + 0.75 + f * HA, FA + 2.3 + f * HA, 0.03, BAND, OFFICE, 1, f + 1]), ...WBAYS.map((u) => ['W', u, u + 3.2, FA + 0.75 + f * HA, FA + 2.3 + f * HA, 0.03, BAND, OFFICE, 1, f + 1])]),
    ...WBAYS.map((u) => ['W', u, u + 3.2, FA + 0.75 + 5 * HA, FA + 2.3 + 5 * HA, 0.03, BAND, OFFICE, 1, 6]), ...SBAYS.map((u) => ['S', u + 0.3, u + 2.9, FA + 5 * HA + 0.1, FA + 5 * HA + 2.2, 0.05, FRENCH, 0, 2, 6]),
    ['W', 22.3, 25, 1.05, 2.85, 0.05, BIG, CAFE, 1], ['W', 19.6, 21.6, 1.05, 2.85, 0.05, BIG, CAFE, 1], ['S', 0.6, 4, 0.1, 2.8, 0.05, BIG, CAFE, 1], ['W', 15.9, 18.2, 0.65, 2.55, 0.05, BIG, SMALL, 1],
    ['S', 7.95, 11.15, 0.1, 2.05, 0.05, BIG, OFFICE, 2], ['S', 11.85, 14.75, 0.9, 2.2, 0.05, BIG, OFFICE, 1], ['S', 15.75, 18.3, 0, 3.1, 0.05, DOOR], ['W', 8.6, 9.8, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    // the slab over the shops and the wide roof
    ['W', 0, 27.4, 4.5, 4.75, 0, 1.6, 0xc9c1b1], ['S', 0, 22.14, 4.5, 4.75, 0, 1.6, 0xc9c1b1], ['S', -1.3, 22.14, 23.05, 23.3, -6, 1.3, 0xd9d0bd], ['W', 20.5, 25.81, 23.05, 23.3, -3, 1.3, 0xd9d0bd],
    ...SBAYS.map((u) => ['S', u - 0.38, u - 0.02, FA, 23.05, 0, 0.24, CREAM]), ...WBAYS.map((u) => ['W', u - 0.38, u - 0.02, FA, 23.05, 0, 0.24, CREAM2]), ['W', 22.1, 22.45, FA, 23.05, 0, 0.24, CREAM2],
    ...range(5).flatMap((f) => [['S', 0.8, 22.1, FA + 0.6 + f * HA, FA + 0.72 + f * HA, 0, 0.16, 0x8d8475], ['S', 0.8, 22.1, FA + 2.6 + f * HA, FA + 2.76 + f * HA, 0, 0.14, CREAM], ['W', 0.3, 22.1, FA + 0.6 + f * HA, FA + 0.72 + f * HA, 0, 0.16, 0x857c6e], ['W', 0.3, 22.1, FA + 2.6 + f * HA, FA + 2.76 + f * HA, 0, 0.14, CREAM2]]),
    ...coolers(77, 'S', SBAYS, FA + 0.05, HA, 5, 0.55), ...coolers(41, 'W', WBAYS, FA + 0.05, HA, 5, 0.6), ['W', 22.8, 23.6, 4.78, 5.6, 0.1, 0.5, 0xd9d7cf], ['W', 24.3, 25.1, 4.78, 5.35, 0.1, 0.5, 0xd9d7cf],
    // grey steel round the coffee shop, its counter of laths
    ...[[21.65, 22.2], [25.1, 25.86]].map(([a, z]) => ['W', a, z, -0.7, 4.5, 0, 0.14, 0xaeb0b0]), ['S', -0.02, 0.5, -0.7, 4.5, 0, 0.14, 0xaeb0b0], ['S', 4, 4.85, -0.7, 4.5, 0, 0.14, 0x25262a], ['W', 18.6, 25.1, 3.55, 4.5, 0, 0.1, 0xaeb0b0],
    // Capital in its blue frame, and the one next to it
    ['S', 7.62, 7.92, -0.7, 4.4, 0, 0.16, 0x20256b], ['S', 11.2, 11.5, -0.7, 4.4, 0, 0.16, 0x20256b], ['S', 11.52, 11.8, -0.7, 4.4, 0, 0.12, 0x1d2159], ['S', 14.8, 15.35, -0.7, 4.4, 0, 0.12, 0x1d2159], ['S', 11.8, 14.8, -0.7, 0.95, 0, 0.3, 0x23286b],
    ['S', 15.42, 15.72, -0.7, 3.5, 0, 0.2, 0x7b5a3a], ['S', 18.33, 18.63, -0.7, 3.5, 0, 0.2, 0x7b5a3a], ['S', 15.42, 18.63, 3.15, 3.5, 0, 0.2, 0x7b5a3a],
    ['W', 14.9, 15.7, -0.7, 4.3, 0, 0.12, 0xd9d9d6], ['W', 18.22, 18.6, -0.7, 4.3, 0, 0.12, 0xe0602c],
  ],
  cloths: [['W', 18.6, 27.6, 4.46, 2.05, 1.2, 0x2f3157, 0.06], ['S', -0.1, 5.35, 4.46, 2.05, 1.2, 0x2f3157, 0.06], ['S', 19, 22.1, 2.95, 1.3, 0.45, 0xb9b5aa]],
  rails: [['S', 0.8, 22.1, FA + 5 * HA, 0.95, 0.28, 'bars', 0x6d6a63]],
  boards: [
    ['W', 21.6, 25.6, 3.3, 4.4, 0, 'awning', 0.06, 'cloth'], ['S', 0.8, 4.8, 3.3, 4.4, 0, 'awning', 0.06, 'cloth'],
    ['W', 22.25, 25.05, 2.88, 4.5, 0.13, 'badge', 0.5], ['W', 19.55, 21.62, 2.9, 3.55, 0.06, 'vent'], ['W', 18.62, 19.5, -0.1, 3.5, 0.06, 'chalk', 0.05], ['W', 22.25, 25.05, 0, 1.03, 0.1, 'laths', 0.08], ['W', 19.55, 21.62, 0, 1.03, 0.1, 'laths', 0.08], ['W', 25.2, 25.8, 0.4, 2.9, 0.16, 'cup', 0.1], ['S', 0.02, 0.46, 0.4, 2.9, 0.16, 'cup', 0.1], ['S', 0.55, 4, 2.82, 3.5, 0.06, 'laba', 0.35], ['S', 4.05, 4.8, 0.2, 4.1, 0.16, 'menu', 0.1],
    ['W', 15.72, 18.2, 2.6, 4.25, 0.14, 'ria', 0.4], ['W', 15.9, 18.2, 0, 0.62, 0.06, 'riaLow', 0.2], ['W', 14.95, 15.65, 0.2, 2.7, 0.14, 'egypt', 0.15],
    ['W', 11.9, 14.7, 2.75, 4.2, 0.3, 'mobile', 0.25], ['W', 12.2, 14.5, 0, 2.6, 0.05, 'dark'], ['W', 9.95, 11.7, 0, 2.6, 0.05, 'dark'], ['W', 9.95, 11.7, 2.8, 4.1, 0.2, 'faded', 0.05], ['W', 4.7, 8.4, 0, 2.6, 0.05, 'scrawl'], ['W', 4.7, 8.4, 2.8, 3.7, 0.2, 'faded', 0.05], ['W', 0.5, 4.2, 0, 2.6, 0.05, 'dark'], ['W', 0.5, 4.2, 2.8, 3.9, 0.2, 'faded', 0.05],
    ['S', 4.95, 7.55, 3.05, 3.85, 0.2, 'nikias', 0.2], ['S', 4.95, 7.55, 2.45, 3, 0.1, 'nikiasx', 0.25], ['S', 5.15, 7.4, 0, 2.4, 0.05, 'gold', 0.1],
    ['S', 7.95, 11.18, 2.95, 4.4, 0.15, 'capital', 0.55], ['S', 7.95, 11.18, 2.36, 2.92, 0.12, 'western', 0.6], ['S', 7.95, 11.18, 2.07, 2.34, 0.08, 'change', 0.25], ['S', 7.64, 7.9, 0.2, 2.9, 0.18, 'down', 0.15], ['S', 11.22, 11.48, 0.2, 2.9, 0.18, 'down', 0.15], ['S', 9.95, 11.1, 0.15, 0.9, 0.08, 'western', 0.3], ['S', 8, 9, 0.15, 0.95, 0.08, 'rates', 0.2],
    ['S', 11.8, 14.8, 3.32, 4.4, 0.12, 'argo', 0.5], ['S', 11.8, 14.8, 2.28, 3.28, 0.16, 'screen', 1.1], ['S', 14.84, 15.32, 0, 4.2, 0.14, 'arrows', 0.2], ['S', 12, 14.6, 0.05, 0.9, 0.32, 'counter', 0.15],
    ['S', 19.1, 22, 3, 3.75, 0.2, 'ear', 0.3], ['S', 19.2, 21.9, 0, 2.6, 0.05, 'dark'],
  ],
  pictures: fit('ear awning badge laths laba ria capital western argo screen nikias nikiasx egypt', {
    awning: [400, 160, (g, w, h) => { ground(g, w, h, NAVY); dog(g, w * 0.5, h * 0.37, 0.95), lab(g, w * 0.5, h * 0.82, w * 0.62, 50); }],
    badge: [300, 174, (g, w, h) => { ground(g, w, h, '#a9abab'), (g.fillStyle = '#202125'), g.fillRect(0, h * 0.42, w, h * 0.58), dog(g, w / 2, h * 0.4, 1.15), lab(g, w / 2, h * 0.86, w * 0.7, 36); }],
    vent: [96, 32, (g, w, h) => slats(g, w, h, '#26272a', '#0f1012', 5)],
    chalk: [84, 300, (g, w, h) => { ground(g, w, h, '#1d1e20'), g.fillStyle = '#3a3b3e', g.fillRect(4, h * 0.3, w - 8, h * 0.66); ['βρες την', 'ποικιλία', 'που σου', 'ταιριάζει'].forEach((t, k) => says(g, t, w / 2, h * (0.36 + 0.055 * k), w * 0.8, 'comic', 13, '#e9e7df')); dog(g, w / 2, h * 0.75, 0.55); }],
    laths: [280, 104, (g, w, h) => { ground(g, w, h, '#c79a5f'); for (let x = 0; x < w; x += 7) (g.fillStyle = '#4a3420'), g.fillRect(x, 0, 2.5, h); lab(g, w / 2, h * 0.5, w * 0.7, 46, '#2f8fd6'); }],
    cup: [48, 200, (g, w, h) => { ground(g, w, h, '#eceae4'); dog(g, w / 2, h * 0.14, 0.32); ['THIS', 'IS THE', 'NEW', 'EXPERIENCE!'].forEach((t, k) => says(g, t, w / 2, h * (0.3 + 0.07 * k), w * 0.84, 'tight', 13, '#33343a')); (g.fillStyle = '#c9542f'), g.fillRect(w * 0.3, h * 0.7, w * 0.4, h * 0.14), (g.fillStyle = '#5b3a22'), g.fillRect(w * 0.26, h * 0.66, w * 0.48, h * 0.05); }],
    laba: [300, 60, (g, w, h) => { ground(g, w, h, '#202125'), lab(g, w * 0.4, h * 0.55, w * 0.5, 40), dog(g, w * 0.76, h * 0.5, 0.55); }],
    menu: [72, 360, (g, w, h) => { ground(g, w, h, '#18191c'), dog(g, w / 2, h * 0.09, 0.6), lab(g, w / 2, h * 0.21, w * 0.86, 20); const r = dice(5); for (let y = h * 0.28; y < h * 0.96; y += 9) (g.fillStyle = '#8b8b86'), g.fillRect(8, y, 20 + 24 * r(), 2), g.fillRect(w - 16, y, 9, 2); }],
    ria: [270, 180, (g, w, h) => { ground(g, w, h, '#ecebe6'), (g.fillStyle = '#e4572a'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.38, 0), g.lineTo(w * 0.58, h), g.lineTo(0, h), g.fill(); says(g, 'ria', w * 0.23, h * 0.44, w * 0.3, 'round', 62, '#fff'), says(g, 'Money Transfer', w * 0.24, h * 0.72, w * 0.3, 'round', 13, '#f6d9cc'), says(g, 'SAAD MOBILE', w * 0.75, h * 0.42, w * 0.42, 'plain', 19, '#26272b'); (g.fillStyle = '#e4572a'), g.beginPath(), g.ellipse(w * 0.83, h * 0.8, w * 0.13, h * 0.13, 0, 0, 7), g.fill(), says(g, 'ria', w * 0.83, h * 0.79, w * 0.2, 'round', 28, '#fff'); }],
    riaLow: plate(230, 62, '#e4572a', [['ria', 0.52, 'round', 44, '#fff']]),
    egypt: [64, 230, (g, w, h) => { ground(g, w, h, '#e6e6e4'), (g.fillStyle = '#3f6fa8'); for (let y = 6; y < h; y += 13) g.fillRect(2, y, w * 0.36, 8); (g.fillStyle = '#c2342c'), g.beginPath(), g.arc(w * 0.7, 18, 11, 0, 7), g.fill(); [...'EGYPT'].forEach((c, k) => says(g, c, w * 0.7, 52 + k * 24, 26, 'plain', 23, '#1f2024')); }],
    mobile: [280, 145, (g, w, h) => { ground(g, w, h, '#b9d2da'), (g.fillStyle = '#e3e4e0'), g.fillRect(0, 0, w * 0.5, h), (g.fillStyle = '#3a4a56'), g.fillRect(w * 0.56, h * 0.36, w * 0.38, h * 0.24), (g.fillStyle = '#8d3f33'), g.fillRect(w * 0.45, h * 0.72, w * 0.55, h * 0.28); (g.strokeStyle = '#55707e'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.2, h * 0.36, 22, 0, 7), g.stroke(), (g.fillStyle = '#f0efec'), g.beginPath(), g.ellipse(w * 0.72, h * 0.85, w * 0.2, h * 0.12, 0, 0, 7), g.fill(), (g.fillStyle = '#c2342c'), g.beginPath(), g.arc(w * 0.72, h * 0.85, 9, 0, 7), g.fill(); }],
    faded: [170, 100, (g, w, h) => { ground(g, w, h, '#a8a197'), (g.fillStyle = '#8b8279'), g.fillRect(w * 0.33, 0, 4, h), g.fillRect(w * 0.66, 0, 4, h), (g.fillStyle = 'rgba(70,60,50,.25)'), g.fillRect(0, h * 0.7, w, h * 0.3); }],
    dark: shut(150, 130, null, '#4b4b4d', '#38383b'), scrawl: shut(220, 150, (g, w, h) => tag(g, w * 0.1, h * 0.35, w * 0.7, h * 0.4, 31, '#b9b9b4', 4), '#56524f', '#403d3b'),
    nikias: plate(250, 76, '#17181a', [['NIKIAS GOLD S.A.', 0.36, 'didot', 24, '#e6e0cf'], ['ΕΜΠΟΡΙΑ ΧΡΥΣΟΥ & ΠΟΛΥΤΙΜΩΝ ΛΙΘΩΝ', 0.72, 'didot', 11, '#b7ae97']]),
    nikiasx: [250, 54, (g, w, h) => { ground(g, w, h, '#c9cacb'), says(g, 'NIKIAS', w * 0.45, h * 0.36, w * 0.5, 'fat', 24, '#20222a'), says(g, 'EXCHANGE', w * 0.68, h * 0.76, w * 0.42, 'plain', 14, '#20222a'), (g.fillStyle = '#d9a02a'), g.beginPath(), g.moveTo(18, h * 0.65), g.lineTo(44, h * 0.15), g.lineTo(50, h * 0.65), g.fill(); }],
    gold: [220, 230, (g, w, h) => { ground(g, w, h, '#a9aaab'), slats(g, w, h * 0.18, '#b8b9ba', '#97989a'), (g.fillStyle = '#232a33'), g.fillRect(8, h * 0.18, w - 16, h * 0.27), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(30, h * 0.18, 46, h * 0.27), (g.fillStyle = '#e4e4e2'), g.fillRect(8, h * 0.46, w - 16, h * 0.54); }],
    capital: [350, 156, (g, w, h) => { ground(g, w, h, '#191b33'); (g.strokeStyle = '#eef0f4'), (g.lineWidth = 11), g.beginPath(), g.arc(w * 0.13, h * 0.38, 25, 0.7, 5.6), g.stroke(), (g.strokeStyle = '#d96b35'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.13, h * 0.38, 11, 0.8, 5.5), g.stroke(); says(g, 'CAPITAL', w * 0.61, h * 0.36, w * 0.68, 'soft', 62, '#eef0f4'), says(g, 'EXCHANGE', w * 0.74, h * 0.68, w * 0.44, 'soft', 30, '#d96b35'), says(g, 'YOUR MONEY PARTNER', w * 0.21, h * 0.88, w * 0.36, 'plain', 11, '#c9ccda'), (g.fillStyle = '#c9ccda'), g.fillRect(w * 0.42, h * 0.87, w * 0.55, 2); }],
    western: plate(340, 60, '#e8c02a', [['WesternUnion WU', 0.52, 'plain', 38, '#1c1b17']]),
    change: plate(330, 28, '#1d2144', [['ΣΥΝΑΛΛΑΓΜΑ   € £ $   EXCHANGE', 0.54, 'plain', 17, '#e9e9ee']]),
    down: [28, 280, (g, w, h) => { ground(g, w, h, '#20256b'); [...'CHANGE'].forEach((c, k) => says(g, c, w / 2, 20 + k * 20, w, 'plain', 15, '#e4e6f0')), [...'ΒΑΛΙΤΑ'.replace('Ι', 'Ο')].forEach((c, k) => says(g, c, w / 2, 160 + k * 19, w, 'plain', 15, '#e4e6f0')); }],
    rates: [110, 88, (g, w, h) => { ground(g, w, h, '#15161c'), says(g, 'WE BUY & WE SELL', w / 2, 14, w * 0.9, 'plain', 11, '#d9a02a'), says(g, 'AT BEST PRICES', w / 2, 30, w * 0.9, 'plain', 12, '#fff'); [...'$£€¥'].forEach((c, k) => { (g.strokeStyle = '#fff'), (g.lineWidth = 1.5), g.strokeRect(10 + k * 23, 42, 19, 19), says(g, c, 19.5 + k * 23, 52, 16, 'plain', 14, '#fff'); }); }],
    argo: [330, 118, (g, w, h) => { ground(g, w, h, DEEPBLUE); (g.fillStyle = '#e2b13a'), g.beginPath(), g.moveTo(52, 22), g.lineTo(52, 66), g.lineTo(20, 66), g.fill(), (g.fillStyle = '#c9cbd4'), g.beginPath(), g.moveTo(58, 34), g.lineTo(58, 66), g.lineTo(82, 66), g.fill(), g.beginPath(), g.moveTo(14, 72), g.lineTo(88, 72), g.lineTo(70, 90), g.lineTo(28, 90), g.fill(), g.fillRect(104, 20, 2, 72); says(g, 'ARGO', 154, h * 0.32, 84, 'soft', 36, '#d5d7de'), says(g, 'EXCHANGE', 212, h * 0.66, 200, 'soft', 36, '#d5d7de'); }],
    screen: [300, 100, (g, w, h) => { ground(g, w, h, '#1b35c4'); for (const [t, x, y, c] of [['YOU CAN PAY', 0.17, 0.2], ['ALL YOUR BILLS', 0.17, 0.42], ['ΠΛΗΡΩΣΤΕ ΤΟΥΣ', 0.52, 0.42], ['ΛΟΓΑΡΙΑΣΜΟΥΣ ΣΑΣ', 0.52, 0.62]]) (g.fillStyle = '#f0dc58'), g.fillRect(w * x - 44, h * y - 9, 88, 18), says(g, t, w * x, h * y + 1, 82, 'plain', 11, '#1b2a6b'); says(g, 'HERE ΕΔΩ', w * 0.33, h * 0.86, 70, 'plain', 13, '#fff'), (g.fillStyle = '#e23b4e'), g.beginPath(), g.arc(w * 0.34, h * 0.24, 11, 0, 7), g.fill(), (g.fillStyle = '#f1efe9'), g.beginPath(), g.moveTo(w * 0.74, h * 0.2), g.lineTo(w * 0.86, h * 0.14), g.lineTo(w * 0.97, h * 0.74), g.lineTo(w * 0.85, h * 0.82), g.fill(), (g.fillStyle = '#e88b3a'), g.beginPath(), g.arc(w * 0.87, h * 0.2, 9, 0, 7), g.fill(); }],
    arrows: [48, 400, (g, w, h) => (ground(g, w, h, DEEPBLUE), arrows(g, w / 2, 30, h, 26))],
    counter: [260, 86, (g, w, h) => { ground(g, w, h, '#23286b'), (g.fillStyle = '#e2b13a'), g.fillRect(0, 0, w, 6), (g.strokeStyle = '#c9d0ee'), (g.lineWidth = 3); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(150 + k * 20, h), g.lineTo(180 + k * 20, 20), g.stroke(); (g.fillStyle = '#2f7fc4'), g.fillRect(20, 20, 90, 44), says(g, 'ARGO EXCHANGE', 65, 42, 80, 'plain', 12, '#fff'); }],
    ear: [290, 76, (g, w, h) => { ground(g, w, h, '#2389bd'), (g.strokeStyle = '#eaf3f7'), (g.lineWidth = 6), (g.lineCap = 'round'), g.beginPath(), g.arc(34, 30, 14, Math.PI, 0.9), g.quadraticCurveTo(36, 46, 34, 60), g.stroke(); says(g, 'ΑΚΟΥΣΤΙΚΑ', 172, 27, 215, 'thin', 35, '#eaf3f7'), says(g, 'ΒΑΡΗΚΟΪΑΣ', 172, 58, 215, 'plain', 22, '#d3e8f1'); }],
  }),
  glows: [['W', 23.5, 1.4, 3, 2, 2, 1.7], ['W', 17, 1.3, 2.4, 2.4, 1.8, 1.4], ['S', 2.4, 1.4, 3, 2.2, 1.9, 1.4], ['S', 9.5, 1.3, 3, 2.2, 2, 1.4], ['S', 13.3, 1.3, 3, 1.4, 1.6, 2.4]],
};

const GRID = 0xe6e4dd, SILL = 0xb8a08f, EB = range(9).map((k) => 0.7 + 3.52 * k), SB = range(4).map((k) => 0.62 + 4.14 * k), GB = 6.2, HB = 3.1;
const signs = ['ΠΙΕΣΟΜΕΤΡΑ', 'ΟΡΘΟΠΕΔΙΚΑ', 'ΝΟΣΟΚΟΜΕΙΑΚΑ', 'ΔΙΑΒΗΤΟΛΟΓΙΚΑ', 'ΙΑΤΡΙΚΑ'];
const green = (t, w) => [w, 40, (g, W, h) => { ground(g, W, h, '#e6e5de'), (g.fillStyle = '#1f6b4c'), g.fillRect(3, 4, W - 6, h - 8), says(g, t, W / 2, h * 0.54, W * 0.86, 'plain', 27, '#f4f5f0'); }];
const offices = {
  name: 'konstantinou-sokratous offices', at: AT, seed: 5833, levels: 9, gf: GB, fh: HB, back: 0, first: 9, paint: GRID, worn: 0.4,
  ring: [[-21.4, -17.7, 0], [-18.5, -32.2, 2], [-13.6, -31.3, 2], [-13.1, -33.5, 2], [-16.8, -34.2, 2], [-13.9, -49, 2], [-12.1, -48.7, 2], [-11.5, -52.2, 2], [2.8, -49.4, 1], [-4, -14.3, 1]],
  frames: { E: { wall: 8 }, S: { wall: 9 }, arcade: { wall: 9, from: [0, -3.7], to: [17.73, -3.7] }, end: { wall: 9, from: [0.02, 0], to: [0.02, -3.7] } },
  storeys: { 8: [[32.4, 'blind'], [35.75, 'blind', { tint: 0xcabda4 }]], 9: [[17.73, 'blind']] },
  plain: [['E', 3.7, 32.4, -0.8, GB, 0, 0xcfccc3], ['E', 32.4, null, -0.8, GB, 0, 0xb9ab94], ['E', 0, 3.7, 5.65, GB, 0, GRID], ['S', 0, null, 5.65, GB, 0, GRID], ['arcade', 0, null, -0.4, 5.66, 0, 0x9d998f], ['end', 0, null, -0.4, 5.66, 0, 0xb5b1a6]],
  panes: [
    ...range(7).flatMap((f) => [...EB.map((u, k) => ['E', u, u + 3.1, GB + 0.12 + f * HB, GB + 2.75 + f * HB, 0.03, BAND, OFFICE, 1, f + 1]), ...SB.map((u, k) => ['S', u, u + 3.6, GB + 0.12 + f * HB, GB + 2.75 + f * HB, 0.03, BAND, OFFICE, 1, f + 1])]),
    ...EB.map((u) => ['E', u, u + 3.1, GB + 7 * HB + 0.7, GB + 7 * HB + 2.2, 0.03, BAND, OFFICE, 1, 8]), ...SB.map((u) => ['S', u, u + 3.6, GB + 7 * HB + 0.7, GB + 7 * HB + 2.2, 0.03, BAND, OFFICE, 1, 8]),
    ...EB.slice(1).map((u) => ['E', u, u + 3.1, 3.95, 5.6, 0.03, BAND, OFFICE, 1, 0]), ['arcade', 0.8, 8, 3.95, 5.6, 0.03, BAND, OFFICE, 2, 0], ['arcade', 9.4, 17.4, 3.95, 5.6, 0.03, BAND, OFFICE, 2, 0],
    ['E', EB[1], EB[1] + 3.1, 0.15, 3.05, 0.04, BIG, SMALL, 1], ['E', EB[2], EB[2] + 3.1, 0.15, 3.05, 0.04, BIG, SMALL, 1], ['arcade', 14.2, 17.4, 0.15, 3.05, 0.04, BIG, SMALL, 1],
  ],
  boxes: [
    ...EB.map((u) => ['E', u - 0.44, u - 0.02, GB, 30.7, 0, 0.3, GRID]), ['E', 31.95, 32.4, GB, 30.7, 0, 0.3, GRID], ...SB.map((u) => ['S', u - 0.56, u - 0.02, GB, 30.7, 0, 0.3, GRID]), ['S', 17.2, 17.73, GB, 30.7, 0, 0.3, GRID],
    ...range(8).flatMap((f) => [['E', 0, 32.4, GB - 0.22 + f * HB, GB + 0.1 + f * HB, 0, 0.2, GRID], ['S', 0, 17.73, GB - 0.22 + f * HB, GB + 0.1 + f * HB, 0, 0.2, GRID]]), ['E', 0, 32.4, GB + 7 * HB, GB + 7 * HB + 0.7, 0, 0.12, GRID], ['S', 0, 17.73, GB + 7 * HB, GB + 7 * HB + 0.7, 0, 0.12, GRID],
    ...range(7).flatMap((f) => [['E', 0.7, 31.95, GB + 0.12 + f * HB, GB + 0.62 + f * HB, 0, 0.07, SILL], ['S', 0.6, 17.2, GB + 0.12 + f * HB, GB + 0.62 + f * HB, 0, 0.07, SILL]]),
    ...coolers(19, 'E', EB, GB + 0.2, HB, 7, 0.55), ...coolers(83, 'S', SB, GB + 0.2, HB, 7, 0.55),
    ['S', -1.1, 19, 30.75, 31.1, -32, 1.3, 0xcfcac0],
    // the pillars of the arcade; the shops behind it and along the street
    ...[0, 4.2, 8.35, 12.5, 17.05].map((u) => ['S', u, u + 0.68, -0.8, 5.66, -0.68, 0.03, 0xcac5ba]), ...EB.slice(1).map((u) => ['E', u - 0.42, u - 0.02, -0.7, 5.7, 0, 0.12, 0xd3d0c7]), ['E', 3.7, 32.4, 3.02, 3.72, 0, 0.16, 0xd9d6cd], ['arcade', 8.8, 17.73, 3.05, 3.75, 0, 0.16, 0xd9d6cd], ['arcade', 8.6, 9.2, -0.4, 5.6, 0, 0.14, 0xcac5ba], ['arcade', 13.4, 13.9, -0.4, 5.6, 0, 0.14, 0xcac5ba],
  ],
  floors: [['S', [[0, 0], [17.73, 0], [17.73, -3.7], [0, -3.7]], 5.64, false, 0xb3a69b]],
  boards: [
    ...[8.3, 11.4, 14.5, 17.6].map((y) => ['E', 32.9, 34.8, y, y + 1.6, 0.04, 'pairOld']), ...range(7).flatMap((f) => [...EB.filter((_, k) => (k * 2 + f * 3) % 7 < 2).map((u) => ['E', u + 0.05, u + 3.05, GB + 0.95 + f * HB, GB + 2.7 + f * HB, 0.06, 'blinds']), ...SB.filter((_, k) => (k + f * 2) % 5 < 1).map((u) => ['S', u + 0.05, u + 3.55, GB + 0.95 + f * HB, GB + 2.7 + f * HB, 0.06, 'blinds'])]),
    ...signs.map((t, k) => ['E', EB[k + 1] - 0.05, EB[k + 1] + (k === 4 ? 1.9 : 3), 3.18, 3.6, 0.19, `s${k}`, 0.2]), ['arcade', 9.4, 11.6, 3.18, 3.6, 0.19, 's4', 0.2], ['arcade', 12.4, 15.6, 3.18, 3.6, 0.19, 'charm', 0.2],
    ['E', EB[1] + 0.05, EB[1] + 3.05, 0.2, 3, 0.06, 'aids', 0.35], ['E', EB[2] + 0.05, EB[2] + 3.05, 0.2, 3, 0.06, 'boxed', 0.35], ['arcade', 14.3, 17.3, 0.2, 3, 0.06, 'aids', 0.3], ['arcade', 9.4, 13.3, 0, 3, 0.05, 'silver'], ['arcade', 3.6, 8.4, 0, 3.6, 0.05, 'night'], ['arcade', 0.4, 3.2, 0, 3, 0.05, 'plainShut'],
    ['E', EB[3], EB[3] + 3.1, 0, 3, 0.05, 'pink'], ['E', EB[4], EB[4] + 3.1, 0, 3, 0.05, 'plainShut'], ['E', EB[5], EB[5] + 3.1, 0, 3, 0.05, 'violet'], ['E', EB[5], EB[5] + 0.62, 0.1, 2.2, 0.12, 'atm', 0.5], ['E', EB[5], EB[5] + 3.1, 3.08, 3.66, 0.18, 'travel', 0.1], ['E', EB[6], EB[6] + 3.1, 0, 3, 0.05, 'red'], ['E', EB[7], EB[7] + 3.1, 0, 3, 0.05, 'white'], ['E', EB[8], EB[8] + 3.1, 0, 3, 0.05, 'plainShut'],
    ['S', 17.07, 17.71, 0, 2.6, 0.05, 'post'], ['S', 12.52, 13.16, 0, 2.6, 0.05, 'post2'], ['S', 8.37, 9.01, 0, 2.6, 0.05, 'post'], ['S', 4.22, 4.86, 0, 2.6, 0.05, 'post2'], ['E', 0.02, 0.66, 0, 2.6, 0.05, 'post2'], ['S', 17.09, 17.69, 2.75, 3.15, 0.06, 'blue'], ['E', 32.45, 34.9, 0, 2.6, 0.05, 'plainShut'],
  ],
  pictures: fit('s0 s1 s2 s3 s4 charm aids', {
    pairOld: glazed(100, 90, 2, { blind: [0.4, 0] }), blinds: glazed(170, 100, 3, { frame: '#6d6a65', blind: [0.55, 0.3, 0.8], cloth: '#c9c5b8' }),
    ...Object.fromEntries(signs.map((t, k) => [`s${k}`, green(t, k === 4 ? 190 : 290)])), charm: green('ΙΑΤΡΙΚΑ ΕΙΔΗ', 270),
    aids: [300, 280, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, 0, h), r = dice(12); f.addColorStop(0, '#141a19'), f.addColorStop(1, '#333a37'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      for (const y of [0.3, 0.46, 0.62, 0.78]) { (g.fillStyle = '#6f7a78'), g.fillRect(78, h * y, 158, 2); for (let x = 80; x < 230; ) { const a = 5 + 9 * r(), b = 8 + 20 * r(); (g.fillStyle = ['#aeb6b4', '#6b8b9a', '#b9b2a4', '#38566f', '#8d8a80', '#a8574a'][Math.floor(6 * r())]), g.fillRect(x, h * y - b, a, b), (x += a + 2 + 6 * r()); } }
      // a wheeled chair and a pair of crutches, for the eye that looks for them
      (g.strokeStyle = '#98a2a3'), (g.lineWidth = 2.5), g.beginPath(), g.arc(44, h * 0.85, 26, 0, 7), g.moveTo(26, h * 0.6), g.lineTo(28, h * 0.76), g.lineTo(62, h * 0.76), g.lineTo(68, h * 0.95), g.moveTo(258, h * 0.42), g.lineTo(264, h * 0.97), g.moveTo(274, h * 0.42), g.lineTo(270, h * 0.97), g.stroke(), (g.fillStyle = '#22292c'), g.fillRect(28, h * 0.62, 32, h * 0.13);
      (g.fillStyle = '#c9a431'), g.fillRect(24, 14, 52, 38), (g.fillStyle = 'rgba(190,210,215,.12)'), g.beginPath(), g.moveTo(90, h), g.lineTo(170, 0), g.lineTo(230, 0), g.lineTo(150, h), g.fill();
    }],
    boxed: [300, 280, (g, w, h) => { ground(g, w, h, '#1a2120'); const r = dice(4); for (const y of [0.34, 0.47, 0.6, 0.73, 0.88]) { (g.fillStyle = '#4d5755'), g.fillRect(8, h * y, w - 16, 2); for (let x = 10; x < w - 24; ) { const a = 9 + 18 * r(), b = 12 + 14 * r(); (g.fillStyle = ['#b9bcb9', '#56798f', '#9fabae', '#b3ad9e', '#2a4a68'][Math.floor(5 * r())]), g.fillRect(x, h * y - b, a, b), (g.fillStyle = 'rgba(30,60,90,.4)'), g.fillRect(x + 2, h * y - b * 0.6, a * 0.6, 3), (x += a + 2 + 7 * r()); } } (g.fillStyle = '#b5b5a8'), g.fillRect(150, 24, 74, 26), (g.fillStyle = 'rgba(190,210,215,.1)'), g.beginPath(), g.moveTo(20, h), g.lineTo(110, 0), g.lineTo(150, 0), g.lineTo(60, h), g.fill(); }],
    pink: shut(300, 280, (g, w, h) => { piece(g, w, h, 23, '#c98aa8', '#6b2b45', 4, 0.45), tag(g, 40, 40, 200, 50, 8, '#8e8f92', 3); }, '#5c5a59', '#474544'),
    violet: shut(280, 260, (g, w, h) => { tag(g, 70, 50, 180, 60, 14, '#6d5a8f', 5), piece(g, w, h, 57, '#4a4356', '#8274a5', 3, 0.62); }, '#4f4c4d', '#3b393a'),
    red: shut(300, 280, (g, w, h) => piece(g, w, h, 91, '#a5252a', '#e6e3dc', 6, 0.62), '#575351', '#423f3d'),
    white: shut(300, 280, (g, w, h) => { piece(g, w, h, 37, '#ddd9d2', '#a5252a', 4, 0.6), tag(g, 30, 60, 220, 60, 28, '#8d2b30', 4); }, '#575351', '#423f3d'),
    silver: shut(360, 280, (g, w, h) => piece(g, w, h, 64, '#b9bbbb', '#1c1c1f', 5, 0.3), '#6f6d68', '#55534f'),
    plainShut: shut(200, 190, (g) => tag(g, 40, 90, 110, 40, 3, '#2a2a2c', 3), '#56524f', '#403d3b'),
    night: [240, 180, (g, w, h) => { ground(g, w, h, '#1d1d1f'), (g.fillStyle = '#b8b5ac'), g.fillRect(6, 0, w - 12, 26), slats(g, w * 0.94, 2, '#2c2c2f', '#1d1d1f'), (g.fillStyle = '#e9e4d0'), g.fillRect(150, 38, 40, 3), tag(g, 60, 120, 110, 30, 6, '#38383b', 3); }],
    atm: [62, 210, (g, w, h) => { ground(g, w, h, '#23252b'), (g.fillStyle = '#e0962a'), g.fillRect(0, 0, w, h * 0.22), says(g, 'ATM', w / 2, h * 0.11, w * 0.8, 'plain', 22, '#23252b'), (g.fillStyle = '#7d8a93'), g.fillRect(12, h * 0.34, w - 24, h * 0.16), (g.fillStyle = '#4a4d55'), g.fillRect(12, h * 0.56, w - 24, h * 0.1), (g.fillStyle = '#e0962a'), g.fillRect(0, h * 0.78, w, h * 0.09); }],
    travel: [300, 58, (g, w, h) => { ground(g, w, h, '#1c1d20'), (g.fillStyle = '#d9a02a'); for (const x of [28, 44, 60]) g.beginPath(), g.arc(x, 18, 6, 0, 7), g.fill(); (g.fillStyle = '#b9b6ab'); for (let x = 90; x < 280; x += 13) g.fillRect(x, 24, 9, 10); }],
    post: [64, 260, (g, w, h) => { ground(g, w, h, '#c8c3b8'), tag(g, 10, 20, 40, 40, 41, '#26262a', 2.5), tag(g, 6, 80, 50, 50, 7, '#33333a', 3), tag(g, 14, 150, 36, 60, 17, '#8f8b84', 2.5), tag(g, 8, 205, 46, 36, 29, '#26262a', 3); }],
    post2: [64, 260, (g, w, h) => { ground(g, w, h, '#c6c1b6'), tag(g, 8, 40, 46, 26, 55, '#1f2024', 5), tag(g, 8, 78, 48, 18, 66, '#2f86b8', 5), tag(g, 12, 130, 40, 44, 5, '#a8433f', 2.5), tag(g, 8, 190, 48, 50, 71, '#2c2c30', 3); }],
    blue: plate(60, 40, '#2a5da8', [['ΑΓΙΟΥ', 0.32, 'plain', 11, '#fff'], ['ΚΩΝΣΤΑΝΤΙΝΟΥ', 0.68, 'plain', 11, '#fff']]),
  }),
  street: [['clear', 'S', 9, 5, 10, 'tree'], ['clear', 'E', 9, 2.5, 9, 'tree'], ['clear', 'E', 25, 2.5, 9, 'tree'], ['kiosk', 'S', 9, 4.4, 2.8], ['mulberry', 'E', 15.6, 1.9, 0.7], ['mulberry', 'E', 26, 1.9, 0.55]],
  glows: [['E', EB[1] + 1.5, 1.3, 3, 1.8, 2, 2], ['E', EB[2] + 1.5, 1.3, 3, 1.8, 2, 2]],
};

const PLASTER = 0xb5a994, DIRTY = 0xc3b69c, GC = 4.4, HC = 3.05;
const ottika = (g, w, h) => {
  ground(g, w, h, '#cfcac1'); (g.strokeStyle = '#a92b2e'), (g.lineCap = 'round'), (g.lineWidth = h * 0.075), g.beginPath(), g.arc(w * 0.37, h * 0.4, h * 0.22, 0, 7), g.stroke();
  (g.fillStyle = '#a92b2e'), g.beginPath(), g.moveTo(w * 0.06, h * 0.56), g.quadraticCurveTo(w * 0.22, h * 0.06, w * 0.47, h * 0.09), g.lineTo(w * 0.47, h * 0.17), g.quadraticCurveTo(w * 0.24, h * 0.16, w * 0.06, h * 0.56), g.fill();
  says(g, 'ttika', w * 0.68, h * 0.3, w * 0.44, 'soft', h * 0.42, '#a92b2e'), range(11).forEach((k) => g.fillRect(w * (0.55 + k * 0.026), h * (0.58 + 0.03 * (k % 2)), w * 0.016, h * 0.1)), says(g, 'ΟΠΤΙΚΟΣ ΟΙΚΟΣ - ΦΑΚΟΙ ΕΠΑΦΗΣ', w * 0.52, h * 0.88, w * 0.86, 'plain', h * 0.11, '#4b4a48');
};
const tin = (g, w, h) => { ground(g, w, h, '#8e8f8d'); for (let x = 0; x < w; x += 8) (g.fillStyle = '#7a7b7a'), g.fillRect(x, 0, 3, h); };
const flats = {
  name: 'konstantinou-sokratous flats', at: AT, seed: 21993, levels: 9, gf: GC, fh: HC, back: 1, first: 1, paint: PLASTER, slab: [0.22, 0xb9ae9b], worn: 0.5, flats: { rail: 'bars', iron: 0x4b463f, cloth: false },
  ring: [[-24.7, 6.2, 1], [-5.9, 10, 1], [-8.3, 21.7, 2], [-27.1, 17.9, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, hotelE: { wall: 0, from: [12.5, 0.1], to: [12.5, 1.1] }, hotelW: { wall: 0, from: [12.72, 1.1], to: [12.72, 0.1] } },
  street: [['clear', 'N', 9.5, 4, 11, 'tree'], ['kiosk', 'N', 22, 4.4, 2.8]],
  storeys: { 0: [[1.5, 'blind', { tint: DIRTY }], [6.4, 'flats', { deep: 1.3 }], [12.3, 'blind'], [17.4, 'flats', { deep: 1.3 }], [19.18, 'blind']], 1: [[5.2, 'blind'], [10.5, 'flats', { deep: 1.3 }], [11.94, 'blind', { tint: DIRTY }]] },
  plain: [['N', 0, 5.7, -0.8, GC, 0, 0xcbbd9d], ['N', 5.7, null, -0.8, GC, 0, 0x6d655c], ['E', 6.4, null, -0.8, GC, 0, 0xcbbd9d], ['E', 0, 6.4, -0.8, GC, 0, 0x8a7d6e]],
  panes: [],
  boxes: [
    ['N', -1.2, 19.18, 4.18, 4.4, 0, 1.2, 0xa89c89], ['E', 0, 11.94, 4.18, 4.4, 0, 1.2, 0xa89c89],
    ['N', 0, 5.25, 2.82, 4.16, 0, 0.3, 0xcfcac1], ['E', 6.6, 12.24, 2.82, 4.16, 0, 0.3, 0xcfcac1], ['N', 4.35, 4.95, -0.7, 2.8, 0, 0.1, 0xc9b994],
    ['N', 9, 9.25, -0.6, 3.3, 0, 0.16, 0x9c8a6c], ['N', 11.25, 11.5, -0.6, 3.3, 0, 0.16, 0x9c8a6c], ['N', 9, 11.5, 3, 3.3, 0, 0.16, 0x9c8a6c], ['N', 8.9, 11.6, -0.6, 0.18, 0, 0.35, 0xa7977b],
    ...[[0, 0.35], [2.9, 3.3], [6, 6.4]].map(([a, z]) => ['E', a, z, -0.7, 4.1, 0, 0.14, 0x8a2622]), ['E', 0, 6.4, 3.2, 4.1, 0, 0.12, 0x8a2622],
    // the old hotel's upright sign
    ...range(5).map((k) => ['N', 12.5, 12.72, 10.5 + 1.5 * k, 11.5 + 1.5 * k, 0.1, 1.1, 0xc7c9cc]),
  ],
  boards: [
    ...range(7).flatMap((f) => [['N', 6.95, 7.75, 1], ['N', 8.7, 10.3, 2], ['N', 11.1, 11.9, 1], ['E', 0.7, 1.9, 2], ['E', 3.2, 4.4, 2]].map(([s, a, z, n], k) => [s, a, z, GC + 0.95 + f * HC, GC + 2.4 + f * HC, 0.04, n === 1 ? 'single' : (f + k) % 3 ? 'pairA' : 'pairB'])),
    ...[...'NOILI'].flatMap((c, k) => ['hotelE', 'hotelW'].map((s) => [s, 0.02, 0.98, 10.52 + 1.5 * k, 11.48 + 1.5 * k, 0.03, `hotel${c}`])),
    ['N', 0.02, 5.23, 2.84, 4.14, 0.32, 'ottika', 0.08], ['E', 6.62, 11.92, 2.84, 4.14, 0.32, 'ottika', 0.08],
    ['N', 0.95, 4.3, 0, 2.8, 0.05, 'reds'], ['N', 5.75, 8.7, 0, 2.7, 0.08, 'pale'], ['N', 5.9, 8.6, 2.85, 3.9, 0.06, 'lines', 0.08], ['N', 9.25, 11.25, 0.18, 3, 0.05, 'skull'], ['N', 12.4, 15.4, 0, 3.4, 0.05, 'down'], ['N', 15.9, 18.8, 0, 3.4, 0.05, 'down'],
    ['E', 7.4, 11, 0, 2.8, 0.05, 'greys'], ['E', 0.4, 2.85, 0, 3.15, 0.05, 'down'], ['E', 3.35, 5.95, 0, 3.15, 0.05, 'down'], ['N', 0.05, 0.9, 0.2, 2.6, 0.04, 'pier'], ['E', 11.05, 11.92, 0.2, 2.6, 0.04, 'pier'],
  ],
  pictures: fit('ottika lines reds', {
    single: glazed(50, 90, 1, { blind: 0.35, cloth: '#8d877c' }), pairA: glazed(100, 90, 2, { blind: [0, 0.3] }), pairB: glazed(100, 90, 2, { blind: 1, cloth: '#9a9184' }),
    ...Object.fromEntries([...'ILON'].map((c) => [`hotel${c}`, plate(80, 80, '#d5d7da', [[c, 0.54, 'plain', 66, '#2a55a5']])])),
    ottika: [540, 136, ottika],
    reds: [340, 280, (g, w, h) => { tin(g, w, h), piece(g, w, h * 0.62, 11, '#a51f24', '#e2dcd2', 3, 0.3), g.save(), g.translate(0, h * 0.42), piece(g, w, h * 0.56, 48, '#a51f24', '#e2dcd2', 6, 0.12), g.restore(); }],
    pale: [300, 270, (g, w, h) => { ground(g, w, h, '#92928f'), tag(g, 40, 30, 190, 40, 19, '#2a2a2c', 4), piece(g, w, h, 73, '#d5d3cc', '#26262a', 5, 0.32); }],
    greys: [360, 280, (g, w, h) => { tin(g, w, h), piece(g, w, h, 29, '#8a8c8e', '#1c1c1f', 4, 0.2), tag(g, 90, 20, 200, 40, 61, '#232327', 5); }],
    lines: [270, 104, (g, w, h) => { ground(g, w, h, '#26282b'), (g.fillStyle = '#1d3f73'), g.fillRect(70, h * 0.5, w - 70, h * 0.4), says(g, 'MINOAN LINES', 178, h * 0.28, 170, 'plain', 22, '#d9d6c8'), says(g, 'OLYMPIC', 170, h * 0.7, 160, 'plain', 26, '#e4e4e0'), (g.fillStyle = '#c98a3a'), g.beginPath(), g.arc(84, h * 0.28, 9, 0, 7), g.fill(); }],
    skull: shut(200, 282, (g, w, h) => { (g.strokeStyle = '#1f1f22'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.52, 58, 2.6, 6.9), g.stroke(), (g.fillStyle = '#1f1f22'); for (const x of [-24, 24]) g.beginPath(), g.ellipse(w / 2 + x, h * 0.56, 15, 12, 0, 0, 7), g.fill(); tag(g, 40, h * 0.72, 120, 30, 15, '#1f1f22', 4); }, '#a19d95', '#7e7a73'),
    down: shut(200, 220, (g) => tag(g, 30, 130, 130, 50, 24, '#8b8b86', 3), '#46423e', '#34312e'),
    pier: [80, 230, (g, w, h) => { ground(g, w, h, '#c6b897'), tag(g, 10, 30, 56, 26, 9, '#2c5a6b', 3), tag(g, 14, 90, 50, 40, 33, '#26262a', 4), tag(g, 10, 150, 60, 46, 77, '#1f1f22', 4); }],
  }),
};

const MARBLE = 0xd3d1ca, GD = 5, HD = 3.6, NC = [3, 7.55, 12.1, 16.65, 21.2], WC = [3.3, 7.8, 12.3], PIL = 0xdad8d1;
const stone = (seed, w, h, more) => [w, h, (g) => { const r = dice(seed); ground(g, w, h, '#a99a80'); for (let y = 0, q = 0; y < h; y += 17, q++) for (let x = q % 2 ? -18 : 0; x < w; x += 36) (g.fillStyle = `rgb(${158 + 26 * r()},${143 + 24 * r()},${118 + 22 * r()})`), g.fillRect(x + 1.5, y + 1.5, 33, 14); more?.(g, w, h); }];
const people = (g, x, h, k) => { (g.fillStyle = '#8d8792'), g.beginPath(), g.arc(x, h * 0.2, h * 0.06, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - h * 0.1, h * 0.3), g.lineTo(x + h * 0.1, h * 0.3), g.lineTo(x + h * (k ? 0.13 : 0.06), h * 0.62), g.lineTo(x + h * 0.03, h * 0.9), g.lineTo(x - h * 0.03, h * 0.9), g.lineTo(x - h * (k ? 0.13 : 0.06), h * 0.62), g.fill(); };
const sides = [['N', 24.12, NC], ['W', 15.87, WC]], eachSide = (f) => sides.flatMap(([s, l, c]) => f(s, l, c));
const old = {
  name: 'konstantinou-sokratous old', at: AT, seed: 15486, levels: 6, gf: GD, fh: HD, back: 1, first: 9, paint: MARBLE, worn: 0.45,
  ring: [[-0.2, 27.4, 1], [2.7, 11.8, 1], [26.3, 16.8, 0], [23.3, 31.3, 0], [17.8, 30.2, 2], [18.1, 28.4, 2], [8.1, 26.3, 2], [7.5, 29, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  street: [['clear', 'N', 12, 4, 13, 'tree'], ['plane', 'N', 8.9, 3.8, 0.8]],
  storeys: { 0: [[15.87, 'blind']], 1: [[24.12, 'blind']] },
  plain: [['N', 0, 14, -0.8, GD, 0, 0x9d9a93], ['N', 14, null, -0.8, GD, 0, 0xaa9b81], ['W', 0, null, -0.8, GD, 0, 0xaa9b81]],
  panes: [
    ['N', 15.4, 18.7, 0.3, 3.2, 0.04, BIG, CLOTHES, 1], ['N', 20.5, 23.2, 0, 3.2, 0.04, BIG, CLOTHES, 1], ['W', 2, 5.5, 0.3, 3.2, 0.04, BIG, CLOTHES, 1], ['W', 6.6, 10, 0.3, 3.2, 0.04, BIG, CLOTHES, 1], ['W', 11.1, 14.6, 0.3, 3.2, 0.04, BIG, CLOTHES, 1],
  ],
  boxes: [
    ...eachSide((s, l, c) => [
      [s, 0, l, GD - 0.55, GD - 0.25, 0, 0.35, 0xc4c0b6], [s, 0, l, GD + 4 * HD - 0.75, GD + 4 * HD - 0.4, 0, 0.35, PIL], [s, 0, l, GD + 4 * HD - 0.4, GD + 4 * HD - 0.1, 0, 0.6, PIL], [s, 0, l, GD + 4 * HD - 0.1, GD + 4 * HD + 0.35, 0, 0.95, 0xc6c2b8],
      ...range(3).flatMap((f) => c.map((u) => [s, u - 1, u + 1, GD + 0.35 + f * HD, GD + 0.52 + f * HD, 0, 0.22, 0xb9b5ab])),
      // small balconies of the last row, each on its slab
      ...c.map((u) => [s, u - 1.3, u + 1.3, GD + 3 * HD - 0.1, GD + 3 * HD + 0.1, 0, 0.75, 0xc9c5bb]),
      // flat pillars between the windows, with their heads
      ...c.slice(1).map((u, k) => (u + c[k]) / 2).concat(0.55, l - 0.55).flatMap((u) => [[s, u - 0.5, u + 0.5, GD, GD + 4 * HD - 1.35, 0, 0.13, PIL], [s, u - 0.62, u + 0.62, GD + 4 * HD - 1.35, GD + 4 * HD - 0.75, 0, 0.24, 0xc8c4b9]]),
    ]),
    ['N', 10.7, 11.3, -0.7, 3.6, 0, 0.28, 0xc8bca6], ['N', 13.5, 14.1, -0.7, 3.6, 0, 0.28, 0xc8bca6], ['N', 10.7, 14.1, 3.25, 3.75, 0, 0.28, 0xc8bca6], ['N', 10.4, 14.4, 3.75, 3.95, 0, 0.5, 0xc8bca6],
    ['N', 14.45, 24.52, 3.4, 4.4, 0, 0.4, 0xd5d4d0], ['W', 0, 15.6, 3.4, 4.4, 0, 0.4, 0xd5d4d0],
    ['N', 15.2, 15.4, -0.6, 3.4, 0, 0.12, 0xa4957a], ['N', 18.7, 18.9, -0.6, 3.4, 0, 0.12, 0xa4957a], ['N', 20.3, 20.5, -0.6, 3.4, 0, 0.12, 0xa4957a], ['N', 23.2, 23.4, -0.6, 3.4, 0, 0.12, 0xa4957a],
    ['N', 9.6, 10.4, -0.4, 1.35, 0.6, 1.1, 0x2d4a3b], ['N', 14.5, 15.1, -0.4, 1.3, 0.6, 1, 0x2d4a3b], ['N', 19.2, 20.2, -0.4, 1.3, 0.6, 1, 0x2d4a3b],
  ],
  rails: eachSide((s, l, c) => c.map((u) => [s, u - 1.28, u + 1.28, GD + 3 * HD + 0.1, 0.85, 0.72, 'ornate', 0xd9d6cc])),
  boards: [
    // most of the windows upstairs stay behind their rolled-down shutters
    ...eachSide((s, l, c) => range(4).flatMap((f) => c.map((u, k) => [s, u - 0.95, u + 0.95, GD + (f === 3 ? 0.15 : 0.55) + f * HD, GD + 2.6 + f * HD, 0.05, (k * 3 + f * 5 + (s === 'W' ? 1 : 0)) % 7 > 2 ? 'roll' : 'casement']))),
    ...[2.9, 7.5, 12, 16.4, 20.9].map((u) => ['N', u - 1.6, u + 1.6, GD - 0.24, GD + 0.32, 0.16, 'balusters']),
    ['N', 14.5, 17.85, 3.42, 4.38, 0.42, 'mille', 0.12], ['N', 17.85, 21.2, 3.42, 4.38, 0.42, 'names', 0.12], ['N', 21.2, 24.5, 3.42, 4.38, 0.42, 'mille', 0.12], ...range(4).map((k) => ['W', 0.05 + k * 3.85, 3.9 + k * 3.85, 3.42, 4.38, 0.42, k % 2 ? 'names' : 'mille', 0.12]),
    ['N', 11.32, 13.48, 0, 3.22, 0.06, 'door', 0.08], ['N', 10.2, 10.6, 1.2, 3.1, 0.3, 'flag', 0.15], ['N', 5.9, 9.5, 0, 3.2, 0.05, 'loops'], ['N', 1.6, 5.2, 0, 3.2, 0.05, 'bare'],
    ['N', 15.42, 18.68, 0.32, 3.2, 0.06, 'clothes', 0.05], ['N', 20.5, 21.7, 0, 2.3, 0.08, 'gate'], ['N', 21.7, 23.2, 0, 2.3, 0.08, 'banner'], ['W', 2, 5.5, 0.3, 3.2, 0.06, 'clothes2', 0.05], ['W', 6.6, 10, 0.3, 3.2, 0.06, 'dim'], ['W', 11.1, 14.6, 0.3, 3.2, 0.06, 'dim'],
    ['N', 18.95, 20.25, 0, 3.35, 0.05, 'wall1'], ['N', 14.15, 15.15, 0, 3.35, 0.05, 'wall2'], ['N', 23.45, 24.1, 0, 3.35, 0.05, 'wall2'], ['W', 0.05, 1.8, 0, 3.35, 0.05, 'wall1'], ['W', 5.6, 6.5, 0, 3.35, 0.05, 'wall2'], ['W', 10.1, 11, 0, 3.35, 0.05, 'wall2'],
  ],
  pictures: fit('mille names door clothes clothes2', {
    casement: glazed(100, 110, 2, { frame: '#8a8174', glass: '#1c2536', bar: 0.36, blind: 0.12, cloth: '#3a3632' }), roll: [90, 100, (g, w, h) => { slats(g, w, h, '#6f6963', '#5a554f', 6); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(15,14,13,.75)'), f.addColorStop(0.22, 'rgba(15,14,13,.1)'), f.addColorStop(1, 'rgba(15,14,13,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(15,14,13,.55)'), g.fillRect(0, 0, 6, h); }],
    balusters: [200, 36, (g, w, h) => { ground(g, w, h, '#3a3a3a'); for (let x = 2; x < w; x += 15) (g.fillStyle = '#c9c5bb'), g.beginPath(), g.ellipse(x + 5, h * 0.62, 5, h * 0.36, 0, 0, 7), g.fill(), g.fillRect(x + 1.5, 0, 7, h * 0.4); }],
    mille: [360, 104, (g, w, h) => { ground(g, w, h, '#dddcd9'), people(g, w * 0.44, h * 0.9, 0), people(g, w * 0.55, h * 0.9, 1), says(g, 'MILLESIME', w * 0.5, h * 0.55, w * 0.42, 'fat', 34, '#3c3548'), says(g, 'OUTLET VINTAGE', w * 0.5, h * 0.86, w * 0.42, 'tech', 14, '#5b5663'); (g.fillStyle = '#4b4754'), g.fillRect(w * 0.2, h * 0.15, w * 0.2, 2), g.fillRect(w * 0.62, h * 0.15, w * 0.34, 2), g.fillRect(6, h * 0.84, 84, 12), says(g, 'Πώληση:', 34, h * 0.16, 56, 'plain', 12, '#3c3548'); ['ΕΠΩΝΥΜΑ', 'ΡΟΥΧΑ', 'ΑΝΔΡΙΚΑ', 'ΓΥΝΑΙΚΕΙΑ'].forEach((t, k) => says(g, t, w * 0.89, h * (0.5 + k * 0.12), 60, 'plain', 11, '#3c3548')); }],
    names: [360, 104, (g, w, h) => { ground(g, w, h, '#dddcd9'), people(g, w * 0.09, h, 0), people(g, w * 0.9, h, 1), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w * 0.5, h * 0.24, w * 0.6, 'plain', 24, '#3c3548'), says(g, 'ΑΝΔΡΙΚΑ-ΓΥΝΑΙΚΕΙΑ', w * 0.5, h * 0.46, w * 0.56, 'plain', 19, '#3c3548'), says(g, 'OUTLET VINTAGE', w * 0.5, h * 0.72, w * 0.58, 'tech', 19, '#5b5663'), says(g, 'EST 1997', w * 0.5, h * 0.9, 70, 'plain', 11, '#5b5663'); }],
    door: [216, 322, (g, w, h) => { ground(g, w, h, '#1b1c1d'); (g.strokeStyle = '#3a3a38'), (g.lineWidth = 2); for (let x = 8; x < w; x += 25) for (let y = 74; y < h; y += 25) g.strokeRect(x, y, 22, 22); (g.fillStyle = '#0e0e0f'), g.fillRect(w / 2 - 2, 70, 4, h); for (const x of [0.29, 0.71]) [...'ΤΕΒΕ'].forEach((c, k) => says(g, c, w * x, h * (0.42 + k * 0.11), 30, 'plain', 21, '#b9964f')); (g.fillStyle = '#eceae4'), g.fillRect(w * 0.12, 8, w * 0.76, 52); for (const [x, y, c] of [[-9, -5, '#d2452f'], [0, -11, '#e08a2f'], [9, -5, '#6a3f8f'], [9, 6, '#2f6fb0'], [0, 11, '#2a9ab8'], [-9, 6, '#a33a6b']]) (g.fillStyle = c), g.beginPath(), g.arc(56 + x, 34 + y, 7.5, 0, 7), g.fill(); says(g, 'ΕΦΚΑ', 130, 35, 100, 'plain', 32, '#2f4a78'); }],
    flag: [40, 190, (g, w, h) => { ground(g, w, h, '#e2e1dc'), (g.fillStyle = '#d2452f'), g.fillRect(12, 16, 9, 20), (g.fillStyle = '#2f6fb0'), g.fillRect(20, 20, 9, 20); [...'ΕΦΚΑ'].forEach((c, k) => says(g, c, w / 2, 72 + k * 28, w, 'plain', 22, '#2f4a78')); }],
    loops: shut(350, 310, (g, w, h) => { (g.strokeStyle = '#c4c4bf'), (g.lineWidth = 4); for (const [x, y, a] of [[0.2, 0.76, 34], [0.38, 0.7, 44], [0.58, 0.68, 50], [0.77, 0.74, 42], [0.88, 0.8, 30]]) g.beginPath(), g.ellipse(w * x, h * y, a, a * 1.15, 0.2, 0, 7), g.stroke(); tag(g, 250, 90, 80, 30, 21, '#b0b0ab', 3); }, '#2f2e2e', '#232222'),
    bare: shut(240, 210, (g) => tag(g, 40, 130, 110, 40, 65, '#4f9a94', 4), '#3a3837', '#2b2a29'),
    clothes: [330, 290, (g, w, h) => { ground(g, w, h, '#22252a'), (g.fillStyle = 'rgba(180,200,210,.12)'), g.beginPath(), g.moveTo(40, h), g.lineTo(120, 0), g.lineTo(190, 0), g.lineTo(110, h), g.fill(), says(g, 'Επώνυμα ρούχα', w * 0.48, h * 0.34, w * 0.7, 'tight', 32, '#d9dadb'), says(g, 'ανδρικά γυναικεία', w * 0.48, h * 0.46, w * 0.62, 'tight', 26, '#d9dadb'); g.save(), g.translate(0, h * 0.5), piece(g, w, h * 0.5, 87, '#9a86b8', '#e6e2ec', 6, 0.15), g.restore(); }],
    clothes2: [330, 280, (g, w, h) => { ground(g, w, h, '#22252a'), (g.fillStyle = '#8b7a63'), g.fillRect(0, h * 0.26, w, 6), says(g, 'Επώνυμα ρούχα', w * 0.5, h * 0.42, w * 0.7, 'tight', 32, '#c3c4c5'), says(g, 'ανδρικά γυναικεία', w * 0.5, h * 0.54, w * 0.62, 'tight', 26, '#c3c4c5'), tag(g, 60, h * 0.68, 200, 60, 44, '#a8a9ab', 5); }],
    dim: [240, 200, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a4f4e'), f.addColorStop(1, '#1f2122'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#8b7a63'), g.fillRect(0, h * 0.26, w, 5), tag(g, 50, 110, 130, 50, 52, '#9b9c9e', 4); }],
    gate: [130, 230, (g, w, h) => { ground(g, w, h, '#15181a'); for (let x = 0; x < w; x += 12) (g.fillStyle = '#2f3836'), g.fillRect(x, 0, 4, h); tag(g, 18, 50, 90, 60, 35, '#c4c6c6', 5), tag(g, 14, 130, 100, 50, 81, '#c4c6c6', 5); }],
    banner: [160, 230, (g, w, h) => { ground(g, w, h, '#c3c5c8'), (g.fillStyle = 'rgba(90,95,105,.25)'), g.fillRect(0, h * 0.5, w, 3), tag(g, 14, 26, 130, 50, 13, '#c0342c', 7), (g.fillStyle = '#3f62b0'), g.beginPath(), g.ellipse(72, 138, 42, 34, 0.4, 0, 7), g.fill(), (g.fillStyle = '#c3c5c8'), g.beginPath(), g.arc(66, 134, 11, 0, 7), g.fill(), tag(g, 30, 178, 100, 30, 59, '#2f8f96', 5); }],
    wall1: stone(3, 140, 330, (g) => { tag(g, 24, 80, 90, 40, 27, '#34332f', 4), tag(g, 16, 170, 100, 34, 46, '#3f7a52', 4), tag(g, 26, 230, 80, 30, 62, '#3f7a52', 3); }), wall2: stone(8, 100, 330, (g) => { tag(g, 12, 100, 74, 60, 38, '#2b2b2b', 4), tag(g, 14, 190, 70, 40, 92, '#2b2b2b', 4); }),
  }),
};

const LIME = 0xe4e1da, SOOT = 0x8f8b84;
const louvres = (seed) => [72, 330, (g, w, h) => { ground(g, w, h, '#4d4a46'); const r = dice(seed); for (let y = 3; y < h; y += 12) for (const x of [3, w / 2 + 3]) (g.fillStyle = ['#8f8a80', '#6b6d6e', '#a39d90', '#5c574f', '#777d80'][Math.floor(5 * r())]), g.fillRect(x, y, w / 2 - 6, 9); (g.fillStyle = '#d9d6ce'), g.fillRect(w / 2 - 3, 0, 6, h); }];
const upright = [64, 380, (g, w, h) => { ground(g, w, h, '#b9b1a2'); [...'ΣΤΑΡ'].forEach((c, k) => says(g, c, w / 2, h * (0.14 + 0.24 * k), w * 0.84, 'plain', 84, '#a5301f')); }];
const cinema = {
  name: 'konstantinou-sokratous cinema', at: AT, seed: 21613, levels: 5, gf: 5.3, fh: 3.32, back: 0, first: 9, paint: LIME, worn: 0.4,
  ring: [[-21.4, -17.7, 1], [-35.8, -20.5, 0], [-29.1, -54.7, 2], [-25.1, -54, 2], [-24.8, -55.1, 2], [-14.4, -53.1, 0]],
  frames: { S: { wall: 0 }, east: { wall: 0, from: [14.42, 1.3], to: [14.42, 0.1] }, west: { wall: 0, from: [14.18, 0.1], to: [14.18, 1.3] } },
  storeys: { 0: [[14.67, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.3, 0, SOOT]],
  panes: [],
  boxes: [
    // the canopy of the closed cinema, and the raised middle of its front
    ['S', 0, 14.67, 4.65, 5.2, 0, 2, 0xa9a69f], ['S', 0, 14.67, 5.2, 5.34, 0, 2.12, 0x77756f],
    ['S', 4.3, 11.8, 5.34, 20.7, 0, 0.3, LIME], ['S', 4.3, 11.8, 18.5, 20.7, -4, 0, LIME], ['S', 4.15, 11.95, 20.7, 20.95, -4.1, 0.45, 0xbdbab2],
    ['S', 0, 4.15, 18.5, 18.75, -0.4, 0.3, 0xbdbab2], ['S', 11.95, 14.67, 18.5, 18.75, -0.4, 0.3, 0xbdbab2],
    ['S', 5.9, 6.05, 5.6, 17.4, 0.3, 0.42, 0xc9c6be], ['S', 9.65, 9.8, 5.6, 17.4, 0.3, 0.42, 0xc9c6be], ['S', 5.9, 9.8, 17.4, 17.6, 0.3, 0.45, 0xaeaba3],
    ['S', 14.2, 14.4, 7.6, 15.6, 0.1, 1.3, 0xa29a8b],
  ],
  boards: [['S', 0.02, 14.65, 0, 3.4, 0.05, 'foyer'], ['S', 1.1, 3.4, 5.8, 16.5, 0.05, 'slatsA'], ['S', 12, 13.9, 5.8, 16.5, 0.05, 'slatsB'], ['S', 4.6, 11.4, 5.4, 6.9, 0.32, 'sprayedOver'], ['east', 0.02, 1.18, 7.7, 15.5, 0.03, 'upright'], ['west', 0.02, 1.18, 7.7, 15.5, 0.03, 'upright']],
  pictures: {
    slatsA: louvres(5), slatsB: louvres(9), upright,
    sprayedOver: [260, 58, (g, w, h) => { ground(g, w, h, '#e4e1da'), sprayed(g, 14, 12, w - 28, h - 22, 34, 6, [['#6f8794', 8], ['#e4e1da', 4]]); }],
    foyer: [640, 149, (g, w, h) => {
      const m = w / 14.63; ground(g, w, h, '#1b1918');
      for (let k = 0; k < 5; k++) (g.fillStyle = '#7d1626'), g.fillRect((5.35 + 0.76 * k) * m, h * 0.2, 0.5 * m, h * 0.58);
      (g.strokeStyle = 'rgba(150,145,135,.3)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, h * 0.3), g.lineTo(x + h * 0.7, h), g.moveTo(x + h * 0.7, h * 0.3), g.lineTo(x, h); g.stroke();
      for (const [a, b] of [[0, 0.2], [2.8, 4.75], [9.4, 11.5], [14.1, 14.63]]) (g.fillStyle = '#b9a48b'), g.fillRect(a * m, 0, (b - a) * m, h);
      (g.fillStyle = '#4a4038'), g.fillRect(3.75 * m, h * 0.3, 0.7 * m, h * 0.33), (g.fillStyle = '#a9742c'), g.fillRect(9.7 * m, h * 0.36, 0.7 * m, h * 0.28);
      tag(g, 2.95 * m, 8, 1.6 * m, 20, 12, '#26262a', 3), tag(g, 3 * m, 104, 1.5 * m, 30, 43, '#26262a', 4), tag(g, 9.6 * m, 106, 1.7 * m, 32, 52, '#a3242c', 4), tag(g, 10.5 * m, 34, 0.9 * m, 18, 16, '#a3242c', 2);
      (g.fillStyle = '#8d877d'), g.fillRect(0, h * 0.95, w, h * 0.05);
    }],
  },
  // two pines stand here; the map has planes
  street: [['clear', 'S', 5.5, 7.4, 8, 'tree'], ['pine', 'S', 14.1, 5, 1.3], ['pine', 'S', -2, 5, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 3241: coffee, 5833: offices, 21613: cinema }, '15_23': { 21993: flats, 15486: old } };
