import { useState } from 'react'
import { useAppData } from './lib/store'
import Home from './screens/Home'
import SceneScreen from './screens/SceneScreen'
import WordLearn from './screens/WordLearn'
import WordList from './screens/WordList'
import SentenceLearn from './screens/SentenceLearn'
import Practice from './screens/Practice'
import Shadowing from './screens/Shadowing'
import HangulChart from './screens/HangulChart'
import GrammarIndex from './screens/GrammarIndex'
import GrammarTopicScreen from './screens/GrammarTopic'
import BasicsIndex from './screens/BasicsIndex'
import BasicsCategory from './screens/BasicsCategory'

export type Route =
  | { name: 'home' }
  | { name: 'scene'; sceneId: string }
  | { name: 'wordList'; sceneId: string }
  | { name: 'learnWords'; sceneId: string; index: number }
  | { name: 'learnSentences'; sceneId: string; index: number }
  | { name: 'practice'; title: string; ids: string[]; back: Route }
  | { name: 'shadowing'; sceneId: string }
  | { name: 'hangul' }
  | { name: 'grammar' }
  | { name: 'grammarTopic'; topicId: string; back: Route }
  | { name: 'basics' }
  | { name: 'basicsCategory'; categoryId: string; back: Route }

export type Nav = (r: Route) => void

export default function App() {
  const store = useAppData()
  const [route, setRoute] = useState<Route>({ name: 'home' })
  const nav: Nav = (r) => {
    window.scrollTo(0, 0)
    // 音声の速さは画面ごとに「普通」から始める
    if (store.data.settings.speed !== 'normal') store.setSettings({ speed: 'normal' })
    setRoute(r)
  }
  /** 今いる画面から文法資料のトピックへ（戻ると元の画面へ） */
  const openTopic = (topicId: string) => nav({ name: 'grammarTopic', topicId, back: route })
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
          {quiet ? '🤫 静か' : '🎤 声出し'}
        </button>
      </header>
      <main>
        {route.name === 'home' && <Home store={store} nav={nav} />}
        {route.name === 'scene' && <SceneScreen store={store} nav={nav} sceneId={route.sceneId} />}
        {route.name === 'wordList' && <WordList store={store} nav={nav} sceneId={route.sceneId} />}
        {route.name === 'learnWords' && (
          <WordLearn store={store} nav={nav} sceneId={route.sceneId} index={route.index} openTopic={openTopic} />
        )}
        {route.name === 'learnSentences' && (
          <SentenceLearn store={store} nav={nav} sceneId={route.sceneId} index={route.index} openTopic={openTopic} />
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
        {route.name === 'shadowing' && <Shadowing key={route.sceneId} store={store} nav={nav} sceneId={route.sceneId} />}
        {route.name === 'hangul' && <HangulChart nav={nav} />}
        {route.name === 'grammar' && <GrammarIndex nav={nav} />}
        {route.name === 'basics' && <BasicsIndex nav={nav} />}
        {route.name === 'basicsCategory' && (
          <BasicsCategory store={store} nav={nav} categoryId={route.categoryId} back={route.back} />
        )}
        {route.name === 'grammarTopic' && (
          <GrammarTopicScreen store={store} nav={nav} topicId={route.topicId} back={route.back} />
        )}
      </main>
    </div>
  )
}
