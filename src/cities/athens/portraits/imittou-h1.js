// Υμηττού, the cream corner house after the church. Measured on Mapillary 1193706764780992, 1377851859362238 (May 2022), 333732922208246 (February 2022), 547594060055928 and 1062662334466999 (November 2021).
// The photographs lie some 3 m beside the map, so metres are counted from the corner of the house in them, not from the wall of the map.
// The stepped office block of the notes is not this house: it stands across the side street.
import { DOOR, ground } from './draw.js';

const AT = [1626, 700];
const CREAM = 0xe9dbb9, PLASTER = 0xd9d4c8, SLAB = 0xd6d0c3, IRON = 0x3f2b27, YELLOW = 0xd9c58c;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const lattice = (g, x, y, w, h, step) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = 'rgba(205,208,206,.55)'), (g.lineWidth = 1.3), g.beginPath();
  for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h);
  g.stroke(), g.restore();
};
/** Empty shop behind its folding grille; posters: purple sheets with white scrawl inside the glass. */
const shop = (n, posters) => (g, w, h) => {
  ground(g, w, h, '#c9c7bf'); const b = w / n, r = dice(7);
  for (let k = 0; k < n; k++) for (const [a, z] of [[0.03, 0.17], [0.2, 0.97]]) {
    const x = k * b + 6, y = h * a, bw = b - 12, bh = h * (z - a), f = g.createLinearGradient(x, y, x, y + bh);
    f.addColorStop(0, '#56605f'), f.addColorStop(1, '#22272b'), (g.fillStyle = f), g.fillRect(x, y, bw, bh);
    if (posters && a > 0.1) {
      (g.fillStyle = '#35324d'), g.fillRect(x, y + bh * 0.42, bw, bh * 0.58), (g.strokeStyle = 'rgba(205,202,220,.45)'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x + bw * 0.1, y + bh * 0.8);
      for (let i = 1; i < 7; i++) g.lineTo(x + bw * (0.1 + 0.13 * i), y + bh * (0.52 + 0.4 * r())); g.stroke();
    }
    lattice(g, x, y, bw, bh, 13);
  }
};
function garage(g, w, h) {
  ground(g, w, h, '#b9bcbb'); for (const k of [0, 1]) (g.fillStyle = '#5f6b70'), g.fillRect(w * (0.03 + 0.48 * k), h * 0.04, w * 0.46, h * 0.6), (g.fillStyle = '#a4a8a7'), g.fillRect(w * (0.03 + 0.48 * k), h * 0.67, w * 0.46, h * 0.3);
  lattice(g, 0, 0, w, h, 12);
}
function ribs(g, w, h) { ground(g, w, h, '#d8c07c'); for (let x = 0; x < w; x += 12) (g.fillStyle = '#a58d52'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#e8d7a0'), g.fillRect(x + 5, 0, 3, h); }
function shutter(g, w, h) { ground(g, w, h, '#4a302b'); (g.fillStyle = '#2f1d1b'); for (let y = 5; y < h - 4; y += 6) g.fillRect(5, y, w - 10, 2.5); g.fillRect(w / 2 - 1.5, 0, 3, h); }
function open(g, w, h) { ground(g, w, h, '#e4e2da'); for (const k of [0, 1]) (g.fillStyle = '#39444a'), g.fillRect(w * (0.07 + 0.46 * k), h * 0.06, w * 0.4, h * 0.88), (g.fillStyle = 'rgba(225,225,215,.35)'), g.fillRect(w * (0.07 + 0.46 * k), h * 0.06, w * 0.17, h * 0.88); }
function sign(g, w, h) { // the letters cannot be read in any photograph
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3f86ab'), f.addColorStop(0.5, '#6fb0a6'), f.addColorStop(1, '#3a78a8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = '#d9d59a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.08, h * 0.65); for (let k = 1; k < 13; k++) g.lineTo(w * (0.08 + 0.068 * k), h * (k % 2 ? 0.35 : 0.68)); g.stroke();
}
function scrawl(g, w, h) { // no words: only the red block with its black edge and the thin strokes beside it
  ground(g, w, h, '#d9d4c8'); (g.lineJoin = 'round');
  for (let k = 0; k < 7; k++) { const x = w * (0.2 + 0.112 * k), y = h * (0.3 + 0.05 * (k % 2)); g.beginPath(), g.moveTo(x, h * 0.9), g.lineTo(x + 3, y), g.lineTo(x + w * 0.085, y + 4), g.lineTo(x + w * 0.09, h * 0.88), g.lineTo(x + w * 0.055, h * 0.6), g.closePath(), (g.fillStyle = '#b5202c'), g.fill(), (g.strokeStyle = '#231a1c'), (g.lineWidth = 5), g.stroke(); }
  (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.02 + 0.02 * k), h * 0.85), g.lineTo(w * (0.03 + 0.02 * k), h * (0.35 + 0.1 * (k % 3))); g.stroke();
}

const F1 = 4.5, FH = 3.3, floors = [F1, F1 + FH];
const house = {
  name: 'imittou-h1 cream', at: AT, seed: 12444, levels: 3, gf: F1, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.2, SLAB],
  ring: [[21.4, -6.6, 0], [20, -1.7, 2], [13.1, -2.7, 2], [9.2, 0.3, 2], [10.8, 2.7, 0], [5, 7, 1], [-0.7, -1.5, 1], [11.5, -9.7, 1]],
  frames: { W: { wall: 5 }, M: { wall: 6 }, N: { wall: 7 } },
  storeys: { 5: [[10.18, 'blind']], 6: [[14.66, 'blind']], 7: [[10.37, 'blind']] },
  worn: { W: 0.2 },
  plain: [['M', 0, null, -0.8, F1, 0, PLASTER], ['N', 0, null, -0.8, F1, 0, PLASTER], ['W', 0, 9.1, -0.8, F1, 0, PLASTER], ['W', 9.1, null, -0.8, F1, 0, YELLOW]],
  panes: [
    ['M', 8.1, 9.5, 0, 3.5, 0.04, DOOR]],
  boxes: [
    ['M', 0, 0.5, -0.8, 11.1, 0, 0.1, PLASTER], ['M', 14.16, 14.66, -0.8, 11.1, 0, 0.1, PLASTER], ['N', 9.87, 10.37, -0.8, 11.08, 0, 0.1, PLASTER], ['W', 0, 0.4, -0.8, 11.08, 0, 0.1, PLASTER], ['W', 8.7, 9.1, -0.8, 11.1, 0, 0.12, PLASTER],
    ...floors.flatMap((y) => [['M', 3.4, 14.1, y - 0.12, y + 0.08, 0, 1.2, SLAB], ['N', 0.3, 9.8, y - 0.12, y + 0.08, 0, 1.2, SLAB]]),
    ['M', 3.4, 14.4, 11.02, 11.24, 0, 1.2, SLAB], ['N', 0.1, 9.8, 11.02, 11.24, 0, 1.2, SLAB],
    ['M', 7.2, 9.4, 11, 14.2, -4.6, -2.4, 0xc3bba9],
    ['M', 7.75, 8, -0.1, 3.6, 0, 0.12, SLAB], ['M', 9.6, 9.85, -0.1, 3.6, 0, 0.12, SLAB],
    ['W', 9.2, 10, 3, 3.65, 0.02, 0.4, 0xd5d5cf], ['W', 6.4, 8.3, 1.18, 1.3, 0, 0.14, SLAB],
  ],
  rails: floors.flatMap((y) => [['M', 3.45, 14.05, y + 0.08, 0.95, 1.14, 'bars', IRON], ['N', 0.35, 9.75, y + 0.08, 0.95, 1.14, 'bars', IRON]]),
  boards: [
    ['M', 0.7, 3.6, 0.15, 3.05, 0.05, 'wide'], ['M', 4.2, 6.9, 0.15, 3.05, 0.05, 'wide'], ['M', 10.7, 13.3, 0.15, 3.05, 0.05, 'bare'], ['M', 2.2, 5.1, 3.12, 3.68, 0.14, 'sign'],
    ['M', 0.7, 3.6, 3.72, 4.32, 0.05, 'ribs'], ['M', 4.2, 6.9, 3.72, 4.32, 0.05, 'ribs'], ['M', 10.7, 13.3, 3.72, 4.32, 0.05, 'ribs'],
    ['N', 0.6, 3.4, 0.15, 3.05, 0.05, 'wide'], ['N', 3.9, 6.7, 0.15, 3.05, 0.05, 'wide'], ['N', 7.2, 9.6, 0.15, 3.05, 0.05, 'bare'],
    ['N', 0.6, 3.4, 3.72, 4.32, 0.05, 'ribs'], ['N', 3.9, 6.7, 3.72, 4.32, 0.05, 'ribs'], ['N', 7.2, 9.6, 3.72, 4.32, 0.05, 'ribs'],
    ['W', 0.5, 4.5, 0, 3.05, 0.05, 'garage'], ['W', 0.5, 4.5, 3.45, 4.2, 0.05, 'ribs'], ['W', 6.5, 8.2, 2.2, 3.05, 0.06, 'shutter'], ['W', 5, 8.65, 0.1, 1.15, 0.03, 'scrawl'],
    ['M', 1.5, 2.8, 5.4, 6.2, 0.05, 'open'], ['M', 8.5, 9.8, 7.88, 10.2, 0.05, 'open'], ['N', 7.6, 8.9, 4.58, 6.9, 0.05, 'open'], ['W', 6.5, 8.2, 1.3, 2.2, 0.05, 'open'],
    ['M', 1.5, 2.8, 6.2, 6.95, 0.06, 'shutter'], ['M', 1.5, 2.8, 8.7, 10.2, 0.05, 'shutter'],
    ...[[5, 0], [8.5, 0], [11.6, 0], [5, 1], [11.6, 1]].map(([u, k]) => ['M', u, u + 1.3, 4.58 + FH * k, 6.9 + FH * k, 0.05, 'shutter']),
    ...[[1.6, 0], [4.6, 0], [1.6, 1], [4.6, 1], [7.6, 1]].map(([u, k]) => ['N', u, u + 1.3, 4.58 + FH * k, 6.9 + FH * k, 0.05, 'shutter']),
    ...[[0.9, 0], [6.5, 0], [0.9, 1], [6.5, 1]].map(([u, k]) => ['W', u, u + 1.6, 5.4 + FH * k, 6.9 + FH * k, 0.05, 'shutter']),
  ],
  pictures: { wide: [330, 330, shop(2, true)], bare: [300, 330, shop(2, false)], garage: [420, 320, garage], ribs: [300, 64, ribs], shutter: [110, 190, shutter], open: [110, 150, open], sign: [300, 58, sign], scrawl: [380, 110, scrawl] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_29': { 12444: house } };
