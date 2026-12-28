export interface WeaponSpec { mag: number; rpm: number; tactical: number; empty: number; damage: number }
export const CARBINE: WeaponSpec = { mag: 30, rpm: 720, tactical: 2.05, empty: 2.75, damage: 34 };
export const HIT_MULT = { head: 3.4, torso: 1, limb: 0.62 } as const;
/** Ammunition, fire-rate and reload rules. One extra round stays chambered after a tactical reload. */
export class WeaponState { ammo: number; reloading = 0; reloadTotal = 0; wasEmpty = false; private cool = 0; constructor(readonly spec: WeaponSpec, public reserve: number) { this.ammo = spec.mag; }
  update(dt: number) { this.cool = Math.max(-Math.min(dt, 0.05), this.cool - dt); if (this.reloading > 0) { this.reloading -= dt; if (this.reloading <= 0) { this.reloading = 0; const need = this.spec.mag + (this.wasEmpty ? 0 : 1) - this.ammo, n = Math.min(need, this.reserve); this.ammo += n; this.reserve -= n; return true; } } return false; }
  get progress() { return this.reloading > 0 ? 1 - this.reloading / this.reloadTotal : 0; }
  tryFire() { if (this.reloading > 0 || this.cool > 0 || this.ammo <= 0) return false; this.ammo--; this.cool += 60 / this.spec.rpm; return true; }
  startReload() { if (this.reloading > 0 || this.reserve <= 0 || this.ammo >= this.spec.mag + (this.ammo > 0 ? 1 : 0)) return false; this.wasEmpty = this.ammo === 0; this.reloadTotal = this.reloading = this.wasEmpty ? this.spec.empty : this.spec.tactical; return true; }
  cancelReload() { this.reloading = 0; } }
