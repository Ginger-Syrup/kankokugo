import { useCallback, useEffect, useRef } from 'react'
import { speak, stopSpeaking } from './speech'

/**
 * 音声を順番につないで再生するための仕組み（シャドーイング・単語の通しで共用）。
 * begin() で新しい再生を始め、返ってきた世代番号を say / later に渡す。
 * stop() や次の begin() で世代が変わると、古い再生の続きは自動で捨てられる。
 * 画面を離れたら自動で止まる。
 */
export function useSequence() {
  const gen = useRef(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }

  const stop = useCallback(() => {
    gen.current++
    clearTimers()
    stopSpeaking()
  }, [])

  useEffect(() => stop, [stop])

  const begin = () => {
    stop()
    return ++gen.current
  }

  const alive = (myGen: number) => gen.current === myGen

  /** 少し待ってから fn を呼ぶ（その間に止められたら呼ばない） */
  const later = (myGen: number, fn: () => void, ms: number) => {
    timers.current.push(
      window.setTimeout(() => {
        if (alive(myGen)) fn()
      }, ms),
    )
  }

  /** 1つ読み上げて、終わったら done を呼ぶ（onend が来ない端末向けに文字数から保険をかける） */
  const say = (text: string, lang: 'ko-KR' | 'ja-JP', rate: number, myGen: number, done: () => void) => {
    let over = false
    const finish = () => {
      if (over || !alive(myGen)) return
      over = true
      done()
    }
    later(myGen, finish, (text.length * (lang === 'ja-JP' ? 200 : 280)) / rate + 2500)
    speak(text, { rate, lang, onEnd: finish, onError: () => later(myGen, finish, 300) })
  }

  return { begin, stop, alive, later, say }
}
