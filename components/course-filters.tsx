"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = [
  "All Courses",
  "Mechanical",
  "Civil & Architecture",
  "Structural Design",
  "Analysis & Simulation",
  "CAM & CNC",
  "MEP",
  "Project Management",
]

export function CourseFilters() {
  const [activeCategory, setActiveCategory] = useState("All Courses")

  return (
    <div className="flex flex-wrap gap-2 mb-12 justify-center">
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? "default" : "outline"}
          onClick={() => setActiveCategory(category)}
          className={activeCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
