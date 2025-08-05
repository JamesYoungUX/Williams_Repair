import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"

const blogPosts = [
  {
    title: "Top 10 CAD Software Trends in 2024",
    excerpt:
      "Discover the latest trends and innovations in Computer-Aided Design software that are shaping the industry.",
    category: "Technology",
    date: "Dec 15, 2024",
    author: "Tech Team",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "Career Opportunities in Mechanical Design",
    excerpt:
      "Explore the various career paths available for mechanical design professionals and how to prepare for them.",
    category: "Career",
    date: "Dec 12, 2024",
    author: "Career Counselor",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "SolidWorks vs CATIA: Which One to Choose?",
    excerpt: "A comprehensive comparison between two leading CAD software to help you make the right choice.",
    category: "Comparison",
    date: "Dec 10, 2024",
    author: "Expert Faculty",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "Success Story: From Student to Senior Designer",
    excerpt:
      "Read how our alumnus transformed his career with our training and landed a senior position at a top company.",
    category: "Success Story",
    date: "Dec 8, 2024",
    author: "Alumni Team",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "The Future of BIM in Construction Industry",
    excerpt:
      "Understanding how Building Information Modeling is revolutionizing the construction and architecture sectors.",
    category: "Industry Insights",
    date: "Dec 5, 2024",
    author: "Industry Expert",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    title: "Tips for Mastering AutoCAD Quickly",
    excerpt: "Essential tips and tricks to accelerate your AutoCAD learning journey and become proficient faster.",
    category: "Tips & Tricks",
    date: "Dec 3, 2024",
    author: "AutoCAD Instructor",
    image: "/placeholder.svg?height=200&width=400",
  },
]

export function BlogGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post, index) => (
        <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
          <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
          <CardHeader>
            <div className="flex justify-between items-center mb-2">
              <Badge variant="secondary">{post.category}</Badge>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold hover:text-blue-600 transition-colors">{post.title}</h3>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <User className="h-4 w-4" />
              <span>By {post.author}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
