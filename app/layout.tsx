import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WP Plugin Builder — Code Editor',
  description: 'HTML/CSS/JS se WordPress + Elementor plugin banao',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body className="noise-bg">{children}</body>
    </html>
  )
}
