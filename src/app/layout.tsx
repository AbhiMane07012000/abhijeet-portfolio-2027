
import type { Metadata, Viewport } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";

import { HomeDock } from "@/components/HomeDock";
import { Navbar } from "@/components/Navbar";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhijeet-portfolio-2027.vercel.app"),

  title: {
    default: "Abhijeet Mane | Full Stack Developer",
    template: "%s | Abhijeet Mane",
  },

  description:
    "Abhijeet Mane is a Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js, TypeScript, PostgreSQL and modern web technologies. Explore projects, technical skills, experience and software development work.",

  applicationName: "Abhijeet Mane Portfolio",

  keywords: [
    "Abhijeet Mane",
    "Abhijeet Mane Portfolio",
    "Abhijeet Mane Developer",
    "Abhijeet Mane Software Developer",

    "Full Stack Developer",
    "Software Developer",
    "Software Engineer",
    "Web Developer",
    "Full Stack Web Developer",
    "JavaScript Developer",
    "Frontend Developer",
    "Backend Developer",

    "React Developer",
    "React.js Developer",
    "Next.js Developer",
    "Next.js Portfolio",
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "Shadcn UI",
    "HTML CSS",

    "Node.js Developer",
    "Express.js Developer",
    "Node.js",
    "Express.js",
    "REST API Development",
    "Backend Development",
    "JWT Authentication",

    "PostgreSQL",
    "Prisma ORM",
    "MongoDB",
    "Database Design",
    "SQL Developer",

    "MERN Stack Developer",
    "MERN Stack",
    "Full Stack JavaScript Developer",
    "API Integration",
    "Responsive Web Development",
    "Web Application Development",

    "Git",
    "GitHub",
    "Vercel",
    "React Query",
    "TanStack Query",
    "Razorpay Integration",
    "AWS S3",

    "TaskFlow Pro",
    "Task Management System",
    "Note Keeper",
    "Portfolio Website",
    "Next.js Projects",
    "Full Stack Projects",

    "React Developer Portfolio",
    "Node.js Developer Portfolio",
    "Full Stack Developer Portfolio",
    "Software Developer Portfolio India",
  ],

  authors: [
    {
      name: "Abhijeet Mane",
      url: "https://abhijeet-portfolio-2027.vercel.app",
    },
  ],

  creator: "Abhijeet Mane",
  publisher: "Abhijeet Mane",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "Iiqhz8xRV6A80AdIX4A2JSBcqNpfGYDi0DOT9oGri4g",
  },
  
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://abhijeet-portfolio-2027.vercel.app",
    siteName: "Abhijeet Mane Portfolio",
    title: "Abhijeet Mane | Full Stack Developer",
    description:
      "Explore the portfolio of Abhijeet Mane, a Full Stack Developer building modern web applications using React.js, Next.js, Node.js and PostgreSQL.",
  },

  // TWITTER / X
  twitter: {
    card: "summary_large_image",
    title: "Abhijeet Mane | Full Stack Developer",
    description:
      "Explore my projects, technical skills and experience in Full Stack Development.",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2C001E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${ubuntu.variable} antialiased`}
        style={{
          backgroundImage: "url('/wallpaper.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}>
        <Navbar />
        {children}
        <HomeDock />
      </body>
    </html>
  );
}
