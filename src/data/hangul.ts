import type { Locale } from '../contexts/LanguageContext'

export interface HangulCharacter {
  id: string
  char: string
  romanization: string
  ipa: string
  name: string
  descriptions: Record<Locale, string>
  mnemonics?: Record<Locale, HangulMnemonic>
  examples: Array<{ korean: string; romanized: string; meaning: string }>
  category: 'basic-consonant' | 'tense-consonant' | 'basic-vowel' | 'compound-vowel'
}

export interface HangulMnemonic {
  shape: string
  sound: string
  mouth?: string
  confusion?: string
}

export interface HangulMnemonicAlt {
  shape: string
  sound: string
  mouth?: string
  style: 'visual' | 'kinesthetic' | 'auditory' | 'spatial'
  label: string  // e.g., "visual learner", "action-based", "rhythm-based"
}

export interface MnemonicSet {
  primary: HangulMnemonic
  alternatives?: HangulMnemonicAlt[]  // 1-2 alternatives
  strength?: {
    visual: 'strong' | 'moderate'
    kinesthetic: 'strong' | 'moderate'
    auditory: 'strong' | 'moderate'
  }
}

export interface HangulMnemonicVisual {
  kind:
    | 'hook'
    | 'nose'
    | 'door'
    | 'rattlesnake'
    | 'mouth'
    | 'bucket'
    | 'hiss'
    | 'ring'
    | 'crown'
    | 'crown-burst'
    | 'kick'
    | 'spring'
    | 'puff'
    | 'hat'
    | 'double-hook'
    | 'double-door'
    | 'double-mouth'
    | 'double-hiss'
    | 'double-crown'
    | 'arm-up'
    | 'double-arm-up'
    | 'question'
    | 'double-question'
    | 'bowl-up'
    | 'double-bowl-up'
    | 'bowl-down'
    | 'double-bowl-down'
    | 'flat-grin'
    | 'smile-line'
    | 'open-bright'
    | 'yay'
    | 'middle-e'
    | 'yeh'
    | 'wa'
    | 'way'
    | 'we'
    | 'wo'
    | 'deep-way'
    | 'wee'
    | 'flat-smile'
  label: Record<Locale, string>
  alt: Record<Locale, string>
  imageSrc?: string
}

export const consonants: HangulCharacter[] = [
  {
    id: 'giyeok',
    char: 'ㄱ',
    romanization: 'g/k',
    ipa: 'ɡ',
    name: '기역 Giyeok',
    descriptions: {
      en: "Unaspirated Korean stop — between English 'g' and 'k'; closer to 'k' in 'skill' at start, 'k' at syllable end",
      nl: "Ongeaspireerde Koreaanse stop — tussen 'g' en 'k' in; aan het begin dichter bij de 'k' in 'ski', aan het eind als 'k'",
    },
    examples: [
      { korean: '가방', romanized: 'gabang', meaning: 'bag' },
      { korean: '국', romanized: 'guk', meaning: 'soup' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'nieun',
    char: 'ㄴ',
    romanization: 'n',
    ipa: 'n',
    name: '니은 Nieun',
    descriptions: {
      en: "Like 'n' in 'no'",
      nl: "Als de 'n' in 'nee'",
    },
    examples: [
      { korean: '나비', romanized: 'nabi', meaning: 'butterfly' },
      { korean: '눈', romanized: 'nun', meaning: 'eye / snow' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'digeut',
    char: 'ㄷ',
    romanization: 'd/t',
    ipa: 'd',
    name: '디귿 Digeut',
    descriptions: {
      en: "Unaspirated Korean stop — between English 'd' and 't'; closer to 't' in 'stop' at start, 't' at syllable end",
      nl: "Ongeaspireerde Koreaanse stop — tussen 'd' en 't' in; aan het begin dichter bij de 't' in 'stop', aan het eind als 't'",
    },
    examples: [
      { korean: '다리', romanized: 'dari', meaning: 'leg / bridge' },
      { korean: '달', romanized: 'dal', meaning: 'moon' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'rieul',
    char: 'ㄹ',
    romanization: 'r/l',
    ipa: 'ɾ',
    name: '리을 Rieul',
    descriptions: {
      en: "Flapped 'r' (like the 't' in butter) at start; 'l' at end",
      nl: "Tussen 'r' en 'l' — als een getapte 'r'. Let op: gebruik NIET de rollende of keel-r (zoals in 'rood'); tik met je tongpunt net achter je tanden.",
    },
    examples: [
      { korean: '라디오', romanized: 'radio', meaning: 'radio' },
      { korean: '별', romanized: 'byeol', meaning: 'star' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'mieum',
    char: 'ㅁ',
    romanization: 'm',
    ipa: 'm',
    name: '미음 Mieum',
    descriptions: {
      en: "Like 'm' in 'me'",
      nl: "Als de 'm' in 'mee'",
    },
    examples: [
      { korean: '마음', romanized: 'maeum', meaning: 'heart / mind' },
      { korean: '물', romanized: 'mul', meaning: 'water' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'bieup',
    char: 'ㅂ',
    romanization: 'b/p',
    ipa: 'b',
    name: '비읍 Bieup',
    descriptions: {
      en: "Unaspirated Korean stop — between English 'b' and 'p'; closer to 'p' in 'spin' at start, 'p' at syllable end",
      nl: "Ongeaspireerde Koreaanse stop — tussen 'b' en 'p' in; aan het begin dichter bij de 'p' in 'spot', aan het eind als 'p'",
    },
    examples: [
      { korean: '바다', romanized: 'bada', meaning: 'sea' },
      { korean: '밥', romanized: 'bap', meaning: 'rice / meal' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'siot',
    char: 'ㅅ',
    romanization: 's',
    ipa: 's',
    name: '시옷 Siot',
    descriptions: {
      en: "Like 's' in 'so'",
      nl: "Als de 's' in 'zon' of 'zee'",
    },
    examples: [
      { korean: '사랑', romanized: 'sarang', meaning: 'love' },
      { korean: '산', romanized: 'san', meaning: 'mountain' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'ieung',
    char: 'ㅇ',
    romanization: '— / ng',
    ipa: 'ŋ',
    name: '이응 Ieung',
    descriptions: {
      en: "Silent placeholder at syllable start; 'ng' at end",
      nl: "Stom aan het begin van een lettergreep; 'ng' als in 'lang' of 'ding' aan het eind",
    },
    examples: [
      { korean: '아이', romanized: 'ai', meaning: 'child' },
      { korean: '강', romanized: 'gang', meaning: 'river' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'jieut',
    char: 'ㅈ',
    romanization: 'j',
    ipa: 'dʑ',
    name: '지읒 Jieut',
    descriptions: {
      en: "Like 'j' in 'just'",
      nl: "Als de Engelse 'j' in 'jazz' — geen directe Nederlandse equivalent",
    },
    examples: [
      { korean: '자동차', romanized: 'jadongcha', meaning: 'car' },
      { korean: '집', romanized: 'jip', meaning: 'house' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'chieut',
    char: 'ㅊ',
    romanization: 'ch',
    ipa: 'tɕʰ',
    name: '치읓 Chieut',
    descriptions: {
      en: "Like 'ch' in 'chair', aspirated",
      nl: "Als 'tsj' of de Engelse 'ch' in 'cheese' — met luchtstoot",
    },
    examples: [
      { korean: '차', romanized: 'cha', meaning: 'car / tea' },
      { korean: '책', romanized: 'chaek', meaning: 'book' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'kieuk',
    char: 'ㅋ',
    romanization: 'k',
    ipa: 'kʰ',
    name: '키읔 Kieuk',
    descriptions: {
      en: "Like 'k' in 'key', strongly aspirated",
      nl: "Als de 'k' in 'kat' — sterk geaspireerd, voelbare luchtstoot",
    },
    examples: [
      { korean: '코', romanized: 'ko', meaning: 'nose' },
      { korean: '카페', romanized: 'kape', meaning: 'café' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'tieut',
    char: 'ㅌ',
    romanization: 't',
    ipa: 'tʰ',
    name: '티읕 Tieut',
    descriptions: {
      en: "Like 't' in 'top', strongly aspirated",
      nl: "Als de 't' in 'tafel' — sterk geaspireerd, voelbare luchtstoot",
    },
    examples: [
      { korean: '태양', romanized: 'taeyang', meaning: 'sun' },
      { korean: '토끼', romanized: 'tokki', meaning: 'rabbit' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'pieup-aspirated',
    char: 'ㅍ',
    romanization: 'p',
    ipa: 'pʰ',
    name: '피읖 Pieup',
    descriptions: {
      en: "Like 'p' in 'pen', strongly aspirated",
      nl: "Als de 'p' in 'pan' — sterk geaspireerd, voelbare luchtstoot",
    },
    examples: [
      { korean: '파', romanized: 'pa', meaning: 'green onion' },
      { korean: '편지', romanized: 'pyeonji', meaning: 'letter' },
    ],
    category: 'basic-consonant',
  },
  {
    id: 'hieut',
    char: 'ㅎ',
    romanization: 'h',
    ipa: 'h',
    name: '히읗 Hieut',
    descriptions: {
      en: "Like 'h' in 'hat'",
      nl: "Als de 'h' in 'huis'",
    },
    examples: [
      { korean: '하늘', romanized: 'haneul', meaning: 'sky' },
      { korean: '행복', romanized: 'haengbok', meaning: 'happiness' },
    ],
    category: 'basic-consonant',
  },
  // Tense consonants
  {
    id: 'ssanggiyeok',
    char: 'ㄲ',
    romanization: 'kk',
    ipa: 'k͈',
    name: '쌍기역 Ssanggiyeok',
    descriptions: {
      en: "Tense 'k' — like holding breath before 'k'",
      nl: "Gespannen 'k' — span keel en mond, dan 'k' zonder lucht",
    },
    examples: [
      { korean: '꿈', romanized: 'kkum', meaning: 'dream' },
      { korean: '꽃', romanized: 'kkot', meaning: 'flower' },
    ],
    category: 'tense-consonant',
  },
  {
    id: 'ssangdigeut',
    char: 'ㄸ',
    romanization: 'tt',
    ipa: 't͈',
    name: '쌍디귿 Ssangdigeut',
    descriptions: {
      en: "Tense 't' — unaspirated and tense",
      nl: "Gespannen 't' — ongeaspireerd en gespannen, geen luchtstoot",
    },
    examples: [
      { korean: '떡', romanized: 'tteok', meaning: 'rice cake' },
      { korean: '딸', romanized: 'ttal', meaning: 'daughter' },
    ],
    category: 'tense-consonant',
  },
  {
    id: 'ssangbieup',
    char: 'ㅃ',
    romanization: 'pp',
    ipa: 'p͈',
    name: '쌍비읍 Ssangbieup',
    descriptions: {
      en: "Tense 'p' — unaspirated and tense",
      nl: "Gespannen 'p' — ongeaspireerd en gespannen, geen luchtstoot",
    },
    examples: [
      { korean: '빵', romanized: 'ppang', meaning: 'bread' },
      { korean: '빨리', romanized: 'ppalli', meaning: 'quickly' },
    ],
    category: 'tense-consonant',
  },
  {
    id: 'ssangsiot',
    char: 'ㅆ',
    romanization: 'ss',
    ipa: 's͈',
    name: '쌍시옷 Ssangsiot',
    descriptions: {
      en: "Tense 's' — sharper than single ㅅ",
      nl: "Gespannen 's' — scherper dan enkele ㅅ, bijna als fluisteren",
    },
    examples: [
      { korean: '씨', romanized: 'ssi', meaning: 'seed / title (Mr./Ms.)' },
      { korean: '싸다', romanized: 'ssada', meaning: 'to be cheap' },
    ],
    category: 'tense-consonant',
  },
  {
    id: 'ssangjieut',
    char: 'ㅉ',
    romanization: 'jj',
    ipa: 't͈ɕ',
    name: '쌍지읒 Ssangjieut',
    descriptions: {
      en: "Tense 'j' — unaspirated and tense",
      nl: "Gespannen 'dzj' — ongeaspireerd en gespannen, geen luchtstoot",
    },
    examples: [
      { korean: '짜다', romanized: 'jjada', meaning: 'to be salty' },
      { korean: '찌개', romanized: 'jjigae', meaning: 'Korean stew' },
    ],
    category: 'tense-consonant',
  },
]

export const vowels: HangulCharacter[] = [
  // Basic vowels
  {
    id: 'a',
    char: 'ㅏ',
    romanization: 'a',
    ipa: 'a',
    name: '아 A',
    descriptions: {
      en: "Like 'a' in 'father'",
      nl: "Als de 'a' in 'bad' of 'vader'",
    },
    examples: [
      { korean: '아버지', romanized: 'abeoji', meaning: 'father' },
      { korean: '나', romanized: 'na', meaning: 'I / me' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'ya',
    char: 'ㅑ',
    romanization: 'ya',
    ipa: 'ja',
    name: '야 Ya',
    descriptions: {
      en: "Like 'ya' in 'yard'",
      nl: "Als 'ja' in 'ja hoor' — 'j' + 'a'",
    },
    examples: [
      { korean: '야구', romanized: 'yagu', meaning: 'baseball' },
      { korean: '야채', romanized: 'yachae', meaning: 'vegetable' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'eo',
    char: 'ㅓ',
    romanization: 'eo',
    ipa: 'ʌ',
    name: '어 Eo',
    descriptions: {
      en: "Like 'u' in 'cup' or 'uh' in 'but' — open and unrounded",
      nl: "Open en ongerond — de Engelse 'u' in 'cup' komt het dichtst; NIET als de 'o' in 'bos' (gerond) of de Nederlandse 'eu'.",
    },
    examples: [
      { korean: '어머니', romanized: 'eomeoni', meaning: 'mother' },
      { korean: '서울', romanized: 'seoul', meaning: 'Seoul' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'yeo',
    char: 'ㅕ',
    romanization: 'yeo',
    ipa: 'jʌ',
    name: '여 Yeo',
    descriptions: {
      en: "Like 'yuh' — ㅑ but with eo sound",
      nl: "Als 'j' + ㅓ — begin met een 'j' en glijd direct naar de open, ongeronde ㅓ-klank",
    },
    examples: [
      { korean: '여기', romanized: 'yeogi', meaning: 'here' },
      { korean: '여름', romanized: 'yeoreum', meaning: 'summer' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'o',
    char: 'ㅗ',
    romanization: 'o',
    ipa: 'o',
    name: '오 O',
    descriptions: {
      en: "Like 'o' in 'oh' — round lips",
      nl: "Als de 'o' in 'zo' of 'boot' — tuit je lippen duidelijk. Veel ronder dan de 'o' in 'bos'.",
    },
    examples: [
      { korean: '오늘', romanized: 'oneul', meaning: 'today' },
      { korean: '오빠', romanized: 'oppa', meaning: 'older brother (female speaker)' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'yo',
    char: 'ㅛ',
    romanization: 'yo',
    ipa: 'jo',
    name: '요 Yo',
    descriptions: {
      en: "Like 'yo' in 'yoga'",
      nl: "Als 'jo' in 'jota' of 'joris'",
    },
    examples: [
      { korean: '요리', romanized: 'yori', meaning: 'cooking' },
      { korean: '요즘', romanized: 'yojeum', meaning: 'nowadays' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'u',
    char: 'ㅜ',
    romanization: 'u',
    ipa: 'u',
    name: '우 U',
    descriptions: {
      en: "Like 'oo' in 'moon'",
      nl: "Als de 'oe' in 'boek' of 'moe'",
    },
    examples: [
      { korean: '우리', romanized: 'uri', meaning: 'we / our' },
      { korean: '우유', romanized: 'uyu', meaning: 'milk' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'yu',
    char: 'ㅠ',
    romanization: 'yu',
    ipa: 'ju',
    name: '유 Yu',
    descriptions: {
      en: "Like 'you'",
      nl: "Als 'joe' — combineer 'j' met de 'oe' uit 'boek'",
    },
    examples: [
      { korean: '유리', romanized: 'yuri', meaning: 'glass' },
      { korean: '유명', romanized: 'yumyeong', meaning: 'famous' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'eu',
    char: 'ㅡ',
    romanization: 'eu',
    ipa: 'ɯ',
    name: '으 Eu',
    descriptions: {
      en: "No English equivalent — say 'oo' without rounding your lips, or 'ee' with the tongue pulled back",
      nl: "Geen direct equivalent; neem de Nederlandse 'eu' (deur), maar trek je lippen helemaal plat en breed. Het lippen-ronden is precies wat je NIET moet doen.",
    },
    examples: [
      { korean: '음악', romanized: 'eumak', meaning: 'music' },
      { korean: '으스스', romanized: 'euseusesu', meaning: 'eerie / chilly' },
    ],
    category: 'basic-vowel',
  },
  {
    id: 'i',
    char: 'ㅣ',
    romanization: 'i',
    ipa: 'i',
    name: '이 I',
    descriptions: {
      en: "Like 'ee' in 'see'",
      nl: "Als de 'ie' in 'niet' of 'lied'",
    },
    examples: [
      { korean: '이름', romanized: 'ireum', meaning: 'name' },
      { korean: '이야기', romanized: 'iyagi', meaning: 'story' },
    ],
    category: 'basic-vowel',
  },
  // Compound vowels
  {
    id: 'ae',
    char: 'ㅐ',
    romanization: 'ae',
    ipa: 'ɛ',
    name: '애 Ae',
    descriptions: {
      en: "Like 'a' in 'cat'",
      nl: "Als de 'e' in 'bed' of 'met'",
    },
    examples: [
      { korean: '새', romanized: 'sae', meaning: 'bird' },
      { korean: '애인', romanized: 'aein', meaning: 'lover' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'yae',
    char: 'ㅒ',
    romanization: 'yae',
    ipa: 'jɛ',
    name: '얘 Yae',
    descriptions: {
      en: "Like 'yae' — ㅑ + ㅐ",
      nl: "Als 'je' in 'jetski' — 'j' + 'e' uit 'bed'",
    },
    examples: [
      { korean: '얘기', romanized: 'yaegi', meaning: 'story / talk (casual)' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'e',
    char: 'ㅔ',
    romanization: 'e',
    ipa: 'e',
    name: '에 E',
    descriptions: {
      en: "Close to 'e' in 'bed', often slightly higher; in modern Korean very close to ㅐ for many speakers",
      nl: "Dicht bij de 'e' in 'bed', soms iets hoger; in modern Koreaans voor veel sprekers bijna gelijk aan ㅐ",
    },
    examples: [
      { korean: '에너지', romanized: 'eneoji', meaning: 'energy' },
      { korean: '세계', romanized: 'segye', meaning: 'world' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'ye',
    char: 'ㅖ',
    romanization: 'ye',
    ipa: 'je',
    name: '예 Ye',
    descriptions: {
      en: "Like 'ye' in 'yes'",
      nl: "Als 'je' in 'jezus' of 'ja, echt'",
    },
    examples: [
      { korean: '예쁘다', romanized: 'yeppeuda', meaning: 'to be pretty' },
      { korean: '예의', romanized: 'yeui', meaning: 'courtesy' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'wa',
    char: 'ㅘ',
    romanization: 'wa',
    ipa: 'wa',
    name: '와 Wa',
    descriptions: {
      en: "Like 'wa' in 'want'",
      nl: "Als 'wa' in 'water'",
    },
    examples: [
      { korean: '와인', romanized: 'wain', meaning: 'wine' },
      { korean: '과일', romanized: 'gwail', meaning: 'fruit' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'wae',
    char: 'ㅙ',
    romanization: 'wae',
    ipa: 'wɛ',
    name: '왜 Wae',
    descriptions: {
      en: "ㅗ + ㅐ — similar to 'wae'",
      nl: "Als 'we' in 'web' — 'w' + 'e' uit 'bed'",
    },
    examples: [
      { korean: '왜', romanized: 'wae', meaning: 'why' },
      { korean: '돼지', romanized: 'dwaeji', meaning: 'pig' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'oe',
    char: 'ㅚ',
    romanization: 'oe',
    ipa: 'ø',
    name: '외 Oe',
    descriptions: {
      en: "Historically distinct; now often sounds like ㅔ",
      nl: "Klinkt nu als ㅔ — als 'ee' in 'meer', NIET als de Nederlandse 'eu'",
    },
    examples: [
      { korean: '외국', romanized: 'oeguk', meaning: 'foreign country' },
      { korean: '최고', romanized: 'choego', meaning: 'the best' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'wo',
    char: 'ㅝ',
    romanization: 'wo',
    ipa: 'wʌ',
    name: '워 Wo',
    descriptions: {
      en: "ㅜ + ㅓ — like 'wo' in 'wonder'",
      nl: "Als 'wo' in 'wonder' — 'w' + 'o' uit 'bos'",
    },
    examples: [
      { korean: '뭐', romanized: 'mwo', meaning: 'what' },
      { korean: '워낙', romanized: 'wonak', meaning: 'originally' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'we',
    char: 'ㅞ',
    romanization: 'we',
    ipa: 'we',
    name: '웨 We',
    descriptions: {
      en: "ㅜ + ㅔ — like 'we'",
      nl: "Als 'we' in 'web' of 'wet'",
    },
    examples: [
      { korean: '웨이터', romanized: 'weiteo', meaning: 'waiter' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'wi',
    char: 'ㅟ',
    romanization: 'wi',
    ipa: 'wi',
    name: '위 Wi',
    descriptions: {
      en: "ㅜ + ㅣ — like 'wi' in 'week'",
      nl: "Als 'wie' in 'wieden' of 'wiedewiedewijd'",
    },
    examples: [
      { korean: '위험', romanized: 'wiheom', meaning: 'danger' },
      { korean: '위', romanized: 'wi', meaning: 'above' },
    ],
    category: 'compound-vowel',
  },
  {
    id: 'ui',
    char: 'ㅢ',
    romanization: 'ui',
    ipa: 'ɯi',
    name: '의 Ui',
    descriptions: {
      en: "ㅡ + ㅣ — starts with eu, slides into i",
      nl: "Gevaarlijk: NIET als de Nederlandse 'ui' (huis)! Begin bij de vlakke ㅡ-klank en glijd dan pas naar de 'ie'.",
    },
    examples: [
      { korean: '의사', romanized: 'uisa', meaning: 'doctor' },
      { korean: '의자', romanized: 'uija', meaning: 'chair' },
    ],
    category: 'compound-vowel',
  },
]

export const hangulMnemonics: Record<string, Record<Locale, HangulMnemonic>> = {
  giyeok: {
    en: { shape: 'ㄱ looks like a crook or hook — like a shepherd\'s staff.', sound: 'Imagine "gripping" with a hook. At the end of a syllable, it sounds closer to k (like the k in "book").', mouth: 'Keep your throat relaxed. The sound stops naturally without a strong puff of air.', confusion: 'ㅋ is "kicking" — an airy k with a strong exhale. ㄲ is like gripping and holding — tense, but no air.' },
    nl: { shape: 'ㄱ lijkt op een haak of staf — zoals een herdersstok.', sound: 'Stel je voor dat je "grijpt" met een haak. Aan het eind van een lettergreep klinkt hij meer als k (zoals in "kook").', mouth: 'Houd je keel ontspannen. De klank stopt natuurlijk zonder sterke luchtstoot.', confusion: 'ㅋ is "kicking" — een luchtige k met sterke uitademing. ㄲ is grijpen en vasthouden — gespannen, maar geen lucht.' },
  },
  nieun: {
    en: { shape: 'ㄴ looks like the bridge and base of a side-view nose.', sound: 'Think "nose" — the n sound is nasal, so air resonates through your nose.', mouth: 'Your tongue tip touches the ridge just behind your upper teeth. Hum to feel the vibration in your nose.' },
    nl: { shape: 'ㄴ lijkt op de brug en onderkant van een neus van opzij.', sound: 'Denk "neus" — de n-klank is nasaal, dus de klank trilt door je neus.', mouth: 'Je tongpunt raakt de rand net achter je boventanden. Zoem om de trilling in je neus te voelen.' },
  },
  digeut: {
    en: { shape: 'ㄷ looks like an open door frame: top, side, bottom.', sound: 'Think "door" for the d/t sound. At the end of a syllable, it closes to t, like the final sound in "sat."', mouth: 'Say it without a puff. Let your tongue tap once against the ridge and release naturally.', confusion: 'ㅌ is the airy t with a visible extra stroke. ㄷ is the plain door: a gentle tap with no air.' },
    nl: { shape: 'ㄷ lijkt op een open deurkozijn: bovenkant, zijkant, onderkant.', sound: 'Denk "deur" voor de d/t-klank. Aan het eind van een lettergreep sluit hij als t, zoals de eindklank in "kat".', mouth: 'Zeg het zonder luchtstoot. Laat je tong eenmaal tegen de rand tikken en natuurlijk loslaten.', confusion: 'ㅌ is de luchtige t met een extra streep. ㄷ is de gewone deur: een zachte tik zonder lucht.' },
  },
  rieul: {
    en: { shape: 'ㄹ curls like a rattlesnake path or a bent ladder.', sound: 'Think "rattle" and make one quick tongue tap. Korean ㄹ can feel like a light r between vowels and more like l at the end.', mouth: 'Tap your tongue tip behind your teeth once — a single, gentle flick. Do not roll your r.' },
    nl: { shape: 'ㄹ kronkelt als een ratelslang of gebogen ladder.', sound: 'Denk "ratel" en maak één snelle tongtik. Koreaanse ㄹ voelt tussen klinkers als een lichte r en aan het eind meer als l.', mouth: 'Tik je tongpunt eenmaal achter je tanden — een enkele, zachte tik. Gebruik geen rollende of keel-r.' },
  },
  mieum: {
    en: { shape: 'ㅁ looks like a mouth — two lips with an open center.', sound: 'Your "mouth" makes the m sound. Think "mom" — both sounds come from your lips closing and opening.', mouth: 'Close both lips gently and hum: mmm. The sound resonates through your nose.' },
    nl: { shape: 'ㅁ lijkt op een mond — twee lippen met een open middenstuk.', sound: 'Je "mond" maakt de m-klank. Denk "mam" — beide klanken komen van je lippen die sluiten en openen.', mouth: 'Sluit beide lippen zacht en zoem: mmm. De klank trilt door je neus.' },
  },
  bieup: {
    en: { shape: 'ㅂ looks like a bucket with two upright sides and a base.', sound: 'Think "bucket" for the b/p sound. At the end of a syllable, the lips close to p, like the final sound in "lip".', mouth: 'Close both lips gently, then release. Let it pop naturally without adding extra air.' },
    nl: { shape: 'ㅂ lijkt op een bak met twee opstaande kanten en een bodem.', sound: 'Denk "bak" voor de b/p-klank. Aan het eind van een lettergreep sluiten de lippen tot p, zoals in "lip".', mouth: 'Sluit beide lippen zacht en laat los. Laat het natuurlijk ploppen zonder extra lucht.' },
  },
  siot: {
    en: { shape: 'ㅅ looks like a sharp summit or a hiss rising to a point.', sound: 'Think "summit" or "hiss" — both keep the light s sound in your head.', mouth: 'Your teeth stay close. Push air between them with your tongue slightly behind the teeth. Keep it light and bright.' },
    nl: { shape: 'ㅅ lijkt op een spitse bergtop of een sissende lijn naar een punt.', sound: 'Denk "spits" of "sissen" — allebei houden de lichte s-klank vast.', mouth: 'Je tanden blijven dicht. Duw lucht ertussen met je tong licht achter de tanden. Houd het licht en helder.' },
  },
  ieung: {
    en: { shape: 'ㅇ is a circle — a container or vessel shape that "holds" the vowel.', sound: 'At the start, it\'s silent — just a placeholder. At the end, it becomes "ng" (like the -ng in "ring").', mouth: 'At the start, your mouth is open for the next vowel. At the end, let the sound close in the back of your throat: ng.' },
    nl: { shape: 'ㅇ is een cirkel — een houder of vatvorm die de klinker "vasthoudt".', sound: 'Aan het begin is het stil — alleen een plaatsvervanger. Aan het eind wordt het "ng" (zoals de -ng in "ring").', mouth: 'Aan het begin staat je mond open voor de volgende klinker. Aan het eind sluit je het geluid af in je keel: ng.' },
  },
  jieut: {
    en: { shape: 'ㅈ looks like a crown or peaked cap sitting over ㅅ.', sound: 'Think "jazz" or "jeans" for the j sound. It is like ㅅ with the tongue raised into a softer, compact sound.', mouth: 'Your tongue arches up and narrows. The sound is soft and compact, like the j in "just".' },
    nl: { shape: 'ㅈ lijkt op een kroon of pet met punt boven op ㅅ.', sound: 'Denk aan de Engelse j in "jazz" of "jeans". Het is geen Nederlandse j zoals in "ja".', mouth: 'Je tong bolt omhoog en vernauwt. De klank is zacht en compact, dichter bij Engelse j dan bij Nederlandse j.' },
  },
  chieut: {
    en: { shape: 'ㅊ looks like a crown with an extra point — ㅈ with a sharp spike on top.', sound: 'Think "cheese" — that sound has the j-quality but with a burst of air, like a "ch" with emphasis.', mouth: 'Like ㅈ but you release with a sharp puff of air. The sound "pops" out with energy.' },
    nl: { shape: 'ㅊ lijkt op een kroon met een extra punt — ㅈ met een scherpe piek bovenop.', sound: 'Denk "tsjees" — die klank heeft de j-kwaliteit maar met een luchtstoot, zoals een "tsj" met kracht.', mouth: 'Zoals ㅈ maar je laat los met een scherpe luchtstoot. De klank "springt" eruit met energie.' },
  },
  kieuk: {
    en: { shape: 'ㅋ looks like ㄱ with an extra line — a hook that\'s "kicking."', sound: 'Think "kick" — your tongue hits harder and the sound explodes with a burst of air.', mouth: 'Say the k sound with a noticeable puff of air that you can feel on your hand. Stronger and more energetic than ㄱ.' },
    nl: { shape: 'ㅋ lijkt op ㄱ met een extra lijn — een haak die "trapt".', sound: 'Denk "kick" — je tong raakt harder en de klank barst uit met luchtstoot.', mouth: 'Zeg de k-klank met voelbare luchtstoot op je hand. Sterker en energieker dan ㄱ.' },
  },
  tieut: {
    en: { shape: 'ㅌ looks like the door ㄷ with a second top line: two strokes make it stronger.', sound: 'Think "two" or "top" — the t sound releases with a clear puff of air.', mouth: 'Say t with a sharp puff of air you can feel on your hand. More powerful than ㄷ.' },
    nl: { shape: 'ㅌ lijkt op deur ㄷ met een tweede bovenstreep: twee strepen maken hem sterker.', sound: 'Denk "twee" of "top" — de t-klank komt los met een duidelijke luchtstoot.', mouth: 'Zeg t met een scherpe luchtstoot die je op je hand voelt. Krachtiger dan ㄷ.' },
  },
  'pieup-aspirated': {
    en: { shape: 'ㅍ looks like ㅂ with extra lines, almost like a little pillar or frame.', sound: 'Think "puff" or "pillar" — p starts with closed lips, then bursts open with air.', mouth: 'Close your lips and release with a sharp burst of air. You should feel the air on your hand.' },
    nl: { shape: 'ㅍ lijkt op ㅂ met extra lijnen, bijna als een kleine pilaar of frame.', sound: 'Denk "puf" of "pilaar" — p begint met gesloten lippen en barst dan open met lucht.', mouth: 'Sluit je lippen en laat los met een scherpe luchtstoot. Je voelt de lucht op je hand.' },
  },
  hieut: {
    en: { shape: 'ㅎ looks like a hat on top of an open mouth — like someone smiling with a hat.', sound: 'Think "hat" — the h sound is like gentle breath, the softest consonant in Korean.', mouth: 'Let air flow gently through your throat and mouth, like a whisper. Very light and breathy.' },
    nl: { shape: 'ㅎ lijkt op een hoed boven een open mond — als iemand die glimlacht met een hoed.', sound: 'Denk "hoed" — de h-klank is als zachte adem, de zachtste medeklinker in het Koreaans.', mouth: 'Laat lucht zacht door je keel en mond stromen, als fluisteren. Erg licht en ademig.' },
  },
  ssanggiyeok: {
    en: { shape: 'ㄲ shows two hooks pressed together tightly.', sound: 'Double-hook = tense grip. It\'s like squeezing two hook sounds into one tight package.', mouth: 'Hold your throat and mouth tense for the whole sound. Don\'t add air — just tension.' },
    nl: { shape: 'ㄲ toont twee haken strak tegen elkaar geperst.', sound: 'Dubbele haak = strak grijpen. Het is als twee haakgeluiden in één strak pakket samenpersen.', mouth: 'Houd je keel en mond gespannen voor het hele geluid. Voeg geen lucht toe — alleen spanning.' },
  },
  ssangdigeut: {
    en: { shape: 'ㄸ shows two doors pressed together — a doubled, tense ㄷ.', sound: 'Double-door = held tension. Like clenching your teeth and tapping hard, but holding the tightness.', mouth: 'Say a tense t without releasing air. It is tight and crisp, no puff at all.' },
    nl: { shape: 'ㄸ toont twee deuren strak tegen elkaar — een verdubbelde, gespannen ㄷ.', sound: 'Dubbele deur = vastgehouden spanning. Alsof je je tanden op elkaar klemt en hard tikt, maar de spanning vasthoudt.', mouth: 'Zeg een gespannen t zonder lucht uit te stoten. Het is strak en scherp, helemaal geen puf.' },
  },
  ssangbieup: {
    en: { shape: 'ㅃ shows two bucket/lip shapes pressed together — doubled ㅂ.', sound: 'Double-bucket = super tense b/p. Pinch your lips tight, hold it, then release with no air.', mouth: 'Clench your lips tightly and release sharply. The tension is the key, not the air.' },
    nl: { shape: 'ㅃ toont twee bak/lip-vormen samengeperst — verdubbelde ㅂ.', sound: 'Dubbele bak = super gespannen b/p. Knijp je lippen strak, houd vast en laat los zonder lucht.', mouth: 'Klem je lippen strak en laat scherp los. De spanning is de sleutel, niet de lucht.' },
  },
  ssangsiot: {
    en: { shape: 'ㅆ shows two zigzags — doubled lightning bolts, more intense.', sound: 'Double-hiss = sharper and tighter. Like pressing your teeth harder and pushing air through with tension.', mouth: 'Make the s sound tighter and more energetic than ㅅ. More hiss, more edge.' },
    nl: { shape: 'ㅆ toont twee zigzags — verdubbelde bliksemschichten, meer intensiteit.', sound: 'Dubbele sissss = scherper en strakker. Als je tanden harder samendrukken en lucht erdoorheen duwen met spanning.', mouth: 'Maak het s-geluid strakker en energieker dan ㅅ. Meer gesis, meer scherp.' },
  },
  ssangjieut: {
    en: { shape: 'ㅉ shows two crowns pressed together — double-peaked, intense.', sound: 'Double-jazz = tense j-sound. Like holding the j-quality tight without letting the air escape.', mouth: 'Make the j-sound tense and tight. Release sharply without air — it\'s all about the held tension.' },
    nl: { shape: 'ㅉ toont twee kronen samengeperst — dubbele pieken, intensief.', sound: 'Dubbele jazz = gespannen j-klank. Zoals de j-kwaliteit strak vasthouden zonder de lucht los te laten.', mouth: 'Maak het j-geluid gespannen en strak. Laat scherp los zonder lucht — het gaat om vastgehouden spanning.' },
  },
  a: {
    en: { shape: 'ㅏ looks like a person cheering with one arm raised — open and bright.', sound: 'Think of the "ah!" sound — the most open, relaxed vowel. Open your mouth wide like saying "ahhh!"', mouth: 'Your mouth opens wide and naturally. Your jaw drops. Imagine the "a" in "father" or "calm."' },
    nl: { shape: 'ㅏ lijkt op een juichende persoon met één arm omhoog — open en helder.', sound: 'Denk aan "ahhh!" — de meest open, ontspannen klinker. Open je mond breed.', mouth: 'Je mond opent wijd en natuurlijk. Je kaak zakt. Zoals "a" in "vader".' },
  },
  ya: {
    en: { shape: 'ㅑ is ㅏ looking up and to the left — like someone saying "yea!" with a gesture.', sound: 'Start with a y-sound, then open into the a. It\'s "y" + "a" = "ya!" — like cheering with more energy.', mouth: 'Begin with your tongue high (like saying "yes"), then drop into open a.' },
    nl: { shape: 'ㅑ is ㅏ omhoog en naar links kijkend — als iemand "ja!" zegt met een gebaar.', sound: 'Begin met j-klank, dan open naar a. Het is "j" + "a" = "ja!" — juichen met meer energie.', mouth: 'Begin met je tong hoog (als "ja"), dan open naar ㅏ.' },
  },
  eo: {
    en: { shape: 'ㅓ looks like a question mark tilted — a backwards curve pointing inward.', sound: 'Think "uh?" — it\'s like asking a question with slight uncertainty. Not the rounded o, but an open "uh."', mouth: 'Your mouth is open but your lips stay flat and neutral. Say "uh" without rounding your lips at all.' },
    nl: { shape: 'ㅓ lijkt op een vraagteken scheef — een teruggebogen curve wijzend naar binnen.', sound: 'Denk "eh?" — het is als een vraag stellen met twijfel. Niet de ronde o, maar een open "uh".', mouth: 'Je mond is open maar je lippen blijven plat en neutraal. Zeg "uh" zonder je lippen te tuiten.' },
  },
  yeo: {
    en: { shape: 'ㅕ is ㅓ looking up and to the left — like answering "yeh?" with a nod.', sound: 'Start with y, then shift to the uh-sound. It\'s "y" + "uh" = "yuh" — like a questioning response.', mouth: 'Start with tongue high, then drop to the open, unrounded position of ㅓ.' },
    nl: { shape: 'ㅕ is ㅓ omhoog en naar links — als iemand "juh?" antwoordt met een knik.', sound: 'Begin met j, dan verschuif naar de uh-klank. Het is "j" + "uh" = "juh".', mouth: 'Begin met tong hoog, dan zak je naar de open, ongeronde positie van ㅓ.' },
  },
  o: {
    en: { shape: 'ㅗ looks like a bowl held up or a person with arms raised in "o" shape.', sound: 'Say "oh!" — your lips naturally round for this open-but-rounded vowel. Think of the sound in "go" or "oh no!"', mouth: 'Your lips form a clear O-shape — rounded and pushed forward slightly. Like whistling or saying "oh."' },
    nl: { shape: 'ㅗ lijkt op een kom omhoog of een persoon met armen in O-vorm.', sound: 'Zeg "oh!" — je lippen tuiten natuurlijk voor deze ronde klinker. Denk aan de klank in "go" of "oh nee!"', mouth: 'Je lippen vormen een duidelijke O — getuit en licht naar voren. Zoals fluiten of "oh" zeggen.' },
  },
  yo: {
    en: { shape: 'ㅛ is ㅗ looking up — like the rounded "o" with y-motion upward.', sound: 'Start with y-sound, then round into o. It\'s "y" + "o" = "yo!" — energetic and upbeat.', mouth: 'Begin with tongue high for y, then move lips into the rounded O-position.' },
    nl: { shape: 'ㅛ is ㅗ omhoog kijkend — de ronde o met j-beweging omhoog.', sound: 'Begin met j-klank, dan rond naar o. Het is "j" + "o" = "jo!" — energiek en vrolijk.', mouth: 'Begin met tong hoog voor j, dan beweeg je lippen naar de ronde O-positie.' },
  },
  u: {
    en: { shape: 'ㅜ looks like a bowl held down or lips compressed downward — deep and rounded.', sound: 'Say "oo" as in "moon" — deep, rounded, and mellow. It\'s the most closed, rounded vowel.', mouth: 'Your lips round and push forward into a tight, closed O. Very similar to the "oo" in "moon" or "food."' },
    nl: { shape: 'ㅜ lijkt op een kom omlaag of lippen samengeperst omlaag — diep en getuit.', sound: 'Zeg "oe" zoals in "boek" — diep, getuit en warm. De meest gesloten, ronde klinker.', mouth: 'Je lippen tuiten en drukken naar voren in een strakke, gesloten O. Zoals "oe" in "boek" of "voet."' },
  },
  yu: {
    en: { shape: 'ㅠ is ㅜ looking up — the deep rounded u with y-motion.', sound: 'Start with y, then round into the deep u-sound. It\'s "y" + "oo" = "you!" — rounded and full.', mouth: 'Begin with tongue high for y, then move lips into the tight, rounded O-position of ㅜ.' },
    nl: { shape: 'ㅠ is ㅜ omhoog kijkend — de diepe ronde oe met j-beweging.', sound: 'Begin met j, dan rond naar de diepe oe-klank. Het is "j" + "oe" = "joe!" — getuit en vol.', mouth: 'Begin met tong hoog voor j, dan beweeg je lippen naar de strakke, ronde O-positie van ㅜ.' },
  },
  eu: {
    en: { shape: 'ㅡ is a straight, flat line — like neutral, spread lips.', sound: 'Say "uh" (like in "blur") with your lips spread flat and wide. Never round them. It\'s the "flat u" — unique to Korean.', mouth: 'Start as if saying "oo," but flatten your lips sideways and spread them wide — like a big grin. Keep the back of your throat like "oo."', confusion: 'This is NOT the Dutch "eu" or the rounded "oo" — your lips stay flat and spread, never rounded or pursed.' },
    nl: { shape: 'ㅡ is een rechte, platte lijn — zoals neutrale, gespreide lippen.', sound: 'Zeg "uh" met je lippen plat en breed gespreid. Nooit tuiten. Het is de "vlakke oe" — uniek voor Koreaans.', mouth: 'Begin alsof je "oe" zegt, maar pers je lippen plat en breed — als een grote grijns. Houd de achterkant van je keel als "oe".', confusion: 'Dit is NIET de Nederlandse "eu" of ronde "oe" — je lippen blijven plat en gespreid, nooit getuit of samengeperst.' },
  },
  i: {
    en: { shape: 'ㅣ is a thin, vertical line — like a smile or a stretched, narrow opening.', sound: 'Say "ee" as in "see" — the brightest, most closed vowel. It\'s high and narrow, like a smile.', mouth: 'Your lips stretch into a slight smile. Your mouth is nearly closed but your jaw doesn\'t clench. Bright and energetic like "ee" in "see."' },
    nl: { shape: 'ㅣ is een dunne, verticale lijn — als een glimlach of smalle, gestrekte opening.', sound: 'Zeg "ie" zoals "niets" — de helderste, meest gesloten klinker. Hoog en smal, als een glimlach.', mouth: 'Je lippen strekken tot een lichte glimlach. Je mond is bijna gesloten maar je kaak spant niet. Helder en energiek zoals "ie" in "niet."' },
  },
  ae: {
    en: { shape: 'ㅐ stacks ㅏ on top of ㅣ — a mix of open and bright.', sound: 'It\'s between the "a" and "e" — like "aye" in "say." Modern Korean blurs this with ㅔ.', mouth: 'Start more open like ㅏ, but brighten it toward ㅣ. Like "e" in "bed" or "a" in "cat."' },
    nl: { shape: 'ㅐ stapelt ㅏ op ㅣ — een mix van open en helder.', sound: 'Het zit tussen "a" en "e" — zoals "ai" in "bai". Modern Koreaans vervaagt dit met ㅔ.', mouth: 'Begin meer open als ㅏ, maar maak het helder richting ㅣ. Zoals "e" in "bed".' },
  },
  yae: {
    en: { shape: 'ㅒ is ㅑ on top of ㅣ — a bright, energetic ae.', sound: 'Start with y, then the ae-sound. Like "yay!" — bright and celebratory.', mouth: 'Begin with tongue high for y, then open into the ae position.' },
    nl: { shape: 'ㅒ is ㅑ op ㅣ — een heldere, energieke ae.', sound: 'Begin met j, dan de ae-klank. Zoals "ja!" — helder en feestelijk.', mouth: 'Begin met tong hoog voor j, dan open in ae-positie.' },
  },
  e: {
    en: { shape: 'ㅔ stacks ㅓ on top of ㅣ — between uh and ee.', sound: 'It\'s like "e" in "bed" — a middle vowel. Modern Korean treats it very close to ㅐ.', mouth: 'Your mouth is partly open, not as wide as ㅏ but not as closed as ㅣ. Like the "e" in "bed" or "bet."' },
    nl: { shape: 'ㅔ stapelt ㅓ op ㅣ — tussen uh en ie.', sound: 'Het is als "e" in "bed" — een middenklinker. Modern Koreaans behandelt het dicht bij ㅐ.', mouth: 'Je mond is half open, niet zo wijd als ㅏ maar niet zo gesloten als ㅣ. Zoals "e" in "bed".' },
  },
  ye: {
    en: { shape: 'ㅖ is ㅕ on top of ㅣ — a y-colored e-sound.', sound: 'Start with y, then the e-sound. Like "yeh?" — a gentle, questioning sound.', mouth: 'Begin with tongue high for y, then move to the e-position.' },
    nl: { shape: 'ㅖ is ㅕ op ㅣ — een j-gekleurde e-klank.', sound: 'Begin met j, dan de e-klank. Zoals "je?" — een zachte, vragende klank.', mouth: 'Begin met tong hoog voor j, dan beweeg naar e-positie.' },
  },
  wa: {
    en: { shape: 'ㅘ stacks ㅗ (rounded o) on top of ㅏ (open a) — a glide from round to open.', sound: 'It\'s a smooth glide: "w" + "a." Start your lips rounded, then open to a. Like "wa" in "wand" or "want."', mouth: 'Round your lips for ㅗ, then glide open into the ㅏ position. One smooth motion.' },
    nl: { shape: 'ㅘ stapelt ㅗ (ronde o) op ㅏ (open a) — een glijding van rond naar open.', sound: 'Het is een gladde glijding: "w" + "a". Begin met ronde lippen, dan open naar a. Zoals "wa" in "wand".', mouth: 'Tuit je lippen voor ㅗ, dan glijdt open naar de ㅏ-positie. Één gladde beweging.' },
  },
  wae: {
    en: { shape: 'ㅙ stacks ㅗ (rounded) on top of ㅐ (bright) — from round to bright.', sound: 'Glide from rounded o to the ae-sound. Like "way" or "wey" — round then brighten.', mouth: 'Start lips rounded, then brighten toward the ae-position.' },
    nl: { shape: 'ㅙ stapelt ㅗ (getuit) op ㅐ (helder) — van rond naar helder.', sound: 'Glijd van ronde o naar ae-klank. Zoals "wei" — eerst rond, dan helderder.', mouth: 'Begin met ronde lippen, dan helderder richting ae-positie.' },
  },
  oe: {
    en: { shape: 'ㅚ stacks ㅗ (rounded) on top of ㅣ (bright) — historically o + i, today sounds like we/e.', sound: 'In modern Korean, it usually sounds like the "e" in "bed" rather than a true "oy" sound.', mouth: 'Pronounce it close to ㅔ — open your mouth to the e-position. Not a true rounded oe-sound in modern speech.' },
    nl: { shape: 'ㅚ stapelt ㅗ (getuit) op ㅣ (helder) — historisch o + ie, nu als we/e.', sound: 'In modern Koreaans klinkt het meestal als de "e" in "bed" in plaats van echt "oi".', mouth: 'Spreek het uit dicht bij ㅔ — open je mond naar e-positie. Niet echt getuit in modern spreken.' },
  },
  wo: {
    en: { shape: 'ㅝ stacks ㅜ (deep rounded u) on top of ㅓ (unrounded uh) — from deep round to open uh.', sound: 'Glide from deep rounded u-sound to the uh-sound. Like "wuh" but with roundedness at the start.', mouth: 'Start with tight, rounded lips for ㅜ, then open into the flat, unrounded ㅓ position.' },
    nl: { shape: 'ㅝ stapelt ㅜ (diepe ronde oe) op ㅓ (ongeronde uh) — van diep rond naar open uh.', sound: 'Glijdt van diepe ronde oe-klank naar uh-klank. Zoals "wuh" maar met rondheid aan het begin.', mouth: 'Begin met strakke, ronde lippen voor ㅜ, dan open naar de platte, ongeronde ㅓ-positie.' },
  },
  we: {
    en: { shape: 'ㅞ stacks ㅜ (deep rounded u) on top of ㅔ (bright e) — from deep round to bright e.', sound: 'Glide from deep rounded oo-sound to e. Like "way" but deeper and rounder at the start.', mouth: 'Start lips tightly rounded, then brighten and open toward the e-position.' },
    nl: { shape: 'ㅞ stapelt ㅜ (diepe ronde oe) op ㅔ (heldere e) — van diep rond naar heldere e.', sound: 'Glijd van diepe ronde oe-klank naar e. Zoals "wei" maar dieper en ronder aan het begin.', mouth: 'Begin met strakke ronde lippen, dan helderder en open richting e-positie.' },
  },
  wi: {
    en: { shape: 'ㅟ stacks ㅜ (deep rounded u) on top of ㅣ (bright i) — from deep round to bright smile.', sound: 'Glide from deep rounded oo to the bright ee. Like "wee!" — round and full, then bright and smile-like.', mouth: 'Start with tight, rounded lips (ㅜ position), then smile and brighten into ㅣ.' },
    nl: { shape: 'ㅟ stapelt ㅜ (diepe ronde oe) op ㅣ (heldere ie) — van diep rond naar heldere glimlach.', sound: 'Glijdt van diepe ronde oe naar heldere ie. Zoals "wie!" — rond en vol, dan helder en lachend.', mouth: 'Begin met strakke, ronde lippen (ㅜ-positie), dan glimlach en helder naar ㅣ.' },
  },
  ui: {
    en: { shape: 'ㅢ stacks ㅡ (flat line) on top of ㅣ (bright i) — from flat spread lips to bright smile.', sound: 'Glide from the flat "uh" to the bright "ee." Start with flat lips, brighten into a smile.', mouth: 'Start with lips spread flat and wide, then brighten and smile into the ㅣ position. Unique and tricky!', confusion: 'NOT like English "we" or Dutch "ui" — your lips start flat and wide (like a grin with ㅡ), then smile into ㅣ.' },
    nl: { shape: 'ㅢ stapelt ㅡ (platte lijn) op ㅣ (heldere ie) — van platte gespreide lippen naar heldere glimlach.', sound: 'Glijdt van de platte "uh" naar heldere "ie". Begin met platte lippen, helder naar glimlach.', mouth: 'Begin met lippen plat en breed gespreid, dan helder en lach naar ㅣ-positie. Uniek en lastig!', confusion: 'NIET als Nederlandse "ui" — je lippen beginnen plat en breed (grijns met ㅡ), dan lach naar ㅣ.' },
  },
}

export const hangulMnemonicVisuals: Record<string, HangulMnemonicVisual> = {
  giyeok: {
    kind: 'hook',
    label: { en: 'hook', nl: 'haak' },
    alt: { en: 'A hooked staff shaped like ㄱ.', nl: 'Een haakvormige staf in de vorm van ㄱ.' },
    imageSrc: '/artwork/mnemonics/giyeok-hook.png',
  },
  nieun: {
    kind: 'nose',
    label: { en: 'nose', nl: 'neus' },
    alt: { en: 'A simple side-view nose bridge shaped like ㄴ.', nl: 'Een eenvoudige neuslijn in de vorm van ㄴ.' },
    imageSrc: '/artwork/mnemonics/nieun-nose.png',
  },
  digeut: {
    kind: 'door',
    label: { en: 'door', nl: 'deur' },
    alt: { en: 'An open door frame shaped like ㄷ.', nl: 'Een open deurkozijn in de vorm van ㄷ.' },
  },
  rieul: {
    kind: 'rattlesnake',
    label: { en: 'rattlesnake', nl: 'ratelslang' },
    alt: { en: 'A rattlesnake curling in a ㄹ-like path.', nl: 'Een ratelslang die kronkelt als ㄹ.' },
    imageSrc: '/artwork/mnemonics/rieul-rattlesnake.png',
  },
  mieum: {
    kind: 'mouth',
    label: { en: 'mouth', nl: 'mond' },
    alt: { en: 'A square mouth shape matching ㅁ.', nl: 'Een vierkante mondvorm die past bij ㅁ.' },
  },
  bieup: {
    kind: 'bucket',
    label: { en: 'bucket', nl: 'bak' },
    alt: { en: 'A bucket-like shape that echoes ㅂ.', nl: 'Een bakvorm die lijkt op ㅂ.' },
  },
  siot: {
    kind: 'hiss',
    label: { en: 'summit hiss', nl: 'spitse s' },
    alt: { en: 'A sharp summit-like hissing shape matching ㅅ.', nl: 'Een spitse, sissende vorm die past bij ㅅ.' },
  },
  ieung: {
    kind: 'ring',
    label: { en: 'silent ring', nl: 'stille ring' },
    alt: { en: 'An empty ring for silent initial ㅇ.', nl: 'Een lege ring voor stille begin-ㅇ.' },
  },
  jieut: {
    kind: 'crown',
    label: { en: 'jazz crown', nl: 'jazzkroon' },
    alt: { en: 'A small crown with a pointed top like ㅈ.', nl: 'Een kleine kroon met een punt zoals ㅈ.' },
  },
  chieut: {
    kind: 'crown-burst',
    label: { en: 'ch burst', nl: 'tsj-lucht' },
    alt: { en: 'A crown with an extra burst mark for aspirated ㅊ.', nl: 'Een kroon met extra luchtstoot voor ㅊ.' },
  },
  kieuk: {
    kind: 'kick',
    label: { en: 'kick', nl: 'kick' },
    alt: { en: 'A kicking hook with an extra motion line like ㅋ.', nl: 'Een trappende haak met extra bewegingslijn zoals ㅋ.' },
  },
  tieut: {
    kind: 'spring',
    label: { en: 'two-line t', nl: 'twee-lijn t' },
    alt: { en: 'An extra top line added to the ㄷ door shape for airy ㅌ.', nl: 'Een extra bovenstreep op de ㄷ-deurvorm voor luchtige ㅌ.' },
  },
  'pieup-aspirated': {
    kind: 'puff',
    label: { en: 'puff pillar', nl: 'puf-pilaar' },
    alt: { en: 'A pillar-like ㅍ shape with puffed air lines.', nl: 'Een pilaarachtige ㅍ-vorm met puf-luchtlijnen.' },
  },
  hieut: {
    kind: 'hat',
    label: { en: 'hat', nl: 'hoed' },
    alt: { en: 'A hat above an open mouth for ㅎ.', nl: 'Een hoed boven een open mond voor ㅎ.' },
  },
  ssanggiyeok: {
    kind: 'double-hook',
    label: { en: 'double hook', nl: 'dubbele haak' },
    alt: { en: 'Two tight hooks pressed together for ㄲ.', nl: 'Twee strakke haken naast elkaar voor ㄲ.' },
  },
  ssangdigeut: {
    kind: 'double-door',
    label: { en: 'double door', nl: 'dubbele deur' },
    alt: { en: 'Two tight door frames for ㄸ.', nl: 'Twee strakke deurkozijnen voor ㄸ.' },
  },
  ssangbieup: {
    kind: 'double-mouth',
    label: { en: 'double lips', nl: 'dubbele lippen' },
    alt: { en: 'Two tight lip shapes for ㅃ.', nl: 'Twee strakke lipvormen voor ㅃ.' },
  },
  ssangsiot: {
    kind: 'double-hiss',
    label: { en: 'double hiss', nl: 'dubbel sissen' },
    alt: { en: 'Two sharp hissing zigzags for ㅆ.', nl: 'Twee scherpe sissende zigzags voor ㅆ.' },
  },
  ssangjieut: {
    kind: 'double-crown',
    label: { en: 'double jazz', nl: 'dubbele jazz' },
    alt: { en: 'Two tight crown points for ㅉ.', nl: 'Twee strakke kroonpunten voor ㅉ.' },
  },
  a: {
    kind: 'arm-up',
    label: { en: 'ah arm', nl: 'ah-arm' },
    alt: { en: 'A person raising one arm like the shape ㅏ.', nl: 'Een persoon met een arm omhoog zoals ㅏ.' },
  },
  ya: {
    kind: 'double-arm-up',
    label: { en: 'ya cheer', nl: 'ja-juich' },
    alt: { en: 'A cheering person with two raised marks for ㅑ.', nl: 'Een juichend persoon met twee streepjes voor ㅑ.' },
  },
  eo: {
    kind: 'question',
    label: { en: 'uh?', nl: 'eh?' },
    alt: { en: 'A question mark leaning inward like ㅓ.', nl: 'Een vraagteken dat naar binnen leunt zoals ㅓ.' },
  },
  yeo: {
    kind: 'double-question',
    label: { en: 'yuh?', nl: 'juh?' },
    alt: { en: 'A double-mark question shape for ㅕ.', nl: 'Een vraagvorm met dubbele markering voor ㅕ.' },
  },
  o: {
    kind: 'bowl-up',
    label: { en: 'bowl up', nl: 'kom omhoog' },
    alt: { en: 'A bowl held upward matching ㅗ.', nl: 'Een kom omhoog die past bij ㅗ.' },
  },
  yo: {
    kind: 'double-bowl-up',
    label: { en: 'yo bowl', nl: 'jo-kom' },
    alt: { en: 'A bowl held upward with two inner marks for ㅛ.', nl: 'Een kom omhoog met twee markeringen voor ㅛ.' },
  },
  u: {
    kind: 'bowl-down',
    label: { en: 'bowl down', nl: 'kom omlaag' },
    alt: { en: 'A bowl turned downward matching ㅜ.', nl: 'Een kom omlaag die past bij ㅜ.' },
  },
  yu: {
    kind: 'double-bowl-down',
    label: { en: 'you bowl', nl: 'joe-kom' },
    alt: { en: 'A bowl turned downward with two marks for ㅠ.', nl: 'Een kom omlaag met twee markeringen voor ㅠ.' },
  },
  eu: {
    kind: 'flat-grin',
    label: { en: 'flat grin', nl: 'platte grijns' },
    alt: { en: 'Flat spread lips matching ㅡ.', nl: 'Platte gespreide lippen die passen bij ㅡ.' },
  },
  i: {
    kind: 'smile-line',
    label: { en: 'smile line', nl: 'glimlachlijn' },
    alt: { en: 'A bright narrow smile line matching ㅣ.', nl: 'Een smalle glimlachlijn die past bij ㅣ.' },
  },
  ae: {
    kind: 'open-bright',
    label: { en: 'bright a', nl: 'heldere a' },
    alt: { en: 'An open a shape brightened by a smile line for ㅐ.', nl: 'Een open a-vorm helderder gemaakt met een glimlachlijn voor ㅐ.' },
  },
  yae: {
    kind: 'yay',
    label: { en: 'yay', nl: 'ja!' },
    alt: { en: 'A cheerful double-mark bright vowel for ㅒ.', nl: 'Een vrolijke heldere klinker met dubbele markering voor ㅒ.' },
  },
  e: {
    kind: 'middle-e',
    label: { en: 'bed e', nl: 'bed-e' },
    alt: { en: 'A middle e shape made from ㅓ and a smile line for ㅔ.', nl: 'Een midden-e-vorm uit ㅓ en een glimlachlijn voor ㅔ.' },
  },
  ye: {
    kind: 'yeh',
    label: { en: 'yeh?', nl: 'je?' },
    alt: { en: 'A y-colored e shape for ㅖ.', nl: 'Een j-gekleurde e-vorm voor ㅖ.' },
  },
  wa: {
    kind: 'wa',
    label: { en: 'wa glide', nl: 'wa-glijder' },
    alt: { en: 'A rounded-to-open glide for ㅘ.', nl: 'Een glijding van rond naar open voor ㅘ.' },
  },
  wae: {
    kind: 'way',
    label: { en: 'way glide', nl: 'wei-glijder' },
    alt: { en: 'A rounded-to-bright glide for ㅙ.', nl: 'Een glijding van rond naar helder voor ㅙ.' },
  },
  oe: {
    kind: 'we',
    label: { en: 'modern we', nl: 'moderne we' },
    alt: { en: 'A rounded bowl plus smile line for modern ㅚ.', nl: 'Een ronde kom plus glimlachlijn voor moderne ㅚ.' },
  },
  wo: {
    kind: 'wo',
    label: { en: 'wuh glide', nl: 'wuh-glijder' },
    alt: { en: 'A deep rounded-to-uh glide for ㅝ.', nl: 'Een diepe ronde glijding naar uh voor ㅝ.' },
  },
  we: {
    kind: 'deep-way',
    label: { en: 'deep way', nl: 'diepe wei' },
    alt: { en: 'A deep rounded-to-e glide for ㅞ.', nl: 'Een diepe ronde glijding naar e voor ㅞ.' },
  },
  wi: {
    kind: 'wee',
    label: { en: 'wee', nl: 'wie' },
    alt: { en: 'A rounded-to-smile glide for ㅟ.', nl: 'Een ronde glijding naar glimlach voor ㅟ.' },
  },
  ui: {
    kind: 'flat-smile',
    label: { en: 'flat to smile', nl: 'plat naar lach' },
    alt: { en: 'Flat lips sliding into a smile for ㅢ.', nl: 'Platte lippen die naar een glimlach glijden voor ㅢ.' },
  },
}

export function getHangulMnemonic(char: HangulCharacter, locale: Locale): HangulMnemonic {
  return char.mnemonics?.[locale] ?? hangulMnemonics[char.id]?.[locale] ?? hangulMnemonics[char.id]?.en ?? {
    shape: char.descriptions[locale] ?? char.descriptions.en,
    sound: char.romanization,
  }
}

export function getHangulMnemonicVisual(char: HangulCharacter): HangulMnemonicVisual | undefined {
  const visual = hangulMnemonicVisuals[char.id]
  if (!visual) return undefined

  return {
    ...visual,
    imageSrc: visual.imageSrc ?? `/artwork/mnemonics/${char.id}-${visual.kind}.png`,
  }
}

export const allCharacters: HangulCharacter[] = [...consonants, ...vowels]
