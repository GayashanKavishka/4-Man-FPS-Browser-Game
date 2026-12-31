import { INTEGRATED } from './gpu';
export type Quality = 'low' | 'medium' | 'high';
const PRESETS = {
  low: { dpr: 0.75, shadow: 1024, shadowR: 28, veg: 0.45, dist: 0.7, ao: false, smaa: false, particles: 0.35, shafts: 14, bloom: false },
  medium: { dpr: 0.9, shadow: 2048, shadowR: 36, veg: 0.75, dist: 0.85, ao: false, smaa: true, particles: 0.7, shafts: 34, bloom: true },
  high: { dpr: 1, shadow: 3072, shadowR: 44, veg: 1, dist: 1, ao: true, smaa: true, particles: 1, shafts: 60, bloom: true },
};
type Preset = (typeof PRESETS)['high'];
/** Built-in graphics are held back by the number of pixels: Medium keeps its plants, glow and smooth edges there, and draws them a little less finely. */
if (INTEGRATED) Object.assign(PRESETS.medium, { dpr: 0.75, shadow: 1024 });
/** Development only: `?qo=ao:0,shadow:2048` overrides preset values, so each effect's cost can be measured. */
const over: Partial<Preset> = {};
if (import.meta.env.DEV && typeof location !== 'undefined') for (const kv of (new URLSearchParams(location.search).get('qo') ?? '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); (over as Record<string, number | boolean>)[k] = v === '0' && ['ao', 'smaa', 'bloom'].includes(k) ? false : v === '1' && ['ao', 'smaa', 'bloom'].includes(k) ? true : +v; }
export const QUALITY: Record<Quality, Preset> = { low: { ...PRESETS.low, ...over }, medium: { ...PRESETS.medium, ...over }, high: { ...PRESETS.high, ...over } };
