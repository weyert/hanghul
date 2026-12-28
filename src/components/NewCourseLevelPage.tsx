import { Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { SpeakButton } from './SpeakButton'
import { useLanguage } from '../contexts/LanguageContext'
import type { CourseDay, CourseLesson, CourseLevel, CoursePhrase, CourseWeek } from '../data/courseTypes'
import { localePath } from '../utils/localizedRoutes'

interface NewCourseLevelPageProps {
  level: CourseLevel
}

interface LessonPosition {
  lesson: CourseLesson
  week: CourseWeek
  day: CourseDay
  dayIndex: number
  lessonIndex: number
  globalIndex: number
}

function extractHangulTokens(value: string) {
  const matches = value.match(/[\u3131-\u318e\uac00-\ud7af]+/g) || []
  return Array.from(new Set(matches)).slice(0, 8)
}

function localizedValue(value: string | Record<'en' | 'nl', string>, language: 'en' | 'nl') {
  return typeof value === 'string' ? value : value[language]
}

function getLessonFocus(lesson: CourseLesson, phrases: CoursePhrase[]) {
  const dialogueLine = lesson.content.modelDialogue?.find(line => line.korean.trim().length > 0)
  if (dialogueLine) return dialogueLine.korean

  if (phrases.length > 0) {
    return phrases.map(phrase => phrase.korean).slice(0, 6).join('  ')
  }

  const vocabularyItems = lesson.content.vocabularyGroups?.flatMap(group => group.items) || []
  if (vocabularyItems.length > 0) {
    return vocabularyItems.map(item => item.korean).slice(0, 6).join('  ')
  }

  for (const pattern of lesson.content.pattern || []) {
    const exampleTokens = pattern.examples?.flatMap(example => extractHangulTokens(example.korean)) || []
    const structureTokens = extractHangulTokens(localizedValue(pattern.structure, 'en'))
    const tokens = [...exampleTokens, ...structureTokens]
    if (tokens.length > 0) return tokens.slice(0, 8).join('  ')
  }

  for (const practice of lesson.content.guidedPractice || []) {
    const tokens = [
      ...extractHangulTokens(practice.prompt.en),
      ...extractHangulTokens(practice.prompt.nl),
      ...extractHangulTokens(practice.sampleAnswer.en),
      ...extractHangulTokens(practice.sampleAnswer.nl),
    ]
    if (tokens.length > 0) return Array.from(new Set(tokens)).slice(0, 8).join('  ')
  }

  for (const checkpoint of lesson.content.successCheckpoints || []) {
    const tokens = [
      ...extractHangulTokens(checkpoint.criterion.en),
      ...extractHangulTokens(checkpoint.criterion.nl),
      ...extractHangulTokens(checkpoint.howToVerify.en),
      ...extractHangulTokens(checkpoint.howToVerify.nl),
    ]
    if (tokens.length > 0) return Array.from(new Set(tokens)).slice(0, 8).join('  ')
  }

  return '한글'
}

function getPracticeRoute(tool: CourseLesson['practice'][number]['tool']) {
  if (tool === 'contrast-drills') return '/quiz'
  return `/${tool}`
}

export function NewCourseLevelPage({ level }: NewCourseLevelPageProps) {
  const { language } = useLanguage()
  const [activeWeek, setActiveWeek] = useState(1)
  const [activeDay, setActiveDay] = useState(0)
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)

  const copy = language === 'nl'
    ? {
        week: 'Week',
        day: 'Dag',
        lesson: 'Les',
        mission: 'Missie',
        today: 'Vandaag',
        courseMap: 'Cursusoverzicht',
        weekPlan: 'Weekplan',
        weekLessons: 'Lessen deze week',
        lessonProgress: 'Les',
        learn: 'Leer',
        modelDialogue: 'Modeldialoog',
        listenRead: 'Luister en lees',
        pattern: 'Patroon',
        vocabulary: 'Woordenschat',
        guidedPractice: 'Begeleide oefening',
        sampleAnswer: 'Voorbeeldantwoord',
        commonMistakes: 'Veelvoorkomende fouten',
        successCheckpoints: 'Succescriteria',
        practice: 'Oefening',
        optional: 'Optioneel',
        showMore: 'Meer tonen',
        showLess: 'Minder tonen',
        milestone: 'Mijlpaal',
        previous: 'Vorige',
        next: 'Volgende',
        progress: 'Voortgang',
        focusLine: 'Koreaans focuspunt',
        objectives: 'Doelen',
        keyPhrases: 'Kernzinnen',
        sayIt: 'Uitspraak',
        whenUse: 'Wanneer gebruiken',
        primaryAction: 'Probeer de oefening',
        reviewLesson: 'Bekijk de les',
        complete: 'voltooid',
        lessonCount: 'lessen',
      }
    : {
        week: 'Week',
        day: 'Day',
        lesson: 'Lesson',
        mission: 'Mission',
        today: 'Today',
        courseMap: 'Course map',
        weekPlan: 'Week plan',
        weekLessons: 'This week\'s lessons',
        lessonProgress: 'Lesson',
        learn: 'Learn',
        modelDialogue: 'Model dialogue',
        listenRead: 'Listen and read',
        pattern: 'Pattern',
        vocabulary: 'Vocabulary',
        guidedPractice: 'Guided practice',
        sampleAnswer: 'Sample answer',
        commonMistakes: 'Common mistakes',
        successCheckpoints: 'Success criteria',
        practice: 'Practice',
        optional: 'Optional',
        showMore: 'Show more',
        showLess: 'Show less',
        milestone: 'Milestone',
        previous: 'Previous',
        next: 'Next',
        progress: 'Progress',
        focusLine: 'Korean focus',
        objectives: 'Objectives',
        keyPhrases: 'Key phrases',
        sayIt: 'Say it',
        whenUse: 'When to use it',
        primaryAction: 'Try the exercise',
        reviewLesson: 'Review the lesson',
        complete: 'complete',
        lessonCount: 'lessons',
      }

  const lessonPositions = useMemo<LessonPosition[]>(() => {
    const positions: LessonPosition[] = []

    level.weeks.forEach(week => {
      week.days.forEach((day, dayIndex) => {
        day.lessons.forEach((lesson, lessonIndex) => {
          positions.push({
            lesson,
            week,
            day,
            dayIndex,
            lessonIndex,
            globalIndex: positions.length,
          })
        })
      })
    })

    return positions
  }, [level.weeks])

  const currentWeek = useMemo(
    () => level.weeks.find(w => w.week === activeWeek) || level.weeks[0],
    [activeWeek, level.weeks],
  )

  const currentDay = useMemo(
    () => currentWeek?.days[activeDay] || currentWeek?.days[0],
    [activeDay, currentWeek],
  )

  const activeLesson = useMemo(
    () => currentDay?.lessons.find(l => l.id === activeLessonId) || currentDay?.lessons[0],
    [activeLessonId, currentDay],
  )

  const activePosition = useMemo(
    () => lessonPositions.find(position => position.lesson.id === activeLesson?.id) || lessonPositions[0],
    [activeLesson?.id, lessonPositions],
  )

  const lessonPhrases = useMemo(() => {
    if (!activeLesson) return []

    return activeLesson.phraseIds
      .map(id => level.phrases.find(p => p.id === id))
      .filter((phrase): phrase is CoursePhrase => phrase !== undefined)
      .slice(0, 6)
  }, [activeLesson, level.phrases])

  if (!level || !currentWeek || !currentDay || !activeLesson || !activePosition) {
    return <div className="px-4 py-12 text-center">Loading...</div>
  }

  const progressPercent = Math.round(((activePosition.globalIndex + 1) / lessonPositions.length) * 100)
  const focusText = getLessonFocus(activeLesson, lessonPhrases)
  const previousPosition = lessonPositions[activePosition.globalIndex - 1]
  const nextPosition = lessonPositions[activePosition.globalIndex + 1]
  const hasGuidedPractice = activeLesson.content.guidedPractice && activeLesson.content.guidedPractice.length > 0
  const modelSectionLabel = activeLesson.id.startsWith('hangul-') ? copy.listenRead : copy.modelDialogue

  const selectPosition = (position: LessonPosition) => {
    setActiveWeek(position.week.week)
    setActiveDay(position.dayIndex)
    setActiveLessonId(position.lesson.id)
    setShowAnswer(false)
  }

  return (
    <main className="course-cockpit">
      <section className="course-shell">
        <aside className="course-rail" aria-label={copy.courseMap}>
          <div className="course-rail-header">
            <span className="course-level-pill">Level {level.level}</span>
            <h2>{level.title[language]}</h2>
            <p>{level.subtitle[language]}</p>
          </div>

          <div className="course-progress-card">
            <div className="course-progress-meta">
              <span>{copy.progress}</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="course-progress-track" aria-hidden="true">
              <span style={{ width: `${progressPercent}%` }} />
            </div>
            <p>
              {activePosition.globalIndex + 1} / {lessonPositions.length} {copy.lessonCount}
            </p>
            {currentWeek.milestones && currentWeek.milestones.length > 0 && (
              <div className="course-progress-milestones">
                <span>{copy.milestone}</span>
                {currentWeek.milestones.map(milestone => (
                  <span key={milestone.badgeId || milestone.name.en}>
                    {milestone.name[language]}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="course-week-lessons">
            <p>{copy.weekLessons}</p>
            <div className="course-week-lesson-list" aria-label={`${copy.week} ${currentWeek.week}`}>
              {currentWeek.days.map((day, dayIndex) => day.lessons.map((lesson, lessonIndex) => {
                const isActive = dayIndex === activeDay && lesson.id === activeLesson.id
                return (
                  <button
                    key={`${currentWeek.week}-${day.day}-${lesson.id}`}
                    type="button"
                    onClick={() => {
                      setActiveDay(dayIndex)
                      setActiveLessonId(lesson.id)
                      setShowAnswer(false)
                    }}
                    className={isActive ? 'is-active' : ''}
                  >
                    <span>
                      <small>{copy.day} {day.day}</small>
                      <strong>{copy.lessonProgress} {lessonIndex + 1}</strong>
                    </span>
                    <span>
                      <strong>{lesson.title[language]}</strong>
                      <small>{lesson.focus[language]}</small>
                    </span>
                  </button>
                )
              }))}
            </div>
          </div>

          <div className="course-week-list" aria-label={copy.weekPlan}>
            {level.weeks.map(week => (
              <button
                key={week.week}
                type="button"
                onClick={() => {
                  setActiveWeek(week.week)
                  setActiveDay(0)
                  setActiveLessonId(null)
                  setShowAnswer(false)
                }}
                className={activeWeek === week.week ? 'is-active' : ''}
              >
                <span>
                  <strong>{copy.week} {week.week}</strong>
                  <small>{week.days.length} {week.days.length === 1 ? copy.lesson : copy.lessonCount}</small>
                </span>
                <small>{week.theme[language]}</small>
              </button>
            ))}
          </div>
        </aside>

        <div className="course-main">
          <section className="course-hero" aria-labelledby="course-lesson-title">
            <div className="course-hero-copy">
              <div className="course-path-label">
                {copy.week} {currentWeek.week} / {copy.day} {currentDay.day} / {copy.lesson} {activePosition.lessonIndex + 1}
              </div>
              <div className="course-hero-progress" aria-label={`${copy.progress}: ${progressPercent}% ${copy.complete}`}>
                <span><i style={{ width: `${progressPercent}%` }} /></span>
                <strong>{progressPercent}% {copy.complete}</strong>
              </div>
              <h1 id="course-lesson-title">{activeLesson.content.concept[language]}</h1>
              <p>{activeLesson.content.whyItMatters[language]}</p>
              <div className="course-hero-actions">
                <a href={hasGuidedPractice ? '#guided-practice' : '#lesson-body'} className="course-primary-action">
                  {hasGuidedPractice ? copy.primaryAction : copy.reviewLesson}
                </a>
                {activeLesson.content.modelDialogue?.[0] && (
                  <SpeakButton
                    text={activeLesson.content.modelDialogue[0].korean}
                    size="lg"
                    className="course-speak-button"
                  />
                )}
              </div>
            </div>

            <div
              className={`course-focus-card ${lessonPhrases.length > 0 ? 'has-phrase-pills' : 'is-sparse'}`}
              aria-label={copy.focusLine}
            >
              <span>{copy.focusLine}</span>
              <strong className="korean-text">{focusText}</strong>
              {lessonPhrases.length > 0 && (
                <div className="course-phrase-pills">
                  {lessonPhrases.map(phrase => (
                    <span key={phrase.id} className="korean-text">{phrase.korean}</span>
                  ))}
                </div>
              )}
            </div>
          </section>

          <div className="course-mobile-map" aria-label={copy.courseMap}>
            <p>{copy.weekLessons}</p>
            <div className="course-mobile-lessons">
              {currentWeek.days.map((day, dayIndex) => day.lessons.map((lesson, lessonIndex) => {
                const isActive = dayIndex === activeDay && lesson.id === activeLesson.id
                return (
                  <button
                    key={`mobile-${currentWeek.week}-${day.day}-${lesson.id}`}
                    type="button"
                    onClick={() => {
                      setActiveDay(dayIndex)
                      setActiveLessonId(lesson.id)
                      setShowAnswer(false)
                    }}
                    className={isActive ? 'is-active' : ''}
                  >
                    {copy.day} {day.day} / {copy.lesson} {lessonIndex + 1}: {lesson.title[language]}
                  </button>
                )
              }))}
            </div>
          </div>

          <div id="lesson-body" className="course-stage-list">
              <section className="course-stage course-stage-learn">
                <div className="course-stage-label">{copy.learn}</div>
                <h2>{activeLesson.title[language]}</h2>
                <p>{activeLesson.focus[language]}</p>
                <p>{activeLesson.outcome[language]}</p>
                {activeLesson.content.conceptExplanation && (
                  <p className="course-concept-note">{activeLesson.content.conceptExplanation[language]}</p>
                )}
                {activeLesson.content.learningObjectives.length > 0 && (
                  <div className="course-objectives">
                    <strong>{copy.objectives}</strong>
                    <ul>
                      {activeLesson.content.learningObjectives.map(objective => (
                        <li key={objective.en}>{objective[language]}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {lessonPhrases.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.keyPhrases}</div>
                  <div className="course-phrase-deck">
                    {lessonPhrases.map(phrase => (
                      <article key={phrase.id}>
                        <div className="course-phrase-head">
                          <div>
                            <strong className="korean-text">{phrase.korean}</strong>
                            {phrase.romanized && (
                              <small>{copy.sayIt}: {phrase.romanized}</small>
                            )}
                          </div>
                          <SpeakButton text={phrase.korean} size="md" className="course-inline-speak" />
                        </div>
                        <p>{phrase.meaning[language]}</p>
                        {phrase.context && <small>{copy.whenUse}: {phrase.context[language]}</small>}
                        {phrase.registerNote && <small>{phrase.registerNote[language]}</small>}
                        {phrase.example?.[0] && (
                          <div className="course-phrase-example">
                            <span className="korean-text">{phrase.example[0].korean}</span>
                            <small>{phrase.example[0].translation[language]}</small>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeLesson.content.modelDialogue && activeLesson.content.modelDialogue.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{modelSectionLabel}</div>
                  <div className="course-dialogue">
                    {activeLesson.content.modelDialogue.map((line, index) => (
                      <article key={`${line.speaker}-${index}`}>
                        <div>
                          <span>{line.speaker}</span>
                          <strong className="korean-text">{line.korean}</strong>
                          <SpeakButton text={line.korean} size="md" className="course-inline-speak" />
                        </div>
                        <p>{line.translation[language]}</p>
                        {line.note && <small>{line.note[language]}</small>}
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeLesson.content.pattern && activeLesson.content.pattern.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.pattern}</div>
                  <div className="course-pattern-grid">
                    {activeLesson.content.pattern.map(pattern => (
                      <article key={pattern.name.en}>
                        <h3>{pattern.name[language]}</h3>
                        <code>{localizedValue(pattern.structure, language)}</code>
                        <p>{pattern.explanation[language]}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeLesson.content.vocabularyGroups && activeLesson.content.vocabularyGroups.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.vocabulary}</div>
                  <div className="course-vocabulary-grid">
                    {activeLesson.content.vocabularyGroups.map(group => (
                      <article key={group.title.en}>
                        <h3>{group.title[language]}</h3>
                        {group.description && <p>{group.description[language]}</p>}
                        <ul>
                          {group.items.map(item => (
                            <li key={item.id}>
                              <span>
                                <strong className="korean-text">{item.korean}</strong>
                                {item.romanized && <small>{item.romanized}</small>}
                              </span>
                              <span>
                                {item.meaning[language]}
                                {item.context && <small>{item.context[language]}</small>}
                              </span>
                              <SpeakButton text={item.korean} size="sm" className="course-inline-speak" />
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeLesson.content.commonMistakes && activeLesson.content.commonMistakes.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.commonMistakes}</div>
                  <div className="course-mistake-list">
                    {activeLesson.content.commonMistakes.map((mistake, index) => (
                      <article key={`${mistake.mistake.en}-${index}`}>
                        <div>
                          <span aria-hidden="true">!</span>
                          <strong>{mistake.mistake[language]}</strong>
                        </div>
                        {mistake.whyItHappens && <p>{mistake.whyItHappens[language]}</p>}
                        <p>{mistake.solution[language]}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {activeLesson.content.guidedPractice && activeLesson.content.guidedPractice.length > 0 && (
                <section id="guided-practice" className="course-stage course-practice-stage">
                  <div className="course-stage-label">{copy.guidedPractice}</div>
                  {activeLesson.content.guidedPractice.map((practice, index) => (
                    <article key={`${practice.prompt.en}-${index}`}>
                      <p>{practice.prompt[language]}</p>
                      {practice.tips && <small>{practice.tips[language]}</small>}
                      <button
                        type="button"
                        onClick={() => setShowAnswer(!showAnswer)}
                        className="course-primary-action"
                      >
                        {showAnswer ? copy.showLess : copy.sampleAnswer}
                      </button>
                      {showAnswer && (
                        <div className="course-answer-panel">
                          {practice.sampleAnswer[language]}
                        </div>
                      )}
                    </article>
                  ))}
                </section>
              )}

              {activeLesson.content.successCheckpoints && activeLesson.content.successCheckpoints.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.successCheckpoints}</div>
                  <ul className="course-checklist">
                    {activeLesson.content.successCheckpoints.map(checkpoint => (
                      <li key={checkpoint.criterion.en}>
                        <label>
                          <input type="checkbox" aria-label={checkpoint.criterion[language]} />
                          <span>
                            <strong>{checkpoint.criterion[language]}</strong>
                            <small>{checkpoint.howToVerify[language]}</small>
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {activeLesson.practice && activeLesson.practice.length > 0 && (
                <section className="course-stage">
                  <div className="course-stage-label">{copy.practice}</div>
                  <div className="course-tool-grid">
                    {activeLesson.practice.map(tool => (
                      <Link
                        key={tool.tool}
                        to={localePath(language, getPracticeRoute(tool.tool))}
                      >
                        <strong>{tool.tool.replace('-', ' ')}</strong>
                        <span>{tool.purpose[language]}</span>
                        {tool.optional && <small>{copy.optional}</small>}
                      </Link>
                    ))}
                  </div>
                </section>
              )}
          </div>

          <nav className="course-bottom-nav" aria-label="Lesson navigation">
            <button
              type="button"
              onClick={() => previousPosition && selectPosition(previousPosition)}
              disabled={!previousPosition}
            >
              {copy.previous}
            </button>
            <button
              type="button"
              onClick={() => nextPosition && selectPosition(nextPosition)}
              disabled={!nextPosition}
            >
              {copy.next}
            </button>
          </nav>
        </div>
      </section>
    </main>
  )
}
