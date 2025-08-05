import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, Shield, Truck, Clock, CheckCircle } from "lucide-react"

export function CheckoutInfo() {
  return (
    <div className="space-y-6">
      {/* Payment Security */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Secure Payment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">SSL Encrypted</h4>
                <p className="text-sm text-gray-600">Your payment information is protected with bank-level security</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-semibold">Secure Processing</h4>
                <p className="text-sm text-gray-600">We use industry-standard payment processing</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Charge Explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Mobile Service Travel Charge</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Truck className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-semibold">What's Included</h4>
                <p className="text-sm text-gray-600">Travel to your location within Central Florida service area (Haines City to Orlando & Tampa Bay)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-orange-600 mt-1" />
              <div>
                <h4 className="font-semibold">Non-Refundable</h4>
                <p className="text-sm text-gray-600">This charge covers travel costs and is paid upfront</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">One-Time Charge</h4>
                <p className="text-sm text-gray-600">Covers travel for the entire service visit</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What Happens Next */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">What Happens Next</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <h4 className="font-semibold">Complete Payment</h4>
                <p className="text-sm text-gray-600">Pay the $50 travel charge securely</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <h4 className="font-semibold">Book Appointment</h4>
                <p className="text-sm text-gray-600">You'll be redirected to the booking form</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <h4 className="font-semibold">Service Confirmation</h4>
                <p className="text-sm text-gray-600">We'll confirm your appointment within 2 hours</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Area */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Service Area</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Central Florida Coverage</h4>
<p className="text-sm text-gray-600 mb-3">We provide mobile service throughout Central Florida from Haines City and Davenport up to Orlando and Tampa Bay including:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Orlando and surrounding areas</li>
              <li>• Kissimmee and St. Cloud</li>
              <li>• Winter Park and Maitland</li>
              <li>• Apopka and Mount Dora</li>
              <li>• And many more locations</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 