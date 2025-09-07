import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Exo_2, Inter, Rajdhani } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Chatbot from "@/components/chatbot"

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
})

const exo = Exo_2({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-exo",
  weight: ["300", "400", "500", "600"],
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
})

const rajdhani = Rajdhani({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "QiTech - The Future of Intelligence",
  description:
    "QiTech specializes in AI Agents, Software Development, Mobile/Desktop Apps, Websites, E-commerce solutions, Database Management, POS systems, Business Models, and Graphic Designing.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`font-sans antialiased ${orbitron.variable} ${exo.variable} ${inter.variable} ${rajdhani.variable}`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Chatbot />
        <Analytics />
      </body>
    </html>
  )
}
