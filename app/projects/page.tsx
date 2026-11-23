"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getArtProjects, getProductProjects, type ProjectMeta } from "@/lib/projects"

function ProjectCard({ project, large = false }: { project: ProjectMeta; large?: boolean }) {
  return (
    <Link href={`/projects/${project.id}`} className="group cursor-pointer">
      <div className={`${large ? "aspect-[16/10]" : "aspect-[4/3]"} overflow-hidden mb-5 rounded-lg bg-stone-100`}>
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-neutral-500" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
          {project.category} · {project.year}
        </p>
        <h3
          className={`${large ? "text-2xl" : "text-xl"} font-bold group-hover:text-gray-600 transition-colors`}
          style={{ fontFamily: "var(--font-martian-mono)" }}
        >
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
          {project.description}
        </p>
      </div>
    </Link>
  )
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-martian-mono)" }}>
        {title}
      </h2>
      <p className="text-gray-600 max-w-2xl" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
        {subtitle}
      </p>
    </div>
  )
}

export default function ProjectsPage() {
  const productProjects = getProductProjects()
  const artProjects = getArtProjects()

  const artCategories = ["All", ...Array.from(new Set(artProjects.map((p) => p.category)))]
  const [activeCategory, setActiveCategory] = useState("All")
  const filteredArt = activeCategory === "All" ? artProjects : artProjects.filter((p) => p.category === activeCategory)

  return (
    <main className="px-6 py-16 md:px-12 md:py-24">
      <div className="text-center mb-16 md:mb-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "var(--font-martian-mono)" }}>
          My Projects
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
          Product and engineering work first, followed by my art practice.
        </p>
      </div>

      {/* Product & Engineering */}
      <section className="max-w-7xl mx-auto mb-24 md:mb-32">
        <SectionHeading
          title="Product & Engineering"
          subtitle="Shipped interfaces, UX case studies, and technical projects."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {productProjects.map((project) => (
            <ProjectCard key={project.id} project={project} large />
          ))}
        </div>
      </section>

      {/* Art & Experiments */}
      <section className="max-w-7xl mx-auto">
        <SectionHeading
          title="Art & Experiments"
          subtitle="Installations, games, 3D, video, sound, and performance."
        />
        <div className="flex flex-wrap gap-3 mb-12">
          {artCategories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={`px-5 py-2 rounded-full ${
                activeCategory === category
                  ? "bg-black text-white hover:bg-gray-800"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
          {filteredArt.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}
