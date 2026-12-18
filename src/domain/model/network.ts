export type NetworkElementType = 'transformer' | 'support' | 'consumer';
export type SupportType = 'single' | 'double' | 'triple' | 'paired' | 'triple-paired';
export const SUPPORT_TYPE_LABELS: Record<SupportType, string> = {
 single: 'Одностоечная', double: 'Двухстоечная', triple: 'Трёхстоечная',
 paired: 'Двухстоечная (сплочённая)', 'triple-paired': 'Трёхстоечная (сплочённая)',
};
export interface NetworkElement {
 id: string; type: NetworkElementType; label: string; x: number; y: number;
 powerKw?: number; phase?: 'A' | 'B' | 'C' | 'ABC'; supportType?: SupportType;
 transformerPowerKva?: number; voltageKv?: number; captionX?: number; captionY?: number;
 symbolOffsetX?: number; symbolOffsetY?: number;
}
export interface LineSegment { id: string; from: string; to: string; lengthM: number; sip: string; }
export interface NetworkProject { id: string; name: string; elements: NetworkElement[]; segments: LineSegment[]; }
export type EditorTool = 'select' | NetworkElementType | 'connect';
export const createEmptyProject = (): NetworkProject => ({ id: crypto.randomUUID(), name: 'Новый проект 1', elements: [], segments: [] });
export const createElement = (type: NetworkElementType, x: number, y: number, index: number): NetworkElement => ({
 id: crypto.randomUUID(), type, label: type === 'transformer' ? 'ТП' : type === 'support' ? `П${index}` : `ЭП${index}`, x, y,
 ...(type === 'consumer' ? { powerKw: 5, phase: 'A' as const, symbolOffsetX: 62, symbolOffsetY: 0 } : {}),
 ...(type === 'support' ? { supportType: 'single' as const } : {}),
 ...(type === 'transformer' ? { transformerPowerKva: 100, voltageKv: 0.4, captionX: 0, captionY: 48 } : {}),
});