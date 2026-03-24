import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { generatePresentation } from '@/lib/openrouter'

const RequestSchema = z.object({
  topic: z.string().min(1).max(500),
  options: z
    .object({
      slideCount: z.number().min(1).max(30).optional(),
      tone: z.enum(['professional', 'casual', 'creative']).optional(),
      language: z.string().optional(),
    })
    .optional(),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON body' }, { status: 400 })
  }

  const parsed = RequestSchema.safeParse(body)
  if (!parsed.success) {
    console.error('[generate] Validation failed:', JSON.stringify(parsed.error.issues))
    return NextResponse.json(
      { success: false, error: `Validation: ${parsed.error.issues.map(i => i.message).join(', ')}` },
      { status: 400 }
    )
  }

  try {
    const { topic, options } = parsed.data
    const presentation = await generatePresentation(topic, options ?? {})
    return NextResponse.json({ success: true, data: presentation })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[generate] Error:', message)
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
