import type { Locale } from '../contexts/LanguageContext'

export type SyllableBlockKind = 'open-vertical' | 'open-horizontal' | 'batchim'

export interface HangulSyllableExample {
  id: string
  syllable: string
  initial: string
  vowel: string
  final?: string
  romanization: string
  kind: SyllableBlockKind
  options: string[]
  meaning: Record<Locale, string>
  note: Record<Locale, string>
}

export interface HangulSyllableLesson {
  dayId: string
  title: Record<Locale, string>
  intro: Record<Locale, string>
  examples: HangulSyllableExample[]
}

export const hangulSyllableLessons: HangulSyllableLesson[] = [
  {
    dayId: 'first-syllables',
    title: { en: 'Build your first blocks', nl: 'Bouw je eerste blokken' },
    intro: {
      en: 'A Hangul syllable is one square beat: initial consonant plus vowel. Vertical vowels sit on the right; horizontal vowels sit underneath.',
      nl: 'Een Hangul-lettergreep is een vierkante klank: beginmedeklinker plus klinker. Verticale klinkers staan rechts; horizontale klinkers staan onderaan.',
    },
    examples: [
      {
        id: 'na',
        syllable: '나',
        initial: 'ㄴ',
        vowel: 'ㅏ',
        romanization: 'na',
        kind: 'open-vertical',
        options: ['나', '마', '노', '다'],
        meaning: { en: 'I / me', nl: 'ik / mij' },
        note: { en: 'ㅏ is a vertical vowel, so it sits to the right of ㄴ.', nl: 'ㅏ is een verticale klinker, dus hij staat rechts van ㄴ.' },
      },
      {
        id: 'ma',
        syllable: '마',
        initial: 'ㅁ',
        vowel: 'ㅏ',
        romanization: 'ma',
        kind: 'open-vertical',
        options: ['마', '나', '모', '다'],
        meaning: { en: 'ma sound', nl: 'ma-klank' },
        note: { en: 'The consonant changes, but the right-side vowel pattern stays the same.', nl: 'De medeklinker verandert, maar het rechter-klinkerpatroon blijft hetzelfde.' },
      },
      {
        id: 'go',
        syllable: '고',
        initial: 'ㄱ',
        vowel: 'ㅗ',
        romanization: 'go',
        kind: 'open-horizontal',
        options: ['고', '가', '구', '노'],
        meaning: { en: 'go sound', nl: 'go-klank' },
        note: { en: 'ㅗ is a horizontal vowel, so it sits below ㄱ.', nl: 'ㅗ is een horizontale klinker, dus hij staat onder ㄱ.' },
      },
      {
        id: 'du',
        syllable: '두',
        initial: 'ㄷ',
        vowel: 'ㅜ',
        romanization: 'du',
        kind: 'open-horizontal',
        options: ['두', '다', '도', '누'],
        meaning: { en: 'du sound', nl: 'du-klank' },
        note: { en: 'ㅜ also sits underneath. Read the whole square as one beat.', nl: 'ㅜ staat ook onderaan. Lees het hele vierkant als een klank.' },
      },
      {
        id: 'i',
        syllable: '이',
        initial: 'ㅇ',
        vowel: 'ㅣ',
        romanization: 'i',
        kind: 'open-vertical',
        options: ['이', '아', '오', '니'],
        meaning: { en: 'this / tooth sound', nl: 'dit / ie-klank' },
        note: { en: 'Initial ㅇ is silent. It holds the vowel so the block can exist.', nl: 'Begin-ㅇ is stil. Het houdt de klinker vast zodat het blok kan bestaan.' },
      },
    ],
  },
  {
    dayId: 'batchim-review',
    title: { en: 'Add the bottom consonant', nl: 'Voeg de ondermedeklinker toe' },
    intro: {
      en: 'Batchim is the final consonant at the bottom of a block. Read it last, and expect the ending sound to be clipped.',
      nl: 'Batchim is de eindmedeklinker onderaan een blok. Lees hem als laatste en verwacht een korte, afgesloten eindklank.',
    },
    examples: [
      {
        id: 'gan',
        syllable: '간',
        initial: 'ㄱ',
        vowel: 'ㅏ',
        final: 'ㄴ',
        romanization: 'gan',
        kind: 'batchim',
        options: ['간', '가', '강', '갈'],
        meaning: { en: 'gan sound', nl: 'gan-klank' },
        note: { en: 'ㄴ moves to the bottom and closes the block with n.', nl: 'ㄴ gaat naar onderen en sluit het blok met n.' },
      },
      {
        id: 'bap',
        syllable: '밥',
        initial: 'ㅂ',
        vowel: 'ㅏ',
        final: 'ㅂ',
        romanization: 'bap',
        kind: 'batchim',
        options: ['밥', '바', '밤', '박'],
        meaning: { en: 'rice / meal', nl: 'rijst / maaltijd' },
        note: { en: 'Final ㅂ closes the lips. It sounds more like a clipped p.', nl: 'Eind-ㅂ sluit de lippen. Het klinkt meer als een korte p.' },
      },
      {
        id: 'gang',
        syllable: '강',
        initial: 'ㄱ',
        vowel: 'ㅏ',
        final: 'ㅇ',
        romanization: 'gang',
        kind: 'batchim',
        options: ['강', '가', '간', '각'],
        meaning: { en: 'river', nl: 'rivier' },
        note: { en: 'At the bottom, ㅇ is ng. At the start, it was silent.', nl: 'Onderaan is ㅇ ng. Aan het begin was hij stil.' },
      },
      {
        id: 'dal',
        syllable: '달',
        initial: 'ㄷ',
        vowel: 'ㅏ',
        final: 'ㄹ',
        romanization: 'dal',
        kind: 'batchim',
        options: ['달', '다', '단', '담'],
        meaning: { en: 'moon', nl: 'maan' },
        note: { en: 'Final ㄹ is read more like l than the light tapped r between vowels.', nl: 'Eind-ㄹ lees je meer als l dan als de lichte tik-r tussen klinkers.' },
      },
      {
        id: 'mat',
        syllable: '맛',
        initial: 'ㅁ',
        vowel: 'ㅏ',
        final: 'ㅅ',
        romanization: 'mat',
        kind: 'batchim',
        options: ['맛', '마', '만', '망'],
        meaning: { en: 'taste', nl: 'smaak' },
        note: { en: 'Many final consonants, including ㅅ, close as a clipped t.', nl: 'Veel eindmedeklinkers, waaronder ㅅ, sluiten als een korte t.' },
      },
    ],
  },
]

export function getSyllableLessonForDay(dayId: string) {
  return hangulSyllableLessons.find(lesson => lesson.dayId === dayId) ?? null
}
