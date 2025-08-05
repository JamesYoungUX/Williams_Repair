import { Suspense } from "react"
import { BookingForm } from "@/components/booking-form"
import { BookingInfo } from "@/components/booking-info"

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Service</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule your auto, boat, or small engine repair service. We'll come to you or you can bring it to our shop.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Suspense fallback={<div>Loading...</div>}>
            <BookingForm />
          </Suspense>
          <BookingInfo />
        </div>
      </div>
    </div>
  )
} 