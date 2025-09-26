import type React from "react"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata = {
  title: "QUEENCY - Se khít thanh xuân, giữ lửa yêu thương",
  description:
    "Giải pháp chăm sóc toàn diện 4-trong-1 cho vùng kín với công nghệ Nano Bạc và tinh hoa thảo dược. Kháng khuẩn sâu, se khít hồng hào, dưỡng ẩm êm dịu.",
  openGraph: {
    title: "QUEENCY - Se khít thanh xuân, giữ lửa yêu thương",
    description: "Giải pháp chăm sóc toàn diện 4-trong-1 cho vùng kín với công nghệ Nano Bạc và tinh hoa thảo dược.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground">{children}</body>
    </html>
  )
}
