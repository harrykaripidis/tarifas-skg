// Πατησίων and Στουρνάρη, measured on panoramas of 2023 (Mapillary 256356647003163, 3172259779745089, 1621459288374701, 955527425568013, 266501679205339, 1249538856444611, 1387167951856613, 960443968523655, 2544330405716662).
// The Polytechnic on the fourth corner is among the famous buildings.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-402, -1330];
/** The same pictures with fewer pixels. They all lie on one sheet, so none may paint over its edge. */
const less = (s, all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.beginPath(), g.rect(0, 0, Math.round(w * s), Math.round(h * s)), g.clip(), g.scale(s, s), draw(g, w, h), g.restore(); }]]));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Letters as they are sprayed: swollen, each at its own angle and half over the next. */
function sprayed(g, text, x, y, wide, size, fill, line) {
  const n = text.length, step = Math.min(wide / n, size * 0.86);
  g.lineJoin = 'round';
  for (const pass of [0, 1]) [...text].forEach((c, k) => {
    g.save(), g.translate(x + (k - (n - 1) / 2) * step, y + (k % 2 ? -1 : 1) * size * 0.08), g.rotate(((k * 7) % 5 - 2) * 0.09), g.scale(1.12, 1.3 + 0.12 * (k % 3));
    if (!pass) says(g, c, 0, 0, step * 1.3, 'fat', size, line), (g.strokeStyle = line), (g.lineWidth = size * 0.26), g.strokeText(c, 0, 0, step * 1.3);
    else (g.strokeStyle = fill), (g.lineWidth = size * 0.07), says(g, c, 0, 0, step * 1.3, 'fat', size, fill), g.strokeText(c, 0, 0, step * 1.3), (g.fillStyle = 'rgba(255,255,255,.28)'), g.fillRect(-step * 0.3, -size * 0.3, step * 0.16, size * 0.07);
    g.restore();
  });
}
/** A roller shutter that has been written on. words: [text, x, y, width, face, size, fill, outline], places as shares of the picture */
const shutter = (back, words, seed = 3) => (g, w, h) => {
  ground(g, w, h, back);
  for (let y = 0; y < h; y += 7) (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, y, w, 2), (g.fillStyle = 'rgba(255,255,255,.08)'), g.fillRect(0, y + 3, w, 2);
  const r = dice(seed);
  g.lineCap = 'round', g.lineJoin = 'round';
  for (let k = 0; k < w / 26; k++) {
    let x = w * r(), y = h * (0.25 + 0.7 * r());
    g.strokeStyle = ['rgba(235,235,230,.55)', 'rgba(20,20,22,.6)', 'rgba(120,190,200,.45)', 'rgba(190,60,70,.45)'][k % 4], g.lineWidth = 2 + 2 * r(), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 4; q++) g.quadraticCurveTo(x + 22 * (r() - 0.3), y + 34 * (r() - 0.5), (x += 12 * r()), (y += 16 * (r() - 0.5)));
    g.stroke();
  }
  for (const [text, x, y, wide, face, size, fill, line] of words) {
    if (face === 'fat') { sprayed(g, text, w * x, h * y, w * wide, size, fill, line); continue; }
    if (line) says(g, text, w * x, h * y, w * wide, face, size, line), (g.strokeStyle = line), (g.lineWidth = size * 0.16), g.strokeText(text, w * x, h * y, w * wide);
    says(g, text, w * x, h * y, w * wide, face, size, fill);
  }
};

// ---- the grey mansion of three storeys
const GREY = '#83828b', TRIM = '#d9d7d3', SLATS = '#6f7a80';
function slats(g, x, y, w, h, col = '#6d7276') {
  (g.fillStyle = '#2c2e33'), g.fillRect(x, y, w, h);
  for (const k of [0, 1]) for (const [a, b] of [[0.03, 0.47], [0.52, 0.97]]) {
    const X = x + w * (k / 2) + 1, W = w / 2 - 2;
    (g.fillStyle = col), g.fillRect(X, y + h * a, W, h * (b - a)), (g.fillStyle = 'rgba(0,0,0,.35)');
    for (let q = y + h * a + 3; q < y + h * b - 2; q += 4) g.fillRect(X + 2, q, W - 4, 1.4);
  }
}
/** One arch of the ground floor: 3.44 m by 5.8 m. */
const arch = (door) => (g, w, h) => {
  const k = w / 3.44, Y = (m) => h - m * k, mid = w / 2, R = 1.28 * k;
  ground(g, w, h, GREY);
  (g.fillStyle = '#6f6f77'), g.fillRect(0, Y(3.7), w, h);
  (g.strokeStyle = 'rgba(0,0,0,.25)'), (g.lineWidth = 1.5);
  for (let m = 1.4; m < 3.7; m += 0.46) g.beginPath(), g.moveTo(0, Y(m)), g.lineTo(w, Y(m)), g.stroke();
  (g.fillStyle = '#b3a294'), g.fillRect(0, Y(1.1), w, h);
  (g.fillStyle = TRIM), g.beginPath(), g.arc(mid, Y(4), R + 0.32 * k, Math.PI, 0), g.lineTo(mid + R + 0.32 * k, Y(3.7)), g.lineTo(mid - R - 0.32 * k, Y(3.7)), g.fill();
  (g.strokeStyle = '#a9a7a5'), (g.lineWidth = 2), g.beginPath(), g.arc(mid, Y(4), R + 0.16 * k, Math.PI, 0), g.stroke();
  (g.fillStyle = '#25282d'), g.beginPath(), g.arc(mid, Y(4), R, Math.PI, 0), g.lineTo(mid + R, Y(3.7)), g.lineTo(mid - R, Y(3.7)), g.fill();
  (g.strokeStyle = '#5d6a78'), (g.lineWidth = 3);
  for (const x of [-0.45, 0, 0.45]) g.beginPath(), g.moveTo(mid + x * k, Y(4) - Math.sqrt(R * R - (x * k) ** 2)), g.lineTo(mid + x * k, Y(3.8)), g.stroke();
  if (door) {
    (g.fillStyle = '#3a1c1a'), g.fillRect(mid - R, Y(3.6), 2 * R, h), (g.fillStyle = '#5a2723');
    for (const x of [-0.98, 0.06]) for (const y of [3.2, 1.6]) g.fillRect(mid + x * k, Y(y), 0.92 * k, 1.3 * k);
    return;
  }
  (g.fillStyle = '#75797a'), g.fillRect(mid - R - 0.1 * k, Y(3.72), 2 * R + 0.2 * k, 0.36 * k);
  (g.fillStyle = SLATS), g.fillRect(mid - R, Y(3.36), 2 * R, h);
  (g.fillStyle = 'rgba(0,0,0,.2)');
  for (let y = Y(3.36); y < h; y += 6) g.fillRect(mid - R, y, 2 * R, 2);
  g.strokeStyle = 'rgba(40,40,46,.35)', (g.lineWidth = 2), (g.lineCap = 'round');
  const r = dice(17);
  for (let q = 0; q < 1; q++) { let x = mid - R + 2 * R * r() * 0.8, y = Y(1.3 + 0.7 * r()); g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 5; j++) g.lineTo((x += 9), y + 22 * (r() - 0.5)); g.stroke(); }
};
/** The window of the first floor under its small arch: 1.9 m by 4.1 m. */
function round(g, w, h) {
  const k = w / 1.9, Y = (m) => h - m * k, mid = w / 2, R = 0.58 * k;
  ground(g, w, h, GREY), (g.fillStyle = TRIM), g.beginPath(), g.arc(mid, Y(3.1), 0.88 * k, Math.PI, 0), g.lineTo(mid + 0.88 * k, h), g.lineTo(mid - 0.88 * k, h), g.fill();
  (g.fillStyle = '#b9b7b5'), g.fillRect(mid - 0.8 * k, Y(2.95), 0.05 * k, h), g.fillRect(mid + 0.75 * k, Y(2.95), 0.05 * k, h), g.fillRect(mid - 0.95 * k, Y(3.16), 1.9 * k, 0.06 * k);
  (g.fillStyle = '#aeadb0'), g.beginPath(), g.arc(mid, Y(3.1), R + 4, Math.PI, 0), g.lineTo(mid + R + 4, h), g.lineTo(mid - R - 4, h), g.fill();
  g.save(), g.beginPath(), g.arc(mid, Y(3.1), R, Math.PI, 0), g.lineTo(mid + R, h), g.lineTo(mid - R, h), g.clip(), slats(g, mid - R, Y(3.7), 2 * R, 3.7 * k - 0.45 * k), g.restore();
  (g.fillStyle = TRIM), g.fillRect(mid - R, Y(0.45), 2 * R, 0.45 * k);
}
/** And of the second, under its lintel: 2 m by 4 m. */
function square(g, w, h) {
  const k = w / 2, Y = (m) => h - m * k, mid = w / 2;
  ground(g, w, h, GREY), (g.fillStyle = TRIM), g.fillRect(mid - 0.82 * k, Y(3.35), 1.64 * k, h), g.fillRect(mid - 0.98 * k, Y(3.95), 1.96 * k, 0.24 * k), g.fillRect(mid - 0.88 * k, Y(3.7), 1.76 * k, 0.4 * k);
  (g.fillStyle = '#a5a3a2'), g.fillRect(mid - 0.98 * k, Y(3.71), 1.96 * k, 0.05 * k), (g.fillStyle = '#8f8e95');
  for (const x of [-0.72, 0.6]) g.fillRect(mid + x * k, Y(3.2), 0.12 * k, 2.6 * k);
  slats(g, mid - 0.52 * k, Y(3.25), 1.04 * k, 2.8 * k), (g.fillStyle = '#8f8e95'), g.fillRect(mid - 0.5 * k, Y(0.38), 1 * k, 0.3 * k);
}
function banner(g, w, h) {
  ground(g, w, h, '#b7b2a4');
  g.strokeStyle = 'rgba(70,84,88,.35)', (g.lineWidth = 1.5), g.strokeRect(w * 0.27, h * 0.16, w * 0.48, h * 0.46), g.beginPath(), g.arc(w * 0.51, h * 0.39, w * 0.27, 0, 7), g.stroke();
  g.strokeStyle = '#3d4b50', (g.lineWidth = w * 0.085), (g.lineCap = 'butt'), (g.lineJoin = 'miter');
  g.beginPath(), g.moveTo(w * 0.28, h * 0.25), g.quadraticCurveTo(w * 0.31, h * 0.12, w * 0.41, h * 0.15), g.quadraticCurveTo(w * 0.52, h * 0.21, w * 0.44, h * 0.35), g.lineTo(w * 0.31, h * 0.585), g.lineTo(w * 0.52, h * 0.585), g.stroke();
  g.beginPath(), g.moveTo(w * 0.56, h * 0.12), g.lineTo(w * 0.56, h * 0.625), g.moveTo(w * 0.76, h * 0.12), g.lineTo(w * 0.6, h * 0.37), g.lineTo(w * 0.78, h * 0.62), g.stroke();
  says(g, 'Overseas Development', w / 2, h * 0.73, w * 0.7, 'plain', w * 0.07, '#4c5757', 500), says(g, 'ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΕΤΑΙΡΕΙΑ', w / 2, h * 0.8, w * 0.6, 'plain', w * 0.036, '#4c5757', 500);
}
const WALL = 0x83828b, PALE = 0xd9d7d3, SIX = [1.75, 5.18, 8.62, 12.05, 15.48, 18.9], FIVE = [1.9, 5.65, 9.4, 13.15, 16.9];
/** A small balcony of marble and iron before a window. */
const small = (f, u, y, wide = 1.15) => [[f, u - wide, u + wide, y - 0.2, y, 0, 0.95, PALE], [f, u - 0.8, u - 0.6, y - 0.75, y - 0.2, 0, 0.6, PALE], [f, u + 0.6, u + 0.8, y - 0.75, y - 0.2, 0, 0.6, PALE], [f, u - wide, u - wide + 0.22, y, y + 1.05, 0.7, 0.93, PALE], [f, u + wide - 0.22, u + wide, y, y + 1.05, 0.7, 0.93, PALE]];
const iron = (f, u, y, wide = 0.93) => [f, u - wide, u + wide, y, 0.98, 0.83, 'ornate', 0x54606c];
const mansion = {
  name: 'patision-stournari 2k', at: AT, seed: 4757, levels: 3, gf: 6, fh: 5.35, back: 0, first: 9, paint: WALL,
  ring: [[-24, -45, 0], [-5.6, -41.5, 1], [-9.4, -21.2, 1], [-27.8, -24.7, 0], [-26.6, -31.2, 2], [-23.4, -30.6, 2], [-22.1, -37.2, 2], [-25.4, -37.8, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[20.65, 'blind']], 2: [[18.73, 'blind']] },
  plain: [['E', 0, null, -0.8, 6, 0, WALL], ['S', 0, null, -0.8, 6, 0, WALL]],
  panes: [],
  boxes: [
    ...['E', 'S'].flatMap((f) => { const l = f === 'E' ? 20.65 : 18.73; return [[f, 0, l, -0.8, 0.7, 0, 0.09, 0xb3a294], [f, 0, l, 5.86, 6.02, 0, 0.16, PALE], [f, 0, l, 6.02, 6.22, 0, 0.3, 0xa9a8aa], [f, 0, l, 11.2, 11.36, 0, 0.18, PALE]]; }),
    ...small('E', SIX[0], 11.45), ...small('E', SIX[3], 11.45), ...small('E', SIX[5], 11.45), ...small('S', FIVE[2], 11.45), ...small('S', FIVE[4], 6.25), ...small('S', FIVE[0], 6.25),
    ['E', 3.4, 13.6, 6.22, 6.42, 0, 1.05, PALE], ...[3.9, 6.9, 10, 13.1].map((u) => ['E', u - 0.12, u + 0.12, 5.55, 6.22, 0, 0.7, PALE]),
    // chimneys
    ...[1, 7.4, 10.6, 14].map((u) => ['E', u, u + 0.6, 17.3, 18.3, -1.4, -0.8, 0x8d8a92]), ...[3, 8, 12.4].map((u) => ['S', u, u + 0.6, 17.3, 18.1, -1.4, -0.8, 0x8d8a92]),
  ],
  rails: [iron('E', SIX[0], 11.45), iron('E', SIX[3], 11.45), iron('E', SIX[5], 11.45), iron('S', FIVE[2], 11.45), iron('S', FIVE[4], 6.25), iron('S', FIVE[0], 6.25), ['E', 3.45, 13.55, 6.42, 0.98, 0.98, 'ornate', 0x54606c]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: 0xcfcdc9, profile: [[0, 15.75], [0.12, 15.75], [0.14, 16.3], [0.3, 16.4], [0.34, 16.6], [0.95, 16.75], [1, 17.05], [0, 17.1]] }],
  boards: [...SIX.map((u) => ['E', u - 1.7, u + 1.7, 0, 5.75, 0.1, 'arch']), ...FIVE.map((u, k) => ['S', u - 1.7, u + 1.7, 0, 5.75, 0.1, k ? 'arch' : 'gate']),
    ...[...SIX.map((u) => ['E', u]), ...FIVE.map((u) => ['S', u])].flatMap(([f, u]) => [[f, u - 0.95, u + 0.95, 6.6, 10.7, 0.05, 'round'], [f, u - 1, u + 1, 11.5, 15.5, 0.05, 'square']]),
    ['E', 3.6, 9.7, 6.5, 12.4, 1.12, 'banner']],
  pictures: less(0.83, { arch: [206, 345, arch(false)], gate: [206, 345, arch(true)], round: [114, 246, round], square: [120, 240, square], banner: [320, 310, banner] }),
};

// ---- the block of flats over the arcade
const CLAY = 0x98a0a4, RIB = 0xb8b2a8, STONE = 0x8f8b84;
function valentino(n) {
  return (g, w, h) => {
    ground(g, w, h, '#d6d0c7');
    for (let k = 0; k < n; k++) {
      const x = (w * (k + 0.5)) / n, R = h * 0.72;
      g.strokeStyle = '#c1b9ae', (g.lineWidth = 9), g.beginPath(), g.arc(x, h * 0.92, R + 12, Math.PI, 0), g.stroke(), (g.fillStyle = '#e9e6e1'), g.beginPath(), g.arc(x, h * 0.92, R, Math.PI, 0), g.fill();
      says(g, 'RV', x, h * 0.42, 60, 'didot', h * 0.22, '#33302f', 400), says(g, 'RODOLFO VALENTINO', x, h * 0.64, R * 1.75, 'didot', h * 0.15, '#33302f');
      (g.fillStyle = '#3f8a56'), g.fillRect(x - R * 0.62, h * 0.76, R * 0.5, 3), (g.fillStyle = '#b8403a'), g.fillRect(x + R * 0.12, h * 0.76, R * 0.5, 3);
    }
  };
}
/** Suits on dummies in a long window. */
function suits(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#33383a'), f.addColorStop(0.5, '#5b6160'), f.addColorStop(1, '#3a3d3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(9);
  (g.fillStyle = '#fbf6e6'); for (let x = 12; x < w; x += 62) g.fillRect(x, h * 0.05, 18, 3);
  for (let x = 0; x < w; x += 9) (g.fillStyle = ['#3b4048', '#4c4642', '#454c4a', '#565049'][Math.floor(4 * r())]), g.fillRect(x, h * 0.3, 8, h * 0.22);
  for (let k = 0, x = 26; x < w - 16; k++, x += 34 + 16 * r()) {
    const whole = k % 3 !== 1, t = h * (whole ? 0.24 : 0.34), c = ['#1c2130', '#2a2c31', '#34405e', '#4a3c36', '#15171b', '#6d6a64'][Math.floor(6 * r())];
    if (whole) (g.fillStyle = r() < 0.6 ? c : '#22252c'), g.fillRect(x - 8, t + h * 0.32, 7, h * 0.33), g.fillRect(x + 1, t + h * 0.32, 7, h * 0.33); else (g.fillStyle = '#8f8a80'), g.fillRect(x - 1, t + h * 0.34, 2, h * 0.24), g.fillRect(x - 9, t + h * 0.57, 18, 3);
    (g.fillStyle = c), g.beginPath(), g.moveTo(x - 6, t), g.lineTo(x + 6, t), g.lineTo(x + 14, t + h * 0.05), g.lineTo(x + 16, t + h * 0.3), g.lineTo(x + 11, t + h * 0.3), g.lineTo(x + 11, t + h * 0.36), g.lineTo(x - 11, t + h * 0.36), g.lineTo(x - 11, t + h * 0.3), g.lineTo(x - 16, t + h * 0.3), g.lineTo(x - 14, t + h * 0.05), g.fill();
    (g.fillStyle = '#e4e2dc'), g.beginPath(), g.moveTo(x - 4, t), g.lineTo(x + 4, t), g.lineTo(x, t + h * 0.16), g.fill(), (g.fillStyle = ['#8a2f34', '#2f4a78', '#33363c'][k % 3]), g.fillRect(x - 1, t + 3, 2, h * 0.11), (g.fillStyle = '#cbbfae'), g.fillRect(x - 3, t - h * 0.05, 6, h * 0.05);
  }
  for (const x of [0.28, 0.74]) (g.fillStyle = '#c23b35'), g.fillRect(w * x, h * 0.44, 54, 17), says(g, 'ΕΚΠΤΩΣΕΙΣ', w * x + 27, h * 0.44 + 9, 48, 'plain', 11, '#fff');
  (g.fillStyle = '#1b1c1d'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h);
}
function wizart(g, w, h) {
  ground(g, w, h, '#dcdee0');
  for (const x of [0.17, 0.68]) { (g.fillStyle = '#4c5052'), g.fillRect(w * x, h * 0.36, w * 0.13, h * 0.13), (g.fillStyle = '#93989a'); for (let k = 1; k < 5; k++) g.fillRect(w * x, h * (0.36 + 0.026 * k), w * 0.13, 1.5); }
  g.save(), g.transform(1, -0.06, -0.24, 1, w * 0.14, h * 0.05), says(g, 'WIZ', w * 0.4, h * 0.73, w * 0.3, 'fat', h * 0.14, '#1d1e20'), says(g, '2', w * 0.59, h * 0.78, w * 0.1, 'fat', h * 0.16, '#d08366'), says(g, 'ART', w * 0.77, h * 0.73, w * 0.3, 'fat', h * 0.14, '#1d1e20'), g.restore();
  g.strokeStyle = '#1d1e20', (g.lineWidth = 6), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.2, h * 0.6), g.lineTo(w * 0.15, h * 0.78), g.stroke(), (g.strokeStyle = '#d08366'), g.beginPath(), g.moveTo(w * 0.1, h * 0.84), g.lineTo(w * 0.2, h * 0.83), g.moveTo(w * 0.07, h * 0.89), g.lineTo(w * 0.2, h * 0.88), g.stroke();
}
/** The theatre's posters on the pillars. */
function trip(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5d4b86'), f.addColorStop(0.24, '#a889a8'), f.addColorStop(0.36, '#e3bb4e'), f.addColorStop(1, '#e2b437'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.save(), g.translate(w / 2, h * 0.2), g.rotate(-0.15);
  (g.fillStyle = '#c94f33'), g.fillRect(-w * 0.3, -h * 0.05, w * 0.6, h * 0.09), (g.fillStyle = '#cfe0e4'); for (let k = 0; k < 4; k++) g.fillRect(w * (-0.27 + 0.145 * k), -h * 0.035, w * 0.1, h * 0.035); g.restore();
  says(g, 'Η ΕΚΔΡΟΜΗ', w / 2, h * 0.47, w * 0.9, 'tight', w * 0.24, '#2a2230'); (g.fillStyle = 'rgba(42,34,48,.65)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.22 + 0.04 * (k % 3)), h * (0.55 + 0.042 * k), w * (0.56 - 0.08 * (k % 3)), 2.5);
}
function alpha(g, w, h) {
  ground(g, w, h, '#e2dfd9'), says(g, 'α', w * 0.4, h * 0.08, w * 0.4, 'round', w * 0.5, '#c8402f'), says(g, 'λφα', w * 0.72, h * 0.09, w * 0.4, 'round', w * 0.2, '#4a4746');
  for (const [x, y] of [[0.36, 0.33], [0.62, 0.5]]) { const f = g.createRadialGradient(w * x, h * y, 2, w * x, h * y, w * 0.36); f.addColorStop(0, '#8b8886'), f.addColorStop(1, 'rgba(226,223,217,0)'), (g.fillStyle = f), g.fillRect(0, h * 0.18, w, h * 0.45); }
  (g.fillStyle = '#55514f'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.14, h * (0.68 + 0.045 * k), w * (0.72 - 0.1 * (k % 3)), 2.5);
}
function sunny(g, w, h) {
  ground(g, w, h, '#e6d9bd'); for (let k = 0; k < 18; k += 2) (g.fillStyle = '#d9702f'), g.beginPath(), g.moveTo(w / 2, h * 0.3), g.arc(w / 2, h * 0.3, h, (k * Math.PI) / 9, ((k + 1) * Math.PI) / 9), g.fill();
  (g.fillStyle = '#4d9a5e'), g.beginPath(), g.arc(w / 2, h * 0.3, w * 0.3, 0, 7), g.fill(), (g.fillStyle = '#1e2324'), g.fillRect(0, h * 0.68, w, h * 0.32), (g.fillStyle = '#e8c547'); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.2 + 0.3 * (k % 3)), h * (0.76 + 0.13 * (k >> 1 ? 1 : 0)), w * 0.08, 0, 7), g.fill();
}
const FL = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => 6.8 + 3.1 * (k - 1));
/** A window of one leaf to a storey, with its pale frame. */
const column = (f, u, half = 0.85, from = 0) => FL.slice(from).map((y, k) => [f, u - half, u + half, y, y + 3.1, 0.03, WINDOW, 0, 1, 1 + k + from]);
const arcade = {
  name: 'patision-stournari arcade', at: AT, seed: 16092, levels: 9, gf: 6.8, fh: 3.1, back: 0, first: 2, paint: CLAY, slab: [0.24, 0x9c958a],
  ring: [[-9.1, -2.9, 1], [-14.9, 25.8, 0], [-23, 24.2, 2], [-22.1, 19.9, 2], [-33.1, 17.7, 2], [-50, 12.1, 2], [-49, 6.7, 2], [-51, 5.6, 2], [-49.1, -3.5, 2], [-45.3, -9.2, 1]],
  frames: { P: { wall: 0 }, S: { wall: 9 }, in: { wall: 0, from: [0, -4.3], to: [29.28, -4.3] }, end: { wall: 0, from: [0.03, 0], to: [0.03, -4.3] } },
  storeys: { 0: [[2, 'blind'], [10.4, 'flats', { deep: 1.35 }], [13, 'blind'], [21.4, 'flats', { deep: 1.35 }], [24, 'blind'], [27.6, 'flats', { deep: 1.35 }], [29.28, 'blind', { tint: 0xc4bdb2 }]], 9: [[1.3, 'blind', { tint: 0xc4bdb2 }], [5.2, 'flats', { deep: 1.35 }], [8.3, 'blind'], [15.6, 'flats', { deep: 1.35 }], [18.7, 'blind'], [26, 'flats', { deep: 1.35 }], [29.1, 'blind'], [36.74, 'flats', { deep: 1.35 }]] },
  plain: [['in', 0, null, -0.4, 6.8, 0, 0x4b4a48], ['end', 0, null, -0.4, 6.8, 0, 0x6d6964], ['S', 4.3, null, -0.8, 6.8, 0, 0x7e8487], ['P', 0, null, 6.1, 6.8, 0, STONE], ['S', 0, 4.3, 6.1, 6.8, 0, STONE]],
  panes: [
    ...column('P', 1), ...column('P', 11.7), ...column('P', 22.7), ...column('S', 6.75), ...column('S', 17.15), ...column('S', 27.55),
    ['S', 17.9, 24, 3.7, 5.5, 0.04, BIG, OFFICE, 3], ['S', 24.4, 28.6, 3.7, 5.5, 0.04, BIG, OFFICE, 2], ['S', 18.4, 21, 0.1, 2.7, 0.04, BIG, SMALL], ['S', 21.6, 23.4, 0, 2.7, 0.04, DOOR], ['S', 29.4, 32.6, 0.2, 2.8, 0.04, BIG, SMALL], ['S', 33.2, 36.2, 0.2, 2.8, 0.04, BIG, SMALL],
    ['S', 14.2, 17.3, 0.15, 2.75, 0.04, BIG, CLOTHES, 1], ['in', 9.4, 15.4, 0.3, 2.7, 0.04, BIG, CLOTHES, 2], ['S', 11.7, 13.1, 0.2, 2.7, 0.04, SHOP, CLOTHES],
  ],
  boxes: [
    // pale ribs from the first floor to the roof, on either side of every column of windows
    ...[2, 10.4, 13, 21.4, 24, 27.6].map((u) => ['P', u - 0.16, u + 0.16, 6.8, 31.6, 0, 0.12, RIB]), ...[1.3, 5.2, 8.3, 15.6, 18.7, 26, 29.1].map((u) => ['S', u - 0.16, u + 0.16, 6.8, 31.6, 0, 0.12, RIB]),
    // the balcony that goes round all of the first floor
    ['P', 0, 27.5, 6.55, 6.82, 0.02, 1.45, STONE], ['S', 1.3, 36.7, 6.55, 6.82, 0.02, 1.45, STONE],
    // the pillars
    ['P', 28.35, 29.28, -0.8, 6.1, -0.95, 0.02, 0xaaa59d], ...[22.3, 16.2, 10.1, 4].map((u) => ['P', u - 0.42, u + 0.42, -0.8, 6.1, -0.85, 0, 0x6b6863]),
    ['P', 0, 29.2, 5.55, 6.1, -0.6, -0.05, 0x7a7670],
    // black trim of the shop, inside and along Στουρνάρη
    ['in', 7.4, 29.25, 2.72, 3.36, 0, 0.18, 0x26221f], ['S', 4.22, 13.2, 2.72, 3.36, 0, 0.18, 0x26221f], ['in', 28.95, 29.27, -0.4, 6.1, 0, 0.1, 0x26221f],
    ['S', 11.7, 13.2, 3.4, 5.4, 0, 0.1, 0x9ea2a5], ['S', 11.8, 12.5, 5.5, 6.4, 0, 0.4, 0xb9b8b0], ['S', 12.55, 13.2, 5.5, 6.4, 0, 0.4, 0xb9b8b0],
    ['S', 13.3, 17.75, 2.8, 6.4, 0, 0.12, 0xdcdee0], ['S', 17.9, 28.8, 2.85, 3.6, 0, 0.14, 0x5f6568], ['S', 18, 25, 2.75, 2.87, 0, 1.3, 0x6f706c], ['S', 24.4, 28.6, 0, 2.8, 0, 0.1, 0x2f5a44], ['S', 25, 28, 0.15, 2.5, 0.05, 0.13, 0x20292a], ['S', 29.2, 36.6, 2.9, 4.5, 0, 0.2, 0x8a7c6d],
    ['in', 1.2, 3.9, 3.5, 4.4, 0, 0.12, 0x8e2a24],
  ],
  floors: [['P', [[0, 0], [29.28, 0], [29.28, -4.3], [0, -4.3]], 6.12, false, 0x77736d]],
  rails: [['P', 0, 27.5, 6.82, 1, 1.42, 'bars', 0x6f6f6c], ['S', 1.3, 36.7, 6.82, 1, 1.42, 'bars', 0x6f6f6c]],
  boards: [['S', 4.25, 11.65, 3.4, 5.55, 0.08, 'two', 0.1], ['in', 22.1, 28.9, 3.4, 5.55, 0.08, 'two', 0.1], ['in', 15.7, 19.1, 3.4, 5.55, 0.08, 'one', 0.1], ['in', 7.6, 11, 3.4, 5.55, 0.08, 'one', 0.1],
    ['S', 4.3, 11.6, 0.35, 2.7, 0.06, 'suits', 0.35], ['in', 21.6, 28.9, 0.35, 2.7, 0.06, 'suits', 0.35], ['in', 15.6, 21.3, 0.35, 2.7, 0.06, 'suits', 0.35],
    ['S', 13.32, 17.73, 2.85, 6.38, 0.14, 'wizart', 0.05], ['in', 1.3, 3.8, 0, 2.9, 0.05, 'tags'], ['in', 4.2, 7.2, 0, 2.9, 0.05, 'tags'],
    ['P', 28.4, 29.25, 2.5, 5.3, 0.05, 'trip'], ['S', 0.08, 0.93, 2.5, 5.3, 0.06, 'trip'], ['P', 21.9, 22.7, 1.9, 5.1, 0.03, 'sunny'], ['P', 15.8, 16.6, 1.9, 5.1, 0.03, 'alpha'], ['P', 9.7, 10.5, 1.9, 5.1, 0.03, 'alpha'], ['P', 3.6, 4.4, 1.9, 5.1, 0.03, 'alpha']],
  pictures: less(0.85, { two: [600, 174, valentino(2)], one: [300, 190, valentino(1)], suits: [560, 180, suits], wizart: [352, 282, wizart], tags: [250, 290, shutter('#8d8a84', [['ΡΣΚ', 0.5, 0.55, 0.8, 'fat', 90, '#d9d8d4', '#26262a']], 5)], trip: [96, 316, trip], alpha: [80, 320, alpha], sunny: [80, 320, sunny] }),
  glows: [['in', 25, 1.5, 4, 2.6, 2.4, 2], ['in', 18, 1.5, 3.6, 2.6, 2.4, 2], ['S', 8, 1.4, 3.6, 2.6, 2.4, 2], ['S', 15.6, 1.2, 2.6, 2, 1.8, 1.5]],
};

// ---- the corner with the white marble
const SANDY = 0xa89a84, MARBLE = 0xd6d5d1, BLACK = 0x1f2224;
const UP = [1, 2, 3, 4, 5].map((k) => 8.4 + 3.05 * (k - 1));
const marble = {
  name: 'patision-stournari marble', at: AT, seed: 16094, levels: 6, gf: 8.4, fh: 3.05, back: 0, first: 1, paint: SANDY, slab: [0.22, 0xb3aca0],
  ring: [[9.2, 0.9, 1], [29.3, 4.9, 0], [27.7, 12.8, 2], [26.5, 12.6, 2], [24.6, 22, 0], [5.7, 18.3, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 }, in: { wall: 5, from: [0, -4.3], to: [17.72, -4.3] }, end: { wall: 5, from: [17.69, -4.3], to: [17.69, 0] } },
  storeys: { 0: [[4.1, 'blind'], [14.6, 'flats', { deep: 1.45 }], [20.49, 'blind']], 5: [[1.9, 'blind'], [17.1, 'flats', { deep: 1.5 }], [17.75, 'blind']] },
  plain: [['N', 0, 16.2, -0.8, 4.5, 0, 0x9d9992], ['N', 0, 15.2, 4.5, 8.4, 0, SANDY], ['N', 15.2, null, 4.5, 8.4, 0, MARBLE], ['W', 0, null, 4.5, 8.4, 0, MARBLE], ['in', 0, null, -0.4, 4.6, 0, 0x55555a], ['end', 0, null, -0.4, 4.6, 0, 0x6c6a68]],
  panes: [
    ...[2.4, 17.6].flatMap((u) => UP.map((y, k) => ['N', u - 0.95, u + 0.95, y, y + 3.05, 0.03, WINDOW, 0, 1, 1 + k])),
    ...[2.4, 7, 11.8, 17.6].map((u) => ['N', u - 0.95, u + 0.95, 5, 7.9, 0.04, WINDOW, 0, 1, 1]), ...[3.6, 9.4, 15].map((u) => ['W', u - 0.85, u + 0.85, 5.1, 7.9, 0.04, WINDOW, 0, 1, 1]),
    ['N', 4.6, 6.8, 0, 2.9, 0.05, DOOR],
  ],
  boxes: [
    ['N', 15.2, 20.5, 4.45, 4.75, 0, 0.14, 0xc3c2be], ['W', 0, 17.72, 4.45, 4.75, 0, 0.14, 0xc3c2be],
    ...[6.05, 7.35].flatMap((y) => [['W', 0, 17.72, y, y + 0.025, 0, 0.02, 0xaaa9a6], ['N', 15.2, 20.49, y, y + 0.025, 0, 0.02, 0xaaa9a6]]),
    ['N', 15.1, 15.55, -0.8, 8.4, 0, 0.1, 0xcfcecb],
    ['W', 0, 0.65, -0.8, 4.5, -0.65, 0, BLACK], ['W', 5.8, 6.4, -0.8, 4.5, -0.6, 0, BLACK], ['W', 11.5, 12.1, -0.8, 4.5, -0.6, 0, 0x5f7180], ['W', 17.1, 17.7, -0.8, 4.5, -0.6, 0, 0x5f7180],
    ['N', 16.0, 16.2, -0.8, 4.5, -4.3, 0, 0xcfcecb],
    // grey sheet over the doors
    ['N', 3.6, 15, 3.5, 4.4, 0, 0.3, 0x85898c], ['N', 4.3, 7.1, 2.95, 3.12, 0, 0.7, 0x8b8f92], ['N', 0.2, 3.4, 3.2, 4.4, 0, 0.1, 0x9a9690],
    // the frame of the door
    ['N', 4.3, 4.6, 0, 3, 0, 0.1, 0xc9c8c4], ['N', 6.8, 7.1, 0, 3, 0, 0.1, 0xc9c8c4],
  ],
  floors: [['W', [[0, 0], [17.72, 0], [17.72, -4.3], [0, -4.3]], 4.52, false, 0xbdbbb6]],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: 0xcac5bb, profile: [[0, 23.4], [1.5, 23.6], [1.55, 23.95], [0, 24.1]] }],
  boards: [['in', 0.8, 6.2, 0, 4.2, 0.05, 'sea', 0.05], ['in', 6.5, 11.9, 0, 4.2, 0.05, 'berrys', 0.05], ['in', 12.2, 17.4, 0, 4.2, 0.05, 'sea', 0.05], ['end', 0.2, 4.1, 0, 3.6, 0.05, 'sea', 0.05], ['N', 11.7, 15.05, 0, 3.45, 0.06, 'blue'], ['N', 7.9, 11.1, 0, 3.1, 0.06, 'red'], ['N', 0.4, 3.3, 0, 3.1, 0.06, 'red'], ['N', 11.12, 11.68, 0.3, 3.2, 0.06, 'bills'], ['N', 7.2, 7.85, 0.3, 3.2, 0.06, 'bills'], ['N', 15.13, 15.52, 0.5, 2.9, 0.12, 'bills']],
  pictures: less(0.65, {
    sea: [486, 378, (g, w, h) => { shutter('#17181b', [], 21)(g, w, h); const r = dice(4); for (let k = 0; k < 8; k++) (g.fillStyle = ['#c9cfd2', '#5f86a5', '#33506e', '#8ea7b5'][k % 4]), g.beginPath(), g.moveTo(w * (k / 8 - 0.05), h * 0.95), g.bezierCurveTo(w * (k / 8), h * (0.5 + 0.2 * r()), w * (k / 8 + 0.12), h * (0.45 + 0.2 * r()), w * (k / 8 + 0.2), h * (0.7 + 0.2 * r())), g.lineTo(w * (k / 8 + 0.12), h * 0.96), g.fill(); }],
    berrys: [486, 378, shutter('#1d1f22', [["Berry's", 0.45, 0.24, 0.7, 'didot', 78, '#b06a9c', '#352338'], ['ΕΔΕΤΕ', 0.5, 0.7, 0.9, 'fat', 110, '#5f86a5', '#cfd3d4']], 11)],
    blue: [300, 310, shutter('#1d1f22', [["Berry's", 0.55, 0.12, 0.75, 'didot', 50, '#b06a9c', '#352338'], ['ΒΒ', 0.5, 0.5, 0.75, 'fat', 110, '#3d86c4', '#d3b83e'], ['BMBS', 0.45, 0.82, 0.4, 'comic', 30, '#d3b83e']], 23)],
    red: [280, 270, shutter('#6e2b27', [['ΟΡΕ', 0.62, 0.55, 0.6, 'fat', 84, '#3f8583', '#1f2a2c']], 31)],
    bills: [60, 270, (g, w, h) => { ground(g, w, h, '#b5b0a8'); const r = dice(8); for (let k = 0; k < 26; k++) { const x = w * r() * 0.7, y = h * r() * 0.92; (g.fillStyle = ['#c9472f', '#e8e4da', '#d8813a', '#e6d25a', '#35373b', '#f1efe9'][k % 6]), g.fillRect(x, y, 22, 26), (g.fillStyle = 'rgba(20,20,20,.5)'), g.fillRect(x + 3, y + 5, 16, 3), g.fillRect(x + 3, y + 11, 12, 2); } }],
  }),
  glows: [['in', 9, 2, 4, 0.8, 0.8, 0.7]],
};

// ---- the old house beside it
const SOOT = 0x877660;
/** Its wall, the plaster coming off, with the windows of the upper floor: 13 m by 4.9 m. */
function ruin(g, w, h) {
  const k = w / 13, Y = (m) => h - m * k, r = dice(77);
  ground(g, w, h, '#877660');
  for (let q = 0; q < 260; q++) (g.fillStyle = ['rgba(60,50,40,.16)', 'rgba(176,152,112,.2)', 'rgba(202,190,166,.14)', 'rgba(40,36,32,.14)'][q % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 4 + 22 * r(), 4 + 30 * r(), r() * 3, 0, 7), g.fill();
  for (const [u, col, low] of [[1.95, '#5e2a25', 0.1], [5.6, '#5c6a64', 0.55], [7.95, '#5d4a38', 0.55], [11.2, '#6e5f4e', 0.1]]) {
    (g.fillStyle = '#9a8a70'), g.fillRect((u - 1.05) * k, Y(3.3), 2.1 * k, 3.3 * k - low * k), (g.fillStyle = '#a99a80'), g.fillRect((u - 1.2) * k, Y(3.65), 2.4 * k, 0.2 * k), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect((u - 1.2) * k, Y(3.45), 2.4 * k, 0.06 * k);
    (g.fillStyle = '#231f1c'), g.fillRect((u - 0.68) * k, Y(3), 1.36 * k, (3 - low) * k), (g.fillStyle = col), g.fillRect((u - 0.6) * k, Y(2.5), 0.57 * k, (2.5 - low) * k), g.fillRect((u + 0.03) * k, Y(2.5), 0.57 * k, (2.5 - low) * k);
  }
  for (const u of [0.4, 3.5, 9.7, 12.7]) (g.fillStyle = 'rgba(168,150,118,.6)'), g.fillRect((u - 0.25) * k, 0, 0.5 * k, h), (g.fillStyle = 'rgba(40,34,28,.4)'), g.fillRect((u + 0.25) * k, 0, 2, h);
}
const old = {
  name: 'patision-stournari old', at: AT, seed: 16093, levels: 2, gf: 5.2, fh: 4.9, back: 0, first: 9, paint: SOOT, style: 1,
  ring: [[24.6, 22, 2], [24, 24.7, 2], [26.9, 25.3, 2], [24.8, 35.4, 2], [3.2, 31.1, 1], [5.7, 18.3, 0]],
  frames: { W: { wall: 4 } },
  storeys: { 4: [[13.04, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.2, 0, 0x6b6154]],
  panes: [],
  boxes: [
    ['W', 0, 13, 8.95, 9.15, 0, 0.22, 0x9d8d74], ['W', 0, 13, 9.75, 10.1, 0, 0.45, 0x978870], ['W', 0, 13, 4.95, 5.2, 0, 0.18, 0x7a6c58],
    // the two gables, in steps
    ...[1.95, 11.05].flatMap((u) => [0, 1, 2, 3].map((k) => ['W', u - 1.9 + 0.45 * k, u + 1.9 - 0.45 * k, 10.1 + 0.2 * k, 10.3 + 0.2 * k, -0.3, 0.42 - 0.06 * k, 0x978870])),
    ...[1.95, 11.2].flatMap((u) => [['W', u - 1.35, u + 1.35, 5.1, 5.28, 0, 0.95, 0x6e6355], ['W', u - 1, u - 0.75, 4.5, 5.1, 0, 0.7, 0x6e6355], ['W', u + 0.75, u + 1, 4.5, 5.1, 0, 0.7, 0x6e6355]]),
    ['W', 2.95, 9.6, 3.25, 4.75, 0, 0.26, 0xa9a9a4], ['W', 9.65, 13, 3.45, 3.95, 0, 0.3, 0x9fb0bb],
    ['W', 2.95, 3.6, -0.8, 3.25, 0, 0.14, 0xaaa89f], ['W', 6.1, 6.4, -0.8, 3.25, 0, 0.14, 0x73716b], ['W', 8.75, 9.6, -0.8, 3.25, 0, 0.14, 0xaaa89f],
  ],
  rails: [1.95, 11.2].map((u) => ['W', u - 1.32, u + 1.32, 5.28, 1, 0.92, 'ornate', 0x2b2826]),
  boards: [['W', 0, 13, 5.25, 8.95, 0.03, 'upper'], ['W', 2.97, 9.58, 3.28, 4.72, 0.28, 'fluor'], ['W', 3.6, 6.1, 0, 3.2, 0.05, 'one'], ['W', 6.4, 8.75, 0, 3.2, 0.05, 'two'], ['W', 9.7, 12.9, 0, 3.4, 0.05, 'one'], ['W', 0.5, 2.7, 0, 3.4, 0.05, 'door']],
  pictures: less(0.78, {
    upper: [640, 182, ruin],
    fluor: [540, 118, (g, w, h) => { ground(g, w, h, '#b9bab5'), (g.fillStyle = '#55595a'), g.fillRect(16, 12, 62, 84), (g.fillStyle = '#8f9493'), g.fillRect(24, 20, 46, 60), (g.fillStyle = 'rgba(40,44,60,.55)'); for (let k = 0; k < 16; k++) g.fillRect(110 + 24 * k, 78, 15, 20);
      for (const [t, x, wide, a, b] of [['TARTA', 205, 190, '#e2b93c', '#27407c'], ['FLUOR', 400, 190, '#3f73c0', '#e2c33c']]) sprayed(g, t, x, 42, wide, 46, a, b); }],
    one: [260, 300, shutter('#8b8a84', [['ΡΧ', 0.5, 0.55, 0.8, 'fat', 110, '#c3c4c0', '#3d3f40']], 13)], two: [240, 300, shutter('#8a6a66', [['ΒUR', 0.5, 0.55, 0.9, 'fat', 100, '#c9b3b0', '#7d2a34'], ['DECO', 0.45, 0.24, 0.5, 'comic', 28, '#2c2a2a']], 19)],
    door: [140, 216, (g, w, h) => { ground(g, w, h, '#4d443b'), (g.fillStyle = '#2e2823'), g.fillRect(w * 0.12, h * 0.2, w * 0.76, h * 0.8), (g.fillStyle = '#6b5d4c'), g.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.14); for (let y = h * 0.4; y < h; y += 14) (g.fillStyle = 'rgba(130,112,92,.35)'), g.fillRect(w * 0.14, y, w * 0.72, 9); }],
  }),
};

// ---- the narrow front in blue and pink on Στουρνάρη
const BLUE = 0x2f5fc4, PINK = 0xd9b6a2;
const stripes = {
  name: 'patision-stournari stripes', at: AT, seed: 16035, levels: 8, gf: 6.7, fh: 3.25, back: 0, first: 9, paint: PINK, style: 2,
  ring: [[29.3, 4.9, 1], [43.4, 7.7, 0], [41, 19.9, 2], [39, 19.5, 2], [37.2, 28.3, 2], [28.1, 26.5, 2], [29.5, 19.1, 2], [26.6, 18.5, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[14.38, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.7, 0, PINK]],
  panes: [
    ...[3.3, 7.2, 11.1].flatMap((u) => [1, 2, 3, 4, 5, 6, 7].map((k) => ['N', u - 1.2, u + 1.2, 6.7 + 3.25 * (k - 1), 6.7 + 3.25 * k, 0.03, WINDOW, 0, 1, k])),
  ],
  boxes: [
    ...[[0, 2], [4.6, 5.9], [8.5, 9.8], [12.4, 14.36]].map(([a, z]) => ['N', a, z, 3.6, 29.45, 0, 0.1, BLUE]),
    // under every window a pale panel
    ...[3.3, 7.2, 11.1].flatMap((u) => [2, 3, 4, 5, 6, 7].map((k) => ['N', u - 1, u + 1, 6.75 + 3.25 * (k - 1) - 0.1, 7.35 + 3.25 * (k - 1), 0, 0.07, 0xc7c9cc])),
    ['N', 1.6, 12.6, 5, 6.55, 0, 0.35, 0xdcdedf], ['N', 0, 11.7, 2.75, 3.55, 0, 0.4, 0x9b9a97],
    ['N', 11.85, 12.05, -0.4, 3.5, 0, 0.2, 0xb0aea9],
    ['N', 0, 14.36, 29.45, 29.8, 0, 0.3, 0xcfc4b8],
  ],
  boards: [['N', 0, 11.7, 2.77, 3.53, 0.42, 'band'], ['N', 0.2, 4, 0, 2.7, 0.05, 'erev'], ['N', 4.2, 7.9, 0, 2.7, 0.05, 'green'], ['N', 8.1, 11.7, 0, 2.7, 0.05, 'erev'], ['N', 12.1, 14.3, 0, 2.6, 0.05, 'green'], ['N', 11.9, 14.34, 2.65, 3.95, 0.3, 'print', 0.1], ...[3.3, 7.2, 11.1].map((u) => ['N', u - 1.15, u + 1.15, 3.68, 4.9, 0.05, 'grille'])],
  pictures: less(0.75, {
    band: [700, 46, (g, w, h) => { ground(g, w, h, '#a8a7a3'), says(g, '732 · 095 · CAP', w * 0.24, h * 0.42, w * 0.3, 'comic', 26, '#3a3d42'), says(g, 'YOGANG', w * 0.2, h * 0.78, w * 0.2, 'comic', 18, '#a84038'), says(g, 'ANCEF', w * 0.6, h * 0.55, w * 0.2, 'comic', 28, '#2c2e30'), says(g, 'KIBA', w * 0.88, h * 0.5, w * 0.16, 'comic', 28, '#2c2e30'); }],
    erev: [340, 242, shutter('#77766f', [['EREV', 0.5, 0.52, 0.9, 'fat', 96, '#e3e2dd', '#3b5a54']], 41)], green: [340, 242, shutter('#4f5a55', [['DEREZ', 0.5, 0.4, 0.9, 'fat', 76, '#d7d3cd', '#8d3a40'], ['AZER', 0.5, 0.76, 0.8, 'fat', 70, '#b9c4b2', '#2c3a36']], 43)],
    grille: [160, 84, (g, w, h) => { ground(g, w, h, '#1e2022'), (g.fillStyle = '#8f8d86'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 2.5, h); g.fillRect(0, h * 0.3, w, 3), g.fillRect(0, h * 0.7, w, 3), (g.fillStyle = '#c9c6bf'), g.fillRect(0, 0, w, 4), g.fillRect(w / 2 - 3, 0, 6, h); }],
    print: [290, 154, (g, w, h) => { ground(g, w, h, '#2b3472'); g.strokeStyle = '#e8eaf2', (g.lineWidth = 5), g.beginPath(), g.ellipse(46, h * 0.36, 32, 17, 0, 0, 7), g.stroke(), (g.fillStyle = '#e8eaf2'), g.beginPath(), g.arc(46, h * 0.36, 9, 0, 7), g.fill(); says(g, 'I.L.K.', w * 0.6, h * 0.3, w * 0.4, 'plain', 34, '#fff'), says(g, 'INTERGRAPHICS', w * 0.55, h * 0.64, w * 0.82, 'plain', 34, '#fff'), (g.fillStyle = '#e2733a'), g.fillRect(w * 0.6, h * 0.82, w * 0.32, 7); }],
  }),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_21': { 4757: mansion, 16092: arcade, 16094: marble, 16093: old, 16035: stripes } };
