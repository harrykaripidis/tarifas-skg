// Λεωφόρος Αλεξάνδρας with Βατάτζη, measured on panoramas of 2022 (Mapillary 1002033413802769, 5725393344154739, 1430629944076359, 1508686416260180, 662377448394391, 567368948054139, 179312414590864,
// 398220308513101, 610182087207688, 964054670921940, 386928883303757, 473143031209995, 129589759785440, 1078503082743296; 495050452113769 of 2021) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [535, -1630];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, y, fh, f) => Array.from({ length: n }, (_, k) => f(y + k * fh, k)).flat();

/** Lines that cannot be read, as print looks from the street. */
const print = (g, x, y, w, rows, step, col, seed, size = 3) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let a = x, e = x + w * (0.6 + 0.4 * r()); a < e; ) { const l = Math.min(4 + 14 * r(), e - a); g.fillRect(a, y + k * step, l, size), (a += l + 4); } };
/** Blots where the sign bears somebody's name. */
const blurred = (g, x, y, w, h, n, col, seed) => { const r = dice(seed), q = w / n; (g.fillStyle = col); for (let k = 0; k < n; k++) { const t = h * (0.75 + 0.25 * r()); g.fillRect(x - w / 2 + k * q, y - h / 2 + (h - t) * r(), q * (0.72 + 0.12 * r()), t); } };
/** A window in its frame; how far the shutter is down. */
const sash = (frame, shutter, shut) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.07, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6771'), f.addColorStop(0.5, '#2b333a'), f.addColorStop(1, '#434e57');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = '#d9d7cf'), g.fillRect(w / 2 - 3, b, 6, h - 2 * b);
  (g.fillStyle = shutter), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(20,18,16,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
const roller = (col, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += step) (g.fillStyle = 'rgba(0,0,0,.24)'), g.fillRect(0, y, w, 1.5), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, y + 2, w, 1.5); };
/** Fat sprayed shapes that say nothing. */
const spray = (back, fill, edge, glow, seed, tags) => (g, w, h) => {
  back(g, w, h); const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  (g.fillStyle = glow), g.fillRect(w * 0.1, h * 0.22, w * 0.55, h * 0.5);
  for (let k = 0; k < 4; k++) { const x = w * (0.1 + 0.145 * k), q = w * 0.15, t = h * (0.1 + 0.1 * r()), b = h * (0.72 + 0.2 * r()); g.beginPath(), g.moveTo(x, t), g.lineTo(x + q, t + h * 0.08 * r()), g.lineTo(x + q * (0.6 + 0.3 * r()), h * 0.4), g.lineTo(x + q * 1.05, h * 0.55), g.lineTo(x + q * 0.7, b), g.lineTo(x + q * 0.35, h * 0.62), g.lineTo(x - q * 0.05, b - h * 0.1), g.lineTo(x + q * 0.2, h * 0.42), g.closePath(), (g.fillStyle = fill[k % fill.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 4), g.stroke(); }
  if (!tags) return; g.strokeStyle = '#23211f', (g.lineWidth = 2.4); for (let k = 0; k < 6; k++) { let x = w * (0.7 + 0.13 * (k % 2)), y = h * (0.15 + 0.13 * k); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) g.quadraticCurveTo(x + 5, y - h * 0.12 * r(), (x += w * 0.02), y + h * 0.05 * r()); g.stroke(); }
};

/* The petrol station and the white flats over it */
const SNOW = 0xffffff, NAVY = 0x2a3590, A1 = 4.5;
/** Eight blue petals, one of them red. */
function flower(g, x, y, r, back) { if (back) (g.fillStyle = back), g.beginPath(), g.arc(x, y, r * 1.2, 0, 7), g.fill(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + 0.39; (g.fillStyle = k === 1 ? '#d8303a' : '#2b45a8'), g.beginPath(), g.ellipse(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.36, r * 0.22, a, 0, 7), g.fill(); } }
const aegean = (at, size) => (g, w, h) => { ground(g, w, h, '#2a3590'), (g.fillStyle = '#e8e9ea'), g.fillRect(0, h * 0.84, w, h * 0.16), (g.fillStyle = '#b9bcc2'); for (const y of [0.88, 0.94]) g.fillRect(0, h * y, w, 1.5); flower(g, w * at, h * 0.42, h * 0.3, '#f2f3f5'), says(g, 'AEGEAN', w * at + h * (0.6 + size * 1.75), h * 0.43, h * size * 3.4, 'fat', h * size, '#f4f5f7'); };
const mini = (g, w, h) => { ground(g, w, h, '#e4e6e8'), (g.fillStyle = '#2a3590'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.93, h * 0.17), g.lineTo(w * 0.56, h * 0.17), g.lineTo(w * 0.36, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#f0b429'), g.beginPath(), g.moveTo(w * 0.42, h * 0.72), g.lineTo(w * 0.58, h * 0.72), g.lineTo(w * 0.58, h), g.lineTo(w * 0.36, h), g.fill(), says(g, 'Mini Market', w * 0.27, h * 0.09, w * 0.42, 'plain', h * 0.085, '#fff', 500), (g.fillStyle = '#f0b429'), g.fillRect(w * 0.08, h * 0.145, w * 0.36, 2), flower(g, w * 0.4, h * 0.38, h * 0.04, '#fff'), (g.strokeStyle = '#a9adb3'), (g.lineWidth = 2), g.strokeRect(w * 0.6, h * 0.42, w * 0.2, h * 0.56); for (const y of [0.55, 0.7, 0.84]) g.fillStyle = '#b9bdc2', g.fillRect(w * 0.6, h * y, w * 0.2, 2); };
const green = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#41524a'), f.addColorStop(1, '#26302c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'Εσάς', w * 0.45, h * 0.32, w * 0.5, 'plain', h * 0.11, '#e9ece6'), says(g, 'και το', w * 0.38, h * 0.43, w * 0.3, 'plain', h * 0.05, '#e9ece6'), says(g, 'περιβάλλον', w * 0.5, h * 0.52, w * 0.72, 'plain', h * 0.11, '#e9ece6'), (g.fillStyle = '#28324f'), g.fillRect(0, h * 0.66, w, h * 0.34), says(g, 'Velox', w * 0.52, h * 0.76, w * 0.6, 'fat', h * 0.15, '#d8303a'), print(g, w * 0.2, h * 0.88, w * 0.6, 1, 1, '#d9dce4', 3, 5), (g.fillStyle = '#e9c93a'), g.beginPath(), g.ellipse(w * 0.15, h * 0.9, w * 0.13, h * 0.03, -0.4, 0, 7), g.fill(); };
const extras = (g, w, h) => { ground(g, w, h, '#e4e6e8'), (g.fillStyle = '#2a3590'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.94, h), g.lineTo(0, h), g.fill(), says(g, 'Αξεσουάρ', w * 0.32, h * 0.46, w * 0.46, 'plain', h * 0.44, '#fff'), (g.fillStyle = '#f0b429'), g.fillRect(w * 0.1, h * 0.74, w * 0.42, 2.5); };
const pump = (g, w, h) => { ground(g, w, h, '#e9ebec'), (g.fillStyle = '#26282c'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.32), (g.fillStyle = '#a9bfb0'); for (const y of [0.14, 0.23, 0.32]) g.fillRect(w * 0.3, h * y, w * 0.4, h * 0.06); (g.fillStyle = '#2a3590'), g.fillRect(w * 0.06, h * 0.5, w * 0.88, h * 0.38), (g.fillStyle = '#d8303a'), g.fillRect(w * 0.06, h * 0.9, w * 0.88, h * 0.05), (g.strokeStyle = '#17181a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.08, h * 0.35), g.quadraticCurveTo(-w * 0.02, h * 1.05, w * 0.22, h * 0.62), g.moveTo(w * 0.92, h * 0.35), g.quadraticCurveTo(w * 1.02, h * 1.05, w * 0.78, h * 0.62), g.stroke(); };
/** The tall sign: a head on two posts, and a second board at their foot. The prices are those of July 2022. */
const totem = (g, w, h) => {
  ground(g, w, h, '#2a3590'), says(g, 'AEGEAN', w / 2, h * 0.1, w * 0.88, 'fat', w * 0.23, '#fff'), flower(g, w / 2, h * 0.33, w * 0.23, '#f2f3f5');
  [['Unleaded', '2.028'], ['Diesel', '1.765']].forEach(([name, price], k) => { const y = h * (0.55 + 0.155 * k); (g.fillStyle = '#17382c'), g.fillRect(w * 0.42, y, w * 0.54, h * 0.135), says(g, name, w * 0.21, y + h * 0.07, w * 0.36, 'plain', w * 0.1, '#f0f2f2'), says(g, price, w * 0.69, y + h * 0.072, w * 0.5, 'tech', w * 0.22, '#e9f3ea'); });
  (g.fillStyle = '#eceff0'), g.fillRect(0, h * 0.87, w, h * 0.13), says(g, 'Velox', w / 2, h * 0.937, w * 0.7, 'fat', w * 0.19, '#d8303a');
};
const foot = (g, w, h) => { ground(g, w, h, '#2a3590'), flower(g, w * 0.24, h * 0.14, w * 0.13, '#f2f3f5'); for (let k = 0; k < 4; k++) print(g, w * 0.1, h * (0.33 + 0.11 * k), w * 0.3, 1, 1, '#dfe3f2', k + 4, 6), (g.fillStyle = '#17382c'), g.fillRect(w * 0.5, h * (0.29 + 0.11 * k), w * 0.42, h * 0.085); (g.fillStyle = '#eceff0'), g.fillRect(0, h * 0.76, w, h * 0.11), says(g, 'Velox', w / 2, h * 0.817, w * 0.7, 'fat', w * 0.18, '#d8303a'); };
const station = {
  name: 'alexandras-vatatzi petrol', at: AT, seed: 14539, levels: 3, gf: A1, fh: 3.25, back: 0, first: 1, flats: { rail: 'ornate', iron: 0x54585c, cloth: false }, paint: SNOW, slab: [0.25, 0xf1f1ef],
  ring: [[-16.1, 20.1, 1], [-12.8, 13.9, 1], [4.6, 15.9, 0], [-3.6, 24.7, 0]],
  // the faces of the tall sign look along the avenue, those of the canopy along its two ends
  frames: { W: { wall: 0 }, N: { wall: 1 }, Tw: { wall: 1, from: [15.4, 7.2], to: [15.4, 5.6] }, Te: { wall: 1, from: [15.1, 5.6], to: [15.1, 7.2] }, Cw: { wall: 1, from: [13.6, 7], to: [13.6, 1.9] }, Ce: { wall: 1, from: [4.4, 1.9], to: [4.4, 7] } },
  storeys: { 0: [[2.3, 'blind'], [5.2, 'flats', { deep: 0.9 }], [7.02, 'blind']], 1: [[1.4, 'blind'], [15.9, 'flats', { deep: 1.2 }], [17.51, 'blind']] },
  plain: [['N', 0, 3.6, -0.8, A1, 0, 0xb9b4b2], ['N', 3.6, null, -0.8, A1, 0, 0xffffff], ['W', 0, null, -0.8, A1, 0, 0xfbfcfc]],
  panes: [['N', 1.2, 2.9, 0.2, 2.2, 0.05, DOOR], ['N', 9.3, 10.3, 0, 2.7, 0.05, SHOP, MARKET], ['N', 10.6, 12.6, 0, 2.7, 0.05, BIG, MARKET], ['N', 13.9, 16.3, 0.15, 2.8, 0.05, BIG, MARKET]],
  boxes: [
    ['N', 0.95, 1.2, -0.4, 2.6, 0, 0.12, 0xa39d9a], ['N', 2.9, 3.15, -0.4, 2.6, 0, 0.12, 0xa39d9a], ['N', 0.95, 3.15, 2.2, 2.65, 0, 0.16, 0xaaa4a1], ['N', 0.8, 3.3, -0.4, 0.2, 0, 0.5, 0x9c9794], ...[1.1, 1.75, 2.7].map((u) => ['N', u, u + (u === 1.75 ? 0.75 : 0.32), 3, 3.6, 0, 0.03, 0x2a2c30]),
    ['N', 10.3, 10.55, -0.4, 2.8, 0, 0.1, NAVY], ['N', 9.2, 12.7, 2.7, 2.85, 0, 0.1, NAVY],
    ['N', 4.4, 13.6, 3.95, 4.95, 1.9, 7, NAVY],
    // the pillar of the canopy, yellow at its foot, and the pump beside it
    ['N', 9.6, 10.25, 1, 3.95, 4.3, 4.95, 0xe6e8e9], ['N', 9.57, 10.28, -0.4, 1, 4.27, 4.98, 0xf0b429], ['N', 7, 11.6, -0.4, 0.14, 4.1, 5.2, 0xb9babb], ['N', 7.5, 8.9, 0.14, 1.95, 4.35, 4.95, 0xe9ebec], ['N', 7.4, 11.4, 2.75, 3.3, 4.5, 4.8, NAVY],
    ['N', 15.12, 15.38, 4.15, 7.4, 5.6, 7.2, NAVY], ['N', 15.12, 15.38, -0.4, 3.05, 5.6, 7.2, NAVY], ['N', 15.17, 15.33, 3.05, 4.15, 5.85, 6.01, NAVY], ['N', 15.17, 15.33, 3.05, 4.15, 6.79, 6.95, NAVY], ['W', 5.3, 5.5, 3.6, 10.6, 0, 0.25, 0xdcdddc], ['W', 5.9, 6.1, 3.6, 10.6, 0, 0.25, 0xdcdddc], ['W', -0.02, 7, 3.4, 3.5, 0, 0.12, 0xd2d4d5], ['N', 4.6, 5.3, 0, 1.1, 0.3, 0.9, 0x3a3d42],
  ],
  floors: [['N', [[4.5, 2], [13.5, 2], [13.5, 6.9], [4.5, 6.9]], 3.93, false, 0xf0f1f1]],
  rails: [['N', 0.2, 17.3, 11.15, 0.85, 0.5, 'ornate', 0x54585c], ['W', 0.3, 5.2, 11.15, 0.85, 0.5, 'ornate', 0x54585c]], sun: true,
  sweeps: [{ path: [['N', 1.2], ['N', 16.1]], col: 0xf1f1ef, profile: [[0, 10.9], [1.25, 10.92], [1.25, 11.12], [0, 11.15]] }],
  boards: [['N', 4.4, 13.6, 3.97, 4.93, 7.02, 'canopy', 0.6], ['Cw', 0, 5.1, 3.97, 4.93, 0.02, 'end', 0.6], ['Ce', 0, 5.1, 3.97, 4.93, 0.02, 'end', 0.6], ...['Tw', 'Te'].flatMap((f) => [[f, 0, 1.6, 4.15, 7.4, 0.02, 'totem', 0.6], [f, 0, 1.6, 0, 3.05, 0.02, 'foot', 0.4]]),
    ['N', 3.65, 7, 0, 3.35, 0.05, 'mini', 0.25], ['N', 7.15, 9.25, 0, 2.7, 0.05, 'green', 0.35], ['N', 9.9, 13, 2.95, 3.6, 0.13, 'extras', 0.4], ['N', 12.75, 13.65, 1.9, 2.8, 0.05, 'flower', 0.1], ['N', 7.5, 8.9, 0.15, 1.95, 4.97, 'pump', 0.15], ['N', 7.4, 11.4, 2.76, 3.29, 4.82, 'small', 0.5]],
  pictures: { canopy: [640, 67, aegean(0.36, 0.44)], end: [350, 66, aegean(0.24, 0.44)], totem: [170, 345, totem], foot: [130, 248, foot], mini: [250, 250, mini], green: [200, 257, green], extras: [300, 63, extras], flower: [90, 90, (g, w, h) => (ground(g, w, h, '#e6e8e9'), flower(g, w / 2, h / 2, w * 0.46))], pump: [130, 167, pump], small: [380, 50, aegean(0.27, 0.6)] },
  street: [['clear', 'N', 20.2, 8.6, 2, 'tree'], ['scooter', 'N', 0.6, 2.6, 90]],
  glows: [['N', 9, 4, 6, 2.2, 2.2, 2.2], ['N', 13, 1.4, 3, 2, 2, 1.9]],
};

/* The sooty block across Βατάτζη: grill, paints and scooters */
const SOOT = 0xb3a698, CHALK = 0xe6e3de, B1 = 5, BF = 3.15;
const grill = (g, w, h) => { ground(g, w, h, '#33373c'), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w / 2, h * 0.19, w * 0.96, 'fat', h * 0.36, '#dedbd2'); for (let k = 0; k < 7; k++) { const x = w * (0.08 + 0.135 * k); if (k === 3) continue; (g.fillStyle = '#e9e2d2'), g.beginPath(), g.ellipse(x, h * 0.55, w * 0.055, h * 0.13, 0, 0, 7), g.fill(), (g.fillStyle = ['#b8412e', '#c9772e', '#8a4a24'][k % 3]), g.beginPath(), g.ellipse(x, h * 0.54, w * 0.036, h * 0.08, 0, 0, 7), g.fill(); } says(g, '66', w * 0.49, h * 0.55, 80, 'fat', h * 0.4, '#f08a2a'), (g.fillStyle = '#b5262e'), g.fillRect(0, h * 0.74, w, h * 0.26), says(g, 'ΤΑ ΠΑΝΤΑ ΣΤΑ ΚΑΡΒΟΥΝΑ', w * 0.45, h * 0.875, w * 0.84, 'plain', h * 0.19, '#f3ede4'), (g.fillStyle = '#4f9a3a'), g.beginPath(), g.ellipse(w * 0.92, h * 0.74, w * 0.05, h * 0.1, -0.5, 0, 7), g.fill(); };
const dishes = (across, down, back) => (g, w, h) => { ground(g, w, h, back); for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) { const x = ((i + 0.5) * w) / across, y = ((j + 0.5) * h) / down, q = Math.min(w / across, h / down); (g.fillStyle = '#f4f0e6'), g.beginPath(), g.ellipse(x, y, q * 0.42, q * 0.32, 0, 0, 7), g.fill(), (g.fillStyle = ['#c9402e', '#d9922e', '#7a9a3a', '#a85a2c'][(i + 2 * j) % 4]), g.beginPath(), g.ellipse(x, y, q * 0.28, q * 0.2, 0, 0, 7), g.fill(); } };
const paints = (g, w, h) => { ground(g, w, h, '#c22a35'), says(g, 'ΧΡΩΜΑΤΑ · ΚΛΕΙΔΙΑ', w / 2, h * 0.15, w * 0.9, 'plain', h * 0.17, '#f1e6e0'), (g.fillStyle = '#7e2028'), g.fillRect(0, h * 0.28, w, h * 0.04), (g.fillStyle = 'rgba(120,20,30,.35)'); for (let x = 6; x < w; x += 7) g.fillRect(x, h * 0.34, 3, h * 0.45); print(g, w * 0.05, h * 0.86, w * 0.9, 1, 1, '#ecd3cf', 5, 6); };
const wheels = (g, w, h) => {
  ground(g, w, h, '#ecebe8');
  for (const x of [0.18, 0.81]) { says(g, 'motoχώρος', w * x, h * 0.7, w * 0.33, 'round', h * 0.44, '#343a86'), (g.strokeStyle = '#c9303a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * (x - 0.07), h * 0.44), g.lineTo(w * (x - 0.03), h * 0.24), g.lineTo(w * (x + 0.01), h * 0.42), g.lineTo(w * (x + 0.05), h * 0.36), g.stroke(), (g.fillStyle = '#c9303a'), g.beginPath(), g.arc(w * (x - 0.02), h * 0.14, h * 0.09, 0, 7), g.fill(); }
  (g.strokeStyle = '#a8323a'), (g.lineWidth = 3), g.strokeRect(w * 0.37, 4, w * 0.25, h - 8), says(g, 'SERVICE', w * 0.495, h * 0.3, w * 0.22, 'plain', h * 0.42, '#6b6d70'), says(g, 'MOTO', w * 0.42, h * 0.74, w * 0.08, 'plain', h * 0.2, '#6b6d70'), says(g, 'SCOOTER', w * 0.565, h * 0.74, w * 0.1, 'plain', h * 0.2, '#6b6d70');
  (g.strokeStyle = '#c9303a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.468, h * 0.56), g.lineTo(w * 0.502, h * 0.9), g.moveTo(w * 0.502, h * 0.56), g.lineTo(w * 0.468, h * 0.9), g.stroke();
};
const makes = (g, w, h) => { ground(g, w, h, '#e9e8e4'); [['METZELER', '#2c3686', '#fff'], ['PIRELLI', '#e9b92e', '#b3262e'], ['MICHELIN', '#2c3f96', '#fff'], ['BRIDGESTONE', '#f4f4f1', '#1d1d1f']].forEach(([t, b, c], k) => { (g.fillStyle = b), g.fillRect(4, 4 + (k * h) / 4, w - 8, h / 4 - 8), says(g, t, w / 2, (k + 0.5) * (h / 4), w * 0.84, 'fat', h * 0.11, c); }); };
const wall = (g, w, h) => { ground(g, w, h, '#a8957f'); const r = dice(6); for (let k = 0; k < 24; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '70,58,46' : '205,190,170'},.09)`), g.fillRect(w * r(), h * r() * 0.6, 20 + 60 * r(), h * r()); };
const film4 = (g, w, h) => { ground(g, w, h, '#dedbd2'); for (let k = 0; k < 4; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8e9a94'), f.addColorStop(1, '#6d7873'), (g.fillStyle = f), g.fillRect((k * w) / 4 + 4, 5, w / 4 - 8, h - 10); } };
const sooty = {
  name: 'alexandras-vatatzi block', at: AT, seed: 14535, levels: 6, gf: B1, fh: BF, back: 0, first: 2, flats: { rail: 'bars', iron: 0x5d6066, cloth: false }, worn: { N: 0.4, E: 0.25 }, paint: CHALK, slab: [0.2, 0xa9a49c],
  ring: [[-41.5, 7.9, 1], [-18.3, 12.6, 2], [-26, 29.1, 1], [-30.9, 32.1, 1], [-42.4, 12.5, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[4.5, 'flats', { tint: 0xb5b0a9 }], [8.2, 'blind', { tint: SOOT }], [15.9, 'flats', { tint: CHALK }], [19, 'blind', { tint: 0x93877a }], [23.67, 'flats', { tint: 0xb9c0c6 }]], 1: [[18.21, 'blind', { tint: 0xd6bd9f }]] },
  plain: [['N', 0, null, -0.8, B1, 0, 0xad9c8d], ['E', 0, null, -0.8, B1, 0, 0xccb698]],
  panes: [['N', 1.6, 4.6, 0, 2.5, 0.05, BIG, SMALL], ['N', 9.6, 11.4, 0, 2.7, 0.05, DOOR], ['N', 11.8, 14.4, 0.6, 2.7, 0.05, BIG, OFFICE], ['E', 14.81, 17.71, 0.6, 2.2, 0.05, BIG, OFFICE]],
  boxes: [
    ['N', -0.9, 23.7, B1 - 0.22, B1 + 0.1, 0, 1.5, 0xc4c1ba], ['E', -0.19, 19.71, B1 - 0.22, B1 + 0.1, 0, 1.1, 0xc0b9ac], ['N', -0.6, 23.7, B1 + 5 * BF - 0.02, B1 + 5 * BF + 0.2, 0, 1.3, 0xb3ada3], ['E', -0.19, 19.51, B1 + 5 * BF - 0.02, B1 + 5 * BF + 0.2, 0, 0.9, 0xb3a896],
    ...[4.85, 9.1, 15, 19.9, 23.3].map((u) => ['N', u - 0.2, u + 0.2, -0.6, u < 15 ? B1 - 0.25 : 4.05, 0, 0.15, 0x94867a]), ['E', 13.81, 14.21, -0.6, B1 - 0.25, 0, 0.2, 0x8f7d69], ['E', 16.41, 16.71, B1, B1 + 5 * BF, 0, 0.2, 0x9c8871],
    ['N', 0, 5, 3.35, 4.7, 0, 0.12, 0x33373c], ['N', 15, 23.5, 4.1, 4.65, 0, 0.12, 0xb93540], ['N', 15, 23.5, 2.95, 3.95, 0, 0.2, 0xecebe8], ['N', 9.2, 9.35, 0, 1, 1, 3.2, 0xb9bab8],
    ['N', 9.6, 15, -0.4, 0.55, 2.9, 3.1, 0xa8a49b], ['N', 16, 18.5, -0.4, 0.55, 2.9, 3.1, 0xa8a49b],
    ...each(5, B1, BF, (y) => [5, 16.2].map((u) => ['N', u, u + 2.2, y + 0.85, y + 0.95, 0, 0.12, 0xc9c4ba])),
    ['E', 9.41, 10.21, B1 + 1.7, B1 + 2.3, 0.05, 0.4, 0xdedcd4], ['E', 9.41, 10.21, B1 + BF + 1.7, B1 + BF + 2.3, 0.05, 0.4, 0xdedcd4], ['E', 4.41, 5.21, B1 + BF + 1.5, B1 + BF + 2.1, 0.05, 0.4, 0xdedcd4],
  ],
  cloths: [['N', 0.3, 4.4, B1 + BF + 2.75, 1.25, 1.4, 0xb3b1ae], ['N', 8.4, 12.4, B1 + BF + 2.75, 1.25, 1.2, 0xaaa8a6], ['E', 14.21, 15.91, B1 + 2 * BF + 2.5, 0.9, 0.5, 0x3a3a3c], ['E', 14.21, 15.91, B1 + 3 * BF + 2.5, 0.9, 0.5, 0x3a3a3c]], sun: true,
  rails: [['N', -0.8, 23.6, B1 + 0.1, 0.95, 1.45, 'bars', 0x5d6066], ['N', 9.6, 15, 0.55, 0.7, 3, 'bars', 0xd2d3d0], ['N', 16, 18.5, 0.55, 0.7, 3, 'bars', 0xd2d3d0], ['N', 0.3, 23.3, B1 + 5 * BF + 0.2, 0.8, 0.3, 'bars', 0xc9c6be]],
  hedges: [['N', 10, 14.6, 2.3, 1.6], ['N', 16.2, 18, 2.3, 1.7]],
  boards: [['N', 0.02, 4.98, 3.37, 4.68, 0.14, 'grill', 0.4], ['N', 1.4, 4.8, 2.6, 2.95, 0.12, 'plates', 0.4], ['N', 0.35, 1.3, 0.9, 2.6, 0.06, 'menu', 0.15], ['N', 5.15, 8.7, 3, 4.65, 0.06, 'paints', 0.15], ['N', 5.4, 8.6, -0.1, 2.5, 0.05, 'pale'], ['N', 15.02, 23.48, 4.12, 4.63, 0.14, 'tyres', 0.2], ['N', 15.02, 23.48, 2.97, 3.93, 0.22, 'wheels', 0.3], ['N', 15.4, 18.3, -0.1, 2.9, 0.05, 'grey'], ['N', 18.6, 21.4, -0.1, 2.9, 0.05, 'grey'], ['N', 21.6, 23.1, 0.5, 2.8, 0.05, 'makes', 0.1],
    ['E', 14.21, 17.81, 2.9, 4, 0.05, 'panes4'], ['E', 7.21, 12.81, 2.9, 4.1, 0.05, 'panes4'], ['E', 4.41, 10.81, 0.3, 2.7, 0.04, 'spray'], ['E', 2.81, 3.81, 0, 2.1, 0.05, 'brown'], ['E', 1.21, 2.11, 0, 2.05, 0.05, 'iron'], ['E', 3.31, 4.01, 3.5, 4.2, 0.05, 'hole'],
    ...each(5, B1, BF, (y, k) => [['N', 5.4, 7.1, y + 0.95, y + 2.45, 0.05, ['dark', 'dark', 'clear', 'half', 'clear'][k], k === 2 ? 0.5 : 0], ['N', 16.5, 18.1, y + 0.95, y + 2.45, 0.05, ['clear', 'clear', 'dark', 'half', 'dark'][k], k === 1 ? 0.5 : 0], ['E', 14.21, 16.01, y + 1, y + 2.4, 0.05, k % 2 ? 'half' : 'dark'], ['E', 11.11, 12.41, y + 1.1, y + 2.2, 0.05, 'half'], ['E', 7.11, 9.01, y + 0.95, y + 2.35, 0.05, k % 3 ? 'dark' : 'clear', k === 3 ? 0.5 : 0], ['E', 4.11, 5.21, y + 1.1, y + 2.2, 0.05, 'half'], ['E', 2.81, 3.61, y + 1, y + 2.1, 0.05, 'lattice']])],
  pictures: { grill: [520, 138, grill], plates: [300, 31, dishes(8, 1, '#a9bf4a')], menu: [84, 150, dishes(2, 4, '#e4e2dc')], paints: [340, 158, paints], pale: [160, 130, roller('#b4b2b8')], tyres: plate(700, 42, '#b93540', [['ΕΛΑΣΤΙΚΑ - ΑΞΕΣΟΥΑΡ - ΑΝΤΑΛΛΑΚΤΙΚΑ - SERVICE', 0.53, 'slab', 32, '#efe6e2']]), wheels: [690, 78, wheels], grey: [150, 155, roller('#6f7074')], makes: [150, 230, makes], panes4: [220, 58, film4],
    spray: [400, 150, spray(wall, ['#1b1a1c', '#2a2422'], '#d9c23a', '#5aa3cf', 5, true)], brown: [60, 126, (g, w, h) => (ground(g, w, h, '#6a4c38'), (g.fillStyle = '#573d2c'), g.fillRect(8, 8, w - 16, h - 16))], iron: [54, 123, roller('#4c453c', 9)], hole: [48, 48, (g, w, h) => { ground(g, w, h, '#a8957f'), (g.fillStyle = '#1c1a18'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.42, 0, 7), g.fill(); }],
    lattice: [48, 66, (g, w, h) => { ground(g, w, h, '#4a4138'), (g.strokeStyle = '#d2c6b2'), (g.lineWidth = 4); for (let x = -h; x < w; x += 15) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); }],
    dark: [90, 78, sash('#cfcac0', '#4d4540', 0.8)], half: [90, 78, sash('#cfcac0', '#8d8478', 0.45)], clear: [90, 78, sash('#d9d5cc', '#8d8478', 0.05)] },
  street: [['clear', 'N', -2.2, 8.1, 2, 'tree'], ['kiosk', 'N', 14.3, 7.1, 2.8], ['orange', 'N', 11.2, 2.1, 1.2], ['orange', 'N', 13.8, 2.1, 1.2], ['mulberry', 'N', 3.5, 8, 0.5], ['mulberry', 'N', 6.7, 8, 0.5], ['mulberry', 'N', 21.4, 8, 0.5], ['scooter', 'N', 5.6, 2.6, 90], ['scooter', 'N', 7.2, 2.6, 90]],
  glows: [['N', 3.1, 1.4, 3, 2.5, 1.9, 1.1]],
};

/* Behind the station: tyres in blue, paints in red */
const MILK = 0xdedacf, D1 = 5.4, DF = 3;
const vulcan = (g, w, h) => { ground(g, w, h, '#1f2a5e'), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let x = 0; x < w; x += 24) g.fillRect(x, 0, 3, h); says(g, 'ΛΑΣΤΙΧΑ: ΜΟΤΟΣΥΚΛΕΤΤΑΣ - ΑΥΤΟΚΙΝΗΤΟΥ', w / 2, h * 0.17, w * 0.92, 'plain', h * 0.17, '#e3b73a'), blurred(g, w * 0.09, h * 0.47, w * 0.09, h * 0.2, 3, '#ecebe6', 4), blurred(g, w * 0.51, h * 0.49, w * 0.62, h * 0.32, 7, '#ecebe6', 9), says(g, 'ΒΟΥΛΚΑΝΙΖΑΤΕΡ - ΖΥΓΟΣΤΑΘΜΙΣΗ', w / 2, h * 0.84, w * 0.9, 'plain', h * 0.13, '#c9a84a'); };
const tyremen = (g, w, h) => { ground(g, w, h, '#233a94'), (g.fillStyle = '#e8862e'), g.fillRect(w * 0.02, h * 0.18, w * 0.38, h * 0.64), says(g, 'Continental', w * 0.19, h * 0.52, w * 0.3, 'slab', h * 0.42, '#2b1c12'), says(g, 'MICHELIN', w * 0.81, h * 0.48, w * 0.32, 'fat', h * 0.5, '#f0f1f4'), (g.fillStyle = '#f0f1f4'); for (const [x, y, r] of [[0.61, 0.26, 0.13], [0.61, 0.5, 0.2], [0.58, 0.76, 0.14], [0.64, 0.76, 0.14], [0.645, 0.4, 0.09]]) g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.fill(); };
const chain = (g, w, h) => { roller('#23337e', 8)(g, w, h), (g.fillStyle = '#2a2826'), g.fillRect(0, h * 0.2, w, h * 0.42), (g.strokeStyle = '#b99a4a'), (g.lineWidth = 1.4), g.save(), g.beginPath(), g.rect(0, h * 0.2, w, h * 0.42), g.clip(); for (let x = -h; x < w; x += 9) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); g.restore(); };
const trades = (g, w, h) => { ground(g, w, h, '#aebfc4'), ['ΧΡΩΜΑΤΑ', 'ΚΛΕΙΔΙΑ', 'ΣΙΔΗΡΙΚΑ', 'ΕΡΓΑΛΕΙΑ', 'ΕΠΙΣΚΕΥΗ', 'ΡΟΛΩΝ'].forEach((t, k) => says(g, t, w * 0.66, h * (0.1 + 0.16 * k), w * 0.5, 'plain', h * 0.12, '#a83a40')), (g.fillStyle = '#4a5a72'), g.fillRect(0, 0, w * 0.13, h), (g.fillStyle = '#7f8f9c'), g.fillRect(w * 0.16, 0, w * 0.12, h); };
const tyres = {
  name: 'alexandras-vatatzi tyres', at: AT, seed: 14541, levels: 6, gf: D1, fh: DF, back: 0, first: 1, flats: { rail: 'bars', iron: 0x5d6066, cloth: false }, worn: 0.3, paint: MILK, slab: [0.25, 0xd6d3ca],
  ring: [[0.1, 36.1, 2], [-2.3, 32.2, 2], [-0.5, 31, 2], [-3.7, 27.3, 0], [-3.6, 24.7, 0], [4.6, 15.9, 1], [13, 28, 0]],
  frames: { N: { wall: 5 } },
  storeys: { 5: [[1, 'blind'], [12.4, 'flats', { deep: 1.3 }], [14.73, 'blind']] },
  plain: [['N', 0, 7.2, -0.8, D1, 0, 0x5f6268], ['N', 7.2, null, -0.8, D1, 0, 0xc4c1bb]],
  panes: [['N', 7.8, 9.8, 0, 2.5, 0.05, DOOR]],
  boxes: [['N', -0.1, 14.8, D1 - 0.22, D1 + 0.12, 0, 1.5, 0xd2cfc7], ['N', 0.6, 6.9, 3.45, 4.85, 0, 0.25, 0x1f2a5e], ['N', 0.2, 7.2, 2.75, 3.35, 0, 0.3, 0x233a94], ['N', 3.35, 3.9, -0.5, 2.75, 0, 0.1, 0x233a94], ['N', 0.2, 0.65, -0.5, 2.75, 0, 0.1, 0xb9babb], ['N', 7, 7.5, -0.5, 5.1, 0, 0.15, 0xb3b1ac], ['N', 10.1, 10.6, -0.5, 5.1, 0, 0.2, 0xcac7c1], ['N', 7.3, 11, 3.05, 3.25, 0, 1.3, 0xdedbd4],
    ['N', 7.8, 8.7, 3.3, 4, 0.4, 0.8, 0xdddbd4], ['N', 9.4, 10.2, 3.3, 3.9, 0.4, 0.8, 0xdddbd4], ['N', 10.6, 13.9, 2.8, 3.25, 0, 0.15, 0xb8303a]],
  cloths: [['N', 6.3, 12.2, D1 + 5 * DF - 0.3, 1.3, 0.9, 0xdedcd4], ['N', 6.3, 12.2, D1 + 3 * DF - 0.3, 1.3, 0.9, 0xd9d7cf]], sun: true,
  rails: [['N', 1, 12.4, D1 + 5 * DF + 0.25, 0.9, 1.1, 'bars', 0x5d6066]],
  sweeps: [{ path: [['N', 0.9], ['N', 12.5]], col: 0xd6d3ca, profile: [[0, D1 + 5 * DF - 0.05], [1.3, D1 + 5 * DF], [1.3, D1 + 5 * DF + 0.24], [0, D1 + 5 * DF + 0.27]] }],
  boards: [['N', 0.62, 6.88, 3.47, 4.83, 0.27, 'vulcan', 0.4], ['N', 0.22, 7.18, 2.77, 3.33, 0.32, 'tyremen', 0.5], ['N', 0.65, 3.35, -0.1, 2.75, 0.05, 'chain', 0.1], ['N', 3.9, 6.9, -0.1, 2.75, 0.05, 'chain', 0.1], ['N', 7.7, 9.9, 3.45, 4.9, 0.05, 'pipes'], ['N', 10.7, 13.8, 3.35, 4.95, 0.05, 'trades', 0.1], ['N', 10.62, 13.88, 2.82, 3.23, 0.17, 'red', 0.4], ['N', 10.75, 13.5, -0.1, 2.75, 0.05, 'btm'], ['N', 13.65, 14.45, 0.4, 2.7, 0.05, 'list', 0.1]],
  pictures: { vulcan: [600, 130, vulcan], tyremen: [600, 48, tyremen], chain: [150, 150, chain], pipes: [120, 80, (g, w, h) => { ground(g, w, h, '#8d8f8e'), (g.fillStyle = '#d9dad7'); for (let x = 4; x < w; x += 17) g.fillRect(x, 0, 9, h); }], trades: [260, 134, trades], red: plate(360, 45, '#b8303a', [['ΧΡΩΜΑΤΟΠΩΛΕΙΟ 66', 0.54, 'slab', 32, '#f1e8e4']]), btm: [180, 187, spray(roller('#8b8f95', 9), ['#2f8f86', '#7d3f7f', '#3a7f9a'], '#e4e2dc', 'rgba(70,40,60,.35)', 22, false)], list: [70, 201, (g, w, h) => { ground(g, w, h, '#c5303c'); for (const y of [0.04, 0.3, 0.52, 0.8]) print(g, 6, h * y, w * 0.8, 3, 9, '#efd6d2', 60 * y + 3, 4); }] },
  glows: [['N', 8.8, 1.3, 2.4, 1.4, 1.3, 1]],
};

/* The sharp corner to the east: a pharmacy under round balconies */
const IVORY = 0xd8d0b6, TEAL = 0x3f9a8f, E1 = 4.4, EF = 3.05;
const pharmacy = (g, w, h) => { ground(g, w, h, '#4a9d92'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.62, h * 0.54, w * 0.4, 'plain', h * 0.6, '#e6efe9'), (g.fillStyle = '#2f7f75'), g.fillRect(0, h * 0.9, w, h * 0.1); };
const lattice = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59615f'), f.addColorStop(1, '#2f3534'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(12); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d9d6cc', '#9ab8b0', '#c9a87a'][k % 3]), g.fillRect(w * r() * 0.9, h * (0.3 + 0.5 * r()), 22, 16); g.strokeStyle = 'rgba(222,222,214,.85)', (g.lineWidth = 1.8); for (let x = -h; x < w; x += 12) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); (g.fillStyle = '#dcdad3'); for (let x = 0; x <= 1; x += 0.25) g.fillRect(w * x - 4, 0, 8, h); };
const checks = (g, w, h) => { ground(g, w, h, '#e4e2dc'), (g.fillStyle = '#1f1f21'); for (let x = 0; x < 3; x++) for (let y = 0; y < 14; y++) if ((x + y) % 2) g.fillRect((x * w) / 3, (y * h) / 14, w / 3, h / 14); (g.fillStyle = '#d9822e'), g.fillRect(0, h * 0.45, w, h * 0.24); };
const chemist = {
  name: 'alexandras-vatatzi pharmacy', at: AT, seed: 7153, levels: 7, gf: E1, fh: EF, back: 1, first: 1, flats: { rail: 'bars', iron: 0x66727c, cloth: false }, worn: 0.35, paint: IVORY, slab: [0.38, 0xa9a7a8],
  ring: [[44.8, 39.3, 1], [33.6, 45.9, 1], [20.7, 25.3, 1], [21.8, 19.2, 1], [36.4, 22.3, 0], [35.7, 26.6, 0], [38, 29.8, 2], [36.1, 30.9, 2], [37.9, 34.3, 2], [40.2, 32.8, 0]],
  frames: { V: { wall: 1 }, W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 1: [[3.4, 'blind'], [10.6, 'flats', { deep: 1.4 }], [13.4, 'blind'], [21, 'flats', { deep: 1.4 }], [24.31, 'blind']], 2: [[6.2, 'flats', { deep: 1.4 }]], 3: [[5.4, 'blind'], [14.93, 'flats', { deep: 1.4 }]] },
  plain: [['N', 0, 6.2, -0.8, E1, 0, 0x6d6c6a], ['N', 6.2, null, -0.8, E1, 0, 0x8f8f8d], ['W', 0, null, -0.8, E1, 0, 0x8f8f8d], ['V', 0, null, -0.8, E1, 0, 0xd2c6a4]],
  panes: [['N', 0.4, 1.9, 0, 2.7, 0.04, SHOP, SMALL], ['N', 2.4, 5.6, 0, 2.7, 0.04, BIG, SMALL], ['N', 6.8, 14.4, 0.2, 2.65, 0.04, BIG, PHARMACY, 2], ['W', 0.6, 3.4, 0.2, 2.65, 0.04, BIG, PHARMACY], ['V', 6.2, 7.6, 0, 2.6, 0.04, DOOR]],
  boxes: [['N', 6.1, 15.05, 2.75, 3.35, 0, 0.22, TEAL], ['W', -0.2, 4.3, 2.75, 3.35, 0, 0.22, TEAL], ['N', 14.5, 14.95, -0.6, 4, 0, 0.12, 0xc4c2bb], ['W', 0, 0.4, -0.6, 4, 0, 0.12, 0xc4c2bb], ['W', 3.6, 4, -0.6, 4, 0, 0.12, 0xc4c2bb],
    ['N', 0, 6, 3, 3.6, 0, 0.2, 0xd9b8a4], ['V', 6, 7.8, 2.7, 2.85, 0, 0.7, 0xd9d3c0], ['N', 12.6, 12.72, 3.35, 4, 0.2, 1, 0x2c6f64], ...[0.15, 2.15, 5.85].map((u) => ['N', u - 0.14, u + 0.14, -0.5, 3, 0, 0.1, 0xdad8d1]),
    ...each(5, E1, EF, (y) => [['N', 3.2, 5.3, y - 0.05, y + 0.95, 0, 0.22, 0xc9c3b4]])],
  cloths: [['N', 5.5, 15.2, E1 + 2.85, 1.65, 2, 0x3f8168], ['W', -0.4, 6.2, E1 + 2.85, 1.65, 2, 0x3f8168], ['N', 3.1, 5.3, E1 + 2.5, 0.8, 0.5, 0x3f8168], ['N', 0.1, 1.4, E1 + 2.4, 0.7, 0.4, 0x3f8168], ['N', -0.2, 6, 3.9, 1.7, 0.55, 0xd9d5ca], ['V', 3.6, 10.4, E1 + 2.75, 1.5, 0.9, 0x5a7f84]], sun: true,
  // the short hoops at the kerb, with the gaps that the photographs show
  rails: [['N', 5.6, 7.6, -0.1, 0.95, 7.2, 'bars', 0x2e2b28], ['N', 10.2, 12.1, -0.1, 0.95, 7.2, 'bars', 0x2e2b28], ['N', 0, 14.9, E1 + 6 * EF + 0.1, 0.8, 0.1, 'bars', 0x9a9890]],
  sweeps: [{ path: [['N', 5.4], ['N'], ['W', null]], col: 0xa9a7a8, profile: [[0, E1 + 6 * EF - 0.2], [1.4, E1 + 6 * EF - 0.15], [1.4, E1 + 6 * EF + 0.1], [0, E1 + 6 * EF + 0.12]] }],
  boards: [['N', 6.12, 15.03, 2.77, 3.33, 0.24, 'pharmacy', 0.4], ['W', 0, 4.2, 2.77, 3.33, 0.24, 'teal', 0.3], ['W', 1.2, 2.8, 2.9, 3.85, 0.26, 'cup', 0.4], ['N', 6.8, 14.4, 0.2, 2.65, 0.06, 'lattice', 0.15], ['W', 0.6, 3.4, 0.2, 2.65, 0.06, 'lattice2', 0.15], ['N', 6.8, 14.4, 3.45, 3.95, 0.05, 'top'], ['N', 0.05, 5.95, 3.02, 3.58, 0.22, 'moto', 0.2], ...[0.01, 2.01, 5.71].map((u) => ['N', u, u + 0.28, 0, 2.9, 0.12, 'checks']),
    ['V', 0.6, 3, 2.1, 3.3, 0.05, 'shut'], ['V', 3.4, 5.4, 2.1, 3.3, 0.05, 'shut'], ['V', 8.6, 10.8, 2.1, 3.3, 0.05, 'shut'], ['V', 12, 14.6, 2.1, 3.3, 0.05, 'shut'], ['V', 16, 18.6, 2.1, 3.3, 0.05, 'shut'],
    ...each(5, E1, EF, (y, k) => [['N', 0.4, 1.2, y + 0.95, y + 2.25, 0.05, 'slim'], ['N', 3.3, 5.2, y + 0.98, y + 2.5, 0.05, k % 2 ? 'win' : 'shut', k === 1 ? 0.5 : 0], ['V', 1, 2.7, y + 0.98, y + 2.4, 0.05, k % 2 ? 'shut' : 'win', k === 2 ? 0.5 : 0], ['V', 11.1, 12.9, y + 0.98, y + 2.4, 0.05, k % 2 ? 'win' : 'shut'], ['V', 21.8, 23.5, y + 0.98, y + 2.4, 0.05, 'shut']])],
  pictures: { pharmacy: [640, 40, pharmacy], teal: plate(270, 36, '#4a9d92', []), cup: [150, 89, (g, w, h) => { ground(g, w, h, '#8f8f8d'), (g.fillStyle = '#4a9d92'), g.beginPath(), g.ellipse(w / 2, h, w * 0.5, h * 0.96, 0, Math.PI, 0), g.fill(), (g.strokeStyle = '#e6efe9'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.36, h * 0.17, 0.1, Math.PI - 0.1), g.moveTo(w / 2, h * 0.52), g.lineTo(w / 2, h * 0.76), g.moveTo(w * 0.42, h * 0.78), g.lineTo(w * 0.58, h * 0.78), g.stroke(); }], lattice: [460, 148, lattice], lattice2: [200, 175, lattice], top: [320, 21, film4],
    moto: plate(420, 40, '#d9b8a4', [['ΕΛΑΣΤΙΚΑ ΜΟΤΟ - AUTO', 0.54, 'plain', 29, '#7d3a34']]), checks: [24, 240, checks], slim: [48, 78, sash('#e2ddce', '#8d8478', 0.1)], win: [100, 80, sash('#e2ddce', '#8d8478', 0.1)], shut: [100, 80, sash('#e2ddce', '#6e5f55', 0.85)] },
  street: [['clear', 'N', 10.2, 6.8, 2, 'tree'], ['mulberry', 'N', 11.1, 6.5, 1.1], ['mulberry', 'N', -0.2, 6.5, 0.9], ['mulberry', 'N', 2.8, 6.5, 0.5]],
  glows: [['N', 10.5, 1.4, 3.6, 1.6, 2.3, 1.9], ['N', 4, 1.3, 2.8, 2, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_20': { 14539: station, 14535: sooty, 14541: tyres, 7153: chemist } };
