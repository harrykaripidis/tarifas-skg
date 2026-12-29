// The page «Ιστορικό πελατών» of the menu: the rides the driver remembers, newest first, with the passenger, the route, their review and what it paid.
import { esc, euro } from './bits.js';

export const EMPTY = 'Δεν υπάρχει ιστορικό ακόμη. Μόλις τελειώσετε μια κούρσα, θα εμφανιστεί εδώ ο επιβάτης, η διαδρομή και η κριτική του.';
export const CLEAR = 'Καθαρισμός ιστορικού';
export const SURE = 'Σίγουρα; Πατήστε ξανά για καθάρισμα';

const DATE = new Intl.DateTimeFormat('el-GR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Athens' });

const number = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0), clamp = (v) => Math.max(0, Math.min(5, number(v)));
const one = (v) => v.toLocaleString('el-GR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const rating = (s) => (Number.isInteger(s) ? String(s) : one(s));
const date = (at) => {
  if (!at) return null;
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? null : d;
};

/** The stars of one ride, with half a star when it is not whole, as on the receipt (hud.js). */
export const stars = (value) => {
  const r = clamp(value), full = Math.floor(r), half = r % 1 ? 1 : 0, rest = 5 - full - half;
  return `<p class="stars" role="img" aria-label="${esc(rating(r))} στα 5">${'★'.repeat(full)}${half ? '<span>★</span>' : ''}${rest ? `<i>${'☆'.repeat(rest)}</i>` : ''}</p>`;
};

/** How many rides there are, and the average of their stars: one figure after the comma, in Greek. */
export function summary(entries = []) {
  const list = Array.isArray(entries) ? entries : [];
  if (!list.length) return '';
  const rated = list.map((e) => Number(e?.stars)).filter((s) => Number.isFinite(s) && s > 0).map((s) => Math.min(5, s));
  const mean = rated.length ? rated.reduce((a, b) => a + b, 0) / rated.length : null;
  const count = list.length.toLocaleString('el-GR'), rides = list.length === 1 ? 'κούρσα' : 'κούρσες';
  return `<p class="sum">${count} ${rides} · μέση βαθμολογία <b>${mean === null ? '—' : `★ ${esc(one(mean))}`}</b></p>`;
}

/** One ride in the list. Everything anybody has written is text, and every gap is a dash. */
export function ride(entry = {}) {
  const e = entry || {}, special = !!e.special;
  const name = e.name === undefined || e.name === null || e.name === '' ? 'Άγνωστος επιβάτης' : e.name;
  const place = (v) => (v === undefined || v === null || v === '' ? '—' : esc(v));
  const review = e.review ? `<blockquote class="review">«${esc(e.review)}»</blockquote>` : '';
  const meta = [], d = date(e.at);
  if (d) meta.push(`<time datetime="${d.toISOString()}">${esc(DATE.format(d))}</time>`);
  if (e.city) meta.push(`<span class="city">${esc(e.city)}</span>`);
  const fare = Number(e.fare), tip = Number(e.tip);
  if (Number.isFinite(fare) && fare > 0) meta.push(`<span class="fare">Κούρσα ${euro(fare)}</span>`);
  if (Number.isFinite(tip) && tip > 0) meta.push(`<span class="tip">Τιπ ${euro(tip)}</span>`);
  return `<li class="ride${special ? ' special' : ''}">
    <div class="top"><b class="name">${esc(name)}</b>${special ? '<span class="special-tag">★ Ειδικός πελάτης</span>' : ''}${stars(e.stars)}</div>
    <p class="route"><span class="from">Από: ${place(e.from)}</span> <span class="arrow" aria-hidden="true">→</span> <span class="to">Προς: ${place(e.to)}</span></p>
    ${review}${meta.length ? `<p class="meta">${meta.join(' · ')}</p>` : ''}
  </li>`;
}

/**
 * sheets: Sheets-like with show(kind, from, html) returning an element containing `.page` (like ui/career.js, ui/news.js).
 * from: DOM button that opened it.
 * options.list: array OR function returning array of entries, newest first.
 * options.clear: optional function; called only after a confirmed second click on clear button; then re-render.
 * Entry: { name, stars, from, to, review, fare, tip, at, special?, guest?, city? }
 */
export function passengerHistory(sheets, from, { list, clear } = {}) {
  const e = sheets.show('passengers', from, '<div class="page"><h2>Ιστορικό πελατών</h2><div class="body"></div></div>');
  const page = e.querySelector('.page'), body = e.querySelector('.body');
  let asking = false, cleared = false;
  const entries = () => {
    if (cleared) return [];
    const value = typeof list === 'function' ? list() : list;
    return Array.isArray(value) ? value : [];
  };
  const draw = () => {
    asking = false;
    const all = entries();
    body.innerHTML = all.length
      ? `${summary(all)}<ul class="rides">${all.map((entry) => ride(entry)).join('')}</ul>${typeof clear === 'function' ? `<button class="home clear" type="button">${CLEAR}</button>` : ''}`
      : `<p class="empty">${EMPTY}</p>`;
  };
  const unask = () => {
    if (!asking) return;
    asking = false;
    const b = body.querySelector('.clear');
    if (!b) return;
    b.textContent = CLEAR;
    b.classList.remove('ask');
  };
  const click = (ev) => {
    const b = ev.target?.closest?.('.clear');
    if (!b) return unask();
    if (!asking) {
      asking = true;
      b.textContent = SURE;
      b.classList.add('ask');
      return;
    }
    asking = false;
    b.classList.remove('ask');
    clear();
    cleared = true;
    draw();
    page.focus?.({ preventScroll: true });
  };
  page.tabIndex = -1;
  page.addEventListener('click', click);
  page.addEventListener('focusout', (ev) => ev.target?.closest?.('.clear') && unask());
  draw();
  return e;
}
