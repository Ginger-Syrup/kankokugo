import { useState } from 'react'
import type { Nav } from '../App'
import { scenes } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

/** 単語一覧（単語・読み・訳を一覧で見て、押すと例文つきの画面へ） */
export default function WordList({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const { cards, settings } = store.data
  // 赤シートのように訳の列をまとめて隠す。隠している間は行ごとにタップで確認できる
  const [hideJa, setHideJa] = useState(false)
  const [peeked, setPeeked] = useState<Set<string>>(new Set())

  const toggleColumn = () => {
    setHideJa(!hideJa)
    setPeeked(new Set())
  }
  const togglePeek = (id: string) => {
    setPeeked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'scene', sceneId })}>
        ‹ {scene.title}
      </button>
      <h1>単語・表現</h1>
      <div className="row between">
        <p className="muted small wl-help">単語を押すと、例文と一緒に覚えられます。</p>
        <button className={`sheet-toggle ${hideJa ? 'on' : ''}`} aria-pressed={hideJa} onClick={toggleColumn}>
          {hideJa ? '訳を表示' : '訳を隠す'}
        </button>
      </div>
      {hideJa && <p className="muted small">隠した訳はタップすると1つずつ確認できます。</p>}

      <ol className="word-list">
        {scene.words.map((w, i) => {
          const hidden = hideJa && !peeked.has(w.id)
          return (
            <li key={w.id}>
              <button className="wl-main" onClick={() => nav({ name: 'learnWords', sceneId, index: i })}>
                <span className="wl-no">
                  {String(i + 1).padStart(3, '0')}
                  <span className={`dot lv${Math.min(cards[w.id]?.level ?? -1, 3)}`} />
                </span>
                <span className="wl-head">
                  <span className="wl-ko">{w.ko}</span>
                  <span className="wl-kana">{w.kana}</span>
                </span>
              </button>
              {hideJa ? (
                <button
                  className={`wl-ja ${hidden ? 'covered' : ''}`}
                  aria-label={hidden ? '訳を表示' : '訳を隠す'}
                  onClick={() => togglePeek(w.id)}
                >
                  <span className={hidden ? 'wl-ja-text hidden' : 'wl-ja-text'}>{w.ja}</span>
                </button>
              ) : (
                <span className="wl-ja">
                  <span className="wl-ja-text">{w.ja}</span>
                </span>
              )}
              <button className="wl-play" aria-label="再生" onClick={() => speak(w.ko, { rate: RATES[settings.speed] })}>
                🗣️
              </button>
            </li>
          )
        })}
      </ol>

      <button className="btn primary big" onClick={() => nav({ name: 'learnWords', sceneId, index: 0 })}>
        最初から順に覚える
      </button>
    </div>
  )
}
