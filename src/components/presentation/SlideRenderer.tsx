'use client'

import React from 'react'
import { Slide, ContentItem } from '@/types/presentation'
import { Theme } from '@/types/theme'
import { PhosphorIcon } from '@/components/shared/PhosphorIcon'

interface SlideRendererProps {
  slide: Slide
  theme: Theme
  isEditing?: boolean
  onHeadlineClick?: () => void
  editingField?: string | null
  onFieldChange?: (field: string, value: string) => void
}

// ─── CSS variable bridge ─────────────────────────────────────────────────────
// Maps theme colors to the CSS vars used inside SVGs: var(--c-primary) etc.

function buildCssVars(theme: Theme): Record<string, string> {
  return {
    ...theme.cssVars,                              // --slide-* vars
    '--c-primary':  theme.colors.primary,
    '--c-secondary': theme.colors.secondary,
    '--c-accent':   theme.colors.accent,
    '--c-text':     theme.colors.text,
    '--c-muted':    theme.colors.textMuted,
    '--c-surface':  theme.colors.surface,
    '--c-border':   theme.colors.border,
    '--c-bg':       theme.colors.background,
  }
}

// ─── Content item renderers ──────────────────────────────────────────────────

function RenderContent({ items, theme }: { items: ContentItem[]; theme: Theme }) {
  return (
    <>
      {items.map((item, i) => {
        switch (item.type) {
          case 'text':
            return (
              <p key={i} style={{
                fontFamily: theme.fonts.body,
                fontSize: '0.93rem',
                lineHeight: 1.65,
                color: theme.colors.textMuted,
                margin: '0 0 0.65em',
              }}>
                {item.value}
              </p>
            )

          case 'bullets':
            return (
              <ul key={i} style={{ listStyle: 'none', padding: 0, margin: '0 0 0.65em' }}>
                {item.items.map((bullet, j) => (
                  <li key={j} style={{
                    fontFamily: theme.fonts.body,
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                    color: theme.colors.text,
                    padding: '3px 0 3px 1.5em',
                    position: 'relative',
                    marginBottom: 2,
                  }}>
                    <span style={{
                      position: 'absolute', left: 0, top: '50%',
                      transform: 'translateY(-50%)',
                      width: 6, height: 6, borderRadius: '50%',
                      background: theme.colors.primary,
                      display: 'block',
                    }} />
                    {bullet}
                  </li>
                ))}
              </ul>
            )

          case 'stat':
            return (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8em',
                padding: '0.8em 1em',
                borderRadius: theme.borderRadius,
                background: `${theme.colors.primary}14`,
                border: `1px solid ${theme.colors.primary}28`,
                marginBottom: '0.6em',
              }}>
                <div style={{ flexShrink: 0, color: theme.colors.primary }}>
                  <PhosphorIcon name="ChartBar" size={36} weight="duotone" color={theme.colors.primary} />
                </div>
                <div>
                  <span style={{
                    display: 'block',
                    fontFamily: theme.fonts.heading,
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: theme.colors.primary,
                    lineHeight: 1,
                  }}>
                    {item.value}
                  </span>
                  <span style={{
                    display: 'block',
                    fontFamily: theme.fonts.body,
                    fontSize: '0.78rem',
                    color: theme.colors.textMuted,
                    marginTop: 2,
                  }}>
                    {item.label}
                  </span>
                  {item.trend && (
                    <span style={{
                      display: 'block',
                      fontFamily: theme.fonts.body,
                      fontSize: '0.74rem',
                      color: theme.colors.accent,
                      marginTop: 1,
                      fontWeight: 600,
                    }}>
                      {item.trend}
                    </span>
                  )}
                </div>
              </div>
            )

          case 'card':
            return (
              <div key={i} style={{
                padding: '1em',
                borderRadius: theme.borderRadius,
                background: `${theme.colors.surface}`,
                border: `1px solid ${theme.colors.border}`,
                marginBottom: '0.6em',
              }}>
                <p style={{
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: theme.colors.text,
                  margin: '0 0 4px',
                }}>
                  {item.title}
                </p>
                <p style={{
                  fontFamily: theme.fonts.body,
                  fontSize: '0.8rem',
                  color: theme.colors.textMuted,
                  margin: 0,
                  lineHeight: 1.5,
                }}>
                  {item.description}
                </p>
              </div>
            )

          case 'step':
            return (
              <div key={i} style={{
                display: 'flex',
                gap: '0.8em',
                marginBottom: '0.7em',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 28, height: 28,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  color: '#fff',
                }}>
                  {item.number}
                </div>
                <div>
                  <p style={{
                    fontFamily: theme.fonts.heading,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    color: theme.colors.text,
                    margin: '0 0 2px',
                  }}>
                    {item.title}
                  </p>
                  <p style={{
                    fontFamily: theme.fonts.body,
                    fontSize: '0.8rem',
                    color: theme.colors.textMuted,
                    margin: 0,
                    lineHeight: 1.4,
                  }}>
                    {item.description}
                  </p>
                </div>
              </div>
            )

          default:
            return null
        }
      })}
    </>
  )
}

// ─── SVG illustration renderer ───────────────────────────────────────────────

function SvgIllustration({ svg }: { svg: string }) {
  if (!svg) return null
  // Basic safety: only allow <svg ...> tags
  const clean = svg.trim()
  if (!clean.startsWith('<svg')) return null

  return (
    <div
      style={{ width: '100%', height: '100%' }}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  )
}

// ─── Accent bar ──────────────────────────────────────────────────────────────

function AccentBar({ theme, width = 48 }: { theme: Theme; width?: number }) {
  return (
    <div style={{
      width,
      height: 3,
      background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.accent})`,
      borderRadius: 2,
      marginBottom: '0.6em',
      flexShrink: 0,
    }} />
  )
}

// ─── Headline block ──────────────────────────────────────────────────────────

function Headline({ headline, subheadline, theme, center = false }: {
  headline: string
  subheadline?: string
  theme: Theme
  center?: boolean
}) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left' }}>
      <AccentBar theme={theme} width={center ? 60 : 48} />
      <h2 style={{
        fontFamily: theme.fonts.heading,
        fontSize: '1.7rem',
        fontWeight: 800,
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
        color: theme.colors.text,
        margin: '0 0 0.3em',
      }}>
        {headline}
      </h2>
      {subheadline && (
        <p style={{
          fontFamily: theme.fonts.body,
          fontSize: '0.9rem',
          color: theme.colors.textMuted,
          margin: '0 0 0.75em',
          lineHeight: 1.5,
        }}>
          {subheadline}
        </p>
      )}
    </div>
  )
}

// ─── Layouts ─────────────────────────────────────────────────────────────────

function HeroLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
      padding: '6% 10%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background circles */}
      <div style={{ position: 'absolute', top: '-15%', right: '-8%', width: '40%', aspectRatio: '1', borderRadius: '50%', background: theme.colors.primary, opacity: 0.06, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-15%', left: '-8%', width: '30%', aspectRatio: '1', borderRadius: '50%', background: theme.colors.secondary, opacity: 0.05, pointerEvents: 'none' }} />

      {slide.svgIllustration && (
        <div style={{ width: '30%', maxWidth: 200, marginBottom: '1.5em', opacity: 0.95 }}>
          <SvgIllustration svg={slide.svgIllustration} />
        </div>
      )}

      <AccentBar theme={theme} width={70} />

      <h1 style={{
        fontFamily: theme.fonts.heading,
        fontSize: 'clamp(2rem, 5vw, 3.2rem)',
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: '-0.03em',
        color: theme.colors.text,
        margin: '0 0 0.5em',
      }}>
        {slide.headline}
      </h1>

      {slide.subheadline && (
        <p style={{
          fontFamily: theme.fonts.body,
          fontSize: '1.1rem',
          color: theme.colors.textMuted,
          maxWidth: 500,
          lineHeight: 1.6,
          margin: 0,
        }}>
          {slide.subheadline}
        </p>
      )}
    </div>
  )
}

function TwoColLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      padding: '5% 6%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
    }}>
      <Headline headline={slide.headline} subheadline={slide.subheadline} theme={theme} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4%', flex: 1, overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <RenderContent items={slide.content} theme={theme} />
        </div>
        <div style={{
          borderRadius: theme.borderRadius,
          background: `${theme.colors.surface}`,
          border: `1px solid ${theme.colors.border}`,
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1em',
        }}>
          {slide.svgIllustration
            ? <SvgIllustration svg={slide.svgIllustration} />
            : <div style={{ width: '60%', opacity: 0.15, textAlign: 'center', color: theme.colors.textMuted, fontSize: '0.8rem', fontFamily: theme.fonts.body }}>Visual</div>
          }
        </div>
      </div>
    </div>
  )
}

function ThreeColLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  const cards = slide.content.filter((c) => c.type === 'card') as Extract<ContentItem, { type: 'card' }>[]

  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      padding: '5% 6%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
    }}>
      <Headline headline={slide.headline} subheadline={slide.subheadline} theme={theme} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.max(cards.length, 3)}, 1fr)`,
        gap: '1.2em',
        flex: 1,
      }}>
        {cards.map((card, i) => (
          <div key={i} style={{
            padding: '1.2em',
            borderRadius: theme.borderRadius,
            background: `linear-gradient(135deg, ${theme.colors.surface}, ${theme.colors.background})`,
            border: `1px solid ${theme.colors.border}`,
            display: 'flex', flexDirection: 'column', gap: '0.6em',
          }}>
            {/* Phosphor duotone icon */}
            {card.icon ? (
              <div style={{ color: theme.colors.primary, marginBottom: 2 }}>
                <PhosphorIcon name={card.icon} size={44} weight="duotone" color={theme.colors.primary} />
              </div>
            ) : card.svg ? (
              <div style={{ width: 44, height: 44 }}>
                <SvgIllustration svg={card.svg} />
              </div>
            ) : (
              <div style={{ width: 32, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.accent})` }} />
            )}
            <p style={{
              fontFamily: theme.fonts.heading,
              fontWeight: 700,
              fontSize: '0.95rem',
              color: theme.colors.text,
              margin: 0,
            }}>
              {card.title}
            </p>
            <p style={{
              fontFamily: theme.fonts.body,
              fontSize: '0.82rem',
              color: theme.colors.textMuted,
              margin: 0,
              lineHeight: 1.5,
              flex: 1,
            }}>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChartLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  const stats = slide.content.filter((c) => c.type === 'stat') as Extract<ContentItem, { type: 'stat' }>[]

  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      padding: '5% 6%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
    }}>
      <Headline headline={slide.headline} subheadline={slide.subheadline} theme={theme} />

      <div style={{ display: 'grid', gridTemplateColumns: stats.length > 0 ? '1.4fr 1fr' : '1fr', gap: '3%', flex: 1, overflow: 'hidden' }}>
        {/* Chart SVG */}
        <div style={{
          borderRadius: theme.borderRadius,
          background: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          padding: '1em',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {slide.svgIllustration
            ? <SvgIllustration svg={slide.svgIllustration} />
            : <span style={{ color: theme.colors.textMuted, fontSize: '0.8rem', fontFamily: theme.fonts.body }}>Chart</span>
          }
        </div>

        {/* Stats */}
        {stats.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.6em' }}>
            {stats.map((stat, i) => (
              <div key={i} style={{
                padding: '0.9em 1em',
                borderRadius: theme.borderRadius,
                background: `${theme.colors.primary}12`,
                border: `1px solid ${theme.colors.primary}28`,
              }}>
                <div style={{
                  fontFamily: theme.fonts.heading,
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: theme.colors.primary,
                  lineHeight: 1,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: theme.fonts.body,
                  fontSize: '0.78rem',
                  color: theme.colors.textMuted,
                  marginTop: 3,
                }}>
                  {stat.label}
                </div>
                {stat.trend && (
                  <div style={{
                    fontFamily: theme.fonts.body,
                    fontSize: '0.74rem',
                    color: theme.colors.accent,
                    marginTop: 2,
                    fontWeight: 600,
                  }}>
                    {stat.trend}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function QuoteLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '8% 12%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative quote SVG */}
      <div style={{
        position: 'absolute', top: '5%', left: '5%',
        fontSize: '9rem', lineHeight: 1,
        color: theme.colors.primary,
        opacity: 0.08,
        fontFamily: theme.fonts.heading,
        fontWeight: 800,
        userSelect: 'none',
        pointerEvents: 'none',
      }}>
        &ldquo;
      </div>

      <div style={{
        width: 48, height: 3,
        background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.accent})`,
        borderRadius: 2, marginBottom: '1.2em',
      }} />

      <h2 style={{
        fontFamily: theme.fonts.heading,
        fontSize: 'clamp(1.3rem, 3vw, 2rem)',
        fontStyle: 'italic',
        fontWeight: 600,
        lineHeight: 1.4,
        color: theme.colors.text,
        maxWidth: 640,
        margin: '0 0 1em',
      }}>
        {slide.headline}
      </h2>

      {slide.subheadline && (
        <p style={{
          fontFamily: theme.fonts.body,
          fontSize: '0.9rem',
          color: theme.colors.textMuted,
          margin: 0,
        }}>
          — {slide.subheadline}
        </p>
      )}
    </div>
  )
}

function TimelineLayout({ slide, theme }: { slide: Slide; theme: Theme }) {
  const steps = slide.content.filter((c) => c.type === 'step') as Extract<ContentItem, { type: 'step' }>[]

  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      padding: '5% 6%',
      background: `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`,
    }}>
      <Headline headline={slide.headline} subheadline={slide.subheadline} theme={theme} />

      <div style={{
        display: 'flex', gap: 0,
        flex: 1, alignItems: 'stretch',
        position: 'relative',
      }}>
        {steps.map((step, i) => (
          <div key={i} style={{
            flex: 1,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', textAlign: 'center',
            padding: '0 0.8em',
            position: 'relative',
          }}>
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div style={{
                position: 'absolute',
                top: 14,
                left: '50%',
                right: '-50%',
                height: 2,
                background: `linear-gradient(90deg, ${theme.colors.primary}60, ${theme.colors.border})`,
                zIndex: 0,
              }} />
            )}
            {/* Step circle */}
            <div style={{
              width: 30, height: 30,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: theme.fonts.heading,
              fontWeight: 700,
              fontSize: '0.8rem',
              color: '#fff',
              marginBottom: '0.7em',
              flexShrink: 0,
              position: 'relative', zIndex: 1,
            }}>
              {step.number}
            </div>
            <p style={{
              fontFamily: theme.fonts.heading,
              fontWeight: 700,
              fontSize: '0.85rem',
              color: theme.colors.text,
              margin: '0 0 4px',
            }}>
              {step.title}
            </p>
            <p style={{
              fontFamily: theme.fonts.body,
              fontSize: '0.75rem',
              color: theme.colors.textMuted,
              margin: 0,
              lineHeight: 1.4,
            }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Main renderer ───────────────────────────────────────────────────────────

export function SlideRenderer({
  slide,
  theme,
}: SlideRendererProps) {
  const cssVars = buildCssVars(theme)

  return (
    <div
      data-slide-id={slide.id}
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: theme.borderRadius,
        fontFamily: theme.fonts.body,
        ...cssVars,
      }}
    >
      {slide.layout === 'hero'      && <HeroLayout      slide={slide} theme={theme} />}
      {slide.layout === 'two-col'   && <TwoColLayout    slide={slide} theme={theme} />}
      {slide.layout === 'three-col' && <ThreeColLayout  slide={slide} theme={theme} />}
      {slide.layout === 'chart'     && <ChartLayout     slide={slide} theme={theme} />}
      {slide.layout === 'quote'     && <QuoteLayout     slide={slide} theme={theme} />}
      {slide.layout === 'timeline'  && <TimelineLayout  slide={slide} theme={theme} />}
    </div>
  )
}

export default SlideRenderer
