/** Progress kept in the browser. One mission is loaded per page: choosing the other one reloads the page with a note of what to start. */
export type MissionId = 1 | 2 | 3; export type StartMode = 'new' | 'continue';
export interface Checkpoint { stage: string; pos: readonly [number, number]; yaw: number; ammo: number; reserve: number; pistol: [number, number] }
export interface SavedStats { time: number; shots: number; hits: number; headshots: number; kills: number; stealth: boolean; deaths: number }
export interface SaveData { v: 1; mission: MissionId; label: string; cp: Checkpoint; stats: SavedStats; /** when it was written, in ms */ at: number }
export const MISSIONS: Record<MissionId, { title: string; place: string; text: string; tips: string }> = {
  1: { title: 'Silent Arrival', place: 'Northern jungle, 05:40', text: 'You are Corporal Saradiyal. Follow Captain Lalith through the jungle with Sergeants Hakka and Galta, find the terrorist camp, and bring back their documents.', tips: 'The pistol is silent, but a body that is seen starts a search. Hold E over a fallen enemy to take his ammunition.' },
  2: { title: 'The Old School', place: 'A town at the edge of the jungle, 16:20', text: 'Only you and Captain Lalith. Doctor Nimal is held in the old school of an abandoned town. Go through the town, bring him out quietly, and reach the jungle, where a jeep will collect you.', tips: 'Inside the school use the silent pistol: if the guards raise the alarm, the doctor has little time left. In the jeep you stay in the back and shoot at whoever follows.' },
  3: { title: 'Iron Riders', place: 'Remote jungle region, Sri Lanka, 07:15', text: 'Operation Rana. You join the SF Riders: four motorcycles, each with a rider and a soldier behind him. You sit behind Rider 4. Ride up the jungle road, stay together, and reach the extraction area under the mountain.', tips: 'On the back seat, press C to duck behind the rider. When you drive: W faster, S brake and reverse, A and D steer, Space emergency brake, R puts the motorcycle back on the road.' } };
const isMission = (v: unknown): v is MissionId => v === 1 || v === 2 || v === 3;
const KEY = 'four-man-save', DONE = 'four-man-done', BOOT = 'four-man-boot';
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v), pair = (v: unknown) => Array.isArray(v) && v.length === 2 && v.every(num);
/** Reads a save, or null when it is missing, damaged or from another version. */
export function parseSave(s: string | null): SaveData | null { try { const d = JSON.parse(s ?? 'null') as SaveData | null; if (!d || d.v !== 1 || !isMission(d.mission)) return null; const c = d.cp; if (!c || typeof c.stage !== 'string' || !pair(c.pos) || !pair(c.pistol) || ![c.yaw, c.ammo, c.reserve, d.at].every(num) || typeof d.label !== 'string') return null; const t = d.stats; if (!t || ![t.time, t.shots, t.hits, t.headshots, t.kills, t.deaths].every(num) || typeof t.stealth !== 'boolean') return null; return d; } catch { return null; } }
const store = (k: 'localStorage' | 'sessionStorage') => { try { return globalThis[k] ?? null; } catch { return null; } };
export const readSave = () => parseSave(store('localStorage')?.getItem(KEY) ?? null);
export function writeSave(d: SaveData) { try { store('localStorage')?.setItem(KEY, JSON.stringify(d)); } catch { /* storage full or blocked: the game goes on without saving */ } }
export function clearSave() { try { store('localStorage')?.removeItem(KEY); } catch { /* as above */ } }
export function missionsDone(): MissionId[] { try { const a = JSON.parse(store('localStorage')?.getItem(DONE) ?? '[]'); return Array.isArray(a) ? a.filter(isMission) : []; } catch { return []; } }
export function markDone(m: MissionId) { try { store('localStorage')?.setItem(DONE, JSON.stringify([...new Set([...missionsDone(), m])])); } catch { /* as above */ } }
/** A save at the very start of a mission. */
export const freshSave = (mission: MissionId, stage: string): SaveData => ({ v: 1, mission, label: 'Start of the mission', cp: { stage, pos: [0, 0], yaw: 0, ammo: 30, reserve: 180, pistol: [15, 60] }, stats: { time: 0, shots: 0, hits: 0, headshots: 0, kills: 0, stealth: true, deaths: 0 }, at: Date.now() });
export const FIRST_STAGE: Record<MissionId, string> = { 1: 'insertion', 2: 'arrive', 3: 'assign' };
/** What the previous page asked this one to start. */
export const boot = ((): { mission: MissionId; mode: StartMode; /** follows straight on from the mission before */ auto: boolean } | null => { const s = store('sessionStorage'); try { const b = JSON.parse(s?.getItem(BOOT) ?? 'null'); s?.removeItem(BOOT); return b && isMission(b.mission) ? { mission: b.mission, mode: b.mode === 'continue' ? 'continue' : 'new', auto: b.auto === true } : null; } catch { return null; } })();
/** Loads the page again with another mission. */
export function reloadInto(mission: MissionId, mode: StartMode, auto = false) { try { store('sessionStorage')?.setItem(BOOT, JSON.stringify({ mission, mode, auto })); } catch { /* the page then opens on the saved mission */ } location.reload(); }
const asked = typeof location !== 'undefined' && import.meta.env?.DEV ? +(new URLSearchParams(location.search).get('m') ?? 0) : 0;
/** The mission whose map this page has loaded. */
export const LEVEL: MissionId = isMission(asked) ? asked : boot?.mission ?? (import.meta.env?.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('test') ? 1 : readSave()?.mission ?? 1);
