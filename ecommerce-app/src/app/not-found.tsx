export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="text-center max-w-md mx-auto">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="text-8xl font-bold text-blue-500/20 mb-4">404</div>
          <div className="text-6xl mb-4">🔍</div>
        </div>

        {/* Content */}
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a 
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            🏠 Go Home
          </a>
          <a 
            href="/products/premium-wireless-headphones"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            🛍️ Browse Products
          </a>
        </div>

        {/* Popular pages */}
        <div className="mt-12 pt-8 border-t">
          <h3 className="font-semibold mb-4">Popular Pages</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <a href="/about" className="text-blue-600 hover:underline">
              About Us
            </a>
            <a href="/cart" className="text-blue-600 hover:underline">
              Shopping Cart
            </a>
            <a href="/dashboard" className="text-blue-600 hover:underline">
              Dashboard
            </a>
            <a href="/api/products" className="text-blue-600 hover:underline">
              API Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  )
} 