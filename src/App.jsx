import { useState } from 'react'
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

  const go = (id) => {
    setTab(id)
    window.scrollTo({ top: 0 })
  }

  const addEntry = (receipt, status) => {
    setEntries((prev) =>
      prev.some((e) => e.id === receipt.id) ? prev : [...prev, { ...receipt, status }],
    )
  }

  const removeEntry = (id) => setEntries((prev) => prev.filter((e) => e.id !== id))

  return (
    <div className="app">
      <div className="announce">
        <span className="announce-tag">Prototype</span>
        판정과 회사 정보는 모두 예시 데이터입니다. 실제 법적 판단이 아닙니다.
      </div>

      <header className="nav">
        <div className="nav-inner">
          <button className="brand" onClick={() => go('intro')}>
            <Logo />
            세이프북
          </button>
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
          {tab === 'intro' && (
            <button className="btn btn-dark nav-cta" onClick={() => go('judge')}>
              데모 시작
            </button>
          )}
        </div>
      </header>

      <main className={tab === 'intro' ? 'page page-intro' : 'page'}>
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
