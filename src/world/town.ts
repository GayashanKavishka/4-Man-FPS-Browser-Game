/** Geography of mission 2 in metres: an abandoned town ringed by a jungle road. North is -Z. Pure data. */
type V2 = readonly [number, number]; const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const TOWN_H = 2; /** The built-up area: west, east, north, south. */ export const TOWN = { x0: -47, x1: 47, z0: -57, z1: 58 };
/** Distance outside the built-up area; negative inside. */
export const townDist = (x: number, z: number) => { const dx = Math.max(TOWN.x0 - x, x - TOWN.x1), dz = Math.max(TOWN.z0 - z, z - TOWN.z1); return dx > 0 && dz > 0 ? Math.hypot(dx, dz) : Math.max(dx, dz); };
/** The ring road: a square with rounded corners. */ const A = 92, R = 40, S = A - R, ARC = (Math.PI / 2) * R; export const RING = 8 * S + 4 * ARC; export const LANE = 3.1;
export const ringDist = (x: number, z: number) => { const qx = Math.abs(x) - S, qz = Math.abs(z) - S; return Math.abs(Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - R); };
/** A point on the ring, `s` metres from its southern middle, travelling east, north, west and back south. `off` is metres to the right of the direction of travel. */
export function ringAt(s: number, off = 0): { x: number; z: number; yaw: number } { s = ((s % RING) + RING) % RING; const side = 2 * S + ARC; let q = s + S, k = 0; while (q >= side) { q -= side; k++; } k %= 4; let u: number, v: number, a: number; if (q < 2 * S) { u = q - S; v = A + off; a = 0; } else { a = (q - 2 * S) / R; u = S + Math.sin(a) * (R + off); v = S + Math.cos(a) * (R + off); } const c = [1, 0, -1, 0][k], n = [0, 1, 0, -1][k]; /* quarter turns: east, north, west, south */ return { x: u * c + v * n, z: v * c - u * n, yaw: Math.PI / 2 + a + (k * Math.PI) / 2 }; }
/** Arc length of the point on the ring nearest to a place on one of its four sides. */ export const RING_NORTH = RING / 2;
export interface Street { a: V2; b: V2; w: number }
/** Streets with their half widths. The market square is a short, very wide one. */
export const STREETS: Street[] = [{ a: [0, 92], b: [0, 12], w: 3.6 }, { a: [0, -4], b: [0, 12], w: 12.5 }, { a: [-47, 4], b: [47, 4], w: 3.4 }, { a: [0, 0], b: [0, -21], w: 3.4 }, { a: [-47, -21], b: [47, -21], w: 3.6 }];
/** Unpaved track from the back of the school through the jungle to the ring road. */ export const TRACK: V2[] = [[23.5, -48], [21, -56], [14, -66], [8, -78], [3, -92]];
const seg = (x: number, z: number, a: V2, b: V2) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
/** Metres to the edge of the nearest paved street; negative on it. */ export const streetDist = (x: number, z: number) => Math.min(...STREETS.map((s) => seg(x, z, s.a, s.b) - s.w));
export const trackDist = (x: number, z: number) => Math.min(...TRACK.slice(1).map((b, i) => seg(x, z, TRACK[i], b)));
/** Metres from the nearest road or track, 0 on it. */ export const roadDist = (x: number, z: number) => Math.max(0, Math.min(ringDist(x, z) - LANE, streetDist(x, z), trackDist(x, z) - 0.9));
export interface House { x: number; z: number; w: number; d: number; floors: number; tone: number; /** sides with doors and shop fronts */ front: ('n' | 's' | 'e' | 'w')[]; sign?: number; flat?: boolean; balcony?: boolean }
const H = (x0: number, x1: number, z0: number, z1: number, floors: number, tone: number, front: House['front'], o: Partial<House> = {}): House => ({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, floors, tone, front, ...o });
export const HOUSES: House[] = [
  // Main street, west then east side, from the south
  H(-17, -5, 46, 56, 1, 0, ['e'], { sign: 0 }), H(-16, -5, 34, 44.6, 2, 1, ['e'], { sign: 1, balcony: true }), H(-18, -5, 20.5, 32.6, 2, 2, ['e'], { sign: 2, flat: true }),
  H(5, 16, 44.4, 55, 2, 3, ['w'], { sign: 3, balcony: true }), H(5, 18, 32.4, 43, 1, 4, ['w'], { sign: 4 }), H(5, 17, 20.5, 31, 2, 0, ['w'], { sign: 5, flat: true }),
  // Round the square
  H(-28, -14.5, 9, 18.6, 2, 3, ['e', 's'], { sign: 6, balcony: true }), H(-27, -14.5, -11, -0.6, 1, 1, ['e'], { sign: 7 }), H(14.5, 28, 9, 19, 1, 2, ['w', 's'], { sign: 1 }), H(14.5, 27, -11, -0.8, 2, 4, ['w'], { sign: 3, flat: true }),
  H(-13, -4.4, -16.4, -8.4, 2, 0, ['e'], { flat: true }), H(4.4, 13.4, -16.4, -8.4, 1, 3, ['w'], { sign: 0 }),
  // Northern street
  H(-30, -18, -36, -25.6, 2, 2, ['s'], { sign: 4, balcony: true }), H(-16, -3.4, -35, -25.6, 1, 4, ['s'], { sign: 2 }), H(34.6, 45, -41, -26, 1, 1, ['s']), H(-28, -16, -16.4, -12.4, 1, 3, ['n']),
  // Back rows
  H(30, 42, 9.4, 20, 1, 0, ['s']), H(30, 43, -11, -1, 1, 3, ['n']), H(-44, -31, 9.4, 20, 1, 4, ['s']), H(-43, -31, -11, -1, 2, 0, ['n'], { flat: true }), H(-44, -33, -36, -26, 1, 3, ['s']), H(22, 33, 26, 36, 1, 1, ['w']), H(-35, -24, 27, 38, 1, 2, ['e']), H(24, 34, 42, 51, 1, 4, ['w']), H(-34, -23, 45, 54, 1, 0, ['e'])];
/** The school: outer walls, rooms and doorways (centre of each 1.3 m gap). Walls run along half-metre lines so that they fall on whole navigation cells. */
export const SCHOOL = { x0: 4.5, x1: 30.5, z0: -46.5, z1: -30.5, h: 3.2, gate: [17.5, -25.5] as V2, front: [17.5, -30.5] as V2, back: [23.5, -46.5] as V2, backGate: [23.5, -54.5] as V2 };
export interface Wall { /** along x or along z */ x: boolean; at: number; a: number; b: number; doors: number[]; outer?: boolean }
export const WALLS: Wall[] = [{ x: true, at: SCHOOL.z1, a: 4.5, b: 30.5, doors: [17.5], outer: true }, { x: true, at: SCHOOL.z0, a: 4.5, b: 30.5, doors: [23.5], outer: true }, { x: false, at: 4.5, a: -46.5, b: -30.5, doors: [], outer: true }, { x: false, at: 30.5, a: -46.5, b: -30.5, doors: [], outer: true },
  { x: true, at: -36.5, a: 4.5, b: 14.5, doors: [10.5] }, { x: true, at: -36.5, a: 20.5, b: 30.5, doors: [25.5] }, { x: false, at: 14.5, a: -36.5, b: -30.5, doors: [-33.5] }, { x: false, at: 20.5, a: -36.5, b: -30.5, doors: [-33.5] },
  { x: true, at: -40.5, a: 4.5, b: 30.5, doors: [7.5, 17.5, 23.5] }, { x: false, at: 12.5, a: -46.5, b: -40.5, doors: [-43.5] }, { x: false, at: 21.5, a: -46.5, b: -40.5, doors: [] }, { x: false, at: 25.5, a: -46.5, b: -40.5, doors: [-43.5] }];
/** Metres to the nearest building or the school's compound; negative inside. */ export const houseDist = (x: number, z: number) => { let b = Math.max(1.5 - x, x - 33.5, -54.5 - z, z + 25.5); /* the generator's shed */ b = Math.min(b, Math.max(Math.abs(x - GENSET[0]) - 2.6, Math.abs(z - GENSET[1]) - 2)); for (const h of HOUSES) b = Math.min(b, Math.max(Math.abs(x - h.x) - h.w / 2, Math.abs(z - h.z) - h.d / 2)); return b; };
/** Where the doctor is tied up. */ export const HOSTAGE: V2 = [7.4, -44.6];
export const inSchool = (x: number, z: number, m = 0) => x > SCHOOL.x0 - m && x < SCHOOL.x1 + m && z > SCHOOL.z0 - m && z < SCHOOL.z1 + m;
/** Where the jeep lets them out, and where it picks them up. */ export const DROP: V2 = [1.5, 86], PICKUP: V2 = [3, -92];
/** The flat roof north-east of the square: its edges, the height of its floor, the sniper's place behind steel plates in the south-west corner, and the ladder on the east wall. */
export const ROOF = { x0: 14.5, x1: 27, z0: -11, z1: -0.8, y: TOWN_H + 6.63, nest: [15.3, -1.7] as V2, /** behind the sandbags on the west edge */ wall: [15.55, -4.5] as V2, foot: [27.75, -6] as V2, top: [25.9, -6] as V2 };
/** The opening in its western parapet, between the sandbags: north and south end. */ export const LOOP = [-6.9, -5.7] as const;
export const onRoof = (x: number, z: number) => x > ROOF.x0 && x < ROOF.x1 && z > ROOF.z0 && z < ROOF.z1;
/** The generator that feeds the school, in the yard behind the houses west of it. */ export const GENSET: V2 = [-10.5, -46];
