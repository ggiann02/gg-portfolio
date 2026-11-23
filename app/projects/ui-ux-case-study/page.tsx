import { ProjectLayout, projectMetadata, Mosaic, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Text>
        <p>This comprehensive UI/UX case study explores the complete design process from user research to final implementation. The project involved conducting user interviews, creating personas, wireframing, prototyping, and usability testing. The study demonstrates a systematic approach to solving complex user experience challenges through data-driven design decisions and iterative improvements.</p>
      </Text>

      <Mosaic
        columns={2}
        order="rows"
        images={[
          { src: "/images/ux/remodel1.png", alt: "UI/UX case study screen 1" },
          { src: "/images/ux/remodel2.png", alt: "UI/UX case study screen 2" },
          { src: "/images/ux/remodel3.png", alt: "UI/UX case study screen 3" },
          { src: "/images/ux/remodel4.png", alt: "UI/UX case study screen 4" },
          { src: "/images/ux/remodel5.png", alt: "UI/UX case study screen 5" },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
