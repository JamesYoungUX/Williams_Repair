import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, MapPin, Phone, Mail, CheckCircle, Truck } from "lucide-react"

export function BookingInfo() {
  return (
    <div className="space-y-6">
      {/* Service Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Our Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Auto Repair</h4>
                <p className="text-sm text-gray-600">Engine diagnostics, brake service, oil changes, and more</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Auto Oil Change</h4>
                <p className="text-sm text-gray-600">Oil & filter change, up to 5 quarts, multi-point inspection</p>
                <p className="text-xs text-green-600 font-medium">$120 flat fee</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Boat Maintenance</h4>
                <p className="text-sm text-gray-600">Engine service, electrical systems, engine maintenance</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Boat Oil Change</h4>
                <p className="text-sm text-gray-600">Oil & filter change, up to 5 quarts, marine grade oil</p>
                <p className="text-xs text-green-600 font-medium">$150 flat fee</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Boiler Repair</h4>
                <p className="text-sm text-gray-600">Boiler diagnostics, pressure testing, component repair</p>
                <p className="text-xs text-blue-600 font-medium">Service at your location only</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Small Engine Repair</h4>
                <p className="text-sm text-gray-600">Lawn mowers, generators, motorcycles, ATVs</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">Mobile Service</h4>
                <p className="text-sm text-gray-600">We come to you for convenience</p>
                <p className="text-xs text-red-600 font-medium">$50 travel charge (non-refundable, paid upfront)</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-gray-600">999 555-1212</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-600">info@williamsrepair.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold">Service Area</p>
                <p className="text-gray-600">Central Florida (Haines City to Orlando & Tampa Bay)</p>
                <p className="text-sm text-gray-500">Mobile service available throughout the region</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Operating Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Operating Hours</CardTitle>
        </CardHeader>
        <CardContent>
                      <div className="flex items-center gap-3 mb-4">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-semibold">8:30 AM - 6:00 PM</p>
                <p className="text-sm text-gray-600">Monday to Friday</p>
              </div>
            </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Emergency Service</h4>
            <p className="text-sm text-gray-600">Available for urgent repairs outside normal hours</p>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Pricing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Auto/Boat/Small Engine</span>
              <span className="text-green-600 font-bold">$85/hour</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Boiler Repair</span>
              <span className="text-green-600 font-bold">$115/hour (min 2 hours)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Auto Oil Change</span>
              <span className="text-green-600 font-bold">$120 flat fee</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Boat Oil Change</span>
              <span className="text-green-600 font-bold">$150 flat fee</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Mobile Service</span>
              <span className="text-red-600 font-bold">$50 travel charge</span>
            </div>
            <div className="text-xs text-gray-600 mt-2">
              * Travel charge is non-refundable and paid upfront
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What to Expect */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">What to Expect</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-sm">Confirmation within 2 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-sm">Free diagnostic assessment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-sm">Transparent pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-sm">Warranty on all work</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 