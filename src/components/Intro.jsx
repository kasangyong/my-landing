const PROBLEMS = [
  {
    title: '하청도 의무가 생깁니다',
    body: '2026년 산업안전보건법 개정으로 하도급 업체도 안전예산(산안비) 관련 의무 주체가 됩니다. 건설은 2027년 4월 28일부터 적용됩니다.',
    source: { label: '법제처 개정문 (법률 제22122호)', url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=291447' },
  },
  {
    title: '규칙이 헷갈립니다',
    body: '안전모는 되는데 공구는 안 되고, 행사용 안전모는 또 안 됩니다. 최근 5년 위반 사업장의 59.7%가 "목적 외 사용"이었습니다.',
    source: { label: 'YTN 보도 (고용노동부 자료)', url: 'https://www.ytn.co.kr/_ln/0103_202510190351524135' },
  },
  {
    title: '챙길 사람이 없습니다',
    body: '작은 회사에는 안전 담당자가 없습니다. 영수증을 모아 엑셀로 명세서를 만드는 일은 결국 사장님이나 경리 몫입니다.',
  },
]

const STEPS = [
  { icon: '📷', title: '영수증 촬영', body: '현장에서 영수증을 찍습니다.' },
  { icon: '⚖️', title: '판정 + 근거', body: '써도 되는지, 왜 그런지 규정과 함께 알려 줍니다.' },
  { icon: '📄', title: '명세서 자동 작성', body: '판정된 항목이 제출용 서류로 쌓입니다.' },
  { icon: '📊', title: '원청과 공유', body: '원청은 하청 전체 집행 현황을 한 화면에서 봅니다.' },
]

export default function Intro({ onStart }) {
  return (
    <div className="intro">
      <section className="hero">
        <p className="eyebrow">하청용 안전예산 장부</p>
        <h1>
          영수증만 찍으면
          <br />
          "써도 되는 돈인지" 알려 줍니다
        </h1>
        <p className="lead">판정 근거까지 보여 주고, 사용명세서는 자동으로 만들어 드려요.</p>
        <button className="primary" onClick={onStart}>
          데모 보기 →
        </button>
      </section>

      <section>
        <h2>왜 필요한가요</h2>
        <div className="cards three">
          {PROBLEMS.map((p) => (
            <article key={p.title} className="card">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              {p.source && (
                <p className="source">
                  출처:{' '}
                  <a href={p.source.url} target="_blank" rel="noreferrer">
                    {p.source.label}
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>어떻게 동작하나요</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title} className="card">
              <span className="step-icon" aria-hidden="true">
                {s.icon}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
