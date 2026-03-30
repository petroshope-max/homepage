import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

/** 프로덕션 URL (Vercel 배포 시 자동). 커스텀 도메인은 Vercel에 NEXT_PUBLIC_SITE_URL 로 설정. */
function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) {
    try {
      return new URL(explicit)
    } catch {
      /* fall through */
    }
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`)
  }
  return new URL('http://localhost:3000')
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: 'Taedo Books - Quality Publishing',
  description: 'Taedo Books is a modern publishing house dedicated to bringing exceptional stories to readers worldwide.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: 'Taedo Books',
    title: 'Taedo Books',
    description:
      'Taedo Books는 우수한 작품을 발굴하고 독자에게 의미 있는 이야기를 전하는 출판사입니다.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <body className={`${geistSans.className} antialiased overflow-x-clip`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
