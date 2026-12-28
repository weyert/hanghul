import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { useBooleanFlagValue } from '@openfeature/react-sdk'
import { FLAGS } from '../flags'
import { allCharacters, consonants, vowels } from '../data/hangul'
import type { HangulCharacter } from '../data/hangul'
import { SpeakButton } from '../components/SpeakButton'
import { PageArtwork } from '../components/PageArtwork'
import { useLanguage } from '../contexts/LanguageContext'
import { createSeoHead } from '../seo'
import type { PracticeSkill, SkillStats } from '../hooks/useSpacedRepetition'
import { localePath } from '../utils/localizedRoutes'

export const Route = createFileRoute('/progress')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/progress', params: { locale: 'en' }, statusCode: 301 })
  },
  component: ProgressPage,
  head: () => createSeoHead({
    title: 'Hangul Progress',
    description: 'Track your Hangul quiz progress and see which Korean letters are mastered, learning, or still new while learning Korean.',
    path: '/progress',
    keywords: [
      'learning Korean',
      'Korean language learning',
      'how to learn Korean',
      'learn Korean online',
    ],
  }),
})

interface CardStats { correct: number; incorrect: number }
type Mastery = 'mastered' | 'learning' | 'struggling' | 'new'

const SKILLS: PracticeSkill[] = ['mnemonic', 'recognition', 'listening', 'blockReading']

function isCardStats(value: unknown): value is CardStats {
  return Boolean(
    value
      && typeof value === 'object'
      && typeof (value as CardStats).correct === 'number'
      && typeof (value as CardStats).incorrect === 'number',
  )
}

function normalizeProgressStats(raw: unknown): Record<string, SkillStats> {
  if (!raw || typeof raw !== 'object') return {}
  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>).map(([id, value]) => {
      if (isCardStats(value)) return [id, { recognition: value }]
      if (value && typeof value === 'object') return [id, value as SkillStats]
      return [id, {}]
    }),
  )
}

function combineStats(stats: SkillStats | undefined): CardStats | undefined {
  if (!stats) return undefined
  const values = Object.values(stats).filter(isCardStats)
  if (values.length === 0) return undefined
  return values.reduce<CardStats>(
    (sum, stat) => ({ correct: sum.correct + stat.correct, incorrect: sum.incorrect + stat.incorrect }),
    { correct: 0, incorrect: 0 },
  )
}

function getMastery(stats: CardStats | undefined): Mastery {
  if (!stats) return 'new'
  const total = stats.correct + stats.incorrect
  if (total < 3) return 'new'
  const acc = stats.correct / total
  if (acc >= 0.8 && total >= 5) return 'mastered'
  if (acc >= 0.5) return 'learning'
  return 'struggling'
}

const MASTERY_CONFIG: Record<Mastery, { label: { en: string; nl: string }; color: string; bg: string; border: string }> = {
  mastered:   { label: { en: 'Mastered', nl: 'Beheerst' }, color: '#6ee7b7', bg: 'rgba(16,185,129,0.12)',  border: 'rgba(16,185,129,0.3)' },
  learning:   { label: { en: 'Learning', nl: 'Aan het leren' }, color: '#a78bfa', bg: 'rgba(139,92,246,0.12)',  border: 'rgba(139,92,246,0.3)' },
  struggling: { label: { en: 'Struggling', nl: 'Moeilijk' }, color: '#f87171', bg: 'rgba(239,68,68,0.1)',    border: 'rgba(239,68,68,0.25)' },
  new:        { label: { en: 'Not yet seen', nl: 'Nog niet gezien' }, color: 'var(--c-4)', bg: 'var(--c-surface)', border: 'var(--c-border-card)' },
}

function CharBadge({ char, stats, language }: { char: HangulCharacter; stats: SkillStats | undefined; language: 'en' | 'nl' }) {
  const combined = combineStats(stats)
  const mastery = getMastery(combined)
  const cfg = MASTERY_CONFIG[mastery]
  const total = combined ? combined.correct + combined.incorrect : 0
  const acc = total > 0 ? Math.round((combined!.correct / total) * 100) : null
  const skillLabels: Record<PracticeSkill, string> = {
    mnemonic: language === 'nl' ? 'brug' : 'bridge',
    recognition: language === 'nl' ? 'vorm' : 'shape',
    listening: language === 'nl' ? 'luister' : 'listen',
    blockReading: language === 'nl' ? 'blok' : 'block',
    vocabulary: language === 'nl' ? 'woord' : 'word',
  }

  return (
    <div
      className="flex flex-col items-center gap-1 p-2 rounded-xl"
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
      title={`${char.name}: ${cfg.label[language]}${acc !== null ? ` (${acc}% ${language === 'nl' ? 'goed' : 'correct'}, ${total} ${language === 'nl' ? 'pogingen' : 'attempts'})` : ''}`}
    >
      <span className="text-xl korean-text font-black" style={{ color: cfg.color }}>{char.char}</span>
      <span className="text-xs font-bold" style={{ color: cfg.color, opacity: 0.7 }}>{char.romanization}</span>
      {total > 0 && (
        <span className="text-xs" style={{ color: cfg.color, opacity: 0.55 }}>{acc}%</span>
      )}
      <div className="grid grid-cols-4 gap-0.5 w-full" aria-label={language === 'nl' ? 'Vaardigheden' : 'Skills'}>
        {SKILLS.map((skill) => {
          const skillStats = stats?.[skill]
          const skillMastery = getMastery(skillStats)
          const skillCfg = MASTERY_CONFIG[skillMastery]
          return (
            <span
              key={skill}
              className="h-1.5 rounded-full"
              title={`${skillLabels[skill]}: ${skillCfg.label[language]}`}
              style={{ background: skillCfg.color, opacity: skillStats ? 0.9 : 0.25 }}
            />
          )
        })}
      </div>
      <div onClick={(e) => e.stopPropagation()}>
        <SpeakButton text={char.char} size="sm" />
      </div>
    </div>
  )
}

function StatPill({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="glass-card rounded-xl px-4 py-3 text-center">
      <div className="text-2xl font-black" style={{ color }}>{value}</div>
      <div className="text-xs font-semibold mt-0.5" style={{ color: 'var(--c-3)' }}>{label}</div>
    </div>
  )
}

function PracticeRecommendation({
  statsMap,
  language,
}: {
  statsMap: Record<string, SkillStats>
  language: 'en' | 'nl'
}) {
  const struggling = allCharacters.filter((char) => getMastery(combineStats(statsMap[char.id])) === 'struggling')
  const newChars = allCharacters.filter((char) => getMastery(combineStats(statsMap[char.id])) === 'new')
  const weakMnemonic = allCharacters.find((char) => {
    const stats = statsMap[char.id]?.mnemonic
    return stats && getMastery(stats) === 'struggling'
  })
  const weakListening = allCharacters.find((char) => {
    const stats = statsMap[char.id]?.listening
    return stats && getMastery(stats) === 'struggling'
  })

  const recommendation = weakMnemonic
    ? {
        title: language === 'nl' ? 'Oefen ezelsbruggetjes' : 'Practice memory bridges',
        body: language === 'nl'
          ? `Je geheugenbrug voor ${weakMnemonic.char} is nog zwak. Start met de ezelsbruggetjes-quiz.`
          : `Your memory bridge for ${weakMnemonic.char} is still weak. Start with the Memory Bridges quiz.`,
        chars: [weakMnemonic],
      }
    : struggling.length > 0
    ? {
        title: language === 'nl' ? 'Pak je moeilijke tekens aan' : 'Tackle your hard characters',
        body: language === 'nl'
          ? `Deze tekens verdienen nu aandacht: ${struggling.slice(0, 5).map((char) => char.char).join(' ')}.`
          : `These characters need attention now: ${struggling.slice(0, 5).map((char) => char.char).join(' ')}.`,
        chars: struggling.slice(0, 5),
      }
    : weakListening
    ? {
        title: language === 'nl' ? 'Train je oor' : 'Train your ear',
        body: language === 'nl'
          ? `${weakListening.char} gaat visueel goed genoeg, maar luisteren blijft lastig.`
          : `${weakListening.char} is familiar visually, but listening still needs work.`,
        chars: [weakListening],
      }
    : newChars.length > 0
    ? {
        title: language === 'nl' ? 'Leer nieuwe tekens' : 'Learn new characters',
        body: language === 'nl'
          ? `Je hebt nog ${newChars.length} van de 40 tekens niet stevig gezien. Ga verder met begeleide lessen.`
          : `You still have ${newChars.length} of 40 characters to make familiar. Continue guided lessons.`,
        chars: newChars.slice(0, 5),
      }
    : {
        title: language === 'nl' ? 'Start met bloklezen' : 'Start block reading',
        body: language === 'nl'
          ? 'Je hebt alle tekens gezien. De volgende stap is simpele lettergreepblokken lezen.'
          : 'You have seen every character. The next step is reading simple syllable blocks.',
        chars: allCharacters.slice(0, 0),
      }

  return (
    <div className="glass-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-accent-text)' }}>
          {language === 'nl' ? 'Volgende stap' : 'Next step'}
        </p>
        <div>
          <h2 className="text-lg font-black" style={{ color: 'var(--c-1)' }}>{recommendation.title}</h2>
          <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--c-3)' }}>{recommendation.body}</p>
        </div>
        {recommendation.chars.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {recommendation.chars.map((char) => (
              <span
                key={char.id}
                className="inline-flex min-w-9 h-9 items-center justify-center rounded-lg korean-text font-black"
                style={{ background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)', color: 'var(--c-accent-text)' }}
              >
                {char.char}
              </span>
            ))}
          </div>
        )}
      </div>
      <Link
        to={localePath(language, recommendation.title.includes('block') || recommendation.title.includes('blok') ? '/builder' : '/quiz')}
        className="btn-primary text-white px-5 py-3 rounded-xl font-bold cursor-pointer text-sm text-center flex-shrink-0"
      >
        {language === 'nl' ? 'Oefen nu' : 'Practice now'}
      </Link>
    </div>
  )
}

export function ProgressPage() {
  const enabled = useBooleanFlagValue(FLAGS.PROGRESS_DASHBOARD, false)
  const { language } = useLanguage()
  const [statsMap, setStatsMap] = useState<Record<string, SkillStats>>({})
  const copy = language === 'nl'
    ? {
        disabled: 'Deze functie is niet ingeschakeld.',
        title: 'Voortgang',
        intro: '진행 Jin-haeng. Je quizprestaties over alle 40 tekens.',
        artAlt: 'Gegroepeerde Hangul-tegels en beheersingsmarkeringen als voortgangsdashboard.',
        mastered: 'Beheerst',
        learning: 'Aan het leren',
        struggling: 'Moeilijk',
        notSeen: 'Niet gezien',
        overall: 'Totale nauwkeurigheid',
        across: 'over',
        attempts: 'pogingen',
        skillLegend: 'Mini-balkjes: ezelsbrug, vorm, luisteren, bloklezen.',
        empty: 'Maak een paar quizzen om hier je voortgang te zien.',
        consonants: 'Medeklinkers',
        vowels: 'Klinkers',
      }
    : {
        disabled: 'This feature is not enabled.',
        title: 'Progress',
        intro: '진행 Jin-haeng. Your quiz performance across all 40 characters.',
        artAlt: 'Grouped Hangul tiles and mastery markers arranged like a learning progress dashboard.',
        mastered: 'Mastered',
        learning: 'Learning',
        struggling: 'Struggling',
        notSeen: 'Not seen',
        overall: 'Overall accuracy',
        across: 'across',
        attempts: 'attempts',
        skillLegend: 'Mini bars: memory bridge, shape, listening, block reading.',
        empty: 'Complete some quizzes to see your progress here.',
        consonants: 'Consonants',
        vowels: 'Vowels',
      }

  useEffect(() => {
    try {
      const stored = normalizeProgressStats(JSON.parse(localStorage.getItem('hangul-srs') ?? '{}'))
      setStatsMap(stored)
    } catch {
      setStatsMap({})
    }
  }, [])

  if (!enabled) {
    return (
      <div className="text-center py-24 text-zinc-600">
        <p className="text-base font-medium">{copy.disabled}</p>
      </div>
    )
  }

  const masteryCount: Record<Mastery, number> = { mastered: 0, learning: 0, struggling: 0, new: 0 }
  allCharacters.forEach((c) => { masteryCount[getMastery(combineStats(statsMap[c.id]))]++ })

  const combinedStats = Object.values(statsMap).map(combineStats).filter(isCardStats)
  const totalAttempts = combinedStats.reduce((sum, s) => sum + s.correct + s.incorrect, 0)
  const totalCorrect  = combinedStats.reduce((sum, s) => sum + s.correct, 0)
  const overallAcc    = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null

  const groups: Array<{ title: string; mastery: Mastery; chars: HangulCharacter[] }> = [
    { title: MASTERY_CONFIG.mastered.label[language],   mastery: 'mastered',   chars: allCharacters.filter((c) => getMastery(combineStats(statsMap[c.id])) === 'mastered') },
    { title: MASTERY_CONFIG.learning.label[language],   mastery: 'learning',   chars: allCharacters.filter((c) => getMastery(combineStats(statsMap[c.id])) === 'learning') },
    { title: MASTERY_CONFIG.struggling.label[language], mastery: 'struggling', chars: allCharacters.filter((c) => getMastery(combineStats(statsMap[c.id])) === 'struggling') },
    { title: MASTERY_CONFIG.new.label[language], mastery: 'new',      chars: allCharacters.filter((c) => getMastery(combineStats(statsMap[c.id])) === 'new') },
  ]

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black" style={{ color: 'var(--c-1)' }}>{copy.title}</h1>
        <p className="mt-1.5 text-sm" style={{ color: 'var(--c-3)' }}>{copy.intro}</p>
      </div>
      <PageArtwork
        src="/artwork/progress.jpg"
        alt={copy.artAlt}
      />

      <PracticeRecommendation statsMap={statsMap} language={language} />

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatPill value={masteryCount.mastered}   label={copy.mastered}   color="#6ee7b7" />
        <StatPill value={masteryCount.learning}   label={copy.learning}   color="#a78bfa" />
        <StatPill value={masteryCount.struggling} label={copy.struggling} color="#f87171" />
        <StatPill value={masteryCount.new}        label={copy.notSeen}    color="var(--c-3)" />
      </div>

      {/* Overall accuracy bar */}
      {totalAttempts > 0 && (
        <div className="glass-card rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-xs font-semibold" style={{ color: 'var(--c-3)' }}>
            <span>{copy.overall}</span>
            <span style={{ color: 'var(--c-1)' }}>{overallAcc}% {copy.across} {totalAttempts} {copy.attempts}</span>
          </div>
          <div className="rounded-full h-2" style={{ background: 'var(--c-border-card)' }}>
            <div
              className="h-2 rounded-full transition-all duration-700"
              style={{ width: `${overallAcc}%`, background: 'var(--c-accent)' }}
            />
          </div>
        </div>
      )}

      {totalAttempts === 0 && (
        <div className="text-center py-12 rounded-2xl" style={{ border: '1px dashed var(--c-border-card)' }}>
          <div className="text-5xl korean-text font-black mb-3" style={{ color: 'var(--c-border-card)' }}>한글</div>
          <p className="text-sm text-zinc-600">{copy.empty}</p>
        </div>
      )}
      <p className="text-xs" style={{ color: 'var(--c-4)' }}>{copy.skillLegend}</p>

      {/* Character groups */}
      {groups.filter((g) => g.chars.length > 0).map((group) => {
        const cfg = MASTERY_CONFIG[group.mastery]
        const consInGroup = group.chars.filter((c) => consonants.some((x) => x.id === c.id))
        const vowsInGroup = group.chars.filter((c) => vowels.some((x) => x.id === c.id))

        return (
          <section key={group.mastery}>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--c-3)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: cfg.color }} />
              {group.title}
              <span className="px-1.5 py-0.5 rounded-full text-xs font-black"
                style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}>
                {group.chars.length}
              </span>
            </h2>
            {consInGroup.length > 0 && (
              <div className="mb-2">
                <p className="text-xs text-zinc-600 mb-1.5">{copy.consonants}</p>
                <div className="flex flex-wrap gap-2">
                  {consInGroup.map((c) => <CharBadge key={c.id} char={c} stats={statsMap[c.id]} language={language} />)}
                </div>
              </div>
            )}
            {vowsInGroup.length > 0 && (
              <div>
                <p className="text-xs text-zinc-600 mb-1.5">{copy.vowels}</p>
                <div className="flex flex-wrap gap-2">
                  {vowsInGroup.map((c) => <CharBadge key={c.id} char={c} stats={statsMap[c.id]} language={language} />)}
                </div>
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
