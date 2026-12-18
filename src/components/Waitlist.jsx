import { useState } from 'react'
import { waitlist as t } from '../data/content.js'

const STORAGE_KEY = 'safebook-waitlist'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// localStorage가 막혀 있거나 값이 깨져 있어도 빈 배열로 시작한다.
function loadList() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : []
  } catch {
    return []
  }
}

function saveList(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [list, setList] = useState(loadList)
  const [status, setStatus] = useState(null) // null | 'error' | 'done' | 'duplicate' | 'saveError'

  const submit = (e) => {
    e.preventDefault()
    const value = email.trim().toLowerCase()

    if (!EMAIL_RE.test(value)) {
      setStatus('error')
      return
    }
    if (list.includes(value)) {
      setStatus('duplicate')
      return
    }

    const next = [...list, value]
    if (!saveList(next)) {
      setStatus('saveError')
      return
    }
    setList(next)
    setEmail('')
    setStatus('done')
  }

  const isError = status === 'error' || status === 'saveError'

  return (
    <section id="waitlist" className="section container">
      <div className="slip">
        <div className="slip-head">
          <h2 className="section-title">{t.title}</h2>
          <p className="slip-no">
            {t.countLabel}: <strong>{list.length}{t.countUnit}</strong>
          </p>
        </div>
        <p className="section-lead">{t.lead}</p>

        <form className="slip-form" onSubmit={submit} noValidate>
          <label className="field">
            <span className="field-label">{t.label}</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status) setStatus(null)
              }}
              placeholder={t.placeholder}
              autoComplete="email"
              aria-invalid={status === 'error'}
              aria-describedby="waitlist-msg"
            />
          </label>
          <button type="submit" className="btn btn-ink">
            {t.button}
          </button>
          {status === 'done' && (
            <span className="stamp stamp-seal stamp-md slam slip-stamp" aria-hidden="true">
              <span className="stamp-text">{t.stamp}</span>
            </span>
          )}
        </form>

        <p id="waitlist-msg" className={isError ? 'form-msg error' : 'form-msg'} aria-live="polite">
          {status && t[status]}
        </p>
        <p className="slip-note">{t.note}</p>
      </div>
    </section>
  )
}
