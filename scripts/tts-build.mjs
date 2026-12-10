// 指定したシーンの読み上げ音声を Google Cloud Text-to-Speech で mp3 にする。
// 使い方：npm run tts -- hotel        （複数なら：npm run tts -- hotel airport）
// - APIキーは .env.local の GOOGLE_TTS_API_KEY（コミットしない）
// - 出力：public/audio/<キー>.mp3、src/data/audio-index.json（シーンごとのキー一覧）
// - すでにある mp3 は作らない（差分だけ）。対象シーンで使われなくなった mp3 は消す

import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, unlink, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { rolldown } from 'rolldown'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const audioDir = join(root, 'public', 'audio')
const indexPath = join(root, 'src', 'data', 'audio-index.json')
const API = 'https://texttospeech.googleapis.com/v1'

async function readKey() {
  const raw = await readFile(join(root, '.env.local'), 'utf8').catch(() => '')
  const key = raw.match(/^GOOGLE_TTS_API_KEY=(.*)$/m)?.[1]?.trim()
  if (!key) throw new Error('.env.local の GOOGLE_TTS_API_KEY= の後ろにAPIキーを貼って保存してください。')
  return key
}

/** 通信が一時的に失敗したときは少し待って再試行する（APIのエラー応答は再試行しない） */
async function synthesize(key, item) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await synthesizeOnce(key, item)
    } catch (e) {
      const network = e instanceof TypeError // fetch failed など
      if (!network || attempt >= 3) throw e
      process.stdout.write('↻')
      await new Promise((r) => setTimeout(r, 2000 * attempt))
    }
  }
}

async function synthesizeOnce(key, item) {
  const res = await fetch(`${API}/text:synthesize?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text: item.text },
      voice: { languageCode: item.lang, name: item.voice },
      audioConfig: { audioEncoding: 'MP3' },
    }),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(`APIエラー（${res.status}）：${json?.error?.message ?? res.statusText}（文：${item.text}）`)
  return Buffer.from(json.audioContent, 'base64')
}

/** アプリのデータ（TypeScript）から読み上げる文を集める */
async function collectTexts(sceneIds) {
  const tmp = join(root, 'node_modules', '.tts-tmp')
  await mkdir(tmp, { recursive: true })
  const outFile = join(tmp, 'collect.mjs')
  const bundle = await rolldown({ input: join(root, 'scripts', 'collect-texts.ts'), platform: 'node', logLevel: 'silent' })
  await bundle.write({ file: outFile, format: 'esm' })
  await bundle.close()
  const mod = await import(pathToFileURL(outFile).href + `?t=${Date.now()}`)
  const result = mod.collect(sceneIds)
  await rm(tmp, { recursive: true, force: true })
  return result
}

async function main() {
  const sceneIds = process.argv.slice(2)
  if (sceneIds.length === 0) throw new Error('シーンidを指定してください（例：npm run tts -- hotel）')

  const byScene = await collectTexts(sceneIds)
  const index = existsSync(indexPath) ? JSON.parse(await readFile(indexPath, 'utf8')) : {}
  await mkdir(audioDir, { recursive: true })

  const items = Object.values(byScene).flat()
  const todo = items.filter((it) => !existsSync(join(audioDir, `${it.key}.mp3`)))
  console.log(`対象：${sceneIds.join(', ')}（${items.length}件、新しく作る ${todo.length}件）`)

  let key = null
  let chars = 0
  for (const it of todo) {
    key ??= await readKey()
    await writeFile(join(audioDir, `${it.key}.mp3`), await synthesize(key, it))
    chars += it.text.length
    process.stdout.write('.')
  }
  if (todo.length) process.stdout.write('\n')

  // インデックスを更新し、どのシーンからも使われなくなった mp3 を消す
  for (const [id, list] of Object.entries(byScene)) index[id] = list.map((it) => it.key).sort()
  const used = new Set(Object.values(index).flat())
  const before = Object.values(JSON.parse(existsSync(indexPath) ? await readFile(indexPath, 'utf8') : '{}')).flat()
  let removed = 0
  for (const k of before) {
    if (!used.has(k) && existsSync(join(audioDir, `${k}.mp3`))) {
      await unlink(join(audioDir, `${k}.mp3`))
      removed++
    }
  }
  const sorted = Object.fromEntries(Object.keys(index).sort().map((k) => [k, index[k]]))
  await writeFile(indexPath, JSON.stringify(sorted, null, 2) + '\n')

  console.log(`完了：新規 ${todo.length}件（約${chars}字）・削除 ${removed}件`)
}

main().catch((e) => {
  console.error('失敗しました：' + e.message)
  process.exit(1)
})
