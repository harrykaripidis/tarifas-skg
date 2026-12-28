// Διπύλου with Λεωκορίου in Ψυρρή. Measured on Mapillary 959731287894344, 400229485252450, 119020597434054, 148813917650835, 579676246909207, 731315944889446, 696586544873984 and 1190870574984664 (April 2022).
// The cameras stand some metres off in the data, so widths are shares of each front and heights follow from them; the party wall of flats and red house is moved to where their shares put it.
import { ground, says } from './draw.js';

const AT = [-1236, -419];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

/** Tags as one sees them from a cab: strokes, no words. */
const tags = (g, r, x, y, w, h, n, cols) => {
  g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * r(), b = y + h * r(); const s = 5 + 6 * r();
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 1.5 + r()), g.beginPath(), g.moveTo(a, b);
    for (let i = 0; i < 9; i++) (a += s * (0.2 + 0.5 * r())), g.quadraticCurveTo(a + s * (r() - 0.7), b - s * r(), a, b + s * (r() - 0.5) * 1.6);
    g.stroke();
  }
};
/** A mural of fat slanting blocks that lie over each other, with slits: anything round in them looks like eyes. */
const mural = (g, r, x, y, w, h, n, col, edge, halo) => {
  const b = w / n; g.lineJoin = 'round';
  const cut = Array.from({ length: n }, () => [r(), r(), r(), r()]);
  const shape = (k) => {
    const [p, q, s, t] = cut[k], a = x + b * k; g.beginPath();
    [[0.12 - 0.2 * p, 0.16 * q], [0.5, 0.04 + 0.1 * s], [1.05 + 0.1 * t, 0.16 * p], [1 + 0.1 * q, 0.36], [0.74, 0.42 + 0.06 * t], [1.06, 0.6 + 0.08 * s], [1.02 + 0.12 * p, 0.98 - 0.12 * q], [0.62, 0.88 + 0.08 * p], [0.3 + 0.1 * t, 1], [-0.08, 0.92 - 0.1 * s], [0.14, 0.56], [-0.06 + 0.1 * q, 0.42]].forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](a + b * u, y + h * v)); g.closePath();
  };
  if (halo) for (let k = 0; k < n; k++) shape(k), (g.strokeStyle = halo), (g.lineWidth = h * 0.18), g.stroke();
  for (let k = 0; k < n; k++) {
    shape(k), (g.strokeStyle = edge), (g.lineWidth = h * 0.09), g.stroke(), (g.fillStyle = Array.isArray(col) ? col[k % col.length] : col), g.fill();
    const a = x + b * k, [p, q] = cut[k]; (g.lineWidth = h * 0.035), g.beginPath(), g.moveTo(a + b * 0.4, y + h * (0.28 + 0.06 * p)), g.lineTo(a + b * (0.62 + 0.1 * q), y + h * 0.25), g.moveTo(a + b * 0.34, y + h * 0.72), g.lineTo(a + b * 0.66, y + h * (0.66 + 0.08 * q)), g.lineTo(a + b * 0.68, y + h * 0.78), g.stroke();
    (g.strokeStyle = 'rgba(255,255,255,.5)'), (g.lineWidth = 2), g.beginPath(), g.moveTo(a + b * 0.2, y + h * 0.24), g.lineTo(a + b * 0.46, y + h * 0.14), g.stroke();
  }
};
/** Corrugated sheets round the empty plot. */
const sheets = (g, w, h) => { ground(g, w, h, '#b5b1a9'); for (let x = 0; x < w; x += 9) box(g, 'rgba(70,66,62,.3)', x, 0, 3, h), box(g, 'rgba(255,255,255,.25)', x + 5, 0, 2, h); };
const louvres = (g, x, y, w, h, col, dark) => { box(g, col, x, y, w, h); for (let k = y + 6; k < y + h - 5; k += 4) box(g, dark, x + 3, k, w - 6, 1.5); };
const glazing = (g, x, y, w, h, nx, ny, bar) => { box(g, '#20262a', x, y, w, h), box(g, 'rgba(180,200,210,.2)', x, y, w * 0.4, h * 0.6); for (let k = 0; k <= nx; k++) box(g, bar, x + (w * k) / nx - 1.5, y, 3, h); for (let k = 0; k <= ny; k++) box(g, bar, x, y + (h * k) / ny - 1.5, w, 3); };

const GREY = '#8d857e', SLAT = '#6c655f';
const open = (g, w, h) => { ground(g, w, h, '#5d5853'), glazing(g, w * 0.27, 3, w * 0.46, h - 6, 2, 4, GREY), louvres(g, 0, 0, w * 0.26, h, GREY, SLAT), louvres(g, w * 0.74, 0, w * 0.26, h, GREY, SLAT); };
const casement = (g, w, h) => { ground(g, w, h, '#4f4e4d'), glazing(g, w * 0.2, 4, w * 0.6, h - 6, 2, 4, '#6b6a68'), louvres(g, 0, 0, w * 0.17, h, '#77736e', '#55514d'), louvres(g, w * 0.83, 0, w * 0.17, h, '#77736e', '#55514d'); };
const closed = (col, dark) => (g, w, h) => { ground(g, w, h, dark); for (const x of [0.03, 0.51]) louvres(g, w * x, 3, w * 0.46, h - 6, col, dark); };
const panelled = (g, w, h) => {
  ground(g, w, h, GREY), box(g, '#25282a', w * 0.08, h * 0.03, w * 0.84, h * 0.15); (g.strokeStyle = '#77716b'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 5; k++) g.arc(w * (0.18 + 0.16 * k), h * 0.15, w * 0.09, 3.14, 0); g.stroke();
  box(g, SLAT, 0, h * 0.2, w, 3), box(g, SLAT, w / 2 - 1, h * 0.27, 3, h); g.strokeStyle = SLAT; for (const x of [0.1, 0.56]) for (const [y, a] of [[0.31, 0.38], [0.73, 0.22]]) g.strokeRect(w * x, h * y, w * 0.34, h * a);
};
const glassdoor = (g, w, h) => {
  ground(g, w, h, GREY), glazing(g, w * 0.07, h * 0.02, w * 0.86, h * 0.13, 2, 1, GREY), glazing(g, w * 0.07, h * 0.2, w * 0.86, h * 0.52, 4, 5, '#9a928b');
  for (const [x, y] of [[0.12, 0.43], [0.34, 0.53], [0.56, 0.45], [0.76, 0.55]]) box(g, '#d9dad6', w * x, h * y, w * 0.13, h * 0.08);
  (g.strokeStyle = SLAT), (g.lineWidth = 2); for (const x of [0.1, 0.54]) g.strokeRect(w * x, h * 0.77, w * 0.36, h * 0.19); box(g, SLAT, w / 2 - 1, h * 0.17, 3, h);
};

const YELLOW = 0xecd5a0, DADO = 0xa9abb0, IRON = 0x2a2929;
const canopy = (f, a, z, y, posts) => [[f, a, z, y, y + 0.05, 0.02, 1.4, 0x737673], [f, a, z, y - 0.1, y + 0.12, 1.4, 1.45, IRON], ...posts.flatMap((u) => [[f, u, u + 0.05, y - 0.7, y, 0, 0.05, IRON], [f, u, u + 0.05, y - 0.09, y - 0.01, 0.05, 1.4, IRON], [f, u, u + 0.05, y - 0.38, y - 0.09, 0.3, 0.35, IRON]])];
const corner = {
  name: 'dipylou-leokoriou yellow', at: AT, seed: 5021, levels: 2, gf: 4.3, fh: 4.3, back: 0, first: 1, paint: YELLOW, slab: [0.2, 0xe6dcc4],
  ring: [[-9.9, 10.4, 1], [-1.4, 6.1, 1], [4.2, 17.1, 2], [0.2, 19.1, 2], [-1.6, 15.6, 2], [-6, 17.9, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, T: { wall: 3 }, U: { wall: 4 }, V: { wall: 5 } },
  storeys: { 0: [[9.53, 'blind']], 1: [[12.35, 'blind']], 2: [[4.48, 'blind']], 3: [[3.94, 'blind']], 4: [[4.97, 'blind']], 5: [[8.46, 'blind']] },
  plain: [['N', 0, null, -0.8, 1.05, 0, DADO], ['N', 0, null, 1.05, 4.3, 0, YELLOW], ['E', 0, 1.9, -0.8, 1, 0, DADO], ['E', 1.9, 5.5, -0.8, 1, 0, YELLOW], ['E', 5.5, null, -0.8, 1, 0, DADO], ['E', 0, null, 1, 4.3, 0, YELLOW], ...['S', 'T', 'U', 'V'].map((f) => [f, 0, null, -0.8, 4.3, 0, YELLOW])],
  boxes: [
    ...canopy('N', -1.4, 8.9, 3.82, [0.4, 3, 5.7, 8.7]), ...canopy('E', 8.6, 12.34, 3.8, [8.7, 11.3]),
    ['N', 0.6, 5.6, 4.62, 4.8, 0, 0.95, 0xd9d2c4], ['E', 0, 1.9, 2.66, 2.74, 0, 0.05, 0xd6bb82], ['E', 0.1, 0.2, 0, 8.2, 0, 0.1, 0xd9c692], ['N', 9.3, 9.4, 0, 8.2, 0, 0.1, 0xd9c692],
    ['N', -0.35, 9.5, 8.15, 8.62, 0, 0.35, 0xeadfc6], ['E', 0, 12.34, 8.16, 8.61, 0, 0.35, 0xeadfc6], ['N', 0.1, 9.4, 8.6, 9.15, -0.4, -0.1, 0xe2cda0], ['E', 0.1, 12.2, 8.6, 9.14, -0.4, -0.12, 0xe2cda0],
  ],
  rails: [['N', 0.65, 5.55, 4.8, 0.95, 0.9, 'bars', IRON]],
  boards: [
    ...[[0.9, 2.4], [3.6, 5.1], [6.3, 7.7]].map(([a, z]) => ['N', a, z, 0.02, 3.35, 0.05, 'glassdoor', 0.05]), ['N', 6.35, 7.65, 0.05, 0.95, 0.08, 'sheet'],
    ...[[0.8, 2.5], [3.6, 5.3]].map(([a, z]) => ['N', a, z, 4.82, 6.75, 0.05, 'open']), ['N', 6.1, 7.8, 5.05, 6.75, 0.05, 'open'],
    ...[[0.3, 1.7], [3.4, 5.1], [5.6, 7.3], [9.2, 10.9]].map(([a, z]) => ['E', a, z, 5.05, 6.75, 0.05, 'open']),
    ['E', 0.67, 1.4, 0, 1.95, 0.05, 'small'], ['E', 3.45, 5.15, 2, 3.5, 0.05, 'open'], ['E', 3.9, 4.75, 0.1, 1.15, 0.05, 'cellar'], ['E', 5.8, 7.15, 0, 3.35, 0.05, 'panelled'], ['E', 9.4, 10.8, 0.02, 3.35, 0.05, 'glassdoor', 0.05],
  ],
  pictures: {
    glassdoor: [130, 290, glassdoor], open: [150, 170, open], panelled: [130, 310, panelled], small: [70, 180, closed(GREY, SLAT)],
    cellar: [80, 100, (g, w, h) => (ground(g, w, h, GREY), glazing(g, 6, 6, w - 12, h - 12, 2, 2, GREY), box(g, '#17855f', w * 0.56, h * 0.12, w * 0.3, h * 0.72))],
    sheet: [130, 90, (g, w, h) => (ground(g, w, h, '#625c58'), tags(g, dice(7), 5, 20, w * 0.75, h * 0.6, 9, ['#c9c6c2', '#1d1c1c']))],
  },
  street: [['cabinet', 'N', 0.3, 0.5]],
};

const F = 8.22;
const low = {
  name: 'dipylou-leokoriou tiles', at: AT, seed: 3530, levels: 2, gf: 2.6, fh: 2.65, back: 0, first: 1, paint: 0xdfc58c, slab: [0.2, 0xd8cdb2],
  // The west of the plot is a yard behind a low wall: the house itself begins beside it.
  ring: [[-17.7, -7.4, 2], [-7.6, -12.8, 0], [-2.3, -3.6, 1], [-9.52, 0.33, 2], [-12.38, -4.94, 2], [-15.46, -3.27, 0]],
  frames: { N: { wall: 2 }, W: { wall: 3 }, Y: { wall: 4 }, B: { wall: 0 } },
  storeys: { 0: [[11.45, 'blind']], 2: [[F, 'blind']], 3: [[6, 'blind']], 4: [[3.5, 'blind']] },
  plain: ['N', 'W', 'Y', 'B'].map((f) => [f, 0, null, -0.8, 2.6, 0, 0xdfc58c]),
  boxes: [
    ['N', -3.45, -0.02, -0.8, 2.6, -5.9, -0.02, 0xd9bf88], ['N', -0.1, F, 5.72, 5.9, 0, 0.3, 0xd2bb8b], ['N', -0.1, F, 5.9, 6, 0, 0.42, 0x9c4a35],
    ['N', 0.12, 0.22, 0, 5.75, 0, 0.1, 0x4a2f2a], ['N', 7.95, 8.05, 0, 5.75, 0, 0.1, 0x4a2f2a], ['N', 2.7, 5.1, 1.84, 1.96, 0, 0.75, 0xd6ccb8], ['N', 5.85, 7, 1.95, 2.6, 0, 0.03, 0xd6bb82], ['N', 0.95, 2.1, 1.95, 2.6, 0, 0.03, 0xd6bb82],
  ],
  rails: [['N', 2.75, 5.05, 1.96, 0.9, 0.7, 'bars', 0x55595c], ['N', -3.4, -0.1, 2.6, 0.8, -0.15, 'bars', IRON]],
  boards: [
    ['N', 0.95, 2.1, 2.65, 4.5, 0.05, 'casement'], ['N', 3.35, 4.5, 1.98, 4.5, 0.05, 'casement'], ['N', 5.85, 7, 2.65, 4.5, 0.05, 'casement'], ...[[1.05, 2], [3.45, 4.4], [5.95, 6.9]].map(([a, z]) => ['N', a, z, 0.06, 1.3, 0.05, 'closed']),
    ['N', -3.1, -1.6, 0, 2, 0.02, 'gate'], ['N', -0.1, F, 5.98, 6.9, 0.42, 'tiles', 0, 2.6],
  ],
  pictures: {
    casement: [110, 185, casement], closed: [90, 120, closed('#8b8178', '#6a625b')], gate: [130, 175, closed('#a99c80', '#85795f')],
    tiles: [512, 128, (g, w, h) => { ground(g, w, h, '#a9543c'); for (let x = 0; x < w; x += 10) box(g, 'rgba(60,20,12,.45)', x, 0, 3, h), box(g, 'rgba(255,190,150,.25)', x + 5, 0, 3, h); for (let y = 0; y < h; y += 16) box(g, 'rgba(60,20,12,.35)', 0, y, w, 2); }],
  },
  street: [['bollard', 'N', 1.6, 1.8], ['bollard', 'N', 5.4, 1.8]],
};

function church(g, w, h) { // the name over the trade is a person's: strokes only
  ground(g, w, h, '#1b1c1c'); const s = h * 0.52; box(g, '#174534', 0, 0, w, s), box(g, 'rgba(0,0,0,.18)', 0, s * 0.8, w, s * 0.2);
  for (let k = 0; k < 13; k++) box(g, '#d9ddd2', w * (0.2 + 0.052 * k), s * 0.33, w * 0.034, s * 0.035), box(g, '#d9ddd2', w * (0.2 + 0.052 * k), s * 0.42, w * 0.034, s * 0.035);
  says(g, 'ΕΚΚΛΗΣΙΑΣΤΙΚΑ', w * 0.55, s * 0.65, w * 0.66, 'plain', s * 0.14, '#dfe3d8'), tags(g, dice(5), w * 0.3, s * 0.86, w * 0.4, 8, 5, ['#c8d0c8', '#8a9a3c']);
  for (let y = s + 8; y < h; y += 7) box(g, '#2c2d2d', 0, y, w, 2);
  for (const x of [0, 0.5, 0.985]) box(g, '#9a9a96', w * x, s, w * 0.015, h - s); box(g, '#9a9a96', 0, s, w, 5);
  for (const [x, y, c] of [[0.33, 0.72, '#c9584f'], [0.41, 0.65, '#e4e4e0'], [0.6, 0.65, '#e4e4e0'], [0.69, 0.71, '#c9584f']]) box(g, '#e8e6e2', w * x, h * y, 20, 24), box(g, c, w * x + 3, h * y + 4, 14, 12);
}
const PALE = 0xdad5c9;
const flats = {
  name: 'dipylou-leokoriou flats', at: AT, seed: 3537, levels: 5, gf: 4.3, fh: 2.9, back: 1, first: 1, sun: true, paint: PALE, slab: [0.2, 0xd8d3c8], flats: { rail: 'bars', iron: 0x34383a, cloth: 0xd8d3c4, stripes: false },
  ring: [[-9.6, -16.3, 2], [-1.4, -20.75, 0], [5.48, -8.15, 1], [-2.3, -3.6, 0]],
  frames: { N: { wall: 2 }, B: { wall: 0 } },
  storeys: { 2: [[1.1, 'blind'], [7.9, 'flats'], [9.01, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, 0xcfc7b4], ['B', 0, null, -0.8, 4.3, 0, PALE]],
  boxes: [
    ['N', 0, 0.7, -0.8, 1, 0, 0.12, 0xa3a09c], ['N', 0, 0.7, 1, 4.1, 0, 0.12, 0xd6ceb9], ['N', 5.32, 5.9, -0.8, 1, 0, 0.12, 0xa3a09c], ['N', 5.32, 5.9, 1, 4.1, 0, 0.12, 0xd6ceb9], ['N', 7.45, 8.98, -0.8, 1, 0, 0.12, 0xa3a09c], ['N', 7.45, 8.98, 1, 4.1, 0, 0.12, 0xd6ceb9],
    ['N', 1.1, 7.9, 12.82, 13.04, 0, 1.2, 0xd8d3c8], ['N', 1.2, 7.8, 13.7, 14.6, 1.02, 1.08, 0x7a5a48], ['N', 0.4, 1, 4.45, 5, 0, 0.35, 0xd6d6d0],
  ],
  rails: [['N', 1.1, 7.9, 13.04, 0.7, 1.15, 'bars', 0x34383a]],
  cloths: [['N', 4.4, 7.8, 9.8, 1.5, 0.4, 0xdcd7ca]],
  boards: [['N', 0.75, 5.28, 0, 3.85, 0.06, 'church'], ['N', 5.95, 7.4, 0, 3.5, 0.05, 'entry', 0.05]],
  pictures: { church: [470, 400, church], entry: [130, 310, (g, w, h) => { ground(g, w, h, '#2b2523'), box(g, '#4b3d37', w * 0.06, h * 0.02, w * 0.88, h * 0.96), box(g, '#1d2022', w * 0.12, h * 0.05, w * 0.76, h * 0.9); for (let x = 0.16; x < 0.88; x += 0.09) box(g, '#8c8a86', w * x, h * 0.4, 2, h * 0.52); box(g, '#8c8a86', w * 0.12, h * 0.4, w * 0.76, 3), box(g, '#8c8a86', w * 0.12, h * 0.66, w * 0.76, 3); }] },
  street: [['bollard', 'N', 1, 1.8], ['bollard', 'N', 6.6, 1.8], ['basket', 'N', 4.9, 1.8]],
};

const RED = 0xc98d8a, CLAY = '#733c43', OCHRE = 0xd9b178;
const redwin = (g, w, h) => { ground(g, w, h, '#d9b178'), closed('#c4b8a2', '#6f6353')(g, w, h), (g.strokeStyle = '#d9b178'), (g.lineWidth = 16), g.strokeRect(0, 0, w, h); };
const reddoor = (g, w, h) => { ground(g, w, h, '#d9b178'), box(g, '#b98f58', w * 0.17, h * 0.26, w * 0.66, h * 0.74), box(g, '#cfc7b2', w * 0.22, h * 0.29, w * 0.56, h * 0.71), glazing(g, w * 0.25, h * 0.31, w * 0.5, h * 0.12, 2, 1, '#b5ac98'), glazing(g, w * 0.3, h * 0.48, w * 0.4, h * 0.2, 2, 1, '#b5ac98'), box(g, '#a79e8a', w / 2 - 1, h * 0.45, 3, h), tags(g, dice(31), w * 0.1, h * 0.7, w * 0.7, h * 0.22, 12, ['#23201f', '#2f6f9a', '#23201f']); };
function east(g, w, h) {
  const r = dice(23), m = w / 14.3; ground(g, w, h, CLAY);
  tags(g, r, 0, h * 0.04, w * 0.96, h * 0.3, 46, ['#2b2326', '#2b2326', '#b03345', '#4b86a0', '#c9b9b9']);
  mural(g, r, 0.15 * m, h * 0.37, 3 * m, h * 0.6, 4, '#b9b7b4', '#232021'), mural(g, r, 5 * m, h * 0.34, 5.5 * m, h * 0.62, 4, ['#2f8fae', '#3aa0ba'], '#e6e6e4', '#1c191c'), mural(g, r, 12.75 * m, h * 0.34, 1.5 * m, h * 0.6, 2, '#1d1b1d', '#d9d6d4');
}
const corners = (col, side) => (g, w, h) => { const r = dice(side); ground(g, w, h, CLAY), tags(g, r, 0, 4, w * 0.95, h * 0.35, 20, ['#2b2326', '#5b6fa8', '#b03345', '#2b2326']), side === 3 ? mural(g, r, 4, h * 0.4, w * 0.48, h * 0.56, 2, col, '#e9ece8') : mural(g, r, w * 0.55, h * 0.34, w * 0.42, h * 0.62, 2, col, '#2b2326'); };
const red = {
  name: 'dipylou-leokoriou red', at: AT, seed: 3524, levels: 2, gf: 2.7, fh: 2.6, back: 0, first: 1, paint: RED, slab: [0.2, OCHRE],
  ring: [[-1.4, -20.75, 2], [5.6, -24.5, 1], [12.5, -11.9, 1], [5.48, -8.15, 0]],
  frames: { E: { wall: 1 }, N: { wall: 2 }, B: { wall: 0 } },
  storeys: { 0: [[7.94, 'blind']], 1: [[14.37, 'blind']], 2: [[7.96, 'blind']] },
  plain: ['N', 'E', 'B'].map((f) => [f, 0, null, -0.8, 2.7, 0, RED]),
  boxes: [
    ['N', 0, 8.3, 5.15, 5.85, 0, 0.3, 0xdfc08e], ['E', 0, 14.35, 5.16, 5.84, 0, 0.3, 0xdfc08e], ['N', 0, 8.45, 5.85, 6.05, 0, 0.45, 0x8a3b33], ['E', 0, 14.35, 5.86, 6.04, 0, 0.45, 0x8a3b33],
    ['N', 3, 5.05, 4, 4.2, 0, 0.28, OCHRE], ['N', 1.5, 2.95, 1.6, 1.74, 0, 0.16, OCHRE], ['N', 5.2, 6.65, 1.6, 1.74, 0, 0.16, OCHRE], ['N', 1.55, 2.85, 4.9, 5.02, 0, 0.14, OCHRE], ['N', 5.3, 6.6, 4.9, 5.02, 0, 0.14, OCHRE], ['N', 3, 5.05, -0.4, 0.16, 0, 0.35, 0xc9c3b6],
    ['E', 3, 5.1, 2.05, 2.2, 0, 0.18, OCHRE], ['E', 10.6, 12.6, 2.05, 2.2, 0, 0.18, OCHRE], ...[[3, 4.9], [7.25, 9.1], [10.7, 12.6]].map(([a, z]) => ['E', a, z, 4.9, 5.02, 0, 0.14, OCHRE]),
  ],
  boards: [
    ['N', 3.1, 4.95, 0.16, 4, 0.05, 'reddoor'], ['N', 3.77, 4.29, 4.42, 4.94, 0.04, 'eye'], ['N', 0.02, 3.08, 0, 2.05, 0.03, 'teal'], ['N', 4.97, 7.94, 0, 2.05, 0.03, 'lemon'],
    ...[[1.6, 2.8], [5.35, 6.55]].flatMap(([a, z]) => [['N', a, z, 2.75, 4.9, 0.05, 'redwin'], ['N', a, z, 0.15, 1.6, 0.07, 'redlow']]),
    ['E', 0.03, 14.33, 0, 3, 0.03, 'east'], ...[[3.1, 4.8], [7.35, 9], [10.8, 12.5]].map(([a, z]) => ['E', a, z, 3.02, 4.9, 0.05, 'redwin']), ['E', 3.15, 4.75, 0, 2.05, 0.06, 'redlow'], ['E', 10.75, 12.45, 0, 2.05, 0.06, 'pale'],
  ],
  pictures: {
    reddoor: [180, 370, reddoor], redwin: [120, 200, redwin], redlow: [120, 145, (g, w, h) => (redwin(g, w, h), tags(g, dice(11), 14, 30, w * 0.6, h * 0.5, 6, ['#2b2326', '#2f6f9a']))],
    pale: [150, 190, (g, w, h) => (ground(g, w, h, '#d9b178'), box(g, '#cfc7b2', w * 0.16, h * 0.08, w * 0.6, h * 0.92), box(g, '#7f9a8c', w * 0.28, h * 0.16, w * 0.36, h * 0.34), tags(g, dice(13), w * 0.76, h * 0.3, 14, h * 0.4, 5, ['#2b2326']))],
    eye: [64, 64, (g, w, h) => { ground(g, w, h, CLAY); for (const [q, c] of [[0.48, '#e2c492'], [0.32, '#2c2526']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, h / 2, w * q, 0, 7), g.fill(); }],
    teal: [300, 200, corners('#4fb3a0', 3)], lemon: [300, 200, corners('#dfc032', 5)], east: [700, 147, east],
  },
};

const WL = 8.27, DL = 9.04, TIN = 0xaaa69e;
const wire = (f, l) => [...Array.from({ length: 6 }, (_, k) => [f, 0.1 + ((l - 0.25) * k) / 5, 0.16 + ((l - 0.25) * k) / 5, 2.5, 3.3, -0.14, -0.08, 0x8a8884]), ...[2.72, 2.95, 3.2].map((y) => [f, 0.1, l - 0.1, y, y + 0.025, -0.12, -0.1, 0x9b9994])];
const plot = {
  name: 'dipylou-leokoriou fence', at: AT, seed: 4999, levels: 1, gf: 1.6, fh: 3, back: 0, first: 1, paint: TIN, slab: [0.05, TIN],
  // No house: the plot is empty behind corrugated sheets, so the ring is only the thickness of the fence; the game sets a parapet of 0.9 on every roof, hence gf 1.6 for sheets of 2.5.
  ring: [[13.1, 6.8, 1], [8.7, -0.2, 1], [16.3, -5.1, 2], [16.44, -4.89, 2], [9.05, -0.12, 2], [13.31, 6.67, 2]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, a: { wall: 2 }, b: { wall: 3 }, c: { wall: 4 }, d: { wall: 5 } },
  storeys: {},
  plain: ['W', 'N', 'a', 'b', 'c', 'd'].map((f) => [f, 0, null, -0.8, 1.6, 0, TIN]),
  boxes: [...wire('W', WL), ...wire('N', DL)],
  boards: [['W', 0.02, WL - 0.02, 0, 2.5, 0.04, 'green'], ['N', 0.02, DL - 0.02, 0, 2.5, 0.04, 'white']],
  pictures: {
    green: [700, 212, (g, w, h) => { const r = dice(41); sheets(g, w, h), tags(g, r, w * 0.55, 12, w * 0.4, 45, 12, ['#c23a4a', '#2a3550', '#c23a4a']), mural(g, r, 8, h * 0.2, w * 0.23, h * 0.76, 2, '#d9772c', '#5a2660', '#a8508c'), mural(g, r, w * 0.29, h * 0.22, w * 0.6, h * 0.74, 5, ['#3f8446', '#35773f', '#3f8446', '#35773f', '#2a8f96'], '#141416', '#6e2338'); }],
    white: [700, 194, (g, w, h) => { const r = dice(43); sheets(g, w, h), tags(g, r, 4, 8, w * 0.95, 34, 26, ['#24232a', '#3f9f8a', '#b8323c', '#3b6ea8']), mural(g, r, w * 0.05, h * 0.24, w * 0.34, h * 0.7, 4, '#d3d0cd', '#3a3f58'), mural(g, r, w * 0.5, h * 0.24, w * 0.44, h * 0.7, 4, '#c79c62', '#2c3558'); box(g, '#8d8a84', w * 0.44, 0, 4, h), box(g, '#ece8e4', w * 0.74, h * 0.36, 62, 44), box(g, '#b3303a', w * 0.74, h * 0.36, 62, 13); for (let k = 0; k < 3; k++) box(g, '#77706c', w * 0.74 + 8, h * 0.36 + 20 + 7 * k, 46, 2); }],
  },
  street: [['mulberry', 'W', -1.6, 2, 1.25], ['bollard', 'W', 5.5, 1.6], ['bollard', 'W', 7.6, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_25': { 5021: corner, 3530: low, 3537: flats, 3524: red, 4999: plot } };
