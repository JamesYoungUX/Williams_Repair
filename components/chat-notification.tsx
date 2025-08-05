"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, MessageCircle } from "lucide-react"

export function ChatNotification() {
  const [isVisible, setIsVisible] = useState(false)

  // Temporarily disabled timers to prevent constant compilation
  // useEffect(() => {
  //   // Show notification after 10 seconds
  //   const timer = setTimeout(() => {
  //     setIsVisible(true)
  //   }, 10000)
  //   return () => clearTimeout(timer)
  // }, [])

  // useEffect(() => {
  //   // Auto hide after 8 seconds
  //   if (isVisible) {
  //     const hideTimer = setTimeout(() => {
  //       setIsVisible(false)
  //     }, 8000)
  //     return () => clearTimeout(hideTimer)
  //   }
  // }, [isVisible])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-24 right-6 z-40 max-w-sm animate-in slide-in-from-right duration-500">
      <Card className="shadow-lg border-l-4 border-l-blue-600">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">Need Help?</h4>
              <p className="text-sm text-gray-600 mb-3">
                Hi! 👋 I'm here to help you with course information, fees, and admissions. Ask me anything!
              </p>
              <div className="flex gap-2">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs">
                  Start Chat
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setIsVisible(false)} className="text-xs">
                  Maybe Later
                </Button>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
