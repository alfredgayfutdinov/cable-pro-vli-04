export type NetworkElementType = 'transformer' | 'support' | 'consumer';
export interface NetworkElement { id: string; type: NetworkElementType; label: string; x: number; y: number; powerKw?: number; phase?: 'A' | 'B' | 'C' | 'ABC'; }
export interface LineSegment { id: string; from: string; to: string; lengthM: number; sip: string; }
export interface NetworkProject { id: string; name: string; elements: NetworkElement[]; segments: LineSegment[]; }
export type EditorTool = 'select' | NetworkElementType | 'connect';
export const createEmptyProject = (): NetworkProject => ({ id: crypto.randomUUID(), name: 'Новый проект 1', elements: [], segments: [] });
export const createElement = (type: NetworkElementType, x: number, y: number, index: number): NetworkElement => ({
 id: crypto.randomUUID(), type, label: type === 'transformer' ? 'ТП' : type === 'support' ? `П${index}` : `ЭП${index}`, x, y,
 ...(type === 'consumer' ? { powerKw: 5, phase: 'A' as const } : {}),
});