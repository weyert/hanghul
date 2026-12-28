import { describe, expect, it } from 'vitest'
import { allCharacters } from '../hangul'
import { allLessonCharacterIds, hangulLessonDays } from '../hangulLessonPlan'

describe('Hangul lesson plan', () => {
  it('has localized copy and characters for every day', () => {
    for (const day of hangulLessonDays) {
      expect(day.title.en, `${day.id} has English title`).toBeTruthy()
      expect(day.title.nl, `${day.id} has Dutch title`).toBeTruthy()
      expect(day.subtitle.en, `${day.id} has English subtitle`).toBeTruthy()
      expect(day.subtitle.nl, `${day.id} has Dutch subtitle`).toBeTruthy()
      expect(day.focus.en, `${day.id} has English focus`).toBeTruthy()
      expect(day.focus.nl, `${day.id} has Dutch focus`).toBeTruthy()
      expect(day.characterIds.length, `${day.id} has practice characters`).toBeGreaterThan(0)
    }
  })

  it('only references known Hangul characters', () => {
    const ids = new Set(allCharacters.map(char => char.id))

    for (const day of hangulLessonDays) {
      for (const id of day.characterIds) {
        expect(ids.has(id), `${day.id} references ${id}`).toBe(true)
      }
    }
  })

  it('covers every character at least once across the seven-day path', () => {
    for (const char of allCharacters) {
      expect(allLessonCharacterIds, `${char.id} appears in the lesson path`).toContain(char.id)
    }
  })

  it('fades romanization after the first three days', () => {
    expect(hangulLessonDays.map(day => day.romanization)).toEqual([
      'visible',
      'visible',
      'visible',
      'muted',
      'hidden',
      'hidden',
      'hidden',
    ])
  })
})
