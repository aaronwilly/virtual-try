import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Outfyt - AI-Powered Virtual Try-On Tool",
  description:
    "Try it before you touch it. Outfyt uses advanced AI and AR to help you see how clothes actually look and fit before purchasing.",
  keywords: "virtual try-on, AI fashion, AR clothing, outfit recommendations, digital wardrobe",
  authors: [{ name: "Outfyt Team" }],
  openGraph: {
    title: "Outfyt - AI-Powered Virtual Try-On Tool",
    description: "Make smarter fashion decisions with realistic virtual try-ons powered by AI",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
