"use client"

import { useState, useEffect } from "react"

interface ChatAnalytics {
  totalChats: number
  activeChats: number
  responseTime: string
  satisfaction: number
}

export function useChatAnalytics() {
  const [analytics, setAnalytics] = useState<ChatAnalytics>({
    totalChats: 0,
    activeChats: 0,
    responseTime: "< 1 min",
    satisfaction: 4.8,
  })

  // Disabled analytics updates to prevent constant recompilation
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setAnalytics((prev) => ({
  //       ...prev,
  //       totalChats: prev.totalChats + Math.floor(Math.random() * 3),
  //       activeChats: Math.floor(Math.random() * 5) + 1,
  //     }))
  //   }, 30000)
  //   return () => clearInterval(interval)
  // }, [])

  return analytics
}
