// Whether the production build in .next is still current: exits 0 when it is, 1 when it is missing or older than the app source. Used by the local launchers.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const id = join(root, '.next', 'BUILD_ID');
if (!existsSync(id)) process.exit(1);
const built = statSync(id).mtimeMs;
const newer = (path) => statSync(path).mtimeMs > built;
const top = readdirSync(root).filter((f) => /^(next\.config\.|postcss\.config\.|tailwind\.config\.|drizzle\.config\.|instrumentation\.ts$|package(?:-lock)?\.json$|tsconfig\.json$)/.test(f));
if (top.some((f) => statSync(join(root, f)).isFile() && newer(join(root, f)))) process.exit(1);
for (const folder of ['src', 'app', 'lib', 'server', 'db']) {
  const start = join(root, folder);
  if (!existsSync(start)) continue;
  const stack = [start];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) stack.push(path);
      else if (newer(path)) process.exit(1);
    }
  }
}
process.exit(0);
