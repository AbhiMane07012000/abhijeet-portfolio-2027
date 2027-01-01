
import type { Metadata, Viewport } from "next"
import { Ubuntu } from "next/font/google"

import "./globals.css"
import { HomeDock } from "@/components/HomeDock"
import { Navbar } from "@/components/Navbar"

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "Abhijeet Mane | Full Stack Developer",
    template: "%s | Abhijeet Mane",
  },

  description:
    "Explore the portfolio of Abhijeet Mane, a Full Stack Developer specializing in React.js, Next.js, Node.js, and modern web technologies. Discover projects, skills, experience, and contact information.",

  applicationName: "Abhijeet Mane Portfolio",

  keywords: [
    "Abhijeet Mane",
    "Abhijeet Mane Portfolio",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "JavaScript Developer",
    "TypeScript",
    "Web Developer Portfolio",
    "Software Engineer",
    "TaskFlow Pro",
  ],

  authors: [{ name: "Abhijeet Mane" }],
  creator: "Abhijeet Mane",
  publisher: "Abhijeet Mane",

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Abhijeet Mane | Full Stack Developer",
    description:
      "Personal portfolio showcasing my projects, technical skills, and experience as a Full Stack Developer.",
    siteName: "Abhijeet Mane Portfolio",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16" },
      { url: "/favicon-32x32.png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2C001E",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={ubuntu.variable}>
      <body
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed antialiased"
        style={{
          backgroundImage: "url('/wallpaper.jpg')",
        }}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>

        <HomeDock />
      </body>
    </html>
  )
}
