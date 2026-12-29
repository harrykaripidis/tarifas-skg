import { seller } from '@/lib/seller';
import { CONTACT } from '@/lib/site';

/** The day of the last change to what the two pages below say: move it along with every change that means something. */
export const CHANGED = '29 Δεκεμβρίου 2026';

/** Who makes the game. */
export async function Us() {
  return <p style={{ whiteSpace: 'pre-line' }}>{(await seller()).map((line) => line + '\n')}<a href={CONTACT} target="_blank" rel="noopener noreferrer">GitHub</a></p>;
}
