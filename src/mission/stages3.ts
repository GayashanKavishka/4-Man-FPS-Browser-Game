/** Mission 3, stage by stage. Pure data, like stages2.ts. Scenes end by themselves; the others end when `done` says so. */
export type Stage3Id = 'assign' | 'depart' | 'patrol' | 'mines' | 'advance' | 'contact' | 'onward' | 'ambush' | 'stand' | 'takeover' | 'escape' | 'halt' | 'shelter' | 'restart' | 'flee' | 'climb' | 'extract' | 'sky' | 'home';
export interface Facts3 { /** metres along the road */ s: number; /** hostiles of the current fight still alive or still to come */ foes: number; /** stores in the enemy camp not yet blown up */ stores: number; /** enemy motorcycles still riding or still to come */ bikes: number; /** all four machines stand still */ halted: boolean; /** everyone sits on his machine */ mounted: boolean; /** gunships and guns still attacking the helicopter */ air: number; /** mines still in the road */ mines: number; /** Rider 04 is bandaged, the searchers are gone and the engine runs again */ ready: boolean; /** seconds in this stage */ t: number }
export interface Stage3 { objective: string; detail: string; next: Stage3Id | null; scene?: boolean; done: (f: Facts3) => boolean }
/** Metres along the road at which the parts end. */ export const MARK = { mines: 112, contact: 226, ambush: 348, shelter: 494, climb: 640, landing: 872 };
const never = () => false;
export const STAGES3: Record<Stage3Id, Stage3> = {
  assign: { objective: 'The assignment', detail: 'Listen to the commander of the SF Riders', next: 'depart', scene: true, done: never },
  depart: { objective: 'The convoy', detail: '', next: 'patrol', scene: true, done: never },
  patrol: { objective: 'Ride with the SF Riders', detail: 'Watch the jungle on both sides. Press C to duck behind the rider.', next: 'mines', done: (f) => f.s >= MARK.mines - 0.5 && f.halted },
  mines: { objective: 'Clear the mines', detail: 'Walk ahead slowly. The faster the detector sounds, the nearer the mine.', next: 'advance', done: (f) => f.mines === 0 && f.foes === 0 && f.mounted && f.t > 4 },
  advance: { objective: 'Ride on', detail: 'Watch the jungle on both sides. Press C to duck behind the rider.', next: 'contact', done: (f) => f.s >= MARK.contact - 0.5 && f.halted },
  contact: { objective: 'Destroy the enemy camp', detail: 'Fight from behind the motorcycles. Then blow up the fuel and the ammunition.', next: 'onward', done: (f) => f.foes === 0 && f.stores === 0 && f.mounted && f.t > 4 },
  onward: { objective: 'Keep the formation', detail: 'Enemy motorcycles are behind you. Stop them.', next: 'ambush', done: (f) => f.s >= MARK.ambush },
  ambush: { objective: 'Ambush', detail: '', next: 'stand', scene: true, done: never },
  stand: { objective: 'Protect Rider 04', detail: 'Take cover behind the motorcycle and stop the attack', next: 'takeover', done: (f) => f.foes === 0 && f.t > 6 },
  takeover: { objective: 'The last ride', detail: '', next: 'escape', scene: true, done: never },
  escape: { objective: 'Ride to the extraction area', detail: 'W faster · S brake and reverse · A D steer · Space emergency brake', next: 'halt', done: (f) => f.s >= MARK.shelter },
  halt: { objective: 'The engine is too hot', detail: '', next: 'shelter', scene: true, done: never },
  shelter: { objective: 'Hide Rider 04', detail: 'Bandage his wound: stand beside him and hold E', next: 'restart', done: (f) => f.ready },
  restart: { objective: 'Back on the road', detail: '', next: 'flee', scene: true, done: never },
  flee: { objective: 'Ride to the extraction area', detail: 'W faster · S brake and reverse · A D steer · Space emergency brake', next: 'climb', done: (f) => f.s >= MARK.climb },
  climb: { objective: 'Follow the road up to the mountain', detail: 'The helicopter is covering you', next: 'extract', done: (f) => f.s >= MARK.landing },
  extract: { objective: 'The rescue', detail: '', next: 'sky', scene: true, done: never },
  sky: { objective: 'Defend the helicopter', detail: 'Hold the fire button and lead your target. R changes the belt, F drops flares against missiles.', next: 'home', done: (f) => f.air === 0 },
  home: { objective: 'Mission complete', detail: '', next: null, scene: true, done: never } };
export const advance3 = (id: Stage3Id, f: Facts3): Stage3Id => { const s = STAGES3[id]; return s.next && s.done(f) ? s.next : id; };
