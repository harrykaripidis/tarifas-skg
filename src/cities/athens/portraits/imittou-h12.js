// Υμηττού, the block of flats with the pizza shop and the taekwondo club. Mapillary 172207715273360, 177563197986636, 442547000606629 and 430352525556971 (May 2022).
// Two photographs from different places put the street wall 1.9 m behind the line of the map: hence the ring.
import { BIG, CAFE, WINDOW, ground, says } from './draw.js';

const AT = [1727, 637];
const GF = 5.4, FH = 3;
const WALL = 0xb9b0a4, SLAB = 0x857e74, WHITE = 0xe4e2dc, NAVY = 0x2b2d4c, RED = 0xc4272c, GREEN = 0x1f5f4c;
const LONG = 21.87, SIDE = 12.4;

const badge = (g, x, y, w, h, delivery) => {
  g.save(), g.beginPath(), g.roundRect(x, y, w, h, w * 0.08), g.clip(), ground(g, 0, 0, 0, '#fff');
  (g.fillStyle = '#e3ad2f'), g.fillRect(x, y, w, h), (g.fillStyle = '#2c7a4c'), g.beginPath(), g.moveTo(x + w * 0.62, y), g.lineTo(x + w, y), g.lineTo(x + w, y + h * 0.42), g.fill();
  (g.fillStyle = '#b9263a'), g.beginPath(), g.ellipse(x + w * 0.3, y + h * 0.95, w * 0.85, h * 0.77, 0.12, 0, 7), g.fill();
  if (delivery) for (let k = 0; k < 4; k++) says(g, 'DELIVERY', x + w / 2, y + h * (0.27 + 0.19 * k), w * 0.88, 'plain', h * 0.2, k % 2 ? '#f6e9da' : '#f0b93a', 800);
  else says(g, 'PIZZA', x + w * 0.45, y + h * 0.52, w * 0.7, 'plain', h * 0.23, '#fff', 800), says(g, 'EXPRESS', x + w * 0.52, y + h * 0.74, w * 0.86, 'plain', h * 0.23, '#fff', 800);
  g.restore(), (g.strokeStyle = '#d9d6cf'), (g.lineWidth = 3), g.beginPath(), g.roundRect(x, y, w, h, w * 0.08), g.stroke();
};
const posters = (g, w, h) => { ground(g, w, h, '#3a3c55'); for (let k = 0; k < 7; k++) badge(g, (w * k) / 7 + 3, 4, w / 7 - 6, h - 8, k % 2); };
const pylon = (g, w, h) => { ground(g, w, h, '#eceae4'), badge(g, 5, 5, w - 10, h * 0.78, false); g.fillStyle = '#26272b'; for (let k = 0; k < 7; k++) g.fillRect(w * (0.1 + 0.117 * k), h * 0.85, w * 0.08, h * 0.09); };
/** The shop's number stands here on the real one: only a handset and strokes. */
const phone = (g, w, h) => {
  ground(g, w, h, '#c4272c'), (g.strokeStyle = '#f7efec'), (g.lineWidth = 3), g.beginPath(), g.arc(h * 0.5, h * 0.5, h * 0.34, 0, 7), g.stroke(), (g.lineWidth = 6), g.beginPath(), g.arc(h * 0.62, h * 0.42, h * 0.2, 1.6, 3.6), g.stroke();
  g.fillStyle = '#f7efec'; for (let k = 0; k < 10; k++) { const x = h * 1.05 + ((w - h * 1.2) * k) / 10, b = (w - h * 1.2) / 10 - 5; g.fillRect(x, h * 0.2, b, h * 0.6), (g.fillStyle = '#c4272c'), g.fillRect(x + b * 0.34, h * 0.33, b * 0.3, h * 0.11), g.fillRect(x + b * 0.34, h * 0.56, b * 0.3, h * 0.11), (g.fillStyle = '#f7efec'); }
};
const offer = (g, w, h) => {
  ground(g, w, h, '#efece4'), says(g, 'PIZZA EXPRESS', w * 0.5, h * 0.36, w * 0.5, 'plain', h * 0.2, '#b9263a', 800), (g.fillStyle = '#c4272c'), g.fillRect(0, h * 0.86, w, h * 0.14), g.fillRect(w * 0.2, h * 0.53, w * 0.6, h * 0.07);
  for (let k = 0; k < 9; k++) { const x = w * (0.06 + 0.11 * k), y = h * (k % 2 ? 0.76 : k > 1 && k < 7 ? 0.12 : 0.24); (g.fillStyle = '#c98a3a'), g.beginPath(), g.ellipse(x, y, h * 0.17, h * 0.11, 0, 0, 7), g.fill(), (g.fillStyle = '#a8392a'), g.beginPath(), g.ellipse(x, y, h * 0.13, h * 0.08, 0, 0, 7), g.fill(); }
};
const price = (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#f2d21c'), g.fillRect(0, 0, w * 0.4, h), says(g, 'μόνο', w * 0.2, h * 0.17, w * 0.3, 'plain', h * 0.2, '#c4272c'), says(g, '11€', w * 0.2, h * 0.58, w * 0.36, 'plain', h * 0.5, '#1d1d1f', 800), (g.fillStyle = '#b5452f'), g.beginPath(), g.ellipse(w * 0.7, h * 0.65, w * 0.22, h * 0.25, 0, 0, 7), g.fill(), (g.fillStyle = '#33343c'), g.fillRect(w * 0.45, h * 0.1, w * 0.48, h * 0.14); };
const counter = (g, w, h) => { ground(g, w, h, '#a81c26'), (g.fillStyle = '#d8d4cc'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#7d141c'), g.fillRect(0, h * 0.82, w, h * 0.18); };
const grille = (g, w, h) => {
  ground(g, w, h, '#a01824'), (g.strokeStyle = '#cf8f8f'), (g.lineWidth = 1.3), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  (g.fillStyle = '#8f9090'), g.fillRect(w * 0.34, h * 0.2, w * 0.44, h * 0.8), (g.fillStyle = '#6a6c6d'); for (let y = 0.24; y < 0.98; y += 0.04) g.fillRect(w * 0.37, h * y, w * 0.38, h * 0.018);
  (g.strokeStyle = '#8b1822'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
};
const ribs = (g, w, h) => { ground(g, w, h, '#cfccc6'); for (let k = 0; k < 26; k++) (g.fillStyle = '#a5a099'), g.fillRect((w * k) / 26, 0, w / 65, h), (g.fillStyle = '#dedbd5'), g.fillRect((w * (k + 0.45)) / 26, 0, w / 80, h); };
const club = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b2250'), f.addColorStop(1, '#0e1230'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = '#dfe3ea'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.03, h * 0.62), g.lineTo(w * 0.1, h * 0.52), g.lineTo(w * 0.17, h * 0.4), g.moveTo(w * 0.1, h * 0.52), g.lineTo(w * 0.13, h * 0.8), g.stroke(), (g.fillStyle = '#dfe3ea'), g.beginPath(), g.arc(w * 0.08, h * 0.42, 6, 0, 7), g.fill();
  says(g, 'K A I S A R I A N I    C L U B', w * 0.61, h * 0.17, w * 0.72, 'slab', h * 0.17, '#aeb6c8', 400), says(g, 'TAE KWON DO', w * 0.6, h * 0.62, w * 0.76, 'slab', h * 0.56, '#e9ecf1', 400);
};
const gym = (g, w, h) => {
  ground(g, w, h, '#1c2340'); const m = w / 9.2;
  for (const [a, b] of [[0.2, 2.8], [5.9, 9.2]]) {
    const f = g.createLinearGradient(a * m, 0, b * m, h); f.addColorStop(0, '#41618f'), f.addColorStop(0.5, '#7f9dc0'), f.addColorStop(1, '#2f4b7c'), (g.fillStyle = f), g.fillRect(a * m, 0, (b - a) * m, h);
    g.fillStyle = 'rgba(215,228,242,.13)'; for (let k = 0; k < 9; k++) g.beginPath(), g.ellipse((a + ((b - a) * (k + 0.5)) / 9) * m, h * (0.2 + 0.25 * (k % 4)), m * 0.4, h * 0.09, -0.5, 0, 7), g.save(), g.clip(), g.fillRect(a * m, 0, (b - a) * m, h), g.restore();
    const x = ((a + b) / 2) * m; says(g, 'TARGETING & EXPERTISING', x, h * 0.5, (b - a) * m * 0.7, 'slab', 12, '#1b2547'), says(g, 'SELF CONFIDENCE', x + m * 0.3, h * 0.57, (b - a) * m * 0.5, 'slab', 12, '#1b2547'), says(g, 'METHODOLOGY & CONSULTATION', x, h * 0.65, (b - a) * m * 0.8, 'slab', 12, '#1b2547');
  }
  (g.fillStyle = '#11141d'), g.fillRect(3.2 * m, h * 0.08, 2.3 * m, h * 0.92), (g.strokeStyle = '#8d97a8'), (g.lineWidth = 2.5);
  for (let k = 0; k < 5; k++) g.beginPath(), g.arc((3.85 + 0.25 * k) * m, h * (k % 2 ? 0.62 : 0.57), m * 0.15, 0, 7), g.stroke();
  (g.fillStyle = '#c9cdd2'), g.fillRect(4.9 * m, h * 0.42, m * 0.3, m * 0.4), (g.fillStyle = '#39415c'), g.fillRect(4.33 * m, h * 0.3, 4, h * 0.7);
};
const entry = (g, w, h) => {
  ground(g, w, h, '#7d5546'); g.fillStyle = 'rgba(40,24,20,.35)'; for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.5);
  const a = w * 0.15, b = w * 0.84, t = h * 0.06, l = h * 0.4; (g.fillStyle = '#34302d'), g.fillRect(a, t, b - a, l - t);
  g.fillStyle = '#dcd8cf'; const s = (b - a) / 9; for (let r = 0; r * s < l - t - 2; r++) for (let c = 0; c < 9; c++) (r + c) % 2 ? g.fillRect(a + c * s, t + r * s + s * 0.3, s * 1.15, s * 0.34) : g.fillRect(a + c * s + s * 0.33, t + r * s, s * 0.34, s * 1.1);
  (g.fillStyle = '#1c1613'), g.fillRect(a, h * 0.46, b - a, h * 0.54), (g.fillStyle = '#6b3f2b'), g.fillRect(a + 6, h * 0.5, w * 0.36, h * 0.48), (g.fillStyle = '#4e2c1e'), g.fillRect(a + 14, h * 0.54, w * 0.3, h * 0.18), g.fillRect(a + 14, h * 0.75, w * 0.3, h * 0.19);
};

const floors = [0, 1, 2, 3].map((k) => GF + FH * k);
const decks = [...floors, GF + FH * 4];
/** White rails that lie level, and their posts: the railing the game has stands upright. */
const lying = (f, a, z, y, o) => [
  ...[0.22, 0.42, 0.62, 0.84].map((r) => [f, a, z, y + r, y + r + 0.07, o - 0.04, o, WHITE]),
  ...Array.from({ length: Math.round((z - a) / 2.7) + 1 }, (_, k, n = Math.round((z - a) / 2.7)) => { const u = a + ((z - a - 0.06) * k) / n; return [f, u, u + 0.06, y, y + 0.84, o - 0.1, o - 0.05, 0xc9c6bf]; }),
];
const ends = (f, u, y, o) => [0.22, 0.42, 0.62, 0.84].map((r) => [f, u, u + 0.04, y + r, y + r + 0.07, 0, o - 0.04, WHITE]);

const pizza = {
  name: 'imittou-h12 pizza', at: AT, seed: 13999, levels: 6, gf: GF, fh: FH, back: 1, first: 1, sun: false, paint: WALL, slab: [0.24, SLAB],
  ring: [[-9.3, 18.5, 2], [-7.2, 9.55, 1], [2.24, 1.5, 1], [14.77, 19.43, 0], [7.1, 25.1, 2], [4.3, 26.9, 2], [0.5, 21.5, 2], [-4.3, 24.9, 2]],
  frames: { S: { wall: 1 }, N: { wall: 2 }, R: { wall: 1, from: [0.35, 7], to: [-1.15, 7] } },
  storeys: { 1: [[SIDE, 'blind']], 2: [[LONG, 'blind']] },
  plain: [['N', 0, 12.85, -0.8, GF, 0, 0x7d5546], ['N', 12.85, null, -0.8, GF, 0, NAVY], ['S', 0, null, -0.8, GF, 0, NAVY]],
  panes: [
    ['N', 13.5, 16, 0.25, 2.4, 0.05, BIG, CAFE], ['N', 16.4, 18.9, 0.1, 2.4, 0.05, BIG, CAFE, 2], ['N', 19.3, 21.3, 0.25, 2.4, 0.05, BIG, CAFE], ['S', 0.8, 4.7, 0.3, 2.3, 0.05, BIG, CAFE, 2],
    ...floors.flatMap((y, k) => [...[1, 5.2, 9.4, 13.6, 17.8].map((u) => ['N', u, u + 2.6, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 2, k + 1]), ['S', 6.4, 8.6, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 2, k + 1], ['S', 9.6, 11.8, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 2, k + 1]]),
  ],
  boxes: [
    ['N', 12.85, LONG + 0.12, 4.65, 5.36, 0, 0.14, RED], ['S', -0.12, SIDE, 4.65, 5.36, 0, 0.14, RED],
    ['N', 9.75, 12.85, 4.75, 5.36, 0, 0.1, 0x8e877c], ['N', 9.85, 12.75, 2.66, 2.88, 0, 0.6, 0xb7aea0], ['N', 0.55, 9.3, 3.9, 5.3, 0, 0.1, 0x14182f],
    ...decks.flatMap((y) => [['N', 0, LONG, y - 0.3, y + 0.14, 0, 1.4, SLAB], ...lying('N', 0.02, LONG, y, 1.4), ...ends('N', LONG - 0.04, y, 1.4), ['S', 5.7, SIDE, y - 0.29, y + 0.13, 0, 1.2, SLAB], ...lying('S', 5.7, SIDE, y, 1.2), ...ends('S', 5.7, y, 1.2)]),
    ['S', 0.45, 5.65, GF + 0.02, GF + FH * 4 + 0.3, 0, 0.12, 0xc9c6c0],
    ['N', 11.9, 12.7, 7.4, 8, 0, 0.35, 0xdad8d2], ['N', 16.6, 17.4, 10.5, 11.1, 0, 0.35, 0xdad8d2], ['S', 8.75, 9.5, 7.5, 8.1, 0, 0.35, 0xdad8d2], ['S', 8.75, 9.5, 16.4, 17, 0, 0.35, 0xdad8d2],
    // The sign on the corner of the pavement stands on a leaning beam: short steps make the slant.
    ...Array.from({ length: 14 }, (_, k) => ['S', 0.35 - 0.055 * k, 0.8 - 0.055 * k, -0.2 + 0.32 * k, 0.12 + 0.32 * k, 7.1, 7.45, RED]), ...Array.from({ length: 14 }, (_, k) => ['S', 0.15 - 0.04 * k, 0.35 - 0.055 * k, -0.2 + 0.32 * k, 0.12 + 0.32 * k, 7.14, 7.41, 0xb4b6b8]),
    ['S', -1.15, 0.35, 4.2, 6.3, 7.02, 7.55, 0x2e6d63],
  ],
  cloths: [
    ['N', 0.4, 5, GF + 2.68, 1.5, 1.2, GREEN], ['N', 5.2, 10, GF + 2.68, 1.5, 1.1, GREEN],
    ['N', 0.4, 7, GF + 5.68, 1.6, 0.8, GREEN], ['N', 7.2, 15.6, GF + 5.68, 1.6, 0.9, GREEN], ['N', 16, 21.4, GF + 5.68, 1.1, 0.4, 0x2a6a56],
    ['N', 0.4, 7, GF + 8.68, 1.6, 0.8, GREEN], ['N', 7.2, 15.6, GF + 8.68, 1.6, 0.7, GREEN],
    ['N', 0.4, 5.4, GF + 11.68, 1.6, 0.9, GREEN], ['N', 5.6, 15, GF + 11.68, 1.6, 0.8, GREEN], ['N', 15.2, 21.6, GF + 11.68, 1.6, 0.8, GREEN],
    ['S', 6, 12.2, GF + 5.68, 1, 0.3, 0x3a5f6c], ['S', 6, 12.2, GF + 8.68, 1, 0.3, 0x3a5f6c], ['S', 9.2, 12.3, GF + 11.68, 1.5, 0.8, 0x2f7a5c],
  ],
  hedges: [['S', 2.5, 11, 4.6, 0.9]],
  boards: [
    ['N', 0.6, 9.75, 0, 3.9, 0.05, 'gym', 0.05], ['N', 0.55, 9.3, 3.9, 5.3, 0.14, 'club', 0.2, -0.4], ['N', 9.8, 12.8, 0, 4.7, 0.05, 'entry'],
    ['N', 12.9, 21.85, 3.5, 4.64, 0.08, 'posters', 0.35], ['S', 0.05, 11.4, 3.5, 4.64, 0.08, 'posters', 0.35], ['N', 17.9, 21.6, 4.7, 5.32, 0.16, 'phone', 0.35], ['S', 0.2, 4.6, 4.7, 5.32, 0.16, 'phone', 0.35],
    ['N', 13.5, 16, 2.4, 3.48, 0.07, 'offer', 0.15], ['N', 16.4, 18.9, 2.4, 3.48, 0.07, 'offer', 0.15], ['N', 19.3, 21.3, 2.4, 3.48, 0.07, 'price', 0.15], ['S', 0.8, 4.7, 2.3, 3.48, 0.07, 'offer', 0.15],
    ['N', 13.5, 16, 0.25, 1.05, 0.08, 'counter'], ['S', 5.75, 8.75, 0, 3.4, 0.06, 'grille'], ['S', 0.45, 5.65, GF + 0.05, GF + FH * 4 + 0.28, 0.14, 'ribs'],
    ['S', -1.13, 0.33, 4.22, 6.28, 7.58, 'pylon', 0.5], ['R', 0.02, 1.48, 4.22, 6.28, 0.02, 'pylon', 0.5],
  ],
  pictures: { posters: [840, 118, posters], phone: [340, 56, phone], pylon: [190, 268, pylon], offer: [330, 110, offer], price: [220, 119, price], counter: [64, 32, counter], grille: [270, 306, grille], ribs: [390, 16, ribs], club: [690, 112, club], gym: [690, 292, gym], entry: [270, 423, entry] },
  glows: [['N', 17.4, 1.3, 3.4, 3.4, 2, 1.2], ['S', 2.8, 1.3, 3, 2.6, 2, 1.2]],
  street: [
    ['clear', 'N', 7.8, 3.8, 1.6, 'tree'], ['clear', 'N', 16.2, 3.8, 1.6, 'tree'], ['clear', 'N', 24.9, 3.7, 1.6, 'tree'],
    ...[1.3, 5.2, 13.4, 16.1, 20.3].map((u) => ['orange', 'N', u, 1.9, 0.72]), ['scooter', 'N', 17.9, 3], ['scooter', 'N', 19, 3],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_29': { 13999: pizza } };
