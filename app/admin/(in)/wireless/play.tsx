'use client';
// A button that plays how something on the wireless sounded, for the admin alone.
import { useEffect, useRef, useState } from 'react';

let stop: (() => void) | null = null; // one at a time
/** of: what app/admin/tape/route.ts is asked for. */
export function Play({ of }: { of: string }) {
  const [now, set] = useState<'off' | 'wait' | 'on' | 'bad'>('off'), mine = useRef<(() => void) | null>(null);
  useEffect(() => () => mine.current?.(), []);
  const press = async () => {
    if (mine.current) return mine.current();
    stop?.();
    const sound = new Audio(); // made in the click itself, or Safari plays nothing
    let url = '';
    const end = (how: 'off' | 'bad' = 'off') => {
      if (mine.current !== own) return;
      sound.pause(), URL.revokeObjectURL(url), set(how), (mine.current = null);
      if (stop === own) stop = null;
    };
    const own = () => end();
    (stop = mine.current = own), set('wait');
    try {
      const r = await fetch(`/admin/tape?${of}`); // as a whole: for a file that comes from the server Safari asks in parts
      if (!r.ok) throw new Error(String(r.status));
      const file = await r.blob();
      if (mine.current !== own) return;
      sound.src = url = URL.createObjectURL(file);
      sound.onended = own;
      await sound.play();
      if (mine.current === own) set('on');
    } catch {
      end('bad');
    }
  };
  return (
    <button type="button" className="play" aria-pressed={now === 'on'} title={now === 'bad' ? 'Δεν παίζει: ίσως έχει σβηστεί' : now === 'on' ? 'Σταματήστε' : 'Ακούστε το'} aria-label={now === 'on' ? 'Σταματήστε' : 'Ακούστε το'} data-now={now} onClick={press}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={now === 'on' ? 'M7 6h10v12H7z' : 'M8 5.5v13l10.5-6.5z'} /></svg>
    </button>
  );
}
