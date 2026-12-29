// Εγνατία from Σβορώνου to Λέοντος Σοφού, south side, the two houses beside the corner, measured on panoramas of 23 May 2026 (mapillary 1245256257454139, 1622840238829165) and of Tuesday 11 August 2026 (2525547981274124, 958247160629463).
import { BIG, CLOTHES, DOOR, OFFICE, PHARMACY, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [-260, -738], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the long flats with balconies of blue-grey glass from end to end
const G1 = 5.6, F1 = 2.95, L1 = 27.42, TILE = 0xcfc4ae, GREEN = 0x1d5a40;
const hall = entrance('N', 14.1, 16.2, 2.9, { wood: 0x3f3a36, light: 0.5, jamb: 0x5a5048, glass: 0.08 });
const flats = {
  name: 'egnatia-svoronou-sofou-s flats', at: AT, seed: 32485, levels: 8, gf: G1, fh: F1, back: 1, first: 1, paint: 0xe0d6bd, worn: 0.2, slab: [0.45, 0xcbc6ba], flats: { rail: 'glass', iron: 0x93a1b3, cloth: false },
  ring: [[-17, -9, 1], [5.8, 6.3, 0], [-4, 20.6, 2], [-26.7, 5.6, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[L1, 'flats']] },
  plain: [['N', 0, null, -0.8, G1, 0, 0x57504a, 0.2]],
  panes: [
    ...hall.panes, ['N', 0.5, 3.2, 0.1, 2.8, 0.05, BIG, SMALL, 2], ['N', 3.7, 6.7, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['N', 7.4, 9.4, 0.1, 3, 0.05, BIG, CLOTHES, 2], ['N', 10.2, 12.5, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['N', 16.9, 19.9, 0.1, 2.7, 0.05, BIG, SMALL, 2], ['N', 20.4, 21.9, 0.1, 3.1, 0.05, BIG, CLOTHES, 1], ['N', 22, 23.5, 0.1, 3.1, 0.05, BIG, CLOTHES, 1], ['N', 24.2, 26.1, 0.05, 3, 0.05, BIG, PHARMACY, 2], ['N', 7.4, 9.4, 4, 5, 0.05, BIG, OFFICE, 2, 1],
  ],
  boxes: [
    ...hall.boxes, ['N', 0, 0.45, -0.8, 3.4, 0, 0.25, 0xd9d6cd], ['N', 6.85, 7.35, -0.8, 5, 0, 0.3, TILE], ['N', 9.45, 10.15, -0.8, 5, 0, 0.35, TILE], ['N', 9.45, 13.4, 3.1, 5, 0, 0.3, TILE], ['N', 12.6, 13.4, -0.8, 3.1, 0, 0.3, 0xcdbf9c], ['N', 13.6, 16.7, 3.05, 4.9, 0, 0.35, 0x2b2725], ['N', 3.3, 6.85, 2.75, 4.6, 0, 0.35, 0x47302a],
    ['N', 16.75, 20.1, 2.85, 5, 0, 0.3, 0x7d5f52], ['N', 20.1, 23.8, 3.2, 5, 0, 0.3, 0x232327], ['N', 20.05, 20.35, -0.8, 3.2, 0, 0.3, 0x232327], ['N', 23.55, 23.9, -0.8, 3.2, 0, 0.3, 0x232327], ['N', 23.8, 26.8, 3.1, 5.3, 0, 0.35, GREEN], ['N', 23.9, 24.2, -0.8, 3.1, 0, 0.35, GREEN], ['N', 26.15, 26.8, -0.8, 3.1, 0, 0.35, GREEN], ['N', 0, L1, 5.3, G1, 0, 0.9, 0xb9b4a8],
  ],
  boards: [
    ['N', 13.7, 16.6, 3.5, 4.05, 0.38, 'led', 1.5], ['N', 23.85, 26.75, 3.3, 3.85, 0.38, 'korean', 0.5], ['N', 24.75, 25.85, 4, 5.1, 0.38, 'face', 0.2], ['N', 26.2, 26.75, 0.2, 3, 0.38, 'stamps', 0.3], ['N', 10.4, 11.3, 1.2, 1.8, 0.08, 'note', 0.1], ['N', 11.5, 12.3, 1, 1.7, 0.08, 'note', 0.1], ['N', 12.65, 13.35, 0.8, 2.6, 0.32, 'poster', 0.1],
    ['N', 20.6, 21.7, 3.35, 4.55, 0.33, 'yellow', 0.2], ['N', 17.3, 18.4, 3.6, 4.6, 0.33, 'mark'], ['N', 4, 6.4, 3, 3.6, 0.38, 'dim', 0.1],
  ],
  pictures: {
    led: [290, 55, (g, w, h) => { ground(g, w, h, '#190909'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, h * 0.3, w * 0.9, 'tech', 26, '#ff3a30'), says(g, 'ΛΙΡΕΣ', w / 2, h * 0.76, w * 0.5, 'tech', 25, '#f2e2ff'); }],
    korean: plate(300, 57, '#1d5a40', [['KOREAN COSMETIC', 0.54, 'plain', 33, '#e6ece6']]),
    face: [80, 80, (g, w, h) => { ground(g, w, h, '#1d5a40'), (g.fillStyle = '#dfe6df'), g.beginPath(), g.arc(40, 40, 36, 0, 7), g.fill(), (g.fillStyle = '#35473d'), g.beginPath(), g.arc(40, 30, 20, 3, 6.4), g.fill(), g.beginPath(), g.arc(40, 72, 26, 3.3, 6.1), g.fill(); }],
    stamps: [44, 220, (g, w, h) => { ground(g, w, h, '#1d5a40'); for (let k = 0; k < 11; k++) (g.fillStyle = k % 3 ? '#e3e8e2' : '#c9a0a0'), g.fillRect(8, 6 + k * 20, 28, 13); }], note: [40, 30, (g, w, h) => { ground(g, w, h, '#dcdcd6'), (g.fillStyle = '#5a5a58'); for (let y = 5; y < h - 3; y += 6) g.fillRect(5, y, 30, 2); }],
    poster: [60, 150, (g, w, h) => { ground(g, w, h, '#b7a878'), (g.fillStyle = '#7f8f6a'), g.fillRect(4, 40, w - 8, 60), (g.fillStyle = '#d9cfa8'), g.beginPath(), g.arc(30, 66, 17, 0, 7), g.fill(); }], yellow: plate(90, 98, '#d99a1e', [['▬▬▬', 0.3, 'plain', 20, '#6a4710'], ['▬▬', 0.55, 'plain', 20, '#6a4710']]),
    mark: [90, 82, (g, w, h) => { ground(g, w, h, '#7d5f52'), (g.fillStyle = '#6a4f44'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 3, h); (g.fillStyle = '#b3403a'), g.beginPath(), g.moveTo(50, 8), g.lineTo(82, 70), g.lineTo(18, 70), g.fill(); }], dim: [120, 30, (g, w, h) => { ground(g, w, h, '#47302a'), (g.fillStyle = '#8a6a50'); for (const [x, q] of [[8, 14], [28, 18], [52, 12], [70, 16], [92, 18]]) g.fillRect(x, 9, q, 13); }],
  },
  // the kiosk with the yellow roof stands where the two houses meet
  street: [['kiosk', 'N', 1.6, 4.6, 2.8]],
  glows: [['N', 5, 1.5, 2.8, 4, 2, 1.6], ['N', 11.3, 1.5, 2.8, 2.2, 1.9, 1.2], ['N', 20.5, 1.5, 3, 5, 2.1, 1.8], ['N', 25.2, 1.6, 2.6, 1.8, 2.1, 2]],
};

// ---- the pink house of 1920 or so with a bay in the middle, over a black canopy
const G2 = 5.8, F2 = 3.6, TOP = G2 + 2 * F2, L2 = 12.15, PINK = 0xd6b0a0, TAUPE = 0x97776b, PALE = 0xdccfbd, AXES = [[2.1, 0], [5.3, 0.8], [7.1, 0.8], [10.2, 0]];
const pink = {
  name: 'egnatia-svoronou-sofou-s pink', at: AT, seed: 32022, levels: 3, gf: G2, fh: F2, back: 0, first: 9, paint: PINK, worn: 0.4,
  ring: [[8, 24.7, 2], [6.2, 23.5, 2], [4.5, 26, 2], [-2.3, 21.3, 2], [-1, 19.4, 2], [-2.5, 18.4, 0], [5.8, 6.3, 1], [15.9, 13.1, 0]], frames: { N: { wall: 6 } }, storeys: { 6: [[L2, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, 0x4a4543, 0.2], ['N', 0, null, TOP - 1.1, TOP, 0.03, TAUPE, 0.3]],
  panes: [...AXES.flatMap(([u, o]) => up(2, (k) => [['N', u - 0.45, u + 0.45, G2 + F2 * k + 0.1, G2 + F2 * k + 2.45, o + 0.07, BIG, OFFICE, 2, k + 2]])), ['N', 0.7, 5.2, 0.1, 2.75, 0.05, BIG, CLOTHES, 3], ['N', 6.2, 7.7, 0, 2.9, 0.05, DOOR], ['N', 8.4, 11.9, 0.1, 2.9, 0.05, BIG, CLOTHES, 3], ...[[0.7, 3.3], [4.4, 7.2], [8.8, 11.3]].map(([a, z]) => ['N', a, z, 4.55, 5.5, 0.05, BIG, OFFICE, 2, 1])],
  boxes: [
    ['N', 4.2, 8.2, G2 - 0.3, TOP - 1.1, 0, 0.8, PINK], ['N', 4.2, 8.2, TOP - 1.1, TOP, 0, 0.8, TAUPE], ['N', 4.05, 8.35, TOP - 0.15, TOP + 0.45, 0, 1.3, 0xb3a595], ['N', -0.1, L2, TOP, TOP + 0.35, -0.2, 0.6, 0xb3a595], ['N', 0, L2, G2 + F2 - 0.15, G2 + F2 + 0.05, 0, 0.12, PALE], ['N', 0, L2, G2 - 0.15, G2 + 0.05, 0, 0.2, PALE],
    ...[0, 11.75].map((u) => ['N', u, u + 0.4, G2, TOP, 0, 0.15, PALE]), ...[4.2, 6.05, 7.85].map((u) => ['N', u, u + 0.35, G2, TOP - 0.15, 0.8, 0.88, PALE]), ...[2.1, 10.2].flatMap((u) => up(2, (k) => [['N', u - 1, u + 1, G2 + F2 * k - 0.08, G2 + F2 * k + 0.1, 0, 0.9, PALE]])),
    ['N', 0, L2, 3.9, 4.3, 0, 1.9, 0x252426], ['N', 0, 0.65, -0.8, 3.9, 0, 0.35, 0x8f3f6c], ['N', 5.25, 5.9, -0.8, 3.9, 0, 0.35, 0x8f3f6c], ['N', 0.65, 5.25, 2.85, 3.9, 0, 0.35, 0x8f3f6c], ['N', 7.8, 8.35, -0.8, 3.9, 0, 0.3, 0x6f5560], ['N', 8.35, 12, 2.95, 3.85, 0, 0.5, 0xbab3a4],
  ],
  rails: [2.1, 10.2].flatMap((u) => up(2, (k) => [['N', u - 1, u + 1, G2 + F2 * k + 0.1, 0.95, 0.85, 'ornate', 0x35373a]])),
  boards: [...AXES.flatMap(([u, o]) => up(2, (k) => [['N', u - 0.92, u + 0.92, G2 + F2 * k + 0.08, G2 + F2 * k + 2.55, o + 0.03, 'leaf']])), ['N', 1.6, 4.3, 3.15, 3.65, 0.38, 'pinksign', 0.5], ['N', 8.6, 11.6, G2 + 0.12, G2 + 0.9, 0.95, 'club']],
  pictures: {
    leaf: [76, 104, (g, w, h) => { ground(g, w, h, '#dccfbd'), (g.fillStyle = '#93a2b0'), g.fillRect(2, 3, 21, h - 6), g.fillRect(w - 23, 3, 21, h - 6), (g.fillStyle = '#748392'); for (let y = 6; y < h - 5; y += 5) g.fillRect(5, y, 15, 2), g.fillRect(w - 20, y, 15, 2); }],
    pinksign: [230, 43, (g, w, h) => { ground(g, w, h, '#8f3f6c'), (g.strokeStyle = '#f0d6e4'), (g.lineWidth = 3), (g.lineCap = 'round'), g.beginPath(), g.moveTo(40, 30); for (let k = 0; k < 9; k++) g.quadraticCurveTo(48 + k * 16, k % 3 ? 14 : 4, 56 + k * 16, 28); g.stroke(); }],
    club: [240, 62, (g, w, h) => { ground(g, w, h, '#2f3f5c'), (g.strokeStyle = '#d5dae2'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), (g.fillStyle = '#d5dae2'); for (let k = 0; k < 11; k++) g.fillRect(16 + k * 19, 14, 11, 13); for (let k = 0; k < 7; k++) g.fillRect(54 + k * 19, 36, 11, 13); }],
  },
  glows: [['N', 3, 1.6, 3.6, 3.4, 2.1, 2], ['N', 10.2, 1.6, 3.2, 3, 2.1, 2]],
};
export const PORTRAITS = { '19_24': { 32485: flats, 32022: pink } };
