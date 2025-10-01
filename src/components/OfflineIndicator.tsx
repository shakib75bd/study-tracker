"use client"

import { useState, useEffect } from "react"

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine)

      const updateOnlineStatus = () => setIsOnline(navigator.onLine)

      window.addEventListener("online", updateOnlineStatus)
      window.addEventListener("offline", updateOnlineStatus)

      return () => {
        window.removeEventListener("online", updateOnlineStatus)
        window.removeEventListener("offline", updateOnlineStatus)
      }
    }
  }, [])

  if (isOnline) return null

  return (
    <div className="fixed top-0 left-0 right-0 bg-orange-500 text-white text-center py-2 z-50">
      <div className="flex items-center justify-center gap-2">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <span className="text-sm font-medium">
          You&apos;re offline - Your data is saved locally
        </span>
      </div>
    </div>
  )
}
