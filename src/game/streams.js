// Whoever shows the game live on Twitch: a button that leads to all of them, on the first page (ui/menu.js) and in the queue (ui/door.js), only while there is at least one. The server knows how many (app/live/twitch.ts).
export const STREAMS = 'https://www.twitch.tv/directory/category/tarifas';
const MANY = 3; // from so many on it says how many: one or two are no crowd
/** What it says. short: among the small links, where a word more would be another line. */
export const says = (n, short) => (short ? (n >= MANY ? `Twitch: ${n} live` : 'Twitch live') : `${n >= MANY ? n + ' live' : 'Live'} τώρα στο Twitch`);
/** The button, hidden until somebody streams. In a tab of its own, so that nobody loses the page, or their place. more: what stands under it, in HTML. */
export const watch = (more = '') => `<a class="tv" href="${STREAMS}" target="_blank" rel="noopener" hidden><b></b>${more}</a>`;
/** n: how many stream now. The link stays the same one, or a press would be lost. */
export function tell(a, n, short) {
  a.hidden = !n;
  const b = a.querySelector('b'), text = n ? says(n, short) : '';
  if (b && b.textContent !== text) b.textContent = text;
}
