import type { Metadata } from 'next'
import Providers from '@/components/Providers'
import './globals.css'

const BASE_URL = 'https://qazero.io'
const TITLE = 'QA Zero — AI power users that find bugs before yours do'
const DESCRIPTION =
  'Deploy a swarm of AI users with real personas that explore your React Native and Flutter app 24/7. No test code. Real bugs. Filed automatically.'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'AI QA testing',
    'mobile app testing',
    'React Native testing',
    'Flutter testing',
    'AI power user simulation',
    'swarm testing',
    'automated mobile QA',
    'no-code testing',
    'CI/CD mobile testing',
    'bug detection AI',
    'exploratory testing AI',
    'mobile regression testing',
  ],
  authors: [{ name: 'QA Zero', url: BASE_URL }],
  creator: 'QA Zero',
  category: 'technology',
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: 'QA Zero',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@qazero',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans font-normal bg-bg text-textPrimary antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
