// 指定したシーンで読み上げる文を集める（scripts/tts-build.mjs から rolldown でまとめて呼ぶ）
import { scenes } from '../src/data/scenes'
import { audioKey, jaSpeechText, VOICES, type AudioLang } from '../src/lib/audioKey'

export type AudioItem = { key: string; lang: AudioLang; voice: string; text: string }

export function collect(sceneIds: string[]): Record<string, AudioItem[]> {
  const out: Record<string, AudioItem[]> = {}
  for (const id of sceneIds) {
    const scene = scenes.find((s) => s.id === id)
    if (!scene) throw new Error(`シーン「${id}」が見つかりません。使えるid：${scenes.map((s) => s.id).join(', ')}`)
    const items = new Map<string, AudioItem>()
    const add = (lang: AudioLang, text: string) => {
      const key = audioKey(lang, text)!
      items.set(key, { key, lang, voice: VOICES[lang], text })
    }
    for (const w of scene.words) {
      add('ko-KR', w.ko)
      add('ja-JP', jaSpeechText(w.ja)) // 単語一覧の「通し」で読む日本語訳
      for (const e of w.examples) add('ko-KR', e.ko)
      for (const r of w.related ?? []) add('ko-KR', r.ko)
    }
    for (const l of scene.dialogue) {
      add('ko-KR', l.ko)
      add('ja-JP', l.ja) // シャドーイングの「通し」で読む日本語訳
    }
    out[id] = [...items.values()]
  }
  return out
}
