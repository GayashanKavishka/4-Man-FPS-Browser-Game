import { fbm, lerp, smooth, clamp } from '../core/math';
import { LEVEL } from '../state/save'; import { shipHeight } from './ship'; import { HILL_H, LOOKOUT, sightDist, track6Dist, yardDist } from './compound'; import { launchGround, launchHeight } from './launch'; import { LANE, TOWN_H, ringDist, streetDist, townDist, trackDist } from './town'; import { BASE, CONTACT, LANDING, OLD, climb, peak, trailDist } from './trail'; import { CAMP, CAMP_H, CAMP_R, HALF, LZ, OUTPOST, OVERLOOK, RUINS, SPAWN, WORLD, dist2, pathDist, streamZ, type V2 } from './layout';
/** Mission 2: gentle jungle, a level town, and a ring road that follows only the broad swells. */
function townHeight(x: number, z: number) { const broad = TOWN_H + (fbm(x * 0.012 + 40, z * 0.012 + 9, 2) - 0.5) * 7, pd = Math.min(ringDist(x, z) - LANE, trackDist(x, z) - 0.9, streetDist(x, z)); let h = broad + (fbm(x * 0.055 + 3, z * 0.055 + 8, 3) - 0.5) * 3 * smooth(0.2, 8, pd) + (fbm(x * 0.35, z * 0.35, 2) - 0.5) * 0.25 * smooth(0, 2, pd); h = lerp(h, TOWN_H, smooth(24, 5, townDist(x, z))); return h + smooth(108, 146, Math.max(Math.abs(x), Math.abs(z))) * 17; }
/** Mission 6: low jungle hills, level ground for the prison and its camp, one hill to look down from, and nothing high in between. */
function prisonHeight(x: number, z: number) { const broad = 1.6 + (fbm(x * 0.012 + 70, z * 0.012 + 19, 2) - 0.5) * 6, pd = Math.min(ringDist(x, z) - LANE, track6Dist(x, z) - 1.5); let h = broad + (fbm(x * 0.055 + 3, z * 0.055 + 8, 3) - 0.5) * 3.2 * smooth(0.2, 8, pd) + (fbm(x * 0.35, z * 0.35, 2) - 0.5) * 0.25 * smooth(0, 2, pd); h = lerp(h, Math.min(h, 1.3), smooth(6, 0, sightDist(x, z))); h = lerp(h, 0, smooth(20, 2, yardDist(x, z))); h = lerp(h, HILL_H, smooth(17, 4.5, dist2(x, z, LOOKOUT))); return h + smooth(112, 146, Math.max(Math.abs(x), Math.abs(z))) * 15 * smooth(8, 24, dist2(x, z, LOOKOUT)); }
/** Mission 3: hills that climb to a mountain, a road that follows the broad shape, level glades, and a brook the road runs through. */
function trailHeight(x: number, z: number) { const broad = 2.4 + climb(z) + (fbm(x * 0.014 + 7, z * 0.014 + 31, 3) - 0.5) * 9, td = trailDist(x, z), off = smooth(2.6, 12, td); const level = (p: V2, r: number, base: number) => { h = lerp(h, base, smooth(r + 9, r - 3, dist2(x, z, p))); }; let h = broad + (fbm(x * 0.055 + 3, z * 0.055 + 8, 3) - 0.5) * 5.5 * off + smooth(4, 22, td) * 1.6 - 0.1; h += (fbm(x * 0.35, z * 0.35, 2) - 0.5) * 0.3 * smooth(0.8, 4, td);
  level(BASE.at, BASE.r, 5.6); level(CONTACT.at, CONTACT.r - 4, 4.6); level(LANDING.at, LANDING.r, 15); for (const [a, b] of [...OLD.ruin, ...OLD.hut]) level([a, b], 7, 2.4 + climb(b) + (fbm(a * 0.014 + 7, b * 0.014 + 31, 3) - 0.5) * 9 + 0.5);
  const sd = Math.abs(z - streamZ(x)), ford = smooth(5, 2, td); h = lerp(h, lerp(-2.15 + fbm(x * 0.3, z * 0.3, 2) * 0.5, -1.74, ford), smooth(ford > 0 ? 17 : 10, 2.4, sd)); return h + peak(x, z) + smooth(116, 148, Math.max(Math.abs(x), Math.abs(z))) * 15; }
/** Analytic terrain height; everything else samples the baked grid below so visuals, physics and AI agree. */
export function rawHeight(x: number, z: number) { if (LEVEL === 2) return townHeight(x, z); if (LEVEL === 3) return trailHeight(x, z); if (LEVEL === 4) return shipHeight(x, z); if (LEVEL === 6) return prisonHeight(x, z); if (LEVEL === 7) return launchHeight(x, z); if (LEVEL === 5) return /* a level floor; deep water beyond the edge */ Math.max(Math.abs(x), Math.abs(z)) > 140 ? -8 : 0;
  const low = (fbm(x * 0.011 + 40, z * 0.011 + 12, 3) - 0.5) * 13 + 3.0; const od = dist2(x, z, OVERLOOK);
  let h = low + (fbm(x * 0.055 + 3, z * 0.055 + 8, 3) - 0.5) * 3.4 + 5.2 * Math.exp(-(od * od) / 340);
  const base = low + 5.2 * Math.exp(-(od * od) / 340); const pd = pathDist(x, z);
  h = lerp(h, base - 0.15, smooth(6.5, 1.2, pd) * 0.85);
  h = lerp(h, CAMP_H, smooth(CAMP_R + 17, CAMP_R - 2, dist2(x, z, CAMP)));
  h = lerp(h, 3.0, smooth(20, 9, dist2(x, z, LZ))); h = lerp(h, base, smooth(12, 5, dist2(x, z, SPAWN)) * 0.8); h = lerp(h, 2.6, smooth(13, 6, dist2(x, z, RUINS)));
  h = lerp(h, 2.8, smooth(16, 10, dist2(x, z, OUTPOST)) * 0.9); const sd = Math.abs(z - streamZ(x)); h = lerp(h, -2.15 + fbm(x * 0.3, z * 0.3, 2) * 0.5, smooth(9.5, 2.2, sd));
  h += (fbm(x * 0.35, z * 0.35, 2) - 0.5) * 0.28 * smooth(0.6, 3, pd);
  return h + smooth(112, 148, Math.max(Math.abs(x), Math.abs(z))) * 17;
}
export const GRID = WORLD + 1; const H = new Float32Array(GRID * GRID); let ready = false;
export function heights() { if (!ready) { for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) H[j * GRID + i] = rawHeight(i - HALF, j - HALF); ready = true; } return H; }
/** The ground that is drawn. Only a bridge makes it differ from what carries feet. */ let seen: Float32Array | null = null; export function shownHeights() { if (LEVEL !== 7) return heights(); if (!seen) { seen = new Float32Array(GRID * GRID); for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) seen[j * GRID + i] = launchGround(i - HALF, j - HALF); } return seen; }
export function groundY(x: number, z: number) { const g = heights(); const u = clamp(x + HALF, 0, WORLD - 0.001), v = clamp(z + HALF, 0, WORLD - 0.001); const i = u | 0, j = v | 0, a = u - i, b = v - j; const k = j * GRID + i;
  // Matches the triangle split used by the render mesh and the Rapier heightfield.
  const h00 = g[k], h10 = g[k + 1], h01 = g[k + GRID], h11 = g[k + GRID + 1]; return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b); }
export function slopeAt(x: number, z: number) { return Math.hypot(groundY(x + 0.7, z) - groundY(x - 0.7, z), groundY(x, z + 0.7) - groundY(x, z - 0.7)) / 1.4; }
