// 인감 도장 모양 로고
export default function Logo() {
  return (
    <svg className="logo" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <rect x="1.5" y="1.5" width="23" height="23" rx="3" fill="none" stroke="var(--seal)" strokeWidth="2.2" />
      <text
        x="13"
        y="17"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fill="var(--seal)"
        fontFamily="'Nanum Myeongjo', serif"
      >
        장부
      </text>
    </svg>
  )
}
