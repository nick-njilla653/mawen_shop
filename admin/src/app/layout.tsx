import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AdminProvider } from '@/contexts/AdminContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Administration - BS Boutique CI',
  description: 'Panneau d\'administration de BS Boutique CI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <AdminProvider>
          {children}
        </AdminProvider>
      </body>
    </html>
  )
} 