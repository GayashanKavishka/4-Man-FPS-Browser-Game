/** Static collision shapes shared by Rapier, navigation and cover selection. y is the shape centre. */
export interface Solid { x: number; y: number; z: number; hx: number; hy: number; hz: number; yaw: number; r?: number; surface: 'wood' | 'stone' | 'metal' | 'dirt'; cover?: boolean; nav?: boolean; /** a railing: people stop at it, bullets and eyes pass */ open?: boolean }
export const solids: Solid[] = [];
export const addBox = (x: number, y: number, z: number, hx: number, hy: number, hz: number, yaw = 0, surface: Solid['surface'] = 'wood', cover = false, nav = true) => { solids.push({ x, y, z, hx, hy, hz, yaw, surface, cover, nav }); };
export const addCyl = (x: number, y: number, z: number, r: number, hy: number, surface: Solid['surface'] = 'wood', cover = false) => { solids.push({ x, y, z, hx: r, hy, hz: r, yaw: 0, r, surface, cover, nav: true }); };
/** Raised walkable floors (cabins), so characters stand on boards rather than the terrain beneath. */
export const floors: { x: number; z: number; hx: number; hz: number; yaw: number; y: number }[] = [];
export function floorAt(x: number, z: number, base: number) { for (const f of floors) { const c = Math.cos(f.yaw), s = Math.sin(f.yaw), dx = x - f.x, dz = z - f.z; if (Math.abs(dx * c - dz * s) < f.hx && Math.abs(dx * s + dz * c) < f.hz) return Math.max(base, f.y); } return base; }
