import { useEffect, useRef, useState } from 'react'
import { receipts, VERDICT } from '../data/receipts.js'
import Receipt from './Receipt.jsx'
import Stamp from './Stamp.jsx'

const STAMP_DELAY = 450 // 영수증이 판정대에 놓이고 도장이 찍히기까지(ms)

export default function Judge({ entries, onAdd, onGoStatement }) {
  const [deskId, setDeskId] = useState(null)
  const [phase, setPhase] = useState('empty') // empty | placed | stamped
  const [dragOver, setDragOver] = useState(false)
  const timer = useRef(null)
  const deskRef = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const onDesk = receipts.find((r) => r.id === deskId)
  const statusOf = (id) => entries.find((e) => e.id === id)?.status

  // 영수증을 판정대에 올린다. 끌어다 놓기와 클릭·키보드 모두 여기로 온다.
  const place = (id) => {
    clearTimeout(timer.current)
    setDeskId(id)
    setPhase('placed')
    timer.current = setTimeout(() => setPhase('stamped'), STAMP_DELAY)
    if (window.matchMedia('(max-width: 760px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      deskRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const id = e.dataTransfer.getData('text/plain')
    if (receipts.some((r) => r.id === id)) place(id)
  }

  return (
    <div className="container">
      <header className="page-head">
        <h1 className="page-title">영수증 판정</h1>
        <p className="page-sub">영수증을 판정대로 끌어다 놓거나, 눌러서 올려 보세요.</p>
      </header>

      <div className="judge">
        <section aria-label="판정할 영수증">
          <p className="label">영수증 {receipts.length}장</p>
          <ul className="pile">
            {receipts.map((r, i) => {
              const status = statusOf(r.id)
              return (
                <li key={r.id} style={{ '--tilt': `${(i % 3) - 1}deg` }}>
                  <div
                    role="button"
                    tabIndex={0}
                    draggable
                    className={r.id === deskId ? 'pile-card on-desk' : 'pile-card'}
                    aria-label={`${r.item} 판정대에 올리기${status ? (status === 'added' ? ' (명세서에 올림)' : ' (확인 요청함)') : ''}`}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', r.id)
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                    onClick={() => place(r.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        place(r.id)
                      }
                    }}
                  >
                    <Receipt receipt={r} size="sm">
                      {status ? <Stamp verdict={status === 'added' ? 'ok' : 'unsure'} size="sm" /> : null}
                    </Receipt>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section
          ref={deskRef}
          className={`desk${dragOver ? ' drag-over' : ''}`}
          aria-label="판정대"
          onDragOver={(e) => {
            e.preventDefault()
            e.dataTransfer.dropEffect = 'move'
            if (!dragOver) setDragOver(true)
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false)
          }}
          onDrop={onDrop}
        >
          <p className="label">판정대</p>

          {!onDesk && (
            <div className="desk-empty">
              <p className="desk-empty-title">여기에 영수증을 올려 주세요</p>
              <p>끌어다 놓으면 도장이 찍혀요.</p>
            </div>
          )}

          <p className="sr-only" role="status" aria-live="polite">
            {onDesk && phase === 'stamped'
              ? `${onDesk.item}: ${VERDICT[onDesk.verdict].stamp}, ${VERDICT[onDesk.verdict].label}`
              : ''}
          </p>

          {onDesk && (
            <div className="desk-body">
              <div key={onDesk.id} className={phase === 'stamped' ? 'desk-paper thud' : 'desk-paper'}>
                <Receipt receipt={onDesk} size="lg">
                  {phase === 'stamped' && <Stamp verdict={onDesk.verdict} size="lg" slam />}
                </Receipt>
              </div>

              {phase === 'placed' && <p className="desk-wait">규정을 대조하는 중이에요 (예시)</p>}

              {phase === 'stamped' && (
                <Memo receipt={onDesk} status={statusOf(onDesk.id)} onAdd={onAdd} onGoStatement={onGoStatement} />
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function Memo({ receipt, status, onAdd, onGoStatement }) {
  const v = VERDICT[receipt.verdict]

  return (
    <div className="memo">
      <p className={`memo-verdict text-${v.tone}`}>
        {v.stamp} · {v.label}
      </p>
      <dl className="memo-facts">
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

      <div className="memo-actions">
        {status ? (
          <button className="btn btn-line" onClick={onGoStatement}>
            {status === 'added' ? '명세서에서 보기' : '확인 요청 보기'}
          </button>
        ) : receipt.verdict === 'ok' ? (
          <button className="btn btn-ink" onClick={() => onAdd(receipt, 'added')}>
            명세서에 올리기
          </button>
        ) : receipt.verdict === 'unsure' ? (
          <button className="btn btn-ink" onClick={() => onAdd(receipt, 'pending')}>
            원청에 확인 요청
          </button>
        ) : (
          <p className="note">산안비로는 처리할 수 없어서 명세서에 넣지 않아요. 일반 공사비로 넣어 주세요.</p>
        )}
      </div>
    </div>
  )
}
