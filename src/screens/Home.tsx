import type { Nav } from '../App'
import SoundTest from '../components/SoundTest'
import { lessons } from '../data/curriculum'
import { allItems, keySentences, scenes } from '../data/scenes'
import { isDue, type AppStore } from '../lib/store'

export default function Home({ store, nav }: { store: AppStore; nav: Nav }) {
  const { cards, streak, settings } = store.data
  const dueIds = allItems.filter((it) => isDue(cards[it.id])).map((it) => it.id)
  const learned = allItems.filter((it) => (cards[it.id]?.level ?? 0) >= 2).length
  const started = allItems.filter((it) => cards[it.id]).length

  const y = new Date(Date.now() - 86400000)
  const t = new Date()
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
  const streakNow = streak.lastDay === key(t) || streak.lastDay === key(y) ? streak.count : 0

  return (
    <div className="stack">
      <section className="stats">
        <div>
          <b>{streakNow}</b>
          <span>連続日数</span>
        </div>
        <div>
          <b>{started}</b>
          <span>学習中</span>
        </div>
        <div>
          <b>{learned}</b>
          <span>定着</span>
        </div>
      </section>

      <button
        className="btn primary big"
        disabled={dueIds.length === 0}
        onClick={() => nav({ name: 'practice', title: '今日の復習', ids: dueIds, back: { name: 'home' } })}
      >
        今日の復習 {dueIds.length > 0 ? `（${dueIds.length}）` : '— なし'}
      </button>

      <h2 className="section-title">レッスン</h2>
      <div className="stack">
        {lessons.map((l) => {
          const scene = l.sceneId ? scenes.find((x) => x.id === l.sceneId) : undefined
          const grammarText = l.grammar.length ? l.grammar.map((x) => x.title.split('（')[0]).join('・') : '決まり文句'
          if (!scene) {
            return (
              <div key={l.no} className="card lesson-card locked">
                <span className="lesson-no">L{l.no}</span>
                <div className="lesson-body">
                  <div className="unit-title">
                    {l.emoji} {l.title} <span className="muted small">準備中</span>
                  </div>
                  <div className="lesson-grammar">{grammarText}</div>
                </div>
              </div>
            )
          }
          const words = scene.words.filter((w) => cards[w.id]).length
          const keys = keySentences(scene)
          const sentences = keys.filter((e) => cards[e.id]).length
          const shadow = store.data.shadowing[scene.id] ?? 0
          return (
            <button key={l.no} className="card lesson-card" onClick={() => nav({ name: 'scene', sceneId: scene.id })}>
              <span className="lesson-no">L{l.no}</span>
              <div className="lesson-body">
                <div className="unit-title">
                  {l.emoji} {l.title}
                </div>
                <div className="lesson-grammar">{grammarText}</div>
                <div className="step-dots">
                  <span className={words === scene.words.length ? 'done' : ''}>単語</span>
                  <span className={sentences === keys.length ? 'done' : ''}>例文</span>
                  <span className={shadow > 0 ? 'done' : ''}>シャドーイング</span>
                </div>
              </div>
              <span className="chev">›</span>
            </button>
          )
        })}
      </div>

      <h2 className="section-title">ツール・設定</h2>
      <button className="card unit-card" onClick={() => nav({ name: 'basics' })}>
        <div>
          <div className="unit-title">基本単語</div>
          <div className="muted">数字・疑問詞・曜日などをまとめて</div>
        </div>
        <span className="chev">›</span>
      </button>
      <button className="card unit-card" onClick={() => nav({ name: 'grammar' })}>
        <div>
          <div className="unit-title">文法資料</div>
          <div className="muted">レッスンで習う文法を順番に</div>
        </div>
        <span className="chev">›</span>
      </button>
      <button className="card unit-card" onClick={() => nav({ name: 'hangul' })}>
        <div>
          <div className="unit-title">ハングル文字表</div>
          <div className="muted">子音・母音をタップで発音</div>
        </div>
        <span className="chev">›</span>
      </button>
      <div className="card settings">
        <label>
          <input
            type="checkbox"
            checked={settings.autoPlay}
            onChange={(e) => store.setSettings({ autoPlay: e.target.checked })}
          />
          表示したときに自動で音声再生
        </label>
        <SoundTest />
        <p className="muted small">
          右上のボタンで「声出し」と「静か」を切り替え。静かモードでは話す代わりに単語を並べたり選んだりして練習します。音声の速さは学習画面の上のボタンで、読み・訳はタップで表示・非表示を切り替えられます。
        </p>
      </div>
    </div>
  )
}
