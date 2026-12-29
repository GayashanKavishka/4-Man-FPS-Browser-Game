import { clamp, smooth, wrapAngle } from '../core/math';
/** How people step at a given speed. Pure functions; Soldier bends the recorded clips to fit them. */
export type Loco = 'walk' | 'jog' | 'sprint';
/** Metres travelled in one cycle (two steps) of each clip, the average hip height in it, the hip height wanted, and how much of its bounce to keep. */
export const CLIP: Record<Loco, { stride: number; hip: number; stand: number; crouch: number; bob: number }> = { walk: { stride: 1.34, hip: 0.95, stand: 0.945, crouch: 0.69, bob: 0.9 }, jog: { stride: 5.1, hip: 0.885, stand: 0.915, crouch: 0.755, bob: 0.3 }, sprint: { stride: 5.45, hip: 0.925, stand: 0.905, crouch: 0.77, bob: 0.45 } };
const table = (t: readonly (readonly [number, number])[], v: number) => { let i = 1; while (i < t.length - 1 && v > t[i][0]) i++; const [a, b] = [t[i - 1], t[i]]; return a[1] + (b[1] - a[1]) * clamp((v - a[0]) / (b[0] - a[0])); };
/** Cycles per second. People go faster by taking both longer and quicker steps. */
export const cadence = (v: number, crouch: boolean) => table(crouch ? [[0.3, 0.6], [1.2, 0.92], [1.8, 1.12], [2.8, 1.4], [4.5, 1.55]] : [[0.3, 0.55], [1, 0.82], [1.4, 0.94], [2, 1.1], [2.6, 1.27], [3.4, 1.37], [4.4, 1.42], [6, 1.54]], v);
/** Share of each clip at a speed; they add up to 1. */
export function mixAt(v: number): Record<Loco, number> { const run = smooth(1.95, 2.75, v), fast = smooth(4.3, 5.5, v); return { walk: 1 - run, jog: run * (1 - fast), sprint: run * fast }; }
/** Which way the hips point, and how the step is turned against them, for a man who looks along `face` and travels along `way`. Going backwards the steps run in reverse. */
export function stance(face: number, way: number, v: number, aiming: boolean): { hips: number; step: number; reverse: boolean } { const d = wrapAngle(way - face), reverse = Math.abs(d) > 1.85, e = reverse ? wrapAngle(d + Math.PI) : d; const most = aiming ? 0.55 + 0.5 * smooth(2.4, 4, v) : 0.5, hips = clamp(e * (aiming ? 0.6 + 0.3 * smooth(2.4, 4, v) : 0.7), -most, most); return { hips: wrapAngle(face + hips), step: e - hips, reverse }; }
