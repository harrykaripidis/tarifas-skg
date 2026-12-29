// The in-game smartphone: a fixed launcher on the HUD and a realistic phone overlay with three apps.
// «Ταξιλόγιο» shows the passenger history (history-app.js), «ThessTarifas» the pickup requests (thess-app.js),
// and «Ταρίφα» controls the taxi tariff (game/tariff.js). The phone owns no timers: main.js calls update().
import { label as keyLabel, subscribe } from '../game/hotkeys.js';
import { thess as defaultThess } from '../game/thess.js';
import { tariff as defaultTariff, MODES } from '../game/tariff.js';
import { passengers as defaultHistory } from '../game/passengers.js';
import { APP_NAME as HISTORY_APP, historyApp } from './history-app.js';
import { APP_NAME as THESS_APP, thessApp } from './thess-app.js';
import { el, esc } from './bits.js';

/** Every screen of the phone, in the order they are named. */
export const PHONE_APPS = ['home', 'history', 'thess', 'tariff'];
/** What the top bar says on each screen. */
export const APP_TITLES = Object.freeze({ home: 'Κινητό', history: HISTORY_APP, thess: THESS_APP, tariff: 'Ταρίφα' });
/** The three tariff modes, as the buttons show them. */
export const TARIFF_LABELS = Object.freeze({ auto: 'Αυτόματη', single: 'Μονή', double: 'Διπλή' });

export const TARIFF_HELP = 'Αυτόματη: διπλή ταρίφα 00:00–05:00, μονή την υπόλοιπη μέρα.';
export const TARIFF_WARN = 'Παράνομη διπλή ταρίφα! Ο επιβάτης μπορεί να το καταλάβει, να κατέβει και να σας βάλει 1 αστέρι.';
export const TARIFF_DOUBLE_LEGAL = 'Διπλή ταρίφα — νόμιμη αυτή την ώρα.';
export const TARIFF_SINGLE = 'Μονή ταρίφα';

const ICON_PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.2" y="2.4" width="11.6" height="19.2" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.8 5.3h4.4M10.6 18.5h2.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
const ICON_HISTORY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.2a7.8 7.8 0 1 1-7.2 4.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M3.2 4.2v5.1h5.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8.2V12l2.9 1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_THESS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.8 15.6V12l1.9-4.2a2 2 0 0 1 1.8-1.2h8.9a2 2 0 0 1 1.8 1.2L20.2 12v3.6a1 1 0 0 1-1 1h-1.1a1 1 0 0 1-1-1v-.5H7v.5a1 1 0 0 1-1 1H4.8a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.2 6.6h7.6M8 9.6h8M6.4 13.4h1.9M15.7 13.4h1.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ICON_SIGNAL = '<svg class="phone-signal" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8.2" width="3" height="3.8" rx=".7"/><rect x="5" y="6" width="3" height="6" rx=".7"/><rect x="10" y="3.4" width="3" height="8.6" rx=".7"/><rect x="15" y=".8" width="3" height="11.2" rx=".7" opacity=".45"/></svg>';
const ICON_BATTERY = '<svg class="phone-battery" viewBox="0 0 26 12" aria-hidden="true"><rect x="1" y="1" width="21" height="10" rx="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3.4" y="3.4" width="13.5" height="5.2" rx="1" fill="currentColor"/><path d="M23.6 4.1v3.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ICON_BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 5.4 8 12l6.6 6.6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>';

const DAYS = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'];
const MONTHS = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
const pad2 = (n) => String(n).padStart(2, '0');

const realHour = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
const realNow = () => new Date();
const offersOf = (service) => {
  const value = typeof service?.offers === 'function' ? service.offers() : service?.offers;
  return Array.isArray(value) ? value.filter((r) => r && typeof r === 'object') : [];
};
const activeOf = (service) => (service?.active !== undefined ? service.active : service?.request ?? null);

/** HH:MM for a city clock hour (may have a fraction for minutes), as on the dashboard. Bad numbers become --:--. */
export function hourText(hour = 0) {
  const n = Number(hour);
  if (!Number.isFinite(n)) return '--:--';
  const h = ((Math.floor(n) % 24) + 24) % 24;
  const m = Math.floor((((n % 1) + 1) % 1) * 60 + 1e-6);
  return `${pad2(h)}:${pad2(Math.min(59, m))}`;
}

/** HH:MM for the status bar. Bad dates become --:--. */
export function clockText(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '--:--';
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

/** Greek day and month, as on the home screen. */
export function dateText(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** A short greeting for the hour of the day. */
export function greetingText(hour = 12) {
  const n = Number(hour);
  const h = Number.isFinite(n) ? ((Math.floor(n) % 24) + 24) % 24 : 12;
  if (h >= 5 && h < 12) return 'Καλημέρα';
  if (h >= 12 && h < 21) return 'Καλησπέρα';
  return 'Καληνύχτα';
}

/** The home screen: city, greeting, date and the three app tiles with their live status. */
export function homeHtml(view = {}) {
  const v = view && typeof view === 'object' ? view : {};
  const hour = Number.isFinite(Number(v.hour)) ? Number(v.hour) : 12;
  const date = typeof v.date === 'string' ? v.date : '';
  const serviceOn = !!v.serviceOn;
  const request = v.request && typeof v.request === 'object' ? v.request : null;
  const offers = Number.isFinite(Number(v.offerCount)) ? Math.max(0, Math.floor(Number(v.offerCount))) : 0;
  const thessText = request ? 'Ενεργό αίτημα' : offers > 0 ? (offers === 1 ? '1 αίτημα' : `${offers} αιτήματα`) : serviceOn ? 'Ενεργή' : 'Κλειστή';
  const thessClass = request || offers > 0 ? 'alert' : serviceOn ? 'on' : 'off';
  const rate = Number(v.rate) === 2 ? 2 : 1;
  const rateText = rate === 2 ? 'Διπλή' : 'Μονή';
  const rateClass = v.unlawful ? 'alert' : rate === 2 ? 'double' : 'single';
  return `<section class="phone-home-screen" aria-label="Αρχική οθόνη">
  <header class="phone-hero">
    <p class="phone-hero-city">Θεσσαλονίκη</p>
    <h2 class="phone-hero-hello">${esc(greetingText(hour))}</h2>
    ${date ? `<p class="phone-hero-date">${esc(date)}</p>` : ''}
  </header>
  <div class="phone-apps">
    <button type="button" class="phone-app app-history" data-app="history">
      <span class="phone-app-icon" aria-hidden="true">${ICON_HISTORY}</span>
      <span class="phone-app-copy"><b>${esc(HISTORY_APP)}</b><small>Ιστορικό πελατών</small></span>
      <span class="phone-app-more" aria-hidden="true">›</span>
    </button>
    <button type="button" class="phone-app app-thess" data-app="thess">
      <span class="phone-app-icon" aria-hidden="true">${ICON_THESS}</span>
      <span class="phone-app-copy"><b>${esc(THESS_APP)}</b><small>Ειδοποιήσεις επιβατών</small></span>
      <span class="phone-app-status ${thessClass}">${esc(thessText)}</span>
    </button>
    <button type="button" class="phone-app app-tariff" data-app="tariff">
      <span class="phone-app-icon" aria-hidden="true"><span class="phone-glyph">€</span></span>
      <span class="phone-app-copy"><b>${esc(APP_TITLES.tariff)}</b><small>Μονή / Διπλή</small></span>
      <span class="phone-app-status ${rateClass}">${esc(rateText)}</span>
    </button>
  </div>
</section>`;
}

/** The tariff screen: what is in force now, the three mode buttons, help and the unlawful warning. */
export function tariffHtml(view = {}) {
  const v = view && typeof view === 'object' ? view : {};
  const mode = MODES.includes(v.mode) ? v.mode : 'auto';
  const rate = Number(v.rate) === 2 ? 2 : 1;
  const unlawful = !!v.unlawful;
  const effective = rate === 2 ? 'Διπλή' : 'Μονή';
  const buttons = MODES.map((m) => `<button type="button" class="tariff-option" data-mode="${m}" aria-pressed="${m === mode}">${TARIFF_LABELS[m]}</button>`).join('');
  const note = unlawful
    ? `<p class="tariff-warn" role="alert">${TARIFF_WARN}</p>`
    : rate === 2
      ? `<p class="tariff-note legal" role="status">${TARIFF_DOUBLE_LEGAL}</p>`
      : `<p class="tariff-note" role="status">${TARIFF_SINGLE}</p>`;
  return `<section class="tariff-app" aria-label="${APP_TITLES.tariff}">
  <p class="tariff-now">Τώρα ισχύει: <b>${effective}</b></p>
  <div class="tariff-modes" role="group" aria-label="Επιλογή ταρίφας">${buttons}</div>
  <p class="tariff-help">${TARIFF_HELP}</p>
  ${note}
</section>`;
}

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
      // a partial DOM: walk up from here instead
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
    const attr = node.getAttribute(name);
    if (attr !== null && attr !== undefined) return String(attr);
  }
  const key = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  if (node.dataset && node.dataset[key] !== undefined && node.dataset[key] !== null) return String(node.dataset[key]);
  return null;
};
const invoke = (fn, ...args) => {
  if (typeof fn === 'function') fn(...args);
};
const removeNode = (node) => {
  if (!node) return;
  if (typeof node.remove === 'function') node.remove();
  else if (node.parentNode && typeof node.parentNode.removeChild === 'function') node.parentNode.removeChild(node);
};

/**
 * The in-game phone. `root` is usually #ui: the launcher and the overlay are appended to it.
 * The game calls update(dt) every frame; nothing here sets timers of its own.
 */
export class Phone {
  constructor(root, { thess: service = defaultThess, tariff: meter = defaultTariff, history = defaultHistory, hour = realHour, now = realNow, canOpen, onUse, onOpen, onClose } = {}) {
    this.root = root;
    this.service = service;
    this.tariff = meter;
    this.history = history;
    this.hour = typeof hour === 'function' ? hour : realHour;
    this.now = typeof now === 'function' ? now : realNow;
    this.canOpen = typeof canOpen === 'function' ? canOpen : null;
    this.onUse = onUse;
    this.onOpen = onOpen;
    this.onClose = onClose;

    this.dead = false;
    this.open_ = false;
    this.screen = 'home';
    this.listeners = [];
    this.cleanup = null;
    this.thessView = null;
    this.unsubscribeKeys = null;

    this.homeSig = '';
    this.historySig = '';
    this.thessSig = '';
    this.tariffSig = '';
    this.clockValue = '';
    this.badgeActive = false;
    this.badgeId = '';

    this.build();
    if (this.root && typeof this.root.append === 'function') this.root.append(this.launcher, this.layer);
    else if (this.root) {
      this.root.appendChild?.(this.launcher);
      this.root.appendChild?.(this.layer);
    }
    this.unsubscribeKeys = subscribe(() => this.refreshKeyLabel());
    this.refreshKeyLabel();
    this.paintChrome();
    this.tickClock();
    this.syncBadge();
    this.setOpenUi();
    this.syncHome(true);
  }

  build() {
    this.launcher = el('button', 'phone-launch');
    this.launcher.setAttribute('type', 'button');
    this.launcher.setAttribute('aria-label', 'Κινητό');
    this.launcher.setAttribute('aria-controls', 'phone-layer');
    this.launcher.setAttribute('aria-expanded', 'false');
    this.launcher.setAttribute('aria-pressed', 'false');
    this.launchIcon = el('span', 'phone-launch-icon', ICON_PHONE);
    this.launchIcon.setAttribute('aria-hidden', 'true');
    this.launchKey = el('kbd', 'for-keys');
    this.launchBadge = el('span', 'phone-launch-badge');
    this.launchBadge.textContent = '!';
    this.launchBadge.setAttribute('aria-hidden', 'true');
    this.launchBadge.hidden = true;
    this.launchLive = el('span', 'phone-sr');
    this.launchLive.setAttribute('role', 'status');
    this.launchLive.setAttribute('aria-live', 'polite');
    this.launcher.append(this.launchIcon, this.launchKey, this.launchBadge, this.launchLive);

    this.layer = el('div', 'phone-layer');
    this.layer.setAttribute('id', 'phone-layer');
    this.layer.hidden = true;

    this.veil = el('div', 'phone-veil');
    this.veil.setAttribute('aria-hidden', 'true');

    this.phone = el('div', 'phone');
    this.phone.setAttribute('role', 'dialog');
    this.phone.setAttribute('aria-modal', 'true');
    this.phone.setAttribute('aria-label', 'Κινητό');
    this.phone.setAttribute('data-screen', 'home');

    this.frame = el('div', 'phone-frame');

    this.statusEl = el('div', 'phone-status');
    this.clockEl = el('span', 'phone-clock');
    this.clockEl.textContent = '--:--';
    const icons = el('span', 'phone-status-icons', ICON_SIGNAL + ICON_BATTERY);
    icons.setAttribute('aria-hidden', 'true');
    this.statusEl.append(this.clockEl, icons);

    this.head = el('header', 'phone-head');
    this.backBtn = el('button', 'phone-back', ICON_BACK);
    this.backBtn.setAttribute('type', 'button');
    this.backBtn.setAttribute('aria-label', 'Πίσω');
    this.backBtn.hidden = true;
    this.titleEl = el('span', 'phone-title');
    this.titleEl.textContent = APP_TITLES.home;
    this.closeBtn = el('button', 'phone-close', ICON_CLOSE);
    this.closeBtn.setAttribute('type', 'button');
    this.closeBtn.setAttribute('aria-label', 'Κλείσιμο κινητού');
    this.head.append(this.backBtn, this.titleEl, this.closeBtn);

    this.screenEl = el('div', 'phone-screen');
    this.screenEl.setAttribute('tabindex', '-1');

    this.foot = el('div', 'phone-foot');
    this.homeBtn = el('button', 'phone-home', '<i aria-hidden="true"></i>');
    this.homeBtn.setAttribute('type', 'button');
    this.homeBtn.setAttribute('aria-label', 'Αρχική οθόνη');
    this.foot.append(this.homeBtn);

    this.frame.append(this.statusEl, this.head, this.screenEl, this.foot);
    this.phone.append(this.frame);
    this.layer.append(this.veil, this.phone);

    this.listen(this.launcher, 'click', (event) => {
      event?.preventDefault?.();
      this.launcher.blur?.();
      this.toggle();
    });
    this.listen(this.veil, 'click', () => this.close());
    this.listen(this.closeBtn, 'click', () => this.close());
    this.listen(this.backBtn, 'click', () => {
      this.setScreen('home');
      this.focusScreen();
    });
    this.listen(this.homeBtn, 'click', () => {
      this.setScreen('home');
      this.focusScreen();
    });
    this.listen(this.screenEl, 'click', (event) => this.handleScreenClick(event));
    this.listen(this.phone, 'keydown', (event) => this.trapFocus(event));
  }

  listen(target, type, fn) {
    if (!target || typeof target.addEventListener !== 'function') return;
    target.addEventListener(type, fn);
    this.listeners.push([target, type, fn]);
  }

  get isOpen() {
    return this.open_;
  }

  /** Shows the overlay on the home screen and puts focus on the close button. */
  open() {
    if (this.dead || this.open_ || (this.canOpen && !this.canOpen())) return;
    this.open_ = true;
    this.syncBadge();
    this.tickClock();
    if (this.screen === 'home') this.syncHome();
    else this.setScreen('home');
    this.setOpenUi();
    this.closeBtn.focus?.({ preventScroll: true });
    invoke(this.onUse, 'phone');
    invoke(this.onOpen);
  }

  /** Hides the overlay, stops the current app view and goes back to the home screen for next time. */
  close() {
    if (this.dead || !this.open_) return;
    this.open_ = false;
    this.teardownView();
    this.screen = 'home';
    this.paintChrome();
    this.setOpenUi();
    this.homeSig = '';
    this.syncHome(true);
    this.launcher.focus?.({ preventScroll: true });
    invoke(this.onClose);
  }

  toggle() {
    if (this.dead) return;
    if (this.open_) this.close();
    else this.open();
  }

  /** Called every frame by the game. Cheap when closed: only the launcher badge is checked. */
  update(dt = 0) {
    void dt;
    if (this.dead) return;
    this.syncBadge();
    if (!this.open_) return;
    this.tickClock();
    if (this.screen === 'home') this.syncHome();
    else if (this.screen === 'history') this.syncHistory();
    else if (this.screen === 'thess') this.syncThess();
    else if (this.screen === 'tariff') this.syncTariff();
  }

  /** Removes the listeners, the hotkey subscription and both elements from the page. Safe to call twice. */
  destroy() {
    if (this.dead) return;
    this.dead = true;
    this.open_ = false;
    this.teardownView();
    if (typeof this.unsubscribeKeys === 'function') {
      try {
        this.unsubscribeKeys();
      } catch {}
      this.unsubscribeKeys = null;
    }
    for (const [target, type, fn] of this.listeners) {
      try {
        target.removeEventListener?.(type, fn);
      } catch {}
    }
    this.listeners = [];
    this.layer.hidden = true;
    this.launcher.setAttribute('aria-expanded', 'false');
    this.launcher.setAttribute('aria-pressed', 'false');
    removeNode(this.launcher);
    removeNode(this.layer);
  }

  // ---- internals

  readHourValue() {
    let v;
    try {
      v = typeof this.hour === 'function' ? this.hour() : this.hour;
    } catch {
      v = undefined;
    }
    if (v && typeof v.getHours === 'function') return v.getHours() + v.getMinutes() / 60;
    const n = Number(v);
    if (!Number.isFinite(n)) return new Date().getHours();
    return ((n % 24) + 24) % 24;
  }

  readHour() {
    return Math.floor(this.readHourValue());
  }

  readNow() {
    let v;
    try {
      v = typeof this.now === 'function' ? this.now() : this.now;
    } catch {
      v = undefined;
    }
    const d = v instanceof Date ? v : new Date(v ?? Date.now());
    return Number.isNaN(d.getTime()) ? new Date() : d;
  }

  refreshKeyLabel() {
    if (this.dead) return;
    const text = keyLabel('phone', { primary: true });
    if (this.launchKey.textContent !== text) this.launchKey.textContent = text;
  }

  setOpenUi() {
    const open = this.open_;
    this.layer.hidden = !open;
    this.launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
    this.launcher.setAttribute('aria-pressed', open ? 'true' : 'false');
    // Everything else behind the phone is inert while it is open: no clicks or tab stops escape the dialog.
    for (const child of this.root?.children || []) {
      const inert = open && child !== this.layer;
      if ('inert' in child) child.inert = inert;
      else if (inert) child.setAttribute?.('inert', '');
      else child.removeAttribute?.('inert');
    }
  }

  /** Keeps Tab inside the open phone dialog. */
  trapFocus(event) {
    if (this.dead || !this.open_ || event?.key !== 'Tab' || !this.phone?.querySelectorAll) return;
    const items = [...this.phone.querySelectorAll('button:not([hidden]):not([disabled]), [href], [tabindex]:not([tabindex="-1"])')].filter((node) => !node.hidden);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1], active = globalThis.document?.activeElement;
    if (event.shiftKey && active === first) event.preventDefault?.(), last.focus?.();
    else if (!event.shiftKey && active === last) event.preventDefault?.(), first.focus?.();
  }

  paintChrome() {
    this.titleEl.textContent = APP_TITLES[this.screen] || APP_TITLES.home;
    this.backBtn.hidden = this.screen === 'home';
    this.phone.setAttribute('data-screen', this.screen);
  }

  focusScreen() {
    this.screenEl.focus?.({ preventScroll: true });
  }

  tickClock() {
    const text = hourText(this.readHourValue());
    if (text === this.clockValue) return;
    this.clockValue = text;
    this.clockEl.textContent = text;
  }

  syncBadge() {
    const activeReq = activeOf(this.service), offers = offersOf(this.service);
    const active = !!activeReq || offers.length > 0;
    const id = activeReq ? `a:${activeReq.id ?? ''}` : `o:${offers.map((r) => r.id ?? '').join(',')}`;
    if (active === this.badgeActive && id === this.badgeId) return;
    this.badgeActive = active;
    this.badgeId = id;
    this.launchBadge.hidden = !active;
    this.launcher.classList?.toggle?.('has-request', active);
    this.launchLive.textContent = active ? (activeReq ? 'Νέο αίτημα επιβάτη' : 'Νέα αιτήματα επιβατών') : '';
  }

  homeSnapshot() {
    const date = dateText(this.readNow());
    const hour = this.readHour();
    const mode = MODES.includes(this.tariff.mode) ? this.tariff.mode : 'auto';
    const rate = this.tariff.rate(hour) === 2 ? 2 : 1;
    const unlawful = !!this.tariff.unlawful(hour);
    const serviceOn = !!this.service.on;
    const raw = activeOf(this.service);
    const request = raw && typeof raw === 'object' ? raw : null;
    const offers = offersOf(this.service);
    const reqKey = request ? `${request.id ?? ''}~${request.name ?? ''}` : `offers:${offers.map((r) => r.id ?? '').join(',')}`;
    const sig = `${hour}|${date}|${mode}|${rate}|${unlawful ? 1 : 0}|${serviceOn ? 1 : 0}|${reqKey}`;
    return { sig, view: { hour, date, serviceOn, request, offerCount: offers.length, mode, rate, unlawful } };
  }

  syncHome(force = false) {
    const { sig, view } = this.homeSnapshot();
    if (!force && sig === this.homeSig) return;
    this.homeSig = sig;
    this.screenEl.innerHTML = homeHtml(view);
  }

  tariffSnapshot() {
    const hour = this.readHour();
    const mode = MODES.includes(this.tariff.mode) ? this.tariff.mode : 'auto';
    const rate = this.tariff.rate(hour) === 2 ? 2 : 1;
    const unlawful = !!this.tariff.unlawful(hour);
    const sig = `${mode}|${rate}|${unlawful ? 1 : 0}|${hour}`;
    return { sig, view: { mode, rate, unlawful, hour } };
  }

  syncTariff(force = false) {
    const { sig, view } = this.tariffSnapshot();
    if (!force && sig === this.tariffSig) return;
    this.tariffSig = sig;
    this.screenEl.innerHTML = tariffHtml(view);
  }

  thessSignature() {
    const on = !!this.service?.on;
    if (!on) return '0|';
    const active = activeOf(this.service), offers = offersOf(this.service);
    const left = (r) => {
      const n = Number(r?.remaining);
      return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
    };
    const dest = (r) => {
      const d = r?.dest && typeof r.dest === 'object' ? r.dest : null;
      return `${d?.el ?? ''}~${d?.px ?? ''}~${d?.pz ?? ''}`;
    };
    const one = (r) => `${r?.id ?? ''}|${r?.name ?? ''}|${r?.street ?? ''}|${left(r)}|${dest(r)}`;
    return `1|${active ? `A:${one(active)}` : 'A:'}|${offers.map((r) => `O:${one(r)}`).join(';')}`;
  }

  syncThess() {
    const sig = this.thessSignature();
    if (sig === this.thessSig) return;
    this.thessSig = sig;
    this.thessView?.refresh();
  }

  historyEntries() {
    try {
      const list = this.history?.list;
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  historySignature() {
    const list = this.historyEntries();
    const pick = (e) => (e && typeof e === 'object' ? `${e.at ?? ''}~${e.name ?? ''}~${e.fare ?? ''}` : '');
    return `${list.length}|${pick(list[0])}|${pick(list[list.length - 1])}`;
  }

  syncHistory() {
    if (this.historySignature() === this.historySig) return;
    this.mountHistory();
  }

  teardownView() {
    if (this.cleanup) {
      try {
        this.cleanup();
      } catch {}
      this.cleanup = null;
    }
    if (this.thessView) {
      try {
        this.thessView.destroy();
      } catch {}
      this.thessView = null;
    }
    this.historySig = '';
    this.thessSig = '';
    this.tariffSig = '';
    this.screenEl?.classList?.remove?.('phone-history');
  }

  mountHistory() {
    this.teardownView();
    this.screenEl.innerHTML = '';
    this.historySig = this.historySignature();
    this.cleanup = historyApp(this.screenEl, {
      list: () => this.historyEntries(),
      clear: () => {
        this.history?.clear?.();
        this.historySig = this.historySignature();
      },
    });
  }

  mountThess() {
    this.teardownView();
    this.screenEl.innerHTML = '';
    this.thessSig = this.thessSignature();
    this.thessView = thessApp(this.screenEl, {
      state: () => ({ enabled: !!this.service?.on, active: activeOf(this.service), offers: offersOf(this.service) }),
      onToggle: (next) => {
        const value = next ?? !this.service?.on;
        this.service?.set?.(value);
        invoke(this.onUse, 'phone thess');
        this.thessSig = this.thessSignature();
        this.homeSig = '';
        this.syncBadge();
      },
      onAccept: (id) => {
        this.service?.accept?.(id);
        invoke(this.onUse, 'phone thess accept');
        this.thessSig = this.thessSignature();
        this.homeSig = '';
        this.syncBadge();
      },
      onReject: (id) => {
        this.service?.reject?.(id);
        invoke(this.onUse, 'phone thess reject');
        this.thessSig = this.thessSignature();
        this.homeSig = '';
        this.syncBadge();
      },
      onDismiss: () => {
        this.service?.cancel?.();
        invoke(this.onUse, 'phone thess cancel');
        this.thessSig = this.thessSignature();
        this.homeSig = '';
        this.syncBadge();
      },
    });
  }

  setScreen(name) {
    if (this.dead) return;
    const next = PHONE_APPS.includes(name) ? name : 'home';
    this.teardownView();
    this.screen = next;
    this.paintChrome();
    if (next === 'home') {
      this.homeSig = '';
      this.syncHome(true);
    } else if (next === 'history') {
      this.mountHistory();
    } else if (next === 'thess') {
      this.mountThess();
    } else if (next === 'tariff') {
      this.tariffSig = '';
      this.syncTariff(true);
    }
    if ('scrollTop' in this.screenEl) this.screenEl.scrollTop = 0;
  }

  handleScreenClick(event) {
    if (this.dead || !this.open_) return;
    const target = event && 'target' in event ? event.target : event;
    const appBtn = closest(target, 'phone-app');
    if (appBtn) {
      const app = dataOf(appBtn, 'data-app');
      if (app === 'history' || app === 'thess' || app === 'tariff') {
        this.setScreen(app);
        this.focusScreen();
      }
      return;
    }
    const modeBtn = closest(target, 'tariff-option');
    if (modeBtn) {
      const mode = dataOf(modeBtn, 'data-mode');
      if (MODES.includes(mode)) {
        this.tariff.setMode(mode);
        invoke(this.onUse, 'tariff ' + mode);
        this.tariffSig = '';
        this.syncTariff(true);
        const chosen = this.screenEl.querySelector?.(`.tariff-option[data-mode="${mode}"]`);
        chosen?.focus?.({ preventScroll: true });
      }
    }
  }
}
