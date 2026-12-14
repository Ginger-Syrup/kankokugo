// 読み上げ音声（mp3）のファイル名を決める。スクリプト（scripts/tts-build.mjs）とアプリの両方で使う。

/** 使う声（Google Cloud Text-to-Speech） */
export const VOICES = {
  'ko-KR': 'ko-KR-Chirp3-HD-Algenib',
  'ja-JP': 'ja-JP-Chirp3-HD-Algenib',
} as const

export type AudioLang = keyof typeof VOICES

/** FNV-1a（32bit）。言語・声・文字列が同じなら同じ値になる */
function fnv1a(s: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

/** mp3 のファイル名（拡張子なし） */
export function audioKey(lang: string, text: string): string | null {
  const voice = VOICES[lang as AudioLang]
  if (!voice) return null
  return fnv1a(`${lang}|${voice}|${text}`)
}

/** 単語の日本語訳を読み上げ用の文字にする（「〜階」の「〜」などは読ませない） */
export function jaSpeechText(ja: string): string {
  return ja.replace(/[〜～]/g, '').trim()
}
