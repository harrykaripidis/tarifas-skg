// The page where one changes the keys of the keyboard: choose what an action does, press the key wanted.
// Esc leaves it as it was, Delete takes the key away, and a key that another action has swaps with it.
import { ACTIONS, GROUPS, bind, codes, keyName, label, resetAll, setCapturing, subscribe, unbind } from '../game/hotkeys.js';
import { el } from './bits.js';

/** What one key pressed while the page waits for one does. */
export function captureKey(action, { key, code, repeat, ctrlKey, metaKey, altKey }) {
  if (repeat) return { kind: 'ignore', action };
  if (key === 'Escape' || code === 'Escape') return { kind: 'cancel', action };
  if (key === 'Delete' || key === 'Backspace' || code === 'Delete' || code === 'Backspace') {
    unbind(action);
    return { kind: 'unbind', action };
  }
  if (ctrlKey || metaKey || altKey) return { kind: 'reject', action, why: 'reserved', code };
  const done = bind(action, code);
  return done.ok ? { kind: 'set', action, code, ...done } : { kind: 'reject', action, why: done.why, code };
}
/** What the page says under the keys after one was pressed. */
export function captureMessage(result) {
  if (!result || result.kind === 'cancel' || result.kind === 'ignore') return '';
  const name = ACTIONS.find((a) => a.id === result.action)?.name || '';
  if (result.kind === 'unbind') return `Το «${name}» ξεκλειδώθηκε.`;
  if (result.kind === 'reject') return result.why === 'reserved' ? `Το ${keyName(result.code)} είναι δεσμευμένο για το παιχνίδι. Διαλέξτε άλλο.` : 'Αυτό το πλήκτρο δεν μπορεί να χρησιμοποιηθεί. Διαλέξτε άλλο.';
  if (result.kind !== 'set' || result.same) return '';
  if (result.swapped) {
    const other = ACTIONS.find((a) => a.id === result.swapped)?.name || result.swapped;
    return result.old ? `Το «${name}» είναι τώρα ${label(result.action)}. Το ${keyName(result.old)} πήγε στο «${other}».` : `Το ${keyName(result.code)} ήταν στο «${other}» και τώρα είναι στο «${name}».`;
  }
  return `Το «${name}» είναι τώρα ${label(result.action)}.`;
}

/** Builds the page where one changes the keys inside `page` (an element with class page), and returns what stops it listening. */
export function keysView(page) {
  page.classList.add('hotkeys');
  page.innerHTML = `<h2>Πλήκτρα πληκτρολογίου</h2>
    <p>Διαλέξτε μια ενέργεια και πατήστε το πλήκτρο που θέλετε. Ό,τι αλλάζει μένει στον browser αυτόν.</p>
    <p class="says" role="status"></p><div class="keyrows"></div><button class="home">Όλα όπως ήταν</button>
    <p class="small">Τα <kbd>Esc</kbd>, <kbd>Enter</kbd>, <kbd>Tab</kbd>, <kbd>+</kbd> και <kbd>−</kbd> μένουν πάντα όπως είναι. Με <kbd>Delete</kbd> ξεκλειδώνετε μια ενέργεια.</p>`;
  const says = page.querySelector('.says'), list = page.querySelector('.keyrows'), rows = {};
  for (const g of GROUPS) {
    const group = ACTIONS.filter((a) => a.group === g);
    if (!group.length) continue;
    list.append(el('h3', '', g));
    for (const a of group) {
      const b = (rows[a.id] = el('button', 'keyrow', `<span>${a.name}</span><span class="keyset"></span>`));
      b.type = 'button';
      b.onclick = () => (b.blur(), ask(asking === a.id ? null : a.id)); // or its own space bar would press it again
      list.append(b);
    }
  }
  let asking = null;
  const tell = (text) => (says.textContent = text);
  const refresh = () => {
    for (const a of ACTIONS) {
      const b = rows[a.id], keys = b.querySelector('.keyset'), mine = codes(a.id);
      keys.innerHTML = mine.length ? mine.map((c) => `<kbd>${keyName(c)}</kbd>`).join('') : '<span class="none">—</span>';
      b.setAttribute('aria-pressed', asking === a.id);
    }
  };
  const stop = () => {
    asking = null;
    setCapturing(false);
    refresh();
  };
  const ask = (id) => {
    stop();
    if (!id) return;
    asking = id;
    setCapturing(true);
    refresh();
    tell('Πατήστε το πλήκτρο… (Esc για άκυρο, Delete για ξεκλείδωμα)');
  };
  const onKey = (ev) => {
    if (!asking) return;
    ev.preventDefault();
    ev.stopImmediatePropagation(); // no other key does anything now, nor closes this page with Esc
    const res = captureKey(asking, ev);
    if (res.kind === 'ignore') return;
    if (res.kind === 'cancel') return stop(), tell('');
    if (res.kind === 'reject') return refresh(), tell(captureMessage(res)); // still waiting for a key
    stop();
    tell(captureMessage(res));
  };
  window.addEventListener('keydown', onKey, true);
  page.querySelector('.home').onclick = () => (stop(), resetAll(), refresh(), tell('Όλα είναι όπως στην αρχή.'));
  const off = subscribe(() => (page.isConnected ? refresh() : off())); // changes made here, and any from elsewhere
  refresh();
  return () => (window.removeEventListener('keydown', onKey, true), stop(), off());
}

/** sheets: where it opens, out of the button `from`. street: what there is only at the wheel, for the way back. */
export function keysPage(sheets, from, { street } = {}) {
  const e = sheets.show('hotkeys', from, '<div class="page"></div>'), page = e.querySelector('.page');
  const stopView = keysView(page);
  if (street) e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
  sheets.gone = stopView;
  return e;
}
