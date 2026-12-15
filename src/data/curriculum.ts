// レッスン（文法×シーン）の一覧。docs/curriculum.md をデータにしたもの。
// 文法の解説本文は grammar.ts に id で置く。解説がまだない項目は「追加予定」と表示する。

export type GrammarEntry = { id: string; title: string }

export type Lesson = {
  no: number
  title: string
  emoji: string
  /** 中身（シーン）ができているレッスンだけ持つ */
  sceneId?: string
  grammar: GrammarEntry[]
}

const g = (id: string, title: string): GrammarEntry => ({ id, title })

export const introGrammar: GrammarEntry[] = [
  g('conj-basics', '語幹と語尾・動詞と形容詞'),
  g('g-spacing', '分かち書き（スペースの入れ方）'),
  g('pronoun-personal', '人称代名詞（私・あなた）'),
  g('pronoun-demonstrative', '指示代名詞（こそあど）'),
  g('pronoun-contraction', '会話でよく使う縮約形'),
]

export const lessons: Lesson[] = [
  { no: 0, title: 'はじめてのあいさつ', emoji: '👋', sceneId: 'greeting', grammar: [] },
  {
    no: 1, title: '空港・入国審査', emoji: '✈️', sceneId: 'airport',
    grammar: [
      g('conj-copula', '-입니다/입니까?（〜です／〜ですか）'),
      g('particle-eun-neun', '은/는（〜は）'),
      g('particle-do', '도（〜も）'),
      g('g-anida', '이/가 아닙니다（〜ではありません）'),
      g('conj-hamnida', '-ㅂ니다/습니다（〜です・〜ます）'),
      g('g-question-words', '疑問詞（何・どこ・いつ…）'),
    ],
  },
  {
    no: 2, title: 'ホテルのチェックイン', emoji: '🏨', sceneId: 'hotel',
    grammar: [
      g('particle-i-ga', '이/가（〜が）'),
      g('g-yeyo', '예요/이에요（〜です）'),
      g('particle-e', '에（〜に：場所・時間）'),
      g('particle-ui', '의（〜の）'),
      g('g-sino-numbers', '漢数詞（部屋番号・階）'),
    ],
  },
  {
    no: 3, title: 'カフェで注文', emoji: '☕', sceneId: 'cafe',
    grammar: [
      g('conj-haeyo', '해요体（-아요/어요）'),
      g('particle-eul-reul', '을/를（〜を）'),
      g('particle-wa-gwa', '하고・과/와・(이)랑（〜と）'),
      g('g-native-numbers', '固有数詞（ひとつ・ふたつ）'),
      g('g-juseyo', '-아/어 주세요（〜してください）'),
      g('g-lgeyo', '-(으)ㄹ게요（〜しますね）'),
    ],
  },
  {
    no: 4, title: 'コンビニ・屋台で食べ歩き', emoji: '🍢',
    grammar: [
      g('conj-negation', '안／-지 않다（〜しない）'),
      g('g-neyo', '-네요（〜ですね）'),
      g('g-yo-iyo', '요/이요（〜です：短い返事）'),
      g('conj-irregular', '変則活用（ㅂ・으 ほか）'),
      g('particle-eseo', '에서（〜で：場所）'),
    ],
  },
  {
    no: 5, title: '地下鉄・タクシーで移動', emoji: '🚇',
    grammar: [
      g('particle-euro', '(으)로（〜で・〜へ）'),
      g('particle-buteo-kkaji', '에서〜까지・부터〜까지（〜から〜まで）'),
      g('conj-honorific', '-(으)세요（〜なさいます・〜してください）'),
      g('g-jusigesseoyo', '-아/어 주시겠어요?（〜していただけますか）'),
    ],
  },
  {
    no: 6, title: '買い物（服・コスメ）', emoji: '🛍️',
    grammar: [
      g('g-a-boda', '-아/어 보다（〜してみる）'),
      g('g-a-boida', '-아/어 보이다（〜に見える）'),
      g('g-ado-dwaeyo', '-아/어도 돼요?（〜してもいいですか）'),
      g('g-jiman', '-지만（〜だけど）'),
      g('g-adj-attr', '-(으)ㄴ＋名詞（〜い○○・〜な○○）'),
      g('g-irr-h-reu', 'ㅎ変則・르変則'),
    ],
  },
  {
    no: 7, title: '道に迷ったとき', emoji: '🗺️',
    grammar: [
      g('conj-aseo', '-아/어서（〜して・〜なので）'),
      g('g-myeon', '-(으)면（〜したら）'),
      g('g-aya', '-아/어야 되다/하다（〜しなければならない）'),
      g('g-l-su-itda', '-(으)ㄹ 수 있다/없다（〜できる／できない）'),
      g('g-mot', '못（〜できない）'),
      g('g-irr-d', 'ㄷ変則'),
    ],
  },
  {
    no: 8, title: '友達と週末の話', emoji: '🎬',
    grammar: [
      g('conj-past', '-았/었어요（過去形）'),
      g('g-yeosseoyo', '였어요/이었어요（〜でした）'),
      g('g-go', '-고（〜して・〜で）'),
      g('conj-want', '-고 싶다・-고 싶어 하다（〜したい）'),
      g('g-janayo', '-잖아요（〜じゃないですか）'),
    ],
  },
  {
    no: 9, title: '友達と約束する', emoji: '📅',
    grammar: [
      g('g-lkkayo', '-(으)ㄹ까요?（〜しましょうか）'),
      g('g-llaeyo', '-(으)ㄹ래요（〜します・〜したいです）'),
      g('g-l-geoyeyo', '-(으)ㄹ 거예요（〜するつもりです）'),
      g('g-psida', '-(으)ㅂ시다（〜しましょう）'),
      g('g-reo', '-(으)러（〜しに）'),
      g('g-gesseoyo', '-겠어요（意志・推量）'),
    ],
  },
  {
    no: 10, title: '韓国料理店で', emoji: '🍲',
    grammar: [
      g('g-honorific-special', '敬語の基本形と特殊な形（드시다・계시다）'),
      g('g-sipsio', '-(으)십시오（〜してください）'),
      g('g-jiyo', '-지요?（〜でしょう？）'),
      g('g-neun-ge-jota', '-는 게 좋다（〜するのがよい）'),
      g('g-nikka', '-(으)니까（〜なので）'),
    ],
  },
  {
    no: 11, title: 'ドラマ・推しの話', emoji: '📺',
    grammar: [
      g('g-go-isseoyo', '-고 있어요（〜しています）'),
      g('g-neun-attr', '-는＋名詞（〜する○○）'),
      g('g-eun-past-attr', '-(으)ㄴ＋名詞（〜した○○）'),
      g('g-eun-jeok', '-(으)ㄴ 적이 있다/없다（〜したことがある）'),
      g('g-gunyo', '-군요（〜ですね）'),
      g('g-geot-gatda', '-(으)ㄴ/는/(으)ㄹ 것 같다（〜のようだ）'),
      g('g-pyeon', '-는 편이다（〜する方だ）'),
    ],
  },
  {
    no: 12, title: '韓国の家庭にお呼ばれ', emoji: '🏠',
    grammar: [
      g('g-particle-honorific', '助詞の敬語（께・께서）'),
      g('g-iseyo', '-(이)세요（〜でいらっしゃいます）'),
      g('g-eusyeosseoyo', '-(으)셨어요（〜されました）'),
      g('g-isyeosseoyo', '-(이)셨어요（〜でいらっしゃいました）'),
      g('g-a-deurida', '-아/어 드리다・주시다（〜して差し上げる・くださる）'),
      g('particle-ege', '한테/한테서（〜に・〜から）'),
    ],
  },
  {
    no: 13, title: '病院・薬局（困ったとき）', emoji: '💊',
    grammar: [
      g('g-ji-maseyo', '-지 마세요（〜しないでください）'),
      g('g-ji-malgo', '-지 말고（〜しないで）'),
      g('g-gi-jeone', '-기 전에（〜する前に）'),
      g('g-eun-hue', '-(으)ㄴ 후에/다음에（〜してから）'),
      g('g-ttaemune', '때문에（〜のせいで）'),
      g('g-gi-ttaemune', '-기 때문에（〜なので）'),
      g('g-irr-s', 'ㅅ変則'),
    ],
  },
  {
    no: 14, title: '次の旅行の計画', emoji: '🧳',
    grammar: [
      g('g-ryeogo-hada', '-(으)려고 하다（〜しようとする）'),
      g('g-ryeogoyo', '-(으)려고요（〜しようと思いまして）'),
      g('g-lkka-hada', '-(으)ㄹ까 하다（〜しようかと思う）'),
      g('g-geona', '-거나（〜したり）'),
      g('g-giro-hada', '-기로 하다（〜することにする）'),
      g('g-myeonseo', '-(으)면서（〜しながら）'),
      g('g-seumnidaman', '-ㅂ/습니다만（〜ですが）'),
    ],
  },
  {
    no: 15, title: '留学・韓国生活の話', emoji: '🎓',
    grammar: [
      g('g-eun-ji', '-(으)ㄴ 지（〜してから）'),
      g('g-l-ttae', '-(으)ㄹ 때（〜する時）'),
      g('g-i-ga-doeda', '이/가 되다（〜になる）'),
      g('g-eojida', '-아/어지다（〜になる）'),
      g('g-gi-swipda', '-기 쉽다/어렵다（〜しやすい・しにくい）'),
      g('g-gi-wihaeseo', '-기 위해서（〜するために）'),
      g('g-neunde', '-는데（〜だけど）'),
    ],
  },
  {
    no: 16, title: '友達の恋愛相談', emoji: '💌',
    grammar: [
      g('g-lkka-bwa', '-(으)ㄹ까 봐（〜するかと思って）'),
      g('g-asseumyeon', '-았/었으면 좋겠다（〜したらいいな）'),
      g('g-ge', '-게（〜く・〜に）'),
      g('g-ji-motada', '-지 못하다（〜できない）'),
      g('g-in-attr', '인＋名詞（〜である○○）'),
      g('g-a-itda', '-아/어 있다（〜している：状態）'),
      g('g-l-attr', '-(으)ㄹ＋名詞（〜する○○）'),
    ],
  },
  {
    no: 17, title: '伝言・うわさ話', emoji: '📣',
    grammar: [
      g('g-ndago', '-ㄴ/는다고 하다（〜だそうだ）'),
      g('g-irago', '-(이)라고 하다（〜だと言う）'),
      g('g-nyago', '-냐고 하다（〜かと聞く）'),
      g('g-rago', '-(으)라고 하다（〜しろと言う）'),
      g('g-jago', '-자고 하다（〜しようと言う）'),
    ],
  },
]

export const summaryGrammar: GrammarEntry[] = [
  g('g-sum-attr', '連体形のまとめ'),
  g('g-sum-future', '未来形のまとめ'),
  g('g-sum-indirect', '間接話法のまとめ'),
]

export function lessonOfGrammar(id: string): Lesson | undefined {
  return lessons.find((l) => l.grammar.some((x) => x.id === id))
}

export function lessonOfScene(sceneId: string): Lesson | undefined {
  return lessons.find((l) => l.sceneId === sceneId)
}
