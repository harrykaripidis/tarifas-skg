// Τσιμισκή between Ορβήλου and Ίωνος Δραγούμη, north side, measured on mapillary 1088242697221880 and 2191768144946371 (August 2026); the shops open on 235439181610590, 252609643320689 and 952641145558145 (June 2018).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const AT = [-201, -334], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), G = 5.4, F = 3.15, H = (k) => G + F * k;
const foot = (g, w, h) => ((g.fillStyle = '#74787a'), g.fillRect(0, h * 0.82, w, h));
// ---- the offices with the dark red panels, over the shop of brown marble
const GREY = 0xa3a7a9, POST = 0x8c9093, BROWN = 0x3a2a24;
const door = entrance('S', 11.5, 13.3, 3.1, { wood: 0x3f3a36, glass: 0.05, light: 0.5, jamb: 0x9b968c });
const roukas = {
  name: 'tsimiski-orvilou-dragoumi-n roukas', at: AT, seed: 12174, levels: 8, gf: G, fh: F, back: 0, first: 9, paint: GREY,
  ring: [[9.9, -13.4, 0], [-0.4, -0.5, 1], [-11.8, -8.7, 0], [-1.7, -22.2, 0]], frames: { S: { wall: 1 } }, storeys: { 1: [[14.04, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, 0x8d8a85]],
  panes: [...door.panes, ['S', 0.4, 1.9, 0.1, 2.5, 0.05, BIG, SMALL, 1], ['S', 2.6, 4.75, 0.2, 3.2, 0.05, BIG, CLOTHES, 1], ['S', 4.95, 7.9, 0.2, 3.2, 0.05, BIG, CLOTHES, 2], ['S', 8.6, 10.7, 0.2, 3.2, 0.05, BIG, CLOTHES, 1], ...up(7, (k) => [['S', 0.2, 13.9, H(k) + 0.95, H(k) + 2.75, 0.05, BIG, OFFICE, 12, k + 1]])],
  boxes: [
    ...door.boxes, ['S', 2.1, 11.1, 3.25, 4.25, 0, 0.18, BROWN], ['S', 2.1, 2.55, -0.8, 3.3, 0, 0.18, BROWN], ['S', 7.95, 8.55, -0.8, 3.3, 0, 0.18, BROWN], ['S', 10.75, 11.15, -0.8, 3.3, 0, 0.18, BROWN], ['S', 2.1, 14.04, 4.3, 5.3, 0, 1.5, 0xc7bfae], ['S', 13.55, 14.04, -0.8, 4.3, 0, 0.3, 0x86827c],
    ...up(5, (k) => { const u = Math.min(13.84, k * 3.46); return [['S', u, u + 0.2, G, H(7), 0, 0.34, POST]]; }),
  ],
  boards: [['S', 4.4, 8.2, 3.4, 4.1, 0.21, 'roukas', 0.4], ['S', 0.1, 2, 2.6, 4.1, 0.08, 'white', 0.2], ...up(7, (k) => [['S', 0.2, 13.9, H(k) - 0.1, H(k) + 0.95, 0.06, k % 2 ? 'red' : 'red2', 0]])],
  pictures: {
    roukas: [320, 60, (g, w, h) => { ground(g, w, h, '#3a2a24'), says(g, 'ΡΟΥΚΑΣ', w / 2, 32, w * 0.9, 'plain', 50, '#b58c56'); }],
    white: [140, 110, (g, w, h) => { ground(g, w, h, '#d9d8d2'), (g.fillStyle = '#2b3f7c'), g.fillRect(14, 14, 112, 22), (g.fillStyle = '#6a6c70'), g.fillRect(14, 50, 112, 5), g.fillRect(14, 64, 90, 5), g.fillRect(14, 86, 104, 8); }],
    red: [280, 18, (g, w, h) => { ground(g, w, h, '#a3a7a9'), (g.fillStyle = '#692c33'); for (const x of [4, 74, 118, 214]) g.fillRect(x, 0, 22, h); foot(g, w, h); }],
    red2: [280, 18, (g, w, h) => { ground(g, w, h, '#a3a7a9'), (g.fillStyle = '#692c33'); for (const x of [38, 144, 186, 256]) g.fillRect(x, 0, 22, h); foot(g, w, h); }],
  },
  glows: [['S', 5, 1.4, 3.2, 2.4, 2, 1.5], ['S', 9.6, 1.4, 2.6, 2.4, 2, 1.5]],
};
// ---- the offices with the pierced parapets
const PALE = 0xb9b8b4, DARK = 0x85888a, SLATE = 0x75838f;
const bays = [[0.35, 4.05], [4.5, 10.8], [11.25, 14.05]], hall = entrance('S', 6.7, 8.1, 2.9, { wood: 0x4a4744, leaves: 1, glass: 0.05, light: 0.5, jamb: null });
const pierced = {
  name: 'tsimiski-orvilou-dragoumi-n pierced', at: AT, seed: 12175, levels: 8, gf: G, fh: F, back: 0, first: 9, paint: PALE,
  ring: [[9.9, -13.4, 0], [20.3, -4, 0], [18.3, -1.7, 0], [11.3, 7.8, 1], [-0.4, -0.5, 0]], frames: { S: { wall: 3 } }, storeys: { 3: [[14.34, 'blind']] },
  plain: [['S', 0, 8.3, -0.8, G, 0, SLATE], ['S', 8.3, null, -0.8, G, 0, 0xdadbd9]],
  panes: [...hall.panes, ['S', 1.75, 6.4, 0.15, 2.9, 0.05, BIG, SMALL, 3], ['S', 9, 13.5, 0.1, 2.9, 0.05, BIG, 0, 3], ...up(7, (k) => bays.map(([a, z]) => ['S', a, z, H(k) + 1, H(k) + 2.75, 0.05, BIG, OFFICE, z - a > 5 ? 6 : 3, k + 1]))],
  boxes: [
    ...hall.boxes, ['S', 0, 1.5, -0.8, 3.1, 0, 0.35, SLATE], ['S', 0, 8.3, 3.05, 3.9, 0, 0.3, SLATE], ['S', 8.4, 14.34, 3, 4, 0, 0.3, 0x1b1c1e], ['S', 8.4, 14.34, 4, G, 0, 0.35, 0xe8e9e8], ['S', 13.6, 14.34, -0.8, 3, 0, 0.3, 0xdfe1e2], ['S', 8.3, 8.9, -0.8, 3, 0, 0.3, 0xdfe1e2],
    ...[[0, 0.35], [4.05, 4.5], [10.8, 11.25], [14.05, 14.34]].map(([a, z]) => ['S', a, z, G, H(7), 0, 0.42, DARK]),
  ],
  boards: [
    ['S', 0.2, 1.3, 0.6, 2.3, 0.37, 'marks', 0.5], ['S', 2, 6, 3.2, 3.75, 0.32, 'blue', 0.6], ['S', 9.6, 12.4, 3.15, 3.85, 0.32, 'stripe', 0.4], ['S', 10.5, 12, 1.3, 1.9, 0.08, 'let', 0.1],
    ...up(7, (k) => bays.map(([a, z]) => ['S', a, z, H(k) - 0.12, H(k) + 1, 0.07, 'holes', 0])),
  ],
  pictures: {
    marks: [90, 140, (g, w, h) => { ground(g, w, h, '#75838f'); for (const y of [38, 100]) (g.fillStyle = '#eef0f1'), g.beginPath(), g.arc(w / 2, y, 25, 0, 7), g.fill(); (g.fillStyle = '#a63440'), g.fillRect(40, 22, 10, 24), g.fillRect(40, 40, 18, 9), (g.fillStyle = '#2f6fb0'), g.beginPath(), g.moveTo(45, 82), g.lineTo(55, 106), g.arc(45, 107, 10, 0, 3.14), g.fill(); }],
    blue: [280, 40, (g, w, h) => { ground(g, w, h, '#75838f'), (g.fillStyle = '#2b55c4'); for (let k = 0; k < 11; k++) g.fillRect(20 + k * 22, 9, 14, k % 3 ? 22 : 15); }],
    stripe: [200, 50, (g, w, h) => { ground(g, w, h, '#eef0f0'), (g.fillStyle = '#2f86cf'), g.fillRect(0, 15, w, 18); }],
    let: [150, 60, (g, w, h) => { ground(g, w, h, '#f1efe9'), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, 22, w * 0.92, 'plain', 21, '#b3262e'), (g.fillStyle = '#6d6d6d'), g.fillRect(25, 42, 100, 5); }],
    holes: [128, 26, (g, w, h) => { ground(g, w, h, '#b9b8b4'), (g.fillStyle = '#7b7c7c'); for (let y = 0; y < 3; y++) for (let x = 0; x < 7; x++) for (const at of [6, 86]) g.fillRect(at + x * 5 + (y % 2) * 2, 4 + y * 5, 3, 3); foot(g, w, h); }],
  },
  glows: [['S', 4, 1.4, 3, 2.3, 2, 1.7]],
};
export const PORTRAITS = { '20_25': { 12174: roukas, 12175: pierced } };
