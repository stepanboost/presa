import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Presentation, Slide } from '@/types/presentation'

interface PresentationState {
  presentation: Presentation | null
  currentSlideIndex: number
  isGenerating: boolean
  isPresentMode: boolean
  error: string | null

  setPresentation: (p: Presentation) => void
  setCurrentSlide: (index: number) => void
  nextSlide: () => void
  prevSlide: () => void
  updateSlide: (slideId: string, updates: Partial<Omit<Slide, 'id'>>) => void
  setTheme: (themeId: string) => void
  updateTitle: (title: string) => void
  setGenerating: (v: boolean) => void
  setPresentMode: (v: boolean) => void
  setError: (e: string | null) => void
  reset: () => void
}

export const usePresentationStore = create<PresentationState>()(
  persist(
    (set, get) => ({
      presentation: null,
      currentSlideIndex: 0,
      isGenerating: false,
      isPresentMode: false,
      error: null,

      setPresentation: (p) => set({ presentation: p, currentSlideIndex: 0, error: null }),

      setCurrentSlide: (index) => {
        const { presentation } = get()
        if (!presentation) return
        set({ currentSlideIndex: Math.max(0, Math.min(index, presentation.slides.length - 1)) })
      },

      nextSlide: () => {
        const { presentation, currentSlideIndex } = get()
        if (!presentation) return
        set({ currentSlideIndex: Math.min(currentSlideIndex + 1, presentation.slides.length - 1) })
      },

      prevSlide: () => {
        set((s) => ({ currentSlideIndex: Math.max(0, s.currentSlideIndex - 1) }))
      },

      updateSlide: (slideId, updates) =>
        set((state) => {
          if (!state.presentation) return state
          return {
            presentation: {
              ...state.presentation,
              updatedAt: new Date().toISOString(),
              slides: state.presentation.slides.map((s) =>
                s.id === slideId ? { ...s, ...updates } : s
              ),
            },
          }
        }),

      setTheme: (themeId) =>
        set((state) => {
          if (!state.presentation) return state
          return { presentation: { ...state.presentation, themeId, updatedAt: new Date().toISOString() } }
        }),

      updateTitle: (title) =>
        set((state) => {
          if (!state.presentation) return state
          return { presentation: { ...state.presentation, title, updatedAt: new Date().toISOString() } }
        }),

      setGenerating: (v) => set({ isGenerating: v }),
      setPresentMode: (v) => set({ isPresentMode: v }),
      setError: (e) => set({ error: e }),
      reset: () => set({ presentation: null, currentSlideIndex: 0, isGenerating: false, error: null }),
    }),
    {
      name: 'boostslide-presentation',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        presentation: state.presentation,
        currentSlideIndex: state.currentSlideIndex,
      }),
    }
  )
)
