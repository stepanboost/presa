'use client'

import React, { useRef, useEffect } from 'react'
import { usePresentation } from '@/hooks/usePresentation'
import { SlideThumbnail } from './SlideThumbnail'

export function SlideNavigation() {
  const { presentation, theme, currentSlideIndex, setCurrentSlide } = usePresentation()
  const activeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [currentSlideIndex])

  if (!presentation) return null

  const slides = [...presentation.slides].sort((a, b) => a.order - b.order)

  return (
    <div
      style={{
        width: '180px',
        flexShrink: 0,
        height: '100%',
        overflowY: 'auto',
        background: '#0a0b0e',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        padding: '8px 4px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
      }}
    >
      {slides.map((slide, i) => (
        <div key={slide.id} ref={i === currentSlideIndex ? activeRef : undefined}>
          <SlideThumbnail
            slide={slide}
            theme={theme}
            index={i}
            isActive={i === currentSlideIndex}
            onClick={() => setCurrentSlide(i)}
          />
        </div>
      ))}
    </div>
  )
}
