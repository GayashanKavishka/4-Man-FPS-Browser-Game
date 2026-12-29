import type * as T from 'three'; import type { Game } from '../game/Game'; import type { Enemy } from '../ai/Enemies'; import { G, setG, type Marker } from '../state/store'; import { LEVEL, writeSave, type Checkpoint, type SaveData } from '../state/save'; import { groundY } from '../world/terrainHeight'; import type { V2 } from '../world/layout'; import { wrapAngle } from '../core/math'; import { CARRY } from '../weapons/weaponState';
/** Things a mission draws itself, outside the squad and the enemies. */
export interface Extras { update(dt: number): void; reset(): void; /** shown behind the loading screen, so shaders are ready */ preview(): void }
export interface Use { text: string; time: number; done: () => void }
/** What every mission has in common: checkpoints and saving, markers, prompts, and searching the fallen. */
export abstract class MissionBase { stage = ''; protected t = 0; protected cp!: Checkpoint; protected said = new Set<string>(); protected useT = 0; abstract readonly ex: Extras; /** camera places drawn while loading: x, z, yaw */ abstract readonly views: number[][];
  constructor(protected g: Game) {}
  /** Sets everything up behind the menu. */ abstract start(): void; /** Plays the mission from its opening scene. */ abstract begin(): void; protected abstract resume(stage: string): void; protected abstract label(stage: string): string; abstract cinematic(dt: number): void; abstract update(dt: number): void; abstract onKill(e: Enemy, team: string): void;
  shotAt(_o: T.Vector3, _d: T.Vector3, _dist: number) {} /** Where a speaker outside the squad stands. */ where(_who: string): T.Vector3 | undefined { return undefined; }
  protected once(k: string, f: () => void) { if (!this.said.has(k)) { this.said.add(k); f(); } }
  protected marks(m: Marker[]) { setG({ markers: m }); } protected mk(id: string, p: V2, label: string, h = 1.6, optional = false): Marker { return { id, x: p[0], y: groundY(...p) + h, z: p[1], label, optional }; }
  protected toast(text: string) { setG({ toast: { text, key: performance.now() } }); }
  /** Remembers this moment for a retry, and in the browser for another day. */
  protected save(stage: string, first: boolean, pos?: V2, yaw?: number) { const P = this.g.player; this.cp = { stage, pos: pos ?? [P.pos.x, P.pos.z], yaw: yaw ?? P.yaw, ammo: P.guns.rifle.ammo, reserve: P.guns.rifle.reserve, pistol: [P.guns.pistol.ammo, P.guns.pistol.reserve] }; if (first) return; writeSave({ v: 1, mission: LEVEL, label: this.label(stage), cp: this.cp, stats: { ...this.g.stats }, at: Date.now() }); this.toast('Checkpoint reached'); }
  /** Goes back to the last checkpoint. */
  restore() { const c = this.cp, g = this.g; this.ex.reset(); setG({ timer: null, failure: null, vip: null, title: false }); g.enemies.clear(); g.dialogue.clear(); g.audio.alarm(false); g.player.spawn(c.pos[0], c.pos[1], c.yaw); const W = g.player.guns; W.rifle.ammo = Math.max(c.ammo, 30); W.rifle.reserve = Math.max(c.reserve, 90); W.pistol.cancelReload(); W.pistol.ammo = Math.max(c.pistol[0], 15); W.pistol.reserve = Math.max(c.pistol[1], 30); this.said.clear(); this.resume(c.stage); }
  /** Continues a mission saved earlier. */ load(d: SaveData) { this.cp = d.cp; this.g.stats = { ...d.stats }; this.restore(); }
  protected prompt(text: string, progress: number) { const q = G().prompt; if (q?.text !== text || q.progress !== progress) setG({ prompt: { text, progress } }); }
  /** Runs the best thing in reach: hold E until the bar is full. */
  protected use(best: Use | null, dt: number) { if (!best) { this.useT = 0; if (G().prompt) setG({ prompt: null }); return; } this.useT = this.g.input.down('KeyE') ? this.useT + dt : 0; const p = Math.min(1, this.useT / best.time); this.prompt(best.text, p); if (p >= 1) { this.useT = 0; setG({ prompt: null }); best.done(); } }
  /** The nearest fallen enemy the player can search. */
  protected body(): Use | null { const P = this.g.player; if (P.duck || !P.alive || P.ride) return null; let best: Use | null = null, bs = 1e9; for (const o of this.g.enemies.list) { if (o.alive || o.looted || o.s.pos.distanceTo(P.pos) > 3.5) continue; const c = o.s.centre(), dx = c.x - P.pos.x, dz = c.z - P.pos.z, d = Math.hypot(dx, dz), a = Math.abs(wrapAngle(Math.atan2(-dx, -dz) - P.yaw)); if (d > 1.8 || Math.abs(c.y - P.pos.y) > 1.3 || (d > 0.7 && a > 0.9) || d >= bs) continue; bs = d; best = { text: 'Hold E to search the body for ammunition', time: 0.9, done: () => this.loot(o) }; } return best; }
  /** Each body can be searched once; if everything is full it stays for later. */
  private loot(o: Enemy) { const W = this.g.player.guns, r = W.rifle.add(o.def.heavy ? 60 : 30, CARRY.rifle), p = W.pistol.add(8, CARRY.pistol); if (!r && !p) { this.toast('You cannot carry more ammunition'); return; } o.looted = true; this.g.audio.swap(); this.toast([r && `+${r} rifle rounds`, p && `+${p} pistol rounds`].filter(Boolean).join(' · ')); }
}
