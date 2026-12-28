// Πειραιώς by Ευρυσθέως: the office block on orange pillars and the red-shuttered house. Mapillary 1127985524822226 and 1242978826541434 (August 2022), 158357656724894, 426393952320347, 5149540798401029, 148056894365462, 1631651087233225, 966986300633774 and 397571668875182 (February 2022), 567793128673882, 270627828796537 and 1904631586559159 (January 2023).
// The map draws the office block and its two lower neighbours as one house: they share its height here.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-2132, -4];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const GREY = 0x81776a, SAND = 0xc6b98f, PEACH = 0xd78a5c, ORANGE = 0xdc7718, FOOT = 0x8b8f93, PALE = 0xc9c5bb, FRAME = 0xe2e2dc;
function dispan(g, w, h) {
  ground(g, w, h, '#d9d8d3'), (g.fillStyle = 'rgba(90,90,88,.28)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 1.5, h);
  ['ΕΝΔΥΜΑΤΑ', 'ΑΞΕΣΟΥΑΡ', 'ΚΥΝΗΓΙΟΥ'].forEach((t, k) => says(g, t, w * 0.095, h * (0.26 + 0.24 * k), w * 0.12, 'plain', h * 0.18, '#3b3d3c'));
  says(g, 'DISPAN', w * 0.44, h * 0.53, w * 0.43, 'plain', h * 0.66, '#1f5a41', 800);
  says(g, 'ΕΙΔΗ ΑΛΙΕΙΑΣ', w * 0.84, h * 0.28, w * 0.24, 'plain', h * 0.2, '#3b3d3c'), says(g, 'ΕΙΔΗ CAMPING', w * 0.84, h * 0.7, w * 0.24, 'plain', h * 0.2, '#3b3d3c');
}
function fishing(g, w, h) {
  ground(g, w, h, '#2a2c2d'); for (let k = 0; k < 4; k++) shade(g, (w * k) / 4 + 4, h * 0.27, w / 4 - 8, h * 0.62, '#4c5557', '#191d1f');
  says(g, 'ψάρεμα', w * 0.5, h * 0.15, w * 0.5, 'plain', h * 0.13, '#c9cbc8');
  for (const k of [0, 1, 3]) { const x = (w * k) / 4 + 14; (g.fillStyle = '#d2472a'), g.fillRect(x, h * 0.42, w * 0.18, h * 0.4), (g.fillStyle = '#efd9cc'); for (let j = 0; j < 4; j++) g.fillRect(x + 12, h * (0.48 + 0.075 * j), w * (j % 2 ? 0.08 : 0.12), h * 0.03); }
  (g.fillStyle = '#c9622c'), g.fillRect(0, h * 0.9, w, h * 0.1);
}
const lattice = (g, w, h) => { ground(g, w, h, '#25292b'), shade(g, 6, 6, w - 12, h - 12, '#5b6a6e', '#22282a'), (g.strokeStyle = '#a9aca9'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.strokeStyle = '#85898a'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };

const FL = [0, 1, 2, 3].map((k) => 4.35 + 3.02 * k);
/** Bands under the windows, the windows and the piers of one front of the office block; edges are the middles of the piers, blank the bay without a band. */
const office = (f, edges, blank) => {
  const wide = edges.slice(1).map((b, k) => [edges[k], b]), z = edges.at(-1), a = blank < 0 ? edges[0] : blank ? edges[0] : edges[1];
  return {
    panes: FL.flatMap((y, k) => wide.map(([p, q]) => [f, p + 0.36, q - 0.36, y + 1.27, y + 2.57, 0.06, BIG, OFFICE, 2, k + 1])),
    boxes: [...FL.flatMap((y) => wide.flatMap(([p, q]) => [[f, p + 0.28, q - 0.28, y + 1.19, y + 2.65, 0, 0.035, FRAME], [f, (p + q) / 2 - 0.04, (p + q) / 2 + 0.04, y + 1.2, y + 2.64, 0, 0.09, FRAME]])), ...FL.map((y, k) => [f, a, z, y + 0.02, y + 1.12, 0, 0.09, k ? SAND : PEACH]), ...edges.map((u) => [f, Math.max(u - 0.17, 0), Math.min(u + 0.17, z), 4.35, 16.4, 0, 0.15, GREY])],
  };
};
const pillars = (f, us) => us.flatMap((u) => [[f, u - 0.38, u + 0.38, 1.9, 4.35, -0.65, -0.04, ORANGE], [f, u - 0.39, u + 0.39, -0.8, 1.9, -0.66, -0.03, FOOT]]);
const S6 = [13.6, 16.7, 20, 23.3, 26.6, 29.9, 33.2, 36.42], S5 = [0, 3.77, 7.54, 11.3], S4 = [0, 3.6, 7, 10.4, 13.8, 17.2, 20.65];
const s6 = office('S', S6, 0), s5 = office('E', S5, 1), s4 = office('N', S4, 0);
const cool = (f, list) => list.map(([u, k]) => [f, u, u + 0.75, FL[k] + 0.75, FL[k] + 1.25, 0.09, 0.55, 0xb9b8b0]);
const block = {
  name: 'pireos-h2 office', at: AT, seed: 22124, levels: 5, gf: 4.35, fh: 3.02, back: 0, first: 1, paint: GREY, slab: [0.2, 0xc9c5ba], worn: { N: 0.6, S: 0.4, E: 0.4 },
  flats: { rail: 'bars', iron: 0x55534f, cloth: false },
  ring: [[-36.2, 2.8, 2], [-23.5, -6.4, 2], [-26.4, -13.4, 2], [-30.4, -12.2, 0], [-31.2, -16.2, 1], [-11.5, -22.4, 1], [-5.2, -13, 1], [-30.5, 13.2, 0]],
  frames: {
    S: { wall: 6 }, E: { wall: 5 }, N: { wall: 4 },
    s: { wall: 6, from: [13.5, -3.2], to: [32, -3.2] }, e: { wall: 5, from: [2.19, -5], to: [9.45, -5] }, n: { wall: 4, from: [4.27, -3.2], to: [20.6, -3.2] },
    sEnd: { wall: 6, from: [13.5, 0], to: [13.5, -3.2] }, nEnd: { wall: 4, from: [20.6, -3.2], to: [20.6, 0] },
  },
  storeys: { 6: [[5, 'blind', { tint: 0xd5d4ce }], [13.4, 'flats', { tint: PALE }], [36.42, 'blind']], 5: [[11.31, 'blind']], 4: [[20.65, 'blind']] },
  plain: [['S', 0, 13.5, -0.8, 4.35, 0, PALE], ['s', 0, null, -0.8, 4.35, 0, 0x6d6c69], ['e', 0, null, -0.8, 4.35, 0, 0x4a4b4a], ['n', 0, null, -0.8, 4.35, 0, 0x65676a], ['sEnd', 0, null, -0.8, 4.35, 0, 0x8b8579], ['nEnd', 0, null, -0.8, 4.35, 0, 0x55565a]],
  panes: [...s6.panes, ...s5.panes, ...s4.panes, ...FL.map((y, k) => ['S', 0.3, 4.8, y + 0.4, y + 2.9, 0.05, WINDOW, OFFICE, 5, k + 1]),
    ['S', 6.2, 9, 0, 2.9, 0.05, BIG, SMALL, 2], ['S', 10, 12.8, 0, 2.9, 0.05, SHOP, SMALL], ['s', 0.6, 2.6, 0, 2.5, 0.05, DOOR], ['n', 7.4, 10.2, 0.7, 3.1, 0.05, SHOP, SMALL]],
  boxes: [
    ...s6.boxes, ...s5.boxes, ...s4.boxes, ...pillars('S', [14, ...S6.slice(1, -1), 35.95]), ...pillars('E', S5.slice(1, -1)), ...pillars('N', [0.7, ...S4.slice(1, -1), 20.2]),
    ...cool('S', [[17.4, 2], [21.8, 2], [24, 2], [27.5, 2], [31.2, 2], [34.8, 2], [24, 1], [27.4, 1], [30.8, 1], [13.9, 0]]), ...cool('N', [[2.4, 2], [4.6, 2], [7.6, 2], [9.3, 2], [14.2, 2], [7.4, 1]]), ...cool('E', [[4.4, 2]]),
    ...[0.2, 1.1, 2, 2.9, 3.8, 4.7].map((u) => ['S', u, u + 0.14, 4.6, 16.2, 0, 0.3, 0x35332f]), ['S', 0, 4.95, 4, 4.5, 0, 1.4, 0xd8d6cf],
    ['S', 5.2, 5.9, -0.8, 4.35, 0, 0.3, 0xd2cec4], ['S', 9.2, 9.8, -0.8, 4.35, 0, 0.3, 0xd2cec4], ['s', 0, 11.6, -0.8, 0.35, 0, 0.03, 0xb9602f], ['n', 7.1, 16.3, -0.8, 0.35, 0, 0.03, 0xb9602f],
    ['S', 13.5, 36.42, 16.1, 16.5, 0, 0.12, 0x9b9384], ['E', 0, 11.3, 16.11, 16.49, 0, 0.12, 0x9b9384], ['N', 0, 20.65, 16.12, 16.48, 0, 0.12, 0x9b9384],
  ],
  floors: [['S', [[13.5, 0], [36.42, 0], [32, -3.2], [13.5, -3.2]], 4.33, false, 0x8f8d86], ['E', [[0, 0], [11.3, 0], [9.45, -5], [2.19, -5]], 4.33, false, 0x8f8d86], ['N', [[0, 0], [20.6, 0], [20.6, -3.2], [4.27, -3.2]], 4.33, false, 0x8f8d86]],
  rails: [['S', 16.8, 36.2, 17, 0.9, 0.06, 'bars', 0xb9b9b4], ['N', 3.8, 20.5, 17, 0.9, 0.06, 'bars', 0xb9b9b4]],
  boards: [['N', 4.2, 18.8, 4.25, 6, 0.26, 'dispan', 0.12], ['s', 11.7, 18.45, 0, 3.8, 0.06, 'fishing', 0.35], ['e', 0.1, 7.16, 0, 3.8, 0.06, 'fishing', 0.35], ['n', 0.05, 7, 0, 3.8, 0.06, 'fishing', 0.35],
    ['s', 3, 5.8, 0.35, 3.1, 0.06, 'lattice', 0.1], ['s', 6, 8.6, 0.35, 3.1, 0.06, 'lattice', 0.1], ['s', 8.8, 11.4, 0.35, 3.1, 0.06, 'lattice', 0.1]],
  pictures: { 'dispan': [690, 84, dispan], 'fishing': [480, 264, fishing], 'lattice': [210, 206, lattice] },
  glows: [['s', 15, 1.4, 3.4, 2.4, 2.4, 1.1], ['e', 3.6, 1.4, 3.4, 2.4, 2.4, 1.1]],
  street: [
    ['clear', 'S', 15.4, 5.9, 2, 'tree'], ['mulberry', 'S', 24.5, 4.5, 1],
    ['mulberry', 'E', 8.3, 3.9, 1], ...[0.5, 2.6, 4.7, 6.6, 10].map((u) => ['bush', 'E', u, 4.4, 0.7]),
    ['mulberry', 'N', 3, 3.6, 0.8], ['mulberry', 'N', 10.4, 3.6, 0.7], ['mulberry', 'N', 17, 3.6, 0.8], ['bush', 'N', 15, 4.6, 1.1], ...[1, 5, 7, 9, 12, 18.6].map((u) => ['bush', 'N', u, 4.6, 0.7]),
  ],
};

const CREAM = 0xdccfae, RED = 0x7a151c, STONE = 0x8f8780, EAVE = 0x7fa189, SLATE = '#59666a';
const shutters = (g, w, h) => { ground(g, w, h, '#7d171e'), (g.fillStyle = '#560d13'); for (let y = 8; y < h - 8; y += 6) g.fillRect(6, y, w - 12, 2); g.fillRect(w / 2 - 2, 0, 4, h), (g.fillStyle = '#a32a30'), g.fillRect(0, h * 0.48, w, 6); };
const sash = (n) => (g, w, h) => { ground(g, w, h, '#6b6a66'); for (let c = 0; c < n; c++) for (let k = 0; k < 4; k++) shade(g, (w * c) / n + 5, (h * k) / 4 + 4, w / n - 10, h / 4 - 8, '#4b5a63', '#1d2328'); };
/** One bay of the shop floor: small panes above, leaves with tall glass below, in the grey-green iron of the house. */
function glazed(g, w, h) {
  ground(g, w, h, SLATE); const pane = (x, y, a, b) => shade(g, w * x, h * y, w * a, h * b, '#87918e', '#30393a');
  for (const [x, a] of [[0.03, 0.24], [0.3, 0.4], [0.73, 0.24]]) for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) pane(x + (a / 2) * c + 0.006, 0.03 + 0.1 * r, a / 2 - 0.012, 0.085);
  pane(0.03, 0.27, 0.24, 0.7), pane(0.73, 0.27, 0.24, 0.7); for (const x of [0.32, 0.52]) pane(x, 0.3, 0.16, 0.42), (g.fillStyle = '#48555a'), g.fillRect(w * x, h * 0.77, w * 0.16, h * 0.18);
  (g.fillStyle = 'rgba(226,150,96,.35)'), g.fillRect(w * 0.03, h * 0.42, w * 0.24, h * 0.13), g.fillRect(w * 0.73, h * 0.42, w * 0.24, h * 0.13);
}
const rolled = (g, w, h) => { glazed(g, w, h), (g.fillStyle = '#343b3d'), g.fillRect(w * 0.02, h * 0.45, w * 0.96, h * 0.55), (g.fillStyle = '#50595b'); for (let y = h * 0.46; y < h; y += 6) g.fillRect(w * 0.02, y, w * 0.96, 2); };
function portal(g, w, h) {
  ground(g, w, h, '#6d141b'); shade(g, w * 0.1, h * 0.03, w * 0.8, h * 0.13, '#6f7d80', '#2b3032'), (g.fillStyle = '#7e1b22'), g.fillRect(w * 0.05, h * 0.19, w * 0.9, h * 0.81);
  for (const x of [0.12, 0.54]) { (g.fillStyle = '#1d1a1b'), g.beginPath(), g.arc(w * (x + 0.17), h * 0.28, w * 0.09, 0, 7), g.fill(), g.fillRect(w * x, h * 0.38, w * 0.34, h * 0.32), (g.fillStyle = '#7e1b22'); for (let k = 1; k < 4; k++) g.fillRect(w * (x + 0.085 * k) - 2, h * 0.38, 4, h * 0.32); (g.fillStyle = '#5a0f15'), g.fillRect(w * x, h * 0.76, w * 0.34, h * 0.17); }
  (g.fillStyle = '#4c0c11'), g.fillRect(w * 0.49, h * 0.19, w * 0.02, h * 0.81);
}
const courses = (g, w, h) => { ground(g, w, h, '#928a82'), (g.fillStyle = '#5f5852'); for (let y = 14; y < h; y += 26) g.fillRect(0, y, w, 4); };
const hollow = (g, w, h) => { shade(g, 0, 0, w, h, '#776f5c', '#a89d80'), (g.fillStyle = '#c4b896'), g.fillRect(w * 0.78, 0, w * 0.22, h), (g.fillStyle = '#5e5747'), g.fillRect(0, 0, w, h * 0.06); };
const garage = (g, w, h) => { shade(g, 0, 0, w, h, '#8e866f', '#5e584b'), (g.fillStyle = '#17181a'), g.fillRect(w * 0.42, h * 0.2, w * 0.5, h * 0.66), (g.fillStyle = '#33363a'); for (let y = h * 0.22; y < h * 0.45; y += 7) g.fillRect(w * 0.42, y, w * 0.5, 2); };

// The straightened photo of the side street is wider than the wall of the map: its pixels are brought to that length.
const U = (px) => ((px - 35) / 1310) * 44.87;
const shut = [], leaves = [];
/** A window with its shutters standing out from the wall, or closed. */
const wide = (f, a, b, y0, y1) => { shut.push([f, a, b, y0, y1, 0.05, b - a > 0.85 ? 'sash' : 'slim']), leaves.push([f, a - 0.09, a - 0.01, y0, y1, 0, 0.42, RED], [f, b + 0.01, b + 0.09, y0, y1, 0, 0.42, RED]); };
const closed = (f, a, b, y0, y1) => shut.push([f, a, b, y0, y1, 0.05, 'shutters']);
const ROW = [[5.05, 7.15], [9.1, 11.3], [13.2, 15]];
for (const [a, b] of [[691, 710], [719, 738], [802, 820], [831, 848], [916, 931], [945, 962]]) closed('S', U(a), U(b), ...ROW[0]);
closed('S', U(1048), U(1080), ...ROW[0]), wide('S', U(1172), U(1212), ...ROW[0], 1), wide('S', U(1276), U(1312), ...ROW[0], 1);
for (const r of [1, 2]) { for (const [a, b] of [[689, 709], [718, 738], [802, 820]]) wide('S', U(a), U(b), ...ROW[r], r + 1); for (const [a, b] of [[831, 848], [916, 931], [945, 962]]) closed('S', U(a), U(b), ...ROW[r]); for (const [a, b] of [[1053, 1085], [1142, 1160], [1172, 1202], [1276, 1312]]) wide('S', U(a), U(b), ...ROW[r], r + 1); }
const LEFT = [[70, 92], [158, 184], [245, 272], [334, 378], [446, 472], [530, 554], [604, 624]];
LEFT.forEach(([a, b], k) => { (k > 3 ? closed('S', U(a), U(b), 6.5, 8.5) : wide('S', U(a), U(b), 6.5, 8.5, 1)), wide('S', U(a), U(b), 11.7, 13.8, 3); });
for (const [r, y] of ROW.entries()) {
  for (const u of [2.9, 7.1]) wide('P', u - 0.6, u + 0.6, ...y, r + 1);
  wide('P', 10.7, 11.3, ...y, r + 1), wide('P', 11.7, 12.9, ...y, r + 1), closed('P', 13.3, 13.9, ...y);
  r ? closed('P', 16.7, 17.9, ...y) : wide('P', 16.7, 17.9, ...y, 1), closed('P', 21.3, 22.5, ...y);
}
const piers = (f, list) => list.map(([a, b]) => [f, a, b, -0.8, 4.4, 0, 0.15, STONE]);
const P = [[-0.1, 0.8], [4.4, 5.2], [8.7, 9.95], [11.65, 12.35], [14.05, 15.3], [19.3, 19.8], [24.1, 25.28]], Q = [[638, 662], [762, 777], [875, 893], [978, 1022], [1102, 1132], [1213, 1247], [1320, 1345]].map((p) => p.map(U));
const house = {
  // The straight side wall has a corner in the middle since nothing may lie more than 20 m from one.
  name: 'pireos-h2 red shutters', at: AT, seed: 136, levels: 4, gf: 4.55, fh: 3.98, back: 0, first: 1, paint: CREAM, slab: [0.2, 0xbab09a], worn: 0.1,
  ring: [[12.4, 7, 1], [27.35, 26.05, 1], [40.1, 42.3, 0], [20.7, 57.7, 2], [6.4, 39.4, 0], [-7, 23.2, 1]],
  frames: { S: { wall: 0, from: [-20.65, 0], to: [24.22, 0] }, P: { wall: 5 } },
  storeys: { 0: [[24.22, 'blind']], 1: [[20.65, 'blind']], 5: [[25.28, 'blind']] },
  plain: [['S', 0, U(638), -0.8, 4.55, 0, 0xd2c5a4], ['S', U(638), null, -0.8, 4.55, 0, 0x837b74], ['P', 0, null, -0.8, 4.55, 0, 0x837b74]],
  panes: [['S', U(466), U(487), 1.7, 3.8, 0.05, WINDOW, 0, 1, 0], ['S', U(541), U(571), 1.7, 3.8, 0.05, WINDOW, 0, 1, 0], ...LEFT.flatMap(([a, b]) => [['S', U(a), U(b), 8.95, 9.4, 0.04, WINDOW, 0, 1, 2], ['S', U(a), U(b), 14.2, 14.65, 0.04, WINDOW, 0, 1, 3]])],
  boxes: [
    ...leaves, ...piers('P', P), ...piers('S', Q),
    ['P', -0.2, 25.28, 4.35, 4.6, 0, 0.3, 0xa39a90], ['S', U(638), 45.07, 4.36, 4.59, 0, 0.3, 0xa39a90], ['S', 0, U(638), 5.2, 5.35, 0, 0.12, 0xc9bd9c],
    ['P', -1, 25.28, 12.35, 12.65, 0, 1, 0xb5aa92], ['S', U(630), 45.87, 12.36, 12.64, 0, 1, 0xb5aa92], ['S', 0, U(636), 10.4, 10.7, 0, 0.9, 0xb5aa92],
    ['P', -0.7, 25.28, 15.6, 16.5, 0, 0.7, EAVE], ['S', 0, 45.57, 15.61, 16.49, 0, 0.7, EAVE],
    ['P', 10.5, 14.1, 8.7, 8.95, 0, 1.1, 0xc3b89c], ['S', U(1150), U(1262), 8.71, 8.94, 0, 1.1, 0xc3b89c], ['S', U(198), U(415), 5.85, 6.1, 0, 1.2, 0xc3b89c],
    ['P', 4.6, 25.2, -0.8, 0.62, 0, 1, 0x9a8f7d], ['P', 9.9, 14.2, -0.8, 0.4, 1, 1.35, 0x8b8171], ['P', 9.9, 14.2, -0.8, 0.2, 1.35, 1.7, 0x8b8171],
    ['P', 19.7, 24.2, 3.35, 3.5, 0, 0.9, 0x24302f],
  ],
  rails: [['P', 10.55, 14.05, 8.95, 0.95, 1.05, 'ornate', 0x8e9290], ['S', U(1152), U(1260), 8.94, 0.95, 1.05, 'ornate', 0x8e9290], ['S', U(200), U(413), 6.1, 0.95, 1.15, 'ornate', 0x8e9290]],
  boards: [
    ...shut, ...P.map(([a, b]) => ['P', a, b, 0, 4.35, 0.17, 'courses']), ...Q.map(([a, b]) => ['S', a, b, 0, 4.35, 0.17, 'courses']),
    ['P', 0.8, 4.4, 0.4, 4.3, 0.06, 'glazed', 0.05], ['P', 5.2, 8.7, 0.62, 4.3, 0.06, 'glazed', 0.05], ['P', 9.95, 11.65, 0.62, 4.3, 0.06, 'portal'], ['P', 12.35, 14.05, 0.62, 4.3, 0.06, 'portal'], ['P', 15.3, 19.3, 0.62, 4.3, 0.06, 'rolled'], ['P', 19.8, 24.1, 0.62, 4.3, 0.06, 'glazed', 0.05],
    ...[[777, 875], [893, 978], [1022, 1102], [1132, 1213], [1247, 1320]].map(([a, b]) => ['S', U(a), U(b), 0.1, 4.3, 0.06, 'glazed', 0.05]), ['S', U(662), U(762), 0, 4.3, 0.06, 'garage'],
    ...[[62, 100], [137, 193], [227, 281], [313, 403], [593, 634]].map(([a, b]) => ['S', U(a), U(b), 0.6, 4, 0.06, 'hollow']),
  ],
  pictures: { sash: [110, 190, sash(2)], slim: [60, 190, sash(1)], shutters: [90, 150, shutters], glazed: [300, 320, glazed], rolled: [300, 280, rolled], portal: [150, 325, portal], courses: [60, 300, courses], hollow: [120, 200, hollow], garage: [240, 290, garage] },
  // The strip between the carriageways is bare paving with poles, without shrubs.
  street: [-2, 2, 6, 10, 14, 18, 22, 26].map((u) => ['clear', 'P', u, 9.2, 3, 'tree']),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_26': { 22124: block }, '9_27': { 136: house } };
