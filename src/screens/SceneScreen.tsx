import type { Nav } from '../App'
import { lessonOfScene } from '../data/curriculum'
import { findGrammar } from '../data/grammar'
import { keySentences, scenes } from '../data/scenes'
import type { AppStore } from '../lib/store'

export default function SceneScreen({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const { cards } = store.data
  const back = { name: 'scene', sceneId } as const
  const lesson = lessonOfScene(sceneId)

  const sentences = keySentences(scene)
  const seenWords = scene.words.filter((w) => cards[w.id]).map((w) => w.id)
  const seenSentences = sentences.filter((s) => cards[s.id]).map((s) => s.id)
  const solid = (ids: string[]) => ids.filter((id) => (cards[id]?.level ?? 0) >= 2).length
  const shadow = store.data.shadowing[sceneId] ?? 0

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      {lesson && <div className="lesson-kicker">レッスン{lesson.no}</div>}
      <h1>
        {lesson?.emoji} {scene.title}
      </h1>
      <p className="muted">{scene.description}</p>

      <section className="card lesson-grammar-box">
        <div className="related-title">このレッスンの文法</div>
        {lesson && lesson.grammar.length > 0 ? (
          <div className="grammar-chips">
            {lesson.grammar.map((e) => {
              const ready = !!findGrammar(e.id)
              return (
                <button
                  key={e.id}
                  className="grammar-chip"
                  disabled={!ready}
                  onClick={() => nav({ name: 'grammarTopic', topicId: e.id, back })}
                >
                  {e.title}
                </button>
              )
            })}
          </div>
        ) : (
          <p className="muted small">新しい文法はありません。決まり文句をそのまま覚えましょう。</p>
        )}
      </section>

      <section className="card step">
        <div className="step-head">
          <span className="step-no">1</span>
          <div>
            <div className="unit-title">単語・表現 {seenWords.length === scene.words.length && '✓'}</div>
            <div className="muted small">
              見た {seenWords.length}/{scene.words.length}・定着 {solid(scene.words.map((w) => w.id))}
            </div>
          </div>
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => nav({ name: 'wordList', sceneId })}>
            覚える
          </button>
          <button
            className="btn"
            disabled={seenWords.length === 0}
            onClick={() => nav({ name: 'practice', title: `${scene.title}：単語テスト`, ids: seenWords, back })}
          >
            テスト
          </button>
        </div>
      </section>

      <section className="card step">
        <div className="step-head">
          <span className="step-no">2</span>
          <div>
            <div className="unit-title">例文（重要文{sentences.length}選） {seenSentences.length === sentences.length && '✓'}</div>
            <div className="muted small">
              見た {seenSentences.length}/{sentences.length}・定着 {solid(sentences.map((s) => s.id))}
            </div>
          </div>
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => nav({ name: 'learnSentences', sceneId, index: 0 })}>
            覚える
          </button>
          <button
            className="btn"
            disabled={seenSentences.length === 0}
            onClick={() => nav({ name: 'practice', title: `${scene.title}：例文を言ってみる`, ids: seenSentences, back })}
          >
            言ってみる
          </button>
        </div>
      </section>

      <section className="card step">
        <div className="step-head">
          <span className="step-no">3</span>
          <div>
            <div className="unit-title">シャドーイング {shadow > 0 && '✓'}</div>
            <div className="muted small">会話文 {scene.dialogue.length}行・完了 {shadow}回</div>
          </div>
        </div>
        <button className="btn primary" onClick={() => nav({ name: 'shadowing', sceneId })}>
          はじめる
        </button>
      </section>

    </div>
  )
}
