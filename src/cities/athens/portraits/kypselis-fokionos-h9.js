// The lime-green house of the language school, Κυψέλη, near Φωκίωνος Νέγρη. Measured on Mapillary 3389631937990084, 2663411143793895 and 154856690474898 (July 2022).
// The photographs stand about 1.8 m off the map along the street: the widths here are the photographed ones, brought to the length of the map's wall.
import { ground, says } from './draw.js';

const AT = [332, -2618];
const LIME = 0xb0ea74, BLUE = 0x1d3c86, NAVY = 0x1b2a5c, SLAB = 0xc9cbc2, SOFFIT = 0xa3a99a;
const shadow = '#86bb52', blue = '#1d3f94', dark = '#141a2c';

/** Lines of small print that nobody can read from the street. */
const print = (g, x, y, w, h, n, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + w * 0.06 * (k % 3), y + (h * k) / n, w * (0.95 - 0.12 * (k % 3)), Math.max(1.5, (h / n) * 0.45)); };
const badge = (g, x, y, r) => { (g.fillStyle = '#f2f2ee'), g.beginPath(), g.arc(x, y, r * 1.25, 0, 7), g.fill(), (g.fillStyle = '#24408f'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#f2f2ee'), g.fillRect(x - r * 0.6, y - r * 0.25, r * 1.2, r * 0.5); };

const flags = {
  greek(g, x, y, w, h) { ground2(g, x, y, w, h, '#eef0f2'); g.fillStyle = '#2b62b4'; for (let k = 0; k < 5; k++) g.fillRect(x + (w * 2 * k) / 9, y, w / 9, h); ground2(g, x + w * 0.45, y, w * 0.55, h * 0.45, '#2b62b4'), ground2(g, x + w * 0.45, y + h * 0.18, w * 0.55, h * 0.09, '#eef0f2'), ground2(g, x + w * 0.68, y, w * 0.1, h * 0.45, '#eef0f2'); },
  french(g, x, y, w, h) { ['#2b3a94', '#eef0f2', '#d6313a'].forEach((c, k) => ground2(g, x + (w * k) / 3, y, w / 3, h, c)), badge(g, x + w / 2, y + h * 0.6, w * 0.075); },
  german(g, x, y, w, h) { ['#17171a', '#c9242f', '#e2b52c'].forEach((c, k) => ground2(g, x, y + (h * k) / 3, w, h / 3, c)), badge(g, x + w * 0.5, y + h * 0.55, w * 0.075); },
  british(g, x, y, w, h) {
    g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), ground2(g, x, y, w, h, '#25357f');
    for (const [c, a] of [['#eef0f2', 0.17], ['#cf2b38', 0.06]]) (g.strokeStyle = c), (g.lineWidth = w * a), g.beginPath(), g.moveTo(x, y), g.lineTo(x + w, y + h), g.moveTo(x + w, y), g.lineTo(x, y + h), g.stroke();
    for (const [c, a] of [['#eef0f2', 0.3], ['#cf2b38', 0.17]]) ground2(g, x + w * (0.5 - a / 2), y, w * a, h, c), ground2(g, x, y + h / 2 - (w * a) / 2, w, w * a, c);
    g.restore();
  },
  europe(g, x, y, w, h) { ground2(g, x, y, w, h, '#22408f'); g.fillStyle = '#e8cf4a'; for (let k = 0; k < 12; k++) g.fillRect(x + w / 2 + w * 0.32 * Math.cos(k * 0.5236) - 2, y + h * 0.55 + w * 0.32 * Math.sin(k * 0.5236) - 2, 4, 4); },
};
function ground2(g, x, y, w, h, c) { (g.fillStyle = c), g.fillRect(x, y, w, h); }

/** A deep window in its white reveal, seen from the middle of the street; from: how far down the flag begins. */
const window_ = (n, flag, from) => (g, w, h) => {
  ground(g, w, h, '#eceee8'), ground2(g, w * 0.86, 0, w * 0.14, h, '#cfd3cd'), ground2(g, 0, 0, w, h * 0.09, '#b9beb8');
  const x = w * 0.13, y = h * 0.09, a = w * 0.75, b = h * 0.89; ground2(g, x, y, a, b, blue), ground2(g, x + a * 0.07, y + b * 0.06, a * 0.86, b * 0.88, '#273246');
  if (flag) flags[flag](g, x + a * 0.07, y + b * from, a * 0.86, b * (0.95 - from)); else ground2(g, x + a * 0.07, y + b * 0.06, a * 0.86, b * 0.88, '#2a4c9c');
  g.fillStyle = blue; for (let k = 1; k < n; k++) g.fillRect(x + (a * k) / n - 2, y, 4, b); g.fillRect(x, y + b * 0.24, a, 4), ground2(g, 0, h - 3, w, 3, '#8a9184');
};

/** A school door at the back of its niche, of which the camera sees the left cheek. */
const door = (cheek) => (g, w, h) => {
  ground(g, w, h, shadow); const x = w * cheek, a = w - x; ground2(g, x, 0, a, h, blue), ground2(g, x, 0, a, h * 0.17, '#232a36'), says(g, '52', x + a * 0.5, h * 0.1, a * 0.4, 'plain', h * 0.04, '#dfe3e6');
  ground2(g, x + a * 0.06, h * 0.2, a * 0.88, h * 0.55, dark), ground2(g, x + a * 0.05, h * 0.2, a * 0.24, h * 0.38, '#2f6cb8'), print(g, x + a * 0.09, h * 0.23, a * 0.15, h * 0.3, 9, '#cfe0f0');
  ground2(g, x + a * 0.34, h * 0.2, a * 0.58, h * 0.38, '#eceeea'), badge(g, x + a * 0.63, h * 0.29, a * 0.1), print(g, x + a * 0.4, h * 0.35, a * 0.46, h * 0.07, 4, '#5c6f94'), ground2(g, x + a * 0.36, h * 0.44, a * 0.54, h * 0.05, '#5b5f63'), print(g, x + a * 0.4, h * 0.51, a * 0.46, h * 0.05, 3, '#7b86a0');
  ground2(g, x + a * 0.4, h * 0.6, a * 0.34, h * 0.06, '#e0842f'), ground2(g, x + a * 0.42, h * 0.685, a * 0.3, h * 0.04, '#d8c65a');
  g.fillStyle = '#29509f'; for (let k = 0; k < 4; k++) g.fillRect(x, h * (0.6 + 0.045 * k), a, 3);
  ground2(g, x, h * 0.78, a, 3, '#142c69');
};
function low(g, w, h) { ground(g, w, h, shadow), ground2(g, 0, 0, w, h * 0.03, '#4f7a2a'), ground2(g, w * 0.42, h * 0.03, w * 0.58, h, '#1f3f8e'); g.fillStyle = '#17306f'; for (const y of [0.33, 0.66]) g.fillRect(w * 0.42, h * y, w * 0.58, 3); ground2(g, w * 0.88, h * 0.5, 4, 9, '#b8bcc0'); }

function shop(g, w, h) {
  ground(g, w, h, '#8b8f90'); const x = w * 0.07, a = w * 0.87; ground2(g, x, 0, a, h * 0.96, '#1b1a1d');
  ground2(g, x, h * 0.27, a * 0.45, h * 0.69, '#3a2f2a'); ['#6b4a3a', '#c8bfae', '#7c3148', '#33475a', '#b79a6c', '#59352f'].forEach((c, k) => ground2(g, x + a * (0.03 + 0.065 * k), h * 0.36, a * 0.055, h * (0.3 + 0.05 * (k % 2)), c));
  ground2(g, x + a * 0.46, h * 0.29, a * 0.54, h * 0.67, '#2e2c30'), ground2(g, x + a * 0.5, h * 0.55, a * 0.42, h * 0.03, '#a98a5f');
  for (const [u, c, dots] of [[0.55, '#a8477e', '#e2b7cf'], [0.72, '#5f6672', '#e8e8e4'], [0.9, '#e7e6e0', '#3b3d44']]) {
    const m = x + a * u, r = a * 0.075; (g.fillStyle = c), g.beginPath(), g.moveTo(m - r * 0.6, h * 0.42), g.lineTo(m + r * 0.6, h * 0.42), g.lineTo(m + r * 0.5, h * 0.55), g.lineTo(m + r * 1.1, h * 0.76), g.lineTo(m - r * 1.1, h * 0.76), g.lineTo(m - r * 0.5, h * 0.55), g.fill();
    g.fillStyle = dots; for (let k = 0; k < 12; k++) g.fillRect(m - r * 0.5 + (k % 3) * r * 0.45, h * (0.45 + 0.024 * k), 3, 3);
  }
  says(g, 'ΕΠΙΔΙΟΡΘΩΣΕΙΣ', x + a * 0.72, h * 0.335, a * 0.42, 'plain', h * 0.04, '#ef5f93'), says(g, 'ΡΟΥΧΩΝ', x + a * 0.72, h * 0.378, a * 0.3, 'plain', h * 0.04, '#ef5f93');
  ground2(g, x + a * 0.45, h * 0.27, 5, h * 0.69, '#a4a8a8'), ground2(g, x + a * 0.47, h * 0.88, a * 0.5, h * 0.06, '#8c8987');
  // the lattice shutter hangs a third of the way down even while the shop is open
  (g.strokeStyle = '#9da1a0'), (g.lineWidth = 1.5), g.save(), g.beginPath(), g.rect(x, 0, a, h * 0.26), g.clip(), g.beginPath();
  for (let u = -h; u < w + h; u += 13) g.moveTo(u, 0), g.lineTo(u + h * 0.3, h * 0.26), g.moveTo(u + h * 0.3, 0), g.lineTo(u, h * 0.26);
  g.stroke(), g.restore(), ground2(g, x, h * 0.25, a, 6, '#a9adac');
}
function maker(g, w, h) {
  ground(g, w, h, '#dccbb0'), ground2(g, 0, h * 0.72, w, h * 0.28, '#b8528f'); const c = '#3b3230', x = w * 0.5;
  ground2(g, x - w * 0.09, h * 0.34, w * 0.19, h * 0.05, c), ground2(g, x + w * 0.045, h * 0.15, w * 0.035, h * 0.2, c), ground2(g, x - w * 0.075, h * 0.14, w * 0.15, h * 0.07, c), ground2(g, x - w * 0.07, h * 0.18, w * 0.022, h * 0.13, c), ground2(g, x + w * 0.082, h * 0.19, w * 0.014, h * 0.08, c);
  says(g, 'The maker', x, h * 0.54, w * 0.66, 'brush', h * 0.25, c, 400), ground2(g, x - w * 0.09, h * 0.68, w * 0.18, 2, c);
  says(g, 'Επιδιορθώσεις κατασκευές ρούχων', x, h * 0.86, w * 0.8, 'plain', h * 0.1, '#f6e6ee');
}
/** The middle column carries the name of a person: only strokes. */
function school(g, w, h) {
  ground(g, w, h, '#8d9294'), ground2(g, 5, 5, w - 10, h - 10, '#d5d6d3'), ground2(g, w * 0.36, 5, w * 0.29, h - 10, '#22387f');
  const down = (t, x, col) => [...t].forEach((c, k) => says(g, c, x, h * (0.07 + (0.88 * (k + 0.5)) / t.length), w * 0.2, 'plain', h * 0.066, col));
  down('ΞΕΝΕΣ ΓΛΩΣΣΕΣ', w * 0.2, '#b5563c'), down('ΠΛΗΡΟΦΟΡΙΚΗ', w * 0.81, '#b5563c');
  g.fillStyle = '#e9ebee'; for (let k = 0; k < 13; k++) { const y = h * (0.06 + 0.068 * k); g.fillRect(w * 0.44, y, w * 0.035, h * 0.045), g.fillRect(w * 0.44, y + h * 0.02 * (k % 3), w * 0.13, 3), k % 2 && g.fillRect(w * 0.54, y, w * 0.035, h * 0.045); }
}
function notice(g, w, h) { ground(g, w, h, '#9a9d9a'), ground2(g, 5, 5, w - 10, h - 10, '#cfd3cc'), ground2(g, w * 0.1, h * 0.52, w * 0.3, h * 0.36, '#3e78b5'), ground2(g, w * 0.44, h * 0.52, w * 0.4, h * 0.36, '#eef0ec'), print(g, w * 0.48, h * 0.56, w * 0.3, h * 0.28, 6, '#7f8894'); }

/** Balcony railings of the thirties: bars that lie, with few posts. */
const railing = (y, h) => [
  ...[0, 1, 2, 3].map((k) => ['N', 6.62, 10.33, y + (h * (k + 1)) / 4 - 0.035, y + (h * (k + 1)) / 4, 0.58, 0.61, BLUE]),
  ...[0, 1, 2, 3].map((k) => ['N', 10.3, 10.33, y + (h * (k + 1)) / 4 - 0.035, y + (h * (k + 1)) / 4, 0, 0.58, BLUE]),
  ...[7.85, 9.1, 10.29].map((u) => ['N', u, u + 0.045, y, y + h + 0.01, 0.57, 0.615, BLUE]),
];
const school_ = {
  name: 'kypselis-fokionos-h9 lime', at: AT, seed: 11144, levels: 3, gf: 4.4, fh: 3.5, back: 0, first: 1, sun: true, paint: LIME, slab: [0.2, SLAB],
  ring: [[-1.7, 4, 1], [3.8, -6.3, 0], [9.2, -3.5, 2], [8.5, -1.8, 2], [15.3, 1.1, 2], [11.9, 8.9, 2], [3.6, 4.9, 2], [3.1, 6, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[11.66, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, LIME]],
  boxes: [
    ['N', 3.2, 6.6, 4.4, 12.1, 0, 0.65, LIME], ['N', 6.6, 10.35, 4.4, 5.25, 0, 0.65, LIME], ['N', 6.6, 10.35, 8.25, 9, 0, 0.65, LIME],
    ['N', 3.22, 10.33, 4.36, 4.4, 0, 0.63, SOFFIT], ['N', 6.62, 10.33, 8.21, 8.25, 0, 0.63, SOFFIT],
    ['N', 0, 3.2, 11.4, 11.75, -0.25, 0.02, LIME], ['N', 6.6, 11.66, 11.4, 11.75, -0.25, 0.02, LIME],
    ['N', 0, 3.6, 3.27, 3.45, 0, 0.75, SLAB], ['N', 9.6, 11.6, 3.45, 3.62, 0, 0.75, SLAB],
    ...[[0, 0.72], [1.5, 2.22], [3.28, 4.18], [6.57, 10.03], [10.92, 11.66]].map(([a, z]) => ['N', a, z, -0.8, 0.4, 0, 0.04, NAVY]),
    ['N', 1.95, 3.45, -0.8, 0.16, 0, 0.45, 0xbdbcb4], ['N', 10, 11.4, -0.8, 0.15, 0, 0.6, 0xbdbcb4], ['N', 10, 11.05, 0.15, 0.36, 0, 0.32, 0xc6c5bd],
    ['N', 3.74, 3.79, 2.62, 4.05, 0.42, 0.47, NAVY], ['N', 6.66, 6.71, 2.62, 4.05, 0.42, 0.47, NAVY], ['N', 3.74, 6.71, 4.05, 4.1, 0.42, 0.47, NAVY], ['N', 3.74, 6.71, 2.62, 2.66, 0, 0.47, NAVY],
    ['N', 11.48, 11.56, 0.4, 11.4, 0, 0.08, 0xa3da6a],
    ...railing(5.25, 0.8), ...railing(9, 0.75),
  ],
  boards: [
    ['N', 0.74, 1.48, 0, 1.95, 0.05, 'low'], ['N', 2.24, 3.26, 0.16, 3.27, 0.05, 'door', 0], ['N', 10.05, 10.9, 0.36, 3.45, 0.05, 'door2', 0],
    ['N', 3.36, 4.12, 1.15, 2.2, 0.06, 'notice'], ['N', 4.2, 6.55, 0, 2.75, 0.05, 'shop', 0.12], ['N', 3.79, 6.66, 2.7, 4.02, 0.46, 'maker', 0.1], ['N', 7.38, 8.6, 1.8, 3.5, 0.07, 'school'],
    ['N', 1.08, 2.48, 5.2, 7, 0.05, 'greek'], ['N', 0.9, 2.3, 8.9, 10.4, 0.05, 'europe'], ['N', 3.87, 5.77, 5.35, 7.05, 0.7, 'french'], ['N', 3.77, 5.67, 8.9, 10.4, 0.7, 'german'],
    ['N', 8.25, 9.6, 4.75, 7.2, 0.05, 'british'], ['N', 8.2, 9.5, 8.45, 10.5, 0.05, 'shutters'],
  ],
  pictures: {
    low: [82, 215, low], door: [122, 373, door(0.12)], door2: [102, 370, door(0.05)], notice: [90, 124, notice], shop: [300, 351, shop], maker: [370, 170, maker], school: [146, 204, school],
    greek: [120, 154, window_(2, 'greek', 0.36)], europe: [120, 129, window_(2, 'europe', 0.45)], french: [160, 143, window_(3, 'french', 0.3)], german: [160, 126, window_(3, 'german', 0.4)], british: [116, 210, window_(2, 'british', 0.3)], shutters: [104, 164, window_(2)],
  },
  glows: [['N', 5.4, 1.1, 2.4, 2, 1.9, 1.1]],
  street: [0.5, 2.05, 3.6, 5.1, 6.6, 8.05, 9.6, 11.1].map((u) => ['bollard', 'N', u, 1.6]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 11144: school_ } };
