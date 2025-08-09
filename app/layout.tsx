import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import Header from "../header"
import Footer from "../footer"
import { ThemeProvider } from "../theme-provider"
import { Toaster } from "@/components/ui/toaster"
import ChatbotButton from "../components/chatbot-button"
import PhoneIntegration from "../phone-integration"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SparkleClean - Professional Cleaning Services in Texas",
  description: "Professional residential and commercial cleaning services in Houston, Dallas, Austin, and San Antonio. Licensed, bonded, and insured.",
  keywords: "cleaning services, house cleaning, commercial cleaning, Texas, Houston, Dallas, Austin, San Antonio",
  openGraph: {
    title: "SparkleClean - Professional Cleaning Services",
    description: "Professional residential and commercial cleaning services in Texas",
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
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
          <ChatbotButton />
          <PhoneIntegration />
        </ThemeProvider>
      </body>
    </html>
  )
}
