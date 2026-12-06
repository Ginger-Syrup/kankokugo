import { useCallback, useEffect, useState } from 'react'
import type { Speed } from './speech'

export type Grade = 'again' | 'hard' | 'good'

export type CardState = {
  /** 0 = 覚えはじめ。上がるほど次の復習までの間隔が長くなる */
  level: number
  /** 次に復習する日時（ms） */
  due: number
}

export type Settings = {
  /** 静かモード：発話の代わりにタイル並べ替えで練習 */
  quiet: boolean
  showKana: boolean
  showJa: boolean
  autoPlay: boolean
  speed: Speed
}

export type AppData = {
  cards: Record<string, CardState>
  settings: Settings
  streak: { lastDay: string; count: number }
  /** シーンごとのシャドーイング完了回数 */
  shadowing: Record<string, number>
}

const KEY = 'hanmadi-v1'
const DAY = 24 * 60 * 60 * 1000
/** level ごとの復習間隔（日） */
const INTERVALS = [1, 2, 4, 7, 15, 30, 60]

const initial: AppData = {
  cards: {},
  settings: { quiet: false, showKana: true, showJa: true, autoPlay: true, speed: 'normal' },
  streak: { lastDay: '', count: 0 },
  shadowing: {},
}

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    const d = JSON.parse(raw)
    return { ...initial, ...d, settings: { ...initial.settings, ...d.settings } }
  } catch {
    return initial
  }
}

function today() {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

function bumpStreak(s: AppData['streak']): AppData['streak'] {
  const t = today()
  if (s.lastDay === t) return s
  const y = new Date(Date.now() - DAY)
  const yesterday = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`
  return { lastDay: t, count: s.lastDay === yesterday ? s.count + 1 : 1 }
}

/** 今日の終わり（この時刻までに期限が来るものは今日の復習対象） */
function endOfToday() {
  const d = new Date()
  d.setHours(23, 59, 59, 999)
  return d.getTime()
}

export function isDue(c: CardState | undefined) {
  return !!c && c.due <= endOfToday()
}

export function useAppData() {
  const [data, setData] = useState<AppData>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data))
  }, [data])

  /** 「覚える」で見たフレーズを復習対象に登録 */
  const markSeen = useCallback((id: string) => {
    setData((d) => {
      if (d.cards[id]) return d
      return {
        ...d,
        cards: { ...d.cards, [id]: { level: 0, due: Date.now() } },
        streak: bumpStreak(d.streak),
      }
    })
  }, [])

  const grade = useCallback((id: string, g: Grade) => {
    setData((d) => {
      const cur = d.cards[id] ?? { level: 0, due: Date.now() }
      let level = cur.level
      let due: number
      if (g === 'again') {
        level = 0
        due = Date.now() // 今日中にもう一度
      } else if (g === 'hard') {
        level = Math.max(0, level - 1)
        due = Date.now() + INTERVALS[level] * DAY
      } else {
        level = Math.min(INTERVALS.length - 1, level + 1)
        due = Date.now() + INTERVALS[level] * DAY
      }
      return {
        ...d,
        cards: { ...d.cards, [id]: { level, due } },
        streak: bumpStreak(d.streak),
      }
    })
  }, [])

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setData((d) => ({ ...d, settings: { ...d.settings, ...patch } }))
  }, [])

  const markShadowed = useCallback((sceneId: string) => {
    setData((d) => ({
      ...d,
      shadowing: { ...d.shadowing, [sceneId]: (d.shadowing[sceneId] ?? 0) + 1 },
      streak: bumpStreak(d.streak),
    }))
  }, [])

  return { data, markSeen, grade, setSettings, markShadowed }
}

export type AppStore = ReturnType<typeof useAppData>
