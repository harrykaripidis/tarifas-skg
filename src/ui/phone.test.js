// The in-game phone: launcher, overlay, home screen, the three apps, updates and cleanup.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bind, resetAll } from '../game/hotkeys.js';
import { Tariff } from '../game/tariff.js';
import {
  APP_TITLES, PHONE_APPS, Phone, TARIFF_DOUBLE_LEGAL, TARIFF_HELP, TARIFF_SINGLE, TARIFF_WARN,
  clockText, dateText, homeHtml, hourText, tariffHtml,
} from './phone.js';

/** A small DOM good enough for the phone and the two apps it mounts. */
class FakeElement {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this._classes = new Set();
    this.attrs = {};
    this.children = [];
    this.parentNode = null;
    this.parentElement = null;
    this.listeners = new Map();
    this.hidden = false;
    this._html = '';
    this.htmlWrites = 0;
    this.textContent = '';
    this.dataset = {};
    this.style = { setProperty() {} };
    this.focused = 0;
    this.scrollTop = 0;
    this.removed = false;
    const self = this;
    this.classList = {
      add(...names) { for (const n of names) if (n) self._classes.add(n); },
      remove(...names) { for (const n of names) self._classes.delete(n); },
      toggle(name, force) {
        const on = force === undefined ? !self._classes.has(name) : !!force;
        if (on) self._classes.add(name);
        else self._classes.delete(name);
        return on;
      },
      contains(name) { return self._classes.has(name); },
    };
  }
  get className() { return [...this._classes].join(' '); }
  set className(value) { this._classes = new Set(String(value ?? '').split(/\s+/).filter(Boolean)); }
  get innerHTML() { return this._html; }
  set innerHTML(value) {
    this._html = String(value ?? '');
    this.htmlWrites++;
  }
  setAttribute(name, value) {
    const v = String(value);
    this.attrs[name] = v;
    if (name === 'class') this.className = v;
    if (name === 'hidden') this.hidden = true;
    if (name.startsWith('data-')) {
      const key = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[key] = v;
    }
  }
  getAttribute(name) {
    if (name === 'class') return this.className || null;
    return Object.prototype.hasOwnProperty.call(this.attrs, name) ? this.attrs[name] : null;
  }
  append(...nodes) { for (const node of nodes) this.appendChild(node); }
  appendChild(node) {
    if (!node) return node;
    if (node.parentNode) node.parentNode.removeChild?.(node);
    node.parentNode = this;
    node.parentElement = this;
    this.children.push(node);
    return node;
  }
  removeChild(node) {
    const i = this.children.indexOf(node);
    if (i >= 0) this.children.splice(i, 1);
    node.parentNode = null;
    node.parentElement = null;
    return node;
  }
  remove() {
    this.removed = true;
    if (this.parentNode) this.parentNode.removeChild(this);
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }
  removeEventListener(type, fn) {
    const all = this.listeners.get(type);
    if (!all) return;
    const i = all.indexOf(fn);
    if (i >= 0) all.splice(i, 1);
    if (!all.length) this.listeners.delete(type);
  }
  fire(type, event = {}) {
    const ev = { type, target: this, preventDefault() {}, ...event };
    for (const fn of [...(this.listeners.get(type) || [])]) fn(ev);
  }
  focus() { this.focused++; }
  blur() {}
  querySelector() { return null; }
  querySelectorAll() { return []; }
  listenerCount(type) { return (this.listeners.get(type) || []).length; }
}

globalThis.document = { createElement: (tag) => new FakeElement(tag) };

const AT = Date.UTC(2026, 11, 28, 21, 15);
const ENTRIES = [
  { name: 'Χάρης Καρυπίδης', stars: 5, from: 'Αριστοτέλους', to: 'Λευκός Πύργος', review: 'Ευγενικός και γρήγορος', fare: 12.3, tip: 2, at: AT, special: true, city: 'Θεσσαλονίκη' },
  { name: 'Άννα', stars: 4, from: 'Καμάρα', to: 'Πανεπιστήμιο', at: 0 },
];

const fakeService = (init = {}) => ({
  on: !!init.on,
  request: init.request ?? null,
  calls: [],
  set(next) {
    this.calls.push(['set', next]);
    this.on = !!next;
    this.request = null;
    return this.on;
  },
  cancel() {
    this.calls.push(['cancel']);
    const old = this.request;
    this.request = null;
    return old;
  },
  toggle() { return this.set(!this.on); },
});

const fakeMeter = (mode = 'auto') => {
  const meter = new Tariff({ storage: null });
  if (mode !== 'auto') meter.setMode(mode);
  const calls = [];
  const original = meter.setMode.bind(meter);
  meter.setMode = (next) => {
    calls.push(next);
    return original(next);
  };
  meter.calls = calls;
  return meter;
};

const fakeHistory = (entries = []) => ({
  entries: [...entries],
  get list() { return this.entries.slice(); },
  clear() { this.entries = []; },
});

const setup = (opts = {}) => {
  const root = new FakeElement('div');
  const service = opts.service ?? fakeService();
  const meter = opts.meter ?? fakeMeter('auto');
  const history = opts.history ?? fakeHistory(ENTRIES);
  let hour = opts.hour ?? 14 + 5 / 60;
  let now = opts.now ?? new Date(2026, 11, 29, 14, 5);
  const events = { use: [], open: 0, close: 0 };
  const phone = new Phone(root, {
    thess: service,
    tariff: meter,
    history,
    hour: () => hour,
    now: () => now,
    onUse: (what) => events.use.push(what),
    onOpen: () => events.open++,
    onClose: () => events.close++,
  });
  return {
    root, phone, service, meter, history, events,
    setHour: (h) => (hour = h),
    setNow: (d) => (now = d),
  };
};

const target = (cls, data = {}, parentElement = null) => ({ className: cls, dataset: data, parentElement });
const clickApp = (phone, app) => phone.screenEl.fire('click', { target: target('phone-app', { app }) });
const clickTariff = (phone, mode) => phone.screenEl.fire('click', { target: target('tariff-option', { mode }) });
const clickThess = (phone, cls) => phone.screenEl.fire('click', { target: target(cls) });

test('pure screen helpers show Greek status, tariff notes and the warning', () => {
  assert.deepEqual(PHONE_APPS, ['home', 'history', 'thess', 'tariff']);
  assert.equal(APP_TITLES.tariff, 'Ταρίφα');
  assert.equal(clockText(new Date(2026, 0, 2, 9, 5)), '09:05');
  assert.equal(clockText('not a date'), '--:--');
  assert.equal(hourText(14 + 5 / 60), '14:05');
  assert.equal(hourText(2.5), '02:30');
  assert.equal(hourText(-1), '23:00');
  assert.equal(hourText('nope'), '--:--');
  assert.equal(dateText(new Date(2026, 11, 29, 14, 5)), 'Τρίτη 29 Δεκεμβρίου');

  const home = homeHtml({ hour: 14, date: 'Τρίτη 29 Δεκεμβρίου', serviceOn: true, request: null, mode: 'auto', rate: 1, unlawful: false });
  for (const text of ['Θεσσαλονίκη', 'Ταξιλόγιο', 'Ιστορικό πελατών', 'ThessTarifas', 'Ειδοποιήσεις επιβατών', 'Ταρίφα', 'Μονή / Διπλή', 'Ενεργή', 'Μονή']) {
    assert.ok(home.includes(text), text);
  }
  const active = homeHtml({ hour: 2, serviceOn: true, request: { id: 'r1' }, rate: 2, unlawful: false });
  assert.ok(active.includes('Ενεργό αίτημα'));
  assert.ok(active.includes('>Διπλή<'));
  assert.doesNotMatch(active, /undefined|NaN/);

  const dayDouble = tariffHtml({ mode: 'double', rate: 2, unlawful: true });
  assert.ok(dayDouble.includes(TARIFF_HELP));
  assert.ok(dayDouble.includes(TARIFF_WARN));
  assert.match(dayDouble, /role="alert"/);
  assert.match(dayDouble, /data-mode="double" aria-pressed="true"/);
  assert.doesNotMatch(dayDouble, new RegExp(TARIFF_DOUBLE_LEGAL));
  const nightDouble = tariffHtml({ mode: 'auto', rate: 2, unlawful: false });
  assert.ok(nightDouble.includes(TARIFF_DOUBLE_LEGAL));
  assert.doesNotMatch(nightDouble, new RegExp(TARIFF_WARN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const single = tariffHtml({ mode: 'single', rate: 1, unlawful: false });
  assert.ok(single.includes(TARIFF_SINGLE));
  assert.match(single, /data-mode="single" aria-pressed="true"/);
});

test('constructor builds the launcher and hidden overlay with the home screen', () => {
  resetAll();
  const s = setup();
  const { phone, root } = s;
  assert.equal(root.children.length, 2);
  assert.ok(root.children.includes(phone.launcher));
  assert.ok(root.children.includes(phone.layer));
  assert.equal(phone.launcher.tagName, 'BUTTON');
  assert.ok(phone.launcher.classList.contains('phone-launch'));
  assert.equal(phone.launcher.getAttribute('aria-label'), 'Κινητό');
  assert.equal(phone.launcher.getAttribute('aria-expanded'), 'false');
  assert.equal(phone.launcher.getAttribute('aria-pressed'), 'false');
  assert.equal(phone.launchKey.textContent, 'I');
  assert.ok(phone.launchKey.classList.contains('for-keys'));
  assert.equal(phone.launchBadge.hidden, true);
  assert.equal(phone.launchBadge.textContent, '!');
  assert.equal(phone.layer.hidden, true);
  assert.equal(phone.isOpen, false);
  assert.equal(phone.veil.parentNode, phone.layer);
  assert.equal(phone.phone.parentNode, phone.layer);
  assert.equal(phone.screenEl.parentNode, phone.frame);
  assert.equal(phone.clockEl.textContent, '14:05');
  assert.equal(phone.titleEl.textContent, 'Κινητό');
  assert.equal(phone.backBtn.hidden, true);
  assert.equal(phone.closeBtn.getAttribute('aria-label'), 'Κλείσιμο κινητού');
  assert.equal(phone.homeBtn.getAttribute('aria-label'), 'Αρχική οθόνη');
  assert.match(phone.screenEl.innerHTML, /class="phone-home-screen"/);
  for (const text of ['Ταξιλόγιο', 'Ιστορικό πελατών', 'ThessTarifas', 'Ειδοποιήσεις επιβατών', 'Ταρίφα', 'Μονή / Διπλή', 'Κλειστή']) {
    assert.ok(phone.screenEl.innerHTML.includes(text), text);
  }
  assert.match(phone.screenEl.innerHTML, /data-app="history"/);
  assert.match(phone.screenEl.innerHTML, /data-app="thess"/);
  assert.match(phone.screenEl.innerHTML, /data-app="tariff"/);
});

test('open, close and toggle: overlay, aria state, callbacks, focus and the veil', () => {
  const s = setup();
  const { phone, events } = s;
  phone.open();
  assert.equal(phone.isOpen, true);
  assert.equal(phone.layer.hidden, false);
  assert.equal(phone.launcher.getAttribute('aria-expanded'), 'true');
  assert.equal(phone.launcher.getAttribute('aria-pressed'), 'true');
  assert.equal(events.open, 1);
  assert.deepEqual(events.use, ['phone']);
  assert.equal(phone.closeBtn.focused, 1);

  phone.open();
  assert.equal(events.open, 1, 'open on an open phone is a no-op');
  assert.equal(events.use.length, 1);

  // clicking the phone body or the layer itself does not close it
  phone.phone.fire('click');
  phone.layer.fire('click', { target: phone.phone });
  assert.equal(phone.isOpen, true);

  // clicking the veil closes it
  phone.veil.fire('click');
  assert.equal(phone.isOpen, false);
  assert.equal(phone.layer.hidden, true);
  assert.equal(phone.launcher.getAttribute('aria-expanded'), 'false');
  assert.equal(phone.launcher.getAttribute('aria-pressed'), 'false');
  assert.equal(events.close, 1);
  phone.close();
  assert.equal(events.close, 1, 'close on a closed phone is a no-op');

  phone.toggle();
  assert.equal(phone.isOpen, true);
  assert.equal(events.open, 2);
  phone.toggle();
  assert.equal(phone.isOpen, false);
  assert.equal(events.close, 2);

  // the launcher opens it, the close button closes it
  phone.launcher.fire('click');
  assert.equal(phone.isOpen, true);
  assert.equal(events.open, 3);
  phone.closeBtn.fire('click');
  assert.equal(phone.isOpen, false);
  assert.equal(events.close, 3);
});

test('launcher badge follows an active request even while the phone is closed', () => {
  const s = setup();
  const { phone, service } = s;
  phone.update();
  assert.equal(phone.launchBadge.hidden, true);

  service.request = { id: 'thess-1', name: 'Μαρία', street: 'Εγνατία 12', remaining: 42.9, total: 90 };
  phone.update(0.016);
  assert.equal(phone.launchBadge.hidden, false, 'badge visible with the phone closed');
  assert.equal(phone.launchBadge.textContent, '!');
  assert.match(phone.launchLive.textContent, /αίτημα/);
  assert.ok(phone.launcher.classList.contains('has-request'));

  service.request.remaining = 20.1;
  phone.update(0.5);
  assert.equal(phone.launchBadge.hidden, false, 'countdown ticks keep the badge');

  service.request = null;
  phone.update();
  assert.equal(phone.launchBadge.hidden, true);
  assert.equal(phone.launchLive.textContent, '');
  assert.ok(!phone.launcher.classList.contains('has-request'));
});

test('home screen follows service, request and tariff state without rebuilding every frame', () => {
  const s = setup();
  const { phone, service, meter } = s;
  phone.open();
  const before = phone.screenEl.htmlWrites;
  phone.update(0.016);
  phone.update(0.016);
  phone.update(0.016);
  assert.equal(phone.screenEl.htmlWrites, before, 'unchanged home is not rebuilt');

  // a request's countdown tick does not rebuild the home tile either
  service.on = true;
  service.request = { id: 'r1', name: 'Μαρία', street: 'Εγνατία', remaining: 30 };
  phone.update();
  assert.ok(phone.screenEl.innerHTML.includes('Ενεργό αίτημα'));
  const withRequest = phone.screenEl.htmlWrites;
  service.request.remaining = 29.2;
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, withRequest, 'only the request id/name matter on home');

  service.request = null;
  phone.update();
  assert.ok(phone.screenEl.innerHTML.includes('Ενεργή'));
  assert.ok(!phone.screenEl.innerHTML.includes('Ενεργό αίτημα'));

  meter.setMode('double');
  phone.update();
  assert.match(phone.screenEl.innerHTML, /phone-app-status alert">Διπλή</);

  // the status bar clock follows the city hour while open, at most when the minute changes
  s.setHour(14 + 6 / 60);
  phone.update();
  assert.equal(phone.clockEl.textContent, '14:06');
  phone.close();
  s.setHour(14 + 7 / 60);
  phone.update();
  assert.equal(phone.clockEl.textContent, '14:06', 'a closed phone leaves the clock alone');
  phone.open();
  assert.equal(phone.clockEl.textContent, '14:07');
  s.setNow(new Date(2026, 11, 29, 16, 10));
  s.setHour(4 + 15 / 60);
  phone.update();
  assert.equal(phone.clockEl.textContent, '04:15', 'city time, not real wall time');
  assert.ok(phone.screenEl.innerHTML.includes('Καληνύχτα'));
});

test('navigation: home to history, rows shown, live refresh, clear, back and cleanup', () => {
  const s = setup();
  const { phone, history } = s;
  phone.open();
  clickApp(phone, 'history');
  assert.equal(phone.titleEl.textContent, 'Ταξιλόγιο');
  assert.equal(phone.backBtn.hidden, false);
  assert.equal(phone.phone.getAttribute('data-screen'), 'history');
  assert.ok(phone.screenEl.classList.contains('phone-history'));
  for (const text of ['Χάρης Καρυπίδης', 'Άννα', 'Καμάρα', 'Πανεπιστήμιο', 'Ταξιλόγιο', 'Ιστορικό πελατών']) {
    assert.ok(phone.screenEl.innerHTML.includes(text), text);
  }
  assert.equal(phone.screenEl.listenerCount('click'), 2, 'phone delegation and history app');
  assert.equal(phone.screenEl.listenerCount('focusout'), 1);

  const writes = phone.screenEl.htmlWrites;
  phone.update();
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, writes, 'history is not redrawn when unchanged');

  history.entries.unshift({ name: 'Νίκος', stars: 5, from: 'Τσιμισκή', to: 'Λιμάνι', fare: 8, at: 123 });
  phone.update();
  assert.ok(phone.screenEl.htmlWrites > writes);
  assert.ok(phone.screenEl.innerHTML.includes('Νίκος'));
  assert.ok(phone.screenEl.innerHTML.includes('3 κούρσες'));

  // clear asks twice, then empties the list through history.clear()
  const clearBtn = {
    textContent: 'Καθαρισμός ιστορικού',
    dataset: {},
    attrs: {},
    setAttribute(name, value) { this.attrs[name] = value; },
    classList: { add() {}, remove() {}, contains: () => false },
  };
  const clearTarget = { closest: (sel) => (sel === '.clear' ? clearBtn : null) };
  phone.screenEl.fire('click', { target: clearTarget });
  assert.equal(history.entries.length, 3, 'first click only asks');
  assert.match(clearBtn.textContent, /Σίγουρα/);
  phone.screenEl.fire('click', { target: clearTarget });
  assert.equal(history.entries.length, 0);
  assert.ok(phone.screenEl.innerHTML.includes('Δεν υπάρχει ιστορικό ακόμη'));
  const afterClear = phone.screenEl.htmlWrites;
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, afterClear, 'the cleared list is not remounted');

  phone.backBtn.fire('click');
  assert.equal(phone.titleEl.textContent, 'Κινητό');
  assert.equal(phone.backBtn.hidden, true);
  assert.equal(phone.phone.getAttribute('data-screen'), 'home');
  assert.ok(!phone.screenEl.classList.contains('phone-history'));
  assert.match(phone.screenEl.innerHTML, /class="phone-home-screen"/);
  assert.equal(phone.screenEl.listenerCount('click'), 1, 'history listener removed');
  assert.equal(phone.screenEl.listenerCount('focusout'), 0);

  // home gesture button also returns home and cleans the app view
  clickApp(phone, 'history');
  assert.equal(phone.screenEl.listenerCount('click'), 2);
  phone.homeBtn.fire('click');
  assert.equal(phone.phone.getAttribute('data-screen'), 'home');
  assert.equal(phone.screenEl.listenerCount('click'), 1);

  // closing while inside an app cleans it up and reopens on home
  clickApp(phone, 'history');
  phone.close();
  assert.equal(phone.screenEl.listenerCount('click'), 1);
  assert.equal(phone.screenEl.listenerCount('focusout'), 0);
  phone.open();
  assert.equal(phone.phone.getAttribute('data-screen'), 'home');
  assert.equal(phone.backBtn.hidden, true);
});

test('ThessTarifas app: toggle, request countdown refresh, cancel and request arrival', () => {
  const s = setup();
  const { phone, service, events } = s;
  phone.open();
  clickApp(phone, 'thess');
  assert.equal(phone.titleEl.textContent, 'ThessTarifas');
  assert.equal(phone.backBtn.hidden, false);
  assert.equal(phone.phone.getAttribute('data-screen'), 'thess');
  assert.match(phone.screenEl.innerHTML, /class="thess-app"/);
  assert.ok(phone.screenEl.innerHTML.includes('Η εφαρμογή είναι κλειστή'));

  // switch on through the app
  clickThess(phone, 'thess-toggle toggle');
  assert.deepEqual(service.calls, [['set', true]]);
  assert.equal(service.on, true);
  assert.ok(events.use.includes('phone thess'));
  assert.match(phone.screenEl.innerHTML, /aria-checked="true"/);
  assert.ok(phone.screenEl.innerHTML.includes('Αναμονή για νέο επιβάτη…'));
  const afterToggle = phone.screenEl.htmlWrites;
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, afterToggle, 'no extra redraw after the app already refreshed');

  // a request arrives: the card shows name, street and remaining whole seconds
  service.request = { id: 'thess-7', name: 'Μαρία', street: 'Εγνατία 12', remaining: 42.7, total: 90, woman: true };
  phone.update();
  assert.ok(phone.screenEl.innerHTML.includes('Μαρία'));
  assert.ok(phone.screenEl.innerHTML.includes('Εγνατία 12'));
  assert.match(phone.screenEl.innerHTML, /<p class="remaining"><b>42<\/b> δευτ\.<\/p>/);
  assert.equal(phone.launchBadge.hidden, false);
  // the destination arrives a moment later: redraw at once, even within the same countdown second
  service.request.dest = { el: 'στη Βουλή', en: 'Parliament', x: 1500, z: 0, px: 1500, pz: 0 };
  phone.update();
  assert.ok(phone.screenEl.innerHTML.includes('Βουλή'));
  assert.ok(phone.screenEl.innerHTML.includes('Προορισμός'));
  const shown = phone.screenEl.htmlWrites;

  service.request.remaining = 42.4;
  phone.update(0.1);
  assert.equal(phone.screenEl.htmlWrites, shown, 'same floor second: no redraw');
  service.request.remaining = 41.9;
  phone.update(0.1);
  assert.ok(phone.screenEl.htmlWrites > shown, 'a new second redraws');
  assert.match(phone.screenEl.innerHTML, /<p class="remaining"><b>41<\/b> δευτ\.<\/p>/);
  const nextSecond = phone.screenEl.htmlWrites;
  phone.update(0.1);
  assert.equal(phone.screenEl.htmlWrites, nextSecond);

  // cancel through the app
  phone.screenEl.fire('click', { target: { className: 'cancel', parentElement: { className: 'request on' } } });
  assert.deepEqual(service.calls, [['set', true], ['cancel']]);
  assert.equal(service.request, null);
  assert.ok(events.use.includes('phone thess cancel'));
  assert.ok(phone.screenEl.innerHTML.includes('Αναμονή για νέο επιβάτη…'));
  assert.ok(!phone.screenEl.innerHTML.includes('Μαρία'));
  assert.equal(phone.launchBadge.hidden, true);
  const afterCancel = phone.screenEl.htmlWrites;
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, afterCancel, 'no redraw after cancel refreshed');

  // switch off
  clickThess(phone, 'thess-toggle toggle');
  assert.deepEqual(service.calls, [['set', true], ['cancel'], ['set', false]]);
  assert.equal(service.on, false);
  assert.ok(phone.screenEl.innerHTML.includes('Η εφαρμογή είναι κλειστή'));

  // a request arriving while open on home updates home and launcher, and opens straight into the card
  phone.backBtn.fire('click');
  assert.ok(phone.screenEl.innerHTML.includes('Κλειστή'));
  service.on = true;
  service.request = { id: 'thess-9', name: 'Νίκος', street: 'Τσιμισκή 4', remaining: 20.2, total: 90 };
  phone.update();
  assert.ok(phone.screenEl.innerHTML.includes('Ενεργό αίτημα'));
  assert.equal(phone.launchBadge.hidden, false);
  clickApp(phone, 'thess');
  assert.ok(phone.screenEl.innerHTML.includes('Νίκος'));
  assert.ok(phone.screenEl.innerHTML.includes('Τσιμισκή 4'));
  assert.match(phone.screenEl.innerHTML, /<b>20<\/b> δευτ\./);
});

test('ThessTarifas offers list: accepts or rejects a request, shows the active pickup, and the badge counts pending offers', () => {
  const service = {
    on: true,
    active: null,
    offers: [
      { id: 'thess-1', name: 'Μαρία', street: 'Εγνατία 12', remaining: 30, dest: { el: 'στη Βουλή', px: 1, pz: 2 } },
      { id: 'thess-2', name: 'Νίκος', street: 'Τσιμισκή 4', remaining: 40 },
    ],
    set(next) { this.on = !!next; return this.on; },
    accept(id) {
      const i = this.offers.findIndex((r) => r.id === id);
      if (i < 0) return null;
      const req = this.offers.splice(i, 1)[0];
      if (this.active) {
        this.active.remaining = 15;
        this.offers.unshift(this.active);
      }
      req.remaining = null;
      this.active = req;
      return req;
    },
    reject(id) {
      const i = this.offers.findIndex((r) => r.id === id);
      return i < 0 ? null : this.offers.splice(i, 1)[0];
    },
    cancel() { const old = this.active; this.active = null; return old; },
    update() {},
  };
  const root = new FakeElement('div'), uses = [];
  const phone = new Phone(root, { thess: service, tariff: fakeMeter('auto'), history: fakeHistory([]), hour: () => 14, now: () => new Date(2026, 11, 29, 14, 5), onUse: (what) => uses.push(what) });
  phone.open();
  clickApp(phone, 'thess');
  assert.ok(phone.screenEl.innerHTML.includes('Αιτήματα πελατών'));
  assert.ok(phone.screenEl.innerHTML.includes('Μαρία') && phone.screenEl.innerHTML.includes('Νίκος'));
  assert.match(phone.screenEl.innerHTML, /data-id="thess-1"/);
  assert.equal(phone.launchBadge.hidden, false);

  phone.screenEl.fire('click', { target: { className: 'accept', dataset: { id: 'thess-1' } } });
  assert.equal(service.active?.id, 'thess-1');
  assert.deepEqual(service.offers.map((r) => r.id), ['thess-2']);
  assert.ok(uses.includes('phone thess accept'));
  assert.match(phone.screenEl.innerHTML, /<article class="request on" data-id="thess-1"/);
  assert.match(phone.screenEl.innerHTML, /<button type="button" class="accept" data-id="thess-2">Αποδοχή<\/button>/);
  assert.ok(!phone.screenEl.innerHTML.includes('disabled'));

  // choosing another puts the first back on the list
  phone.screenEl.fire('click', { target: { className: 'accept', dataset: { id: 'thess-2' } } });
  assert.equal(service.active?.id, 'thess-2');
  assert.deepEqual(service.offers.map((r) => r.id), ['thess-1']);
  assert.match(phone.screenEl.innerHTML, /<article class="request on" data-id="thess-2"/);
  assert.ok(phone.screenEl.innerHTML.includes('Μαρία'));

  phone.screenEl.fire('click', { target: { className: 'reject', dataset: { id: 'thess-1' } } });
  assert.deepEqual(service.offers, []);
  assert.ok(uses.includes('phone thess reject'));
  assert.ok(!phone.screenEl.innerHTML.includes('Μαρία'));

  phone.screenEl.fire('click', { target: { className: 'cancel' } });
  assert.equal(service.active, null);
  assert.ok(uses.includes('phone thess cancel'));
  assert.ok(phone.screenEl.innerHTML.includes('Αναμονή για νέο επιβάτη'));
  assert.equal(phone.launchBadge.hidden, true);

  // a pending offer while closed puts the badge up and the home tile says how many
  service.offers = [{ id: 'thess-3', name: 'Άννα', street: 'Εγνατία', remaining: 12 }];
  phone.close();
  phone.update();
  assert.equal(phone.launchBadge.hidden, false);
  assert.match(phone.launchLive.textContent, /αιτήματα/);
  phone.open();
  assert.ok(phone.screenEl.innerHTML.includes('1 αίτημα'));
  phone.destroy();
});

test('tariff app: current rate, mode buttons, warnings, legal night note and hour changes', () => {
  const s = setup();
  const { phone, meter, events } = s;
  phone.open();
  clickApp(phone, 'tariff');
  assert.equal(phone.titleEl.textContent, 'Ταρίφα');
  assert.equal(phone.phone.getAttribute('data-screen'), 'tariff');
  assert.match(phone.screenEl.innerHTML, /class="tariff-app"/);
  assert.match(phone.screenEl.innerHTML, /Τώρα ισχύει: <b>Μονή<\/b>/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_HELP));
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_SINGLE));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_WARN));
  assert.match(phone.screenEl.innerHTML, /data-mode="auto" aria-pressed="true"/);
  assert.match(phone.screenEl.innerHTML, /data-mode="single" aria-pressed="false"/);
  assert.match(phone.screenEl.innerHTML, /data-mode="double" aria-pressed="false"/);

  const writes = phone.screenEl.htmlWrites;
  phone.update();
  phone.update();
  assert.equal(phone.screenEl.htmlWrites, writes, 'tariff is not redrawn when nothing changed');

  // manual double in the afternoon is unlawful and warns
  clickTariff(phone, 'double');
  assert.deepEqual(meter.calls, ['double']);
  assert.equal(meter.mode, 'double');
  assert.ok(events.use.includes('tariff double'));
  assert.match(phone.screenEl.innerHTML, /Τώρα ισχύει: <b>Διπλή<\/b>/);
  assert.match(phone.screenEl.innerHTML, /data-mode="double" aria-pressed="true"/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_WARN));
  assert.match(phone.screenEl.innerHTML, /role="alert"/);
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_DOUBLE_LEGAL));

  // back to automatic: single in the afternoon
  clickTariff(phone, 'auto');
  assert.deepEqual(meter.calls, ['double', 'auto']);
  assert.equal(meter.mode, 'auto');
  assert.ok(events.use.includes('tariff auto'));
  assert.match(phone.screenEl.innerHTML, /Τώρα ισχύει: <b>Μονή<\/b>/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_SINGLE));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_WARN));

  // automatic at 02:00 is double and legal
  s.setHour(2);
  phone.update();
  assert.match(phone.screenEl.innerHTML, /Τώρα ισχύει: <b>Διπλή<\/b>/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_DOUBLE_LEGAL));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_WARN));

  // manual double at 02:00 is legal too
  clickTariff(phone, 'double');
  assert.equal(meter.mode, 'double');
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_DOUBLE_LEGAL));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_WARN));

  // the same double becomes unlawful when the clock moves into the day
  s.setHour(14);
  phone.update();
  assert.match(phone.screenEl.innerHTML, /data-mode="double" aria-pressed="true"/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_WARN));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_DOUBLE_LEGAL));

  // single is always single and never warns
  clickTariff(phone, 'single');
  assert.equal(meter.mode, 'single');
  assert.match(phone.screenEl.innerHTML, /data-mode="single" aria-pressed="true"/);
  assert.match(phone.screenEl.innerHTML, /Τώρα ισχύει: <b>Μονή<\/b>/);
  assert.ok(phone.screenEl.innerHTML.includes(TARIFF_SINGLE));
  assert.ok(!phone.screenEl.innerHTML.includes(TARIFF_WARN));

  // an hour change redraws even when the effective rate stays single
  const beforeHour = phone.screenEl.htmlWrites;
  s.setHour(15);
  phone.update();
  assert.ok(phone.screenEl.htmlWrites > beforeHour);
  phone.backBtn.fire('click');
  assert.match(phone.screenEl.innerHTML, /phone-app-status single">Μονή</);
});

test('hotkey label follows changes and the subscription stops after destroy', () => {
  resetAll();
  try {
    const s = setup();
    const { phone, root } = s;
    assert.equal(phone.launchKey.textContent, 'I');
    bind('phone', 'KeyP');
    assert.equal(phone.launchKey.textContent, 'P');
    assert.equal(phone.launchKey.classList.contains('for-keys'), true);

    phone.destroy();
    assert.equal(root.children.length, 0);
    bind('phone', 'KeyO');
    assert.equal(phone.launchKey.textContent, 'P', 'no hotkey updates after destroy');
  } finally {
    resetAll();
  }
});

test('destroy removes listeners and elements, works on an open app, and is idempotent', () => {
  const s = setup();
  const { phone, root, events } = s;
  phone.open();
  clickApp(phone, 'thess');
  assert.equal(phone.screenEl.listenerCount('click'), 2);
  phone.destroy();
  assert.equal(phone.isOpen, false);
  assert.equal(phone.layer.hidden, true);
  assert.equal(root.children.length, 0);
  assert.equal(phone.launcher.removed, true);
  assert.equal(phone.layer.removed, true);
  assert.equal(phone.screenEl.listenerCount('click'), 0, 'thess app listener and phone delegation gone');

  const openCalls = events.open;
  const useCalls = events.use.length;
  phone.launcher.fire('click');
  phone.closeBtn.fire('click');
  phone.veil.fire('click');
  phone.backBtn.fire('click');
  phone.homeBtn.fire('click');
  phone.screenEl.fire('click', { target: target('phone-app', { app: 'tariff' }) });
  assert.equal(phone.isOpen, false);
  assert.equal(events.open, openCalls);
  assert.equal(events.use.length, useCalls);
  assert.doesNotThrow(() => phone.update());
  assert.doesNotThrow(() => phone.open());
  assert.equal(phone.isOpen, false, 'a destroyed phone does not reopen');
  assert.doesNotThrow(() => phone.destroy());

  const other = setup();
  other.phone.open();
  clickApp(other.phone, 'history');
  assert.equal(other.phone.screenEl.listenerCount('focusout'), 1);
  other.phone.destroy();
  assert.equal(other.phone.screenEl.listenerCount('click'), 0);
  assert.equal(other.phone.screenEl.listenerCount('focusout'), 0);
  assert.ok(!other.phone.screenEl.classList.contains('phone-history'));
  assert.equal(other.root.children.length, 0);
});
