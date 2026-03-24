'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePresentation } from '@/hooks/usePresentation'
import { useExportPdf } from '@/hooks/useExportPdf'
import { useExportPptx } from '@/hooks/useExportPptx'
import { ThemePicker } from './ThemePicker'
import { Zap, Play, FileDown, ChevronDown, ArrowLeft, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function PresentationToolbar() {
  const router = useRouter()
  const { presentation, updateTitle, setPresentMode, currentSlideIndex, slideCount } = usePresentation()
  const { exportPdf, exporting: pdfExporting, progress: pdfProgress } = useExportPdf()
  const { exportPptx, exporting: pptxExporting, progress: pptxProgress } = useExportPptx()
  const [exportMenuOpen, setExportMenuOpen] = useState(false)
  const [editingTitle, setEditingTitle] = useState(false)

  if (!presentation) return null

  const isExporting = pdfExporting || pptxExporting
  const exportProgress = pdfExporting ? pdfProgress : pptxProgress

  return (
    <div
      style={{
        height: 52,
        background: '#0a0b0e',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 1rem',
        gap: '0.75rem',
        position: 'relative',
        zIndex: 30,
        flexShrink: 0,
      }}
    >
      {/* Back + Logo */}
      <button
        onClick={() => router.push('/')}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: '#475569', padding: '4px 8px', borderRadius: 6,
          fontFamily: "'Inter', sans-serif", fontSize: '0.82rem',
          transition: 'color 0.15s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#94a3b8' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#475569' }}
      >
        <ArrowLeft size={14} />
      </button>

      <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.08)' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: 'linear-gradient(135deg, #6366f1, #818cf8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Zap size={11} color="white" />
        </div>
        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0', fontFamily: "'Inter', sans-serif" }}>BoostSlide</span>
      </div>

      <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.08)' }} />

      {/* Editable title */}
      {editingTitle ? (
        <input
          autoFocus
          defaultValue={presentation.title}
          onBlur={(e) => { updateTitle(e.target.value); setEditingTitle(false) }}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === 'Escape') { updateTitle(e.currentTarget.value); setEditingTitle(false) } }}
          style={{
            background: 'rgba(255,255,255,0.08)', border: '1px solid #6366f1',
            borderRadius: 6, padding: '3px 8px', color: '#f1f5f9',
            fontSize: '0.85rem', fontFamily: "'Inter', sans-serif", outline: 'none',
            minWidth: 200,
          }}
        />
      ) : (
        <button
          onClick={() => setEditingTitle(true)}
          style={{
            background: 'transparent', border: 'none', cursor: 'text',
            color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500,
            fontFamily: "'Inter', sans-serif", padding: '3px 6px', borderRadius: 4,
            maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}
        >
          {presentation.title}
        </button>
      )}

      {/* Slide counter */}
      <span style={{ fontSize: '0.75rem', color: '#374151', fontFamily: "'Inter', sans-serif", marginLeft: 4 }}>
        {currentSlideIndex + 1} / {slideCount}
      </span>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Theme picker */}
      <ThemePicker />

      {/* Present */}
      <button
        onClick={() => setPresentMode(true)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 14px', borderRadius: 8, border: 'none',
          background: 'rgba(99,102,241,0.2)', color: '#a5b4fc',
          fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
          fontFamily: "'Inter', sans-serif", transition: 'background 0.15s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.35)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)' }}
      >
        <Play size={13} />
        Презентация
      </button>

      {/* Export button */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setExportMenuOpen((v) => !v)}
          disabled={isExporting}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.1)',
            background: exportMenuOpen ? 'rgba(255,255,255,0.08)' : 'transparent',
            color: '#94a3b8', fontSize: '0.82rem', fontWeight: 500,
            cursor: isExporting ? 'not-allowed' : 'pointer',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {isExporting ? (
            <>
              <Loader2 size={13} style={{ animation: 'spin 1s linear infinite' }} />
              {exportProgress}%
            </>
          ) : (
            <>
              <FileDown size={13} />
              Экспорт
              <ChevronDown size={11} />
            </>
          )}
        </button>

        <AnimatePresence>
          {exportMenuOpen && !isExporting && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={() => setExportMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                style={{
                  position: 'absolute', top: '110%', right: 0, zIndex: 50,
                  background: '#0f1117', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, padding: '6px', minWidth: 160,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                }}
              >
                {[
                  { label: 'Скачать PDF', action: () => { exportPdf(presentation); setExportMenuOpen(false) } },
                  { label: 'Скачать PPTX', action: () => { exportPptx(presentation); setExportMenuOpen(false) } },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    style={{
                      display: 'block', width: '100%', padding: '8px 12px',
                      borderRadius: 7, border: 'none', background: 'transparent',
                      color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 500,
                      cursor: 'pointer', textAlign: 'left', fontFamily: "'Inter', sans-serif",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                  >
                    {item.label}
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Export progress bar */}
      {isExporting && (
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: '#1a1d27' }}>
          <div style={{ height: '100%', background: 'linear-gradient(90deg, #6366f1, #818cf8)', width: `${exportProgress}%`, transition: 'width 0.3s' }} />
        </div>
      )}
    </div>
  )
}
