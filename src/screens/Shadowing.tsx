import { useEffect, useRef, useState } from 'react'
import type { Nav } from '../App'
import StudyToolbar from '../components/StudyToolbar'
import TapReveal from '../components/TapReveal'
import { scenes } from '../data/scenes'
import { RATES, speak, stopSpeaking } from '../lib/speech'
import type { AppStore } from '../lib/store'

/** ① 通し（韓国語→日本語）② 韓国語のみ ③ 早め通し */
type Mode = 'koja' | 'ko' | 'fast'

const MODES: { id: Mode; label: string; help: string }[] = [
  { id: 'koja', label: '① 通し（韓→日）', help: '1行ごとに韓国語のあと日本語訳が流れます。意味を確かめながら聞こう。' },
  { id: 'ko', label: '② 韓国語のみ', help: '韓国語だけを通して再生。音声に少し遅れて、かぶせるように声に出そう。' },
  { id: 'fast', label: '③ 早め通し', help: '韓国語だけを早めの速さで通して再生。慣れてきたら挑戦しよう。' },
]

/** ③ の速さ。設定の「早め」と同じかそれより速く */
const FAST_RATE = Math.max(RATES.fast, 1.3)

export default function Shadowing({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const lines = scene.dialogue
  const { settings } = store.data
  const [mode, setMode] = useState<Mode>('koja')
  const [current, setCurrent] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  // 再生の世代番号。止めたり別の再生を始めたら増やし、古いコールバックを無視する
  const gen = useRef(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const stop = () => {
    gen.current++
    clearTimers()
    stopSpeaking()
    setRunning(false)
    setCurrent(null)
  }

  useEffect(() => stop, []) // 画面を離れたら止める

  /** 1つ読み上げて、終わったら done を呼ぶ（onend が来ない端末向けに文字数から保険をかける） */
  const say = (text: string, lang: 'ko-KR' | 'ja-JP', rate: number, myGen: number, done: () => void) => {
    let over = false
    const finish = () => {
      if (over || gen.current !== myGen) return
      over = true
      done()
    }
    later(finish, (text.length * (lang === 'ja-JP' ? 200 : 280)) / rate + 2500)
    speak(text, { rate, lang, onEnd: finish, onError: () => later(finish, 300) })
  }

  const start = () => {
    stop()
    const myGen = ++gen.current
    setRunning(true)
    setFinished(false)
    const rate = mode === 'fast' ? FAST_RATE : RATES[settings.speed]
    const step = (i: number) => {
      if (gen.current !== myGen) return
      if (i >= lines.length) {
        setRunning(false)
        setCurrent(null)
        setFinished(true)
        store.markShadowed(sceneId)
        return
      }
      setCurrent(i)
      say(lines[i].ko, 'ko-KR', rate, myGen, () => {
        if (mode === 'koja') {
          later(() => say(lines[i].ja, 'ja-JP', 1.05, myGen, () => later(() => step(i + 1), 500)), 300)
        } else {
          later(() => step(i + 1), mode === 'fast' ? 250 : 400)
        }
      })
    }
    step(0)
  }

  const playOne = (i: number) => {
    stop()
    const myGen = ++gen.current
    setCurrent(i)
    say(lines[i].ko, 'ko-KR', RATES[settings.speed], myGen, () => setCurrent(null))
  }

  return (
    <div className="stack">
      <div className="row between">
        <button
          className="back"
          onClick={() => {
            stop()
            nav({ name: 'scene', sceneId })
          }}
        >
          ‹ {scene.title}
        </button>
        <span className="muted">シャドーイング</span>
      </div>
      <StudyToolbar store={store} />

      <div className="card shadow-controls">
        <div className="mode-list" role="radiogroup" aria-label="再生のしかた">
          {MODES.map((m) => (
            <button
              key={m.id}
              role="radio"
              aria-checked={mode === m.id}
              className={`mode-option ${mode === m.id ? 'on' : ''}`}
              onClick={() => setMode(m.id)}
              disabled={running}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="muted small">{MODES.find((m) => m.id === mode)!.help}</p>
        {running ? (
          <button className="btn big" onClick={stop}>
            ■ 止める
          </button>
        ) : (
          <button className="btn primary big" onClick={start}>
            ▶ 再生する
          </button>
        )}
      </div>

      {finished && <div className="result ok">おつかれさま！もう一度やると完了回数が増えます</div>}

      <div className="dialogue">
        {lines.map((l, i) => (
          <div key={l.id} className={`bubble-row ${l.speaker === 'A' ? 'left' : 'right'}`}>
            <span className="speaker">
              {l.speaker}
              {l.key && <span className="key-mark"> ★重要文</span>}
            </span>
            <button className={`bubble ${current === i ? 'playing' : ''}`} onClick={() => playOne(i)}>
              <span className="bubble-ko">{l.ko}</span>
            </button>
            <div className="bubble-sub">
              <TapReveal className="bubble-kana" what="読み">
                {l.kana}
              </TapReveal>
              <TapReveal className="bubble-ja">{l.ja}</TapReveal>
            </div>
          </div>
        ))}
      </div>
      <p className="muted small center">吹き出しをタップすると、その行だけ再生します</p>
    </div>
  )
}
