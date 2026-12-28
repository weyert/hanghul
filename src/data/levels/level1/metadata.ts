import type { CourseLevelMetadata, Badge } from '../../courseTypes'

/**
 * LEVEL 1: BEGINNER / SURVIVAL KOREAN
 *
 * Metadata and global configuration for Level 1
 */

export const level1Metadata: CourseLevelMetadata = {
  id: 'level-1',
  level: 1,
  type: 'course',

  // Presentation
  title: {
    en: 'Survival Korean',
    nl: 'Survival Koreaans',
  },
  subtitle: {
    en: 'The first 24 hours in Korea',
    nl: 'De eerste 24 uur in Korea',
  },
  description: {
    en: 'This level turns decoded Hangul into practical action. It prioritizes high-value phrases, counters, money, place words, and polite survival scripts. Learners leave with the ability to read basic signs, order food/drinks, navigate transit, and ask for help.',
    nl: 'Dit level verandert gelezen Hangul in praktische actie. De focus ligt op nuttige zinnen, tellers, geld, plaatswoorden en beleefde survival-scripts. Leerders verlaten dit level met het vermogen om basisplaten te lezen, eten/drinken te bestellen, openbaar vervoer te navigeren en om hulp te vragen.',
  },
  outcome: {
    en: 'Read signs, order food and drinks, move through transit, pay, and ask for urgent help.',
    nl: 'Lees borden, bestel eten en drinken, reis met ov, betaal en vraag om dringende hulp.',
  },

  // Structure
  duration: {
    weeks: 12,
    hoursPerWeek: 2.5,
    totalHours: 30,
  },

  // Audience
  targetAudience: {
    en: 'Absolute beginners with no prior Korean knowledge',
    nl: 'Absolute beginners zonder voorafgaande Koreaanse kennis',
  },
  prerequisites: [],
  nextLevel: 'level-2',

  // Content metrics
  vocabularySize: 150,
  expressionCount: 15,
  unitCount: 15,

  // Skills developed
  skillsDeveloped: [
    {
      en: 'Read and pronounce Hangul without romanization aids',
      nl: 'Hangul lezen en uitspreken zonder romanisatiesteun',
    },
    {
      en: 'Introduce yourself with name, nationality, and occupation',
      nl: 'Jezelf voorstellen met naam, nationaliteit en beroep',
    },
    {
      en: 'Order food and drinks with specific requests',
      nl: 'Eten en drinken bestellen met specifieke verzoeken',
    },
    {
      en: 'Ask basic questions about location, price, and availability',
      nl: 'Basisvragen stellen over locatie, prijs en beschikbaarheid',
    },
    {
      en: 'Use Native and Sino-Korean numbers appropriately in real situations',
      nl: 'Inheemse en Sino-Koreaanse getallen op de juiste manier gebruiken',
    },
    {
      en: 'Navigate everyday transactions independently',
      nl: 'Dagelijks transacties onafhankelijk navigeren',
    },
    {
      en: 'Recognize and use safe polite forms in appropriate contexts',
      nl: 'Veilige beleefde vormen herkennen en gebruiken in passende contexten',
    },
    {
      en: 'Ask for help with repair phrases when confused',
      nl: 'Om hulp vragen met herstelzinnen als je in de war bent',
    },
  ],

  // Common learning problems
  commonProblems: [
    {
      mistake: {
        en: 'Memorizing travel phrases without understanding how they are built',
        nl: 'Reiszinnen onthouden zonder te begrijpen hoe ze zijn opgebouwd',
      },
      solution: {
        en: 'Every unit includes a tiny pattern explanation alongside phrases. Learn the pattern (e.g., [Item] + [Native Number] + [Counter] + 주세요) and apply it to new items.',
        nl: 'Elke unit bevat een kleine patroonuitleg naast zinnen. Leer het patroon en pas het toe op nieuwe items.',
      },
    },
    {
      mistake: {
        en: 'Learners know isolated words but cannot complete a real transaction',
        nl: 'Leerders kennen geïsoleerde woorden maar kunnen geen echte transactie afmaken',
      },
      solution: {
        en: 'Units teach complete mini-scripts: Greeting → Request → Response → Thanks. Practice the full exchange, not just words.',
        nl: 'Units onderwijzen volledige mini-scripts. Oefen de volledige uitwisseling, niet alleen woorden.',
      },
    },
    {
      mistake: {
        en: 'Not understanding when to use Native vs Sino-Korean numbers',
        nl: 'Niet begrijpen wanneer inheemse of Sino-Koreaanse getallen te gebruiken',
      },
      solution: {
        en: 'Native Korean: items (한 개), age (한 살), hours (한 시간). Sino-Korean: money (5천원), phone (010-...), dates (3월 15일). Practice through realistic scenarios.',
        nl: 'Inheems: items, leeftijd, uren. Sino: geld, telefoon, datums. Oefen door realistische scenario\'s.',
      },
    },
    {
      mistake: {
        en: 'Learners sound too blunt or inappropriately casual',
        nl: 'Leerders klinken te bot of onpassend nonchalant',
      },
      solution: {
        en: 'Level 1 defaults to safe polite forms: 주세요 (polite request), 있어요 (polite existence), 어디예요 (polite where). Do not use casual forms until Level 2.',
        nl: 'Level 1 gebruikt veilige beleefde vormen. Gebruik geen losse vormen tot Level 2.',
      },
    },
  ],

  // Practice tools
  tools: [
    {
      name: 'vocabulary',
      description: {
        en: 'Organize Level 1 words by unit. Review word definitions and examples.',
        nl: 'Organiseer Level 1 woorden per unit. Bekijk woorddefinities en voorbeelden.',
      },
    },
    {
      name: 'quiz',
      description: {
        en: 'Test phrase recognition and meaning. Use spaced repetition by unit.',
        nl: 'Test zin herkenning en betekenis. Gebruik spaced repetition per unit.',
      },
    },
    {
      name: 'counting',
      description: {
        en: 'Practice Native and Sino-Korean numbers with realistic scenarios.',
        nl: 'Oefen inheemse en Sino-Koreaanse getallen met realistische scenario\'s.',
      },
    },
    {
      name: 'pronounce',
      description: {
        en: 'Practice Hangul pronunciation and survival phrase audio.',
        nl: 'Oefen Hangul uitspraak en survival zin audio.',
      },
    },
    {
      name: 'grammar',
      description: {
        en: 'Review particle usage (은/는, 을/를, 에) and polite form rules.',
        nl: 'Bekijk deeltje gebruik en beleefde vormregels.',
      },
    },
    {
      name: 'builder',
      description: {
        en: 'Construct simple sentences following Level 1 patterns.',
        nl: 'Construeer eenvoudige zinnen volgens Level 1 patronen.',
      },
    },
  ],

  // Time breakdown
  timeBreakdown: [
    {
      category: { en: 'Reading and Hangul', nl: 'Lezen en Hangul' },
      hours: 4,
    },
    {
      category: { en: 'Survival Vocabulary and Phrases', nl: 'Survival Woordenschat en Zinnen' },
      hours: 8,
    },
    {
      category: { en: 'Transactions and Ordering', nl: 'Transacties en Bestellen' },
      hours: 6,
    },
    {
      category: { en: 'Questions, Directions, and Repair', nl: 'Vragen, Richting en Herstel' },
      hours: 6,
    },
    {
      category: { en: 'Stories, Time, and Cultural Awareness', nl: 'Verhalen, Tijd en Cultureel Bewustzijn' },
      hours: 4,
    },
    {
      category: { en: 'Review and Consolidation', nl: 'Herhaling en Consolidatie' },
      hours: 2,
    },
  ],
}

/**
 * Level 1 Badges/Milestones
 */
export const level1Badges: Badge[] = [
  {
    id: 'hangul-master',
    name: {
      en: 'Hangul Master',
      nl: 'Hangul Meester',
    },
    description: {
      en: 'Can read basic Hangul without romanization aid',
      nl: 'Kan basis Hangul zonder romanisatiesteun lezen',
    },
    earnedAt: 'Week 1-2',
    icon: '🆎',
  },
  {
    id: 'greeting-achieved',
    name: {
      en: 'Greeting Achieved',
      nl: 'Groet Bereikt',
    },
    description: {
      en: 'Can greet, introduce self, and handle basic polite exchanges',
      nl: 'Kan groeten, jezelf voorstellen en basisbeleefdheid afhandelen',
    },
    earnedAt: 'Week 3-4',
    icon: '👋',
  },
  {
    id: 'ordering-master',
    name: {
      en: 'Ordering Master',
      nl: 'Bestellen Meester',
    },
    description: {
      en: 'Can confidently order food/drinks and complete a cafe transaction',
      nl: 'Kan vol vertrouwen eten/drinken bestellen en cafe transactie afmaken',
    },
    earnedAt: 'Week 5-6',
    icon: '☕',
  },
  {
    id: 'navigation-achieved',
    name: {
      en: 'Navigation Achieved',
      nl: 'Navigatie Bereikt',
    },
    description: {
      en: 'Can ask directions and understand location descriptions',
      nl: 'Kan richting vragen en locatiebeschrijvingen begrijpen',
    },
    earnedAt: 'Week 8-9',
    icon: '🗺️',
  },
  {
    id: 'time-master',
    name: {
      en: 'Time Master',
      nl: 'Tijd Meester',
    },
    description: {
      en: 'Can tell time, use dates, and describe when things happen',
      nl: 'Kan tijd zeggen, datums gebruiken en beschrijven wanneer dingen gebeuren',
    },
    earnedAt: 'Week 10-11',
    icon: '⏰',
  },
  {
    id: 'level-1-mastery',
    name: {
      en: 'Level 1 Mastery',
      nl: 'Level 1 Meesterschap',
    },
    description: {
      en: 'Completed Level 1 with confidence - ready for Level 2',
      nl: 'Level 1 afgerond met vertrouwen - klaar voor Level 2',
    },
    earnedAt: 'Week 12',
    icon: '🎓',
  },
]
