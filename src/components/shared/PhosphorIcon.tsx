'use client'

import React from 'react'
import * as Ph from '@phosphor-icons/react'

type PhosphorWeight = 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'

interface PhosphorIconProps {
  name: string
  size?: number
  weight?: PhosphorWeight
  color?: string
  /** For duotone: overrides the lighter secondary layer */
  duotoneColor?: string
}

export function PhosphorIcon({
  name,
  size = 48,
  weight = 'duotone',
  color = 'currentColor',
}: PhosphorIconProps) {
  // Dynamic lookup — Phosphor exports every icon as a named component
  const icons = Ph as unknown as Record<string, React.ComponentType<{
    size?: number
    weight?: PhosphorWeight
    color?: string
    style?: React.CSSProperties
  }>>

  const Icon = icons[name] ?? icons['Sparkle']

  return (
    <Icon
      size={size}
      weight={weight}
      color={color}
    />
  )
}
