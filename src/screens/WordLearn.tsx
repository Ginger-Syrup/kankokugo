import { useEffect } from 'react'
import type { Nav } from '../App'
import RelatedWords from '../components/RelatedWords'
import SentenceCard from '../components/SentenceCard'
import StudyToolbar from '../components/StudyToolbar'
import WordCard from '../components/WordCard'
import { scenes } from '../data/scenes'
import type { AppStore } from '../lib/store'

export default function WordLearn({
  store,
  nav,
  sceneId,
  index,
  openTopic,
}: {
  store: AppStore
  nav: Nav
  sceneId: string
  index: number
  openTopic: (id: string) => void
}) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const w = scene.words[index]
  const last = index === scene.words.length - 1
  const { markSeen } = store
  const { settings } = store.data

  useEffect(() => {
    markSeen(w.id)
  }, [w.id, markSeen])

  return (
    <div className="stack">
      <div className="row between">
        <button className="back" onClick={() => nav({ name: 'wordList', sceneId })}>
          ‹ 単語一覧
        </button>
        <span className="muted">
          単語 {index + 1} / {scene.words.length}
        </span>
      </div>
      <div className="bar">
        <div style={{ width: `${((index + 1) / scene.words.length) * 100}%` }} />
      </div>
      <StudyToolbar store={store} />

      <WordCard
        key={w.id}
        word={w}
        settings={settings}
        onPrev={index === 0 ? undefined : () => nav({ name: 'learnWords', sceneId, index: index - 1 })}
        onNext={last ? undefined : () => nav({ name: 'learnWords', sceneId, index: index + 1 })}
      />
      <RelatedWords items={w.related} settings={settings} />

      <h2 className="section-title">例文</h2>
      {w.examples.map((e, i) => (
        <SentenceCard key={e.id} sentence={e} settings={settings} label={`例文${i + 1}`} onOpenTopic={openTopic} />
      ))}
      <p className="muted small center">点線の部分をタップすると文法の解説が出ます</p>

      <div className="row">
        <button className="btn" disabled={index === 0} onClick={() => nav({ name: 'learnWords', sceneId, index: index - 1 })}>
          ‹ 前へ
        </button>
        {last ? (
          <button
            className="btn primary"
            onClick={() =>
              nav({
                name: 'practice',
                title: `${scene.title}：単語テスト`,
                ids: scene.words.map((x) => x.id),
                back: { name: 'scene', sceneId },
              })
            }
          >
            テストへ ›
          </button>
        ) : (
          <button className="btn primary" onClick={() => nav({ name: 'learnWords', sceneId, index: index + 1 })}>
            次へ ›
          </button>
        )}
      </div>
    </div>
  )
}
