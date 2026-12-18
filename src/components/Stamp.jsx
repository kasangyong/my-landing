import { VERDICT } from '../data/receipts.js'

// 판정 도장. 잉크 번짐은 App.jsx에 정의한 SVG 필터(#ink)로 낸다.
// slam: 찍히는 애니메이션 여부, size: 'sm' | 'md' | 'lg'
export default function Stamp({ verdict, size = 'md', slam = false }) {
  const v = VERDICT[verdict]
  return (
    <span
      className={`stamp stamp-${v.tone} stamp-${size}${slam ? ' slam' : ''}`}
      role="img"
      aria-label={`판정 도장: ${v.stamp} (${v.label})`}
    >
      <span className="stamp-text">{v.stamp}</span>
    </span>
  )
}
