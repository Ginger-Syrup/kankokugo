// ブラウザ標準の音声合成と音声認識をまとめたもの

// 言語ごとに見つけた声を覚えておく（'ko'・'ja' など）
const voiceCache = new Map<string, SpeechSynthesisVoice | null>()

function pickVoice(lang = 'ko-KR'): SpeechSynthesisVoice | null {
  const prefix = lang.slice(0, 2).toLowerCase()
  const cached = voiceCache.get(prefix)
  if (cached) return cached
  const voices = window.speechSynthesis?.getVoices() ?? []
  const v = voices.find((x) => x.lang.replace('_', '-').toLowerCase().startsWith(prefix)) ?? null
  voiceCache.set(prefix, v)
  return v
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => voiceCache.clear()
}

import audioIndex from '../data/audio-index.json'
import { audioKey } from './audioKey'

const hasSynth = typeof window !== 'undefined' && 'speechSynthesis' in window
/** 再生ボタンを出してよいか（mp3 かブラウザ音声のどちらかが使える） */
export const canSpeak = hasSynth || typeof Audio !== 'undefined'

// 再生中の発話を保持しておく（iOS/Chromeでは参照が消えると途中で止まったりイベントが来なくなる）
let current: SpeechSynthesisUtterance | null = null

export type SpeakEvents = { onStart?: () => void; onEnd?: () => void; onError?: (msg: string) => void }
export type SpeakOptions = SpeakEvents & { rate?: number; /** 既定は韓国語 'ko-KR'。日本語は 'ja-JP' */ lang?: string }

export type Speed = 'slow' | 'normal' | 'fast'
export const RATES: Record<Speed, number> = { slow: 0.7, normal: 0.95, fast: 1.25 }
/** 日本語の読み上げ速度（シャドーイングの訳用） */
export const JA_RATES: Record<Speed, number> = { slow: 0.8, normal: 1.05, fast: 1.35 }
export const SPEED_LABELS: Record<Speed, string> = { slow: 'ゆっくり', normal: '普通', fast: '早め' }

function doSpeak(text: string, ev: SpeakOptions) {
  if (!hasSynth) {
    ev.onError?.('unsupported')
    return
  }
  const synth = window.speechSynthesis
  const u = new SpeechSynthesisUtterance(text)
  u.lang = ev.lang ?? 'ko-KR'
  const v = pickVoice(u.lang)
  if (v) u.voice = v
  u.rate = ev.rate ?? RATES.normal
  u.volume = 1
  u.onstart = () => ev.onStart?.()
  u.onend = () => {
    if (current === u) current = null
    ev.onEnd?.()
  }
  u.onerror = (e) => {
    if (current === u) current = null
    ev.onError?.((e as SpeechSynthesisErrorEvent).error ?? 'error')
  }
  current = u
  synth.resume() // 一時停止状態で固まっていることがあるので解除
  synth.speak(u)
}

// ---- mp3（Google Cloud TTS で作った音声）----

/** 作成済みの mp3（scripts/tts-build.mjs が書き出す） */
const available = new Set<string>(Object.values(audioIndex as Record<string, string[]>).flat())
const BASE_RATE: Record<string, number> = { 'ko-KR': RATES.normal, 'ja-JP': JA_RATES.normal }

// iPhone は最初のタップで再生を許可した audio 要素しか自由に鳴らせないので、1つを使い回す
let player: HTMLAudioElement | null = null
let playId = 0
function getPlayer() {
  if (!player) {
    player = new Audio()
    player.preload = 'auto'
  }
  return player
}

/** その文の mp3 があれば URL を返す */
export function audioUrl(text: string, lang = 'ko-KR'): string | null {
  const key = audioKey(lang, text)
  return key && available.has(key) ? `${import.meta.env.BASE_URL}audio/${key}.mp3` : null
}

function playMp3(url: string, text: string, ev: SpeakOptions) {
  const lang = ev.lang ?? 'ko-KR'
  const p = getPlayer()
  const id = ++playId
  const rate = (ev.rate ?? BASE_RATE[lang]) / BASE_RATE[lang]
  let started = false
  p.pause()
  p.onplaying = () => {
    if (id !== playId || started) return
    started = true
    ev.onStart?.()
  }
  p.onended = () => {
    if (id === playId) ev.onEnd?.()
  }
  p.onerror = () => {
    // ファイルが読めなければブラウザ音声で代わりに読む
    if (id === playId) doSpeak(text, ev)
  }
  p.src = url
  p.defaultPlaybackRate = rate
  p.playbackRate = rate
  ;(p as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true
  p.play().catch((e: Error) => {
    if (id === playId) ev.onError?.(e.name || 'play-error')
  })
}

let unlocked = false

export function speak(text: string, ev: SpeakOptions = {}) {
  unlocked = true
  const url = audioUrl(text, ev.lang ?? 'ko-KR')
  if (url) {
    if (hasSynth) window.speechSynthesis.cancel()
    playMp3(url, text, ev)
    return
  }
  if (!hasSynth) return
  if (player) {
    playId++
    player.pause()
  }
  const synth = window.speechSynthesis
  if (synth.speaking || synth.pending) {
    // iOSでは cancel() 直後の speak() が無視されるので、少し待ってから再生する
    synth.cancel()
    setTimeout(() => doSpeak(text, ev), 120)
  } else {
    doSpeak(text, ev)
  }
}

export function stopSpeaking() {
  playId++
  player?.pause()
  if (hasSynth) window.speechSynthesis.cancel()
}

// iOSは最初の再生をユーザー操作の中で行わないと、以降の再生がブロックされる。
// 最初のタップで、無音の発話と無音の audio を流して音声を有効にしておく。
if (typeof window !== 'undefined') {
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
  const unlock = () => {
    window.removeEventListener('touchend', unlock, true)
    window.removeEventListener('click', unlock, true)
    if (unlocked) return
    unlocked = true
    if (available.size > 0) {
      const p = getPlayer()
      const id = ++playId
      p.src = SILENT
      // 直後に本物の再生が始まっていたら止めない
      p.play().then(() => { if (id === playId) p.pause() }).catch(() => {})
    }
    if (hasSynth) {
      const u = new SpeechSynthesisUtterance(' ')
      u.volume = 0
      window.speechSynthesis.speak(u)
    }
  }
  window.addEventListener('touchend', unlock, true)
  window.addEventListener('click', unlock, true)
}

export function voiceInfo() {
  const voices = hasSynth ? window.speechSynthesis.getVoices() : []
  const ko = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ko'))
  return { total: voices.length, ko: ko.map((v) => `${v.name} (${v.lang})`) }
}

// ---- 音声認識 ----

type RecognitionCtor = new () => {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((e: any) => void) | null
  onerror: ((e: any) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}

const Recognition: RecognitionCtor | undefined =
  typeof window !== 'undefined'
    ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    : undefined

export const canRecognize = !!Recognition

/** 韓国語の発話を1回聞き取り、候補文を返す */
export function listenOnce(): { promise: Promise<string[]>; stop: () => void } {
  if (!Recognition) return { promise: Promise.reject(new Error('unsupported')), stop: () => {} }
  const rec = new Recognition()
  rec.lang = 'ko-KR'
  rec.interimResults = false
  rec.maxAlternatives = 3
  const promise = new Promise<string[]>((resolve, reject) => {
    let done = false
    rec.onresult = (e: any) => {
      done = true
      const alts: string[] = []
      const res = e.results[0]
      for (let i = 0; i < res.length; i++) alts.push(res[i].transcript)
      resolve(alts)
    }
    rec.onerror = (e: any) => {
      done = true
      reject(new Error(e.error || 'error'))
    }
    rec.onend = () => {
      if (!done) resolve([])
    }
  })
  rec.start()
  return { promise, stop: () => rec.stop() }
}

// ---- 一致度 ----

function normalize(s: string) {
  return s.replace(/[\s.,!?。、？！~]/g, '')
}

function levenshtein(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
  }
  return dp[a.length][b.length]
}

/** 0〜100の一致度 */
export function similarity(target: string, heard: string): number {
  const a = normalize(target)
  const b = normalize(heard)
  if (!a.length) return 0
  const d = levenshtein(a, b)
  return Math.max(0, Math.round((1 - d / Math.max(a.length, b.length)) * 100))
}
