'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { usePresentationStore } from '@/store/presentation-store'
import { Presentation } from '@/types/presentation'
import { Sparkles, ArrowRight, Zap, Palette, Download } from 'lucide-react'

const EXAMPLE_TOPICS = [
  'Будущее ИИ в 2030',
  'Стратегия выхода стартапа',
  'Квантовые вычисления',
  'Тренды UX-дизайна 2025',
  'Устойчивое развитие',
]

export default function LandingPage() {
  const router = useRouter()
  const { setPresentation, setGenerating, setError } = usePresentationStore()

  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState<'professional' | 'casual' | 'creative'>('professional')
  const [slideCount, setSlideCount] = useState(10)
  const [loading, setLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('')

  const loadingMessages = [
    'Анализируем тему...',
    'Составляем структуру...',
    'Генерируем контент...',
    'Создаём слайды...',
    'Добавляем детали...',
    'Финальные штрихи...',
  ]

  const handleGenerate = async () => {
    if (!topic.trim() || loading) return

    setLoading(true)
    setGenerating(true)
    setError(null)

    let msgIndex = 0
    setLoadingText(loadingMessages[0])
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % loadingMessages.length
      setLoadingText(loadingMessages[msgIndex])
    }, 2500)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim(), options: { tone, slideCount: Number(slideCount) } }),
      })

      const data = await res.json()
      if (!data.success) throw new Error(data.error ?? 'Generation failed')

      setPresentation(data.data as Presentation)
      router.push('/presentation')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Ошибка генерации'
      setError(msg)
      alert(`Ошибка: ${msg}`)
    } finally {
      clearInterval(interval)
      setLoading(false)
      setGenerating(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080a0f', color: '#f1f5f9', fontFamily: "'Inter', sans-serif" }}>
      {/* Loading overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(8,10,15,0.97)',
              zIndex: 9999, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '2rem',
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #818cf8, #a5b4fc)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Sparkles size={28} color="white" />
            </motion.div>

            <div style={{ display: 'flex', gap: '12px' }}>
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 0.7, 0.2] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  style={{ width: 80, height: 45, borderRadius: 6, background: '#1a1d27', border: '1px solid #2d3148' }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={loadingText}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                style={{ fontSize: '1.1rem', color: '#94a3b8', fontWeight: 500 }}
              >
                {loadingText}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #818cf8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Zap size={16} color="white" />
        </div>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>BoostSlide</span>
      </header>

      {/* Hero */}
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '5rem 2rem 4rem', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: 100, padding: '6px 14px', fontSize: '0.82rem',
            color: '#a5b4fc', marginBottom: '2rem', fontWeight: 500,
          }}>
            <Sparkles size={13} />
            Powered by Claude AI
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 800,
            lineHeight: 1.05, letterSpacing: '-0.03em', margin: '0 0 1.2rem',
            background: 'linear-gradient(135deg, #f1f5f9 30%, #94a3b8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Создай презентацию<br />за 30 секунд
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#64748b', lineHeight: 1.6, maxWidth: 520, margin: '0 auto 3rem' }}>
            Введи тему — BoostSlide сгенерирует профессиональную презентацию
          </p>
        </motion.div>

        {/* Input form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem' }}
        >
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerate() }}
            placeholder="Опиши тему презентации..."
            rows={3}
            style={{
              width: '100%', background: 'transparent', border: 'none', outline: 'none',
              fontSize: '1.05rem', color: '#f1f5f9', resize: 'none', lineHeight: 1.6,
              fontFamily: "'Inter', sans-serif",
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {(['professional', 'casual', 'creative'] as const).map((t) => (
                <button key={t} onClick={() => setTone(t)} style={{
                  padding: '5px 12px', borderRadius: 100,
                  border: `1px solid ${tone === t ? '#6366f1' : 'rgba(255,255,255,0.1)'}`,
                  background: tone === t ? 'rgba(99,102,241,0.2)' : 'transparent',
                  color: tone === t ? '#a5b4fc' : '#64748b',
                  fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {t === 'professional' ? 'Профессионально' : t === 'casual' ? 'Просто' : 'Креативно'}
                </button>
              ))}
              <select value={slideCount} onChange={(e) => setSlideCount(Number(e.target.value))} style={{
                padding: '5px 10px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '0.8rem',
                cursor: 'pointer', outline: 'none', fontFamily: "'Inter', sans-serif",
              }}>
                {[6, 8, 10, 12, 15].map((n) => (
                  <option key={n} value={n} style={{ background: '#0f1117' }}>{n} слайдов</option>
                ))}
              </select>
            </div>

            <button onClick={handleGenerate} disabled={!topic.trim() || loading} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 22px', borderRadius: 10, border: 'none',
              background: topic.trim() && !loading ? 'linear-gradient(135deg, #6366f1, #818cf8)' : '#1a1d27',
              color: topic.trim() && !loading ? 'white' : '#475569',
              fontSize: '0.95rem', fontWeight: 600,
              cursor: topic.trim() && !loading ? 'pointer' : 'not-allowed',
              fontFamily: "'Inter', sans-serif",
            }}>
              <Sparkles size={16} />
              Генерировать
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Example chips */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: '4rem' }}
        >
          {EXAMPLE_TOPICS.map((t) => (
            <button key={t} onClick={() => setTopic(t)} style={{
              padding: '6px 14px', borderRadius: 100,
              border: '1px solid rgba(255,255,255,0.07)', background: 'transparent',
              color: '#475569', fontSize: '0.78rem', cursor: 'pointer',
              fontFamily: "'Inter', sans-serif", transition: 'all 0.15s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; e.currentTarget.style.color = '#94a3b8' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#475569' }}
            >
              {t}
            </button>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}
        >
          {[
            { icon: <Sparkles size={22} />, title: 'AI-генерация', desc: 'Claude создаёт структуру и контент' },
            { icon: <Palette size={22} />, title: '6 тем', desc: 'Midnight, Ivory, Ocean и другие' },
            { icon: <ArrowRight size={22} />, title: 'Презентация', desc: 'Полноэкранный режим с переходами' },
            { icon: <Download size={22} />, title: 'Экспорт', desc: 'PDF и PPTX одним кликом' },
          ].map((f) => (
            <div key={f.title} style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '1.2rem', textAlign: 'left' }}>
              <div style={{ color: '#6366f1', marginBottom: '0.75rem' }}>{f.icon}</div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', margin: '0 0 4px', color: '#e2e8f0' }}>{f.title}</p>
              <p style={{ fontSize: '0.8rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}
