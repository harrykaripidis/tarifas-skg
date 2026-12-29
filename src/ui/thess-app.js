// The ThessTarifas app of the in-game phone: pending customer requests one may accept or reject, and the active pickup.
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
const attr = (value) => esc(value).replace(/"/g, '&quot;');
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
const dataOf = (node, name) => {
  if (!node || !name.startsWith('data-')) return null;
  if (typeof node.getAttribute === 'function') {
    const value = node.getAttribute(name);
    if (value !== null && value !== undefined) return String(value);
  }
  const key = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  if (node.dataset && node.dataset[key] !== undefined && node.dataset[key] !== null) return String(node.dataset[key]);
  return null;
};

const legs = (req) => {
  const dest = req.dest && typeof req.dest === 'object' ? req.dest : null;
  const place = dest && dest.el != null ? bare(String(dest.el)).trim() : '';
  return {
    name: shown(req.name, 'Επιβάτης'),
    street: shown(req.street, 'Άγνωστη διεύθυνση'),
    dest,
    to: dest ? shown(place, 'Άγνωστος προορισμός') : 'Καθορίζεται…',
  };
};

const activeCard = (req, accepted) => {
  const l = legs(req);
  const hideTimer = accepted && (req.remaining === null || req.remaining === undefined);
  const timer = hideTimer ? '' : `<p class="remaining"><b>${seconds(req.remaining)}</b> δευτ.</p>`;
  return `<article class="request on"${req.id != null ? ` data-id="${attr(req.id)}"` : ''}><p class="who">${l.name}</p><p class="leg-label">Παραλαβή</p><p class="where">${l.street}</p><p class="leg-label">Προορισμός</p><p class="to${l.dest ? '' : ' pending'}">${l.to}</p>${timer}<p class="accept-note">${PICKUP_NOTE}</p><button type="button" class="cancel">Ακύρωση</button></article>`;
};

const offerCard = (req, locked) => {
  const l = legs(req), id = req.id != null ? String(req.id) : '';
  return `<article class="request offer"${id ? ` data-id="${attr(id)}"` : ''}><p class="who">${l.name}</p><p class="leg-label">Παραλαβή</p><p class="where">${l.street}</p><p class="leg-label">Προορισμός</p><p class="to${l.dest ? '' : ' pending'}">${l.to}</p><p class="remaining"><b>${seconds(req.remaining)}</b> δευτ.</p><div class="offer-actions"><button type="button" class="accept" data-id="${attr(id)}"${locked ? ' disabled' : ''}>Αποδοχή</button><button type="button" class="reject" data-id="${attr(id)}">Απόρριψη</button></div></article>`;
};

export function thessHtml(state = {}) {
  const s = state && typeof state === 'object' ? state : {};
  const enabled = !!s.enabled;
  const accepted = s.active !== undefined;
  const active = accepted ? (s.active && typeof s.active === 'object' ? s.active : null) : s.request && typeof s.request === 'object' ? s.request : null;
  const offers = Array.isArray(s.offers) ? s.offers.filter((r) => r && typeof r === 'object') : [];
  const label = enabled ? 'Ενεργή' : 'Κλειστή';
  const head = `<header class="app-head"><h3>${APP_NAME}</h3><p class="app-sub">${TAGLINE}</p><button type="button" class="thess-toggle toggle" role="switch" aria-checked="${enabled}" aria-label="Ειδοποιήσεις επιβατών"><span class="toggle-label">${label}</span><i aria-hidden="true"></i></button></header>`;
  let body;
  if (!enabled) {
    body = '<p class="thess-status off" role="status">Η εφαρμογή είναι κλειστή</p><p class="thess-hint">Ανοίξτε την εφαρμογή για να δέχεστε αιτήματα επιβατών κοντά σας.</p>';
  } else if (!active && !offers.length) {
    body = '<p class="thess-status waiting" role="status">Αναμονή για νέο επιβάτη…</p>';
  } else {
    const cards = offers.length ? `<section class="offers" aria-label="Αιτήματα πελατών"><h3 class="offers-title">Αιτήματα πελατών</h3>${offers.map((r) => offerCard(r, !!active)).join('')}</section>` : '';
    body = `${active ? activeCard(active, accepted) : ''}${cards}`;
  }
  return `<section class="thess-app${enabled ? ' on' : ''}" data-enabled="${enabled}" aria-label="${APP_NAME}">${head}${body}</section>`;
}

export function thessApp(page, { state = () => ({}), onToggle, onAccept, onReject, onDismiss } = {}) {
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
    } else if (closest(target, 'accept')) {
      const b = closest(target, 'accept');
      if (b?.disabled) return;
      const id = dataOf(b, 'data-id');
      if (id !== null) {
        onAccept?.(id);
        refresh();
      }
    } else if (closest(target, 'reject')) {
      const id = dataOf(closest(target, 'reject'), 'data-id');
      if (id !== null) {
        onReject?.(id);
        refresh();
      }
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
