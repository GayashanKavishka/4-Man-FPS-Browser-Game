/** Mission 7, stage by stage. Pure data, like stages6.ts. */
export type Stage7Id = 'drive' | 'wreck' | 'block' | 'depot' | 'giant' | 'boss' | 'fall' | 'climb' | 'general' | 'chase' | 'draw' | 'pistol' | 'tackle' | 'fists' | 'escape' | 'room' | 'clock' | 'lever' | 'end';
export interface Facts7 { /** men still to come or standing at this post */ left: number; /** the player has reached the next place */ there: boolean; /** what is left of the big man, 0-100 */ boss: number; /** rounds the general has left for his pistol */ rounds: number; /** what is left of the general in a fist fight, 0-100 */ anil: number; /** he stands at the board and reaches for the lever */ board: boolean }
export interface Stage7 { objective: string; detail: string; next: Stage7Id | null; scene?: boolean; done: (f: Facts7) => boolean }
const never = () => false;
/** Percent the general has left when the first fight stops. */ export const BREAK = 34;
export const STAGES7: Record<Stage7Id, Stage7> = {
  drive: { objective: 'The last road', detail: '', next: 'wreck', scene: true, done: never },
  wreck: { objective: 'Break the ambush', detail: 'Use the jeep and the rocks for cover', next: 'block', done: (f) => f.left === 0 && f.there },
  block: { objective: 'Break through the roadblock', detail: 'Stay together and move from cover to cover', next: 'depot', done: (f) => f.left === 0 && f.there },
  depot: { objective: 'Fight through the depot', detail: 'The missile is behind the hills', next: 'giant', done: (f) => f.left === 0 && f.there },
  giant: { objective: 'The big man', detail: '', next: 'boss', scene: true, done: never },
  boss: { objective: 'Stop him', detail: 'Galta is with you', next: 'fall', done: (f) => f.boss <= 0 },
  fall: { objective: 'Stop him', detail: '', next: 'climb', scene: true, done: never },
  climb: { objective: 'Get to the missile', detail: 'You are Lalith now. Fight your way up the hill', next: 'general', done: (f) => f.left === 0 && f.there },
  general: { objective: 'General Anil', detail: '', next: 'chase', scene: true, done: never },
  chase: { objective: 'Do not let Anil cross the bridge', detail: 'Stop all his men before the barrier opens', next: 'draw', done: (f) => f.left === 0 && f.there },
  draw: { objective: 'General Anil', detail: '', next: 'pistol', scene: true, done: never },
  pistol: { objective: 'Make Anil use up his bullets', detail: 'You need him alive. Press C to hide behind the block, and C again to stand up and shoot', next: 'tackle', done: (f) => f.rounds <= 0 && f.there },
  tackle: { objective: 'General Anil', detail: '', next: 'fists', scene: true, done: never },
  fists: { objective: 'Beat Anil', detail: 'Left button: hit. Right button: guard. S: step back', next: 'escape', done: (f) => f.anil <= BREAK },
  escape: { objective: 'General Anil', detail: '', next: 'room', scene: true, done: never },
  room: { objective: 'Finish it', detail: 'Left button: hit. Right button: guard. S: step back', next: 'clock', done: (f) => f.anil <= 0 },
  clock: { objective: 'Stop the launch', detail: 'Get to the red board in front of the window', next: 'lever', done: (f) => f.board },
  lever: { objective: 'The lever', detail: '', next: 'end', scene: true, done: never },
  end: { objective: 'Zero Hour', detail: '', next: null, scene: true, done: never } };
export const advance7 = (id: Stage7Id, f: Facts7): Stage7Id => { const s = STAGES7[id]; return s.next && s.done(f) ? s.next : id; };
