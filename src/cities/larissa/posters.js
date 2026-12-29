// What hangs in the shelters of Larissa in place of the three adverts that are about Athens and the one for its metro, for LOOK.posters (src/world/ads.js). The words are those of talk.js.
import { COND, H, W, box, disc, put, shade, shape } from '../../world/posters.js';

const line = (g, color, wide, ...pts) => { g.strokeStyle = color, g.lineWidth = wide, g.beginPath(), pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), g.stroke(); };

/** A holiday in a cotton field. No water in it, and none on its way: that would be no joke on this plain. */
function holiday(g) {
  shade(g, [0, '#7cc6ea'], [0.42, '#d9f0f6'], [0.421, '#d8b36a'], [1, '#b98a45']);
  disc(g, 440, 236, 38, '#fff3b8');
  // Κίσσαβος
  shape(g, '#8fa8bd', [0, 332], [70, 306], [150, 268], [214, 226], [250, 214], [292, 236], [360, 282], [440, 312], [512, 326], [512, 334], [0, 334]);
  box(g, 0, 332, W, 214, '#5f7d3a');
  for (let r = 0; r < 9; r++) {
    const y = 344 + r * r * 2.5, n = 26 - r * 2, s = 3 + r * 0.95;
    for (let i = 0; i <= n; i++) disc(g, (i / n) * W + ((r * 17) % 13), y, s, i % 3 ? '#fbfaf4' : '#e9e6da');
  }
  line(g, '#f4efe2', 7, [150, 520], [150, 366]);
  g.beginPath(), g.arc(150, 392, 96, Math.PI, 0), g.closePath(), (g.fillStyle = '#7a1526'), g.fill();
  for (const [a, b] of [[-64, -32], [0, 32], [64, 96]]) shape(g, '#f4efe2', [150, 297], [150 + a, 392], [150 + b, 392]);
  box(g, 206, 500, 150, 12, '#1c6f9c', 5), box(g, 214, 512, 8, 26, '#5d4322'), box(g, 338, 512, 8, 26, '#5d4322'), g.save(), g.translate(348, 502), g.rotate(-0.9), box(g, 0, -6, 74, 12, '#1c6f9c', 5), g.restore();
  box(g, 430, 392, 8, 140, '#5d4322'), box(g, 372, 384, 124, 58, '#d3141c', 5), put(g, 'ΠΡΩΤΗ', 434, 410, 22, '#ffffff', { font: COND, weight: 800 }), put(g, 'ΣΕΙΡΑ', 434, 433, 22, '#ffffff', { font: COND, weight: 800 });
  put(g, 'ΔΙΑΚΟΠΕΣ', 256, 96, 84, '#12303c', { font: COND, weight: 800 }), put(g, 'ΣΤΟ ΒΑΜΒΑΚΙ', 256, 176, 84, '#12303c', { font: COND, weight: 800 });
  box(g, 0, 546, W, H - 546, '#fff8e2');
  put(g, 'Ομπρέλα, ξαπλώστρα,', 256, 612, 48, '#12303c', { weight: 800 }), put(g, 'ησυχία', 256, 666, 48, '#12303c', { weight: 800 });
  put(g, 'Για μπάνιο, μία ώρα δρόμος.', 256, 734, 27, '#6b5a34', { weight: 600 });
}

/** The one hill, as those see it who climb it. */
function climb(g) {
  shade(g, [0, '#1d3557'], [0.5, '#6f9cc3'], [0.72, '#e7d9b8'], [0.721, '#8b9a55'], [1, '#6e7d41']);
  shape(g, '#7c8a4c', [90, 570], [150, 512], [214, 478], [300, 474], [362, 508], [424, 570]);
  shape(g, '#93a35c', [90, 570], [150, 512], [214, 478], [240, 476], [206, 530], [190, 570]);
  // the walls on top, and a flag as on Everest
  box(g, 224, 444, 74, 34, '#c9b48a'); for (let i = 0; i < 5; i++) box(g, 224 + i * 16, 434, 10, 12, '#c9b48a');
  line(g, '#2b2b2b', 4, [262, 436], [262, 368]), shape(g, '#7a1526', [264, 370], [316, 382], [264, 398]);
  // three on one rope, with all that it takes
  const at = [[132, 531], [168, 503], [204, 484]];
  line(g, '#e8c24a', 3, ...at.map(([x, y]) => [x, y - 18]));
  at.forEach(([x, y], i) => { const c = ['#d3141c', '#f2b23a', '#1c56a6'][i]; line(g, c, 11, [x, y - 26], [x + 2, y - 11]), line(g, '#1b1b1d', 5, [x + 2, y - 11], [x - 5, y + 2]), line(g, '#1b1b1d', 5, [x + 2, y - 11], [x + 8, y - 2]), disc(g, x + 1, y - 35, 7, '#e3b48c'), disc(g, x + 1, y - 38, 7, c), box(g, x - 13, y - 28, 9, 16, '#3e5c2c', 3), line(g, '#5d4322', 3, [x + 14, y - 22], [x + 18, y]); });
  // base camp: a table with a parasol
  shape(g, '#e98a2b', [36, 640], [78, 580], [120, 640]), shape(g, '#7c3c0c', [66, 640], [78, 600], [90, 640]);
  line(g, '#5d4322', 5, [404, 640], [404, 572]), shape(g, '#f4efe2', [350, 590], [404, 558], [458, 590]), box(g, 372, 618, 64, 6, '#f4efe2', 2);
  put(g, 'ΟΡΕΙΒΑΤΙΚΟΣ', 256, 104, 82, '#ffffff', { font: COND, weight: 800, wide: 452 }), put(g, 'ΣΥΛΛΟΓΟΣ', 256, 182, 82, '#ffffff', { font: COND, weight: 800, wide: 452 });
  put(g, 'Υψόμετρο: αρκετό', 256, 238, 32, '#ffe27a', { weight: 700 });
  box(g, 0, 652, W, H - 652, '#1d3557');
  put(g, 'Κυριακή: κατάκτηση του Φρουρίου', 256, 704, 34, '#ffffff', { weight: 800 });
  put(g, 'Ένας λόφος, κάθε εβδομάδα ο ίδιος.', 256, 750, 26, '#cfe0e9', { weight: 500 });
}

/** One tree in a square, and who has it when. */
function shadeForRent(g) {
  shade(g, [0, '#ffcf3d'], [1, '#ff9d1e']);
  disc(g, 256, 60, 210, 'rgba(255,246,196,.35)'), disc(g, 256, 60, 150, 'rgba(255,246,196,.5)');
  box(g, 0, 470, W, 130, '#efe0bd');
  g.fillStyle = 'rgba(38,52,60,.62)', g.beginPath(), g.ellipse(270, 536, 168, 40, 0, 0, 7), g.fill();
  box(g, 246, 396, 28, 126, '#6a4a2a', 6);
  for (const [x, y, r] of [[198, 372, 56], [260, 338, 70], [324, 368, 58], [262, 392, 60]]) disc(g, x, y, r, '#3e6b34');
  for (const [x, y, r] of [[186, 352, 26], [246, 312, 34], [318, 346, 26]]) disc(g, x, y, r, '#5b8c46');
  // where they are allowed to stand, by the hour
  g.setLineDash([9, 7]); for (const x of [178, 238, 302, 362]) line(g, '#ffffff', 3, [x, 508], [x, 566]); g.setLineDash([]);
  ['12', '1', '2', '3', '4'].forEach((t, i) => put(g, t, 146 + i * 62, 552, 30, '#ffffff', { font: COND, weight: 800 }));
  g.save(), g.translate(262, 470), g.rotate(-0.05), box(g, -74, -22, 148, 42, '#d3141c', 4), put(g, 'ΚΛΕΙΣΜΕΝΟ', 0, 9, 26, '#ffffff', { font: COND, weight: 800, wide: 132 }), g.restore();
  put(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', 256, 122, 84, '#7a1526', { font: COND, weight: 800, wide: 456 }), put(g, 'ΣΚΙΑ', 256, 226, 118, '#7a1526', { font: COND, weight: 800 });
  box(g, 0, 600, W, H - 600, '#7a1526');
  put(g, 'Με την ώρα', 256, 660, 44, '#ffffff', { weight: 800 }), put(g, 'ή για όλο τον Ιούλιο', 256, 708, 44, '#ffffff', { weight: 800 });
  put(g, 'Τα δέντρα κλείνουν από τον Μάρτιο.', 256, 754, 26, '#f7d9a6', { weight: 500 });
}

/** The stop is there already. */
function tram(g) {
  shade(g, [0, '#f4f1e8'], [1, '#dcd6c4']);
  box(g, 0, 0, W, 214, '#1f6f5c'), put(g, 'ΤΡΑΜ', 256, 152, 148, '#ffffff', { font: COND, weight: 800 });
  // the line, as such maps are drawn. One stop is open: this one
  line(g, '#1f6f5c', 12, [56, 330], [180, 330], [236, 286], [456, 286]);
  for (const [x, y, t] of [[56, 330, 'ΜΕΛΕΤΗ'], [180, 330, 'ΣΤΑΣΗ'], [300, 286, 'ΜΕΛΕΤΗ'], [456, 286, 'ΜΕΛΕΤΗ']]) disc(g, x, y, 15, '#1f6f5c'), disc(g, x, y, 8, t === 'ΣΤΑΣΗ' ? '#f2b23a' : '#ffffff'), put(g, t, Math.min(x, 440), y + 44, 23, '#26443c', { font: COND, weight: 800, wide: 100 });
  // who has waited since it was made, on his bench
  box(g, 150, 520, 212, 12, '#8a6a42', 4), box(g, 164, 532, 10, 44, '#5d4322'), box(g, 338, 532, 10, 44, '#5d4322');
  line(g, '#33567d', 34, [250, 506], [250, 450]), line(g, '#26364a', 16, [252, 512], [292, 512], [292, 570]), disc(g, 250, 414, 20, '#e3b48c');
  shape(g, '#f4f1ea', [234, 420], [266, 420], [262, 474], [250, 498], [238, 474]), box(g, 226, 388, 48, 12, '#3c3a36', 4), box(g, 234, 374, 32, 18, '#3c3a36', 5);
  line(g, '#6a4a2a', 4, [186, 520], [186, 452]); for (const [x, y] of [[176, 462], [196, 454], [186, 440]]) disc(g, x, y, 12, '#5b8c46');
  box(g, 0, 576, W, 8, '#b9b19b');
  put(g, 'Επόμενο:', 256, 640, 42, '#26443c', { weight: 700 }), put(g, 'σε 10 με 15 χρόνια', 256, 694, 50, '#7a1526', { weight: 800 });
  put(g, 'Φέρτε βιβλίο.', 256, 746, 30, '#26443c', { weight: 600 });
}

export const posters = { exarchiada: holiday, perama: climb, sheep: shadeForRent, metro: tram };
