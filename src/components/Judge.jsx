import { useEffect, useRef, useState } from 'react'
import { receipts, won } from '../data/receipts.js'
import StatusPill from './StatusPill.jsx'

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
    <div className="container">
      <header className="page-head">
        <h1 className="page-title">영수증 판정</h1>
        <p className="page-sub">실제 앱에서는 사진을 찍습니다. 데모에서는 예시 영수증을 골라 주세요.</p>
      </header>

      <div className="judge">
        <section>
          <p className="label">영수증 {receipts.length}건</p>
          <ul className="row-list">
            {receipts.map((r) => (
              <li key={r.id}>
                <button
                  className={r.id === selectedId ? 'row selected' : 'row'}
                  onClick={() => pick(r.id)}
                  aria-pressed={r.id === selectedId}
                >
                  <span className="row-main">
                    <span className="row-title">{r.item}</span>
                    <span className="row-sub">
                      {r.vendor} · {r.date}
                    </span>
                  </span>
                  <span className="row-side">
                    <span className="row-amount">{won(r.amount)}</span>
                    {statusOf(r.id) === 'added' && <span className="mini-tag">명세서에 있음</span>}
                    {statusOf(r.id) === 'pending' && <span className="mini-tag warn">확인 요청 중</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="result-panel" ref={resultRef} role="status" aria-live="polite">
          <p className="label">판정 결과</p>

          {!selected && (
            <div className="panel empty-panel">
              <p>왼쪽 목록에서 영수증을 고르면 여기에 결과가 나옵니다.</p>
            </div>
          )}

          {selected && phase === 'idle' && (
            <div className="panel">
              <p className="panel-title">{selected.item}</p>
              <p className="panel-sub">
                {selected.vendor} · {won(selected.amount)}
              </p>
              <button className="btn btn-dark" onClick={judge}>
                판정하기
              </button>
            </div>
          )}

          {selected && phase === 'loading' && (
            <div className="panel">
              <p className="loading">
                <span className="spinner" aria-hidden="true" />
                예시 판정 불러오는 중…
              </p>
            </div>
          )}

          {selected && phase === 'done' && (
            <ResultCard receipt={selected} alreadyAdded={alreadyAdded} onAdd={onAdd} onGoStatement={onGoStatement} />
          )}
        </section>
      </div>
    </div>
  )
}

function ResultCard({ receipt, alreadyAdded, onAdd, onGoStatement }) {
  return (
    <div className={`panel result ${receipt.verdict}`}>
      <StatusPill verdict={receipt.verdict} />
      <p className="panel-title">{receipt.item}</p>

      <dl className="facts">
        <div>
          <dt>분류</dt>
          <dd>{receipt.category}</dd>
        </div>
        <div>
          <dt>이유</dt>
          <dd>{receipt.reason}</dd>
        </div>
        <div>
          <dt>근거</dt>
          <dd className="basis">{receipt.basis}</dd>
        </div>
      </dl>

      <div className="actions">
        {alreadyAdded ? (
          <button className="btn btn-ghost" onClick={onGoStatement}>
            명세서에서 보기 →
          </button>
        ) : receipt.verdict === 'ok' ? (
          <button className="btn btn-dark" onClick={() => onAdd(receipt, 'added')}>
            명세서에 추가
          </button>
        ) : receipt.verdict === 'unsure' ? (
          <button className="btn btn-dark" onClick={() => onAdd(receipt, 'pending')}>
            원청에 확인 요청
          </button>
        ) : (
          <p className="note">산안비가 아닌 일반 공사비로 처리하세요. 명세서에는 추가할 수 없습니다.</p>
        )}
      </div>
    </div>
  )
}
