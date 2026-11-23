import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react"
import BackButton from "@/components/back-button"
import { site } from "@/lib/site"
import { getNextProject, getPreviousProject, type ProjectMeta } from "@/lib/projects"

/** Browser-tab title and Google description for a project page. */
export function projectMetadata(meta: ProjectMeta): Metadata {
  return {
    title: `${meta.title} — ${site.name}`,
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, images: [meta.image] },
  }
}

/**
 * The frame every project page shares: back button, title, one-line description,
 * category and year at the top; previous/next project links at the bottom.
 * Everything in between is up to each page.
 */
export function ProjectLayout({ meta, children }: { meta: ProjectMeta; children: React.ReactNode }) {
  const previous = getPreviousProject(meta.id)
  const next = getNextProject(meta.id)

  return (
    <div className="min-h-screen bg-neutral-50 project-page">
      <div className="w-full pb-12">
        <div className="px-6 md:px-8 pt-8">
          <BackButton />
          <h1 className="font-martian text-3xl md:text-5xl lg:text-6xl font-bold mb-2">{meta.title}</h1>
          <p className="font-ibm text-lg md:text-xl text-neutral-600 max-w-3xl mt-4 mb-5">{meta.description}</p>
          <div className="flex items-center gap-4">
            <span className="font-ibm text-sm text-black/90 bg-black/5 px-3 py-1 rounded-full">{meta.category}</span>
            <div className="flex items-center gap-1 font-ibm text-sm text-black/90">
              <Calendar className="w-4 h-4" />
              {meta.year}
            </div>
          </div>
        </div>
      </div>

      {children}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-6 pb-20">
        <div className="border-t border-neutral-200 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex justify-start">
              {previous && (
                <Link
                  href={`/projects/${previous.id}`}
                  className="group flex items-center gap-3 font-ibm text-neutral-600 hover:text-black transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <div className="text-left">
                    <p className="text-xs text-neutral-400 uppercase tracking-wide">Previous</p>
                    <p className="font-medium">{previous.title}</p>
                  </div>
                </Link>
              )}
            </div>

            <div className="text-center">
              <p className="font-ibm text-sm text-neutral-500 mb-2">Interested in working together?</p>
              <a href={`mailto:${site.email}`} className="font-ibm font-medium text-black hover:underline">
                Get in touch
              </a>
            </div>

            <div className="flex justify-end">
              {next && (
                <Link
                  href={`/projects/${next.id}`}
                  className="group flex items-center gap-3 font-ibm text-neutral-600 hover:text-black transition-colors"
                >
                  <div className="text-right">
                    <p className="text-xs text-neutral-400 uppercase tracking-wide">Next</p>
                    <p className="font-medium">{next.title}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t border-neutral-100">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-ibm text-neutral-600 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              View All Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
