// Εγνατία, north side from Βενιζέλου to Χαλκέων, measured on panoramas of 11 August 2026 (mapillary 2019414412078720, 2223512555170191, 1547227126313787, 1429605732611526) and photos of 17 June 2025 (2797558110440580).
import { BIG, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [158, -485], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});
const slats = (back, line, w, h, more) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = line); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); more?.(g); }];

// ---- the grey offices over the jewellers
const CEMENT = 0xb3b0a8, G = 3.9, F = 3.1, Y = (k) => G + F * k, W = 14.2;
const volcano = {
  name: 'egnatia-venizelou-chalkeon-n volcano', at: AT, seed: 9044, levels: 8, gf: G, fh: F, back: 0, first: 9, paint: 0xd4d2cb, worn: 0.35,
  ring: [[3.6, -21.5, 2], [12.7, -15.4, 2], [10.7, -12.7, 0], [3.5, -1.7, 1], [-8, -9.9, 0], [-0.4, -20.9, 2], [2.2, -19.4, 2]], frames: { S: { wall: 3 } }, storeys: { 3: [[W, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, 0x2f2d2b]],
  panes: [['S', 2.6, 4.4, 0, 2.3, 0.05, BIG, SMALL, 1], ['S', 5.7, 7.3, 0, 2.4, 0.05, BIG, SMALL, 1], ['S', 7.7, 11.6, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['S', 12.1, 13.8, 0.1, 2.5, 0.05, BIG, SMALL, 1], ...up(7, (k) => [['S', 0.5, 6.9, Y(k) + 0.85, Y(k) + 2.6, 0.05, BIG, OFFICE, 6, k + 1], ['S', 7.4, 13.8, Y(k) + 0.85, Y(k) + 2.6, 0.05, BIG, OFFICE, 6, k + 1]])],
  boxes: [
    ...up(7, (k) => [['S', 0, W, Y(k) - 0.2, Y(k) + 0.15, 0, 0.75, CEMENT], ['S', 0, W, Y(k) + 2.7, Y(k) + 2.85, 0, 0.3, 0x5d5a57]]), ['S', 0, W, Y(7) - 0.1, Y(7) + 0.7, 0, 0.5, 0xd9d7d0], ...[3.5, 10.4].map((u) => ['S', u, u + 0.35, G, Y(7), 0, 0.14, 0xe0dfda]), ['S', 0, 7.4, 3.55, 3.75, 0, 1.4, CEMENT],
    ['S', 2.15, 2.55, -0.4, 3.5, 0, 0.3, 0x1d1c1c], ['S', 4.45, 4.75, -0.4, 2.5, 0, 0.3, 0x2f8a4a], ['S', 7.3, 7.65, -0.4, 3.5, 0, 0.3, 0x1d1c1c], ['S', 11.65, 12.05, -0.4, 3.5, 0, 0.3, 0x1d1c1c], ['S', 2.2, 7.35, 2.55, 3.5, 0, 0.35, 0x1b1a1c], ['S', 13.85, 14.2, -0.4, 3.5, 0, 0.3, 0x1d1c1c], ['S', 0.6, 1.5, 4.1, 4.85, 0.75, 1.2, 0xdad9d4],
  ],
  cloths: [['S', 2.2, 4.6, 2.75, 1.1, 0.4, 0xb39c6c], ['S', 7.5, 11.8, 4.35, 0.8, 1.75, 0xc0b08c], ['S', 11.9, 14.4, 4.3, 0.75, 1.8, 0xd2c6a8]],
  rails: [['S', 0.2, 14, Y(7) + 0.7, 0.8, 0.45, 'bars', 0x8d8f90], ['S', 3.9, 6.9, Y(0) + 0.8, 1.9, 0.12, 'bars', 0x3a3b3c]],
  boards: [['S', 0.05, 2.1, 0, 3.4, 0.05, 'lane'], ['S', 2.3, 4.7, 2.62, 3.42, 0.37, 'red', 0.5], ['S', 4.85, 7.25, 2.62, 3.42, 0.37, 'premium', 0.6], ['S', 4.75, 5.55, 0.1, 2.4, 0.1, 'atm', 1], ['S', 7.8, 11.5, 2.75, 3.65, 0, 'binis', 0, 'cloth'], ['S', 12, 14.3, 2.65, 4.1, 0, 'dimitriadis', 0, 'cloth']],
  pictures: {
    lane: [110, 180, (g, w, h) => { ground(g, w, h, '#242321'), (g.fillStyle = '#34363a'), g.beginPath(), g.moveTo(0, 20), g.lineTo(62, 56), g.lineTo(62, h - 40), g.lineTo(0, h), g.fill(), (g.fillStyle = '#4a4c50'); for (let k = 0; k < 9; k++) g.fillRect(0, 44 + k * 14, 60 - k, 2); (g.fillStyle = '#5b5751'), g.beginPath(), g.moveTo(0, h), g.lineTo(62, h - 40), g.lineTo(90, h - 40), g.lineTo(w, h), g.fill(); }],
    red: [220, 74, (g, w, h) => { ground(g, w, h, '#26191b'), (g.strokeStyle = '#d08a94'), (g.lineWidth = 3), g.beginPath(), g.moveTo(14, 50), g.lineTo(34, 14), g.lineTo(48, 44), g.lineTo(60, 22), g.lineTo(72, 50), g.stroke(), says(g, 'Vulcano', w * 0.62, 38, w * 0.62, 'slab', 40, '#c9505e'); }],
    premium: [220, 74, (g, w, h) => { ground(g, w, h, '#1b1a1c'), (g.strokeStyle = '#e6e4e0'), (g.lineWidth = 2.5); for (let k = -2; k < 3; k++) g.beginPath(), g.ellipse(36 + k * 6, 30, 5, 17, k * 0.42, 0, 7), g.stroke(); says(g, 'VOLCANO', w * 0.64, 32, w * 0.6, 'round', 34, '#efeeea'), says(g, 'PREMIUM HERBSTONES', w * 0.64, 58, w * 0.6, 'plain', 13, '#cfcdc8'); }],
    atm: [70, 190, (g, w, h) => { ground(g, w, h, '#2b9a50'), says(g, 'ATM', w / 2, 28, 50, 'plain', 25, '#ffffff'), (g.fillStyle = '#1d2326'), g.fillRect(12, 56, 46, 56), (g.fillStyle = '#5aa8d8'), g.fillRect(18, 62, 34, 24), (g.fillStyle = '#c9ced0'), g.fillRect(18, 94, 34, 10); }],
    binis: [300, 90, (g, w, h) => { ground(g, w, h, '#c0b08c'), (g.strokeStyle = '#a5705c'), (g.lineWidth = 2), g.strokeRect(22, 12, w - 44, 62), says(g, 'ΜΠΙΝΗΣ', w / 2, 45, w * 0.7, 'didot', 46, '#9a5f4c', 500); }],
    dimitriadis: [190, 150, (g, w, h) => { ground(g, w, h, '#d2c6a8'), (g.strokeStyle = '#6f624a'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(70, 28), g.lineTo(82, 14), g.lineTo(110, 14), g.lineTo(122, 28), g.lineTo(96, 54), g.lineTo(70, 28), g.lineTo(122, 28), g.moveTo(86, 28), g.lineTo(96, 54), g.lineTo(106, 28), g.stroke(), says(g, 'DIMITRIADIS', w / 2, 82, w * 0.86, 'didot', 27, '#5c5140', 500), says(g, 'JEWELLERY', w / 2, 108, w * 0.56, 'didot', 17, '#5c5140', 500); }],
  },
  glows: [['S', 3.6, 1.3, 2.2, 1.9, 1.8, 1.4], ['S', 6.4, 1.3, 2.4, 1.6, 2, 1.6], ['S', 9.7, 1.4, 3, 2.5, 2.3, 1.9], ['S', 13, 1.3, 2.2, 2.4, 2.1, 1.7]],
};

// ---- the flats with balconies from end to end
const OLIVE = 0xb5a988, G1 = 5, F1 = 3.05, W1 = 13.55, hall = gate('S', 5.65, 7.55, 2.5, 0x5a3a24, 0xc9c2b2);
const flats = {
  name: 'egnatia-venizelou-chalkeon-n flats', at: AT, seed: 9055, levels: 9, gf: G1, fh: F1, back: 1, first: 1, paint: OLIVE, worn: 0.35, slab: [0.45, 0xb3a684], flats: { rail: 'bars', iron: 0xdedbd2, cloth: 0xcfc4a6, stripes: false },
  ring: [[14, -10.5, 2], [14.9, -12, 2], [21.6, -7.7, 2], [20.5, -6, 2], [22, -5, 0], [14.8, 5.9, 1], [3.5, -1.7, 0], [10.7, -12.7, 2]], frames: { S: { wall: 5 } }, storeys: { 5: [[0.9, 'blind'], [W1, 'flats']] },
  plain: [['S', 0, 5.6, -0.8, G1, 0, 0x4f565b], ['S', 5.6, null, -0.8, G1, 0, 0xb9b3a4, 0.6]],
  panes: [...hall.panes, ['S', 0.6, 2.6, 2.95, 4.1, 0.05, BIG, OFFICE, 2, 1], ['S', 3.3, 5.2, 2.95, 4.1, 0.05, BIG, OFFICE, 3, 1], ['S', 5.9, 7.2, 3.2, 4.1, 0.05, BIG, OFFICE, 2, 1], ['S', 8, 10, 2.75, 4, 0.05, SHOP, 0, 2], ['S', 0.5, 2.8, 0, 1.85, 0.05, BIG, SMALL, 2]],
  boxes: [...hall.boxes, ['S', 0.02, 0.32, 0.3, 2.2, 0, 0.2, 0x5f9438], ['S', 2.95, 3.2, -0.8, 4.4, 0, 0.18, 0x3f464b], ['S', 5.6, 7.6, 2.75, 3.25, 0, 0.6, 0xe4e2dc], ['S', 7.65, 7.95, -0.8, 4.4, 0, 0.25, 0x8c8577], ['S', 10.05, 10.35, -0.8, 4.4, 0, 0.25, 0x8c8577], ['S', 10.35, 12.6, 2.9, 3.05, 0, 0.9, 0x8f8f8b], ['S', 12.65, 13.05, -0.8, 4.4, 0, 0.25, 0xa79f8c], ['S', 3.2, 5.55, 2.05, 2.4, 0, 0.35, 0xe2e1dc], ['S', 2.4, 3.2, 4.15, 4.7, 0.05, 0.45, 0xdad9d4], ['S', 4.9, 5.7, 4.3, 4.85, 0.05, 0.45, 0xdad9d4]],
  cloths: [['S', 7.4, 10.8, 4.85, 1.3, 0.35, 0xa8a59b]],
  boards: [['S', 0.4, 2.9, 1.9, 2.85, 0.12, 'chart', 0.6], ['S', 3.25, 5.5, 0, 2.05, 0.07, 'graffiti'], ['S', 10.4, 12.6, 0, 2.85, 0.07, 'grey'], ['S', 8, 10, 0.1, 2.7, 0.09, 'grille'], ['S', 13.05, 13.5, 0.1, 2.7, 0.07, 'grey'], ['S', 6, 7.2, 4.25, 4.7, 0.08, 'plate']],
  pictures: {
    chart: [270, 100, (g, w, h) => { ground(g, w, h, '#1f6a4a'), (g.strokeStyle = '#dfe9e2'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΧΑΡΤΟΓΝΩΣΙΑ', w / 2, 30, w * 0.86, 'plain', 34, '#eef3ef'), (g.fillStyle = '#c9dccf'); for (let k = 0; k < 3; k++) g.fillRect(30 + k * 8, 54 + k * 12, w - 60 - k * 16, 5); }],
    graffiti: slats('#c9c5bb', '#a9a59b', 170, 150, (g) => { (g.strokeStyle = '#b8323a'), (g.lineWidth = 7), (g.lineJoin = 'round'); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(14 + k * 36, 128 - k * 4), g.lineTo(20 + k * 38, 26 + k * 6), g.bezierCurveTo(60 + k * 36, 10, 62 + k * 30, 70, 30 + k * 36, 72), g.bezierCurveTo(70 + k * 32, 80, 60 + k * 32, 130, 22 + k * 36, 124), g.stroke(); }),
    grey: slats('#8a8c8c', '#6f7171', 110, 130), plate: plate(80, 28, '#d9d4c8', []),
    grille: [90, 110, (g, w, h) => { ground(g, w, h, '#2f2d2a'), (g.fillStyle = '#7f8a6a'), g.fillRect(12, 62, 24, 40), g.fillRect(52, 70, 26, 32), (g.strokeStyle = '#a7a294'), (g.lineWidth = 1.3); for (let x = -h; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); }],
  },
  glows: [['S', 1.7, 1.2, 2.2, 1.9, 1.9, 1.6], ['S', 6.6, 1.3, 2, 2.2, 1.8, 1.3]],
};
export const PORTRAITS = { '21_25': { 9044: volcano, 9055: flats } };
