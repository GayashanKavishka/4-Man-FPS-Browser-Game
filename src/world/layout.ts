/** Mission geography in metres. North is -Z. Pure data shared by terrain, scattering, AI and mission scripting. */
import { LEVEL } from '../state/save'; import { DROP, TRACK, roadDist } from './town'; import { PAD, brookZ, trailAt, trailOpen, TRAIL } from './trail';
export type V2 = readonly [number, number]; /** Mission 2 uses the town in town.ts; the places below then only exist far outside its map. Mission 3 likewise uses trail.ts. */ const TOWN_MAP = LEVEL === 2, TRAIL_MAP = LEVEL === 3, SEA_MAP = LEVEL === 4 /* the ship in ship.ts */, FAR: V2 = [900, 900];
export const WORLD = 300; export const HALF = WORLD / 2; export const PLAY = 122;
export const PATH: V2[] = [[0, 112], [-6, 98], [-20, 82], [-36, 68], [-42, 52], [-36, 38], [-26, 26], [-12, 17], [4, 10], [18, 0], [28, -14], [30, -28], [24, -40]];
export const LEFT_ROUTE: V2[] = [[24, -40], [6, -42], [-18, -46], [-36, -58], [-34, -72], [-24, -78]];
export const RIGHT_ROUTE: V2[] = [[24, -40], [36, -50], [38, -64], [28, -74]];
export const EXFIL_ROUTE: V2[] = [[26, -80], [46, -82], [64, -74], [80, -60], [92, -44]];
const leg = (a: number, b: number): V2[] => Array.from({ length: 12 }, (_, i) => { const q = trailAt(a + ((b - a) * i) / 11); return [q.x, q.z]; });
export const ALL_PATHS: V2[][] = TRAIL_MAP ? [leg(20, TRAIL), leg(60, 240), leg(240, 480), leg(480, TRAIL)] : TOWN_MAP ? [TRACK, [[0, 92], [0, 62]], [[-52, 92], [52, 92]], [[-52, -92], [52, -92]]] : [PATH, LEFT_ROUTE, RIGHT_ROUTE, EXFIL_ROUTE];
export const SPAWN: V2 = TRAIL_MAP || SEA_MAP ? FAR : TOWN_MAP ? DROP : [2, 115], RUINS: V2 = TRAIL_MAP || SEA_MAP ? FAR : [-3, 25], OVERLOOK: V2 = LEVEL !== 1 ? FAR : [23, -39], CAMP: V2 = TRAIL_MAP || SEA_MAP ? FAR : [0, -80], LZ: V2 = SEA_MAP ? FAR : TRAIL_MAP ? PAD : [94, -42], HUT: V2 = SEA_MAP ? FAR : TRAIL_MAP ? [-104, 113] : [-4, -93]; /** Log cover around the landing ground: west, south-west, north-west, north, south. */ export const LZ_COVER: V2[] = [[82.6, -41], [86, -33.4], [85, -49.8], [93.8, -54], [96.8, -30.4]];
/** The small camp at the old storehouse, its fire, and the place on the trail where the team takes cover before attacking it. */ export const OUTPOST: V2 = TRAIL_MAP || SEA_MAP ? FAR : [-3, 18], OUTPOST_FIRE: V2 = [-2.5, 17.5], HIDE: V2 = TRAIL_MAP || SEA_MAP ? FAR : [-21.5, 23.1];
/** A spot at HIDE: metres to the right (+) or left of the trail, and metres back from the logs. */ export const hideSpot = (side: number, back: number): V2 => [HIDE[0] + 0.54 * side - 0.84 * back, HIDE[1] + 0.84 * side + 0.54 * back];
/** Where the men lie in wait in the opening scene; bushes are planted around the last two. */ export const AMBUSHERS = { Lalith: [2.6, 98.3], Galta: [2.5, 105], Hakka: [-2.3, 100.8], Saradiyal: [-9.6, 101.6] } as const satisfies Record<string, V2>;
/** Closed tents in the main camp: x, z, turn. */ export const TENTS: [number, number, number][] = [[-5.2, -61.8, 0.5], [9.2, -59.4, -0.9], [5.4, -78.4, 1.2], [-8.8, -79.8, -0.4], [-22.2, -66.8, 0.9]];
export const CAMP_R = 29; export const CAMP_H = 1.2; export const WATER_Y = SEA_MAP ? 0 : TOWN_MAP ? -60 : -1.55;
export const streamZ = (x: number) => TRAIL_MAP ? brookZ(x) : TOWN_MAP || SEA_MAP ? 9999 : 40 + 9 * Math.sin(x * 0.035 + 0.6) + 3 * Math.sin(x * 0.09);
export function segDist(x: number, z: number, pts: readonly V2[]) { let m = 1e9; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i]; const dx = bx - ax, dz = bz - az; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; }
export const pathDist = (x: number, z: number) => SEA_MAP ? 0 : TRAIL_MAP ? trailOpen(x, z) : TOWN_MAP ? roadDist(x, z) : Math.min(segDist(x, z, PATH), segDist(x, z, LEFT_ROUTE) + 0.6, segDist(x, z, RIGHT_ROUTE) + 0.4, segDist(x, z, EXFIL_ROUTE) + 0.3);
export const dist2 = (x: number, z: number, p: V2) => Math.hypot(x - p[0], z - p[1]);
