import type { Metadata } from 'next'
import { JetBrains_Mono, Orbitron, Inter } from 'next/font/google'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NEURO-SYNC // Sreeshanth - AI Digital Twin Portfolio',
  description: 'An autonomous AI-driven digital twin portfolio featuring 3D holographic visualization, RAG-powered conversations, and industrial brutalism design.',
  keywords: ['AI', 'Portfolio', 'Digital Twin', 'Next.js', 'Three.js', 'Machine Learning', 'Full Stack Developer'],
  authors: [{ name: 'Sreeshanth' }],
  openGraph: {
    title: 'NEURO-SYNC // Sreeshanth - AI Digital Twin Portfolio',
    description: 'An autonomous AI-driven digital twin portfolio',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${orbitron.variable} ${inter.variable}`}>
      <body className="bg-void text-white antialiased">
        {/* CRT Scanline Overlay */}
        <div className="crt-overlay" aria-hidden="true" />
        
        {/* Noise Texture Overlay */}
        <div 
          className="fixed inset-0 pointer-events-none z-[9998] opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
        
        {/* Grid Background */}
        <div 
          className="fixed inset-0 pointer-events-none z-0 bg-grid opacity-50"
          aria-hidden="true"
        />
        
        {/* Main Content */}
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  )
}
