// «Ιστορικό πελατών»: each ride, its stars, route, review and money; the empty page; and that clearing asks twice.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLEAR, EMPTY, SURE, passengerHistory, ride, stars, summary } from './passengers.js';

const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** A little DOM for the page: the sheet, its `.page`, the content box and the clear button. */
function sheetMock() {
  const listeners = {}, classes = new Set();
  const button = {
    textContent: '',
    classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c), contains: (c) => classes.has(c) },
  };
  const body = {
    innerHTML: '',
    querySelector: (sel) => (sel === '.clear' && body.innerHTML.includes('class="home clear"') ? button : null),
  };
  const page = {
    tabIndex: 0, focused: 0,
    addEventListener: (name, fn) => ((listeners[name] ||= []).push(fn)),
    focus: () => page.focused++,
  };
  const root = { querySelector: (sel) => (sel === '.page' ? page : sel === '.body' ? body : null) };
  const sheets = { calls: [], show(kind, from, html) { sheets.calls.push({ kind, from, html }); return root; } };
  const click = (onClear = false) => {
    const target = { closest: (sel) => (onClear && sel === '.clear' ? button : null) };
    for (const fn of listeners.click || []) fn({ target });
  };
  const blur = () => {
    const target = { closest: (sel) => (sel === '.clear' ? button : null) };
    for (const fn of listeners.focusout || []) fn({ target });
  };
  return { sheets, root, page, body, button, click, blur };
}

test('the summary counts the rides and their stars, in Greek with one figure after the comma', () => {
  assert.equal(summary([]), '');
  assert.equal(text(summary([{ stars: 5 }, { stars: 4 }, { stars: 4.5 }])), '3 κούρσες · μέση βαθμολογία ★ 4,5');
  assert.equal(text(summary([{ stars: 4 }])), '1 κούρσα · μέση βαθμολογία ★ 4,0');
  assert.equal(text(summary([{}, { stars: 0 }])), '2 κούρσες · μέση βαθμολογία —');
});

test('the stars are filled, half a star is a span, and the rest are empty, with a Greek label', () => {
  assert.match(stars(4.5), /^<p class="stars" role="img" aria-label="4,5 στα 5">★★★★<span>★<\/span><\/p>$/);
  assert.match(stars(3), /aria-label="3 στα 5">★★★<i>☆☆<\/i><\/p>$/);
  assert.match(stars(5), /aria-label="5 στα 5">★★★★★<\/p>$/);
  assert.match(stars(0), /aria-label="0 στα 5"><i>☆☆☆☆☆<\/i><\/p>$/);
  assert.match(stars(99), /aria-label="5 στα 5">★★★★★<\/p>$/);
});

test('one ride tells who, how many stars, where from and to, what was said, when and what it paid', () => {
  const at = Date.UTC(2026, 11, 28, 21, 15);
  const html = ride({ name: 'Χάρης Καρυπίδης', stars: 4.5, from: 'Αριστοτέλους', to: 'Λευκός Πύργος', review: 'Ευγενικός και γρήγορος', fare: 12.3, tip: 2, at, special: true, city: 'Θεσσαλονίκη' });
  assert.match(html, /^<li class="ride special">/);
  assert.ok(html.includes('<b class="name">Χάρης Καρυπίδης</b>'));
  assert.ok(html.includes('<span class="special-tag">★ Ειδικός πελάτης</span>'));
  assert.match(html, /aria-label="4,5 στα 5"/);
  assert.ok(html.includes('<span>★</span>'));
  assert.ok(html.includes('Από: Αριστοτέλους'));
  assert.ok(html.includes('Προς: Λευκός Πύργος'));
  assert.ok(html.includes('<blockquote class="review">«Ευγενικός και γρήγορος»</blockquote>'));
  const meta = html.match(/<p class="meta">([\s\S]*?)<\/p>/)?.[1] || '';
  assert.match(meta, /<time datetime="2026-12-28T21:15:00\.000Z">28 Δεκ 2026, 11:15 μ\.μ\.<\/time>/);
  assert.ok(meta.includes('Θεσσαλονίκη'));
  assert.ok(meta.includes('Κούρσα 12,30 €'));
  assert.ok(meta.includes('Τιπ 2,00 €'));
  assert.ok(!html.includes('Invalid Date'));

  const plain = ride({ name: 'Γιώργος', stars: 5, from: 'Α', to: 'Β' });
  assert.match(plain, /^<li class="ride">/);
  assert.ok(!plain.includes('Ειδικός πελάτης'));
  assert.ok(!plain.includes('review'));
  assert.ok(!plain.includes('€'));
});

test('what a passenger writes is only text, never parts of the page', () => {
  const html = ride({ name: '<b>Κακός</b>', from: '<i>Α</i>', to: '<u>Β</u>', review: '<img src=x onerror=alert(1)>', city: '<script>x</script>', at: 0 });
  for (const raw of ['<img', '<script', '<svg', '<b>Κακός</b>', '<i>Α</i>', '<u>Β</u>']) assert.ok(!html.includes(raw), raw);
  assert.ok(html.includes('<b class="name">&lt;b&gt;Κακός&lt;/b&gt;</b>'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(html.includes('«&lt;img src=x onerror=alert(1)&gt;»'));
  assert.ok(html.includes('&lt;i&gt;Α&lt;/i&gt;'));
  assert.ok(html.includes('&lt;u&gt;Β&lt;/u&gt;'));
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
  assert.ok(!html.includes('Invalid Date'));
  assert.ok(!html.includes('<time'));
});

test('a ride with missing fields is still a clean row, and never «Invalid Date»', () => {
  const empty = ride({ at: 0 });
  assert.equal(empty, ride({}));
  assert.equal(ride(null), ride({}));
  assert.ok(empty.includes('Άγνωστος επιβάτης'));
  assert.ok(empty.includes('Από: —'));
  assert.ok(empty.includes('Προς: —'));
  assert.ok(!empty.includes('€'));
  assert.ok(!empty.includes('Invalid Date'));
  assert.ok(!empty.includes('<time'));
  assert.ok(!empty.includes('<blockquote'));
  for (const at of [0, 'not a date', NaN, '']) {
    const html = ride({ at });
    assert.ok(!html.includes('Invalid Date'), String(at));
    assert.ok(!html.includes('<time'), String(at));
  }
});

test('the page opens empty and stays friendly, with no clear button', () => {
  const m = sheetMock();
  passengerHistory(m.sheets, 'from', { list: [], clear: () => assert.fail('nothing to clear') });
  assert.deepEqual(m.sheets.calls.map((c) => [c.kind, c.from]), [['passengers', 'from']]);
  assert.match(m.sheets.calls[0].html, /^<div class="page"><h2>Ιστορικό πελατών<\/h2>/);
  assert.equal(m.body.innerHTML, `<p class="empty">${EMPTY}</p>`);
  assert.ok(!m.body.innerHTML.includes('class="home clear"'));
});

test('the list can be an array or a function, kept newest first', () => {
  const entries = [
    { name: 'Νέος', stars: 5, from: 'Α', to: 'Β', review: 'Τέλεια', fare: 9, tip: 1, at: Date.UTC(2026, 11, 28, 21, 15) },
    { name: 'Παλιός', stars: 3, from: 'Γ', to: 'Δ', at: 0 },
  ];
  const arraySheet = sheetMock();
  passengerHistory(arraySheet.sheets, 'from', { list: entries });
  assert.match(arraySheet.body.innerHTML, /<ul class="rides">/);
  assert.ok(arraySheet.body.innerHTML.indexOf('Νέος') < arraySheet.body.innerHTML.indexOf('Παλιός'));
  assert.ok(arraySheet.body.innerHTML.includes('9,00 €'));
  assert.ok(arraySheet.body.innerHTML.includes('1,00 €'));
  assert.ok(!arraySheet.body.innerHTML.includes('class="home clear"'), 'no callback, no clear button');

  let calls = 0;
  const fnSheet = sheetMock();
  passengerHistory(fnSheet.sheets, 'from', { list: () => (calls++, entries) });
  assert.equal(calls, 1);
  assert.equal(fnSheet.body.innerHTML, arraySheet.body.innerHTML);
});

test('clearing asks first, then calls clear once and shows the empty page', () => {
  const m = sheetMock(), entries = [{ name: 'Χάρης Καρυπίδης', stars: 5, from: 'Α', to: 'Β', review: 'Τέλειος', fare: 10, tip: 0, at: Date.UTC(2026, 11, 28, 21, 15), special: true }];
  let cleared = 0;
  passengerHistory(m.sheets, 'from', { list: () => entries, clear: () => (cleared++, entries.length = 0) });
  assert.match(m.body.innerHTML, /class="home clear"/);
  assert.ok(m.body.innerHTML.includes(CLEAR));
  assert.match(m.body.innerHTML, /Χάρης Καρυπίδης/);

  m.click(true);
  assert.equal(cleared, 0, 'the first press only asks');
  assert.equal(m.button.textContent, SURE);
  assert.ok(m.button.classList.contains('ask'));
  assert.match(m.body.innerHTML, /Χάρης Καρυπίδης/, 'the rides are still there until the second press');

  m.click(true);
  assert.equal(cleared, 1);
  assert.equal(m.body.innerHTML, `<p class="empty">${EMPTY}</p>`);
  assert.ok(!m.body.innerHTML.includes('class="home clear"'));
  assert.ok(!m.button.classList.contains('ask'));
  assert.equal(m.page.focused, 1);
});

test('clearing an array still leaves the empty page', () => {
  const m = sheetMock(), entries = [{ name: 'Άννα', stars: 4, from: 'Α', to: 'Β' }];
  let cleared = 0;
  passengerHistory(m.sheets, 'from', { list: entries, clear: () => cleared++ });
  m.click(true);
  m.click(true);
  assert.equal(cleared, 1);
  assert.equal(m.body.innerHTML, `<p class="empty">${EMPTY}</p>`);
});

test('another press or leaving the button forgets the question', () => {
  const m = sheetMock(), entries = [{ name: 'Άννα', stars: 4, from: 'Α', to: 'Β' }];
  let cleared = 0;
  passengerHistory(m.sheets, 'from', { list: entries, clear: () => cleared++ });

  m.click(true);
  assert.equal(m.button.textContent, SURE);
  m.click(false); // somewhere else on the page
  assert.equal(m.button.textContent, CLEAR);
  assert.ok(!m.button.classList.contains('ask'));

  m.click(true);
  assert.equal(m.button.textContent, SURE);
  m.blur();
  assert.equal(m.button.textContent, CLEAR);
  assert.ok(!m.button.classList.contains('ask'));

  m.click(true);
  assert.equal(cleared, 0, 'it takes two presses again every time');
  m.click(true);
  assert.equal(cleared, 1);
});
