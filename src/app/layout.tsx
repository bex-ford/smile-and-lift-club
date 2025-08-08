import { type Metadata } from 'next'
import { Inter, Lexend } from 'next/font/google'
import clsx from 'clsx'
import CookieBanner from '@/components/CookieBanner'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s',
    default: 'Smile & Lift Club',
  },
  description:
"",
  icons: {
    icon: '/dumbell.png',
  },
  openGraph: {
    images: [
      {
        url: 'https://bexford.co.uk/bex-ford-logo.png',
        width: 1200,
        height: 630,
        alt: 'Bex Ford Logo',
      },
    ],
  },
}
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const lexend = Lexend({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lexend',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={clsx(
        'h-full scroll-smooth bg-white antialiased',
        inter.variable,
        lexend.variable,
      )}
    >
      <body className="flex h-full flex-col">
        <CookieBanner />
        {children}
      </body>
    </html>
  )
}
