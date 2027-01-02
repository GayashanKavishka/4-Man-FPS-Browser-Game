/** Mission 2, stage by stage. Pure data, like stages.ts. */
export type Stage2Id = 'arrive' | 'walk' | 'post' | 'street' | 'clear' | 'advance' | 'listen' | 'square' | 'sniper' | 'cover' | 'power' | 'school' | 'inside' | 'freed' | 'escort' | 'pickup' | 'chase' | 'armour' | 'home';
export interface Facts2 { sceneDone: boolean; /** the captain has walked his route to the end, with the player near him */ together: boolean; postAlive: number; streetAlive: number; squareAlive: number; /** the player holds the sniper's rifle */ rifle: boolean; /** the attack on the square is beaten */ covered: boolean; /** the generator has stopped and its guards are down */ dark: boolean; doctorFree: boolean; /** player and doctor are at the edge of the jungle road */ atRoad: boolean; /** the player got into the jeep */ aboard: boolean; bikesLeft: number; /** the armoured car and every bike with it are finished */ armourDead: boolean }
export interface Stage2 { objective: string; detail: string; next: Stage2Id | null; done: (f: Facts2) => boolean }
export const STAGES2: Record<Stage2Id, Stage2> = {
  arrive: { objective: 'Mission briefing', detail: 'Listen to Captain Lalith', next: 'walk', done: (f) => f.sceneDone },
  walk: { objective: 'Follow Captain Lalith', detail: 'Go on foot towards the town', next: 'post', done: (f) => f.together },
  post: { objective: 'Take down the guards', detail: 'Press 2 for the silenced Glock 19', next: 'street', done: (f) => f.postAlive === 0 },
  street: { objective: 'Go into the town', detail: 'Follow the captain down the main street', next: 'clear', done: (f) => f.together },
  clear: { objective: 'Clear the main street', detail: 'Watch the balcony on the left', next: 'advance', done: (f) => f.streetAlive === 0 },
  advance: { objective: 'Follow Captain Lalith', detail: 'Move up to the market square', next: 'listen', done: (f) => f.together },
  listen: { objective: 'Stay hidden', detail: 'Listen to the guards', next: 'square', done: (f) => f.sceneDone },
  square: { objective: 'Clear the market square', detail: 'Take down every enemy with the captain', next: 'sniper', done: (f) => f.squareAlive === 0 },
  sniper: { objective: 'Stop the sniper', detail: 'Hide when his lens flashes. Run when he has fired. Go round behind his house to the ladder.', next: 'cover', done: (f) => f.rifle },
  cover: { objective: 'Hold the square', detail: 'Fire over the sandbags. Keep them away from the captain.', next: 'power', done: (f) => f.covered },
  power: { objective: 'Cut the power to the school', detail: 'Climb down and join the captain. Silenced Glock 19 only.', next: 'school', done: (f) => f.dark },
  school: { objective: 'Go to the old school', detail: 'Follow the captain to the gate', next: 'inside', done: (f) => f.together },
  inside: { objective: 'Find Doctor Nimal', detail: 'Go in quietly with the silenced Glock 19. He is in the back room.', next: 'freed', done: (f) => f.doctorFree },
  freed: { objective: 'Doctor Nimal is free', detail: '', next: 'escort', done: (f) => f.sceneDone },
  escort: { objective: 'Bring the doctor to the jungle road', detail: 'Leave by the back door and keep him alive', next: 'pickup', done: (f) => f.atRoad },
  pickup: { objective: 'Get in the jeep', detail: 'Hold the road until it arrives, then press F', next: 'chase', done: (f) => f.aboard },
  chase: { objective: 'Stop the bikes', detail: 'Shoot from the back of the jeep. Press C to duck.', next: 'armour', done: (f) => f.bikesLeft === 0 },
  armour: { objective: 'Destroy the armoured car', detail: 'RPG-7 for the car (3), M4A1 for the bikes (1)', next: 'home', done: (f) => f.armourDead },
  home: { objective: 'Mission complete', detail: '', next: null, done: () => false } };
export const advance2 = (id: Stage2Id, f: Facts2): Stage2Id => { const s = STAGES2[id]; return s.next && s.done(f) ? s.next : id; };
