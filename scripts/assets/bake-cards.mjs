// Requires the dev server. Bakes leaf cards and dilates colour under transparent pixels so mipmaps have no dark fringe.
import { chromium } from 'playwright-core'; import sharp from 'sharp';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message)); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
await p.goto('http://localhost:5188/tools/bake.html'); await p.waitForFunction('window.ready', null, { timeout: 40000 }); const cards = await p.evaluate('window.cards'); await b.close(); const N = 1024;
await Promise.all(Object.entries(cards).map(async ([n, [a, nn]]) => { const A = Buffer.from(a, 'base64'), M = Buffer.from(nn, 'base64');
  for (const [buf, fb] of [[A, null], [M, [128, 128, 255]]]) { let s = [0, 0, 0], c = 0; for (let i = 0; i < buf.length; i += 4) if (A[i + 3] > 200) { s[0] += buf[i]; s[1] += buf[i + 1]; s[2] += buf[i + 2]; c++; } const m = fb ?? s.map((v) => v / c);
    if (!fb) console.log(n, 'coverage', (c / N / N).toFixed(2), 'mean', m.map(Math.round));
    const al = fb ? Buffer.from(A) : null; for (let i = 0; i < buf.length; i += 4) { const k = (al ?? A)[i + 3] / 255; if (!fb && k > 0 && k < 1) for (let j = 0; j < 3; j++) buf[i + j] = Math.min(255, buf[i + j] / k); if (k < 0.5) for (let j = 0; j < 3; j++) buf[i + j] = m[j]; } }
  const raw = { raw: { width: N, height: N, channels: 4 } }; await sharp(A, raw).flip().webp({ quality: 88, alphaQuality: 95, exact: true }).toFile(`public/assets/tex/${n}_diff.webp`); await sharp(M, raw).removeAlpha().flip().webp({ quality: 90 }).toFile(`public/assets/tex/${n}_nor.webp`); }));
