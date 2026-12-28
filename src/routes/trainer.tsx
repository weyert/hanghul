import { createFileRoute, redirect, useParams } from '@tanstack/react-router'
import { useState, useCallback, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useLeitnerTrainer } from '../hooks/useLeitnerTrainer'
import { useSpeech } from '../hooks/useSpeech'
import { trainerCards, trainerCategories, type TrainerCard, getCardsByCategory } from '../data/trainerCards'
import { translations, tr } from '../i18n/translations'
import type { Locale } from '../contexts/LanguageContext'

export const Route = createFileRoute('/trainer')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/trainer', params: { locale: 'en' }, statusCode: 301 })
  },
  component: TrainerPage,
})

type SessionState = 'home' | 'category-select' | 'session' | 'summary'
type SessionCategory = TrainerCard['category']

export function TrainerPage() {
  const params = useParams({ from: '/$locale/trainer' })
  const language = (params.locale as Locale) || 'en'
  const trainer = useLeitnerTrainer()
  const { speak, speaking } = useSpeech()

  const [sessionState, setSessionState] = useState<SessionState>('home')
  const [selectedCategory, setSelectedCategory] = useState<SessionCategory | null>(null)
  const [sessionCards, setSessionCards] = useState<TrainerCard[]>([])
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [isRevealed, setIsRevealed] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)

  const handleCategoryStart = useCallback((category: SessionCategory) => {
    const categoryCards = getCardsByCategory(category)
    const session = trainer.getSessionCards(categoryCards, 12)
    setSelectedCategory(category)
    setSessionCards(session)
    setCurrentCardIndex(0)
    setIsRevealed(false)
    setCorrectCount(0)
    setSessionState('session')
  }, [trainer])

  const handleCardResponse = useCallback((correct: boolean) => {
    if (sessionCards[currentCardIndex]) {
      trainer.recordCard(sessionCards[currentCardIndex].id, correct)
      if (correct) setCorrectCount(c => c + 1)
    }

    if (currentCardIndex < sessionCards.length - 1) {
      setCurrentCardIndex(i => i + 1)
      setIsRevealed(false)
    } else {
      trainer.completeSession()
      setSessionState('summary')
    }
  }, [currentCardIndex, sessionCards, trainer])


  const handleBackToHome = useCallback(() => {
    setSessionState('home')
    setSelectedCategory(null)
    setSessionCards([])
    setCurrentCardIndex(0)
    setIsRevealed(false)
    setCorrectCount(0)
  }, [])

  // Home screen with category cards
  if (sessionState === 'home') {
    return (
      <HomeScreen
        language={language}
        trainer={trainer}
        onCategoryStart={handleCategoryStart}
      />
    )
  }

  // Session flow
  if (sessionState === 'session' && sessionCards.length > 0) {
    const card = sessionCards[currentCardIndex]
    return (
      <SessionScreen
        card={card}
        isRevealed={isRevealed}
        language={language}
        currentIndex={currentCardIndex}
        total={sessionCards.length}
        onReveal={() => setIsRevealed(true)}
        onCorrect={() => handleCardResponse(true)}
        onIncorrect={() => handleCardResponse(false)}
        speak={speak}
        speaking={speaking}
      />
    )
  }

  // Summary screen
  if (sessionState === 'summary') {
    return (
      <SummaryScreen
        language={language}
        correctCount={correctCount}
        totalCount={sessionCards.length}
        streakCount={trainer.streak.streakCount}
        onBackToHome={handleBackToHome}
      />
    )
  }

  return null
}

interface HomeScreenProps {
  language: Locale
  trainer: ReturnType<typeof useLeitnerTrainer>
  onCategoryStart: (category: SessionCategory) => void
}

function HomeScreen({ language, trainer, onCategoryStart }: HomeScreenProps) {
  const categories: SessionCategory[] = [
    'consonants',
    'doubled-consonants',
    'vowels',
    'compound-vowels',
    'native-numbers',
    'sino-numbers',
  ]

  const streakEmoji = trainer.streak.streakCount > 0 ? '🔥' : ''

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--c-page)' }}>
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header with streak */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2 korean-text" style={{ color: 'var(--c-1)' }}>
            {tr(translations.trainer.title, language)}
          </h1>
          {trainer.streak.streakCount > 0 && (
            <p className="text-lg" style={{ color: 'var(--c-accent-text)' }}>
              {streakEmoji} {trainer.streak.streakCount} {tr(translations.trainer.streak, language)}
            </p>
          )}
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {categories.map((cat) => {
            const cards = getCardsByCategory(cat)
            const stats = trainer.getStats(cards)
            return (
              <button
                key={cat}
                onClick={() => onCategoryStart(cat)}
                className="p-4 rounded-lg text-left transition-all hover:scale-105"
                style={{
                  background: 'var(--c-surface)',
                  border: '1px solid var(--c-border)',
                  color: 'var(--c-1)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'var(--c-surface-2)'
                  el.style.borderColor = 'var(--c-accent-border)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'var(--c-surface)'
                  el.style.borderColor = 'var(--c-border)'
                }}
              >
                <h3 className="text-lg font-semibold mb-1 korean-text">
                  {tr(trainerCategories[cat], language)}
                </h3>
                <p className="text-sm mb-2" style={{ color: 'var(--c-3)' }}>
                  {stats.total} {tr(translations.trainer.items, language)} • {stats.masteredPercent}% {tr(translations.trainer.mastered, language)}
                </p>
                <div className="w-full h-2 rounded-full" style={{ background: 'var(--c-border)' }}>
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${stats.masteredPercent}%`,
                      background: 'var(--c-accent)',
                    }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

interface SessionScreenProps {
  card: TrainerCard
  isRevealed: boolean
  language: Locale
  currentIndex: number
  total: number
  onReveal: () => void
  onCorrect: () => void
  onIncorrect: () => void
  speak: (text: string) => void
  speaking: boolean
}

function SessionScreen({
  card,
  isRevealed,
  language,
  currentIndex,
  total,
  onReveal,
  onCorrect,
  onIncorrect,
  speak,
  speaking,
}: SessionScreenProps) {
  useEffect(() => {
    function handleKeyPress(e: KeyboardEvent) {
      if (e.code === 'Space') {
        e.preventDefault()
        if (!isRevealed) onReveal()
      } else if (e.key === '1' && isRevealed) {
        e.preventDefault()
        onIncorrect()
      } else if (e.key === '2' && isRevealed) {
        e.preventDefault()
        onCorrect()
      }
    }
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRevealed, onReveal, onCorrect, onIncorrect])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--c-page)' }}>
      <div className="w-full max-w-md px-4">
        {/* Progress */}
        <div className="text-center mb-8" style={{ color: 'var(--c-3)' }}>
          <p className="text-sm">{currentIndex + 1} / {total}</p>
          <div className="w-full h-1 mt-2 rounded-full" style={{ background: 'var(--c-border)' }}>
            <div
              className="h-1 rounded-full transition-all"
              style={{
                width: `${((currentIndex + 1) / total) * 100}%`,
                background: 'var(--c-accent)',
              }}
            />
          </div>
        </div>

        {/* Card */}
        <div
          className="p-12 rounded-lg text-center mb-8 transition-all"
          style={{
            background: 'var(--c-surface)',
            border: '2px solid var(--c-border)',
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {!isRevealed ? (
            <>
              <p className="text-7xl font-bold korean-text mb-4" style={{ color: 'var(--c-accent-text)' }}>
                {card.hangul}
              </p>
              <p className="text-sm" style={{ color: 'var(--c-3)' }}>
                {tr(translations.trainer.revealHint, language)}
              </p>
            </>
          ) : (
            <>
              <p className="text-2xl font-semibold mb-4" style={{ color: 'var(--c-1)' }}>
                {card.romanization}
              </p>
              <p className="text-base mb-6 leading-relaxed max-w-sm" style={{ color: 'var(--c-2)' }}>
                {language === 'en' ? card.soundEN : card.soundNL}
              </p>
              <button
                onClick={() => speak(card.tts)}
                disabled={speaking}
                className="px-4 py-2 rounded-lg font-medium transition-all mb-6"
                style={{
                  background: 'var(--c-accent)',
                  color: 'var(--c-page)',
                  opacity: speaking ? 0.6 : 1,
                  cursor: speaking ? 'default' : 'pointer',
                }}
              >
                🔊 {speaking ? tr(translations.trainer.playing, language) : tr(translations.trainer.playSound, language)}
              </button>
            </>
          )}
        </div>

        {/* Actions */}
        {!isRevealed ? (
          <button
            onClick={onReveal}
            className="w-full py-3 rounded-lg font-semibold text-base transition-all"
            style={{
              background: 'var(--c-accent)',
              color: 'var(--c-page)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.9'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1'
            }}
          >
            {tr(translations.trainer.reveal, language)}
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onIncorrect}
              className="py-3 rounded-lg font-semibold transition-all"
              style={{
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border)',
                color: 'var(--c-1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--c-accent-border)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--c-border)'
              }}
              title={tr(translations.trainer.stillLearningHint, language)}
            >
              {tr(translations.trainer.stillLearning, language)}
            </button>
            <button
              onClick={onCorrect}
              className="py-3 rounded-lg font-semibold transition-all"
              style={{
                background: 'var(--c-accent)',
                color: 'var(--c-page)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1'
              }}
              title={tr(translations.trainer.gotItHint, language)}
            >
              {tr(translations.trainer.gotIt, language)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

interface SummaryScreenProps {
  language: Locale
  correctCount: number
  totalCount: number
  streakCount: number
  onBackToHome: () => void
}

function SummaryScreen({ language, correctCount, totalCount, streakCount, onBackToHome }: SummaryScreenProps) {
  const percent = totalCount ? Math.round((correctCount / totalCount) * 100) : 0

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--c-page)' }}>
      <div className="w-full max-w-md px-4 text-center">
        <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--c-1)' }}>
          {tr(translations.trainer.sessionComplete, language)}
        </h2>

        <div className="mb-8 p-6 rounded-lg" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
          <p className="text-5xl font-bold mb-2" style={{ color: 'var(--c-accent-text)' }}>
            {correctCount}/{totalCount}
          </p>
          <p className="text-lg mb-4" style={{ color: 'var(--c-2)' }}>
            {percent}% {tr(translations.trainer.correct, language)}
          </p>
          {streakCount > 0 && (
            <p className="text-lg" style={{ color: 'var(--c-accent-text)' }}>
              🔥 {streakCount} {tr(translations.trainer.streak, language)}
            </p>
          )}
        </div>

        <button
          onClick={onBackToHome}
          className="w-full py-3 rounded-lg font-semibold text-base transition-all"
          style={{
            background: 'var(--c-accent)',
            color: 'var(--c-page)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.9'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1'
          }}
        >
          {tr(translations.trainer.backToCategories, language)}
        </button>
      </div>
    </div>
  )
}
