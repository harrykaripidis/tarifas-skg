// Αχαρνών with Ηπείρου, measured on panoramas of April 2022 (Mapillary 118153977511645, 144423861427537, 282578214078002, 297014419259549, 3158581464398653, 379217474100797, 638586777523550, 724547642011000, 943507836333559, 520734399584603, 3049788701951706, 326381559412148).
// Their places are metres off, so the fronts were scaled to the walls of the map. Phone numbers, faces and the name of the drama school's founder are left out of the signs.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-699, -1673];
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A tag that says nothing: fat loops with an outline, over whatever is there. */
const tag = (g, w, h, seed, fill, line) => {
  const r = dice(seed), n = 5; g.lineCap = g.lineJoin = 'round';
  for (const [col, wide] of [[line, h * 0.17], [fill, h * 0.1]]) {
    const q = dice(seed); g.strokeStyle = col, g.lineWidth = wide, g.beginPath();
    for (let k = 0; k < n; k++) { const x = w * (0.16 + (0.68 * k) / (n - 1)), y = h * (0.55 + 0.1 * (q() - 0.5)), a = h * (0.1 + 0.1 * q()); g.moveTo(x - a, y + a), g.quadraticCurveTo(x - a * 1.3 * q(), y - a * 2.2, x + a * 0.5, y - a * 0.6), g.quadraticCurveTo(x + a * 1.6, y + a * 0.8, x - a * 0.2, y + a * 1.3); }
    g.stroke();
  }
  g.strokeStyle = line, g.lineWidth = 2; for (let k = 0; k < 4; k++) { const x = w * (0.1 + 0.75 * r()), y = h * (0.78 + 0.12 * r()); g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + 12, y - 16, x + 18, y + 14, x + 34 * r() + 14, y - 6), g.stroke(); }
};
const shutter = (back, dark, ...tags) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = dark); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); for (const [seed, fill, line] of tags) tag(g, w, h, seed, fill, line); };
/** Shelves full of small boxes behind glass, as in the windows of the bazaars and phone shops here. */
const shelves = (seed, rows, cols, back = '#23262a', cloth) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let k = 0; k < rows; k++) { const y = ((k + 1) * h) / rows - 4, high = (h / rows) * 0.8; (g.fillStyle = '#8d9396'), g.fillRect(0, y, w, 3); for (let x = 3; x < w - 6; ) { const d = 7 + 15 * r(), t = high * (0.45 + 0.55 * r()); (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(x, y - t, d, t), (g.fillStyle = 'rgba(20,24,30,.55)'), g.fillRect(x + d * 0.25, y - t * 0.7, d * 0.5, t * 0.4), (x += d + 2 + 3 * r()); } }
  if (cloth) for (let k = 0; k < 5; k++) { const x = w * (0.08 + 0.19 * k); (g.fillStyle = cloth[k % cloth.length]), g.beginPath(), g.moveTo(x, h * 0.05), g.lineTo(x + w * 0.1, h * 0.05), g.lineTo(x + w * 0.13, h * (0.5 + 0.2 * r())), g.lineTo(x - w * 0.02, h * (0.5 + 0.15 * r())), g.fill(); }
  (g.fillStyle = 'rgba(225,240,245,.12)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.58, 0), g.lineTo(w * 0.31, h), g.fill();
};
const BOXES = ['#e8e9e6', '#d9dcdf', '#f4f4f0', '#a9bccb', '#4a4f55', '#c9ced2', '#dcd8cf', '#b9bfc2', '#a8635a', '#cfd6d8'];
/** Bottles before a yellow ground, as on the signs of the grocer. */
const bottles = (g, x, y, wide, high, n) => range(n).forEach((k) => { const a = x + ((k + 0.5) * wide) / n, d = (wide / n) * 0.3; (g.fillStyle = ['#7a1f1c', '#2f5a34', '#c98a22', '#e9e4d2', '#4a2b1b', '#a83226'][k % 6]), g.fillRect(a - d, y + high * 0.35, d * 2, high * 0.65), g.fillRect(a - d * 0.4, y, d * 0.8, high * 0.4), (g.fillStyle = '#efe6c8'), g.fillRect(a - d, y + high * 0.55, d * 2, high * 0.2); });

/* The old house with the round corner */
const CREAM = 0xdcc9a4, TRIM = 0xe6ddca, IRON = 0x2b2c2d, R = 2.2, Q = R * Math.SQRT1_2;
const leaves = (g, a, t, b, h) => { (g.fillStyle = '#2c3532'), g.fillRect(a, t, b, h); for (const s of [0, 1]) { const x = a + s * b * 0.5 + 3; (g.fillStyle = '#4a5752'), g.fillRect(x, t + 4, b * 0.5 - 6, h - 6), (g.fillStyle = '#2f3a37'); for (let y = t + 10; y < t + h - 8; y += 6) g.fillRect(x + 4, y, b * 0.5 - 14, 2.5); } };
const door = (g, w, h) => { ground(g, w, h, '#e6ddca'), leaves(g, w * 0.13, h * 0.08, w * 0.74, h); };
/** Three windows under one arch on the first floor, under a straight band on the second, with lozenges below them. */
const three = (arch) => (g, w, h) => {
  ground(g, w, h, arch ? '#d6c39f' : '#d9cdb4');
  if (arch) (g.fillStyle = '#e6ddca'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.42), g.quadraticCurveTo(w * 0.04, 0, w * 0.5, 0), g.quadraticCurveTo(w * 0.96, 0, w, h * 0.42), g.lineTo(w, h), g.fill();
  g.save(), g.beginPath(); if (arch) g.moveTo(w * 0.06, h * 0.76), g.lineTo(w * 0.06, h * 0.42), g.quadraticCurveTo(w * 0.1, h * 0.05, w * 0.5, h * 0.05), g.quadraticCurveTo(w * 0.9, h * 0.05, w * 0.94, h * 0.42), g.lineTo(w * 0.94, h * 0.76); else g.rect(0, h * 0.04, w, h * 0.7); g.clip();
  leaves(g, w * 0.06, h * 0.04, w * 0.21, h * 0.72), leaves(g, w * 0.36, h * 0.04, w * 0.28, h * 0.72), leaves(g, w * 0.73, h * 0.04, w * 0.21, h * 0.72), g.restore(), g.beginPath();
  g.strokeStyle = '#b3a688', g.lineWidth = 3; for (const x of [0.17, 0.5, 0.83]) g.moveTo(w * x, h * 0.81), g.lineTo(w * x + h * 0.08, h * 0.89), g.lineTo(w * x, h * 0.97), g.lineTo(w * x - h * 0.08, h * 0.89), g.closePath(); g.stroke();
};
const flutes = (g, w, h) => { ground(g, w, h, '#e6ddca'), (g.fillStyle = '#b9ad93'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.12 + 0.18 * k), h * 0.03, w * 0.06, h * 0.94); };
/** The red and white cloth of the grill, with its name written over it. */
const thomas = (g, x, y, d) => {
  g.save(), g.beginPath(), g.moveTo(x - d, y - d * 0.35), g.lineTo(x + d, y - d * 0.35), g.lineTo(x, y + d * 0.62), g.closePath(), g.clip(), ground(g, 2000, 400, '#f1ece4'), (g.fillStyle = '#c93a34');
  for (let a = -6; a < 7; a++) for (let c = -6; c < 7; c++) if ((a + c) % 2 === 0) g.beginPath(), g.moveTo(x + (a + c) * d * 0.09, y + (a - c) * d * 0.08), g.lineTo(x + (a + c + 1) * d * 0.09, y + (a - c + 1) * d * 0.08), g.lineTo(x + (a + c + 2) * d * 0.09, y + (a - c) * d * 0.08), g.lineTo(x + (a + c + 1) * d * 0.09, y + (a - c - 1) * d * 0.08), g.fill();
  g.restore(), says(g, 'Θωμάς', x + 1.5, y - d * 0.3 + 1.5, d * 2, 'brush', d * 0.62, '#191516'), says(g, 'Θωμάς', x, y - d * 0.3, d * 2, 'brush', d * 0.62, '#f6efe9');
};
const grill = (g, w, h) => { ground(g, w, h, '#1d191a'), g.save(), g.lineJoin = 'round', g.lineWidth = 7, g.strokeStyle = '#f2ebe4', g.textAlign = 'center', g.textBaseline = 'middle'; says(g, 'Ψητοπωλείο', w / 2, h * 0.42, w * 0.8, 'brush', h * 0.52, '#f2ebe4'), g.strokeText('Ψητοπωλείο', w / 2, h * 0.42, w * 0.8), says(g, 'Ψητοπωλείο', w / 2, h * 0.42, w * 0.8, 'brush', h * 0.52, '#c3303c'), g.restore(), says(g, 'Delivery', w / 2, h * 0.82, w * 0.4, 'plain', h * 0.17, '#efe9e4'); };
/** A shop front of green wood: panes above the sign, doors below. */
const leaf = (n) => (g, w, h) => {
  ground(g, w, h, '#4b6a45'); const d = w / n, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59635f'), f.addColorStop(0.5, '#262a29'), f.addColorStop(1, '#40443f');
  for (let k = 0; k < n; k++) for (const [t, b] of [[0.04, 0.2], [0.24, 0.74]]) (g.fillStyle = f), g.fillRect(k * d + 7, h * t, d - 14, h * (b - t)), (g.fillStyle = 'rgba(235,235,220,.2)'), g.fillRect(k * d + 12, h * t, d * 0.2, h * (b - t));
  (g.fillStyle = '#3b5637'); for (let k = 0; k < n; k++) g.fillRect(k * d + 12, h * 0.79, d - 24, h * 0.15);
};
const above = (g, w, h) => { ground(g, w, h, '#4b6a45'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#3a403d' : '#2c312f'), g.fillRect((k * w) / 4 + 5, h * 0.12, w / 4 - 10, h * 0.76); };
const plates = (g, w, h) => { ground(g, w, h, '#e2dccd'); for (let k = 0; k < 7; k++) { (g.fillStyle = ['#efe9df', '#f3e3dc', '#ece7dc'][k % 3]), g.fillRect(4, h * (0.01 + k * 0.142), w - 8, h * 0.13); says(g, k < 2 ? 'ΠΡΟΒΑ' : 'ΘΕΑΤΡΟ', w / 2, h * (0.05 + k * 0.142), w * 0.8, 'didot', 17, k % 2 ? '#a5423f' : '#4c4560'); (g.fillStyle = '#a99fa0'), g.fillRect(12, h * (0.09 + k * 0.142), w - 24, 3), g.fillRect(18, h * (0.11 + k * 0.142), w - 36, 3); } };
const DOORS = { E: [[1.45, 4.45, 3.0], [10.0, 13.3, 11.75]], N: [[0.5, 3.9, 1.9], [9.9, 12.3, 11.1]] }, PILES = { E: [0.35, 5.0, 9.35, 13.35], N: [0.15, 4.2, 8.75, 12.6, 15.95] };
const both = (of, f) => Object.entries(of).flatMap(([s, l]) => l.flatMap((v) => f(s, v)));
const old = {
  name: 'acharnon-ipeirou old', at: AT, seed: 24486, levels: 3, gf: 5.2, fh: 4.7, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[-29.6, 3.3, 1], [-12.9, 4.1, 1], [-12.9 + Q, 4.1 + R - Q, 1], [-12.9 + R, 4.1 + R, 1], [-11.7, 20.4, 2], [-30.6, 20, 0]],
  frames: { N: { wall: 0 }, E: { wall: 3 } },
  storeys: { 0: [[16.72, 'blind']], 1: [[1.68, 'blind']], 2: [[1.68, 'blind']], 3: [[14.13, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0xdfceaa], ['E', 0, null, -0.8, 5.2, 0, 0xdfceaa]],
  rounds: [['N', 0, -R, R + 0.02, -0.8, 14.6, 0xdfceaa, -90, 0, null, 4]],
  panes: [['N', 10.25, 11.95, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...[['N', 0, 16.72], ['E', 0, 14.13]].flatMap(([s, a, z]) => [[s, a, z, 5.05, 5.3, 0, 0.16, TRIM], [s, a, z, 14.25, 14.6, 0, 0.75, TRIM], [s, a, z, 14.6, 15.15, 0, 0.3, CREAM], [s, a, z, -0.8, 0.35, 0, 0.07, 0xcfc5b0]]),
    ...both(PILES, (s, u) => [[s, u - 0.02, u + 0.66, 15.15, 15.75, 0, 0.36, TRIM]]),
    // the slabs of the balconies of one door, on two floors
    ...['E', 'N'].flatMap((s) => { const [a, z] = DOORS[s][s === 'E' ? 0 : 1]; return [5.3, 10].flatMap((y, k) => [[s, a - 0.1 + k * 0.4, z + 0.1 - k * 0.4, y, y + 0.22, 0, 0.95 - 0.25 * k, TRIM], [s, a + 0.5, z - 0.5, y - 0.3, y, 0, 0.55, TRIM]]); }),
    ['N', 9.75, 10.25, -0.6, 3.1, 0, 0.18, 0xa7a295], ['N', 11.95, 12.45, -0.6, 3.1, 0, 0.18, 0xa7a295], ['N', 9.75, 12.45, 3.1, 3.5, 0, 0.22, 0xa7a295],
    ['N', 12.72, 12.86, 2.7, 4.3, 0.1, 0.85, 0x1b1b1d],
  ],
  sweeps: [],
  rails: [...['E', 'N'].flatMap((s) => { const [a, z] = DOORS[s][s === 'E' ? 0 : 1]; return [[s, a - 0.05, z + 0.05, 5.52, 0.95, 0.9, 'ornate', IRON], [s, a + 0.35, z - 0.35, 10.22, 0.95, 0.65, 'ornate', IRON]]; })],
  cloths: [['E', 1.2, 4.95, 3.05, 1.1, 0.55, 0x4c7f6a]],
  boards: [
    ...both(DOORS, (s, [, , u]) => [[s, u - 0.8, u + 0.8, 5.54, 9.05, 0.05, 'door'], [s, u - 0.75, u + 0.75, 10.24, 13.6, 0.05, 'door']]),
    ['E', 5.75, 9.25, 5.6, 9.1, 0.05, 'arch'], ['E', 6, 9, 10.2, 13.7, 0.05, 'band'], ['N', 5.1, 8.5, 5.6, 9.1, 0.05, 'arch'], ['N', 5.3, 8.3, 10.2, 13.7, 0.05, 'band'],
    ['N', 13.9, 15.1, 5.9, 8.8, 0.05, 'door'], ['N', 13.9, 15.1, 10.6, 13.4, 0.05, 'door'],
    ...both(PILES, (s, u) => [[s, u, u + 0.62, 5.35, 14.2, 0.06, 'flutes']]),
    ['E', 1.3, 4.9, 3.25, 4.02, 0.12, 'miyaji', 0.35], ['E', 1.3, 4.9, 4.02, 4.95, 0.05, 'above', 0.05], ['E', 1.3, 4.9, 0, 3.2, 0.05, 'leaf', 0.12],
    ['E', 5.75, 9.2, 3.1, 4.02, 0.12, 'grill', 0.3], ['E', 5.75, 9.2, 4.02, 4.95, 0.05, 'above', 0.05], ['E', 5.75, 9.2, 0, 3.1, 0.05, 'leaf', 0.12],
    ['E', 10, 13.3, 3.1, 4.02, 0.12, 'thomas', 0.3], ['E', 10, 13.3, 4.02, 4.95, 0.05, 'above', 0.05], ['E', 10, 13.3, 0, 3.1, 0.05, 'inside', 0.25],
    ['N', 0.6, 4, 3.1, 4.02, 0.12, 'grill', 0.3], ['N', 0.6, 4, 4.02, 4.95, 0.05, 'above', 0.05], ['N', 0.6, 4, 0, 3.1, 0.05, 'leaf', 0.12],
    ['N', 5.6, 7.9, 3.1, 4.02, 0.12, 'thomasN', 0.3], ['N', 5.6, 7.9, 4.02, 4.95, 0.05, 'above', 0.05], ['N', 5.6, 7.9, 0, 3.1, 0.05, 'leaf', 0.12],
    ['N', 8.3, 9.4, 0.2, 4.7, 0.05, 'plates'], ['N', 10.25, 11.95, 2.72, 3.08, 0.05, 'fan'],
    ['N', 12.95, 16.3, 3.1, 3.9, 0.12, 'burger', 0.2], ['N', 12.95, 16.3, 3.9, 4.95, 0.05, 'above'], ['N', 12.95, 16.3, 0, 3.1, 0.05, 'teal'],
  ],
  pictures: {
    door: [90, 200, door], arch: [220, 220, three(true)], band: [200, 220, three(false)], flutes: [40, 420, flutes], plates: [100, 380, plates],
    leaf: [300, 270, leaf(3)], above: [260, 80, above], grill: [360, 98, grill], thomas: [350, 98, (g, w, h) => { ground(g, w, h, '#1d191a'), thomas(g, w / 2, h * 0.5, h * 0.62); }], thomasN: [240, 98, (g, w, h) => { ground(g, w, h, '#1d191a'), thomas(g, w / 2, h * 0.5, h * 0.62); }],
    // the grill stands open to the street
    inside: [300, 270, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a2f28'), f.addColorStop(1, '#17120f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#ffe9bd'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.1 + 0.15 * k), h * 0.2, 22, 4); (g.fillStyle = '#7d2f2a'), g.fillRect(w * 0.3, h * 0.55, w * 0.62, h * 0.33), (g.fillStyle = '#b9b6ae'), g.fillRect(w * 0.3, h * 0.52, w * 0.62, 8), (g.fillStyle = '#4b6a45'); for (const x of [0, 0.31, 0.97]) g.fillRect(w * x, 0, w * 0.035, h); g.fillRect(0, 0, w, h * 0.03), g.fillRect(0, h * 0.13, w, h * 0.03); }],
    miyaji: [380, 82, (g, w, h) => { ground(g, w, h, '#1f6a3a'), says(g, 'Miyaji', w * 0.17, h * 0.42, w * 0.3, 'brush', 34, '#f3efe2'), says(g, 'RESTAURANT', w * 0.63, h * 0.36, w * 0.6, 'plain', 38, '#e9d24a'), says(g, 'BANGLADESHI & INDIAN FOOD', w * 0.58, h * 0.8, w * 0.62, 'plain', 15, '#f3efe2'); for (const [x, c] of [[0.35, '#c96a2c'], [0.93, '#b5372a']]) (g.fillStyle = '#ece6d8'), g.beginPath(), g.arc(w * x, h * 0.6, 15, 0, 7), g.fill(), (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.6, 10, 0, 7), g.fill(); }],
    burger: [330, 80, (g, w, h) => { ground(g, w, h, '#1c1b1c'), (g.fillStyle = '#e8e3da'), g.beginPath(), g.arc(w * 0.12, h * 0.5, 24, 0, 7), g.fill(), (g.fillStyle = '#1c1b1c'), g.fillRect(w * 0.06, h * 0.46, w * 0.12, 5), says(g, 'GREAT', w * 0.42, h * 0.52, w * 0.36, 'plain', 38, '#e8e3da'), says(g, 'BURGER', w * 0.76, h * 0.52, w * 0.3, 'plain', 24, '#e8e3da'); }],
    teal: [330, 300, shutter('#3f9c8c', '#2b776a', [31, '#c9564f', '#e8e4da'], [47, '#d8d3c6', '#5b2b33'])],
    fan: [120, 32, (g, w, h) => { ground(g, w, h, '#a7a295'), (g.fillStyle = '#26282a'), g.beginPath(), g.ellipse(w / 2, h, w * 0.48, h * 0.95, 0, Math.PI, 0), g.fill(), (g.strokeStyle = '#8d8a80'), (g.lineWidth = 2); for (let k = 1; k < 5; k++) g.beginPath(), g.moveTo(w / 2, h), g.lineTo(w / 2 - Math.cos((k * Math.PI) / 5) * w * 0.48, h - Math.sin((k * Math.PI) / 5) * h), g.stroke(); }],
  },
  // bushes in pots and motorcycles stand between the restaurant and the road
  street: [['clear', 'E', 2.5, 5.8, 3, 'tree'], ['clear', 'E', 12, 5.8, 3, 'tree'], ['clear', 'N', 10, 2, 9, 'tree'], ['mulberry', 'E', 9.4, 2.6, 0.8], ['mulberry', 'N', 16.8, 1.8, 1], ['mulberry', 'N', 20.2, 1.8, 1.1],
    ['bush', 'E', 2.2, 1.9, 0.6], ['bush', 'E', 3.2, 1.9, 0.6], ['bush', 'E', 4.2, 1.9, 0.6], ['scooter', 'E', 1.2, 4], ['scooter', 'E', 3, 4], ['scooter', 'E', 4.6, 4], ['scooter', 'E', 6.8, 4], ...[1, 2.6, 4.2, 5.8, 7.4].map((u) => ['bollard', 'N', u, 2])],
  glows: [['E', 11.6, 1.4, 3.2, 2.4, 1.8, 1.1], ['E', 3, 1.4, 2.6, 1.8, 2, 1.2], ['N', 2.3, 1.3, 2.8, 2.2, 1.7, 1.1]],
};
// The round corner: its balconies go on from the first bay of either front, and the signs of the theatre are bent as the wall is
{
  const bow = (o, n = 6) => range(n + 1).map((k) => { const t = (-90 + (90 * k) / n) * (Math.PI / 180); return [(R + o) * Math.sin(t), (R + o) * Math.cos(t) - R]; });
  const facet = (k, n) => { const t0 = (-90 + (90 * k) / n) * (Math.PI / 180), t1 = (-90 + (90 * (k + 1)) / n) * (Math.PI / 180); return [t0, t1].map((t) => [(R + 0.06) * Math.sin(t), (R + 0.06) * Math.cos(t) - R]); };
  for (const k of [0, 1, 2, 3]) { const [a, z] = facet(k, 4); old.frames[`c${k}`] = { wall: 0, from: a, to: z }; }
  for (const [y, o, h] of [[5.05, 0.16, 0.25], [14.25, 0.75, 0.35], [14.6, 0.3, 0.55], [-0.8, 0.07, 1.15]]) old.rounds.push(['N', 0, -R, R + o, y, y + h, y === 14.6 ? CREAM : y < 0 ? 0xcfc5b0 : TRIM, -90, 0]);
  for (const y of [5.3, 10]) {
    old.rounds.push(['N', 0, -R, R + 1, y, y + 0.22, TRIM, -90, 0]), old.rounds.push(['N', 0, -R, R + 0.55, y - 0.3, y, TRIM, -90, 0]);
    old.boxes.push(['N', 0, 3.7, y, y + 0.22, 0, 1, TRIM], ['E', 10.3, 14.13, y, y + 0.22, 0, 1, TRIM]);
    old.rails.push(['N', 0, 3.65, y + 0.22, 0.95, 0.95, 'ornate', IRON], ['E', 10.35, 14.13, y + 0.22, 0.95, 0.95, 'ornate', IRON]);
    const p = bow(0.95, 4); range(4).forEach((k) => { old.frames[`b${k}`] = { wall: 0, from: p[k], to: p[k + 1] }; old.rails.push([`b${k}`, 0, null, y + 0.22, 0.95, 0, 'ornate', IRON]); });
  }
  const cut = (k, draw) => (g, w, h) => { g.save(), g.translate(-k * w, 0), draw(g, 4 * w, h), g.restore(); };
  const PROVA = (g, w, h) => { ground(g, w, h, '#cfc6cf'), (g.strokeStyle = '#7d5a78'), (g.lineWidth = 8), g.strokeRect(10, 10, w - 20, h - 20), says(g, 'ΘΕΑΤΡΟ', w / 2, h * 0.24, w * 0.4, 'didot', 24, '#7a3e55'), says(g, 'ΠΡΟΒΑ', w / 2, h * 0.62, w * 0.86, 'slab', 80, '#6b3a5c'); };
  const SCHOOL = (g, w, h) => { ground(g, w, h, '#cfc8bb'), (g.strokeStyle = '#8d8578'), (g.lineWidth = 4), g.strokeRect(6, 6, w - 12, h - 12), says(g, 'ΑΝΩΤΕΡΗ ΣΧΟΛΗ', w / 2, h * 0.27, w * 0.8, 'slab', 32, '#3f3b3c'), says(g, 'ΔΡΑΜΑΤΙΚΗΣ', w / 2, h * 0.52, w * 0.8, 'slab', 32, '#3f3b3c'), says(g, 'ΤΕΧΝΗΣ', w / 2, h * 0.77, w * 0.8, 'slab', 32, '#3f3b3c'); };
  range(4).forEach((k) => { old.boards.push([`c${k}`, 0, 0.88, 11.9, 13.4, 0, `prova${k}`], [`c${k}`, 0, 0.88, 7.4, 8.9, 0, `school${k}`]); old.pictures[`prova${k}`] = [84, 144, cut(k, PROVA)], old.pictures[`school${k}`] = [84, 144, cut(k, SCHOOL)]; });
}

/* The white flats across Ηπείρου, with the phone shop on the corner */
const WHITE = 0xf1ebe0, MARBLE = 0xcfc6b8;
const phones = (n) => (g, w, h) => { ground(g, w, h, '#dfe3e0'), says(g, 'J&B', w * 0.2, h * 0.52, w * 0.3, 'round', h * 0.55, '#c23a52'); for (let k = 0; k < n; k++) { const x = w * (0.42 + (0.52 * k) / n); (g.fillStyle = ['#b9a7c9', '#8fb8b4', '#d6b3c0', '#5f6d86'][k % 4]), g.fillRect(x, h * 0.2, h * 0.32, h * 0.55), (g.fillStyle = '#f2f2ee'), g.fillRect(x + 4, h * 0.28, h * 0.32 - 8, h * 0.35); } (g.fillStyle = '#c0405a'), g.fillRect(0, h * 0.86, w, h * 0.08); };
const strip = (g, w, h) => { ground(g, w, h, '#2a93b0'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#e8f1f0', '#c23a52', '#1d4f7a'][k % 3]), g.fillRect(w * (0.03 + 0.14 * k), h * 0.2, w * 0.1, h * 0.6); };
const flats = {
  name: 'acharnon-ipeirou white', at: AT, seed: 19677, levels: 6, gf: 4.7, fh: 3.1, back: 0, first: 1, paint: WHITE, slab: [0.22, 0xe4ddd0], flats: { rail: 'bars', iron: 0x8c9089, cloth: 0x2f7f69 }, worn: 0.15,
  ring: [[-29.6, -31.5, 2], [-11.5, -30.7, 1], [-12.5, -5.6, 1], [-30.6, -6.3, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[3.6, 'blind'], [21.6, 'flats', { deep: 1.3 }], [25.12, 'blind']], 2: [[2.7, 'blind'], [13.9, 'flats', { deep: 1.2 }], [18.11, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, MARBLE], ['S', 0, null, -0.8, 4.7, 0, 0xddd2bd]],
  panes: [...range(5).flatMap((k) => { const y = 4.7 + 3.1 * k; return [['E', 0.5, 3.3, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['E', 21.9, 24.8, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['S', 14.6, 17.4, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['S', 0.2, 2.6, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1]]; }), ['E', 14.4, 17, 0.1, 2.9, 0.04, BIG, CLOTHES]],
  boxes: [
    ['E', 0, 25.12, 20.2, 20.42, 0, 0.55, WHITE], ['S', 0, 18.11, 20.2, 20.42, 0, 0.55, WHITE],
    ['E', 13.9, 14.35, -0.6, 3.45, 0, 0.1, 0x8f2230], ['E', 17.05, 17.4, -0.6, 3.45, 0, 0.1, 0x8f2230], ['E', 14.35, 17.05, 2.95, 3.6, 0, 0.12, 0x8f2230],
    ...[[0, 0.35], [6.9, 7.3], [10.1, 10.45], [13.5, 13.8], [17.85, 18.11]].map(([a, z]) => ['S', a, z, -0.6, 3.6, 0, 0.12, 0xd8cdb8]),
    ['S', 6.95, 7.7, 3.7, 4.35, 0.1, 0.5, 0xe6e6e0], ['S', 6.95, 7.7, 2.75, 3.4, 0.14, 0.5, 0xe6e6e0], ['S', 9.7, 10.4, 3.7, 4.3, 0.1, 0.5, 0xd9d9d3], ['S', 10.45, 10.65, 2.9, 3.6, 0.05, 0.55, 0xc33b2c],
  ],
  cloths: [['S', 10.7, 13.7, 3.75, 1.3, 0.55, 0xb7a896], ['S', 0.3, 3.4, 4.5, 1, 0.3, 0xb9ad9c], ['E', 9.6, 16.6, 7.4, 1.6, 1.3, 0x9a8f86], ['E', 11.5, 21.3, 13.6, 1.5, 1.1, 0x2f7f69], ['E', 6.6, 11, 13.6, 1.5, 1.1, 0x2f8c70], ['S', 5, 9.4, 13.6, 1.4, 1.3, 0x2f9468], ['S', 8, 12.8, 19.7, 1.4, 1.2, 0x3a9c6e]], sun: true,
  rails: [['E', 0, 25.12, 20.42, 1.05, 0.4, 'bars', 0xb4b8b8], ['S', 0, 18.11, 20.42, 1.05, 0.4, 'bars', 0xb4b8b8]],
  boards: [
    ['E', 0.05, 3.35, 2.95, 3.85, 0.1, 'jb', 0.3], ['S', 13.8, 18.08, 3.1, 4, 0.1, 'jbS', 0.3], ['E', 0.05, 3.35, 2.55, 2.93, 0.14, 'strip', 0.3], ['S', 13.8, 18.08, 2.7, 3.06, 0.14, 'strip', 0.3], ['E', 0.9, 3.3, 0.15, 2.5, 0.05, 'phones', 0.35], ['S', 13.82, 17.84, 0.3, 2.65, 0.05, 'phones', 0.35], ['E', 0.05, 0.85, 0.1, 2.5, 0.05, 'poster', 0.1],
    ['E', 3.6, 10, 2.95, 3.85, 0.12, 'lineart', 0.35], ['E', 3.8, 6.7, 0.25, 2.85, 0.05, 'sofas', 0.25], ['E', 7.15, 10, 0.1, 2.85, 0.05, 'grid', 0.15], ['E', 14.45, 16.95, 2.98, 3.55, 0.14, 'perla', 0.15],
    ['E', 17.6, 21, 2.95, 3.95, 0.1, 'barber', 0.2], ['E', 17.7, 21, 0, 2.9, 0.05, 'steel'], ['E', 21.2, 25.05, 2.95, 3.95, 0.1, 'photo', 0.2], ['E', 21.4, 25, 0, 2.9, 0.05, 'orange'],
    ['S', 4.05, 6.9, 2.75, 4.4, 0.1, 'casa', 0.2], ['S', 4.35, 6.88, 0, 2.72, 0.05, 'pale'], ['S', 3.98, 4.33, 0.3, 2.7, 0.1, 'strips'], ['S', 10.48, 13.48, 0, 3, 0.05, 'blue'], ['S', 7.35, 10.05, 0.12, 3.4, 0.07, 'grid', 0.1],
    ['S', 0.35, 3.95, 3.05, 4.05, 0.14, 'food', 0.25], ['S', 0.7, 3.95, 2.62, 3.02, 0.16, 'taza', 0.4], ['S', 0.4, 3.95, 0.1, 2.6, 0.05, 'fruit', 0.3], ['E', 10.8, 13.1, 0, 3.3, 0.05, 'red', 0.06],
  ],
  pictures: {
    jb: [330, 90, phones(4)], jbS: [450, 90, phones(6)], strip: [330, 38, strip], phones: [330, 210, shelves(9, 8, BOXES)], poster: [70, 210, (g, w, h) => { ground(g, w, h, '#2f8fae'), (g.fillStyle = '#e9efee'), g.fillRect(12, h * 0.25, w - 24, h * 0.45), (g.fillStyle = '#7dbb6a'), g.fillRect(18, h * 0.3, w - 36, h * 0.33); }],
    lineart: [640, 90, (g, w, h) => { ground(g, w, h, '#b0202c'), (g.fillStyle = '#e8a93a'), g.beginPath(), g.arc(w * 0.075, h * 0.45, 24, 0, 7), g.fill(), (g.fillStyle = '#3a63a8'), g.fillRect(w * 0.035, h * 0.18, 14, 30), says(g, 'LINE ART', w * 0.22, h * 0.32, w * 0.2, 'plain', 34, '#5fa0cf'), says(g, 'Χωροσυνθέσεις', w * 0.22, h * 0.72, w * 0.2, 'plain', 20, '#e8c45a'); for (const [t, y] of [['ΕΠΙΠΛΑ ΓΡΑΦΕΙΟΥ', 0.3], ['ΕΠΙΠΛΑ ΟΙΚΙΑΣ', 0.72]]) (g.strokeStyle = '#e9d8d8'), (g.lineWidth = 5), (g.lineJoin = 'round'), says(g, t, w * 0.62, h * y, w * 0.46, 'plain', 35, '#27407c'), g.strokeText(t, w * 0.62, h * y, w * 0.46), says(g, t, w * 0.62, h * y, w * 0.46, 'plain', 35, '#27407c'); }],
    sofas: [290, 230, (g, w, h) => { ground(g, w, h, '#b98a63'); for (const [x, y, c] of [[0.06, 0.16, '#8d8579'], [0.54, 0.16, '#c9b79a'], [0.06, 0.62, '#4d6f9a'], [0.54, 0.62, '#9ab0bd']]) (g.fillStyle = '#d9d2c4'), g.fillRect(w * x, h * y, w * 0.4, h * 0.32), (g.fillStyle = c), g.fillRect(w * (x + 0.04), h * (y + 0.16), w * 0.32, h * 0.11), g.fillRect(w * (x + 0.04), h * (y + 0.09), w * 0.32, h * 0.05), (g.fillStyle = '#3b3b3c'), g.fillRect(w * (x + 0.06), h * (y + 0.27), w * 0.28, 3); }],
    grid: [280, 230, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3c4143'), f.addColorStop(1, '#1f2325'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c9ced0'), g.fillRect(w * 0.36, h * 0.2, w * 0.55, h * 0.12), (g.strokeStyle = 'rgba(205,207,200,.6)'), (g.lineWidth = 1.5); for (let k = -20; k < 20; k++) g.beginPath(), g.moveTo(k * 14, 0), g.lineTo(k * 14 + h, h), g.moveTo(k * 14 + h, 0), g.lineTo(k * 14, h), g.stroke(); }],
    perla: [260, 74, (g, w, h) => { ground(g, w, h, '#8f2230'), (g.fillStyle = '#d5d1cb'), g.fillRect(0, 0, w, h * 0.7), says(g, 'PERLA', w / 2, h * 0.38, w * 0.9, 'slab', 48, '#33373f'), says(g, 'GRECIA - ROMANIA', w / 2, h * 0.86, w * 0.9, 'plain', 16, '#e6ddd5'); }],
    food: [380, 105, (g, w, h) => { ground(g, w, h, '#6f2358'), (g.fillStyle = '#a58aa6'), g.fillRect(0, 0, w, h * 0.5), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.32, h * 0.27, w * 0.58, 'plain', 36, '#6b1d4e'), (g.fillStyle = '#6f2358'), g.fillRect(w * 0.64, 0, w * 0.36, h * 0.5), says(g, 'BUY HERE', w * 0.83, h * 0.27, w * 0.3, 'plain', 23, '#f1ecee'); for (let k = 0; k < 10; k++) (g.fillStyle = '#eee9e6'), g.beginPath(), g.arc(w * (0.06 + 0.098 * k), h * 0.74, 15, 0, 7), g.fill(), (g.fillStyle = ['#b8402f', '#7aa53a', '#d99a32', '#5b8fb0'][k % 4]), g.beginPath(), g.arc(w * (0.06 + 0.098 * k), h * 0.74, 9, 0, 7), g.fill(); }],
    taza: [340, 42, (g, w, h) => { ground(g, w, h, '#ece8ea'), (g.fillStyle = '#c0287c'), g.fillRect(w * 0.26, 0, w * 0.5, h), says(g, 'tazamobile', w * 0.52, h * 0.5, w * 0.44, 'round', 31, '#f6f0f3'); }],
    fruit: [330, 235, (g, w, h) => { shelves(41, 4, ['#c8a23a', '#8f3a2c', '#4f7a48', '#d9d2c4'], '#2a2a28')(g, w, h), (g.fillStyle = '#e3bd36'), g.fillRect(w * 0.42, h * 0.62, w * 0.16, h * 0.1), (g.fillStyle = '#b5382c'), g.fillRect(w * 0.06, h * 0.62, w * 0.2, h * 0.08), (g.fillStyle = '#151617'), g.fillRect(w * 0.72, 0, w * 0.28, h), (g.fillStyle = '#d5d7d5'); for (const x of [0, 0.36, 0.69]) g.fillRect(w * x, 0, w * 0.025, h); }],
    strips: [44, 260, (g, w, h) => { ground(g, w, h, '#202123'), (g.fillStyle = '#d5d4d0'); for (let k = 0; k < 9; k++) g.fillRect(8, h * (0.05 + 0.1 * k), 28 - (k % 3) * 5, 5); }],
    red: [230, 330, (g, w, h) => { ground(g, w, h, '#5a1a1e'), (g.fillStyle = '#232a40'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#a02a2c'); for (const x of [0.17, 0.51]) g.fillRect(w * x, h * 0.24, w * 0.32, h * 0.76); (g.fillStyle = '#7d2023'); for (const x of [0.21, 0.55]) for (const y of [0.29, 0.52, 0.76]) g.fillRect(w * x, h * y, w * 0.24, h * 0.18); }],
    barber: [340, 100, (g, w, h) => { ground(g, w, h, '#d6a83c'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w / 2, h * 0.28, w * 0.86, 'plain', 38, '#5b2f1c'), (g.fillStyle = '#efe0ae'), g.fillRect(8, h * 0.55, w - 16, h * 0.36); for (let k = 0; k < 9; k++) (g.fillStyle = ['#7a4a34', '#3f3a3c', '#a5764f'][k % 3]), g.fillRect(16 + k * 35, h * 0.6, 24, h * 0.26); }],
    photo: [380, 100, (g, w, h) => { ground(g, w, h, '#2c6cab'), (g.fillStyle = '#e3bd3c'), g.fillRect(0, h * 0.72, w, h * 0.28); for (let k = 0; k < 4; k++) (g.fillStyle = '#dfe6ea'), g.fillRect(w * (0.4 + 0.12 * k), h * 0.14, w * 0.09, h * 0.45); }],
    steel: [270, 230, shutter('#a6a7a4', '#7e807e', [71, '#b069a0', '#6d3a66'])], orange: [270, 230, shutter('#c08a34', '#8d6424', [83, '#3a3238', '#151417'])], pale: [270, 208, shutter('#b9b2a9', '#908a83', [19, '#c9bdb3', '#6a6260'])], blue: [300, 240, shutter('#6f97a8', '#4f7484', [59, '#d3a69c', '#2b2a30'])],
    casa: [365, 175, (g, w, h) => { ground(g, w, h, '#17191c'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w / 2, h * 0.27, w * 0.6, 'plain', 27, '#ecebe7'), says(g, 'Casa Blanca', w / 2, h * 0.57, w * 0.8, 'tight', 52, '#ecebe7'), says(g, 'BARBER', w / 2, h * 0.85, w * 0.5, 'plain', 25, '#ecebe7'); }],
  },
  street: [['clear', 'E', 5, 4, 5, 'tree'], ['clear', 'E', 14, 4, 5, 'tree'], ['clear', 'E', 22, 4, 5, 'tree'], ['clear', 'S', 9, 2, 9, 'tree'], ['mulberry', 'E', 14, 3.8, 1.1], ['mulberry', 'E', 21.6, 3.8, 0.8], ['mulberry', 'S', -0.4, 1.8, 0.8],
    ...[5, 8.2, 11.2].map((u) => ['bollard', 'E', u, 4.2]), ...[7.6, 10.4, 13.2, 15.6].map((u) => ['bollard', 'S', u, 2])],
  glows: [['E', 2, 1.3, 3, 2, 2.2, 2.4], ['S', 15.4, 1.3, 3, 2, 2.2, 2.4], ['E', 7, 1.3, 2.6, 1.6, 1.6, 1.4]],
};

/* The brown flats over the bazaar */
const LIME = 0xa9b82c, MUD = 0xb3a392;
const bazaar = (g, w, h) => { ground(g, w, h, '#b3bf2e'), says(g, 'DUBAI SHOPPING CENTRE', w * 0.5, h * 0.2, w * 0.62, 'slab', 38, '#26331c'); const r = dice(23); for (let x = 8; x < w - 20; ) { const d = 16 + 22 * r(), t = h * (0.3 + 0.18 * r()); (g.fillStyle = ['#8d2f2a', '#c0562f', '#3e5f8a', '#5c3a26', '#d9d3c4', '#7a2f5e', '#d08a32'][Math.floor(7 * r())]), g.fillRect(x, h * 0.93 - t, d, t), (g.fillStyle = 'rgba(20,20,20,.3)'), g.fillRect(x + d * 0.3, h * 0.93 - t - 5, d * 0.4, 5), (x += d + 5); } };
const brown = {
  name: 'acharnon-ipeirou brown', at: AT, seed: 1489, levels: 6, gf: 4.4, fh: 3.1, back: 0, first: 1, paint: MUD, slab: [0.3, 0xa99a88], flats: { rail: 'bars', iron: 0x99958c, cloth: 0xcdc4b2 }, worn: 0.45,
  ring: [[26.4, 10.3, 0], [25.9, 19.3, 2], [23.4, 19, 2], [23.3, 20.8, 2], [17.3, 20.4, 2], [16.7, 22.8, 0], [6.9, 22.1, 1], [7.7, 6.6, 1]],
  frames: { W: { wall: 6 }, N: { wall: 7 } },
  storeys: { 6: [[4.3, 'flats'], [8.6, 'blind'], [15.52, 'flats']], 7: [[14.6, 'flats'], [19.06, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0xb9a98f], ['N', 0, null, -0.8, 4.4, 0, 0x9d9284]],
  panes: [...range(5).flatMap((k) => { const y = 4.4 + 3.1 * k; return [['W', 5, 7.9, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['N', 14.7, 17.4, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1]]; }), ['W', 9, 11.2, 0.1, 3, 0.04, DOOR], ['W', 12.5, 15.2, 0.1, 2.8, 0.04, BIG, SMALL]],
  boxes: [
    ['W', 0, 0.95, -0.6, 2.95, 0, 0.1, LIME], ['W', 8.05, 8.4, -0.6, 2.95, 0, 0.1, LIME], ['N', 18.3, 19.06, -0.6, 3.95, 0, 0.1, LIME], ['N', 0, 18.3, 3, 3.9, 0, 0.14, 0x4a4642],
    ...range(5).map((k) => ['N', 0.05 + 3.65 * k, 0.35 + 3.65 * k, -0.6, 3, 0, 0.1, 0xd9d6cf]), ['W', 11.7, 15.5, 2.85, 3.95, 0, 0.14, 0x2f7d80], ['W', 0, 15.52, 19.9, 20.3, 0, 0.35, 0xa99a88], ['N', 0, 19.06, 19.9, 20.3, 0, 0.35, 0xa99a88],
    // boxes of toys and loudspeakers before the pillar
    ['W', 0.05, 0.85, 0, 1.1, 0.12, 0.6, 0xdfe5ea], ['W', 0.1, 0.8, 1.1, 1.65, 0.12, 0.5, 0x3f6fb0],
  ],
  cloths: [['W', 4.1, 9.3, 4.3, 1.5, 0.7, 0xcfb8a0], ['W', 0.2, 3.6, 7.4, 1.5, 1.3, 0x1f9a63], ['N', 1, 9.3, 3.95, 0.7, 0.3, 0x7d766b]], sun: true,
  rails: [['W', 8.8, 11.4, 0, 1.4, 1.1, 'bars', 0xe9e8e4]],
  boards: [['W', 0.02, 8.38, 2.97, 3.97, 0.16, 'bazaar', 0.35], ['W', 0.98, 3.8, 0, 2.95, 0.05, 'clothes', 0.3], ['W', 3.9, 8, 0, 2.95, 0.05, 'glass', 0.3], ['W', 11.75, 15.45, 2.9, 3.9, 0.16, 'star', 0.3], ...range(5).map((k) => ['N', 0.4 + 3.65 * k, 3.65 + 3.65 * k, 0, 2.95, 0.05, k === 1 ? 'clothes' : 'glass', 0.3]), ['N', 18.33, 19.03, 0.2, 3.9, 0.12, 'pillar', 0.15]],
  pictures: {
    bazaar: [700, 100, bazaar], clothes: [300, 250, shelves(5, 5, BOXES, '#2a2224', ['#a62a5a', '#c8505f', '#7a1f2c', '#d9d2c8', '#b0345f'])], glass: [340, 250, shelves(33, 8, BOXES, '#1f2224')],
    star: [370, 100, (g, w, h) => { ground(g, w, h, '#2f7d80'), says(g, 'STAR SAT', w * 0.6, h * 0.5, w * 0.62, 'slab', 52, '#c93a32'), (g.fillStyle = '#f0ebe4'), (g.strokeStyle = '#c93a32'), (g.lineWidth = 6), g.beginPath(); for (let k = 0; k < 10; k++) { const t = (k * Math.PI) / 5 - 1.4, d = k % 2 ? 16 : 40; g.lineTo(w * 0.14 + d * Math.cos(t), h * 0.5 + d * Math.sin(t)); } g.closePath(), g.stroke(), g.fill(); }],
    pillar: [70, 340, (g, w, h) => { ground(g, w, h, '#b3bf2e'); for (let k = 0; k < 6; k++) (g.fillStyle = ['#2b2c30', '#d8d3c8', '#c25a34'][k % 3]), g.beginPath(), g.arc(w / 2, h * (0.1 + 0.16 * k), 18, 0, 7), g.fill(); }],
  },
  street: [['clear', 'N', 4, 2, 6, 'tree'], ['clear', 'N', 13, 2, 6, 'tree'], ['mulberry', 'N', -2, 1.8, 1], ['mulberry', 'N', 7.2, 1.8, 0.9], ['mulberry', 'N', 12.4, 1.8, 0.9], ...[5, 9.4, 14.6].map((u) => ['bollard', 'N', u, 2]), ['bollard', 'W', 1, 3], ['bollard', 'W', 9.6, 3]],
  glows: [['W', 2.4, 1.4, 3, 2.4, 2.2, 1.9], ['W', 6, 1.4, 3, 2.4, 2.2, 1.9], ['N', 9, 1.4, 3.4, 2, 1.9, 1.7], ['N', 15.6, 1.4, 3, 2, 1.9, 1.7]],
};

/* The pinkish flats with the grocer under a round canopy */
const PINK = 0xd8c9bf, BLUE = 0x39356e, TEAL = 0x4f8a78;
const grocer = (g, w, h) => { ground(g, w, h, '#dcae2c'), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ ΨΙΛΙΚΑ ΚΑΦΕ BAR', w / 2, h * 0.2, w * 0.92, 'tight', h * 0.25, '#5a2f6c'), bottles(g, w * 0.08, h * 0.42, w * 0.84, h * 0.52, 12); };
const juice = (g, w, h) => { ground(g, w, h, '#e6c33a'), says(g, 'Coffee', w * 0.5, h * 0.16, w * 0.8, 'comic', h * 0.17, '#4a2a1a'), says(g, 'Juice', w * 0.5, h * 0.37, w * 0.8, 'brush', h * 0.22, '#c03a6a'), says(g, 'Spot', w * 0.5, h * 0.55, w * 0.8, 'brush', h * 0.2, '#c03a6a'); for (const [x, c] of [[0.25, '#d9742c'], [0.5, '#7aa53a'], [0.75, '#c8432f']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.82, h * 0.1, 0, 7), g.fill(); };
const fridge = (g, w, h) => { shelves(61, 6, ['#d8dad6', '#3f7f5a', '#b8402f', '#2f5f96', '#e2b63a', '#eceae2'], '#1e2a28')(g, w, h), (g.fillStyle = '#d6dad8'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x - 2, 0, 5, h); (g.fillStyle = '#1f9bc9'), g.fillRect(0, h * 0.9, w, h * 0.1), says(g, 'Lebara', w * 0.5, h * 0.95, w * 0.4, 'round', h * 0.08, '#f2f6f7'); };
const pink = {
  name: 'acharnon-ipeirou pink', at: AT, seed: 18058, levels: 7, gf: 5.2, fh: 3.05, back: 1, first: 1, paint: PINK, slab: [0.28, 0xcfc3b8], flats: { rail: 'bars', iron: 0xb9c4bb, cloth: 0xb9b6a9 }, worn: 0.25,
  street: [['clear', 'W', 2.5, 3.8, 3, 'tree'], ['clear', 'W', 12, 3.3, 3, 'tree'], ['clear', 'S', 7, 2, 7, 'tree'], ['mulberry', 'W', 9.7, 2.8, 1], ['mulberry', 'S', 4, 1.8, 0.9], ['mulberry', 'S', 11.6, 1.8, 1], ['bollard', 'S', 1.8, 2], ['bollard', 'S', 3.2, 2]],
  ring: [[21.8, -1, 1], [7.4, -4.2, 1], [9.1, -19.3, 0], [20.2, -17.6, 2], [23.2, -16.3, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[8.4, 'blind'], [14.3, 'flats', { deep: 1.2 }], [14.75, 'blind']], 1: [[4.7, 'flats'], [10.4, 'blind', { tint: 0xc6bab2 }], [14.1, 'flats'], [15.2, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.2, 0, 0xd9cfc4], ['W', 0, null, -0.8, 5.2, 0, 0xcfc6bb]],
  panes: [...range(5).flatMap((k) => { const y = 5.2 + 3.05 * k; return [['S', 1.2, 4.1, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 1], ['S', 5.1, 8, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 1], ['W', 6, 9, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 1]]; }), ['S', 8.8, 11, 0, 3, 0.04, DOOR]],
  boxes: [
    // bands of rough cement between the windows on Αχαρνών
    ...range(5).flatMap((k) => [['W', 4.85, 10.25, 5.2 + 3.05 * k, 6.1 + 3.05 * k, 0, 0.1, 0xb5a9a2]]),
    ['S', 4.45, 4.85, -0.6, 3.1, 0, 0.12, TEAL], ['S', 8.15, 8.4, -0.6, 3.1, 0, 0.12, TEAL], ['S', 4.9, 8.2, 3.25, 4.6, 0, 0.12, 0xd4d3ce], ['S', 8.6, 9.5, 3.9, 4.6, 0.1, 0.55, 0xdcdcd6], ['S', 0, 1.2, -0.6, 3.1, 0, 0.1, TEAL],
    ['W', 5.4, 5.75, -0.6, 4.9, 0, 0.1, 0x2f6b49], ['W', 10.3, 10.6, -0.6, 4.9, 0, 0.1, 0x2f6b49], ['W', 5.4, 10.6, 4.25, 4.9, 0, 0.08, 0x2f6b49], ['W', 14.35, 15.2, -0.6, 3.05, 0, 0.1, TEAL], ['W', 0.6, 5.1, 3.8, 5, 0, 0.12, 0x34322f], ['W', 4.7, 5.5, 4, 4.7, 0.15, 0.6, 0xdadad4], ['S', 13.2, 13.35, 2.9, 4, 0.1, 0.8, 0xe6e6e2],
    // the tenant of the first floor has hung reed on the railing
    ['S', 8.7, 14.2, 5.55, 6.5, 1.26, 1.31, 0x9a7650],
    // the wide roof of the terrace
    ['W', -0.2, 15.9, 23.45, 23.65, -5, 0.9, 0x6d5547], ['S', -0.9, 14.75, 23.45, 23.65, -5, 0.7, 0x6d5547], ['W', 5.2, 10, 8.6, 8.7, 0, 0.16, 0xa79b94],
  ],
  sweeps: [{ path: [['W', 10.4], ['W', 14.6]], col: BLUE, profile: [[0, 4.85], [0.95, 4.9], [1, 5.1], [0, 5.15]] }, { path: [['S', 0.6], ['S', 14.75]], col: BLUE, profile: [[0, 4.85], [0.95, 4.9], [1, 5.1], [0, 5.15]] }],
  rounds: [['S', 0.6, -0.6, 1.6, 4.87, 5.12, BLUE, -96, 0]],
  cloths: [['W', 0.7, 5, 3.75, 1.1, 0.5, 0xc4a99c], ['W', 0.2, 4.5, 20, 1.4, 0.9, 0xa9b0a4], ['W', 6.3, 8.9, 16.9, 1, 0.8, 0x9f978b]],
  boards: [
    ['W', 10.7, 15.15, 3.1, 4.75, 0.14, 'grocer', 0.4], ['W', 11, 14.3, 0.15, 3.05, 0.05, 'fridge', 0.4], ['W', 5.8, 10.25, 3.35, 4.2, 0.12, 'rehan', 0.25], ['W', 5.8, 10.25, 0, 3, 0.05, 'kite'], ['W', 5.8, 10.25, 3.02, 3.32, 0.12, 'heads', 0.15], ['W', 0.9, 4.9, 0, 3.2, 0.05, 'grey'],
    ['S', 0.02, 1.25, 3.1, 4.75, 0.14, 'juice', 0.4], ['S', 1.3, 4.9, 3.1, 4.75, 0.14, 'grocerS', 0.4], ['S', 1.3, 4.4, 0.15, 3.05, 0.05, 'fridge', 0.4], ['S', 4.95, 8.1, 0, 3.1, 0.05, 'net', 0.2], ['S', 11.2, 13.3, 0, 3.1, 0.05, 'apple'], ['S', 11.15, 13.5, 3.2, 4, 0.1, 'copies', 0.25], ['S', 0.1, 0.95, 0.3, 2.9, 0.12, 'posters'],
  ],
  pictures: {
    grocer: [445, 165, grocer], grocerS: [360, 165, grocer], juice: [125, 165, juice], fridge: [320, 280, fridge],
    rehan: [440, 84, (g, w, h) => { ground(g, w, h, '#8f8a4a'), says(g, 'REHAN', w * 0.48, h * 0.4, w * 0.5, 'slab', 42, '#f0ecdc'), (g.fillStyle = '#d9c95a'), g.fillRect(w * 0.25, h * 0.76, w * 0.46, 7); for (const x of [0.03, 0.85]) (g.fillStyle = '#d8d2c4'), g.fillRect(w * x, h * 0.08, w * 0.12, h * 0.84); }],
    heads: [440, 30, (g, w, h) => { ground(g, w, h, '#e6e2da'); for (let k = 0; k < 12; k++) (g.fillStyle = ['#a5322f', '#30302f', '#3f7a58'][k % 3]), g.fillRect(k * 37 + 6, 5, 22, 20); }],
    kite: [360, 240, shutter('#a3adab', '#7d8886', [13, '#dfe9ee', '#3277b8'], [97, '#bf4038', '#a92f2c'])], grey: [330, 260, shutter('#a39b95', '#7c7671', [7, '#77717a', '#26242a'])], apple: [200, 290, shutter('#5cb83c', '#3f8a28')],
    net: [300, 290, (g, w, h) => { shelves(77, 7, BOXES, '#2b2d2f')(g, w, h), (g.strokeStyle = 'rgba(220,220,214,.6)'), (g.lineWidth = 1.5); for (let k = -20; k < 24; k++) g.beginPath(), g.moveTo(k * 14, 0), g.lineTo(k * 14 + h, h), g.moveTo(k * 14 + h, 0), g.lineTo(k * 14, h), g.stroke(); }],
    copies: [235, 80, (g, w, h) => { ground(g, w, h, '#2b2c33'), says(g, 'ΦΩΤΟΓΡΑΦΙΕΣ', w * 0.5, h * 0.24, w * 0.9, 'plain', 20, '#eceae4'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w * 0.5, h * 0.52, w * 0.9, 'plain', 20, '#eceae4'), (g.fillStyle = '#a5322f'), g.fillRect(0, h * 0.72, w, h * 0.28); }],
    posters: [80, 240, (g, w, h) => { ground(g, w, h, '#d9c79a'); const r = dice(3); for (let k = 0; k < 7; k++) (g.fillStyle = ['#c9452f', '#e9e4d6', '#3f7a58', '#dba83a', '#57402f'][k % 5]), g.fillRect(6 + 30 * r(), k * 33 + 5, 34, 26); }],
  },
  glows: [['W', 12.8, 1.4, 3.2, 2.4, 2.2, 1.6], ['S', 2.8, 1.4, 3.2, 2.4, 2.2, 1.6], ['S', 6.5, 1.3, 2.4, 1.6, 1.7, 1.7]],
};

/* The grey flats with the betting shop, next to the grocer */
const ROUGH = 0xaaa093;
const opap = {
  name: 'acharnon-ipeirou opap', at: AT, seed: 18069, levels: 6, gf: 4.8, fh: 3, back: 0, first: 1, sun: true, paint: ROUGH, slab: [0.24, 0xc2bbb0], flats: { rail: 'bars', iron: 0xc4c4bd, cloth: 0xd6d0c4 }, worn: 0.35,
  ring: [[9.1, -19.3, 1], [10.4, -42.8, 0], [27.5, -41.8, 2], [27.1, -35.8, 2], [31.8, -35.3, 2], [32, -22.8, 2], [26.8, -23.2, 2], [26.6, -17.6, 2], [20.2, -17.6, 0]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[1.1, 'blind'], [7.1, 'flats', { deep: 1.2 }], [10, 'blind'], [13.4, 'flats', { deep: 1.1 }], [16.7, 'blind'], [22.9, 'flats', { deep: 1.2 }], [23.54, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.8, 0, 0x8d857a]],
  panes: [...range(5).flatMap((k) => { const y = 4.8 + 3 * k; return [['W', 7.4, 9.7, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['W', 13.9, 16.2, y, y + 3, 0.03, WINDOW, 0, 1, k + 1]]; }), ['W', 10.95, 13, 0, 3.6, 0.04, DOOR], ['W', 17.1, 20, 0.3, 2.9, 0.04, BIG, OFFICE], ['W', 20.4, 23.2, 0, 2.9, 0.04, BIG, OFFICE]],
  boxes: [
    ['W', 1.4, 1.7, -0.6, 3.7, 0, 0.12, 0xa3bd2a], ['W', 4.25, 4.5, -0.6, 3.7, 0, 0.12, 0xa3bd2a], ['W', 10.65, 10.9, -0.6, 4.4, 0, 0.12, 0x55504a], ['W', 13.05, 13.35, -0.6, 4.4, 0, 0.12, 0x55504a],
    ['W', 16.75, 23.5, 3.15, 4.4, 0, 0.3, 0x2f9ccb], ['W', 20.05, 20.35, -0.6, 3.1, 0, 0.12, 0xc9c6bf], ['W', 16.75, 17.05, -0.6, 3.1, 0, 0.12, 0xc9c6bf], ['W', 15.85, 16.55, 3.75, 4.4, 0.1, 0.5, 0xdadad4],
    ['W', 0, 23.54, 19.8, 20.1, 0, 0.4, 0xb5ada1],
  ],
  cloths: [['W', 1.4, 4.4, 4.35, 1.1, 0.35, 0xd8d2c4], ['W', 4.5, 7.4, 4.35, 1.3, 0.5, 0xd2c3ac], ['W', 7.5, 10.6, 4.4, 1.9, 1, 0xe2ded4], ['W', 13.4, 16.4, 3.1, 1.3, 0.35, 0xcdb9a0], ['W', 16.8, 23.4, 3.12, 1.3, 0.35, 0x2f86c4], ['W', 1.3, 7, 10.5, 1.5, 0.9, 0xd9d3c6], ['W', 16.9, 22.8, 10.5, 1.5, 1, 0xa98673], ['W', 10.2, 13.2, 19.6, 1.3, 0.9, 0x35705a]],
  boards: [
    ['W', 1.72, 4.23, 2.75, 3.65, 0.1, 'cuts', 0.2], ['W', 1.72, 4.23, 0, 2.72, 0.05, 'salon', 0.15], ['W', 4.55, 7.3, 2.9, 3.75, 0.1, 'meat', 0.2], ['W', 4.55, 7.3, 0, 2.85, 0.05, 'butcher', 0.25], ['W', 7.5, 10.6, 2.7, 3.35, 0.1, 'cards', 0.2], ['W', 7.5, 10.6, 0, 2.65, 0.05, 'covers', 0.25],
    ['W', 10.67, 10.88, 0.9, 3, 0.16, 'copy'], ['W', 13.4, 15.8, 3.12, 4.4, 0.12, 'mini', 0.3], ['W', 13.4, 16.4, 0, 2.7, 0.05, 'market', 0.3], ['W', 18.2, 22.6, 3.25, 4.3, 0.34, 'opap', 0.4],
  ],
  pictures: {
    cuts: [260, 94, (g, w, h) => { ground(g, w, h, '#dcd6cb'), (g.fillStyle = '#a82a3c'), g.fillRect(0, 0, w, h * 0.5), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.27, w * 0.8, 'slab', 32, '#f0e8dc'), says(g, 'ΑΝΔΡΙΚΟ - ΓΥΝΑΙΚΕΙΟ - ΠΑΙΔΙΚΟ', w * 0.5, h * 0.66, w * 0.94, 'plain', 14, '#3a3638'), says(g, 'MEN  WOMEN  CHILDREN', w * 0.5, h * 0.85, w * 0.9, 'plain', 13, '#3a3638'); }],
    salon: [240, 260, (g, w, h) => { ground(g, w, h, '#2b2f30'), (g.fillStyle = '#b4532c'), g.fillRect(0, 0, w * 0.55, h), says(g, 'ΚΟΥΡΕΜΑ', w * 0.27, h * 0.4, w * 0.48, 'comic', 30, '#e8c23c'), (g.fillStyle = '#e6e4dd'); for (const [x, y] of [[0.44, 0.24], [0.42, 0.5], [0.8, 0.35]]) g.fillRect(w * x, h * y, 24, 30); (g.fillStyle = '#a3bd2a'), g.fillRect(w * 0.55, 0, 6, h), g.fillRect(0, h * 0.94, w, h * 0.06); }],
    meat: [280, 88, (g, w, h) => { ground(g, w, h, '#d99a35'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#a8322a', '#e9d9b0', '#7a2a1f'][k % 3]), g.beginPath(), g.ellipse(w * (0.09 + 0.137 * k), h * (0.45 + 0.12 * (k % 2)), 17, 22, 0.4 * k, 0, 7), g.fill(); }],
    butcher: [270, 270, (g, w, h) => { ground(g, w, h, '#cfccc6'), (g.fillStyle = '#33302f'), g.fillRect(w * 0.05, h * 0.2, w * 0.6, h * 0.52), g.fillRect(w * 0.7, h * 0.12, w * 0.26, h * 0.88), (g.fillStyle = '#a8443a'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.1 + 0.11 * k), h * 0.3, w * 0.06, h * 0.22); }],
    cards: [320, 68, (g, w, h) => { ground(g, w, h, '#c45a2c'); for (let k = 0; k < 9; k++) (g.fillStyle = ['#e9d9b0', '#7f9f38', '#7a2a1f'][k % 3]), g.fillRect(w * (0.03 + 0.107 * k), h * 0.2, w * 0.08, h * 0.6); }],
    covers: [310, 265, shelves(88, 7, BOXES, '#26282c')],
    copy: [30, 270, (g, w, h) => { ground(g, w, h, '#24416e'); [...'ΦΩΤΟΤΥΠΙΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.098 * k), w * 0.8, 'plain', 24, '#e6c63c')); }],
    mini: [264, 140, (g, w, h) => { ground(g, w, h, '#b3223a'), says(g, 'MINI MARKET', w * 0.5, h * 0.38, w * 0.9, 'tight', 50, '#f3eeea'), (g.fillStyle = '#e9ecef'), g.fillRect(w * 0.07, h * 0.66, 46, 31), (g.fillStyle = '#2b5fa8'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.07, h * 0.66 + k * 7, 46, 3.5); }],
    market: [300, 270, (g, w, h) => { shelves(52, 6, ['#d8dad6', '#3f7f5a', '#b8402f', '#2f5f96', '#e2b63a'], '#1e2628')(g, w, h), (g.fillStyle = '#14171a'), g.fillRect(w * 0.62, h * 0.12, w * 0.32, h * 0.88), (g.fillStyle = '#2496c2'); for (const x of [0, 0.57, 0.95]) g.fillRect(w * x, 0, w * 0.05, h); g.fillRect(0, 0, w, h * 0.09); }],
    opap: [440, 105, (g, w, h) => { ground(g, w, h, '#2f9ccb'), says(g, 'οπαπ', w * 0.62, h * 0.5, w * 0.6, 'round', 78, '#f4f6f7'); for (const [x, y, d, c] of [[0.17, 0.2, 10, '#1d4f8f'], [0.17, 0.46, 13, '#c8342f'], [0.11, 0.4, 9, '#3f9a4a'], [0.23, 0.38, 9, '#e0a52c'], [0.13, 0.74, 10, '#e0a52c'], [0.21, 0.74, 10, '#c8342f']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, d, 0, 7), g.fill(); }],
  },
  street: [['clear', 'W', 16.3, 3.9, 2.5, 'tree']],
  glows: [['W', 20, 1.4, 3.2, 3, 2.1, 1.6], ['W', 14.9, 1.3, 2.6, 1.8, 1.9, 1.3], ['W', 9, 1.3, 2.6, 1.8, 1.8, 1.2]],
};

// All pictures of a corner share one canvas: what is not read may be coarser than the signs
const SIGNS = new Set('grill thomas thomasN miyaji burger plates prova0 prova1 prova2 prova3 school0 school1 school2 school3 jb jbS lineart perla barber casa bazaar star grocer grocerS juice rehan copies food taza cuts mini opap copy'.split(' '));
const less = (pictures) => Object.fromEntries(Object.entries(pictures).map(([n, [w, h, draw]]) => { const k = SIGNS.has(n) ? 0.84 : 0.46; return [n, [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]; }));
for (const house of [old, flats, brown, pink, opap]) house.pictures = less(house.pictures);

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_20': { 24486: old, 19677: flats, 1489: brown, 18058: pink, 18069: opap } };
