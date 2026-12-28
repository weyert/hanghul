'use client'

import { createFileRoute, redirect } from '@tanstack/react-router'
import { useBooleanFlagValue } from '@openfeature/react-sdk'
import { CourseLevelPage } from '../components/CourseLevelPage'
import { NewCourseLevelPage } from '../components/NewCourseLevelPage'
import { getKoreanCourseLevel } from '../data/koreanCourseLevels'
import { level1 } from '../data/levels/level1'
import { FLAGS } from '../flags'
import { createSeoHead } from '../seo'

const legacyLevel = getKoreanCourseLevel('level-1')

export const Route = createFileRoute('/level-1')({
  beforeLoad: () => {
    throw redirect({ to: '/$locale/level-1', params: { locale: 'en' }, statusCode: 301 })
  },
  component: LevelOnePage,
  head: () => createSeoHead({
    title: 'Level 1 Survival Korean',
    description: 'Learn practical Korean for the first 24 hours in Korea: greetings, numbers, cafe orders, transit, hotels, shopping, and emergency help.',
    path: '/level-1',
    keywords: ['survival Korean', 'Korean travel phrases', 'learn Korean for travel'],
  }),
})

export function LevelOnePage() {
  const useNewComponent = useBooleanFlagValue('new-course-level-page', false)

  if (useNewComponent) {
    return <NewCourseLevelPage level={level1} />
  }

  if (!legacyLevel) return null
  return <CourseLevelPage level={legacyLevel} />
}
