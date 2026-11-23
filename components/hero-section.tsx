"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import HeroDevices from "./hero-devices"
import { site } from "@/lib/site"

export function HeroSection() {
  const scrollToNextSection = () => {
    const nextSection = document.querySelector("#featured-work")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="px-6 py-16 md:px-24 md:py-24 hero-section overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-16">
        <div className="relative z-10 flex-1 space-y-8 text-center lg:text-left">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none"
            style={{ fontFamily: "var(--font-martian-mono)" }}
          >
            Giorgia
            <br />
            Giannico
          </h1>

          <div className="space-y-4 max-w-xl mx-auto lg:mx-0" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
            <p className="text-xl md:text-2xl font-medium text-black">{site.role}</p>
            <p className="text-base md:text-lg text-neutral-600 leading-relaxed">{site.pitch}</p>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Link href="/projects">
              <Button
                className="bg-accent-pink text-dark-purple hover:bg-dark-purple hover:text-white px-8 py-6 text-sm font-medium"
                style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
              >
                VIEW MY WORK
              </Button>
            </Link>
            <a href={`mailto:${site.email}`}>
              <Button
                variant="outline"
                className="border-black text-black hover:bg-black hover:text-white bg-transparent px-8 py-6 text-sm font-medium"
                style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
              >
                GET IN TOUCH
              </Button>
            </a>
          </div>
        </div>

        <div className="w-full lg:flex-1 max-w-2xl py-6 lg:py-0">
          <HeroDevices />
        </div>
      </div>

      <div className="flex justify-center mt-8 md:mt-16">
        <button
          onClick={scrollToNextSection}
          className="w-12 h-24 border-2 border-black rounded-full flex items-end justify-center pb-2 hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          aria-label="Scroll to next section"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  )
}
