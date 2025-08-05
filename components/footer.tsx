import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <span className="font-bold text-xl">WR</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Williams Repair</h3>
                <p className="text-sm text-gray-400">Auto | Boat | Boiler | Small Engine</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Professional auto, boat, boiler, and small engine repair services with expert technicians and quality workmanship.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
              <Linkedin className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Auto
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Boat
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Boiler
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Small Engine
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Location
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Auto Repair
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Boat Maintenance
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Small Engine Repair
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Boiler Repair
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Diagnostics
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Preventive Maintenance
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="text-gray-400 hover:text-white">
                  Emergency Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-400">Williams Repair</p>
                  <p className="text-gray-400">Haines City, FL</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <p className="text-gray-400">999 555-1212</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <p className="text-gray-400">info@williamsrepair.com</p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-600 rounded-lg">
              <p className="text-sm font-semibold">Operating Hours</p>
              <p className="text-sm">8:30 AM - 6:00 PM</p>
              <p className="text-xs text-blue-200">Monday to Friday</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">© 2024 Williams Repair. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
