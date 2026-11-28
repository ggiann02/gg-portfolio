import type { ProjectMeta } from "@/lib/projects"

/** Card and header info for this project (Projects page, carousel, page header). */
export const meta: ProjectMeta = {
  id: "lapse",
  title: "Lapse",
  category: "UX Research & Design",
  description:
    "An AI agent that notices the subscriptions you've stopped using, and cancels them only if you say so. A UCL industry project with Checkout.com.",
  image: "/images/thumbnails/lapse.webp",
  year: "2026",
  skills: [
    "Survey Research (Qualtrics)",
    "Human-AI Interaction",
    "Interaction Design",
    "Prototyping",
    "Service Design",
    "Heuristic Evaluation",
  ],
}
