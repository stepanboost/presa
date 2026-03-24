'use client'

import { useEffect } from 'react'
import { usePresentationStore } from '@/store/presentation-store'

export function useKeyboardShortcuts(enabled = true) {
  const { nextSlide, prevSlide, setPresentMode, isPresentMode } = usePresentationStore()

  useEffect(() => {
    if (!enabled) return

    const handler = (e: KeyboardEvent) => {
      // Don't capture when editing text
      const target = e.target as HTMLElement
      if (target.isContentEditable || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') {
          target.blur()
        }
        return
      }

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
          if (isPresentMode) setPresentMode(false)
          break
        case 'f':
        case 'F':
          if (!e.metaKey && !e.ctrlKey) setPresentMode(true)
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [enabled, nextSlide, prevSlide, setPresentMode, isPresentMode])
}
