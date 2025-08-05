import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, MapPin } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Williams Repair</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional auto, boat, and small engine repair services in Central Florida from Haines City and Davenport up to Orlando and Tampa Bay with expert technicians and quality workmanship
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Williams Repair has been providing professional auto, boat, and small engine repair services in Central Florida from Haines City and Davenport up to Orlando and Tampa Bay
              for years, delivering quality workmanship and reliable service to our community.
            </p>
            <p className="text-gray-600 mb-4">
              With our certified technicians and mobile service capabilities, we have helped thousands of customers
              get back on the road and water with confidence.
            </p>
            <p className="text-gray-600">
              Our commitment to honest pricing, transparent communication, and quality work makes us the trusted choice
              for all your mechanical needs.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span className="text-gray-600">Serving Central Florida (Haines City to Orlando & Tampa Bay)</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-blue-600" />
                <span className="text-gray-600">Operating Hours: 8:30 AM - 6:00 PM (Mon-Fri)</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="text-gray-600">Thousands of Customers Served</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-blue-600" />
                <span className="text-gray-600">Certified Technicians</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Technicians</h3>
              <p className="text-gray-600">Certified professionals with years of practical experience</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">All work comes with warranty and customer satisfaction guarantee</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Service</h3>
              <p className="text-gray-600">Quick diagnostics and efficient repairs to get you back on the road</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-blue-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-xl max-w-4xl mx-auto">
            To provide professional auto, boat, and small engine repair services that keep our customers moving
            with reliable, honest, and quality workmanship throughout Central Florida from Haines City and Davenport up to Orlando and Tampa Bay.
          </p>
        </div>
      </div>
    </div>
  )
}
