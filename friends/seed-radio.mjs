// Sets the walkie-talkie («ασύρματος») on or off in the local web database (.data/db), so that the web app's
// /talk/status tells the page about it (menu ear button and radio privacy text).
//   usage: node friends/seed-radio.mjs [on|off]     (env: LOCAL_DB, default .data/db)
// Only PGlite is used: friends mode keeps DATABASE_URL empty and this never talks to Postgres.
// PGlite allows one process per folder: run this before the web app starts, never while it is running.
import { existsSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

const mode = (process.argv[2] || 'on').toLowerCase();
if (mode !== 'on' && mode !== 'off') {
  console.error('usage: node friends/seed-radio.mjs [on|off]');
  process.exit(2);
}
const dir = process.env.LOCAL_DB || '.data/db';
if (!existsSync(dir)) {
  console.error(`friends/seed-radio: ${dir} does not exist: run tools/db.mjs first.`);
  process.exit(1);
}
// Same row and format as settle() in lib/settings.ts: jsonb number, when it was switched on, or 0 for off.
const value = mode === 'on' ? Date.now() : 0;
const client = new PGlite(dir);
try {
  const table = await client.query(`select to_regclass('public.settings') as name`);
  if (!table.rows?.[0]?.name) throw new Error('the database has no settings table: run tools/db.mjs first');
  await client.query(
    `insert into settings (key, value) values ('radio', '${value}'::jsonb)
     on conflict (key) do update set value = excluded.value, updated_at = now()`,
  );
  console.log(`Walkie-talkie radio in ${dir}: ${mode}.`);
} catch (e) {
  console.error(`friends/seed-radio: ${e?.message || e}`);
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
