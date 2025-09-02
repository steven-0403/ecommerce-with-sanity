"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Cpu, 
  Smartphone, 
  Brain, 
  Globe, 
  Shield, 
  Layers, 
  Database,
  ArrowRight,
  Sparkles,
  Rocket,
  Heart,
  Users,
  Target,
  Award
} from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const technologies = [
  { name: "Next.js 14", icon: Rocket, color: "text-blue-500", description: "App Router & Server Components" },
  { name: "React 19", icon: Zap, color: "text-cyan-500", description: "Latest React features" },
  { name: "TypeScript", icon: Shield, color: "text-blue-600", description: "Type-safe development" },
  { name: "Tailwind CSS", icon: Sparkles, color: "text-purple-500", description: "Utility-first styling" },
  { name: "Framer Motion", icon: Layers, color: "text-green-500", description: "Smooth animations" },
  { name: "AI Integration", icon: Brain, color: "text-orange-500", description: "Smart recommendations" }
]

const features = [
  { title: "SSG", description: "Static Site Generation for maximum performance", color: "from-blue-500 to-cyan-500" },
  { title: "ISR", description: "Incremental Static Regeneration for dynamic content", color: "from-green-500 to-emerald-500" },
  { title: "SSR", description: "Server-Side Rendering for personalized experiences", color: "from-orange-500 to-red-500" },
  { title: "PWA", description: "Progressive Web App capabilities", color: "from-purple-500 to-pink-500" }
]

const stats = [
  { value: "99.9%", label: "Uptime", icon: Target },
  { value: "50ms", label: "Load Time", icon: Zap },
  { value: "100K+", label: "Users", icon: Users },
  { value: "4.9/5", label: "Rating", icon: Award }
]

export function AboutPageContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-3xl" />
        <div className="relative container mx-auto px-4 py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <Badge variant="gradient" className="mb-4 px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                About ModernShop Pro
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 dark:from-white dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent"
            >
              Pioneering the Future
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed"
            >
              We're revolutionizing online shopping with cutting-edge technology, 
              innovative user experiences, and a passion for excellence.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Our Mission
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="mr-2 h-5 w-5 text-red-500" />
                Join Our Journey
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="text-center hover:scale-105 transition-transform duration-300">
                    <CardContent className="pt-6">
                      <IconComponent className="h-8 w-8 mx-auto mb-3 text-primary" />
                      <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Our Technology Stack
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Built with the latest and greatest technologies for optimal performance and developer experience
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="group hover:scale-105 transition-all duration-300 hover:shadow-xl">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/50 dark:to-purple-900/50">
                          <IconComponent className={`h-6 w-6 ${tech.color}`} />
                        </div>
                        <CardTitle className="text-lg">{tech.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{tech.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Rendering Strategies */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Rendering Strategies
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Optimized rendering approaches for different use cases and maximum performance
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                  <CardHeader>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Our Mission
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed"
            >
              To create exceptional digital shopping experiences that delight customers, 
              empower businesses, and push the boundaries of what's possible in e-commerce.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Button size="lg" variant="glass" className="text-white border-white/30">
                <Rocket className="mr-2 h-5 w-5" />
                Start Your Journey
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center"
          >
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-8">
                <motion.div variants={itemVariants} className="mb-6">
                  <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Ready to Experience the Future?</h3>
                  <p className="text-muted-foreground">
                    Explore our cutting-edge platform and see what modern e-commerce can achieve.
                  </p>
                </motion.div>
                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group">
                    Explore Products
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 