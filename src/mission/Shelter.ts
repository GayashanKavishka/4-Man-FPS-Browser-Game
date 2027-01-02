import type { Game } from '../game/Game'; import type { EnemyDef } from '../ai/Enemies'; import type { Soldier } from '../characters/Soldier'; import { trailAt } from '../world/trail'; import type { V2 } from '../world/layout'; import { clamp } from '../core/math'; import type { LineId } from '../audio/lines';
/** A place on the trail: metres along it and metres to the right. */ const at = (s: number, off: number): V2 => { const q = trailAt(s, off); return [q.x, q.z]; };
/** The old house beside the road (its walls: src/world/structures.ts), where the wounded man is hidden. */
export const NOOK = { /** where Rider 04 kneels, his back to the wall on the road side */ rider: [-53, -22.1] as V2, yaw: 2.66, /** the player beside him */ me: [-53.5, -23.7] as V2, /** the gap in the west, and the one in the east */ west: [-56.9, -23.4] as V2, east: [-47.6, -23.2] as V2, /** the motorcycle, off the road */ bike: { s: 506, off: -5.5 } } as const;
/** Metres and seconds: a searcher this near to Rider 04, with nothing between them, for so long has found him. */ export const FOUND = { r: 4.4, secs: 2.6 } as const;
/** What is said once a party is within `r` metres of Rider 04; `by` is the man of the party who calls it out, nobody for Rider 04 himself. */
export interface Talk { r: number; lines: { id: LineId; by?: number }[] }
/** The searchers: when they come (seconds after the bandage), and their way. Only the third party comes into the house. */
export const SEARCH: { t: number; say?: boolean; inside?: boolean; talk: Talk; men: { route: V2[]; heavy?: boolean }[] }[] = [
  { t: 1.5, say: true, talk: { r: 28, lines: [{ id: 'q_t6', by: 0 }, { id: 'q_t7', by: 1 }] }, men: [{ route: [at(470, 1.5), at(499, 1.2), at(517, 3.5), at(552, 16)] }, { route: [at(467, -0.8), at(503, -2.6), at(520, 1), at(554, 13)] }] },
  { t: 20, talk: { r: 24, lines: [{ id: 'q_t8', by: 0 }, { id: 'q_t9', by: 1 }] }, men: [{ route: [[-88, -34], [-66, -33], [-50, -36.5], [-22, -37]] }, { route: [[-90.5, -32], [-69, -35], [-53, -38.5], [-25, -40]] }] },
  { t: 40, inside: true, talk: { r: 20, lines: [{ id: 'q_t10' }, { id: 'q_t11', by: 0 }] }, men: [{ route: [at(474, -4), [-63.5, -17.5], [-57.2, -23.5], [-52.6, -24.9]] }] },
  { t: 62, talk: { r: 15, lines: [{ id: 'q_t12', by: 0 }] }, men: [{ route: [[-22, -30], [-41, -29], [-44, -16], at(546, 13)] }] } ];
export const MORE_SEARCH: V2[] = [at(474, 3), [-26, -32]];
/** Rider 04 in his hiding place: who is coming, and how near they are to finding him. */
export class Shelter { t = 0; private next = 0; private danger = 0; private n = 0; constructor(private g: Game) {} reset() { this.t = this.danger = 0; this.next = 0; } get over() { return this.next >= SEARCH.length; } get risk() { return this.danger / FOUND.secs; }
  private def(route: V2[], heavy?: boolean): EnemyDef { return { id: `sr${this.n++}`, group: 'road', at: route[0], route: [...route], heavy, yaw: Math.atan2(route[1][0] - route[0][0], route[1][1] - route[0][1]) }; }
  /** The next party, when its time has come. The next comes sooner if nobody is left. */
  step(dt: number, alone: boolean): { men: EnemyDef[]; say?: boolean; inside?: boolean; talk: Talk } | null { const w = SEARCH[this.next]; if (!w) return null; this.t += dt * (alone && this.next ? 2.2 : 1); if (this.t < w.t) return null; this.next++; return { men: w.men.map((m) => this.def(m.route, m.heavy)), say: w.say, inside: w.inside, talk: w.talk }; }
  /** They know: everyone who is still to come, and two more. */
  rest(): EnemyDef[] { const r = [...SEARCH.slice(this.next).flatMap((w) => w.men.map((m) => this.def(m.route, m.heavy))), ...MORE_SEARCH.map((p) => this.def([p, NOOK.me]))]; this.next = SEARCH.length; for (const d of r) d.route = undefined; return r; }
  /** True when they have found him. */
  watch(dt: number, man: Soldier) { const e = man.eye(), near = this.g.enemies.alive().some((q) => Math.hypot(q.s.pos.x - man.pos.x, q.s.pos.z - man.pos.z) < FOUND.r && this.g.phys.clear(q.s.eye(), e)); this.danger = clamp(this.danger + (near ? dt : -dt * 0.7), 0, FOUND.secs); return this.danger >= FOUND.secs; }
}
