// Watches the friends-mode window. If the window is closed by force, the PowerShell script's finally never runs:
// this detached watcher sees its parent gone, stops the child processes recorded in run.json (web, city, proxy,
// tunnel) and turns the Tailscale Funnel off, so nothing is left running or public.
//   usage: node friends/watch.mjs <orchestrator pid> [friends/.cache/run.json]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const parent = Number(process.argv[2]);
const runFile = resolve(process.argv[3] || 'friends/.cache/run.json');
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
    return JSON.parse(readFileSync(runFile, 'utf8'));
  } catch {
    return null;
  }
};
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

const state = read();
if (!state || state.owner !== parent) process.exit(0); // a newer session owns the state file, leave it alone

const pids = Object.values(state.pids || {}).filter((p) => Number.isInteger(p) && p > 0 && p !== process.pid);
for (const pid of pids) run('taskkill.exe', ['/PID', String(pid), '/T', '/F']);

const ts = tailscale();
if (ts) {
  const status = run(ts, ['funnel', 'status']);
  if (/Funnel on/i.test(status)) run(ts, ['funnel', 'reset']);
}
try {
  const now = read();
  if (now?.owner === parent) rmSync(runFile, { force: true });
} catch {}
