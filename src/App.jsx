import { useState } from 'react'
import Intro from './components/Intro.jsx'
import Judge from './components/Judge.jsx'
import Statement from './components/Statement.jsx'
import Dashboard from './components/Dashboard.jsx'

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

  const addEntry = (receipt, status) => {
    setEntries((prev) =>
      prev.some((e) => e.id === receipt.id) ? prev : [...prev, { ...receipt, status }],
    )
  }

  const removeEntry = (id) => setEntries((prev) => prev.filter((e) => e.id !== id))

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setTab('intro')}>
          세이프북
        </button>
        <nav className="tabs" aria-label="화면 이동">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? 'tab active' : 'tab'}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              {t.id === 'statement' && entries.length > 0 && (
                <span className="badge">{entries.length}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <div className="notice">프로토타입입니다. 모든 판정과 회사 정보는 예시 데이터이며 실제 법적 판단이 아닙니다.</div>

      <main className="content">
        {tab === 'intro' && <Intro onStart={() => setTab('judge')} />}
        {tab === 'judge' && (
          <Judge entries={entries} onAdd={addEntry} onGoStatement={() => setTab('statement')} />
        )}
        {tab === 'statement' && (
          <Statement entries={entries} onRemove={removeEntry} onGoJudge={() => setTab('judge')} />
        )}
        {tab === 'dashboard' && <Dashboard entries={entries} />}
      </main>
    </div>
  )
}
