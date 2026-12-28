import { describe, expect, it } from 'vitest'
import { hangulLessonDays } from '../../data/hangulLessonPlan'
import {
  getLessonProgressStatus,
  getSuggestedLessonDay,
  needsLessonReview,
  nextCompletedProgress,
  nextMissReviewProgress,
  nextStartedProgress,
  normalizeLessonProgress,
} from '../useLessonProgress'

describe('lesson progress helpers', () => {
  it('normalizes persisted progress and drops invalid entries', () => {
    expect(normalizeLessonProgress({
      'basic-vowels': {
        startedAt: '2026-07-20T10:00:00.000Z',
        completedAt: '2026-07-20T10:05:00.000Z',
        bestScore: 5,
        total: 6,
        bestPct: 83,
        missedCharacterIds: ['a', 123, 'eo'],
        missedBlockIds: ['na', false],
      },
      broken: { bestScore: 3 },
    })).toEqual({
      'basic-vowels': {
        startedAt: '2026-07-20T10:00:00.000Z',
        completedAt: '2026-07-20T10:05:00.000Z',
        bestScore: 5,
        total: 6,
        bestPct: 83,
        missedCharacterIds: ['a', 'eo'],
        missedBlockIds: ['na'],
      },
    })
  })

  it('marks a day started without overwriting the original start time', () => {
    const first = nextStartedProgress({}, 'basic-vowels', new Date('2026-07-20T10:00:00.000Z'))
    const second = nextStartedProgress(first, 'basic-vowels', new Date('2026-07-20T11:00:00.000Z'))

    expect(second['basic-vowels'].startedAt).toBe('2026-07-20T10:00:00.000Z')
    expect(getLessonProgressStatus(second['basic-vowels'])).toBe('started')
  })

  it('marks a day completed and keeps the best score', () => {
    const started = nextStartedProgress({}, 'basic-vowels', new Date('2026-07-20T10:00:00.000Z'))
    const completed = nextCompletedProgress(
      started,
      'basic-vowels',
      4,
      6,
      ['a', 'a', 'eo'],
      ['na'],
      new Date('2026-07-20T10:05:00.000Z'),
    )
    const lowerRetry = nextCompletedProgress(
      completed,
      'basic-vowels',
      3,
      6,
      ['eo'],
      [],
      new Date('2026-07-20T10:10:00.000Z'),
    )

    expect(completed['basic-vowels']).toMatchObject({
      startedAt: '2026-07-20T10:00:00.000Z',
      completedAt: '2026-07-20T10:05:00.000Z',
      bestScore: 4,
      total: 6,
      bestPct: 67,
      missedCharacterIds: ['a', 'eo'],
      missedBlockIds: ['na'],
    })
    expect(lowerRetry['basic-vowels'].bestScore).toBe(4)
    expect(lowerRetry['basic-vowels'].bestPct).toBe(67)
    expect(lowerRetry['basic-vowels'].missedCharacterIds).toEqual(['eo'])
    expect(lowerRetry['basic-vowels'].missedBlockIds).toEqual([])
    expect(getLessonProgressStatus(lowerRetry['basic-vowels'])).toBe('completed')
  })

  it('flags completed lessons that need focused review', () => {
    expect(needsLessonReview(undefined)).toBe(false)
    expect(needsLessonReview({ startedAt: '2026-07-20T10:00:00.000Z' })).toBe(false)
    expect(needsLessonReview({
      startedAt: '2026-07-20T10:00:00.000Z',
      completedAt: '2026-07-20T10:05:00.000Z',
      bestPct: 100,
    })).toBe(false)
    expect(needsLessonReview({
      startedAt: '2026-07-20T10:00:00.000Z',
      completedAt: '2026-07-20T10:05:00.000Z',
      bestPct: 75,
    })).toBe(true)
    expect(needsLessonReview({
      startedAt: '2026-07-20T10:00:00.000Z',
      completedAt: '2026-07-20T10:05:00.000Z',
      bestPct: 100,
      missedCharacterIds: ['a'],
    })).toBe(true)
  })

  it('updates only the reviewed miss bucket after focused review', () => {
    const progress = {
      'batchim-review': {
        startedAt: '2026-07-20T10:00:00.000Z',
        completedAt: '2026-07-20T10:05:00.000Z',
        bestScore: 7,
        total: 9,
        bestPct: 78,
        missedCharacterIds: ['giyeok', 'nieun'],
        missedBlockIds: ['gan', 'bap'],
      },
    }

    const afterCharacterReview = nextMissReviewProgress(progress, 'batchim-review', 'characters', ['nieun'])
    expect(afterCharacterReview['batchim-review'].missedCharacterIds).toEqual(['nieun'])
    expect(afterCharacterReview['batchim-review'].missedBlockIds).toEqual(['gan', 'bap'])

    const afterBlockReview = nextMissReviewProgress(afterCharacterReview, 'batchim-review', 'blocks', [])
    expect(afterBlockReview['batchim-review'].missedCharacterIds).toEqual(['nieun'])
    expect(afterBlockReview['batchim-review'].missedBlockIds).toEqual([])
  })

  it('suggests started days before new days, then the final day when complete', () => {
    expect(getSuggestedLessonDay(hangulLessonDays, {})?.id).toBe('basic-vowels')

    const dayTwoStarted = nextStartedProgress({}, 'basic-consonants', new Date('2026-07-20T10:00:00.000Z'))
    expect(getSuggestedLessonDay(hangulLessonDays, dayTwoStarted)?.id).toBe('basic-consonants')

    const allCompleted = Object.fromEntries(
      hangulLessonDays.map(day => [
        day.id,
        {
          startedAt: '2026-07-20T10:00:00.000Z',
          completedAt: '2026-07-20T10:05:00.000Z',
          bestScore: day.characterIds.length,
          total: day.characterIds.length,
          bestPct: 100,
        },
      ]),
    )

    expect(getSuggestedLessonDay(hangulLessonDays, allCompleted)?.id).toBe('batchim-review')
  })
})
