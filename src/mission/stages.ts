export type StageId = 'insertion' | 'trek' | 'contact' | 'overlook' | 'assault' | 'exfil' | 'complete';
export interface Facts { cinematicDone: boolean; captainAtContact: boolean; playerNearCaptain: boolean; patrolAlive: number; playerPastPatrol: boolean; playerAtOverlook: boolean; briefingDone: boolean; hasIntel: boolean; playerAtLZ: boolean; squadAtLZ: number; hostilesNearLZ: number; combat: boolean }
export interface Stage { id: StageId; objective: string; detail: string; next: StageId | null; done: (f: Facts) => boolean }
export const STAGES: Record<StageId, Stage> = {
  insertion: { id: 'insertion', objective: 'Mission briefing', detail: 'Listen to Captain Dilan', next: 'trek', done: (f) => f.cinematicDone },
  trek: { id: 'trek', objective: 'Follow Captain Dilan', detail: 'Move through the jungle with the squad', next: 'contact', done: (f) => f.captainAtContact && f.playerNearCaptain },
  contact: { id: 'contact', objective: 'Deal with the patrol', detail: 'Eliminate both sentries, or slip past them unseen', next: 'overlook', done: (f) => f.patrolAlive === 0 || (f.playerPastPatrol && !f.combat) },
  overlook: { id: 'overlook', objective: 'Reach the overlook', detail: 'Observe the hidden camp from the ridge', next: 'assault', done: (f) => f.playerAtOverlook && f.briefingDone },
  assault: { id: 'assault', objective: 'Recover the intelligence', detail: 'Search the command hut on the far side of the camp', next: 'exfil', done: (f) => f.hasIntel },
  exfil: { id: 'exfil', objective: 'Reach the extraction point', detail: 'Fall back east with the squad', next: 'complete', done: (f) => f.playerAtLZ && f.squadAtLZ >= 4 && f.hostilesNearLZ === 0 },
  complete: { id: 'complete', objective: 'Mission complete', detail: '', next: null, done: () => false } };
export const advance = (id: StageId, f: Facts): StageId => { const s = STAGES[id]; return s.next && s.done(f) ? s.next : id; };
