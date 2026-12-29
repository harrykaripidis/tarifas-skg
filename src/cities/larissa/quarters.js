// The parts of Larissa that one knows without reading a street sign: which look each has (src/world/quarters.js), where it is, and what it does in its own way. A place belongs to the first ring it is in.
import { EXARCHIA, KOLONAKI, KOUKAKI, MIKROLIMANO, PASALIMANI, PORT, SMYRNI } from '../../world/looks.js';

const FIR = 0x2f5c46, CREAM = 0xf1e8d6, INK = 0x22262a, BRICK = 0xb4482f;
/** Frost in winter and no sea: nobody plants a palm along these streets. */
const palms = 0;
/** People dress for the evening here: the squares are full of them until late. */
const COATS = { top: [0x15161a, 0x2a2c33, 0x8d8a84, 0xe9e2d2, 0x6d2430, 0xb98f5e, 0x24304a], legs: [0x15161a, 0x1d2027, 0x2b3a57], bag: 0.45, coat: 0.6 };

export default [
  // under the Φρούριο, round Βενιζέλου and the theatre: tavernas and τσίπουρο
  [MIKROLIMANO, [[-400, -330], [-300, -390], [-180, -330], [-95, -200], [-90, -95], [-190, -70], [-330, -140], [-400, -230]], {
    palms, paint: [0xe8d5a8, 0xdcb27c, 0xefe3cb, 0xd99a6c, 0xe6c79a, 0xcfc4ae, 0xc98a6a], awnings: [0.7, [CREAM, BRICK, FIR, 0xd9a441], true],
    dishes: [['ΤΣΙΠΟΥΡΟ', 'με γλυκάνισο', 'ή χωρίς', 'αυτό ρωτάνε'], ['ΣΗΜΕΡΑ', 'κοντοσούβλι', 'λουκάνικο', 'και βλέπουμε'], ['ΜΕΖΕΔΕΣ', 'φέτα ψητή', 'πιπεριές', 'κι άλλο τσίπουρο']],
    wear: COATS,
  }],
  // Κεντρική Πλατεία, Ταχυδρομείου and what lies between: one café beside the other
  [PASALIMANI, [[-60, -110], [110, -120], [160, -40], [290, 110], [290, 240], [170, 250], [120, 90], [-60, 20]], {
    palms, paint: [0xefe8da, 0xe6dcc8, 0xd9d2c2, 0xf3eee3, 0xcfd2cf, 0xe9ddc6], awnings: [0.8, [CREAM, INK, 0xe6dcc6, INK, 0x7a2430], false],
    dishes: [['ΚΑΦΕΣ', 'φρέντο', 'κι άλλος φρέντο', 'μέχρι το βράδυ'], ['ΣΗΜΕΡΑ', 'σαράντα βαθμοί', 'κρύος καφές', 'σκιά'], ['ΧΑΛΒΑΣ', 'σαπουνέ', 'ζεστός', 'με κανέλα']],
    wear: COATS,
  }],
  // the shops: Κύπρου, Κούμα, Παναγούλη, Παπακυριαζή
  [KOLONAKI, [[-250, -90], [-90, -95], [-60, -110], [110, -130], [330, -90], [360, 120], [290, 330], [60, 340], [-130, 300], [-250, 110]], { paint: [0xefe6d4, 0xe8dac0, 0xf2ece0, 0xdcd4c4, 0xd6cfc2, 0xecdcc0], wear: COATS }],
  // round the railway
  [PORT, [[250, 830], [720, 780], [820, 1010], [640, 1180], [300, 1090]]],
  // the students of the ΤΕΙ and of medicine
  [EXARCHIA, [[-2900, 400], [-2150, 420], [-2150, 760], [-2900, 760]], { sheets: [['ΣΗΜΕΙΩΣΕΙΣ', 'από όποιον πέρασε'], ['ΕΝΟΙΚΙΑΖΕΤΑΙ', 'με κλιματιστικό']] }],
  // Νέα Σμύρνη and Φιλιππούπολη: low houses with yards, which refugees built
  [SMYRNI, [[800, -1300], [1300, -1300], [1350, -850], [1000, -780], [780, -950]]],
  [SMYRNI, [[-2050, 500], [-1420, 520], [-1420, 860], [-2050, 900]]],
  // Νεάπολη, Άγιος Κωνσταντίνος, Χαραυγή and Αβέρωφ: flats of the seventies and eighties
  [KOUKAKI, [[-1950, 1150], [-1200, 1100], [-1100, 2300], [-1900, 2400]]],
  [KOUKAKI, [[420, -100], [1000, -100], [1050, 480], [430, 520]]],
  [KOUKAKI, [[900, 1200], [1600, 1200], [1700, 3400], [1000, 3400]]],
];
