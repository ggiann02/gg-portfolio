import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1AW1h052_dJjx6TYqckjiKf-9S91psnjX/preview"
        title="Listen with headphones if you can."
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23000000'/%3E%3C/svg%3E"
        caption="Listen with headphones if you can."
      />

      <Text>
        <p>Portrait of my House captures the unique acoustic signature of domestic space through careful field recording and sound mapping. The piece documents the subtle sounds that define a living space - creaking floors, humming appliances, settling walls - and transforms them into a musical composition that reveals the hidden rhythms of home.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
