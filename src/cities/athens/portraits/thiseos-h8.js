// Ελευθερίου Βενιζέλου (Θησέως), the office block at 46-48. Mapillary 772292827409159, 105180275646077 and 598627255316497 (August 2022).
// The cameras stand some 3 m nearer to the wall on the map than to the real one: straightened pictures show everything 1.3 times too small, and the post office next door seems to be on this ring. It is not.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-2010, 1464];
const LONG = 38.29, BAY = LONG / 8, GF = 6.3, FH = 3.2;
const WHITE = 0xd6d5cf, GREY = 0xa3a7a8, TUBE = 0x7f8892, SIDE = 0xa9acad, BLUE = 0x0f86c9;
const floors = [0, 1, 2, 3].map((k) => GF + FH * k), bays = [0, 1, 2, 3, 4, 5, 6, 7];

const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, '#39434a'), f.addColorStop(1, '#14181b'), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const star = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.42), g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k * Math.PI * 2) / 5; g.moveTo(x, y), g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.stroke(); };

function panfire(g, w, h) {
  ground(g, w, h, '#23282b'); for (let k = 0; k < 4; k++) glass(g, (k * w) / 4 + 3, 0, w / 4 - 6, h * 0.95);
  (g.fillStyle = '#c9b49a'), g.fillRect(w * 0.12, h * 0.2, w * 0.5, h * 0.17), says(g, 'PANFIRE', w * 0.37, h * 0.285, w * 0.44, 'plain', h * 0.12, '#33302f', 800);
  (g.fillStyle = '#c4452f'), g.fillRect(w * 0.12, h * 0.2, w * 0.06, h * 0.17);
  (g.fillStyle = '#4d5f9c'), g.beginPath(), g.arc(w * 0.68, h * 0.29, h * 0.125, 0, 7), g.fill(), (g.fillStyle = '#cfd2d6'), g.beginPath(), g.arc(w * 0.68, h * 0.29, h * 0.095, 0, 7), g.fill(), says(g, 'OXYGEN', w * 0.68, h * 0.29, h * 0.17, 'plain', h * 0.045, '#4a5578');
  says(g, '46-48', w * 0.53, h * 0.47, w * 0.1, 'plain', h * 0.04, '#e6e6e2');
  (g.strokeStyle = '#aab2b5'), (g.lineWidth = 2), g.strokeRect(w * 0.46, h * 0.42, w * 0.07, h * 0.53), g.strokeRect(w * 0.53, h * 0.42, w * 0.07, h * 0.53);
  for (let k = 0; k < 7; k++) (g.fillStyle = '#b63327'), g.fillRect(w * (0.06 + 0.05 * k), h * (0.83 - 0.03 * (k % 3)), w * 0.022, h * (0.11 + 0.03 * (k % 3)));
  for (let k = 0; k < 10; k++) { const t = h * (0.13 + 0.015 * k), x = w * (0.65 + 0.031 * k); (g.fillStyle = '#c5cbca'), g.beginPath(), g.roundRect(x, h * 0.95 - t, w * 0.023, t, 5), g.fill(); }
  (g.fillStyle = '#8d8a84'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
function betting(g, w, h) {
  ground(g, w, h, '#0c7fc4'); for (let k = 0; k < 46; k++) (g.fillStyle = ['#2a9bd8', '#0a6cae', '#4db4e4'][k % 3]), g.fillRect((k % 2 ? w * 0.86 : 0) + ((k * 37) % 90), (k * 23) % h, 12, 12);
  star(g, w * 0.44, h * 0.5, h * 0.24, '#e9f3f8'), says(g, 'οπαπ', w * 0.53, h * 0.47, w * 0.2, 'plain', h * 0.6, '#f2f7fa', 800);
}
function mark(g, w, h) { ground(g, w, h, '#0f86c9'), star(g, w * 0.17, h * 0.5, h * 0.36, '#f2f7fa'), says(g, 'οπαπ', w * 0.62, h * 0.45, w * 0.66, 'plain', h * 0.72, '#f2f7fa', 800); }
const wall = (posters) => (g, w, h) => {
  ground(g, w, h, '#74787a'), (g.fillStyle = '#626668'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2);
  for (const [x, a, t, col] of posters) {
    (g.fillStyle = col), g.fillRect(w * x, h * t, w * a, h * (0.92 - t)), (g.fillStyle = '#d9c7c2'), g.fillRect(w * (x + a * 0.1), h * (t + 0.04), w * a * 0.8, h * 0.03);
    (g.fillStyle = '#c9973a'); for (let k = 0; k < 20; k++) g.fillRect(w * (x + a * (0.12 + 0.2 * (k % 4))), h * (t + 0.12 + 0.065 * Math.floor(k / 4)), w * a * 0.12, h * 0.03);
  }
};
function lobby(g, w, h) { ground(g, w, h, '#15181a'), says(g, 'LOBBY DECOR', w / 2, h * 0.3, w * 0.94, 'plain', h * 0.42, '#f0f0ec', 800), says(g, 'ΕΠΙΠΛΟ', w / 2, h * 0.76, w * 0.6, 'plain', h * 0.36, '#f0f0ec', 800); }
function totem(g, w, h) { ground(g, w, h, '#4a2a2b'), says(g, 'LOBBY', w / 2, h * 0.14, w * 0.86, 'plain', h * 0.12, '#e9e5df', 800), says(g, 'DECOR', w / 2, h * 0.26, w * 0.86, 'plain', h * 0.12, '#e9e5df', 800), glass(g, w * 0.14, h * 0.4, w * 0.72, h * 0.56); }
function nova(g, w, h) { ground(g, w, h, '#30343f'), (g.fillStyle = '#b01f35'), g.fillRect(0, h * 0.76, w, h * 0.24), says(g, 'Nova Real Estate', w / 2, h * 0.4, w * 0.92, 'serif', h * 0.58, '#eceae6'); }

const office = {
  name: 'thiseos-h8 office', at: AT, seed: 16448, levels: 5, gf: GF, fh: FH, back: 0, first: 9, paint: WHITE, slab: [0.2, GREY],
  ring: [[-32.5, -12.2, 2], [-16.6, -16.6, 2], [-18.4, -23.3, 0], [2.5, -29.1, 1], [9.9, -2.7, 1], [-27, 7.5, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[27.37, 'blind', { tint: SIDE }]], 4: [[LONG, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, 0x6b6e6f], ['E', 0, null, -0.8, GF, 0, 0x8d8f8e]],
  panes: [
    ...floors.flatMap((y, s) => bays.map((k) => ['S', BAY * k + 0.35, BAY * (k + 1) - 0.35, y + 0.8, y + 2.85, 0.04, BIG, OFFICE, 2, s + 1])),
    ['S', 31.4, 37.6, 0.1, 3.6, 0.05, BIG, SMALL, 3], ['S', 13.2, 17.8, 0.1, 3.5, 0.05, SHOP, SMALL, 2], ['S', 20.8, 28.4, 0.1, 4.7, 0.05, BIG, SMALL, 3], ['E', 1, 2.6, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...floors.map((y) => ['S', 0, LONG, y - 0.35, y + 0.8, 0, 0.28, GREY]), ['S', 0, LONG, 18.95, 19.7, 0, 0.28, GREY],
    ...floors.map((y) => ['S', 0, LONG, y + 1.28, y + 1.36, 0.04, 0.1, WHITE]),
    ...bays.map((k) => ['S', BAY * (k + 0.5) - 0.05, BAY * (k + 0.5) + 0.05, GF, 19, 0.04, 0.12, WHITE]),
    // each pier is two fins with a dark slot between them
    ...[0, ...bays.map((k) => k + 1)].flatMap((k) => { const u = Math.min(Math.max(BAY * k, 0.32), LONG - 0.32); return [['S', u - 0.32, u - 0.07, GF, 19.95, 0, 0.6, WHITE], ['S', u + 0.07, u + 0.32, GF, 19.95, 0, 0.6, WHITE]]; }),
    // the round nose of the canopy, in steps
    ['S', 0, 40.1, 5.38, 6.28, 0, 1.25, TUBE], ['S', 0, 40.12, 5.5, 6.16, 1.25, 1.45, TUBE], ['S', 0, 40.14, 5.66, 6, 1.45, 1.55, TUBE],
    ...bays.slice(1).map((k) => ['S', BAY * k - 0.06, BAY * k + 0.06, 5.36, 6.31, 0, 1.58, 0xb4b9bd]),
    ['E', 0, 27.3, 9.1, 9.5, 0, 0.04, 0x7f8a99],
    ['S', 0, LONG, 20.85, 20.98, -4, 0.3, 0x9a7350], ...[1, 3, 5, 7].map((k) => ['S', BAY * k - 0.05, BAY * k + 0.05, 19.1, 20.85, -0.2, -0.1, 0xb9b6ae]), ['S', 0.5, LONG - 0.5, 19.1, 20.85, -4.2, -4, 0x857c70],
    ['S', 15, 15.9, 13.5, 14.1, 0.28, 0.65, 0xdadad4], ['S', 25.2, 26.1, 10.3, 10.9, 0.28, 0.65, 0xdadad4],
    ['S', 0, 0.3, -0.8, 5.38, 0, 0.35, WHITE], ['S', 7.25, 7.6, -0.8, 5.38, 0, 0.3, 0x55585a], ['S', 20.45, 20.75, -0.8, 5.38, 0, 0.3, 0x55585a], ['S', 37.85, 38.27, -0.8, 5.38, 0, 0.4, 0x8d8f8e],
  ],
  cloths: [
    ['S', 0.3, 7.2, 5.3, 1.7, 0.8, 0x9b948b], ['S', 7.7, 20.4, 4.15, 2.2, 1.1, BLUE], ['S', 21, 28.3, 5.3, 1.7, 0.7, 0xb0a596], ['S', 31.6, 38, 5.3, 1.8, 2.1, 0xd3c4b8],
    ['S', 14.75, 18.8, 9.15, 1.3, 1, 0xd9c9b6], ['S', 19.5, 23.6, 9.15, 1.2, 0.7, 0xd9c9b6],
  ],
  boards: [
    ['S', 0.35, 7.2, 0, 4.4, 0.06, 'panfire', 0.12], ['S', 7.65, 20.4, 4.2, 5.3, 0.2, 'betting', 0.6], ['S', 8.3, 10.3, 3.3, 3.75, 0, 'mark', 0.15, 'cloth'], ['S', 15.2, 17.2, 3.3, 3.75, 0, 'mark', 0.15, 'cloth'],
    ['S', 7.65, 13.1, 0, 3.6, 0.06, 'left', 0], ['S', 17.9, 20.4, 0, 3.6, 0.06, 'right', 0],
    ['S', 21.2, 23.1, 2.3, 3.05, 0.09, 'lobby', 0.2], ['S', 24.9, 26.8, 2.3, 3.05, 0.09, 'lobby', 0.2], ['S', 28.5, 31.2, 0, 4.9, 0.1, 'totem', 0.15], ['S', 31.9, 38.15, 15.2, 16.5, 0.68, 'nova', 0.5],
  ],
  pictures: { panfire: [600, 385, panfire], betting: [690, 60, betting], mark: [240, 54, mark], left: [490, 324, wall([[0.6, 0.17, 0.3, '#6c2358'], [0.8, 0.13, 0.48, '#3f2c6b']])], right: [225, 324, wall([[0.15, 0.5, 0.42, '#21508a']])], lobby: [228, 90, lobby], totem: [220, 400, totem], nova: [500, 104, nova] },
  glows: [['S', 14, 1.4, 3.4, 4, 2, 1.2], ['S', 24.6, 1.3, 3.2, 3, 2, 1]],
  street: [
    ['clear', 'S', 11.1, 5.3, 1.5, 'tree'], ['clear', 'S', 19.6, 5.1, 1.5, 'tree'],
    ...[4.4, 10.5, 16.4, 23.2, 28.7, 34.5].map((u) => ['orange', 'S', u, 5]), ['bush', 'S', 31, 5],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_32': { 16448: office } };
