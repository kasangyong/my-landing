// 프로토타입용 예시 데이터. 실제 판정 기준이 아니며, 거래처 이름은 모두 가상이다.
// 근거 문구는 고시의 항목 이름 수준으로만 적고, 조문 번호는 넣지 않는다 (원문 확인 전).

export const BASIS = '건설업 산업안전보건관리비 계상 및 사용기준(고시)'

// label: 설명용 문구, stamp: 도장에 찍히는 글자
export const VERDICT = {
  ok: { label: '사용 가능', stamp: '적합', tone: 'ok' },
  no: { label: '사용 불가', stamp: '부적합', tone: 'no' },
  unsure: { label: '확인 필요', stamp: '확인요', tone: 'unsure' },
}

export const receipts = [
  {
    id: 'r1',
    vendor: '튼튼안전상사(가상)',
    item: '안전모 20개 (현장 근로자 지급용)',
    amount: 360000,
    date: '2027-05-03',
    verdict: 'ok',
    category: '보호구',
    reason: '근로자에게 나눠 주는 보호구라 산안비로 쓸 수 있어요.',
    basis: `${BASIS} – '보호구' 항목 (예시)`,
  },
  {
    id: 'r2',
    vendor: '뚝딱공구(가상)',
    item: '충전식 전동드릴 2대',
    amount: 420000,
    date: '2027-05-04',
    verdict: 'no',
    category: '공사용 공구',
    reason: '드릴은 작업용 공구라 안전 목적 지출로 보기 어려워요. 일반 공사비로 넣어 주세요.',
    basis: `${BASIS} – 사용 범위 (예시). 과거 적발 사례: 공구 구매`,
  },
  {
    id: 'r3',
    vendor: '반짝기념품(가상)',
    item: '착공식 내빈용 안전모 30개 (로고 인쇄)',
    amount: 540000,
    date: '2027-05-06',
    verdict: 'no',
    category: '행사·기념품',
    reason: '손님에게 주는 기념품이라 근로자 보호와는 관계가 없어요. 실제로 자주 적발되는 사례예요.',
    basis: `${BASIS} – 사용 범위 (예시). 과거 적발 사례: 내빈용 안전모·기념품`,
  },
  {
    id: 'r4',
    vendor: '든든가설(가상)',
    item: '안전난간 설치 자재 (2층 개구부)',
    amount: 1250000,
    date: '2027-05-08',
    verdict: 'ok',
    category: '안전시설비',
    reason: '개구부 추락을 막는 안전시설 자재라 산안비로 쓸 수 있어요.',
    basis: `${BASIS} – '안전시설비' 항목 (예시)`,
  },
  {
    id: 'r5',
    vendor: '지켜봄렌탈(가상)',
    item: '현장 이동식 CCTV 1개월 임대',
    amount: 300000,
    date: '2027-05-10',
    verdict: 'unsure',
    category: '스마트 안전장비',
    reason: '스마트 안전장비는 한도 안에서만 인정돼요. 이 CCTV가 안전 감시용인지 도난 방지용인지, 이번 현장 한도가 남았는지 원청과 확인해 보세요.',
    basis: `${BASIS} – 스마트 안전시설·장비 구매·임대 (예시)`,
  },
  {
    id: 'r6',
    vendor: '바른안전교육(가상)',
    item: '신규 근로자 안전교육 외부강사비',
    amount: 450000,
    date: '2027-05-12',
    verdict: 'ok',
    category: '안전보건교육비',
    reason: '근로자 대상 안전교육 비용이라 산안비로 쓸 수 있어요.',
    basis: `${BASIS} – '안전보건교육비' 항목 (예시)`,
  },
  {
    id: 'r7',
    vendor: '얼음골마트(가상)',
    item: '폭염 대비 생수·이온음료',
    amount: 180000,
    date: '2027-05-14',
    verdict: 'unsure',
    category: '건강장해 예방',
    reason: '폭염 대비라면 건강장해 예방으로 볼 수 있지만, 일반 간식과 구분이 애매해요. 원청에 한 번 물어보는 게 안전해요.',
    basis: `${BASIS} – 근로자 건강장해 예방 (예시)`,
  },
]

export const won = (n) => `${n.toLocaleString('ko-KR')}원`
