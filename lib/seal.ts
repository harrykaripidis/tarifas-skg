// Locks something away so that only this server can open it again: a player's own keys in the cookie of their browser (lib/own.ts), and our key for Instagram in the database, which is also copied to somewhere else every night (lib/insta.ts). The lock is made of SESSION_SECRET: with another one nothing opens any more.
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { secret } from './keys';

/** use: what it is for. What was sealed for one thing does not open for another. */
const lock = (use: string) => Buffer.from(hkdfSync('sha256', secret(), '', use, 32));

export function seal(what: unknown, use: string): string {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', lock(use), iv), inside = Buffer.concat([c.update(JSON.stringify(what)), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), inside]).toString('base64url');
}
/** Null: not ours, or from before the secret changed. */
export function unseal(sealed: string, use: string): unknown {
  const all = Buffer.from(sealed, 'base64url');
  if (all.length < 29 || !secret()) return null;
  try {
    const d = createDecipheriv('aes-256-gcm', lock(use), all.subarray(0, 12)).setAuthTag(all.subarray(12, 28));
    return JSON.parse(Buffer.concat([d.update(all.subarray(28)), d.final()]).toString());
  } catch {
    return null;
  }
}
