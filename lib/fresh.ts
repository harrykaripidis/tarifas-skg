// Only for tests: a Postgres of their own that is there at once. Making one takes three seconds of a processor, so it is done once for each state of db/migrations and then read from a file.
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import * as schema from '../db/schema';
import type { Db } from './db';

const FROM = 'db/migrations', kept = globalThis as unknown as { tarifasDb?: Promise<Db | null> };
let mine: PGlite | undefined;
// Postgres looks after its statistics ten seconds after the last question, and for that long an open one would keep the process
after(() => mine?.close());

function file(migrated: boolean) {
  const hash = createHash('sha256').update(readFileSync(join(dirname(createRequire(import.meta.url).resolve('@electric-sql/pglite')), '../package.json')));
  if (migrated) for (const f of [...readdirSync(FROM).filter((f) => f.endsWith('.sql')).sort(), 'meta/_journal.json']) hash.update(`\n${f}\n`).update(readFileSync(join(FROM, f)));
  return join(tmpdir(), `tarifas-db-${process.getuid?.() ?? ''}-${hash.digest('hex').slice(0, 20)}.tar`);
}
async function first(at: string, migrated: boolean) {
  const db = await PGlite.create('memory://');
  if (migrated) await migrate(drizzle({ client: db }), { migrationsFolder: FROM });
  const all = Buffer.from(await (await db.dumpDataDir('none')).arrayBuffer()), mine = `${at}.${randomUUID()}`;
  await db.close();
  writeFileSync(mine, all, { mode: 0o600 }), renameSync(mine, at); // others may be reading or writing it at this moment
  return all;
}

/** Gives db() an empty database with all our tables, or, for whoever tries out the migrations themselves, with none. */
export async function fresh({ migrated = true } = {}): Promise<Db> {
  const at = file(migrated);
  let all: Buffer;
  try { all = readFileSync(at); } catch { all = await first(at, migrated); }
  mine = await PGlite.create('memory://', { loadDataDir: new Blob([new Uint8Array(all)]) });
  const db = drizzle({ client: mine, schema }) as unknown as Db;
  kept.tarifasDb = Promise.resolve(db);
  return db;
}
