export interface WeaponSpec { mag: number; rpm: number; tactical: number; empty: number; damage: number }
export const CARBINE: WeaponSpec = { mag: 30, rpm: 720, tactical: 2.05, empty: 2.75, damage: 34 };
/** Silenced pistol: one shot per click, quiet, and deadly against a man who suspects nothing. */ export const PISTOL: WeaponSpec = { mag: 15, rpm: 380, tactical: 1.55, empty: 1.95, damage: 38 }; export const SNEAK = 3; export type GunKind = 'rifle' | 'pistol' | 'rocket' | 'door' | 'captured' | 'knife' | 'sniper' | 'fists'; /** Its damage comes from the explosion. */ /** Machine gun in the helicopter's door, with belts of 120. */ export const DOORGUN: WeaponSpec = { mag: 120, rpm: 780, tactical: 2.4, empty: 2.7, damage: 24 };
/** Rifle taken from a fallen enemy: slower and harder to hold than the carbine, but it hits harder. */ export const CAPTURED: WeaponSpec = { mag: 30, rpm: 600, tactical: 2.35, empty: 3.05, damage: 42 };
/** No rounds: Player.slash does the work. */ export const KNIFE: WeaponSpec = { mag: 1, rpm: 100, tactical: 1, empty: 1, damage: 55 };
/** Bare hands: Player.fist does the work. */ export const FISTS: WeaponSpec = { mag: 1, rpm: 100, tactical: 1, empty: 1, damage: 5 };
/** Hakka's silenced rifle in mission 6: one shot at a time, one man at a time. */ export const SNIPER: WeaponSpec = { mag: 5, rpm: 46, tactical: 2.6, empty: 3.1, damage: 260 };
export const LAUNCHER: WeaponSpec = { mag: 1, rpm: 60, tactical: 2.3, empty: 2.3, damage: 0 };
/** Most spare rounds the player can carry. */ export const CARRY = { rifle: 240, pistol: 90, captured: 180 } as const;
export const HIT_MULT = { head: 3.4, torso: 1, limb: 0.62 } as const;
/** Ammunition, fire-rate and reload rules. One extra round stays chambered after a tactical reload. */
export class WeaponState { ammo: number; reloading = 0; reloadTotal = 0; wasEmpty = false; private cool = 0; constructor(readonly spec: WeaponSpec, public reserve: number) { this.ammo = spec.mag; }
  update(dt: number) { this.cool = Math.max(-Math.min(dt, 0.05), this.cool - dt); if (this.reloading > 0) { this.reloading -= dt; if (this.reloading <= 0) { this.reloading = 0; const need = this.spec.mag + (this.wasEmpty ? 0 : 1) - this.ammo, n = Math.min(need, this.reserve); this.ammo += n; this.reserve -= n; return true; } } return false; }
  /** Adds spare rounds up to `max`; returns how many fitted. */ add(n: number, max: number) { const k = Math.max(0, Math.min(n, max - this.reserve)); this.reserve += k; return k; }
  get progress() { return this.reloading > 0 ? 1 - this.reloading / this.reloadTotal : 0; }
  tryFire() { if (this.reloading > 0 || this.cool > 0 || this.ammo <= 0) return false; this.ammo--; this.cool += 60 / this.spec.rpm; return true; }
  startReload() { if (this.reloading > 0 || this.reserve <= 0 || this.ammo >= this.spec.mag + (this.ammo > 0 ? 1 : 0)) return false; this.wasEmpty = this.ammo === 0; this.reloadTotal = this.reloading = this.wasEmpty ? this.spec.empty : this.spec.tactical; return true; }
  cancelReload() { this.reloading = 0; } }
