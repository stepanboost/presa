export type SlideLayout = 'hero' | 'two-col' | 'three-col' | 'chart' | 'quote' | 'timeline'

export type ContentItemType = 'text' | 'bullets' | 'stat' | 'card' | 'step'

export interface TextItem   { type: 'text';    value: string }
export interface BulletsItem { type: 'bullets'; items: string[] }
export interface StatItem   { type: 'stat';    value: string; label: string; trend?: string }
export interface CardItem   { type: 'card';    title: string; description: string; svg?: string; icon?: string }
export interface StepItem   { type: 'step';    number: number; title: string; description: string }

export type ContentItem = TextItem | BulletsItem | StatItem | CardItem | StepItem

export interface Slide {
  id: string
  layout: SlideLayout
  headline: string
  subheadline?: string
  content: ContentItem[]
  svgIllustration?: string   // inline SVG string
  accentColor?: string
  order: number
  speakerNotes?: string
}

export interface Presentation {
  id: string
  title: string
  topic: string
  slides: Slide[]
  themeId: string
  createdAt: string
  updatedAt: string
}
