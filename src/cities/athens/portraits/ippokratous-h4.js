// Ιπποκράτους, the Ολύμπια car park with its petrol station. Measured on Mapillary 1141918453017586 and 3203363463253587 (April 2022), 183024114060904 and 470809231200633.
// The real building is wider than the piece of the map: grid and pillars go on to both sides. The station's totem stands about a metre further right in reality and is drawn in so that it is there at all.
import { ground, says } from './draw.js';

const AT = [576, -1120];
const LONG = 13.738, HALF = LONG / 2, LOW = 4.3, TOP = 8;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Holes and letters are one picture in two halves, since a letter with a wall of its own round it would show as a plate. */
const grid = (from) => (g, w, h) => {
  const m = w / HALF, X = (u) => (u - from) * m, Y = (y) => (TOP - y) * m, r = dice(23);
  ground(g, w, h, '#acaca8');
  for (let k = 0; k < 46; k++) {
    const x = w * r(), y = r() < 0.6 ? 0 : h * r(), a = 3 + 16 * r(), b = h * (0.15 + 0.5 * r()), f = g.createLinearGradient(0, y, 0, y + b);
    f.addColorStop(0, 'rgba(70,64,56,.2)'), f.addColorStop(1, 'rgba(70,64,56,0)'), (g.fillStyle = f), g.fillRect(x, y, a, b);
  }
  (g.fillStyle = 'rgba(60,55,48,.45)'), g.fillRect(0, Y(4.62), w, 3);
  (g.fillStyle = '#9a968c'), g.fillRect(X(3.3), 0, m * 0.16, h);
  for (let k = 0; k < 14; k++) for (const y of [5.4, 6.3, 7.2]) {
    const u = 0.55 + 0.98 * k; if (Math.abs(u - 3.4) < 0.3) continue;
    const x = X(u - 0.26), t = Y(y + 0.26), a = 0.52 * m;
    (g.fillStyle = '#1b1a1a'), g.fillRect(x, t, a, a), (g.fillStyle = '#6f6a62'), g.beginPath(), g.moveTo(x, t + a), g.lineTo(x + a, t + a), g.lineTo(x + a * 0.86, t + a * 0.84), g.lineTo(x + a * 0.14, t + a * 0.84), g.fill();
    (g.fillStyle = '#45413d'), g.fillRect(x, t, a * 0.12, a);
  }
  [...'ΟΛΥΜΠΙΑ'].forEach((c, k) => { const u = [5.7, 6.8, 7.9, 9.1, 10.3, 11.35, 12.4][k]; for (const [d, col] of [[6, 'rgba(30,24,24,.7)'], [3, '#6e3c3e'], [0, '#a9595c']]) says(g, c, X(u) + d, Y(6.8) + d, m * 1.05, 'plain', m * 1, col, 800); });
  (g.fillStyle = '#5fae2e'), g.beginPath(), g.moveTo(X(10.4), Y(4.42)), g.quadraticCurveTo(X(11.2), Y(4.6), X(11.5), Y(5.25)), g.lineTo(X(10.4), Y(5.25)), g.fill();
};
const drop = (g, x, y, s) => { (g.fillStyle = '#6cc030'), g.beginPath(), g.moveTo(x, y - s * 1.25), g.quadraticCurveTo(x + s * 0.8, y - s * 0.3, x + s * 0.7, y + s * 0.2), g.arc(x, y + s * 0.2, s * 0.7, 0, Math.PI), g.quadraticCurveTo(x - s * 0.8, y - s * 0.3, x, y - s * 1.25), g.fill(), (g.fillStyle = '#eef7e6'), g.beginPath(), g.ellipse(x - s * 0.25, y + s * 0.25, s * 0.12, s * 0.32, -0.4, 0, 7), g.fill(); };
const BLUE = '#1479b4';
const revoil = (g, w, h) => { ground(g, w, h, BLUE), drop(g, w * 0.2, h * 0.52, h * 0.4), says(g, 'revoil', w * 0.62, h * 0.5, w * 0.5, 'plain', h * 0.56, '#f4f6f5', 800); };
const blade = (g, w, h) => { ground(g, w, h, BLUE); [...'parking'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.138 * k), w * 0.8, 'plain', h * 0.145, '#f2f6f8', 800)); };
const totem = (g, w, h) => {
  ground(g, w, h, BLUE), (g.fillStyle = '#e9efee'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.13), g.quadraticCurveTo(w * 0.5, h * 0.16, 0, h * 0.3), g.fill();
  drop(g, w * 0.26, h * 0.22, h * 0.07), says(g, 'revoil', w * 0.62, h * 0.32, w * 0.62, 'plain', h * 0.12, '#f4f6f5', 800);
  (g.fillStyle = '#62ad35'), g.fillRect(w * 0.06, h * 0.52, w * 0.88, h * 0.14), says(g, 'OK-2', w * 0.28, h * 0.59, w * 0.36, 'plain', h * 0.09, '#f4f6f5', 800), (g.fillStyle = '#dcebd2'), g.fillRect(w * 0.54, h * 0.56, w * 0.34, 4), g.fillRect(w * 0.54, h * 0.6, w * 0.28, 4);
  says(g, '24h parking', w * 0.5, h * 0.74, w * 0.8, 'plain', h * 0.08, '#e6f2d8', 800);
  (g.fillStyle = '#eef1f0'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.5 + 0.115 * k), h * 0.84, w * 0.1, h * 0.11); g.fillRect(w * 0.08, h * 0.88, w * 0.3, 4);
};
const lot = (g, w, h) => {
  ground(g, w, h, '#e9e7e2'), (g.strokeStyle = '#2b3576'), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'PARKING', w / 2, h * 0.15, w * 0.84, 'plain', h * 0.13, '#2b3576', 800), says(g, '24 ΩΡΕΣ', w / 2, h * 0.4, w * 0.84, 'plain', h * 0.13, '#b5332f', 800);
  (g.fillStyle = '#b5332f'), g.fillRect(w * 0.1, h * 0.58, w * 0.8, h * 0.34), (g.fillStyle = '#f1efea'), g.beginPath(), g.moveTo(w * 0.18, h * 0.75), g.lineTo(w * 0.45, h * 0.63), g.lineTo(w * 0.45, h * 0.71), g.lineTo(w * 0.82, h * 0.71), g.lineTo(w * 0.82, h * 0.79), g.lineTo(w * 0.45, h * 0.79), g.lineTo(w * 0.45, h * 0.87), g.fill();
};
const day = (g, w, h) => { ground(g, w, h, BLUE), says(g, '24h', w / 2, h * 0.36, w * 0.8, 'plain', h * 0.3, '#a5d65c', 800), says(g, 'parking', w / 2, h * 0.68, w * 0.84, 'plain', h * 0.2, '#f2f6f8', 800); };
const als = (g, w, h) => {
  ground(g, w, h, '#b9b6ae'), (g.fillStyle = '#23285c'), g.fillRect(w * 0.02, h * 0.14, w * 0.17, h * 0.56), (g.fillStyle = '#b9b6ae'), g.beginPath(), g.moveTo(w * 0.05, h * 0.62), g.lineTo(w * 0.09, h * 0.26), g.lineTo(w * 0.17, h * 0.26), g.lineTo(w * 0.12, h * 0.62), g.fill();
  says(g, 'ΑΛΣ', w * 0.37, h * 0.47, w * 0.3, 'slab', h * 0.74, '#23285c', 800), says(g, 'SELF-SERVICE', w * 0.77, h * 0.56, w * 0.4, 'plain', h * 0.24, '#23285c', 800);
  (g.fillStyle = '#8d3a37'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.58 + 0.042 * k), h * 0.16, w * 0.03, h * 0.18); (g.fillStyle = '#3c4066'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.58 + 0.032 * k), h * 0.78, w * 0.022, h * 0.09);
};
const lattice = (g, w, h) => { ground(g, w, h, '#4b4842'), (g.fillStyle = '#6a665c'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 9, h); (g.strokeStyle = '#25231f'), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += 16) g.moveTo(x, 0), g.lineTo(x, h); for (let y = 0; y < h; y += 30) g.moveTo(0, y), g.lineTo(w, y); g.stroke(); (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const pumps = (g, w, h) => {
  ground(g, w, h, '#1c2023'), (g.fillStyle = BLUE), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#dfe8e6'), g.fillRect(w * 0.3, h * 0.2, w * 0.4, 5);
  for (const x of [0.12, 0.55]) (g.fillStyle = '#1f82bd'), g.fillRect(w * x, h * 0.38, w * 0.28, h * 0.6), (g.fillStyle = '#dfe3e2'), g.fillRect(w * (x + 0.04), h * 0.44, w * 0.2, h * 0.16), (g.fillStyle = '#23282b'), g.fillRect(w * (x + 0.06), h * 0.47, w * 0.16, h * 0.07);
};
/** Painted dark: lit rooms behind glass would make the deep arcade look like a bright shopping street. */
const shop = (g, w, h) => {
  ground(g, w, h, '#191a1c'); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#3d3a3c', '#4a4640', '#2f3a48', '#55504a'][k % 4]), g.fillRect(w * r(), h * (0.3 + 0.5 * r()), 10 + 12 * r(), h * 0.16);
  (g.fillStyle = '#4e4f50'); for (let k = 0; k <= 5; k++) g.fillRect((w - 5) * k / 5, 0, 5, h); g.fillRect(0, h * 0.2, w, 4), g.fillRect(0, h - 8, w, 8);
};
const entry = (g, w, h) => { ground(g, w, h, '#a3a39f'); [...'ΕΙΣΟΔΟΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.14 * k), w * 0.9, 'plain', h * 0.13, '#2a6fae', 800)); };
const scrawl = (g, w, h) => { ground(g, w, h, '#a3a39f'), (g.fillStyle = '#d5d3cc'), g.fillRect(w * 0.15, h * 0.05, w * 0.6, h * 0.16), (g.strokeStyle = '#26262a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.3, h * 0.5); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * (k % 2 ? 0.05 : 0.95), h * (0.5 + 0.05 * k), w * 0.5, h * (0.56 + 0.055 * k)); g.stroke(); };

const GREY = 0xacaca8, PILLAR = 0xa3a39f, SIGN = 0x1479b4;
const pillars = [0.3, 3.4, 6.9, 11.5];
const olympia = {
  name: 'ippokratous-h4 olympia', at: AT, seed: 21114, levels: 6, gf: TOP, fh: 2.95, back: 0, first: 1, paint: 0xb4b4b0, slab: [0.3, 0xaeaeaa], worn: 0.4,
  flats: { rail: 'glass', iron: 0xc3d3dc, cloth: 0x3c6a5c },
  ring: [[15.1, 6.8, 2], [3.8, 14.3, 0], [-4.2, 2.6, 1], [7.5, -4.6, 0]],
  frames: {
    D: { wall: 2 }, A: { wall: 2, from: [0, -3], to: [LONG, -3] }, L: { wall: 2, from: [0, 0], to: [0, -3] }, R: { wall: 2, from: [LONG, -3], to: [LONG, 0] },
    bladeL: { wall: 2, from: [11.82, 0.1], to: [11.82, 0.85] }, bladeR: { wall: 2, from: [11.98, 0.85], to: [11.98, 0.1] },
    totemL: { wall: 2, from: [13.3, 0.15], to: [13.3, 1.7] }, totemR: { wall: 2, from: [13.46, 1.7], to: [13.46, 0.15] },
    lotL: { wall: 2, from: [11.1, 0.5], to: [11.1, 1.2] }, lotR: { wall: 2, from: [11.18, 1.2], to: [11.18, 0.5] },
  },
  storeys: { 2: [[6.9, 'flats', { deep: 1.9 }], [LONG, 'flats', { deep: 1.9 }]] },
  plain: [['D', 0, null, LOW, TOP, 0, GREY], ['A', 0, null, -0.8, LOW, 0, 0x5c5a56], ['L', 0, null, -0.8, LOW, 0, PILLAR], ['R', 0, null, -0.8, LOW, 0, PILLAR]],
  boxes: [
    ...pillars.map((u) => ['D', u - 0.32, u + 0.32, -0.8, LOW, -0.7, 0, PILLAR]), ['D', 0, LONG, LOW - 0.02, LOW + 0.3, -0.3, 0.03, PILLAR],
    ['A', 11.3, 11.9, -0.8, LOW, 0, 0.5, PILLAR], ['A', 11.28, 11.92, -0.8, 1.1, 0, 0.52, 0xd9a91f],
    ['D', 11.83, 11.97, 3.75, 7, 0, 0.85, SIGN], ['D', 13.31, 13.45, 4.7, 7.7, 0.15, 1.7, SIGN], ['D', 13.33, 13.43, -0.4, 4.7, 0.9, 1, 0x8d9192],
    ['D', 11.11, 11.17, 0.1, 1.8, 0.5, 1.2, 0xe9e7e2], ['D', 7.2, 10.5, 4.42, 5.25, 0, 0.1, SIGN],
  ],
  floors: [['D', [[0, 0], [LONG, 0], [LONG, -3.05], [0, -3.05]], LOW - 0.02, false, 0x5f5d59]],
  boards: [
    ['D', 0, HALF, LOW + 0.3, TOP, 0.03, 'gridA'], ['D', HALF, LONG, LOW + 0.3, TOP, 0.03, 'gridB'], ['D', 7.2, 10.5, 4.42, 5.25, 0.12, 'revoil', 0.5],
    ['bladeL', 0, 0.75, 3.75, 7, 0.02, 'blade', 0.4], ['bladeR', 0, 0.75, 3.75, 7, 0.02, 'blade', 0.4], ['totemL', 0, 1.55, 4.7, 7.7, 0.02, 'totem', 0.5], ['totemR', 0, 1.55, 4.7, 7.7, 0.02, 'totem', 0.5],
    ['lotL', 0, 0.7, 0.1, 1.8, 0.02, 'lot'], ['lotR', 0, 0.7, 0.1, 1.8, 0.02, 'lot'],
    ['A', 0.4, 6.5, 3.2, 4.1, 0.08, 'als'], ['A', 0.4, 6.5, 0, 3.15, 0.06, 'shop'], ['A', 7.4, 10.8, 0.7, 2.9, 0.06, 'lattice'], ['A', 11.95, 13.6, 0, 3.2, 0.06, 'pumps', 0.3],
    ['D', 11.25, 11.6, 1.5, 3.9, 0.02, 'entry'], ['D', 6.62, 7.18, 0.4, 2.9, 0.02, 'scrawl'], ['D', 12.3, 13, 0, 0.95, 0.75, 'day', 0, 0.25],
  ],
  pictures: {
    gridA: [619, 306, grid(0)], gridB: [619, 306, grid(HALF)], revoil: [363, 91, revoil], blade: [75, 325, blade], totem: [155, 300, totem], lot: [84, 204, lot], day: [77, 104, day],
    als: [550, 81, als], shop: [488, 252, shop], lattice: [272, 176, lattice], pumps: [165, 320, pumps], entry: [35, 240, entry], scrawl: [56, 250, scrawl],
  },
  glows: [['A', 12.7, 1.3, 2.4, 1.8, 2.6, 1.6], ['A', 9, 1.4, 3.2, 1.6, 2.6, 0.9]],
  street: [['clear', 'D', 2.4, 1.2, 1.2, 'tree'], ['clear', 'D', 10.9, 1.2, 1.2, 'tree'], ['orange', 'D', 4.7, 1.2], ['bush', 'D', 7.6, 1.3], ['bush', 'D', 12.7, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_22': { 21114: olympia } };
