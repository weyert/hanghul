import { useState, useCallback, useEffect } from 'react'

export interface LeitnerBox {
  box1: Set<string> // Still learning
  box2: Set<string> // Got it
  box3: Set<string> // Mastered
}

interface StreakData {
  lastPracticeDate: string | null
  streakCount: number
}

const STORAGE_KEY = 'hangul-trainer-leitner'
const STREAK_KEY = 'hangul-trainer-streak'

function loadLeitner(): LeitnerBox {
  if (typeof window === 'undefined') return { box1: new Set(), box2: new Set(), box3: new Set() }
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return {
      box1: new Set(data.box1 ?? []),
      box2: new Set(data.box2 ?? []),
      box3: new Set(data.box3 ?? []),
    }
  } catch {
    return { box1: new Set(), box2: new Set(), box3: new Set() }
  }
}

function saveLeitner(boxes: LeitnerBox) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    box1: Array.from(boxes.box1),
    box2: Array.from(boxes.box2),
    box3: Array.from(boxes.box3),
  }))
}

function loadStreak(): StreakData {
  if (typeof window === 'undefined') return { lastPracticeDate: null, streakCount: 0 }
  try {
    return JSON.parse(localStorage.getItem(STREAK_KEY) ?? '{"lastPracticeDate":null,"streakCount":0}')
  } catch {
    return { lastPracticeDate: null, streakCount: 0 }
  }
}

function saveStreak(streak: StreakData) {
  localStorage.setItem(STREAK_KEY, JSON.stringify(streak))
}

function getTodayDate(): string {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export function useLeitnerTrainer() {
  const [boxes, setBoxes] = useState<LeitnerBox>(loadLeitner)
  const [streak, setStreak] = useState<StreakData>(loadStreak)

  // Sync streak on mount
  useEffect(() => {
    const today = getTodayDate()
    const loaded = loadStreak()

    if (loaded.lastPracticeDate === today) {
      // Already practiced today
      setStreak(loaded)
    } else if (loaded.lastPracticeDate) {
      const lastDate = new Date(loaded.lastPracticeDate)
      const today2 = new Date(today)
      const dayDiff = Math.floor((today2.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))

      if (dayDiff === 1) {
        // Consecutive day — increment
        const newStreak = { lastPracticeDate: today, streakCount: loaded.streakCount + 1 }
        setStreak(newStreak)
        saveStreak(newStreak)
      } else {
        // Streak broken
        setStreak({ lastPracticeDate: today, streakCount: 1 })
      }
    } else {
      // First practice
      setStreak({ lastPracticeDate: today, streakCount: 1 })
    }
  }, [])

  // Record a card result
  const recordCard = useCallback((cardId: string, correct: boolean) => {
    setBoxes((prev) => {
      const next = { box1: new Set(prev.box1), box2: new Set(prev.box2), box3: new Set(prev.box3) }

      // Remove from all boxes first
      next.box1.delete(cardId)
      next.box2.delete(cardId)
      next.box3.delete(cardId)

      if (correct) {
        // Move forward
        if (prev.box1.has(cardId)) {
          next.box2.add(cardId)
        } else if (prev.box2.has(cardId)) {
          next.box3.add(cardId)
        } else {
          // New card or from box3, stay in box3
          next.box3.add(cardId)
        }
      } else {
        // Back to box1
        next.box1.add(cardId)
      }

      saveLeitner(next)
      return next
    })
  }, [])

  // Complete a session (update streak)
  const completeSession = useCallback(() => {
    const today = getTodayDate()
    const newStreak = { lastPracticeDate: today, streakCount: streak.streakCount }
    setStreak(newStreak)
    saveStreak(newStreak)
  }, [streak.streakCount])

  // Get cards prioritized for practice (box1 > box2 > box3, shuffled within each tier)
  const getSessionCards = useCallback(<T extends { id: string }>(cards: T[], sessionSize = 12): T[] => {
    const box1Cards = cards.filter(c => boxes.box1.has(c.id))
    const box2Cards = cards.filter(c => boxes.box2.has(c.id))
    const box3Cards = cards.filter(c => boxes.box3.has(c.id))
    const unassignedCards = cards.filter(c => !boxes.box1.has(c.id) && !boxes.box2.has(c.id) && !boxes.box3.has(c.id))

    const shuffle = (arr: T[]) => [...arr].sort(() => Math.random() - 0.5)

    const session = [
      ...shuffle(box1Cards),
      ...shuffle(box2Cards),
      ...shuffle(box3Cards),
      ...shuffle(unassignedCards),
    ].slice(0, sessionSize)

    return session
  }, [boxes])

  // Get progress stats for a category
  const getStats = useCallback((categoryCards: Array<{ id: string }>) => {
    const box1Count = categoryCards.filter(c => boxes.box1.has(c.id)).length
    const box2Count = categoryCards.filter(c => boxes.box2.has(c.id)).length
    const box3Count = categoryCards.filter(c => boxes.box3.has(c.id)).length
    const total = categoryCards.length

    return {
      learning: box1Count,
      intermediate: box2Count,
      mastered: box3Count,
      total,
      masteredPercent: total ? Math.round((box3Count / total) * 100) : 0,
    }
  }, [boxes])

  return {
    boxes,
    streak,
    recordCard,
    completeSession,
    getSessionCards,
    getStats,
  }
}
