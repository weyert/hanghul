import { createFileRoute, redirect } from '@tanstack/react-router'
import { CourseLevelPage } from '../components/CourseLevelPage'
import { getKoreanCourseLevel } from '../data/koreanCourseLevels'
import { createSeoHead } from '../seo'

const level = getKoreanCourseLevel('level-2')

export const Route = createFileRoute('/level-2')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/level-2', params: { locale: 'en' }, statusCode: 301 })
  },
  component: LevelTwoPage,
  head: () => createSeoHead({
    title: 'Level 2 Basic Korean Conversation',
    description: 'Build basic Korean conversations with self-introductions, routines, preferences, plans, questions, and repair phrases.',
    path: '/level-2',
    keywords: ['basic Korean conversation', 'learn Korean conversation', 'Korean beginner phrases'],
  }),
})

export function LevelTwoPage() {
  if (!level) return null
  return <CourseLevelPage level={level} />
}
