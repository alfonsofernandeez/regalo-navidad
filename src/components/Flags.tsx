function starPoints(cx: number, cy: number, r: number, rot = -90) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.4
    const a = ((rot + i * 36) * Math.PI) / 180
    pts.push(`${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

const common = { className: 'flag', preserveAspectRatio: 'xMidYMid slice' } as const

export function FlagUSA() {
  const stripes = Array.from({ length: 13 }, (_, i) => (
    <rect key={i} y={(i * 100) / 13} width="190" height={100 / 13 + 0.2} fill={i % 2 ? '#fff' : '#b22234'} />
  ))
  const stars = []
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 6; c++)
      stars.push(<polygon key={`${r}-${c}`} points={starPoints(7 + c * 12.5, 6 + r * 10.5, 3)} fill="#fff" />)
  return (
    <svg viewBox="0 0 190 100" {...common}>
      {stripes}
      <rect width="76" height="53.85" fill="#3c3b6e" />
      {stars}
    </svg>
  )
}

export function FlagChina() {
  return (
    <svg viewBox="0 0 150 100" {...common}>
      <rect width="150" height="100" fill="#de2910" />
      <polygon points={starPoints(25, 25, 15)} fill="#ffde00" />
      <polygon points={starPoints(50, 10, 5, -60)} fill="#ffde00" />
      <polygon points={starPoints(60, 20, 5, -40)} fill="#ffde00" />
      <polygon points={starPoints(60, 35, 5, -90)} fill="#ffde00" />
      <polygon points={starPoints(50, 45, 5, -70)} fill="#ffde00" />
    </svg>
  )
}

export function FlagIsrael() {
  return (
    <svg viewBox="0 0 150 100" {...common}>
      <rect width="150" height="100" fill="#fff" />
      <rect y="10" width="150" height="14" fill="#0038b8" />
      <rect y="76" width="150" height="14" fill="#0038b8" />
      <g fill="none" stroke="#0038b8" strokeWidth="4.5" strokeLinejoin="round">
        <polygon points="75,29 92,58 58,58" />
        <polygon points="75,71 92,42 58,42" />
      </g>
    </svg>
  )
}

export function FlagPortugal() {
  return (
    <svg viewBox="0 0 150 100" {...common}>
      <rect width="150" height="100" fill="#da291c" />
      <rect width="60" height="100" fill="#046a38" />
      <circle cx="60" cy="50" r="22" fill="none" stroke="#ffe900" strokeWidth="5" />
      <path d="M48 36 H72 V54 Q72 66 60 68 Q48 66 48 54 Z" fill="#fff" stroke="#da291c" strokeWidth="3" />
      <g fill="#0b3d91">
        <rect x="57" y="42" width="6" height="7" />
        <rect x="57" y="53" width="6" height="7" />
        <rect x="51" y="47.5" width="6" height="7" />
        <rect x="63" y="47.5" width="6" height="7" />
      </g>
    </svg>
  )
}

export const FLAGS: Record<string, () => React.JSX.Element> = {
  usa: FlagUSA,
  china: FlagChina,
  israel: FlagIsrael,
  portugal: FlagPortugal,
}
