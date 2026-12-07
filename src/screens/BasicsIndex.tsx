import type { Nav } from '../App'
import { basicCategories, basicWords } from '../data/basics'

export default function BasicsIndex({ nav }: { nav: Nav }) {
  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      <h1>基本単語</h1>
      <p className="muted small">数字・曜日・疑問詞など、まとめて覚えると便利な単語です。</p>
      <div className="basics-grid">
        {basicCategories.map((c) => {
          const ready = c.groups.length > 0
          return (
            <button
              key={c.id}
              className={`card basics-card ${ready ? '' : 'locked'}`}
              disabled={!ready}
              onClick={() => nav({ name: 'basicsCategory', categoryId: c.id, back: { name: 'basics' } })}
            >
              <span className="basics-emoji">{c.emoji}</span>
              <span className="unit-title">{c.title}</span>
              <span className="muted small">{ready ? `${basicWords(c).length}語` : '準備中'}</span>
              <span className="basics-desc">{c.description}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
