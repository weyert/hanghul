import { createFileRoute, redirect } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { SpeakButton } from '../components/SpeakButton'
import { useLanguage } from '../contexts/LanguageContext'
import {
  counterChanges,
  nativeCounterNumber,
  nativeKoreanNumber,
  nativeOnes,
  nativeTens,
  numberUsageRules,
  sinoDigits,
  sinoKoreanNumber,
} from '../data/koreanNumbers'
import { createSeoHead } from '../seo'

export const Route = createFileRoute('/counting')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/counting', params: { locale: 'en' }, statusCode: 301 })
  },
  component: CountingPage,
  head: () => createSeoHead({
    title: 'Korean Counting',
    description: 'Learn Native Korean numbers to 99, Sino-Korean numbers past 100, counters, time, prices, and number system choice.',
    path: '/counting',
    keywords: [
      'Korean numbers',
      'Native Korean numbers',
      'Sino Korean numbers',
      'learn Korean counting',
      'Korean counters',
    ],
  }),
})

type NumberSystem = 'native' | 'sino' | 'mixed'

const usageOptions: Array<{
  prompt: Record<'en' | 'nl', string>
  answer: NumberSystem
  example: string
}> = [
  { prompt: { en: '27 apples', nl: '27 appels' }, answer: 'native', example: '사과 스물일곱 개' },
  { prompt: { en: '3:20 on the clock', nl: '3:20 op de klok' }, answer: 'mixed', example: '세 시 이십 분' },
  { prompt: { en: '12,500 won', nl: '12.500 won' }, answer: 'sino', example: '만 이천오백 원' },
  { prompt: { en: 'March 15', nl: '15 maart' }, answer: 'sino', example: '삼월 십오일' },
  { prompt: { en: '20 years old', nl: '20 jaar oud' }, answer: 'native', example: '스무 살' },
]

const orderingExamples = [
  {
    korean: '콜라 한 잔하고 맥주 두 잔 주세요.',
    romanized: 'kol-la han jan-hago maek-ju du jan ju-se-yo',
    meaning: { en: 'One cola and two beers, please.', nl: 'Eén cola en twee bier, alstublieft.' },
    note: { en: '잔 counts cups or glasses.', nl: '잔 telt koppen of glazen.' },
  },
  {
    korean: '물 한 병 주세요.',
    romanized: 'mul han byeong ju-se-yo',
    meaning: { en: 'One bottle of water, please.', nl: 'Eén fles water, alstublieft.' },
    note: { en: '병 counts bottles.', nl: '병 telt flessen.' },
  },
  {
    korean: '맥주 두 캔 주세요.',
    romanized: 'maek-ju du kaen ju-se-yo',
    meaning: { en: 'Two cans of beer, please.', nl: 'Twee blikjes bier, alstublieft.' },
    note: { en: '캔 counts cans.', nl: '캔 telt blikjes.' },
  },
  {
    korean: '김밥 두 줄 주세요.',
    romanized: 'gim-bap du jul ju-se-yo',
    meaning: { en: 'Two rolls of gimbap, please.', nl: 'Twee rollen gimbap, alstublieft.' },
    note: { en: '줄 counts long rolls or lines.', nl: '줄 telt lange rollen of lijnen.' },
  },
]

function clampNumber(value: number) {
  if (!Number.isFinite(value)) return 1
  return Math.max(1, Math.min(999999, Math.round(value)))
}

function SystemBadge({ system }: { system: NumberSystem }) {
  const styles = {
    native: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.35)', color: '#f59e0b' },
    sino: { bg: 'rgba(20,184,166,0.14)', border: 'rgba(20,184,166,0.34)', color: '#14b8a6' },
    mixed: { bg: 'rgba(139,92,246,0.14)', border: 'rgba(139,92,246,0.34)', color: '#8b5cf6' },
  }[system]
  return (
    <span className="px-2 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider" style={{ background: styles.bg, border: `1px solid ${styles.border}`, color: styles.color }}>
      {system}
    </span>
  )
}

function NumberCard({ value, hangul, romanized }: { value: number; hangul: string; romanized: string }) {
  return (
    <div className="rounded-xl p-4" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-black" style={{ color: 'var(--c-4)' }}>{value}</span>
        <SpeakButton text={hangul.split(' / ')[0]} size="sm" />
      </div>
      <p className="mt-2 text-2xl korean-text font-black" style={{ color: 'var(--c-1)' }}>{hangul}</p>
      <p className="mt-1 text-xs font-mono font-semibold" style={{ color: 'var(--c-accent-text)' }}>{romanized}</p>
    </div>
  )
}

function NumberBuilder({ language }: { language: 'en' | 'nl' }) {
  const [value, setValue] = useState(125)
  const native = nativeKoreanNumber(value)
  const counter = nativeCounterNumber(value)
  const sino = sinoKoreanNumber(value)

  const copy = language === 'nl'
    ? {
        title: 'Nummerbouwer',
        intro: 'Schuif een getal en zie direct welke systemen bruikbaar zijn.',
        native: 'Native Koreaans',
        counter: 'Native met teller',
        sino: 'Sino-Koreaans',
        unavailable: 'Gebruik meestal Sino-Koreaans vanaf 100.',
      }
    : {
        title: 'Number Builder',
        intro: 'Move the number and see which systems are available.',
        native: 'Native Korean',
        counter: 'Native with counter',
        sino: 'Sino-Korean',
        unavailable: 'Use Sino-Korean for 100 and above in normal counting.',
      }

  return (
    <section className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.title}</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--c-3)' }}>{copy.intro}</p>
        </div>
        <input
          type="number"
          value={value}
          min={1}
          max={999999}
          onChange={(event) => setValue(clampNumber(Number(event.target.value)))}
          className="w-32 rounded-xl px-3 py-2 text-lg font-black"
          style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-1)' }}
        />
      </div>
      <input
        type="range"
        min={1}
        max={999999}
        value={value}
        onChange={(event) => setValue(clampNumber(Number(event.target.value)))}
        className="w-full"
      />
      <div className="grid md:grid-cols-3 gap-3">
        <ResultPanel title={copy.native} value={native ?? copy.unavailable} speak={native} muted={!native} />
        <ResultPanel title={copy.counter} value={counter ? `${counter} 개` : copy.unavailable} speak={counter ? `${counter} 개` : undefined} muted={!counter} />
        <ResultPanel title={copy.sino} value={sino ?? ''} speak={sino} />
      </div>
    </section>
  )
}

function ResultPanel({ title, value, speak, muted = false }: { title: string; value: string; speak?: string; muted?: boolean }) {
  return (
    <div className="rounded-xl p-4 min-h-32 flex flex-col justify-between" style={{ background: muted ? 'var(--c-surface-2)' : 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
      <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>{title}</p>
      <div className="flex items-end justify-between gap-3 mt-4">
        <p className="text-2xl korean-text font-black leading-tight" style={{ color: muted ? 'var(--c-4)' : 'var(--c-1)' }}>{value}</p>
        {speak && <SpeakButton text={speak} size="sm" />}
      </div>
    </div>
  )
}

function UsageQuiz({ language }: { language: 'en' | 'nl' }) {
  const [answers, setAnswers] = useState<Record<number, NumberSystem>>({})
  const copy = language === 'nl'
    ? { title: 'Welk systeem kies je?', native: 'Native', sino: 'Sino', mixed: 'Gemengd', correct: 'Goed', wrong: 'Nog niet' }
    : { title: 'Which system do you choose?', native: 'Native', sino: 'Sino', mixed: 'Mixed', correct: 'Correct', wrong: 'Try again' }

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.title}</h2>
      <div className="grid md:grid-cols-2 gap-3">
        {usageOptions.map((item, idx) => {
          const selected = answers[idx]
          const isCorrect = selected === item.answer
          return (
            <div key={item.example} className="glass-card rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-bold" style={{ color: 'var(--c-1)' }}>{item.prompt[language]}</p>
                {selected && <span className="text-xs font-black" style={{ color: isCorrect ? 'var(--c-success, #22c55e)' : 'var(--c-danger, #ef4444)' }}>{isCorrect ? copy.correct : copy.wrong}</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {(['native', 'sino', 'mixed'] as NumberSystem[]).map(system => (
                  <button
                    key={system}
                    onClick={() => setAnswers(current => ({ ...current, [idx]: system }))}
                    className="px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer"
                    style={{
                      background: selected === system ? 'var(--c-accent-muted)' : 'var(--c-surface)',
                      border: selected === system ? '1px solid var(--c-accent-border)' : '1px solid var(--c-border-card)',
                      color: selected === system ? 'var(--c-accent-text)' : 'var(--c-3)',
                    }}
                  >
                    {copy[system]}
                  </button>
                ))}
              </div>
              {isCorrect && (
                <div className="flex items-center gap-2 pt-2" style={{ borderTop: '1px solid var(--c-border-sub)' }}>
                  <p className="text-lg korean-text font-black" style={{ color: 'var(--c-1)' }}>{item.example}</p>
                  <SpeakButton text={item.example} size="sm" />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function CountingPage() {
  const { language } = useLanguage()
  const copy = language === 'nl'
    ? {
        title: 'Koreaans tellen',
        intro: '숫자 Sutja. Native Koreaans tot 99, Sino-Koreaans voor 100+, geld, datums en minuten.',
        nativeTitle: 'Native Koreaans: 1-99',
        nativeIntro: 'Gebruik dit voor mensen, dingen, leeftijd en uren. Leer eerst 1-10 en de tientallen.',
        sinoTitle: 'Sino-Koreaans: 0, 1-99 en 100+',
        sinoIntro: 'Dit systeem is regelmatig: digit + 십, 백, 천, 만. Gebruik het voor geld, datums, minuten, telefoonnummers en grote getallen.',
        usageTitle: 'Gebruik per situatie',
        orderingTitle: 'Bestellen: 1 cola en 2 bier',
        orderingIntro: 'Eten en drinken gebruikt meestal native getallen met een teller. De teller hangt af van de verpakking: glas, fles, blikje of rol.',
        counterTitle: 'Korte vormen voor tellers',
        oneToTen: '1-10',
        tens: 'Tientallen',
      }
    : {
        title: 'Korean Counting',
        intro: '숫자 Sutja. Native Korean to 99, Sino-Korean for 100+, money, dates, and minutes.',
        nativeTitle: 'Native Korean: 1-99',
        nativeIntro: 'Use this for people, things, age, and hours. Learn 1-10 first, then the tens.',
        sinoTitle: 'Sino-Korean: 0, 1-99, and 100+',
        sinoIntro: 'This system is regular: digit + 십, 백, 천, 만. Use it for money, dates, minutes, phone numbers, and large numbers.',
        usageTitle: 'Use by situation',
        orderingTitle: 'Ordering: 1 cola and 2 beers',
        orderingIntro: 'Food and drink usually use native numbers with a counter. The counter depends on the container: glass, bottle, can, or roll.',
        counterTitle: 'Short forms before counters',
        oneToTen: '1-10',
        tens: 'Tens',
      }

  const sinoExamples = useMemo(() => [11, 20, 37, 99, 100, 101, 250, 1000, 10000, 12500, 100000, 1000000], [])

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <section className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-center">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: 'var(--c-accent-text)' }}>숫자 Sutja</p>
            <h1 className="text-4xl sm:text-5xl font-black font-display leading-tight" style={{ color: 'var(--c-1)' }}>{copy.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed" style={{ color: 'var(--c-3)' }}>{copy.intro}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <HeroRule system="native" title="Native" body={language === 'nl' ? 'Dingen, leeftijd, uren' : 'Things, age, hours'} />
            <HeroRule system="sino" title="Sino" body={language === 'nl' ? 'Geld, datums, minuten' : 'Money, dates, minutes'} />
            <HeroRule system="mixed" title={language === 'nl' ? 'Tijd' : 'Time'} body={language === 'nl' ? '세 시 이십 분' : '세 시 이십 분'} />
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6 text-center">
          <p className="text-sm font-bold mb-2" style={{ color: 'var(--c-3)' }}>99 + 100+</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl p-5" style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.28)' }}>
              <p className="text-4xl korean-text font-black" style={{ color: 'var(--c-1)' }}>아흔아홉</p>
              <p className="mt-2 text-xs font-black" style={{ color: '#f59e0b' }}>Native 99</p>
            </div>
            <div className="rounded-xl p-5" style={{ background: 'rgba(20,184,166,0.12)', border: '1px solid rgba(20,184,166,0.28)' }}>
              <p className="text-4xl korean-text font-black" style={{ color: 'var(--c-1)' }}>백</p>
              <p className="mt-2 text-xs font-black" style={{ color: '#14b8a6' }}>Sino 100</p>
            </div>
          </div>
        </div>
      </section>

      <NumberBuilder language={language} />

      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{copy.nativeTitle}</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--c-3)' }}>{copy.nativeIntro}</p>
        </div>
        <NumberGrid title={copy.oneToTen} entries={nativeOnes} />
        <NumberGrid title={copy.tens} entries={nativeTens} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.counterTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {counterChanges.map(change => (
            <div key={change.plain} className="glass-card rounded-xl p-4">
              <p className="text-lg korean-text font-black" style={{ color: 'var(--c-1)' }}>{change.plain} → {change.counter}</p>
              <p className="mt-1 text-xs font-mono" style={{ color: 'var(--c-accent-text)' }}>{change.romanized}</p>
              <p className="mt-3 text-sm korean-text font-bold" style={{ color: 'var(--c-3)' }}>{change.example}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.orderingTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--c-3)' }}>{copy.orderingIntro}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {orderingExamples.map(example => (
            <div key={example.korean} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xl korean-text font-black leading-snug" style={{ color: 'var(--c-1)' }}>{example.korean}</p>
                <SpeakButton text={example.korean} size="sm" />
              </div>
              <p className="text-sm font-mono font-semibold" style={{ color: 'var(--c-accent-text)' }}>{example.romanized}</p>
              <p className="text-sm" style={{ color: 'var(--c-2)' }}>{example.meaning[language]}</p>
              <p className="text-xs" style={{ color: 'var(--c-4)' }}>{example.note[language]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-black" style={{ color: 'var(--c-1)' }}>{copy.sinoTitle}</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--c-3)' }}>{copy.sinoIntro}</p>
        </div>
        <NumberGrid title="0-10" entries={sinoDigits} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sinoExamples.map(value => (
            <NumberCard key={value} value={value} hangul={sinoKoreanNumber(value) ?? ''} romanized="" />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-black" style={{ color: 'var(--c-1)' }}>{copy.usageTitle}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {numberUsageRules.map(rule => (
            <div key={rule.id} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold" style={{ color: 'var(--c-1)' }}>{rule.label[language]}</h3>
                <SystemBadge system={rule.system} />
              </div>
              <div className="flex items-center gap-2">
                <p className="text-lg korean-text font-black" style={{ color: 'var(--c-1)' }}>{rule.example}</p>
                <SpeakButton text={rule.example} size="sm" />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--c-3)' }}>{rule.note[language]}</p>
            </div>
          ))}
        </div>
      </section>

      <UsageQuiz language={language} />
    </div>
  )
}

function HeroRule({ system, title, body }: { system: NumberSystem; title: string; body: string }) {
  return (
    <div className="glass-card rounded-xl p-4 space-y-2">
      <SystemBadge system={system} />
      <p className="font-black" style={{ color: 'var(--c-1)' }}>{title}</p>
      <p className="text-sm" style={{ color: 'var(--c-3)' }}>{body}</p>
    </div>
  )
}

function NumberGrid({ title, entries }: { title: string; entries: Array<{ value: number; hangul: string; romanized: string }> }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--c-3)' }}>{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {entries.map(entry => <NumberCard key={entry.value} {...entry} />)}
      </div>
    </div>
  )
}
