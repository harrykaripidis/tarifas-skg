// They are on the road or in the queue, and the page is about to be another one.
export const GOING = 'tarifas-going';
/** An event of the window: the page is about to load once more by itself. */
export const ANEW = 'tarifas-anew';
/** The next page takes them to the street without a press, as they have pressed already: the same one anew (level.js), or that of another city (game/licence.js). */
export function goOn() {
  try {
    sessionStorage.setItem(GOING, 1);
  } catch {}
}
