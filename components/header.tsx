"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Clock } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

            const navigation = [
            { name: "Home", href: "/" },
            { name: "Auto", href: "/coming-soon" },
            { name: "Boat", href: "/coming-soon" },
            { name: "Boiler", href: "/coming-soon" },
            { name: "Small Engine", href: "/coming-soon" },
            { name: "Location", href: "/coming-soon" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
            { name: "Login", href: "/login" },
          ]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Open: 8:30 AM - 6:00 PM (Mon-Fri)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>999 555-1212</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="bg-green-500 px-3 py-1 rounded-full text-xs font-bold">
              🔧 From $85/Hour
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <span className="font-bold text-xl">WR</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Williams Repair</h1>
              <p className="text-sm text-gray-600">Auto | Boat | Boiler | Small Engine</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <Button className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/book">Book Now</Link>
            </Button>
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button className="bg-blue-600 hover:bg-blue-700 w-fit" asChild>
                <Link href="/book">Book Now</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
