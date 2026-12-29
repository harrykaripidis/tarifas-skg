// What a march in Larissa carries, by its cause (`causes` in talk.js, CAUSES in closed.js). Shared code knows it as LOOK.march. No names of people, parties or firms.
// Two of the causes are real ones, the river and the prices of the plain: nothing about them is a joke, and nothing says whose fault it is.
import * as THREE from 'three';
import { disc, line } from '../../street/pen.js';

/** A second floor on four posts, so many metres above the board: what stands there is seen over the flags. */
const raised = (k, y) => {
  for (const x of [-0.8, 0.8]) for (const z of [-0.62, 0.62]) k.tube([x, 1.4, z], [x * 0.94, 1.4 + y, z * 0.94], 0.035, 0.035, 0xb58a55, {}, 6);
  k.slab(1.9, 0.05, 1.6, 0, 1.35 + y, 0, 0.03, 0x8a6a42, { rough: 0.9 });
};
const wave = (g, y, w = 7) => { g.beginPath(); for (let x = -62; x <= 62; x += 4) g.lineTo(x, y + Math.sin(x / 9) * 5); (g.lineWidth = w), g.stroke(); };

export default {
  /** For each cause the banner in front first. A slash is a new line. */
  banners: [
    ['ΕΝΑΣ ΛΟΦΟΣ ΔΕΝ ΦΤΑΝΕΙ', 'ΘΕΛΟΥΜΕ ΚΙ ΕΜΕΙΣ ΘΕΑ', 'ΤΑ ΠΟΔΗΛΑΤΑ ΜΑΣ ΕΧΟΥΝ ΤΑΧΥΤΗΤΕΣ'],
    ['ΕΡΓΑ ΣΤΟΝ ΠΗΝΕΙΟ', 'ΠΡΙΝ ΑΠΟ ΤΙΣ ΒΡΟΧΕΣ, ΟΧΙ ΜΕΤΑ', 'ΝΑ ΚΟΙΜΟΜΑΣΤΕ ΟΤΑΝ ΒΡΕΧΕΙ'],
    ['ΔΙΚΑΙΕΣ ΤΙΜΕΣ ΓΙΑ ΤΟΝ ΚΑΜΠΟ', 'ΝΑ ΜΕΙΝΟΥΝ ΟΙ ΝΕΟΙ ΣΤΑ ΧΩΡΙΑ', 'Ο ΚΟΠΟΣ ΕΧΕΙ ΤΙΜΗ'],
    ['ΛΙΓΗ ΣΚΙΑ, ΠΑΡΑΚΑΛΟΥΜΕ', 'ΦΥΤΕΨΤΕ ΔΕΝΤΡΑ', 'ΒΑΔΙΖΟΥΜΕ ΜΟΝΟ ΑΠΟ ΤΗ ΜΙΑ ΠΛΕΥΡΑ'],
  ],
  /** Four small ones for each cause. */
  placards: [
    ['ΚΑΙ/ΜΙΑ/ΚΑΤΗΦΟΡΑ', 'ΕΣΤΩ/ΕΝΑ/ΥΨΩΜΑ', 'ΠΟΥ/ΘΑ ΠΑΜΕ/ΕΚΔΡΟΜΗ', 'ΓΙΑ ΤΑ/ΠΑΙΔΙΑ/ΜΑΣ'],
    ['ΤΩΡΑ/ΠΟΥ ΕΙΝΑΙ/ΗΣΥΧΟΣ', 'ΑΝΑΧΩΜΑΤΑ', 'ΔΕΝ/ΞΕΧΝΑΜΕ', 'ΤΟ ΠΟΤΑΜΙ/ΕΙΝΑΙ/ΔΙΚΟ ΜΑΣ'],
    ['ΖΟΥΜΕ/ΑΠΟ ΤΗ/ΓΗ', 'ΧΩΡΙΣ/ΚΑΜΠΟ/ΔΕΝ ΤΡΩΜΕ', 'ΝΕΡΟ/ΓΙΑ ΤΑ/ΧΩΡΑΦΙΑ', 'ΜΙΑ/ΔΙΚΑΙΗ/ΤΙΜΗ'],
    ['ΕΝΑ/ΔΕΝΤΡΟ/ΕΣΤΩ', '45', 'ΟΧΙ/ΤΟ/ΜΕΣΗΜΕΡΙ', 'ΚΡΑΤΗΣΤΕ/ΜΟΥ/ΘΕΣΗ'],
  ],
  /** A flag for each cause, and after them more pictures, for what is carried: [ground, how wide for a height of 1, what is on it], drawn 100 high around the middle. */
  flags: [
    // two hills: the one that is there, and the one that is asked for
    ['#3f7f9c', 1.42, (g) => { g.beginPath(), g.moveTo(-64, 38), g.bezierCurveTo(-42, 38, -42, -10, -22, -10), g.bezierCurveTo(-4, -10, -4, 38, 14, 38), g.fill(), (g.strokeStyle = '#f4efe2'), line(g, 4, [-22, -10], [-22, -40]), g.beginPath(), g.moveTo(-22, -40), g.lineTo(-2, -33), g.lineTo(-22, -26), g.fill(), g.setLineDash([7, 8]), g.beginPath(), g.moveTo(4, 14), g.bezierCurveTo(16, -14, 20, -22, 30, -22), g.bezierCurveTo(46, -22, 46, 38, 64, 38), (g.lineWidth = 5), g.stroke(), g.setLineDash([]); }],
    // the river between its banks, and a mark for how high it stands
    ['#f1ede2', 1.42, (g) => { (g.strokeStyle = '#2b6f94'); for (const y of [12, 24, 36]) wave(g, y, 6); (g.strokeStyle = '#1b1b1d'), line(g, 9, [0, 40], [0, -42]), (g.strokeStyle = '#c4351f'); for (const y of [-38, -22, -6]) line(g, 5, [0, y], [22, y]); }],
    // an ear of wheat and a boll of cotton
    ['#3f6b2f', 1.42, (g) => {
      (g.strokeStyle = '#e8c24a'), line(g, 4, [-26, 42], [-26, -26]), (g.fillStyle = '#e8c24a');
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) g.beginPath(), g.ellipse(-26 + s * 8, -28 + i * 11, 4.6, 9, s * 0.5, 0, 7), g.fill();
      (g.strokeStyle = '#8a5a2c'), line(g, 4, [28, 42], [28, 12]), (g.fillStyle = '#8a5a2c'), g.beginPath(), g.moveTo(4, -4), g.quadraticCurveTo(28, 34, 52, -4), g.fill();
      (g.fillStyle = '#f8f6ee'); for (const [x, y] of [[17, -10], [39, -10], [28, -24], [28, -4]]) disc(g, x, y, 14);
    }],
    // the sun, struck out by a tree
    ['#f2a51e', 1.42, (g) => { (g.fillStyle = '#fff3c4'), disc(g, -28, -14, 22), (g.strokeStyle = '#fff3c4'); for (let a = 0; a < 6.28; a += 0.7854) line(g, 5, [-28 + Math.cos(a) * 28, -14 + Math.sin(a) * 28], [-28 + Math.cos(a) * 36, -14 + Math.sin(a) * 36]); (g.strokeStyle = '#6a4a2a'), line(g, 9, [26, 42], [26, 6]), (g.fillStyle = '#2f5c2c'); for (const [x, y] of [[8, 0], [26, -18], [44, 0], [26, 4]]) disc(g, x, y, 19); }],
    ['#7a1526', 2.2, (g, F) => { (g.fillStyle = '#f4efe2'), (g.textAlign = 'center'), (g.font = `900 44px ${F}`), g.fillText('ΛΟΦΟΣ Νο 2', 0, 16, 200); }],
    ['#f6f3ea', 1.4, (g, F) => { (g.fillStyle = '#7a1526'), (g.textAlign = 'center'); for (const [t, y] of [['ΔΙΚΑΙΗ', -8], ['ΤΙΜΗ', 32]]) (g.font = `900 38px ${F}`), g.fillText(t, 0, y, 126); }],
    ['#f6f3ea', 1.4, (g, F) => { (g.fillStyle = '#1b1b1d'), (g.textAlign = 'center'); for (const [t, y] of [['ΘΕΣΗ', -8], ['ΚΡΑΤΗΜΕΝΗ', 32]]) (g.font = `900 36px ${F}`), g.fillText(t, 0, y, 126); }],
  ],
  /** For each cause something much too large, on two poles. It took them all night. k: a Kit, pic: where picture n of `flags` is on the sheet. */
  bigs: [
    // the second hill, with a road up, trees and a bench for the view
    (k, pic) => {
      raised(k, 0.5);
      const R = 0.98, top = 1.25, high = (r) => top * 0.5 * (1 + Math.cos(Math.PI * Math.min(1, r / R)));
      k.at(0, 1.9).lathe([[R, 0], ...Array.from({ length: 13 }, (_, i) => { const r = R * (1 - (i + 1) / 13); return [r, high(r)]; })], 0x6f8f45, { rough: 1 }, 30);
      k.rod(Array.from({ length: 34 }, (_, i) => { const a = i * 0.36, r = 0.9 - i * 0.0235; return [Math.cos(a) * r, high(r) + 0.012, Math.sin(a) * r]; }), 0.034, 0xd9c79a, { rough: 1 }, 120, 6);
      for (const [a, r] of [[0.4, 0.66], [1.5, 0.52], [2.3, 0.74], [3.3, 0.5], [4.1, 0.7], [5.2, 0.6], [5.9, 0.42]]) { const x = Math.cos(a) * r, z = Math.sin(a) * r, y = high(r); k.tube([x, y - 0.03, z], [x, y + 0.12, z], 0.014, 0.012, 0x6a4a2a, {}, 5).ball(x, y + 0.2, z, 0.09, 0.12, 0.09, 0x2f5c2c, { rough: 1 }, 8); }
      k.slab(0.1, 0.02, 0.3, 0.06, top + 0.07, 0, 0.008, 0x8a6a42).slab(0.02, 0.1, 0.3, 0, top + 0.1, 0, 0.008, 0x8a6a42);
      for (const z of [-0.12, 0.12]) k.box(0.08, 0.1, 0.02, 0.05, top - 0.02, z, 0x2b2b2b);
      k.tube([-0.12, top - 0.04, 0], [-0.12, top + 0.86, 0], 0.016, 0.014, 0xf1efe6, {}, 6);
      for (const t of [1, -1]) k.add(new THREE.PlaneGeometry(0.78, 0.36).rotateY((t * Math.PI) / 2).translate(-0.12 + t * 0.02, top + 0.68, 0), 0xffffff, { pic: pic(4), rough: 0.8 });
      k.at();
    },
    // the river between two banks, and the staff by which one reads how high it stands
    (k) => {
      raised(k, 0.5);
      k.at(0, 1.9);
      for (const s of [1, -1]) {
        for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) k.ball(-0.74 + (i + r / 2) * 0.37, 0.09 + r * 0.15, s * 0.58, 0.2, 0.09, 0.13, (i + r) % 2 ? 0xcdb98d : 0xbfa877, { rough: 1 }, 9);
      }
      const water = new THREE.BoxGeometry(1.86, 0.12, 0.86, 24, 1, 8).translate(0, 0.08, 0), P = water.attributes.position;
      for (let v = 0; v < P.count; v++) if (P.getY(v) > 0.1) P.setY(v, 0.14 + 0.025 * Math.sin(P.getX(v) * 9 + P.getZ(v) * 5));
      water.computeVertexNormals(), k.add(water, 0x2b6f94, { rough: 0.12 });
      k.box(0.09, 2.1, 0.3, 0, 0.1, 0, 0xf6f3ea, { rough: 0.6 });
      for (let i = 0; i < 10; i++) for (const s of [1, -1]) k.box(0.012, 0.09, i % 5 ? 0.12 : 0.24, s * 0.05, 0.25 + i * 0.19, i % 5 ? (i % 2 ? 0.08 : -0.08) : 0, i > 6 ? 0xc4351f : 0x1b1b1d, { rough: 0.7 });
      k.at();
    },
    // a boll of cotton, open, with what it should cost
    (k, pic) => {
      k.at(0, 1.4).rod([[-0.1, 0, 0], [0.04, 0.4, 0.05], [0, 0.95, 0]], 0.07, 0x7a5a34, { rough: 0.9 }, 18, 8);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); k.tube([c * 0.08, 0.9, s * 0.08], [c * 0.62, 1.18, s * 0.62], 0.2, 0.15, 0x8a5a2c, { rough: 0.95 }, 7).tube([c * 0.62, 1.18, s * 0.62], [c * 0.92, 1.62, s * 0.92], 0.15, 0.01, 0x8a5a2c, { rough: 0.95 }, 7); }
      for (let i = 0; i < 5; i++) { const a = ((i + 0.5) / 5) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (const [r, y, q] of [[0.4, 1.4, 0.4], [0.52, 1.62, 0.3], [0.3, 1.78, 0.34], [0.62, 1.4, 0.22]]) k.ball(c * r, y, s * r, q, q * 0.92, q, i % 2 ? 0xfbfaf4 : 0xf1efe6, { rough: 1 }, 12); }
      k.ball(0, 1.92, 0, 0.36, 0.3, 0.36, 0xfbfaf4, { rough: 1 }, 12);
      for (const s of [1, -1]) for (const t of [1, -1]) k.add(new THREE.PlaneGeometry(0.7, 0.5).rotateY((t * Math.PI) / 2).translate(s * 0.72 + t * 0.006, 0.55, 0), 0xffffff, { pic: pic(5), rough: 0.8 }); // two back to back: the material shows both sides of a sheet, and one of them mirrored
      for (const s of [1, -1]) k.tube([s * 0.7, 0.8, 0], [s * 0.6, 1.2, 0], 0.008, 0.008, 0x5d4322, {}, 4);
      k.at();
    },
    // shade for one, and it is taken
    (k, pic) => {
      k.at(0, 1.4).lathe([[0, 0], [0.42, 0], [0.42, 0.06], [0.08, 0.12], [0, 0.12]], 0xb9bec2, { rough: 0.6 }, 20).tube([0, 0.1, 0], [0, 2.5, 0], 0.035, 0.03, 0xf1efe6, { rough: 0.4 }, 9);
      for (let i = 0; i < 12; i++) k.add(new THREE.ConeGeometry(1.45, 0.62, 2, 1, true, (i * Math.PI) / 6, Math.PI / 6).translate(0, 2.26, 0), i % 2 ? 0xf4efe2 : 0x7a1526, { rough: 0.9 }).add(new THREE.ConeGeometry(1.44, 0.6, 2, 1, true, (i * Math.PI) / 6, Math.PI / 6).scale(-1, 1, 1).translate(0, 2.25, 0), 0xc9b48a, { rough: 1 });
      k.ball(0, 2.6, 0, 0.06, 0.06, 0.06, 0xf1efe6, { rough: 0.4 }, 9);
      // a café chair, and the note on it
      k.at(0.52, 1.4, 0.34, 0.5);
      for (const x of [-0.19, 0.19]) for (const z of [-0.19, 0.19]) k.tube([x, 0, z], [x * 0.9, 0.44, z * 0.9], 0.016, 0.016, 0x1f2527, { rough: 0.4 }, 6);
      k.slab(0.44, 0.03, 0.44, 0, 0.44, 0, 0.015, 0xb58a55, { rough: 0.7 }).slab(0.03, 0.44, 0.42, -0.2, 0.5, 0, 0.015, 0xb58a55, { rough: 0.7 });
      k.add(new THREE.PlaneGeometry(0.34, 0.24).rotateY(Math.PI / 2).translate(-0.17, 0.74, 0), 0xffffff, { pic: pic(6), rough: 0.8 }).at();
    },
  ],
  /** None is recorded: until there is one for each cause, only the drum, the whistles and the crowd are heard (rally.js). */
  tapes: [],
};
