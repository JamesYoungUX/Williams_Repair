import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const companies = [
  "Tata Consultancy Services",
  "Infosys",
  "L&T Construction",
  "Mahindra & Mahindra",
  "Ashok Leyland",
  "TVS Motors",
  "Godrej & Boyce",
  "Larsen & Toubro",
  "Wipro",
  "HCL Technologies",
  "Tech Mahindra",
  "Cognizant",
  "Bosch",
  "Siemens",
  "ABB India",
  "Schneider Electric",

  "Bosch",
  "Siemens",
  "ABB India",
  "Schneider Electric",
  "Bajaj Auto",
  "Hero MotoCorp",
  "Maruti Suzuki",
  "Hyundai Motors",
]

export function PlacementPartners() {
  return (
    <section className="mb-16">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Our Placement Partners</CardTitle>
          <p className="text-gray-600">Leading companies that hire our graduates</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {companies.map((company, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:shadow-md transition-shadow">
                <div className="h-12 bg-gray-200 rounded mb-2 flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">{company}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
