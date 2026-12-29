import assert from 'node:assert/strict';
import { test } from 'node:test';
import { UPLOAD, caption, signs } from './apps.js';

test('what is written under a film', () => {
  assert.match(caption('Η φουσκωτή Ακρόπολη'), /^Σήμερα στο ταξί: «Η φουσκωτή Ακρόπολη»\.\ntarifas-skg\.vercel\.app #ταρίφας #θεσσαλονίκη$/);
  assert.match(caption(), /^Σήμερα στο ταξί, με πελάτη\.\ntarifas-skg\.vercel\.app #ταρίφας #θεσσαλονίκη$/); // a story without a title
  const real = globalThis.location;
  globalThis.location = { host: 'www.friends.example' };
  try {
    assert.match(caption(), /^Σήμερα στο ταξί, με πελάτη\.\nfriends\.example #ταρίφας #θεσσαλονίκη$/);
  } finally {
    globalThis.location = real;
  }
});

test('every place where a film goes has its sign', () => {
  for (const n of ['whatsapp', ...Object.keys(UPLOAD)]) assert.match(signs(n), /<path d="M[^"]{100,}"/);
});
