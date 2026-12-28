export type Quality = 'low' | 'medium' | 'high';
export const QUALITY = {
  low: { dpr: 0.75, shadow: 1024, shadowR: 28, veg: 0.45, dist: 0.7, ao: false, smaa: false, particles: 0.35, shafts: 14, bloom: false },
  medium: { dpr: 0.9, shadow: 2048, shadowR: 36, veg: 0.75, dist: 0.85, ao: false, smaa: true, particles: 0.7, shafts: 34, bloom: true },
  high: { dpr: 1, shadow: 4096, shadowR: 44, veg: 1, dist: 1, ao: true, smaa: true, particles: 1, shafts: 60, bloom: true },
} as const;
