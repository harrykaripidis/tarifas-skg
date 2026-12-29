// ThessTarifas, the pickup-request app of the in-game phone: what it shows off, waiting and with a request, what it does with what a passenger is called, and that presses reach the game and stop after destroy.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { APP_NAME, thessHtml, thessApp } from './thess-app.js';

const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

/** A page with as much DOM as the app needs: innerHTML and click listeners. */
class FakePage {
  constructor() {
    this.innerHTML = '';
    this.handlers = [];
  }
  addEventListener(type, fn) {
    this.handlers.push({ type, fn });
  }
  removeEventListener(type, fn) {
    const i = this.handlers.findIndex((h) => h.type === type && h.fn === fn);
    if (i >= 0) this.handlers.splice(i, 1);
  }
  click(target) {
    for (const h of [...this.handlers]) if (h.type === 'click') h.fn({ target });
  }
  get count() {
    return this.handlers.length;
  }
}
const node = (className, parentElement = null) => ({ className, parentElement });

test('off: the app names itself, says it is closed, and shows no request even if one is left over', () => {
  assert.equal(APP_NAME, 'ThessTarifas');
  for (const html of [thessHtml(), thessHtml(null), thessHtml({ enabled: false }), thessHtml({ enabled: false, request: { name: 'Κρυφός', street: 'Κρυφή οδός', remaining: 9 } })]) {
    assert.match(html, /<section class="thess-app"[^>]*>/);
    assert.match(html, /<header class="app-head"><h3>ThessTarifas<\/h3>/);
    assert.match(html, /Ειδοποιήσεις για επιβάτες κοντά σας/);
    assert.match(html, /<button[^>]*class="thess-toggle toggle"[^>]*role="switch"[^>]*aria-checked="false"/);
    assert.match(html, /<span class="toggle-label">Κλειστή<\/span>/);
    assert.match(html, /<p class="thess-status off"[^>]*>Η εφαρμογή είναι κλειστή<\/p>/);
    assert.match(text(html), /Ανοίξτε την εφαρμογή για να δέχεστε αιτήματα επιβατών κοντά σας\./);
    assert.doesNotMatch(html, /class="request/);
    assert.doesNotMatch(html, /Αναμονή/);
    assert.doesNotMatch(html, /Κρυφός|Κρυφή οδός/);
    assert.doesNotMatch(html, /undefined|NaN/);
  }
});

test('on and idle: the switch is on and the app waits for a passenger', () => {
  const html = thessHtml({ enabled: true, request: null });
  assert.match(html, /<section class="thess-app on"[^>]*data-enabled="true"/);
  assert.match(html, /class="thess-toggle toggle"[^>]*role="switch"[^>]*aria-checked="true"/);
  assert.match(html, /<span class="toggle-label">Ενεργή<\/span>/);
  assert.match(html, /<p class="thess-status waiting"[^>]*>Αναμονή για νέο επιβάτη…<\/p>/);
  assert.doesNotMatch(html, /class="request/);
  assert.doesNotMatch(html, /Η εφαρμογή είναι κλειστή/);
});

test('on with a request: the card says who, where, how long and what to do, with a cancel button', () => {
  const html = thessHtml({ enabled: true, request: { name: 'Μαρία', street: 'Εγνατία 12', remaining: 42.9, woman: true } });
  assert.match(html, /<section class="thess-app on"/);
  assert.match(html, /<article class="request on"[^>]*>/);
  assert.match(html, /<p class="who">Μαρία<\/p>/);
  assert.match(html, /<p class="where">Εγνατία 12<\/p>/);
  assert.match(html, /<p class="remaining"><b>42<\/b> δευτ\.<\/p>/);
  assert.match(html, /<p class="accept-note">Πηγαίνετε να παραλάβετε τον επιβάτη<\/p>/);
  assert.match(html, /<button type="button" class="cancel">Ακύρωση<\/button>/);
  assert.doesNotMatch(html, /Αναμονή για νέο επιβάτη/);
  assert.doesNotMatch(html, /42\.9/);
});

test('on with a request: shows pickup street and chosen destination, and waits for the destination when not chosen yet', () => {
  const html = thessHtml({ enabled: true, request: { name: 'Μαρία', street: 'Εγνατία 12', remaining: 30, woman: true, dest: { el: 'στη Βουλή', en: 'Parliament', x: 1500, z: 0, px: 1500, pz: 0 } } });
  assert.match(html, /<p class="leg-label">Παραλαβή<\/p><p class="where">Εγνατία 12<\/p>/);
  assert.match(html, /<p class="leg-label">Προορισμός<\/p><p class="to">Βουλή<\/p>/);
  assert.ok(!html.includes('Καθορίζεται'));
  const waiting = thessHtml({ enabled: true, request: { name: 'Μαρία', street: 'Εγνατία 12', remaining: 30 } });
  assert.match(waiting, /<p class="leg-label">Προορισμός<\/p><p class="to pending">Καθορίζεται…<\/p>/);
  assert.match(thessHtml({ enabled: true, request: { name: 'Α', street: 'Β', remaining: 3, dest: {} } }), /<p class="to">Άγνωστος προορισμός<\/p>/);
  assert.match(thessHtml({ enabled: true, request: { name: 'Α', street: 'Β', remaining: 3, dest: { el: '   ' } } }), /<p class="to">Άγνωστος προορισμός<\/p>/);
});

test('a destination with markup stays text, and missing destination pieces never say undefined or NaN', () => {
  const html = thessHtml({ enabled: true, request: { name: 'Μαρία', street: 'Εγνατία', remaining: 5, dest: { el: '<img src=x onerror=alert(1)> & "q"; στη <b>πλατεία</b>' } } });
  assert.doesNotMatch(html, /<img src=x|<b>πλατεία/);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt; &amp; "q"; στη &lt;b&gt;πλατεία&lt;\/b&gt;/);
  const text = thessHtml({ enabled: true, request: { name: 'Α', street: 'Β', remaining: 0, dest: { el: null, en: undefined, x: NaN, z: null } } });
  assert.doesNotMatch(text, /undefined|NaN/);
  assert.match(text, /<p class="to">Άγνωστος προορισμός<\/p>/);
});

test('on with pending offers: a list with name, pickup, destination and accept/reject buttons', () => {
  const html = thessHtml({ enabled: true, offers: [
    { id: 'thess-1', name: 'Μαρία', street: 'Εγνατία 12', remaining: 42.9, dest: { el: 'στη Βουλή' } },
    { id: 'thess-2', name: 'Νίκος', street: 'Τσιμισκή 4', remaining: 30 },
  ] });
  assert.match(html, /<section class="thess-app on"/);
  assert.match(html, /<section class="offers" aria-label="Αιτήματα πελατών"><h3 class="offers-title">Αιτήματα πελατών<\/h3>/);
  assert.equal((html.match(/class="request offer"/g) || []).length, 2);
  assert.match(html, /<p class="who">Μαρία<\/p>/);
  assert.match(html, /<p class="who">Νίκος<\/p>/);
  assert.match(html, /<p class="where">Εγνατία 12<\/p>/);
  assert.match(html, /<p class="to">Βουλή<\/p>/);
  assert.match(html, /<p class="remaining"><b>42<\/b> δευτ\.<\/p>/);
  assert.match(html, /<button type="button" class="accept" data-id="thess-1">Αποδοχή<\/button>/);
  assert.match(html, /<button type="button" class="reject" data-id="thess-1">Απόρριψη<\/button>/);
  assert.ok(!html.includes('class="request on"'));
  const withActive = thessHtml({ enabled: true, active: { id: 'thess-9', name: 'Άννα', street: 'Εγνατία', remaining: null }, offers: [{ id: 'thess-1', name: 'Μαρία', street: 'Εγνατία', remaining: 10 }] });
  assert.match(withActive, /<article class="request on" data-id="thess-9"/);
  assert.match(withActive, /<button type="button" class="accept" data-id="thess-1">Αποδοχή<\/button>/);
  assert.ok(!withActive.includes('disabled'), 'another request can always be chosen');
  assert.match(withActive, /<p class="who">Άννα<\/p>/);
  assert.ok(withActive.includes('class="request offer"'));
});

test('accept and reject clicks reach the callbacks with the request id, and an active request hides its timer when accepted', () => {
  for (const [id, safe] of [['<img src=x>', '&lt;img src=x&gt;'], ['a"b;c', 'a&quot;b;c']]) {
    const html = thessHtml({ enabled: true, offers: [{ id, name: 'Α', street: 'Β', remaining: 5 }] });
    assert.doesNotMatch(html, /<img src=x>/);
    assert.ok(html.includes(`data-id="${safe}"`));
  }
  let current = { enabled: true, active: null, offers: [{ id: 'thess-1', name: 'Μαρία', street: 'Εγνατία', remaining: 20 }, { id: 'thess-2', name: 'Νίκος', street: 'Τσιμισκή', remaining: 10 }] };
  const calls = [];
  const page = new FakePage();
  const app = thessApp(page, {
    state: () => current,
    onAccept: (id) => {
      calls.push(['accept', id]);
      const req = current.offers.find((r) => r.id === id);
      const rest = current.offers.filter((r) => r.id !== id);
      const prev = current.active ? [{ ...current.active, remaining: 15 }] : [];
      current = { ...current, active: { ...req, remaining: null }, offers: [...prev, ...rest] };
    },
    onReject: (id) => {
      calls.push(['reject', id]);
      current = { ...current, offers: current.offers.filter((r) => r.id !== id) };
    },
  });
  page.click({ className: 'accept', dataset: { id: 'thess-1' } });
  assert.deepEqual(calls, [['accept', 'thess-1']]);
  assert.match(page.innerHTML, /<article class="request on" data-id="thess-1"/);
  let activeCardHtml = page.innerHTML.match(/<article class="request on"[\s\S]*?<\/article>/)?.[0] || '';
  assert.ok(!activeCardHtml.includes('class="remaining"'), 'an accepted request does not count down');
  assert.match(page.innerHTML, /<button type="button" class="accept" data-id="thess-2">Αποδοχή<\/button>/, 'another request can be chosen while one is active');
  page.click({ className: 'accept', dataset: { id: 'thess-2' } });
  assert.deepEqual(calls, [['accept', 'thess-1'], ['accept', 'thess-2']]);
  assert.match(page.innerHTML, /<article class="request on" data-id="thess-2"/);
  assert.match(page.innerHTML, /<article class="request offer" data-id="thess-1">/);
  assert.match(page.innerHTML, /<p class="who">Μαρία<\/p>/);
  page.click({ className: 'reject', dataset: { id: 'thess-1' } });
  assert.deepEqual(calls, [['accept', 'thess-1'], ['accept', 'thess-2'], ['reject', 'thess-1']]);
  assert.ok(!page.innerHTML.includes('Μαρία'));
  app.destroy();
});

test('remaining is whole seconds, never below zero, and bad numbers are zero', () => {
  const left = (remaining) => {
    const html = thessHtml({ enabled: true, request: { name: 'Α', street: 'Β', remaining } });
    return html.match(/<p class="remaining"><b>(\d+)<\/b> δευτ\.<\/p>/)?.[1];
  };
  assert.deepEqual([left(0), left(-7), left(NaN), left(undefined), left(null), left(''), left('15.9'), left(Infinity), left(0.9), left(120)], ['0', '0', '0', '0', '0', '0', '15', '0', '0', '120']);
});

test('what a passenger or a street is called is only text', () => {
  const html = thessHtml({ enabled: true, request: { name: '<img src=x onerror=alert(1)>', street: '<script>alert("x")</script> & "quoted"', remaining: 5 } });
  assert.doesNotMatch(html, /<img|<script/);
  assert.match(html, /<p class="who">&lt;img src=x onerror=alert\(1\)&gt;<\/p>/);
  assert.match(html, /<p class="where">&lt;script&gt;alert\("x"\)&lt;\/script&gt; &amp; "quoted"<\/p>/);
  assert.match(html, /<button type="button" class="cancel">Ακύρωση<\/button>/);
});

test('missing pieces of a request are safe and still leave a usable card', () => {
  for (const request of [{}, { name: '', street: '   ', remaining: null }, { name: null, street: undefined }, { name: 0, street: 12, remaining: '3' }]) {
    const html = thessHtml({ enabled: true, request }), shown = text(html);
    assert.match(html, /class="request on"/);
    assert.match(html, /class="cancel"/);
    assert.doesNotMatch(shown, /undefined|NaN/);
    assert.match(html, /<p class="remaining"><b>\d+<\/b> δευτ\.<\/p>/);
  }
  const empty = thessHtml({ enabled: true, request: {} });
  assert.match(empty, /<p class="who">Επιβάτης<\/p>/);
  assert.match(empty, /<p class="where">Άγνωστη διεύθυνση<\/p>/);
  const zero = thessHtml({ enabled: true, request: { name: 0, street: 12, remaining: 3 } });
  assert.match(zero, /<p class="who">0<\/p>/);
  assert.match(zero, /<p class="where">12<\/p>/);
  assert.match(zero, /<b>3<\/b>/);
});

test('the app renders from state, refreshes from a function or an object, and flips only through the game', () => {
  const seen = [];
  let current = { enabled: false, request: null };
  const page = new FakePage();
  const app = thessApp(page, { state: () => current, onToggle: (next) => { seen.push(next); current = { enabled: next, request: null }; } });
  assert.equal(page.innerHTML, thessHtml(current));
  assert.match(page.innerHTML, /Η εφαρμογή είναι κλειστή/);
  assert.equal(page.count, 1);

  // a switch inside the button still toggles, and the view redraws from the state the callback left
  page.click(node('thess-toggle toggle'));
  assert.deepEqual(seen, [true]);
  assert.match(page.innerHTML, /Αναμονή για νέο επιβάτη…/);
  page.click(node('', node('toggle-label', node('thess-toggle toggle'))));
  assert.deepEqual(seen, [true, false]);
  assert.match(page.innerHTML, /Η εφαρμογή είναι κλειστή/);

  // refresh reads the state function again, without a press
  current = { enabled: true, request: { name: 'Νίκος', street: 'Τσιμισκή 4', remaining: 11 } };
  app.refresh();
  assert.match(page.innerHTML, /Νίκος/);
  assert.match(page.innerHTML, /<b>11<\/b>/);

  // an object state is read live too
  const state = { enabled: true, request: null };
  const page2 = new FakePage();
  const app2 = thessApp(page2, { state });
  state.request = { name: 'Άννα', street: 'Αριστοτέλους', remaining: 30 };
  app2.refresh();
  assert.match(page2.innerHTML, /Άννα/);
  assert.equal(page2.handlers.length, 1);
});

test('cancel calls onDismiss and redraws; unrelated clicks do nothing; no options works too', () => {
  let current = { enabled: true, request: { name: 'Μαρία', street: 'Εγνατία', remaining: 20 } };
  const calls = [];
  const page = new FakePage();
  const app = thessApp(page, {
    state: () => current,
    onToggle: (next) => calls.push(['toggle', next]),
    onDismiss: () => { calls.push(['dismiss']); current = { enabled: true, request: null }; },
  });
  page.click(node('thess-head'));
  page.click(node('who', node('request on')));
  assert.deepEqual(calls, []);
  page.click(node('cancel', node('request on')));
  assert.deepEqual(calls, [['dismiss']]);
  assert.match(page.innerHTML, /Αναμονή για νέο επιβάτη…/);
  assert.doesNotMatch(page.innerHTML, /class="request/);

  const plain = new FakePage();
  const bare = thessApp(plain);
  assert.match(plain.innerHTML, /Η εφαρμογή είναι κλειστή/);
  bare.refresh();
  plain.click(node('thess-toggle'));
  assert.match(plain.innerHTML, /Η εφαρμογή είναι κλειστή/);
  bare.destroy();
});

test('destroy removes the listener, stops redrawing and is safe to repeat', () => {
  let current = { enabled: false };
  const calls = [];
  const page = new FakePage();
  const app = thessApp(page, { state: () => current, onToggle: (next) => calls.push(next), onDismiss: () => calls.push('dismiss') });
  assert.equal(page.count, 1);
  const before = page.innerHTML;
  app.destroy();
  assert.equal(page.count, 0);
  app.destroy();
  assert.equal(page.count, 0);
  page.click(node('thess-toggle'));
  page.click(node('cancel'));
  assert.deepEqual(calls, []);
  current = { enabled: true, request: { name: 'Χ', street: 'Ψ', remaining: 1 } };
  app.refresh();
  assert.equal(page.innerHTML, before);
});

test('a page without optional methods and a missing page do not throw', () => {
  const bare = { innerHTML: '' };
  const app = thessApp(bare, { state: { enabled: true, request: null }, onToggle() {} });
  assert.match(bare.innerHTML, /Αναμονή για νέο επιβάτη…/);
  app.refresh();
  assert.doesNotThrow(() => app.destroy());

  const onlyAdd = { innerHTML: '', addEventListener() {} };
  const app2 = thessApp(onlyAdd, { state: () => ({ enabled: false }) });
  assert.doesNotThrow(() => app2.destroy());

  const none = thessApp(null, { state: () => ({ enabled: true }) });
  assert.doesNotThrow(() => { none.refresh(); none.destroy(); });
});

test('the app sets no timers of its own', (t) => {
  const intervals = t.mock.method(globalThis, 'setInterval'), timeouts = t.mock.method(globalThis, 'setTimeout');
  let current = { enabled: true, request: { name: 'Α', street: 'Β', remaining: 10 } };
  const page = new FakePage();
  const app = thessApp(page, { state: () => current, onDismiss: () => (current = { enabled: true, request: null }) });
  app.refresh();
  page.click(node('cancel'));
  app.destroy();
  assert.equal(intervals.mock.callCount(), 0);
  assert.equal(timeouts.mock.callCount(), 0);
});
