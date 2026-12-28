import type { Locale } from '../contexts/LanguageContext'
import { allCharacters } from './hangul'
import type { HangulCharacter } from './hangul'

export type ConfusionKind = 'visual' | 'sound'

export interface ConfusionSet {
  id: string
  kind: ConfusionKind
  ids: string[]
  title: Record<Locale, string>
  hint: Record<Locale, string>
}

export const CONFUSION_SETS: ConfusionSet[] = [
  {
    id: 'o-u',
    kind: 'visual',
    ids: ['o', 'u'],
    title: { en: 'ㅗ vs ㅜ', nl: 'ㅗ vs ㅜ' },
    hint: { en: 'Bowl up is o. Bowl down is u/oo.', nl: 'Kommetje omhoog is o. Kommetje omlaag is oe/u.' },
  },
  {
    id: 'a-eo',
    kind: 'visual',
    ids: ['a', 'eo'],
    title: { en: 'ㅏ vs ㅓ', nl: 'ㅏ vs ㅓ' },
    hint: { en: 'Right arm is a. Left arm is eo/uh.', nl: 'Arm rechts is a. Arm links is eo/uh.' },
  },
  {
    id: 'ae-e',
    kind: 'visual',
    ids: ['ae', 'e'],
    title: { en: 'ㅐ vs ㅔ', nl: 'ㅐ vs ㅔ' },
    hint: { en: 'They sound very close today; learn the shape difference first.', nl: 'Ze klinken nu vaak bijna gelijk; leer eerst het vormverschil.' },
  },
  {
    id: 'giyeok-family',
    kind: 'sound',
    ids: ['giyeok', 'kieuk', 'ssanggiyeok'],
    title: { en: 'ㄱ / ㅋ / ㄲ', nl: 'ㄱ / ㅋ / ㄲ' },
    hint: { en: 'Quiet k/g, airy k, tight kk.', nl: 'Zachte k/g, luchtige k, gespannen kk.' },
  },
  {
    id: 'digeut-family',
    kind: 'sound',
    ids: ['digeut', 'tieut', 'ssangdigeut'],
    title: { en: 'ㄷ / ㅌ / ㄸ', nl: 'ㄷ / ㅌ / ㄸ' },
    hint: { en: 'Quiet d/t, airy t, tight tt.', nl: 'Zachte d/t, luchtige t, gespannen tt.' },
  },
  {
    id: 'bieup-family',
    kind: 'sound',
    ids: ['bieup', 'pieup-aspirated', 'ssangbieup'],
    title: { en: 'ㅂ / ㅍ / ㅃ', nl: 'ㅂ / ㅍ / ㅃ' },
    hint: { en: 'Quiet b/p, airy p, tight pp.', nl: 'Zachte b/p, luchtige p, gespannen pp.' },
  },
  {
    id: 'jieut-family',
    kind: 'sound',
    ids: ['jieut', 'chieut', 'ssangjieut'],
    title: { en: 'ㅈ / ㅊ / ㅉ', nl: 'ㅈ / ㅊ / ㅉ' },
    hint: { en: 'Soft j, airy ch, tight jj.', nl: 'Zachte j, luchtige tsj/ch, gespannen jj.' },
  },
  {
    id: 'siot-family',
    kind: 'sound',
    ids: ['siot', 'ssangsiot'],
    title: { en: 'ㅅ / ㅆ', nl: 'ㅅ / ㅆ' },
    hint: { en: 'Light s, tight ss.', nl: 'Lichte s, gespannen ss.' },
  },
]

export function getConfusionSetCharacters(set: ConfusionSet): HangulCharacter[] {
  return set.ids
    .map((id) => allCharacters.find((char) => char.id === id))
    .filter((char): char is HangulCharacter => Boolean(char))
}

export function getConfusionSetForCharacter(id: string): ConfusionSet | undefined {
  return CONFUSION_SETS.find((set) => set.ids.includes(id))
}
