import type { Nav } from '../App'
import { scenes } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

/** 単語一覧（単語・読み・訳を一覧で見て、押すと例文つきの画面へ） */
export default function WordList({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const { cards, settings } = store.data

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'scene', sceneId })}>
        ‹ {scene.title}
      </button>
      <h1>単語・表現</h1>
      <p className="muted small">単語を押すと、例文と一緒に覚えられます。</p>

      <ol className="word-list">
        {scene.words.map((w, i) => (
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
              <span className="wl-ja">{w.ja}</span>
            </button>
            <button className="wl-play" aria-label="再生" onClick={() => speak(w.ko, { rate: RATES[settings.speed] })}>
              🔊
            </button>
          </li>
        ))}
      </ol>

      <button className="btn primary big" onClick={() => nav({ name: 'learnWords', sceneId, index: 0 })}>
        最初から順に覚える
      </button>
    </div>
  )
}
