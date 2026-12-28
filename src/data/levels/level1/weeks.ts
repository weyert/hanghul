import type { CourseWeek } from '../../courseTypes'
import { level1Lessons } from './lessons'

/**
 * LEVEL 1: WEEKS STRUCTURE
 *
 * 12-week progression for Survival Korean
 * Each week has days, each day has lessons
 * This file defines the week-level structure and progression
 */

// Get lesson references by ID
const lessonById = (id: string) => level1Lessons.find((l) => l.id === id)

export const level1Weeks: CourseWeek[] = [
  // ========================================================================
  // WEEK 1: HANGUL BASICS & PRONUNCIATION
  // ========================================================================
  {
    week: 1,
    theme: {
      en: 'Hangul Basics & Pronunciation',
      nl: 'Hangul Basis & Uitspraak',
    },
    goals: [
      {
        en: 'Read basic Hangul syllables without romanization',
        nl: 'Basis-Hangullettergrepen zonder romanisatie lezen',
      },
      {
        en: 'Understand vowel and consonant distinctions',
        nl: 'Klinker- en medeklinkerverschillen begrijpen',
      },
      {
        en: 'Recognize common Hangul patterns',
        nl: 'Veelvoorkomende Hangul-patronen herkennen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Vowel shapes and pronunciation',
          nl: 'Klinkervormen en uitspraak',
        },
        lessons: [lessonById('hangul-vowels')!],
      },
      {
        day: 2,
        focus: {
          en: 'Basic consonants and syllable building',
          nl: 'Basismedeklinkers en lettergreepbouw',
        },
        lessons: [lessonById('hangul-consonants')!],
      },
      {
        day: 3,
        focus: {
          en: 'Y-vowels and double consonants',
          nl: 'Y-klinkers en dubbele medeklinkers',
        },
        lessons: [lessonById('hangul-yovowels-doubles')!],
      },
      {
        day: 4,
        focus: {
          en: 'Batchim and complete syllables',
          nl: 'Batchim en complete lettergrepen',
        },
        lessons: [lessonById('hangul-batchim')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Hangul Master',
          nl: 'Hangul Meester',
        },
        badgeId: 'hangul-master',
      },
    ],
  },

  // ========================================================================
  // WEEK 2: READING FLUENCY & FIRST WORDS
  // ========================================================================
  {
    week: 2,
    theme: {
      en: 'Reading Fluency & First Words',
      nl: 'Leesvloeiendheid & Eerste Woorden',
    },
    goals: [
      {
        en: 'Read multi-syllable words fluently',
        nl: 'Multi-lettergreep woorden vloeiend lezen',
      },
      {
        en: 'Recognize simple written Korean',
        nl: 'Eenvoudig geschreven Koreaans herkennen',
      },
      {
        en: 'Transition away from romanization',
        nl: 'Overstap weg van romanisatie',
      },
      {
        en: 'Learn first essential vocabulary',
        nl: 'Eerste essentiële woordenschat leren',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Reading simple words',
          nl: 'Eenvoudige woorden lezen',
        },
        lessons: [lessonById('reading-simple-words')!],
      },
      {
        day: 2,
        focus: {
          en: 'Pronunciation rules and signs',
          nl: 'Uitspraakregelses en borden',
        },
        lessons: [lessonById('pronunciation-rules-signs')!],
      },
      {
        day: 3,
        focus: {
          en: 'Confidence reading and week review',
          nl: 'Vertrouwenslezen en weekbeoordeling',
        },
        lessons: [lessonById('confidence-reading-review')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 3: POLITE GREETINGS & FIRST SENTENCES
  // ========================================================================
  {
    week: 3,
    theme: {
      en: 'Polite Greetings & First Sentences',
      nl: 'Beleefde Groeten & Eerste Zinnen',
    },
    goals: [
      {
        en: 'Use polite greeting formulas',
        nl: 'Beleefde groetformules gebruiken',
      },
      {
        en: 'Form "I am" sentences',
        nl: '"Ik ben" zinnen vormen',
      },
      {
        en: 'Understand topic + comment structure',
        nl: 'Onderwerp + commentaarstructuur begrijpen',
      },
      {
        en: 'Learn essential identity vocabulary',
        nl: 'Essentiële identiteitswoordenschat leren',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Polite greetings and basic exchanges',
          nl: 'Beleefde groeten en basisuitwisselingen',
        },
        lessons: [lessonById('greetings-polite')!],
      },
      {
        day: 2,
        focus: {
          en: '"I am" sentences and basic identity',
          nl: '"Ik ben" zinnen en basisidentiteit',
        },
        lessons: [lessonById('self-intro-identity')!],
      },
      {
        day: 3,
        focus: {
          en: 'Country and nationality',
          nl: 'Land en nationaliteit',
        },
        lessons: [lessonById('nationality-country')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Greeting Achieved',
          nl: 'Groet Bereikt',
        },
        badgeId: 'greeting-achieved',
      },
    ],
  },

  // ========================================================================
  // WEEK 4: THIS/THAT & POINTING
  // ========================================================================
  {
    week: 4,
    theme: {
      en: 'This/That/Here/There & Pointing',
      nl: 'Dit/Dat/Hier/Daar & Aanwijzingen',
    },
    goals: [
      {
        en: 'Use pointing words for objects and locations',
        nl: 'Aanwijzingswoorden voor objecten en locaties gebruiken',
      },
      {
        en: 'Ask "What is this?"',
        nl: '"Wat is dit?" vragen',
      },
      {
        en: 'Form simple questions with rising intonation',
        nl: 'Eenvoudige vragen met stijgende intonatie vormen',
      },
      {
        en: 'Understand spatial vocabulary',
        nl: 'Ruimtelijke woordenschat begrijpen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'This, that, and neutral reference',
          nl: 'Dit, dat, en neutrale verwijzing',
        },
        lessons: [lessonById('pointing-objects')!],
      },
      {
        day: 2,
        focus: {
          en: 'Places and locations',
          nl: 'Plaatsen en locaties',
        },
        lessons: [lessonById('pointing-locations')!],
      },
      {
        day: 3,
        focus: {
          en: 'Simple questions and rising intonation',
          nl: 'Eenvoudige vragen en stijgende intonatie',
        },
        lessons: [lessonById('simple-questions-pointing')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 5: NUMBERS & COUNTERS - NATIVE KOREAN
  // ========================================================================
  {
    week: 5,
    theme: {
      en: 'Native Korean Numbers & Counters',
      nl: 'Inheemse Koreaanse Getallen & Tellers',
    },
    goals: [
      {
        en: 'Count 1-10 in Native Korean',
        nl: '1-10 tellen in Inheems Koreaans',
      },
      {
        en: 'Understand Native Korean counter system',
        nl: 'Inheemse Koreaanse tellersysteem begrijpen',
      },
      {
        en: 'Use counters with common objects',
        nl: 'Tellers gebruiken met veelvoorkomende objecten',
      },
      {
        en: 'Understand cultural context of counting',
        nl: 'Culturele context van tellen begrijpen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Native Korean numbers 1-10',
          nl: 'Inheemse Koreaanse getallen 1-10',
        },
        lessons: [lessonById('native-numbers-basics')!],
      },
      {
        day: 2,
        focus: {
          en: 'Basic counters and practical counting',
          nl: 'Basistellers en praktisch tellen',
        },
        lessons: [lessonById('counters-practical')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 6: NUMBERS & COUNTERS - SINO-KOREAN & MONEY
  // ========================================================================
  {
    week: 6,
    theme: {
      en: 'Sino-Korean Numbers, Money & Prices',
      nl: 'Sino-Koreaanse Getallen, Geld & Prijzen',
    },
    goals: [
      {
        en: 'Count 1-100+ in Sino-Korean',
        nl: '1-100+ tellen in Sino-Koreaans',
      },
      {
        en: 'Use Sino-Korean for money and dates',
        nl: 'Sino-Koreaans gebruiken voor geld en datums',
      },
      {
        en: 'Understand when to use each system',
        nl: 'Begrijpen wanneer elk systeem te gebruiken',
      },
      {
        en: 'Handle basic pricing and payment',
        nl: 'Basisprijsstelling en betaling afhandelen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Sino-Korean numbers 1-100',
          nl: 'Sino-Koreaanse getallen 1-100',
        },
        lessons: [lessonById('sino-numbers')!],
      },
      {
        day: 2,
        focus: {
          en: 'Money and basic prices',
          nl: 'Geld en basisprijzen',
        },
        lessons: [lessonById('money-prices')!],
      },
      {
        day: 3,
        focus: {
          en: 'Native vs Sino-Korean summary and practice',
          nl: 'Inheems vs Sino-Koreaans samenvatting en oefening',
        },
        lessons: [lessonById('number-system-choice')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Time Master',
          nl: 'Tijd Meester',
        },
        badgeId: 'time-master',
      },
    ],
  },

  // ========================================================================
  // WEEK 7: CAFE & RESTAURANT ORDERING
  // ========================================================================
  {
    week: 7,
    theme: {
      en: 'Cafe & Restaurant Ordering',
      nl: 'Café & Restaurant Bestellen',
    },
    goals: [
      {
        en: 'Order drinks at a cafe confidently',
        nl: 'Vol vertrouwen drinken in een café bestellen',
      },
      {
        en: 'Order food at a restaurant',
        nl: 'Eten in een restaurant bestellen',
      },
      {
        en: 'Handle variations and modifications',
        nl: 'Variaties en wijzigingen afhandelen',
      },
      {
        en: 'Complete full transaction independently',
        nl: 'Volledige transactie onafhankelijk afmaken',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Cafe ordering - basic drinks',
          nl: 'Café bestellen - basisdrankjes',
        },
        lessons: [lessonById('cafe-ordering')!],
      },
      {
        day: 2,
        focus: {
          en: 'Cafe ordering - variations and sizes',
          nl: 'Café bestellen - variaties en formaten',
        },
        lessons: [lessonById('cafe-variations-sizes')!],
      },
      {
        day: 3,
        focus: {
          en: 'Restaurant ordering and checkout',
          nl: 'Restaurant bestellen en afrekenen',
        },
        lessons: [lessonById('restaurant-ordering')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Ordering Master',
          nl: 'Bestellen Meester',
        },
        badgeId: 'ordering-master',
      },
    ],
  },

  // ========================================================================
  // WEEK 8: CONVENIENCE STORE & NAVIGATION
  // ========================================================================
  {
    week: 8,
    theme: {
      en: 'Convenience Store & Navigation',
      nl: 'Gemakswinkel & Navigatie',
    },
    goals: [
      {
        en: 'Understand convenience store culture',
        nl: 'Gemakswindelcultuur begrijpen',
      },
      {
        en: 'Complete convenience store checkout',
        nl: 'Gemakswinkelafrekening afmaken',
      },
      {
        en: 'Ask directions and understand descriptions',
        nl: 'Richtingen vragen en beschrijvingen begrijpen',
      },
      {
        en: 'Navigate public spaces',
        nl: 'Openbare ruimten navigeren',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Convenience store checkout',
          nl: 'Gemakswinkelafrekening',
        },
        lessons: [lessonById('convenience-checkout')!],
      },
      {
        day: 2,
        focus: {
          en: 'Asking directions',
          nl: 'Richtingen vragen',
        },
        lessons: [lessonById('asking-directions')!],
      },
      {
        day: 3,
        focus: {
          en: 'Public transportation and navigation',
          nl: 'Openbaar vervoer en navigatie',
        },
        lessons: [lessonById('transit-navigation')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Navigation Achieved',
          nl: 'Navigatie Bereikt',
        },
        badgeId: 'navigation-achieved',
      },
    ],
  },

  // ========================================================================
  // WEEK 9: QUESTIONS & REPAIR
  // ========================================================================
  {
    week: 9,
    theme: {
      en: 'Questions & Repair Strategies',
      nl: 'Vragen & Herstelsstrategiën',
    },
    goals: [
      {
        en: 'Ask various types of questions',
        nl: 'Verschillende soorten vragen stellen',
      },
      {
        en: 'Understand wh-question words',
        nl: 'WH-vraagwoorden begrijpen',
      },
      {
        en: 'Use repair phrases when confused',
        nl: 'Herstelfrasen gebruiken wanneer verward',
      },
      {
        en: 'Handle misunderstandings',
        nl: 'Misverstanden afhandelen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Question types and wh-words',
          nl: 'Vragentypen en WH-woorden',
        },
        lessons: [lessonById('questions-and-repair')!],
      },
      {
        day: 2,
        focus: {
          en: 'Repair phrases and asking for help',
          nl: 'Herstelfrasen en om hulp vragen',
        },
        lessons: [lessonById('repair-roleplay')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 10: TIME & DATES
  // ========================================================================
  {
    week: 10,
    theme: {
      en: 'Time & Dates',
      nl: 'Tijd & Datums',
    },
    goals: [
      {
        en: 'Tell time in Korean',
        nl: 'Tijd in Koreaans zeggen',
      },
      {
        en: 'Use Sino-Korean numbers for times',
        nl: 'Sino-Koreaanse getallen voor tijden gebruiken',
      },
      {
        en: 'Express dates and days of the week',
        nl: 'Datums en weekdagen uitdrukken',
      },
      {
        en: 'Use time in sentences',
        nl: 'Tijd in zinnen gebruiken',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Telling time',
          nl: 'Tijd zeggen',
        },
        lessons: [lessonById('telling-time')!],
      },
      {
        day: 2,
        focus: {
          en: 'Days and dates',
          nl: 'Dagen en datums',
        },
        lessons: [lessonById('dates-days')!],
      },
      {
        day: 3,
        focus: {
          en: 'Using time in conversations',
          nl: 'Tijd in gesprekken gebruiken',
        },
        lessons: [lessonById('time-conversations')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 11: BASIC VERBS & ACTIONS
  // ========================================================================
  {
    week: 11,
    theme: {
      en: 'Basic Verbs & Actions',
      nl: 'Basiswerkwoorden & Acties',
    },
    goals: [
      {
        en: 'Use basic action verbs',
        nl: 'Basiswerkwoorden gebruiken',
      },
      {
        en: 'Understand present tense verb structure',
        nl: 'Tegenwoordige tijdswerkwoordstructuur begrijpen',
      },
      {
        en: 'Combine verbs with objects',
        nl: 'Werkwoorden met objecten combineren',
      },
      {
        en: 'Express what people do',
        nl: 'Uitdrukken wat mensen doen',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Essential action verbs',
          nl: 'Essentiële werkwoorden',
        },
        lessons: [lessonById('action-verbs')!],
      },
      {
        day: 2,
        focus: {
          en: 'Combining verbs with objects and places',
          nl: 'Werkwoorden met objecten en plaatsen combineren',
        },
        lessons: [lessonById('verbs-objects-places')!],
      },
    ],
    milestones: [],
  },

  // ========================================================================
  // WEEK 12: CULTURAL AWARENESS & LEVEL COMPLETION
  // ========================================================================
  {
    week: 12,
    theme: {
      en: 'Cultural Awareness & Level Completion',
      nl: 'Cultureel Bewustzijn & Niveauvoltooiing',
    },
    goals: [
      {
        en: 'Understand cultural context of polite Korean',
        nl: 'Culturele context van beleefde Koreaans begrijpen',
      },
      {
        en: 'Consolidate all Level 1 content',
        nl: 'Alle Level 1-inhoud consolideren',
      },
      {
        en: 'Complete Level 1 independently',
        nl: 'Level 1 onafhankelijk afmaken',
      },
      {
        en: 'Prepare for Level 2',
        nl: 'Voorbereiding op Level 2',
      },
    ],
    days: [
      {
        day: 1,
        focus: {
          en: 'Korean politeness culture',
          nl: 'Koreaanse beleefdheitscultuur',
        },
        lessons: [lessonById('politeness-culture')!],
      },
      {
        day: 2,
        focus: {
          en: 'Comprehensive review and assessment',
          nl: 'Uitgebreide beoordeling en evaluatie',
        },
        lessons: [lessonById('level-1-review-capstone')!],
      },
      {
        day: 3,
        focus: {
          en: 'Final project and achievement',
          nl: 'Eindproject en prestatie',
        },
        lessons: [lessonById('level-1-final-project')!],
      },
    ],
    milestones: [
      {
        name: {
          en: 'Level 1 Mastery',
          nl: 'Level 1 Meesterschap',
        },
        badgeId: 'level-1-mastery',
      },
    ],
  },
]
