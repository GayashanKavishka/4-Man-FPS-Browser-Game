import type { V2 } from '../world/layout';
export type EnemyState = 'idle' | 'patrol' | 'alert' | 'investigate' | 'engage' | 'defeated';
export interface Senses { dt: number; hp: number; /** detection per second this frame */ sight: number; seesTarget: boolean; targetPos: V2; heardAt: V2 | null; /** true when a sound clearly means combat */ gunfire: boolean; allyAlert: V2 | null; atDestination: boolean; hasRoute: boolean }
/** Idle -> Patrol -> Alert -> Investigate -> Engage -> Defeated. Movement and shooting are carried out by the agent. */
export class EnemyBrain { state: EnemyState = 'idle'; detection = 0; time = 0; lastKnown: V2 | null = null; sinceSeen = 99; justEngaged = false; private idleFor = 2; /** how long he stands at the points of his round: at least, and at most so much more */ pause: [number, number] = [2, 4]; private search = 0; /** seconds without a sight of him before he starts to search */ patience = 14; /** seconds left of an active hunt for whoever killed a comrade */ sweep = 0;
  constructor(private rand: () => number = Math.random) {}
  private go(s: EnemyState) { if (this.state !== s) { this.state = s; this.time = 0; } }
  forceEngage(p: V2) { if (this.state === 'defeated') return; this.lastKnown = p; this.detection = 1; this.sinceSeen = 0; this.sweep = 0; if (this.state !== 'engage') this.justEngaged = true; this.go('engage'); }
  /** A body was found: go and look for the killer, starting at `p`. */
  startSweep(p: V2, secs: number) { if (this.state === 'engage' || this.state === 'defeated') return; this.lastKnown = p; this.sweep = secs; this.search = 0; this.detection = Math.max(this.detection, 0.55); if (this.state !== 'investigate') this.go('alert'); }
  update(s: Senses) { this.time += s.dt; this.justEngaged = false; if (s.hp <= 0) { this.go('defeated'); return this.state; } if (this.state === 'defeated') return this.state;
    this.detection = Math.max(0, Math.min(1, this.detection + (s.sight > 0 ? s.sight : -0.16) * s.dt)); if (s.seesTarget && (this.detection > 0.3 || this.state === 'engage')) { this.lastKnown = s.targetPos; this.sinceSeen = 0; } else this.sinceSeen += s.dt;
    if (this.state !== 'engage') { if (this.detection >= 1) { this.forceEngage(s.targetPos); return this.state; } if (s.allyAlert) { this.forceEngage(s.allyAlert); return this.state; } if (s.heardAt) { this.lastKnown = s.heardAt; if (this.state === 'investigate') { this.search = 0; } else if (this.state !== 'alert') { this.go('alert'); } if (s.gunfire) this.detection = Math.max(this.detection, 0.55); } }
    switch (this.state) {
      case 'idle': if (this.detection > 0.32) this.go('alert'); else if (s.hasRoute && this.time > this.idleFor) { this.go('patrol'); this.idleFor = this.pause[0] + this.rand() * this.pause[1]; } break;
      case 'patrol': if (this.detection > 0.32) this.go('alert'); else if (s.atDestination) this.go('idle'); break;
      case 'alert': if (this.time > 1.3) { if (this.lastKnown && (this.detection > 0.2 || this.sinceSeen > 1)) { this.search = 0; this.go('investigate'); } else if (this.time > 3) this.go('idle'); } break;
      case 'investigate': if (this.sweep > 0) { this.sweep -= s.dt; this.detection = Math.max(this.detection, 0.3); } else if (s.atDestination || this.time > 20) { this.search += s.dt; if (this.search > 5.5) { this.detection = 0; this.lastKnown = null; this.go('idle'); } } break;
      case 'engage': if (this.sinceSeen > this.patience) { this.detection = 0.6; this.search = 0; this.go('investigate'); } break; }
    return this.state; } }
