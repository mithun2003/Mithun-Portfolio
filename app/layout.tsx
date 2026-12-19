import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CursorFollower } from '@/components/cursor-follower'
import { FloatingParticles } from '@/components/floating-particles'
import { personalInfo } from '@/lib/data'
import './globals.css'

const siteTitle = 'Mithun Thomas | Full Stack Developer'
const siteDescription = 'Portfolio of Mithun Thomas, a full stack developer based in Kerala, India, building web applications and AI-integrated solutions.'

const geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist-sans'
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: '--font-geist-mono'
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://mithunthomas.vercel.app'),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'FastAPI',
    'Python Developer',
    'AI Developer',
    'Web Development',
    'Software Engineering',
    'Mithun Thomas',
    'India',
    'Kerala',
    'Remote Developer'
  ],
  authors: [{ name: 'Mithun Thomas', url: 'https://mithunthomas.vercel.app' }],
  creator: 'Mithun Thomas',
  publisher: 'Mithun Thomas',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    url: 'https://mithunthomas.vercel.app',
    siteName: 'Mithun Thomas',
    images: [
      {
        url: 'https://mithunthomas.vercel.app/mithun_hero.webp',
        alt: 'Mithun Thomas - Full Stack Developer',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['https://mithunthomas.vercel.app/mithun_hero.webp'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/icon.png',
  },
  manifest: '/manifest.json',
  verification: {
    google: 'googled1a6ace907b7a17c',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background overflow-x-hidden selection:bg-accent/30 selection:text-foreground" suppressHydrationWarning>
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': 'https://mithunthomas.vercel.app/#person',
              name: personalInfo.name,
              url: 'https://mithunthomas.vercel.app',
              image: 'https://mithunthomas.vercel.app/mithun_hero.webp',
              description: personalInfo.bio,
              jobTitle: personalInfo.role,
              homeLocation: {
                '@type': 'Place',
                name: 'Kerala, India',
              },
              sameAs: [
                personalInfo.github,
                personalInfo.linkedin,
                personalInfo.instagram,
                personalInfo.medium,
              ],
              email: personalInfo.email,
              telephone: personalInfo.phone,
            }),
          }}
        />
        {/* Website structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': 'https://mithunthomas.vercel.app/#website',
              name: siteTitle,
              url: 'https://mithunthomas.vercel.app',
              description: siteDescription,
              author: { '@id': 'https://mithunthomas.vercel.app/#person' },
            }),
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground overflow-x-hidden w-full relative`}>
        <FloatingParticles />
        <CursorFollower />
        <div className="relative z-10 w-full">
          {children}
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
