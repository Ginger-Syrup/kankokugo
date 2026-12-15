// 基本単語コーナー：曜日・数字・疑問詞など、まとめて覚えたほうがいい語

export type BasicWord = { id: string; ko: string; kana: string; ja: string; note?: string }

export type BasicCategory = {
  id: string
  title: string
  emoji: string
  description: string
  /** 主に使うレッスン番号 */
  lessons: number[]
  /** 空なら「準備中」 */
  groups: { heading: string; note?: string; words: BasicWord[] }[]
}

const w = (id: string, ko: string, kana: string, ja: string, note?: string): BasicWord => ({ id, ko, kana, ja, note })

export const basicCategories: BasicCategory[] = [
  {
    id: 'question-words',
    title: '疑問詞',
    emoji: '❓',
    description: '何・どこ・いつ・誰・いくら',
    lessons: [1, 2, 3],
    groups: [
      {
        heading: 'よく使う疑問詞',
        words: [
          w('qw-01', '뭐', 'ムォ', '何', '会話ではこちらが普通'),
          w('qw-02', '무엇', 'ムオッ', '何（かしこまった形）'),
          w('qw-03', '어디', 'オディ', 'どこ'),
          w('qw-04', '언제', 'オンジェ', 'いつ'),
          w('qw-05', '누구', 'ヌグ', '誰'),
          w('qw-06', '왜', 'ウェ', 'なぜ'),
          w('qw-07', '어떻게', 'オットッケ', 'どうやって・どのように'),
          w('qw-08', '얼마', 'オルマ', 'いくら'),
        ],
      },
      {
        heading: '名詞の前に付ける疑問詞',
        note: '後ろに名詞を続けて使う。몇 시（何時）、무슨 요일（何曜日）、어느 나라（どの国）。',
        words: [
          w('qw-09', '몇', 'ミョッ', 'いくつの・何〜（数を聞く）'),
          w('qw-10', '무슨', 'ムスン', '何の・何〜（種類を聞く）'),
          w('qw-11', '어느', 'オヌ', 'どの'),
          w('qw-12', '어떤', 'オットン', 'どんな'),
        ],
      },
      {
        heading: 'セットで覚える言い方',
        words: [
          w('qw-13', '며칠', 'ミョチル', '何日・何日間'),
          w('qw-14', '얼마나', 'オルマナ', 'どのくらい'),
          w('qw-15', '몇 개', 'ミョッケ', '何個'),
          w('qw-16', '몇 명', 'ミョンミョン', '何人'),
          w('qw-17', '몇 시', 'ミョッシ', '何時'),
        ],
      },
    ],
  },
  {
    id: 'sino-numbers',
    title: '漢数詞',
    emoji: '🔢',
    description: '일・이・삼… 値段・日数・番号',
    lessons: [1, 2, 3, 5],
    groups: [
      {
        heading: '0〜10',
        words: [
          w('sn-00', '영', 'ヨン', '0（ゼロ）', '電話番号では 공（コン）'),
          w('sn-01', '일', 'イル', '1'),
          w('sn-02', '이', 'イ', '2'),
          w('sn-03', '삼', 'サム', '3'),
          w('sn-04', '사', 'サ', '4'),
          w('sn-05', '오', 'オ', '5'),
          w('sn-06', '육', 'ユク', '6'),
          w('sn-07', '칠', 'チル', '7'),
          w('sn-08', '팔', 'パル', '8'),
          w('sn-09', '구', 'ク', '9'),
          w('sn-10', '십', 'シプ', '10'),
        ],
      },
      {
        heading: '大きい数',
        note: '日本語と同じく組み合わせる。십일（11）、이십（20）、이십오（25）。1万は 일만 ではなく 만 だけ。',
        words: [
          w('sn-11', '이십', 'イシプ', '20'),
          w('sn-12', '백', 'ペク', '100'),
          w('sn-13', '천', 'チョン', '1,000'),
          w('sn-14', '만', 'マン', '10,000'),
          w('sn-15', '십만', 'シムマン', '100,000'),
        ],
      },
      {
        heading: '使い方',
        note: '値段・日数・階・分・電話番号などは漢数詞で言う。個数や時刻の「〜時」は固有数詞（하나・둘…）を使う。',
        words: [
          w('sn-16', '오천 원', 'オチョヌォン', '5,000ウォン'),
          w('sn-17', '만 원', 'マヌォン', '10,000ウォン'),
          w('sn-18', '일주일', 'イルチュイル', '1週間'),
          w('sn-19', '삼 일', 'サミル', '3日（間）'),
          w('sn-20', '이 층', 'イチュン', '2階'),
          w('sn-21', '십 분', 'シップン', '10分'),
        ],
      },
    ],
  },
  {
    id: 'native-numbers',
    title: '固有数詞',
    emoji: '🖐️',
    description: '하나・둘・셋… 個数・人数・時刻',
    lessons: [3, 4],
    groups: [
      {
        heading: '1〜10',
        note: '1〜4は後ろに 잔・개・명 などが付くと形が縮む（한 잔・두 잔・세 잔・네 잔）。',
        words: [
          w('nn-01', '하나', 'ハナ', '1つ', '助数詞の前では 한'),
          w('nn-02', '둘', 'トゥル', '2つ', '助数詞の前では 두'),
          w('nn-03', '셋', 'セッ', '3つ', '助数詞の前では 세'),
          w('nn-04', '넷', 'ネッ', '4つ', '助数詞の前では 네'),
          w('nn-05', '다섯', 'タソッ', '5つ'),
          w('nn-06', '여섯', 'ヨソッ', '6つ'),
          w('nn-07', '일곱', 'イルゴプ', '7つ'),
          w('nn-08', '여덟', 'ヨドル', '8つ'),
          w('nn-09', '아홉', 'アホプ', '9つ'),
          w('nn-10', '열', 'ヨル', '10'),
        ],
      },
      {
        heading: '20〜50',
        note: '열하나（11）、스물다섯（25）のように組み合わせる。数えられるのは99まで。',
        words: [
          w('nn-11', '스물', 'スムル', '20', '助数詞の前では 스무'),
          w('nn-12', '서른', 'ソルン', '30'),
          w('nn-13', '마흔', 'マフン', '40'),
          w('nn-14', '쉰', 'シュィン', '50'),
        ],
      },
      {
        heading: '助数詞と一緒に',
        note: '個数・杯数・人数・年齢・「〜時」は固有数詞。「〜分」「〜ウォン」は漢数詞なので、1時10分は 한 시 십 분。',
        words: [
          w('nn-15', '한 개', 'ハン ゲ', '1個'),
          w('nn-16', '두 잔', 'トゥ ジャン', '2杯'),
          w('nn-17', '세 명', 'セ ミョン', '3人'),
          w('nn-18', '네 시', 'ネ シ', '4時'),
          w('nn-19', '스무 살', 'スム サル', '20歳'),
          w('nn-20', '한 번', 'ハン ボン', '1回'),
        ],
      },
    ],
  },
  { id: 'weekdays', title: '曜日', emoji: '📆', description: '월요일〜일요일・주말', lessons: [8, 9], groups: [] },
  { id: 'dates', title: '月・日付', emoji: '🗓️', description: '1월〜12월・며칠', lessons: [9, 14], groups: [] },
  { id: 'time', title: '時間', emoji: '⏰', description: '〜시〜분・오전・오후', lessons: [2, 9], groups: [] },
  { id: 'time-words', title: '時の表現', emoji: '⌛', description: '오늘・어제・내일・지금', lessons: [8, 9], groups: [] },
  { id: 'seasons', title: '季節・天気', emoji: '🌸', description: '봄・여름・가을・겨울・날씨', lessons: [14, 15], groups: [] },
  { id: 'family', title: '家族', emoji: '👨‍👩‍👧', description: '엄마・아빠・언니・오빠', lessons: [12], groups: [] },
  { id: 'colors', title: '色', emoji: '🎨', description: '빨간색・파란색・검은색', lessons: [6], groups: [] },
  { id: 'positions', title: '位置・方向', emoji: '🧭', description: '위・아래・앞・뒤・오른쪽', lessons: [7], groups: [] },
  { id: 'body', title: '体・体調', emoji: '🩺', description: '머리・배・아프다', lessons: [13], groups: [] },
  { id: 'adjective-pairs', title: '反対の形容詞', emoji: '↔️', description: '크다/작다・비싸다/싸다', lessons: [6], groups: [] },
]

export function findBasicCategory(id: string): BasicCategory | undefined {
  return basicCategories.find((c) => c.id === id)
}

export function basicWords(c: BasicCategory): BasicWord[] {
  return c.groups.flatMap((g) => g.words)
}
