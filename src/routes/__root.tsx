/// <reference types="vite/client" />
import { type ReactNode, useState, useEffect, useRef, useCallback } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  Link,
  useRouterState,
  useNavigate,
} from '@tanstack/react-router'
import { OpenFeatureProvider, useBooleanFlagValue } from '@openfeature/react-sdk'
import { LanguageProvider, useLanguage, LANGUAGE_LABELS } from '../contexts/LanguageContext'
import type { Locale } from '../contexts/LanguageContext'
import { useAnalytics } from '../hooks/useAnalytics'
import { FLAGS } from '../flags'
import { CONTENT_NAV_ITEMS } from '../content/registry'
import type { ContentNavItem } from '../content/registry'
import { SITE_URL, SITE_NAME } from '../seo'
import { localePath } from '../utils/localizedRoutes'
import { translations, tr } from '../i18n/translations'
import '../styles.css'

// Runs before any CSS to avoid flash of wrong theme
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`
const ACKEE_SERVER = 'https://ackee.youcanlearn.it'
const ACKEE_DOMAIN_ID = '37cb3d52-17f6-4b71-b624-fb9234e9a078'
const STRUCTURED_DATA = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'Learn Hangul',
  url: SITE_URL,
  inLanguage: ['en', 'nl'],
  description: 'Free interactive platform to learn Korean online through Hangul consonants, vowels, syllable blocks, pronunciation tools, and quizzes.',
  about: {
    '@type': 'Language',
    name: 'Korean',
    alternateName: '한국어',
  },
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
})

export const Route = createRootRoute({
  head: () => {
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      links: [],
    }
  },
  notFoundComponent: NotFoundPage,
  component: RootComponent,
})

// ─── Not found ────────────────────────────────────────────────────────

function NotFoundPage() {
  const { language } = useLanguage()
  return (
    <div className="text-center py-24 space-y-3">
      <p className="text-4xl font-black" style={{ color: 'var(--c-1)' }}>404</p>
      <p className="text-sm" style={{ color: 'var(--c-3)' }}>{tr(translations.notFound.message, language)}</p>
      <Link to="/" className="text-sm underline underline-offset-2" style={{ color: 'var(--c-accent-text)' }}>
        {tr(translations.notFound.goHome, language)}
      </Link>
    </div>
  )
}

// ─── Nav link ────────────────────────────────────────────────────────

function NavLink({ to, children, onClick }: { to: string; children: ReactNode; onClick?: () => void }) {
  const { location } = useRouterState()
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to + '/'))
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
        isActive ? 'bg-[var(--c-accent-muted)]' : 'hover:bg-[var(--c-ghost-bg)]'
      }`}
      style={{ color: isActive ? 'var(--c-accent-text)' : 'var(--c-2)' }}
      onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = 'var(--c-1)' }}
      onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = 'var(--c-2)' }}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ to, children, onClick }: { to: string; children: ReactNode; onClick?: () => void }) {
  const { location } = useRouterState()
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to + '/'))
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors duration-150 cursor-pointer ${
        isActive ? 'bg-[var(--c-accent-muted)]' : 'hover:bg-[var(--c-ghost-bg)]'
      }`}
      style={{ color: isActive ? 'var(--c-accent-text)' : 'var(--c-2)' }}
      onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = 'var(--c-1)' }}
      onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = 'var(--c-2)' }}
    >
      {children}
    </Link>
  )
}

// ─── Flagged routes (non-content) ─────────────────────────────────────

function getFlaggedRoutes(locale: Locale) {
  return [
    { flag: FLAGS.GUIDED_LEARN,       to: localePath(locale, '/learn'),           label: tr(translations.flaggedRoutes.lessons, locale)        },
    { flag: FLAGS.SYLLABLE_CHART,     to: localePath(locale, '/syllable-chart'),  label: tr(translations.flaggedRoutes.syllableChart, locale)  },
    { flag: FLAGS.VOCABULARY,         to: localePath(locale, '/vocabulary'),      label: tr(translations.flaggedRoutes.vocabulary, locale)     },
    { flag: FLAGS.STROKE_ORDER,       to: localePath(locale, '/stroke-order'),    label: tr(translations.flaggedRoutes.strokeOrder, locale)    },
    { flag: FLAGS.TYPING_PRACTICE,    to: localePath(locale, '/typing'),          label: tr(translations.flaggedRoutes.typing, locale)         },
    { flag: FLAGS.PROGRESS_DASHBOARD, to: localePath(locale, '/progress'),        label: tr(translations.flaggedRoutes.progress, locale)       },
    { flag: FLAGS.KOREA_FACTS,        to: localePath(locale, '/korea-facts'),     label: tr(translations.flaggedRoutes.koreaFacts, locale)     },
    { flag: FLAGS.CONTRAST_DRILLS,    to: localePath(locale, '/contrast-drills'), label: tr(translations.flaggedRoutes.contrastDrills, locale) },
  ]
}

// ─── Shared nav items hook ────────────────────────────────────────────
// Single source of truth for desktop and mobile.

type NavItem = { to: string; label: string }
type NavGroup = { label: string; items: NavItem[] }

function useNavItems(): NavItem[] {
  const { language: locale } = useLanguage()

  // Non-content flagged routes
  const guidedLearn    = useBooleanFlagValue(FLAGS.GUIDED_LEARN, false)
  const syllableChart  = useBooleanFlagValue(FLAGS.SYLLABLE_CHART, false)
  const vocabulary     = useBooleanFlagValue(FLAGS.VOCABULARY, false)
  const typingPractice = useBooleanFlagValue(FLAGS.TYPING_PRACTICE, false)
  const progressDash   = useBooleanFlagValue(FLAGS.PROGRESS_DASHBOARD, false)
  const strokeOrder    = useBooleanFlagValue(FLAGS.STROKE_ORDER, false)
  const koreaFacts     = useBooleanFlagValue(FLAGS.KOREA_FACTS, false)
  const contrastDrills = useBooleanFlagValue(FLAGS.CONTRAST_DRILLS, false)

  // Content guide flags
  const romanizationGuide = useBooleanFlagValue(FLAGS.ROMANIZATION_GUIDE, false)
  const ipaGuide          = useBooleanFlagValue(FLAGS.IPA_GUIDE, false)
  const englishGuide      = useBooleanFlagValue(FLAGS.ENGLISH_GUIDE, false)
  const dutchGuide        = useBooleanFlagValue(FLAGS.DUTCH_GUIDE, false)
  const grammarGuide      = useBooleanFlagValue(FLAGS.GRAMMAR_GUIDE, false)
  const batchimLesson     = useBooleanFlagValue(FLAGS.BATCHIM_LESSON, false)
  const syllableBlocks    = useBooleanFlagValue(FLAGS.SYLLABLE_BLOCKS, false)

  const contentFlagMap: Record<string, boolean> = {
    [FLAGS.ROMANIZATION_GUIDE]: romanizationGuide,
    [FLAGS.IPA_GUIDE]:          ipaGuide,
    [FLAGS.ENGLISH_GUIDE]:      englishGuide,
    [FLAGS.DUTCH_GUIDE]:        dutchGuide,
    [FLAGS.GRAMMAR_GUIDE]:      grammarGuide,
    [FLAGS.BATCHIM_LESSON]:     batchimLesson,
    [FLAGS.SYLLABLE_BLOCKS]:    syllableBlocks,
  }

  const appFlagMap: Record<string, boolean> = {
    [FLAGS.GUIDED_LEARN]:       guidedLearn,
    [FLAGS.SYLLABLE_CHART]:     syllableChart,
    [FLAGS.VOCABULARY]:         vocabulary,
    [FLAGS.STROKE_ORDER]:       strokeOrder,
    [FLAGS.TYPING_PRACTICE]:    typingPractice,
    [FLAGS.PROGRESS_DASHBOARD]: progressDash,
    [FLAGS.KOREA_FACTS]:        koreaFacts,
    [FLAGS.CONTRAST_DRILLS]:    contrastDrills,
  }

  const appItems: NavItem[] = getFlaggedRoutes(locale)
    .filter(r => appFlagMap[r.flag])
    .map(r => ({ to: r.to, label: r.label }))

  const contentItems: NavItem[] = CONTENT_NAV_ITEMS
    .filter((item: ContentNavItem) => {
      if (item.flag && !contentFlagMap[item.flag]) return false
      if (item.exclusiveToLocale && item.exclusiveToLocale !== locale) return false
      return true
    })
    .map((item: ContentNavItem) => ({
      to: `/${locale}/${item.slug}`,
      label: item.navLabel[locale],
    }))

  return [...appItems, ...contentItems]
}

function useJourneyNavGroups(): NavGroup[] {
  const { language: locale } = useLanguage()

  const guidedLearn       = useBooleanFlagValue(FLAGS.GUIDED_LEARN, false)
  const syllableChart     = useBooleanFlagValue(FLAGS.SYLLABLE_CHART, false)
  const vocabulary        = useBooleanFlagValue(FLAGS.VOCABULARY, false)
  const typingPractice    = useBooleanFlagValue(FLAGS.TYPING_PRACTICE, false)
  const progressDashboard = useBooleanFlagValue(FLAGS.PROGRESS_DASHBOARD, false)
  const strokeOrder       = useBooleanFlagValue(FLAGS.STROKE_ORDER, false)
  const koreaFacts        = useBooleanFlagValue(FLAGS.KOREA_FACTS, false)
  const contrastDrills    = useBooleanFlagValue(FLAGS.CONTRAST_DRILLS, false)
  const romanizationGuide = useBooleanFlagValue(FLAGS.ROMANIZATION_GUIDE, false)
  const ipaGuide          = useBooleanFlagValue(FLAGS.IPA_GUIDE, false)
  const englishGuide      = useBooleanFlagValue(FLAGS.ENGLISH_GUIDE, false)
  const dutchGuide        = useBooleanFlagValue(FLAGS.DUTCH_GUIDE, false)
  const grammarGuide      = useBooleanFlagValue(FLAGS.GRAMMAR_GUIDE, false)
  const batchimLesson     = useBooleanFlagValue(FLAGS.BATCHIM_LESSON, false)
  const syllableBlocks    = useBooleanFlagValue(FLAGS.SYLLABLE_BLOCKS, false)

  const groups: NavGroup[] = [
    {
      label: tr(translations.nav.course, locale),
      items: [
        { to: localePath(locale, '/course'), label: tr(translations.nav.course, locale) },
        guidedLearn && { to: localePath(locale, '/learn'), label: tr(translations.nav.lessons, locale) },
        { to: `/${locale}/consonants`, label: tr(translations.nav.consonants, locale) },
        { to: `/${locale}/vowels`, label: tr(translations.nav.vowels, locale) },
        syllableBlocks && { to: `/${locale}/blocks`, label: tr(translations.nav.blocks, locale) },
        batchimLesson && { to: `/${locale}/batchim`, label: tr(translations.nav.batchim, locale) },
        { to: localePath(locale, '/level-1'), label: tr(translations.nav.level1, locale) },
        { to: localePath(locale, '/level-2'), label: tr(translations.nav.level2, locale) },
        { to: localePath(locale, '/level-3'), label: tr(translations.nav.level3, locale) },
        vocabulary && { to: localePath(locale, '/vocabulary'), label: tr(translations.nav.vocabulary, locale) },
        { to: localePath(locale, '/counting'), label: tr(translations.nav.counting, locale) },
        koreaFacts && { to: localePath(locale, '/korea-facts'), label: tr(translations.nav.koreaFacts, locale) },
      ].filter(Boolean) as NavItem[],
    },
    {
      label: tr(translations.nav.practice, locale),
      items: [
        { to: localePath(locale, '/quiz'), label: tr(translations.nav.quiz, locale) },
        typingPractice && { to: localePath(locale, '/typing'), label: tr(translations.nav.typing, locale) },
        { to: localePath(locale, '/builder'), label: tr(translations.nav.builder, locale) },
        { to: localePath(locale, '/pronounce'), label: tr(translations.nav.pronounce, locale) },
        strokeOrder && { to: localePath(locale, '/stroke-order'), label: tr(translations.nav.strokeOrder, locale) },
        contrastDrills && { to: localePath(locale, '/contrast-drills'), label: tr(translations.nav.contrastDrills, locale) },
        progressDashboard && { to: localePath(locale, '/progress'), label: tr(translations.nav.progress, locale) },
      ].filter(Boolean) as NavItem[],
    },
    {
      label: tr(translations.nav.reference, locale),
      items: [
        syllableChart && { to: localePath(locale, '/syllable-chart'), label: tr(translations.nav.chart, locale) },
        grammarGuide && { to: `/${locale}/grammar`, label: tr(translations.nav.grammar, locale) },
        romanizationGuide && { to: `/${locale}/romanization-guide`, label: tr(translations.nav.romanization, locale) },
        ipaGuide && { to: `/${locale}/ipa-guide`, label: tr(translations.nav.ipa, locale) },
        locale === 'en' && englishGuide && { to: `/${locale}/english-guide`, label: tr(translations.nav.englishGuide, locale) },
        locale === 'nl' && dutchGuide && { to: `/${locale}/dutch-guide`, label: tr(translations.nav.dutchGuide, locale) },
      ].filter(Boolean) as NavItem[],
    },
  ]

  return groups.filter(group => group.items.length > 0)
}

// ─── More dropdown (desktop) ──────────────────────────────────────────

function MoreDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { location } = useRouterState()
  const { language, setLanguage } = useLanguage()
  const routes = useNavItems()

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  if (routes.length === 0) return null

  const anyActive = routes.some(
    r => location.pathname === r.to || location.pathname.startsWith(r.to + '/')
  )

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
          anyActive || open ? 'bg-[var(--c-accent-muted)]' : 'hover:bg-[var(--c-ghost-bg)]'
        }`}
        style={{ color: anyActive || open ? 'var(--c-accent-text)' : 'var(--c-2)' }}
        onMouseEnter={(e) => { if (!anyActive && !open) (e.currentTarget as HTMLElement).style.color = 'var(--c-1)' }}
        onMouseLeave={(e) => { if (!anyActive && !open) (e.currentTarget as HTMLElement).style.color = 'var(--c-2)' }}
      >
        {tr(translations.nav.more, language)}
        <svg
          width="12" height="12" viewBox="0 0 12 12" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transition: 'transform 0.15s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          <polyline points="2,4 6,8 10,4" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1.5 min-w-44 rounded-xl py-1.5 z-50"
          style={{ background: 'var(--c-overlay)', border: '1px solid var(--c-border)', boxShadow: 'var(--c-shadow)' }}
        >
          {routes.map(({ to, label }) => {
            const isActive = location.pathname === to || location.pathname.startsWith(to + '/')
            return (
              <Link
                key={to}
                to={to}
                className="block px-4 py-2 text-sm font-medium transition-colors duration-100 cursor-pointer"
                style={{ background: isActive ? 'var(--c-accent-muted)' : undefined, color: isActive ? 'var(--c-accent-text)' : 'var(--c-2)' }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--c-1)'
                    ;(e.currentTarget as HTMLElement).style.background = 'var(--c-ghost-bg)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--c-2)'
                    ;(e.currentTarget as HTMLElement).style.background = ''
                  }
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

function JourneyDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { location } = useRouterState()

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const anyActive = group.items.some(
    item => location.pathname === item.to || location.pathname.startsWith(item.to + '/')
  )

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
          anyActive || open ? 'bg-[var(--c-accent-muted)]' : 'hover:bg-[var(--c-ghost-bg)]'
        }`}
        style={{ color: anyActive || open ? 'var(--c-accent-text)' : 'var(--c-2)' }}
        onMouseEnter={(e) => { if (!anyActive && !open) (e.currentTarget as HTMLElement).style.color = 'var(--c-1)' }}
        onMouseLeave={(e) => { if (!anyActive && !open) (e.currentTarget as HTMLElement).style.color = 'var(--c-2)' }}
        aria-expanded={open}
      >
        {group.label}
        <svg
          width="12" height="12" viewBox="0 0 12 12" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transition: 'transform 0.15s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          <polyline points="2,4 6,8 10,4" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute left-0 top-full mt-1.5 min-w-52 rounded-xl py-1.5 z-50"
          style={{ background: 'var(--c-overlay)', border: '1px solid var(--c-border)', boxShadow: 'var(--c-shadow)' }}
        >
          {group.items.map(({ to, label }) => {
            const isActive = location.pathname === to || location.pathname.startsWith(to + '/')
            return (
              <Link
                key={to}
                to={to}
                className="block px-4 py-2 text-sm font-medium transition-colors duration-100 cursor-pointer"
                style={{ background: isActive ? 'var(--c-accent-muted)' : undefined, color: isActive ? 'var(--c-accent-text)' : 'var(--c-2)' }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--c-1)'
                    ;(e.currentTarget as HTMLElement).style.background = 'var(--c-ghost-bg)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--c-2)'
                    ;(e.currentTarget as HTMLElement).style.background = ''
                  }
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ─── Mobile nav links ─────────────────────────────────────────────────

function FlaggedMobileNavLinks({ onLinkClick }: { onLinkClick?: () => void }) {
  const routes = useNavItems()
  return (
    <>
      {routes.map(({ to, label }) => (
        <MobileNavLink key={to} to={to} onClick={onLinkClick}>{label}</MobileNavLink>
      ))}
    </>
  )
}

function JourneyMobileNavLinks({ onLinkClick }: { onLinkClick?: () => void }) {
  const groups = useJourneyNavGroups()

  return (
    <>
      {groups.map(group => (
        <div key={group.label} className="py-1">
          <p className="px-4 pb-1 pt-2 text-[11px] font-black uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>{group.label}</p>
          <div className="space-y-1">
            {group.items.map(item => (
              <MobileNavLink key={item.to} to={item.to} onClick={onLinkClick}>{item.label}</MobileNavLink>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}

// ─── Language switcher ───────────────────────────────────────────────

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const { track } = useAnalytics()
  const { location } = useRouterState()
  const navigate = useNavigate()

  const languages = Object.entries(LANGUAGE_LABELS) as Array<[Locale, string]>

  function handleSwitch(code: Locale) {
    track('language_changed', { from: language, to: code })

    // If on a locale-prefixed content route, update the URL locale.
    const localeMatch = location.pathname.match(/^\/(en|nl)\/(.+)$/)
    if (localeMatch) {
      void navigate({ to: `/${code}/${localeMatch[2]}` })
    } else {
      setLanguage(code)
    }
  }

  return (
    <div className="flex items-center gap-0.5 rounded-lg p-0.5" style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)' }}>
      {languages.map(([code, label]) => (
        <button
          key={code}
          onClick={() => handleSwitch(code)}
          title={`Switch to ${label}`}
          className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all duration-150 cursor-pointer ${
            language === code ? 'text-white shadow-sm' : ''
          }`}
          style={{
            background: language === code ? 'var(--c-accent)' : undefined,
            color: language === code ? undefined : 'var(--c-3)',
          }}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

// ─── Theme toggle ────────────────────────────────────────────────────

function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const { track } = useAnalytics()
  const { language } = useLanguage()

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') as 'dark' | 'light' | null
    setTheme(current === 'light' ? 'light' : 'dark')
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch (_) {}
    track('theme_changed', { theme: next })
  }

  return (
    <button
      onClick={toggle}
      title={theme === 'dark' ? tr(translations.theme.toLightMode, language) : tr(translations.theme.toDarkMode, language)}
      className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-150 cursor-pointer hover:bg-[var(--c-ghost-bg)]"
      style={{ color: 'var(--c-3)' }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--c-1)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--c-3)')}
      aria-label={theme === 'dark' ? tr(translations.theme.toLightMode, language) : tr(translations.theme.toDarkMode, language)}
    >
      {theme === 'dark' ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="2" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────

function RootComponent() {
  const { location } = useRouterState()
  const localeMatch = location.pathname.match(/^\/(en|nl)(?:\/|$)/)
  const routeLocale = localeMatch?.[1] as Locale | undefined

  return (
    <OpenFeatureProvider>
      <LanguageProvider initialLanguage={routeLocale}>
        <RootDocument>
          <Outlet />
        </RootDocument>
      </LanguageProvider>
    </OpenFeatureProvider>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      {open ? (
        <>
          <line x1="4" y1="4" x2="16" y2="16" />
          <line x1="16" y1="4" x2="4" y2="16" />
        </>
      ) : (
        <>
          <line x1="3" y1="5.5" x2="17" y2="5.5" />
          <line x1="3" y1="10" x2="17" y2="10" />
          <line x1="3" y1="14.5" x2="17" y2="14.5" />
        </>
      )}
    </svg>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const [menuOpen, setMenuOpen]       = useState(false)
  const [menuMounted, setMenuMounted] = useState(false)
  const { language, setLanguage } = useLanguage()
  const { location } = useRouterState()
  const { track } = useAnalytics()
  const journeyGroups = useJourneyNavGroups()

  useEffect(() => {
    track('page_view', { path: location.pathname })
  }, [location.pathname, track])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    setTimeout(() => setMenuMounted(false), 150)
  }, [])

  const openMenu = () => {
    setMenuMounted(true)
    setMenuOpen(true)
  }

  useEffect(() => { closeMenu() }, [location.pathname, closeMenu])

  useEffect(() => {
    const localeMatch = location.pathname.match(/^\/(en|nl)(?:\/|$)/)
    const routeLocale = localeMatch?.[1] as Locale | undefined
    if (routeLocale && routeLocale !== language) {
      setLanguage(routeLocale)
      return
    }

    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', language)
    }
  }, [language, location.pathname, setLanguage])

  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
        <script
          async
          src={`${ACKEE_SERVER}/tracker.js`}
          data-ackee-server={ACKEE_SERVER}
          data-ackee-domain-id={ACKEE_DOMAIN_ID}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      </head>
      <body
        style={{
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif",
          background: 'var(--c-page)',
          color: 'var(--c-1)',
          minHeight: '100vh',
          transition: 'background 0.2s ease, color 0.2s ease',
        }}
      >
        <header className="nav-glass sticky top-0 z-50" style={{ borderBottom: '1px solid var(--c-border-sub)' }}>
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 cursor-pointer">
              <span className="text-2xl font-black korean-serif" style={{ color: 'var(--c-accent-text)' }}>한글</span>
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--c-3)' }}>배우기</span>
            </Link>

            <nav className="hidden md:flex items-center gap-0.5">
              {journeyGroups.map(group => <JourneyDropdown key={group.label} group={group} />)}
              <div className="w-px h-4 mx-2" style={{ background: 'var(--c-divider)' }} />
              <ThemeToggle />
              <div className="w-px h-4 mx-2" style={{ background: 'var(--c-divider)' }} />
              <LanguageSwitcher />
            </nav>

            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => menuOpen ? closeMenu() : openMenu()}
                className="p-1.5 cursor-pointer transition-colors"
                style={{ color: 'var(--c-3)' }}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--c-1)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--c-3)')}
              >
                <MenuIcon open={menuOpen} />
              </button>
            </div>
          </div>

          {menuMounted && (
            <div
              className={`md:hidden px-4 py-3 space-y-1 ${menuOpen ? 'menu-slide-down' : 'menu-slide-up'}`}
              style={{ background: 'var(--c-overlay)', borderTop: '1px solid var(--c-border-sub)' }}
            >
              <JourneyMobileNavLinks onLinkClick={closeMenu} />
              <div className="pt-2 mt-1" style={{ borderTop: '1px solid var(--c-border-sub)' }}>
                <LanguageSwitcher />
              </div>
            </div>
          )}
        </header>

        <main className="max-w-6xl mx-auto px-4 py-10">
          {children}
        </main>

        <footer className="max-w-6xl mx-auto px-4 pb-8">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs" style={{ color: 'var(--c-4)' }}>
            <Link to="/about" className="hover:underline underline-offset-4">{tr(translations.footer.about, language)}</Link>
            <Link to="/privacy" className="hover:underline underline-offset-4">{tr(translations.footer.privacy, language)}</Link>
            <a href="/sitemap.xml" className="hover:underline underline-offset-4">{tr(translations.footer.sitemap, language)}</a>
          </div>
        </footer>

        <Scripts />
      </body>
    </html>
  )
}
