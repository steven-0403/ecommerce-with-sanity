import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"
import { AuthActions } from "@/components/layout/auth-actions"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Modern Ecommerce Pro - Senior Developer Showcase",
    template: "%s | Modern Ecommerce Pro"
  },
  description: "A comprehensive ecommerce platform showcasing cutting-edge web technologies, beautiful UI design, and senior-level architecture patterns. Built with Next.js 14, TypeScript, Tailwind CSS, and modern development practices.",
  keywords: [
    "Next.js",
    "React", 
    "TypeScript",
    "Tailwind CSS",
    "Ecommerce",
    "Modern Web Development",
    "Senior Developer",
    "Full Stack",
    "Glass Morphism",
    "Framer Motion"
  ],
  authors: [{ name: "Modern Ecommerce Team" }],
  creator: "Senior Developer Showcase",
  publisher: "Modern Ecommerce Pro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://modern-ecommerce-pro.vercel.app"),
  openGraph: {
    title: "Modern Ecommerce Pro - Senior Developer Showcase",
    description: "Experience the future of ecommerce with our cutting-edge platform featuring AI-powered recommendations, beautiful UI, and modern architecture.",
    url: "https://modern-ecommerce-pro.vercel.app",
    siteName: "Modern Ecommerce Pro",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Modern Ecommerce Pro - Beautiful UI & Advanced Features",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Ecommerce Pro - Senior Developer Showcase",
    description: "Discover premium products with our modern ecommerce platform featuring beautiful glass morphism UI and seamless experience.",
    images: ["/twitter-image.jpg"],
    creator: "@modernecommercepro",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "ecommerce",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="white" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="black" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          {/* Simple Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-lg">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">MP</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    ModernShop Pro
                  </span>
                </div>
                
                <div className="hidden md:flex items-center space-x-6">
                  <a href="/" className="text-sm hover:text-blue-600 transition-colors">Home</a>
                  <a href="/products" className="text-sm hover:text-blue-600 transition-colors">Products</a>
                  <a href="/about" className="text-sm hover:text-blue-600 transition-colors">About</a>
                  <a href="/dashboard" className="text-sm hover:text-blue-600 transition-colors">Dashboard</a>
                  <a href="/cart" className="text-sm hover:text-blue-600 transition-colors">Cart</a>
                </div>
                
                <AuthActions />
              </div>
            </div>
          </nav>
          
          <main className="flex-1 pt-16">
            {children}
          </main>
          
          <footer className="border-t bg-gradient-to-r from-slate-50 to-blue-50">
            <div className="container mx-auto px-4 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">Modern Ecommerce Pro</h3>
                  <p className="text-sm text-gray-600">
                    A comprehensive showcase of modern web technologies, beautiful design, and senior-level development practices.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Frontend Excellence</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Next.js 14 App Router</li>
                    <li>• React Server Components</li>
                    <li>• TypeScript Strict Mode</li>
                    <li>• Tailwind CSS + Glass Morphism</li>
                    <li>• Framer Motion Animations</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Modern Features</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Beautiful Glass UI</li>
                    <li>• Advanced Animations</li>
                    <li>• Responsive Design</li>
                    <li>• Performance Optimized</li>
                    <li>• SEO Ready</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Architecture</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• SSG + ISR + SSR + CSR</li>
                    <li>• Edge Runtime APIs</li>
                    <li>• Modern Components</li>
                    <li>• Production Ready</li>
                    <li>• Senior Level Code</li>
                  </ul>
                </div>
              </div>
              
              <div className="border-t border-gray-200 mt-8 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <p className="text-sm text-gray-600">
                    © 2024 Modern Ecommerce Pro. Showcasing cutting-edge web development.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Built with ❤️ using modern tech stack</span>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
        
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
} 