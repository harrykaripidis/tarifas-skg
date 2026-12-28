// The pink house with pointed windows by Καλλιρρόης. Mapillary 419246000302491 and 3106839239629317 (July 2022), 368149328825480, 1138412107021116 and 1441824259616236.
// Metres along the wall are those of 419246000302491: there the wall ends where the glass building begins; the other photo is drawn about an eighth too large.
import { ground } from './draw.js';

const AT = [-242, 916];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const BLUE = '#6f9fae', DARK = '#466f7d';

/** Strokes that look like writing from the cab and say nothing. */
const scrawl = (g, x, y, w, h, col, thick, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * (0.15 + 0.7 * r()));
  g.stroke();
};
const slats = (g, x, y, w, h, step, col) => { (g.fillStyle = col); for (let k = y + step / 2; k < y + h - 1; k += step) g.fillRect(x, k, w, step * 0.4); };

/** Pale blocks with pointed windows; at: their middles in metres. */
const pointed = (wide, at) => (g, w, h) => {
  const m = w / wide; ground(g, w, h, '#f3e9dc'); (g.fillStyle = 'rgba(150,120,98,.4)');
  for (let row = 0; row < 8; row++) { g.fillRect(0, (row * h) / 8, w, 1); for (let x = (row % 2) * m * 0.35; x < w; x += m * 0.7) g.fillRect(x, (row * h) / 8, 1, h / 8); }
  const arch = (x, a, top, foot) => { const s = top + (foot - top) * 0.52; g.beginPath(), g.moveTo(x - a, foot), g.lineTo(x - a, s), g.quadraticCurveTo(x - a, top + (s - top) * 0.45, x, top), g.quadraticCurveTo(x + a, top + (s - top) * 0.45, x + a, s), g.lineTo(x + a, foot), g.closePath(); };
  for (const u of at) {
    const x = u * m; arch(x, m * 0.68, h * 0.1, h * 0.86), (g.fillStyle = '#b98f78'), g.fill(), arch(x, m * 0.55, h * 0.17, h * 0.84), (g.fillStyle = '#2f3033'), g.fill();
    g.save(), g.clip(), (g.strokeStyle = 'rgba(190,190,185,.4)'), (g.lineWidth = 1), g.beginPath();
    for (let k = -h; k < h; k += 8) g.moveTo(x - m, k), g.lineTo(x + m, k + 2 * m), g.moveTo(x + m, k), g.lineTo(x - m, k + 2 * m);
    g.stroke(), (g.fillStyle = '#6d4a38'), g.fillRect(x - 2, 0, 4, h), g.restore();
  }
};
function garage(g, w, h) {
  ground(g, w, h, '#8f8060'); (g.fillStyle = 'rgba(60,48,30,.35)'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#4d4334'), g.fillRect(0, 0, w, 9), g.fillRect(0, 0, 7, h), g.fillRect(w - 5, 0, 5, h);
  scrawl(g, w * 0.12, h * 0.28, w * 0.36, h * 0.17, '#d9d4c4', 4, 5), scrawl(g, w * 0.5, h * 0.42, w * 0.4, h * 0.3, '#d9d4c4', 4, 9);
}
function shutters(g, w, h) {
  ground(g, w, h, DARK); const half = w / 2;
  for (const x of [4, half + 2]) (g.fillStyle = BLUE), g.fillRect(x, 5, half - 6, h - 10), slats(g, x + 9, 14, half - 24, h * 0.4, 7, DARK), slats(g, x + 9, h * 0.52, half - 24, h * 0.42, 7, DARK);
  scrawl(g, 8, h * 0.12, w - 16, h * 0.16, '#1b2226', 5, 21), scrawl(g, 14, h * 0.42, w - 30, h * 0.2, '#1b2226', 5, 33);
}
function narrow(g, w, h) { ground(g, w, h, BLUE), slats(g, 9, 9, w - 18, h - 18, 7, DARK); }
function door(g, w, h) {
  ground(g, w, h, BLUE); (g.fillStyle = DARK), g.fillRect(0, 0, w, 6), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w * 0.54, 0, 4, h), g.fillRect(w * 0.6, h * 0.42, 16, 9);
  scrawl(g, w * 0.07, h * 0.12, w * 0.45, h * 0.32, '#14191c', 8, 41), scrawl(g, w * 0.62, h * 0.2, w * 0.3, h * 0.1, '#2c4b75', 3, 43), scrawl(g, w * 0.1, h * 0.52, w * 0.16, h * 0.1, '#24539a', 4, 47), scrawl(g, w * 0.5, h * 0.64, w * 0.42, h * 0.08, '#3b2f63', 3, 53), scrawl(g, w * 0.08, h * 0.78, w * 0.8, h * 0.17, '#171c20', 6, 59);
}
function gates(g, w, h) {
  ground(g, w, h, '#78a8b5'); (g.fillStyle = DARK), g.fillRect(0, 0, w, 6); for (const x of [0, 0.36, 0.72, 0.99]) g.fillRect(w * x, 0, 4, h);
  // Fat outlined shapes that touch each other: the mass is what one knows from the street, not the letters.
  const r = dice(71), lumps = [0, 1, 2, 3, 4].map((k) => { const x = w * (0.1 + 0.125 * k), y = h * (0.34 + 0.08 * r()); return [0, 1, 2, 3, 4, 5, 6].map((n) => { const a = (n / 7) * 6.283 + r() * 0.5, d = 0.75 + 0.5 * r(); return [x + Math.cos(a) * w * 0.085 * d, y + Math.sin(a) * h * 0.27 * d]; }); });
  g.lineJoin = 'round'; const trace = (c) => { g.beginPath(); for (const q of c) g.lineTo(...q); g.closePath(); };
  for (const [grow, col] of [[22, '#e6e8e6'], [12, '#15171a']]) for (const c of lumps) trace(c), (g.fillStyle = g.strokeStyle = col), (g.lineWidth = grow), g.fill(), g.stroke();
  for (const c of lumps) (g.strokeStyle = '#d9dcda'), (g.lineWidth = 3), g.beginPath(), g.moveTo(...c[5]), g.quadraticCurveTo(...c[1], ...c[2]), g.moveTo(...c[3]), g.lineTo((c[3][0] + c[0][0]) / 2, (c[3][1] + c[0][1]) / 2), g.stroke();
  (g.fillStyle = '#15171a'), g.beginPath(), g.ellipse(w * 0.83, h * 0.36, w * 0.05, h * 0.07, 0.3, 0, 7), g.fill();
  scrawl(g, w * 0.78, h * 0.07, w * 0.19, h * 0.17, '#27404d', 3, 73), scrawl(g, w * 0.02, h * 0.74, w * 0.36, h * 0.2, '#28405e', 4, 79), scrawl(g, w * 0.42, h * 0.74, w * 0.26, h * 0.14, '#a3324a', 5, 83);
}
function grille(g, w, h) { ground(g, w, h, '#5b5650'); (g.fillStyle = '#37332f'); for (let x = 4; x < w; x += 6) g.fillRect(x, 0, 2, h); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#8b8074'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 3); }
function louvre(g, w, h) { ground(g, w, h, '#6b5147'), slats(g, 0, 0, w, h, 13, '#d9b8a8'); }
function roller(g, w, h) { ground(g, w, h, '#d6cfc3'), slats(g, 0, 0, w, h, 9, '#9f978b'); }
function wooden(g, w, h) {
  ground(g, w, h, '#8a5f3f'); for (const x of [0.07, 0.54]) { (g.fillStyle = '#2b2e31'), g.fillRect(w * x, h * 0.05, w * 0.39, h * 0.89), (g.fillStyle = 'rgba(205,205,198,.45)'), g.fillRect(w * (x < 0.5 ? x : 0.78), h * 0.05, w * 0.15, h * 0.89); }
}

const PINK = 0xf2d3c5, TRIM = 0xf0e8dc, SILL = 0xe2c0b0;
const gothic = {
  name: 'kallirois-h9 gothic', at: AT, seed: 9155, levels: 3, gf: 3.85, fh: 5.2, back: 0, first: 9, paint: PINK, slab: [0.2, TRIM],
  ring: [[9, -39, 2], [4.6, -26.6, 2], [15.8, -22.6, 0], [7, 1.9, 1], [-14, -5.5, 0], [-0.8, -42.5, 0]],
  frames: { K: { wall: 3 } },
  storeys: { 0: [[13.16, 'blind']], 1: [[11.86, 'blind']], 3: [[22.27, 'blind']] },
  worn: { K: 0.2 },
  plain: [['K', 0, null, -0.8, 3.85, 0, 0xeecdbe]],
  boxes: [
    ['K', 0, 12.55, 3.7, 3.88, 0, 0.12, SILL], ['K', 0, 12.3, 8.65, 8.9, 0, 0.28, SILL], ['K', 13.2, 22.27, 8.65, 8.9, 0, 0.28, SILL], ['K', 0, 12.3, 11.8, 11.95, 0, 0.16, TRIM], ['K', 13.2, 22.27, 11.8, 11.95, 0, 0.16, TRIM],
    ['K', 0, 22.27, 14, 14.3, 0, 0.22, TRIM], ['K', 5.9, 7.4, 11.95, 13.4, 0, 0.3, PINK], ['K', 12.55, 12.95, -0.8, 12.8, 0, 0.22, 0xf3dacd],
    ['K', 0, 1.85, 6, 6.45, 0, 0.3, TRIM], ['K', 8, 11.2, 6, 6.45, 0, 0.3, TRIM], ['K', 15.35, 17.35, 6.1, 6.4, 0, 0.35, TRIM], ['K', 17.95, 19.85, 6.1, 6.4, 0, 0.35, TRIM], ['K', 15.4, 17.3, 4.2, 4.32, 0, 0.14, TRIM], ['K', 18, 19.8, 4.2, 4.32, 0, 0.14, TRIM],
  ],
  rounds: [['K', 21.6, 0.36, 0.24, 2.7, 15.8, 0xe6e2da]],
  boards: [
    ['K', 0, 12.3, 8.9, 11.8, 0.06, 'k9 five'], ['K', 13.2, 22.27, 8.9, 11.8, 0.06, 'k9 four'],
    ['K', 0.2, 3.2, 0, 3.2, 0.05, 'k9 garage'], ['K', 3.7, 5.2, 0.85, 3.2, 0.07, 'k9 shutters'], ['K', 5.5, 6.25, 0.85, 3.2, 0.07, 'k9 narrow'], ['K', 7.5, 8.3, 2.75, 3.1, 0.05, 'k9 louvre'], ['K', 7.85, 8.2, 1.2, 1.85, 0.05, 'k9 grille'], ['K', 8.6, 11.3, 0, 3.15, 0.06, 'k9 door'],
    ['K', 13.5, 15.15, 1, 3, 0.05, 'k9 grille'], ['K', 15.2, 19.95, 0, 3, 0.06, 'k9 gates'], ['K', 20, 21.6, 0, 2.35, 0.05, 'k9 louvre'],
    ['K', 0, 1.7, 3.95, 6, 0.05, 'k9 roller'], ['K', 8.1, 11.1, 3.95, 6, 0.05, 'k9 roller'], ['K', 15.5, 17.2, 4.32, 6.1, 0.05, 'k9 wooden'], ['K', 18.1, 19.7, 4.32, 6.1, 0.05, 'k9 wooden'],
    ['K', 11, 12, 7.1, 7.5, 0.05, 'k9 grille'], ['K', 13.5, 15.9, 7.1, 7.5, 0.05, 'k9 grille'],
  ],
  pictures: {
    'k9 five': [640, 151, pointed(12.3, [0.7, 2.6, 4.9, 9.15, 10.85])], 'k9 four': [472, 151, pointed(9.07, [1.1, 2.7, 4.9, 6.5])],
    'k9 garage': [300, 320, garage], 'k9 shutters': [165, 258, shutters], 'k9 narrow': [82, 258, narrow], 'k9 door': [297, 346, door], 'k9 gates': [522, 330, gates],
    'k9 grille': [132, 160, grille], 'k9 louvre': [160, 235, louvre], 'k9 roller': [200, 140, roller], 'k9 wooden': [136, 142, wooden],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_30': { 9155: gothic } };
