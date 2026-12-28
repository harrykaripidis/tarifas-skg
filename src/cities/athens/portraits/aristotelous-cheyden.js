// Αριστοτέλους with Χέυδεν, at Πλατεία Βικτωρίας. Measured on Mapillary 121424153841989, 119237477235764, 1400808833702871, 692794992058945, 325220409704154 (April 2022)
// and 289369050110173, 1955400891473334, 275907261487214, 289190486937223 (June 2023).
// The map draws the party wall between 1888 and 1889 three metres too far north: the photo shows it at the drainpipe beside the photographer's shop, so both rings are mended here.
import { BIG, CAFE, CLOTHES, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-507, -1971];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const lattice = (g, x, y, w, h, col = 'rgba(150,155,160,.45)') => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1), g.beginPath(); for (let k = -h; k < w; k += 9) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 3; k < h; k += 8) g.fillRect(x, y + k, w, 2); };
const goods = (g, x, y, w, h, n, cols, s) => { const r = dice(s); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.fillRect(x + (w - 14) * r(), y + (h - 12) * r(), 7 + 9 * r(), 7 + 7 * r()); };
/** Loops and spikes that look sprayed and spell nothing. */
const spray = (g, x, y, w, h, fill, edge, s) => {
  const r = dice(s * 7919), n = 5, b = w / n; for (let k = 0; k < 4; k++) r(); (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + b * k, p = Array.from({ length: 7 }, (_, i) => [a + b * (i % 2 ? 0.75 + 0.5 * r() : 0.35 * r()), y + (h * (i + 0.6 * r())) / 6.6]);
    for (const [col, wide] of [[edge, b * 0.62], [fill, b * 0.4]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(...p[0]); for (let i = 1; i < 7; i += 2) g.quadraticCurveTo(...p[i], ...p[Math.min(i + 1, 6)]); g.stroke(); }
  }
};
const shutter = (col, dark, fill, edge, s) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark), spray(g, w * 0.08, h * 0.36, w * 0.84, h * 0.5, fill, edge, s); };
const blueShop = (g, w, h) => { ground(g, w, h, '#10141c'), slats(g, w * 0.55, h * 0.12, w * 0.4, h * 0.84, '#1c2c4a', '#131f36'), (g.fillStyle = '#39424a'), g.fillRect(w * 0.08, h * 0.5, w * 0.4, h * 0.35), goods(g, w * 0.06, h * 0.08, w * 0.44, h * 0.3, 14, ['#5e4a28', '#46505a', '#57302a'], 5), lattice(g, 0, 0, w, h), (g.fillStyle = '#1b2f57'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.51, 0, 6, h); };
const dimShop = (g, w, h) => { ground(g, w, h, '#1a1c1d'), (g.fillStyle = '#4b5050'), g.fillRect(w * 0.12, h * 0.3, w * 0.5, h * 0.5), goods(g, w * 0.62, h * 0.25, w * 0.34, h * 0.6, 26, ['#7d6c52', '#8d9591', '#59656b'], 9), lattice(g, 0, 0, w, h); };
const upright = (word, back, ink, tag) => (g, w, h) => {
  ground(g, w, h, back); const a = tag ? h * 0.13 : 4, step = (h - 2 * a) / word.length;
  for (let k = 0; k < word.length; k++) says(g, word[k], w / 2, a + step * (k + 0.5), w * 0.8, 'plain', Math.min(step * 0.95, w * 0.6), ink);
  if (tag) for (const y of [0, h - a]) (g.fillStyle = '#d2521f'), g.fillRect(3, y + 4, w - 6, a - 8), says(g, 'film', w / 2, y + a / 2, w * 0.8, 'plain', a * 0.55, '#f7c51f');
};
const kodak = (g, w, h) => {
  ground(g, w, h, '#b9b6ae'), (g.strokeStyle = '#a0302a'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), (g.fillStyle = '#f3b51b'), g.fillRect(w * 0.12, h * 0.16, w * 0.76, h * 0.68);
  (g.fillStyle = '#c9251d'), g.fillRect(w * 0.15, h * 0.22, h * 0.56, h * 0.56), (g.strokeStyle = '#f3b51b'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.15 + h * 0.15, h * 0.22), g.lineTo(w * 0.15 + h * 0.15, h * 0.78), g.moveTo(w * 0.15 + h * 0.52, h * 0.24), g.lineTo(w * 0.15 + h * 0.18, h * 0.5), g.lineTo(w * 0.15 + h * 0.52, h * 0.76), g.stroke();
  says(g, 'PHOTO SERVICE', w * 0.62, h * 0.36, w * 0.46, 'plain', h * 0.2, '#3a2a18'), says(g, 'Kodak', w * 0.66, h * 0.64, w * 0.4, 'plain', h * 0.32, '#c9251d', 800);
};
const greens = (g, w, h) => { ground(g, w, h, '#191c18'), goods(g, 6, h * 0.08, w * 0.56, h * 0.42, 60, ['#8f9a86', '#b0a276', '#7a4a38', '#4d6a4e'], 3), (g.fillStyle = '#0e1010'), g.fillRect(w * 0.64, h * 0.1, w * 0.3, h * 0.9); for (let k = 0; k < 3; k++) (g.fillStyle = '#5b4a35'), g.fillRect(4, h * (0.56 + 0.14 * k), w * 0.58, h * 0.13), goods(g, 8, h * (0.565 + 0.14 * k), w * 0.55, h * 0.11, 26, ['#d98a24', '#c7372a', '#6f9a35', '#e0c23c'], 21 + k); };
const fridges = (g, w, h) => {
  ground(g, w, h, '#17191a'); for (const x of [0.12, 0.34]) { (g.fillStyle = '#c9d6d2'), g.fillRect(w * x, h * 0.12, w * 0.2, h * 0.8), (g.fillStyle = '#23332f'), g.fillRect(w * (x + 0.015), h * 0.15, w * 0.17, h * 0.74); for (let k = 0; k < 5; k++) goods(g, w * (x + 0.02), h * (0.17 + 0.145 * k), w * 0.16, h * 0.1, 14, ['#6fa35a', '#c8c3b0', '#b34434', '#5a86a8'], 31 + k); }
  (g.fillStyle = '#b9bdbb'), g.fillRect(w * 0.6, h * 0.06, w * 0.03, h * 0.94), g.fillRect(w * 0.8, h * 0.06, w * 0.03, h * 0.94);
  for (const x of [0, 0.88]) (g.fillStyle = '#b81f1c'), g.fillRect(w * x, 0, w * 0.11, h), says(g, 'Cola', w * (x + 0.055), h * 0.2, w * 0.1, 'brush', h * 0.09, '#f3e8e2'), goods(g, w * x + 2, h * 0.4, w * 0.09, h * 0.5, 7, ['#7a1412', '#e6d9d0'], 7);
};
const salon = (g, w, h) => { ground(g, w, h, '#c8c0b2'), (g.fillStyle = '#eef0ee'), g.beginPath(), g.ellipse(w / 2, h, w * 0.48, h * 0.94, 0, Math.PI, 0), g.fill(), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w / 2, h * 0.52, w * 0.68, 'plain', h * 0.25, '#2f8b98'), (g.fillStyle = '#4a9aa5'), g.fillRect(w * 0.3, h * 0.74, w * 0.4, 5); };
/** The writing is in Persian and too small to read: only strokes. */
const persian = (g, w, h) => { ground(g, w, h, '#a9ccd0'), (g.fillStyle = '#e8ece8'), g.fillRect(0, 0, w, h * 0.32), (g.strokeStyle = '#b5262a'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * (0.34 + 0.1 * k), h * 0.1), g.quadraticCurveTo(w * (0.36 + 0.1 * k), h * 0.3, w * (0.42 + 0.1 * k), h * 0.18); g.stroke(), (g.fillStyle = '#b5262a'), g.beginPath(), g.arc(w * 0.13, h * 0.2, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#5c8f96'), g.fillRect(w * 0.2, h * 0.45, w * 0.7, h * 0.18), (g.fillStyle = '#26356f'), g.fillRect(0, h * 0.76, w, h * 0.24), says(g, 'Photo', w * 0.25, h * 0.88, w * 0.3, 'plain', h * 0.16, '#e8ece8'); };
const strokes = (g, x, y, w, h, n, col, s) => { const r = dice(s); (g.fillStyle = col); for (let k = 0; k < n; k++) { let a = x; while (a < x + w - 6) { const b = Math.min(8 + 26 * r(), x + w - a); g.fillRect(a, y + (h * k) / n, b, (h / n) * 0.5), (a += b + 6); } } };
const books = (g, w, h) => { ground(g, w, h, '#b9b199'), (g.fillStyle = '#cfa72c'), g.fillRect(0, 0, w * 0.2, h), strokes(g, w * 0.24, h * 0.14, w * 0.7, h * 0.8, 3, '#4c5a62', 13); };

const STUCCO = 0xb5aa9b, SLAB = 0xb9b1a3, TEAL = 0x2f8474;
const ball = (u, o, col) => [[0.17, -0.1, 0.06], [0.2, 0.06, 0.16], [0.185, 0.16, 0.22], [0.15, 0.22, 0.27], [0.09, 0.27, 0.3]].map(([r, y0, y1]) => ['H', u, o, r, y0, y1, col]);
/** Shop windows and shutters bear fewer pixels than signs do: all pictures of a corner share 1.2 million. */
const less = (w, h, draw) => [Math.round(w * 0.62), Math.round(h * 0.62), (g) => { g.save(), g.scale(0.62, 0.62), draw(g, w, h), g.restore(); }];
const five = [0, 1, 2, 3, 4];
/** Two shuttered windows on each of the five storeys. */
const pairs = (f, gf, fh, list) => five.flatMap((k) => list.map(([a, z, n]) => [f, a, z, gf + fh * k + 0.02, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, n, k + 1]));
/** A stone balustrade: piers, hand rail, balusters. */
const balustrade = (f, a, z, y, o) => { const n = Math.round((z - a) / 3); return [[f, a, z, y - 0.3, y + 0.04, 0, o + 0.05, SLAB], [f, a, z, y + 0.88, y + 1, o - 0.16, o + 0.03, 0xcac3b6], ...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a - 0.25) * k) / n; return [f, u, u + 0.25, y + 0.04, y + 0.88, o - 0.15, o + 0.02, 0xcac3b6]; })]; };

const video = {
  name: 'aristotelous-cheyden video', at: AT, seed: 1888, levels: 6, gf: 4.5, fh: 3.3, back: 0, first: 1, style: 0, paint: STUCCO, slab: [0.2, SLAB], worn: 0.35,
  flats: { rail: 'bars', iron: 0xa9a69c, cloth: false },
  ring: [[-6, -7.5, 1], [-24.2, -10.9, 0], [-21.5, -25.3, 2], [-17.9, -24.7, 2], [-17.4, -27.5, 2], [-13.4, -26.6, 0], [-2.69, -24.47, 1]],
  frames: { H: { wall: 0 }, A: { wall: 6 } },
  storeys: { 0: [[0.9, 'blind'], [9, 'flats'], [14.4, 'blind'], [18.51, 'flats']], 6: [[4.8, 'flats'], [9.8, 'blind'], [16.4, 'flats'], [17.29, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.5, 0, 0xa89f91], ['A', 0, null, -0.8, 4.5, 0, 0xa19a90]],
  panes: [...pairs('H', 4.5, 3.3, [[9.6, 11.7, 1], [11.9, 14, 1]]), ...pairs('A', 4.5, 3.3, [[5.2, 7.2, 1], [7.4, 9.4, 1]]), ['A', 8.8, 10.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...balustrade('H', 0.9, 18.51, 4.5, 1.5), ...balustrade('A', 0, 16.6, 4.5, 1.5),
    ['H', 0.9, 1.5, -0.8, 4.2, 0, 0.08, 0x9a958c], ['A', 8.05, 8.6, -0.8, 4.2, 0, 0.1, 0xb7b4ad], ['A', 10.85, 11.3, -0.8, 4.2, 0, 0.1, 0x8a8781], ['A', 13.95, 14.4, -0.8, 4.2, 0, 0.1, 0x9a958c],
    ['H', 11, 18.51, -0.8, 0.35, 0, 0.1, 0xa8a49b], ['A', 0, 8, -0.8, 0.3, 0, 0.1, 0xa8a49b],
    ['H', 6.3, 7.1, 3.4, 3.95, 0, 0.35, 0xd2d0c8], ['H', 7.6, 8.4, 3.4, 3.95, 0, 0.35, 0xd2d0c8], ['H', 14.05, 14.95, 3.15, 3.75, 0, 0.35, 0xd2d0c8], ['A', 4.3, 5.1, 3.4, 3.95, 0, 0.35, 0xc6c4bc],
    ['H', 0.7, 18.51, 21, 21.25, 0, 1.6, SLAB], ['A', 0, 16.6, 21, 21.25, 0, 1.6, SLAB],
  ],
  rails: [['H', 0.9, 18.5, 4.54, 0.86, 1.43, 'bars', 0xcac3b6], ['A', 0, 16.6, 4.54, 0.86, 1.43, 'bars', 0xcac3b6], ['A', 1.5, 16.8, -0.1, 0.95, 2.3, 'bars', 0x35332f]],
  cloths: [['H', 14.8, 18.3, 11, 1.7, 1.9, TEAL], ['A', 0.3, 4.6, 11, 1.7, 1.9, TEAL], ['A', 2.8, 9.8, 7.5, 1.6, 0.7, 0xbdb8aa], ['H', 1.2, 8.7, 11, 1.5, 0.6, 0xcfc9bb], ['H', 4.2, 7.1, 3.35, 1.4, 0.5, 0xb5aa93], ['H', 7.2, 11.2, 3.35, 1.9, 0.95, 0x7da03c], ['A', 11.2, 14.1, 2.95, 0.9, 0.3, 0x5a5a56]],
  boards: [
    ['H', 1.6, 3.95, 2.65, 3.6, 0.08, 'ach_salon', 0.1], ['H', 1.65, 3.9, 0.05, 2.6, 0.06, 'ach_shutA'], ['H', 4.4, 7.05, 0, 2.7, 0.06, 'ach_greens', 0.35], ['H', 7.2, 10.95, 0, 2.7, 0.06, 'ach_fridges', 0.4],
    ['H', 11.1, 13.95, 2.65, 3.75, 0.14, 'ach_video', 0.3], ['H', 11.2, 13.9, 0.35, 2.6, 0.06, 'ach_blue', 0.1], ['H', 14, 14.65, 0.1, 3.1, 0.13, 'ach_photos', 0.1], ['H', 15.1, 18.35, 2.5, 3.5, 0.14, 'ach_kodak', 0.5], ['H', 14.7, 17.4, 0.35, 2.45, 0.06, 'ach_blue', 0.1], ['H', 17.5, 18.15, 0.1, 2.5, 0.13, 'ach_batteries', 0.1],
    ['A', 0.55, 1.2, 0.1, 2.5, 0.13, 'ach_batteries', 0.1], ['A', 0.7, 4.1, 2.55, 3.5, 0.14, 'ach_kodak', 0.5], ['A', 1.3, 4.8, 0.3, 2.5, 0.06, 'ach_blue', 0.1], ['A', 4.85, 5.45, 0.1, 2.65, 0.13, 'ach_photos', 0.1], ['A', 5.2, 8, 2.7, 3.75, 0.14, 'ach_video', 0.3], ['A', 5.5, 8, 0.3, 2.6, 0.06, 'ach_blue', 0.1],
    ['A', 11.05, 13.95, 3, 3.8, 0.1, 'ach_books'], ['A', 11.35, 13.9, 0.1, 2.7, 0.06, 'ach_dim', 0.06], ['A', 14.35, 16.6, 2.85, 3.95, 0.1, 'ach_persian', 0.2], ['A', 14.45, 16.5, 0.05, 2.7, 0.06, 'ach_shutB'], ['A', 16.62, 17.1, 0.1, 2.7, 0.09, 'ach_black'],
  ],
  pictures: {
    ach_salon: [220, 90, salon], ach_shutA: less(220, 250, shutter('#a79a78', '#7c7360', '#57a9b4', '#d8b43c', 11)), ach_shutB: less(210, 260, shutter('#a5a39c', '#807e78', '#d9d9d6', '#26282c', 17)), ach_greens: less(270, 270, greens), ach_fridges: less(370, 266, fridges), ach_blue: less(270, 220, blueShop), ach_dim: less(220, 220, dimShop), ach_kodak: [320, 98, kodak], ach_persian: [225, 110, persian], ach_books: [260, 72, books],
    ach_video: plate(290, 108, '#d5d3cb', [['VIDEO CLUB', 0.36, 'slab', 54, '#b3242c'], ['DVD & VIDEO', 0.75, 'plain', 22, '#33508c']]),
    ach_photos: [65, 300, upright('ΦΩΤΟΓΡΑΦΙΚΑ', '#e9a11d', '#a8431c', true)], ach_batteries: [65, 240, upright('ΜΠΑΤΑΡΙΕΣ', '#e9a11d', '#2b3f78', true)], ach_black: [48, 250, upright('ΦΩΤΟΓΡΑΦΙΕΣ', '#17181a', '#d6d6d2')],
  },
  street: [['clear', 'H', 16.6, 2.2, 1.5, 'tree'], ['clear', 'A', 12.8, 2, 1.5, 'tree'], ['mulberry', 'H', 7.1, 2, 0.9], ['mulberry', 'H', 12.7, 2.1, 1.1], ['mulberry', 'A', 4.3, 1.5, 0.9], ['mulberry', 'A', 10.4, 1.5, 1], ['mulberry', 'A', 15.1, 1.6, 0.9]],
  // the kerb of Χέυδεν has low stone balls, which no bollard of the game resembles
  rounds: [8.6, 10.4, 14.4, 16.2, 17.8].flatMap((u) => ball(u, 2.7, 0x94683c)),
  glows: [['H', 9, 1.2, 3, 2.4, 1.7, 1.2]],
};

const optician = (g, w, h) => { ground(g, w, h, '#dcd8cd'); says(g, 'ΟΠΤΙΚΑ', w * 0.52, h * 0.52, w * 0.5, 'slab', h * 0.62, '#8d7a4e'); };
const mantz = (g, w, h) => { ground(g, w, h, '#cfc7b8'); says(g, 'Μ Α Ν Τ Ζ Ο Υ Ρ Α Τ Ο Σ', w * 0.45 + 2, h * 0.53 + 2, w * 0.78, 'plain', h * 0.52, '#6f6048', 800), says(g, 'Μ Α Ν Τ Ζ Ο Υ Ρ Α Τ Ο Σ', w * 0.45, h * 0.53, w * 0.78, 'plain', h * 0.52, '#b0955f', 800); };
const netted = (panel) => (g, w, h) => { ground(g, w, h, '#2b302f'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59645f'), f.addColorStop(1, '#262b2b'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10), goods(g, 10, h * 0.6, w - 20, h * 0.3, 18, ['#5c605b', '#4a4c47', '#6e7069'], 41); if (panel) (g.fillStyle = '#d5d8d2'), g.fillRect(5, 5, w - 10, h * 0.33), goods(g, w * 0.3, h * 0.07, w * 0.4, h * 0.2, 9, ['#59665f', '#8fa39a'], 43); lattice(g, 0, 0, w, h, 'rgba(190,192,186,.4)'); };
const phones = (g, w, h) => {
  ground(g, w, h, '#d6d2c9'); goods(g, 0, h * 0.2, w * 0.2, h * 0.76, 30, ['#a8544c', '#c4c0b6', '#b98c58', '#76809a'], 51), goods(g, w * 0.8, h * 0.2, w * 0.2, h * 0.76, 30, ['#a8544c', '#c4c0b6', '#b98c58'], 52);
  (g.fillStyle = '#e07a1e'), g.fillRect(w * 0.2, 0, w * 0.6, h * 0.2), says(g, 'PHOTOCOPY - FAX', w * 0.5, h * 0.07, w * 0.52, 'plain', h * 0.05, '#fff3dc'), strokes(g, w * 0.26, h * 0.12, w * 0.48, h * 0.05, 1, '#5d3412', 53);
  (g.fillStyle = '#1b1c1e'), g.fillRect(w * 0.24, h * 0.24, w * 0.52, h * 0.76), goods(g, w * 0.26, h * 0.46, w * 0.48, h * 0.4, 34, ['#6e2f2a', '#34485c', '#75716a'], 54), (g.fillStyle = '#eeeae2'), g.fillRect(w * 0.3, h * 0.27, w * 0.4, h * 0.13), (g.fillStyle = '#e2621b'), g.beginPath(), g.ellipse(w * 0.5, h * 0.335, w * 0.14, h * 0.055, 0, 0, 7), g.fill(), says(g, 'ria', w * 0.5, h * 0.33, w * 0.2, 'plain', h * 0.07, '#fff');
};
const plaza = (g, w, h) => { ground(g, w, h, '#2a221b'), (g.fillStyle = '#4b3a22'), g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.52), says(g, 'PLAZA', w * 0.5, h * 0.2, w * 0.6, 'slab', h * 0.2, '#e0b444'), says(g, 'VICTORIA', w * 0.5, h * 0.43, w * 0.7, 'slab', h * 0.2, '#e0b444'), (g.fillStyle = '#d98b22'), g.beginPath(), g.arc(w * 0.2, h * 0.8, h * 0.13, 0, 7), g.fill(), strokes(g, w * 0.36, h * 0.7, w * 0.54, h * 0.24, 2, '#d8a63e', 61); };
const chemist = (g, w, h) => { ground(g, w, h, '#4c4e50'), (g.fillStyle = '#cfd1cf'), g.fillRect(w * 0.47, h * 0.12, w * 0.06, h * 0.3), g.fillRect(w * 0.42, h * 0.22, w * 0.16, h * 0.1), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.68, w * 0.86, 'plain', h * 0.3, '#d3d5d3'); };
const redPier = (g, w, h) => { ground(g, w, h, '#9a4038'); for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#c9a19a' : '#5c211d'), g.beginPath(), g.ellipse(w / 2, h * (0.1 + 0.13 * k), w * 0.34, h * 0.035, 0, 0, 7), g.fill(); };
const cross = (g, w, h) => { ground(g, w, h, '#2b6b4c'), (g.fillStyle = '#8fbf9c'), g.fillRect(w * 0.38, h * 0.1, w * 0.24, h * 0.8), g.fillRect(w * 0.12, h * 0.38, w * 0.76, h * 0.24); };

const PINK = 0xc4a993, MARBLE = 0xcdc8bd;
const optics = {
  name: 'aristotelous-cheyden optics', at: AT, seed: 25265, levels: 6, gf: 4.7, fh: 3.3, back: 0, first: 1, style: 0, paint: PINK, slab: [0.2, 0xaaa296], worn: 0.35,
  flats: { rail: 'bars', iron: 0x9da2a0, cloth: false },
  ring: [[-26.3, 1.2, 1], [-10.2, 4.3, 1], [-14.5, 35.2, 0], [-27.5, 32.6, 0], [-32.8, 31.1, 2], [-28.8, 13.3, 0]],
  frames: { H: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[2, 'blind'], [11.4, 'flats'], [16.4, 'blind']], 1: [[4, 'flats'], [14.3, 'flats'], [24.6, 'flats'], [31.2, 'blind']] },
  plain: [['H', 0, 9.1, -0.8, 4.7, 0, MARBLE], ['H', 9.1, null, -0.8, 4.7, 0, 0xa58c74], ['A', 0, 25.6, -0.8, 4.7, 0, 0x8f887c], ['A', 25.6, null, -0.8, 4.7, 0, 0xd6d2c7]],
  panes: [
    ...pairs('H', 4.7, 3.3, [[0.15, 1.8, 1], [11.6, 13.4, 1]]), ...pairs('A', 4.7, 3.3, [[25.4, 27.6, 1], [28.2, 30.4, 1]]),
    ['A', 1, 3.9, 0.1, 2.9, 0.05, BIG, SMALL], ['A', 4.6, 7, 0.1, 2.9, 0.05, BIG, CAFE], ['A', 12.8, 14.3, 0, 2.7, 0.05, DOOR], ['A', 18.4, 21.8, 0.1, 2.8, 0.05, BIG, PHARMACY, 2], ['A', 22.8, 25.5, 0.1, 2.5, 0.05, BIG, CAFE],
    ['A', 26.5, 27.7, 0.4, 3.3, 0.05, SHOP, SMALL], ['A', 28.2, 29.2, 0, 2.7, 0.05, DOOR], ['A', 29.7, 30.9, 0.4, 3.3, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['H', -0.2, 6.35, 3.3, 4.15, 0, 0.8, 0xcfc7b8], ['A', 26.1, 31.35, 3.7, 4.55, 0, 0.7, 0xdcd8cd], ['H', 9.1, 11.6, 3.85, 4.6, 0, 1.2, 0xdedad0],
    ['H', 2.7, 3.9, 2.6, 3.2, 0, 0.5, 0xc9c8c0], ['H', 11.7, 12.4, 2.7, 3.2, 0, 0.4, 0xd2d0c8], ['H', 15, 15.35, -0.8, 4.7, 0, 0.15, 0xb8ac9b],
    ['A', 28, 28.2, -0.2, 3, 0, 0.18, 0xeceae3], ['A', 29.2, 29.4, -0.2, 3, 0, 0.18, 0xeceae3], ['A', 27.9, 29.5, 2.85, 3.1, 0, 0.22, 0xeceae3], ['A', 11, 12.6, -0.8, 4.4, 0, 0.08, 0xa89478],
    ...five.flatMap((k) => [['H', 0.1, 1.9, 4.6 + 3.3 * k, 4.78 + 3.3 * k, 0, 0.35, 0xaaa296], ['H', 11.55, 13.45, 4.6 + 3.3 * k, 4.78 + 3.3 * k, 0, 0.35, 0xaaa296], ['A', 25.3, 30.5, 4.6 + 3.3 * k, 4.78 + 3.3 * k, 0, 0.45, 0xaaa296]]),
    ['H', 0, 13.6, 21.2, 21.42, 0, 1.4, 0xb3aa9d], ['A', 4, 31.2, 21.2, 21.42, 0, 1.4, 0xb3aa9d],
  ],
  rails: [...five.flatMap((k) => [['H', 0.1, 1.9, 4.78 + 3.3 * k, 0.9, 0.32, 'bars', 0x9da2a0], ['H', 11.55, 13.45, 4.78 + 3.3 * k, 0.9, 0.32, 'bars', 0x9da2a0], ['A', 25.3, 30.5, 4.78 + 3.3 * k, 0.9, 0.42, 'bars', 0x9da2a0]]), ['A', 22, 30.6, -0.1, 0.95, 2.3, 'bars', 0x35332f]],
  cloths: [['A', 18, 22.1, 4.4, 1.6, 1.5, 0x4c4e50], ['A', 14.5, 17.7, 3.6, 1.5, 0.7, 0xbdb5a4], ['A', 22.5, 25.7, 4.5, 1, 0.5, 0x8b8880], ['H', 2.2, 8.6, 17.8, 1.7, 0.7, 0xc9c6ba]],
  boards: [
    ['H', -0.15, 6.3, 3.33, 4.12, 0.83, 'ach_mantz', 0.08], ['H', 0.8, 3.6, 0.3, 3.2, 0.06, 'ach_net', 0.08], ['H', 4.1, 6.3, 0.3, 3.2, 0.06, 'ach_netB', 0.08], ['H', 6.7, 9, 0, 3.6, 0.06, 'ach_shutC'], ['H', 9.2, 11.6, 0, 3.8, 0.06, 'ach_phones', 0.35],
    ['H', 12, 14.95, 2.1, 2.45, 0.1, 'ach_parking', 0.15], ['H', 13, 13.75, 2.65, 3.35, 0.05, 'ach_seventeen'], ['H', 12.1, 14, 0, 2.08, 0.06, 'ach_shutD'], ['H', 14.1, 14.85, 0, 2.05, 0.06, 'ach_greyDoor'],
    ['A', 26.15, 31.3, 3.73, 4.52, 0.73, 'ach_optician', 0.15], ['A', 25.6, 26.15, 0, 3.6, 0.1, 'ach_redPier'], ['A', 22.05, 22.7, 0, 2.8, 0.1, 'ach_redPier'], ['A', 22.8, 25.5, 2.55, 3.95, 0.1, 'ach_plaza', 0.25], ['A', 18, 22.1, 3, 4.3, 0, 'ach_chemist', 0.1, 'cloth'],
    ['A', 14.7, 17.4, 0, 2.7, 0.06, 'ach_shutE'], ['A', 7.7, 10.8, 0, 2.8, 0.06, 'ach_shutB2'], ['A', 16.4, 17.5, 4.8, 5.9, 1.62, 'ach_cross', 0.7],
  ],
  pictures: {
    ach_mantz: [600, 74, mantz], ach_net: less(240, 249, netted(false)), ach_netB: less(200, 264, netted(true)), ach_shutC: less(200, 313, shutter('#77756f', '#55534e', '#8f2c48', '#a9b23c', 23)), ach_shutD: less(190, 208, shutter('#b9b6ad', '#8f8c84', '#c4702e', '#1f2a24', 29)), ach_shutE: less(160, 160, (g, w, h) => slats(g, 0, 0, w, h, '#7f8a84', '#5e6863')), ach_shutB2: less(230, 208, shutter('#8f8d86', '#6d6b65', '#a9aaa6', '#2a2c2f', 37)),
    ach_phones: less(230, 364, phones), ach_parking: plate(290, 34, '#d8d4ca', [['PARKING', 0.54, 'plain', 27, '#b3242c']]), ach_seventeen: plate(75, 70, '#a58c74', [['17', 0.52, 'plain', 64, '#c9a227']]), ach_greyDoor: [60, 160, (g, w, h) => { ground(g, w, h, '#7d766b'), goods(g, 6, 20, w - 12, 60, 6, ['#d5d2c8', '#5d3f6e'], 71); }],
    ach_optician: [500, 77, optician], ach_redPier: less(55, 280, redPier), ach_plaza: [270, 140, plaza], ach_chemist: [410, 130, chemist], ach_cross: [80, 80, cross],
  },
  street: [['clear', 'H', 0, 3, 1.5, 'tree'], ['clear', 'H', 7.5, 3, 1.5, 'tree'], ['clear', 'H', 15, 3, 1.5, 'tree'], ['mulberry', 'H', 2.8, 1.9, 0.6], ['mulberry', 'H', 10.7, 1.9, 1.1], ['mulberry', 'A', 13.8, 1.5, 1.1], ['mulberry', 'A', 27.1, 1.5, 0.55]],
  rounds: [1.6, 4.4, 7.2, 10].flatMap((u) => ball(u, 3.4, 0x9c7c3a)),
  glows: [['H', 10.4, 1.2, 2.6, 2, 1.8, 1.2], ['A', 20, 1.3, 3, 2.6, 1.9, 1.7]],
};

const kayak = (g, w, h) => { ground(g, w, h, '#4b4a48'); (g.strokeStyle = '#a8a69f'), (g.lineWidth = 3); for (const x of [0.12, 0.88]) g.beginPath(), g.moveTo(w * (x - 0.05), h * 0.25), g.lineTo(w * (x + 0.05), h * 0.7), g.moveTo(w * (x - 0.03), h * 0.72), g.quadraticCurveTo(w * x, h * 0.4, w * (x + 0.04), h * 0.3), g.stroke(); says(g, 'kayak', w * 0.5, h * 0.48, w * 0.44, 'plain', h * 0.7, '#2c2b2a', 800), (g.strokeStyle = '#d9d7cf'), (g.lineWidth = 2.5), g.strokeText('kayak', w * 0.5, h * 0.48, w * 0.44); };
const grocer = (g, w, h) => {
  ground(g, w, h, '#6f9a2c'), (g.fillStyle = '#e6e4d8'), g.fillRect(0, 0, w, h * 0.12), goods(g, w * 0.08, h * 0.015, w * 0.5, h * 0.08, 12, ['#c8472f', '#d9a43a', '#3f6fa0'], 81), says(g, 'ΧΕΥΔΕΝ 19', w * 0.8, h * 0.06, w * 0.3, 'plain', h * 0.055, '#3b5a2a');
  (g.fillStyle = '#151a14'), g.fillRect(w * 0.05, h * 0.16, w * 0.52, h * 0.8), g.fillRect(w * 0.63, h * 0.16, w * 0.32, h * 0.84), goods(g, w * 0.06, h * 0.18, w * 0.5, h * 0.4, 56, ['#7d775f', '#6b3428', '#3a565c', '#85692e'], 82), goods(g, w * 0.64, h * 0.2, w * 0.3, h * 0.6, 40, ['#7d775f', '#6b3428', '#3e5839'], 83), goods(g, w * 0.04, h * 0.66, w * 0.54, h * 0.28, 60, ['#dc8a22', '#cf3c2a', '#7da83a', '#e6c840'], 84);
};
const kayaks = {
  name: 'aristotelous-cheyden kayak', at: AT, seed: 1904, levels: 6, gf: 4.4, fh: 3.35, back: 0, first: 1, style: 0, paint: 0xc9b69c, slab: [0.2, 0xb8b0a2], worn: 0.3,
  flats: { rail: 'bars', iron: 0xb5b2a8, cloth: false },
  ring: [[-38.7, -1.3, 1], [-26.3, 1.2, 0], [-28.8, 13.3, 2], [-32.3, 12.6, 2], [-31.8, 10.1, 2], [-36.8, 9.1, 2], [-37.4, 12.3, 2], [-41.3, 11.5, 0]],
  frames: { H: { wall: 0 } }, storeys: { 0: [[2.8, 'blind'], [11.4, 'flats'], [12.65, 'blind']] },
  plain: [['H', 0, 6.3, -0.8, 4.4, 0, 0xb9a88c], ['H', 6.3, 11.9, -0.8, 4.4, 0, 0x4b4a48], ['H', 11.9, null, -0.8, 4.4, 0, 0x9a9790]],
  panes: [...pairs('H', 4.4, 3.35, [[0.6, 2.6, 1]]), ['H', 4.2, 6.1, 0, 2.6, 0.05, DOOR], ['H', 6.75, 8.95, 0.1, 2.95, 0.05, BIG, CLOTHES], ['H', 9.25, 11.35, 0.1, 2.95, 0.05, BIG, CLOTHES]],
  boxes: [['H', 0, 12.65, 4.12, 4.4, 0, 1.4, 0xb8b0a2], ['H', 6.35, 11.85, 3.02, 3.85, 0, 0.16, 0x4b4a48], ['H', 3.85, 4.1, -0.8, 2.8, 0, 0.1, 0xa8926f], ['H', 0, 0.5, -0.8, 4.1, 0, 0.12, 0xc9c3b7], ['H', 0, 12.65, 21.1, 21.35, 0, 1.3, 0xb8b0a2]],
  rails: [['H', 4, 6.2, -0.1, 1.5, 0.35, 'bars', 0x24221f]],
  cloths: [['H', 0.8, 3.6, 3.25, 0.7, 0.3, 0x2c6e4c]],
  boards: [['H', 6.4, 11.8, 3.05, 3.82, 0.19, 'kayak', 0.25], ['H', 0.85, 3.65, 0, 2.8, 0.06, 'ach_grocer', 0.35]],
  pictures: { kayak: [540, 77, kayak], ach_grocer: less(280, 280, grocer) },
  street: [['clear', 'H', -1.4, 3, 1.5, 'tree'], ['clear', 'H', 13.6, 2.8, 1.5, 'tree'], ['mulberry', 'H', 0.6, 1.9, 1.1], ['mulberry', 'H', 9.2, 1.9, 0.7]],
  glows: [['H', 9, 1.2, 3, 2.6, 1.9, 1.2], ['H', 2.2, 1.2, 2, 2, 1.8, 1.2]],
};

const louvres = (g, w, h) => { ground(g, w, h, '#e9e7df'); for (const x of [0.08, 0.53]) { (g.fillStyle = '#b9bab4'), g.fillRect(w * x, h * 0.03, w * 0.39, h * 0.94), (g.fillStyle = '#8f918c'); for (let y = h * 0.05; y < h * 0.95; y += 7) g.fillRect(w * x + 3, y, w * 0.39 - 6, 2.5); } };
const portal = (g, w, h) => {
  ground(g, w, h, '#e4e1d8'); const arch = (a, top) => { g.beginPath(), g.moveTo(w * a, h), g.lineTo(w * a, h * (top + 0.1)), g.quadraticCurveTo(w / 2, h * (top - 0.08), w * (1 - a), h * (top + 0.1)), g.lineTo(w * (1 - a), h), g.closePath(); };
  arch(0.12, 0.08), (g.fillStyle = '#c4c1b8'), g.fill(), arch(0.17, 0.12), (g.fillStyle = '#231814'), g.fill(), (g.strokeStyle = '#6a5548'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * 0.2, h * (0.24 + 0.13 * k)), g.lineTo(w * 0.8, h * (0.24 + 0.13 * k)); g.moveTo(w / 2, h * 0.12), g.lineTo(w / 2, h), g.moveTo(w * 0.34, h * 0.14), g.lineTo(w * 0.34, h * 0.6), g.moveTo(w * 0.66, h * 0.14), g.lineTo(w * 0.66, h * 0.6), g.stroke();
  (g.fillStyle = '#dfe3e6'), g.fillRect(w * 0.2, h * 0.52, w * 0.28, h * 0.08), (g.fillStyle = '#35548c'), g.fillRect(w * 0.2, h * 0.58, w * 0.28, h * 0.02);
};
const wreath = (g, w, h) => { ground(g, w, h, '#ecebe5'), (g.strokeStyle = '#7f98a8'), (g.lineWidth = 3), (g.setLineDash([4, 3])), g.beginPath(), g.arc(w / 2, h * 0.32, h * 0.22, -0.9, Math.PI + 0.9), g.stroke(), g.setLineDash([]), (g.fillStyle = '#2f5590'), g.fillRect(w * 0.36, h * 0.58, w * 0.28, h * 0.07), strokes(g, w * 0.08, h * 0.72, w * 0.84, h * 0.22, 2, '#8c969c', 91); };
const cellar = (g, w, h) => { ground(g, w, h, '#4a3a35'), (g.fillStyle = '#b9b3a8'); for (let k = 0; k < 9; k++) g.fillRect((w * k) / 8.2, 0, 2.5, h); for (let k = 0; k < 4; k++) g.fillRect(0, (h * k) / 3.1, w, 2.5); };
const WHITE = 0xe4e1d8;
const window2 = (u) => [['H', u - 0.25, u, 6.3, 9, 0, 0.1, WHITE], ['H', u + 1.1, u + 1.35, 6.3, 9, 0, 0.1, WHITE], ['H', u - 0.35, u + 1.45, 9, 9.35, 0, 0.25, WHITE], ['H', u - 0.35, u + 1.45, 6, 6.3, 0, 0.22, WHITE]];
const villa = {
  name: 'aristotelous-cheyden villa', at: AT, seed: 1887, levels: 2, gf: 5.9, fh: 4.4, back: 0, first: 9, style: 0, paint: 0xe6cf98, slab: [0.2, WHITE], worn: 0.12,
  ring: [[-24.2, -10.9, 1], [-35.8, -13.1, 2], [-33.3, -26.3, 2], [-21.7, -24.1, 0]],
  frames: { H: { wall: 0 } }, storeys: { 0: [[11.81, 'blind']], 1: [[13.43, 'blind']], 2: [[11.81, 'blind']] },
  plain: [['H', 0, null, -0.8, 2, 0, 0xd79c84], ['H', 0, null, 2, 5.9, 0, 0xe6cf98]],
  boxes: [
    ['H', 0, 4.7, 2, 2.2, 0, 0.12, WHITE], ['H', 7.3, 11.81, 2, 2.2, 0, 0.12, WHITE], ['H', 0, 11.81, -0.8, 0.35, 0, 0.08, 0xb5aca0], ['H', 4.6, 7.2, -0.8, 0.15, 0, 0.6, 0xd0cbc0],
    ['H', 4.6, 7.4, 4.35, 4.65, 0, 0.35, WHITE], ['H', 5.1, 6.9, 4.75, 5.4, 0, 0.05, 0xbf8660], ['H', 4.6, 7.4, 5.7, 5.95, 0, 0.9, WHITE], ['H', 4.75, 5, 5.2, 5.7, 0, 0.6, WHITE], ['H', 7, 7.25, 5.2, 5.7, 0, 0.6, WHITE],
    ...[2, 9].flatMap((u) => [['H', u - 0.45, u, 2.2, 5.3, 0, 0.1, WHITE], ['H', u + 1.1, u + 1.55, 2.2, 5.3, 0, 0.1, WHITE], ['H', u - 0.5, u + 1.6, 5.3, 5.6, 0, 0.22, WHITE]]), ['H', 1.3, 3.3, 2.5, 2.65, 0, 0.45, WHITE],
    ...window2(2.2), ...window2(5.45), ...window2(9),
    ['H', 0, 11.81, 9.6, 9.8, 0, 0.15, WHITE], ['H', 0, 11.81, 10.1, 10.35, 0, 0.75, 0xc79478], ...[0.3, 2, 3.8, 5.6, 7.4, 9.2, 11].map((u) => ['H', u, u + 0.2, 9.8, 10.1, 0, 0.5, WHITE]),
  ],
  rails: [['H', 4.65, 7.35, 5.95, 0.95, 0.85, 'ornate', 0xd6d3c9], ['H', 1.32, 3.28, 2.65, 0.85, 0.42, 'bars', 0xb9b8b0]],
  boards: [
    ['H', 2, 3.1, 2.7, 5.3, 0.05, 'ach_louvres'], ['H', 9, 10.1, 2.95, 5.3, 0.05, 'ach_louvres'], ['H', 2.2, 3.3, 6.3, 9, 0.05, 'ach_glass'], ['H', 5.45, 6.55, 6.3, 9, 0.05, 'ach_glass'], ['H', 9, 10.1, 6.3, 9, 0.05, 'ach_glass'],
    ['H', 4.7, 7.3, 0.15, 4.35, 0.12, 'ach_portal'], ['H', 8.5, 10.65, 2.22, 2.95, 0.14, 'ach_wreath'], ['H', 3.55, 4.45, 0, 1.8, 0.1, 'ach_smallDoor'], ['H', 8.8, 9.7, 0, 1.4, 0.1, 'ach_cream'], ['H', 1.6, 2.7, 0.7, 1.85, 0.05, 'ach_cellar'], ['H', 10.05, 11, 0.45, 1.3, 0.1, 'ach_cellar'],
  ],
  pictures: {
    ach_louvres: less(100, 236, louvres), ach_portal: less(240, 388, portal), ach_wreath: [215, 73, wreath], ach_cellar: [100, 95, cellar], ach_cream: [60, 90, (g, w, h) => { ground(g, w, h, '#d9d0ae'), (g.fillStyle = '#b5ab88'), g.fillRect(w / 2 - 1, 0, 3, h); }],
    ach_smallDoor: [80, 160, (g, w, h) => { ground(g, w, h, '#e6e4dd'), (g.fillStyle = '#22262a'), g.fillRect(w * 0.22, h * 0.14, w * 0.2, h * 0.3), g.fillRect(w * 0.58, h * 0.14, w * 0.2, h * 0.3), (g.strokeStyle = '#b9b7ae'), (g.lineWidth = 2), g.strokeRect(w * 0.15, h * 0.58, w * 0.7, h * 0.3); }],
    ach_glass: less(90, 220, (g, w, h) => { ground(g, w, h, '#e4e2da'); for (const x of [0.08, 0.54]) (g.fillStyle = '#56636a'), g.fillRect(w * x, h * 0.26, w * 0.38, h * 0.7), g.fillRect(w * x, h * 0.04, w * 0.38, h * 0.18), (g.fillStyle = '#9aa6a8'), g.fillRect(w * x, h * 0.3, w * 0.2, h * 0.6); }),
  },
  street: [['mulberry', 'H', 0.3, 1.9, 0.9], ['mulberry', 'H', 7.8, 1.9, 0.7], ['mulberry', 'H', 11.5, 1.9, 0.8]],
};

const lottery = plate(250, 96, '#c9c8c2', [['ΠΡΑΚΤΟΡΕΙΟ', 0.17, 'plain', 23, '#a8322f'], ['ΚΡΑΤΙΚΩΝ ΛΑΧΕΙΩΝ', 0.42, 'plain', 23, '#a8322f'], ['ΕΘΝΙΚΟ • ΛΑΪΚΟ', 0.68, 'plain', 23, '#2f4680']]);
const union = plate(112, 92, '#e8c21c', [['WU', 0.34, 'plain', 42, '#1c1c1c'], ['WESTERN', 0.68, 'plain', 16, '#1c1c1c'], ['UNION', 0.86, 'plain', 16, '#1c1c1c']]);
const change = (g, w, h) => { ground(g, w, h, '#232d5c'), (g.fillStyle = '#e4e4de'), g.fillRect(4, h * 0.14, w - 8, h * 0.6), says(g, 'CHANGE', w / 2, h * 0.21, w * 0.78, 'plain', 14, '#232d5c'), says(g, 'CAMBIO', w / 2, h * 0.34, w * 0.78, 'plain', 14, '#232d5c'), strokes(g, 9, h * 0.44, w - 18, h * 0.28, 3, '#232d5c', 95); };
const greenDoor = (g, w, h) => { ground(g, w, h, '#24241f'), goods(g, w * 0.05, h * 0.1, w * 0.6, h * 0.8, 60, ['#625f54', '#69392b', '#42545f', '#7c7359'], 97), (g.fillStyle = '#27924f'), g.fillRect(w * 0.7, h * 0.2, w * 0.28, h * 0.78), (g.fillStyle = '#9fd0ae'), g.fillRect(w * 0.77, h * 0.3, w * 0.14, h * 0.1); };
const boarded = (g, w, h) => { ground(g, w, h, '#a69d8b'), (g.fillStyle = '#3a3a36'), g.fillRect(0, 0, w, h * 0.3), lattice(g, 0, 0, w, h * 0.3), (g.fillStyle = '#c0b8a6'), g.fillRect(0, h * 0.52, w, 5), g.fillRect(w * 0.48, h * 0.3, 3, h * 0.7), (g.strokeStyle = '#b3342c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.62, h * 0.42), g.lineTo(w * 0.6, h * 0.8); for (let k = 0; k < 4; k++) g.moveTo(w * (0.62 + 0.09 * k), h * 0.7), g.quadraticCurveTo(w * (0.56 + 0.09 * k), h * 0.82, w * (0.68 + 0.09 * k), h * 0.78); g.stroke(); };
const loto = {
  name: 'aristotelous-cheyden loto', at: AT, seed: 1889, levels: 6, gf: 4.4, fh: 3.3, back: 0, first: 1, style: 0, paint: 0xb5a896, slab: [0.22, 0xb3aa9c], worn: 0.4,
  flats: { rail: 'bars', iron: 0xa7a49b, cloth: false },
  ring: [[0.6, -41.7, 1], [-2.69, -24.47, 0], [-13.4, -26.6, 0], [-12.9, -29.5, 0], [-20.6, -31, 2], [-19.2, -38.1, 2], [-21.4, -38.5, 2], [-20, -45.6, 0], [-12.5, -44.2, 2], [-13, -41.7, 2], [-8.9, -41, 2], [-8.4, -43.4, 0]],
  frames: { A: { wall: 0 } }, storeys: { 0: [[0.5, 'blind'], [7.5, 'flats'], [14.6, 'flats'], [17.54, 'blind']] },
  plain: [['A', 0, 15.5, -0.8, 4.4, 0, 0x9d9486], ['A', 15.5, null, -0.8, 4.4, 0, 0x9d7d70]],
  panes: [['A', 8, 9.4, 0, 2.6, 0.05, DOOR], ['A', 12.4, 14.5, 0.1, 2.5, 0.05, BIG, SMALL]],
  boxes: [
    ['A', 9.42, 9.75, -0.8, 4.1, 0, 0.12, 0x6f7078], ['A', 6.5, 6.8, -0.8, 4.1, 0, 0.12, 0x6f7078], ['A', 6.8, 9.4, 2.7, 2.95, 0, 0.7, 0xaea595], ['A', 14.55, 15.35, 3, 3.55, 0, 0.35, 0xd2d0c8], ['A', 15.45, 15.6, -0.8, 20.9, 0, 0.14, 0x9a9389],
    ['A', 16, 17.4, 0.75, 2.3, 0, 0.04, 0xc7bdb0], ['A', 16.12, 17.28, 0.85, 2.2, 0, 0.07, 0x6a4a40], ['A', 0, 15.4, 20.9, 21.12, 0, 1.4, 0xb3aa9c],
  ],
  rails: [['A', 8.6, 10.6, -0.1, 0.95, 2.3, 'bars', 0x35332f], ['A', 13.4, 17.4, -0.1, 0.95, 2.3, 'bars', 0x35332f]],
  cloths: [['A', 0.5, 5, 4.1, 1.6, 0.8, 0xa9a294], ['A', 11.9, 14.9, 2.75, 1, 0.25, 0x45484c]],
  boards: [['A', 1.4, 3.5, 0.1, 2.5, 0.06, 'shutF'], ['A', 4.3, 6.4, 0, 2.5, 0.06, 'ach_greenDoor', 0.15], ['A', 9.8, 12.05, 2.82, 3.75, 0.12, 'ach_lottery', 0.15], ['A', 9.85, 11.95, 0, 2.65, 0.06, 'ach_boarded'], ['A', 12.08, 13.2, 2.82, 3.74, 0.12, 'ach_union', 0.4], ['A', 13.23, 14.5, 2.82, 3.74, 0.12, 'ach_capital', 0.2], ['A', 12, 12.3, 0, 2.45, 0.1, 'ach_yellow'], ['A', 14.65, 15.15, 0.5, 2.45, 0.1, 'ach_change', 0.1]],
  pictures: { shutF: less(200, 228, shutter('#8d8b84', '#6b6963', '#8f9097', '#39406b', 47)), ach_greenDoor: less(210, 250, greenDoor), ach_lottery: lottery, ach_boarded: less(210, 265, boarded), ach_union: union, ach_capital: plate(127, 92, '#232d5c', [['CAPITAL', 0.5, 'plain', 24, '#d9dce4']]), ach_yellow: [32, 245, upright('WESTERNUNION', '#e8c21c', '#1c1c1c')], ach_change: [52, 195, change] },
  street: [['mulberry', 'A', 5.5, 1.5, 0.8], ['mulberry', 'A', 9.3, 1.5, 0.8], ['mulberry', 'A', 16.7, 1.5, 0.8]],
  glows: [['A', 13.4, 1.2, 2, 2, 1.7, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 1888: video, 25265: optics, 1904: kayaks, 1887: villa }, '15_18': { 1889: loto } };
