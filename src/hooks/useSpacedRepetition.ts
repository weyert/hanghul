import { useState, useCallback } from 'react'

export interface CardStats {
  correct: number
  incorrect: number
}

export type PracticeSkill = 'recognition' | 'mnemonic' | 'listening' | 'blockReading' | 'vocabulary'

export type SkillStats = Partial<Record<PracticeSkill, CardStats>>

const STORAGE_KEY = 'hangul-srs'

const DEFAULT_SKILL: PracticeSkill = 'recognition'

function isCardStats(value: unknown): value is CardStats {
  return Boolean(
    value
      && typeof value === 'object'
      && typeof (value as CardStats).correct === 'number'
      && typeof (value as CardStats).incorrect === 'number',
  )
}

function normalizeStats(raw: unknown): Record<string, SkillStats> {
  if (!raw || typeof raw !== 'object') return {}
  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>).map(([id, value]) => {
      if (isCardStats(value)) return [id, { [DEFAULT_SKILL]: value }]
      if (value && typeof value === 'object') return [id, value as SkillStats]
      return [id, {}]
    }),
  )
}

function loadStats(): Record<string, SkillStats> {
  if (typeof window === 'undefined') return {}
  try {
    return normalizeStats(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'))
  } catch {
    return {}
  }
}

function saveStats(stats: Record<string, SkillStats>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

export function nextCardStats(existing: CardStats | undefined, correct: boolean): CardStats {
  return {
    correct: (existing?.correct ?? 0) + (correct ? 1 : 0),
    incorrect: (existing?.incorrect ?? 0) + (correct ? 0 : 1),
  }
}

export function cardWeight(id: string, stats: Record<string, SkillStats>, skill: PracticeSkill = DEFAULT_SKILL): number {
  const s = stats[id]?.[skill] ?? stats[id]?.[DEFAULT_SKILL]
  if (!s) return 2
  const total = s.correct + s.incorrect
  if (total === 0) return 2
  return 1 + s.incorrect / total
}

// Weight toward cards with a high error rate. New cards (no history) get weight 2.
export function weightedPick<T extends { id: string }>(
  pool: T[],
  stats: Record<string, SkillStats>,
  random = Math.random,
  skill: PracticeSkill = DEFAULT_SKILL,
): T {
  const weights = pool.map((item) => {
    return cardWeight(item.id, stats, skill)
  })
  const total = weights.reduce((a, b) => a + b, 0)
  let r = random() * total
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i]
    if (r <= 0) return pool[i]
  }
  return pool[pool.length - 1]
}

export function useSpacedRepetition() {
  const [stats, setStats] = useState<Record<string, SkillStats>>(loadStats)

  const record = useCallback((id: string, correct: boolean, skill: PracticeSkill = DEFAULT_SKILL) => {
    setStats((prev) => {
      const current = prev[id]?.[skill]
      const next = {
        ...prev,
        [id]: {
          ...prev[id],
          [skill]: nextCardStats(current, correct),
        },
      }
      saveStats(next)
      return next
    })
  }, [])

  const pick = useCallback(
    <T extends { id: string }>(pool: T[], skill: PracticeSkill = DEFAULT_SKILL): T => weightedPick(pool, stats, Math.random, skill),
    [stats],
  )

  const getStats = useCallback(
    (id: string, skill: PracticeSkill = DEFAULT_SKILL): CardStats => stats[id]?.[skill] ?? { correct: 0, incorrect: 0 },
    [stats],
  )

  const getAllStats = useCallback((id: string): SkillStats => stats[id] ?? {}, [stats])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setStats({})
  }, [])

  return { pick, record, getStats, getAllStats, reset }
}
