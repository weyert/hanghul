import type { Locale } from '../contexts/LanguageContext'
import type { HangulCharacter, HangulMnemonicVisual as HangulMnemonicVisualData } from '../data/hangul'
import type { ReactNode } from 'react'

interface MnemonicVisualProps {
  char: HangulCharacter
  visual: HangulMnemonicVisualData
  language: Locale
  compact?: boolean
}

const STROKE = 'currentColor'
const FILL = 'var(--c-surface-2)'

export function MnemonicVisual({ char, visual, language, compact = false }: MnemonicVisualProps) {
  return (
    <figure
      className={`mnemonic-visual ${compact ? 'mnemonic-visual-compact' : ''}`}
      aria-label={visual.alt[language] ?? visual.alt.en}
    >
      {visual.imageSrc ? (
        <img
          src={visual.imageSrc}
          alt=""
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <svg viewBox="0 0 120 92" role="img" aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="118" height="90" rx="14" fill="var(--c-surface-3)" stroke="var(--c-border-card)" />
          <text x="98" y="78" className="mnemonic-visual-char korean-serif">{char.char}</text>
          <MnemonicGlyph kind={visual.kind} />
        </svg>
      )}
      <figcaption>{visual.label[language] ?? visual.label.en}</figcaption>
    </figure>
  )
}

function MnemonicGlyph({ kind }: { kind: HangulMnemonicVisualData['kind'] }) {
  switch (kind) {
    case 'hook':
      return <path d="M38 24h42v16H58v34H38z" fill={FILL} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
    case 'nose':
      return <path d="M48 24v40h34" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'door':
      return <path d="M76 24H42v44h34" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'rattlesnake':
      return (
        <>
          <path d="M72 20H44v16h28v14H44v18h32" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="82" cy="68" r="4" fill="var(--c-final-text)" />
          <circle cx="91" cy="68" r="3" fill="var(--c-final-text)" />
          <path d="M43 20l-8-5m8 5l-8 5" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
        </>
      )
    case 'mouth':
      return <rect x="39" y="26" width="42" height="38" rx="6" fill={FILL} stroke={STROKE} strokeWidth="7" />
    case 'bucket':
      return (
        <>
          <path d="M40 25v40h42V25" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 44h42" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'hiss':
      return <path d="M37 62l24-36 24 36M49 49h24" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'ring':
      return <circle cx="60" cy="45" r="23" fill="none" stroke={STROKE} strokeWidth="7" />
    case 'crown':
      return <path d="M36 62l9-30 16 18 16-18 9 30z" fill={FILL} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
    case 'crown-burst':
      return (
        <>
          <path d="M36 64l9-27 16 17 16-17 9 27z" fill={FILL} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M61 25v-9M49 28l-6-8M73 28l6-8" stroke="var(--c-final-text)" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'kick':
      return (
        <>
          <path d="M39 25h37v15H56v30" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M77 51l16-10M79 62l18 3" stroke="var(--c-final-text)" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'spring':
      return (
        <>
          <path d="M42 28h36M78 28H42v42h36" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 18h28" stroke="var(--c-final-text)" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'puff':
      return (
        <>
          <path d="M38 25v42h44V25M38 45h44" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 36h13M88 48h17M88 60h10" stroke="var(--c-final-text)" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'hat':
      return (
        <>
          <path d="M43 26h35M51 18h19" stroke={STROKE} strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="54" r="18" fill="none" stroke={STROKE} strokeWidth="6" />
        </>
      )
    case 'double-hook':
      return <DoubleGlyph><MnemonicGlyph kind="hook" /></DoubleGlyph>
    case 'double-door':
      return <DoubleGlyph><MnemonicGlyph kind="door" /></DoubleGlyph>
    case 'double-mouth':
      return <DoubleGlyph><MnemonicGlyph kind="bucket" /></DoubleGlyph>
    case 'double-hiss':
      return <DoubleGlyph><MnemonicGlyph kind="hiss" /></DoubleGlyph>
    case 'double-crown':
      return <DoubleGlyph><MnemonicGlyph kind="crown" /></DoubleGlyph>
    case 'arm-up':
      return <path d="M58 72V25M58 44h24M58 72H44" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'double-arm-up':
      return <path d="M54 72V23M54 39h27M54 53h27M54 72H40" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'question':
      return <path d="M77 24H49v17h23v28M70 72h7" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'double-question':
      return <path d="M76 22H47v16h24M47 52h24v18M69 74h8" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'bowl-up':
      return <path d="M33 57h54M60 57V29M46 38h28" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'double-bowl-up':
      return <path d="M32 59h56M51 59V30M69 59V30M44 39h32" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'bowl-down':
      return <path d="M33 33h54M60 33v31M45 64h30" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'double-bowl-down':
      return <path d="M32 32h56M51 32v31M69 32v31M43 63h34" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    case 'flat-grin':
      return <path d="M34 47h52M40 58c14 10 27 10 40 0" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
    case 'smile-line':
      return <path d="M60 22v48M45 62c10 7 20 7 30 0" fill="none" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
    case 'open-bright':
      return <CompoundGlyph left="arm-up" right="smile-line" />
    case 'yay':
      return <CompoundGlyph left="double-arm-up" right="smile-line" />
    case 'middle-e':
      return <CompoundGlyph left="question" right="smile-line" />
    case 'yeh':
      return <CompoundGlyph left="double-question" right="smile-line" />
    case 'wa':
      return <CompoundGlyph left="bowl-up" right="arm-up" />
    case 'way':
      return <CompoundGlyph left="bowl-up" right="open-bright" />
    case 'we':
      return <CompoundGlyph left="bowl-up" right="smile-line" />
    case 'wo':
      return <CompoundGlyph left="bowl-down" right="question" />
    case 'deep-way':
      return <CompoundGlyph left="bowl-down" right="middle-e" />
    case 'wee':
      return <CompoundGlyph left="bowl-down" right="smile-line" />
    case 'flat-smile':
      return <CompoundGlyph left="flat-grin" right="smile-line" />
  }
}

function DoubleGlyph({ children }: { children: ReactNode }) {
  return (
    <>
      <g transform="translate(-14 0) scale(0.86)" style={{ transformOrigin: '60px 46px' }}>{children}</g>
      <g transform="translate(18 0) scale(0.86)" style={{ transformOrigin: '60px 46px' }}>{children}</g>
    </>
  )
}

function CompoundGlyph({ left, right }: { left: HangulMnemonicVisualData['kind']; right: HangulMnemonicVisualData['kind'] }) {
  return (
    <>
      <g transform="translate(-18 0) scale(0.72)" style={{ transformOrigin: '60px 46px' }}>
        <MnemonicGlyph kind={left} />
      </g>
      <g transform="translate(22 0) scale(0.72)" style={{ transformOrigin: '60px 46px' }}>
        <MnemonicGlyph kind={right} />
      </g>
    </>
  )
}
