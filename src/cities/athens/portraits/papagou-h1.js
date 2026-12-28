// The long block on the avenue in Παπάγου with the kiosk on its corner. Measured on Mapillary 524442996388621, 510844727678305 and 141510102019053 (December 2022).
// Those photos lie some ten metres off along the avenue and closer to the wall than they were taken: lengths here are fitted to the length the map gives the front.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [3190, -247];
const CREAM = 0xe6d6b2, WHITE = 0xf0eeea, BROWN = 0x51463d, GREY = 0x8d9392, SLATE = 0x4b5054, IRON = 0x33373a;
const ORANGE = 0xe09a24, SAND = 0xd9b277, SALMON = 0xcf9670, PINK = 0xc98f86;

const opap = (g, w, h) => {
  ground(g, w, h, '#1177d8'), (g.fillStyle = '#3b98ea'), g.fillRect(0, 0, w, h * 0.08);
  const x = w * 0.355, y = h * 0.52, r = h * 0.2;
  for (const [a, col] of [[0.6, '#e4483c'], [2.2, '#f0b32c'], [3.8, '#232a5c'], [5.3, '#d5387e']]) (g.fillStyle = col), g.beginPath(), g.ellipse(x + r * Math.cos(a), y + r * Math.sin(a), r * 0.8, r * 0.42, a, 0, 7), g.fill();
  says(g, 'οπαπ', w * 0.46, y, w * 0.24, 'plain', h * 0.72, '#f4f7fa', 800);
};
// a street lamp hides the end of the name in every photo, so the name fades out there instead of being guessed
const kalou = (g, w, h) => { ground(g, w, h, '#17181a'), says(g, 'ΚΑΛΟΥ', w * 0.4, h * 0.42, w * 0.46, 'plain', h * 0.46, '#f2f2ef', 800), (g.fillStyle = '#d5d5d2'), g.fillRect(w * 0.65, h * 0.26, w * 0.02, h * 0.32), g.fillRect(w * 0.7, h * 0.26, w * 0.02, h * 0.32); };
const window2 = (g, w, h) => {
  ground(g, w, h, '#1d2022'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d5557'), f.addColorStop(1, '#23282b'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 10);
  (g.fillStyle = '#101113'), g.fillRect(w * 0.12, h * 0.16, w * 0.26, h * 0.12);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) (g.fillStyle = ['#d9d6cc', '#a8453c', '#e3e1da', '#5f7d8c', '#c9b48a'][(k * 3 + r) % 5]), g.fillRect(w * (0.42 + 0.055 * k), h * (0.42 + 0.13 * r), w * 0.04, h * 0.1);
  (g.fillStyle = '#c9ccca'), g.fillRect(w * 0.38, 0, 5, h), g.fillRect(w * 0.94, 0, 5, h);
};
const blade = (back) => (g, w, h) => {
  ground(g, w, h, back), says(g, 'BLADE', w * 0.5 + 3, h * 0.45 + 3, w * 0.94, 'plain', h * 0.78, 'rgba(20,22,24,.55)', 800), says(g, 'BLADE', w * 0.5, h * 0.45, w * 0.94, 'plain', h * 0.78, '#eceeed', 800);
  g.save(), g.translate(w * 0.74, h * 0.84), g.rotate(-0.22), (g.fillStyle = '#eceeed'), g.fillRect(-w * 0.09, -h * 0.07, w * 0.18, h * 0.15), (g.fillStyle = '#565b5d'), g.fillRect(-w * 0.07, -h * 0.01, w * 0.14, h * 0.03), g.restore();
};

const block = {
  name: 'papagou-h1 block', at: AT, seed: 7746, levels: 5, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: 0xd8cdb9, slab: [0.36, CREAM],
  flats: { rail: 'wall', iron: BROWN, cloth: false },
  ring: [[-10.1, -17.9, 2], [2.2, -14.1, 2], [3.3, -17.6, 0], [14.7, -13.9, 1], [9, 3.2, 1], [-14.5, -4.1, 0]],
  frames: { S: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[4.6, 'blind'], [18.01, 'flats']], 4: [[0.8, 'blind'], [23.9, 'flats'], [24.58, 'blind']] },
  plain: [['N', 0, 10.6, -0.8, 4.7, 0, 0x85857f], ['N', 10.6, 13.4, -0.8, 4.7, 0, 0xd3c8b2], ['N', 13.4, 17.6, -0.8, 4.7, 0, 0x2a2c2e], ['N', 17.6, null, -0.8, 4.7, 0, GREY],
    ['S', 0, 3.2, -0.8, 4.7, 0, SLATE], ['S', 3.2, 6.2, -0.8, 4.7, 0, GREY], ['S', 6.2, null, -0.8, 4.7, 0, 0xa3967f]],
  panes: [['N', 2.7, 4.2, 0.1, 2.9, 0.05, BIG, OFFICE], ['N', 4.3, 6.9, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['N', 7, 10.4, 0.1, 2.9, 0.05, BIG, OFFICE, 2],
    ['N', 17.9, 20.6, 0, 2.9, 0.05, BIG, SMALL, 2], ['N', 21.1, 22.7, 0, 2.9, 0.05, SHOP, SMALL], ['S', 3.5, 5.9, 1.5, 3.1, 0.05, BIG, SMALL], ['S', 6.6, 9.4, 0, 3, 0.05, DOOR]],
  boxes: [
    ['N', 11.4, 12.2, 0, 2.3, 0, 0.06, WHITE], ['N', 11.55, 12.05, 0.3, 2.15, 0.06, 0.08, 0x5d666a], ['N', 13.3, 13.65, -0.8, 4.68, 0, 0.12, WHITE],
    ['N', 20.65, 21.05, -0.8, 2.95, 0, 0.18, WHITE], ['N', 22.9, 24.58, -0.8, 2.95, 0, 0.1, 0xc9cbc8],
    ['S', 9.6, 11.2, -0.8, 4.68, 0, 0.12, 0xb5a27f],
    ...[3.6, 7.2, 11.2].map((u) => ['N', u, u + 0.1, -0.4, 3.05, 2.4, 2.5, IRON]), ['N', 3.6, 11.3, 3.05, 3.17, 2.38, 2.52, IRON], ...[3.6, 7.2, 11.2].map((u) => ['N', u, u + 0.1, 3.05, 3.15, 0, 2.38, IRON]),
    ['N', 14.2, 15, 0.1, 1.3, 0.9, 1.4, 0xe5b91d],
    // the white wall of the corner stands as far out as the balconies, which end against it; only the first balcony runs round it
    ['S', -1.2, 4.6, 5.06, 17.6, -0.6, 0.5, WHITE], ['N', 0, 0.8, 5.06, 17.6, 0, 1.2, WHITE],
    ['S', -1.5, 4.6, 4.7, 5.06, 0, 1.5, CREAM], ['N', 23.9, 24.58, 4.71, 5.05, 0, 1.5, CREAM],
    ['N', 0, 24.6, 16.7, 17.05, 0, 1.4, CREAM], ['S', 4.6, 18, 16.7, 17.05, 0, 1.4, CREAM],
  ],
  rails: [['S', -1.5, 4.6, 5.06, 0.9, 1.45, 'bars', BROWN], ['N', 0.8, 24, 17.05, 0.9, 1.35, 'bars', BROWN], ['S', 4.6, 18, 17.05, 0.9, 1.35, 'bars', BROWN], ['N', 20.8, 24, 0, 0.95, 1.6, 'bars', 0xb9c3c6]],
  cloths: [
    ['N', 0.9, 4.3, 7.55, 1.7, 1.3, ORANGE], ['N', 13, 23.6, 7.55, 0.5, 0.2, SAND],
    ['N', 0.9, 4, 10.55, 1, 0.4, SALMON], ['N', 4.1, 13, 10.55, 1.5, 0.8, ORANGE], ['N', 13.1, 23.6, 10.55, 1.2, 0.4, SAND],
    ['N', 0.9, 4, 13.55, 1.6, 1.1, ORANGE], ['N', 7, 12.5, 13.55, 1.7, 1.3, ORANGE], ['N', 12.6, 23.6, 13.55, 1.7, 1, ORANGE],
    ['N', 1.8, 12, 16.55, 1, 0.3, ORANGE], ['N', 12.1, 23.6, 16.55, 1, 0.3, 0xcf7440],
    ['S', 5.2, 11.6, 10.55, 1.6, 0.9, SAND], ['S', 11.7, 17.6, 10.55, 1.6, 1.1, PINK], ['S', 5.2, 11.4, 13.55, 1.6, 0.9, ORANGE], ['S', 11.5, 17.6, 13.55, 1.6, 0.9, ORANGE], ['S', 5.6, 8.8, 16.55, 1.3, 0.5, ORANGE],
  ],
  hedges: [['N', 0.8, 8.6, 3.9, 0.9]],
  boards: [['N', 2.5, 10.6, 3.2, 3.95, 0.14, 'papagou opap', 0.5], ['N', 13.65, 17.6, 3.85, 4.65, 0.2, 'papagou kalou', 0.35], ['N', 13.7, 17.55, 0, 3.8, 0.06, 'papagou window', 0.25],
    ['N', 18.6, 21.8, 3.25, 4.35, 0.05, 'papagou blade', 0.3], ['S', 0.2, 3, 3.1, 4.1, 0.05, 'papagou blade side', 0.3]],
  pictures: { 'papagou opap': [700, 65, opap], 'papagou kalou': [420, 85, kalou], 'papagou window': [385, 380, window2], 'papagou blade': [352, 121, blade('#8d9392')], 'papagou blade side': [308, 110, blade('#4b5054')] },
  glows: [['N', 5.6, 1.3, 3, 2.6, 2, 1.1], ['N', 15.6, 1.2, 2.6, 2.4, 2, 1.1], ['N', 20, 1.2, 2.8, 2.6, 2, 1.1]],
  street: [['clear', 'N', 20.8, 5.6, 1.5, 'tree'], ['clear', 'N', 26.2, 1.8, 1.5, 'tree'], ['orange', 'N', 2.7, 3.2, 0.9], ['orange', 'N', 9.7, 3.2, 0.8], ['orange', 'S', 0.8, 2.4, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '30_25': { 7746: block } };
