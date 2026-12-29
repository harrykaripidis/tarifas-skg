// What people keep shop with in Larissa, in the words of TRADES in src/world/signs.js. Several of its quarters have the look of one at the sea in Piraeus (quarters.js), whose shops sell yacht gear, fish and tickets to the islands.
import { MIKROLIMANO, PASALIMANI, PORT } from '../../world/looks.js';

/** All over town, on top of what every city has. Those with a window (w and t) say something that src/world/rooms.js has goods for. */
export const TRADES = [
  ['ΠΟΔΗΛΑΤΑ|ΕΠΙΣΚΕΥΗ ΠΟΔΗΛΑΤΩΝ|ΠΟΔΗΛΑΤΑ – ΑΝΤΑΛΛΑΚΤΙΚΑ', 'οι ταχύτητες είναι για ταξίδια', 'yellow red azure', 'wst', 4, 'word', 'tight round slab'],
  ['ΧΑΛΒΑΣ – ΓΛΥΚΑ|ΓΛΥΚΑ – ΧΑΛΒΑΔΕΣ', 'κολλάει, το ξέρουμε', 'brown cream gold', 'wt', 3, 'word', 'didot brush slab'],
  ['ΚΛΙΜΑΤΙΣΤΙΚΑ|ΨΥΞΗ – ΚΛΙΜΑΤΙΣΜΟΣ|ΑΝΕΜΙΣΤΗΡΕΣ', 'τον Ιούλιο μην τηλεφωνείτε', 'sky azure white', 'sb', 4, '', 'tech tight plain'],
  ['ΤΕΝΤΕΣ|ΤΕΝΤΕΣ – ΟΜΠΡΕΛΕΣ', 'πουλάμε σκιά', 'orange yellow green', 'sb', 3, '', 'slab tight'],
];
/** By the look of the quarter, in place of the shops that go with it elsewhere. */
export const LOCAL = {
  // Ταχυδρομείου and the big square
  [PASALIMANI]: [
    ['ΚΑΦΕ|ΚΑΦΕΤΕΡΙΑ|ΕΣΠΡΕΣΟ ΜΠΑΡ', 'ο πρώτος από τους τρεις', 'cream teal black white', 'wtb', 12, 'cup', 'round brush thin'],
    ['ΚΑΦΕ|ΜΠΑΡ|ΚΑΦΕ ΜΠΑΡ', 'καρέκλες υπάρχουν, άδειες όχι', 'black gold teal', 'wtb', 8, 'word', 'thin brush round'],
    ['ΖΑΧΑΡΟΠΛΑΣΤΕΙΟ|ΓΛΥΚΑ|ΠΑΓΩΤΑ', 'η δίαιτα από Δευτέρα', 'rose mint cream', 'wt', 7, 'word', 'round brush lady'],
    ['ΚΑΦΕ – ΚΡΕΠΕΣ|ΚΑΦΕ – ΣΑΝΤΟΥΙΤΣ|ΓΛΥΚΑ – ΒΑΦΛΕΣ', 'ως τις 5 το πρωί', 'yellow red orange', 'wt', 5, 'word', 'fat comic round'],
    ['ΕΝΔΥΜΑΤΑ|ΥΠΟΔΗΜΑΤΑ|ΤΣΑΝΤΕΣ', '', 'white black rose', 'wb', 7, '', 'thin lady'],
  ],
  // under the hill, round the theatre
  [MIKROLIMANO]: [
    ['ΤΑΒΕΡΝΑ|ΜΕΖΕΔΟΠΩΛΕΙΟ|ΟΥΖΕΡΙ', 'πλατεία, δεύτερη σειρά', 'cream brown wine azure', 'wtb', 12, '', 'brush didot slab lady', 'dishes'],
    ['ΤΣΙΠΟΥΡΑΔΙΚΟ|ΤΣΙΠΟΥΡΟ – ΜΕΖΕΣ|ΟΥΖΕΡΙ', 'με ή χωρίς, δεν κρίνουμε', 'azure cream wine', 'wtb', 10, '', 'didot brush', 'dishes'],
    ['ΚΑΦΕΝΕΙΟ|ΜΕΖΕΔΕΣ', 'με ζωντανή μουσική, δυστυχώς', 'cream azure brown', 'wt', 5, '', 'didot brush', 'dishes'],
  ],
  // the southern way out to the plain
  [PORT]: [
    ['ΓΕΩΡΓΙΚΑ ΜΗΧΑΝΗΜΑΤΑ|ΤΡΑΚΤΕΡ – ΑΝΤΑΛΛΑΚΤΙΚΑ|ΕΛΚΥΣΤΗΡΕΣ', 'δοκιμή στο χωράφι σας', 'green yellow red', 'sb', 9, '', 'slab tight fat'],
    ['ΣΠΟΡΟΙ|ΛΙΠΑΣΜΑΤΑ|ΦΥΤΩΡΙΟ', 'τα υπόλοιπα ο καιρός', 'leaf green yellow', 'sb', 7, '', 'slab tight'],
    ['ΑΡΔΕΥΤΙΚΑ|ΑΝΤΛΙΕΣ|ΠΟΤΙΣΤΙΚΑ', 'ρωτήστε και για βροχή', 'azure sky white', 'sb', 6, '', 'tight plain'],
    ['ΕΛΑΣΤΙΚΑ|ΒΟΥΛΚΑΝΙΖΑΤΕΡ', 'και μεγάλα, και πολύ μεγάλα', 'yellow red blue', 's', 7, '', 'tight fat'],
  ],
};
