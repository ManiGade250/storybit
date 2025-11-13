import './globals.css'
import React from 'react'
import Header from '../components/Header'

export const metadata = {
  title: 'Streaming Dashboard',
  description: 'Simplified streaming dashboard clone'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  )
}
