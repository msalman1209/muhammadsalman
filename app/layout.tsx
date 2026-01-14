import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Muhammad Salman - Full Stack Developer',
  description: 'Full Stack Developer specializing in Web2 and Web3 applications. Building efficient, scalable, and intuitive solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
