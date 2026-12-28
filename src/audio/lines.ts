import data from './lines.json';
/** Every spoken line lives in lines.json: who says it, the Sinhala words, and the English meaning. The recording is assets/voice/<id>.mp3. */
export type LineId = keyof typeof data; export interface LineText { who: string; si: string; en: string }
export const LINES: Record<LineId, LineText> = data;
export const line = (id: LineId) => ({ id: id as string, line: id, who: LINES[id].who, si: LINES[id].si, text: LINES[id].en });
/** Shouts of one kind, e.g. engage1, engage2 ... */
export const shouts = (kind: string) => (Object.keys(LINES) as LineId[]).filter((k) => LINES[k].who === 'Hostile' && k.replace(/\d+$/, '') === kind);
