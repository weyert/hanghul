import type { CoursePhrase } from '../../courseTypes'

/**
 * LEVEL 1: ALL PHRASES
 *
 * Comprehensive phrase bank for Level 1.
 * Organized by ID for easy reference from lessons.
 *
 * This single source of truth is referenced by lesson files.
 * No more phrase-translation array mismatch!
 */

export const level1Phrases: Record<string, CoursePhrase> = {
  // ========================================================================
  // WEEK 1: HANGUL & GREETINGS
  // ========================================================================

  'greet-hello-polite': {
    id: 'greet-hello-polite',
    korean: '안녕하세요',
    romanized: 'annyeonghaseyo',
    meaning: {
      en: 'Hello (polite)',
      nl: 'Hallo (beleefd)',
    },
    context: {
      en: 'Greeting someone you do not know or in formal situations',
      nl: 'Begroeting van iemand die je niet kent of in formele situaties',
    },
    example: [
      {
        korean: '안녕하세요! 반가워요.',
        translation: {
          en: 'Hello! Nice to meet you.',
          nl: 'Hallo! Aangenaam kennis te maken.',
        },
        context: {
          en: 'First meeting with a stranger',
          nl: 'Eerste ontmoeting met een vreemde',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 95,
    tags: ['greeting', 'politeness', 'survival'],
    commonMistakes: [
      {
        mistake: {
          en: 'Using casual form 안녕 with strangers or elders',
          nl: 'Casual vorm 안녕 gebruiken met vreemden of ouderen',
        },
        solution: {
          en: 'Always use 안녕하세요 (-세요 ending) with people you do not know or older people',
          nl: 'Gebruik altijd 안녕하세요 (-세요 ending) met onbekenden of oudere mensen',
        },
      },
    ],
    grammar: [
      {
        name: {
          en: '-세요 (polite honorific ending)',
          nl: '-세요 (beleefd eerbiedige ending)',
        },
        structure: '[Verb/Adjective stem] + -세요',
        explanation: {
          en: '-세요 is the politeness marker. All basic polite forms in Level 1 use this ending. It shows respect to the listener.',
          nl: '-세요 is de beleefdheidmarker. Alle basisbeleefdheidsvormen in Level 1 gebruiken deze ending.',
        },
        examples: [
          {
            korean: '감사합니다',
            translation: {
              en: 'Thank you (formal)',
              nl: 'Dank u wel (formeel)',
            },
          },
          {
            korean: '죄송합니다',
            translation: {
              en: 'I am sorry (formal)',
              nl: 'Het spijt me (formeel)',
            },
          },
        ],
      },
    ],
    isCore: true,
    registerNote: {
      en: 'Formal polite - appropriate with strangers, elders, service staff',
      nl: 'Formeel beleefd - passend met vreemden, ouderen, servicepersoneel',
    },
  },

  'greet-thanks': {
    id: 'greet-thanks',
    korean: '감사합니다',
    romanized: 'gamsahamnida',
    meaning: {
      en: 'Thank you (formal/polite)',
      nl: 'Dank je / Dank u wel',
    },
    context: {
      en: 'Expressing gratitude in polite or formal situations',
      nl: 'Dankbaarheid uiten in beleefde of formele situaties',
    },
    example: [
      {
        korean: '도움을 주셔서 감사합니다.',
        translation: {
          en: 'Thank you for helping me.',
          nl: 'Dank je dat je me hebt geholpen.',
        },
        context: {
          en: 'Someone helped you',
          nl: 'Iemand heeft je geholpen',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 90,
    tags: ['greeting', 'politeness', 'gratitude', 'survival'],
    grammar: [
      {
        name: {
          en: '-습니다 (formal polite ending)',
          nl: '-습니다 (formeel beleefd ending)',
        },
        structure: '[Verb stem] + -습니다',
        explanation: {
          en: '-습니다 is even more formal than -세요. Use in very formal situations or written Korean.',
          nl: '-습니다 is nog formeler dan -세요. Gebruik in zeer formele situaties.',
        },
      },
    ],
    isCore: true,
    registerNote: {
      en: 'Very formal - use in formal situations or written communication',
      nl: 'Zeer formeel - gebruik in formele situaties of schriftelijke communicatie',
    },
  },

  'greet-sorry': {
    id: 'greet-sorry',
    korean: '죄송합니다',
    romanized: 'joesonghamnida',
    meaning: {
      en: 'I am sorry / Excuse me (formal polite)',
      nl: 'Het spijt me / Excuseert u',
    },
    context: {
      en: 'Apologizing or getting someone\'s attention in formal situations',
      nl: 'Verontschuldigen of iemands aandacht krijgen in formele situaties',
    },
    example: [
      {
        korean: '죄송하지만 이 자리가 비어 있어요?',
        translation: {
          en: 'Excuse me, is this seat taken?',
          nl: 'Excuseert u, is deze plaats bezet?',
        },
        context: {
          en: 'Asking in a public place',
          nl: 'Vragen op een openbare plaats',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 75,
    tags: ['greeting', 'politeness', 'apology', 'survival'],
    isCore: true,
  },

  'answer-yes': {
    id: 'answer-yes',
    korean: '네',
    romanized: 'ne',
    meaning: {
      en: 'Yes',
      nl: 'Ja',
    },
    context: {
      en: 'Answering affirmatively to yes/no questions',
      nl: 'Bevestigend antwoorden op ja/nee vragen',
    },
    example: [
      {
        korean: 'Q: 한국어 할 수 있어요? A: 네, 조금 할 수 있어요.',
        translation: {
          en: 'Q: Can you speak Korean? A: Yes, I can speak a little.',
          nl: 'V: Kun je Koreaans spreken? A: Ja, ik kan een beetje spreken.',
        },
        context: {
          en: 'Answering a yes/no question',
          nl: 'Een ja/nee vraag beantwoorden',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 100,
    tags: ['response', 'basic', 'survival'],
    isCore: true,
    registerNote: {
      en: 'Works with both polite and casual questions',
      nl: 'Werkt met zowel beleefde als losse vragen',
    },
  },

  'answer-no': {
    id: 'answer-no',
    korean: '아니요',
    romanized: 'aniyo',
    meaning: {
      en: 'No',
      nl: 'Nee',
    },
    context: {
      en: 'Answering negatively to yes/no questions',
      nl: 'Ontkennend antwoorden op ja/nee vragen',
    },
    example: [
      {
        korean: 'Q: 한국에 가 봤어요? A: 아니요, 못 가 봤어요.',
        translation: {
          en: 'Q: Have you been to Korea? A: No, I have not been.',
          nl: 'V: Ben je ooit in Korea geweest? A: Nee, ik ben er niet geweest.',
        },
        context: {
          en: 'Negating past experience',
          nl: 'Vorige ervaring ontkennen',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 100,
    tags: ['response', 'basic', 'survival'],
    isCore: true,
  },

  // ========================================================================
  // WEEK 2: SELF-INTRODUCTION
  // ========================================================================

  'intro-i-am': {
    id: 'intro-i-am',
    korean: '저는 ... 예요',
    romanized: 'jeoneun ... yeyo',
    meaning: {
      en: 'I am ... (polite)',
      nl: 'Ik ben ...',
    },
    context: {
      en: 'Introducing yourself with identity, job, or nationality',
      nl: 'Jezelf voorstellen met identiteit, baan of nationaliteit',
    },
    example: [
      {
        korean: '저는 학생이에요.',
        translation: {
          en: 'I am a student.',
          nl: 'Ik ben een student.',
        },
        context: {
          en: 'Introducing your status',
          nl: 'Je status introduceren',
        },
      },
      {
        korean: '저는 John이에요.',
        translation: {
          en: 'I am John.',
          nl: 'Ik ben John.',
        },
        context: {
          en: 'Introducing your name',
          nl: 'Je naam introduceren',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 85,
    tags: ['introduction', 'self', 'sentence-structure'],
    commonMistakes: [
      {
        mistake: {
          en: 'Forgetting 은/는 (topic marker)',
          nl: '은/는 (onderwerpsmarker) vergeten',
        },
        solution: {
          en: 'In Level 1, use 저는 (I am, literally "as for me..."). The 는 marks what you\'re talking about.',
          nl: 'In Level 1, gebruik 저는. De 는 markeert waar je over praat.',
        },
      },
      {
        mistake: {
          en: 'Confusing 이에요 vs 예요 endings',
          nl: '이에요 vs 예요 endings verwarren',
        },
        solution: {
          en: 'If the word before ends with a consonant, use 이에요. If it ends with a vowel, use 예요. Ex: 학생 + 이에요 (student), but 한국 사람 + 예요 (Korean person).',
          nl: 'Eindigt het woord op medeklinker, gebruik 이에요. Op klinker, gebruik 예요.',
        },
      },
    ],
    grammar: [
      {
        name: {
          en: '은/는 (topic particle)',
          nl: '은/는 (onderwerpsdeeltje)',
        },
        structure: '[Topic] + -은/는',
        explanation: {
          en: 'Marks what you\'re talking about. 저는 = "as for me". English does not have this particle, which is why it\'s hard for learners.',
          nl: 'Markeert waar je over praat. 저는 = "wat mij betreft". Moeilijk voor Engelse sprekers.',
        },
      },
      {
        name: {
          en: '이에요/예요 (is/am)',
          nl: '이에요/예요 (ben/is)',
        },
        structure: '[Noun] + -이에요/예요',
        explanation: {
          en: 'Polite form of "to be". Choose 이에요 or 예요 based on what comes before.',
          nl: 'Beleefde vorm van "zijn". Kies 이에요 of 예요 gebaseerd op wat er voor komt.',
        },
      },
    ],
    isCore: true,
    culturalNote: {
      en: 'Self-introduction follows a pattern: Name → Nationality/Job → Additional detail. Always use polite forms.',
      nl: 'Zelfintroductie volgt een patroon: Naam → Nationaliteit/Baan → Extra detail. Gebruik altijd beleefde vormen.',
    },
  },

  'intro-from': {
    id: 'intro-from',
    korean: '...나라 사람이에요',
    romanized: '...nara sarami​eyo',
    meaning: {
      en: 'I am from ... / I am a ... (nationality)',
      nl: 'Ik ben uit ... / Ik ben een ...',
    },
    context: {
      en: 'Stating nationality or origin',
      nl: 'Nationaliteit of herkomst aangeven',
    },
    example: [
      {
        korean: '저는 미국 사람이에요.',
        translation: {
          en: 'I am American.',
          nl: 'Ik ben Amerikaan.',
        },
        context: {
          en: 'Stating your nationality',
          nl: 'Je nationaliteit aangeven',
        },
      },
      {
        korean: '저는 네덜란드 사람이에요.',
        translation: {
          en: 'I am Dutch.',
          nl: 'Ik ben Nederlands.',
        },
        context: {
          en: 'Stating you are from Netherlands',
          nl: 'Aangeven dat je uit Nederland bent',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 70,
    tags: ['introduction', 'nationality', 'self'],
    commonMistakes: [
      {
        mistake: {
          en: 'Saying "미국이에요" instead of "미국 사람이에요"',
          nl: '"미국이에요" zeggen in plaats van "미국 사람이에요"',
        },
        solution: {
          en: 'Countries need 사람 (person) to say "I am [nationality]". Just "미국이에요" means "I am America", which is nonsense.',
          nl: 'Landen hebben 사람 nodig om nationaliteit uit te drukken. Zeg altijd [Land] 사람.',
        },
      },
    ],
    isCore: true,
  },

  // ========================================================================
  // WEEK 3: ORDERING - CAFE
  // ========================================================================

  'order-coffee': {
    id: 'order-coffee',
    korean: '아메리카노 한 잔 주세요',
    romanized: 'amerikano han jan juseyo',
    meaning: {
      en: 'One Americano, please',
      nl: 'Eén Americano, alstublieft',
    },
    context: {
      en: 'Ordering one coffee at a cafe',
      nl: 'Eén koffie in een café bestellen',
    },
    example: [
      {
        korean: '카페에서: 아메리카노 한 잔 주세요.',
        translation: {
          en: 'At a cafe: One Americano, please.',
          nl: 'In een café: Eén Americano, alstublieft.',
        },
        context: {
          en: 'At the cafe counter',
          nl: 'Bij de café balie',
        },
      },
    ],
    difficulty: 'beginner',
    frequency: 80,
    tags: ['ordering', 'cafe', 'survival'],
    commonMistakes: [
      {
        mistake: {
          en: 'Wrong counter word (using 개 instead of 잔)',
          nl: 'Verkeerd teller woord (사용 개 in plaats van 잔)',
        },
        solution: {
          en: 'Use 잔 for cups/glasses of drinks. Use 개 for solid objects. Ex: 커피 한 잔, 사과 한 개.',
          nl: 'Gebruik 잔 voor kopjes/glazen. Gebruik 개 voor vaste objecten.',
        },
      },
    ],
    grammar: [
      {
        name: {
          en: '[Item] + [Native Number] + [Counter] + 주세요',
          nl: '[Item] + [Inheemse Getal] + [Teller] + 주세요',
        },
        structure: '커피 + 한 + 잔 + 주세요',
        explanation: {
          en: 'This is THE pattern for ordering in Korea. Always follow this order.',
          nl: 'Dit is HET patroon voor bestellen in Korea. Volg altijd deze volgorde.',
        },
        examples: [
          {
            korean: '콜라 두 개 주세요',
            translation: {
              en: 'Two sodas, please',
              nl: 'Twee cola\'s, alstublieft',
            },
          },
          {
            korean: '맥주 세 잔 주세요',
            translation: {
              en: 'Three beers, please',
              nl: 'Drie bieren, alstublieft',
            },
          },
        ],
      },
    ],
    isCore: true,
    pronunciationNote: {
      en: 'The "j" sound in 잔 is like the "j" in "jeans", not like "judge".',
      nl: 'De "j" klank in 잔 is als "j" in Nederlands.',
    },
  },

  // ========================================================================
  // MORE PHRASES WOULD CONTINUE HERE...
  // Each phrase object follows this same detailed structure
  // ========================================================================
}

/**
 * Export as array for easy iteration
 */
export const level1PhrasesArray = Object.values(level1Phrases)
