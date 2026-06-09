import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Luxe Lens - Premium Photography Portfolio | Wedding, Fashion & Commercial",
  description:
    "Discover premium photography services specializing in weddings, fashion, portraits, and commercial photography. Award-winning photographer capturing timeless moments with artistic excellence.",
  generator: "v0.app",
  keywords: [
    "photography",
    "wedding photography",
    "fashion photography",
    "professional photographer",
    "portrait photography",
    "commercial photography",
    "photography portfolio",
  ],
  authors: [{ name: "Luxe Lens Photography" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luxelens.com",
    title: "Luxe Lens - Premium Photography Portfolio",
    description:
      "Award-winning photography services specializing in weddings, fashion, and commercial photography.",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0d0d0d",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
