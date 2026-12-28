'use client';
import { useState } from 'react';
import type { Liked } from '@/lib/updates';
import { THUMB, like, pressed } from '@/src/ui/like.js';

/** «Μου αρέσει», and how many have said so. */
export function Like({ id, ...is }: Liked & { id: string }) {
  const [now, set] = useState<Liked>(is), [busy, wait] = useState(false);
  const press = async () => {
    if (busy) return;
    const next = pressed(now);
    wait(true), set(next);
    set((await like(id, next.mine)) || now), wait(false);
  };
  return <button type="button" className="like" aria-pressed={now.mine} onClick={press}><svg viewBox="0 0 20 20" aria-hidden="true"><path d={THUMB} /></svg>Μου αρέσει <b>{now.likes || ''}</b></button>;
}
