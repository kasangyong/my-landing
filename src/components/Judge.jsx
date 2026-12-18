import { useEffect, useRef, useState } from 'react'
import { receipts, VERDICT, won } from '../data/receipts.js'

export default function Judge({ entries, onAdd, onGoStatement }) {
  const [selectedId, setSelectedId] = useState(null)
  const [phase, setPhase] = useState('idle') // idle | loading | done
  const timer = useRef(null)
  const resultRef = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const selected = receipts.find((r) => r.id === selectedId)
  const alreadyAdded = selected && entries.some((e) => e.id === selected.id)

  const pick = (id) => {
    clearTimeout(timer.current)
    setSelectedId(id)
    setPhase('idle')
    // 모바일에서는 결과 영역이 목록 아래에 있으므로 그쪽으로 스크롤한다.
    if (window.matchMedia('(max-width: 760px)').matches) {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const statusOf = (id) => entries.find((e) => e.id === id)?.status

  const judge = () => {
    setPhase('loading')
    timer.current = setTimeout(() => setPhase('done'), 700)
  }

  return (
    <div className="judge">
      <section>
        <h2>1. 영수증을 고르세요</h2>
        <p className="muted">실제 앱에서는 사진을 찍습니다. 데모에서는 예시 영수증을 골라 주세요.</p>
        <ul className="receipt-list">
          {receipts.map((r) => (
            <li key={r.id}>
              <button
                className={r.id === selectedId ? 'receipt selected' : 'receipt'}
                onClick={() => pick(r.id)}
                aria-pressed={r.id === selectedId}
              >
                <span className="receipt-vendor">{r.vendor}</span>
                <span className="receipt-item">{r.item}</span>
                <span className="receipt-meta">
                  {r.date} · {won(r.amount)}
                </span>
                {statusOf(r.id) === 'added' && <span className="tag">명세서에 있음</span>}
                {statusOf(r.id) === 'pending' && <span className="tag pending-tag">확인 요청 중</span>}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="result-panel" ref={resultRef} role="status" aria-live="polite">
        <h2>2. 판정 결과</h2>
        {!selected && <p className="muted">영수증을 고르면 여기에 결과가 나옵니다.</p>}

        {selected && phase === 'idle' && (
          <div className="card">
            <p className="receipt-item">{selected.item}</p>
            <p className="muted">
              {selected.vendor} · {won(selected.amount)}
            </p>
            <button className="primary" onClick={judge}>
              판정하기
            </button>
          </div>
        )}

        {selected && phase === 'loading' && (
          <div className="card loading">
            예시 판정 불러오는 중…
          </div>
        )}

        {selected && phase === 'done' && (
          <ResultCard
            receipt={selected}
            alreadyAdded={alreadyAdded}
            onAdd={onAdd}
            onGoStatement={onGoStatement}
          />
        )}
      </section>
    </div>
  )
}

function ResultCard({ receipt, alreadyAdded, onAdd, onGoStatement }) {
  const v = VERDICT[receipt.verdict]

  return (
    <div className={`card result ${v.tone}`}>
      <p className="verdict">
        <span aria-hidden="true">{v.icon}</span> {v.label}
      </p>
      <dl>
        <dt>분류</dt>
        <dd>{receipt.category}</dd>
        <dt>이유</dt>
        <dd>{receipt.reason}</dd>
        <dt>근거</dt>
        <dd className="basis">{receipt.basis}</dd>
      </dl>

      <div className="actions">
        {alreadyAdded ? (
          <button className="secondary" onClick={onGoStatement}>
            명세서에서 보기 →
          </button>
        ) : receipt.verdict === 'ok' ? (
          <button className="primary" onClick={() => onAdd(receipt, 'added')}>
            명세서에 추가
          </button>
        ) : receipt.verdict === 'unsure' ? (
          <button className="primary" onClick={() => onAdd(receipt, 'pending')}>
            원청에 확인 요청
          </button>
        ) : (
          <p className="muted">산안비가 아닌 일반 공사비로 처리하세요. 명세서에는 추가할 수 없습니다.</p>
        )}
      </div>
    </div>
  )
}
