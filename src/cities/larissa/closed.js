// The streets of Larissa that are closed for a part of the day. When, and what happens there: src/game/shut.js.

/** Where: [name in the map, how one says that, from x, z, to x, z], in metres. The three weekly markets, and the small one on Tuesdays. */
export const MARKETS = [
  ['Σκίπη', 'στη Σκίπη', -712, 19, -807, 80],
  ['Καραολή και Δημητρίου', 'στην Καραολή και Δημητρίου', -1681, 1471, -1533, 1277],
  ['Αργυρίου Διδίκα', 'στη Διδίκα, στη Νεάπολη', -1489, 2288, -1288, 2180],
  ['Αθηνάς', 'στην Αθηνάς', -702, 14, -731, -151],
];
/** The days of the markets, over and over: the one near the centre, where most cabs are, more often. */
export const WEEK = [0, 1, 3, 0, 2];
/** The same for the marches, which go that way. An odd number of them, or some never have their turn: `plan` in src/game/agenda.js. */
export const MARCHES = [
  ['Κύπρου', 'στην Κύπρου', 204, -57, -109, -25],
  ['Αλεξάνδρου Παπαναστασίου', 'στην Παπαναστασίου', -112, 476, -110, 85],
  ['Αλεξάνδρου Παναγούλη', 'στην Παναγούλη', 224, 456, 222, 91],
];
/** What they march for. What they carry for it is in march.js. */
export const CAUSES = ['για έναν λόφο ακόμα', 'για έργα στον Πηνειό πριν από τις βροχές', 'για δίκαιες τιμές στον κάμπο', 'για λίγη σκιά τον Ιούλιο'];
