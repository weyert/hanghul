import type { CourseLesson, CourseLessonContent, CoursePhrase, PracticeTool } from '../../courseTypes'

type LessonEnhancement = Partial<Omit<CourseLesson, 'content'>> & {
  content?: Partial<CourseLessonContent>
}

const b = (en: string, nl: string) => ({ en, nl })

const item = (
  id: string,
  korean: string,
  romanized: string,
  en: string,
  nl: string,
  contextEn: string,
  contextNl: string,
): CoursePhrase => ({
  id,
  korean,
  romanized,
  meaning: b(en, nl),
  context: b(contextEn, contextNl),
  difficulty: 'beginner',
  frequency: 80,
  tags: ['level-1'],
  isCore: true,
})

const tool = (practiceTool: PracticeTool['tool'], en: string, nl: string, optional = true): PracticeTool => ({
  tool: practiceTool,
  purpose: b(en, nl),
  optional,
})

const checkpoint = (en: string, nl: string, verifyEn: string, verifyNl: string) => ({
  criterion: b(en, nl),
  howToVerify: b(verifyEn, verifyNl),
})

const mistake = (en: string, nl: string, whyEn: string, whyNl: string, solutionEn: string, solutionNl: string) => ({
  mistake: b(en, nl),
  whyItHappens: b(whyEn, whyNl),
  solution: b(solutionEn, solutionNl),
})

const practice = (promptEn: string, promptNl: string, answer: string, tipEn: string, tipNl: string) => ({
  prompt: b(promptEn, promptNl),
  sampleAnswer: b(answer, answer),
  tips: b(tipEn, tipNl),
})

export const level1LessonEnhancements: Record<string, LessonEnhancement> = {
  'reading-simple-words': {
    content: {
      conceptExplanation: b(
        'Reading Korean words means scanning syllable blocks from left to right, then reading each block as one sound unit. Do not spell every letter out forever; identify the block shape, read it, and move on.',
        'Koreaanse woorden lezen betekent lettergreepblokken van links naar rechts scannen en elk blok als één klankeenheid lezen. Blijf niet elke letter los spellen; herken de blokvorm, lees hem en ga door.',
      ),
      learningObjectives: [
        b('Read two- and three-syllable Korean words without romanization.', 'Lees Koreaanse woorden van twee en drie lettergrepen zonder romanisatie.'),
        b('Chunk each square block as one syllable.', 'Verwerk elk vierkant blok als één lettergreep.'),
        b('Keep final consonants attached to the syllable they close.', 'Houd slotmedeklinkers vast aan de lettergreep die ze afsluiten.'),
      ],
      modelDialogue: [
        { speaker: 'A', korean: '가방', translation: b('bag', 'tas'), note: b('Read 가 + 방, not g-a-b-a-ng letter by letter.', 'Lees 가 + 방, niet letter voor letter.') },
        { speaker: 'B', korean: '학교', translation: b('school', 'school'), note: b('학 has final ㄱ; 교 starts a new block.', '학 heeft slot-ㄱ; 교 begint een nieuw blok.') },
        { speaker: 'A', korean: '한국', translation: b('Korea', 'Korea'), note: b('한 closes with ㄴ; 국 closes with ㄱ.', '한 sluit met ㄴ; 국 sluit met ㄱ.') },
      ],
      pattern: [
        {
          name: b('Block-by-block reading', 'Blok-voor-blok lezen'),
          structure: b('[Block 1] + [Block 2] + [Block 3] -> word', '[Blok 1] + [Blok 2] + [Blok 3] -> woord'),
          explanation: b('Read each Hangul square as a syllable. Most beginner words are just a short chain of these blocks.', 'Lees elk Hangul-vierkant als een lettergreep. De meeste beginnerswoorden zijn een korte keten van zulke blokken.'),
          examples: [
            { korean: '가 + 방 = 가방', translation: b('bag', 'tas') },
            { korean: '한 + 국 = 한국', translation: b('Korea', 'Korea') },
          ],
        },
      ],
      vocabularyGroups: [
        {
          title: b('First readable words', 'Eerste leesbare woorden'),
          description: b('Use these for reading fluency, not conversation yet.', 'Gebruik deze voor leesvloeiendheid, nog niet voor gesprek.'),
          items: [
            item('word-bag', '가방', 'gabang', 'bag', 'tas', 'Common two-block word.', 'Veelvoorkomend woord met twee blokken.'),
            item('word-school', '학교', 'hakgyo', 'school', 'school', 'Shows batchim plus a new block.', 'Laat batchim plus een nieuw blok zien.'),
            item('word-korea', '한국', 'hanguk', 'Korea', 'Korea', 'Useful country word.', 'Nuttig landwoord.'),
            item('word-ramyeon', '라면', 'ramyeon', 'ramyeon', 'ramyeon', 'Common food word with ㄹ and ㅁ.', 'Veelvoorkomend eten met ㄹ en ㅁ.'),
            item('word-water', '물', 'mul', 'water', 'water', 'One-block word with final ㄹ.', 'Eén blok met slot-ㄹ.'),
          ],
        },
      ],
      guidedPractice: [
        practice('Read these aloud in order: 가방, 학교, 한국, 라면, 물.', 'Lees hardop in volgorde: 가방, 학교, 한국, 라면, 물.', '가방 / 학교 / 한국 / 라면 / 물', 'Touch each block once as you read it.', 'Raak elk blok één keer aan terwijl je leest.'),
      ],
      commonMistakes: [
        mistake('Reading 가방 as four separate letters.', '가방 als vier losse letters lezen.', 'Romanization trains you to look for letters in a line.', 'Romanisatie traint je om losse letters op een lijn te zoeken.', 'Read square blocks: 가 then 방.', 'Lees vierkante blokken: 가 en daarna 방.'),
        mistake('Dropping the final consonant in 한국.', 'De slotmedeklinker in 한국 laten vallen.', 'Learners often focus only on the top and middle of a block.', 'Leerders kijken vaak alleen naar de boven- en middenpositie.', 'Always check the bottom of each block before moving on.', 'Controleer altijd de onderkant van elk blok voordat je verdergaat.'),
      ],
      successCheckpoints: [
        checkpoint('Can read five simple words without romanization.', 'Kan vijf eenvoudige woorden zonder romanisatie lezen.', 'Read 가방, 학교, 한국, 라면, 물 aloud and identify where batchim appears.', 'Lees 가방, 학교, 한국, 라면, 물 hardop en wijs aan waar batchim staat.'),
      ],
    },
    practice: [tool('builder', 'Build the same words from syllable blocks.', 'Bouw dezelfde woorden uit lettergreepblokken.'), tool('pronounce', 'Check the word sounds by ear.', 'Controleer de woordklanken op gehoor.')],
  },

  'pronunciation-rules-signs': {
    title: b('Sound Rules & Common Signs', 'Klankregels & Veelvoorkomende Borden'),
    content: {
      concept: b('Reading what signs say and predicting common sound changes', 'Borden lezen en veelvoorkomende klankveranderingen voorspellen'),
      conceptExplanation: b('Korean writing is regular, but speech smooths sounds when blocks meet. In Level 1, learn the survival version: final consonants can sound unreleased, ㅇ is silent at the start but ng at the end, and signs are often noun stacks.', 'Koreaans schrift is regelmatig, maar spraak versoepelt klanken waar blokken elkaar raken. In Level 1 leer je de survivalversie: slotmedeklinkers kunnen kort klinken, ㅇ is stil aan het begin maar ng aan het eind, en borden zijn vaak zelfstandige-naamwoordketens.'),
      learningObjectives: [
        b('Recognize common signs like 입구, 출구, 화장실, 지하철, and 금지.', 'Herken veelvoorkomende borden zoals 입구, 출구, 화장실, 지하철 en 금지.'),
        b('Explain the two roles of ㅇ.', 'Leg de twee rollen van ㅇ uit.'),
        b('Read signs for meaning even before you can make long sentences.', 'Lees borden op betekenis voordat je lange zinnen kunt maken.'),
      ],
      modelDialogue: [
        { speaker: 'A', korean: '입구', translation: b('entrance', 'ingang'), note: b('Useful in stations and stores.', 'Nuttig in stations en winkels.') },
        { speaker: 'B', korean: '출구', translation: b('exit', 'uitgang'), note: b('구 means opening/entrance in many signs.', '구 betekent opening/ingang in veel borden.') },
        { speaker: 'A', korean: '화장실 어디예요?', translation: b('Where is the restroom?', 'Waar is het toilet?'), note: b('This phrase returns in Week 4 navigation.', 'Deze zin komt terug in Week 4 navigatie.') },
      ],
      pattern: [
        {
          name: b('Sign reading pattern', 'Bordenleespatroon'),
          structure: b('[Place/object noun] + [function noun]', '[Plaats/object] + [functie-woord]'),
          explanation: b('Many Korean signs are compact noun phrases. You do not need full grammar to read them.', 'Veel Koreaanse borden zijn compacte zelfstandige-naamwoordgroepen. Je hebt geen volledige grammatica nodig om ze te lezen.'),
          examples: [
            { korean: '화장실 = restroom', translation: b('화장 + 실, literally a room for washing/grooming.', '화장 + 실, letterlijk een ruimte voor wassen/verzorging.') },
            { korean: '지하철 = subway', translation: b('지하 + 철, underground rail.', '지하 + 철, ondergrondse spoorlijn.') },
          ],
        },
      ],
      vocabularyGroups: [
        {
          title: b('Signs to recognize', 'Borden om te herkennen'),
          items: [
            item('sign-entrance', '입구', 'ipgu', 'entrance', 'ingang', 'Look for this at buildings and stations.', 'Zoek dit bij gebouwen en stations.'),
            item('sign-exit', '출구', 'chulgu', 'exit', 'uitgang', 'Emergency and station exits.', 'Nooduitgangen en stationsuitgangen.'),
            item('sign-restroom', '화장실', 'hwajangsil', 'restroom', 'toilet', 'Essential public-space word.', 'Essentieel woord in openbare ruimtes.'),
            item('sign-subway', '지하철', 'jihacheol', 'subway', 'metro', 'Public transport sign.', 'OV-bord.'),
            item('sign-prohibited', '금지', 'geumji', 'prohibited', 'verboden', 'Appears in warnings.', 'Komt voor in waarschuwingen.'),
          ],
        },
      ],
      guidedPractice: [
        practice('You are in a station. Read the signs 입구, 출구, 화장실, 지하철 and say what each one helps you find.', 'Je bent in een station. Lees 입구, 출구, 화장실, 지하철 en zeg wat elk bord helpt vinden.', '입구 = entrance, 출구 = exit, 화장실 = restroom, 지하철 = subway', 'Meaning first, perfect pronunciation second.', 'Eerst betekenis, perfecte uitspraak daarna.'),
      ],
      commonMistakes: [
        mistake('Expecting every sign to be a full sentence.', 'Verwachten dat elk bord een volledige zin is.', 'English signs often use short phrases too, but learners look for grammar in Korean.', 'Ook Nederlandse borden zijn vaak kort, maar leerders zoeken in Koreaans naar grammatica.', 'Treat signs as labels first.', 'Behandel borden eerst als labels.'),
      ],
      successCheckpoints: [
        checkpoint('Can read five essential signs and explain ㅇ initial/final behavior.', 'Kan vijf essentiële borden lezen en begin-/eindgedrag van ㅇ uitleggen.', 'Point to ㅇ in 입구 and 출구, then compare it with the final ㅇ in 화장실.', 'Wijs ㅇ aan in 입구 en 출구 en vergelijk met eind-ㅇ in 화장실.'),
      ],
    },
    practice: [tool('vocabulary', 'Review sign words.', 'Herhaal bordwoorden.'), tool('pronounce', 'Hear common sign pronunciation.', 'Luister naar uitspraak van borden.')],
  },

  'confidence-reading-review': {
    content: {
      conceptExplanation: b('This review turns decoding into speed. You are not learning new grammar; you are proving that Hangul no longer blocks you from Korean.', 'Deze herhaling maakt van decoderen snelheid. Je leert geen nieuwe grammatica; je bewijst dat Hangul je Koreaans niet meer blokkeert.'),
      learningObjectives: [
        b('Read familiar words in under one second per syllable.', 'Lees bekende woorden in minder dan één seconde per lettergreep.'),
        b('Recover when you misread a final consonant.', 'Herstel wanneer je een slotmedeklinker verkeerd leest.'),
        b('Use Hangul-first reading before checking romanization.', 'Lees eerst Hangul voordat je romanisatie controleert.'),
      ],
      modelDialogue: [
        { speaker: 'A', korean: '한국어 읽을 수 있어요.', translation: b('I can read Korean.', 'Ik kan Koreaans lezen.'), note: b('A confidence sentence: long enough to feel real.', 'Een vertrouwenszin: lang genoeg om echt te voelen.') },
        { speaker: 'B', korean: '천천히 읽어요.', translation: b('Read slowly.', 'Lees langzaam.'), note: b('Slow is fine if it is accurate.', 'Langzaam is prima als het nauwkeurig is.') },
      ],
      pattern: [
        {
          name: b('Fluency loop', 'Vloeiendheidslus'),
          structure: b('Read -> check bottom consonant -> reread faster', 'Lees -> controleer slotmedeklinker -> lees sneller opnieuw'),
          explanation: b('Accuracy comes first, then speed. Rereading the same short set builds automatic recognition.', 'Eerst nauwkeurigheid, daarna snelheid. Dezelfde korte set herlezen bouwt automatische herkenning.'),
          examples: [{ korean: '한국어 / 화장실 / 감사합니다', translation: b('Read once slowly, once naturally.', 'Lees één keer langzaam, één keer natuurlijk.') }],
        },
      ],
      vocabularyGroups: [
        { title: b('Review set', 'Herhalingsset'), items: [
          item('review-korean-language', '한국어', 'hangugeo', 'Korean language', 'Koreaanse taal', 'A core identity word.', 'Een kernwoord voor identiteit.'),
          item('review-thanks', '감사합니다', 'gamsahamnida', 'thank you', 'dank u wel', 'Long polite phrase to read as chunks.', 'Lange beleefde zin om in stukken te lezen.'),
          item('review-restroom', '화장실', 'hwajangsil', 'restroom', 'toilet', 'Public-space survival word.', 'Survivalwoord voor openbare ruimtes.'),
        ] },
      ],
      guidedPractice: [
        practice('Read 한국어, 화장실, 감사합니다 three times: slow, normal, then without looking at the notes.', 'Lees 한국어, 화장실, 감사합니다 drie keer: langzaam, normaal, dan zonder naar de notities te kijken.', '한국어 / 화장실 / 감사합니다', 'Do not chase speed if the batchim disappears.', 'Jaag niet op snelheid als batchim verdwijnt.'),
      ],
      commonMistakes: [
        mistake('Calling slow reading failure.', 'Langzaam lezen als falen zien.', 'Beginners compare themselves to native speech too early.', 'Beginners vergelijken zich te vroeg met moedertaalsprekers.', 'For this week, accurate block reading is success.', 'Deze week is nauwkeurig bloklezen succes.'),
      ],
      successCheckpoints: [
        checkpoint('Can read a short Hangul review set twice with fewer errors the second time.', 'Kan een korte Hangul-herhalingsset twee keer lezen met minder fouten de tweede keer.', 'Record yourself or use the audio buttons, then reread the same set.', 'Neem jezelf op of gebruik de audioknoppen en lees dezelfde set opnieuw.'),
      ],
    },
    practice: [tool('quiz', 'Check reading recognition.', 'Controleer leesherkenning.'), tool('pronounce', 'Practice long polite phrases.', 'Oefen lange beleefde zinnen.')],
  },

  'self-intro-identity': {
    content: {
      conceptExplanation: b('저는 marks the topic: “as for me.” 이에요/예요 gives identity: student, teacher, Dutch person, tourist. This is the first sentence pattern you can reuse everywhere.', '저는 markeert het onderwerp: “wat mij betreft.” 이에요/예요 geeft identiteit: student, docent, Nederlander, toerist. Dit is je eerste herbruikbare zinspatroon.'),
      learningObjectives: [
        b('Use 저는 before your identity sentence.', 'Gebruik 저는 voor je identiteitszin.'),
        b('Choose 이에요 after a consonant and 예요 after a vowel.', 'Kies 이에요 na een medeklinker en 예요 na een klinker.'),
        b('Introduce name and role politely.', 'Stel naam en rol beleefd voor.'),
      ],
      modelDialogue: [
        { speaker: 'A', korean: '안녕하세요. 저는 민수예요.', translation: b('Hello. I am Minsu.', 'Hallo. Ik ben Minsu.'), note: b('민수 ends in a vowel sound, so 예요.', '민수 eindigt op een klinkerklank, dus 예요.') },
        { speaker: 'B', korean: '저는 학생이에요.', translation: b('I am a student.', 'Ik ben student.'), note: b('학생 ends in final ㅇ, so 이에요.', '학생 eindigt op slot-ㅇ, dus 이에요.') },
      ],
      pattern: [
        {
          name: b('Identity sentence', 'Identiteitszin'),
          structure: b('저는 + [name/role] + 이에요/예요', '저는 + [naam/rol] + 이에요/예요'),
          explanation: b('Use 이에요 when the word before ends in a final consonant. Use 예요 after a vowel.', 'Gebruik 이에요 wanneer het woord ervoor eindigt op een slotmedeklinker. Gebruik 예요 na een klinker.'),
          examples: [
            { korean: '저는 학생이에요.', translation: b('I am a student.', 'Ik ben student.') },
            { korean: '저는 마리아예요.', translation: b('I am Maria.', 'Ik ben Maria.') },
          ],
        },
      ],
      vocabularyGroups: [
        { title: b('Identity words', 'Identiteitswoorden'), items: [
          item('identity-student', '학생', 'haksaeng', 'student', 'student', 'Safe self-introduction role.', 'Veilige rol bij voorstellen.'),
          item('identity-teacher', '선생님', 'seonsaengnim', 'teacher', 'docent', 'Polite title for teachers.', 'Beleefde titel voor docenten.'),
          item('identity-tourist', '관광객', 'gwangwanggaek', 'tourist', 'toerist', 'Useful travel identity.', 'Nuttige reisidentiteit.'),
          item('identity-person', '사람', 'saram', 'person', 'persoon', 'Used for nationality.', 'Gebruikt bij nationaliteit.'),
        ] },
      ],
      guidedPractice: [
        practice('Introduce yourself with a name and one role.', 'Stel jezelf voor met een naam en één rol.', '안녕하세요. 저는 [name]예요. 저는 학생이에요.', 'Use your real name; keep 학생 if you do not know another role.', 'Gebruik je echte naam; houd 학생 als je geen andere rol kent.'),
      ],
      commonMistakes: [
        mistake('Dropping 저는 because English does not need it.', '저는 weglaten omdat Nederlands het niet nodig heeft.', 'Korean likes marking the topic clearly in beginner self-introductions.', 'Koreaans markeert in beginnersvoorstellingen graag duidelijk het onderwerp.', 'Keep 저는 until the pattern feels automatic.', 'Houd 저는 totdat het patroon automatisch voelt.'),
      ],
      successCheckpoints: [
        checkpoint('Can say a two-sentence polite self-introduction.', 'Kan een beleefde zelfintroductie van twee zinnen zeggen.', 'Say hello, name, and role without romanization.', 'Zeg hallo, naam en rol zonder romanisatie.'),
      ],
    },
    practice: [tool('vocabulary', 'Review identity words.', 'Herhaal identiteitswoorden.'), tool('builder', 'Build 저는 sentences.', 'Bouw zinnen met 저는.')],
  },

  'nationality-country': {
    content: {
      conceptExplanation: b('Korean usually says “country person” for nationality: 네덜란드 사람, 미국 사람, 한국 사람. Add 저는 before it and 이에요 after it to make a full polite sentence.', 'Koreaans zegt voor nationaliteit meestal “land-persoon”: 네덜란드 사람, 미국 사람, 한국 사람. Zet 저는 ervoor en 이에요 erachter voor een volledige beleefde zin.'),
      learningObjectives: [
        b('Name your country in Korean.', 'Noem je land in het Koreaans.'),
        b('Use [country] 사람이에요 for nationality.', 'Gebruik [land] 사람이에요 voor nationaliteit.'),
        b('Ask and answer where someone is from at recognition level.', 'Vraag en antwoord op herkenningsniveau waar iemand vandaan komt.'),
      ],
      modelDialogue: [
        { speaker: 'A', korean: '어느 나라 사람이에요?', translation: b('What country are you from?', 'Uit welk land komt u?'), note: b('Recognition phrase; you can answer even if you do not produce it perfectly yet.', 'Herkenningszin; je kunt antwoorden ook als je hem nog niet perfect produceert.') },
        { speaker: 'B', korean: '저는 네덜란드 사람이에요.', translation: b('I am Dutch.', 'Ik ben Nederlands.'), note: b('네덜란드 + 사람 + 이에요.', '네덜란드 + 사람 + 이에요.') },
      ],
      pattern: [
        {
          name: b('Nationality pattern', 'Nationaliteitspatroon'),
          structure: b('저는 + [country] + 사람 + 이에요', '저는 + [land] + 사람 + 이에요'),
          explanation: b('Do not say “I am Netherlands.” Add 사람 to mean a person from that country.', 'Zeg niet “ik ben Nederland.” Voeg 사람 toe om persoon uit dat land te betekenen.'),
          examples: [
            { korean: '저는 한국 사람이에요.', translation: b('I am Korean.', 'Ik ben Koreaans.') },
            { korean: '저는 미국 사람이에요.', translation: b('I am American.', 'Ik ben Amerikaans.') },
          ],
        },
      ],
      vocabularyGroups: [
        { title: b('Countries and people', 'Landen en mensen'), items: [
          item('country-korea', '한국', 'hanguk', 'Korea', 'Korea', 'Country name.', 'Landnaam.'),
          item('country-netherlands', '네덜란드', 'nedeollandeu', 'Netherlands', 'Nederland', 'Useful for Dutch learners.', 'Nuttig voor Nederlandse leerders.'),
          item('country-usa', '미국', 'miguk', 'United States', 'Verenigde Staten', 'Common nationality word.', 'Veelvoorkomend nationaliteitswoord.'),
          item('country-japan', '일본', 'ilbon', 'Japan', 'Japan', 'Neighboring country word.', 'Buurlandwoord.'),
        ] },
      ],
      guidedPractice: [
        practice('Answer: 어느 나라 사람이에요?', 'Antwoord op: 어느 나라 사람이에요?', '저는 네덜란드 사람이에요.', 'Swap 네덜란드 for your country if needed.', 'Vervang 네덜란드 door je eigen land indien nodig.'),
      ],
      commonMistakes: [
        mistake('Saying 저는 네덜란드예요 for nationality.', '저는 네덜란드예요 zeggen voor nationaliteit.', 'The country alone means “I am the Netherlands.”', 'Alleen het land betekent “ik ben Nederland.”', 'Use 네덜란드 사람이에요.', 'Gebruik 네덜란드 사람이에요.'),
      ],
      successCheckpoints: [
        checkpoint('Can introduce name, role, and nationality in three polite sentences.', 'Kan naam, rol en nationaliteit in drie beleefde zinnen introduceren.', 'Say 안녕하세요, 저는 [name]예요, 저는 [country] 사람이에요.', 'Zeg 안녕하세요, 저는 [naam]예요, 저는 [land] 사람이에요.'),
      ],
    },
    practice: [tool('vocabulary', 'Review country words.', 'Herhaal landwoorden.'), tool('quiz', 'Check identity sentence patterns.', 'Controleer identiteitszinnen.')],
  },
}

const compactContent = (
  concept: ReturnType<typeof b>,
  whyItMatters: ReturnType<typeof b>,
  objectives: ReturnType<typeof b>[],
  modelDialogue: CourseLessonContent['modelDialogue'],
  patternName: ReturnType<typeof b>,
  structure: ReturnType<typeof b>,
  explanation: ReturnType<typeof b>,
  vocabularyTitle: ReturnType<typeof b>,
  vocabularyItems: CoursePhrase[],
  practicePrompt: ReturnType<typeof b>,
  sampleAnswer: string,
  practiceTip: ReturnType<typeof b>,
  commonMistake: ReturnType<typeof mistake>,
  successCheckpoint: ReturnType<typeof checkpoint>,
): CourseLessonContent => ({
  concept,
  conceptExplanation: explanation,
  whyItMatters,
  learningObjectives: objectives,
  modelDialogue,
  pattern: [
    {
      name: patternName,
      structure,
      explanation,
      examples: modelDialogue?.map((line) => ({
        korean: line.korean,
        translation: line.translation,
      })),
    },
  ],
  vocabularyGroups: [{ title: vocabularyTitle, items: vocabularyItems }],
  guidedPractice: [
    {
      prompt: practicePrompt,
      sampleAnswer: b(sampleAnswer, sampleAnswer),
      tips: practiceTip,
    },
  ],
  commonMistakes: [commonMistake],
  successCheckpoints: [successCheckpoint],
})

Object.assign(level1LessonEnhancements, {
  'pointing-objects': {
    content: compactContent(
      b('This/that object words', 'Dit/dat-objectwoorden'),
      b('You can survive many unknown-object moments by pointing politely and asking what something is.', 'Je kunt veel momenten met onbekende objecten oplossen door beleefd te wijzen en te vragen wat iets is.'),
      [b('Use 이거 for this thing near you.', 'Gebruik 이거 voor dit ding dichtbij jou.'), b('Use 그거 for that thing near the listener.', 'Gebruik 그거 voor dat ding bij de luisteraar.'), b('Ask 이거 뭐예요? politely.', 'Vraag beleefd 이거 뭐예요?')],
      [{ speaker: 'A', korean: '이거 뭐예요?', translation: b('What is this?', 'Wat is dit?'), note: b('Use while pointing near yourself.', 'Gebruik terwijl je dichtbij jezelf wijst.') }, { speaker: 'B', korean: '그거 물이에요.', translation: b('That is water.', 'Dat is water.') }],
      b('Pointing question', 'Aanwijsvraag'),
      b('[이거/그거/저거] + 뭐예요?', '[이거/그거/저거] + 뭐예요?'),
      b('이거 is near me, 그거 is near you, 저거 is over there. Add 뭐예요 to ask what it is.', '이거 is bij mij, 그거 is bij jou, 저거 is daar verder weg. Voeg 뭐예요 toe om te vragen wat het is.'),
      b('Pointing words', 'Aanwijswoorden'),
      [item('point-this', '이거', 'igeo', 'this thing', 'dit', 'Object near speaker.', 'Object dichtbij spreker.'), item('point-that-you', '그거', 'geugeo', 'that thing', 'dat bij jou', 'Object near listener.', 'Object dichtbij luisteraar.'), item('point-that-there', '저거', 'jeogeo', 'that thing over there', 'dat daar', 'Object away from both people.', 'Object ver van beiden.'), item('point-what-is', '뭐예요', 'mwoyeyo', 'what is it?', 'wat is het?', 'Polite object question.', 'Beleefde objectvraag.')],
      b('Ask what this is, then answer “that is water.”', 'Vraag wat dit is en antwoord daarna “dat is water.”'),
      '이거 뭐예요? 그거 물이에요.',
      b('Keep your gesture and word aligned.', 'Laat je gebaar en woord overeenkomen.'),
      mistake('Using 이거 for everything.', '이거 voor alles gebruiken.', 'Beginners memorize the first pointing word and ignore distance.', 'Beginners onthouden het eerste aanwijzende woord en negeren afstand.', 'Use 이/그/저 by distance: here/there/over there.', 'Gebruik 이/그/저 op afstand: hier/daar/ver daar.'),
      checkpoint('Can choose 이거, 그거, or 저거 in three pointing scenes.', 'Kan 이거, 그거 of 저거 kiezen in drie aanwijssituaties.', 'Point near yourself, near a partner, and far away; say the matching Korean word.', 'Wijs bij jezelf, bij een partner en ver weg; zeg het passende Koreaanse woord.'),
    ),
    practice: [tool('builder', 'Build pointing questions.', 'Bouw aanwijsvragen.'), tool('vocabulary', 'Review object words.', 'Herhaal objectwoorden.')],
  },

  'pointing-locations': {
    content: compactContent(
      b('Here/there location words', 'Hier/daar-locatiewoorden'),
      b('Location words let you ask where things are before you know full direction grammar.', 'Locatiewoorden laten je vragen waar dingen zijn voordat je volledige richtinggrammatica kent.'),
      [b('Use 여기, 거기, 저기 for here/there/over there.', 'Gebruik 여기, 거기, 저기 voor hier/daar/ginds.'), b('Ask 어디예요 for where is it?', 'Vraag 어디예요 voor waar is het?'), b('Recognize restroom/exit location questions.', 'Herken toilet-/uitgangsvragen.')],
      [{ speaker: 'A', korean: '화장실 어디예요?', translation: b('Where is the restroom?', 'Waar is het toilet?') }, { speaker: 'B', korean: '저기예요.', translation: b('It is over there.', 'Het is daar verderop.') }],
      b('Location question', 'Locatievraag'),
      b('[Place] + 어디예요? -> 여기/거기/저기예요', '[Plaats] + 어디예요? -> 여기/거기/저기예요'),
      b('Ask for the place, then understand a pointing answer. 예요 attaches to 여기/거기/저기 to make a polite answer.', 'Vraag naar de plaats en begrijp daarna een aanwijzend antwoord. 예요 komt achter 여기/거기/저기 voor een beleefd antwoord.'),
      b('Location words', 'Locatiewoorden'),
      [item('loc-here', '여기', 'yeogi', 'here', 'hier', 'Near speaker.', 'Dichtbij spreker.'), item('loc-there', '거기', 'geogi', 'there', 'daar', 'Near listener/known place.', 'Dichtbij luisteraar/bekende plek.'), item('loc-over-there', '저기', 'jeogi', 'over there', 'daar verderop', 'Visible but away.', 'Zichtbaar maar verder weg.'), item('loc-restroom', '화장실', 'hwajangsil', 'restroom', 'toilet', 'Survival location.', 'Survivallocatie.')],
      b('Ask where the restroom is and answer over there.', 'Vraag waar het toilet is en antwoord daar verderop.'),
      '화장실 어디예요? 저기예요.',
      b('어디 asks for place; 뭐 asks for identity.', '어디 vraagt naar plaats; 뭐 vraagt naar identiteit.'),
      mistake('Answering a where-question with 이거.', 'Een waar-vraag beantwoorden met 이거.', 'Object and place pointing words look conceptually similar.', 'Object- en plaatsaanwijswoorden lijken conceptueel op elkaar.', 'For places, use 여기/거기/저기.', 'Voor plaatsen gebruik je 여기/거기/저기.'),
      checkpoint('Can ask and answer one location question.', 'Kan één locatievraag stellen en beantwoorden.', 'Use 화장실 어디예요? and answer 여기예요/저기예요.', 'Gebruik 화장실 어디예요? en antwoord 여기예요/저기예요.'),
    ),
    practice: [tool('vocabulary', 'Review location words.', 'Herhaal locatiewoorden.'), tool('pronounce', 'Practice 어디예요 rhythm.', 'Oefen het ritme van 어디예요.')],
  },

  'native-numbers-basics': {
    content: compactContent(
      b('Native Korean numbers 1-10', 'Inheemse Koreaanse getallen 1-10'),
      b('Native numbers are used for counted things, people, age, and hours, so they power many practical requests.', 'Inheemse getallen worden gebruikt voor dingen, mensen, leeftijd en uren, dus ze dragen veel praktische verzoeken.'),
      [b('Recognize 하나 through 열.', 'Herken 하나 tot en met 열.'), b('Use shortened forms 한, 두, 세 before counters.', 'Gebruik verkorte vormen 한, 두, 세 voor tellers.'), b('Choose Native numbers for items and drinks.', 'Kies inheemse getallen voor dingen en drankjes.')],
      [{ speaker: 'A', korean: '하나, 둘, 셋.', translation: b('One, two, three.', 'Eén, twee, drie.') }, { speaker: 'B', korean: '커피 한 잔 주세요.', translation: b('One coffee, please.', 'Eén koffie, alstublieft.') }],
      b('Native number use', 'Gebruik van inheemse getallen'),
      b('[Native number] + [counter]', '[Inheems getal] + [teller]'),
      b('Use Native Korean for counting everyday objects. Before counters, 하나/둘/셋 become 한/두/세.', 'Gebruik inheems Koreaans om alledaagse objecten te tellen. Voor tellers worden 하나/둘/셋: 한/두/세.'),
      b('Native numbers', 'Inheemse getallen'),
      [item('native-1', '하나', 'hana', 'one', 'één', 'Standalone one.', 'Los getal één.'), item('native-2', '둘', 'dul', 'two', 'twee', 'Standalone two.', 'Los getal twee.'), item('native-3', '셋', 'set', 'three', 'drie', 'Standalone three.', 'Los getal drie.'), item('native-10', '열', 'yeol', 'ten', 'tien', 'Native ten.', 'Inheems tien.')],
      b('Count three objects, then order one coffee.', 'Tel drie objecten en bestel daarna één koffie.'),
      '하나, 둘, 셋. 커피 한 잔 주세요.',
      b('Say 하나 alone, but 한 before 잔 or 개.', 'Zeg 하나 los, maar 한 voor 잔 of 개.'),
      mistake('Using 일 for one item.', '일 gebruiken voor één ding.', 'Sino-Korean 일 also means one, but not for ordinary counted items.', 'Sino-Koreaans 일 betekent ook één, maar niet voor gewone getelde dingen.', 'Use 한 개 or 한 잔 for one counted object/drink.', 'Gebruik 한 개 of 한 잔 voor één geteld object/drankje.'),
      checkpoint('Can count 1-10 and make one item request.', 'Kan 1-10 tellen en één verzoek met item maken.', 'Say 하나-열, then 이거 한 개 주세요.', 'Zeg 하나-열 en daarna 이거 한 개 주세요.'),
    ),
    practice: [tool('counting', 'Drill Native Korean numbers.', 'Dril inheemse getallen.'), tool('quiz', 'Choose Native vs Sino situations.', 'Kies inheems of Sino per situatie.')],
  },

  'sino-numbers': {
    content: compactContent(
      b('Sino-Korean numbers for prices, dates, and codes', 'Sino-Koreaanse getallen voor prijzen, datums en codes'),
      b('You need Sino-Korean to understand prices, phone numbers, dates, minutes, floors, and transport lines.', 'Je hebt Sino-Koreaans nodig voor prijzen, telefoonnummers, datums, minuten, verdiepingen en metrolijnen.'),
      [b('Recognize 일 to 십.', 'Herken 일 tot 십.'), b('Build 11-99 with tens plus ones.', 'Bouw 11-99 met tientallen plus eenheden.'), b('Use Sino numbers with 원.', 'Gebruik Sino-getallen met 원.')],
      [{ speaker: 'A', korean: '일, 이, 삼, 사, 오.', translation: b('One, two, three, four, five.', 'Eén, twee, drie, vier, vijf.') }, { speaker: 'B', korean: '오천 원이에요.', translation: b('It is 5,000 won.', 'Het is 5.000 won.') }],
      b('Sino number building', 'Sino-getallen bouwen'),
      b('[ten] + [one] / [number] + 원', '[tiental] + [eenheid] / [getal] + 원'),
      b('Sino-Korean numbers combine predictably: 십이 is 12, 이십 is 20, 이십삼 is 23. Prices add 원.', 'Sino-Koreaanse getallen combineren voorspelbaar: 십이 is 12, 이십 is 20, 이십삼 is 23. Prijzen krijgen 원.'),
      b('Sino numbers', 'Sino-getallen'),
      [item('sino-1', '일', 'il', 'one', 'één', 'Sino one.', 'Sino één.'), item('sino-2', '이', 'i', 'two', 'twee', 'Sino two.', 'Sino twee.'), item('sino-3', '삼', 'sam', 'three', 'drie', 'Sino three.', 'Sino drie.'), item('sino-10', '십', 'sip', 'ten', 'tien', 'Sino ten.', 'Sino tien.'), item('won', '원', 'won', 'Korean won', 'Koreaanse won', 'Currency unit.', 'Munteenheid.')],
      b('Say 12, 20, 23, and 5,000 won.', 'Zeg 12, 20, 23 en 5.000 won.'),
      '십이, 이십, 이십삼, 오천 원',
      b('Do not use Native Korean for prices.', 'Gebruik geen inheems Koreaans voor prijzen.'),
      mistake('Using Native numbers for money.', 'Inheemse getallen gebruiken voor geld.', 'Both systems mean numbers, but Korean assigns them to different contexts.', 'Beide systemen betekenen getallen, maar Koreaans wijst ze aan verschillende contexten toe.', 'Money, dates, phone numbers, minutes: Sino-Korean.', 'Geld, datums, telefoonnummers, minuten: Sino-Koreaans.'),
      checkpoint('Can build five Sino-Korean numbers and one price.', 'Kan vijf Sino-Koreaanse getallen en één prijs bouwen.', 'Say 1, 2, 10, 12, 23, and 5,000 won.', 'Zeg 1, 2, 10, 12, 23 en 5.000 won.'),
    ),
    practice: [tool('counting', 'Practice Sino-Korean numbers.', 'Oefen Sino-Koreaanse getallen.')],
  },

  'money-prices': {
    content: compactContent(
      b('Asking and understanding prices', 'Prijzen vragen en begrijpen'),
      b('Prices are one of the first real listening tests in Korea. You need the question and the number system together.', 'Prijzen zijn een van de eerste echte luistertests in Korea. Je hebt de vraag en het getalsysteem samen nodig.'),
      [b('Ask 얼마예요?', 'Vraag 얼마예요?'), b('Recognize 천 and 만 in common prices.', 'Herken 천 en 만 in gewone prijzen.'), b('Pay with 카드 or 현금 at recognition level.', 'Betaal met 카드 of 현금 op herkenningsniveau.')],
      [{ speaker: 'A', korean: '이거 얼마예요?', translation: b('How much is this?', 'Hoeveel kost dit?') }, { speaker: 'B', korean: '오천 원이에요.', translation: b('It is 5,000 won.', 'Het is 5.000 won.') }, { speaker: 'A', korean: '카드 돼요?', translation: b('Can I pay by card?', 'Kan ik met kaart betalen?') }],
      b('Price question', 'Prijsvraag'),
      b('[Item] + 얼마예요? -> [Sino number] + 원이에요', '[Item] + 얼마예요? -> [Sino-getal] + 원이에요'),
      b('얼마 asks “how much.” Use it with pointing words or item names. Prices use Sino-Korean numbers.', '얼마 vraagt “hoeveel.” Gebruik het met aanwijzende woorden of itemnamen. Prijzen gebruiken Sino-Koreaanse getallen.'),
      b('Money words', 'Geldwoorden'),
      [item('money-how-much', '얼마예요', 'eolmayeyo', 'how much is it?', 'hoeveel kost het?', 'Price question.', 'Prijsvraag.'), item('money-thousand', '천', 'cheon', 'thousand', 'duizend', 'Common price unit.', 'Veelvoorkomende prijseenheid.'), item('money-ten-thousand', '만', 'man', 'ten thousand', 'tienduizend', 'Important Korean number unit.', 'Belangrijke Koreaanse getalseenheid.'), item('money-card', '카드', 'kadeu', 'card', 'kaart', 'Payment method.', 'Betaalmiddel.'), item('money-cash', '현금', 'hyeongeum', 'cash', 'contant geld', 'Payment method.', 'Betaalmiddel.')],
      b('Ask the price of this item and ask if card is okay.', 'Vraag de prijs van dit ding en vraag of kaart oké is.'),
      '이거 얼마예요? 카드 돼요?',
      b('돼요? is recognition-level here: “does it work / is it okay?”', '돼요? is hier herkenningsniveau: “werkt het / is het oké?”'),
      mistake('Reading 10,000 as “ten thousand” but not recognizing 만.', '10.000 als “tienduizend” lezen maar 만 niet herkennen.', 'Korean groups large numbers differently from English/Dutch.', 'Koreaans groepeert grote getallen anders dan Nederlands/Engels.', 'Memorize 만 as a survival price unit early.', 'Memoriseer 만 vroeg als survival-prijseenheid.'),
      checkpoint('Can ask a price and understand three common prices.', 'Kan een prijs vragen en drie gewone prijzen begrijpen.', 'Use 이거 얼마예요? and read 삼천 원, 오천 원, 만 원.', 'Gebruik 이거 얼마예요? en lees 삼천 원, 오천 원, 만 원.'),
    ),
    practice: [tool('counting', 'Practice prices.', 'Oefen prijzen.'), tool('vocabulary', 'Review payment words.', 'Herhaal betaalwoorden.')],
  },
})

Object.assign(level1LessonEnhancements, {
  'cafe-ordering': {
    content: compactContent(
      b('Cafe ordering script', 'Café-bestelscript'),
      b('Cafe orders are predictable: greeting, item, quantity, please, then answer small follow-up questions.', 'Cafébestellingen zijn voorspelbaar: groet, item, hoeveelheid, alstublieft, daarna kleine vervolgvragen beantwoorden.'),
      [b('Order one drink with 한 잔 주세요.', 'Bestel één drankje met 한 잔 주세요.'), b('Recognize hot/iced and size questions.', 'Herken warm/koud- en formaatvragen.'), b('Close the exchange with 감사합니다.', 'Sluit de uitwisseling met 감사합니다 af.')],
      [{ speaker: 'A', korean: '아이스 아메리카노 한 잔 주세요.', translation: b('One iced Americano, please.', 'Eén iced Americano, alstublieft.') }, { speaker: 'B', korean: '네, 감사합니다.', translation: b('Yes, thank you.', 'Ja, dank u wel.') }],
      b('Drink order', 'Drankbestelling'),
      b('[Drink] + 한/두 + 잔 + 주세요', '[Drankje] + 한/두 + 잔 + 주세요'),
      b('Drinks use the counter 잔. Add 주세요 to make the request polite and safe.', 'Drankjes gebruiken de teller 잔. Voeg 주세요 toe voor een beleefd en veilig verzoek.'),
      b('Cafe words', 'Caféwoorden'),
      [item('cafe-iced', '아이스', 'aiseu', 'iced', 'ijs/koud', 'Cafe modifier.', 'Café-aanpassing.'), item('cafe-hot', '따뜻한', 'ttatteuthan', 'hot/warm', 'warm', 'Drink modifier.', 'Drankaanpassing.'), item('cafe-americano', '아메리카노', 'amerikano', 'Americano', 'Americano', 'Common cafe order.', 'Veelvoorkomende cafébestelling.'), item('cafe-latte', '라테', 'rate', 'latte', 'latte', 'Common cafe order.', 'Veelvoorkomende cafébestelling.')],
      b('Order one iced Americano and thank the cashier.', 'Bestel één iced Americano en bedank de kassamedewerker.'),
      '아이스 아메리카노 한 잔 주세요. 감사합니다.',
      b('Do not translate “please” separately; 주세요 carries the request.', 'Vertaal “alstublieft” niet apart; 주세요 draagt het verzoek.'),
      mistake('Using 개 for coffee.', '개 gebruiken voor koffie.', '개 is a general item counter, but drinks use 잔.', '개 is een algemene teller, maar drankjes gebruiken 잔.', 'Say 커피 한 잔, not 커피 한 개.', 'Zeg 커피 한 잔, niet 커피 한 개.'),
      checkpoint('Can complete a one-drink cafe order politely.', 'Kan één drankbestelling beleefd afronden.', 'Say greeting, order, and thanks without romanization.', 'Zeg groet, bestelling en dank zonder romanisatie.'),
    ),
    practice: [tool('vocabulary', 'Review cafe drink words.', 'Herhaal cafédranken.'), tool('pronounce', 'Practice the full order aloud.', 'Oefen de volledige bestelling hardop.')],
  },

  'restaurant-ordering': {
    content: compactContent(
      b('Restaurant ordering and checkout', 'Restaurantbestellen en afrekenen'),
      b('Restaurants require pointing, ordering, asking for water, and asking for the bill. You can handle this with a small set of polite chunks.', 'Restaurants vragen om aanwijzen, bestellen, water vragen en de rekening vragen. Dat lukt met een kleine set beleefde chunks.'),
      [b('Order food with 주세요.', 'Bestel eten met 주세요.'), b('Ask for water with 물 주세요.', 'Vraag water met 물 주세요.'), b('Ask for the bill with 계산서 주세요.', 'Vraag de rekening met 계산서 주세요.')],
      [{ speaker: 'A', korean: '비빔밥 하나 주세요.', translation: b('One bibimbap, please.', 'Eén bibimbap, alstublieft.') }, { speaker: 'A', korean: '물 주세요.', translation: b('Water, please.', 'Water, alstublieft.') }, { speaker: 'A', korean: '계산서 주세요.', translation: b('The bill, please.', 'De rekening, alstublieft.') }],
      b('Restaurant request chain', 'Restaurantverzoekketen'),
      b('[Food] + 하나/한 개 + 주세요 -> 물 주세요 -> 계산서 주세요', '[Eten] + 하나/한 개 + 주세요 -> 물 주세요 -> 계산서 주세요'),
      b('Use complete polite chunks. In restaurants, pointing plus 주세요 is often enough for beginner survival.', 'Gebruik volledige beleefde chunks. In restaurants is wijzen plus 주세요 vaak genoeg voor beginnersurvival.'),
      b('Restaurant words', 'Restaurantwoorden'),
      [item('food-bibimbap', '비빔밥', 'bibimbap', 'bibimbap', 'bibimbap', 'Common dish.', 'Veelvoorkomend gerecht.'), item('food-water', '물', 'mul', 'water', 'water', 'Essential request.', 'Essentieel verzoek.'), item('food-menu', '메뉴', 'menyu', 'menu', 'menu', 'Restaurant object.', 'Restaurantobject.'), item('food-bill', '계산서', 'gyesanseo', 'bill/check', 'rekening', 'Checkout word.', 'Afrekenwoord.')],
      b('Order one bibimbap, ask for water, then ask for the bill.', 'Bestel één bibimbap, vraag water en vraag daarna de rekening.'),
      '비빔밥 하나 주세요. 물 주세요. 계산서 주세요.',
      b('하나 can be used when the counter is omitted for a menu item in beginner survival speech.', '하나 kan gebruikt worden wanneer de teller bij een menu-item wordt weggelaten in beginnersurvivaltaal.'),
      mistake('Waiting to know perfect grammar before ordering.', 'Wachten op perfecte grammatica voordat je bestelt.', 'Restaurant interactions feel high-pressure.', 'Restaurantinteracties voelen spannend.', 'Use short polite chunks and pointing. That is enough for Level 1.', 'Gebruik korte beleefde chunks en wijzen. Dat is genoeg voor Level 1.'),
      checkpoint('Can run a three-step restaurant script.', 'Kan een restaurant-script van drie stappen uitvoeren.', 'Say order, water request, and bill request aloud.', 'Zeg bestelling, waterverzoek en rekeningverzoek hardop.'),
    ),
    practice: [tool('vocabulary', 'Review restaurant words.', 'Herhaal restaurantwoorden.'), tool('builder', 'Build 주세요 requests.', 'Bouw 주세요-verzoeken.')],
  },

  'questions-and-repair': {
    content: compactContent(
      b('Repair phrases when conversation breaks', 'Herstelfrasen wanneer gesprek vastloopt'),
      b('Real beginner conversations fail often. Repair Korean lets you slow the other person down instead of switching immediately to English.', 'Echte beginnersgesprekken lopen vaak vast. Herstel-Koreaans laat je de ander vertragen in plaats van direct naar Engels te schakelen.'),
      [b('Ask someone to repeat.', 'Vraag iemand te herhalen.'), b('Ask someone to speak slowly.', 'Vraag iemand langzaam te spreken.'), b('Say you do not understand politely.', 'Zeg beleefd dat je het niet begrijpt.')],
      [{ speaker: 'A', korean: '다시 말해 주세요.', translation: b('Please say it again.', 'Zeg het alstublieft nog een keer.') }, { speaker: 'A', korean: '천천히 말해 주세요.', translation: b('Please speak slowly.', 'Spreek alstublieft langzaam.') }, { speaker: 'A', korean: '잘 모르겠어요.', translation: b('I do not really understand.', 'Ik begrijp het niet goed.') }],
      b('Repair request', 'Herstelverzoek'),
      b('[다시/천천히] + 말해 주세요', '[다시/천천히] + 말해 주세요'),
      b('말해 주세요 means “please say/speak.” Add 다시 for again or 천천히 for slowly.', '말해 주세요 betekent “zeg/spreek alstublieft.” Voeg 다시 toe voor opnieuw of 천천히 voor langzaam.'),
      b('Repair words', 'Herstelwoorden'),
      [item('repair-again', '다시', 'dasi', 'again', 'opnieuw', 'Repair adverb.', 'Herstelbijwoord.'), item('repair-slowly', '천천히', 'cheoncheonhi', 'slowly', 'langzaam', 'Repair adverb.', 'Herstelbijwoord.'), item('repair-say', '말해 주세요', 'malhae juseyo', 'please say/speak', 'zeg/spreek alstublieft', 'Polite repair request.', 'Beleefd herstelverzoek.'), item('repair-dont-know', '잘 모르겠어요', 'jal moreugesseoyo', 'I do not really know/understand', 'ik weet/begrijp het niet goed', 'Soft confusion phrase.', 'Zachte verwarringszin.')],
      b('Ask someone to repeat slowly, then say you do not understand.', 'Vraag iemand langzaam te herhalen en zeg daarna dat je het niet begrijpt.'),
      '다시 천천히 말해 주세요. 잘 모르겠어요.',
      b('Use these before panic-switching to English.', 'Gebruik deze voordat je in paniek naar Engels schakelt.'),
      mistake('Saying 네 when you did not understand.', '네 zeggen terwijl je het niet begreep.', '네 feels polite, but it can falsely confirm understanding.', '네 voelt beleefd, maar kan begrip ten onrechte bevestigen.', 'Use 다시 말해 주세요 or 잘 모르겠어요.', 'Gebruik 다시 말해 주세요 of 잘 모르겠어요.'),
      checkpoint('Can use two repair phrases from memory.', 'Kan twee herstelfrasen uit het hoofd gebruiken.', 'Respond to a fast Korean line with 천천히 말해 주세요 and 다시 말해 주세요.', 'Reageer op een snelle Koreaanse zin met 천천히 말해 주세요 en 다시 말해 주세요.'),
    ),
    practice: [tool('pronounce', 'Practice repair rhythm.', 'Oefen herstelritme.'), tool('quiz', 'Choose the right repair phrase.', 'Kies de juiste herstelfrase.')],
  },

  'telling-time': {
    content: compactContent(
      b('Time with hours and minutes', 'Tijd met uren en minuten'),
      b('Time combines both number systems: Native Korean for hours, Sino-Korean for minutes. This is one of the highest-value number contrasts.', 'Tijd combineert beide getalsystemen: inheems Koreaans voor uren, Sino-Koreaans voor minuten. Dit is een van de belangrijkste getalcontrasten.'),
      [b('Use 시 for hour and 분 for minute.', 'Gebruik 시 voor uur en 분 voor minuut.'), b('Use Native numbers for hours.', 'Gebruik inheemse getallen voor uren.'), b('Use Sino numbers for minutes.', 'Gebruik Sino-getallen voor minuten.')],
      [{ speaker: 'A', korean: '세 시예요.', translation: b('It is three o’clock.', 'Het is drie uur.') }, { speaker: 'B', korean: '세 시 십 분이에요.', translation: b('It is 3:10.', 'Het is 3:10.') }],
      b('Korean time pattern', 'Koreaans tijdspatroon'),
      b('[Native hour] + 시 + [Sino minute] + 분', '[Inheems uur] + 시 + [Sino-minuut] + 분'),
      b('Hours use Native Korean shortened forms: 한 시, 두 시, 세 시. Minutes use Sino-Korean: 십 분, 삼십 분.', 'Uren gebruiken inheemse verkorte vormen: 한 시, 두 시, 세 시. Minuten gebruiken Sino-Koreaans: 십 분, 삼십 분.'),
      b('Time words', 'Tijdwoorden'),
      [item('time-hour', '시', 'si', 'hour/o’clock', 'uur', 'Time counter for hours.', 'Tijdteller voor uren.'), item('time-minute', '분', 'bun', 'minute', 'minuut', 'Time counter for minutes.', 'Tijdteller voor minuten.'), item('time-now', '지금', 'jigeum', 'now', 'nu', 'Time word.', 'Tijdwoord.'), item('time-today', '오늘', 'oneul', 'today', 'vandaag', 'Date/time word.', 'Datum-/tijdwoord.')],
      b('Say 1:00, 2:30, and 3:10.', 'Zeg 1:00, 2:30 en 3:10.'),
      '한 시, 두 시 삼십 분, 세 시 십 분',
      b('Hours and minutes use different number systems.', 'Uren en minuten gebruiken verschillende getalsystemen.'),
      mistake('Using Sino numbers for hours.', 'Sino-getallen voor uren gebruiken.', 'Minutes use Sino, so learners overgeneralize.', 'Minuten gebruiken Sino, dus leerders generaliseren te veel.', 'Use Native for hours: 한 시, 두 시, 세 시.', 'Gebruik inheems voor uren: 한 시, 두 시, 세 시.'),
      checkpoint('Can say three times with correct number systems.', 'Kan drie tijden met juiste getalsystemen zeggen.', 'Produce 1:00, 2:30, and 3:10 in Korean.', 'Produceer 1:00, 2:30 en 3:10 in het Koreaans.'),
    ),
    practice: [tool('counting', 'Practice hours and minutes.', 'Oefen uren en minuten.')],
  },

  'level-1-review-capstone': {
    content: compactContent(
      b('Level 1 survival integration', 'Level 1 survival-integratie'),
      b('The capstone proves that you can combine reading, politeness, questions, numbers, ordering, repair, and time in one realistic flow.', 'De capstone bewijst dat je lezen, beleefdheid, vragen, getallen, bestellen, herstel en tijd kunt combineren in één realistische flow.'),
      [b('Complete a multi-step survival scenario.', 'Rond een meerstaps-survivalscenario af.'), b('Use both number systems in context.', 'Gebruik beide getalsystemen in context.'), b('Recover from one misunderstanding politely.', 'Herstel één misverstand beleefd.')],
      [{ speaker: 'A', korean: '안녕하세요. 아이스 아메리카노 한 잔 주세요.', translation: b('Hello. One iced Americano, please.', 'Hallo. Eén iced Americano, alstublieft.') }, { speaker: 'B', korean: '오천 원이에요.', translation: b('It is 5,000 won.', 'Het is 5.000 won.') }, { speaker: 'A', korean: '다시 말해 주세요. 카드 돼요?', translation: b('Please say that again. Can I pay by card?', 'Zeg dat alstublieft nog een keer. Kan ik met kaart betalen?') }],
      b('Survival scenario chain', 'Survivalscenarioketen'),
      b('greet -> ask/order -> understand number -> repair -> close', 'groet -> vraag/bestel -> begrijp getal -> herstel -> sluit af'),
      b('A real interaction is not one grammar pattern. It is a chain of small safe chunks used in the right order.', 'Een echte interactie is niet één grammaticapatroon. Het is een keten van kleine veilige chunks in de juiste volgorde.'),
      b('Capstone phrases', 'Capstonezinnen'),
      [item('capstone-hello', '안녕하세요', 'annyeonghaseyo', 'hello', 'hallo', 'Opening.', 'Opening.'), item('capstone-order', '한 잔 주세요', 'han jan juseyo', 'one cup please', 'één beker alstublieft', 'Ordering chunk.', 'Bestelchunk.'), item('capstone-price', '오천 원', 'ocheon won', '5,000 won', '5.000 won', 'Price chunk.', 'Prijschunk.'), item('capstone-repeat', '다시 말해 주세요', 'dasi malhae juseyo', 'please repeat', 'herhaal alstublieft', 'Repair chunk.', 'Herstelchunk.')],
      b('Run the cafe capstone: greet, order one iced Americano, ask price/card, repair once, thank them.', 'Doe de café-capstone: groet, bestel één iced Americano, vraag prijs/kaart, herstel één keer, bedank.'),
      '안녕하세요. 아이스 아메리카노 한 잔 주세요. 이거 얼마예요? 다시 말해 주세요. 카드 돼요? 감사합니다.',
      b('Use chunks. Do not stop to analyze every particle during the performance.', 'Gebruik chunks. Stop tijdens de uitvoering niet om elk deeltje te analyseren.'),
      mistake('Treating review as passive rereading.', 'Herhaling als passief herlezen behandelen.', 'Review feels safer than speaking.', 'Herhalen voelt veiliger dan spreken.', 'Perform the whole script aloud and check what breaks.', 'Voer het hele script hardop uit en controleer wat stukloopt.'),
      checkpoint('Can complete one five-turn survival scenario.', 'Kan één survival-scenario van vijf beurten afronden.', 'Use greeting, order, price/card question, repair, and thanks without romanization.', 'Gebruik groet, bestelling, prijs/kaartvraag, herstel en dank zonder romanisatie.'),
    ),
    practice: [tool('quiz', 'Run Level 1 review checks.', 'Doe Level 1-herhalingschecks.'), tool('pronounce', 'Practice the capstone script aloud.', 'Oefen het capstonescript hardop.')],
  },
})

const makeLesson = (
  id: string,
  week: number,
  day: number[],
  title: ReturnType<typeof b>,
  focus: ReturnType<typeof b>,
  outcome: ReturnType<typeof b>,
  content: CourseLessonContent,
  practiceTools: PracticeTool[] = [],
): CourseLesson => ({
  id,
  week,
  day,
  title,
  focus,
  outcome,
  content,
  phraseIds: [],
  practice: practiceTools,
})

export const level1AdditionalLessons: CourseLesson[] = [
  makeLesson(
    'simple-questions-pointing',
    4,
    [3],
    b('Simple Questions', 'Eenvoudige Vragen'),
    b('Ask what and where with polite intonation', 'Vraag wat en waar met beleefde intonatie'),
    b('Ask simple survival questions', 'Eenvoudige survivalvragen stellen'),
    {
      concept: b('Question words with polite endings', 'Vraagwoorden met beleefde uitgangen'),
      conceptExplanation: b('In beginner Korean, many questions use the same sentence ending as statements. Your question word and rising intonation do the work.', 'In beginner-Koreaans gebruiken veel vragen dezelfde uitgang als mededelingen. Het vraagwoord en stijgende intonatie doen het werk.'),
      whyItMatters: b('Questions turn vocabulary into usable conversation.', 'Vragen maken van woordenschat bruikbaar gesprek.'),
      learningObjectives: [b('Use 뭐예요 for “what is it?”', 'Gebruik 뭐예요 voor “wat is het?”'), b('Use 어디예요 for “where is it?”', 'Gebruik 어디예요 voor “waar is het?”'), b('Ask one question while pointing politely.', 'Stel één vraag terwijl je beleefd aanwijst.')],
      modelDialogue: [
        { speaker: 'A', korean: '이거 뭐예요?', translation: b('What is this?', 'Wat is dit?'), note: b('이거 points to an object near you.', '이거 wijst naar een object dichtbij jou.') },
        { speaker: 'B', korean: '화장실 어디예요?', translation: b('Where is the restroom?', 'Waar is het toilet?') },
      ],
      pattern: [{ name: b('Question frame', 'Vraagframe'), structure: b('[Pointing word/place] + 뭐예요/어디예요?', '[Aanwijswoord/plaats] + 뭐예요/어디예요?'), explanation: b('Use 뭐 for identity and 어디 for location.', 'Gebruik 뭐 voor identiteit en 어디 voor locatie.'), examples: [{ korean: '이거 뭐예요?', translation: b('What is this?', 'Wat is dit?') }, { korean: '출구 어디예요?', translation: b('Where is the exit?', 'Waar is de uitgang?') }] }],
      vocabularyGroups: [{ title: b('Question words', 'Vraagwoorden'), items: [item('q-what', '뭐', 'mwo', 'what', 'wat', 'Object identity question word.', 'Vraagwoord voor objectidentiteit.'), item('q-where', '어디', 'eodi', 'where', 'waar', 'Location question word.', 'Vraagwoord voor locatie.'), item('q-this', '이거', 'igeo', 'this thing', 'dit ding', 'Near speaker.', 'Dichtbij spreker.'), item('q-that', '저거', 'jeogeo', 'that thing over there', 'dat daar', 'Far from speaker/listener.', 'Ver van spreker/luisteraar.')] }],
      guidedPractice: [practice('Point at an unknown item and ask what it is. Then ask where the exit is.', 'Wijs naar een onbekend object en vraag wat het is. Vraag daarna waar de uitgang is.', '이거 뭐예요? 출구 어디예요?', 'Keep the ending polite: 예요.', 'Houd de uitgang beleefd: 예요.')],
      commonMistakes: [mistake('Using 뭐 for location.', '뭐 gebruiken voor locatie.', 'Both are question words, but they ask different things.', 'Beide zijn vraagwoorden, maar ze vragen iets anders.', 'Use 어디 for where.', 'Gebruik 어디 voor waar.')],
      successCheckpoints: [checkpoint('Can ask one what-question and one where-question.', 'Kan één wat-vraag en één waar-vraag stellen.', 'Produce 이거 뭐예요? and 화장실 어디예요? from memory.', 'Produceer 이거 뭐예요? en 화장실 어디예요? uit je hoofd.')],
    },
    [tool('builder', 'Build short question frames.', 'Bouw korte vraagframes.'), tool('pronounce', 'Practice rising question intonation.', 'Oefen stijgende vraagintonatie.')],
  ),

  makeLesson(
    'counters-practical',
    5,
    [2],
    b('Counters for Items and Cups', 'Tellers voor Dingen en Bekers'),
    b('Use 개 and 잔 with Native Korean numbers', 'Gebruik 개 en 잔 met inheemse getallen'),
    b('Count objects and drinks politely', 'Objecten en drankjes beleefd tellen'),
    {
      concept: b('Native number + counter phrases', 'Inheems getal + teller-zinnen'),
      conceptExplanation: b('Korean does not usually count nouns directly. Use a counter after the number: 한 개 for one item, 두 잔 for two cups.', 'Koreaans telt zelfstandige naamwoorden meestal niet direct. Gebruik een teller na het getal: 한 개 voor één ding, 두 잔 voor twee bekers/glazen.'),
      whyItMatters: b('Counters are required for ordering, shopping, and asking for quantities.', 'Tellers zijn nodig voor bestellen, winkelen en hoeveelheden vragen.'),
      learningObjectives: [b('Use 한/두/세 before counters.', 'Gebruik 한/두/세 voor tellers.'), b('Choose 개 for general items and 잔 for drinks.', 'Kies 개 voor algemene dingen en 잔 voor drankjes.'), b('Build [item] + [number-counter] + 주세요.', 'Bouw [item] + [getal-teller] + 주세요.')],
      modelDialogue: [{ speaker: 'A', korean: '물 두 잔 주세요.', translation: b('Two waters, please.', 'Twee glazen water, alstublieft.') }, { speaker: 'B', korean: '이거 한 개 주세요.', translation: b('One of these, please.', 'Eén hiervan, alstublieft.') }],
      pattern: [{ name: b('Counter request', 'Tellerverzoek'), structure: b('[Item] + [Native number] + [counter] + 주세요', '[Item] + [inheems getal] + [teller] + 주세요'), explanation: b('Use the shortened forms 한, 두, 세 before counters, not 하나, 둘, 셋.', 'Gebruik de verkorte vormen 한, 두, 세 voor tellers, niet 하나, 둘, 셋.'), examples: [{ korean: '커피 한 잔 주세요.', translation: b('One coffee, please.', 'Eén koffie, alstublieft.') }, { korean: '김밥 두 개 주세요.', translation: b('Two gimbap, please.', 'Twee gimbap, alstublieft.') }] }],
      vocabularyGroups: [{ title: b('Counters', 'Tellers'), items: [item('counter-item', '개', 'gae', 'general item counter', 'algemene teller', 'For objects/items.', 'Voor objecten/dingen.'), item('counter-cup', '잔', 'jan', 'cup/glass counter', 'teller voor beker/glas', 'For drinks.', 'Voor drankjes.'), item('num-one-counter', '한', 'han', 'one before counter', 'één voor teller', 'Short form of 하나.', 'Korte vorm van 하나.'), item('num-two-counter', '두', 'du', 'two before counter', 'twee voor teller', 'Short form of 둘.', 'Korte vorm van 둘.'), item('num-three-counter', '세', 'se', 'three before counter', 'drie voor teller', 'Short form of 셋.', 'Korte vorm van 셋.')] }],
      guidedPractice: [practice('Order two waters and one of this item.', 'Bestel twee glazen water en één van dit ding.', '물 두 잔 주세요. 이거 한 개 주세요.', 'Use 잔 for water, 개 for objects.', 'Gebruik 잔 voor water, 개 voor objecten.')],
      commonMistakes: [mistake('Saying 하나 잔 instead of 한 잔.', '하나 잔 zeggen in plaats van 한 잔.', 'The standalone number changes before counters.', 'Het losse getal verandert voor tellers.', 'Memorize 한 잔, 두 잔, 세 잔 as chunks.', 'Memoriseer 한 잔, 두 잔, 세 잔 als stukjes.')],
      successCheckpoints: [checkpoint('Can build three quantity requests with 개 and 잔.', 'Kan drie hoeveelheidsverzoeken bouwen met 개 en 잔.', 'Say one drink, two items, and three drinks using 주세요.', 'Zeg één drankje, twee dingen en drie drankjes met 주세요.')],
    },
    [tool('counting', 'Practice Native Korean quantities.', 'Oefen inheemse hoeveelheden.'), tool('vocabulary', 'Review counters.', 'Herhaal tellers.')],
  ),

  makeLesson('number-system-choice', 6, [3], b('Native vs Sino Number Choice', 'Inheems vs Sino Getalkeuze'), b('Choose the right number system by situation', 'Kies het juiste getalsysteem per situatie'), b('Stop guessing between number systems', 'Stop met gokken tussen getalsystemen'), compactContent(
    b('Number system decision rule', 'Beslisregel voor getalsystemen'),
    b('The same number can be said two ways. The context tells you which one to use.', 'Hetzelfde getal kan op twee manieren gezegd worden. De context vertelt welke je gebruikt.'),
    [b('Use Native for items, people, age, and hours.', 'Gebruik inheems voor dingen, mensen, leeftijd en uren.'), b('Use Sino for money, dates, phone numbers, minutes, and floors.', 'Gebruik Sino voor geld, datums, telefoonnummers, minuten en verdiepingen.'), b('Explain your choice for five scenarios.', 'Leg je keuze uit voor vijf situaties.')],
    [{ speaker: 'A', korean: '커피 두 잔 주세요.', translation: b('Two coffees, please.', 'Twee koffies, alstublieft.') }, { speaker: 'B', korean: '오천 원이에요.', translation: b('It is 5,000 won.', 'Het is 5.000 won.') }],
    b('Decision pattern', 'Beslispatroon'),
    b('items/age/hours = Native · money/dates/minutes = Sino', 'dingen/leeftijd/uren = inheems · geld/datums/minuten = Sino'),
    b('Do not memorize this as grammar trivia. Attach each number system to a real situation.', 'Memoriseer dit niet als grammaticaweetje. Koppel elk getalsysteem aan een echte situatie.'),
    b('Choice examples', 'Keuzevoorbeelden'),
    [item('choice-two-cups', '두 잔', 'du jan', 'two cups', 'twee bekers', 'Native plus drink counter.', 'Inheems plus drankteller.'), item('choice-5000-won', '오천 원', 'ocheon won', '5,000 won', '5.000 won', 'Sino plus money.', 'Sino plus geld.'), item('choice-three-oclock', '세 시', 'se si', 'three o’clock', 'drie uur', 'Native plus hour.', 'Inheems plus uur.'), item('choice-ten-minutes', '십 분', 'sip bun', 'ten minutes', 'tien minuten', 'Sino plus minute.', 'Sino plus minuut.')],
    b('Choose the system for: two coffees, 5,000 won, three o’clock, ten minutes.', 'Kies het systeem voor: twee koffies, 5.000 won, drie uur, tien minuten.'),
    '두 잔, 오천 원, 세 시, 십 분',
    b('Hours are Native, but minutes are Sino.', 'Uren zijn inheems, maar minuten zijn Sino.'),
    mistake('Using one system everywhere.', 'Eén systeem overal gebruiken.', 'It feels simpler, but Korean listeners expect context-based number choice.', 'Het voelt eenvoudiger, maar Koreaanse luisteraars verwachten contextkeuze.', 'Ask: am I counting objects or reading a code/price/date?', 'Vraag: tel ik objecten of lees ik een code/prijs/datum?'),
    checkpoint('Can choose Native or Sino for five scenarios.', 'Kan inheems of Sino kiezen voor vijf situaties.', 'Classify items, money, age, minutes, and dates.', 'Classificeer dingen, geld, leeftijd, minuten en datums.'),
  ), [tool('quiz', 'Practice number-system choice.', 'Oefen getalsysteemkeuze.'), tool('counting', 'Review both number systems.', 'Herhaal beide getalsystemen.')]),

  makeLesson('cafe-variations-sizes', 7, [2], b('Cafe Variations & Sizes', 'Cafévariaties & Formaten'), b('Handle iced/hot and size follow-ups', 'Reageer op ijs/warm- en formaatvragen'), b('Customize a cafe order', 'Pas een cafébestelling aan'), compactContent(
    b('Cafe modifiers', 'Café-aanpassingen'),
    b('After your basic order, staff may ask about temperature, size, or takeaway. Recognition matters as much as production.', 'Na je basisbestelling kan personeel vragen naar temperatuur, formaat of meenemen. Herkenning is net zo belangrijk als productie.'),
    [b('Use 아이스 and 따뜻한 for drink temperature.', 'Gebruik 아이스 en 따뜻한 voor dranktemperatuur.'), b('Recognize 작은/큰 size choices.', 'Herken 작은/큰 formaatkeuzes.'), b('Ask for takeaway with 포장해 주세요.', 'Vraag meenemen met 포장해 주세요.')],
    [{ speaker: 'A', korean: '아이스 라테 한 잔 주세요.', translation: b('One iced latte, please.', 'Eén iced latte, alstublieft.') }, { speaker: 'B', korean: '포장이에요?', translation: b('Is it takeaway?', 'Is het om mee te nemen?') }, { speaker: 'A', korean: '네, 포장해 주세요.', translation: b('Yes, takeaway please.', 'Ja, graag meenemen.') }],
    b('Modified order', 'Aangepaste bestelling'),
    b('[temperature/size] + [drink] + 한 잔 + 주세요', '[temperatuur/formaat] + [drank] + 한 잔 + 주세요'),
    b('Put modifiers before the drink name. Keep the order chunk intact.', 'Zet aanpassingen vóór de dranknaam. Houd de bestelchunk intact.'),
    b('Cafe modifiers', 'Café-aanpassingen'),
    [item('size-small', '작은', 'jageun', 'small', 'klein', 'Size modifier.', 'Formaatwoord.'), item('size-large', '큰', 'keun', 'large', 'groot', 'Size modifier.', 'Formaatwoord.'), item('takeaway', '포장', 'pojang', 'takeaway/to-go', 'meenemen', 'Cafe/restaurant option.', 'Café-/restaurantoptie.'), item('please-pack', '포장해 주세요', 'pojanghae juseyo', 'to go, please', 'graag meenemen', 'Takeaway request.', 'Meeneemverzoek.')],
    b('Order one large iced latte to go.', 'Bestel één grote iced latte om mee te nemen.'),
    '큰 아이스 라테 한 잔 주세요. 포장해 주세요.',
    b('큰 comes before the drink; 포장해 주세요 can come after.', '큰 komt vóór het drankje; 포장해 주세요 kan erna.'),
    mistake('Putting size after 주세요.', 'Formaat na 주세요 zetten.', 'English often adds details later.', 'In Nederlands/Engels voeg je details vaak later toe.', 'Put modifiers before the item in the order chunk.', 'Zet aanpassingen vóór het item in de bestelchunk.'),
    checkpoint('Can produce one customized cafe order.', 'Kan één aangepaste cafébestelling produceren.', 'Include temperature, drink, quantity, and takeaway.', 'Gebruik temperatuur, drank, hoeveelheid en meenemen.'),
  ), [tool('vocabulary', 'Review cafe modifiers.', 'Herhaal café-aanpassingen.'), tool('pronounce', 'Practice longer cafe orders.', 'Oefen langere cafébestellingen.')]),

  makeLesson('convenience-checkout', 8, [1], b('Convenience Store Checkout', 'Afrekenen in de Gemakswinkel'), b('Handle bags, card, receipt, and polite checkout', 'Regel tas, kaart, bon en beleefd afrekenen'), b('Complete a convenience-store purchase', 'Rond een aankoop in de gemakswinkel af'), compactContent(
    b('Checkout micro-script', 'Afreken-miniscript'),
    b('Convenience stores are fast. You need recognition phrases for bag, receipt, card, and yes/no answers.', 'Gemakswinkels gaan snel. Je hebt herkenningszinnen nodig voor tas, bon, kaart en ja/nee-antwoorden.'),
    [b('Recognize 봉투 and 영수증.', 'Herken 봉투 en 영수증.'), b('Ask if card works.', 'Vraag of kaart werkt.'), b('Answer yes/no politely.', 'Antwoord beleefd ja/nee.')],
    [{ speaker: 'B', korean: '봉투 필요하세요?', translation: b('Do you need a bag?', 'Heeft u een tas nodig?') }, { speaker: 'A', korean: '아니요, 괜찮아요.', translation: b('No, it is okay.', 'Nee, het is oké.') }, { speaker: 'A', korean: '카드 돼요?', translation: b('Can I pay by card?', 'Kan ik met kaart betalen?') }],
    b('Checkout answers', 'Afrekenantwoorden'),
    b('네/아니요 + 괜찮아요 · 카드 돼요?', '네/아니요 + 괜찮아요 · 카드 돼요?'),
    b('Use short polite answers. 괜찮아요 can refuse an offered bag or receipt softly.', 'Gebruik korte beleefde antwoorden. 괜찮아요 kan een aangeboden tas of bon zacht weigeren.'),
    b('Checkout words', 'Afrekenwoorden'),
    [item('checkout-bag', '봉투', 'bongtu', 'bag', 'tas', 'Checkout offer.', 'Aanbod bij afrekenen.'), item('checkout-receipt', '영수증', 'yeongsujeung', 'receipt', 'bon', 'Checkout offer.', 'Aanbod bij afrekenen.'), item('checkout-needed', '필요하세요', 'piryohaseyo', 'do you need?', 'heeft u nodig?', 'Recognition phrase from staff.', 'Herkenningszin van personeel.'), item('checkout-card-ok', '카드 돼요?', 'kadeu dwaeyo', 'does card work?', 'kan kaart?', 'Payment question.', 'Betaalvraag.')],
    b('Refuse a bag and ask to pay by card.', 'Weiger een tas en vraag met kaart te betalen.'),
    '아니요, 괜찮아요. 카드 돼요?',
    b('You do not need to understand every word to answer 봉투 필요하세요?', 'Je hoeft niet elk woord te begrijpen om op 봉투 필요하세요? te antwoorden.'),
    mistake('Answering 네 automatically to every checkout question.', 'Automatisch 네 antwoorden op elke afrekenvraag.', 'Fast staff speech makes learners panic-confirm.', 'Snelle personeelsspraak laat leerders in paniek bevestigen.', 'Listen for 봉투 or 영수증 before choosing 네/아니요.', 'Luister naar 봉투 of 영수증 voordat je 네/아니요 kiest.'),
    checkpoint('Can handle bag/card/receipt checkout prompts.', 'Kan tas/kaart/bon-vragen bij afrekenen aan.', 'Recognize 봉투, 영수증, 카드 and answer appropriately.', 'Herken 봉투, 영수증, 카드 en antwoord passend.'),
  ), [tool('vocabulary', 'Review checkout words.', 'Herhaal afrekenwoorden.')]),

  makeLesson('asking-directions', 8, [2], b('Asking Directions', 'Richting Vragen'), b('Ask where places are and understand near/inside/in front', 'Vraag waar plekken zijn en begrijp dichtbij/binnen/ervoor'), b('Navigate a public space politely', 'Navigeer beleefd door een openbare ruimte'), compactContent(
    b('Location descriptions', 'Locatiebeschrijvingen'),
    b('Directions start with 어디예요 and a few location nouns. Even one understood word can get you moving.', 'Richting vragen begint met 어디예요 en een paar locatiewoorden. Zelfs één begrepen woord kan je verder helpen.'),
    [b('Ask where a place is.', 'Vraag waar een plek is.'), b('Recognize 앞, 옆, 안.', 'Herken 앞, 옆, 안.'), b('Use 저기예요 as a pointing answer.', 'Gebruik 저기예요 als aanwijzend antwoord.')],
    [{ speaker: 'A', korean: '지하철역 어디예요?', translation: b('Where is the subway station?', 'Waar is het metrostation?') }, { speaker: 'B', korean: '저기 앞에 있어요.', translation: b('It is over there in front.', 'Het is daar verderop vooraan.') }],
    b('Place + where', 'Plaats + waar'),
    b('[Place] + 어디예요? -> [location word] + 있어요', '[Plaats] + 어디예요? -> [locatiewoord] + 있어요'),
    b('있어요 means “exists/is located.” Direction answers often end with 있어요.', '있어요 betekent “bestaat/is gelegen.” Richtingantwoorden eindigen vaak met 있어요.'),
    b('Direction words', 'Richtingswoorden'),
    [item('dir-front', '앞', 'ap', 'front', 'voor', 'Relative location.', 'Relatieve locatie.'), item('dir-side', '옆', 'yeop', 'beside', 'naast', 'Relative location.', 'Relatieve locatie.'), item('dir-inside', '안', 'an', 'inside', 'binnen', 'Relative location.', 'Relatieve locatie.'), item('dir-station', '지하철역', 'jihacheollyeok', 'subway station', 'metrostation', 'Navigation place.', 'Navigatieplek.')],
    b('Ask where the subway station is.', 'Vraag waar het metrostation is.'),
    '지하철역 어디예요?',
    b('역 means station; 지하철역 is subway station.', '역 betekent station; 지하철역 is metrostation.'),
    mistake('Expecting full sentence directions immediately.', 'Direct volledige richtingzinnen verwachten.', 'Learners want exact routes, but Level 1 starts with location chunks.', 'Leerders willen exacte routes, maar Level 1 begint met locatiechunks.', 'Catch the place word plus 앞/옆/안/저기 first.', 'Vang eerst het plaatswoord plus 앞/옆/안/저기.'),
    checkpoint('Can ask where a station/restroom/exit is.', 'Kan vragen waar station/toilet/uitgang is.', 'Produce 지하철역 어디예요?, 화장실 어디예요?, 출구 어디예요?', 'Produceer 지하철역 어디예요?, 화장실 어디예요?, 출구 어디예요?'),
  ), [tool('vocabulary', 'Review direction words.', 'Herhaal richtingswoorden.'), tool('pronounce', 'Practice 어디예요 questions.', 'Oefen 어디예요-vragen.')]),

  makeLesson('transit-navigation', 8, [3], b('Transit Navigation', 'Navigeren met OV'), b('Read subway lines, exits, and simple station words', 'Lees metrolijnen, uitgangen en eenvoudige stationswoorden'), b('Find your way through stations', 'Vind je weg door stations'), compactContent(
    b('Station reading', 'Stationslezen'),
    b('Transit signs combine Hangul reading, Sino numbers, and location words. You do not need long grammar to navigate.', 'OV-borden combineren Hangul lezen, Sino-getallen en locatiewoorden. Je hebt geen lange grammatica nodig om te navigeren.'),
    [b('Read 호선 for subway line.', 'Lees 호선 voor metrolijn.'), b('Read 출구 for exit.', 'Lees 출구 voor uitgang.'), b('Use Sino numbers for line and exit numbers.', 'Gebruik Sino-getallen voor lijn- en uitgangsnummers.')],
    [{ speaker: 'A', korean: '2호선 어디예요?', translation: b('Where is Line 2?', 'Waar is lijn 2?') }, { speaker: 'B', korean: '3번 출구예요.', translation: b('It is Exit 3.', 'Het is uitgang 3.') }],
    b('Transit labels', 'OV-labels'),
    b('[Sino number] + 호선 / [Sino number] + 번 출구', '[Sino-getal] + 호선 / [Sino-getal] + 번 출구'),
    b('Transit uses label numbers, so use Sino-Korean. 호선 means line; 번 marks a numbered item.', 'OV gebruikt labelnummers, dus gebruik Sino-Koreaans. 호선 betekent lijn; 번 markeert een genummerd item.'),
    b('Transit words', 'OV-woorden'),
    [item('transit-line', '호선', 'hoseon', 'subway line', 'metrolijn', 'Line number suffix.', 'Achtervoegsel voor lijnnummer.'), item('transit-exit-number', '번 출구', 'beon chulgu', 'numbered exit', 'genummerde uitgang', 'Station exit label.', 'Stationsuitganglabel.'), item('transit-platform', '승강장', 'seunggangjang', 'platform', 'perron', 'Station word.', 'Stationswoord.'), item('transit-transfer', '환승', 'hwanseung', 'transfer', 'overstap', 'Transit action.', 'OV-actie.')],
    b('Ask for Line 2 and identify Exit 3.', 'Vraag naar lijn 2 en identificeer uitgang 3.'),
    '2호선 어디예요? 3번 출구예요.',
    b('Read written numerals with Sino-Korean in transit labels.', 'Lees geschreven cijfers met Sino-Koreaans in OV-labels.'),
    mistake('Using Native numbers for subway lines.', 'Inheemse getallen voor metrolijnen gebruiken.', 'Learners remember Native from counters.', 'Leerders herinneren inheems van tellers.', 'Labels and codes use Sino-Korean.', 'Labels en codes gebruiken Sino-Koreaans.'),
    checkpoint('Can read a subway line and numbered exit.', 'Kan een metrolijn en genummerde uitgang lezen.', 'Explain 2호선 and 3번 출구.', 'Leg 2호선 en 3번 출구 uit.'),
  ), [tool('vocabulary', 'Review transit words.', 'Herhaal OV-woorden.'), tool('counting', 'Practice label numbers.', 'Oefen labelnummers.')]),

  makeLesson('dates-days', 10, [2], b('Days and Dates', 'Dagen en Datums'), b('Use months, dates, and weekdays in simple plans', 'Gebruik maanden, datums en weekdagen in eenvoudige plannen'), b('Understand basic calendar information', 'Begrijp basisagenda-informatie'), compactContent(
    b('Calendar Korean', 'Agenda-Koreaans'),
    b('Dates use Sino-Korean numbers with 월 for month and 일 for day. Weekdays are fixed words ending in 요일.', 'Datums gebruiken Sino-Koreaanse getallen met 월 voor maand en 일 voor dag. Weekdagen zijn vaste woorden die eindigen op 요일.'),
    [b('Read 월 and 일 for month/day.', 'Lees 월 en 일 voor maand/dag.'), b('Recognize common weekdays.', 'Herken veelvoorkomende weekdagen.'), b('Say today/tomorrow at recognition level.', 'Zeg vandaag/morgen op herkenningsniveau.')],
    [{ speaker: 'A', korean: '오늘은 월요일이에요.', translation: b('Today is Monday.', 'Vandaag is maandag.') }, { speaker: 'B', korean: '3월 15일이에요.', translation: b('It is March 15.', 'Het is 15 maart.') }],
    b('Date pattern', 'Datumpatroon'),
    b('[Sino month] + 월 + [Sino day] + 일', '[Sino-maand] + 월 + [Sino-dag] + 일'),
    b('Calendar labels use Sino-Korean. 3월 is March; 15일 is the fifteenth day.', 'Agendalabels gebruiken Sino-Koreaans. 3월 is maart; 15일 is de vijftiende dag.'),
    b('Calendar words', 'Agendawoorden'),
    [item('date-month', '월', 'wol', 'month', 'maand', 'Date suffix.', 'Datumachtervoegsel.'), item('date-day', '일', 'il', 'day/date', 'dag/datum', 'Date suffix.', 'Datumachtervoegsel.'), item('date-today', '오늘', 'oneul', 'today', 'vandaag', 'Time word.', 'Tijdwoord.'), item('date-tomorrow', '내일', 'naeil', 'tomorrow', 'morgen', 'Time word.', 'Tijdwoord.'), item('date-monday', '월요일', 'woryoil', 'Monday', 'maandag', 'Weekday.', 'Weekdag.')],
    b('Say today is Monday and the date is March 15.', 'Zeg dat vandaag maandag is en de datum 15 maart is.'),
    '오늘은 월요일이에요. 3월 15일이에요.',
    b('일 can mean one or day/date depending on context.', '일 kan één of dag/datum betekenen afhankelijk van context.'),
    mistake('Using Native numbers for dates.', 'Inheemse getallen voor datums gebruiken.', 'Dates feel like ordinary counting.', 'Datums voelen als gewoon tellen.', 'Calendar dates use Sino-Korean.', 'Agendadatums gebruiken Sino-Koreaans.'),
    checkpoint('Can read one date and one weekday.', 'Kan één datum en één weekdag lezen.', 'Read 3월 15일 and 월요일 aloud.', 'Lees 3월 15일 en 월요일 hardop.'),
  ), [tool('counting', 'Practice dates with Sino numbers.', 'Oefen datums met Sino-getallen.'), tool('vocabulary', 'Review calendar words.', 'Herhaal agendawoorden.')]),

  makeLesson('time-conversations', 10, [3], b('Using Time in Conversations', 'Tijd in Gesprekken Gebruiken'), b('Put time into simple meeting and opening-hour sentences', 'Zet tijd in eenvoudige afspraak- en openingstijdzinnen'), b('Make basic time arrangements', 'Maak basisafspraken over tijd'), compactContent(
    b('Time + action', 'Tijd + actie'),
    b('Once you can say the time, add 에 to mark when something happens. This prepares you for schedules and plans in Level 2.', 'Zodra je de tijd kunt zeggen, voeg je 에 toe om te markeren wanneer iets gebeurt. Dit bereidt je voor op schema’s en plannen in Level 2.'),
    [b('Use 에 after a time.', 'Gebruik 에 na een tijd.'), b('Use 만나요 for meet.', 'Gebruik 만나요 voor afspreken/ontmoeten.'), b('Ask if a time is okay.', 'Vraag of een tijd oké is.')],
    [{ speaker: 'A', korean: '세 시에 만나요.', translation: b('Let’s meet at three.', 'Laten we om drie uur afspreken.') }, { speaker: 'B', korean: '네, 좋아요.', translation: b('Yes, good.', 'Ja, goed.') }],
    b('Time marker', 'Tijdsmarkeerder'),
    b('[Time] + 에 + [action]', '[Tijd] + 에 + [actie]'),
    b('에 marks the time when the action happens. 세 시 is just “three o’clock”; 세 시에 means “at three.”', '에 markeert de tijd waarop de actie gebeurt. 세 시 is alleen “drie uur”; 세 시에 betekent “om drie uur.”'),
    b('Planning words', 'Planningswoorden'),
    [item('plan-at', '에', 'e', 'at/on/in marker', 'om/op/in marker', 'Time/location particle.', 'Tijd-/locatiedeeltje.'), item('plan-meet', '만나요', 'mannayo', 'meet', 'ontmoeten/afspreken', 'Polite present form.', 'Beleefde tegenwoordige vorm.'), item('plan-good', '좋아요', 'joayo', 'good / I like it', 'goed / ik vind het leuk', 'Agreement word.', 'Instemmingswoord.'), item('plan-okay', '괜찮아요', 'gwaenchanayo', 'it is okay', 'het is oké', 'Soft acceptance/refusal.', 'Zachte acceptatie/weigering.')],
    b('Suggest meeting at three and answer that it is good.', 'Stel voor om om drie uur af te spreken en antwoord dat het goed is.'),
    '세 시에 만나요. 네, 좋아요.',
    b('Do not drop 에 when you mean “at” a time.', 'Laat 에 niet weg wanneer je “om” een tijd bedoelt.'),
    mistake('Saying 세 시 만나요 without 에.', '세 시 만나요 zeggen zonder 에.', 'English/Dutch time marking can feel optional in short speech.', 'Tijdsmarkering voelt in Nederlands/Engels soms optioneel in korte spraak.', 'Use 세 시에 만나요 as the full Level 1 pattern.', 'Gebruik 세 시에 만나요 als volledig Level 1-patroon.'),
    checkpoint('Can make one simple time plan.', 'Kan één eenvoudige afspraak maken.', 'Say “Let’s meet at three” and answer yes/good.', 'Zeg “laten we om drie uur afspreken” en antwoord ja/goed.'),
  ), [tool('builder', 'Build time + action sentences.', 'Bouw tijd + actiezinnen.'), tool('pronounce', 'Practice 세 시에 rhythm.', 'Oefen het ritme van 세 시에.')]),

  makeLesson('action-verbs', 11, [1], b('Essential Action Verbs', 'Essentiële Actiewerkwoorden'), b('Recognize and use the first polite present-tense verbs', 'Herken en gebruik eerste beleefde tegenwoordige-tijdwerkwoorden'), b('Say what you do in simple Korean', 'Zeg wat je doet in eenvoudig Koreaans'), compactContent(
    b('Polite present actions', 'Beleefde tegenwoordige acties'),
    b('Level 1 verbs are taught as useful chunks first. You will analyze conjugation more deeply in Level 2.', 'Level 1-werkwoorden worden eerst als nuttige chunks geleerd. In Level 2 analyseer je vervoeging dieper.'),
    [b('Recognize 가요, 와요, 먹어요, 마셔요.', 'Herken 가요, 와요, 먹어요, 마셔요.'), b('Use 저는 with one action.', 'Gebruik 저는 met één actie.'), b('Connect actions to places or objects at recognition level.', 'Verbind acties met plekken of objecten op herkenningsniveau.')],
    [{ speaker: 'A', korean: '저는 학교에 가요.', translation: b('I go to school.', 'Ik ga naar school.') }, { speaker: 'B', korean: '저는 물을 마셔요.', translation: b('I drink water.', 'Ik drink water.') }],
    b('Action sentence', 'Actiezin'),
    b('저는 + [place/object] + [polite verb]', '저는 + [plaats/object] + [beleefd werkwoord]'),
    b('Korean often places the verb at the end. In Level 1, memorize useful polite verb chunks ending in 요.', 'Koreaans zet het werkwoord vaak aan het eind. In Level 1 memoriseer je nuttige beleefde werkwoordchunks die eindigen op 요.'),
    b('Action verbs', 'Actiewerkwoorden'),
    [item('verb-go', '가요', 'gayo', 'go', 'gaan', 'Polite present.', 'Beleefde tegenwoordige tijd.'), item('verb-come', '와요', 'wayo', 'come', 'komen', 'Polite present.', 'Beleefde tegenwoordige tijd.'), item('verb-eat', '먹어요', 'meogeoyo', 'eat', 'eten', 'Polite present.', 'Beleefde tegenwoordige tijd.'), item('verb-drink', '마셔요', 'masyeoyo', 'drink', 'drinken', 'Polite present.', 'Beleefde tegenwoordige tijd.')],
    b('Say you go to school and drink water.', 'Zeg dat je naar school gaat en water drinkt.'),
    '저는 학교에 가요. 저는 물을 마셔요.',
    b('Keep the verb at the end.', 'Houd het werkwoord aan het eind.'),
    mistake('Putting the verb in the English/Dutch middle position.', 'Het werkwoord op de Nederlandse/Engelse middenpositie zetten.', 'Learners translate word order directly.', 'Leerders vertalen woordvolgorde direct.', 'Build Korean from the end: action last.', 'Bouw Koreaans vanaf het eind: actie laatst.'),
    checkpoint('Can say two simple action sentences.', 'Kan twee eenvoudige actiezinnen zeggen.', 'Use 가요 and 마셔요 with 저는.', 'Gebruik 가요 en 마셔요 met 저는.'),
  ), [tool('vocabulary', 'Review action verbs.', 'Herhaal actiewerkwoorden.'), tool('builder', 'Build verb-final sentences.', 'Bouw zinnen met werkwoord achteraan.')]),

  makeLesson('verbs-objects-places', 11, [2], b('Verbs with Objects and Places', 'Werkwoorden met Objecten en Plaatsen'), b('Use 을/를 and 에 as recognition-level sentence markers', 'Gebruik 을/를 en 에 als herkenningsmarkeerders'), b('Parse who does what where', 'Begrijp wie wat waar doet'), compactContent(
    b('Object and place markers', 'Object- en plaatsmarkeerders'),
    b('Particles are not decoration. 을/를 marks the thing acted on; 에 marks a place or time. Level 1 only needs the survival version.', 'Deeltjes zijn geen decoratie. 을/를 markeert het ding waarop de actie gebeurt; 에 markeert plaats of tijd. Level 1 heeft alleen de survivalversie nodig.'),
    [b('Recognize 을/를 after objects.', 'Herken 을/를 na objecten.'), b('Recognize 에 after places/times.', 'Herken 에 na plaatsen/tijden.'), b('Read a simple subject-object-verb sentence.', 'Lees een eenvoudige onderwerp-object-werkwoordzin.')],
    [{ speaker: 'A', korean: '저는 커피를 마셔요.', translation: b('I drink coffee.', 'Ik drink koffie.') }, { speaker: 'B', korean: '저는 카페에 가요.', translation: b('I go to a cafe.', 'Ik ga naar een café.') }],
    b('Marked sentence', 'Gemarkeerde zin'),
    b('[Topic] + [object을/를 or place에] + [verb]', '[Onderwerp] + [object을/를 of plaats에] + [werkwoord]'),
    b('Use 을 after a final consonant and 를 after a vowel. Use 에 for destination/place/time.', 'Gebruik 을 na een slotmedeklinker en 를 na een klinker. Gebruik 에 voor bestemming/plaats/tijd.'),
    b('Markers', 'Markeerders'),
    [item('particle-object-c', '을', 'eul', 'object marker after consonant', 'objectmarkeerder na medeklinker', 'After batchim.', 'Na batchim.'), item('particle-object-v', '를', 'reul', 'object marker after vowel', 'objectmarkeerder na klinker', 'After vowel.', 'Na klinker.'), item('particle-place', '에', 'e', 'to/at marker', 'naar/om/op marker', 'Place/time marker.', 'Plaats-/tijdmarkeerder.'), item('place-cafe', '카페', 'kape', 'cafe', 'café', 'Common place.', 'Veelvoorkomende plek.')],
    b('Say “I drink coffee” and “I go to a cafe.”', 'Zeg “ik drink koffie” en “ik ga naar een café.”'),
    '저는 커피를 마셔요. 저는 카페에 가요.',
    b('커피 ends in a vowel, so 커피를.', '커피 eindigt op een klinker, dus 커피를.'),
    mistake('Ignoring particles because the sentence still seems understandable.', 'Deeltjes negeren omdat de zin nog begrijpelijk lijkt.', 'English/Dutch does not mark objects this way.', 'Nederlands/Engels markeert objecten niet zo.', 'Use particles as reading signs: object/place/time.', 'Gebruik deeltjes als leessignalen: object/plaats/tijd.'),
    checkpoint('Can parse object and place markers in two sentences.', 'Kan object- en plaatsmarkeerders in twee zinnen ontleden.', 'Identify 를 in 커피를 and 에 in 카페에.', 'Wijs 를 aan in 커피를 en 에 in 카페에.'),
  ), [tool('builder', 'Build marked verb sentences.', 'Bouw gemarkeerde werkwoordzinnen.'), tool('quiz', 'Identify particles.', 'Identificeer deeltjes.')]),

  makeLesson('politeness-culture', 12, [1], b('Politeness Culture', 'Beleefdheidscultuur'), b('Use safe polite defaults in everyday Korean situations', 'Gebruik veilige beleefde defaults in alledaagse Koreaanse situaties'), b('Avoid sounding too blunt in Level 1 situations', 'Voorkom dat je te bot klinkt in Level 1-situaties'), compactContent(
    b('Safe polite Korean', 'Veilig beleefd Koreaans'),
    b('Politeness is part of Korean grammar and social rhythm. Level 1 keeps you in safe 요/주세요/합니다 forms with strangers and staff.', 'Beleefdheid hoort bij Koreaanse grammatica en sociaal ritme. Level 1 houdt je in veilige 요/주세요/합니다-vormen met onbekenden en personeel.'),
    [b('Choose polite forms with staff and strangers.', 'Kies beleefde vormen met personeel en onbekenden.'), b('Avoid casual 안녕 and 줘 in survival contexts.', 'Vermijd informeel 안녕 en 줘 in survivalcontexten.'), b('Use 감사/죄송 chunks appropriately.', 'Gebruik dank-/excuuschunks passend.')],
    [{ speaker: 'A', korean: '안녕하세요. 죄송합니다.', translation: b('Hello. Excuse me.', 'Hallo. Excuseert u.') }, { speaker: 'B', korean: '감사합니다.', translation: b('Thank you.', 'Dank u wel.') }],
    b('Safe default rule', 'Veilige standaardregel'),
    b('stranger/staff/older person -> polite 요/주세요/합니다', 'onbekende/personeel/oudere -> beleefd 요/주세요/합니다'),
    b('When unsure, choose polite. Casual forms are learned later after relationship and age context make sense.', 'Kies beleefd wanneer je twijfelt. Informele vormen leer je later wanneer relatie- en leeftijdscontext logisch zijn.'),
    b('Polite chunks', 'Beleefde chunks'),
    [item('polite-hello', '안녕하세요', 'annyeonghaseyo', 'hello', 'hallo', 'Safe greeting.', 'Veilige groet.'), item('polite-please', '주세요', 'juseyo', 'please give/do for me', 'alstublieft/geef', 'Safe request ending.', 'Veilige verzoekuitgang.'), item('polite-thanks', '감사합니다', 'gamsahamnida', 'thank you', 'dank u wel', 'Formal thanks.', 'Formele dank.'), item('polite-sorry', '죄송합니다', 'joesonghamnida', 'sorry/excuse me', 'sorry/excuseert u', 'Formal apology/attention.', 'Formeel excuus/aandacht vragen.')],
    b('Choose the safe phrase for entering, requesting, apologizing, and thanking.', 'Kies de veilige zin voor binnenkomen, verzoeken, excuseren en bedanken.'),
    '안녕하세요. 주세요. 죄송합니다. 감사합니다.',
    b('These are chunks; you do not need casual alternatives yet.', 'Dit zijn chunks; je hebt informele alternatieven nog niet nodig.'),
    mistake('Using casual Korean because it is shorter.', 'Informeel Koreaans gebruiken omdat het korter is.', 'Short forms are memorable but socially risky.', 'Korte vormen zijn makkelijk te onthouden maar sociaal riskant.', 'Default to polite forms throughout Level 1.', 'Gebruik heel Level 1 standaard beleefde vormen.'),
    checkpoint('Can choose safe polite phrases for four situations.', 'Kan veilige beleefde zinnen kiezen voor vier situaties.', 'Match greeting, request, apology, and thanks to Korean chunks.', 'Koppel groet, verzoek, excuus en dank aan Koreaanse chunks.'),
  ), [tool('quiz', 'Review polite-situation choices.', 'Herhaal beleefdheidskeuzes per situatie.')]),

  makeLesson('repair-roleplay', 9, [2], b('Repair Roleplay', 'Herstel-rollenspel'), b('Recover when a real answer is too fast or unclear', 'Herstel wanneer een echt antwoord te snel of onduidelijk is'), b('Stay in Korean through confusion', 'Blijf in het Koreaans bij verwarring'), compactContent(
    b('Conversation recovery loop', 'Gespreksherstellus'),
    b('Repair is not a single phrase; it is a loop: signal confusion, ask for repetition or slower speech, confirm the one piece you understood.', 'Herstel is niet één zin; het is een lus: geef verwarring aan, vraag herhaling of langzamer spreken, bevestig het stuk dat je begreep.'),
    [b('Use 죄송합니다 before interrupting.', 'Gebruik 죄송합니다 voordat je onderbreekt.'), b('Ask for repetition and slow speech together.', 'Vraag herhaling en langzaam spreken samen.'), b('Confirm with 네 when you finally understand.', 'Bevestig met 네 wanneer je het begrijpt.')],
    [{ speaker: 'A', korean: '죄송합니다. 다시 천천히 말해 주세요.', translation: b('Excuse me. Please say it again slowly.', 'Excuseert u. Zeg het alstublieft opnieuw langzaam.') }, { speaker: 'B', korean: '네, 저기예요.', translation: b('Yes, it is over there.', 'Ja, het is daar verderop.') }, { speaker: 'A', korean: '네, 감사합니다.', translation: b('Okay, thank you.', 'Oké, dank u wel.') }],
    b('Repair loop', 'Herstellus'),
    b('죄송합니다 -> 다시/천천히 말해 주세요 -> 네, 감사합니다', '죄송합니다 -> 다시/천천히 말해 주세요 -> 네, 감사합니다'),
    b('This sequence keeps the interaction polite and gives the other person a clear action: repeat more slowly.', 'Deze volgorde houdt de interactie beleefd en geeft de ander een duidelijke actie: langzamer herhalen.'),
    b('Roleplay chunks', 'Rollenspelchunks'),
    [item('role-excuse', '죄송합니다', 'joesonghamnida', 'excuse me/sorry', 'excuseert u/sorry', 'Polite interruption.', 'Beleefde onderbreking.'), item('role-again-slow', '다시 천천히', 'dasi cheoncheonhi', 'again slowly', 'opnieuw langzaam', 'Repair combination.', 'Herstelcombinatie.'), item('role-over-there', '저기예요', 'jeogiyeyo', 'it is over there', 'het is daar', 'Likely answer.', 'Waarschijnlijk antwoord.'), item('role-thanks', '감사합니다', 'gamsahamnida', 'thank you', 'dank u wel', 'Closing.', 'Afsluiting.')],
    b('Run the repair loop after a fast direction answer.', 'Doe de herstellus na een snel richtingsantwoord.'),
    '죄송합니다. 다시 천천히 말해 주세요. 네, 감사합니다.',
    b('Do not apologize repeatedly; ask for the specific help you need.', 'Bied niet steeds excuses aan; vraag de specifieke hulp die je nodig hebt.'),
    mistake('Only saying 죄송합니다 and then freezing.', 'Alleen 죄송합니다 zeggen en daarna blokkeren.', 'The apology feels polite but does not tell the listener what to do.', 'Het excuus voelt beleefd maar vertelt de luisteraar niet wat te doen.', 'Follow it with 다시 천천히 말해 주세요.', 'Laat het volgen door 다시 천천히 말해 주세요.'),
    checkpoint('Can perform the full repair loop in a roleplay.', 'Kan de volledige herstellus in een rollenspel uitvoeren.', 'Hear a fast answer, ask for slower repetition, then close with thanks.', 'Hoor een snel antwoord, vraag langzamere herhaling en sluit af met dank.'),
  ), [tool('pronounce', 'Practice repair roleplay aloud.', 'Oefen herstel-rollenspel hardop.')]),

  makeLesson('level-1-final-project', 12, [3], b('Final Survival Project', 'Eindproject Survival'), b('Perform one complete Level 1 scenario independently', 'Voer zelfstandig één volledig Level 1-scenario uit'), b('Prove readiness for Level 2', 'Bewijs gereedheid voor Level 2'), compactContent(
    b('Independent survival performance', 'Zelfstandige survivaluitvoering'),
    b('The final project asks you to choose a scenario and perform it without reading a model line. This turns course knowledge into a usable script.', 'Het eindproject laat je een scenario kiezen en uitvoeren zonder modelzin te lezen. Zo wordt cursuskennis een bruikbaar script.'),
    [b('Choose one scenario: cafe, restaurant, store, station, or meeting time.', 'Kies één scenario: café, restaurant, winkel, station of afspraaktijd.'), b('Use at least one question and one number.', 'Gebruik minstens één vraag en één getal.'), b('Use one repair phrase if the partner gives an unexpected answer.', 'Gebruik één herstelfrase als de partner onverwacht antwoordt.')],
    [{ speaker: 'A', korean: '화장실 어디예요?', translation: b('Where is the restroom?', 'Waar is het toilet?') }, { speaker: 'A', korean: '다시 천천히 말해 주세요.', translation: b('Please say it again slowly.', 'Zeg het alstublieft opnieuw langzaam.') }, { speaker: 'A', korean: '감사합니다.', translation: b('Thank you.', 'Dank u wel.') }],
    b('Project requirements', 'Projectvereisten'),
    b('scenario + question + number + repair + polite close', 'scenario + vraag + getal + herstel + beleefde afsluiting'),
    b('Do not memorize one perfect monologue. Build a flexible chain from Level 1 chunks.', 'Memoriseer geen perfecte monoloog. Bouw een flexibele keten uit Level 1-chunks.'),
    b('Project anchors', 'Projectankers'),
    [item('project-question', '어디예요?', 'eodiyeyo', 'where is it?', 'waar is het?', 'Navigation question.', 'Navigatievraag.'), item('project-price', '얼마예요?', 'eolmayeyo', 'how much?', 'hoeveel kost het?', 'Transaction question.', 'Transactievraag.'), item('project-number', '한 잔', 'han jan', 'one cup', 'één beker', 'Native number chunk.', 'Inheemse getalchunk.'), item('project-close', '감사합니다', 'gamsahamnida', 'thank you', 'dank u wel', 'Polite close.', 'Beleefde afsluiting.')],
    b('Choose one scenario and perform it as a 45-second Korean exchange.', 'Kies één scenario en voer het uit als Koreaanse uitwisseling van 45 seconden.'),
    '안녕하세요. 이거 얼마예요? 카드 돼요? 감사합니다.',
    b('You can change the sample. The requirement is a complete, polite scenario.', 'Je mag het voorbeeld aanpassen. De eis is een volledig, beleefd scenario.'),
    mistake('Reading the model instead of performing your own scenario.', 'Het model voorlezen in plaats van je eigen scenario uitvoeren.', 'Reading feels safer than production.', 'Lezen voelt veiliger dan produceren.', 'Use the model as a checklist, then change the item/place/time.', 'Gebruik het model als checklist en verander daarna item/plaats/tijd.'),
    checkpoint('Can complete one independent Level 1 survival scenario.', 'Kan één zelfstandig Level 1-survivalscenario afronden.', 'Perform without romanization, using a question, number, repair option, and polite close.', 'Voer uit zonder romanisatie, met vraag, getal, hersteloptie en beleefde afsluiting.'),
  ), [tool('quiz', 'Run final readiness checks.', 'Doe eindchecks voor gereedheid.'), tool('pronounce', 'Practice final project delivery.', 'Oefen eindproject-uitvoering.')]),
]
