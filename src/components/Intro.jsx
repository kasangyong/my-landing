import { useEffect } from 'react'
import { faq } from '../data/content.js'
import HeroDemo from './HeroDemo.jsx'
import Waitlist from './Waitlist.jsx'

const WHY = [
  {
    value: '2027. 4. 28.',
    desc: '산업안전보건법 개정으로 하도급 업체도 산안비 관련 의무를 지기 시작하는 날이에요. 건설업 기준이고, 다른 업종은 같은 해 10월부터예요.',
    source: { label: '법제처 개정문', url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=291447' },
  },
  {
    value: '59.7%',
    desc: '최근 5년 동안 산안비 규정을 어긴 사업장 중 "목적 외 사용"이 차지한 비율이에요. 담당자가 있는 원청도 자주 헷갈린다는 뜻이죠.',
    source: { label: 'YTN 보도 (고용노동부 자료)', url: 'https://www.ytn.co.kr/_ln/0103_202510190351524135' },
  },
  {
    value: '사장님 몫',
    desc: '작은 회사는 안전 담당자를 따로 두기 어려워요. 결국 대표나 경리가 영수증 봉투를 뒤져 엑셀을 채우게 돼요. (인터뷰로 확인하고 있어요)',
  },
]

const STEPS = [
  { no: '1', title: '찍기', body: '현장에서 받은 영수증을 찍어요.' },
  { no: '2', title: '확인', body: '산안비로 써도 되는지 근거와 함께 도장으로 알려 줘요. 애매하면 원청에 물어볼 수 있어요.' },
  { no: '3', title: '정리', body: '확정된 항목은 사용명세서에 자동으로 들어가요.' },
  { no: '4', title: '공유', body: '원청은 하청별 집행 현황을 한 화면에서 봐요.' },
]

// 스크롤해서 화면에 들어온 섹션을 아래에서 위로 떠오르게 한다
function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll('main .section')]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}

export default function Intro({ onStart }) {
  useReveal()

  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="doc-label">하청 업체용 산안비 장부</p>
          <h1 className="display">
            산안비 영수증,
            <br />
            찍으면 바로 판정
          </h1>
          <p className="lead">
            이 영수증을 산안비로 처리해도 되는지 근거 규정과 함께 도장으로 알려 줘요. 확정된 항목은 사용명세서로 바로
            정리돼요.
          </p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="#waitlist">
              대기자 등록하기
            </a>
            <button className="btn btn-line btn-lg" onClick={onStart}>
              데모 열기
            </button>
          </div>
        </div>

        <HeroDemo />
      </section>

      <section className="section container">
        <h2 className="section-title">공구는 안 되고 안전모는 된다는데, 손님용 안전모는요?</h2>
        <p className="section-lead">
          산안비로 살 수 있는 건 고시에 정해져 있지만, 실제 영수증을 보면 애매한 게 많아요. 같은 안전모라도 근로자에게
          나눠 주면 되고, 착공식 손님에게 주면 안 돼요. 세이프북은 영수증마다 이런 판단과 근거를 같이 남겨요.
        </p>
      </section>

      <section className="section container">
        <h2 className="section-title">2027년 4월부터는 하청도 직접 챙겨야 해요</h2>
        <table className="ledger why">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">내용</th>
            </tr>
          </thead>
          <tbody>
            {WHY.map((w) => (
              <tr key={w.value}>
                <th scope="row" className="why-value">
                  {w.value}
                </th>
                <td>
                  <p>{w.desc}</p>
                  {w.source && (
                    <a className="source" href={w.source.url} target="_blank" rel="noreferrer">
                      출처: {w.source.label} ↗
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section container">
        <h2 className="section-title">쓰는 방법</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <span className="step-no" aria-hidden="true">
                {s.no}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="faq" className="section container">
        <h2 className="section-title">자주 묻는 질문</h2>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>
                <span className="qa-mark" aria-hidden="true">
                  문
                </span>
                {f.q}
              </summary>
              <p>
                <span className="qa-mark" aria-hidden="true">
                  답
                </span>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <Waitlist />

      <footer className="foot">
        <div className="container foot-inner">
          <p className="foot-title">예시 영수증 7건으로 직접 판정해 보세요.</p>
          <button className="btn btn-paper btn-lg" onClick={onStart}>
            데모 열기
          </button>
        </div>
      </footer>
    </>
  )
}
