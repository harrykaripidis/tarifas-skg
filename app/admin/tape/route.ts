import { isAdmin } from '@/lib/admin';
import { allHeld, listen, reel, script } from '@/lib/tapes';

const LINE = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/, HELD = /^[\da-f]{12}$/;
const none = (status: number) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });
/** How the wireless sounded, for admins alone: a line of the last hours (?line=), or all of a stretch that is kept for longer, as one file (?held=) and as text (?held=…&as=text). */
export async function GET(req: Request) {
  if (!(await isAdmin())) return none(401);
  const q = new URL(req.url).searchParams, line = q.get('line') || '', held = q.get('held') || '';
  const send = (body: BodyInit, type: string, more: Record<string, string> = {}) => new Response(body, { headers: { 'content-type': type, 'cache-control': 'no-store', ...more } });
  if (LINE.test(line)) {
    const file = await listen(line);
    return file ? send(file, 'audio/wav', { 'content-length': String(file.length) }) : none(404);
  }
  const [h] = HELD.test(held) ? await allHeld(held) : [];
  if (!h) return none(404);
  const name = (end: string) => ({ 'content-disposition': `attachment; filename="asyrmatos-${h.city}-${new Date(h.since).toLocaleString('sv', { timeZone: 'Europe/Athens' }).slice(0, 16).replace(/\D+/g, '-')}.${end}"` });
  if (q.get('as') === 'text') return send((await script(held))!, 'text/plain; charset=utf-8', name('txt'));
  const { body, bytes } = await reel(held);
  return send(body, 'audio/wav', { ...name('wav'), 'content-length': String(bytes) });
}
