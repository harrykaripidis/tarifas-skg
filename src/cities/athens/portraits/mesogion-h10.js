// Μεσογείων with Βλαχάκη, the office block with the Lidl panels. Measured on Mapillary 692994798421047, 3162535890729554 and 2051355941690957 (April 2022).
// Shops and lilac panels stand 1 m behind the bands above and are cut off more widely at the corner: hence the frames L, C and S. The glass tower stands back on the roof, so it is made of boxes.
import { BIG, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [3729, -2114];
const LILAC = '#a99ad2', NIGHT = '#34343b', TEAL = '#a9cfd0';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grid = (g, w, h, xs, ys, col, thick) => { g.fillStyle = col; for (const x of xs) g.fillRect(w * x - thick / 2, 0, thick, h); for (const y of ys) g.fillRect(0, h * y - thick / 2, w, thick); };
const even = (n) => Array.from({ length: n + 1 }, (_, k) => k / n);

const lilac = (cols, rows) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a196bd'), f.addColorStop(0.5, LILAC), f.addColorStop(1, '#9486c6'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  grid(g, w, h, even(cols), rows, '#d5d0df', 3);
};
/** Blue mirror glass: every pane a little different, a few dark ones standing open. */
const glass = (cols, rows, seed, base = [92, 126, 165]) => (g, w, h) => {
  const r = dice(seed), a = w / cols, b = h / rows; ground(g, w, h, '#26364c');
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const d = r() * 22 - 11 + 34 * (1 - y / rows) - 12, open = r() < 0.06;
    (g.fillStyle = open ? '#2b3b52' : `rgb(${base.map((c) => Math.round(c + d)).join()})`), g.fillRect(x * a + 1.5, y * b + (y % 2 ? 1 : 2.5), a - 3, b - 3);
  }
};
function badge(g, x, y, s) {
  (g.fillStyle = '#1b56a8'), g.fillRect(x - s / 2, y - s / 2, s, s), (g.fillStyle = '#d8232a'), g.beginPath(), g.arc(x, y, s * 0.46, 0, 7), g.fill();
  (g.fillStyle = '#f7dd1d'), g.beginPath(), g.arc(x, y, s * 0.42, 0, 7), g.fill();
  says(g, 'L', x - s * 0.27, y, s * 0.25, 'plain', s * 0.3, '#1b56a8', 900), says(g, 'D', x + s * 0.09, y, s * 0.25, 'plain', s * 0.3, '#1b56a8', 900), says(g, 'L', x + s * 0.3, y, s * 0.25, 'plain', s * 0.3, '#1b56a8', 900);
  g.save(), g.translate(x - s * 0.1, y), g.rotate(0.3), (g.fillStyle = '#d8232a'), g.fillRect(-s * 0.035, -s * 0.06, s * 0.07, s * 0.18), g.beginPath(), g.arc(0, -s * 0.12, s * 0.045, 0, 7), g.fill(), g.restore();
}
function lidl(g, w, h) {
  ground(g, w, h, '#e8ebee'), (g.fillStyle = '#1b56a8'), g.fillRect(6, 6, w - 12, w - 12), badge(g, w / 2, w / 2, w * 0.92);
  (g.fillStyle = '#2f9bd0'), g.fillRect(6, w, w - 12, h - w - 6); g.fillStyle = '#eef3f7'; for (let k = 0; k < 4; k++) g.fillRect(12, w + 6 + k * 11, w * 0.42, 5);
  says(g, 'Ελλάς', w * 0.72, (w + h) / 2 - 3, w * 0.42, 'brush', (h - w) * 0.62, '#f4f8fa');
}
const heading = (g, x, y, wide, tall, words) => {
  badge(g, x, y + tall * 0.24, tall * 0.34);
  words.forEach((t, k) => says(g, t, x, y + tall * (0.62 + 0.2 * k), wide * 0.72, 'slab', tall * 0.17, '#d9d9d6'));
  (g.strokeStyle = '#b9b9b6'), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(x - wide * 0.4, y + tall * 0.52), g.lineTo(x - wide * 0.4, y + tall * 0.74), g.moveTo(x + wide * 0.4, y + tall * 0.52), g.lineTo(x + wide * 0.4, y + tall * 0.74), g.moveTo(x - wide * 0.2, y + tall * 0.9), g.lineTo(x + wide * 0.2, y + tall * 0.9), g.stroke();
};
function fish(g, x, y, a, b) {
  for (let k = 0; k < 4; k++) { const c = x + a * (0.16 + 0.23 * k); (g.fillStyle = '#5d6c76'), g.beginPath(), g.ellipse(c, y + b * 0.36, a * 0.085, b * 0.42, 0.08, 0, 7), g.fill(), (g.fillStyle = '#9fb0b8'), g.beginPath(), g.ellipse(c + a * 0.03, y + b * 0.36, a * 0.035, b * 0.36, 0.08, 0, 7), g.fill(), (g.fillStyle = '#5d6c76'), g.beginPath(), g.moveTo(c, y + b * 0.7), g.lineTo(c - a * 0.07, y + b * 0.95), g.lineTo(c + a * 0.06, y + b * 0.95), g.fill(); }
}
function meat(g, x, y, a, b) {
  for (let k = 0; k < 6; k++) { const c = x + a * (0.18 + 0.3 * (k % 3) + (k > 2 ? 0.06 : 0)), d = y + b * (k > 2 ? 0.72 : 0.3); (g.strokeStyle = '#e8d9cc'), (g.lineWidth = 4), g.beginPath(), g.moveTo(c, d), g.lineTo(c - a * 0.08, d - b * 0.17), g.stroke(), (g.fillStyle = '#9d2d3a'), g.beginPath(), g.ellipse(c, d, a * 0.07, b * 0.12, 0.6, 0, 7), g.fill(), (g.fillStyle = '#d98f92'), g.beginPath(), g.ellipse(c + a * 0.03, d + b * 0.05, a * 0.03, b * 0.025, 0.6, 0, 7), g.fill(); }
}
function four(g, w, h) {
  const a = w / 4, m = h * 0.48; ground(g, w, h, NIGHT), (g.fillStyle = '#b9c6ca'), g.fillRect(0, m, a * 3, h - m);
  [['ΤΟ ΙΧΘΥΟΠΩΛΕΙΟ ΜΑΣ'], ['ΤΟ ΚΡΕΟΠΩΛΕΙΟ ΜΑΣ'], ['ΠΡΟΣΩΠΙΚΗ', 'ΦΡΟΝΤΙΔΑ'], ['Κάθε μέρα αξίζει!']].forEach((t, k) => heading(g, a * (k + 0.5), 0, a, m, t));
  fish(g, 0, m, a, h - m), meat(g, a, m, a, h - m);
  (g.fillStyle = '#8f4a62'), g.beginPath(), g.arc(a * 2.36, m * 1.55, m * 0.42, 0, 7), g.fill(), (g.fillStyle = '#b8738a'), g.beginPath(), g.arc(a * 2.36, m * 1.55, m * 0.33, 0, 7), g.fill(), (g.fillStyle = '#d7a3a8'), g.fillRect(a * 2.72, m * 1.4, a * 0.17, m * 0.45);
  grid(g, w, h, even(4), [0, 0.48, 1], '#dcdadf', 3);
}
function bend(g, w, h) {
  const a = w / 2, y1 = h * 0.38, y2 = h * 0.78; lilac(2, [])(g, w, h), (g.fillStyle = NIGHT), g.fillRect(0, 0, w, y1), (g.fillStyle = '#c3cdc6'), g.fillRect(0, y1, w, y2 - y1);
  heading(g, a * 0.5, 0, a, y1, ['Ο ΦΟΥΡΝΟΣ ΜΑΣ']), heading(g, a * 1.5, 0, a, y1, ['ΤΟ ΜΑΝΑΒΙΚΟ ΜΑΣ']);
  for (const [x, y, l, t] of [[0.2, 0.3, 0.2, -0.5], [0.72, 0.3, 0.18, 0.5], [0.45, 0.72, 0.28, 0.05], [0.86, 0.66, 0.14, 0.7]]) (g.fillStyle = '#a4602f'), g.beginPath(), g.ellipse(a * x, y1 + (y2 - y1) * y, a * l, h * 0.05, t, 0, 7), g.fill(), (g.fillStyle = '#cf9559'), g.beginPath(), g.ellipse(a * x, y1 + (y2 - y1) * y - 3, a * l * 0.75, h * 0.02, t, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) (g.fillStyle = '#c02a2c'), g.beginPath(), g.arc(a * (1.1 + 0.08 * (k % 3)), y1 + (y2 - y1) * (0.3 + 0.2 * Math.floor(k / 3)), h * 0.026, 0, 7), g.fill();
  for (const [x, c, t] of [[1.42, '#4e8a3a', -0.5], [1.62, '#3b2a48', 0.15], [1.78, '#33233f', -0.1], [1.9, '#4e8a3a', 0.2]]) (g.fillStyle = c), g.beginPath(), g.ellipse(a * x, y1 + (y2 - y1) * 0.5, a * 0.055, (y2 - y1) * 0.38, t, 0, 7), g.fill();
  grid(g, w, h, even(2), [0, 0.38, 0.78, 1], '#dcdadf', 3);
}
function side(g, w, h) {
  ground(g, w, h, '#40395c'); const a = w / 2; (g.fillStyle = NIGHT), g.fillRect(0, 0, w, h * 0.38), (g.fillStyle = '#77787c'), g.fillRect(a, h * 0.38, a, h * 0.4), (g.fillStyle = '#4b4b50'), g.fillRect(0, h * 0.38, a, h * 0.4);
  heading(g, a * 0.5, 0, a, h * 0.38, ['Κάθε μέρα αξίζει!']), heading(g, a * 1.5, 0, a, h * 0.38, ['ΤΟ ΙΧΘΥΟΠΩΛΕΙΟ ΜΑΣ']), fish(g, a, h * 0.38, a, h * 0.4);
  grid(g, w, h, even(2), [0, 0.38, 0.78, 1], '#8d889c', 3);
}
const ktm = (at) => (g, w, h) => { ground(g, w, h, '#e4572a'), (g.fillStyle = 'rgba(255,255,255,.14)'), g.fillRect(0, 0, w, h * 0.2); g.save(), g.translate(w * at, h * 0.54), g.transform(1, 0, -0.25, 1, 0, 0), says(g, 'KTM', 0, 0, h * 2.6, 'plain', h * 0.68, '#17181a', 900), g.restore(); };
function race(g, w, h) { ground(g, w, h, TEAL), says(g, 'READY', w * 0.5, h * 0.14, w * 0.86, 'plain', h * 0.13, '#23282b', 800), says(g, 'TO', w * 0.27, h * 0.29, w * 0.5, 'plain', h * 0.13, '#23282b', 800), says(g, '»', w * 0.62, h * 0.28, w * 0.3, 'plain', h * 0.17, '#d9562c', 800), (g.fillStyle = '#c8452f'), g.fillRect(w * 0.08, h * 0.62, w * 0.24, h * 0.14); }
function roundel(g, w, h) {
  ground(g, w, h, TEAL); const x = w / 2, y = h * 0.16, r = w * 0.33; (g.fillStyle = '#23313f'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); (g.fillStyle = '#eef2f4'), g.beginPath(), g.arc(x, y, r * 0.64, 0, 7), g.fill();
  g.fillStyle = '#3b84bd'; for (const t of [Math.PI, 0]) g.beginPath(), g.moveTo(x, y), g.arc(x, y, r * 0.6, t, t + Math.PI / 2), g.fill();
}
function rover(g, w, h) {
  ground(g, w, h, '#e6e8e8'), (g.strokeStyle = '#3c4246'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.06, h * 0.55), g.quadraticCurveTo(w * 0.16, h * 0.2, w * 0.3, h * 0.4), g.stroke();
  (g.fillStyle = '#27493a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.48, w * 0.11, h * 0.26, 0, 0, 7), g.fill(), (g.fillStyle = '#dfe5e0'), g.fillRect(w * 0.43, h * 0.38, w * 0.14, 4), g.fillRect(w * 0.44, h * 0.54, w * 0.13, 4);
  says(g, 'Specialized', w * 0.82, h * 0.36, w * 0.3, 'plain', h * 0.24, '#2c3135'), says(g, 'Repairer', w * 0.79, h * 0.64, w * 0.24, 'plain', h * 0.24, '#2c3135');
}
function mesh(g, w, h) { ground(g, w, h, '#8f979c'); g.fillStyle = '#5f676c'; for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); }

// Only three storeys are the game's: those that stand back would fill the whole plot, and the tower is much narrower than that.
const BAND = 0xcbccc8, WHITE = 0xd3d6d6, STEEL = 0x8d9499, TOWER = 0x4d678a, CORE = 0xd6cbc4;
const bands = (front, a, z, end, name) => ({
  boxes: [[front, a, z, 9.2, 10.7, 0, 0.35, BAND], [front, a, z, 12.3, 13.8, 0, 0.35, BAND]],
  boards: [[front, 0.05, end - 0.05, 10.7, 12.3, 0.04, name], [front, 0.05, end - 0.05, 13.8, 15.35, 0.04, name]],
});
const all = [bands('N', -0.17, 28.2, 28.2, 'row'), bands('K', -0.11, 2.67, 2.5, 'pair'), bands('V', 0, 37.05, 36.94, 'row')];

const lidlHouse = {
  name: 'mesogion-h10 lidl', at: AT, seed: 31935, levels: 3, gf: 9.2, fh: 3.1, back: 0, first: 9, paint: BAND, slab: [0.2, BAND], worn: 0.15,
  ring: [[17.4, -13.7, 1], [-5.1, 3.3, 1], [-7.5, 2.6, 1], [-30, -26.7, 1], [-6.2, -44.8, 0], [-0.5, -37.1, 2]],
  frames: {
    N: { wall: 0 }, K: { wall: 1 }, V: { wall: 2 }, B: { wall: 3 },
    L: { wall: 0, from: [2.3, -1], to: [28.2, -1] }, C: { wall: 0, from: [-0.52, -5.96], to: [2.3, -1] }, S: { wall: 2, from: [0, -1], to: [33, -1] },
    endL: { wall: 0, from: [28.2, -1], to: [28.2, 0] }, endS: { wall: 2, from: [0, 0], to: [0, -1] }, R: { wall: 0, from: [20.6, -5.1], to: [20.6, -19.5] },
  },
  storeys: { 0: [[28.2, 'blind']], 1: [[2.5, 'blind']], 2: [[36.94, 'blind']], 3: [[29.88, 'blind']] },
  plain: [['L', 0, null, -0.8, 9.2, 0, WHITE], ['C', 0, null, -0.8, 9.2, 0, WHITE], ['S', 0, null, -0.8, 9.2, 0, 0x9a9ca0], ['endL', 0, null, -0.8, 9.2, 0, 0xc4b8a4], ['endS', 0, null, -0.8, 9.2, 0, 0x9a9ca0], ['B', 0, null, -0.8, 9.2, 0, 0xb9bbb9]],
  panes: [
    ['L', 2, 5.5, -0.55, 4.1, 0.05, BIG, SMALL, 2], ['L', 7.8, 9.7, -0.55, 2.9, 0.05, DOOR], ['L', 10.2, 16.9, -0.55, 2.7, 0.05, BIG, SMALL, 4], ['L', 10.2, 16.9, 2.85, 4.1, 0.05, BIG, SMALL, 2],
    ['L', 17.6, 20.3, -0.55, 3, 0.05, BIG, SMALL, 2], ['C', 0.3, 5.4, -0.45, 4.1, 0.05, BIG, SMALL, 3], ['S', 24, 32.6, 0.05, 3.9, 0.05, BIG, SMALL, 4], ['S', 9.6, 15.9, 0.05, 5.4, 0.05, BIG, OFFICE, 4],
  ],
  boxes: [
    ...all.flatMap((b) => b.boxes),
    ['N', 4.2, 18.9, 15.3, 30.9, -36, -3.6, TOWER], ['N', 2.6, 4.2, 15.3, 30.9, -36, -5.1, TOWER], ['N', 18.9, 20.6, 15.3, 30.9, -36, -5.1, TOWER], // both corners of the tower are notched
    ['N', 3.9, 19.2, 30.9, 32.6, -36.3, -3.2, BAND], ['N', 2.25, 3.9, 30.9, 32.6, -36.3, -4.75, BAND], ['N', 19.2, 20.95, 30.9, 32.6, -36.3, -4.75, BAND],
    ['V', 13, 23, 15.3, 32.8, -5.6, -2.8, CORE],
    ['L', 0, 25.9, 4.3, 5.2, 0, 0.1, WHITE], ['C', 0, 5.7, 4.3, 5.2, 0, 0.1, WHITE],
    ...[[0, 0.12], [6.35, 6.45], [7.55, 7.78], [9.72, 10.15], [16.95, 17.5], [20.35, 20.6]].map(([a, z]) => ['L', a, z, -0.8, 4.3, 0, 0.12, WHITE]),
    ['C', 5.5, 5.7, -0.8, 4.3, 0, 0.12, WHITE], ['N', 4.8, 6.9, 5.5, 8.1, -0.9, -0.1, 0xdfe3e6],
    ['V', 20, 33.5, 4.25, 4.42, -1, 0.5, 0xdadcdc], ['V', 20, 35.3, -0.8, 2.3, 0.05, 0.12, 0x7f848a],
    ['V', 9, 17, 8, 9.15, 0, 1.4, BAND], ['V', 10, 16, 9.2, 10.4, 0.36, 1.3, BAND], ['V', 11.2, 14.8, 10.4, 11.3, 0.1, 1.3, BAND],
    ['K', 0, 2.7, -0.8, 0.35, 0.1, 0.85, 0x5f656b], ['N', 22.6, 25, -0.8, 0.4, 1.8, 2.6, 0xd9dad8],
  ],
  rounds: [['V', 9.8, 0.8, 0.38, -0.8, 8, 0xc9cbca], ['V', 16.2, 0.8, 0.38, -0.8, 8, 0xc9cbca]],
  floors: [['N', [[0, 0], [28.2, 0], [28.2, -1.05], [2.3, -1.05], [-0.52, -6], [-1.49, -2]], 9.18, false, 0x9b9c9b], ['V', [[0, 0], [36.94, 0], [33, -1.05], [0, -1.05]], 9.17, false, 0x9b9c9b]],
  boards: [
    ...all.flatMap((b) => b.boards),
    ['L', 0, 6.4, 5.2, 9.2, 0.05, 'lilac'], ['L', 18.9, 25.9, 5.2, 9.2, 0.05, 'lilac'], ['L', 6.4, 18.9, 5.2, 6.1, 0.05, 'strip'], ['L', 6.4, 18.9, 6.1, 9.2, 0.05, 'four'],
    ['C', 0, 5.7, 5.2, 9.2, 0.05, 'bend'], ['S', 26.6, 33, 5.2, 9.2, 0.05, 'side'], ['S', 17, 26.6, 4.5, 9.2, 0.05, 'violet'], ['S', 0, 9, 4.5, 9.2, 0.05, 'violet'], ['S', 9.6, 15.9, 5.6, 9.1, 0.05, 'violet'],
    ['N', 4.84, 6.86, 5.54, 8.06, -0.06, 'lidl', 0.6],
    ['L', 0.02, 5.9, 4.32, 5.2, 0.2, 'ktm', 0.35], ['C', 2.85, 5.68, 4.32, 5.2, 0.2, 'ktm2', 0.35], ['C', 0.02, 2.83, 4.32, 5.2, 0.2, 'motion2', 0.2],
    ['L', 6.7, 8.1, 4.3, 5.3, 0.2, 'bmw', 0.15], ['L', 8.2, 13.7, 4.3, 5.3, 0.2, 'motion', 0.3], ['L', 15.8, 17.4, 4.3, 5.35, 0.3, 'bmwmini', 0.15], ['L', 19.5, 23, 4.35, 5.15, 0.2, 'rover', 0.15],
    ['L', 0.15, 1.95, -0.5, 4.1, 0.08, 'race'], ['L', 5.5, 6.32, 1.4, 4.1, 0.08, 'roundel'], ['L', 6.5, 7.5, -0.5, 1.6, 0.2, 'stele'], ['C', 3.4, 5.4, -0.4, 4.1, 0.09, 'race'],
    ['L', 7.8, 9.7, 3, 4.2, 0.06, 'number'], ['L', 17.6, 20.3, 3.1, 4.2, 0.06, 'mesh'], ['L', 20.65, 21.9, -0.6, 4.2, 0.06, 'mesh'], ['L', 21.95, 24.9, 2.1, 3.9, 0.1, 'mini', 0.2],
    ['N', 4.2, 18.9, 15.3, 30.9, -3.55, 'tower'], ['R', 0, 14.4, 15.3, 30.9, 0.05, 'tower'], ['V', 23, 33.8, 15.3, 30.9, -4.04, 'tower2'], ['V', 3, 13, 15.3, 30.9, -4.04, 'tower2'],
    ['N', 2.6, 4.2, 15.3, 30.9, -5.05, 'notch'], ['N', 18.9, 20.6, 15.3, 30.9, -5.05, 'notch'], ['V', 33.85, 35.3, 15.3, 30.9, -5.64, 'notch'],
    ...[17.2, 20.3, 23.4, 26.5].map((y) => ['V', 16.6, 17.5, y, y + 1.5, -2.75, 'slit']),
  ],
  pictures: {
    lilac: [260, 164, lilac(2, [0, 0.38, 0.78, 1])], strip: [320, 24, lilac(8, [0, 1])], four: [700, 174, four], bend: [400, 280, bend], side: [360, 226, side], violet: [240, 120, glass(5, 3, 23, [62, 54, 92])],
    lidl: [240, 300, lidl], ktm: [480, 72, ktm(0.74)], ktm2: [240, 75, ktm(0.5)], race: [130, 270, race], roundel: [82, 270, roundel], rover: [340, 78, rover], mesh: [80, 60, mesh],
    motion: plate(540, 98, '#c9cfd0', [["Motion n' Style", 0.52, 'plain', 70, '#fafbfb']]), motion2: plate(280, 88, '#b9c8bd', [["MOTION n' STYLE", 0.52, 'plain', 34, '#2c3531']]),
    bmw: plate(140, 100, '#dde1e1', [['BMW', 0.24, 'plain', 25, '#4d5459'], ['Motorrad', 0.52, 'plain', 25, '#4d5459'], ['Service', 0.78, 'plain', 25, '#4d5459']]),
    stele: plate(100, 195, '#e6e9ea', [['BMW', 0.12, 'plain', 20, '#4d5459'], ['Motorrad', 0.24, 'plain', 20, '#4d5459'], ['Service', 0.36, 'plain', 20, '#4d5459']]),
    bmwmini: plate(160, 105, '#e0e4e4', [['BMW', 0.16, 'plain', 21, '#3c4246'], ['MINI', 0.38, 'plain', 21, '#3c4246'], ['Specialized', 0.6, 'plain', 21, '#3c4246'], ['Repairer', 0.82, 'plain', 21, '#3c4246']]),
    number: plate(150, 95, '#33393d', [['191-193', 0.4, 'plain', 22, '#e8ebec']]), mini: plate(300, 180, '#33363a', [['MINI', 0.52, 'plain', 118, '#dfe2e4']]),
    row: [620, 36, glass(20, 1, 31, [98, 124, 152])], pair: [60, 36, glass(2, 1, 13, [98, 124, 152])],
    tower: [300, 370, glass(9, 10, 7)], tower2: [240, 370, glass(7, 10, 11, [104, 132, 162])], notch: [34, 370, glass(1, 10, 5, [58, 84, 122])], slit: [24, 40, glass(1, 2, 3, [70, 90, 112])],
  },
  street: [['clear', 'N', 3.8, 9.4, 1.5, 'tree'], ['bush', 'K', 0.5, 0.6, 1.7], ['bush', 'K', 2.2, 0.6, 1.7], ['bush', 'V', 26, 0.7, 1.7], ['bush', 'N', 23.8, 2.2]],
  glows: [['L', 4, 1.4, 3.4, 3, 2.2, 1.6], ['L', 13, 1.4, 3.4, 3, 2.2, 1.6], ['C', 2.8, 1.3, 3, 2.8, 2.2, 1.6]],
};

export const PORTRAITS = { '32_18': { 31935: lidlHouse } };
