import { useState } from 'react'
import { useAppData } from './lib/store'
import Home from './screens/Home'
import UnitScreen from './screens/UnitScreen'
import Learn from './screens/Learn'
import Practice from './screens/Practice'
import HangulChart from './screens/HangulChart'

export type Route =
  | { name: 'home' }
  | { name: 'unit'; unitId: string }
  | { name: 'learn'; unitId: string; index: number }
  | { name: 'practice'; title: string; ids: string[]; back: Route }
  | { name: 'hangul' }

export type Nav = (r: Route) => void

export default function App() {
  const store = useAppData()
  const [route, setRoute] = useState<Route>({ name: 'home' })
  const nav: Nav = (r) => {
    window.scrollTo(0, 0)
    setRoute(r)
  }
  const { quiet } = store.data.settings

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => nav({ name: 'home' })}>
          한마디 <span>ハンマディ</span>
        </button>
        <button
          className={`mode-toggle ${quiet ? 'quiet' : ''}`}
          onClick={() => store.setSettings({ quiet: !quiet })}
          aria-label="モード切替"
        >
          {quiet ? '🤫 静か' : '🗣 声出し'}
        </button>
      </header>
      <main>
        {route.name === 'home' && <Home store={store} nav={nav} />}
        {route.name === 'unit' && <UnitScreen store={store} nav={nav} unitId={route.unitId} />}
        {route.name === 'learn' && (
          <Learn store={store} nav={nav} unitId={route.unitId} index={route.index} />
        )}
        {route.name === 'practice' && (
          <Practice
            key={route.ids.join()}
            store={store}
            nav={nav}
            title={route.title}
            ids={route.ids}
            back={route.back}
          />
        )}
        {route.name === 'hangul' && <HangulChart nav={nav} />}
      </main>
    </div>
  )
}
