import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './styles.css'

const title = 'REVIVE — Train hard. Recover smarter.'
const description =
  'Understand your recovery, build better habits and make every training session count.'

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description },
  robots: { follow: false, index: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
