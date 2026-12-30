/** Mission 6: the prison seen from outside, in metres. The building of prison.ts stands in the middle; round it a small camp behind a wire fence, jungle, a hill to look down from, and the ring road of town.ts. North is -Z. Pure data. */
import type { V2 } from './layout'; import { ringDist } from './town';
/** The level ground inside the fence. */ export const YARD = { x0: -46, x1: 52, z0: -31, z1: 33 };
export const yardDist = (x: number, z: number) => { const dx = Math.max(YARD.x0 - x, x - YARD.x1), dz = Math.max(YARD.z0 - z, z - YARD.z1); return dx > 0 && dz > 0 ? Math.hypot(dx, dz) : Math.max(dx, dz); };
/** Hakka's place on the hill, and the two beside him. */ export const LOOKOUT: V2 = [111, 11], HILL_H = 11.5; export const BESIDE: Record<'Saradiyal' | 'Galta', V2> = { Saradiyal: [111.6, 13.4], Galta: [111.8, 8.6] };
export const TOWERS: V2[] = [[45, -23], [45, 25]]; /** where a man stands on a tower */ export const TOWER_H = 4.05;
/** The gate in the eastern fence, and the one behind the building. */ export const GATE6: V2 = [52, 1], BACK6: V2 = [-46, 9], GATE_W = 2.6;
/** Tracks from the gates to the ring road. */ export const TRACKS6: V2[][] = [[[26, 1], [52, 1], [66, 3], [80, 1], [92, 0]], [[-26, 9], [-46, 9], [-62, 11], [-78, 8], [-92, 5]]];
const seg = (x: number, z: number, a: V2, b: V2) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
export const track6Dist = (x: number, z: number) => Math.min(...TRACKS6.flatMap((t) => t.slice(1).map((b, i) => seg(x, z, t[i], b))));
/** Metres from the nearest road or track, 0 on it and inside the fence. */ export const road6Dist = (x: number, z: number) => Math.max(0, Math.min(ringDist(x, z) - 3.1, track6Dist(x, z) - 1.5, yardDist(x, z)));
/** Outside the ground that was cleared of trees between the hill and the camp; negative inside it. */
export const sightDist = (x: number, z: number) => { const L = LOOKOUT[0] + 4 - YARD.x1, k = (LOOKOUT[0] + 4 - x) / L; if (k < 0 || k > 1.02) return 99; const lo = LOOKOUT[1] + (YARD.z0 - 1 - LOOKOUT[1]) * k - 3, hi = LOOKOUT[1] + (YARD.z1 + 1 - LOOKOUT[1]) * k + 3; return Math.max(lo - z, z - hi); };
/** Closed tents: x, z, turn. */ export const TENTS6: [number, number, number][] = [[33.5, 21.5, 0.5], [39.5, 28.4, -0.3], [32.5, -20.5, 2.5], [38.4, -26.8, 0.2], [-14, 26.6, 1.4], [-6, 26.9, 1.6]];
export const FIRE6: V2 = [37.5, 9.5]; /** the siren on its pole */ export const SIREN: V2 = [30.5, -8.5];
/** Sandbags: x, z, turn, length. */ export const BAGS6: [number, number, number, number][] = [[29.6, -4.2, 1.57, 3], [29.6, 6.2, 1.57, 3], [48.6, -5, 1.57, 3.5], [48.6, 7.4, 1.57, 3.5], [40.5, -13.4, 0.1, 3.5], [44, 16.6, -0.2, 3]];
/** Stacks of crates, and single ones: x, z, turn. */ export const CRATES6: [number, number, number][] = [[35.4, 16.4, 0.4], [41.6, -8.4, 1.3], [33.4, -13.2, 0.1], [47.4, 13, 1.5], [-32, 16.4, 0.2], [-30.4, -2, 1.5]]; export const BOXES6: [number, number, number][] = [[36.9, 17.1, 1.2], [39.4, 11.2, 0.9], [34.9, -13.6, 1.1], [42.6, -7.2, 0.4], [-33.6, 17, 1]];
export const DRUMS6: V2[] = [[28, -12.4], [28.7, -12.9], [28.1, -13.5], [43.6, 20.4], [44.3, 20.8], [-28, 14.6], [-27.6, 15.4]];
/** Where the jeep stands, and the way it faces. */ export const JEEP6 = { x: -36, z: 9, yaw: -Math.PI / 2 };
/** Loose cover inside the building, for the fight: x, z, turn. Never across a whole corridor. */ export const COVER6: [number, number, number][] = [[20.2, -1.2, 1.57], [19.4, 5, 1.5], [12.9, 5.2, 0], [7.6, 9.9, 1.57], [-1.6, 8.1, 1.57], [-12, 9.8, 1.57], [-0.4, -6.7, 1.57]];
