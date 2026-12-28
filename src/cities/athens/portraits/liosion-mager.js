// Λιοσίων with Μάγερ. Measured on Mapillary 407701658007038, 199526752534945, 192897986448859, 8215230978546955, 396772945973022, 506333127993491, 130105499591280 (August 2022), and on 1217445962127176,
// 139751201914596, 143472014929643, 1154068618491628, 645517109888019 (February 2022, at dusk: the colours on the side of Λιοσίων are judged from those). See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-782, -1375];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));

const stones = (g, x, y, w, h, size, seed) => {
  const r = dice(seed); g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), ground(g, 9999, 9999, '#6d5a45');
  for (let v = y; v < y + h; v += size) for (let u = x - size * r(); u < x + w;) { const a = size * (0.8 + r()); (g.fillStyle = ['#a08c70', '#85725a', '#ab9678', '#7f7a66', '#8f7a68'][Math.floor(r() * 5)]), g.fillRect(u + 1, v + 1, a - 2, size - 2), (u += a); }
  g.restore();
};
/** A shop behind a grille of lozenges. */
const grille = (g, x, y, w, h, step) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = '#2b3431'), g.fillRect(x, y, w, h), (g.fillStyle = 'rgba(150,175,165,.28)'), g.fillRect(x + w * 0.08, y + h * 0.1, w * 0.3, h * 0.7);
  (g.strokeStyle = '#8d9189'), (g.lineWidth = 1.2), g.beginPath(); for (let u = -h; u < w; u += step) g.moveTo(x + u, y), g.lineTo(x + u + h, y + h), g.moveTo(x + u + h, y), g.lineTo(x + u, y + h); g.stroke(), g.restore();
};
/** Lettering that nobody can read: a throw-up of fat strokes, bows and hooks. */
const tag = (g, x, y, w, h, fill, edge, seed) => {
  const n = Math.max(3, Math.round(w / h / 0.55)), b = w / n; (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (const [col, thick] of [[edge, 0.34], [fill, 0.2]]) {
    const q = dice(seed * 7919); q(), (g.strokeStyle = col), (g.lineWidth = h * thick);
    for (let k = 0; k < n; k++) {
      const a = x + b * (k + 0.25), t = y + h * (0.16 + 0.14 * q()), f = y + h * (0.76 + 0.1 * q()), e = a + b * (0.45 + 0.25 * q()), c = (t + f) / 2; g.beginPath();
      switch (Math.floor(q() * 5)) {
        case 0: g.ellipse((a + e) / 2, c, (e - a) / 2, (f - t) / 2, 0.2, 0, 7); break;
        case 1: g.moveTo(e, t), g.bezierCurveTo(a - b * 0.2, t, e + b * 0.4, f, a, f); break;
        case 2: g.moveTo(a, f), g.lineTo(a, t), g.quadraticCurveTo(e + b * 0.2, t, e, c), g.lineTo(a, c), g.lineTo(e, f); break;
        case 3: g.moveTo(a, t), g.lineTo(e, t), g.moveTo((a + e) / 2, t), g.lineTo((a + e) / 2, f); break;
        default: g.moveTo(e, t), g.quadraticCurveTo(a - b * 0.15, c, e, f), g.lineTo(e, c);
      }
      g.stroke();
    }
  }
};
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let u = x; u < x + w - h;) { const a = h * (0.4 + r()); g.fillRect(u, y, a, h), (u += a + h * 0.3); } };

/** Tall sashes, dark, or with their shutters closed: the window layer of the game would shrink them to its own size. */
const sash = (frame, dark, slats) => (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = dark), g.fillRect(w * 0.1, h * 0.05, w * 0.37, h * 0.9), g.fillRect(w * 0.53, h * 0.05, w * 0.37, h * 0.9); if (slats) (g.fillStyle = slats); if (slats) for (let y = h * 0.08; y < h * 0.93; y += 6) g.fillRect(w * 0.13, y, w * 0.31, 2), g.fillRect(w * 0.56, y, w * 0.31, 2); };

const WALL = '#ddd6c6', BRONZE = '#5b2b22';
function side(g, w, h) { // Μάγερ, 9.3 m by 5.3
  const m = w / 9.3, Y = (y) => h - y * m; ground(g, w, h, WALL);
  stones(g, 0, Y(3.3), m, 3.3 * m, m * 0.28, 5), stones(g, 2.6 * m, Y(3.4), 1.4 * m, 3.4 * m, m * 0.3, 11), grille(g, m, Y(3.2), 1.6 * m, 2.9 * m, m * 0.16);
  (g.strokeStyle = '#c9c7bf'), (g.lineWidth = 3), g.strokeRect(m, Y(3.2), 1.6 * m, 2.9 * m); says(g, 'ΔΕΡΜΑΤΙΝΑ', 1.35 * m, Y(3.72), 2.5 * m, 'slab', m * 0.4, BRONZE);
  (g.fillStyle = '#4a4540'), g.fillRect(4.1 * m, Y(4.3), 1.7 * m, 0.4 * m), g.fillRect(7.2 * m, Y(4.4), 1.4 * m, 0.45 * m), (g.fillStyle = '#b5ad99'), g.fillRect(7.3 * m, Y(3.3), 1.35 * m, 3.3 * m), grille(g, 7.45 * m, Y(3.15), 1.05 * m, 3 * m, m * 0.2);
  (g.fillStyle = 'rgba(90,75,55,.28)'), g.fillRect(4 * m, Y(0.5), 3.3 * m, 0.5 * m);
}
function furs(g, w, h) { // the cut corner, 4.84 m by 5.3
  const m = w / 4.84, Y = (y) => h - y * m; ground(g, w, h, WALL), stones(g, 0, Y(3.2), 0.9 * m, 3.2 * m, m * 0.28, 8), stones(g, 3.75 * m, Y(3.2), 1.1 * m, 3.2 * m, m * 0.28, 21);
  grille(g, 0.95 * m, Y(3.1), 2.8 * m, 2.9 * m, m * 0.17), (g.strokeStyle = '#d3d1c8'), (g.lineWidth = 4), g.strokeRect(0.95 * m, Y(3.1), 2.8 * m, 2.9 * m), (g.fillStyle = '#d3d1c8'), g.fillRect(2.3 * m, Y(3.1), 4, 2.9 * m);
  says(g, 'Stoitsi', 2.2 * m, Y(4.72), 2.8 * m, 'brush', m * 0.85, '#4a231d', 800), strokes(g, 2.1 * m, Y(4.2), 1.1 * m, m * 0.24, '#4a231d', 3), says(g, 'ΓΟΥΝΑΡΙΚΑ', 2.42 * m, Y(3.52), 4.3 * m, 'slab', m * 0.52, '#4a231d');
}
function front(g, w, h) { // Λιοσίων, the last 4.6 m before the corner
  const m = w / 4.6, Y = (y) => h - y * m; ground(g, w, h, WALL); (g.fillStyle = '#4d4a45'), g.fillRect(0.3 * m, Y(3.2), 1.7 * m, 3.1 * m), (g.fillStyle = '#23292b'), g.fillRect(0.42 * m, Y(3.05), 1.45 * m, 2.7 * m);
  stones(g, 2.1 * m, Y(3.3), 0.3 * m, 3.3 * m, m * 0.26, 4), stones(g, 4 * m, Y(3.3), 0.6 * m, 3.3 * m, m * 0.28, 9), grille(g, 2.4 * m, Y(3.2), 1.6 * m, 2.9 * m, m * 0.17), says(g, 'ΔΕΡΜΑΤΙΝΑ', 3.2 * m, Y(3.75), 2.6 * m, 'slab', m * 0.42, BRONZE);
}
function baths(g, w, h) {
  ground(g, w, h, '#d6d8d8'), (g.fillStyle = '#4b5359'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ΨΑΡΑΔΕΛΛΗΣ', w * 0.57, h * 0.075, w * 0.78, 'plain', h * 0.11, '#e9ecec'), strokes(g, w * 0.2, h * 0.15, w * 0.74, h * 0.025, '#b9c0c2', 6);
  (g.fillStyle = '#e9ecec'), g.beginPath(), g.moveTo(w * 0.09, h * 0.02), g.lineTo(w * 0.15, h * 0.08), g.lineTo(w * 0.09, h * 0.14), g.lineTo(w * 0.03, h * 0.08), g.fill();
  says(g, 'LAUFEN', w * 0.5, h * 0.31, w * 0.4, 'plain', h * 0.06, '#4a4d50', 500), (g.fillStyle = '#26313c'), g.fillRect(w * 0.41, h * 0.4, w * 0.18, h * 0.13), says(g, 'GROHE', w * 0.5, h * 0.47, w * 0.16, 'plain', h * 0.05, '#ffffff');
  (g.fillStyle = '#f3f4f3'), g.fillRect(w * 0.08, h * 0.5, w * 0.28, h * 0.1), g.fillRect(w * 0.64, h * 0.56, w * 0.26, h * 0.1), (g.fillStyle = '#8b8f90'), g.fillRect(w * 0.2, h * 0.38, 4, h * 0.12), g.fillRect(0, h * 0.7, w, 2);
  (g.fillStyle = '#4f8a6a'), g.fillRect(0, h * 0.75, w, h * 0.04), (g.fillStyle = '#d9d5ca'), g.fillRect(0, h * 0.79, w, h * 0.21), says(g, 'ΥΔΡΑΥΛΙΚΟΣ', w * 0.5, h * 0.84, w * 0.6, 'plain', h * 0.07, '#b23a35'), strokes(g, w * 0.1, h * 0.895, w * 0.8, h * 0.03, '#b23a35', 14), strokes(g, w * 0.16, h * 0.95, w * 0.7, h * 0.03, '#5a5552', 15);
}
const lattice = (g, w, h) => { ground(g, w, h, '#2a2d2d'), grille(g, 4, 4, w - 8, h - 4, 11), (g.fillStyle = '#c9ccc7'), g.fillRect(w * 0.12, h * 0.6, w * 0.13, h * 0.25), g.fillRect(w * 0.4, h * 0.62, w * 0.12, h * 0.22); };

const cornerRing = [[3.1, 29.3, 0], [-7.9, 23, 1], [-1.8, 10.6, 1], [3.1, 10.4, 1], [9.4, 18.5, 0]];
const TILE = 0x6a4335, TRIM = 0x6b4a3e;
const stoitsi = {
  name: 'liosion-mager furs', at: AT, seed: 12608, levels: 2, gf: 5.3, fh: 4.7, back: 0, first: 9, paint: 0xe2dccd, slab: [0.12, 0xcfc8b8], worn: 0.35,
  ring: cornerRing, frames: { M: { wall: 1 }, C: { wall: 2 }, L: { wall: 3 } }, storeys: blind(cornerRing, [1, 2, 3]),
  plain: [['M', 0, null, -0.8, 5.3, 0, 0xddd6c6], ['C', 0, null, -0.8, 5.3, 0, 0xddd6c6], ['L', 0, null, -0.8, 5.3, 0, 0xddd6c6]],
  panes: [],
  boxes: [
    ['M', 0, 9.1, 5.3, 5.52, 0, 0.14, TRIM], ['C', 0, 4.84, 5.3, 5.52, 0, 0.14, TRIM], ['L', 0, 10.26, 5.3, 5.52, 0, 0.14, TRIM],
    ['M', -0.3, 13.7, 9.85, 10.1, 0, 0.65, TILE], ['C', -0.2, 5, 9.86, 10.09, 0, 0.65, TILE], ['L', 0, 10.5, 9.85, 10.11, 0, 0.65, TILE],
    ['C', 0.9, 4, 5.34, 5.5, 0.14, 1.05, 0x9a9388], ['M', 5.1, 7.1, -0.4, 1.65, 0.1, 0.75, 0xd2cbb6], ['M', 4.2, 5, 2.7, 3.3, 0.08, 0.42, 0xd8d8d2], ['L', 4.3, 5, 4.3, 4.9, 0.02, 0.4, 0xd8d8d2],
    ['M', 9.15, 9.4, -0.8, 7.2, 0, 0.12, 0x9c8a68], ['M', 13.3, 13.7, -0.8, 7.2, 0, 0.12, 0x9c8a68],
  ],
  rails: [['C', 0.95, 3.95, 5.5, 0.95, 1, 'bars', 0x2b2a2a]],
  cloths: [['L', 0.2, 5.6, 3.35, 1.1, 0.5, 0x2346a0]],
  boards: [...[0.7, 3.7, 6.7].map((u) => ['M', u, u + 1.15, 6.1, 8.4, 0.05, 'sash']), ['M', 9.6, 12.2, 7.7, 9, 0.05, 'sash'], ...[0.8, 2.9, 5.2, 7.6].map((u) => ['L', u, u + 1.05, 6.1, 8.4, 0.05, 'sash']), ['C', 1.7, 3.1, 5.55, 8.4, 0.05, 'sash'], ['M', 0, 9.13, 0, 5.28, 0.05, 'side'], ['C', 0, 4.84, 0, 5.28, 0.05, 'furs'], ['L', 5.65, 10.25, 0, 5.28, 0.05, 'front'], ['M', 9.42, 13.28, 3, 7.1, 0.1, 'baths'], ['M', 9.42, 13.28, 0, 2.98, 0.05, 'lattice'], ['L', 0.4, 5.4, 0, 2.95, 0.05, 'blue'], ['L', 0.7, 4.1, 3.5, 4.4, 0.12, 'chicken', 0.25]],
  pictures: {
    sash: [70, 140, sash('#8a8073', '#2a2422', '#4a332c')], side: [520, 300, side], furs: [400, 437, furs], front: [350, 402, front], baths: [350, 372, baths], lattice: [230, 178, lattice],
    blue: [150, 90, (g, w, h) => { ground(g, w, h, '#1f3f92'); (g.fillStyle = '#16306f'); for (let y = 2; y < h; y += 5) g.fillRect(0, y, w, 2); (g.fillStyle = '#101d3f'), g.fillRect(w * 0.47, 0, 7, h); }],
    chicken: [340, 90, (g, w, h) => { ground(g, w, h, '#20254f'), says(g, 'Max Chicken', w * 0.6, h * 0.5, w * 0.7, 'comic', h * 0.48, '#eef0f6'), (g.fillStyle = '#eef0f6'), g.beginPath(), g.arc(w * 0.12, h * 0.36, h * 0.15, 0, 7), g.ellipse(w * 0.12, h * 0.7, h * 0.26, h * 0.17, 0, 0, 7), g.fill(); }],
  },
  street: [['clear', 'C', 2.1, 0.9, 1.5, 'tree'], ['clear', 'L', 4.2, 8.8, 1.5, 'tree'], ...[0.4, 1.7, 3, 4.3].map((u) => ['bollard', 'C', u, 2.3]), ...[6, 7.4, 8.8].map((u) => ['bollard', 'L', u, 2.3])],
};

const cakes = (g, w, h) => {
  ground(g, w, h, '#c9c2b2'); const m = w / 7.5;
  for (const [x, a, word, s] of [[0.1, 3.3, 'ΓΛΥΚΑ', 31], [3.9, 3.5, 'ΑΡΤΟΣ', 47]]) {
    (g.fillStyle = '#4b4640'), g.beginPath(), g.ellipse((x + a / 2) * m, h - 3.25 * m, (a / 2) * m, 0.68 * m, 0, Math.PI, 0), g.fill(), says(g, word, (x + a / 2) * m, h - 3.52 * m, a * 0.6 * m, 'slab', m * 0.36, '#c8bfa8');
    (g.fillStyle = '#8b8880'), g.fillRect(x * m, h - 3.2 * m, a * m, 3.2 * m), (g.fillStyle = '#6d6a64'); for (let y = 0; y < 3.2; y += 0.14) g.fillRect(x * m, h - y * m, a * m, 2);
    tag(g, (x + 0.3) * m, h - 2.4 * m, (a - 0.6) * m, 1.9 * m, '#34353a', '#5b5c60', s);
  }
};
function falafel(g, w, h) {
  const m = w / 3.7, Y = (y) => h - y * m; ground(g, w, h, '#2a1a14'), (g.fillStyle = '#6b2f1c'), g.fillRect(0, Y(3.6), w, 0.8 * m);
  for (const x of [0.5, 2.1]) (g.fillStyle = '#7fae2e'), g.fillRect(x * m, Y(3.5), 1.1 * m, 0.38 * m), strokes(g, (x + 0.12) * m, Y(3.4), 0.9 * m, 0.14 * m, '#f3e44a', x * 10); strokes(g, 0.3 * m, Y(2.99), 3.1 * m, 0.11 * m, '#f0d23c', 8);
  for (const x of [0.22, 1.85, 3.45]) (g.fillStyle = '#c4572f'), g.beginPath(), g.ellipse(x * m, Y(3.25), 0.17 * m, 0.24 * m, 0.4, 0, 7), g.fill();
  const f = g.createLinearGradient(0, Y(2.75), 0, h); f.addColorStop(0, '#b8702c'), f.addColorStop(0.5, '#e0b070'), f.addColorStop(1, '#8a5a34'), (g.fillStyle = f), g.fillRect(0.85 * m, Y(2.75), 2.35 * m, 2.6 * m);
  (g.fillStyle = '#5a3521'); for (const y of [2.2, 1.85, 1.5]) g.fillRect(2.2 * m, Y(y), 0.95 * m, 0.07 * m); (g.fillStyle = '#26282a'), g.fillRect(0.85 * m, Y(1.35), 1.35 * m, 1.2 * m), says(g, 'Falafel', 1.5 * m, Y(1.02), 1.1 * m, 'brush', 0.36 * m, '#f2f0ea'), (g.fillStyle = '#c98a5a'), g.beginPath(), g.ellipse(1.55 * m, Y(0.55), 0.5 * m, 0.22 * m, -0.2, 0, 7), g.fill();
  for (let k = 0; k < 4; k++) (g.fillStyle = '#d8d2c4'), g.beginPath(), g.ellipse(0.42 * m, Y(2.35 - 0.55 * k), 0.27 * m, 0.18 * m, 0, 0, 7), g.fill(), (g.fillStyle = '#b5622f'), g.beginPath(), g.ellipse(0.42 * m, Y(2.35 - 0.55 * k), 0.18 * m, 0.1 * m, 0, 0, 7), g.fill();
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#c4572f' : '#8fc63a'), g.fillRect(3.27 * m, Y(2.6 - 0.36 * k), 0.35 * m, 0.28 * m); (g.fillStyle = '#b9b4a8'), g.fillRect(0.7 * m, Y(0.18), 2.6 * m, 0.18 * m);
}
const ironDoor = (g, w, h) => { ground(g, w, h, '#26282a'); (g.strokeStyle = '#6f6c64'), (g.lineWidth = 2); for (let k = 0; k < 2; k++) { g.strokeRect(w * (0.05 + 0.47 * k), 3, w * 0.42, h - 6); for (let y = 0.15; y < 0.9; y += 0.17) g.beginPath(), g.arc(w * (0.26 + 0.47 * k), h * y, w * 0.13, 0, 7), g.stroke(); } };
const breadRing = [[12.1, 41.4, 2], [5.3, 51.5, 2], [-5.7, 44.2, 0], [9.4, 18.5, 1], [17.9, 30.7, 0]];
const bread = {
  name: 'liosion-mager bread', at: AT, seed: 12609, levels: 3, gf: 4.5, fh: 3.85, back: 0, first: 9, paint: 0xd2cbbb, slab: [0.12, 0xbfb8a8], worn: 0.45,
  ring: breadRing, frames: { L: { wall: 3 } }, storeys: blind(breadRing, [3]), plain: [['L', 0, null, -0.8, 4.5, 0, 0xc9c2b2]],
  panes: [],
  boxes: [['L', 0.8, 14.5, 4.4, 4.58, 0, 1, 0xb9b2a2], ...[1.7, 4.6, 8.3, 11.3].map((u) => ['L', u, u + 2, 8.32, 8.46, 0, 0.8, 0xb9b2a2]), ['L', 0, 14.8, 11.95, 12.2, 0, 0.8, 0xb9b2a2], ['L', 0.8, 4.6, 3.72, 3.84, 0, 1, 0x3b3835], ['L', 0.55, 0.8, 2.8, 3.3, 0.1, 0.9, 0xc9dc2c]],
  rails: [['L', 0.85, 14.45, 4.58, 0.95, 0.95, 'bars', 0x37353a], ...[1.7, 4.6, 8.3, 11.3].map((u) => ['L', u + 0.05, u + 1.95, 8.46, 0.9, 0.75, 'bars', 0x37353a])],
  boards: [...[4.6, 8.48].flatMap((y) => [2.1, 5, 8.7, 11.7].map((u) => ['L', u, u + 1.2, y, y + 2.6, 0.05, 'sash'])), ['L', 0.8, 4.5, 0, 3.6, 0.06, 'falafel', 0.5], ['L', 4.8, 6.4, 0, 3.4, 0.05, 'door'], ['L', 6.85, 14.35, 0, 3.95, 0.05, 'cakes']],
  pictures: { sash: [70, 150, sash('#8f8a80', '#25282b', '#3b3f42')], falafel: [350, 340, falafel], door: [90, 190, ironDoor], cakes: [390, 205, cakes] }, glows: [['L', 2.6, 1.3, 3, 2.8, 2, 1.3]],
  street: [['clear', 'L', 10.2, 0.9, 1.5, 'tree']],
};

const YELLOW = 0xe8d6a2, PILLAR = 0xc9a493;
const shutters = (seed) => (g, w, h) => { ground(g, w, h, '#77716a'); (g.fillStyle = '#5a554f'); for (let y = 2; y < h; y += 5) g.fillRect(0, y, w, 2); tag(g, w * 0.06, h * 0.3, w * 0.42, h * 0.55, '#8fae3a', '#27301f', seed), tag(g, w * 0.55, h * 0.35, w * 0.38, h * 0.5, '#c9c9c4', '#2a2a2c', seed + 9); };
const stripes = (g, w, h) => { ground(g, w, h, '#e4e0d6'); (g.fillStyle = '#3a3836'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 6, h); };
const arcadeRing = [[-9.6, -32.9, 0], [-3.1, -40.7, 0], [11.2, -32.4, 1], [5.2, -19.4, 1], [1.5, -21.9, 1], [-0.9, -18, 1], [-14.3, -28.4, 2]];
const arcade = {
  name: 'liosion-mager arcade', at: AT, seed: 19241, levels: 2, gf: 4.1, fh: 3.9, back: 0, first: 9, paint: YELLOW, slab: [0.12, 0xd8c79a], worn: 0.25,
  ring: arcadeRing, frames: { R: { wall: 2 }, B: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 }, S: { wall: 6 }, A: { wall: 5, from: [0.05, -3], to: [16.9, -3] } }, storeys: blind(arcadeRing, [2, 3, 4, 5, 6]),
  plain: [['A', 0, null, -0.8, 4.1, 0, 0x6e5246], ['R', 0, null, -0.8, 4.1, 0, 0xd9c393], ['B', 0, null, -0.8, 4.1, 0, 0x5f544d], ['C', 3, null, -0.8, 4.1, 0, 0xd9b7a0], ['S', 0, 3.5, -0.8, 4.1, 0, YELLOW]],
  panes: [],
  boxes: [
    ...[[0.05, 0.6, YELLOW], [5, 5.6, 0xd59a3a], [10.1, 10.8, PILLAR], [13.2, 13.9, PILLAR], [16.3, 16.85, PILLAR]].map(([a, z, c]) => ['W', a, z, -0.8, 4.1, -0.6, 0, c]), ['W', 0, 16.9, 3.7, 4.1, -0.35, 0, YELLOW],
    ...[0.1, 2, 3.9].map((u) => ['B', u, u + 0.5, -0.8, 4.1, 0, 0.12, PILLAR]), ['W', 0.1, 10.7, 4.02, 4.2, 0, 1.1, 0xd6cba9], ['W', 0, 16.9, 7.8, 8.05, 0, 0.12, 0xd9d2bf], ['C', 0, 4.55, 7.81, 8.04, 0, 0.12, 0xd9d2bf],
    ['W', 13.95, 16.3, 0.9, 1.05, -0.7, 0.05, 0x5d5a55], ['W', 16.9, 17.75, -0.4, 1.6, 0.15, 0.75, 0x3c5247], ['W', 9.1, 9.8, 4.2, 4.9, 0.3, 0.65, 0xd8d8d2],
  ],
  floors: [['W', [[0, 0], [16.9, 0], [16.9, -3.05], [0, -3.05]], 4.08, false, 0xb39a7c]],
  rails: [['W', 0.15, 10.65, 4.2, 0.95, 1.04, 'bars', 0xb9b9b2]],
  boards: [['W', 11.5, 12.75, 5.3, 6.5, 0.05, 'pvc'], ['W', 14.4, 15.6, 5.3, 6.5, 0.05, 'pvc'], ['C', 1.4, 2.7, 5.3, 6.5, 0.05, 'pvc'], ['B', 1.5, 2.8, 5.3, 6.5, 0.05, 'pvc'], ...[2.6, 5.4, 8.2].map((u) => ['W', u, u + 1.2, 4.25, 6.5, 0.05, 'pvc']), ['A', 0.6, 4.9, 0, 2.8, 0.05, 'one'], ['A', 5.6, 9.4, 0, 2.8, 0.05, 'two'], ['A', 10.9, 16.4, 0, 2.8, 0.05, 'one'], ['A', 1.6, 5, 2.95, 3.6, 0.06, 'oven'], ['A', 9.7, 10.6, 0, 2.6, 0.06, 'yellow'], ['W', 13.8, 16.5, 2.2, 3.7, 0.12, 'stripes']],
  pictures: { pvc: [80, 80, sash('#eceae4', '#5a6a70')], one: [220, 130, shutters(13)], two: [190, 130, shutters(71)], oven: plate(270, 52, '#8a6655', [['ΦΟΥΡΝΟΣ', 0.54, 'slab', 40, '#5e1f1a']]), yellow: [50, 130, (g, w, h) => { ground(g, w, h, '#d98e22'), (g.fillStyle = '#2e2a26'), g.fillRect(w * 0.2, h * 0.2, w * 0.6, h * 0.16), g.fillRect(w * 0.3, h * 0.5, w * 0.4, h * 0.1); }], stripes: [180, 60, stripes] },
  street: [['clear', 'W', -0.4, 2.1, 1.5, 'tree'], ['clear', 'W', 15.5, 6.5, 1.5, 'tree'], ['pine', 'W', 2.2, 2, 0.9], ['pine', 'W', 6.3, 2, 1.3], ['pine', 'W', 15.9, 2.4, 1.1], ['mulberry', 'B', 3.8, 1.6, 0.7], ['bush', 'S', 1.2, 0.9, 1.6]],
};

const CREAM = 0xe4d9bf, OCHRE = 0xbd9566, BLOCKS = 0xa39a90, IRON = 0x33302e;
function parking(g, w, h) { // the wall of the car park, 11 m by 4.6
  const m = w / 11, Y = (y) => h - y * m; ground(g, w, h, '#d8d0bf'), stones(g, 4.7 * m, 0, 6.3 * m, h, m * 0.3, 77), (g.fillStyle = '#cfc8b8'), g.fillRect(4.7 * m, Y(3.1), 6.3 * m, 3.1 * m);
  (g.fillStyle = '#7f5b40'); const r = dice(5); for (let k = 0; k < 12; k++) g.fillRect(k * 0.4 * m, 0, 0.4 * m, (0.1 + 0.35 * r()) * m); g.fillRect(4.6 * m, 0, 0.25 * m, h);
  says(g, '4€', 1.25 * m, Y(3.75), 1.2 * m, 'plain', m * 0.8, '#22335c'), says(g, '4€', 3.9 * m, Y(3.75), 1.2 * m, 'plain', m * 0.8, '#22335c'), says(g, 'PARKING', 2.6 * m, Y(2.95), 3.7 * m, 'plain', m * 0.85, '#22335c', 800);
  tag(g, 2.5 * m, Y(2.4), 2.1 * m, 1.6 * m, '#8fbf3a', '#7a2434', 3), tag(g, 5.1 * m, Y(2.7), 2.6 * m, 1.7 * m, '#9ac83e', '#2b6f9c', 23), tag(g, 5 * m, Y(4.4), 3 * m, 1.1 * m, '#d9d9d4', '#26262a', 41), tag(g, 8.2 * m, Y(4.5), 2.4 * m, 1.6 * m, '#7cc03a', '#24401f', 59), tag(g, 8 * m, Y(2.5), 2.9 * m, 1 * m, '#deded8', '#2a2a2e', 83), tag(g, 7.9 * m, Y(1.1), 3 * m, 0.8 * m, '#8f9598', '#33363a', 97);
}
const ruinRing = [[-14.6, 14.35, 1], [-21.6, 27.6, 1], [-31.7, 24.2, 2], [-29.8, 18.8, 2], [-23.7, 8.1, 1]];
const cut = (y0, y1) => [[3.1, 3.9], [5.7, 6.5], [11.1, 11.9], [13.5, 14.3]].map(([a, z]) => ['S', a, z, y0, y1, 0, 0.03, OCHRE]);
const ruin = {
  name: 'liosion-mager ruin', at: AT, seed: 18917, levels: 3, gf: 6.4, fh: 4.5, back: 0, first: 9, paint: CREAM, slab: [0.12, 0xd6cbb0], worn: 0.55,
  ring: ruinRing, frames: { S: { wall: 0 }, K: { wall: 1 }, P: { wall: 4 } }, storeys: blind(ruinRing, [0, 1, 2, 3, 4]),
  plain: [['S', 0, null, -0.8, 6.4, 0, CREAM, 0.8], ['K', 0, null, -0.8, 6.4, 0, CREAM, 0.7], ['P', 0, null, -0.8, 6.4, 0, 0xd8cfba, 0.6]],
  panes: [],
  boxes: [
    ['S', 0, 14.98, -0.8, 2.85, 0, 0.08, 0xb3aa98], ['S', 0, 14.98, 2.85, 3.05, 0, 0.2, CREAM], ...cut(3.05, 6.1), ...cut(7.1, 10.4), ...cut(11.6, 14.9), ['S', 0, 14.98, 6.2, 6.4, 0, 0.14, CREAM], ['S', 0, 14.98, 10.7, 10.9, 0, 0.14, CREAM],
    ['S', 4.3, 5.5, 3.1, 4.1, 0, 0.05, BLOCKS], ['S', 12.2, 13.4, 3.1, 4.1, 0, 0.05, BLOCKS], ['S', 6.6, 10.75, -0.4, 4.95, 0, 0.12, CREAM], ['S', 6.85, 8.5, 0.1, 4.65, 0, 0.16, BLOCKS], ['S', 8.85, 10.5, 0.1, 4.65, 0, 0.16, BLOCKS],
    ['S', 6.2, 11.2, 6.42, 6.6, 0, 1.1, 0x8f8272], ['S', 6.2, 11.2, 10.92, 11.1, 0, 1.1, 0x8f8272], ['S', -0.2, 15.1, 15.35, 15.6, 0, 0.8, 0x7a4d3b], ['P', 0, 11, 15.36, 15.59, 0, 0.5, 0x7a4d3b],
    ['S', 15, 16.2, -0.6, 2.9, -0.5, -0.1, BLOCKS], ['P', 0.9, 3.4, -0.4, 1.1, 0.5, 2.1, 0xb9bcae], ['P', 0.9, 3.4, 2.2, 2.32, 0.5, 2.1, 0x8a8d84], ...[0.9, 3.32].flatMap((u) => [0.5, 2.02].map((o) => ['P', u, u + 0.08, 1.1, 2.2, o, o + 0.08, 0x8a8d84])),
    ['S', 8, 9.4, 0.05, 1.3, 1.5, 2.4, 0x274a86], ...[9.6, 11.1, 12.6].map((u) => ['S', u, u + 1.35, 0.05, 1.25, 1.5, 2.4, 0x22382e]),
  ],
  rails: [['S', 6.25, 11.15, 6.6, 0.95, 1.05, 'bars', IRON], ['S', 6.25, 11.15, 11.1, 0.95, 1.05, 'bars', IRON], ['P', 4, 10.5, -0.1, 1.1, 9, 'bars', 0x9a9d9c]],
  boards: [...[4.3, 12.2].flatMap((u) => [['S', u, u + 1.2, 4.1, 5.4, 0.06, 'sash'], ['S', u, u + 1.2, 7.9, 10, 0.06, 'sash'], ['S', u, u + 1.2, 11.8, 13.6, 0.06, 'sash']]), ...[7.1, 9.2].flatMap((u) => [['S', u, u + 1.25, 6.65, 9.2, 0.06, 'sash'], ['S', u, u + 1.25, 11.12, 13.6, 0.06, 'sash']]), ...[7.4, 11.9].flatMap((y) => [1.2, 4.4].map((u) => ['P', u, u + 1.1, y, y + 1.9, 0.05, 'sash'])), ['P', 0.02, 11, 0, 4.6, 0.05, 'parking'], ['S', 13.45, 14.9, 5.35, 6.05, 0.24, 'hotel'], ['P', 8.2, 10.9, 6.6, 8.6, 0.06, 'baths']],
  pictures: { sash: [70, 130, sash('#6b6355', '#20211f', '#3f4238')], parking: [560, 234, parking], hotel: plate(130, 62, '#d9d4c6', [['HOTEL', 0.54, 'plain', 38, '#a8322c']]), baths: [150, 110, (g, w, h) => { ground(g, w, h, '#43494d'), says(g, 'ΨΑΡΑΔΕΛΛΗΣ', w * 0.5, h * 0.3, w * 0.86, 'plain', h * 0.2, '#e9ecec'), strokes(g, w * 0.1, h * 0.5, w * 0.8, h * 0.05, '#b9c0c2', 6), says(g, 'ΜΑΓΕΡ 23', w * 0.5, h * 0.75, w * 0.6, 'plain', h * 0.16, '#e9ecec'); }] },
  street: [['bush', 'S', 2.9, 0.9, 1.5], ['bush', 'S', 5.8, 0.9, 1.5], ['bush', 'S', 11.8, 0.8, 2], ['mulberry', 'S', 15.6, 0.8, 1.6], ['bollard', 'P', 3.9, 12.8], ['bollard', 'P', 6.3, 14.3], ['bollard', 'P', 8.8, 15.8]],
};

const PINK = 0xdba594, PALE = 0xdcc3b4;
const throwUps = (g, w, h) => { ground(g, w, h, '#cfa292'), (g.fillStyle = '#cfcac4'), g.fillRect(0, h * 0.62, w, h * 0.38), (g.fillStyle = '#7d2f3c'), g.fillRect(w * 0.03, h * 0.12, w * 0.52, h * 0.42), tag(g, w * 0.03, h * 0.06, w * 0.5, h * 0.5, '#d5d7da', '#2c2c30', 19), tag(g, w * 0.64, h * 0.16, w * 0.34, h * 0.42, '#c9ccd0', '#2c2c30', 53); (g.strokeStyle = '#3a3638'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.strokeRect(w * (0.02 + 0.25 * k), h * 0.64, w * 0.23, h * 0.13); };
const gableRing = [[35.7, -21.1, 2], [31.8, -12.2, 1], [23.5, -15.8, 2], [21.7, -11.7, 2], [13.5, -15.3, 1], [19.3, -28.3, 2]];
const landings = [1, 2, 3, 4, 5].map((k) => 3.9 + 3.15 * k);
const gable = {
  name: 'liosion-mager gable', at: AT, seed: 15684, levels: 7, gf: 3.9, fh: 3.15, back: 1, first: 1, paint: PALE, slab: [0.2, 0xd9cdbb], worn: { G: 0.55, E: 0.7 }, flats: { rail: 'bars', iron: 0x6b6761 },
  ring: gableRing, frames: { E: { wall: 1 }, H: { wall: 2 }, G: { wall: 3 }, F: { wall: 4 } },
  storeys: { 1: [[long(gableRing, 1), 'flats', { tint: PINK, cloth: false }]], 2: [[long(gableRing, 2), 'blind']], 3: [[long(gableRing, 3), 'blind', { tint: PINK }]] },
  plain: [['E', 0, null, -0.8, 3.9, 0, PALE], ['H', 0, null, -0.8, 3.9, 0, PINK], ['G', 0, null, -0.8, 3.9, 0, PINK, 0.5], ['F', 0, null, -0.8, 3.9, 0, 0xc9b3a6, 0.5]],
  panes: [['F', 1, 4, 0.1, 3, 0.05, SHOP, SMALL], ['F', 6, 7.4, 0, 2.7, 0.05, DOOR], ['F', 9, 12.6, 0.1, 3, 0.05, BIG, SMALL, 2]],
  boxes: [['G', 4.85, 5.15, 4.6, 19.5, 0, 0.02, 0xc9b7a8], ...landings.flatMap((y) => [['E', 0.3, 3.2, y - 0.08, y + 0.04, 0, 1.2, 0x4a4543], ['E', 0.3, 3.2, y - 1.65, y - 1.55, 0.2, 1.2, 0x4a4543]])],
  rails: landings.map((y) => ['E', 0.3, 3.2, y + 0.04, 0.95, 1.18, 'bars', 0x3a3634]),
  boards: [['G', 0.05, 8.9, 1.2, 4.5, 0.05, 'tags']], pictures: { tags: [360, 134, throwUps] },
  street: [['clear', 'G', -2.2, 10.3, 1.5, 'tree'], ['clear', 'G', -1.4, 0.8, 1.5, 'tree'], ['bush', 'G', -1.7, 8.6, 1.7], ['bush', 'G', 1.1, 9.5, 1.8], ['bush', 'G', 4.6, 10.5, 1.8], ['mulberry', 'G', 4.4, 7.6, 1.1], ['mulberry', 'G', 8.3, 11, 1.1], ['bush', 'G', 3, 3, 1.4], ['bush', 'G', 7, 4, 1.4], ['bush', 'G', 8, 12.1, 1.7], ['bush', 'G', 11.5, 13.9, 1.8], ['mulberry', 'G', 13.3, 13, 1.2], ['bush', 'G', 15.2, 16.1, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_21': { 12608: stoitsi, 12609: bread, 19241: arcade, 18917: ruin, 15684: gable } };
