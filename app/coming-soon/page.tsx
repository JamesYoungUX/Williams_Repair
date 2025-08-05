import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, ArrowLeft } from "lucide-react"

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <Clock className="h-24 w-24 text-blue-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Coming Soon</h1>
          <p className="text-xl text-gray-600 mb-8">
            We're working hard to bring you detailed information about our services. 
            This page is under construction and will be available soon.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What to Expect</h2>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Service Details</h3>
              <p className="text-gray-600 text-sm">
                Comprehensive information about our repair and maintenance services, 
                including what's included and what to expect.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Pricing Information</h3>
              <p className="text-gray-600 text-sm">
                Detailed pricing breakdowns and service packages to help you 
                understand the costs involved.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Service Areas</h3>
              <p className="text-gray-600 text-sm">
                Coverage areas and mobile service information for your convenience.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">FAQ Section</h3>
              <p className="text-gray-600 text-sm">
                Common questions and answers about our services and processes.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-blue-600 hover:bg-blue-700" asChild>
            <Link href="/book">
              Book Service Now
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>Need immediate assistance? Call us at 999 555-1212</p>
          <p className="mt-2">Open: 8:30 AM - 6:00 PM (Monday - Friday)</p>
        </div>
      </div>
    </div>
  )
} 