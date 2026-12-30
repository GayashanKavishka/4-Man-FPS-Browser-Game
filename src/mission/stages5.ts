/** Mission 5, stage by stage. Pure data, like stages4.ts. Scenes end by themselves; the others end when `done` says so. */
export type Stage5Id = 'taken' | 'flash' | 'cut' | 'card' | 'north' | 'plan' | 'radio' | 'call' | 'gate' | 'out' | 'caught';
export interface Facts5 { /** has the key card */ card: boolean; /** close to the archive in the north corridor, and nobody after him */ near: boolean; /** the radio is tuned to the camp */ tuned: boolean; /** the main door is released */ open: boolean }
export interface Stage5 { objective: string; detail: string; next: Stage5Id | null; scene?: boolean; done: (f: Facts5) => boolean }
const never = () => false;
export const STAGES5: Record<Stage5Id, Stage5> = {
  taken: { objective: 'Prisoner', detail: '', next: 'flash', scene: true, done: never },
  flash: { objective: 'A few hours earlier', detail: '', next: 'cut', scene: true, done: never },
  cut: { objective: 'Get free', detail: '', next: 'card', scene: true, done: never },
  card: { objective: 'Find a key card for the radio room', detail: 'The officer in the office has one. Stay out of sight.', next: 'north', done: (f) => f.card },
  north: { objective: 'Get to the north corridor', detail: 'The radio room is in the north-west corner', next: 'plan', done: (f) => f.near },
  plan: { objective: 'Listen', detail: '', next: 'radio', scene: true, done: never },
  radio: { objective: 'Warn your camp about Colombo', detail: 'Reach the radio room in the north-west corner. A camera watches its door.', next: 'call', done: (f) => f.tuned },
  call: { objective: 'Call your camp', detail: '', next: 'gate', scene: true, done: never },
  gate: { objective: 'Unlock the main door', detail: 'It is released from the desk in the security room', next: 'out', done: (f) => f.open },
  out: { objective: 'Get out of the building', detail: 'The main door is in the entrance hall, in the east. The switch for its light is in the south corridor', next: 'caught', done: never },
  caught: { objective: 'Mission complete', detail: '', next: null, scene: true, done: never } };
export const advance5 = (id: Stage5Id, f: Facts5): Stage5Id => { const s = STAGES5[id]; return s.next && s.done(f) ? s.next : id; };
/** How he did it: men taken down, how often the alarm went up, bodies found, papers. */
export function rank5(r: { downs: number; alarms: number; bodies: number }) { return r.alarms || r.bodies > 1 ? (r.alarms > 2 ? 'Survivor' : 'Soldier') : r.downs <= 4 && !r.bodies ? 'Ghost' : 'Shadow'; }
