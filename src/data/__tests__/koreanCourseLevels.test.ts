import { describe, expect, it } from 'vitest'
import { getKoreanCourseLevel, koreanCourseLevels } from '../koreanCourseLevels'

const EXPECTED_LEVELS = [
  { id: 'level-1', level: 1, days: 21, units: 15, targetWords: 190 },
  { id: 'level-2', level: 2, days: 30, units: 20, targetWords: 260 },
  { id: 'level-3', level: 3, days: 30, units: 20, targetWords: 280 },
] as const

const VALID_PRACTICE_LINKS = new Set([
  '/builder',
  '/contrast-drills',
  '/counting',
  '/grammar',
  '/korea-facts',
  '/progress',
  '/pronounce',
  '/quiz',
  '/vocabulary',
])

describe('koreanCourseLevels', () => {
  it('defines the three post-Hangul curriculum levels in order', () => {
    expect(koreanCourseLevels.map(level => level.id)).toEqual(['level-1', 'level-2', 'level-3'])

    for (const expected of EXPECTED_LEVELS) {
      const level = getKoreanCourseLevel(expected.id)
      expect(level).toMatchObject(expected)
      expect(level?.unitsList).toHaveLength(expected.units)
    }
  })

  it('has localized learner-facing copy for every level and unit', () => {
    for (const level of koreanCourseLevels) {
      for (const locale of ['en', 'nl'] as const) {
        expect(level.title[locale]).not.toHaveLength(0)
        expect(level.subtitle[locale]).not.toHaveLength(0)
        expect(level.outcome[locale]).not.toHaveLength(0)
        expect(level.description[locale]).not.toHaveLength(0)
        expect(level.nextStep[locale]).not.toHaveLength(0)
      }

      for (const unit of level.unitsList) {
        expect(unit.phrases.length).toBeGreaterThan(0)
        expect(unit.grammar.length).toBeGreaterThan(0)
        expect(unit.practiceLinks.length).toBeGreaterThan(0)

        for (const locale of ['en', 'nl'] as const) {
          expect(unit.title[locale]).not.toHaveLength(0)
          expect(unit.focus[locale]).not.toHaveLength(0)
          expect(unit.canDo[locale]).not.toHaveLength(0)
        }
      }
    }
  })

  it('links units only to existing practice surfaces', () => {
    for (const level of koreanCourseLevels) {
      for (const unit of level.unitsList) {
        for (const link of unit.practiceLinks) {
          expect(VALID_PRACTICE_LINKS.has(link), `${level.id}/${unit.id} links to ${link}`).toBe(true)
        }
      }
    }
  })
})
