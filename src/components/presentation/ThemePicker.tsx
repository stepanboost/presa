'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { themes } from '@/lib/themes'
import { usePresentation } from '@/hooks/usePresentation'
import { Palette } from 'lucide-react'

export function ThemePicker() {
  const [open, setOpen] = useState(false)
  const { presentation, setTheme } = usePresentation()
  const currentThemeId = presentation?.themeId ?? 'midnight'

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.1)',
          background: open ? 'rgba(255,255,255,0.08)' : 'transparent',
          color: '#94a3b8', fontSize: '0.82rem', fontWeight: 500,
          cursor: 'pointer', fontFamily: "'Inter', sans-serif",
          transition: 'all 0.15s',
        }}
      >
        <Palette size={14} />
        Тема
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              style={{ position: 'fixed', inset: 0, zIndex: 40 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              style={{
                position: 'absolute', top: '110%', right: 0,
                zIndex: 50, background: '#0f1117',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12, padding: '8px',
                minWidth: 200, boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              }}
            >
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setOpen(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '8px 10px', borderRadius: 8,
                    border: 'none', background: t.id === currentThemeId ? 'rgba(99,102,241,0.15)' : 'transparent',
                    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                    transition: 'background 0.1s', textAlign: 'left',
                  }}
                  onMouseEnter={(e) => { if (t.id !== currentThemeId) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                  onMouseLeave={(e) => { if (t.id !== currentThemeId) e.currentTarget.style.background = 'transparent' }}
                >
                  {/* Color swatch */}
                  <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
                    {[t.colors.background, t.colors.primary, t.colors.accent].map((c, i) => (
                      <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c, border: '1px solid rgba(255,255,255,0.1)' }} />
                    ))}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 600, color: t.id === currentThemeId ? '#a5b4fc' : '#e2e8f0' }}>
                      {t.name}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.72rem', color: '#475569' }}>{t.description}</p>
                  </div>
                  {t.id === currentThemeId && (
                    <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#6366f1' }} />
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
