import { LessonSlide } from '../components/LessonPlayer'
import type { Locale } from '../contexts/LanguageContext'

// Example data structure for the "Basic Consonants" lesson
export function getConsonantsLesson(locale: Locale): LessonSlide[] {
  return [
    {
      id: 'intro',
      type: 'intro',
      title: locale === 'en' ? 'Basic Consonants' : 'Basis Medeklinkers',
      content: locale === 'en' 
        ? "Korean has 14 basic consonants. In this lesson, you'll learn the first 7. Korean was scientifically designed by King Sejong in 1443, making it one of the most logical writing systems in the world."
        : "Koreaans heeft 14 basis medeklinkers. In deze les leer je de eerste 7. Koreaans is wetenschappelijk ontworpen door Koning Sejong in 1443, wat het een van de meest logische schrijfsystemen ter wereld maakt."
    },
    {
      id: 'char-g',
      type: 'character',
      korean: 'ㄱ',
      romanization: 'g/k',
      mnemonicText: locale === 'en' ? 'Looks like a gun or an angular hook. "G" for Gun!' : 'Lijkt op een geweer of een hoekige haak. "G" voor Geweer!',
      examples: [
        { korean: '가', translation: locale === 'en' ? 'go (imperative)' : 'ga (gebiedende wijs)' },
        { korean: '고기', translation: locale === 'en' ? 'meat' : 'vlees' }
      ]
    },
    {
      id: 'char-n',
      type: 'character',
      korean: 'ㄴ',
      romanization: 'n',
      mnemonicText: locale === 'en' ? 'Looks like a nose. "N" for Nose!' : 'Lijkt op een neus. "N" voor Neus!',
      examples: [
        { korean: '나', translation: locale === 'en' ? 'I / me' : 'ik / mij' },
        { korean: '누나', translation: locale === 'en' ? 'older sister' : 'oudere zus' }
      ]
    },
    {
      id: 'char-d',
      type: 'character',
      korean: 'ㄷ',
      romanization: 'd/t',
      mnemonicText: locale === 'en' ? 'Looks like a door. "D" for Door!' : 'Lijkt op een deur. "D" voor Deur!',
      examples: [
        { korean: '다', translation: locale === 'en' ? 'all' : 'alles' }
      ]
    },
    {
      id: 'quiz-1',
      type: 'quiz',
      question: locale === 'en' ? 'What is the pronunciation of "ㄱ"?' : 'Wat is de uitspraak van "ㄱ"?',
      options: [
        { id: 'opt-n', label: 'n', isCorrect: false },
        { id: 'opt-gk', label: 'g/k', isCorrect: true },
        { id: 'opt-s', label: 's', isCorrect: false },
        { id: 'opt-bp', label: 'b/p', isCorrect: false },
      ]
    },
    {
      id: 'completion',
      type: 'completion',
      message: locale === 'en' ? 'Great job! You have learned the first set of basic consonants.' : 'Goed gedaan! Je hebt de eerste set basis medeklinkers geleerd.',
      xpEarned: 50
    }
  ]
}