import { useState } from 'react'
import type { Locale } from '../contexts/LanguageContext'
import type { HangulCharacter } from '../data/hangul'
import { getHangulMnemonic } from '../data/hangul'
import { alternativeMnemonics, mnemonicStrength } from '../data/hangulAlternativeMnemonics'
import { MnemonicCard } from './MnemonicCard'

interface MnemonicSelectorProps {
  char: HangulCharacter
  language: Locale
  compact?: boolean
}

export function MnemonicSelector({ char, language, compact = false }: MnemonicSelectorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [showAlternatives, setShowAlternatives] = useState(false)

  const primaryMnemonic = getHangulMnemonic(char, language)
  const alternatives = alternativeMnemonics[char.id]?.[language] || []
  const strength = mnemonicStrength[char.id]

  const learningStyles = {
    visual: language === 'nl' ? 'Visueel' : 'Visual',
    kinesthetic: language === 'nl' ? 'Lichamelijk' : 'Kinesthetic',
    auditory: language === 'nl' ? 'Auditief' : 'Auditory',
    spatial: language === 'nl' ? 'Ruimtelijk' : 'Spatial',
  }

  const styleStrengths = {
    strong: language === 'nl' ? 'Sterk' : 'Strong',
    moderate: language === 'nl' ? 'Matig' : 'Moderate',
  }

  const labels = {
    primary: language === 'nl' ? 'Primair ezelsbruggetje' : 'Primary Mnemonic',
    alternatives: language === 'nl' ? 'Alternatief' : 'Alternative',
    selectMnemonic: language === 'nl' ? 'Kies je manier van onthouden' : 'Choose your way to remember',
    styleStrength: language === 'nl' ? 'Geschikt voor' : 'Best for',
    learningStyle: language === 'nl' ? 'Leerstijl' : 'Learning Style',
  }

  return (
    <div className="space-y-3">
      {/* Primary Mnemonic Card */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--c-2)' }}>
          {labels.primary}
        </p>
        <MnemonicCard char={char} language={language} compact={compact} />
      </div>

      {/* Learning Style Strength Indicator */}
      {strength && (
        <div className="glass-card rounded-lg p-3 space-y-2">
          <p className="text-xs font-bold uppercase" style={{ color: 'var(--c-2)' }}>
            {labels.styleStrength}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(['visual', 'kinesthetic', 'auditory'] as const).map(style => (
              <div
                key={style}
                className="rounded-lg p-2 text-center text-xs"
                style={{
                  background: strength[style] === 'strong' ? 'var(--c-accent-muted)' : 'var(--c-surface)',
                  border: `1px solid ${strength[style] === 'strong' ? 'var(--c-accent-border)' : 'var(--c-border)'}`,
                  color: strength[style] === 'strong' ? 'var(--c-accent-text)' : 'var(--c-2)',
                }}
              >
                <div className="font-bold">{learningStyles[style]}</div>
                <div className="text-xs opacity-75">{styleStrengths[strength[style]]}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alternative Mnemonics Toggle */}
      {alternatives.length > 0 && (
        <div className="space-y-2">
          <button
            onClick={() => setShowAlternatives(!showAlternatives)}
            className="w-full rounded-lg p-3 text-sm font-semibold transition-colors"
            style={{
              background: showAlternatives ? 'var(--c-accent-muted)' : 'var(--c-surface)',
              border: `1px solid ${showAlternatives ? 'var(--c-accent-border)' : 'var(--c-border)'}`,
              color: showAlternatives ? 'var(--c-accent-text)' : 'var(--c-2)',
            }}
          >
            <div className="flex items-center justify-between">
              <span>
                {labels.alternatives} ({alternatives.length}) {showAlternatives ? '▼' : '▶'}
              </span>
              {!showAlternatives && (
                <span className="text-xs" style={{ color: 'var(--c-3)' }}>
                  {language === 'nl' ? 'Geen match? Probeer dit...' : "Doesn't click? Try this..."}
                </span>
              )}
            </div>
          </button>

          {showAlternatives && (
            <div className="space-y-2">
              {alternatives.map((alt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedIndex(idx + 1)}
                  className="w-full rounded-lg p-3 text-left text-sm transition-all"
                  style={{
                    background: selectedIndex === idx + 1 ? 'var(--c-accent-muted)' : 'var(--c-surface)',
                    border: `2px solid ${selectedIndex === idx + 1 ? 'var(--c-accent-border)' : 'var(--c-border)'}`,
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold" style={{ color: 'var(--c-1)' }}>
                        {alt.label}
                      </p>
                      <p className="text-xs mt-1" style={{ color: 'var(--c-3)' }}>
                        <span className="font-bold" style={{ color: 'var(--c-2)' }}>
                          {language === 'nl' ? 'Vorm:' : 'Shape:'}
                        </span>{' '}
                        {alt.shape}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--c-3)' }}>
                        <span className="font-bold" style={{ color: 'var(--c-2)' }}>
                          {language === 'nl' ? 'Klank:' : 'Sound:'}
                        </span>{' '}
                        {alt.sound}
                      </p>
                    </div>
                    <div
                      className="flex-shrink-0 px-2 py-1 rounded text-xs font-bold whitespace-nowrap"
                      style={{
                        background: 'var(--c-accent-muted)',
                        color: 'var(--c-accent-text)',
                      }}
                    >
                      {learningStyles[alt.style]}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected Mnemonic Summary */}
      {selectedIndex > 0 && alternatives[selectedIndex - 1] && (
        <div
          className="rounded-lg p-3 text-sm"
          style={{
            background: 'var(--c-surface)',
            border: '1px solid var(--c-accent-border)',
          }}
        >
          <p className="text-xs font-bold mb-1" style={{ color: 'var(--c-2)' }}>
            {language === 'nl' ? 'Je gekozen ezelsbruggetje:' : 'Your chosen mnemonic:'}
          </p>
          <p style={{ color: 'var(--c-1)' }}>
            <span className="font-semibold">{alternatives[selectedIndex - 1].label}</span>
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--c-3)' }}>
            {alternatives[selectedIndex - 1].shape}
          </p>
        </div>
      )}
    </div>
  )
}
