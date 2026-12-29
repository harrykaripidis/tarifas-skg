// The chamber of trade with its great columns and the white flats beside it on Τσιμισκή, east of Κομνηνών, measured on mapillary 885150924355255 and 856699604042989 (August 2026); the shops open on 1437967463217428 and 947251732775498 (June 2018).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const AT = [40, -162], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
// ---- the chamber
const YOLK = 0xeee2c0, COLUMN = 0xe7e8ee, MARBLE = 0xdcdad6, G1 = 7.4, F1 = 3.9, H = (k) => G1 + F1 * k, piers = [0.62, 4.4, 8.17, 11.95], bays = [[1.35, 3.7], [5.1, 7.5], [8.9, 11.25]];
const portal = entrance('S', 5.35, 7.25, 3.6, { wood: 0x2d2b2a, glass: 0.25, light: 0.7, jamb: 0xe6e4df });
const chamber = {
  name: 'tsimiski-komninon-aristotelous-n chamber', at: AT, seed: 30408, levels: 4, gf: G1, fh: F1, back: 0, first: 9, paint: YOLK,
  ring: [[-1.7, -1, 1], [-11.7, -8.7, 2], [6.1, -32.6, 2], [6.8, -32, 2], [9.2, -35.2, 2], [18.9, -28.1, 2], [6.9, -12.8, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[12.62, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, YOLK]],
  rounds: piers.map((u) => ['S', u, 0.12, 0.55, 4.2, H(3) - 0.7, COLUMN, -90, 90, undefined, 5]),
  panes: [
    ...portal.panes, ['S', 1.4, 3.65, 0.1, 3, 0.05, BIG, CLOTHES, 2], ['S', 8.95, 11.2, 0.1, 2.75, 0.05, BIG, CLOTHES, 2],
    ...bays.flatMap(([a, z]) => [0.03, 0.36, 0.69].map((t) => ['S', a + (z - a) * t, a + (z - a) * (t + 0.27), 5.2, 6.6, 0.05, BIG, OFFICE, 1, 1])), ...up(3, (k) => bays.map(([a, z]) => ['S', a + 0.35, z - 0.35, H(k) + 0.3, H(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [
    ...portal.boxes, ...piers.map((u) => ['S', u - 0.62, u + 0.62, -0.8, 3.75, 0, 0.75, MARBLE]), ...piers.map((u) => ['S', u - 0.67, u + 0.67, 3.75, 4.2, 0, 0.8, COLUMN]),
    ['S', 8.8, 11.35, 2.8, 3.5, 0, 0.35, 0x3f2d27], ...[bays[0], bays[2]].map(([a, z]) => ['S', a, z, 7.2, 8.1, 0, 0.9, 0xe9dcbb]),
    ['S', -0.1, 12.72, H(3) - 0.7, H(3) + 0.1, 0, 0.75, 0xf0ead8], ['S', -0.2, 12.82, H(3) + 0.1, H(3) + 0.4, 0, 1.05, 0xf4efe2], ['S', 0, 12.62, H(3) + 0.4, H(3) + 1.2, 0, 0.3, YOLK],
  ],
  cloths: [['S', 1.3, 3.75, 4.3, 1.2, 1, 0xe3dfd6]],
  boards: [['S', 1.5, 3.6, 3.32, 4.02, 0, 'kellys', 0.5, 'cloth'], ['S', 9, 11.15, 2.88, 3.42, 0.38, 'bitsiani', 0.6], ['S', 3.95, 4.85, 1, 3.3, 0.78, 'tcci', 0.1], ['S', 7.72, 8.62, 1, 3.3, 0.78, 'tcci', 0.1], ['S', 11.5, 12.4, 1, 3.3, 0.78, 'tcci', 0.1]],
  pictures: {
    kellys: [180, 66, (g, w, h) => { ground(g, w, h, '#e3dfd6'), says(g, 'Kellys', w / 2, 34, w * 0.7, 'thin', 46, '#4a4640', 400); }],
    bitsiani: [210, 54, (g, w, h) => { ground(g, w, h, '#3f2d27'), says(g, 'BITSIANI', w / 2, 28, w * 0.7, 'plain', 28, '#e2d9cc'); }],
    tcci: [90, 210, (g, w, h) => { ground(g, w, h, '#dcdad6'), (g.fillStyle = '#2f3f7a'), g.fillRect(76, 0, 14, h), says(g, 'ΕΒΕΘ', 38, 32, 60, 'plain', 21, '#2f3f7a'), (g.strokeStyle = '#2f3f7a'), (g.lineWidth = 8), g.beginPath(), g.arc(36, 92, 15, 0, 7), g.stroke(), g.beginPath(), g.moveTo(40, 72), g.lineTo(66, 58), g.stroke(), says(g, 'TCCI', 38, 146, 60, 'plain', 24, '#2f3f7a'); }],
  },
  glows: [['S', 2.5, 1.6, 3, 2.4, 2, 1.5], ['S', 10, 1.6, 3, 2.4, 2, 1.5]],
};
// ---- the flats with balconies from end to end
const WALL = 0xece4d6, SLAB = 0xf1efea, G2 = 5.1;
const flats = {
  name: 'tsimiski-komninon-aristotelous-n flats', at: AT, seed: 30407, levels: 7, gf: G2, fh: 3.45, back: 1, first: 1, paint: WALL, slab: [0.3, SLAB], flats: { rail: 'bars', iron: 0x2c2d2e, cloth: false },
  ring: [[12.5, 9.4, 1], [-1.7, -1, 0], [6.9, -12.8, 2], [9.8, -10.7, 2], [21, -26.1, 0], [32.5, -17.8, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[17.6, 'flats']] },
  plain: [['S', 0, 4.8, -0.8, G2, 0, 0xcfc9bf], ['S', 4.8, 8.75, -0.8, G2, 0, 0x73777b], ['S', 8.75, 10.45, -0.8, G2, 0, 0x2a2826], ['S', 10.45, 15, -0.8, G2, 0, 0xe4e2dd], ['S', 15, null, -0.8, G2, 0, 0x26282a]],
  panes: [['S', 0.75, 4.5, 0.15, 3.5, 0.05, BIG, CLOTHES, 2], ['S', 5.5, 8.15, 0.15, 3.5, 0.05, BIG, CLOTHES, 1], ['S', 8.95, 10.3, 0, 3.4, 0.05, BIG, SMALL, 1], ['S', 11.4, 14.8, 0.15, 3.5, 0.05, BIG, SMALL, 2], ['S', 15.2, 17.4, 0.15, 3.3, 0.05, BIG, SMALL, 1]],
  boxes: [
    ['S', 0.3, 0.7, -0.8, 4.6, 0, 0.25, 0xe9e6e0], ['S', 4.55, 4.85, -0.8, 4.6, 0, 0.25, 0xe9e6e0], ['S', 0.3, 4.85, 3.6, 4.6, 0, 0.25, 0xd3cdc3], ['S', 4.9, 5.4, -0.8, 4.6, 0, 0.22, 0x73777b], ['S', 8.2, 8.7, -0.8, 4.6, 0, 0.22, 0x73777b], ['S', 4.9, 8.7, 3.6, 4.6, 0, 0.22, 0x55595d], ['S', 10.45, 11.3, -0.8, 4.6, 0, 0.3, 0xeceae6], ['S', 11.3, 15, 3.6, 4.6, 0, 0.3, 0xe4e2dd], ['S', 14.85, 15.05, -0.8, 3.6, 0, 0.3, 0x55595d],
    ['S', 13.7, 14.2, 0.6, 3.1, 0.06, 0.12, 0xe8e2d8],
  ],
  boards: [
    ['S', 0.75, 4.4, 3.7, 4.5, 0.28, 'intimissimi', 0.8], ['S', 5.6, 8.1, 3.7, 4.5, 0.25, 'uomo', 0.8], ['S', 8.8, 10.4, 3.85, 4.75, 0.3, 'screen', 0.8], ['S', 9, 10.2, 3.35, 3.82, 0.3, 'scents', 0.9], ['S', 12, 13.6, 3.75, 4.45, 0.33, 'ozze', 0.7],
  ],
  pictures: {
    intimissimi: [340, 75, (g, w, h) => { ground(g, w, h, '#d3cdc3'), says(g, 'intimissimi', w / 2, 28, w * 0.9, 'round', 46, '#fbfaf6', 400), says(g, 'Italian lingerie', w * 0.64, 62, w * 0.5, 'plain', 18, '#fbfaf6'); }],
    uomo: [230, 75, (g, w, h) => { ground(g, w, h, '#55595d'), says(g, 'IUMAN', w / 2, 28, w * 0.78, 'fat', 42, '#f4f4f2'), says(g, 'intimissimi uomo', w / 2, 60, w * 0.8, 'plain', 18, '#f4f4f2'); }],
    screen: [130, 72, (g, w, h) => { ground(g, w, h, '#b9b6d6'), (g.fillStyle = '#e8e6f4'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 4); (g.fillStyle = '#3f9a78'), g.beginPath(), g.ellipse(66, 34, 26, 11, 0.4, 0, 7), g.fill(); }],
    scents: [130, 48, (g, w, h) => { ground(g, w, h, '#17120f'), says(g, 'ΑΡΩΜΑΤΑ', w / 2, 17, w * 0.74, 'plain', 21, '#efe39a'), says(g, 'εντός στοάς', w / 2, 38, w * 0.6, 'plain', 13, '#efe39a'), (g.fillStyle = '#e23b3b'), g.fillRect(6, 4, 4, 38), g.fillRect(w - 10, 4, 4, 38); }],
    ozze: [160, 68, (g, w, h) => { ground(g, w, h, '#e4e2dd'), says(g, 'òzzé', w / 2, 36, w * 0.8, 'round', 52, '#23727c', 400); }],
  },
  glows: [['S', 2.6, 1.6, 3.2, 2.4, 2, 1.7], ['S', 7, 1.6, 2.8, 2.3, 2, 1.8], ['S', 13, 1.6, 3.2, 2.2, 2.2, 2]],
};
export const PORTRAITS = { '21_26': { 30408: chamber, 30407: flats } };
