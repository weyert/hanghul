import { createFileRoute } from '@tanstack/react-router'
import { LevelTwoPage } from '../level-2'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/level-2')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'level-2',
    title: 'Level 2 Basic Korean Conversation',
    description: 'Build basic Korean conversations with self-introductions, routines, preferences, plans, questions, and repair phrases.',
    keywords: ['basic Korean conversation', 'learn Korean conversation', 'Korean beginner phrases'],
  }),
  component: LevelTwoPage,
})
