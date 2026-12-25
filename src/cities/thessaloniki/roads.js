// What one needs to drive in Thessaloniki. See ../athens/roads.js.
import talk from './talk.js';

/** Where a shift may start. As in Athens each has a main road right there and well-known places close by. */
export const SPAWNS = [
  ['Λευκός Πύργος', 672, 661], ['ΔΕΘ', 1040, 628], ['Καμάρα', 937, 64], ['Αριστοτέλειο', 1457, 472], ['Βαρδάρης', -398, -803], ['Σταθμός', -1016, -1264],
  ['Διοικητήριο', 368, -915], ['Κάστρα', 1304, -868], ['Μουσεία', 1271, 905], ['Ιπποκράτειο', 1896, 2146], ['Κασκανδρειών', 1397, 1858], ['Καυτανζόγλειο', 2094, 834],
  ['Κάζα Μπιάνκα', 1304, 3998], ['Μέγαρο', 837, 3804], ['Χαριλάου', 2463, 3195], ['Τούμπα', 2753, 2125], ['Άνω Τούμπα', 2840, 1840], ['Κάτω Τούμπα', 2480, 2450],
  ['Στάδιο Τούμπας', 2680, 2075], ['Γήπεδο Άρη', 2420, 3600], ['Ξηροκρήνη', -899, -1964], ['Αμπελόκηποι', -1675, -2630],
  ['Νεάπολη', 282, -2287], ['Συκιές', 890, -2063], ['Φάληρο', 1128, 2074], ['Μύλος', -1874, -1079], ['Βούλγαρη', 2292, 4175], ['Παπάφη', 2047, 1724],
];

/** Street markets (λαϊκές αγορές): [name in the map, how one says it, from x, z, to x, z]. */
export const MARKETS = [
  ['Κλεάνθους', 'στην Κλεάνθους, στην Τούμπα', 2546, 2004, 2708, 1886],
  ['Γρηγορίου Λαμπράκη', 'στη Λαμπράκη, στην Άνω Τούμπα', 2829, 1836, 2866, 1855],
  ['Αλεξάνδρου Παπαναστασίου', 'στην Παπαναστασίου, στου Χαριλάου', 2404, 3249, 2395, 3218],
  ['Πέτρου Συνδίκα', 'στην Πέτρου Συνδίκα', 1599, 3071, 1696, 3044],
  ['Μάρκου Μπότσαρη', 'στη Μπότσαρη', 1910, 2760, 1921, 2756],
  ['Δελφών', 'στη Δελφών', 1454, 2937, 1465, 2992],
];
export const WEEK = [0, 1, 2, 3, 4, 5, 0, 2, 1, 3];

/** Marches: [name in the map, how one says it, from x, z, to x, z]. */
export const MARCHES = [
  ['Εγνατία', 'στην Εγνατία', 776, -47, 861, 11],
  ['Ιωάννη Τσιμισκή', 'στην Τσιμισκή', 330, 83, 219, -8],
  ['Νίκης', 'στη Νίκης', 99, 151, 188, 223],
  ['Αγίου Δημητρίου', 'στην Αγίου Δημητρίου', 461, -745, 506, -716],
];

/** Police breathalyzer checkpoints: [name in the map, x, z, heading deg]. */
export const SPOTS = [
  ['Κωνσταντινουπόλεως', 1812, 2474, -109],
  ['Βασιλίσσης Όλγας', 1048, 3268, -102],
  ['Μεγάλου Αλεξάνδρου', 1029, 1765, 98],
  ['26ης Οκτωβρίου', -1513, -849, 7],
  ['Μοναστηρίου', -970, -1233, -146],
  ['Νίκης', 483, 489, 42],
  ['Εγνατία', 776, -47, 34],
];

export default {
  /** The seafront, with the White Tower ahead. */
  start: { x: 483, z: 489, street: 'Νίκης' },
  spawns: SPAWNS,
  lifts: [], streets: 0, narrow: [],
  level: null,
  bans: async () => ({ BANS: [] }),
  markets: MARKETS, week: WEEK, marches: MARCHES, causes: talk.causes,
  checks: SPOTS,
  doors: [], places: [], southern: [], guarded: [], towns: talk.towns,
  sights: ['the White Tower', 'Aristotelous Square', 'the Arch of Galerius', 'the Rotunda', 'the Umbrellas', 'Alexander the Great', 'Toumba Stadium'],
  extra: [], towards: [],
  middle: 1800,
  south: null,
  lines: [],
};
