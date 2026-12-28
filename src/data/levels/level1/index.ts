/**
 * LEVEL 1 COMPLETE EXPORT
 *
 * Combines all Level 1 components:
 * - Metadata (overview, duration, skills, problems)
 * - Phrases (phrase bank with vocabulary, mistakes, grammar)
 * - Weeks (12-week structure with days)
 * - Lessons (will be imported from lessons.ts once created)
 * - Badges (achievements and milestones)
 */

import type { CourseLevel } from '../../courseTypes'
import { level1Metadata, level1Badges } from './metadata'
import { level1PhrasesArray } from './phrases'
import { level1Weeks } from './weeks'
import { level1Lessons } from './lessons'

/**
 * LEVEL 1: Complete course definition
 *
 * This combines all data sources into a single CourseLevel object
 * that can be used by the NewCourseLevelPage component
 *
 * Next steps to complete:
 * 1. Create lessons.ts with 15 lessons (Week 1-12 lessons)
 * 2. Add lesson IDs to the appropriate day.lessons arrays in weeks.ts
 * 3. Import lessons and populate into this export
 * 4. Run validation via courseData.ts to check for errors
 */

export const level1: CourseLevel = {
  // Metadata
  ...level1Metadata,

  // Time structure: 12 weeks, each with days, each with lessons
  weeks: level1Weeks,

  // Phrase bank (single source of truth)
  phrases: level1PhrasesArray,

  // Achievements
  badges: level1Badges,
}

export default level1
