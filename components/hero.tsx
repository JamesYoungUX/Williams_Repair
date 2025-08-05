import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Star, Users, Award } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="bg-red-500 hover:bg-red-600 mb-6">🎉 Expert Auto, Boat, Boiler & Small Engine Service</Badge>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Service at Your Location or Ours
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Williams Repair provides expert auto, boat, boiler, and small engine repair—at your place or ours—serving Central Florida from Haines City and Davenport up to Orlando and Tampa Bay. Fast, friendly, and professional service wherever you need it. Mobile service available with $50 travel charge (non-refundable, paid upfront).
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span>5-Star Rated</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-400" />
                <span>Thousands Served</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-400" />
                <span>Certified Technicians</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold" asChild>
                <Link href="/book">Book Now</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-900"
              >
                <Play className="h-5 w-5 mr-2" />
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Our Services</h3>
              <div className="space-y-4">
                {[
                  "Auto Repair",
                  "Boat Maintenance",
                  "Boiler Repair",
                  "Small Engine Repair",
                  "Emergency Service",
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                    <span>{service}</span>
                    <Badge variant="secondary">Popular</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
