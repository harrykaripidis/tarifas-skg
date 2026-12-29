// Has the voice service read what a city still lacks. This one spends credits, each letter once: it goes on where it stopped, and what is there already is not paid for again.
// It needs ELEVENLABS_API_KEY, so it runs where that is, and two at a time, because those who drive wait for the same service.
// usage: npx tsx tools/record.ts <list.json> <folder> [how many, to try it first]
//   list.json: what tools/said.ts <city> and tools/street-voices.ts print, [{ id, who, text }]. Then both of them again with the folder, which packs what came.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { setTimeout as nap } from 'node:timers/promises';
import { services } from '../lib/talk/services';

const [list, to, most = '1e9'] = process.argv.slice(2), AT_ONCE = 2, SECOND = 8000, LONGEST = (letters: number) => 3 + letters * 0.2; // as in lib/spoken.ts
if (!process.env.ELEVENLABS_API_KEY) throw new Error('no ELEVENLABS_API_KEY');
type Item = { id: string; who: string; text: string };
mkdirSync(to, { recursive: true });
const all = JSON.parse(readFileSync(list, 'utf8')) as Item[], open = all.filter((l) => !existsSync(`${to}/${l.id}.mp3`)).slice(0, +most), failed: string[] = [];
const { voice } = services((name) => process.env[name] || '', () => {});
let letters = 0, done = 0, inARow = 0;
async function read({ id, who, text }: Item) {
  const parts: Buffer[] = [], v = voice(who, who === 'sloane', { format: 'mp3_44100_64', what: 'recorded' });
  v.onaudio = (a) => parts.push(Buffer.from(a, 'base64'));
  letters += text.length;
  await v.write(text), await v.end();
  await Promise.race([v.over, nap(30_000)]);
  v.close();
  const sound = Buffer.concat(parts), secs = sound.length / SECOND;
  if (!v.whole || !sound.length) throw new Error(v.error || 'cut short');
  if (secs > LONGEST(text.length)) throw new Error(`${secs.toFixed(1)} s`);
  writeFileSync(`${to}/${id}.part`, sound), renameSync(`${to}/${id}.part`, `${to}/${id}.mp3`);
}
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let l; inARow < 8 && (l = open.shift()); ) {
    for (let k = 1; ; k++) {
      try { await read(l), done++, inARow = 0; break; } catch (e) {
        if (k < 3) { await nap(k * 4000); continue; }
        failed.push(`${l.who} «${l.text}»: ${(e as Error).message}`), inARow++;
        break;
      }
    }
    if (done % 200 === 0) console.log(`${done} read, ${open.length} to go, ${letters} letters`);
  }
}));
console.log(`${done} read, ${failed.length} failed, ${letters} letters${inARow >= 8 ? '. Stopped: eight failed in a row' : ''}`);
for (const f of failed.slice(0, 30)) console.log(f);
process.exit(failed.length ? 1 : 0);
