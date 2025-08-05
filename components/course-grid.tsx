import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star } from "lucide-react"

const allCourses = [
  // Mechanical Courses
  {
    title: "AutoCAD Professional",
    category: "Mechanical",
    duration: "3 Months",
    students: "500+",
    rating: 4.9,
    price: "₹15,000",
    discountPrice: "₹12,000",
  },
  {
    title: "SolidWorks Complete",
    category: "Mechanical",
    duration: "4 Months",
    students: "400+",
    rating: 4.8,
    price: "₹20,000",
    discountPrice: "₹16,000",
  },
  {
    title: "CATIA V5 Advanced",
    category: "Mechanical",
    duration: "4 Months",
    students: "350+",
    rating: 4.9,
    price: "₹22,000",
    discountPrice: "₹17,600",
  },
  {
    title: "CREO Parametric",
    category: "Mechanical",
    duration: "3 Months",
    students: "300+",
    rating: 4.7,
    price: "₹18,000",
    discountPrice: "₹14,400",
  },
  {
    title: "UG-NX CAD",
    category: "Mechanical",
    duration: "4 Months",
    students: "250+",
    rating: 4.8,
    price: "₹25,000",
    discountPrice: "₹20,000",
  },
  {
    title: "Inventor Professional",
    category: "Mechanical",
    duration: "3 Months",
    students: "200+",
    rating: 4.6,
    price: "₹16,000",
    discountPrice: "₹12,800",
  },

  // Civil & Architecture
  {
    title: "Revit Architecture",
    category: "Civil & Architecture",
    duration: "3 Months",
    students: "400+",
    rating: 4.9,
    price: "₹18,000",
    discountPrice: "₹14,400",
  },
  {
    title: "AutoCAD Civil 3D",
    category: "Civil & Architecture",
    duration: "3 Months",
    students: "350+",
    rating: 4.8,
    price: "₹17,000",
    discountPrice: "₹13,600",
  },
  {
    title: "SketchUp Pro",
    category: "Civil & Architecture",
    duration: "2 Months",
    students: "300+",
    rating: 4.7,
    price: "₹12,000",
    discountPrice: "₹9,600",
  },
  {
    title: "3ds Max Architecture",
    category: "Civil & Architecture",
    duration: "3 Months",
    students: "250+",
    rating: 4.8,
    price: "₹15,000",
    discountPrice: "₹12,000",
  },
  {
    title: "Lumion Rendering",
    category: "Civil & Architecture",
    duration: "2 Months",
    students: "200+",
    rating: 4.9,
    price: "₹14,000",
    discountPrice: "₹11,200",
  },
  {
    title: "V-Ray Rendering",
    category: "Civil & Architecture",
    duration: "2 Months",
    students: "180+",
    rating: 4.7,
    price: "₹13,000",
    discountPrice: "₹10,400",
  },

  // Structural Design
  {
    title: "STAAD.Pro",
    category: "Structural Design",
    duration: "3 Months",
    students: "300+",
    rating: 4.8,
    price: "₹20,000",
    discountPrice: "₹16,000",
  },
  {
    title: "ETABS Complete",
    category: "Structural Design",
    duration: "3 Months",
    students: "250+",
    rating: 4.9,
    price: "₹22,000",
    discountPrice: "₹17,600",
  },
  {
    title: "Tekla Structures",
    category: "Structural Design",
    duration: "4 Months",
    students: "200+",
    rating: 4.8,
    price: "₹25,000",
    discountPrice: "₹20,000",
  },
  {
    title: "Revit Structure",
    category: "Structural Design",
    duration: "3 Months",
    students: "180+",
    rating: 4.7,
    price: "₹18,000",
    discountPrice: "₹14,400",
  },

  // Analysis & Simulation
  {
    title: "ANSYS Workbench",
    category: "Analysis & Simulation",
    duration: "4 Months",
    students: "300+",
    rating: 4.9,
    price: "₹30,000",
    discountPrice: "₹24,000",
  },
  {
    title: "Mastercam CNC",
    category: "CAM & CNC",
    duration: "3 Months",
    students: "250+",
    rating: 4.8,
    price: "₹22,000",
    discountPrice: "₹17,600",
  },

  // MEP
  {
    title: "Revit MEP",
    category: "MEP",
    duration: "3 Months",
    students: "200+",
    rating: 4.8,
    price: "₹20,000",
    discountPrice: "₹16,000",
  },

  // Project Management
  {
    title: "MS Project",
    category: "Project Management",
    duration: "1 Month",
    students: "150+",
    rating: 4.6,
    price: "₹8,000",
    discountPrice: "₹6,400",
  },
  {
    title: "Primavera P6",
    category: "Project Management",
    duration: "2 Months",
    students: "120+",
    rating: 4.7,
    price: "₹15,000",
    discountPrice: "₹12,000",
  },
]

export function CourseGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {allCourses.map((course, index) => (
        <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
          <CardHeader>
            <div className="flex justify-between items-start mb-2">
              <Badge variant="secondary">{course.category}</Badge>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium">{course.rating}</span>
              </div>
            </div>
            <CardTitle className="text-xl">{course.title}</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.students}</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-green-600">$85/hour</span>
                <Badge className="bg-green-500">Flat Rate</Badge>
              </div>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700">Enroll Now</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
