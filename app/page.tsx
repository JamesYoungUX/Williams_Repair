import { Hero } from "@/components/hero"
import { FeaturedCourses } from "@/components/featured-courses"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Stats } from "@/components/stats"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <FeaturedCourses />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </main>
  )
}
