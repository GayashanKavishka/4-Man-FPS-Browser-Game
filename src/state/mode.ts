import { useSettings } from './store';
/** How hard the game is. Normal is the game as it was built; the others change only these numbers, never how much an enemy can take or how many come. */
export type ModeId = 'easy' | 'normal' | 'hard'; export const ORDER: ModeId[] = ['easy', 'normal', 'hard'];
export interface Mode { name: string; text: string; /** part of the damage the player takes */ hurt: number; /** more or fewer men who fire at him at the same time */ guns: number; /** seconds without a hit before his strength returns */ heal: number; /** how fast they notice him */ sight: number; /** rounds on a fallen enemy: rifle, pistol */ loot: readonly [number, number]; /** part of the damage to people and vehicles he protects */ vip: number; /** rockets for the armoured car of mission 2 */ rockets: number }
export const MODES: Record<ModeId, Mode> = {
  easy: { name: 'Easy', text: 'For your first shooter, or for the story. They hit less and notice you later.', hurt: 0.6, guns: -1, heal: 2.5, sight: 0.7, loot: [45, 12], vip: 0.7, rockets: 3 },
  normal: { name: 'Normal', text: 'Regular and Recommended.', hurt: 1, guns: 0, heal: 4, sight: 1, loot: [30, 8], vip: 1, rockets: 4 },
  hard: { name: 'Hard', text: 'Every shot counts. More of them fire at you, they notice you sooner, and carry less ammunition.', hurt: 1.25, guns: 1, heal: 6, sight: 1.35, loot: [20, 5], vip: 1.25, rockets: 4 } };
export const modeId = (): ModeId => { const m = useSettings.getState().mode; return MODES[m] ? m : 'normal'; }; export const mode = () => MODES[modeId()];
/** One step easier, or null on Easy. */ export const easier = (m: ModeId): ModeId | null => ORDER[ORDER.indexOf(m) - 1] ?? null;
