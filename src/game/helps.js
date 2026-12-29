// How often somebody may still ask «Πού στρίβω;» today: five times, and each is for a whole ride (the owner's word of 29 December 2026). Whoever has a GPS may ask as often as they like, also while it is off.
// Kept in the browser, so that neither a reload nor a new game brings any back. A new day begins at midnight in Athens.
import { bought } from './bought.js';

export const MOST = 5;
const STORE = 'tarifas-helps', day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens' });

function used(now) {
  try {
    const { day: on, n } = JSON.parse(localStorage.getItem(STORE)) || {};
    return on === day.format(now) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}
/** How many are left. */
export const helps = (now = Date.now()) => (bought.has.has('gps') ? Infinity : Math.max(0, MOST - used(now)));
/** One of them is taken. False when there is none. */
export function help(now = Date.now()) {
  const left = helps(now);
  if (left === Infinity) return true;
  if (!left) return false;
  try {
    localStorage.setItem(STORE, JSON.stringify({ day: day.format(now), n: used(now) + 1 }));
  } catch {}
  return true;
}
