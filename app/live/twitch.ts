// How many show the game live on Twitch right now, for the link on the front page and in the queue (src/game/streams.js).
// Twitch says so to whoever has an app there: TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET. How to get them: «Streams on Twitch» in docs/multiplayer.md. Without them there is no link.
// It is not in lib/, because all that is in there belongs to the city servers as well: they would change over for it.
import { key } from '../../lib/keys';
import { why } from '../../lib/why';

const GAME = '1007348378'; // «Tarifas» among the categories of Twitch: the number is in the address of its picture there
const FRESH = 120_000, PATIENCE = 5000; // milliseconds: between two questions, for all visitors together, and how long Twitch may take to answer

let live = 0, asked = -Infinity, token = '';

async function heard<T>(url: string, init: RequestInit): Promise<T | null> {
  const r = await fetch(url, { ...init, signal: AbortSignal.timeout(PATIENCE), cache: 'no-store' });
  if (r.status === 401) return null; // the token is over: they are good for about two months
  if (!r.ok) throw new Error(`${new URL(url).pathname}: ${r.status}`);
  return await r.json() as T;
}
async function ask(id: string, secret: string): Promise<number> {
  for (let n = 0; n < 2; n++) {
    token ||= (await heard<{ access_token?: string }>('https://id.twitch.tv/oauth2/token', { method: 'POST', body: new URLSearchParams({ client_id: id, client_secret: secret, grant_type: 'client_credentials' }) }))?.access_token || '';
    if (!token) break;
    const said = await heard<{ data?: { type?: string }[] }>(`https://api.twitch.tv/helix/streams?game_id=${GAME}&first=100`, { headers: { 'client-id': id, authorization: `Bearer ${token}` } });
    if (said) return said.data?.filter((s) => s.type === 'live').length ?? 0;
    token = '';
  }
  throw new Error('it does not take our key');
}

/** Nobody waits for Twitch: this is what it said last, and when that is old it is asked again behind the visitor's back. If it does not answer, nobody streams. */
export function streamed(now = Date.now()): number {
  const id = key('TWITCH_CLIENT_ID'), secret = key('TWITCH_CLIENT_SECRET');
  if (!id || !secret) return 0;
  if (now - asked > FRESH) {
    asked = now;
    void ask(id, secret).then((is) => void (live = is), (e) => ((live = 0), console.warn('[twitch]', why(e))));
  }
  return live;
}
