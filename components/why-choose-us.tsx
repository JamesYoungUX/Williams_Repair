import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, Briefcase, BookOpen, HeadphonesIcon } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Expert Technicians",
    description: "Certified technicians with 10+ years of experience in auto, boat, and small engine repair.",
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "All work comes with a warranty and our commitment to customer satisfaction.",
  },
  {
    icon: Clock,
    title: "Fast Service",
    description: "Quick diagnostics and efficient repairs to get you back on the road or water.",
  },
  {
    icon: Briefcase,
    title: "Professional Service",
    description: "Honest pricing, transparent communication, and reliable workmanship.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Service",
    description: "From diagnostics to complete repairs, we handle all your mechanical needs.",
  },
  {
    icon: HeadphonesIcon,
    title: "Mobile Service",
    description: "We come to you for convenience. $50 travel charge applies (non-refundable, paid upfront).",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Williams Repair?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing professional auto, boat, and small engine repair services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
