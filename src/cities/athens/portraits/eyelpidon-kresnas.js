// Ευελπίδων with Κρέσνας. Measured on Mapillary 131532289430618, 782278029700482 and 143536255054450 (August 2022), 810143473698336, 420615610046407, 3297079843952476 and 766220801196294 (July 2022), 4673589812743632 and 5826424184069348 (April 2022), 183576237400091, 5102791579740839, 376107577821473, 103904288977378, 729232091553526 and 389370293122723 (February 2022).
// Two photos of the nose cross 2.4 m before the map's wall, and those of the patisserie 2 m behind its corner: both rings are mended by a part of that.
// The courts over the road are a landmark with a model of its own; the trees before them hang on the nose house, since only a portrait can carry them. Their railing is left out: it stands further than the 20 m a portrait may reach.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [824, -2314];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const TAUPE = 0x51473f, MARBLE = 0x25272e, PALE = 0xcfc9bc, SLAB = 0xe0ddd4, RED = 0x9c3a30, FOREST = 0x0f4a38;
const gregory = (g, w, h) => says(g, 'Γρηγόρης', w / 2, h * 0.5, w * 0.95, 'brush', h * 0.72, '#5fae3c');
const onTaupe = (g, w, h) => { ground(g, w, h, '#51473f'), gregory(g, w, h); };
/** Glass of the coffee shop, with its green and white notices. */
const counter = (g, w, h) => {
  ground(g, w, h, '#1b1c1c'), shade(g, 5, 5, w - 10, h - 10, '#4a4f4c', '#191b1b');
  (g.fillStyle = '#8b8d86'), g.fillRect(w * 0.05, h * 0.05, w * 0.55, h * 0.27);
  (g.fillStyle = '#7d5c3c'), g.fillRect(w * 0.1, h * 0.6, w * 0.8, h * 0.05), (g.fillStyle = '#c9a56a'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.12 + 0.11 * k), h * 0.55, w * 0.07, h * 0.045);
  (g.fillStyle = '#efeee6'), g.fillRect(w * 0.03, h * 0.62, w * 0.27, h * 0.34); g.beginPath(), (g.fillStyle = '#d98d2b'), g.arc(w * 0.165, h * 0.85, w * 0.1, 0, 7), g.fill(), (g.fillStyle = '#5d9a37'), g.fillRect(w * 0.08, h * 0.82, w * 0.17, h * 0.03);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 3 === 1 ? '#e8efe2' : '#4aa845'), g.fillRect(w * (0.66 + 0.13 * (k % 2)), h * (0.52 + 0.13 * ((k / 2) | 0)), w * 0.11, h * 0.11);
  (g.fillStyle = '#151616'), g.fillRect(w * 0.32, 0, 6, h), g.fillRect(w * 0.62, 0, 7, h), g.fillRect(w * 0.94, 0, 7, h);
};
const juice = (g, w, h) => { ground(g, w, h, '#1d1d1c'), (g.fillStyle = '#f0eee2'), g.fillRect(4, 4, w - 8, h - 8), (g.fillStyle = '#e9a92c'), g.beginPath(), g.moveTo(w * 0.25, h * 0.3), g.lineTo(w * 0.78, h * 0.26), g.lineTo(w * 0.66, h * 0.82), g.lineTo(w * 0.36, h * 0.82), g.fill(); };
const cups = (g, w, h) => { ground(g, w, h, '#2f9a45'), (g.strokeStyle = '#d9e6d4'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), (g.fillStyle = '#e6f0de'), g.fillRect(w * 0.2, h * 0.1, w * 0.6, h * 0.05), g.fillRect(w * 0.28, h * 0.18, w * 0.44, h * 0.03), (g.fillStyle = '#1d211e'), g.fillRect(w * 0.17, h * 0.4, w * 0.29, h * 0.42), g.fillRect(w * 0.54, h * 0.34, w * 0.29, h * 0.48); };
/** Black and white panels with scraps of green and red. */
const mural = (g, w, h) => {
  ground(g, w, h, '#1c1d1c'); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 320; k++) (g.fillStyle = ['#b9b8b1', '#7d7e79', '#343634', '#b9b8b1', k % 4 ? '#4b4d4a' : '#5f9a3a', '#141514', '#262826'][k % 7]), g.beginPath(), g.ellipse(w * r(), h * r(), 3 + 15 * r(), 2 + 7 * r(), 3 * r(), 0, 7), g.fill();
  (g.fillStyle = '#a23a3c'), g.fillRect(w * 0.36, h * 0.82, w * 0.3, h * 0.1), (g.fillStyle = '#111'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 5, h);
};
const baths = (name) => (g, w, h) => {
  ground(g, w, h, '#25272e'), (g.fillStyle = '#4c4f57'), g.fillRect(0, h * 0.42, w, h * 0.035), g.fillRect(0, h * 0.18, w, h * 0.03);
  for (const [a, b, door] of [[0.1, 0.31], [0.4, 0.63, 1], [0.75, 0.95]]) {
    const x = w * a, y = h * 0.27, W = w * (b - a), H = h * (door ? 0.61 : 0.57);
    shade(g, x, y, W, H, '#39403f', '#15181a'), (g.strokeStyle = '#a9a8a1'), (g.lineWidth = 5), g.strokeRect(x, y, W, H);
    for (let k = 0; k < 4; k++) (g.fillStyle = k === 1 ? '#5d2626' : '#8f928e'), g.beginPath(), g.ellipse(x + W * (0.16 + 0.22 * k), y + H * (0.84 + 0.03 * (k % 2)), W * 0.1, H * 0.07, 0, 0, Math.PI), g.fill(), g.fillRect(x + W * (0.14 + 0.22 * k), y + H * 0.86, W * 0.04, H * 0.11);
    (g.fillStyle = 'rgba(190,200,198,.12)'), g.fillRect(x + W * 0.12, y + 4, W * 0.2, H - 8), (g.fillStyle = '#6c6f6b'), g.fillRect(x + 4, y + H * 0.6, W * 0.4, 4);
    if (door) (g.fillStyle = '#a9a8a1'), g.fillRect(x + W * 0.58, y, 4, H), (g.fillStyle = '#dcdcd4'), g.fillRect(x + W * 0.45, y + H * 0.5, 14, 17);
  }
  if (name) says(g, 'ΚΥΡΙΤΣΗΣ', w * 0.51, h * 0.115, w * 0.24, 'plain', h * 0.085, '#c98a2c');
};
const shutter = (g, w, h) => { ground(g, w, h, '#4b4440'); for (let y = 3; y < h; y += 8) (g.fillStyle = '#3c3633'), g.fillRect(0, y, w, 2.5); };
const louvres = (g, w, h) => { ground(g, w, h, '#2a2928'); for (let x = 0; x < w; x += 44) (g.fillStyle = '#5d5c58'), g.fillRect(x, 0, 5, h); for (let y = 4; y < h; y += 9) (g.fillStyle = '#484744'), g.fillRect(0, y, w, 3); };
const tag = (g, w, h) => { ground(g, w, h, '#cfc9bc'), (g.strokeStyle = '#2c3a55'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.1), g.lineTo(w * 0.13, h * 0.5), g.lineTo(w * 0.32, h * 0.15), g.moveTo(w * 0.15, h * 0.35), g.lineTo(w * 0.38, h * 0.5), g.lineTo(w * 0.5, h * 0.2), g.lineTo(w * 0.6, h * 0.5), g.lineTo(w * 0.72, h * 0.15), g.lineTo(w * 0.9, h * 0.3), g.lineTo(w * 0.72, h * 0.45), g.moveTo(w * 0.3, h * 0.7), g.lineTo(w * 0.5, h * 0.9), g.lineTo(w * 0.55, h * 0.65), g.lineTo(w * 0.75, h * 0.88), g.stroke(); };

const nose = {
  name: 'eyelpidon-kresnas nose', at: AT, seed: 12055, levels: 5, gf: 5.4, fh: 3.12, back: 0, first: 1, sun: true, paint: 0xc9c2b4, slab: [0.42, SLAB],
  flats: { rail: 'wall', iron: 0xd9d6cd, cloth: 0xb9ab97, stripes: false },
  ring: [[32.6, -30.4, 2], [30.3, -28.5, 2], [32.6, -25.7, 2], [35.1, -26.8, 0], [37.8, -19, 1], [6.9, -10.15, 1], [4.7, -14.8, 1], [27.1, -35.7, 0]],
  frames: { E: { wall: 4 }, N: { wall: 5 }, K: { wall: 6 } },
  storeys: { 4: [[10.8, 'flats'], [21.4, 'flats'], [32.14, 'flats']], 5: [[5.14, 'flats']], 6: [[2.2, 'blind'], [11.6, 'flats'], [21, 'flats'], [30.66, 'flats']] },
  plain: [['E', 0, 20.6, -0.8, 5.4, 0, TAUPE], ['E', 20.6, 30, -0.8, 5.4, 0, MARBLE], ['E', 30, null, -0.8, 5.4, 0, PALE], ['N', 0, null, -0.8, 5.4, 0, TAUPE], ['K', 0, 2.2, -0.8, 5.4, 0, PALE], ['K', 2.2, 14.4, -0.8, 5.4, 0, MARBLE], ['K', 14.4, 21.6, -0.8, 5.4, 0, PALE], ['K', 21.6, null, -0.8, 5.4, 0, TAUPE]],
  panes: [['E', 1.4, 5, 0.3, 3.7, 0.05, SHOP, CAFE, 2], ['E', 7.7, 9.8, 0.1, 3.9, 0.05, SHOP, CAFE], ['E', 10.7, 14.7, 0.7, 3.8, 0.05, BIG, CAFE, 2], ['E', 15.7, 19.9, 1, 3.8, 0.05, BIG, CAFE, 2], ['E', 30.4, 31.7, 0, 3.2, 0.05, DOOR], ['K', 17.3, 20.3, 0.2, 3.5, 0.05, DOOR], ['K', 14.8, 15.7, 1, 2.6, 0.05, WINDOW, 0, 1, 1], ['K', 0.3, 1.9, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ['E', 15.7, 19.9, 0.2, 1, 0, 0.08, 0x77736b], ['K', 9, 11.2, -0.5, 0.25, 0, 0.5, 0xaaa79d], ['K', 5.6, 6.6, 4.1, 5, 0, 0.45, 0xbdb9ac], ['K', 11.6, 12.6, 4.2, 5.1, 0, 0.45, 0xbdb9ac],
    ...[1, 2, 3, 4].flatMap((k) => ['E', 'N', 'K'].map((f) => [f, f === 'K' ? 2.3 : 0, { E: 32.1, N: 5.14, K: 30.6 }[f], 5.4 + 3.12 * (k - 1) + 1.12, 5.4 + 3.12 * (k - 1) + 1.17, 1.38, 1.44, RED])),
    ['E', 0, 32.1, 17.6, 18.05, 0, 1.4, SLAB], ['N', 0, 5.14, 17.61, 18.04, 0, 1.4, SLAB], ['K', 2.2, 30.6, 17.6, 18.05, 0, 1.4, SLAB],
  ],
  cloths: [['N', 0, 5.14, 4.3, 1.9, 0.45, 0x2b2725], ['E', 0, 5.6, 4.3, 1.3, 0.35, 0x2b2725], ['E', 9, 17, 14.4, 1.6, 0.7, 0xcabfa8], ['K', 3, 11, 17.5, 1.6, 0.5, 0xc0a47c], ['E', 22, 31, 17.5, 1.5, 0.4, 0xb8ad9a]],
  rounds: [['N', 2.5, 3.6, 0.04, -0.1, 2.5, 0xd8d6cf], ['N', 2.5, 3.6, 1.45, 2.36, 2.56, FOREST], ['N', 2.5, 3.6, 1.05, 2.56, 2.7, FOREST], ['N', 2.5, 3.6, 0.7, 2.7, 2.83, FOREST], ['N', 2.5, 3.6, 0.35, 2.83, 2.95, FOREST],
    ...[['N', 1.2, 2.4], ['N', 3.8, 2.6], ['E', 8.8, 1.7], ['E', 11.6, 1.6], ['E', 17, 1.6]].flatMap(([f, u, o]) => [[f, u, o, 0.36, 0.7, 0.75, 0xc8bda6], [f, u, o, 0.05, -0.1, 0.7, 0x222222]])],
  boards: [['N', 1.1, 3.9, 4.45, 5.25, 0.06, 'name', 0.35], ['E', 1.3, 4, 4.45, 5.25, 0.06, 'name', 0.35], ['N', 0.5, 3.35, 0.35, 3.8, 0.06, 'counter', 0.3], ['N', 3.6, 4.35, 1.1, 3, 0.08, 'juice', 0.2], ['E', 5.7, 7, 1.5, 3.3, 0.08, 'cups', 0.2],
    ['K', 27.9, 30.5, -0.3, 5.2, 0.06, 'mural'], ['K', 2.3, 14.4, -0.1, 5.3, 0.05, 'baths', 0.12], ['E', 20.7, 30, -0.1, 5.3, 0.05, 'baths2', 0.12], ['K', 21.8, 27.5, -0.1, 4.1, 0.05, 'shutter'], ['K', 21.8, 27.5, 4.3, 5.3, 0.3, 'louvres'], ['K', 15.9, 17.1, 1.5, 2.9, 0.05, 'tag']],
  pictures: { name: [308, 88, onTaupe], counter: [314, 380, counter], juice: [75, 190, juice], cups: [130, 180, cups], mural: [230, 450, mural], baths: [680, 304, baths(true)], baths2: [520, 302, baths(false)], shutter: [120, 90, shutter], louvres: [300, 54, louvres], tag: [120, 140, tag] },
  glows: [['N', 2, 1.2, 3, 2.6, 2, 1.2], ['E', 9, 1.2, 3, 3, 2, 1.2], ['K', 8.6, 1.2, 3, 2.6, 2, 0.8]],
  street: [['clear', 'E', 8.2, 21.7, 2, 'tree'], ['clear', 'E', -1.2, 21.3, 2, 'tree'], ['mulberry', 'E', 4.1, 22.4, 1], ['mulberry', 'E', -0.4, 22.8, 1], ['mulberry', 'E', -4.9, 23.1, 1], ['mulberry', 'E', -9.4, 23.4, 1], ['cypress', 'E', 3.4, 26.8, 1.5], ['cypress', 'E', -2.3, 27.2, 1.7], ['cypress', 'E', -5.8, 27.4, 1.5], ['cypress', 'E', -11.1, 27.8, 1.7],
    ['clear', 'E', 25.7, 4.6, 4, 'tree'], ['clear', 'E', 10.6, 11.7, 3, 'tree'],
    ...[7.2, 14.1, 19.8, 24, 29.4].map((u) => ['mulberry', 'E', u, 2.3, 1]), ...[6.4, 16.4, 22.4].map((u) => ['mulberry', 'K', u, 1.7, 0.9]), ['mulberry', 'N', 0.3, 2.2, 0.4],
    ...[14.3, 15.9, 17.5, 21, 22.6].map((u) => ['bollard', 'E', u, 3.4]), ...[1, 2.4, 3.8, 5.2].map((u) => ['bollard', 'N', u, 4.7]),
    ['mulberry', 'E', 7.6, 12.6, 0.9], ...[4, 8.6, 12, 17, 22].map((u) => ['bush', 'E', u, 12.6, 1])],
};

const BROWN = 0x3a2a29, AWN = 0x9a8f80;
const delis = (g, w, h) => { ground(g, w, h, '#3a2a29'), says(g, 'δεληγιάννη', w * 0.5, h * 0.4, w * 0.96, 'brush', h * 0.68, '#e9e6e0'); [['#a8323a', 0.62], ['#c0392f', 0.74], ['#e0a02c', 0.86]].forEach(([c, x]) => ((g.fillStyle = c), g.fillRect(w * x, h * 0.78, w * 0.1, h * 0.18))); };
const illy = (g, w, h) => { ground(g, w, h, '#c4202b'), says(g, 'illy', w / 2, h * 0.48, w * 0.8, 'plain', h * 0.6, '#ffffff'); };
const lines = (g, w, h) => { ground(g, w, h, '#3a2a29'), (g.fillStyle = '#b32a30'); for (let k = 0; k < 4; k++) g.fillRect(0, h * (0.04 + 0.25 * k), w, h * 0.15); };
const patisserie = {
  name: 'eyelpidon-kresnas patisserie', at: AT, seed: 12064, levels: 6, gf: 6.3, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xb9b2a5, slab: [0.36, 0xd5d2c9],
  flats: { rail: 'bars', iron: 0xdedbd2, cloth: 0x1f5c4a, stripes: false },
  ring: [[-10.4, -51.6, 1], [10.2, -34, 1], [-7.4, -17.9, 1], [-11.6, -20.8, 0], [-6.9, -29.9, 0], [-7.7, -30.5, 2], [-6.3, -32.6, 2], [-18.1, -43, 0]],
  frames: { K: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[8, 'flats'], [16, 'flats'], [23.85, 'flats']], 2: [[5.1, 'flats']] },
  plain: [['K', 0, null, -0.8, 6.3, 0, BROWN], ['E', 0, null, -0.8, 6.3, 0, BROWN]],
  panes: [['E', 0.2, 1.2, 0.7, 2.9, 0.05, SHOP, CAFE], ['E', 1.4, 4.4, 0.7, 2.9, 0.05, BIG, CAFE, 2], ['E', 0.6, 3.6, 4.75, 6, 0.05, WINDOW, 0, 2, 1], ['K', 0.6, 3.2, 0.7, 2.9, 0.05, BIG, CAFE], ['K', 4, 6, 0, 2.9, 0.05, SHOP, CAFE], ['K', 6.5, 13.3, 0.5, 2.9, 0.05, BIG, CAFE, 3], ['K', 14.5, 16, 0, 2.7, 0.05, DOOR], ['K', 17, 22.8, 0.4, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [['E', 4.5, 5.1, -0.8, 3.4, 0, 0.1, 0xd8d5ce], ['K', 0, 0.5, -0.8, 3.4, 0, 0.1, 0xd8d5ce], ['K', 3.3, 3.8, -0.8, 3, 0, 0.1, 0xd8d5ce], ['E', 0, 4.5, -0.8, 0.68, 0, 0.09, 0xd8d5ce], ['K', 0.5, 3.3, -0.8, 0.68, 0, 0.09, 0xd8d5ce]],
  cloths: [['E', 0.05, 5, 3.85, 1.5, 1.1, AWN], ['K', 0.1, 4.5, 3.85, 1.4, 1, AWN], ['K', 4.6, 9, 3.85, 1.4, 1, AWN], ['K', 9.1, 13.5, 3.85, 1.4, 1, AWN],
    ['E', 0.2, 4.9, 9.1, 1.9, 1.5, 0x2d6b62], ['E', 0.2, 4.9, 12.2, 1.8, 0.9, 0x1e6a50], ['E', 0.2, 4.9, 15.2, 1.7, 0.6, 0x1f5c4a], ['K', 0.3, 7.8, 9.1, 1.9, 1.4, 0x1f5c4a], ['K', 8.2, 15.8, 9.1, 1.8, 0.8, 0x1c5745], ['K', 0.3, 7.8, 12.2, 1.8, 1, 0x1f5c4a], ['K', 0.3, 15.8, 15.2, 1.7, 0.6, 0x1c5745]],
  boards: [['E', 1.5, 3.9, 3.92, 4.7, 0.06, 'delis', 0.4], ['K', 0.4, 2.8, 3.92, 4.7, 0.06, 'delis', 0.4], ['E', 0, 1.4, 4, 4.45, 0.05, 'lines'], ['E', 4, 5.1, 4, 4.45, 0.05, 'lines'], ['K', 2.9, 13.6, 4, 4.45, 0.05, 'lines'], ['K', 0.02, 0.48, 2.95, 3.38, 0.14, 'illy', 0.4], ['E', 4.55, 5, 2.1, 2.5, 0.14, 'illy', 0.4]],
  pictures: { delis: [280, 91, delis], illy: [60, 56, illy], lines: [40, 48, lines] },
  glows: [['E', 2.8, 1.2, 3, 2.4, 2, 1.2], ['K', 5, 1.2, 3, 3, 2, 1.2]],
  street: [...[4, 7.3, 10.3, 14.6].map((u) => ['mulberry', 'K', u, 2.2, 0.9]), ['clear', 'E', -1.7, 12.9, 3, 'tree'], ['clear', 'E', 4.8, 8.9, 3, 'tree'], ['clear', 'E', 13.3, 13.7, 3, 'tree']],
};

const IVORY = 0xc6bcab;
const joinery = (g, w, h) => { ground(g, w, h, '#6b3122'); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) shade(g, w * (0.05 + 0.24 * i), h * (0.04 + 0.155 * j), w * 0.18, h * 0.125, '#4a4038', '#1c1613'); (g.fillStyle = '#4e2015'), g.fillRect(w * 0.49, 0, 4, h), g.fillRect(0, h * 0.84, w, 5); };
const words = (g, w, h) => { ground(g, w, h, '#c6bcab'), says(g, 'Bonsai', w / 2, h * 0.52, w * 0.94, 'slab', h * 0.85, '#3b3a38'); };
const valance = (g, w, h) => { ground(g, w, h, '#a9a295'); for (const x of [0.25, 0.75]) says(g, 'cafe Bonsai', w * x, h * 0.5, w * 0.3, 'slab', h * 0.7, '#35322f'); for (const x of [0.03, 0.5, 0.97]) (g.fillStyle = '#4a3a33'), g.beginPath(), g.arc(w * x, h / 2, h * 0.38, 0, 7), g.fill(); };
const floors = [6.9, 10.2, 13.5];
const bonsai = {
  name: 'eyelpidon-kresnas bonsai', at: AT, seed: 12065, levels: 5, gf: 5.8, fh: 3.3, back: 1, first: 1, sun: true, paint: IVORY, slab: [0.24, 0xcac2b3],
  flats: { rail: 'bars', iron: 0x3a3937, cloth: 0xd2cdc2, stripes: false },
  ring: [[-20.9, -38.1, 2], [-19.6, -37.4, 2], [-18.8, -38.4, 2], [-13.9, -35.1, 2], [-15, -33, 2], [-13.9, -32.4, 2], [-12.7, -34, 2], [-6.9, -29.9, 0], [-11.6, -20.8, 1], [-26.6, -29.2, 0]],
  frames: { E: { wall: 8 } },
  storeys: { 8: [[1.6, 'flats'], [10.6, 'blind'], [17.19, 'flats']] },
  plain: [['E', 0, null, -0.8, 5.8, 0, IVORY]],
  panes: [...floors.flatMap((y) => [2.9, 5.35, 7.8].map((u) => ['E', u, u + 1.4, y, y + 1.5, 0.04, WINDOW, 0, 1, 1])), ['E', 0.1, 1.2, 4.3, 4.9, 0.05, WINDOW, 0, 1, 1], ['E', 1.8, 3.9, 4.3, 4.9, 0.05, WINDOW, 0, 1, 1], ['E', 5.7, 7.6, 0.2, 3.4, 0.05, DOOR], ['E', 9.8, 15.1, 0.2, 3.1, 0.05, BIG, CAFE, 3], ['E', 13.8, 15.1, 4.1, 4.7, 0.05, WINDOW, 0, 1, 1]],
  boxes: [['E', 4.1, 5.1, 4.4, 5.3, 0, 0.5, 0xd5d2c8], ['E', 4.1, 5, 2, 2.6, 0, 0.18, 0xd0ccc0], ['E', 5.2, 7.9, 3.55, 3.7, 0, 0.5, 0xbab1a2], ['E', 5.3, 5.65, -0.8, 3.55, 0, 0.08, 0x3d4049], ['E', 7.65, 7.95, -0.8, 3.55, 0, 0.08, 0x3d4049], ...floors.map((y) => ['E', 2.4, 9.8, y - 0.18, y - 0.06, 0, 0.09, 0xd2cabb])],
  cloths: [['E', 0, 4.8, 4.15, 1.4, 0.75, 0xa9a295], ['E', 9.6, 15.3, 3.95, 1.2, 0.5, 0x5d2229], ['E', 10.8, 17, 11.9, 1.4, 0.4, 0xd2cdc2], ['E', 10.8, 17, 15.2, 1.4, 0.4, 0xd2cdc2]],
  boards: [['E', 0, 1.15, 0.2, 3.1, 0.06, 'joinery', 0.1], ['E', 1.65, 3.85, 0.2, 3.1, 0.06, 'joinery', 0.1], ['E', 1.8, 3.6, 5, 5.5, 0.06, 'words'], ['E', 0, 4.8, 3.12, 3.42, 1.43, 'valance']],
  pictures: { joinery: [180, 260, joinery], words: [200, 56, words], valance: [500, 32, valance] },
  glows: [['E', 2, 1.2, 2.8, 2.4, 1.9, 0.8], ['E', 12.4, 1.2, 3, 2.6, 1.9, 1]],
  street: [['clear', 'E', 3.7, 2.1, 1.5, 'tree'], ['orange', 'E', 8.7, 2.1, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_17': { 12055: nose, 12064: patisserie, 12065: bonsai } };
