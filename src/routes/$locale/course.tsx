import { createFileRoute } from '@tanstack/react-router'
import { CourseStartPage } from '../../components/CourseStartPage'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/course')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'course',
    title: 'Korean Course',
    description: 'Follow a structured Korean course from Hangul alphabet through survival Korean, basic conversation, and confident beginner speaking.',
    keywords: ['Korean course', 'learn Korean online', 'Hangul course', 'beginner Korean'],
  }),
  component: CourseStartPage,
})
