import { createFileRoute, redirect } from '@tanstack/react-router'
import { CourseStartPage } from '../components/CourseStartPage'
import { createSeoHead } from '../seo'

export const Route = createFileRoute('/course')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/course', params: { locale: 'en' }, statusCode: 301 })
  },
  component: CourseStartPage,
  head: () => createSeoHead({
    title: 'Korean Course',
    description: 'Follow a structured Korean course from Hangul alphabet through survival Korean, basic conversation, and confident beginner speaking.',
    path: '/course',
    keywords: ['Korean course', 'learn Korean online', 'Hangul course', 'beginner Korean'],
  }),
})
