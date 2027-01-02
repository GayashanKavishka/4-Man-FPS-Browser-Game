/** Mission 4, stage by stage. Pure data, like stages3.ts. Scenes end by themselves; the others end when `done` says so. */
export type Stage4Id = 'brief' | 'boats' | 'blast' | 'haze' | 'swim' | 'quiet' | 'board' | 'deck' | 'hold' | 'aft' | 'engine' | 'burst' | 'flood' | 'rescue' | 'bridge' | 'escape' | 'leave' | 'ring' | 'swarm' | 'raid' | 'sunk';
export interface Facts4 { /** enemy boats still afloat or still to come */ boats: number; /** hostiles of the current fight still alive or still to come */ foes: number; /** charges set */ charges: number; /** back in our boat */ aboard: boolean; /** small boats of the second fight still afloat */ near: number; /** what is left of the enemy helicopter, in percent */ heli: number; /** he holds the anchor chain */ chain: boolean; /** he has called the boat to the ladder */ called: boolean; /** out of the flooded engine room */ dry: boolean; /** seconds in this stage */ t: number }
export interface Stage4 { objective: string; detail: string; next: Stage4Id | null; scene?: boolean; done: (f: Facts4) => boolean }
/** Seconds between the last charge and the explosion. */ export const FUSE = 90;
const never = () => false;
export const STAGES4: Record<Stage4Id, Stage4> = {
  brief: { objective: 'Across the sea', detail: '', next: 'boats', scene: true, done: never },
  boats: { objective: 'Sink the enemy boats', detail: 'Shoot the men or the engines. Shoot down rockets. C to duck.', next: 'blast', done: (f) => f.boats === 0 },
  blast: { objective: 'The gunboat goes up', detail: '', next: 'haze', scene: true, done: never },
  haze: { objective: 'The ship', detail: '', next: 'swim', scene: true, done: never },
  swim: { objective: 'Swim to the anchor chain', detail: 'If the light or the boat finds you, it is over. Stay deep', next: 'quiet', done: (f) => f.chain },
  quiet: { objective: 'Clear the deck without a sound', detail: 'Use the silenced Glock 19, then call the boat at the ladder', next: 'board', done: (f) => f.called },
  board: { objective: 'Board the ship', detail: '', next: 'deck', scene: true, done: never },
  deck: { objective: 'Clear the main deck', detail: 'Fight forward from crate to crate', next: 'hold', done: (f) => f.foes === 0 && f.t > 6 },
  hold: { objective: 'Go down into the hold', detail: 'Clear it, then set the first charge beside the weapons', next: 'aft', done: (f) => f.foes === 0 && f.charges >= 1 },
  aft: { objective: 'Fight your way to the stern', detail: 'Watch the higher decks', next: 'engine', done: (f) => f.foes === 0 && f.t > 6 },
  engine: { objective: 'Set the second charge in the engine room', detail: 'Go along the side of the ship to the stern, then down the stairs', next: 'burst', done: (f) => f.foes === 0 && f.charges >= 2 },
  burst: { objective: 'Water in the engine room', detail: '', next: 'flood', scene: true, done: never },
  flood: { objective: 'Close the three valves', detail: 'Watch out for the steam', next: 'rescue', done: (f) => f.dry },
  rescue: { objective: 'Out of the water', detail: '', next: 'bridge', scene: true, done: never },
  bridge: { objective: 'Set the last charge on the bridge', detail: 'Climb to the top deck', next: 'escape', done: (f) => f.foes === 0 && f.charges >= 3 },
  escape: { objective: 'Get back to the boat', detail: 'Leave the ship before the charges go off', next: 'leave', done: (f) => f.aboard },
  leave: { objective: 'Withdraw', detail: '', next: 'ring', scene: true, done: never },
  ring: { objective: 'Surrounded', detail: '', next: 'swarm', scene: true, done: never },
  swarm: { objective: 'Fight off the boats', detail: 'They are all around. Shoot the men or the engines, C to duck.', next: 'raid', done: (f) => (f.near <= 4 && f.t > 5) || f.t > 75 },
  raid: { objective: 'Shoot at the helicopter', detail: 'Your team takes the boats. Its engine, under the rotor, is the weak point.', next: 'sunk', done: (f) => f.heli <= 25 },
  sunk: { objective: 'Mission complete', detail: '', next: null, scene: true, done: never } };
export const advance4 = (id: Stage4Id, f: Facts4): Stage4Id => { const s = STAGES4[id]; return s.next && s.done(f) ? s.next : id; };
