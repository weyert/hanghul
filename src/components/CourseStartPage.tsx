import { Link } from '@tanstack/react-router'
import { useLanguage } from '../contexts/LanguageContext'
import { hangulLessonDays } from '../data/hangulLessonPlan'
import { koreanCourseLevels } from '../data/koreanCourseLevels'
import { localePath } from '../utils/localizedRoutes'

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="7" x2="12" y2="7" />
      <polyline points="8,3 12,7 8,11" />
    </svg>
  )
}

export function CourseStartPage() {
  const { language } = useLanguage()
  const copy = language === 'nl'
    ? {
        eyebrow: 'Gestructureerde cursus',
        title: 'Leer Koreaans in vier duidelijke levels',
        intro: 'Begin met Hangul, ga daarna door naar survivalzinnen, basisgesprekken en zekerder spreken. Elk level heeft een eigen startpunt en houdt je in de les voordat je naar losse tools gaat.',
        start: 'Start',
        continue: 'Ga naar level',
        level0Title: 'Level 0: Hangul alfabet',
        level0Subtitle: '7 dagen om Koreaanse letters en blokken te lezen.',
        level0Outcome: 'Je leert klinkers, medeklinkers, lettergreepblokken, romanisering afbouwen en batchim herkennen.',
        days: 'dagen',
        units: 'modules',
        words: 'richtwoorden',
        flowTitle: 'Hoe de flow werkt',
        flow: [
          'Volg eerst de lesstappen op de levelpagina.',
          'Luister naar de voorbeeldzinnen en herhaal hardop.',
          'Maak de kleine oefening in dezelfde context.',
          'Gebruik losse tools pas daarna als extra oefening.',
        ],
      }
    : {
        eyebrow: 'Structured course',
        title: 'Learn Korean in four clear levels',
        intro: 'Start with Hangul, then move into survival phrases, basic conversation, and more confident speaking. Each level has its own starting point and keeps you inside the lesson before sending you to standalone tools.',
        start: 'Start',
        continue: 'Go to level',
        level0Title: 'Level 0: Hangul alphabet',
        level0Subtitle: '7 days to read Korean letters and syllable blocks.',
        level0Outcome: 'Learn vowels, consonants, syllable blocks, romanization fade, and batchim recognition.',
        days: 'days',
        units: 'units',
        words: 'target words',
        flowTitle: 'How the flow works',
        flow: [
          'Follow the lesson steps on the level page first.',
          'Listen to the model phrases and repeat aloud.',
          'Complete the small practice task in the same context.',
          'Use standalone tools only afterward as extra practice.',
        ],
      }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="space-y-4">
        <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--c-accent-text)' }}>{copy.eyebrow}</p>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-end">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight" style={{ color: 'var(--c-1)' }}>{copy.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-7" style={{ color: 'var(--c-3)' }}>{copy.intro}</p>
          </div>
          <div className="rounded-2xl p-5 space-y-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
            <h2 className="text-sm font-black" style={{ color: 'var(--c-1)' }}>{copy.flowTitle}</h2>
            <ol className="space-y-2">
              {copy.flow.map((item, index) => (
                <li key={item} className="grid grid-cols-[24px_1fr] gap-2 text-sm leading-6" style={{ color: 'var(--c-3)' }}>
                  <span className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black" style={{ background: 'var(--c-ghost-bg)', color: 'var(--c-2)' }}>{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to={localePath(language, '/learn')}
          className="glass-card glass-card-hover rounded-2xl p-6 block"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase" style={{ color: 'var(--c-accent-text)' }}>Level 0</p>
              <h2 className="mt-1 text-2xl font-black" style={{ color: 'var(--c-1)' }}>{copy.level0Title}</h2>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--c-3)' }}>{copy.level0Subtitle}</p>
            </div>
            <span className="text-4xl korean-serif font-black" style={{ color: 'var(--c-hero-char)' }}>한</span>
          </div>
          <p className="mt-5 text-sm leading-6" style={{ color: 'var(--c-2)' }}>{copy.level0Outcome}</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
              <p className="text-xl font-black" style={{ color: 'var(--c-1)' }}>7</p>
              <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.days}</p>
            </div>
            <div className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
              <p className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{hangulLessonDays.length}</p>
              <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.units}</p>
            </div>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-black" style={{ color: 'var(--c-accent-text)' }}>
            {copy.continue} 0 <ArrowRight />
          </div>
        </Link>

        {koreanCourseLevels.map((level) => (
          <Link
            key={level.id}
            to={localePath(language, `/${level.id}`)}
            className="glass-card glass-card-hover rounded-2xl p-6 block"
          >
            <p className="text-xs font-black uppercase" style={{ color: 'var(--c-accent-text)' }}>Level {level.level}</p>
            <h2 className="mt-1 text-2xl font-black" style={{ color: 'var(--c-1)' }}>{level.title[language]}</h2>
            <p className="mt-2 text-sm leading-6" style={{ color: 'var(--c-3)' }}>{level.subtitle[language]}</p>
            <p className="mt-5 text-sm leading-6" style={{ color: 'var(--c-2)' }}>{level.outcome[language]}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{level.days}</p>
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.days}</p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{level.units}</p>
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.units}</p>
              </div>
              <div className="rounded-xl p-3" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                <p className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{level.targetWords}</p>
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-4)' }}>{copy.words}</p>
              </div>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-black" style={{ color: 'var(--c-accent-text)' }}>
              {copy.continue} {level.level} <ArrowRight />
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}
