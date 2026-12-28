// Builds optimised runtime assets into public/assets. Each asset is a separate process, limited to half the CPU cores.
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { MODELS } from './models.mjs';
await Promise.all(['models', 'tex', 'hdri', 'chars'].map((d) => mkdir(`public/assets/${d}`, { recursive: true })));
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const only = process.argv.slice(2);
let tasks = [['soldier.mjs', 'soldier'], ['soldier.mjs', 'militant'], ['textures.mjs'], ...Object.keys(MODELS).map((k) => ['model.mjs', k])];
if (only.length) tasks = tasks.filter((t) => only.some((o) => t.join(' ').includes(o)));
let failed = 0;
const run = ([f, ...a]) => new Promise((res) => {
  const p = spawn(process.execPath, ['--no-warnings', here(f), ...a], { stdio: ['ignore', 'pipe', 'pipe'] }); let o = '';
  p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d));
  p.on('close', (c) => { if (c) failed++; console.log(`${c ? 'FAIL' : 'ok'} ${f} ${a}\n${o.trim()}`); res(); });
});
await Promise.all(Array.from({ length: Math.max(2, availableParallelism() >> 1) }, async () => { for (let t; (t = tasks.shift());) await run(t); }));
process.exitCode = failed ? 1 : 0;
