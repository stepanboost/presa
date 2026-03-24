'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePresentationStore } from '@/store/presentation-store'
import { SlideNavigation } from '@/components/presentation/SlideNavigation'
import { SlideCanvas } from '@/components/presentation/SlideCanvas'
import { PresentationToolbar } from '@/components/presentation/PresentationToolbar'
import { PresenterView } from '@/components/presentation/PresenterView'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'

export default function PresentationPage() {
  const router = useRouter()
  const { presentation, isPresentMode } = usePresentationStore()
  const [hydrated, setHydrated] = useState(false)

  // Wait for Zustand persist to hydrate from sessionStorage before checking
  useEffect(() => {
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated && !presentation) {
      router.replace('/')
    }
  }, [hydrated, presentation, router])

  useKeyboardShortcuts(!isPresentMode)

  // Show nothing while hydrating to avoid flash
  if (!hydrated || !presentation) {
    return (
      <div style={{
        minHeight: '100vh', background: '#080a0f',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          border: '3px solid #1a1d27', borderTopColor: '#6366f1',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100vh', overflow: 'hidden',
      background: '#080a0f', fontFamily: "'Inter', sans-serif",
    }}>
      <PresentationToolbar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <SlideNavigation />
        <SlideCanvas />
      </div>
      <PresenterView />
    </div>
  )
}
