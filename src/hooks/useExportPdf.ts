'use client'

import { useState, useCallback } from 'react'
import { Presentation } from '@/types/presentation'
import { getTheme } from '@/lib/themes'

export function useExportPdf() {
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  const exportPdf = useCallback(async (presentation: Presentation) => {
    setExporting(true)
    setProgress(0)

    try {
      const { default: html2canvas } = await import('html2canvas')
      const { default: jsPDF } = await import('jspdf')

      const theme = getTheme(presentation.themeId)
      const slides = presentation.slides.slice().sort((a, b) => a.order - b.order)

      // Create hidden export container
      const container = document.createElement('div')
      container.style.cssText = `
        position: fixed;
        left: -9999px;
        top: 0;
        width: 1280px;
        height: 720px;
        overflow: hidden;
        background: ${theme.colors.background};
      `
      document.body.appendChild(container)

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1280, 720],
        compress: true,
      })

      // Dynamically render each slide
      const { renderToStaticMarkup } = await import('react-dom/server')
      const React = (await import('react')).default
      const { SlideRenderer } = await import('@/components/presentation/SlideRenderer')

      for (let i = 0; i < slides.length; i++) {
        setProgress(Math.round((i / slides.length) * 100))

        // Render slide HTML
        const slideHtml = renderToStaticMarkup(
          React.createElement(SlideRenderer, { slide: slides[i], theme })
        )

        container.innerHTML = `<div style="width:1280px;height:720px;">${slideHtml}</div>`

        // Inject CSS vars into container
        Object.entries(theme.cssVars).forEach(([k, v]) => {
          container.style.setProperty(k, v)
        })

        await new Promise((r) => setTimeout(r, 50)) // allow paint

        const canvas = await html2canvas(container, {
          width: 1280,
          height: 720,
          useCORS: true,
          logging: false,
        })

        if (i > 0) pdf.addPage([1280, 720], 'landscape')
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 1280, 720)
      }

      document.body.removeChild(container)

      const filename = presentation.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 60)

      pdf.save(`${filename}.pdf`)
      setProgress(100)
    } finally {
      setExporting(false)
      setTimeout(() => setProgress(0), 1500)
    }
  }, [])

  return { exportPdf, exporting, progress }
}
