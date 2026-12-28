// The mark of a channel of the wireless: the same wherever one is meant, as a city is its sign and a cab its plate.
import { CHANNEL } from '../say';

/** n: which one. 0 is both, for what an admin says. */
export const Way = ({ n }: { n: 0 | 1 | 2 }) => <span className="way" data-n={n} role="img" aria-label={n ? `Κανάλι ${n}` : 'Και στα δύο κανάλια'} title={n ? CHANNEL[n] : 'Και στα δύο'}>{n || '1 2'}</span>;
