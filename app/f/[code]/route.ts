// The link that somebody sends to friends (lib/friends.ts): to the game, with the code in the address, where it stays until they drive (src/ui/where.js).
import { friendly } from '@/lib/friends';

export async function GET(_: Request, { params }: RouteContext<'/f/[code]'>) {
  const code = friendly((await params).code);
  return new Response(null, { status: 307, headers: { location: code ? `/?f=${code}` : '/', 'cache-control': 'no-store' } }); // what nobody has is a visit like any other
}
