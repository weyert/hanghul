import type { Locale } from '../contexts/LanguageContext'

/**
 * Visual comparisons for easily confused character pairs/sets.
 * Highlights the key visual and auditory differences.
 */

export interface ConfusionComparison {
  chars: string[]  // e.g., ['ㄱ', 'ㅋ', 'ㄲ']
  ids: string[]    // e.g., ['giyeok', 'kieuk', 'ssanggiyeok']
  title: Record<Locale, string>
  description: Record<Locale, string>
  differences: Array<{
    aspect: 'shape' | 'sound' | 'tension' | 'air'
    key: Record<Locale, string>
    values: Record<string, Record<Locale, string>>  // id -> locale -> description
  }>
}

export const confusionSetComparisons: ConfusionComparison[] = [
  {
    chars: ['ㄱ', 'ㅋ', 'ㄲ'],
    ids: ['giyeok', 'kieuk', 'ssanggiyeok'],
    title: {
      en: 'Hook (ㄱ) vs Kick (ㅋ) vs Grip-Hold (ㄲ)',
      nl: 'Haak (ㄱ) vs Trap (ㅋ) vs Grijpen (ㄲ)',
    },
    description: {
      en: 'The most confusing consonant set! The KEY difference is HOW you produce the sound, not WHAT sound you make.',
      nl: 'De meest verwarrende medeklinkerset! Het SLEUTEL verschil is HOE je de klank voortbrengt, niet WAT geluid je maakt.',
    },
    differences: [
      {
        aspect: 'shape',
        key: { en: 'Visual Shape', nl: 'Visuele vorm' },
        values: {
          giyeok: { en: 'Simple hook', nl: 'Eenvoudige haak' },
          kieuk: { en: 'Hook + extra line', nl: 'Haak + extra lijn' },
          ssanggiyeok: { en: 'Two hooks together', nl: 'Twee haaken samen' },
        },
      },
      {
        aspect: 'sound',
        key: { en: 'Basic Sound', nl: 'Basis klank' },
        values: {
          giyeok: { en: 'g/k (depending on position)', nl: 'g/k (afhankelijk van positie)' },
          kieuk: { en: 'Strong k (with air)', nl: 'Sterke k (met lucht)' },
          ssanggiyeok: { en: 'Tight k (without air)', nl: 'Strakke k (zonder lucht)' },
        },
      },
      {
        aspect: 'air',
        key: { en: 'Air Release', nl: 'Luchtstoot' },
        values: {
          giyeok: { en: '❌ No air', nl: '❌ Geen lucht' },
          kieuk: { en: '✓ Clear puff of air', nl: '✓ Duidelijke luchtstoot' },
          ssanggiyeok: { en: '❌ No air (but tense)', nl: '❌ Geen lucht (maar gespannen)' },
        },
      },
      {
        aspect: 'tension',
        key: { en: 'Tension/Tightness', nl: 'Spanning' },
        values: {
          giyeok: { en: 'Relaxed', nl: 'Ontspannen' },
          kieuk: { en: 'Energetic burst', nl: 'Energieke uitbarsting' },
          ssanggiyeok: { en: 'Held tight (key feature)', nl: 'Strak vastgehouden (sleutel)' },
        },
      },
    ],
  },
  {
    chars: ['ㄷ', 'ㅌ', 'ㄸ'],
    ids: ['digeut', 'tieut', 'ssangdigeut'],
    title: {
      en: 'Spoon (ㄷ) vs Spring (ㅌ) vs Double-Tap (ㄸ)',
      nl: 'Lepel (ㄷ) vs Veer (ㅌ) vs Dubbele-Tik (ㄸ)',
    },
    description: {
      en: 'Same three-way contrast: natural vs aspiration vs tension.',
      nl: 'Dezelfde driewegcontrast: natuurlijk vs aspiratie vs spanning.',
    },
    differences: [
      {
        aspect: 'air',
        key: { en: 'Air Release', nl: 'Luchtstoot' },
        values: {
          digeut: { en: '❌ No air', nl: '❌ Geen lucht' },
          tieut: { en: '✓ Noticeable puff', nl: '✓ Merkbare luchtstoot' },
          ssangdigeut: { en: '❌ No air (tight)', nl: '❌ Geen lucht (strak)' },
        },
      },
      {
        aspect: 'tension',
        key: { en: 'Tension', nl: 'Spanning' },
        values: {
          digeut: { en: 'Natural', nl: 'Natuurlijk' },
          tieut: { en: 'Explosive', nl: 'Explosief' },
          ssangdigeut: { en: 'Held tight', nl: 'Strak vastgehouden' },
        },
      },
    ],
  },
  {
    chars: ['ㅂ', 'ㅍ', 'ㅃ'],
    ids: ['bieup', 'pieup-aspirated', 'ssangbieup'],
    title: {
      en: 'Lips (ㅂ) vs Puff (ㅍ) vs Pinch (ㅃ)',
      nl: 'Lippen (ㅂ) vs Puf (ㅍ) vs Knijpen (ㅃ)',
    },
    description: {
      en: 'Three-way contrast of lip sounds: natural vs aspiration vs tension.',
      nl: 'Driewegcontrast van lipklanken: natuurlijk vs aspiratie vs spanning.',
    },
    differences: [
      {
        aspect: 'air',
        key: { en: 'Air Release', nl: 'Luchtstoot' },
        values: {
          bieup: { en: '❌ Gentle, no air', nl: '❌ Zacht, geen lucht' },
          'pieup-aspirated': { en: '✓ Strong burst', nl: '✓ Sterke luchtstoot' },
          ssangbieup: { en: '❌ No air (tense)', nl: '❌ Geen lucht (gespannen)' },
        },
      },
    ],
  },
  {
    chars: ['ㅈ', 'ㅊ', 'ㅉ'],
    ids: ['jieut', 'chieut', 'ssangjieut'],
    title: {
      en: 'Crown (ㅈ) vs Crown-Burst (ㅊ) vs Double-Crown (ㅉ)',
      nl: 'Kroon (ㅈ) vs Uitbarsting (ㅊ) vs Dubbel-Kroon (ㅉ)',
    },
    description: {
      en: 'The softest versions of the aspiration/tension contrast.',
      nl: 'De zachtste versies van het aspiratie/spanning contrast.',
    },
    differences: [
      {
        aspect: 'air',
        key: { en: 'Air Release', nl: 'Luchtstoot' },
        values: {
          jieut: { en: '❌ Soft, no air', nl: '❌ Zacht, geen lucht' },
          chieut: { en: '✓ Burst of air', nl: '✓ Luchtstoot' },
          ssangjieut: { en: '❌ No air (tight)', nl: '❌ Geen lucht (strak)' },
        },
      },
    ],
  },
  {
    chars: ['ㅏ', 'ㅑ'],
    ids: ['a', 'ya'],
    title: {
      en: 'Cheering (ㅏ) vs Cheering+ (ㅑ)',
      nl: 'Juichen (ㅏ) vs Juichen+ (ㅑ)',
    },
    description: {
      en: 'The second is the first with a Y-sound added at the beginning.',
      nl: 'De tweede is de eerste met een J-klank aan het begin.',
    },
    differences: [
      {
        aspect: 'shape',
        key: { en: 'Shape Direction', nl: 'Vorm Richting' },
        values: {
          a: { en: 'Arm pointing right (→)', nl: 'Arm wijzend naar rechts (→)' },
          ya: { en: 'Arm pointing up-left (↗)', nl: 'Arm wijzend omhoog-links (↗)' },
        },
      },
      {
        aspect: 'sound',
        key: { en: 'Sound', nl: 'Klank' },
        values: {
          a: { en: '"ah!" (pure a)', nl: '"ah!" (puur a)' },
          ya: { en: '"yah!" (y + a)', nl: '"jah!" (j + a)' },
        },
      },
    ],
  },
  {
    chars: ['ㅓ', 'ㅔ'],
    ids: ['eo', 'e'],
    title: {
      en: 'Question (ㅓ) vs Eh (ㅔ)',
      nl: 'Vraag (ㅓ) vs Eh (ㅔ)',
    },
    description: {
      en: 'Very similar in modern Korean! Often indistinguishable for learners.',
      nl: 'Zeer vergelijkbaar in modern Koreaans! Vaak ononderscheidbaar voor leerders.',
    },
    differences: [
      {
        aspect: 'shape',
        key: { en: 'Shape', nl: 'Vorm' },
        values: {
          eo: { en: 'Backwards question mark (curves right)', nl: 'Omgekeerd vraagteken (bocht naar rechts)' },
          e: { en: 'Stacked vertically (ㅓ + ㅣ)', nl: 'Gestapeld verticaal (ㅓ + ㅣ)' },
        },
      },
      {
        aspect: 'sound',
        key: { en: 'Sound (Modern)', nl: 'Klank (Modern)' },
        values: {
          eo: { en: 'Usually "eh" (same as ㅔ)', nl: 'Meestal "eh" (hetzelfde als ㅔ)' },
          e: { en: 'Usually "eh" (same as ㅓ)', nl: 'Meestal "eh" (hetzelfde als ㅓ)' },
        },
      },
    ],
  },
  {
    chars: ['ㅗ', 'ㅜ'],
    ids: ['o', 'u'],
    title: {
      en: 'Bowl Up (ㅗ) vs Bowl Down (ㅜ)',
      nl: 'Kom Omhoog (ㅗ) vs Kom Omlaag (ㅜ)',
    },
    description: {
      en: 'Clear visual and auditory contrast: one points up, one points down.',
      nl: 'Duidelijk visueel en auditief contrast: één wijst omhoog, één omlaag.',
    },
    differences: [
      {
        aspect: 'shape',
        key: { en: 'Shape Direction', nl: 'Vorm Richting' },
        values: {
          o: { en: 'Bowl lifted up (↑)', nl: 'Kom omhoog getild (↑)' },
          u: { en: 'Bowl hanging down (↓)', nl: 'Kom omlaag hangend (↓)' },
        },
      },
      {
        aspect: 'sound',
        key: { en: 'Sound', nl: 'Klank' },
        values: {
          o: { en: '"oh" — open and round', nl: '"oh" — open en geruifd' },
          u: { en: '"oo" — deep and round', nl: '"oe" — diep en getuikt' },
        },
      },
    ],
  },
  {
    chars: ['ㅡ', 'ㅣ'],
    ids: ['eu', 'i'],
    title: {
      en: 'Flat Grin (ㅡ) vs Smile Line (ㅣ)',
      nl: 'Platte Grijns (ㅡ) vs Glimlachlijn (ㅣ)',
    },
    description: {
      en: 'Horizontal vs Vertical: the flattest vowel vs the smallest vowel.',
      nl: 'Horizontaal vs Verticaal: de vlakste klinker vs de kleinste klinker.',
    },
    differences: [
      {
        aspect: 'shape',
        key: { en: 'Shape', nl: 'Vorm' },
        values: {
          eu: { en: 'Horizontal line (━)', nl: 'Horizontale lijn (━)' },
          i: { en: 'Vertical line (┃)', nl: 'Verticale lijn (┃)' },
        },
      },
      {
        aspect: 'sound',
        key: { en: 'Sound', nl: 'Klank' },
        values: {
          eu: { en: '"uh" with flat smile (unique!)', nl: '"uh" met platte grijns (uniek!)' },
          i: { en: '"ee" with smile', nl: '"ie" met glimlach' },
        },
      },
    ],
  },
]
