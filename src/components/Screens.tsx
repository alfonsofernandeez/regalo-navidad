import { useState, type ReactNode } from 'react'
import { DESTINATIONS, FINAL_INFO, FINAL_WHEN, GIFTS, type Destination } from '../data'
import { FLAGS } from './Flags'
import { Lights } from './Snow'
import { SantaScene } from './SantaScene'

export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <main className="screen landing" onClick={onStart}>
      <Lights />
      <div className="landing-content">
        <p className="kicker">🎄 Navidad 2026 🎄</p>
        <h1 className="xmas-title">¡Feliz Navidad!</h1>
        <div className="gift-bounce" aria-hidden>
          🎁
        </div>
        <p className="landing-text">
          Papá Noel ha dejado algo para ti…
          <br />
          pero antes tendrás que <strong>adivinarlo</strong>.
        </p>
      </div>
      <p className="tap-hint">✨ Toca para continuar ✨</p>
    </main>
  )
}

interface QuizLayoutProps {
  step: number
  total: number
  question: string
  children: ReactNode
  footer?: ReactNode
}

function QuizLayout({ step, total, question, children, footer }: QuizLayoutProps) {
  return (
    <main className="screen quiz">
      <header className="quiz-header">
        <div className="progress">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i < step ? 'on' : ''} />
          ))}
        </div>
        <p className="kicker">Pregunta {step} de {total}</p>
        <h2 className="question">{question}</h2>
      </header>
      <div className="grid">{children}</div>
      <div className="quiz-footer">{footer}</div>
    </main>
  )
}

export function GiftQuestion({ onCorrect }: { onCorrect: () => void }) {
  const [tried, setTried] = useState<string[]>([])
  const [shake, setShake] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [won, setWon] = useState<string | null>(null)
  const [santa, setSanta] = useState<(typeof GIFTS)[number] | null>(null)

  const pick = (id: string) => {
    if (won) return
    const g = GIFTS.find((x) => x.id === id)!
    if (g.correct) {
      setWon(id)
      setToast('¡Correcto! ✈️ Pero… ¿a dónde?')
      window.setTimeout(onCorrect, 1300)
      return
    }
    setTried((t) => (t.includes(id) ? t : [...t, id]))
    setShake(id)
    window.setTimeout(() => setShake(null), 500)
    window.setTimeout(() => setSanta(g), 350)
  }

  return (
    <QuizLayout
      step={1}
      total={2}
      question="¿Cuál es el regalo?"
      footer={toast && <div className={`toast ${won ? 'toast-ok' : ''}`} key={toast}>{toast}</div>}
    >
      {GIFTS.map((g) => (
        <div className="card-slot" key={g.id}>
        <button
          className={[
            'card',
            g.theme,
            tried.includes(g.id) ? 'tried' : '',
            shake === g.id ? 'shake' : '',
            won === g.id ? 'winner' : '',
          ].join(' ')}
          onClick={() => pick(g.id)}
        >
          <span className="card-art" aria-hidden>
            <span className="card-emoji">{g.emoji}</span>
          </span>
          <span className="card-label">{g.label}</span>
        </button>
        </div>
      ))}
      {santa && (
        <SantaScene
          key={santa.id}
          lines={[{ pose: 'talk', text: santa.nope ?? '¡Nop!' }]}
          side={santa.side}
          onFinish={() => setSanta(null)}
        />
      )}
    </QuizLayout>
  )
}

export function DestinationQuestion({ onDone }: { onDone: () => void }) {
  const [active, setActive] = useState<Destination | null>(null)
  const [tried, setTried] = useState<string[]>([])

  const close = () => {
    if (!active) return
    if (active.correct) return onDone()
    setTried((t) => (t.includes(active.id) ? t : [...t, active.id]))
    setActive(null)
  }

  return (
    <QuizLayout step={2} total={2} question="¿Cuál es el destino?">
      {DESTINATIONS.map((d) => {
        const Flag = FLAGS[d.id]
        return (
          <div className="card-slot" key={d.id}>
          <button
            className={['card', 'card-flag', d.theme, tried.includes(d.id) ? 'tried' : ''].join(' ')}
            onClick={() => setActive(d)}
          >
            <Flag />
            <span className="card-label">{d.label}</span>
          </button>
          </div>
        )
      })}
      {active && <SantaScene key={active.id} lines={active.lines} side={active.side} onFinish={close} />}
    </QuizLayout>
  )
}

export function Final({ onRestart }: { onRestart: () => void }) {
  return (
    <main className="screen final">
      <div className="final-hero">
        <p className="kicker">🎄 Tu regalo de Navidad 🎄</p>
        <h1 className="xmas-title">Islas Azores</h1>
        <p className="final-sub">🌋 Isla de Flores · Portugal 🌊</p>
      </div>
      <ul className="info-list">
        {FINAL_INFO.map((item, i) => (
          <li key={item.title} className="info-card" style={{ animationDelay: `${0.15 + i * 0.15}s` }}>
            <span className="info-icon">{item.icon}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <section className="when-card" style={{ animationDelay: `${0.15 + FINAL_INFO.length * 0.15}s` }}>
        <div className="when-cal" aria-hidden>
          <span className="when-cal-top">MAYO</span>
          <span className="when-cal-q">?</span>
        </div>
        <div>
          <h3>{FINAL_WHEN.title}</h3>
          <p className="when-highlight">{FINAL_WHEN.highlight}</p>
          <p>{FINAL_WHEN.text}</p>
        </div>
      </section>
      <p className="final-sign">¡Feliz Navidad! ❤️</p>
      <button className="restart" onClick={onRestart}>
        ↺ Volver a empezar
      </button>
    </main>
  )
}
