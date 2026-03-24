'use client'

import { usePresentationStore } from '@/store/presentation-store'
import { getTheme } from '@/lib/themes'

export function usePresentation() {
  const store = usePresentationStore()
  const theme = getTheme(store.presentation?.themeId ?? 'midnight')

  return {
    ...store,
    theme,
    currentSlide: store.presentation?.slides[store.currentSlideIndex] ?? null,
    slideCount: store.presentation?.slides.length ?? 0,
  }
}
