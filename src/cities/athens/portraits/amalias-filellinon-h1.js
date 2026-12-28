// Λεωφ. Αμαλίας with Σουρή, west side. Mapillary 508758267546215 and 629787934994529 (November 2021, dusk), 156872206745803, 347796813953176, 618200439341108, 1000527670882619 and 1299669494221754 (March 2022).
// The November photographs stand about 11 m off along the avenue: places on the fronts are taken as shares of each house, not as metres from the map.
import { BIG, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-47, 311];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 1.6); };
const strokes = (g, x, y, wide, size, col, n) => { (g.fillStyle = col); for (let k = 0; k < n; k++) { const a = x + (wide * k) / n, b = (wide / n) * 0.68; g.fillRect(a, y, b * 0.28, size), g.fillRect(a, y + (k % 3) * size * 0.4, b, size * 0.18), k % 2 && g.fillRect(a + b * 0.74, y, b * 0.26, size); } };

function orizon(g, w, h) {
  ground(g, w, h, '#0c1118'); const x = h * 0.62, y = h * 0.5, r = h * 0.33;
  (g.fillStyle = '#4c9fce'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#dcebf2'), (g.lineWidth = 3);
  for (const a of [0.3, 0.68]) g.beginPath(), g.ellipse(x, y, r * a, r * 0.72, 0, 0, 7), g.stroke(); g.beginPath(), g.moveTo(x - r * 0.7, y), g.lineTo(x + r * 0.7, y), g.stroke();
  says(g, 'ΟΡΙΖΩΝ', w * 0.45, h * 0.53, w * 0.5, 'plain', h * 0.58, '#f2f4f5', 800);
  says(g, 'Ασφαλιστική', w * 0.855, h * 0.38, w * 0.24, 'plain', h * 0.19, '#5d93b5', 400), says(g, 'Εταιρεία', w * 0.825, h * 0.62, w * 0.2, 'plain', h * 0.19, '#5d93b5', 400);
}
function waves(g, w, h) {
  ground(g, w, h, '#0d131b');
  for (let k = 0; k < 9; k++) (g.strokeStyle = `rgba(70,130,170,${0.12 + 0.05 * (k % 4)})`), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.08, h * (0.3 + 0.03 * k)), g.bezierCurveTo(w * 0.25, h * (0.9 - 0.04 * k), w * 0.45, h * (0.3 + 0.07 * k), w * 0.74, h * (0.25 + 0.04 * k)), g.stroke();
  (g.strokeStyle = 'rgba(80,140,175,.55)'), (g.lineWidth = 3); for (const a of [0.3, 0.2, 0.09]) g.beginPath(), g.arc(w * 0.86, h * 0.52, h * a, 0, 7), g.stroke();
}
const sky = (g, w, h) => { ground(g, w, h, '#e4e2dc'), says(g, 'GREEK SKY', w / 2, h * 0.54, w * 0.86, 'plain', h * 0.52, '#8f3a35', 800); };
function kiosk(g, w, h) {
  ground(g, w, h, '#33383a'); (g.fillStyle = '#8fd8b0'), g.fillRect(w * 0.25, h * 0.08, w * 0.5, h * 0.035); (g.fillStyle = '#dcdad3'), g.fillRect(0, h * 0.16, w, h * 0.09), strokes(g, w * 0.08, h * 0.185, w * 0.84, h * 0.035, '#5b6066', 15);
  (g.fillStyle = '#59656a'), g.fillRect(w * 0.06, h * 0.28, w * 0.5, h * 0.68), (g.fillStyle = '#747f82'), g.fillRect(w * 0.62, h * 0.28, w * 0.32, h * 0.68);
  ['#d8d5cb', '#a8483f', '#c9c4b2', '#4a7fa5', '#dfdcd2', '#b8913d'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.1 + 0.15 * (k % 3)), h * (0.38 + 0.2 * (k > 2)), w * 0.12, h * 0.14)));
}
function wood(g, w, h) {
  ground(g, w, h, '#2e1f19'); for (const x of [0.05, 0.53]) for (const [y, t] of [[0.05, 0.16], [0.25, 0.42], [0.71, 0.24]]) (g.fillStyle = '#46302a'), g.fillRect(w * x, h * y, w * 0.42, h * t), (g.fillStyle = '#38251f'), g.fillRect(w * (x + 0.05), h * (y + 0.025), w * 0.32, h * (t - 0.05));
  (g.fillStyle = '#17100d'), g.fillRect(w * 0.495, 0, 3, h), (g.fillStyle = '#a58a55'), g.fillRect(w * 0.45, h * 0.5, 5, h * 0.09);
}
const closed = (g, w, h) => { roller('#8a8a86', '#6c6d6b')(g, w, h), (g.fillStyle = '#5f7688'), g.fillRect(w * 0.3, h * 0.28, w * 0.42, h * 0.16), strokes(g, w * 0.34, h * 0.33, w * 0.34, h * 0.05, '#aebcc6', 8); };
const bronze = (g, w, h) => { ground(g, w, h, '#d5d3cd'), strokes(g, 6, h * 0.2, w - 10, h * 0.6, '#74695c', 9); };
const emblems = (g, w, h) => { ground(g, w, h, '#5b5044'); for (const x of [0.3, 0.75]) (g.fillStyle = '#b9ab94'), g.beginPath(), g.moveTo(w * x - 9, h * 0.2), g.lineTo(w * x + 9, h * 0.2), g.lineTo(w * x + 7, h * 0.6), g.lineTo(w * x, h * 0.85), g.lineTo(w * x - 7, h * 0.6), g.fill(); };
const flag = (g, w, h) => { ground(g, w, h, '#e9ecef'); (g.fillStyle = '#28549a'); for (let k = 0; k < 9; k += 2) g.fillRect((w * k) / 9, 0, w / 9, h); g.fillRect(w * 4 / 9, 0, w * 5 / 9, h * 0.36), (g.fillStyle = '#e9ecef'), g.fillRect(w * 6 / 9, 0, w / 9, h * 0.36), g.fillRect(w * 4 / 9, h * 0.15, w * 5 / 9, h * 0.06); };

const WHITE = 0xdcdad4, SLAB = 0xd9d6cf, BROWN = 0x9c8a7b, IRON = 0x77736d;
const LONG = 29.85, IN = -1.2, upper = [0, 1, 2, 3, 4].map((k) => 6.2 + 3.25 * k);
const at = (u, o) => [-15.9 + 0.5763 * u + 0.8173 * o, 23.4 - 0.8173 * u + 0.5763 * o];
const white = {
  name: 'amalias-filellinon-h1 white', at: AT, seed: 18600, levels: 6, gf: 6.2, fh: 3.25, back: 0, first: 1, paint: WHITE, slab: [0.24, SLAB], worn: 0.15,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[...at(LONG, 0), 1], [...at(28.2, 0), 1], [...at(28.2, IN), 1], [...at(18.76, IN), 1], [...at(18.76, 0), 1], [...at(9.77, 0), 1], [...at(9.77, IN), 1], [...at(0, IN), 2],
    [-26.9, 15.7, 2], [-25.3, 13.4, 2], [-26.6, 12.6, 2], [-24.2, 9.1, 2], [-23.8, 9.4, 1], [-19.6, 3.4, 2], [-20, 3.1, 1], [-18.2, 0.6, 2], [-19.6, -0.4, 1], [-17.3, -3.6, 2], [-16, -2.7, 1], [-12.8, -7.2, 2], [-11.6, -6.3, 2], [-9.8, -8.8, 0]],
  frames: { T: { wall: 0 }, R: { wall: 2 }, M: { wall: 4 }, L: { wall: 6 }, F: { wall: 4, from: [-9.77, 0], to: [20.08, 0] } },
  storeys: { 0: [[1.65, 'blind']], 1: [[1.2, 'blind']], 2: [[9.44, 'flats', { tint: BROWN }]], 3: [[1.2, 'blind']], 4: [[8.99, 'blind']], 5: [[1.2, 'blind']], 6: [[9.77, 'flats', { tint: BROWN }]] },
  plain: [['F', 0, null, -0.8, 6.2, 0, WHITE]],
  panes: [
    ['F', 0.3, 1.4, 0.2, 3.1, 0.05, BIG, SMALL], ['F', 1.75, 5.6, 0.2, 3.1, 0.05, BIG, SMALL, 2], ['F', 5.8, 9.5, 0.2, 3.1, 0.05, BIG, OFFICE, 2],
    ['F', 0.3, 1.4, 4.3, 5.8, 0.05, BIG, OFFICE], ['F', 1.75, 5.5, 4.3, 5.8, 0.05, BIG, OFFICE, 3], ['F', 5.8, 9.5, 4.3, 5.8, 0.05, BIG, OFFICE, 3], ['F', 12.1, 14.5, 4.2, 5.8, 0.05, BIG, OFFICE, 3], ['F', 14.9, 17.6, 4.2, 5.8, 0.05, BIG, OFFICE, 3],
    ...upper.flatMap((y, k) => [['F', 12.3, 14.4, y + 1.2, y + 2.5, 0.04, BIG, OFFICE, 2, k + 1], ['F', 15, 17.1, y + 1.2, y + 2.5, 0.04, BIG, OFFICE, 2, k + 1], ['T', 0.1, 1, y + 1.1, y + 2.5, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['F', 0, 18.7, 5.98, 6.2, 0, 0.18, SLAB], ['F', 0, 9.7, 3.12, 3.36, 0, 0.35, SLAB], ['F', 1.42, 1.72, -0.8, 22.2, -0.25, 0.1, WHITE],
    ['F', -0.3, LONG, 22.42, 22.68, IN, 0.95, SLAB],
    ...upper.flatMap((y) => [['F', 12.2, 14.5, y + 1.1, y + 1.19, 0, 0.12, SLAB], ['F', 14.9, 17.2, y + 1.1, y + 1.19, 0, 0.12, SLAB]]),
    ['F', 26.72, 29.15, 3.35, 4.1, 0, 0.22, 0xc9c7c1], ['F', 23.46, 23.5, 6.9, 9.3, 0.5, 0.54, 0x8c8a86],
  ],
  rails: [['F', 0, LONG, 22.68, 0.85, 0.8, 'bars', 0x8b8984]],
  hedges: [['F', 1.5, 9, 4, 0.9], ['F', 17.8, 29.6, 4, 0.9]],
  boards: [['F', 0.1, 9.6, 3.4, 4.2, 0.06, 'emblems'], ['F', 11.9, 14.9, 3.45, 3.9, 0.05, 'bronze'], ['F', 11.4, 14.4, 0, 3.2, 0.06, 'closed'], ['F', 15.2, 17.6, 0, 3.4, 0.06, 'wood'],
    ['F', 19.2, 29.1, 4.22, 5.95, 0.08, 'waves', 0], ['F', 19.1, 26.65, 2.88, 4.2, 0.2, 'orizon', 0.4], ['F', 19.2, 26.6, 0, 2.86, 0.06, 'shut'], ['F', 26.75, 29.12, 3.4, 4.05, 0.25, 'sky', 0.3], ['F', 26.75, 29.12, 0, 3.33, 0.07, 'kiosk', 0.2], ['F', 23.5, 24.05, 7.7, 9.2, 0.52, 'flag']],
  pictures: { orizon: [700, 124, orizon], waves: [500, 88, waves], sky: [240, 64, sky], kiosk: [235, 330, kiosk], shut: [300, 118, roller('#a9a59b', '#8d897f')], wood: [190, 270, wood], closed: [210, 224, closed], bronze: [300, 45, bronze], emblems: [500, 42, emblems], flag: [54, 146, flag] },
  glows: [['F', 7.6, 1.3, 3, 2, 1.8, 1], ['F', 27.9, 1.2, 2, 1.8, 1.9, 1]],
};

const glass = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#a9c4da'), f.addColorStop(0.5, '#7ea3c4'), f.addColorStop(1, '#5580a8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(235,242,248,.28)'); for (const [x, y, r] of [[0.3, 0.2, 0.5], [0.8, 0.42, 0.45], [0.2, 0.7, 0.4]]) g.beginPath(), g.ellipse(w * x, h * y, w * r, h * 0.05, -0.3, 0, 7), g.fill();
  (g.fillStyle = '#2f3d49'), g.fillRect(w / 2 - 1.5, 0, 3, h); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * k) / 5 - 1.5, w, 3); g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h);
};
// The panes by the pavement mirror the trees and the houses across: nobody sees the offices behind them.
const dark = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8296a0'), f.addColorStop(0.3, '#4a5a5c'), f.addColorStop(0.55, '#26322d'), f.addColorStop(1, '#1b2220'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(62,84,62,.35)' : 'rgba(20,28,24,.4)'), g.beginPath(), g.ellipse((w * ((k * 37) % 100)) / 100, h * (0.35 + ((k * 23) % 50) / 100), w * 0.13, h * 0.05, k, 0, 7), g.fill();
  (g.fillStyle = '#20282a'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.3, w, 3), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h);
};
function lattice(g, w, h) {
  ground(g, w, h, '#1b211f'); (g.strokeStyle = '#4d6158'), (g.lineWidth = 3);
  for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const x = (w * k) / 4 + 4, y = (h * j) / 4 + 4, a = w / 4 - 8, b = h / 4 - 8; g.strokeRect(x, y, a, b), g.strokeRect(x + a * 0.3, y + b * 0.3, a * 0.4, b * 0.4), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a * 0.3, y + b * 0.3), g.moveTo(x + a, y), g.lineTo(x + a * 0.7, y + b * 0.3), g.moveTo(x, y + b), g.lineTo(x + a * 0.3, y + b * 0.7), g.moveTo(x + a, y + b), g.lineTo(x + a * 0.7, y + b * 0.7), g.stroke(); }
}
function louvres(g, w, h) {
  ground(g, w, h, '#7f8c7c'); (g.fillStyle = '#4c4a42'), g.fillRect(w * 0.06, h * 0.02, w * 0.88, h * 0.15), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (const x of [0.1, 0.55]) for (const y of [0.21, 0.43, 0.65]) { (g.fillStyle = '#5b5f50'), g.fillRect(w * x, h * y, w * 0.35, h * 0.17), (g.fillStyle = '#8f8a70'); for (let k = 0; k < 7; k++) g.fillRect(w * x + 2, h * (y + 0.01 + 0.023 * k), w * 0.35 - 4, 2); }
}

const TAN = 0xb99c6c, PINK = 0xa58f8c, GREENISH = 0x8fa39b;
const E = 27.4, N = 28.77;
/** Both street fronts have the same drawing, 30.2 wide, only drawn together a little differently. `past`: how far the last pier goes round the corner. */
function front(F, wide, past) {
  const k = wide / 30.2, U = (n) => n * k, strips = [[2.45, 4.2], [6, 7.7], [22.5, 24.2], [26, 27.75]], cols = [[9.6, 10.55], [11.4, 12.35], [13.3, 14.2], [14.65, 15.55], [16, 16.9], [17.85, 18.8], [19.65, 20.6]];
  const piers = [[0, 2.45], [4.2, 6], [7.7, 8.9], [21.3, 22.5], [24.2, 26], [27.75, 30.2]], p = { panes: [], boxes: [], boards: [], rounds: [] };
  const pane = (a, z, y0, y1, st, n = 1) => p.panes.push([F, U(a), U(z), y0, y1, 0.04, BIG, OFFICE, n, st]), box = (a, z, y0, y1, o0, o1, c) => p.boxes.push([F, U(a), U(z), y0, y1, o0, o1, c]);
  for (const [a, z] of piers) {
    const end = z === 30.2 ? z + past / k : z;
    box(a, end, 2.1, 23.3, 0, 0.35, TAN), box(a, end, -0.8, 2.1, 0, 0.46, PINK), box(a, end, 21.2, 21.4, 0.35, 0.45, PINK), box(a, end, 2.95, 3.12, 0.35, 0.37, PINK);
    const m = (a + z) / 2; box(m - 0.05, m + 0.05, 2.1, 21.2, 0.35, 0.365, 0x94794d);
    for (const s of [-0.45, 0.45]) p.rounds.push([F, U(m + s), 0.02, 0.32, 23.3, 23.7, 0xc2a981]);
  }
  for (const [a, z] of strips) {
    p.boards.push([F, U(a), U(z), 8.05, 16.3, 0.06, 'glass', 0]);
    p.boards.push([F, U(a), U(z), 0.5, 4.75, 0.05, 'dark', 0], [F, U(a), U(z), 5, 6.5, 0.05, 'dark', 0]), pane(a, z, 6.6, 8.0, 1), pane(a, z, 16.35, 17.9, 4), pane(a, z, 19.5, 21, 5);
    box(a, z, 17.95, 19.45, 0, 0.12, PINK), box(a, z, 21.05, 22.7, 0, 0.12, PINK), box(a, z, 4.75, 5, 0, 0.1, GREENISH), box(a, z, -0.8, 0.5, 0, 0.12, 0xaeaaa4);
  }
  cols.forEach(([a, z], i) => {
    const mid = i > 1 && i < 5;
    pane(a, z, 19.5, 21, 5), box(a - 0.1, z + 0.1, 19.36, 19.48, 0, 0.12, PINK), pane(a, z, 6.35, 8, 1);
    if (!mid) pane(a, z, 16.35, 17.9, 4), pane(a, z, 13.1, 14.7, 3), box(a - 0.1, z + 0.1, 16.2, 16.33, 0, 0.12, PINK), box(a - 0.1, z + 0.1, 12.95, 13.08, 0, 0.12, PINK), p.boards.push([F, U(a), U(z), 0.5, 4.6, 0.05, 'dark', 0]), box(a, z, -0.8, 0.5, 0, 0.12, PINK);
    if (i !== 3) pane(a, z, 9.8, 11.4, 2), box(a - 0.1, z + 0.1, 9.66, 9.78, 0, 0.12, PINK);
    if (i === 2 || i === 4) p.boards.push([F, U(a), U(z), 13.1, 16.3, 0.05, 'glass', 0]);
    if (i === 3) p.boards.push([F, U(a), U(z), 8.05, 14.6, 0.05, 'glass', 0]);
  });
  pane(13.3, 16.9, 16.35, 17.9, 4, 3);
  p.boards.push([F, U(13.3), U(16.9), 0, 4.4, 0.05, 'lattice', 0]);
  for (const [a, z] of [[8.9, 9.6], [10.55, 11.4], [12.35, 13.3], [16.9, 17.85], [18.8, 19.65], [20.6, 21.3]]) box(a, z, -0.8, 2.1, 0, 0.3, PINK), box(a, z, 2.1, 4.7, 0, 0.18, TAN);
  for (const m of [9.9, 12, 14.05, 16.15, 18.2, 20.3]) box(m - 0.42, m + 0.42, 4.75, 5.6, 0, 2.3, PINK), box(m - 0.22, m + 0.22, 4.95, 5.4, 2.3, 2.6, 0xc7adaf);
  box(9.3, 20.9, 3.4, 3.46, 0.3, 2.9, GREENISH), box(9.3, 20.9, 3.3, 3.56, 2.9, 2.98, 0x5d6f68);
  box(12.6, 17.6, 22.7, 23.05, -0.4, 0.2, PINK), box(13.6, 16.6, 23.05, 23.3, -0.4, 0.2, PINK), box(8.9, 21.3, 22.5, 22.72, 0, 0.14, PINK);
  box(3, 27.2, 22.7, 24.4, -5, -3, TAN), box(3, 27.2, 24.95, 25.05, -5, -2.6, GREENISH);
  for (const m of [3.2, 9.2, 15.1, 21, 27]) box(m - 0.08, m + 0.08, 24.4, 24.95, -2.9, -2.75, GREENISH);
  return p;
}
const e = front('E', E, 0.35), n = front('N', N, 0);
const both = (what) => [...e[what], ...n[what]];
const tan = {
  name: 'amalias-filellinon-h1 tan', at: AT, seed: 18601, style: 2, levels: 6, gf: 6.3, fh: 3.28, back: 0, first: 1, paint: TAN, slab: [0.2, PINK],
  ring: [[16.5, -23.8, 1], [1.3, -1, 0], [-8.6, -7.9, 2], [-0.1, -20, 2], [-4.6, -23.1, 0], [-2, -26.9, 2], [-0.4, -25.8, 2], [1.4, -28.4, 0], [-10.2, -36.4, 1], [-7.3, -40, 1]],
  frames: { E: { wall: 0 }, C: { wall: 8 }, N: { wall: 9 } },
  storeys: { 0: [[E, 'blind']], 8: [[4.6, 'blind']], 9: [[N, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.3, 0, TAN], ['N', 0, null, -0.8, 6.3, 0, TAN], ['C', 0, null, -0.8, 6.3, 0, TAN]],
  panes: both('panes'), rounds: both('rounds'),
  boxes: [...both('boxes'), ['C', 0, 1.5, -0.8, 2.1, 0, 0.12, PINK], ['C', 3.1, 4.6, -0.8, 2.1, 0, 0.12, PINK], ['C', 0, 4.6, 2.95, 3.12, 0, 0.03, PINK], ['C', 1.4, 3.2, 4.5, 5.3, 0, 0.7, PINK]],
  boards: [...both('boards'), ['C', 1.55, 3.05, 0, 4.3, 0.05, 'louvres']],
  pictures: { glass: [110, 560, glass], dark: [150, 360, dark], lattice: [300, 400, lattice], louvres: [140, 400, louvres] },
  hedges: [['E', 12.4, 19.5, 4, 0.9]],
  street: [['mulberry', 'N', 29.5, 3.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 18600: white, 18601: tan } };
