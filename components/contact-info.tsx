import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-gray-600">999 555-1212</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-gray-600">info@williamsrepair.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <p className="font-medium">Address</p>
                <p className="text-gray-600">
                  Williams Repair
                  <br />
                  Central Florida (Haines City to Orlando & Tampa Bay)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <p className="font-medium">Operating Hours</p>
                <p className="text-gray-600">Monday - Friday: 8:30 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-blue-50">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            <h3 className="text-xl font-bold">Quick Response</h3>
          </div>
          <p className="text-gray-600 mb-4">
            We typically respond to all inquiries within 2-4 hours during business hours.
          </p>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-sm font-medium text-blue-600 mb-2">🚗 Road Side Service Available</p>
            <p className="text-sm text-gray-600">Emergency assistance when you need it most</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
