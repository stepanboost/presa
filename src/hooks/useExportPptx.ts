'use client'

import { useState, useCallback } from 'react'
import { Presentation } from '@/types/presentation'
import { getTheme } from '@/lib/themes'

export function useExportPptx() {
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  const exportPptx = useCallback(async (presentation: Presentation) => {
    setExporting(true)
    setProgress(0)

    try {
      const { default: html2canvas } = await import('html2canvas')
      const React = (await import('react')).default
      const { SlideRenderer } = await import('@/components/presentation/SlideRenderer')
      const { renderToStaticMarkup } = await import('react-dom/server')

      const theme = getTheme(presentation.themeId)
      const slides = presentation.slides.slice().sort((a, b) => a.order - b.order)

      // Hidden off-screen container
      const container = document.createElement('div')
      container.style.cssText = `
        position: fixed;
        left: -9999px;
        top: 0;
        width: 1280px;
        height: 720px;
        overflow: hidden;
      `
      document.body.appendChild(container)

      const slideImages: { imageData: string; speakerNotes?: string }[] = []

      for (let i = 0; i < slides.length; i++) {
        setProgress(Math.round((i / slides.length) * 90))

        const slideHtml = renderToStaticMarkup(
          React.createElement(SlideRenderer, { slide: slides[i], theme })
        )

        container.innerHTML = `<div style="width:1280px;height:720px;">${slideHtml}</div>`
        Object.entries(theme.cssVars).forEach(([k, v]) => {
          container.style.setProperty(k, v)
        })

        await new Promise((r) => setTimeout(r, 50))

        const canvas = await html2canvas(container, {
          width: 1280,
          height: 720,
          useCORS: true,
          logging: false,
        })

        slideImages.push({
          imageData: canvas.toDataURL('image/jpeg', 0.92),
          speakerNotes: slides[i].speakerNotes,
        })
      }

      document.body.removeChild(container)

      setProgress(92)

      // Send to server API to generate PPTX
      const res = await fetch('/api/export-pptx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: presentation.title, slides: slideImages }),
      })

      if (!res.ok) {
        throw new Error(`PPTX generation failed: ${res.statusText}`)
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url

      const filename = presentation.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 60)

      a.download = `${filename}.pptx`
      a.click()
      URL.revokeObjectURL(url)

      setProgress(100)
    } finally {
      setExporting(false)
      setTimeout(() => setProgress(0), 1500)
    }
  }, [])

  return { exportPptx, exporting, progress }
}
