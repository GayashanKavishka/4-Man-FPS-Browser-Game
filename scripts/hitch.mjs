// node scripts/hitch.mjs : longest frames around mission transitions, with the CPU share and new shader/texture counts. Run alone.
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--force_high_performance_gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto('http://localhost:5188/?test'); await p.waitForFunction('window.ready===true', null, { timeout: 50000 }); await p.evaluate(() => { em.god = true; em.mission.begin(); em.mission.cine = 99; }); await p.waitForFunction("em.phase==='playing'"); await p.waitForTimeout(1500);
const step = async (name, f) => { const r = await p.evaluate(async (src) => { const i0 = { prog: gl.info.programs.length, tex: gl.info.memory.textures, geo: gl.info.memory.geometries }; const u = em.update; const cpu = []; em.update = (d) => { const a = performance.now(); u.call(em, d); cpu.push(performance.now() - a); }; const a = performance.now(); (0, eval)(`(${src})()`); const call = performance.now() - a; const t = []; let l = performance.now(); const e = l + 3500; while (l < e) { await new Promise(requestAnimationFrame); const n = performance.now(); t.push(n - l); l = n; } em.update = u; const top = t.map((v, i) => [Math.round(v), i]).sort((x, y) => y[0] - x[0]).slice(0, 4); return { callMs: Math.round(call), worstFrames: top, worstUpdateMs: Math.round(Math.max(...cpu)), newPrograms: gl.info.programs.length - i0.prog, newTextures: gl.info.memory.textures - i0.tex, newGeometries: gl.info.memory.geometries - i0.geo }; }, f.toString()); console.log(name, JSON.stringify(r)); };
await step('idle in jungle', () => {});
await step('patrol spawns', () => em.mission.go('contact'));
await step('camp spawns', () => em.mission.go('overlook'));
await step('overlook view', () => { em.player.spawn(23, -39, 0.4); });
await step('camp view', () => { em.player.spawn(6, -56, 0.15); });
await step('hut view', () => { em.player.spawn(-4, -88, 0); });
await step('first shot', () => { em.input.fire = true; });
await step('exfil', () => { em.input.fire = false; em.mission.go('exfil'); });
await step('hunters spawn', () => { em.mission.huntT = 0.01; });
await b.close();
