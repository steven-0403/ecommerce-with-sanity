import { Metadata } from "next"
import { AboutPageContent } from "./about-content"

// SSG: Static Site Generation - Perfect for marketing pages
export const metadata: Metadata = {
  title: "About Us - Our Story & Mission",
  description: "Learn about our journey to revolutionize ecommerce with modern technology and exceptional user experience.",
}

export default function AboutPage() {
  return <AboutPageContent />
} 