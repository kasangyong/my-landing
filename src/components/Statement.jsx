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
          <h1 className="page-title">아직 담긴 항목이 없어요</h1>
          <p className="page-sub">영수증 판정에서 "적합" 도장을 받은 항목을 올리면 여기에 쌓여요.</p>
          <button className="btn btn-ink btn-lg" onClick={onGoJudge}>
            영수증 판정하러 가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="form-doc">
        <div className="form-top">
          <div>
            <p className="doc-label">서식 예시 · 미리보기</p>
            <h1 className="form-title">산업안전보건관리비 사용명세서</h1>
          </div>

          <table className="approval" aria-label="결재란">
            <tbody>
              <tr>
                <th rowSpan="2" scope="row" className="approval-head">
                  결재
                </th>
                <th scope="col">담당</th>
                <th scope="col">검토</th>
                <th scope="col">승인</th>
              </tr>
              <tr>
                <td>
                  {added.length > 0 && (
                    <span className="stamp stamp-seal stamp-xs" role="img" aria-label="담당 확인 도장">
                      <span className="stamp-text">확인</span>
                    </span>
                  )}
                </td>
                <td />
                <td />
              </tr>
            </tbody>
          </table>
        </div>

        <dl className="form-meta">
          <div>
            <dt>현장명</dt>
            <dd>예시 현장</dd>
          </div>
          <div>
            <dt>업체명</dt>
            <dd>우리 회사(데모)</dd>
          </div>
          <div>
            <dt>기간</dt>
            <dd>2027년 5월</dd>
          </div>
        </dl>

        <table className="ledger">
          <thead>
            <tr>
              <th scope="col" className="col-no">
                번호
              </th>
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
            {added.map((e, i) => (
              <tr key={e.id}>
                <td className="col-no">{i + 1}</td>
                <td className="mono">{e.date}</td>
                <td>{e.category}</td>
                <td>{e.item}</td>
                <td className="num mono">{won(e.amount)}</td>
                <td className="cell-action">
                  <button className="text-btn" onClick={() => onRemove(e.id)} aria-label={`${e.item} 삭제`}>
                    삭제
                  </button>
                </td>
              </tr>
            ))}
            {added.length === 0 && (
              <tr>
                <td colSpan="6" className="muted">
                  확정된 항목이 없어요.
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan="4">
                합계
              </th>
              <td className="num mono total">{won(total)}</td>
              <td />
            </tr>
          </tfoot>
        </table>

        {Object.keys(byCategory).length > 0 && (
          <div className="form-sub">
            <p className="label">항목별 합계</p>
            <ul className="kv">
              {Object.entries(byCategory).map(([cat, sum]) => (
                <li key={cat}>
                  <span>{cat}</span>
                  <span className="num mono">{won(sum)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="form-foot">
          <button className="btn btn-line" disabled title="시제품에서는 아직 안 돼요">
            PDF로 내보내기 (준비 중)
          </button>
        </div>
      </div>

      {pending.length > 0 && (
        <aside className="hold-note">
          <p className="hold-title">보류 · 원청 확인 대기 {pending.length}건</p>
          <p className="hold-sub">원청 안전담당이 승인하면 명세서로 옮겨져요.</p>
          <ul className="kv">
            {pending.map((e) => (
              <li key={e.id}>
                <span>{e.item}</span>
                <span className="kv-right">
                  <span className="num mono">{won(e.amount)}</span>
                  <button className="text-btn" onClick={() => onRemove(e.id)} aria-label={`${e.item} 요청 취소`}>
                    취소
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
