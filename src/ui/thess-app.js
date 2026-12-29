// The ThessTarifas app of the in-game phone: pickup requests from passengers nearby.
// It takes plain state and callbacks; the game decides what a request is and for how long.
import { bare, esc } from './bits.js';

export const APP_NAME = 'ThessTarifas';
const TAGLINE = 'Ειδοποιήσεις για επιβάτες κοντά σας';
const PICKUP_NOTE = 'Πηγαίνετε να παραλάβετε τον επιβάτη';

const shown = (value, fallback) => {
  if (value === undefined || value === null) return fallback;
  const s = String(value);
  return s.trim() ? esc(s) : fallback;
};
const seconds = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
};
const hasClass = (node, name) => {
  if (!node) return false;
  const list = node.classList;
  if (list && typeof list.contains === 'function') return list.contains(name);
  const names = node.className;
  return typeof names === 'string' && names.split(/\s+/).includes(name);
};
const closest = (node, name) => {
  if (node && typeof node.closest === 'function') {
    try {
      const hit = node.closest(`.${name}`);
      if (hit) return hit;
    } catch {
      // a partial DOM: fall back to walking up from here
    }
  }
  for (let e = node, i = 0; e && i < 64; i++) {
    if (hasClass(e, name)) return e;
    e = e.parentElement || e.parentNode || null;
  }
  return null;
};

export function thessHtml(state = {}) {
  const s = state && typeof state === 'object' ? state : {};
  const enabled = !!s.enabled;
  const req = enabled && s.request && typeof s.request === 'object' ? s.request : null;
  const label = enabled ? 'Ενεργή' : 'Κλειστή';
  const head = `<header class="app-head"><h3>${APP_NAME}</h3><p class="app-sub">${TAGLINE}</p><button type="button" class="thess-toggle toggle" role="switch" aria-checked="${enabled}" aria-label="Ειδοποιήσεις επιβατών"><span class="toggle-label">${label}</span><i aria-hidden="true"></i></button></header>`;
  let body;
  if (!enabled) {
    body = '<p class="thess-status off" role="status">Η εφαρμογή είναι κλειστή</p><p class="thess-hint">Ανοίξτε την εφαρμογή για να δέχεστε αιτήματα επιβατών κοντά σας.</p>';
  } else if (!req) {
    body = '<p class="thess-status waiting" role="status">Αναμονή για νέο επιβάτη…</p>';
  } else {
    const name = shown(req.name, 'Επιβάτης'), street = shown(req.street, 'Άγνωστη διεύθυνση'), left = seconds(req.remaining);
    const dest = req.dest && typeof req.dest === 'object' ? req.dest : null;
    const place = dest && dest.el != null ? bare(String(dest.el)).trim() : '';
    const to = dest ? shown(place, 'Άγνωστος προορισμός') : 'Καθορίζεται…';
    body = `<article class="request on" role="alert"><p class="who">${name}</p><p class="leg-label">Παραλαβή</p><p class="where">${street}</p><p class="leg-label">Προορισμός</p><p class="to${dest ? '' : ' pending'}">${to}</p><p class="remaining"><b>${left}</b> δευτ.</p><p class="accept-note">${PICKUP_NOTE}</p><button type="button" class="cancel">Ακύρωση</button></article>`;
  }
  return `<section class="thess-app${enabled ? ' on' : ''}" data-enabled="${enabled}" aria-label="${APP_NAME}">${head}${body}</section>`;
}

export function thessApp(page, { state = () => ({}), onToggle, onDismiss } = {}) {
  const read = () => {
    const value = typeof state === 'function' ? state() : state;
    return value && typeof value === 'object' ? value : {};
  };
  let dead = false;
  const refresh = () => {
    if (dead || !page) return;
    page.innerHTML = thessHtml(read());
  };
  const onClick = (event) => {
    if (dead || !page) return;
    const target = event && 'target' in event ? event.target : event;
    if (closest(target, 'thess-toggle')) {
      onToggle?.(!read().enabled);
      refresh();
    } else if (closest(target, 'cancel')) {
      onDismiss?.();
      refresh();
    }
  };
  const listening = !!page && typeof page.addEventListener === 'function';
  if (listening) page.addEventListener('click', onClick);
  refresh();
  return {
    refresh,
    destroy() {
      if (dead) return;
      dead = true;
      if (listening && typeof page.removeEventListener === 'function') page.removeEventListener('click', onClick);
    },
  };
}
