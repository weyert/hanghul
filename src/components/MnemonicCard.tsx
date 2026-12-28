import type { Locale } from '../contexts/LanguageContext'
import type { HangulCharacter } from '../data/hangul'
import { getHangulMnemonic, getHangulMnemonicVisual } from '../data/hangul'
import { MnemonicVisual } from './MnemonicVisual'

interface MnemonicCardProps {
  char: HangulCharacter
  language: Locale
  compact?: boolean
}

export function MnemonicCard({ char, language, compact = false }: MnemonicCardProps) {
  const mnemonic = getHangulMnemonic(char, language)
  const visual = getHangulMnemonicVisual(char)
  const copy = language === 'nl'
    ? {
        title: 'Ezelsbruggetje',
        shape: 'Vorm',
        sound: 'Klank',
        mouth: 'Mond',
        confusion: 'Let op',
      }
    : {
        title: 'Memory bridge',
        shape: 'Shape',
        sound: 'Sound',
        mouth: 'Mouth',
        confusion: 'Watch for',
      }

  return (
    <div
      className={`rounded-xl border ${compact ? 'p-3' : 'p-4'} space-y-3`}
      style={{ background: 'var(--c-surface)', borderColor: 'var(--c-border-card)' }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center korean-serif text-3xl font-black flex-shrink-0"
          style={{ background: 'var(--c-accent-muted)', border: '1px solid var(--c-accent-border)', color: 'var(--c-accent-text)' }}
        >
          {char.char}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--c-4)' }}>
            {copy.title}
          </p>
          <p className="text-sm font-bold truncate" style={{ color: 'var(--c-1)' }}>
            {char.romanization} · {char.name}
          </p>
        </div>
      </div>

      {visual && <MnemonicVisual char={char} visual={visual} language={language} compact={compact} />}

      <div className="space-y-2 text-sm leading-relaxed">
        <MnemonicLine label={copy.shape} text={mnemonic.shape} />
        <MnemonicLine label={copy.sound} text={mnemonic.sound} />
        {mnemonic.mouth && <MnemonicLine label={copy.mouth} text={mnemonic.mouth} />}
        {mnemonic.confusion && <MnemonicLine label={copy.confusion} text={mnemonic.confusion} />}
      </div>
    </div>
  )
}

function MnemonicLine({ label, text }: { label: string; text: string }) {
  return (
    <p style={{ color: 'var(--c-3)' }}>
      <span className="font-bold" style={{ color: 'var(--c-2)' }}>{label}:</span>{' '}
      {text}
    </p>
  )
}
