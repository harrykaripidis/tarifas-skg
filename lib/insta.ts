// The private messages that people send to our account on Instagram, so that Claude can read them (lib/mcp.ts). They stay at Instagram: each time they are asked for anew, and nothing of them is kept or logged here.
// The way in is INSTAGRAM_TOKEN, a key for this one account that Meta gives out for 60 days. How to get one: «Messages on Instagram» in docs/multiplayer.md. Used in time, a key can be exchanged for a fresh one. That is done here, about once a week while somebody reads, and the fresh one is sealed among the settings. Without any use for 60 days it is over, and a new one has to be made by hand.
import { createHash } from 'node:crypto';
import { eq, sql } from 'drizzle-orm';
import { settings } from '../db/schema';
import { db } from './db';
import { Refused } from './files';
import { key } from './keys';
import { seal, unseal } from './seal';
import { why } from './why';

const AT = 'https://graph.instagram.com', API = `${AT}/v26.0`; // Meta keeps a version for two years or so
const ROW = 'instagram', USE = 'our key for Instagram', DAY = 86400e3;
export const PAGE = 25, LATEST = 20; // conversations at once, and messages of one: of those Instagram gives out no more

export const connected = () => !!key('INSTAGRAM_TOKEN');

/** from: which INSTAGRAM_TOKEN this one comes from, as a hash: another one there begins anew. next: when to ask for a fresh one again. until: how long this one is good, once Meta has said so. */
type Kept = { from: string; token: string; next: number; until?: number };
async function pass(now: number): Promise<{ token: string; until?: number }> {
  const given = key('INSTAGRAM_TOKEN');
  if (!given) throw new Refused('Το Instagram δεν έχει συνδεθεί: λείπει το INSTAGRAM_TOKEN από τον διακομιστή.');
  const d = await db(), from = createHash('sha256').update(given).digest('base64url').slice(0, 16);
  const [row] = await d.select({ value: settings.value }).from(settings).where(eq(settings.key, ROW)), k = row?.value as Kept | undefined, old = k?.from === from ? unseal(k.token, USE) : null;
  const token = typeof old === 'string' ? old : given, last = typeof old === 'string' ? k! : null;
  if (last && now < last.next) return { token, until: last.until };
  // one that is not a day old yet is not exchanged: then it stays as it is until tomorrow
  const fresh = await get<{ access_token?: string; expires_in?: number }>(`${AT}/refresh_access_token`, { grant_type: 'ig_refresh_token' }, token).catch(() => null), got = !!fresh?.access_token;
  const is = { token: fresh?.access_token || token, until: got && fresh!.expires_in ? now + fresh!.expires_in * 1000 : last?.until };
  const value: Kept = { from, token: seal(is.token, USE), next: now + (got ? 7 : 1) * DAY, until: is.until };
  await d.insert(settings).values({ key: ROW, value }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: sql`now()` } });
  return is;
}

/** What Instagram has against it. code: its number for that. */
class Wrong extends Refused {
  constructor(readonly code: number, says: string) { super(says); }
}
async function get<T>(url: string, ask: Record<string, string>, token: string): Promise<T> {
  // the key goes along in the address, as Meta wants it: so no address is ever shown or logged
  const r = await fetch(`${url}?${new URLSearchParams({ ...ask, access_token: token })}`, { signal: AbortSignal.timeout(15_000) }).catch((e: unknown) => { throw new Refused(`Το Instagram δεν απαντάει (${hide(why(e), token)}).`); });
  const said = await r.json().catch(() => null) as (T & { error?: { code?: number; message?: string } }) | null;
  if (r.ok && said && !said.error) return said;
  const code = said?.error?.code ?? 0;
  throw new Wrong(code, code === 190 ? 'Το Instagram δεν δέχεται πια το κλειδί. Χρειάζεται καινούργιο INSTAGRAM_TOKEN στον διακομιστή.' : `Το Instagram δεν το έδωσε (${r.status}, ${code}): ${hide(said?.error?.message || '', token).slice(0, 300)}`);
}
const hide = (s: string, token: string) => s.replaceAll(token, '…').replaceAll(encodeURIComponent(token), '…');

type Link = { url?: string };
type Person = { id?: string; username?: string };
type Raw = {
  id: string; created_time?: string; from?: Person; message?: string; is_unsupported?: boolean;
  attachments?: { data?: { mime_type?: string; name?: string; file_url?: string; image_data?: Link; video_data?: Link }[] };
  shares?: { data?: { link?: string; name?: string }[] };
  story?: { mention?: { link?: string }; reply_to?: { link?: string } };
};
type Talk = { id: string; updated_time?: string; participants?: { data?: Person[] }; messages?: { data?: Raw[] } };
type Us = Person & { user_id?: string };

/** ours: from our account. parts: what came besides words, each with its address at Instagram, if there is one. Those of pictures are open to anybody for some days. */
export type Message = { at: number; ours: boolean; text: string; parts: { is: string; link?: string }[] };
/** who: the name of the other one, without @. waits: the last word is theirs. */
export type Conversation = { id: string; who: string | null; at: number; waits: boolean; last: Message | null };

const FEW = 'id,created_time,from,message,attachments{mime_type}', ALL = 'id,created_time,from,message,attachments{mime_type,name,file_url,image_data,video_data},shares{link,name},story,is_unsupported';
/** Asks for everything about the messages. Should Instagram no longer know one of these fields, it gives nothing at all (100), and then the few have to do. */
const asked = async <T>(url: string, fields: (of: string) => string, ask: Record<string, string>, token: string) => {
  const one = (of: string) => get<T>(url, { ...ask, fields: fields(of) }, token);
  return one(ALL).catch((e) => { if (e instanceof Wrong && e.code === 100) return one(FEW); throw e; });
};

const same = (p: Person | undefined, us: Us) => !!p && ((!!p.username && p.username === us.username) || (!!p.id && [us.id, us.user_id].includes(p.id)));
function message(m: Raw, us: Us): Message {
  const files = (m.attachments?.data ?? []).map((a) => {
    const kind = a.mime_type || '', link = a.image_data?.url || a.video_data?.url || a.file_url;
    return { is: a.image_data || kind.startsWith('image/') ? 'picture' : a.video_data || kind.startsWith('video/') ? 'video' : kind.startsWith('audio/') ? 'voice' : 'file', link };
  });
  const posts = (m.shares?.data ?? []).map((s) => ({ is: 'post', link: s.link })), { mention, reply_to: about } = m.story ?? {};
  const parts = [...files, ...posts, ...(mention ? [{ is: 'their story with us in it', link: mention.link }] : []), ...(about ? [{ is: 'answer to our story', link: about.link }] : []), ...(m.is_unsupported ? [{ is: 'something that only the app shows' }] : [])];
  return { at: Date.parse(m.created_time ?? '') || 0, ours: same(m.from, us), text: m.message ?? '', parts };
}
function conversation(t: Talk, us: Us): Conversation & { all: Message[] } {
  const all = (t.messages?.data ?? []).map((m) => message(m, us)).sort((a, b) => a.at - b.at), last = all.at(-1) ?? null;
  return { id: t.id, who: t.participants?.data?.find((p) => !same(p, us))?.username ?? null, at: Date.parse(t.updated_time ?? '') || last?.at || 0, waits: !!last && !last.ours, last, all };
}
const me = (token: string) => get<Us>(`${API}/me`, { fields: 'id,user_id,username' }, token);

/** The conversations, the latest first. after: from the page before. Those among the requests in which nothing has happened for 30 days Instagram leaves out. */
export async function conversations(after?: string, now = Date.now()) {
  const { token, until } = await pass(now);
  const [us, page] = await Promise.all([me(token), asked<{ data?: Talk[]; paging?: { next?: string; cursors?: { after?: string } } }>(`${API}/me/conversations`, (of) => `id,updated_time,participants,messages.limit(1){${of}}`, { platform: 'instagram', limit: String(PAGE), ...(after && { after }) }, token)]);
  const list: Conversation[] = (page.data ?? []).map((t) => { const { all, ...c } = conversation(t, us); return c; }).sort((a, b) => b.at - a.at);
  return { us: us.username ?? null, until, list, after: page.paging?.next ? page.paging.cursors?.after : undefined };
}
/** One of them: its latest messages in the order in which they were written. */
export async function messages(id: string, now = Date.now()) {
  const { token } = await pass(now);
  const [us, t] = await Promise.all([me(token), asked<Talk>(`${API}/${encodeURIComponent(id)}`, (of) => `id,updated_time,participants,messages.limit(${LATEST}){${of}}`, {}, token)]);
  const { all, last, ...c } = conversation(t, us);
  return { ...c, list: all };
}
