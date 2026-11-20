"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { recordPageView } from "@/components/back-button"

export default function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    // Scroll to top when pathname changes
    window.scrollTo(0, 0)
    recordPageView()
  }, [pathname])

  return null
}
