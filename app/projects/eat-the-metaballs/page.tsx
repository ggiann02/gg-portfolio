import { ProjectLayout, projectMetadata, Embed, Links, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Embed
        url="https://ggiann02.github.io/EatTheMetaball/"
        aspect="aspect-video xl:aspect-[16/10]"
        title="Eat the Metaballs live"
      />

      <Links
        links={[{ label: "Play in a new tab", href: "https://ggiann02.github.io/EatTheMetaball/" }]}
      />

      <Text>
        <p>Eat the Metaballs is an innovative web-based game that combines interactive gameplay with stunning visual effects powered by GLSL shaders. Players navigate through a dynamic environment of colorful metaballs that blend and morph in real-time, creating a mesmerizing visual experience. The game features multiple color themes, adjustable spawn intervals, and score tracking, all rendered using WebGL for optimal performance.</p>
      </Text>

      <Text heading="Key features">
        <p>Metaball Rendering: Implemented metaballs using implicit surfaces and signed distance functions (SDFs). The smooth blending of metaballs was achieved through GLSL shaders, giving the game its organic, fluid visuals.</p>
        <p>WebGL Pipeline: Leveraged WebGL to handle vertex and fragment shaders, ensuring efficient real-time rendering in a web browser.</p>
        <p>Interactive Gameplay: Designed user interactions where players control a point that "eats" smaller metaballs while avoiding larger ones, blending graphics with an engaging game mechanic.</p>
        <p>Performance Optimization: Carefully optimized shader programs to compute metaball visuals dynamically, balancing visual quality and performance.</p>
      </Text>

      <Text>
        <p>More than just a project, "Eat The Metaball" kickstarted my passion for shaders. It was here that I discovered how powerful code can be—not just for solving problems, but for creating something artistic, interactive, and fun. This project showed me the creative potential behind graphics programming, blending mathematical precision with visual design.</p>
        <p>"Eat The Metaball" is a milestone that reflects both my technical growth and my excitement for combining code, creativity, and playability.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
