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
    <div className="container">
      <header className="page-head">
        <h1 className="page-title">원청 대시보드</h1>
        <p className="page-sub">예시 현장 · 하청 {rows.length}곳</p>
      </header>

      <div className="kpis">
        <Kpi label="계상액 합계" value={won(totalBudget)} />
        <Kpi label="집행액 합계" value={won(totalSpent)} />
        <Kpi label="목적 외 사용 의심" value={`${totalFlagged}건`} tone={totalFlagged ? 'no' : undefined} />
        <Kpi label="확인 요청 대기" value={`${totalPending}건`} tone={totalPending ? 'unsure' : undefined} />
      </div>

      <section className="block">
        <p className="label">하청별 집행 현황</p>
        <div className="table-wrap">
          <table className="ledger">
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
                  <tr key={r.id} className={r.id === 'me' ? 'me' : undefined}>
                    <td className="strong-cell">{r.name}</td>
                    <td className="muted">{r.trade}</td>
                    <td className="num mono">{won(r.budget)}</td>
                    <td className="num mono">{won(r.spent)}</td>
                    <td>
                      <span className="meter" role="img" aria-label={`집행률 ${rate}%`}>
                        <span style={{ width: `${Math.min(rate, 100)}%` }} />
                      </span>
                      <span className="rate">{rate}%</span>
                    </td>
                    <td className={r.flagged ? 'num text-no' : 'num muted'}>{r.flagged}</td>
                    <td className={r.pending ? 'num text-unsure' : 'num muted'}>{r.pending}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="block">
        <p className="label">지적 사항</p>
        <ul className="feed">
          {mine.pending > 0 && (
            <li>
              <span className="mark text-unsure" aria-hidden="true">※</span>
              <span>
                <strong>우리 회사(데모)</strong> 확인 요청 {mine.pending}건이 승인을 기다리고 있어요.
              </span>
            </li>
          )}
          {alerts.map((a) => (
            <li key={a.id}>
              <span className={`mark text-${a.tone}`} aria-hidden="true">※</span>
              <span>
                <strong>{a.company}</strong> {a.text}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Kpi({ label, value, tone }) {
  return (
    <div className="kpi">
      <p className="kpi-label">{label}</p>
      <p className={tone ? `kpi-value text-${tone}` : 'kpi-value'}>{value}</p>
    </div>
  )
}
