import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { EditorTool, NetworkElement, NetworkProject } from '../../domain/model/network';
interface Props { project: NetworkProject; tool: EditorTool; selectedId: string | null; onSelect: (id: string | null) => void; onAdd: (x: number, y: number) => void; onMove: (id: string, x: number, y: number) => void; onConnect: (from: string, to: string) => void; }
export function SchematicEditor({ project, tool, selectedId, onSelect, onAdd, onMove, onConnect }: Props) {
 const svgRef = useRef<SVGSVGElement>(null);
 const [draggingId, setDraggingId] = useState<string | null>(null);
 const [connectStart, setConnectStart] = useState<string | null>(null);
 const [scale, setScale] = useState(1);
 const pointFromEvent = (event: MouseEvent<SVGSVGElement>) => { const rect = svgRef.current!.getBoundingClientRect(); return { x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale }; };
 const handleCanvasClick = (event: MouseEvent<SVGSVGElement>) => {
  if (tool === 'transformer' || tool === 'support' || tool === 'consumer') { const p = pointFromEvent(event); onAdd(p.x, p.y); } else onSelect(null);
 };
 const handleNodeClick = (event: React.MouseEvent, element: NetworkElement) => {
  event.stopPropagation();
  if (tool === 'connect') { if (!connectStart) setConnectStart(element.id); else if (connectStart !== element.id) { onConnect(connectStart, element.id); setConnectStart(null); } return; }
  onSelect(element.id);
 };
 const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => { if (!draggingId || tool !== 'select') return; const p = pointFromEvent(event); onMove(draggingId, p.x, p.y); };
 return <div className="schematic-viewport">
  <svg ref={svgRef} className={tool === 'select' ? 'schematic-svg' : 'schematic-svg placement-mode'} onClick={handleCanvasClick} onMouseMove={handleMouseMove} onMouseUp={() => setDraggingId(null)} role="img" aria-label="Схема воздушной линии">
   <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#e5e8eb" /></pattern></defs>
   <rect width="100%" height="100%" fill="url(#grid)" onClick={handleCanvasClick} />
   <g transform={`scale(${scale})`}>
    {project.segments.map(segment => { const a = project.elements.find(e => e.id === segment.from); const b = project.elements.find(e => e.id === segment.to); if (!a || !b) return null; return <g key={segment.id}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#3b78a5" strokeWidth="2.5" /><text x={(a.x+b.x)/2} y={(a.y+b.y)/2-9} textAnchor="middle" className="segment-label">{segment.sip} · {segment.lengthM} м</text></g>; })}
    {project.elements.map(element => <g key={element.id} transform={`translate(${element.x} ${element.y})`} onClick={event => handleNodeClick(event, element)} onMouseDown={() => tool === 'select' && setDraggingId(element.id)} className="diagram-node">
     {element.type === 'transformer' ? <><rect x="-18" y="-18" width="36" height="36" fill="#246d9b" stroke={selectedId===element.id?'#d99a32':'#164d71'} strokeWidth={selectedId===element.id?3:1.5}/><text y="4" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">ТП</text></> :
      element.type === 'support' ? <><circle r="18" fill="#eaf3f9" stroke={selectedId===element.id?'#d99a32':'#246d9b'} strokeWidth={selectedId===element.id?3:2}/><path d="M0 -12 V12 M-8 -5 H8 M-8 3 H8" stroke="#246d9b" strokeWidth="1.5"/></> :
      <><rect x="-28" y="-14" width="56" height="28" rx="3" fill="#fff" stroke={selectedId===element.id?'#d99a32':'#5c6670'} strokeWidth={selectedId===element.id?3:1.5}/><text y="4" textAnchor="middle" fill="#303941" fontSize="10">{element.label}</text></>}
     <text y="34" textAnchor="middle" className="node-label">{element.type==='consumer'? `${element.powerKw} кВт`:element.label}</text>
     {connectStart===element.id && <circle r="25" fill="none" stroke="#d99a32" strokeWidth="2"/>}
    </g>)}
   </g>
  </svg>
  <div className="schematic-hint">{tool==='connect'?'Выберите первый элемент, затем второй — между ними появится участок.':tool==='select'?'Выберите элемент или перетащите его мышью.':'Щёлкните в рабочей области, чтобы разместить элемент.'}</div>
  <div className="schematic-zoom"><button onClick={()=>setScale(s=>Math.max(.5,s-.1))}>−</button><span>{Math.round(scale*100)}%</span><button onClick={()=>setScale(s=>Math.min(2,s+.1))}>+</button><button onClick={()=>setScale(1)}>Сброс</button></div>
 </div>;
}