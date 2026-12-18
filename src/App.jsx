import { useEffect, useState } from 'react'
import Intro from './components/Intro.jsx'
import Judge from './components/Judge.jsx'
import Statement from './components/Statement.jsx'
import Dashboard from './components/Dashboard.jsx'
import Logo from './components/Logo.jsx'

const TABS = [
  { id: 'intro', label: '소개' },
  { id: 'judge', label: '영수증 판정' },
  { id: 'statement', label: '사용명세서' },
  { id: 'dashboard', label: '원청 대시보드' },
]

export default function App() {
  const [tab, setTab] = useState('intro')
  // 명세서에 담긴 항목: { ...receipt, status: 'added' | 'pending' }
  const [entries, setEntries] = useState([])
  // 탭을 바꾼 뒤 스크롤할 요소 id (헤더의 "자주 묻는 질문" 링크용)
  const [scrollTo, setScrollTo] = useState(null)

  useEffect(() => {
    if (!scrollTo) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(scrollTo)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    setScrollTo(null)
  }, [scrollTo, tab])

  const go = (id) => {
    setTab(id)
    window.scrollTo({ top: 0 })
  }

  const goFaq = () => {
    setTab('intro')
    setScrollTo('faq')
  }

  const addEntry = (receipt, status) => {
    setEntries((prev) =>
      prev.some((e) => e.id === receipt.id) ? prev : [...prev, { ...receipt, status }],
    )
  }

  const removeEntry = (id) => setEntries((prev) => prev.filter((e) => e.id !== id))

  return (
    <div className="app">
      {/* 도장 잉크 번짐 효과용 SVG 필터 */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" />
        </filter>
      </svg>

      <div className="announce">
        <span className="announce-tag">시제품</span>
        화면 속 영수증, 판정, 회사 이름은 모두 예시예요. 실제 법적 판단이 아니에요.
      </div>

      <header className="nav">
        <div className="nav-inner">
          <div className="nav-top">
            <button className="brand" onClick={() => go('intro')}>
              <Logo />
              세이프북
            </button>
            <button className="nav-link" onClick={goFaq}>
              자주 묻는 질문
            </button>
          </div>
          <nav className="tabs" aria-label="화면 이동">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={tab === t.id ? 'tab active' : 'tab'}
                aria-current={tab === t.id ? 'page' : undefined}
                onClick={() => go(t.id)}
              >
                {t.label}
                {t.id === 'statement' && entries.length > 0 && <span className="count">{entries.length}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="page">
        {tab === 'intro' && <Intro onStart={() => go('judge')} />}
        {tab === 'judge' && <Judge entries={entries} onAdd={addEntry} onGoStatement={() => go('statement')} />}
        {tab === 'statement' && (
          <Statement entries={entries} onRemove={removeEntry} onGoJudge={() => go('judge')} />
        )}
        {tab === 'dashboard' && <Dashboard entries={entries} />}
      </main>
    </div>
  )
}
