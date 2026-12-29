// Numbers that are much work to count: whoever asks for the same within a minute gets the same answer, also while it is still being counted.
const FRESH = process.env.LOCAL_DB?.startsWith('memory:') ? 0 : 60_000; // milliseconds. The tests change the numbers and look again at once

export function kept<A extends (string | number | undefined)[], T>(ask: (...of: A) => Promise<T>) {
  const known = new Map<string, { at: number; is: Promise<T> }>();
  return (...of: A): Promise<T> => {
    const key = JSON.stringify(of), was = known.get(key);
    if (was && Date.now() - was.at < FRESH) return was.is;
    const now = { at: Date.now(), is: ask(...of) };
    known.set(key, now);
    now.is.catch(() => known.get(key) === now && known.delete(key));
    return now.is;
  };
}
