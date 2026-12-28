import { describe, expect, it } from 'vitest'
import { CHOSEONG, JONGSEONG, JUNGSEONG, decomposeSyllable } from '../../utils/hangul'
import { hangulSyllableLessons } from '../hangulSyllableLessons'

describe('Hangul syllable lessons', () => {
  it('has localized copy and practice examples', () => {
    for (const lesson of hangulSyllableLessons) {
      expect(lesson.title.en, `${lesson.dayId} has English title`).toBeTruthy()
      expect(lesson.title.nl, `${lesson.dayId} has Dutch title`).toBeTruthy()
      expect(lesson.intro.en, `${lesson.dayId} has English intro`).toBeTruthy()
      expect(lesson.intro.nl, `${lesson.dayId} has Dutch intro`).toBeTruthy()
      expect(lesson.examples.length, `${lesson.dayId} has examples`).toBeGreaterThan(0)
    }
  })

  it('keeps jamo components in sync with each composed syllable', () => {
    for (const lesson of hangulSyllableLessons) {
      for (const example of lesson.examples) {
        const parts = decomposeSyllable(example.syllable)

        expect(parts, `${example.id} is a composed Hangul syllable`).not.toBeNull()
        expect(CHOSEONG[parts!.initialIdx], `${example.id} initial`).toBe(example.initial)
        expect(JUNGSEONG[parts!.vowelIdx], `${example.id} vowel`).toBe(example.vowel)
        expect(JONGSEONG[parts!.finalIdx] || undefined, `${example.id} final`).toBe(example.final)
      }
    }
  })

  it('marks open blocks and batchim blocks consistently', () => {
    for (const lesson of hangulSyllableLessons) {
      for (const example of lesson.examples) {
        if (example.kind === 'batchim') {
          expect(example.final, `${example.id} has batchim final`).toBeTruthy()
        } else {
          expect(example.final, `${example.id} is open syllable`).toBeUndefined()
        }
      }
    }
  })

  it('includes the correct answer in every choice set', () => {
    for (const lesson of hangulSyllableLessons) {
      for (const example of lesson.examples) {
        expect(example.options, `${example.id} options contain answer`).toContain(example.syllable)
        expect(new Set(example.options).size, `${example.id} has unique options`).toBe(example.options.length)
      }
    }
  })
})
