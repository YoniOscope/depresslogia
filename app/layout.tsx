import type { Metadata } from "next"
import { Geist_Mono, Orbitron } from "next/font/google"
import "./globals.css"

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "DEPRESSLOGIA – Dark Psytrance Stems | Buy Producer Stem Packs",
  description:
    "Official DEPRESSLOGIA stems store. Buy high-quality dark psytrance stem packs by Yoni Ohayon — synths, bass, percussion and FX stems. Royalty-free. Instant download.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">{children}</body>
    </html>
  )
}
