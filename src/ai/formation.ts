import type { V2 } from '../world/layout';
export type Formation = 'column' | 'wedge';
/** Breadcrumb trail of a leader, used so followers walk the same line rather than cutting through obstacles. */
export class Trail { pts: V2[] = []; push(p: V2) { const l = this.pts[this.pts.length - 1]; if (!l || Math.hypot(l[0] - p[0], l[1] - p[1]) > 0.5) { this.pts.push(p); if (this.pts.length > 90) this.pts.shift(); } }
  reset(p: V2, yaw: number) { this.pts = []; for (let i = 44; i >= 0; i--) this.pts.push([p[0] - Math.sin(yaw) * i * 0.6, p[1] - Math.cos(yaw) * i * 0.6]); }
  /** Point and heading a given distance back along the trail. */
  back(d: number): { p: V2; yaw: number } { const a = this.pts; let i = a.length - 1; for (; i > 0 && d > 0; i--) { const s = Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]); if (s >= d) { const t = d / s; return { p: [a[i][0] + (a[i - 1][0] - a[i][0]) * t, a[i][1] + (a[i - 1][1] - a[i][1]) * t], yaw: Math.atan2(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]) }; } d -= s; } const b = a[Math.min(1, a.length - 1)] ?? a[0]; return { p: a[0], yaw: Math.atan2(b[0] - a[0][0], b[1] - a[0][1]) }; } }
export function slot(tr: Trail, i: number, f: Formation, spacing = 2.5): V2 { const row = f === 'column' ? i + 1 : (i >> 1) + 1; const side = i % 2 ? 1 : -1; const b = tr.back(row * spacing + (f === 'column' ? 0.3 : 0)); const w = f === 'column' ? 0.75 : 1.9 * row; return [b.p[0] + Math.cos(b.yaw) * side * w, b.p[1] - Math.sin(b.yaw) * side * w]; }
/** Uses the slot when free, otherwise steps inwards to the trail, then further back. */
export function resolveSlot(tr: Trail, i: number, f: Formation, free: (p: V2) => boolean): V2 { const a = slot(tr, i, f); if (free(a)) return a; for (const e of [0, 0.8, 1.6, 2.4]) { const b = tr.back((f === 'column' ? i + 1 : (i >> 1) + 1) * 2.5 + e).p; if (free(b)) return b; } return a; }
