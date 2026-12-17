import { useState } from 'react'
import { DestinationQuestion, Final, GiftQuestion, Landing } from './components/Screens'
import { Snow } from './components/Snow'

type Screen = 'landing' | 'gift' | 'destination' | 'final'

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')

  return (
    <div className={`app bg-${screen}`}>
      <Snow />
      <div className="screen-anim" key={screen}>
        {screen === 'landing' && <Landing onStart={() => setScreen('gift')} />}
        {screen === 'gift' && <GiftQuestion onCorrect={() => setScreen('destination')} />}
        {screen === 'destination' && <DestinationQuestion onDone={() => setScreen('final')} />}
        {screen === 'final' && <Final onRestart={() => setScreen('landing')} />}
      </div>
    </div>
  )
}
