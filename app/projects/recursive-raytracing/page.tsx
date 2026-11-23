import { ProjectLayout, projectMetadata, Figure, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Figure src="/images/raytracing-cover.png" alt="Recursive Raytracing" />

      <Text>
        <p>This project explores advanced computer graphics techniques through the implementation of recursive raytracing algorithms. The work demonstrates complex lighting calculations, reflection mapping, and surface material properties to create photorealistic 3D renders. The project showcases multiple iterations of raytraced scenes with increasing complexity, highlighting the mathematical beauty of light simulation.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
