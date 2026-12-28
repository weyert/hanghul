/**
 * COURSE DATA MANAGER
 *
 * Central file that loads and provides access to all course content.
 * Implements data validation and type-safe queries.
 *
 * Structure:
 * - Imports all level data (level1.ts, level2.ts, level3.ts, level4.ts)
 * - Combines into unified data structure
 * - Provides helper functions for querying
 * - Validates data integrity
 */

import type { CourseLevel, MediaKoreanLevel, AnyCourseLevel, CourseLevelId } from './courseTypes'
import { level1 } from './levels/level1'

// Import level data (to be created)
// import { level2 } from './levels/level2'
// import { level3 } from './levels/level3'
// import { level4 } from './levels/level4'

/**
 * Combined course levels (will be populated as files are created)
 */
export const allCourseLevels: AnyCourseLevel[] = [
  level1,
  // level2,
  // level3,
  // level4,
]

/**
 * Get a specific level by ID
 */
export function getLevelById(levelId: CourseLevelId): AnyCourseLevel | undefined {
  return allCourseLevels.find(level => level.id === levelId)
}

/**
 * Get all course levels (traditional, not media)
 */
export function getCourseLevels(): CourseLevel[] {
  return allCourseLevels.filter((level): level is CourseLevel => level.type === 'course')
}

/**
 * Get all media levels
 */
export function getMediaLevels(): MediaKoreanLevel[] {
  return allCourseLevels.filter((level): level is MediaKoreanLevel => level.type === 'media')
}

/**
 * Get all phrases for a specific level (course levels only)
 */
export function getPhrasesForLevel(levelId: CourseLevelId): any[] {
  const level = getLevelById(levelId)
  if (!level || level.type !== 'course') return []
  return level.phrases || []
}

/**
 * Get all expressions for a specific level (media levels only)
 */
export function getExpressionsForLevel(levelId: CourseLevelId): any[] {
  const level = getLevelById(levelId)
  if (!level || level.type !== 'media') return []
  return level.expressions || []
}

/**
 * Get a specific lesson by level and lesson ID
 */
export function getLessonByLevelAndId(levelId: CourseLevelId, lessonId: string): any {
  const level = getLevelById(levelId)
  if (!level || level.type !== 'course') return undefined

  for (const week of level.weeks) {
    for (const day of week.days) {
      const lesson = day.lessons.find(l => l.id === lessonId)
      if (lesson) return lesson
    }
  }
  return undefined
}

/**
 * Get lessons for a specific week
 */
export function getLessonsForWeek(levelId: CourseLevelId, weekNumber: number): any[] {
  const level = getLevelById(levelId)
  if (!level || level.type !== 'course') return []

  const week = level.weeks.find(w => w.week === weekNumber)
  if (!week) return []

  return week.days.flatMap(day => day.lessons)
}

/**
 * Validate data integrity
 */
export function validateCourseData(): string[] {
  const errors: string[] = []

  for (const level of allCourseLevels) {
    if (level.type === 'course') {
      // Validate course level
      validateCourseLevelData(level, errors)
    } else if (level.type === 'media') {
      // Validate media level
      validateMediaLevelData(level, errors)
    }
  }

  return errors
}

/**
 * Validate course level data (Levels 1-3)
 */
function validateCourseLevelData(level: CourseLevel, errors: string[]): void {
  const phraseIds = new Set(level.phrases.map(p => p.id))

  for (const week of level.weeks) {
    for (const day of week.days) {
      for (const lesson of day.lessons) {
        // Check that all phrase IDs exist
        for (const phraseId of lesson.phraseIds) {
          if (!phraseIds.has(phraseId)) {
            errors.push(`Level ${level.id}, Lesson ${lesson.id}: Reference to non-existent phrase ${phraseId}`)
          }
        }

        // Check practice tool validity
        const validTools = ['vocabulary', 'quiz', 'builder', 'grammar', 'contrast-drills', 'counting', 'pronounce']
        for (const practice of lesson.practice) {
          if (!validTools.includes(practice.tool)) {
            errors.push(`Level ${level.id}, Lesson ${lesson.id}: Unknown practice tool ${practice.tool}`)
          }
        }
      }
    }
  }
}

/**
 * Validate media level data (Level 4)
 */
function validateMediaLevelData(level: MediaKoreanLevel, errors: string[]): void {
  const expressionIds = new Set(level.expressions.map(e => e.id))

  for (const unit of level.units) {
    for (const expressionId of unit.expressionIds) {
      if (!expressionIds.has(expressionId)) {
        errors.push(`Level 4, Unit ${unit.id}: Reference to non-existent expression ${expressionId}`)
      }
    }

    // Validate safe production flags
    for (const expressionId of unit.expressionIds) {
      const expr = level.expressions.find(e => e.id === expressionId)
      if (expr && !expr.safeProduction && !expr.register.includes('recognize-only')) {
        errors.push(`Level 4, Expression ${expr.id}: Marked unsafe but not recognize-only`)
      }
    }
  }
}

/**
 * Log validation results
 */
export function logValidationResults(): void {
  const errors = validateCourseData()
  if (errors.length === 0) {
    console.log('✓ All course data validation passed')
  } else {
    console.error(`✗ Data validation found ${errors.length} error(s):`)
    errors.forEach(error => console.error(`  - ${error}`))
  }
}
