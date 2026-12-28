// The page «Κατάταξη» of the menu: the first ten of those who drive now, by what they have taken today and by their stars. It goes on changing while somebody looks at it.
import { el, euro } from './bits.js';

const SURE = 5; // rides before anybody has a place among the stars (server/top.ts)
const LISTS = [
  { id: 'euros', name: 'Εισπράξεις', what: 'Από τις 6 το πρωί', shown: euro, none: 'Μπαίνετε με την πρώτη κούρσα.' },
  { id: 'stars', name: 'Αστέρια', what: 'Μέσος όρος στις 30 τελευταίες κούρσες', shown: (n) => `★ ${n.toFixed(2).replace('.', ',')}`, none: `Μπαίνετε μετά από ${SURE} κούρσες.` },
];
const row = (place, who, value, cls = '') => `<li${cls && ` class="${cls}"`}><b>${place}</b><span>${who}</span><i>${value}</i></li>`;

/** One of the two. mine: the number of our own taxi. */
export function list({ name, what, shown, none }, { list, of, me }, mine) {
  const rows = list.map(([n, value], i) => (n === mine ? row(i + 1, 'Εσείς', shown(value), 'me') : row(i + 1, `Ταξί ${n}`, shown(value))));
  if (me && me[0] > list.length) rows.push(row(me[0], 'Εσείς', shown(me[1]), 'me below'));
  return `<h3>${name}</h3><p>${what}</p>${rows.length ? `<ol>${rows.join('')}</ol>` : ''}${me ? '' : `<p>${none}</p>`}`;
}
/** sheets: where it opens (sheet.js), out of the button `from`. top: game/top.js. mine(): the number of our own taxi. */
export function top(sheets, from, top, mine) {
  const e = sheets.show('top', from, `<div class="page"><h2>Κατάταξη</h2><p>Όσοι οδηγούν τώρα στην πόλη.</p><div></div></div>`), into = e.querySelector('.page > div');
  const both = LISTS.map(() => into.appendChild(el('section', '')));
  const draw = () => LISTS.forEach((l, i) => {
    const html = list(l, top.last[l.id], mine());
    if (both[i].was !== html) both[i].innerHTML = both[i].was = html;
  });
  draw();
  top.onChange = draw;
  sheets.gone = () => (top.onChange = null);
  return e;
}
