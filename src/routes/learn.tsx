import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { useBooleanFlagValue } from '@openfeature/react-sdk'
import { FLAGS } from '../flags'
import { allCharacters } from '../data/hangul'
import type { HangulCharacter } from '../data/hangul'
import { hangulLessonDays } from '../data/hangulLessonPlan'
import type { HangulLessonDay, RomanizationVisibility } from '../data/hangulLessonPlan'
import { getSyllableLessonForDay } from '../data/hangulSyllableLessons'
import type { HangulSyllableExample, HangulSyllableLesson } from '../data/hangulSyllableLessons'
import { useSpeech } from '../hooks/useSpeech'
import { useSpacedRepetition } from '../hooks/useSpacedRepetition'
import { getLessonProgressStatus, getSuggestedLessonDay, needsLessonReview, useLessonProgress } from '../hooks/useLessonProgress'
import type { LessonProgress } from '../hooks/useLessonProgress'
import { SpeakButton } from '../components/SpeakButton'
import { MnemonicCard } from '../components/MnemonicCard'
import { PageArtwork } from '../components/PageArtwork'
import { useLanguage } from '../contexts/LanguageContext'
import { useAnalytics } from '../hooks/useAnalytics'
import { createSeoHead } from '../seo'
import { localePath } from '../utils/localizedRoutes'

export const Route = createFileRoute('/learn')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/learn', params: { locale: 'en' }, statusCode: 301 })
  },
  component: LearnPage,
  head: () => createSeoHead({
    title: 'Level 0 Hangul Alphabet',
    description: 'Start the structured Korean course with Level 0: a guided Hangul alphabet path for vowels, consonants, syllable blocks, and batchim.',
    path: '/learn',
    keywords: [
      'learn Korean',
      'how to learn Korean',
      'learning Korean',
      'learn Korean online',
      'how to learn Korean language',
    ],
  }),
})

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

function getLessonCharacters(day: HangulLessonDay): HangulCharacter[] {
  return day.characterIds
    .map(id => allCharacters.find(c => c.id === id))
    .filter((c): c is HangulCharacter => c !== undefined)
}

function buildOptions(char: HangulCharacter, lessonChars: HangulCharacter[]): HangulCharacter[] {
  const isConsonant = char.category.includes('consonant')
  const scopedCategory = lessonChars.filter(
    c => c.id !== char.id && c.category.includes(isConsonant ? 'consonant' : 'vowel'),
  )
  const fallbackCategory = allCharacters.filter(
    c => c.id !== char.id && c.category.includes(isConsonant ? 'consonant' : 'vowel'),
  )
  const seen = new Set<string>()
  const distractors = [...scopedCategory, ...fallbackCategory].filter((option) => {
    if (seen.has(option.id)) return false
    seen.add(option.id)
    return true
  })

  return shuffle([char, ...shuffle(distractors).slice(0, 3)])
}

function romanizationLabel(mode: RomanizationVisibility, language: 'en' | 'nl') {
  if (mode === 'visible') return language === 'nl' ? 'Romanisering zichtbaar' : 'Romanization visible'
  if (mode === 'muted') return language === 'nl' ? 'Romanisering vervaagt' : 'Romanization fading'
  return language === 'nl' ? 'Hangul eerst' : 'Hangul first'
}

function filterSyllableLesson(lesson: HangulSyllableLesson | null, exampleIds: string[]): HangulSyllableLesson | null {
  if (!lesson) return null
  const examples = lesson.examples.filter(example => exampleIds.includes(example.id))
  if (examples.length === 0) return null
  return { ...lesson, examples }
}

// ─── Progress bar ────────────────────────────────────────────────────

function ProgressBar({
  charIdx, total, score, badge, language, day, itemLabel, showScore = true,
}: {
  charIdx: number
  total: number
  score: number
  badge: React.ReactNode
  language: 'en' | 'nl'
  day?: HangulLessonDay
  itemLabel?: string
  showScore?: boolean
}) {
  const label = itemLabel ?? (language === 'nl' ? 'Teken' : 'Character')

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs" style={{ color: 'var(--c-3)' }}>
        <span>
          {day ? `${language === 'nl' ? 'Dag' : 'Day'} ${day.day} · ` : ''}
          {label} {charIdx + 1} {language === 'nl' ? 'van' : 'of'} {total}
        </span>
        <div className="flex items-center gap-2">
          {badge}
          {showScore && (
            <span className="font-semibold" style={{ color: 'var(--c-2)' }}>{language === 'nl' ? 'Score' : 'Score'}: {score}</span>
          )}
        </div>
      </div>
      <div className="rounded-full h-1" style={{ background: 'var(--c-border-card)' }}>
        <div
          className="h-1 rounded-full transition-all duration-500"
          style={{ width: `${(charIdx / total) * 100}%`, background: 'var(--c-accent)' }}
        />
      </div>
    </div>
  )
}

// ─── Landing screen ──────────────────────────────────────────────────

function LandingScreen({
  onStart,
  onReviewCharacters,
  onReviewBlocks,
  language,
  progress,
  suggestedDay,
}: {
  onStart: (day: HangulLessonDay) => void
  onReviewCharacters: (day: HangulLessonDay) => void
  onReviewBlocks: (day: HangulLessonDay) => void
  language: 'en' | 'nl'
  progress: LessonProgress
  suggestedDay: HangulLessonDay | null
}) {
  const copy = language === 'nl'
    ? {
        title: 'Level 0: Hangul alfabet',
        intro: '배우기. Leer Koreaanse letters en blokken in zeven korte stappen.',
        artAlt: 'Een stapsgewijs Hangul-lespad met eenvoudige kaarten richting gevorderde tegels.',
        day: 'Dag',
        chars: 'tekens',
        start: 'Start dag',
        overview: 'Elke dag houdt de set klein, gebruikt visuele ezelsbruggetjes en haalt romanisering geleidelijk weg.',
        total: '7 dagen',
        complete: '40 tekens',
        cue: 'Eerst vorm, dan klank',
        continue: 'Ga verder',
        review: 'Herhaal',
        resume: 'Verder met dag',
        best: 'Beste score',
        needsReview: 'Herhalen',
        reviewLetters: 'Herhaal letters',
        reviewBlocks: 'Herhaal blokken',
        status: {
          new: 'Nieuw',
          started: 'Gestart',
          completed: 'Voltooid',
        },
      }
    : {
        title: 'Level 0: Hangul alphabet',
        intro: '배우기. Learn Korean letters and syllable blocks in seven short steps.',
        artAlt: 'A step-by-step Hangul lesson path with simple cards leading into more advanced tiles.',
        day: 'Day',
        chars: 'characters',
        start: 'Start day',
        overview: 'Each day keeps the set small, uses visual memory bridges, and gradually removes romanization.',
        total: '7 days',
        complete: '40 characters',
        cue: 'Shape first, then sound',
        continue: 'Continue',
        review: 'Review',
        resume: 'Continue Day',
        best: 'Best score',
        needsReview: 'Needs review',
        reviewLetters: 'Review letters',
        reviewBlocks: 'Review blocks',
        status: {
          new: 'New',
          started: 'Started',
          completed: 'Completed',
        },
      }
  const suggestedStatus = suggestedDay ? getLessonProgressStatus(progress[suggestedDay.id]) : 'new'

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-10">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-black" style={{ color: 'var(--c-1)' }}>{copy.title}</h1>
        <p className="mt-1.5 text-sm" style={{ color: 'var(--c-3)' }}>{copy.intro}</p>
      </div>
      <PageArtwork
        src="/artwork/learn-path.jpg"
        alt={copy.artAlt}
      />

      <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-5">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-4xl korean-serif font-black"
            style={{ background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)', color: 'var(--c-accent-text)' }}
          >
            ㄴ
          </div>
          <div className="space-y-1">
            <p className="font-bold" style={{ color: 'var(--c-1)' }}>{copy.cue}</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--c-3)' }}>
              {copy.overview}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center pt-1">
          {([
            { stat: '7', sub: copy.total },
            { stat: '40', sub: copy.complete },
            { stat: 'Audio', sub: language === 'nl' ? 'Elke klank' : 'Every sound' },
          ] as const).map(({ stat, sub }) => (
            <div key={stat} className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
              <p className="font-bold text-sm" style={{ color: 'var(--c-1)' }}>{stat}</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--c-3)' }}>{sub}</p>
            </div>
          ))}
        </div>
      </div>

      {suggestedDay && (
        <div
          className="rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{ background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)' }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-accent-text)' }}>
              {suggestedStatus === 'completed' ? copy.review : copy.continue}
            </p>
            <h2 className="text-xl font-black mt-1" style={{ color: 'var(--c-1)' }}>
              {copy.resume} {suggestedDay.day}: {suggestedDay.title[language]}
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--c-3)' }}>{suggestedDay.focus[language]}</p>
          </div>
          <button
            onClick={() => onStart(suggestedDay)}
            className="btn-primary px-6 py-3 rounded-xl font-bold text-white cursor-pointer text-sm"
          >
            {suggestedStatus === 'completed' ? copy.review : copy.continue} →
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {hangulLessonDays.map((day) => {
          const status = getLessonProgressStatus(progress[day.id])
          const entry = progress[day.id]
          const reviewNeeded = needsLessonReview(entry)
          const missedLetterCount = entry?.missedCharacterIds?.length ?? 0
          const missedBlockCount = entry?.missedBlockIds?.length ?? 0
          const hasFocusedReview = missedLetterCount > 0 || missedBlockCount > 0

          return (
            <div
              key={day.id}
              className="rounded-2xl p-5 flex flex-col gap-4"
              style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>{copy.day} {day.day}</p>
                  <h2 className="mt-1 text-lg font-black" style={{ color: 'var(--c-1)' }}>{day.title[language]}</h2>
                </div>
                <span
                  className="text-xs font-bold rounded-full px-2 py-1 whitespace-nowrap"
                  style={reviewNeeded
                    ? { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.4)', color: '#fca5a5' }
                    : status === 'completed'
                    ? { background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7' }
                    : status === 'started'
                      ? { background: 'rgba(196,154,60,0.15)', border: '1px solid rgba(196,154,60,0.35)', color: 'var(--c-final-text)' }
                      : { background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)', color: 'var(--c-accent-text)' }
                  }
                >
                  {reviewNeeded ? copy.needsReview : copy.status[status]}
                </span>
              </div>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--c-3)' }}>{day.subtitle[language]}</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold" style={{ color: 'var(--c-2)' }}>{day.focus[language]}</span>
                  <span style={{ color: 'var(--c-4)' }}>
                    {entry?.bestPct !== undefined ? `${copy.best}: ${entry.bestPct}%` : `${day.characterIds.length} ${copy.chars}`}
                  </span>
                </div>
                <p className="text-xs" style={{ color: 'var(--c-4)' }}>{romanizationLabel(day.romanization, language)}</p>
                <div className="grid gap-2">
                  {reviewNeeded && missedLetterCount > 0 && (
                    <button
                      onClick={() => onReviewCharacters(day)}
                      className="btn-primary w-full py-3 rounded-xl font-bold text-white cursor-pointer text-sm"
                    >
                      {copy.reviewLetters} ({missedLetterCount}) →
                    </button>
                  )}
                  {reviewNeeded && missedBlockCount > 0 && (
                    <button
                      onClick={() => onReviewBlocks(day)}
                      className="btn-primary w-full py-3 rounded-xl font-bold text-white cursor-pointer text-sm"
                    >
                      {copy.reviewBlocks} ({missedBlockCount}) →
                    </button>
                  )}
                  <button
                    onClick={() => onStart(day)}
                    className={reviewNeeded && hasFocusedReview
                      ? 'btn-ghost w-full py-3 rounded-xl font-bold cursor-pointer text-sm'
                      : 'btn-primary w-full py-3 rounded-xl font-bold text-white cursor-pointer text-sm'
                    }
                    style={reviewNeeded && hasFocusedReview ? { color: 'var(--c-1)' } : undefined}
                  >
                    {status === 'completed' ? copy.review : status === 'started' ? copy.continue : copy.start} {day.day} →
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function koreanName(char: HangulCharacter) {
  return char.name.split(' ')[0]
}

function shouldAskWithHangulName(hangulFirst: boolean, romanization: RomanizationVisibility) {
  return hangulFirst || romanization === 'hidden'
}

function RomanizationText({
  children,
  mode,
  language,
  size = 'sm',
}: {
  children: React.ReactNode
  mode: RomanizationVisibility
  language: 'en' | 'nl'
  size?: 'sm' | 'lg'
}) {
  const [revealed, setRevealed] = useState(mode !== 'hidden')

  if (mode === 'hidden' && !revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="text-xs font-bold rounded-full px-2 py-1 cursor-pointer"
        style={{ color: 'var(--c-accent-text)', border: '1px solid var(--c-accent-border)', background: 'var(--c-accent-muted)' }}
      >
        {language === 'nl' ? 'Toon romanisering' : 'Reveal romanization'}
      </button>
    )
  }

  return (
    <span
      className={`${size === 'lg' ? 'text-2xl font-bold' : 'text-xs'} font-mono ${mode === 'muted' ? 'opacity-60' : ''}`}
      style={{ color: mode === 'muted' ? 'var(--c-4)' : 'var(--c-3)' }}
    >
      {children}
    </span>
  )
}

function BlockDiagram({ example }: { example: HangulSyllableExample }) {
  const cell = (label: string, value: string, role: 'initial' | 'vowel' | 'final') => {
    const color = role === 'initial'
      ? 'var(--c-initial-text)'
      : role === 'vowel'
        ? 'var(--c-vowel-text)'
        : 'var(--c-final-text)'

    return (
      <div
        className="rounded-xl p-3 min-h-20 flex flex-col items-center justify-center"
        style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-sub)' }}
      >
        <span className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color }}>{label}</span>
        <span className="text-4xl korean-serif font-black leading-none" style={{ color }}>{value}</span>
      </div>
    )
  }

  if (example.kind === 'open-horizontal') {
    return (
      <div className="grid grid-cols-2 gap-2 max-w-52 mx-auto">
        <div className="col-span-2">{cell('초성', example.initial, 'initial')}</div>
        <div className="col-span-2">{cell('중성', example.vowel, 'vowel')}</div>
      </div>
    )
  }

  if (example.kind === 'batchim') {
    return (
      <div className="grid grid-cols-2 gap-2 max-w-52 mx-auto">
        {cell('초성', example.initial, 'initial')}
        {cell('중성', example.vowel, 'vowel')}
        <div className="col-span-2">{cell('종성', example.final ?? '', 'final')}</div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-2 max-w-52 mx-auto">
      {cell('초성', example.initial, 'initial')}
      {cell('중성', example.vowel, 'vowel')}
    </div>
  )
}

function BlockPracticeScreen({
  day,
  lesson,
  language,
  onComplete,
  finishLabel,
}: {
  day: HangulLessonDay
  lesson: HangulSyllableLesson
  language: 'en' | 'nl'
  onComplete: (missedBlockIds: string[]) => void
  finishLabel?: string
}) {
  const [exampleIdx, setExampleIdx] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [missedIds, setMissedIds] = useState<string[]>([])
  const { speak } = useSpeech()
  const example = lesson.examples[exampleIdx]
  const isAnswered = selected !== null
  const isCorrect = selected === example.syllable
  const badge = (
    <span className="text-xs font-semibold" style={{ color: 'var(--c-3)' }}>
      {language === 'nl' ? 'Blokken' : 'Blocks'}
    </span>
  )
  const copy = language === 'nl'
    ? {
        prompt: 'Welk blok maken deze delen?',
        correct: 'Goed. Lees het blok als een klank.',
        wrong: 'Nog niet. Kijk naar de positie van de klinker en eventuele eindmedeklinker.',
        next: 'Volgend blok →',
        finish: 'Naar tekens →',
        step: 'Blok',
      }
    : {
        prompt: 'Which block do these parts make?',
        correct: 'Correct. Read the block as one beat.',
        wrong: 'Not yet. Check the vowel position and any final consonant.',
        next: 'Next Block →',
        finish: 'Go to Characters →',
        step: 'Block',
      }

  useEffect(() => {
    const t = setTimeout(() => speak(example.syllable), 450)
    return () => clearTimeout(t)
  }, [example.syllable, speak])

  const handleNext = () => {
    if (exampleIdx + 1 >= lesson.examples.length) {
      onComplete(missedIds)
      return
    }

    setExampleIdx(i => i + 1)
    setSelected(null)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <ProgressBar
        charIdx={exampleIdx}
        total={lesson.examples.length}
        score={0}
        badge={badge}
        language={language}
        day={day}
        itemLabel={language === 'nl' ? 'Blok' : 'Block'}
        showScore={false}
      />

      <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>
            {copy.step} {exampleIdx + 1} {language === 'nl' ? 'van' : 'of'} {lesson.examples.length}
          </p>
          <h2 className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{lesson.title[language]}</h2>
          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: 'var(--c-3)' }}>{lesson.intro[language]}</p>
        </div>

        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-5 items-center">
          <BlockDiagram example={example} />
          <div className="hidden md:block text-3xl font-black" style={{ color: 'var(--c-4)' }}>→</div>
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>{copy.prompt}</p>
            <div className="korean-serif text-7xl sm:text-8xl font-black leading-none" style={{ color: 'var(--c-1)' }}>
              {isAnswered ? example.syllable : '?'}
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {isAnswered && (
                <>
                  <span className="font-mono text-sm" style={{ color: 'var(--c-3)' }}>{example.romanization}</span>
                  <span className="text-xs" style={{ color: 'var(--c-4)' }}>·</span>
                  <span className="text-xs" style={{ color: 'var(--c-3)' }}>{example.meaning[language]}</span>
                  <SpeakButton text={example.syllable} size="sm" />
                </>
              )}
            </div>
          </div>
        </div>

        <p className="rounded-xl p-4 text-sm leading-relaxed" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-2)' }}>
          {example.note[language]}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {example.options.map((option) => {
            const selectedOption = selected === option
            const correctOption = option === example.syllable
            const style = !isAnswered
              ? { background: 'var(--c-input)', borderColor: 'var(--c-border)', color: 'var(--c-1)' }
              : correctOption
                ? { background: 'rgba(16,185,129,0.15)', borderColor: 'rgba(16,185,129,0.4)', color: '#6ee7b7' }
                : selectedOption
                  ? { background: 'rgba(239,68,68,0.12)', borderColor: 'rgba(239,68,68,0.4)', color: '#fca5a5' }
                  : { background: 'var(--c-surface)', borderColor: 'var(--c-border-sub)', color: 'var(--c-4)' }

            return (
              <button
                key={option}
                className="rounded-xl border p-4 text-center korean-serif text-3xl font-black transition-all cursor-pointer disabled:cursor-default"
                style={style}
                onClick={() => {
                  if (isAnswered) return
                  setSelected(option)
                  if (option === example.syllable) setTimeout(() => speak(example.syllable), 250)
                  else setMissedIds(ids => ids.includes(example.id) ? ids : [...ids, example.id])
                }}
                disabled={isAnswered}
              >
                {option}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="space-y-3">
            <div
              className="rounded-xl p-4 text-center"
              style={isCorrect
                ? { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }
                : { background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }
              }
            >
              <p className="font-bold" style={{ color: isCorrect ? 'var(--c-vowel-text)' : '#fca5a5' }}>
                {isCorrect ? copy.correct : copy.wrong}
              </p>
            </div>
            <button
              onClick={handleNext}
              className="btn-primary w-full text-white py-3.5 rounded-xl font-bold cursor-pointer text-sm"
            >
              {exampleIdx + 1 >= lesson.examples.length ? finishLabel ?? copy.finish : copy.next}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Intro screen ────────────────────────────────────────────────────

function IntroScreen({
  char, charIdx, total, score, language, onReady, hangulFirst, day,
}: {
  char: HangulCharacter
  charIdx: number
  total: number
  score: number
  language: string
  onReady: () => void
  hangulFirst: boolean
  day: HangulLessonDay
}) {
  const { speak } = useSpeech()
  const isConsonant = char.category.includes('consonant')
  const promptWithHangulName = shouldAskWithHangulName(hangulFirst, day.romanization)

  const accent = isConsonant
    ? { bg: 'var(--c-accent-muted)', border: 'var(--c-accent-border)', text: 'var(--c-accent-text)' }
    : { bg: 'rgba(74,158,138,0.15)', border: 'rgba(74,158,138,0.35)', text: 'var(--c-vowel-text)' }

  useEffect(() => {
    const t = setTimeout(() => speak(char.char), 450)
    return () => clearTimeout(t)
  }, [char.char, speak])

  const badge = (
    <span
      className="px-2 py-0.5 rounded-full text-xs font-bold"
      style={{ background: accent.bg, border: `1px solid ${accent.border}`, color: accent.text }}
    >
      {language === 'nl' ? (isConsonant ? 'Medeklinker' : 'Klinker') : (isConsonant ? 'Consonant' : 'Vowel')} · {romanizationLabel(day.romanization, language as 'en' | 'nl')}
    </span>
  )

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <ProgressBar charIdx={charIdx} total={total} score={score} badge={badge} language={language as 'en' | 'nl'} day={day} />

      <div
        className="glass-card rounded-2xl py-12 px-6 text-center relative"
        style={{ background: accent.bg, border: `1px solid ${accent.border}` }}
      >
        <p className="text-xs uppercase tracking-widest font-bold mb-5" style={{ color: accent.text }}>
          {language === 'nl' ? 'Nieuw teken' : 'New character'}
        </p>
        <div
          className="korean-serif font-black leading-none mb-4"
          style={{ fontSize: 'clamp(6rem, 20vw, 10rem)', color: 'var(--c-1)' }}
        >
          {char.char}
        </div>
        {promptWithHangulName ? (
          <>
            <div className="flex items-center justify-center gap-3 mb-1">
              <span className="text-3xl font-black korean-text" style={{ color: accent.text }}>{koreanName(char)}</span>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <p className="text-sm font-mono" style={{ color: 'var(--c-3)' }}>/{char.ipa}/</p>
              <RomanizationText mode={day.romanization} language={language as 'en' | 'nl'}>{char.romanization}</RomanizationText>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center gap-3 mb-1">
              <span className="text-2xl font-bold font-mono" style={{ color: accent.text }}>
                <RomanizationText mode={day.romanization} language={language as 'en' | 'nl'} size="lg">{char.romanization}</RomanizationText>
              </span>
            </div>
            <p className="text-sm font-medium" style={{ color: 'var(--c-3)' }}>{char.name}</p>
          </>
        )}
        <div className="absolute bottom-4 right-4">
          <SpeakButton text={char.char} size="md" />
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5 space-y-3">
        <MnemonicCard char={char} language={language as 'en' | 'nl'} />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--c-2)' }}>
          {char.descriptions[language as 'en' | 'nl'] ?? char.descriptions.en}
        </p>
        {char.examples[0] && (
          <div
            className="flex items-center gap-2 pt-2 flex-wrap"
            style={{ borderTop: '1px solid var(--c-border-sub)' }}
          >
            <span className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--c-4)' }}>{language === 'nl' ? 'Voorbeeld' : 'Example'}</span>
            <span className="korean-text font-bold" style={{ color: 'var(--c-1)' }}>{char.examples[0].korean}</span>
            <RomanizationText mode={day.romanization} language={language as 'en' | 'nl'}>{char.examples[0].romanized}</RomanizationText>
            <span className="text-xs" style={{ color: 'var(--c-4)' }}>·</span>
            <span className="text-xs" style={{ color: 'var(--c-3)' }}>{char.examples[0].meaning}</span>
            <SpeakButton text={char.examples[0].korean} size="sm" />
          </div>
        )}
      </div>

      <button
        onClick={onReady}
        className="btn-primary w-full py-3.5 rounded-xl font-bold text-white cursor-pointer text-sm"
      >
        {language === 'nl' ? 'Test mij →' : 'Test me! →'}
      </button>
    </div>
  )
}

// ─── Quiz screen ─────────────────────────────────────────────────────

function QuizScreen({
  char, charIdx, total, score, onNext, hangulFirst, language, day, lessonChars,
}: {
  char: HangulCharacter
  charIdx: number
  total: number
  score: number
  onNext: (correct: boolean) => void
  hangulFirst: boolean
  language: 'en' | 'nl'
  day: HangulLessonDay
  lessonChars: HangulCharacter[]
}) {
  const [selected, setSelected] = useState<string | null>(null)
  const [options] = useState(() => buildOptions(char, lessonChars))
  const { speak } = useSpeech()
  const promptWithHangulName = shouldAskWithHangulName(hangulFirst, day.romanization)

  const isAnswered = selected !== null
  const isCorrect  = selected === char.id

  const handleSelect = (id: string) => {
    if (selected !== null) return
    setSelected(id)
    if (id === char.id) setTimeout(() => speak(char.char), 300)
  }

  const badge = (
    <span className="text-xs font-semibold" style={{ color: 'var(--c-3)' }}>
      {language === 'nl' ? 'Quiz' : 'Quiz'}
    </span>
  )

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <ProgressBar charIdx={charIdx} total={total} score={score} badge={badge} language={language} day={day} />

      <div className="glass-card rounded-2xl py-12 px-6 text-center relative">
        <p className="text-xs text-zinc-600 uppercase tracking-widest mb-5 font-bold">
          {promptWithHangulName ? (language === 'nl' ? '이름? Koreaanse naam' : '이름? Korean name') : (language === 'nl' ? 'Romanisering?' : 'Romanization?')}
        </p>
        <div
          className="korean-serif font-black leading-none"
          style={{ fontSize: 'clamp(5rem, 18vw, 9rem)', color: 'var(--c-1)' }}
        >
          {char.char}
        </div>
        <p className="text-xs text-zinc-600 mt-4">{char.name}</p>
        <div className="absolute bottom-4 right-4">
          <SpeakButton text={char.char} size="md" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {options.map((option) => {
          const isThisSelected = selected === option.id
          const isThisCorrect  = option.id === char.id
          let style: React.CSSProperties = {}
          let cls = 'rounded-xl border p-4 text-center font-bold transition-all '

          if (!isAnswered) {
            style = { background: 'var(--c-input)', borderColor: 'var(--c-border)', color: 'var(--c-1)' }
            cls += 'hover:border-[var(--c-accent-border)] hover:bg-[var(--c-accent-muted)] cursor-pointer'
          } else if (isThisCorrect) {
            style = { background: 'rgba(16,185,129,0.15)', borderColor: 'rgba(16,185,129,0.4)', color: '#6ee7b7' }
          } else if (isThisSelected) {
            style = { background: 'rgba(239,68,68,0.12)', borderColor: 'rgba(239,68,68,0.4)', color: '#fca5a5' }
          } else {
            style = { background: 'var(--c-surface)', borderColor: 'var(--c-border-sub)', color: 'var(--c-4)' }
          }

          return (
            <button key={option.id} className={cls} style={style}
              onClick={() => handleSelect(option.id)} disabled={isAnswered}>
              {promptWithHangulName
                ? <span className="text-xl korean-text font-black">{koreanName(option)}</span>
                : <span className="text-base">{option.romanization}</span>
              }
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div className="space-y-3">
          <div
            className="rounded-xl p-4 text-center"
            style={isCorrect
              ? { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }
              : { background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }
            }
          >
            {isCorrect ? (
              <p className="font-bold text-[var(--c-vowel-text)]">{language === 'nl' ? 'Goed! 정답이에요!' : 'Correct! 정답이에요!'}</p>
            ) : (
              <div className="space-y-1">
                <p className="font-bold text-red-400">
                  {promptWithHangulName
                    ? <>{language === 'nl' ? 'Het is ' : "It's "}<strong className="text-red-300 korean-text text-xl">{koreanName(char)}</strong></>
                    : <>{language === 'nl' ? 'Het is ' : "It's "}<strong className="text-red-300">{char.romanization}</strong></>
                  }
                </p>
                <p className="text-xs" style={{ color: 'var(--c-3)' }}>{language === 'nl' ? 'Tik op het teken hierboven om het te horen.' : 'Tap the character above to hear it'}</p>
              </div>
            )}
          </div>
          <button
            onClick={() => onNext(isCorrect)}
            className="btn-primary w-full text-white py-3.5 rounded-xl font-bold cursor-pointer text-sm"
          >
            {charIdx + 1 >= total ? (language === 'nl' ? 'Bekijk resultaat' : 'See Results') : (language === 'nl' ? 'Volgend teken →' : 'Next Character →')}
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Finished screen ─────────────────────────────────────────────────

function FinishedScreen({
  score, total, onRestart, onReviewLetters, onReviewBlocks, onChooseDay, language, day, missedLetterCount, missedBlockCount,
}: {
  score: number
  total: number
  onRestart: () => void
  onReviewLetters: () => void
  onReviewBlocks: () => void
  onChooseDay: () => void
  language: 'en' | 'nl'
  day: HangulLessonDay
  missedLetterCount: number
  missedBlockCount: number
}) {
  const pct = Math.round((score / total) * 100)
  const grade =
    pct >= 90 ? { korean: '완벽해요!', msg: language === 'nl' ? 'Sterke basis. Houd die scherp.' : 'Strong basics. Keep them sharp.', color: '#6ee7b7' } :
    pct >= 70 ? { korean: '잘했어요!', msg: language === 'nl' ? 'Goede score. Oefen de missers.' : 'Good score. Drill the misses.',    color: '#a78bfa' } :
    pct >= 50 ? { korean: '계속해요!', msg: language === 'nl' ? 'Bijna. Probeer nog een keer.' : 'Close. Try once more.',             color: '#fcd34d' } :
                { korean: '다시 해요', msg: language === 'nl' ? 'Herhaal de set en neem de tijd.' : 'Repeat the set and slow down.',     color: '#f87171' }

  return (
    <div className="max-w-sm mx-auto text-center space-y-6 py-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--c-4)' }}>
          {language === 'nl' ? 'Dag' : 'Day'} {day.day} · {day.title[language]}
        </p>
        <div className="text-4xl sm:text-5xl korean-text font-black mb-2" style={{ color: grade.color }}>
          {grade.korean}
        </div>
        <p className="text-sm" style={{ color: 'var(--c-3)' }}>{grade.msg}</p>
      </div>

      <div className="glass-card rounded-2xl p-8 space-y-4">
        <div className="text-6xl font-black" style={{ color: grade.color }}>
          {score}<span className="text-2xl text-zinc-600">/{total}</span>
        </div>
        <div className="text-base" style={{ color: 'var(--c-2)' }}>{pct}% {language === 'nl' ? 'goed bij eerste poging' : 'first-try correct'}</div>
        <div className="w-full rounded-full h-1.5" style={{ background: 'var(--c-border-card)' }}>
          <div
            className="h-1.5 rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: grade.color }}
          />
        </div>
      </div>

      <div className="flex gap-3 justify-center flex-wrap">
        <button
          onClick={onRestart}
          className="btn-primary text-white px-6 py-3 rounded-xl font-bold cursor-pointer text-sm"
        >
          {language === 'nl' ? 'Opnieuw' : 'Try Again'}
        </button>
        {missedLetterCount > 0 && (
          <button
            onClick={onReviewLetters}
            className="btn-primary text-white px-6 py-3 rounded-xl font-bold cursor-pointer text-sm"
          >
            {language === 'nl' ? `Herhaal ${missedLetterCount} letters` : `Review ${missedLetterCount} letters`}
          </button>
        )}
        {missedBlockCount > 0 && (
          <button
            onClick={onReviewBlocks}
            className="btn-primary text-white px-6 py-3 rounded-xl font-bold cursor-pointer text-sm"
          >
            {language === 'nl' ? `Herhaal ${missedBlockCount} blokken` : `Review ${missedBlockCount} blocks`}
          </button>
        )}
        <button
          onClick={onChooseDay}
          className="btn-ghost px-6 py-3 rounded-xl font-bold cursor-pointer text-sm"
          style={{ color: 'var(--c-1)' }}
        >
          {language === 'nl' ? 'Kies dag' : 'Choose Day'}
        </button>
        <Link
          to={localePath(language, '/quiz')}
          className="btn-ghost px-6 py-3 rounded-xl font-bold cursor-pointer text-sm"
          style={{ color: 'var(--c-1)' }}
        >
          {language === 'nl' ? 'Doe de quiz' : 'Take the Quiz'}
        </Link>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────

export function LearnPage() {
  const enabled      = useBooleanFlagValue(FLAGS.GUIDED_LEARN, false)
  const hangulFirst  = useBooleanFlagValue(FLAGS.HANGUL_FIRST, false)
  const { language } = useLanguage()
  const { track } = useAnalytics()
  const { record } = useSpacedRepetition()
  const { progress, markStarted, markCompleted, markMissReviewCompleted } = useLessonProgress()

  const [phase, setPhase]     = useState<'landing' | 'lesson' | 'finished'>('landing')
  const [selectedDay, setSelectedDay] = useState<HangulLessonDay | null>(null)
  const [charIdx, setCharIdx] = useState(0)
  const [step, setStep]       = useState<'blocks' | 'intro' | 'quiz'>('intro')
  const [mode, setMode]       = useState<'full' | 'review-characters' | 'review-blocks'>('full')
  const [score, setScore]     = useState(0)
  const [finishedScore, setFinishedScore] = useState(0)
  const [finishedTotal, setFinishedTotal] = useState(0)
  const [finishedMissedLetterCount, setFinishedMissedLetterCount] = useState(0)
  const [finishedMissedBlockCount, setFinishedMissedBlockCount] = useState(0)
  const [missedCharacterIds, setMissedCharacterIds] = useState<string[]>([])
  const [missedBlockIds, setMissedBlockIds] = useState<string[]>([])
  const fullLessonChars = selectedDay ? getLessonCharacters(selectedDay) : []
  const reviewCharacterIds = selectedDay ? progress[selectedDay.id]?.missedCharacterIds ?? [] : []
  const reviewBlockIds = selectedDay ? progress[selectedDay.id]?.missedBlockIds ?? [] : []
  const lessonChars = mode === 'review-characters'
    ? fullLessonChars.filter(char => reviewCharacterIds.includes(char.id))
    : fullLessonChars
  const fullSyllableLesson = selectedDay ? getSyllableLessonForDay(selectedDay.id) : null
  const syllableLesson = mode === 'review-blocks'
    ? filterSyllableLesson(fullSyllableLesson, reviewBlockIds)
    : fullSyllableLesson
  const suggestedDay = getSuggestedLessonDay(hangulLessonDays, progress)

  useEffect(() => {
    if (phase === 'finished' && selectedDay && mode === 'full') {
      track('lesson_completed', {
        day: selectedDay.id,
        dayNumber: selectedDay.day,
        score: finishedScore,
        total: finishedTotal,
        pct: Math.round((finishedScore / finishedTotal) * 100),
      })
    }
  }, [phase, mode, finishedScore, finishedTotal, track, selectedDay])

  if (!enabled) {
    return (
      <div className="text-center py-24 text-zinc-600">
        <p className="text-base font-medium">{language === 'nl' ? 'Deze functie is niet ingeschakeld.' : 'This feature is not enabled.'}</p>
      </div>
    )
  }

  const char = lessonChars[charIdx]

  const handleStart = (day: HangulLessonDay) => {
    const blockLesson = getSyllableLessonForDay(day.id)
    markStarted(day.id)
    track('lesson_started', {
      day: day.id,
      dayNumber: day.day,
      total: day.characterIds.length,
      blockExamples: blockLesson?.examples.length ?? 0,
    })
    setSelectedDay(day)
    setMode('full')
    setMissedCharacterIds([])
    setMissedBlockIds([])
    setFinishedScore(0)
    setFinishedTotal(0)
    setFinishedMissedLetterCount(0)
    setFinishedMissedBlockCount(0)
    setCharIdx(0); setStep(blockLesson ? 'blocks' : 'intro'); setScore(0); setPhase('lesson')
  }

  const handleReviewCharacters = (day: HangulLessonDay) => {
    const dayCharacters = getLessonCharacters(day)
    const missedIds = (progress[day.id]?.missedCharacterIds ?? [])
      .filter(id => dayCharacters.some(char => char.id === id))
    if (missedIds.length === 0) {
      handleStart(day)
      return
    }

    markStarted(day.id)
    track('lesson_review_started', {
      day: day.id,
      dayNumber: day.day,
      total: missedIds.length,
    })
    setSelectedDay(day)
    setMode('review-characters')
    setMissedCharacterIds([])
    setMissedBlockIds([])
    setFinishedScore(0)
    setFinishedTotal(0)
    setFinishedMissedLetterCount(0)
    setFinishedMissedBlockCount(0)
    setCharIdx(0)
    setStep('intro')
    setScore(0)
    setPhase('lesson')
  }

  const handleReviewBlocks = (day: HangulLessonDay) => {
    const blockLesson = getSyllableLessonForDay(day.id)
    const missedIds = (progress[day.id]?.missedBlockIds ?? [])
      .filter(id => blockLesson?.examples.some(example => example.id === id))
    if (!blockLesson || missedIds.length === 0) {
      handleStart(day)
      return
    }

    markStarted(day.id)
    track('lesson_block_review_started', {
      day: day.id,
      dayNumber: day.day,
      total: missedIds.length,
    })
    setSelectedDay(day)
    setMode('review-blocks')
    setMissedCharacterIds([])
    setMissedBlockIds([])
    setFinishedScore(0)
    setFinishedTotal(0)
    setFinishedMissedLetterCount(0)
    setFinishedMissedBlockCount(0)
    setCharIdx(0)
    setStep('blocks')
    setScore(0)
    setPhase('lesson')
  }

  const handleRestart = () => {
    if (!selectedDay) return
    handleStart(selectedDay)
  }

  const handleChooseDay = () => {
    setPhase('landing')
    setCharIdx(0)
    setStep('intro')
    setMode('full')
    setScore(0)
    setFinishedScore(0)
    setFinishedTotal(0)
    setFinishedMissedLetterCount(0)
    setFinishedMissedBlockCount(0)
  }

  const handleQuizNext = (correct: boolean) => {
    if (!selectedDay) return
    const nextScore = score + (correct ? 1 : 0)
    if (correct) setScore(s => s + 1)
    if (!correct && char) {
      setMissedCharacterIds(ids => ids.includes(char.id) ? ids : [...ids, char.id])
    }
    if (charIdx + 1 >= lessonChars.length) {
      const nextMissedCharacterIds = !correct && char && !missedCharacterIds.includes(char.id)
        ? [...missedCharacterIds, char.id]
        : missedCharacterIds
      if (mode === 'review-characters') {
        markMissReviewCompleted(selectedDay.id, 'characters', nextMissedCharacterIds)
      } else {
        markCompleted(selectedDay.id, nextScore, lessonChars.length, nextMissedCharacterIds, missedBlockIds)
      }
      setFinishedScore(nextScore)
      setFinishedTotal(lessonChars.length)
      setFinishedMissedLetterCount(nextMissedCharacterIds.length)
      setFinishedMissedBlockCount(mode === 'full' ? missedBlockIds.length : 0)
      setPhase('finished')
    } else {
      setCharIdx(i => i + 1)
      setStep('intro')
    }
  }

  if (phase === 'landing') {
    return (
      <LandingScreen
        onStart={handleStart}
        onReviewCharacters={handleReviewCharacters}
        onReviewBlocks={handleReviewBlocks}
        language={language}
        progress={progress}
        suggestedDay={suggestedDay}
      />
    )
  }

  if (phase === 'finished' && selectedDay) {
    return (
      <FinishedScreen
        score={finishedScore}
        total={finishedTotal}
        onRestart={handleRestart}
        onReviewLetters={() => handleReviewCharacters(selectedDay)}
        onReviewBlocks={() => handleReviewBlocks(selectedDay)}
        onChooseDay={handleChooseDay}
        language={language}
        day={selectedDay}
        missedLetterCount={finishedMissedLetterCount}
        missedBlockCount={finishedMissedBlockCount}
      />
    )
  }

  if (!char || !selectedDay) return null

  if (step === 'blocks' && syllableLesson) {
    return (
      <BlockPracticeScreen
        day={selectedDay}
        lesson={syllableLesson}
        language={language}
        finishLabel={mode === 'review-blocks' ? (language === 'nl' ? 'Bekijk resultaat' : 'See Results') : undefined}
        onComplete={(blockMisses) => {
          setMissedBlockIds(blockMisses)
          track('lesson_blocks_completed', {
            day: selectedDay.id,
            dayNumber: selectedDay.day,
            total: syllableLesson.examples.length,
            missed: blockMisses.length,
          })
          if (mode === 'review-blocks') {
            const blockScore = syllableLesson.examples.length - blockMisses.length
            markMissReviewCompleted(selectedDay.id, 'blocks', blockMisses)
            setFinishedScore(blockScore)
            setFinishedTotal(syllableLesson.examples.length)
            setFinishedMissedLetterCount(0)
            setFinishedMissedBlockCount(blockMisses.length)
            setPhase('finished')
          } else {
            setStep('intro')
          }
        }}
      />
    )
  }

  if (step === 'intro') {
    return (
      <IntroScreen
        key={`intro-${charIdx}`}
        char={char}
        charIdx={charIdx}
        total={lessonChars.length}
        score={score}
        language={language}
        onReady={() => {
          record(char.id, true, 'mnemonic')
          setStep('quiz')
        }}
        hangulFirst={hangulFirst}
        day={selectedDay}
      />
    )
  }

  return (
    <QuizScreen
      key={`quiz-${charIdx}`}
      char={char}
      charIdx={charIdx}
      total={lessonChars.length}
      score={score}
      onNext={handleQuizNext}
      hangulFirst={hangulFirst}
      language={language}
      day={selectedDay}
      lessonChars={lessonChars}
    />
  )
}
