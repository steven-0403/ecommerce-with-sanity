// Global type definitions for Modern Ecommerce

declare global {
  // Google Analytics
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js',
      targetId: string | Date,
      config?: {
        [key: string]: any
      }
    ) => void
    dataLayer: any[]
  }

  // Service Worker types
  interface ServiceWorkerGlobalScope {
    skipWaiting(): Promise<void>
  }

  // PWA Install prompt
  interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[]
    readonly userChoice: Promise<{
      outcome: 'accepted' | 'dismissed'
      platform: string
    }>
    prompt(): Promise<void>
  }

  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent
  }
}

// Product types
export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compareAtPrice?: number
  category: string
  brand: string
  images: string[]
  variants?: ProductVariant[]
  inStock: boolean
  stockQuantity: number
  rating: number
  reviewCount: number
  features: string[]
  specifications?: Record<string, string>
  tags: string[]
  createdAt: string
  updatedAt: string
  seoTitle?: string
  seoDescription?: string
}

export interface ProductVariant {
  id: string
  name: string
  value: string
  type: 'color' | 'size' | 'material'
  price?: number
  image?: string
  inStock: boolean
}

// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'customer' | 'admin'
  preferences: UserPreferences
  addresses: Address[]
  createdAt: string
  lastLoginAt: string
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  currency: string
  language: string
  notifications: {
    email: boolean
    push: boolean
    sms: boolean
  }
}

export interface Address {
  id: string
  type: 'billing' | 'shipping'
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

// Order types
export interface Order {
  id: string
  userId: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  currency: string
  paymentMethod: PaymentMethod
  shippingAddress: Address
  billingAddress: Address
  trackingNumber?: string
  createdAt: string
  updatedAt: string
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export interface OrderItem {
  id: string
  productId: string
  variantId?: string
  name: string
  image: string
  price: number
  quantity: number
  total: number
}

// Payment types
export interface PaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay' | 'crypto'
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}

// Cart types
export interface CartItem {
  id: string
  productId: string
  variantId?: string
  name: string
  image: string
  price: number
  quantity: number
  maxQuantity: number
  size?: string
  color?: string
}

// Review types
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  images?: string[]
  verified: boolean
  helpful: number
  createdAt: string
}

// Search types
export interface SearchResult {
  products: Product[]
  totalResults: number
  searchTime: number
  suggestions: string[]
  filters: SearchFilters
}

export interface SearchFilters {
  categories: string[]
  brands: string[]
  priceRange: {
    min: number
    max: number
  }
  ratings: number[]
  availability: boolean[]
}

// CMS types (for headless CMS integration)
export interface CMSContent {
  id: string
  type: 'page' | 'blog' | 'banner' | 'announcement'
  title: string
  slug: string
  content: any // Rich text content
  image?: string
  published: boolean
  publishedAt?: string
  seo: {
    title: string
    description: string
    keywords: string[]
  }
}

// Analytics types
export interface AnalyticsEvent {
  action: string
  category: string
  label?: string
  value?: number
  userId?: string
  sessionId: string
  timestamp: number
  metadata?: Record<string, any>
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface NewsletterForm {
  email: string
  preferences?: string[]
}

// Utility types
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] }
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>

// Error types
export interface AppError extends Error {
  code?: string
  statusCode?: number
  context?: Record<string, any>
}

declare module '@sanity/client' {
  const value: any
  export default value
  export const createClient: any
}

declare module '@sanity/image-url' {
  const value: any
  export default value
}

declare module 'next-sanity' {
  export const groq: (literals: TemplateStringsArray, ...placeholders: any[]) => string
}

export {} 