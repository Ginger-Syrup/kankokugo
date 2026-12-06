import { useEffect, useRef, useState } from 'react'
import type { Nav } from '../App'
import Reveal from '../components/Reveal'
import StudyToolbar from '../components/StudyToolbar'
import { scenes } from '../data/scenes'
import { RATES, speak, stopSpeaking } from '../lib/speech'
import type { AppStore } from '../lib/store'

type Mode = 'through' | 'repeat'

export default function Shadowing({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const lines = scene.dialogue
  const { settings } = store.data
  const [mode, setMode] = useState<Mode>('through')
  const [times, setTimes] = useState<1 | 3>(1)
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

  /** 1行を再生し、終わったら done(再生にかかった時間ms) を呼ぶ */
  const playLine = (i: number, myGen: number, done: (ms: number) => void) => {
    const rate = RATES[settings.speed]
    let started = Date.now()
    let finishedLine = false
    const finish = () => {
      if (finishedLine || gen.current !== myGen) return
      finishedLine = true
      done(Date.now() - started)
    }
    // onend が来ない端末向けの保険（文字数から長さを見積もる）
    later(finish, (lines[i].ko.length * 280) / rate + 2500)
    setCurrent(i)
    speak(lines[i].ko, {
      rate,
      onStart: () => {
        started = Date.now()
      },
      onEnd: finish,
      onError: () => later(finish, 300),
    })
  }

  const start = () => {
    stop()
    const myGen = ++gen.current
    setRunning(true)
    setFinished(false)
    // 再生順：各行を times 回ずつ
    const order = lines.flatMap((_, i) => Array.from({ length: times }, () => i))
    const step = (k: number) => {
      if (gen.current !== myGen) return
      if (k >= order.length) {
        setRunning(false)
        setCurrent(null)
        setFinished(true)
        store.markShadowed(sceneId)
        return
      }
      playLine(order[k], myGen, (ms) => {
        // 1行ずつモードは、読み上げと同じ長さ（＋少し）の間を空けて自分で言う時間を作る
        const gap = mode === 'repeat' ? Math.max(1200, ms * 1.2) : 500
        later(() => step(k + 1), gap)
      })
    }
    step(0)
  }

  const playOne = (i: number) => {
    stop()
    const myGen = ++gen.current
    playLine(i, myGen, () => setCurrent(null))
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
        <div className="segmented" role="group" aria-label="再生のしかた">
          <button className={mode === 'through' ? 'on' : ''} onClick={() => setMode('through')} disabled={running}>
            通して再生
          </button>
          <button className={mode === 'repeat' ? 'on' : ''} onClick={() => setMode('repeat')} disabled={running}>
            1行ずつ（間あり）
          </button>
        </div>
        <div className="segmented" role="group" aria-label="繰り返し回数">
          <button className={times === 1 ? 'on' : ''} onClick={() => setTimes(1)} disabled={running}>
            各行1回
          </button>
          <button className={times === 3 ? 'on' : ''} onClick={() => setTimes(3)} disabled={running}>
            各行3回
          </button>
        </div>
        <p className="muted small">
          {mode === 'through'
            ? '音声にかぶせるように、少し遅れて同時に声に出そう。'
            : '1行聞いたら、同じ長さの間にまねして言ってみよう。'}
        </p>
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
          <div key={i} className={`bubble-row ${l.speaker === 'A' ? 'left' : 'right'}`}>
            <span className="speaker">{l.speaker}</span>
            <button className={`bubble ${current === i ? 'playing' : ''}`} onClick={() => playOne(i)}>
              <span className="bubble-ko">{l.ko}</span>
            </button>
            <div className="bubble-sub">
              <Reveal key={`k-${i}-${settings.showKana}`} show={settings.showKana} className="bubble-kana">
                {l.kana}
              </Reveal>
              <Reveal key={`j-${i}-${settings.showJa}`} show={settings.showJa} className="bubble-ja">
                {l.ja}
              </Reveal>
            </div>
          </div>
        ))}
      </div>
      <p className="muted small center">吹き出しをタップすると、その行だけ再生します</p>
    </div>
  )
}
