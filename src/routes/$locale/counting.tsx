import { createFileRoute } from '@tanstack/react-router'
import { CountingPage } from '../counting'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/counting')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'counting',
    title: 'Korean Counting',
    description: 'Learn Native Korean numbers to 99, Sino-Korean numbers past 100, counters, time, prices, and number system choice.',
    keywords: [
      'Korean numbers',
      'Native Korean numbers',
      'Sino Korean numbers',
      'learn Korean counting',
      'Korean counters',
    ],
  }),
  component: CountingPage,
})
