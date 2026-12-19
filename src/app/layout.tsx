import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display, Noto_Sans_Devanagari, Noto_Sans_Telugu } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Providers } from './providers'

// Suspense fallback for client components using useSearchParams
function SearchParamsFallback() {
  return null
}

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
})

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  display: 'swap',
  variable: '--font-noto-devanagari',
})

const notoTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  display: 'swap',
  variable: '--font-noto-telugu',
})

export const metadata: Metadata = {
  title: {
    default: 'Explore India - Discover Every Corner of India',
    template: '%s | Explore India',
  },
  description: 'Explore destinations, uncover hidden gems, and plan unforgettable journeys across India. Your comprehensive travel guide to temples, historical places, waterfalls, beaches, mountains, and more.',
  keywords: [
    'India tourism',
    'travel guide India',
    'Indian destinations',
    'temples in India',
    'historical places India',
    'waterfalls India',
    'beaches India',
    'mountains India',
    'wildlife sanctuaries India',
    'hidden gems India',
    'travel planner India',
  ],
  authors: [{ name: 'Explore India' }],
  creator: 'Explore India',
  publisher: 'Explore India',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://exploreindia.com',
    siteName: 'Explore India',
    title: 'Explore India - Discover Every Corner of India',
    description: 'Explore destinations, uncover hidden gems, and plan unforgettable journeys across India.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Explore India - Discover Every Corner of India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Explore India - Discover Every Corner of India',
    description: 'Explore destinations, uncover hidden gems, and plan unforgettable journeys across India.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#FF9933',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${notoDevanagari.variable} ${notoTelugu.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://tile.openstreetmap.org" />
      </head>
      <body className="font-body antialiased text-india-navy bg-white min-h-screen flex flex-col">
        <Providers>
          <Header user={null} />
          <main className="flex-1">
            <Suspense fallback={<SearchParamsFallback />}>{children}</Suspense>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}