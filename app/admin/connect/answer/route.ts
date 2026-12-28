import { me, slip } from '@/lib/admin';
import { agree, asked, refuse } from '@/lib/connect';
import { ours, same } from '@/lib/guard';

/** What somebody in the panel has pressed on /admin/connect. From there, by them, and for that very question. */
export async function POST(req: Request) {
  const f = await req.formData().catch(() => new FormData()), text = String(f.get('ask') || ''), ask = asked(text), who = await me();
  if (!ours(req) || !who || !ask || !same(String(f.get('slip') || ''), await slip(text))) return new Response('Αυτή η ερώτηση δεν ισχύει πια. Ξεκινήστε πάλι από το πρόγραμμα που θέλετε να συνδέσετε.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return new Response(null, { status: 303, headers: { location: f.get('to') === 'yes' ? await agree(ask, who.id) : refuse(ask), 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
}
