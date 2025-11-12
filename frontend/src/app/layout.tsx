import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/contexts/CartContext'
import { AdminProvider } from '@/contexts/AdminContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BS Boutique CI - Mode & Accessoires',
  description: 'Découvrez notre collection de vêtements et accessoires de mode. Livraison gratuite en Côte d\'Ivoire.',
  keywords: 'mode, vêtements, accessoires, boutique, Côte d\'Ivoire, Abidjan',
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
          <CartProvider>
            <Navbar />
            {children}
            <Footer />
          </CartProvider>
        </AdminProvider>
      </body>
    </html>
  )
} 