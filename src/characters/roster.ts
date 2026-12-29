import type { SoldierDef } from './Soldier'; const S = (name: string, gear: SoldierDef['gear'], rifle: SoldierDef['rifle'], scale: number, tint: string, skin: string): SoldierDef => ({ name, gear, rifle, scale, tint, skin, mono: 0.12, label: RANKED[name] });
/** Short rank and name, as shown on tags, HUD and subtitles. */
export const RANKED: Record<string, string> = { Lalith: 'Cpt. Lalith', Hakka: 'Sgt. Hakka', Galta: 'Sgt. Galta', Saradiyal: 'Cpl. Saradiyal', Pilot: 'Pilot', GuardA: 'Terrorist', GuardB: 'Terrorist' }; export const PLAYER = 'Saradiyal';
/** The captain comes first: he leads. The player is the fourth man. */
export const SQUAD: SoldierDef[] = [S('Lalith', 'command', 'carbine', 1.01, '#efeeda', '#c6b2a2'), S('Hakka', 'sniper', 'marksman', 0.96, '#f4ecc8', '#cdbbab'), S('Galta', 'support', 'support', 1.06, '#dfe3c8', '#a99484')];
/** Seen only in the closing scene: the player from outside, and the helicopter's door gunner. */
export const PLAYER_BODY = S('Saradiyal', 'none', 'carbine', 1, '#ece9cf', '#b9a18f'), GUNNER: SoldierDef = { ...S('Gunner', 'none', 'support', 1, '#cfd3bb', '#bda793'), label: undefined };
const pick = <X,>(a: readonly X[]) => a[(Math.random() * a.length) | 0]; const SKIN = ['#d8c4b4', '#c4ac9a', '#a8907f'];
export const HOSTILE = (heavy = false, i = (Math.random() * 6) | 0): SoldierDef => ({ name: 'Hostile', gear: 'none', rifle: 'enemy', scale: heavy ? 1.05 : 0.95 + Math.random() * 0.06, tint: '#ffffff', skin: pick(SKIN), mono: 0, militant: { rig: heavy ? 'heavy' : pick(['plain', 'plain', 'bandolier', 'satchel'] as const), mask: i % 2 ? 'scarf' : 'balaclava', outfit: i % 3 } });
/** The two relaxed guards of the opening scene. */ export const GUARDS: SoldierDef[] = [0, 1].map((i) => { const d = HOSTILE(false, i * 3 + 1); d.militant = { rig: i ? 'bandolier' : 'plain', mask: i ? 'balaclava' : 'scarf', outfit: i ? 0 : 1 }; return d; });
