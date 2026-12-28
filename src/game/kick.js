// «Κατεβείτε εδώ.» The driver wants a passenger out who has not arrived. A key or the button on their note only asks whether that is meant, with the two buttons of answers.js: a slip of the finger throws nobody out.
// Far from where they wanted to go they pay nothing and leave one star. That is also what a spoken «κατέβα» costs (out.js). «Δεν πάω» to somebody who has just said where to costs nothing the first time, and the same from the second passenger in a row: see refuse.js. Whoever leaves by themselves after too many crashes (bumps.js) leaves one star too: money is for the service, stars are for how people are treated.
import { means } from './answers.js';
import { doubts, sends } from './out.js';

const SURE = 6; // seconds to say so. Nothing said is a no
export const STAR = 1; // what they leave, as after the worst of rides: 5,0 becomes 4,0 with three rides behind one, and 4,9 with thirty
const yes = means(/(^| )(κατεβ\S*|εξω|βγε\S*|βγαιν\S*|out)( |$)/);
const shown = (n) => n.toFixed(1).replace('.', ',');

/** What the stars of the driver would come to with one more of these. */
export const after = (stars) => {
  const kept = stars.slice(-29); // and this one: see `rating` in fares.js
  return (kept.reduce((a, b) => a + b, 0) + STAR) / (kept.length + 1);
};
/** The same for a button of the driver f (fares.js). */
export const price = (f) => `★ ${shown(f.rating)} → ${shown(after(f.stars))}`;

/** Asks the driver f (fares.js) whether they mean it. by: key, button or voice. False if there is nothing to ask: nobody is in the cab, they are getting out already, or something else has to be answered first. On the first ride of all, which is a lesson, neither key nor button does it. */
export function kick(f, by) {
  const { ride: R, answers, g: { hud, record } } = f;
  if (f.state !== 'ride' || R.first || R.out || f.sure || f.refusal.step || answers.now?.window) return false;
  const near = f.here, sign = near ? 'Να κατεβεί εδώ; Πληρώνει κανονικά' : 'Να κατεβεί εδώ; Δεν θα πληρώσει';
  record.note('kick', { by, near });
  f.sign(sign, 1e3);
  const q = (f.sure = answers.ask({
    to: 'kick', own: true, says: [near ? 'Να κατεβεί' : `Να κατεβεί, ${price(f)}`, 'Όχι'], silent: 1, secs: SURE,
    hears: (text, says) => sends(text, f.here) || (yes(text, says) ?? (doubts(text, true) || undefined)),
    give: (i, how) => {
      f.sure = null;
      if (f.asking === q) f.asking = null;
      if (hud.last === sign) f.sign('', 0); // unless there is another one by now
      if (!i) f.out(how === 'voice' ? how : by);
    },
  }));
  f.asking ??= q; // the passenger brings nothing up meanwhile
  return true;
}
