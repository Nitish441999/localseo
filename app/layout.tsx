import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'NexusAI - AI-Powered Solutions for Modern Business',
  description: 'Transform your workflow with cutting-edge AI technology. Automate tasks, generate content, and unlock new possibilities with NexusAI.',
  keywords: ['AI', 'Machine Learning', 'SaaS', 'Automation', 'Business Intelligence'],
  authors: [{ name: 'NexusAI' }],
  openGraph: {
    title: 'NexusAI - AI-Powered Solutions for Modern Business',
    description: 'Transform your workflow with cutting-edge AI technology.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#6e4ef2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
