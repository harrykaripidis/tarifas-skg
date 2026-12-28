// Υμηττού with Μετεώρων: the Opel showroom. Measured on Mapillary 641356517438818, 763301314681022, 1140495919870312, 408045301272464, 1530604027359845 and 182492150790382 (May 2022).
// The long front stands 2.5 m before its two ends, and the ground floor lies back in the line of those ends: that is why it has a frame of its own behind the round columns.
import { BIG, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [402, 1573];
const WHITE = 0xe4e4e0, BAND = 0xc9cbd0, COLUMN = 0xdfe3e6, DARK = 0x23262b;
const YELLOW = '#f2b90c', BLUE = '#3f6ea6';

const opelMark = (g, x, y, r) => { (g.strokeStyle = '#6d6a55'), (g.lineWidth = r * 0.2), g.beginPath(), g.arc(x, y, r * 0.8, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 1.25, y + r * 0.12), g.lineTo(x + r * 0.1, y + r * 0.12), g.lineTo(x - r * 0.1, y - r * 0.12), g.lineTo(x + r * 1.25, y - r * 0.12), g.stroke(); };
/** blue: share of the board that is blue; word: what stands on it, if it stands on the right */
const opel = (blue, word) => (g, w, h) => {
  ground(g, w, h, YELLOW), (g.fillStyle = BLUE), word ? g.fillRect(w * (1 - blue), 0, w * blue, h) : g.fillRect(0, 0, w * blue, h);
  if (word) opelMark(g, w * (1 - blue) / 2, h * 0.36, h * 0.24), says(g, 'OPEL', w * (1 - blue) / 2, h * 0.8, w * 0.3, 'plain', h * 0.24, '#6d6a55', 800), says(g, word, w * (1 - blue / 2), h * 0.52, w * blue * 0.86, 'plain', h * 0.42, '#e9edf2', 400);
  else opelMark(g, w * (blue + 0.15), h * 0.5, h * 0.34), says(g, 'OPEL', w * (blue + 0.37), h * 0.53, w * 0.25, 'plain', h * 0.52, '#6d6a55', 800);
};
const bestCar = (g, w, h) => { ground(g, w, h, '#c9cbd0'), says(g, 'Best car', w / 2 + 2, h * 0.55 + 3, w * 0.94, 'plain', h * 0.78, '#83868c'), says(g, 'Best car', w / 2, h * 0.52, w * 0.94, 'plain', h * 0.78, '#f4f4f2'); };
// an olive hides the red half of the name and the end of the line below it in every photograph: strokes only
function kinisis(g, w, h) {
  ground(g, w, h, '#dcdddf'), g.save(), g.transform(1, 0, -0.22, 1, h * 0.1, 0), says(g, 'KINISIS', w * 0.29, h * 0.42, w * 0.4, 'plain', h * 0.62, '#34363c', 800);
  (g.fillStyle = '#b5333c'); for (let k = 0; k < 4; k++) { const x = w * (0.505 + 0.08 * k); g.beginPath(), g.moveTo(x, h * 0.66), g.lineTo(x + w * 0.02, h * 0.19), g.lineTo(x + w * 0.07, h * 0.19), g.lineTo(x + w * 0.07, h * 0.66), g.lineTo(x + w * 0.05, h * 0.66), g.lineTo(x + w * 0.045, h * 0.4), g.lineTo(x + w * 0.02, h * 0.66), g.fill(); }
  g.restore(), says(g, 'Always', w * 0.54, h * 0.83, w * 0.14, 'plain', h * 0.24, '#50535a', 400), (g.fillStyle = '#7b7e84'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.625 + 0.025 * k), h * 0.8, w * 0.017, h * 0.09);
}
function car(g, x, y, l, col) {
  (g.fillStyle = col), g.beginPath(), g.moveTo(x, y), g.lineTo(x + l * 0.02, y - l * 0.16), g.lineTo(x + l * 0.2, y - l * 0.21), g.quadraticCurveTo(x + l * 0.34, y - l * 0.36, x + l * 0.5, y - l * 0.36), g.quadraticCurveTo(x + l * 0.78, y - l * 0.36, x + l * 0.95, y - l * 0.2), g.lineTo(x + l, y), g.fill();
  (g.fillStyle = '#1c2127'), g.beginPath(), g.moveTo(x + l * 0.25, y - l * 0.21), g.quadraticCurveTo(x + l * 0.38, y - l * 0.32, x + l * 0.5, y - l * 0.32), g.quadraticCurveTo(x + l * 0.72, y - l * 0.32, x + l * 0.84, y - l * 0.21), g.fill();
  for (const k of [0.2, 0.8]) (g.fillStyle = '#121315'), g.beginPath(), g.arc(x + l * k, y, l * 0.085, 0, 7), g.fill(), (g.fillStyle = '#5f6468'), g.beginPath(), g.arc(x + l * k, y, l * 0.05, 0, 7), g.fill();
}
/** The showroom is painted, cars and all: the rooms of the game have no cars in them. */
function show(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b3136'), f.addColorStop(0.6, '#3b4244'), f.addColorStop(1, '#5d605e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#78888a'), g.fillRect(w * 0.36, h * 0.3, w * 0.2, h * 0.38), (g.fillStyle = '#23282b'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.36 + 0.04 * k), h * 0.3, 3, h * 0.38);
  (g.fillStyle = '#8b9598'); for (const x of [0.12, 0.62, 0.9]) g.fillRect(w * x, 0, w * 0.035, h * 0.8);
  (g.fillStyle = '#fff6dc'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.03 + 0.062 * k), h * (0.06 + 0.07 * (k % 3)), 7, 3);
  car(g, w * 0.04, h * 0.82, w * 0.25, '#a3a9ab'), car(g, w * 0.4, h * 0.79, w * 0.2, '#43181c'), car(g, w * 0.69, h * 0.82, w * 0.25, '#b4b8b8');
  (g.fillStyle = 'rgba(22,28,32,.34)'), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,215,225,.10)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.3, 0), g.lineTo(w * 0.48, 0), g.lineTo(w * 0.28, h), g.fill();
  (g.fillStyle = '#17191c'), g.fillRect(0, h * 0.92, w, h * 0.08); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h);
}
// the panes of the game show pale rooms by day; this glass is navy in every photograph
const navy = (bays) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#35405f'), f.addColorStop(0.5, '#27304a'), f.addColorStop(1, '#1d2336'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(150,175,215,.10)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.37, h), g.fill();
  (g.fillStyle = '#14171f'); for (let k = 0; k <= bays; k++) g.fillRect((w * k) / bays - 2, 0, 4, h); for (const y of [0, 0.36, 0.985]) g.fillRect(0, h * y, w, 3);
};
function poster(g, w, h) { ground(g, w, h, '#d9c21a'), car(g, w * 0.2, h * 0.62, w * 0.56, '#3c3d2c'), (g.fillStyle = '#5b5312'), g.fillRect(w * 0.55, h * 0.84, w * 0.35, 5), g.fillRect(w * 0.62, h * 0.9, w * 0.28, 4); }
function gate(g, w, h) { // the shutter hangs half open over the workshop
  ground(g, w, h, '#3a3a38'), (g.fillStyle = '#8c8b84'), g.fillRect(w * 0.05, h * 0.3, w * 0.35, h * 0.3), (g.fillStyle = '#55524e'), g.fillRect(0, h * 0.86, w, h * 0.14), car(g, w * 0.02, h * 0.92, w * 0.42, '#1d1f22'), car(g, w * 0.44, h * 0.9, w * 0.5, '#62656c');
  (g.fillStyle = '#d9d5c9'), g.fillRect(0, 0, w, h * 0.32), (g.fillStyle = '#a9a598'); for (let y = h * 0.15; y < h * 0.32; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#bdb9ac'), g.fillRect(0, h * 0.13, w, 4);
}
const badge = (g, x, y, r, kind) => {
  g.beginPath(); if (kind === 'fiat') g.arc(x, y, r, 0, 7); else g.moveTo(x - r * 0.9, y - r * 0.8), g.quadraticCurveTo(x, y - r * 1.2, x + r * 0.9, y - r * 0.8), g.quadraticCurveTo(x + r, y + r * 0.4, x, y + r), g.quadraticCurveTo(x - r, y + r * 0.4, x - r * 0.9, y - r * 0.8);
  (g.fillStyle = kind === 'fiat' ? '#a3202c' : '#26357e'), g.fill(), (g.strokeStyle = '#c9ccd1'), (g.lineWidth = r * 0.14), g.stroke(), says(g, kind === 'fiat' ? 'FIAT' : 'LANCIA', x, y, r * 1.5, 'plain', r * 0.62, '#f2f2f2', 800);
};
const badges = (g, w, h) => { ground(g, w, h, '#e4e4e0'); [['fiat', 0.13], ['fiat', 0.5], ['lancia', 0.87]].forEach(([k, x]) => badge(g, w * x, h * 0.5, h * 0.42, k)); };
const service = (g, w, h) => { ground(g, w, h, '#c4c5c8'), says(g, 'Jeep', w * 0.15, h * 0.5, w * 0.24, 'plain', h * 0.72, '#f3f3f1', 800), says(g, 'SERVICE', w * 0.47, h * 0.52, w * 0.3, 'plain', h * 0.44, '#3a3c42'), badge(g, w * 0.73, h * 0.5, h * 0.38, 'fiat'), badge(g, w * 0.9, h * 0.5, h * 0.38, 'lancia'); };

const house = {
  name: 'imittou-h3 opel', at: AT, seed: 13311, levels: 4, gf: 4.9, fh: 3.65, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.2, WHITE], flats: { rail: 'none', cloth: false },
  ring: [[-7.2, 8.3, 1], [-8.8, 6.4, 1], [12.8, -8.2, 1], [14.1, -6.1, 1], [16.9, -8.1, 1], [29, 9, 2], [12.5, 20.2, 2], [7.6, 12.6, 2], [2, 16.3, 2], [3.6, 18.1, 2], [-1.3, 21.2, 1], [-2.1, 19.5, 2], [-6.7, 22.5, 1], [-9.9, 10.1, 1]],
  frames: { R: { wall: 0 }, M: { wall: 1 }, L: { wall: 2 }, C: { wall: 3 }, B: { wall: 4 }, X: { wall: 10 }, W: { wall: 12 }, K: { wall: 13 }, A: { wall: 1, from: [0.05, -2.46], to: [25.95, -2.46] } },
  storeys: { 0: [[2.57, 'blind']], 1: [[26.07, 'blind']], 2: [[2.49, 'blind']], 3: [[3.45, 'blind']], 4: [[20.99, 'blind']], 10: [[1.92, 'blind']], 12: [[12.84, 'blind']], 13: [[3.24, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, DARK], ['C', 0, null, -0.8, 4.9, 0, DARK], ['K', 0, null, -0.8, 4.9, 0, DARK], ['B', 0, null, -0.8, 4.9, 0, 0xdcdad4], ['W', 0, 9.5, -0.8, 4.9, 0, DARK], ['W', 9.5, null, -0.8, 4.9, 0, WHITE], ['X', 0, null, -0.8, 4.9, 0, WHITE]],
  panes: [
    ['W', 0.4, 9.3, 0.1, 3.58, 0.05, BIG, OFFICE, 4], ['B', 13.4, 20.95, 0.1, 3.58, 0.05, BIG, OFFICE, 4],
    ['C', 0.1, 3.3, 0.15, 3.55, 0.05, BIG, OFFICE, 2], ['K', 0.1, 3.1, 0.15, 3.55, 0.05, BIG, OFFICE, 2],
    ['M', 15.2, 25.95, 4.95, 7.15, 0.04, BIG, OFFICE, 6, 1], ['R', 0.1, 2.45, 4.95, 7.15, 0.04, BIG, OFFICE, 1, 1], ['L', 0.1, 2.35, 4.95, 7.15, 0.04, BIG, OFFICE, 1, 1], ['C', 0.1, 3.35, 4.95, 7.15, 0.04, BIG, OFFICE, 2, 1], ['K', 0.1, 3.15, 4.95, 7.15, 0.04, BIG, OFFICE, 2, 1],
    
    
    ['W', 0.1, 9.4, 4.95, 7.15, 0.04, BIG, OFFICE, 5, 1], 
    ['W', 9.9, 12, 5.4, 6.2, 0.04, BIG, OFFICE, 2, 1], ['W', 9.9, 12, 2.2, 3, 0.04, BIG, SMALL, 2],
    ['B', 13.2, 20.9, 4.95, 7.15, 0.04, BIG, OFFICE, 5, 1], 
    ...[4.98, 8.4, 12].flatMap((y, k) => [['B', 1, 5.6, y, y + 2.1, 0.04, BIG, OFFICE, 3, k + 1], ['B', 7.4, 10, y, y + 2.1, 0.04, BIG, OFFICE, 2, k + 1]]),
    ['B', 2.2, 3.5, 0.9, 3.5, 0.05, BIG, SMALL], ['B', 10.35, 11.7, 1, 3.5, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['M', -0.12, 26.19, 3.6, 4.9, -0.3, 0.12, BAND], ['L', 0, 2.36, 3.61, 4.89, -0.3, 0.12, BAND], ['R', 0.12, 2.57, 3.61, 4.89, -0.3, 0.12, BAND], ['C', 0, 3.57, 3.6, 4.9, 0, 0.12, BAND], ['K', 0, 3.36, 3.6, 4.9, 0, 0.12, BAND], ['W', 0, 12.84, 3.61, 4.89, 0, 0.12, BAND], ['B', 0, 20.99, 3.61, 4.89, 0, 0.12, BAND],
    ['M', 0, 26.07, -0.8, 0.12, -2.46, 0, 0xa3a19c],
    ['M', 0, 26.07, 7.2, 8.05, 0, 0.1, WHITE], ['W', 0, 12.84, 7.2, 8.05, 0, 0.1, WHITE], ['B', 0, 20.99, 7.2, 8.05, 0, 0.1, WHITE], ['M', 0.1, 1.8, 8.45, 8.65, 0, 0.35, WHITE], ['M', 24.1, 25.7, 8.45, 8.65, 0, 0.35, WHITE],
    ['M', 0, 26.07, 15.8, 16.5, -0.25, 0.06, WHITE], ['W', 0, 12.84, 15.8, 16.5, -0.25, 0.06, WHITE], ['B', 0, 20.99, 15.8, 16.5, -0.25, 0.06, WHITE], ['L', 0, 2.49, 15.8, 16.49, -0.25, 0.05, WHITE], ['R', 0, 2.57, 15.8, 16.49, -0.25, 0.05, WHITE], ['C', 0, 3.45, 15.8, 16.48, -0.25, 0.05, WHITE], ['K', 0, 3.24, 15.8, 16.48, -0.25, 0.05, WHITE],
    ['M', 3, 22, 15.8, 17.7, -9, -3, 0x343a48], ['M', 1, 23.6, 17.7, 18.9, -10, -0.4, WHITE],
    ['M', 1.5, 9.3, 3.95, 5.1, 0.12, 0.32, 0x8d9096], ['M', 17.5, 25.1, 3.95, 5.1, 0.12, 0.32, 0x8d9096], ['B', 8.9, 12.75, 3.65, 5, 0.12, 0.4, 0x8d9096], ['B', 0.6, 8.6, 3.65, 5, 0.12, 0.4, 0xc4c5c8],
    ['M', -1.6, -1.54, 0, 5.6, 0.5, 0.56, 0xb9bcc0], ['M', -2.8, -2.74, 0, 5.6, 0.5, 0.56, 0xb9bcc0], ['M', -1.54, -0.7, 3.3, 5.5, 0.52, 0.54, 0xe3e4e6], ['M', -2.74, -1.9, 3.3, 5.5, 0.52, 0.54, 0xd3dc1c],
  ],
  rounds: [
    ...[0.5, 4.05, 11.4, 15.1, 22.2, 25.5].map((u) => ['M', u, -0.55, 0.42, -0.5, 3.62, COLUMN]), ['K', 2.75, 0.02, 0.4, -0.5, 3.62, COLUMN],
    ['M', 11.1, 0.06, 0.24, 11.8, 15.4, COLUMN], ['M', 15.1, 0.06, 0.24, 11.8, 15.4, COLUMN], ['B', 4, 0, 0.35, -0.5, 3.62, COLUMN], ['B', 9.95, 0, 0.35, -0.5, 3.62, COLUMN], ...[6.6, 10.6].map((u) => ['B', u, 0, 0.35, 4.9, 15.8, COLUMN]),
  ],
  floors: [['M', [[0, 0], [26.07, 0], [26.07, -2.5], [0, -2.5]], 3.64, false, 0xb4b6ba]],
  rails: [['M', 1.2, 23.4, 18.9, 0.5, -0.6, 'bars', 0x9a9da2]],
  boards: [
    ['M', 0.3, 1.6, 8.7, 11, 0.05, 'imittou-h3 navy small'], ['M', 3.2, 13.05, 8.1, 11, 0.05, 'imittou-h3 navy'], ['M', 13.05, 22.9, 8.1, 11, 0.05, 'imittou-h3 navy'], ['M', 24.3, 25.5, 8.7, 11, 0.05, 'imittou-h3 navy small'], ['M', 0.3, 1.6, 12.3, 14.8, 0.05, 'imittou-h3 navy small'], ['M', 3.2, 10.7, 11.8, 15.4, 0.05, 'imittou-h3 navy'], ['M', 11.4, 14.8, 11.9, 14.6, 0.05, 'imittou-h3 navy small'], ['M', 15.5, 22.9, 11.8, 15.4, 0.05, 'imittou-h3 navy'], ['M', 24.3, 25.5, 12.3, 14.8, 0.05, 'imittou-h3 navy small'], ['W', 1.6, 4.2, 8.1, 11, 0.05, 'imittou-h3 navy small'], ['W', 5.8, 8.3, 8.1, 11, 0.05, 'imittou-h3 navy small'], ['W', 1.6, 4.2, 11.8, 15.6, 0.05, 'imittou-h3 navy small'], ['W', 5.8, 8.3, 11.8, 15.6, 0.05, 'imittou-h3 navy small'], ['W', 9.8, 12.2, 8.1, 9, 0.05, 'imittou-h3 navy small'], ['W', 9.8, 12.2, 9.9, 10.5, 0.05, 'imittou-h3 navy small'], ['W', 9.8, 12.2, 11.3, 15.6, 0.05, 'imittou-h3 navy small'], ['B', 14.1, 16.4, 8.1, 11, 0.05, 'imittou-h3 navy small'], ['B', 17.4, 19.7, 8.1, 11, 0.05, 'imittou-h3 navy small'], ['B', 14.1, 16.4, 11.8, 15.6, 0.05, 'imittou-h3 navy small'], ['B', 17.4, 19.7, 11.8, 15.6, 0.05, 'imittou-h3 navy small'],
    ...[0, 8.64, 17.28].map((u) => ['A', u + 0.02, u + 8.6, 0.12, 3.6, 0.05, 'imittou-h3 show', 0.25]),
    ['A', 16.6, 19, 1.9, 3.55, 0.09, 'imittou-h3 poster', 0.15], ['B', 4.4, 9.55, 0, 3.58, 0.05, 'imittou-h3 gate', 0.1],
    ['M', 0.05, 15.1, 4.95, 7.15, 0.06, 'imittou-h3 kinisis', 0.1], ['M', 1.55, 9.25, 4, 5.05, 0.34, 'imittou-h3 opel', 0.7], ['M', 17.55, 25.05, 4, 5.05, 0.34, 'imittou-h3 opel', 0.7], ['W', 0.8, 8.3, 3.85, 4.85, 0.14, 'imittou-h3 opel', 0.7],
    ['M', 11.7, 14.7, 3.9, 4.6, 0.14, 'imittou-h3 best', 0.3], ['B', 16.9, 19.6, 3.9, 4.6, 0.14, 'imittou-h3 best', 0.3], ['M', 13.3, 17.4, 7.22, 8.03, 0.12, 'imittou-h3 badges', 0.1],
    ['B', 8.95, 12.7, 3.7, 4.95, 0.42, 'imittou-h3 service', 0.7], ['B', 0.65, 8.55, 3.7, 4.95, 0.42, 'imittou-h3 jeep', 0.2],
  ],
  pictures: { 'imittou-h3 navy': [420, 160, navy(6)], 'imittou-h3 navy small': [130, 150, navy(2)], 'imittou-h3 show': [640, 260, show], 'imittou-h3 poster': [200, 138, poster], 'imittou-h3 gate': [420, 290, gate], 'imittou-h3 kinisis': [700, 102, kinisis], 'imittou-h3 opel': [620, 86, opel(0.26)], 'imittou-h3 best': [300, 78, bestCar], 'imittou-h3 badges': [360, 71, badges], 'imittou-h3 service': [380, 126, opel(0.42, 'Service')], 'imittou-h3 jeep': [640, 101, service] },
  glows: [['A', 4.5, 1.4, 3.4, 3, 2.4, 1.2], ['A', 13, 1.4, 3.4, 3, 2.4, 1.2], ['A', 21.5, 1.4, 3.4, 3, 2.4, 1.2], ['B', 17, 1.3, 3, 2.8, 2.2, 1.2]],
  street: [
    ['clear', 'M', 2.7, 3.9, 1, 'tree'], ['clear', 'M', 21.7, 3.6, 1, 'tree'], ['clear', 'M', 2.8, 11.1, 0.8, 'tree'], ['clear', 'M', 12.3, 11, 0.8, 'tree'],
    ['mulberry', 'M', 2.5, 12.6, 0.8], ['mulberry', 'M', 11.1, 12, 0.7], ['plane', 'M', 22.1, 12, 1.1], ['clear', 'W', 6, 1.4, 1.2, 'stuff'], ['mulberry', 'W', 6, 1.4, 0.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_33': { 13311: house } };
