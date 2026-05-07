import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Atrani Reserve — Private Intelligence for Luxury Hospitality',
  description:
    'Atrani Reserve is the private intelligence and revenue optimization platform for boutique hotels and luxury villa operators who compete on insight, not guesswork.',
  keywords: ['luxury hotel intelligence', 'revenue optimization', 'boutique hotel', 'hospitality analytics'],
  openGraph: {
    title: 'Atrani Reserve',
    description: 'Private intelligence for luxury hospitality.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=Jost:wght@200;300;400;500&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
