import { ProjectLayout, projectMetadata, Figure, Links, Mosaic, Overview, Quote, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Overview
        items={[
          { label: "Project", value: "BFA senior thesis, Interdisciplinary Arts" },
          { label: "School", value: "SMFA at Tufts" },
          { label: "Exhibited in", value: "Until We Run Out of Space, 2026 Senior Thesis Show" },
          { label: "Year", value: "2026" },
        ]}
      />

      <Quote>
        I am drawn less to answers than to the act of searching itself.
      </Quote>

      <Text heading="My practice">
        <p>My practice sits between art and computation, but it is driven by ideas rather than medium. I start with a concept and then explore different forms until I find the one that can carry it. This approach has led me to work across web-based projects, 3D modeling, game design, animation, print, and textiles, among other things. With a background in computer science, I am drawn to simple rule-based systems, not to solve them, but to follow them closely and see what emerges. I am fascinated by patterns that feel meaningful yet remain ultimately unknowable: a space where structure and uncertainty coexist.</p>
      </Text>

      <Text heading="Planning the space">
        <p>Before making the work, I modelled the gallery in 3D to figure out how the pieces would sit in a physical space. These early mockups show several hanging panels above the book; the final installation became a single tapestry.</p>
      </Text>

      <Mosaic
        columns={2}
        order="rows"
        images={[
          {
            src: "/images/ulam00/ThesisMockupRender_1.webp",
            alt: "3D mockup render of the installation, front view",
          },
          {
            src: "/images/ulam00/ThesisMockupRender_2.webp",
            alt: "3D mockup render of the installation, angled view",
          },
          {
            src: "/images/ulam00/ThesisMockupRender_4.webp",
            alt: "3D mockup render of the installation, view across the room",
          },
          {
            src: "/images/ulam00/ThesisMockupRender_5.webp",
            alt: "3D mockup render of the installation, side view across the room",
          },
        ]}
      />

      <Figure
        src="/images/ulam00/GeneralView.webp"
        alt="Installation view: the crocheted tapestry hanging above the accordion book"
        caption="Ulam_90 hanging above Ulam_00 in the gallery."
      />

      <Text heading="Ulam_00">
        <p>This body of work grew from that fascination. Ulam_00, a double accordion book, presents a series of spirals where numbers begin at the center and expand outward, revealing the diagonal alignments of prime numbers described by the Ulam spiral. The book is risograph printed and bound with red thread, with primes in red on the exterior and composites in blue on the interior, splitting the system into two complementary structures.</p>
      </Text>

      <Mosaic
        images={[
          {
            src: "/images/ulam00/CloseFront.webp",
            alt: "Close-up of the accordion book's red printed spiral pages",
            caption: "Exterior: primes in red.",
          },
          {
            src: "/images/ulam00/InnerView.webp",
            alt: "Looking down the accordion book, blue printed panels inside",
            caption: "Interior: composites in blue.",
          },
          {
            src: "/images/ulam00/CloseBack.webp",
            alt: "Close-up of the book's blue panels and red printed numbers",
          },
          {
            src: "/images/ulam00/Book.webp",
            alt: "Linen book cover with an embossed square pattern",
          },
        ]}
      />

      <Text heading="Ulam_90">
        <p>Above it, the Tunisian crocheted tapestry Ulam_90 maps prime numbers up to 13,500 in rows of 90. Crocheting is my way of running a machine-like process by hand: repetitive, time-based, and meditative. The front presents a clean, algorithmic surface, while the back exposes knots, threads, and connections, revealing the labor and structure beneath.</p>
      </Text>

      <Mosaic
        order="rows"
        images={[
          {
            src: "/images/ulam00/GeneralVertical.webp",
            alt: "Front of the crocheted tapestry",
            caption: "Front: a clean, algorithmic surface.",
          },
          {
            src: "/images/ulam00/GeneralVerticalBack.webp",
            alt: "Back of the crocheted tapestry, dense with red thread",
            caption: "Back: knots, threads and connections.",
          },
        ]}
      />

      <Text>
        <p>Across both works, patterns appear without resolving. I am drawn less to answers than to the act of searching itself: to repetition, accumulation, and the strange beauty of a system that is both legible and mysterious.</p>
      </Text>

      <Text heading="Exhibition">
        <p>ulam00 was shown in Until We Run Out of Space, the 2026 senior thesis exhibition at SMFA at Tufts, and is featured in the show's catalogue.</p>
      </Text>

      <Figure
        src="/images/ulam00/WithMe.webp"
        alt="Giorgia standing with ulam00 at the senior thesis exhibition"
        caption="With the work at Until We Run Out of Space."
        size="medium"
      />

      <Links
        links={[
          {
            label: "View the exhibition catalogue",
            href: "https://issuu.com/smfaattufts/docs/until_we_run_out_of_space_2026_senior_thesis_show",
          },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
