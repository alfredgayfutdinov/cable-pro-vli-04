interface Props { label: string; selected?: boolean; }
export function TransformerSymbol({ label, selected = false }: Props) {
 return <g className="transformer-symbol">
  <path d="M-25 -18 V-25 H-18 M18 -25 H25 V-18 M25 18 V25 H18 M-18 25 H-25 V18"
   fill="none" stroke="#246d9b" strokeWidth="2" strokeLinecap="square"/>
  <rect x="-18" y="-18" width="36" height="36" fill="#246d9b" stroke={selected ? '#d99a32' : '#164d71'} strokeWidth={selected ? 3 : 1.2}/>
  <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{label}</text>
  {selected && <rect x="-30" y="-30" width="60" height="60" fill="none" stroke="#d99a32" strokeWidth="1.3" strokeDasharray="3 2"/>}
 </g>;
}