// The north side of Πειραιώς where Ιερά Οδός meets it, measured on panoramas of 2022 and 2023 (Mapillary 1770497100035615, 1934400003609489, 844055983917825, 1030112564600071, 6078981942223298, 1449773815455863).
// The shops for the kitchens of restaurants are one and two storeys high; the map takes them for blocks of flats. Telephone numbers on the signs are left out. See src/world/portrait.js for what the numbers are.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-1591, -393], PLUM = 0x443438, STONE = 0xd3c8b2;

/** Walls that nobody drives past: closed, in one colour. */
const closed = (walls, col, to) => ({ storeys: Object.fromEntries(walls.map(([i, long]) => [i, [[long, 'blind', { tint: col }]]])), frames: Object.fromEntries(walls.map(([i]) => [`w${i}`, { wall: i }])), plain: walls.map(([i]) => [`w${i}`, 0, null, -0.8, to, 0, col]) });
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function leaning(g, text, x, y, step, size, col, edge) {
  [...text].forEach((c, k) => {
    g.save(), g.translate(x + k * step, y), g.transform(1, 0, -0.2, 1, 0, 0);
    if (edge) says(g, c, 3, 3, step * 1.4, 'didot', size, edge);
    says(g, c, 0, 0, step * 1.4, 'didot', size, col), g.restore();
  });
}
function star(g, x, y, r) {
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, q = k % 2 ? r * 0.42 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill();
}
/** Glass with cookers, fridges and tables of steel behind it. */
const kitchen = (bars, seed, tone = '#3d4447') => (g, w, h) => {
  const r = dice(seed * 311), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a2e30'), f.addColorStop(0.35, tone), f.addColorStop(1, '#23262a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,250,235,.7)'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.08 + 0.32 * k), h * (0.1 + 0.03 * k), w * 0.2, 2.5);
  for (let x = w * 0.04; x < w * 0.94;) {
    const a = 26 + 40 * r(), b = h * (0.2 + 0.36 * r()), y = h * 0.94 - b; (g.fillStyle = ['#737a7a', '#8d9391', '#5b6263', '#3f4648'][Math.floor(4 * r())]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(20,24,28,.55)');
    r() < 0.5 ? g.fillRect(x + a * 0.14, y + b * 0.16, a * 0.72, b * 0.34) : [0.3, 0.6].forEach((q) => g.fillRect(x, y + b * q, a, 2)); x += a + 3 + 22 * r();
  }
  (g.fillStyle = 'rgba(210,225,230,.16)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.26, h), g.fill(), g.fillRect(0, h * 0.44, w, h * 0.07);
  (g.fillStyle = '#8f9698'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2.5, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
};
function roofSign(g, w, h) {
  ground(g, w, h, '#eeeae0'), (g.fillStyle = '#e6b51c'), g.fillRect(4, 4, w - 8, h - 8);
  (g.fillStyle = '#ece9ea'), g.fillRect(w * 0.23, h * 0.24, w * 0.65, h * 0.5), g.beginPath(), g.arc(w * 0.225, h * 0.49, h * 0.42, 0, 7), g.fill();
  (g.fillStyle = '#b0302c'); for (let k = 0; k < 8; k++) star(g, w * 0.225 + h * 0.33 * Math.cos(k * 0.785), h * 0.49 + h * 0.33 * Math.sin(k * 0.785), h * 0.06);
  leaning(g, 'E', w * 0.225, h * 0.5, 40, h * 0.52, '#5e7d94'), leaning(g, 'UROCAL', w * 0.345, h * 0.5, w * 0.093, h * 0.52, '#5e7d94');
}
function sideSign(g, w, h) {
  ground(g, w, h, '#eeeae0'), (g.fillStyle = '#e8c02a'), g.fillRect(3, 3, w - 6, h - 6);
  says(g, 'ΚΕΝΤΡΟ ΕΞΟΠΛΙΣΜΟΥ', w / 2, h * 0.16, w * 0.8, 'plain', h * 0.12, '#6f7a55'), says(g, 'ΕΠΑΓΓΕΛΜΑΤΙΚΗΣ ΚΟΥΖΙΝΑΣ', w / 2, h * 0.32, w * 0.88, 'plain', h * 0.12, '#6f7a55');
  (g.fillStyle = '#ece9e4'), g.beginPath(), g.ellipse(w / 2, h * 0.7, w * 0.44, h * 0.2, 0, 0, 7), g.fill(), leaning(g, 'EUROCAL', w * 0.19, h * 0.71, w * 0.105, h * 0.28, '#5e7d94');
}
function metal(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a5a199'), f.addColorStop(0.5, '#c3beb3'), f.addColorStop(1, '#8b877f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(60,56,52,.55)'); for (let x = 0; x < w; x += w / 14) g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#7d7872'), g.beginPath(), g.moveTo(w * 0.23, h * 0.5), g.quadraticCurveTo(w * 0.5, -h * 0.12, w * 0.77, h * 0.5), g.quadraticCurveTo(w * 0.5, h * 1.12, w * 0.23, h * 0.5), g.fill();
  (g.fillStyle = '#b4afa6'), g.beginPath(), g.moveTo(w * 0.25, h * 0.5), g.quadraticCurveTo(w * 0.5, -h * 0.03, w * 0.75, h * 0.5), g.quadraticCurveTo(w * 0.5, h * 1.03, w * 0.25, h * 0.5), g.fill();
  leaning(g, 'EUROCAL', w * 0.345, h * 0.5, w * 0.052, h * 0.46, '#2f56a8', '#3a2a28');
}
function brands(g, w, h) {
  ground(g, w, h, '#77706a'); (g.fillStyle = '#4c4645'), g.fillRect(0, h * 0.42, w, h * 0.3);
  says(g, 'ΣΧΕΔΙΑΣΜΟΣ · ΚΑΤΑΣΚΕΥΕΣ · ΕΞΟΠΛΙΣΜΟΣ', w / 2, h * 0.13, w * 0.94, 'plain', h * 0.15, '#2c2827'), says(g, 'ΕΣΤΙΑΤΟΡΙΩΝ · ΞΕΝΟΔΟΧΕΙΩΝ · ΜΑΖΙΚΗΣ ΕΣΤΙΑΣΗΣ', w / 2, h * 0.31, w * 0.94, 'plain', h * 0.13, '#2c2827');
  ['Electrolux', 'SILANOS', 'UNOX', 'BERTO’S'].forEach((t, k) => says(g, t, w * (0.14 + 0.24 * k), h * 0.57, w * 0.2, 'plain', h * 0.16, '#e4e0d8')), (g.fillStyle = '#cfcac2'), g.fillRect(w * 0.08, h * 0.84, w * 0.8, h * 0.06);
}
function oleonidas(g, w, h) {
  ground(g, w, h, '#4d555e');
  for (const [d, col] of [[8, '#22262b'], [5, '#30353b'], [0, '#f3f2ee']]) says(g, 'OLEONIDAS.GR', w * 0.5 + d, h * 0.44 + d, w * 0.8, 'didot', h * 0.5, col);
  says(g, 'Professional Equipment', w * 0.74, h * 0.84, w * 0.34, 'slab', h * 0.15, '#e6e4de');
}
function dirty(g, w, h, seed) {
  ground(g, w, h, '#e3dedb'); const r = dice(seed);
  for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(150,140,132,${0.05 + 0.08 * r()})`), g.fillRect(w * r(), 0, 3 + 12 * r(), h * (0.3 + 0.7 * r()));
  (g.fillStyle = '#c5beba'); for (let k = 0; k < 5; k++) g.fillRect((w * k) / 5, 0, 2, h);
}
function goods(g, w, h) {
  dirty(g, w, h, 5);
  ['ΝΤΟΝΕΡ', 'ΠΛΑΤΩ', 'ΚΑΡΒΟΥΝΙΕΡΕΣ', 'ΠΑΓΚΟΙ', 'ΛΑΝΤΖΕΣ', 'ΠΟΤΗΡΙΕΡΕΣ'].forEach((t, k) => {
    const x = w * (k < 3 ? 0.33 : 0.68), y = h * (0.22 + 0.29 * (k % 3));
    (g.fillStyle = '#3d2b38'), g.beginPath(), g.arc(x - 9, y, 5, 0, 7), g.fill(), says(g, t, x, y, 170, 'plain', h * 0.24, '#a34a4e');
  });
}
/** The words of the list begin under each other. */
const list = (g, w, h) => { const say = g.fillText; g.fillText = function (t, x, y, m) { g.textAlign = 'left', say.call(g, t, x, y, m); }; goods(g, w, h), (g.fillText = say); };
function grills(g, w, h) {
  dirty(g, w, h, 9), says(g, 'ΨΗΣΤΑΡΙΕΣ', w * 0.36, h * 0.48, w * 0.62, 'slab', h * 0.72, '#b0474c');
}
const red = (text, back, col) => (g, w, h) => (ground(g, w, h, back), says(g, text, w / 2, h * 0.54, w * 0.86, 'plain', h * 0.72, col));

/** The hoarding on the gable: bags with letters, two heaters and a stove. */
function mall(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f1f1ef'), f.addColorStop(0.62, '#ecebea'), f.addColorStop(0.7, '#d5d2d0'), f.addColorStop(1, '#e6e4e1'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  [['E', '#c22c38', '#8e2430'], ['X', '#e9b32a', '#c98b1c'], ['T', '#3e3f8f', '#2c2f6e'], ['R', '#3f8f4c', '#2f7240'], ['A', '#8fb93c', '#4d8f3e']].forEach(([c, a, b], k) => {
    const x = w * (0.1 + k * 0.108), y = h * 0.09, q = w * 0.112;
    g.strokeStyle = '#8d8d8b', g.lineWidth = 3, g.beginPath(), g.arc(x + q / 2, y, q * 0.26, Math.PI, 0), g.stroke();
    (g.fillStyle = a), g.beginPath(), g.moveTo(x, y), g.lineTo(x + q, y - (k % 2 ? 0 : 5)), g.lineTo(x + q, y + q * 1.45), g.lineTo(x, y + q * 1.4), g.fill(), (g.fillStyle = b), g.fillRect(x + q * 0.84, y, q * 0.16, q * 1.4);
    says(g, c, x + q * 0.45, y + q * 0.72, q, 'round', q * 0.95, '#ffffff');
  });
  says(g, 'Ma', w * 0.74, h * 0.165, w * 0.17, 'round', h * 0.12, '#c4263a'), says(g, 'll', w * 0.86, h * 0.165, w * 0.1, 'round', h * 0.12, '#33459b');
  [['Τα πάντα για', 'soft'], ['το ΣΠΙΤΙ, την ΥΓΕΙΑ,', 'round'], ['την ΟΜΟΡΦΙΑ,', 'round'], ['την ΟΙΚΟΓΕΝΕΙΑ!', 'round']].forEach(([t, face], k) => says(g, t, w * 0.29, h * (0.295 + 0.062 * k), w * 0.44, face, h * 0.04, '#55565c'));
  says(g, 'KUMTEL', w * 0.77, h * 0.36, w * 0.3, 'fat', h * 0.062, '#2f8fb8'), says(g, 'BEST', w * 0.46, h * 0.585, w * 0.2, 'plain', h * 0.05, '#b8314a');
  const heater = (x, y, a, b, n) => {
    (g.fillStyle = '#4a4245'), g.fillRect(w * x, h * y, w * a, h * b);
    const q = g.createLinearGradient(0, h * y, 0, h * (y + b)); q.addColorStop(0, '#e8842a'), q.addColorStop(0.5, '#f7c25a'), q.addColorStop(1, '#d9661c'), (g.fillStyle = q), g.fillRect(w * (x + 0.02), h * (y + 0.025), w * (a - 0.04), h * (b - 0.05));
    (g.fillStyle = 'rgba(120,60,20,.6)'); for (let k = 1; k < n; k++) g.fillRect(w * (x + 0.02), h * (y + 0.025 + ((b - 0.05) * k) / n), w * (a - 0.04), 3);
  };
  heater(0.57, 0.43, 0.37, 0.25, 5), heater(0.68, 0.59, 0.26, 0.27, 8), heater(0.53, 0.76, 0.25, 0.09, 3);
  (g.fillStyle = '#7e2438'), g.beginPath(), g.ellipse(w * 0.27, h * 0.66, w * 0.2, h * 0.045, 0, 0, 7), g.fill(), g.fillRect(w * 0.07, h * 0.66, w * 0.4, h * 0.15), g.beginPath(), g.ellipse(w * 0.27, h * 0.81, w * 0.2, h * 0.04, 0, 0, 7), g.fill();
  g.strokeStyle = '#b9959c', g.lineWidth = 3; for (const q of [0.16, 0.1, 0.05]) g.beginPath(), g.ellipse(w * 0.27, h * 0.655, w * q, h * q * 0.22, 0, 0, 7), g.stroke();
  (g.fillStyle = '#e0913c'), g.fillRect(w * 0.14, h * 0.71, w * 0.1, h * 0.045), (g.fillStyle = '#d6c8c8'), g.fillRect(w * 0.29, h * 0.72, w * 0.09, h * 0.04);
  scrawl(g, w * 0.24, h * 0.9, 3, h * 0.055, '#bb3f58', 3), scrawl(g, w * 0.6, h * 0.9, 3, h * 0.055, '#3a8a5a', 8);
}
/** Letters of spray, one leaning on the other. */
function scrawl(g, x, y, n, size, col, seed, wide = 4) {
  const r = dice(seed * 977 + 3), face = wide > 5 ? 'fat' : ['comic', 'brush', 'thin'][seed % 3]; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const c = 'RHDMBCXESKLYNTOAF'[Math.floor(17 * r())];
    g.save(), g.translate(x + (k + 0.5) * size * 0.86, y + size * 0.14 * (r() - 0.5)), g.rotate(0.35 * (r() - 0.5)), g.transform(1, 0, -0.18, 1, 0, 0), (g.strokeStyle = col), (g.lineWidth = Math.max(1, wide / 2));
    says(g, c, 0, 0, size * 1.3, face, size * 1.05, col), g.strokeText(c, 0, 0, size * 1.3), g.restore();
  }
}
/** A tag in one stroke: loops of all sizes that say nothing. */
function squiggle(g, x, y, long, high, col, seed, wide) {
  const r = dice(seed * 733 + 11); r(); const turns = 2 + Math.floor(4 * r()), lean = 0.5 * r(), size = Array.from({ length: turns + 1 }, () => 0.35 + 0.65 * r()), fat = (long / turns) * (0.3 + 0.5 * r());
  (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k <= turns * 14; k++) { const t = k / 14, n = Math.floor(t), s = size[n] + ((size[n + 1] ?? size[n]) - size[n]) * (t - n), up = Math.sin(t * 6.283) * high * 0.5 * s; g.lineTo(x + (long * t) / turns + fat * Math.cos(t * 6.283) - up * lean, y + up); }
  const end = r(); end < 0.35 ? g.lineTo(x + long * 0.3, y + high * 0.75) : end < 0.6 && g.lineTo(x + long * 1.25, y - high * 0.5); g.stroke();
}
/** Dark green sheets that hang before the ruin, and what is sprayed on them. */
const sheets = (seed) => (g, w, h) => {
  ground(g, w, h, '#26352d'); const r = dice(41 * seed);
  for (let k = 0; k < 40; k++) (g.fillStyle = r() < 0.5 ? 'rgba(12,20,16,.28)' : 'rgba(120,150,130,.05)'), g.fillRect(w * r(), 0, 4 + 22 * r(), h);
  (g.fillStyle = 'rgba(10,16,12,.6)'); for (const x of [0.33, 0.655, 0.99]) g.fillRect(w * x, 0, 5, h);
  const faint = ['rgba(186,192,180,.6)', 'rgba(170,178,166,.45)', 'rgba(150,84,80,.6)', 'rgba(196,200,190,.5)'];
  for (let k = 0; k < 4; k++) { const x = w * (0.04 + 0.24 * k + 0.03 * r()), y = h * (0.3 + 0.12 * r()), col = faint[(k + seed) % 2 ? 0 : 3]; (k + seed) % 2 ? scrawl(g, x, y, 3 + (k % 2), h * (0.2 + 0.1 * r()), col, seed * 6 + 3 * k + 1, 2) : squiggle(g, x, y, w * 0.13, h * 0.3, col, seed * 10 + k, 3); }
  for (let k = 0; k < 17; k++) { const x = w * (0.02 + 0.057 * k), y = h * (0.62 + 0.28 * r()); k % 3 ? squiggle(g, x, y, w * (0.025 + 0.03 * r()), h * (0.06 + 0.08 * r()), faint[k % 4], seed * 40 + k, 1.4) : scrawl(g, x, y, 3, h * (0.06 + 0.05 * r()), faint[k % 4], seed * 30 + k, 1); }
};
/** Plaster that has come off here and there, and the courses of brick and stone under it. */
function masonry(g, w, h) {
  ground(g, w, h, '#cfc3ab'); const r = dice(59);
  for (let y = 0; y < h; y += 6) for (let x = -12 * r(); x < w;) { const a = 9 + 12 * r(); (g.fillStyle = ['rgba(176,140,104,.5)', 'rgba(226,218,200,.6)', 'rgba(150,126,102,.4)', 'rgba(206,186,156,.6)'][Math.floor(4 * r())]), g.fillRect(x, y, a - 1.4, 4.7), (x += a); }
  for (let k = 0; k < 46; k++) (g.fillStyle = 'rgba(224,216,200,.5)'), g.beginPath(), g.ellipse(w * r(), h * r(), 14 + 42 * r(), 6 + 20 * r(), 0.4 * r(), 0, 7), g.fill();
  for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(88,70,56,.16)'), g.fillRect(w * r(), 0, 2 + 6 * r(), h * (0.1 + 0.5 * r()));
}
const painted = (seed) => (g, w, h) => {
  ground(g, w, h, '#d0c5b0'); const r = dice(77 * seed), order = [0, 1, 2, 3].map((k) => (k * (seed === 2 ? 3 : 1) + seed) % 4);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['rgba(240,232,214,.35)', 'rgba(150,120,90,.25)', 'rgba(110,90,74,.18)'][k % 3]), g.fillRect(w * r(), h * r(), 10 + 50 * r(), 4 + 14 * r());
  [0.03, 0.28, 0.53, 0.78].forEach((x, k) => { const [col, edge] = [['#7d5a94', '#3b2a4a'], ['#c56a6a', '#7a3a3c'], ['#f1f0ea', '#2c3038'], ['#5fae4c', '#24482a']][order[k]], s = seed * 9 + k; scrawl(g, w * x, h * 0.56, 4, h * 0.62, edge, s, 13), scrawl(g, w * x, h * 0.56, 4, h * 0.62, col, s, 7); });
};

const backs = closed([[0, 15.79], [2, 16.8]], PLUM, 4.4);
const eurocal = {
  name: 'pireos-iera-odos eurocal', at: AT, seed: 13127, levels: 2, gf: 4.4, fh: 3.3, back: 0, first: 9, paint: PLUM,
  ring: [[-14.9, -40.2, 1], [-19.5, -25.1, 1], [-34, -30, 1], [-34, -46.8, 0]],
  frames: { S: { wall: 1 }, ...backs.frames },
  storeys: { 1: [[15.3, 'blind']], ...backs.storeys },
  plain: [['S', 0, null, -0.8, 4.4, 0, PLUM], ...backs.plain],
  panes: [['S', 0.5, 4.2, 4.95, 6.95, 0.04, BIG, OFFICE, 1, 1], ['S', 6.9, 9.6, 4.95, 6.75, 0.04, BIG, OFFICE, 1, 1], ['S', 10.1, 12.8, 4.95, 6.75, 0.04, BIG, OFFICE, 1, 1]],
  boxes: [
    ['S', 4.25, 5.3, -0.8, 7.7, 0, 0.14, 0x44343a], ['S', 14.3, 15.3, -0.8, 7.7, 0, 0.14, 0x44343a], ['S', 0, 0.42, -0.8, 7.7, 0, 0.14, 0x44343a],
    ['S', 0.45, 4.2, 3, 3.16, 0, 0.18, 0x3a5f8c], ['S', 5.4, 9.3, 2.85, 3.16, 0, 0.3, 0x3a5f8c], ['S', 5.4, 5.6, 0.2, 2.85, 0, 0.12, 0xa8302a], ['S', 0.45, 14.3, -0.6, 0.28, 0, 0.12, 0x9a918a],
    ['S', -0.1, 4.95, 3.16, 4.5, 0, 0.42, 0x77706a], ['S', 4.95, 15.3, 3.16, 4.5, 0, 0.5, 0xaaa59b],
    // the box that stands out round the two windows upstairs, and the visor over it
    ['S', 6.35, 13.3, 4.62, 4.8, 0, 0.75, 0x4a2f33], ['S', 6.35, 6.75, 4.8, 7.35, 0, 0.6, 0x44343a], ['S', 12.95, 13.3, 4.8, 7.35, 0, 0.6, 0x44343a], ['S', 9.65, 10.05, 4.8, 7.35, 0, 0.5, 0x44343a], ['S', 5.7, 14, 7.35, 7.62, 0, 1.45, 0x4a2f33],
    ['S', -0.1, 15.35, 7.85, 9.85, 0.02, 0.36, 0xe6b51c], ['w0', 0, 4.4, 7.85, 9.85, 0.02, 0.3, 0xe8c02a], ['S', 0, 15.3, 8.6, 9.6, -0.6, -0.4, 0x6f6a66],
    ...[0.6, 2.7, 4.8, 6.9, 9, 11.1, 13.2, 14.9].flatMap((u) => [['S', u, u + 0.05, 9.85, 10.4, 0, 0.05, 0x9a9da0], ['S', u, u + 0.05, 10.36, 10.42, 0, 1.3, 0x9a9da0], ['S', u - 0.14, u + 0.2, 10.28, 10.5, 1.2, 1.45, 0xc9cbcc]]),
  ],
  boards: [['S', -0.1, 15.35, 7.85, 9.85, 0.39, 'roof', 0.25], ['w0', 0.05, 4.35, 7.85, 9.85, 0.33, 'side', 0.2], ['S', 4.95, 15.3, 3.18, 4.48, 0.53, 'metal', 0.1], ['S', -0.1, 4.95, 3.18, 4.48, 0.45, 'brands', 0.05], ['S', 9.7, 11.8, 2.77, 3.12, 0.14, 'way', 0.2], ['S', 0.45, 4.2, 0.28, 3, 0.05, 'wide', 0.2], ['S', 5.5, 9.25, 0.28, 2.86, 0.05, 'wide', 0.2], ['S', 9.75, 11.75, 0.1, 2.77, 0.05, 'entry', 0.2], ['S', 12.2, 14.25, 0.28, 3.1, 0.05, 'entry', 0.2]],
  pictures: { roof: [700, 92, roofSign], side: [240, 112, sideSign], metal: [690, 87, metal], brands: [360, 92, brands], way: [140, 26, red('ΕΙΣΟΔΟΣ', '#33619a', '#fff')], wide: [330, 238, kitchen(2, 4)], entry: [170, 230, kitchen(2, 6)] },
  glows: [['S', 7.3, 1.3, 3, 1.8, 1.7, 1.5]],
};

const LILAC = 0xdcd8dc, hidden = closed([[0, 9.9], [1, 7.15]], LILAC, 5.5);
const equipment = {
  name: 'pireos-iera-odos oleonidas', at: AT, seed: 17987, levels: 1, gf: 5.5, fh: 0, back: 0, first: 9, paint: LILAC,
  ring: [[-17.6, -31.5, 0], [-7.7, -31.6, 0], [-5.2, -24.9, 1], [-11.9, -22.5, 1], [-19.5, -25.1, 0]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, ...hidden.frames },
  storeys: { 2: [[7.12, 'blind']], 3: [[8.03, 'blind']], ...hidden.storeys },
  plain: [['E', 0, null, -0.8, 5.5, 0, LILAC], ['S', 0, null, -0.8, 4.1, 0, PLUM], ['S', 0, null, 4.1, 5.5, 0, LILAC], ...hidden.plain],
  panes: [],
  boxes: [['E', -0.1, 7.2, 6.36, 6.52, -0.3, 0.4, 0xb9b4ae], ['S', 0, 8.3, 6.36, 6.52, -0.3, 0.4, 0xb9b4ae], ['E', 0.02, 7.1, 3.72, 4.95, 0, 0.12, 0x4d555e], ['E', 3.6, 3.8, 0.4, 3.45, 0, 0.1, 0xe9e7e6],
    ['S', 0, 8.03, 4.05, 4.18, 0, 0.12, 0x4a3841], ['S', 0, 0.25, -0.8, 6.36, 0, 0.1, 0x5d5355], ['S', 6.15, 7.95, 0.05, 0.9, 0, 0.03, 0x66423f],
    ['E', 0, 7.12, -0.8, 0.4, 0, 1.1, 0xb5aea6], ['E', -0.4, 7.12, -0.8, 0.2, 1.1, 1.5, 0xa79f97]],
  boards: [['E', 0.02, 7.1, 3.72, 4.95, 0.15, 'name', 0.5], ['E', 0.8, 3.62, 0.42, 3.42, 0.05, 'pale', 0.25], ['E', 3.78, 6.15, 0.42, 3.42, 0.05, 'pale', 0.25], ['S', 0.7, 6.1, 0.28, 3.3, 0.05, 'brownish', 0.2], ['S', 6.5, 7.7, 1.55, 2.15, 0.05, 'tag']],
  pictures: { name: [690, 120, oleonidas], pale: [270, 300, kitchen(2, 12, '#7f8d8e')], brownish: [420, 235, kitchen(3, 17)], tag: [110, 55, (g, w, h) => (ground(g, w, h, '#443438'), scrawl(g, w * 0.08, h * 0.5, 4, h * 0.42, '#d9d2da', 6, 3))] },
  glows: [['E', 3.5, 1.4, 3, 2.4, 2.2, 1.9]],
};

const WORN = 0xd9d4d0, shed = closed([[0, 14.9], [1, 9.05], [3, 9.05]], WORN, 3.5);
const grillShop = {
  name: 'pireos-iera-odos psistaries', at: AT, seed: 17988, levels: 1, gf: 3.5, fh: 0, back: 0, first: 9, paint: WORN,
  ring: [[-8.3, -33.4, 2], [5.7, -38.5, 2], [8.8, -30, 1], [-5.2, -24.9, 0]],
  frames: { E: { wall: 2 }, ...shed.frames },
  storeys: { 2: [[14.9, 'blind']], ...shed.storeys },
  plain: [['E', 0, null, -0.8, 3.5, 0, WORN], ...shed.plain],
  panes: [[1, 4.6], [4.8, 9.3], [11.8, 14.6]].map(([a, z]) => ['E', a, z, 2.85, 3.38, 0.04, BIG, OFFICE, 2, 1]),
  boxes: [
    ['E', 0, 14.95, 3.42, 4.5, 0, 0.45, WORN], ['E', 0.95, 14.7, 2.74, 2.86, 0, 0.1, 0xc9c4bf], ['E', 0.9, 14.8, -0.6, 0.2, 0, 0.1, 0xa39c94], ...[0.95, 2.3, 4.7, 7.1, 9.4, 11.7, 14.65].map((u) => ['E', u - 0.05, u + 0.06, -0.4, 3.42, 0, 0.14, 0xc6c1bb]),
    ['E', 9.5, 11.65, 2.76, 3.4, 0.1, 0.26, 0xa3262e], ['w0', 8.6, 9.4, 3.5, 6.7, -1.2, -0.4, 0x9c6a4c], ['w0', 8.5, 9.5, 6.7, 6.9, -1.3, -0.3, 0x8a5c42],
  ],
  // the roofs of the old workshop behind the sign, one gable after the other
  sweeps: [[1.2, 5.8], [5.8, 10.4], [10.4, 14.6]].map(([a, z]) => ({ path: [['w3', 0.6], ['w3', 8.8]], profile: [[-a, 4.4], [-(a + z) / 2, 5.7], [-z, 4.4]], col: 0x8b847c })),
  boards: [['E', 0.02, 6.9, 3.43, 4.49, 0.48, 'goods', 0.05], ['E', 6.9, 14.93, 3.43, 4.49, 0.48, 'grills', 0.05], ['E', 9.55, 11.6, 2.8, 3.38, 0.29, 'way', 0.1], ['E', 2.5, 4.5, 2.92, 3.3, 0.07, 'street'], ...[[2.36, 4.64], [4.76, 7.04], [7.16, 9.34], [9.46, 11.64], [11.76, 14.6]].map(([a, z]) => ['E', a, z, 0.2, 2.74, 0.05, 'idle', 0.05]), ['E', 1.02, 2.24, 0.2, 2.74, 0.05, 'bare']],
  pictures: { goods: [480, 74, list], grills: [600, 80, grills], way: [150, 42, red('ΕΙΣΟΔΟΣ', '#a3262e', '#efe6e2')], street: [160, 30, red('ΙΕΡΑ ΟΔΟΣ 2', '#4a5458', '#d9dcda')], idle: [230, 254, kitchen(1, 21, '#76827f')], bare: [90, 190, (g, w, h) => { dirty(g, w, h, 3), scrawl(g, 8, h * 0.3, 4, 20, '#a5569a', 5, 3); }] },
};

const around = closed([[0, 6.1], [1, 9.99], [2, 15.86], [5, 20.52]], STONE, 5.2);
const VOID = 0x211a17, FRAME = 0x6b4a38, HIGH = [4.25, 6.45, 13.9, 17, 26.8, 28.9], LOW = [2.2, 9.2, 11.8, 19.1, 21.9, 24.6, 31.5];
const ruin = {
  name: 'pireos-iera-odos ruin', at: AT, seed: 13109, levels: 2, gf: 5.2, fh: 3.1, back: 0, first: 9, paint: STONE,
  ring: [[36.6, -44.2, 2], [33.4, -49.4, 2], [42, -54.5, 2], [51.9, -42.1, 1], [23.5, -25.2, 1], [19, -33.7, 2]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, ...around.frames },
  storeys: { 3: [[33.05, 'blind']], 4: [[9.62, 'blind']], ...around.storeys },
  plain: [['S', 0, null, -0.8, 5.2, 0, STONE], ['W', 0, null, -0.8, 5.2, 0, STONE], ...around.plain, ...HIGH.map((u) => ['S', u - 0.55, u + 0.55, 5.32, 7.6, 0.045, VOID]), ...LOW.map((u) => ['S', u - 0.55, u + 0.55, 6.05, 7.6, 0.045, VOID])],
  panes: [],
  boxes: [
    ...[...HIGH, ...LOW].flatMap((u, k) => { const y = k < HIGH.length ? 5.32 : 6.05; return [['S', u - 0.62, u - 0.5, y, 7.66, 0, 0.08, FRAME], ['S', u + 0.5, u + 0.62, y, 7.66, 0, 0.08, FRAME], ['S', u - 0.6, u + 0.6, 7.56, 7.68, 0, 0.08, FRAME], ['S', u - 0.82, u + 0.82, 8.02, 8.18, 0, 0.18, 0xc2ac8a], ...(k % 3 === 1 ? [['S', u + 0.02, u + 0.5, y + 0.04, 7.55, 0.03, 0.09, 0x5d4436]] : [])]; }),
    ...[[2.7, 7.8], [12.6, 18.4], [25.5, 30.6]].flatMap(([a, z]) => [['S', a, z, 5.16, 5.3, 0, 1, 0xb5a78f], ...[a + 0.4, (a + z) / 2, z - 0.4].map((u) => ['S', u - 0.1, u + 0.1, 4.8, 5.16, 0, 0.75, 0x9c8a70])]),
    ['S', 0, 33.05, 8.75, 8.95, 0, 0.22, 0xc9b48f], ['S', 0, 33.05, 8.95, 9.2, 0, 0.36, 0xbda682],
    ['S', 0.02, 33, -0.6, 3.75, 0.02, 0.85, 0x26352d], ['S', 0, 33.05, 3.75, 3.86, 0, 1.15, 0x1d2923], ['W', 7, 9.6, -0.6, 7.9, 0.02, 0.3, 0x26352d],
    ...[3.5, 10.2, 15.4, 21, 27.5].map((u) => ['S', u, u + 0.7, 9.6, 10.9, -2.3, -1.6, 0x9c7058]), ['W', 1.1, 8.95, 1.4, 8.4, 0.02, 0.34, 0xc9c8c4],
  ],
  // the tiles that are left
  sweeps: [{ path: [['S', 0], ['S']], profile: [[0.5, 9.18], [0.52, 9.32], [-4.6, 11.1], [-9.2, 9.3]], col: 0x86644f }],
  boards: [['W', 1.12, 8.93, 1.42, 8.38, 0.37, 'mall', 0.3], ...[0, 1, 2].flatMap((k) => [['S', 0.03 + k * 11, 10.98 + k * 11, 0.02, 3.72, 0.88, `sheets${k % 2}`]]), ...[[0.05, 11], [11, 22], [22, 33]].map(([a, z], k) => ['S', a, z, 3.88, 5.14, 0.03, `painted${k % 2}`]), ...[[0.05, 11], [11, 22], [22, 33]].map(([a, z]) => ['S', a, z, 5.2, 8.75, 0.02, 'masonry'])],
  pictures: { mall: [440, 392, mall], ...Object.fromEntries([0, 1].flatMap((k) => [[`sheets${k}`, [470, 158, sheets(k + 1)]], [`painted${k}`, [560, 64, painted(k + 1)]]])), masonry: [440, 142, masonry] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '11_25': { 13127: eurocal, 17987: equipment, 17988: grillShop, 13109: ruin } };
