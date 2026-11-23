import { ProjectLayout, projectMetadata, Figure, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Figure src="/images/trolley-cover.webp" alt="Montessori Trolley Problem" />

      <Text>
        <p>The Montessori Trolley Problem reimagines the classic philosophical thought experiment as an educational toy for children. This project combines 3D printing and laser cutting techniques to create a tactile learning experience that introduces complex ethical concepts through play. The design encourages children to think critically about moral decisions while engaging with beautifully crafted wooden tracks and colorful train components.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
