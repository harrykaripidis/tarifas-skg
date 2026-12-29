// The south side of Τσιμισκή between Καρόλου Ντηλ and Βογατσικού, measured on panoramas of Sunday 9 August 2026 (mapillary 1577282344074759, 1397295792343773, 1079317857994994).
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [268, 47], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the empty office house of the furriers, with white zigzags under its windows and a hoarding of iron before it. SHOP: its glass stays dark at night, that of the others does not
const y1 = (k) => 5.6 + 2.78 * k, STEEL = 0xb9bdbd;
const furs = {
  name: 'tsimiski-ntil-vogatsikou-s furs', at: AT, seed: 25720, levels: 8, gf: 5.6, fh: 2.78, back: 0, first: 9, paint: 0xb3b5b2, worn: 0.4,
  ring: [[-5.6, 28.4, 2], [-13.8, 21.7, 2], [-9.6, 16.7, 2], [-13.2, 13.7, 0], [-1.3, -0.9, 1], [10.6, 8.7, 0]], frames: { T: { wall: 4 } }, storeys: { 4: [[15.27, 'blind']] },
  plain: [['T', 0, null, -0.8, 5.6, 0, 0x211e1b]],
  panes: [['T', 1, 6, 2.2, 4.6, 0.05, SHOP, 0, 3], ['T', 6.4, 9.4, 2.2, 4.6, 0.05, SHOP, 0, 2], ...up(7, (k) => [['T', 0.15, 15.1, y1(k) + 0.85, y1(k) + 2.75, 0.05, SHOP, 0, 12]])],
  boxes: [
    ['T', 0, 10.3, 4.8, 5.45, 0, 1.6, 0xb9b0a0], ['T', 0, 0.9, -0.8, 4.8, 0, 0.35, 0x9c8a6c], ['T', 9.5, 10.3, -0.8, 4.8, 0, 0.35, 0x9c8a6c],
    ...[0, 3.85, 7.7, 11.5, 15.05].map((u) => ['T', u, u + 0.2, 5.6, 25.1, 0, 0.3, STEEL]), ['T', 0, 15.27, 22.15, 22.95, 0, 0.45, 0xe4e4df], ['T', 0, 15.27, 25.06, 25.5, 0, 0.6, STEEL],
    ['T', 0, 10.6, -0.4, 2.25, 1.9, 1.96, 0x8f9692],
    // the pink kiosk with its grey hood, shut
    ['T', 12.1, 14.2, -0.4, 2.35, 2.5, 4.3, 0xdba5b0], ['T', 10.7, 12.1, -0.4, 2.2, 2.6, 4.1, 0xa9a9a6], ['T', 10.3, 14.6, 2.35, 2.65, 2, 4.9, 0x8d8b8e], ['T', 10.9, 14, 2.65, 3.05, 2.5, 4.4, 0x8d8b8e], ['T', 11.5, 13.4, 3.05, 3.6, 2.9, 4, 0x9a989b],
  ],
  boards: [...up(6, (k) => [['T', 0.2, 15.05, y1(k) - 0.02, y1(k) + 0.8, 0.12, 'zigzag']]), ['T', 0, 10.6, -0.3, 2.25, 1.98, 'iron'], ['T', 10.4, 15.2, 4.75, 5.5, 0.1, 'furs'], ['T', 12.15, 14.15, 0.1, 1.9, 4.32, 'scrawl']],
  pictures: {
    zigzag: [512, 28, (g, w, h) => { ground(g, w, h, '#777d80'); for (let k = 0; k < 24; k++) { const x = (k * w) / 24; (g.fillStyle = k % 2 ? '#f0f0ec' : '#dcdcd8'), g.beginPath(), g.moveTo(x, 0), g.lineTo(x + w / 24, 0), g.lineTo(x + w / 48, h * 0.95), g.fill(); } }],
    iron: [420, 96, (g, w, h) => {
      ground(g, w, h, '#8f9692'); for (let x = 0; x < w; x += 6) (g.fillStyle = x % 12 ? '#a7aeaa' : '#7b827e'), g.fillRect(x, 0, 3, h); (g.fillStyle = 'rgba(110,80,55,.28)'); for (const x of [60, 170, 340]) g.fillRect(x, 0, 16, h);
      (g.strokeStyle = '#1d1f20'), (g.lineWidth = 4), (g.lineJoin = 'round'); for (const [x, s] of [[30, 1], [98, 0.8], [225, 1.15], [330, 0.9]]) { g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(x + k * 7 * s, 48 + 26 * s * Math.sin(k * 2.3 + x)); g.stroke(), g.beginPath(), g.arc(x + 20 * s, 50, 15 * s, 0.6, 5.4), g.stroke(); }
    }],
    // the end of the word is hidden by a machine and the kiosk
    furs: [330, 52, (g, w, h) => { ground(g, w, h, '#1f1d1b'), says(g, 'ΓΟΥΝΑ', w * 0.42, h * 0.54, w * 0.6, 'plain', 34, '#c9c5b9'); }],
    scrawl: [120, 108, (g, w, h) => { ground(g, w, h, '#dba5b0'), (g.strokeStyle = '#232224'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 12; k++) g.lineTo(10 + k * 9, 74 + 20 * Math.sin(k * 2.6)); g.stroke(), (g.strokeStyle = '#b0506a'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(22 + k * 8, 28 + 10 * Math.sin(k * 1.9)); g.stroke(); }],
  },
  street: [['clear', 'T', 13.6, 4, 1.7, 'stuff']],
};

// ---- the house of cream and apricot over Nova and KIKO
const CREAM = 0xded8ca, APRICOT = 0xe2b387, WHITE = 0xefebe1, INK = 0x34342f, Y = [4.8, 7.7, 11.6, 15.4], SIDE = [[0.3, 2.2], [11, 13.2]];
const kiko = {
  name: 'tsimiski-ntil-vogatsikou-s kiko', at: AT, seed: 25721, levels: 6, gf: 4.6, fh: 3.48, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[-17.5, 19, 2], [-24.5, 13.3, 2], [-20, 7.8, 2], [-23.7, 4.8, 0], [-12, -9.6, 1], [-1.3, -0.9, 0]], frames: { T: { wall: 4 } }, storeys: { 4: [[13.82, 'blind']] },
  plain: [['T', 0, 5.7, -0.8, 4.6, 0, 0x1a1b1e], ['T', 5.7, null, -0.8, 4.6, 0, 0xeceae5]],
  panes: [
    ['T', 0.3, 2.1, 0, 3.1, 0.05, BIG, SMALL, 2], ['T', 3, 5, 0.3, 3.2, 0.05, BIG, SMALL, 1], ['T', 5.8, 6.7, 0, 2.7, 0.05, DOOR], ['T', 7.3, 9.9, 0.2, 3.1, 0.05, BIG, SMALL, 1], ['T', 10.9, 13, 0.1, 3.1, 0.05, BIG, SMALL, 2],
    ...Y.flatMap((y, k) => [...[0.7, 11.5].map((u) => ['T', u, u + 1.1, y + 0.1, y + 2.4, 0.05, BIG, OFFICE, 2, k + 1]), ...[3.8, 8.5].map((u) => ['T', u, u + 1.15, y + 0.1, y + 2.4, 0.2, BIG, OFFICE, 2, k + 1]), ...(k ? [['T', 5.6, 7.6, y + 0.7, y + 2.4, 0.2, BIG, OFFICE, 3, k + 1]] : [])]), ...[3.9, 8.4].map((u) => ['T', u, u + 1.2, 19.4, 20.6, 0.05, BIG, OFFICE, 1, 5]),
  ],
  boxes: [
    ['T', 2.3, 2.9, -0.4, 3.9, 0, 0.12, WHITE], ['T', 5.15, 5.7, -0.4, 3.9, 0, 0.12, WHITE], ['T', 0, 13.82, 3.95, 4.15, 0, 1.3, WHITE],
    ['T', 2.8, 10.5, 7.6, 18.6, 0, 0.15, APRICOT], ['T', 0, 13.82, 18.5, 19.05, 0, 1.1, WHITE], ['T', 0, 13.82, 21.6, 22.1, 0, 0.5, WHITE],
    ...Y.flatMap((y, k) => [...SIDE.map(([a, z]) => ['T', a, z, y - 0.2, y, 0, 0.95, WHITE]), ...(k > 1 ? [[3.2, 5.6], [7.9, 10.3]] : [[3, 10.4]]).map(([a, z]) => ['T', a, z, y - 0.2, y, 0, 1, WHITE])]),
  ],
  rails: [...Y.flatMap((y, k) => [...SIDE.map(([a, z]) => ['T', a, z, y, 0.9, 0.93, 'ornate', INK]), ...(k > 1 ? [[3.2, 5.6], [7.9, 10.3]] : [[3, 10.4]]).map(([a, z]) => ['T', a, z, y, 0.9, 0.98, 'ornate', INK])]), ['T', 0.2, 13.6, 19.05, 0.8, 1, 'bars', INK]],
  boards: [['T', 0.8, 4.8, 3.3, 3.95, 0.14, 'nova', 0.9], ['T', 7.8, 9.4, 3.2, 3.85, 0.07, 'kiko', 0.2], ['T', 11.2, 12.8, 3.2, 3.85, 0.07, 'kiko', 0.2], ['T', 0.4, 1.1, 0.8, 2.4, 0.09, 'offer', 0.6], ['T', 11.5, 12.6, 4.9, 7.1, 0.08, 'face', 0], ['T', 8.5, 9.65, 4.9, 7.2, 0.23, 'panel', 0]],
  pictures: {
    nova: plate(360, 58, '#1a1b1e', [['NOVA', 0.54, 'wide', 44, '#f4f5f6']]),
    kiko: [150, 60, (g, w, h) => { ground(g, w, h, '#eceae5'), says(g, 'KIKO', w / 2, 24, w * 0.8, 'plain', 36, '#232325', 400), says(g, 'MILANO', w / 2, 50, w * 0.4, 'plain', 11, '#232325', 400); }],
    panel: plate(80, 160, '#2a2a2b', [['KIKO', 0.5, 'plain', 24, '#d9d9d6']]),
    offer: [70, 160, (g, w, h) => { ground(g, w, h, '#1f7fc4'), (g.fillStyle = '#f2f6fa'), g.fillRect(8, 14, 54, 16), g.fillRect(8, 38, 38, 8), (g.fillStyle = '#0c3f73'), g.fillRect(0, 100, 70, 60); }],
    face: [80, 160, (g, w, h) => { ground(g, w, h, '#c7a898'), (g.fillStyle = '#8c5d4c'), g.beginPath(), g.ellipse(w * 0.6, h * 0.55, w * 0.42, h * 0.3, 0.2, 0, 7), g.fill(), (g.fillStyle = '#1d1c1e'), g.fillRect(w * 0.3, 8, 26, 66); }],
  },
  glows: [['T', 1.8, 1.4, 3, 2, 2, 1.7], ['T', 8.6, 1.4, 3, 2, 2, 1.9], ['T', 12, 1.4, 3, 2, 2, 1.9]],
};
export const PORTRAITS = { '22_27': { 25720: furs, 25721: kiko } };
