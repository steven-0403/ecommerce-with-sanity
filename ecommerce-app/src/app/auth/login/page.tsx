import LoginForm from "./LoginForm"

export const metadata = {
  title: "Sign In",
}

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-white p-8 rounded-md border shadow-sm">
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        <p className="text-sm text-gray-600 mb-6">Sign in to your account.</p>
        <LoginForm />
      </div>
    </div>
  )
}