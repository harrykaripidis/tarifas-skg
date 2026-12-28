// Μεσογείων with Φειδιππίδου, Αγίου Θωμά, Αιτωλίας and Σεβαστουπόλεως. Measured on Mapillary 604914697597877, 283473190592866, 329743185777484, 498494668549079 and 116423464302295 (January 2022),
// 1101590427458846 and 783546779335436 (May 2022), 646971913298661, 665751944551756, 504584234697612 and 1579696565739999 (November 2021).
// The photos of the north side lie about 1.9 m off the map: pillars seen there "before" the wall are the front of the house, and the shops stand behind an arcade.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [2510, -1175];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const scrawl = (g, x, y, s, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = s * 0.13), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + s * (k * 0.4 - 0.5 * r()), y + s * (r() - 0.5) * 2, x + s * k * 0.4, y + s * (r() - 0.5)); g.stroke(); };

function sakaridis(g, w, h) { // 8 m wide, 5.4 high
  const m = w / 7.8, Y = (y) => h - y * m; ground(g, w, h, '#4a403b');
  (g.fillStyle = '#5d5550'), g.fillRect(0, Y(5.4), w, 2.2 * m), (g.fillStyle = '#453e3a'); for (let x = 4; x < w; x += 9) g.fillRect(x, Y(5.4), 3, 2.2 * m);
  says(g, 'ΣΑΚΑΡΙΔΗΣ', w * 0.52, Y(4.1), w * 0.8, 'slab', m * 0.98, '#b0202c', 900);
  for (const [a, b] of [[0.2, 3.5], [3.9, 4.9], [5.1, 7.6]]) { shade(g, a * m, Y(3), (b - a) * m, 2.75 * m, '#38393a', '#151617'), (g.fillStyle = 'rgba(200,215,220,.13)'), g.fillRect((a + (b - a) * 0.55) * m, Y(3), m * 0.25, 2.75 * m); }
  (g.strokeStyle = '#dedbd2'), (g.lineWidth = 5), g.strokeRect(1.5 * m, Y(2), m * 0.6, m * 0.7), g.beginPath(), g.moveTo(1.55 * m, Y(1.95)), g.lineTo(2.05 * m, Y(1.35)), g.moveTo(2.05 * m, Y(1.95)), g.lineTo(1.55 * m, Y(1.35)), g.stroke();
  for (const u of [2.75, 7]) (g.fillStyle = '#c5232d'), g.fillRect(u * m, Y(2.4), m * 0.55, m * 0.8), (g.fillStyle = '#f0c9c6'), [0, 1, 2, 3].forEach((k) => g.fillRect((u + 0.07) * m, Y(2.27 - 0.17 * k), m * 0.4, 3));
  const r = dice(5); for (let k = 0; k < 26; k++) (g.fillStyle = ['#d8d5c9', '#4f7d42', '#8a6d49', '#b9b4a8'][k % 4]), g.fillRect((5.2 + 2.1 * r()) * m, Y(0.4 + 0.55 * r()), m * 0.22, m * 0.12);
}
function dental(g, w, h) { // two shops, each with a window above its band
  ground(g, w, h, '#4d4a4b');
  for (const [a, b, name] of [[0.02, 0.5, 'G&C'], [0.53, 0.98, 'ULTRADENT']]) {
    const x = a * w, d = (b - a) * w; shade(g, x, h * 0.04, d, h * 0.26, '#4e5a60', '#17191b'), shade(g, x, h * 0.45, d, h * 0.53, '#59605f', '#191a1b');
    (g.fillStyle = '#2f2e31'), g.fillRect(x, h * 0.3, d, h * 0.15), says(g, name, x + d * 0.55, h * 0.378, d * 0.7, 'plain', h * 0.095, '#aeb1b5');
    (g.fillStyle = '#efe9cf'); for (let k = 0; k < 7; k++) g.fillRect(x + d * (0.1 + 0.12 * k), h * (0.1 + 0.05 * (k % 2)), 5, 3);
    (g.fillStyle = '#6d6a6b'); for (const k of [0, 0.5, 1]) g.fillRect(x + d * k - 3, h * 0.04, 6, h * 0.95);
  }
  (g.strokeStyle = '#c9cccd'), (g.lineWidth = 4), g.strokeRect(w * 0.05, h * 0.5, w * 0.1, h * 0.47), g.strokeRect(w * 0.29, h * 0.5, w * 0.09, h * 0.47);
  (g.fillStyle = 'rgba(15,16,18,.5)'); for (let y = h * 0.46; y < h * 0.97; y += 7) g.fillRect(w * 0.53, y, w * 0.45, 3);
}

const TRAVERTINE = 0x958f85, PAVED = 0x8f8779;
const three = [0, 1, 2, 3, 4, 5].map((k) => 5.4 + 3 * k);
const sakaris = {
  name: 'mesogeion-feidippidou furniture', at: AT, seed: 12679, levels: 7, gf: 5.4, fh: 3, back: 0, first: 1, sun: true, paint: 0xb59e7c, slab: [0.36, 0xd9b768],
  ring: [[19, -22.4, 1], [20.1, -19, 1], [12.6, -16.2, 1], [3.3, -14, 1], [-7.9, -13.7, 0], [-4.9, -25, 0], [-1, -30.7, 2], [1.9, -31.2, 2], [13.2, -34, 2], [14.4, -33.1, 2]],
  frames: { Q: { wall: 0 }, R: { wall: 1 }, M: { wall: 2 }, L: { wall: 3 }, AR: { wall: 1, from: [0.22, -3.6], to: [8.03, -3.6] }, AM: { wall: 2, from: [0.37, -3.6], to: [9.36, -3.6] }, AL: { wall: 3, from: [0, -3.6], to: [10.83, -3.6] } },
  flats: { rail: 'glass', iron: 0xd2d0ca, cloth: false }, worn: 0.25,
  storeys: { 0: [[3.59, 'blind']], 1: [[7, 'flats'], [8.03, 'blind', { tint: 0xe4e0d6 }]], 2: [[9.58, 'flats']], 3: [[11.2, 'flats']] },
  plain: [['AR', 0, null, -0.8, 5.4, 0, 0x4a403b], ['AM', 0, null, -0.8, 5.4, 0, 0x5a5047], ['AL', 0, null, -0.8, 5.4, 0, 0x9a8f7e]],
  panes: [['AM', 0.6, 5.9, 0.15, 3.1, 0.05, BIG, OFFICE, 2], ['AM', 0.6, 5.9, 3.3, 5, 0.05, BIG, OFFICE, 2], ['AM', 6.8, 8.8, 0.2, 3, 0.05, BIG, SMALL], ['AL', 0.3, 1.2, 0, 2.5, 0.05, DOOR], ['AL', 1.6, 3.1, 0.6, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ...[['L', 0.05], ['L', 3.6], ['L', 6.7], ['L', 10.45], ['M', 2.7], ['M', 6.3], ['R', 0.1], ['R', 7.15]].map(([f, u]) => [f, u, u + 0.72, -0.8, 5.4, -0.85, -0.02, TRAVERTINE]),
    ['L', 0, 11.2, 5, 5.4, -0.3, 0, 0x8a8172], ['M', 0, 9.58, 5.01, 5.4, -0.3, 0, 0x8a8172], ['R', 0, 8.03, 5, 5.4, -0.3, 0, 0x8a8172],
    ...['L', 'M', 'R'].map((f, k) => [f, 0, [11.2, 9.58, 8.03][k], 23.4, 23.65, 0, 0.9, 0xd9d2c2]),
  ],
  floors: [['L', [[0, 0], [11.2, 0], [10.83, -3.65], [0, -3.65]], 5.38, false, PAVED], ['M', [[0, 0], [9.58, 0], [9.36, -3.65], [0.37, -3.65]], 5.38, false, PAVED], ['R', [[0, 0], [8.03, 0], [8.03, -3.65], [0.22, -3.65]], 5.38, false, PAVED]],
  cloths: [['L', 0.4, 5, three[1] + 2.8, 1.5, 1, 0xb5644c], ['L', 0.5, 6, three[3] + 2.8, 1.5, 0.8, 0x2c8a6a], ['R', 0.5, 6, three[1] + 2.8, 1.5, 0.9, 0xa8a094]],
  boards: [['AR', 0, 7.8, 0, 5.38, 0.06, 'saka', 0.06], ['AL', 3.5, 10.5, 0, 4.9, 0.06, 'dental', 0.12]],
  pictures: { saka: [500, 346, sakaridis], dental: [440, 308, dental] },
  glows: [['AL', 7, 1.4, 3.5, 3, 2.2, 1], ['AR', 5, 1.4, 3, 2.6, 2, 0.9]],
  street: [['clear', 'R', 1.7, 6.7, 1.5, 'tree'], ['clear', 'M', 3.1, 7.5, 1.5, 'tree'], ['clear', 'M', 12.1, 6.5, 1.5, 'tree'], ['basket', 'M', 0.6, 0.5], ['cabinet', 'R', 7.6, 0.5], ['scooter', 'L', 9.2, 0.7],
    ...[1, 3, 5, 7, 9].map((u) => ['bollard', 'M', u, 6.3]), ...[1, 3, 5, 7].map((u) => ['bollard', 'R', u, 6.3]), ...[1, 3, 5, 7, 9, 10.8].map((u) => ['bollard', 'L', u, 5.4])],
};

function bere(g, w, h) {
  ground(g, w, h, '#d9dad9'); (g.fillStyle = '#e8b52b'), g.beginPath(), g.arc(w * 0.13, h * 0.52, h * 0.3, 0, 7), g.fill(), (g.strokeStyle = '#274a86'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.12, h * 0.78), g.lineTo(w * 0.14, h * 0.4), g.moveTo(w * 0.08, h * 0.48), g.quadraticCurveTo(w * 0.14, h * 0.28, w * 0.19, h * 0.5), g.stroke();
  says(g, 'AIR TICKETS - FERRY TICKETS - VISAS', w * 0.6, h * 0.14, w * 0.6, 'slab', h * 0.14, '#33508a'), says(g, 'BERE TRAVEL', w * 0.58, h * 0.46, w * 0.68, 'slab', h * 0.4, '#274a86', 900), says(g, 'www.beretravel.gr', w * 0.58, h * 0.82, w * 0.7, 'slab', h * 0.22, '#33508a');
}
function hearing(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#136fa6'), f.addColorStop(0.14, '#10a0b2'), f.addColorStop(1, '#0f97b4'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = '#dff2f5'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.05, h * 0.42, h * 0.25, Math.PI, 0.6), g.lineTo(w * 0.05, h * 0.78), g.stroke();
  says(g, 'ΔΗΜΟΠΟΥΛΟΣ', w * 0.31, h * 0.38, w * 0.4, 'plain', h * 0.46, '#f0fafb'), says(g, 'ΦΕΙΔΙΠΠΙΔΟΥ 15', w * 0.31, h * 0.79, w * 0.3, 'plain', h * 0.18, '#f0fafb');
  says(g, 'ΑΚΟΥΣΤΙΚΑ', w * 0.79, h * 0.29, w * 0.32, 'plain', h * 0.36, '#f0fafb'), says(g, 'ΒΑΡΗΚΟΪΑΣ', w * 0.79, h * 0.72, w * 0.32, 'plain', h * 0.36, '#f0fafb'), (g.fillStyle = '#e2f3f5'), g.fillRect(w * 0.575, 0, 4, h);
}
function posters(g, w, h) { ground(g, w, h, '#e6e0cd'); const r = dice(23); for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) (g.fillStyle = ['#e3c23c', '#d9d5c8', '#4c8fb8', '#c9b98d', '#e8d777'][Math.floor(r() * 5)]), g.fillRect(w * (0.03 + 0.24 * x), h * (0.02 + 0.19 * y), w * 0.21, h * 0.16), (g.fillStyle = '#6d7072'), [0, 1, 2].forEach((k) => g.fillRect(w * (0.06 + 0.24 * x), h * (0.05 + 0.19 * y + 0.03 * k), w * 0.14, 2)); }
const WHITE = 0xe2dfd8;
const travel = {
  name: 'mesogeion-feidippidou travel', at: AT, seed: 12688, levels: 6, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: 0xd6d0c4, slab: [0.36, 0xe9e7e2],
  ring: [[-4.9, -25, 0], [-7.9, -13.7, 1], [-18, -14.9, 0], [-15.9, -24.3, 2], [-9.3, -35.5, 2], [-1.3, -33.5, 2], [-1, -30.7, 0]],
  frames: { B: { wall: 1 }, AB: { wall: 1, from: [0, -3.4], to: [10.19, -3.4] }, end: { wall: 1, from: [0.4, 0], to: [0.4, -3.4] } },
  flats: { rail: 'bars', iron: 0xdedcd6, cloth: false }, worn: 0.25,
  storeys: { 1: [[10.19, 'flats']] },
  plain: [['AB', 0, null, -0.8, 4.7, 0, 0xc9beac], ['end', 0, null, -0.8, 4.7, 0, WHITE]],
  panes: [['AB', 4.3, 6.9, 0.7, 2.9, 0.05, BIG, SMALL], ['AB', 7.3, 9.7, 0.1, 2.9, 0.05, BIG, OFFICE], ['AB', 3.2, 4, 0, 2.6, 0.05, DOOR]],
  boxes: [['B', 0, 0.42, -0.8, 4.7, -0.7, 0, WHITE], ...[3.65, 6.6, 9.6].map((u) => ['B', u, u + 0.56, -0.8, 4.7, -0.75, 0, 0xbab0a0]), ['B', 0.42, 10.19, 4.3, 4.7, -0.4, 0, 0x8d8375],
    ['AB', 0.6, 0.9, 0.8, 2.2, 0, 0.12, 0xb3262b], ['AB', 2.85, 3.12, 0.8, 2.2, 0, 0.12, 0xe2a526], ['B', 0, 10.19, 19.7, 19.95, 0, 0.9, WHITE]],
  floors: [['B', [[0, 0], [10.19, 0], [10.19, -3.45], [0, -3.45]], 4.68, false, 0xb9b0a0]],
  cloths: [['B', 0.4, 9.8, 7.5, 1.4, 0.5, 0x7d4a45]],
  boards: [['B', 0.1, 3.95, 3.5, 4.4, 0.12, 'bere', 0.08], ['B', 4.05, 10.1, 3.5, 4.35, 0.14, 'hearing', 0.7], ['AB', 1, 2.75, 0, 2.7, 0.06, 'rollup'], ['end', 0.2, 3.1, 0.2, 2.9, 0.05, 'posters'], ['B', 6.68, 7.08, 0.7, 2.5, 0.03, 'tag']],
  pictures: { bere: [400, 94, bere], hearing: [620, 87, hearing], rollup: [120, 180, roller('#cfcfcb', '#8f9190')], posters: [190, 176, posters], tag: [40, 180, (g, w, h) => { ground(g, w, h, '#bab0a0'); for (let k = 0; k < 5; k++) scrawl(g, 8, h * (0.12 + 0.19 * k), 9, '#1d1b1a', 7 + k); }] },
  glows: [['B', 7, 0.9, 3.4, 4, 1.6, 0.9]],
  street: [['planter', 'B', 5.4, 0.45], ['planter', 'B', 8.3, 0.45], ['palm', 'B', 5.4, 0.45, 0.22], ['palm', 'B', 8.3, 0.45, 0.22], ...[0.6, 2.6, 4.6, 6.7, 8.8].map((u) => ['bollard', 'B', u, 3.2])],
};

const alter = (g, w, h) => {
  ground(g, w, h, '#1d1f24'), shade(g, 4, 4, w - 8, h - 8, '#9db5b8', '#5d7276'); (g.fillStyle = '#2b2624'), g.fillRect(w * 0.03, h * 0.62, w * 0.55, h * 0.34), (g.fillStyle = '#f1f2ea'), [0.08, 0.2, 0.32].forEach((x) => g.fillRect(w * x, h * 0.45, w * 0.1, h * 0.13));
  (g.fillStyle = '#e7e2dc'), g.fillRect(w * 0.43, h * 0.28, w * 0.15, h * 0.3), (g.fillStyle = '#b9412f'), g.fillRect(w * 0.45, h * 0.33, w * 0.11, h * 0.14);
  (g.fillStyle = 'rgba(235,245,246,.45)'); for (let y = h * 0.05; y < h * 0.94; y += 7) g.fillRect(w * 0.62, y, w * 0.24, 2.5); (g.fillStyle = '#2f6fb5'), g.fillRect(w * 0.9, h * 0.42, w * 0.06, h * 0.17), (g.fillStyle = '#d4dcdc'), [0, 0.6, 0.87, 0.985].forEach((x) => g.fillRect(w * x, 0, 5, h));
};
const strass = (g, w, h) => {
  shade(g, 0, 0, w, h, '#51483a', '#1a1715'); (g.strokeStyle = '#14110f'), (g.lineWidth = 4); for (const y of [0.2, 0.36]) g.strokeRect(w * 0.05, h * y, w * 0.9, h * 0.16);
  (g.fillStyle = '#ffe9c0'), [0.2, 0.34, 0.48, 0.66, 0.8].forEach((x, k) => g.fillRect(w * x, h * (0.06 + 0.02 * (k % 2)), w * 0.09, 4)); const r = dice(9);
  for (let k = 0; k < 22; k++) (g.fillStyle = ['#6b5a4a', '#a99b86', '#38343a', '#7a4438'][k % 4]), g.fillRect(w * (0.08 + 0.8 * r()), h * 0.38, w * 0.035, h * 0.2);
  [['#1b191b', 0.13], ['#6e6356', 0.36], ['#242226', 0.55], ['#ded5c0', 0.84]].forEach(([col, x]) => { (g.fillStyle = '#cfc6ba'), g.beginPath(), g.arc(w * x, h * 0.47, w * 0.028, 0, 7), g.fill(), (g.fillStyle = col), g.beginPath(), g.moveTo(w * (x - 0.05), h * 0.53), g.lineTo(w * (x + 0.05), h * 0.53), g.lineTo(w * (x + 0.065), h * 0.94), g.lineTo(w * (x - 0.065), h * 0.94), g.fill(); });
  (g.strokeStyle = '#c9c7c2'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4);
};
const entry = (g, w, h) => { ground(g, w, h, '#b7b0a9'); (g.fillStyle = '#241c1e'), g.fillRect(w * 0.16, h * 0.05, w * 0.74, h * 0.95), (g.fillStyle = '#35131c'), g.fillRect(w * 0.2, h * 0.27, w * 0.66, h * 0.73), (g.fillStyle = '#23181c'), [0.25, 0.56].forEach((x) => g.fillRect(w * x, h * 0.34, w * 0.25, h * 0.5)), (g.fillStyle = '#431924'); for (let y = 0.4; y < 0.84; y += 0.09) g.fillRect(w * 0.25, h * y, w * 0.56, 3); };
const BEIGE = 0xb5a994, BLACK = 0x26272d;
const ego = {
  name: 'mesogeion-feidippidou fashion', at: AT, seed: 12680, levels: 4, gf: 5.3, fh: 3.35, back: 0, first: 1, sun: true, paint: BEIGE, slab: [0.36, 0xb3a58f],
  ring: [[-15.9, -24.3, 0], [-18, -14.9, 1], [-32.7, -16.2, 0], [-27.5, -23, 2], [-25.8, -26.7, 2], [-24.2, -26.7, 2], [-22.2, -31.7, 2], [-19.5, -31.6, 2], [-19.6, -29.7, 2], [-13.3, -28.7, 0]],
  frames: { V: { wall: 1 } }, flats: { rail: 'bars', iron: 0x2b2927, cloth: false }, worn: 0.35,
  storeys: { 1: [[0.9, 'blind'], [13.3, 'flats'], [14.68, 'blind']] },
  plain: [['V', 0, null, -0.8, 5.3, 0, BLACK]],
  panes: [['V', 0.1, 0.8, 0.5, 3.3, 0.04, SHOP, CLOTHES]],
  boxes: [['V', 0, 14.68, 15.35, 15.65, 0, 0.8, 0xa89c88], ...[[5.6, 6.5], [9.6, 10.6], [12.9, 13.8]].map(([a, b]) => ['V', a, b, 4.45, 5.05, 0, 0.4, 0xc9c8c2]), ['V', 7.35, 7.5, -0.8, 5.3, 0, 0.08, 0x4b4a4c]],
  cloths: [['V', 1.1, 7, 14.95, 1.4, 1, 0xa39e97], ['V', 7.1, 13.1, 14.95, 1.4, 1, 0xa39e97]],
  boards: [['V', 2.6, 6.8, 0, 3, 0.06, 'alter', 0.25], ['V', 3.4, 5.5, 3.5, 4.15, 0.08, 'ego', 0.9], ['V', 7.6, 9.8, 0, 3.6, 0.06, 'entry'], ['V', 7.8, 9.4, 3.85, 4.45, 0.06, 'office'], ['V', 10.8, 14.2, 0.1, 3.4, 0.06, 'strass', 0.45], ['V', 11.8, 12.9, 3.65, 4.85, 0.12, 's2', 0.9], ['V', 1.1, 1.65, 3, 3.6, 0.3, 'small', 0.7]],
  pictures: {
    alter: [300, 215, alter], strass: [260, 252, strass], entry: [130, 212, entry],
    ego: [231, 72, (g, w, h) => { ground(g, w, h, '#222329'), says(g, 'alter', w * 0.28, h * 0.5, w * 0.48, 'plain', h * 0.66, '#7ee03a', 800), says(g, 'ego', w * 0.76, h * 0.5, w * 0.4, 'plain', h * 0.66, '#f1f3ee', 800); }],
    office: plate(160, 60, '#6d7176', [['MASYS', 0.3, 'slab', 22, '#33363b'], ['- - - - - - - -', 0.65, 'plain', 12, '#43474c']]),
    s2: [120, 131, (g, w, h) => { ground(g, w, h, '#f4f6f2'), says(g, 'S.2', w / 2, h * 0.4, w * 0.8, 'plain', h * 0.62, '#17181a', 500), says(g, 'strass', w / 2, h * 0.8, w * 0.7, 'plain', h * 0.15, '#17181a', 500); }],
    small: plate(60, 66, '#17181c', [['alter', 0.32, 'plain', 22, '#7ee03a'], ['ego', 0.7, 'plain', 22, '#f1f3ee']]),
  },
  glows: [['V', 12.5, 1.2, 3, 3, 2, 1.3], ['V', 4.7, 1.2, 3, 2.6, 2, 0.8]],
  street: [1.5, 3.5, 5.5, 7.4, 10, 12.2, 14].map((u) => ['bollard', 'V', u, 2.9]),
};

const xlove = (g, w, h) => { shade(g, 0, 0, w, h, '#2a2522', '#121110'); (g.strokeStyle = '#8d857a'), (g.lineWidth = 2); g.beginPath(); for (let x = 8; x < w; x += 11) g.moveTo(x, h * 0.33), g.lineTo(x, h * 0.82); g.stroke(); says(g, 'XxLove', w * 0.27, h * 0.25, w * 0.46, 'plain', h * 0.11, '#c9b9a5'), says(g, 'XxLove', w * 0.76, h * 0.25, w * 0.44, 'plain', h * 0.11, '#c9b9a5'); (g.fillStyle = '#e4e0d6'), g.fillRect(w * 0.45, h * 0.5, w * 0.1, h * 0.12); };
const hall = (g, w, h) => { ground(g, w, h, '#8b8172'); shade(g, w * 0.1, h * 0.05, w * 0.8, h * 0.95, '#5d4a35', '#241c16'); (g.fillStyle = '#ffe2ab'), g.fillRect(w * 0.42, h * 0.12, w * 0.14, h * 0.07); (g.strokeStyle = '#b8b4aa'), (g.lineWidth = 6), g.strokeRect(w * 0.14, h * 0.27, w * 0.36, h * 0.72), g.strokeRect(w * 0.5, h * 0.27, w * 0.36, h * 0.72), (g.fillStyle = '#b8b4aa'), g.fillRect(w * 0.14, h * 0.62, w * 0.72, 5); };
const chemist = (g, w, h) => { shade(g, 0, 0, w, h, '#2b2c2a', '#141514'); says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.45, h * 0.13, w * 0.7, 'slab', h * 0.15, '#8d8a7c'); for (let k = 0; k < 5; k++) shade(g, w * (0.02 + 0.196 * k), h * 0.27, w * 0.18, h * 0.7, '#4a4d49', '#191a19'); const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d8d4c4', '#6d9a74', '#b0a58e'][k % 3]), g.fillRect(w * (0.04 + 0.9 * r()), h * (0.5 + 0.12 * (k % 4)), 6, 7); };
const cross = (g, w, h) => { ground(g, w, h, '#1e2622'); (g.fillStyle = '#35e07a'), g.fillRect(w * 0.34, 3, w * 0.32, h - 6), g.fillRect(3, h * 0.34, w - 6, h * 0.32), (g.fillStyle = '#1e2622'), g.fillRect(w * 0.44, h * 0.14, w * 0.12, h * 0.72), g.fillRect(w * 0.14, h * 0.44, w * 0.72, h * 0.12); };
const down = (g, w, h) => { ground(g, w, h, '#e6e8e2'); [...'ΦΑΡΜΑΚΕΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.065 + 0.109 * k), w * 0.8, 'slab', h * 0.095, '#2f3b35')); };
const TAN = '#c4a58c';
function woman(g, w, h) { // the words beside her are left out
  ground(g, w, h, TAN); (g.fillStyle = '#3a3230'), g.beginPath(), g.moveTo(w * 0.45, h * 0.1), g.bezierCurveTo(w * 0.8, -h * 0.02, w * 0.98, h * 0.25, w * 0.86, h * 0.5), g.bezierCurveTo(w * 1, h * 0.7, w * 0.92, h * 0.9, w * 0.72, h * 0.95), g.bezierCurveTo(w * 0.8, h * 0.7, w * 0.4, h * 0.8, w * 0.36, h * 0.72), g.bezierCurveTo(w * 0.2, h * 0.5, w * 0.24, h * 0.16, w * 0.45, h * 0.1), g.fill();
  (g.fillStyle = '#d3b69e'), g.beginPath(), g.ellipse(w * 0.55, h * 0.45, w * 0.16, h * 0.25, 0.12, 0, 7), g.fill(), g.fillRect(w * 0.47, h * 0.66, w * 0.14, h * 0.2); (g.strokeStyle = '#3a3230'), (g.lineWidth = 4), g.beginPath();
  for (const x of [0.48, 0.63]) g.moveTo(w * (x - 0.045), h * 0.4), g.quadraticCurveTo(w * x, h * 0.36, w * (x + 0.045), h * 0.4), g.moveTo(w * (x - 0.05), h * 0.34), g.quadraticCurveTo(w * x, h * 0.3, w * (x + 0.05), h * 0.34); g.moveTo(w * 0.56, h * 0.42), g.lineTo(w * 0.53, h * 0.52), g.lineTo(w * 0.57, h * 0.53), g.stroke();
  (g.fillStyle = '#4a3330'), g.beginPath(), g.ellipse(w * 0.55, h * 0.6, w * 0.055, h * 0.025, 0, 0, 7), g.fill(), scrawl(g, w * 0.03, h * 0.9, w * 0.13, '#5b4a44', 31);
}
const PALE = 0xd9d6d0, STONE = 0x8c857b;
const pharmacy = {
  name: 'mesogeion-feidippidou pharmacy', at: AT, seed: 5617, levels: 6, gf: 4.7, fh: 2.98, back: 0, first: 1, sun: true, paint: 0xcdb878, slab: [0.36, 0xcfccc6],
  ring: [[12.7, 28.2, 2], [3.4, 36, 0], [-5.3, 19.7, 1], [8, 13.1, 1], [15.3, 14.9, 0]],
  frames: { Y: { wall: 1 }, W: { wall: 2 }, P: { wall: 3 }, AW: { wall: 2, from: [1.17, -3.2], to: [13.2, -3.2] }, AP: { wall: 3, from: [0.5, -3.2], to: [6.34, -3.2] }, e1: { wall: 3, from: [0.5, 0], to: [0.5, -3.2] }, e2: { wall: 2, from: [13.2, -3.2], to: [13.2, 0] } },
  flats: { rail: 'bars', iron: 0x77787a, cloth: false }, worn: 0.15,
  storeys: { 1: [[1.1, 'blind', { tint: PALE }], [18.52, 'blind', { tint: 0xc4a58c }]], 2: [[13.4, 'flats'], [14.82, 'blind', { tint: PALE }]], 3: [[0.6, 'blind', { tint: PALE }], [7.51, 'flats']] },
  plain: [['AW', 0, null, -0.8, 4.7, 0, 0x4a443d], ['AP', 0, null, -0.8, 4.7, 0, 0x3d3832], ['e1', 0, null, -0.8, 4.7, 0, STONE], ['e2', 0, null, -0.8, 4.7, 0, STONE], ['W', 13.2, null, -0.8, 4.7, 0, PALE], ['P', 0, 0.5, -0.8, 4.7, 0, PALE]],
  panes: [['AP', 0.3, 3.3, 0.2, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [['W', 0.02, 0.8, -0.8, 4.7, -0.8, -0.02, STONE], ['W', 6.3, 6.95, -0.8, 4.7, -0.7, 0, STONE], ['W', 12.6, 13.2, -0.8, 4.7, -0.7, 0, STONE], ['P', 2.5, 3.05, -0.8, 4.7, -0.6, 0, STONE], ['W', 0, 13.2, 4.4, 4.7, -0.4, 0, 0x6d675f], ['P', 0.5, 7.5, 4.4, 4.69, -0.4, 0, 0x6d675f],
    ['W', 9.3, 10.4, -0.8, 1.5, -0.6, 0, 0x6f6963], ['W', 0, 14.82, 19.6, 19.85, 0, 1.3, PALE], ['P', 0, 7.51, 19.61, 19.84, 0, 1.3, PALE]],
  floors: [['W', [[0, 0], [13.2, 0], [13.2, -3.25], [1.17, -3.25]], 4.68, false, 0x5f5a52], ['P', [[0, 0], [7.51, 0], [6.34, -3.25], [0, -3.25]], 4.68, false, 0x5f5a52]],
  cloths: [['W', 0.5, 5.6, 19.4, 2, 0.5, 0xa0735f], ['P', 4, 7.2, 19.4, 1.7, 0.5, 0x5f6468]],
  boards: [['AW', 0.2, 2.5, 0, 4, 0.06, 'xlove', 0.1], ['AP', 3.6, 5.8, 0, 4, 0.06, 'xlove', 0.1], ['AW', 2.8, 4.7, 0, 3.8, 0.06, 'hall', 0.35], ['AW', 5.6, 11.9, 0, 4.3, 0.06, 'chemist', 0.1],
    ['W', 7.1, 12.5, 3.85, 4.4, 0.05, 'wide', 0.12], ['W', 9.55, 10.15, 1.5, 3.85, 0.1, 'down', 0.5], ['W', -0.05, 0.75, 3.4, 4.2, 0.35, 'cross', 0.9], ['W', 6.4, 6.9, 3.6, 4.1, 0.35, 'cross', 0.9], ['Y', 2, 8.5, 7.4, 14.4, 0.05, 'woman']],
  pictures: { xlove: [190, 330, xlove], hall: [130, 260, hall], chemist: [360, 246, chemist], wide: plate(500, 51, '#38352f', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'slab', 48, '#a7aca0']]), down: [58, 227, down], cross: [64, 64, cross], woman: [250, 269, woman] },
  glows: [['AW', 3.7, 1.2, 3, 2, 2, 1.1]],
  street: [['bush', 'P', 4.4, 0.5, 0.8], ['bush', 'P', 6, 0.5, 0.9], ['bush', 'P', 1.7, 0.5, 0.7], ['basket', 'W', 1.6, 0.6], ['scooter', 'W', 4.3, 0.9], ...[1, 3, 7.5, 9.5, 11.5, 13.5].map((u) => ['bollard', 'W', u, 2.7]), ...[1.2, 3.4, 5.6].map((u) => ['bollard', 'P', u, 2.7])],
};

const BLUE = '#1f63a8';
const bays = (g, w, h) => { // 18.3 m wide, 5 high
  const m = w / 18.3, Y = (y) => h - y * m; ground(g, w, h, '#8f8c86'); shade(g, 0.4 * m, Y(5), 4.2 * m, 5 * m, '#3a3733', '#1a1918');
  for (const [a, b] of [[5, 8.6], [9.1, 13]]) { shade(g, a * m, Y(3.5), (b - a) * m, 3.5 * m, '#3b3a39', '#141414'), (g.fillStyle = '#d8dbd8'), g.fillRect((a + 0.6) * m, Y(3), m * 0.9, 4), g.fillRect((a + 2) * m, Y(2.8), m * 0.9, 4), (g.fillStyle = '#5d6266'), g.fillRect((a + 1) * m, Y(1.4), m * 1.7, m * 0.9), (g.fillStyle = '#23282d'), g.fillRect((a + 1.2) * m, Y(1.3), m * 1.3, m * 0.35); }
  for (const u of [8.05, 9.25]) (g.fillStyle = '#c9cac6'), g.fillRect(u * m, Y(2.1), m * 0.55, m * 2), (g.fillStyle = BLUE), g.fillRect(u * m, Y(1.2), m * 0.55, m * 0.9);
  (g.fillStyle = '#a19588'), g.fillRect(13.6 * m, Y(5), 4.2 * m, 2.1 * m), (g.fillStyle = '#8c8176'); for (let y = 3; y < 5; y += 0.2) g.fillRect(13.6 * m, Y(y), 4.2 * m, 1.5);
  shade(g, 13.6 * m, Y(2.8), 4.2 * m, 1.9 * m, '#7d8583', '#3c403f'), (g.fillStyle = '#c9c6bd'); for (let k = 0; k < 5; k++) g.fillRect((13.6 + 1.02 * k) * m, Y(2.8), 3, 1.9 * m);
};
const drop = (g, x, y, r) => { (g.fillStyle = '#7fc241'), g.beginPath(), g.moveTo(x, y - r * 1.5), g.quadraticCurveTo(x + r * 1.5, y + r * 0.4, x, y + r), g.quadraticCurveTo(x - r * 1.5, y + r * 0.4, x, y - r * 1.5), g.fill(); };
const revoil = (g, w, h) => { ground(g, w, h, BLUE), drop(g, w * 0.13, h * 0.55, h * 0.24), says(g, 'revoil', w * 0.6, h * 0.5, w * 0.7, 'plain', h * 0.62, '#eef4fa'); };
const band = (text) => (g, w, h) => { ground(g, w, h, BLUE), says(g, text, w / 2, h / 2, w * 0.86, 'plain', h * 0.52, '#e9f1f8'); };
const totem = (g, w, h) => { ground(g, w, h, '#1e5fa6'), drop(g, w * 0.5, h * 0.17, h * 0.07), says(g, 'revoil', w / 2, h * 0.36, w * 0.86, 'plain', h * 0.14, '#f2f7fb'), (g.fillStyle = '#4fae48'), g.fillRect(0, h * 0.48, w, h * 0.24), (g.fillStyle = '#e8f3e4'), [0.55, 0.63].forEach((y) => g.fillRect(w * 0.15, h * y, w * 0.7, 5)), [0.8, 0.88].forEach((y) => g.fillRect(w * 0.15, h * y, w * 0.6, 4)); };
const redwall = (g, w, h) => { ground(g, w, h, '#b3202a'); (g.fillStyle = '#e8b52f'); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * (0.05 + 0.15 * k), h * 0.3), g.lineTo(w * (0.12 + 0.15 * k), h * 0.06), g.lineTo(w * (0.2 + 0.15 * k), h * 0.26), g.fill(); (g.fillStyle = '#e07a26'), g.beginPath(), g.ellipse(w * 0.5, h * 0.42, w * 0.3, h * 0.11, 0, 0, 7), g.fill(), (g.fillStyle = '#1d1a1a'), g.fillRect(w * 0.1, h * 0.54, w * 0.8, h * 0.1), scrawl(g, w * 0.12, h * 0.78, w * 0.2, '#ece6dc', 12), scrawl(g, w * 0.2, h * 0.42, w * 0.15, '#2a1516', 40); };
const station = {
  name: 'mesogeion-feidippidou station', at: AT, seed: 1270, levels: 1, gf: 6.2, fh: 3, back: 0, first: 9, sun: true, paint: 0xd8d6d0, slab: [0.2, 0xd8d6d0],
  ring: [[-16.7, 37.7, 0], [-21.7, 28.3, 1], [-5.3, 19.7, 0], [-0.3, 29, 0]],
  frames: { S: { wall: 1 } }, storeys: { 1: [[18.52, 'blind']] }, plain: [['S', 0, null, -0.8, 6.2, 0, 0xd8d6d0]],
  boxes: [['S', 0, 18.5, 5.05, 6.2, 0, 0.9, 0xdad8d3], ['S', 0, 0.35, -0.8, 5.05, 0, 0.8, PALE], ['S', 17.95, 18.5, -0.8, 5.05, 0, 0.8, PALE], ['S', 8.68, 9, -0.8, 5.05, 0, 0.25, 0xa9a69f], ['S', 13.1, 13.5, -0.8, 5.05, 0, 0.25, 0xa9a69f], ['S', 7.35, 8.6, 5.9, 9, 0.3, 0.7, 0x1e5fa6], ['S', 18.5, 22, -0.8, 3.1, -0.4, 0.3, 0x9a2a2c], ['S', 18.5, 22, 3.1, 3.35, -0.45, 0.35, 0xb9b4a8]],
  boards: [['S', 0.4, 17.9, 0, 5.04, 0.06, 'bays', 0.05], ['S', 0.15, 8.4, 5.25, 6, 0.94, 'service', 0.6], ['S', 9.7, 13, 5.25, 6, 0.94, 'grease', 0.6], ['S', 13.8, 17.2, 5.25, 6, 0.94, 'wash', 0.6], ['S', 6.1, 8.1, 3.75, 4.6, 0.1, 'revoil', 0.4], ['S', 10.3, 12.3, 3.75, 4.6, 0.1, 'revoil', 0.4], ['S', 0.6, 1.8, 3.2, 4.4, 0.5, 'park', 0.4], ['S', 7.4, 8.55, 6.25, 8.95, 0.74, 'totem', 0.8], ['S', 18.55, 21.95, 0, 3.05, 0.34, 'redwall']],
  pictures: { bays: [600, 172, bays], service: [620, 56, band('σταθμός εξυπηρέτησης αυτοκινήτων')], grease: [250, 56, band('λιπαντήριο')], wash: [256, 56, band('πλυντήριο')], revoil: [180, 76, revoil], park: plate(100, 100, BLUE, [['parking', 0.25, 'plain', 22, '#eef4fa'], ['P', 0.65, 'plain', 50, '#eef4fa']]), totem: [110, 258, totem], redwall: [220, 197, redwall] },
  glows: [['S', 9, 2, 5, 6, 2.4, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_22': { 12679: sakaris, 5617: pharmacy, 12688: travel }, '27_22': { 1270: station, 12680: ego } };
