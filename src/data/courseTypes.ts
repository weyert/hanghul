import type { Locale } from '../contexts/LanguageContext'

/**
 * KOREAN LANGUAGE COURSE DATA MODEL
 *
 * This module defines the comprehensive type system for storing teaching content
 * across all course levels (1-3: Traditional language courses, 4: Media Korean)
 *
 * Architecture:
 * - CourseLevel (metadata + weeks)
 *   └─ CourseWeek (week structure + days)
 *       └─ CourseDay (day structure + lessons)
 *           └─ CourseLesson (teaching unit with phrases)
 *               └─ CoursePhrase[] (individual words/expressions with metadata)
 *
 * For Level 4 (Media Korean), use MediaKoreanPhrase instead of CoursePhrase
 */

// ============================================================================
// SHARED TYPES
// ============================================================================

/**
 * Core atomic unit: Individual Korean phrase/expression
 * Can be extended for different course types
 */
export interface KoreanPhrase {
  id: string
  korean: string
  romanized?: string

  // Meaning - integrated, not separate from phrase
  meaning: Record<Locale, string>

  // Context information
  context?: Record<Locale, string>  // "When ordering at a cafe"

  // Example usage in context
  example?: {
    korean: string
    translation: Record<Locale, string>
    context?: Record<Locale, string>
  }[]

  // Metadata
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  frequency?: number  // How common in real Korean (0-100)
  tags?: string[]  // ['ordering', 'cafe', 'politeness', 'survival']
}

/**
 * Common mistake pattern with solution
 */
export interface CommonMistake {
  mistake: Record<Locale, string>  // What learners do wrong
  whyItHappens?: Record<Locale, string>  // Explanation
  solution: Record<Locale, string>  // How to correct it
  relatedPhraseId?: string  // Which phrase this relates to
}

/**
 * Vocabulary organized by theme/category
 */
export interface VocabularyGroup {
  title: Record<Locale, string>  // "Countries & Nationalities"
  description?: Record<Locale, string>
  items: CoursePhrase[]  // Phrases in this group
}

/**
 * Grammar pattern explanation
 */
export interface GrammarPattern {
  name: Record<Locale, string>  // "-았/었어요 (past tense)"
  structure: string | Record<Locale, string>  // Visual pattern: "[Verb stem] + [-았어요 or -었어요]"
  explanation: Record<Locale, string>
  examples?: {
    korean: string
    translation: Record<Locale, string>
  }[]
}

/**
 * Practice activity structure
 */
export interface PracticeActivity {
  prompt: Record<Locale, string>  // What learner is asked to do
  sampleAnswer: Record<Locale, string>  // Model response
  alternatives?: Record<Locale, string>[]  // Other acceptable answers
  tips?: Record<Locale, string>  // Hints for learner
}

/**
 * Success criterion - what learner should achieve
 */
export interface SuccessCriterion {
  criterion: Record<Locale, string>  // "Can order a drink with quantity"
  howToVerify: Record<Locale, string>  // How to check if achieved
  indicators?: Record<Locale, string>[]  // Signs of success
}

/**
 * Practice tool recommendation
 */
export interface PracticeTool {
  tool: 'vocabulary' | 'quiz' | 'builder' | 'grammar' | 'contrast-drills' | 'counting' | 'pronounce'
  purpose: Record<Locale, string>  // Why use this tool for this content
  optional?: boolean  // Is it required or supplementary?
  difficulty?: 'core' | 'reinforcement' | 'challenge'
}

/**
 * Achievement/badge
 */
export interface Badge {
  id: string
  name: Record<Locale, string>
  description: Record<Locale, string>
  earnedAt: string  // "Week 1" or "Unit 1"
  icon?: string  // Emoji or icon identifier
}

// ============================================================================
// COURSE LEVELS 1-3: TRADITIONAL LANGUAGE COURSE TYPES
// ============================================================================

/**
 * Extended phrase with course-specific metadata (Levels 1-3)
 */
export interface CoursePhrase extends KoreanPhrase {
  // Common issues learners face with this phrase
  commonMistakes?: CommonMistake[]

  // Grammar patterns associated with this phrase
  grammar?: GrammarPattern[]

  // Should learner be able to produce this?
  isCore: boolean  // Core: learner should produce | Supplementary: recognition only

  // Special notes
  culturalNote?: Record<Locale, string>
  pronunciationNote?: Record<Locale, string>
  registerNote?: Record<Locale, string>  // Politeness level note
}

/**
 * Main teaching unit - what learner works through in one lesson
 */
export interface CourseLessonContent {
  // What this lesson teaches
  concept: Record<Locale, string>  // "Ordering coffee with quantities"
  conceptExplanation?: Record<Locale, string>
  whyItMatters: Record<Locale, string>  // Why learn this?

  // What learner will achieve
  learningObjectives: Record<Locale, string>[]  // ["Can count 1-10", "Can order a drink"]

  // Teaching sequence
  modelDialogue?: {
    speaker: 'A' | 'B'
    korean: string
    translation: Record<Locale, string>
    note?: Record<Locale, string>
  }[]

  // Grammar/patterns to extract
  pattern: GrammarPattern[]

  // Organized vocabulary for this lesson
  vocabularyGroups?: VocabularyGroup[]

  // Guided practice structure
  guidedPractice: PracticeActivity[]

  // Common learning issues
  commonMistakes: CommonMistake[]

  // How to verify learning
  successCheckpoints: SuccessCriterion[]

  // Tips for review
  reviewHint?: Record<Locale, string>
}

/**
 * Single lesson/unit in the course
 */
export interface CourseLesson {
  id: string  // 'greetings', 'numbers-counters', 'cafe', etc.

  // Positioning
  week: number  // 1-12
  day: number[]  // [1, 2] or [1] or just [5, 6]

  // Presentation
  title: Record<Locale, string>
  focus: Record<Locale, string>  // One-line focus
  outcome: Record<Locale, string>  // What learner can do after

  // Content
  content: CourseLessonContent

  // Linking to phrases
  phraseIds: string[]  // Foreign keys to CoursePhrase objects

  // Practice recommendations
  practice: PracticeTool[]

  // Progression
  prerequisites?: string[]  // Lesson IDs that should come first
  successCriteria?: string[]  // What learner must demonstrate

  // Special lesson type
  isCapstone?: boolean
  isBonus?: boolean
}

/**
 * Week structure
 */
export interface CourseWeek {
  week: number  // 1-12
  theme: Record<Locale, string>  // "Politeness & First Sentences"
  goals: Record<Locale, string>[]  // What learner will achieve this week

  // Days in this week
  days: CourseDay[]

  // Milestones achieved this week
  milestones?: {
    name: Record<Locale, string>
    badgeId?: string
  }[]
}

/**
 * Day structure
 */
export interface CourseDay {
  day: number  // 1-2 (relative within week)
  focus: Record<Locale, string>  // What's covered today

  // Lessons for this day
  lessons: CourseLesson[]
}

/**
 * Complete course level metadata (Levels 1-3)
 */
export interface CourseLevelMetadata {
  id: 'level-1' | 'level-2' | 'level-3'
  level: number
  type: 'course'  // Distinguish from 'media'

  // Presentation
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  description: Record<Locale, string>
  outcome: Record<Locale, string>

  // Structure
  duration: {
    weeks: number
    hoursPerWeek: number
    totalHours: number
  }

  // Audience
  targetAudience: Record<Locale, string>
  prerequisites?: ('level-1' | 'level-2' | 'level-3' | 'level-0')[]
  nextLevel?: 'level-2' | 'level-3' | 'level-4'

  // Content metrics
  vocabularySize: number
  expressionCount: number
  unitCount: number

  // Skills and problems
  skillsDeveloped: Record<Locale, string>[]
  commonProblems: CommonMistake[]

  // Practice tools used
  tools: {
    name: 'vocabulary' | 'quiz' | 'builder' | 'grammar' | 'contrast-drills' | 'counting' | 'pronounce'
    description: Record<Locale, string>
  }[]

  // Time breakdown
  timeBreakdown?: {
    category: Record<Locale, string>
    hours: number
  }[]
}

/**
 * Complete course level with all content (Levels 1-3)
 */
export interface CourseLevel extends CourseLevelMetadata {
  weeks: CourseWeek[]

  // All phrases for this level (one place for truth)
  phrases: CoursePhrase[]

  // Achievements/milestones
  badges: Badge[]
}

// ============================================================================
// LEVEL 4: MEDIA KOREAN TYPES
// ============================================================================

/**
 * Register/appropriateness labels for Level 4
 */
export type MediaKoreanRegister =
  | 'safe'  // Broadly usable
  | 'casual'  // Only with close friends, same-age peers
  | 'polite'  // Respectful, formal contexts
  | 'affectionate'  // Relationship-dependent
  | 'rude'  // Can offend or sound aggressive
  | 'slang'  // Trendy, community-specific
  | 'fan-term'  // K-pop/fandom specific
  | 'drama-trope'  // For discussing stories
  | 'recognize-only'  // Learn to understand; do NOT produce

/**
 * Domain/context tag for Level 4
 */
export type MediaKoreanDomain =
  | 'kdrama'
  | 'kpop'
  | 'daily'
  | 'romance'
  | 'conflict'
  | 'workplace'
  | 'school'
  | 'fan-culture'

/**
 * Expression for Level 4 (Media Korean)
 */
export interface MediaKoreanExpression extends KoreanPhrase {
  // Register and appropriateness
  register: MediaKoreanRegister[]
  domains: MediaKoreanDomain[]

  // Safety and production
  safeProduction: boolean  // Can learner safely use this?
  saferAlternative?: string  // Korean phrase to use instead if risky

  // Contextual usage
  usageNote: Record<Locale, string>  // When/how to use (or NOT use)
  emotionalTone?: Record<Locale, string>  // "Changes meaning by tone"

  // Media source
  sourceContext?: Record<Locale, string>  // "From K-drama conflict scene"
  mediaExample?: {
    source: 'kdrama' | 'kpop' | 'fan-comment'
    sourceTitle?: string  // "Squid Game, Episode 1"
    snippet: string  // Actual line from media
  }[]
}

/**
 * Recognition/production tasks for Level 4
 */
export interface MediaKoreanTask {
  type: 'identify-meaning' | 'identify-tone' | 'identify-safety' | 'scene-analysis' | 'register-match'
  prompt: Record<Locale, string>
  correctAnswer?: Record<Locale, string>
  explanation?: Record<Locale, string>
}

/**
 * Teaching content for Level 4 lesson
 */
export interface MediaKoreanLessonContent {
  concept: Record<Locale, string>
  outcome: Record<Locale, string>

  // Teaching approach
  teachingApproach: 'recognition-first' | 'recognition-and-safe-production'

  // Recognition tasks
  recognitionPrompt: Record<Locale, string>
  recognitionTasks: MediaKoreanTask[]

  // Production (if applicable)
  productionPrompt?: Record<Locale, string>
  productionGuidance?: Record<Locale, string>

  // Common mistakes
  commonMistakes?: CommonMistake[]
}

/**
 * Single lesson/unit for Level 4
 */
export interface MediaKoreanLesson {
  id: string  // 'unit-1-reactions', 'unit-2-daily-life', etc.

  // Positioning
  unit: number  // 1-8
  weekDays: string  // "Week 1, Days 1-2"

  // Presentation
  title: Record<Locale, string>

  // Content
  content: MediaKoreanLessonContent

  // Expressions in this unit
  expressionIds: string[]

  // Capstone task (if applicable)
  capstoneTask?: {
    type: 'scene-analysis'
    description: Record<Locale, string>
    requirements: Record<Locale, string>[]
    exampleSceneId?: string
  }
}

/**
 * Complete Level 4 (Media Korean)
 */
export interface MediaKoreanLevel {
  id: 'level-4'
  level: 4
  type: 'media'

  // Presentation
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  description: Record<Locale, string>
  outcome: Record<Locale, string>

  // Structure
  duration: {
    weeks: number
    hoursPerWeek: number
    totalHours: number
  }

  // Audience
  targetAudience: Record<Locale, string>
  prerequisites: ('level-1' | 'level-2' | 'level-3')[]

  // Content metrics
  expressionCount: number
  unitCount: number  // 8

  // Media literacy
  pedagogicalRules: Record<Locale, string>[]
  registerLabels: Record<MediaKoreanRegister, Record<Locale, string>>

  // Content
  expressions: MediaKoreanExpression[]
  units: MediaKoreanLesson[]

  // Achievements
  badges: Badge[]
}

// ============================================================================
// HELPER TYPES
// ============================================================================

/**
 * Union type for any course level
 */
export type AnyCourseLevel = CourseLevel | MediaKoreanLevel

/**
 * Union type for any course phrase/expression
 */
export type AnyCoursePhrase = CoursePhrase | MediaKoreanExpression

/**
 * Course level ID type
 */
export type CourseLevelId = 'level-1' | 'level-2' | 'level-3' | 'level-4'

/**
 * Type guard functions
 */
export function isCourseLevel(level: AnyCourseLevel): level is CourseLevel {
  return level.type === 'course'
}

export function isMediaKoreanLevel(level: AnyCourseLevel): level is MediaKoreanLevel {
  return level.type === 'media'
}

export function isCoursePhrase(phrase: AnyCoursePhrase): phrase is CoursePhrase {
  return 'isCore' in phrase
}

export function isMediaKoreanExpression(phrase: AnyCoursePhrase): phrase is MediaKoreanExpression {
  return 'register' in phrase
}

/**
 * Type for accessing phrases from a level
 */
export type PhraseCollection = CoursePhrase[] | MediaKoreanExpression[]
