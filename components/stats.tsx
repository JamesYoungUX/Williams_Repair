import { Users, Award, Building, Clock, Wrench, Anchor, Cog } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "2000+",
    label: "Customers Served",
    color: "text-blue-600",
  },
  {
    icon: Award,
    value: "98%",
    label: "Satisfaction Rate",
    color: "text-green-600",
  },
  {
    icon: Building,
    value: "Central FL",
    label: "Service Area",
    color: "text-purple-600",
  },
  {
    icon: Clock,
    value: "Same Day",
    label: "Service Available",
    color: "text-orange-600",
  },
]

export function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
