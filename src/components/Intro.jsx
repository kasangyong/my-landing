import { useRef } from 'react'
import { receipts, won } from '../data/receipts.js'
import StatusPill from './StatusPill.jsx'

const STATS = [
  {
    value: '2027.04.28',
    desc: '하도급 업체도 산업안전보건관리비 의무 주체가 되는 날 (건설업 기준)',
    source: { label: '법제처 개정문', url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=291447' },
  },
  {
    value: '59.7%',
    desc: '최근 5년 산안비 위반 사업장 가운데 "목적 외 사용"의 비율',
    source: { label: 'YTN 보도 (고용노동부 자료)', url: 'https://www.ytn.co.kr/_ln/0103_202510190351524135' },
  },
  {
    value: '사장님 몫',
    desc: '안전 담당자가 없는 작은 회사에서는 명세서 작성이 결국 대표나 경리의 일이 됩니다. (인터뷰로 확인 중)',
  },
]

const STEPS = [
  { no: '01', title: '수집', body: '현장에서 영수증을 찍습니다.' },
  { no: '02', title: '판정', body: '써도 되는지, 왜 그런지 규정과 함께 알려 줍니다.' },
  { no: '03', title: '작성', body: '판정된 항목이 제출용 명세서로 쌓입니다.' },
  { no: '04', title: '공유', body: '원청은 하청 전체 집행 현황을 한 화면에서 봅니다.' },
]

export default function Intro({ onStart }) {
  const howRef = useRef(null)

  return (
    <>
      <section className="hero container">
        <p className="kicker">하청용 안전예산 장부</p>
        <h1 className="display">
          영수증만 찍으면 끝.
          <br />
          <span className="dim">
            써도 되는 돈인지,{' '}
            <br className="br-desktop" />
            근거까지 알려 드립니다.
          </span>
        </h1>
        <div className="hero-actions">
          <button className="btn btn-dark btn-lg" onClick={onStart}>
            데모 시작하기
          </button>
          <button
            className="btn btn-ghost btn-lg"
            onClick={() => howRef.current?.scrollIntoView({ behavior: 'smooth' })}
          >
            어떻게 동작하나요
          </button>
        </div>
      </section>

      <section className="container">
        <ProductPreview />
      </section>

      <section className="section container">
        <h2 className="section-title">
          법은 바뀌었고,
          <span className="dim"> 하청엔 챙길 사람이 없습니다.</span>
        </h2>
        <div className="stat-row">
          {STATS.map((s) => (
            <div key={s.value} className="stat-col">
              <p className="stat-big">{s.value}</p>
              <p className="stat-desc">{s.desc}</p>
              {s.source && (
                <a className="source" href={s.source.url} target="_blank" rel="noreferrer">
                  출처 · {s.source.label} ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section container" ref={howRef}>
        <h2 className="section-title">
          네 단계면 됩니다.
          <span className="dim"> 엑셀은 이제 그만.</span>
        </h2>
        <ol className="flow">
          {STEPS.map((s) => (
            <li key={s.no} className="flow-step">
              <span className="flow-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2>
            직접 눌러 보세요.
            <span className="dim-dark"> 영수증 하나 고르는 데 10초면 충분합니다.</span>
          </h2>
          <button className="btn btn-light btn-lg" onClick={onStart}>
            데모 시작하기
          </button>
        </div>
      </section>
    </>
  )
}

// 첫 화면에 보여 주는 제품 화면 미리보기. 실제 판정 화면과 같은 데이터를 쓰고, 클릭은 되지 않는다.
function ProductPreview() {
  const list = receipts.slice(0, 4)
  const picked = receipts[1]

  return (
    <div className="preview" aria-hidden="true">
      <div className="preview-bar">
        <span className="preview-title">영수증 판정</span>
        <span className="preview-meta">예시 현장 · 2027년 5월</span>
      </div>
      <div className="preview-body">
        <ul className="preview-list">
          {list.map((r) => (
            <li key={r.id} className={r.id === picked.id ? 'on' : undefined}>
              <span className="pl-item">{r.item}</span>
              <span className="pl-meta">{won(r.amount)}</span>
            </li>
          ))}
        </ul>
        <div className="preview-result">
          <StatusPill verdict={picked.verdict} />
          <p className="pr-item">{picked.item}</p>
          <p className="pr-reason">{picked.reason}</p>
          <p className="pr-basis">{picked.basis}</p>
        </div>
      </div>
    </div>
  )
}
