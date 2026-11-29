export type Word = { ko: string; ja: string }

export type Phrase = {
  id: string
  ko: string
  kana: string
  ja: string
  /** 使う場面の補足 */
  note?: string
  words: Word[]
  grammar?: { title: string; body: string }
}

export type Unit = {
  id: string
  title: string
  description: string
  phrases: Phrase[]
}

export const units: Unit[] = [
  {
    id: 'greeting',
    title: 'あいさつ',
    description: '毎日使う基本のひとこと',
    phrases: [
      {
        id: 'greeting-01',
        ko: '안녕하세요.',
        kana: 'アンニョンハセヨ',
        ja: 'こんにちは。',
        note: '朝・昼・夜いつでも使える基本のあいさつ。',
        words: [
          { ko: '안녕', ja: '安寧（あんねい）＝元気・無事' },
          { ko: '하세요', ja: '〜でいらっしゃいます' },
        ],
        grammar: {
          title: '-세요：ていねいな言い方',
          body: '動詞や形容詞に付けると「〜なさいます」「〜してください」という丁寧な形になる。안녕하세요は直訳すると「お元気でいらっしゃいますか」。',
        },
      },
      {
        id: 'greeting-02',
        ko: '안녕히 가세요.',
        kana: 'アンニョンイ カセヨ',
        ja: 'さようなら。（去る人に）',
        note: '相手が帰るとき、見送る側が言う。',
        words: [
          { ko: '안녕히', ja: '安らかに・お元気で' },
          { ko: '가세요', ja: '行ってください（가다＝行く）' },
        ],
        grammar: {
          title: '去る人と残る人で言い分ける',
          body: '相手が去る → 가세요（行ってください）。自分が去って相手が残る → 계세요（いてください）。',
        },
      },
      {
        id: 'greeting-03',
        ko: '안녕히 계세요.',
        kana: 'アンニョンイ ケセヨ',
        ja: 'さようなら。（残る人に）',
        note: '自分が店や家を出るとき、残る相手に言う。',
        words: [
          { ko: '안녕히', ja: '安らかに・お元気で' },
          { ko: '계세요', ja: 'いてください（계시다＝いらっしゃる）' },
        ],
        grammar: {
          title: '去る人と残る人で言い分ける',
          body: '相手が去る → 가세요（行ってください）。自分が去って相手が残る → 계세요（いてください）。',
        },
      },
      {
        id: 'greeting-04',
        ko: '감사합니다.',
        kana: 'カムサハムニダ',
        ja: 'ありがとうございます。',
        words: [
          { ko: '감사', ja: '感謝' },
          { ko: '합니다', ja: 'します（하다＝する）' },
        ],
        grammar: {
          title: '-ㅂ니다／-습니다：かしこまった丁寧形',
          body: '接客・初対面・ニュースなどで使う一番丁寧な語尾。감사（感謝）＋합니다（します）で「感謝します」。',
        },
      },
      {
        id: 'greeting-05',
        ko: '죄송합니다.',
        kana: 'チェソンハムニダ',
        ja: '申し訳ありません。',
        words: [
          { ko: '죄송', ja: '恐縮' },
          { ko: '합니다', ja: 'します' },
        ],
        grammar: {
          title: '名詞＋하다＝〜する',
          body: '名詞に하다を付けると動詞になる。감사하다（感謝する）、죄송하다（申し訳ない）、공부하다（勉強する）。日本語の「〜する」と同じ発想。',
        },
      },
      {
        id: 'greeting-06',
        ko: '괜찮아요.',
        kana: 'ケンチャナヨ',
        ja: '大丈夫です。',
        note: '語尾を上げると「大丈夫ですか？」になる。',
        words: [
          { ko: '괜찮다', ja: '大丈夫だ・構わない' },
          { ko: '-아요', ja: '〜です（やわらかい丁寧語尾）' },
        ],
        grammar: {
          title: '-아요／-어요：やわらかい丁寧形',
          body: '日常会話で一番よく使う丁寧語尾。同じ形のまま、語尾を上げれば疑問文になる。',
        },
      },
      {
        id: 'greeting-07',
        ko: '처음 뵙겠습니다.',
        kana: 'チョウム ペプケッスムニダ',
        ja: 'はじめまして。',
        words: [
          { ko: '처음', ja: '初めて' },
          { ko: '뵙겠습니다', ja: 'お目にかかります（뵙다＝お目にかかる）' },
        ],
        grammar: {
          title: '-겠-：意志・控えめな気持ち',
          body: '「〜します」という話し手の意志や、控えめな気持ちを表す。잘 먹겠습니다（いただきます）にも入っている。',
        },
      },
      {
        id: 'greeting-08',
        ko: '만나서 반가워요.',
        kana: 'マンナソ パンガウォヨ',
        ja: 'お会いできてうれしいです。',
        words: [
          { ko: '만나서', ja: '会えて（만나다＝会う）' },
          { ko: '반가워요', ja: 'うれしいです（반갑다＝会えてうれしい）' },
        ],
        grammar: {
          title: '-아서／-어서：〜して（理由）',
          body: '前の部分が理由になる。만나다＋아서 → 만나서「会えて」。고마워서（ありがたくて）のようにも使う。',
        },
      },
      {
        id: 'greeting-09',
        ko: '잘 먹겠습니다.',
        kana: 'チャル モッケッスムニダ',
        ja: 'いただきます。',
        note: '食べ終わったら 잘 먹었습니다（ごちそうさまでした）。',
        words: [
          { ko: '잘', ja: 'よく・しっかり' },
          { ko: '먹겠습니다', ja: '食べます（먹다＝食べる）' },
        ],
        grammar: {
          title: '잘＋動詞：よく〜する',
          body: '잘は「上手に・しっかり」。잘 먹겠습니다は「しっかり食べます」で「いただきます」の意味になる。',
        },
      },
      {
        id: 'greeting-10',
        ko: '또 만나요.',
        kana: 'ト マンナヨ',
        ja: 'また会いましょう。',
        words: [
          { ko: '또', ja: 'また' },
          { ko: '만나요', ja: '会いましょう（만나다＝会う）' },
        ],
        grammar: {
          title: '-아요／-어요は勧誘にも使える',
          body: '同じ形が文脈で「〜します」「〜しますか？」「〜しましょう」になる万能語尾。',
        },
      },
    ],
  },
]

export const allPhrases: Phrase[] = units.flatMap((u) => u.phrases)

export function findPhrase(id: string): Phrase | undefined {
  return allPhrases.find((p) => p.id === id)
}

export function unitOf(phraseId: string): Unit | undefined {
  return units.find((u) => u.phrases.some((p) => p.id === phraseId))
}
