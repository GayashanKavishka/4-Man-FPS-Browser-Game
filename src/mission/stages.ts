import { CAMP, EXFIL_ROUTE, LEFT_ROUTE, OUTPOST, PATH, hideSpot, type V2 } from '../world/layout';
/** Where the captain waits and covers the player's run to the hut. */ export const STAGING: V2 = [-32.5, -75];
/** The way Captain Lalith leads in each stage. In `gate` and `contact` he holds while the player deals with the guards. */
export const ROUTES: Record<'trek' | 'recon' | 'outpost' | 'approach' | 'overlook' | 'assault' | 'exfil', V2[]> = { trek: [...PATH.slice(1, 4), [-41.6, 50.5]], recon: [PATH[5], [-29, 30.4], hideSpot(0, 1.5)], outpost: [[-13, 17.4], [-5, 14]], approach: PATH.slice(8, 10), overlook: PATH.slice(10), assault: [...LEFT_ROUTE.slice(1, 5), STAGING], exfil: EXFIL_ROUTE };
/** Where each man takes cover while the captain explains a camp, and where they all look. */
export interface CoverPlan { spots: Record<'Lalith' | 'Hakka' | 'Galta' | 'Saradiyal', V2>; face: V2 }
export const COVER: Record<'recon' | 'overlook', CoverPlan> = { recon: { spots: { Lalith: hideSpot(-2.5, 1.1), Hakka: hideSpot(-4.9, 1.1), Galta: hideSpot(4.9, 1.1), Saradiyal: hideSpot(2.5, 1.1) }, face: OUTPOST }, overlook: { spots: { Lalith: [17.7, -41.1], Hakka: [26.6, -40.6], Galta: [28.6, -40.7], Saradiyal: [20.3, -42.1] }, face: CAMP } };
export type StageId = 'insertion' | 'trek' | 'gate' | 'recon' | 'outpost' | 'approach' | 'contact' | 'overlook' | 'assault' | 'exfil' | 'holdout' | 'board' | 'complete';
export interface Facts { cinematicDone: boolean; /** the captain has walked his route to the end */ captainAtEnd: boolean; playerNearCaptain: boolean; gateAlive: number; outpostAlive: number; patrolAlive: number; briefingDone: boolean; hasIntel: boolean; playerAtLZ: boolean; squadAtLZ: number; /** seconds the player has stood at the extraction point */ lzWait: number; hostilesNearLZ: number; /** the helicopter is on the ground */ heliDown: boolean; /** the player pressed the boarding key at the open door */ boarded: boolean; combat: boolean }
export interface Stage { id: StageId; objective: string; detail: string; next: StageId | null; done: (f: Facts) => boolean }
export const STAGES: Record<StageId, Stage> = {
  insertion: { id: 'insertion', objective: 'Mission briefing', detail: 'Listen to Captain Lalith', next: 'trek', done: (f) => f.cinematicDone },
  trek: { id: 'trek', objective: 'Follow Captain Lalith', detail: 'Move through the jungle with the squad', next: 'gate', done: (f) => f.captainAtEnd && f.playerNearCaptain },
  gate: { id: 'gate', objective: 'Take down the guards', detail: 'Press 2 for the silenced Glock 19', next: 'recon', done: (f) => f.gateAlive === 0 },
  recon: { id: 'recon', objective: 'Take cover before the small camp', detail: 'Follow the captain and get behind the logs', next: 'outpost', done: (f) => f.briefingDone },
  outpost: { id: 'outpost', objective: 'Clear the small camp', detail: 'Take down every enemy with your team', next: 'approach', done: (f) => f.outpostAlive === 0 },
  approach: { id: 'approach', objective: 'Follow Captain Lalith', detail: 'Move on towards the main camp', next: 'contact', done: (f) => f.captainAtEnd && f.playerNearCaptain },
  contact: { id: 'contact', objective: 'Take down the guards', detail: 'Two guards patrol the way to the main camp', next: 'overlook', done: (f) => f.patrolAlive === 0 },
  overlook: { id: 'overlook', objective: 'Take cover above the main camp', detail: 'Join the team behind the logs on the ridge', next: 'assault', done: (f) => f.briefingDone },
  assault: { id: 'assault', objective: 'Recover the documents', detail: 'Follow the captain, then search the command hut', next: 'exfil', done: (f) => f.hasIntel },
  exfil: { id: 'exfil', objective: 'Reach the extraction point', detail: 'Follow the captain east', next: 'holdout', done: (f) => f.playerAtLZ && (f.squadAtLZ >= 3 || f.lzWait > 30) },
  holdout: { id: 'holdout', objective: 'Hold the landing zone', detail: 'Keep the enemy back until the helicopter lands', next: 'board', done: (f) => f.heliDown },
  board: { id: 'board', objective: 'Get in the helicopter', detail: 'Run to the open door and press F', next: 'complete', done: (f) => f.boarded },
  complete: { id: 'complete', objective: 'Mission complete', detail: '', next: null, done: () => false } };
export const advance = (id: StageId, f: Facts): StageId => { const s = STAGES[id]; return s.next && s.done(f) ? s.next : id; };
