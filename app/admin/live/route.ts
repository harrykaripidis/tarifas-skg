import { me } from '@/lib/admin';
import { glance } from '../(in)/kept';

/** The rail of /admin asks again and again: all cities as they are now, and a few numbers of today. */
export async function GET() {
  if (!(await me())) return new Response(null, { status: 401 });
  return Response.json(await glance(), { headers: { 'cache-control': 'no-store' } });
}
