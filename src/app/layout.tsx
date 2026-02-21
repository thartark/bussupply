import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { BusinessProvider } from '@/contexts/BusinessContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Business Supply - Group Buying Platform',
  description: 'Connect with local businesses for bulk purchasing power',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <BusinessProvider>
          {children}
        </BusinessProvider>
      </body>
    </html>
  )
}
