import { subcontractors, alerts } from '../data/subcontractors.js'
import { won } from '../data/receipts.js'

// 데모 사용자의 회사도 대시보드에 한 줄로 보여 준다. 판정 화면에서 추가한 항목이 반영된다.
const DEMO_BUDGET = 5000000

export default function Dashboard({ entries }) {
  const mine = {
    id: 'me',
    name: '우리 회사(데모)',
    trade: '데모',
    budget: DEMO_BUDGET,
    spent: entries.filter((e) => e.status === 'added').reduce((s, e) => s + e.amount, 0),
    flagged: 0,
    pending: entries.filter((e) => e.status === 'pending').length,
  }
  const rows = [mine, ...subcontractors]

  const totalBudget = rows.reduce((s, r) => s + r.budget, 0)
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0)
  const totalFlagged = rows.reduce((s, r) => s + r.flagged, 0)
  const totalPending = rows.reduce((s, r) => s + r.pending, 0)

  return (
    <div className="dashboard">
      <h2>원청 대시보드 · 예시 현장</h2>

      <div className="stats">
        <Stat label="계상액 합계" value={won(totalBudget)} />
        <Stat label="집행액 합계" value={won(totalSpent)} />
        <Stat label="목적 외 사용 의심" value={`${totalFlagged}건`} tone={totalFlagged ? 'no' : undefined} />
        <Stat label="확인 요청 대기" value={`${totalPending}건`} tone={totalPending ? 'unsure' : undefined} />
      </div>

      <section className="card">
        <h3>하청별 집행 현황</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">업체</th>
              <th scope="col">공종</th>
              <th scope="col" className="num">
                계상액
              </th>
              <th scope="col" className="num">
                집행액
              </th>
              <th scope="col">집행률</th>
              <th scope="col" className="num">
                의심
              </th>
              <th scope="col" className="num">
                대기
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const rate = Math.round((r.spent / r.budget) * 100)
              return (
                <tr key={r.id} className={r.id === 'me' ? 'highlight' : undefined}>
                  <td>{r.name}</td>
                  <td>{r.trade}</td>
                  <td className="num">{won(r.budget)}</td>
                  <td className="num">{won(r.spent)}</td>
                  <td>
                    <div className="bar" role="img" aria-label={`집행률 ${rate}%`}>
                      <span style={{ width: `${Math.min(rate, 100)}%` }} />
                    </div>
                    <span className="rate">{rate}%</span>
                  </td>
                  <td className={r.flagged ? 'num no-text' : 'num'}>{r.flagged}</td>
                  <td className={r.pending ? 'num unsure-text' : 'num'}>{r.pending}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h3>알림</h3>
        <ul className="alerts">
          {mine.pending > 0 && (
            <li>
              <strong>우리 회사(데모)</strong> 확인 요청 {mine.pending}건이 승인을 기다리고 있습니다.
            </li>
          )}
          {alerts.map((a) => (
            <li key={a.id}>
              <strong>{a.company}</strong> {a.text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Stat({ label, value, tone }) {
  return (
    <div className={tone ? `stat card ${tone}` : 'stat card'}>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  )
}
