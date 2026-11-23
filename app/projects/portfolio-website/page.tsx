import { ProjectLayout, projectMetadata, Embed, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Embed
        html={"<iframe style=\"border: 1px solid rgba(0, 0, 0, 0.1);\" width=\"800\" height=\"450\" src=\"https://embed.figma.com/proto/LrfFx4QCmba5Qvg1kykyI8/GG-Portfolio?page-id=0%3A1&node-id=1-105&p=f&viewport=104%2C391%2C0.12&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A105&embed-host=share\" allowfullscreen></iframe>"}
        title="This Website live"
        caption="Figma prototype of the site's design"
      />

      <Text>
        <p>This website is a personal project to showcase my work and skills in web development and design. I designed and developed the site using Next.js and Tailwind CSS, focusing on creating a clean, modern, and responsive user experience. The project involved selecting a cohesive color scheme, designing custom components, and ensuring accessibility across all devices. I also implemented dynamic routing and server-side rendering to enhance performance and SEO. The end result is a professional portfolio that effectively highlights my projects and capabilities.</p>
      </Text>

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
