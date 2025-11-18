import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import WhatsAppButton from '@/components/WhatsAppButton'
import Footer from '@/components/Footer'


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Alpha Physio',
  description: 'Fisioterapia profesional en Guadalajara',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer /> {/* ✅ Aparece en todas las páginas */}
        <WhatsAppButton />
      </body>
    </html>
  )
}


