import { requireReader } from '@/lib/admin';
import { built } from '@/lib/city';
import { settled } from '@/lib/settings';
import { SIGNS } from '@/src/cities/signs.js';
import { Listen } from './listen';
import { glance } from './kept';
import { Going } from './going';
import { Frame } from './nav';
import { Rights } from './only';
import { Card } from './player';

export default async function Inside({ children }: { children: React.ReactNode }) {
  const { role } = await requireReader();
  const [{ radio }, first] = await Promise.all([settled(), glance()]), all = built();
  return (
    <Rights edits={role === 'admin'}>
      <div className="app">
        <Going />
        <Frame first={first} />
        <main className="page">{children}</main>
        <Card many={all.length > 1} />
        {!!radio && <Listen cities={all.map((id) => ({ id, name: SIGNS[id].is }))} />}
      </div>
    </Rights>
  );
}
