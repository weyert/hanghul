import type { Locale } from '../contexts/LanguageContext'

export type RomanizationVisibility = 'visible' | 'muted' | 'hidden'

export interface HangulLessonDay {
  day: number
  id: string
  characterIds: string[]
  romanization: RomanizationVisibility
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  focus: Record<Locale, string>
}

export const hangulLessonDays: HangulLessonDay[] = [
  {
    day: 1,
    id: 'basic-vowels',
    characterIds: ['a', 'eo', 'o', 'u', 'eu', 'i'],
    romanization: 'visible',
    title: { en: 'Basic vowels', nl: 'Basisklinkers' },
    subtitle: { en: 'Read the six vowel shapes that unlock simple syllables.', nl: 'Lees de zes klinkervormen die eenvoudige lettergrepen openen.' },
    focus: { en: 'Shape, sound, and direction', nl: 'Vorm, klank en richting' },
  },
  {
    day: 2,
    id: 'basic-consonants',
    characterIds: ['giyeok', 'nieun', 'digeut', 'rieul', 'mieum', 'bieup', 'siot', 'ieung', 'jieut', 'chieut', 'kieuk', 'tieut', 'pieup-aspirated', 'hieut'],
    romanization: 'visible',
    title: { en: 'Consonant shapes', nl: 'Medeklinkervormen' },
    subtitle: { en: 'Learn the mouth-shape letters and their visual hooks.', nl: 'Leer de mondvormletters en hun visuele haakjes.' },
    focus: { en: 'Mnemonics before speed', nl: 'Ezelsbruggetjes voor snelheid' },
  },
  {
    day: 3,
    id: 'first-syllables',
    characterIds: ['nieun', 'a', 'mieum', 'eo', 'giyeok', 'o', 'digeut', 'u', 'ieung', 'i'],
    romanization: 'visible',
    title: { en: 'First syllables', nl: 'Eerste lettergrepen' },
    subtitle: { en: 'Mix familiar consonants and vowels into readable blocks.', nl: 'Combineer bekende medeklinkers en klinkers tot leesbare blokken.' },
    focus: { en: 'Block reading rhythm', nl: 'Ritme van bloklezen' },
  },
  {
    day: 4,
    id: 'y-and-tense',
    characterIds: ['ya', 'yeo', 'yo', 'yu', 'chieut', 'kieuk', 'tieut', 'pieup-aspirated', 'ssanggiyeok', 'ssangdigeut', 'ssangbieup', 'ssangsiot', 'ssangjieut'],
    romanization: 'muted',
    title: { en: 'Y-vowels and force', nl: 'Y-klinkers en kracht' },
    subtitle: { en: 'Add the doubled vowel strokes and compare aspirated and tense consonants.', nl: 'Voeg dubbele klinkerstreepjes toe en vergelijk geaspireerde en gespannen medeklinkers.' },
    focus: { en: 'Contrast, not translation', nl: 'Contrast, geen vertaling' },
  },
  {
    day: 5,
    id: 'compound-vowels-one',
    characterIds: ['ae', 'e', 'yae', 'ye', 'wa', 'wae'],
    romanization: 'hidden',
    title: { en: 'Compound vowels I', nl: 'Samengestelde klinkers I' },
    subtitle: { en: 'Start reading vowel combinations from the Hangul shape first.', nl: 'Lees klinkercombinaties eerst vanuit de Hangul-vorm.' },
    focus: { en: 'Shape-first recall', nl: 'Vorm eerst herinneren' },
  },
  {
    day: 6,
    id: 'compound-vowels-two',
    characterIds: ['oe', 'wo', 'we', 'wi', 'ui'],
    romanization: 'hidden',
    title: { en: 'Compound vowels II', nl: 'Samengestelde klinkers II' },
    subtitle: { en: 'Finish the compound vowels with romanization out of the way.', nl: 'Maak de samengestelde klinkers af zonder romanisering in de weg.' },
    focus: { en: 'Read without the crutch', nl: 'Lezen zonder steunwieltjes' },
  },
  {
    day: 7,
    id: 'batchim-review',
    characterIds: ['giyeok', 'nieun', 'digeut', 'rieul', 'mieum', 'bieup', 'siot', 'ieung', 'hieut'],
    romanization: 'hidden',
    title: { en: 'Final consonants', nl: 'Eindmedeklinkers' },
    subtitle: { en: 'Review the consonants that matter most at the bottom of a block.', nl: 'Herhaal de medeklinkers die onderaan een blok het belangrijkst zijn.' },
    focus: { en: 'Batchim-ready recognition', nl: 'Klaar voor batchim-herkenning' },
  },
]

export const allLessonCharacterIds = Array.from(
  new Set(hangulLessonDays.flatMap(day => day.characterIds)),
)
