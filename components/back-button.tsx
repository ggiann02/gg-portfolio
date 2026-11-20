"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

/*
 * Counts page views inside this visit (client-side navigations only).
 * Resets on a full page load, so a project opened from an outside link
 * has nothing on the site to go "back" to.
 */
let pagesViewed = 0
export function recordPageView() {
  pagesViewed += 1
}

/**
 * Goes back to the previous page on the site (e.g. the home carousel or the Projects grid).
 * If the visitor landed on this project directly, it goes to /projects instead.
 */
export default function BackButton() {
  const router = useRouter()

  return (
    <Link
      href="/projects"
      onClick={(e) => {
        if (pagesViewed > 1) {
          e.preventDefault()
          router.back()
        }
      }}
      className="group inline-flex items-center gap-2 font-ibm text-sm text-neutral-600 hover:text-black transition-colors mb-6"
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      Back
    </Link>
  )
}
