// 원청 대시보드용 예시 하청 데이터. 회사 이름은 모두 가상이다.

export const subcontractors = [
  { id: 's1', name: '가온전기', trade: '전기', budget: 8000000, spent: 5200000, flagged: 0, pending: 1 },
  { id: 's2', name: '한빛설비', trade: '기계설비', budget: 12000000, spent: 11300000, flagged: 2, pending: 0 },
  { id: 's3', name: '누리도장', trade: '도장', budget: 3000000, spent: 400000, flagged: 0, pending: 0 },
  { id: 's4', name: '단단철근', trade: '철근콘크리트', budget: 15000000, spent: 9800000, flagged: 1, pending: 3 },
]

export const alerts = [
  { id: 'a1', tone: 'no', company: '한빛설비', text: '공구를 산 영수증 2건이 산안비로 올라왔어요.' },
  { id: 'a2', tone: 'no', company: '단단철근', text: '행사용 물품으로 보이는 지출이 1건 있어요.' },
  { id: 'a3', tone: 'unsure', company: '누리도장', text: '공정에 비해 집행률이 13%로 낮아요. 빠진 안전시설이 없는지 봐 주세요.' },
]
