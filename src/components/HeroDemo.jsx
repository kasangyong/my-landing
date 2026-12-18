import { useEffect, useRef, useState } from 'react'
import { receipts, VERDICT, won } from '../data/receipts.js'

// 첫 화면 자동 재생 데모: 영수증이 들어오고 → 스캔 → 판정 배지 → 결과 시트.
// 세 장을 번갈아 보여 주고, 아래 버튼으로 직접 고를 수도 있다.
const DEMO_IDS = ['r1', 'r3', 'r5']
const SCAN_MS = 1500
const RESULT_MS = 3200

const SHORT = {
  r1: '근로자에게 나눠 주는 보호구예요.',
  r3: '손님에게 주는 기념품이라 안 돼요.',
  r5: '한도가 남았는지 원청 확인이 필요해요.',
}

const CHIP = {
  r1: '근로자용 안전모',
  r3: '손님용 안전모',
  r5: 'CCTV 임대',
}

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 숫자가 목표값까지 올라가는 효과
function useCountUp(target, ms = 700) {
  const [value, setValue] = useState(target)
  const from = useRef(target)

  useEffect(() => {
    if (reduceMotion()) {
      setValue(target)
      from.current = target
      return
    }
    const start = performance.now()
    const begin = from.current
    let raf = 0
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(begin + (target - begin) * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
      else from.current = target
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])

  return value
}

export default function HeroDemo() {
  const demo = DEMO_IDS.map((id) => receipts.find((r) => r.id === id))
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState(reduceMotion() ? 'result' : 'scan') // scan | result
  const [run, setRun] = useState(0) // 같은 영수증을 다시 눌러도 처음부터 재생
  // 한 번 판정된 적합 영수증만 합계에 더한다 (반복 재생해도 늘어나지 않게)
  const [counted, setCounted] = useState([])
  const total = counted.reduce((sum, id) => sum + receipts.find((x) => x.id === id).amount, 0)
  const shown = useCountUp(total)

  const r = demo[idx]
  const v = VERDICT[r.verdict]

  useEffect(() => {
    if (reduceMotion()) return
    setPhase('scan')
    const toResult = setTimeout(() => {
      setPhase('result')
      if (r.verdict === 'ok') setCounted((c) => (c.includes(r.id) ? c : [...c, r.id]))
    }, SCAN_MS)
    const toNext = setTimeout(() => setIdx((i) => (i + 1) % demo.length), SCAN_MS + RESULT_MS)
    return () => {
      clearTimeout(toResult)
      clearTimeout(toNext)
    }
    // idx나 run이 바뀔 때만 다시 재생한다
  }, [idx, run])

  const pick = (i) => {
    setIdx(i)
    setRun((n) => n + 1)
  }

  return (
    <div className="demo">
      <div className="phone" aria-hidden="true">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="app-bar">
            <span className="app-title">5월 산안비 장부</span>
            <span className="app-total">
              <small>명세서 합계</small>
              {won(shown)}
            </span>
          </div>

          <div className={`viewfinder phase-${phase}`}>
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />

            <div key={`${r.id}-${run}`} className="paper">
              <p className="paper-vendor">{r.vendor}</p>
              <p className="paper-meta">{r.date} 14:2{idx}</p>
              <div className="paper-rule" />
              <div className="paper-line">
                <span>{r.item}</span>
              </div>
              <div className="paper-line muted">
                <span>부가세 포함</span>
              </div>
              <div className="paper-rule" />
              <div className="paper-line paper-sum">
                <span>합계</span>
                <span>{won(r.amount)}</span>
              </div>
              <div className="paper-barcode" />
              {phase === 'result' && (
                <span className={`badge-pop stamp stamp-${v.tone} stamp-md`}>
                  <span className="stamp-text">{v.stamp}</span>
                </span>
              )}
            </div>

            {phase === 'scan' && <div className="scanline" />}
          </div>

          <div className={`sheet${phase === 'result' ? ' up' : ''}`}>
            <p className={`sheet-verdict text-${v.tone}`}>
              {v.stamp} · {v.label}
            </p>
            <p className="sheet-reason">{SHORT[r.id]}</p>
            <p className="sheet-action">
              {r.verdict === 'ok' ? `명세서에 ${won(r.amount)} 추가됨` : r.verdict === 'unsure' ? '원청에 확인 요청' : '일반 공사비로 처리'}
            </p>
          </div>

          {phase === 'scan' && <p className="scan-label">영수증 읽는 중… (예시)</p>}
        </div>
      </div>

      <div className="demo-controls">
        <p className="demo-hint">눌러서 직접 판정해 보세요</p>
        <div className="chips" role="group" aria-label="예시 영수증 고르기">
          {demo.map((d, i) => (
            <button
              key={d.id}
              className={i === idx ? 'chip on' : 'chip'}
              aria-pressed={i === idx}
              onClick={() => pick(i)}
            >
              {CHIP[d.id]}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {phase === 'result' ? `${r.item}: ${v.stamp}, ${v.label}. ${SHORT[r.id]}` : ''}
        </p>
      </div>
    </div>
  )
}
