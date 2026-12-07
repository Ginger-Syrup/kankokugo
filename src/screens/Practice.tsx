import { useMemo, useState } from 'react'
import type { Nav, Route } from '../App'
import SentenceCard from '../components/SentenceCard'
import WordCard from '../components/WordCard'
import { findItem, findSentence, scenes, siblings, type Item } from '../data/scenes'
import { RATES, canRecognize, listenOnce, similarity, speak } from '../lib/speech'
import type { AppStore, Grade } from '../lib/store'

function shuffle<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const tokens = (ko: string) => ko.replace(/[.?!]/g, '').split(/\s+/).filter(Boolean)

export default function Practice({
  store,
  nav,
  title,
  ids,
  back,
}: {
  store: AppStore
  nav: Nav
  title: string
  ids: string[]
  back: Route
}) {
  const [queue, setQueue] = useState(() => shuffle(ids))
  const [pos, setPos] = useState(0)
  const [phase, setPhase] = useState<'ask' | 'answer'>('ask')
  const [quizResult, setQuizResult] = useState<boolean | null>(null)
  const [tally, setTally] = useState({ good: 0, hard: 0, again: 0 })
  const quiet = store.data.settings.quiet

  const done = pos >= queue.length
  const phrase = done ? undefined : findItem(queue[pos])

  const reveal = (ok: boolean | null) => {
    if (!phrase) return
    setQuizResult(ok)
    setPhase('answer')
    speak(phrase.ko, { rate: RATES[store.data.settings.speed] })
  }

  const onGrade = (g: Grade) => {
    if (!phrase) return
    store.grade(phrase.id, g)
    setTally((t) => ({ ...t, [g]: t[g] + 1 }))
    if (g === 'again') setQueue((q) => [...q, phrase.id]) // セッション内でもう一度
    setPos((p) => p + 1)
    setPhase('ask')
    setQuizResult(null)
  }

  if (done || !phrase) {
    return (
      <div className="stack center">
        <h1>おつかれさま！</h1>
        <div className="stats">
          <div>
            <b>{tally.good}</b>
            <span>言えた</span>
          </div>
          <div>
            <b>{tally.hard}</b>
            <span>あやしい</span>
          </div>
          <div>
            <b>{tally.again}</b>
            <span>まだ</span>
          </div>
        </div>
        <button className="btn primary big" onClick={() => nav(back)}>
          戻る
        </button>
      </div>
    )
  }

  return (
    <div className="stack">
      <div className="row between">
        <button className="back" onClick={() => nav(back)}>
          ‹ やめる
        </button>
        <span className="muted">
          {pos + 1} / {queue.length}
        </span>
      </div>
      <div className="bar">
        <div style={{ width: `${(pos / queue.length) * 100}%` }} />
      </div>
      <div className="muted small">{title}</div>

      <div className="card prompt-card">
        <div className="prompt-label">{phrase.kind === 'word' ? '単語' : phrase.kind === 'basic' ? '基本単語' : '例文'}：韓国語で言うと？</div>
        <div className="ja-big">{phrase.ja}</div>
        {phrase.note && <div className="note">{phrase.note}</div>}
      </div>

      {phase === 'ask' &&
        (quiet ? (
          <QuietQuiz
            key={`${pos}-${phrase.id}`}
            phrase={phrase}
            onChecked={(ok) => reveal(ok)}
          />
        ) : (
          <SpeakAsk key={`${pos}-${phrase.id}`} phrase={phrase} onReveal={() => reveal(null)} />
        ))}

      {phase === 'answer' && (
        <>
          {quizResult !== null && (
            <div className={`result ${quizResult ? 'ok' : 'ng'}`}>{quizResult ? '正解！' : 'おしい！正解はこちら'}</div>
          )}
          <Answer item={phrase} store={store} />
          <div className="prompt-label center">言えましたか？</div>
          <div className="grade-row">
            <button className="btn grade again" onClick={() => onGrade('again')}>
              まだ
            </button>
            <button className="btn grade hard" onClick={() => onGrade('hard')}>
              あやしい
            </button>
            <button className="btn grade good" onClick={() => onGrade('good')}>
              言えた
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/** 声出しモード：話してから答えを見る（対応ブラウザでは音声認識で一致度を表示） */
function SpeakAsk({ phrase, onReveal }: { phrase: Item; onReveal: () => void }) {
  const [state, setState] = useState<'idle' | 'listening' | 'heard' | 'error'>('idle')
  const [heard, setHeard] = useState('')
  const [score, setScore] = useState(0)

  const start = async () => {
    setState('listening')
    try {
      const alts = await listenOnce().promise
      if (alts.length === 0) {
        setState('error')
        return
      }
      // 候補の中から一番近いものを採用
      const best = alts
        .map((a) => ({ a, s: similarity(phrase.ko, a) }))
        .sort((x, y) => y.s - x.s)[0]
      setHeard(best.a)
      setScore(best.s)
      setState('heard')
    } catch {
      setState('error')
    }
  }

  return (
    <div className="stack">
      <p className="muted small center">声に出して言ってから答えを確認しよう</p>
      {canRecognize && (
        <div className="card mic-card">
          <button className={`mic ${state === 'listening' ? 'on' : ''}`} onClick={start} disabled={state === 'listening'}>
            {state === 'listening' ? '聞いています…' : '🎤 話して判定'}
          </button>
          {state === 'heard' && (
            <div className="heard">
              <div className="muted small">聞き取り結果</div>
              <div className="heard-text">{heard}</div>
              <div className={`score ${score >= 80 ? 'ok' : score >= 50 ? 'mid' : 'ng'}`}>一致度 {score}%</div>
            </div>
          )}
          {state === 'error' && <div className="muted small">うまく聞き取れませんでした。もう一度どうぞ。</div>}
        </div>
      )}
      <button className="btn primary big" onClick={onReveal}>
        答えを見る
      </button>
    </div>
  )
}

/** 静かモード：単語タイルを並べる（1語のフレーズは4択） */
function QuietQuiz({ phrase, onChecked }: { phrase: Item; onChecked: (ok: boolean) => void }) {
  const answer = tokens(phrase.ko)
  const useTiles = answer.length >= 2

  const pool = useMemo(() => {
    const others = siblings(phrase.id)
    const extra = shuffle([...new Set(others.flatMap((p) => tokens(p.ko)))].filter((t) => !answer.includes(t))).slice(0, 2)
    return shuffle([...answer, ...extra]).map((t, i) => ({ t, i }))
  }, [phrase.id])

  const choices = useMemo(() => {
    const others = shuffle(siblings(phrase.id)).slice(0, 3)
    return shuffle([phrase, ...others])
  }, [phrase.id])

  const [picked, setPicked] = useState<number[]>([])

  if (!useTiles) {
    return (
      <div className="stack">
        <p className="muted small center">正しい韓国語を選ぼう</p>
        {choices.map((c) => (
          <button key={c.id} className="btn choice" onClick={() => onChecked(c.id === phrase.id)}>
            {c.ko}
          </button>
        ))}
      </div>
    )
  }

  const built = picked.map((i) => pool[i].t)
  return (
    <div className="stack">
      <p className="muted small center">単語を並べて文を作ろう</p>
      <div className="answer-slot">
        {built.length === 0 && <span className="muted small">ここに並びます</span>}
        {picked.map((i, k) => (
          <button key={i} className="tile placed" onClick={() => setPicked(picked.filter((_, j) => j !== k))}>
            {pool[i].t}
          </button>
        ))}
      </div>
      <div className="tile-pool">
        {pool.map((x, i) => (
          <button
            key={i}
            className="tile"
            disabled={picked.includes(i)}
            onClick={() => setPicked([...picked, i])}
          >
            {x.t}
          </button>
        ))}
      </div>
      <button
        className="btn primary big"
        disabled={built.length === 0}
        onClick={() => onChecked(built.join(' ') === answer.join(' '))}
      >
        答え合わせ
      </button>
    </div>
  )
}

/** 答えの表示：例文は文法ポイントつきのカード、単語は大きなカード */
function Answer({ item, store }: { item: Item; store: AppStore }) {
  const { settings } = store.data
  if (item.kind === 'sentence') {
    const sentence = findSentence(item.id)
    if (sentence) return <SentenceCard sentence={sentence} settings={settings} big showJa={false} />
  }
  const word = scenes.flatMap((s) => s.words).find((w) => w.id === item.id)
  return <WordCard word={word ?? item} settings={settings} showJa={false} showNote={false} autoPlay={false} />
}
