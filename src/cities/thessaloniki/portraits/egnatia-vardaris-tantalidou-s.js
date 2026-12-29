// Εγνατία from Βαρδάρης to Ταντάλιδου, south side, measured on panoramas of 2026 (mapillary 1587515953041110, 4106573756141336, 4364604490352996, 992324136751312, 1378257747142756) and photographs of 2018 and 2024 (282510863522224, 313626253722159, 1145944199888930).
import { BIG, CAFE, DOOR, MARKET, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the yellow house of the college on the little square: it is the same to the left and to the right of its door
const AT1 = [-349, -779], G1 = 7.4, F1 = 4.15, W1 = 31.47, YELLOW = 0xe0c07a, CREAM = 0xeadfbe, TOP = G1 + 2 * F1;
const HALF = [[1.2, 3.4], [4.6, 7.4], [8.4, 10.8], [11.9, 13.9]], BAYS = [...HALF, ...HALF.map(([a, z]) => [W1 - z, W1 - a]).reverse()], PIERS = [0, 3.75, 7.65, 11.05, 14, 17.05, 20, 23.4, 27.3, 31.05];
const gate = entrance('N', 14.6, 16.87, 4.6, { wood: 0x5a2a1c, light: 0, jamb: null });
const college = {
  name: 'egnatia-vardaris-tantalidou-s college', at: AT1, seed: 6194, levels: 3, gf: G1, fh: F1, back: 0, first: 9, paint: YELLOW, worn: 0.1,
  ring: [[-12.9, -8.6, 1], [13.2, 9, 0], [4.2, 21, 2], [2.4, 19.9, 2], [0.3, 23.2, 2], [-6.7, 18.7, 2], [-9.7, 16.1, 2], [-13.7, 10.4, 2], [-18.8, -0.8, 2]], frames: { N: { wall: 0 } }, storeys: { 0: [[W1, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, YELLOW]],
  panes: [
    ...gate.panes, ...BAYS.map(([a, z], n) => ['N', a, z, 4.75, 6.6, 0.05, BIG, OFFICE, z - a > 2.3 ? 3 : 2, 1]), ...BAYS.map(([a, z], n) => ['N', a, z, 0.15, 3.5, 0.05, BIG, n < 3 ? SMALL : CAFE, z - a > 2.3 ? 3 : 2]),
    ...up(2, (k) => [...BAYS.map(([a, z]) => ['N', (a + z) / 2 - 0.75, (a + z) / 2 + 0.75, G1 + F1 * k + 0.25, G1 + F1 * k + 3.15, 0.05, BIG, OFFICE, 2, k + 2]), ['N', 14.4, 17.1, G1 + F1 * k + 0.25, G1 + F1 * k + 3.15, 0.05, BIG, OFFICE, 3, k + 2]]),
  ],
  boxes: [
    ...gate.boxes, ...PIERS.map((u) => ['N', u, u + 0.42, -0.8, TOP, 0, 0.2, CREAM]), ['N', 0, W1, 4.45, 4.7, 0, 0.14, CREAM], ['N', 0, W1, 6.9, G1, 0, 0.5, CREAM],
    ...up(2, (k) => (k ? [...HALF, ...HALF.map(([a, z]) => [W1 - z, W1 - a]), [14.2, 17.3]].map(([a, z]) => ['N', (a + z) / 2 - 1.1, (a + z) / 2 + 1.1, G1 + F1 * k - 0.05, G1 + F1 * k + 0.12, 0, 0.8, CREAM]) : [])),
    ['N', -0.1, W1 + 0.1, TOP + 0.5, TOP + 0.9, 0, 0.9, CREAM], ['N', 0, W1, TOP - 0.05, TOP + 0.5, 0, 0.18, CREAM], ['N', 0, W1, TOP + 0.9, TOP + 2.2, 0, 0.3, 0xe3d3a2], ['N', -0.1, W1 + 0.1, TOP + 2.2, TOP + 2.4, -0.4, 0.55, 0x5b4a3e], ['N', 13.7, 17.75, 5.5, 6.2, 0, 1.3, 0x2467a8],
  ],
  rails: [['N', 0.2, W1 - 0.2, G1, 0.95, 0.45, 'ornate', 0xd9cfae], ...[...BAYS, [14.2, 17.3]].map(([a, z]) => ['N', (a + z) / 2 - 1.1, (a + z) / 2 + 1.1, G1 + F1 + 0.12, 0.95, 0.76, 'ornate', 0x3a3733])],
  boards: [
    ['N', 13.8, 17.65, 5.55, 6.15, 1.32, 'college', 0.6], ...BAYS.map(([a, z]) => ['N', a, z, 4.75, 5.4, 0.08, 'label', 0.15]), ...PIERS.map((u) => ['N', u, u + 0.42, 6.35, 6.6, 0.24, 'red']), ['N', 0, W1, TOP + 0.02, TOP + 0.48, 0.22, 'corbels'], ...[11.1, 20.2].map((u) => ['N', u - 0.15, u + 1.1, TOP + 0.95, TOP + 2.15, 0.32, 'oval']),
    ['N', 1.2, 3.4, 2.85, 3.45, 0.1, 'playsign', 0.6], ['N', 4.6, 7.4, 0.2, 3, 0.08, 'playfilm', 0.35], ['N', 8.4, 10.8, 0.2, 3, 0.08, 'swirl', 0.3], ['N', 20.7, 23.1, 2.7, 3.5, 0.1, 'tavern', 0.4], ['N', 24.1, 26.9, 2.9, 3.5, 0.1, 'brown', 0.1], ['N', 28.1, 30.3, 2.9, 3.5, 0.1, 'brown', 0.1],
  ],
  pictures: {
    college: plate(420, 64, '#2467a8', [['MEDITERRANEAN COLLEGE', 0.54, 'didot', 36, '#eef3f8']]),
    label: [150, 40, (g, w, h) => { ground(g, w, h, '#333c44'), says(g, 'MEDITERRANEAN', w / 2, 13, w * 0.88, 'didot', 15, '#e9edf0'), says(g, 'COLLEGE', w / 2, 29, w * 0.6, 'didot', 15, '#e9edf0'); }], red: [8, 8, (g, w, h) => ground(g, w, h, '#a8563a')],
    corbels: [512, 12, (g, w, h) => { ground(g, w, h, '#d9c78f'), (g.fillStyle = '#7d4b33'); for (let x = 6; x < w; x += 20) g.fillRect(x, 0, 6, h); }],
    oval: [44, 44, (g, w, h) => { ground(g, w, h, '#eadfbe'), (g.fillStyle = '#b98a5a'), g.beginPath(), g.ellipse(w / 2, h / 2, 13, 18, 0, 0, 7), g.fill(), (g.fillStyle = '#efe6cc'), g.beginPath(), g.ellipse(w / 2, h / 2, 9, 14, 0, 0, 7), g.fill(); }],
    playsign: [170, 46, (g, w, h) => { ground(g, w, h, '#eceae2'), says(g, 'play', w * 0.4, h * 0.5, w * 0.5, 'round', 34, '#4b4f55'), (g.strokeStyle = '#2f7fb8'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.78, h / 2, 12, 0, 3), g.stroke(), (g.strokeStyle = '#d8573a'), g.beginPath(), g.arc(w * 0.78, h / 2, 12, 3, 6.3), g.stroke(); }],
    playfilm: [200, 200, (g, w, h) => { ground(g, w, h, '#c9cdb0'), says(g, 'play', w * 0.42, h * 0.55, w * 0.55, 'round', 60, '#55594f'), (g.lineWidth = 9); for (const [c, a] of [['#7fa86a', 0], ['#d8905a', 2.1], ['#5a97b8', 4.2]]) (g.strokeStyle = c), g.beginPath(), g.arc(w * 0.78, h * 0.42, 16, a, a + 2), g.stroke(); }],
    swirl: [90, 105, (g, w, h) => { ground(g, w, h, '#c9cdb0'), (g.lineWidth = 8); for (const [c, a] of [['#7fa86a', 0], ['#d8905a', 2.1], ['#5a97b8', 4.2]]) (g.strokeStyle = c), g.beginPath(), g.arc(w * 0.55, h * 0.24, 13, a, a + 2), g.stroke(); (g.fillStyle = '#e6e6da'), g.fillRect(w * 0.47, 0, 4, h); }],
    tavern: [200, 66, (g, w, h) => { ground(g, w, h, '#b58a50'), (g.strokeStyle = '#e6d5a2'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w / 2, h, w * 0.47, h * 0.92, 0, Math.PI, 0), g.stroke(), says(g, 'ΡΙΧΑΡΔΟΣ', w / 2, h * 0.66, w * 0.68, 'slab', 28, '#4a2c1a'); }], brown: [16, 8, (g, w, h) => ground(g, w, h, '#a98350')],
  },
  street: [['privet', 'N', 5, 17, 1.15], ['privet', 'N', 14.3, 17, 1.15]],
  glows: [['N', 6, 1.6, 3.6, 4.5, 2.2, 1.6], ['N', 12.5, 1.5, 3, 2, 2, 1.6], ['N', 22, 1.5, 3, 2.4, 2, 1.8]],
};

// ---- the offices of glass and brown panels, with the supermarket on their ground floor
const AT2 = [-329, -765], G2 = 6.5, F2 = 2.95, N2 = 6, ROOF = G2 + N2 * F2, BROWN = 0x7d6c63, PALE = 0xcfc6b6, WHITE = 0xd8d6d0, L2 = 16.42;
const FACES = [['N', L2, 10, [0, 2.95, 3.7, 6.4, 7.1, 9.8, 10.5, 13.1, 13.8, 16.35]], ['E', 9.61, 6, [2.2, 4.7, 5.2, 7.7]]];
const market = {
  name: 'egnatia-vardaris-tantalidou-s market', at: AT2, seed: 6195, levels: N2 + 1, gf: G2, fh: F2, back: 0, first: 9, paint: PALE, worn: 0.3,
  ring: [[-6.8, -5, 1], [6.8, 4.2, 1], [7.7, 5.5, 1], [8.2, 15.1, 1], [-7.8, 16.8, 2], [-7.9, 12.1, 2], [-15.8, 7, 0]], frames: { N: { wall: 0 }, C: { wall: 1 }, E: { wall: 2 }, S: { wall: 3 } }, storeys: { 0: [[16.46, 'blind']], 1: [[1.58, 'blind']], 2: [[9.61, 'blind']], 3: [[16.09, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, 0x4d4844, 0.3], ['C', 0, null, -0.8, G2, 0, 0xb5afa4, 0.5], ['E', 0, null, -0.8, G2, 0, 0x8f8d88, 0.7], ['S', 0, null, -0.8, G2, 0, 0x8f8d88, 0.7], ['N', 0.05, 16.35, G2 + 0.05, ROOF, 0.03, BROWN], ['E', 1.7, 9.5, G2 + 0.05, ROOF, 0.03, BROWN]],
  panes: [
    ...up(N2, (k) => FACES.map(([f, len, n]) => [f, f === 'N' ? 0.1 : 1.8, len - 0.15, G2 + F2 * k + 1.15, G2 + F2 * k + 2.75, 0.06, BIG, OFFICE, n, k + 2])), ...up(N2, (k) => [['S', 1, 15, G2 + F2 * k + 1.15, G2 + F2 * k + 2.75, 0.06, BIG, OFFICE, 9, k + 2]]),
    ['N', 3.3, 9.2, 0.05, 2.95, 0.05, BIG, MARKET, 5], ['N', 11.9, 13.3, 0, 2.6, 0.05, DOOR], ['N', 13.9, 16, 0.3, 2.7, 0.05, BIG, SMALL, 2], ['N', 9.3, 16.2, 4.2, 5.9, 0.05, BIG, OFFICE, 5, 1],
  ],
  boxes: [
    ...FACES.flatMap(([f, , , posts]) => posts.map((u) => [f, u, u + 0.07, G2, ROOF, 0, 0.17, WHITE])), ['N', -0.1, L2 + 0.05, ROOF, ROOF + 0.35, -0.3, 0.4, PALE], ['E', -0.2, 9.6, ROOF, ROOF + 0.35, -0.3, 0.4, PALE], ['C', -0.2, 1.8, ROOF, ROOF + 0.35, -0.3, 0.4, PALE], ['N', 2, 16, ROOF + 2.5, ROOF + 2.6, -6, -0.6, 0x6b665e],
    ['N', 0, L2, G2 - 0.35, G2, 0, 0.25, PALE], ['E', 0, 9.6, G2 - 0.35, G2, 0, 0.25, PALE], ['N', 3, 9.3, 3, 3.75, 0, 0.35, 0x5a2320], ['N', 2.95, 3.25, -0.8, 3.75, 0, 0.2, 0xa9a49a], ['N', 9.2, 9.5, -0.8, 6.1, 0, 0.2, 0xa9a49a], ['N', 13.4, 13.8, -0.8, 6.1, 0, 0.2, 0xa9a49a],
  ],
  rails: [['N', 0, L2, ROOF + 0.35, 0.8, 0, 'bars', 0xa9a59c], ['E', 0, 9.6, ROOF + 0.35, 0.8, 0, 'bars', 0xa9a59c]],
  boards: [
    ['N', 0, 2.95, 0, 6.1, 0.06, 'corner', 0.1], ['N', 3.1, 9.2, 3.05, 3.7, 0.37, 'super', 0.5], ['N', 3.3, 9.2, 3.8, 6.1, 0.07, 'letters', 0.25], ['N', 9.6, 11.4, 2.7, 3.3, 0.2, 'lamps', 1.5], ['N', 9.6, 11.4, 0.2, 2.65, 0.06, 'offers', 0.4],
    ['E', 0.1, 9.5, 0, 3.6, 0.05, 'blinds'], ['E', 2.4, 8.8, 4.9, 5.75, 0.08, 'office', 0.1], ['S', 0.5, 7.7, 0, 3.6, 0.05, 'blinds'], ['S', 8.3, 15.5, 0, 3.6, 0.05, 'blinds'],
  ],
  pictures: {
    corner: [180, 372, (g, w, h) => { ground(g, w, h, '#7fa193'), (g.fillStyle = '#4f7467'); for (let k = 0; k < 6; k++) g.fillRect(10 - k * 2, 36 + k * 20, 96 - k * 6, 8); (g.fillStyle = '#a32a30'), g.beginPath(), g.moveTo(130, 24), g.lineTo(150, 24), g.lineTo(178, 124), g.lineTo(152, 124), g.lineTo(144, 100), g.lineTo(112, 100), g.lineTo(98, 124), g.lineTo(80, 124), g.fill(), (g.fillStyle = '#c9c0a4'), g.fillRect(0, 146, w, 92), (g.fillStyle = '#eae6d6'); for (let y = 0; y < 6; y++) for (let x = 0; x < 12; x++) g.fillRect(3 + x * 15, 149 + y * 15, 12, 12); says(g, 'ποιότητα', w / 2, 190, w * 0.8, 'plain', 29, '#23231f'), says(g, '& οικονομία', w / 2, 220, w * 0.9, 'plain', 28, '#23231f'), (g.fillStyle = '#6a2420'), g.fillRect(0, 238, w, h - 238); for (const [x, y, r, c] of [[34, 276, 26, '#c23a2a'], [80, 290, 30, '#d9b43a'], [132, 272, 28, '#b52f28'], [58, 326, 28, '#5f8a36'], [112, 330, 30, '#d2632c'], [160, 318, 24, '#7d2a3a']]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); (g.fillStyle = '#56524c'), g.fillRect(0, 352, w, 20); }],
    super: plate(400, 43, '#5a2320', [['SUPER   MARKET', 0.54, 'wide', 34, '#c9b7a6']]),
    letters: [240, 94, (g, w, h) => { ground(g, w, h, '#4a5650'), (g.fillStyle = '#6d8a7e'), g.fillRect(0, 60, w, 6), g.fillRect(0, 74, w, 6); for (const x of [0.2, 0.5, 0.8]) says(g, 'Α', w * x, h * 0.42, 70, 'fat', 62, '#b8323a'); }],
    lamps: [120, 40, (g, w, h) => { ground(g, w, h, '#1c0808'), says(g, 'ΑΝΟΙΧΤΑ', w / 2, h * 0.52, w * 0.86, 'tech', 25, '#ff3a30'); }],
    offers: [90, 122, (g, w, h) => { ground(g, w, h, '#e6e2d8'), (g.fillStyle = '#c8303a'), g.fillRect(6, 8, w - 12, 34), g.fillRect(6, 84, 34, 30), (g.fillStyle = '#e8c23a'), g.fillRect(48, 50, 36, 28), (g.fillStyle = '#5f8a4a'), g.fillRect(48, 86, 36, 26); }],
    blinds: [330, 126, (g, w, h) => { ground(g, w, h, '#93918c'), (g.fillStyle = '#6f6d69'); for (let k = 0; k < 5; k++) g.fillRect(k * 66, 0, 4, h); for (let y = 0; y < h * 0.45; y += 9) g.fillRect(0, y, w, 1); (g.lineCap = 'round'); for (let k = 0; k < 9; k++) { (g.strokeStyle = ['#2a2a2c', '#5a4a7a', '#26262a', '#8c3a34'][k % 4]), (g.lineWidth = 3 + (k % 3) * 2), g.beginPath(); const x = 14 + k * 35, y = 80 + ((k * 17) % 30); g.moveTo(x, y); for (let q = 0; q < 4; q++) g.quadraticCurveTo(x + 5 + q * 8, y + (q % 2 ? 22 : -22), x + 9 + q * 8, y + (q % 2 ? -4 : 6)); g.stroke(); } }],
    office: plate(280, 38, '#dcdcd6', [['ΣΩΜΑΤΕΙΟ ΣΥΝΤΑΞΙΟΥΧΩΝ Ο.Α.Ε.Ε.', 0.54, 'plain', 21, '#3a4a78']]),
  },
  street: [['clear', 'N', 6.8, 10.5, 1.5, 'tree'], ['privet', 'N', 6.8, 10.5, 0.95], ['privet', 'N', 13, 10.5, 0.95]],
  glows: [['N', 6.2, 1.5, 4, 4, 2.2, 1.8], ['N', 10.5, 2.4, 1.6, 1.4, 1.6, 0.9]],
};

// ---- the offices in a frame of ochre behind the planes of Πλατεία Δημοκρατίας
const AT3 = [-472, -851], G3 = 5, F3 = 3.15, N3 = 7, HIGH = G3 + N3 * F3, OCHRE = 0xc2861f, SAND = 0xd8cda9;
const SIDES = [['N', 12.54, 8], ['E', 16.9, 11]];
const frame = {
  name: 'egnatia-vardaris-tantalidou-s ochre', at: AT3, seed: 24826, levels: N3 + 1, gf: G3, fh: F3, back: 0, first: 9, paint: SAND, worn: 0.2,
  ring: [[-5.4, -4.1, 1], [5, 3, 1], [-4.5, 17, 2], [-14.6, 10.4, 2]], frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[12.54, 'blind']], 1: [[16.9, 'blind']] },
  plain: SIDES.map(([f]) => [f, 0, null, -0.8, G3, 0, 0x4a4642, 0.3]),
  panes: SIDES.flatMap(([f, len, n]) => [...up(N3, (k) => [[f, 0.7, len - 0.7, G3 + F3 * k + 1.1, G3 + F3 * k + 2.75, 0.06, BIG, OFFICE, n, k + 1]]), [f, 0.9, len - 3.4, 0.2, 3.1, 0.05, BIG, OFFICE, n - 3], [f, len - 2.7, len - 1.1, 0, 2.7, 0.05, DOOR]]),
  boxes: SIDES.flatMap(([f, len]) => [[f, -0.35, 0.45, G3 - 0.1, HIGH + 0.7, 0, 0.35, OCHRE], [f, len - 0.45, len + (f === 'E' ? 0 : 0.35), G3 - 0.1, HIGH + 0.7, 0, 0.35, OCHRE], [f, 0.45, len - 0.45, HIGH, HIGH + 0.7, 0, 0.35, OCHRE], [f, 0.45, len - 0.45, G3 - 0.1, G3 + 0.4, 0, 0.35, OCHRE], [f, 0, len, 3.6, 3.9, 0, 1.5, 0x6d675e], ...[0, len / 2 - 0.3, len - 0.5].map((u) => [f, u, u + 0.5, -0.8, G3, 0, 0.3, 0x8d877c])]),
  boards: [], pictures: {},
  glows: [['E', 6, 1.6, 4, 3.6, 2, 1.2]],
};
export const PORTRAITS = { '19_23': { 6194: college, 6195: market, 24826: frame } };
