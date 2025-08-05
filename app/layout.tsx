import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChatSupport } from "@/components/chat-support"
import { ChatNotification } from "@/components/chat-notification"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Williams Repair - Auto, Boat, Boiler & Small Engine Service in Central Florida (Haines City to Orlando & Tampa Bay)",
  description:
    "Professional auto, boat, boiler, and small engine repair services in Central Florida from Haines City and Davenport up to Orlando and Tampa Bay. Mobile service available with $50 travel charge. Expert technicians, quality workmanship.",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
        <ChatSupport />
        <ChatNotification />
      </body>
    </html>
  )
}
