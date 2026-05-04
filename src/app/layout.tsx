import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://darkclouds.us'),
  title: {
    default: 'Dark Clouds | Coming Soon',
    template: '%s | Dark Clouds',
  },
  description: 'This site is reserved while the concept and content plan are finalized.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://darkclouds.us/',
    siteName: 'Dark Clouds',
    title: 'Dark Clouds | Coming Soon',
    description: 'This site is reserved while the concept and content plan are finalized.',
  },
  twitter: {
    card: 'summary',
    title: 'Dark Clouds | Coming Soon',
    description: 'This site is reserved while the concept and content plan are finalized.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
