import { useEffect } from 'react'
import type { Nav } from '../App'
import SentenceCard from '../components/SentenceCard'
import StudyToolbar from '../components/StudyToolbar'
import { scenes, sceneSentences } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

export default function SentenceLearn({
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
  const sentences = sceneSentences(scene)
  const s = sentences[index]
  const word = scene.words.find((w) => w.examples.some((e) => e.id === s.id))
  const last = index === sentences.length - 1
  const { markSeen } = store
  const { settings } = store.data

  useEffect(() => {
    markSeen(s.id)
    if (settings.autoPlay) {
      const t = setTimeout(() => speak(s.ko, { rate: RATES[settings.speed] }), 250)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.id, markSeen])

  return (
    <div className="stack">
      <div className="row between">
        <button className="back" onClick={() => nav({ name: 'scene', sceneId })}>
          ‹ {scene.title}
        </button>
        <span className="muted">
          例文 {index + 1} / {sentences.length}
        </span>
      </div>
      <div className="bar">
        <div style={{ width: `${((index + 1) / sentences.length) * 100}%` }} />
      </div>
      <StudyToolbar store={store} />

      {word && (
        <div className="muted small">
          使っている表現：<b>{word.ko}</b>（{word.ja}）
        </div>
      )}
      <SentenceCard key={s.id} sentence={s} settings={settings} big onOpenTopic={openTopic} />
      <p className="muted small center">
        {settings.quiet ? '音声を聞いて、心の中でまねしてみよう' : '音声のあとに声に出してまねしてみよう'}
        <br />
        点線の部分をタップすると文法の解説が出ます
      </p>

      <div className="row">
        <button className="btn" disabled={index === 0} onClick={() => nav({ name: 'learnSentences', sceneId, index: index - 1 })}>
          ‹ 前へ
        </button>
        {last ? (
          <button
            className="btn primary"
            onClick={() =>
              nav({
                name: 'practice',
                title: `${scene.title}：例文を言ってみる`,
                ids: sentences.map((x) => x.id),
                back: { name: 'scene', sceneId },
              })
            }
          >
            言ってみる ›
          </button>
        ) : (
          <button className="btn primary" onClick={() => nav({ name: 'learnSentences', sceneId, index: index + 1 })}>
            次へ ›
          </button>
        )}
      </div>
    </div>
  )
}
