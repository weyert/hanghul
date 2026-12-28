import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useKey } from 'react-use'
import { useLanguage } from '../contexts/LanguageContext'
import { SpeakButton } from './SpeakButton'

// --- Interfaces for the generic player ---

export type LessonSlideType = 'intro' | 'character' | 'quiz' | 'completion'

export interface SlideBase {
  id: string
  type: LessonSlideType
}

export interface IntroSlide extends SlideBase {
  type: 'intro'
  title: string
  content: string
}

export interface CharacterSlide extends SlideBase {
  type: 'character'
  korean: string
  romanization: string
  mnemonicText: string
  examples: { korean: string; translation: string }[]
}

export interface QuizSlide extends SlideBase {
  type: 'quiz'
  question: string
  options: { id: string; label: string; isCorrect: boolean }[]
}

export interface CompletionSlide extends SlideBase {
  type: 'completion'
  message: string
  xpEarned: number
}

export type LessonSlide = IntroSlide | CharacterSlide | QuizSlide | CompletionSlide

export interface LessonPlayerProps {
  title: string
  slides: LessonSlide[]
  onComplete: () => void
  onClose: () => void
}

// --- Player Component ---

export function LessonPlayer({ title, slides, onComplete, onClose }: LessonPlayerProps) {
  const { language } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [quizAnswered, setQuizAnswered] = useState<string | null>(null)
  
  const currentSlide = slides[currentIndex]
  const isLast = currentIndex === slides.length - 1
  const progress = ((currentIndex + 1) / slides.length) * 100

  const handleNext = useCallback(() => {
    if (currentSlide.type === 'quiz' && !quizAnswered) return // Must answer quiz first
    if (!isLast) {
      setCurrentIndex(c => c + 1)
      setQuizAnswered(null) // reset quiz state for next slide
    } else {
      onComplete()
    }
  }, [currentSlide.type, isLast, onComplete, quizAnswered])

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(c => c - 1)
      setQuizAnswered(null)
    }
  }, [currentIndex])

  // Keyboard navigation
  useKey('ArrowRight', handleNext, {}, [handleNext])
  useKey('ArrowLeft', handlePrev, {}, [handlePrev])
  useKey('Escape', onClose, {}, [onClose])

  // Prevent background scrolling when player is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[100] flex flex-col" style={{ background: 'var(--c-page)' }}>
      {/* Top Header */}
      <header className="flex-none px-4 py-3 flex items-center justify-between border-b" style={{ borderColor: 'var(--c-border-sub)' }}>
        <button onClick={onClose} className="p-2 -ml-2 rounded-lg hover:bg-gray-500/10 cursor-pointer text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        
        <div className="flex-1 max-w-lg mx-auto flex items-center gap-4">
          <span className="text-sm font-bold text-gray-500 whitespace-nowrap hidden sm:block">{title}</span>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--c-surface)' }}>
            <motion.div 
              className="h-full rounded-full"
              style={{ background: 'var(--c-accent)' }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <span className="text-sm font-bold text-gray-500 font-mono w-8 text-right">{currentIndex + 1}/{slides.length}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl"
          >
            {currentSlide.type === 'intro' && (
              <div className="text-center space-y-6">
                <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase" style={{ background: 'var(--c-accent-muted)', color: 'var(--c-accent-text)' }}>
                  Introduction
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-gray-100">{currentSlide.title}</h1>
                <p className="text-lg leading-8 text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                  {currentSlide.content}
                </p>
              </div>
            )}

            {currentSlide.type === 'character' && (
              <div className="space-y-8">
                <div className="text-center">
                  <div className="inline-block p-10 rounded-3xl mb-6 shadow-sm" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border-card)' }}>
                    <span className="text-8xl font-black korean-text" style={{ color: 'var(--c-accent)' }}>{currentSlide.korean}</span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-3xl font-bold font-mono text-gray-900 dark:text-gray-100">{currentSlide.romanization}</span>
                    <SpeakButton 
                      text={currentSlide.korean} 
                      size="lg" 
                      className="w-12 h-12 bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 cursor-pointer" 
                    />
                  </div>
                  <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto italic">
                    "{currentSlide.mnemonicText}"
                  </p>
                </div>

                {currentSlide.examples.length > 0 && (
                  <div className="rounded-2xl p-6 space-y-4" style={{ border: '1px solid var(--c-border-sub)' }}>
                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Example Words</h3>
                    <div className="space-y-3">
                      {currentSlide.examples.map((ex, i) => (
                        <div key={i} className="flex justify-between items-center text-lg">
                          <span className="font-black korean-text text-gray-900 dark:text-gray-100">{ex.korean}</span>
                          <span className="text-gray-500">{ex.translation}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentSlide.type === 'quiz' && (
              <div className="max-w-md mx-auto w-full space-y-8">
                <h2 className="text-2xl font-black text-center text-gray-900 dark:text-gray-100">{currentSlide.question}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {currentSlide.options.map((opt) => {
                    const isSelected = quizAnswered === opt.id
                    const showCorrect = quizAnswered && opt.isCorrect
                    const showWrong = isSelected && !opt.isCorrect
                    
                    let bg = 'var(--c-surface)'
                    let border = 'var(--c-border-card)'
                    let color = 'var(--c-1)'

                    if (showCorrect) {
                      bg = 'rgba(34, 197, 94, 0.1)'
                      border = 'rgb(34, 197, 94)'
                      color = 'rgb(34, 197, 94)'
                    } else if (showWrong) {
                      bg = 'rgba(239, 68, 68, 0.1)'
                      border = 'rgb(239, 68, 68)'
                      color = 'rgb(239, 68, 68)'
                    } else if (quizAnswered) {
                      color = 'var(--c-4)' // fade out others
                    } else if (isSelected) {
                       border = 'var(--c-accent)'
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => !quizAnswered && setQuizAnswered(opt.id)}
                        disabled={!!quizAnswered}
                        className="py-5 px-4 rounded-2xl text-xl font-bold font-mono transition-all duration-200"
                        style={{ 
                          background: bg, 
                          border: `2px solid ${border}`,
                          color: color,
                          opacity: quizAnswered && !opt.isCorrect && !isSelected ? 0.5 : 1
                        }}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {currentSlide.type === 'completion' && (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-4xl shadow-inner border border-yellow-200 dark:border-yellow-700/50">
                  🌟
                </div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-gray-100">Unit Complete!</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  {currentSlide.message}
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-black">
                  <span className="text-yellow-500">+{currentSlide.xpEarned}</span> XP Earned
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Footer / Navigation */}
      <footer className="flex-none p-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--c-border-sub)' }}>
        <button 
          onClick={handlePrev} 
          disabled={currentIndex === 0}
          className="px-6 py-3 rounded-xl font-bold transition-opacity disabled:opacity-30 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          Previous
        </button>
        
        <button 
          onClick={handleNext}
          disabled={currentSlide.type === 'quiz' && !quizAnswered}
          className="px-8 py-3 rounded-xl font-black transition-all disabled:opacity-50 disabled:grayscale"
          style={{ background: 'var(--c-accent)', color: '#fff' }}
        >
          {isLast ? 'Complete Lesson' : (currentSlide.type === 'quiz' && !quizAnswered ? 'Select an answer' : 'Next →')}
        </button>
      </footer>
    </div>
  )
}
