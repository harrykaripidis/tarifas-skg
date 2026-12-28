// What the menu says to whoever is about to begin from nothing, over the button that does it. On 27 Dec 2026 a driver lost their money, their stars and the GPS that they had saved up for:
// it said that the old shift was going to be deleted, and they had wanted a new shift, not a new life.
import { bought, called } from '../game/bought.js';
import { euro } from './bits.js';

const LONG = 600; // seconds of driving: whoever has less than that behind them loses nothing worth a warning
const MOST = 3; // things by name: the dearest, the rest goes without saying
const and = (all) => (all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} και ${all.at(-1)}`);
const small = (name) => (name === name.toUpperCase() ? name : name.toLowerCase()); // in the middle of a sentence. A GPS stays one

/** Null: there is no need to say anything. was: the shift to go back to (last.js). cities: how many one can drive in, for the money is the same in all of them. */
export function anew({ money = 0, stars = [], secs = 0 }, cities = 1, things = bought.lasting) {
  if (secs <= LONG) return null;
  const all = [money > 0 && `τα ${euro(money)}`, stars.length && 'τα αστέρια σας', things.length && `ό,τι έχετε αγοράσει (${things.slice(0, MOST).map((id) => small(called(id))).join(', ')}${things.length > MOST ? '…' : ''})`].filter(Boolean);
  if (!all.length) return 'Ξεκινάτε από την αρχή. Η παλιά βάρδια σβήνεται μόλις πατήσετε το κουμπί.';
  return `Ξεκινάτε από το μηδέν${['', '', ' και στις δύο πόλεις'][cities] ?? ' σε όλες τις πόλεις'}: ${all.length === 1 && things.length ? 'θα σβηστεί' : 'θα σβηστούν'} ${and(all)}.`;
}
