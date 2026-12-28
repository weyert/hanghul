import { useCallback, useState } from 'react'
import type { HangulLessonDay } from '../data/hangulLessonPlan'

export interface LessonProgressEntry {
  startedAt: string
  completedAt?: string
  bestScore?: number
  total?: number
  bestPct?: number
  missedCharacterIds?: string[]
  missedBlockIds?: string[]
}

export type LessonProgress = Record<string, LessonProgressEntry>
export type LessonProgressStatus = 'new' | 'started' | 'completed'

const STORAGE_KEY = 'hangul-lesson-progress'

function isProgressEntry(value: unknown): value is LessonProgressEntry {
  return Boolean(
    value
      && typeof value === 'object'
      && typeof (value as LessonProgressEntry).startedAt === 'string',
  )
}

export function normalizeLessonProgress(raw: unknown): LessonProgress {
  if (!raw || typeof raw !== 'object') return {}

  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>)
      .filter(([, value]) => isProgressEntry(value))
      .map(([dayId, value]) => {
        const entry = value as LessonProgressEntry
        return [dayId, {
          startedAt: entry.startedAt,
          completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : undefined,
          bestScore: typeof entry.bestScore === 'number' ? entry.bestScore : undefined,
          total: typeof entry.total === 'number' ? entry.total : undefined,
          bestPct: typeof entry.bestPct === 'number' ? entry.bestPct : undefined,
          missedCharacterIds: Array.isArray(entry.missedCharacterIds)
            ? entry.missedCharacterIds.filter((id): id is string => typeof id === 'string')
            : undefined,
          missedBlockIds: Array.isArray(entry.missedBlockIds)
            ? entry.missedBlockIds.filter((id): id is string => typeof id === 'string')
            : undefined,
        }]
      }),
  )
}

function loadProgress(): LessonProgress {
  if (typeof window === 'undefined') return {}
  try {
    return normalizeLessonProgress(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'))
  } catch {
    return {}
  }
}

function saveProgress(progress: LessonProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function getLessonProgressStatus(entry: LessonProgressEntry | undefined): LessonProgressStatus {
  if (!entry) return 'new'
  if (entry.completedAt) return 'completed'
  return 'started'
}

export function nextStartedProgress(progress: LessonProgress, dayId: string, now = new Date()): LessonProgress {
  return {
    ...progress,
    [dayId]: {
      ...progress[dayId],
      startedAt: progress[dayId]?.startedAt ?? now.toISOString(),
    },
  }
}

export function nextCompletedProgress(
  progress: LessonProgress,
  dayId: string,
  score: number,
  total: number,
  missedCharacterIds: string[] = [],
  missedBlockIds: string[] = [],
  now = new Date(),
): LessonProgress {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  const existing = progress[dayId]
  const bestPct = Math.max(existing?.bestPct ?? 0, pct)
  const bestScore = bestPct === pct ? score : existing?.bestScore

  return {
    ...progress,
    [dayId]: {
      startedAt: existing?.startedAt ?? now.toISOString(),
      completedAt: now.toISOString(),
      bestScore,
      total,
      bestPct,
      missedCharacterIds: Array.from(new Set(missedCharacterIds)),
      missedBlockIds: Array.from(new Set(missedBlockIds)),
    },
  }
}

export function nextMissReviewProgress(
  progress: LessonProgress,
  dayId: string,
  kind: 'characters' | 'blocks',
  remainingMissedIds: string[],
): LessonProgress {
  const existing = progress[dayId]
  if (!existing) return progress

  return {
    ...progress,
    [dayId]: {
      ...existing,
      missedCharacterIds: kind === 'characters'
        ? Array.from(new Set(remainingMissedIds))
        : existing.missedCharacterIds,
      missedBlockIds: kind === 'blocks'
        ? Array.from(new Set(remainingMissedIds))
        : existing.missedBlockIds,
    },
  }
}

export function needsLessonReview(entry: LessonProgressEntry | undefined, threshold = 80): boolean {
  if (!entry?.completedAt) return false
  return (entry.bestPct ?? 0) < threshold
    || (entry.missedCharacterIds?.length ?? 0) > 0
    || (entry.missedBlockIds?.length ?? 0) > 0
}

export function getSuggestedLessonDay(days: HangulLessonDay[], progress: LessonProgress): HangulLessonDay | null {
  return (
    days.find(day => getLessonProgressStatus(progress[day.id]) === 'started')
    ?? days.find(day => getLessonProgressStatus(progress[day.id]) === 'new')
    ?? days[days.length - 1]
    ?? null
  )
}

export function useLessonProgress() {
  const [progress, setProgress] = useState<LessonProgress>(loadProgress)

  const markStarted = useCallback((dayId: string) => {
    setProgress((prev) => {
      const next = nextStartedProgress(prev, dayId)
      saveProgress(next)
      return next
    })
  }, [])

  const markCompleted = useCallback((
    dayId: string,
    score: number,
    total: number,
    missedCharacterIds: string[] = [],
    missedBlockIds: string[] = [],
  ) => {
    setProgress((prev) => {
      const next = nextCompletedProgress(prev, dayId, score, total, missedCharacterIds, missedBlockIds)
      saveProgress(next)
      return next
    })
  }, [])

  const markMissReviewCompleted = useCallback((
    dayId: string,
    kind: 'characters' | 'blocks',
    remainingMissedIds: string[],
  ) => {
    setProgress((prev) => {
      const next = nextMissReviewProgress(prev, dayId, kind, remainingMissedIds)
      saveProgress(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setProgress({})
  }, [])

  return { progress, markStarted, markCompleted, markMissReviewCompleted, reset }
}
