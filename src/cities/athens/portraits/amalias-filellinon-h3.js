// The car park «Συντάγματος» on Filellinon, between Amalias and Filellinon. Measured on Mapillary 837858135531196 (December 2025), the only photo that looks into the lot.
// The map has a yard of 4 m in the street wall; in the photo the old base wall runs on in front of it, so the ring is closed there.
import { ground, says } from './draw.js';

const AT = [-119, 173];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Party wall of the house that was pulled down: its concrete frame and rough filling are still on the neighbour. 11.5 m wide, from 5.5 to 19.4 m up. */
function scar(g, w, h) {
  const m = w / 11.5, Y = (y) => ((19.4 - y) / 13.9) * h, r = dice(31); ground(g, w, h, '#a9a69d');
  for (let k = 0; k < 5200; k++) (g.fillStyle = ['#8f8c84', '#bdbab1', '#9b988f', '#c9c6bd'][k % 4]), g.fillRect(w * r(), Y(13) + (h - Y(13)) * r(), 2 + 6 * r(), 1 + 2 * r());
  (g.fillStyle = '#b9b5aa'); for (const u of [0, 3.6, 7.05, 11.1]) g.fillRect(u * m, Y(13), 0.42 * m, h); for (const [a, z] of [[13, 12.3], [9.9, 9.3], [6.9, 6.4]]) g.fillRect(0, Y(a), w, Y(z) - Y(a));
  (g.fillStyle = 'rgba(60,57,52,.4)'); for (const y of [12.3, 9.3, 6.4]) g.fillRect(0, Y(y), w, 3); for (const u of [4.02, 7.47]) g.fillRect(u * m, Y(12.3), 3, h);
  (g.fillStyle = '#c9ad8a'), g.fillRect(0, 0, w, Y(13)); (g.fillStyle = '#ece9e2'), g.fillRect(0, 0, w, Y(17.6)); (g.fillStyle = '#dedbd3'), g.fillRect(0, Y(17.6), 4 * m, Y(16.4) - Y(17.6));
  for (const [a, z] of [[19.2, 18.4], [17.6, 15.8], [15.2, 13.2]]) (g.fillStyle = '#4a4540'), g.fillRect(4.05 * m, Y(a), 0.65 * m, Y(z) - Y(a)), (g.fillStyle = '#7d7168'), g.fillRect(4.45 * m, Y(a) + 4, 0.2 * m, Y(z) - Y(a) - 4);
  for (let k = 0; k < 26; k++) (g.fillStyle = 'rgba(80,70,60,.07)'), g.fillRect(w * r(), Y(13) - 40 * r(), 3 + 8 * r(), 90 + 120 * r());
}
const diamond = (g, x, y, a) => { g.save(), g.translate(x, y), g.rotate(Math.PI / 4), (g.fillStyle = '#1f4c94'), g.fillRect(-a, -a, 2 * a, 2 * a), g.restore(), says(g, 'P', x, y, 2 * a, 'plain', a * 1.7, '#ffffff'); };
function wash(g, w, h) {
  ground(g, w, h, '#d9d8d0'); (g.fillStyle = '#e3d13f'), g.fillRect(0, 0, w, h * 0.33);
  says(g, 'ΣΤΑΘΜΟΣ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.15, h * 0.1, w * 0.26, 'plain', h * 0.085, '#23324e'), says(g, 'ΣΥΝΤΑΓΜΑΤΟΣ', w * 0.15, h * 0.225, w * 0.24, 'plain', h * 0.115, '#1b2a4a'), diamond(g, w * 0.34, h * 0.165, h * 0.075);
  (g.fillStyle = '#4a4f45'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.67 + 0.025 * k), h * 0.1, w * 0.017, h * 0.05), g.fillRect(w * (0.64 + 0.028 * k), h * 0.21, w * 0.02, h * 0.045);
  says(g, 'car', w * 0.155, h * 0.58, w * 0.15, 'plain', h * 0.27, '#3b4450', 400), g.save(), g.transform(1, 0, -0.16, 1, h * 0.09, 0), says(g, 'WASH', w * 0.36, h * 0.57, w * 0.24, 'plain', h * 0.3, '#2b3440'), g.restore();
  (g.fillStyle = '#6faf3c'), g.beginPath(), g.ellipse(w * 0.497, h * 0.7, h * 0.05, h * 0.085, 0.5, 0, 7), g.fill();
  says(g, 'καθαρισμός αυτοκινήτου', w * 0.72, h * 0.6, w * 0.35, 'plain', h * 0.1, '#b8413a'); (g.fillStyle = '#b8413a'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.58 + 0.035 * k), h * 0.7, w * 0.025, h * 0.045);
  (g.strokeStyle = '#5b84a8'), (g.lineWidth = h * 0.03), g.beginPath(), g.moveTo(0, h * 0.93), g.quadraticCurveTo(w * 0.24, h * 0.62, w * 0.56, h * 0.98), g.stroke();
  (g.strokeStyle = '#3f79ad'), (g.lineWidth = h * 0.05), g.beginPath(), g.arc(w * 0.9, h * 0.68, h * 0.24, -1.9, 1.5), g.stroke();
}
function station(g, w, h) {
  ground(g, w, h, '#e9ebec'), (g.fillStyle = '#1f4c94'), g.fillRect(w * 0.43, h * 0.05, w * 0.14, h * 0.29), says(g, 'P', w * 0.5, h * 0.2, w * 0.12, 'plain', h * 0.26, '#ffffff');
  says(g, 'ΣΤΑΘΜΟΣ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.5, w * 0.92, 'plain', h * 0.16, '#24508f'), says(g, 'ΣΥΝΤΑΓΜΑΤΟΣ', w / 2, h * 0.77, w * 0.92, 'plain', h * 0.25, '#1c3f78');
}
const bar = (g, w, h) => { ground(g, w, h, '#e9e6e0'); (g.fillStyle = '#b3262a'); for (let k = 0; k < 6; k++) g.fillRect((w * (2 * k + 0.5)) / 12, 0, w / 12, h); };

const GREY = 0xbab8b1, EDGE = 0xaaa79e, YELLOW = 0xe2a91a, BOOTH = 0xb5b1a5;
/** A parked car, nose to the wall: u of its middle, o of its nose. The asphalt of the game lies 0.25 m above the foot of the front, hence the lift. */
const car = (u, o, col) => [[0.88, 0.5, 1.12, 0, 4.2, col], [0.76, 1.12, 1.42, 0.95, 4, 0x20262a], [0.66, 1.42, 1.66, 1.4, 3.6, 0x20262a], [0.64, 1.66, 1.71, 1.5, 3.5, col], [0.9, 0.2, 0.84, 0.5, 1.12, 0x141516], [0.9, 0.2, 0.84, 3, 3.62, 0x141516]]
  .map(([half, y0, y1, a, z, c]) => ['F', u - half, u + half, y0, y1, o + a, o + z, c]).concat([-0.84, 0.54].map((d) => ['F', u + d, u + d + 0.3, 0.86, 1.02, o + 4.1, o + 4.23, 0x9c1f1c]));
const park = {
  name: 'amalias-filellinon-h3 carpark', at: AT, seed: 31580, levels: 2, gf: 2.7, fh: 2.8, back: 0, first: 9, paint: GREY, slab: [0.12, EDGE],
  ring: [[-0.7, -23.9, 2], [-1.3, -20.2, 2], [3.9, -19.4, 0], [2.6, -10.7, 2], [1.46, -10.87, 1], [-1.2, 6.5, 2], [-5.3, 5.9, 2], [-4.4, 0, 2], [-11.6, -1.1, 2], [-12.5, 4.8, 0], [-17, 4.1, 2], [-15.3, -7.3, 2], [-11.1, -6.7, 2], [-10.9, -8.1, 2], [-8.1, -7.7, 2], [-7.4, -12.2, 2], [-13.9, -13.2, 0], [-12.6, -22.1, 2], [-8.4, -21.5, 2], [-7.8, -25, 0]],
  frames: { F: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[17.57, 'blind']], 5: [[4.14, 'blind']] },
  worn: { F: 0.6, S: 0.5 },
  plain: [['F', 0, null, -0.8, 2.7, 0, GREY, 0.6], ['S', 0, null, -0.8, 2.7, 0, GREY, 0.5]],
  boxes: [
    ['F', 0, 11.5, 5.3, 19.4, -4.1, 0.03, 0xd2cec5], ['F', 11.5, 12.4, 5.5, 7, -0.6, 0.03, EDGE],
    ...[0.02, 4.6, 8.95, 12.7, 17.1].map((u) => ['F', u, u + 0.42, -0.8, 5.1, 0, 0.14, EDGE]), ['F', 0, 17.55, 5.1, 5.48, 0, 0.18, EDGE], ['F', 0, 17.55, 0.68, 0.74, 0.14, 0.2, 0x3b3a38],
    ['F', -13.5, -3.4, -0.4, 3.3, 0.1, 3, BOOTH], ['F', -13.6, -3.3, 3.3, 3.5, 0, 3.4, 0x55594f], ['F', -12.5, -12.35, 3.5, 3.9, 2.4, 2.55, 0x4a4d4f], ['F', -8.7, -8.55, 3.5, 3.9, 2.4, 2.55, 0x4a4d4f], ['F', -12.7, -8.3, 3.7, 5.7, 2.4, 2.5, 0xb9bcbd],
    ...car(1.6, 1, 0xd9dad8), ...car(4.2, 1.2, 0x2d3338), ...car(6.8, 1, 0xe4e4e1), ...car(9.4, 1.1, 0x7e2525), ...car(12, 1, 0x3a4045), ...car(14.6, 1.2, 0xb4b8ba), ...car(5, 13, 0x9ba4aa), ...car(7.7, 13.1, 0xe2e3e1), ...car(10.4, 13, 0x9a7f66), ...car(13.1, 13, 0xc4731f),
    // The barrier stands some 6 m nearer to the street in the photo, but nothing may be further than 20 m from a corner of its house.
    ['F', -9.6, -9.05, 0, 1.5, 15.6, 16.2, YELLOW], ['F', -9.9, -9.35, 0, 1.3, 16.6, 17.1, YELLOW], ['F', -9, -8.92, 0, 2.7, 15.5, 15.58, YELLOW], ['F', -9.05, -6.2, 1.1, 1.22, 15.8, 15.86, 0xe9e6e0], ['F', -6.25, -6.15, 0, 1.25, 15.75, 15.9, 0x9c3a34],
  ],
  boards: [['F', 0.02, 11.48, 5.5, 19.38, 0.06, 'scar'], ['F', 0.2, 9.2, 2.4, 5.3, 0.22, 'wash'], ['F', -12.68, -8.32, 3.72, 5.68, 2.53, 'station'], ['F', -12.9, -11, 0, 2.2, 3.04, 'dark'], ['F', -8.1, -4, 2.2, 3.1, 3.04, 'dark'], ['F', -9.02, -6.25, 1.1, 1.22, 15.89, 'bar']],
  pictures: { scar: [506, 612, scar], wash: [700, 226, wash], station: [440, 198, station], dark: [32, 32, (g, w, h) => ground(g, w, h, '#1c1e1f')], bar: [256, 12, bar] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 31580: park } };
