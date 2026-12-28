import { createFileRoute } from '@tanstack/react-router'
import { LevelOnePage } from '../level-1'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/level-1')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'level-1',
    title: 'Level 1 Survival Korean',
    description: 'Learn practical Korean for the first 24 hours in Korea: greetings, numbers, cafe orders, transit, hotels, shopping, and emergency help.',
    keywords: ['survival Korean', 'Korean travel phrases', 'learn Korean for travel'],
  }),
  component: LevelOnePage,
})
