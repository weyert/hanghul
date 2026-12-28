import { Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { SpeakButton } from './SpeakButton'
import { useLanguage } from '../contexts/LanguageContext'
import type { KoreanCourseLevel, KoreanCourseUnit } from '../data/koreanCourseLevels'
import { koreanCourseLevels } from '../data/koreanCourseLevels'
import { localePath } from '../utils/localizedRoutes'

interface CourseLevelPageProps {
  level: KoreanCourseLevel
}

const PRACTICE_LABELS = {
  '/builder': { en: 'builder', nl: 'bouwer' },
  '/contrast-drills': { en: 'contrast drills', nl: 'contrastoefeningen' },
  '/counting': { en: 'counting', nl: 'tellen' },
  '/grammar': { en: 'grammar', nl: 'grammatica' },
  '/korea-facts': { en: 'Korea facts', nl: 'Korea feiten' },
  '/progress': { en: 'progress', nl: 'voortgang' },
  '/pronounce': { en: 'pronunciation', nl: 'uitspraak' },
  '/quiz': { en: 'quiz', nl: 'quiz' },
  '/vocabulary': { en: 'vocabulary', nl: 'woordenschat' },
} as const

function buildModelDialogue(unit: KoreanCourseUnit, language: 'en' | 'nl') {
  return unit.phrases.map((korean, index) => {
    const note = unit.phraseTranslations?.[language]?.[index] || ''
    return { speaker: index % 2 === 0 ? 'A' : 'B', korean, note }
  })
}

export function CourseLevelPage({ level }: CourseLevelPageProps) {
  const { language } = useLanguage()
  const [activeUnitId, setActiveUnitId] = useState(level.unitsList[0]?.id)
  const [showAnswer, setShowAnswer] = useState(false)
  const activeUnit = useMemo(
    () => level.unitsList.find(unit => unit.id === activeUnitId) ?? level.unitsList[0],
    [activeUnitId, level.unitsList],
  )
  const activeIndex = Math.max(0, level.unitsList.findIndex(unit => unit.id === activeUnit?.id))
  const previousUnit = activeIndex > 0 ? level.unitsList[activeIndex - 1] : null
  const nextUnit = activeIndex < level.unitsList.length - 1 ? level.unitsList[activeIndex + 1] : null
  const copy = language === 'nl'
    ? {
        level: 'Level',
        days: 'dagen',
        units: 'modules',
        words: 'richtwoorden',
        outcome: 'Doel',
        courseMap: 'Kies een module',
        lesson: 'Stap voor stap',
        learn: 'Leer',
        modelDialogue: 'Modeldialoog',
        patternBreakdown: 'Patroon',
        guidedPractice: 'Begeleide oefening',
        review: 'Review',
        focus: 'Focus',
        canDo: 'Na deze module kun je',
        phrases: 'Zinnen',
        grammar: 'Patronen',
        practice: 'Oefenen',
        optionalPractice: 'Optionele extra oefening',
        otherLevels: 'Andere levels',
        bonus: 'bonus',
        capstone: 'eindopdracht',
        selected: 'Geselecteerd',
        start: 'Start',
        showAnswer: 'Toon voorbeeldantwoord',
        hideAnswer: 'Verberg voorbeeldantwoord',
        learnIntro: 'Gebruik deze module niet als woordenlijst. Lees eerst het patroon, luister naar de zinnen en maak daarna zelf een kleine variatie.',
        formulaIntro: 'Herbruikbaar patroon:',
        practicePrompt: 'Maak nu zelf een zin voor deze situatie:',
        answerIntro: 'Een goed voorbeeld:',
        reviewHint: 'Luister nog een keer naar de zinnen en oefen daarna in de gekoppelde tool.',
        stayInCourse: 'Blijf in de cursus',
        previousUnit: 'Vorige module',
        nextUnit: 'Volgende module',
        finishLevel: 'Level afronden',
        optionalPracticeHint: 'Deze links zijn extra referentie. Gebruik ze pas nadat je de oefening hierboven hebt geprobeerd.',
        explanation: 'Uitleg',
      }
    : {
        level: 'Level',
        days: 'days',
        units: 'units',
        words: 'target words',
        outcome: 'Outcome',
        courseMap: 'Choose a unit',
        lesson: 'Step-by-step lesson',
        learn: 'Learn',
        modelDialogue: 'Model dialogue',
        patternBreakdown: 'Pattern',
        guidedPractice: 'Guided practice',
        review: 'Review',
        focus: 'Focus',
        canDo: 'Can do',
        phrases: 'Phrases',
        grammar: 'Patterns',
        practice: 'Practice',
        optionalPractice: 'Optional extra practice',
        otherLevels: 'Other levels',
        bonus: 'bonus',
        capstone: 'capstone',
        selected: 'Selected',
        start: 'Start',
        showAnswer: 'Show sample answer',
        hideAnswer: 'Hide sample answer',
        learnIntro: 'Do not use this unit as a word list. Read the pattern first, listen to the phrases, then make one small variation yourself.',
        formulaIntro: 'Reusable pattern:',
        practicePrompt: 'Now make your own sentence for this situation:',
        answerIntro: 'One good answer:',
        reviewHint: 'Listen to the phrases one more time, then practice in the linked tool.',
        stayInCourse: 'Stay in the course',
        previousUnit: 'Previous unit',
        nextUnit: 'Next unit',
        finishLevel: 'Finish level',
        optionalPracticeHint: 'These links are extra reference. Use them only after trying the practice task above.',
        explanation: 'Explanation',
      }

  const practiceLabel = (path: string) => {
    return PRACTICE_LABELS[path as keyof typeof PRACTICE_LABELS]?.[language] ?? path.replace('/', '').replace('-', ' ')
  }

  const daysLabel = (days: string) => {
    if (days === 'bonus') return copy.bonus
    if (days === 'capstone') return copy.capstone
    return `${copy.days} ${days}`
  }

  if (!activeUnit) return null

  const dialogue = buildModelDialogue(activeUnit, language as 'en' | 'nl')
  const primaryPattern = activeUnit.grammar.join(' + ')
  const sampleAnswer = activeUnit.phrases[activeUnit.phrases.length - 1]

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 items-start">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-lg text-xs font-black uppercase"
              style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}
            >
              {copy.level} {level.level}
            </span>
            <span className="text-sm font-semibold" style={{ color: 'var(--c-3)' }}>
              {level.subtitle[language]}
            </span>
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-black" style={{ color: 'var(--c-1)' }}>
              {level.title[language]}
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-7" style={{ color: 'var(--c-3)' }}>
              {level.description[language]}
            </p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-4">
          <dl className="grid grid-cols-3 gap-3 text-center">
            <div>
              <dt className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{level.days}</dt>
              <dd className="text-[11px] font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.days}</dd>
            </div>
            <div>
              <dt className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{level.units}</dt>
              <dd className="text-[11px] font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.units}</dd>
            </div>
            <div>
              <dt className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{level.targetWords}</dt>
              <dd className="text-[11px] font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.words}</dd>
            </div>
          </dl>
          <div className="pt-4" style={{ borderTop: '1px solid var(--c-border-sub)' }}>
            <p className="text-xs font-black uppercase mb-1" style={{ color: 'var(--c-accent-text)' }}>{copy.outcome}</p>
            <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>{level.outcome[language]}</p>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.courseMap}</h2>
          <p className="text-sm" style={{ color: 'var(--c-3)' }}>{level.nextStep[language]}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5 items-start">
          <div className="space-y-2 lg:sticky lg:top-24">
            {level.unitsList.map((unit, index) => {
              const active = unit.id === activeUnit.id
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    setActiveUnitId(unit.id)
                    setShowAnswer(false)
                  }}
                  className="w-full text-left rounded-xl p-3 transition-colors"
                  style={{
                    background: active ? 'var(--c-accent-muted)' : 'var(--c-surface)',
                    color: active ? 'var(--c-accent-text)' : 'var(--c-2)',
                    border: active ? '1px solid var(--c-accent-border)' : '1px solid var(--c-border-card)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black"
                      style={{ background: active ? 'var(--c-accent)' : 'var(--c-ghost-bg)', color: active ? '#fff' : 'var(--c-3)' }}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-black uppercase" style={{ color: active ? 'var(--c-accent-text)' : 'var(--c-4)' }}>
                        {daysLabel(unit.days)}
                      </span>
                      <span className="block mt-0.5 text-sm font-black" style={{ color: active ? 'var(--c-accent-text)' : 'var(--c-1)' }}>
                        {unit.title[language]}
                      </span>
                      <span className="block mt-1 text-xs leading-5" style={{ color: 'var(--c-3)' }}>
                        {unit.canDo[language]}
                      </span>
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <article className="glass-card rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase" style={{ color: 'var(--c-accent-text)' }}>
                  {copy.lesson} · {daysLabel(activeUnit.days)}
                </p>
                <h3 className="mt-1 text-2xl font-black" style={{ color: 'var(--c-1)' }}>
                  {activeUnit.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-6" style={{ color: 'var(--c-3)' }}>
                  {copy.learnIntro}
                </p>
              </div>
              <a
                href="#model-dialogue"
                className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-black transition-colors"
                style={{ background: 'var(--c-accent)', color: '#fff' }}
              >
                {copy.start}
              </a>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl p-4" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-[11px] font-black uppercase mb-2" style={{ color: 'var(--c-4)' }}>{copy.learn}</p>
                <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>
                  {activeUnit.focus[language]}
                </p>
              </div>
              <div className="rounded-xl p-4" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-[11px] font-black uppercase mb-2" style={{ color: 'var(--c-4)' }}>{copy.canDo}</p>
                <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>
                  {activeUnit.canDo[language]}
                </p>
              </div>
            </section>

            {activeUnit.explanation && (
              <section className="rounded-xl p-4 space-y-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.explanation}</p>
                <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>
                  {activeUnit.explanation[language]}
                </p>
              </section>
            )}

            <section id="model-dialogue" className="space-y-3">
              <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.modelDialogue}</p>
              <div className="space-y-2">
                {dialogue.map((line, index) => (
                  <div
                    key={`${line.speaker}-${line.korean}-${index}`}
                    className="grid grid-cols-[28px_1fr] gap-3 rounded-xl p-3"
                    style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black"
                      style={{ background: 'var(--c-ghost-bg)', color: 'var(--c-3)' }}
                    >
                      {line.speaker}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="korean-text text-lg font-black" style={{ color: 'var(--c-1)' }}>{line.korean}</span>
                        <SpeakButton text={line.korean} size="sm" />
                      </span>
                      {line.note && (
                        <span className="block mt-1 text-xs leading-5" style={{ color: 'var(--c-4)' }}>
                          {line.note}
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl p-4 space-y-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
              <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.patternBreakdown}</p>
              <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>
                {copy.formulaIntro}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeUnit.grammar.map((pattern) => (
                  <span
                    key={pattern}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-black"
                    style={{ background: 'var(--c-ghost-bg)', color: 'var(--c-2)' }}
                  >
                    {pattern}
                  </span>
                ))}
              </div>
              <div
                className="rounded-lg px-3 py-2 korean-text text-base font-black"
                style={{ background: 'var(--c-bg)', color: 'var(--c-1)', border: '1px solid var(--c-border-sub)' }}
              >
                {primaryPattern}
              </div>
            </section>

            <section className="rounded-xl p-4 space-y-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
              <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.guidedPractice}</p>
              <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>
                {copy.practicePrompt} <strong>{activeUnit.canDo[language]}</strong>
              </p>
              <button
                type="button"
                onClick={() => setShowAnswer(value => !value)}
                className="px-3 py-2 rounded-lg text-xs font-black"
                style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}
              >
                {showAnswer ? copy.hideAnswer : copy.showAnswer}
              </button>
              {showAnswer && (
                <div
                  className="rounded-lg px-3 py-3"
                  style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border-sub)' }}
                >
                  <p className="text-xs font-black uppercase mb-2" style={{ color: 'var(--c-4)' }}>{copy.answerIntro}</p>
                  <p className="flex items-center gap-2 korean-text text-xl font-black" style={{ color: 'var(--c-1)' }}>
                    {sampleAnswer}
                    <SpeakButton text={sampleAnswer} size="sm" />
                  </p>
                </div>
              )}
            </section>

            <section className="space-y-3">
              <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.review}</p>
              <p className="text-sm leading-6" style={{ color: 'var(--c-3)' }}>{copy.reviewHint}</p>
              <div
                className="rounded-xl p-4 space-y-3"
                style={{ background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)' }}
              >
                <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-accent-text)' }}>{copy.stayInCourse}</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  {previousUnit && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveUnitId(previousUnit.id)
                        setShowAnswer(false)
                      }}
                      className="px-3 py-2 rounded-lg text-sm font-black text-left"
                      style={{ background: 'var(--c-surface)', color: 'var(--c-2)', border: '1px solid var(--c-border-card)' }}
                    >
                      ← {copy.previousUnit}: {previousUnit.title[language]}
                    </button>
                  )}
                  {nextUnit ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveUnitId(nextUnit.id)
                        setShowAnswer(false)
                      }}
                      className="px-3 py-2 rounded-lg text-sm font-black text-left"
                      style={{ background: 'var(--c-accent)', color: '#fff', border: '1px solid var(--c-accent)' }}
                    >
                      {copy.nextUnit}: {nextUnit.title[language]} →
                    </button>
                  ) : (
                    <Link
                      to={localePath(language, '/course')}
                      className="px-3 py-2 rounded-lg text-sm font-black"
                      style={{ background: 'var(--c-accent)', color: '#fff', border: '1px solid var(--c-accent)' }}
                    >
                      {copy.finishLevel} →
                    </Link>
                  )}
                </div>
              </div>
            </section>

            <details className="rounded-xl p-4" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
              <summary className="cursor-pointer text-sm font-black" style={{ color: 'var(--c-1)' }}>
                {copy.optionalPractice}
              </summary>
              <p className="mt-2 text-xs leading-5" style={{ color: 'var(--c-3)' }}>{copy.optionalPracticeHint}</p>
              <div className="flex flex-wrap gap-2">
                {activeUnit.practiceLinks.map((path) => (
                  <Link
                    key={path}
                    to={localePath(language, path)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors"
                    style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}
                  >
                    {practiceLabel(path)}
                  </Link>
                ))}
              </div>
            </details>
          </article>
        </div>

        <details className="group rounded-2xl p-5" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
          <summary className="cursor-pointer text-sm font-black" style={{ color: 'var(--c-1)' }}>
            {language === 'nl' ? 'Alle modules als snelle kaart' : 'All units as a quick map'}
          </summary>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {level.unitsList.map((unit, index) => (
            <article key={unit.id} className="glass-card rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase" style={{ color: 'var(--c-accent-text)' }}>
                    {daysLabel(unit.days)}
                  </p>
                  <h3 className="mt-1 text-lg font-black" style={{ color: 'var(--c-1)' }}>
                    {unit.title[language]}
                  </h3>
                </div>
                <span
                  className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
                  style={{ background: 'var(--c-surface)', color: 'var(--c-3)', border: '1px solid var(--c-border-card)' }}
                >
                  {index + 1}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase mb-1" style={{ color: 'var(--c-4)' }}>{copy.focus}</p>
                  <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>{unit.focus[language]}</p>
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase mb-1" style={{ color: 'var(--c-4)' }}>{copy.canDo}</p>
                  <p className="text-sm leading-6" style={{ color: 'var(--c-2)' }}>{unit.canDo[language]}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.phrases}</p>
                <div className="flex flex-wrap gap-2">
                  {unit.phrases.map((phrase) => (
                    <span
                      key={phrase}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg korean-text text-sm font-bold"
                      style={{ background: 'var(--c-surface)', color: 'var(--c-1)', border: '1px solid var(--c-border-card)' }}
                    >
                      {phrase}
                      <SpeakButton text={phrase} size="sm" />
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase" style={{ color: 'var(--c-4)' }}>{copy.grammar}</p>
                <div className="flex flex-wrap gap-2">
                  {unit.grammar.map((pattern) => (
                    <span
                      key={pattern}
                      className="px-2 py-1 rounded-md text-xs font-semibold"
                      style={{ background: 'var(--c-ghost-bg)', color: 'var(--c-3)' }}
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {unit.practiceLinks.map((path) => (
                  <Link
                    key={path}
                    to={localePath(language, path)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors"
                    style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}
                  >
                    {copy.practice}: {practiceLabel(path)}
                  </Link>
                ))}
              </div>
            </article>
          ))}
          </div>
        </details>
      </section>

      <nav className="space-y-3">
        <h2 className="text-sm font-black" style={{ color: 'var(--c-1)' }}>{copy.otherLevels}</h2>
        <div className="flex flex-wrap gap-2">
          {koreanCourseLevels.map((course) => (
            <Link
              key={course.id}
              to={localePath(language, `/${course.id}`)}
              className="px-3 py-2 rounded-lg text-sm font-bold"
              style={{
                background: course.id === level.id ? 'var(--c-accent)' : 'var(--c-surface)',
                color: course.id === level.id ? '#fff' : 'var(--c-2)',
                border: course.id === level.id ? '1px solid var(--c-accent)' : '1px solid var(--c-border-card)',
              }}
            >
              {copy.level} {course.level}: {course.title[language]}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  )
}
