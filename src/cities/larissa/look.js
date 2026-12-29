// How Larissa looks, apart from its map. See ../athens/look.js.
import life from './life.js';
import march from './march.js';
import { posters } from './posters.js';
import talk from './talk.js';

const month = new Date().getMonth(), WINTER = month > 9 || month < 5; // from November to May there is snow on Olympus

export default {
  lean: [-0.0514, 0.0023],
  seen: ['terrain-near', 'terrain', 'skyline'], // the mountains stand over a flat city from the start. See BEHIND in src/warm.js
  life, march, posters,
  metro: null,
  heavy: {
    buses: ['1 ΝΕΑ ΣΜΥΡΝΗ - ΝΕΑΠΟΛΗ', '2 ΚΕΝΤΡΙΚΗ ΠΛΑΤΕΙΑ - ΤΕΡΜΑ ΒΟΛΟΥ', '3 ΠΑΠΑΣΤΑΥΡΟΥ - ΚΕΝΤΡΙΚΗ ΠΛΑΤΕΙΑ', '4 ΚΑΡΑΓΑΤΣΗ - ΠΓΝΛ', '7 ΚΕΝΤΡΙΚΗ ΠΛΑΤΕΙΑ - ΓΙΑΝΝΟΥΛΗ', '8 ΝΙΚΑΙΑ', '9 ΑΓΙΟΣ ΘΩΜΑΣ'],
    trolleys: [],
    coaches: ['ΑΘΗΝΑ', 'ΘΕΣΣΑΛΟΝΙΚΗ', 'ΒΟΛΟΣ', 'ΤΡΙΚΑΛΑ - ΚΑΡΔΙΤΣΑ'],
    boards: ['ΜΕΤΑΚΟΜΙΣΕΙΣ Ο ΚΕΝΤΑΥΡΟΣ', 'ΠΑΓΟΣ - ΑΝΑΨΥΚΤΙΚΑ', 'ΟΠΩΡΟΚΗΠΕΥΤΙΚΑ ΓΕΩΡΓΟΥΛΗΣ', 'ΓΑΛΑΚΤΟΚΟΜΙΚΑ Ο ΚΑΜΠΟΣ', 'ΛΙΠΑΣΜΑΤΑ - ΣΠΟΡΟΙ', 'ΕΠΙΠΛΑ ΣΤΗΝ ΠΟΡΤΑ ΣΑΣ', 'ΧΑΛΒΑΣ ΖΕΣΤΟΣ', 'ΚΑΘΑΡΙΟΤΗΤΑ'],
  },
  marble: false, // that of Syntagma, which lies so many metres from the middle of the map and would do so here too
  privet: true, // where Athens has its fan palms
  climber: 'vine',
  /** How thick the air is, a day for each of these: Olympus is there on two days of five, and in the others the plain lies in its haze. */
  airs: [0.9, 1, 2.2, 3.5, 5],
  /** What the dashboard says it is outside, by month: the hottest summer of all the cities here, and a winter with frost. */
  degrees: [5.5, 7.5, 11, 15.5, 21.5, 27.5, 31, 30, 24, 17.5, 11, 6.5],
  says: { 'ΠΑΡΙΖΙΑΝΙΚΑ/ΑΠΟ ΠΕΡΙΣΤΕΡΙ': 'ΠΑΡΙΖΙΑΝΙΚΑ/ΑΠΟ ΓΙΑΝΝΟΥΛΗ' },
  town: 'ΔΗΜΟΣ ΛΑΡΙΣΑΙΩΝ',
  /** Olympus in the north, Όσσα (Κίσσαβος) in the east and Πήλιο in the south-east, over the plain: tools/fetch-hills.py and tools/hills.mjs. */
  hills: {
    shape: new URL('./hills/shape.bin', import.meta.url),
    colour: WINTER ? new URL('./hills/winter.avif', import.meta.url) : new URL('./hills/colour.avif', import.meta.url), relief: new URL('./hills/relief.avif', import.meta.url),
    colour512: WINTER ? new URL('./hills/winter-512.avif', import.meta.url) : new URL('./hills/colour-512.avif', import.meta.url), relief512: new URL('./hills/relief-512.avif', import.meta.url),
  },
  slogans: talk.walls,
  /** Άγιος Αχίλλιος, Άγιος Βησσαρίων, Άγιος Νικόλαος, Άγιος Κωνσταντίνος and Άγιος Αθανάσιος. */
  bells: [[-254, -317], [239, -201], [-133, 509], [719, 136], [-905, 215]],
};
