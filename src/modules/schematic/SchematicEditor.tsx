import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { EditorTool, NetworkElement, NetworkProject } from '../../domain/model/network';
import { SupportSymbol } from './SupportSymbol';
import { TransformerSymbol } from './TransformerSymbol';
import { ConsumerSymbol } from './ConsumerSymbol';
import { SegmentSymbol } from './SegmentSymbol';
interface Props { project: NetworkProject; tool: EditorTool; selectedId: string | null; onSelect: (id: string | null) => void; onAdd: (x: number, y: number) => void; onMove: (id: string, x: number, y: number) => void; onConnect: (from: string, to: string) => void; }
export function SchematicEditor({ project, tool, selectedId, onSelect, onAdd, onMove, onConnect }: Props) {
 const svgRef = useRef<SVGSVGElement>(null);
 const [draggingId, setDraggingId] = useState<string | null>(null);
 const [connectStart, setConnectStart] = useState<string | null>(null);
 const [scale, setScale] = useState(1);
 const pointFromEvent = (event: MouseEvent<SVGElement>) => { const rect = svgRef.current!.getBoundingClientRect(); return { x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale }; };
 const handleCanvasClick = (event: MouseEvent<SVGRectElement>) => {
  if (tool === 'transformer' || tool === 'support' || tool === 'consumer') { const p = pointFromEvent(event); onAdd(p.x, p.y); } else onSelect(null);
 };
 const handleNodeClick = (event: MouseEvent<SVGGElement>, element: NetworkElement) => {
  event.stopPropagation();
  if (tool === 'connect') { if (!connectStart) setConnectStart(element.id); else if (connectStart !== element.id) { onConnect(connectStart, element.id); setConnectStart(null); } return; }
  onSelect(element.id);
 };
 const handleMouseMove = (event: MouseEvent<SVGSVGElement>) => { if (!draggingId || tool !== 'select') return; const p = pointFromEvent(event); onMove(draggingId, p.x, p.y); };
 return <div className="schematic-viewport">
  <svg ref={svgRef} className={tool === 'select' ? 'schematic-svg' : 'schematic-svg placement-mode'} onMouseMove={handleMouseMove} onMouseUp={() => setDraggingId(null)} role="img" aria-label="Схема воздушной линии">
   <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#e5e8eb" /></pattern></defs>
   <rect width="100%" height="100%" fill="url(#grid)" onClick={handleCanvasClick} />
   <g transform={`scale(${scale})`}>
    {project.segments.map(segment => { const a = project.elements.find(e => e.id === segment.from); const b = project.elements.find(e => e.id === segment.to); if (!a || !b) return null; return <SegmentSymbol key={segment.id} segment={segment} x1={a.x} y1={a.y} x2={b.x} y2={b.y}/>; })}
    {project.elements.map(element => <g key={element.id} transform={`translate(${element.x} ${element.y})`} onClick={event => handleNodeClick(event, element)} onMouseDown={() => tool === 'select' && setDraggingId(element.id)} className="diagram-node">
     {element.type === 'transformer' ? <><TransformerSymbol label={element.label} selected={selectedId===element.id}/><text x={element.captionX ?? 0} y={element.captionY ?? 48} textAnchor="middle" className="transformer-caption">{element.label} · {element.transformerPowerKva ?? 100} кВА · {element.voltageKv ?? 0.4} кВ</text></> :
      element.type === 'support' ? <SupportSymbol type={element.supportType ?? 'single'} selected={selectedId===element.id} label={element.label}/> :
      <ConsumerSymbol label={element.label} powerKw={element.powerKw ?? 0} selected={selectedId===element.id} offsetX={element.symbolOffsetX ?? 62} offsetY={element.symbolOffsetY ?? 0}/>}
     {connectStart===element.id && <circle r="30" fill="none" stroke="#d99a32" strokeWidth="2"/>}
    </g>)}
   </g>
  </svg>
  <div className="schematic-hint">{tool==='connect'?'Выберите первый элемент, затем второй — между ними появится участок.':tool==='select'?'Выберите элемент или перетащите его мышью.':'Щёлкните в рабочей области, чтобы разместить элемент.'}</div>
  <div className="schematic-zoom"><button onClick={()=>setScale(s=>Math.max(.5,s-.1))}>−</button><span>{Math.round(scale*100)}%</span><button onClick={()=>setScale(s=>Math.min(2,s+.1))}>+</button><button onClick={()=>setScale(1)}>Сброс</button></div>
 </div>;
}