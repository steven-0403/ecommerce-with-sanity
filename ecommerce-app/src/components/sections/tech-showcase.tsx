"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Cpu, 
  Zap, 
  Shield, 
  Smartphone, 
  Eye, 
  Brain,
  Globe,
  Layers,
  Database,
  Cloud,
  ArrowRight
} from "lucide-react"

const technologies = [
  {
    icon: Zap,
    title: "SSG + ISR + SSR",
    description: "Hybrid rendering for optimal performance",
    color: "text-yellow-500",
    features: ["Static Generation", "Incremental Regeneration", "Server Rendering"]
  },
  {
    icon: Brain,
    title: "AI-Powered Features",
    description: "Smart recommendations and search",
    color: "text-purple-500",
    features: ["Product Recommendations", "Visual Search", "Smart Chatbot"]
  },
  {
    icon: Smartphone,
    title: "Progressive Web App",
    description: "App-like experience on all devices",
    color: "text-blue-500",
    features: ["Offline Support", "Push Notifications", "Install Prompt"]
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "Enterprise-grade protection",
    color: "text-green-500",
    features: ["WebAuthn", "CSP Headers", "Fraud Detection"]
  },
  {
    icon: Eye,
    title: "AR/VR Integration",
    description: "Try before you buy experience",
    color: "text-pink-500",
    features: ["AR Try-On", "3D Product View", "Virtual Showroom"]
  },
  {
    icon: Globe,
    title: "Global Commerce",
    description: "Multi-region, multi-currency",
    color: "text-cyan-500",
    features: ["i18n Support", "Currency Exchange", "Regional Compliance"]
  },
  {
    icon: Layers,
    title: "Micro-Frontends",
    description: "Scalable component architecture",
    color: "text-orange-500",
    features: ["Component Library", "Design System", "Storybook"]
  },
  {
    icon: Database,
    title: "Real-Time Data",
    description: "Live inventory and notifications",
    color: "text-indigo-500",
    features: ["WebSockets", "Server-Sent Events", "Live Updates"]
  },
  {
    icon: Cloud,
    title: "Edge Computing",
    description: "Global performance optimization",
    color: "text-teal-500",
    features: ["Edge Functions", "CDN Optimization", "Geo-Routing"]
  }
]

export function TechShowcase() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Modern Technologies & Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our ecommerce platform showcases the latest in web development, 
            from Next.js 14 features to AI integration and edge computing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-xl bg-white dark:bg-slate-800 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 dark:to-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                {/* Icon */}
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <tech.icon className={`h-6 w-6 ${tech.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {tech.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {tech.description}
                </p>

                {/* Features */}
                <ul className="space-y-1">
                  {tech.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to experience the future of ecommerce?
          </p>
          <Button size="lg" className="group">
            Explore All Features
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
} 