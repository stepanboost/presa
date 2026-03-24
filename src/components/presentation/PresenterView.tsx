'use client'

import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePresentation } from '@/hooks/usePresentation'
import { usePresentationStore } from '@/store/presentation-store'
import { SlideRenderer } from './SlideRenderer'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export function PresenterView() {
  const { presentation, theme, currentSlide, currentSlideIndex, slideCount, isPresentMode } = usePresentation()
  const { setPresentMode, nextSlide, prevSlide } = usePresentationStore()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isPresentMode) return

    const handleKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault()
          nextSlide()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          prevSlide()
          break
        case 'Escape':
          setPresentMode(false)
          break
      }
    }

    window.addEventListener('keydown', handleKey)

    // Request fullscreen
    if (containerRef.current) {
      containerRef.current.requestFullscreen?.().catch(() => {})
    }

    return () => {
      window.removeEventListener('keydown', handleKey)
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {})
      }
    }
  }, [isPresentMode, nextSlide, prevSlide, setPresentMode])

  if (!isPresentMode || !presentation || !currentSlide) return null

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed', inset: 0, zIndex: 9998,
          background: '#000',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'none',
        }}
        onClick={nextSlide}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              width: '100vw',
              height: '56.25vw', // 16:9
              maxHeight: '100vh',
              maxWidth: 'calc(100vh * 16 / 9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <SlideRenderer slide={currentSlide} theme={theme} />
          </motion.div>
        </AnimatePresence>

        {/* Controls (shown on hover) */}
        <div
          style={{
            position: 'fixed', top: 0, right: 0, bottom: 0, left: 0,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            padding: '1.5rem',
            pointerEvents: 'none',
            cursor: 'default',
          }}
        >
          {/* Close */}
          <button
            onClick={(e) => { e.stopPropagation(); setPresentMode(false) }}
            style={{
              position: 'fixed', top: '1rem', right: '1rem',
              background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
              color: '#94a3b8', cursor: 'pointer',
              padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'all',
            }}
          >
            <X size={16} />
          </button>

          {/* Nav buttons */}
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 100, padding: '6px 16px',
              pointerEvents: 'all',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentSlideIndex === 0 ? '#374151' : '#94a3b8', display: 'flex' }}
            >
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: "'Inter', sans-serif", minWidth: 50, textAlign: 'center' }}>
              {currentSlideIndex + 1} / {slideCount}
            </span>
            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === slideCount - 1}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentSlideIndex === slideCount - 1 ? '#374151' : '#94a3b8', display: 'flex' }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
