import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Schedule Your Service?</h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Schedule your auto, boat, boiler, or small engine repair service today. We'll come to you or you can bring it to our shop. Mobile service available with $50 travel charge (non-refundable, paid upfront).
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
            <Phone className="h-5 w-5 mr-2" />
            Call Now: 999 555-1212
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-800">
            <MessageCircle className="h-5 w-5 mr-2" />
            WhatsApp Us
          </Button>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
          <h3 className="text-xl font-bold mb-2">📞 Call for Immediate Service</h3>
          <p className="text-lg">Professional auto, boat, and small engine repair</p>
          <p className="text-sm mt-2 text-blue-200">*Mobile service: $50 travel charge (non-refundable, paid upfront)</p>
        </div>
      </div>
    </section>
  )
}
