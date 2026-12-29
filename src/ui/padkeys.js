// The page where one changes which button of a standard controller does what (pad.js, game/padkeys.js).
// Choose an action, press the controller button wanted; it swaps with the action that had it.
import { ACTIONS, subscribe } from '../game/padkeys.js';
import { el, esc } from './bits.js';

/** What the page says after a button was chosen. labels: physical button id -> what is printed on it. */
export function padMessage(result, labels = {}) {
  if (!result || !result.ok || result.same) return '';
  const name = ACTIONS.find((a) => a.id === result.action)?.name || result.action;
  const got = labels[result.physical] || result.physical;
  if (result.swapped) {
    const other = ACTIONS.find((a) => a.id === result.swapped)?.name || result.swapped;
    const old = labels[result.old] || result.old;
    return old ? `Το «${name}» είναι τώρα ${got}. Το ${old} πήγε στο «${other}».` : `Το ${got} ήταν στο «${other}» και τώρα είναι στο «${name}».`;
  }
  return `Το «${name}» είναι τώρα ${got}.`;
}

/** sheets: where it opens, from: the button that opened it, pad: the controller (ui/pad.js). */
export function padKeysPage(sheets, from, pad) {
  const e = sheets.show('padkeys', from, `<div class="page"><h2>Πλήκτρα χειριστηρίου</h2>
    <p>Διαλέξτε μια ενέργεια και πατήστε το κουμπί που θέλετε στο χειριστήριο. Αν το κουμπί κάνει ήδη κάτι άλλο, οι δύο ενέργειες ανταλλάσσονται. Ισχύει για χειριστήρια Xbox, DualShock 4, DualSense, Nintendo Switch και άλλα τυπικά χειριστήρια.</p>
    <p class="pad-device small" role="status"></p>
    <p class="says" role="status"></p>
    <div class="keyrows"></div>
    <button class="home" type="button">Όλα όπως ήταν</button>
    <p class="small">Οι αλλαγές μένουν στον browser αυτόν. Για πεντάλ, μοχλούς και τιμονιέρα δείτε τα «Κουμπιά και πεντάλ της τιμονιέρας».</p></div>`);
  const page = e.querySelector('.page'), says = page.querySelector('.says'), device = page.querySelector('.pad-device'), list = page.querySelector('.keyrows'), home = page.querySelector('.home'), rows = {};
  for (const a of ACTIONS) {
    const b = (rows[a.id] = el('button', 'keyrow', `<span>${esc(a.name)}</span><span class="keyset"></span>`));
    b.type = 'button';
    b.onclick = () => (b.blur(), ask(asking === a.id ? null : a.id));
    list.append(b);
  }
  let asking = null, dead = false;
  const labelsNow = () => pad.labels?.() || {};
  const physicalLabels = () => pad.describe?.()?.labels || {};
  const describe = () => {
    const info = pad.describe?.();
    if (!info) return 'Δεν υπάρχει συνδεδεμένο χειριστήριο. Συνδέστε ένα Xbox, DualShock 4, DualSense ή άλλο τυπικό χειριστήριο.';
    const kind = info.make || info.id || 'Χειριστήριο';
    return info.standard ? `Συνδεδεμένο: ${kind}.` : `Συνδεδεμένο: ${kind}. Το χειριστήριο δεν έχει τυπική διάταξη· για τιμονιέρα δείτε τα «Κουμπιά και πεντάλ της τιμονιέρας».`;
  };
  const refresh = () => {
    if (dead) return;
    const labels = labelsNow();
    device.textContent = describe();
    for (const a of ACTIONS) {
      const b = rows[a.id];
      if (!b) continue;
      b.querySelector('.keyset').innerHTML = `<kbd>${esc(labels[a.id] || '—')}</kbd>`;
      b.setAttribute('aria-pressed', asking === a.id);
    }
  };
  const stop = () => {
    asking = null;
    pad.remap?.(null);
  };
  const ask = (id) => {
    if (asking) pad.remap?.(null);
    asking = id && asking !== id ? id : null;
    says.textContent = asking ? 'Πατήστε ένα κουμπί στο χειριστήριο…' : '';
    if (asking) {
      pad.remap?.(asking, (res) => {
        if (dead) return;
        asking = null;
        const msg = padMessage(res, physicalLabels());
        refresh();
        says.textContent = msg || 'Το κουμπί δεν άλλαξε.';
      });
    }
    refresh();
  };
  home.onclick = () => {
    stop();
    pad.resetButtons?.();
    refresh();
    says.textContent = 'Όλα είναι όπως στην αρχή.';
  };
  const off = subscribe(() => refresh());
  refresh();
  sheets.gone = () => {
    dead = true;
    pad.remap?.(null);
    off?.();
  };
  return e;
}
