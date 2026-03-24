'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePresentation } from '@/hooks/usePresentation'
import { SlideRenderer } from './SlideRenderer'

export function SlideCanvas() {
  const { presentation, theme, currentSlideIndex, currentSlide } = usePresentation()

  if (!presentation || !currentSlide) return null

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: '#080a0f',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, x: 50, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            width: '100%',
            maxWidth: 'min(100%, calc((100vh - 120px) * 16 / 9))',
            boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 4px 20px rgba(0,0,0,0.3)',
            borderRadius: theme.borderRadius,
            overflow: 'hidden',
          }}
        >
          <SlideRenderer slide={currentSlide} theme={theme} />
        </motion.div>
      </AnimatePresence>

      {/* Slide counter */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', right: '1.5rem',
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
        borderRadius: 100, padding: '4px 10px',
        fontSize: '0.75rem', color: '#64748b',
        fontFamily: "'Inter', sans-serif",
      }}>
        {currentSlideIndex + 1} / {presentation.slides.length}
      </div>

      {/* Hint */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
        borderRadius: 100, padding: '4px 12px',
        fontSize: '0.72rem', color: '#374151',
        fontFamily: "'Inter', sans-serif",
        pointerEvents: 'none', whiteSpace: 'nowrap',
      }}>
        ← → для навигации · F для презентации
      </div>
    </div>
  )
}
