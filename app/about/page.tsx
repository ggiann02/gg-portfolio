import { Martian_Mono } from "next/font/google"
import Image from "next/image"
import { Github, Mail } from "lucide-react"
import { site } from "@/lib/site"

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
})

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-neutral-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo Section */}
          <div className="order-2 lg:order-1">
            <div className="aspect-square relative overflow-hidden bg-neutral-200">
              <Image
                src="/images/ProfilePic.webp"
                alt="Giorgia Giannico"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Description Section */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h1 className={`${martianMono.className} text-4xl lg:text-5xl font-bold text-neutral-900 mb-6`}>
                About Me
              </h1>
              <div className="space-y-6 text-neutral-700 leading-relaxed">
                <p className="text-lg">
                  I'm Giorgia Giannico, a product-minded frontend engineer and UX technologist based in London. I
                  design and build interfaces end to end, moving between user research, prototyping, code, and
                  conversations with stakeholders.
                </p>

                <p>
                  I'm currently studying for an MSc in Human-Computer Interaction at UCL. Before that, I graduated
                  Magna Cum Laude from Tufts University with a Bachelor's in Computer Science and a BFA in
                  Interdisciplinary Arts. Most recently I redesigned the frontend of Orchestrator, Boosha AI's
                  AI-driven investment platform, and before that I built React and Next.js components for Goodpath's
                  website redesign.
                </p>

                <p>
                  My art practice, across 3D, video, sound, print, and textiles, shapes how I design: I'm drawn to
                  simple systems and to seeing what emerges when you follow them closely.
                </p>

                <p>
                  When I'm not coding or creating, you can find me exploring bookstores and coffee shops, riding horses,
                  picking up a new hobby, traveling, or spending time with my family and friends.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" /> Email me
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition-colors text-sm"
                >
                  LinkedIn
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition-colors text-sm"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href="/resume"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition-colors text-sm"
                >
                  Resume
                </a>
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <h2 className={`${martianMono.className} text-2xl font-semibold text-neutral-900 mb-4`}>
                Skills & Expertise
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">Engineering</h3>
                  <ul className="text-sm text-neutral-600 space-y-1">
                    <li>React & Next.js</li>
                    <li>JavaScript & TypeScript</li>
                    <li>HTML, CSS & Tailwind</li>
                    <li>REST APIs, Python, C++</li>
                    <li>Git & GitHub</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">UX & Product</h3>
                  <ul className="text-sm text-neutral-600 space-y-1">
                    <li>Figma & prototyping</li>
                    <li>User research & usability testing</li>
                    <li>Interaction design</li>
                    <li>Accessibility (WCAG)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">Creative tech</h3>
                  <ul className="text-sm text-neutral-600 space-y-1">
                    <li>Blender & Unity</li>
                    <li>After Effects & motion</li>
                    <li>Photoshop & Illustrator</li>
                    <li>Print & textiles</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
