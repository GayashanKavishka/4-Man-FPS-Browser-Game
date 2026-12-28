/** Mission geography in metres. North is -Z. Pure data shared by terrain, scattering, AI and mission scripting. */
export type V2 = readonly [number, number];
export const WORLD = 300; export const HALF = WORLD / 2; export const PLAY = 122;
export const PATH: V2[] = [[0, 112], [-6, 98], [-20, 82], [-36, 68], [-42, 52], [-36, 38], [-26, 26], [-12, 17], [4, 10], [18, 0], [28, -14], [30, -28], [24, -40]];
export const LEFT_ROUTE: V2[] = [[24, -40], [6, -42], [-18, -46], [-36, -58], [-34, -72], [-24, -78]];
export const RIGHT_ROUTE: V2[] = [[24, -40], [36, -50], [38, -64], [28, -74]];
export const EXFIL_ROUTE: V2[] = [[26, -80], [46, -82], [64, -74], [80, -60], [92, -44]];
export const ALL_PATHS = [PATH, LEFT_ROUTE, RIGHT_ROUTE, EXFIL_ROUTE];
export const SPAWN: V2 = [2, 115], RUINS: V2 = [-3, 25], OVERLOOK: V2 = [23, -39], CAMP: V2 = [0, -80], LZ: V2 = [94, -42], HUT: V2 = [-4, -93]; /** Log cover around the landing ground: west, south-west, north-west, north, south. */ export const LZ_COVER: V2[] = [[82.6, -41], [86, -33.4], [85, -49.8], [93.8, -54], [96.8, -30.4]];
export const CAMP_R = 29; export const CAMP_H = 1.2; export const WATER_Y = -1.55;
export const streamZ = (x: number) => 40 + 9 * Math.sin(x * 0.035 + 0.6) + 3 * Math.sin(x * 0.09);
export function segDist(x: number, z: number, pts: readonly V2[]) { let m = 1e9; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i]; const dx = bx - ax, dz = bz - az; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; }
export const pathDist = (x: number, z: number) => Math.min(segDist(x, z, PATH), segDist(x, z, LEFT_ROUTE) + 0.6, segDist(x, z, RIGHT_ROUTE) + 0.4, segDist(x, z, EXFIL_ROUTE) + 0.3);
export const dist2 = (x: number, z: number, p: V2) => Math.hypot(x - p[0], z - p[1]);
