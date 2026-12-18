interface Props { label: string; powerKw: number; selected?: boolean; offsetX: number; offsetY: number; }
export function ConsumerSymbol({ label, powerKw, selected = false, offsetX, offsetY }: Props) {
 const left = offsetX >= 0 ? offsetX - 28 : offsetX + 28;
 const edgeX = offsetX >= 0 ? left : left + 56;
 return <g className="consumer-symbol">
  <line x1="0" y1="0" x2={edgeX} y2={offsetY} stroke="#5c6670" strokeWidth="1.4"/>
  <g transform={`translate(${offsetX} ${offsetY})`}>
   <rect x="-28" y="-14" width="56" height="28" rx="1" fill="#fff" stroke={selected ? '#d99a32' : '#303941'} strokeWidth={selected ? 2.5 : 1.5}/>
   <text x="0" y="4" textAnchor="middle" fill="#303941" fontSize="10" fontWeight="600">{label}</text>
   <text x="0" y="27" textAnchor="middle" className="consumer-power">{powerKw} кВт</text>
   {selected && <rect x="-34" y="-20" width="68" height="52" rx="3" fill="none" stroke="#d99a32" strokeWidth="1" strokeDasharray="3 2"/>}
  </g>
 </g>;
}