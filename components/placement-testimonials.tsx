import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Karthik Raj",
    role: "Design Engineer at L&T",
    course: "SolidWorks Professional",
    package: "₹4.2 LPA",
    content:
      "Williams Repair provided excellent service on my boat engine. Professional work and fair pricing. Highly recommend!",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Sneha Patel",
    role: "BIM Specialist at Godrej",
    course: "Revit Architecture",
    package: "₹5.1 LPA",
    content:
      "Thanks to the comprehensive training and placement assistance, I landed my dream job within 3 months of course completion.",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Arjun Kumar",
    role: "CAD Designer at Bosch",
    course: "CATIA V5",
    package: "₹4.8 LPA",
    content:
      "Fast and reliable auto repair service. They diagnosed the issue quickly and had my car running perfectly again.",
    image: "/placeholder.svg?height=60&width=60",
  },
]

export function PlacementTestimonials() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
        <p className="text-xl text-gray-600">Hear from our successfully placed students</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Course: {testimonial.course}</span>
                  <span className="font-bold text-green-600">{testimonial.package}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
