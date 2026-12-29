// Τσιμισκή from Παύλου Μελά to Νικηφόρου Φωκά, north side, measured on panoramas of 2026 (mapillary 1811133356537487, 1703395727506425, 1605049930563662, 1194167446090401 of Saturday 23 May, 1601433347599566, 1424140032816495, 1516583963385094 of Monday 4 May, 2357277558136901, 1414341550560214, 1061858179868417 of a Sunday in August).
// The map draws the walls between neighbours elsewhere: 8226 and 8225 are one house of white flats, and 21301 is two, the pink one and the pale corner.
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [688, 362], ring = (...l) => l.map(([x, z, s]) => [+(x - AT[0]).toFixed(2), +(z - AT[1]).toFixed(2), s]), up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the white flats over Phone House
const WHITE = 0xeceef0, DARK = 0x232527, STONE = 0x8f9194, hall = entrance('S', 10.2, 13, 3.1, { wood: 0x4a4d50, glass: 0.06, light: 0.5, jamb: STONE });
const flats = { levels: 9, gf: 6.1, fh: 3.05, back: 0, first: 1, paint: 0xdedbd2, slab: [0.55, WHITE], flats: { rail: 'glass', iron: 0x8d949a, cloth: 0xa8988c, stripes: false } };
const phone = {
  ...flats, name: 'tsimiski-mela-foka-n phone', at: AT, seed: 8226,
  ring: ring([651.5, 337.2, 1], [644.8, 332, 0], [652.5, 321.9, 0], [659.2, 326.7, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[0.6, 'blind', { tint: WHITE }], [8.48, 'flats']] },
  plain: [['S', 0, null, -0.8, 6.1, 0, WHITE]],
  panes: [...hall.panes, ['S', 0.9, 9.3, 0.1, 3.3, 0.05, BIG, SMALL, 4], ['S', 1.6, 9, 4.3, 5.7, 0.05, BIG, OFFICE, 4, 1], ['S', 10.4, 12.8, 4.1, 5.6, 0.05, BIG, OFFICE, 2, 1]],
  boxes: [...hall.boxes, ['S', 0.1, 0.8, -0.8, 6.1, 0, 0.35, STONE], ['S', 9.4, 10.1, -0.8, 6.1, 0, 0.35, STONE], ['S', 0.1, 10.1, 3.3, 4.2, 0, 0.5, DARK], ['S', 10.1, 13.2, 3.35, 3.9, 0, 0.3, WHITE], ['S', 0, 23.5, 30.5, 30.75, 0, 1.6, WHITE]],
  boards: [['S', 2.4, 7.9, 3.4, 4.12, 0.52, 'phone', 0.7], ['S', 1.5, 2.7, 0.7, 2.4, 0.09, 'poster', 0.4]],
  pictures: {
    phone: plate(560, 74, '#232527', [['PHONEHOUSE', 0.54, 'soft', 66, '#f0f1ef']]),
    poster: [80, 112, (g, w, h) => { ground(g, w, h, '#d23a22'), (g.fillStyle = '#f4c830'), g.fillRect(14, 36, 52, 34), (g.fillStyle = '#fbeee0'), g.fillRect(18, 16, 44, 7), g.fillRect(20, 84, 40, 6); }],
  },
  glows: [['S', 5, 1.6, 4, 2.3, 2, 1.9]],
};
const outlet = {
  ...flats, name: 'tsimiski-mela-foka-n outlet', at: AT, seed: 8225,
  ring: ring([663.42, 346.34, 1], [651.5, 337.2, 0], [659.2, 326.7, 0], [671.2, 335.9, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[14.3, 'flats'], [15.02, 'blind', { tint: WHITE }]] },
  plain: [['S', 0, null, -0.8, 6.1, 0, WHITE]],
  panes: [['S', 5.8, 9.6, 0.15, 3.3, 0.05, BIG, CLOTHES, 2], ['S', 10.1, 14, 0.15, 3.3, 0.05, BIG, CLOTHES, 2]],
  boxes: [['S', 4.8, 15, 3.3, 4.4, 0, 0.45, 0xf1f2f3], ['S', 4.8, 5.7, -0.8, 3.3, 0, 0.45, 0xe6e8ea], ['S', 9.65, 10.05, -0.8, 3.3, 0, 0.2, 0xe6e8ea], ['S', 14.1, 15, -0.8, 3.3, 0, 0.45, 0xe6e8ea]],
  boards: [['S', 6.2, 8.8, 3.45, 4.3, 0.47, 'found', 0.2], ['S', 11.2, 14, 3.45, 4.3, 0.47, 'big', 0.2], ['S', 7.1, 9.4, 2.45, 3.2, 0.09, 'outlet', 0.9]],
  pictures: {
    found: plate(230, 76, '#f1f2f3', [['FOUND IT', 0.52, 'thin', 44, '#6d7175']]),
    big: [240, 74, (g, w, h) => { ground(g, w, h, '#f1f2f3'), says(g, 'Big brands.', w / 2, 21, w * 0.8, 'round', 28, '#6d7175'), says(g, 'Small prices.', w / 2, 53, w * 0.86, 'round', 28, '#6d7175'); }],
    outlet: [220, 76, (g, w, h) => { ground(g, w, h, '#0d1020'), says(g, 'BRANDS', w * 0.64, 20, w * 0.5, 'didot', 27, '#eef1ff'), says(g, 'OUTLET', w / 2, 52, w * 0.92, 'didot', 46, '#eef1ff'); }],
  },
  glows: [['S', 7.7, 1.6, 3.4, 2.3, 2, 2], ['S', 12, 1.6, 3.4, 2.3, 2, 2]],
};

// ---- the pink flats with little balconies over the shops
const PINK = 0xdfa59c, BROWN = 0x8d7f74, EDGE = 0xc3b2a1, GF = 5.4, FH = 3.25, door = entrance('P', 8, 10.4, 2.9, { wood: 0x5a5148, glass: 0.1, light: 0.5, jamb: 0xc9bda9 });
const SOFT = { tint: PINK, rail: 'bars', iron: 0xcac2b6, cloth: 0xb9b7a8, stripes: false }, pink = {
  plain: [['P', 0, null, -0.8, GF, 0, 0xb3a594]],
  panes: [
    ...door.panes, ['P', 2, 6, 0.1, 2.5, 0.05, BIG, CLOTHES, 3], ['P', 15.8, 19, 0.1, 2.5, 0.05, BIG, SMALL, 4], ['P', 2.4, 5.8, 3.2, 5.1, 0.05, BIG, OFFICE, 3, 1], ['P', 11.4, 14.7, 3.2, 4.6, 0.05, BIG, OFFICE, 3, 1], ['P', 15.8, 18.6, 3.2, 4.6, 0.05, BIG, OFFICE, 3, 1], ['P', 7, 10.4, 3.8, 4.9, 0.05, BIG, OFFICE, 4, 1],
    ...up(6, (k) => [9.2, 11.2].map((u) => ['P', u, u + 1.35, GF + FH * k + 0.95, GF + FH * k + 2.45, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [
    ...door.boxes, ...[[0, 1.6], [6.1, 6.7], [10.6, 11.1], [14.9, 15.5]].map(([a, z]) => ['P', a, z, -0.8, GF, 0, 0.3, BROWN]),
    ...[[1.7, 6.1], [11.1, 14.9], [15.5, 19.2]].map(([a, z]) => ['P', a, z, 2.95, 3.2, 0, 1, EDGE]), ['P', 0.9, 19.2, GF + 6 * FH - 0.05, GF + 6 * FH + 0.12, 0, 1.7, 0x5d4a40], ['P', 8.4, 13, GF + 5 * FH - 0.28, GF + 5 * FH + 0.16, 0, 1.25, EDGE],
  ],
  rails: [...[[1.7, 6.1], [11.1, 14.9], [15.5, 19.2]].map(([a, z]) => ['P', a, z, 3.2, 0.9, 0.98, 'bars', 0xd3cdc2]), ['P', 8.4, 13, GF + 5 * FH + 0.16, 0.9, 1.22, 'bars', 0xcac2b6]],
  boards: [
    ['P', 0.25, 0.95, 2.9, 5.2, 0.34, 'green', 0.2], ['P', 0.55, 1.15, 0.1, 2.6, 0.34, 'mall', 0.3], ['P', 1.9, 6.05, 2.5, 2.93, 0.12, 'pink', 0.5], ['P', 6.75, 7.95, 0.1, 2.7, 0.08, 'notes'], ['P', 11.15, 14.85, -0.3, 2.9, 0.08, 'shutter'],
    ['P', 15.6, 19.1, 2.5, 2.93, 0.14, 'town', 0.8], ['P', 11.2, 14.8, 4.65, 5.3, 0.08, 'kosk'], ['P', 15.7, 19.2, 4.65, 5.3, 0.08, 'kosk'],
  ],
  pictures: {
    green: [60, 210, (g, w, h) => { ground(g, w, h, '#2c9a52'), (g.fillStyle = '#e8f3ea'), g.fillRect(20, 60, 9, 128), g.fillRect(36, 74, 7, 100), g.beginPath(), g.moveTo(30, 14), g.lineTo(46, 40), g.lineTo(14, 40), g.fill(); }],
    mall: [56, 230, (g, w, h) => { ground(g, w, h, '#cf3a30'), g.translate(w / 2, h * 0.6), g.rotate(-Math.PI / 2), says(g, 'OPEN MALL', 0, 0, 120, 'plain', 22, '#f7e3dd'); }],
    pink: [380, 40, (g, w, h) => { ground(g, w, h, '#1d1a1c'), says(g, 'Pink', w * 0.24, 20, 90, 'slab', 30, '#ece6e4'), (g.fillStyle = '#c2407a'); for (let x = 200; x < 350; x += 14) g.fillRect(x, 16, 9, 7); }],
    notes: [120, 260, (g, w, h) => { ground(g, w, h, '#cfc6b6'), (g.strokeStyle = '#b8402f'), (g.lineWidth = 6), g.beginPath(), g.moveTo(12, 60), g.lineTo(26, 120), g.lineTo(40, 70), g.lineTo(34, 150), g.lineTo(54, 180), g.stroke(), (g.fillStyle = '#f4f2ec'), g.fillRect(50, 96, 30, 24), g.fillRect(84, 100, 26, 20), g.fillRect(56, 128, 44, 28), (g.strokeStyle = '#2e2d2f'), g.beginPath(), g.moveTo(40, 240), g.lineTo(44, 200), g.lineTo(66, 238), g.lineTo(72, 200), g.lineTo(104, 236), g.stroke(); }],
    shutter: [300, 250, (g, w, h) => { ground(g, w, h, '#7d8084'), (g.fillStyle = '#6f7276'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); ground(g, w, 26, '#3b4240'); for (const [x, y, r] of [[60, 120, 40], [110, 104, 44], [160, 124, 42], [204, 108, 34]]) (g.fillStyle = '#322d48'), g.beginPath(), g.arc(x, y, r + 7, 0, 7), g.fill(), (g.fillStyle = '#8f7fc0'), g.beginPath(), g.arc(x, y, r - 7, 0, 7), g.fill(); (g.strokeStyle = '#e8e8ea'), (g.lineWidth = 6), g.beginPath(), g.moveTo(24, 226); for (let k = 1; k < 13; k++) g.lineTo(24 + k * 20, k % 2 ? 188 : 228); g.stroke(); }],
    town: [410, 43, (g, w, h) => { ground(g, w, h, '#2a1512'), says(g, 'SNEAKERS TOWN', w / 2, 23, w * 0.9, 'slab', 36, '#f0643a'); }], kosk: plate(300, 58, '#3a3a38', [['αφοί κοσκινά', 0.5, 'round', 34, '#b9b3a4']]),
  },
  glows: [['P', 4, 1.5, 3, 2.2, 1.9, 1.7], ['P', 17.7, 1.5, 3, 2.2, 1.9, 1.9]],
};

// ---- the pale corner over Cosmos
const PALE = 0xe6e2d6, TEAL = 0x1c9c92, G3 = GF, H3 = FH, porch = entrance('S', 1.4, 3.1, 3.2, { wood: 0x3a3d3e, glass: 0.1, light: 0.8, jamb: 0xd8d2c2 });
const cosmos = {
  name: 'tsimiski-mela-foka-n cosmos', at: AT, seed: 21301, levels: 7, gf: G3, fh: H3, back: 0, first: 1, paint: PALE, slab: [0.32, 0xeeebe1], flats: { rail: 'bars', iron: 0x6e6c66, cloth: false },
  ring: ring([695.7, 353.1, 1], [690.3, 360.6, 1], [683.9, 362.1, 1], [663.42, 346.34, 0], [672, 336.2, 0]), frames: { E: { wall: 0 }, C: { wall: 1 }, P: { wall: 2, from: [0, 0], to: [19.3, 0] }, S: { wall: 2, from: [19.3, 0], to: [25.84, 0] } },
  storeys: { 0: [[0.8, 'blind'], [8.6, 'flats'], [9.24, 'blind']], 1: [[6.57, 'blind']], 2: [[1.2, 'blind', { tint: 0xb9a48f }], [8.4, 'flats', SOFT], [13, 'blind', { tint: PINK }], [18.9, 'flats', SOFT], [19.3, 'blind', { tint: 0xb9a48f }], [19.8, 'blind'], [23.2, 'flats'], [25.84, 'blind']] },
  plain: [...pink.plain, ['S', 0, null, -0.8, G3, 0, 0xddd8ca], ['C', 0, null, -0.8, G3, 0, 0xddd8ca], ['E', 0, null, -0.8, G3, 0, 0xddd8ca]],
  panes: [
    ...pink.panes, ...porch.panes, ['S', 4.5, 6.2, 0.7, 3, 0.05, BIG, CLOTHES, 2], ['C', 0.4, 3.1, 0.1, 3, 0.05, BIG, CLOTHES, 2], ['C', 3.8, 6.2, 0.5, 3, 0.05, BIG, SMALL, 2], ['E', 0.4, 3.2, 0.5, 3, 0.05, BIG, SMALL, 2], ['E', 4.4, 8.4, 0.6, 3, 0.05, BIG, SMALL, 3],
    ...up(5, (k) => [['S', 4.4, 6], ['C', 0.7, 2.2], ['C', 4.2, 5.7]].map(([f, a, z]) => [f, a, z, G3 + H3 * k + 0.95, G3 + H3 * k + 2.45, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [...pink.boxes, ...porch.boxes, ['S', 6.25, 6.54, -0.8, 3.1, 0, 0.12, 0xa8a294], ['C', 3.2, 3.7, -0.8, 3.1, 0, 0.12, 0xa8a294], ['S', 4.3, 6.5, -0.8, 0.6, 0, 0.12, 0xb5a99a]],
  sweeps: [{ path: [['S', 3.2], ['S'], ['C'], ['E', 9.2]], profile: [[0, 4.7], [1.1, 4.7], [1.1, 5.1], [0, 5.1]], col: 0xe9e5d9 }, { path: [['S', 3.2], ['S'], ['C'], ['E', 9.2]], profile: [[0.75, 5.1], [1.05, 5.1], [1.05, 5.5], [0.75, 5.5]], col: 0x6d8450 }, { path: [['S', 0], ['S'], ['C'], ['E']], profile: [[0, G3 + 5 * H3 - 0.25], [1.1, G3 + 5 * H3 - 0.25], [1.1, G3 + 5 * H3 + 0.5], [0, G3 + 5 * H3 + 0.5]], col: 0xeeebe1 }],
  rails: pink.rails,
  cloths: [['S', 3.3, 6.5, 4.6, 1.5, 1.1, TEAL], ['C', 0.1, 3.4, 4.6, 1.5, 1.1, TEAL], ['C', 3.5, 6.5, 4.6, 1.5, 1.1, 0x77706c], ['E', 0.1, 3.4, 4.6, 1.5, 1.1, 0x77706c]],
  boards: [...pink.boards, ['S', 3.5, 6.3, 3.7, 4.4, 0, 'cosmos', 0, 'cloth'], ['C', 0.4, 3.1, 3.7, 4.4, 0, 'cosmos', 0, 'cloth'], ['C', 3.7, 6.4, 3.7, 4.4, 0, 'rin', 0, 'cloth'], ['E', 0.4, 3.1, 3.7, 4.4, 0, 'rin', 0, 'cloth'], ['S', 3.8, 4.15, 1.3, 2.4, 0.06, 'red']],
  pictures: {
    ...pink.pictures, cosmos: plate(260, 84, '#1c9c92', [['Cosmos', 0.52, 'round', 58, '#cfeee8']]), red: [20, 60, (g, w, h) => ground(g, w, h, '#c8392f')],
    rin: [260, 84, (g, w, h) => { ground(g, w, h, '#77706c'), (g.fillStyle = '#5b5551'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 7, h); says(g, 'RinTinTin', w / 2, h / 2, w * 0.86, 'slab', 48, '#f2efe9'); }],
  },
  glows: [...pink.glows, ['S', 5.4, 1.5, 2.6, 2.2, 1.9, 1.6], ['C', 1.8, 1.5, 3, 2.2, 1.9, 1.7], ['C', 5, 1.5, 2.6, 2.2, 1.9, 1.7]],
};

// ---- the cream corner over Conti
const CREAM = 0xe3cfae, LINE = 0xeadabb, G4 = 5, H4 = 3.35, gate = entrance('S', 3.3, 5.4, 3.1, { wood: 0x9a5c30, glass: 0.15, light: 0.5, jamb: 0xe0d2b8 });
const conti = {
  name: 'tsimiski-mela-foka-n conti', at: AT, seed: 21302, levels: 7, gf: G4, fh: H4, back: 1, first: 1, paint: CREAM, slab: [0.3, LINE], flats: { rail: 'bars', iron: 0x3c3a38, cloth: false },
  ring: ring([709.4, 374.7, 1], [712.8, 369.9, 0], [727.1, 381.2, 0], [720.2, 390.15, 1], [711.4, 383.3, 1]), frames: { N: { wall: 0 }, S: { wall: 3 }, C: { wall: 4 } },
  storeys: { 0: [[5.88, 'blind']], 3: [[0.6, 'blind'], [3.2, 'flats'], [5.2, 'blind'], [8.6, 'flats'], [11.17, 'blind']], 4: [[1, 'blind'], [7.8, 'flats'], [8.83, 'blind']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0xe0d2b8], ['C', 0, null, -0.8, G4, 0, 0xe0d2b8], ['N', 0, null, -0.8, G4, 0, 0xe0d2b8]],
  panes: [
    ...gate.panes, ['S', 5.7, 8, 1.45, 3.6, 0.17, BIG, CLOTHES, 2], ['S', 8.4, 10.6, 1.45, 3.6, 0.17, BIG, CLOTHES, 2], ['C', 4.4, 7.4, 1.2, 3.3, 0.05, BIG, CLOTHES, 2], ['C', 1.2, 3.4, 0.4, 3.1, 0.05, BIG, CLOTHES, 2], ['N', 1, 4.8, 0.6, 3.1, 0.05, BIG, SMALL, 3],
    ...up(5, (k) => [['S', 9.3, 10.5, G4 + H4 * k + 0.1, G4 + H4 * k + 2.5, 0.05, BIG, OFFICE, 2, k + 1], ['N', 1.9, 3.7, G4 + H4 * k + 0.9, G4 + H4 * k + 2.4, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [
    ...gate.boxes, ['S', 0, 3.15, -0.8, 4.3, 0, 0.12, 0x26272a], ['S', 0, 3.15, -0.8, 1.4, 0.12, 0.2, 0x1f2022], ['S', 5.5, 11.1, -0.8, 1.4, 0, 0.2, 0x232427], ['S', 5.5, 11.1, 3.6, 4.85, 0, 0.2, 0x28292c], ['S', 8, 8.4, 1.4, 3.6, 0, 0.18, 0x3f5b70], ['S', 5.5, 5.75, 1.4, 3.6, 0, 0.2, 0x28292c], ['S', 10.65, 11.1, 1.4, 3.6, 0, 0.2, 0xdedad0],
    ['C', 0.6, 8.8, 3.3, 4.3, 0, 0.25, 0xece8de], ['C', 4.2, 8.8, -0.8, 1.1, 0, 0.15, 0x3a2a28], ...up(5, (k) => [['S', 9, 10.8, G4 + H4 * k - 0.15, G4 + H4 * k + 0.05, 0, 0.6, LINE]]),
  ],
  sweeps: [{ path: [['C', 0], ['C'], ['S']], profile: [[0, G4 + 5 * H4 - 0.2], [1.1, G4 + 5 * H4 - 0.2], [1.1, G4 + 5 * H4 + 0.4], [0, G4 + 5 * H4 + 0.4]], col: LINE }],
  rails: up(5, (k) => [['S', 9, 10.8, G4 + H4 * k + 0.05, 0.95, 0.58, 'ornate', 0x3c3a38]]),
  boards: [['S', 7.3, 10.2, 3.75, 4.75, 0.24, 'conti', 0.6], ['S', 8.9, 10.7, 0.1, 0.6, 0.22, 'burton', 0.5], ['S', 0.1, 0.95, 1.5, 4.1, 0.14, 'surf'], ['S', 1.1, 2.95, 1.5, 4.1, 0.14, 'poster'], ['S', 0.2, 3, -0.1, 1.3, 0.22, 'tag'], ['C', 2, 8.2, 3.4, 4.2, 0.27, 'zero', 0.7]],
  pictures: {
    conti: [300, 100, (g, w, h) => { ground(g, w, h, '#3b3233'), (g.strokeStyle = '#d9d2cc'), (g.lineWidth = 2), g.strokeRect(5, 5, w - 10, h - 10); for (const x of [0.27, 0.74]) says(g, 'CONTI', w * x, 60, w * 0.42, 'didot', 36, '#efe6e8'), says(g, 'N', w * x, 24, 30, 'wide', 20, '#d9cfd2'); }],
    burton: plate(180, 48, '#232427', [['BURTON', 0.52, 'wide', 32, '#c4c6c8']]),
    surf: [80, 240, (g, w, h) => { ground(g, w, h, '#26272a'), says(g, '20', w / 2, 26, 60, 'fat', 42, '#d8d8d6'), says(g, 'surf', w / 2, 68, 64, 'round', 30, '#d8d8d6'), (g.fillStyle = '#c9c6be'); for (const x of [30, 54]) g.beginPath(), g.ellipse(x, 190, 10, 36, 0.25, 0, 7), g.fill(); }],
    poster: [180, 240, (g, w, h) => { ground(g, w, h, '#b9b6ae'); for (let k = 0; k < 14; k++) (g.fillStyle = ['#5a5c5e', '#8b8d8c', '#d9d8d2', '#77706a'][k % 4]), g.fillRect(8 + (k % 4) * 26, 10 + Math.floor(k / 4) * 46, 23, 40); ground(g, 0, 0), (g.fillStyle = '#26272a'), g.fillRect(114, 0, 66, h), (g.fillStyle = '#d6d5cf'); for (let k = 0; k < 7; k++) g.fillRect(122, 24 + k * 24, 26 + (k % 3) * 11, 9); (g.fillStyle = '#eceae4'), g.beginPath(), g.arc(72, 150, 26, 0, 7), g.fill(); }],
    tag: [280, 130, (g, w, h) => { ground(g, w, h, '#1f2022'), (g.strokeStyle = '#d2d3d2'), (g.lineWidth = 6), (g.lineJoin = 'round'); for (const [x, y] of [[52, 60], [112, 72], [170, 58], [228, 70]]) g.beginPath(), g.ellipse(x, y, 36, 44, (x % 7) / 9 - 0.3, 0.6, 6), g.stroke(), g.beginPath(), g.arc(x + 6, y, 13, 1, 5), g.stroke(); }],
    zero: plate(480, 62, '#ece8de', [['zero gravity', 0.5, 'round', 56, '#d8332c']]),
  },
  glows: [['S', 7, 1.7, 2.6, 2.2, 1.9, 1.8], ['S', 9.8, 1.7, 2.6, 2.2, 1.9, 1.8], ['C', 5.6, 1.6, 3, 2.2, 1.9, 1.6]],
};

// ---- the white flats over the toy shop
const WOOD = 0x7c4526, G5 = 4.7, stair = entrance('S', 6.7, 8.8, 2.8, { wood: 0xc9cac8, glass: 0.5, light: 0.6, jamb: 0x8c8a84 });
const toys = {
  name: 'tsimiski-mela-foka-n toys', at: AT, seed: 29406, levels: 8, gf: G5, fh: 3.1, back: 1, first: 1, paint: 0xe2e2e0, slab: [0.35, 0xeae9e5], flats: { rail: 'bars', iron: 0xa9a8a3, cloth: 0xe3d7bd, stripes: false },
  ring: ring([731.2, 398.7, 1], [720.2, 390.15, 0], [729.7, 377.6, 0], [741.1, 387.1, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[0.7, 'blind'], [6.3, 'flats'], [6.8, 'blind'], [13.2, 'flats'], [13.93, 'blind']] },
  plain: [['S', 0, null, -0.8, G5, 0, 0xa09e97]],
  panes: [...stair.panes, ['S', 0.7, 2.5, 0.7, 2.7, 0.14, BIG, SMALL, 1], ['S', 3.2, 4.5, 0.1, 2.5, 0.14, BIG, SMALL, 1], ['S', 4.9, 5.8, 0.4, 2.4, 0.14, BIG, SMALL, 1], ['S', 9.8, 12.9, 0.1, 3.1, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...stair.boxes, ['S', 0, 6.25, -0.8, 4.35, 0, 0.12, 0x46261b], ['S', 0, 0.35, -0.8, 4.35, 0.12, 0.2, 0xb9b1a2], ['S', 2.55, 3.15, -0.8, 2.6, 0.12, 0.42, WOOD], ['S', 4.5, 4.85, -0.8, 3, 0.12, 0.42, WOOD], ['S', 5.85, 6.2, -0.8, 2.5, 0.12, 0.42, WOOD], ['S', 2.4, 4.6, 2.5, 2.85, 0.12, 0.42, WOOD], ['S', 4.8, 6.2, 2.4, 2.75, 0.12, 0.42, WOOD],
    ['S', 9.2, 9.7, -0.8, 3.5, 0, 0.3, 0xcfc7b6], ['S', 13, 13.9, -0.8, 3.5, 0, 0.3, 0xcfc7b6], ['S', 9.1, 13.9, 3.45, 4.45, 0, 0.4, 0x1d1e20], ['S', 6.3, 9.1, 3, 4.4, 0, 0.12, 0x85837d], ['S', 0.4, 13.5, G5 + 21.7, G5 + 21.9, 0, 1.2, 0xeae9e5],
  ],
  boards: [['S', 1.4, 4.6, 3.05, 4, 0.14, 'lili', 0.6], ['S', 9.9, 13, 3.55, 4.35, 0.42, 'elite', 0.7], ['S', 0.08, 0.32, 1.6, 3, 0.22, 'red']],
  pictures: { lili: plate(330, 98, '#46261b', [['Λιλιπούπολη', 0.52, 'brush', 66, '#e6d43a']]), elite: plate(310, 80, '#1d1e20', [['elite strom', 0.5, 'plain', 54, '#c9cbcb']]), red: [20, 60, (g, w, h) => ground(g, w, h, '#c8392f')] },
  glows: [['S', 1.6, 1.6, 2.6, 2.2, 1.9, 1.7], ['S', 3.9, 1.6, 2.6, 2.2, 1.9, 1.7], ['S', 11, 1.6, 3, 2.2, 1.9, 1.8]],
};
export const PORTRAITS = { '23_28': { 8226: phone, 8225: outlet, 21301: cosmos, 21302: conti, 29406: toys } };
