import type { LineSegment } from '../../domain/model/network';
interface Props { segment: LineSegment; x1: number; y1: number; x2: number; y2: number; }
export function SegmentSymbol({ segment, x1, y1, x2, y2 }: Props) {
 const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
 return <g className="segment-symbol">
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#246d9b" strokeWidth="2" />
  <rect x={mx - 58} y={my - 22} width="116" height="17" rx="2" fill="#fff" opacity=".94"/>
  <text x={mx} y={my - 10} textAnchor="middle" className="segment-label">{segment.sip}</text>
  <text x={mx} y={my + 9} textAnchor="middle" className="segment-length">{segment.lengthM} м</text>
 </g>;
}