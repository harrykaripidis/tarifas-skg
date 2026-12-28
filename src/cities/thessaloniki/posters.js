// What hangs in the shelters of Thessaloniki in place of the three adverts that are about Athens, for LOOK.posters (src/world/ads.js). The words are those of talk.js.
import { COND, H, W, box, disc, put, shade, shape } from '../../world/posters.js';

const line = (g, color, wide, ...pts) => { g.strokeStyle = color, g.lineWidth = wide, g.beginPath(), pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), g.stroke(); };

/** The mountain across the gulf, on one of the days on which it is there. */
function olympus(g) {
  shade(g, [0, '#f7b267'], [0.3, '#f9d5a0'], [0.56, '#fbeacb'], [0.561, '#2f7391'], [0.76, '#174a66'], [1, '#123c55']);
  disc(g, 392, 300, 42, '#fff4d6');
  shape(g, '#a9bccb', [0, 442], [0, 392], [70, 366], [120, 372], [176, 322], [214, 330], [262, 268], [286, 280], [318, 262], [352, 306], [396, 332], [452, 378], [512, 398], [512, 442]);
  shape(g, '#7f9ab0', [0, 442], [0, 418], [96, 392], [168, 372], [232, 350], [300, 356], [372, 384], [440, 408], [512, 422], [512, 442]);
  // snow
  shape(g, '#ffffff', [176, 322], [214, 330], [262, 268], [286, 280], [318, 262], [352, 306], [396, 332], [360, 334], [336, 318], [322, 344], [300, 314], [282, 348], [262, 316], [240, 350], [216, 344], [196, 356]);
  // a bank of haze over the water, and the light on it
  g.fillStyle = 'rgba(253,240,214,.55)', g.fillRect(0, 418, W, 26);
  for (let i = 0; i < 12; i++) box(g, 392 - 52 + ((i * 37) % 60) + i * 0.5, 452 + i * 8.6, 60 - i * 1.4, 2.6, 'rgba(255,236,196,.5)', 1);
  // a small caique
  shape(g, '#0d2b3e', [96, 520], [190, 520], [178, 540], [110, 540]), box(g, 128, 502, 26, 18, '#f2ede0'), line(g, '#0d2b3e', 3, [122, 520], [122, 470]);
  put(g, 'ΟΛΥΜΠΟΣ', 256, 126, 116, '#17384c', { font: COND, weight: 800, wide: 448 });
  put(g, 'Δελτίο ορατότητας', 256, 176, 36, '#17384c', { weight: 600 });
  // the week: five days of haze, two on which it is there
  ['Δ', 'Τ', 'Τ', 'Π', 'Π', 'Σ', 'Κ'].forEach((d, i) => {
    const x = 55 + i * 67, y = 598, on = i === 3;
    box(g, x - 29, y - 36, 58, 78, on ? '#f2b23a' : 'rgba(255,255,255,.12)', 7);
    put(g, d, x, y - 12, 24, on ? '#17384c' : '#d6e3ea', { weight: 700 });
    if (on) shape(g, '#17384c', [x - 21, y + 30], [x - 4, y + 2], [x + 3, y + 10], [x + 8, y + 4], [x + 21, y + 30]);
    else for (const [k, w] of [[6, 34], [15, 40], [24, 30]]) box(g, x - w / 2, y + k - 2, w, 4, '#9db8c7', 2);
  });
  put(g, 'Σήμερα: φαίνεται', 256, 704, 48, '#ffffff', { weight: 800 });
  put(g, 'Για τους θεούς δεν δεσμευόμαστε.', 256, 750, 26, '#cfe0e9', { weight: 500 });
}

/** Χαλκιδική as it is, and the plots on what comes after the third. [longitude, latitude] */
const COAST = [[22.6, 40.8], [22.6, 40.52], [22.93, 40.52], [22.86, 40.42], [22.9, 40.36], [23.06, 40.31], [23.28, 40.24], [23.32, 40.19], [23.3, 40.09], [23.37, 40.03], [23.43, 39.98], [23.38, 39.96], [23.53, 39.94], [23.62, 39.91], [23.75, 39.92], [23.73, 39.97], [23.62, 39.99],
  [23.53, 40.02], [23.44, 40.1], [23.35, 40.19], [23.37, 40.25], [23.44, 40.27], [23.6, 40.23], [23.68, 40.21], [23.78, 40.09], [23.8, 40.04], [23.89, 39.98], [23.92, 39.95], [23.99, 39.94], [24, 40.02], [23.98, 40.09], [23.84, 40.17], [23.74, 40.23], [23.72, 40.33], [23.86, 40.34],
  [23.98, 40.32], [24.22, 40.21], [24.37, 40.12], [24.41, 40.16], [24.23, 40.3], [24.14, 40.36], [23.93, 40.38], [23.88, 40.41], [23.83, 40.51], [23.78, 40.59], [23.7, 40.66], [23.7, 40.8]];
const LEG = [[23.86, 40.52], [24.12, 40.49], [24.36, 40.41], [24.52, 40.33], [24.66, 40.29], [24.74, 40.33], [24.6, 40.43], [24.4, 40.53], [24.14, 40.6], [23.8, 40.61]];
function leg(g) {
  const at = ([lon, lat]) => [(lon - 22.86) * 262, 236 + (40.68 - lat) * 344], ring = (pts) => { g.beginPath(), pts.map(at).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), g.closePath(); };
  shade(g, [0, '#0e7f9b'], [1, '#0a5f7c']);
  for (let y = 250; y < 560; y += 22) for (let x = (y % 44) + 8; x < W; x += 66) g.strokeStyle = 'rgba(255,255,255,.13)', g.lineWidth = 2.5, g.beginPath(), g.arc(x, y, 9, 3.5, 5.9), g.stroke();
  g.lineJoin = 'round';
  g.save(), g.beginPath(), g.rect(0, 214, W, 340), g.clip();
  ring(COAST), g.strokeStyle = '#bfe6e4', g.lineWidth = 11, g.stroke(), g.fillStyle = '#efd9a0', g.fill(), g.strokeStyle = '#b98d43', g.lineWidth = 2.5, g.stroke();
  // the fourth, in plots
  ring(LEG), g.fillStyle = 'rgba(255,226,120,.38)', g.fill();
  g.save(), ring(LEG), g.clip();
  for (let k = -4; k < 16; k++) line(g, 'rgba(255,255,255,.75)', 2, [230 + k * 24, 200], [200 + k * 24, 480]);
  line(g, 'rgba(255,255,255,.75)', 2, at([23.86, 40.565]), at([24.4, 40.47]), at([24.72, 40.31])), g.restore();
  ring(LEG), g.setLineDash([12, 8]), g.strokeStyle = '#ffe27a', g.lineWidth = 5, g.stroke(), g.setLineDash([]);
  g.restore();
  [['1', 23.56, 39.99], ['2', 23.86, 40.09], ['3', 24.22, 40.27]].forEach(([n, a, b]) => { const [x, y] = at([a, b]); put(g, n, x, y + 11, 32, '#6d4c17', { font: COND, weight: 800 }); });
  // the sign on it
  const [px, py] = at([24.5, 40.43]);
  box(g, px - 3, py - 58, 6, 62, '#5d4322'), g.save(), g.translate(px, py - 72), g.rotate(-0.06), box(g, -66, -24, 132, 44, '#d3141c', 4), put(g, 'ΠΩΛΕΙΤΑΙ', 0, 9, 30, '#ffffff', { font: COND, weight: 800, wide: 118 }), g.restore();
  box(g, 0, 0, W, 214, '#ffd23c');
  put(g, 'ΤΟ ΤΕΤΑΡΤΟ', 256, 98, 78, '#12303c', { font: COND, weight: 800, wide: 450 });
  put(g, 'ΠΟΔΙ', 256, 180, 78, '#12303c', { font: COND, weight: 800 });
  box(g, 0, 554, W, H - 554, '#fff8e2');
  put(g, 'Οικόπεδα στη Χαλκιδική,', 256, 618, 40, '#12303c', { weight: 800 });
  put(g, 'εκεί που δεν ψάξατε', 256, 666, 40, '#12303c', { weight: 800 });
  put(g, 'Το ακριβές σημείο μετά την προκαταβολή.', 256, 734, 25, '#6b5a34', { weight: 600 });
}

/** A street from above, and how it is done. */
function school(g) {
  shade(g, [0, '#f7c51e'], [1, '#f2b50c']);
  put(g, 'ΣΧΟΛΗ', 256, 104, 88, '#15171a', { font: COND, weight: 800 });
  put(g, 'ΔΙΠΛΟΠΑΡΚΑΡΙΣΜΑΤΟΣ', 256, 178, 74, '#15171a', { font: COND, weight: 800, wide: 460 });
  box(g, 0, 214, W, 360, '#3b3e43'), box(g, 0, 214, W, 40, '#c9c5b9'), box(g, 0, 250, W, 8, '#8d8a80');
  for (let x = -30; x < W; x += 92) box(g, x, 536, 52, 7, '#e9e7df');
  const car = (x, y, color, roof = color) => {
    box(g, x + 4, y + 6, 142, 68, 'rgba(0,0,0,.35)', 16), box(g, x, y, 142, 66, color, 16);
    for (const [a, w] of [[34, 15], [96, 13]]) box(g, x + a, y + 7, w, 52, '#1c2a33', 6);
    box(g, x + 50, y + 8, 45, 50, roof, 7);
    box(g, x + 1, y + 6, 6, 14, '#d8342b', 2), box(g, x + 1, y + 46, 6, 14, '#d8342b', 2), box(g, x + 135, y + 6, 6, 14, '#fff3c4', 3), box(g, x + 135, y + 46, 6, 14, '#fff3c4', 3);
  };
  car(-52, 266, '#9aa3ab'), car(108, 266, '#a5342c'), car(268, 266, '#e8e6e0'), car(428, 266, '#33567d');
  // the pupil, with all four lights and the school's board on the roof
  car(182, 352, '#ffffff', '#ffffff');
  for (const [x, y, a] of [[184, 356, 3.6], [184, 414, 2.6], [322, 356, -0.5], [322, 414, 0.5]]) {
    disc(g, x, y, 17, 'rgba(255,150,20,.35)'), disc(g, x, y, 8, '#ff9a14');
    for (const d of [-0.5, 0, 0.5]) line(g, '#ff9a14', 4, [x + Math.cos(a + d) * 22, y + Math.sin(a + d) * 22], [x + Math.cos(a + d) * 33, y + Math.sin(a + d) * 33]);
  }
  box(g, 246, 358, 22, 54, '#d3141c', 3), g.save(), g.translate(264, 385), g.rotate(-Math.PI / 2), put(g, 'ΣΧΟΛΗ', 0, 0, 15, '#ffffff', { font: COND, weight: 800, wide: 50 }), g.restore();
  // and who waits behind
  car(-8, 446, '#0b2f78', '#f0f0ec');
  box(g, 150, 436, 92, 46, '#ffffff', 12), shape(g, '#ffffff', [160, 474], [150, 498], [184, 480]), put(g, 'μπιιιπ', 196, 468, 27, '#15171a', { weight: 800, wide: 78 });
  put(g, 'Μάθημα πρώτο: τα αλάρμ', 256, 646, 40, '#15171a', { weight: 800 });
  put(g, 'Οι πτυχιούχοι μας', 256, 706, 31, '#15171a', { weight: 600 });
  put(g, 'βρίσκονται στην Τσιμισκή.', 256, 746, 31, '#15171a', { weight: 600 });
}

export const posters = { exarchiada: olympus, perama: leg, sheep: school };
