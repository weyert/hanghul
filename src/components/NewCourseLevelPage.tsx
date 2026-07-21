/**
 * NEW COURSE LEVEL PAGE - Tab-Based Architecture
 *
 * Clean hierarchical navigation:
 * - Horizontal week tabs at top
 * - Horizontal day tabs below weeks
 * - Lesson cards in grid (easy to scan all lessons for a day)
 * - Full-width lesson content below
 *
 * This eliminates clutter and puts content first.
 */

import { Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { SpeakButton } from './SpeakButton'
import { useLanguage } from '../contexts/LanguageContext'
import type { CourseLevel, CourseLesson, CoursePhrase } from '../data/courseTypes'
import { localePath } from '../utils/localizedRoutes'

interface NewCourseLevelPageProps {
  level: CourseLevel
}

export function NewCourseLevelPage({ level }: NewCourseLevelPageProps) {
  const { language } = useLanguage()

  // State management
  const [activeWeek, setActiveWeek] = useState(1)
  const [activeDay, setActiveDay] = useState(0)
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showMistakes, setShowMistakes] = useState(false)
  const [showVocabulary, setShowVocabulary] = useState(false)

  // Localized copy
  const copy = language === 'nl'
    ? {
        week: 'Week',
        day: 'Dag',
        lesson: 'Les',
        learn: 'Leer',
        concept: 'Concept',
        whyItMatters: 'Waarom het uitmaakt',
        modelDialogue: 'Modeldialoog',
        pattern: 'Patroon',
        vocabulary: 'Woordenschat',
        guidedPractice: 'Begeleide oefening',
        sampleAnswer: 'Voorbeeldantwoord',
        commonMistakes: 'Veelvoorkomende fouten',
        successCheckpoints: 'Succeskriterium',
        practice: 'Oefening',
        optional: 'Optioneel',
        required: 'Vereist',
        showMore: 'Meer tonen',
        showLess: 'Minder tonen',
        milestone: 'Mijlpaal',
        earned: 'Behaald',
        outcomes: 'Doelstellingen',
        previous: 'Vorige',
        next: 'Volgende',
      }
    : {
        week: 'Week',
        day: 'Day',
        lesson: 'Lesson',
        learn: 'Learn',
        concept: 'Concept',
        whyItMatters: 'Why it matters',
        modelDialogue: 'Model dialogue',
        pattern: 'Pattern',
        vocabulary: 'Vocabulary',
        guidedPractice: 'Guided practice',
        sampleAnswer: 'Sample answer',
        commonMistakes: 'Common mistakes',
        successCheckpoints: 'Success checkpoint',
        practice: 'Practice',
        optional: 'Optional',
        required: 'Required',
        showMore: 'Show more',
        showLess: 'Show less',
        milestone: 'Milestone',
        earned: 'Earned',
        outcomes: 'Outcomes',
        previous: 'Previous',
        next: 'Next',
      }

  // Get active week
  const currentWeek = useMemo(
    () => level.weeks.find(w => w.week === activeWeek) || level.weeks[0],
    [activeWeek, level.weeks],
  )

  // Get active day
  const currentDay = useMemo(
    () => currentWeek?.days[activeDay],
    [currentWeek, activeDay],
  )

  // Get active lesson
  const activeLesson = useMemo(
    () => currentDay?.lessons.find(l => l.id === activeLessonId) || currentDay?.lessons[0],
    [currentDay, activeLessonId],
  )

  // Get phrase objects for active lesson
  const lessonPhrases = useMemo(
    () => {
      if (!activeLesson) return []
      return activeLesson.phraseIds
        .map(id => level.phrases.find(p => p.id === id))
        .filter((p): p is CoursePhrase => p !== undefined)
    },
    [activeLesson, level.phrases],
  )

  // Calculate next/previous lessons
  const getLessonIndex = (weekNum: number, dayIndex: number, lessonId: string) => {
    let index = 0
    for (const week of level.weeks) {
      if (week.week < weekNum) {
        for (const day of week.days) {
          index += day.lessons.length
        }
      } else if (week.week === weekNum) {
        for (let d = 0; d < dayIndex; d++) {
          index += week.days[d].lessons.length
        }
        index += week.days[dayIndex].lessons.findIndex(l => l.id === lessonId)
        break
      }
    }
    return index
  }

  if (!level || !currentWeek || !currentDay || !activeLesson) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="w-full bg-bg-secondary">
      {/* HEADER */}
      <header className="bg-bg-primary border-b border-border-sub sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="px-2.5 py-1 rounded-lg text-xs font-black uppercase"
                  style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}
                >
                  Level {level.level}
                </span>
                <span className="text-sm font-semibold" style={{ color: 'var(--c-3)' }}>
                  {level.subtitle[language]}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black" style={{ color: 'var(--c-1)' }}>
                {level.title[language]}
              </h1>
            </div>

            {/* Mini Stats */}
            <div className="flex gap-4 text-center">
              <div>
                <div className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>
                  {level.duration.weeks}
                </div>
                <div className="text-[11px] font-bold uppercase" style={{ color: 'var(--c-4)' }}>
                  {copy.week}s
                </div>
              </div>
              <div>
                <div className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>
                  {level.unitCount}
                </div>
                <div className="text-[11px] font-bold uppercase" style={{ color: 'var(--c-4)' }}>
                  {copy.lesson}s
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="mt-4 max-w-2xl text-base leading-7" style={{ color: 'var(--c-3)' }}>
            {level.description[language]}
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* WEEK TABS */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>
            {copy.week}s
          </p>
          <div className="flex gap-1 overflow-x-auto pb-2">
            {level.weeks.map(week => (
              <button
                key={week.week}
                type="button"
                onClick={() => {
                  setActiveWeek(week.week)
                  setActiveDay(0)
                  setActiveLessonId(null)
                }}
                className={`px-4 py-2 rounded font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeWeek === week.week
                    ? 'text-accent-text'
                    : 'hover:bg-card'
                }`}
                style={{
                  background: activeWeek === week.week ? 'var(--c-accent)' : 'transparent',
                  color: activeWeek === week.week ? 'var(--c-accent-text)' : 'var(--c-1)',
                }}
              >
                {copy.week} {week.week}
              </button>
            ))}
          </div>
        </div>

        {/* DAY TABS */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>
            {copy.day}s
          </p>
          <div className="flex gap-1 overflow-x-auto pb-2">
            {currentWeek.days.map((day, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveDay(index)
                  setActiveLessonId(null)
                }}
                className="px-3 py-2 rounded text-sm whitespace-nowrap transition-colors font-medium"
                style={{
                  background: activeDay === index ? 'var(--c-accent)' : 'var(--c-card)',
                  color: activeDay === index ? 'var(--c-accent-text)' : 'var(--c-1)',
                }}
              >
                {copy.day} {day.day + 1}
              </button>
            ))}
          </div>
        </div>

        {/* BREADCRUMB & MILESTONES */}
        <div className="flex justify-between items-center">
          <div className="text-sm" style={{ color: 'var(--c-3)' }}>
            <span>{currentWeek.theme[language]}</span>
            <span className="mx-2">•</span>
            <span>{currentDay.focus[language]}</span>
          </div>
          {currentWeek.milestones && currentWeek.milestones.length > 0 && (
            <div className="flex gap-2">
              {currentWeek.milestones.map(milestone => (
                <div
                  key={milestone.badgeId}
                  className="px-2 py-1 rounded text-xs font-semibold flex items-center gap-1"
                  style={{
                    background: 'var(--c-accent-muted)',
                    color: 'var(--c-accent-text)',
                  }}
                >
                  ✓ {milestone.name[language]}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LESSON CARDS GRID */}
        <div>
          <p className="text-xs font-bold uppercase mb-3" style={{ color: 'var(--c-4)' }}>
            {copy.lesson}s
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {currentDay.lessons.map(lesson => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id)
                  setShowAnswer(false)
                  setShowMistakes(false)
                  setShowVocabulary(false)
                }}
                className={`text-left p-4 rounded-lg transition-all ${
                  activeLessonId === lesson.id
                    ? 'ring-2'
                    : 'hover:shadow-lg'
                }`}
                style={{
                  background: activeLessonId === lesson.id ? 'var(--c-accent-muted)' : 'var(--c-card)',
                  color: 'var(--c-1)',
                  ringColor: activeLessonId === lesson.id ? 'var(--c-accent)' : 'transparent',
                }}
              >
                <div className="font-bold text-sm">{lesson.title[language]}</div>
                <div className="text-xs mt-2 opacity-75">{lesson.focus[language]}</div>
              </button>
            ))}
          </div>
        </div>

        {/* LESSON CONTENT */}
        {activeLesson && (
          <div className="mt-8 space-y-6">
            {/* Learning Objective */}
            <section className="p-6 rounded-lg bg-card space-y-3">
              <div>
                <h2 className="text-sm font-bold uppercase" style={{ color: 'var(--c-accent-text)' }}>
                  {copy.learn}
                </h2>
                <h1 className="text-3xl font-black mt-2" style={{ color: 'var(--c-1)' }}>
                  {activeLesson.content.concept[language]}
                </h1>
              </div>
              <p className="text-lg leading-7" style={{ color: 'var(--c-2)' }}>
                {activeLesson.content.whyItMatters[language]}
              </p>
            </section>

            {/* Model Dialogue */}
            {activeLesson.content.modelDialogue && activeLesson.content.modelDialogue.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold" style={{ color: 'var(--c-1)' }}>
                  {copy.modelDialogue}
                </h2>
                <div className="p-5 rounded-lg bg-card space-y-4">
                  {activeLesson.content.modelDialogue.map((line, index) => (
                    <div key={index} className="space-y-2">
                      <div className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>
                        {line.speaker}
                      </div>
                      <div className="text-xl font-semibold">{line.korean}</div>
                      <div style={{ color: 'var(--c-2)' }}>{line.translation[language]}</div>
                      {line.note && (
                        <div className="text-sm italic" style={{ color: 'var(--c-3)' }}>
                          {line.note[language]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Patterns */}
            {activeLesson.content.pattern && activeLesson.content.pattern.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold" style={{ color: 'var(--c-1)' }}>
                  {copy.pattern}
                </h2>
                <div className="grid gap-4">
                  {activeLesson.content.pattern.map(pattern => (
                    <div key={pattern.name.en} className="p-5 rounded-lg bg-card space-y-3">
                      <div className="font-bold text-lg">{pattern.name[language]}</div>
                      <div className="font-mono text-sm p-3 rounded bg-bg-primary" style={{ color: 'var(--c-accent-text)' }}>
                        {pattern.structure}
                      </div>
                      <p style={{ color: 'var(--c-2)' }}>{pattern.explanation[language]}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Vocabulary Groups */}
            {activeLesson.content.vocabularyGroups && activeLesson.content.vocabularyGroups.length > 0 && (
              <section className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowVocabulary(!showVocabulary)}
                  className="font-bold text-lg flex items-center gap-2 hover:opacity-75 w-full"
                  style={{ color: 'var(--c-1)' }}
                >
                  {copy.vocabulary}
                  <span className="text-xs" style={{ color: 'var(--c-3)' }}>
                    {showVocabulary ? copy.showLess : copy.showMore}
                  </span>
                </button>
                {showVocabulary && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeLesson.content.vocabularyGroups.map(group => (
                      <div key={group.title.en} className="p-4 rounded-lg bg-card">
                        <div className="font-bold mb-3">{group.title[language]}</div>
                        <ul className="space-y-2 text-sm">
                          {group.items.map(item => (
                            <li key={item.id} className="flex justify-between gap-2">
                              <span className="font-medium">{item.korean}</span>
                              <span style={{ color: 'var(--c-2)' }}>{item.meaning[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Common Mistakes */}
            {activeLesson.content.commonMistakes && activeLesson.content.commonMistakes.length > 0 && (
              <section className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowMistakes(!showMistakes)}
                  className="font-bold text-lg flex items-center gap-2 hover:opacity-75 w-full"
                  style={{ color: 'var(--c-1)' }}
                >
                  {copy.commonMistakes}
                  <span className="text-xs" style={{ color: 'var(--c-3)' }}>
                    {showMistakes ? copy.showLess : copy.showMore}
                  </span>
                </button>
                {showMistakes && (
                  <div className="space-y-3">
                    {activeLesson.content.commonMistakes.map((mistake, index) => (
                      <div key={index} className="p-4 rounded-lg bg-card space-y-2">
                        <div className="text-red-600 font-semibold">✗ {mistake.mistake[language]}</div>
                        {mistake.whyItHappens && (
                          <p className="text-sm" style={{ color: 'var(--c-3)' }}>
                            {mistake.whyItHappens[language]}
                          </p>
                        )}
                        <div className="text-green-600 font-semibold">✓ {mistake.solution[language]}</div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Guided Practice */}
            {activeLesson.content.guidedPractice && activeLesson.content.guidedPractice.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold" style={{ color: 'var(--c-1)' }}>
                  {copy.guidedPractice}
                </h2>
                {activeLesson.content.guidedPractice.map((practice, index) => (
                  <div key={index} className="p-5 rounded-lg bg-card space-y-3">
                    <p className="font-semibold text-lg">{practice.prompt[language]}</p>
                    <button
                      type="button"
                      onClick={() => setShowAnswer(!showAnswer)}
                      className="px-4 py-2 rounded text-sm font-semibold transition-opacity hover:opacity-90"
                      style={{
                        background: 'var(--c-accent)',
                        color: 'var(--c-accent-text)',
                      }}
                    >
                      {showAnswer ? copy.showLess : copy.sampleAnswer}
                    </button>
                    {showAnswer && (
                      <div
                        className="p-4 rounded bg-bg-primary text-base leading-7"
                        style={{ color: 'var(--c-2)' }}
                      >
                        {practice.sampleAnswer[language]}
                      </div>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* Success Checkpoints */}
            {activeLesson.content.successCheckpoints && activeLesson.content.successCheckpoints.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold" style={{ color: 'var(--c-1)' }}>
                  {copy.successCheckpoints}
                </h2>
                <ul className="space-y-3">
                  {activeLesson.content.successCheckpoints.map(checkpoint => (
                    <li key={checkpoint.criterion.en} className="flex gap-3 p-3 rounded-lg bg-card">
                      <input
                        type="checkbox"
                        className="mt-1 cursor-pointer"
                        aria-label={checkpoint.criterion[language]}
                      />
                      <div className="flex-1">
                        <div className="font-semibold">{checkpoint.criterion[language]}</div>
                        <div className="text-sm mt-1" style={{ color: 'var(--c-3)' }}>
                          {checkpoint.howToVerify[language]}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Practice Links */}
            {activeLesson.practice && activeLesson.practice.length > 0 && (
              <section className="space-y-3 pt-4 border-t border-border-sub">
                <h2 className="text-lg font-bold" style={{ color: 'var(--c-1)' }}>
                  {copy.practice}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeLesson.practice.map(tool => (
                    <Link
                      key={tool.tool}
                      to={localePath(language as any, `/${tool.tool}`)}
                      className="p-4 rounded-lg bg-card hover:shadow-lg transition-shadow"
                    >
                      <div className="font-bold capitalize">{tool.tool}</div>
                      <div style={{ color: 'var(--c-3)' }}>{tool.purpose[language]}</div>
                      {tool.optional && (
                        <div className="text-xs mt-2" style={{ color: 'var(--c-4)' }}>
                          ({copy.optional})
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-6 border-t border-border-sub">
              <button className="flex items-center gap-2 px-4 py-2 rounded font-semibold hover:opacity-75 transition-opacity">
                ← {copy.previous}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded font-semibold hover:opacity-75 transition-opacity">
                {copy.next} →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
