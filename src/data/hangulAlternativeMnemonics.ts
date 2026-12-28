import type { Locale } from '../contexts/LanguageContext'
import type { HangulMnemonicAlt } from './hangul'

/**
 * Alternative mnemonics for characters that don't resonate with the primary mnemonic.
 * Organized by learning style: visual, kinesthetic, auditory, spatial
 */

export const alternativeMnemonics: Record<string, Record<Locale, HangulMnemonicAlt[]>> = {
  giyeok: {
    en: [
      {
        shape: 'ㄱ looks like an angle bracket < pointing left.',
        sound: 'Grip - the action of holding something firmly.',
        mouth: 'Hold your throat and mouth tense, like gripping something.',
        style: 'visual',
        label: 'angle bracket',
      },
      {
        shape: 'ㄱ is like your chin tucking in (bend your chin down).',
        sound: 'The motion of pulling back, like withdrawing your neck.',
        mouth: 'Feel your throat tense as you say it, like recoiling.',
        style: 'kinesthetic',
        label: 'chin tuck action',
      },
    ],
    nl: [
      {
        shape: 'ㄱ lijkt op een punthaken < naar links wijzend.',
        sound: 'Grijpen - de actie van iets stevig vasthouden.',
        mouth: 'Houd je keel en mond gespannen, als je iets grijpt.',
        style: 'visual',
        label: 'punthaak',
      },
      {
        shape: 'ㄱ is als je kin ingetrokken (buig je kin omlaag).',
        sound: 'De beweging van terugtrekken, zoals je nek intrekken.',
        mouth: 'Voel je keel spannen terwijl je het zegt, als teruggrijzen.',
        style: 'kinesthetic',
        label: 'kin ingetrokken actie',
      },
    ],
  },
  digeut: {
    en: [
      {
        shape: 'ㄷ looks like a step down ⊢ or a right angle.',
        sound: 'Down - the direction of the shape, top to bottom.',
        mouth: 'Tongue taps down against the ridge, a downward motion.',
        style: 'spatial',
        label: 'step down shape',
      },
      {
        shape: 'ㄷ is like a tongue pressing down on a flat surface.',
        sound: 'Drop - your tongue drops and taps.',
        mouth: 'Feel your tongue tap down sharply, then release up.',
        style: 'kinesthetic',
        label: 'tongue tap down',
      },
    ],
    nl: [
      {
        shape: 'ㄷ lijkt op een trap omlaag ⊢ of een rechte hoek.',
        sound: 'Down - de richting van de vorm, van boven naar beneden.',
        mouth: 'Tong tikt omlaag tegen de rand, een neerwaartse beweging.',
        style: 'spatial',
        label: 'trap omlaag vorm',
      },
      {
        shape: 'ㄷ is als je tong die omlaag drukt op een plat oppervlak.',
        sound: 'Laat vallen - je tong valt en tikt.',
        mouth: 'Voel je tong scherp omlaag tikken, dan los loslaten.',
        style: 'kinesthetic',
        label: 'tong tik omlaag',
      },
    ],
  },
  rieul: {
    en: [
      {
        shape: 'ㄹ looks like two bumps or a railroad track shape.',
        sound: 'Rattle - the quick, repeated flicking motion.',
        mouth: 'Your tongue rapidly taps in place, creating a rattle-like sound.',
        style: 'auditory',
        label: 'rattle motion',
      },
      {
        shape: 'ㄹ is like a rope coil or spiral downward.',
        sound: 'Roll - even though you DON\'T roll, the shape suggests curving motion.',
        mouth: 'Think of a rope being tossed and curling down.',
        style: 'visual',
        label: 'rope spiral',
      },
    ],
    nl: [
      {
        shape: 'ㄹ lijkt op twee hobbels of spoorlijnen.',
        sound: 'Ratel - de snelle, herhaalde flikkering.',
        mouth: 'Je tong tikt snel op dezelfde plaats, creëert een rateling.',
        style: 'auditory',
        label: 'ratelbeweging',
      },
      {
        shape: 'ㄹ is als een touwspoel of spiraal omlaag.',
        sound: 'Rollen - hoewel je NIET rolt, suggereert de vorm kromming.',
        mouth: 'Denk aan een touw dat gegooid en kronkelend omlaag valt.',
        style: 'visual',
        label: 'touwspiraal',
      },
    ],
  },
  mieum: {
    en: [
      {
        shape: 'ㅁ is your lips pressed together, a mouth shape.',
        sound: 'Mmm - the humming sound made by closed lips.',
        mouth: 'Hum and feel the vibration: mmmmm.',
        style: 'kinesthetic',
        label: 'lip hum',
      },
      {
        shape: 'ㅁ is like two curved lips with space between.',
        sound: 'Mama - both the word AND the sound come from lips.',
        mouth: 'Say "mama" and feel your lips do all the work.',
        style: 'auditory',
        label: 'mama sound',
      },
    ],
    nl: [
      {
        shape: 'ㅁ is je lippen samengeperst, een mondvorm.',
        sound: 'Mmm - het zoemen gemaakt door gesloten lippen.',
        mouth: 'Zoem en voel de trillingen: mmmmm.',
        style: 'kinesthetic',
        label: 'lip zoemen',
      },
      {
        shape: 'ㅁ is als twee gebogen lippen met ruimte ertussenin.',
        sound: 'Mama - zowel het woord ALS de klank komen van lippen.',
        mouth: 'Zeg "mama" en voel je lippen alles doen.',
        style: 'auditory',
        label: 'mama klank',
      },
    ],
  },
  bieup: {
    en: [
      {
        shape: 'ㅂ looks like two rounded mounds or hills.',
        sound: 'Boom - the plosive burst of sound from lips opening.',
        mouth: 'Your lips open with a pop: buh-boom!',
        style: 'auditory',
        label: 'pop sound',
      },
      {
        shape: 'ㅂ is like lips rounded and ready to "blow a kiss."',
        sound: 'Blow - the action of releasing air from pursed lips.',
        mouth: 'Purse and release like blowing a kiss.',
        style: 'kinesthetic',
        label: 'kiss blow',
      },
    ],
    nl: [
      {
        shape: 'ㅂ lijkt op twee afgeronde heuvels of bulten.',
        sound: 'Boem - de plosieve burst van geluid van lippen die openen.',
        mouth: 'Je lippen openen met een pop: buh-boem!',
        style: 'auditory',
        label: 'pop geluid',
      },
      {
        shape: 'ㅂ is als lippen getuikt en klaar om een "kusje te blazen".',
        sound: 'Blazen - de actie van lucht uit samengeperste lippen loslaten.',
        mouth: 'Tuit en laat los als je een kusje blaast.',
        style: 'kinesthetic',
        label: 'kusje blazen',
      },
    ],
  },
  siot: {
    en: [
      {
        shape: 'ㅅ looks like a feather or quill pointing up.',
        sound: 'Slice - cutting air sharply with teeth.',
        mouth: 'Your teeth are close, and air slices between them.',
        style: 'visual',
        label: 'feather shape',
      },
      {
        shape: 'ㅅ is like a sharp fang or serpent tongue.',
        sound: 'Sss-snake - the sound snakes make.',
        mouth: 'Say "ssssss" like a snake hissing.',
        style: 'auditory',
        label: 'snake hiss',
      },
    ],
    nl: [
      {
        shape: 'ㅅ lijkt op een veer of ganzenveer omhoog wijzend.',
        sound: 'Snij - lucht scherp snijden met tanden.',
        mouth: 'Je tanden zijn dicht, en lucht snijdt ertussenin.',
        style: 'visual',
        label: 'veervorm',
      },
      {
        shape: 'ㅅ is als een scherpe slagtand of slangentong.',
        sound: 'Ssss-slang - het geluid dat slangen maken.',
        mouth: 'Zeg "ssssss" zoals een slang die sist.',
        style: 'auditory',
        label: 'slang sissing',
      },
    ],
  },
  a: {
    en: [
      {
        shape: 'ㅏ is like a person with their mouth wide open, surprised.',
        sound: 'Aah - the exclamation of surprise or wonder.',
        mouth: 'Drop your jaw as far as it naturally goes.',
        style: 'kinesthetic',
        label: 'surprise aah',
      },
      {
        shape: 'ㅏ is a vertical line with a horizontal arm — like a stick figure arm reaching.',
        sound: 'A - the first letter of the alphabet, the most basic vowel.',
        mouth: 'The most open, most natural vowel sound in all languages.',
        style: 'visual',
        label: 'reaching arm',
      },
    ],
    nl: [
      {
        shape: 'ㅏ is als een persoon met wijd open mond, verrast.',
        sound: 'Aah - de uitroep van verrassing of verwondering.',
        mouth: 'Laat je kaak zo ver vallen als natuurlijk.',
        style: 'kinesthetic',
        label: 'verrassing aah',
      },
      {
        shape: 'ㅏ is een verticale lijn met een horizontale arm — als een stokfiguur arm reikt.',
        sound: 'A - de eerste letter van het alfabet, de meest basale klinker.',
        mouth: 'De meest open, meest natuurlijke klank in alle talen.',
        style: 'visual',
        label: 'reikende arm',
      },
    ],
  },
  eo: {
    en: [
      {
        shape: 'ㅓ is like a mirror image of ㅏ — reversed and different.',
        sound: 'Error - something going wrong, the opposite of "a".',
        mouth: 'Your mouth doesn\'t do what it would for ㅏ — it opens differently.',
        style: 'spatial',
        label: 'mirror opposite',
      },
      {
        shape: 'ㅓ is like an upside-down smile or a questioning look.',
        sound: 'Uh - the uncertain, questioning sound, like "huh?"',
        mouth: 'Your throat is open but your mouth is neutral, almost confused.',
        style: 'kinesthetic',
        label: 'uncertain huh',
      },
    ],
    nl: [
      {
        shape: 'ㅓ is als een spiegelafbeelding van ㅏ — omgekeerd en anders.',
        sound: 'Fout - iets gaat mis, het tegenovergestelde van "a".',
        mouth: 'Je mond doet niet wat het zou doen voor ㅏ — het opent anders.',
        style: 'spatial',
        label: 'spiegelomgekeerd',
      },
      {
        shape: 'ㅓ is als een ondersteboven glimlach of een vragend gezicht.',
        sound: 'Uh - het onzekere, vragende geluid, zoals "huh?"',
        mouth: 'Je keel is open maar je mond is neutraal, bijna verward.',
        style: 'kinesthetic',
        label: 'onzekere huh',
      },
    ],
  },
  eu: {
    en: [
      {
        shape: 'ㅡ is the flattest line — completely horizontal, no curves.',
        sound: 'Unique - this vowel doesn\'t exist in English. It\'s a Korean-only sound.',
        mouth: 'Smile BIG with the "oo" mouth. That\'s the secret: flat grin + back throat.',
        style: 'kinesthetic',
        label: 'flat grin',
      },
      {
        shape: 'ㅡ is the line of horizon — flat and endless.',
        sound: 'Impossible for English speakers - you need to break the "rounding" rule.',
        mouth: 'Pretend to say "oo" but force your lips to smile instead.',
        style: 'spatial',
        label: 'horizon line',
      },
    ],
    nl: [
      {
        shape: 'ㅡ is de vlakste lijn — helemaal horizontaal, geen curves.',
        sound: 'Uniek - deze klinker bestaat niet in het Nederlands. Het is alleen Koreaans.',
        mouth: 'Glimlach GROOT met de "oe" mond. Dat is het geheim: platte grijns + achterkeel.',
        style: 'kinesthetic',
        label: 'platte grijns',
      },
      {
        shape: 'ㅡ is de horizon lijn — plat en eindeloos.',
        sound: 'Onmogelijk voor Nederlanders - je moet de "tuiting"-regel breken.',
        mouth: 'Pretendeer "oe" te zeggen maar dwing je lippen om in plaats daarvan te glimlachen.',
        style: 'spatial',
        label: 'horizonlijn',
      },
    ],
  },
}

/**
 * Metadata about mnemonic strength for different learning styles
 */
export const mnemonicStrength: Record<
  string,
  { visual: 'strong' | 'moderate'; kinesthetic: 'strong' | 'moderate'; auditory: 'strong' | 'moderate' }
> = {
  giyeok: { visual: 'strong', kinesthetic: 'strong', auditory: 'moderate' },
  digeut: { visual: 'strong', kinesthetic: 'strong', auditory: 'moderate' },
  rieul: { visual: 'moderate', kinesthetic: 'strong', auditory: 'strong' },
  mieum: { visual: 'strong', kinesthetic: 'strong', auditory: 'strong' },
  bieup: { visual: 'strong', kinesthetic: 'strong', auditory: 'strong' },
  siot: { visual: 'strong', kinesthetic: 'moderate', auditory: 'strong' },
  a: { visual: 'strong', kinesthetic: 'strong', auditory: 'strong' },
  eo: { visual: 'moderate', kinesthetic: 'strong', auditory: 'moderate' },
  eu: { visual: 'strong', kinesthetic: 'strong', auditory: 'moderate' },
}
