// «Ταξιλόγιο»: the passenger history screen of the in-game phone.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLEAR, EMPTY, SURE, ride, summary } from './passengers.js';
import { APP_NAME, HEAD, historyApp, historyHtml } from './history-app.js';

const AT = Date.UTC(2026, 11, 28, 21, 15);

const sample = () => [
  { name: 'Χάρης Καρυπίδης', stars: 5, from: 'Αριστοτέλους', to: 'Λευκός Πύργος', review: 'Ευγενικός και γρήγορος', fare: 12.3, tip: 2, at: AT, special: true, city: 'Θεσσαλονίκη' },
  { name: 'Άννα', stars: 4, from: 'Καμάρα', to: 'Πανεπιστήμιο', at: 0 },
];

/** A minimal DOM for the phone screen body: innerHTML, classes, listeners and a live `.clear` button. */
function pageMock() {
  const listeners = new Map();
  const pageClasses = new Set();
  let inner = '';
  const makeButton = () => {
    const classes = new Set();
    return {
      textContent: '',
      dataset: {},
      attrs: {},
      setAttribute(name, value) { this.attrs[name] = value; },
      classList: {
        add: (name) => classes.add(name),
        remove: (name) => classes.delete(name),
        contains: (name) => classes.has(name),
      },
    };
  };
  let button = makeButton();
  const page = {
    focused: 0,
    get innerHTML() { return inner; },
    set innerHTML(value) {
      inner = String(value);
      button = makeButton();
      if (inner.includes('class="home clear"')) button.textContent = CLEAR;
    },
    classList: {
      add: (name) => pageClasses.add(name),
      remove: (name) => pageClasses.delete(name),
      contains: (name) => pageClasses.has(name),
    },
    addEventListener(name, fn) {
      if (!listeners.has(name)) listeners.set(name, []);
      listeners.get(name).push(fn);
    },
    removeEventListener(name, fn) {
      const all = listeners.get(name);
      if (!all) return;
      const i = all.indexOf(fn);
      if (i >= 0) all.splice(i, 1);
      if (!all.length) listeners.delete(name);
    },
    querySelector(selector) {
      return selector === '.clear' && inner.includes('class="home clear"') ? button : null;
    },
    focus() { page.focused++; },
  };
  const fire = (name, event) => {
    for (const fn of [...(listeners.get(name) || [])]) fn(event);
  };
  const click = (onClear = false) => {
    const onButton = onClear && inner.includes('class="home clear"');
    const target = { closest: (selector) => (onButton && selector === '.clear' ? button : null) };
    fire('click', { target });
  };
  const blur = () => fire('focusout', { target: { closest: (selector) => (selector === '.clear' ? button : null) } });
  return {
    page,
    get button() { return button; },
    click,
    blur,
    count: (name) => (listeners.get(name) || []).length,
  };
}

test('empty list shows the app header, the empty note and no clear button', () => {
  for (const value of [[], undefined, null, 'not an array', 42, {}]) {
    const html = historyHtml(value);
    assert.match(html, /^<div class="history-app">/);
    assert.ok(html.includes(`>${APP_NAME}<`));
    assert.ok(html.includes(`>${HEAD}<`));
    assert.ok(html.includes(`<p class="empty">${EMPTY}</p>`), String(value));
    assert.ok(!html.includes('class="home clear"'), String(value));
    assert.ok(!html.includes('class="sum"'), String(value));
    assert.ok(!html.includes('<ul class="rides">'), String(value));
  }
});

test('non-empty list shows header, summary, every ride, special marker and money', () => {
  const entries = sample();
  const html = historyHtml(entries);
  assert.ok(html.includes(`>${APP_NAME}<`));
  assert.ok(html.includes(`>${HEAD}<`));
  assert.ok(html.includes(summary(entries)));
  assert.ok(html.includes('<ul class="rides">'));
  assert.ok(html.includes(ride(entries[0])));
  assert.ok(html.includes(ride(entries[1])));
  assert.ok(html.indexOf('Χάρης Καρυπίδης') < html.indexOf('Άννα'), 'newest stays first');

  assert.match(html, /<li class="ride special">/);
  assert.ok(html.includes('<b class="name">Χάρης Καρυπίδης</b>'));
  assert.ok(html.includes('<span class="special-tag">★ Ειδικός πελάτης</span>'));
  assert.match(html, /aria-label="5 στα 5"/);
  assert.match(html, /aria-label="4 στα 5"/);
  assert.ok(html.includes('Από: Αριστοτέλους'));
  assert.ok(html.includes('Προς: Λευκός Πύργος'));
  assert.ok(html.includes('<blockquote class="review">«Ευγενικός και γρήγορος»</blockquote>'));
  assert.ok(html.includes('Κούρσα 12,30 €'));
  assert.ok(html.includes('Τιπ 2,00 €'));
  assert.ok(html.includes('2 κούρσες'));
  assert.ok(html.includes('★ 4,5'));
  assert.ok(html.includes(`class="home clear"`));
  assert.ok(html.includes(CLEAR));
  assert.ok(html.includes('aria-live="polite"'));

  const noClear = historyHtml(entries, { clearable: false });
  assert.ok(noClear.includes('<li class="ride special">'));
  assert.ok(!noClear.includes('class="home clear"'));
  assert.ok(!noClear.includes(CLEAR));
  assert.match(historyHtml(entries, null), /class="home clear"/);
});

test('what passengers write stays text, never markup', () => {
  const entries = [{
    name: '<b>Κακός</b>',
    stars: 1,
    from: '<i>Α</i>',
    to: '<u>Β</u>',
    review: '<img src=x onerror=alert(1)>',
    city: '<script>x</script>',
    at: 0,
  }];
  const html = historyHtml(entries);
  for (const raw of ['<img', '<script', '<svg', '<b>Κακός</b>', '<i>Α</i>', '<u>Β</u>']) {
    assert.ok(!html.includes(raw), raw);
  }
  assert.ok(html.includes('<b class="name">&lt;b&gt;Κακός&lt;/b&gt;</b>'));
  assert.ok(html.includes('<blockquote class="review">«&lt;img src=x onerror=alert(1)&gt;»</blockquote>'));
  assert.ok(html.includes('Από: &lt;i&gt;Α&lt;/i&gt;'));
  assert.ok(html.includes('Προς: &lt;u&gt;Β&lt;/u&gt;'));
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
});

test('malformed entries are safe, and a null entry is a plain unknown ride', () => {
  const html = historyHtml([null, {}, { name: { toString: () => '<img src=x>' }, review: '<svg onload=1>' }]);
  assert.ok(html.includes('Άγνωστος επιβάτης'));
  assert.ok(html.includes('&lt;img src=x&gt;'));
  assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('<svg'));
  assert.ok(!html.includes('Invalid Date'));
});

test('the screen renders an array or a lazy function, and filters non-arrays', () => {
  const entries = sample();
  const direct = pageMock();
  historyApp(direct.page, { list: entries });
  assert.equal(direct.page.innerHTML, historyHtml(entries, { clearable: false }));
  assert.ok(direct.page.classList.contains('phone-history'));
  assert.ok(!direct.page.innerHTML.includes('class="home clear"'), 'no clear callback, no clear button');

  let calls = 0;
  const lazy = pageMock();
  historyApp(lazy.page, { list: () => (calls++, entries) });
  assert.equal(calls, 1, 'resolved on render, not before');
  assert.equal(lazy.page.innerHTML, direct.page.innerHTML);

  const broken = pageMock();
  historyApp(broken.page, { list: () => 'not an array', clear: () => assert.fail('nothing to clear') });
  assert.ok(broken.page.innerHTML.includes(`<p class="empty">${EMPTY}</p>`));
  assert.ok(!broken.page.innerHTML.includes('class="home clear"'));
});

test('the clear button is absent without a clear function, even when there are rides', () => {
  for (const clear of [undefined, null, false, 'nope', 42]) {
    const m = pageMock();
    historyApp(m.page, { list: sample(), clear });
    assert.ok(m.page.innerHTML.includes('Χάρης Καρυπίδης'));
    assert.ok(!m.page.innerHTML.includes('class="home clear"'));
    assert.ok(!m.page.innerHTML.includes(CLEAR));
  }
  const empty = pageMock();
  historyApp(empty.page, { list: [], clear: () => assert.fail('nothing to clear') });
  assert.ok(empty.page.innerHTML.includes(`<p class="empty">${EMPTY}</p>`));
  assert.ok(!empty.page.innerHTML.includes('class="home clear"'));
});

test('clearing asks first, calls clear once, and shows the empty screen even if list still has rides', () => {
  const m = pageMock(), entries = sample();
  let cleared = 0;
  historyApp(m.page, { list: () => entries, clear: () => cleared++ });
  assert.ok(m.page.innerHTML.includes(CLEAR));
  assert.ok(m.page.innerHTML.includes('Χάρης Καρυπίδης'));

  m.click(true);
  assert.equal(cleared, 0, 'the first press only asks');
  assert.equal(m.button.textContent, SURE);
  assert.ok(m.button.classList.contains('ask'));
  assert.equal(m.button.dataset.ask, '1');
  assert.ok(m.page.innerHTML.includes('Χάρης Καρυπίδης'), 'rides stay until the second press');

  m.click(true);
  assert.equal(cleared, 1, 'clear is called exactly once');
  assert.equal(m.page.innerHTML, historyHtml([], { clearable: true }));
  assert.ok(m.page.innerHTML.includes(`<p class="empty">${EMPTY}</p>`));
  assert.ok(!m.page.innerHTML.includes('Χάρης Καρυπίδης'));
  assert.ok(!m.page.innerHTML.includes('class="home clear"'));
  assert.equal(m.page.focused, 1);
  assert.equal(entries.length, 2, 'the source list was not touched by the screen');
});

test('another click or leaving the button forgets the confirmation', () => {
  const m = pageMock();
  let cleared = 0;
  historyApp(m.page, { list: sample(), clear: () => cleared++ });

  m.click(true);
  assert.equal(m.button.textContent, SURE);
  m.click(false);
  assert.equal(m.button.textContent, CLEAR);
  assert.ok(!m.button.classList.contains('ask'));
  assert.equal(m.button.dataset.ask, undefined);

  m.click(true);
  assert.equal(m.button.textContent, SURE);
  m.blur();
  assert.equal(m.button.textContent, CLEAR);
  assert.ok(!m.button.classList.contains('ask'));

  m.click(true);
  assert.equal(cleared, 0, 'it takes two presses again');
  m.click(true);
  assert.equal(cleared, 1);
});

test('cleanup removes the listeners and leaves the page clean', () => {
  const m = pageMock();
  let cleared = 0;
  const cleanup = historyApp(m.page, { list: sample(), clear: () => cleared++ });
  assert.equal(m.count('click'), 1);
  assert.equal(m.count('focusout'), 1);
  assert.ok(m.page.classList.contains('phone-history'));

  cleanup();
  cleanup();
  assert.equal(m.count('click'), 0);
  assert.equal(m.count('focusout'), 0);
  assert.ok(!m.page.classList.contains('phone-history'));

  m.click(true);
  assert.equal(m.button.textContent, CLEAR, 'no listener is left behind');
  assert.ok(!m.button.classList.contains('ask'));
  assert.equal(cleared, 0);
});

test('a missing page is harmless and cleanup is a no-op', () => {
  const cleanup = historyApp(null, { list: sample() });
  assert.equal(typeof cleanup, 'function');
  assert.doesNotThrow(() => cleanup());
});
