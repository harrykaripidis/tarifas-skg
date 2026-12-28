// Ερμού with Πλατεία Αγίων Ασωμάτων, measured on panoramas of December 2025 (Mapillary 844970674839561, 25030924746609434, 1224597556259914, 1141542567801551, 1392326519088815) and of
// June 2023 (641886327515575, 568176165387094) that were stood upright first. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-1191, -207];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const line = (g, col, wide, ...pts) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.stroke(); };
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Tags that nobody can read. */
function tags(g, x, y, w, h, s, n, cols, wide = 2) {
  const r = dice(s); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * 0.8 * r(), b = y + h * (0.15 + 0.7 * r()); const q = 9 + 13 * r(); g.strokeStyle = cols[k % cols.length], g.lineWidth = wide * (0.6 + 0.8 * r()), g.beginPath(), g.moveTo(a, b);
    for (let j = 0; j < 5; j++) r() < 0.4 ? g.lineTo((a += q * (0.5 * r() - 0.05)), b + q * (1.8 * r() - 0.9)) : g.bezierCurveTo(a - q * r(), b - q * 1.7 * r(), a + q * 1.5 * r(), b - q * r(), (a += q * (0.2 + 0.7 * r())), b + q * (1.4 * r() - 0.5)); g.stroke();
  }
}
const mesh = (g, x, y, w, h, col, q = 11) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let a = -h; a < w; a += q) g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a + h, y), g.lineTo(x + a, y + h); g.stroke(), g.restore(); };

// --- the yellow house of one storey at the corner of the square, green doors and tags all over it ---
const YELLOW = 0xd2b45a, YEL = '#d2b45a', TILE = 0xa5563c, EAVE = 0xe6e2d6;
/** A green door in two halves with panes over it. m: pixels to a metre; it stands on the bottom edge. */
function door(g, x, w, h, m, s) {
  const y = h - 3.8 * m; box(g, '#b79a49', x - 0.12 * m, y - 0.12 * m, w + 0.24 * m, 4 * m), box(g, '#5d9460', x, y, w, 3.8 * m);
  glass(g, x + 0.1 * m, y + 0.1 * m, w - 0.2 * m, 0.72 * m, '#6f8288', '#2d383a'); for (const q of [0, 1]) glass(g, x + 0.1 * m + (q * (w - 0.1 * m)) / 2, y + 0.94 * m, w / 2 - 0.16 * m, 0.45 * m, '#5f7074', '#262f30');
  for (const q of [0, 1]) { const a = x + 0.12 * m + (q * (w - 0.04 * m)) / 2, b = w / 2 - 0.22 * m; glass(g, a, y + 1.55 * m, b, 1.3 * m, '#2f3839', '#12171a'), tags(g, a, y + 1.6 * m, b, 1.2 * m, s + q, 5, ['#b9cfc8', '#b3423e', '#3f9a68', '#d7d9d4', '#4a86a8'], 1.6), box(g, '#4f8354', a, y + 3 * m, b, 0.62 * m), box(g, '#6ba56e', a + 3, y + 3 * m + 3, b - 6, 0.62 * m - 6); }
}
/** Part of the front that looks to the square, 9 m by 4: at says where its doors are. */
const square = (at, s) => (g, w, h) => {
  const m = w / 9, r = dice(s); ground(g, w, h, YEL); at.forEach(([a, z], k) => door(g, a * m, (z - a) * m, h, m, s + 7 * k));
  let from = 0; for (const [a, z] of [...at, [9, 9]]) { if (a - from > 0.7) tags(g, from * m + 4, h - (1.7 + 1.3 * r()) * m, (a - from) * m - 30, 1.5 * m, s + a * 10, 5, ['#23262a', '#23262a', '#6b5a94', '#3d7f9c'], 2.6), tags(g, from * m + 4, h - 1.3 * m, (a - from) * m - 30, 1.1 * m, s + a * 13, 4, ['#23262a', '#5d8a8a'], 2); from = z; }
  box(g, '#a8924f', 0, h - 0.16 * m, w, 0.16 * m);
};
/** The front on Ερμού, 13.74 m by 4, with the great black shapes sprayed across its doors. */
function street(g, w, h) {
  const m = w / 13.74; ground(g, w, h, YEL); [[1.3, 2.9], [4.2, 5.8], [7.2, 8.8], [10.4, 11.7]].forEach(([a, z], k) => door(g, a * m, (z - a) * m, h, m, 61 + 9 * k));
  g.lineJoin = 'round'; for (const pts of [[[0.4, 0.1], [0.4, 2.2], [2.1, 2.3], [2.5, 1.7], [1.8, 1.3], [2.6, 0.2], [1.7, 0.1], [1.2, 0.9], [1, 0.1]], [[2.9, 0.1], [3.6, 2.5], [4.3, 2.6], [6.4, 0.5], [5.8, 0.1], [4.9, 0.7], [4, 0.7], [3.8, 0.1]], [[6.6, 2.2], [7.3, 2.5], [8.2, 1.2], [8.9, 2.5], [9.7, 2.5], [8.5, 0.1], [7.7, 0.1]]]) {
    g.beginPath(), pts.forEach(([a, b], k) => g[k ? 'lineTo' : 'moveTo'](a * m, h - b * m)), g.closePath(), (g.strokeStyle = '#ded8c6'), (g.lineWidth = 6), g.stroke(), (g.fillStyle = '#1b1b1c'), g.fill();
  }
  box(g, YEL, 1.35 * m, h - 1.95 * m, 0.4 * m, 0.3 * m), box(g, YEL, 4.1 * m, h - 1.7 * m, 0.4 * m, 0.55 * m);
  tags(g, 9.2 * m, h - 2.9 * m, 1.1 * m, 1.6 * m, 5, 5, ['#4b3f86', '#23262a'], 2.4), tags(g, 11.9 * m, h - 3 * m, 1.5 * m, 1.5 * m, 9, 9, ['#4b3f86', '#23262a', '#8a3d5a'], 2.2), tags(g, 11.9 * m, h - 1.5 * m, 1.4 * m, 1.3 * m, 15, 6, ['#1b1b1c'], 3.4), box(g, '#a8924f', 0, h - 0.16 * m, w, 0.16 * m);
}
// the roof of the game ends in a low wall about a metre high: those houses are made lower by so much, and the tiles hide it
const eaves = (path, y, out = 0.55) => [{ path, col: EAVE, profile: [[0, y - 0.3], [out - 0.1, y - 0.12], [out, y + 0.1], [0, y + 0.12]] }, { path, col: TILE, profile: [[out + 0.08, y + 0.1], [out + 0.08, y + 0.2], [-1.6, y + 0.85], [-1.6, y + 0.1]] }];
const yellow = {
  name: 'ermou-ag-asomaton-yellow', at: AT, seed: 14532, style: 2, levels: 1, gf: 4.7, fh: 3, back: 0, first: 99, paint: YELLOW,
  ring: [[19.6, 11.3, 2], [10.9, 25.8, 2], [12.9, 26.9, 2], [10.9, 31.2, 0], [2.1, 26.2, 1], [6.1, 8.7, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 } }, storeys: { 4: [[17.951, 'blind']], 5: [[13.748, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.7, 0, YELLOW], ['N', 0, null, -0.8, 4.7, 0, YELLOW]], panes: [],
  boxes: [['W', 0.6, 17.6, 4.28, 4.36, 0, 0.3, 0x35312a], ['N', 0, 13.74, 4.4, 4.46, 0, 0.04, 0xb79a49], ['N', 3.5, 3.9, 5.6, 7.6, -3, -2.6, 0x8d9191]],
  sweeps: eaves([['N', 0], ['N'], ['W']], 5.4),
  boards: [['W', 0, 8.97, -0.02, 3.98, 0.03, 'left'], ['W', 8.97, 17.94, -0.02, 3.98, 0.03, 'right'], ['N', 0, 13.74, -0.02, 3.98, 0.03, 'street']],
  pictures: { left: [520, 231, square([[1.5, 3.2], [4.6, 5.95], [7.2, 8.85]], 23)], right: [520, 231, square([[1.2, 2.45], [3.2, 4.35], [4.9, 6.15], [6.8, 7.95]], 47)], street: [620, 180, street] },
};

// --- the taverna beside it on the square, with blue shutters ---
const lattice = (g, w, h) => { ground(g, w, h, '#4f618c'), box(g, '#7f93b8', 3, 3, w - 6, h - 6); for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) box(g, '#39424e', 8 + (a * (w - 12)) / 4, 8 + (b * (h - 12)) / 3, (w - 12) / 4 - 5, (h - 12) / 3 - 6); };
const leaf = (g, w, h) => { ground(g, w, h, '#33425f'); for (let y = 5; y < h - 5; y += 6) box(g, '#4d6089', 4, y, w - 8, 3); };
function gyros(g, w, h) {
  ground(g, w, h, '#e6e8e8'); g.strokeStyle = '#2b2c2e', g.lineWidth = 2; g.beginPath(), g.ellipse(w * 0.14, h * 0.5, w * 0.055, h * 0.33, 0, 0, 7), g.stroke(), says(g, 'Εδώ που', w * 0.14, h * 0.4, w * 0.08, 'comic', h * 0.17, '#2b2c2e'), says(g, 'γυρνάς..', w * 0.14, h * 0.62, w * 0.08, 'comic', h * 0.17, '#2b2c2e');
  says(g, 'Γυριστρούλα', w * 0.42, h * 0.5, w * 0.36, 'brush', h * 0.62, '#b5281f'), box(g, '#54585a', w * 0.7, 0, 2, h);
  for (const x of [0.76, 0.93]) for (let k = 0; k < 6; k++) box(g, '#8d9394', w * (x - 0.03), h * (0.14 + k * 0.13), w * 0.06, 2); g.fillStyle = '#25282b', g.beginPath(), g.arc(w * 0.845, h * 0.4, h * 0.2, 0, 7), g.fill(), box(g, '#25282b', w * 0.835, h * 0.55, w * 0.02, h * 0.32);
}
const menu = (g, w, h) => { ground(g, w, h, '#a8261f'); for (const x of [0.2, 0.5, 0.8]) says(g, 'Γυριστρούλα', w * x, h * 0.52, w * 0.24, 'brush', h * 0.6, '#f1e9dc'); };
const TAV = 0xd9bf84, taverna = {
  name: 'ermou-ag-asomaton-taverna', at: AT, seed: 14525, style: 2, levels: 2, gf: 5.3, fh: 3.2, back: 0, first: 99, paint: TAV,
  ring: [[10.9, 31.2, 2], [13.7, 33.1, 2], [13.2, 34.1, 0], [1.3, 53.2, 2], [-3.3, 50.1, 1], [2.1, 26.2, 0]],
  frames: { W: { wall: 4 } }, storeys: { 4: [[12, 'blind'], [24.502, 'blind']], 5: [[10.12, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.3, 0, TAV]], panes: [['W', 0.5, 9, 0, 3.4, 0.04, BIG, CAFE, 3], ['W', 10, 23.6, 0, 3.4, 0.04, BIG, CAFE, 4]],
  boxes: [['W', 9.3, 13.9, 5.5, 5.72, 0, 1, 0xcbbf9f], ...[9.6, 11.5, 13.3].map((u) => ['W', u, u + 0.28, 5, 5.5, 0, 0.7, 0xcbbf9f]), ...[4.4, 9.2, 13.8, 18.8, 23.6].map((u) => ['W', u, u + 0.09, 0, 3.5, 2.9, 3, 0x9a9b96])],
  cloths: [['W', 0.1, 9.3, 4.3, 3, 1.2, 0xe6dfca], ['W', 9.8, 18.9, 4.2, 3, 1.2, 0xe6dfca], ['W', 19.2, 24.2, 4.2, 2.6, 0.8, 0xd8cdb0]],
  rails: [['W', 9.35, 13.85, 5.72, 1, 0.96, 'ornate', 0x46577f]], sweeps: eaves([['W', 0], ['W']], 9.3),
  boards: [...[1.4, 3.6, 7.7, 11.7, 16.8, 21.2].map((u) => ['W', u, u + 1.25, 6.1, 8.4, 0.04, 'lattice']), ['W', 9.6, 10.9, 5.75, 8.4, 0.04, 'lattice'], ...[15.4, 18.3, 19.8, 22.6].map((u) => ['W', u, u + 0.7, 6.1, 8.4, 0.09, 'leaf']), ['W', 0.15, 9.2, 4.35, 5.3, 0.05, 'gyros', 0.15], ['W', 0.6, 4.3, 1.05, 1.5, 2.8, 'menu', 0.1], ['W', 4.7, 9.1, 1.05, 1.5, 2.8, 'menu', 0.1]],
  pictures: { lattice: [70, 126, lattice], leaf: [36, 116, leaf], gyros: [640, 68, gyros], menu: [300, 34, menu] },
  glows: [['W', 5, 1.5, 4, 2.8, 2.2, 1.3], ['W', 15, 1.5, 4, 2.6, 2, 1.2]],
};

// --- across Ερμού: the round corner with the tool shops, a glass canopy and shutters of wire ---
const CREAM = 0xd8c9a3, LIME = 0xe9e5d8, CRM = '#d8c9a3', BLUE = '#2f6f9c';
const panes = (warm) => (g, w, h) => { ground(g, w, h, '#4b4a45'); for (let k = 0; k < 4; k++) glass(g, 3 + (k * (w - 2)) / 4, 3, (w - 2) / 4 - 4, h - 6, warm ? '#9a6a40' : '#6d777a', warm ? '#4a3a30' : '#23282a'); };
const blind = (g, w, h) => { ground(g, w, h, '#b7ab8c'), box(g, '#e4e3dd', 4, 4, w - 8, h - 8); for (let y = 8; y < h - 6; y += 5) box(g, '#cfcec8', 4, y, w - 8, 1); };
const sash = (g, w, h) => { ground(g, w, h, '#b7ab8c'), box(g, '#e2e4e2', 4, 4, w - 8, h - 8); for (const q of [0, 1, 2]) glass(g, 8 + (q * (w - 12)) / 3, 8, (w - 12) / 3 - 4, h - 16, '#5f86b0', '#24364c'); };
const wired = (s, boxes) => (g, w, h) => {
  const r = dice(s); ground(g, w, h, BLUE), glass(g, 7, 6, w - 14, h - 26, '#3a4243', '#141819');
  if (boxes) for (let k = 0; k < 7; k++) box(g, ['#a07a4c', '#8b683f', '#b08a5a'][k % 3], 10 + (w - 70) * r(), h * (0.45 + 0.35 * r()), 34 + 14 * r(), 24 + 12 * r());
  mesh(g, 7, 6, w - 14, h - 26, '#8f979a'); if (w > 150) for (const q of [0.33, 0.67]) box(g, BLUE, w * q - 4, 0, 8, h); tags(g, 0, h * 0.4, w, h * 0.5, s, 4, ['#bfc9cc', '#7a5d9a'], 2);
};
/** Two bays full of ladders and shovels behind a grille, 4.7 m by 2.8. */
function ladders(g, w, h) {
  const m = w / 4.7; ground(g, w, h, CRM); for (const [a, z] of [[0, 1.75], [2, 4.65]]) box(g, '#23241f', a * m, 0, (z - a) * m, h), mesh(g, a * m, 0, (z - a) * m, h, '#85888a'); tags(g, 2.2 * m, h * 0.35, 2.2 * m, h * 0.5, 21, 8, ['#6f4f94', '#25262a', '#b9bcbc'], 3);
  for (const x of [0.7, 1.15]) { line(g, '#e2e6e8', 5, [x * m, h], [x * m + 3, h * 0.15]), line(g, '#e2e6e8', 5, [(x + 0.38) * m, h], [(x + 0.38) * m - 3, h * 0.15]); for (let y = 0.22; y < 1; y += 0.11) box(g, '#e2e6e8', x * m, h * y, 0.38 * m, 4); }
  for (const x of [2.9, 3.1, 3.7, 3.9]) line(g, '#b28a52', 4, [x * m, h], [x * m + 6, h * 0.42]); box(g, '#c2c7c8', 2.05 * m, h * 0.45, 0.35 * m, h * 0.55), box(g, '#a4422c', 0.05 * m, h * 0.5, 0.45 * m, h * 0.25);
}
function toolshop(g, w, h) {
  const r = dice(33); ground(g, w, h, '#1a1615'); for (let y = 0.2; y < 0.95; y += 0.13) { box(g, '#3d3531', 0, h * y, w, 2); for (let x = 4; x < w - 12; x += 11 + 6 * r()) if (x < w * 0.36 || x > w * 0.62) box(g, ['#7a1f1a', '#4f1613', '#8a3329', '#2a2725'][Math.floor(4 * r())], x, h * (y - 0.09), 9, h * 0.085); }
  box(g, '#0f0d0d', w * 0.38, h * 0.15, w * 0.22, h); for (const [x, c] of [[0.02, '#2f7a63'], [0.18, '#2c2c2e'], [0.64, '#2458b0'], [0.82, '#a83a24']]) for (let k = 0; k < 4; k++) box(g, k % 2 ? c : '#23262a', w * x, h * (0.94 - k * 0.075), w * 0.15, h * 0.065); box(g, '#6d6f6d', 0, 0, w, 5);
}
const wrench = (g, x, y, r, col) => { g.save(), g.translate(x, y), g.rotate(0.6), box(g, col, -r * 0.2, -r * 0.4, r * 0.4, r * 1.4), (g.fillStyle = col), g.beginPath(), g.arc(0, -r * 0.55, r * 0.5, -0.9, Math.PI + 0.9), g.lineTo(0, -r * 0.4), g.fill(), g.restore(); };
function vouri(g, w, h) {
  ground(g, w, h, '#c9d6de'), box(g, '#3d86bd', 0, 0, w * 0.13, h * 0.46), wrench(g, w * 0.062, h * 0.22, h * 0.17, '#eef2f4'), says(g, 'Εισαγωγή & Εμπορία', w * 0.45, h * 0.13, w * 0.5, 'round', h * 0.15, '#6fa3c4'), says(g, 'ΒΙΟΜΗΧΑΝΙΚΩΝ ΕΡΓΑΛΕΙΩΝ', w * 0.48, h * 0.34, w * 0.64, 'plain', h * 0.16, '#24272b');
  box(g, '#eceae4', 0, h * 0.46, w, h * 0.54), wrench(g, w * 0.07, h * 0.7, h * 0.18, '#b3261f'), says(g, 'VOURI', w * 0.07, h * 0.93, w * 0.1, 'plain', h * 0.09, '#b3261f'), says(g, 'ΒΟΥΡΗ ΠΑΝΔΩΡΑ', w * 0.33, h * 0.58, w * 0.32, 'plain', h * 0.13, '#24272b'), box(g, '#24272b', w * 0.17, h * 0.67, w * 0.32, h * 0.1), says(g, 'ΒΙΟΜΗΧΑΝΙΚΑ ΕΡΓΑΛΕΙΑ', w * 0.33, h * 0.722, w * 0.3, 'plain', h * 0.075, '#eceae4'), says(g, 'ΠΛ. ΑΓ. ΑΣΩΜΑΤΩΝ', w * 0.33, h * 0.86, w * 0.28, 'plain', h * 0.09, '#24272b');
  says(g, 'Milwaukee', w * 0.75, h * 0.68, w * 0.42, 'brush', h * 0.3, '#c0201c'), line(g, '#c0201c', 5, [w * 0.55, h * 0.84], [w * 0.8, h * 0.78], [w * 0.76, h * 0.85], [w * 0.95, h * 0.8]), says(g, 'HEAVY DUTY', w * 0.8, h * 0.93, w * 0.26, 'plain', h * 0.09, '#24272b');
}
const vitamin = (g, w, h) => { ground(g, w, h, '#dcdcd2'); says(g, '«BIT-A-MIN»', w * 0.27, h * 0.54, w * 0.5, 'slab', h * 0.68, '#6d7f8a'), says(g, 'ΣΙΔΗΡΙΚΑ - ΕΡΓΑΛΕΙΑ', w * 0.72, h * 0.54, w * 0.34, 'slab', h * 0.42, '#59656c'), says(g, 'Α.Ε.', w * 0.95, h * 0.66, w * 0.06, 'plain', h * 0.34, '#59656c'); };
const scrawl = (s, back) => (g, w, h) => { ground(g, w, h, back), tags(g, 4, 0, w, h, s, Math.round(w / 26), ['#1d1d1f'], 3.4); };
const LONG = [['W', 0], ['W'], ['c1'], ['c2'], ['c3'], ['S']];
const rounded = {
  name: 'ermou-ag-asomaton-round', at: AT, seed: 6720, style: 2, levels: 2, gf: 4.8, fh: 3.2, back: 0, first: 99, paint: CREAM,
  ring: [[14.1, -23.9, 0], [23.8, -19.3, 2], [21.9, -10.9, 2], [25.5, -10.3, 0], [23, -3.8, 1], [14.46, -5.43, 1], [13.27, -6, 1], [12.47, -7.08, 1], [12.29, -8.38, 1]],
  frames: { S: { wall: 4 }, c3: { wall: 5 }, c2: { wall: 6 }, c1: { wall: 7 }, W: { wall: 8 } },
  storeys: { 4: [[8.694, 'blind', { tint: LIME }]], 5: [[1.319, 'blind', { tint: LIME }]], 6: [[1.344, 'blind', { tint: 0xe0d7bc }]], 7: [[1.312, 'blind', { tint: CREAM }]], 8: [[8, 'blind'], [15.625, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.8, 0, CREAM], ['c1', 0, null, -0.8, 4.8, 0, CREAM], ['c2', 0, null, -0.8, 4.8, 0, CREAM], ['c3', 0, null, -0.8, 4.8, 0, LIME], ['S', 0, null, -0.8, 4.8, 0, LIME]],
  panes: [['S', 2.8, 5.2, 0, 2.7, 0.04, BIG, SMALL, 1]],
  boxes: [['W', 5.25, 9.4, 2.7, 2.78, 0, 0.7, 0xb7b1a0], ['W', 0, 5.2, 2.85, 2.95, 0, 0.9, 0xb3a98f], ['W', 0.05, 0.55, 3.7, 6.2, 0, 0.3, 0x8a4a28], ['S', 0.02, 0.35, 0, 2.9, 0, 0.1, 0xe2dccb]],
  cloths: [['W', 1.5, 5.1, 2.85, 0.9, 0.25, 0xbdb6a4], ['W', 5.4, 9.2, 2.75, 1.1, 0.35, 0xcdc3ac]],
  sweeps: [
    { path: LONG, col: 0xd9ccaa, profile: [[0, 4.6], [0.28, 4.66], [0.3, 4.84], [0, 4.92]] }, { path: LONG, col: 0xb9ae92, profile: [[0, 8.8], [0.1, 8.8], [0.1, 9], [-0.3, 9]] },
    // the canopy: dirty glass below, a pale board along its edge
    { path: [['W', 9.5], ...LONG.slice(1)], col: 0x8d8a78, profile: [[0, 3.12], [1.2, 3.02], [1.2, 3.06], [0, 3.2]] }, { path: [['W', 9.5], ...LONG.slice(1)], col: 0xece7da, profile: [[1.2, 2.92], [1.3, 2.92], [1.3, 3.55], [1.2, 3.55], [1.2, 3.06]] },
  ],
  boards: [
    ['W', 0.6, 5.25, 0, 2.77, 0.04, 'ladders'], ['W', 5.6, 9.1, 0, 2.68, 0.04, 'toolshop', 0.12], ['W', 9.6, 12.4, 0, 2.75, 0.04, 'wideA'], ['W', 12.8, 15.4, 0, 2.75, 0.04, 'wideB'], ['c1', 0.1, 1.2, 0, 2.75, 0.04, 'slim'], ['c2', 0.1, 1.24, 0, 2.75, 0.04, 'slim'], ['c3', 0.1, 1.2, 0, 2.75, 0.04, 'slim'], ['S', 0.5, 2.6, 0, 2.75, 0.04, 'wideB'], ['S', 5.6, 8.4, 0, 2.75, 0.04, 'wideA'],
    ['W', 0.6, 5.2, 2.96, 3.55, 0.92, 'vitamin'], ['W', 5.25, 9.4, 2.8, 4.3, 0.72, 'vouri', 0.12], ['W', 0.8, 2.9, 3.75, 4.5, 0.04, 'dark'], ['W', 3.1, 5.1, 3.75, 4.5, 0.04, 'dark'], ['W', 9.8, 12.2, 3.75, 4.5, 0.04, 'dark'], ['W', 12.8, 15.1, 3.75, 4.5, 0.04, 'dark'], ['c2', 0.05, 1.29, 3.75, 4.5, 0.04, 'warm'], ['S', 1, 3.3, 3.75, 4.5, 0.04, 'warm', 0.15], ['S', 4.4, 6.6, 3.75, 4.5, 0.04, 'warm', 0.15],
    ['W', 0.9, 2.3, 5.75, 7, 0.04, 'sash'], ['W', 3.6, 5.3, 5.75, 7, 0.04, 'blind'], ['W', 6.9, 8.7, 5.75, 7, 0.04, 'sash'], ['W', 10, 11.8, 5.75, 7, 0.04, 'blind'], ['W', 13.3, 14.9, 5.75, 7, 0.04, 'blind'], ['S', 0.1, 1.9, 5.75, 7, 0.04, 'blind'], ['S', 7.2, 8.4, 5.75, 7, 0.04, 'sash'],
    ['c2', 0.04, 1.3, 7.4, 8.3, 0.03, 'high'], ['c3', 0.04, 1.28, 7.3, 8.2, 0.03, 'high'], ['S', 2.2, 6.6, 5, 5.7, 0.03, 'low'],
  ],
  pictures: { ladders: [400, 238, ladders], toolshop: [240, 184, toolshop], wideA: [250, 240, wired(7, true)], wideB: [240, 250, wired(19, false)], slim: [106, 260, wired(29, true)], vitamin: [500, 64, vitamin], vouri: [450, 163, vouri], dark: [130, 44, panes(false)], warm: [130, 44, panes(true)], sash: [100, 76, sash], blind: [90, 66, blind], high: [100, 72, scrawl(5, '#e6e0ce')], low: [330, 52, scrawl(77, '#e9e5d8')] },
  glows: [['W', 7.3, 1.3, 3, 2.6, 1.9, 1.5], ['S', 4, 1.3, 2.5, 2, 1.9, 1.7]],
};

// --- next to it on the square: the wire and ladder shop of two fronts ---
function wares(g, w, h) {
  ground(g, w, h, '#1f2122'); for (const [x, y, a, b, c] of [[0.05, 0.05, 0.2, 0.4, '#7a3020'], [0.06, 0.45, 0.16, 0.25, '#8a5626'], [0.76, 0.03, 0.2, 0.3, '#d6d2c6'], [0.3, 0.3, 0.16, 0.6, '#3f5a50'], [0.5, 0.25, 0.2, 0.7, '#39424a']]) box(g, c, w * x, h * y, w * a, h * b);
  for (let k = 0; k < 9; k++) { const x = w * (0.02 + k * 0.108), t = h * (0.55 + 0.08 * (k % 3)); glass(g, x, t, w * 0.09, h - t, '#8f9699', '#4d5355'); for (let y = t; y < h; y += 6) box(g, '#8d9496', x, y, w * 0.09, 1); } box(g, '#24489c', w * 0.4, h * 0.88, w * 0.2, h * 0.12);
}
function petros(g, w, h) {
  ground(g, w, h, '#dfe3e4'); says(g, 'ΒΟΥΡΗΣ Ζ. ΠΕΤΡΟΣ', w / 2, h * 0.14, w * 0.82, 'plain', h * 0.17, '#202327', 800), box(g, '#202327', w * 0.05, h * 0.26, w * 0.9, h * 0.1), says(g, 'ΕΙΣΑΓΩΓΗ - ΚΑΤΑΣΚΕΥΗ - ΕΜΠΟΡΙΑ', w / 2, h * 0.312, w * 0.86, 'plain', h * 0.08, '#dfe3e4');
  [['ΣΥΡΜΑΤΟΠΛΕΓΜΑΤΑ', 'ΚΑΡΟΤΣΙΑ'], ['ΣΥΡΜΑΤΑ', 'ΠΑΛΕΤΟΦΟΡΑ'], ['ΝΕΥΡΟΜΕΤΑΛ', 'ΡΑΦΙΑ Τ. ΝΤΕΞΙΟΝ'], ['ΛΑΜΑΡΙΝΕΣ ΔΙΑΤΡΗΤΕΣ', 'ΡΟΔΕΣ - ΡΑΟΥΛΑ'], ['ΠΛΕΓΜΑΤΑ ΚΑΓΚΕΛΑ', 'ΣΚΑΛΕΣ ΑΛΟΥΜΙΝΙΟΥ']].forEach((l, k) => l.forEach((t, q) => says(g, '• ' + t, w * (0.27 + 0.47 * q), h * (0.47 + k * 0.115), w * 0.42, 'plain', h * 0.085, '#202327')));
}
const posters = (g, w, h) => { ground(g, w, h, '#23241f'); for (const x of [0.03, 0.4]) { box(g, '#dfe0dc', w * x, h * 0.05, w * 0.33, h * 0.62); const r = dice(9 + x * 100); for (let k = 0; k < 16; k++) box(g, k % 5 ? '#6d7274' : '#a33a30', w * (x + 0.02 + 0.24 * r()), h * (0.08 + 0.5 * r()), 7 + 9 * r(), 5 + 9 * r()); } for (let k = 0; k < 5; k++) glass(g, w * (0.02 + k * 0.13), h * 0.7, w * 0.11, h * 0.3, '#c5cacc', '#747b7d'); box(g, '#101112', w * 0.77, h * 0.04, w * 0.22, h); };
const bouris = {
  name: 'ermou-ag-asomaton-bouris', at: AT, seed: 6607, levels: 3, gf: 4.7, fh: 2.8, back: 0, first: 1, paint: 0xcfbd95, slab: [0.3, 0xcbbf9f],
  ring: [[14.1, -23.9, 1], [16.7, -37.4, 0], [25.6, -26, 2], [23.8, -19.3, 0]], frames: { W: { wall: 0 } }, storeys: { 0: [[7.8, 'flats', { deep: 1.6 }], [13.748, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.7, 0, 0xcfbd95]], panes: [['W', 9.7, 12.2, 8, 9.3, 0.04, BIG, OFFICE, 2, 2]],
  boxes: [['W', 0.02, 7.8, 4.3, 4.5, 0, 1.6, 0xb9ac8c], ['W', 7.8, 13.7, 3.35, 3.5, 0, 0.12, 0x8d8468], ['W', 9.55, 12.35, 7.88, 8, 0, 0.12, 0xbfae88], ['W', 13.3, 13.42, 0, 10, 0, 0.12, 0xb9a77f]],
  cloths: [['W', 8, 13.2, 3.5, 1, 0.35, 0x24408c], ['W', 0.3, 7.6, 9.9, 1.5, 1.2, 0x9b9480]], hedges: [['W', 0.5, 7, -0.4, 11.3]], rails: [['W', 0.05, 7.8, 10.3, 0.95, 1.2, 'bars', 0x35373a]],
  boards: [['W', 8, 13.2, 0, 3.3, 0.04, 'wares'], ['W', 3.4, 7.5, 0, 3, 0.04, 'posters', 0.12], ['W', 1.1, 2.3, 0, 2.6, 0.04, 'shut'], ['W', 3.3, 7.6, 3.1, 3.8, 0.08, 'name'], ['W', 8.05, 13.15, 4.4, 6.75, 0.09, 'petros']],
  pictures: { wares: [330, 210, wares], posters: [240, 176, posters], shut: plate(40, 86, '#55584f', []), name: plate(330, 54, '#e4e2da', [['ΠΕΤΡΟΣ Ζ. ΒΟΥΡΗΣ', 0.54, 'plain', 34, '#26292c']]), petros: [360, 166, petros] },
  glows: [['W', 10.5, 1.3, 3, 2.2, 2, 1.6], ['W', 5.6, 1.3, 2.5, 2, 1.9, 1.7]],
};

// --- further along Ερμού: the house with red shutters under its creeper, and the tall one with iron windows ---
const shutter = (g, w, h) => { ground(g, w, h, '#8f3423'); for (let y = 5; y < h - 4; y += 6) box(g, '#a4432f', 5, y, w - 10, 3); box(g, '#6f2417', w / 2 - 1, 0, 3, h); };
const redDoor = (g, w, h) => { ground(g, w, h, '#7a2c1a'); for (const x of [0.08, 0.54]) glass(g, w * x, h * 0.05, w * 0.38, h * 0.2, '#6a5a48', '#2a201a'), glass(g, w * x, h * 0.31, w * 0.38, h * 0.33, '#5a4c3e', '#1f1712'), box(g, '#93402a', w * x, h * 0.7, w * 0.38, h * 0.24); for (const x of [0.12, 0.37, 0.63, 0.88]) (g.fillStyle = '#f3ead2'), g.beginPath(), g.arc(w * x, h * 0.27, w * 0.055, 0, 7), g.fill(); };
const PALE = 0xe0d6bd, red = {
  name: 'ermou-ag-asomaton-red', at: AT, seed: 14508, style: 2, levels: 2, gf: 4.6, fh: 3.1, back: 0, first: 99, paint: PALE,
  ring: [[12.4, 26.6, 2], [21.3, 11.6, 1], [30.9, 13.4, 0], [20.2, 31.4, 2]], frames: { N: { wall: 1 }, W: { wall: 0 } }, storeys: { 1: [[9.767, 'blind']], 0: [[17.441, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xe0cfa0], ['W', 0, null, -0.8, 4.6, 0, 0xe0cfa0]], panes: [],
  boxes: [['N', 0, 9.767, 4.5, 4.66, 0, 0.1, 0xc9ba92], ['N', 3.3, 6.6, 4.75, 4.95, 0, 0.95, 0xd2ccba], ['N', 3.7, 3.95, 4.3, 4.75, 0, 0.6, 0xd2ccba], ['N', 5.95, 6.2, 4.3, 4.75, 0, 0.6, 0xd2ccba], ...[1.4, 3.95, 6.55].flatMap((u) => [['N', u - 0.3, u + 1.9, 3.5, 3.56, 0, 1, 0x26292a], ['N', u - 0.2, u - 0.14, 2.9, 3.5, 0, 0.7, 0x26292a], ['N', u + 1.74, u + 1.8, 2.9, 3.5, 0, 0.7, 0x26292a]]), ['N', 3.3, 3.7, 1.1, 2.6, 0, 0.08, 0x2c3a34]],
  rails: [['N', 3.35, 6.55, 4.95, 0.95, 0.92, 'ornate', 0x3a3d3c]], hedges: [['N', 8.9, 9.8, 0.35, 6.4], ['N', 9.2, 9.9, 0.8, 4.6], ['W', 0.2, 3.4, 0.35, 7.4]], sweeps: eaves([['N', 0], ['N'], ['W']], 8.5),
  boards: [['N', 1.35, 2.75, 5.3, 7.6, 0.04, 'shutter'], ['N', 4.1, 5.8, 4.95, 7.7, 0.04, 'shutter'], ['N', 7.1, 8.5, 5.3, 7.6, 0.04, 'shutter'], ['W', 4.5, 5.9, 6.2, 7.9, 0.04, 'shutter'], ['W', 9.5, 10.9, 6.2, 7.9, 0.04, 'shutter'], ...[1.4, 3.95, 6.55].map((u) => ['N', u, u + 1.6, 0, 3.4, 0.04, 'door', 0.12])],
  pictures: { shutter: [76, 124, shutter], door: [130, 276, redDoor] }, glows: [['N', 4.7, 1.2, 3.5, 2.8, 2.1, 1.2]],
};
const PEACH = 0xaa9a8a, iron = (g, w, h) => { ground(g, w, h, '#4a4844'), glass(g, 4, 4, w - 8, h - 8, '#5f88b4', '#23374d'); for (const q of [1, 2, 3]) box(g, '#2c2e2f', (w * q) / 4, 4, 2, h - 8); for (let k = 1; k < 5; k++) box(g, '#2c2e2f', 4, (h * k) / 5, w - 8, 2); };
function piece(g, w, h) {
  ground(g, w, h, '#cfc39c'); const r = dice(12); g.lineJoin = 'round';
  for (let k = 0; k < 5; k++) { const x = w * (0.03 + k * 0.19), q = w * 0.17, t = h * (0.12 + 0.12 * r()); g.beginPath(), g.moveTo(x, t), g.lineTo(x + q, t + 6 * r()), g.lineTo(x + q * (0.6 + 0.3 * r()), h * 0.4), g.lineTo(x + q * 1.1, h * 0.9), g.lineTo(x + q * 0.5, h * (0.6 + 0.2 * r())), g.lineTo(x + q * 0.2, h * 0.92), g.closePath(), (g.strokeStyle = '#2a3f45'), (g.lineWidth = 7), g.stroke(), (g.fillStyle = '#79b7b4'), g.fill(), line(g, '#d6ecea', 2, [x + 6, t + 8], [x + q * 0.6, t + 9]); }
}
const NW = [1.5, 4, 6.5, 9], peach = {
  name: 'ermou-ag-asomaton-peach', at: AT, seed: 14482, style: 2, levels: 4, gf: 4.7, fh: 3.95, back: 0, first: 99, paint: PEACH,
  ring: [[17.1, 36.5, 0], [30.9, 13.4, 1], [42.2, 15.6, 2], [28.9, 39.2, 2], [27.3, 37.9, 2], [24.7, 41.6, 2]], frames: { N: { wall: 1 }, W: { wall: 0 } }, storeys: { 1: [[11.512, 'blind']], 0: [[26.908, 'blind', { tint: 0xcfc39c }]] },
  plain: [['N', 0, null, -0.8, 4.7, 0, PEACH]], panes: [[0.9, 2.9], [3.6, 5.6], [6.3, 8.3], [9, 10.8]].map(([a, z]) => ['N', a, z, 0, 2.9, 0.04, BIG, OFFICE, 1]),
  boxes: [...[0, 3.05, 5.75, 8.45, 10.95].map((u) => ['N', u, u + 0.5, -0.8, 4.4, 0, 0.12, 0xa8917b]), ['N', 0, 11.5, 4.4, 4.66, 0, 1, 0xb3a08b], ...[1, 2].flatMap((k) => [['N', 0.9, 7.9, 4.5 + 3.95 * k, 4.68 + 3.95 * k, 0, 0.85, 0xb3a08b], ['N', 8.5, 10.7, 4.5 + 3.95 * k, 4.68 + 3.95 * k, 0, 0.85, 0xb3a08b]])],
  rails: [['N', 0.05, 11.45, 4.66, 0.95, 0.96, 'ornate', 0x4c4a48], ...[1, 2].flatMap((k) => [['N', 0.95, 7.85, 4.68 + 3.95 * k, 0.95, 0.82, 'ornate', 0x4c4a48], ['N', 8.55, 10.65, 4.68 + 3.95 * k, 0.95, 0.82, 'ornate', 0x4c4a48]])],
  sweeps: [{ path: [['N', 0], ['N']], col: 0xb3a08b, profile: [[0, 16.1], [0.7, 16.3], [0.75, 16.55], [0, 16.7]] }],
  boards: [...[0, 1, 2].flatMap((k) => NW.map((u) => ['N', u, u + 1.3, 4.72 + 3.95 * k, 7.45 + 3.95 * k, 0.04, 'iron'])), ['W', 0.8, 7.4, 9.2, 11.4, 0.04, 'piece'], ['N', 3.6, 5.6, 2.95, 3.5, 0.05, 'office', 0.2]],
  pictures: { iron: [70, 146, iron], piece: [400, 134, piece], office: plate(150, 42, '#a8917b', [['flexible', 0.5, 'round', 26, '#4d8ec0']]) }, glows: [['N', 5.5, 1.2, 3.5, 1.9, 2, 2.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_26': { 14532: yellow, 14525: taverna, 6720: rounded, 6607: bouris, 14508: red, 14482: peach } };
