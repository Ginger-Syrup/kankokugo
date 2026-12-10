// Google Cloud Text-to-Speech の声を聴き比べるためのmp3を作るスクリプト。
// 使い方：.env.local に GOOGLE_TTS_API_KEY=... を書いてから
//   node scripts/tts-compare.mjs
// 出力：public/voice-compare/<声の名前>/<文id>.mp3 と public/voice-compare/manifest.json
// 無料枠のある声（Chirp 3 HD・Neural2）だけを使う。

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'voice-compare')
const API = 'https://texttospeech.googleapis.com/v1'

// 比べる文（レッスン1・2から）
const sentences = [
  { id: 'k1', lang: 'ko-KR', text: '기다리다', ja: '待つ（単語）' },
  { id: 'k2', lang: 'ko-KR', text: '입국 심사는 오래 걸립니까?', ja: '入国審査は時間がかかりますか？' },
  { id: 'k3', lang: 'ko-KR', text: '이 호텔에 삼 일 묵습니다.', ja: 'このホテルに3日泊まります。' },
  { id: 'k4', lang: 'ko-KR', text: '안녕하십니까. 여권 보여 주세요.', ja: 'こんにちは。パスポートを見せてください。' },
  { id: 'k5', lang: 'ko-KR', text: '와이파이 비밀번호가 뭐예요?', ja: 'Wi-Fiのパスワードは何ですか？' },
  { id: 'j1', lang: 'ja-JP', text: 'パスポートを見せてください。', ja: '（シャドーイングの日本語訳用）' },
  { id: 'j2', lang: 'ja-JP', text: 'ミョンドンのホテルです。', ja: '（シャドーイングの日本語訳用）' },
]

async function readKey() {
  let raw
  try {
    raw = await readFile(join(root, '.env.local'), 'utf8')
  } catch {
    throw new Error('.env.local が見つかりません。')
  }
  const m = raw.match(/^GOOGLE_TTS_API_KEY=(.*)$/m)
  const key = m?.[1]?.trim()
  if (!key) throw new Error('.env.local の GOOGLE_TTS_API_KEY= の後ろにAPIキーを貼って保存してください。')
  return key
}

async function api(path, key, body) {
  const res = await fetch(`${API}/${path}${path.includes('?') ? '&' : '?'}key=${encodeURIComponent(key)}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = json?.error?.message ?? res.statusText
    throw new Error(`APIエラー（${res.status}）：${msg}`)
  }
  return json
}

const family = (name) => (name.includes('Chirp3-HD') ? 'Chirp 3 HD' : name.includes('Neural2') ? 'Neural2' : 'その他')

function pick(voices, fam, gender, n) {
  return voices
    .filter((v) => family(v.name) === fam && (!gender || v.ssmlGender === gender))
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, n)
}

async function main() {
  const key = await readKey()

  const ko = (await api('voices?languageCode=ko-KR', key)).voices ?? []
  const ja = (await api('voices?languageCode=ja-JP', key)).voices ?? []

  const chosen = [
    ...pick(ko, 'Chirp 3 HD', 'FEMALE', 2),
    ...pick(ko, 'Chirp 3 HD', 'MALE', 2),
    ...pick(ko, 'Neural2', null, 10),
    ...pick(ja, 'Chirp 3 HD', 'FEMALE', 1),
  ].map((v) => ({ name: v.name, lang: v.languageCodes[0], family: family(v.name), gender: v.ssmlGender }))

  if (chosen.filter((v) => v.lang === 'ko-KR').length === 0) throw new Error('韓国語の Chirp 3 HD／Neural2 の声が見つかりませんでした。')
  console.log('使う声：')
  for (const v of chosen) console.log(`  ${v.name}（${v.family}・${v.gender}）`)

  let chars = 0
  for (const v of chosen) {
    await mkdir(join(outDir, v.name), { recursive: true })
    for (const s of sentences.filter((x) => x.lang === v.lang)) {
      const res = await api('text:synthesize', key, {
        input: { text: s.text },
        voice: { languageCode: v.lang, name: v.name },
        audioConfig: { audioEncoding: 'MP3' },
      })
      await writeFile(join(outDir, v.name, `${s.id}.mp3`), Buffer.from(res.audioContent, 'base64'))
      chars += s.text.length
      process.stdout.write('.')
    }
  }
  process.stdout.write('\n')

  await writeFile(
    join(outDir, 'manifest.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), sentences, voices: chosen }, null, 2) + '\n',
  )
  console.log(`完了：${chosen.length}つの声で作成（使った文字数 約${chars}字）`)
  console.log('出力先：public/voice-compare/')
}

main().catch((e) => {
  console.error('失敗しました：' + e.message)
  process.exit(1)
})
