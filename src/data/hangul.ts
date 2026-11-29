export type Jamo = { jamo: string; sample: string; kana: string; hint?: string }

export const basicConsonants: Jamo[] = [
  { jamo: 'ㄱ', sample: '가', kana: 'カ／ガ', hint: '語中ではガ' },
  { jamo: 'ㄴ', sample: '나', kana: 'ナ' },
  { jamo: 'ㄷ', sample: '다', kana: 'タ／ダ', hint: '語中ではダ' },
  { jamo: 'ㄹ', sample: '라', kana: 'ラ' },
  { jamo: 'ㅁ', sample: '마', kana: 'マ' },
  { jamo: 'ㅂ', sample: '바', kana: 'パ／バ', hint: '語中ではバ' },
  { jamo: 'ㅅ', sample: '사', kana: 'サ' },
  { jamo: 'ㅇ', sample: '아', kana: '無音', hint: 'パッチムではン(ng)' },
  { jamo: 'ㅈ', sample: '자', kana: 'チャ／ジャ', hint: '語中ではジャ' },
  { jamo: 'ㅎ', sample: '하', kana: 'ハ' },
]

export const aspiratedConsonants: Jamo[] = [
  { jamo: 'ㅊ', sample: '차', kana: 'チャ', hint: '息を強く出す' },
  { jamo: 'ㅋ', sample: '카', kana: 'カ', hint: '息を強く出す' },
  { jamo: 'ㅌ', sample: '타', kana: 'タ', hint: '息を強く出す' },
  { jamo: 'ㅍ', sample: '파', kana: 'パ', hint: '息を強く出す' },
]

export const tenseConsonants: Jamo[] = [
  { jamo: 'ㄲ', sample: '까', kana: 'ッカ', hint: '息を出さず詰まらせる' },
  { jamo: 'ㄸ', sample: '따', kana: 'ッタ', hint: '息を出さず詰まらせる' },
  { jamo: 'ㅃ', sample: '빠', kana: 'ッパ', hint: '息を出さず詰まらせる' },
  { jamo: 'ㅆ', sample: '싸', kana: 'ッサ', hint: '息を出さず詰まらせる' },
  { jamo: 'ㅉ', sample: '짜', kana: 'ッチャ', hint: '息を出さず詰まらせる' },
]

export const basicVowels: Jamo[] = [
  { jamo: 'ㅏ', sample: '아', kana: 'ア' },
  { jamo: 'ㅑ', sample: '야', kana: 'ヤ' },
  { jamo: 'ㅓ', sample: '어', kana: 'オ', hint: '口を大きく開ける' },
  { jamo: 'ㅕ', sample: '여', kana: 'ヨ', hint: '口を大きく開ける' },
  { jamo: 'ㅗ', sample: '오', kana: 'オ', hint: '唇をすぼめる' },
  { jamo: 'ㅛ', sample: '요', kana: 'ヨ', hint: '唇をすぼめる' },
  { jamo: 'ㅜ', sample: '우', kana: 'ウ', hint: '唇をすぼめる' },
  { jamo: 'ㅠ', sample: '유', kana: 'ユ', hint: '唇をすぼめる' },
  { jamo: 'ㅡ', sample: '으', kana: 'ウ', hint: '唇を横に引く' },
  { jamo: 'ㅣ', sample: '이', kana: 'イ' },
]

export const compoundVowels: Jamo[] = [
  { jamo: 'ㅐ', sample: '애', kana: 'エ' },
  { jamo: 'ㅔ', sample: '에', kana: 'エ' },
  { jamo: 'ㅘ', sample: '와', kana: 'ワ' },
  { jamo: 'ㅝ', sample: '워', kana: 'ウォ' },
  { jamo: 'ㅚ', sample: '외', kana: 'ウェ' },
  { jamo: 'ㅟ', sample: '위', kana: 'ウィ' },
  { jamo: 'ㅢ', sample: '의', kana: 'ウィ' },
]
