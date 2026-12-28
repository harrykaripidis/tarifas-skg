// Μεσογείων, the slimming centre with the giant letters (37_15/16701). Measured on Mapillary 966508417452060, 2945466869068726 and 291727822699959 (September 2020).
// Two of the photos agree only if their cameras stood 2 m further from the wall than the map says: sizes here are corrected for that, and it is why the house has five levels and not the seven of the map.
import { BIG, CAFE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [4924, -2939];
const WHITE = 0xd6d3ca, DARK = 0x2a2726, WINE = 0x3b2226;

/** Solid letters: their pale sides show to the right and below, as from the road. */
const solid = (g, text, x, y, wide, size, col, slant = 0) => {
  g.save(), g.translate(x, y), g.transform(1, 0, slant, 1, 0, 0);
  for (let k = 7; k > 0; k--) says(g, text, k * 0.7, k, wide, 'plain', size, k > 5 ? '#8f8b84' : '#d9d5cd', 900);
  (g.lineWidth = 3), (g.strokeStyle = '#e4e0d8'), g.strokeText(text, 0, 0, wide), says(g, text, 0, 0, wide, 'plain', size, col, 900), g.restore();
};
const BAYS = [[0.75, 4.3], [4.5, 8.1], [8.35, 12.1], [12.3, 15.8], [16, 19.6]];
function letters(g, w, h) {
  const m = w / 19; ground(g, w, h, '#2b2a2c');
  for (let u = 0; u < 19; u += 0.62) (g.fillStyle = '#3d4149'), g.fillRect(u * m, 0, m * 0.36, h), (g.fillStyle = '#171516'), g.fillRect((u + 0.44) * m, 0, m * 0.16, h);
  (g.fillStyle = '#bdb8b0'), g.fillRect(0, 0, w, h * 0.09); (g.fillStyle = '#77706a'); for (let u = 0; u < 19; u += 0.62) g.fillRect(u * m, 0, 2, h * 0.09);
  (g.fillStyle = '#a9a49b'); for (const u of [3.65, 7.5, 11.45, 15.15]) g.fillRect(u * m, 0, m * 0.24, h);
  solid(g, 'New', w * 0.315, h * 0.345, w * 0.43, h * 0.62, '#1f56ad', -0.2);
  solid(g, 'DAY', w * 0.745, h * 0.365, w * 0.36, h * 0.62, '#c3264f');
  solid(g, 'ΑΔΥΝΑΤΙΣΜΑ', w * 0.5, h * 0.815, w * 0.95, h * 0.36, '#c3264f');
}
function shisan(g, w, h) {
  ground(g, w, h, '#3d2226'); (g.strokeStyle = '#e9e6e2'), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(w * 0.46, h * 0.5, h * 0.37, 0.95, Math.PI * 2 - 0.85), g.stroke();
  (g.fillStyle = '#3d2226'), g.fillRect(w * 0.29, h * 0.36, w * 0.6, h * 0.26);
  says(g, 'SHI', w * 0.45, h * 0.49, w * 0.3, 'plain', h * 0.21, '#eceae6'), says(g, 'SAN', w * 0.74, h * 0.49, w * 0.3, 'plain', h * 0.21, '#b39a86'), (g.fillStyle = '#8d7566'), g.fillRect(w * 0.68, h * 0.63, w * 0.18, h * 0.025);
}
function wind(g, w, h) {
  ground(g, w, h, '#1f8fd0'); const e = w * 0.66;
  (g.fillStyle = '#c9d6de'), g.beginPath(), g.moveTo(e, 0), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(e + w * 0.1, h), g.quadraticCurveTo(e + w * 0.06, h * 0.4, e, 0), g.fill();
  (g.fillStyle = '#8cc6e6'); for (let k = 0; k < 7; k++) g.fillRect(e - w * (0.13 - 0.012 * k), h * (0.12 + 0.12 * k), w * 0.135, h * 0.035);
  says(g, 'WIND', w * 0.87, h * 0.66, w * 0.15, 'plain', h * 0.44, '#2f8fc4', 900);
  (g.strokeStyle = '#c93a36'), (g.lineWidth = h * 0.07), g.beginPath(), g.moveTo(w * 0.83, h * 0.16), g.quadraticCurveTo(w * 0.85, h * 0.4, w * 0.87, h * 0.26), g.quadraticCurveTo(w * 0.89, h * 0.42, w * 0.915, h * 0.18), g.stroke();
}
function shutter(g, w, h) {
  ground(g, w, h, '#285c59'); (g.fillStyle = '#1f4f4d'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5);
  (g.fillStyle = 'rgba(150,110,80,.55)'); for (const y of [0.2, 0.27, 0.36]) g.fillRect(w * 0.02, h * y, w * 0.96, 4);
}
/** The half moon of slats that stands in the right window of the phone shop. */
function moon(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c3533'), f.addColorStop(0.5, '#59656a'), f.addColorStop(1, '#78858c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#1b1d1f'), g.beginPath(), g.ellipse(w * 0.2, h * 0.52, w * 0.35, h * 0.5, 0, -1.57, 1.57), g.fill();
  (g.fillStyle = '#c9ced0'); for (let y = 0.07; y < 0.97; y += 0.055) { const x = 0.35 * Math.sqrt(Math.max(0, 1 - ((y - 0.52) / 0.5) ** 2)); g.fillRect(w * (0.2 + x * 0.45), h * y, w * x * 0.52, h * 0.022); }
}

/** Painted, since the game's own panes mirror a pale sky and this glass is deep blue from every side. */
function glass(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#2b3a50'), f.addColorStop(0.55, '#40546d'), f.addColorStop(1, '#33404f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(150,175,200,.12)'); for (const [x, y] of [[0, 0.06], [2, 0.1], [1, 0.55], [3, 0.6]]) g.fillRect(w * x * 0.25, h * y, w * 0.25, h * 0.36);
  (g.strokeStyle = '#232122'), (g.lineWidth = 4), g.strokeRect(w * 0.77, h * 0.2, w * 0.2, h * 0.14), g.strokeRect(w * 0.52, h * 0.74, w * 0.2, h * 0.14);
}
const mullions = BAYS.flatMap(([a, z]) => [0.25, 0.5, 0.75].map((t) => ['A', a + (z - a) * t - 0.05, a + (z - a) * t + 0.05, 3.9, 9.5, 0, 0.2, DARK]));
const house = {
  name: 'mesogion-h5 letters', at: AT, seed: 16701, levels: 5, gf: 3.9, fh: 3.1, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xc9c5bb], worn: 0.3,
  ring: [[-15.6, 7.1, 1], [3.2, -0.9, 0], [7.2, 8.3, 2], [-0.6, 11.7, 2], [3.1, 20.1, 2], [5.1, 19.2, 2], [8.8, 28, 2], [-1, 32.2, 2], [-8.1, 15.7, 2], [-11.3, 17, 0]],
  frames: { A: { wall: 0 }, L: { wall: 0, from: [16.2, 0], to: [16.2, 2.5] } },
  storeys: { 0: [[20.43, 'blind']] },
  plain: [['A', 0, null, -0.8, 3.9, 0, 0xb9bab8]],
  panes: [
    ['A', 1.2, 3.3, 0.3, 2.9, 0.05, SHOP, SMALL], ['A', 8.7, 12, 0.1, 2.75, 0.05, BIG, SMALL, 2],
    ['A', 16.4, 20.2, 0.5, 2.25, 2.54, BIG, CAFE, 3], ['L', 0.2, 2.3, 0.5, 2.25, 0.04, BIG, CAFE, 2],
  ],
  boxes: [
    ...mullions, ['A', 0.7, 19.65, 6.72, 6.98, 0, 0.12, DARK],
    ...[0.5, 4.3, 8.12, 12.1, 15.8, 19.62].map((u, k) => ['A', u, u + (k === 5 ? 0.8 : 0.22), 3.9, 9.5, 0, 0.26, WHITE]),
    ['A', 0.7, 19.75, 9.4, 16.3, 0, 0.5, DARK], ['A', 0.5, 0.72, 10.4, 16.3, 0, 0.62, 0xc9b3ae], ['A', 19.73, 19.95, 10.2, 16.3, 0, 0.62, 0xb9aca6], ['A', 0.45, 20, 16.28, 16.5, -0.3, 0.7, 0x8a5a48],
    ['A', 0.4, 4.3, 3.45, 3.88, 0, 0.45, 0xc4c2bc], ['A', 4.3, 8.3, 3.25, 3.75, 0, 0.35, 0x255451], ['A', 3.6, 8.2, 3.9, 4.05, 0.26, 0.7, 0x2c2b2a],
    ['A', 0.5, 1, -0.8, 3.45, 0, 0.15, 0xa9abac], ['A', 3.45, 4.2, -0.8, 3.45, 0, 0.04, 0x7f8f74],
    ['A', 8.35, 16.1, 2.85, 3.85, 0, 0.45, 0x2a86bf], ['A', 8.35, 8.65, -0.8, 2.85, 0, 0.2, 0x8d9aa5], ['A', 12.05, 12.5, -0.8, 2.85, 0, 0.2, 0x8d9aa5], ['A', 15.7, 16.15, -0.8, 2.85, 0, 0.2, 0x8d9aa5],
    ['A', 16.15, 19.95, 3.4, 5.9, 0, 0.36, WINE],
    ['A', 16.2, 20.35, -0.8, 2.35, 0, 2.5, DARK], ['A', 16.22, 20.33, 2.35, 2.85, 0, 1.2, WINE],
    ['A', 6.5, 6.9, 16.3, 18.4, -2.4, -2, 0xd5d7d6],
  ],
  cloths: [['A', 16.15, 20.4, 3.38, 2.75, 1, 0x3a2d2d]],
  hedges: [['A', 16.4, 20.2, 2.9, 0.7]],
  rails: [['A', 11.9, 16, -0.1, 0.95, 5.5, 'bars', 0x24262a]],
  boards: [...BAYS.map(([a, z]) => ['A', a, z, 3.92, 9.5, 0.04, 'glass']), ['A', 0.74, 19.71, 9.42, 16.26, 0.53, 'letters', 0.35], ['A', 16.17, 19.93, 3.42, 5.88, 0.39, 'shisan', 0.35], ['A', 8.37, 16.08, 2.87, 3.83, 0.48, 'wind', 0.6], ['A', 4.35, 8.25, 0, 3.25, 0.06, 'shutter'], ['A', 12.55, 15.65, 0.1, 2.8, 0.06, 'moon', 0.2]],
  pictures: { glass: [180, 280, glass], letters: [700, 252, letters], shisan: [376, 246, shisan], wind: [700, 88, wind], shutter: [312, 260, shutter], moon: [300, 260, moon] },
  glows: [['A', 10.4, 1.3, 3, 2.6, 2, 1.2]],
  street: [['clear', 'A', 19.9, 5.2, 1.5, 'tree'], ['planter', 'A', 7.7, 2.6], ['planter', 'A', 9, 2.6]],
};

export const PORTRAITS = { '37_15': { 16701: house } };
