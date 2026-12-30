/** Which graphics chip the browser is drawing with. Laptops with two GPUs often leave the browser on the weaker built-in one. */
function probe() { try { /* asked once: a second canvas costs a second */ const k = sessionStorage.getItem('four-man-gpu'); if (k) return k; } catch { /* no storage */ } try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return ''; const x = g.getExtension('WEBGL_debug_renderer_info'); const r = x ? String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)) : ''; g.getExtension('WEBGL_lose_context')?.loseContext(); try { if (r) sessionStorage.setItem('four-man-gpu', r); } catch { /* no storage */ } return r; } catch { return ''; } }
export const GPU_NAME = typeof document === 'undefined' ? '' : probe();
/** Built-in graphics: Intel, AMD APUs ("Radeon(TM) Graphics", Vega), or software rendering. */
export const INTEGRATED = /Intel|Radeon\(TM\) (Graphics|Vega)|Radeon Vega|SwiftShader|llvmpipe|Microsoft Basic/i.test(GPU_NAME) && !/Arc/i.test(GPU_NAME);
export const gpuLabel = () => (GPU_NAME.match(/ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, D3D|\)$)/)?.[1] ?? GPU_NAME).replace(/\((R|TM)\)/g, "").trim();
