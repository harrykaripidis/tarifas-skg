// The corner of Κηφισίας and Πανόρμου, measured on panoramas of 2022 (Mapillary 781795573040238, 2017337851796115, 1279560089511275, 1445455702631271, 654084139394086, 543128423839742,
// 989910385227312, 133267832547942, 118861490614347) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. What is for rent there keeps its red letters, but not the number to call.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2814, -1948];
/** More layers of the wall shader: a strip of office windows, a window with its blind down, doors to a balcony, and those with their blinds half down. */
const STRIP = 6, BLIND = 1, DOORS = 3, HALF = 4;
const row = (n, of) => Array.from({ length: n }, (_, k) => of(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The bars of a large window over the picture that is stuck on it. */
function lattice(g, w, h, columns, rows, col = '#6e7478', wide = 3) { (g.fillStyle = col); for (let k = 0; k <= columns; k++) g.fillRect((w * k) / columns - wide / 2, 0, wide, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - wide / 2, w, wide); }

// --- east: Δ. Παπαδάτος, a white front without windows over a grey ground floor ---
const WHITE = 0xf3f3f1, GREY = 0x9a969a;
/** An old car with its bonnet up, in black and white. */
function motor(g, w, h) {
  ground(g, w, h, '#85867f'), (g.fillStyle = '#75766f'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#8d8d88'), g.fillRect(0, h * 0.86, w, h * 0.14);
  (g.fillStyle = '#3c3d3d'), g.beginPath(), g.moveTo(w * 0.2, h * 0.09), g.lineTo(w * 0.56, h * 0.06), g.lineTo(w * 0.67, h * 0.4), g.lineTo(w * 0.3, h * 0.42), g.fill(), (g.fillStyle = '#6b6c6a'), g.beginPath(), g.moveTo(w * 0.25, h * 0.13), g.lineTo(w * 0.53, h * 0.1), g.lineTo(w * 0.62, h * 0.36), g.lineTo(w * 0.33, h * 0.38), g.fill();
  (g.fillStyle = '#e2e2dc'), g.beginPath(), g.moveTo(0, h * 0.55), g.quadraticCurveTo(w * 0.05, h * 0.42, w * 0.28, h * 0.42), g.lineTo(w * 0.7, h * 0.4), g.quadraticCurveTo(w * 0.78, h * 0.62, w * 0.7, h * 0.88), g.lineTo(w * 0.16, h * 0.86), g.quadraticCurveTo(0, h * 0.78, 0, h * 0.55), g.fill();
  (g.fillStyle = '#4a4b4a'), g.beginPath(), g.ellipse(w * 0.38, h * 0.47, w * 0.2, h * 0.07, 0, 0, 7), g.fill();
  const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = ['#85867f', '#2b2c2c', '#c9c9c3'][k % 3]), g.fillRect(w * (0.22 + 0.32 * r()), h * (0.42 + 0.08 * r()), 5 + 8 * r(), 3 + 4 * r());
  (g.fillStyle = '#3f4040'), g.beginPath(), g.ellipse(w * 0.36, h * 0.69, w * 0.2, h * 0.075, 0.04, 0, 7), g.fill(), (g.strokeStyle = '#d8d8d2'), (g.lineWidth = 2); for (let k = -4; k < 5; k++) g.beginPath(), g.moveTo(w * (0.36 + 0.04 * k), h * 0.63), g.lineTo(w * (0.36 + 0.04 * k), h * 0.75), g.stroke();
  for (const [x, y] of [[0.07, 0.6], [0.64, 0.62]]) (g.fillStyle = '#f1f1ec'), g.beginPath(), g.arc(w * x, h * y, h * 0.055, 0, 7), g.fill(), (g.strokeStyle = '#6a6b69'), g.stroke();
  (g.fillStyle = '#9b9c97'), g.fillRect(w * 0.08, h * 0.79, w * 0.56, h * 0.045), (g.fillStyle = '#d0d0ca'), g.beginPath(), g.moveTo(w * 0.72, h * 0.2), g.lineTo(w, h * 0.12), g.lineTo(w, h * 0.8), g.lineTo(w * 0.78, h * 0.84), g.fill();
  says(g, 'Otto Bock', w * 0.1, h * 0.12, w * 0.16, 'brush', 17, '#4e4f50'), lattice(g, w, h, 5, 4);
}
function wheels(g, w, h) {
  ground(g, w, h, '#cdccc6');
  const wheel = (x, y, r) => { g.strokeStyle = '#3e4042', g.lineWidth = 3, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.lineWidth = 0.7); for (let a = 0; a < 6.2; a += 0.52) g.beginPath(), g.moveTo(x, y), g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)), g.stroke(); };
  const chair = (x, y, s) => { wheel(x + 10 * s, y, 21 * s), wheel(x - 24 * s, y + 13 * s, 7 * s), (g.fillStyle = '#4a4b4e'), g.fillRect(x - 20 * s, y - 25 * s, 36 * s, 6 * s), g.fillRect(x + 12 * s, y - 52 * s, 5 * s, 34 * s), (g.strokeStyle = '#4a4b4e'), (g.lineWidth = 3 * s), g.beginPath(), g.moveTo(x - 18 * s, y - 22 * s), g.lineTo(x - 30 * s, y + 14 * s), g.lineTo(x - 38 * s, y + 14 * s), g.stroke(); };
  const scooter = (x, y, s, back) => { for (const d of [-26, 24]) (g.fillStyle = '#46484a'), g.beginPath(), g.arc(x + d * s, y, 14 * s, 0, 7), g.fill(), (g.fillStyle = '#a7a7a2'), g.beginPath(), g.arc(x + d * s, y, 6 * s, 0, 7), g.fill(); (g.fillStyle = '#75655a'), g.fillRect(x - 34 * s, y - 24 * s, 66 * s, 13 * s), (g.fillStyle = '#4d4b4c'), g.fillRect(x - 14 * s, y - 38 * s, 34 * s, 12 * s), g.fillRect(x + 12 * s, y - (38 + back) * s, 11 * s, back * s), (g.strokeStyle = '#4d4b4c'), (g.lineWidth = 3 * s), g.beginPath(), g.moveTo(x - 32 * s, y - 22 * s), g.lineTo(x - 22 * s, y - 52 * s), g.stroke(); };
  scooter(w * 0.3, h * 0.41, 0.95, 38), scooter(w * 0.74, h * 0.41, 1.1, 44), chair(w * 0.29, h * 0.82, 1), chair(w * 0.72, h * 0.82, 1.05);
  says(g, 'Otto Bock', w * 0.08, h * 0.12, w * 0.12, 'brush', 17, '#4e4f50'), says(g, 'MEYRA', w * 0.93, h * 0.14, w * 0.12, 'plain', 17, '#55565a'), lattice(g, w, h, 7, 4);
}
/** A dress and a shirt on dummies, the maker's sail between them. */
function ossur(g, w, h) {
  ground(g, w, h, '#d5d6d1');
  (g.fillStyle = '#c9505c'), g.beginPath(), g.moveTo(w * 0.24, h * 0.13), g.lineTo(w * 0.33, h * 0.13), g.lineTo(w * 0.34, h * 0.32), g.lineTo(w * 0.38, h * 0.6), g.lineTo(w * 0.19, h * 0.6), g.lineTo(w * 0.24, h * 0.32), g.fill();
  (g.fillStyle = '#bfa793'), g.fillRect(w * 0.24, h * 0.6, w * 0.03, h * 0.16), g.fillRect(w * 0.31, h * 0.6, w * 0.03, h * 0.16);
  (g.fillStyle = '#5b8fb0'), g.beginPath(), g.moveTo(w * 0.48, h * 0.1), g.quadraticCurveTo(w * 0.56, h * 0.4, w * 0.42, h * 0.72), g.quadraticCurveTo(w * 0.49, h * 0.4, w * 0.48, h * 0.1), g.fill();
  (g.fillStyle = '#2f3a4e'), g.fillRect(w * 0.67, h * 0.14, w * 0.14, h * 0.27), g.fillRect(w * 0.63, h * 0.14, w * 0.05, h * 0.11), g.fillRect(w * 0.8, h * 0.14, w * 0.05, h * 0.11), g.fillRect(w * 0.67, h * 0.41, w * 0.06, h * 0.16), g.fillRect(w * 0.75, h * 0.41, w * 0.06, h * 0.16), (g.fillStyle = '#bfa793'), g.fillRect(w * 0.68, h * 0.57, w * 0.03, h * 0.2), (g.fillStyle = '#3b3d42'), g.fillRect(w * 0.77, h * 0.57, w * 0.02, h * 0.2);
  (g.fillStyle = '#d8a83c'), g.fillRect(w * 0.22, h * 0.8, w * 0.09, h * 0.13), (g.fillStyle = '#3a5ba0'), g.fillRect(w * 0.25, h * 0.83, w * 0.06, h * 0.1), says(g, 'ÖSSUR', w * 0.52, h * 0.88, w * 0.36, 'plain', 30, '#5a6d95'), lattice(g, w, h, 5, 4);
}
function papadatosName(g, w, h) { ground(g, w, h, '#dddbd7'), says(g, 'Δ. ΠΑΠΑΔΑΤΟΣ', w / 2 + 2, h * 0.53 + 3, w * 0.96, 'fat', h * 0.9, '#a9b0b6'), says(g, 'Δ. ΠΑΠΑΔΑΤΟΣ', w / 2, h * 0.53, w * 0.96, 'fat', h * 0.9, '#2473a8'); }
const papadatos = {
  name: 'kifisias-panormou-papadatos', at: AT, seed: 6826, levels: 4, gf: 4.3, fh: 3.2, back: 0, first: 9, paint: WHITE,
  ring: [[44.3, -12, 2], [42.2, -7.5, 2], [44, -1.6, 2], [39.2, 0.3, 2], [41, 3.7, 0], [38.4, 8.4, 2], [37.1, 9.4, 1], [34.3, 7.4, 1], [27.2, -11.7, 1], [29.5, -19, 0]],
  frames: { P: { wall: 7 }, Q: { wall: 8 }, R: { wall: 6 } },
  storeys: { 6: [[3.44, 'blind']], 7: [[20.38, 'blind']], 8: [[7.65, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.3, 0, GREY], ['Q', 0, null, -0.8, 4.3, 0, GREY], ['R', 0, null, -0.8, 4.3, 0, GREY]],
  panes: [['P', 0.7, 4.7, 0, 3.1, 0.05, BIG, CLOTHES, 2], ['P', 5.2, 7.4, 0, 3.1, 0.05, BIG, CLOTHES], ['P', 8.45, 10, 0, 2.7, 0.05, DOOR], ['P', 11.7, 14.7, 0.7, 2.95, 0.05, BIG, SMALL], ['P', 15.4, 19.1, 0.7, 2.95, 0.05, BIG, SMALL], ['Q', 0.4, 3.8, 0, 3, 0.05, BIG, CLOTHES], ['Q', 4.5, 6.9, 0, 3, 0.05, BIG, CLOTHES], ['R', 0.6, 2.9, 0.5, 2.95, 0.05, SHOP, SMALL]],
  boxes: [
    ['P', 7.9, 8.4, -0.8, 3.95, 0, 0.28, 0xf0f0ee], ['P', 10.05, 10.55, -0.8, 3.95, 0, 0.28, 0xf0f0ee], ['P', 8.4, 10.05, 3.4, 3.95, 0, 0.28, 0xf0f0ee], ['P', 8.4, 10.05, 2.72, 3.4, 0, 0.1, 0xd9d9d6],
    ['P', 0, 7.9, 4.2, 4.32, 0, 0.1, 0x7f7b80], ['P', 10.55, 20.38, 4.2, 4.32, 0, 0.1, 0x7f7b80], ['Q', 0, 7.65, 4.2, 4.32, 0, 0.1, 0x7f7b80], ...[4.75, 11.2, 15.05, 19.4].map((u) => ['P', u, u + 0.06, 0, 4.2, 0, 0.03, 0x7c787c]),
    ['P', 0.6, 7.5, 3.12, 3.3, 0, 0.12, 0x5a5a5e], ['Q', 0.3, 7, 3.02, 3.2, 0, 0.12, 0x5a5a5e],
    // lamps on arms along the roof, that light the pictures
    ...[2.5, 6.5, 10.5, 14.5, 18.5].flatMap((u) => [['P', u, u + 0.05, 13.95, 14, -0.3, 1.3, 0x5a5d60], ['P', u - 0.18, u + 0.23, 13.8, 14, 1.2, 1.5, 0x3c3e41]]), ['P', 0, 20.38, 13.9, 14.1, -0.3, 0.06, 0xdfdfdc], ['Q', 0, 7.65, 13.9, 14.1, -0.3, 0.06, 0xdfdfdc],
  ],
  boards: [['P', 0.6, 7.6, 5.4, 11.2, 0.06, 'motor', 0.05], ['P', 10.9, 20.1, 5.4, 11.2, 0.06, 'wheels', 0.05], ['P', 3.8, 12, 12, 13, 0.1, 'name', 0.05], ['P', 7.85, 10.7, 8.3, 11, 0.06, 'center', 0.05], ['Q', 0.3, 7.35, 5.4, 11.2, 0.06, 'ossur', 0.05], ['R', 0.6, 1.3, 5.6, 10.6, 0.06, 'slit'], ['R', 1.9, 2.6, 5.6, 10.6, 0.06, 'slit']],
  pictures: { motor: [350, 290, motor], wheels: [460, 290, wheels], ossur: [330, 270, ossur], name: [520, 64, papadatosName], slit: [35, 250, (g, w, h) => (ground(g, w, h, '#4a3a40'), lattice(g, w, h, 1, 4, '#8b8d90'))],
    center: plate(210, 200, '#dddbd7', [['ATHENS', 0.12, 'fat', 34, '#4a4d52'], ['PROSTHETIC', 0.32, 'fat', 23, '#4a4d52'], ['&', 0.51, 'round', 22, '#54575c'], ['REHA', 0.69, 'fat', 23, '#4a4d52'], ['CENTER', 0.9, 'fat', 34, '#4a4d52']]) },
  glows: [['P', 3, 1.6, 3.4, 2, 2, 2], ['P', 15.4, 1.6, 3.4, 2, 2, 2], ['Q', 3.6, 1.6, 3.2, 2, 2, 2]],
};

// --- south-east: the tower of blue glass, NN on its roof and Eurobank under it ---
const LIME = 0xd9d3c6, NAVY = 0x25283c, BLUE = 0x1a2444, DEEP = 2.1, WIDE = 16.56;
const glass = (columns, rows, seed, from, to) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, from), f.addColorStop(1, to), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(seed);
  for (let x = 0; x < columns; x++) for (let y = 0; y < rows; y++) { const t = r(); (g.fillStyle = t > 0.94 ? 'rgba(170,200,235,.45)' : t > 0.6 ? 'rgba(130,165,225,.14)' : t < 0.2 ? 'rgba(8,12,40,.22)' : 'rgba(0,0,0,0)'), g.fillRect((w * x) / columns, (h * y) / rows, w / columns, h / rows); }
  lattice(g, w, h, columns, rows, '#1b2547', 2);
};
/** The front goes in and out four times: where its folds are, [u, o]. */
const FOLDS = row(4, (k) => [[(WIDE * k) / 4, DEEP - 0.03], [(WIDE * (k + 0.5)) / 4, 0.08]]).concat([[WIDE, DEEP - 0.03]]);
const folds = Object.fromEntries(row(8, (k) => [[`z${k}`, { wall: 2, from: FOLDS[k], to: FOLDS[k + 1] }]]));
function eurobank(g, w, h, x) {
  ground(g, w, h, '#25283c'), (g.fillStyle = '#b3262f'), g.fillRect(0, h - 3, w, 3), says(g, 'EUROBANK', w * x, h * 0.5, w * 0.3, 'plain', h * 0.52, '#fff');
  g.strokeStyle = '#d8323a', g.lineWidth = 4, g.beginPath(), g.moveTo(w - 50, h * 0.72), g.lineTo(w - 36, h * 0.26), g.lineTo(w - 22, h * 0.72), g.stroke();
}
function cafetal(g, w, h) {
  ground(g, w, h, '#dedad0'), (g.fillStyle = '#5a4526'), g.beginPath(), g.arc(w * 0.09, h * 0.5, h * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#c9a65a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.09, h * 0.5, h * 0.24, 0, 7), g.stroke();
  says(g, 'mi', w * 0.24, h * 0.22, w * 0.1, 'slab', h * 0.3, '#5a4526'), says(g, 'Cafetal', w * 0.31, h * 0.6, w * 0.3, 'slab', h * 0.6, '#a8853f'), says(g, 'www.micafetal.com', w * 0.75, h * 0.58, w * 0.44, 'plain', h * 0.27, '#3b3a3a');
}
const tower = {
  name: 'kifisias-panormou-nn', at: AT, seed: 6395, levels: 7, gf: 4.9, fh: 3.07, back: 0, first: 9, paint: BLUE,
  // the front of Κηφισίας is set back as deep as its folds go
  ring: [[7.1, 38, 1], [10.9, 29.5, 1], [11.67, 31.45, 1], [27.07, 25.35, 1], [26.3, 23.4, 1], [32.8, 25.2, 0], [27.3, 42.4, 2], [23.5, 41, 2], [20.9, 44.8, 0], [16.4, 42.5, 0]],
  frames: { F: { wall: 2 }, Z: { wall: 0 }, Y: { wall: 4 }, right: { wall: 1 }, left: { wall: 3 }, ...folds },
  storeys: { 0: [[9.31, 'blind']], 1: [[2.1, 'blind']], 2: [[16.56, 'blind']], 3: [[2.1, 'blind']], 4: [[6.74, 'blind']] },
  plain: [
    ['F', 0, null, -0.8, 5, 1.7, 0x2e3138], ['Z', 0, null, -0.8, 5, 0, 0x2e3138], ['Y', 0, null, -0.8, 5, 0, LIME], ['right', 0, null, -0.8, 5, 0, 0x2e3138], ['left', 0, null, -0.8, 5, 0, 0x2e3138],
    ...row(8, (k) => [[`z${k}`, 0, null, 7.8, 18.65, 0, BLUE]]),
  ],
  panes: [['F', 0.2, 3.4, 0, 3.05, 1.74, BIG, OFFICE], ['F', 3.6, 7.6, 0, 3.05, 1.74, BIG, OFFICE, 2], ['F', 9.6, 12, 0, 3.05, 1.74, BIG, OFFICE], ['F', 12.2, 16.4, 0, 3.05, 1.74, BIG, OFFICE, 2], ['Z', 0.2, 3.6, 0, 3.05, 0.04, BIG, OFFICE], ['Z', 3.7, 5.4, 0, 3.05, 0.04, SHOP, OFFICE], ['Z', 5.5, 9, 0, 3.05, 0.04, BIG, OFFICE], ['F', 0.1, 16.4, 4.7, 6.75, 0.05, STRIP, 0, 4, 1]],
  boxes: [
    ['F', 0, WIDE, 3.8, 4.9, 1.6, DEEP, LIME], ['F', 0, WIDE, 3.08, 3.8, 1.6, DEEP + 0.05, NAVY], ['F', -0.05, WIDE + 0.05, 6.7, 7.85, 0, DEEP + 0.03, LIME], ['F', 7.8, 8.5, 4.9, 6.7, 1.1, 1.8, 0xe6e1d6], ['F', 0, WIDE, 4.86, 4.94, 0, 1.6, 0x77736a],
    ['F', 0, WIDE, 18.6, 23.35, 0, DEEP, BLUE], ['Z', 0, 9.31, 3.08, 3.8, 0, 0.12, NAVY], ['Z', 9, 9.35, -0.8, 24, -0.5, 0.35, 0xc9ccd0],
    // what grows along the edge of the terrace
    ...[[1, 3.4, 0.3], [4.4, 5.2, 0.2], [5.6, 8.1, 0.36], [8.3, 9.4, 0.22], [10.2, 12.5, 0.34], [13.5, 15.9, 0.26]].flatMap(([a, z, y]) => [['F', a, z, 7.6, 7.85 + y, 1.95, 2.25, 0x4c6040], ['F', a + 0.3, z - 0.4, 7.4, 7.72 + y, 2.1, 2.32, 0x3c5034]]),
    // the wall of the stairs towards Πανόρμου
    ['Y', 1.6, 2.5, -0.8, 23.9, 0, 1.6, 0xc9ccd0], ['Y', 0, 1.6, 2, 22, 0, 0.1, 0xc4c2bc], ['Y', 1.2, 6.7, -0.8, 2.4, 0, 1.2, 0xe1ded6],
    ['F', 8.8, 8.9, 23.3, 23.75, 0.9, 1, 0x55585c], ['F', 11.2, 11.3, 23.3, 23.75, 0.9, 1, 0x55585c],
  ],
  boards: [
    ...row(8, (k) => [[`z${k}`, 0.01, 2.91, 7.85, 18.6, 0.03, k % 2 ? 'dim' : 'fold', 0]]), ['F', 0, WIDE, 18.6, 23.35, DEEP + 0.02, 'top', 0], ['Z', 0, 9, 3.82, 23.35, 0.03, 'side', 0], ['Y', 2.55, 6.72, 4, 23.35, 0.03, 'narrow', 0],
    ['F', 0, WIDE, 3.08, 3.8, DEEP + 0.07, 'bank', 0.4], ['Z', 0, 9, 3.08, 3.8, 0.14, 'bank2', 0.4], ['F', 9.3, 16.3, 3.85, 4.87, DEEP + 0.02, 'cafetal', 0.3], ['F', 7.85, 9.3, 0, 2.7, 1.75, 'atm', 0.3], ['F', 9, 13, 23.6, 25.2, 1.05, 'nn', 0.6],
    ['F', 5, 6.2, 1.1, 2.3, 1.78, 'poster', 0.3], ['F', 13, 14, 1.1, 2.3, 1.78, 'poster', 0.3], ['Z', 1.3, 2.3, 1.1, 2.3, 0.07, 'poster', 0.3], ['Z', 7.5, 8.5, 1.1, 2.3, 0.07, 'poster', 0.3],
  ],
  pictures: {
    fold: [100, 370, glass(3, 8, 5, '#223158', '#33496f')], dim: [100, 370, glass(3, 8, 9, '#131c38', '#192546')], top: [440, 126, glass(13, 3, 21, '#1e2c54', '#22335d')], side: [250, 530, glass(8, 13, 33, '#203059', '#364c6f')], narrow: [110, 500, glass(4, 13, 41, '#203059', '#30466a')],
    bank: [700, 32, (g, w, h) => eurobank(g, w, h, 0.62)], bank2: [420, 34, (g, w, h) => eurobank(g, w, h, 0.42)], cafetal: [500, 73, cafetal],
    atm: [110, 205, (g, w, h) => { ground(g, w, h, '#25283c'), (g.strokeStyle = '#c0303a'), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'EUROBANK', w / 2, h * 0.09, w * 0.8, 'plain', 14, '#fff'), (g.fillStyle = '#a9adb2'), g.fillRect(w * 0.22, h * 0.2, w * 0.56, h * 0.42), (g.fillStyle = '#2f4a78'), g.fillRect(w * 0.3, h * 0.24, w * 0.4, h * 0.14); }],
    nn: [250, 100, (g, w, h) => { ground(g, w, h, '#a9bfdc'), (g.fillStyle = '#d9402f'), g.beginPath(), g.arc(h * 0.5, h * 0.5, h * 0.48, 0, 7), g.fill(), says(g, 'N', h * 0.5, h * 0.54, h, 'plain', h * 0.72, '#fff'), says(g, 'NN', w * 0.7, h * 0.62, w * 0.5, 'plain', h * 0.62, '#3a3a42'); }],
    poster: [80, 96, (g, w, h) => { ground(g, w, h, '#e9eceb'), (g.fillStyle = '#7fa8a4'), g.fillRect(8, 10, w - 16, h * 0.45), (g.fillStyle = '#4a5560'); for (let k = 0; k < 4; k++) g.fillRect(10, h * (0.64 + 0.08 * k), w * (0.7 - 0.12 * (k % 2)), 3); }],
  },
  glows: [['F', 4.5, 3, 3.4, 1.9, 2.1, 2.3], ['F', 13, 3, 3.4, 1.9, 2.1, 2.3], ['Z', 4.5, 1.5, 3.4, 1.9, 2.1, 2.3]],
};

// --- north-west: the white offices for rent over Alpha Bank ---
const CLEAN = 0xefeeea, BROWN = 0x857a6d, TEAL = 0x5fae9c;
const sill = (k) => 6 + 3.05 * k;
/** Rows of windows between bands of white, with thin fins that hang down over the bands. */
const rows = (f, a, z, n, len) => [
  ...row(6, (k) => [[f, a, z, k ? sill(k - 1) + 1.8 : 4.75, k < 5 ? sill(k) - 0.42 : 21.3, 0, 0.42, CLEAN], ...(k < 5 ? [[f, a, z, sill(k) - 0.42, sill(k), 0, 0.12, 0xdeddd8]] : [])]),
  ...row(5, (k) => row(n + 1, (q) => { const u = a + ((z - a) * q) / n; return [[f, u - 0.035, u + 0.035, sill(k) - 0.42, sill(k) + 1.8, 0.02, 0.3, BROWN]]; })),
  [f, 0, a, 4.75, 21.3, 0, 0.45, CLEAN], [f, z, len, 4.75, 21.3, 0, 0.45, CLEAN],
];
function alphaMark(g, x, y, r) {
  g.strokeStyle = g.fillStyle = '#ffffff', g.lineWidth = r * 0.16, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.lineWidth = r * 0.3), g.beginPath(), g.moveTo(x - r * 0.55, y), g.lineTo(x + r * 0.5, y), g.moveTo(x + r * 0.45, y - r * 0.55), g.lineTo(x - r * 0.1, y), g.lineTo(x + r * 0.45, y + r * 0.6), g.stroke();
}
function alphaBank(g, w, h) { ground(g, w, h, '#b7babd'), (g.fillStyle = '#22355c'), g.fillRect(0, 0, h * 1.1, h), alphaMark(g, h * 0.55, h * 0.5, h * 0.33), says(g, 'ALPHA BANK', h * 1.25 + (w - h * 1.3) / 2, h * 0.54, w - h * 1.6, 'plain', h * 0.66, '#2b3448'); }
function rent(g, w, h) {
  ground(g, w, h, '#b5a79c'); const n = 11;
  ['Ε', 'Ν', 'Ο', 'Ι', 'Κ', 'Ι', 'Α', 'Ζ', 'Ε', 'Τ', 'ΑΙ'].forEach((c, k) => { (g.fillStyle = k % 3 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.05)'), g.fillRect((w * k) / n, 0, w / n, h), says(g, c, (w * (k + 0.5)) / n, h * 0.5, w / n - 6, 'plain', h * 0.66, '#b8323c'); });
}
function roller(g, w, h) { ground(g, w, h, '#c9cac8'), (g.fillStyle = '#a7a9a8'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#8e908f'), g.fillRect(0, h - 8, w, 8); }
const letters = (len) => [1.3, len - 1.3];
const rental = {
  name: 'kifisias-panormou-alpha', at: AT, seed: 4760, levels: 6, gf: 5, fh: 3.25, back: 0, first: 9, paint: CLEAN,
  ring: [[-33.7, -28.1, 2], [-26.5, -48.5, 2], [-22.3, -47, 2], [-22.9, -45.4, 2], [-17.3, -43.5, 2], [-15.7, -47.9, 0], [-6.7, -44.8, 1], [-15.2, -21.6, 1]],
  frames: { U: { wall: 6 }, V: { wall: 7 }, porch: { wall: 7, from: [4.4, -1.6], to: [7.4, -1.6] }, porchLeft: { wall: 7, from: [4.4, 0], to: [4.4, -1.6] }, porchRight: { wall: 7, from: [7.4, -1.6], to: [7.4, 0] } },
  storeys: { 6: [[24.71, 'blind']], 7: [[19.61, 'blind']] },
  plain: [['U', 0, null, -0.8, 5, 0, 0xdcdcd8], ['V', 0, 4.4, -0.8, 5, 0, CLEAN], ['V', 7.4, null, -0.8, 5, 0, 0xdcdcd8], ['V', 4.4, 7.4, 3.3, 5, 0, CLEAN], ['porch', 0, null, -0.8, 3.4, 0, 0x6d4a30], ['porchLeft', 0, null, -0.8, 3.4, 0, 0xc9c7c1], ['porchRight', 0, null, -0.8, 3.4, 0, 0xc9c7c1]],
  panes: [
    ...row(5, (k) => [['U', ...letters(24.71), sill(k), sill(k) + 2.34, 0.03, STRIP, 0, 11 / 3, k + 1], ['V', 1.2, 14.6, sill(k), sill(k) + 2.34, 0.03, STRIP, 0, 3, k + 1]]),
    ['V', 8, 11.4, 0.4, 2.75, 0.04, BIG, OFFICE], ['V', 11.8, 15.2, 0.4, 2.75, 0.04, BIG, OFFICE], ['V', 15.6, 19, 0.4, 2.75, 0.04, BIG, OFFICE], ['V', 1.4, 3.6, 0, 2.6, 0.04, SHOP, OFFICE], ['porch', 0.5, 2.5, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    ...rows('U', ...letters(24.71), 11, 24.71), ...rows('V', 1.2, 14.6, 9, 19.61),
    // green panes under the first band, and the pillars
    ...[[1.5, 7.6], [8.6, 16], [17, 23.4]].map(([a, z]) => ['U', a, z, 3.98, 4.75, 0, 0.1, TEAL]), ...[[8.2, 13.2], [14, 19.2]].map(([a, z]) => ['V', a, z, 3.98, 4.75, 0, 0.1, TEAL]), ...[0, 7.7, 16.1, 24.2].map((u) => ['U', u, u + 0.5, -0.8, 5, 0, 0.3, 0xe9e8e4]), ...[0, 4, 7.4, 19.15].map((u) => ['V', u, u + 0.4, -0.8, 5, 0, 0.3, 0xe9e8e4]),
    ['V', 7.8, 19.2, -0.8, 0.4, 0, 0.14, 0xdededa], ['V', 8, 19, 2.76, 3.4, 0, 0.12, 0xc7c9c9],
    // the rail and the storey that stands back on the roof
    ['U', 0, 24.71, 21.9, 22.2, 0.1, 0.42, CLEAN], ['V', 0, 19.61, 21.9, 22.2, 0.1, 0.42, CLEAN], ...row(10, (k) => [['U', 0.1 + 2.7 * k, 0.25 + 2.7 * k, 21.3, 21.9, 0.15, 0.35, CLEAN]]), ...row(8, (k) => [['V', 0.1 + 2.7 * k, 0.25 + 2.7 * k, 21.3, 21.9, 0.15, 0.35, CLEAN]]), ['U', 1.5, 23, 21.3, 23.3, -8, -1.2, 0xe4e2dc],
  ],
  sweeps: [{ path: [['V', 7], ['V'], ['U']], col: 0xe6e4de, profile: [[0, 3.42], [1.9, 3.42], [1.9, 3.9], [0, 3.96]] }],
  hedges: [['U', 1.5, 7, 3.1, 0.95], ['U', 13, 22, 3.1, 0.85], ['V', 9, 12.4, 3.2, 0.9], ['V', 15, 19, 3.2, 0.9]],
  boards: [
    ['U', ...letters(24.71), sill(2) + 0.02, sill(2) + 1.78, 0.06, 'rent', 0.1], ['U', 8.05, 14.3, sill(0) + 1.02, sill(0) + 1.7, 0.06, 'american', 0.1], ['U', 3.32, 5.3, sill(3) + 0.02, sill(3) + 1.78, 0.06, 'lion', 0.1], ['V', 1.22, 2.66, sill(3) + 0.02, sill(3) + 1.78, 0.06, 'lion', 0.1],
    ...[[0.6, 4], [4.15, 7.6], [8.3, 12], [12.2, 16], [16.7, 20.4]].map(([a, z]) => ['U', a, z, 0, 2.7, 0.08, 'roller']), ['U', 20.8, 24, 0, 2.7, 0.08, 'cash', 0.2], ['U', 8.6, 14.6, 2.74, 3.38, 0.14, 'alpha', 0.4], ['V', 12, 17.6, 2.78, 3.38, 0.16, 'alpha', 0.4], ['V', 0.6, 3.9, 2.8, 3.3, 0.08, 'small', 0.2],
  ],
  pictures: { rent: [720, 58, rent], american: plate(260, 28, '#8f837b', [['INTERAMERICAN', 0.54, 'plain', 25, '#c23a35']]), lion: plate(70, 62, '#9c2a35', [['GENERALI', 0.8, 'plain', 13, '#ecd9d6'], ['▲', 0.4, 'plain', 28, '#ecd9d6']]), roller: [150, 120, roller], alpha: [540, 60, alphaBank], small: plate(200, 32, '#e9e8e4', [['ALPHA BANK', 0.54, 'plain', 25, '#2b3448']]),
    cash: [190, 160, (g, w, h) => { ground(g, w, h, '#d6d7d5'), (g.fillStyle = '#22355c'), g.fillRect(w * 0.3, h * 0.12, w * 0.4, h * 0.16), alphaMark(g, w * 0.5, h * 0.2, h * 0.055), (g.fillStyle = '#6b7078'), g.fillRect(w * 0.32, h * 0.34, w * 0.36, h * 0.34), (g.fillStyle = '#7fa6bf'), g.fillRect(w * 0.38, h * 0.38, w * 0.24, h * 0.12); }] },
  glows: [['V', 13.5, 1.6, 3.6, 1.8, 2.2, 2.1]],
};

// --- west: flats with awnings of every colour, nrg at the corner ---
const CREAM = 0xe8dac0, STRIPE = 0xd2b9a0;
const at5 = (k) => 4.3 + 3 * k;
function nrg(at) {
  return (g, w, h) => {
    ground(g, w, h, '#eef0f1'); const x = w * at, y = h * 0.5, s = h * 0.36;
    g.lineCap = 'butt', g.lineJoin = 'round', g.lineWidth = s * 0.62;
    g.strokeStyle = '#58c4d8', g.beginPath(), g.moveTo(x - s * 1.5, y + s), g.quadraticCurveTo(x - s * 0.9, y - s * 0.9, x, y - s * 0.72), g.stroke();
    g.strokeStyle = '#4b52b8', g.beginPath(), g.moveTo(x - s * 0.35, y - s * 0.8), g.quadraticCurveTo(x + s * 0.35, y - s * 0.6, x + s * 0.5, y + s * 0.2), g.quadraticCurveTo(x + s * 0.7, y + s * 0.8, x + s * 1.35, y + s * 0.8), g.stroke();
    says(g, 'nrg', x + s * 3.3, y + s * 0.12, s * 3.6, 'round', s * 1.9, '#2b2f4a');
  };
}
const corner = {
  name: 'kifisias-panormou-nrg', at: AT, seed: 11404, levels: 7, gf: 4.3, fh: 3, back: 1, first: 1, paint: CREAM, slab: [0.35, 0xe3dccd],
  ring: [[-38.2, 0.5, 1], [-34.2, 10.3, 0], [-40.9, 12.8, 0], [-50.4, 12.3, 1], [-45.8, -0.8, 1]],
  frames: { H: { wall: 0 }, J: { wall: 4 } },
  storeys: { 0: [[3.2, 'blind'], [9.9, 'flats', { deep: 1.3 }], [10.58, 'blind']], 4: [[0.7, 'blind'], [7.1, 'flats', { deep: 1.3 }], [7.71, 'blind']] },
  plain: [['H', 0, 3, -0.8, 4.3, 0, 0xd9cdb8], ['H', 3, null, -0.8, 4.3, 0, 0xe9e7e2], ['J', 0, null, -0.8, 4.3, 0, 0xe9e7e2]],
  panes: [['H', 0.8, 2.3, 0, 2.6, 0.04, DOOR], ['H', 3.5, 5.7, 0.25, 2.85, 0.04, BIG, SMALL], ['H', 6.3, 8.4, 0, 2.85, 0.04, SHOP, SMALL], ['J', 0.7, 3.3, 0.35, 2.85, 0.04, BIG, SMALL], ['J', 3.8, 6.6, 0.35, 2.85, 0.04, BIG, SMALL], ...row(5, (k) => [['H', 0.6, 2.6, at5(k), at5(k + 1), 0.08, k === 3 ? BLIND : WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0.1, 0.42, 2.6, 2.92].map((u) => ['H', u, u + 0.17, 4.3, 19.3, 0, 0.07, STRIPE]), ...row(5, (k) => [['H', 0.75, 2.5, at5(k), at5(k) + 0.75, 0, 0.1, STRIPE]]), ['H', 3.1, 3.35, 4.3, 19.3, 0, 0.25, 0xe3d3b8],
    ['H', 3, 11.1, 3, 4.15, 0, 0.5, 0xe6e8e9], ['J', -0.45, 7.3, 3, 4.15, 0, 0.5, 0xe6e8e9], ['H', 8.9, 9.6, 1, 2, 0, 0.04, 0x5c8fae], ...row(5, (k) => [['H', 3.25, 9.85, at5(k) + 0.1, at5(k) + 0.95, 1.36, 1.42, 0xc3c7c2], ['H', 3.2, 9.9, at5(k) + 0.95, at5(k) + 1.02, 1.32, 1.45, 0xe8e6e0], ['J', 0.75, 7.05, at5(k) + 0.1, at5(k) + 0.95, 1.36, 1.42, 0xc3c7c2], ['J', 0.7, 7.1, at5(k) + 0.95, at5(k) + 1.02, 1.32, 1.45, 0xe8e6e0]]), ['H', -0.2, 11.4, 19.25, 19.5, 0, 0.9, 0xcfc0a6], ['J', -0.6, 7.71, 19.25, 19.5, 0, 0.9, 0xcfc0a6],
  ],
  // pale panes along the balconies
  rails: [['H', 3, 10.4, 19.5, 0.9, 0.8, 'bars', 0xe6e2d8]],
  cloths: [['H', 3.5, 9.7, 7, 1.35, 1.3, 0xb9624a, 0.05], ['H', 3.5, 9.7, 10, 1.35, 1.55, 0xdedbd3, 0.05], ['H', 3.5, 9.7, 16, 1.35, 1.2, 0xd89a3c, 0.05], ['J', 1, 6.9, 7, 1.4, 1.2, 0xc8823c, 0.05], ['J', 1, 6.9, 16, 1.4, 1.3, 0xd89a3c, 0.05], ['H', 0.7, 2.6, 9.6, 0.7, 0.35, 0xe6e4dd, 0.05], ['H', 0.7, 2.6, 12.6, 0.7, 0.35, 0xe6e4dd, 0.05]],
  hedges: [['H', 3.6, 5.6, 2.4, 0.9]],
  boards: [['H', 3, 11.1, 3, 4.15, 0.52, 'nrg', 0.5], ['J', -0.45, 7.3, 3, 4.15, 0.52, 'nrg2', 0.5], ['H', 5.6, 7.4, 10.45, 11.2, 1.47, 'teeth'], ['H', 3.9, 5.2, 0.6, 2.5, 0.07, 'yellow', 0.3], ['H', 6.6, 7.7, 1, 2.1, 0.07, 'seal', 0.2]],
  pictures: { nrg: [620, 88, nrg(0.55)], nrg2: [500, 74, nrg(0.35)], teeth: plate(150, 62, '#e9ebe6', [['ΟΡΘΟΔΟΝΤΙΚΟ', 0.3, 'plain', 18, '#2f3b52'], ['ΙΑΤΡΕΙΟ', 0.68, 'plain', 18, '#2f3b52']]), yellow: plate(110, 160, '#d9d534', [['nrg', 0.12, 'round', 26, '#2b3aa0'], ['ρεύμα', 0.62, 'soft', 28, '#8a7a14']]),
    seal: [100, 100, (g, w, h) => { ground(g, w, h, '#4c4a48'), (g.fillStyle = '#eceeec'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.45, 0, 7), g.fill(), says(g, 'nrg', w / 2, h * 0.5, w * 0.6, 'round', 24, '#4b52b8'); }] },
  glows: [['H', 6, 1.5, 3.2, 2.2, 2.1, 1.8], ['J', 3.6, 1.5, 3, 2.2, 2.1, 1.8]],
};

// --- south-west: the cream flats beside it, long white balconies and blue awnings over the shops ---
const BUTTER = 0xefe3c6;
const cream = {
  name: 'kifisias-panormou-cream', at: AT, seed: 11409, levels: 6, gf: 4.3, fh: 3, back: 0, first: 9, paint: BUTTER,
  // not the style of flats, though it is that: a die thrown with the number of this house puts a scaffold before those, and balconies are made by hand here for that
  style: 2,
  ring: [[-40.9, 12.8, 0], [-34.2, 10.3, 1], [-33.3, 16.1, 1], [-37.2, 28.1, 0], [-54.3, 22.2, 1], [-50.4, 12.3, 0]],
  frames: { S: { wall: 2 }, T: { wall: 1 } },
  storeys: { 1: [[5.87, 'blind']], 2: [[12.62, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, 0x8d8a84], ['T', 0, null, -0.8, 4.3, 0, 0x8d8a84]],
  panes: [['S', 0.5, 3.4, 0, 2.8, 0.04, BIG, SMALL], ['S', 4, 5.4, 0, 2.7, 0.04, DOOR], ['S', 6, 8, 0.1, 2.9, 0.04, SHOP, CLOTHES], ['S', 8.6, 12.3, 0.1, 2.9, 0.04, BIG, CLOTHES, 2], ['T', 0.4, 3, 0.1, 2.9, 0.04, BIG, CLOTHES], ['T', 3.4, 5.4, 0.1, 2.9, 0.04, SHOP, CLOTHES],
    ...row(5, (k) => [['S', 0.3, 6, at5(k), at5(k + 1), 0.03, k % 2 ? DOORS : HALF, 0, 2, k + 1], ['S', 6.6, 12.3, at5(k), at5(k + 1), 0.03, k % 3 ? HALF : DOORS, 0, 2, k + 1], ['T', 0.3, 4.6, at5(k), at5(k + 1), 0.03, k % 2 ? HALF : DOORS, 0, 2, k + 1]])],
  boxes: [['S', 0, 12.62, 3.05, 4.1, 0, 0.12, 0x3a3836], ['T', 0, 5.87, 3.05, 4.1, 0, 0.12, 0x3a3836], ...[0, 3.6, 5.55, 8.15, 12.3].map((u) => ['S', u, u + 0.32, -0.8, 3.05, 0, 0.1, 0x77736d]), ['S', 0, 12.62, 4.1, 4.3, 0, 0.3, 0xf1eee6], ['T', 0, 5.87, 4.1, 4.3, 0, 0.3, 0xf1eee6],
    ['S', 6.2, 6.4, 4.3, 19.3, 0, 1.3, 0xe9e2cf], ['S', 1, 12, 19.3, 21.9, -7, -1.8, BUTTER], ['S', 0.5, 12.4, 21.9, 22.1, -7.5, -0.9, 0xf1eee6]],
  sweeps: row(6, (k) => [{ path: [['S', 0], ['S'], ['T', 5.1]], col: 0xf1eee6, profile: [[0, at5(k) - 0.2], [1.4, at5(k) - 0.2], [1.4, at5(k) + 0.12], [0, at5(k) + 0.12]] }]),
  rails: row(6, (k) => [['S', 0, 12.94, at5(k) + 0.12, 0.88, 1.36, 'ornate', 0xf4f1ea], ['T', -0.32, 5.1, at5(k) + 0.12, 0.88, 1.36, 'ornate', 0xf4f1ea]]),
  cloths: [['S', 0.4, 6, 10.05, 1.4, 1, 0x4f7590, 0.05], ['S', 6.6, 12.3, 10.05, 1.4, 1, 0x4f7590, 0.05], ['T', 0.3, 4.7, 10.05, 1.4, 1, 0x4f7590, 0.05], ['S', 0.4, 6, 7.05, 1.4, 1.1, 0x5b8ba0, 0.05], ['S', 0.4, 6, 13.05, 1.4, 0.7, 0x2f4058, 0.05]],
  boards: [], pictures: {},
  glows: [['S', 9, 1.5, 3.2, 2, 1.9, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_19': { 6826: papadatos, 6395: tower, 4760: rental, 11404: corner, 11409: cream } };
