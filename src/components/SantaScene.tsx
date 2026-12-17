import { useEffect, useState } from 'react'
import type { SantaLine } from '../data'
import { Santa } from './Santa'
import { Confetti } from './Snow'

interface Props {
  lines: SantaLine[]
  side: 'left' | 'right'
  onFinish: () => void
}

function useTypewriter(text: string, speed = 32) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    setCount(0)
    const chars = Array.from(text)
    let i = 0
    const id = window.setInterval(() => {
      i++
      setCount(i)
      if (i >= chars.length) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [text, speed])
  const chars = Array.from(text)
  return {
    shown: chars.slice(0, count).join(''),
    done: count >= chars.length,
    skip: () => setCount(chars.length),
  }
}

/** Papá Noel entra por un lado de la pantalla y suelta sus frases en un bocadillo. */
export function SantaScene({ lines, side, onFinish }: Props) {
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const line = lines[index]
  const { shown, done, skip } = useTypewriter(line.text, line.big ? 70 : 32)
  const isLast = index === lines.length - 1

  const handleTap = () => {
    if (leaving) return
    if (!done) return skip()
    if (!isLast) return setIndex((i) => i + 1)
    setLeaving(true)
    window.setTimeout(onFinish, 450)
  }

  return (
    <div className={`santa-overlay ${leaving ? 'leaving' : ''}`} onClick={handleTap}>
      {line.big && <Confetti />}
      <div className={`santa-stage side-${side}`}>
        <div className={`bubble ${line.big ? 'bubble-big' : ''} tail-${side}`} key={index}>
          <p>
            {shown}
            {!done && <span className="caret">▍</span>}
          </p>
          <small className="bubble-hint" style={{ opacity: done ? 1 : 0 }}>
            {isLast ? 'toca para cerrar' : 'toca para seguir'} ▸
          </small>
        </div>
        <div className={`santa-wrap enter-${side} ${leaving ? `exit-${side}` : ''}`}>
          <div className={`santa-inner pose-${line.pose}`}>
            {line.pose === 'ring' && <div className="ring-icon">📞</div>}
            <Santa pose={line.pose} talking={!done} />
          </div>
        </div>
      </div>
    </div>
  )
}
