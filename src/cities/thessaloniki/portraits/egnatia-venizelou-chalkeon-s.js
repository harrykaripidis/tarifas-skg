// Εγνατία, south side from Βενιζέλου to Χαλκέων, measured on panoramas of 11 August 2026 (mapillary 1780212086900453, 1547227126313787, 1522735212985811) and of 23 May 2026 (1652028376083179, 4515810835365081, 1344971667492829).
import { BIG, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [147, -457], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});

// ---- offices between blue pillars
const BLUE = 0x587b9c, G = 5, F = 2.95, Y = (k) => G + F * k, W = 15.63, door = gate('N', 6.5, 9.5, 2.7, 0x3a2f28, 0x8a6a4a);
const blue = {
  name: 'egnatia-venizelou-chalkeon-s blue', at: AT, seed: 5102, levels: 8, gf: G, fh: F, back: 0, first: 9, paint: 0xa9adb0, worn: 0.25,
  ring: [[-1.7, -2.7, 1], [11.1, 6.3, 0], [2.7, 18.6, 0], [-2.7, 15, 0], [-3.9, 16.8, 0], [-11.5, 11.6, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[W, 'blind']], 5: [[17.29, 'blind', { tint: 0xcdb596 }]] },
  plain: [['N', 0, null, -0.8, G, 0, 0xd9d6cd]],
  panes: [...door.panes, ['N', 0.5, 6, 0, 2.6, 0.05, BIG, CLOTHES, 3], ['N', 10, 15.2, 0, 2.35, 0.05, BIG, CLOTHES, 3], ['N', 0.9, 5.6, 3.65, 4.3, 0.05, BIG, OFFICE, 3, 1], ...up(7, (k) => [['N', 0.1, W - 0.1, Y(k) + 0.85, Y(k) + 2.4, 0.05, BIG, OFFICE, 14, k + 1]])],
  boxes: [
    ...door.boxes, ...[0, 3.05, 6.15, 9.25, 12.3, 15.23].map((u) => ['N', u, u + 0.4, G, Y(7) + 0.1, 0, 0.45, BLUE]), ...up(7, (k) => [['N', 0, W, Y(k) + 2.42, Y(k + 1) - 0.02, 0, 0.3, 0x2c2e33]]), ['N', 0, W, Y(7), Y(7) + 0.8, 0, 0.35, 0xb9c0c4],
    ['N', 0, W, G - 0.35, G + 0.2, 0, 1.3, 0xe4e3de], ...[3.1, 6.2, 9.3, 12.35].map((u) => ['N', u, u + 0.3, G - 0.75, G - 0.35, 0, 1.1, 0xe4e3de]), ['N', 0.1, 6.25, 2.65, 3.3, 0, 0.35, 0x232326], ['N', 9.7, W, 2.4, 4.6, 0, 0.35, 0xe2e0da], ['N', 6.3, 9.65, 2.95, 4.6, 0, 0.1, 0x40332b],
  ],
  boards: [['N', 1.6, 4.7, 2.7, 3.25, 0.37, 'glamour', 0.5], ['N', 10, 15.3, 2.5, 4.5, 0.37, 'locker', 0.35], ['N', 12.4, 15.1, 13.95, 15.1, 0.34, 'yellow', 0.1], ['N', 6.4, 9.6, 3, 4.5, 0.12, 'vents']],
  pictures: {
    glamour: plate(280, 50, '#232326', [['GLAMOUR', 0.54, 'round', 40, '#efeeea']]), yellow: [150, 60, (g, w, h) => { ground(g, w, h, '#d9b02a'), (g.fillStyle = '#7a5a1a'); for (const x of [8, 80]) for (let k = 0; k < 4; k++) g.fillRect(x, 8 + k * 12, 60 - (k % 2) * 14, 5); }],
    vents: [160, 76, (g, w, h) => { ground(g, w, h, '#40332b'), (g.fillStyle = '#2a221d'); for (const y of [8, 42]) g.fillRect(8, y, w - 16, 26); (g.fillStyle = '#5d4c40'); for (let y = 10; y < h; y += 6) g.fillRect(8, y, w - 60, 1.5); }],
    locker: [380, 143, (g, w, h) => { ground(g, w, h, '#e2e0da'), (g.strokeStyle = '#c2385c'), (g.lineWidth = 5), g.beginPath(), g.roundRect(w / 2 - 23, 8, 46, 46, 12), g.moveTo(w / 2 - 14, 42), g.lineTo(w / 2 + 14, 18), g.moveTo(w / 2 - 4, 20), g.lineTo(w / 2 + 14, 18), g.lineTo(w / 2 + 8, 40), g.stroke(), says(g, 'OUTLET', w * 0.24, 38, 80, 'plain', 19, '#3a3a3c', 500), says(g, 'OUTLET', w * 0.76, 38, 80, 'plain', 19, '#3a3a3c', 500), says(g, 'BRAND', w * 0.28, 85, 134, 'fat', 34, '#c2385c'), says(g, 'LOCKER', w * 0.69, 85, 166, 'fat', 34, '#26262a'), says(g, 'ΑΝΔΡΙΚΑ · ΓΥΝΑΙΚΕΙΑ · ΠΑΙΔΙΚΑ', w / 2, 124, 210, 'plain', 14, '#3a3a3c'); }],
  },
  glows: [['N', 3.2, 1.5, 3.4, 2.6, 2.5, 2.2], ['N', 12.6, 1.5, 3.4, 2.6, 2.5, 2.3]],
};

// ---- the small pink house with the golden urn
const MAUVE = 0xb79cab, CREAM = 0xe4dfd6, RUST = 0xb0573f, G1 = 4.1, F1 = 3.6, Z = (k) => G1 + F1 * k, W1 = 11.84;
const pink = {
  name: 'egnatia-venizelou-chalkeon-s pink', at: AT, seed: 5101, levels: 3, gf: G1, fh: F1, back: 0, first: 9, paint: MAUVE, worn: 0.2,
  ring: [[-11.5, -9.4, 1], [-1.7, -2.7, 0], [-11.5, 11.6, 2], [-21.2, 5, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[W1, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, 0xc4bfb3]],
  panes: [['N', 0.35, 2.45, 0, 2.3, 0.05, BIG, CLOTHES, 1], ['N', 7.2, 11.4, 0, 2.5, 0.05, BIG, CLOTHES, 3], ['N', 2.7, 5.1, 0.2, 3.3, 0.05, BIG, SMALL, 2], ['N', 3.4, 4.5, 5.15, 7.05, 0.95, BIG, OFFICE, 2, 1], ['N', 8, 9.1, 5.15, 7.05, 0.95, BIG, OFFICE, 2, 1], ['N', 0.9, 1.9, Z(0) + 0.2, Z(0) + 2.6, 0.05, BIG, OFFICE, 2, 1], ['N', 10.2, 11.1, Z(0) + 0.9, Z(0) + 2.6, 0.05, BIG, OFFICE, 2, 1], ...[0.9, 3.4, 8, 10.2].map((u) => ['N', u, u + 1, Z(1) + 0.15, Z(1) + 2.6, 0.05, BIG, OFFICE, 2, 2])],
  boxes: [
    // the bay with its frame of white
    ['N', 2.4, 9.8, G1, Z(1) + 0.05, 0, 0.85, MAUVE], ['N', 2.3, 9.9, G1 - 0.2, G1 + 0.2, 0, 1, CREAM], ['N', 2.3, 9.9, Z(1), Z(1) + 0.25, 0, 1.05, CREAM], ...[2.4, 5.05, 6.95, 9.5].map((u) => ['N', u, u + 0.3, G1 + 0.2, Z(1), 0.85, 0.93, CREAM]), ...[3.05, 7.65].map((u) => ['N', u, u + 1.8, 4.85, 7.35, 0.8, 0.91, RUST]),
    ['N', 0, W1, Z(2) - 0.55, Z(2) - 0.3, 0, 0.15, RUST], ['N', 0, W1, Z(2) - 0.25, Z(2) + 0.1, 0, 0.75, CREAM], ['N', 0, 0.3, G1, Z(2) - 0.3, 0, 0.14, CREAM], ['N', 11.54, W1, G1, Z(2) - 0.3, 0, 0.14, CREAM], ['N', 0, 2.3, Z(0) - 0.05, Z(0) + 0.15, 0, 0.9, CREAM], ...[0.6, 9.9].map((u) => ['N', u, u + 1.5, Z(1) + 0.02, Z(1) + 0.15, 0, 0.45, CREAM]),
    ['N', 0.1, 2.6, 2.35, 3.3, 0, 0.3, 0xdedad1], ['N', 6.95, 11.5, 2.6, 3.5, 0, 0.3, 0xc9c5bb], ['N', 5.2, 6.7, 2.55, 2.75, 0, 0.2, 0x7d7a72],
  ],
  rails: [['N', 0.05, 2.25, Z(0) + 0.15, 0.95, 0.85, 'ornate', 0x3a3835], ['N', 2.45, 9.75, Z(1) + 0.25, 0.9, 0.95, 'bars', 0x55524e], ['N', 0.6, 2.1, Z(1) + 0.15, 0.85, 0.42, 'ornate', 0x3a3835], ['N', 9.9, 11.4, Z(1) + 0.15, 0.85, 0.42, 'ornate', 0x3a3835]],
  boards: [['N', 0.15, 2.55, 2.45, 3.2, 0.32, 'destiny', 0.4], ['N', 0.02, 0.34, 0.1, 2.3, 0.12, 'strip', 0.3], ['N', 5.35, 6.65, 0.05, 2.5, 0.07, 'door'], ['N', 5.3, 6.6, 1.95, 4, 0.95, 'remax', 0.3], ['N', 7, 10.4, 2.75, 3.4, 0.32, 'famous', 0.5], ['N', 6.75, 7.1, 0.1, 2.55, 0.14, 'upright', 0.3], ['N', 11.45, 11.8, 0.1, 2.55, 0.14, 'upright', 0.3], ['N', 5.5, 6.8, 4.5, 7.4, 0.88, 'urn'], ['N', 2.75, 5.05, 0.2, 1.7, 0.08, 'bills'], ['N', 9.8, 11.8, 4.15, 4.9, 0.4, 'agency', 0.2]],
  pictures: {
    destiny: plate(200, 62, '#dedad1', [['DESTINY', 0.54, 'slab', 40, '#a8323a']]), strip: [26, 170, (g, w, h) => { ground(g, w, h, '#e4e1da'); [...'DESTINY'].forEach((c, k) => says(g, c, w / 2, 16 + k * 23, w, 'plain', 21, '#26262a')); }],
    door: [90, 150, (g, w, h) => { ground(g, w, h, '#77787a'), (g.strokeStyle = '#55565a'), (g.lineWidth = 3), g.strokeRect(6, 8, 36, h - 12), g.strokeRect(48, 8, 36, h - 12); }],
    remax: [110, 170, (g, w, h) => { ground(g, w, h, '#d9dce2'), (g.fillStyle = '#c4313a'), g.beginPath(), g.arc(w / 2, 46, 27, Math.PI, 0), g.fill(), (g.fillStyle = '#eef0f3'), g.fillRect(28, 46, 54, 9), (g.fillStyle = '#28488f'), g.beginPath(), g.moveTo(28, 55), g.lineTo(82, 55), g.lineTo(w / 2 + 5, 88), g.lineTo(w / 2 - 5, 88), g.fill(), says(g, 'RE/MAX', w / 2, 138, 96, 'fat', 25, '#c4313a'); }],
    famous: [360, 68, (g, w, h) => { ground(g, w, h, '#232428'), says(g, 'FAMOUS', w * 0.22, 36, w * 0.38, 'plain', 34, '#efeeea'), says(g, 'OUTLET', w * 0.77, 36, w * 0.38, 'plain', 34, '#efeeea'), (g.strokeStyle = '#efeeea'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.49, 34, 17, 0.6, 5.7), g.stroke(), says(g, 'F', w * 0.49, 35, 20, 'slab', 20, '#efeeea'); }],
    upright: [28, 200, (g, w, h) => { ground(g, w, h, '#232428'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'FAMOUS OUTLET', 0, 1, h * 0.9, 'plain', 20, '#efeeea'), g.restore(); }],
    urn: [90, 190, (g, w, h) => { ground(g, w, h, '#dcd6c2'), (g.strokeStyle = '#c4bda6'), (g.lineWidth = 4), g.strokeRect(6, 6, w - 12, h - 12), (g.fillStyle = '#b3842e'), g.beginPath(), g.ellipse(45, 92, 23, 27, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(34, 112), g.lineTo(56, 112), g.lineTo(50, 138), g.lineTo(66, 160), g.lineTo(24, 160), g.lineTo(40, 138), g.fill(); for (const [x, y, r] of [[45, 32, 8], [33, 46, 9], [57, 46, 9], [45, 54, 11], [28, 60, 7], [62, 60, 7]]) g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); (g.strokeStyle = '#8a601c'), (g.lineWidth = 3), g.beginPath(), g.arc(45, 92, 14, 0, 7), g.moveTo(24, 78), g.lineTo(66, 78), g.stroke(); }],
    bills: [150, 100, (g, w, h) => { ground(g, w, h, '#8f8d86'); const c = ['#d8d4ca', '#c98a92', '#cfc7b4', '#a7b0b4']; for (let k = 0; k < 24; k++) (g.fillStyle = c[(k * 3) % 4]), g.fillRect(6 + (k % 6) * 24, 6 + Math.floor(k / 6) * 23, 21, 19), (g.fillStyle = 'rgba(50,45,42,.5)'), g.fillRect(9 + (k % 6) * 24, 11 + Math.floor(k / 6) * 23, 14, 3), g.fillRect(9 + (k % 6) * 24, 17 + Math.floor(k / 6) * 23, 10, 3); }],
    agency: [170, 62, (g, w, h) => { ground(g, w, h, '#e3e5ea'), (g.fillStyle = '#c4313a'), g.beginPath(), g.arc(30, 26, 14, Math.PI, 0), g.fill(), (g.fillStyle = '#28488f'), g.beginPath(), g.moveTo(16, 30), g.lineTo(44, 30), g.lineTo(30, 48), g.fill(), (g.fillStyle = '#6a7080'), g.fillRect(62, 16, 86, 6), g.fillRect(62, 30, 70, 6), (g.fillStyle = '#c4313a'), g.fillRect(62, 44, 80, 5); }],
  },
  glows: [['N', 1.4, 1.4, 2.4, 2.4, 2.3, 2], ['N', 9.4, 1.5, 3.2, 2.5, 2.4, 2.2]],
};
export const PORTRAITS = { '21_25': { 5102: blue, 5101: pink } };
