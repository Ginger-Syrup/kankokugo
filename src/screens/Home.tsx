import type { Nav } from '../App'
import SoundTest from '../components/SoundTest'
import { allPhrases, units } from '../data/units'
import { isDue, type AppStore } from '../lib/store'

export default function Home({ store, nav }: { store: AppStore; nav: Nav }) {
  const { cards, streak, settings } = store.data
  const dueIds = allPhrases.filter((p) => isDue(cards[p.id])).map((p) => p.id)
  const learned = allPhrases.filter((p) => (cards[p.id]?.level ?? 0) >= 2).length
  const started = allPhrases.filter((p) => cards[p.id]).length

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
        onClick={() =>
          nav({ name: 'practice', title: '今日の復習', ids: dueIds, back: { name: 'home' } })
        }
      >
        今日の復習 {dueIds.length > 0 ? `（${dueIds.length}）` : '— なし'}
      </button>

      <h2 className="section-title">場面で学ぶ</h2>
      <div className="stack">
        {units.map((u) => {
          const done = u.phrases.filter((p) => cards[p.id]).length
          return (
            <button key={u.id} className="card unit-card" onClick={() => nav({ name: 'unit', unitId: u.id })}>
              <div>
                <div className="unit-title">{u.title}</div>
                <div className="muted">{u.description}</div>
              </div>
              <div className="progress-ring">
                {done}/{u.phrases.length}
              </div>
            </button>
          )
        })}
        <div className="card muted coming">ほかの場面（カフェ、買い物、道を聞く…）は準備中</div>
      </div>

      <h2 className="section-title">ツール・設定</h2>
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
            checked={settings.showKana}
            onChange={(e) => store.setSettings({ showKana: e.target.checked })}
          />
          カナ読みを表示
        </label>
        <label>
          <input
            type="checkbox"
            checked={settings.autoPlay}
            onChange={(e) => store.setSettings({ autoPlay: e.target.checked })}
          />
          フレーズ表示時に自動で音声再生
        </label>
        <SoundTest />
        <p className="muted small">
          右上のボタンで「声出し」と「静か」を切り替え。静かモードでは話す代わりに単語を並べて練習します。
        </p>
      </div>
    </div>
  )
}
