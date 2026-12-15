import { basicCategories, basicWords } from './basics'

/** 例文の中でタップすると解説が出る部分 */
export type GrammarPoint = {
  /** ko の中の該当部分。points は文中の出現順に並べる（前から順に探す） */
  match: string
  title: string
  body: string
  /** 文法資料のトピックid（src/data/grammar.ts） */
  ref?: string
  /** 動詞・形容詞の活用なら原形（例：묵다）。シートに「原形 → 活用形」を表示する */
  base?: string
}

export type Sentence = { id: string; ko: string; kana: string; ja: string; points?: GrammarPoint[] }

/** 類義語（syn）・対義語（ant） */
export type RelatedWord = { type: 'syn' | 'ant'; ko: string; kana: string; ja: string }

/** 品詞。動詞・形容詞は ko を原形（〜다）で持つ */
export type PartOfSpeech = 'noun' | 'verb' | 'adj' | 'expr'

export type VocabWord = {
  id: string
  pos?: PartOfSpeech
  ko: string
  kana: string
  ja: string
  note?: string
  grammar?: { title: string; body: string }
  related?: RelatedWord[]
  examples: [Sentence, Sentence]
}

/** 会話文の1行。key=true の行が「② 例文（重要文）」になる */
export type DialogueLine = {
  id: string
  speaker: 'A' | 'B'
  ko: string
  kana: string
  ja: string
  key?: boolean
  points?: GrammarPoint[]
}

export type Scene = {
  id: string
  title: string
  description: string
  words: VocabWord[]
  dialogue: DialogueLine[]
}

// ---- よく使う文法ポイント ----
const P = {
  jeo: { match: '저', title: '저：私（丁寧）', body: '目上や初対面の人に使う「私」。親しい相手には 나。', ref: 'pronoun-personal' },
  neun: { match: '는', title: '는：〜は', body: 'パッチム（下の子音）がない語には 는、ある語には 은 が付く。저＋는 → 저는。', ref: 'particle-eun-neun' },
  do: { match: '도', title: '도：〜も', body: '名詞の後ろに付けて「〜も」。저＋도 → 저도（私も）。', ref: 'particle-do' },
  yeyo: { match: '예요', title: '예요：〜です', body: 'パッチムがない名詞には 예요、ある名詞には 이에요 を付ける。다나카＋예요。', ref: 'g-yeyo' },
  imnida: { match: '입니다', title: '입니다：〜です（かしこまった形）', body: '名詞に付ける「〜です」の一番丁寧な形。自己紹介や接客で使う。', ref: 'conj-copula' },
  seumnida: { match: '습니다', title: '-습니다：かしこまった丁寧語尾', body: 'パッチムのある語幹には 습니다、ない語幹には ㅂ니다。먹다 → 먹습니다。', ref: 'conj-hamnida' },
  past: { match: '었', title: '-었-：過去', body: '語幹に 았/었 を挟むと過去形。먹다 → 먹었습니다（食べました）。', ref: 'conj-past' },
  nim: { match: '님', title: '님：〜様', body: '職業や肩書きに付けて敬意を表す。선생님（先生）、사장님（社長・店主）。' },
  seyo: { match: '세요', title: '-세요：〜してください／〜なさいます', body: '尊敬の 시 ＋ 어요 がまとまった形。가다 → 가세요（行ってください）。', ref: 'conj-honorific' },
  eun: { match: '은', title: '은：〜は', body: 'パッチム（下の子音）がある語には 은、ない語には 는。목적＋은 → 목적은。', ref: 'particle-eun-neun' },
  imnikka: { match: '입니까', title: '입니까?：〜ですか', body: '名詞＋입니까? で「〜ですか」。입니다 の 다 を 까 に変えるだけ。', ref: 'conj-copula' },
  anida: { match: '이 아닙니다', title: '이 아닙니다：〜ではありません', body: 'パッチムがある名詞には 이 아닙니다、ない名詞には 가 아닙니다。', ref: 'g-anida' },
  itseumnida: { match: '있습니다', title: '있습니다：あります・います', body: '있다（ある・いる）＋습니다。パッチムのある語幹には 습니다 が付く。', ref: 'conj-hamnida' },
  seumnikka: { match: '습니까', title: '-습니까?：〜ますか', body: '있다 ＋ 습니까? → 있습니까?（いますか・ありますか）。습니다 の 다 を 까 に変える。', ref: 'conj-hamnida' },
  myJe: { match: '제', title: '제：私の', body: '저의（私の）が縮まった形。제 여권（私のパスポート）。', ref: 'pronoun-personal' },
  jeogi: { match: '저기', title: '저기：あそこ', body: '여기（ここ）・거기（そこ）・저기（あそこ）。', ref: 'pronoun-demonstrative' },
  juseyo: { match: '주세요', title: '-아/어 주세요：〜してください', body: '보다（見る）→ 보여 주세요（見せてください）。今は決まり文句として覚えよう。くわしくはレッスン3で。', ref: 'g-juseyo' },
}

// ---- L2 の文法ポイント ----
const L2 = {
  i: { match: '이', title: '이：〜が', body: 'パッチムがある語には 이、ない語には 가。예약＋이 → 예약이。', ref: 'particle-i-ga' },
  ga: { match: '가', title: '가：〜が', body: 'パッチムがない語には 가、ある語には 이。비밀번호＋가。', ref: 'particle-i-ga' },
  ieyo: { match: '이에요', title: '이에요：〜です', body: 'パッチムがある名詞には 이에요、ない名詞には 예요。입니다 よりやわらかい言い方。', ref: 'g-yeyo' },
  e: { match: '에', title: '에：〜に（場所）', body: '있다（ある・いる）と一緒に「〜にあります」。이 층에 있습니다（2階にあります）。', ref: 'particle-e' },
  ui: { match: '의', title: '의：〜の', body: '発音は［에］になることが多い。호텔의［호테레］。会話では省略されることも多い。', ref: 'particle-ui' },
  eopseumnida: { match: '없습니다', title: '없습니다：ありません', body: '없다（ない・いない）＋습니다。있습니다 の反対。発音は［업씀니다］。', ref: 'conj-hamnida' },
} satisfies Record<string, GrammarPoint>

const thisRoom = { match: '이', title: '이：この', body: '이（この）・그（その）・저（あの）。', ref: 'pronoun-demonstrative' } satisfies GrammarPoint

/** 漢数詞の文法ポイント */
const sino = (word: string, ja: string): GrammarPoint => ({
  match: word,
  title: `${word}：${ja}`,
  body: '漢数詞。部屋番号・階・暗証番号などは漢数詞で言う。一覧は「基本単語 › 漢数詞」で。',
  ref: 'g-sino-numbers',
})

/**
 * 합니다体（-ㅂ니다/습니다）の活用ポイント。
 * 例：hamnida('묵다', '묵습니다', '泊まります') → 「原形 묵다 → 語幹 묵 ＋ 습니다」
 */
function hamnida(base: string, form: string, ja: string, note = ''): GrammarPoint {
  const stem = base.slice(0, -1)
  const q = form.endsWith('까')
  const hasBatchim = form.includes('습니')
  const ending = hasBatchim ? (q ? '습니까?' : '습니다') : q ? 'ㅂ니까?' : 'ㅂ니다'
  const rule = hasBatchim
    ? '語幹にパッチムがあるので 습니다 を付ける。'
    : '語幹にパッチムがないので ㅂ を語幹の下にくっつけて ㅂ니다 にする。'
  return {
    match: form,
    base,
    title: `${form}：${ja}`,
    body: `原形 ${base} → 語幹 ${stem} ＋ ${ending} → ${form}。${rule}${note}`,
    ref: 'conj-hamnida',
  }
}

/** 疑問詞の文法ポイント */
const qw = (word: string, ja: string): GrammarPoint => ({
  match: word,
  title: `${word}：${ja}`,
  body: '疑問詞。文末を 까?／요? にすると疑問文になる。一覧は「基本単語 › 疑問詞」で。',
  ref: 'g-question-words',
})

// ---- L3 の文法ポイント ----
const L3 = {
  eul: { match: '을', title: '을：〜を', body: 'パッチムがある語には 을、ない語には 를。얼음＋을 → 얼음을。', ref: 'particle-eul-reul' },
  reul: { match: '를', title: '를：〜を', body: 'パッチムがない語には 를、ある語には 을。커피＋를 → 커피를。', ref: 'particle-eul-reul' },
  hago: { match: '하고', title: '하고：〜と', body: '名詞と名詞をつなぐ「〜と」。パッチムに関係なく 하고。会話で一番よく使う。', ref: 'particle-wa-gwa' },
  rang: { match: '랑', title: '랑：〜と（親しい会話）', body: 'パッチムがない語には 랑、ある語には 이랑。친구＋랑 → 친구랑（友だちと）。', ref: 'particle-wa-gwa' },
  jusNoun: {
    match: '주세요', base: '주다', title: '주세요：ください',
    body: '原形 주다（くれる）＋세요。名詞のあとに置くと「〜をください」。을/를 は省くことが多い。動詞に付ける -아/어 주세요 は「〜してください」。',
    ref: 'g-juseyo',
  },
  yeogiseo: { match: '여기서', title: '여기서：ここで', body: '여기（ここ）＋에서（〜で）が縮まった形。カフェでは「店内で」の意味になる。에서 はレッスン4で。' },
  jom: { match: '좀', title: '좀：ちょっと', body: '조금（少し）の縮まった形。お願いの文に入れると言い方がやわらかくなる。' },
  deo: { match: '더', title: '더：もっと', body: '比べて「もっと・より」。좀 더 で「もう少し」。' },
  jeongmal: { match: '정말', title: '정말：本当に', body: '程度を強める副詞。会話では 진짜 もよく使う。' },
  neomu: { match: '너무', title: '너무：〜すぎる・とても', body: '「度が過ぎる」が元の意味。会話では「とても」の意味でも使う。' },
  geureom: { match: '그럼', title: '그럼：じゃあ・それなら', body: '그러면（そうしたら）の縮まった形。' },
  jeogiyo: { match: '저기요', title: '저기요：すみません（呼びかけ）', body: '店員さんを呼ぶときの言い方。저기（あそこ）＋요。' },
  jamkkanman: { match: '잠깐만', title: '잠깐만：少しだけ', body: '잠깐（少しの間）＋만（〜だけ）。잠깐만요 だけで「少々お待ちください」。' },
} satisfies Record<string, GrammarPoint>

/** 固有数詞の文法ポイント */
const native = (word: string, ja: string): GrammarPoint => ({
  match: word,
  title: `${word}：${ja}`,
  body: '固有数詞。個数・杯数・人数は 하나・둘・셋… で数える。後ろに 잔・개・명 などが付くと 하나→한、둘→두、셋→세、넷→네 に変わる。一覧は「基本単語 › 固有数詞」で。',
  ref: 'g-native-numbers',
})

const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
/** ハングル1文字の中声（母音）とパッチムの有無 */
function syllable(ch: string) {
  const code = ch.charCodeAt(0) - 0xac00
  return { vowel: JUNG[Math.floor(code / 28) % 21], batchim: code % 28 !== 0 }
}

/**
 * 해요体（-아요/어요）の活用ポイント。
 * 例：haeyo('마시다', '마셔요', '飲みます') → 「原形 마시다 → 語幹 마시 ＋ 어요 → 마셔요（縮まる）」
 */
function haeyo(base: string, form: string, ja: string, note = ''): GrammarPoint {
  const stem = base.slice(0, -1)
  let body: string
  if (stem.endsWith('하')) {
    body = `原形 ${base} → 語幹 ${stem} → ${form}。〜하다 は 해요 になる（하다 だけの特別な形）。`
  } else {
    const { vowel } = syllable(stem.slice(-1))
    const bright = vowel === 'ㅏ' || vowel === 'ㅗ' || vowel === 'ㅑ'
    const end = bright ? '아요' : '어요'
    const rule = bright ? `語幹の最後の母音が ${vowel} なので 아요 を付ける。` : `語幹の最後の母音が ${vowel}（ㅏ・ㅗ 以外）なので 어요 を付ける。`
    const merged =
      stem + end === form
        ? ''
        : vowel === 'ㅏ' && !syllable(stem.slice(-1)).batchim
          ? `${stem}＋아요 は同じ母音 ㅏ が重なるので、아 が消えて ${form}。`
          : `${stem}＋${end} が縮まって ${form}。`
    body = `原形 ${base} → 語幹 ${stem} ＋ ${end} → ${form}。${rule}${merged}`
  }
  return { match: form, base, title: `${form}：${ja}`, body: body + note, ref: 'conj-haeyo' }
}

/** -아/어 주세요（〜してください）。form は「넣어 주세요」のように渡す */
function juseyo(base: string, form: string, ja: string, note = ''): GrammarPoint {
  const aeo = form.split(' ')[0]
  return {
    match: form,
    base,
    title: `${form}：${ja}`,
    body: `原形 ${base} → 해요体 ${aeo}요 → 요 を取って ${aeo} ＋ 주세요。「〜してください」とお願いする言い方。${note}`,
    ref: 'g-juseyo',
  }
}

/** -(으)ㄹ게요（〜しますね）。form は「마실게요」のように渡す */
function lgeyo(base: string, form: string, ja: string, note = ''): GrammarPoint {
  const stem = base.slice(0, -1)
  const { batchim } = syllable(stem.slice(-1))
  const rule = batchim ? '語幹にパッチムがあるので 을게요 を付ける。' : '語幹にパッチムがないので ㄹ を語幹の下にくっつけて ㄹ게요。'
  return {
    match: form,
    base,
    title: `${form}：${ja}`,
    body: `原形 ${base} → 語幹 ${stem} ＋ ${batchim ? '을게요' : 'ㄹ게요'} → ${form}。相手に「（私が）〜しますね」と伝える言い方。${rule}게 は［께］と発音する。${note}`,
    ref: 'g-lgeyo',
  }
}

export const scenes: Scene[] = [
  {
    id: 'greeting',
    title: 'あいさつ',
    description: '出会いから別れまでの基本のひとこと',
    words: [
      {
        id: 'greeting-01',
        ko: '안녕하세요',
        kana: 'アンニョンハセヨ',
        ja: 'こんにちは',
        note: '朝・昼・夜いつでも使える基本のあいさつ。',
        grammar: {
          title: '-세요：ていねいな言い方',
          body: '안녕（安寧＝元気・無事）＋하세요（〜でいらっしゃいます）。直訳すると「お元気でいらっしゃいますか」。',
        },
        related: [
          { type: 'syn', ko: '안녕', kana: 'アンニョン', ja: 'やあ／バイバイ（親しい相手に）' },
          { type: 'syn', ko: '안녕하십니까', kana: 'アンニョンハシムニッカ', ja: 'こんにちは（よりかしこまった形）' },
        ],
        examples: [
          {
            id: 'greeting-01-ex1',
            ko: '안녕하세요, 저는 다나카예요.',
            kana: 'アンニョンハセヨ、チョヌン タナカエヨ',
            ja: 'こんにちは、私は田中です。',
            points: [P.jeo, P.neun, P.yeyo],
          },
          {
            id: 'greeting-01-ex2',
            ko: '선생님, 안녕하세요?',
            kana: 'ソンセンニム、アンニョンハセヨ',
            ja: '先生、こんにちは。',
            points: [P.nim],
          },
        ],
      },
      {
        id: 'greeting-02',
        ko: '안녕히 가세요',
        kana: 'アンニョンイ カセヨ',
        ja: 'さようなら（去る人に）',
        note: '相手が帰るとき、見送る側が言う。',
        grammar: {
          title: '去る人と残る人で言い分ける',
          body: '相手が去る → 가세요（行ってください）。自分が去って相手が残る → 계세요（いてください）。',
        },
        related: [
          { type: 'ant', ko: '안녕히 계세요', kana: 'アンニョンイ ケセヨ', ja: 'さようなら（残る人に）' },
          { type: 'syn', ko: '잘 가', kana: 'チャル ガ', ja: 'じゃあね（親しい相手を見送るとき）' },
        ],
        examples: [
          {
            id: 'greeting-02-ex1',
            ko: '조심해서 안녕히 가세요.',
            kana: 'チョシメソ アンニョンイ カセヨ',
            ja: '気をつけてお帰りください。',
            points: [
              { match: '해서', title: '-아서／어서：〜して', body: '前の動作に続けて次を言う形。조심하다（気をつける）→ 조심해서（気をつけて）。하다 は 해서 になる。', ref: 'conj-aseo' },
              P.seyo,
            ],
          },
          {
            id: 'greeting-02-ex2',
            ko: '내일 봐요. 안녕히 가세요.',
            kana: 'ネイル バヨ。アンニョンイ カセヨ',
            ja: 'また明日。さようなら。',
            points: [
              { match: '봐요', title: '봐요：会いましょう', body: '보다（見る・会う）＋아요 → 보아요 が縮まって 봐요。「また明日ね」の決まり文句。', ref: 'conj-haeyo' },
              P.seyo,
            ],
          },
        ],
      },
      {
        id: 'greeting-03',
        ko: '안녕히 계세요',
        kana: 'アンニョンイ ケセヨ',
        ja: 'さようなら（残る人に）',
        note: '自分が店や家を出るとき、残る相手に言う。',
        grammar: {
          title: '去る人と残る人で言い分ける',
          body: '相手が去る → 가세요（行ってください）。自分が去って相手が残る → 계세요（いてください）。',
        },
        related: [
          { type: 'ant', ko: '안녕히 가세요', kana: 'アンニョンイ カセヨ', ja: 'さようなら（去る人に）' },
          { type: 'syn', ko: '잘 있어', kana: 'チャリッソ', ja: 'じゃあね（親しい相手と別れるとき）' },
        ],
        examples: [
          {
            id: 'greeting-03-ex1',
            ko: '잘 먹었습니다. 안녕히 계세요.',
            kana: 'チャル モゴッスムニダ。アンニョンイ ケセヨ',
            ja: 'ごちそうさまでした。さようなら。',
            points: [P.past, P.seumnida],
          },
          {
            id: 'greeting-03-ex2',
            ko: '사장님, 안녕히 계세요.',
            kana: 'サジャンニム、アンニョンイ ケセヨ',
            ja: '（お店の）ご主人、さようなら。',
            points: [P.nim],
          },
        ],
      },
      {
        id: 'greeting-04',
        ko: '감사합니다',
        kana: 'カムサハムニダ',
        ja: 'ありがとうございます',
        grammar: {
          title: '-ㅂ니다／-습니다：かしこまった丁寧形',
          body: '감사（感謝）＋합니다（します）。接客・初対面などで使う一番丁寧な語尾。',
        },
        related: [
          { type: 'syn', ko: '고맙습니다', kana: 'コマプスムニダ', ja: 'ありがとうございます（固有語の言い方）' },
          { type: 'syn', ko: '고마워요', kana: 'コマウォヨ', ja: 'ありがとう（やわらかい言い方）' },
        ],
        examples: [
          {
            id: 'greeting-04-ex1',
            ko: '도와주셔서 감사합니다.',
            kana: 'トワジュショソ カムサハムニダ',
            ja: '手伝ってくださってありがとうございます。',
            points: [
              { match: '주셔서', title: '-아 주셔서：〜してくださって', body: '돕다（手伝う）→ 도와（手伝って）＋주시다（くださる）＋어서（〜して）。お礼の理由を言うときの定番。', ref: 'conj-aseo' },
              { match: '합니다', title: '합니다：します', body: '하다（する）のかしこまった丁寧形。', ref: 'conj-hamnida' },
            ],
          },
          {
            id: 'greeting-04-ex2',
            ko: '선물 정말 감사합니다.',
            kana: 'ソンムル チョンマル カムサハムニダ',
            ja: 'プレゼント、本当にありがとうございます。',
            points: [{ match: '정말', title: '정말：本当に', body: '強調の副詞。会話では 진짜（マジで）もよく使う。' }],
          },
        ],
      },
      {
        id: 'greeting-05',
        ko: '죄송합니다',
        kana: 'チェソンハムニダ',
        ja: '申し訳ありません',
        grammar: {
          title: '名詞＋하다＝〜する',
          body: '죄송（恐縮）＋하다。감사하다、공부하다（勉強する）のように、名詞に 하다 を付けると動詞・形容詞になる。',
        },
        related: [
          { type: 'syn', ko: '미안합니다', kana: 'ミアナムニダ', ja: 'すみません（죄송합니다より軽い）' },
          { type: 'syn', ko: '미안해요', kana: 'ミアネヨ', ja: 'ごめんなさい' },
        ],
        examples: [
          {
            id: 'greeting-05-ex1',
            ko: '늦어서 죄송합니다.',
            kana: 'ヌジョソ チェソンハムニダ',
            ja: '遅れてすみません。',
            points: [
              { match: '어서', title: '-아서／어서：〜なので（理由）', body: '늦다（遅れる）＋어서 → 늦어서（遅れて）。謝る理由・お礼の理由によく使う。', ref: 'conj-aseo' },
            ],
          },
          {
            id: 'greeting-05-ex2',
            ko: '죄송합니다, 잠깐만요.',
            kana: 'チェソンハムニダ、チャムカンマニョ',
            ja: 'すみません、ちょっと待ってください。',
            points: [
              { match: '만요', title: '만＋요：〜だけ（です）', body: '잠깐（少しの間）＋만（だけ）＋요（丁寧）。「ちょっとだけ（待って）」の意味の決まり文句。' },
            ],
          },
        ],
      },
      {
        id: 'greeting-06',
        ko: '괜찮아요',
        kana: 'ケンチャナヨ',
        ja: '大丈夫です',
        note: '語尾を上げると「大丈夫ですか？」になる。',
        grammar: {
          title: '-아요／-어요：やわらかい丁寧形',
          body: '日常会話で一番よく使う丁寧語尾。同じ形のまま、語尾を上げれば疑問文になる。',
        },
        related: [
          { type: 'syn', ko: '문제없어요', kana: 'ムンジェオプソヨ', ja: '問題ないです' },
          { type: 'ant', ko: '안 괜찮아요', kana: 'アン ケンチャナヨ', ja: '大丈夫じゃないです' },
        ],
        examples: [
          {
            id: 'greeting-06-ex1',
            ko: '괜찮아요? 많이 아파요?',
            kana: 'ケンチャナヨ？ マニ アパヨ？',
            ja: '大丈夫ですか？とても痛いですか？',
            points: [
              { match: '아요', title: '-아요？：〜ですか', body: '해요体は語尾を上げるだけで疑問文になる。괜찮다 → 괜찮아요？', ref: 'conj-haeyo' },
              { match: '아파요', title: '아파요：痛いです（ㅡ脱落）', body: '아프다（痛い）は語幹の ㅡ が落ちて 아파요 になる。바쁘다 → 바빠요（忙しいです）も同じ。', ref: 'conj-irregular' },
            ],
          },
          {
            id: 'greeting-06-ex2',
            ko: '네, 저는 괜찮아요.',
            kana: 'ネ、チョヌン ケンチャナヨ',
            ja: 'はい、私は大丈夫です。',
            points: [P.jeo, P.neun],
          },
        ],
      },
      {
        id: 'greeting-07',
        ko: '처음 뵙겠습니다',
        kana: 'チョウム ペプケッスムニダ',
        ja: 'はじめまして',
        grammar: {
          title: '-겠-：控えめな気持ち',
          body: '처음（初めて）＋뵙다（お目にかかる）＋겠＋습니다。겠 は話し手の意志や控えめな気持ちを表す。',
        },
        related: [
          { type: 'syn', ko: '반갑습니다', kana: 'パンガプスムニダ', ja: 'お会いできてうれしいです（かしこまった形）' },
        ],
        examples: [
          {
            id: 'greeting-07-ex1',
            ko: '처음 뵙겠습니다. 김민수입니다.',
            kana: 'チョウム ペプケッスムニダ。キムミンスイムニダ',
            ja: 'はじめまして。キム・ミンスです。',
            points: [
              { match: '겠', title: '-겠-：控えめな気持ち', body: '「お目にかかります」を控えめに言う。잘 먹겠습니다（いただきます）の 겠 と同じ。' },
              P.imnida,
            ],
          },
          {
            id: 'greeting-07-ex2',
            ko: '처음 뵙겠습니다. 잘 부탁드립니다.',
            kana: 'チョウム ペプケッスムニダ。チャル プタットゥリムニダ',
            ja: 'はじめまして。よろしくお願いします。',
            points: [
              { match: '부탁드립니다', title: '부탁드립니다：お願いいたします', body: '부탁（お願い）＋드리다（差し上げる＝謙譲）＋ㅂ니다。잘 부탁드립니다 で「よろしくお願いします」。', ref: 'conj-hamnida' },
            ],
          },
        ],
      },
      {
        id: 'greeting-08',
        ko: '만나서 반가워요',
        kana: 'マンナソ パンガウォヨ',
        ja: 'お会いできてうれしいです',
        grammar: {
          title: '-아서／-어서：〜して（理由）',
          body: '만나다（会う）＋아서 → 만나서（会えて）。반갑다（会えてうれしい）→ 반가워요。',
        },
        related: [
          { type: 'syn', ko: '반갑습니다', kana: 'パンガプスムニダ', ja: 'お会いできてうれしいです（かしこまった形）' },
          { type: 'syn', ko: '반가워', kana: 'パンガウォ', ja: '会えてうれしい（親しい相手に）' },
        ],
        examples: [
          {
            id: 'greeting-08-ex1',
            ko: '저도 만나서 반가워요.',
            kana: 'チョド マンナソ パンガウォヨ',
            ja: '私もお会いできてうれしいです。',
            points: [
              P.do,
              { match: '서', title: '-아서：〜して（理由）', body: '만나다＋아서 → 만나서。語幹が ㅏ で終わると 아 が重なって消える。', ref: 'conj-aseo' },
              { match: '워요', title: '반가워요：ㅂ変則', body: '반갑다 の ㅂ が 우 に変わり、어요 と合わさって 반가워요。고맙다 → 고마워요 も同じ。', ref: 'conj-irregular' },
            ],
          },
          {
            id: 'greeting-08-ex2',
            ko: '다시 만나서 반가워요.',
            kana: 'タシ マンナソ パンガウォヨ',
            ja: 'また会えてうれしいです。',
            points: [
              { match: '워요', title: '반가워요：ㅂ変則', body: '반갑다 の ㅂ が 우 に変わり、어요 と合わさって 반가워요。', ref: 'conj-irregular' },
            ],
          },
        ],
      },
      {
        id: 'greeting-09',
        ko: '잘 먹겠습니다',
        kana: 'チャル モッケッスムニダ',
        ja: 'いただきます',
        note: '食べ終わったら 잘 먹었습니다（ごちそうさまでした）。',
        grammar: {
          title: '잘＋動詞：しっかり〜する',
          body: '잘（よく・しっかり）＋먹다（食べる）＋겠습니다。「しっかりいただきます」の意味。',
        },
        related: [
          { type: 'ant', ko: '잘 먹었습니다', kana: 'チャル モゴッスムニダ', ja: 'ごちそうさまでした' },
        ],
        examples: [
          {
            id: 'greeting-09-ex1',
            ko: '와, 맛있겠다! 잘 먹겠습니다.',
            kana: 'ワ、マシッケッタ！ チャル モッケッスムニダ',
            ja: 'わあ、おいしそう！いただきます。',
            points: [
              { match: '겠다', title: '-겠다：〜そう（推量）', body: '見た感じから推し量る「〜そう」。맛있다（おいしい）→ 맛있겠다（おいしそう）。独り言なので丁寧語尾なし。' },
            ],
          },
          {
            id: 'greeting-09-ex2',
            ko: '어머니, 잘 먹겠습니다.',
            kana: 'オモニ、チャル モッケッスムニダ',
            ja: 'お母さん、いただきます。',
            points: [
              { match: '겠', title: '-겠-：控えめな気持ち・意志', body: '먹다（食べる）＋겠＋습니다。「いただきます」の決まった言い方。' },
              P.seumnida,
            ],
          },
        ],
      },
      {
        id: 'greeting-10',
        ko: '또 만나요',
        kana: 'ト マンナヨ',
        ja: 'また会いましょう',
        grammar: {
          title: '-아요／-어요は勧誘にも使える',
          body: '또（また）＋만나요。同じ形が文脈で「〜します」「〜しますか？」「〜しましょう」になる。',
        },
        related: [
          { type: 'syn', ko: '또 봐요', kana: 'ト バヨ', ja: 'また会いましょう' },
          { type: 'syn', ko: '다음에 봐요', kana: 'タウメ バヨ', ja: 'また今度' },
        ],
        examples: [
          {
            id: 'greeting-10-ex1',
            ko: '주말에 또 만나요.',
            kana: 'チュマレ ト マンナヨ',
            ja: '週末にまた会いましょう。',
            points: [
              { match: '에', title: '에：〜に（時間）', body: '時間や場所に付けて「〜に」。주말（週末）＋에。', ref: 'particle-e' },
              { match: '만나요', title: '만나요：会いましょう', body: '해요体は勧誘「〜しましょう」にも使える。', ref: 'conj-haeyo' },
            ],
          },
          {
            id: 'greeting-10-ex2',
            ko: '다음에 카페에서 또 만나요.',
            kana: 'タウメ カペエソ ト マンナヨ',
            ja: '今度カフェでまた会いましょう。',
            points: [
              { match: '에', title: '다음에：今度', body: '다음（次）＋에（〜に）で「今度」。', ref: 'particle-e' },
              { match: '에서', title: '에서：〜で（場所）', body: '動作をする場所に付けて「〜で」。카페에서（カフェで）。', ref: 'particle-eseo' },
            ],
          },
        ],
      },
    ],
    dialogue: [
      {
        id: 'greeting-d01', speaker: 'A', key: true,
        ko: '안녕하세요. 처음 뵙겠습니다.', kana: 'アンニョンハセヨ。チョウム ペプケッスムニダ', ja: 'こんにちは。はじめまして。',
        points: [
          { match: '하세요', title: '안녕하세요：こんにちは', body: '안녕（元気）＋하세요（〜でいらっしゃいます）。朝・昼・夜いつでも使える。', ref: 'conj-honorific' },
          { match: '겠', title: '-겠-：控えめな気持ち', body: '뵙다（お目にかかる）＋겠＋습니다。「お目にかかります」を控えめに言う。' },
          P.seumnida,
        ],
      },
      {
        id: 'greeting-d02', speaker: 'B', key: true,
        ko: '안녕하세요. 저는 김민수예요.', kana: 'アンニョンハセヨ。チョヌン キムミンスエヨ', ja: 'こんにちは。私はキム・ミンスです。',
        points: [P.jeo, P.neun, P.yeyo],
      },
      {
        id: 'greeting-d03', speaker: 'A', key: true,
        ko: '저는 다나카예요. 만나서 반가워요.', kana: 'チョヌン タナカエヨ。マンナソ パンガウォヨ', ja: '私は田中です。お会いできてうれしいです。',
        points: [
          P.jeo, P.neun, P.yeyo,
          { match: '서', title: '-아서：〜して（理由）', body: '만나다（会う）＋아서 → 만나서（会えて）。', ref: 'conj-aseo' },
          { match: '워요', title: '반가워요：ㅂ変則', body: '반갑다 の ㅂ が 우 に変わり、어요 と合わさって 반가워요。', ref: 'conj-irregular' },
        ],
      },
      {
        id: 'greeting-d04', speaker: 'B', key: true,
        ko: '저도 만나서 반가워요.', kana: 'チョド マンナソ パンガウォヨ', ja: '私もお会いできてうれしいです。',
        points: [
          P.do,
          { match: '서', title: '-아서：〜して（理由）', body: '만나다＋아서 → 만나서。語幹が ㅏ で終わると 아 が重なって消える。', ref: 'conj-aseo' },
          { match: '워요', title: '반가워요：ㅂ変則', body: '반갑다 → 반가워요。고맙다 → 고마워요 も同じ。', ref: 'conj-irregular' },
        ],
      },
      {
        id: 'greeting-d05', speaker: 'B', key: true,
        ko: '다나카 씨는 한국어를 공부해요?', kana: 'タナカ ッシヌン ハングゴルル コンブヘヨ？', ja: '田中さんは韓国語を勉強しているんですか？',
        points: [
          { match: '씨', title: '씨：〜さん', body: '名前に付けて「〜さん」。韓国語では「あなた」の代わりに 名前＋씨 で呼ぶのが基本。', ref: 'pronoun-personal' },
          P.neun,
          { match: '를', title: '를：〜を', body: 'パッチムがない語には 를、ある語には 을。한국어＋를。', ref: 'particle-eul-reul' },
          { match: '해요', title: '공부해요？：勉強していますか', body: '공부하다（勉強する）→ 공부해요。語尾を上げると疑問。現在形で「〜している」の意味も表す。', ref: 'conj-haeyo' },
        ],
      },
      {
        id: 'greeting-d06', speaker: 'A', key: true,
        ko: '네, 조금요. 잘 부탁드립니다.', kana: 'ネ、チョグミョ。チャル プタットゥリムニダ', ja: 'はい、少しだけ。よろしくお願いします。',
        points: [
          { match: '요', title: '名詞・副詞＋요：丁寧にする', body: '조금（少し）に 요 を付けると丁寧な返事になる。短く答えるときの便利な形。' },
          { match: '부탁드립니다', title: '부탁드립니다：お願いいたします', body: '부탁（お願い）＋드리다（差し上げる＝謙譲）＋ㅂ니다。잘 부탁드립니다 で「よろしくお願いします」。', ref: 'conj-hamnida' },
        ],
      },
      {
        id: 'greeting-d07', speaker: 'B', key: true,
        ko: '저도 잘 부탁드려요.', kana: 'チョド チャル プタットゥリョヨ', ja: 'こちらこそよろしくお願いします。',
        points: [
          P.do,
          { match: '드려요', title: '드려요：差し上げます（해요体）', body: '드리다＋어요 → 드려요。부탁드립니다 を少しやわらかくした形。', ref: 'conj-haeyo' },
        ],
      },
      {
        id: 'greeting-d08', speaker: 'A', key: true,
        ko: '아, 죄송합니다. 이제 가야 해요.', kana: 'ア、チェソンハムニダ。イジェ カヤ ヘヨ', ja: 'あ、すみません。もう行かないと。',
        points: [
          { match: '합니다', title: '죄송합니다：申し訳ありません', body: '죄송（恐縮）＋합니다。かしこまった謝り方。軽く謝るなら 미안해요。', ref: 'conj-hamnida' },
          { match: '이제', title: '이제：もう・そろそろ', body: '「今からは」「もう」の意味。이제 가야 해요 で「もう行かないと」。' },
          { match: '야 해요', title: '-아야 해요：〜しなければなりません', body: '가다＋아야 해요 → 가야 해요（行かなければ）。義務や必要を表す。' },
        ],
      },
      {
        id: 'greeting-d09', speaker: 'B', key: true,
        ko: '괜찮아요. 또 만나요.', kana: 'ケンチャナヨ。ト マンナヨ', ja: '大丈夫です。また会いましょう。',
        points: [
          { match: '아요', title: '-아요：〜です', body: '괜찮다（大丈夫だ）＋아요。日常会話の丁寧語尾。', ref: 'conj-haeyo' },
          { match: '만나요', title: '만나요：会いましょう', body: '해요体は勧誘「〜しましょう」にも使える。', ref: 'conj-haeyo' },
        ],
      },
      {
        id: 'greeting-d10', speaker: 'A', key: true,
        ko: '네, 감사합니다. 안녕히 계세요.', kana: 'ネ、カムサハムニダ。アンニョンイ ケセヨ', ja: 'はい、ありがとうございます。さようなら。',
        points: [
          { match: '합니다', title: '감사합니다：ありがとうございます', body: '감사（感謝）＋합니다（します）。', ref: 'conj-hamnida' },
          { match: '계세요', title: '계세요：いてください', body: '있다（いる）の尊敬 계시다＋세요。自分が去るとき、残る人に言う。', ref: 'conj-honorific' },
        ],
      },
      { id: 'greeting-d11', speaker: 'B', ko: '안녕히 가세요.', kana: 'アンニョンイ カセヨ', ja: 'さようなら。' },
    ],
  },
  {
    id: 'airport',
    title: '空港・入国審査',
    description: '入国審査のやりとりと、空港で場所をたずねる',
    words: [
      // ---- 名詞 ----
      {
        id: 'air-01', pos: 'noun', ko: '여권', kana: 'ヨックォン', ja: 'パスポート',
        examples: [
          { id: 'air-01-ex1', ko: '여권 여기 있습니다.', kana: 'ヨックォン ヨギ イッスムニダ', ja: 'パスポート、こちらです。', points: [hamnida('있다', '있습니다', 'あります')] },
          {
            id: 'air-01-ex2', ko: '이것은 제 여권이 아닙니다.', kana: 'イゴスン チェ ヨックォニ アニムニダ', ja: 'これは私のパスポートではありません。',
            points: [{ match: '이것', title: '이것：これ', body: '이것（これ）・그것（それ）・저것（あれ）。会話では 이거 とも言う。', ref: 'pronoun-demonstrative' }, P.eun, P.myJe, P.anida],
          },
        ],
      },
      {
        id: 'air-02', pos: 'noun', ko: '입국 심사', kana: 'イプクク シムサ', ja: '入国審査',
        related: [{ type: 'ant', ko: '출국 심사', kana: 'チュルグク シムサ', ja: '出国審査' }],
        examples: [
          { id: 'air-02-ex1', ko: '입국 심사는 어디입니까?', kana: 'イプクク シムサヌン オディイムニッカ？', ja: '入国審査はどこですか？', points: [P.neun, qw('어디', 'どこ'), P.imnikka] },
          { id: 'air-02-ex2', ko: '입국 심사는 오래 걸립니까?', kana: 'イプクク シムサヌン オレ コルリムニッカ？', ja: '入国審査は時間がかかりますか？', points: [P.neun, hamnida('걸리다', '걸립니까', 'かかりますか', '오래 は「長く」。')] },
        ],
      },
      {
        id: 'air-03', pos: 'noun', ko: '목적', kana: 'モクチョク', ja: '目的',
        examples: [
          { id: 'air-03-ex1', ko: '방문 목적은 무엇입니까?', kana: 'パンムン モクチョグン ムオシムニッカ？', ja: '訪問の目的は何ですか？', points: [P.eun, qw('무엇', '何'), P.imnikka] },
          { id: 'air-03-ex2', ko: '목적은 관광이 아닙니다. 출장입니다.', kana: 'モクチョグン クァングァンイ アニムニダ。チュルチャンイムニダ', ja: '目的は観光ではありません。出張です。', points: [P.eun, P.anida, P.imnida] },
        ],
      },
      {
        id: 'air-04', pos: 'noun', ko: '짐', kana: 'チム', ja: '荷物',
        examples: [
          { id: 'air-04-ex1', ko: '짐은 어디 있습니까?', kana: 'チムン オディ イッスムニッカ？', ja: '荷物はどこにありますか？', points: [P.eun, qw('어디', 'どこ'), hamnida('있다', '있습니까', 'ありますか')] },
          { id: 'air-04-ex2', ko: '제 짐은 이것입니다.', kana: 'チェ チムン イゴシムニダ', ja: '私の荷物はこれです。', points: [P.myJe, P.eun, P.imnida] },
        ],
      },
      {
        id: 'air-05', pos: 'noun', ko: '출구', kana: 'チュルグ', ja: '出口',
        related: [{ type: 'ant', ko: '입구', kana: 'イプク', ja: '入口' }],
        examples: [
          { id: 'air-05-ex1', ko: '출구는 저기입니다.', kana: 'チュルグヌン チョギイムニダ', ja: '出口はあちらです。', points: [P.neun, P.jeogi, P.imnida] },
          {
            id: 'air-05-ex2', ko: '여기는 출구가 아닙니다.', kana: 'ヨギヌン チュルグガ アニムニダ', ja: 'ここは出口ではありません。',
            points: [
              { match: '여기', title: '여기：ここ', body: '여기（ここ）・거기（そこ）・저기（あそこ）。', ref: 'pronoun-demonstrative' },
              P.neun,
              { match: '가 아닙니다', title: '가 아닙니다：〜ではありません', body: 'パッチムのない名詞には 가 아닙니다。출구＋가 아닙니다。', ref: 'g-anida' },
            ],
          },
        ],
      },
      // ---- 動詞 ----
      {
        id: 'air-06', pos: 'verb', ko: '있다', kana: 'イッタ', ja: 'いる・ある',
        note: '「滞在する」の意味でも使う。며칠 있습니까?（何日いますか）',
        related: [{ type: 'ant', ko: '없다', kana: 'オプタ', ja: 'いない・ない' }],
        examples: [
          { id: 'air-06-ex1', ko: '며칠 있습니까?', kana: 'ミョチル イッスムニッカ？', ja: '何日滞在しますか？', points: [qw('며칠', '何日'), hamnida('있다', '있습니까', 'いますか', 'ここでは「滞在しますか」の意味。')] },
          { id: 'air-06-ex2', ko: '화장실은 저기 있습니다.', kana: 'ファジャンシルン チョギ イッスムニダ', ja: 'トイレはあそこにあります。', points: [P.eun, P.jeogi, hamnida('있다', '있습니다', 'あります')] },
        ],
      },
      {
        id: 'air-07', pos: 'verb', ko: '오다', kana: 'オダ', ja: '来る',
        related: [{ type: 'ant', ko: '가다', kana: 'カダ', ja: '行く' }],
        examples: [
          { id: 'air-07-ex1', ko: '저는 매년 옵니다.', kana: 'チョヌン メニョン オムニダ', ja: '私は毎年来ます。', points: [P.jeo, P.neun, hamnida('오다', '옵니다', '来ます', '매년 は「毎年」。')] },
          { id: 'air-07-ex2', ko: '버스는 언제 옵니까?', kana: 'ポスヌン オンジェ オムニッカ？', ja: 'バスはいつ来ますか？', points: [P.neun, qw('언제', 'いつ'), hamnida('오다', '옵니까', '来ますか')] },
        ],
      },
      {
        id: 'air-08', pos: 'verb', ko: '기다리다', kana: 'キダリダ', ja: '待つ',
        examples: [
          { id: 'air-08-ex1', ko: '저는 친구 기다립니다.', kana: 'チョヌン チング キダリムニダ', ja: '私は友だちを待っています。', points: [P.jeo, P.neun, hamnida('기다리다', '기다립니다', '待ちます', '「〜を」は会話では省略されることが多い。現在形で「待っています」の意味にもなる。')] },
          { id: 'air-08-ex2', ko: '누구 기다립니까?', kana: 'ヌグ キダリムニッカ？', ja: '誰を待っていますか？', points: [qw('누구', '誰'), hamnida('기다리다', '기다립니까', '待ちますか')] },
        ],
      },
      {
        id: 'air-09', pos: 'verb', ko: '찾다', kana: 'チャッタ', ja: '探す・（荷物を）受け取る',
        examples: [
          { id: 'air-09-ex1', ko: '지금 짐 찾습니다.', kana: 'チグム チム チャッスムニダ', ja: '今、荷物を受け取っています。', points: [hamnida('찾다', '찾습니다', '受け取ります', '発音は［찯씀니다］。空港の手荷物受取所は 짐 찾는 곳。')] },
          { id: 'air-09-ex2', ko: '무엇 찾습니까?', kana: 'ムオッ チャッスムニッカ？', ja: '何を探していますか？', points: [qw('무엇', '何'), hamnida('찾다', '찾습니까', '探しますか')] },
        ],
      },
      // ---- 形容詞 ----
      {
        id: 'air-10', pos: 'adj', ko: '많다', kana: 'マンタ', ja: '多い',
        related: [{ type: 'ant', ko: '적다', kana: 'チョクタ', ja: '少ない' }],
        examples: [
          { id: 'air-10-ex1', ko: '짐은 많습니까?', kana: 'チムン マンスムニッカ？', ja: '荷物は多いですか？', points: [P.eun, hamnida('많다', '많습니까', '多いですか', '発音は［만씀니까］。')] },
          { id: 'air-10-ex2', ko: '외국 사람도 많습니다.', kana: 'ウェグク サラムド マンスムニダ', ja: '外国人も多いです。', points: [P.do, hamnida('많다', '많습니다', '多いです')] },
        ],
      },
      {
        id: 'air-11', pos: 'adj', ko: '복잡하다', kana: 'ポクチャパダ', ja: '混んでいる・複雑だ',
        related: [{ type: 'ant', ko: '한가하다', kana: 'ハンガハダ', ja: 'すいている・ひまだ' }],
        examples: [
          { id: 'air-11-ex1', ko: '공항은 복잡합니다.', kana: 'コンハンウン ポクチャパムニダ', ja: '空港は混んでいます。', points: [P.eun, hamnida('복잡하다', '복잡합니다', '混んでいます', '〜하다 は 합니다 になる。')] },
          { id: 'air-11-ex2', ko: '입국 심사도 복잡합니까?', kana: 'イプクク シムサド ポクチャパムニッカ？', ja: '入国審査も混んでいますか？', points: [P.do, hamnida('복잡하다', '복잡합니까', '混んでいますか')] },
        ],
      },
      {
        id: 'air-12', pos: 'adj', ko: '무겁다', kana: 'ムゴプタ', ja: '重い',
        grammar: { title: '해요体では形が変わる（ㅂ変則）', body: '합니다体は 무겁습니다 と規則どおり。해요体では 무거워요 と ㅂ が 우 に変わる（レッスン4で習う）。' },
        related: [{ type: 'ant', ko: '가볍다', kana: 'カビョプタ', ja: '軽い' }],
        examples: [
          { id: 'air-12-ex1', ko: '이 가방은 무겁습니다.', kana: 'イ カバンウン ムゴプスムニダ', ja: 'このかばんは重いです。', points: [{ match: '이', title: '이：この', body: '이（この）・그（その）・저（あの）。', ref: 'pronoun-demonstrative' }, P.eun, hamnida('무겁다', '무겁습니다', '重いです')] },
          { id: 'air-12-ex2', ko: '그 짐도 무겁습니까?', kana: 'ク チムド ムゴプスムニッカ？', ja: 'その荷物も重いですか？', points: [{ match: '그', title: '그：その', body: '이（この）・그（その）・저（あの）。', ref: 'pronoun-demonstrative' }, P.do, hamnida('무겁다', '무겁습니까', '重いですか')] },
        ],
      },
    ],
    dialogue: [
      { id: 'air-d01', speaker: 'A', ko: '안녕하십니까. 여권 보여 주세요.', kana: 'アンニョンハシムニッカ。ヨックォン ボヨ ジュセヨ', ja: 'こんにちは。パスポートを見せてください。' },
      { id: 'air-d02', speaker: 'B', key: true, ko: '네, 여기 있습니다.', kana: 'ネ、ヨギ イッスムニダ', ja: 'はい、どうぞ。', points: [P.itseumnida] },
      { id: 'air-d03', speaker: 'A', key: true, ko: '일본 사람입니까?', kana: 'イルボン サラミムニッカ？', ja: '日本人ですか？', points: [P.imnikka] },
      { id: 'air-d04', speaker: 'B', key: true, ko: '네, 저는 일본 사람입니다.', kana: 'ネ、チョヌン イルボン サラミムニダ', ja: 'はい、私は日本人です。', points: [P.jeo, P.neun, P.imnida] },
      { id: 'air-d05', speaker: 'A', key: true, ko: '방문 목적은 무엇입니까?', kana: 'パンムン モクチョグン ムオシムニッカ？', ja: '訪問の目的は何ですか？', points: [P.eun, qw('무엇', '何'), P.imnikka] },
      { id: 'air-d06', speaker: 'B', key: true, ko: '관광입니다.', kana: 'クァングァンイムニダ', ja: '観光です。', points: [P.imnida] },
      { id: 'air-d07', speaker: 'A', ko: '학생입니까?', kana: 'ハクセンイムニッカ？', ja: '学生ですか？' },
      { id: 'air-d08', speaker: 'B', key: true, ko: '아니요, 학생이 아닙니다. 회사원입니다.', kana: 'アニヨ、ハクセンイ アニムニダ。フェサウォニムニダ', ja: 'いいえ、学生ではありません。会社員です。', points: [P.anida, P.imnida] },
      { id: 'air-d09', speaker: 'A', key: true, ko: '며칠 있습니까?', kana: 'ミョチル イッスムニッカ？', ja: '何日滞在しますか？', points: [qw('며칠', '何日'), P.seumnikka] },
      {
        id: 'air-d10', speaker: 'B', key: true, ko: '일주일 있습니다.', kana: 'イルチュイル イッスムニダ', ja: '1週間です。',
        points: [
          { match: '일주일', title: '일주일：1週間', body: '일（1）＋주일（週）。日数は漢数詞で言う。「基本単語 › 漢数詞」で覚えよう。' },
          P.itseumnida,
        ],
      },
      { id: 'air-d11', speaker: 'A', key: true, ko: '호텔은 어디입니까?', kana: 'ホテルン オディイムニッカ？', ja: 'ホテルはどこですか？', points: [P.eun, qw('어디', 'どこ'), P.imnikka] },
      { id: 'air-d12', speaker: 'B', ko: '명동 호텔입니다.', kana: 'ミョンドン ホテリムニダ', ja: 'ミョンドンのホテルです。' },
      { id: 'air-d13', speaker: 'A', ko: '네, 감사합니다.', kana: 'ネ、カムサハムニダ', ja: 'はい、ありがとうございます。' },
      {
        id: 'air-d14', speaker: 'B', key: true, ko: '감사합니다. 출구는 어디입니까?', kana: 'カムサハムニダ。チュルグヌン オディイムニッカ？', ja: 'ありがとうございます。出口はどこですか？',
        points: [
          { match: '합니다', title: '감사합니다：ありがとうございます', body: '감사（感謝）＋합니다（します）。', ref: 'conj-hamnida' },
          P.neun, qw('어디', 'どこ'), P.imnikka,
        ],
      },
      { id: 'air-d15', speaker: 'A', ko: '출구는 저기입니다.', kana: 'チュルグヌン チョギイムニダ', ja: '出口はあちらです。' },
    ],
  },
  {
    id: 'hotel',
    title: 'ホテルのチェックイン',
    description: 'フロントでのチェックインと、ホテルの設備をたずねる',
    words: [
      // ---- 名詞 ----
      {
        id: 'htl-01', pos: 'noun', ko: '예약', kana: 'イェヤク', ja: '予約',
        examples: [
          { id: 'htl-01-ex1', ko: '예약이 있습니다.', kana: 'イェヤギ イッスムニダ', ja: '予約しています（予約があります）。', points: [L2.i, hamnida('있다', '있습니다', 'あります')] },
          { id: 'htl-01-ex2', ko: '예약 번호는 몇 번이에요?', kana: 'イェヤク ポノヌン ミョッポニエヨ？', ja: '予約番号は何番ですか？', points: [P.neun, qw('몇', '何〜'), L2.ieyo] },
        ],
      },
      {
        id: 'htl-02', pos: 'noun', ko: '방', kana: 'パン', ja: '部屋',
        related: [{ type: 'syn', ko: '객실', kana: 'ケクシル', ja: '客室' }],
        examples: [
          { id: 'htl-02-ex1', ko: '칠백일 호는 제 방이에요.', kana: 'チルベギロヌン チェ パンイエヨ', ja: '701号室は私の部屋です。', points: [sino('칠백일', '701'), P.neun, P.myJe, L2.ieyo] },
          { id: 'htl-02-ex2', ko: '방에 창문이 없습니다.', kana: 'パンエ チャンムニ オプスムニダ', ja: '部屋に窓がありません。', points: [L2.e, L2.i, hamnida('없다', '없습니다', 'ありません', '発音は［업씀니다］。')] },
        ],
      },
      {
        id: 'htl-03', pos: 'noun', ko: '층', kana: 'チュン', ja: '〜階',
        note: '漢数詞と一緒に使う。이 층（2階）、칠 층（7階）。',
        examples: [
          { id: 'htl-03-ex1', ko: '식당은 이 층에 있습니다.', kana: 'シクタンウン イチュンエ イッスムニダ', ja: '食堂は2階にあります。', points: [P.eun, sino('이 층', '2階'), L2.e, hamnida('있다', '있습니다', 'あります')] },
          { id: 'htl-03-ex2', ko: '수영장은 몇 층이에요?', kana: 'スヨンジャンウン ミョッチュンイエヨ？', ja: 'プールは何階ですか？', points: [P.eun, qw('몇', '何〜'), L2.ieyo] },
        ],
      },
      {
        id: 'htl-04', pos: 'noun', ko: '열쇠', kana: 'ヨルセ', ja: '鍵',
        related: [{ type: 'syn', ko: '키', kana: 'キ', ja: 'キー' }],
        examples: [
          { id: 'htl-04-ex1', ko: '방 열쇠는 어디예요?', kana: 'パン ヨルセヌン オディエヨ？', ja: '部屋の鍵はどこですか？', points: [P.neun, qw('어디', 'どこ'), P.yeyo] },
          { id: 'htl-04-ex2', ko: '이것은 제 방의 열쇠예요.', kana: 'イゴスン チェ パンエ ヨルセエヨ', ja: 'これは私の部屋の鍵です。', points: [P.eun, P.myJe, L2.ui, P.yeyo] },
        ],
      },
      {
        id: 'htl-05', pos: 'noun', ko: '비밀번호', kana: 'ピミルボノ', ja: 'パスワード・暗証番号',
        examples: [
          { id: 'htl-05-ex1', ko: '비밀번호가 뭐예요?', kana: 'ピミルボノガ ムォエヨ？', ja: 'パスワードは何ですか？', points: [L2.ga, qw('뭐', '何'), P.yeyo] },
          { id: 'htl-05-ex2', ko: '비밀번호는 일이삼사예요.', kana: 'ピミルボノヌン イリサムサエヨ', ja: 'パスワードは1234です。', points: [P.neun, sino('일이삼사', '1234'), P.yeyo] },
        ],
      },
      // ---- 動詞 ----
      {
        id: 'htl-06', pos: 'verb', ko: '묵다', kana: 'ムクタ', ja: '泊まる',
        related: [{ type: 'syn', ko: '머무르다', kana: 'モムルダ', ja: '滞在する' }],
        examples: [
          { id: 'htl-06-ex1', ko: '이 호텔에 삼 일 묵습니다.', kana: 'イ ホテレ サミル ムクスムニダ', ja: 'このホテルに3日泊まります。', points: [thisRoom, L2.e, sino('삼 일', '3日'), hamnida('묵다', '묵습니다', '泊まります', '発音は［묵씀니다］。')] },
          { id: 'htl-06-ex2', ko: '며칠 묵습니까?', kana: 'ミョチル ムクスムニッカ？', ja: '何日泊まりますか？', points: [qw('며칠', '何日'), hamnida('묵다', '묵습니까', '泊まりますか')] },
        ],
      },
      {
        id: 'htl-07', pos: 'verb', ko: '맡기다', kana: 'マッキダ', ja: '預ける',
        related: [{ type: 'ant', ko: '찾다', kana: 'チャッタ', ja: '（預けた物を）受け取る' }],
        examples: [
          { id: 'htl-07-ex1', ko: '짐은 여기에 맡깁니까?', kana: 'チムン ヨギエ マッキムニッカ？', ja: '荷物はここに預けますか？', points: [P.eun, L2.e, hamnida('맡기다', '맡깁니까', '預けますか', '発音は［맏낌니까］。')] },
          { id: 'htl-07-ex2', ko: '귀중품도 맡깁니다.', kana: 'クィジュンプムド マッキムニダ', ja: '貴重品も預けます。', points: [P.do, hamnida('맡기다', '맡깁니다', '預けます')] },
        ],
      },
      {
        id: 'htl-08', pos: 'verb', ko: '쉬다', kana: 'シュィダ', ja: '休む',
        examples: [
          { id: 'htl-08-ex1', ko: '오늘은 쉽니다.', kana: 'オヌルン シュィムニダ', ja: '今日は休みます。', points: [P.eun, hamnida('쉬다', '쉽니다', '休みます')] },
          { id: 'htl-08-ex2', ko: '내일도 쉽니까?', kana: 'ネイルド シュィムニッカ？', ja: '明日も休みますか？', points: [P.do, hamnida('쉬다', '쉽니까', '休みますか')] },
        ],
      },
      {
        id: 'htl-09', pos: 'verb', ko: '나가다', kana: 'ナガダ', ja: '出る・出かける',
        related: [{ type: 'ant', ko: '들어가다', kana: 'トゥロガダ', ja: '入る' }],
        examples: [
          {
            id: 'htl-09-ex1', ko: '내일 아침에 나갑니다.', kana: 'ネイル アチメ ナガムニダ', ja: '明日の朝に出発します。',
            points: [{ ...L2.e, title: '에：〜に（時間）', body: '時間に付けて「〜に」。아침（朝）＋에。' }, hamnida('나가다', '나갑니다', '出ます')],
          },
          { id: 'htl-09-ex2', ko: '지금 나갑니까?', kana: 'チグム ナガムニッカ？', ja: '今、出かけますか？', points: [hamnida('나가다', '나갑니까', '出かけますか')] },
        ],
      },
      // ---- 形容詞 ----
      {
        id: 'htl-10', pos: 'adj', ko: '넓다', kana: 'ノルタ', ja: '広い',
        related: [{ type: 'ant', ko: '좁다', kana: 'チョプタ', ja: '狭い' }],
        examples: [
          { id: 'htl-10-ex1', ko: '방이 넓습니다.', kana: 'パンイ ノルスムニダ', ja: '部屋が広いです。', points: [L2.i, hamnida('넓다', '넓습니다', '広いです', '発音は［널씀니다］。')] },
          { id: 'htl-10-ex2', ko: '화장실도 넓습니까?', kana: 'ファジャンシルド ノルスムニッカ？', ja: 'トイレも広いですか？', points: [P.do, hamnida('넓다', '넓습니까', '広いですか')] },
        ],
      },
      {
        id: 'htl-11', pos: 'adj', ko: '조용하다', kana: 'チョヨンハダ', ja: '静かだ',
        related: [{ type: 'ant', ko: '시끄럽다', kana: 'シックロプタ', ja: 'うるさい' }],
        examples: [
          { id: 'htl-11-ex1', ko: '이 방은 조용합니다.', kana: 'イ パンウン チョヨンハムニダ', ja: 'この部屋は静かです。', points: [thisRoom, P.eun, hamnida('조용하다', '조용합니다', '静かです', '〜하다 は 합니다 になる。')] },
          { id: 'htl-11-ex2', ko: '밤에도 조용합니까?', kana: 'パメド チョヨンハムニッカ？', ja: '夜も静かですか？', points: [{ ...L2.e, title: '에：〜に（時間）', body: '밤（夜）＋에＋도 で「夜も」。' }, P.do, hamnida('조용하다', '조용합니까', '静かですか')] },
        ],
      },
      {
        id: 'htl-12', pos: 'adj', ko: '깨끗하다', kana: 'ッケックタダ', ja: 'きれいだ・清潔だ',
        related: [{ type: 'ant', ko: '더럽다', kana: 'トロプタ', ja: '汚い' }],
        examples: [
          { id: 'htl-12-ex1', ko: '호텔이 깨끗합니다.', kana: 'ホテリ ッケックタムニダ', ja: 'ホテルがきれいです。', points: [L2.i, hamnida('깨끗하다', '깨끗합니다', 'きれいです', '発音は［깨끄탐니다］。')] },
          { id: 'htl-12-ex2', ko: '수건은 깨끗합니까?', kana: 'スゴヌン ッケックタムニッカ？', ja: 'タオルはきれいですか？', points: [P.eun, hamnida('깨끗하다', '깨끗합니까', 'きれいですか')] },
        ],
      },
    ],
    dialogue: [
      { id: 'htl-d01', speaker: 'A', ko: '안녕하십니까. 체크인입니까?', kana: 'アンニョンハシムニッカ。チェクイニムニッカ？', ja: 'いらっしゃいませ。チェックインですか？' },
      { id: 'htl-d02', speaker: 'B', key: true, ko: '네, 예약이 있습니다.', kana: 'ネ、イェヤギ イッスムニダ', ja: 'はい、予約しています。', points: [L2.i, hamnida('있다', '있습니다', 'あります')] },
      {
        id: 'htl-d03', speaker: 'A', key: true, ko: '이름이 뭐예요?', kana: 'イルミ ムォエヨ？', ja: 'お名前は何ですか？',
        points: [{ ...L2.i, match: '이 ', body: '疑問詞（뭐・어디 など）を使う文では、「〜は」でも 이/가 を使うことが多い。이름＋이。' }, qw('뭐', '何'), P.yeyo],
      },
      { id: 'htl-d04', speaker: 'B', key: true, ko: '다나카예요. 여권 여기 있습니다.', kana: 'タナカエヨ。ヨックォン ヨギ イッスムニダ', ja: '田中です。パスポート、こちらです。', points: [P.yeyo, hamnida('있다', '있습니다', 'あります')] },
      { id: 'htl-d05', speaker: 'A', key: true, ko: '며칠 묵습니까?', kana: 'ミョチル ムクスムニッカ？', ja: '何泊されますか？', points: [qw('며칠', '何日'), hamnida('묵다', '묵습니까', '泊まりますか')] },
      { id: 'htl-d06', speaker: 'B', key: true, ko: '삼 일 묵습니다.', kana: 'サミル ムクスムニダ', ja: '3日泊まります。', points: [sino('삼 일', '3日'), hamnida('묵다', '묵습니다', '泊まります')] },
      {
        id: 'htl-d07', speaker: 'A', key: true, ko: '방은 칠백일 호예요. 칠 층에 있습니다.', kana: 'パンウン チルベギロエヨ。チルチュンエ イッスムニダ', ja: 'お部屋は701号室です。7階にあります。',
        points: [P.eun, sino('칠백일', '701'), P.yeyo, sino('칠 층', '7階'), L2.e, hamnida('있다', '있습니다', 'あります')],
      },
      { id: 'htl-d08', speaker: 'A', ko: '여기 열쇠예요.', kana: 'ヨギ ヨルセエヨ', ja: 'こちらが鍵です。' },
      { id: 'htl-d09', speaker: 'B', key: true, ko: '방은 조용합니까?', kana: 'パンウン チョヨンハムニッカ？', ja: '部屋は静かですか？', points: [P.eun, hamnida('조용하다', '조용합니까', '静かですか')] },
      {
        id: 'htl-d10', speaker: 'A', key: true, ko: '네, 아주 조용합니다.', kana: 'ネ、アジュ チョヨンハムニダ', ja: 'はい、とても静かです。',
        points: [{ match: '아주', title: '아주：とても', body: '程度を強める副詞。会話では 정말・진짜 もよく使う。' }, hamnida('조용하다', '조용합니다', '静かです')],
      },
      { id: 'htl-d11', speaker: 'B', key: true, ko: '와이파이 비밀번호가 뭐예요?', kana: 'ワイパイ ピミルボノガ ムォエヨ？', ja: 'Wi-Fiのパスワードは何ですか？', points: [L2.ga, qw('뭐', '何'), P.yeyo] },
      { id: 'htl-d12', speaker: 'A', ko: '비밀번호는 방 번호예요.', kana: 'ピミルボノヌン パンポノエヨ', ja: 'パスワードは部屋番号です。' },
      { id: 'htl-d13', speaker: 'B', key: true, ko: '아침 식사는 몇 층이에요?', kana: 'アチム シクサヌン ミョッチュンイエヨ？', ja: '朝食は何階ですか？', points: [P.neun, qw('몇', '何〜'), L2.ieyo] },
      { id: 'htl-d14', speaker: 'A', ko: '이 층 식당이에요.', kana: 'イチュン シクタンイエヨ', ja: '2階のレストランです。' },
      { id: 'htl-d15', speaker: 'B', ko: '네, 감사합니다.', kana: 'ネ、カムサハムニダ', ja: 'はい、ありがとうございます。' },
    ],
  },
  {
    id: 'cafe',
    title: 'カフェで注文',
    description: '飲み物とケーキを注文して、席で受け取るまで',
    words: [
      // ---- 名詞 ----
      {
        id: 'cafe-01', pos: 'noun', ko: '주문', kana: 'チュムン', ja: '注文',
        note: '주문하다 で「注文する」。',
        examples: [
          { id: 'cafe-01-ex1', ko: '주문할게요.', kana: 'チュムナルケヨ', ja: '注文お願いします（注文しますね）。', points: [lgeyo('주문하다', '주문할게요', '注文しますね', '〜하다 は 할게요 になる。')] },
          { id: 'cafe-01-ex2', ko: '주문을 기다려요.', kana: 'チュムヌル キダリョヨ', ja: '注文した品を待っています。', points: [L3.eul, haeyo('기다리다', '기다려요', '待っています')] },
        ],
      },
      {
        id: 'cafe-02', pos: 'noun', ko: '잔', kana: 'チャン', ja: '〜杯',
        note: '固有数詞と一緒に使う。한 잔（1杯）、두 잔（2杯）。コップ・グラスの意味もある。',
        examples: [
          { id: 'cafe-02-ex1', ko: '커피 두 잔 주세요.', kana: 'コピ トゥ ジャン ジュセヨ', ja: 'コーヒーを2杯ください。', points: [native('두 잔', '2杯'), L3.jusNoun] },
          { id: 'cafe-02-ex2', ko: '물 한 잔 마셔요.', kana: 'ムル ハン ジャン マショヨ', ja: '水を1杯飲みます。', points: [native('한 잔', '1杯'), haeyo('마시다', '마셔요', '飲みます')] },
        ],
      },
      {
        id: 'cafe-03', pos: 'noun', ko: '얼음', kana: 'オルム', ja: '氷',
        examples: [
          {
            id: 'cafe-03-ex1', ko: '얼음을 많이 넣어 주세요.', kana: 'オルムル マニ ノオ ジュセヨ', ja: '氷をたくさん入れてください。',
            points: [L3.eul, { match: '많이', title: '많이：たくさん', body: '많다（多い）から作った副詞。発音は［마니］。' }, juseyo('넣다', '넣어 주세요', '入れてください', '発音は［너어］。ㅎ は読まない。')],
          },
          { id: 'cafe-03-ex2', ko: '얼음이 없어요?', kana: 'オルミ オプソヨ？', ja: '氷はありませんか？', points: [L2.i, haeyo('없다', '없어요', 'ありませんか', '発音は［업써요］。')] },
        ],
      },
      {
        id: 'cafe-04', pos: 'noun', ko: '자리', kana: 'チャリ', ja: '席',
        related: [{ type: 'syn', ko: '좌석', kana: 'チャソク', ja: '座席' }],
        examples: [
          { id: 'cafe-04-ex1', ko: '이 자리에 앉아요.', kana: 'イ ジャリエ アンジャヨ', ja: 'この席に座ります。', points: [thisRoom, { ...L2.e, body: '場所に付けて「〜に」。자리（席）＋에。' }, haeyo('앉다', '앉아요', '座ります')] },
          { id: 'cafe-04-ex2', ko: '자리가 있어요?', kana: 'チャリガ イッソヨ？', ja: '席は空いていますか（ありますか）？', points: [L2.ga, haeyo('있다', '있어요', 'ありますか', '発音は［이써요］。')] },
        ],
      },
      {
        id: 'cafe-05', pos: 'noun', ko: '영수증', kana: 'ヨンスジュン', ja: 'レシート・領収書',
        examples: [
          { id: 'cafe-05-ex1', ko: '영수증은 버려 주세요.', kana: 'ヨンスジュンウン ポリョ ジュセヨ', ja: 'レシートは捨ててください。', points: [P.eun, juseyo('버리다', '버려 주세요', '捨ててください')] },
          { id: 'cafe-05-ex2', ko: '영수증하고 빨대 주세요.', kana: 'ヨンスジュンハゴ ッパルテ ジュセヨ', ja: 'レシートとストローをください。', points: [L3.hago, L3.jusNoun] },
        ],
      },
      // ---- 動詞 ----
      {
        id: 'cafe-06', pos: 'verb', ko: '마시다', kana: 'マシダ', ja: '飲む',
        examples: [
          { id: 'cafe-06-ex1', ko: '아이스 아메리카노를 마셔요.', kana: 'アイス アメリカノルル マショヨ', ja: 'アイスアメリカーノを飲みます。', points: [L3.reul, haeyo('마시다', '마셔요', '飲みます')] },
          { id: 'cafe-06-ex2', ko: '저는 녹차를 마실게요.', kana: 'チョヌン ノクチャルル マシルケヨ', ja: '私は緑茶にします。', points: [P.jeo, P.neun, L3.reul, lgeyo('마시다', '마실게요', '飲みますね')] },
        ],
      },
      {
        id: 'cafe-07', pos: 'verb', ko: '먹다', kana: 'モクタ', ja: '食べる',
        examples: [
          { id: 'cafe-07-ex1', ko: '친구랑 케이크를 먹어요.', kana: 'チングラン ケイクルル モゴヨ', ja: '友だちとケーキを食べます。', points: [L3.rang, L3.reul, haeyo('먹다', '먹어요', '食べます')] },
          { id: 'cafe-07-ex2', ko: '여기서 먹을게요.', kana: 'ヨギソ モグルケヨ', ja: '店内で食べます。', points: [L3.yeogiseo, lgeyo('먹다', '먹을게요', '食べますね')] },
        ],
      },
      {
        id: 'cafe-08', pos: 'verb', ko: '주다', kana: 'チュダ', ja: 'くれる・あげる',
        examples: [
          { id: 'cafe-08-ex1', ko: '물 좀 주세요.', kana: 'ムル チョム ジュセヨ', ja: 'お水をください。', points: [L3.jom, L3.jusNoun] },
          { id: 'cafe-08-ex2', ko: '친구가 커피를 줘요.', kana: 'チングガ コピルル ジュォヨ', ja: '友だちがコーヒーをくれます。', points: [L2.ga, L3.reul, haeyo('주다', '줘요', 'くれます')] },
        ],
      },
      {
        id: 'cafe-09', pos: 'verb', ko: '가져가다', kana: 'カジョガダ', ja: '持っていく・持ち帰る',
        related: [{ type: 'ant', ko: '가져오다', kana: 'カジョオダ', ja: '持ってくる' }],
        examples: [
          { id: 'cafe-09-ex1', ko: '가져갈게요.', kana: 'カジョガルケヨ', ja: '持ち帰りにします。', points: [lgeyo('가져가다', '가져갈게요', '持ち帰りますね')] },
          { id: 'cafe-09-ex2', ko: '케이크도 가져가요?', kana: 'ケイクド カジョガヨ？', ja: 'ケーキも持ち帰りますか？', points: [P.do, haeyo('가져가다', '가져가요', '持ち帰りますか')] },
        ],
      },
      // ---- 形容詞 ----
      {
        id: 'cafe-10', pos: 'adj', ko: '맛있다', kana: 'マシッタ', ja: 'おいしい',
        related: [{ type: 'ant', ko: '맛없다', kana: 'マドプタ', ja: 'まずい' }],
        examples: [
          { id: 'cafe-10-ex1', ko: '이 케이크 정말 맛있어요.', kana: 'イ ケイク チョンマル マシッソヨ', ja: 'このケーキ、本当においしいです。', points: [thisRoom, L3.jeongmal, haeyo('맛있다', '맛있어요', 'おいしいです', '発音は［마시써요］。')] },
          { id: 'cafe-10-ex2', ko: '무슨 빵이 맛있어요?', kana: 'ムスン ッパンイ マシッソヨ？', ja: 'どのパンがおいしいですか？', points: [qw('무슨', '何の'), L2.i, haeyo('맛있다', '맛있어요', 'おいしいですか')] },
        ],
      },
      {
        id: 'cafe-11', pos: 'adj', ko: '달다', kana: 'タルダ', ja: '甘い',
        related: [{ type: 'ant', ko: '쓰다', kana: 'ッスダ', ja: '苦い' }],
        examples: [
          { id: 'cafe-11-ex1', ko: '이 라테는 너무 달아요.', kana: 'イ ラテヌン ノム タラヨ', ja: 'このラテは甘すぎます。', points: [thisRoom, P.neun, L3.neomu, haeyo('달다', '달아요', '甘いです')] },
          { id: 'cafe-11-ex2', ko: '딸기 주스도 달아요?', kana: 'ッタルギ ジュスド タラヨ？', ja: 'いちごジュースも甘いですか？', points: [P.do, haeyo('달다', '달아요', '甘いですか')] },
        ],
      },
      {
        id: 'cafe-12', pos: 'adj', ko: '비싸다', kana: 'ピッサダ', ja: '（値段が）高い',
        related: [{ type: 'ant', ko: '싸다', kana: 'ッサダ', ja: '安い' }],
        examples: [
          { id: 'cafe-12-ex1', ko: '여기 커피는 비싸요.', kana: 'ヨギ コピヌン ピッサヨ', ja: 'ここのコーヒーは高いです。', points: [P.neun, haeyo('비싸다', '비싸요', '高いです')] },
          { id: 'cafe-12-ex2', ko: '세트가 더 비싸요?', kana: 'セトゥガ ト ピッサヨ？', ja: 'セットのほうが高いですか？', points: [L2.ga, L3.deo, haeyo('비싸다', '비싸요', '高いですか')] },
        ],
      },
    ],
    dialogue: [
      { id: 'cafe-d01', speaker: 'A', ko: '어서 오세요!', kana: 'オソ オセヨ！', ja: 'いらっしゃいませ！' },
      { id: 'cafe-d02', speaker: 'B', key: true, ko: '아이스 아메리카노 두 잔 주세요.', kana: 'アイス アメリカノ トゥ ジャン ジュセヨ', ja: 'アイスアメリカーノを2杯ください。', points: [native('두 잔', '2杯'), L3.jusNoun] },
      {
        id: 'cafe-d03', speaker: 'A', key: true, ko: '여기서 마셔요? 가져가요?', kana: 'ヨギソ マショヨ？ カジョガヨ？', ja: '店内でお飲みになりますか？お持ち帰りですか？',
        points: [L3.yeogiseo, haeyo('마시다', '마셔요', '飲みますか'), haeyo('가져가다', '가져가요', '持ち帰りますか')],
      },
      { id: 'cafe-d04', speaker: 'B', key: true, ko: '여기서 마실게요.', kana: 'ヨギソ マシルケヨ', ja: '店内で飲みます。', points: [L3.yeogiseo, lgeyo('마시다', '마실게요', '飲みますね')] },
      { id: 'cafe-d05', speaker: 'A', ko: '케이크도 있어요.', kana: 'ケイクド イッソヨ', ja: 'ケーキもございますよ。' },
      {
        id: 'cafe-d06', speaker: 'B', key: true, ko: '그럼 치즈 케이크하고 쿠키 하나 주세요.', kana: 'クロム チジュ ケイクハゴ クキ ハナ ジュセヨ', ja: 'じゃあ、チーズケーキとクッキーを1つください。',
        points: [L3.geureom, L3.hago, native('하나', '1つ'), L3.jusNoun],
      },
      { id: 'cafe-d07', speaker: 'A', ko: '모두 만 이천 원이에요.', kana: 'モドゥ マンニチョヌォニエヨ', ja: '全部で12,000ウォンです。' },
      {
        id: 'cafe-d08', speaker: 'B', key: true, ko: '카드 돼요?', kana: 'カドゥ ドェヨ？', ja: 'カードは使えますか？',
        points: [haeyo('되다', '돼요', 'できますか', '「できる・使える・大丈夫だ」の意味でよく使う。')],
      },
      {
        id: 'cafe-d09', speaker: 'A', key: true, ko: '네, 돼요. 영수증 필요해요?', kana: 'ネ、ドェヨ。ヨンスジュン ピリョヘヨ？', ja: 'はい、使えます。レシートは必要ですか？',
        points: [haeyo('되다', '돼요', 'できます'), haeyo('필요하다', '필요해요', '必要ですか')],
      },
      { id: 'cafe-d10', speaker: 'B', key: true, ko: '아니요, 괜찮아요.', kana: 'アニヨ、クェンチャナヨ', ja: 'いいえ、大丈夫です。', points: [haeyo('괜찮다', '괜찮아요', '大丈夫です', '発音は［괜차나요］。ㅎ は読まない。')] },
      {
        id: 'cafe-d11', speaker: 'A', key: true, ko: '진동벨이에요. 잠깐만 기다려 주세요.', kana: 'チンドンベリエヨ。チャムッカンマン キダリョ ジュセヨ', ja: '呼び出しベルです。少々お待ちください。',
        points: [L2.ieyo, L3.jamkkanman, juseyo('기다리다', '기다려 주세요', '待ってください')],
      },
      { id: 'cafe-d12', speaker: 'A', ko: '아이스 아메리카노 두 잔, 여기 있어요.', kana: 'アイス アメリカノ トゥ ジャン、ヨギ イッソヨ', ja: 'アイスアメリカーノ2杯、お待たせしました。' },
      {
        id: 'cafe-d13', speaker: 'B', key: true, ko: '저기요, 얼음을 좀 더 넣어 주세요.', kana: 'チョギヨ、オルムル チョム ト ノオ ジュセヨ', ja: 'すみません、氷をもう少し入れてください。',
        points: [L3.jeogiyo, L3.eul, L3.jom, L3.deo, juseyo('넣다', '넣어 주세요', '入れてください', '発音は［너어］。')],
      },
      { id: 'cafe-d14', speaker: 'A', ko: '네, 잠깐만요.', kana: 'ネ、チャムッカンマンニョ', ja: 'はい、少々お待ちください。' },
      { id: 'cafe-d15', speaker: 'B', key: true, ko: '와, 케이크 정말 맛있어요!', kana: 'ワ、ケイク チョンマル マシッソヨ！', ja: 'わあ、ケーキ本当においしいです！', points: [L3.jeongmal, haeyo('맛있다', '맛있어요', 'おいしいです')] },
    ],
  },
]

// ---- 練習・復習用の共通形 ----

export type Item = {
  id: string
  kind: 'word' | 'sentence' | 'basic'
  sceneId: string
  ko: string
  kana: string
  ja: string
  note?: string
}

export const allItems: Item[] = scenes.flatMap((s) => [
  ...s.words.map((w): Item => ({ id: w.id, kind: 'word', sceneId: s.id, ko: w.ko, kana: w.kana, ja: w.ja, note: w.note })),
  ...keySentences(s).map((e): Item => ({ id: e.id, kind: 'sentence', sceneId: s.id, ko: e.ko, kana: e.kana, ja: e.ja })),
]).concat(
  // 基本単語（sceneId にはカテゴリidを入れる → siblings() がそのまま同じカテゴリのダミーを返す）
  basicCategories.flatMap((c) =>
    basicWords(c).map((b): Item => ({ id: b.id, kind: 'basic', sceneId: c.id, ko: b.ko, kana: b.kana, ja: b.ja, note: b.note })),
  ),
)

const itemMap = new Map(allItems.map((i) => [i.id, i]))

export function findItem(id: string): Item | undefined {
  return itemMap.get(id)
}

/** 同じシーン・同じ種類のほかの項目（選択肢やタイルのダミー用） */
export function siblings(id: string): Item[] {
  const it = itemMap.get(id)
  if (!it) return []
  return allItems.filter((x) => x.id !== id && x.sceneId === it.sceneId && x.kind === it.kind)
}

/** ② 例文：会話文の中の重要文（key の行） */
export function keySentences(scene: Scene): Sentence[] {
  return scene.dialogue.filter((l) => l.key).map(({ id, ko, kana, ja, points }) => ({ id, ko, kana, ja, points }))
}

const sentenceMap = new Map(
  scenes.flatMap((s) => [...keySentences(s), ...s.words.flatMap((w) => w.examples)]).map((x) => [x.id, x]),
)

export function findSentence(id: string): Sentence | undefined {
  return sentenceMap.get(id)
}
