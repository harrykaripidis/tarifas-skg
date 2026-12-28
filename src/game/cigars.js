// Cigars. Every kiosk has them (street/kiosk.js), and so has the street seller at a red light (seller.js). Whoever buys a box smokes those instead of cigarettes until the last one is lit: the same key, the
// same hand, only thicker, slower and with more smoke (cab/smoke.js). They do nothing for the driver but that.
import { bought, PRICES } from './bought.js';
import { ALONE, quiet, RED, THERE } from './carols.js';

export const NEAR = 16; // metres from the middle of the cab to that of the kiosk: across the pavement and whoever has parked there, and a little further along
const AGAIN = 3 * 60, APART = 20 * 60; // seconds that whoever has just refused is left alone, and that nobody is asked who only stands at a red light

/** What the one in the kiosk says. again: to a driver who has had some before. */
export const SAY = {
  cigar: ['Τσιγάρα τελείωσαν. Πούρα έχω, οκτώ ευρώ τα τρία.'],
  again: ['Τα γνωστά; Οκτώ ευρώ. Καλά πάνε οι κούρσες.'],
  cigar_sold: ['Δεν τα ρουφάμε μέσα. Άλλες οδηγίες δεν δίνουμε.'], // it says so on his window (world/kiosk.js)
  no: ['Καλά κάνετε. Το γράφει και στο κουτί.'],
  late: ['Σκεφτείτε το. Εγώ εδώ μένω.'],
  left: ['Κι εγώ που βγήκα από το περίπτερο.'],
};
export const TAKE = 'Τα παίρνω', REFUSE = 'Το έχω κόψει'; // on the buttons
export const YES = /(^| )(παιρνω|παρω|δωσ\S*|φερ\S*|βαλ\S*|πουρ\S*)( |$)/; // said to him that is a yes
/** When the last one is gone. */
export const HINT = 'Τέλος τα πούρα. Έχουν τα περίπτερα';

/** Whether he comes out to a cab that has stopped there, or why not. red: it only stands there because of a light, and for how long still is long enough; met: seconds since he, or another of them, last asked, since: since the driver last refused. The rest as in carols.js. */
export function may({ money, red, long, met, since, alone, ...now }, has = bought) {
  if (has.cigars) return 'has some';
  if (money < PRICES.cigar) return 'no money';
  if (since < AGAIN || (red && met < APART)) return 'too soon';
  if (red && alone < ALONE) return 'somebody was just there';
  return quiet(now, red ? RED : THERE) || (red && !long ? 'green' : '');
}
