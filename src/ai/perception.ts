import { clamp, smooth, wrapAngle } from '../core/math';
export interface SightInput { distance: number; /** angle between gaze and target, radians */ angle: number; /** 0..2 body points with clear line of sight */ visiblePoints: number; /** accumulated foliage on the line, 0..n */ foliage: number; crouched: boolean; prone?: boolean; /** target speed m/s */ speed: number; alerted: boolean }
export const VIEW_RANGE = 52, HALF_FOV = 1.05;
/** Detection gained per second. Zero when out of range, outside the view cone or occluded. */
export function detectionRate(s: SightInput) {
  if (s.visiblePoints <= 0) return 0; const range = VIEW_RANGE * (s.alerted ? 1.35 : 1) * (s.prone ? 0.36 : s.crouched ? 0.5 : 1); if (s.distance > range) return 0; const near = s.distance < 2.6; const fov = s.alerted ? 1.45 : HALF_FOV; if (!near && Math.abs(s.angle) > fov) return 0;
  const veil = Math.exp(-s.foliage * (s.crouched ? 1.25 : 0.6)); if (veil < 0.1 && !near) return 0;
  const prox = smooth(range, 5, s.distance), centre = near ? 1 : 1 - 0.65 * smooth(0.35, fov, Math.abs(s.angle)), motion = 0.55 + clamp(s.speed / 5) * 0.8;
  return (0.16 + 2.3 * prox * prox) * centre * motion * veil * (s.visiblePoints / 2) * (s.prone ? 0.4 : s.crouched ? 0.6 : 1) * (s.alerted ? 2.2 : 1); }
/** Radius in metres at which a sound is noticed. */
export const noiseRadius = { shot: 70, silenced: 3.5, sprint: 13, walk: 5.5, crouch: 0.8, impact: 9 } as const;
export const heard = (d: number, radius: number) => d < radius;
export const angleTo = (yaw: number, dx: number, dz: number) => wrapAngle(Math.atan2(dx, dz) - yaw);
/** Sums foliage density along a line in the ground plane. */
export function foliageBetween(ax: number, az: number, bx: number, bz: number, density: (x: number, z: number) => number) { const d = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(d)); let s = 0; for (let i = 1; i < n; i++) { const t = i / n; s += density(ax + (bx - ax) * t, az + (bz - az) * t) * (d / n); } return s; }
