import { CheckoutForm } from "@/components/checkout-form"
import { CheckoutInfo } from "@/components/checkout-info"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mobile Service Checkout</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete your payment for mobile service travel charge before booking your appointment
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <CheckoutForm />
          <CheckoutInfo />
        </div>
      </div>
    </div>
  )
} 