// npm run check: type-check, unit tests and production build, run side by side.
import { spawn } from 'node:child_process';
const run = (name, args) => new Promise((ok) => { const t = Date.now(); let out = ''; const p = spawn(process.execPath, args, { stdio: ['ignore', 'pipe', 'pipe'] }); p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d)); p.on('close', (c) => { console.log(`${c ? 'FAIL' : 'PASS'} ${name} ${((Date.now() - t) / 1000).toFixed(1)}s\n${out.trim()}\n`); ok(c); }); });
const r = await Promise.all([run('typecheck', ['node_modules/typescript/bin/tsc', '--noEmit']), run('unit tests', ['node_modules/vitest/vitest.mjs', 'run']), run('build', ['node_modules/vite/bin/vite.js', 'build'])]);
process.exitCode = r.some(Boolean) ? 1 : 0;
