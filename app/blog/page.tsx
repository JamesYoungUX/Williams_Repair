import { BlogGrid } from "@/components/blog-grid"
import { BlogHero } from "@/components/blog-hero"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <BlogHero />
      <div className="container mx-auto px-4 py-16">
        <BlogGrid />
      </div>
    </div>
  )
}
