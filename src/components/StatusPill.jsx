import { VERDICT } from '../data/receipts.js'

// 판정 상태를 이모지 대신 색 점 + 글자로 보여 준다.
export default function StatusPill({ verdict }) {
  const v = VERDICT[verdict]
  return (
    <span className={`status-pill ${v.tone}`}>
      <i className="dot" aria-hidden="true" />
      {v.label}
    </span>
  )
}
