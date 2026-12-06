import type { Nav } from '../App'
import { grammarCategories, grammarTopics } from '../data/grammar'

export default function GrammarIndex({ nav }: { nav: Nav }) {
  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      <h1>文法資料</h1>
      <p className="muted small">例文で出てくる文法をまとめて確認できます。例文はタップで音声再生。</p>
      {grammarCategories.map((c) => (
        <section key={c.id} className="stack">
          <h2 className="section-title">
            {c.title} <span className="muted small">— {c.description}</span>
          </h2>
          {grammarTopics
            .filter((t) => t.category === c.id)
            .map((t) => (
              <button
                key={t.id}
                className="card unit-card"
                onClick={() => nav({ name: 'grammarTopic', topicId: t.id, back: { name: 'grammar' } })}
              >
                <div>
                  <div className="unit-title">{t.title}</div>
                  <div className="muted small">{t.summary}</div>
                </div>
                <span className="chev">›</span>
              </button>
            ))}
        </section>
      ))}
    </div>
  )
}
