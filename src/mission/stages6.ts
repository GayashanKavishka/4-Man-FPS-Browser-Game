/** Mission 6, stage by stage. Pure data, like stages5.ts. */
export type Stage6Id = 'scout' | 'snipe' | 'entry' | 'door' | 'inside' | 'reunion' | 'follow' | 'leave' | 'bikes' | 'truck' | 'armour' | 'farewell';
export interface Facts6 { /** men left in the camp */ camp: number; /** the main door is blown open */ open: boolean; /** the captain's ropes are cut */ free: boolean; /** all four sit in the jeep */ aboard: boolean; /** bikes still to come */ bikes: number; /** seconds since the truck was destroyed */ truck: number; /** health of the armoured car, 0-100 */ armour: number }
export interface Stage6 { objective: string; detail: string; next: Stage6Id | null; scene?: boolean; done: (f: Facts6) => boolean }
const never = () => false;
export const STAGES6: Record<Stage6Id, Stage6> = {
  scout: { objective: 'Find the prison', detail: '', next: 'snipe', scene: true, done: never },
  snipe: { objective: 'Clear the camp without raising the alarm', detail: 'Shoot only a man nobody is looking at', next: 'entry', done: (f) => f.camp === 0 },
  entry: { objective: 'Move in', detail: '', next: 'door', scene: true, done: never },
  door: { objective: 'Blow open the main door', detail: 'Place the charge, then stand clear', next: 'inside', done: (f) => f.open },
  inside: { objective: 'Find Captain Lalith', detail: 'Fight your way through the building', next: 'reunion', done: (f) => f.free },
  reunion: { objective: 'Captain Lalith', detail: '', next: 'follow', scene: true, done: never },
  follow: { objective: 'Follow Lalith to the jeep', detail: 'It stands behind the prison', next: 'leave', done: (f) => f.aboard },
  leave: { objective: 'Drive to the launch site', detail: '', next: 'bikes', scene: true, done: never },
  bikes: { objective: 'Stop the bikes', detail: 'Keep them away from the jeep. C to duck', next: 'truck', done: (f) => f.bikes === 0 },
  truck: { objective: 'Destroy the enemy truck', detail: 'Aim at its engine. Duck (C) from the rockets, or shoot them down', next: 'armour', done: (f) => f.truck > 3.5 },
  armour: { objective: 'Stop the armoured car', detail: 'Only rockets hurt it', next: 'farewell', done: (f) => f.armour <= 25 },
  farewell: { objective: 'Hakka', detail: '', next: null, scene: true, done: never } };
export const advance6 = (id: Stage6Id, f: Facts6): Stage6Id => { const s = STAGES6[id]; return s.next && s.done(f) ? s.next : id; };
