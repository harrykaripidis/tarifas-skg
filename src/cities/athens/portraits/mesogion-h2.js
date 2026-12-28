// The ten-floor National Bank block on Μεσογείων beside the Athens Tower. Measured on Mapillary 2348689515270800 and 624798575616742 (May 2022, long side), 494131079035458 and 378826300357649 (January 2022, entrance),
// 323160876503966 and 138586951993072 (January 2022, side with the kiosk, taken against the sun). See src/world/portrait.js for what the numbers are.
// Two photos from different places put the entrance front 2 m behind the map's: the steps lie in that strip.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [2309, -1087];
const PALE = 0xcfc49c, PALE_CSS = '#cfc49c', GF = 7.2, FH = 2.85, UP = [0, 1, 2, 3, 4, 5, 6, 7, 8];
/** Each front: name, metres, windows in a row, metres to the first. Two windows stand over one bay of the ground floor. */
const FRONTS = [['N', 29.04, 16, 0.12], ['W', 15.51, 8, 0.2], ['S', 25.19, 14, 0.13]];
const unit = ([, long, n, edge]) => (long - 2 * edge) / n;

/** The flat gables over the openings: n of them, dark below the slope as the recess is in the photos. */
const gables = (n, side, peak, housing) => (g, w, h) => {
  ground(g, w, h, PALE_CSS); const b = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * b, slope = () => (g.beginPath(), g.moveTo(x, h), g.lineTo(x, h * side), g.lineTo(x + b / 2, h * peak), g.lineTo(x + b, h * side), g.lineTo(x + b, h), g.closePath());
    slope(), (g.fillStyle = housing ? '#a89d74' : '#6d6750'), g.fill();
    if (housing) (g.fillStyle = '#5b574f'), g.fillRect(x, h * 0.62, b, h * 0.38), (g.fillStyle = '#77726a'), g.fillRect(x, h * 0.62, b, h * 0.07);
  }
};
const shutter = (g, w, h) => { ground(g, w, h, '#8a8478'); (g.fillStyle = '#6a655b'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
// Pictures and not panes: the shop glass of the game brings posters and thin bars, and this hall is one dark sheet to a bay.
const hall = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#20262a'), f.addColorStop(0.6, '#37474a'), f.addColorStop(1, '#4a5f5e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#dfe6dc'); for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) g.fillRect(w * (0.08 + 0.16 * x + 0.03 * (y % 2)), h * (0.05 + 0.055 * y), 3, 2);
  (g.fillStyle = '#6f9d92'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.86), g.lineTo(w * 0.3, h * 0.89), g.lineTo(w * 0.55, h * 0.84), g.lineTo(w, h * 0.88), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#d7ddd6'), g.fillRect(w * 0.4, h * 0.6, w * 0.17, h * 0.15), (g.fillStyle = '#2f8d80'), g.fillRect(w * 0.42, h * 0.62, w * 0.13, h * 0.07);
  (g.fillStyle = '#5b574f'), g.fillRect(0, h * 0.33, w, h * 0.025), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
const doors = (g, w, h) => {
  ground(g, w, h, '#6b665c'); for (const [x, b] of [[0.03, 0.12], [0.19, 0.28], [0.53, 0.28], [0.85, 0.12]]) { const f = g.createLinearGradient(w * x, 0, w * (x + b), h); f.addColorStop(0, '#46565a'), f.addColorStop(1, '#1e2527'), (g.fillStyle = f), g.fillRect(w * x, h * 0.07, w * b, h * 0.88); }
  (g.fillStyle = '#6f9d92'), g.fillRect(w * 0.03, h * 0.7, w * 0.12, h * 0.25), g.fillRect(w * 0.85, h * 0.7, w * 0.12, h * 0.25);
  for (const [x, y, col] of [[0.23, 0.3, '#dfe5e0'], [0.34, 0.3, '#2f9c8e'], [0.58, 0.3, '#2f9c8e'], [0.69, 0.33, '#dfe5e0']]) (g.fillStyle = col), g.fillRect(w * x, h * y, w * 0.07, h * 0.13);
  (g.fillStyle = '#b9b6ac'), g.fillRect(w * 0.44, h * 0.5, 4, h * 0.2), g.fillRect(w * 0.545, h * 0.5, 4, h * 0.2);
};
const bank = (g, w, h) => {
  ground(g, w, h, '#c9c6bd'), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.235, h * 0.54, w * 0.45, 'plain', h * 0.72, '#4f8782'), says(g, 'NATIONAL BANK', w * 0.77, h * 0.54, w * 0.42, 'plain', h * 0.72, '#4f8782');
  (g.fillStyle = '#138c84'), g.fillRect(w * 0.475, 0, w * 0.07, h), (g.strokeStyle = '#e9f2f0'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.51, h / 2, w * 0.024, h * 0.28, 0, 0, 7), g.stroke();
};
const small = (g, w, h) => { ground(g, w, h, '#c3c4c4'), (g.fillStyle = '#1b5f86'), g.fillRect(0, 0, h * 1.1, h), says(g, 'NATIONAL BANK', w * 0.58, h * 0.54, w * 0.72, 'plain', h * 0.6, '#3f6478'); };

const nu = unit(FRONTS[0]), wu = unit(FRONTS[1]), su = unit(FRONTS[2]);
const bay = (f, k) => { const front = FRONTS.find((x) => x[0] === f), b = 2 * unit(front); return [front[3] + b * k + 0.2, front[3] + b * (k + 1) - 0.2]; };
const tower = {
  name: 'mesogion-h2 bank', at: AT, seed: 13582, levels: 10, gf: GF, fh: FH, back: 0, first: 99, paint: PALE, slab: [0.2, PALE],
  ring: [[11, -15.2, 0], [14.6, -6.7, 1], [-11.8, 5.4, 1], [-22.1, -6.2, 1], [-11.4, -29, 2]],
  frames: { N: { wall: 1 }, W: { wall: 2 }, S: { wall: 3 } },
  storeys: { 1: [[29.04, 'blind']], 2: [[15.51, 'blind']], 3: [[25.19, 'blind']] },
  plain: FRONTS.map(([f]) => [f, 0, null, -0.8, GF, 0, PALE]),
  panes: [
    ...FRONTS.flatMap((F) => UP.map((k) => [F[0], F[3], F[1] - F[3], GF + FH * k + 0.5, GF + FH * k + 2.2, 0.04, BIG, OFFICE, F[2], k + 1])),
  ],
  boxes: [
    ...FRONTS.flatMap((F) => Array.from({ length: F[2] + 1 }, (_, k) => { const u = F[3] + unit(F) * k; return [F[0], Math.max(0, u - 0.13), Math.min(F[1], u + 0.13), GF - 0.1, GF + 9 * FH, 0, 0.16, PALE]; })),
    ...FRONTS.flatMap((F) => Array.from({ length: F[2] / 2 + 1 }, (_, k) => { const u = F[3] + 2 * unit(F) * k; return [F[0], Math.max(0, u - 0.22), Math.min(F[1], u + 0.22), -0.8, GF - 0.1, 0, 0.3, PALE]; })),
    ...FRONTS.flatMap(([f, long]) => [[f, 0, long, GF - 0.3, GF + 0.1, 0, 0.2, PALE], [f, 0, long, GF + 9 * FH - 0.3, GF + 9 * FH + 0.3, 0, 0.22, PALE]]),
    ['W', 1.2, 13.6, 3.6, 4.08, 0, 2.3, 0xc9c6bd],
    ['W', 3.6, 15.2, -0.8, 1, 0, 1.5, 0xd8d3c6], ...[1, 2, 3, 4].map((k) => ['W', 4, 11.2, -0.8, 1 - 0.2 * k, 1.5, 1.5 + 0.34 * k, 0xd8d3c6]),
    ['W', 3.3, 3.98, -0.8, 1.4, 0, 2.9, 0xe4e0d6], ['W', 11.22, 11.8, -0.8, 1.4, 1.5, 2.9, 0xe4e0d6], ['W', 0.3, 3.28, -0.8, 0.85, 1.2, 2, 0xe4e0d6],
    ['S', 0.3, 3.7, 3.2, 3.8, 0, 0.5, 0xc3c4c4],
  ],
  hedges: [['N', 0.3, 8.6, 4, 1.3], ['N', 9.6, 26, 4, 1.3]],
  boards: [
    ...[0, 1, 2, 3, 4].map((k) => ['N', ...bay('N', k), 0.4, 5.55, 0.07, 'hall', 0.12]), ...[1, 2, 3, 4, 5, 6].map((k) => ['S', ...bay('S', k), 0.4, 5.55, 0.07, 'hall', 0.12]),
    ['S', ...bay('S', 0), 0, 3.15, 0.07, 'doors', 0.12], ['S', ...bay('S', 0), 3.85, 5.55, 0.07, 'shutter'], ...[1, 2].map((k) => ['W', ...bay('W', k), 1, 3.55, 0.07, 'doors', 0.15]),
    ...UP.flatMap((k) => { const y0 = GF + FH * k + 2.12, y1 = GF + FH * k + 2.75; return [['N', 0.12, 0.12 + 8 * nu, y0, y1, 0.08, 'lin8'], ['N', 0.12 + 8 * nu, 28.92, y0, y1, 0.08, 'lin8'], ['W', 0.2, 15.31, y0, y1, 0.08, 'lin8'], ['S', 0.13, 0.13 + 8 * su, y0, y1, 0.08, 'lin8'], ['S', 0.13 + 8 * su, 25.06, y0, y1, 0.08, 'lin6']]; }),
    ['N', 0.12, 0.12 + 8 * nu, 5.5, 6.9, 0.12, 'gab4'], ['N', 0.12 + 8 * nu, 28.92, 5.5, 6.9, 0.12, 'gab4'], ['W', 0.2, 15.31, 5.5, 6.9, 0.12, 'gab4'], ['S', 0.13, 0.13 + 8 * su, 5.5, 6.9, 0.12, 'gab4'], ['S', 0.13 + 8 * su, 25.06, 5.5, 6.9, 0.12, 'gab3'],
    ...[5, 6, 7].map((k) => ['N', ...bay('N', k), 0.3, 5.55, 0.07, 'shutter']),
    ...[0, 1, 2, 3].map((k) => ['W', ...bay('W', k), 4.1, 5.55, 0.07, 'shutter']), ...[0, 3].map((k) => ['W', ...bay('W', k), 1, 3.55, 0.07, 'shutter']),
    ['W', 3.9, 10.7, 3.61, 4.07, 2.33, 'bank', 0.3], ['S', 0.4, 3.6, 3.24, 3.76, 0.53, 'small', 0.3],
  ],
  pictures: { lin8: [640, 28, gables(8, 0.75, 0.3)], lin6: [480, 28, gables(6, 0.75, 0.3)], gab4: [640, 62, gables(4, 0.45, 0.12, true)], gab3: [480, 62, gables(3, 0.45, 0.12, true)], shutter: [200, 200, shutter], hall: [230, 370, hall], doors: [330, 260, doors], bank: [690, 48, bank], small: [320, 52, small] },
  street: [
    ['clear', 'W', 13.2, 11.3, 2.5, 'tree'], ['clear', 'S', 18, 7.2, 2.5, 'tree'],
    ['plane', 'N', 13.6, 3.5, 1.5], ['plane', 'N', 20.2, 3.5, 1.5], ['plane', 'N', 27.4, 3.5, 1.1], ['bush', 'N', 18, 3, 1.2],
    ['fan', 'S', 4.6, 2, 0.8], ['mulberry', 'S', 13, 4, 0.8], ['mulberry', 'S', 17.4, 3.6, 0.9], ['kiosk', 'S', 22.3, 4.6, 2.8],
    ...[1, 3.6, 6.2].map((u) => ['bollard', 'N', u, 5.6]),
  ],
  glows: [['W', 7.8, 1.6, 3.4, 3, 2.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_22': { 13582: tower } };
