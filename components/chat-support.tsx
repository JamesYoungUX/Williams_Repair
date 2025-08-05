"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, X, Send, User, Bot, Phone, Mail, Clock } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "text" | "quick-reply" | "contact"
}

const quickReplies = [
  "Service Types",
  "Pricing & Charges",
  "Mobile Service",
  "Operating Hours",
  "Book Appointment",
  "Contact Details",
]

const botResponses: Record<string, string> = {
  "service types":
    "We offer comprehensive auto, boat, boiler, and small engine repair services! 🚗⛵🔥🔧 This includes engine diagnostics, maintenance, repairs, and mobile service. What type of vehicle or engine do you need help with?",
  "pricing & charges":
    "We offer $85/hour for auto, boat, and small engine repair, $115/hour (minimum 2 hours) for boiler repair, $120 flat fee for auto oil changes, and $150 flat fee for boat oil changes (up to 5 quarts). Mobile service has an additional $50 travel charge (non-refundable, paid upfront). Would you like a quote for a specific service? 💰",
  "mobile service":
    "Yes! We provide mobile repair service throughout Central Florida from Haines City and Davenport up to Orlando and Tampa Bay. There's a $50 travel charge (non-refundable, paid upfront) for mobile service. We can come to your location for most repairs. What type of service do you need? 🚛",
  "operating hours":
    "We're open Monday to Friday, 8:30 AM - 6:00 PM. For emergency roadside service, please call 999 555-1212. We also offer mobile service during these hours! ⏰",
  "book appointment":
    "You can book an appointment by calling 999 555-1212 or visiting our booking page. For mobile service, you'll need to pay the $50 travel charge first. What type of service do you need? 📅",
  "contact details":
    "📞 Phone: 999 555-1212\n📧 Email: info@williamsrepair.com\n📍 Address: Central Florida (Haines City to Orlando & Tampa Bay)\n🕐 Hours: 8:30 AM - 6:00 PM (Mon-Fri)",
  default:
    "Thank you for your query! Our expert technicians are here to help. For immediate assistance, please call 999 555-1212 or choose from the quick options below. 😊",
}

export function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "1",
              text: "Hello! Welcome to Williams Repair! 👋 I'm here to help you with any questions about our auto, boat, and small engine repair services. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(2024, 0, 1), // Static date to prevent re-renders
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Check for specific keywords
    for (const [key, response] of Object.entries(botResponses)) {
      if (key !== "default" && lowerMessage.includes(key)) {
        return response
      }
    }

    // Service-specific responses
    if (lowerMessage.includes("auto") || lowerMessage.includes("car")) {
      return "We provide comprehensive auto repair services including engine diagnostics, brake repair, transmission work, electrical systems, and more. Our mobile service can handle most repairs at your location. What specific issue are you experiencing? 🚗"
    }
    if (lowerMessage.includes("boat") || lowerMessage.includes("marine")) {
      return "Our boat repair services cover engine maintenance, electrical systems, hull repairs, and marine electronics. We can service most boat types and sizes. Do you need engine work or other marine repairs? ⛵"
    }
    if (lowerMessage.includes("small engine") || lowerMessage.includes("lawn mower") || lowerMessage.includes("generator")) {
      return "We repair all types of small engines including lawn mowers, generators, pressure washers, and power equipment. Mobile service available with $50 travel charge. What type of small engine needs repair? 🔧"
    }
    if (lowerMessage.includes("boiler") || lowerMessage.includes("heating")) {
      return "We provide comprehensive boiler repair and maintenance services including diagnostics, pressure testing, and component repair. Boiler service is always done at your location at $115/hour with a minimum 2 hours. What type of boiler issue are you experiencing? 🔥"
    }
    if (lowerMessage.includes("mobile") || lowerMessage.includes("travel")) {
      return "Yes! We provide mobile repair service throughout Central Florida from Haines City and Davenport up to Orlando and Tampa Bay. There's a $50 travel charge (non-refundable, paid upfront) for mobile service. We can handle most repairs at your location. What type of service do you need? 🚛"
    }
    if (lowerMessage.includes("emergency") || lowerMessage.includes("roadside")) {
      return "For emergency roadside assistance, please call 999 555-1212 immediately. We provide emergency towing and on-site repairs when possible. What's your current situation? 🚨"
    }
    if (lowerMessage.includes("oil change") || lowerMessage.includes("oil")) {
      return "We offer auto oil changes at $120 flat fee and boat oil changes at $150 flat fee, including filter and up to 5 quarts of oil. This includes multi-point inspection and topping off fluids. Would you like to schedule an oil change? 🛢️"
    }

    // General responses
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return "Hello there! 😊 I'm here to help you with all your auto, boat, and small engine repair needs. What can I assist you with today?"
    }
    if (lowerMessage.includes("thank")) {
      return "You're most welcome! 🙏 Feel free to ask anything else. Our team is always here to help you succeed!"
    }

    return botResponses.default
  }

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(Date.now()), // Use current timestamp but memoized
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Temporarily disabled typing delay to prevent constant compilation
    // setTimeout(() => {
    //   const botResponse: Message = {
    //     id: (Date.now() + 1).toString(),
    //     text: generateBotResponse(text),
    //     sender: "bot",
    //     timestamp: new Date(),
    //   }
    //   setMessages((prev) => [...prev, botResponse])
    //   setIsTyping(false)
    // }, 1500)
    
    // Immediate response instead of delayed
    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: generateBotResponse(text),
      sender: "bot",
      timestamp: new Date(Date.now()), // Use current timestamp but memoized
    }
    setMessages((prev) => [...prev, botResponse])
    setIsTyping(false)
  }

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  return (
    <>
      {/* Chat Widget Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
          <div className="absolute -top-2 -right-2">
            <div className="h-4 w-4 bg-red-500 rounded-full animate-ping"></div>
            <div className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full"></div>
          </div>
        </div>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]">
          <Card className="h-full flex flex-col shadow-2xl">
            {/* Chat Header */}
            <CardHeader className="bg-blue-600 text-white rounded-t-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Williams Repair Support</CardTitle>
                    <p className="text-sm text-blue-100">Online • Typically replies instantly</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>

            {/* Messages Area */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {message.sender === "bot" && <Bot className="h-4 w-4 mt-1 text-blue-600" />}
                      {message.sender === "user" && <User className="h-4 w-4 mt-1 text-white" />}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}>
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                    <div className="flex items-center gap-2">
                      <Bot className="h-4 w-4 text-blue-600" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </CardContent>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="p-4 border-t">
                <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <Badge
                      key={reply}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 text-xs"
                      onClick={() => handleQuickReply(reply)}
                    >
                      {reply}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* Contact Options */}
              <div className="flex justify-center gap-4 mt-3 pt-3 border-t">
                <Button variant="ghost" size="sm" className="text-xs">
                  <Phone className="h-3 w-3 mr-1" />
                  Call Now
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  <Mail className="h-3 w-3 mr-1" />
                  Email Us
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  <Clock className="h-3 w-3 mr-1" />
                  7AM-9PM
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
