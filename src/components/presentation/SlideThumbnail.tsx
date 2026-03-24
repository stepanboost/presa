'use client'

import React from 'react'
import { Slide } from '@/types/presentation'
import { Theme } from '@/types/theme'
import { SlideRenderer } from './SlideRenderer'

interface SlideThumbnailProps {
  slide: Slide
  theme: Theme
  index: number
  isActive: boolean
  onClick: () => void
}

export function SlideThumbnail({ slide, theme, index, isActive, onClick }: SlideThumbnailProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '8px',
        outline: 'none',
        transition: 'background 0.15s',
        width: '100%',
      }}
      onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
      onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
    >
      {/* Thumbnail frame */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: '6px',
          overflow: 'hidden',
          border: isActive
            ? '2px solid #6366f1'
            : '2px solid rgba(255,255,255,0.08)',
          transition: 'border-color 0.15s',
          boxShadow: isActive ? '0 0 0 3px rgba(99,102,241,0.2)' : 'none',
        }}
      >
        {/* Scaled-down renderer */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '640px',
            height: '360px',
            transformOrigin: 'top left',
            transform: `scale(${160 / 640})`,
            pointerEvents: 'none',
          }}
        >
          <SlideRenderer slide={slide} theme={theme} />
        </div>
      </div>

      {/* Slide number */}
      <span
        style={{
          fontSize: '0.72rem',
          color: isActive ? '#a5b4fc' : '#475569',
          fontWeight: isActive ? 600 : 400,
          textAlign: 'left',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {index + 1}
      </span>
    </button>
  )
}
