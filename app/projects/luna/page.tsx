import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1zS2M8lrY6PZiyL_8FuCbKomFink9OWUt/preview"
        title="Luna"
        poster="/images/luna.png"
      />

      <Text>
        <p>Luna is a captivating stop-motion animation that creates intimate narratives within miniature worlds. The project combines handcrafted sets, careful lighting design, and frame-by-frame animation to tell stories of wonder and discovery. Each scene is meticulously crafted to create a sense of magic and possibility, inviting viewers into a world where small moments carry profound meaning.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
