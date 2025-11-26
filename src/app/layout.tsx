import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"]
})

export const metadata: Metadata = {
  title: 'Leo Anggoro - Fullstack Developer',
  description: 'Portfolio of Leo Anggoro, Fullstack Developer based in Bandung',
  icons: {
    icon: "/icons/favicon.ico",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`bg-custom-gradient ${poppins.className}`}>{children}</body>
    </html>
  )
}