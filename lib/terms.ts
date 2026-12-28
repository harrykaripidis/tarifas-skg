// For how long an admin can take somebody off the drivers' radio, or keep them out of the city. A file of its own because the pages of /admin need it in the browser too.
export const TERMS = { day: 'Μία μέρα', week: 'Μία εβδομάδα', ever: 'Για πάντα' } as const;
export type Term = keyof typeof TERMS;
export const EVER = Date.UTC(2100, 0); // for good. src/ui/door.js and src/game/wireless.js only see that it is years away
export const MINOR = EVER + 1000; // for good as well, because they have said that they are a child (lib/shield.ts): a second later, so that everybody who reads it can tell the two apart
export const EXTREME = EVER + 2000; // and because they have supported Golden Dawn, Kasidiaris or the Nazis there
export const isTerm = (v: unknown): v is Term => typeof v === 'string' && Object.hasOwn(TERMS, v);
export const until = (term: Term, now = Date.now()) => (term === 'ever' ? EVER : now + (term === 'week' ? 7 : 1) * 86400e3);
