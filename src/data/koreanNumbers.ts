import type { Locale } from '../contexts/LanguageContext'

export interface KoreanNumberEntry {
  value: number
  hangul: string
  romanized: string
}

export interface NumberUsageRule {
  id: string
  system: 'native' | 'sino' | 'mixed'
  label: Record<Locale, string>
  example: string
  note: Record<Locale, string>
}

export const nativeOnes: KoreanNumberEntry[] = [
  { value: 1, hangul: '하나', romanized: 'hana' },
  { value: 2, hangul: '둘', romanized: 'dul' },
  { value: 3, hangul: '셋', romanized: 'set' },
  { value: 4, hangul: '넷', romanized: 'net' },
  { value: 5, hangul: '다섯', romanized: 'daseot' },
  { value: 6, hangul: '여섯', romanized: 'yeoseot' },
  { value: 7, hangul: '일곱', romanized: 'ilgop' },
  { value: 8, hangul: '여덟', romanized: 'yeodeol' },
  { value: 9, hangul: '아홉', romanized: 'ahop' },
  { value: 10, hangul: '열', romanized: 'yeol' },
]

export const nativeTens: KoreanNumberEntry[] = [
  { value: 20, hangul: '스물', romanized: 'seumul' },
  { value: 30, hangul: '서른', romanized: 'seoreun' },
  { value: 40, hangul: '마흔', romanized: 'maheun' },
  { value: 50, hangul: '쉰', romanized: 'swin' },
  { value: 60, hangul: '예순', romanized: 'yesun' },
  { value: 70, hangul: '일흔', romanized: 'ilheun' },
  { value: 80, hangul: '여든', romanized: 'yeodeun' },
  { value: 90, hangul: '아흔', romanized: 'aheun' },
]

export const sinoDigits: KoreanNumberEntry[] = [
  { value: 0, hangul: '영 / 공', romanized: 'yeong / gong' },
  { value: 1, hangul: '일', romanized: 'il' },
  { value: 2, hangul: '이', romanized: 'i' },
  { value: 3, hangul: '삼', romanized: 'sam' },
  { value: 4, hangul: '사', romanized: 'sa' },
  { value: 5, hangul: '오', romanized: 'o' },
  { value: 6, hangul: '육', romanized: 'yuk' },
  { value: 7, hangul: '칠', romanized: 'chil' },
  { value: 8, hangul: '팔', romanized: 'pal' },
  { value: 9, hangul: '구', romanized: 'gu' },
  { value: 10, hangul: '십', romanized: 'sip' },
]

export const counterChanges = [
  { plain: '하나', counter: '한', romanized: 'hana -> han', example: '한 개' },
  { plain: '둘', counter: '두', romanized: 'dul -> du', example: '두 명' },
  { plain: '셋', counter: '세', romanized: 'set -> se', example: '세 잔' },
  { plain: '넷', counter: '네', romanized: 'net -> ne', example: '네 권' },
  { plain: '스물', counter: '스무', romanized: 'seumul -> seumu', example: '스무 살' },
]

export const numberUsageRules: NumberUsageRule[] = [
  {
    id: 'objects',
    system: 'native',
    label: { en: 'Counting objects', nl: 'Voorwerpen tellen' },
    example: '사과 세 개',
    note: { en: 'Use native numbers with counters.', nl: 'Gebruik native getallen met tellers.' },
  },
  {
    id: 'age',
    system: 'native',
    label: { en: 'Age', nl: 'Leeftijd' },
    example: '스무 살',
    note: { en: 'Age uses native numbers with 살.', nl: 'Leeftijd gebruikt native getallen met 살.' },
  },
  {
    id: 'hours',
    system: 'native',
    label: { en: 'Hours', nl: 'Uren' },
    example: '세 시',
    note: { en: 'Hours use native numbers.', nl: 'Uren gebruiken native getallen.' },
  },
  {
    id: 'minutes',
    system: 'sino',
    label: { en: 'Minutes', nl: 'Minuten' },
    example: '이십 분',
    note: { en: 'Minutes use Sino-Korean numbers.', nl: 'Minuten gebruiken Sino-Koreaanse getallen.' },
  },
  {
    id: 'money',
    system: 'sino',
    label: { en: 'Money', nl: 'Geld' },
    example: '만 이천 원',
    note: { en: 'Prices and won amounts use Sino-Korean.', nl: 'Prijzen en won-bedragen gebruiken Sino-Koreaans.' },
  },
  {
    id: 'dates',
    system: 'sino',
    label: { en: 'Dates', nl: 'Datums' },
    example: '삼월 십오일',
    note: { en: 'Months and days use Sino-Korean.', nl: 'Maanden en dagen gebruiken Sino-Koreaans.' },
  },
  {
    id: 'time',
    system: 'mixed',
    label: { en: 'Clock time', nl: 'Kloktijd' },
    example: '세 시 이십 분',
    note: { en: 'Native for hours, Sino for minutes.', nl: 'Native voor uren, Sino voor minuten.' },
  },
]

const nativeOneMap = new Map(nativeOnes.map(entry => [entry.value, entry.hangul]))
const nativeTenMap = new Map(nativeTens.map(entry => [entry.value, entry.hangul]))
const sinoDigitMap = new Map(sinoDigits.map(entry => [entry.value, entry.hangul.split(' / ')[0]]))

export function nativeKoreanNumber(value: number): string | undefined {
  if (!Number.isInteger(value) || value < 1 || value > 99) return undefined
  if (value <= 10) return nativeOneMap.get(value)
  if (value < 20) return `열${nativeOneMap.get(value - 10)}`

  const tens = Math.floor(value / 10) * 10
  const ones = value % 10
  const tenWord = nativeTenMap.get(tens)
  if (!tenWord) return undefined
  return ones === 0 ? tenWord : `${tenWord}${nativeOneMap.get(ones)}`
}

export function nativeCounterNumber(value: number): string | undefined {
  const plain = nativeKoreanNumber(value)
  if (!plain) return undefined
  if (value === 20) return '스무'

  const ones = value % 10
  const replacements: Record<number, string> = { 1: '한', 2: '두', 3: '세', 4: '네' }
  if (!replacements[ones]) return plain

  const base = value < 10 ? '' : nativeKoreanNumber(value - ones)
  return `${base ?? ''}${replacements[ones]}`
}

function sinoUnder10000(value: number): string {
  if (value === 0) return ''

  const units = [
    { amount: 1000, word: '천' },
    { amount: 100, word: '백' },
    { amount: 10, word: '십' },
  ]

  let remaining = value
  let output = ''

  for (const unit of units) {
    const digit = Math.floor(remaining / unit.amount)
    if (digit > 0) {
      output += `${digit === 1 ? '' : sinoDigitMap.get(digit)}${unit.word}`
      remaining %= unit.amount
    }
  }

  if (remaining > 0) output += sinoDigitMap.get(remaining)
  return output
}

export function sinoKoreanNumber(value: number): string | undefined {
  if (!Number.isInteger(value) || value < 0 || value > 99999999) return undefined
  if (value === 0) return '영'
  if (value < 10000) return sinoUnder10000(value)

  const manGroup = Math.floor(value / 10000)
  const rest = value % 10000
  const manWord = `${manGroup === 1 ? '' : sinoUnder10000(manGroup)}만`
  return rest === 0 ? manWord : `${manWord} ${sinoUnder10000(rest)}`
}
