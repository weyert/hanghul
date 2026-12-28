import { createFileRoute } from '@tanstack/react-router'
import { TrainerPage } from '../trainer'
import type { Locale } from '../../contexts/LanguageContext'
import { assertLocale, localizedToolHead } from '../../utils/localizedRoutes'

export const Route = createFileRoute('/$locale/trainer')({
  beforeLoad: ({ params }) => assertLocale(params.locale),
  head: ({ params }) => localizedToolHead({
    locale: params.locale as Locale,
    slug: 'trainer',
    title: 'Daily Hangul Trainer',
    description: 'Daily flashcard practice for Hangul consonants, vowels, and numbers with spaced repetition and streak tracking.',
    keywords: [
      'hangul flashcards',
      'learn korean alphabet',
      'spaced repetition',
      'daily practice',
    ],
  }),
  component: TrainerPage,
})
