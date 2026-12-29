// Εγνατία from Σβορώνου to Λέοντος Σοφού, north side, the row of hotels, measured on panoramas of Tuesday 11 August 2026 (mapillary 1681913576224356, 1742597443532337, 1592316232298177, 1043690668587757) and of 23 May 2026 (1245256257454139, 1686464025707951, 988425150464873, 1167952985462871).
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [-209, -735], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const down = (word, ink, col, w = 40, h = 230) => [w, h, (g) => { ground(g, w, h, ink), [...word].forEach((c, k) => c !== ' ' && says(g, c, w / 2, (h * (k + 0.7)) / (word.length + 0.4), w * 0.8, 'plain', Math.min(w * 0.75, (h / word.length) * 0.92), col)); }];
/** What is left on the glass of a shop that has closed: torn posters and tags nobody can read. */
const pasted = (g, w, h, seed, back = '#34383a') => { ground(g, w, h, back), (g.fillStyle = '#c9cac4'); for (let k = 0; k < 9; k++) g.fillRect(((k * 47 + seed * 31) % 84) * w * 0.01, 6 + ((k * 29 + seed * 13) % 62) * h * 0.01, w * 0.16, h * 0.24); (g.fillStyle = '#8d3a36'), g.fillRect(w * 0.62, h * 0.12, w * 0.13, h * 0.1), (g.fillStyle = '#4a6d80'), g.fillRect(w * 0.12, h * 0.6, w * 0.12, h * 0.12), (g.lineCap = 'round'); for (let k = 0; k < 7; k++) (g.strokeStyle = k % 3 ? '#dfe3e3' : '#26272a'), (g.lineWidth = 2 + (k % 2)), g.beginPath(), g.ellipse(w * (0.14 + 0.12 * k), h * (0.4 + (((k + seed) * 7) % 5) * 0.06), w * 0.05, h * (0.08 + 0.03 * (k % 3)), k, k, k + 4.4), g.stroke(); };

// ---- Hotel Aegeon: brown, every room with a balcony of its own between white uprights; the outlet below has closed
const G1 = 5.4, F1 = 3.75, N1 = 5, TOP1 = G1 + N1 * F1, L1 = 16.2, RUST = 0x7f6153;
const aegeon = {
  name: 'egnatia-svoronou-sofou-b-n aegeon', at: AT, seed: 1538, levels: N1 + 1, gf: G1, fh: F1, back: 0, first: 1, paint: RUST, worn: 0.1, slab: [0.45, 0x87695a], flats: { rail: 'bars', iron: 0x3a2f2b, cloth: false },
  ring: [[-19.6, -25.5, 2], [-17.7, -24.1, 0], [-22.5, -17.5, 1], [-35.4, -27.3, 0], [-19.9, -47.9, 1], [-9, -40.1, 2]], frames: { S: { wall: 2 }, N: { wall: 4 } }, storeys: { 2: [3.4, 6.6, 9.8, 13, 16.2].map((to) => [to, 'flats']), 4: [[13.4, 'blind']] },
  plain: [['S', 0, 3.5, -0.8, G1, 0, 0xb0a48c], ['S', 3.5, null, -0.8, G1, 0, 0x2a2a2c], ['N', 0, null, -0.8, G1, 0, 0x8f8a82, 0.4]],
  panes: [['S', 1.15, 3.15, 0, 2.75, 0.05, DOOR, CAFE], ...up(N1, (k) => [['N', 1, 12.4, G1 + F1 * k + 0.9, G1 + F1 * k + 2.4, 0.05, BIG, OFFICE, 5, k + 1]])],
  boxes: [
    ['S', -0.02, 1.05, -0.8, 5, 0, 0.35, 0xbdb196], ['S', 3.2, 3.6, -0.8, 5, 0, 0.35, 0xbdb196], ['S', 0, L1, 5, 5.45, 0, 1.3, 0xc9c5bc], ['S', 0.6, 3.6, 2.75, 3.15, 0, 1.1, 0x33291f],
    ...[0, 3.25, 6.45, 9.65, 12.85, 16.05].map((u) => ['S', u, u + 0.14, G1, TOP1, 0, 0.3, 0xe3ddd6]), ['S', -0.05, L1, TOP1, TOP1 + 0.9, 0, 0.7, 0x7a5042],
    ['S', 3.6, L1, 3.05, 4.9, 0, 0.35, 0x262628], ['S', 3.6, L1, 2.85, 3.05, 0, 0.38, 0xb0402f], ...[6.25, 9.1, 12.4].map((u) => ['S', u, u + 0.5, -0.8, 2.85, 0, 0.2, 0x47474a]), ['S', 15.6, L1, -0.8, 2.85, 0, 0.2, 0x47474a],
  ],
  rounds: [['S', 2.1, 0, 1.25, 3.15, 3.7, 0x2a241f, -90, 90, null, 6]],
  boards: [
    ['S', 0.65, 3.55, 2.77, 3.13, 1.12, 'hotel', 0.9], ['S', 3.65, 6.2, 0.05, 2.85, 0.05, 'paint'], ['S', 6.75, 9.1, 0.05, 2.85, 0.05, 'one'], ['S', 9.6, 12.4, 0.05, 2.85, 0.05, 'two'], ['S', 12.9, 15.6, 0.05, 2.85, 0.05, 'one'],
    ['S', 4.3, 8.5, 3.15, 4.8, 0.37, 'admiral', 0.12], ['S', 10.2, 14.4, 3.15, 4.8, 0.37, 'admiral', 0.12], ['S', 9.12, 9.58, 0.3, 2.7, 0.22, 'outlet', 0.05], ['S', 12.42, 12.88, 0.3, 2.7, 0.22, 'red', 0.05],
  ],
  pictures: {
    hotel: plate(250, 31, '#33291f', [['HOTEL AEGEON', 0.54, 'wide', 27, '#f3deb0']]), outlet: down('OUTLET', '#47474a', '#d9d9d6', 32, 170), red: [8, 8, (g, w, h) => ground(g, w, h, '#a8412f')],
    admiral: [290, 114, (g, w, h) => { ground(g, w, h, '#262628'), (g.strokeStyle = '#8f8f8c'), (g.lineWidth = 4), g.strokeRect(14, 26, 32, 22), g.beginPath(), g.moveTo(16, 20), g.quadraticCurveTo(30, 2, 44, 20), g.stroke(), says(g, 'Admiral', w * 0.58, h * 0.3, w * 0.7, 'plain', 47, '#8d8d8a'), says(g, 'OUTLET', w * 0.5, h * 0.76, w * 0.92, 'wide', 50, '#e4e4e0'); }],
    one: [120, 142, (g, w, h) => pasted(g, w, h, 1)], two: [130, 130, (g, w, h) => pasted(g, w, h, 4, '#55585a')],
    paint: [100, 110, (g, w, h) => { ground(g, w, h, '#a3302c'), (g.fillStyle = '#8fae3a'), g.beginPath(), g.moveTo(0, h * 0.5), g.quadraticCurveTo(w * 0.3, h * 0.2, w * 0.55, h * 0.45), g.quadraticCurveTo(w * 0.9, h * 0.3, w, h * 0.6), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#23301a'); for (const [x, y] of [[0.25, 0.6], [0.6, 0.66], [0.8, 0.82], [0.35, 0.85]]) g.beginPath(), g.arc(w * x, h * y, 8, 0, 7), g.fill(); }],
  },
  glows: [['S', 2.1, 1.6, 3, 1.6, 2, 1.8], ['S', 2.1, 4, 2, 1.6, 1.4, 1.2]],
};

// ---- the cream house of the thirties: white bays to the left and right, French windows with blue shutters
const G2 = 5.2, F2 = 3.8, N2 = 3, TOP2 = G2 + N2 * F2, L2 = 15.2, CREAM = 0xe6d9a8, WHITE = 0xeeebdf, AXES = [2.4, 6, 9.1, 12.8], DECKS = up(N2, (k) => AXES.map((u, n) => [u, G2 + F2 * k, n === 0 || n === 3 ? 0.55 : 0, k]));
const deco = {
  name: 'egnatia-svoronou-sofou-b-n deco', at: AT, seed: 21826, levels: N2 + 1, gf: G2, fh: F2, back: 0, first: 9, paint: CREAM, worn: 0.15,
  ring: [[-10.1, -8.7, 1], [-22.5, -17.5, 0], [-15.9, -27, 2], [-11, -31.1, 2], [-7.2, -36.4, 2], [2.3, -29.9, 2], [-1.5, -23.5, 2], [-4.5, -17.6, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[L2, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x8d867a, 0.3]],
  panes: [['S', 7.15, 8.45, 0, 2.9, 0.05, DOOR, OFFICE], ...DECKS.map(([u, y, o, k]) => ['S', u - 0.45, u + 0.45, y + 0.12, y + 2.6, o + 0.07, BIG, OFFICE, 2, k + 1]), ['S', 1, 3.85, 0.05, 2.75, 0.05, BIG, SMALL, 3], ['S', 4.95, 6.5, 0.05, 2.5, 0.05, DOOR, OFFICE], ['S', 9, 11, 0.3, 2.7, 0.05, BIG, SMALL, 2], ['S', 11.4, 14.7, 0.05, 2.6, 0.05, BIG, MARKET, 3]],
  boxes: [
    ['S', 7.15, 8.45, 2.9, 3.75, 0, 0.12, 0x3a3430], ...[[0.5, 4.3], [10.9, 14.7]].flatMap(([a, z]) => [['S', a, z, G2, TOP2 + 1, 0, 0.55, WHITE]]), ['S', 4.3, 10.9, TOP2, TOP2 + 0.5, -0.2, 0.2, WHITE], ...[6, 9.1].map((u) => ['S', u - 1.2, u + 1.2, TOP2 - 0.55, TOP2 - 0.3, 0, 1, WHITE]),
    ...DECKS.map(([u, y, o]) => ['S', u - 1, u + 1, y - 0.1, y + 0.1, o, o + 0.85, WHITE]), ['S', 0, L2, 3.75, 4.35, 0, 1.6, 0xd0cbbd], ['S', 8.6, 8.95, -0.8, 3.75, 0, 0.25, 0xd9d4c6], ['S', 0.1, 4, 2.8, 3.6, 0, 0.3, 0x26221f],
  ],
  rails: DECKS.map(([u, y, o]) => ['S', u - 1, u + 1, y + 0.1, 0.95, o + 0.8, 'ornate', 0x33373b]),
  boards: [
    ...DECKS.map(([u, y, o]) => ['S', u - 0.95, u + 0.95, y + 0.1, y + 2.7, o + 0.03, 'leaf']), ['S', 0.4, 3.9, 3.15, 3.55, 0.32, 'led', 1.4], ['S', 0.3, 0.95, 0.05, 2.8, 0.1, 'gold', 0.4], ['S', 3.9, 4.4, 0.05, 3.5, 0.1, 'gold', 0.4], ['S', 1, 1.95, 1.7, 2.7, 0.08, 'midas', 0.5], ['S', 2.9, 3.85, 0.8, 1.7, 0.08, 'midas', 0.5],
    ['S', 4.5, 6.95, 0, 3.2, 0.03, 'orange', 0.2], ['S', 4.85, 6.6, 2.55, 2.95, 0.06, 'lock', 0.6], ['S', 11.3, 14.8, 2.65, 3.15, 0.1, 'red', 0.3], ['S', 11.2, 12.7, 0, 0.75, 0.5, 'cloth'], ['S', 12.9, 14.8, 0, 0.6, 0.5, 'goods', 0.05], ['S', 9, 11, 2.75, 3.15, 0.08, 'dim'],
  ],
  pictures: {
    leaf: [76, 104, (g, w, h) => { ground(g, w, h, '#e9e5d4'), (g.fillStyle = '#8a97a6'), g.fillRect(2, 3, 21, h - 6), g.fillRect(w - 23, 3, 21, h - 6), (g.fillStyle = '#6d7a89'); for (let y = 6; y < h - 5; y += 5) g.fillRect(5, y, 15, 2), g.fillRect(w - 20, y, 15, 2); }],
    led: [260, 30, (g, w, h) => { ground(g, w, h, '#1b0a0a'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, h * 0.54, w * 0.92, 'tech', 25, '#ff3b32'); }], gold: down('ΑΓΟΡΑ ΧΡΥΣΟΥ', '#d8a92c', '#3a2a12', 34, 220),
    midas: [90, 90, (g, w, h) => { ground(g, w, h, '#211c16'), says(g, 'MIDAS', w / 2, h * 0.3, w * 0.86, 'didot', 27, '#e3b84a'), (g.fillStyle = '#c99a3a'); for (const [x, y] of [[0.28, 0.66], [0.5, 0.72], [0.72, 0.66]]) g.beginPath(), g.arc(w * x, h * y, 9, 0, 7), g.fill(); }],
    orange: [24, 32, (g, w, h) => ground(g, w, h, '#d9822b')], lock: plate(170, 39, '#d2562c', [['LOCK & LEAVE', 0.54, 'plain', 23, '#f6ebe0']]),
    red: [240, 34, (g, w, h) => { ground(g, w, h, '#e6e2d6'), (g.fillStyle = '#b8322e'); for (let k = 0; k < 8; k++) g.fillRect(46 + k * 19, 8, 13, 17); g.fillRect(6, 6, 24, 22), g.fillRect(w - 30, 6, 24, 22); }],
    cloth: [16, 10, (g, w, h) => ground(g, w, h, '#a8222a')], dim: [16, 8, (g, w, h) => ground(g, w, h, '#4b4640')],
    goods: [130, 42, (g, w, h) => { ground(g, w, h, '#57493c'); for (let k = 0; k < 26; k++) (g.fillStyle = ['#e2b43a', '#c9463c', '#e8e2d2', '#7f9a4a', '#d9803a'][k % 5]), g.beginPath(), g.arc(8 + ((k * 23) % 118), 10 + ((k * 11) % 24), 6, 0, 7), g.fill(); }],
  },
  glows: [['S', 2.4, 1.5, 3, 2.4, 2, 1.2], ['S', 5.7, 1.5, 2.4, 1.4, 1.8, 1.3], ['S', 12.6, 1.5, 3, 3, 2, 1.8]],
};

// ---- Hotel El Greco: long balconies of milky glass between slanting walls
const G3 = 6, F3 = 3.5, N3 = 6, TOP3 = G3 + N3 * F3, L3 = 16.45;
const greco = {
  name: 'egnatia-svoronou-sofou-b-n greco', at: AT, seed: 285, levels: N3 + 1, gf: G3, fh: F3, back: 0, first: 1, paint: 0x8f8a83, worn: 0.1, slab: [0.4, 0xb3a896], flats: { rail: 'glass', iron: 0xd3d8da, cloth: false },
  ring: [[3.4, 0.7, 1], [-10.1, -8.7, 0], [-1, -21.4, 2], [1.1, -19.9, 2], [5.4, -26.1, 2], [13.9, -20.2, 2], [9.2, -13.4, 2], [11.8, -11.5, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[L3, 'flats']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x26282c]],
  panes: [['S', 5, 9.3, 0.1, 3.9, 0.05, BIG, CAFE, 4], ['S', 10.1, 13.3, 0.1, 3.2, 0.05, BIG, SMALL, 1], ['S', 13.5, 15.6, 0.1, 3.2, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['S', 0, L3, 4.75, 6.05, 0, 2, 0x8b8c91], ['S', 0, L3, 4.6, 4.75, 0, 1.9, 0xb9b8b4], ['S', 4.5, 4.95, -0.8, 4.6, 0, 0.3, 0x34363b], ['S', 9.35, 9.95, -0.8, 4.6, 0, 0.3, 0x34363b], ['S', 15.7, L3, -0.8, 4.6, 0, 0.3, 0x55575c], ['S', 0, 0.3, -0.8, 4.6, 0, 0.3, 0x34363b], ['S', 9.95, 15.7, 3.3, 4.2, 0, 0.35, 0x232427], ['S', 6, 8.2, 2.35, 2.6, 0, 0.9, 0x9a7f4e],
    ...[3.25, 6.55, 9.8, 13.1].map((u) => ['S', u, u + 0.15, G3, TOP3, 0, 0.95, 0xa49c90]), ['S', 0, 0.2, G3, TOP3, 0, 0.6, 0xb3a896], ['S', 0, L3, TOP3, TOP3 + 0.5, -0.3, 1.5, 0xb3a896], ['S', 5.3, 5.75, 0, 0.6, 0.6, 1.05, 0x3a3b3e], ['S', 8.6, 9.05, 0, 0.6, 0.6, 1.05, 0x3a3b3e],
  ],
  rounds: [['S', 7.1, 0.35, 0.85, 0, 2.35, 0x6a5a40, -90, 90, BIG, 3, CAFE], ...[5.52, 8.82].map((u) => ['S', u, 0.83, 0.3, 1, 1.55, 0x3f6238])],
  boards: [['S', 1.2, 15.6, 4.8, 6, 2.03, 'greco', 0.45], ['S', 0.3, 4.5, 0, 4.6, 0.05, 'garage', 0.03], ['S', 10, 15.65, 3.35, 4.15, 0.37, 'optika', 0.5], ['S', 10.1, 13.3, 0.1, 3.2, 0.08, 'white', 0.2]],
  pictures: {
    greco: [620, 52, (g, w, h) => { ground(g, w, h, '#8b8c91'), says(g, 'Hotel   El   Greco', w / 2 + 2, h * 0.54 + 2, w * 0.96, 'lady', 47, '#33343a'), says(g, 'Hotel   El   Greco', w / 2, h * 0.52, w * 0.96, 'lady', 47, '#f6f6f4'); }],
    garage: [110, 120, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#0c0d0f'), f.addColorStop(1, '#25272a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'P', 26, h * 0.55, 20, 'plain', 21, '#a9acb0'), (g.fillStyle = '#3a3d42'), g.fillRect(w * 0.6, h * 0.62, 34, 3); }],
    optika: [400, 57, (g, w, h) => { ground(g, w, h, '#232427'), says(g, 'οπτικα', w * 0.66, h * 0.36, w * 0.32, 'round', 31, '#eef0ee'), (g.fillStyle = '#4fa83a'), g.fillRect(w * 0.32, h * 0.7, w * 0.64, 12), (g.strokeStyle = '#4fa83a'), (g.lineWidth = 6), g.strokeRect(20, 18, 34, 22), g.strokeRect(66, 18, 34, 22), g.beginPath(), g.moveTo(54, 24), g.lineTo(66, 24), g.stroke(); }],
    white: [90, 87, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b9c0bd'), f.addColorStop(1, '#8f9996'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(80,90,88,.4)'); for (let y = 6; y < h; y += 7) g.fillRect(0, y, w, 1); }],
  },
  glows: [['S', 7.1, 1.8, 4, 2.4, 2.2, 2], ['S', 13, 1.6, 2.6, 2.4, 2, 1]],
};

// ---- Olympic: a white grid of balconies over the long banner and the sock shop
const G4 = 6.9, F4 = 3.55, N4 = 5, TOP4 = G4 + N4 * F4, L4 = 13.73, SNOW = 0xe9e6e1;
const gate = entrance('S', 1.3, 3.3, 2.7, { wood: 0x24262a, light: 0.5, jamb: 0x4b4e53, glass: 0.1 });
const olympic = {
  name: 'egnatia-svoronou-sofou-b-n olympic', at: AT, seed: 32612, levels: N4 + 1, gf: G4, fh: F4, back: 0, first: 1, paint: 0xe0d8c9, worn: 0.05, slab: [0.35, SNOW], flats: { rail: 'bars', iron: 0xf0efec, cloth: false },
  ring: [[11.8, -11.5, 2], [13.3, -10.4, 2], [16.2, -14.6, 2], [24.5, -8.9, 2], [20.2, -2.9, 2], [21.8, -1.8, 0], [14.7, 8.5, 1], [3.4, 0.7, 0]], frames: { S: { wall: 6 } }, storeys: { 6: [[L4, 'flats']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0x3a3c3f]],
  panes: [...gate.panes, ['S', 4.4, 7.4, 0.35, 2.6, 0.05, BIG, CLOTHES, 2], ['S', 7.6, 9.4, 0, 2.6, 0.05, BIG, CLOTHES, 2], ['S', 9.6, 12.4, 0.35, 2.6, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...gate.boxes, ['S', 0, L4, 3.65, 3.95, 0, 1.5, 0xc9c5bc], ['S', 0, L4, 6.65, G4 + 0.1, 0, 0.8, SNOW], ['S', 0, 0.9, -0.8, 3.65, 0, 0.12, 0x5a5d60], ['S', 3.6, 4.2, -0.8, 3.65, 0, 0.15, 0x5a5d60], ['S', 12.6, L4, -0.8, 3.65, 0, 0.15, 0x5a5d60],
    ...[0, 3.35, 6.7, 10.05, 13.4].map((u) => ['S', u, u + 0.33, G4, TOP4, 0, 1.25, SNOW]), ['S', 0, L4, TOP4 - 0.1, TOP4 + 0.9, -0.3, 1.3, SNOW],
  ],
  cloths: [['S', 4.1, 12.6, 3.6, 1.3, 1, 0xe3dfd4]],
  boards: [['S', 0.05, 13.65, 4, 6.6, 0.12, 'banner', 0.12], ['S', 6.1, 10.7, 2.72, 3.4, 0, 'stop', 0.35, 0, 'cloth']],
  pictures: {
    banner: [560, 107, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#8d9696'), f.addColorStop(1, '#a3aca9'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#7c8786'), g.beginPath(), g.moveTo(w * 0.35, 0), g.lineTo(w * 0.72, 0), g.lineTo(w * 0.5, h), g.lineTo(w * 0.3, h), g.fill(), says(g, 'The', 26, 16, 40, 'slab', 13, '#eef0ee', 400), says(g, 'Oscar', 42, 39, 70, 'slab', 23, '#eef0ee', 400), says(g, 'Olympic Hotel', 78, 66, 140, 'slab', 23, '#eef0ee', 400), says(g, 'since', w * 0.57, 52, 50, 'round', 16, '#c0cc3f'), (g.fillStyle = '#d8453f'), g.fillRect(w * 0.62, 34, w * 0.32, 44), (g.beginPath(), g.arc(w * 0.78, 56, 33, 0, 7), g.fill()), (g.fillStyle = '#c0cc3f'), g.beginPath(), g.arc(w * 0.78, 56, 24, 0, 7), g.fill(), says(g, '10', w * 0.78, 57, 34, 'fat', 27, '#d8453f'), says(g, 'STOP', w * 0.68, 57, 58, 'fat', 24, '#f1d23c'), says(g, 'SHOP', w * 0.89, 57, 52, 'fat', 24, '#f1d23c'); }],
    stop: [300, 44, (g, w, h) => { ground(g, w, h, '#e3dfd4'), (g.fillStyle = '#e8803a'), g.fillRect(8, 9, w - 16, 27), (g.fillStyle = '#a9bf3a'), g.beginPath(), g.arc(w / 2, 22, 21, 0, 7), g.fill(), says(g, '10', w / 2, 23, 30, 'fat', 24, '#d8453f'), says(g, 'STOP', w * 0.24, 23, 90, 'fat', 25, '#4a2f3c'), says(g, 'SHOP', w * 0.77, 23, 90, 'fat', 25, '#4a2f3c'); }],
  },
  glows: [['S', 2.3, 1.7, 2.8, 1.8, 1.8, 1.6], ['S', 8.4, 1.5, 3.4, 4.6, 2, 1.9]],
};
export const PORTRAITS = { '20_23': { 1538: aegeon, 21826: deco, 285: greco }, '20_24': { 32612: olympic } };
