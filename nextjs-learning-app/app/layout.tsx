import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: { default: 'Next.js Learning Lab', template: '%s | Next.js Learning Lab' },
  description: 'One live demo per Next.js topic',
}

// The root layout replaces _app.tsx and _document.tsx and persists across navigations.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  )
}
