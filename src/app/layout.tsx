import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BoostSlide — AI Presentation Generator',
  description: 'Create stunning presentations in seconds with AI. Powered by Claude.',
  openGraph: {
    title: 'BoostSlide',
    description: 'AI-powered presentation generator',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  )
}
