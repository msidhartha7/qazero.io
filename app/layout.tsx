import type { Metadata } from 'next'
import Providers from '@/components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'QA Zero — AI power users that find bugs before yours do',
  description: 'Deploy a swarm of AI users with real personas that explore your React Native and Flutter app 24/7. No test code. Real bugs.',
  openGraph: {
    title: 'QA Zero — AI power users that find bugs before yours do',
    description: 'Deploy a swarm of AI users with real personas that explore your React Native and Flutter app 24/7. No test code. Real bugs.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QA Zero — AI power users that find bugs before yours do',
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
