// node scripts/shot.mjs name=url ... : captures pages concurrently in one GPU-backed Chrome
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--force_high_performance_gpu', '--ignore-gpu-blocklist'] });
await Promise.all(process.argv.slice(2).map(async (a) => { const i = a.indexOf('='), n = a.slice(0, i); const p = await b.newPage({ viewport: { width: 1600, height: 800 } });
  const seen = new Set(); p.on('console', (m) => { const t = m.text(), k = t.slice(0, 60); if (!(m.type() === 'error' || /build ms|shader|INVALID/i.test(t)) || /X3595|X4122|deprecated/.test(t) || seen.has(k)) return; seen.add(k); console.log(n, m.type(), t.slice(0, 600)); }); p.on('pageerror', (e) => console.log(n, 'PAGEERROR', e.message));
  await p.goto('http://localhost:5188/' + a.slice(i + 1).replace(/^\//, '')); await p.waitForFunction('window.ready===true', null, { timeout: 45000 }).catch(() => console.log(n, 'not ready')); await p.screenshot({ path: `test-output/${n}.png` }); }));
await b.close();
