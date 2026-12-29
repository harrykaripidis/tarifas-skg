// Watches the friends-mode window. If the window is closed by force, the PowerShell script's finally never runs:
// this detached watcher sees its parent gone, stops the child processes recorded in run.json (web, city, proxy,
// tunnel) and turns the Tailscale Funnel off, so nothing is left running or public.
//   usage: node friends/watch.mjs <orchestrator pid> [friends/.cache/run.json] [session id]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const parent = Number(process.argv[2]);
const runFile = resolve(process.argv[3] || 'friends/.cache/run.json');
const sessionId = process.argv[4] || '';
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === 'EPERM'; // exists, but belongs to somebody else
  }
};
const read = () => {
  try {
    return JSON.parse(readFileSync(runFile, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    return null;
  }
};
const ours = (state) => Boolean(state) && state.owner === parent && (!sessionId || state.sessionId === sessionId);
const tailscale = () => {
  for (const p of ['C:\\Program Files\\Tailscale\\tailscale.exe', 'tailscale']) {
    try {
      if (p === 'tailscale' || existsSync(p)) return p;
    } catch {}
  }
  return null;
};
const run = (file, args) => {
  try {
    return execFileSync(file, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
  } catch {
    return '';
  }
};

if (!Number.isInteger(parent) || parent <= 0) process.exit(0);
while (alive(parent)) await sleep(1000);
await sleep(400); // a normal exit's finally gets a moment to stop everything and remove run.json

// run.json is replaced atomically by the launcher, but retry briefly in case it is momentarily absent.
let state = read();
for (let i = 0; !state && i < 10; i++) {
  await sleep(100);
  state = read();
}
if (!ours(state)) process.exit(0); // a newer session owns the state file, leave it alone
if (!ours(read())) process.exit(0); // state was replaced by another session while we waited

const pids = Object.values(state.pids || {}).filter((p) => Number.isInteger(p) && p > 0 && p !== process.pid);
for (const pid of pids) run('taskkill.exe', ['/PID', String(pid), '/T', '/F']);

const ts = tailscale();
if (ts) {
  const status = run(ts, ['funnel', 'status']);
  if (/Funnel on/i.test(status)) run(ts, ['funnel', 'reset']);
}
try {
  const now = read();
  if (ours(now)) rmSync(runFile, { force: true });
} catch {}
