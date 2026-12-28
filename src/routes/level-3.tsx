import { createFileRoute, redirect } from '@tanstack/react-router'
import { CourseLevelPage } from '../components/CourseLevelPage'
import { getKoreanCourseLevel } from '../data/koreanCourseLevels'
import { createSeoHead } from '../seo'

const level = getKoreanCourseLevel('level-3')

export const Route = createFileRoute('/level-3')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/level-3', params: { locale: 'en' }, statusCode: 301 })
  },
  component: LevelThreePage,
  head: () => createSeoHead({
    title: 'Level 3 Confident Korean Speaker',
    description: 'Practice more confident Korean with connectors, reasons, suggestions, opinions, social scripts, listening strategy, and richer daily conversations.',
    path: '/level-3',
    keywords: ['confident Korean speaker', 'Korean connectors', 'beginner Korean conversation'],
  }),
})

export function LevelThreePage() {
  if (!level) return null
  return <CourseLevelPage level={level} />
}
