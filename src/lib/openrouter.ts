import { PresentationSchema } from './schemas'
import { Presentation } from '@/types/presentation'
import { generateId } from './utils'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL = 'google/gemini-3.1-flash-lite-preview'

export interface GenerateOptions {
  slideCount?: number
  tone?: 'professional' | 'casual' | 'creative'
  language?: string
}

// Curated subset of Phosphor icon names for the AI to pick from
const PHOSPHOR_ICONS = [
  'RocketLaunch','ChartBar','ChartLine','ChartPie','TrendUp','TrendDown',
  'Users','UserCircle','UserGear','Buildings','Factory','Storefront',
  'Brain','Lightbulb','Sparkle','MagicWand','Robot','OpenAiLogo',
  'ShieldCheck','Lock','Eye','Warning','CheckCircle','XCircle',
  'Globe','MapPin','Airplane','Car','Train','Leaf','Tree','Sun','Moon',
  'Database','Cloud','Code','Terminal','GitBranch','Cpu','HardDrive',
  'Money','CurrencyDollar','Wallet','CreditCard','PiggyBank','Coins',
  'Heart','Star','Trophy','Medal','Crown','Diamond','Gem',
  'Clock','Calendar','Timer','Hourglass','ArrowRight','ArrowUp',
  'Gear','Wrench','Hammer','Toolbox','Funnel','MagnifyingGlass',
  'ChatBubble','Envelope','Phone','VideoCamera','Microphone',
  'Lightning','Fire','Wind','Waves','Mountain','Planet',
  'Puzzle','Strategy','Target','Crosshair','Flag','Compass',
  'Package','Truck','Warehouse','ShoppingCart','Tag','Barcode',
  'Stack','Layers','Cube','Hexagon','Pentagon','Triangle',
].join(', ')

const SYSTEM_PROMPT = `You are an expert presentation designer and subject-matter writer. Generate a rich, substantive presentation as a single JSON object.

ICON SYSTEM — PHOSPHOR ICONS (CRITICAL):
- For ALL card items, you MUST include an "icon" field with a Phosphor icon name
- Use ONLY icon names from this list: ${PHOSPHOR_ICONS}
- Icon weight: always "duotone" — gives depth and premium feel

CONTENT DEPTH RULES (most important):
- This is a PROFESSIONAL presentation — content must be genuinely insightful, not generic
- text items: 2-3 sentences minimum, concrete facts, not vague platitudes
- bullets: 4-5 items per list; each bullet 10-18 words with a specific detail or data point
- card descriptions: 2 full sentences explaining the concept, not just a label
- step descriptions: explain WHY this step matters, not just what it is
- subheadline: always present, 1-2 sentences that frame the slide's argument
- speakerNotes: 3-5 sentences of talking points a presenter would actually use
- Quote slides: use a real, attributable quote from a known expert/source relevant to the topic

SVG REQUIREMENTS — every non-quote slide MUST have svgIllustration:
- viewBox="0 0 480 320" width="100%" height="100%"
- Use ONLY CSS variables for color: var(--c-primary), var(--c-accent), var(--c-text), var(--c-muted), var(--c-surface), var(--c-border)
- strokeLinecap="round" strokeLinejoin="round" on all paths
- hero slides: abstract geometric composition (overlapping circles, grids, flowing curves) that feels premium
- two-col slides: conceptual diagram relevant to the content (flow chart, system diagram, comparison visual)
- chart slides: REAL data chart — draw actual proportional bars/arcs/lines using topic-relevant numbers
  · Bar chart: <rect> elements with heights proportional to data, labeled with <text>
  · Pie/donut: <path> arc elements with real angle calculations
  · Line chart: <polyline> with realistic data points, axis labels
- three-col slides: small individual SVG icon per card OR a unifying background illustration
- timeline slides: horizontal flow diagram with numbered nodes and connecting arrows
- Keep SVG clean — meaningful content, not noise. Aim for ~15-30 SVG elements

OUTPUT JSON SCHEMA:
{
  "id": "8-char alphanumeric",
  "title": "presentation title",
  "topic": "original topic",
  "themeId": "midnight",
  "createdAt": "ISO date",
  "updatedAt": "ISO date",
  "slides": [
    {
      "id": "8-char alphanumeric unique",
      "order": 0,
      "layout": "hero|two-col|three-col|chart|quote|timeline",
      "headline": "Specific, punchy headline — not generic",
      "subheadline": "1-2 sentence framing of this slide's argument or key insight",
      "accentColor": "#6366f1",
      "speakerNotes": "3-5 sentences of real talking points",
      "svgIllustration": "<svg viewBox='0 0 480 320' width='100%' height='100%'>...</svg>",
      "content": [
        { "type": "text", "value": "2-3 sentence paragraph with concrete information" },
        { "type": "bullets", "items": ["Specific point with data or example (10-18 words)", "...4-5 items"] },
        { "type": "stat", "value": "73%", "label": "Descriptive metric label", "trend": "+18% YoY" },
        { "type": "card", "title": "Concept Name", "description": "Two sentences explaining this concept and why it matters.", "icon": "RocketLaunch" },
        { "type": "step", "number": 1, "title": "Step Name", "description": "What happens here and why this step is critical to the process." }
      ]
    }
  ]
}

LAYOUT CONTENT RULES:
- "hero": headline (bold claim) + subheadline (context/hook) + svgIllustration (abstract premium visual) + 1 text item
- "two-col": headline + subheadline + [1 text + 1 bullets list] on left + svgIllustration on right
- "three-col": headline + subheadline + exactly 3 card items (each with icon + 2-sentence description) + optional svgIllustration
- "chart": headline + subheadline + svgIllustration (MUST be real chart with data) + 2-3 stat items
- "quote": headline IS the quote text + subheadline is the attribution + 1 text item providing context
- "timeline": headline + subheadline + 4-5 step items + svgIllustration (horizontal flow diagram)

SLIDE SEQUENCE for a 10-slide deck:
1. hero — bold title + hook
2. two-col — problem/context with diagram
3. chart — key data with real visualization
4. three-col — 3 core concepts/solutions
5. two-col — deep dive on most important aspect
6. chart — supporting data, different visualization type
7. three-col — 3 more insights or use cases
8. quote — powerful industry quote
9. timeline — process, roadmap, or evolution
10. hero — closing with CTA or key takeaway

RULES:
- Return ONLY the JSON object — no markdown fences, no explanation
- All IDs must be unique 8-char alphanumeric strings
- SVG colors MUST use var(--c-*) variables, never hardcoded hex
- Never use placeholder text like "lorem ipsum" or "example text"
- Content must be specific to the topic, not generic business speak`

function buildPrompt(topic: string, opts: GenerateOptions): string {
  const count = opts.slideCount ?? 10
  const tone = opts.tone ?? 'professional'
  const lang = opts.language ?? 'Russian'
  return `Create a ${tone} presentation about: "${topic}"
Number of slides: ${count}
Language for all text content: ${lang}
Make headlines specific, bold, and punchy — not generic.
SVG illustrations must be relevant and visually impressive.
Return only valid JSON.`
}

async function callOpenRouter(messages: { role: string; content: string }[]): Promise<string> {
  const res = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://boostslide.app',
      'X-Title': 'BoostSlide',
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: 12000,
      temperature: 0.7,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenRouter error ${res.status}: ${err}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? ''
}

export async function generatePresentation(
  topic: string,
  options: GenerateOptions = {}
): Promise<Presentation> {
  const userPrompt = buildPrompt(topic, options)

  const attempt = async (extra?: string): Promise<Presentation> => {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: userPrompt + (extra ? `\n\nIMPORTANT: ${extra}` : ''),
      },
    ]

    const raw = await callOpenRouter(messages)

    // Strip markdown fences if model wrapped the JSON
    let cleaned = raw.trim()
    if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')
    }

    const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON found in response')

    const parsed = JSON.parse(jsonMatch[0])
    parsed.id = parsed.id ?? generateId()
    parsed.createdAt = parsed.createdAt ?? new Date().toISOString()
    parsed.updatedAt = parsed.updatedAt ?? new Date().toISOString()
    parsed.themeId = parsed.themeId ?? 'midnight'
    parsed.topic = topic

    // Normalize slide IDs to strings
    if (Array.isArray(parsed.slides)) {
      parsed.slides = parsed.slides.map((s: Record<string, unknown>, i: number) => ({
        ...s,
        id: String(s.id ?? generateId()),
        order: typeof s.order === 'number' ? s.order : i,
        content: Array.isArray(s.content) ? s.content : [],
      }))
    }

    const result = PresentationSchema.safeParse(parsed)
    if (!result.success) {
      throw new Error(`Validation: ${JSON.stringify(result.error.issues.slice(0, 3))}`)
    }

    return result.data as Presentation
  }

  try {
    return await attempt()
  } catch {
    return await attempt(
      'Previous response had format issues. Return ONLY a raw JSON object. No markdown. No code fences. Follow the schema exactly.'
    )
  }
}
