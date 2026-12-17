import { useMemo } from 'react'

/** Nieve cayendo con CSS puro (ligera para el iPhone). */
export function Snow({ count = 40 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        duration: 7 + Math.random() * 9,
        delay: -Math.random() * 16,
        drift: (Math.random() - 0.5) * 60,
        opacity: 0.4 + Math.random() * 0.6,
      })),
    [count],
  )
  return (
    <div className="snow" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.id}
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function Lights() {
  const colors = ['#ff4d4d', '#ffd93d', '#4dd2ff', '#6bff7a', '#ff7af0']
  return (
    <div className="lights" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          style={{ background: colors[i % colors.length], color: colors[i % colors.length], animationDelay: `${(i % 3) * 0.5}s` }}
        />
      ))}
    </div>
  )
}

export function Confetti({ count = 80 }: { count?: number }) {
  const pieces = useMemo(() => {
    const colors = ['#f6c945', '#d42426', '#2ecc71', '#4dd2ff', '#ffffff', '#ff7af0']
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: colors[i % colors.length],
      delay: Math.random() * 0.8,
      duration: 2.2 + Math.random() * 2,
      rotate: Math.random() * 360,
      w: 6 + Math.random() * 6,
    }))
  }, [count])
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.w,
            height: p.w * 1.6,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
