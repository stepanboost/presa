import { z } from 'zod'

const TextItemSchema    = z.object({ type: z.literal('text'),    value: z.string() })
const BulletsItemSchema = z.object({ type: z.literal('bullets'), items: z.array(z.string()) })
const StatItemSchema    = z.object({ type: z.literal('stat'),    value: z.string(), label: z.string(), trend: z.string().optional() })
const CardItemSchema    = z.object({ type: z.literal('card'),    title: z.string(), description: z.string(), svg: z.string().optional(), icon: z.string().optional() })
const StepItemSchema    = z.object({ type: z.literal('step'),    number: z.number(), title: z.string(), description: z.string() })

const ContentItemSchema = z.discriminatedUnion('type', [
  TextItemSchema,
  BulletsItemSchema,
  StatItemSchema,
  CardItemSchema,
  StepItemSchema,
])

export const SlideSchema = z.object({
  id: z.string(),
  layout: z.enum(['hero', 'two-col', 'three-col', 'chart', 'quote', 'timeline']),
  headline: z.string(),
  subheadline: z.string().optional(),
  content: z.array(ContentItemSchema),
  svgIllustration: z.string().optional(),
  accentColor: z.string().optional(),
  order: z.number(),
  speakerNotes: z.string().optional(),
})

export const PresentationSchema = z.object({
  id: z.string(),
  title: z.string(),
  topic: z.string(),
  slides: z.array(SlideSchema).min(1),
  themeId: z.string().default('midnight'),
  createdAt: z.string(),
  updatedAt: z.string(),
})
