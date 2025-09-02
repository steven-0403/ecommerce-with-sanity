"use client"

import React from "react"

interface ToastProviderProps {
  children?: React.ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <>
      {children}
      <div id="toast-container" className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {/* Toast notifications will be rendered here */}
      </div>
    </>
  )
} 