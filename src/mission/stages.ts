import { EXFIL_ROUTE, LEFT_ROUTE, PATH, type V2 } from '../world/layout';
/** Where the captain waits and covers the player's run to the hut. */ export const STAGING: V2 = [-32.5, -75];
/** The way Captain Lalith leads in each stage; `contact` is the one stage where he holds and the player acts. */
export const ROUTES: Record<'trek' | 'overlook' | 'assault' | 'exfil', V2[]> = { trek: PATH.slice(1, 10), overlook: PATH.slice(10), assault: [...LEFT_ROUTE.slice(1, 5), STAGING], exfil: EXFIL_ROUTE };
export type StageId = 'insertion' | 'trek' | 'contact' | 'overlook' | 'assault' | 'exfil' | 'holdout' | 'board' | 'complete';
export interface Facts { cinematicDone: boolean; captainAtContact: boolean; playerNearCaptain: boolean; patrolAlive: number; playerPastPatrol: boolean; playerAtOverlook: boolean; briefingDone: boolean; hasIntel: boolean; playerAtLZ: boolean; squadAtLZ: number; /** seconds the player has stood at the extraction point */ lzWait: number; hostilesNearLZ: number; /** the helicopter is on the ground */ heliDown: boolean; playerAtDoor: boolean; combat: boolean }
export interface Stage { id: StageId; objective: string; detail: string; next: StageId | null; done: (f: Facts) => boolean }
export const STAGES: Record<StageId, Stage> = {
  insertion: { id: 'insertion', objective: 'Mission briefing', detail: 'Listen to Captain Lalith', next: 'trek', done: (f) => f.cinematicDone },
  trek: { id: 'trek', objective: 'Follow Captain Lalith', detail: 'Move through the jungle with the squad', next: 'contact', done: (f) => f.captainAtContact && f.playerNearCaptain },
  contact: { id: 'contact', objective: 'Deal with the patrol', detail: 'Eliminate both sentries, or slip past them unseen', next: 'overlook', done: (f) => f.patrolAlive === 0 || (f.playerPastPatrol && !f.combat) },
  overlook: { id: 'overlook', objective: 'Reach the overlook', detail: 'Observe the hidden camp from the ridge', next: 'assault', done: (f) => f.playerAtOverlook && f.briefingDone },
  assault: { id: 'assault', objective: 'Recover the documents', detail: 'Follow the captain, then search the command hut', next: 'exfil', done: (f) => f.hasIntel },
  exfil: { id: 'exfil', objective: 'Reach the extraction point', detail: 'Follow the captain east', next: 'holdout', done: (f) => f.playerAtLZ && (f.squadAtLZ >= 3 || f.lzWait > 30) },
  holdout: { id: 'holdout', objective: 'Hold the landing zone', detail: 'Keep the enemy back until the helicopter lands', next: 'board', done: (f) => f.heliDown },
  board: { id: 'board', objective: 'Get in the helicopter', detail: 'Run to the open door', next: 'complete', done: (f) => f.playerAtDoor },
  complete: { id: 'complete', objective: 'Mission complete', detail: '', next: null, done: () => false } };
export const advance = (id: StageId, f: Facts): StageId => { const s = STAGES[id]; return s.next && s.done(f) ? s.next : id; };
