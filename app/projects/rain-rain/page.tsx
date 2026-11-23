import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1Fx-efEDD35Wvstxz70wZmA6c2Q1cstXt/preview"
        title="Rain Rain"
        poster="/images/rainrain.png"
      />

      <Text>
        <p>Rain Rain is an experimental video artwork that explores the relationship between character, environment, and narrative through innovative visual techniques. The piece combines traditional animation principles with contemporary digital effects to create a unique aesthetic that blurs the line between reality and imagination. The work investigates themes of isolation, connection, and the stories we tell ourselves.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
