import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'RIC Dashboard',
  description: 'Live status across ric-core (CTO), ric-app (CPO), CRO',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-AU" className={GeistSans.variable}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
