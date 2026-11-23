import { ProjectLayout, projectMetadata, Links, Mosaic, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Text>
        <p>Birba and the Fly is a delightful children's book that tells the story of Birba's encounter with a buzzing fly. The narrative follows Birba's attempts to catch the clever fly, her eventual frustration, and the surprising conclusion when the fly finally lands on her nose while she sleeps. The book combines simple storytelling with engaging illustrations to create an entertaining tale for young readers.</p>
      </Text>

      <Links links={[{ label: "Read the full book (PDF)", href: "/BirbaAndTheFly.pdf" }]} />

      <Mosaic
        columns={2}
        order="rows"
        aspect="2/1"
        images={[
          { src: "/images/birba/BirbaAndTheFly.webp", alt: "Birba and the Fly, page 1" },
          { src: "/images/birba/BirbaAndTheFly2.webp", alt: "Birba and the Fly, page 2" },
          { src: "/images/birba/BirbaAndTheFly3.webp", alt: "Birba and the Fly, page 3" },
          { src: "/images/birba/BirbaAndTheFly4.webp", alt: "Birba and the Fly, page 4" },
          { src: "/images/birba/BirbaAndTheFly5.webp", alt: "Birba and the Fly, page 5" },
          { src: "/images/birba/BirbaAndTheFly6.webp", alt: "Birba and the Fly, page 6" },
          { src: "/images/birba/BirbaAndTheFly7.webp", alt: "Birba and the Fly, page 7" },
          { src: "/images/birba/BirbaAndTheFly8.webp", alt: "Birba and the Fly, page 8" },
          { src: "/images/birba/BirbaAndTheFly9.webp", alt: "Birba and the Fly, page 9" },
          { src: "/images/birba/BirbaAndTheFly10.webp", alt: "Birba and the Fly, page 10" },
          { src: "/images/birba/BirbaAndTheFly11.webp", alt: "Birba and the Fly, page 11" },
          { src: "/images/birba/BirbaAndTheFly12.webp", alt: "Birba and the Fly, page 12" },
          { src: "/images/birba/BirbaAndTheFly13.webp", alt: "Birba and the Fly, page 13" },
          { src: "/images/birba/BirbaAndTheFly14.webp", alt: "Birba and the Fly, page 14" },
          { src: "/images/birba/BirbaAndTheFly15.webp", alt: "Birba and the Fly, page 15" },
          { src: "/images/birba/BirbaAndTheFly16.webp", alt: "Birba and the Fly, page 16" },
          { src: "/images/birba/BirbaAndTheFly17.webp", alt: "Birba and the Fly, page 17" },
          { src: "/images/birba/BirbaAndTheFly18.webp", alt: "Birba and the Fly, page 18" },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
