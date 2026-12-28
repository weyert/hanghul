import { useCallback, useState } from 'react'
import { useBooleanFlagValue } from '@openfeature/react-sdk'
import { FLAGS } from '../flags'

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false)
  const femaleVoiceOnly = useBooleanFlagValue(FLAGS.FEMALE_VOICE_ONLY, false)

  const speak = useCallback((text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    window.speechSynthesis.cancel()
    setSpeaking(true)

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ko-KR'
    utterance.rate = 0.75
    utterance.pitch = 1.0
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    const doSpeak = () => {
      const voices = window.speechSynthesis.getVoices()
      let koVoice

      if (femaleVoiceOnly) {
        const femaleVoices = voices.filter(
          (v) => v.lang === 'ko-KR' && 
          (v.name.includes('Female') || v.name.includes('Yuna') || v.name.includes('Sora') || v.name.includes('Google 한국의'))
        )
        if (femaleVoices.length > 0) {
          koVoice = femaleVoices[Math.floor(Math.random() * femaleVoices.length)]
        }
      } else {
        // Try to find a female Korean voice first
        koVoice = voices.find(
          (v) => v.lang === 'ko-KR' && 
          (v.name.includes('Female') || v.name.includes('Yuna') || v.name.includes('Sora') || v.name.includes('Google 한국의'))
        )
      }
      
      // Fallback to any Korean voice
      if (!koVoice) {
        koVoice = voices.find((v) => v.lang === 'ko-KR') || voices.find((v) => v.lang.startsWith('ko'))
      }
      
      if (koVoice) utterance.voice = koVoice
      window.speechSynthesis.speak(utterance)
    }

    // Voices may not be loaded yet on first call
    if (window.speechSynthesis.getVoices().length > 0) {
      doSpeak()
    } else {
      window.speechSynthesis.addEventListener('voiceschanged', doSpeak, { once: true })
    }
  }, [femaleVoiceOnly])

  const cancel = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  return { speak, cancel, speaking }
}
