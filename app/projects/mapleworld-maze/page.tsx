import { ProjectLayout, projectMetadata, Skills, Text, Video } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Video
        url="https://drive.google.com/file/d/1jxWORQCS5xMMo3tVVZjkRfBtHycYrTXr/preview"
        title="Mapleworld Maze"
        poster="/images/mapleworld.webp"
      />

      <Text>
        <p>Mapleworld Maze creates an immersive 3D environment that combines natural beauty with interactive gameplay elements. The project features detailed landscape modeling, character design, and environmental storytelling. Players explore a whimsical world filled with cozy cottages, lush gardens, and hidden pathways, creating a peaceful yet engaging experience that celebrates the beauty of rural life.</p>
        <p>Mapleworld Maze was the final project of my Virtual Reality class where, within the course of one semester, I learned the basics of Unity- from simple modeling, lighting, animation, to more complex world building, scripting and exporting for use in the Oculus Quest VR headset.</p>
        <p>This project took a little over three weeks. It's fully interactive, as the player can walk around the world, approach the characters, pick up lanterns and glowing mushrooms (all of which was achieved through scripting).</p>
        <p>I am very proud of this project as I was able to overcome many challenges, such as compatibility issues, weak GPU, faulty animations and failed interactive elements.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
