"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
      
      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-6"
            >
              <Sparkles className="h-4 w-4" />
              Next.js 14 + Modern Tech Stack
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              The Future of{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Ecommerce
              </span>{" "}
              is Here
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl"
            >
              Experience shopping reimagined with AI-powered recommendations, AR try-on, 
              real-time inventory, and seamless checkout. Built with Next.js 14, featuring 
              SSG, ISR, SSR, and modern performance optimizations.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 flex flex-wrap gap-6 justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-slate-300">
                <Zap className="h-5 w-5 text-yellow-400" />
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Shield className="h-5 w-5 text-green-400" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Sparkles className="h-5 w-5 text-purple-400" />
                <span>AI Powered</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" className="group">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white/20 hover:bg-white/10">
                View Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Floating Cards Animation */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="absolute -top-4 -left-4 w-24 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-2xl"
              />
              
              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -1, 0]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="absolute -top-8 -right-8 w-20 h-28 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg shadow-2xl"
              />
              
              {/* Main Visual */}
              <div className="relative z-10 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-lg border border-white/20">
                <div className="text-center">
                  <div className="mx-auto w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-6">
                    <Sparkles className="h-16 w-16 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Modern Tech Stack
                  </h3>
                  <p className="text-slate-300 text-sm">
                    Next.js 14 • TypeScript • Tailwind • Framer Motion
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 