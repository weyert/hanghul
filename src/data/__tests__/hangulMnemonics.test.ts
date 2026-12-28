import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { allCharacters, getHangulMnemonic, getHangulMnemonicVisual, hangulMnemonics, hangulMnemonicVisuals } from '../hangul'

describe('Hangul mnemonics', () => {
  it('covers every character in English and Dutch', () => {
    for (const char of allCharacters) {
      expect(hangulMnemonics[char.id], `${char.id} has mnemonic data`).toBeDefined()
      expect(getHangulMnemonic(char, 'en').shape, `${char.id} has English shape mnemonic`).toBeTruthy()
      expect(getHangulMnemonic(char, 'en').sound, `${char.id} has English sound mnemonic`).toBeTruthy()
      expect(getHangulMnemonic(char, 'nl').shape, `${char.id} has Dutch shape mnemonic`).toBeTruthy()
      expect(getHangulMnemonic(char, 'nl').sound, `${char.id} has Dutch sound mnemonic`).toBeTruthy()
    }
  })

  it('covers every character with localized visual metadata', () => {
    for (const char of allCharacters) {
      const visual = getHangulMnemonicVisual(char)
      expect(visual, `${char.id} has visual mnemonic data`).toBeDefined()
      expect(visual?.label.en, `${char.id} has English visual label`).toBeTruthy()
      expect(visual?.label.nl, `${char.id} has Dutch visual label`).toBeTruthy()
      expect(visual?.alt.en, `${char.id} has English visual alt text`).toBeTruthy()
      expect(visual?.alt.nl, `${char.id} has Dutch visual alt text`).toBeTruthy()
      expect(visual?.imageSrc, `${char.id} has generated image path`).toBeTruthy()
    }
  })

  it('has generated image files for every character visual', () => {
    for (const char of allCharacters) {
      const visual = getHangulMnemonicVisual(char)
      const file = join(process.cwd(), 'public', visual?.imageSrc?.replace(/^\//, '') ?? '')

      expect(existsSync(file), `${char.id} generated image exists`).toBe(true)
    }
  })

  it('does not define orphaned visual metadata', () => {
    const ids = new Set(allCharacters.map(char => char.id))

    for (const id of Object.keys(hangulMnemonicVisuals)) {
      expect(ids.has(id), `${id} visual maps to a known character`).toBe(true)
    }
  })
})
