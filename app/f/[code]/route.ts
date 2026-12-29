// The link that somebody sends to friends (lib/friends.ts): to the game, with the code in the address, where it stays until they drive (src/ui/where.js).
import { friendly } from '@/lib/friends';
import { SIGNS } from '@/src/cities/signs.js';

export async function GET(req: Request, { params }: RouteContext<'/f/[code]'>) {
  const code = friendly((await params).code);
  if (!code) return new Response(null, { status: 307, headers: { location: SIGNS.athens.path, 'cache-control': 'no-store' } }); // what nobody has is a visit like any other
  const query = new URLSearchParams(new URL(req.url).search);
  query.set('f', code);
  return new Response(null, { status: 307, headers: { location: `${SIGNS.thessaloniki.path}?${query}`, 'cache-control': 'no-store' } });
}
