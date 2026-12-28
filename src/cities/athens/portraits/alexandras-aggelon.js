// Λεωφόρος Αλεξάνδρας with Αυτοκρατόρων Αγγέλων, measured on panoramas of 2022 (Mapillary 670002477565891, 920869281932599, 153349943788923, 353799300049502, 316780047228718, 5149798415079208, 1034859027381714, 355507406637789)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are some metres off: widths were scaled to the houses of the map.
import { BIG, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, says } from './draw.js';

const AT = [265, -1689];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, y, fh, f) => Array.from({ length: n }, (_, k) => f(y + k * fh, k)).flat();
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Lines that cannot be read, as print looks from the street. */
const print = (g, x, y, w, rows, step, col, seed, size = 3) => { const r = dice(seed); for (let k = 0; k < rows; k++) for (let a = x, e = x + w * (0.6 + 0.4 * r()); a < e; ) { const l = Math.min(4 + 14 * r(), e - a); box(g, col, a, y + k * step, l, size), (a += l + 4); } };
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, '#66757f'), f.addColorStop(0.5, '#2c353c'), f.addColorStop(1, '#46525b'), box(g, f, x, y, w, h); };
/** A window in its frame; how far the roller shutter is down. */
const sash = (frame, shutter, shut) => (g, w, h) => { ground(g, w, h, frame); const a = w * 0.06, b = h * 0.05; glass(g, a, b, w - 2 * a, h - 2 * b), box(g, frame, w / 2 - 3, b, 6, h - 2 * b), box(g, shutter, a, b, w - 2 * a, (h - 2 * b) * shut); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) box(g, 'rgba(40,36,30,.3)', a, y, w - 2 * a, 1.5); };
/** A tag that says nothing: a row of loops and hooks, each as high as it likes. */
const scrawl = (g, x, y, w, h, col, seed, thick = 0.13) => {
  const r = dice(seed), n = Math.max(3, Math.min(8, Math.round((w / h) * 1.5))), s = w / n; (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * thick)), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + k * s, t = y + h * 0.3 * r(), b = y + h * (0.72 + 0.28 * r()), q = s * (0.75 + 0.35 * r()), up = r() < 0.5; g.beginPath(), g.moveTo(a, up ? b : t), g.bezierCurveTo(a + q * r() * 0.4, up ? t : b, a + q * (0.6 + 0.4 * r()), up ? t : b, a + q * 0.8, (t + b) / 2), g.quadraticCurveTo(a + q * (r() - 0.1), b, a + q * 1.05, up ? b : t), g.stroke(); }
};
const roller = (col, more) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, 'rgba(0,0,0,.2)', 0, y, w, 1.5), box(g, 'rgba(255,255,255,.12)', 0, y + 2, w, 1.5); more?.(g, w, h); };
/** Blots where the sign bears somebody's name. */
const blurred = (g, x, y, w, h, n, col, seed) => { const r = dice(seed), q = w / n; for (let k = 0; k < n; k++) { const t = h * (0.7 + 0.3 * r()); box(g, col, x + k * q, y + h - t, q * 0.74, t); } };

/* The white block by the park: tyres */
const LIME = 0xebe7dc, A1 = 4.8, AF = 2.85;
const tyres = (g, w, h) => { ground(g, w, h, '#c0243a'), says(g, 'momo', w * 0.5, h * 0.36, w * 0.86, 'wide', h * 0.5, '#f0e4e2', 900), says(g, 'Tires', w * 0.72, h * 0.78, w * 0.45, 'brush', h * 0.36, '#f0e4e2'); };
const grille = (g, w, h) => { glass(g, 0, 0, w, h); (g.strokeStyle = '#cfc8b8'), (g.lineWidth = 3); for (let x = 4; x < w; x += 11) box(g, '#cfc8b8', x, 0, 3, h); for (const y of [0.02, 0.5, 0.95]) box(g, '#cfc8b8', 0, h * y, w, 4); g.beginPath(), g.arc(w * 0.7, h * 0.5, w * 0.22, 0, 7), g.stroke(); };
const park = {
  name: 'alexandras-aggelon tyres', at: AT, seed: 28912, levels: 7, gf: A1, fh: AF, back: 1, first: 1, paint: LIME, slab: [0.22, 0xe0dccf], worn: 0.2, flats: { rail: 'bars', iron: 0xc3c0b6, cloth: false },
  ring: [[6, -44.5, 0], [6.4, -21.3, 1], [-9, -23.4, 2], [-9.2, -39.4, 1]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[14.4, 'flats', { deep: 1.3 }], [15.54, 'blind']], 2: [[5, 'blind'], [16, 'flats', { deep: 1.3 }]] },
  plain: [['S', 0, null, -0.8, A1, 0, 0xd3cec1], ['W', 0, null, -0.8, A1, 0, 0xcac5b8]],
  panes: [['S', 1.9, 4.6, 0.1, 2.9, 0.04, BIG, SMALL], ['S', 6.4, 9.3, 0.6, 3.6, 0.04, BIG, SMALL], ['S', 11, 12.9, 0.5, 2.9, 0.04, DOOR]],
  boxes: [
    ['S', -1.3, 14.5, A1 - 0.24, A1, 0, 1.65, 0xe0dccf], ['W', 5, 16.9, A1 - 0.24, A1, 0, 1.65, 0xe0dccf], ['S', 0, 8.9, 3.75, 4.5, 0, 0.12, 0x1c2f6a],
    ...[1.75, 4.65, 6.25, 9.35].map((u) => ['S', u - 0.08, u + 0.08, -0.4, 3.75, 0, 0.1, 0xcfc8b8]), ['S', 9.6, 10.7, -0.4, 4.5, 0, 0.4, 0xe6e2d8], ['S', 10.3, 14.6, 3, 3.25, 0, 1, 0xe6e2d8], ['S', 10.7, 13.3, -0.4, 0.45, 0, 1.2, 0xc9c3b6], ['S', 14.4, 14.8, -0.4, 4.5, 0, 0.3, 0xe6e2d8],
  ],
  hedges: [['S', 6.6, 9.4, 1.6, 1.7], ['S', 13, 15.2, 1.6, 1.4]],
  rails: [['S', 13, 15.4, 0, 1.2, 2.3, 'bars', 0xa9a496]],
  street: [['cypress', 'S', 6.4, 2.6, 0.75]],
  boards: [['S', 1.9, 4.2, 2.75, 3.72, 0.13, 'tyres', 0.35], ['S', 0.1, 1.65, 0.1, 2.7, 0.06, 'grille'], ['S', 4.75, 6.15, 0.1, 2.7, 0.06, 'grille'], ['S', 11, 14.3, 3.35, 4.5, 0.05, 'over', 0.1], ['S', 0.1, 1.65, 2.8, 3.7, 0.05, 'dark'], ['S', 4.75, 6.15, 2.8, 3.7, 0.05, 'dark']],
  pictures: { tyres: [280, 118, tyres], grille: [110, 185, grille], over: [280, 98, sash('#c9c4b7', '#c9c4b7', 0)], dark: [90, 58, (g, w, h) => glass(g, 0, 0, w, h)] },
  glows: [['S', 3.4, 1.4, 3, 2.2, 1.9, 1.4]],
};

/* The brown one with a glazed top */
const EARTH = 0xdcbfa6, B1 = 4.9, BF = 2.95, ORANGE = 0xd08430;
const glazed = (g, w, h) => { ground(g, w, h, '#b9ab80'); const n = Math.round(w / 52); for (let k = 0; k < n; k++) { glass(g, (k * w) / n + 4, 5, w / n - 7, h * 0.3), glass(g, (k * w) / n + 4, h * 0.38, w / n - 7, h * 0.58); if (k % 3 === 1) box(g, '#a9b4b4', (k * w) / n + 4, h * 0.38, w / n - 7, h * 0.58); } };
const brown = {
  name: 'alexandras-aggelon brown', at: AT, seed: 28915, levels: 6, gf: B1, fh: BF, back: 0, first: 1, paint: EARTH, slab: [0.2, 0xc9b7a4], worn: 0.3, flats: { rail: 'bars', iron: 0xc9bfae, cloth: ORANGE },
  ring: [[6.4, -21.3, 0], [6, -44.5, 1], [15.5, -47.7, 0], [18.8, -31.2, 2], [21.4, -31.1, 0], [19.1, -19.4, 1]],
  frames: { S: { wall: 5 } },
  storeys: { 5: [[2.9, 'blind'], [8.9, 'flats', { deep: 1 }], [12.84, 'blind']] },
  plain: [['S', 0, null, -0.8, B1, 0, 0xc9a88e]],
  panes: [['S', 0.7, 2.1, 0.1, 2.7, 0.04, DOOR]],
  boxes: [['S', 0.3, 12.5, B1 + 4 * BF - 0.2, B1 + 4 * BF, 0, 1.1, 0xb9a48f], ['S', 0, 12.84, 19.5, 19.7, 0, 1.15, 0x8d8172], ['S', 0, 0.35, 0, 19.5, 0, 0.12, 0xc9ab94], ['S', 0.5, 2.3, 2.85, 3.05, 0, 0.6, 0xc9b9a6], ['S', 2.6, 12.6, -0.5, 0.5, 3.4, 3.6, 0xa89a88]],
  rails: [['S', 0.3, 12.5, B1 + 4 * BF, 0.85, 1.08, 'bars', 0xd6cdbd], ['S', 2.6, 12.6, 0.5, 0.9, 3.5, 'bars', 0xb5ad9e]],
  hedges: [['S', 2.8, 9.4, 2.5, 1.8]],
  street: [['mulberry', 'S', 3.6, 2.3, 1.05], ['orange', 'S', 7.2, 2.3, 1.4]],
  cloths: [['S', 2.9, 8.9, B1 + 2.65, 1.2, 1.2, ORANGE], ['S', 2.9, 8.9, B1 + BF + 2.75, 1.2, 1.55, ORANGE], ['S', 1.2, 11.5, B1 + 3 * BF + 2.75, 1, 0.3, 0x6e5a48]], sun: true,
  boards: [['S', 0.4, 6.4, B1 + 4 * BF + 0.9, 19.35, 0.98, 'glazed', 0.06], ['S', 9.4, 12.4, B1 + 4 * BF + 0.9, 19.35, 0.98, 'glazing', 0.06], ['S', 4.9, 6.7, B1 + BF + 1.65, B1 + BF + 2.45, 0, 'mark', 0, 'cloth'],
    ...each(4, B1, BF, (y, k) => [['S', 1.3, 2.5, y + 0.95, y + 2.35, 0.05, k % 2 ? 'red' : 'open'], ['S', 9.5, 10.9, y + 0.95, y + 2.35, 0.05, k === 2 ? 'red' : 'open', k === 1 ? 0.3 : 0]]), ['S', 9.3, 11.2, 1.7, 3.2, 0.05, 'shut']],
  pictures: { glazed: [420, 104, glazed], glazing: [210, 104, glazed], mark: [150, 68, (g, w, h) => { ground(g, w, h, '#9fb0ba'), box(g, '#6b8494', w * 0.1, h * 0.12, w * 0.5, h * 0.4), box(g, '#c9502e', w * 0.2, h * 0.3, w * 0.62, h * 0.3), print(g, w * 0.1, h * 0.76, w * 0.8, 1, 1, '#4a4440', 5, 7); }],
    open: [96, 104, sash('#e9e5db', '#8d4f42', 0.08)], red: [96, 104, sash('#e9e5db', '#8d4f42', 0.6)], shut: [130, 104, sash('#a08572', '#8f6c58', 1)] },
};

/* The long grey block with palms before it: The Power Shop, and cars */
const CEMENT = 0xb4b5ab, C1 = 4.3, CF = 3;
const bulb = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineCap = 'round'), (g.lineWidth = s * 0.17); for (let k = 0; k < 5; k++) { const d = s * [0.5, 0.75, 0.7, 0.45, 0.28][k], b = y + (k - 2) * s * 0.3; g.beginPath(), g.moveTo(x - d, b + s * 0.12), g.lineTo(x + d, b - s * 0.12), g.stroke(); } };
const power = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#22506f'), f.addColorStop(0.5, '#2f7394'), f.addColorStop(1, '#1f5877'), box(g, f, 0, 0, w, h);
  says(g, 'THE', w * 0.52, h * 0.13, w * 0.1, 'plain', h * 0.15, '#a9d3dc'), says(g, 'POWER', w * 0.455, h * 0.38, w * 0.2, 'plain', h * 0.36, '#d5eef2', 900), says(g, 'SHOP', w * 0.47, h * 0.7, w * 0.17, 'plain', h * 0.36, '#d5eef2', 900), bulb(g, w * 0.62, h * 0.46, h * 0.27, '#a9d3dc');
  print(g, w * 0.03, h * 0.6, w * 0.17, 1, 1, '#d5eef2', 4, h * 0.11), print(g, w * 0.72, h * 0.8, w * 0.25, 1, 1, '#d5eef2', 6, h * 0.1);
};
const rings = (g, w, h) => {
  ground(g, w, h, '#1b8aa0'), (g.fillStyle = '#17303f'), g.beginPath(), g.arc(w * 0.52, h * 0.5, w * 0.49, 0, 7), g.fill(), (g.fillStyle = '#eef3f3'), g.beginPath(), g.arc(w * 0.5, h * 0.5, w * 0.46, 0, 7), g.fill();
  (g.strokeStyle = '#17303f'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.5, h * 0.5, w * 0.19, 0, 7), g.stroke(), says(g, 'POWER', w * 0.48, h * 0.47, w * 0.26, 'plain', 22, '#1f5877', 900), says(g, 'SHOP', w * 0.48, h * 0.55, w * 0.22, 'plain', 20, '#1f5877', 900);
  for (const [x, y, c, l] of [[0.5, 0.2, '#3f9b52', 60], [0.24, 0.33, '#c43a3a', 48], [0.78, 0.35, '#2f7ab5', 50], [0.2, 0.52, '#33363a', 44], [0.82, 0.55, '#33363a', 44], [0.27, 0.72, '#5a5f66', 54], [0.72, 0.76, '#c43a3a', 40]]) box(g, c, w * x - l / 2, h * y, l * 0.62, 8), box(g, c, w * x + l * 0.16, h * y, l * 0.3, 8);
};
const bubbles = (g, w, h) => {
  ground(g, w, h, '#1b8aa0');
  for (const [x, y, r, a, b] of [[0.42, 0.14, 0.12, 'LED'], [0.24, 0.35, 0.2, 'Συστήματα', 'Συναγερμού'], [0.74, 0.32, 0.23, 'Ηλεκτρολογικό', 'Υλικό'], [0.4, 0.6, 0.19, 'Κάμερες', 'Ασφαλείας'], [0.16, 0.82, 0.13, 'Δίκτυα'], [0.72, 0.78, 0.21, 'Τηλεφωνικά', 'Κέντρα']]) (g.fillStyle = '#eef3f3'), g.beginPath(), g.arc(w * x, h * y, w * r, 0, 7), g.fill(), says(g, a, w * x, h * y - (b ? 8 : 0), w * r * 1.75, 'plain', b ? 17 : 19, '#b33a34'), b && says(g, b, w * x, h * y + 11, w * r * 1.6, 'plain', 17, '#1f4c63');
};
const motors = (g, w, h) => { ground(g, w, h, '#bcc7ce'), box(g, '#dfe5e8', 0, 0, w, h * 0.1), blurred(g, w * 0.12, h * 0.28, w * 0.28, h * 0.42, 8, '#3a4048', 9), says(g, 'Αυτοκίνητα', w * 0.7, h * 0.52, w * 0.34, 'plain', h * 0.62, '#b8323a'); };
const palms = {
  name: 'alexandras-aggelon power shop', at: AT, seed: 28910, levels: 6, gf: C1, fh: CF, back: 0, first: 1, paint: CEMENT, slab: [0.24, 0xc9c5b8], worn: 0.55, flats: { rail: 'wall', iron: 0xc9c5b8, cloth: 0xdba23a },
  ring: [[21.4, -31.1, 2], [21.6, -33.3, 2], [24.7, -32.9, 2], [25.2, -38, 2], [23, -38, 2], [17.8, -36.5, 0], [15.5, -47.7, 1], [47.7, -58.4, 1], [65.4, -54.9, 0], [66.6, -43.1, 2], [56.4, -38.7, 2], [53.6, -43.1, 2], [49.1, -41.1, 2], [47.6, -42.8, 2], [40.4, -42.1, 2], [39.9, -37.3, 2], [47.7, -35.3, 2], [46.9, -33.2, 0], [43.3, -13.4, 1], [19.1, -19.4, 0]],
  frames: { S: { wall: 18 } },
  storeys: { 18: [[2.6, 'blind'], [22.9, 'flats', { deep: 1.7 }], [24.93, 'blind']] },
  plain: [['S', 0, null, -0.8, C1, 0, 0xb9bab0]],
  panes: [['S', 12.3, 14, 0.1, 2.8, 0.04, DOOR], ['S', 15.9, 18.1, 0.1, 2.55, 0.04, BIG, OFFICE], ['S', 18.5, 22.5, 0.1, 2.55, 0.04, BIG, OFFICE, 1]],
  boxes: [
    ['S', 3.05, 11.85, 2.9, 4.2, 0, 0.3, 0x2a6684], ['S', 15.5, 22.8, 2.65, 3.4, 0, 0.35, 0xbcc7ce], ['S', 2.6, 3.05, -0.4, 4.2, 0, 0.3, 0xc9c9c0], ...[11.95, 14.3, 15.6, 18.3, 22.8].map((u) => ['S', u - 0.15, u + 0.15, -0.4, 4.1, 0, 0.25, 0xc3c6bf]),
    // each parapet is of two boards of concrete with a gap between them
    ...each(5, C1, CF, (y) => [['S', 2.65, 22.85, y + 0.42, y + 0.52, 1.72, 1.8, 0x6f6d64]]), ['S', 2.6, 22.9, C1 + 5 * CF, C1 + 5 * CF + 0.7, 0, 1.75, 0xc9c5b8], ...[3, 8.6, 14.4, 22.6].map((u) => ['S', u, u + 0.1, 20, 21.4, 0.3, 0.4, 0x8d8a80]),
    ...[8.5, 15.6].map((u) => ['S', u, u + 0.1, C1, 19.3, 1.5, 1.68, 0xa3a298]),
  ],
  rounds: [['S', 1.4, 0, 1.3, 2.9, 3.15, 0x9ba348, -90, 90]],
  cloths: [['S', 3, 8.4, C1 + 2.7, 2.1, 1.5, 0xdba23a], ['S', 8.8, 14.6, C1 + 2.75, 2, 0.5, 0xc98f33], ['S', 16.4, 22.6, C1 + 2.75, 2.1, 0.8, 0xdba23a], ['S', 8.8, 13.5, C1 + 2 * CF + 2.7, 1.9, 0.5, 0xd1a24a], ['S', 4, 8.4, C1 + CF + 2.75, 1.9, 0.4, 0xd9cfae], ['S', 9, 22, C1 + 4 * CF + 2.75, 1.9, 0.4, 0xa59d8c], ['S', 3, 22.8, 21.5, 1.4, 0.15, 0x5d4a3e]], sun: true,
  hedges: [['S', 0.2, 2.4, 1.9, 1.2], ['S', 12, 13, 1.8, 0.9], ['S', 14.6, 15.6, 1.8, 1], ['S', 18.6, 21, 2.6, 0.8]],
  street: [['palm', 'S', 2.6, 4.2, 1.15], ['palm', 'S', 15.6, 4.2, 1.15]],
  boards: [['S', 3.07, 11.83, 2.92, 4.18, 0.32, 'power', 0.25], ['S', 4.1, 6.6, 0.05, 2.85, 0.06, 'rings', 0.06], ['S', 9.2, 11.75, 0.05, 2.85, 0.06, 'bubbles', 0.06], ['S', 6.7, 9.1, 0.02, 2.1, 0.06, 'steel'], ['S', 6.7, 9.1, 2.12, 2.85, 0.06, 'swirls'], ['S', 3.1, 4.05, 0.05, 2.85, 0.06, 'brands'], ['S', 15.52, 22.78, 2.67, 3.38, 0.37, 'motors', 0.2], ...each(5, C1, CF, (y, k) => [['S', 23.3, 24.5, y + 0.9, y + 2.3, 0.05, k % 2 ? 'half' : 'open']])],
  pictures: { power: [700, 101, power], rings: [250, 280, rings], bubbles: [255, 280, bubbles], motors: [560, 55, motors], open: [84, 98, sash('#d9d7cd', '#d9d7cd', 0.05)], half: [84, 98, sash('#d9d7cd', '#b9b3a4', 0.6)],
    steel: [200, 173, (g, w, h) => { ground(g, w, h, '#6b6d73'); for (const x of [0.02, 0.26, 0.5, 0.74, 0.97]) box(g, '#8e9096', w * x, 0, 4, h); box(g, '#dfe0dd', w * 0.8, h * 0.45, 14, 18); }],
    swirls: [200, 61, (g, w, h) => { ground(g, w, h, '#9aa29f'), scrawl(g, w * 0.04, h * 0.1, w * 0.9, h * 0.75, '#2f5148', 15), scrawl(g, w * 0.2, h * 0.2, w * 0.6, h * 0.55, '#e3e6e2', 23, 0.08); }],
    brands: [90, 264, (g, w, h) => { ground(g, w, h, '#2f6fae'), box(g, '#5e97c6', 6, 8, w - 12, h * 0.22), box(g, '#1f5386', 0, h * 0.32, w, h * 0.12), print(g, 10, h * 0.36, w - 20, 1, 1, '#dbe9f2', 5, 10), (g.fillStyle = '#dbe9f2'); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * (0.3 + 0.4 * (k % 2)), h * (0.6 + 0.2 * (k >> 1)), 8, 15, 0, 0, 7), g.fill(); }] },
  glows: [['S', 7.5, 1.6, 3.4, 1.5, 2, 2.3], ['S', 19, 1.6, 3.4, 2, 2, 1.8]],
};

/* The yellow block that goes round its corner in a curve, a boutique under it */
const HONEY = 0xf4e4b4, NAVY = 0x3b3f58, SILL = 0xe6e0d2, D1 = 5.5, DF = 3;
const CURVE = ['c4', 'c3', 'c2', 'c1'], ROUND = [['E'], ...CURVE.map((f) => [f]), ['N', null]];
const heads = (g, w, h) => {
  ground(g, w, h, '#e2cf9c'); (g.fillStyle = '#3e62a8'), g.beginPath(), g.ellipse(w * 0.3, h * 0.36, w * 0.25, h * 0.24, 0.3, 0, 7), g.fill(), (g.fillStyle = '#d46a96'), g.beginPath(), g.ellipse(w * 0.66, h * 0.34, w * 0.25, h * 0.26, -0.2, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.6, h * 0.68, w * 0.17, h * 0.2, 0.2, 0, 7), g.fill();
  (g.strokeStyle = '#8f3560'), (g.lineWidth = 4); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.55 + 0.05 * k), h * (0.22 + 0.06 * k), 11, 0, 5), g.stroke(); (g.strokeStyle = '#f2efe6'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.3, h * 0.82, w * 0.14, 0, 7), g.stroke();
};
const blaze = (g, w, h) => { ground(g, w, h, '#4a4550'); for (const [x, y, s] of [[0.24, 0.2, 7], [0.62, 0.22, 11], [0.26, 0.52, 15], [0.66, 0.54, 19], [0.45, 0.8, 23]]) scrawl(g, w * (x - 0.2), h * (y - 0.12), w * 0.42, h * 0.27, '#1f1a1c', s, 0.4), scrawl(g, w * (x - 0.2), h * (y - 0.12), w * 0.42, h * 0.27, '#dd7f2c', s, 0.24); };
const racks = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a4b50'), f.addColorStop(1, '#24252a'), box(g, f, 0, 0, w, h); const r = dice(3); box(g, '#b9b6ae', w * 0.06, h * 0.3, w * 0.88, 3); for (let x = w * 0.08; x < w * 0.9; x += 11 + 5 * r()) box(g, ['#8d2f36', '#1d1d22', '#c9c0b0', '#5a5f78', '#2d2a30', '#a8433f'][Math.floor(6 * r())], x, h * 0.32, 9, h * (0.28 + 0.2 * r())); box(g, '#e9e6de', 0, 0, w, 5), box(g, '#e9e6de', 0, h - 5, w, 5), box(g, '#e9e6de', 0, 0, 5, h), box(g, '#e9e6de', w - 5, 0, 5, h), box(g, '#e9e6de', w * 0.66, 0, 5, h); };
const honey = {
  name: 'alexandras-aggelon curve', at: AT, seed: 6191, levels: 6, gf: D1, fh: DF, back: 0, first: 9, paint: HONEY, worn: 0.12,
  ring: [[-25.2, 9.5, 1], [-16.76, 10.86, 1], [-15.52, 11.22, 1], [-14.55, 11.87, 1], [-13.85, 12.81, 1], [-13.43, 14.04, 1], [-11.3, 24.2, 1], [-22.6, 26.2, 0], [-26.1, 14.8, 0]],
  frames: { N: { wall: 0 }, c1: { wall: 1 }, c2: { wall: 2 }, c3: { wall: 3 }, c4: { wall: 4 }, E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 0: [[8.55, 'blind']], 1: [[1.29, 'blind']], 2: [[1.17, 'blind']], 3: [[1.17, 'blind']], 4: [[1.3, 'blind']], 5: [[10.38, 'blind']], 6: [[11.48, 'blind']] },
  plain: [['E', 0, null, -0.8, D1, 0, 0xe6d3a0], ['S', 0, null, -0.8, D1, 0, 0xe0cd9b], ...['N', ...CURVE].flatMap((f) => [[f, 0, null, 3.3, D1, 0, HONEY], [f, 0, null, -0.8, 3.3, 0, NAVY]])],
  panes: [['N', 0.2, 3.7, 0.4, 2.75, 0.04, BIG, CLOTHES], ['N', 4.4, 8, 0.4, 2.75, 0.04, BIG, CLOTHES], ['E', 5.2, 6.9, 1, 3.7, 0.04, DOOR]],
  boxes: [
    ['N', -0.1, 8.55, 3.25, 3.4, 0, 0.1, 0x4c506c], ['E', 4.9, 5.2, 0.9, 4, 0, 0.3, SILL], ['E', 6.9, 7.2, 0.9, 4, 0, 0.3, SILL], ['E', 4.9, 7.2, 3.8, 4.1, 0, 0.35, SILL], ['E', 4.9, 7.2, -0.4, 0.95, 0, 0.7, SILL], ['E', 4.9, 7.2, -0.4, 0.6, 0.7, 1.2, SILL], ['E', 4.9, 7.2, -0.4, 0.3, 1.2, 1.7, SILL],
    ['E', 7.5, 8.2, 4, 4.6, 0.02, 0.4, 0xd9d6cc],
  ],
  // slabs and the parapet of the roof follow the curve
  sweeps: [...each(5, D1, DF, (y) => [{ path: [['S', 2], ['S'], ...ROUND], col: SILL, profile: [[0, y - 0.24], [1.15, y - 0.2], [1.25, y - 0.12], [1.25, y + 0.08], [0, y + 0.08]] }]), { path: [['S', 0], ['S'], ...ROUND], col: SILL, profile: [[0, 20.2], [1.25, 20.35], [1.25, 20.6], [0, 20.65]] }],
  rails: each(6, D1 + 0.08, DF + 0.02, (y) => [['S', 2, 12.7, y, 0.9, 1.2, 'bars', 0xb5ad9b], ['E', -1.2, 10.55, y, 0.9, 1.2, 'bars', 0xb5ad9b], ...CURVE.map((f) => [f, -0.2, { c1: 1.49, c2: 1.37, c3: 1.37, c4: 1.5 }[f], y, 0.9, 1.2, 'bars', 0xb5ad9b]), ['N', -0.18, 8.5, y, 0.9, 1.2, 'bars', 0xb5ad9b]]),
  cloths: [['N', 0, 8.3, D1 + 4 * DF + 2.6, 1.1, 0.35, 0xd8d3c6], ['E', 2, 9.8, D1 + 4 * DF + 2.6, 1.1, 0.35, 0xd8d3c6]], sun: true,
  boards: [['N', 0.2, 3.7, 0.4, 2.75, 0.06, 'racks', 0.35], ['N', 4.4, 8, 0.4, 2.75, 0.06, 'racks', 0.35], ['E', 0.4, 2.2, 0.6, 3.5, 0.05, 'heads'], ['E', 8, 10.2, 0.2, 2.8, 0.05, 'blaze'], ['E', 2.5, 4.3, 0.9, 1.7, 0.05, 'marks'], ['E', 2.5, 4, 2.6, 4.2, 0.05, 'shut'], ['c2', 0, 1.17, 3.7, 5, 0.05, 'pane', 0.05], ['c3', 0, 1.17, 3.7, 5, 0.05, 'pane', 0.05], ['c1', 0.05, 1.2, 3.7, 5, 0.05, 'pane'], ['c4', 0.05, 1.2, 3.7, 5, 0.05, 'pane'], ['N', 1.8, 3.2, 3.75, 5, 0.05, 'open'], ['N', 5.4, 6.8, 3.75, 5, 0.05, 'open', 0.2],
    ['S', 1, 3.2, 0, 2.6, 0.05, 'garage'], ['S', 6, 8.4, 0, 2.6, 0.05, 'garage'],
    ...each(5, D1, DF, (y, k) => [...[1.2, 4.3, 7.4].map((u, q) => ['E', u, u + 1.4, y + 0.1, y + 2.3, 0.05, (k + q) % 3 ? 'tall' : 'closed', (k * 3 + q) % 5 === 2 ? 0.3 : 0]), ...['c2', 'c3'].map((f) => [f, 0, 1.17, y + 0.75, y + 2.3, 0.05, k === 1 || k === 3 ? 'blind' : 'pane']), ...[2, 5.6].map((u, q) => ['N', u, u + 1.4, y + 0.1, y + 2.3, 0.05, (k + q) % 2 ? 'closed' : 'tall']), ...[3.4, 8].map((u, q) => ['S', u, u + 1.4, y + 0.1, y + 2.3, 0.05, (k + q) % 2 ? 'closed' : 'tall'])])],
  pictures: { racks: [330, 222, racks], heads: [150, 240, heads], blaze: [170, 200, blaze], marks: [180, 80, (g, w, h) => { ground(g, w, h, '#e2cf9c'), scrawl(g, 8, h * 0.1, w * 0.55, h * 0.4, '#5a3a2c', 6), scrawl(g, w * 0.4, h * 0.5, w * 0.55, h * 0.4, '#2d2a2a', 14); }],
    open: [100, 90, sash('#e9e4d6', '#e9e4d6', 0.05)], shut: [100, 106, sash('#e9e4d6', '#a89a80', 0.95)], pane: [84, 100, (g, w, h) => (ground(g, w, h, '#e9e4d6'), glass(g, 5, 6, w - 10, h - 12))], blind: [84, 100, roller('#ded8c8')], tall: [90, 142, sash('#ece7da', '#e2dccb', 0.12)], closed: [90, 142, sash('#ece7da', '#ddd6c4', 0.96)], garage: [160, 180, roller('#8f8a7e', (g, w, h) => scrawl(g, w * 0.1, h * 0.4, w * 0.8, h * 0.35, '#4a5a78', 44))] },
  glows: [['N', 4, 1.4, 3.4, 2.2, 2.1, 1.9]],
};

/* Timber houses, a chemist's: lilac posts from slab to slab */
const E1 = 4.2, EF = 3;
const timber = (g, w, h) => {
  ground(g, w, h, '#17603c'); const a = w / 3;
  for (let q = 0; q < 3; q++) for (let k = 0; k < 3; k++) { const x = k * a + 6, y = h * (0.03 + 0.26 * q), z = h * 0.23; if (!q && k === 1) { box(g, '#4fae4a', x - 2, y, a - 6, z), says(g, 'ΚΟΡΜΟΣ', x + a / 2 - 6, y + z * 0.32, a - 14, 'plain', 26, '#f0f4e6'), print(g, x + 10, y + z * 0.58, a - 34, 2, 13, '#dbeccb', 4, 5); continue; } box(g, ['#9fc0d8', '#b7cbd4', '#a5bfae'][(k + q) % 3], x, y, a - 10, z), box(g, '#5d7a45', x, y + z * 0.75, a - 10, z * 0.25), box(g, ['#a8683a', '#8a5230', '#c08a55'][(k * 2 + q) % 3], x + a * 0.2, y + z * 0.42, a * 0.5, z * 0.4), (g.fillStyle = '#5a3524'), g.beginPath(), g.moveTo(x + a * 0.1, y + z * 0.45), g.lineTo(x + a * 0.45, y + z * 0.12), g.lineTo(x + a * 0.8, y + z * 0.45), g.fill(); }
  for (let y = h * 0.82; y < h; y += h * 0.06) box(g, '#7b3f2a', 0, y, w, h * 0.045);
};
const chemist = (g, w, h) => { roller('#c9c6b4')(g, w, h), says(g, 'Φαρμακείο', w * 0.55, h * 0.5, w * 0.72, 'brush', h * 0.86, '#2f6b55'); };
const lilac = {
  name: 'alexandras-aggelon chemist', at: AT, seed: 6193, levels: 6, gf: E1, fh: EF, back: 0, first: 1, paint: 0xbfb9b3, slab: [0.24, 0xcdc8bd], worn: 0.45, flats: { rail: 'bars', iron: 0x8a8994, cloth: 0x4b4a58 },
  ring: [[-22.6, 26.2, 1], [-35.2, 29, 0], [-41, 6.8, 1], [-25.2, 9.5, 0], [-26.1, 14.8, 0]],
  frames: { S: { wall: 0 }, N: { wall: 2 } },
  storeys: { 2: [[1.5, 'blind'], [16.03, 'flats', { deep: 1.45 }]], 0: [[12.91, 'flats', { deep: 1.1 }]] },
  plain: [['N', 0, 13.4, -0.8, E1, 0, 0x8f8a86], ['N', 13.4, null, -0.8, E1, 0, 0xcbbfa6], ['S', 0, null, -0.8, E1, 0, 0xa8a196]],
  panes: [['N', 4.2, 5.2, 0, 2.7, 0.04, DOOR], ['N', 7.5, 13.2, 0.1, 2.9, 0.04, BIG, PHARMACY, 2], ['S', 5, 8.6, 0.2, 2.8, 0.04, SHOP, SMALL]],
  boxes: [...[1.6, 5.1, 8.7, 12.2, 15.9].map((u) => ['N', u - 0.06, u + 0.06, E1, 19.2, 1.46, 1.58, 0x86859a]), ['N', 1.5, 16, 19.1, 19.35, 0, 1.6, 0x77747c], ['N', 7.2, 13.5, 2.95, 3.95, 0, 0.3, 0xb9b6a6], ...[4, 6.6, 7.2, 13.45].map((u) => ['N', u - 0.1, u + 0.1, -0.4, 4, 0, 0.15, 0xa9a49c]), ['N', 13.8, 15.2, E1 - 0.15, E1 + 0.65, 1.62, 1.72, 0x26262b]],
  cloths: [['N', 1.7, 12.2, E1 + 3 * EF + 2.7, 1.4, 1.2, 0x3e3d4a], ['N', 1.7, 5, E1 + 2 * EF + 2.7, 1.4, 0.8, 0x4b4a58], ['N', 1.7, 15.8, E1 + 4 * EF + 2.7, 1.4, 0.25, 0xa19c98]], sun: true,
  boards: [['N', 0.3, 3.8, 0, 3.35, 0.06, 'timber', 0.06], ['N', 5.3, 6.5, 0, 2.7, 0.05, 'wood'], ['N', 7.2, 13.5, 2.97, 3.93, 0.32, 'chemist', 0.12], ['N', 7.4, 10.3, 0.05, 1.7, 0.06, 'steel'], ['N', 10.4, 13.2, 0.05, 1.7, 0.06, 'steel'], ['N', 14, 15.6, 1, 2.2, 0.05, 'tag']],
  pictures: { timber: [340, 325, timber], wood: [80, 180, (g, w, h) => { ground(g, w, h, '#5a2c22'); for (let x = 0; x < w; x += 14) box(g, 'rgba(0,0,0,.25)', x, 0, 2, h); }], chemist: [480, 73, chemist], steel: [260, 150, roller('#77787f', (g, w, h) => { print(g, 14, h * 0.2, w * 0.86, 2, 14, '#c9bfae', 9, 8), scrawl(g, w * 0.3, h * 0.55, w * 0.5, h * 0.35, '#3f5fae', 31); })], tag: [130, 98, (g, w, h) => { ground(g, w, h, '#cbbfa6'), scrawl(g, 10, h * 0.1, w * 0.7, h * 0.3, '#2a2726', 25), scrawl(g, 14, h * 0.55, w * 0.8, h * 0.35, '#38322e', 36); }] },
  glows: [['N', 10.3, 1.4, 3.2, 1.7, 2.3, 1.8]],
};

/* The white house of the brotherhood of Tinos, a terrace of tables before it */
const SNOW = 0xf0f2f4, SLATE = '#2c303c', F1 = 4.8, FF = 3.5;
const triple = (g, w, h) => { ground(g, w, h, '#e4e7ea'); for (const [x, l] of [[0.04, 0.23], [0.33, 0.34], [0.73, 0.23]]) { box(g, SLATE, w * x, h * 0.04, w * l, h * 0.96); for (let y = h * 0.08; y < h; y += 6) box(g, 'rgba(255,255,255,.07)', w * x + 4, y, w * l - 8, 2); box(g, '#171a22', w * (x + l / 2) - 1, h * 0.04, 3, h); } };
const arches = (g, w, h) => { ground(g, w, h, '#eef0f2'); for (const x of [0.17, 0.5, 0.83]) { const r = w * 0.125; (g.fillStyle = '#7d879a'), g.beginPath(), g.arc(w * x, r + 8, r, Math.PI, 0), g.lineTo(w * x + r, h), g.lineTo(w * x - r, h), g.fill(), (g.fillStyle = '#262b36'), g.beginPath(), g.arc(w * x + 5, r + 12, r - 8, Math.PI, 0), g.lineTo(w * x + r - 3, h), g.lineTo(w * x - r + 13, h), g.fill(); } };
const words = (g, w, h) => { ground(g, w, h, '#eff1f3'), says(g, 'ΑΔΕΛΦΟΤΗΣ ΤΗΝΙΩΝ', w / 2, h * 0.32, w * 0.98, 'thin', h * 0.42, '#1f2024', 700), says(g, '1876', w / 2, h * 0.77, w * 0.4, 'thin', h * 0.36, '#1f2024', 700); };
const stones = (g, w, h) => { ground(g, w, h, '#55524a'); const r = dice(31), n = 5; for (let q = 0; q < n; q++) for (let x = -20 * r(); x < w; ) { const l = 20 + 34 * r(); (g.fillStyle = ['#8f8a7c', '#7b7667', '#a09a8a', '#6e6a5e', '#7d8068'][Math.floor(5 * r())]), g.beginPath(), g.roundRect(x + 1, (q * h) / n + 1 + 2 * r(), l - 2, h / n - 2 - 3 * r(), 3), g.fill(), (x += l); } for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(52,66,34,${0.25 + 0.4 * r()})`), g.beginPath(), g.ellipse(w * r(), h * r() * 0.6, 12 + 26 * r(), 5 + 12 * r(), 0, 0, 7), g.fill(); };
const planks = (seed) => (g, w, h) => { ground(g, w, h, '#c4bfb6'); for (const y of [0.33, 0.66]) box(g, '#8d887f', 0, h * y, w, 2); box(g, '#77726a', w * 0.5, 0, 3, h); const r = dice(seed); for (let x = 12, k = 0; x < w - 90; k++) { const l = 70 + 70 * r(); scrawl(g, x, h * 0.18, l, h * 0.62, ['#3f86ad', '#b8466a', '#26262a', '#3a3a3e', '#4a9a72'][(k + seed) % 5], seed + 7 * k), (x += l + 24 + 30 * r()); } };
const tinos = {
  name: 'alexandras-aggelon tinos', at: AT, seed: 21599, levels: 3, gf: F1, fh: FF, back: 0, first: 9, paint: SNOW, worn: 0.1,
  ring: [[8, 26.4, 1], [17.7, 26.2, 0], [18.4, 35.2, 2], [16.6, 35.2, 2], [17.2, 38.8, 2], [15.1, 39.4, 2], [15.2, 41.3, 2], [12.7, 41.9, 2], [12.5, 40, 2], [11.2, 40.6, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[9.7, 'blind']] },
  plain: [['N', 0, null, -0.8, F1, 0, 0xe6e9ec]],
  panes: [],
  boxes: [
    ['N', 0, 2.9, 11.8, 12.3, -0.4, 0.05, SNOW], ['N', 2.9, 9.7, 11.8, 13.5, -0.5, 0.18, SNOW], ['N', 2.9, 3.1, 0, 11.8, 0, 0.18, SNOW], ['N', 9.5, 9.7, 0, 11.8, 0, 0.18, SNOW],
    ...[F1, F1 + FF].map((y) => ['N', 4.9, 9.4, y - 0.35, y, 0, 1.1, 0xe9ecef]), ...[F1, F1 + FF].flatMap((y) => [['N', 4.9, 5.1, y, y + 1, 0.9, 1.1, SNOW]]),
    // the wall of the terrace and the boards on it
    ['N', -1, 9.7, -0.6, 1.1, 7.3, 7.8, 0x78736a], ['N', -0.6, 9.7, 1.15, 1.85, 7.35, 7.6, 0xb9b4aa],
  ],
  rails: [F1, F1 + FF].map((y) => ['N', 5, 9.4, y, 0.95, 1.08, 'ornate', 0x2a2b30]),
  hedges: [['N', -0.4, 9.4, 6.8, 2.3]],
  street: [['mulberry', 'N', 1.6, 5.4, 1.1]],
  boards: [['N', 5.2, 9.2, F1, F1 + 2.65, 0.05, 'triple'], ['N', 5.2, 9.2, F1 + FF, F1 + FF + 2.65, 0.05, 'triple'], ['N', 5, 9.4, 0.05, 3.5, 0.05, 'arches', 0.06], ['N', 4.6, 9.3, 12.2, 13.2, 0.2, 'words'], ['N', 1.3, 2.3, F1 + FF + 0.5, F1 + FF + 2.2, 0.05, 'leaf'], ['N', 1.3, 2.6, 0, 3, 0.05, 'leaf'], ['N', -1, 9.7, -0.05, 1.1, 7.82, 'stones'], ['N', -0.6, 9.7, 1.17, 1.83, 7.62, 'planks']],
  pictures: { triple: [240, 160, triple], arches: [330, 258, arches], words: [420, 90, words], leaf: [70, 130, roller(SLATE)], stones: [700, 74, stones], planks: [680, 44, planks(11)] },
  glows: [['N', 7, 3, 4, 2, 1.7, 1.2]],
};

/* The cream block on the corner, its shop empty behind red bars */
const CREAM = 0xf0dfb6, G1 = 4.9, GF = 2.9;
const barred = (blue) => (g, w, h) => {
  ground(g, w, h, '#2c2a2b'); glass(g, 5, 5, w - 10, h * 0.42); for (let k = 1; k < 4; k++) box(g, '#1c1a1b', (w * k) / 4, 0, 5, h); box(g, '#8f8a80', 0, h * 0.5, w, h * 0.38), box(g, '#a3552c', 0, h * 0.82, w, h * 0.1);
  if (blue) scrawl(g, w * 0.08, h * 0.24, w * 0.82, h * 0.2, '#2f8fbe', blue, 0.2);
  for (let x = 3; x < w; x += 13) box(g, '#7c3630', x, h * (blue ? 0.47 : 0.04), 4, h * (blue ? 0.47 : 0.46)); box(g, '#7c3630', 0, h * 0.47, w, 6), box(g, '#7c3630', 0, h * (blue ? 0.92 : 0.04), w, 6);
};
const cream = {
  name: 'alexandras-aggelon cream', at: AT, seed: 21628, levels: 7, gf: G1, fh: GF, back: 1, first: 1, paint: CREAM, slab: [0.28, 0xf1ece0], worn: 0.15, flats: { rail: 'bars', iron: 0xb3aea2, cloth: false },
  ring: [[8, 26.4, 0], [11.2, 40.6, 2], [7.3, 42.1, 0], [-0.8, 43.7, 1], [-4.1, 27.5, 1]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  storeys: { 4: [[3.3, 'blind'], [12.15, 'flats', { deep: 1.45 }]], 3: [[16.53, 'flats', { deep: 1.45 }]] },
  plain: [['N', 0, null, -0.8, G1, 0, 0xddd3bc], ['W', 0, null, -0.8, G1, 0, 0xddd3bc]],
  panes: [['N', 0.6, 1.8, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ...[[0, 0.7], [6.2, 7.6], [13.2, 14.4]].map(([a, z]) => ['W', a, z, -0.5, 4.6, 0, 0.1, 0xd3cbb8]), ['W', 0.7, 13.2, -0.5, 0.35, 0, 0.08, 0xc9c1ae], ['N', 11.45, 12.2, -0.5, 4.6, 0, 0.1, 0xd3cbb8], ['N', 4.6, 5.5, -0.5, 4.6, 0, 0.1, 0xd3cbb8],
    // the tent of the café on the terrace, and the terrace wall
    ...[0.1, 4, 8, 11].flatMap((u) => [['N', u, u + 0.12, 0, 3.4, 6.6, 6.72, 0xe3e5e6], ['N', u, u + 0.1, 3.3, 3.4, 1, 6.7, 0xe3e5e6]]), ['N', 0, 11.1, 3.3, 3.45, 6.6, 6.75, 0xe3e5e6],
    ['N', 0, 11.6, -0.6, 1.1, 7.3, 7.8, 0x78736a], ['N', 0, 11.6, 1.15, 1.85, 7.35, 7.6, 0xb9b4aa],
  ],
  rails: [['N', 0, 11.1, 1.2, 2.1, 6.65, 'glass', 0x8f98a2]],
  cloths: [['N', -3.8, 11.2, 4.75, 5.7, 1.3, 0x8b9199, 1]], sun: true,
  hedges: [['N', 0.3, 11.2, 7, 2.2]],
  boards: [['W', 0.75, 6.15, 0.35, 4.5, 0.05, 'blue', 0], ['W', 7.65, 13.15, 0.35, 4.5, 0.05, 'blue2', 0], ['N', 5.55, 11.4, 0.35, 4.5, 0.05, 'bars', 0], ['N', 2.4, 4.5, 0.35, 4.5, 0.05, 'narrow', 0], ['W', 6.4, 7.5, 0.4, 1.9, 0.12, 'red'], ['N', 0, 11.6, -0.05, 1.1, 7.82, 'stones'], ['N', 0, 11.6, 1.17, 1.83, 7.62, 'planks'], ...each(6, G1, GF, (y, k) => [['N', 1.2, 2.5, y + 0.95, y + 2.3, 0.05, k % 2 ? 'half' : 'open', k === 2 ? 0.3 : 0]])],
  pictures: { blue: [360, 276, barred(8)], blue2: [360, 276, barred(21)], bars: [360, 256, barred(0)], narrow: [130, 256, barred(0)], red: [80, 110, (g, w, h) => { ground(g, w, h, '#d3cbb8'), scrawl(g, 6, h * 0.1, w * 0.8, h * 0.35, '#c04a5a', 17, 0.08), scrawl(g, 10, h * 0.6, w * 0.7, h * 0.3, '#c04a5a', 28, 0.08); }], stones: [700, 69, stones], planks: [680, 40, planks(24)], open: [90, 93, sash('#efece4', '#efece4', 0.05)], half: [90, 93, sash('#efece4', '#7d7468', 0.7)] },
  glows: [['N', 6, 5, 5, 2, 1.8, 1.3]],
};

/* The beige one across the street, plum below */
const SANDS = 0xd9c4a3, PLUM = 0x4b2f38, H1 = 4.3, HF = 3.1;
const lattice = (back) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, back), f.addColorStop(1, '#4d4a46'), box(g, f, 0, 0, w, h), box(g, '#8d9a8c', w * 0.52, 0, 6, h); g.strokeStyle = 'rgba(205,200,185,.7)', (g.lineWidth = 1.3); for (let x = -h; x < w; x += 9) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); };
const louvre = (g, w, h) => { ground(g, w, h, '#371a1f'); for (let y = 3; y < h; y += 8) box(g, '#55272d', 0, y, w, 4); for (const x of [0.33, 0.66]) box(g, '#3a181d', w * x, 0, 3, h); };
const band = (g, w, h) => { ground(g, w, h, '#4b2f38'); for (let y = 0; y < h; y += 6) box(g, 'rgba(0,0,0,.2)', 0, y, w, 1.5); scrawl(g, 6, h * 0.12, w * 0.46, h * 0.7, '#ddd6cc', 33, 0.12), scrawl(g, w * 0.55, h * 0.15, w * 0.42, h * 0.65, '#ddd6cc', 46, 0.12); };
const plum = {
  name: 'alexandras-aggelon plum', at: AT, seed: 21640, levels: 4, gf: H1, fh: HF, back: 1, first: 1, paint: SANDS, slab: [0.28, 0xddcfb6], worn: 0.4, flats: { rail: 'bars', iron: 0xe3dccb, cloth: false },
  ring: [[-25.8, 35.2, 1], [-11.1, 32.2, 1], [-7.8, 48.3, 0], [-18.8, 51, 2], [-19.5, 48.3, 2], [-22.9, 49, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[1.2, 'blind'], [15, 'flats', { deep: 1.1 }]], 1: [[3, 'blind'], [7, 'flats', { deep: 0.9 }], [10.5, 'blind'], [14.5, 'flats', { deep: 0.9 }], [16.43, 'blind']] },
  plain: [['N', 0, 6.8, -0.8, H1 - 0.2, 0, PLUM], ['N', 0, 6.8, H1 - 0.2, H1, 0, SANDS], ['N', 6.8, 10.4, -0.8, H1, 0, 0x6f6c68], ['N', 10.4, null, -0.8, H1, 0, 0x5b3a38], ['E', 0, 13.2, -0.8, H1, 0, 0xc9b596], ['E', 13.2, null, -0.8, H1 - 0.2, 0, PLUM], ['E', 13.2, null, H1 - 0.2, H1, 0, SANDS]],
  panes: [['N', 5.4, 6.6, 0, 2.3, 0.04, DOOR]],
  boxes: [['N', 0.65, 4.75, 0.72, 0.82, 0, 0.1, 0xd0c5bb], ['N', 10.15, 10.45, -0.5, 4.1, 0, 0.14, SANDS], ['N', 14.7, 15, -0.5, 4.1, 0, 0.14, SANDS], ['N', 5.6, 6.8, 3.4, 4.1, 0.05, 0.75, 0xd9d2c4], ['N', 7.1, 8, 3.45, 4, 0.05, 0.6, 0xcfc8ba], ['N', 1.2, 15, H1 + 1, H1 + 1.08, 1.08, 1.18, 0x4a3a35], ['N', 1.2, 15, H1 + HF + 1, H1 + HF + 1.08, 1.08, 1.18, 0x4a3a35]],
  boards: [['N', 0.7, 4.7, 0.85, 2.2, 0.06, 'milk', 0.1], ['N', 0.7, 4.7, 2.5, 3, 0.06, 'band'], ['N', 0.7, 4.7, 3.2, 4, 0.06, 'louvre'], ['N', 5.4, 6.6, 2.4, 3, 0.06, 'small'], ['N', 7, 10.1, 0.05, 3.2, 0.06, 'mesh', 0.05], ['N', 10.6, 14.6, 0.05, 3.2, 0.06, 'mesh2'], ['N', 10.6, 14.6, 3.3, 3.9, 0.06, 'pale'], ['E', 13.6, 16.1, 0.85, 2.2, 0.06, 'milk', 0.1], ['E', 13.6, 16.1, 2.4, 4, 0.06, 'louvre2'], ['E', 6.5, 12.6, 0.2, 2.6, 0.05, 'wall'], ['E', 1, 3.6, 0, 2.6, 0.05, 'steel']],
  pictures: { milk: [300, 105, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#9da09a'), f.addColorStop(1, '#77797a'), box(g, f, 0, 0, w, h), scrawl(g, w * 0.5, h * 0.2, w * 0.3, h * 0.3, 'rgba(230,235,230,.5)', 9, 0.06), (g.fillStyle = '#d9b9a6'), g.beginPath(), g.arc(w * 0.94, h * 0.5, 9, 0, 7), g.fill(); }], band: [400, 50, band], louvre: [320, 64, louvre], louvre2: [200, 128, louvre], small: [120, 60, band], mesh: [250, 254, lattice('#a5aba4')], mesh2: [280, 220, lattice('#6d5248')], pale: [260, 39, (g, w, h) => { ground(g, w, h, '#b9a98c'); box(g, '#9a8a70', 0, h * 0.8, w, h * 0.2); }], steel: [170, 170, roller('#9b8f7e', (g, w, h) => scrawl(g, 12, h * 0.4, w * 0.8, h * 0.3, '#8a3f3a', 61))],
    wall: [420, 165, (g, w, h) => { ground(g, w, h, '#c9b596'); for (const [x, y, c, s] of [[0.03, 0.3, '#3f8f6a', 71], [0.36, 0.15, '#b8544a', 83], [0.68, 0.35, '#4a6aa8', 95]]) scrawl(g, w * x, h * y, w * 0.28, h * 0.5, '#26262a', s, 0.24), scrawl(g, w * x, h * y, w * 0.28, h * 0.5, c, s, 0.14); }] },
};

/** Eight houses share the canvas that a corner may fill: all but the signs one reads are drawn coarser. */
const SHARP = ['power', 'rings', 'bubbles', 'words', 'timber', 'tyres', 'chemist'], K = 0.69;
const coarser = (p) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([name, [w, h, draw]]) => [name, SHARP.includes(name) ? [w, h, draw] : [Math.round(w * K), Math.round(h * K), (g) => (g.scale(K, K), draw(g, w, h))]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_20': { 28912: coarser(park), 28915: coarser(brown), 28910: coarser(palms), 21599: coarser(tinos), 21628: coarser(cream) }, '18_20': { 6191: coarser(honey), 6193: coarser(lilac), 21640: coarser(plum) } };
