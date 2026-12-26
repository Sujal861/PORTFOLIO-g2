import type React from "react"
import type { Metadata, Viewport } from "next"
import { Archivo, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-g2-sujal.vercel.app"),
  title: "Sujal Gupta - Robotics & AI Engineer",
  description:
    "Portfolio of Sujal Gupta, an innovative Robotics and AI engineering student specializing in autonomous systems, machine learning, and intelligent robotics.",
  keywords: "robotics, artificial intelligence, engineering, portfolio, automation, machine learning",
  authors: [{ name: "Sujal Gupta" }],
  creator: "Sujal Gupta",
  openGraph: {
    title: "Sujal Gupta - Robotics & AI Engineer",
    description:
      "Innovative Robotics and AI engineering student with expertise in autonomous systems and machine learning",
    url: "https://portfolio-g2-sujal.vercel.app",
    siteName: "Sujal Gupta Portfolio",
    images: [
      {
        url: "/images/sujal-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Sujal Gupta - Robotics & AI Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujal Gupta - Robotics & AI Engineer",
    description:
      "Innovative Robotics and AI engineering student with expertise in autonomous systems and machine learning",
    images: ["/images/sujal-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#12100d" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${plexMono.variable} bg-background`}
    >
      <body className="overflow-x-hidden bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
