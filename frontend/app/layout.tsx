import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SkinAI - AI-Powered Skin Cancer Detection",
  description:
    "Advanced AI-powered skin cancer detection platform. Upload images, get instant analysis, and receive professional guidance from our intelligent medical assistant.",
  keywords: "skin cancer, AI detection, dermatology, medical AI, skin health, early detection",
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
