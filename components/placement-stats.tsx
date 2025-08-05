import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Building, DollarSign } from "lucide-react"

const stats = [
  {
    icon: TrendingUp,
    value: "95%",
    label: "Placement Rate",
    description: "Students placed within 6 months",
    color: "text-green-600",
  },
  {
    icon: Users,
    value: "4500+",
    label: "Students Placed",
    description: "Successfully placed in top companies",
    color: "text-blue-600",
  },
  {
    icon: Building,
    value: "200+",
    label: "Partner Companies",
    description: "Leading companies trust our training",
    color: "text-purple-600",
  },
  {
    icon: DollarSign,
    value: "₹4.5L",
    label: "Average Package",
    description: "Starting salary for our graduates",
    color: "text-orange-600",
  },
]

export function PlacementStats() {
  return (
    <section className="mb-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
