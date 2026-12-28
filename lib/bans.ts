// Who is kept out of the city, and the addresses by which somebody is known who comes back in another browser. Reads neither lib/panel.ts nor lib/moderate.ts, which both need it.
// An address is kept for 30 days after it was last seen, and of whoever is kept out for as long as that lasts. The page /aporrito says so. They are in no copy of the database (deploy/backup.sh), and nobody but an admin sees them.
import { sql } from 'drizzle-orm';
import { rows } from './db';
import { home } from './guard';
import { type Settings, hold, settled } from './settings';

export const DAYS = 30;
const MOST = 12, LAST = 5; // others, and addresses, that a player's card has room for
export const CROWD = 5; // so many players with a finished ride: then strangers share this address, as on a mobile network, and it is shut to nobody
export const LATER = 60; // minutes that somebody new waits for the wireless at most, because somebody else at their address has been cut off

/** This number, and those under which they went on if they have gone to another device within the last hour, or to one after the other (lib/moves.ts): what is decided about them now may be for what they did before. */
export const both = async (player: string) => (await rows<{ id: string }>(sql`with recursive l (id) as (select ${player}::uuid union select to_id from moves join l on from_id = l.id where used_at > now() - interval '1 hour') select id from l`)).map((l) => l.id);
/** Keeps one player out of the city until then, whatever they have paid, or with 0 lets them in again. Who is driving is out at once. A player is a browser: with another one, or without its cookie and its memory, they are somebody else. If they have just gone to another device, it is meant for them there as well. */
export async function ban(who: string, until: number) {
  for (const one of await both(who)) await hold('banned', one, until);
}
/** Until when this player is kept out, or 0. */
export async function banned(who: string | null, now = Date.now()) {
  const until = (who && (await settled()).banned[who]) || 0;
  return until > now ? until : 0;
}

/** from: what Caddy says in X-Forwarded-For, or nothing at home. Of the long addresses only the half that belongs to a household counts. */
export const came = (from: string | undefined) => home((from || '').split(',')[0].trim());
/** Whoever comes to the city came from here. */
export async function seen(player: string, from: string | undefined) {
  const ip = came(from);
  if (ip) await rows(sql`insert into addresses (player_id, ip) values (${player}, ${ip}) on conflict (player_id, ip) do update set last_at = now() where addresses.last_at < now() - interval '10 minutes'`);
}
const kept = async (now: number) => Object.entries((await settled()).banned).flatMap(([id, until]) => (until > now ? [id] : []));
/** Drops those whose time is over. */
export async function tidy(now = Date.now()) {
  await rows(sql`delete from addresses where last_at < now() - ${DAYS}::int * interval '1 day' and not player_id::text = any (${sql.param(`{${(await kept(now)).join(',')}}`)}::text[])`);
}
/** Everything about this player is to go. That does not end a ban. */
export async function forget(player: string) {
  if (!(await banned(player))) await rows(sql`delete from addresses where player_id = ${player}`);
}

/** How many others with a finished ride came from the address `a.ip`. ids: whom not to count, because it is about them. */
const strangers = (ids: ReturnType<typeof sql.param>) => sql`(select count(*) from addresses o where o.ip = a.ip and not o.player_id = any (${ids}::uuid[]) and exists (select 1 from rides r where r.player_id = o.player_id and r.outcome = 'paid'))`;
/** The addresses that let nobody new into the city, because somebody who is kept out was there in the last 30 days, and until when each of them does. */
export async function shut(now = Date.now()): Promise<Map<string, number>> {
  const { banned: list } = await settled(), out = await kept(now), ids = sql.param(`{${out.join(',')}}`);
  if (!out.length) return new Map();
  const l = await rows<{ ip: string; id: string; last: number }>(sql`
    select a.ip, a.player_id as id, (extract(epoch from a.last_at) * 1000)::float8 as last from addresses a
    where a.player_id = any (${ids}::uuid[]) and a.last_at > now() - ${DAYS}::int * interval '1 day' and ${CROWD}::int > ${strangers(ids)}`);
  const until = new Map<string, number>();
  for (const a of l) until.set(a.ip, Math.max(until.get(a.ip) || 0, Math.min(list[a.id], a.last + DAYS * 86400e3)));
  return until;
}
/** Whether they have ever brought a ride to its end, also if all that has gone to another device since (lib/moves.ts). Then they are not new, and an address that is shut does not concern them. */
export const played = async (player: string) => (await rows(sql`select 1 as yes from rides where player_id = ${player} and outcome = 'paid' union all select 1 from moves where from_id = ${player} and used_at is not null limit 1`)).length > 0;

/** Who has come here for the first time after somebody at the same address was cut off the wireless by a strike, and until when they only listen: for as long as that lasts, LATER at most. It is often the same person in another browser, but it may be anybody in the house, so they have no strike and are told nothing about it.
 * quiet: who is off the air at this moment. It is worked out anew each time and written down nowhere: when the strike is taken back they may speak. Not where strangers share the address (CROWD). A pass changes nothing: the first one whom this was made for had a second code. Whoever has come from another device (lib/moves.ts), or has lost their cookie and still has their progress (lib/saves.ts), is as old as they were. */
export async function newcomers(quiet: Settings['quiet'], now = Date.now()): Promise<Map<string, number>> {
  const off = Object.keys(quiet).filter((id) => quiet[id] > now), ids = sql.param(`{${off.join(',')}}`);
  if (!off.length) return new Map();
  const l = await rows<{ id: string; until: number }>(sql`
    select b.player_id as id, (extract(epoch from max(least(t.back, f.first + make_interval(mins => ${LATER})))) * 1000)::float8 as until
    from talks t join addresses a on a.player_id = t.player_id and a.first_at <= t.at and a.last_at > t.at - interval '1 day' join addresses b on b.ip = a.ip
    cross join lateral (select least(min(first_at), (select created_at from players where id = b.player_id), (select created_at from saves where player_id = b.player_id)) as first from addresses where player_id = b.player_id) f
    where t.player_id = any (${ids}::uuid[]) and t.strike is not null and t.counts and t.back > now() and f.first > t.at and ${CROWD}::int > ${strangers(ids)}
    group by b.player_id`);
  return new Map(l.flatMap((p) => (p.until > now ? [[p.id, p.until] as const] : [])));
}

export type Near = { id: string; last: number; banned: boolean };
/** Where somebody came from, the last first, and who else came from there: often the same person, but also a family, a café, or strangers on a mobile network. of: how many those are in all. */
export async function around(player: string, now = Date.now()): Promise<{ addresses: { ip: string; last: number }[]; near: Near[]; of: number }> {
  const [addresses, others, out] = await Promise.all([
    rows<{ ip: string; last: number }>(sql`select ip, (extract(epoch from last_at) * 1000)::float8 as last from addresses where player_id = ${player} order by last_at desc limit ${LAST}`),
    rows<{ id: string; last: number; n: number }>(sql`
      select b.player_id as id, (extract(epoch from max(b.last_at)) * 1000)::float8 as last, (count(*) over ())::int as n
      from addresses a join addresses b on b.ip = a.ip and b.player_id <> a.player_id where a.player_id = ${player} group by b.player_id order by last desc limit ${MOST}`),
    kept(now),
  ]);
  return { addresses, near: others.map(({ id, last }) => ({ id, last, banned: out.includes(id) })), of: others[0]?.n || 0 };
}
/** How many people one address stands for: the addresses that are kept, those of one player alone, of two to four, and of more. turned: how often one that is shut has turned somebody away in these days, each try counted. */
export async function sharing() {
  const [r] = await rows<{ addresses: number; one: number; few: number; many: number; turned: number }>(sql`
    select count(*)::int as addresses, (count(*) filter (where n = 1))::int as one, (count(*) filter (where n between 2 and 4))::int as few, (count(*) filter (where n > 4))::int as many,
      (select coalesce(sum(n), 0) from usage where key = 'turned' and day > current_date - ${DAYS}::int)::int as turned
    from (select count(*) as n from addresses group by ip) as l`);
  return r;
}
