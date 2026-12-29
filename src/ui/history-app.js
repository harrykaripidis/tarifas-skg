// The «Ταξιλόγιο» screen of the in-game phone: the same passenger history as the menu page, inside the phone.
import { CLEAR, EMPTY, SURE, ride, summary } from './passengers.js';

export const APP_NAME = 'Ταξιλόγιο';
export const HEAD = 'Ιστορικό πελατών';

const listOf = (entries) => (Array.isArray(entries) ? entries : []);

/** Pure HTML of the history screen: header, summary, rides or the empty note, and the clear button. */
export function historyHtml(entries = [], options = {}) {
  const { clearable = true } = options || {};
  const all = listOf(entries);
  const body = all.length
    ? `${summary(all)}<ul class="rides">${all.map((entry) => ride(entry)).join('')}</ul>${clearable ? `<button class="home clear" type="button" aria-live="polite">${CLEAR}</button>` : ''}`
    : `<p class="empty">${EMPTY}</p>`;
  return `<div class="history-app"><header class="app-head"><h2 class="app-title">${APP_NAME}</h2><p class="app-sub">${HEAD}</p></header>${body}</div>`;
}

/**
 * page: DOM element (the phone screen body).
 * options.list: array OR function returning an array of entries, newest first.
 * options.clear: optional function; called only after a confirmed second click on clear; then re-render empty.
 * Returns a cleanup function that removes the listeners it added.
 */
export function historyApp(page, options = {}) {
  const { list, clear } = options || {};
  if (!page) return () => {};
  const canClear = typeof clear === 'function';
  let asking = false, cleared = false;

  const entries = () => {
    if (cleared) return [];
    const value = typeof list === 'function' ? list() : list;
    return Array.isArray(value) ? value : [];
  };
  const draw = () => {
    asking = false;
    page.innerHTML = historyHtml(entries(), { clearable: canClear });
  };
  const unask = () => {
    if (!asking) return;
    asking = false;
    const b = page.querySelector?.('.clear');
    if (!b) return;
    b.textContent = CLEAR;
    b.classList?.remove('ask');
    if (b.dataset) delete b.dataset.ask;
    b.setAttribute?.('aria-pressed', 'false');
  };
  const ask = (b) => {
    asking = true;
    b.textContent = SURE;
    b.classList?.add('ask');
    if (b.dataset) b.dataset.ask = '1';
    b.setAttribute?.('aria-pressed', 'true');
  };
  const click = (ev) => {
    const b = ev?.target?.closest?.('.clear');
    if (!b) return unask();
    if (!canClear) return;
    if (!asking) return ask(b);
    asking = false;
    b.classList?.remove('ask');
    if (b.dataset) delete b.dataset.ask;
    b.setAttribute?.('aria-pressed', 'false');
    clear();
    cleared = true;
    draw();
    page.focus?.({ preventScroll: true });
  };
  const focusout = (ev) => {
    if (ev?.target?.closest?.('.clear')) unask();
  };

  page.classList?.add?.('phone-history');
  page.addEventListener?.('click', click);
  page.addEventListener?.('focusout', focusout);
  draw();
  return () => {
    page.removeEventListener?.('click', click);
    page.removeEventListener?.('focusout', focusout);
    page.classList?.remove?.('phone-history');
  };
}
