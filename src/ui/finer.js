// The finer of the two passes, where one picks how long the plain one lasts: a ticket of its own, under those buttons on the page behind the menu and over them in the queue.
// The server says what it is called, what comes with it and what it costs (src/game/fine.js). A page where it is not for sale knows nothing of it.
import { lasts } from '../game/lasts.js';
import { REAL, euros } from './pay.js';

const CREST = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.2"/><path d="M2.5 10.5h7.4M14.1 10.5h7.4M12 14.4v7.4"/></svg>'; // our own: a steering wheel

/** An empty one. */
export const TICKET = `<button class="ticket fine" hidden><span><b>${CREST}<span></span></b><i></i></span><em><span></span><small></small><small>${REAL}</small></em></button>`;

/** Writes on the tickets inside e, or hides them. */
export function finer(e, ...what) {
  for (const t of e.querySelectorAll('.ticket.fine')) write(t, ...what);
}
/** The same for one. fine: { cents, hours, name, brief }. busy: the way to the payment is opening. first: it stands over the plain ones, so there is nothing yet that it could be the same as. */
export function write(t, fine, busy, first) {
  if (!t) return;
  t.hidden = !fine;
  if (!fine) return;
  const put = (s, text) => (t.querySelector(s).textContent = text);
  put('b span', fine.name);
  put('i', busy ? 'Ανοίγει…' : `${first ? 'Χωρίς ουρά' : 'Τα ίδια'}, ${fine.brief}.`);
  put('em span', euros(fine.cents));
  put('small', lasts(fine.hours));
}
