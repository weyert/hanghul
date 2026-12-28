import { createFileRoute } from '@tanstack/react-router'
import { LevelThreePage } from '../level-3'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/level-3')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'level-3',
    title: 'Level 3 Confident Korean Speaker',
    description: 'Practice more confident Korean with connectors, reasons, suggestions, opinions, social scripts, listening strategy, and richer daily conversations.',
    keywords: ['confident Korean speaker', 'Korean connectors', 'beginner Korean conversation'],
  }),
  component: LevelThreePage,
})
