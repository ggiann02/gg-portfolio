"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Mail, Github } from "lucide-react"
import { site } from "@/lib/site"

export function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative">
      <div className="flex items-center justify-between px-6 py-8 md:px-12">
        <div className="flex items-center gap-2">
          <Link href="/" onClick={closeMenu}>
            <h3
              className="text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity"
            >
              Giorgia Giannico
            </h3>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/about"
            className={`text-sm font-medium transition-colors ${
              pathname === "/about" ? "text-black underline" : "text-gray-600 hover:text-black"
            }`}
            style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
          >
            ABOUT
          </Link>
          <Link
            href="/projects"
            className={`text-sm font-medium transition-colors ${
              pathname?.startsWith("/projects") ? "text-black underline" : "text-gray-600 hover:text-black"
            }`}
            style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
          >
            PROJECTS
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
          >
            CONTACT
          </a>
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-600 hover:text-black transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-600 hover:text-black transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          <Link href="/resume">
            <Button
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white bg-transparent"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              RESUME
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button & Resume */}
        <div className="flex md:hidden items-center gap-4">
          <Link href="/resume" onClick={closeMenu}>
            <Button
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white bg-transparent text-xs px-3 py-2"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              RESUME
            </Button>
          </Link>
          
          <button
            onClick={toggleMenu}
            className="text-black hover:opacity-80 transition-opacity"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <nav className="flex flex-col p-6 space-y-4">
            <Link
              href="/about"
              onClick={closeMenu}
              className={`text-sm font-medium transition-colors ${
                pathname === "/about" ? "text-black underline" : "text-gray-600 hover:text-black"
              }`}
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              ABOUT
            </Link>
            <Link
              href="/projects"
              onClick={closeMenu}
              className={`text-sm font-medium transition-colors ${
                pathname?.startsWith("/projects") ? "text-black underline" : "text-gray-600 hover:text-black"
              }`}
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              PROJECTS
            </Link>
            <a
              href={`mailto:${site.email}`}
              onClick={closeMenu}
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
              style={{ fontFamily: "var(--font-ibm-plex-sans)" }}
            >
              CONTACT
            </a>
            
            {/* Mobile Social Links */}
            <div className="pt-4 border-t border-gray-200">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center gap-3 text-gray-600 hover:text-black transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span className="text-sm font-medium" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
                  LinkedIn
                </span>
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center gap-3 mt-4 text-gray-600 hover:text-black transition-colors"
              >
                <Github size={20} />
                <span className="text-sm font-medium" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
                  GitHub
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                onClick={closeMenu}
                className="flex items-center gap-3 mt-4 text-gray-600 hover:text-black transition-colors"
              >
                <Mail size={20} />
                <span className="text-sm font-medium" style={{ fontFamily: "var(--font-ibm-plex-sans)" }}>
                  {site.email}
                </span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
