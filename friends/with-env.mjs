// Small launcher used by friends/start-friends.ps1: runs a command with extra environment variables.
// It exists because Windows PowerShell cannot set an environment variable to an empty string for a child
// process, and friends mode needs DATABASE_URL="" (to force the local PGlite databases even if .env.keys has
// a real Postgres URL). The spec is passed as base64 JSON: { cmd, args, env, shell? }.
import { spawn } from 'node:child_process';

const spec = JSON.parse(Buffer.from(process.argv[2] || '', 'base64').toString('utf8'));
const args = Array.isArray(spec.args) ? spec.args : spec.args ? [spec.args] : [];
const child = spawn(spec.cmd, args, {
  cwd: process.cwd(),
  env: { ...process.env, ...(spec.env || {}) },
  stdio: 'inherit',
  windowsHide: true,
  shell: Boolean(spec.shell),
});
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    try { child.kill(); } catch {}
  });
}
child.on('error', (e) => {
  console.error(`[friends] could not start ${spec.cmd}: ${e.message}`);
  process.exit(1);
});
child.on('exit', (code, signal) => {
  process.exit(code ?? (signal ? 1 : 0));
});
