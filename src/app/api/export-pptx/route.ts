import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const RequestSchema = z.object({
  title: z.string(),
  slides: z.array(
    z.object({
      imageData: z.string(), // base64 jpeg
      speakerNotes: z.string().optional(),
    })
  ),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = RequestSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
    }

    const { title, slides } = parsed.data

    // pptxgenjs is server-only — loaded here, not in browser bundle
    const PptxGenJs = (await import('pptxgenjs')).default
    const pptx = new PptxGenJs()
    pptx.layout = 'LAYOUT_WIDE'

    for (const slide of slides) {
      const pptSlide = pptx.addSlide()
      pptSlide.addImage({ data: slide.imageData, x: 0, y: 0, w: '100%', h: '100%' })
      if (slide.speakerNotes) {
        pptSlide.addNotes(slide.speakerNotes)
      }
    }

    const pptxBuffer = (await pptx.write({ outputType: 'arraybuffer' })) as ArrayBuffer

    const filename = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 60)

    return new NextResponse(pptxBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': `attachment; filename="${filename}.pptx"`,
      },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
