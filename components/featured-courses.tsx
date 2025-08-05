import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, Wrench, Anchor, Cog } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Auto Repair & Diagnostics",
    category: "Automotive",
    duration: "2-4 Hours",
    rating: 4.9,
    price: "$85/hour",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop&crop=center",
    features: ["Engine Diagnostics", "Brake Service", "Oil Changes", "Electrical Systems"],
  },
  {
    title: "Boat Engine Maintenance",
    category: "Marine",
    duration: "2-4 Hours",
    rating: 4.8,
    price: "$85/hour",
    image: "https://images.unsplash.com/photo-1585000962552-70f0a67223d9?w=400&h=300&fit=crop&crop=center",
    features: ["Engine Service", "Electrical Systems", "Engine Maintenance", "Performance Tuning"],
  },
  {
    title: "Boiler Repair & Maintenance",
    category: "Heating",
    duration: "2-4 Hours",
    rating: 4.8,
    price: "$115/hour (min 2 hours)",
    image: "https://images.unsplash.com/photo-1618826470964-f6f8b3ae52aa?w=400&h=300&fit=crop&crop=center",
    features: ["Boiler Diagnostics", "Pressure Testing", "Component Repair", "Safety Inspections"],
  },
  {
    title: "Small Engine Repair",
    category: "Equipment",
    duration: "1-2 Hours",
    rating: 4.9,
    price: "$85/hour",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&crop=center",
    features: ["Lawn Mowers", "Generators", "Motorcycles", "ATVs"],
  },
  {
    title: "Auto Oil Change",
    category: "Automotive",
    duration: "30-45 Minutes",
    rating: 4.9,
    price: "$120 (flat fee)",
    image: "https://images.unsplash.com/photo-1635437536607-b8572f443763?w=400&h=300&fit=crop&crop=center",
    features: ["Oil & Filter Change", "Up to 5 Quarts", "Multi-Point Inspection", "Top Off Fluids"],
  },
  {
    title: "Boat Oil Change",
    category: "Marine",
    duration: "45-60 Minutes",
    rating: 4.8,
    price: "$150 (flat fee)",
    image: "https://images.unsplash.com/photo-1564855660853-b412e755d4d8?w=400&h=300&fit=crop&crop=center",
    features: ["Oil & Filter Change", "Up to 5 Quarts", "Marine Grade Oil", "Engine Inspection"],
  },
]

export function FeaturedCourses() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional repair and maintenance services for your auto, boat, and small engine needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img src={service.image || "/placeholder.svg"} alt={service.title} className="w-full h-48 object-cover object-center" style={{objectPosition: 'center 30%'}} />
                <Badge className="absolute top-4 left-4 bg-green-500">{service.price}</Badge>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{service.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{service.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl font-bold text-green-600">{service.price}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-2">Services include:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href={`/book?service=${encodeURIComponent(service.title)}&category=${encodeURIComponent(service.category)}&duration=${encodeURIComponent(service.duration)}&price=${encodeURIComponent(service.price)}`}>
                    Book Service
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  )
}
