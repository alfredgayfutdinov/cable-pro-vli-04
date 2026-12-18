import type { SupportType } from '../../domain/model/network';
interface Props { type?: SupportType; selected?: boolean; label: string; }
const BLUE = '#2436e8';
function PoleSymbol({ type }: { type: SupportType }) {
 const outline = { fill: 'none', stroke: BLUE, strokeWidth: 2.4, strokeLinejoin: 'miter' as const };
 const inner = { fill: 'none', stroke: BLUE, strokeWidth: 1.5, strokeLinejoin: 'miter' as const };
 if (type === 'single' || type === 'double' || type === 'triple') return <>
  <rect x="-10" y="-10" width="20" height="20" {...outline}/>
  <rect x="-6" y="-6" width="12" height="12" {...inner}/>
  {(type === 'double' || type === 'triple') && <>
   <path d="M12 -8 L28 0 L12 8 Z" {...outline}/>
   <path d="M15 -4.5 L24 0 L15 4.5 Z" {...inner}/>
  </>}
  {type === 'triple' && <>
   <path d="M0 12 L-9 28 L9 28 Z" {...outline}/>
   <path d="M0 16 L-5 25 L5 25 Z" {...inner}/>
  </>}
 </>;
 const centers = type === 'paired' ? [[-8,0],[8,0]] : [[-8,-8],[8,-8],[-8,8]];
 return <>{centers.map(([cx,cy],i)=><g key={i}>
  <circle cx={cx} cy={cy} r="9.5" {...outline}/>
  <circle cx={cx} cy={cy} r="6.2" {...inner}/>
 </g>)}</>;
}
export function SupportSymbol({ type = 'single', selected = false, label }: Props) {
 return <g className="support-symbol">
  <PoleSymbol type={type}/>
  <text x="34" y="4" textAnchor="start" className="support-label" fill="#303941">{label}</text>
  {selected && <rect x="-17" y="-17" width="62" height="52" rx="4" fill="none" stroke="#d99a32" strokeWidth="1.5" strokeDasharray="3 2"/>}
 </g>;
}