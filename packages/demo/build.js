// Produces a static site in packages/demo/dist that you can host anywhere
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

const OUT = join(import.meta.dir, 'dist');
const LIB_DIST = join(dirname(Bun.resolveSync('dovetailcss/package.json', import.meta.dir)), 'dist');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(import.meta.dir, 'src'), OUT, { recursive: true });
cpSync(LIB_DIST, OUT, { recursive: true });
console.log('demo site written to packages/demo/dist');
