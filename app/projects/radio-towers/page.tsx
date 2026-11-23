import { ProjectLayout, projectMetadata, Embed, Links, Mosaic, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Embed
        html={"<iframe frameborder=\"0\" src=\"https://itch.io/embed/3995907?linkback=true&amp;border_width=0&amp;bg_color=223c49&amp;fg_color=ffffff&amp;link_color=b86f50&amp;border_color=223c49\" width=\"550\" height=\"165\"><a href=\"https://radiotowers23.itch.io/radio-towers\">Radio Towers by RadioTowers23</a></iframe>"}
        title="Radio Towers live"
      />

      <Text>
        <p>Radio Towers is 2D game developed in Unity that centers on interacting with radio towers within a dynamic environment. Built using C# and Unity’s 2D toolset, the project focuses on system-driven gameplay where player actions influence how the space behaves. Through experimentation and movement, players engage with the game’s mechanics directly, making it a study in interactive systems, spatial design, and iterative game development.</p>
      </Text>

      <Mosaic
        columns={2}
        images={[
          { src: "/images/radioTowers/radio1.webp", alt: "Radio Towers screenshot 1" },
          { src: "/images/radioTowers/radio2.webp", alt: "Radio Towers screenshot 2" },
          { src: "/images/radioTowers/radio3.webp", alt: "Radio Towers screenshot 3" },
          { src: "/images/radioTowers/radio4.webp", alt: "Radio Towers screenshot 4" },
          { src: "/images/radioTowers/radio5.webp", alt: "Radio Towers screenshot 5" },
          { src: "/images/radioTowers/radio6.webp", alt: "Radio Towers screenshot 6" },
          { src: "/images/radioTowers/radio7.webp", alt: "Radio Towers screenshot 7" },
        ]}
      />

      <Links
        links={[{ label: "Play on itch.io", href: "https://radiotowers23.itch.io/radio-towers" }]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
