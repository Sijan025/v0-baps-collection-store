import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { getSettings, getStoreName } from "@/lib/data"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  const storeName = getStoreName(settings)
  const heroTitle = settings.hero_title || "Elevated Essentials"

  return {
    title: {
      default: `${storeName} | ${heroTitle} for the Modern Wardrobe`,
      template: `%s | ${storeName}`,
    },
    description:
      settings.store_tagline ||
      "Curated menswear designed for distinction. Shop suits, shirts, denim, and knitwear.",
  }
}

export const viewport: Viewport = {
  themeColor: "#121212",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
