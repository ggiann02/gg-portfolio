import Link from "next/link"
import { Github, Mail } from "lucide-react"
import { site } from "@/lib/site"

export function Footer({ name }: { name: string }) {
  return (
    <footer className="px-6 py-16 md:px-12 md:py-24 bg-dark-purple text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-accent-pink rounded-full"></div>
            <h3 className="text-xl font-bold">
              {name}
            </h3>
          </div>

          <p className="text-white leading-relaxed" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
            {site.role}. MSc Human-Computer Interaction at UCL, based in London.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-accent-pink transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:text-accent-pink transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="text-white hover:text-accent-pink transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-semibold" style={{ fontFamily: "var(--font-martian-mono)" }}>
            Navigation
          </h4>
          <nav className="space-y-3">
            <Link
              href="/projects"
              className="block text-white hover:text-accent-pink transition-colors"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="block text-white hover:text-accent-pink transition-colors"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              About
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="block text-white hover:text-accent-pink transition-colors"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              Contact
            </a>
            <Link
              href="/resume"
              className="block text-white hover:text-accent-pink transition-colors"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              Resume
            </Link>
          </nav>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-semibold" style={{ fontFamily: "var(--font-martian-mono)" }}>
            Get in touch
          </h4>
          <div className="space-y-3" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
            <p className="text-white/80">Open to product, frontend engineering and design engineering roles in London.</p>
            <a href={`mailto:${site.email}`} className="block text-white hover:text-accent-pink transition-colors break-all">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
        <p className="text-gray-100 text-sm mb-4 md:mb-0" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>

      </div>
    </footer>
  )
}
