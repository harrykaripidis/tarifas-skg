// Εγνατία between Αριστοτέλους and Μπακατσέλου, south side, measured on panoramas of 11 August and 23 May 2026 (mapillary 2450166205479482, 1363508885889979, 2828037224246272, 28926057700329029, 1761955384947257) and a photo of 2018 (507795150257622).
import { BIG, CLOTHES, MARKET, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });

const DARK = 0x3b3936, GOLD = 0xe2a81e, EDGE = 0xe6d48c, GF = 6.6;
const yes = {
  name: 'egnatia-aristotelous-bakatselou-s yes', at: [347, -322], seed: 25369, levels: 8, gf: GF, fh: 2.95, back: 1, first: 1, paint: 0xe9e3cf, slab: [0.45, EDGE], flats: { rail: 'glass', iron: 0xe4e5e2, cloth: false },
  ring: [[-15.8, 11.4, 2], [-5.7, -3.7, 1], [5.5, 4.1, 0], [-4.4, 19.5, 0]], frames: { S: { wall: 1 }, W: { wall: 0 } }, storeys: { 1: [[13.65, 'flats']], 0: [[5.5, 'blind', { tint: EDGE }], [18.18, 'flats']] },
  plain: [['S', 0, null, -0.8, GF, 0, 0xcfc8b6], ['W', 0, null, -0.8, GF, 0, 0xcfc8b6]],
  panes: [
    ['S', 0.4, 3.9, 0.1, 2.8, 0.05, BIG, SMALL, 3], ['S', 4.7, 6.9, 0, 2.5, 0.05, BIG, SMALL, 2], ['S', 7.5, 9.5, 0.1, 2.3, 0.05, BIG, MARKET, 2], ['S', 9.8, 11.4, 0, 2.3, 0.05, BIG, MARKET, 1], ['S', 11.7, 13.3, 0.1, 2.3, 0.05, BIG, MARKET, 1], ['W', 0.6, 3.6, 0.1, 2.3, 0.05, BIG, MARKET, 2], ['W', 4, 7.2, 0.1, 2.3, 0.05, BIG, MARKET, 2], ['W', 9, 12.4, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['W', 13.2, 16.8, 0.1, 2.6, 0.05, BIG, SMALL, 2],
    ...up(6, (k) => [['W', 3, 4.3, GF + 2.95 * k + 0.7, GF + 2.95 * k + 2.2, 0.05, BIG, OFFICE, 2, k + 2]]),
  ],
  boxes: [
    // the mezzanine is closed with dark blinds: what one sees of it are the light piers between them
    ...[0, 3.3, 6.9, 10.1, 13.1].map((u) => ['S', u, u + 0.55, 3.7, 6.2, 0.06, 0.2, 0xd6cfbd]), ...[0, 4.6, 9.4, 14, 17.6].map((u) => ['W', u, u + 0.55, 3.7, 6.2, 0.06, 0.2, 0xd6cfbd]),
    ['S', 7.1, 14.9, 3.3, 3.68, 0, 1.3, GOLD], ['W', 0, 8, 3.3, 3.68, 0, 1.3, GOLD], ['S', 7, 7.4, -0.8, 3.3, 0, 0.15, GOLD], ['S', 13.35, 13.69, -0.8, 3.3, 0, 0.15, GOLD], ['W', 0, 0.5, -0.8, 3.3, 0, 0.15, GOLD], ['S', 4.2, 4.6, -0.8, 3.4, 0, 0.2, DARK],
  ],
  cloths: [['W', 0.4, 5.6, 3.28, 1.6, 0.75, GOLD]],
  boards: [
    ['S', 0, 13.65, 3.7, 6.1, 0.05, 'blinds'], ['W', 0, 18.18, 3.7, 6.1, 0.05, 'blinds'], ['S', 4.6, 7, 2.55, 3.6, 0.08, 'gold', 0.4], ['S', 7.4, 13.35, 2.3, 3.3, 0.1, 'yes', 1], ['W', 0.5, 7.4, 2.3, 2.75, 0.08, 'plainyellow', 0.6], ['S', 5, 6.6, 1.75, 2.45, 0.08, 'amber', 0.9],
  ],
  pictures: {
    blinds: [280, 64, (g, w, h) => { ground(g, w, h, '#4d5152'), (g.fillStyle = '#5b5f60'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 1); (g.fillStyle = '#c9c4b5'); for (let k = 1; k < 8; k++) g.fillRect(k * 35 - 1, 0, 3, h); g.fillRect(0, h - 6, w, 6); }],
    gold: [200, 88, (g, w, h) => { ground(g, w, h, '#2e2b2a'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, 36, w * 0.84, 'plain', 25, '#ece8de'), (g.fillStyle = '#b9b4aa'), g.fillRect(50, 60, 100, 6); }],
    amber: [130, 58, (g, w, h) => { ground(g, w, h, '#20160f'), (g.fillStyle = '#f0922a'), g.fillRect(8, 6, 26, 46), g.fillRect(44, 8, 74, 20), (g.fillStyle = '#f6c86a'), g.fillRect(50, 34, 60, 8); }],
    plainyellow: [32, 16, (g, w, h) => { ground(g, w, h, '#eab52c'), (g.fillStyle = '#4a3510'), g.fillRect(0, 11, w, 2); }],
    yes: [560, 94, (g, w, h) => {
      ground(g, w, h, '#eab52c'), (g.fillStyle = '#4a3510'), g.fillRect(0, 62, w, 6);
      const slab = (x, wide, a, b) => { g.save(), g.translate(x, 46), g.rotate(-0.07), (g.fillStyle = '#17171a'), g.fillRect(-wide / 2, -25, wide, 50), says(g, a, -wide * 0.12, -10, wide * 0.7, 'plain', 21, '#f4f3ee'), says(g, b, wide * 0.1, 12, wide * 0.74, 'plain', 21, '#f4f3ee'), g.restore(); };
      slab(80, 124, 'open', '24 hours'), slab(478, 130, 'COFFEE', 'and SHOP'), (g.fillStyle = '#17171a'), g.fillRect(190, 0, 176, h);
      [['Y', 212, '#f2c62e'], ['E', 254, '#e23a34'], ['S', 297, '#2f6fe0'], ['!', 338, '#45c23c']].forEach(([c, x, col]) => says(g, c, x + 4, 38, 46, 'fat', 66, col)), says(g, 'STORES', 278, 81, 90, 'plain', 15, '#f0efe9');
    }],
  },
  street: [['clear', 'S', 5.7, 4.1, 1, 'tree']],
  glows: [['S', 10.4, 1.6, 4.4, 2.5, 2.2, 1.4], ['W', 3.6, 1.6, 4, 2.5, 2.2, 1.4], ['S', 5.8, 1.4, 2.6, 2.4, 1.7, 1]],
};
// The party wall towards Πλάτωνος stands 2.9 m further east than on the map: the panoramas show 16.7 m of front, the map 14.5.
const G2 = 5.2, CREAM = 0xeeddb0, RED = 0x8a5846, house = way('S', 6.8, 8.4, 2.55, 0x5e4232, 0xb9ab95);
const tezenis = {
  name: 'egnatia-aristotelous-bakatselou-s tezenis', at: [428, -267], seed: 19986, levels: 7, gf: G2, fh: 2.95, back: 0, first: 1, paint: CREAM, slab: [0.24, RED], flats: { rail: 'bars', iron: 0x6f675c, cloth: false },
  ring: [[8.88, 6.16, 0], [-6.2, 23, 2], [-15.1, 17, 2], [-12.4, 13, 2], [-13.8, 12, 2], [-11.3, 8.4, 2], [-13, 7.3, 0], [-5.5, -3.7, 1]], frames: { S: { wall: 7 } }, storeys: { 7: [[0.9, 'blind'], [7.6, 'flats'], [9.7, 'blind'], [16.2, 'flats'], [17.43, 'blind']] },
  plain: [['S', 0, 3.6, -0.8, G2, 0, 0x8b8d8b], ['S', 3.6, null, -0.8, G2, 0, 0xc9bda5]],
  panes: [...house.panes, ['S', 0.4, 3.2, 0, 2.55, 0.05, BIG, SMALL, 2], ['S', 3.9, 6.2, 0.1, 3.6, 0.05, BIG, SMALL, 2], ['S', 9.1, 11, 0.1, 3.55, 0.05, BIG, CLOTHES, 1], ['S', 11.35, 13.9, 0, 3.55, 0.05, BIG, CLOTHES, 2], ['S', 14.25, 16.6, 0.1, 3.55, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...house.boxes, ['S', 0, 17.43, 4.85, 5.1, 0, 1.4, 0xb9ad99], ['S', 8.75, 17.1, 4.45, 4.85, 0, 1.6, 0xe9e7e1], ['S', 8.8, 17.05, 3.6, 4.44, 0, 0.55, 0x161617], ['S', 11, 11.35, -0.8, 3.6, 0, 0.16, 0xf0efec], ['S', 13.9, 14.25, -0.8, 3.6, 0, 0.16, 0xf0efec], ['S', 16.6, 17.05, -0.8, 3.6, 0, 0.16, 0xf0efec], ['S', 6.4, 8.8, 2.7, 2.95, 0, 0.5, RED], ['S', 6.25, 6.6, -0.8, 3.7, 0, 0.12, 0x9a938a],
    ['S', 0, 17.43, G2 + 6 * 2.95, G2 + 6 * 2.95 + 0.4, 0, 0.7, RED],
  ],
  rails: [['S', 9.7, 17, G2 + 6 * 2.95 + 0.4, 0.8, 0.4, 'bars', 0x6f5a48]],
  boards: [['S', 9, 16.9, 3.62, 4.42, 0.57, 'tezenis', 0.9], ['S', 4.05, 6, 2.75, 3.95, 0.3, 'mati', 0.8], ['S', 0.1, 3.5, 2.65, 3.5, 0.1, 'incase', 0.8], ['S', 0.3, 1.5, 3.6, 4.8, 0.1, 'moon', 0.4]],
  pictures: {
    tezenis: [560, 58, (g, w, h) => { ground(g, w, h, '#161617'), says(g, 'TEZENIS', w * 0.4, h * 0.5, w * 0.4, 'fat', 48, '#f6f6f4'), says(g, 'underwear', w * 0.71, h * 0.6, w * 0.2, 'round', 24, '#f6f6f4'); }],
    mati: [190, 118, (g, w, h) => { ground(g, w, h, '#dc4a2f'), says(g, 'μάτι', w * 0.42, 30, w * 0.56, 'brush', 44, '#f6efe8'), says(g, 'μάτι', w * 0.6, 66, w * 0.56, 'brush', 44, '#f6efe8'), says(g, 'ο π τ ι κ ά', w / 2, 101, w * 0.7, 'plain', 18, '#f6efe8'); }],
    incase: [300, 76, (g, w, h) => { ground(g, w, h, '#565a58'), says(g, 'in case', w * 0.48, 32, w * 0.72, 'round', 46, '#eef0ea'), (g.fillStyle = '#d9d23c'), g.beginPath(), g.arc(w * 0.36, 28, 5, 0, 7), g.fill(), says(g, 'tech & accessories', w * 0.62, 63, w * 0.56, 'plain', 15, '#d9d23c'); }],
    moon: [80, 80, (g, w, h) => { ground(g, w, h, '#e0c22c'), (g.strokeStyle = '#c9a91c'), (g.lineWidth = 6), g.beginPath(), g.arc(w / 2, h / 2, 20, 0, 7), g.stroke(); }],
  },
  glows: [['S', 1.8, 1.4, 2.8, 2, 2.2, 1.9], ['S', 5, 1.4, 2.8, 2.3, 2.2, 2], ['S', 12.8, 1.6, 4.6, 2.5, 2.3, 2]],
};
export const PORTRAITS = { '22_25': { 25369: yes, 19986: tezenis } };
