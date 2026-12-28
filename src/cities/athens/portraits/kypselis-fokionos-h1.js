// Κυψέλης 43 near Φωκίωνος Νέγρη. Measured on Mapillary 195525766154864, 1006629126670780, 157083796916910 and 1433478147078269 (July 2022), 472014751095760 (April 2022) and 291813446356530 (February 2022).
// The photographs disagree by two to three metres along the wall: 195525766154864 fits both ends of the map's front, so the painted side follows it, and the bays on the left are spread to meet it.
import { BIG, DOOR, SHOP, SMALL, ground, says } from './draw.js';

const AT = [262, -2511];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const INKS = ['#d3242f', '#1d9550', '#f3cb1c', '#6f2a63', '#26356f', '#e6e2da', '#e6e2da', '#e2688c', '#8cc63f'];
/** The painted tiles: quarter rounds, leaves and half rounds, and a bird now and then. */
const tiles = (g, x0, y0, w, h, across, seed) => {
  const r = dice(seed), a = w / across, ink = () => INKS[Math.floor(r() * INKS.length)];
  g.save(), g.beginPath(), g.rect(x0, y0, w, h), g.clip(), (g.fillStyle = '#f1eee6'), g.fillRect(x0, y0, w, h);
  for (let y = y0; y < y0 + h; y += a) for (let k = 0; k < across; k++) {
    const x = x0 + k * a, kind = r(), turn = Math.floor(r() * 4);
    if (r() < 0.55) (g.fillStyle = ink()), g.fillRect(x, y, a + 0.5, a + 0.5);
    g.save(), g.translate(x + a / 2, y + a / 2), g.rotate((turn * Math.PI) / 2), (g.fillStyle = ink()), g.beginPath();
    if (kind < 0.5) g.moveTo(-a / 2, -a / 2), g.arc(-a / 2, -a / 2, a, 0, Math.PI / 2);
    else if (kind < 0.75) g.arc(-a / 2, -a / 2, a, 0, Math.PI / 2), g.arc(a / 2, a / 2, a, Math.PI, Math.PI * 1.5);
    else if (kind < 0.9) g.arc(0, -a / 2, a / 2, 0, Math.PI);
    else g.arc(0, 0, a * 0.3, 0, 7);
    g.fill(), g.restore();
    if (kind > 0.93) (g.fillStyle = '#26356f'), g.beginPath(), g.ellipse(x + a * 0.5, y + a * 0.55, a * 0.48, a * 0.26, 0.7, 0, 7), g.fill(), g.beginPath(), g.arc(x + a * 0.25, y + a * 0.25, a * 0.2, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(x + a * 0.2, y + a * 0.18, 2, 2);
  }
  g.restore();
};
const painted = (across, seed) => (g, w, h) => tiles(g, 0, 0, w, h, across, seed);
const post = (seed, foot, number) => (g, w, h) => {
  tiles(g, 0, 0, w, h, 2, seed), (g.fillStyle = foot), g.fillRect(0, h * 0.9, w, h * 0.1);
  if (number) (g.fillStyle = '#c8202c'), g.fillRect(0, h * 0.43, w, h * 0.11), says(g, 'ΚΥΨΕΛΗΣ', w / 2, h * 0.458, w * 0.86, 'plain', h * 0.026, '#fff'), says(g, '43', w / 2, h * 0.505, w * 0.8, 'plain', h * 0.055, '#fff');
};
/** Lattice shutter with the goods of the shop behind it. */
const lattice = (g, x, y, w, h, back, dots) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = back), g.fillRect(x, y, w, h); const r = dice(23);
  for (let k = 0; k < dots; k++) (g.fillStyle = INKS[k % 9]), g.beginPath(), g.arc(x + w * r(), y + h * r(), 5 + 7 * r(), 0, 7), g.fill();
  (g.strokeStyle = 'rgba(205,205,195,.55)'), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += 11) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore();
};
function birds(g, w, h) {
  ground(g, w, h, '#e4ddcc'), tiles(g, 0, 0, w, h * 0.2, 6, 77), (g.fillStyle = '#e9e8dd'), g.fillRect(w * 0.03, h * 0.215, w * 0.94, h * 0.135);
  says(g, 'Ο ΚΟΣΜΟΣ', w * 0.4, h * 0.258, w * 0.6, 'plain', h * 0.042, '#3d5b50'), says(g, 'ΤΩΝ ΠΟΥΛΙΩΝ', w * 0.4, h * 0.31, w * 0.6, 'plain', h * 0.042, '#3d5b50');
  (g.fillStyle = '#d3242f'), g.beginPath(), g.ellipse(w * 0.82, h * 0.275, 11, 5, 0.8, 0, 7), g.fill(), (g.fillStyle = '#1d9550'), g.beginPath(), g.ellipse(w * 0.89, h * 0.285, 11, 5, -0.8, 0, 7), g.fill();
  lattice(g, w * 0.05, h * 0.37, w * 0.9, h * 0.52, '#8f8b72', 40), (g.fillStyle = '#e4ddcc'), g.fillRect(w * 0.49, h * 0.37, 7, h * 0.52);
}
function computers(g, w, h) {
  ground(g, w, h, '#26302e'), (g.fillStyle = '#d5c7ad'), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = '#17181a'), g.fillRect(0, h * 0.17, w, h * 0.18);
  says(g, 'digithink', w * 0.5, h * 0.215, w * 0.8, 'plain', h * 0.065, '#f1f1ee'), says(g, 'ΥΠΟΛΟΓΙΣΤΩΝ', w * 0.5, h * 0.277, w * 0.8, 'plain', h * 0.036, '#e2503a'), says(g, 'INTERNET - ΕΚΤΥΠΩΣΕΙΣ', w * 0.5, h * 0.32, w * 0.86, 'plain', h * 0.026, '#f1f1ee');
  lattice(g, w * 0.05, h * 0.37, w * 0.75, h * 0.6, '#343c3c', 0), (g.fillStyle = '#c8482c'), g.fillRect(w * 0.12, h * 0.72, w * 0.5, h * 0.2);
}
function shutters(g, w, h) { tiles(g, 0, 0, w, h, 8, 131), lattice(g, w * 0.05, h * 0.2, w * 0.9, h * 0.75, '#6b6a5c', 26); }

/** A window in its pale green frame, the roller shutter let down as far as `down`. */
const sash = (down) => (g, w, h) => {
  ground(g, w, h, '#a3c9b6'), (g.fillStyle = '#2b3335'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = '#dfe3da'), g.fillRect(w / 2 - 3, 8, 6, h - 16), g.fillRect(8, h - 14, w - 16, 5);
  (g.fillStyle = '#8fbfa6'), g.fillRect(8, 8, w - 16, (h - 16) * down), (g.fillStyle = '#6f9f88'); for (let y = 12; y < 8 + (h - 16) * down; y += 6) g.fillRect(8, y, w - 16, 1.5);
};

const SALMON = 0xe0c0a8, CREAM = 0xf0e6d0, WHITE = 0xf0ebe0, LEDGE = 0xcfc5b6;
const up = [0, 1, 2].map((k) => 4.1 + 3.05 * k);
/** The windows between the balconies: frame, left edge, right edge. */
const holes = [['R', 4.35, 5.65], ['P', 1, 2.05], ['P', 6.1, 7.1]];
const house = {
  name: 'kypselis-fokionos-h1 mosaic', at: AT, seed: 22978, levels: 5, gf: 4.1, fh: 3.05, back: 1, first: 1, sun: true, paint: SALMON, slab: [0.24, 0xd9d6c9],
  flats: { rail: 'bars', iron: 0xb3b8b0, cloth: false },
  ring: [[-23.1, 1.9, 2], [-22.5, -4.9, 2], [-25.1, -5.3, 2], [-24.8, -9.3, 2], [-14.3, -8.2, 2], [-14.5, -5.2, 2], [-10.6, -4.8, 2], [-10.2, -7.8, 0], [0.8, -6.3, 0], [3.3, -4.5, 1], [-1.3, 1.9, 1], [-4.1, 4.7, 1], [-9.2, 8.6, 0], [-15.7, 0.7, 2], [-16.3, 4.6, 2]],
  frames: {
    P: { wall: 9 }, Q: { wall: 10 }, R: { wall: 11 },
    PA: { wall: 9, from: [0.27, -3.3], to: [7.88, -3.3] }, QA: { wall: 10, from: [0.22, -3.3], to: [3.69, -3.3] }, RA: { wall: 11, from: [0, -3.3], to: [6.2, -3.3] },
    left: { wall: 11, from: [0, 0], to: [0, -3.3] }, right: { wall: 9, from: [7.86, -3.3], to: [7.86, 0] },
    a: { wall: 9, from: [3.1, -0.62], to: [3.1, 0] }, b: { wall: 9, from: [3.8, 0], to: [3.8, -0.62] }, c: { wall: 9, from: [5.2, -0.62], to: [5.2, 0] }, d: { wall: 9, from: [5.85, 0], to: [5.85, -0.62] }, e: { wall: 9, from: [7.2, -0.62], to: [7.2, 0] },
  },
  storeys: { 9: [[2.15, 'blind', { tint: CREAM }], [5.85, 'flats', { tint: CREAM }], [7.82, 'blind']], 10: [[0.1, 'blind'], [3.8, 'flats'], [4.03, 'blind']], 11: [[0.4, 'blind'], [3.9, 'flats'], [6.34, 'blind']] },
  plain: [['PA', 0, null, -0.8, 4.1, 0, 0xd8ccb4], ['QA', 0, null, -0.8, 4.1, 0, 0xd8ccb4], ['RA', 0, null, -0.8, 4.1, 0, 0xc9b79c], ['left', 0, null, -0.8, 4.1, 0, WHITE], ['right', 0, null, -0.8, 4.1, 0, WHITE]],
  panes: [
    ['RA', 0.4, 2.6, 0.1, 3, 0.05, BIG, SMALL], ['RA', 2.9, 4, 0.1, 3, 0.05, SHOP, SMALL], ['RA', 4.4, 5.8, 0, 2.7, 0.05, DOOR], ['PA', 4.6, 5.7, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...holes.flatMap(([f, a, z]) => up.map((y) => [f, a - 0.12, z + 0.12, y + 0.8, y + 0.88, 0, 0.12, LEDGE])),
    ['R', 2.6, 3.3, -0.8, 4.1, -0.62, 0, WHITE], ['R', 5.65, 6.35, -0.8, 4.1, -0.62, 0, WHITE], ['P', 0.6, 1.35, -0.8, 4.1, -0.62, 0, WHITE],
    ['P', 3.1, 3.8, -0.8, 4.1, -0.62, 0, WHITE], ['P', 5.2, 5.85, -0.8, 4.1, -0.62, 0, WHITE], ['P', 7.2, 7.82, -0.8, 4.1, -0.62, 0, WHITE],
    ['P', 0, 7.82, 3.68, 4.1, -0.3, -0.01, WHITE], ['Q', 0, 4.03, 3.69, 4.1, -0.3, -0.01, WHITE], ['R', 0, 6.34, 3.68, 4.1, -0.3, -0.01, WHITE],
    ['R', 5.75, 6.2, 1.1, 1.65, 0, 0.22, 0xc9c8bd], ['R', 5.75, 6.2, 1.85, 2.4, 0, 0.22, 0xc9c8bd],
    ['P', 7.55, 7.67, 4.1, 13.2, 0, 0.12, 0xdedbd2], ['RA', 0.4, 4, 3.05, 3.55, 0, 0.1, 0x6d1f2a], ['PA', 3.75, 4.45, 2.3, 2.85, 0, 0.3, 0xd6d6d0],
    ['P', 0, 7.82, 13.2, 13.45, 0, 0.7, LEDGE], ['Q', 0, 4.03, 13.21, 13.44, 0, 0.68, LEDGE], ['R', 0, 6.34, 13.2, 13.45, 0, 0.7, LEDGE],
  ],
  floors: [['P', [[0, 0], [7.82, 0], [7.82, -3.3], [0.27, -3.3]], 4.08, false, 0xe0d6c2], ['Q', [[0, 0], [4.03, 0], [3.69, -3.3], [0.22, -3.3]], 4.08, false, 0xe0d6c2], ['R', [[0, 0], [6.34, 0], [6.2, -3.3], [0, -3.3]], 4.08, false, 0xe0d6c2]],
  cloths: [['P', 2.25, 5.75, 6.95, 1.5, 1, 0xe3dcc8], ['P', 2.25, 5.75, 13.05, 1.4, 0.5, 0x4f8a72], ['Q', 0.2, 3.7, 13.05, 1.5, 0.9, 0x39415c]],
  boards: [
    ...holes.flatMap(([f, a, z], n) => up.map((y, k) => [f, a - 0.08, z + 0.08, y + 0.88, y + 2.48, 0.04, `sash${(n + k) % 3}`])),
    ['P', 1.35, 7.82, 3.68, 4.08, 0.02, 'strip'],
    ['P', 3.1, 3.8, 0, 3.68, 0.02, 'post'], ['P', 5.2, 5.85, 0, 3.68, 0.02, 'number'], ['P', 7.2, 7.82, 0, 3.68, 0.02, 'post2'],
    ['a', 0, 0.62, 0, 3.68, 0.02, 'post2'], ['b', 0, 0.62, 0, 3.68, 0.02, 'post2'], ['c', 0, 0.62, 0, 3.68, 0.02, 'post'], ['d', 0, 0.62, 0, 3.68, 0.02, 'post'], ['e', 0, 0.62, 0, 3.68, 0.02, 'post'],
    ['QA', 0, 1.6, 0, 4, 0.06, 'computers', 0.1], ['QA', 1.65, 3.45, 0, 4, 0.06, 'birds', 0.1],
    ['PA', 0.05, 0.75, 0, 4, 0.05, 'post'], ['PA', 0.8, 3.6, 0, 3.8, 0.06, 'shutters', 0.1], ['PA', 3.65, 4.5, 0, 3.8, 0.05, 'wall'], ['PA', 5.8, 7.5, 0, 3.8, 0.05, 'wall2'],
  ],
  pictures: {
    sash0: [100, 128, sash(0.4)], sash1: [100, 128, sash(0.62)], sash2: [100, 128, sash(0.95)],
    strip: [700, 44, painted(32, 11)], post: [76, 400, post(5, '#2c5fae')], post2: [76, 400, post(41, '#f0c81e')], number: [76, 400, post(19, '#2c5fae', true)],
    computers: [176, 440, computers], birds: [198, 440, birds], shutters: [300, 407, shutters], wall: [92, 410, painted(3, 61)], wall2: [180, 402, painted(5, 88)],
  },
  glows: [['RA', 1.6, 1.2, 2.6, 2.4, 2, 1]],
  street: [['bollard', 'P', 4.4, 0.9], ['bollard', 'P', 6.3, 0.9], ['bollard', 'P', 1.8, 0.9], ['bollard', 'R', 2, 0.9], ['bollard', 'R', 4.6, 0.9], ['scooter', 'R', 1.2, 0.8, 60], ['scooter', 'Q', 2.2, 0.8, 60]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_16': { 22978: house } };
