import { won } from '../data/receipts.js'

export default function Statement({ entries, onRemove, onGoJudge }) {
  const added = entries.filter((e) => e.status === 'added')
  const pending = entries.filter((e) => e.status === 'pending')
  const total = added.reduce((sum, e) => sum + e.amount, 0)

  const byCategory = added.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount
    return acc
  }, {})

  if (entries.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h1 className="page-title">아직 명세서가 비어 있어요</h1>
          <p className="page-sub">영수증 판정에서 "사용 가능" 항목을 추가하면 여기에 쌓입니다.</p>
          <button className="btn btn-dark btn-lg" onClick={onGoJudge}>
            영수증 판정하러 가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="page-head page-head-row">
        <div>
          <h1 className="page-title">사용명세서</h1>
          <p className="page-sub">예시 현장 · 우리 회사(데모) · 2027년 5월</p>
        </div>
        <button className="btn btn-ghost" disabled title="프로토타입에서는 지원하지 않습니다">
          PDF로 내보내기 · 준비 중
        </button>
      </header>

      <div className="statement">
        <section className="sheet">
          <p className="sheet-head">산업안전보건관리비 사용명세서 (미리보기)</p>

          <table>
            <thead>
              <tr>
                <th scope="col">일자</th>
                <th scope="col">항목</th>
                <th scope="col">품목</th>
                <th scope="col" className="num">
                  금액
                </th>
                <th scope="col">
                  <span className="sr-only">삭제</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {added.map((e) => (
                <tr key={e.id}>
                  <td className="mono">{e.date}</td>
                  <td>{e.category}</td>
                  <td>{e.item}</td>
                  <td className="num">{won(e.amount)}</td>
                  <td className="cell-action">
                    <button className="text-btn" onClick={() => onRemove(e.id)} aria-label={`${e.item} 삭제`}>
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
              {added.length === 0 && (
                <tr>
                  <td colSpan="5" className="muted">
                    확정된 항목이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan="3">
                  합계
                </th>
                <td className="num total">{won(total)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </section>

        <aside className="side">
          {Object.keys(byCategory).length > 0 && (
            <div className="side-block">
              <p className="label">항목별 합계</p>
              <ul className="kv">
                {Object.entries(byCategory).map(([cat, sum]) => (
                  <li key={cat}>
                    <span>{cat}</span>
                    <span className="num">{won(sum)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {pending.length > 0 && (
            <div className="side-block warn-block">
              <p className="label">원청 확인 대기 · {pending.length}건</p>
              <p className="side-note">원청 안전담당이 승인하면 명세서에 들어갑니다.</p>
              <ul className="kv">
                {pending.map((e) => (
                  <li key={e.id}>
                    <span>{e.item}</span>
                    <span className="kv-right">
                      <span className="num">{won(e.amount)}</span>
                      <button
                        className="text-btn"
                        onClick={() => onRemove(e.id)}
                        aria-label={`${e.item} 요청 취소`}
                      >
                        취소
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
